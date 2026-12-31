import * as THREE from 'three';
import { mark, V } from '../../playground/objects/shapes';
import { matter } from '../matter';
import { beat, PLACE, type Vec } from './ksztalt';

/**
 * Cztery zastawki serca, widoczne w przekroju. Płatek ma stałą długość i zawias na brzegu: liczymy, pod jakim kątem biegnie każdy
 * jego kawałek, i układamy je jeden za drugim. Dzięki temu płatek wygina się jak tkanina, a nie rozciąga jak guma.
 */
interface Plan {
  /** Środek otworu, kierunek, w którym ma płynąć krew, i bok na ekranie; promień otworu. */
  at: Vec; way: Vec; r: number;
  /** Kąty płatka od brzegu do końca: 0 = w poprzek otworu, 90° = wzdłuż krwi. */
  shut: (k: number) => number; open: (k: number) => number;
  color: string; color2: string;
  /** Brodawki, z których wychodzą linki: dla lewego i prawego płatka. */
  pegs?: [Vec, Vec];
}
const ACROSS = 13, ALONG = 22, THICK = 0.0085;
const ease = (x: number) => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t); };

const PLANS: Record<'mitral' | 'tricuspid' | 'aortic' | 'pulmonary', Plan> = {
  mitral: { at: PLACE.mitral, way: V(0.16, -0.98, 0), r: 0.138, shut: (k) => -0.35 + 0.5 * k + 1.42 * ease((k - 0.6) / 0.3), open: (k) => 1.18 + 0.5 * ease(k * 1.6) - 0.1 * k, color: '#f0c9b4', color2: '#e2a08c', pegs: [V(0.32, -0.232, -0.046), V(0.464, -0.196, -0.043)] },
  tricuspid: { at: PLACE.tricuspid, way: V(0.36, -0.93, 0.05), r: 0.146, shut: (k) => -0.35 + 0.5 * k + 1.42 * ease((k - 0.6) / 0.3), open: (k) => 1.18 + 0.5 * ease(k * 1.6) - 0.1 * k, color: '#e6c3c4', color2: '#c98f9c', pegs: [V(-0.212, -0.214, -0.043), V(-0.066, -0.264, -0.043)] },
  aortic: { at: PLACE.aortic, way: V(-0.22, 0.97, -0.08), r: 0.09, shut: (k) => -0.95 + 2.45 * ease(k * 1.12), open: (k) => 1.38 + 0.12 * Math.sin(k * Math.PI), color: '#f3d3c0', color2: '#e6ac9a' },
  pulmonary: { at: PLACE.pulmonary, way: V(0.2, 0.96, -0.05), r: 0.094, shut: (k) => -0.95 + 2.45 * ease(k * 1.12), open: (k) => 1.38 + 0.12 * Math.sin(k * Math.PI), color: '#e2cbd8', color2: '#b995b0' },
};
export type Door = keyof typeof PLANS;

function valve(plan: Plan) {
  const way = plan.way.clone().normalize(), back = V(0, 0, -1).addScaledVector(way, way.z).normalize(), side = back.clone().cross(way).normalize();
  if (side.x < 0) side.negate();
  // Dwa widoczne płatki; każdy to cienka płyta, czyli wierzch i spód zszyte brzegiem.
  const row = ALONG + 1, sheet = row * (ACROSS + 1), count = sheet * 4;
  const pos = new Float32Array(count * 3), index: number[] = [];
  for (let leaf = 0; leaf < 2; leaf++) for (const face of [0, 1]) {
    const o = (leaf * 2 + face) * sheet;
    for (let c = 0; c < ACROSS; c++) for (let s = 0; s < ALONG; s++) {
      const a = o + c * row + s, b = a + 1, d = a + row, e = d + 1;
      if (face === leaf) index.push(a, b, d, b, e, d); else index.push(a, d, b, b, d, e);
    }
    if (face) continue;
    const rim = (a: number, b: number, flip: boolean) => { const p = o + a, q = o + b, u = p + sheet, w = q + sheet; if (flip) index.push(p, u, q, q, u, w); else index.push(p, q, u, q, w, u); };
    for (let s = 0; s < ALONG; s++) rim(s, s + 1, leaf === 0);
    for (let c = 0; c < ACROSS; c++) rim(c * row + ALONG, (c + 1) * row + ALONG, leaf === 1);
  }
  const g = new THREE.BufferGeometry(), at = new THREE.BufferAttribute(pos, 3);
  at.setUsage(THREE.DynamicDrawUsage);
  g.setAttribute('position', at);
  g.setIndex(index);
  const mesh = new THREE.Mesh(g, matter({
    color: plan.color, side: THREE.DoubleSide, roughness: 0.4, wet: 0.6, rim: '#7a2a22', rimPower: 1.8, head: `const vec3 LOW = vec3(${new THREE.Color(plan.color2).toArray().map((n) => n.toFixed(3))});`,
    tint: 'vec3 tint(vec3 p, vec3 c, float px) { return mix(c, LOW, 0.5 + 0.5 * fbm(p * vec3(38.0, 20.0, 60.0), 3, px * 60.0)); }',
    relief: 'float relief(vec3 p, float px) { return 0.0022 * fbm(p * vec3(60.0, 26.0, 60.0), 3, px * 60.0); }',
  }));
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.frustumCulled = false;

  // Stała długość każdego paska: tyle, żeby po zamknięciu sięgnął dokładnie do środka.
  let reach = 0;
  for (let s = 0; s < ALONG; s++) reach += Math.cos(plan.shut((s + 0.5) / ALONG)) / ALONG;
  const strips = Array.from({ length: ACROSS + 1 }, (_, c) => {
    // Od samego cięcia (0) do tylnego brzegu otworu.
    const a = (c / ACROSS) * (Math.PI / 2) * 0.97, half = Math.cos(a) * plan.r;
    return { deep: Math.sin(a) * plan.r, half, long: Math.hypot(half, plan.r * 0.2) / reach };
  });
  const p = V(0, 0, 0), q = V(0, 0, 0), n = V(0, 0, 0), dir = V(0, 0, 0);
  /** Końce linek na płatkach: [płatek][linka]. */
  const tips: Vec[][] = [0, 1].map(() => Array.from({ length: 6 }, () => V(0, 0, 0)));
  const PICK: [number, number][] = [[1, 1], [3, 1], [6, 1], [9, 0.96], [2, 0.74], [5, 0.76]];
  const set = (open: number, v: number, a: number, flutter: number) => {
    for (let leaf = 0; leaf < 2; leaf++) {
      const sign = leaf ? 1 : -1;
      strips.forEach((strip, c) => {
        beat(p.copy(plan.at).addScaledVector(back, strip.deep).addScaledVector(side, sign * strip.half), v, a, q);
        const step = strip.long / ALONG;
        for (let s = 0; s <= ALONG; s++) {
          const k = Math.min(1, (s + 0.5) / ALONG);
          // Koniec płatka spóźnia się za nasadą, jak żagiel.
          const o = ease(open * 1.35 - 0.35 * k), turn = plan.shut(k) + (plan.open(k) - plan.shut(k)) * o + flutter * o * k * Math.sin(k * 5 + leaf * 2 + c * 0.25);
          dir.copy(side).multiplyScalar(-sign * Math.cos(turn)).addScaledVector(way, Math.sin(turn));
          n.copy(side).multiplyScalar(sign * Math.sin(turn)).addScaledVector(way, Math.cos(turn));
          const w = THICK * (1 - 0.45 * k) * (0.6 + 0.4 * Math.sin(Math.PI * Math.min(1, k * 1.4))), i = leaf * 2 * sheet + c * row + s;
          // Przy zamknięciu płatki stykają się bokami, a nie wchodzą w siebie.
          const gap = sign * THICK * 0.42 * k;
          at.setXYZ(i, q.x + n.x * w + side.x * gap, q.y + n.y * w + side.y * gap, q.z + n.z * w + side.z * gap);
          at.setXYZ(i + sheet, q.x - n.x * w + side.x * gap, q.y - n.y * w + side.y * gap, q.z - n.z * w + side.z * gap);
          PICK.forEach(([col, part], t) => { if (col === c && s === Math.round(part * ALONG)) tips[leaf][t].copy(q); });
          if (s < ALONG) q.addScaledVector(dir, step);
        }
      });
    }
    at.needsUpdate = true;
    g.computeVertexNormals();
  };
  return { mesh, set, tips, plan };
}

export function valves() {
  const group = new THREE.Group();
  const all = Object.fromEntries((Object.keys(PLANS) as Door[]).map((k) => [k, valve(PLANS[k])])) as Record<Door, ReturnType<typeof valve>>;
  for (const v of Object.values(all)) group.add(v.mesh);

  // --- linki: napięte, gdy zastawka jest zamknięta, a luźne, gdy otwarta ---
  const SEG = 6, corded = [all.mitral, all.tricuspid], total = corded.length * 2 * 6;
  for (const v of corded) v.set(0, 1, 0, 0);
  const cords = corded.flatMap((v) => [0, 1].flatMap((leaf) => v.tips[leaf].map((tip, i) => {
    const peg = v.plan.pegs![leaf], foot = peg.clone().add(V((i % 3 - 1) * 0.011, 0.004 * (i % 2), -0.006 * (i % 4) + 0.006));
    const low = beat(foot, 1, 0, V(0, 0, 0));
    return { tip, foot, long: low.distanceTo(tip) * 1.0015, bow: V(leaf ? 1 : -1, 0, -0.4).normalize() };
  })));
  const mesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 1, 8, 1, true), matter({ color: '#f6e4d2', roughness: 0.35, wet: 0.5, rim: '#8a4a3a' }), total * SEG);
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  group.add(mesh);
  const m = new THREE.Matrix4(), turn = new THREE.Quaternion(), up = V(0, 1, 0), size = V(1, 1, 1), a = V(0, 0, 0), b = V(0, 0, 0), foot = V(0, 0, 0), d = V(0, 0, 0);
  const point = (c: (typeof cords)[number], k: number, sag: number, out: Vec) => out.lerpVectors(foot, c.tip, k).addScaledVector(c.bow, sag * 4 * k * (1 - k));
  const lines = (v: number, at: number) => {
    cords.forEach((c, i) => {
      beat(c.foot, v, at, foot);
      const l = foot.distanceTo(c.tip), sag = l < c.long ? Math.min(0.05, Math.sqrt((c.long - l) * l * 0.375)) * 0.8 : 0;
      point(c, 0, sag, a);
      for (let s = 0; s < SEG; s++) {
        point(c, (s + 1) / SEG, sag, b);
        d.subVectors(b, a);
        const len = d.length();
        // Linka rozszerza się tam, gdzie wrasta w płatek i w mięsień.
        const r = 0.0021 + 0.0022 * (2 * ((s + 0.5) / SEG) - 1) ** 4;
        mesh.setMatrixAt(i * SEG + s, m.compose(a.clone().addScaledVector(d, 0.5), turn.setFromUnitVectors(up, d.divideScalar(len || 1)), size.set(r, len * 1.06, r)));
        a.copy(b);
      }
    });
    mesh.instanceMatrix.needsUpdate = true;
  };

  const marks = {
    left: mark(group, PLACE.mitral), leaf: mark(group, PLACE.mitral), cord: mark(group, V(0, 0, 0)), peg: mark(group, V(0, 0, 0)),
    out: mark(group, PLACE.aortic), lung: mark(group, PLACE.pulmonary), right: mark(group, PLACE.tricuspid),
  };
  return {
    group, marks,
    /** `door`: jak szeroko otwarte są drzwi przedsionków, `exit`: wyjścia do tętnic (0–1). */
    tick(door: number, exit: number, v: number, a: number, t: number) {
      const wave = 0.05 * Math.sin(t * 9);
      all.mitral.set(door, v, a, wave);
      all.tricuspid.set(door, v, a, wave);
      all.aortic.set(exit, v, a, wave);
      all.pulmonary.set(exit, v, a, wave);
      lines(v, a);
      beat(PLACE.mitral, v, a, marks.left.position);
      beat(PLACE.tricuspid, v, a, marks.right.position);
      beat(PLACE.aortic, v, a, marks.out.position);
      beat(PLACE.pulmonary, v, a, marks.lung.position);
      marks.leaf.position.lerpVectors(marks.left.position, all.mitral.tips[1][1], 0.75);
      beat(cords[7].foot, v, a, foot);
      marks.cord.position.lerpVectors(foot, all.mitral.tips[1][1], 0.5);
      marks.peg.position.copy(foot).add(V(0.02, -0.06, 0.02));
    },
  };
}
