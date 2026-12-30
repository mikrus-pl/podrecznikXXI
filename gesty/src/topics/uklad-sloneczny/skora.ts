import * as THREE from 'three';
import { NOISE } from '../matter';

/**
 * Bryły oświetlone przez Słońce liczone wprost w shaderze, w osiach samej bryły: noc jest naprawdę ciemna,
 * a światła sceny nie mają na nie wpływu. Znikają przez rzednące próbki, tak jak `matter()`.
 */
export interface Skin extends THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial> { sun: THREE.Vector3 }

const HEAD = /* glsl */ `
  varying vec3 vAt;
  uniform vec3 uEye, uSun;
  uniform float uFade, uTime;
  ${NOISE}
  float cover(float a) {
    float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    return a > 0.999 ? 1.0 : clamp(a + (grain - 0.5) * 0.25, 0.0, 1.0);
  }
  float sat(float x) { return clamp(x, 0.0, 1.0); }
  /** Kraterki: pierścień wału i misa; rozmiary i miejsca z komórek szumu. */
  float pits(vec3 p, float px) {
    float seen = 1.0 - smoothstep(0.12, 0.45, px);
    if (seen <= 0.0) return 0.0;
    vec3 c = cells(p);
    float r = 0.18 + 0.32 * c.z, d = c.x / r;
    return seen * r * (smoothstep(1.55, 1.0, d) * 0.35 - 0.95 * smoothstep(1.05, 0.25, d));
  }
`;

/**
 * `body` to GLSL z funkcjami `float height(vec3 n)` i `vec3 look(vec3 n, vec3 N, float mu0, float mu, float px)`;
 * `N` to normalna z wypukłościami, `mu0` i `mu` to cosinusy kątów do Słońca i do oka.
 */
export function skin(geometry: THREE.BufferGeometry, body: string, uniforms: Record<string, THREE.IUniform>, o: { bump?: boolean; flat?: number; raw?: string } = {}): Skin {
  const eye = new THREE.Vector3(), sunLocal = new THREE.Vector3(), back = new THREE.Matrix4();
  const flat = (o.flat ?? 1).toFixed(5);
  const mesh = new THREE.Mesh(geometry, new THREE.ShaderMaterial({
    uniforms: { uFade: { value: 1 }, uTime: { value: 0 }, uEye: { value: eye }, uSun: { value: sunLocal }, ...uniforms },
    vertexShader: 'varying vec3 vAt; void main() { vAt = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `${HEAD}\n${body}\n${o.raw ?? /* glsl */ `
      void main() {
        vec3 n = normalize(vAt * vec3(1.0, 1.0 / ${flat}, 1.0));
        vec3 g = normalize(n * vec3(1.0, 1.0 / ${flat}, 1.0));
        float px = max(length(dFdx(vAt)), length(dFdy(vAt)));
        vec3 N = g;
        ${o.bump ? /* glsl */ `
          vec3 t = normalize(abs(n.y) < 0.9 ? cross(n, vec3(0, 1, 0)) : cross(n, vec3(1, 0, 0))), b = cross(n, t);
          float e = max(px, 0.0015), h = height(n, px);
          N = normalize(g - (t * (height(normalize(n + t * e), px) - h) + b * (height(normalize(n + b * e), px) - h)) / e);` : ''}
        vec3 V = normalize(uEye - vAt);
        // Tarcza Słońca nie jest punktem, więc granica dnia i nocy jest odrobinę miękka.
        float mu0 = max(0.0, dot(N, uSun)) * smoothstep(-0.03, 0.05, dot(g, uSun)), mu = max(0.02, dot(g, V));
        gl_FragColor = vec4(max(vec3(0.0), look(n, N, mu0, mu, px)), cover(uFade));
      }`}`,
  })) as unknown as Skin;
  mesh.material.alphaToCoverage = true;
  mesh.sun = new THREE.Vector3(1, 0, 0);
  mesh.onBeforeRender = (_r, _s, camera) => {
    back.copy(mesh.matrixWorld).invert();
    eye.setFromMatrixPosition(camera.matrixWorld).applyMatrix4(back);
    sunLocal.copy(mesh.sun).transformDirection(back);
  };
  mesh.userData.untouchable = true;
  return mesh;
}
