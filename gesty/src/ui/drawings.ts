/** Rysunki póz: dla każdego palca środkowy staw i czubek, w polu 100 × 110. */
type Finger = [number, number, number, number];
const WRIST = [50, 104], MCP = [[26, 82], [36, 58], [47, 54], [58, 57], [68, 64]];
const curled: Finger[] = [[47, 41, 48, 63], [58, 44, 58, 65], [68, 52, 67, 68]];
const DRAWINGS = {
  loose: [[16, 66, 14, 50], [31, 40, 24, 30], [46, 34, 42, 18], [60, 38, 60, 22], [73, 50, 76, 37]],
  stop: [[22, 68, 25, 53], [38, 34, 40, 9], [48, 30, 48, 3], [58, 33, 56, 7], [66, 44, 64, 23]],
  cup: [[10, 62, 14, 40], [26, 38, 28, 16], [46, 32, 46, 10], [66, 36, 64, 15], [82, 50, 78, 31]],
  fist: [[26, 70, 46, 74], [36, 44, 38, 64], ...curled],
  point: [[26, 70, 42, 72], [35, 34, 34, 6], ...curled],
  pinch: [[16, 70, 12, 55], [25, 40, 13, 52], [46, 32, 45, 8], [60, 36, 63, 14], [74, 48, 82, 32]],
  bunch: [[24, 52, 42, 22], [31, 36, 42, 14], [46, 32, 47, 10], [60, 36, 52, 14], [70, 46, 55, 20]],
} satisfies Record<string, Finger[]>;

export type Drawing = keyof typeof DRAWINGS;

/** Ruch pokazywany na rysunku: obracanie dłoni, kołysanie, rozsuwanie rąk, łapanie i puszczanie. */
export type Motion = 'turn' | 'sway' | 'apart' | 'grab';

export function drawing(shapes: Drawing[], motion?: Motion): string {
  // Łapanie to na zmianę otwarta i zaciśnięta dłoń w tym samym miejscu.
  if (motion === 'grab') return `<div class="motion-grab">${drawing(['loose'])}${drawing(shapes)}</div>`;
  const palm = [WRIST, ...MCP].map((p) => p.join(',')).join(' ');
  const hands = shapes.map((shape, n) => {
    const fingers = (DRAWINGS[shape] as Finger[]).map(([px, py, tx, ty], i) => {
      const [mx, my] = MCP[i];
      return `<polyline points="${mx},${my} ${px},${py} ${tx},${ty}"/><circle cx="${tx}" cy="${ty}" r="4"/>`;
    }).join('');
    // Druga dłoń jest lustrzanym odbiciem pierwszej.
    return `<g class="hand"><g${n ? ' transform="translate(206 0) scale(-1 1)"' : ''}><polygon points="${palm}"/>${fingers}</g></g>`;
  }).join('');
  return `<svg${motion ? ` class="motion-${motion}"` : ''} viewBox="-6 -6 ${shapes.length > 1 ? 218 : 100} 118" aria-hidden="true">${hands}</svg>`;
}
