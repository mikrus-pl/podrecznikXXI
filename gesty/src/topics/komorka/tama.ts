import * as THREE from 'three';
import { mark, V } from '../../playground/objects/shapes';
import { veil } from '../matter';
import { COLD, stream } from '../znaki';

/** Elektrownia na rzece w przekroju, jako zarys do porównania z przeciętą ścianą: woda za tamą, koło i odpływ. Patrzy na widza (+Z). */
export function dam(time: { value: number }) {
  const group = new THREE.Group(), DEEP = 16, WATER = '#4f9dff';
  /** Bryła o danym obrysie: przednia ściana wyraźna, reszta ledwo widoczna. */
  const block = (points: [number, number][], color: string, front: number, extra = '') => {
    const g = new THREE.ExtrudeGeometry(new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y))), { depth: DEEP, bevelEnabled: false }).translate(0, 0, -DEEP);
    const m = veil(g, {
      side: THREE.DoubleSide, uniforms: { uTime: time, uColor: { value: new THREE.Color(color) }, uFront: { value: front } },
      fragment: `varying vec3 vAt, vN; uniform vec3 uColor; uniform float uFront, uFade, uTime;
        void main() { vec3 c = uColor; float a = vAt.z > -0.01 ? uFront : uFront * 0.4; ${extra} gl_FragColor = vec4(c, a * uFade); }`,
    });
    // Zapisuje głębię, bo inaczej nieostrość tła rozmyłaby ją razem z nim.
    m.material.depthWrite = true;
    m.renderOrder = 3;
    group.add(m);
    return m;
  };
  // Woda: jaśniejsza tuż pod falującym lustrem, a im głębiej, tym mocniej napiera.
  const wave = (level: number) => `float top = ${level.toFixed(1)} + 0.35 * sin(vAt.x * 0.7 + uTime * 2.2) + 0.25 * sin(vAt.x * 1.3 - uTime * 1.7); if (vAt.y > top) discard; c = mix(c, vec3(0.75, 0.9, 1.0), smoothstep(1.1, 0.0, top - vAt.y) * 0.8); a *= 0.75 + 0.5 * smoothstep(0.0, ${level.toFixed(1)}, top - vAt.y);`;
  block([[-27, 0], [-8.6, 0], [-6.6, 37], [-27, 37]], WATER, 0.62, wave(35));
  block([[7.6, 0], [27, 0], [27, 6], [7, 6]], WATER, 0.62, wave(4.6));
  // Tama z otworem przy dnie.
  block([[-8.6, 0], [8, 0], [7.4, 3.4], [-8.4, 3.4]], '#aab4c8', 0.8);
  block([[-8.1, 9.4], [6, 9.4], [0.6, 42], [-6.3, 42]], '#aab4c8', 0.8);
  block([[-8.4, 3.4], [7.4, 3.4], [6, 9.4], [-8.1, 9.4]], WATER, 0.62);
  block([[-28, -2.4], [28, -2.4], [28, 0], [-28, 0]], '#6d6a72', 0.8);

  const wheel = new THREE.Group(), paint = { side: THREE.DoubleSide, uniforms: { uColor: { value: new THREE.Color('#e9ecf1') } }, fragment: 'varying vec3 vN, vV; uniform vec3 uColor; uniform float uFade; void main() { float l = 0.55 + 0.45 * abs(dot(normalize(vN), normalize(vV))); gl_FragColor = vec4(uColor * l, 0.95 * uFade); }' };
  wheel.position.set(14.6, 8.6, -DEEP / 2 + 3);
  for (let i = 0; i < 10; i++) wheel.add(veil(new THREE.BoxGeometry(5.6, 0.55, 9).translate(4.3, 0, 0).rotateZ((i / 10) * Math.PI * 2), paint));
  wheel.add(veil(new THREE.CylinderGeometry(1.7, 1.7, 10, 24).rotateX(Math.PI / 2), paint), veil(new THREE.TorusGeometry(7.1, 0.35, 8, 48).translate(0, 0, 4.4), paint));
  for (const o of wheel.children as ReturnType<typeof veil>[]) { o.renderOrder = 4; o.material.depthWrite = true; }
  const flow = stream([V(-22, 15, 1), V(-14, 8.5, 1), V(-6, 6.4, 1), V(5, 6.2, 1), V(9.5, 5, 1), V(13, 2.6, 1), V(24, 2.6, 1)], { color: COLD, width: 0.9, time, gap: 4.6, speed: 1.1 });
  group.add(wheel, flow);
  return { group, water: mark(group, V(-16, 26, 0)), wheel: mark(group, V(16.5, 13.4, 0)), tick(t: number) { wheel.rotation.z = -t * 1.3; } };
}
