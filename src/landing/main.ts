import { CATALOGUE, type CatalogueEntry } from '../calibres/catalogue';
import { calibreFromSearch } from '../calibres/legacy';
import type { LocalizedText } from '../data/types';
import { langFromSearch, urlForCalibre, urlForLab, urlForLang } from '../routes';
import type { Lang } from '../state/AppApi';
import { h } from '../ui/dom';
import './landing.css';

/** Pictures drawn from the models by `npm run previews`: `<slug>-dial.webp` and `<slug>-movement.webp`. */
const PICTURES = import.meta.glob<string>('./previews/*.webp', { eager: true, query: '?url', import: 'default' });
const SIZE = 900;
type Side = 'dial' | 'movement';

const text = (en: string, it: string): LocalizedText => ({ en, it });
const T = {
  title: text('Horologium — Mechanical watch movements in 3D', 'Horologium — Movimenti meccanici di orologi in 3D'),
  headline: text('Mechanical movements, taken apart.', 'Movimenti meccanici, smontati.'),
  intro: text('Open a calibre, run it, slow it down and follow every wheel from the mainspring to the hands.', 'Apri un calibro, avvialo, rallentalo e segui ogni ruota dalla molla motrice alle lancette.'),
  language: text('Language', 'Lingua'),
  side: text('Side shown', 'Lato mostrato'),
  dial: text('Dial', 'Quadrante'),
  movement: text('Movement', 'Movimento'),
  lab: text('Compare two escapements side by side', 'Confronta due scappamenti affiancati'),
  open: text('Open the simulation', 'Apri la simulazione'),
  dialOf: text('dial side, from the 3D model', 'lato quadrante, dal modello 3D'),
  movementOf: text('movement side, from the 3D model', 'lato movimento, dal modello 3D'),
  note: text('Independent educational project, not affiliated with the makers of these movements. It runs entirely in your browser and collects no data.', 'Progetto didattico indipendente, non affiliato ai produttori di questi movimenti. Funziona interamente nel tuo browser e non raccoglie dati.'),
  source: text('Source code', 'Codice sorgente'),
} as const;

/** Rows of the specification card that tell the calibres apart at a glance, by their English label. */
const SHOWN = ['Frequency', 'Jewels', 'Power reserve', 'Complications', 'Winding', 'Chronograph control', 'Regulator'];

let lang: Lang = langFromSearch(location.search);
let side: Side = 'dial';
const tx = (x: LocalizedText): string => x[lang];

function segmented<K extends string>(label: LocalizedText, options: readonly (readonly [K, string, string?])[], current: K, pick: (k: K) => void): HTMLElement {
  return h('div', { class: 'choice', role: 'group', 'aria-label': tx(label) }, ...options.map(([value, name, full]) => {
    const b = h('button', { type: 'button', 'aria-pressed': String(value === current), 'data-value': value, 'aria-label': full, lang: full ? value : null }, name);
    b.addEventListener('click', () => pick(value));
    return b;
  }));
}

function card({ slug, meta }: CatalogueEntry): HTMLElement {
  const name = `${meta.maker} ${meta.name}`;
  const picture = (s: Side): HTMLElement | null => {
    const src = PICTURES[`./previews/${slug}-${s}.webp`];
    return src ? h('img', { class: `side-${s}`, src, width: SIZE, height: SIZE, alt: `${name}, ${tx(T[`${s}Of`])}`, decoding: 'async' }) : null;
  };
  const rows = SHOWN.flatMap((label) => meta.specs.filter((s) => s.label.en === label));
  return h('li', { class: 'calibre' },
    h('div', { class: 'picture' }, picture('dial'), picture('movement')),
    h('p', { class: 'maker' }, meta.maker),
    h('h2', {}, h('a', { href: urlForLang(urlForCalibre(location.href, meta.id), lang) }, meta.name)),
    h('p', { class: 'kind' }, tx(meta.kind)),
    h('dl', {}, ...rows.map((s) => h('div', {}, h('dt', {}, tx(s.label)), h('dd', {}, tx(s.value))))),
    h('p', { class: 'open', 'aria-hidden': 'true' }, tx(T.open)));
}

function render(root: HTMLElement): void {
  document.documentElement.lang = lang;
  document.title = tx(T.title);
  root.dataset.side = side;
  root.replaceChildren(
    h('header', { class: 'top' },
      h('p', { class: 'mark' }, 'Horologium'),
      segmented(T.language, [['en', 'EN', 'English'], ['it', 'IT', 'Italiano']], lang, (l) => {
        lang = l;
        history.replaceState(null, '', urlForLang(location.href, l));
        render(root);
        root.querySelector<HTMLElement>(`[data-value='${l}']`)?.focus();
      })),
    h('main', {},
      h('div', { class: 'intro' },
        h('div', {}, h('h1', {}, tx(T.headline)), h('p', {}, tx(T.intro)), h('p', {}, h('a', { class: 'lab-link', href: urlForLang(urlForLab(location.href), lang) }, tx(T.lab)))),
        segmented(T.side, [['dial', tx(T.dial)], ['movement', tx(T.movement)]], side, (s) => {
          side = s;
          root.dataset.side = s;
          for (const b of root.querySelectorAll('.intro button')) b.setAttribute('aria-pressed', String((b as HTMLElement).dataset.value === s));
        })),
      h('ul', { class: 'catalogue' }, ...CATALOGUE.map(card))),
    h('footer', {}, h('p', {}, tx(T.note)), h('a', { href: 'https://github.com/anSofts/horologium' }, tx(T.source))));
}

const root = document.getElementById('landing');
// Until version 2.0 the calibres opened here, as `?calibre=eta7750`: those links keep working.
if (new URLSearchParams(location.search).has('calibre')) location.replace(urlForCalibre(location.href, calibreFromSearch(location.search)));
else if (root) render(root);
