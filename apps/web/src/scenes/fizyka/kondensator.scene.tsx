// zespół: flo3
/**
 * Kondensator płaski w obwodzie (SVG, bez three.js): ładowanie z baterii, przechowywanie ładunku i energii,
 * rozładowanie przez żarówkę.
 *
 * Rysunek: dwie okładki (pionowe płytki) z izolatorem między nimi. Przewody wychodzą z okładek w bok; u góry gałąź
 * z baterią, u dołu gałąź z żarówką, każda z wyłącznikiem. Elektrony w przewodach (niebieskie kropki) są zawsze –
 * ruszają się tylko wtedy, gdy płynie prąd. Na okładkach ładunki: lewa okładka połączona z biegunem dodatnim
 * baterii traci elektrony (+), prawa je zyskuje (−). Między okładkami linie pola elektrycznego (żółte) od + do −;
 * każda linia zaczyna się na jednym „+” i kończy na jednym „−”, a ich gęstość jest proporcjonalna do natężenia pola.
 *
 * Model (stan sceny to ładunek Q):
 *   C = C₀ · S / d, C₀ = 1000 µF (S – powierzchnia okładek, d – odstęp; oba jako wielokrotność wartości wyjściowej),
 *   U = Q / C, energia E = Q² / (2C) = ½ · C · U².
 *   Ładowanie: Q dąży do C · U_bat wykładniczo (τ = 0,5 s · C/C₀), rozładowanie: Q → 0 (τ = 0,8 s · C/C₀);
 *   energia oddana żarówce = ubytek energii kondensatora. Ruch jest ogromnie zwolniony (błysk lampy trwa ok. 1 ms).
 *   Odłączony kondensator zachowuje ładunek; zmiana S albo d przy odłączonej baterii zmienia więc napięcie (U = Q/C).
 * Umowne: okładki narysowane jako płaskie płytki (w prawdziwym kondensatorze są zwinięte w rulon), pole przy brzegach
 *   okładek pominięte, pojemność 1000 µF dla płytek tej wielkości (naprawdę miałyby tysiące razy mniejszą), prędkość
 *   kropek-elektronów (naprawdę dryf trwa bardzo długo, a prąd płynie od razu w całym obwodzie).
 *
 * Elementy (id → YAML `parts`): "okladki", "izolator", "pole", "napiecie", "bateria", "zarowka", "elektrony",
 *   "wylacznik", "energia".
 * Klucze stanu (`controls` / `state` / `params`):
 *   obwod       – "ladowanie" | "odlaczony" | "rozladowanie", domyślnie "odlaczony"
 *   napiecie    – napięcie baterii [V], 1,5–12, domyślnie 9
 *   powierzchnia – powierzchnia okładek (×), 1–3, domyślnie 1
 *   odstep      – odstęp okładek (×), 1–3, domyślnie 1
 *   poczatek    – (tylko `state` kroku) "pusty" | "pelny": po wejściu w krok kondensator jest pusty albo naładowany
 *                 do napięcia baterii; bez tego klucza scena zostawia ładunek z poprzedniego kroku
 *   linie       – linie pola między okładkami, domyślnie true
 */
import { useEffect, useId, useRef, useState } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { F, FONT, clamp, fmt, useElementSize, viewWidth } from "./svg-wspolne";

const H = 450;
const C0 = 1000e-6; // F
const E_MAX = 0.5 * 3 * C0 * 12 * 12; // J – największa energia, jaką da się ustawić (skala pasków)

type Pt = { x: number; y: number };

/** Kropki rozstawione co `sp` wzdłuż łamanej, przesunięte o `shift` (w px wzdłuż łamanej). */
function dotsAlong(pts: Pt[], shift: number, sp = 17): Pt[] {
  const out: Pt[] = [];
  const segs: { a: Pt; b: Pt; l: number }[] = [];
  let L = 0;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1]!;
    const b = pts[i]!;
    const l = Math.hypot(b.x - a.x, b.y - a.y);
    segs.push({ a, b, l });
    L += l;
  }
  const s0 = ((shift % sp) + sp) % sp;
  for (let s = s0; s < L - 2; s += sp) {
    let r = s;
    for (const g of segs) {
      if (r <= g.l) {
        const k = g.l > 0 ? r / g.l : 0;
        out.push({ x: g.a.x + (g.b.x - g.a.x) * k, y: g.a.y + (g.b.y - g.a.y) * k });
        break;
      }
      r -= g.l;
    }
  }
  return out;
}

const poly = (pts: Pt[]) => pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");

export default function Kondensator() {
  const scene = useScene();
  const obwodIn = String(useSceneValue("obwod", "odlaczony"));
  const obwod = obwodIn === "ladowanie" || obwodIn === "rozladowanie" ? obwodIn : "odlaczony";
  const Ubat = clamp(Number(useSceneValue("napiecie", 9)) || 9, 1.5, 12);
  const S = clamp(Number(useSceneValue("powierzchnia", 1)) || 1, 1, 3);
  const d = clamp(Number(useSceneValue("odstep", 1)) || 1, 1, 3);
  const poczatek = String(useSceneValue("poczatek", ""));
  const linie = !!useSceneValue("linie", true);
  const motion = scene.motion > 0;
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const C = (C0 * S) / d;

  // stan fizyczny w refie (pętla animacji), render wymuszany licznikiem
  const sim = useRef({ Q: 0, El: 0, phT: 0, phB: 0 });
  const [, setTick] = useState(0);
  const latest = useRef({ C, Ubat });
  latest.current = { C, Ubat };

  // Po wejściu w krok widżet ustawia suwaki z `state` kroku dopiero w efekcie – w pierwszym renderze nowego kroku
  // scena widzi jeszcze stare wartości. `fresh` wstrzymuje fizykę na ten jeden render.
  const [synced, setSynced] = useState(scene.step);
  const fresh = synced !== scene.step;
  useEffect(() => {
    if (fresh) setSynced(scene.step);
  }, [fresh, scene.step]);

  // wejście w krok: kondensator pusty albo pełny (tylko gdy krok o to prosi)
  useEffect(() => {
    const s = sim.current;
    if (poczatek === "pusty") {
      s.Q = 0;
      s.El = 0;
    } else if (poczatek === "pelny") {
      s.Q = latest.current.C * latest.current.Ubat;
      s.El = 0;
    }
    setTick((n) => n + 1);
  }, [synced, poczatek]);

  // każde rozpoczęcie rozładowania liczy energię żarówki od zera
  const prevObwod = useRef(obwod);
  if (prevObwod.current !== obwod) {
    if (obwod === "rozladowanie") sim.current.El = 0;
    prevObwod.current = obwod;
  }

  useEffect(() => {
    if (fresh || obwod === "odlaczony") return;
    const s = sim.current;
    const target = obwod === "ladowanie" ? C * Ubat : 0;
    const done = () => Math.abs(s.Q - target) <= 0.0015 * C * Math.max(1, Ubat);
    if (done()) return;
    if (!motion) {
      const dq = Math.abs(target - s.Q);
      if (obwod === "rozladowanie") s.El += (s.Q * s.Q) / (2 * C);
      if (obwod === "ladowanie") s.phT += dq * 14000;
      else s.phB += dq * 14000;
      s.Q = target;
      setTick((n) => n + 1);
      return;
    }
    const tau = (obwod === "ladowanie" ? 0.5 : 0.8) * (C / C0);
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, now - last) / 1000);
      last = now;
      const q = target + (s.Q - target) * Math.exp(-dt / tau);
      const dq = Math.abs(q - s.Q);
      if (obwod === "rozladowanie") {
        s.El += (s.Q * s.Q - q * q) / (2 * C);
        s.phB += dq * 14000;
      } else s.phT += dq * 14000;
      s.Q = q;
      if (done()) {
        if (obwod === "rozladowanie") s.El += (s.Q * s.Q) / (2 * C);
        s.Q = target;
        setTick((n) => n + 1);
        return;
      }
      setTick((n) => n + 1);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [obwod, C, Ubat, motion, synced, fresh]);

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 380, 860);
  const narrow = W < 560;

  const { Q, El, phT, phB } = sim.current;
  const U = Q / C;
  const E = (Q * Q) / (2 * C);
  const ladowanie = obwod === "ladowanie";
  const rozladowanie = obwod === "rozladowanie";
  // prąd (do jasności żarówki): w rozładowaniu I ~ U
  const jasnosc = rozladowanie ? clamp((U / 12) ** 2 * 1.6, 0, 1) : 0;

  // ── geometria ──
  const cx = narrow ? W * 0.5 : W * 0.5;
  const cy = 216;
  const yTop = 98;
  const yBot = 336;
  const half = narrow ? Math.min(150, W / 2 - 40) : 165;
  const xLeft = cx - half;
  const xRight = cx + half;
  const g = 34 + 24 * (d - 1); // odstęp okładek w px
  const ph = 80 + 50 * (S - 1); // wysokość okładek w px
  const pw = 11; // grubość okładki
  const xLi = cx - g / 2; // wewnętrzna powierzchnia lewej okładki
  const xRi = cx + g / 2;

  // linie pola: gęstość ~ ładunek na jednostkę powierzchni (Q / S); liczba ładunków = liczba linii
  const sigma = (Q / (C0 * S)) * 1; // [V] = U / d w jednostkach wyjściowych
  const nLines = Math.max(0, Math.round(((ph / 10) * sigma) / 12));
  const ys: number[] = [];
  for (let i = 0; i < nLines; i++) ys.push(cy - ph / 2 + ((i + 0.5) * ph) / nLines);

  // wyłączniki na lewym pionie każdej gałęzi
  const swT = { x: xLeft, y1: cy - 70, y2: cy - 44 };
  const swB = { x: xLeft, y1: cy + 44, y2: cy + 70 };

  // przewody (łamane w kierunku ruchu elektronów przy ładowaniu dla L i LT)
  const pL: Pt[] = [{ x: xLi - pw, y: cy }, { x: xLeft, y: cy }];
  const pR: Pt[] = [{ x: xRi + pw, y: cy }, { x: xRight, y: cy }];
  const pLT: Pt[] = [{ x: xLeft, y: cy }, { x: xLeft, y: yTop }, { x: cx - 12, y: yTop }];
  const pRT: Pt[] = [{ x: xRight, y: cy }, { x: xRight, y: yTop }, { x: cx + 12, y: yTop }];
  const pLB: Pt[] = [{ x: xLeft, y: cy }, { x: xLeft, y: yBot }, { x: cx - 17, y: yBot }];
  const pRB: Pt[] = [{ x: xRight, y: cy }, { x: xRight, y: yBot }, { x: cx + 17, y: yBot }];
  // kropki w gałęzi, przez którą prąd nie może płynąć, są przygaszone
  const dots = [
    ...dotsAlong(pL, phT - phB).map((p) => ({ ...p, o: 1 })),
    ...dotsAlong(pR, -phT + phB).map((p) => ({ ...p, o: 1 })),
    ...dotsAlong(pLT, phT).map((p) => ({ ...p, o: ladowanie ? 1 : 0.4 })),
    ...dotsAlong(pRT, -phT).map((p) => ({ ...p, o: ladowanie ? 1 : 0.4 })),
    ...dotsAlong(pLB, -phB).map((p) => ({ ...p, o: rozladowanie ? 1 : 0.4 })),
    ...dotsAlong(pRB, phB).map((p) => ({ ...p, o: rozladowanie ? 1 : 0.4 })),
  ].filter((p) => !(Math.abs(p.x - xLeft) < 1 && ((p.y > swT.y1 - 4 && p.y < swT.y2 + 4) || (p.y > swB.y1 - 4 && p.y < swB.y2 + 4))));

  const wireOn = F.text;
  const wireOff = F.dim;

  const bar = (y: number, val: number, color: string, label: string) => {
    const bw = Math.min(narrow ? W - 150 : 260, 300);
    const x0 = narrow ? 14 : cx - bw / 2 - 40;
    const k = clamp(val / E_MAX, 0, 1);
    return (
      <g>
        <text x={x0} y={y - 6} fontFamily={FONT} fontSize={14} fill={F.muted}>
          {label}
        </text>
        <rect x={x0} y={y} width={bw} height={11} rx={5.5} fill={F.panel} stroke={F.line} />
        {k > 0.002 && <rect x={x0} y={y} width={Math.max(4, bw * k)} height={11} rx={5.5} fill={color} />}
        <text x={x0 + bw + 10} y={y + 10.5} fontFamily={FONT} fontSize={15} fontWeight={700} fill={color} style={{ fontVariantNumeric: "tabular-nums" }}>
          {fmt(val * 1000, 1)} mJ
        </text>
      </g>
    );
  };

  const toggle = (v: string) => () => scene.setValue("obwod", obwod === v ? "odlaczony" : v);

  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Kondensator: napięcie między okładkami ${fmt(U, 1)} V, ładunek ${fmt(Q * 1000, 1)} mC, energia ${fmt(E * 1000, 1)} mJ.`}
    >
      {/* odczyty */}
      <text x={14} y={28} fontFamily={FONT} fontSize={16} fontWeight={700} fill={F.text} style={{ fontVariantNumeric: "tabular-nums" }}>
        Q = {fmt(Q * 1000, 1)} mC
      </text>
      <text x={14} y={52} fontFamily={FONT} fontSize={15} fill={F.muted} style={{ fontVariantNumeric: "tabular-nums" }}>
        C = {fmt(C * 1e6, 0)} µF
      </text>
      <text x={W - 14} y={28} textAnchor="end" fontFamily={FONT} fontSize={15} fontWeight={600} fill={ladowanie ? F.accent : rozladowanie ? F.light : F.muted}>
        {ladowanie ? (U < Ubat - 0.02 ? "ładowanie…" : "naładowany") : rozladowanie ? (U > 0.02 ? "rozładowanie…" : "rozładowany") : "odłączony"}
      </text>

      {/* przewody i elektrony */}
      <SvgPart id="elektrony" anchor={[xLeft - 2, cy + 110]}>
        <polyline points={poly(pL)} fill="none" stroke={wireOn} strokeWidth={2.4} />
        <polyline points={poly(pR)} fill="none" stroke={wireOn} strokeWidth={2.4} />
        <polyline points={poly([pLT[0]!, { x: xLeft, y: swT.y2 }])} fill="none" stroke={ladowanie ? wireOn : wireOff} strokeWidth={2.4} />
        <polyline points={poly([{ x: xLeft, y: swT.y1 }, ...pLT.slice(1)])} fill="none" stroke={ladowanie ? wireOn : wireOff} strokeWidth={2.4} />
        <polyline points={poly(pRT)} fill="none" stroke={ladowanie ? wireOn : wireOff} strokeWidth={2.4} />
        <polyline points={poly([pLB[0]!, { x: xLeft, y: swB.y1 }])} fill="none" stroke={rozladowanie ? wireOn : wireOff} strokeWidth={2.4} />
        <polyline points={poly([{ x: xLeft, y: swB.y2 }, ...pLB.slice(1)])} fill="none" stroke={rozladowanie ? wireOn : wireOff} strokeWidth={2.4} />
        <polyline points={poly(pRB)} fill="none" stroke={rozladowanie ? wireOn : wireOff} strokeWidth={2.4} />
        {dots.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={3.2} fill={F.minus} fillOpacity={p.o} />
        ))}
      </SvgPart>

      {/* wyłączniki – też klikalne */}
      <SvgPart id="wylacznik" anchor={[xLeft - 26, cy - 57]}>
        {[
          { sw: swT, on: ladowanie, v: "ladowanie", label: "ładuj" },
          { sw: swB, on: rozladowanie, v: "rozladowanie", label: "rozładuj" },
        ].map(({ sw, on, v, label }) => (
          <g key={v} role="button" aria-label={`Wyłącznik: ${label}`} tabIndex={0} style={{ cursor: "pointer" }} onClick={(e) => { e.stopPropagation(); toggle(v)(); }}>
            <rect x={sw.x - 24} y={Math.min(sw.y1, sw.y2) - 8} width={48} height={Math.abs(sw.y2 - sw.y1) + 16} fill="transparent" />
            <circle cx={sw.x} cy={sw.y1} r={3.4} fill={F.text} />
            <circle cx={sw.x} cy={sw.y2} r={3.4} fill={F.text} />
            {on ? (
              <line x1={sw.x} y1={sw.y2} x2={sw.x} y2={sw.y1} stroke={F.accent} strokeWidth={3} strokeLinecap="round" />
            ) : (
              <line x1={sw.x} y1={sw === swT ? sw.y2 : sw.y1} x2={sw.x + 15} y2={sw === swT ? sw.y1 + 3 : sw.y2 - 3} stroke={F.muted} strokeWidth={3} strokeLinecap="round" />
            )}
          </g>
        ))}
      </SvgPart>

      {/* bateria */}
      <SvgPart id="bateria" anchor={[cx + 44, yTop - 20]}>
        <rect x={cx - 26} y={yTop - 26} width={52} height={52} fill="transparent" />
        <line x1={cx - 6} y1={yTop - 20} x2={cx - 6} y2={yTop + 20} stroke={F.text} strokeWidth={2.4} />
        <line x1={cx + 6} y1={yTop - 10} x2={cx + 6} y2={yTop + 10} stroke={F.text} strokeWidth={6} />
        <line x1={cx - 12} y1={yTop} x2={cx - 6} y2={yTop} stroke={ladowanie ? wireOn : wireOff} strokeWidth={2.4} />
        <line x1={cx + 6} y1={yTop} x2={cx + 12} y2={yTop} stroke={ladowanie ? wireOn : wireOff} strokeWidth={2.4} />
        <text x={cx - 17} y={yTop - 12} textAnchor="middle" fontFamily={FONT} fontSize={15} fontWeight={700} fill={F.plus}>
          +
        </text>
        <text x={cx + 18} y={yTop - 12} textAnchor="middle" fontFamily={FONT} fontSize={15} fontWeight={700} fill={F.minus}>
          −
        </text>
        <text x={cx} y={yTop - 30} textAnchor="middle" fontFamily={FONT} fontSize={14} fill={F.muted}>
          bateria {fmt(Ubat, Ubat % 1 ? 1 : 0)} V
        </text>
      </SvgPart>

      {/* żarówka */}
      <SvgPart id="zarowka" anchor={[cx + 40, yBot + 22]}>
        <defs>
          <radialGradient id={`kond-blask-${uid}`}>
            <stop offset="0%" stopColor={F.light} stopOpacity={0.95} />
            <stop offset="100%" stopColor={F.light} stopOpacity={0} />
          </radialGradient>
        </defs>
        {jasnosc > 0.01 && <circle cx={cx} cy={yBot} r={20 + 34 * jasnosc} fill={`url(#kond-blask-${uid})`} opacity={jasnosc} />}
        <circle cx={cx} cy={yBot} r={16} fill={jasnosc > 0.01 ? F.light : F.ink} fillOpacity={jasnosc > 0.01 ? 0.25 + 0.6 * jasnosc : 1} stroke={rozladowanie ? wireOn : wireOff} strokeWidth={2.2} />
        <path d={`M${cx - 17},${yBot} L${cx - 7},${yBot} L${cx - 4},${yBot - 6} L${cx},${yBot + 6} L${cx + 4},${yBot - 6} L${cx + 7},${yBot} L${cx + 17},${yBot}`} fill="none" stroke={jasnosc > 0.05 ? F.light : F.muted} strokeWidth={1.8} />
        {/* podpis nad żarówką, wewnątrz obwodu – pod spodem stoją paski energii */}
        <text x={cx} y={yBot - 26} textAnchor="middle" fontFamily={FONT} fontSize={14} fill={F.muted}>
          żarówka
        </text>
      </SvgPart>

      {/* izolator między okładkami */}
      <SvgPart id="izolator" anchor={[cx, cy + ph / 2 + 22]}>
        <rect x={xLi} y={cy - ph / 2} width={g} height={ph} fill={F.cold} fillOpacity={0.07} />
      </SvgPart>

      {/* linie pola: od + do − */}
      {linie && (
        <SvgPart id="pole" anchor={[cx, cy - ph / 2 - 40]}>
          <rect x={xLi} y={cy - ph / 2} width={g} height={ph} fill="transparent" />
          {ys.map((y, i) => (
            <g key={i}>
              <line x1={xLi + 1} y1={y} x2={xRi - 1} y2={y} stroke={F.light} strokeWidth={1.6} strokeOpacity={0.9} />
              <path d={`M${cx + 5},${y} L${cx - 3},${y - 4} L${cx - 3},${y + 4} Z`} fill={F.light} />
            </g>
          ))}
        </SvgPart>
      )}

      {/* okładki z ładunkami */}
      <SvgPart id="okladki" anchor={[xLi - pw - 22, cy - ph / 2 + 8]}>
        <rect x={xLi - pw} y={cy - ph / 2} width={pw} height={ph} rx={2} fill={F.metal} fillOpacity={0.85} />
        <rect x={xRi} y={cy - ph / 2} width={pw} height={ph} rx={2} fill={F.metal} fillOpacity={0.85} />
        {ys.map((y, i) => (
          <g key={i}>
            <text x={xLi - pw / 2} y={y + 4.5} textAnchor="middle" fontFamily={FONT} fontSize={13} fontWeight={800} fill={F.plus}>
              +
            </text>
            <text x={xRi + pw / 2} y={y + 4.5} textAnchor="middle" fontFamily={FONT} fontSize={13} fontWeight={800} fill={F.minus}>
              −
            </text>
          </g>
        ))}
        {Q > 1e-6 && (
          <>
            <text x={xLi - pw - 8} y={cy + ph / 2 - 4} textAnchor="end" fontFamily={FONT} fontSize={15} fontWeight={700} fill={F.plus}>
              +Q
            </text>
            <text x={xRi + pw + 8} y={cy + ph / 2 - 4} fontFamily={FONT} fontSize={15} fontWeight={700} fill={F.minus}>
              −Q
            </text>
          </>
        )}
      </SvgPart>

      {/* napięcie między okładkami */}
      <SvgPart id="napiecie" anchor={[cx + 74, cy - ph / 2 - 18]}>
        <text x={cx} y={cy - ph / 2 - 12} textAnchor="middle" fontFamily={FONT} fontSize={17} fontWeight={700} fill={F.text} style={{ fontVariantNumeric: "tabular-nums" }}>
          U = {fmt(U, 1)} V
        </text>
      </SvgPart>

      {/* energia */}
      <SvgPart id="energia" anchor={[W - 24, H - 40]}>
        {bar(H - 58, E, F.accent, "energia w kondensatorze")}
        {bar(H - 18, El, F.light, "energia oddana żarówce")}
      </SvgPart>
    </SvgStage>
  );
}
