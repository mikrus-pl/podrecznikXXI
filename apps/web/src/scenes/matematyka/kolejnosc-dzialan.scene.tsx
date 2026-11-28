/**
 * Kolejność działań jako „pudełka w pudełkach” (SVG).
 *
 * Każde działanie to pudełko (paczka), w którym leżą jego składniki – mniejsze pudełka albo liczby. Policzyć można
 * tylko pudełko, w którym leżą same liczby. Z kilku gotowych wybieramy według kolejności działań: najpierw wnętrze
 * nawiasu i to, co pod pierwiastkiem, potem potęgi i pierwiastki, potem mnożenie i dzielenie, na końcu dodawanie
 * i odejmowanie (w każdej grupie od lewej). Policzone pudełko zamienia się w liczbę, a reszta się rozsuwa.
 *
 * Elementy (id → YAML `parts`): paczka, nastepne, nawias, kreska, wykladnik, minus, wynik.
 * Stan: wyrazenie ("podstawa" | "kolejnosc" | "minus" | "ulamek" | "pulapka" | "cebula"; klasa IV: "piekarnia",
 * "zestawy", "portfel", "dzielenie-mnozenie", "potega", "schodki", "nawias-w-nawiasie"), krok (ile działań już
 * policzono), rozpakuj (mnożenie jako dodawanie, potęga jako mnożenie), nawiasy (ukryte nawiasy kreski ułamkowej
 * i pierwiastka), opusc (minus przed nawiasem: nawias opuszczony, znaki w środku zmienione).
 */
import { useMemo, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, sup, useElementSize, viewWidth } from "./plansza";

/* ───────────────────────── drzewo wyrażenia ───────────────────────── */

type Op = "+" | "−" | "·" | ":";
type Node =
  | { k: "num"; id: string; v: number; paren?: boolean }
  | { k: "bin"; id: string; op: Op; a: Node; b: Node; paren?: boolean; flip?: boolean }
  | { k: "pow"; id: string; a: Node; e: Node }
  | { k: "sqrt"; id: string; a: Node }
  | { k: "neg"; id: string; a: Node }
  | { k: "frac"; id: string; a: Node; b: Node };

const num = (id: string, v: number, paren = false): Node => ({ k: "num", id, v, paren });
const bin = (id: string, op: Op, a: Node, b: Node, paren = false, flip = false): Node => ({ k: "bin", id, op, a, b, paren, flip });
const pow = (id: string, a: Node, e: Node): Node => ({ k: "pow", id, a, e });

const WYRAZENIA: Record<string, Node[]> = {
  // 2 + 3 · 4
  podstawa: [bin("s", "+", num("n2", 2), bin("m", "·", num("n3", 3), num("n4", 4)))],
  // 2 + 18 : 3 · 2
  kolejnosc: [bin("s", "+", num("n2", 2), bin("m", "·", bin("d", ":", num("n18", 18), num("n3", 3)), num("n2b", 2)))],
  // 10 − (4 − 1)
  minus: [bin("m1", "−", num("n10", 10), bin("m2", "−", num("n4", 4), num("n1", 1), true))],
  // 10 − 4 + 1 – ten sam zapis po opuszczeniu nawiasu (te same id liczb i znaków: płynne przejście)
  "minus-opuszczony": [bin("m2", "+", bin("m1", "−", num("n10", 10), num("n4", 4), false, true), num("n1", 1), false, true)],
  /* ── klasa IV (lekcja „Kolejność wykonywania działań”, SP 4) ── */
  // 6 + 3 · 4 (chleb i trzy drożdżówki)
  piekarnia: [bin("s", "+", num("n6", 6), bin("m", "·", num("n3", 3), num("n4", 4)))],
  // (6 + 4) · 4 (cztery zestawy)
  zestawy: [bin("m", "·", bin("s", "+", num("n6", 6), num("n4", 4), true), num("n4b", 4))],
  // 20 − 8 + 3 (odejmowanie i dodawanie od lewej)
  portfel: [bin("s", "+", bin("r", "−", num("n20", 20), num("n8", 8)), num("n3", 3))],
  // 24 : 6 · 2 (dzielenie i mnożenie od lewej)
  "dzielenie-mnozenie": [bin("m", "·", bin("d", ":", num("n24", 24), num("n6", 6)), num("n2", 2))],
  // 2 · 3² (potęga przed mnożeniem)
  potega: [bin("m", "·", num("n2", 2), pow("p", num("n3", 3), num("e", 2)))],
  // 50 − (4 + 2³) · 3 + 12 : 4 (metoda schodków)
  schodki: [
    bin(
      "s",
      "+",
      bin("r", "−", num("n50", 50), bin("m", "·", bin("w", "+", num("n4", 4), pow("p", num("n2", 2), num("e", 3)), true), num("n3", 3))),
      bin("d", ":", num("n12", 12), num("n4b", 4)),
    ),
  ],
  // 60 − (2 · (10 − 4) + 3²) (nawias w nawiasie)
  "nawias-w-nawiasie": [
    bin("r", "−", num("n60", 60), bin("w", "+", bin("m", "·", num("n2", 2), bin("q", "−", num("n10", 10), num("n4", 4), true)), pow("p", num("n3", 3), num("e", 2)), true)),
  ],
  // (6 + 4) / 2
  ulamek: [{ k: "frac", id: "f", a: bin("s", "+", num("n6", 6), num("n4", 4)), b: num("n2", 2) }],
  // (−2)²  oraz  −2²
  pulapka: [pow("p1", num("a", -2, true), num("e1", 2)), { k: "neg", id: "g", a: pow("p2", num("b", 2), num("e2", 2)) }],
  // (3·(5 − 2)² − √(9 + 16)) / (−2² + 9)
  cebula: [
    {
      k: "frac",
      id: "f",
      a: bin(
        "l",
        "−",
        bin("m", "·", num("n3", 3), pow("p", bin("r", "−", num("n5", 5), num("n2", 2), true), num("e", 2))),
        { k: "sqrt", id: "q", a: bin("u", "+", num("n9", 9), num("n16", 16)) },
      ),
      b: bin("t", "+", { k: "neg", id: "g", a: pow("p2", num("n2b", 2), num("e2", 2)) }, num("n9b", 9)),
    },
  ],
};

/** Wyrażenia z lekcji klasy IV – przy dodawaniu i odejmowaniu podpowiedź „od lewej do prawej”. */
const KLASA4 = new Set(["piekarnia", "zestawy", "portfel", "dzielenie-mnozenie", "potega", "schodki", "nawias-w-nawiasie"]);

const kids = (n: Node): Node[] =>
  n.k === "num" ? [] : n.k === "bin" || n.k === "frac" ? [n.a, n.b] : n.k === "pow" ? [n.a, n.e] : [n.a];

function value(n: Node): number {
  switch (n.k) {
    case "num":
      return n.v;
    case "bin": {
      const a = value(n.a);
      const b = value(n.b);
      return n.op === "+" ? a + b : n.op === "−" ? a - b : n.op === "·" ? a * b : a / b;
    }
    case "pow":
      return value(n.a) ** value(n.e);
    case "sqrt":
      return Math.sqrt(value(n.a));
    case "neg":
      return -value(n.a);
    case "frac":
      return value(n.a) / value(n.b);
  }
}

/** Grupa w kolejności działań: 1 – wnętrze nawiasu / pierwiastka, 2 – potęgi, pierwiastki, minus przed potęgą,
 *  3 – mnożenie i dzielenie, 4 – dodawanie i odejmowanie, 5 – kreska ułamkowa. */
function grupa(n: Node, parent: Node | null): number {
  if ((n.k === "bin" && n.paren) || parent?.k === "sqrt") return 1;
  if (n.k === "pow" || n.k === "sqrt" || n.k === "neg") return 2;
  if (n.k === "bin") return n.op === "·" || n.op === ":" ? 3 : 4;
  return 5;
}

const POWOD: Record<number, string> = {
  1: "najpierw wnętrze nawiasu",
  2: "potęgi i pierwiastki przed mnożeniem",
  3: "mnożenie i dzielenie – od lewej",
  4: "dodawanie i odejmowanie – na końcu",
  5: "na koniec kreska ułamkowa: góra przez dół",
};

/** Następne działanie do policzenia (albo null, gdy zostały same liczby). */
function nastepne(roots: Node[], klasa4 = false): { node: Node; g: number; why: string } | null {
  let best: { node: Node; g: number; order: number; why: string } | null = null;
  let order = 0;
  const walk = (n: Node, parent: Node | null) => {
    kids(n).forEach((c) => walk(c, n));
    order++;
    if (n.k !== "num" && kids(n).every((c) => c.k === "num")) {
      const g = grupa(n, parent);
      const why =
        parent?.k === "frac"
          ? "kreska ułamkowa to ukryty nawias: najpierw cała góra i cały dół"
          : parent?.k === "sqrt"
            ? "daszek pierwiastka to ukryty nawias: najpierw to, co pod nim"
            : n.k === "neg"
              ? "minus przed potęgą działa dopiero na jej wynik"
              : klasa4 && g === 4 && parent?.k === "bin" && (parent.op === "+" || parent.op === "−")
                ? "dodawanie i odejmowanie – od lewej do prawej"
                : klasa4 && g === 2
                  ? "potęga przed mnożeniem i dodawaniem"
                  : POWOD[g]!;
      if (!best || g < best.g || (g === best.g && order < best.order)) best = { node: n, g, order, why };
    }
  };
  roots.forEach((r) => walk(r, null));
  return best;
}

function zamien(n: Node, id: string): Node {
  if (n.id === id) return { k: "num", id: n.id, v: value(n) };
  switch (n.k) {
    case "num":
      return n;
    case "bin":
      return { ...n, a: zamien(n.a, id), b: zamien(n.b, id) };
    case "frac":
      return { ...n, a: zamien(n.a, id), b: zamien(n.b, id) };
    case "pow":
      return { ...n, a: zamien(n.a, id), e: zamien(n.e, id) };
    default:
      return { ...n, a: zamien(n.a, id) };
  }
}

/** Zapis liniowy (do opisu pod rysunkiem). */
function zapis(n: Node): string {
  switch (n.k) {
    case "num":
      return n.paren ? `(${liczba(n.v, 3)})` : liczba(n.v, 3);
    case "bin": {
      const s = `${zapis(n.a)} ${n.op} ${zapis(n.b)}`;
      return n.paren ? `(${s})` : s;
    }
    case "pow":
      return n.e.k === "num" ? `${zapis(n.a)}${sup(liczba(n.e.v))}` : `${zapis(n.a)}^${zapis(n.e)}`;
    case "sqrt":
      return `√${n.a.k === "num" ? zapis(n.a) : `(${zapis(n.a)})`}`;
    case "neg":
      return n.a.k === "num" ? `−(${zapis(n.a)})` : `−${zapis(n.a)}`;
    case "frac":
      return `${zapis(n.a)} : ${zapis(n.b)}`;
  }
}

/* ───────────────────────── układ na płaszczyźnie ───────────────────────── */

type Item =
  | { kind: "text"; key: string; x: number; y: number; text: string; fs: number; role?: "op" | "num" | "flip" | "new"; node: string }
  | { kind: "box"; key: string; x: number; y: number; w: number; h: number; node: string; depth: number }
  | { kind: "paren"; key: string; x: number; y: number; w: number; h: number; side: "l" | "r"; hidden?: boolean; node: string }
  | { kind: "bar"; key: string; x: number; y: number; w: number; node: string }
  | { kind: "rad"; key: string; x: number; y: number; d: string; node: string };

interface Lay {
  w: number;
  asc: number;
  desc: number;
  items: Item[];
}

const CW: Record<string, number> = { "·": 0.32, ":": 0.32, ",": 0.3, "(": 0.36, ")": 0.36, "1": 0.5 };
const textW = (s: string, fs: number) => s.split("").reduce((a, c) => a + (CW[c] ?? 0.6), 0) * fs;

const move = (items: Item[], dx: number, dy: number): Item[] => items.map((i) => ({ ...i, x: i.x + dx, y: i.y + dy }));

function lay(n: Node, fs: number, depth: number): Lay {
  const padX = 0.17 * fs;
  const padY = 0.13 * fs;
  const boxed = (l: Lay): Lay => {
    const w = l.w + 2 * padX;
    const asc = l.asc + padY;
    const desc = l.desc + padY;
    return {
      w,
      asc,
      desc,
      items: [{ kind: "box", key: `b-${n.id}`, x: 0, y: -asc, w, h: asc + desc, node: n.id, depth }, ...move(l.items, padX, 0)],
    };
  };
  const row = (parts: (Lay | { glyph: string; key: string; role?: "op" | "flip"; gap?: number })[]): Lay => {
    let x = 0;
    let asc = 0.74 * fs;
    let desc = 0.2 * fs;
    const items: Item[] = [];
    parts.forEach((p) => {
      if ("glyph" in p) {
        const g = p.gap ?? 0.24 * fs;
        x += g;
        items.push({ kind: "text", key: p.key, x, y: 0, text: p.glyph, fs, role: p.role ?? "op", node: n.id });
        x += textW(p.glyph, fs) + g;
      } else {
        items.push(...move(p.items, x, 0));
        x += p.w;
        asc = Math.max(asc, p.asc);
        desc = Math.max(desc, p.desc);
      }
    });
    return { w: x, asc, desc, items };
  };
  const parens = (l: Lay, hidden: boolean, tag = ""): Lay => {
    const pw = 0.34 * fs;
    const top = -l.asc - 0.04 * fs;
    const h = l.asc + l.desc + 0.08 * fs;
    return {
      w: l.w + 2 * pw,
      asc: l.asc + 0.04 * fs,
      desc: l.desc + 0.04 * fs,
      items: [
        { kind: "paren", key: `${hidden ? "hp" : "p"}l-${n.id}${tag}`, x: 0, y: top, w: pw, h, side: "l", hidden, node: n.id },
        ...move(l.items, pw, 0),
        { kind: "paren", key: `${hidden ? "hp" : "p"}r-${n.id}${tag}`, x: pw + l.w, y: top, w: pw, h, side: "r", hidden, node: n.id },
      ],
    };
  };

  switch (n.k) {
    case "num": {
      const s = liczba(n.v, 3);
      const body: Lay = { w: textW(s, fs), asc: 0.74 * fs, desc: 0.2 * fs, items: [{ kind: "text", key: `t-${n.id}`, x: 0, y: 0, text: s, fs, role: "num", node: n.id }] };
      return n.paren ? parens(body, false) : body;
    }
    case "bin": {
      const inner = row([lay(n.a, fs, depth + 1), { glyph: n.op, key: `o-${n.id}`, role: n.flip ? "flip" : "op" }, lay(n.b, fs, depth + 1)]);
      return boxed(n.paren ? parens(inner, false) : inner);
    }
    case "neg":
      return boxed(row([{ glyph: "−", key: `o-${n.id}`, gap: 0.04 * fs }, lay(n.a, fs, depth + 1)]));
    case "pow": {
      const A = lay(n.a, fs, depth + 1);
      const E = lay(n.e, fs * 0.6, depth + 1);
      const lift = 0.5 * fs;
      const gap = 0.05 * fs;
      return boxed({
        w: A.w + gap + E.w,
        asc: Math.max(A.asc, lift + E.asc),
        desc: A.desc,
        items: [...A.items, ...move(E.items, A.w + gap, -lift).map((i) => (i.kind === "text" ? { ...i, key: i.key === `t-${n.e.id}` ? `x-${n.e.id}` : i.key } : i))],
      });
    }
    case "sqrt": {
      const A = parens(lay(n.a, fs, depth + 1), true);
      const rw = 0.62 * fs;
      const top = -(A.asc + 0.12 * fs);
      const right = rw + A.w + 0.06 * fs;
      const d = `M0,${-0.28 * fs} L${0.14 * fs},${-0.36 * fs} L${0.3 * fs},${A.desc} L${0.54 * fs},${top} L${right},${top}`;
      return boxed({
        w: right,
        asc: -top + 0.04 * fs,
        desc: A.desc,
        items: [{ kind: "rad", key: `r-${n.id}`, x: 0, y: 0, d, node: n.id }, ...move(A.items, rw, 0)],
      });
    }
    case "frac": {
      const A = parens(lay(n.a, fs, depth + 1), true, "a");
      const B = parens(lay(n.b, fs, depth + 1), true, "b");
      const bw = Math.max(A.w, B.w) + 0.3 * fs;
      const barY = -0.3 * fs;
      const yA = barY - 0.18 * fs - A.desc;
      const yB = barY + 0.18 * fs + B.asc;
      return boxed({
        w: bw,
        asc: A.asc - yA,
        desc: yB + B.desc,
        items: [
          ...move(A.items, (bw - A.w) / 2, yA),
          { kind: "bar", key: `k-${n.id}`, x: 0, y: barY, w: bw, node: n.id },
          ...move(B.items, (bw - B.w) / 2, yB),
        ],
      });
    }
  }
}

/* ───────────────────────── scena ───────────────────────── */

const H = 440;
const FS = 40;

function find(n: Node, pred: (n: Node) => boolean): Node | null {
  if (pred(n)) return n;
  for (const c of kids(n)) {
    const f = find(c, pred);
    if (f) return f;
  }
  return null;
}

export default function KolejnoscDzialan() {
  const scene = useScene();
  const klucz = String(useSceneValue("wyrazenie", "podstawa"));
  const opusc = !!useSceneValue("opusc", false);
  const rozpakuj = !!useSceneValue("rozpakuj", false);
  const nawiasy = !!useSceneValue("nawiasy", false);
  const krok = Math.max(0, Math.round(Number(useSceneValue("krok", 0)) || 0));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 460, 900);

  const start = WYRAZENIA[klucz === "minus" && opusc ? "minus-opuszczony" : klucz] ?? WYRAZENIA.podstawa!;

  // stan po `krok` działaniach + ostatnio policzone + następne
  const { roots, last, next, total } = useMemo(() => {
    let r = start;
    let lastDone: { text: string; id: string } | null = null;
    let total = 0;
    for (let probe = r; ; total++) {
      const nx = nastepne(probe);
      if (!nx) break;
      probe = probe.map((t) => zamien(t, nx.node.id));
    }
    for (let i = 0; i < Math.min(krok, total); i++) {
      const nx = nastepne(r)!;
      lastDone = { text: `${zapis({ ...nx.node, ...(nx.node.k === "bin" ? { paren: false } : {}) } as Node)} = ${liczba(value(nx.node), 3)}`, id: nx.node.id };
      r = r.map((t) => zamien(t, nx.node.id));
    }
    return { roots: r, last: lastDone, next: nastepne(r, KLASA4.has(klucz)), total };
  }, [start, krok, klucz]);

  // układ: kilka wyrażeń obok siebie (pułapka), wyśrodkowane, przeskalowane do szerokości
  const lays = roots.map((r) => lay(r, FS, 0));
  const GAP = 2.4 * FS;
  const totalW = lays.reduce((a, l) => a + l.w, 0) + GAP * (lays.length - 1);
  const asc = Math.max(...lays.map((l) => l.asc));
  const desc = Math.max(...lays.map((l) => l.desc));
  const s = Math.min(1.25, (W - 48) / totalW, 230 / (asc + desc));
  const midY = klucz === "pulapka" ? 140 : 186;
  const tx = (W - totalW * s) / 2;
  const ty = midY + ((asc - desc) / 2) * s;
  let cursor = 0;
  const items: Item[] = [];
  const offsets: number[] = [];
  lays.forEach((l) => {
    offsets.push(cursor);
    items.push(...move(l.items, cursor, 0));
    cursor += l.w + GAP;
  });
  const toSvg = (x: number, y: number): [number, number] => [tx + x * s, ty + y * s];
  const boxOf = (id: string | undefined) => items.find((i) => i.kind === "box" && i.node === id) as Extract<Item, { kind: "box" }> | undefined;

  const nextBox = boxOf(next?.node.id);
  const outer = items.filter((i) => i.kind === "box" && i.depth === 0) as Extract<Item, { kind: "box" }>[];
  const parenNode = roots.map((r) => find(r, (n) => n.k === "bin" && !!n.paren)).find(Boolean);
  const parenBox = boxOf(parenNode?.id);
  const bar = items.find((i) => i.kind === "bar") as Extract<Item, { kind: "bar" }> | undefined;
  const expo = items.find((i) => i.kind === "text" && i.key.startsWith("x-")) as Extract<Item, { kind: "text" }> | undefined;
  const minusGlyph = items.find((i) => i.kind === "text" && (i.key === "o-m1" || i.key === "o-g")) as Extract<Item, { kind: "text" }> | undefined;

  const sel = scene.active ?? scene.focus;
  const dim = scene.active !== null;

  // adnotacje „rozpakuj”: mnożenie jako dodawanie, potęga jako mnożenie
  const notes: { x: number; y: number; t: string }[] = [];
  if (rozpakuj) {
    roots.forEach((r, ri) => {
      const walk = (n: Node) => {
        kids(n).forEach(walk);
        const b = boxOf(n.id);
        if (!b) return;
        if (n.k === "bin" && n.op === "·" && n.a.k === "num" && n.b.k === "num" && Number.isInteger(n.a.v) && n.a.v >= 2 && n.a.v <= 5)
          notes.push({ x: b.x + b.w / 2, y: b.y + b.h, t: Array(n.a.v).fill(liczba(n.b.v)).join(" + ") });
        if (n.k === "pow" && n.a.k === "num" && n.e.k === "num" && Number.isInteger(n.e.v) && n.e.v >= 2 && n.e.v <= 5)
          notes.push({ x: b.x + b.w / 2, y: b.y + b.h, t: Array(n.e.v).fill(n.a.paren ? `(${liczba(n.a.v)})` : liczba(n.a.v)).join(" · ") });
      };
      walk(r);
      void ri;
    });
  }

  const done = !next;
  const wynik = roots.map((r) => (r.k === "num" ? liczba(r.v, 3) : "?"));
  const podpisyPulapki = klucz === "pulapka" ? [["wykładnik działa", "na cały nawias"], ["wykładnik działa", "tylko na dwójkę"]] : null;

  const box = (i: Extract<Item, { kind: "box" }>): ReactNode => {
    const isNext = i.node === next?.node.id;
    return (
      <rect
        key={i.key}
        x={0}
        y={0}
        width={i.w}
        height={i.h}
        rx={0.16 * FS}
        className="kd-box"
        style={{ transform: `translate(${i.x}px, ${i.y}px)`, width: i.w, height: i.h }}
        fill={isNext ? P.accent : "#ffffff"}
        fillOpacity={isNext ? 0.13 : 0.035}
        stroke={isNext ? P.accent : P.text}
        strokeOpacity={isNext ? 0.95 : 0.26 + Math.min(0.3, i.depth * 0.08)}
        strokeWidth={isNext ? 3.2 : 2}
        pointerEvents="none"
      />
    );
  };

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Wyrażenie ${roots.map(zapis).join(" oraz ")}`}>
      <style>{`
        .kd-box { transition: transform .55s cubic-bezier(.3,.7,.2,1), width .55s cubic-bezier(.3,.7,.2,1), height .55s cubic-bezier(.3,.7,.2,1), fill-opacity .3s, stroke-opacity .3s; }
        .kd-mv { transition: transform .55s cubic-bezier(.3,.7,.2,1), opacity .35s; }
        .kd-pop { animation: kd-pop .6s cubic-bezier(.2,.9,.3,1.2); transform-box: fill-box; transform-origin: center; }
        @keyframes kd-pop { from { opacity: 0; transform: scale(.4); fill: ${P.accent}; } 60% { fill: ${P.accent}; } to { opacity: 1; transform: scale(1); } }
        @media (prefers-reduced-motion: reduce) { .kd-box, .kd-mv { transition: none; } .kd-pop { animation: none; } }
      `}</style>

      {/* ── wyrażenie ── */}
      <g className="kd-mv" style={{ transform: `translate(${tx}px, ${ty}px) scale(${s})`, opacity: dim ? 0.42 : 1 }}>
        {items.filter((i) => i.kind === "box").map((i) => box(i as Extract<Item, { kind: "box" }>))}
        {items.map((i) => {
          if (i.kind === "text") {
            const color = i.role === "flip" ? P.accent : i.role === "op" ? P.muted : P.text;
            return (
              <g key={i.key} className="kd-mv" style={{ transform: `translate(${i.x}px, ${i.y}px)` }} pointerEvents="none">
                <text
                  className={last?.id === i.node && i.role === "num" ? "kd-pop" : undefined}
                  fontSize={i.fs}
                  fontWeight={i.role === "num" ? 600 : 400}
                  fill={color}
                  fontFamily={FONT}
                  style={{ fontVariantNumeric: "tabular-nums" }}
                >
                  {i.text}
                </text>
              </g>
            );
          }
          if (i.kind === "paren") {
            const { w, h } = i;
            const d = i.side === "l" ? `M${w * 0.82},0 Q${w * 0.05},${h / 2} ${w * 0.82},${h}` : `M${w * 0.18},0 Q${w * 0.95},${h / 2} ${w * 0.18},${h}`;
            const vis = !i.hidden || nawiasy;
            return (
              <path
                key={i.key}
                className="kd-mv"
                d={d}
                style={{ transform: `translate(${i.x}px, ${i.y}px)`, opacity: vis ? 1 : 0 }}
                fill="none"
                stroke={i.hidden ? P.accent : P.text}
                strokeWidth={i.hidden ? 2.6 : 3}
                strokeDasharray={i.hidden ? "5 5" : undefined}
                strokeLinecap="round"
                pointerEvents="none"
              />
            );
          }
          if (i.kind === "bar")
            return (
              <rect key={i.key} className="kd-mv" x={0} y={-2} width={i.w} height={4} rx={2} fill={P.text} style={{ transform: `translate(${i.x}px, ${i.y}px)` }} pointerEvents="none" />
            );
          if (i.kind === "rad")
            return (
              <path key={i.key} className="kd-mv" d={i.d} fill="none" stroke={P.text} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" style={{ transform: `translate(${i.x}px, ${i.y}px)` }} pointerEvents="none" />
            );
          return null;
        })}
        {notes.map((n, i) => (
          <text key={`n${i}`} x={n.x} y={n.y + 0.62 * FS} textAnchor="middle" fontSize={0.5 * FS} fill={P.muted} fontFamily={FONT} pointerEvents="none">
            = {n.t}
          </text>
        ))}
      </g>

      {/* podpisy pod dwoma wyrażeniami „pułapki” */}
      {podpisyPulapki &&
        lays.map((l, i) => {
          const [cx] = toSvg(offsets[i]! + l.w / 2, 0);
          return (
            <g key={`pp${i}`} pointerEvents="none">
              {podpisyPulapki[i]!.map((line, j) => (
                <text key={j} x={cx} y={ty + (desc + 1.55 * FS) * s + j * 22} textAnchor="middle" fontSize={18} fill={P.muted} fontFamily={FONT}>
                  {line}
                </text>
              ))}
              {done && (
                <text x={cx} y={ty + (desc + 1.55 * FS) * s + 62} textAnchor="middle" fontSize={24} fontWeight={700} fill={i === 0 ? P.accent : P.warn} fontFamily={FONT}>
                  = {wynik[i]}
                </text>
              )}
            </g>
          );
        })}

      {/* ── elementy do odkrywania (obrysy nad rysunkiem) ── */}
      {outer[0] && (
        <SvgPart id="paczka" anchor={toSvg(outer[0].x + outer[0].w - 10, outer[0].y - 10)}>
          {(() => {
            const x0 = Math.min(...outer.map((o) => o.x));
            const x1 = Math.max(...outer.map((o) => o.x + o.w));
            const y0 = Math.min(...outer.map((o) => o.y));
            const y1 = Math.max(...outer.map((o) => o.y + o.h));
            const [ax, ay] = toSvg(x0, y0);
            const [bx, by] = toSvg(x1, y1);
            return <rect x={ax - 8} y={ay - 8} width={bx - ax + 16} height={by - ay + 16} rx={14} fill="transparent" stroke={P.accent} strokeWidth={sel === "paczka" ? 2.5 : 0} strokeDasharray="7 6" />;
          })()}
        </SvgPart>
      )}
      {parenBox && (
        <SvgPart id="nawias" anchor={toSvg(parenBox.x + parenBox.w / 2, parenBox.y - 0.5 * FS)}>
          <rect {...rectOf(parenBox, toSvg, 6)} rx={12} fill="transparent" stroke={P.accent} strokeWidth={sel === "nawias" ? 3 : 0} />
        </SvgPart>
      )}
      {bar && (
        <SvgPart id="kreska" anchor={toSvg(bar.x + bar.w + 0.4 * FS, bar.y)}>
          <rect {...rectOf({ x: bar.x, y: bar.y - 0.18 * FS, w: bar.w, h: 0.36 * FS }, toSvg, 4)} rx={8} fill="transparent" stroke={P.accent} strokeWidth={sel === "kreska" ? 3 : 0} />
        </SvgPart>
      )}
      {expo && (
        <SvgPart id="wykladnik" anchor={toSvg(expo.x + 0.4 * FS, expo.y - 1.1 * FS)}>
          <rect {...rectOf({ x: expo.x - 0.08 * FS, y: expo.y - 0.6 * expo.fs - 0.12 * FS, w: textW(expo.text, expo.fs) + 0.16 * FS, h: 0.8 * expo.fs }, toSvg, 4)} rx={8} fill="transparent" stroke={P.accent} strokeWidth={sel === "wykladnik" ? 3 : 0} />
        </SvgPart>
      )}
      {minusGlyph && (
        <SvgPart id="minus" anchor={toSvg(minusGlyph.x + 0.3 * FS, minusGlyph.y - 1.2 * FS)}>
          <rect {...rectOf({ x: minusGlyph.x - 0.1 * FS, y: minusGlyph.y - 0.62 * FS, w: 0.8 * FS, h: 0.8 * FS }, toSvg, 2)} rx={8} fill="transparent" stroke={P.accent} strokeWidth={sel === "minus" ? 3 : 0} />
        </SvgPart>
      )}
      {nextBox && (
        <SvgPart id="nastepne" anchor={toSvg(nextBox.x + nextBox.w / 2, nextBox.y - 0.45 * FS)}>
          <rect {...rectOf(nextBox, toSvg, 9)} rx={14} fill="transparent" stroke={P.accent} strokeWidth={sel === "nastepne" ? 2.5 : 0} strokeDasharray="4 5" pointerEvents="none" />
        </SvgPart>
      )}
      {/* klik w podświetlone pudełko liczy je (nad obrysami, żeby nie przechwyciły kliknięcia) */}
      {nextBox && !dim && (
        <rect
          {...rectOf(nextBox, toSvg, 0)}
          fill="transparent"
          cursor="pointer"
          onClick={(e) => {
            e.stopPropagation();
            scene.setValue("krok", Math.min(total, krok + 1));
          }}
        />
      )}

      {/* ── opis: co już policzono, co teraz ── */}
      <SvgPart id="wynik" anchor={[W / 2 + Math.min(W / 2 - 30, 200), H - 56]}>
        <g>
          {last && (
            <text x={W / 2} y={H - 80} textAnchor="middle" fontSize={18} fill={P.muted} fontFamily={FONT}>
              ✓ {last.text}
            </text>
          )}
          <text x={W / 2} y={H - 44} textAnchor="middle" fontSize={20} fontWeight={700} fill={done ? P.text : P.accent} fontFamily={FONT}>
            {done
              ? klucz === "pulapka"
                ? `(−2)² = ${wynik[0]}, a −2² = ${wynik[1]}`
                : `Wynik: ${wynik.join(", ")}`
              : `Teraz: ${zapis({ ...next!.node, ...(next!.node.k === "bin" ? { paren: false } : {}) } as Node)}`}
          </text>
          <text x={W / 2} y={H - 18} textAnchor="middle" fontSize={15} fill={P.muted} fontFamily={FONT}>
            {done ? `policzone w ${total} ${total === 1 ? "kroku" : "krokach"}` : next!.why}
          </text>
        </g>
      </SvgPart>
    </SvgStage>
  );
}

function rectOf(b: { x: number; y: number; w: number; h: number }, toSvg: (x: number, y: number) => [number, number], pad: number) {
  const [ax, ay] = toSvg(b.x, b.y);
  const [bx, by] = toSvg(b.x + b.w, b.y + b.h);
  return { x: ax - pad, y: ay - pad, width: bx - ax + 2 * pad, height: by - ay + 2 * pad };
}
