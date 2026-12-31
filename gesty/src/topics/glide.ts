/** Ile widać w pionie z odległości 1. */
const SEEN = 0.77;
/** Jak chętnie kamera się oddala zamiast sunąć w bok. */
const RISE = 1.35 ** 2;

/**
 * Najspokojniejsza droga kamery między dwoma miejscami: najpierw oddala się tyle, żeby było widać oba, a dopiero potem zbliża
 * (van Wijk i Nuij, „Smooth and efficient zooming and panning”, 2003). `from` i `to` to odległości kamery na początku i na końcu,
 * a `gap` to odległość między miejscami. `at(k)` zwraca odległość kamery i przebytą część drogi w bok.
 */
export function glide(from: number, to: number, gap: number): { long: number; at: (k: number) => [number, number] } {
  const a = from * SEEN, b = to * SEEN, span = b * b - a * a, wide = RISE * RISE * gap * gap;
  const start = -Math.asinh((span + wide) / (2 * a * RISE * gap)), end = -Math.asinh((span - wide) / (2 * b * RISE * gap));
  const long = (end - start) / Math.sqrt(RISE), c = Math.cosh(start), s = Math.sinh(start);
  return {
    long,
    at: (k) => {
      const x = start + (end - start) * k;
      return [(a * c) / Math.cosh(x) / SEEN, (a / (RISE * gap)) * (c * Math.tanh(x) - s)];
    },
  };
}
