/**
 * Wspólne rzeczy scen zespołu B2 (SVG, bez three.js – plik pomocniczy, nie scena):
 * `biologia/blona-plynna-mozaika-i-plazmoliza`, `biologia/szlak-bialka-er-golgi`, `biologia/stan-zapalny-i-mikrobiota`.
 *
 * - `Z` – kolory znaczeniowe (te same rzeczy = ten sam kolor we wszystkich trzech scenach),
 * - `useTween` – płynne przejście wartości po zmianie stanu (samo staje; przy ograniczeniu ruchu od razu stan końcowy),
 * - `naDrodze` – punkt na łamanej (do prowadzenia cząsteczek i komórek po drodze).
 */
import { useEffect, useRef, useState } from "react";
import { smooth } from "../kit";
import { B } from "./svg-wspolne";

export const Z = {
  woda: B.cyan, // cząsteczki wody
  sol: B.sun, // substancja rozpuszczona (sól, cukier)
  tlen: "#e8707a", // O₂ – jak w `transport-we-krwi`
  glukoza: "#ecc35a", // glukoza – żółty romb, jak w `oddychanie-komorkowe`
  sod: "#f0a35e", // Na⁺
  potas: B.violet, // K⁺
  atp: B.accent, // energia / ATP – limonka, jak w `oddychanie-komorkowe`
  glowka: "#aeb4e8", // główka fosfolipidu
  ogon: "rgba(255,255,255,0.4)", // ogony kwasów tłuszczowych
  cholesterol: "#e7b45a",
  bialko: "#7f8fd6", // białka błonowe
  cukier: B.mint, // reszty cukrowe (glikokaliks, glikoproteiny)
  blona: "#d9d6ee", // błona w małej skali (kreska)
  sciana: "#9ccf8a", // ściana komórkowa (celuloza)
  antocyjany: "#9a5fd6", // sok komórkowy czerwonej cebuli
  krwinka: "#e8707a",
  jadro: "#8b7be0", // jądro – fiolet, jak w scenach 3D komórki
  er: "#62c9e0", // retikulum – błękit, jak w `cell-parts`
  golgi: "#ec7aa2", // aparat Golgiego – róż, jak w `cell-parts`
  rybosom: "#c9fff0",
  bialkoLancuch: "#f2c14e", // białko wydzielnicze (łańcuch koralików)
} as const;

/**
 * Płynne przejście do `target` w czasie `seconds` (smoothstep). Po dojściu pętla staje.
 * `enabled = false` (ograniczenie ruchu) – od razu wartość docelowa.
 * `from` – opcjonalna poprawka wartości startowej (np. pęknięta krwinka nie „zrasta się”: zaczynamy od nowej).
 */
export function useTween(
  target: number,
  seconds: number,
  enabled: boolean,
  from?: (cur: number) => number,
) {
  const [v, setV] = useState(target);
  const cur = useRef(target);
  const fromRef = useRef(from);
  fromRef.current = from;
  useEffect(() => {
    if (!enabled) {
      cur.current = target;
      setV(target);
      return;
    }
    const start = fromRef.current ? fromRef.current(cur.current) : cur.current;
    if (Math.abs(start - target) < 1e-6) {
      cur.current = target;
      setV(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const u = Math.min(1, Math.max(0, now - t0) / (seconds * 1000));
      const x = start + (target - start) * smooth(u);
      cur.current = x;
      setV(x);
      if (u < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, seconds, enabled]);
  return enabled ? v : target;
}

export type P2 = readonly [number, number];

/** Punkt na łamanej `pts` dla u ∈ [0, 1] (odcinki równej „długości” w u). */
export function naDrodze(pts: readonly P2[], u: number): P2 {
  const n = pts.length - 1;
  if (n <= 0) return pts[0] ?? [0, 0];
  const x = Math.min(1, Math.max(0, u)) * n;
  const i = Math.min(n - 1, Math.floor(x));
  const f = x - i;
  const a = pts[i]!;
  const b = pts[i + 1]!;
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
}
