import * as THREE from 'three';
import { rng, V } from '../../playground/objects/shapes';
import { noise } from '../mesh';
import { earthMap } from './mapa';
import { bands } from './obrazy';
import { LIGHT, PLANETS, type Surface } from './powierzchnie';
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

const JUPITER: [number, string][] = [[-90, '#6f655c'], [-66, '#8f8173'], [-56, '#a99782'], [-50, '#c9b9a0'], [-44, '#b09070'], [-39, '#dfd2bb'], [-32, '#b98f6c'], [-28, '#e6dac4'], [-23, '#e9dcc6'], [-20, '#9a5f3c'], [-13, '#8c4f30'], [-8, '#b07c50'], [-5, '#ecdfc8'], [0, '#f1e7d4'], [5, '#e8d6b6'], [8, '#a8683f'], [13, '#7f4526'], [18, '#a56c45'], [20, '#e6d6ba'], [26, '#e9dfcc'], [29, '#a98261'], [33, '#dccdb3'], [40, '#ab8f74'], [46, '#c9b79d'], [56, '#9d8d7c'], [70, '#82776b'], [90, '#6c645d']];

export type PlanetId = 'merkury' | 'wenus' | 'ziemia' | 'mars' | 'jowisz' | 'uran' | 'neptun';
export interface Planet {
  id: PlanetId; orbit: Orbit; mesh: Skin;
  /** Obraca się razem z planetą: tu wiszą miejsca na powierzchni. */
  spin: THREE.Group;
  /** Stoi w miejscu planety, z pochyloną osią: tu wiszą księżyce i pierścienie. */
  holder: THREE.Group;
  /** Obrót na poziomie 1, w radianach. */
  angle: number;
}
/** Miejsce na kuli o promieniu 1: długość i szerokość geograficzna w stopniach, tak jak liczą je shadery planet. */
export const spot = (lon: number, lat: number, r = 1): THREE.Vector3 =>
  V(Math.cos(lat * DEG) * Math.cos(lon * DEG), Math.sin(lat * DEG), -Math.cos(lat * DEG) * Math.sin(lon * DEG)).multiplyScalar(r);

/** Kula z podaną powierzchnią; wspólna dla planet i ich księżyców. */
export function ball(s: Surface, uniforms: Record<string, THREE.IUniform>, detail = 96): Skin {
  const flat = s.flat ?? 1;
  return skin(new THREE.SphereGeometry(1, detail, Math.round(detail * 0.64)).scale(1, flat, 1), LIGHT + s.body, uniforms, { bump: s.bump, flat, first: s.first, slope: s.slope });
}

export function planets(time: { value: number }): Planet[] {
  const jove = bands(JUPITER, 0.07, 3), map = earthMap(), plain = bands([[-90, '#ffffff'], [90, '#ffffff']], 0, 1);
  const ids = { mercury: 'merkury', venus: 'wenus', earth: 'ziemia', mars: 'mars', jupiter: 'jowisz', uranus: 'uran', neptune: 'neptun' } as const;
  return (Object.keys(ids) as (keyof typeof ids)[]).map((k) => {
    const o = ORBITS[k], uniforms: Record<string, THREE.IUniform> = { uTime: time };
    if (k === 'earth' || k === 'jupiter') Object.assign(uniforms, { uCut: { value: 0 }, uCutA: { value: V(1, 0, 0) }, uCutB: { value: V(1, 0, 0) } });
    if (k === 'earth') uniforms.uMap = { value: map };
    if (k === 'jupiter') uniforms.uBands = { value: jove };
    if (k === 'venus') uniforms.uBare = { value: 0 };
    if (k === 'mars') uniforms.uWet = { value: 0 };
    if (k === 'uranus' || k === 'neptune') uniforms.uBands = { value: plain };
    const mesh = ball(PLANETS[k], uniforms, 160), spin = new THREE.Group(), holder = new THREE.Group();
    spin.add(mesh);
    holder.add(spin);
    holder.scale.setScalar(o.size);
    // Kierunek pochylenia osi jest umowny, sam kąt prawdziwy.
    holder.quaternion.setFromAxisAngle(V(0.62, 0, -0.78), o.tilt * DEG);
    return { id: ids[k], orbit: o, mesh, spin, holder, angle: o.turn };
  });
}

/** Cienka linia orbity: rysunek pomocniczy, nieco jaśniejszy tuż za planetą. `strong`: ile razy wyraźniejsza niż zwykle. */
export function track(o: Orbit, strong = 1): THREE.LineLoop {
  const n = 360, pos = new Float32Array(n * 3), at = new Float32Array(n), p = V(0, 0, 0);
  for (let i = 0; i < n; i++) { place(o, (i / n) * o.years, p).toArray(pos, i * 3); at[i] = i / n; }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('at', new THREE.BufferAttribute(at, 1));
  const line = new THREE.LineLoop(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { uFade: { value: 1 }, uNow: { value: 0 } },
    vertexShader: 'attribute float at; varying float vA; uniform float uNow; void main() { vA = fract(uNow - at); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'varying float vA; uniform float uFade; void main() { gl_FragColor = vec4(vec3(0.5, 0.62, 0.8), (' + (0.1 * strong).toFixed(3) + ' + 0.3 * exp(-vA * 7.0)) * uFade); }',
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
