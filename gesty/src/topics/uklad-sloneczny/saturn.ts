import * as THREE from 'three';
import { between, type Fade, fading, mark, V } from '../../playground/objects/shapes';
import { NOISE, veil } from '../matter';
import { arrow, FORCE, ring, WARM } from '../znaki';
import { FLOW } from './roj';
import { bands, RING, ringProfile } from './obrazy';
import { type Skin, skin } from './skora';

/** Saturn w jednostkach swojego promienia równikowego (60 268 km), z osią obrotu wzdłuż Y. */
const DEG = Math.PI / 180, FLAT = 0.902;
/** Kierunek do Słońca w osiach Saturna na poziomach 2–4: 22° nad pierścieniami, z lewej strony kamery. */
const AZ = -64 * DEG, EL = 22 * DEG;
export const SUN = V(Math.sin(AZ) * Math.cos(EL), Math.sin(EL), Math.cos(AZ) * Math.cos(EL));
/** Miejsce, w którym wchodzimy w pierścień A: 127 800 km od środka planety. */
export const PATCH = { r: 2.12, az: -34 * DEG };
/** Jeden metr poziomów 3 i 4 w jednostkach Saturna. W rzeczywistości byłoby to ok. 7500 razy mniej. */
export const METER = 1.25e-4;

const BANDS: [number, string][] = [
  [-90, '#8f866f'], [-75, '#a89873'], [-62, '#bba77c'], [-52, '#cdb88a'], [-44, '#bfa273'], [-38, '#d8c294'], [-30, '#cbaf7e'], [-24, '#dec89a'], [-17, '#cfae78'], [-12, '#e4cf9f'],
  [-6, '#efddb2'], [0, '#f3e4bd'], [6, '#eedbaf'], [11, '#dcbf8a'], [16, '#cda871'], [21, '#dcc08b'], [28, '#cfac76'], [34, '#dfc592'], [40, '#c8a572'], [46, '#d3b684'], [53, '#bd9d6c'], [60, '#c6ab7a'], [67, '#ab9367'], [73, '#b59d6e'], [79, '#9c8a63'], [90, '#8d7f60'],
];

/** Światło jednej warstwy brył oświetlonej z góry albo prześwietlonej od spodu (jednokrotne rozproszenie). */
export const LAYER = /* glsl */ `
  float layer(float tau, float mu, float mu0, bool lit) {
    if (lit) return mu0 / (mu0 + mu) * (1.0 - exp(-tau * (1.0 / mu + 1.0 / mu0)));
    float d = mu0 - mu;
    if (abs(d) < 0.02) return tau / mu * exp(-tau / mu);
    return max(0.0, mu0 / d * (exp(-tau / mu0) - exp(-tau / mu)));
  }`;

interface Moon { name: string; at: number; size: number; days: number; start: number; tilt: number; body: string; bump: boolean }
const ICY = (big: number, amp: number) => `0.08 * ${amp.toFixed(2)} * pits(n * ${big.toFixed(1)}, px * ${big.toFixed(1)}) + 0.035 * ${amp.toFixed(2)} * pits(n * ${(big * 2.6).toFixed(1)} + 5.0, px * ${(big * 2.6).toFixed(1)}) + 0.012 * fbm(n * 14.0, 2, px * 14.0)`;
/** Jeden duży krater w miejscu `c`: misa, wał i wzniesienie w środku; `a` to promień kątowy. */
const BOWL = /* glsl */ `
  float bowl(vec3 n, vec3 c, float a, float peak) {
    float d = distance(n, c) / a;
    return a * (-0.5 * smoothstep(1.02, 0.55, d) + 0.16 * exp(-pow((d - 1.05) / 0.14, 2.0)) + peak * exp(-d * d * 26.0));
  }`;
const MOON = /* glsl */ `const float SUNLIGHT = 1.2; ${BOWL}`;
// Kierunki na księżycu: +Z to strona przednia (w kierunku ruchu), +X patrzy na Saturna, +Y to północ.
const MOONS: Moon[] = [
  { name: 'Mimas', at: 2.62, size: 0.1, days: 0.9424, start: 148, tilt: 1.6, bump: true, body: `
    float height(vec3 n, float px) { vec3 c = normalize(vec3(0.12, 0.05, 1.0)); float d = distance(n, c); return bowl(n, c, 0.34, 0.28) + smoothstep(0.3, 0.5, d) * (${ICY(4.2, 0.9)}); }
    vec3 look(vec3 n, vec3 N, float mu0, float mu, float px) { return vec3(0.74, 0.73, 0.71) * (1.0 + 0.25 * fbm(n * 8.0, 3, px * 8.0)) * mu0 * SUNLIGHT; }` },
  { name: 'Enceladus', at: 2.88, size: 0.115, days: 1.3702, start: 298, tilt: 0, bump: true, body: `
    float height(vec3 n, float px) { return (n.y > -0.3 ? 0.5 : 0.0) * (0.05 * pits(n * 6.0, px * 6.0)) * smoothstep(-0.3, 0.2, n.y) + 0.012 * abs(noise3(n * 5.0)) + 0.008 * fbm(n * 16.0, 2, px * 16.0); }
    vec3 look(vec3 n, vec3 N, float mu0, float mu, float px) {
      // „Tygrysie pasy” przy biegunie południowym: cztery równoległe szczeliny.
      float k = n.x * 9.0 + 0.6 * noise3(n * 4.0), s = smoothstep(0.2, 0.05, abs(fract(k) - 0.5)) * smoothstep(-0.86, -0.95, n.y);
      vec3 c = mix(vec3(0.97, 0.98, 1.0), vec3(0.45, 0.72, 0.85), 0.8 * s + 0.25 * smoothstep(0.1, 0.0, abs(noise3(n * 3.6 + 8.0))));
      return c * mu0 * SUNLIGHT;
    }` },
  { name: 'Tetyda', at: 3.15, size: 0.13, days: 1.8878, start: 118, tilt: 1.1, bump: true, body: `
    float height(vec3 n, float px) { return 0.7 * bowl(n, normalize(vec3(0.5, 0.75, 0.5)), 0.42, 0.0) + ${ICY(5, 0.8)} - 0.03 * smoothstep(0.06, 0.02, abs(n.x + 0.35 + 0.1 * n.y)); }
    vec3 look(vec3 n, vec3 N, float mu0, float mu, float px) { return vec3(0.86, 0.85, 0.83) * (1.0 + 0.2 * fbm(n * 6.0, 3, px * 6.0)) * mu0 * SUNLIGHT; }` },
  { name: 'Dione', at: 3.45, size: 0.135, days: 2.7369, start: 350, tilt: 0, bump: true, body: `
    float height(vec3 n, float px) { return ${ICY(5.5, 0.8)}; }
    vec3 look(vec3 n, vec3 N, float mu0, float mu, float px) {
      // Jasne lodowe urwiska na stronie tylnej.
      float w = min(abs(noise3(n * 2.6 + 4.0)), abs(noise3(n * 3.4 + 12.0)));
      vec3 c = mix(vec3(0.62, 0.61, 0.6), vec3(0.42, 0.4, 0.38), smoothstep(0.2, -0.6, n.z));
      return mix(c, vec3(0.92), 0.8 * smoothstep(0.07, 0.0, w) * smoothstep(0.3, -0.3, n.z)) * (1.0 + 0.2 * fbm(n * 7.0, 3, px * 7.0)) * mu0 * SUNLIGHT;
    }` },
  { name: 'Rea', at: 3.85, size: 0.155, days: 4.5175, start: 66, tilt: 0.3, bump: true, body: `
    float height(vec3 n, float px) { return 0.5 * bowl(n, normalize(vec3(-0.4, 0.5, 0.7)), 0.3, 0.05) + ${ICY(6, 1)}; }
    vec3 look(vec3 n, vec3 N, float mu0, float mu, float px) { return vec3(0.72, 0.7, 0.67) * (1.0 + 0.35 * fbm(n * 5.0, 4, px * 5.0)) * mu0 * SUNLIGHT; }` },
  { name: 'Tytan', at: 4.3, size: 0.27, days: 15.945, start: 41, tilt: 0.3, bump: false, body: `
    float height(vec3 n, float px) { return 0.0; }
    vec3 look(vec3 n, vec3 N, float mu0, float mu, float px) {
      // Gęsta pomarańczowa mgła: powierzchni prawie nie widać, a nad brzegiem świeci fioletowawa warstwa.
      float day = smoothstep(-0.18, 0.9, dot(n, uSun));
      vec3 c = mix(vec3(0.78, 0.44, 0.12), vec3(0.95, 0.63, 0.24), 0.5 + 0.35 * fbm(n * 2.2, 3, px * 2.2) + 0.12 * n.y);
      return (c * day * pow(max(mu, 0.05), 0.3) + vec3(0.36, 0.3, 0.75) * 0.6 * pow(1.0 - mu, 6.0) * smoothstep(-0.3, 0.4, dot(n, uSun))) * 1.35;
    }` },
  { name: 'Japet', at: 5.2, size: 0.14, days: 79.33, start: 129, tilt: 15.5, bump: true, body: `
    float height(vec3 n, float px) { return 0.5 * bowl(n, normalize(vec3(0.6, 0.3, 0.5)), 0.35, 0.0) + ${ICY(4.5, 1)} + 0.03 * smoothstep(0.05, 0.0, abs(n.y)); }
    vec3 look(vec3 n, vec3 N, float mu0, float mu, float px) {
      // Przód ciemny jak sadza, tył i bieguny jasne.
      float dark = smoothstep(-0.12, 0.12, n.z - 0.9 * n.y * n.y + 0.35 * fbm(n * 5.0, 4, px * 5.0));
      return mix(vec3(0.72, 0.69, 0.63), vec3(0.07, 0.05, 0.035), dark) * mu0 * SUNLIGHT;
    }` },
];

/** `lines`: jak mocno widać drogi księżyców. */
export function saturn(time: { value: number }, lines: Fade) {
  const group = new THREE.Group();
  const profile = ringProfile();
  const open = { value: 0 }, clump = { value: 0 };
  const shared = { uRing: { value: profile.map }, uTime: time };
  const RINGS = /* glsl */ `
    uniform sampler2D uRing;
    vec4 ringAt(float r) { return texture2D(uRing, vec2((r - ${RING.inner.toFixed(6)}) / ${(RING.outer - RING.inner).toFixed(6)}, 0.5)); }`;

  // --- planeta ---
  const globe = skin(new THREE.SphereGeometry(1, 256, 160).scale(1, FLAT, 1), /* glsl */ `
    ${RINGS}
    uniform sampler2D uBands;
    uniform float uClump;
    float height(vec3 n, float px) { return 0.0; }
    vec3 look(vec3 n, vec3 N, float mu0, float mu, float px) {
      float lat = asin(clamp(n.y, -1.0, 1.0)), lon = atan(-n.z, n.x), colat = 1.5707963 - lat;
      // Miękkie zawirowania rozciągnięte wzdłuż pasów; im bliżej, tym drobniejsze.
      vec3 q = vec3(n.x * 2.4, lat * 11.0, n.z * 2.4);
      float s = fbm(q + vec3(uTime * 0.004), 3, px * 11.0);
      float curl = fbm(vec3(n.x * 7.0, lat * 34.0, n.z * 7.0) + vec3(2.2 * s, 0.0, 1.6 * s), 3, px * 34.0);
      float edge = 0.011 * s + 0.007 * curl + 0.004 * sin(lon * 22.0 + 7.0 * s) * smoothstep(0.35, 0.7, abs(lat)) * smoothstep(1.2, 0.9, abs(lat));
      vec3 c = texture2D(uBands, vec2(sin(lat + edge) * 0.5 + 0.5, 0.5)).rgb;
      c *= 1.0 + 0.09 * curl + 0.05 * s;
      // Sznur owalnych burz na średnich szerokościach.
      vec2 o = vec2(mod(lon * 9.0 + 1.5 * sin(lon * 2.0), 6.2831853) - 3.14159, (lat - 0.72) * 60.0);
      c = mix(c, c * 1.16, smoothstep(1.3, 0.6, length(o)) * smoothstep(-0.2, 0.6, sin(lon * 2.0 + 1.0)));
      // Sześciokąt: prąd strumieniowy ok. 78° szerokości północnej, a w środku wir polarny.
      if (colat < 0.4) {
        float side = 0.215 / cos(mod(lon + 6.2831853, 1.0471976) - 0.5235988) + 0.004 * curl;
        float d = colat - side;
        vec3 in_ = mix(vec3(0.42, 0.33, 0.17), vec3(0.62, 0.5, 0.28), smoothstep(0.02, 0.2, colat) + 0.35 * curl + 0.12 * sin(colat * 110.0));
        in_ = mix(vec3(0.2, 0.13, 0.06), in_, smoothstep(0.012, 0.035, colat));
        c = mix(c, in_, smoothstep(0.006, -0.006, d));
        c = mix(c, vec3(0.86, 0.72, 0.45), 0.75 * exp(-pow(d / 0.0075, 2.0)));
        c *= 1.0 - 0.3 * exp(-pow((d - 0.022) / 0.009, 2.0));
      }
      // Cień pierścieni: droga do Słońca przecina ich płaszczyznę w odległości r od osi.
      float down = -vAt.y / (abs(uSun.y) > 1e-4 ? uSun.y : 1e-4), dim = 1.0;
      if (down > 0.0) dim = exp(-ringAt(length((vAt + uSun * down).xz)).r / max(abs(uSun.y), 0.03));
      float light = pow(mu0, 0.92) * pow(max(mu, 0.05), 0.24);
      // Wysokie mgiełki przygaszają pasy przy brzegu tarczy.
      c = mix(c, vec3(0.8, 0.66, 0.44), 0.35 * pow(1.0 - mu, 2.0));
      // Noc rozjaśnia trochę światło odbite od pierścieni.
      float glow = 0.016 * smoothstep(0.0, 0.5, n.y * sign(uSun.y)) + 0.0025;
      return c * (light * (0.012 + 0.988 * dim) * 1.12 * (1.0 - 0.75 * uClump * smoothstep(-0.02, -0.3, n.y)) + glow);
    }`, { ...shared, uClump: clump, uBands: { value: bands(BANDS, 0.11, 11) } }, { flat: FLAT });
  const spin = new THREE.Group();
  spin.add(globe);
  group.add(spin);

  // --- pierścienie ---
  const eye = new THREE.Vector3(), sunLocal = new THREE.Vector3(), back = new THREE.Matrix4();
  const px = V(Math.sin(PATCH.az), 0, Math.cos(PATCH.az)), pz = V(-Math.cos(PATCH.az), 0, Math.sin(PATCH.az));
  const patch = px.clone().multiplyScalar(PATCH.r);
  // Osobny wierzchołek w miejscu wejścia: tam liczy się dokładność na metry.
  const plate = new THREE.RingGeometry(RING.inner, RING.outer, 360, 12).rotateX(-Math.PI / 2);
  const rings = new THREE.Mesh(plate, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, premultipliedAlpha: true,
    uniforms: { uFade: { value: 1 }, uEye: { value: eye }, uSun: { value: sunLocal }, uPatch: { value: patch }, uRadial: { value: px }, uLag: { value: pz }, uOpen: open, uClump: clump, ...shared },
    vertexShader: 'varying vec3 vAt; varying vec3 vNear; uniform vec3 uPatch; void main() { vAt = position; vNear = position - uPatch; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */ `
      varying vec3 vAt, vNear;
      uniform vec3 uEye, uSun, uRadial, uLag;
      uniform float uFade, uOpen, uClump, uTime;
      ${NOISE}
      ${RINGS}
      ${LAYER}
      ${FLOW}
      /** Skupiska brył w każdej skali: warstwa szumu dobiera się do wielkości piksela, więc z bliska zawsze widać następne ziarna. */
float grains(vec2 m, float s) {
        float i = floor(s), f = s - i;
        vec2 q = vec2(m.x * 0.93 - m.y * 0.37, (m.x * 0.37 + m.y * 0.93) * 0.7), k = vec2(i * 7.0, i * 3.0);
        float n0 = noise3(vec3(q / exp2(i) + k, 0.5)), n1 = noise3(vec3(q / exp2(i + 1.0) + k + vec2(7.0, 3.0), 0.5)), n2 = noise3(vec3(q / exp2(i + 2.0) + k + vec2(14.0, 6.0), 0.5));
        // Pojedyncze ziarna są ostre, większe skupiska miękkie.
        return mix(smoothstep(-0.25, 0.5, n0), smoothstep(-0.25, 0.5, n1), f) + 0.7 * mix(n1, n2, f) - 0.45;
      }
      void main() {
        float r = length(vAt.xz);
        vec4 ring = ringAt(r);
        vec3 V = normalize(uEye - vAt);
        float mu = max(0.012, abs(V.y)), mu0 = max(0.012, abs(uSun.y)), px = max(length(dFdx(vAt)), length(dFdy(vAt)));
        float tau = ring.r;
        // Pasemka drobniejsze niż mapa profilu.
        float dr = fwidth(r);
        tau *= max(0.1, 1.0 + 0.55 * fbm(vec3(r * 1900.0, 0.5, 0.5), 5, dr * 1900.0) * smoothstep(0.02, 0.3, tau));
        float shine = 1.0;
        if (uClump > 0.0) {
          vec2 m = vec2(dot(vNear, uRadial), dot(vNear, uLag)) / ${METER.toExponential()};
          // Pod ostrym kątem piksel jest wydłużony; średnia geometryczna trzyma ziarna w okrągłym kształcie.
          float near = sqrt(length(dFdx(vNear)) * length(dFdy(vNear))) / ${METER.toExponential()}, s = log2(max(near, 0.02) * 3.2);
          vec2 low = normalize(vec2(dot(uSun, uRadial), dot(uSun, uLag)));
          float g = grains(m, s), g2 = grains(m + low * exp2(s) * 0.45, s);
          tau *= mix(1.0, exp(1.5 * g - 0.1), uClump);
          // Ziarna mają jasny bok od strony Słońca i ciemny z drugiej.
          shine = mix(1.0, clamp(0.55 + 0.85 * (g - g2) + 0.12 * g, 0.12, 1.25), uClump);
          // Podłużne zagęszczenia ciągną się aż po horyzont; w pobliżu zastępują je prawdziwe bryły.
          float seen = 1.0 - smoothstep(6.0, 26.0, px / ${METER.toExponential()});
          if (seen > 0.0) tau *= mix(1.0, crest(m, uTime), uClump * seen);
          tau *= mix(1.0, smoothstep(240.0, 900.0, length(m)), uOpen);
        }
        bool lit = V.y * uSun.y > 0.0;
        // Cień planety: czy droga do Słońca przechodzi przez spłaszczoną kulę.
        vec3 k = vec3(1.0, ${(1 / FLAT).toFixed(5)}, 1.0), p = vAt * k, d = normalize(uSun * k);
        float along = dot(p, d), miss = sqrt(max(0.0, dot(p, p) - along * along));
        float day = along > 0.0 ? 1.0 : smoothstep(0.996, 1.006, miss);
        float toward = dot(V, uSun);
        // Lód świeci najmocniej w stronę Słońca, a drobny pył w pierścieniach D i F także pod światło.
        float phase = 0.9 + 0.55 * pow(max(0.0, toward), 5.0) + (1.0 - smoothstep(0.0, 0.3, ring.r)) * 1.6 * pow(max(0.0, -toward), 4.0);
        vec3 c = mix(vec3(0.8, 0.79, 0.78), vec3(1.0, 0.83, 0.62), clamp(ring.b, 0.0, 1.0)) * ring.g;
        float I = layer(tau, mu, mu0, lit) * phase * (lit ? 1.75 : 2.0);
        // Od strony nocnej warstwę grubą i tak lekko rozjaśnia światło odbijane wielokrotnie.
        if (!lit) I += 0.035 * (1.0 - exp(-tau / mu));
        float shade = 0.012 * (1.0 - exp(-tau / mu));
        float a = 1.0 - exp(-tau / mu);
        // Na poziomach 3 i 4 lustrzanie płaski widok pod ostrym kątem byłby biały; ekspozycja jest tam dobrana do brył.
        gl_FragColor = vec4(c * shine * (I * day + shade) * mix(1.0, 0.72, uOpen), a) * uFade;
      }`,
  }));
  rings.onBeforeRender = (_r, _s, camera) => {
    back.copy(rings.matrixWorld).invert();
    eye.setFromMatrixPosition(camera.matrixWorld).applyMatrix4(back);
    sunLocal.copy(globe.sun).transformDirection(back);
  };
  rings.userData.untouchable = true;
  rings.renderOrder = 3;
  group.add(rings);

  // --- księżyce ---
  const family = fading(new THREE.Group(), between(1.75, 2.4));
  group.add(family);
  const moons = MOONS.map((m) => {
    const holder = new THREE.Group();
    const ball = skin(new THREE.SphereGeometry(1, 64, 44), MOON + m.body, { uTime: time }, { bump: m.bump });
    holder.add(ball);
    holder.scale.setScalar(m.size);
    const orbit = new THREE.Group();
    orbit.rotation.x = m.tilt * DEG;
    orbit.add(holder);
    const n = 240, at = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; at.set([Math.cos(a) * m.at, 0, Math.sin(a) * m.at], i * 3); }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(at, 3));
    const line = new THREE.LineLoop(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { uFade: { value: 1 } },
      // Kropki, a nie ciągła linia: przy prawdziwych pierścieniach droga księżyca wyglądałaby jak jeszcze jeden.
      vertexShader: `varying float vWay; void main() { vWay = atan(position.z, position.x) * ${Math.round(m.at * 7.3)}.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: 'varying float vWay; uniform float uFade; void main() { gl_FragColor = vec4(vec3(0.6, 0.7, 0.88), 0.24 * step(0.62, fract(vWay)) * uFade); }',
    }));
    line.userData.untouchable = true;
    orbit.add(fading(line, lines));
    family.add(orbit);
    return { ...m, holder, ball, orbit };
  });
  // Gejzery Enceladusa: pióropusze pary i kryształków lodu nad biegunem południowym.
  const enceladus = moons[1];
  const jets = veil(new THREE.PlaneGeometry(2, 2), {
    add: true, uniforms: { uTime: time },
    vertex: /* glsl */ `
      varying vec2 vP;
      void main() {
        vP = vec2(position.x * 1.5, position.y * 1.35 + 1.35);
        // Płat stoi wzdłuż osi księżyca i obraca się wokół niej do oka.
        vec4 mid = modelViewMatrix * vec4(0.0, -0.93, 0.0, 1.0);
        vec3 axis = (modelViewMatrix * vec4(0.0, -1.0, 0.0, 0.0)).xyz, side = normalize(cross(axis, normalize(-mid.xyz) + vec3(1e-5, 0.0, 0.0))) * length(axis);
        gl_Position = projectionMatrix * vec4(mid.xyz + axis * vP.y + side * vP.x, 1.0);
      }`,
    fragment: /* glsl */ `
      varying vec2 vP;
      uniform float uTime, uFade;
      void main() {
        float s = 0.0, h = max(0.0, vP.y);
        for (int i = 0; i < 7; i++) {
          float k = float(i) - 3.0, foot = k * 0.075, lean = k * 0.15 + 0.05 * sin(float(i) * 9.0);
          float w = 0.018 + 0.1 * h, x = (vP.x - foot - lean * h) / w;
          float pulse = 0.7 + 0.5 * noise3(vec3(h * 5.0 - uTime * 1.4, float(i) * 5.0, uTime * 0.2));
          s += exp(-x * x) * pulse * exp(-h * (1.5 + 0.4 * sin(float(i) * 4.0))) * 0.03 / w;
        }
        s += 0.12 * exp(-h * 1.6) * exp(-pow(vP.x / (0.25 + 0.5 * h), 2.0));
        gl_FragColor = vec4(vec3(0.75, 0.88, 1.0) * s * 0.62 * smoothstep(2.7, 1.8, h) * smoothstep(-0.02, 0.05, vP.y), uFade);
      }`,
  });
  jets.frustumCulled = false;
  jets.renderOrder = 4;
  enceladus.holder.add(jets);

  /** Doba w sekundach na ekranie: Mimas okrąża Saturna w 40 s, reszta w prawdziwych proporcjach. */
  const DAY = 40 / 0.9424;
  const place = (t: number) => {
    for (const m of moons) {
      const a = m.start * DEG + (t / DAY / m.days) * Math.PI * 2;
      m.holder.position.set(Math.cos(a) * m.at, 0, -Math.sin(a) * m.at);
      // Zawsze ta sama strona ku planecie.
      m.holder.rotation.y = a + Math.PI;
    }
  };
  place(0);

  // --- skąd ciemna przerwa: lód okrąża tam Saturna dwa razy szybciej niż Mimas, więc spotykają się zawsze w tym samym miejscu ---
  const GAP = 1.99, MEET = -76 * DEG, bit = veil(new THREE.SphereGeometry(0.036, 20, 14), { fragment: 'varying vec3 vN, vV; uniform float uFade; void main() { gl_FragColor = vec4(vec3(1.0, 0.96, 0.9) * (0.7 + 0.5 * abs(dot(normalize(vN), normalize(vV)))), uFade); }' });
  const jerk = arrow(FORCE, 0.02, true), lane = ring(0.1, WARM, time), towards = V(0, 0, 0);
  let tugs = false, way = 0, last = 0, rush = 1, meets = 0;
  group.add(fading(new THREE.Group(), () => (tugs ? 1 : 0)).add(bit, jerk.group, lane));
  const pull = () => {
    const m = moons[0], a = MEET + 0.15 + (way / DAY / m.days) * Math.PI * 2;
    // W pokazie Mimas i lód ruszają tuż przed spotkaniem.
    m.holder.position.set(Math.cos(a) * m.at, 0, -Math.sin(a) * m.at);
    const b = MEET + 2 * (a - MEET);
    bit.position.set(Math.cos(b) * GAP, 0.02, -Math.sin(b) * GAP);
    lane.position.copy(bit.position);
    const gap = Math.atan2(Math.sin(b - a), Math.cos(b - a)), far = towards.copy(m.holder.position).sub(bit.position).length();
    meets = THREE.MathUtils.smoothstep(0.62 - Math.abs(gap), 0, 0.3);
    jerk.set(bit.position, towards.normalize(), far * 0.66, meets);
  };
  const at = (r: number, az: number, y = 0) => mark(group, V(Math.sin(az * DEG) * r, y, Math.cos(az * DEG) * r));
  const site = new THREE.Group();
  site.position.copy(patch);
  site.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(px, V(0, 1, 0), pz));
  site.scale.setScalar(METER);
  group.add(site);
  return {
    group, site,
    skins: [globe, ...moons.map((m) => m.ball)] as Skin[],
    marks: {
      center: mark(group, V(0, 0, 0)), patch: site, b: at(1.74, -8), cassini: at(1.99, 14), c: at(1.4, 20), hexagon: at(0.1, 0, FLAT * 0.99),
      mimas: moons[0].holder, enceladus: enceladus.holder, titan: moons[5].holder, iapetus: moons[6].holder,
      sky: at(0.985, -78, 0.16),
    },
    /** Pokazuje w przyspieszeniu, jak Mimas szarpie lód w przerwie. */
    tug(on: boolean) { if (on !== tugs) { tugs = on; way = on ? -0.16 * DAY * moons[0].days : last; rush = 1; } },
    tick(t: number, level: number) {
      const dt = THREE.MathUtils.clamp(t - last, 0, 0.1);
      last = t;
      // Samo spotkanie leci wolniej, żeby było je widać.
      rush += ((tugs ? 6 - 4.4 * meets : 1) - rush) * (1 - Math.exp(-dt * 4));
      way = tugs ? way + dt * rush : t;
      spin.rotation.y = (t / DAY / 0.444) * Math.PI * 2;
      clump.value = THREE.MathUtils.smoothstep(level, 2.12, 2.55);
      open.value = THREE.MathUtils.smoothstep(level, 2.8, 2.97);
      if (level > 1.4 && level < 3) { place(way); if (tugs) pull(); }
    },
  };
}
