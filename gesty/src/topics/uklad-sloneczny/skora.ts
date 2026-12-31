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
  /** uLamp: 1 w świetle Słońca, 0 po jego zniknięciu (zostaje słaby niebieskawy blask, żeby było coś widać). uFill: ile światła dostaje nocna strona od widza. uNear: 0 z daleka, 1 po zbliżeniu; wtedy pokazują się rzeczy umowne, których z daleka by nie było. */
  uniform float uFade, uTime, uNear, uLamp, uFill;
  /** Obraz z kamery cieplnej: temperatura po dziennej i nocnej stronie (0: mróz, 1: żar) i jego krycie. */
  uniform vec3 uHeat;
  ${NOISE}
  float cover(float a) {
    float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    return a > 0.999 ? 1.0 : clamp(a + (grain - 0.5) * 0.25, 0.0, 1.0);
  }
  float sat(float x) { return clamp(x, 0.0, 1.0); }
  vec3 ember(float k) {
    vec3 ice = vec3(0.05, 0.2, 0.8), mild = vec3(0.4, 0.4, 0.45), hot = vec3(1.0, 0.27, 0.03);
    return k < 0.5 ? mix(ice, mild, k * 2.0) : mix(mild, hot, k * 2.0 - 1.0);
  }
  /** Kierunek do miejsca o podanej długości i szerokości geograficznej, w stopniach. */
  vec3 dir(float lon, float lat) { lon = radians(lon); lat = radians(lat); return vec3(cos(lat) * cos(lon), sin(lat), -cos(lat) * sin(lon)); }
  vec2 geo(vec3 n) { return degrees(vec2(atan(-n.z, n.x), asin(clamp(n.y, -1.0, 1.0)))); }
  /**
   * Kratery różnej wielkości, które mogą na siebie zachodzić. Środek leży blisko środka komórki, a krater jest mniejszy niż ona,
   * więc wystarczy osiem najbliższych komórek zamiast dwudziestu siedmiu i nigdzie nie ma uskoku.
   */
  float craters(vec3 x, float px) {
    float seen = 1.0 - smoothstep(0.12, 0.45, px);
    if (seen <= 0.0) return 0.0;
    vec3 base = floor(x - 0.5), f = x - 0.5 - base;
    float h = 0.0;
    for (int i = 0; i < 8; i++) {
      vec3 g = vec3(i & 1, (i >> 1) & 1, i >> 2), q = base + g;
      float s = hash3(q + 211.0);
      if (s < 0.24) continue;
      vec3 d = g - f + 0.5 * vec3(hash3(q), hash3(q + 71.0), hash3(q + 153.0)) - 0.25;
      float r = 0.075 + 0.365 * s * s * s, k = dot(d, d) / (r * r);
      if (k > 2.9) continue;
      k = sqrt(k);
      h += r * (0.3 * smoothstep(1.7, 1.0, k) - 0.95 * smoothstep(1.04, 0.3, k));
    }
    return h * seen;
  }
  /**
   * Nachylenie tych samych kraterów policzone wprost, a nie z trzech pomiarów wysokości: na dużej planecie trzy razy taniej.
   * Wynik w jednostkach \`x\`; dla wysokości a * craters(n * f) trzeba go pomnożyć przez a * f.
   */
  vec3 craterSlope(vec3 x, float px) {
    float seen = 1.0 - smoothstep(0.12, 0.45, px);
    if (seen <= 0.0) return vec3(0.0);
    vec3 base = floor(x - 0.5), f = x - 0.5 - base, sum = vec3(0.0);
    for (int i = 0; i < 8; i++) {
      vec3 g = vec3(i & 1, (i >> 1) & 1, i >> 2), q = base + g;
      float s = hash3(q + 211.0);
      if (s < 0.24) continue;
      vec3 d = g - f + 0.5 * vec3(hash3(q), hash3(q + 71.0), hash3(q + 153.0)) - 0.25;
      float r = 0.075 + 0.365 * s * s * s, k = dot(d, d) / (r * r);
      if (k > 2.9 || k < 1e-6) continue;
      k = sqrt(k);
      float a = clamp((1.7 - k) / 0.7, 0.0, 1.0), b = clamp((1.04 - k) / 0.74, 0.0, 1.0);
      sum -= d / (k * r) * (7.703 * b * (1.0 - b) - 2.571 * a * (1.0 - a));
    }
    return sum * seen;
  }
  float pits(vec3 p, float px) { return craters(p, px); }
`;

/**
 * `body` to GLSL z funkcjami `float height(vec3 n)` i `vec3 look(vec3 n, vec3 N, float mu0, float mu, float px)`;
 * `N` to normalna z wypukłościami, `mu0` i `mu` to cosinusy kątów do Słońca i do oka. `first`: co zrobić na samym początku,
 * np. odrzucić wycięty kawałek. `slope`: powierzchnia ma też `vec3 slope(vec3 n, float px)`, czyli gotowe nachylenie kraterów.
 */
export function skin(geometry: THREE.BufferGeometry, body: string, uniforms: Record<string, THREE.IUniform>, o: { bump?: boolean; flat?: number; raw?: string; first?: string; slope?: boolean } = {}): Skin {
  const eye = new THREE.Vector3(), sunLocal = new THREE.Vector3(), back = new THREE.Matrix4();
  const flat = (o.flat ?? 1).toFixed(5);
  const mesh = new THREE.Mesh(geometry, new THREE.ShaderMaterial({
    uniforms: { uFade: { value: 1 }, uTime: { value: 0 }, uNear: { value: 0 }, uLamp: { value: 1 }, uFill: { value: 0 }, uHeat: { value: new THREE.Vector3() }, uEye: { value: eye }, uSun: { value: sunLocal }, ...uniforms },
    vertexShader: 'varying vec3 vAt; void main() { vAt = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `${HEAD}\n${body}\n${o.raw ?? /* glsl */ `
      void main() {
        ${o.first ?? ''}
        vec3 n = normalize(vAt * vec3(1.0, 1.0 / ${flat}, 1.0));
        vec3 g = normalize(n * vec3(1.0, 1.0 / ${flat}, 1.0));
        float px = max(length(dFdx(vAt)), length(dFdy(vAt)));
        vec3 N = g;
        ${o.bump ? /* glsl */ `
          vec3 t = normalize(abs(n.y) < 0.9 ? cross(n, vec3(0, 1, 0)) : cross(n, vec3(1, 0, 0))), b = cross(n, t);
          float e = max(px, 0.0015), h = height(n, px);
          vec3 lean = (t * (height(normalize(n + t * e), px) - h) + b * (height(normalize(n + b * e), px) - h)) / e;
          ${o.slope ? 'vec3 pit = slope(n, px); lean += pit - n * dot(pit, n);' : ''}
          N = normalize(g - lean);` : ''}
        vec3 V = normalize(uEye - vAt);
        // Tarcza Słońca nie jest punktem, więc granica dnia i nocy jest odrobinę miękka.
        float mu0 = max(0.0, dot(N, uSun)) * smoothstep(-0.03, 0.05, dot(g, uSun)), mu = max(0.02, dot(g, V));
        mu0 = max(mu0, uFill * max(0.0, dot(N, V)));
        vec3 seen = max(vec3(0.0), look(n, N, mu0, mu, px)) * mix(vec3(0.2, 0.25, 0.36), vec3(1.0), uLamp);
        if (uHeat.z > 0.0) {
          vec3 warm = ember(mix(uHeat.y, uHeat.x, smoothstep(-0.1, 0.55, dot(g, uSun)))) * (0.22 + 0.62 * max(0.0, dot(N, V)));
          seen = mix(seen, warm + 0.35 * seen, uHeat.z);
        }
        gl_FragColor = vec4(seen, cover(uFade));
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
