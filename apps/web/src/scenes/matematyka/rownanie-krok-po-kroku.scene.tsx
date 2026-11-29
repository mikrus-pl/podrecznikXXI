/**
 * Równanie krok po kroku (SVG, kl. VII) – równania pierwszego stopnia na przykładach z lekcji.
 *
 * Tryby (`tryb`):
 * - "etapy" (domyślny) – równanie przekształcane etapami jak w zeszycie: wiersze wyrównane do znaku „=”,
 *   każdy nowy wiersz powstaje z poprzedniego – wyrazy przelatują na swoje miejsca (przy przenoszeniu na drugą
 *   stronę zmieniają znak), łuki pokazują opuszczanie nawiasów, podpisy „·6” – mnożenie przez NWW mianowników,
 *   skreślenia – redukcję (x² znika). Na końcu sprawdzenie L = P w równaniu wyjściowym. Działa też dla dwóch
 *   niewiadomych (wyznacz → podstaw w nawiasie → rozwiąż → oblicz drugą → sprawdź oba warunki).
 *   Stan: rownanie ("nawiasy" | "ulamki" | "proporcja" | "kwadraty" | "tozsamosc" | "sprzeczne" | "liczby" |
 *   "bilety" | "kury"), etap (0 = równanie wyjściowe). Przyciski sceny (wstecz / dalej / od nowa) są lokalne
 *   i wracają do ustawień kroku przy zmianie kroku przewodnika.
 *   Elementy: "etap", "zapis", "wniosek", "ruchy".
 * - "sprawdz" – czy liczba spełnia równanie: wstawiamy liczbę za x (liczby ujemne w nawiasie), liczymy osobno L
 *   i osobno P, porównujemy; zamek otwiera się tylko przy L = P. Liczbę wybiera się przyciskiem w scenie.
 *   Stan: rownanie ("3x-5=7" | "x2-5x+6=0" | "x3=-8" | "x3-4x=0" | "6x-1=3x+1" | "4x+1,5=2x+2" | "(x-1)/2=-3/4"),
 *   x (np. "4", "-2", "2/3", "0,25", "-1/2"), etap (0 – wybór liczby, 1 – L, 2 – P, 3 – porównanie i wniosek).
 *   Elementy: "rownanie", "liczby", "lewa", "prawa", "zamek", "ruchy".
 * - "waga" – waga szalkowa z paczkami x po obu stronach i odważnikami 1 kg: ten sam ruch na obu szalkach.
 *   Stan: rownanie ("3x+4=x+10" | "tozsamosc" | "sprzeczne"), krok (ile ruchów wykonano), zajrzyj (bool,
 *   tylko 3x + 4 = x + 10: paczki pokazują swoją masę 3 kg).
 *   Elementy: "belka", "lewa", "prawa", "pudelko", "odwaznik", "zapis", "ruchy".
 * - "zadanie" – zadanie tekstowe → równanie (`zadanie`):
 *   "zakupy" – paski cen zeszytu, długopisu i piórnika (razem 47 zł); sposob "A" (x = cena zeszytu) albo "B"
 *     (d = cena długopisu); etap 0–4 (dane, niewiadoma, wyrażenia, równanie, rozwiązanie i sprawdzenie).
 *     Elementy: "paski", "niewiadoma", "rownanie", "ruchy".
 *   "wiek" – klocki wieku Olka i taty teraz i za 12 lat; etap 0–4; przestaw (bool) – klocki 2 · (x + 12)
 *     ułożone obok klocków taty. Elementy: "teraz", "pozniej", "dwa-razy", "rownanie", "ruchy".
 *   "ruch" – rowerzysta (20 km/h) i motocyklista (70 km/h) z miast oddalonych o 180 km; t (h, 0–2,5);
 *     etap 0–3. Elementy: "droga", "rower", "motocykl", "spotkanie", "rownanie", "ruchy".
 *   "bilety" – 24 bilety (28 zł i 20 zł): normalne (x, 0–24), y = 24 − x, kwota 28x + 20y na osi 480–672 zł,
 *     rachunek 512 zł. Elementy: "bilety", "kwota", "os-kwot".
 */
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { easeInOut, useTween } from "./wspolne-2d";
import {
  ETAPY,
  SPRAWDZ,
  Segs,
  ascent,
  descent,
  hasFrac,
  parseLine,
  parseSegs,
  segsW,
  tw,
  type EtapyDef,
  type Seg,
  type Tok,
} from "./rownanie-krok-po-kroku-wspolne";

const H = 460;
const DARK = "#0b0a1c";
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clampInt = (v: unknown, lo: number, hi: number) => Math.max(lo, Math.min(hi, Math.round(Number(v)) || 0));

function useStage(minW = 360, maxW = 900) {
  const [ref, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, minW, maxW);
  // skala rysunku na ekranie (telefon: płótno prawie kwadratowe, ok. 0,75) – napisy nie mniejsze niż ok. 13,5 px
  const s = size.w && size.h ? Math.min(size.w / W, size.h / H) : 1;
  const mf = (f: number) => Math.max(f, 13.5 / Math.max(0.4, s));
  return { ref, W, narrow: W < 620, mf };
}

/** Stan lokalny (przyciski w scenie), który wraca do wartości z kroku, gdy zmieni się `key`. */
function useLocal<T>(input: T, key: string): [T, (v: T) => void] {
  const [st, setSt] = useState({ key, v: input });
  if (st.key !== key) setSt({ key, v: input });
  const v = st.key === key ? st.v : input;
  return [v, (nv: T) => setSt({ key, v: nv })];
}

/** Postęp przejścia 0 → 1, gdy etap rośnie o jeden (przycisk „dalej” albo następny krok); inaczej od razu 1. */
function useStepAnim(k: number, key: string, enabled: boolean, dur = 950): number {
  const [tr, setTr] = useState({ key, k, from: k, p: 1 });
  let cur = tr;
  if (tr.key !== key || tr.k !== k) {
    const anim = enabled && tr.key === key && k === tr.k + 1;
    cur = { key, k, from: anim ? tr.k : k, p: anim ? 0 : 1 };
    setTr(cur);
  }
  const running = cur.from !== k;
  useEffect(() => {
    if (!running) return;
    let raf = 0;
    let t0 = -1;
    const tick = (now: number) => {
      if (t0 < 0) t0 = now;
      const q = Math.min(1, Math.max(0, now - t0) / dur);
      setTr((s) => (s.key === key && s.k === k ? { ...s, p: q, from: q >= 1 ? k : s.from } : s));
      if (q < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [key, k, running, dur]);
  return running ? cur.p : 1;
}

/* ───────────────────────── przyciski w scenie ───────────────────────── */

interface BtnDef {
  key: string;
  label: string;
  on: () => void;
  tone?: "accent" | "muted" | "warn";
  segs?: Seg[];
  selected?: boolean;
}

function BtnRow({ W, y, btns, fs = 16, h = 40 }: { W: number; y: number; btns: BtnDef[]; fs?: number; h?: number }) {
  const ws = btns.map((b) => (b.segs ? segsW(b.segs, fs) : tw(b.label, fs)) + 30);
  const gap = 10;
  const total = ws.reduce((a, b) => a + b, 0) + gap * Math.max(0, btns.length - 1);
  const scale = Math.min(1, (W - 20) / Math.max(1, total));
  let x = (W - total * scale) / 2;
  return (
    <g>
      {btns.map((b, i) => {
        const w = ws[i]! * scale;
        const bx = x;
        x += w + gap * scale;
        const col = b.selected ? P.accent : b.tone === "accent" ? P.accent : b.tone === "warn" ? P.warn : P.muted;
        const f = fs * Math.max(0.86, scale);
        return (
          <g
            key={b.key}
            className="rk-btn"
            role="button"
            aria-label={b.label}
            onClick={(e) => {
              e.stopPropagation();
              b.on();
            }}
          >
            <rect x={bx} y={y} width={w} height={h} rx={h / 2} fill={col} fillOpacity={b.selected ? 0.24 : 0.12} stroke={col} strokeWidth={b.selected ? 2.2 : 1.5} />
            {b.segs ? (
              <Segs segs={b.segs} x={bx + (w - segsW(b.segs, f)) / 2} y={y + h / 2 + (hasFrac(b.segs) ? 0.3 * f : 0.34 * f)} fs={f} color={col} />
            ) : (
              <text x={bx + w / 2} y={y + h / 2 + 0.36 * f} textAnchor="middle" fontSize={f} fontWeight={600} fill={col} fontFamily={FONT}>
                {b.label}
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
}

/** Wstecz / dalej / od nowa – etapy sceny. */
function navBtns(k: number, n: number, setK: (v: number) => void, dalej = "dalej →"): BtnDef[] {
  const out: BtnDef[] = [];
  if (k > 0) out.push({ key: "wstecz", label: "← wstecz", on: () => setK(k - 1), tone: "muted" });
  if (k < n) out.push({ key: "dalej", label: dalej, on: () => setK(k + 1), tone: "accent" });
  else if (n > 0) out.push({ key: "od-nowa", label: "↺ od nowa", on: () => setK(0), tone: "muted" });
  return out;
}

const STYLE = `
  .rk-btn { cursor: pointer; }
  .rk-btn:hover rect { fill-opacity: .26; }
  .rk-in { animation: rk-in .55s cubic-bezier(.3,.7,.2,1) both; }
  .rk-mv { transition: transform .6s cubic-bezier(.3,.7,.2,1), opacity .5s; }
  @keyframes rk-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
  @media (prefers-reduced-motion: reduce) { .rk-in { animation: none; } .rk-mv { transition: none; } }
`;

/** Tekst dopasowany do szerokości (zmniejsza krój, jeśli trzeba). */
function fitFs(text: string | Seg[], maxW: number, fs: number, min = 12) {
  const w = typeof text === "string" ? tw(text, 1) : segsW(text, 1);
  return Math.max(min, Math.min(fs, maxW / Math.max(0.01, w)));
}

function Label({ x, y, text, fs = 15, color = P.muted, anchor = "middle", weight = 500 }: { x: number; y: number; text: string; fs?: number; color?: string; anchor?: "start" | "middle" | "end"; weight?: number }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={fs} fontWeight={weight} fill={color} fontFamily={FONT}>
      {text}
    </text>
  );
}

/* ═════════════════════════ tryb „etapy” ═════════════════════════ */

interface CLine {
  stage: number;
  al: boolean;
  toks: Tok[];
  segs: Seg[];
  frac: boolean;
  op?: string;
  opStage?: number;
  /** wyrównanie (przy fs = 1): lewe krawędzie wyrazów względem środka „=”, szerokości, zasięg w lewo i w prawo */
  xs: number[];
  ws: number[];
  left: number;
  right: number;
}

const GAP = 0.3;
const GAP_EQ = 0.42;

function alignToks(toks: Tok[]) {
  const ws = toks.map((t) => segsW(t.segs, 1));
  const xs = toks.map(() => 0);
  let e = toks.findIndex((t) => t.kind === "eq");
  if (e < 0) e = toks.length;
  const weq = e < toks.length ? ws[e]! : 0;
  if (e < toks.length) xs[e] = -weq / 2;
  let cur = -weq / 2 - GAP_EQ;
  for (let i = e - 1; i >= 0; i--) {
    xs[i] = cur - ws[i]!;
    cur = xs[i]! - (toks[i]!.tight ? 0 : GAP);
  }
  cur = weq / 2 + GAP_EQ;
  for (let i = e + 1; i < toks.length; i++) {
    if (i > e + 1 && !toks[i]!.tight) cur += GAP;
    xs[i] = cur;
    cur += ws[i]!;
  }
  const left = toks.length ? -Math.min(...xs) : 0;
  const right = toks.length ? Math.max(...xs.map((x, i) => x + ws[i]!)) : 0;
  return { xs, ws, left, right };
}

function compile(def: EtapyDef): CLine[] {
  const lines: CLine[] = [];
  let prevAl = false;
  const push = (defs: string[] | undefined, stage: number, al: boolean) =>
    defs?.forEach((d) => {
      if (al) {
        const toks = parseLine(d);
        // znak „=” zjeżdża z poprzedniego wiersza
        toks.forEach((t) => {
          if (t.kind === "eq") {
            t.id = "__eq";
            if (prevAl && !t.from.length) t.from = ["__eq"];
          }
        });
        const a = alignToks(toks);
        lines.push({ stage, al, toks, segs: [], frac: toks.some((t) => hasFrac(t.segs)), ...a });
        prevAl = true;
      } else {
        const segs = parseSegs(d);
        lines.push({ stage, al, toks: [], segs, frac: hasFrac(segs), xs: [], ws: [], left: 0, right: segsW(segs, 1) });
      }
    });
  push(def.start, 0, true);
  def.stages.forEach((s, i) => {
    const stage = i + 1;
    if (s.op) {
      const prev = [...lines].reverse().find((l) => l.al);
      if (prev) {
        prev.op = s.op;
        prev.opStage = stage;
      }
    }
    push(s.lines, stage, true);
    push(s.free, stage, false);
  });
  return lines;
}

/** Najnowszy wiersz (przed `before`) z wyrazem o danym id. */
function findTok(lines: CLine[], before: number, id: string): [number, number] | null {
  for (let j = before - 1; j >= 0; j--) {
    const l = lines[j]!;
    if (!l.al) continue;
    const i = l.toks.findIndex((t) => t.id === id);
    if (i >= 0) return [j, i];
  }
  return null;
}

function Etapy() {
  const scene = useScene();
  const { ref, W, narrow, mf } = useStage(360, 900);
  const klucz = String(useSceneValue("rownanie", "nawiasy"));
  const def = ETAPY[klucz] ?? ETAPY.nawiasy!;
  const N = def.stages.length;
  const etapIn = clampInt(useSceneValue("etap", 0), 0, N);
  const [kRaw, setK] = useLocal(etapIn, `${klucz}|${etapIn}|${scene.step}`);
  const k = Math.max(0, Math.min(N, kRaw));
  const p = useStepAnim(k, klucz, scene.motion > 0);
  const e = easeInOut(p);
  const anim = p < 1 && k > 0;

  const lines = useMemo(() => compile(def), [def]);
  const sys = def.start.length > 1;

  /* ── poziomo: wspólny środek „=” dla wszystkich wierszy ── */
  const m = 14;
  const OPF = 0.85;
  let maxL = 0;
  let maxR = 0;
  let maxFree = 0;
  for (const l of lines) {
    if (l.al) {
      maxL = Math.max(maxL, l.left + (sys ? 0.9 : 0));
      maxR = Math.max(maxR, l.right + (l.op ? 0.7 + tw(l.op, OPF) : 0));
    } else maxFree = Math.max(maxFree, l.right);
  }
  const avail = W - 2 * m;
  const TOP = 70;
  const BOTTOM = H - 112;
  // pionowo: cały zapis (wszystkie etapy) ma się zmieścić – wtedy żaden wiersz nie wypada i układ stoi w miejscu
  const anyRoom = def.stages.some((st) => st.arcs?.length || st.marks?.length);
  const normH = lines.reduce((a, l) => a + ascent(l.frac) + descent(l.frac), 0) + 0.5 * Math.max(0, lines.length - 1) + (anyRoom ? 0.95 : 0);
  const fsH = Math.min(narrow ? 24 : 27, avail / (maxL + maxR), avail / Math.max(1, maxFree));
  const fs = Math.max(13, Math.min(fsH, Math.max(mf(17.5), (BOTTOM - TOP) / normH)));
  const X = m + (avail - (maxL + maxR) * fs) / 2 + maxL * fs;
  const blockLeft = X - maxL * fs + (sys ? 0.9 * fs : 0);

  /* ── pionowo: wiersze widoczne w etapie kk (gdyby zabrakło miejsca, najstarsze wypadają) ── */
  const layout = (kk: number) => {
    const st = kk > 0 ? def.stages[kk - 1] : undefined;
    const needsRoom = !!(st?.arcs?.length || st?.marks?.length);
    const vis = lines.map((l, i) => ({ l, i })).filter((o) => o.l.stage <= kk);
    let src = -1;
    if (needsRoom) for (const o of vis) if (o.l.al && o.l.stage < kk) src = o.i;
    const hOf = (o: { l: CLine; i: number }) => (ascent(o.l.frac) + descent(o.l.frac)) * fs + (o.i === src ? 0.95 * fs : 0);
    const gap = 0.5 * fs;
    let from = 0;
    const total = (a: number) => vis.slice(a).reduce((s, o) => s + hOf(o), 0) + gap * Math.max(0, vis.length - a - 1);
    while (from < vis.length - 2 && total(from) > BOTTOM - TOP) from++;
    const out = new Map<number, number>();
    let y = TOP;
    for (const o of vis.slice(from)) {
      const extra = o.i === src ? 0.95 * fs : 0;
      out.set(o.i, y + extra + ascent(o.l.frac) * fs);
      y += hOf(o) + gap;
    }
    return out;
  };
  const LB = layout(k);
  const LA = anim ? layout(k - 1) : LB;

  const yOf = (i: number) => {
    const a = LA.get(i);
    const b = LB.get(i);
    if (a !== undefined && b !== undefined) return lerp(a, b, e);
    return b ?? a ?? 0;
  };
  const txOf = (l: CLine, ti: number) => X + l.xs[ti]! * fs;

  const tier = (l: CLine) => (l.stage === k ? "cur" : l.stage === k - 1 ? "prev" : "old");
  const tokCol = (t: Tok, l: CLine) => {
    const tr = tier(l);
    if (tr === "old") return P.muted;
    if (tr === "prev") return P.text;
    return t.tone === "a" ? P.accent : t.tone === "w" ? P.warn : t.kind === "x" ? P.x : t.kind === "n" ? P.y : P.text;
  };

  const stage = k > 0 ? def.stages[k - 1]! : null;
  const nodes: ReactNode[] = [];
  const overlay: ReactNode[] = [];

  const union = new Set<number>([...LA.keys(), ...LB.keys()]);
  for (const i of [...union].sort((a, b) => a - b)) {
    const l = lines[i]!;
    const inB = LB.has(i);
    const inA = LA.has(i);
    const y = yOf(i);
    const isNew = anim && l.stage === k;
    let lineOp = 1;
    let dy = 0;
    if (anim && inA && !inB) {
      lineOp = 1 - e;
      dy = -24 * e;
    }
    if (!l.al) {
      const x0 = blockLeft + l.right * fs <= W - m ? blockLeft : (W - l.right * fs) / 2;
      const col = tier(l) === "old" ? P.muted : P.text;
      nodes.push(
        <g key={`f${i}`} opacity={isNew ? e : lineOp}>
          <Segs segs={l.segs} x={x0} y={y + dy + (isNew ? 8 * (1 - e) : 0)} fs={fs} color={col} hiColor={tier(l) === "old" ? P.text : P.accent} />
        </g>,
      );
      continue;
    }
    l.toks.forEach((t, ti) => {
      const col = tokCol(t, l);
      const xB = txOf(l, ti);
      if (isNew) {
        const srcs = t.from.map((id) => findTok(lines, i, id)).filter((s): s is [number, number] => !!s && LA.has(s[0]));
        if (srcs.length === 1) {
          const [sj, si] = srcs[0]!;
          const sl = lines[sj]!;
          const x = lerp(txOf(sl, si), xB, e);
          const yy = lerp(LA.get(sj)!, y, e);
          nodes.push(<Segs key={`t${i}-${ti}`} segs={t.segs} x={x} y={yy} fs={fs} color={col} />);
        } else if (srcs.length > 1) {
          srcs.forEach(([sj, si], gi) => {
            const sl = lines[sj]!;
            const st = sl.toks[si]!;
            nodes.push(
              <Segs
                key={`g${i}-${ti}-${gi}`}
                segs={st.segs}
                x={lerp(txOf(sl, si), xB + (segsW(t.segs, fs) - segsW(st.segs, fs)) / 2, e)}
                y={lerp(LA.get(sj)!, y, e)}
                fs={fs}
                color={col}
                opacity={1 - e}
              />,
            );
          });
          nodes.push(<Segs key={`t${i}-${ti}`} segs={t.segs} x={xB} y={y} fs={fs} color={col} opacity={e} />);
        } else nodes.push(<Segs key={`t${i}-${ti}`} segs={t.segs} x={xB} y={y} fs={fs} color={col} opacity={e} />);
      } else nodes.push(<Segs key={`t${i}-${ti}`} segs={t.segs} x={xB} y={y + dy} fs={fs} color={col} opacity={lineOp} />);
    });
    // zapis działania po prawej stronie wiersza
    if (l.op && l.opStage !== undefined && k >= l.opStage) {
      const opOp = anim && l.opStage === k ? e : 1;
      nodes.push(
        <text
          key={`op${i}`}
          x={X + (l.right + 0.7) * fs}
          y={y + dy}
          fontSize={OPF * fs}
          fontWeight={600}
          fill={l.opStage === k ? P.accent : P.dim}
          fontFamily={FONT}
          opacity={opOp * lineOp}
          style={{ whiteSpace: "pre" }}
        >
          {l.op}
        </text>,
      );
    }
  }

  // klamra układu dwóch równań
  if (sys) {
    const ys = [0, 1].map((i) => (LB.has(i) || LA.has(i) ? yOf(i) : null));
    if (ys[0] !== null && ys[1] !== null) {
      const top = ys[0]! - 0.85 * fs;
      const bot = ys[1]! + 0.35 * fs;
      const mid = (top + bot) / 2;
      const bx = X - (Math.max(lines[0]!.left, lines[1]!.left) + 0.45) * fs;
      const r = 0.22 * fs;
      nodes.push(
        <path
          key="klamra"
          d={`M${bx + r},${top} Q${bx},${top} ${bx},${top + r} L${bx},${mid - r} Q${bx},${mid} ${bx - r},${mid} Q${bx},${mid} ${bx},${mid + r} L${bx},${bot - r} Q${bx},${bot} ${bx + r},${bot}`}
          fill="none"
          stroke={k <= 1 ? P.text : P.muted}
          strokeWidth={1.8}
        />,
      );
    }
  }

  // łuki, podpisy, skreślenia i ramki na poprzednim wierszu
  if (stage) {
    const op = anim ? e : 1;
    const before = lines.findIndex((l) => l.stage === k);
    const at = (id: string) => {
      const s = findTok(lines, before < 0 ? lines.length : before, id);
      if (!s || !LB.has(s[0])) return null;
      const [j, ti] = s;
      const l = lines[j]!;
      const t = l.toks[ti]!;
      const x = txOf(l, ti);
      const w = segsW(t.segs, fs);
      const y = yOf(j);
      const fr = hasFrac(t.segs);
      return { x, w, y, top: y - ascent(fr) * fs, bot: y + descent(fr) * fs };
    };
    (stage.arcs ?? []).forEach(([a, b], ai) => {
      const A = at(a);
      const B = at(b);
      if (!A || !B) return;
      const x1 = A.x + A.w / 2;
      const x2 = B.x + B.w / 2;
      const t1 = A.top - 0.06 * fs;
      const t2 = B.top - 0.06 * fs;
      const hgt = Math.min(0.9 * fs, 0.35 * fs + 0.1 * Math.abs(x2 - x1));
      const cy = Math.min(t1, t2) - hgt;
      const ah = 0.22 * fs;
      overlay.push(
        <g key={`arc${ai}`} opacity={op}>
          <path d={`M${x1},${t1} Q${(x1 + x2) / 2},${cy} ${x2},${t2}`} fill="none" stroke={P.accent} strokeWidth={1.7} />
          <path d={`M${x2 - ah * 0.7},${t2 - ah} L${x2},${t2} L${x2 + ah * 0.5},${t2 - ah}`} fill="none" stroke={P.accent} strokeWidth={1.7} strokeLinejoin="round" />
        </g>,
      );
    });
    (stage.marks ?? []).forEach(([id, txt], mi) => {
      const A = at(id);
      if (!A) return;
      overlay.push(
        <text key={`mk${mi}`} x={A.x + A.w / 2} y={A.top - 0.28 * fs} textAnchor="middle" fontSize={0.74 * fs} fontWeight={700} fill={P.accent} fontFamily={FONT} opacity={op}>
          {txt}
        </text>,
      );
    });
    (stage.strike ?? []).forEach((id, si) => {
      const A = at(id);
      if (!A) return;
      overlay.push(
        <line key={`st${si}`} x1={A.x - 3} x2={lerp(A.x - 3, A.x + A.w + 3, op)} y1={A.y - 0.3 * fs} y2={A.y - 0.3 * fs} stroke={P.accent} strokeWidth={2.6} strokeLinecap="round" />,
      );
    });
    (stage.box ?? []).forEach((id, bi) => {
      const A = at(id);
      if (!A) return;
      overlay.push(
        <rect
          key={`bx${bi}`}
          x={A.x - 0.16 * fs}
          y={A.top - 0.08 * fs}
          width={A.w + 0.32 * fs}
          height={A.bot - A.top + 0.16 * fs}
          rx={6}
          fill={P.accent}
          fillOpacity={0.08}
          stroke={P.accent}
          strokeWidth={1.6}
          opacity={op}
        />,
      );
    });
  }

  /* ── nagłówek, wniosek, przyciski ── */
  const label = k === 0 ? def.startLabel : stage!.label;
  const small = k === 0 ? (sys ? "zapisujemy treść dwoma równaniami" : "równanie wyjściowe") : `etap ${k} z ${N}`;
  const lfs = fitFs(label, W - 24, mf(narrow ? 17 : 18));
  const verdict = stage?.verdict;
  const vTone = stage?.tone === "w" ? P.warn : P.accent;
  // znacznik „zapis” na lewym marginesie, w połowie widocznych wierszy (nie zasłania pierwszego wyrazu)
  const ys = [...LB.values()];
  const anchorY = ys.length ? (Math.min(...ys) + Math.max(...ys)) / 2 : TOP;

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Równanie krok po kroku: ${label}`}>
      <style>{STYLE}</style>
      <SvgPart id="etap" anchor={[Math.min(W - 18, W / 2 + (tw(label, lfs) / 2 + 18)), 40]}>
        <Label x={W / 2} y={22} text={small} fs={mf(13)} color={P.dim} />
        <Label x={W / 2} y={46} text={label} fs={lfs} color={P.text} weight={650} />
      </SvgPart>
      <SvgPart id="zapis" anchor={[Math.max(18, blockLeft - 26), anchorY - 0.3 * fs]}>
        <rect x={m} y={TOP - 6} width={W - 2 * m} height={BOTTOM - TOP + 6} fill="transparent" />
        {nodes}
        {overlay}
      </SvgPart>
      {verdict && (
        <SvgPart id="wniosek" anchor={[W - 22, H - 96]}>
          <g key={`${klucz}-${k}`} className="rk-in">
            {verdict.map((v, vi) => {
              const segs = parseSegs(v);
              const f = fitFs(segs, W - 28, mf(narrow ? 16 : 17));
              return <Segs key={vi} segs={segs} x={(W - segsW(segs, f)) / 2} y={H - 92 + vi * 24 - (verdict.length - 1) * 12} fs={f} color={vTone} />;
            })}
          </g>
        </SvgPart>
      )}
      <SvgPart id="ruchy" anchor={[W - 20, H - 34]}>
        <BtnRow W={W} y={H - 54} btns={navBtns(k, N, setK)} fs={mf(16)} />
      </SvgPart>
    </SvgStage>
  );
}

/* ═════════════════════════ tryb „sprawdz” ═════════════════════════ */

/** „-2” → „−2”, „2/3” → „[2;3]”, „-1/2” → „−[1;2]”, „0.25” → „0,25”. */
function normX(s: string) {
  let v = s.trim().replace(/-/g, "−").replace(/\./g, ",");
  const f = /^(−?)(\d+)\/(\d+)$/.exec(v);
  if (f) v = `${f[1]}[${f[2]};${f[3]}]`;
  return v;
}

function Zamek({ x, y, open, col }: { x: number; y: number; open: boolean; col: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d={open ? "M-7,-4 L-7,-13 A7,7 0 0 1 7,-13 L7,-10" : "M-7,-4 L-7,-11 A7,7 0 0 1 7,-11 L7,-4"}
        fill="none"
        stroke={col}
        strokeWidth={3}
        strokeLinecap="round"
        style={{ transition: "d .4s" }}
      />
      <rect x={-11} y={-4} width={22} height={17} rx={3.5} fill={col} fillOpacity={0.22} stroke={col} strokeWidth={2} />
      <circle cx={0} cy={4} r={2.2} fill={col} />
    </g>
  );
}

function Sprawdz() {
  const scene = useScene();
  const { ref, W, narrow, mf } = useStage(360, 900);
  const klucz = String(useSceneValue("rownanie", "3x-5=7"));
  const def = SPRAWDZ[klucz] ?? SPRAWDZ["3x-5=7"]!;
  const xIn = normX(String(useSceneValue("x", def.kandydaci[0]!.v)));
  const etapIn = clampInt(useSceneValue("etap", 0), 0, 3);
  const rk = `${klucz}|${xIn}|${etapIn}|${scene.step}`;
  const [xv, setX] = useLocal(xIn, rk);
  const [k, setK] = useLocal(etapIn, rk);
  const cand = def.kandydaci.find((c) => c.v === xv) ?? def.kandydaci[0]!;
  const [Lv, Pv] = def.f(cand.num);
  const ok = Math.abs(Lv - Pv) < 1e-9;

  /* równanie u góry */
  const sL = parseSegs(def.L);
  const sP = parseSegs(def.P);
  const sEq = parseSegs(" = ");
  const eqNorm = segsW(sL, 1) + segsW(sEq, 1) + segsW(sP, 1);
  const efs = Math.min(narrow ? 28 : 32, (W - 40) / eqNorm);
  const ex0 = (W - eqNorm * efs) / 2;
  const wL = segsW(sL, efs);
  const wEq = segsW(sEq, efs);
  const wP = segsW(sP, efs);
  const eFrac = hasFrac(sL) || hasFrac(sP);
  const eqY = eFrac ? 56 : 50;
  const brY = eqY + descent(eFrac) * efs + 4;

  /* obliczenia – wspólna szerokość dla wszystkich liczb tego równania (układ się nie przesuwa) */
  const allLines = def.kandydaci.flatMap((c) => [...c.L, ...c.P]).map(parseSegs);
  const cfs = Math.min(mf(narrow ? 20 : 22), (W - 30) / Math.max(...allLines.map((s) => segsW(s, 1))));
  const cx0 = (W - Math.max(...allLines.map((s) => segsW(s, cfs)))) / 2;
  const indent = tw("L ", cfs);
  const block = (rows: string[], y0: number) => {
    let y = y0;
    const out: ReactNode[] = [];
    rows.forEach((r, i) => {
      const segs = parseSegs(r);
      const fr = hasFrac(segs);
      y += ascent(fr) * cfs;
      out.push(<Segs key={i} segs={segs} x={cx0 + (i === 0 ? 0 : indent)} y={y} fs={cfs} color={P.text} />);
      y += descent(fr) * cfs + 0.42 * cfs;
    });
    return { out, end: y };
  };
  const chipY = 100;
  const chipH = def.kandydaci.some((c) => c.v.includes("[")) ? 48 : 40;
  const yL0 = chipY + chipH + 22;
  const bL = block(cand.L, yL0);
  const bP = block(cand.P, bL.end + 6);
  const vY = H - 92;

  const chips: BtnDef[] = def.kandydaci.map((c) => ({
    key: c.v,
    label: `x = ${c.v.replace(/\[(\d+);(\d+)\]/, "$1/$2")}`,
    segs: parseSegs(`x = ${c.v}`),
    on: () => setX(c.v),
    selected: c.v === cand.v,
  }));
  const dalej = ["policz L →", "policz P →", "porównaj →"];
  const nav: BtnDef[] =
    k < 3 ? [{ key: "dalej", label: dalej[k]!, on: () => setK(k + 1), tone: "accent" }] : [{ key: "od-nowa", label: "↺ od nowa", on: () => setK(0), tone: "muted" }];
  if (k > 0 && k < 3) nav.unshift({ key: "wstecz", label: "← wstecz", on: () => setK(k - 1), tone: "muted" });

  const hints = ["wybierz liczbę i wstaw ją za x", "lewą stronę liczymy osobno", "prawą stronę też osobno – nic nie przenosimy", ""];
  const vSegs = parseSegs(ok ? `L = P, więc x = ${cand.v} spełnia równanie` : `L ≠ P, więc x = ${cand.v} nie spełnia równania`);
  const vfs = fitFs(vSegs, W - 80, mf(narrow ? 17 : 19));
  const vW = k >= 3 ? segsW(vSegs, vfs) + 34 : Math.min(W - 30, tw(hints[k]!, mf(15)) + 34);
  const zx = (W - vW) / 2 + 11;
  const zamekCol = k < 3 ? P.dim : ok ? P.accent : P.warn;

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Sprawdzanie: ${def.L} = ${def.P}, x = ${cand.v}`}>
      <style>{STYLE}</style>
      <SvgPart id="rownanie" anchor={[Math.min(W - 18, ex0 + wL + wEq + wP + 18), eqY - 18]}>
        <Segs segs={sL} x={ex0} y={eqY} fs={efs} color={P.text} />
        <Segs segs={sEq} x={ex0 + wL} y={eqY} fs={efs} color={P.muted} />
        <Segs segs={sP} x={ex0 + wL + wEq} y={eqY} fs={efs} color={P.text} />
        {[
          { x: ex0, w: wL, t: "L", on: k === 1 },
          { x: ex0 + wL + wEq, w: wP, t: "P", on: k === 2 },
        ].map((b) => (
          <g key={b.t}>
            <path d={`M${b.x},${brY} L${b.x},${brY + 5} L${b.x + b.w},${brY + 5} L${b.x + b.w},${brY}`} fill="none" stroke={b.on ? P.accent : P.faint} strokeWidth={1.6} />
            <Label x={b.x + b.w / 2} y={brY + 21} text={b.t} fs={mf(14)} color={b.on ? P.accent : P.muted} weight={700} />
          </g>
        ))}
      </SvgPart>
      <SvgPart id="liczby" anchor={[W - 18, chipY + chipH / 2]}>
        <BtnRow W={W} y={chipY} btns={chips} fs={mf(narrow ? 17 : 18)} h={chipH} />
      </SvgPart>
      {k >= 1 && (
        <SvgPart id="lewa" anchor={[Math.max(16, cx0 - 16), yL0 + 12]}>
          <g key={`L${cand.v}`} className="rk-in">
            {bL.out}
          </g>
        </SvgPart>
      )}
      {k >= 2 && (
        <SvgPart id="prawa" anchor={[Math.max(16, cx0 - 16), bL.end + 18]}>
          <g key={`P${cand.v}`} className="rk-in">
            {bP.out}
          </g>
        </SvgPart>
      )}
      <SvgPart id="zamek" anchor={[Math.max(16, zx - 26), vY - 4]}>
        <Zamek x={zx} y={vY - 4} open={k >= 3 && ok} col={zamekCol} />
        {k >= 3 ? (
          <g key={`v${cand.v}`} className="rk-in">
            <Segs segs={vSegs} x={zx + 23} y={vY + 2} fs={vfs} color={ok ? P.accent : P.warn} />
          </g>
        ) : (
          <Label x={zx + 23} y={vY + 2} text={hints[k]!} fs={fitFs(hints[k]!, W - zx - 36, mf(15))} color={P.muted} anchor="start" />
        )}
      </SvgPart>
      <SvgPart id="ruchy" anchor={[W - 20, H - 34]}>
        <BtnRow W={W} y={H - 54} btns={nav} fs={mf(16)} />
      </SvgPart>
    </SvgStage>
  );
}

/* ═════════════════════════ tryb „waga” ═════════════════════════ */

interface WagaDef {
  /** [paczki z lewej, kg z lewej, paczki z prawej, kg z prawej] po kolejnych ruchach */
  s: [number, number, number, number][];
  ops: string[];
  zapis: string[];
  /** masa paczki do przechyłu (w tożsamościowym i sprzecznym dowolna – liczy się tylko różnica) */
  m: number;
}

const WAGI: Record<string, WagaDef> = {
  "3x+4=x+10": {
    s: [
      [3, 4, 1, 10],
      [2, 4, 0, 10],
      [2, 0, 0, 6],
      [1, 0, 0, 3],
    ],
    ops: ["− x", "− 4", ": 2"],
    zapis: ["3x + 4 = x + 10", "2x + 4 = 10", "2x = 6", "x = 3"],
    m: 3,
  },
  tozsamosc: {
    s: [
      [2, 6, 2, 6],
      [0, 6, 0, 6],
      [0, 0, 0, 0],
    ],
    ops: ["− 2x", "− 6"],
    zapis: ["2x + 6 = 2x + 6", "6 = 6", "0 = 0"],
    m: 2,
  },
  sprzeczne: {
    s: [
      [2, 6, 2, 11],
      [0, 6, 0, 11],
      [0, 0, 0, 5],
    ],
    ops: ["− 2x", "− 6"],
    zapis: ["2x + 6 = 2x + 11", "6 = 11", "0 = 5"],
    m: 2,
  },
};

function Waga() {
  const scene = useScene();
  const { ref, W, narrow, mf } = useStage(380, 900);
  const klucz = String(useSceneValue("rownanie", "3x+4=x+10"));
  const key = WAGI[klucz] ? klucz : "3x+4=x+10";
  const def = WAGI[key]!;
  const zajrzyj = !!useSceneValue("zajrzyj", false) && key === "3x+4=x+10";
  const n = def.ops.length;
  const krokIn = clampInt(useSceneValue("krok", 0), 0, n);
  const [kRaw, setK] = useLocal(krokIn, `${key}|${krokIn}|${scene.step}`);
  const k = Math.max(0, Math.min(n, kRaw));
  const sc = narrow ? 0.84 : 1;
  const [A, B, C, D] = def.s[k]!;
  const next = k < n ? def.ops[k]! : null;
  const masaL = A * def.m + B;
  const masaR = C * def.m + D;

  const u = 16 * sc;
  const ug = 2.5 * sc;
  const bw = 34 * sc;
  const bh = 44 * sc;
  const PW = 196 * sc;
  const GG = 14 * sc;
  const cx = W / 2;
  const HB = Math.min(252, W / 2 - PW / 2 - 10);
  const pivotY = 82;
  const SL = 150;
  const baseY = 294;

  const theta = Math.max(-11, Math.min(11, (masaR - masaL) * 1.6)) * (Math.PI / 180);
  const [th] = useTween([theta], 5, scene.motion > 0);
  const lx = cx - HB * Math.cos(th!);
  const ly = pivotY - HB * Math.sin(th!);
  const rx = cx + HB * Math.cos(th!);
  const ry = pivotY + HB * Math.sin(th!);
  const lpy = ly + SL;
  const rpy = ry + SL;

  type Pt = { x: number; y: number };
  /** Rozmieszczenie paczek i odważników na szalce; g > 1 – podział na g równych części. */
  const side = (nb: number, nu: number, g: number) => {
    const boxes: Pt[] = [];
    const units: Pt[] = [];
    const div: number[] = [];
    let x = 0;
    const perB = g > 1 && nb ? nb / g : nb;
    for (let i = 0; i < nb; i++) {
      boxes.push({ x, y: -bh });
      x += bw + (g > 1 && (i + 1) % perB === 0 && i < nb - 1 ? GG : 6 * sc);
      if (g > 1 && (i + 1) % perB === 0 && i < nb - 1) div.push(x - GG / 2);
    }
    if (nb) x += -6 * sc + (nu ? 10 * sc : 0);
    const perU = g > 1 && nu ? nu / g : nu;
    let col = 0;
    let inCol = 0;
    for (let i = 0; i < nu; i++) {
      units.push({ x: x + col * (u + ug), y: -(inCol + 1) * (u + ug) });
      inCol++;
      const groupEnd = g > 1 && (i + 1) % perU === 0 && i < nu - 1;
      if (inCol === 5 || groupEnd) {
        col++;
        inCol = 0;
      }
      if (groupEnd) {
        x += GG;
        div.push(x + col * (u + ug) - GG / 2 - ug / 2);
      }
    }
    const total = Math.max(0, ...boxes.map((b) => b.x + bw), ...units.map((q) => q.x + u));
    const off = -total / 2;
    return { boxes: boxes.map((p) => ({ x: p.x + off, y: p.y })), units: units.map((p) => ({ x: p.x + off, y: p.y })), div: div.map((d) => d + off) };
  };
  const layouts = useMemo(
    () =>
      def.s.map((st, i) => {
        const op = def.ops[i];
        const g = op && op.startsWith(":") ? Number(op.slice(1).trim()) : 1;
        return { L: side(st[0], st[1], g), R: side(st[2], st[3], g) };
      }),
    [key, sc], // eslint-disable-line react-hooks/exhaustive-deps
  );
  const cur = layouts[k]!;
  const s0 = def.s[0]!;
  const sel = scene.active ?? scene.focus;

  /** Pozycja elementu: obecny – z bieżącego układu; zdjęty – z ostatniego układu, w którym był (i w górę). */
  const where = (sideKey: "L" | "R", kind: "boxes" | "units", i: number) => {
    const list = cur[sideKey][kind];
    if (i < list.length) return { ...list[i]!, gone: false };
    for (let j = k - 1; j >= 0; j--) {
      const l = layouts[j]![sideKey][kind];
      if (i < l.length) return { ...l[i]!, gone: true };
    }
    return { x: 0, y: 0, gone: true };
  };

  const drawSide = (sideKey: "L" | "R") => {
    const nb = sideKey === "L" ? s0[0] : s0[2];
    const nu = sideKey === "L" ? s0[1] : s0[3];
    const out: ReactNode[] = [];
    for (let i = 0; i < nb; i++) {
      const p = where(sideKey, "boxes", i);
      const mini = 6 * sc;
      out.push(
        <g key={`b${i}`} className="rk-mv" style={{ transform: `translate(${p.x}px, ${p.y + (p.gone ? -70 : 0)}px)`, opacity: p.gone ? 0 : 1 }}>
          <rect x={0} y={0} width={bw} height={bh} rx={5 * sc} fill={P.x} fillOpacity={zajrzyj ? 0.16 : 0.85} stroke={P.x} strokeWidth={2} />
          {zajrzyj ? (
            Array.from({ length: def.m }, (_, j) => (
              <rect key={j} x={bw / 2 - mini - 1 + (j % 2) * (mini + 2)} y={bh - 4 * sc - (Math.floor(j / 2) + 1) * (mini + 2)} width={mini} height={mini} rx={1.5} fill={P.y} />
            ))
          ) : (
            <text x={bw / 2} y={bh / 2 + 8 * sc} textAnchor="middle" fontSize={24 * sc} fontWeight={700} fontStyle="italic" fill={DARK} fontFamily={FONT}>
              x
            </text>
          )}
        </g>,
      );
    }
    for (let i = 0; i < nu; i++) {
      const p = where(sideKey, "units", i);
      out.push(
        <rect
          key={`u${i}`}
          className="rk-mv"
          x={0}
          y={0}
          width={u}
          height={u}
          rx={3 * sc}
          fill={P.y}
          fillOpacity={0.85}
          stroke={DARK}
          strokeWidth={1}
          style={{ transform: `translate(${p.x}px, ${p.y + (p.gone ? -70 : 0)}px)`, opacity: p.gone ? 0 : 1 }}
        />,
      );
    }
    return out;
  };

  const pan = (px: number, py: number, sideKey: "L" | "R") => (
    <>
      <path d={`M${px},${py - SL} L${px - PW / 2 + 8},${py} M${px},${py - SL} L${px + PW / 2 - 8},${py}`} stroke={P.faint} strokeWidth={1.6} fill="none" />
      <g style={{ transform: `translate(${px}px, ${py}px)` }}>
        {drawSide(sideKey)}
        {cur[sideKey].div.map((dx, i) => (
          <line key={`d${i}`} x1={dx} x2={dx} y1={-bh - 18 * sc} y2={4} stroke={P.accent} strokeWidth={2} strokeDasharray="5 5" />
        ))}
        <path d={`M${-PW / 2},0 L${PW / 2},0 L${PW / 2 - 16},14 L${-PW / 2 + 16},14 Z`} fill="rgba(242,241,248,0.14)" stroke={P.line} strokeWidth={2} strokeLinejoin="round" />
      </g>
    </>
  );

  /* zapis */
  const last = k === n;
  let prev = k > 0 ? `${def.zapis[k - 1]}   | ${def.ops[k - 1]}` : "";
  let main = def.zapis[k]!;
  let mainCol: string = P.text;
  let note = "";
  if (key === "3x+4=x+10") {
    if (zajrzyj && k === 0) {
      prev = "sprawdzenie dla x = 3";
      main = "3 · 3 + 4 = 13 = 3 + 10";
      mainCol = P.accent;
      note = "obie szalki ważą po 13 kg";
    } else if (last) {
      mainCol = P.accent;
      note = "jedna paczka waży 3 kg";
    } else note = next!.startsWith(":") ? "podziel obie szalki na 2 równe części" : `zdejmij ${next!.slice(2)} z obu szalek naraz`;
  } else if (key === "tozsamosc") {
    if (last) {
      mainCol = P.accent;
      note = "zawsze równowaga – pasuje każda masa paczki";
    } else note = k === 0 ? "obie szalki ważą tyle samo, ile by ważyła paczka" : "zdejmij 6 kg z obu szalek";
  } else {
    if (k > 0) {
      mainCol = P.warn;
      main = `${main}  (fałsz)`;
    }
    note = last ? "prawa szalka zawsze cięższa o 5 kg – nic jej nie wyrówna" : k === 0 ? "prawa szalka cięższa – czy jakaś masa paczki to zmieni?" : "zdejmij 6 kg z obu szalek";
  }

  const btns: BtnDef[] = [];
  if (next) btns.push({ key: "obie", label: `${next} z obu stron`, on: () => setK(k + 1), tone: "accent" });
  if (k > 0) btns.push({ key: "od-nowa", label: "↺ od nowa", on: () => setK(0), tone: "muted" });

  const Lbox = where("L", "boxes", 0);
  const U0 = cur.R.units[0] ? { ...cur.R.units[0]!, side: "R" as const } : cur.L.units[0] ? { ...cur.L.units[0]!, side: "L" as const } : null;

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Waga szalkowa: ${main}`}>
      <style>{STYLE}</style>
      <g>
        <rect x={14} y={14} width={13} height={13} rx={2.5} fill={P.y} fillOpacity={0.85} />
        <Label x={33} y={26} text="1 kg" fs={mf(14)} anchor="start" />
        <rect x={40 + tw("1 kg", mf(14))} y={11} width={15} height={18} rx={3} fill={P.x} fillOpacity={0.85} />
        <Label x={61 + tw("1 kg", mf(14))} y={26} text="paczka x" fs={mf(14)} anchor="start" />
      </g>
      <path d={`M${cx},${pivotY} L${cx},${baseY}`} stroke={P.line} strokeWidth={6} strokeLinecap="round" />
      <path d={`M${cx - 54},${baseY + 6} Q${cx},${baseY - 14} ${cx + 54},${baseY + 6} Z`} fill="rgba(242,241,248,0.16)" stroke={P.line} strokeWidth={2} />
      {pan(lx, lpy, "L")}
      {pan(rx, rpy, "R")}
      <SvgPart id="belka" anchor={[cx + 40, pivotY - 34]}>
        <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={P.text} strokeWidth={7} strokeLinecap="round" />
        <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="transparent" strokeWidth={24} />
        <path d={`M${cx - 30},${pivotY + 52} A 60 60 0 0 1 ${cx + 30},${pivotY + 52}`} fill="none" stroke={P.faint} strokeWidth={2} />
        <line x1={cx} y1={pivotY} x2={cx - 56 * Math.sin(th!)} y2={pivotY + 56 * Math.cos(th!)} stroke={Math.abs(theta) < 1e-6 ? P.accent : P.warn} strokeWidth={3} strokeLinecap="round" />
        <circle cx={cx} cy={pivotY} r={8} fill={DARK} stroke={P.text} strokeWidth={3} />
      </SvgPart>
      <SvgPart id="lewa" anchor={[lx - PW / 2 + 14, lpy + 40]}>
        <rect x={lx - PW / 2} y={lpy - 110 * sc} width={PW} height={110 * sc + 16} fill="transparent" stroke={sel === "lewa" ? P.accent : "none"} strokeWidth={2} strokeDasharray="6 6" rx={10} />
      </SvgPart>
      <SvgPart id="prawa" anchor={[rx + PW / 2 - 14, rpy + 40]}>
        <rect x={rx - PW / 2} y={rpy - 110 * sc} width={PW} height={110 * sc + 16} fill="transparent" stroke={sel === "prawa" ? P.accent : "none"} strokeWidth={2} strokeDasharray="6 6" rx={10} />
      </SvgPart>
      {!Lbox.gone && (
        <SvgPart id="pudelko" anchor={[lx + Lbox.x + bw / 2, lpy + Lbox.y - 22]}>
          <rect x={lx + Lbox.x - 4} y={lpy + Lbox.y - 4} width={bw + 8} height={bh + 8} rx={8} fill="transparent" stroke={sel === "pudelko" ? P.accent : "none"} strokeWidth={2.5} />
        </SvgPart>
      )}
      {U0 && (
        <SvgPart id="odwaznik" anchor={[(U0.side === "L" ? lx : rx) + U0.x + u / 2, (U0.side === "L" ? lpy : rpy) + 34]}>
          <rect
            x={(U0.side === "L" ? lx : rx) + U0.x - 3}
            y={(U0.side === "L" ? lpy : rpy) + U0.y - 3}
            width={u + 6}
            height={u + 6}
            rx={5}
            fill="transparent"
            stroke={sel === "odwaznik" ? P.accent : "none"}
            strokeWidth={2.5}
          />
        </SvgPart>
      )}
      <SvgPart id="zapis" anchor={[W / 2 + Math.min(W / 2 - 26, 190), 350]}>
        <rect x={W / 2 - 170} y={312} width={340} height={64} fill="transparent" />
        {prev && <Label x={W / 2} y={326} text={prev} fs={fitFs(prev, W - 24, mf(16))} color={P.muted} />}
        <text x={W / 2} y={360} textAnchor="middle" fontSize={fitFs(main, W - 30, narrow ? 28 : 30)} fontWeight={700} fill={mainCol} fontFamily={FONT}>
          {main}
        </text>
      </SvgPart>
      <SvgPart id="ruchy" anchor={[W - 22, 400]}>
        {btns.length > 0 && <BtnRow W={W} y={376} btns={btns} fs={mf(16)} />}
        <Label x={W / 2} y={btns.length ? 442 : 400} text={note} fs={fitFs(note, W - 24, mf(15))} />
      </SvgPart>
    </SvgStage>
  );
}

/* ═════════════════════════ tryb „zadanie” ═════════════════════════ */

type Piece = { key: string; len: number; kind: "x" | "n" | "cut"; label: string };

/** Pasek z kawałków (rysunek do zadania): x – niewiadoma, n – znana liczba, cut – kawałek odjęty (przerywany). */
function Bar({ pieces, x0, y, kpx, h = 30, hiKey }: { pieces: Piece[]; x0: number; y: number; kpx: number; h?: number; hiKey?: string[] }) {
  let x = x0;
  return (
    <g>
      {pieces.map((pc) => {
        const w = pc.len * kpx;
        const px = x;
        x += w;
        const col = pc.kind === "x" ? P.x : pc.kind === "n" ? P.y : P.muted;
        const hi = hiKey?.includes(pc.key);
        return (
          <g key={pc.key} className="rk-mv" style={{ transform: `translate(${px}px, ${y}px)` }}>
            <rect
              x={0.8}
              y={0}
              width={Math.max(1, w - 1.6)}
              height={h}
              rx={4}
              fill={col}
              fillOpacity={pc.kind === "cut" ? 0 : 0.26}
              stroke={hi ? P.accent : col}
              strokeWidth={hi ? 2.6 : 1.6}
              strokeDasharray={pc.kind === "cut" ? "5 4" : undefined}
            />
            {w >= 16 && pc.label && (
              <text x={w / 2} y={h / 2 + 5.5} textAnchor="middle" fontSize={Math.min(16, w * 0.5)} fontWeight={650} fill={pc.kind === "cut" ? P.muted : P.text} fontFamily={FONT}>
                {pc.label.length === 1 && /[a-z]/.test(pc.label) ? <tspan fontStyle="italic">{pc.label}</tspan> : pc.label}
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
}

function Zakupy() {
  const scene = useScene();
  const { ref, W, narrow, mf } = useStage(360, 900);
  const B = String(useSceneValue("sposob", "A")) === "B";
  const etapIn = clampInt(useSceneValue("etap", 0), 0, 4);
  const [kRaw, setK] = useLocal(etapIn, `zakupy|${etapIn}|${scene.step}`);
  const k = Math.max(0, Math.min(4, kRaw));
  const v = k >= 1 ? (B ? "d" : "x") : "?";
  const m = 16;
  const exprW = narrow ? 100 : 120;
  const kpx = (W - 2 * m - exprW) / 30;
  const X = (key: string): Piece => ({ key, len: 7, kind: "x", label: k >= 4 ? "7" : v });
  const T = (key: string): Piece => ({ key, len: 3, kind: "n", label: "3" });
  const Dp = (key: string): Piece => ({ key, len: 10, kind: "x", label: k >= 4 ? "10" : "d" });
  const useB = B && k >= 1;
  const rows: { name: string; pieces: Piece[]; expr: string; val: string }[] = useB
    ? [
        { name: "zeszyt", pieces: [{ key: "z1", len: 7, kind: "x", label: k >= 4 ? "7" : "" }, { key: "z2", len: 3, kind: "cut", label: "−3" }], expr: "d − 3", val: "7 zł" },
        { name: "długopis", pieces: [Dp("d1")], expr: "d", val: "10 zł" },
        { name: "piórnik", pieces: [Dp("p1"), Dp("p2"), Dp("p3")], expr: "3d", val: "30 zł" },
      ]
    : [
        { name: "zeszyt", pieces: [X("z1")], expr: "x", val: "7 zł" },
        { name: "długopis", pieces: [X("d1"), T("d2")], expr: "x + 3", val: "10 zł" },
        { name: "piórnik", pieces: [X("p1"), T("p2"), X("p3"), T("p4"), X("p5"), T("p6")], expr: "3(x + 3)", val: "30 zł" },
      ];
  const unknownRow = useB ? 1 : 0;
  const head = k === 0 ? "zeszyt + długopis + piórnik = 47 zł" : useB ? "niewiadoma: d – cena długopisu (zł)" : "niewiadoma: x – cena zeszytu (zł)";
  const relacje = ["", "o 3 zł droższy od zeszytu", "3 razy tyle co długopis"];
  const eqs: string[] = [];
  if (k >= 3) eqs.push(useB ? "(d − 3) + d + 3d = 47" : "x + (x + 3) + 3(x + 3) = 47");
  if (k >= 4) eqs.push(useB ? "5d − 3 = 47  →  5d = 50  →  d = 10" : "5x + 12 = 47  →  5x = 35  →  x = 7");
  if (k >= 4) eqs.push("sprawdzenie: 7 + 10 + 30 = 47 ✓");
  const rowY = (r: number) => 84 + r * 62;
  const efs = Math.min(mf(narrow ? 18 : 20), ...eqs.map((s) => (W - 24) / tw(s, 1)));

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Rysunek do zadania o zakupach">
      <style>{STYLE}</style>
      <Label x={W / 2} y={28} text={head} fs={fitFs(head, W - 24, mf(17))} color={k === 0 ? P.text : P.accent} weight={600} />
      <Label x={W / 2} y={52} text="długość paska = cena" fs={mf(13)} color={P.dim} />
      <SvgPart id="paski" anchor={[m + 4, rowY(0) - 22]}>
        {rows.map((r, ri) => {
          const len = r.pieces.reduce((s, p) => s + p.len, 0);
          const y = rowY(ri);
          const hint = k === 0 ? relacje[ri]! : "";
          return (
            <g key={r.name}>
              <Label x={m} y={y - 7} text={r.name + (hint ? `  –  ${hint}` : "")} fs={fitFs(r.name + (hint ? `  –  ${hint}` : ""), W - 2 * m, mf(narrow ? 14 : 15))} anchor="start" color={P.muted} />
              <Bar pieces={r.pieces} x0={m} y={y} kpx={kpx} hiKey={k >= 1 && ri === unknownRow ? [r.pieces[0]!.key] : undefined} />
              {k >= 2 && (
                <g key={`${k >= 4}`} className="rk-in">
                  {k >= 4 ? (
                    <Label x={m + len * kpx + 10} y={y + 21} text={r.val} fs={mf(narrow ? 16 : 18)} color={P.accent} anchor="start" weight={650} />
                  ) : (
                    <Segs segs={parseSegs(r.expr)} x={m + len * kpx + 10} y={y + 21} fs={Math.min(mf(narrow ? 16 : 18), (exprW - 12) / tw(r.expr, 1))} color={P.text} />
                  )}
                </g>
              )}
            </g>
          );
        })}
      </SvgPart>
      {k >= 1 && (
        <SvgPart id="niewiadoma" anchor={[m + (useB ? 10 : 7) * kpx + 12, rowY(unknownRow) + 15]}>
          <rect x={m} y={rowY(unknownRow)} width={(useB ? 10 : 7) * kpx} height={30} fill="transparent" />
        </SvgPart>
      )}
      <SvgPart id="rownanie" anchor={[W - 20, 300]}>
        <rect x={12} y={276} width={W - 24} height={88} fill="transparent" />
        {eqs.map((s, i) => {
          const segs = parseSegs(s);
          const f = i === 2 ? efs * 0.9 : efs;
          return (
            <g key={`${i}-${s}`} className="rk-in">
              <Segs segs={segs} x={(W - segsW(segs, f)) / 2} y={300 + i * 30} fs={f} color={i === 0 ? P.text : P.accent} />
            </g>
          );
        })}
      </SvgPart>
      <SvgPart id="ruchy" anchor={[W - 20, H - 34]}>
        <BtnRow W={W} y={H - 54} btns={navBtns(k, 4, setK)} fs={mf(16)} />
      </SvgPart>
    </SvgStage>
  );
}

function Wiek() {
  const scene = useScene();
  const { ref, W, narrow, mf } = useStage(360, 900);
  const etapIn = clampInt(useSceneValue("etap", 0), 0, 4);
  const przestaw = !!useSceneValue("przestaw", false);
  const [kRaw, setK] = useLocal(etapIn, `wiek|${etapIn}|${scene.step}`);
  const k = Math.max(0, Math.min(4, kRaw));
  const m = 16;
  const exprW = narrow ? 100 : 130;
  const kpx = (W - 2 * m - exprW) / 48;
  const xl = k >= 4 ? "12" : "x";
  const Xp = (key: string): Piece => ({ key, len: 12, kind: "x", label: xl });
  const Np = (key: string): Piece => ({ key, len: 12, kind: "n", label: "12" });
  const re = przestaw && k >= 2;
  const rows = [
    { id: "teraz", name: "Olek teraz", pieces: [Xp("a")], expr: "x", val: "12" },
    { id: "teraz", name: "tata teraz", pieces: [Xp("a"), Xp("b"), Xp("c")], expr: "3x", val: "36" },
    { id: "pozniej", name: "Olek za 12 lat", pieces: [Xp("a"), Np("b")], expr: "x + 12", val: "24" },
    { id: "pozniej", name: "tata za 12 lat", pieces: [Xp("a"), Xp("b"), Xp("c"), Np("d")], expr: "3x + 12", val: "48" },
    {
      id: "dwa-razy",
      name: "2 razy tyle, ile Olek za 12 lat",
      pieces: re ? [Xp("a"), Xp("c"), Np("b"), Np("d")] : [Xp("a"), Np("b"), Xp("c"), Np("d")],
      expr: "2(x + 12)",
      val: "48",
    },
  ];
  const shown = k === 0 ? 2 : k === 1 ? 4 : 5;
  const rowY = (r: number) => 40 + r * 56;
  const eqs: string[] = [];
  if (k >= 2) eqs.push("3x + 12 = 2(x + 12)");
  if (k === 3) eqs.push("3x + 12 = 2x + 24  →  x = 12");
  if (k >= 4) eqs.push("Olek 12 lat, tata 36 lat; za 12 lat: 48 = 2 · 24 ✓");
  const efs = Math.min(mf(narrow ? 18 : 20), ...eqs.map((s) => (W - 24) / tw(s, 1)));
  const cmpX = m + 24 * kpx;

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Klocki wieku Olka i taty">
      <style>{STYLE}</style>
      {[0, 1, 2].map((g) => {
        const idx = rows.map((r, i) => ({ r, i })).filter((o) => o.i < shown && o.r.id === ["teraz", "pozniej", "dwa-razy"][g]);
        if (!idx.length) return null;
        const first = idx[0]!.i;
        return (
          <SvgPart key={g} id={idx[0]!.r.id} anchor={[W - 18, rowY(first) + 2]}>
            {idx.map(({ r, i }) => {
              const y = rowY(i);
              const len = r.pieces.reduce((s, p) => s + p.len, 0);
              const hi = re && k >= 3 && i === 3 ? ["c"] : re && k >= 3 && i === 4 ? ["b"] : undefined;
              return (
                <g key={i} className={i >= 2 ? "rk-in" : undefined}>
                  <Label x={m} y={y + 6} text={r.name} fs={mf(narrow ? 14 : 15)} anchor="start" color={P.muted} />
                  <Bar pieces={r.pieces} x0={m} y={y + 12} kpx={kpx} h={28} hiKey={hi} />
                  {k >= 4 ? (
                    <Label x={m + len * kpx + 10} y={y + 32} text={`${r.val} lat`} fs={Math.min(mf(narrow ? 16 : 17), (exprW - 12) / tw("48 lat", 1))} color={P.accent} anchor="start" weight={650} />
                  ) : (
                    <Segs segs={parseSegs(r.expr)} x={m + len * kpx + 10} y={y + 32} fs={Math.min(mf(narrow ? 16 : 17), (exprW - 12) / tw(r.expr, 1))} color={P.text} />
                  )}
                </g>
              );
            })}
            {g === 2 && re && k >= 3 && (
              <g className="rk-in">
                {[3, 4].flatMap((r) =>
                  [cmpX, cmpX + 12 * kpx].map((lx) => (
                    <line key={`${r}-${lx}`} x1={lx} x2={lx} y1={rowY(r) + 8} y2={rowY(r) + 44} stroke={P.accent} strokeWidth={1.6} strokeDasharray="5 5" />
                  )),
                )}
              </g>
            )}
          </SvgPart>
        );
      })}
      <SvgPart id="rownanie" anchor={[W - 20, 338]}>
        <rect x={12} y={322} width={W - 24} height={60} fill="transparent" />
        {eqs.map((s, i) => {
          const segs = parseSegs(s);
          return (
            <g key={`${i}-${s}`} className="rk-in">
              <Segs segs={segs} x={(W - segsW(segs, efs)) / 2} y={344 + i * 30} fs={efs} color={i === 0 ? P.text : P.accent} />
            </g>
          );
        })}
      </SvgPart>
      <SvgPart id="ruchy" anchor={[W - 20, H - 34]}>
        <BtnRow W={W} y={H - 54} btns={navBtns(k, 4, setK)} fs={mf(16)} />
      </SvgPart>
    </SvgStage>
  );
}

/** Prosty rower / motocykl (ikona w kolorze drogi). */
function Pojazd({ x, y, col, moto, flip }: { x: number; y: number; col: string; moto?: boolean; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <circle cx={-9} cy={0} r={moto ? 6 : 5.5} fill="none" stroke={col} strokeWidth={2.2} />
      <circle cx={9} cy={0} r={moto ? 6 : 5.5} fill="none" stroke={col} strokeWidth={2.2} />
      {moto ? (
        <path d="M-9,0 L-3,-9 L7,-9 L9,0 M-3,-9 L-6,-14 L2,-14" fill="none" stroke={col} strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round" />
      ) : (
        <path d="M-9,0 L-2,-10 L6,-10 L9,0 M-2,-10 L1,0 L6,-10 M-3,-13 L0,-13 M6,-10 L5,-14" fill="none" stroke={col} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
      )}
    </g>
  );
}

function Ruch() {
  const scene = useScene();
  const { ref, W, narrow, mf } = useStage(360, 900);
  const tIn = Math.max(0, Math.min(2.5, Number(useSceneValue("t", 0)) || 0));
  const etapIn = clampInt(useSceneValue("etap", 0), 0, 3);
  const [kRaw, setK] = useLocal(etapIn, `ruch|${etapIn}|${scene.step}`);
  const k = Math.max(0, Math.min(3, kRaw));
  const [t] = useTween([tIn], 5, scene.motion > 0);
  const tt = t!;
  const m = 36;
  const xA = m;
  const xB = W - m;
  const km = (xB - xA) / 180;
  const sR = 20 * tt;
  const sM = 70 * tt;
  const gapKm = 180 - 90 * tIn;
  const roadY = 196;
  const rY = 168;
  const mY = 238;
  const xr = xA + sR * km;
  const xm = xB - sM * km;
  const fs = mf(narrow ? 15 : 16);
  const tS = liczba(tIn);
  const rLbl = k >= 1 ? `20t = 20 · ${tS} = ${liczba(20 * tIn)} km` : "rower: 20 km/h";
  const mLbl = k >= 1 ? `70t = 70 · ${tS} = ${liczba(70 * tIn)} km` : "motocykl: 70 km/h";
  const sum = 90 * tIn;
  const rel = Math.abs(sum - 180) < 1e-9 ? "✓" : sum < 180 ? "< 180" : "> 180";
  const eqs: string[] = [];
  if (k >= 2) eqs.push("20t + 70t = 180");
  if (k >= 2) eqs.push(`dla t = ${tS}:  ${liczba(20 * tIn)} + ${liczba(70 * tIn)} = ${liczba(sum)} ${rel}`);
  if (k >= 3) eqs.push("90t = 180  →  t = 2 h");
  const efs = Math.min(mf(narrow ? 18 : 20), ...eqs.map((s) => (W - 24) / tw(s, 1)));
  const lblX = (x: number, s: string) => Math.max(8 + tw(s, fs) / 2, Math.min(W - 8 - tw(s, fs) / 2, x));
  const met = Math.abs(gapKm) < 1e-9;

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Ruch naprzeciw siebie, t = ${tS} h`}>
      <style>{STYLE}</style>
      <Label x={W / 2} y={30} text="miasta A i B: 180 km, wyjazd jednocześnie" fs={fitFs("miasta A i B: 180 km, wyjazd jednocześnie", W - 24, mf(16))} color={P.text} weight={600} />
      <Label x={W / 2} y={60} text={`t = ${tS} h`} fs={22} color={P.accent} weight={700} />
      <SvgPart id="droga" anchor={[W / 2, roadY + 30]}>
        <line x1={xA} x2={xB} y1={roadY} y2={roadY} stroke={P.faint} strokeWidth={8} strokeLinecap="round" />
        {Array.from({ length: 10 }, (_, i) => (
          <line key={i} x1={xA + i * 20 * km} x2={xA + i * 20 * km} y1={roadY - 7} y2={roadY + 7} stroke={P.dim} strokeWidth={1.4} />
        ))}
        <circle cx={xA} cy={roadY} r={7} fill={DARK} stroke={P.text} strokeWidth={2.5} />
        <circle cx={xB} cy={roadY} r={7} fill={DARK} stroke={P.text} strokeWidth={2.5} />
        <Label x={xA - 12} y={roadY + 6} text="A" fs={mf(15)} color={P.text} weight={700} anchor="end" />
        <Label x={xB + 12} y={roadY + 6} text="B" fs={mf(15)} color={P.text} weight={700} anchor="start" />
      </SvgPart>
      <SvgPart id="rower" anchor={[Math.min(W - 18, xr + 22), rY - 28]}>
        <line x1={xA} x2={Math.max(xA, xr)} y1={rY} y2={rY} stroke={P.x} strokeWidth={6} strokeLinecap="round" opacity={0.85} />
        <Pojazd x={xr} y={rY - 9} col={P.x} />
        <Segs segs={parseSegs(rLbl)} x={lblX((xA + xr) / 2, rLbl) - tw(rLbl, fs) / 2} y={rY - 26} fs={fs} color={P.x} />
      </SvgPart>
      <SvgPart id="motocykl" anchor={[Math.max(18, xm - 22), mY + 22]}>
        <line x1={Math.min(xB, xm)} x2={xB} y1={mY} y2={mY} stroke={P.y} strokeWidth={6} strokeLinecap="round" opacity={0.85} />
        <Pojazd x={xm} y={mY - 9} col={P.y} moto flip />
        <Segs segs={parseSegs(mLbl)} x={lblX((xm + xB) / 2, mLbl) - tw(mLbl, fs) / 2} y={mY + 28} fs={fs} color={P.y} />
      </SvgPart>
      <SvgPart id="spotkanie" anchor={[(xr + xm) / 2, roadY - 14]}>
        {gapKm > 1e-9 && tIn > 0 && (
          <g>
            <line x1={xr} x2={xm} y1={roadY} y2={roadY} stroke={P.accent} strokeWidth={2} strokeDasharray="5 5" />
            <line x1={(xr + xm) / 2} x2={(xr + xm) / 2} y1={104} y2={roadY - 8} stroke={P.faint} strokeWidth={1.2} strokeDasharray="3 4" />
            <Label x={lblX((xr + xm) / 2, `zostało ${liczba(gapKm)} km`)} y={98} text={`zostało ${liczba(gapKm)} km`} fs={fs} color={P.muted} />
          </g>
        )}
        {met && (
          <g className="rk-in">
            <line x1={xr} x2={xr} y1={104} y2={roadY - 10} stroke={P.accent} strokeWidth={1.5} strokeDasharray="4 4" />
            <circle cx={xr} cy={roadY} r={9} fill={P.accent} fillOpacity={0.25} stroke={P.accent} strokeWidth={2.5} />
            <Label x={lblX(xr, "spotkanie po 2 h, 40 km od A")} y={98} text="spotkanie po 2 h, 40 km od A" fs={fs} color={P.accent} weight={650} />
          </g>
        )}
        {gapKm < -1e-9 && <Label x={W / 2} y={98} text="już się minęli – razem ponad 180 km" fs={fs} color={P.warn} />}
      </SvgPart>
      <SvgPart id="rownanie" anchor={[W - 20, 316]}>
        <rect x={12} y={296} width={W - 24} height={92} fill="transparent" />
        {eqs.map((s, i) => {
          const segs = parseSegs(s);
          return (
            <g key={`${i}-${k}`} className="rk-in">
              <Segs segs={segs} x={(W - segsW(segs, efs)) / 2} y={316 + i * 30} fs={efs} color={i === 1 ? P.muted : i === 2 ? P.accent : P.text} />
            </g>
          );
        })}
      </SvgPart>
      <SvgPart id="ruchy" anchor={[W - 20, H - 34]}>
        <BtnRow W={W} y={H - 54} btns={navBtns(k, 3, setK)} />
      </SvgPart>
    </SvgStage>
  );
}

const forma = (n: number, [jeden, kilka, wiele]: [string, string, string]) => {
  if (n === 1) return jeden;
  const j = n % 10;
  const d = Math.floor(n / 10) % 10;
  return j >= 2 && j <= 4 && d !== 1 ? kilka : wiele;
};

function Bilety() {
  const scene = useScene();
  const { ref, W, narrow, mf } = useStage(360, 900);
  const x = clampInt(useSceneValue("normalne", 0), 0, 24);
  const y = 24 - x;
  const kwota = 28 * x + 20 * y;
  const m = 16;
  const perRow = W >= 760 ? 24 : 12;
  const tw0 = (W - 2 * m) / perRow;
  const tkW = tw0 - 5;
  const tkH = Math.min(44, tkW * 1.25);
  const ok = kwota === 512;
  const axY = 330;
  const ax0 = m + 18;
  const ax1 = W - m - 18;
  const kz = (v: number) => ax0 + ((v - 480) / 192) * (ax1 - ax0);
  const [kk] = useTween([kz(kwota)], 6, scene.motion > 0);
  const l1 = `x = ${x} ${forma(x, ["bilet normalny", "bilety normalne", "biletów normalnych"])},  y = 24 − ${x} = ${y} ${forma(y, ["ulgowy", "ulgowe", "ulgowych"])}`;
  const l2 = `28 · ${x} + 20 · ${y} = ${28 * x} + ${20 * y} = ${kwota} zł`;
  const l3 = `480 + 8 · ${x} = ${kwota}${ok ? " – tyle zapłacono ✓" : kwota < 512 ? " – za mało" : " – za dużo"}`;
  const f1 = fitFs(l1, W - 24, mf(narrow ? 15 : 17));
  const f2 = fitFs(l2, W - 24, mf(narrow ? 19 : 21));
  const lg = mf(14);
  const lg2 = m + 40 + tw("normalny 28 zł", lg);

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Bilety: ${x} normalnych, kwota ${kwota} zł`}>
      <style>{STYLE}</style>
      <g>
        <rect x={m} y={16} width={14} height={18} rx={3} fill={P.x} fillOpacity={0.8} />
        <Label x={m + 20} y={30} text="normalny 28 zł" fs={lg} anchor="start" />
        <rect x={lg2} y={16} width={14} height={18} rx={3} fill={P.y} fillOpacity={0.5} />
        <Label x={lg2 + 20} y={30} text="ulgowy 20 zł" fs={lg} anchor="start" />
      </g>
      <SvgPart id="bilety" anchor={[W - 18, 52]}>
        {Array.from({ length: 24 }, (_, i) => {
          const r = Math.floor(i / perRow);
          const c = i % perRow;
          const norm = i < x;
          return (
            <rect
              key={i}
              x={m + c * tw0 + 2.5}
              y={52 + r * (tkH + 8)}
              width={tkW}
              height={tkH}
              rx={4}
              fill={norm ? P.x : P.y}
              fillOpacity={norm ? 0.8 : 0.4}
              stroke={norm ? P.x : P.y}
              strokeWidth={1.4}
              style={{ transition: "fill .3s, fill-opacity .3s" }}
            />
          );
        })}
      </SvgPart>
      <SvgPart id="kwota" anchor={[W - 18, 190]}>
        <rect x={12} y={170} width={W - 24} height={100} fill="transparent" />
        <Segs segs={parseSegs(l1)} x={(W - segsW(parseSegs(l1), f1)) / 2} y={186} fs={f1} color={P.muted} />
        <Segs segs={parseSegs(l2)} x={(W - segsW(parseSegs(l2), f2)) / 2} y={222} fs={f2} color={ok ? P.accent : P.text} />
        <Label x={W / 2} y={256} text={l3} fs={fitFs(l3, W - 24, mf(16))} color={ok ? P.accent : P.muted} />
      </SvgPart>
      <SvgPart id="os-kwot" anchor={[ax1, axY + 30]}>
        <line x1={ax0} x2={ax1} y1={axY} y2={axY} stroke={P.line} strokeWidth={2} />
        {Array.from({ length: 25 }, (_, i) => (
          <line key={i} x1={kz(480 + 8 * i)} x2={kz(480 + 8 * i)} y1={axY - (i % 4 === 0 ? 8 : 5)} y2={axY + (i % 4 === 0 ? 8 : 5)} stroke={P.dim} strokeWidth={1.3} />
        ))}
        <Label x={ax0} y={axY + 28} text="480" fs={mf(14)} />
        <Label x={ax1} y={axY + 28} text="672" fs={mf(14)} />
        <Label x={ax0 - 14} y={axY + 30 + mf(14)} text="same ulgowe" fs={mf(12)} color={P.dim} anchor="start" />
        <Label x={ax1 + 14} y={axY + 30 + mf(14)} text="same normalne" fs={mf(12)} color={P.dim} anchor="end" />
        <line x1={kz(512)} x2={kz(512)} y1={axY - 22} y2={axY + 10} stroke={P.text} strokeWidth={1.6} strokeDasharray="4 3" />
        <Label x={kz(512)} y={axY - 28} text="rachunek 512" fs={mf(13)} color={P.text} anchor="start" />
        <path d={`M${kk},${axY - 2} l-8,-14 l16,0 Z`} fill={ok ? P.accent : P.x} />
        <Label x={Math.max(ax0 + 20, Math.min(ax1 - 20, kk!))} y={axY + 28} text={kz(kwota) - ax0 < 40 || ax1 - kz(kwota) < 40 ? "" : String(kwota)} fs={mf(14)} color={ok ? P.accent : P.x} weight={700} />
        <Label x={W / 2} y={axY + 80} text="zamiana 1 biletu ulgowego na normalny: + 8 zł" fs={fitFs("zamiana 1 biletu ulgowego na normalny: + 8 zł", W - 24, mf(14))} color={P.dim} />
      </SvgPart>
    </SvgStage>
  );
}

function Zadanie() {
  const z = String(useSceneValue("zadanie", "zakupy"));
  if (z === "wiek") return <Wiek />;
  if (z === "ruch") return <Ruch />;
  if (z === "bilety") return <Bilety />;
  return <Zakupy />;
}

export default function RownanieKrokPoKroku() {
  const tryb = String(useSceneValue("tryb", "etapy"));
  if (tryb === "sprawdz") return <Sprawdz />;
  if (tryb === "waga") return <Waga />;
  if (tryb === "zadanie") return <Zadanie />;
  return <Etapy />;
}
