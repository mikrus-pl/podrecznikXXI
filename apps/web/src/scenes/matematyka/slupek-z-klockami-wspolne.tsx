/**
 * Wspólne narzędzia scen o działaniach pisemnych (plik pomocniczy – bez `.scene`, więc nie jest sceną):
 * `slupek-z-klockami` i `dzielenie-banknoty`.
 *
 * - kolory rzędów klasy IV (te same co w `wspolne.tsx`, ale bez importu three.js – sceny SVG mają być lekkie),
 * - `useKrok`: animowany „numer zdarzenia” – scena rysuje stan pośredni między krokami rachunku,
 * - drobne funkcje czasu (odcinki osi czasu, wygładzanie) i polska odmiana liczebników.
 */
import { useEffect, useRef, useState } from "react";

/** Kolory rzędów: jedności – żółte, dziesiątki – niebieskie, setki – różowe, tysiące – fioletowe (zgodnie z `wspolne.tsx`). */
export const RZAD = [
  { nazwa: "jedności", skrot: "J", kolor: "#ffcc33" },
  { nazwa: "dziesiątki", skrot: "D", kolor: "#38e8ff" },
  { nazwa: "setki", skrot: "S", kolor: "#ff4f8b" },
  { nazwa: "tysiące", skrot: "T", kolor: "#b48cff" },
  { nazwa: "dziesiątki tysięcy", skrot: "DT", kolor: "#aeacc4" },
] as const;

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
/** Postęp 0–1 na odcinku [a, b] osi czasu zdarzenia. */
export const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
export const ease = (x: number) => {
  const t = clamp01(x);
  return t * t * (3 - 2 * t);
};
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Odmiana po liczebniku: odmiana(5, ["kostka", "kostki", "kostek"]) → "kostek". */
export function odmiana(n: number, formy: readonly [string, string, string]): string {
  const a = Math.abs(n);
  if (a === 1) return formy[0];
  const d = a % 10;
  const s = a % 100;
  if (d >= 2 && d <= 4 && !(s >= 12 && s <= 14)) return formy[1];
  return formy[2];
}

/**
 * Animowany numer zdarzenia: zmierza do `cel` ze stałą prędkością (`naSekunde` zdarzeń na sekundę) i zatrzymuje się –
 * w spoczynku nic się nie przerysowuje. Skok o więcej niż jedno zdarzenie pokazuje tylko ostatnie; cofnięcie jest natychmiastowe.
 * `klucz` (np. treść zadania) – gdy się zmieni, animacja zaczyna od razu od `cel`.
 */
export function useKrok(cel: number, wlaczona: boolean, klucz: string, naSekunde = 0.55): number {
  const [a, setA] = useState(cel);
  const ref = useRef(cel);
  const kl = useRef(klucz);
  useEffect(() => {
    if (!wlaczona || kl.current !== klucz) {
      kl.current = klucz;
      ref.current = cel;
      setA(cel);
      return;
    }
    if (cel <= ref.current) {
      ref.current = cel;
      setA(cel);
      return;
    }
    if (cel - ref.current > 1.001) ref.current = cel - 1;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const next = ref.current + naSekunde * dt;
      if (next >= cel) {
        ref.current = cel;
        setA(cel);
        return;
      }
      ref.current = next;
      setA(next);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [cel, wlaczona, klucz, naSekunde]);
  return a;
}

/** Płynne przejście jednej liczby (wykładnicze); zatrzymuje się po dojściu do celu. */
export function usePlynnie(cel: number, wlaczona: boolean, tempo = 7): number {
  const [v, setV] = useState(cel);
  const ref = useRef(cel);
  useEffect(() => {
    if (!wlaczona) {
      ref.current = cel;
      setV(cel);
      return;
    }
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const next = ref.current + (cel - ref.current) * (1 - Math.exp(-tempo * dt));
      if (Math.abs(next - cel) < 0.002) {
        ref.current = cel;
        setV(cel);
        return;
      }
      ref.current = next;
      setV(next);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [cel, wlaczona, tempo]);
  return v;
}

/** Cyfry liczby od jedności w górę: cyfry(305) → [5, 0, 3]. */
export function cyfry(n: number): number[] {
  const s = String(Math.max(0, Math.round(n)));
  return s
    .split("")
    .reverse()
    .map((c) => Number(c));
}
