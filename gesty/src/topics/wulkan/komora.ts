import * as THREE from 'three';
import { fading, rng, V } from '../../playground/objects/shapes';
import { matter, type MatterOptions } from '../matter';
import { bend, copies, type Copy, noise } from '../mesh';
import { gasBalls } from './piana';
import { CH, chamber, type Dials, f, forms, G, HALF, HEAT, inWedge, noiseTexture, OLIVINE, OLIVINE_CELL, Polyhedron, SHAPES, TEXNOISE, way } from './wspolne';

/**
 * Komora magmowa: soczewka stopu w kaszy z kryształów. Magma jest narysowana jako przejrzysta: każda powierzchnia
 * w środku sama liczy, ile żaru dodaje stop leżący między nią a przecięciem.
 */
const FEED = way(HALF).multiplyScalar(0.14).setY(-0.69);
export const TARGET = V(0.012, -0.592, -0.03);

const MELT = /* glsl */ `
  ${SHAPES}
  /** Temperatura: przy ścianach chłodniej, w strudze świeżej magmy najgoręcej. */
  float warmth(vec3 p, float n) {
    float in_ = max(0.0, -chamber(p));
    float up = clamp((p.y - ${f(FEED.y)}) / 0.2, 0.0, 1.0);
    vec3 axis = ${G(FEED)} + vec3(-0.075, 0.2, -0.12) * up;
    float w = 0.014 + 0.036 * up, d = length(p - axis) / w;
    float jet = exp(-d * d * 0.8) + 0.5 * exp(-pow(max(0.0, (-0.505 - p.y) / 0.022), 2.0)) * exp(-length(p.xz) * 5.0);
    return min(1175.0, 985.0 - 130.0 * exp(-in_ / 0.016) + 165.0 * min(jet, 1.0) * (0.85 + 0.4 * n) + 185.0 * n);
  }
  /** Prądy: przy osi w górę, pod stropem na boki, przy ścianach w dół. */
  vec3 current(vec3 p) {
    vec3 q = (p - ${G(CH.c)}) / ${G(CH.s)};
    float r = length(q.xz) + 1e-4, turn = cos(min(r, 1.0) * 3.14159);
    return vec3(q.x / r * q.y * 1.5, turn * 0.8, q.z / r * q.y * 1.5);
  }
  float swirl(vec3 p) {
    vec3 u = current(p);
    // Smugi ciągną się wzdłuż prądu: szum jest ściśnięty w poprzek i rozciągnięty wzdłuż niego.
    vec3 along = u / max(length(u), 0.2);
    vec3 at = p - along * dot(p - ${G(CH.c)}, along) * 0.45;
    float sum = 0.0;
    for (int i = 0; i < 2; i++) {
      float ph = fract(uT / 14.0 + 0.5 * float(i)), k = 1.0 - abs(ph * 2.0 - 1.0);
      vec3 q = (at - u * (ph - 0.5) * 0.075) * vec3(25.0, 36.0, 25.0) + float(i) * 11.0;
      vec2 g = textureLod(uN, q * 0.125, 0.0).rg;
      sum += k * (1.35 * g.r + 0.95 * g.g - 1.02);
    }
    return sum;
  }
  /** Dokłada żar stopu na drodze od punktu do przecięcia (albo do oka, jeśli jest w środku). */
  vec3 through(vec3 p, vec3 c, int steps) {
    vec3 v = uEye - p;
    float far = length(v);
    v /= max(far, 1e-9);
    float a = -dot(p, NA), b = -dot(p, NB), va = dot(v, NA), vb = dot(v, NB);
    float ta = a <= 0.0 ? 0.0 : va > 1e-5 ? a / va : 1e3, tb = b <= 0.0 ? 0.0 : vb > 1e-5 ? b / vb : 1e3;
    float l = min(far, max(ta, tb)), stepLen = l / float(steps);
    float clear = 1.0;
    vec3 sum = vec3(0.0);
    // Od oka w głąb.
    for (int i = 0; i < steps; i++) {
      vec3 q = p + v * (l - (float(i) + 0.5) * stepLen);
      float n = swirl(q), a = 1.0 - exp(-stepLen * (6.5 + 9.0 * max(0.0, n)) * uThick);
      sum += clear * a * heat(warmth(q, n));
      clear *= 1.0 - a;
    }
    return c * clear + sum;
  }`;

/** Co pokaz zmienia w komorze, 0–1: bez pływających kryształów, krople płynące w górę, bąbelki gazu i jak bardzo osłabł ucisk na nie. */
export interface ChamberShow { plain: number; drops: number; gas: number; loose: number }
export interface Chamber { group: THREE.Group; tick: (t: number, level: number) => void; show: ChamberShow; marks: Record<'mush' | 'floor' | 'melt' | 'block' | 'gas' | 'feed', THREE.Vector3> }

export const olivineShape = (uneven = 0.08, seed = 2) => new Polyhedron(forms(OLIVINE_CELL, OLIVINE, uneven, seed)).still();
/** Augit: krótki słup o prawie kwadratowym przekroju ze ściętymi narożami. */
export const augiteShape = () => new Polyhedron(forms([9.75, 8.9, 5.27], [[1, 0, 0, 0.42], [0, 1, 0, 0.46], [1, 1, 0, 0.47], [1, 1, 1, 0.78]], 0.08, 5)).still();
/** Plagioklaz: płaska listewka. */
export const plagioclaseShape = () => new Polyhedron(forms([8.17, 12.87, 7.1], [[0, 1, 0, 0.13], [1, 0, 0, 0.46], [0, 0, 1, 0.98], [1, 0, 1, 0.86], [1, 1, 0, 0.44]], 0.12, 9)).still();

export function chamberRoom(time: THREE.IUniform<number>, eye: THREE.IUniform<THREE.Vector3>, dials: Dials): Chamber {
  const group = new THREE.Group(), r = rng(911);
  const uniforms = { uT: time, uN: { value: noiseTexture() }, uEye: eye, uThick: { value: 1 }, uWide: dials.uWide };
  const head = `${TEXNOISE}${HEAT}${MELT}`;
  /** Materiał rzeczy zanurzonych w stopie: ciepłe światło ze wszystkich stron, a na wierzchu żar po drodze. */
  const soaked = (o: MatterOptions, warm = 1, steps = 3) => {
    const m = matter({ env: 0.35, ...o, uniforms: { ...uniforms, ...o.uniforms }, head: `${head}${o.head ?? ''}`, shine: o.shine ?? `vec3 shine(vec3 p, vec3 c) { return c * vec3(1.15, 0.5, 0.2) * ${f(warm)}; }` });
    const before = m.onBeforeCompile;
    m.onBeforeCompile = (s, renderer) => {
      before(s, renderer);
      // Żar dochodzi po policzeniu oświetlenia, bo przesłania to, co głębiej.
      s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `outgoingLight = through(vAt, outgoingLight, ${steps});\n#include <opaque_fragment>`);
    };
    const key = m.customProgramCacheKey();
    m.customProgramCacheKey = () => `${key}|${steps}`;
    return m;
  };
  const OUT = `float keep(vec3 p) { return min(max(-dot(p, NA), -dot(p, NB)), uWide > 0.0 && p.y > ${f(CH.c.y)} ? length(p.xz) - pipe(p.y, uWide) : 1.0); }`;

  // --- ściana komory od środka ---
  const d = V(0, 0, 0);
  const edge = (dir: THREE.Vector3, out: THREE.Vector3, level = 0) => {
    let lo = 0.02, hi = 0.8;
    for (let k = 0; k < 20; k++) { const m = (lo + hi) / 2; if (chamber(CH.c.x + dir.x * m, CH.c.y + dir.y * m, CH.c.z + dir.z * m) < level) lo = m; else hi = m; }
    return out.copy(dir).multiplyScalar(lo).add(CH.c);
  };
  const bowl = new THREE.Mesh(bend(new THREE.SphereGeometry(1, 200, 110), (p) => { d.copy(p).multiply(CH.s).normalize(); edge(d, p); p.addScaledVector(d, 0.004 * noise(p.x * 60, p.y * 60, p.z * 60)); }), soaked({
    side: THREE.BackSide, roughness: 0.8, keep: OUT,
    tint: /* glsl */ `vec3 tint(vec3 p, vec3 c, float px) {
      vec3 k = cells(p * 125.0);
      float gap = smoothstep(0.18, 0.02, k.y - k.x);
      vec3 grain = k.z < 0.40 ? vec3(0.22, 0.235, 0.075) : k.z < 0.65 ? vec3(0.075, 0.07, 0.06) : vec3(0.46, 0.40, 0.34);
      gGap = gap;
      return grain * (0.7 + 0.55 * tn(p * 240.0)) * (1.0 - 0.75 * gap);
    }`,
    head: 'float gGap;',
    relief: 'float relief(vec3 p, float px) { return 0.003 * tfbm(p * 60.0, 3); }',
    shine: 'vec3 shine(vec3 p, vec3 c) { return c * vec3(1.0, 0.42, 0.16) + heat(960.0 + 120.0 * tn(p * 30.0)) * gGap * 0.7; }',
  }, 1, 8));
  bowl.name = 'ściana komory';
  group.add(bowl);
  // Ta sama ściana z zewnątrz: widać ją, gdy po obróceniu patrzymy na komorę przez skałę.
  const crust = new THREE.Mesh(bowl.geometry, matter({
    roughness: 0.85, env: 0.3, uniforms, keep: OUT, head: `${head}float gGap;`,
    tint: /* glsl */ `vec3 tint(vec3 p, vec3 c, float px) {
      vec3 k = cells(p * 120.0);
      gGap = smoothstep(0.12, 0.01, k.y - k.x);
      vec3 grain = k.z < 0.34 ? vec3(0.13, 0.145, 0.04) : k.z < 0.62 ? vec3(0.045, 0.042, 0.038) : vec3(0.20, 0.185, 0.165);
      return grain * (0.85 + 0.9 * rough(p * 200.0, 3)) * (1.0 - 0.7 * gGap);
    }`,
    relief: 'float relief(vec3 p, float px) { return 0.004 * tfbm(p * 50.0, 4); }',
    shine: 'vec3 shine(vec3 p, vec3 c) { return c * vec3(0.5, 0.14, 0.04) + heat(900.0 + 160.0 * tn(p * 14.0)) * gGap * 0.8; }',
  }));
  crust.name = 'komora z zewnątrz';
  group.add(crust);

  // --- kasza z kryształów na ścianach, w przecięciu i na dnie ---
  const kinds = [
    { g: olivineShape(), c: ['#6f7a26', '#858c33', '#57651f'], list: [] as Copy[] },
    { g: augiteShape(), c: ['#2c2a22', '#3a3427', '#262a24'], list: [] as Copy[] },
    { g: plagioclaseShape(), c: ['#a2968a', '#8f8274', '#b3a797'], list: [] as Copy[] },
  ];
  const spin = () => new THREE.Quaternion(r() - 0.5, r() - 0.5, r() - 0.5, r() - 0.5).normalize();
  const put = (p: THREE.Vector3, size: number, olivine: number, flat = false) => {
    const k = r() < olivine ? 0 : r() < 0.5 ? 1 : 2, kind = kinds[k];
    const turn = spin();
    // Listewki opadłe na dno leżą płasko.
    if (flat && k === 2) turn.setFromEuler(new THREE.Euler(Math.PI / 2 + (r() - 0.5) * 0.5, (r() - 0.5) * 0.5, r() * 6.28));
    kind.list.push({ at: p.clone(), size: size * (k === 2 ? 1.35 : 1), turn, color: new THREE.Color(kind.c[Math.floor(r() * 3)]).multiplyScalar(0.75 + r() * 0.5) });
  };
  const p = V(0, 0, 0);
  for (let i = 0; i < 3000; i++) {
    const y = r() * 2 - 1, a = r() * Math.PI * 2, q = Math.sqrt(1 - y * y);
    d.set(Math.cos(a) * q, y, Math.sin(a) * q).multiply(CH.s).normalize();
    edge(d, p, -0.002 - r() * 0.004);
    if (inWedge(p, 0.002)) continue;
    put(p, 0.0032 + r() * 0.0035, y < -0.2 ? 0.6 : 0.33);
  }
  // Osad na dnie: kryształy opadły i leżą warstwami, najwięcej tu ciężkiego oliwinu.
  for (let i = 0; i < 12000 && kinds.reduce((n, k) => n + k.list.length, 0) < 6200; i++) {
    const a = r() * Math.PI * 2, q = Math.sqrt(r()) * 0.86;
    p.set(CH.c.x + Math.cos(a) * q * CH.s.x, 0, CH.c.z + Math.sin(a) * q * CH.s.z);
    if (inWedge(p, 0.003) || Math.hypot(p.x - FEED.x, p.z - FEED.z) < 0.026) continue;
    let y = CH.c.y;
    while (chamber(p.x, y, p.z) < -0.001) y -= 0.002;
    p.y = y + r() * 0.03 * (1 - q * q) * (1 + 0.5 * noise(p.x * 18, 1, p.z * 18));
    put(p, 0.0034 + r() * 0.0036, 0.72, true);
  }
  // W przecięciu: kryształy wystające z kaszy wokół soczewki.
  for (let i = 0; i < 9000; i++) {
    const s = r() < 0.5 ? 1 : -1, x = r() * 0.5;
    p.copy(way(s * HALF)).multiplyScalar(x).setY(CH.c.y + (r() - 0.5) * 0.42);
    const out = chamber(p.x, p.y, p.z);
    if (out < -0.0005 || out > 0.021 * (0.35 + 0.65 * r()) || p.distanceTo(FEED) < 0.03 || (x < 0.03 && p.y > CH.c.y)) continue;
    put(p, 0.0026 + r() * 0.003, p.y < CH.c.y ? 0.62 : 0.36);
  }
  const crystals = kinds.map((k, i) => {
    const m = copies(k.g, soaked({
      roughness: i === 1 ? 0.38 : 0.3, relief: undefined,
      tint: 'vec3 tint(vec3 p, vec3 c, float px) { return c * (0.85 + 0.4 * tn(p * 420.0)); }',
    }, 0.85), k.list);
    m.name = ['oliwiny', 'augity', 'plagioklazy'][i];
    return m;
  });
  group.add(...crystals);

  // --- kryształy zawieszone: rosną w stopie, dryfują i powoli opadają ---
  const one = V(0, 0, 0), m4 = new THREE.Matrix4(), qt = new THREE.Quaternion(), sv = V(0, 0, 0);
  interface Mover { x: number; z: number; top: number; low: number; size: number; phase: number; time: number; axis: THREE.Vector3; turn: number; off: number }
  const movers = (n: number, size: () => number, time: (s: number) => number, clear: number): Mover[] => {
    const out: Mover[] = [];
    for (let i = 0; i < n * 40 && out.length < n; i++) {
      const a = r() * Math.PI * 2, q = Math.sqrt(r()) * 0.88, x = Math.cos(a) * q * CH.s.x, z = Math.sin(a) * q * CH.s.z;
      p.set(x, 0, z);
      if (inWedge(p, 0.016) || Math.hypot(x - TARGET.x, z - TARGET.z) < clear || Math.hypot(x - FEED.x, z - FEED.z) < 0.03) continue;
      let top = CH.c.y, low = CH.c.y;
      while (chamber(x, top, z) < -0.006) top += 0.003;
      while (chamber(x, low, z) < -0.004) low -= 0.003;
      if (top - low < 0.04) continue;
      const s = size();
      out.push({ x, z, top, low: low + 0.024 * (1 - q * q), size: s, phase: r(), time: time(s), axis: V(r() - 0.5, r() - 0.5, r() - 0.5).normalize(), turn: (r() - 0.5) * 1.4, off: r() * 9 });
    }
    return out;
  };
  const place = (mesh: THREE.InstancedMesh, list: Mover[], t: number, dir: 1 | -1, drift: number) => {
    list.forEach((c, i) => {
      const k = (t / c.time + c.phase) % 1, u = dir > 0 ? k : 1 - k;
      // Prąd niesie na boki, a ciężar ciągnie w dół.
      one.set(CH.c.x + c.x + Math.sin(t * 0.13 + c.off) * drift, c.low + (c.top - c.low) * u, CH.c.z + c.z + Math.cos(t * 0.11 + c.off * 1.7) * drift);
      const grow = Math.min(1, Math.min(k, 1 - k) * 9);
      qt.setFromAxisAngle(c.axis, c.turn * t * 0.35 + c.off);
      mesh.setMatrixAt(i, m4.compose(one, qt, sv.setScalar(Math.max(1e-5, c.size * grow))));
    });
    mesh.instanceMatrix.needsUpdate = true;
  };
  const swarm = (g: THREE.BufferGeometry, material: THREE.Material, list: Mover[], paint?: string[]) => {
    const mesh = new THREE.InstancedMesh(g, material, list.length);
    mesh.frustumCulled = false;
    if (paint) list.forEach((_, i) => mesh.setColorAt(i, new THREE.Color(paint[i % paint.length])));
    group.add(mesh);
    return mesh;
  };
  const falling = [
    { list: movers(300, () => 0.0028 + 0.0048 * r() ** 2, (s) => 0.32 / s, 0.022), k: 0 },
    { list: movers(130, () => 0.0026 + 0.003 * r(), (s) => 0.36 / s, 0.03), k: 1 },
    { list: movers(170, () => 0.003 + 0.003 * r(), (s) => 0.6 / s, 0.03), k: 2 },
  ].map(({ list, k }) => ({ list, mesh: swarm(kinds[k].g, soaked({ roughness: 0.28, env: 0.6 }, 0.95), list, kinds[k].c) }));
  // Porwaki: kanciaste bloki skał, które oderwały się od stropu i toną.
  const blocks = movers(11, () => 0.0095 + 0.012 * r(), () => 150, 0.07);
  const chunk = bend(new THREE.IcosahedronGeometry(1, 2), (q) => {
    const l = 0.8 + 0.2 * noise(q.x * 1.3 + 4, q.y * 1.3, q.z * 1.3);
    q.multiplyScalar(l);
    // Kanciasty kształt: przycięcie kilkoma płaszczyznami pęknięć.
    for (const [x, y, z, e] of [[0.8, 0.5, 0.3, 0.6], [-0.7, 0.6, -0.3, 0.55], [0.1, -0.9, 0.4, 0.5], [-0.3, 0.1, 0.95, 0.58], [0.5, -0.2, -0.84, 0.6], [-0.85, -0.5, 0.1, 0.62]]) {
      const n = Math.hypot(x, y, z), h = (q.x * x + q.y * y + q.z * z) / n - e;
      if (h > 0) q.addScaledVector(one.set(x / n, y / n, z / n), -h);
    }
  });
  const blockMesh = swarm(chunk, soaked({
    color: '#8d7f78', roughness: 0.85, own: true, head: '',
    tint: 'vec3 tint(vec3 p, vec3 c, float px) { return c * (0.8 + 0.7 * tfbm(p * 7.0, 3)) * (0.75 + 0.25 * sin(p.y * 16.0 + 3.0 * tn(p * 3.0))); }',
    relief: 'float relief(vec3 p, float px) { return 0.09 * tfbm(p * 5.0, 4); }',
  }, 0.5, 2), blocks);
  // `own` podaje faktury z osi bloku, więc żar na drodze trzeba liczyć z położenia kopii.
  patchOwn(blockMesh.material as THREE.Material);
  // Pęcherzyki gazu: lżejsze od stopu, zbierają się pod stropem.
  const bubbles = movers(330, () => 0.0009 + 0.0024 * r() ** 2, (s) => 0.022 / s, 0.012);
  for (const b of bubbles) if (r() < 0.6) b.low = b.top - (b.top - b.low) * (0.12 + 0.3 * r());
  const gas = swarm(new THREE.SphereGeometry(1, 14, 10), soaked({ color: '#ffd7ae', roughness: 0.12, wet: 1, rim: '#ff9a4a', rimPower: 1.6, env: 1.1 }, 0.35), bubbles);

  // Na poziomie całej góry pojedynczych kryształów nie widać.
  const show: ChamberShow = { plain: 0, drops: 0, gas: 0, loose: 0 }, near = (l: number) => Math.max(0, Math.min(1, (l - 1.2) / 0.35));
  for (const m of [...crystals, gas]) fading(m, near);
  for (const m of [...falling.map((x) => x.mesh), blockMesh]) fading(m, (l) => near(l) * (1 - show.plain));

  // Tylko w pokazie: gorętsze porcje magmy wypływają z głębi do komina, jak krople oleju w wodzie.
  const lane = new THREE.CatmullRomCurve3([way(HALF).multiplyScalar(0.184).setY(-0.872), way(HALF).multiplyScalar(0.17).setY(-0.82), way(HALF).multiplyScalar(0.15).setY(-0.745), V(0.105, -0.665, 0.05), V(0.06, -0.59, 0), V(0.012, -0.525, -0.006), V(0, -0.45, 0), V(0, -0.3, 0), V(0, -0.05, 0)], false, 'centripetal');
  const drops = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 40, 28), soaked({ color: '#ffb04a', roughness: 0.3, wet: 0.7, env: 0.5, rim: '#ff7a1c', rimPower: 1.6, shine: 'vec3 shine(vec3 p, vec3 c) { return c * vec3(0.62, 0.5, 0.36); }' }), 17);
  drops.frustumCulled = false;
  group.add(fading(drops, (l) => near(l) * show.drops));
  const ahead = V(0, 0, 0), UP = V(0, 1, 0);
  const flow = (t: number) => {
    for (let i = 0; i < drops.count; i++) {
      const u = (t * 0.075 + i / drops.count) % 1, room = THREE.MathUtils.smoothstep(u, 0.16, 0.27) * (1 - THREE.MathUtils.smoothstep(u, 0.42, 0.53)), swing = i * 2.4;
      lane.getPointAt(u, one);
      lane.getTangentAt(u, ahead);
      // W zbiorniku krople są duże i płyną szeroko, a w szczelinie i w kominie robią się wąskie i długie.
      one.x += room * 0.085 * Math.sin(swing); one.z += room * (0.035 * Math.cos(swing * 1.7) - 0.01); one.y += room * 0.022 * Math.sin(swing * 2.3);
      const wide = (0.0115 + (u > 0.4 ? 0.0065 : 0)) * (1 - room) + (0.022 + 0.01 * Math.sin(swing * 3)) * room, end = Math.min(1, u * 14, (1 - u) * 14);
      drops.setMatrixAt(i, m4.compose(one, qt.setFromUnitVectors(UP, ahead), sv.set(wide, wide * (2.3 - 1.2 * room), wide).multiplyScalar(Math.max(1e-4, end))));
    }
    drops.instanceMatrix.needsUpdate = true;
  };

  // Gaz ściśnięty przez skały: maleńkie bąbelki, które ledwo widać. Gdy ucisk na chwilę słabnie, trochę puchną.
  const { mesh: tiny, balls } = gasBalls(260), seats: THREE.Vector4[] = [];
  while (seats.length < balls.count) {
    p.set((r() * 2 - 1) * CH.s.x, CH.c.y + (r() * 2 - 0.8) * CH.s.y, (r() * 1.7 - 1) * CH.s.z);
    if (chamber(p.x, p.y, p.z) < -0.012 && !inWedge(p, -0.004) && inWedge(p, 0.1)) seats.push(new THREE.Vector4(p.x, p.y, p.z, r()));
  }
  group.add(fading(tiny, (l) => near(l) * show.gas));
  const breathe = (t: number) => {
    seats.forEach((q, i) => balls.setXYZW(i, q.x + 0.004 * Math.sin(t * 0.5 + q.w * 40), q.y + 0.004 * Math.cos(t * 0.4 + q.w * 60), q.z, (0.0014 + 0.0011 * q.w) * (1 + 1.5 * show.loose)));
    balls.needsUpdate = true;
  };

  const tick = (t: number, level: number) => {
    // Z daleka stop jest gęstszy: komora ma być jednym żarzącym się ciałem.
    uniforms.uThick.value = 1 + 1.6 * Math.max(0, 2 - level);
    if (level < 1.2) return;
    for (const x of falling) place(x.mesh, x.list, t, -1, 0.012);
    place(blockMesh, blocks, t, -1, 0.004);
    place(gas, bubbles, t, 1, 0.006);
    if (show.drops > 0) flow(t);
    if (show.gas > 0) breathe(t);
  };
  tick(0, 2);
  flow(0);
  const wall = (dir: THREE.Vector3) => edge(d.copy(dir).normalize(), V(0, 0, 0));
  return {
    group, tick, show, marks: {
      mush: wall(way(HALF).multiplyScalar(0.9).setY(-0.12)).multiplyScalar(1.008), floor: wall(way(-1.5).multiplyScalar(0.5).setY(-0.36)).add(V(0, 0.02, 0)),
      melt: V(-0.13, -0.57, -0.06), block: V(0, 0, 0), gas: wall(way(0.95).multiplyScalar(0.45).setY(0.4)).add(V(0, -0.012, 0)), feed: FEED.clone().add(V(0, 0.006, 0)),
    },
  };
}

/** Położenie w osiach całej komory dla brył z własnym układem faktury. */
function patchOwn(m: THREE.Material) {
  const before = m.onBeforeCompile, key = m.customProgramCacheKey();
  m.onBeforeCompile = (s, renderer) => {
    before(s, renderer);
    s.vertexShader = s.vertexShader.replace('varying vec3 vAt;', 'varying vec3 vAt, vHere;').replace('vAt = position;', 'vAt = position;\nvHere = (instanceMatrix * vec4(position, 1.0)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('varying vec3 vAt;', 'varying vec3 vAt, vHere;').replace('through(vAt', 'through(vHere');
  };
  m.customProgramCacheKey = () => `${key}|here`;
}
