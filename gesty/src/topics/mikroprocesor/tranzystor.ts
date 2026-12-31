import * as THREE from 'three';
import { between, fading, mark, rng, V } from '../../playground/objects/shapes';
import { matter, veil } from '../matter';
import { copies, type Copy, weld } from '../mesh';
import { amber, FIN, GATE, SPACER, TINT } from './bramka';
import { cable, digit, lamp, tap, toward } from './lampki';
import { block, PATTERN } from './miary';
import { GRAINS } from './warstwy';

/**
 * Poziom 4 w nanometrach: tranzystor A typu n z komórki NAND, rozcięty wzdłuż przedniej ściany żeberka,
 * a po prawej w poprzek, w środku następnej bramki. Sieć krzemu ma prawdziwe wymiary (stała 0,543 nm); żeberko biegnie
 * w kierunku <110>, jak w prawdziwych układach, więc w poprzek mieści się 16 odstępów atomów po 0,384 nm.
 */
const A110 = 0.384, A001 = 0.543;
/** Pół szerokości żeberka dobrane tak, żeby ściana była warstwą atomów. */
const HALF = 15.5 * A110 / 2, CUT = 52, TOP = FIN.h;
/** Grubości: tlenek i dielektryk o wysokiej przenikalności, azotek tytanu, metal ustalający próg. */
const OX = 0.8, HK = 2.4, TIN = 4.8, WF = 7.4;
const FRONT = HALF, BACK = -60;
type P2 = [number, number];

/** Obrys żeberka odsunięty na zewnątrz o `o`, w płaszczyźnie (z, y), od prawej do lewej. */
function hump(center: number, o: number, foot: number): P2[] {
  const round = 1.9 + o, w = HALF + o, top = TOP + o, out: P2[] = [[center + w + Math.max(0, 1.3 - o * 0.1), foot], [center + w, Math.max(foot, 13)]];
  for (let i = 0; i <= 6; i++) { const a = (i / 6) * Math.PI / 2; out.push([center + w - round + Math.cos(a) * round, top - round + Math.sin(a) * round]); }
  return [...out, ...out.slice().reverse().map(([z, y]) => [2 * center - z, y] as P2)];
}
/** Linia wierzchu warstwy: po izolacji i przez oba żeberka, od z = from do BACK. */
const line = (o: number, from: number): P2[] => [[from, o], ...[0, -30].flatMap((c) => hump(c, o, o)), [BACK, o]];
/** Zostawia część wielokąta o z < limit. */
function clip(p: P2[], limit: number): P2[] {
  const out: P2[] = [];
  p.forEach((a, i) => {
    const b = p[(i + 1) % p.length], ina = a[0] <= limit, inb = b[0] <= limit;
    if (ina) out.push(a);
    if (ina !== inb) { const t = (limit - a[0]) / (b[0] - a[0]); out.push([limit, a[1] + (b[1] - a[1]) * t]); }
  });
  return out;
}
/** Bryła o przekroju (z, y), od x0 do x1. */
export function along(p: P2[], x0: number, x1: number): THREE.BufferGeometry {
  // ExtrudeGeometry ciągnie wzdłuż +Z; po obrocie jej X staje się −Z, a Z staje się X.
  const s = new THREE.Shape(p.map(([z, y]) => new THREE.Vector2(-z, y)));
  return new THREE.ExtrudeGeometry(s, { depth: x1 - x0, bevelEnabled: false }).rotateY(Math.PI / 2).translate(x0, 0, 0);
}

/** Przekrój wspólny z dwoma kranami z poziomu 3: żeberko, kryształ na jego końcu, warstwa i wypełnienie bramki, ucięte na głębokości `limit`. */
export const SLICE = {
  front: FRONT, layers: [0, OX, HK, TIN, WF],
  fin: (c: number, foot = -60) => hump(c, 0, foot),
  gem: (c: number, limit = 99): P2[] => clip([[c + 4, 4], [c + 14.6, 27], [c + 14.6, 33], [c + 4.6, 58], [c - 4.6, 58], [c - 14.6, 33], [c - 14.6, 27], [c - 4, 4]], limit),
  ring: (a: number, b: number, limit: number) => clip([...line(a, 40), ...line(b, 40).reverse()], limit),
  fill: (a: number, top: number, limit: number) => clip([...line(a, 40), [BACK, top], [40, top]], limit),
};

/** Atomy krzemu: odległość od najbliższego i jego numer. Osie: X i Z to <110>, Y to <001>. */
const LATTICE = /* glsl */ `
  const vec3 CELL = vec3(${A110}, ${A001}, ${A110});
  vec4 atom(vec3 p) {
    vec3 q = p / CELL - vec3(0.0, 0.0, 0.25); float best = 9.0; vec3 id = vec3(0.0);
    for (int i = 0; i < 4; i++) {
      vec3 b = i == 0 ? vec3(0.0) : i == 1 ? vec3(0.5, 0.25, 0.0) : i == 2 ? vec3(0.5) : vec3(0.0, 0.75, 0.5);
      vec3 n = floor(q - b + 0.5), d = (q - b - n) * CELL; float l = dot(d, d);
      if (l < best) { best = l; id = n + b; }
    }
    return vec4(id, sqrt(best));
  }`;
/** Czy tu jest domieszkowane źródło albo dren. */
const DOPED = 'float doped(vec3 p) { float e = abs(p.x - 28.5) < abs(p.x + 28.5) ? abs(p.x - 28.5) : abs(p.x + 28.5); return 1.0 - smoothstep(14.5, 17.5, e + 0.8 * noise3(p * 0.6)); }';

export interface Transistor { group: THREE.Group; marks: Record<'hub' | 'plate' | 'bulb' | 'wire' | 'crowd' | 'middle' | 'top' | 'center' | 'gate' | 'channel' | 'source' | 'drain' | 'section' | 'film', THREE.Object3D>; tick: (t: number, level: number, dt: number) => void; says: { gate: string; channel: string }; /** Czy prąd dociera do lampki pokazu. */ readonly flowing: boolean; /** Pokaz włącza i wyłącza tranzystor sam; `null` oddaje go zwykłemu rytmowi. */ put: (on: 0 | 1 | 'blink' | null) => void }

export function finfet(): Transistor {
  const group = fading(new THREE.Group(), between(3.6, 4));
  const gate = { value: 0 }, time = { value: 0 }, u = { uG: gate, uT: time };
  const HEAD = `${PATTERN}${GRAINS}${LATTICE}${DOPED}
    /** Ładunek przy ścianach żeberka pod bramką; na przekroju gęstość rośnie do ok. 1 nm od ściany i maleje w głąb. */
    float charge(vec3 p) {
      float a = smoothstep(-12.0, -7.5, p.x) * (1.0 - smoothstep(7.5, 12.0, p.x)), b = smoothstep(45.0, 49.5, p.x), under = max(a, b);
      float wall = p.x > ${(CUT - 0.25).toFixed(2)} ? min(${HALF.toFixed(3)} - abs(p.z), ${TOP.toFixed(1)} - p.y) : 0.9;
      wall = max(0.0, wall) / 0.95;
      float deep = smoothstep(0.0, 8.0, p.y);
      return uG * under * deep * wall * exp(1.0 - wall);
    }`;

  // --- krzem: żeberka, a na końcach kryształy źródła i drenu ---
  const face = (extra = '') => matter({
    color: '#7f93b8', roughness: 0.38, metalness: 0.15, wet: 0.25, head: HEAD + ' float gBall;', uniforms: u,
    relief: 'float relief(vec3 p, float px) { float k = seen(0.5, px); return k > 0.0 ? k * 0.8 * sqrt(max(0.0, 0.0289 - pow(atom(p).w, 2.0))) : 0.0; }',
    tint: `vec3 tint(vec3 p, vec3 c, float px) {
      float k = seen(0.5, px), d = doped(p); vec4 a = atom(p);
      gBall = 1.0 - smoothstep(0.1, 0.19, a.w);
      vec3 base = mix(c, vec3(0.13, 0.36, 0.42), d);
      // W źródle i drenie co pięćdziesiąty atom to fosfor, który oddaje elektron.
      float guest = d * step(hash3(a.xyz * 2.0 + 7.0), 0.02);
      vec3 ball = mix(base * 1.45, vec3(0.95, 0.42, 0.12), guest);
      vec3 near = mix(base * 0.22, ball, gBall);
      ${extra}
      return mix(base * (0.86 + 0.12 * noise3(p * 0.5)), near, k);
    }`,
    shine: `vec3 shine(vec3 p, vec3 c) {
      float q = charge(p);
      // Ładunek nie jest równy: płynie jak gęsta mgła, od źródła do drenu.
      float flow = 0.72 + 0.28 * noise3(vec3(p.x * 0.35 - uT * 5.0, p.y * 0.3, p.z * 0.6)) + 0.2 * noise3(vec3(p.x * 0.9 - uT * 8.0, p.y * 0.8, 3.0));
      return vec3(0.02, 0.36, 1.0) * q * flow * (0.35 + 0.65 * gBall);
    }`,
  });
  const parts: THREE.Mesh[] = [];
  const add = (m: THREE.Material, ...g: THREE.BufferGeometry[]) => { const o = new THREE.Mesh(weld(g), m); o.receiveShadow = o.castShadow = true; group.add(o); parts.push(o); return o; };
  const { fin, gem, ring, fill } = SLICE;
  add(face(), along(fin(0), -66, CUT), along(fin(-30), -66, CUT));
  // Epitaksja: skośne ściany kryształu; przednia część odcięta w tej samej płaszczyźnie co żeberko.
  const ends: [number, number][] = [[-42, -15], [15, 42]];
  add(face(), ...ends.flatMap(([a, b]) => [along(gem(0, FRONT + 0.004), a, b), along(gem(-30), a, b)]));

  // --- bramka: warstwy owinięte wokół żeberek ---
  const LAYER = {
    oxide: matter({ color: '#a9c8d8', roughness: 0.25, wet: 0.5 }),
    highK: matter({ color: '#5a6fd0', roughness: 0.25, wet: 0.6, relief: 'float relief(vec3 p, float px) { return 0.06 * fbm(p * 1.4, 3, px * 1.4); }' }),
    tin: matter({ color: '#e0b04c', roughness: 0.34, metalness: 0.9, uniforms: u, head: PATTERN + GRAINS, tint: 'vec3 tint(vec3 p, vec3 c, float px) { return metal(p, c, 2.2, px); }', relief: 'float relief(vec3 p, float px) { return 0.05 * fbm(p * 0.9, 3, px * 0.9); }', shine: `vec3 shine(vec3 p, vec3 c) { return ${amber} * uG * 0.34; }` }),
    work: matter({ color: '#8d7f78', roughness: 0.4, metalness: 0.85, uniforms: u, head: PATTERN + GRAINS, tint: 'vec3 tint(vec3 p, vec3 c, float px) { return metal(p, c, 2.6, px); }', relief: 'float relief(vec3 p, float px) { return 0.05 * fbm(p * 0.8, 3, px * 0.8); }', shine: `vec3 shine(vec3 p, vec3 c) { return ${amber} * uG * 0.09; }` }),
    fill: matter({ color: '#7c7d84', roughness: 0.45, metalness: 0.8, uniforms: u, head: PATTERN + GRAINS, tint: 'vec3 tint(vec3 p, vec3 c, float px) { return metal(p, c, 6.0, px); }', relief: 'float relief(vec3 p, float px) { return 0.1 * fbm(p * 0.5, 3, px * 0.5); }', shine: `vec3 shine(vec3 p, vec3 c) { return ${amber} * uG * 0.045; }` }),
  };
  const G = GATE.l / 2, T = GATE.top;
  // Nasza bramka (przód zdjęty) i połowa następnej, przeciętej w poprzek i pokazanej w całości.
  const spans: [number, number, number][] = [[-G, G, FRONT + HK], [57 - G, CUT, 17]];
  add(LAYER.oxide, ...spans.map(([a, b, f]) => along(ring(0, OX, f === 17 ? f : FRONT - 0.01), a, b)));
  add(LAYER.highK, ...spans.map(([a, b, f]) => along(ring(OX, HK, f === 17 ? f : FRONT - 0.01), a, b)));
  add(LAYER.tin, ...spans.map(([a, b, f]) => along(ring(HK, TIN, f === 17 ? f : FRONT - 0.01), a, b)));
  add(LAYER.work, ...spans.map(([a, b, f]) => along(ring(TIN, WF, f === 17 ? f : FRONT - 0.01), a, b)));
  add(LAYER.fill, ...spans.map(([a, b, f]) => along(fill(WF, T, f === 17 ? f : FRONT - 0.01), a, b)));
  // Przekładki po obu stronach bramki oddzielają ją od źródła i drenu.
  add(matter({ color: TINT.spacer, roughness: 0.4, wet: 0.35, relief: 'float relief(vec3 p, float px) { return 0.025 * fbm(p * 2.4, 3, px * 2.4); }' }),
    ...[[-G - SPACER, -G], [G, G + SPACER], [57 - G - SPACER, 57 - G]].map(([a, b], i) => along(fill(0, T - 2, i === 2 ? 17 : FRONT - 0.02), a, b)));
  // Styk źródła z kobaltu.
  const contact = add(matter({ color: TINT.cobalt, metalness: 0.9, roughness: 0.34, head: PATTERN + GRAINS, tint: 'vec3 tint(vec3 p, vec3 c, float px) { return metal(p, c, 7.0, px); }', relief: 'float relief(vec3 p, float px) { return 0.3 * fbm(p * 0.35, 4, px * 0.35); }' }), block(-37, -20, 55, 96, -46, FRONT));
  // Izolacja u podstawy żeberek.
  add(matter({ color: TINT.oxide, roughness: 0.3, wet: 0.5, relief: 'float relief(vec3 p, float px) { return 0.3 * fbm(p * 0.3, 4, px * 0.3); }' }), block(-70, CUT, -60, 0, BACK, 17));

  // Zdjęty przód bramki: sam szklisty zarys, żeby było wiadomo, że metal obejmuje żeberko także z tej strony.
  const ghost = veil(block(-G, G, 0.2, T, FRONT + HK, 17), {
    side: THREE.DoubleSide, uniforms: { uG: gate },
    fragment: /* glsl */ `
      varying vec3 vAt, vN, vV;
      uniform float uFade, uG;
      void main() {
        float rim = pow(max(0.0, 1.0 - abs(dot(normalize(vN), normalize(vV)))), 2.5);
        vec3 a = abs(vAt - vec3(0.0, ${(T / 2).toFixed(1)}, ${((FRONT + HK + 17) / 2).toFixed(3)})) / vec3(${G.toFixed(1)}, ${(T / 2).toFixed(1)}, ${((17 - FRONT - HK) / 2).toFixed(3)});
        float hi = max(a.x, max(a.y, a.z)), lo = min(a.x, min(a.y, a.z)), mid = a.x + a.y + a.z - hi - lo;
        float edge = smoothstep(0.94, 1.0, mid);
        vec3 c = mix(vec3(0.8, 0.75, 0.6), vec3(1.0, 0.62, 0.2), uG);
        gl_FragColor = vec4(c, (0.03 + 0.12 * rim + 0.18 * edge) * uFade);
      }`,
  });
  group.add(ghost);

  // --- prawdziwe atomy na przekroju poprzecznym ---
  const atoms: Copy[] = [], bonds: Copy[] = [], r = rng(3), Yaxis = V(0, 1, 0);
  const basis = [V(0, 0, 0), V(0.5, 0.25, 0), V(0.5, 0.5, 0.5), V(0, 0.75, 0.5)];
  const inside = (y: number, z: number) => Math.abs(z) < HALF + 0.01 && y < TOP - Math.max(0, 1.9 - Math.sqrt(Math.max(0, 1.9 ** 2 - Math.max(0, Math.abs(z) - HALF + 1.9) ** 2)));
  const first = Math.ceil(CUT / A110);
  for (let i = first; i < first + 3; i++) for (let j = 34; j < 97; j++) for (let k = -9; k < 9; k++) for (const [n, b] of basis.entries()) {
    const at = V((i + b.x) * A110, (j + b.y) * A001, (k + b.z + 0.25) * A110);
    if (!inside(at.y, at.z) || at.x < CUT + 0.02) continue;
    // Ostatnia warstwa jest niepełna, jak na prawdziwym przełomie.
    if (i === first + 2 && (r() < 0.55 || at.y < 24)) continue;
    atoms.push({ at });
    // Każdy atom ma cztery wiązania; dwa z nich idą od pierwszych atomów pary w górę, dwa w dół.
    const up = n % 2 === 0;
    if (up) for (const s of [-1, 1]) {
      const d = V(s * A110 / 2, A001 / 4, 0);
      bonds.push({ at: at.clone().addScaledVector(d, 0.5), turn: new THREE.Quaternion().setFromUnitVectors(Yaxis, d.clone().normalize()), size: V(1, 0.235, 1) });
      const e = V(0, -A001 / 4, s * A110 / 2);
      if (inside(at.y, at.z + e.z)) bonds.push({ at: at.clone().addScaledVector(e, 0.5), turn: new THREE.Quaternion().setFromUnitVectors(Yaxis, e.clone().normalize()), size: V(1, 0.235, 1) });
    }
  }
  const atomPaint = () => matter({
    color: '#7f93b8', roughness: 0.4, metalness: 0.1, wet: 0.2, uniforms: u, head: HEAD, rim: '#1c2a48',
    shine: 'vec3 shine(vec3 p, vec3 c) { return vec3(0.05, 0.5, 0.95) * charge(p) * 0.6; }',
  });
  const balls = copies(new THREE.IcosahedronGeometry(0.15, 2), atomPaint(), atoms);
  const sticks = copies(new THREE.CylinderGeometry(0.03, 0.03, 1, 6, 1, true), atomPaint(), bonds);
  group.add(balls, sticks);

  // --- elektrony ---
  const COUNT = 86, e = Array.from({ length: COUNT }, (_, i) => ({ x: -44 + (i / COUNT) * 96, y: 7 + r() * 42, v: r() < 0.5 ? 9 : -9, turn: -9.5 - r() * 3.5, s: r() * 40, k: 1 }));
  const cloud = new THREE.InstancedMesh(new THREE.SphereGeometry(0.42, 16, 12), matter({ color: '#ffffff', roughness: 0.3, shine: 'vec3 shine(vec3 p, vec3 c) { return vec3(0.55, 0.88, 1.0) * 1.5; }' }), COUNT);
  cloud.frustumCulled = false;
  cloud.userData.untouchable = true;
  group.add(cloud);

  // --- pokaz: kurek na bramce, zasuwa w drodze prądu, lampka na jej końcu i kabelek z sygnałem ---
  let shown = 0, came = -9, began = NaN, named = 0;
  const knob = tap({ r: 14, y: 87, half: 7, high: 53, deep: 5, hide: 73 }), bulb = lamp(10.5), call = cable([V(-150, 109, 0), V(0, 109, 0), V(0, 88, 0)], 1.9, time, 260);
  knob.group.position.z = call.mesh.position.z = FRONT + 4;
  bulb.group.position.set(29, 57, 0);
  // Cyfry stoją na bańce: ciemna lampka to 0, a świecąca to 1.
  const zero = digit('0', 15, '#f2f5fa', true), unit = digit('1', 15, '#1f0d00', true);
  for (const d of [zero, unit]) d.sign.position.set(29, 57 + 2.05 * 10.5, 0);
  const extra = fading(new THREE.Group(), () => shown);
  extra.add(knob.group, bulb.group, call.mesh, fading(zero.sign, () => named * (1 - bulb.on.value)), fading(unit.sign, () => named * bulb.on.value));
  group.add(extra);
  // Zarys zdjętego przodu i styk nad źródłem tylko by tu przeszkadzały.
  for (const o of [ghost, contact]) fading(o, () => 1 - shown);

  const says = { gate: '', channel: '' };
  const CYCLE = 11;
  const m4 = new THREE.Matrix4(), p = V(0, 0, 0), none = new THREE.Quaternion(), one = V(1, 1, 1);
  let fixed: 0 | 1 | 'blink' | null = null, turned = 0;
  /** W pokazie kulek jest mniej, ale są większe: odbijają się od zasuwy albo biegną przez otwarty kran do lampki. */
  const WALL = -8.2, crowd = (t: number, dt: number, on: boolean) => e.forEach((q, i) => {
    const size = i % 2 ? 0 : 2.7, left = -18 - ((q.s * 5) % 34);
    if (on) {
      // Każda kulka dogania swoje miejsce w szeregu, więc prąd płynie równo, a nie kłębami.
      const late = ((((i / COUNT + t * 0.24) % 1) + 1) % 1) - (q.x + 62) / 98;
      q.v += (Math.max(8, 23.5 + 80 * (late - Math.round(late))) - q.v) * Math.min(1, dt * 5);
    } else if (q.x > WALL && q.x < 0) q.v = -9 - (i % 4);
    else if (q.x <= WALL && (q.x < left || Math.abs(q.v) < 5)) q.v = 9 + (i % 4);
    q.x += q.v * dt;
    // Za kranem droga skręca w górę, do lampki.
    const way = Math.max(0, Math.min(1, (q.x - 12) / 24)) * Math.PI / 2, lane = 9 + (q.y - 7) * 0.92;
    p.set(q.x < 12 ? q.x : 12 + 17 * Math.sin(way), lane + (59 - lane) * (1 - Math.cos(way)) + 0.8 * Math.sin(q.s * 3 + t * 2.3), HALF + 1.2);
    const gone = q.x >= 36 || (!on && q.x > WALL + 1);
    if (on && q.x >= 36) came = t;
    q.k += ((gone ? 0 : size) - q.k) * Math.min(1, dt * (gone ? 9 : 4));
    if (gone && q.k < 0.05) { q.x = q.x >= 36 ? q.x - 98 : -62 + ((q.s * 7) % 12); q.v = 12; }
    cloud.setMatrixAt(i, m4.compose(p, none, one.setScalar(Math.max(0.001, q.k))));
  });
  const tick = (t: number, level: number, dt: number) => {
    // Póki kranu nie widać, pokaz ustawia go od razu, żeby nic nie podmieniało się na oczach.
    if (level < 3.4) { shown = fixed === null ? 0 : 1; return; }
    time.value = t;
    if (Number.isNaN(began)) began = t;
    shown = toward(shown, fixed === null ? 0 : 1, dt * 2);
    named = toward(named, fixed === 'blink' ? 1 : 0, dt * 3);
    // 0–4,5 s wyłączony, potem napięcie rośnie, 5–10,5 s włączony, potem spada.
    const f = ((t % CYCLE) + CYCLE) % CYCLE, k = Math.min(1, Math.max(0, (f - 4.5) / 0.9)) * (1 - Math.min(1, Math.max(0, (f - 10.2) / 0.8)));
    // Najpierw przychodzi sygnał, dopiero potem obraca się kurek.
    const sent = call.step(fixed === 'blink' ? (Math.floor((t - began) / 3.6) + 1) % 2 : fixed ?? 0, dt);
    turned = toward(turned, sent, dt * 1.3);
    const j = fixed === null ? k : turned;
    gate.value = j * j * (3 - 2 * j);
    const on = gate.value > 0.5;
    says.gate = on ? 'kurek kranu dla prądu: jest sygnał' : 'kurek kranu dla prądu: nie ma sygnału';
    says.channel = on ? 'droga prądu przez kran: otwarta' : 'droga prądu przez kran: zamknięta';
    knob.open.value = gate.value;
    knob.on.value = toward(knob.on.value, sent, dt * 5);
    knob.turn();
    // Lampka świeci tak długo, jak długo dobiegają do niej kulki.
    bulb.on.value += ((t >= came && t - came < 0.5 ? 1 : 0) - bulb.on.value) * Math.min(1, dt * 6);
    if (fixed !== null) crowd(t, dt, on);
    else e.forEach((q, i) => {
      if (on) q.v += (15 - q.v) * Math.min(1, dt * 3);
      else if (Math.abs(q.x) < 9.5 && q.x > -8) q.v = q.x < 0 ? -10 : 12;
      else if (q.x <= 0) { if (q.v > 0 && q.x > q.turn) q.v = -9; else if (Math.abs(q.v) < 7 || q.v > 10) q.v = q.v < 0 ? -9 : 9; }
      else if (q.v < 0 && q.x < 13) q.v = 7;
      else if (q.v > 0 && q.x > 43 + (i % 7)) q.v = -7;
      q.x += q.v * dt * (0.8 + 0.4 * Math.sin(q.s + t * 1.7));
      if (q.x > CUT + 1.5) q.x -= 97;
      if (q.x < -44) { q.x = -44; q.v = Math.max(9, q.v); }
      p.set(q.x, q.y + 1.1 * Math.sin(q.s * 3 + t * 2.3) + 0.5 * Math.sin(q.s + t * 5.1), HALF + 0.12);
      q.k += (1 - q.k) * Math.min(1, dt * 5);
      cloud.setMatrixAt(i, m4.compose(p, none, one.setScalar(Math.max(0.001, q.k))));
    });
    cloud.instanceMatrix.needsUpdate = true;
  };
  tick(0, 4, 0);

  return {
    group, tick, says,
    put: (on) => { fixed = on; began = NaN; },
    get flowing() { return bulb.on.value > 0.5; },
    marks: {
      hub: mark(group, V(11, 87, FRONT + 4)), plate: knob.plate, bulb: mark(group, V(37, 76, 0)), wire: mark(group, V(-26, 109, FRONT + 4)), crowd: mark(group, V(-43, 22, HALF)), middle: mark(group, V(3, 59, 3)), top: mark(group, V(15, 61, 3)),
      center: mark(group, V(20, 40, 0)), gate: mark(group, V(0, T, -6)), channel: mark(group, V(0, 34, HALF)), source: mark(group, V(-30, 30, HALF)), drain: mark(group, V(28, 34, HALF)),
      section: mark(group, V(CUT + 0.8, 42, 0)), film: mark(group, V(CUT, 38, HALF + 1.6)),
    },
  };
}
