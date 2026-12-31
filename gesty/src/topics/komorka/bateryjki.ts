import * as THREE from 'three';
import { matter } from '../matter';

/**
 * Bateryjka: umowny znak naładowanej cząsteczki, taki sam na każdym poziomie pokazu. Długa na 2, gruba na 1, biegun w stronę +Y.
 * Ile jest naładowana (0–1), mówi czerwona składowa barwy kopii: trzy paski zapalają się od dołu.
 */
const shape = () => new THREE.LatheGeometry([[0, -1], [0.43, -1], [0.5, -0.93], [0.5, 0.78], [0.43, 0.85], [0.2, 0.85], [0.2, 1], [0, 1]].map(([x, y]) => new THREE.Vector2(x, y)), 20);

export function batteries(count: number): THREE.InstancedMesh {
  const mesh = new THREE.InstancedMesh(shape(), matter({
    own: true, roughness: 0.35, wet: 0.5, rim: '#20242e', head: 'float charge = 0.0;',
    tint: /* glsl */ `
      vec3 tint(vec3 p, vec3 c, float px) {
        charge = c.r;
        float band = (p.y + 0.86) / 0.56, gap = smoothstep(0.02, 0.1, fract(band)) * smoothstep(1.0, 0.92, fract(band)) * step(p.y, 0.8) * step(-0.86, p.y);
        float lit = gap * smoothstep(floor(band) / 3.0, (floor(band) + 0.7) / 3.0, charge);
        charge = lit;
        vec3 cover = p.y > 0.8 ? vec3(0.66, 0.7, 0.78) : mix(vec3(0.4, 0.45, 0.56), vec3(0.11, 0.13, 0.18), gap);
        return mix(cover, vec3(0.95, 0.5, 0.03), lit);
      }`,
    shine: 'vec3 shine(vec3 p, vec3 c) { return vec3(1.0, 0.5, 0.03) * charge * 0.8; }',
  }), count);
  mesh.frustumCulled = false;
  mesh.userData.untouchable = true;
  const none = new THREE.Color(0, 0, 0);
  for (let i = 0; i < count; i++) { mesh.setMatrixAt(i, HIDDEN); mesh.setColorAt(i, none); }
  return mesh;
}
export const HIDDEN = new THREE.Matrix4().makeScale(1e-4, 1e-4, 1e-4);
