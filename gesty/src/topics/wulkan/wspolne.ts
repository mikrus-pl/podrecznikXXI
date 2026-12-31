import * as THREE from 'three';
import { V } from '../../playground/objects/shapes';
import { noise } from '../mesh';

/**
 * Wspólne wymiary i shadery wulkanu. 1 jednostka = 5 km.
 * Góra ma ok. 1,9 km wysokości, komora leży ok. 3 km pod jej podstawą. Z bryły wycięty jest pionowy klin
 * wokół osi komina: ściana A po prawej, ściana B po lewej.
 */
export const HALF = THREE.MathUtils.degToRad(52);
/** Kierunek poziomy: 0 = ku widzowi (+Z), dodatnie w prawo (+X). */
export const way = (a: number) => V(Math.sin(a), 0, Math.cos(a));
/** Normalne ścian klina, skierowane do wycięcia. */
export const NA = way(HALF - Math.PI / 2), NB = way(Math.PI / 2 - HALF);
export const CONE = { h: 0.6, l: 0.52, low: 0.088 };
export const RIM = 0.058, FLOOR = 0.375, BOTTOM = -0.88;
/** Profil stożka bez faktury: stromy u góry, łagodny u podnóża. */
export const profile = (r: number) => CONE.h * Math.exp(-r / CONE.l) - CONE.low;
export const CH = { c: V(0, -0.6, 0), s: V(0.41, 0.135, 0.3) };

export const f = (n: number) => { const s = n.toFixed(5); return s.includes('.') ? s : `${s}.0`; };
export const G = (v: THREE.Vector3) => `vec3(${f(v.x)}, ${f(v.y)}, ${f(v.z)})`;

/** Odległość od brzegu komory: ujemna w środku. To samo w shaderze niżej. */
export function chamber(x: number, y: number, z: number): number {
  const a = (x - CH.c.x) / CH.s.x, b = (y - CH.c.y) / CH.s.y, c = (z - CH.c.z) / CH.s.z;
  const w = 1 + 0.07 * Math.sin(a * 3.3 + 0.6) * Math.cos(c * 2.7 + 1) + 0.045 * Math.sin(a * 7.1 + c * 5 + 2) + 0.03 * Math.sin(a * 15 + b * 6) * Math.cos(c * 13);
  return (Math.hypot(a, b, c) - w) * 0.16;
}
/** Co ile sekund duży pęcherz gazu dochodzi do krateru i pęka. */
export const BEAT = 5.2;

/** Pokrętła pokazu: shadery czytają je jako zmienne, a kręci nimi `sceny.ts`. Wartości początkowe dają zwykły wygląd modelu. */
export const dials = () => ({
  /** Wiek góry: młodszych warstw jeszcze nie ma. Dzisiejsza góra kończy się na ok. 1,2, a mały wulkan na zboczu na 1,4. */
  uAge: { value: 9 },
  /** Żar najmłodszej warstwy (1 = świeża lawa, 0 = zimna skała) i jak daleko od wierzchołka już dobiegła. */
  uFresh: { value: 0 },
  uPour: { value: 0 },
  /** Komin w powiększeniu: 0 = zwykły, 1 = szeroka rura rozcięta razem ze skałami. */
  uWide: { value: 0 },
  /** Jak daleko od krateru sięga żywa lawa i o ile jest rzadsza niż zwykle. */
  uReach: { value: 9 },
  uRunny: { value: 0 },
  /** Słup popiołu: dokąd dotarło jego czoło, ile już się uniósł i jak jest gęsty. */
  uFront: { value: 9 },
  uLift: { value: 0 },
  uAsh: { value: 1 },
  /** Iskry: kiedy wybuchły, co ile sekund wybuchają, z jaką siłą i czy tryskają także między wybuchami. */
  uFrom: { value: 0 },
  uEvery: { value: BEAT },
  uKick: { value: 1 },
  uJet: { value: 1 },
});
export type Dials = ReturnType<typeof dials>;

/** Komin w powiększeniu: skąd dokąd sięga i jaki ma promień. Wzór jest wspólny dla siatki, shaderów i bąbli. */
export const PIPE = { low: -0.5, top: 0.425, narrow: 0.0165 };
export const pipe = (y: number) => 0.086 + 0.06 * Math.exp(-Math.max(0, y + 0.475) / 0.03) + 0.003 * Math.sin(y * 23) + 0.0016 * Math.sin(y * 57 + 1) - 0.024 * THREE.MathUtils.smoothstep(y, 0.31, 0.425);

/** Wysokość góry, gdy miała wiek `a`; wzór jak w shaderze niżej. */
export const once = (r: number, a: number) => { const d = a * 0.52 * Math.exp(-r / 0.62) - 0.062; return 0.5 * (d + Math.sqrt(d * d + 0.0004)) - 0.05; };

/** Czy punkt leży w wyciętym klinie. */
export const inWedge = (p: THREE.Vector3, gap = 0) => p.x * NA.x + p.z * NA.z > -gap && p.x * NB.x + p.z * NB.z > -gap;

const half = (() => {
  const buf = new Float32Array(1), bits = new Uint32Array(buf.buffer);
  return (v: number) => {
    buf[0] = v;
    const b = bits[0], s = (b >>> 16) & 0x8000, e = ((b >>> 23) & 255) - 112, m = b & 0x7fffff;
    return e <= 0 ? s : s | (e << 10) | (m >> 13);
  };
})();

let shared: THREE.Data3DTexture | null = null;
/** Powtarzalny szum w teksturze 3D: r = gładki szum 0–1, g = kłęby (odwrócone komórki). Wielokrotnie tańszy niż liczony w shaderze. */
export function noiseTexture(): THREE.Data3DTexture {
  if (shared) return shared;
  const n = 64, cell = 8, per = n / cell, data = new Uint16Array(n * n * n * 2);
  const wrap = (i: number) => ((i % per) + per) % per;
  const hash = (a: number, b: number, c: number, k: number) => {
    let h = Math.imul(wrap(a) + k * 57, 374761393) ^ Math.imul(wrap(b) + 13, 668265263) ^ Math.imul(wrap(c) + 91, 1274126177);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  };
  const table = (k: number) => { const t = new Float32Array(per ** 3); for (let i = 0; i < t.length; i++) t[i] = hash(i % per, Math.floor(i / per) % per, Math.floor(i / per / per), k); return t; };
  const v = table(1), px = table(2), py = table(3), pz = table(4), at = (a: number, b: number, c: number) => wrap(a) + per * (wrap(b) + per * wrap(c));
  const s = (t: number) => t * t * t * (t * (t * 6 - 15) + 10), mix = (a: number, b: number, t: number) => a + (b - a) * t;
  let o = 0;
  for (let k = 0; k < n; k++) for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = i / cell, y = j / cell, z = k / cell, a = Math.floor(x), b = Math.floor(y), c = Math.floor(z);
    const u = s(x - a), w = s(y - b), q = s(z - c);
    const smooth = mix(
      mix(mix(v[at(a, b, c)], v[at(a + 1, b, c)], u), mix(v[at(a, b + 1, c)], v[at(a + 1, b + 1, c)], u), w),
      mix(mix(v[at(a, b, c + 1)], v[at(a + 1, b, c + 1)], u), mix(v[at(a, b + 1, c + 1)], v[at(a + 1, b + 1, c + 1)], u), w), q);
    let best = 9;
    for (let e = -1; e <= 1; e++) for (let g = -1; g <= 1; g++) for (let h = -1; h <= 1; h++) {
      const m = at(a + e, b + g, c + h), dx = a + e + px[m] - x, dy = b + g + py[m] - y, dz = c + h + pz[m] - z;
      best = Math.min(best, dx * dx + dy * dy + dz * dz);
    }
    data[o++] = half(smooth);
    data[o++] = half(Math.max(0, 1 - Math.sqrt(best)));
  }
  const t = new THREE.Data3DTexture(data, n, n, n);
  t.format = THREE.RGFormat;
  t.type = THREE.HalfFloatType;
  t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.needsUpdate = true;
  return (shared = t);
}

/** Szum z tekstury `uN`. Mipmapy same gaszą to, co mniejsze od piksela. */
export const TEXNOISE = /* glsl */ `
  float tn(vec3 x) { return texture(uN, x * 0.125).r * 2.0 - 1.0; }
  float tfbm(vec3 x, int layers) {
    float sum = 0.0, a = 0.5;
    for (int i = 0; i < layers; i++) {
      sum += a * tn(x);
      x = vec3(0.8 * x.x + 0.6 * x.z, x.y, -0.6 * x.x + 0.8 * x.z) * 2.07 + vec3(3.7, 1.3, 5.1); a *= 0.5;
    }
    return sum;
  }
  /** Szum ostrzejszy: drobne warstwy słabną wolniej, jak w kruszonej skale. */
  float rough(vec3 x, int layers) {
    float sum = 0.0, a = 0.36;
    for (int i = 0; i < layers; i++) {
      vec2 q = texture(uN, x * 0.125).rg;
      sum += a * (mix(q.r, 1.0 - q.g, 0.45) * 2.0 - 1.05);
      x = vec3(0.8 * x.x + 0.6 * x.z, x.y, -0.6 * x.x + 0.8 * x.z) * 2.13 + vec3(3.7, 1.3, 5.1); a *= 0.74;
    }
    return sum;
  }`;

/** Barwa żaru w stopniach Celsjusza: ciemna czerwień przy 850, pomarańcz przy 1100, żółć przy 1200. */
export const HEAT = /* glsl */ `
  vec3 heat(float c) {
    float k = clamp((c - 720.0) / 430.0, 0.0, 1.35);
    float k2 = k * k;
    return vec3(1.7 * k2, 0.56 * k2 * k, 0.13 * k2 * k2 * k);
  }`;

/** Kształt komory i klina w shaderze. */
export const SHAPES = /* glsl */ `
  const vec3 NA = ${G(NA)}, NB = ${G(NB)};
  float chamber(vec3 p) {
    vec3 q = (p - ${G(CH.c)}) / ${G(CH.s)};
    float w = 1.0 + 0.07 * sin(q.x * 3.3 + 0.6) * cos(q.z * 2.7 + 1.0) + 0.045 * sin(q.x * 7.1 + q.z * 5.0 + 2.0) + 0.03 * sin(q.x * 15.0 + q.y * 6.0) * cos(q.z * 13.0);
    return (length(q) - w) * 0.16;
  }
  float cone(float r) { return ${f(CONE.h)} * exp(-r / ${f(CONE.l)}) - ${f(CONE.low)}; }
  /** Promień komina w powiększeniu; \`w\` to jego otwarcie 0–1. */
  float pipe(float y, float w) { return mix(${f(PIPE.narrow)}, 0.086 + 0.06 * exp(-max(0.0, y + 0.475) / 0.03) + 0.003 * sin(y * 23.0) + 0.0016 * sin(y * 57.0 + 1.0) - 0.024 * smoothstep(0.31, 0.425, y), w); }
  /** Powierzchnia góry, gdy miała wiek \`a\`: ta sama krzywa, wzdłuż której leżą jej warstwy, a pod nią równina. */
  float once(float r, float a) { float d = a * 0.52 * exp(-r / 0.62) - 0.062; return 0.5 * (d + sqrt(d * d + 0.0004)) - 0.05; }`;

/** U dołu słup magmy rozpływa się w komorze, zamiast kończyć się krawędzią. */
export function soften(m: THREE.Material, from: number, to: number) {
  const before = m.onBeforeCompile;
  m.onBeforeCompile = (s, renderer) => {
    before(s, renderer);
    s.fragmentShader = s.fragmentShader.replace('#include <alphatest_fragment>', `#include <alphatest_fragment>\ndiffuseColor.a *= smoothstep(${f(from)}, ${f(to)}, vAt.y);`);
  };
}

/** Kilka warstw szumu do kształtów liczonych raz przy budowaniu. */
export function fbm(x: number, y: number, z: number, layers: number): number {
  let s = 0, a = 0.5;
  for (let i = 0; i < layers; i++) { s += a * noise(x, y, z); x = x * 2.03 + 7.1; y = y * 2.03 + 3.3; z = z * 2.03 + 1.9; a *= 0.5; }
  return s;
}

export interface Plane { n: THREE.Vector3; d: number }
/** Wypukła bryła jako przecięcie półprzestrzeni: każda ściana to wielokąt przycięty pozostałymi. Ściany płaskie, wierzchołki osobne. */
export class Polyhedron {
  readonly geometry = new THREE.BufferGeometry();
  private pos: Float32Array;
  private nrm: Float32Array;
  private a = new Float64Array(120);
  private b = new Float64Array(120);
  private u = V(0, 0, 0);
  private v = V(0, 0, 0);
  constructor(public planes: Plane[], per = 12) {
    const max = planes.length * (per - 2) * 3;
    this.pos = new Float32Array(max * 3);
    this.nrm = new Float32Array(max * 3);
    this.geometry.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    this.geometry.setAttribute('normal', new THREE.BufferAttribute(this.nrm, 3));
    this.update();
  }
  update() {
    const { planes, u, v } = this;
    let out = 0;
    for (let i = 0; i < planes.length; i++) {
      const { n, d } = planes[i];
      u.set(Math.abs(n.y) < 0.9 ? 0 : 1, Math.abs(n.y) < 0.9 ? 1 : 0, 0).cross(n).normalize();
      v.copy(n).cross(u);
      let from = this.a, to = this.b, count = 4;
      for (let k = 0; k < 4; k++) {
        const x = (k === 0 || k === 3 ? -1 : 1) * 9, y = (k < 2 ? -1 : 1) * 9;
        from[k * 3] = n.x * d + u.x * x + v.x * y; from[k * 3 + 1] = n.y * d + u.y * x + v.y * y; from[k * 3 + 2] = n.z * d + u.z * x + v.z * y;
      }
      for (let j = 0; j < planes.length && count; j++) {
        if (j === i) continue;
        const m = planes[j].n, e = planes[j].d;
        let c = 0;
        for (let k = 0; k < count; k++) {
          const p = k * 3, q = ((k + 1) % count) * 3;
          const hp = from[p] * m.x + from[p + 1] * m.y + from[p + 2] * m.z - e, hq = from[q] * m.x + from[q + 1] * m.y + from[q + 2] * m.z - e;
          if (hp <= 0) { to[c * 3] = from[p]; to[c * 3 + 1] = from[p + 1]; to[c * 3 + 2] = from[p + 2]; c++; }
          if (hp <= 0 !== hq <= 0) {
            const t = hp / (hp - hq);
            for (let g = 0; g < 3; g++) to[c * 3 + g] = from[p + g] + (from[q + g] - from[p + g]) * t;
            c++;
          }
        }
        [from, to] = [to, from];
        count = c;
      }
      for (let k = 1; k + 1 < count && out + 9 <= this.pos.length; k++) for (const s of [0, k, k + 1]) {
        this.pos[out] = from[s * 3]; this.pos[out + 1] = from[s * 3 + 1]; this.pos[out + 2] = from[s * 3 + 2];
        this.nrm[out] = n.x; this.nrm[out + 1] = n.y; this.nrm[out + 2] = n.z;
        out += 3;
      }
    }
    this.geometry.setDrawRange(0, out / 3);
    this.geometry.attributes.position.needsUpdate = this.geometry.attributes.normal.needsUpdate = true;
  }
  /** Osobna, przycięta do potrzeb siatka: do kopii, które się nie zmieniają. */
  still(): THREE.BufferGeometry {
    const n = this.geometry.drawRange.count * 3, g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos.slice(0, n), 3));
    g.setAttribute('normal', new THREE.BufferAttribute(this.nrm.slice(0, n), 3));
    return g;
  }
}

/** Ściany kryształu z sieci rombowej: normalna do ściany (hkl) to (h/a, k/b, l/c). Oś a → X, oś b → Z, oś c → Y. */
export function forms(cell: [number, number, number], list: [number, number, number, number][], uneven = 0, seed = 1): Plane[] {
  const out: Plane[] = [];
  list.forEach(([h, k, l, d], i) => {
    for (const x of h ? [1, -1] : [1]) for (const y of k ? [1, -1] : [1]) for (const z of l ? [1, -1] : [1]) {
      out.push({ n: V((h * x) / cell[0], (l * z) / cell[2], (k * y) / cell[1]).normalize(), d: d * (1 + uneven * noise(seed + i * 3.7, x * 1.3 + y * 2.1, z * 1.7 + 0.5)) });
    }
  });
  return out;
}
/** Oliwin: a = 4,76, b = 10,2, c = 5,98 Å (układ rombowy, Pbnm). */
export const OLIVINE_CELL: [number, number, number] = [4.76, 10.2, 5.98];
export const OLIVINE: [number, number, number, number][] = [
  [0, 1, 0, 0.55], [1, 1, 0, 0.56], [1, 2, 0, 0.605], [0, 2, 1, 0.82], [1, 0, 1, 0.83], [0, 0, 1, 0.99], [1, 1, 1, 0.845],
];
