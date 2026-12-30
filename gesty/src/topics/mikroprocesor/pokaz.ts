import type { Label, Show, Step } from '../../playground/objects/shapes';
import { board, text } from '../plansza';

/**
 * Pokaz „jak procesor liczy 2 + 2”: przełącznik → bramka → dodawanie. Klocki plansz są w `../plansza.ts`:
 * `v1` i `v0` to przewód z napięciem i bez, `r1`–`r6` to kolejność pojawiania się. Wartość zawsze widać też jako cyfrę, nie tylko jako barwę.
 */
type Bit = 0 | 1;


/** Tranzystor jako przełącznik: źródło, dren i bramka nad drogą między nimi. */
function toggle(on: boolean, y: number, says: string): string {
  const dots = Array.from({ length: on ? 9 : 5 }, (_, i) => `<circle r="6" cx="0" cy="${y + 84 + (i % 2) * 14}" class="${on ? 'run' : 'bounce'}" style="animation-delay:${(-i * (on ? 0.33 : 0.47)).toFixed(2)}s"/>`).join('');
  return `<g>
    <rect x="20" y="${y + 66}" width="160" height="50" rx="8" class="box"/><rect x="250" y="${y + 66}" width="160" height="50" rx="8" class="box"/>
    ${on ? `<rect x="176" y="${y + 70}" width="78" height="42" class="way"/>` : ''}
    <rect x="180" y="${y + 14}" width="70" height="40" rx="6" class="wire-box ${on ? 'v1' : 'v0'}"/>
    ${dots}
    ${text(215, y + 41, on ? '0,7 V' : '0 V', 20, on ? 'dark' : '')}${text(100, y + 54, 'źródło', 18, 'dim')}${text(330, y + 54, 'dren', 18, 'dim')}
    ${text(470, y + 74, on ? '1' : '0', 64, on ? 'one' : 'zero')}${text(470, y + 106, says, 18, 'dim')}
  </g>`;
}

const ROWS: [Bit, Bit][] = [[0, 0], [1, 0], [0, 1], [1, 1]];
const nand = (a: Bit, b: Bit): Bit => (a && b ? 0 : 1);
const digit = (x: number, y: number, v: Bit, size = 26, cls = '') => text(x, y, String(v), size, `${v ? 'one' : 'zero'} ${cls}`);
/** Kształt bramki NAND: lewy górny róg w (x, y), wysokość 60, wyjście w (x + 82, y + 30). */
const symbol = (x: number, y: number) => `<path d="M${x} ${y}h34a30 30 0 0 1 0 60h-34z" class="box"/><circle cx="${x + 72}" cy="${y + 30}" r="7" class="box"/>`;

/** Bramka z bieżącym stanem i tabela, która zapełnia się wiersz po wierszu. `row` = −1: jeszcze pusta. */
function truth(row: number, done = false): string {
  const [a, b] = ROWS[Math.max(0, row)], y = nand(a, b), v = (x: Bit) => (x ? 'v1' : 'v0');
  const cell = 46, top = 178;
  return board(520, 380,
    `<path d="M110 50h110" class="wire ${v(a)}"/><path d="M110 98h110" class="wire ${v(b)}"/><path d="M299 74h100" class="wire ${v(y)}"/>`, symbol(220, 44),
    text(48, 57, 'A', 24, 'dim'), digit(84, 58, a), text(48, 105, 'B', 24, 'dim'), digit(84, 106, b), digit(424, 83, y), text(474, 82, 'wyjście', 18, 'dim'),
    text(130, top - 12, 'A', 20, 'dim'), text(230, top - 12, 'B', 20, 'dim'), text(370, top - 12, 'wyjście', 20, 'dim'),
    ...ROWS.map(([p, q], i) => {
      const at = top + i * cell, known = done || i <= row;
      return `<g>${i === row && !done ? `<rect x="70" y="${at + 2}" width="380" height="${cell - 4}" rx="8" class="mark"/>` : ''}<path d="M70 ${at}h380" class="rule"/>
        ${digit(130, at + 33, p)}${digit(230, at + 33, q)}${known ? digit(370, at + 33, nand(p, q), 28, i === row && !done ? 'r3' : '') : text(370, at + 32, '?', 24, 'dim')}</g>`;
    }));
}

/** Dodawanie 010 + 010 w słupku. `done`: ile kolumn od prawej już policzono, `now`: która jest liczona (0 = jedynki). */
function sum(done: number, now = -1): string {
  const xs = [270, 180, 90], two: Bit[] = [0, 1, 0], out: Bit[] = [0, 0, 1];
  return board(520, 360,
    now >= 0 ? `<rect x="${xs[now] - 42}" y="8" width="84" height="336" rx="10" class="mark"/>` : '',
    ...['jedynki', 'dwójki', 'czwórki'].map((s, i) => text(xs[i], 36, s, 18, 'dim')),
    ...two.map((v, i) => digit(xs[i], 140, v, 46) + digit(xs[i], 210, v, 46)),
    text(28, 210, '+', 40, 'dim'), '<path d="M34 236h290" class="rule"/>',
    ...out.map((v, i) => (i < done ? digit(xs[i], 300, v, 52, i === now ? 'r3' : '') : '')),
    done >= 2 ? `<path d="M${xs[1] - 24} 158C${xs[1] - 48} 150 ${xs[1] - 40} 92 ${xs[2] + 20} 84" pathLength="1" class="carry ${now === 1 ? 'r4' : ''}"/>${digit(xs[2], 92, 1, 30, now === 1 ? 'r5' : '')}` : '',
    text(430, 140, '= 2', 34, 'dim'), text(430, 210, '= 2', 34, 'dim'), done === 3 ? text(430, 300, '= 4', 42, 'one r4') : '');
}

/** Półsumator z pięciu bramek NAND dla 1 + 1. Sygnał dochodzi do kolejnych bramek po kolei. */
function adder(): string {
  const wire = (d: string, v: Bit, step: number) => `<path d="${d}" class="wire"/><path d="${d}" pathLength="1" class="wire flow ${v ? 'v1' : 'v0'} r${step}"/>`;
  const dot = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="5" class="knot"/>`;
  return board(640, 400,
    // Wejścia A i B; każde idzie do pierwszej bramki i do jednej z drugiej pary.
    wire('M56 60H300', 1, 1), wire('M56 240H300', 1, 1), wire('M100 60V135H140', 1, 1), wire('M100 240V165H140', 1, 1),
    wire('M222 150H262V90H300', 0, 2), wire('M262 150V210H300', 0, 2), wire('M262 210V335H300M282 335V365H300', 0, 2),
    wire('M382 75H420V135H460', 1, 3), wire('M382 225H420V165H460', 1, 3), wire('M382 350H542', 1, 3), wire('M542 150H556', 0, 4),
    symbol(140, 120), symbol(300, 45), symbol(300, 195), symbol(300, 320), symbol(460, 120), dot(100, 60), dot(100, 240), dot(262, 150), dot(262, 210), dot(282, 335),
    text(22, 67, 'A', 20, 'dim'), digit(43, 68, 1), text(22, 247, 'B', 20, 'dim'), digit(43, 248, 1),
    digit(240, 142, 0, 24, 'r2'), digit(400, 68, 1, 24, 'r3'), digit(400, 250, 1, 24, 'r3'),
    digit(580, 162, 0, 40, 'r4'), text(588, 192, 'zostaje', 18, 'dim'), digit(566, 364, 1, 40, 'r3'), text(566, 394, 'dalej', 18, 'dim'));
}

/** Dwójka jako przełączniki: ile warta jest każda kolumna. */
function columns(): string {
  const xs = [100, 220, 340], worth = [4, 2, 1], bits: Bit[] = [0, 1, 0];
  return board(520, 220,
    ...xs.map((x, i) => `<rect x="${x - 46}" y="52" width="92" height="92" rx="12" class="wire-box ${bits[i] ? 'v1' : 'v0'}"/>${text(x, 116, String(bits[i]), 52, bits[i] ? 'dark' : '')}${text(x, 34, `warta ${worth[i]}`, 18, 'dim')}`),
    text(450, 114, '= 2', 42, 'one'), text(220, 184, '0 czwórek, 1 dwójka, 0 jedynek', 20, 'dim'));
}

interface Handles {
  transistor: (on: Bit | null) => void;
  gate: (inputs: [Bit, Bit] | null) => void;
  labels: { gate: Label; channel: Label; source: Label; drain: Label; a: Label; b: Label; y: Label };
}

export function lesson({ transistor, gate, labels: l }: Handles): Show {
  const off = () => transistor(0), on = () => transistor(1), put = (a: Bit, b: Bit) => () => gate([a, b]);
  const ends = [l.source, l.drain, l.gate], pins = [l.a, l.b, l.y];
  const steps: Step[] = [
    { level: 1, say: 'Ile to jest 2 + 2?', more: 'Procesor liczy maleńkimi przełącznikami, które przewodzą prąd albo nie. Zobaczmy najpierw jeden z nich.' },

    { level: 4, set: off, labels: ends, say: 'To jeden przełącznik: tranzystor.', more: 'Elektrony mają przejść od źródła do drenu. Ich ruch to prąd. Drogi pilnuje bramka pośrodku.' },
    { level: 4, set: off, labels: [l.gate, l.channel], board: board(540, 130, toggle(false, 0, 'nie płynie')), say: 'Bez napięcia na bramce prąd nie płynie.', more: 'Między źródłem a drenem nie ma drogi, więc elektrony zawracają. Brak napięcia to dla procesora 0.' },
    { level: 4, set: on, labels: [l.gate, l.channel], board: board(540, 130, toggle(true, 0, 'płynie')), say: 'Napięcie na bramce włącza prąd.', more: 'Bramka przyciąga elektrony pod powierzchnię krzemu. Powstaje kanał i elektrony płyną do drenu. Napięcie to 1.' },
    { level: 4, set: on, labels: [l.gate, l.channel], board: board(540, 270, toggle(false, 0, 'nie płynie'), toggle(true, 138, 'płynie')), say: '0 i 1 to dwa różne napięcia.', more: 'Zero wyłącza ten przełącznik, a jedynka go włącza. Nic się tu nie zgina ani nie styka, dlatego działa miliardy razy na sekundę.' },

    { level: 3, set: put(0, 0), labels: pins, board: truth(-1), say: 'Cztery przełączniki tworzą bramkę logiczną.', more: 'Ma dwa wejścia, A i B, oraz jedno wyjście. Przewód z napięciem świeci na bursztynowo: to jest 1.' },
    { level: 3, set: put(0, 0), labels: pins, board: truth(0), say: 'Dwa zera na wejściach dają 1.', more: 'Dolne przełączniki są wyłączone. Górne działają odwrotnie: przy zerze przewodzą i łączą wyjście z zasilaniem.' },
    { level: 3, set: put(1, 0), labels: pins, board: truth(1), say: 'Jedna jedynka nic nie zmienia.', more: 'Dolne przełączniki stoją jeden za drugim. Jeden z nich jest wyłączony, więc droga do masy, czyli do 0 V, jest przerwana.' },
    { level: 3, set: put(0, 1), labels: pins, board: truth(2), say: 'W drugą stronę jest tak samo.', more: 'Teraz wyłączony jest drugi z dolnych przełączników. Droga do masy znowu jest przerwana i wyjście nadal ma 1.' },
    { level: 3, set: put(1, 1), labels: pins, board: truth(3), say: 'Dopiero dwie jedynki dają 0.', more: 'Oba dolne przełączniki przewodzą. Elektrony płyną z masy na wyjście i napięcie na nim znika.' },
    { level: 3, set: put(1, 1), labels: pins, board: truth(3, true), say: 'To cała bramka NAND.', more: 'Z samych takich bramek można zbudować układ, który liczy: wyjście jednej łączy się z wejściem następnej.' },

    { level: 2, board: columns(), say: 'Dwójka zapisana zerami i jedynkami to 010.', more: 'Każde miejsce jest warte dwa razy więcej niż to po jego prawej stronie: 1, 2, 4 i tak dalej.' },
    { level: 2, board: sum(1, 0), say: 'Dodajemy od prawej: 0 + 0 = 0.', more: 'Tak samo jak w dodawaniu pisemnym, tylko cyfry są dwie: 0 i 1.' },
    { level: 2, board: sum(2, 1), say: '1 + 1 to dwie dwójki, czyli jedna czwórka.', more: 'W kolumnie dwójek zostaje 0, a jedynka przechodzi do kolumny czwórek. W zwykłym dodawaniu przechodzi tak dziesiątka.' },
    { level: 2, board: adder(), say: 'Tę kolumnę liczy pięć bramek NAND.', more: 'Na wejścia A i B trafia 1. Sygnał biegnie od bramki do bramki, a na końcu wychodzą dwa wyniki: 0 zostaje, 1 idzie dalej.' },
    { level: 2, board: sum(3, 2), say: 'Wynik to 100, czyli jedna czwórka.', more: 'W kolumnie czwórek są dwa zera i przeniesiona jedynka, razem 1. Procesor policzył: 2 + 2 = 4.' },

    { level: 1, board: sum(3), say: '2 + 2 = 4', more: 'Prawdziwy procesor potrzebuje na to mniej niż miliardowej części sekundy. Jego układ dodający jest większy, ale zbudowany z takich samych przełączników.' },
  ];
  return { steps, end: () => { transistor(null); gate(null); } };
}
