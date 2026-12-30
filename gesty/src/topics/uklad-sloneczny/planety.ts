import * as THREE from 'three';
import { rng, V } from '../../playground/objects/shapes';
import { noise } from '../mesh';
import { bands, earthMap } from './obrazy';
import { type Skin, skin } from './skora';

/** Siedem planet (Saturn ma osobny plik), ich orbity i pas planetoid. Barwy zbliżone do naturalnych. */
const DEG = Math.PI / 180;

export interface Orbit {
  name: string;
  /** Umowna półoś orbity w scenie i umowny promień planety. */
  a: number; size: number;
  /** Prawdziwe: okres w latach, mimośród, nachylenie, węzeł, peryhelium; nachylenie osi i doba w godzinach. */
  years: number; e: number; i: number; node: number; peri: number; tilt: number; day: number;
  /** Miejsce na orbicie na początku, stopnie. */
  start: number;
  /** Obrót na początku, radiany: od niego zależy, która strona patrzy na widza. */
  turn: number;
}

/** Dane: NASA NSSDC Planetary Fact Sheet i elementy orbit J2000 (JPL). */
export const ORBITS: Record<'mercury' | 'venus' | 'earth' | 'mars' | 'jupiter' | 'saturn' | 'uranus' | 'neptune', Orbit> = {
  mercury: { name: 'Merkury', a: 0.185, size: 0.018, years: 0.2408, e: 0.2056, i: 7.0, node: 48.3, peri: 77.5, tilt: 0.03, day: 1407.6, start: 205, turn: 0 },
  venus: { name: 'Wenus', a: 0.255, size: 0.032, years: 0.6152, e: 0.0068, i: 3.39, node: 76.7, peri: 131.6, tilt: 177.4, day: 5832.5, start: 128, turn: 0 },
  earth: { name: 'Ziemia', a: 0.338, size: 0.036, years: 1, e: 0.0167, i: 0, node: 0, peri: 102.9, tilt: 23.4, day: 23.9, start: 352, turn: 2.67 },
  mars: { name: 'Mars', a: 0.418, size: 0.025, years: 1.881, e: 0.0934, i: 1.85, node: 49.6, peri: 336, tilt: 25.2, day: 24.6, start: 172, turn: 0 },
  jupiter: { name: 'Jowisz', a: 0.645, size: 0.1, years: 11.86, e: 0.0484, i: 1.3, node: 100.5, peri: 14.7, tilt: 3.1, day: 9.9, start: 180, turn: -2.56 },
  saturn: { name: 'Saturn', a: 0.92, size: 0.078, years: 29.42, e: 0.0539, i: 2.49, node: 113.7, peri: 92.6, tilt: 26.7, day: 10.7, start: 20, turn: 0 },
  uranus: { name: 'Uran', a: 1.08, size: 0.055, years: 83.75, e: 0.0473, i: 0.77, node: 74, peri: 171, tilt: 97.8, day: 17.2, start: 118, turn: 0 },
  neptune: { name: 'Neptun', a: 1.215, size: 0.053, years: 163.7, e: 0.0086, i: 1.77, node: 131.8, peri: 45, tilt: 28.3, day: 16.1, start: 66, turn: 0 },
};

/** Położenie na elipsie: prawa Keplera, ruch przeciwny do wskazówek zegara, gdy patrzeć od północy (z góry). */
export function place(o: Orbit, years: number, out: THREE.Vector3): THREE.Vector3 {
  const M = (o.start - o.peri) * DEG + (years / o.years) * Math.PI * 2;
  let E = M;
  for (let k = 0; k < 5; k++) E -= (E - o.e * Math.sin(E) - M) / (1 - o.e * Math.cos(E));
  const x = o.a * (Math.cos(E) - o.e), y = o.a * Math.sqrt(1 - o.e * o.e) * Math.sin(E);
  const r = Math.hypot(x, y), u = Math.atan2(y, x) + (o.peri - o.node) * DEG, n = o.node * DEG, i = o.i * DEG;
  return out.set(r * (Math.cos(n) * Math.cos(u) - Math.sin(n) * Math.sin(u) * Math.cos(i)), r * Math.sin(u) * Math.sin(i), -r * (Math.sin(n) * Math.cos(u) + Math.cos(n) * Math.sin(u) * Math.cos(i)));
}

const LIGHT = 'const float SUN = 1.35;\n';
/** Tarcza gazowego olbrzyma ciemnieje ku brzegowi. */
const GAS = /* glsl */ `
  uniform sampler2D uBands;
  vec3 band(float y) { return texture2D(uBands, vec2(y * 0.5 + 0.5, 0.5)).rgb; }
  float gas(float mu0, float mu) { return pow(mu0, 0.95) * pow(max(mu, 0.05), 0.28); }`;

const BODY: Record<string, string> = {
  mercury: /* glsl */ `
    float height(vec3 n, float px) { return 0.05 * pits(n * 5.0, px * 5.0) + 0.022 * pits(n * 13.0 + 3.0, px * 13.0) + 0.012 * fbm(n * 9.0, 3, px * 9.0); }
    vec3 look(vec3 n, vec3 N, float mu0, float mu, float px) {
      float f = fbm(n * 3.0, 4, px * 3.0);
      // Jasne promienie świeżych kraterów.
      vec3 c = normalize(vec3(0.5, -0.3, 0.8)), q = n - c;
      float d = length(q), ray = exp(-d * 3.2) * smoothstep(0.1, 0.75, noise3(normalize(q + 1e-4) * 6.0) + 0.3);
      return mix(vec3(0.2, 0.18, 0.165), vec3(0.36, 0.33, 0.3), sat(0.5 + 0.9 * f) ) * (1.0 + 1.3 * ray) * mu0 * SUN;
    }`,
  venus: /* glsl */ `
    float height(vec3 n, float px) { return 0.0; }
    vec3 look(vec3 n, vec3 N, float mu0, float mu, float px) {
      // Smugi chmur układają się w poziomą literę Y.
      float lon = atan(n.z, n.x), w = n.y + 0.22 * abs(n.y) * cos(lon * 1.0 + 0.5) * 1.6;
      float s = fbm(vec3(n.x * 1.6, w * 7.0, n.z * 1.6), 4, px * 7.0) + 0.5 * fbm(vec3(n.x * 4.0, w * 18.0, n.z * 4.0), 3, px * 18.0);
      vec3 c = mix(vec3(0.62, 0.43, 0.22), vec3(0.93, 0.82, 0.58), sat(0.62 + 1.0 * s));
      return c * pow(mu0, 0.85) * pow(max(mu, 0.05), 0.2) * SUN;
    }`,
  earth: /* glsl */ `
    uniform sampler2D uMap;
    vec3 ground(vec3 n) { return textureLod(uMap, vec2(0.5 + atan(-n.z, n.x) / 6.2831853, 0.5 + asin(clamp(n.y, -1.0, 1.0)) / 3.14159265), 0.0).rgb; }
    float height(vec3 n, float px) { vec3 g = ground(n); return smoothstep(0.4, 0.6, g.r) * (0.004 + 0.02 * g.b * (0.6 + fbm(n * 30.0, 2, px * 30.0)) + 0.006 * fbm(n * 18.0, 2, px * 18.0)); }
    float clouds(vec3 n, float px) {
      // Pasma niżów z zawirowaniami: szum przesuwa sam siebie, więc chmury mają pierzaste brzegi.
      vec3 t = vec3(uTime * 0.008, 0.0, -uTime * 0.005), q = n * vec3(2.2, 3.4, 2.2) + t;
      vec3 w = vec3(fbm(q + 3.0, 3, px * 3.4), fbm(q + 17.0, 3, px * 3.4), fbm(q + 31.0, 3, px * 3.4));
      float f = fbm(q * 1.5 + 2.6 * w, 6, px * 5.0) + 0.3 * fbm(q * 7.0 + 5.0 * w, 3, px * 24.0);
      float belt = 0.13 * cos(n.y * 9.5) - 0.1 * smoothstep(0.3, 0.45, abs(n.y)) * smoothstep(0.62, 0.45, abs(n.y));
      return smoothstep(-0.02, 0.62, f + belt);
    }
    vec3 look(vec3 n, vec3 N, float mu0, float mu, float px) {
      vec3 g = ground(n);
      float land = smoothstep(0.4, 0.6, g.r), lat = abs(n.y), f = fbm(n * 7.0, 3, px * 7.0);
      vec3 sea = mix(vec3(0.012, 0.045, 0.13), vec3(0.02, 0.11, 0.2), smoothstep(0.05, 0.4, g.r));
      vec3 green = mix(vec3(0.035, 0.105, 0.025), vec3(0.13, 0.15, 0.05), smoothstep(0.35, 0.8, lat + 0.3 * f));
      vec3 soil = mix(green, vec3(0.5, 0.33, 0.16), sat(g.g + 0.5 * f * g.g));
      soil = mix(soil, vec3(0.28, 0.24, 0.2), g.b * 0.7);
      float ice = smoothstep(0.9, 0.95, lat + 0.05 * f) * step(0.0, n.y) + smoothstep(0.905, 0.93, lat + 0.02 * f) * step(n.y, 0.0);
      ice = max(ice, land * smoothstep(0.84, 0.93, lat + 0.08 * f + (n.x > 0.0 && n.z > 0.0 ? 0.05 : 0.0)));
      vec3 c = mix(mix(sea, soil, land), vec3(0.8, 0.85, 0.9), sat(ice));
      float cl = clouds(n, px), shade = clouds(normalize(n + uSun * 0.012), px);
      vec3 v = normalize(uEye - vAt), h = normalize(v + uSun);
      vec3 col = c * mu0 * (1.0 - 0.45 * shade) + (1.0 - land) * (1.0 - cl) * vec3(1.0, 0.86, 0.66) * 0.5 * pow(max(0.0, dot(n, h)), 260.0) * step(0.0, dot(n, uSun));
      float day = max(0.0, dot(n, uSun) + 0.06);
      col = mix(col, vec3(0.92, 0.94, 0.97) * day, cl * 0.92);
      // Powietrze: niebieska poświata rosnąca ku brzegowi i czerwonawy zmierzch.
      float air = pow(1.0 - mu, 2.6);
      col = mix(col, vec3(0.22, 0.46, 1.0) * smoothstep(-0.12, 0.5, dot(n, uSun)), 0.1 + 0.68 * air);
      return col * SUN;
    }`,
  mars: /* glsl */ `
    float height(vec3 n, float px) { return 0.02 * pits(n * 6.0, px * 6.0) + 0.025 * fbm(n * 5.0, 4, px * 5.0); }
    vec3 look(vec3 n, vec3 N, float mu0, float mu, float px) {
      vec3 w = n + 0.35 * vec3(fbm(n * 3.0, 3, px * 3.0), fbm(n * 3.0 + 5.0, 3, px * 3.0), fbm(n * 3.0 + 11.0, 3, px * 3.0));
      float f = fbm(w * 2.1 + 4.0, 4, px * 2.1), g = fbm(n * 9.0, 3, px * 9.0);
      vec3 c = mix(vec3(0.62, 0.27, 0.11), vec3(0.78, 0.43, 0.21), sat(0.5 + g));
      // Ciemne równiny bazaltowe, głównie na południe od równika.
      c = mix(c, vec3(0.2, 0.105, 0.07), smoothstep(0.02, 0.2, f + 0.12 * g - 0.16 * n.y - 0.04) * 0.85);
      // Doliny Marinera: długa ciemna szrama przy równiku.
      float lon = atan(n.z, n.x);
      c *= 1.0 - 0.55 * smoothstep(0.035, 0.0, abs(n.y + 0.13 + 0.03 * sin(lon * 5.0))) * smoothstep(0.62, 0.4, abs(lon - 1.2));
      float cap = max(smoothstep(0.94, 0.965, n.y + 0.03 * g), smoothstep(0.965, 0.98, -n.y + 0.03 * g));
      c = mix(c, vec3(0.92, 0.9, 0.87), cap);
      return mix(c * mu0, vec3(0.75, 0.55, 0.42) * mu0, 0.25 * pow(1.0 - mu, 3.0)) * SUN;
    }`,
  jupiter: /* glsl */ `
    ${GAS}
    float height(vec3 n, float px) { return 0.0; }
    vec3 look(vec3 n, vec3 N, float mu0, float mu, float px) {
      float lat = asin(clamp(n.y, -1.0, 1.0)), lon = atan(-n.z, n.x);
      // Wielka Czerwona Plama: 22° na południe od równika, z zawirowaniem po zachodniej stronie.
      vec2 s = vec2(lon - 0.4, lat + 0.385);
      s.x = mod(s.x + 3.14159, 6.28318) - 3.14159;
      float d = length(s / vec2(0.165, 0.098));
      float turn = atan(s.y * 1.7, s.x) + 2.2 * d - uTime * 0.25;
      vec3 q = vec3(n.x * 2.2, lat * 9.0, n.z * 2.2);
      float swirl = fbm(q + 0.5 * fbm(q * 2.0 + uTime * 0.01, 2, px * 18.0), 3, px * 9.0);
      float wake = exp(-pow(s.y / 0.1, 2.0)) * smoothstep(0.1, 0.35, -s.x) * smoothstep(1.6, 0.5, -s.x);
      float edge = 0.018 * swirl + 0.014 * noise3(vec3(n.x * 9.0, lat * 22.0, n.z * 9.0)) + 0.012 * sin(lon * 13.0 + 3.0 * swirl) * exp(-pow((lat - 0.12) / 0.07, 2.0));
      edge += wake * 0.05 * noise3(vec3(n.x * 14.0, lat * 26.0, n.z * 14.0));
      // Pasy opływają plamę.
      edge += 0.07 * sign(s.y) * exp(-d * d * 0.55);
      vec3 c = band(sin(lat + edge));
      c *= 1.0 + 0.16 * fbm(vec3(n.x * 5.0, lat * 46.0, n.z * 5.0) + edge * 30.0, 3, px * 46.0) + 0.1 * swirl;
      float spot = smoothstep(1.06, 0.82, d);
      c = mix(c, vec3(0.9, 0.82, 0.72), 0.7 * smoothstep(1.55, 1.1, d) * (1.0 - spot));
      c = mix(c, mix(vec3(0.66, 0.22, 0.11), vec3(0.78, 0.36, 0.2), 0.5 + 0.5 * sin(turn * 2.0 + d * 5.0)), spot);
      // Łańcuszek jasnych owali na południu.
      float o = length(vec2(mod(lon * 6.0, 6.28318) - 3.14159, (lat + 0.7) * 38.0)) ;
      c = mix(c, vec3(0.92, 0.88, 0.82), 0.75 * smoothstep(1.35, 0.9, o));
      return c * (gas(mu0, mu) * SUN + 0.012);
    }`,
  uranus: /* glsl */ `
    ${GAS}
    float height(vec3 n, float px) { return 0.0; }
    vec3 look(vec3 n, vec3 N, float mu0, float mu, float px) {
      vec3 c = mix(vec3(0.22, 0.5, 0.56), vec3(0.46, 0.68, 0.7), smoothstep(0.35, 0.85, n.y));
      c *= 1.0 + 0.09 * fbm(vec3(n.x, n.y * 9.0, n.z), 3, px * 9.0) + 0.04 * sin(n.y * 21.0);
      vec3 q = vec3(n.x * 6.0, n.y * 30.0, n.z * 6.0);
      c += 0.3 * smoothstep(0.32, 0.6, fbm(q, 3, px * 30.0)) * smoothstep(0.25, 0.4, n.y) * smoothstep(0.6, 0.5, n.y);
      return c * gas(mu0, mu) * SUN;
    }`,
  neptune: /* glsl */ `
    ${GAS}
    float height(vec3 n, float px) { return 0.0; }
    vec3 look(vec3 n, vec3 N, float mu0, float mu, float px) {
      float lat = asin(clamp(n.y, -1.0, 1.0)), lon = atan(-n.z, n.x);
      vec3 c = mix(vec3(0.12, 0.28, 0.6), vec3(0.22, 0.44, 0.74), 0.5 + 0.5 * sin(lat * 7.0 + 0.6)) * (1.0 + 0.16 * fbm(vec3(n.x * 2.0, lat * 13.0, n.z * 2.0), 3, px * 13.0));
      // Ciemny owal i białe smugi wysokich chmur; takie plamy pojawiają się i znikają co kilka lat.
      float d = length(vec2(mod(lon - 0.4 + 3.14159, 6.28318) - 3.14159, (lat + 0.36) * 1.9) / 0.27);
      c *= 1.0 - 0.42 * smoothstep(1.1, 0.7, d);
      float wisp = smoothstep(0.16, 0.42, fbm(vec3(n.x * 3.0, lat * 26.0, n.z * 3.0) + 5.0, 3, px * 26.0));
      c += vec3(0.8, 0.85, 0.9) * wisp * (exp(-pow((lat + 0.55) / 0.08, 2.0)) + 0.6 * exp(-pow((lat - 0.45) / 0.09, 2.0)));
      return c * gas(mu0, mu) * SUN;
    }`,
};

const JUPITER: [number, string][] = [[-90, '#6f655c'], [-66, '#8f8173'], [-56, '#a99782'], [-50, '#c9b9a0'], [-44, '#b09070'], [-39, '#dfd2bb'], [-32, '#b98f6c'], [-28, '#e6dac4'], [-23, '#e9dcc6'], [-20, '#9a5f3c'], [-13, '#8c4f30'], [-8, '#b07c50'], [-5, '#ecdfc8'], [0, '#f1e7d4'], [5, '#e8d6b6'], [8, '#a8683f'], [13, '#7f4526'], [18, '#a56c45'], [20, '#e6d6ba'], [26, '#e9dfcc'], [29, '#a98261'], [33, '#dccdb3'], [40, '#ab8f74'], [46, '#c9b79d'], [56, '#9d8d7c'], [70, '#82776b'], [90, '#6c645d']];

export interface Planet { orbit: Orbit; mesh: Skin; spin: THREE.Group; holder: THREE.Group }

export function planets(time: { value: number }): Planet[] {
  const jove = bands(JUPITER, 0.07, 3), map = earthMap(), plain = bands([[-90, '#ffffff'], [90, '#ffffff']], 0, 1);
  const list = (['mercury', 'venus', 'earth', 'mars', 'jupiter', 'uranus', 'neptune'] as const).map((k) => {
    const o = ORBITS[k];
    const flat = k === 'jupiter' ? 0.935 : k === 'uranus' || k === 'neptune' ? 0.98 : 1;
    const g = new THREE.SphereGeometry(1, 72, 48).scale(1, flat, 1);
    const uniforms: Record<string, THREE.IUniform> = { uTime: time };
    if (k === 'earth') uniforms.uMap = { value: map };
    if (k === 'jupiter') uniforms.uBands = { value: jove };
    if (k === 'uranus' || k === 'neptune') uniforms.uBands = { value: plain };
    const mesh = skin(g, LIGHT + BODY[k], uniforms, { bump: k === 'mercury' || k === 'mars' || k === 'earth', flat });
    const spin = new THREE.Group(), holder = new THREE.Group();
    spin.add(mesh);
    holder.add(spin);
    holder.scale.setScalar(o.size);
    // Kierunek pochylenia osi jest umowny, sam kąt prawdziwy.
    holder.quaternion.setFromAxisAngle(V(0.62, 0, -0.78), o.tilt * DEG);
    return { orbit: o, mesh, spin, holder };
  });
  return list;
}

/** Cienka linia orbity: rysunek pomocniczy, nieco jaśniejszy tuż za planetą. */
export function track(o: Orbit): THREE.LineLoop {
  const n = 360, pos = new Float32Array(n * 3), at = new Float32Array(n), p = V(0, 0, 0);
  for (let i = 0; i < n; i++) { place(o, (i / n) * o.years, p).toArray(pos, i * 3); at[i] = i / n; }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('at', new THREE.BufferAttribute(at, 1));
  const line = new THREE.LineLoop(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { uFade: { value: 1 }, uNow: { value: 0 } },
    vertexShader: 'attribute float at; varying float vA; uniform float uNow; void main() { vA = fract(uNow - at); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'varying float vA; uniform float uFade; void main() { gl_FragColor = vec4(vec3(0.5, 0.62, 0.8), (0.1 + 0.3 * exp(-vA * 7.0)) * uFade); }',
  }));
  line.userData.untouchable = true;
  return line;
}

/** Pas planetoid między Marsem a Jowiszem: bryłki krążą każda z własną prędkością (dalsze wolniej). */
export function belt(years: { value: number }): THREE.Mesh {
  const base = new THREE.IcosahedronGeometry(1, 1), a = base.attributes.position as THREE.BufferAttribute, p = V(0, 0, 0);
  for (let i = 0; i < a.count; i++) {
    p.fromBufferAttribute(a, i).normalize();
    p.multiplyScalar(1 + 0.45 * noise(p.x * 1.6 + 3, p.y * 1.6, p.z * 1.6)).multiply(V(1.25, 0.8, 0.9));
    a.setXYZ(i, p.x, p.y, p.z);
  }
  const count = 3400, r = rng(1801), orbit = new Float32Array(count * 4), look = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    // Gęściej w środku pasa; przerwy Kirkwooda są tylko zaznaczone.
    let u = 0;
    do u = (r() + r() + r()) / 3; while (Math.abs(u - 0.42) < 0.018 || Math.abs(u - 0.63) < 0.014);
    orbit.set([0.452 + u * 0.082, r() * Math.PI * 2, (r() - 0.5) * 0.045 * (0.3 + r()), r() * 6.28], i * 4);
    const s = 0.00065 * Math.min(4.2, Math.max(0.04, r()) ** -0.5);
    look.set([s, r(), r(), r()], i * 4);
  }
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', a);
  g.instanceCount = count;
  g.setAttribute('orbit', new THREE.InstancedBufferAttribute(orbit, 4));
  g.setAttribute('look', new THREE.InstancedBufferAttribute(look, 4));
  const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
    uniforms: { uFade: { value: 1 }, uYears: years },
    vertexShader: /* glsl */ `
      attribute vec4 orbit, look;
      uniform float uYears;
      varying vec3 vP, vS, vC;
      void main() {
        // Trzecie prawo Keplera na umownej skali odległości: od 2,2 do 3,3 jednostki astronomicznej.
        float au = mix(2.2, 3.3, (orbit.x - 0.452) / 0.082);
        float a = orbit.y + 6.2831853 * uYears / pow(au, 1.5);
        float t = uYears * (2.0 + 9.0 * look.y) + orbit.w, c = cos(t), s = sin(t);
        vec3 q = position * vec3(1.0 + 0.4 * look.z, 1.0, 1.0);
        q.xz = mat2(c, -s, s, c) * q.xz;
        q.xy = mat2(cos(orbit.w), -sin(orbit.w), sin(orbit.w), cos(orbit.w)) * q.xy;
        vec3 at = vec3(cos(a) * orbit.x, orbit.z * sin(a + orbit.w), -sin(a) * orbit.x) + q * look.x;
        vP = at; vS = normalize(at);
        vC = mix(vec3(0.3, 0.27, 0.24), vec3(0.52, 0.42, 0.32), look.w);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(at, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 vP, vS, vC;
      uniform float uFade;
      void main() {
        vec3 n = cross(dFdx(vP), dFdy(vP));
        n = dot(n, n) > 0.0 ? normalize(n) : vS;
        gl_FragColor = vec4(vC * (0.05 + 1.7 * max(0.0, dot(n, -vS))), uFade);
      }`,
  }));
  mesh.material.alphaToCoverage = true;
  mesh.frustumCulled = false;
  mesh.userData.untouchable = true;
  return mesh;
}
