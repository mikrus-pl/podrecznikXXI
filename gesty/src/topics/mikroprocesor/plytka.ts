import * as THREE from 'three';
import { between, fading, mark, rng, V } from '../../playground/objects/shapes';
import { matter } from '../matter';
import { bend, copies, type Copy, dye, noise, weld } from '../mesh';
import { toward } from './lampki';
import { around4, block, PATTERN, type Rect } from './miary';

/**
 * Poziom 1 w milimetrach: płytka 35 × 25 mm, a na niej krzem 15,2 × 11,8 mm (ok. 180 mm², jak w ośmiordzeniowych układach
 * klasy 7 nm). Układ bloków jest uproszczony, ale proporcje rdzeni (ok. 4 mm² z pamięcią L2) i pamięci L3 są prawdziwe.
 */
export const DIE = { w: 15.2, d: 11.8, h: 0.75 };
/** Środek krzemu względem tranzystora, do którego schodzimy. */
const C = V(-1.5, 0, -4.95);
/** Wierzch widocznych pięter nad krzemem: 1,2 mikrometra. Grubsze piętra stoją tylko przy wykopie z poziomu 2. */
export const TOP = 0.0012;
const CORE = { w: 2.12, d: 1.9 };

type Kind = 0 | 1 | 2 | 3;
interface Patch extends Rect { kind: Kind; seed: number; light: number }

/** Bloki na krzemie, w milimetrach od środka krzemu. */
function plan(): { patches: Patch[]; cores: Rect[]; l3: Rect; gpu: Rect; edge: Rect } {
  const r = rng(77), patches: Patch[] = [];
  const put = (x0: number, z0: number, x1: number, z1: number, kind: Kind, light = 1, seed = r()) => patches.push({ x0, x1, z0, z1, kind, seed, light });
  /** Pamięć: równe pole takich samych prostokątów z wąskimi przerwami. */
  const memory = (x0: number, z0: number, x1: number, z1: number, nx: number, nz: number, seed = r(), gap = 0.022) => {
    const w = (x1 - x0) / nx, d = (z1 - z0) / nz;
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) put(x0 + i * w + gap / 2, z0 + j * d + gap / 2, x0 + (i + 1) * w - gap / 2, z0 + (j + 1) * d - gap / 2, 1, 0.92 + 0.16 * r(), seed);
  };
  /** Logika: nieregularny podział na nierówne pola, w części siedzą małe pamięci. */
  const logic = (x0: number, z0: number, x1: number, z1: number, depth: number, rand = r) => {
    const w = x1 - x0, d = z1 - z0;
    if (depth === 0 || Math.max(w, d) < 0.2) {
      if (rand() < 0.2 && Math.min(w, d) > 0.09) memory(x0, z0, x1, z1, Math.max(1, Math.round(w / 0.09)), Math.max(1, Math.round(d / 0.12)), rand(), 0.014);
      else put(x0 + 0.004, z0 + 0.004, x1 - 0.004, z1 - 0.004, 0, 0.7 + 0.55 * rand(), rand());
      return;
    }
    const k = 0.32 + 0.36 * rand();
    if (w > d) { logic(x0, z0, x0 + w * k, z1, depth - 1, rand); logic(x0 + w * k, z0, x1, z1, depth - 1, rand); }
    else { logic(x0, z0, x1, z0 + d * k, depth - 1, rand); logic(x0, z0 + d * k, x1, z1, depth - 1, rand); }
  };
  // Osiem rdzeni w dwóch rzędach, a między nimi wspólna pamięć podręczna L3. Rdzenie są takie same, dolny rząd to odbicie górnego.
  const cores: Rect[] = [], X0 = -1.75, Z0 = -0.65;
  const L3 = { x0: X0, x1: X0 + 4 * CORE.w + 0.18, z0: Z0 + CORE.d + 0.05, z1: Z0 + CORE.d + 2.05 };
  for (const row of [0, 1]) for (let i = 0; i < 4; i++) {
    const x = X0 + i * (CORE.w + 0.06), z = row ? L3.z1 + 0.05 : Z0;
    cores.push({ x0: x, x1: x + CORE.w, z0: z, z1: z + CORE.d });
    const from = patches.length, rand = rng(5);
    // Współrzędne wewnątrz rdzenia: pamięć L2 leży przy L3, a dalej logika i pamięci L1.
    memory(0.03, 0.03, 0.98, 0.52, 8, 4, 0.31); memory(1.14, 0.03, 2.09, 0.52, 8, 4, 0.31);
    logic(1.0, 0.03, 1.12, 0.52, 2, rand);
    logic(0.03, 0.55, 0.62, 1.87, 4, rand);
    memory(0.65, 0.56, 1.05, 0.84, 4, 2, 0.55); memory(1.52, 0.6, 2.08, 0.92, 5, 2, 0.55);
    logic(0.65, 0.87, 1.5, 1.87, 6, rand); logic(1.08, 0.55, 1.49, 0.84, 3, rand);
    logic(1.52, 0.95, 2.09, 1.87, 5, rand);
    for (const p of patches.slice(from)) {
      p.x0 += x; p.x1 += x;
      const a = p.z0, b = p.z1;
      p.z0 = row ? z + a : z + CORE.d - b; p.z1 = row ? z + b : z + CORE.d - a;
    }
  }
  for (let i = 0; i < 8; i++) {
    const w = (L3.x1 - L3.x0) / 8, x = L3.x0 + i * w;
    memory(x + 0.02, L3.z0 + 0.02, x + w - 0.05, L3.z0 + 0.88, 7, 6, 0.8); memory(x + 0.02, L3.z0 + 1.12, x + w - 0.05, L3.z1 - 0.02, 7, 6, 0.8);
    logic(x + 0.02, L3.z0 + 0.9, x + w - 0.05, L3.z0 + 1.1, 2);
  }
  // Układ graficzny: osiem jednakowych jednostek z własnymi pamięciami.
  const gpu = { x0: -7.0, x1: -1.95, z0: -4.55, z1: 3.1 };
  for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) {
    const x = gpu.x0 + i * 2.62, z = gpu.z0 + j * 1.92, rand = rng(31);
    memory(x, z, x + 2.36, z + 0.34, 12, 2, 0.12); memory(x, z + 1.5, x + 2.36, z + 1.84, 12, 2, 0.12);
    logic(x, z + 0.37, x + 1.15, z + 1.47, 4, rand); logic(x + 1.18, z + 0.37, x + 2.36, z + 1.47, 4, rand);
  }
  // Reszta: obraz, dźwięk, sterowanie.
  logic(-1.75, -4.55, 2.2, -0.7, 6); logic(2.3, -4.55, 6.95, -2.75, 6); memory(2.3, -2.7, 4.6, -0.7, 10, 6, 0.45); logic(4.7, -2.65, 6.95, -0.7, 5);
  logic(-7.0, 3.25, -1.95, 5.15, 6);
  // Kontrolery na brzegach: rzędy jednakowych komórek wejścia i wyjścia.
  const pads = (x0: number, z0: number, x1: number, z1: number, n: number, seed: number) => {
    for (let i = 0; i < n; i++) {
      if (x1 - x0 > z1 - z0) { const w = (x1 - x0) / n; put(x0 + i * w + 0.012, z0, x0 + (i + 1) * w - 0.012, z1, 2, i % 8 === 7 ? 0.6 : 1, seed); }
      else { const d = (z1 - z0) / n; put(x0, z0 + i * d + 0.012, x1, z0 + (i + 1) * d - 0.012, 2, i % 8 === 7 ? 0.6 : 1, seed); }
    }
  };
  pads(-7.35, -5.72, 7.35, -4.7, 72, 0.2); pads(-7.45, -4.5, -7.08, 5.1, 44, 0.65); pads(7.08, -4.5, 7.45, 5.1, 44, 0.65); pads(-7.35, 5.28, 7.35, 5.72, 60, 0.4);
  return { patches, cores, l3: L3, gpu, edge: { x0: -7.35, x1: 7.35, z0: -5.72, z1: -4.7 } };
}

/** Barwy z ugięcia światła na równych rzędach drutów: λ = d · (sin kąta padania + sin kąta patrzenia) / rząd. */
export const RAINBOW = /* glsl */ `
  vec3 spectrum(float l) { vec3 x = (l - vec3(608.0, 545.0, 452.0)) / vec3(52.0, 44.0, 38.0); return exp(-x * x); }
  vec3 grating(vec2 h, vec2 along, float d) {
    float u = abs(dot(h, along)) * d, off = dot(h, vec2(-along.y, along.x));
    vec3 c = spectrum(u) + spectrum(u * 0.5) + spectrum(u / 3.0) + 0.8 * spectrum(u * 0.25);
    // Nakładające się rzędy dają biel; zostaje to, co barwne.
    return max(vec3(0.0), c - 0.55 * min(c.r, min(c.g, c.b))) * exp(-off * off * 0.9);
  }
  /** Odstęp drutów d w nanometrach i ich kierunek. Każdy rodzaj bloku ma własny odstęp, więc i odcień. */
  vec3 rainbow(vec3 p, float d, float turn, float both) {
    vec3 v = normalize(uEye - p), sum = vec3(0.0);
    vec2 a = vec2(cos(turn), sin(turn)), b = vec2(-a.y, a.x);
    vec2 h1 = v.xz + uSun.xz, h2 = v.xz + uSun2.xz;
    sum += grating(h1, a, d) + 0.35 * grating(h2, a, d);
    if (both > 0.0) sum += both * 0.6 * grating(h1, b, d * 1.33);
    return sum;
  }`;

const SURFACE = /* glsl */ `
  ${PATTERN}
  ${RAINBOW}
  vec3 gBlock; float gInk;
  /** Nieregularna mozaika prostokątów o danej wielkości. */
  float mosaic(vec2 q, float size, float seed) {
    vec2 g = q / size; float row = floor(g.y);
    g.x = g.x * (0.55 + 0.9 * hash2(vec2(row, seed * 91.0))) + 17.0 * hash2(vec2(row, seed * 53.0 + 3.0));
    return hash2(vec2(floor(g.x), row + seed * 311.0)) * 2.0 - 1.0;
  }
  /** \`w\`: rozmiar piksela osobno wzdłuż X i Z, bo przy patrzeniu pod małym kątem bardzo się różnią. */
  float both(float size, vec2 w) { return seen(size, w.x) * seen(size, w.y); }
  float ink(vec3 p, vec3 c, vec2 w) {
    float s = 0.0;
    vec2 q = p.xz;
    if (c.g < 0.2) {
      // Logika: programy układające bramki dają plamy bez wyraźnego wzoru.
      s += 0.24 * fbm(vec3(q * 9.0, c.r * 40.0), 4, max(w.x, w.y) * 5.0);
      float a = both(0.045, w), b = both(0.011, w), d = both(0.0036, w), e = both(0.0011, w);
      if (a > 0.0) s += 0.2 * a * mosaic(q, 0.045, c.r);
      if (b > 0.0) s += 0.2 * b * mosaic(q.yx, 0.011, c.r + 0.3);
      if (d > 0.0) s += 0.18 * d * mosaic(q, 0.0036, c.r + 0.7);
      if (e > 0.0) s += 0.2 * e * mosaic(q.yx, 0.0011, c.r + 0.2);
      // Pionowe pasma drutów widać daleko, aż po horyzont.
      s += 0.5 * (stripes(q.x + 0.003 * hash2(vec2(floor(q.y / 0.05), c.r)), 0.0092, 0.72, w.x) - 0.72);
    } else if (c.g < 0.5) {
      // Pamięć: równe rzędy komórek, a co kilkadziesiąt rzędów wąska przerwa na wzmacniacze.
      s += 0.68 * (stripes(q.x, 0.0205, 0.84, w.x) - 0.84) + 0.6 * (stripes(q.y, 0.0137, 0.8, w.y) - 0.8);
      s += 0.3 * (stripes(q.x, 0.0043, 0.7, w.x) - 0.7) + 0.3 * (stripes(q.y, 0.0011, 0.7, w.y) - 0.7);
    } else {
      s += 0.5 * (stripes(q.y, 0.17, 0.72, w.y) - 0.72) + 0.3 * (stripes(q.x, 0.034, 0.7, w.x) - 0.7) + 0.2 * both(0.07, w) * mosaic(q, 0.07, c.r);
    }
    // Z bliska: pojedyncze ścieżki co 304 nm.
    if (w.x < 0.0002) s += 0.45 * (stripes(q.x, 0.000304, 0.6, w.x) - 0.6);
    return s;
  }`;

export interface Chip {
  group: THREE.Group; marks: Record<string, THREE.Object3D>; sky: Record<string, THREE.IUniform>; fronts: Rect[];
  /** Pokaz: pytanie biegnie po ścieżkach do kostki, a odpowiedź od niej, gdy kostka pracuje. */
  work: { play: (act: 'pytanie' | 'odpowiedz' | null) => void; tick: (t: number, dt: number) => void };
}

/** `hole`: prostokąt (mm od tranzystora), w którym zamiast rysunku powierzchni stoją prawdziwe warstwy z poziomu 2. */
export function chip(hole: Rect): Chip {
  const group = new THREE.Group(), r = rng(9);
  const sky = { uEye: { value: V(0, 1, 0) }, uSun: { value: V(0, 1, 0) }, uSun2: { value: V(0, 1, 0) } };
  const work = { uClock: { value: 0 }, uCall: { value: 0 }, uBusy: { value: 0 } };
  const { patches, cores, l3, gpu, edge } = plan();

  // --- krzem ---
  const slab = new THREE.Mesh(block(-DIE.w / 2, DIE.w / 2, -DIE.h, -0.0005, -DIE.d / 2, DIE.d / 2).translate(C.x, 0, C.z), matter({
    color: '#4b4f5a', roughness: 0.3, metalness: 0.75, uniforms: sky, head: `${PATTERN}${RAINBOW}`,
    tint: `vec3 tint(vec3 p, vec3 c, float px) {
      // Ślady piły na bokach płytki krzemu i wąski pas ochronny wokół układu.
      if (p.y < -0.001) return c * (0.75 + 0.25 * noise3(vec3(p.x * 3.0, p.y * 60.0, p.z * 3.0)) * seen(0.016, px));
      return c * 0.5;
    }`,
    shine: 'vec3 shine(vec3 p, vec3 c) { return p.y > -0.001 ? 0.05 * rainbow(p, 1400.0, 0.0, 1.0) : vec3(0.0); }',
  }));
  // Bloki leżą ponad mikrometr nad krzemem, więc przerwy między nimi są z bliska prawdziwymi rowami.
  const pos: number[] = [], col: number[] = [], idx: number[] = [];
  const quad = (q: Rect, c: [number, number, number]) => {
    const o = pos.length / 3;
    pos.push(q.x0, TOP, q.z0, q.x0, TOP, q.z1, q.x1, TOP, q.z1, q.x1, TOP, q.z0);
    for (let i = 0; i < 4; i++) col.push(...c);
    idx.push(o, o + 1, o + 2, o, o + 2, o + 3);
  };
  for (const p of patches) {
    const q = { x0: p.x0 + C.x, x1: p.x1 + C.x, z0: p.z0 + C.z, z1: p.z1 + C.z }, c: [number, number, number] = [p.seed, p.kind * 0.35 + 0.02, p.light];
    if (q.x0 < hole.x1 && q.x1 > hole.x0 && q.z0 < hole.z1 && q.z1 > hole.z0) {
      const h = { x0: Math.max(q.x0, hole.x0), x1: Math.min(q.x1, hole.x1), z0: Math.max(q.z0, hole.z0), z1: Math.min(q.z1, hole.z1) };
      for (const part of around4(q, h)) quad(part, c);
    } else quad(q, c);
  }
  const face = new THREE.BufferGeometry();
  face.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  face.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  face.setIndex(idx);
  face.computeVertexNormals();
  const top = new THREE.Mesh(face, matter({
    color: '#ffffff', vertexColors: true, roughness: 0.42, metalness: 0.85, wet: 0.35, uniforms: { ...sky, ...work }, head: SURFACE,
    tint: `vec3 tint(vec3 p, vec3 c, float px) {
      gBlock = c; gInk = ink(p, c, vec2(length(vec2(dFdx(p.x), dFdy(p.x))), length(vec2(dFdx(p.z), dFdy(p.z)))));
      vec3 base = c.g < 0.2 ? mix(vec3(0.2, 0.13, 0.095), vec3(0.11, 0.125, 0.16), fract(c.r * 5.3)) : c.g < 0.5 ? vec3(0.09, 0.1, 0.16) : vec3(0.3, 0.22, 0.12);
      return max(vec3(0.01), base * c.b * (1.0 + 1.25 * gInk));
    }`,
    shine: `vec3 shine(vec3 p, vec3 c) {
      float mem = step(0.2, gBlock.g);
      float d = gBlock.g < 0.2 ? 1500.0 + 160.0 * gBlock.r : gBlock.g < 0.5 ? 1750.0 + 900.0 * gBlock.r : 1250.0;
      vec3 still = rainbow(p, d, gBlock.g < 0.2 ? 0.35 : 0.0, mem) * mix(0.3, 0.42, mem) * max(0.1, 1.0 + 1.6 * gInk) * gBlock.b;
      if (uBusy <= 0.0) return still;
      // Praca układu: drobne pola zapalają się i gasną, każde w swoim rytmie.
      vec2 cell = floor(p.xz / 0.16); float r = hash2(cell), beat = fract(uClock * (0.5 + 0.7 * r) + hash2(cell + 7.0));
      return still * (1.0 - 0.45 * uBusy) + vec3(1.0, 0.5, 0.12) * uBusy * step(0.8, r) * exp(-beat * 5.0) * 1.7;
    }`,
  }));
  group.add(slab, top);

  // Klej wypełniający szczelinę pod krzemem: wystaje łagodnym wałkiem.
  const BASE = -DIE.h - 0.08;
  const glue = new THREE.Mesh(bend(new THREE.CylinderGeometry(1, 1, 1, 240, 10, true), (p) => {
    const a = Math.atan2(p.z, p.x), k = p.y + 0.5, out = 0.62 * (1 - k) ** 2.2 * (1 + 0.22 * noise(Math.cos(a) * 3, Math.sin(a) * 3, 2));
    const m = Math.max(Math.abs(Math.cos(a)) / (DIE.w / 2), Math.abs(Math.sin(a)) / (DIE.d / 2)), l = 1 / m;
    p.set(C.x + Math.cos(a) * l + Math.sign(Math.cos(a)) * out * Math.min(1, Math.abs(Math.cos(a)) * l / (DIE.w / 2)) ** 14, BASE + k * 0.5, C.z + Math.sin(a) * l + Math.sign(Math.sin(a)) * out * Math.min(1, Math.abs(Math.sin(a)) * l / (DIE.d / 2)) ** 14);
  }), matter({ color: '#15171b', roughness: 0.5, side: THREE.DoubleSide, wet: 0.12, env: 0.5, relief: 'float relief(vec3 p, float px) { return 0.004 * fbm(p * 4.0, 3, px * 4.0); }' }));
  group.add(glue);

  // --- laminat ---
  const W = 35, D = 25, T = 1.1, bev = 1.0;
  const shape = new THREE.Shape([[-W / 2 + bev, -D / 2], [W / 2 - bev, -D / 2], [W / 2, -D / 2 + bev], [W / 2, D / 2 - bev], [W / 2 - bev, D / 2], [-W / 2 + bev, D / 2], [-W / 2, D / 2 - bev], [-W / 2, -D / 2 + bev]].map(([x, y]) => new THREE.Vector2(x, y)));
  const board = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: T, bevelEnabled: false }).rotateX(Math.PI / 2).translate(C.x, BASE, C.z), matter({
    color: '#062218', roughness: 0.62, wet: 0.25, env: 0.4, uniforms: work, head: `${PATTERN}
      /** Ścieżka pod tym punktem: jak bardzo na niej leży, jak daleko od krzemu i który to numer. */
      vec3 gWay = vec3(0.0), gTrace = vec3(0.0);
      /** Odległość od wachlarza ścieżek: miedź pod zielonym lakierem, od krzemu ku brzegom. */
      vec2 trace(vec2 q, float px) {
        vec2 a = abs(q), h = vec2(7.6, 5.9);
        // W każdym z czterech klinów ścieżki biegną najpierw prosto, potem rozchodzą się ukośnie i znów prosto.
        float side = a.x - h.x > a.y - h.y ? 0.0 : 1.0;
        float along = side < 0.5 ? a.x - h.x : a.y - h.y, across = side < 0.5 ? q.y : q.x, half_ = side < 0.5 ? h.y : h.x;
        if (along < 0.2) return vec2(0.0);
        float wide = side < 0.5 ? 12.0 : 16.8, reach = side < 0.5 ? 9.4 : 6.2;
        float k = smoothstep(0.0, 1.0, clamp((along - 0.9) / (reach * 0.55), 0.0, 1.0));
        float u = across / mix(half_, wide, k);
        float n = side < 0.5 ? 58.0 : 78.0, id = floor(u * n), w = mix(half_, wide, k) / n;
        float on = step(0.16, hash2(vec2(id, side * 7.0 + step(0.0, side < 0.5 ? q.x : q.y) * 3.0)));
        // Każda ścieżka kończy się w innym miejscu krążkiem przelotki.
        float end = 0.35 * reach + 0.6 * reach * hash2(vec2(id + 9.0, side + 4.0 * step(0.0, side < 0.5 ? q.x : q.y)));
        float f = (abs(fract(u * n) - 0.5)) * w, soft = max(px, 0.004);
        float line = (1.0 - smoothstep(-soft, soft, f - 0.05)) * (1.0 - smoothstep(-soft, soft, along - end));
        float spot = length(vec2(f, along - end)), pad = 1.0 - smoothstep(-soft, soft, spot - 0.115);
        float hole = 1.0 - smoothstep(-soft, soft, spot - 0.045);
        gTrace = vec3(on * line, along, hash2(vec2(id, side + 3.0 * step(0.0, side < 0.5 ? q.x : q.y))));
        return vec2(on * max(line, pad), on * hole);
      }`,
    relief: `float relief(vec3 p, float px) {
      if (p.y < ${(BASE - 0.01).toFixed(3)}) return 0.004 * noise3(p * vec3(2.0, 40.0, 2.0));
      vec2 t = trace(p.xz - vec2(${C.x.toFixed(2)}, ${C.z.toFixed(2)}), px); return 0.018 * t.x - 0.02 * t.y + 0.003 * fbm(p * 14.0, 2, px * 14.0); }`,
    tint: `vec3 tint(vec3 p, vec3 c, float px) {
      // Z boku widać warstwy: włókno szklane i cienkie linie miedzi.
      if (p.y < ${(BASE - 0.01).toFixed(3)}) { float s = stripes(p.y - ${BASE.toFixed(3)}, 0.157, 0.2, px); return mix(vec3(0.42, 0.4, 0.27), vec3(0.75, 0.36, 0.16), s) * (0.8 + 0.2 * noise3(p * 9.0)); }
      vec2 t = trace(p.xz - vec2(${C.x.toFixed(2)}, ${C.z.toFixed(2)}), px);
      gWay = gTrace;
      vec3 under = mix(c, vec3(0.02, 0.062, 0.034), t.x);
      return mix(under * (0.92 + 0.12 * fbm(p * 3.0, 3, px * 3.0)), vec3(0.02, 0.05, 0.04), 0.7 * t.y);
    }`,
    // Sygnały w pokazie: krótkie błyski z gasnącym ogonem, każdy na swojej ścieżce.
    shine: `vec3 shine(vec3 p, vec3 c) {
      if (uCall == 0.0) return vec3(0.0);
      float f = fract(gWay.y / 14.0 * sign(uCall) + uClock * (0.26 + 0.14 * gWay.z) + gWay.z * 5.0);
      return vec3(1.0, 0.42, 0.06) * abs(uCall) * gWay.x * (0.012 + 4.0 * exp(-f * 11.0) * smoothstep(0.0, 0.02, f));
    }`,
  }));
  group.add(board);

  // --- drobne części na laminacie ---
  const put = (x: number, z: number) => V(C.x + x, BASE, C.z + z);
  const caps: Copy[] = [], small: Copy[] = [], turned = new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), Math.PI / 2);
  const rowOf = (x0: number, z0: number, dx: number, dz: number, n: number, turn: boolean, list: Copy[], size: number) => {
    for (let i = 0; i < n; i++) { if (r() < 0.06) continue; list.push({ at: put(x0 + i * dx, z0 + i * dz), turn: turn ? turned : undefined, size: size * (0.97 + 0.06 * r()) }); }
  };
  for (const s of [-1, 1]) {
    rowOf(-6.3, s * 7.9, 0.84, 0, 16, true, small, 0.62); rowOf(-6.3, s * 9.2, 1.26, 0, 11, true, caps, 0.95);
    rowOf(s * 9.6, -4.6, 0, 0.84, 12, false, small, 0.62); rowOf(s * 11.4, -4.5, 0, 1.3, 8, false, caps, 0.95);
    rowOf(s * 13.4, -3.2, 0, 1.6, 5, false, caps, 1.25);
  }
  const chipBody = (l: number, w: number, h: number) => {
    const body = dye(new THREE.BoxGeometry(l * 0.56, h * 0.94, w * 0.96).translate(0, h * 0.5, 0), '#a5744c');
    const ends = [-1, 1].map((s) => dye(bend(new THREE.BoxGeometry(l * 0.24, h, w, 3, 3, 3), (p) => {
      // Lutowane końce są zaokrąglone i rozlewają się przy podstawie.
      const f = Math.max(0, 1 - (p.y / h + 0.5) * 2.2);
      p.x = p.x * (1 + 0.5 * f * (p.x * s > 0 ? 1 : 0)) + s * l * 0.38; p.y += h / 2; p.z *= 1 - 0.05 * (p.y / h) ** 4;
    }), '#a3a7ae'));
    return weld([body, ...ends]);
  };
  const part = matter({ vertexColors: true, roughness: 0.38, metalness: 0.25, wet: 0.3, own: true, relief: 'float relief(vec3 p, float px) { return 0.006 * fbm(p * 12.0, 3, px * 12.0); }', tint: 'vec3 tint(vec3 p, vec3 c, float px) { return c * (0.93 + 0.2 * fbm(p * 6.0, 2, px * 6.0)); }' });
  const capacitors = copies(chipBody(1, 0.52, 0.5), part, [...caps, ...small]);
  group.add(capacitors);
  // Złocone punkty kontrolne i znacznik pierwszego rogu.
  const dots: Copy[] = [];
  for (const s of [-1, 1]) for (let i = 0; i < 9; i++) dots.push({ at: put(s * 15.7, -8 + i * 2).add(V(0, 0.004, 0)), size: 0.3 });
  for (let i = 0; i < 14; i++) for (const s of [-1, 1]) dots.push({ at: put(-9.75 + i * 1.5, s * 11.3).add(V(0, 0.004, 0)), size: 0.24 });
  const pads = copies(new THREE.CylinderGeometry(1, 1, 0.05, 28), matter({ color: '#e8b45a', roughness: 0.28, metalness: 1 }), dots);
  const corner = new THREE.Mesh(new THREE.ExtrudeGeometry(new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(1.5, 0), new THREE.Vector2(0, 1.5)]), { depth: 0.03, bevelEnabled: false }).rotateX(-Math.PI / 2).translate(C.x - W / 2 + 1.2, BASE, C.z + D / 2 - 1.2), matter({ color: '#e8b45a', roughness: 0.3, metalness: 1 }));
  // Kulki lutu pod spodem: tędy układ łączy się z płytą komputera.
  const balls: Copy[] = [];
  for (let i = 0; i < 42; i++) for (let j = 0; j < 30; j++) if (i < 2 || j < 2 || i > 39 || j > 27) balls.push({ at: V(C.x - 16.6 + i * 0.81, BASE - T - 0.17, C.z - 11.7 + j * 0.807), size: 0.25 });
  const solder = copies(new THREE.SphereGeometry(1, 14, 10), matter({ color: '#c6c9cf', roughness: 0.3, metalness: 0.9 }), balls);
  group.add(pads, corner, solder);
  for (const o of [slab, glue, board, capacitors, pads, corner, solder]) { o.receiveShadow = true; o.castShadow = true; }
  top.receiveShadow = true;
  for (const o of [board, capacitors, pads, corner, solder, glue]) fading(o, between(0, 1.75));

  let call = 0, busy = 0;
  const at = (x: number, z: number, y = TOP) => mark(group, V(C.x + x, y, C.z + z));
  const mid = (q: Rect) => at((q.x0 + q.x1) / 2, (q.z0 + q.z1) / 2);
  return {
    group, sky, fronts: cores.map((c) => ({ x0: c.x0 + C.x, x1: c.x1 + C.x, z0: c.z0 + C.z, z1: c.z1 + C.z })),
    work: {
      play(act) { call = act ? (act === 'pytanie' ? 1 : -1) : 0; busy = act === 'odpowiedz' ? 1 : 0; if (call) work.uCall.value = call * 0.01; },
      tick(t, dt) {
        work.uClock.value = t;
        work.uCall.value = toward(work.uCall.value, call, dt);
        work.uBusy.value = toward(work.uBusy.value, busy, dt);
      },
    },
    marks: {
      center: mark(group, V(C.x, -0.7, C.z)), core: mid(cores[5]), other: mid(cores[2]), l3: mid({ ...l3, x0: l3.x1 - 1.6 }), gpu: mid(gpu), edge: mid({ ...edge, x0: 3 }),
      caps: mark(group, put(-9.6, 1.2).add(V(0, 0.3, 0))), board: mark(group, put(-14.8, 8.5)), l2: at(cores[5].x0 + 1.6, cores[5].z0 + 0.3),
    },
  };
}
