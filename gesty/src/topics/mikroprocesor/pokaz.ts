import type * as THREE from 'three';
import { type Show, type Step, V } from '../../playground/objects/shapes';
import { NM } from './miary';
import { arrow, circle, group, lamp, path, pic, rect, text } from '../plansza';

/**
 * Pokaz „Jak komputer liczy 2 + 2” dla kogoś, kto nigdy o tym nie słyszał. Tranzystor to kran dla prądu, sygnał to lampka,
 * a dodawanie to gaszenie i zapalanie lampek. Fachowe nazwy padają najwyżej raz, małym drukiem.
 */
type Bit = 0 | 1;

/** Rura z zasuwą: zamknięta zatrzymuje kulki, otwarta je przepuszcza. Środek zasuwy w (280, y). */
const valve = (y: number, open: boolean) => {
  const up = open ? -66 : 0;
  const balls = Array.from({ length: open ? 11 : 6 }, (_, i) => `<circle r="11" cx="0" cy="${y - 14 + (i % 2) * 28}" class="${open ? 'run' : 'bounce'}" style="animation-delay:${(-i * (open ? 0.38 : 0.55)).toFixed(2)}s"/>`).join('');
  return rect(20, y - 36, 520, 72, 10, 'pipe') + balls
    + `<g transform="translate(0 ${up})">${rect(268, y - 36, 24, 72, 4, open ? 'warm-fill' : 'metal')}${rect(274, y - 92, 12, 60, 0, 'metal')}${rect(232, y - 108, 96, 22, 11, open ? 'warm-fill' : 'metal')}</g>`;
};
/** Zwykły kran kuchenny z kapiącą wodą. */
const tap = () => path('M30 92h110a40 40 0 0 1 40 40v26', 'faucet') + path('M96 86V52', 'stem') + path('M66 48h60', 'grip-bar')
  + [0, 1, 2, 3].map((i) => `<ellipse cx="180" cy="176" rx="7" ry="11" class="water" style="animation:topic-fall 1.6s ${(-i * 0.4).toFixed(1)}s linear infinite"/>`).join('');

/** Rząd lampek wartych 4, 2 i 1. */
const row = (n: number, y: number, r = 26, cls = '', worth = false) => group(cls, ...[4, 2, 1].map((v, i) => lamp(80 + i * 110, y, !!(n & v), r) + (worth ? text(80 + i * 110, y - r - 24, String(v), 30, 'dim') : '')));

const counting = () => pic(text(80, 34, '4', 32, 'one'), text(190, 34, '2', 32, 'one'), text(300, 34, '1', 32, 'one'), text(356, 33, 'tyle są warte', 26, 'dim', 'start'),
  ...[1, 2, 3, 4].map((n, i) => row(n, 88 + i * 90, 25, `r${i + 1}`) + group(`r${i + 1}`, text(420, 100 + i * 90, `= ${n}`, 42))));

/** 2 + 2: dwie lampki warte 2 gasną, a zapala się jedna warta 4. */
const adding = () => pic(row(2, 92, 30, '', true), row(2, 206, 30), text(424, 104, '= 2', 40), text(424, 218, '= 2', 40), text(20, 160, '+', 44, 'dim'),
  path('M30 268H500', 'rule'), group('r3', row(4, 332, 30), text(424, 344, '= 4', 46, 'one')),
  // Dwie dwójki łączą się i wędrują na miejsce czwórki.
  `<g class="hop">${circle(190, 92, 15, 'spark')}</g><g class="hop late">${circle(190, 206, 15, 'spark')}</g>`);

/**
 * Dlaczego lampka gaśnie: prąd idzie z góry do lampki albo, gdy oba krany pod spodem są odkręcone, ucieka do odpływu.
 * Naprawdę pilnują tego jeszcze dwa górne krany, które odcinają dopływ; tu wystarczy sama zasada.
 */
const team = (a: Bit, b: Bit) => {
  const both = a && b, plate = (y: number, on: Bit) => `<g transform="translate(${on ? -58 : 0} 0)">${rect(222, y - 9, 76, 18, 4, on ? 'warm-fill' : 'metal')}${rect(196, y - 7, 34, 14, 3, 'metal')}</g>`;
  const wire = (y: number, on: Bit) => path(`M112 ${y}H${on ? 138 : 196}`, `wire ${on ? 'v1' : 'v0'}`);
  return pic(path('M226 24V372M294 24V88H372M294 128V372M372 128H294', 'channel'), wire(196, a), wire(300, b), plate(196, a), plate(300, b), lamp(72, 190, !!a, 34), lamp(72, 294, !!b, 34),
    ...[0, 1, 2, 3, 4].map((k) => (both ? `<circle cx="260" cy="20" r="11" class="ball" style="animation:topic-drain 2.6s ${(-k * 0.52).toFixed(2)}s linear infinite"/>` : `<circle cx="260" cy="20" r="11" class="ball" style="animation:topic-feed 2.4s ${(-k * 0.48).toFixed(2)}s linear infinite"/>`)),
    both ? '' : circle(244, 170, 11, 'ball') + circle(274, 166, 11, 'ball'), lamp(440, 102, !both, 48), text(440, 226, both ? 'gaśnie' : 'świeci', 32, both ? 'zero' : 'one'), text(318, 372, 'odpływ', 30, 'dim', 'start'), text(318, 40, 'prąd', 30, 'dim', 'start'));
};

/** Pięć grupek dodaje dwie dwójki. Układ połączeń jest prawdziwy, tylko narysowany bez znaków fachowych. */
const chain = () => {
  const wire = (d: string, on: Bit, step: number) => path(d, 'wire') + path(d, `wire flow ${on ? 'v1' : 'v0'} r${step}`, 'pathLength="1"');
  const crew = (x: number, y: number) => rect(x, y - 30, 56, 60, 10, 'box') + [[28, -12], [28, 12]].map(([p, q]) => circle(x + p, y + q, 6, 'metal')).join('');
  return pic(
    wire('M80 80H270', 1, 1), wire('M80 250H270', 1, 1), wire('M110 80V152H150', 1, 1), wire('M110 250V178H150', 1, 1),
    wire('M206 165H236V104H270', 0, 2), wire('M236 165V226H270', 0, 2), wire('M236 226V352H270', 0, 2),
    wire('M326 92H356V152H380', 1, 3), wire('M326 238H356V178H380', 1, 3), wire('M326 352H440', 1, 3), wire('M436 165H452', 0, 4),
    crew(150, 165), crew(270, 92), crew(270, 238), crew(270, 352), crew(380, 165), lamp(46, 76, true, 28), lamp(46, 246, true, 28), text(46, 32, '2', 28, 'dim'), text(46, 322, '2', 28, 'dim'),
    group('r4', lamp(486, 162, false, 30), text(542, 172, '2', 28, 'dim')), group('r3', lamp(476, 348, true, 32), text(542, 360, '4', 32, 'one')));
};

interface Handles {
  transistor: (on: Bit | 'blink' | null) => void;
  gate: (inputs: [Bit, Bit] | null) => void;
  at: Record<'way' | 'lid' | 'first' | 'second' | 'cell' | 'wire', THREE.Object3D>;
}

export function lesson({ transistor, gate, at }: Handles): Show {
  const shut = () => transistor(0), open = () => transistor(1), put = (a: Bit, b: Bit) => () => gate([a, b]);
  // Kran oglądamy z boku, trochę z góry: widać naraz drogę i to, co nad nią.
  const near = { at: at.way, radius: 31 * NM, view: V(0.2, 0.32, 1).normalize() }, cell = { at: at.cell, radius: 104 * NM };
  const steps: Step[] = [
    { level: 1, picture: pic(text(280, 210, '2 + 2 = ?', 104), text(280, 300, 'jak on to robi?', 34, 'dim')), say: 'To on liczy wszystko w komputerze.', more: 'Gra, film i wiadomość to dla niego rachunki. Zobaczmy, jak radzi sobie z czymś prostym.', term: 'procesor' },

    { level: 4, set: shut, focus: near, tags: [{ text: 'kran dla prądu', at: at.lid }], picture: pic(tap(), valve(340, false), text(330, 100, 'zwykły kran', 30, '', 'start'), text(330, 138, 'puszcza wodę', 28, 'dim', 'start'), text(540, 410, 'ten jest dla prądu', 28, 'dim', 'end')), say: 'W środku są maleńkie krany.', more: 'Jest ich ponad 10 miliardów. Zamiast wody płynie w nich prąd: te białe kulki.', term: 'tranzystor' },
    { level: 4, set: shut, focus: near, tags: [{ text: 'tu nie ma przejścia', at: at.way }], picture: pic(valve(220, false), text(280, 340, 'zakręcony', 40, 'zero')), say: 'Kran zakręcony: prąd nie płynie.', more: 'Kulki dochodzą do zamkniętego miejsca i zawracają. Żadna nie przechodzi na drugą stronę.' },
    { level: 4, set: open, focus: near, tags: [{ text: 'sygnał przyszedł tędy', at: at.lid }], picture: pic(arrow(280, 6, 280, 64, 'warm', 9), valve(240, true), text(320, 44, 'sygnał', 34, 'one', 'start'), text(280, 350, 'odkręcony', 40, 'one')), say: 'Kran odkręcony: prąd płynie.', more: 'Odkręca go sygnał, czyli prąd, który przyszedł innym kabelkiem. Dlatego jeden kran może odkręcić następny.' },
    { level: 4, set: () => transistor('blink'), focus: near, picture: pic(lamp(150, 150, false, 66), lamp(410, 150, true, 66), text(150, 320, '0', 84, 'zero'), text(410, 320, '1', 84, 'one'), text(150, 380, 'nie ma prądu', 28, 'dim'), text(410, 380, 'jest prąd', 28, 'dim')), say: 'Komputer zna tylko dwie cyfry.', more: 'Kabelek z prądem to 1, kabelek bez prądu to 0. Narysujemy to jako lampkę: świeci albo nie świeci.' },

    { level: 2, tags: [{ text: 'sygnał biegnie kabelkiem', at: at.wire }], picture: counting(), say: 'Z lampek układa się liczby.', more: 'Każda jest coś warta: 1, 2 albo 4. Dodaj te, które świecą. Trzy to dwa i jeden.' },
    { level: 2, picture: adding(), say: 'A teraz 2 + 2.', more: 'Dwie dwójki to cztery. Na dole ma więc świecić tylko lampka warta 4. Ale kto o tym decyduje?' },

    { level: 3, set: put(1, 0), focus: cell, tags: [{ text: 'odkręcony', at: at.first }, { text: 'zakręcony', at: at.second }], picture: team(1, 0), say: 'Skąd wiadomo, co zgasić, a co zapalić?', more: 'Prąd idzie do lampki albo do odpływu. Odpływu pilnują dwa krany, jeden za drugim. Jeden jest zakręcony, więc lampka świeci.' },
    { level: 3, set: put(1, 1), focus: cell, tags: [{ text: 'prąd ucieka tędy', at: at.second }], picture: team(1, 1), say: 'Odkręcone oba? Lampka gaśnie.', more: 'Teraz cały prąd ucieka do odpływu. Krany niczego nie rozumieją, a jednak zdecydowały.', term: 'bramka logiczna' },

    { level: 2, picture: chain(), say: 'Takie grupki kranów razem umieją dodawać.', more: 'Podają sobie sygnał, a każda decyduje o jednej rzeczy. Weszły dwie dwójki, na końcu świeci czwórka.' },
    { level: 1, picture: pic(text(280, 200, '2 + 2 = 4', 104, 'one'), text(280, 290, 'miliardy takich rachunków', 32, 'dim'), text(280, 332, 'w każdej sekundzie', 32, 'dim')), say: 'I to cały sekret.', more: 'Komputer nie myśli. Bardzo szybko odkręca i zakręca miliardy maleńkich kranów.' },
  ];
  return { steps, end: () => { transistor(null); gate(null); } };
}
