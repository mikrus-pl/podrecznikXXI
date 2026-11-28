/**
 * Rozmienianie całości (SVG): całe pizze (albo tabliczki czekolady) i ich kawałki – liczby mieszane.
 *
 * Tryby (`tryb`):
 * - `zamiana` – c całych i n kawałków po 1/d. Przełącznik `pokroj`: kroimy każdą całą na d kawałków
 *   (kawałki się rozsuwają i numerują: c·d + n) albo składamy kawałki z powrotem w całe.
 *   Stan: c, n, d, pokroj, rachunek (pełna równość pod rysunkiem; bez niego – tylko zapis tego, co widać),
 *   ksztalt ("kolo" – pizze | "pasek" – tabliczki czekolady).
 * - `odejmowanie` – c1 n1/d − c2 n2/d z rozmienianiem: etap 0 start, 1 kroimy JEDNĄ całą na d kawałków
 *   (gdy kawałków jest za mało), 2 zabieramy c2 całe i n2 kawałków, 3 zostało (kawałki zsuwają się na jeden talerz).
 *   Stan: c1, n1, c2, n2, d, etap (0–3).
 * - `dodawanie` – c1 n1/d + c2 n2/d: etap 0 dwa składniki w dwóch rzędach, 1 osobno całości (górny rząd)
 *   i osobno części (dolny rząd), 2 części dopełniają jeden talerz i składają się w nową całą.
 *   Stan: c1, n1, c2, n2, d, etap (0–2).
 *
 * Elementy (id → YAML `parts`): calosci (całe), czesci (kawałki liczby mieszanej), rozmieniona (pokrojona cała
 * przy odejmowaniu), nowa-calosc (całość złożona z kawałków przy dodawaniu), zapis (działanie pod rysunkiem).
 */
import type { CSSProperties, ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useElementSize, viewWidth } from "./plansza";
import { FONT_NUM, Formula, Frac, FractionDefs, K, Note, int, nwd, useDefsIds, type Tok } from "./paski-ulamkow-wspolne";

const H = 440;

const css = `
.rc-mv { transition: transform .9s cubic-bezier(.45,0,.2,1), opacity .6s; }
.rc-fade { transition: opacity .6s; }
.rc-knife { stroke-dasharray: 1; stroke-dashoffset: 1; animation: rc-knife .5s ease-in-out forwards; }
@keyframes rc-knife { to { stroke-dashoffset: 0; } }
.rc-in { animation: rc-in .5s ease-out both; }
@keyframes rc-in { from { opacity: 0; } to { opacity: 1; } }
.rc-still .rc-mv, .rc-still .rc-fade { transition: none; }
.rc-still .rc-knife, .rc-still .rc-in { animation: none; stroke-dashoffset: 0; }
@media (prefers-reduced-motion: reduce) { .rc-mv, .rc-fade { transition: none; } .rc-knife, .rc-in { animation: none; stroke-dashoffset: 0; } }
`;

type Part = "calosci" | "czesci" | "rozmieniona" | "nowa-calosc";

interface Plate {
  key: string;
  x: number;
  y: number;
  ghost?: boolean; // pusty talerz (wszystko zabrane)
  ring?: boolean; // wyróżnienie: rozmieniona / nowa całość
  label?: ReactNode;
  delay?: number;
}

interface Piece {
  key: string;
  plate: string;
  k: number; // miejsce na talerzu (0..d−1)
  part: Part;
  cut?: boolean;
  op?: number;
  num?: number;
  delay?: number;
}

interface Layout {
  plates: Plate[];
  pieces: Piece[];
  toks: Tok[];
  note: string;
  R: number;
  knife?: string; // talerz, który właśnie kroimy (animacja noża)
  ring?: { plate: string; part: Part };
  fy: number; // wysokość działania
}

/* ───────────────────────── rysowanie kawałków ───────────────────────── */

/** 2, 3, 4 (ale nie 12–14): „trzy kawałki”, w przeciwnym razie „pięć kawałków”. */
const malo = (k: number) => k % 10 >= 2 && k % 10 <= 4 && (k % 100 < 12 || k % 100 > 14);

const rad = (deg: number) => (deg * Math.PI) / 180;

function wedgePath(R: number, d: number) {
  if (d === 1) return `M0,${-R} A${R},${R} 0 1 1 0,${R} A${R},${R} 0 1 1 0,${-R} Z`;
  const a0 = rad(-90);
  const a1 = rad(-90 + 360 / d);
  const large = 360 / d > 180 ? 1 : 0;
  return `M0,0 L${R * Math.cos(a0)},${R * Math.sin(a0)} A${R},${R} 0 ${large} 1 ${R * Math.cos(a1)},${R * Math.sin(a1)} Z`;
}

/** Wymiary tabliczki czekolady dla „promienia” R. */
const barW = (R: number) => 2.3 * R;
const barH = (R: number) => Math.min(1.05 * R, 50);

function PizzaPiece({ R, d, cut }: { R: number; d: number; cut: boolean }) {
  const mid = rad(-90 + 180 / d);
  const sal = Math.max(3, R * (d > 6 ? 0.1 : 0.14));
  return (
    <g>
      <path d={wedgePath(R, d)} fill="#d48a3a" stroke={cut ? K.tlo : "#d48a3a"} strokeWidth={cut ? 3 : 1} strokeLinejoin="round" />
      <path d={wedgePath(R * 0.86, d)} fill="#ffcf5a" stroke={cut ? "none" : "#ffcf5a"} strokeWidth={1} />
      <circle cx={0.58 * R * Math.cos(mid)} cy={0.58 * R * Math.sin(mid)} r={sal} fill="#b8322a" />
      {d <= 6 && <circle cx={0.3 * R * Math.cos(mid + 0.25)} cy={0.3 * R * Math.sin(mid + 0.25)} r={sal * 0.6} fill="#3fbf5a" />}
    </g>
  );
}

function ChocPiece({ R, d, cut, fill }: { R: number; d: number; cut: boolean; fill: string }) {
  const w = barW(R) / d;
  const h = barH(R);
  return (
    <g>
      <rect x={0} y={-h / 2} width={w} height={h} rx={cut ? 5 : 2} fill={fill} stroke={cut ? K.tlo : "#6b4129"} strokeWidth={cut ? 3 : 1} />
      <rect x={5} y={-h / 2 + 6} width={Math.max(2, w - 10)} height={h - 12} rx={3} fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth={1.5} />
    </g>
  );
}

/** Położenie kawałka: talerz + miejsce k + rozsunięcie po pokrojeniu. */
function pieceTransform(p: Piece, pl: Plate, R: number, d: number, pasek: boolean) {
  const gap = p.cut && d > 1 ? Math.max(3, R * 0.08) : 0;
  if (pasek) {
    // rozsunięte paski mieszczą się w tabliczce: każdy jest odrobinę węższy (skala), a między nimi szczelina
    const w = barW(R) / d;
    const sx = (barW(R) - (d - 1) * gap) / barW(R);
    const x = pl.x - barW(R) / 2 + p.k * (w * sx + gap);
    return `translate(${x}px, ${pl.y}px) scale(${sx}, 1)`;
  }
  const mid = rad(-90 + 180 / d);
  return `translate(${pl.x}px, ${pl.y}px) rotate(${(p.k * 360) / d}deg) translate(${gap * Math.cos(mid)}px, ${gap * Math.sin(mid)}px)`;
}

/** Środek kawałka (do numerów) w układzie viewBox. */
function pieceCenter(p: Piece, pl: Plate, R: number, d: number, pasek: boolean) {
  const gap = p.cut && d > 1 ? Math.max(3, R * 0.08) : 0;
  if (pasek) {
    const w = barW(R) / d;
    const sx = (barW(R) - (d - 1) * gap) / barW(R);
    return { x: pl.x - barW(R) / 2 + p.k * (w * sx + gap) + (w * sx) / 2, y: pl.y };
  }
  const a = rad(-90 + (360 * (p.k + 0.5)) / d);
  const r = (d === 1 ? 0 : 0.62 * R) + gap;
  return { x: pl.x + r * Math.cos(a), y: pl.y + r * Math.sin(a) };
}

/* ───────────────────────── układy ───────────────────────── */

function row(count: number, y: number, W: number, slot: number, prefix = 0): number[] {
  const x0 = W / 2 - ((count - 1) * slot) / 2;
  return Array.from({ length: count }, (_, i) => x0 + (i + prefix) * slot);
}

const lab1 = <text textAnchor="middle" y={8} fontSize={26} fontWeight={700} fill={K.text} fontFamily={FONT_NUM}>1</text>;
const labF = (n: number, d: number, hn = false) => <Frac x={0} y={0} n={n} d={d} fs={20} hn={hn} />;

function radius(W: number, count: number, pasek: boolean, max: number) {
  const unit = pasek ? 2.3 : 2.0;
  return Math.max(20, Math.min(max, ((W - 24) / Math.max(1, count) - 24) / unit));
}

function layZamiana(W: number, c: number, n: number, d: number, pokroj: boolean, pasek: boolean, rachunek: boolean): Layout {
  const slots = c + (n > 0 ? 1 : 0);
  // pizze stoją w rzędzie; tabliczki czekolady – jedna pod drugą (są długie)
  const R = pasek ? Math.min(130, (W - 120) / 2.3) : radius(W, slots, false, 70);
  const slot = pasek ? barH(R) + 24 : 2 * R + 24;
  const y = 178;
  const xs = pasek ? Array.from({ length: Math.max(1, slots) }, () => W / 2 + 30) : row(Math.max(1, slots), y, W, slot);
  const ys = pasek ? row(Math.max(1, slots), 0, 2 * y, slot) : xs.map(() => y);
  const plates: Plate[] = [];
  const pieces: Piece[] = [];
  for (let i = 0; i < c; i++) {
    plates.push({ key: `p${i}`, x: xs[i]!, y: ys[i]!, label: pokroj ? labF(d, d) : lab1 });
    for (let k = 0; k < d; k++) pieces.push({ key: `w${i}-${k}`, plate: `p${i}`, k, part: "calosci", cut: pokroj, num: pokroj ? i * d + k + 1 : undefined, delay: pokroj ? k * 0.06 : 0 });
  }
  if (n > 0) {
    plates.push({ key: `p${c}`, x: xs[c]!, y: ys[c]!, label: labF(n, d) });
    for (let k = 0; k < n; k++) pieces.push({ key: `w${c}-${k}`, plate: `p${c}`, k, part: "czesci", cut: true, num: pokroj ? c * d + k + 1 : undefined });
  }
  const N = c * d + n;
  const mixed: Tok = n > 0 ? { t: "f", c: c || "", n, d } : { t: "n", v: c };
  const toks: Tok[] = !rachunek
    ? [pokroj ? { t: "f", n: N, d } : mixed]
    : pokroj
    ? [mixed, { t: "op", v: "=" }, { t: "f", n: `${c}·${d}+${n}`, d }, { t: "op", v: "=" }, { t: "f", n: N, d }]
    : [{ t: "f", n: N, d }, { t: "op", v: "=" }, mixed];
  const cal = c === 1 ? "całą" : malo(c) ? "całe" : "całych";
  const kaw = (k: number) => (k === 1 ? "kawałek" : malo(k) ? "kawałki" : "kawałków");
  const note = !rachunek
    ? pokroj
      ? `Liczymy kawałki: ${N} ${kaw(N)} po 1/${d}.`
      : `${c} ${cal}${n > 0 ? ` i ${n} ${kaw(n)} po 1/${d}` : ""}.`
    : pokroj
    ? `Każdą całą kroimy na ${d}: ${c} · ${d} = ${c * d} kawałków${n > 0 ? `, do tego ${n} – razem ${N}` : ""}.`
    : `${N} : ${d} = ${c} reszty ${n} – składamy ${c} ${cal}${n > 0 ? `, zostaje ${n} ${kaw(n)} po 1/${d}` : ""}.`;
  return { plates, pieces, toks, note, R, fy: 350 };
}

function layOdejmowanie(W: number, c1: number, n1: number, c2: number, n2: number, d: number, etap: number): Layout {
  const borrow = n1 < n2;
  const hasPart = n1 > 0;
  const slots = c1 + (hasPart ? 1 : 0);
  const R = radius(W, slots, false, 66);
  const slot = 2 * R + 24;
  const y = 178;
  const xs = row(Math.max(1, slots), y, W, slot);
  const cw = c1 - 1; // ta cała, którą rozmieniamy (obok kawałków)
  const cut = borrow && etap >= 1;
  const take = etap >= 2;
  const plates: Plate[] = [];
  const pieces: Piece[] = [];
  // ile zostało na talerzu kawałków (po zabraniu) – do podpisów
  for (let i = 0; i < c1; i++) {
    const gone = take && i < c2;
    const isCut = cut && i === cw;
    let label: ReactNode = lab1;
    if (gone) label = null;
    else if (isCut) label = labF(etap >= 3 ? d - n2 + n1 : take ? d - n2 : d, d, etap === 1);
    plates.push({ key: `p${i}`, x: xs[i]!, y, ghost: gone, ring: isCut, label });
    for (let k = 0; k < d; k++) {
      const takenPiece = take && isCut && k >= d - n2;
      pieces.push({
        key: `w${i}-${k}`,
        plate: `p${i}`,
        k,
        part: isCut ? "rozmieniona" : "calosci",
        cut: isCut,
        op: gone || takenPiece ? (etap >= 3 ? 0 : 0.16) : 1,
        delay: isCut && etap === 1 ? k * 0.08 : 0,
      });
    }
  }
  if (hasPart) {
    const moveIn = borrow && etap >= 3;
    const left = borrow ? n1 : take ? n1 - n2 : n1;
    plates.push({ key: `p${c1}`, x: xs[c1]!, y, ghost: moveIn || (take && left === 0), label: moveIn || left === 0 ? null : labF(left, d) });
    for (let k = 0; k < n1; k++) {
      const takenPiece = take && !borrow && k >= n1 - n2;
      pieces.push({
        key: `w${c1}-${k}`,
        plate: moveIn ? `p${cw}` : `p${c1}`,
        k: moveIn ? d - n2 + k : k,
        part: "czesci",
        cut: true,
        op: takenPiece ? (etap >= 3 ? 0 : 0.16) : 1,
        delay: moveIn ? 0.15 + k * 0.12 : 0,
      });
    }
  }
  // działanie
  const A: Tok = n1 > 0 ? { t: "f", c: c1, n: n1, d } : { t: "n", v: c1 };
  const B: Tok = { t: "f", c: c2 || "", n: n2, d };
  const toks: Tok[] = [A, { t: "op", v: "−" }, B];
  const cc = borrow ? c1 - 1 : c1;
  const nn = borrow ? n1 + d : n1;
  if (borrow && etap >= 1) toks.push({ t: "op", v: "=" }, { t: "f", c: cc || "", n: nn, d, hn: etap === 1 }, { t: "op", v: "−" }, B);
  const rc = cc - c2;
  const rn = nn - n2;
  if (etap >= 2) {
    toks.push({ t: "op", v: "=" }, rn > 0 ? { t: "f", c: rc || "", n: rn, d } : { t: "n", v: rc });
    const g = nwd(rn, d);
    if (etap >= 3 && rn > 0 && g > 1) toks.push({ t: "op", v: "=" }, { t: "f", c: rc || "", n: rn / g, d: d / g });
  }
  const notes = [
    borrow ? `Mamy ${n1} ${n1 === 1 ? "kawałek" : "kawałki"}, a trzeba zabrać ${n2}. Za mało!` : `Kawałków wystarczy – możemy od razu zabierać.`,
    borrow ? `Jedną całą kroimy na ${d}: kawałków jest teraz ${n1} + ${d} = ${n1 + d}, a całych o 1 mniej.` : `Kawałków wystarczy – nie trzeba rozmieniać żadnej całej.`,
    `Zabieramy ${c2} ${c2 === 1 ? "całą" : malo(c2) ? "całe" : "całych"} i ${n2} ${n2 === 1 ? "kawałek" : malo(n2) ? "kawałki" : "kawałków"}.`,
    `Zostało: ${rc} ${rc === 1 ? "cała" : malo(rc) ? "całe" : "całych"} i ${rn} ${rn === 1 ? "kawałek" : malo(rn) ? "kawałki" : "kawałków"} po 1/${d}.`,
  ];
  return {
    plates,
    pieces,
    toks,
    note: notes[etap]!,
    R,
    knife: cut && etap === 1 ? `p${cw}` : undefined,
    ring: borrow && c1 > 0 ? { plate: `p${cw}`, part: "rozmieniona" } : undefined,
    fy: 350,
  };
}

function layDodawanie(W: number, c1: number, n1: number, c2: number, n2: number, d: number, etap: number): Layout {
  const sum = n1 + n2;
  const carry = sum >= d;
  const count = Math.max(c1 + (n1 > 0 ? 1 : 0), c2 + (n2 > 0 ? 1 : 0), c1 + c2 + (carry ? 1 : 0), 2);
  const R = radius(W, count, false, 50);
  const slot = 2 * R + 22;
  const yA = 122;
  const yB = 268;
  const plates: Plate[] = [];
  const pieces: Piece[] = [];
  const P1 = `q1`;
  const P2 = `q2`;
  // całe
  const wholes = c1 + c2;
  const top = etap >= 1 ? row(wholes + (etap >= 2 && carry ? 1 : 0), yA, W, slot) : [];
  const r1 = row(c1 + (n1 > 0 ? 1 : 0), yA, W, slot);
  const r2 = row(c2 + (n2 > 0 ? 1 : 0), yB, W, slot);
  for (let i = 0; i < wholes; i++) {
    const first = i < c1;
    const x = etap >= 1 ? top[i]! : first ? r1[i]! : r2[i - c1]!;
    const y = etap >= 1 ? yA : first ? yA : yB;
    plates.push({ key: `p${i}`, x, y, label: lab1 });
    for (let k = 0; k < d; k++) pieces.push({ key: `w${i}-${k}`, plate: `p${i}`, k, part: "calosci" });
  }
  // talerze z kawałkami
  const partRow = etap >= 1 ? row((n1 > 0 ? 1 : 0) + (n2 > 0 ? 1 : 0), yB, W, slot) : [];
  const fill1 = etap >= 2 ? Math.min(d, sum) : n1; // ile kawałków na pierwszym talerzu
  const rest2 = etap >= 2 ? Math.max(0, sum - d) : n2;
  const p1Up = etap >= 2 && carry;
  if (n1 > 0 || etap >= 2) {
    const x = p1Up ? top[wholes]! : etap >= 1 ? (partRow[0] ?? W / 2) : r1[c1]!;
    const y = p1Up ? yA : etap >= 1 ? yB : yA;
    plates.push({ key: P1, x, y, ring: p1Up, label: p1Up ? lab1 : fill1 > 0 ? labF(fill1, d) : null, delay: p1Up ? 0.55 : 0 });
  }
  if (n2 > 0) {
    const x = etap >= 2 ? (p1Up ? (partRow.length > 1 ? (partRow[0]! + partRow[1]!) / 2 : W / 2) : partRow[1] ?? W / 2) : etap >= 1 ? (partRow[n1 > 0 ? 1 : 0] ?? W / 2) : r2[c2]!;
    const gone2 = etap >= 2 && rest2 === 0;
    plates.push({ key: P2, x, y: yB, ghost: gone2, label: gone2 ? null : labF(rest2, d) });
  }
  for (let k = 0; k < n1; k++) pieces.push({ key: `a-${k}`, plate: P1, k, part: p1Up ? "nowa-calosc" : "czesci", cut: true, delay: p1Up ? 0.55 : 0 });
  for (let j = 0; j < n2; j++) {
    const moves = etap >= 2 && j < d - n1;
    pieces.push({
      key: `b-${j}`,
      plate: moves ? P1 : P2,
      k: moves ? n1 + j : etap >= 2 ? j - (d - n1) : j,
      part: moves && p1Up ? "nowa-calosc" : "czesci",
      cut: true,
      delay: moves ? (p1Up ? 0.55 : j * 0.12) : 0,
    });
  }
  // działanie
  const f = (c: number, n: number): Tok => (n > 0 ? { t: "f", c: c || "", n, d } : { t: "n", v: c });
  const toks: Tok[] = [f(c1, n1), { t: "op", v: "+" }, f(c2, n2)];
  if (etap >= 1) toks.push({ t: "op", v: "=" }, { t: "f", c: wholes || "", n: sum, d });
  if (etap >= 2 && carry) {
    const rc = wholes + 1;
    const rn = sum - d;
    toks.push({ t: "op", v: "=" }, f(rc, rn));
    const g = nwd(rn, d);
    if (rn > 0 && g > 1) toks.push({ t: "op", v: "=" }, { t: "f", c: rc, n: rn / g, d: d / g });
  }
  const notes = [
    `Dwie liczby mieszane: w górnym rzędzie pierwsza, w dolnym druga.`,
    `Osobno całości: ${c1} + ${c2} = ${wholes}. Osobno kawałki: ${n1} + ${n2} = ${sum} po 1/${d}.`,
    carry ? `${d} ${malo(d) ? "kawałki dopełniają" : "kawałków dopełnia"} talerz – składają się w nową całą: ${wholes} + 1 = ${wholes + 1}.` : `Kawałków jest mniej niż ${d} – nie składają się w całą.`,
  ];
  return { plates, pieces, toks, note: notes[etap]!, R, ring: carry ? { plate: P1, part: "nowa-calosc" } : undefined, fy: 364 };
}

/* ───────────────────────── scena ───────────────────────── */

export default function RozmienianieCalosci() {
  const scene = useScene();
  const tryb = String(useSceneValue("tryb", "zamiana"));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 960);
  const ids = useDefsIds("rc");
  const d = int(useSceneValue("d", 4), 1, 12, 4);

  // wszystkie wartości czytamy zawsze (stała kolejność hooków), używamy tych z danego trybu
  const c1 = int(useSceneValue("c1", 3), 0, 5, 3);
  const n1 = int(useSceneValue("n1", 1), 0, d - 1, 1);
  const c2 = int(useSceneValue("c2", 1), 0, 4, 1);
  const n2 = int(useSceneValue("n2", 3), 0, d - 1, 3);
  const etapV = useSceneValue("etap", 0);
  const pasek = String(useSceneValue("ksztalt", "kolo")) === "pasek" && tryb === "zamiana";
  const c = int(useSceneValue("c", 1), 0, 5, 1);
  const n = int(useSceneValue("n", 3), 0, d - 1, 3);
  const pokroj = !!useSceneValue("pokroj", false);
  const rachunek = useSceneValue<boolean>("rachunek", true) !== false;

  let L: Layout;
  if (tryb === "odejmowanie") {
    // odjemnik nie może być większy od odjemnej (całości po ewentualnym rozmienieniu)
    const a = Math.max(1, c1);
    const c2ok = Math.max(0, Math.min(c2, n1 < n2 ? a - 1 : a));
    L = layOdejmowanie(W, a, n1, c2ok, n2, d, int(etapV, 0, 3, 0));
  } else if (tryb === "dodawanie") L = layDodawanie(W, c1, n1, c2, n2, d, int(etapV, 0, 2, 0));
  else L = layZamiana(W, c, n, d, pokroj, pasek, rachunek);

  const { R } = L;
  const byKey = new Map(L.plates.map((p) => [p.key, p]));
  const mv = (x: number, y: number, delay = 0): CSSProperties => ({ transform: `translate(${x}px, ${y}px)`, transitionDelay: `${delay}s` });
  const groups: Record<Part, Piece[]> = { calosci: [], czesci: [], rozmieniona: [], "nowa-calosc": [] };
  for (const p of L.pieces) groups[p.part].push(p);
  const firstWhole = L.plates.find((p) => p.key.startsWith("p") && !p.ghost);
  const partPlate = L.plates.find((p) => p.key === `p${L.plates.length - 1}` || p.key === "q2" || p.key === "q1");
  const fs = Math.max(12, Math.min(20, R * 0.3));
  const aw = pasek ? barW(R) / 2 : R; // połowa szerokości / wysokości talerza – do znaczników
  const ah = pasek ? barH(R) / 2 : R;

  const plateShape = (pl: Plate) =>
    pasek ? (
      <rect x={-barW(R) / 2 - 8} y={-barH(R) / 2 - 8} width={barW(R) + 16} height={barH(R) + 16} rx={10} fill="rgba(255,255,255,0.05)" stroke={pl.ghost ? K.dim : "rgba(244,242,255,0.22)"} strokeWidth={2} strokeDasharray={pl.ghost ? "6 6" : undefined} />
    ) : (
      <circle r={R + 8} fill="rgba(255,255,255,0.05)" stroke={pl.ghost ? K.dim : "rgba(244,242,255,0.22)"} strokeWidth={2} strokeDasharray={pl.ghost ? "6 6" : undefined} />
    );
  // szablon miejsc na kawałki (widać, ilu brakuje do całości)
  const template = (pl: Plate) =>
    !pl.ghost &&
    (pasek ? (
      <g>
        {Array.from({ length: d }, (_, k) => (
          <rect key={k} x={-barW(R) / 2 + (k * barW(R)) / d + 2} y={-barH(R) / 2 + 2} width={barW(R) / d - 4} height={barH(R) - 4} rx={3} fill="none" stroke={K.dim} strokeWidth={1.5} strokeDasharray="4 5" />
        ))}
      </g>
    ) : (
      <g>
        {Array.from({ length: d }, (_, k) => (
          <path key={k} d={wedgePath(R - 2, d)} transform={`rotate(${(k * 360) / d})`} fill="none" stroke={K.dim} strokeWidth={1.5} strokeDasharray="4 5" />
        ))}
      </g>
    ));

  const renderPieces = (list: Piece[]) =>
    list.map((p) => {
      const pl = byKey.get(p.plate);
      if (!pl) return null;
      return (
        <g key={p.key} className="rc-mv" style={{ transform: pieceTransform(p, pl, R, d, pasek), transitionDelay: `${p.delay ?? 0}s`, opacity: p.op ?? 1 }}>
          {pasek ? <ChocPiece R={R} d={d} cut={!!p.cut} fill={`url(#${ids.choc})`} /> : <PizzaPiece R={R} d={d} cut={!!p.cut} />}
        </g>
      );
    });

  const ringPlate = L.ring ? byKey.get(L.ring.plate) : undefined;
  const knifePlate = L.knife ? byKey.get(L.knife) : undefined;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} className={scene.motion ? undefined : "rc-still"} role="img" aria-label="Całe i ich kawałki – liczby mieszane">
      <style>{css}</style>
      <FractionDefs ids={ids} />

      {/* talerze */}
      {L.plates.map((pl) => (
        <g key={pl.key} className="rc-mv" style={mv(pl.x, pl.y, pl.delay)}>
          {plateShape(pl)}
          {template(pl)}
        </g>
      ))}

      <SvgPart id="calosci" anchor={firstWhole ? [firstWhole.x - aw * 0.7, firstWhole.y + ah + 6] : undefined}>
        {renderPieces(groups.calosci)}
      </SvgPart>
      <SvgPart id="rozmieniona" anchor={ringPlate ? [ringPlate.x + aw * 0.75, ringPlate.y + ah + 6] : undefined}>
        {renderPieces(groups.rozmieniona)}
      </SvgPart>
      <SvgPart id="czesci" anchor={partPlate ? [partPlate.x + aw * 0.75, partPlate.y + ah + 6] : undefined}>
        {renderPieces(groups.czesci)}
      </SvgPart>
      <SvgPart id="nowa-calosc" anchor={ringPlate ? [ringPlate.x + aw * 0.75, ringPlate.y - ah - 4] : undefined}>
        {renderPieces(groups["nowa-calosc"])}
      </SvgPart>

      {/* wyróżniony talerz: rozmieniona / nowa całość */}
      {L.plates
        .filter((pl) => pl.ring)
        .map((pl) => (
          <g key={`r-${pl.key}`} className="rc-mv" style={mv(pl.x, pl.y, pl.delay)}>
            {pasek ? (
              <rect x={-barW(R) / 2 - 11} y={-barH(R) / 2 - 11} width={barW(R) + 22} height={barH(R) + 22} rx={12} fill="none" stroke={K.akcent} strokeWidth={3} />
            ) : (
              <circle r={R + 11} fill="none" stroke={K.akcent} strokeWidth={3} />
            )}
          </g>
        ))}

      {/* nóż: linie cięcia przy rozmienianiu */}
      {knifePlate && (
        <g key={`knife-${L.knife}`} transform={`translate(${knifePlate.x} ${knifePlate.y})`}>
          {Array.from({ length: d }, (_, k) => {
            const a = rad(-90 + (k * 360) / d);
            return (
              <line key={k} className="rc-knife" pathLength={1} style={{ animationDelay: `${k * 0.08}s` }} x1={0} y1={0} x2={(R + 14) * Math.cos(a)} y2={(R + 14) * Math.sin(a)} stroke={K.akcent} strokeWidth={2.5} strokeLinecap="round" />
            );
          })}
        </g>
      )}

      {/* numery kawałków po pokrojeniu */}
      {L.pieces
        .filter((p) => p.num !== undefined)
        .map((p) => {
          const pl = byKey.get(p.plate)!;
          const c = pieceCenter(p, pl, R, d, pasek);
          return (
            <g key={`n-${p.key}`} className="rc-in" style={{ animationDelay: `${0.3 + (p.delay ?? 0)}s` }}>
              <circle cx={c.x} cy={c.y} r={fs * 0.78} fill="rgba(11,10,23,0.78)" />
              <text x={c.x} y={c.y + fs * 0.36} textAnchor="middle" fontSize={fs} fontWeight={700} fill={K.licznik} fontFamily={FONT_NUM}>
                {p.num}
              </text>
            </g>
          );
        })}

      {/* podpisy nad talerzami */}
      {L.plates.map((pl) =>
        pl.label ? (
          <g key={`l-${pl.key}`} className="rc-mv" style={pasek ? mv(pl.x - barW(R) / 2 - 44, pl.y, pl.delay) : mv(pl.x, pl.y - R - 34, pl.delay)}>
            {pl.label}
          </g>
        ) : null,
      )}

      <SvgPart id="zapis" anchor={[W / 2, L.fy + 44]}>
        <Formula cx={W / 2} y={L.fy} fs={34} maxW={W - 24} toks={L.toks} />
      </SvgPart>
      {/* podpis bywa dwuwierszowy (wąskie płótno obok przewodnika) – trzymamy go w kadrze */}
      <Note x={W / 2} y={Math.min(L.fy + 60, H - 24)} maxW={W - 30} text={L.note} />
    </SvgStage>
  );
}
