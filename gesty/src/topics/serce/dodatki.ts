import * as THREE from 'three';
import { fading, mark, V } from '../../playground/objects/shapes';
import { matter, veil } from '../matter';
import { type Arrow, arrow, CALM, type Clock, COLD, FORCE, ghost, ring, sign, type Stream, stream, WARM } from '../znaki';
import { BEAT, beat, type Drive, type Part, PLACE, type Vec } from './ksztalt';
import { AIR, CUP, cup, figure, inBody, list, lungs, TALL } from './obok';
import type { ActName, Rhythm } from './rytm';

/**
 * Znaki, którymi pokaz tłumaczy serce na nim samym: krew w drodze, strzałki, podświetlone pompy i ściany, dźwięki zamykanych drzwiczek.
 * Leżą w osiach serca, a poza pokazem są schowane. Barwy znaczą zawsze to samo: fioletowa to nacisk krwi, czerwona i niebieska to krew
 * z tlenem i bez niego, a żółta to reszta tego, o czym mowa.
 */
const RED = '#ff5a48', BLUE = '#6e98ff', UP = V(0, 1, 0), DOWN = V(0, -1, 0);
const ease = (x: number) => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t); };

/** Barwna warstwa na przekroju: podświetla jedną z pomp albo jej ścianę i rusza się razem z sercem. */
function film(g: THREE.BufferGeometry, color: string, body: number, drive: Drive) {
  const m = veil(g, {
    uniforms: { ...drive, uColor: { value: new THREE.Color(color) }, uBody: { value: body } }, side: THREE.DoubleSide,
    vertex: `uniform vec2 uSqueeze; uniform vec4 uSpark; attribute float deep; varying float vDeep; ${BEAT}
      void main() { vDeep = deep; gl_Position = projectionMatrix * modelViewMatrix * vec4(beat(position) + vec3(0.0, 0.0, 0.006), 1.0); }`,
    fragment: `varying float vDeep; uniform vec3 uColor; uniform float uBody, uFade;
      void main() { float edge = 1.0 - smoothstep(0.004, 0.026, vDeep); gl_FragColor = vec4(uColor * (0.8 + 0.4 * edge), mix(uBody, 0.95, edge) * uFade); }`,
  });
  m.renderOrder = 4;
  m.frustumCulled = false;
  return m;
}
/** Cienki obrys rozluźnionych pomp: stoi w miejscu, więc widać, o ile się zmniejszyły. Przy poczekalniach gaśnie, bo tam nic się nie zwęża. */
function outline(g: THREE.BufferGeometry) {
  const m = veil(g, {
    uniforms: { uColor: { value: new THREE.Color(CALM) } }, side: THREE.DoubleSide,
    vertex: 'attribute float deep; varying float vDeep; varying vec2 vP; void main() { vDeep = deep; vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position + vec3(0.0, 0.0, 0.004), 1.0); }',
    fragment: `varying float vDeep; varying vec2 vP; uniform vec3 uColor; uniform float uFade;
      void main() { gl_FragColor = vec4(uColor, 0.75 * (1.0 - smoothstep(0.006, 0.01, vDeep)) * (1.0 - smoothstep(-0.05, 0.05, vP.y - 0.15 * vP.x)) * uFade); }`,
  });
  m.renderOrder = 4;
  return m;
}

/** Miejsca w ścianach pomp i kierunek do środka: tam stoją strzałki rozsuwania i ściskania. */
const WALLS: [Vec, Vec][] = [
  [V(0.625, -0.05, 0.04), V(-1, -0.08, 0)], [V(0.63, -0.37, 0.04), V(-1, 0.05, 0)], [V(0.115, -0.09, 0.04), V(1, -0.1, 0)],
  [V(-0.43, -0.13, 0.04), V(0.72, 0.69, 0)], [V(-0.2, -0.36, 0.04), V(0.72, 0.69, 0)],
];
/** Do płuc i z powrotem: najpierw droga niebieska, potem czerwona. Biegną tuż przed naczyniami modelu, a za tymi, które je zasłaniają. */
const LUNG_WAYS = [
  [
    list([0.02, -0.3, 0.1], [-0.04, 0.05, 0.2], [0, 0.36, 0.26], [0.08, 0.54, 0.24], [0.24, 0.7, 0.08], [0.55, 0.74, -0.02], [0.9, 0.86, 0.1], [1.2, 0.86, 0.2], [1.36, 0.62, 0.2], [1.36, 0.5, 0.2]),
    list([1.36, 0.62, 0.2], [1.34, 0.38, 0.2], [1.15, 0.26, 0.15], [0.8, 0.38, -0.04], [0.5, 0.42, 0.06], [0.38, 0.1, 0.08], [0.43, -0.3, 0.08]),
  ],
  [
    list([0.24, 0.7, 0.08], [0.06, 0.66, -0.2], [-0.3, 0.62, -0.2], [-0.76, 0.66, -0.12], [-1.15, 0.86, 0.1], [-1.5, 0.84, 0.2], [-1.66, 0.6, 0.2], [-1.66, 0.48, 0.2]),
    list([-1.66, 0.6, 0.2], [-1.62, 0.34, 0.2], [-1.4, 0.2, 0.15], [-1.1, 0.24, 0], [-0.8, 0.33, -0.26], [-0.2, 0.36, -0.27], [0.28, 0.4, -0.1], [0.42, 0.42, 0.06]),
  ],
];
/** Do głowy, dłoni i stóp (czerwona) i z powrotem (niebieska), w osiach człowieka. */
const BODY_WAYS: [number, number][][][] = [
  [[[0.004, 0.758], [0.01, 0.8], [0.015, 0.86], [0.018, 0.92], [0.012, 0.962], [-0.002, 0.972]], [[0.002, 0.972], [-0.014, 0.96], [-0.02, 0.92], [-0.016, 0.86], [-0.012, 0.8], [-0.008, 0.76]]],
  [[[0.01, 0.762], [0.05, 0.795], [0.108, 0.803], [0.143, 0.64], [0.168, 0.48], [0.174, 0.425], [0.167, 0.408]], [[0.168, 0.408], [0.16, 0.425], [0.153, 0.48], [0.126, 0.64], [0.096, 0.78], [0.04, 0.782], [-0.006, 0.768]]],
  [[[-0.002, 0.762], [-0.05, 0.795], [-0.108, 0.803], [-0.143, 0.64], [-0.168, 0.48], [-0.174, 0.425], [-0.167, 0.408]], [[-0.168, 0.408], [-0.16, 0.425], [-0.153, 0.48], [-0.126, 0.64], [-0.096, 0.78], [-0.05, 0.782], [-0.01, 0.768]]],
  // Przez brzuch obie drogi do nóg idą razem, więc tam są narysowane jedna na drugiej.
  [[[0.01, 0.7], [0.01, 0.6], [0.014, 0.545], [0.046, 0.46], [0.06, 0.28], [0.064, 0.05], [0.057, 0.03]], [[0.058, 0.03], [0.049, 0.05], [0.045, 0.28], [0.032, 0.46], [-0.003, 0.545], [-0.008, 0.6], [-0.008, 0.69]]],
  [[[0.01, 0.7], [0.01, 0.6], [0.006, 0.545], [-0.026, 0.46], [-0.043, 0.28], [-0.048, 0.05], [-0.055, 0.03]], [[-0.054, 0.03], [-0.063, 0.05], [-0.06, 0.28], [-0.047, 0.46], [-0.013, 0.545], [-0.008, 0.6], [-0.008, 0.69]]],
];
type Loop = [Stream, Stream];
const long = (s: Stream) => s.material.uniforms.uLong.value as number;
/** Krew płynie wszędzie równie szybko: najpierw dociera tam, gdzie bliżej, i od razu wraca. `gone`: jaką drogę ma już za sobą. */
const pour = (loops: Loop[], gone: number) => {
  for (const [out, back] of loops) {
    out.reach.value = Math.min(1, gone / long(out));
    back.reach.value = Math.min(1, (gone - long(out)) / long(back));
  }
};

export function extras(body: THREE.Group, parts: Record<Part, THREE.BufferGeometry>, drive: Drive, rhythm: Rhythm) {
  const all: { acts: ActName[]; on: number }[] = [];
  /** Widać to tylko w tych krokach; `share` przygasza jeszcze w części uderzenia. */
  const only = <T extends THREE.Object3D>(o: T, acts: ActName[], share: () => number = () => 1): T => {
    const p = { acts, on: 0 };
    all.push(p);
    body.add(fading(o, () => p.on * share()));
    return o;
  };
  /** Chwila uderzenia, ściśnięcie pomp, otwarcie wejść i wyjść oraz droga prądu: do 0,24 biegnie po poczekalniach, potem po pompach. */
  const now = { g: 0, v: 0, door: 0, exit: 0, spark: 0 };
  // Zegary strumieni: krew wpływa, gdy wejścia są otwarte, pompa popycha ją skokami, a z daleka wraca powoli, już bez rozpędu.
  const fill: Clock = { value: 0 }, push: Clock = { value: 0 }, back: Clock = { value: 0 }, air: Clock = { value: 0 };
  const flow = (color: string, width: number, time: Clock, way: Vec[], acts: ActName[], share?: () => number) => only(stream(way, { color, width, time, speed: 1 }), acts, share);
  const pointer = (color: string, thick: number, ...acts: ActName[]): Arrow => { const q = arrow(color, thick, true); only(new THREE.Group().add(q.group), acts); return q; };

  // --- człowiek i płuca ---
  const warm = { value: 0 };
  only(figure(warm), ['gdzie', 'cialo', 'calosc']);
  only(ghost(lungs(), COLD, 0.9), ['pluca', 'cialo']);
  for (const w of AIR) flow(CALM, 0.04, air, w, ['pluca']);

  // --- filiżanka: staje obok dopiero, gdy kamera minie postać człowieka ---
  let level = 0;
  only(ghost(cup(), COLD, 0.85), ['filizanka'], () => ease((rhythm.since - 0.7) / 0.6)).position.copy(CUP.at);
  const blood = new THREE.Mesh(new THREE.CylinderGeometry(CUP.r, 0.33, 1, 48).translate(0, 0.5, 0), matter({ color: '#c81f18', roughness: 0.5, env: 0.3, rim: '#4a0c08' }));
  only(blood, ['filizanka'], () => (level > 0.01 ? 1 - ease((now.g - 0.8) / 0.1) : 0)).position.copy(CUP.at).y += 0.06;
  const jet = flow(RED, 0.06, push, list([0.36, 1.1, -0.2], [0.52, 1.33, -0.1], [0.95, 1.4, 0], [1.33, 1.05, 0.05], [1.48, 0.5, 0.1], [1.5, -0.1, 0.1]), ['filizanka'], () => now.exit);

  // --- dwie pompy, ich ściany i ruch ścian ---
  only(film(parts.right, '#3f6fff', 0.42, drive), ['dwie', 'pluca', 'cialo']);
  only(film(parts.left, '#ff4438', 0.42, drive), ['dwie', 'pluca', 'cialo']);
  only(film(parts.thin, COLD, 0.5, drive), ['sciany']);
  only(film(parts.thick, WARM, 0.5, drive), ['sciany']);
  only(outline(parts.pumps), ['sciskanie'], () => ease(now.v * 2));
  const walls = WALLS.map(([at, way]) => ({ at, way: way.normalize(), out: way.clone().negate(), arrow: pointer(WARM, 0.0115, 'napelnianie', 'sciskanie') }));

  // --- krew przez pompy ---
  const z = 0.06, open = () => now.door, exit = () => now.exit;
  flow(RED, 0.044, fill, list([0.47, 0.5, z], [0.4, 0.28, z], [0.37, 0.08, z], [0.41, -0.3, z]), ['napelnianie'], open);
  flow(BLUE, 0.044, fill, list([-0.47, 0.36, z], [-0.36, 0.14, z], [-0.24, -0.03, z], [-0.03, -0.3, z]), ['napelnianie'], open);
  flow(RED, 0.044, push, list([0.44, -0.45, z], [0.34, -0.1, z], [0.17, 0.12, z], [0.06, 0.4, -0.05], [-0.02, 0.64, -0.03], [0.02, 0.84, 0.09], [0.15, 0.94, 0]), ['sciskanie'], exit);
  flow(BLUE, 0.044, push, list([0.12, -0.44, z], [-0.05, -0.12, 0.12], [-0.02, 0.3, 0.24], [0.06, 0.5, 0.22], [0.2, 0.68, 0.1], [0.45, 0.72, -0.04], [0.72, 0.7, -0.06]), ['sciskanie'], exit);

  // --- nacisk: na drzwiczki z góry i od dołu, a potem słabe i mocne pchnięcie dwóch pomp ---
  const down = pointer(FORCE, 0.0085, 'otwarte'), up = [pointer(FORCE, 0.0075, 'zamkniete'), pointer(FORCE, 0.0075, 'zamkniete')];
  const weak = pointer(FORCE, 0.013, 'sciany'), strong = pointer(FORCE, 0.013, 'sciany'), toLungs = V(0.02, 1, 0).normalize(), toBody = V(-0.45, 0.9, 0).normalize();

  // --- „puk” na wejściu i na wyjściu: napis i dwa kółka, w chwili zamknięcia ---
  const knocks = [{ at: PLACE.mitral, when: 0.01, x: 0.06 }, { at: PLACE.aortic, when: 0.385, x: -0.03 }].map(({ at, when, x }) => {
    const group = only(new THREE.Group(), ['puk']), word = new THREE.Group(), waves = [{ value: 0 }, { value: 0 }], k = { at, when, group, word, waves, on: 0 };
    word.position.set(x, 0.135, 0.14);
    word.add(sign('puk', 0.064, { plate: WARM, over: true }));
    group.add(fading(word, () => k.on), ...waves.map((time) => fading(ring(0.2, WARM, time, { pulse: 1, over: true }), () => (time.value > 0 && time.value < 0.97 ? 1 : 0))));
    return k;
  });
  // --- miejsce, które samo wysyła prąd ---
  const signal: Clock = { value: 0 };
  only(ring(0.3, WARM, signal, { pulse: 1 }), ['prad'], () => (signal.value < 0.97 ? 1 : 0)).position.set(PLACE.spark.x, PLACE.spark.y, 0.32);

  // --- mały i duży obieg ---
  const small = LUNG_WAYS.map(([there, home]): Loop => [flow(BLUE, 0.075, push, there, ['pluca', 'cialo']), flow(RED, 0.075, back, home, ['pluca', 'cialo'])]);
  const big = BODY_WAYS.map(([there, home]): Loop => [flow(RED, 0.17, push, there.map(([x, y]) => inBody(x, y)), ['cialo', 'calosc']), flow(BLUE, 0.17, back, home.map(([x, y]) => inBody(x, y)), ['cialo', 'calosc'])]);

  const center = V(0, 0, 0), from = V(0, 0, 0);
  return {
    marks: {
      cup: mark(body, V(CUP.at.x + 0.6, CUP.at.y + 0.38, CUP.at.z)), air: mark(body, V(AIR[0][0].x, 2.3, -0.7)), lung: mark(body, V(1.36, 0.6, 0.2)), aorta: mark(body, V(0, 0.68, 0.02)),
      head: mark(body, inBody(0, 0.972)), arm: mark(body, inBody(0.137, 0.67)), foot: mark(body, inBody(-0.055, 0.03)),
    },
    during: (a: number, b: number) => () => now.spark >= a && now.spark < b,
    /** Czy ciepła barwa dotarła już do miejsca tak odległego od serca (w wysokościach człowieka). */
    warmed: (far: number) => () => warm.value > far + 0.06,
    tick(g: number, v: number, a: number, door: number, exit: number) {
      const act = rhythm.name, dt = rhythm.real, since = rhythm.since;
      if (!act && !all.some((q) => q.on > 0)) return;
      now.g = g; now.v = v; now.door = door; now.exit = exit; now.spark = (g + 0.24) % 1;
      for (const q of all) {
        // To, co odchodzi, znika szybciej, żeby nie leciało przez kadr razem z kamerą.
        const to = act && q.acts.includes(act) ? 1 : 0;
        q.on = Math.abs(to - q.on) < 0.004 ? to : q.on + (to - q.on) * (1 - Math.exp(-dt * (to ? 4.5 : 9)));
      }
      air.value += dt * 1.4;
      back.value += dt * 0.5;
      fill.value += dt * door * 1.8;
      push.value += dt * (0.3 + 2.4 * v);
      level = rhythm.beats && g < 0.9 ? ease((g - 0.12) / 0.3) : 0;
      blood.scale.y = Math.max(0.001, level * CUP.high);
      jet.reach.value = ease((g - 0.03) / 0.12);

      // Strzałki stoją w ścianach i ruszają się razem z nimi.
      const wide = act === 'napelnianie', size = wide ? door : ease((g - 0.02) / 0.12) * (1 - ease((g - 0.34) / 0.1)), length = 0.1 + 0.13 * size;
      for (const w of walls) {
        const way = wide ? w.out : w.way;
        w.arrow.set(from.copy(beat(w.at, v, a, center)).addScaledVector(way, -length * 0.62), way, length, size);
      }
      const press = 0.9 + 0.1 * Math.sin(since * 5);
      down.set(from.set(0.4, 0.47, 0.08), DOWN, 0.21 * press);
      up.forEach((u, i) => u.set(from.set(0.325 + i * 0.12, -0.13, 0.05), UP, 0.17 * press));
      weak.set(from.set(-0.1, -0.3, 0.1), toLungs, 0.2 * (0.86 + 0.14 * v));
      strong.set(from.set(0.45, -0.46, 0.1), toBody, 0.74 * (0.86 + 0.14 * v));

      for (const k of knocks) {
        const t = (g - k.when + 1) % 1;
        k.waves.forEach((w, i) => { w.value = t / 0.4 - i * 0.16; });
        k.on = ease(t / 0.03) * (1 - ease((t - 0.42) / 0.12));
        k.word.scale.setScalar(1.25 - 0.25 * ease(t / 0.08));
        beat(k.at, v, a, k.group.position).z = 0.05;
      }
      signal.value = now.spark / 0.16;

      if (act === 'pluca') pour(small, (since - 0.4) * 2.4);
      if (act === 'cialo') { pour(small, 99); pour(big, (since - 0.4) * 13); }
      if (act === 'calosc') pour(big, (since - 0.6) * 11);
      // Z daleka droga krwi musi być grubsza.
      for (const loop of big) for (const s of loop) s.material.uniforms.uWidth.value = act === 'calosc' ? 0.21 : 0.17;
      warm.value = act === 'calosc' ? Math.min(1.1, (Math.max(0, since - 0.6) * 11 * 0.84) / TALL) : 0;
    },
  };
}
