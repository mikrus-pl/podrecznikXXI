import type * as THREE from 'three';

/** Wspólne dla całego pokazu: co się teraz dzieje na modelu i kilka funkcji ruchu. */

/** Barwa kulki, której drogę śledzimy; na każdym poziomie ta sama. */
export const HERO = '#ff6a28';
export const TAU = Math.PI * 2;
/** Miękki start i koniec, poza przedziałem 0–1 stoi. */
export const ease = (x: number) => { const k = Math.max(0, Math.min(1, x)); return k * k * (3 - 2 * k); };
export const mod = (a: number, b: number) => ((a % b) + b) % b;
/** Punkt wokół pionowej osi: promień, kąt i wysokość. */
export const polar = (r: number, a: number, y: number, out: THREE.Vector3) => out.set(Math.cos(a) * r, y, Math.sin(a) * r);

/** Co pokazuje model w danym kroku. `zwykle`: nie ma pokazu i model wygląda tak jak zawsze. */
export type Act = 'zwykle' | 'czlowiek' | 'elektrownie' | 'dostawa' | 'falda' | 'rzeka' | 'pompy' | 'powrot' | 'kolo' | 'kieszen' | 'trzy' | 'roznosza' | 'sila';

/** Kroki na przeciętej fałdzie i kroki przy jednej maszynce. */
export const CUTAWAY: Act[] = ['rzeka', 'pompy', 'powrot'], MACHINE: Act[] = ['kolo', 'kieszen', 'trzy'];

/** Stan pokazu. Czas `t` liczy się od początku kroku, więc ruch zaczyna się zawsze od tej samej chwili. */
export function film() {
  let now = 0, from = 0, act: Act = 'zwykle';
  const eased: { goal: () => number; rate: number; value: number }[] = [];
  const is = (...acts: Act[]) => acts.includes(act);
  /** Liczba, która po zmianie kroku dochodzi do celu płynnie. Bez pokazu wszystkie są tam, gdzie były na początku. */
  const soft = (goal: () => number, rate = 5) => {
    const s = { goal, rate, value: goal() };
    eased.push(s);
    return () => s.value;
  };
  return {
    get act() { return act; },
    get playing() { return act !== 'zwykle'; },
    get t() { return now - from; },
    is, soft,
    /** Widoczność dodatku, który należy do podanych kroków. */
    only: (...acts: Act[]) => soft(() => (is(...acts) ? 1 : 0), 4),
    play(next: Act) { act = next; from = now; },
    tick(t: number, dt: number) {
      now = t;
      for (const s of eased) { const to = s.goal(), gap = to - s.value; s.value = Math.abs(gap) < 0.004 ? to : s.value + gap * (1 - Math.exp(-dt * s.rate)); }
    },
  };
}
export type Film = ReturnType<typeof film>;
