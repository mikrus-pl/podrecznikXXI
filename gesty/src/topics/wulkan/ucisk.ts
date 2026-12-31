import * as THREE from 'three';
import { fading, V } from '../../playground/objects/shapes';
import { arrow, FORCE } from '../znaki';
import { HALF, pipe, way } from './wspolne';

/** Punkt tuż przed ścianą przekroju: `side` 1 to ściana po prawej, `r` odległość od komina. */
export const wall = (side: number, r: number, y: number) => way(side * HALF).multiplyScalar(r).addScaledVector(way(side * (HALF - Math.PI / 2)), 0.012).setY(y);
const DOWN = V(0, -1, 0);

/** Skały cisną: fioletowe strzałki na komin, w dół nad zbiornikiem i na zbiornik ze wszystkich stron. Tylko w pokazie. */
export function pressure() {
  const group = new THREE.Group(), on = { pipe: 0, down: 0, tank: 0 }, from = V(0, 0, 0);
  const add = (thick: number, k: keyof typeof on) => { const a = arrow(FORCE, thick); group.add(fading(a.group, () => (on[k] > 0.01 ? 1 : 0))); return a; };
  // Na komin z obu stron: im wyżej, tym mniej skał zostało nad głową.
  const pipes = [1, -1].flatMap((side) => [0, 1, 2, 3, 4].map((i) => {
    const k = i / 4, out = way(side * HALF);
    return { a: add(0.0072 - 0.0036 * k, 'pipe'), side, y: -0.37 + 0.68 * k, long: 0.2 - 0.15 * k, out, dir: out.clone().negate(), face: wall(side, 0, 0) };
  }));
  const downs = [1, -1].map((side) => ({ a: add(0.0055, 'down'), at: wall(side, 0.27, -0.27) }));
  // Kąt liczony od środka zbiornika; powyżej 90° po lewej ścianie.
  const tanks = [-14, 18, 48, 76, 104].map((deg) => {
    const side = deg > 90 ? -1 : 1, k = THREE.MathUtils.degToRad(Math.min(deg, 180 - deg)), n = new THREE.Vector2(Math.cos(k) / 0.356, Math.sin(k) / 0.135).normalize(), out = way(side * HALF).multiplyScalar(n.x).setY(n.y);
    return { a: add(0.0036, 'tank'), tip: wall(side, 0.356 * Math.cos(k) + n.x * 0.04, -0.6 + 0.135 * Math.sin(k) + n.y * 0.04), out, dir: out.clone().negate() };
  });
  return {
    group, on,
    /** `slim`: z bliska strzałki są cieńsze; `left`: czy widać te na lewej ścianie; `loose`: jak bardzo ucisk na zbiornik osłabł. */
    tick(t: number, slim: number, left: boolean, loose: number) {
      if (on.pipe > 0) pipes.forEach((q, i) => {
        q.a.group.scale.setScalar(slim);
        q.a.set(from.copy(q.out).multiplyScalar(pipe(q.y) + 0.01 + 0.005 * Math.sin(t * 2 + i) + q.long).add(q.face).setY(q.y), q.dir, q.long / slim, q.side > 0 || left ? on.pipe : 0);
      });
      if (on.down > 0) for (const q of downs) q.a.set(q.at, DOWN, 0.155 + 0.006 * Math.sin(t * 2), on.down);
      if (on.tank > 0) for (const q of tanks) q.a.set(from.copy(q.tip).addScaledVector(q.out, 0.1 + 0.012 * loose), q.dir, 0.1 - 0.03 * loose, on.tank);
    },
  };
}
