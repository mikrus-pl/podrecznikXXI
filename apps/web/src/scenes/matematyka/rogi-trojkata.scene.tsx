/**
 * Suma kątów trójkąta i czworokąta oraz pochylana ramka równoległoboku (SVG).
 *
 * figura „trojkat”: dowolny trójkąt o przeciąganych wierzchołkach, trzy kolorowe rogi.
 *   pokaz „rogi”       – suwak „oderwij” odrywa rogi i zsuwa je wierzchołkami w jeden punkt: tworzą kąt półpełny (180°),
 *   pokaz „rownolegla” – dowód: prosta przez górny wierzchołek równoległa do podstawy; rogi α i β obracają się o pół obrotu
 *                         wokół środków boków (kąty naprzemianległe) i stają obok γ wzdłuż tej prostej.
 * figura „czworokat”: dowolny czworokąt (albo trapez) – suwak „oderwij” tnie go przekątną na dwa trójkąty: 180° + 180° = 360°.
 *   para – podświetla dwa kąty przy jednym ramieniu trapezu (razem 180°) albo przy podstawie.
 * figura „ramka”: ramka z czterech słomek na pinezkach – suwak pochyla prostokąt w równoległobok (boki się nie zmieniają,
 *   kąty przy jednym boku dają 180°, przeciwległe są równe); przekątne dzielą się na połowy, w rombie są prostopadłe.
 *
 * Elementy (id → YAML `parts`): kat-alfa, kat-beta, kat-gamma, kat-delta, wierzcholki, polpelny, rownolegla, przekatna,
 *   podstawy, boki, przekatne, nazwa.
 * Stan (`controls`/`state`/`params`):
 *   figura     – "trojkat" | "czworokat" | "ramka"
 *   ksztalt    – trójkąt: ostrokatny | prostokatny | rozwartokatny | rownoramienny | rownoboczny;
 *                czworokąt: dowolny | trapez | trapez-rownoramienny | trapez-prostokatny
 *   oderwij    – 0–100: postęp odrywania rogów / cięcia przekątną
 *   pokaz      – "rogi" | "rownolegla" (trójkąt)
 *   suma       – czy pokazać wynik sumy (domyślnie true; false = „= ?”)
 *   kat        – (trójkąt, ksztalt rownoramienny) kąt między ramionami w stopniach: trójkąt nie daje się wtedy przeciągać,
 *                tylko zmienia się razem z suwakiem; równe ramiona są oznaczone kreskami
 *   para       – "brak" | "ramie-prawe" | "ramie-lewe" | "podstawa" (czworokąt)
 *   katy       – (params, czworokąt) kąty przy dolnej podstawie trapezów, gdy lekcja liczy na konkretnych liczbach:
 *                { trapez: [68, 65], trapez-rownoramienny: [54, 54], trapez-prostokatny: [90, 38] } – [kąt przy A, kąt przy B]
 *                w stopniach; kształt bez wpisu (i bez `katy`) ma domyślne wierzchołki
 *   a, b       – boki ramki w cm (ramka), pochyl – kąt przy lewym dolnym rogu w stopniach (30–150), przekatne – pokaż przekątne
 */
import { useState, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, FONT_DISPLAY, P, liczba, useElementSize, viewWidth } from "./plansza";
import { K, angleAt, arcPath, clamp, dirDeg, dist, ease, lerp, polar, rad, roundSum, sectorPath, useSmooth, useSvgDrag, wedge, type Pt } from "./katy-wspolne";

const H = 420;
const INK = "#0d0c18";

/** Kształty startowe w jednostkach umownych: x 0–10 w prawo, y 0–6 w GÓRĘ. Kolejność: A (lewy dolny), B (prawy dolny), C… */
const TRI: Record<string, Pt[]> = {
  ostrokatny: [{ x: 1.5, y: 0.4 }, { x: 8.6, y: 0.4 }, { x: 4.3, y: 5.6 }],
  prostokatny: [{ x: 2.2, y: 0.4 }, { x: 8.4, y: 0.4 }, { x: 2.2, y: 5.4 }],
  rozwartokatny: [{ x: 0.5, y: 0.5 }, { x: 6.2, y: 0.5 }, { x: 9.6, y: 3.6 }],
  rownoramienny: [{ x: 3.107, y: 0.4 }, { x: 6.893, y: 0.4 }, { x: 5, y: 5.6 }],
  rownoboczny: [{ x: 2, y: 0.4 }, { x: 8, y: 0.4 }, { x: 5, y: 5.596 }],
};
const QUAD: Record<string, Pt[]> = {
  dowolny: [{ x: 1.1, y: 0.9 }, { x: 8.9, y: 0.3 }, { x: 6.6, y: 5.6 }, { x: 2.9, y: 4.3 }],
  trapez: [{ x: 0.8, y: 0.5 }, { x: 9.2, y: 0.5 }, { x: 6.4, y: 5.2 }, { x: 2.9, y: 5.2 }],
  "trapez-rownoramienny": [{ x: 1, y: 0.5 }, { x: 9, y: 0.5 }, { x: 7.473, y: 5.2 }, { x: 2.527, y: 5.2 }],
  "trapez-prostokatny": [{ x: 2, y: 0.5 }, { x: 8.8, y: 0.5 }, { x: 5.509, y: 5.2 }, { x: 2, y: 5.2 }],
};

/**
 * Trapez o zadanych kątach przy dolnej podstawie (α przy A, β przy B), wpisany w ramkę jak kształty z QUAD:
 * podstawy poziome, dolna na wysokości 0,5, górna najwyżej 5,2; całość wyśrodkowana. Niepoprawne kąty → null.
 */
function trapezZKatow(alfa: number, beta: number): Pt[] | null {
  if (!(alfa >= 20 && alfa <= 160 && beta >= 20 && beta <= 160)) return null;
  const ca = 1 / Math.tan(rad(alfa));
  const cb = 1 / Math.tan(rad(beta));
  const y0 = 0.5;
  let h = 4.7;
  // górna podstawa co najmniej 4 jednostki: krótsza zmniejsza łuki kątów (promień zależy od najkrótszego boku)
  if (ca + cb > 0) h = Math.min(h, (8.8 - 4) / (ca + cb));
  const dA = h * ca; // przesunięcie D względem A
  const dB = h * cb; // przesunięcie C względem B (w lewo)
  const base = 8.8 - Math.max(0, -dA) - Math.max(0, -dB); // przy kątach rozwartych górna podstawa wystaje
  if (base < 2) return null;
  const xs = [0, base, base - dB, dA];
  const off = 5 - (Math.min(...xs) + Math.max(...xs)) / 2;
  return [
    { x: off, y: y0 },
    { x: off + base, y: y0 },
    { x: off + base - dB, y: y0 + h },
    { x: off + dA, y: y0 + h },
  ];
}

const st = (v: unknown, allowed: string[], fallback: string) => (allowed.includes(String(v)) ? String(v) : fallback);
const seg = (u: number, a: number, b: number) => ease((u - a) / (b - a));
const norm180 = (d: number) => ((((d + 180) % 360) + 360) % 360) - 180;
const cross = (o: Pt, a: Pt, b: Pt) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
/** Obrót punktu `p` wokół `c` o kąt matematyczny `a` (stopnie) w układzie ekranu (y w dół). */
function rot(p: Pt, c: Pt, a: number): Pt {
  const dx = p.x - c.x;
  const dy = -(p.y - c.y);
  const cs = Math.cos(rad(a));
  const sn = Math.sin(rad(a));
  return { x: c.x + dx * cs - dy * sn, y: c.y - (dx * sn + dy * cs) };
}

export default function RogiTrojkata() {
  const scene = useScene();
  const figura = st(useSceneValue("figura", "trojkat"), ["trojkat", "czworokat", "ramka"], "trojkat");
  const ksztaltRaw = String(useSceneValue("ksztalt", figura === "czworokat" ? "dowolny" : "ostrokatny"));
  const oderwij = clamp(Number(useSceneValue("oderwij", 0)), 0, 100);
  const pokaz = st(useSceneValue("pokaz", "rogi"), ["rogi", "rownolegla"], "rogi");
  const suma = !!useSceneValue("suma", true);
  const para = st(useSceneValue("para", "brak"), ["brak", "ramie-prawe", "ramie-lewe", "podstawa"], "brak");
  const apexRaw = scene.state["kat"];
  const apex = ksztaltRaw === "rownoramienny" && apexRaw != null && Number.isFinite(Number(apexRaw)) ? clamp(Number(apexRaw), 10, 170) : null;
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 430, 900);
  const narrow = W < 580;
  const motion = scene.motion !== 0;
  const u = useSmooth(oderwij / 100, 5, motion);
  const common = { W, narrow, u, suma, svgRef };
  const triKey = TRI[ksztaltRaw] ? ksztaltRaw : "ostrokatny";
  const quadKey = QUAD[ksztaltRaw] ? ksztaltRaw : "dowolny";
  const katyRaw = useSceneValue<unknown>("katy", null);
  const katy = katyRaw && typeof katyRaw === "object" ? (katyRaw as Record<string, unknown>)[quadKey] : undefined;
  const katyAB = Array.isArray(katy) && katy.length >= 2 ? [Number(katy[0]), Number(katy[1])] : null;
  const quadStart = (quadKey.startsWith("trapez") && katyAB ? trapezZKatow(katyAB[0]!, katyAB[1]!) : null) ?? QUAD[quadKey]!;
  const quadId = katyAB ? `${quadKey}|${katyAB.join(",")}` : quadKey;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Kąty wielokąta" style={{ touchAction: "none" }}>
      <g fontFamily={FONT}>
        {figura === "trojkat" && <Trojkat key={triKey} {...common} ksztalt={triKey} pokaz={pokaz} apex={apex} motion={motion} />}
        {figura === "czworokat" && <Czworokat key={quadId} {...common} ksztalt={quadKey} start={quadStart} para={para} />}
        {figura === "ramka" && <Ramka W={W} narrow={narrow} svgRef={svgRef} motion={motion} />}
      </g>
    </SvgStage>
  );
}

interface Common {
  W: number;
  narrow: boolean;
  u: number;
  suma: boolean;
  svgRef: { current: SVGSVGElement | null };
}

/** Przeliczanie jednostek umownych (y w górę) na ekran i z powrotem. */
function frame(W: number, areaH: number, top: number) {
  const s = Math.min((W - 64) / 10, areaH / 6);
  const ox = W / 2 - 5 * s;
  return {
    s,
    toS: (v: Pt): Pt => ({ x: ox + v.x * s, y: top + (6 - v.y) * s }),
    toU: (p: Pt): Pt => ({ x: clamp((p.x - ox) / s, 0.1, 9.9), y: clamp(6 - (p.y - top) / s, 0.1, 5.9) }),
  };
}

function Handle({ p, drag, label, dir }: { p: Pt; drag: ReturnType<typeof useSvgDrag>; label: string; dir: Pt }) {
  return (
    <g {...drag}>
      <circle cx={p.x} cy={p.y} r={24} fill="transparent" />
      <circle cx={p.x} cy={p.y} r={6.5} fill={P.text} stroke="rgba(10,9,26,0.9)" strokeWidth={2.5} />
      <text x={p.x + dir.x * 19} y={p.y + dir.y * 19} textAnchor="middle" dy="0.35em" fontSize={15} fontStyle="italic" fill={P.muted} pointerEvents="none">
        {label}
      </text>
    </g>
  );
}

/** Kolorowy róg (wycinek) z miarą. */
function Rog({ c, r, a0, span, col, text, opacity = 1 }: { c: Pt; r: number; a0: number; span: number; col: string; text: string; opacity?: number }) {
  const inside = span >= 48;
  const lp = polar(c, inside ? r * 0.62 : r + 15, a0 + span / 2);
  return (
    <g opacity={opacity} pointerEvents="none">
      <path d={sectorPath(c, r, a0, a0 + span)} fill={col} opacity={0.88} stroke="rgba(10,9,26,0.55)" strokeWidth={1} />
      <text x={lp.x} y={lp.y} textAnchor="middle" dy="0.35em" fontSize={inside ? 14 : 15} fontWeight={700} fill={inside ? INK : col}>
        {text}
      </text>
    </g>
  );
}

/* ───────────────────────── trójkąt ───────────────────────── */

function Trojkat({ W, narrow, u, suma, svgRef, ksztalt, pokaz, apex, motion }: Common & { ksztalt: string; pokaz: string; apex: number | null; motion: boolean }) {
  const [free, setPts] = useState<Pt[]>(() => TRI[ksztalt]!.map((p) => ({ ...p })));
  // trójkąt równoramienny sterowany suwakiem kąta między ramionami: wierzchołek C u góry, ramiona równej długości
  const ap = useSmooth(apex ?? 40, 8, motion);
  const fixed = apex != null;
  const half = rad(ap / 2);
  const leg = Math.min(5.2 / Math.cos(half), 4.6 / Math.sin(half));
  const pts: Pt[] = fixed
    ? [
        { x: 5 - leg * Math.sin(half), y: 5.6 - leg * Math.cos(half) },
        { x: 5 + leg * Math.sin(half), y: 5.6 - leg * Math.cos(half) },
        { x: 5, y: 5.6 },
      ]
    : free;
  const f = frame(W, fixed ? 262 : 196, fixed ? 34 : 28);
  const S = pts.map(f.toS);
  const [A, B, C] = S as [Pt, Pt, Pt];
  const exact = [angleAt(A, B, C), angleAt(B, A, C), angleAt(C, A, B)];
  const [na, nb, nc] = (fixed ? [(180 - apex!) / 2, (180 - apex!) / 2, apex!] : roundSum(exact, 180)) as [number, number, number];
  const cols = fixed ? [K.a, K.a, K.c] : [K.a, K.b, K.c];
  const txt = (v: number) => `${liczba(v, 1)}°`;
  const r = clamp(0.3 * Math.min(dist(A, B), dist(B, C), dist(A, C)), 30, 52);

  const move = (i: number) => (p: Pt) => {
    if (fixed) return;
    const next = pts.map((q, k) => (k === i ? f.toU(p) : q));
    const [a, b, c] = next.map(f.toS) as [Pt, Pt, Pt];
    const ang = [angleAt(a, b, c), angleAt(b, a, c), angleAt(c, a, b)];
    if (Math.min(...ang) < 14) return; // prawie płaski trójkąt – nie pozwalamy
    if (cross(next[0]!, next[1]!, next[2]!) <= 0) return; // nie „przewracamy” trójkąta na drugą stronę
    setPts(next);
  };
  const dA = useSvgDrag(svgRef, move(0));
  const dB = useSvgDrag(svgRef, move(1));
  const dC = useSvgDrag(svgRef, move(2));
  const cen: Pt = { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 };
  const out = (p: Pt): Pt => {
    const l = dist(p, cen) || 1;
    return { x: (p.x - cen.x) / l, y: (p.y - cen.y) / l };
  };

  const wA = wedge(A, B, C);
  const wB = wedge(B, A, C);
  const wC = wedge(C, A, B);
  const proof = pokaz === "rownolegla";
  const M: Pt = { x: W / 2, y: 318 };

  // położenia trzech rogów w trakcie animacji
  let rogi: { c: Pt; a0: number; span: number; col: string; text: string; id: string }[];
  let uA: number;
  let uB: number;
  let uC = 0;
  if (proof) {
    uA = seg(u, 0, 0.55);
    uB = seg(u, 0.45, 1);
    const mAC: Pt = { x: (A.x + C.x) / 2, y: (A.y + C.y) / 2 };
    const mBC: Pt = { x: (B.x + C.x) / 2, y: (B.y + C.y) / 2 };
    rogi = [
      { c: rot(A, mAC, 180 * uA), a0: wA.a0 + 180 * uA, span: wA.span, col: cols[0]!, text: txt(na), id: "kat-alfa" },
      { c: rot(B, mBC, -180 * uB), a0: wB.a0 - 180 * uB, span: wB.span, col: cols[1]!, text: txt(nb), id: "kat-beta" },
      { c: C, a0: wC.a0, span: wC.span, col: cols[2]!, text: txt(nc), id: "kat-gamma" },
    ];
  } else {
    uA = seg(u, 0, 0.5);
    uC = seg(u, 0.25, 0.75);
    uB = seg(u, 0.5, 1);
    // wachlarz: α z prawej [0, α], γ w środku, β z lewej – razem dokładnie pół obrotu
    const fin = [0, exact[0]! + exact[2]!, exact[0]!];
    const mk = (v: Pt, w: { a0: number; span: number }, f0: number, t: number) => ({ c: { x: lerp(v.x, M.x, t), y: lerp(v.y, M.y, t) }, a0: w.a0 + norm180(f0 - w.a0) * t, span: w.span });
    rogi = [
      { ...mk(A, wA, fin[0]!, uA), col: cols[0]!, text: txt(na), id: "kat-alfa" },
      { ...mk(B, wB, fin[1]!, uB), col: cols[1]!, text: txt(nb), id: "kat-beta" },
      { ...mk(C, wC, fin[2]!, uC), col: cols[2]!, text: txt(nc), id: "kat-gamma" },
    ];
  }
  const done = u > 0.985;
  const moved = [uA, uB, proof ? 0 : uC];
  const ghost = [
    { v: A, w: wA },
    { v: B, w: wB },
    { v: C, w: wC },
  ];
  // prosta przez C równoległa do AB (dowód)
  const ab = { x: (B.x - A.x) / (dist(A, B) || 1), y: (B.y - A.y) / (dist(A, B) || 1) };
  const parLen = Math.min(W / 2 - 20, 260);
  const fs = narrow ? 16 : 15;

  return (
    <>
      {/* prosta równoległa do podstawy */}
      {proof && (
        <SvgPart id="rownolegla" anchor={[clamp(C.x + ab.x * (parLen - 30), 30, W - 30), clamp(C.y + ab.y * (parLen - 30), 24, 250)]}>
          <line x1={C.x - ab.x * parLen} y1={C.y - ab.y * parLen} x2={C.x + ab.x * parLen} y2={C.y + ab.y * parLen} stroke={P.accent} strokeWidth={2.5} strokeDasharray="9 7" opacity={0.3 + 0.7 * seg(u, 0, 0.15)} />
        </SvgPart>
      )}

      {/* trójkąt */}
      <path d={`M ${A.x} ${A.y} L ${B.x} ${B.y} L ${C.x} ${C.y} Z`} fill="rgba(242,241,248,0.07)" stroke={P.line} strokeWidth={3} strokeLinejoin="round" />
      {ghost.map((g, i) => (
        <path key={i} d={arcPath(g.v, r, g.w.a0, g.w.a0 + g.w.span)} fill="none" stroke={cols[i]} strokeWidth={2} strokeDasharray="3 5" opacity={moved[i]! > 0.04 ? 0.8 : 0} pointerEvents="none" />
      ))}

      {/* miejsce spotkania rogów: linia prosta */}
      {!proof && !fixed && (
        <SvgPart id="polpelny" anchor={[M.x + r + 44, M.y]}>
          <line x1={M.x - r - 26} y1={M.y} x2={M.x + r + 26} y2={M.y} stroke={done ? P.accent : P.faint} strokeWidth={done ? 3 : 2} strokeLinecap="round" style={{ transition: "stroke .3s" }} />
          <circle cx={M.x} cy={M.y} r={3.5} fill={done ? P.accent : P.muted} />
        </SvgPart>
      )}

      {rogi.map((g) => (
        <SvgPart key={g.id} id={g.id} anchor={[polar(g.c, r * 0.5, g.a0 + g.span / 2).x, polar(g.c, r * 0.5, g.a0 + g.span / 2).y]}>
          <Rog c={g.c} r={r} a0={g.a0} span={g.span} col={g.col} text={g.text} />
        </SvgPart>
      ))}

      <SvgPart id="wierzcholki" anchor={[C.x + out(C).x * 34, C.y + out(C).y * 34]}>
        {fixed ? (
          <g pointerEvents="none">
            {[A, B].map((v, i) => {
              // kreska w poprzek ramienia: oba ramiona mają tę samą długość
              const mx = (v.x + C.x) / 2;
              const my = (v.y + C.y) / 2;
              const l = dist(v, C) || 1;
              const nx = -(C.y - v.y) / l;
              const ny = (C.x - v.x) / l;
              return <line key={i} x1={mx - nx * 9} y1={my - ny * 9} x2={mx + nx * 9} y2={my + ny * 9} stroke={P.text} strokeWidth={2.5} />;
            })}
            {[A, B, C].map((v, i) => (
              <circle key={i} cx={v.x} cy={v.y} r={5} fill={P.text} stroke="rgba(10,9,26,0.9)" strokeWidth={2} />
            ))}
          </g>
        ) : (
          <>
            <Handle p={A} drag={dA} label="A" dir={out(A)} />
            <Handle p={B} drag={dB} label="B" dir={out(B)} />
            <Handle p={C} drag={dC} label="C" dir={out(C)} />
          </>
        )}
      </SvgPart>

      <text x={W / 2} y={366} textAnchor="middle" fontSize={narrow ? 24 : 27} fontWeight={700} fontFamily={FONT_DISPLAY}>
        <tspan fill={cols[0]}>{txt(na)}</tspan>
        <tspan fill={P.muted}>{" + "}</tspan>
        <tspan fill={cols[1]}>{txt(nb)}</tspan>
        <tspan fill={P.muted}>{" + "}</tspan>
        <tspan fill={cols[2]}>{txt(nc)}</tspan>
        <tspan fill={suma ? P.text : P.muted}>{suma ? " = 180°" : " = ?"}</tspan>
      </text>
      <text x={W / 2} y={394} textAnchor="middle" fontSize={fs} fill={done ? P.accent : P.muted} fontWeight={done ? 600 : 400}>
        {proof
          ? done
            ? "trzy kąty stoją wzdłuż jednej prostej – kąt półpełny"
            : "prosta przez wierzchołek C jest równoległa do boku AB"
          : done
            ? "trzy rogi ułożyły się w linię prostą – kąt półpełny"
            : fixed
              ? "kąty przy podstawie są równe"
              : suma
                ? "przeciągnij wierzchołek – suma się nie zmienia"
                : "jak myślisz – ile wyjdzie razem?"}
      </text>
    </>
  );
}

/* ───────────────────────── czworokąt ───────────────────────── */

function Czworokat({ W, narrow, u, suma, svgRef, ksztalt, start, para }: Common & { ksztalt: string; start: Pt[]; para: string }) {
  const [pts, setPts] = useState<Pt[]>(() => start.map((p) => ({ ...p })));
  const f = frame(W, 250, 26);
  const S = pts.map(f.toS);
  const [A, B, C, D] = S as [Pt, Pt, Pt, Pt];
  const trapez = ksztalt.startsWith("trapez");

  const move = (i: number) => (p: Pt) => {
    const q = f.toU(p);
    const next = pts.map((v) => ({ ...v }));
    next[i] = q;
    if (trapez) {
      // podstawy zostają równoległe (poziome): sąsiad z tej samej podstawy dostaje tę samą wysokość
      const mate = [1, 0, 3, 2][i]!;
      next[mate]!.y = q.y;
      if (ksztalt === "trapez-rownoramienny") next[mate]!.x = 10 - q.x;
      if (ksztalt === "trapez-prostokatny" && (i === 0 || i === 3)) next[i === 0 ? 3 : 0]!.x = q.x;
    }
    // wypukły, obieg bez zmian i żaden kąt nie za mały
    const n = next.length;
    for (let k = 0; k < n; k++) if (cross(next[k]!, next[(k + 1) % n]!, next[(k + 2) % n]!) <= 0.4) return;
    const s2 = next.map(f.toS);
    for (let k = 0; k < n; k++) if (angleAt(s2[k]!, s2[(k + n - 1) % n]!, s2[(k + 1) % n]!) < 18) return;
    setPts(next);
  };
  const dA = useSvgDrag(svgRef, move(0));
  const dB = useSvgDrag(svgRef, move(1));
  const dC = useSvgDrag(svgRef, move(2));
  const dD = useSvgDrag(svgRef, move(3));
  const cen: Pt = { x: (A.x + B.x + C.x + D.x) / 4, y: (A.y + B.y + C.y + D.y) / 4 };
  const out = (p: Pt): Pt => {
    const l = dist(p, cen) || 1;
    return { x: (p.x - cen.x) / l, y: (p.y - cen.y) / l };
  };

  const exact = [angleAt(A, D, B), angleAt(B, A, C), angleAt(C, B, D), angleAt(D, C, A)];
  const [na, nb, nc, nd] = roundSum(exact, 360) as [number, number, number, number];
  const vals = [na, nb, nc, nd];
  const cols = [K.a, K.b, K.c, K.d];
  const ids = ["kat-alfa", "kat-beta", "kat-gamma", "kat-delta"];
  const prev = [D, A, B, C];
  const nxt = [B, C, D, A];
  const r = clamp(0.26 * Math.min(dist(A, B), dist(B, C), dist(C, D), dist(D, A)), 26, 44);

  const cut = seg(u, 0, 0.35); // przekątna się rysuje
  const apart = seg(u, 0.35, 1); // trójkąty się rozsuwają
  const ac = { x: C.x - A.x, y: C.y - A.y };
  const al = Math.hypot(ac.x, ac.y) || 1;
  // normalna do przekątnej skierowana w stronę B
  let n: Pt = { x: -ac.y / al, y: ac.x / al };
  if ((B.x - A.x) * n.x + (B.y - A.y) * n.y < 0) n = { x: -n.x, y: -n.y };
  const off = (narrow ? 9 : 12) * apart;
  const sh = (p: Pt, k: number): Pt => ({ x: p.x + n.x * off * k, y: p.y + n.y * off * k });
  const T1 = [sh(A, 1), sh(B, 1), sh(C, 1)] as [Pt, Pt, Pt];
  const T2 = [sh(A, -1), sh(C, -1), sh(D, -1)] as [Pt, Pt, Pt];
  const t1 = roundSum([angleAt(A, B, C), angleAt(B, A, C), angleAt(C, A, B)], 180);
  const t2 = roundSum([angleAt(A, C, D), angleAt(C, A, D), angleAt(D, A, C)], 180);
  const split = apart > 0.02;
  const done = u > 0.985;
  const picked = para === "ramie-prawe" ? [1, 2] : para === "ramie-lewe" ? [0, 3] : para === "podstawa" ? [0, 1] : null;
  const fs = narrow ? 16 : 15;

  const triRogi = (T: [Pt, Pt, Pt], col: string, vals3: number[]) =>
    [0, 1, 2].map((i) => {
      const v = T[i]!;
      const w = wedge(v, T[(i + 1) % 3]!, T[(i + 2) % 3]!);
      return <Rog key={i} c={v} r={r * 0.92} a0={w.a0} span={w.span} col={col} text={`${vals3[i]}°`} />;
    });

  let title: ReactNode;
  let sub: string;
  if (split) {
    title = (
      <>
        <tspan fill={K.a}>180°</tspan>
        <tspan fill={P.muted}>{" + "}</tspan>
        <tspan fill={K.b}>180°</tspan>
        <tspan fill={P.text}>{" = 360°"}</tspan>
      </>
    );
    sub = done ? "dwa trójkąty – ich kąty to razem cztery kąty czworokąta" : "przekątna tnie czworokąt na dwa trójkąty";
  } else if (picked) {
    const [i, j] = picked as [number, number];
    const eq = para === "podstawa";
    title = (
      <>
        <tspan fill={cols[i]}>{`${vals[i]}°`}</tspan>
        <tspan fill={P.muted}>{eq ? (vals[i] === vals[j] ? " = " : " ≠ ") : " + "}</tspan>
        <tspan fill={cols[j]}>{`${vals[j]}°`}</tspan>
        {!eq && <tspan fill={P.text}>{` = ${vals[i]! + vals[j]!}°`}</tspan>}
      </>
    );
    sub = eq ? "kąty przy tej samej podstawie" : "kąty przy tym samym ramieniu";
  } else {
    title = (
      <>
        {vals.map((v, i) => (
          <tspan key={i}>
            <tspan fill={cols[i]}>{`${v}°`}</tspan>
            {i < 3 && <tspan fill={P.muted}>{" + "}</tspan>}
          </tspan>
        ))}
        <tspan fill={suma ? P.text : P.muted}>{suma ? " = 360°" : " = ?"}</tspan>
      </>
    );
    sub = suma ? "przeciągnij wierzchołek – suma się nie zmienia" : "jak myślisz – ile wyjdzie razem?";
  }

  return (
    <>
      {/* czworokąt w całości */}
      <g opacity={split ? 0 : 1} style={{ transition: "opacity .25s" }}>
        <path d={`M ${A.x} ${A.y} L ${B.x} ${B.y} L ${C.x} ${C.y} L ${D.x} ${D.y} Z`} fill="rgba(242,241,248,0.07)" stroke={P.line} strokeWidth={3} strokeLinejoin="round" />
        {S.map((v, i) => {
          const w = wedge(v, prev[i]!, nxt[i]!);
          const dim = picked && !picked.includes(i);
          return (
            <SvgPart key={ids[i]} id={ids[i]!} anchor={[polar(v, r * 0.5, w.a0 + w.span / 2).x, polar(v, r * 0.5, w.a0 + w.span / 2).y]}>
              <Rog c={v} r={r} a0={w.a0} span={w.span} col={cols[i]!} text={`${vals[i]}°`} opacity={dim ? 0.22 : 1} />
            </SvgPart>
          );
        })}
      </g>
      {trapez && (
        <SvgPart id="podstawy" anchor={[(A.x + B.x) / 2, A.y + 24]}>
          <g opacity={split ? 0.5 : 1}>
            <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={P.accent} strokeWidth={4} strokeLinecap="round" />
            <line x1={D.x} y1={D.y} x2={C.x} y2={C.y} stroke={P.accent} strokeWidth={4} strokeLinecap="round" />
          </g>
        </SvgPart>
      )}

      {/* przekątna i dwa trójkąty */}
      <SvgPart id="przekatna" anchor={[(A.x + C.x) / 2 + 22, (A.y + C.y) / 2]}>
        <line x1={A.x} y1={A.y} x2={lerp(A.x, C.x, cut)} y2={lerp(A.y, C.y, cut)} stroke={P.accent} strokeWidth={2.5} strokeDasharray="8 6" opacity={split ? 0 : cut > 0.01 ? 1 : 0} />
      </SvgPart>
      {split && (
        <g pointerEvents="none">
          <path d={`M ${T1[0].x} ${T1[0].y} L ${T1[1].x} ${T1[1].y} L ${T1[2].x} ${T1[2].y} Z`} fill="rgba(111,205,230,0.08)" stroke={K.a} strokeWidth={2.5} strokeLinejoin="round" />
          <path d={`M ${T2[0].x} ${T2[0].y} L ${T2[1].x} ${T2[1].y} L ${T2[2].x} ${T2[2].y} Z`} fill="rgba(157,140,245,0.09)" stroke={K.b} strokeWidth={2.5} strokeLinejoin="round" />
          {triRogi(T1, K.a, t1)}
          {triRogi(T2, K.b, t2)}
        </g>
      )}

      <SvgPart id="wierzcholki" anchor={[C.x + out(C).x * 34, C.y + out(C).y * 34]}>
        <g opacity={split ? 0.35 : 1}>
          <Handle p={A} drag={dA} label="A" dir={out(A)} />
          <Handle p={B} drag={dB} label="B" dir={out(B)} />
          <Handle p={C} drag={dC} label="C" dir={out(C)} />
          <Handle p={D} drag={dD} label="D" dir={out(D)} />
        </g>
      </SvgPart>

      <text x={W / 2} y={372} textAnchor="middle" fontSize={narrow ? (split || picked ? 25 : 21) : 27} fontWeight={700} fontFamily={FONT_DISPLAY}>
        {title}
      </text>
      <text x={W / 2} y={399} textAnchor="middle" fontSize={fs} fill={done ? P.accent : P.muted} fontWeight={done ? 600 : 400}>
        {sub}
      </text>
    </>
  );
}

/* ───────────────────────── pochylana ramka ───────────────────────── */

function Ramka({ W, narrow, svgRef, motion }: { W: number; narrow: boolean; svgRef: { current: SVGSVGElement | null }; motion: boolean }) {
  const scene = useScene();
  const a = Math.round(clamp(Number(useSceneValue("a", 6)), 3, 8));
  const b = Math.round(clamp(Number(useSceneValue("b", 4)), 2, 6));
  const katN = Math.round(clamp(Number(useSceneValue("pochyl", 90)), 30, 150));
  const przekatne = !!useSceneValue("przekatne", false);
  const kat = useSmooth(katN, 9, motion);
  const baseY = 268;
  // skala: najszersza ramka (a + b·cos 30°) musi się zmieścić
  const s = Math.min((W - 70) / (8 + 6 * 0.87), 226 / 6, 40);
  const span = a * s + b * s * Math.abs(Math.cos(rad(kat)));
  const A: Pt = { x: W / 2 - span / 2 + (kat > 90 ? b * s * Math.abs(Math.cos(rad(kat))) : 0), y: baseY };
  const B: Pt = { x: A.x + a * s, y: baseY };
  const D = polar(A, b * s, kat);
  const C: Pt = { x: D.x + a * s, y: D.y };
  const O: Pt = { x: (A.x + C.x) / 2, y: (A.y + C.y) / 2 };
  const drag = useSvgDrag(svgRef, (p) => {
    const ang = dirDeg(A, { x: p.x - (a * s) / 2, y: p.y });
    let k = Math.round(clamp(ang > 180 ? (ang > 270 ? 30 : 150) : ang, 30, 150));
    if (Math.abs(k - 90) <= 3) k = 90;
    if (k !== katN) scene.setValue("pochyl", k);
  });
  const beta = 180 - katN;
  const romb = a === b;
  const prost = katN === 90;
  const nazwa = romb ? (prost ? "kwadrat" : "romb") : prost ? "prostokąt" : "równoległobok";
  const d1 = Math.hypot(a + b * Math.cos(rad(katN)), b * Math.sin(rad(katN)));
  const d2 = Math.hypot(a - b * Math.cos(rad(katN)), b * Math.sin(rad(katN)));
  const r = narrow ? 26 : 30;
  const fs = narrow ? 16 : 15;
  const corners = [
    { v: A, p: B, q: D, col: K.a, val: katN, id: "kat-alfa" },
    { v: B, p: A, q: C, col: K.b, val: beta, id: "kat-beta" },
    { v: C, p: B, q: D, col: K.a, val: katN, id: "kat-gamma" },
    { v: D, p: A, q: C, col: K.b, val: beta, id: "kat-delta" },
  ];
  const mid = (p: Pt, q: Pt): Pt => ({ x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 });
  // znaczek „równe połówki” na przekątnej: kreseczki w poprzek
  const tick = (p: Pt, q: Pt, n: number, col: string) => {
    const m = mid(p, q);
    const l = dist(p, q) || 1;
    const dx = (q.x - p.x) / l;
    const dy = (q.y - p.y) / l;
    return Array.from({ length: n }, (_, i) => {
      const o = (i - (n - 1) / 2) * 5;
      return <line key={i} x1={m.x + dx * o - dy * 6} y1={m.y + dy * o + dx * 6} x2={m.x + dx * o + dy * 6} y2={m.y + dy * o - dx * 6} stroke={col} strokeWidth={2} />;
    });
  };
  return (
    <>
      <SvgPart id="nazwa" anchor={[W / 2 - 96, 30]}>
        <text x={W / 2} y={36} textAnchor="middle" fontSize={narrow ? 22 : 24} fontWeight={700} fill={P.text} fontFamily={FONT_DISPLAY}>
          {nazwa}
        </text>
      </SvgPart>
      {corners.map((c) => {
        const w = wedge(c.v, c.p, c.q);
        return (
          <SvgPart key={c.id} id={c.id} anchor={[polar(c.v, r * 0.55, w.a0 + w.span / 2).x, polar(c.v, r * 0.55, w.a0 + w.span / 2).y]}>
            {prost ? (
              <path d={`M ${polar(c.v, 15, w.a0).x} ${polar(c.v, 15, w.a0).y} L ${polar(c.v, 15 * Math.SQRT2, w.a0 + 45).x} ${polar(c.v, 15 * Math.SQRT2, w.a0 + 45).y} L ${polar(c.v, 15, w.a0 + 90).x} ${polar(c.v, 15, w.a0 + 90).y}`} fill="none" stroke={P.muted} strokeWidth={2} />
            ) : (
              <>
                <path d={sectorPath(c.v, r, w.a0, w.a0 + w.span)} fill={c.col} opacity={0.32} />
                <path d={arcPath(c.v, r, w.a0, w.a0 + w.span)} fill="none" stroke={c.col} strokeWidth={2.5} />
              </>
            )}
            <text x={polar(c.v, 24, w.a0 + w.span / 2 + 180).x} y={polar(c.v, 24, w.a0 + w.span / 2 + 180).y} textAnchor="middle" dy="0.35em" fontSize={fs} fontWeight={700} fill={prost ? P.muted : c.col}>
              {`${c.val}°`}
            </text>
          </SvgPart>
        );
      })}
      <SvgPart id="przekatne" anchor={[O.x, O.y - 22]}>
        <g opacity={przekatne ? 1 : 0} style={{ transition: "opacity .35s" }}>
          <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={P.accent} strokeWidth={2.5} />
          <line x1={B.x} y1={B.y} x2={D.x} y2={D.y} stroke={K.c} strokeWidth={2.5} />
          {tick(A, O, 1, P.accent)}
          {tick(O, C, 1, P.accent)}
          {tick(B, O, 2, K.c)}
          {tick(O, D, 2, K.c)}
          {romb && <path d={`M ${O.x + ((C.x - O.x) / (dist(O, C) || 1)) * 12} ${O.y + ((C.y - O.y) / (dist(O, C) || 1)) * 12} l ${((D.x - O.x) / (dist(O, D) || 1)) * 12} ${((D.y - O.y) / (dist(O, D) || 1)) * 12} l ${-((C.x - O.x) / (dist(O, C) || 1)) * 12} ${-((C.y - O.y) / (dist(O, C) || 1)) * 12}`} fill="none" stroke={P.text} strokeWidth={2} />}
          <circle cx={O.x} cy={O.y} r={4} fill={P.text} />
        </g>
      </SvgPart>
      <SvgPart id="boki" anchor={[B.x + 22, (B.y + C.y) / 2 + 18]}>
        <path d={`M ${A.x} ${A.y} L ${B.x} ${B.y} L ${C.x} ${C.y} L ${D.x} ${D.y} Z`} fill="rgba(242,241,248,0.05)" stroke={P.line} strokeWidth={5} strokeLinejoin="round" />
        <text x={(A.x + B.x) / 2} y={A.y + 22} textAnchor="middle" fontSize={fs} fontWeight={600} fill={P.text}>{`${a} cm`}</text>
        <text x={(B.x + C.x) / 2 + 14} y={(B.y + C.y) / 2} textAnchor="start" dy="0.35em" fontSize={fs} fontWeight={600} fill={P.text}>{`${b} cm`}</text>
        <text x={(A.x + D.x) / 2 - 14} y={(A.y + D.y) / 2} textAnchor="end" dy="0.35em" fontSize={fs} fontWeight={600} fill={P.text}>{`${b} cm`}</text>
        {[A, B, C, D].map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={5} fill="rgba(10,9,26,0.95)" stroke={P.text} strokeWidth={2} />
        ))}
      </SvgPart>
      {/* uchwyt: górny bok */}
      <g {...drag}>
        <line x1={D.x} y1={D.y} x2={C.x} y2={C.y} stroke="transparent" strokeWidth={36} />
        <circle cx={(D.x + C.x) / 2} cy={D.y} r={10} fill={P.accent} stroke="rgba(10,9,26,0.9)" strokeWidth={3} />
      </g>
      <text x={W / 2} y={334} textAnchor="middle" fontSize={narrow ? 23 : 26} fontWeight={700} fontFamily={FONT_DISPLAY}>
        {przekatne ? (
          <>
            <tspan fill={P.accent}>{`${liczba(d1, 1)} cm`}</tspan>
            <tspan fill={P.muted}>{Math.abs(d1 - d2) < 0.05 ? " = " : " i "}</tspan>
            <tspan fill={K.c}>{`${liczba(d2, 1)} cm`}</tspan>
          </>
        ) : (
          <>
            <tspan fill={K.a}>{`${katN}°`}</tspan>
            <tspan fill={P.muted}>{" + "}</tspan>
            <tspan fill={K.b}>{`${beta}°`}</tspan>
            <tspan fill={P.text}>{" = 180°"}</tspan>
          </>
        )}
      </text>
      <text x={W / 2} y={362} textAnchor="middle" fontSize={fs} fill={P.muted}>
        {przekatne
          ? romb
            ? "przekątne dzielą się na połowy i są prostopadłe"
            : prost
              ? "przekątne dzielą się na połowy i są równe"
              : "przekątne dzielą się na połowy"
          : `boki ${a} cm i ${b} cm – pochylanie ich nie zmienia`}
      </text>
      <text x={W / 2} y={388} textAnchor="middle" fontSize={fs - 1} fill={P.dim}>
        złap górny bok i pochyl ramkę
      </text>
    </>
  );
}
