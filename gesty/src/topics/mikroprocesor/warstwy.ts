import * as THREE from 'three';
import { mark, rng, V } from '../../playground/objects/shapes';
import { matter } from '../matter';
import { copies, type Copy, weld } from '../mesh';
import { around4, bar, block, minus, PATTERN, type Rect, rod } from './miary';

/**
 * Poziom 2 w mikrometrach: wykop w warstwach połączeń nad jednym miejscem rdzenia. Grubości i odstępy są prawdziwe
 * (dół: 40 nm, środek: 76 nm, góra: 720 nm), a warstwy odsłonięto schodkowo; z lewej strony cięcie jest prawie pionowe.
 */
interface Layer { axis: 'x' | 'z'; pitch: number; w: number; y: number; h: number; open: Rect }
const O = (l: number, r: number, b: number, f: number): Rect => ({ x0: -l, x1: r, z0: -b, z1: f });

/** Warstwy M0…M13: kierunek drutów na przemian, coraz grubsze ku górze. */
const LAYERS: Layer[] = [
  { axis: 'x', pitch: 0.04, w: 0.02, y: 0.108, h: 0.035, open: O(0.62, 0.72, 0.62, 0.55) },
  { axis: 'z', pitch: 0.057, w: 0.028, y: 0.165, h: 0.04, open: O(2.3, 1.3, 1.05, 4.6) },
  { axis: 'x', pitch: 0.04, w: 0.02, y: 0.245, h: 0.04, open: O(2.4, 1.75, 1.45, 4.9) },
  { axis: 'z', pitch: 0.04, w: 0.02, y: 0.325, h: 0.04, open: O(2.5, 2.2, 1.85, 5.2) },
  { axis: 'x', pitch: 0.04, w: 0.02, y: 0.405, h: 0.04, open: O(2.6, 2.7, 2.3, 5.5) },
  { axis: 'z', pitch: 0.076, w: 0.038, y: 0.52, h: 0.075, open: O(2.75, 3.25, 2.8, 5.9) },
  { axis: 'x', pitch: 0.076, w: 0.038, y: 0.67, h: 0.075, open: O(2.85, 3.8, 3.35, 6.3) },
  { axis: 'z', pitch: 0.076, w: 0.038, y: 0.82, h: 0.075, open: O(3.0, 4.35, 3.9, 6.7) },
  { axis: 'x', pitch: 0.076, w: 0.038, y: 0.97, h: 0.075, open: O(3.1, 4.9, 4.5, 7.1) },
  { axis: 'z', pitch: 0.076, w: 0.038, y: 1.12, h: 0.075, open: O(3.25, 5.5, 5.1, 7.5) },
  { axis: 'x', pitch: 0.13, w: 0.065, y: 1.33, h: 0.13, open: O(3.4, 6.2, 5.8, 99) },
  { axis: 'z', pitch: 0.13, w: 0.065, y: 1.6, h: 0.13, open: O(3.6, 7.0, 6.6, 99) },
  { axis: 'x', pitch: 0.72, w: 0.36, y: 2.3, h: 0.8, open: O(3.95, 8.3, 8.1, 99) },
  { axis: 'z', pitch: 0.72, w: 0.36, y: 3.7, h: 0.8, open: O(4.4, 10.4, 10.2, 99) },
];
/** Dokąd sięgają prawdziwe druty; dalej jest rysunek powierzchni z poziomu 1. */
export const REACH: Rect = O(15.5, 21, 18.5, 13);
const grow = (r: Rect, m: number): Rect => ({ x0: r.x0 - m, x1: r.x1 + m, z0: r.z0 - m, z1: r.z1 + m });
const clip = (a: Rect, b: Rect): Rect => ({ x0: Math.max(a.x0, b.x0), x1: Math.min(a.x1, b.x1), z0: Math.max(a.z0, b.z0), z1: Math.min(a.z1, b.z1) });

export const COPPER = '#dc8652';
/** Ziarna miedzi: każde odbija światło trochę inaczej. */
export const GRAINS = /* glsl */ `
  vec3 metal(vec3 p, vec3 c, float size, float px) {
    float k = seen(size, px);
    if (k <= 0.0) return c;
    // Kratka wygięta szumem daje nieregularne plamy dużo taniej niż prawdziwe komórki Woronoja.
    vec3 q = p / size;
    float a = noise3(q * 1.3), b = noise3(q.zxy * 1.3 + 9.0);
    return c * (1.0 + k * 0.17 * (hash3(floor(q + 0.7 * vec3(a, b, a - b))) - 0.5));
  }`;

/** Kolor kopii niesie: r = droga wzdłuż ścieżki, g = opóźnienie, b = 1 (biegnie impuls). */
export interface City { group: THREE.Group; marks: Record<string, THREE.Object3D>; tick: (t: number, level: number) => void; /** Pokaz: jak bardzo przygasić druty, 0–1. */ mood: { hush: number } }

export function city(): City {
  const group = new THREE.Group(), r = rng(41);
  const time = { value: 0 }, calm = { value: 1 }, eye = { uT: time, uCalm: calm }, mood = { hush: 0 };

  // --- izolacja: każda warstwa drutów stoi zatopiona do jednej trzeciej w szklistej tlenkowej płycie ---
  const plates: THREE.BufferGeometry[] = [];
  LAYERS.forEach((l, i) => {
    if (i === 0) return;
    const from = i === 1 ? 0.143 : LAYERS[i - 1].y + LAYERS[i - 1].h * 0.35, to = l.y + l.h * 0.35;
    const outer = i >= 12 ? REACH : clip(REACH, grow(LAYERS[Math.min(13, i + 1)].open, i > 9 ? 3 : 1.6));
    for (const q of around4(outer, clip(l.open, outer))) plates.push(block(q.x0, q.x1, from, to, q.z0, q.z1));
  });
  const glass = new THREE.Mesh(weld(plates), matter({
    color: '#1d2536', roughness: 0.45, metalness: 0.0, wet: 0.15, head: PATTERN,
    tint: `vec3 tint(vec3 p, vec3 c, float px) {
      // Na ścianach wykopu widać warstwy izolacji i cienkie przekładki między nimi.
      float s = p.y < 0.5 ? stripes(p.y - 0.01, 0.08, 0.16, px) : p.y < 1.25 ? stripes(p.y - 0.06, 0.15, 0.1, px) : stripes(p.y - 0.2, 0.7, 0.05, px);
      return mix(c * (0.7 + 0.12 * p.y), vec3(0.2, 0.33, 0.42), 0.75 * s) * (1.0 + 0.15 * fbm(p * 3.0, 3, px * 3.0));
    }`,
  }));
  group.add(glass);

  // --- druty ---
  const shape = bar(0.16, 0.07), low: Copy[] = [], middle: Copy[] = [], high: Copy[] = [], vias: Copy[] = [], bigVias: Copy[] = [];
  LAYERS.forEach((l, i) => {
    if (i === 0) return;
    const big = i >= 12, list = big ? high : i >= 5 ? middle : low, next = LAYERS[i + 1];
    const outer = big ? REACH : clip(REACH, grow(next.open, i > 9 ? 0.9 : 0.35));
    const a0 = l.axis === 'x' ? outer.z0 : outer.x0, a1 = l.axis === 'x' ? outer.z1 : outer.x1;
    const h0 = l.axis === 'x' ? l.open.z0 : l.open.x0, h1 = l.axis === 'x' ? l.open.z1 : l.open.x1;
    const s0 = l.axis === 'x' ? outer.x0 : outer.z0, s1 = l.axis === 'x' ? outer.x1 : outer.z1;
    const g0 = l.axis === 'x' ? l.open.x0 : l.open.z0, g1 = l.axis === 'x' ? l.open.x1 : l.open.z1;
    for (let n = Math.ceil(a0 / l.pitch); n * l.pitch < a1; n++) {
      const at = n * l.pitch, spans = at > h0 && at < h1 ? minus(s0, s1, g0, g1) : [[s0, s1] as [number, number]];
      // Co dziesiąta ścieżka to szeroka szyna zasilania bez przerw.
      const power = big || n % 10 === 0;
      for (const [p, q] of spans) {
        let x = p;
        while (x < q - 1e-6) {
          const longest = l.pitch * (big ? 60 : 26);
          let e = power && !big ? q : Math.min(q, x + longest * (0.12 + r() ** 2));
          if (q - e < l.pitch * 1.5) e = q;
          const skip = !power && r() < 0.22 || (big && r() < 0.05 && x > p && e < q);
          if (!skip) {
            list.push(rod(l.axis, x, e, at, l.y, l.w * (power && !big ? 1.35 : 1), l.h));
            const under = l.y - LAYERS[i - 1].y - LAYERS[i - 1].h;
            // Przelotka schodzi z końca odcinka do warstwy poniżej.
            if (e < q - 1e-6 && !power) vias.push({ at: V(l.axis === 'x' ? e - l.w : at, l.y - under, l.axis === 'x' ? at : e - l.w), size: V(l.w * 0.9, under * 1.05, l.w * 0.9) });
          }
          x = e + l.pitch * (big ? 0.6 : 0.9);
        }
        if (big) for (let k = 0; k < (q - p) / 2.9; k++) {
          const s = Math.round((p + (k + r()) * 2.9) / 0.72) * 0.72, under = i === 13 ? 0.6 : 0.57;
          if (s > p + 0.3 && s < q - 0.3) bigVias.push({ at: V(l.axis === 'x' ? s : at, l.y - under, l.axis === 'x' ? at : s), size: V(0.26, under * 1.02, 0.26) });
        }
      }
    }
  });
  const paint = (size: number, bump: number, dark: number) => matter({
    color: COPPER, metalness: 1, roughness: 0.3, head: PATTERN + GRAINS,
    tint: `vec3 tint(vec3 p, vec3 c, float px) { return metal(p, c, ${size.toFixed(3)}, px) * ${dark.toFixed(2)}; }`,
    relief: `float relief(vec3 p, float px) { return ${bump.toFixed(4)} * fbm(p * ${(1.6 / size).toFixed(2)}, 2, px * ${(1.6 / size).toFixed(2)}); }`,
  });
  const wires = [copies(shape, paint(0.03, 0.0012, 0.9), low), copies(shape, paint(0.06, 0.003, 0.95), middle), copies(shape, paint(0.7, 0.01, 1), high)];
  const pin = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
  const plugs = [copies(pin, paint(0.05, 0.002, 0.8), vias), copies(pin, paint(0.3, 0.012, 0.85), bigVias)];
  group.add(...wires, ...plugs);

  // --- impulsy: kilka dróg od szyny na górze przez kolejne piętra do tranzystorów ---
  const steps: Copy[] = [];
  const LONG = 24;
  const route = (delay: number, points: [number, number, number][]) => {
    let s = 0;
    for (let i = 1; i < points.length; i++) {
      const [x, y, z] = points[i - 1], [X, Y, Z] = points[i], l = Math.abs(X - x) + Math.abs(Y - y) + Math.abs(Z - z);
      const n = Math.max(1, Math.ceil(l / 0.12));
      const thick = y !== Y ? 0.6 : 1, near = LAYERS.reduce((b, q) => (Math.abs(q.y - Y) < Math.abs(b.y - Y) ? q : b));
      for (let k = 0; k < n; k++) {
        const a = k / n, b = (k + 1) / n, c = new THREE.Color((s + l * (a + b) / 2) / LONG, delay, 1);
        const p = V(x + (X - x) * a, y + (Y - y) * a, z + (Z - z) * a), q = V(x + (X - x) * b, y + (Y - y) * b, z + (Z - z) * b);
        const w = near.w * 1.08 * thick;
        if (x !== X) steps.push(rod('x', Math.min(p.x, q.x), Math.max(p.x, q.x), z, y, w, near.h * 1.03, c));
        else if (z !== Z) steps.push(rod('z', Math.min(p.z, q.z), Math.max(p.z, q.z), x, y, w, near.h * 1.03, c));
        else steps.push({ at: V(x, Math.min(p.y, q.y), z), size: V(w, Math.abs(q.y - p.y) + 1e-4, w), color: c });
      }
      s += l;
    }
  };
  const Y = (i: number) => LAYERS[i].y, on = (i: number, v: number) => Math.round(v / LAYERS[i].pitch) * LAYERS[i].pitch;
  // Każda droga biegnie środkiem odsłoniętych tarasów i schodzi z tarasu na taras.
  const down = (delay: number, side: 1 | -1, across: number, floor: number) => {
    // Drogi z tyłu wykopu: naprzemiennie wzdłuż Z i X, coraz niżej i bliżej środka.
    const pts: [number, number, number][] = [];
    let x = on(13, across), z = -18.4;
    pts.push([x, Y(13), z]);
    z = on(12, -10.8); pts.push([x, Y(13), z], [x, Y(12), z]);
    x = on(11, across * 0.62); pts.push([x, Y(12), z]);
    // Pod M12 nic nie widać, więc droga wychodzi dopiero na tarasie M11.
    pts.push([x, Y(11), z]);
    z = on(10, -6.2); pts.push([x, Y(11), z], [x, Y(10), z]);
    x = on(9, across * 0.45 + side * 0.4); pts.push([x, Y(10), z], [x, Y(9), z]);
    z = on(8, -4.8); pts.push([x, Y(9), z], [x, Y(8), z]);
    x = on(7, x - side * 0.8); pts.push([x, Y(8), z], [x, Y(7), z]);
    z = on(6, -3.55); pts.push([x, Y(7), z], [x, Y(6), z]);
    x = on(5, x - side * 0.5); pts.push([x, Y(6), z], [x, Y(5), z]);
    z = on(4, -2.5); pts.push([x, Y(5), z], [x, Y(4), z]);
    x = on(3, floor + side * 0.3); pts.push([x, Y(4), z], [x, Y(3), z]);
    z = on(2, -1.62); pts.push([x, Y(3), z], [x, Y(2), z]);
    x = on(1, floor); pts.push([x, Y(2), z], [x, Y(1), z]);
    z = on(0, -0.84); pts.push([x, Y(1), z], [x, Y(0), z]);
    pts.push([on(1, floor * 0.6), Y(0), z]);
    route(delay, pts);
  };
  down(0, 1, 4.2, 0.5); down(0.02, -1, -2.2, -0.7); down(0.05, 1, 7.8, 0.9);
  // Drogi z prawej: zaczynają się na szerokiej ścieżce M12.
  const right = (delay: number, z0: number, z1: number) => {
    const pts: [number, number, number][] = [[20.9, Y(12), on(12, z0)]];
    let x = on(11, 8.5), z = on(12, z0);
    pts.push([x, Y(12), z], [x, Y(11), z]); z = on(10, z1 + 0.9); pts.push([x, Y(11), z], [x, Y(10), z]);
    x = on(9, 5.85); pts.push([x, Y(10), z], [x, Y(9), z]); z = on(8, z1 + 0.2); pts.push([x, Y(9), z], [x, Y(8), z]);
    x = on(7, 4.6); pts.push([x, Y(8), z], [x, Y(7), z]); z = on(6, z1); pts.push([x, Y(7), z], [x, Y(6), z]);
    x = on(5, 3.5); pts.push([x, Y(6), z], [x, Y(5), z]); z = on(4, z1 - 0.4); pts.push([x, Y(5), z], [x, Y(4), z]);
    x = on(3, 2.45); pts.push([x, Y(4), z], [x, Y(3), z]); z = on(2, z1 - 0.6); pts.push([x, Y(3), z], [x, Y(2), z]);
    x = on(1, 1.5); pts.push([x, Y(2), z], [x, Y(1), z]); z = on(0, z1 - 0.75); pts.push([x, Y(1), z], [x, Y(0), z], [0.9, Y(0), z]);
    route(delay, pts);
  };
  right(0.01, 1.5, 1.4); right(0.04, -3.6, 0.2);
  const pulses = copies(shape, matter({
    color: '#ffffff', metalness: 1, roughness: 0.3, uniforms: eye, head: `${PATTERN}${GRAINS} vec3 gWay;`,
    tint: 'vec3 tint(vec3 p, vec3 c, float px) { gWay = c; return metal(p, vec3(0.745, 0.296, 0.138), 0.06, px); }',
    shine: `vec3 shine(vec3 p, vec3 c) {
      // Raz na takt zegara wszystkie drogi dostają nowy impuls; za czołem napięcie powoli opada.
      float s = gWay.r * ${LONG.toFixed(1)} , beat = 2.4, glow = 0.0;
      for (int i = 0; i < 4; i++) {
        float head = (fract(uT / (beat * 4.0) + float(i) * 0.25) * beat * 4.0 - gWay.g * 10.0) * 3.6;
        float back = head - s;
        if (back > 0.0) glow += exp(-back * 0.75) * smoothstep(0.0, 0.12, back);
      }
      return vec3(1.0, 0.5, 0.1) * (0.05 + 2.3 * min(glow, 1.2)) * uCalm;
    }`,
  }), steps);
  pulses.userData.untouchable = true;
  group.add(pulses);

  for (const o of [glass, ...wires, ...plugs]) { o.receiveShadow = true; o.castShadow = true; }
  const quiet = [glass, ...wires, ...plugs, pulses].map((o) => { const m = o.material as THREE.MeshStandardMaterial; return { m, c: m.color.clone() }; });
  let hushed = 0;

  return {
    group, mood,
    marks: {
      view: mark(group, V(0.9, 1.0, -0.6)), top: mark(group, V(5.76, 4.5, -10.8)), step: mark(group, V(3.9, 0.9, -1.2)),
      floor: mark(group, V(0.0, 0.08, 0.0)), pulse: mark(group, V(on(11, 4.2 * 0.62), 1.73, -7.4)),
    },
    tick(t, level) {
      time.value = t;
      if (hushed !== mood.hush) {
        hushed = mood.hush;
        calm.value = 1 - 0.7 * hushed;
        for (const { m, c } of quiet) m.color.copy(c).multiplyScalar(1 - 0.74 * hushed);
      }
      // Na poziomie 3 wykop jest poza zasięgiem cieni.
      const near = level < 2.9;
      if (glass.castShadow !== near) for (const o of [glass, ...wires, ...plugs]) o.castShadow = near;
    },
  };
}
