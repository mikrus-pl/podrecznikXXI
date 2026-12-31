import * as THREE from 'three';
import { V } from '../../playground/objects/shapes';
import { bend, blend, noise, weld } from '../mesh';

/**
 * Zarys głowy i mózgu do ostatniego kroku pokazu. Wymiary w milimetrach: początek układu w środku lewego oka, twarz w stronę -X, a środek głowy
 * leży za okiem (z < 0), więc z przodu widać lewy profil.
 */
const MID = -31;
/** Poziomy od czubka w dół: wysokość, przód (bez nosa), tył, połowa szerokości, ile wystaje nos i ile usta z brodą. */
const PROFILE = [
  [118, 71, 73, 0.5, 0, 0], [115.5, 46, 96, 24, 0, 0], [109, 24, 116, 41, 0, 0], [98, 5, 132, 55, 0, 0], [84, -9, 144, 65, 0, 0], [70, -17, 153, 71, 0, 0], [55, -22, 160, 74, 0, 0], [40, -24, 165, 76, 0, 0], [26, -24, 168, 76, 1, 0],
  [14, -21, 169, 75, 1, 0], [4, -17, 168, 74, 2, 0], [-6, -16, 166, 73, 6, 0], [-16, -17, 161, 71, 12, 0], [-26, -18, 154, 69, 19, 0], [-33, -19, 148, 68, 24, 0], [-38, -20, 143, 67, 22, 0], [-43, -21, 139, 66, 11, 1], [-47, -22, 135, 65, 3, 2],
  [-53, -23, 131, 63, 0, 5], [-58, -23, 127, 62, 0, 8], [-62.5, -23, 125, 61, 0, 3], [-67, -23, 122, 59, 0, 7], [-73, -22, 120, 56, 0, 4], [-79, -21, 118, 53, 0, 1], [-88, -20, 116, 48, 0, 5], [-97, -17, 115, 42, 0, 7], [-104, -9, 114, 38, 0, 4], [-108, 6, 114, 38, 0, 0],
  [-112, 24, 114, 41, 0, 0], [-120, 36, 114, 45, 0, 0], [-135, 41, 115, 48, 0, 0], [-155, 42, 119, 54, 0, 0], [-175, 38, 126, 66, 0, 0],
];

/** Głowa jako stos pierścieni; nos, usta i broda wystają tylko pośrodku. */
export function head(): THREE.BufferGeometry {
  const across = 84, rows = 130, p = V(0, 0, 0), curves = [1, 2, 3, 4, 5].map((k) => new THREE.CatmullRomCurve3(PROFILE.map((q) => V(q[0], q[k], 0)), false, 'centripetal'));
  const row = Array.from({ length: rows + 1 }, (_, j) => [...curves.map((c) => c.getPoint(j / rows, p).y), p.x]);
  return bend(new THREE.PlaneGeometry(1, 1, across, rows), (v, i) => {
    const [front, back, wide, nose, mouth, y] = row[Math.floor(i / (across + 1))], a = v.x * Math.PI * 2, s = Math.sin(a), z = wide * Math.sign(s) * Math.abs(s) ** 0.85;
    const out = nose * Math.exp(-((z / 9) ** 2)) + mouth * Math.exp(-((z / 17) ** 2));
    v.set((front + back) / 2 - ((back - front) / 2) * Math.cos(a) - out * (0.5 + 0.5 * Math.cos(a)) ** 6, y, MID + z);
  });
}

type Lump = (x: number, y: number, z: number) => number;
const egg = (cx: number, cy: number, cz: number, rx: number, ry: number, rz: number): Lump => (x, y, z) => { const a = (x - cx) / rx, b = (y - cy) / ry, c = (z - cz) / rz; return (Math.sqrt(a * a + b * b + c * c) - 1) * Math.min(rx, ry, rz); };
/** Bryła widoczna w całości ze środka `c`: wierzchołki kuli jadą do jej powierzchni, a `fold` ją marszczy. */
const lobe = (c: THREE.Vector3, f: Lump, fold: Lump, n: number) => bend(new THREE.SphereGeometry(1, n, Math.round(n * 0.7)), (p) => {
  let near = 0, far = 110;
  for (let i = 0; i < 11; i++) { const t = (near + far) / 2; if (f(c.x + p.x * t, c.y + p.y * t, c.z + p.z * t) < 0) near = t; else far = t; }
  p.multiplyScalar(near - fold(c.x + p.x * near, c.y + p.y * near, c.z + p.z * near)).add(c);
});

/** Bliższa półkula mózgu w bruzdach, a pod nią móżdżek i pień. */
export function brain(): THREE.BufferGeometry {
  const top = egg(76, 47, 0, 74, 55, 34), side = egg(54, 8, 7, 38, 20, 26);
  const half = lobe(V(70, 34, 0), (x, y, z) => blend(Math.max(top(x, y, z), 2 - y + 0.12 * (x - 76)), side(x, y, z), 6), (x, y, z) => {
    // Bruzda biegnie tam, gdzie szum przechodzi przez zero.
    const q = noise(x / 19 + 3, y / 16, z / 19 + 7) + 0.45 * noise(x / 9, y / 8 + 5, z / 9);
    return 3.6 * Math.exp(-((q / 0.17) ** 2));
  }, 150);
  const small = lobe(V(121, -11, 0), egg(121, -11, 0, 26, 17, 26), (x, y) => 0.6 * Math.sin(y * 1.25 + x * 0.12), 90);
  return weld([half, small, new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(95, 3, 0), V(98, -20, 0), V(102, -66, 0), V(94, -120, 0), V(88, -185, 0)]), 40, 7.5, 20)]).translate(0, 0, MID + 30);
}

/** Droga wiadomości: od oka przez środek głowy na sam tył mózgu. */
export const CABLE = [V(13, -4, 0), V(28, -3, -8), V(52, 3, MID + 8), V(80, 10, MID + 24), V(108, 17, MID + 30), V(134, 26, MID + 26)];
