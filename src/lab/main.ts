import { slugOf } from '../calibres/catalogue';
import { calibreEntry } from '../calibres/registry';
import { RendererManager } from '../core/RendererManager';
import type { LocalizedText } from '../data/types';
import { setLang, t } from '../i18n';
import { disposeTextures } from '../materials/Textures';
import { langFromSearch, urlForCalibre, urlForLang, urlForLanding } from '../routes';
import type { EscapementPhase } from '../simulation/Escapement';
import type { Lang } from '../state/AppApi';
import { h, setAttr, setText } from '../ui/dom';
import { icon, swapIcon } from '../ui/icons';
import { SIDES } from './config';
import { family, impulseKind, type Kind } from './present';
import { CONTACT_NAMES, DIFFERENCES, KIND_NAME, ORGAN_NAMES, PHASE_TEXT, TEXT } from './texts';
import { LabClock, segments, OSCILLATION, type LabMode, type Segment } from './timeline';
import { EscapementView } from './view';
import './lab.css';

const SPEEDS = [20, 100, 400, 1600];
/** A lost graphics context usually comes back by itself; after this many seconds the page says it did not. */
const CONTEXT_PATIENCE = 4;

declare global {
  interface Window {
    /** Handle for automated checks, only in development or with `?debug`. */
    __lab?: LabHandle;
  }
}

export interface LabHandle {
  readonly phase: number;
  readonly playing: boolean;
  readonly speed: number;
  readonly mode: LabMode;
  readonly phases: readonly EscapementPhase[];
  readonly positions: readonly number[];
  setPhase(position: number): void;
  setPlaying(on: boolean): void;
  setSpeed(times: number): void;
  setMode(mode: LabMode): void;
  step(): number[];
  restart(): void;
}

let lang: Lang = langFromSearch(location.search);
setLang(lang);
const tx = (x: LocalizedText, vars: Record<string, string | number> = {}): string => x[lang].replace(/\{(\w+)\}/g, (all, k: string) => String(vars[k] ?? all));
const number = (v: number): string => new Intl.NumberFormat(lang, { maximumFractionDigits: 1 }).format(v);

/** Texts of the page that follow the language. */
const texts: (() => void)[] = [];
function bind(fn: () => void): void {
  fn();
  texts.push(fn);
}
function say<T extends Element>(el: T, text: LocalizedText | (() => string)): T {
  bind(() => { el.textContent = typeof text === 'function' ? text() : tx(text); });
  return el;
}

function button(text: LocalizedText, name: Parameters<typeof icon>[0], onClick: () => void): HTMLButtonElement {
  const b = h('button', { type: 'button', class: 'btn' }, icon(name), say(h('span'), text));
  b.addEventListener('click', onClick);
  return b;
}

function choice<V extends string>(label: LocalizedText, options: readonly (readonly [V, LocalizedText | string])[], pick: (v: V) => void): { el: HTMLElement; set(v: V): void } {
  const buttons = options.map(([value, name]) => {
    const b = h('button', { type: 'button', 'aria-pressed': 'false', 'data-value': value });
    if (typeof name === 'string') {
      b.textContent = name;
      b.lang = value;
      b.setAttribute('aria-label', value === 'it' ? 'Italiano' : 'English');
    } else say(b, name);
    b.addEventListener('click', () => pick(value));
    return b;
  });
  const el = h('div', { class: 'choice', role: 'group' }, ...buttons);
  bind(() => el.setAttribute('aria-label', tx(label)));
  return { el, set: (v) => buttons.forEach((b) => setAttr(b, 'aria-pressed', String(b.dataset.value === v))) };
}

/** Line of the phases of one side: a button for every phase, as wide as it lasts, and a cursor. */
function phaseLine(view: EscapementView, list: readonly Segment[], name: () => string, pick: (theta: number) => void): { el: HTMLElement; set(theta: number): void } {
  const cursor = h('span', { class: 'cursor', 'aria-hidden': 'true' });
  const buttons = list.map(({ phase, from, to }) => {
    const b = h('button', { type: 'button', class: `segment ${family(phase, view.escapement.actions[phase])}`, tabindex: -1 });
    b.style.flexGrow = String((to - from) / OSCILLATION);
    bind(() => {
      b.title = t(`phase.${phase}`);
      b.setAttribute('aria-label', t(`phase.${phase}`));
    });
    // The middle shows the phase better than its first instant.
    b.addEventListener('click', () => pick((from + to) / 2));
    return b;
  });
  const track = h('div', { class: 'track', role: 'group' }, ...buttons, cursor);
  bind(() => track.setAttribute('aria-label', tx(TEXT.line, { name: name() })));
  track.addEventListener('keydown', (e) => {
    const at = buttons.indexOf(document.activeElement as HTMLButtonElement);
    const by = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (at < 0 || !by) return;
    e.preventDefault();
    const to = (at + by + buttons.length) % buttons.length;
    buttons[to].focus();
    buttons[to].click();
  });
  let shown = -1;
  return {
    el: h('div', { class: 'line' }, say(h('p', { class: 'line-name' }), name), track),
    set(theta) {
      const at = Math.max(0, list.findIndex((s) => theta < s.to));
      const { from, to } = list[at];
      if (at !== shown) {
        shown = at;
        buttons.forEach((b, i) => {
          setAttr(b, 'aria-current', String(i === at));
          b.tabIndex = i === at ? 0 : -1;
        });
      }
      const b = buttons[at];
      cursor.style.left = `${b.offsetLeft + b.offsetWidth * Math.min(1, Math.max(0, (theta - from) / (to - from)))}px`;
    },
  };
}

/** What the present phase does, in words: written again when the phase or the language changes. */
function story(view: EscapementView, name: () => string): { el: HTMLElement; set(phase: EscapementPhase): void } {
  const title = h('h3');
  const text = h('p');
  const kind = h('p', { class: 'impulse' });
  const path = h('ol', { class: 'path' });
  const none = h('p', { class: 'note' });
  const contacts = h('ol', { class: 'contacts' });
  const free = h('p', { class: 'note' });
  let shown = '';
  return {
    el: h('section', { class: 'story' }, say(h('h2'), name), title, text, say(h('h4'), TEXT.energy), kind, path, none, say(h('h4'), TEXT.contacts), contacts, free),
    set(phase) {
      if (shown === `${phase} ${lang}`) return;
      shown = `${phase} ${lang}`;
      const action = view.escapement.actions[phase];
      const impulse = impulseKind(action);
      setText(title, t(`phase.${phase}`));
      setText(text, tx(PHASE_TEXT[phase]));
      kind.hidden = !impulse;
      kind.className = `impulse ${impulse ?? ''}`;
      setText(kind, impulse ? tx(TEXT[impulse]) : '');
      path.replaceChildren(...(action?.path ?? []).map((organ) => h('li', {}, tx(ORGAN_NAMES[organ]))));
      none.hidden = !!action?.path.length;
      setText(none, tx(TEXT.nothing));
      contacts.replaceChildren(...(action?.contacts ?? []).map(({ from, to, kind: how }, i) => h('li', {},
        h('span', { class: `marker ${how}`, 'aria-hidden': 'true' }, String(i + 1)),
        h('span', {}, `${tx(ORGAN_NAMES[from])} → ${tx(ORGAN_NAMES[to])}`, h('span', { class: 'note' }, tx(CONTACT_NAMES[how]))))));
      free.hidden = !!action?.contacts.length;
      setText(free, tx(TEXT.noContacts));
    },
  };
}

/** The impulses of one side from the model: what passes through what, and how the surfaces meet. */
function impulses(view: EscapementView, name: () => string): HTMLElement {
  const list = h('ul');
  bind(() => {
    list.replaceChildren(...view.escapement.phases.filter((p) => p.startsWith('impulse')).map((p) => {
      const action = view.escapement.actions[p];
      const kind = impulseKind(action);
      return h('li', {},
        h('strong', {}, t(`phase.${p}`)),
        kind ? h('span', {}, tx(TEXT[kind])) : null,
        h('span', { class: 'note' }, (action?.contacts ?? []).map((c) => `${tx(ORGAN_NAMES[c.from])} → ${tx(ORGAN_NAMES[c.to])}: ${tx(CONTACT_NAMES[c.kind]).split(':')[0]}`).join('; ')));
    }));
  });
  return h('div', { class: 'impulses' }, say(h('h3'), () => tx(TEXT.impulses, { name: name() })), list);
}

async function start(root: HTMLElement): Promise<void> {
  bind(() => {
    document.documentElement.lang = lang;
    document.title = tx(TEXT.title);
  });
  const status = say(h('p', { class: 'loading', role: 'status' }), TEXT.loading);
  const home = h('a', { class: 'mark' }, 'Horologium');
  bind(() => { home.href = urlForLang(urlForLanding(location.href), lang); });
  const language = choice<Lang>({ en: 'Language', it: 'Lingua' }, [['en', 'EN'], ['it', 'IT']], (l) => {
    lang = l;
    setLang(l);
    history.replaceState(null, '', urlForLang(location.href, l));
    language.set(l);
    for (const fn of texts) fn();
    refresh(true);
  });
  language.set(lang);
  const main = h('main', {}, h('div', { class: 'intro' }, say(h('h1'), TEXT.heading), say(h('p'), TEXT.intro)), status);
  root.replaceChildren(h('header', { class: 'top' }, home, language.el), main);
  let refresh: (all?: boolean) => void = () => undefined;
  const fail = (text: LocalizedText, error: unknown): void => {
    console.error(error);
    status.setAttribute('role', 'alert');
    say(status, text);
    main.append(status);
  };

  const panes = SIDES.map(() => h('div', { class: 'pane', tabindex: 0, role: 'group' }));
  const stage = h('div', { class: 'views' }, ...panes);
  let gfx: RendererManager;
  let definitions: Awaited<ReturnType<ReturnType<typeof calibreEntry>['load']>>[];
  try {
    definitions = await Promise.all(SIDES.map((id) => calibreEntry(id).load()));
  } catch (error) {
    fail(TEXT.failed, error);
    return;
  }
  // The canvas takes its size from the stage, which must be in the page before the renderer is made.
  main.insertBefore(stage, status);
  try {
    gfx = new RendererManager(stage);
  } catch (error) {
    stage.remove();
    fail(TEXT.noWebgl, error);
    return;
  }
  const coarse = matchMedia('(pointer: coarse)').matches;
  gfx.setQuality(coarse ? 'medium' : 'high');
  stage.prepend(gfx.renderer.domElement);
  const views = definitions.map((d, i) => new EscapementView(d, panes[i], gfx.renderer));
  const names = views.map((v) => `${v.definition.meta.maker} ${v.definition.meta.name}`);
  try {
    for (const view of views) {
      await view.build(async () => new Promise((ok) => setTimeout(ok)));
    }
  } catch (error) {
    fail(TEXT.failed, error);
    return;
  }
  status.remove();

  const clock = new LabClock(views);
  clock.playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  let dirty = true;
  const announcer = h('p', { class: 'sr-only', role: 'status' });
  const stepped = h('p', { class: 'stepped', 'aria-hidden': 'true' });
  const kindOf = (i: number): Kind => views[i].escapement.kind;
  const titles = views.map((_, i) => () => `${tx(KIND_NAME[kindOf(i)])} · ${names[i]}`);
  /** Last step, to write it again in another language. */
  let report: number[] | null = null;
  const tell = (): void => {
    const changed = report;
    const line = changed ? views.map((_, i) => (changed.includes(i) ? tx(TEXT.now, { name: names[i], phase: t(`phase.${clock.phase(i)}`) }) : tx(TEXT.unchanged, { name: names[i] }))).join(' · ') : '';
    setText(stepped, line);
    setText(announcer, line);
  };

  const readouts = views.map((view, i) => {
    const { beatsPerSecond } = view.escapement;
    const slow = h('span', { class: 'note' });
    const now = h('p', { class: 'now' });
    const link = h('a');
    bind(() => {
      link.href = urlForLang(urlForCalibre(location.href, view.definition.meta.id), lang);
      link.textContent = tx(TEXT.open, { name: view.definition.meta.name });
      link.setAttribute('data-slug', slugOf(view.definition.meta.id));
      panes[i].setAttribute('aria-label', tx(TEXT.view, { kind: tx(KIND_NAME[kindOf(i)]), name: names[i] }));
    });
    panes[i].append(
      h('div', { class: 'caption' }, say(h('h2'), () => tx(KIND_NAME[kindOf(i)])), h('p', {}, names[i]),
        say(h('p', { class: 'note' }), () => tx(TEXT.native, { hz: number(beatsPerSecond / 2), vph: number(beatsPerSecond * 3600) })), slow),
      h('div', { class: 'under' }, now, link));
    return { slow, now };
  });

  const playButton = button(TEXT.play, 'play', () => {
    clock.playing = !clock.playing;
    report = null;
    tell();
    refresh();
  });
  const playText = playButton.querySelector('span')!;
  const stepButton = button(TEXT.step, 'step', () => act(() => clock.step()));
  const restartButton = button(TEXT.restart, 'reset', () => act(() => { clock.restart(); return null; }));
  const act = (run: () => number[] | null): number[] | null => {
    report = run();
    refresh();
    tell();
    return report;
  };
  const modes = choice<LabMode>(TEXT.compare, [['phase', TEXT.equalPhase], ['time', TEXT.equalTime]], (m) => {
    clock.setMode(m);
    report = null;
    tell();
    refresh(true);
  });
  const speed = h('select', { class: 'select', id: 'speed' });
  for (const n of SPEEDS) say(speed.appendChild(h('option', { value: n })), () => tx(TEXT.times, { n: number(n) }));
  speed.value = String(clock.speed);
  speed.addEventListener('change', () => {
    clock.speed = Number(speed.value);
    refresh(true);
  });
  const modeNote = h('p', { class: 'note mode-note' });

  const lines = views.map((view, i) => phaseLine(view, segments(view), titles[i], (theta) => act(() => {
    clock.seek(i, theta);
    return null;
  })));
  const stories = views.map((view, i) => story(view, titles[i]));
  const standIn = kindOf(1) === 'coaxial' ? null : say(h('p', { class: 'stand-in' }), () => tx(TEXT.standIn, { name: names[1] }));

  main.querySelector('.intro')!.append(...(standIn ? [standIn] : []));
  stage.after(
    h('div', { class: 'controls' }, playButton, stepButton, restartButton, modes.el, h('label', { class: 'speed', for: 'speed' }, say(h('span'), TEXT.speed), speed)),
    modeNote, stepped, announcer,
    h('div', { class: 'lines' }, ...lines.map((l) => l.el), say(h('p', { class: 'note' }), TEXT.lineNote)),
    say(h('p', { class: 'note' }), TEXT.markNote),
    h('div', { class: 'stories' }, ...stories.map((s) => s.el)),
    h('section', { class: 'differences' }, say(h('h2'), TEXT.differences), ...DIFFERENCES.map((d) => say(h('p'), d)),
      h('div', { class: 'stories' }, ...views.map((v, i) => impulses(v, () => names[i])))),
    h('footer', {}, say(h('p'), TEXT.note)));

  const seen: (EscapementPhase | undefined)[] = [];
  let size = { w: 0, h: 0 };
  /** Writes what follows from the clock; `all` also when no phase has changed, after a change of mode, speed or language. */
  refresh = (all = false): void => {
    views.forEach((view, i) => {
      view.pose(clock.theta(i));
      const phase = view.engine.state.phase;
      if (all || seen[i] !== phase) {
        seen[i] = phase;
        view.mark();
        setText(readouts[i].now, t(`phase.${phase}`));
        setText(readouts[i].slow, tx(TEXT.shown, { n: number(clock.slowdown(i)) }));
        stories[i].set(phase);
      }
      lines[i].set(clock.theta(i));
    });
    setText(playText, tx(clock.playing ? TEXT.pause : TEXT.play));
    swapIcon(playButton, clock.playing ? 'pause' : 'play');
    modes.set(clock.mode);
    setText(modeNote, tx(clock.mode === 'phase' ? TEXT.phaseNote : TEXT.timeNote));
    if (all) tell();
    dirty = true;
  };

  const draw = (): void => {
    const { renderer } = gfx;
    const base = stage.getBoundingClientRect();
    renderer.setScissorTest(true);
    views.forEach((view, i) => {
      const r = panes[i].getBoundingClientRect();
      const [x, y] = [r.left - base.left, r.top - base.top];
      renderer.setViewport(x, base.height - y - r.height, r.width, r.height);
      renderer.setScissor(x, base.height - y - r.height, r.width, r.height);
      gfx.render(view.scene, view.camera.camera);
      view.placeMarkers(r.width, r.height);
    });
  };
  const resize = (): void => {
    const [w, h_] = [stage.clientWidth, stage.clientHeight];
    if (!w || !h_) return;
    size = { w, h: h_ };
    gfx.setSize(w, h_);
    views.forEach((v, i) => v.setSize(panes[i].clientWidth, panes[i].clientHeight));
    refresh();
  };

  let last = performance.now();
  let request = 0;
  let lostFor = 0;
  const loop = (now: number): void => {
    const seconds = Math.max(0, now - last) / 1000;
    last = now;
    lostFor = gfx.contextLost ? lostFor + seconds : 0;
    if (lostFor > CONTEXT_PATIENCE) {
      fail(TEXT.lost, new Error('WebGL context lost'));
      return;
    }
    if (stage.clientWidth !== size.w || stage.clientHeight !== size.h) resize();
    if (clock.playing) {
      // Long gaps are a hidden tab, not time to run through.
      clock.tick(Math.min(seconds, 0.1));
      refresh();
    }
    const ratio = gfx.renderer.getPixelRatio();
    gfx.measure(seconds);
    const moving = views.map((v) => v.update(seconds)).includes(true);
    if (dirty || moving || ratio !== gfx.renderer.getPixelRatio() || gfx.contextLost) {
      dirty = gfx.contextLost;
      draw();
    }
    request = requestAnimationFrame(loop);
  };
  refresh(true);
  resize();
  request = requestAnimationFrame(loop);

  if (import.meta.env.DEV || new URLSearchParams(location.search).has('debug')) {
    window.__lab = {
      get phase() { return clock.position; },
      get playing() { return clock.playing; },
      get speed() { return clock.speed; },
      get mode() { return clock.mode; },
      get phases() { return views.map((v) => v.engine.state.phase); },
      get positions() { return views.map((_, i) => clock.theta(i)); },
      setPhase: (position) => { clock.playing = false; clock.position = position; refresh(); },
      setPlaying: (on) => { clock.playing = on; refresh(); },
      setSpeed: (times) => { clock.speed = times; speed.value = String(times); refresh(true); },
      setMode: (mode) => { clock.setMode(mode); refresh(true); },
      step: () => act(() => clock.step())!,
      restart: () => { act(() => { clock.restart(); return null; }); },
    };
  }

  // A browser may keep a page that was left, and with it the memory of the graphics card.
  window.addEventListener('pagehide', () => {
    cancelAnimationFrame(request);
    for (const v of views) v.dispose();
    disposeTextures();
    gfx.dispose();
  }, { once: true });
  window.addEventListener('pageshow', (e) => { if (e.persisted) location.reload(); });
}

const root = document.getElementById('lab');
if (root) void start(root);
