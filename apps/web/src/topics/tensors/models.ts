/** Jednostką jest koszt jednego wspólnego bitu. D* to dolna granica, a nie pomiar D. */
export function tripodBound(a: number, b: number, c: number) {
  if (![a, b, c].every(v => v > 0 && Number.isFinite(v))) throw new RangeError("Ramiona muszą być dodatnie.");
  const total = a + b + c;
  const correction = 1 / (1 / a + 1 / b + 1 / c);
  return { total, correction, bound: total - correction };
}

/** §9.3 dla ramion jednostkowych. Wiersz odpowiada jednemu ustalonemu wejściu. */
export function slopePair(left: number, right: number) {
  if (!(left >= 0 && right >= 0 && left + right <= 1)) throw new RangeError("Niedopuszczalna para przesunięć.");
  return 2 / (1 + left) + 2 / (1 + right);
}

export function shadowAt(degrees: number) {
  const a = degrees * Math.PI / 180;
  const points = [[-2, -1.5], [-2, 1.5], [2, 1.5]].map(([x, y]) => ({
    x: x! * Math.cos(a) - y! * Math.sin(a),
    y: x! * Math.sin(a) + y! * Math.cos(a),
  }));
  const sides = ["AB", "BC", "CA"].map((name, i) => {
    const start = points[i]!, end = points[(i + 1) % 3]!;
    return { start, end, name, length: Math.abs(start.x - end.x) };
  });
  const xs = points.map(point => point.x);
  const left = Math.min(...xs), right = Math.max(...xs);
  return { points, sides, left, right, width: right - left };
}

/** Robocza krzywa (x/100)^(β−1/2). Poziom odniesienia wybiera uczeń. */
export function growthModel(hundredths: number, ceiling: number) {
  const excess = (hundredths - 50) / 100;
  const valueAt = (power: number) => 10 ** (excess * (power - 2));
  const crossLog = excess > 0 ? 2 + Math.log10(ceiling) / excess : null;
  return { excess, valueAt, crossLog };
}

/** Pełny podział do pojedynczych liczb. Każde dodawanie, odejmowanie i mnożenie ma wagę jeden. */
export function matrixWork(levels: number) {
  if (!Number.isInteger(levels) || levels < 1 || levels > 12) throw new RangeError("Liczba podziałów od 1 do 12.");
  const n = 2 ** levels;
  const ordinary = { products: n ** 3, sums: n ** 2 * (n - 1) };
  let products = 1;
  let sums = 0;
  for (let level = 1; level <= levels; level++) {
    const cellsPerBlock = 4 ** (level - 1);
    products *= 7;
    sums = 7 * sums + 18 * cellsPerBlock;
  }
  return { n, ordinary, strassen: { products, sums } };
}
