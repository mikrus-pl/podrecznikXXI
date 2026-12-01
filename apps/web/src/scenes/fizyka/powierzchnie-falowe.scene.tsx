// zespół: flo3
/**
 * Powierzchnie falowe i promienie fali (SVG, bez three.js) – widok z góry na wodę albo przekrój powietrza.
 *
 * Tryby (`tryb`):
 *   "woda"     – kuweta z wodą widziana z góry. Źródło punktowe (pręcik stukający w wodę) daje koncentryczne okręgi
 *                grzbietów, źródło liniowe (listewka) – proste grzbiety. Jasne linie = grzbiety (powierzchnie falowe
 *                jednej fazy), cienkie = doliny. Limonkowe strzałki = promienie fali, zawsze prostopadłe do grzbietów.
 *                v = 0,24 m/s (stała, zależy od wody), λ = v / f; 1 cm = 20 px; ruch zwolniony 10 razy.
 *   "dzwiek"   – przekrój powietrza wokół małego głośnika: kropki = cząsteczki powietrza, przesunięte wzdłuż promienia
 *                o s = A(r)·sin(kr − ωt) (fala podłużna). Zagęszczenia układają się w okręgi – to przekroje kul
 *                (powierzchni falowych). Przerywane okręgi zaznaczają zagęszczenia (−∂s/∂r największe).
 *                v = 340 m/s, λ = v / f; 1 m = 90 px; ruch zwolniony tak, że 340 Hz trwa na ekranie 1 s.
 *                Amplituda maleje z odległością (∝ 1/r – energia rozkłada się na coraz większą kulę).
 *   "plycizna" – fala płaska na wodzie wchodzi ukośnie z głębokiej części kuwety na płyciznę (granica pionowa).
 *                Częstotliwość ta sama, prędkość na płyciźnie mniejsza (0,15 zamiast 0,24 m/s, liczby orientacyjne),
 *                więc λ krótsza, a grzbiety łamią się na granicy; promienie skręcają ku normalnej:
 *                sin β = sin α · v₂ / v₁ (z ciągłości grzbietów wzdłuż granicy).
 *
 * Elementy (id → YAML `parts`): "zrodlo", "powierzchnie", "promienie", "dlugosc-fali", "czasteczki",
 *   "glebia", "plycizna", "granica".
 * Klucze stanu (`controls` / `state` / `params`):
 *   tryb ("woda" | "dzwiek" | "plycizna"), domyślnie "woda"
 *   zrodlo ("punkt" | "prosta") – tryb woda, domyślnie "punkt"
 *   czestotliwosc – [Hz]; woda i płycizna 6–16 (domyślnie 10), dźwięk 170–680 (domyślnie 340)
 *   promienie (bool, true) – strzałki promieni
 *   impuls (bool, false) – tylko jedno zaburzenie (jeden grzbiet / jedno zagęszczenie): widać czoło fali
 *   klamra (bool, true) – klamra długości fali
 *   kat – tryb płycizna: kąt padania α (między promieniem a normalną do granicy), 0–60°, domyślnie 35
 *   zageszczenia (bool, true) – tryb dźwięk: przerywane okręgi w miejscach zagęszczeń
 * Ruch: przycisk w scenie (start / pauza / dalej); jeden przebieg trwa 30 s i rusza sam po wejściu w krok.
 */
import { useMemo } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { Btn, grot, runLabel, useRun, type Pt } from "./dzialo-newtona-wspolne";
import { F, FONT, clamp, fmt, rad, useElementSize, viewWidth } from "./svg-wspolne";

const H = 440;
const DUR = 30;
const V_WODA = 24; // cm/s
const V_PLYTKO = 15; // cm/s
const PX_CM = 20;
const PX_M = 90;

type Box = { x0: number; y0: number; x1: number; y1: number };

/** Odcinek prostej (punkt P, kierunek D) wewnątrz prostokąta – albo null. */
function clip(P: Pt, D: Pt, b: Box): [Pt, Pt] | null {
  let t0 = -1e9;
  let t1 = 1e9;
  const axes: [number, number, number, number][] = [
    [P.x, D.x, b.x0, b.x1],
    [P.y, D.y, b.y0, b.y1],
  ];
  for (const [p, dd, lo, hi] of axes) {
    if (Math.abs(dd) < 1e-9) {
      if (p < lo || p > hi) return null;
      continue;
    }
    let a = (lo - p) / dd;
    let c = (hi - p) / dd;
    if (a > c) [a, c] = [c, a];
    t0 = Math.max(t0, a);
    t1 = Math.min(t1, c);
  }
  if (t1 <= t0) return null;
  return [
    { x: P.x + D.x * t0, y: P.y + D.y * t0 },
    { x: P.x + D.x * t1, y: P.y + D.y * t1 },
  ];
}

function Arrow({ a, b, color = F.accent, w = 2.6 }: { a: Pt; b: Pt; color?: string; w?: number }) {
  const L = Math.hypot(b.x - a.x, b.y - a.y);
  if (L < 14) return null;
  const d = { x: (b.x - a.x) / L, y: (b.y - a.y) / L };
  const base = { x: b.x - d.x * 9, y: b.y - d.y * 9 };
  return (
    <g>
      <line x1={a.x} y1={a.y} x2={base.x} y2={base.y} stroke={color} strokeWidth={w} strokeLinecap="round" />
      <path d={grot(base, d, 1.05)} fill={color} />
    </g>
  );
}

/** Klamra długości fali między punktami a i b (z odsunięciem w bok o `off`). */
function Klamra({ a, b, off = 16, label = "λ" }: { a: Pt; b: Pt; off?: number; label?: string }) {
  const L = Math.hypot(b.x - a.x, b.y - a.y);
  if (L < 6) return null;
  const n = { x: -(b.y - a.y) / L, y: (b.x - a.x) / L };
  const A = { x: a.x + n.x * off, y: a.y + n.y * off };
  const B = { x: b.x + n.x * off, y: b.y + n.y * off };
  const M = { x: (A.x + B.x) / 2 + n.x * 14, y: (A.y + B.y) / 2 + n.y * 14 };
  return (
    <g style={{ pointerEvents: "none" }}>
      <line x1={a.x + n.x * 4} y1={a.y + n.y * 4} x2={A.x + n.x * 4} y2={A.y + n.y * 4} stroke={F.text} strokeWidth={1.4} />
      <line x1={b.x + n.x * 4} y1={b.y + n.y * 4} x2={B.x + n.x * 4} y2={B.y + n.y * 4} stroke={F.text} strokeWidth={1.4} />
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={F.text} strokeWidth={1.6} />
      <text x={M.x} y={M.y + 6} textAnchor="middle" fontFamily={FONT} fontSize={18} fontWeight={700} fill={F.text}>
        {label}
      </text>
    </g>
  );
}

function Odczyt({ lines }: { lines: { t: string; c?: string; b?: boolean }[] }) {
  const w = 198;
  return (
    <g style={{ pointerEvents: "none" }}>
      <rect x={8} y={8} width={w} height={14 + lines.length * 22} rx={10} fill="rgba(13,12,24,0.78)" stroke={F.line} />
      {lines.map((l, i) => (
        <text key={i} x={20} y={31 + i * 22} fontFamily={FONT} fontSize={15} fontWeight={l.b ? 700 : 500} fill={l.c ?? F.text} style={{ fontVariantNumeric: "tabular-nums" }}>
          {l.t}
        </text>
      ))}
    </g>
  );
}

/* ───────────────────────── woda: źródło punktowe albo listewka ───────────────────────── */

function Woda({ W, t }: { W: number; t: number }) {
  const zrodlo = String(useSceneValue("zrodlo", "punkt")) === "prosta" ? "prosta" : "punkt";
  const f = clamp(Number(useSceneValue("czestotliwosc", 10)) || 10, 6, 16);
  const promienie = !!useSceneValue("promienie", true);
  const impuls = !!useSceneValue("impuls", false);
  const klamra = !!useSceneValue("klamra", true);

  const lamPx = (V_WODA / f) * PX_CM;
  const fv = f / 10; // ruch zwolniony 10 razy
  const v = lamPx * fv; // px/s na ekranie
  const S = zrodlo === "punkt" ? { x: W / 2, y: 248 } : { x: 34, y: 248 };
  const Rmax = zrodlo === "punkt" ? Math.hypot(Math.max(S.x, W - S.x), Math.max(S.y, H - S.y)) : W;
  // fala „pracuje” od dawna (wypełnia kadr), a w impulsie – jedno zaburzenie wysłane w chwili 0
  const T = impuls ? t : t + Rmax / v + 1;
  const front = Math.min(v * T, Rmax);
  const P = 1 / fv;

  const crests: number[] = [];
  const troughs: number[] = [];
  if (impuls) crests.push(v * t);
  else {
    const mMax = Math.floor(T / P);
    for (let m = mMax; m >= 0; m--) {
      const r = v * (T - m * P);
      if (r > Rmax + lamPx) break;
      if (r >= 0) crests.push(r);
      const rt = r - lamPx / 2;
      if (rt > 0) troughs.push(rt);
    }
  }
  const op = (r: number) => clamp(Math.sqrt(60 / Math.max(r, 60)), 0.3, 1);

  // klamra: grzbiet w pobliżu r ≈ 150 px i następny dalej
  let kl: [number, number] | null = null;
  if (klamra && !impuls) {
    const from = Math.max(40, Math.min(120, (zrodlo === "punkt" ? W / 2 : W - 60) - lamPx - 40));
    const r0 = crests.find((r) => r >= from && r < from + lamPx);
    if (r0 !== undefined && r0 + lamPx < front) kl = [r0, r0 + lamPx];
  }

  const inset: Box = { x0: 12, y0: 12, x1: W - 12, y1: H - 12 };
  const rays: [Pt, Pt][] = [];
  if (promienie) {
    if (zrodlo === "punkt") {
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4 + Math.PI / 8;
        const d = { x: Math.cos(a), y: Math.sin(a) };
        const seg = clip(S, d, inset);
        if (!seg) continue;
        const toEdge = Math.hypot(seg[1].x - S.x, seg[1].y - S.y);
        const end = Math.min(toEdge, impuls ? v * t : toEdge);
        if (end > 34) rays.push([{ x: S.x + d.x * 20, y: S.y + d.y * 20 }, { x: S.x + d.x * end, y: S.y + d.y * end }]);
      }
    } else {
      for (const y of [110, 248, 386]) {
        const end = Math.min(W - 16, S.x + (impuls ? v * t : W));
        if (end - S.x > 34) rays.push([{ x: S.x + 14, y }, { x: end, y }]);
      }
    }
  }

  return (
    <>
      <rect x={0} y={0} width={W} height={H} fill={F.minus} fillOpacity={0.08} />
      <SvgPart id="powierzchnie" anchor={zrodlo === "punkt" ? [S.x + 92, S.y - 92] : [S.x + 170, 60]}>
        {zrodlo === "punkt" ? (
          <>
            {troughs.map((r, i) => (
              <circle key={`d${i}`} cx={S.x} cy={S.y} r={r} fill="none" stroke={F.cold} strokeWidth={1.1} strokeOpacity={op(r) * 0.3} />
            ))}
            {crests.map((r, i) => (
              <circle key={`g${i}`} cx={S.x} cy={S.y} r={Math.max(0.1, r)} fill="none" stroke={F.cold} strokeWidth={2.8} strokeOpacity={op(r)} />
            ))}
          </>
        ) : (
          <>
            {troughs.map((r, i) => (
              <line key={`d${i}`} x1={S.x + r} y1={0} x2={S.x + r} y2={H} stroke={F.cold} strokeWidth={1.1} strokeOpacity={0.3} />
            ))}
            {crests.map((r, i) => (
              <line key={`g${i}`} x1={S.x + r} y1={0} x2={S.x + r} y2={H} stroke={F.cold} strokeWidth={2.8} strokeOpacity={0.9} />
            ))}
          </>
        )}
      </SvgPart>
      {promienie && (
        <SvgPart id="promienie" anchor={zrodlo === "punkt" ? [S.x + 52, S.y + 128] : [S.x + 120, 386 - 24]}>
          {rays.map(([a, b], i) => (
            <Arrow key={i} a={a} b={b} />
          ))}
        </SvgPart>
      )}
      {kl && (
        <SvgPart id="dlugosc-fali" anchor={zrodlo === "punkt" ? [S.x + 210, S.y + 44] : [S.x + 230, 252]}>
          {zrodlo === "punkt" ? (
            <Klamra a={{ x: S.x + kl[0], y: S.y }} b={{ x: S.x + kl[1], y: S.y }} off={18} />
          ) : (
            <Klamra a={{ x: S.x + kl[0], y: 210 }} b={{ x: S.x + kl[1], y: 210 }} off={18} />
          )}
        </SvgPart>
      )}
      <SvgPart id="zrodlo" anchor={zrodlo === "punkt" ? [S.x - 30, S.y + 30] : [S.x + 26, H - 40]}>
        {zrodlo === "punkt" ? (
          <>
            <circle cx={S.x} cy={S.y} r={14} fill="transparent" />
            <circle cx={S.x} cy={S.y} r={7} fill={F.text} />
          </>
        ) : (
          <rect x={S.x - 6} y={14} width={10} height={H - 28} rx={4} fill={F.text} />
        )}
      </SvgPart>
      <Odczyt
        lines={[
          { t: `f = ${fmt(f, 0)} Hz` },
          { t: `λ = ${fmt(V_WODA / f, 1)} cm`, c: F.cold, b: true },
          { t: `v = λ · f = ${fmt(V_WODA / 100, 2)} m/s`, c: F.muted },
        ]}
      />
    </>
  );
}

/* ───────────────────────── dźwięk: cząsteczki powietrza ───────────────────────── */

function Dzwiek({ W, t }: { W: number; t: number }) {
  const f = clamp(Number(useSceneValue("czestotliwosc", 340)) || 340, 170, 680);
  const promienie = !!useSceneValue("promienie", true);
  const impuls = !!useSceneValue("impuls", false);
  const klamra = !!useSceneValue("klamra", true);
  const zag = !!useSceneValue("zageszczenia", true);

  const lamPx = (340 / f) * PX_M;
  const fv = f / 340;
  const v = lamPx * fv; // = 90 px/s
  const k = (2 * Math.PI) / lamPx;
  const w = 2 * Math.PI * fv;
  const S = { x: W / 2, y: 248 };
  const Rmax = Math.hypot(Math.max(S.x, W - S.x), Math.max(S.y, H - S.y));
  const T = impuls ? t : t + Rmax / v + 1;
  const front = Math.min(v * T, Rmax + 10);

  // siatka cząsteczek (stała dla danej szerokości)
  const grid = useMemo(() => {
    const rnd = seeded(7);
    const pts: { x: number; y: number }[] = [];
    const sp = 17;
    for (let y = 10; y < H - 4; y += sp)
      for (let x = 8; x < W - 4; x += sp) pts.push({ x: x + (rnd() - 0.5) * 4, y: y + (rnd() - 0.5) * 4 });
    return pts;
  }, [W]);

  // przesunięcie wzdłuż promienia
  const A0 = Math.min(8, lamPx * 0.11);
  const disp = (r: number) => {
    if (r < 16) return 0;
    const amp = A0 * clamp(60 / r, 0.55, 1.3);
    if (impuls) {
      const u = (r - v * t) / (lamPx * 0.32);
      return amp * 1.3 * Math.exp(-u * u) * (r < v * t + lamPx ? 1 : 0);
    }
    if (r > front) return 0;
    return amp * Math.sin(k * r - w * T);
  };
  // zagęszczenia: −∂s/∂r największe → kr − ωT = π (mod 2π)
  const comp: number[] = [];
  if (impuls) {
    const r = v * t + lamPx * 0.32 * 0.7;
    if (r > 20) comp.push(r);
  } else {
    const base = (Math.PI + w * T) / k;
    const m0 = Math.floor(base / lamPx);
    for (let m = m0; m >= m0 - 60; m--) {
      const r = base - m * lamPx;
      if (r > front) continue;
      if (r < 18) continue;
      if (r > Rmax) continue;
      comp.push(r);
    }
  }
  comp.sort((a, b) => a - b);
  let kl: [number, number] | null = null;
  if (klamra && !impuls) {
    const from = Math.max(40, Math.min(110, W / 2 - lamPx - 40));
    const r0 = comp.find((r) => r >= from && r < from + lamPx);
    if (r0 !== undefined) kl = [r0, r0 + lamPx];
  }

  const inset: Box = { x0: 12, y0: 12, x1: W - 12, y1: H - 12 };
  const rays: [Pt, Pt][] = [];
  if (promienie)
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 + Math.PI / 8;
      const d = { x: Math.cos(a), y: Math.sin(a) };
      const seg = clip(S, d, inset);
      if (!seg) continue;
      const toEdge = Math.hypot(seg[1].x - S.x, seg[1].y - S.y);
      const end = Math.min(toEdge, impuls ? v * t + 10 : toEdge);
      if (end > 40) rays.push([{ x: S.x + d.x * 24, y: S.y + d.y * 24 }, { x: S.x + d.x * end, y: S.y + d.y * end }]);
    }

  return (
    <>
      <SvgPart id="czasteczki" anchor={[W - 34, 34]}>
        <rect x={0} y={0} width={W} height={H} fill="transparent" />
        {grid.map((p, i) => {
          const dx = p.x - S.x;
          const dy = p.y - S.y;
          const r = Math.hypot(dx, dy);
          if (r < 14) return null;
          const s = disp(r);
          // zagęszczenie = −∂s/∂r: kropki w zagęszczeniach jaśniejsze, w rozrzedzeniach ciemniejsze
          const c = -(disp(r + 1) - disp(r - 1)) / 2 / (A0 * k);
          return <circle key={i} cx={p.x + (dx / r) * s} cy={p.y + (dy / r) * s} r={2.4} fill={c > 0.25 ? F.text : F.muted} fillOpacity={clamp(0.6 + 0.5 * c, 0.3, 1)} />;
        })}
      </SvgPart>
      {zag && (
        <SvgPart id="powierzchnie" anchor={[S.x - 100, S.y - 100]}>
          {comp.map((r, i) => (
            <circle key={i} cx={S.x} cy={S.y} r={r} fill="none" stroke={F.cold} strokeWidth={2.2} strokeDasharray="7 6" strokeOpacity={0.85} />
          ))}
        </SvgPart>
      )}
      {promienie && (
        <SvgPart id="promienie" anchor={[S.x + 52, S.y + 128]}>
          {rays.map(([a, b], i) => (
            <Arrow key={i} a={a} b={b} />
          ))}
        </SvgPart>
      )}
      {kl && (
        <SvgPart id="dlugosc-fali" anchor={[S.x + 210, S.y + 44]}>
          <Klamra a={{ x: S.x + kl[0], y: S.y }} b={{ x: S.x + kl[1], y: S.y }} off={18} />
        </SvgPart>
      )}
      <SvgPart id="zrodlo" anchor={[S.x - 34, S.y + 32]}>
        <circle cx={S.x} cy={S.y} r={13} fill={F.ink} stroke={F.text} strokeWidth={2.4} />
        <circle cx={S.x} cy={S.y} r={5} fill={F.text} />
      </SvgPart>
      <Odczyt
        lines={[
          { t: `f = ${fmt(f, 0)} Hz` },
          { t: `λ = ${fmt(340 / f, 2)} m`, c: F.cold, b: true },
          { t: "v = λ · f = 340 m/s", c: F.muted },
        ]}
      />
    </>
  );
}

/* ───────────────────────── płycizna: załamanie fali na wodzie ───────────────────────── */

function Plycizna({ W, t }: { W: number; t: number }) {
  const f = clamp(Number(useSceneValue("czestotliwosc", 10)) || 10, 6, 16);
  const alfa = clamp(Number(useSceneValue("kat", 35)) || 0, 0, 60);
  const promienie = !!useSceneValue("promienie", true);
  const klamra = !!useSceneValue("klamra", true);

  const xb = Math.round(W * 0.5);
  const l1 = (V_WODA / f) * PX_CM;
  const l2 = (V_PLYTKO / f) * PX_CM;
  const fv = f / 10;
  const a = rad(alfa);
  const sb = (Math.sin(a) * V_PLYTKO) / V_WODA;
  const b = Math.asin(sb);
  const n1 = { x: Math.cos(a), y: Math.sin(a) };
  const n2 = { x: Math.cos(b), y: Math.sin(b) };
  const O = { x: xb, y: 250 };
  const ph = fv * t;

  const lines = (n: Pt, lam: number, box: Box) => {
    const corners = [
      { x: box.x0, y: box.y0 },
      { x: box.x1, y: box.y0 },
      { x: box.x0, y: box.y1 },
      { x: box.x1, y: box.y1 },
    ].map((c) => (n.x * (c.x - O.x) + n.y * (c.y - O.y)) / lam - ph);
    const m0 = Math.floor(Math.min(...corners)) - 1;
    const m1 = Math.ceil(Math.max(...corners)) + 1;
    const out: { seg: [Pt, Pt]; crest: boolean }[] = [];
    for (let m = m0; m <= m1; m++)
      for (const half of [0, 0.5]) {
        const c = lam * (m + half + ph);
        const P = { x: O.x + n.x * c, y: O.y + n.y * c };
        const seg = clip(P, { x: -n.y, y: n.x }, box);
        if (seg) out.push({ seg, crest: half === 0 });
      }
    return out;
  };
  const box1: Box = { x0: 0, y0: 0, x1: xb, y1: H };
  const box2: Box = { x0: xb, y0: 0, x1: W, y1: H };
  const L1 = lines(n1, l1, box1);
  const L2 = lines(n2, l2, box2);

  // promienie: trzy równoległe, trafiające w granicę na różnych wysokościach
  const rays: { a: Pt; h: Pt; b: Pt }[] = [];
  if (promienie)
    for (const yh of [150, 270, 380]) {
      const hit = { x: xb, y: yh };
      const back = clip(hit, { x: -n1.x, y: -n1.y }, { x0: 10, y0: 100, x1: xb, y1: H - 10 });
      const fwd = clip(hit, n2, { x0: xb, y0: 10, x1: W - 12, y1: H - 12 });
      if (!back || !fwd) continue;
      const start = back[0].x < back[1].x ? back[0] : back[1];
      const end = fwd[0].x > fwd[1].x ? fwd[0] : fwd[1];
      rays.push({ a: start, h: hit, b: end });
    }
  const mid = rays[1] ?? rays[0];

  // klamry: λ₁ i λ₂ wzdłuż promienia środkowego
  let k1: [Pt, Pt] | null = null;
  let k2: [Pt, Pt] | null = null;
  if (klamra && mid) {
    // grzbiet na promieniu: n·(r − O) = lam (m + ph); punkt promienia r = hit + n·s
    const s1 = (lam: number, n: Pt, from: number) => {
      const c0 = n.x * (mid.h.x - O.x) + n.y * (mid.h.y - O.y);
      const m = Math.ceil((c0 + from) / lam - ph);
      return lam * (m + ph) - c0;
    };
    const sA = s1(l1, n1, -l1 * 3.2);
    if (sA + l1 < -6) k1 = [
      { x: mid.h.x + n1.x * sA, y: mid.h.y + n1.y * sA },
      { x: mid.h.x + n1.x * (sA + l1), y: mid.h.y + n1.y * (sA + l1) },
    ];
    const sB = s1(l2, n2, l2 * 1.2);
    k2 = [
      { x: mid.h.x + n2.x * sB, y: mid.h.y + n2.y * sB },
      { x: mid.h.x + n2.x * (sB + l2), y: mid.h.y + n2.y * (sB + l2) },
    ];
  }

  return (
    <>
      <SvgPart id="glebia" anchor={[xb - 36, H - 30]}>
        <rect x={0} y={0} width={xb} height={H} fill={F.minus} fillOpacity={0.14} />
      </SvgPart>
      <SvgPart id="plycizna" anchor={[W - 36, 84]}>
        <rect x={xb} y={0} width={W - xb} height={H} fill="#c9a86a" fillOpacity={0.1} />
      </SvgPart>
      <g style={{ pointerEvents: "none" }}>
        <rect x={W - 206} y={8} width={198} height={58} rx={10} fill="rgba(13,12,24,0.82)" stroke={F.line} />
        <text x={W - 14} y={30} textAnchor="end" fontFamily={FONT} fontSize={15} fontWeight={700} fill="#d9bf8a">
          płycizna
        </text>
        <text x={W - 14} y={52} textAnchor="end" fontFamily={FONT} fontSize={14} fill={F.muted} style={{ fontVariantNumeric: "tabular-nums" }}>
          v = {fmt(V_PLYTKO / 100, 2)} m/s, λ = {fmt(V_PLYTKO / f, 1)} cm
        </text>
      </g>
      <g style={{ pointerEvents: "none" }}>
        {[...L1, ...L2].map(({ seg: [p, q], crest }, i) => (
          <line key={i} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={F.cold} strokeWidth={crest ? 2.6 : 1.1} strokeOpacity={crest ? 0.9 : 0.3} />
        ))}
      </g>
      <SvgPart id="granica" anchor={[xb + 22, 96]}>
        <line x1={xb} y1={0} x2={xb} y2={H} stroke="#d9bf8a" strokeWidth={2} strokeDasharray="10 6" />
        <line x1={xb} y1={0} x2={xb} y2={H} stroke="transparent" strokeWidth={16} />
      </SvgPart>
      {promienie && (
        <SvgPart id="promienie" anchor={[xb - 90, 236]}>
          {rays.map((r, i) => (
            <g key={i}>
              <line x1={r.a.x} y1={r.a.y} x2={r.h.x} y2={r.h.y} stroke={F.accent} strokeWidth={2.6} strokeLinecap="round" />
              <Arrow a={r.h} b={r.b} />
            </g>
          ))}
          {mid && (
            <line x1={mid.h.x - 70} y1={mid.h.y} x2={mid.h.x + 70} y2={mid.h.y} stroke={F.muted} strokeWidth={1.4} strokeDasharray="4 5" />
          )}
        </SvgPart>
      )}
      {(k1 || k2) && (
        <SvgPart id="dlugosc-fali" anchor={[xb + 70, 330]}>
          {k1 && <Klamra a={k1[0]} b={k1[1]} off={-18} label="λ₁" />}
          {k2 && <Klamra a={k2[0]} b={k2[1]} off={18} label="λ₂" />}
        </SvgPart>
      )}
      <Odczyt
        lines={[
          { t: `f = ${fmt(f, 0)} Hz (wszędzie)` },
          { t: `głęboko: λ = ${fmt(V_WODA / f, 1)} cm`, c: F.cold, b: true },
          { t: `α = ${Math.round(alfa)}°, β ≈ ${Math.round((b * 180) / Math.PI)}°`, c: F.accent },
        ]}
      />
    </>
  );
}

export default function PowierzchnieFalowe() {
  const scene = useScene();
  const tryb = String(useSceneValue("tryb", "woda"));
  const impuls = !!useSceneValue("impuls", false);
  const zrodlo = String(useSceneValue("zrodlo", "punkt"));
  const motion = scene.motion > 0;
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 380, 860);

  const run = useRun(`${tryb}|${zrodlo}|${impuls}|${scene.step}`, impuls ? 9 : DUR, motion);
  const dur = impuls ? 9 : DUR;
  // w spoczynku (ograniczenie ruchu) – zatrzymany kadr z dobrze widocznym czołem fali
  const t = motion ? run.t : impuls ? 1.2 : 0;
  const btn = runLabel(run, dur, impuls ? "jeszcze raz" : "start");

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Powierzchnie falowe i promienie fali">
      {tryb === "dzwiek" ? <Dzwiek W={W} t={t} /> : tryb === "plycizna" ? <Plycizna W={W} t={t} /> : <Woda W={W} t={t} />}
      {motion && <Btn x={W - 16 - 124} y={H - 56} w={124} label={btn.label} icon={btn.icon} on={run.toggle} />}
    </SvgStage>
  );
}
