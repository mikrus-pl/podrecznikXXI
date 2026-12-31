import * as THREE from 'three';
import { V } from '../../playground/objects/shapes';
import { veil } from '../matter';
import { blend, type Field, pipe, surface, weld } from '../mesh';
import { COLD, person } from '../znaki';

/** Rzeczy, które pokaz stawia obok serca, w jego osiach i w tej samej skali (1 = ok. 6,5 cm): człowiek, płuca i mała filiżanka. */
export const list = (...p: [number, number, number][]) => p.map((q) => V(...q));

/** Człowiek ma 170 cm; tu wypadają jego stopy, gdy serce jest tam, gdzie ma być. */
export const TALL = 26.2;
const FEET = V(-0.27, -19, -0.65);
/** Miejsce podane w osiach postaci człowieka (wysokość 1, stopy w zerze). */
export const inBody = (x: number, y: number, z = 0.02) => V(x, y, z).multiplyScalar(TALL).add(FEET);

/** Postać człowieka, którą od serca na zewnątrz ogarnia ciepła barwa: `warm` mówi, jak daleko dotarł już tlen. */
export function figure(warm: { value: number }) {
  const m = veil(person(), {
    add: true, uniforms: { uReach: warm, uCold: { value: new THREE.Color(COLD) }, uWarm: { value: new THREE.Color('#ffa257') } },
    fragment: /* glsl */ `
      varying vec3 vAt, vN, vV;
      uniform vec3 uCold, uWarm;
      uniform float uReach, uFade;
      void main() {
        float rim = pow(max(0.0, 1.0 - abs(dot(normalize(vN), normalize(vV)))), 2.2);
        float w = 1.0 - smoothstep(uReach - 0.12, uReach, distance(vAt.xy, vec2(0.012, 0.722)));
        gl_FragColor = vec4(mix(uCold, uWarm, w), min(1.0, 0.05 + 0.05 * w + rim * 0.75) * uFade);
      }`,
  });
  m.renderOrder = 5;
  m.scale.setScalar(TALL);
  m.position.copy(FEET);
  return m;
}

/** Droga powietrza: rura od szyi, która dzieli się na dwoje. */
const SPLIT: [number, number, number] = [FEET.x, 1.5, -0.85];
export const AIR = [
  list([FEET.x, 4.4, -0.7], [FEET.x, 3, -0.8], SPLIT),
  ...[1, -1].map((s) => list(SPLIT, [FEET.x + s * 0.22, 1.18, -0.85], [FEET.x + s * 0.7, 0.86, -0.8], [FEET.x + s * 1.2, 0.6, -0.6])),
];

/** Płuco od wąskiego szczytu nad obojczykiem do wklęsłej podstawy, z miejscem na serce. `s`: 1 lewe (na ekranie po prawej), -1 prawe. */
function lung(s: 1 | -1): THREE.BufferGeometry {
  const most = (a: number, b: number, k: number) => -blend(-a, -b, k), top = 2.35;
  const f: Field = (x, y, z) => {
    // `u`: odległość od środka klatki piersiowej, `t`: droga od szczytu w dół, `r`: szerokość na tej wysokości.
    const u = (x - FEET.x) * s, w = (z - FEET.z) / 1.3, t = Math.max(0, Math.min(1, (top - y) / 3.7)), r = Math.max(0.02, 0.86 * Math.pow(1 - Math.pow(1 - t, 2.4), 0.62)), c = u - 0.36 - r;
    const ex = (x - 0.1) / 0.95, ey = (y + 0.15) / 1.1, ez = (z + 0.05) / 0.9, heart = (Math.sqrt(ex * ex + ey * ey + ez * ez) - 1) * 0.9;
    return most(most(Math.max(Math.sqrt(c * c + w * w) - r, y - top), -0.95 - 0.4 * (u - 1.1) * (u - 1.1) - y, 0.3), -heart, 0.25);
  };
  const a = FEET.x + s * 0.28, b = FEET.x + s * 2.2;
  return surface(f, V(Math.min(a, b), -1.75, -1.85), V(Math.max(a, b), 2.42, 0.55), [30, 64, 36], 0.1);
}
export const lungs = () => weld([lung(-1), lung(1), ...AIR.map((w, i) => pipe(w, i ? 0.12 : 0.14, 24, 16))]);

/** Mała filiżanka na spodku: mieści ok. 70 ml, tyle, ile czerwona pompa wypycha jednym uderzeniem. */
export const CUP = { at: V(1.5, -0.62, 0.1), r: 0.37, high: 0.58 };
export function cup(): THREE.BufferGeometry {
  const lathe = (...p: [number, number][]) => new THREE.LatheGeometry(p.map(([x, y]) => new THREE.Vector2(x, y)), 48);
  return weld([
    lathe([0, 0], [0.2, 0], [0.33, 0.05], [0.395, 0.16], [0.405, 0.68], [0.39, 0.69], [0.376, 0.68], [CUP.r, 0.16], [0.31, 0.08], [0, 0.05]),
    new THREE.TorusGeometry(0.15, 0.032, 10, 28, Math.PI * 1.3).rotateZ(-Math.PI * 0.65).translate(0.44, 0.38, 0),
    lathe([0, -0.05], [0.36, -0.05], [0.64, 0.03], [0.65, 0.05], [0.36, -0.01], [0, -0.01]),
  ]);
}
