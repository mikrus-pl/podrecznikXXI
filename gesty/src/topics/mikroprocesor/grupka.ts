import * as THREE from 'three';
import { fading, mark, V } from '../../playground/objects/shapes';
import { matter } from '../matter';
import { dye, weld } from '../mesh';
import { stream } from '../znaki';
import { amber, GATE, SPACER, TINT } from './bramka';
import { cable, digit, lamp, type Light, onStage, sketch, tap, toward } from './lampki';
import { block, PATTERN } from './miary';
import { along, SLICE } from './tranzystor';

/**
 * Pokaz na poziomie 3: dwa krany z naszej komórki, rozcięte z przodu tak samo jak kran z poziomu 4. Prąd wchodzi z prawej. Gdy choć jeden kran
 * jest zakręcony, prąd nie ma dokąd uciec i zapala lampkę; gdy oba są odkręcone, spływa przez nie do odpływu z lewej.
 * Obok stoi druga taka grupka, którą steruje lampka pierwszej. Barwa grotów to prąd, bursztynowa to sygnał.
 */
const FLOW = '#cfeaff', STEP = 57, NODE = 1.5 * STEP, SINK = -62;
/** Końce drogi prądu przez grupkę. */
export const LEFT = -45, RIGHT = 104;

/** `plain`: jedna z pięciu: bez rysowania prądu, na cienkiej podstawie i ciemniejsza, żeby na wierzchu były kabelki i lampki. */
export function crew(time: Light, plain = false) {
  const group = new THREE.Group(), a = { value: 0 }, b = { value: 0 }, volts = { uA: a, uB: b }, taps = [0, STEP];
  const { front, layers, fin, gem, ring, fill } = SLICE, w = GATE.l / 2, limit = front - 0.01;
  const add = (g: THREE.BufferGeometry[], m: THREE.MeshStandardMaterial) => { const o = new THREE.Mesh(weld(g), m); if (plain) m.color.multiplyScalar(0.5); o.castShadow = o.receiveShadow = true; group.add(o); };
  const foot = plain ? -10 : -60;
  add([along(fin(0, foot), LEFT, RIGHT), along(fin(-30, foot), LEFT, RIGHT), ...[-42, 15, 72].flatMap((x) => [along(gem(0, front + 0.004), x, x + 27), along(gem(-30), x, x + 27)])], matter({
    color: '#7f93b8', roughness: 0.38, metalness: 0.15, wet: 0.25, uniforms: volts, head: PATTERN,
    tint: `vec3 tint(vec3 p, vec3 c, float px) {
      float d = 1.0 - smoothstep(14.5, 17.5, abs(fract(p.x / ${STEP}.0) - 0.5) * ${STEP}.0 + 0.8 * noise3(p * 0.6));
      return mix(c * 0.62, vec3(0.1, 0.3, 0.35), d) * (0.9 + 0.1 * fbm(p * vec3(0.05, 0.16, 0.1), 2, px * 0.16));
    }`,
    // Pod odkręconym kranem droga świeci na niebiesko, tak samo jak na poziomie 4.
    shine: `vec3 shine(vec3 p, vec3 c) {
      float q = uA * (1.0 - smoothstep(7.5, 12.0, abs(p.x))) + uB * (1.0 - smoothstep(7.5, 12.0, abs(p.x - ${STEP}.0)));
      return vec3(0.02, 0.3, 0.8) * q * smoothstep(0.0, 8.0, p.y) * (0.8 + 0.16 * noise3(vec3(p.xy * 0.12, 1.0)));
    }`,
  }));
  const wraps = (from: number, to: number) => taps.map((x) => along(ring(layers[from], layers[to], limit), x - w, x + w));
  const metal = [...wraps(2, 3).map((g) => dye(g, '#e0b04c')), ...wraps(3, 4).map((g) => dye(g, '#8d7f78')), ...taps.map((x) => dye(along(fill(layers[4], GATE.top, limit), x - w, x + w), '#7c7d84'))];
  add(metal, matter({
    vertexColors: true, roughness: 0.42, metalness: 0.85, uniforms: volts,
    shine: `vec3 shine(vec3 p, vec3 c) { return ${amber} * (p.x < ${STEP / 2} ? uA : uB) * (c.r > 0.5 ? 0.34 : 0.06); }`,
  }));
  const glassy = [...wraps(0, 1).map((g) => dye(g, '#a9c8d8')), ...wraps(1, 2).map((g) => dye(g, '#5a6fd0')), ...taps.flatMap((x) => [-1, 1].map((s) => dye(along(fill(0, GATE.top - 2, front - 0.02), x + s * (w + SPACER / 2) - SPACER / 2, x + s * (w + SPACER / 2) + SPACER / 2), TINT.spacer)))];
  add(glassy, matter({ vertexColors: true, roughness: 0.4, wet: 0.35 }));
  add([block(LEFT - 3, RIGHT + 3, plain ? -12 : -62, 0, -60, 17)], matter({ color: TINT.oxide, roughness: 0.3, wet: 0.5, relief: 'float relief(vec3 p, float px) { return 0.3 * fbm(p * 0.3, 4, px * 0.3); }' }));

  // --- kurki, lampka i prąd ---
  const z = front + 4, knobs = taps.map((x) => { const k = tap({ r: 14, y: 87, half: 7, high: 53, deep: 5, hide: 73 }); k.group.position.set(x, 0, z); group.add(k.group); return k; });
  const out = lamp(11), way = (points: [number, number][]) => stream(points.map(([x, y]) => V(x, y, z + 1)), { color: FLOW, width: 5, time, gap: 23, speed: 1.7, over: true });
  out.group.position.set(NODE, 57, 0);
  group.add(out.group);
  const feed = plain ? null : way([[RIGHT + 40, 27], [RIGHT, 27], [NODE + 8, 29], [NODE, 40], [NODE, 58]]);
  // Na końcu drogi prąd spada do odpływu, jak woda w zlewie.
  const drain = plain ? null : way([[RIGHT + 40, 27], [RIGHT, 27], [NODE, 27], [0, 27], [LEFT, 27], [LEFT - 10, 23], [SINK, 6], [SINK, -44]]);
  let lit = 1, run = 0;
  if (feed && drain) {
    const pipe = sketch(new THREE.LatheGeometry([[8, -62], [8, -12], [13.5, 2], [12, 2.6], [6.6, -11], [6.6, -62]].map(([x, y]) => new THREE.Vector2(x, y)), 40), { value: 0 });
    pipe.position.set(SINK, 0, z);
    group.add(pipe, fading(feed, () => lit), fading(drain, () => (run > 0 ? 1 : 0)));
  }
  return {
    group, out,
    marks: { drain: mark(group, V(SINK - 9, -4, z)), shut: mark(group, V(STEP + 4, 9, z + 3)), lamp: out.heart },
    /** Czy lampka już zgasła. */
    get dark() { return lit < 0.4; },
    /** Sygnały obu kranów; całą resztę grupka robi sama. */
    step(sa: number, sb: number, dt: number) {
      knobs.forEach((k, i) => {
        const to = (i ? sb : sa) > 0.5 ? 1 : 0;
        k.on.value += (to - k.on.value) * Math.min(1, dt * 9);
        k.open.value = toward(k.open.value, to, dt * 2.2);
        k.turn();
      });
      a.value = knobs[0].open.value;
      b.value = knobs[1].open.value;
      run = Math.min(a.value, b.value) > 0.9 ? Math.min(1, run + dt * 1.6) : Math.max(0, run - dt * 5);
      if (drain) drain.reach.value = 0.3 + 0.7 * run;
      lit += ((run > 0.25 ? 0 : 1) - lit) * Math.min(1, dt * 6);
      out.on.value = lit;
    },
  };
}

/** Kiedy w pętli przychodzi i znika drugi sygnał oraz od której sekundy zacząć. Czas modelu płynie na tym poziomie dwa razy wolniej. */
interface Act { every: number; on: number; off: number; from: number; next?: boolean }
const ACTS = {
  jeden: { every: 9, on: 9, off: 9, from: 0 },
  oba: { every: 9, on: 0.8, off: 8.4, from: 0 },
  nastepna: { every: 9.5, on: 0.5, off: 8.8, from: 1.2, next: true },
} satisfies Record<string, Act>;
export type CrewAct = keyof typeof ACTS;

export function crews(time: Light) {
  const SHIFT = 184, group = new THREE.Group(), one = crew(time), two = crew(time), next = new THREE.Group(), z = SLICE.front + 4, top = 112;
  two.group.position.x = SHIFT;
  // Nad kurkami pierwszej grupki stoją dwie dwójki z naszego dodawania.
  const calls = [0, STEP].map((x) => { const l = lamp(8), d = digit('2', 15); l.group.position.set(x, 90, z); d.sign.position.set(x, 124, z); group.add(l.group, d.sign); return { l, d }; });
  const four = digit('4', 20);
  four.sign.position.set(SHIFT + NODE, 102, 0);
  // Kabelek od lampki pierwszej grupki do obu kurków drugiej.
  const wires = [0, STEP].map((x) => cable([V(NODE + 5, 60, z), V(NODE + 26, 60, z), V(NODE + 26, top, z), V(SHIFT + x, top, z), V(SHIFT + x, 88, z)], 1.7, time, 260));
  next.add(two.group, four.sign, ...wires.map((c) => c.mesh));
  group.add(one.group, fading(next, () => more));
  let act: Act | null = null, clock = 0, shown = 0, more = 0;
  const move = (dt: number) => {
    clock += dt;
    const c = clock % act!.every, second = c > act!.on && c < act!.off ? 1 : 0;
    calls.forEach(({ l, d }, i) => { l.on.value += ((i ? second : 1) - l.on.value) * Math.min(1, dt * 9); d.set(l.on.value); });
    one.step(calls[0].l.on.value, calls[1].l.on.value, dt);
    two.step(wires[0].step(one.out.on.value, dt), wires[1].step(one.out.on.value, dt), dt);
    four.set(two.out.on.value);
  };
  return {
    group: fading(group, (level) => shown * onStage(level)), one, two,
    marks: { middle: mark(group, V(14, 63, 0)), both: mark(group, V(108, 58, 0)), wire: mark(group, V(NODE + 66, top, z)) },
    play(name: CrewAct | null) {
      act = name && ACTS[name];
      if (!act) return;
      // Zawsze ten sam początek: grupka od nowa dochodzi do stanu, od którego zaczyna się krok.
      for (clock = -4; clock < act.from;) move(1 / 30);
    },
    tick(dt: number) {
      shown = toward(shown, act ? 1 : 0, dt * 4);
      more = toward(more, act?.next ? 1 : 0, dt * 4);
      if (act) move(dt);
    },
  };
}
