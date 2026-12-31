import type * as THREE from 'three';
import { type Show, type Step, V } from '../../playground/objects/shapes';
import { arrow, circle, group, moving, path, person, pic, rect, text } from '../plansza';

/**
 * Pokaz „Po co serce bije?” dla kogoś, kto widzi to pierwszy raz: pompa, dwoje drzwi i dwie połówki.
 * Na obrazkach strony są takie jak na modelu: niebieska po lewej, czerwona po prawej, a wyjście z pompy obok wejścia.
 */
/**
 * Co robi serce w danym kroku. `fill`, `squeeze` i `spark` tylko wydłużają chwilę, o której mowa;
 * `open` i `closed` zatrzymują drzwi, żeby zdanie i model zawsze mówiły to samo.
 */
export type Mood = 'fill' | 'squeeze' | 'open' | 'closed' | 'spark' | null;

/** Kropla, która jedzie prosto o (dx, dy) i znika, w kółko. */
const ride = (x: number, y: number, dx: number, dy: number, seconds: number, late: number, cls = 'blood', r = 11) =>
  `<circle cx="${x}" cy="${y}" r="${r}" class="${cls}" style="--x:${dx}px;--y:${dy}px;animation:topic-ride ${seconds}s ${late.toFixed(2)}s linear infinite both"/>`;
const flap = (x0: number, y0: number, x1: number, y1: number) => path(`M${x0} ${y0}L${x1} ${y1}`, 'flap');

/** Jedna pompa w przekroju: wyjście po lewej, wejście po prawej, każde z parą drzwi. */
const pump = (squeezed: boolean) => {
  const room = squeezed ? 'M150 138V156Q206 172 206 216V252a74 62 0 0 0 148 0V216Q354 172 410 156V138z' : 'M150 138V270a130 98 0 0 0 260 0V138z';
  return path('M104 138V270a176 136 0 0 0 352 0V138z', 'flesh') + path(room, 'cavity') + rect(236, 120, 62, 34, 8, 'flesh') + rect(104, 120, 46, 34, 8, 'flesh') + rect(410, 120, 46, 34, 8, 'flesh')
    + (squeezed ? flap(150, 138, 160, 84) + flap(236, 138, 226, 84) + flap(298, 138, 354, 150) + flap(410, 138, 354, 150) : flap(150, 138, 193, 150) + flap(236, 138, 193, 150) + flap(298, 138, 312, 196) + flap(410, 138, 396, 196));
};
const beads = (squeezed: boolean) => (squeezed
  ? [0, 1, 2, 3, 4, 5].map((i) => ride(232 + (i % 3) * 20, 250 - (i % 2) * 26, -40 - (i % 3) * 18, -232, 1.9, -i * 0.32)).join('')
  : [0, 1, 2, 3, 4, 5].map((i) => ride(334 + (i % 3) * 20, 16, -70 + (i % 4) * 26, 286, 2.6, -i * 0.44)).join(''));

/** Drzwi z bliska: te same miejsca w obu krokach, zmienia się tylko strona, z której napiera krew. */
const doors = (open: boolean) => pic(rect(20, 156, 110, 44, 10, 'flesh'), rect(430, 156, 110, 44, 10, 'flesh'),
  open ? flap(130, 178, 164, 304) + flap(430, 178, 396, 304) : flap(130, 178, 284, 196) + flap(430, 178, 276, 196) + ['M284 196L150 400', 'M250 192L150 400', 'M276 196L410 400', 'M310 192L410 400'].map((d) => path(d, 'cordline')).join('') + circle(150, 400, 15, 'flesh') + circle(410, 400, 15, 'flesh'),
  open ? [0, 1, 2, 3, 4, 5, 6].map((i) => ride(208 + ((i * 3) % 5) * 36, 14, 0, 380, 2.4, -i * 0.35, 'blood', 15)).join('')
    : [0, 1, 2, 3, 4].map((i) => `<circle cx="${200 + i * 40}" cy="${300 + (i % 2) * 34}" r="15" class="blood" style="animation:topic-nudge 1.4s ${(-i * 0.24).toFixed(2)}s ease-in-out infinite alternate"/>`).join(''),
  open ? '' : text(280, 90, 'zamknięte', 38, 'zero'), open ? arrow(500, 30, 500, 130, 'warm', 9) : arrow(500, 400, 500, 236, 'warm', 9));

/** Serce z kartki walentynkowej: tylko tam, gdzie chodzi o całe serce. */
const HEART = 'M280 356C150 262 116 204 116 146c0-50 38-84 82-84 34 0 64 18 82 54 18-36 48-54 82-54 44 0 82 34 82 84 0 58-34 116-164 210z';
const thump = (x: number, late: number) => group('', flap(x - 74, 128, x, 138), flap(x + 74, 128, x, 138), rect(x - 108, 112, 34, 32, 6, 'flesh'), rect(x + 74, 112, 34, 32, 6, 'flesh'))
  + `<g style="animation:topic-thump 2s ${late}s infinite both;transform-origin:${x}px 236px">${text(x, 258, 'puk', 76, 'one')}</g>`;
const box = (x: number, y: number, w: number, s: string) => rect(x - w / 2, y - 28, w, 56, 12, 'box') + text(x, y + 10, s, 29);

export function lesson(set: (m: Mood) => void, at: Record<'chamber' | 'door' | 'cord' | 'in' | 'out' | 'left' | 'hallL' | 'lungs' | 'body' | 'wall' | 'thin' | 'spark', THREE.Object3D>): Show {
  const calm = () => set(null), pumping = { at: at.chamber, radius: 0.47, view: V(0.04, 0.12, 1).normalize() };
  const steps: Step[] = [
    { level: 1, set: calm, picture: pic(path('M10 150H150l18-34 20 34h28l20 60 34-170 34 206 22-96h40l24-40 24 40H550', 'pulse flow', 'pathLength="1"'), text(280, 320, '100 000 razy', 62, 'one'), text(280, 372, 'na dobę', 34, 'dim')), say: 'Po co serce bije?', more: 'Robi to około 100 tysięcy razy na dobę, także teraz. Zajrzyjmy do środka i zobaczmy, po co.' },
    { level: 1, set: calm, picture: pic(
      `<g style="animation:topic-squash 1.8s ease-in-out infinite;transform-origin:150px 180px"><ellipse cx="150" cy="180" rx="118" ry="92" class="rubber"/><ellipse cx="116" cy="146" rx="34" ry="18" class="shine"/></g>`, rect(258, 164, 70, 32, 8, 'rubber'),
      [0, 1, 2].map((i) => `<circle cx="336" cy="180" r="10" class="blood" style="animation:topic-jet 1.8s ${(i * 0.13).toFixed(2)}s ease-in infinite both"/>`).join(''),
      path('M386 262h118v52a40 40 0 0 1-40 40h-38a40 40 0 0 1-40-40z', 'glass'), path('M392 290h106v24a36 36 0 0 1-36 36h-34a36 36 0 0 1-36-36z', 'blood'), path('M504 276h14a18 18 0 0 1 0 40h-14', 'cup-ear'), text(150, 340, 'ściska się', 32, 'dim'), text(150, 378, 'i rozluźnia', 32, 'dim')),
      say: 'To pompa wielkości pięści.', more: 'Ściska się i rozluźnia jak gumowa gruszka. Za każdym razem wypycha tyle krwi, ile mieści mała filiżanka.' },

    { level: 2, set: calm, tags: [{ text: 'poczekalnia', at: at.hallL }, { text: 'pompa', at: at.left }], picture: pic(
      rect(40, 30, 480, 360, 34, 'flesh'), rect(66, 56, 194, 118, 20, 'side-b'), rect(300, 56, 194, 118, 20, 'side-r'), rect(66, 200, 194, 164, 20, 'side-b'), rect(300, 200, 194, 164, 20, 'side-r'), rect(133, 170, 60, 34, 0, 'side-b'), rect(367, 170, 60, 34, 0, 'side-r'),
      text(163, 126, 'poczekalnia', 30), text(397, 126, 'poczekalnia', 30), text(163, 296, 'pompa', 40), text(397, 296, 'pompa', 40)),
      say: 'To tak naprawdę dwie pompy obok siebie.', more: 'Gruba ściana oddziela krew niebieską od czerwonej. Zaraz się okaże, czym się różnią. Nad każdą pompą jest poczekalnia, gdzie zbiera się krew.', term: 'komora (pompa) i przedsionek (poczekalnia)', note: 'Niebieska krew jest naprawdę ciemnoczerwona.' },
    { level: 2, set: () => set('fill'), focus: pumping, tags: [{ text: 'wejście', at: at.in }], picture: pic(pump(false), beads(false)), say: 'Pompa się rozluźnia i napełnia.', more: 'W środku robi się miejsce, więc krew wpływa do niej z poczekalni. Na koniec poczekalnia też się ściska i dopycha resztę.', term: 'rozkurcz' },
    { level: 2, set: () => set('squeeze'), focus: pumping, tags: [{ text: 'wyjście', at: at.out }], picture: pic(pump(true), beads(true)), say: 'Potem się ściska i wypycha krew.', more: 'Ściany grubieją, więc w środku jest ciasno. Krew musi uciec, jak woda ze ściskanej butelki.', term: 'skurcz' },

    { level: 3, set: () => set('open'), tags: [{ text: 'otwarte', at: at.door }], picture: doors(true), say: 'Skąd krew wie, którędy płynąć?', more: 'Nie wie. Pilnują tego drzwiczki. Gdy krew naciska z góry, rozchylają się i ją przepuszczają.', term: 'zastawka' },
    { level: 3, set: () => set('closed'), tags: [{ text: 'linki', at: at.cord }], picture: doors(false), say: 'W drugą stronę drzwiczki nie puszczą.', more: 'Gdy pompa się ściska, krew naciska od dołu i sama je zamyka. Linki je trzymają, żeby nie wywinęły się na drugą stronę.' },
    { level: 3, set: calm, picture: pic(thump(150, 0), thump(410, 0.62), text(150, 340, 'na wejściu', 32, 'dim'), text(410, 340, 'na wyjściu', 32, 'dim')), say: 'Puk-puk to dźwięk zamykających się drzwiczek.', more: 'Najpierw zamykają się drzwiczki na wejściu, a chwilę później te na wyjściu. To właśnie słyszy lekarz przez słuchawki.', term: 'tony serca' },

    { level: 2, set: calm, tags: [{ text: 'do płuc', at: at.lungs }, { text: 'do ciała', at: at.body }], picture: pic(
      path('M205 372H92V230H186', 'stream b'), path('M230 172V86', 'stream b'), path('M330 86V172', 'stream r'), path('M374 230H468V372H355', 'stream r'),
      rect(186, 176, 90, 106, 22, 'side-b'), rect(284, 176, 90, 106, 22, 'side-r'), box(280, 56, 170, 'płuca'), box(280, 372, 170, 'całe ciało')),
      say: 'Po co dwie pompy?', more: 'Niebieska wysyła krew do płuc po tlen. Krew wraca stamtąd bez rozpędu, więc czerwona pcha ją jeszcze raz, do całego ciała.', term: 'mały i duży obieg krwi' },
    { level: 2, set: calm, tags: [{ text: 'cienka ściana', at: at.thin }, { text: 'gruba ściana', at: at.wall }], picture: pic(
      path('M62 210v72a68 68 0 0 0 136 0v-72', 'wall-thin'), path('M352 196v80a78 78 0 0 0 156 0v-80', 'wall-thick'), arrow(130, 262, 130, 164, 'cold', 9), arrow(430, 262, 430, 40, 'warm', 13), text(130, 136, 'blisko', 34, 'zero'), text(454, 74, 'daleko', 34, 'one', 'start'), text(130, 404, 'do płuc', 30, 'dim'), text(430, 414, 'do ciała', 30, 'dim')),
      say: 'Czerwona pompa ma grubszą ścianę.', more: 'Płuca są tuż obok, a do głowy i stóp daleko. Tam trzeba pchać dużo mocniej, a grubszy mięsień ma więcej siły.' },

    { level: 1, set: () => set('spark'), tags: [{ text: 'stąd rusza sygnał', at: at.spark }], picture: pic(path(HEART, 'flesh'), [0, 1, 2].map((i) => moving('ring', 2.4, [196, 134], circle(196, 134, 150, 'ring-line'), -i * 0.8, 'ease-out infinite')).join(''), circle(196, 134, 15, 'spark'), text(280, 404, 'samo, raz za razem', 32, 'dim')),
      say: 'A kto każe sercu bić?', more: 'Nikt. W jego ścianie jest miejsce, które samo wysyła słaby prąd. Prąd biegnie po mięśniu, a mięsień się od niego ściska.', term: 'węzeł zatokowy', note: 'Na modelu prąd świeci. Naprawdę go nie widać.' },
    { level: 1, set: calm, picture: pic(person(280, 412, 400), path('M284 128C300 96 282 74 280 44', 'stream r'), path('M288 140C330 150 334 190 340 226', 'stream r'), path('M276 140C232 150 226 190 220 226', 'stream r'), path('M286 152C300 230 300 300 300 392', 'stream r'), path('M280 152C262 230 262 300 260 392', 'stream r'), circle(284, 136, 17, 'blood'), text(450, 110, 'tlen', 40, 'one'), text(450, 160, 'jedzenie', 34, 'one'), text(100, 112, 'całe okrążenie', 26, 'dim'), text(100, 156, '1 minuta', 38)),
      say: 'Bije, żeby tlen dotarł wszędzie.', more: 'Każda część ciała potrzebuje tlenu i jedzenia. Rozwozi je krew, a serce ją pcha. Całe okrążenie trwa około minuty.' },
  ];
  return { steps, end: calm };
}
