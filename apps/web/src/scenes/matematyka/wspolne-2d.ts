/**
 * Czysta część wspólnych elementów scen matematycznych – BEZ three.js i drei (plik pomocniczy, nie scena).
 * Sceny SVG importują stąd, żeby nie dociągać biblioteki 3D (pilnuje tego `npm run check:bundle`).
 * Sceny 3D mogą importować z `./wspolne`, które eksportuje to samo plus elementy 3D (kratka, podpisy nad modelem).
 *
 * - kolory rzędów (jedności, dziesiątki, setki, tysiące) – te same we wszystkich scenach i w tekstach lekcji,
 * - formatowanie liczb po polsku (grupy po trzy cyfry, zapis słowny),
 * - funkcje wygładzające i płynne przejście liczb (`useTween`).
 */
import { useEffect, useRef, useState } from "react";

/** Kolory rzędów: jedności – żółte, dziesiątki – niebieskie, setki – różowe, tysiące – fioletowe. */
export const RZEDY = [
  { id: "jednosci", nazwa: "jedności", skrot: "J", kolor: "#ffcc33" },
  { id: "dziesiatki", nazwa: "dziesiątki", skrot: "D", kolor: "#38e8ff" },
  { id: "setki", nazwa: "setki", skrot: "S", kolor: "#ff4f8b" },
  { id: "tysiace", nazwa: "tysiące", skrot: "T", kolor: "#b48cff" },
] as const;

export const KOLOR = {
  lime: "#c6ff3d",
  cyan: "#38e8ff",
  violet: "#8b6cff",
  pink: "#ff4f8b",
  sun: "#ffcc33",
  mint: "#2ee59d",
  text: "#f4f2ff",
  muted: "#b3b0d3",
} as const;

export const noRaycast = () => null;

/* ───────────────────────── liczby po polsku ───────────────────────── */

const NBSP = " ";

/** Zapis z odstępami co trzy cyfry (od pięciu cyfr; czterocyfrowe bez odstępu, jak w polskiej typografii). */
export function fmt(n: number, groupFour = false): string {
  const s = String(Math.trunc(n));
  if (s.length <= 4 && !groupFour) return s;
  return s.replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
}

/** Cyfry liczby od najwyższego rzędu z numerem rzędu (0 = jedności). */
export function digits(n: number, minLen = 1): { d: number; place: number }[] {
  const s = String(Math.trunc(n)).padStart(minLen, "0");
  return s.split("").map((ch, i) => ({ d: Number(ch), place: s.length - 1 - i }));
}

const JED = ["", "jeden", "dwa", "trzy", "cztery", "pięć", "sześć", "siedem", "osiem", "dziewięć"];
const NAST = ["dziesięć", "jedenaście", "dwanaście", "trzynaście", "czternaście", "piętnaście", "szesnaście", "siedemnaście", "osiemnaście", "dziewiętnaście"];
const DZIES = ["", "", "dwadzieścia", "trzydzieści", "czterdzieści", "pięćdziesiąt", "sześćdziesiąt", "siedemdziesiąt", "osiemdziesiąt", "dziewięćdziesiąt"];
const SETKI = ["", "sto", "dwieście", "trzysta", "czterysta", "pięćset", "sześćset", "siedemset", "osiemset", "dziewięćset"];

function trzy(n: number): string[] {
  const s = Math.floor(n / 100);
  const r = n % 100;
  const out: string[] = [];
  if (s) out.push(SETKI[s]!);
  if (r >= 10 && r < 20) out.push(NAST[r - 10]!);
  else {
    if (r >= 20) out.push(DZIES[Math.floor(r / 10)]!);
    if (r % 10) out.push(JED[r % 10]!);
  }
  return out;
}

/** Odmiana: 1 tysiąc, 2–4 tysiące (ale 12–14 tysięcy), 5+ tysięcy. */
function forma(n: number, [jeden, kilka, wiele]: [string, string, string]) {
  if (n === 1) return jeden;
  const j = n % 10;
  const d = Math.floor(n / 10) % 10;
  return j >= 2 && j <= 4 && d !== 1 ? kilka : wiele;
}

/** Liczba słownie, po polsku (0 – 999 999 999). */
export function slownie(n: number): string {
  n = Math.trunc(n);
  if (n === 0) return "zero";
  const mln = Math.floor(n / 1_000_000);
  const tys = Math.floor(n / 1000) % 1000;
  const jed = n % 1000;
  const out: string[] = [];
  if (mln) out.push(...(mln === 1 ? [] : trzy(mln)), forma(mln, ["milion", "miliony", "milionów"]));
  if (tys) out.push(...(tys === 1 ? [] : trzy(tys)), forma(tys, ["tysiąc", "tysiące", "tysięcy"]));
  out.push(...trzy(jed));
  return out.join(" ");
}

/* ───────────────────────── animacja ───────────────────────── */

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const easeInOut = (x: number) => {
  const t = clamp01(x);
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
};
/** Wyskok z lekkim przestrzeleniem (pojawianie się klocka). */
export const backOut = (x: number) => {
  const t = clamp01(x);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * (t - 1) ** 3 + c1 * (t - 1) ** 2;
};
/** Odbicie przy upadku (kostka spada na matę). */
export const bounceOut = (x: number) => {
  let t = clamp01(x);
  const n1 = 7.5625;
  const d1 = 2.75;
  if (t < 1 / d1) return n1 * t * t;
  if (t < 2 / d1) return n1 * (t -= 1.5 / d1) * t + 0.75;
  if (t < 2.5 / d1) return n1 * (t -= 2.25 / d1) * t + 0.9375;
  return n1 * (t -= 2.625 / d1) * t + 0.984375;
};

/**
 * Płynne przejście liczb w scenach SVG (requestAnimationFrame): zwraca bieżące wartości zmierzające do `target`.
 * `enabled = false` (np. ograniczenie ruchu) – od razu wartości docelowe. Gdy zmieni się liczba wartości
 * (np. 4 wieże → 5), nie ma od czego płynąć – wartości od razu przeskakują do celu (zamiast NaN).
 */
export function useTween(target: number[], rate = 6, enabled = true): number[] {
  const [cur, setCur] = useState(target);
  const ref = useRef(target);
  const tgt = useRef(target);
  tgt.current = target;
  const key = target.join(",");
  useEffect(() => {
    if (!enabled || ref.current.length !== tgt.current.length) {
      ref.current = tgt.current;
      setCur(tgt.current);
      return;
    }
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const k = 1 - Math.exp(-rate * dt);
      const next = ref.current.map((v, i) => v + (tgt.current[i]! - v) * k);
      const done = next.every((v, i) => Math.abs(v - tgt.current[i]!) < 1e-3 * Math.max(1, Math.abs(tgt.current[i]!)));
      ref.current = done ? tgt.current : next;
      setCur(ref.current);
      if (!done) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [key, enabled, rate]);
  return cur.length === target.length ? cur : target;
}

export const smoothstep = (x: number) => {
  const t = clamp01(x);
  return t * t * (3 - 2 * t);
};
