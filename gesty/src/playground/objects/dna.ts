import * as THREE from 'three';
import backbone from './backbone.json' with { type: 'json' };
import { AMBER, around, between, type Body, cloud, fading, ICE, lines, mark, PAPER, solid, tube, V } from './shapes';

/**
 * DNA w formie B zbudowane z atomów. Zasady mają standardowe współrzędne par (układ odniesienia
 * Olsona i in., 2001), a szkielet jest policzony z długości wiązań, kątów i skrętów formy B.
 * Poziomy: 1. podwójna helisa, 2. kilka par z atomami, 3. jedna para G≡C z wodorami.
 */
type Element = 'C' | 'N' | 'O' | 'P' | 'H';
type Atom = [name: string, x: number, y: number];
export const BASES: Record<string, { atoms: Atom[]; rings: string[][]; bonds: [string, string][]; hydrogens: [string, number, number][] }> = {
  A: {
    atoms: [["C1'", -2.479, 5.346], ['N9', -1.291, 4.498], ['C8', 0.024, 4.897], ['N7', 0.877, 3.902], ['C5', 0.071, 2.771], ['C6', 0.369, 1.398], ['N6', 1.611, 0.909], ['N1', -0.668, 0.532], ['C2', -1.912, 1.023], ['N3', -2.32, 2.29], ['C4', -1.267, 3.124]],
    rings: [['N9', 'C8', 'N7', 'C5', 'C4'], ['C4', 'C5', 'C6', 'N1', 'C2', 'N3']],
    bonds: [["C1'", 'N9'], ['C6', 'N6']], hydrogens: [],
  },
  G: {
    atoms: [["C1'", -2.477, 5.399], ['N9', -1.289, 4.551], ['C8', 0.023, 4.962], ['N7', 0.87, 3.969], ['C5', 0.071, 2.833], ['C6', 0.424, 1.46], ['O6', 1.554, 0.955], ['N1', -0.7, 0.641], ['C2', -1.999, 1.087], ['N2', -2.949, 0.139], ['N3', -2.342, 2.364], ['C4', -1.265, 3.177]],
    rings: [['N9', 'C8', 'N7', 'C5', 'C4'], ['C4', 'C5', 'C6', 'N1', 'C2', 'N3']],
    bonds: [["C1'", 'N9'], ['C6', 'O6'], ['C2', 'N2']],
    hydrogens: [['C8', 0.3, 5.99], ['N1', -0.6, -0.36], ['N2', -2.85, -0.86], ['N2', -3.89, 0.48]],
  },
  T: {
    atoms: [["C1'", -2.481, 5.354], ['N1', -1.284, 4.5], ['C2', -1.462, 3.135], ['O2', -2.562, 2.608], ['N3', -0.298, 2.407], ['C4', 0.994, 2.897], ['O4', 1.944, 2.119], ['C5', 1.106, 4.338], ['C7', 2.466, 4.961], ['C6', -0.024, 5.057]],
    rings: [['N1', 'C2', 'N3', 'C4', 'C5', 'C6']],
    bonds: [["C1'", 'N1'], ['C2', 'O2'], ['C4', 'O4'], ['C5', 'C7']], hydrogens: [],
  },
  C: {
    atoms: [["C1'", -2.477, 5.402], ['N1', -1.285, 4.542], ['C2', -1.472, 3.158], ['O2', -2.628, 2.709], ['N3', -0.391, 2.344], ['C4', 0.837, 2.868], ['N4', 1.875, 2.027], ['C5', 1.056, 4.275], ['C6', -0.023, 5.068]],
    rings: [['N1', 'C2', 'N3', 'C4', 'C5', 'C6']],
    bonds: [["C1'", 'N1'], ['C2', 'O2'], ['C4', 'N4']],
    hydrogens: [['N4', 1.77, 1.03], ['N4', 2.79, 2.42], ['C5', 2.06, 4.67], ['C6', 0.09, 6.14]],
  },
};
export const SUGAR: [string, string][] = [
  ['P', 'OP1'], ['P', 'OP2'], ['P', "O5'"], ["O5'", "C5'"], ["C5'", "C4'"], ["C4'", "O4'"], ["C4'", "C3'"],
  ["C3'", "O3'"], ["C3'", "C2'"], ["C2'", "C1'"], ["C1'", "O4'"],
];
/** Wiązania wodorowe: atom pierwszej zasady (puryny) i drugiej. */
export const HYDROGEN: Record<string, [string, string][]> = { A: [['N6', 'O4'], ['N1', 'N3']], G: [['O6', 'N4'], ['N1', 'N3'], ['N2', 'O2']] };

const ORDER = 'ATCGCGAATTCGCGATGC';
const MATE: Record<string, string> = { A: 'T', T: 'A', G: 'C', C: 'G' };
const TWIST = (34.5 * Math.PI) / 180;
const RISE = 3.38;
/** Ångströmy na jednostki sceny. */
const A = 0.0385;
const MIDDLE = (ORDER.length - 1) / 2;
/** Pary pokazane z atomami i ta jedna, do której wchodzimy na trzecim poziomie. */
const DETAIL = [6, 12] as const;
const PAIR = 10;

const PAINT: Record<Element, string> = { C: '#6f7c8c', N: '#4b86ff', O: '#ff4a3d', P: '#ffa02e', H: '#f3f6fa' };
const SIZE: Record<Element, number> = { C: 0.4, N: 0.39, O: 0.38, P: 0.52, H: 0.24 };
const TINT: Record<string, THREE.Color> = {
  A: new THREE.Color('#ff6b4a'), T: new THREE.Color('#ffc24d'), G: new THREE.Color('#4fb8ff'), C: new THREE.Color('#5af0b0'),
};

/** Z układu pary zasad do obiektu: oś helisy pionowo. Druga nić to obrót o 180° wokół osi x, stąd biegnie przeciwnie. */
function put(x: number, y: number, z: number, pair: number, strand: number): THREE.Vector3 {
  if (strand) { y = -y; z = -z; }
  const a = (pair - MIDDLE) * TWIST;
  const u = x * Math.cos(a) - y * Math.sin(a), v = x * Math.sin(a) + y * Math.cos(a);
  return V(u * A, (z + (pair - MIDDLE) * RISE) * A, -v * A);
}

interface Placed { el: Element; p: THREE.Vector3 }
interface Nucleotide { letter: string; atoms: Map<string, Placed> }

function nucleotide(letter: string, pair: number, strand: number): Nucleotide {
  const atoms = new Map<string, Placed>();
  for (const [n, x, y] of BASES[letter].atoms) atoms.set(n, { el: n[0] as Element, p: put(x, y, 0, pair, strand) });
  for (const [n, [x, y, z]] of Object.entries(backbone) as [string, number[]][]) atoms.set(n, { el: n[0] as Element, p: put(x, y, z, pair, strand) });
  return { letter, atoms };
}

/** Kulki i pałeczki; każda pałeczka jest w połowie w kolorze jednego, a w połowie drugiego atomu. */
function sticks(atoms: Placed[], bonds: [Placed, Placed][], size = 1): THREE.Group {
  const g = new THREE.Group();
  const paint = () => new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.38, metalness: 0.05 });
  const balls = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 22, 16), paint(), atoms.length);
  const m = new THREE.Matrix4(), none = new THREE.Quaternion(), q = new THREE.Quaternion(), c = new THREE.Color();
  atoms.forEach((a, i) => {
    balls.setMatrixAt(i, m.compose(a.p, none, V(1, 1, 1).multiplyScalar(SIZE[a.el] * A * size)));
    balls.setColorAt(i, c.set(PAINT[a.el]));
  });
  const rods = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 1, 10, 1, true), paint(), bonds.length * 2);
  bonds.forEach(([a, b], i) => {
    const half = a.p.clone().add(b.p).multiplyScalar(0.5);
    [[a, a.p, half], [b, half, b.p]].forEach(([own, from, to], k) => {
      const f = from as THREE.Vector3, d = (to as THREE.Vector3).clone().sub(f);
      q.setFromUnitVectors(V(0, 1, 0), d.clone().normalize());
      rods.setMatrixAt(i * 2 + k, m.compose(f.clone().addScaledVector(d, 0.5), q, V(0.13 * A * size, d.length(), 0.13 * A * size)));
      rods.setColorAt(i * 2 + k, c.set(PAINT[(own as Placed).el]));
    });
  });
  for (const o of [balls, rods]) { o.frustumCulled = false; g.add(o); }
  return g;
}

/** Przerywane, świecące wiązanie wodorowe. */
function dashes(pairs: [THREE.Vector3, THREE.Vector3][], n: number): THREE.Vector3[] {
  return pairs.flatMap(([a, b]) => Array.from({ length: n }, (_, i) => [a.clone().lerp(b, 0.16 + (i / n) * 0.7), a.clone().lerp(b, 0.16 + ((i + 0.55) / n) * 0.7)]).flat());
}

export function dna(): Body {
  const strands = [0, 1].map((s) => [...ORDER].map((letter, i) => nucleotide(s ? MATE[letter] : letter, i, s)));
  const get = (s: number, i: number, name: string) => strands[s][i].atoms.get(name)!;
  const hydrogenBonds = (i: number): [THREE.Vector3, THREE.Vector3][] => {
    const first = 'AG'.includes(ORDER[i]) ? 0 : 1;
    return HYDROGEN[strands[first][i].letter].map(([a, b]) => [get(first, i, a).p, get(1 - first, i, b).p]);
  };

  // --- poziom 1: helisa ---
  const helix = fading(new THREE.Group(), between(0, 1));
  const spine = [0, 1].map((s) => {
    const p = ORDER.split('').map((_, i) => get(s, i, 'P').p);
    return new THREE.CatmullRomCurve3(p);
  });
  const ribbons = spine.map((c) => solid(tube((t) => c.getPoint(t), 0.034), 0.9));
  const skins = spine.map((curve, s) => cloud(5200, (_i, r, p, c) => {
    const at = curve.getPoint(r());
    around(r, V(0, 0, 0), 1, p).normalize().multiplyScalar(0.036 + r() * 0.01).add(at);
    c.copy(s ? AMBER : ICE).lerp(PAPER, r() * 0.45);
  }, 3 + s));
  // Niciom zostaje delikatny ślad, gdy pokazują się atomy.
  const traces = spine.map((curve, s) => {
    const p = curve.getPoints(260);
    return fading(lines(p.slice(1).flatMap((q, i) => [p[i], q]), s ? AMBER : ICE, 0.4), between(1.7, 2.2));
  });
  const sugars: THREE.Vector3[] = [];
  const every: { p: THREE.Vector3; c: THREE.Color; s: number }[] = [];
  const outline: Record<string, THREE.Vector3[]> = { A: [], T: [], G: [], C: [] };
  const plates: Record<string, number[]> = { A: [], T: [], G: [], C: [] };
  strands.forEach((nucleotides, s) => nucleotides.forEach((n, i) => {
    const at = (name: string) => get(s, i, name).p;
    for (const ring of BASES[n.letter].rings) {
      const p = ring.map(at);
      p.forEach((q, k) => outline[n.letter].push(q, p[(k + 1) % p.length]));
      for (let k = 1; k < p.length - 1; k++) for (const v of [p[0], p[k], p[k + 1]]) plates[n.letter].push(...v.toArray());
    }
    for (const [name] of BASES[n.letter].atoms) every.push({ p: at(name), c: TINT[n.letter], s: 0.01 });
    // Pięciokąt cukru i jego połączenie z fosforanem oraz zasadą.
    const ring = ["C1'", "C2'", "C3'", "C4'", "O4'"].map(at);
    ring.forEach((q, k) => sugars.push(q, ring[(k + 1) % 5]));
    sugars.push(at("C4'"), at("C5'"), at("C5'"), at("O5'"), at("O5'"), at('P'), at("C1'"), at(BASES[n.letter].bonds[0][1]));
    every.push({ p: at('P'), c: AMBER, s: 0.03 });
  }));
  helix.add(...ribbons, ...skins, lines(sugars, PAPER, 0.42));
  for (const k of Object.keys(plates)) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(plates[k], 3));
    const m = new THREE.MeshBasicMaterial({ color: TINT[k], transparent: true, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending });
    m.userData.opacity = 0.4;
    helix.add(new THREE.Mesh(g, m), lines(outline[k], TINT[k], 0.9));
  }
  helix.add(lines(dashes([...ORDER].flatMap((_, i) => hydrogenBonds(i)), 3), PAPER, 0.9));
  helix.add(cloud(6500, (_i, r, p, c) => {
    const a = every[Math.floor(r() * every.length)];
    around(r, a.p, a.s, p);
    c.copy(a.c).lerp(PAPER, r() * 0.25);
  }, 11));

  // --- poziomy 2 i 3: atomy ---
  const model = (from: number, to: number, skip?: number) => {
    const atoms: Placed[] = [], bonds: [Placed, Placed][] = [];
    strands.forEach((nucleotides, s) => {
      for (let i = from; i <= to; i++) {
        if (i === skip) continue;
        const n = nucleotides[i];
        atoms.push(...n.atoms.values());
        const b = (x: string, y: string) => bonds.push([n.atoms.get(x)!, n.atoms.get(y)!]);
        for (const ring of BASES[n.letter].rings) ring.forEach((x, k) => b(x, ring[(k + 1) % ring.length]));
        for (const [x, y] of [...BASES[n.letter].bonds, ...SUGAR]) b(x, y);
        // Wiązanie do następnego nukleotydu: O3' tej nici z fosforem kolejnego.
        const next = s ? i - 1 : i + 1;
        if (next >= from && next <= to && next !== skip) bonds.push([n.atoms.get("O3'")!, get(s, next, 'P')]);
      }
    });
    return sticks(atoms, bonds);
  };
  const around6 = fading(model(DETAIL[0], DETAIL[1], PAIR), between(1.7, 2.1, 0));
  const joints: [Placed, Placed][] = [[get(0, PAIR - 1, "O3'"), get(0, PAIR, 'P')], [get(0, PAIR, "O3'"), get(0, PAIR + 1, 'P')], [get(1, PAIR + 1, "O3'"), get(1, PAIR, 'P')], [get(1, PAIR, "O3'"), get(1, PAIR - 1, 'P')]];
  const jointSticks = fading(sticks([], joints), between(1.7, 2.1));
  const one = fading(model(PAIR, PAIR), between(1.7, 3));
  const glowBonds = fading(lines(dashes(Array.from({ length: DETAIL[1] - DETAIL[0] + 1 }, (_, k) => DETAIL[0] + k).filter((i) => i !== PAIR).flatMap(hydrogenBonds), 5), PAPER, 0.95), between(1.7, 2.1));
  const mainBonds = fading(lines(dashes(hydrogenBonds(PAIR), 6), new THREE.Color('#9fe8ff'), 1), between(1.7, 3));
  const hAtoms: Placed[] = [], hBonds: [Placed, Placed][] = [];
  for (const s of [0, 1]) for (const [to, x, y] of BASES[strands[s][PAIR].letter].hydrogens) {
    const h: Placed = { el: 'H', p: put(x, y, 0, PAIR, s) };
    hAtoms.push(h);
    hBonds.push([get(s, PAIR, to), h]);
  }
  const hydrogens = fading(sticks(hAtoms, hBonds), between(2.7, 3));

  const root = new THREE.Group();
  root.add(helix, ...traces, around6, jointSticks, one, glowBonds, mainBonds, hydrogens);

  const middle = mark(root, V(0, ((DETAIL[0] + DETAIL[1]) / 2 - MIDDLE) * RISE * A, 0));
  const pair = mark(root, V(0, (PAIR - MIDDLE) * RISE * A, 0));
  const first = 'AG'.includes(ORDER[PAIR]) ? 0 : 1;
  const at = (s: number, name: string, i = PAIR) => mark(root, get(s, i, name).p);
  /** Punkt w bruździe: po stronie dużej (+x) albo małej (−x) krawędzi pary zasad. */
  const groove = (x: number, i: number) => mark(root, put(x, 0, 0, i, 0));
  const ringOf = (s: number) => {
    const p = BASES[strands[s][PAIR].letter].rings.at(-1)!.map((n) => get(s, PAIR, n).p);
    return mark(root, p.reduce((a, b) => a.add(b), V(0, 0, 0)).divideScalar(p.length));
  };
  const bond = hydrogenBonds(PAIR)[0];
  // Na parę patrzymy z góry i trochę z boku, wzdłuż osi helisy.
  const tilt = put(-1, 0, 0, PAIR, 0).sub(put(0, 0, 0, PAIR, 0)).normalize().multiplyScalar(0.45).add(V(0, 1, 0)).normalize();
  return {
    root,
    levels: [
      {
        name: 'PODWÓJNA HELISA', note: 'forma B, 10,4 pary na obrót · szerokość 2 nanometry', anchor: root, radius: 1.18,
        labels: [
          { text: 'nić 5′→3′', at: at(0, 'P', 15) }, { text: 'nić 3′→5′, przeciwny kierunek', at: at(1, 'P', 3) },
          { text: 'bruzda większa', at: groove(8, 12) }, { text: 'bruzda mniejsza', at: groove(-8, 5) },
        ],
      },
      {
        name: 'NUKLEOTYDY', note: '7 par zasad atom po atomie · 2,4 nanometra wysokości', anchor: middle, radius: 0.56,
        labels: [
          { text: 'fosforan', at: at(0, 'P', 11) }, { text: 'deoksyryboza (cukier)', at: at(0, "C4'", 8) },
          { text: 'para zasad A–T: 2 wiązania', at: mark(root, hydrogenBonds(8)[0][0]) }, { text: 'para zasad G–C: 3 wiązania', at: mark(root, hydrogenBonds(11)[0][0]) },
        ],
      },
      {
        name: 'PARA ZASAD G≡C', note: 'węgiel szary, azot niebieski, tlen czerwony, fosfor pomarańczowy, wodór biały', anchor: pair, radius: 0.4, view: tilt,
        labels: [
          { text: 'guanina', at: ringOf(first) }, { text: 'cytozyna', at: ringOf(1 - first) },
          { text: 'wiązanie wodorowe', at: mark(root, bond[0].clone().lerp(bond[1], 0.5)) },
          { text: 'deoksyryboza', at: at(first, "C3'") }, { text: 'fosforan', at: at(1 - first, 'P') },
        ],
      },
    ],
  };
}
