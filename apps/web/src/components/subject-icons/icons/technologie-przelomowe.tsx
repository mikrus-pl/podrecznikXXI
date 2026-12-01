import "./technologie-przelomowe.css";

/* sieć 2–3–2: kolumny węzłów od wejścia do wyjścia */
const R = 3.5;
const WARSTWY = [
  { x: 10, ys: [17, 31] },
  { x: 24, ys: [10, 24, 38] },
  { x: 38, ys: [17, 31] },
];

/* połączenia kończą się na brzegu węzła, żeby nie prześwitywały przez puste kółka */
const POLACZENIA: string[] = [];
for (const [a, b] of WARSTWY.slice(0, -1).map((a, w) => [a, WARSTWY[w + 1] ?? a] as const)) {
  for (const y1 of a.ys) {
    for (const y2 of b.ys) {
      const dx = b.x - a.x;
      const dy = y2 - y1;
      const k = (R + 1) / Math.hypot(dx, dy);
      const f = (v: number) => +v.toFixed(2);
      POLACZENIA.push(`M${f(a.x + dx * k)} ${f(y1 + dy * k)}L${f(b.x - dx * k)} ${f(y2 - dy * k)}`);
    }
  }
}

/** Technologie przełomowe: sieć neuronowa – sygnał przechodzi warstwami, węzły zapalają się od wejścia do wyjścia. */
export default function TechnologiePrzelomowe() {
  return (
    <>
      <path className="si-dim" d={POLACZENIA.join("")} />
      {WARSTWY.map(({ x, ys }, w) =>
        ys.map((y) => (
          <g key={`${w}-${y}`}>
            <circle cx={x} cy={y} r={R} />
            <circle className={`si-fill si-technologie-przelomowe-w${w + 1}`} cx={x} cy={y} r={R} />
          </g>
        )),
      )}
    </>
  );
}
