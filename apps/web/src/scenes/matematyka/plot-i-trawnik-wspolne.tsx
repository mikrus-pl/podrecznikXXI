/**
 * Wspólne narzędzia scen o polu i obwodzie (kl. IV): kratki-pola, plot-i-trawnik, metr-kwadratowy, pokoj-l.
 * Plik pomocniczy (bez `.scene`, więc nie jest sceną).
 *
 * Jeden kod kolorów we wszystkich czterech scenach:
 *   POLE  – wnętrze figury, kwadraty jednostkowe, trawnik (limonkowy akcent portalu),
 *   OBWOD – brzeg figury, płot, droga dookoła (błękitny).
 */
import { useEffect, useRef, useState } from "react";
import { useScene } from "../kit";
import { P } from "./plansza";

export const POLE = P.accent;
export const OBWOD = P.x;
/** odejmowany kawałek (wycięty róg, dopełnienie) – oszczędnie */
export const UBYTEK = P.warn;
export const TLO = "#0b0a17";

/**
 * Wartość zmierzająca do `target` ze stałą prędkością (jednostek na sekundę) – do liczenia „po kolei”
 * (kwadraty wskakują jeden po drugim, a nie wszystkie naraz). `enabled = false` → od razu wartość docelowa.
 * Zmiana `reset` (np. innej figury) zaczyna ruch od nowa – od wartości `from`.
 */
export function useLinear(target: number, speed: number, enabled = true, reset?: string, from = 0): number {
  const [cur, setCur] = useState(target);
  const ref = useRef(target);
  const lastReset = useRef(reset);
  useEffect(() => {
    if (reset !== lastReset.current) {
      lastReset.current = reset;
      ref.current = from;
    }
    if (!enabled || !Number.isFinite(target)) {
      ref.current = target;
      setCur(target);
      return;
    }
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const d = target - ref.current;
      const s = speed * dt;
      ref.current = Math.abs(d) <= s ? target : ref.current + Math.sign(d) * s;
      setCur(ref.current);
      if (ref.current !== target) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, speed, enabled, reset, from]);
  return cur;
}

/**
 * Lista obejrzanych już ustawień (np. kształtów ogródka) – trzymana w stanie widżetu pod kluczem `klucz`,
 * więc przetrwa ponowne zamontowanie sceny. Efekt zależy tylko od `item` (bez pętli aktualizacji).
 */
export function useWidziane(klucz: string, item: string | null): string[] {
  const scene = useScene();
  const raw = scene.state[klucz];
  const list = typeof raw === "string" && raw ? raw.split("|") : [];
  const ref = useRef({ list, set: scene.setValue });
  ref.current = { list, set: scene.setValue };
  useEffect(() => {
    const { list: l, set } = ref.current;
    if (item && !l.includes(item)) set(klucz, [...l, item].join("|"));
  }, [item, klucz]);
  return item && !list.includes(item) ? [...list, item] : list;
}

/** „1 kwadrat, 2 kwadraty, 5 kwadratów” – odmiana po polsku. */
export function odmiana(n: number, [jeden, kilka, wiele]: [string, string, string]): string {
  if (n === 1) return jeden;
  const d = n % 10;
  const s = n % 100;
  return d >= 2 && d <= 4 && (s < 12 || s > 14) ? kilka : wiele;
}
export const kwadratow = (n: number) => odmiana(n, ["kwadrat", "kwadraty", "kwadratów"]);
export const kratek = (n: number) => odmiana(n, ["kratka", "kratki", "kratek"]);

/** Liczba z odstępem tysięcy (10 000), jak w tekście lekcji. */
export const tys = (n: number) => Math.round(n).toLocaleString("pl-PL").replace(/ |\s/g, " ");

/** Odcinki brzegu figury złożonej z całych kratek (wspólne krawędzie znikają). */
export function brzeg(cells: { x: number; y: number }[]): [number, number, number, number][] {
  const key = (x: number, y: number) => `${x},${y}`;
  const has = new Set(cells.map((c) => key(c.x, c.y)));
  const out: [number, number, number, number][] = [];
  for (const { x, y } of cells) {
    if (!has.has(key(x, y - 1))) out.push([x, y, x + 1, y]);
    if (!has.has(key(x, y + 1))) out.push([x, y + 1, x + 1, y + 1]);
    if (!has.has(key(x - 1, y))) out.push([x, y, x, y + 1]);
    if (!has.has(key(x + 1, y))) out.push([x + 1, y, x + 1, y + 1]);
  }
  return out;
}

/** Wspólne style animacji (wskakujące kwadraty, płynne przesunięcia). */
export const STYL = `
  .pt-pop { animation: pt-pop .32s cubic-bezier(.2,.9,.3,1.25) both; transform-box: fill-box; transform-origin: center; }
  @keyframes pt-pop { from { opacity: 0; transform: scale(.35); } to { opacity: 1; transform: scale(1); } }
  .pt-mv { transition: transform .7s cubic-bezier(.3,.7,.2,1), opacity .45s; }
  .pt-fade { transition: opacity .45s; }
  @media (prefers-reduced-motion: reduce) { .pt-pop { animation: none; } .pt-mv, .pt-fade { transition: none; } }
`;
