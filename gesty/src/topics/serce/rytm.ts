/**
 * Rytm serca: chwila uderzenia (0 = komory zaczynają się ściskać) i to, co w danym kroku pokazu ma trwać dłużej.
 * Poza pokazem serce bije równo, w tempie poziomu.
 */
interface Act {
  /** Poziom kroku: na głębszych czas całego widoku płynie wolniej, a tu liczymy w prawdziwych sekundach. */
  level: 1 | 2 | 3;
  /** Od której chwili uderzenia zacząć krok; po cofnięciu zawsze od tej samej. */
  from: number;
  /** Ile uderzeń na sekundę. Zero zatrzymuje serce w chwili `from`: drzwiczki stoją, a krew płynie albo napiera dalej. */
  rate: number;
  /** Ta część uderzenia, o której mowa: od, do i tempo, w jakim mija. */
  key?: [number, number, number];
  /** Pomniejszenie serca, gdy obok ma się zmieścić człowiek w prawdziwej skali. */
  zoom?: number;
}
const LIST = {
  gdzie: { level: 1, from: 0.8, rate: 1 },
  filizanka: { level: 1, from: 0.5, rate: 0.55, key: [0.98, 0.46, 0.13] },
  dwie: { level: 2, from: 0.5, rate: 0.36 },
  napelnianie: { level: 2, from: 0.46, rate: 0.8, key: [0.46, 0.98, 0.12] },
  sciskanie: { level: 2, from: 0.02, rate: 0.8, key: [0.02, 0.41, 0.095] },
  otwarte: { level: 3, from: 0.72, rate: 0 },
  zamkniete: { level: 3, from: 0.21, rate: 0 },
  puk: { level: 3, from: 0.9, rate: 0.36 },
  pluca: { level: 2, from: 0.9, rate: 0.6, zoom: 0.68 },
  cialo: { level: 2, from: 0.9, rate: 0.75, zoom: 0.225 },
  sciany: { level: 2, from: 0.9, rate: 0.6, key: [0.98, 0.5, 0.22] },
  prad: { level: 1, from: 0.57, rate: 0.35, key: [0.76, 0.42, 0.18] },
  calosc: { level: 1, from: 0.9, rate: 0.9, zoom: 0.4 },
} satisfies Record<string, Act>;
export type ActName = keyof typeof LIST;
/** Co robi serce w kolejnych krokach pokazu. */
export const ACTS: Record<ActName, Act> = LIST;

/** Tempa poziomów (`pace`), w tej samej kolejności co poziomy. */
export const PACE = [1, 0.3, 0.3] as const;
const inside = (g: number, a: number, b: number) => (a < b ? g >= a && g < b : g >= a || g < b);
const soft = (x: number) => { const t = Math.max(0, Math.min(1, x)); return t * t * t * (t * (t * 6 - 15) + 10); };

export function rhythm() {
  let act: Act | null = null, cycle = 0.55, start = 0, waiting = false, was = 1, zoom = 1, turned = 9;
  return {
    name: null as ActName | null,
    /** Liczba uderzeń od początku; część ułamkowa to chwila uderzenia. */
    get cycle() { return cycle; },
    /** Prawdziwe sekundy ostatniej klatki i od początku kroku. */
    real: 0, since: 0,
    get zoom() { return zoom; },
    /** Serce stoi w chwili, o której mowa. */
    get held() { return !!act && !act.rate && !waiting; },
    /** Ile razy serce ścisnęło się od początku kroku. */
    get beats() { return waiting ? 0 : Math.max(0, Math.floor(cycle - 0.05) - Math.floor(start - 0.05)); },
    play(name: ActName | null) {
      this.name = name;
      act = name && ACTS[name];
      this.since = 0;
      was = zoom;
      turned = 0;
      if (!act) { waiting = false; return; }
      start = Math.floor(cycle) + act.from;
      if (start < cycle) start++;
      waiting = true;
    },
    step(dt: number, level: number) {
      const s = dt / PACE[(act?.level ?? Math.round(level)) - 1];
      this.real = s;
      this.since += s;
      turned += s;
      zoom = was + ((act?.zoom ?? 1) - was) * soft(turned / 1.3);
      const g = cycle - Math.floor(cycle);
      if (!act) cycle += dt;
      else if (waiting) {
        // Do właściwej chwili serce dobija szybko, ale bez skoku.
        cycle = Math.min(start, cycle + s * 2.6);
        waiting = cycle < start;
      } else cycle += s * (act.key && inside(g, act.key[0], act.key[1]) ? act.key[2] : act.rate);
      return cycle - Math.floor(cycle);
    },
  };
}
export type Rhythm = ReturnType<typeof rhythm>;
