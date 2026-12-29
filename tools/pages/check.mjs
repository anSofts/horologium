// npm run validate:pages: checks landing page and addresses of the built site (dist/) in a local Chrome.
// The site is served from a subfolder by a plain static server, as on a web host. CHROME = another browser, SHOTS = folder for pictures.
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join } from 'node:path';

const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const FOLDER = '/site/horologium';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp' };
const pause = (ms) => new Promise((ok) => setTimeout(ok, ms));

/** Folder: final slash added by a redirect. Missing file: 404 with the page of the site, as `ErrorDocument` does. */
const server = createServer((req, res) => {
  const [path, query] = req.url.split('?');
  const file = path.startsWith(`${FOLDER}/`) && !path.includes('..') ? join('dist', path.slice(FOLDER.length)) : '';
  if (file && existsSync(file) && statSync(file).isDirectory()) {
    if (!path.endsWith('/')) return res.writeHead(301, { Location: `${path}/${query ? `?${query}` : ''}` }).end();
    if (existsSync(join(file, 'index.html'))) return res.writeHead(200, { 'Content-Type': TYPES['.html'] }).end(readFileSync(join(file, 'index.html')));
  } else if (file && existsSync(file)) return res.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' }).end(readFileSync(file));
  return res.writeHead(404, { 'Content-Type': TYPES['.html'] }).end(readFileSync('dist/404.html'));
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const SITE = `http://127.0.0.1:${server.address().port}${FOLDER}/`;

const profile = mkdtempSync(join(tmpdir(), 'horologium-pages-'));
const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--window-size=1440,900', 'about:blank'], { stdio: 'ignore' });
let port = '';
for (let i = 0; i < 80 && !port; i++) {
  await pause(125);
  try { port = readFileSync(join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0]; } catch { /* not started yet */ }
}
const tab = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page');
const socket = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise((ok) => { socket.onopen = ok; });
const waiting = new Map();
const errors = [];
let expected404 = false;
let id = 0;
socket.onmessage = ({ data }) => {
  const m = JSON.parse(data);
  if (m.id) return waiting.get(m.id)?.(m);
  const bad = m.method === 'Runtime.exceptionThrown' || (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') || (m.method === 'Log.entryAdded' && m.params.entry.level === 'error');
  if (bad && !expected404) errors.push(JSON.stringify(m.params).slice(0, 300));
};
const send = (method, params = {}) => new Promise((ok) => { waiting.set(++id, ok); socket.send(JSON.stringify({ id, method, params })); });
const js = async (expression) => {
  const { result } = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  if (result?.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description ?? expression);
  return result?.result.value;
};
const until = async (expression, seconds = 15) => {
  for (let i = 0; i < seconds * 20; i++) {
    try { if (await js(expression)) return true; } catch { /* the page is changing */ }
    await pause(50);
  }
  return false;
};
for (const domain of ['Runtime', 'Log', 'Page', 'Performance']) await send(`${domain}.enable`);
// Counts graphics contexts opened and given back, across pages.
await send('Page.addScriptToEvaluateOnNewDocument', { source: `{
  const add = (k) => sessionStorage.setItem(k, +(sessionStorage.getItem(k) ?? 0) + 1), get = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
    const gl = get.call(this, type, ...rest);
    if (gl && type === 'webgl2') { add('opened'); const x = gl.getExtension('WEBGL_lose_context'), lose = x.loseContext; x.loseContext = function () { add('closed'); lose.call(x); }; }
    return gl;
  };
}` });
const size = (width, height, mobile = false) => send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
const go = (path) => send('Page.navigate', { url: SITE + path });
// Address, id, whether it has a rotor, last crown position and whether that position stops the balance.
const CALIBRES = [['nh35', 'nh35a', true, 2, true], ['7750', 'eta7750', true, 2, true], ['2824-2', 'eta2824', true, 2, true], ['6497-1', 'eta6497', false, 1, false], ['9075', 'miyota9075', true, 2, true], ['569', 'breguet569', false, 1, false], ['79261', 'iwc79261', true, 2, true], ['8800', 'omega8800', true, 2, true]];
const LANDING = `document.querySelectorAll('.calibre').length === ${CALIBRES.length} && [...document.images].every((i) => i.complete && i.naturalWidth > 0)`;
const ready = (calibre) => `window.__horologium?.state.calibre === '${calibre}' && window.__horologium.state.switching === null && !document.getElementById('app').inert`;
// A wheel turned over the middle of the page, as a visitor does it: `scrollTo` also moves a page that nobody can scroll.
const wheel = async () => {
  await js('scrollTo(0, 0)');
  await send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 200, y: 400, deltaX: 0, deltaY: 500 });
  await pause(500);
  return js('scrollY > 100');
};
const here = () => js(`location.pathname.slice(${FOLDER.length}) + location.search`);
const shot = async (name) => {
  if (!process.env.SHOTS) return;
  await pause(700);
  const { result } = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(join(process.env.SHOTS, `${name}.png`), Buffer.from(result.data, 'base64'));
};

const results = [];
const check = (code, what, want, got) => {
  const pass = JSON.stringify(want) === JSON.stringify(got);
  results.push(pass);
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${code}  ${what}: ${JSON.stringify(got)}${pass ? '' : `, expected ${JSON.stringify(want)}`}`);
};

try {
  await size(1440, 900);
  await go('');
  check('LND-1', `${CALIBRES.length} calibres with their pictures`, true, await until(LANDING));
  await shot('landing');
  check('LND-2', 'graphics contexts and canvases on the landing page', [null, 0], await js("[sessionStorage.getItem('opened'), document.querySelectorAll('canvas').length]"));
  check('LND-3', 'kilobytes of code on the landing page below 40', true, await js("performance.getEntriesByType('resource').filter((r) => r.name.endsWith('.js')).reduce((s, r) => s + r.decodedBodySize, 0) < 40000"));
  check('LND-S', 'the wheel scrolls the landing page', true, await wheel());
  await js('scrollTo(0, 0)');
  await js("document.querySelector(\"[data-value='movement']\").click()");
  await shot('landing-movement');
  for (const [width, height] of [[375, 812], [768, 1024], [1440, 900], [2200, 1200]]) {
    await size(width, height, width < 768);
    check(`LND-W${width}`, 'horizontal overflow, px', 0, await js('Math.max(0, document.documentElement.scrollWidth - innerWidth)'));
    if (width === 375) await shot('landing-375');
  }
  await size(1440, 900);

  // The escapement lab: two movements in one graphics context, and one common time.
  await go('');
  await until(LANDING);
  await js("document.querySelector('.lab-link').click()");
  const LAB = "document.querySelectorAll('.story').length === 2";
  check('LAB-1', 'the landing page leads to the lab, one canvas, two views', [true, '/escapements/', 1, 2], [await until(LAB, 30), await here(), await js("document.querySelectorAll('canvas').length"), await js("document.querySelectorAll('.pane').length")]);
  await go('escapements/?debug&lang=it');
  await until('window.__lab', 30);
  check('LAB-2', 'in Italian, equal phase: the same position on both sides', ['it', 'phase', true], await js("[document.documentElement.lang, __lab.mode, __lab.positions[0] === __lab.positions[1]]"));
  await js('__lab.restart()');
  check('LAB-3', 'a step pauses, changes a phase and says which side', [false, true, true], await js("(() => { const a = __lab.phases; const c = __lab.step(); return [__lab.playing, c.length > 0 && a.every((p, i) => (p !== __lab.phases[i]) === c.includes(i)), document.querySelector('.stepped').textContent.length > 0]; })()"));
  check('LAB-S', 'the wheel scrolls the lab, over the pictures too', true, await wheel());
  await js('scrollTo(0, 0)');
  await js("__lab.setMode('time'); __lab.setPhase(0.5)");
  check('LAB-4', 'equal time: each side states its frequency, and the positions differ exactly when the frequencies do', [2, true], await js(`(() => {
    const hz = [...document.querySelectorAll('.caption')].map((c) => /([\\d.,]+) Hz/.exec(c.textContent)?.[1]).filter(Boolean);
    return [hz.length, (__lab.positions[0] !== __lab.positions[1]) === (hz[0] !== hz[1])];
  })()`));
  await js('__lab.setPlaying(true); window.start = __lab.phase; 0');
  check('LAB-5', 'play runs the common time', true, await until('__lab.phase > window.start', 3));
  for (const [width, height] of [[390, 844], [1440, 900]]) {
    await size(width, height, width < 768);
    await pause(200);
    check(`LAB-W${width}`, 'horizontal overflow, px', 0, await js('Math.max(0, document.documentElement.scrollWidth - innerWidth)'));
  }

  for (const [slug, calibre, rotor] of CALIBRES) {
    await go(`calibres/${slug}/?debug`);
    check(`URI-${slug}`, 'direct access', true, await until(ready(calibre)));
    const initial = "(({ mode, dial, hands, rotorMode, playing, explode, speed, tour }) => ({ mode, dial, hands, rotorMode, playing, explode, speed, tour: tour.active, rotor: __horologium.components.some((c) => c.id === 'rotor') && __horologium.visibilityOf('rotor') }))(__horologium.state)";
    const first = await js(initial);
    check(`STD-${slug}`, 'standard configuration', { mode: 'complete', dial: true, hands: true, rotorMode: 'inertial', playing: true, explode: 0, speed: 1, tour: false, rotor: rotor && 'visible' }, first);
    await js(`__horologium.setMode('${rotor ? 'automatic' : 'manual'}'); __horologium.setOption('dial', false); __horologium.setSpeed(0.1)`);
    await send('Page.reload');
    await pause(300);
    check(`REF-${slug}`, 'the same calibre after a refresh', true, await until(ready(calibre)));
    check(`INI-${slug}`, 'and the initial configuration again', first, await js(initial));
    await go(`calibres/${slug}?debug`);
    await until(ready(calibre));
    check(`SLA-${slug}`, 'address without the final slash', `/calibres/${slug}/?debug`, await here());
  }

  // Two times on a GMT movement, chosen through the page; the system time button must leave the hours as they were chosen.
  await go('calibres/9075/?debug');
  await until(ready('miyota9075'));
  await js(`window.pick = (n, v) => { const s = document.querySelectorAll('.zone-time select')[n]; s.value = String(v).padStart(2, '0'); s.dispatchEvent(new Event('change')); };
    window.system = () => document.querySelector('.system-time').click();
    window.hour = (s) => Math.floor((s % 86400) / 3600);
    // Seconds between the hands and the device, whatever the hour: comparing the minutes would fail as they change.
    window.behind = (t, d) => { const g = (t - d.getMinutes() * 60 - d.getSeconds() - d.getMilliseconds() / 1000) % 3600; return Math.min(Math.abs(g), 3600 - Math.abs(g)); };
    window.times = () => new Promise((ok) => setTimeout(() => { const t = __horologium.telemetry, d = new Date(); ok([hour(t.handTime), hour(t.homeTime), behind(t.handTime, d) < 2, __horologium.state.systemTime]); }, 500)); 0`);
  const [LOCAL, GMT] = [0, 1];
  await js(`pick(${LOCAL}, 15); pick(${GMT}, 13)`);
  check('GMT-1', 'local and GMT hour chosen on the system time: local, GMT, within 2 seconds of the device, linked', [15, 13, true, true], await js('times()'));
  await js('system()');
  await js('system()');
  check('GMT-2', 'system time off and on again', [15, 13, true, true], await js('times()'));
  await js(`__horologium.setHandTime(10 * 3600 + ((new Date().getMinutes() + 30) % 60) * 60); pick(${LOCAL}, 4); pick(${GMT}, 22)`);
  check('GMT-3', 'chosen away from the system time', [4, 22, false, false], await js('times()'));
  await js('system()');
  check('GMT-4', 'then a click on system time', [4, 22, true, true], await js('times()'));
  await js('__horologium.startTour(false); __horologium.tourGo(7)');
  await pause(500);
  await js('__horologium.stopTour()');
  check('GMT-5', 'the same after the guided tour', [4, 22, true, true], await js('times()'));
  await js('__horologium.resetSimulation()');
  check('GMT-6', 'cleared by the reset', true, await js('times().then(([a, b]) => a === b && a === new Date().getHours())'));

  // The transport bar shows what the engine does, also when the engine refuses a command.
  const press = (n) => js(`document.querySelectorAll('.transport button')[${n}].click()`);
  const [PLAY, STEP] = [0, 1];
  const transport = () => js("new Promise((ok) => setTimeout(() => ok([__horologium.state.playing, __horologium.telemetry.running, document.querySelector('.status').dataset.status]), 700))");
  for (const [slug, calibre, , pulledOut, stops] of CALIBRES) {
    await go(`calibres/${slug}/?debug`);
    await until(ready(calibre));
    await js(`__horologium.setCrownPosition(${pulledOut})`);
    await press(STEP);
    const pulled = await transport();
    await js('__horologium.setCrownPosition(0)');
    if (stops) check(`TRA-${slug}`, 'step refused with the crown pulled, then crown pushed in: playing, running, status', [[true, false, 'hacked'], [true, true, 'running']], [pulled, await transport()]);
    else {
      await press(PLAY);
      check(`TRA-${slug}`, 'no stop seconds: the step is made with the crown pulled, then play', [[false, 'paused'], [true, true, 'running']], [[pulled[0], pulled[2]], await transport()]);
    }
    await js("__horologium.setRotorMode('off'); __horologium.engine.energy.energy = 0; 0");
    await press(STEP);
    const empty = await transport();
    await js('__horologium.turnCrown(2)');
    check(`TRE-${slug}`, 'step refused with the spring down, then wound', [[true, false, 'empty'], [true, true, 'running']], [empty, await transport()]);
    await press(STEP);
    await until('!__horologium.engine.stepping');
    const stepped = await transport();
    await press(PLAY);
    check(`TRS-${slug}`, 'step accepted, then play', [[false, false, 'paused'], [true, true, 'running']], [stepped, await transport()]);
  }

  // List of the parts, with a real pointer and real keys. The page is still on the last calibre.
  await js("window.list = document.querySelector('.panel-left .panel-scroll'); window.rows = () => [...list.querySelectorAll('.tree-cat li.tree-row .tree-main')].filter((b) => b.offsetParent); window.inside = (el) => { const [r, l] = [el.getBoundingClientRect(), list.getBoundingClientRect()]; return r.top >= l.top - 1 && r.bottom <= l.bottom + 1; }; 0");
  const clickCut = async (edge) => {
    const at = await js(`(() => {
      const l = list.getBoundingClientRect();
      const row = rows().find((b) => b.getBoundingClientRect().bottom > l.bottom + 200);
      // Puts the edge of the list through the middle of a row.
      const r = row.getBoundingClientRect();
      list.scrollTop += '${edge}' === 'bottom' ? (r.top + r.bottom) / 2 - l.bottom : (r.top + r.bottom) / 2 - l.top;
      const q = row.getBoundingClientRect();
      window.row = row;
      window.before = list.scrollTop;
      return { x: q.left + 40, y: '${edge}' === 'bottom' ? l.bottom - 4 : l.top + 4 };
    })()`);
    for (const type of ['mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, ...at, button: 'left', clickCount: 1 });
    await pause(200);
    return js("[row.getAttribute('aria-current'), list.scrollTop - before, row.tabIndex, list.querySelectorAll('.tree-main[tabindex=\"0\"]').length]");
  };
  check('LST-1', 'click on a row cut by the lower edge: selected, scroll, tab stop, number of tab stops', ['true', 0, 0, 1], await clickCut('bottom'));
  await js('__horologium.select(null); list.scrollTop = 0');
  await pause(100);
  check('LST-2', 'the same at the upper edge', ['true', 0, 0, 1], await clickCut('top'));
  await js("list.scrollTop = 0; window.far = __horologium.components.find((c) => c.subsystem === 'hands').id; __horologium.select(far)");
  await pause(200);
  check('LST-3', 'a part selected elsewhere comes into view', [true, true], await js("[list.scrollTop > 0, inside(list.querySelector('[aria-current]'))]"));
  await js("list.scrollTop = 0; rows()[0].focus({ preventScroll: true })");
  const key = async (k) => { for (const type of ['keyDown', 'keyUp']) await send('Input.dispatchKeyEvent', { type, key: k, code: k, windowsVirtualKeyCode: { ArrowDown: 40, End: 35, Enter: 13 }[k], ...(k === 'Enter' && type === 'keyDown' ? { text: '\r' } : {}) }); };
  const views = [];
  for (let i = 0; i < 40; i++) {
    await key('ArrowDown');
    views.push(await js('inside(document.activeElement)'));
  }
  check('LST-4', '40 rows down with the arrow key: the list follows, the row is always in view', [true, true], [await js('list.scrollTop > 0'), views.every(Boolean)]);
  await js('window.before = list.scrollTop');
  await key('Enter');
  await pause(200);
  check('LST-5', 'Enter selects that row, which keeps focus and tab stop', ['true', 0, true], await js("[document.activeElement.getAttribute('aria-current'), document.activeElement.tabIndex, inside(document.activeElement)]"));

  await go('');
  await until(LANDING);
  await js("document.querySelector('.choice button[lang=it]').click()");
  // Without ?debug the page has no handle: what it shows is read from the document.
  await js("document.querySelector('.calibre a').click()");
  check('LNK-1', 'a card opens its calibre in the language chosen', [true, '/calibres/nh35/?lang=it'], [await until("document.documentElement.lang === 'it' && document.getElementById('app')?.inert === false"), await here()]);
  await js("document.querySelector('.home-link').click()");
  check('LNK-2', 'and the link in its header comes back', [true, '/?lang=it'], [await until(LANDING), await here()]);

  await go('');
  await until(LANDING);
  await go('calibres/nh35/?debug');
  await until(ready('nh35a'));
  // The cards follow the state with the next frame.
  const pick = async (i) => {
    await until(`document.querySelectorAll('.calibre-card')[${i}].querySelector('button')`, 2);
    await js(`document.querySelector('.calibre-btn').click(); document.querySelectorAll('.calibre-card')[${i}].querySelector('button').click()`);
  };
  await pick(1);
  check('SWI-1', 'the selector changes calibre and address', [true, '/calibres/7750/?debug'], [await until(ready('eta7750')), await here()]);
  await pick(2);
  check('SWI-2', 'and again', [true, '/calibres/2824-2/?debug'], [await until(ready('eta2824')), await here()]);
  let loadTime = 0;
  for (const [code, step, calibre, slug] of [['HIS-1', 'back', 'eta7750', '7750'], ['HIS-2', 'back', 'nh35a', 'nh35'], ['HIS-3', 'forward', 'eta7750', '7750']]) {
    const start = performance.now();
    await js(`history.${step}()`);
    check(code, step, [true, `/calibres/${slug}/?debug`], [await until(ready(calibre)), await here()]);
    loadTime = Math.max(loadTime, performance.now() - start);
  }

  // Steps through the history taken while a calibre is still loading. Each one starts when the browser has announced the one
  // before, never after a fixed time: steps asked for while the page is busy may be dropped by the browser, on any site.
  // `loading` is the calibre being loaded after each step, which proves that the next one really interrupts it.
  const steps = (list) => js(`(async () => {
    const loading = [];
    for (const step of ${JSON.stringify(list)}) {
      const announced = new Promise((ok) => addEventListener('popstate', ok, { once: true }));
      history[step]();
      await announced;
      loading.push(__horologium.state.switching?.calibre ?? null);
    }
    return loading;
  })()`);
  // An abandoned calibre must not turn up later: wait well over the time that a whole change of calibre takes here.
  const settled = () => pause(Math.max(1500, 4 * loadTime));
  const shown = async () => [await js('__horologium.state.calibre'), await js('__horologium.state.switching'), await here()];
  let loading = await steps(['back', 'forward']);
  await settled();
  check('HIS-4a', 'forward while the previous calibre loads: it is abandoned', [['nh35a', null], 'eta7750', null, '/calibres/7750/?debug'], [loading, ...await shown()]);
  loading = await steps(['back', 'forward', 'back']);
  await until(ready('nh35a'));
  await settled();
  check('HIS-4b', 'back, forward, back while loading: the last step wins', [['nh35a', null, 'nh35a'], 'nh35a', null, '/calibres/nh35/?debug'], [loading, ...await shown()]);
  await js('history.back()');
  check('HIS-5', 'back to the landing page', [true, '/'], [await until(LANDING), await here()]);
  await js('history.forward()');
  check('HIS-6', 'forward from there', true, await until(ready('nh35a')));
  // Steps faster than the page can follow: which of them count is up to the browser, but the calibre is always the one in the address.
  await js('history.forward()');
  await until(ready('eta7750'));
  await js('history.back(); setTimeout(() => history.forward(), 30); setTimeout(() => history.back(), 60)');
  await settled();
  const path = await here();
  const named = CALIBRES.find(([slug]) => path === `/calibres/${slug}/?debug`);
  check('HIS-7', `steps faster than the page (it stopped at ${path}): calibre and address agree`, true, named ? await until(ready(named[1])) : path === '/' && await until(LANDING));
  await go('calibres/nh35/?debug');
  await until(ready('nh35a'));

  // What stays after going round the calibres.
  const round = async () => { for (const i of [1, 2, 3, 0]) { await pick(i); await until(ready(CALIBRES[i][1])); } await pause(300); return js('__horologium.diagnostics'); };
  await round();
  const before = await round();
  const after = await round();
  check('MEM-1', 'geometries, textures and programs after another round of the calibres', before, after);
  const listeners = async () => {
    await send('HeapProfiler.collectGarbage');
    const { result } = await send('Performance.getMetrics');
    return Object.fromEntries(result.metrics.filter((m) => ['JSEventListeners', 'Documents', 'JSHeapUsedSize'].includes(m.name)).map((m) => [m.name, m.value]));
  };
  // A browser keeps the last pages for the back button (six in Chrome): only rounds after that number can be compared.
  const visits = [];
  for (let turn = 0; turn < 5; turn++) {
    for (const [slug, calibre] of CALIBRES) {
      await go(`calibres/${slug}/?debug`);
      await until(ready(calibre));
      await go('');
      await until(LANDING);
    }
    await pause(400);
    visits.push(await listeners());
  }
  console.log('      after each round of visits:', visits.map((v) => `${(v.JSHeapUsedSize / 1e6).toFixed(1)} MB, ${v.JSEventListeners} listeners, ${v.Documents} documents`).join(' | '));
  const [a, b] = [visits[2], visits[4]];
  check('MEM-2', 'listeners and documents grow over eight more visits', [false, false], [b.JSEventListeners > a.JSEventListeners, b.Documents > a.Documents]);
  check('MEM-3', 'memory of the page grows by more than 1 MB over eight more visits', false, b.JSHeapUsedSize - a.JSHeapUsedSize > 1e6);
  const [opened, closed] = await js("['opened', 'closed'].map((k) => +sessionStorage.getItem(k))");
  check('MEM-4', 'graphics contexts opened and not given back', 0, opened - closed);
  console.log(`      contexts opened: ${opened}`);

  await go('?calibre=eta7750&debug');
  check('OLD-1', 'link of version 2.0', [true, '/calibres/7750/?debug'], [await until(ready('eta7750')), await here()]);
  await go('?calibre=zzz&debug');
  check('OLD-2', 'its unknown calibre opens the NH35A, as before', [true, '/calibres/nh35/?debug'], [await until(ready('nh35a')), await here()]);
  await go('calibres/');
  check('BAD-1', 'the folder of the calibres leads to the landing page', [true, '/'], [await until(LANDING), await here()]);
  expected404 = true;
  await go('calibres/nh36/');
  await until("document.querySelector('h1')");
  check('BAD-2', 'unknown calibre: page and link', ['This page does not exist', SITE], await js("[document.querySelector('h1')?.textContent, document.querySelector('a')?.href]"));
  await pause(200);
  expected404 = false;

  for (const [slug, calibre] of CALIBRES) {
    await size(375, 812, true);
    await go(`calibres/${slug}/?debug`);
    await until(ready(calibre));
    check(`MOB-${slug}`, 'simulator at 375 px: overflow, link to the landing page visible', [0, true], await js("[Math.max(0, document.documentElement.scrollWidth - innerWidth), document.querySelector('.home-link').getBoundingClientRect().width > 0]"));
    if (slug === '2824-2') await shot('simulator-375');
    await size(1440, 900);
    if (slug === '2824-2') await shot('simulator');
  }
  // A perpetual calendar in the browser: one night a second, from the end of a February to the next day.
  await go('calibres/79261/?debug');
  await until(ready('iwc79261'));
  await js("__horologium.setSystemTime(false); __horologium.engine.setDate(2099, 11, 31, 3); __horologium.setSupply('demonstration'); __horologium.setSpeed(86400)");
  check('PER-1', 'from 31 December 2099 to 1 January 2100, accelerated', true, await until("(({ year, month, date }) => year === 2100 && month === 0 && date === 1)(__horologium.telemetry.perpetual)", 5));
  await js('__horologium.setSpeed(1)');
  check('PER-2', 'day, month and year on the bar', true, await until("/^Fri 1 January 2100$/.test([...document.querySelectorAll('.bar .num, .bar span')].map((e) => e.textContent).find((x) => /2100/.test(x)) ?? '')", 3));
  check('CON-1', 'errors in the console', [], errors);
} catch (error) {
  console.error(error, errors);
  results.push(false);
} finally {
  socket.close();
  chrome.kill();
  await new Promise((ok) => { if (chrome.exitCode !== null || chrome.signalCode) ok(); else chrome.once('exit', ok); });
  server.closeAllConnections();
  server.close();
  rmSync(profile, { recursive: true, force: true, maxRetries: 20, retryDelay: 250 });
}
console.log(`${results.filter(Boolean).length} of ${results.length} passed`);
process.exitCode = results.every(Boolean) ? 0 : 1;
