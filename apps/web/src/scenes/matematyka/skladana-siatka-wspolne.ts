/**
 * Geometria składanych siatek (plik pomocniczy sceny `skladana-siatka` – bez `.scene`, więc nie jest sceną).
 *
 * Siatka = lista prostokątów na planie (x w prawo, y „do góry kartki”, lewy dolny róg + szerokość i wysokość).
 * Ściany stykające się bokiem łączy zawias. Z wybranej ściany-dna budujemy drzewo zawiasów (wszerz); każda ściana
 * obraca się wokół krawędzi wspólnej z rodzicem o 90° w górę. Tu liczymy wszystko, co wynika z samego kształtu:
 * drzewo, położenie ścian po złożeniu, kolizje (dwie ściany w tym samym miejscu), dziury (dla sześcianu),
 * pary ścian przeciwległych i pary krawędzi, które się spotkają (do sklejenia).
 */
import { Matrix4, Vector3 } from "three";

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
  /** nazwa ściany na siatce prostopadłościanu (DÓŁ, TYŁ…) */
  name?: string;
}

/** Strona rodzica, po której leży dziecko: 0 = prawo (+x), 1 = lewo (−x), 2 = góra planu (+y), 3 = dół planu (−y). */
export type Side = 0 | 1 | 2 | 3;

/** Krawędź ściany: 0 = dolna (od strony patrzącego), 1 = prawa, 2 = górna, 3 = lewa. */
export type Edge = 0 | 1 | 2 | 3;

export interface Hinge {
  parent: number;
  side: Side;
  /** punkt zawiasu względem środka rodzica (układ lokalny ściany: x w prawo, z do patrzącego) */
  at: [number, number, number];
  /** środek dziecka względem punktu zawiasu (siatka na płasko) */
  off: [number, number, number];
  /** długość wspólnego odcinka */
  len: number;
}

export interface GluePair {
  a: { face: number; edge: Edge };
  b: { face: number; edge: Edge };
  len: number;
}

export interface Folded {
  root: number;
  hinge: (Hinge | null)[];
  children: number[][];
  depth: number[];
  maxDepth: number;
  /** środek i normalna ściany po złożeniu (układ dna: x w prawo, y w górę, z do patrzącego) */
  center: Vector3[];
  normal: Vector3[];
  /** numer w grupie ścian, które wylądowały w tym samym miejscu (0 = pierwsza albo jedyna) */
  clash: number[];
  /** czy jakakolwiek ściana nachodzi na inną */
  clashes: boolean;
  /** numer pary ścian przeciwległych (0–2), −1 gdy ściana nie ma pary */
  pair: number[];
  /** środki i normalne brakujących ścian (tylko dla sześcianu z jednakowych kwadratów) */
  holes: { center: Vector3; normal: Vector3 }[];
  /** pary krawędzi, które spotkają się po złożeniu */
  glue: GluePair[];
  /** o ile ćwierćobrotów obrócić napis na zewnętrznej stronie ściany, żeby po złożeniu stał prosto */
  outerTurn: number[];
  /** czy to poprawna siatka: 6 ścian, bez kolizji, bez dziur */
  ok: boolean;
}

const EPS = 1e-6;

export function cells(s: string): Rect[] {
  return s.split(" ").map((p) => {
    const [x, y] = p.split(",").map(Number) as [number, number];
    return { x, y, w: 1, h: 1 };
  });
}

/** 11 siatek sześcianu: 6 typu 1–4–1, 3 typu 1–3–2, schodki 2–2–2 i układ 3–3. Kolejność pól = litery A–F / liczby 1–6. */
export const CUBE_NETS: { typ: string; faces: Rect[]; root?: number }[] = [
  { typ: "1–4–1", faces: cells("1,1 0,0 1,0 2,0 3,0 1,-1"), root: 2 }, // krzyż: A nad C, pasek B C D E, F pod C
  { typ: "1–4–1", faces: cells("0,1 0,0 1,0 2,0 3,0 0,-1") },
  { typ: "1–4–1", faces: cells("0,1 0,0 1,0 2,0 3,0 1,-1") },
  { typ: "1–4–1", faces: cells("0,1 0,0 1,0 2,0 3,0 2,-1") },
  { typ: "1–4–1", faces: cells("0,1 0,0 1,0 2,0 3,0 3,-1") },
  { typ: "1–4–1", faces: cells("1,1 0,0 1,0 2,0 3,0 2,-1") },
  { typ: "1–3–2", faces: cells("0,2 0,1 1,1 2,1 2,0 3,0") },
  { typ: "1–3–2", faces: cells("1,2 0,1 1,1 2,1 2,0 3,0") },
  { typ: "1–3–2", faces: cells("2,2 0,1 1,1 2,1 2,0 3,0") },
  { typ: "2–2–2", faces: cells("0,2 1,2 1,1 2,1 2,0 3,0"), root: 2 }, // schodki: 1 2 / 3 4 / 5 6
  { typ: "3–3", faces: cells("0,1 1,1 2,1 2,0 3,0 4,0") },
];

/** Trzy pułapki: 6 kwadratów, z których sześcian NIE powstanie. */
export const TRAPS: Record<string, { faces: Rect[]; root: number }> = {
  pasek: { faces: cells("0,0 1,0 2,0 3,0 4,0 5,0"), root: 2 },
  blok: { faces: cells("0,1 1,1 2,1 0,0 1,0 2,0"), root: 4 },
  wieczka: { faces: cells("0,1 2,1 0,0 1,0 2,0 3,0"), root: 3 },
};

/**
 * Siatka prostopadłościanu a × b × c jak w lekcji: DÓŁ pośrodku, po bokach LEWA i PRAWA, nad dnem kolejno TYŁ, GÓRA, PRZÓD.
 * `blad` = pomyłka Igora: ściany boczne przylegają do dna krótszym bokiem i wystają za daleko.
 */
export function cuboidNet(a: number, b: number, c: number, blad = false): Rect[] {
  if (blad) {
    return [
      { x: b, y: 0, w: a, h: b, name: "DÓŁ" },
      { x: 0, y: 0, w: b, h: c, name: "LEWA" },
      { x: b + a, y: 0, w: b, h: c, name: "PRAWA" },
      { x: b, y: b, w: a, h: c, name: "TYŁ" },
      { x: b, y: b + c, w: a, h: b, name: "GÓRA" },
      { x: b, y: 2 * b + c, w: a, h: c, name: "PRZÓD" },
    ];
  }
  return [
    { x: c, y: 0, w: a, h: b, name: "DÓŁ" },
    { x: 0, y: 0, w: c, h: b, name: "LEWA" },
    { x: c + a, y: 0, w: c, h: b, name: "PRAWA" },
    { x: c, y: b, w: a, h: c, name: "TYŁ" },
    { x: c, y: b + c, w: a, h: b, name: "GÓRA" },
    { x: c, y: 2 * b + c, w: a, h: c, name: "PRZÓD" },
  ];
}

const cx = (r: Rect) => r.x + r.w / 2;
const cy = (r: Rect) => r.y + r.h / 2;

/** Czy dwie ściany stykają się bokiem; zwraca stronę `p`, po której leży `c`, i wspólny odcinek. */
function touch(p: Rect, c: Rect): { side: Side; from: number; to: number } | null {
  const oy0 = Math.max(p.y, c.y);
  const oy1 = Math.min(p.y + p.h, c.y + c.h);
  const ox0 = Math.max(p.x, c.x);
  const ox1 = Math.min(p.x + p.w, c.x + c.w);
  if (Math.abs(p.x + p.w - c.x) < EPS && oy1 - oy0 > EPS) return { side: 0, from: oy0, to: oy1 };
  if (Math.abs(c.x + c.w - p.x) < EPS && oy1 - oy0 > EPS) return { side: 1, from: oy0, to: oy1 };
  if (Math.abs(p.y + p.h - c.y) < EPS && ox1 - ox0 > EPS) return { side: 2, from: ox0, to: ox1 };
  if (Math.abs(c.y + c.h - p.y) < EPS && ox1 - ox0 > EPS) return { side: 3, from: ox0, to: ox1 };
  return null;
}

/** Oś i znak obrotu zawiasu po danej stronie rodzica (kąt dodatni = ściana podnosi się w górę). */
export function hingeAxis(side: Side): { axis: "x" | "z"; sign: 1 | -1 } {
  if (side === 0) return { axis: "z", sign: 1 };
  if (side === 1) return { axis: "z", sign: -1 };
  if (side === 2) return { axis: "x", sign: 1 };
  return { axis: "x", sign: -1 };
}

/** Końce krawędzi ściany w jej układzie lokalnym (środek ściany w zerze, płaszczyzna xz). */
export function edgeEnds(r: Rect, e: Edge): [Vector3, Vector3] {
  const w = r.w / 2;
  const h = r.h / 2;
  if (e === 0) return [new Vector3(-w, 0, h), new Vector3(w, 0, h)];
  if (e === 1) return [new Vector3(w, 0, h), new Vector3(w, 0, -h)];
  if (e === 2) return [new Vector3(w, 0, -h), new Vector3(-w, 0, -h)];
  return [new Vector3(-w, 0, -h), new Vector3(-w, 0, h)];
}

/** Ściana-dno, od której drzewo zawiasów jest najpłytsze (przy remisie: ta z większą liczbą sąsiadów). */
export function bestRoot(faces: Rect[]): number {
  let best = 0;
  let bestScore = Infinity;
  for (let r = 0; r < faces.length; r++) {
    const { depth } = tree(faces, r);
    const ecc = Math.max(...depth);
    const nb = faces.filter((f, j) => j !== r && touch(faces[r]!, f)).length;
    const score = ecc * 10 - nb;
    if (score < bestScore) {
      bestScore = score;
      best = r;
    }
  }
  return best;
}

function tree(faces: Rect[], root: number) {
  const n = faces.length;
  const hinge: (Hinge | null)[] = Array.from({ length: n }, () => null);
  const depth: number[] = Array.from({ length: n }, () => -1);
  const children: number[][] = Array.from({ length: n }, () => []);
  depth[root] = 0;
  const queue = [root];
  while (queue.length) {
    const p = queue.shift()!;
    for (let c = 0; c < n; c++) {
      if (depth[c]! >= 0) continue;
      const t = touch(faces[p]!, faces[c]!);
      if (!t) continue;
      const P = faces[p]!;
      const C = faces[c]!;
      const mid = (t.from + t.to) / 2;
      let at: [number, number, number];
      let off: [number, number, number];
      if (t.side === 0 || t.side === 1) {
        const sx = t.side === 0 ? 1 : -1;
        // z lokalne = −(y planu)
        at = [(sx * P.w) / 2, 0, -(mid - cy(P))];
        off = [(sx * C.w) / 2, 0, -(cy(C) - mid)];
      } else {
        const sz = t.side === 2 ? -1 : 1;
        at = [mid - cx(P), 0, (sz * P.h) / 2];
        off = [cx(C) - mid, 0, (sz * C.h) / 2];
      }
      hinge[c] = { parent: p, side: t.side, at, off, len: t.to - t.from };
      depth[c] = depth[p]! + 1;
      children[p]!.push(c);
      queue.push(c);
    }
  }
  return { hinge, depth, children };
}

const key = (v: Vector3) => `${Math.round(v.x * 100)},${Math.round(v.y * 100)},${Math.round(v.z * 100)}`;

export function fold(faces: Rect[], rootIn?: number): Folded {
  const n = faces.length;
  const root = rootIn !== undefined && rootIn >= 0 && rootIn < n ? rootIn : bestRoot(faces);
  const { hinge, depth, children } = tree(faces, root);
  const maxDepth = Math.max(1, ...depth);

  // macierze ścian po pełnym złożeniu (układ dna)
  const M: Matrix4[] = Array.from({ length: n }, () => new Matrix4());
  const done = new Set<number>([root]);
  const order = [root];
  for (let k = 0; k < order.length; k++) {
    const p = order[k]!;
    for (const c of children[p]!) {
      const h = hinge[c]!;
      const { axis, sign } = hingeAxis(h.side);
      const rot = axis === "x" ? new Matrix4().makeRotationX((sign * Math.PI) / 2) : new Matrix4().makeRotationZ((sign * Math.PI) / 2);
      M[c] = M[p]!.clone()
        .multiply(new Matrix4().makeTranslation(...h.at))
        .multiply(rot)
        .multiply(new Matrix4().makeTranslation(...h.off));
      done.add(c);
      order.push(c);
    }
  }

  const center = M.map((m) => new Vector3().applyMatrix4(m));
  const normal = M.map((m, i) => new Vector3(0, 1, 0).applyMatrix4(m).sub(center[i]!).normalize());

  // kolizje: ta sama pozycja środka
  const seen = new Map<string, number>();
  const clash: number[] = [];
  for (const i of order) {
    const k = key(center[i]!);
    const c = seen.get(k) ?? 0;
    clash[i] = c;
    seen.set(k, c + 1);
  }
  for (let i = 0; i < n; i++) if (clash[i] === undefined) clash[i] = 0;
  const clashes = clash.some((c) => c > 0);

  // pary przeciwległe: ta sama oś normalnej, przeciwny zwrot, bez kolizji
  const pair: number[] = Array.from({ length: n }, () => -1);
  let nextPair = 0;
  for (let i = 0; i < n; i++) {
    if (pair[i]! >= 0 || clash[i]! > 0) continue;
    for (let j = i + 1; j < n; j++) {
      if (pair[j]! >= 0 || clash[j]! > 0) continue;
      if (normal[i]!.dot(normal[j]!) < -0.99) {
        // naprzeciwko siebie: środek j leży na prostej przechodzącej przez środek i wzdłuż normalnej
        const d = center[j]!.clone().sub(center[i]!);
        const along = d.dot(normal[i]!);
        if (d.clone().addScaledVector(normal[i]!, -along).length() < 1e-3) {
          pair[i] = pair[j] = nextPair++;
          break;
        }
      }
    }
  }

  // dziury – tylko sześcian z kwadratów jednostkowych
  const holes: { center: Vector3; normal: Vector3 }[] = [];
  const unit = faces.every((f) => Math.abs(f.w - 1) < EPS && Math.abs(f.h - 1) < EPS);
  if (unit && n === 6) {
    const c0 = center[root]!.clone().add(new Vector3(0, 0.5, 0));
    const dirs = [new Vector3(1, 0, 0), new Vector3(-1, 0, 0), new Vector3(0, 1, 0), new Vector3(0, -1, 0), new Vector3(0, 0, 1), new Vector3(0, 0, -1)];
    for (const d of dirs) {
      const p = c0.clone().addScaledVector(d, 0.5);
      if (!seen.has(key(p))) holes.push({ center: p, normal: d.clone().negate() });
    }
  }

  // krawędzie do sklejenia: wolne krawędzie o tych samych końcach po złożeniu
  const hingeEdge = new Set<string>();
  for (let c = 0; c < n; c++) {
    const h = hinge[c];
    if (!h) continue;
    const childEdge: Edge = h.side === 0 ? 3 : h.side === 1 ? 1 : h.side === 2 ? 0 : 2;
    const parentEdge: Edge = h.side === 0 ? 1 : h.side === 1 ? 3 : h.side === 2 ? 2 : 0;
    hingeEdge.add(`${c}:${childEdge}`);
    const P = faces[h.parent]!;
    const full = h.side < 2 ? Math.abs(h.len - P.h) < EPS : Math.abs(h.len - P.w) < EPS;
    if (full) hingeEdge.add(`${h.parent}:${parentEdge}`);
  }
  const free: { face: number; edge: Edge; k: string; len: number }[] = [];
  for (let i = 0; i < n; i++)
    for (let e = 0 as Edge; e < 4; e = (e + 1) as Edge) {
      if (hingeEdge.has(`${i}:${e}`)) continue;
      const [p, q] = edgeEnds(faces[i]!, e);
      const a = key(p.applyMatrix4(M[i]!));
      const b = key(q.applyMatrix4(M[i]!));
      free.push({ face: i, edge: e, k: a < b ? `${a}|${b}` : `${b}|${a}`, len: e % 2 === 0 ? faces[i]!.w : faces[i]!.h });
    }
  const glue: GluePair[] = [];
  const used = new Set<number>();
  for (let i = 0; i < free.length; i++) {
    if (used.has(i)) continue;
    for (let j = i + 1; j < free.length; j++) {
      if (used.has(j) || free[i]!.k !== free[j]!.k || free[i]!.face === free[j]!.face) continue;
      glue.push({ a: { face: free[i]!.face, edge: free[i]!.edge }, b: { face: free[j]!.face, edge: free[j]!.edge }, len: free[i]!.len });
      used.add(i);
      used.add(j);
      break;
    }
  }

  // napis na zewnętrznej stronie: po złożeniu ma stać prosto (ściany boczne) albo być czytelny od przodu (wieczko)
  const up = new Vector3(0, 1, 0);
  const away = new Vector3(0, 0, -1);
  const outerTurn = M.map((m, i) => {
    let best = 0;
    let bestScore = -Infinity;
    for (let t = 0; t < 4; t++) {
      // „góra” napisu na spodniej stronie ściany to lokalne +z, obrócone o t ćwierćobrotów wokół normalnej
      const a = (t * Math.PI) / 2;
      const local = new Vector3(Math.sin(a), 0, Math.cos(a));
      const world = local.applyMatrix4(m).sub(center[i]!);
      const score = world.dot(up) + 0.5 * world.dot(away);
      if (score > bestScore + 1e-6) {
        bestScore = score;
        best = t;
      }
    }
    return best;
  });

  const ok = n === 6 && done.size === n && !clashes && holes.length === 0 && glue.length === 7;
  return { root, hinge, children, depth, maxDepth, center, normal, clash, clashes, pair, holes, glue, outerTurn, ok };
}
