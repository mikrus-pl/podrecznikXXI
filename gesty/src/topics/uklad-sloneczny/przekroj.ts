import * as THREE from 'three';
import { fading, V } from '../../playground/objects/shapes';
import { NOISE } from '../matter';
import type { Clock } from '../znaki';
import type { World } from './swiaty';

/** Wycięty klin planety: płaskie ściany przekroju, które otwierają się w stronę widza. Jednostką jest promień planety. */

/** Kawałek wnętrza z własnym shaderem: `vAt` to położenie w osiach siatki, `vN` i `vV` normalna i kierunek do oka. */
export function inside(parent: THREE.Object3D, geometry: THREE.BufferGeometry, fragment: string, time: Clock, side: THREE.Side = THREE.DoubleSide) {
  const m = new THREE.Mesh(geometry, new THREE.ShaderMaterial({
    side, uniforms: { uTime: time, uFade: { value: 1 } },
    vertexShader: 'varying vec3 vAt, vN, vV; void main() { vAt = position; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vV = -mv.xyz; gl_Position = projectionMatrix * mv; }',
    fragmentShader: `varying vec3 vAt, vN, vV; uniform float uTime, uFade;\n${NOISE}\n${fragment}`,
  }));
  m.userData.untouchable = true;
  parent.add(m);
  return m;
}

/** Kierunek od osi planety pod kątem `angle`. */
export const turnOf = (angle: number, out = V(0, 0, 0)) => out.set(Math.cos(angle), 0, -Math.sin(angle));
/**
 * `wall` to shader ściany, `flat` spłaszczenie planety, `aside` odsunięcie klina od środka tarczy w prawo, a `wide` połowa jego kąta.
 * `set(0–1)` otwiera klin; trzeba go wołać w każdej klatce, bo planeta się obraca.
 */
export function wedge(w: World, wall: string, time: Clock, { flat = 1, aside = 0, wide = 0.9 } = {}) {
  const group = new THREE.Group(), u = w.planet.mesh.material.uniforms, a = u.uCutA.value as THREE.Vector3, b = u.uCutB.value as THREE.Vector3;
  const faces = [0, 1].map(() => inside(group, new THREE.CircleGeometry(0.9995, 128, -Math.PI / 2, Math.PI).scale(1, flat, 1), wall, time));
  let cut = 0;
  w.planet.holder.add(fading(group, () => (cut > 0.01 ? 1 : 0)));
  return {
    group, faces,
    set(to: number) {
      const open = to * wide, turn = w.planet.spin.rotation.y, mid = w.front + aside;
      u.uCut.value = cut = to;
      turnOf(mid - open - turn + Math.PI / 2, a);
      turnOf(mid + open - turn - Math.PI / 2, b);
      faces[0].rotation.y = mid - open;
      faces[1].rotation.y = mid + open;
    },
  };
}
