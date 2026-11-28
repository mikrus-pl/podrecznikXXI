/**
 * Czyste funkcje pomocnicze zestawu – bez three.js. Używają ich też sceny SVG, więc ten plik
 * nie może importować niczego z three / @react-three (inaczej sceny SVG ściągnęłyby WebGL, ~270 KB).
 */

/** Powtarzalny generator liczb losowych (ten sam układ przy każdym wczytaniu). */
export function seeded(seed = 1) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return ((s >>> 0) % 1_000_000) / 1_000_000;
  };
}

/** Płynne przejście 0→1 (smoothstep). */
export function smooth(x: number) {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
}
