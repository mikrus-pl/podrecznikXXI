import * as THREE from 'three';
import { fading, mark, rng, V } from '../../playground/objects/shapes';
import { matter, veil } from '../matter';
import { along, copies, type Copy, shuffle, sparse, weld } from '../mesh';
import { type Bead, helix, molecule } from '../molecule';
import { COLD, ghost, ring, stream, WARM } from '../znaki';
import type { Act } from './pokaz';

/**
 * Łapacz światła, czyli rodopsyna, w błonie krążka. Długości w nanometrach, światło biegnie w stronę +X, cięcie w z = 0.
 * W środku siedzi retinal: zgięty haczyk, który po trafieniu światłem się prostuje i rozpycha białko od środka.
 */
type Vec = THREE.Vector3;
const { min, max, PI, cos, sin } = Math;
const ease = (x: number) => { const t = min(1, max(0, x)); return t * t * (3 - 2 * t); };
const THICK = 2.05;
/** Co ile sekund światło trafia w haczyk. */
const CYCLE = 9.5;

/** Siedem helis wokół kieszeni na haczyk i pętle, które je łączą. */
function protein(seed: number): Bead[] {
  const r = rng(seed), out: Bead[] = [], ends: [Vec, Vec][] = [];
  for (let k = 0; k < 7; k++) {
    const a = (k / 7) * PI * 2 + 0.45, y = cos(a) * 1.72, z = sin(a) * 1.3, l = 2.55 + r() * 0.35, ty = (r() - 0.5) * 0.5, tz = (r() - 0.5) * 0.4;
    const p = V(-l - 0.25, y - ty, z - tz), q = V(l - 0.15, y + ty, z + tz);
    out.push(...helix(p, q, 0.31, k * 1.3));
    ends.push([p, q]);
  }
  for (let k = 0; k < 7; k++) {
    const side = k % 2, a = ends[k][side], b = ends[(k + 1) % 7][side], mid = a.clone().lerp(b, 0.5).add(V(side ? 0.75 : -0.75, 0, 0));
    for (let i = 0; i <= 7; i++) { const t = i / 7, p = a.clone().multiplyScalar((1 - t) ** 2).addScaledVector(mid, 2 * t * (1 - t)).addScaledVector(b, t * t); out.push({ p, r: 0.3 + 0.05 * sin(i * 2.1) }); }
  }
  return out;
}

export function catcher(act: Act) {
  const group = new THREE.Group(), r = rng(9);
  const on = { value: 0 }, time = { value: 0 };

  // --- białka: jedno rozcięte, reszta cała ---
  const paint = { color: '#a85fae', roughness: 0.42, wet: 0.45, rim: '#4a1a52' };
  const hero = new THREE.Mesh(molecule(protein(3), 0.2), matter({
    ...paint, side: THREE.DoubleSide, inside: '#5d3566', uniforms: { uOn: on }, moveStep: 0.05,
    keep: 'float keep(vec3 p) { return 0.12 - p.z; }',
    // Wyprostowany haczyk odpycha dolną część białka.
    move: 'vec3 move(vec3 p) { return vec3(0.0, -0.75 * uOn * smoothstep(-0.5, -1.7, p.y) * smoothstep(1.6, -2.6, p.x), 0.0); }',
    tint: 'vec3 tint(vec3 p, vec3 c, float px) { return mix(c, vec3(0.86, 0.47, 0.16) * (gl_FrontFacing ? 1.0 : 0.5), uOn * 0.8) * (1.0 + 0.18 * fbm(p * 1.6, 2, px * 1.6)); }',
    shine: 'vec3 shine(vec3 p, vec3 c) { return vec3(1.0, 0.6, 0.18) * uOn * 0.42 * smoothstep(-1.4, -3.6, p.x); }',
  }));
  group.add(hero);
  const SHEETS = [{ x: 0, turn: 1 }, { x: 7.6, turn: -1 }, { x: -13.5, turn: -1 }, { x: -21.1, turn: 1 }, { x: 21, turn: 1 }, { x: 28.6, turn: -1 }];
  const taken: { x: number; y: number; z: number }[] = [{ x: 0, y: 0, z: 0 }], crowd: Copy[][] = [[], []];
  for (const s of SHEETS) for (let i = 0; i < 260; i++) {
    const p = { x: s.x, y: (r() * 2 - 1) * 19, z: -1.9 - r() * 10 };
    if (taken.some((q) => q.x === p.x && (q.y - p.y) ** 2 + (q.z - p.z) ** 2 < 19)) continue;
    taken.push(p);
    const turn = new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), r() * 6.28);
    if (s.turn < 0) turn.multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), PI));
    crowd[taken.length % 2].push({ at: V(p.x, p.y, p.z), turn, color: new THREE.Color('#ffffff').offsetHSL(0, 0, -r() * 0.16) });
  }
  crowd.forEach((list, i) => group.add(copies(molecule(protein(20 + i), 0.3), matter({ ...paint, tint: 'vec3 tint(vec3 p, vec3 c, float px) { return c * (1.0 + 0.18 * fbm(p * 1.6, 2, px * 1.6)); }' }), list)));

  // --- błona: dwie warstwy cząsteczek tłuszczu ---
  const heads: Copy[] = [], tails: Copy[] = [], up = V(0, 1, 0);
  for (const s of SHEETS) for (let j = -30; j <= 30; j++) for (let k = 0; k < 17; k++) {
    const y = j * 0.82 + (k % 2) * 0.41 + (r() - 0.5) * 0.16, z = -k * 0.71 - 0.1;
    if (taken.some((q, i) => q.x === s.x && ((q.y - y) / 1.18) ** 2 + (q.z - z) ** 2 < (i ? 6 : 9.6))) continue;
    for (const f of [-1, 1]) {
      heads.push({ at: V(s.x + f * (THICK + (r() - 0.5) * 0.22), y, z), size: 0.37 + r() * 0.05 });
      if (k < 6) for (const d of [-0.16, 0.16]) { const a = V(s.x + f * (THICK - 0.3), y + d, z), b = V(s.x + f * 0.12, y + d * 1.4 + (r() - 0.5) * 0.35, z + (r() - 0.5) * 0.3), v = b.clone().sub(a); tails.push({ at: a.clone().addScaledVector(v, 0.5), turn: new THREE.Quaternion().setFromUnitVectors(up, v.clone().normalize()), size: V(1, v.length(), 1) }); }
    }
  }
  shuffle(heads); shuffle(tails, 5);
  group.add(
    copies(new THREE.IcosahedronGeometry(1, 2), matter({ color: '#d9c49a', roughness: 0.5, wet: 0.3, rim: '#4a3a1a' }), heads),
    sparse(copies(new THREE.CylinderGeometry(0.115, 0.09, 1, 8), matter({ color: '#b39d70', roughness: 0.55 }), tails)),
  );
  group.traverse((o) => { o.castShadow = o.receiveShadow = true; });

  // --- haczyk (retinal): pierścień i łańcuch z jednym zgięciem ---
  const LINKS = 9, RING = 6, ATOMS = LINKS + 1 + RING, STEP = 0.34;
  const gold = () => matter({ color: '#ffa03c', roughness: 0.3, wet: 0.5, uniforms: { uOn: on }, shine: 'vec3 shine(vec3 p, vec3 c) { return c * (0.25 + 0.3 * uOn); }' });
  const balls = new THREE.InstancedMesh(new THREE.SphereGeometry(0.2, 28, 20), gold(), ATOMS), rods = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.11, 0.11, 1, 14, 1, true), gold(), ATOMS);
  for (const o of [balls, rods]) { o.frustumCulled = false; o.castShadow = o.receiveShadow = true; group.add(o); }
  const pts = Array.from({ length: ATOMS }, () => V(0, 0, -0.12)), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), one = V(1, 1, 1), none = new THREE.Quaternion(), d = V(0, 0, 0), mid = V(0, 0, 0);
  const bendAt = mark(group, V(0, 0, 0.1));
  const hook = (k: number) => {
    let x = 0.42, y = 1.8;
    // Kąt 0 = prosto w dół; zgięcie w połowie odchyla resztę w stronę, z której przychodzi światło.
    const bend = 1.5 * (1 - k);
    for (let i = 0; i <= LINKS; i++) {
      pts[i].set(x, y, -0.12);
      const a = (i % 2 ? 0.5 : -0.5) + (i >= 5 ? bend : 0);
      if (i < LINKS) { x -= sin(a) * STEP; y -= cos(a) * STEP; }
    }
    const a = bend, cx = x - sin(a) * STEP * 1.05, cy = y - cos(a) * STEP * 1.05;
    for (let i = 0; i < RING; i++) { const t = -a + PI / 2 + (i / RING) * PI * 2; pts[LINKS + 1 + i].set(cx + cos(t) * STEP, cy + sin(t) * STEP, -0.12); }
    pts.forEach((p, i) => {
      balls.setMatrixAt(i, m4.compose(p, none, one));
      const to = i < LINKS ? pts[i + 1] : i === LINKS ? pts[LINKS + 1] : pts[i === ATOMS - 1 ? LINKS + 1 : i + 1];
      d.subVectors(to, p);
      const l = max(1e-4, d.length());
      rods.setMatrixAt(i, m4.compose(mid.addVectors(p, to).multiplyScalar(0.5), q.setFromUnitVectors(up, d.divideScalar(l)), one.set(1, l, 1)));
      one.set(1, 1, 1);
    });
    balls.instanceMatrix.needsUpdate = rods.instanceMatrix.needsUpdate = true;
    bendAt.position.copy(pts[5]).setZ(0.1);
  };

  // --- pokaz: zarys zgiętego haczyka zostaje, żeby było widać, co się zmieniło; potem rusza wiadomość ---
  let clock = 0;
  const { czeka, trafienie } = act.beats, seen = () => trafienie.on * ease((trafienie.clock % CYCLE - 2.2) / 0.3) * (1 - ease((trafienie.clock % CYCLE - 7.3) / 0.4));
  hook(0);
  const shape = pts.flatMap((p, i) => {
    const to = i < LINKS ? pts[i + 1] : i === LINKS ? pts[LINKS + 1] : pts[i === ATOMS - 1 ? LINKS + 1 : i + 1], v = to.clone().sub(p);
    return [new THREE.SphereGeometry(0.2, 16, 12).translate(p.x, p.y, p.z), new THREE.CylinderGeometry(0.11, 0.11, v.length(), 10, 1, true).applyQuaternion(along(v)).translate(p.x + v.x / 2, p.y + v.y / 2, p.z)];
  });
  const before = mark(group, pts[LINKS + 3].clone().setZ(0.1)), after = mark(group, V(0, 0, 0));
  group.add(fading(ghost(weld(shape), COLD, 0.9), seen));
  const news = fading(stream([V(-2.9, -1.9, 0.6), V(-5.5, -2.5, 0.8), V(-9.5, -2.7, 0.8)], { color: WARM, width: 0.17, time, speed: 1.1 }), seen);
  const wait = fading(ring(1.5, WARM, time), () => czeka.on), bang = fading(ring(2.1, WARM, time, { pulse: 1.2, over: true }), () => (trafienie.clock % CYCLE > 2 && trafienie.clock % CYCLE < 3.6 ? trafienie.on : 0));
  wait.position.set(-0.42, 0.92, 0.4);
  group.add(news, wait, bang);

  // --- porcja światła: smuga z falą w środku ---
  const beam = veil(new THREE.PlaneGeometry(9, 2.4), { add: true, side: THREE.DoubleSide, fragment: `
    varying vec3 vAt, vN, vV; uniform float uFade, uTime;
    void main() {
      float e = exp(-vAt.x * vAt.x * 0.16), y = 0.5 * sin(vAt.x * 4.2 - uTime * 5.0) * e, l = (vAt.y - y) / 0.09;
      gl_FragColor = vec4(vec3(1.0, 0.93, 0.62) * 2.3, uFade * e * (exp(-l * l) + 0.16 * exp(-vAt.y * vAt.y * 3.0)));
    }` });
  beam.position.z = 0.9;
  beam.renderOrder = 9;
  const holder = new THREE.Group();
  holder.add(beam);
  group.add(holder);
  const pop = veil(new THREE.SphereGeometry(1, 24, 16), { add: true, uniforms: { uPop: { value: 0 } }, fragment: `
    varying vec3 vAt, vN, vV; uniform float uFade, uPop;
    void main() { float g = max(0.0, abs(dot(normalize(vN), normalize(vV)))); gl_FragColor = vec4(vec3(1.0, 0.85, 0.5) * 1.6, g * g * g * uPop * uFade); }` });
  pop.renderOrder = 10;
  group.add(pop);

  const says = { hook: 'haczyk w oku czeka na światło' };
  return {
    group, says,
    is: { struck: () => seen() > 0.5 },
    marks: { center: mark(group, V(-0.6, 0, 0)), hook: bendAt, body: mark(group, V(0.6, 1.95, 0.05)), membrane: mark(group, V(2.05, -7.2, 0.35)), out: mark(group, V(-3.0, -1.75, 0.1)), other: mark(group, V(7.6, 5.5, -1)), light: mark(group, V(-8, 0.3, 0.9)), before, after, wall: mark(group, V(2.05, -4.1, 0.35)), shell: mark(group, V(2.35, -0.15, 0.1)) },
    tick(t: number, level: number, dt: number) {
      if (level < 3.3) return;
      clock = act.scene ? act.beats[act.scene].clock : clock + dt;
      time.value = t;
      const f = act.scene === 'czeka' ? -1 : clock % CYCLE, k = f < 0 ? 0 : ease((f - 2.05) / 0.45) * (1 - ease((f - 7.6) / 1.3));
      // Tuż po trafieniu haczyk przeskakuje i jeszcze chwilę drży.
      const shake = f > 2.4 && f < 7.4 ? 0.05 * Math.exp(-(f - 2.4) * 1.6) * sin((f - 2.4) * 16) : 0;
      on.value += (k - on.value) * min(1, dt * 14);
      hook(min(1.06, on.value + shake + 0.012 * sin(t * 1.9)));
      says.hook = on.value > 0.5 ? 'haczyk w oku trafiony światłem' : 'haczyk w oku czeka na światło';
      const go = f < 0 ? 0 : ease(f * 3) * (1 - ease((f - 1.98) / 0.12));
      holder.visible = go > 0.001;
      holder.position.set(-17 + 16.6 * min(1, max(0, f) / 2.05), pts[5].y, 0);
      holder.scale.set(1, max(0.001, go), 1);
      beam.material.uniforms.uTime.value = t;
      const b = f < 0 ? 0 : ease((f - 1.98) / 0.08) * (1 - ease((f - 2.1) / 0.7));
      pop.visible = b > 0.001;
      pop.material.uniforms.uPop.value = b;
      pop.position.copy(pts[5]).setZ(0.2);
      pop.scale.setScalar(0.5 + 1.6 * ease((f - 1.98) / 0.6));
      after.position.copy(pts[LINKS + 4]).setZ(0.1);
      bang.position.copy(pts[5]).setZ(0.4);
    },
  };
}
