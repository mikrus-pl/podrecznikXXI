/**
 * Płot kontra trawnik: obwód (brzeg) i pole (wnętrze) – SVG, kl. IV.
 *
 * Płot (obwód) jest zawsze błękitny, trawnik (pole) – limonkowy. Tryby (`tryb`):
 *   "staly-obwod" – ten sam płot 16 m (16 słupków co metr), ogródek od 7 × 1 do 4 × 4: pole rośnie 7 → 16 m²,
 *                   obok słupki pól dla obejrzanych już kształtów (`a` = długość, druga strona = obwód : 2 − a),
 *   "stale-pole"  – te same 12 płytek po 1 m² przekładane w 12 × 1, 6 × 2, 4 × 3: płot się zmienia (`wymiary`),
 *   "naroznik"    – kwadrat 5 × 5 z wycinanym rogiem 2 × 2: pole maleje, a dwa odcięte kawałki brzegu
 *                   przesuwają się do wnęki – obwód ten sam (`wytnij`),
 *   "obwod"       – sam obwód: obchodzimy figurę dookoła, boki dodają się po kolei (`figura`, `obejdz`, `sposob`, `sklej`).
 *
 * Elementy (id → YAML `parts`): plot, trawnik, slupek, wykres, wyciety-rog, przeniesione, spacer, suma, schowane.
 * Stan: tryb; obw (16), a (staly-obwod); widziane (obejrzane kształty – scena zapisuje sama); wymiary ("12x1" | "6x2" | "4x3"…) (stale-pole);
 *   bok (5), rog (2), wytnij (naroznik); figura ("czworokat" | "prostokat" | "kwadrat" | "kafelki"), obejdz,
 *   sposob ("kolejno" | "parami" | "polowa"), sklej (obwod); jedn (jednostka długości, np. "m", "cm").
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { OBWOD, POLE, STYL, TLO, UBYTEK, useLinear, useWidziane } from "./plot-i-trawnik-wspolne";

const H = 440;
type V = [number, number];

const T = (props: { x: number; y: number; children: ReactNode; fs?: number; fill?: string; w?: number; a?: "start" | "middle" | "end" }) => (
  <text x={props.x} y={props.y} fontSize={props.fs ?? 18} fontWeight={props.w ?? 500} fill={props.fill ?? P.text} textAnchor={props.a ?? "start"} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }} pointerEvents="none">
    {props.children}
  </text>
);

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const ease = (x: number) => {
  const t = clamp01(x);
  return t * t * (3 - 2 * t);
};

/** Trawnik w × h (jednostki) z kratkami co 1 – lewy dolny róg w (X, Y). */
function Trawnik({ X, Y, w, h, c }: { X: number; Y: number; w: number; h: number; c: number }) {
  const l: ReactNode[] = [];
  for (let i = 1; i < w - 1e-6; i++) l.push(<line key={`v${i}`} x1={X + i * c} x2={X + i * c} y1={Y} y2={Y - h * c} />);
  for (let j = 1; j < h - 1e-6; j++) l.push(<line key={`h${j}`} x1={X} x2={X + w * c} y1={Y - j * c} y2={Y - j * c} />);
  return (
    <g pointerEvents="none">
      <rect x={X} y={Y - h * c} width={w * c} height={h * c} fill={POLE} fillOpacity={0.42} />
      <g stroke={TLO} strokeOpacity={0.55} strokeWidth={1.5}>
        {l}
      </g>
    </g>
  );
}

/** Płot wokół prostokąta w × h: linia i słupki co 1 jednostkę obwodu. */
function Plot({ X, Y, w, h, c, slupki = true }: { X: number; Y: number; w: number; h: number; c: number; slupki?: boolean }) {
  const per = 2 * (w + h);
  const n = Math.round(per * 1000) / 1000;
  const posts: V[] = [];
  if (slupki)
    for (let s = 0; s < n - 1e-6; s++) {
      let p: V;
      if (s <= w) p = [s, 0];
      else if (s <= w + h) p = [w, s - w];
      else if (s <= 2 * w + h) p = [w - (s - w - h), h];
      else p = [0, h - (s - 2 * w - h)];
      posts.push(p);
    }
  const r = Math.max(3.5, Math.min(6, c * 0.13));
  return (
    <g pointerEvents="none">
      <rect x={X} y={Y - h * c} width={w * c} height={h * c} fill="none" stroke={OBWOD} strokeWidth={4.5} strokeLinejoin="round" />
      {posts.map(([u, v], i) => (
        <rect key={i} x={X + u * c - r} y={Y - v * c - r} width={2 * r} height={2 * r} rx={1.5} fill={OBWOD} stroke={TLO} strokeWidth={1.5} />
      ))}
    </g>
  );
}

export default function PlotITrawnik() {
  const tryb = String(useSceneValue("tryb", "staly-obwod"));
  if (tryb === "stale-pole") return <StalePole />;
  if (tryb === "naroznik") return <Naroznik />;
  if (tryb === "obwod") return <Obwod />;
  return <StalyObwod />;
}

function useLayout() {
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 420, 900, 540);
  return { svgRef, W, narrow: W < 640 };
}

/* ───────────────────── ten sam płot, różne trawniki ───────────────────── */

function StalyObwod() {
  const scene = useScene();
  const { svgRef, W, narrow } = useLayout();
  const obw = Math.max(4, Number(useSceneValue("obw", 16)) || 16);
  const half = obw / 2;
  const maxA = half - 1;
  const a = Math.min(maxA, Math.max(1, Math.round(Number(useSceneValue("a", 7)) || 7)));
  const b = half - a;
  const jedn = String(useSceneValue("jedn", "m"));
  const [aT] = useTween([a], 6, scene.motion > 0);
  const bT = half - aT!;
  const seen = useWidziane("widziane", String(a)).map(Number);

  const c = narrow ? Math.min(40, (W - 200) / maxA, (H - 172) / maxA) : Math.min(46, (H - 90) / maxA, (W - 380) / maxA);
  const ox = narrow ? 44 : 64;
  const oy = narrow ? 22 + maxA * c : H - 48;
  const pole = a * b;

  // słupki pól (obejrzane kształty)
  const bx0 = narrow ? ox + maxA * c + 26 : ox + maxA * c + 64;
  const bx1 = W - 18;
  const byTop = narrow ? 44 : 250;
  const byBot = narrow ? oy : H - 70;
  const bw = (bx1 - bx0) / maxA;
  const maxP = Math.floor(half / 2) * Math.ceil(half / 2);

  const tx = narrow ? 24 : bx0;
  const ty = narrow ? oy + 46 : 70;
  const dy = narrow ? 30 : 36;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Ogródek ${a} na ${b} ${jedn}: płot ${obw} ${jedn}, trawnik ${pole} ${jedn}²`}>
      <style>{STYL}</style>
      <rect x={ox} y={oy - maxA * c} width={maxA * c} height={maxA * c} fill="none" stroke={P.text} strokeOpacity={0.08} strokeDasharray="4 6" pointerEvents="none" />
      <SvgPart id="trawnik" anchor={[ox + (aT! * c) / 2, oy - (bT * c) / 2]}>
        <Trawnik X={ox} Y={oy} w={aT!} h={bT} c={c} />
      </SvgPart>
      <SvgPart id="plot" anchor={[ox + aT! * c, oy - bT * c]}>
        <Plot X={ox} Y={oy} w={aT!} h={bT} c={c} />
      </SvgPart>
      <SvgPart id="slupek" anchor={[ox - 16, oy + 16]}>
        <rect x={ox - 9} y={oy - 9} width={18} height={18} fill="transparent" />
      </SvgPart>
      <T x={ox + (aT! * c) / 2} y={oy + 28} fs={18} w={700} a="middle">
        {a} {jedn}
      </T>
      <T x={ox - 12} y={oy - (bT * c) / 2 + 6} fs={18} w={700} a="end">
        {b}
      </T>

      <SvgPart id="suma" anchor={[tx + (narrow ? 300 : 260), ty - 10]}>
        <T x={tx} y={ty} fs={narrow ? 18 : 19} fill={OBWOD} w={700}>
          płot: {a} + {b} + {a} + {b} = {obw} {jedn}
        </T>
        <T x={tx} y={ty + dy} fs={narrow ? 18 : 19} fill={POLE} w={700}>
          trawnik: {a} · {b} = {pole} {jedn}²
        </T>
        {!narrow && (
          <T x={tx} y={ty + 2 * dy} fs={16} fill={P.muted}>
            połowa płotu: {a} + {b} = {half} {jedn}
          </T>
        )}
      </SvgPart>

      <SvgPart id="wykres" anchor={[bx1 - 6, byTop - 6]}>
        <rect x={bx0} y={byTop - 26} width={bx1 - bx0} height={byBot - byTop + 26} fill="transparent" />
        <T x={bx0} y={byTop - 10} fs={15} fill={P.muted}>
          pole trawnika
        </T>
        <line x1={bx0} x2={bx1} y1={byBot} y2={byBot} stroke={P.faint} strokeWidth={1.5} />
        {Array.from({ length: maxA }, (_, i) => {
          const k = maxA - i; // od długiego korytarza (7 × 1) do kwadratu i z powrotem
          const v = k * (half - k);
          const hgt = ((byBot - byTop - 24) * v) / maxP;
          const on = k === a;
          const vis = seen.includes(k);
          const x = bx0 + i * bw + bw * 0.15;
          return (
            <g key={k} className="pt-fade" style={{ opacity: vis ? 1 : 0 }}>
              <rect x={x} y={byBot - hgt} width={bw * 0.7} height={hgt} rx={3} fill={POLE} fillOpacity={on ? 0.9 : 0.32} />
              <T x={x + bw * 0.35} y={byBot - hgt - 6} fs={narrow ? 13 : 15} w={on ? 700 : 500} fill={on ? POLE : P.muted} a="middle">
                {v}
              </T>
              {!narrow && (
                <T x={x + bw * 0.35} y={byBot + 18} fs={13} fill={P.dim} a="middle">
                  {k}×{half - k}
                </T>
              )}
            </g>
          );
        })}
      </SvgPart>

      <T x={W / 2} y={H - 14} fs={narrow ? 15 : 17} fill={P.muted} a="middle">
        {a === b ? "kwadrat – największy trawnik za ten sam płot" : `ten sam płot ${obw} ${jedn}, inny trawnik`}
      </T>
    </SvgStage>
  );
}

/* ───────────────────── ten sam trawnik, różne płoty ───────────────────── */

function StalePole() {
  const scene = useScene();
  const { svgRef, W, narrow } = useLayout();
  const wym = String(useSceneValue("wymiary", "12x1"));
  const jedn = String(useSceneValue("jedn", "m"));
  const [A, B] = (wym.split(/x|×/).map(Number) as [number, number]).map((v) => Math.max(1, Math.round(v || 1))) as [number, number];
  const pole = A * B;
  const obw = 2 * (A + B);
  const [AT, BT] = useTween([A, B], 5, scene.motion > 0);
  const seen = useWidziane("widziane", `${A}x${B}`);

  const c = Math.min(46, (W - 70) / Math.max(pole, 1), narrow ? 40 : 56);
  const oy = narrow ? 60 + 4 * c : 90 + 4 * c;
  const X = (W - AT! * c) / 2;
  const x0 = (W - A * c) / 2;
  const tiles = Array.from({ length: pole }, (_, i) => i);
  const ty = oy + (narrow ? 52 : 62);
  const dy = narrow ? 30 : 34;
  const zestaw = seen.map((k) => {
    const [p, q] = k.split("x").map(Number) as [number, number];
    return { k, p, q, o: 2 * (p + q) };
  });

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Trawnik ${A} na ${B}: pole ${pole} ${jedn}², płot ${obw} ${jedn}`}>
      <style>{STYL}</style>
      <SvgPart id="trawnik" anchor={[x0 + A * c, oy - B * c - 10]}>
        {tiles.map((i) => {
          const col = i % A;
          const row = Math.floor(i / A);
          const g = Math.max(1.5, c * 0.05);
          return (
            <rect
              key={i}
              className="pt-mv"
              x={g}
              y={-c + g}
              width={c - 2 * g}
              height={c - 2 * g}
              rx={3}
              fill={POLE}
              fillOpacity={0.62}
              style={{ transform: `translate(${x0 + col * c}px, ${oy - row * c}px)`, transitionDelay: `${(i % 12) * 30}ms` }}
            />
          );
        })}
      </SvgPart>
      <SvgPart id="plot" anchor={[X - 14, oy - BT! * c - 14]}>
        <Plot X={X} Y={oy} w={AT!} h={BT!} c={c} />
      </SvgPart>
      <T x={X + (AT! * c) / 2} y={oy + 28} fs={17} w={700} a="middle">
        {A} {jedn}
      </T>
      <T x={X - 12} y={oy - (BT! * c) / 2 + 6} fs={17} w={700} a="end">
        {B}
      </T>

      <SvgPart id="suma" anchor={[W / 2 + 190, ty - 10]}>
        <T x={W / 2} y={ty} fs={narrow ? 18 : 19} w={700} fill={POLE} a="middle">
          trawnik: {pole} płytek = {pole} {jedn}²
        </T>
        <T x={W / 2} y={ty + dy} fs={narrow ? 18 : 19} w={700} fill={OBWOD} a="middle">
          płot: 2 · {A} + 2 · {B} = {obw} {jedn}
        </T>
      </SvgPart>
      <SvgPart id="wykres" anchor={[W / 2 + 170, ty + 2 * dy + 24]}>
        <T x={W / 2} y={ty + 2 * dy + 18} fs={narrow ? 15 : 16} fill={P.muted} a="middle">
          {zestaw.map((z, i) => (
            <tspan key={z.k} fill={z.p === A && z.q === B ? OBWOD : P.muted} fontWeight={z.p === A && z.q === B ? 700 : 500}>
              {i > 0 ? " · " : ""}
              {z.p}×{z.q} → {z.o} {jedn}
            </tspan>
          ))}
        </T>
      </SvgPart>
      <T x={W / 2} y={H - 14} fs={narrow ? 15 : 17} fill={P.muted} a="middle">
        to samo pole {pole} {jedn}² – inny płot
      </T>
    </SvgStage>
  );
}

/* ───────────────────── wycięty narożnik ───────────────────── */

function Naroznik() {
  const scene = useScene();
  const { svgRef, W, narrow } = useLayout();
  const n = Math.max(3, Math.round(Number(useSceneValue("bok", 5)) || 5));
  const r = Math.min(n - 1, Math.max(1, Math.round(Number(useSceneValue("rog", 2)) || 2)));
  const wytnij = !!useSceneValue("wytnij", false);
  const jedn = String(useSceneValue("jedn", "cm"));
  const t = useLinear(wytnij ? 1 : 0, 0.65, scene.motion > 0);
  const p1 = ease(t / 0.4);
  const p2 = ease((t - 0.4) / 0.6);
  const cut = t > 0.001;
  const done = t > 0.999;

  const c = narrow ? Math.min(48, (W - 100) / n, (H - 200) / n) : Math.min(60, (H - 120) / n);
  const ox = narrow ? (W - n * c) / 2 : 70;
  const oy = narrow ? 34 + n * c : (H + n * c) / 2 + 4;
  const X = (u: number) => ox + u * c;
  const Y = (v: number) => oy - v * c;
  const q = n - r; // gdzie zaczyna się wycięcie

  // grid po trawniku
  const grid: ReactNode[] = [];
  for (let i = 1; i < n; i++) {
    grid.push(<line key={`v${i}`} x1={X(i)} x2={X(i)} y1={Y(0)} y2={Y(i >= q ? q : n)} />);
    grid.push(<line key={`h${i}`} x1={X(0)} x2={X(i >= q ? q : n)} y1={Y(i)} y2={Y(i)} />);
  }
  const L = `${X(0)},${Y(0)} ${X(n)},${Y(0)} ${X(n)},${Y(q)} ${X(q)},${Y(q)} ${X(q)},${Y(n)} ${X(0)},${Y(n)}`;
  const yTop = n - r * p2; // przesuwany kawałek górnego brzegu
  const xRight = n - r * p2; // przesuwany kawałek prawego brzegu
  const lab = (x: number, y: number, s: string | number, hi = false) => (
    <T x={x} y={y} fs={18} w={700} fill={hi ? OBWOD : P.text} a="middle">
      {s}
    </T>
  );
  const pole = done ? n * n - r * r : n * n;
  const tx = narrow ? 22 : X(n) + 70;
  const ty = narrow ? oy + 46 : Y(n) + 30;
  const dy = narrow ? 30 : 38;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Kwadrat ${n} na ${n} ${jedn}${done ? ` z wyciętym rogiem ${r} na ${r}` : ""}: pole ${pole} ${jedn}², obwód ${4 * n} ${jedn}`}>
      <style>{STYL}</style>
      <SvgPart id="trawnik" anchor={[X(n * 0.3), Y(n * 0.3)]}>
        <polygon points={L} fill={POLE} fillOpacity={0.42} />
        <g stroke={TLO} strokeOpacity={0.55} strokeWidth={1.5}>
          {grid}
        </g>
      </SvgPart>
      <SvgPart id="wyciety-rog" anchor={[X(n) + 14, Y(n) - 14]}>
        <g style={{ opacity: 1 - p1 * 0.8, transform: `translate(${p1 * c * 0.35}px, ${-p1 * c * 0.35}px)` }}>
          <rect x={X(q)} y={Y(n)} width={r * c} height={r * c} fill={cut ? UBYTEK : POLE} fillOpacity={cut ? 0.35 : 0.42} />
          {!cut && <line x1={X(q)} x2={X(n)} y1={Y(q + 1)} y2={Y(q + 1)} stroke={TLO} strokeOpacity={0.55} strokeWidth={1.5} />}
          {!cut && <line x1={X(q + 1)} x2={X(q + 1)} y1={Y(q)} y2={Y(n)} stroke={TLO} strokeOpacity={0.55} strokeWidth={1.5} />}
        </g>
        {cut && <rect x={X(q)} y={Y(n)} width={r * c} height={r * c} fill="none" stroke={P.faint} strokeWidth={1.5} strokeDasharray="5 6" />}
      </SvgPart>

      {/* brzeg: stałe kawałki */}
      <SvgPart id="plot" anchor={[X(0) - 16, Y(n) - 4]}>
        <path d={`M${X(q)},${Y(n)} L${X(0)},${Y(n)} L${X(0)},${Y(0)} L${X(n)},${Y(0)} L${X(n)},${Y(q)}`} fill="none" stroke={OBWOD} strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round" />
      </SvgPart>
      {/* brzeg: kawałki, które się przenoszą */}
      <SvgPart id="przeniesione" anchor={[X(n) + 18, Y(q + r / 2)]}>
        {cut && (
          <g stroke={P.text} strokeOpacity={0.3} strokeWidth={2} strokeDasharray="3 6">
            <line x1={X(q)} x2={X(n)} y1={Y(n)} y2={Y(n)} />
            <line x1={X(n)} x2={X(n)} y1={Y(q)} y2={Y(n)} />
          </g>
        )}
        <line x1={X(q)} x2={X(n)} y1={Y(yTop)} y2={Y(yTop)} stroke={OBWOD} strokeWidth={cut && !done ? 7 : 4.5} strokeLinecap="round" />
        <line x1={X(xRight)} x2={X(xRight)} y1={Y(q)} y2={Y(n)} stroke={OBWOD} strokeWidth={cut && !done ? 7 : 4.5} strokeLinecap="round" />
      </SvgPart>

      {/* długości boków */}
      {lab(X(n / 2), Y(0) + 28, n)}
      {lab(X(0) - 18, Y(n / 2) + 6, n)}
      {!done ? (
        <>
          {lab(X(n / 2), Y(n) - 14, n)}
          {lab(X(n) + 20, Y(n / 2) + 6, n)}
        </>
      ) : (
        <>
          {lab(X(q / 2), Y(n) - 14, q)}
          {lab(X(n) + 20, Y(q / 2) + 6, q)}
          {lab(X(q + r / 2), Y(q) - 12, r, true)}
          {lab(X(q) - 16, Y(q + r / 2) + 6, r, true)}
        </>
      )}

      <SvgPart id="suma" anchor={[tx + (narrow ? 330 : 250), ty - 8]}>
        <T x={tx} y={ty} fs={narrow ? 17 : 19} w={700} fill={POLE}>
          pole: {done ? `${n * n} − ${r * r} = ${pole}` : `${n} · ${n} = ${n * n}`} {jedn}²
        </T>
        <T x={tx} y={ty + dy} fs={narrow ? 17 : 19} w={700} fill={OBWOD}>
          obwód: {done ? `${n} + ${n} + ${q} + ${r} + ${r} + ${q}` : `${n} + ${n} + ${n} + ${n}`} = {4 * n} {jedn}
        </T>
        {done && (
          <T x={tx} y={ty + 2 * dy} fs={narrow ? 15 : 17} fill={P.muted}>
            pole zmalało, obwód ten sam
          </T>
        )}
      </SvgPart>
      <T x={W / 2} y={H - 14} fs={narrow ? 15 : 17} fill={P.muted} a="middle">
        {!cut ? `kwadrat ${n} × ${n} ${jedn}` : done ? "odcięte kawałki brzegu wróciły w środku wnęki" : "kawałki brzegu przesuwają się do wnęki…"}
      </T>
    </SvgStage>
  );
}

/* ───────────────────── sam obwód: obchodzimy figurę ───────────────────── */

interface Bok {
  a: V;
  b: V;
  v: number;
}

const FIGURY: Record<string, { boki: Bok[]; jedn: string; box: [number, number] }> = (() => {
  const poly = (pts: V[], vals: number[]): Bok[] => pts.map((p, i) => ({ a: p, b: pts[(i + 1) % pts.length]!, v: vals[i]! }));
  const rect = (w: number, h: number): Bok[] => poly([[0, 0], [w, 0], [w, h], [0, h]], [w, h, w, h]);
  return {
    // czworokąt o bokach 5, 4, 6, 3 (prawdziwe długości): A(0,3) → B → C(6,0) → D(0,0)
    czworokat: { boki: poly([[0, 3], [4.927, 3.854], [6, 0], [0, 0]], [5, 4, 6, 3]), jedn: "m", box: [6, 3.854] },
    prostokat: { boki: rect(18, 10), jedn: "m", box: [18, 10] },
    kwadrat: { boki: rect(25, 25), jedn: "cm", box: [25, 25] },
    kafelki: { boki: rect(8, 4), jedn: "cm", box: [9.5, 4] },
  };
})();

/** boki jednego kafelka 4 × 4 zaczynającego się w x0 */
const KAFEL = (x0: number): Bok[] => {
  const pts: V[] = [[x0, 0], [x0 + 4, 0], [x0 + 4, 4], [x0, 4]];
  return pts.map((a, i) => ({ a, b: pts[(i + 1) % 4]!, v: 4 }));
};

function Obwod() {
  const scene = useScene();
  const { svgRef, W, narrow } = useLayout();
  const figura = String(useSceneValue("figura", "czworokat"));
  const F = FIGURY[figura] ?? FIGURY.czworokat!;
  const jedn = String(useSceneValue("jedn", F.jedn));
  const sposob = String(useSceneValue("sposob", "kolejno"));
  const sklej = !!useSceneValue("sklej", false);
  const obejdz = !!useSceneValue("obejdz", false);
  const kafelki = figura === "kafelki";
  const walkOk = !kafelki || sklej;
  const p = useLinear(obejdz && walkOk ? 1 : 0, obejdz ? 0.22 : 4, scene.motion > 0, `${figura}-${sklej}`);
  const [sx] = useTween([kafelki && !sklej ? 1.5 : 0], 5, scene.motion > 0);

  const boki = F.boki;
  const total = boki.reduce((s, k) => s + k.v, 0);

  // dopasowanie do płótna
  const panelW = narrow ? 0 : 320;
  const areaW = W - panelW - 90;
  const areaH = narrow ? H - 210 : H - 130;
  const k = Math.min(areaW / F.box[0], areaH / F.box[1]);
  const ox = narrow ? (W - F.box[0] * k) / 2 : 50 + (areaW - F.box[0] * k) / 2;
  const oy = narrow ? 40 + F.box[1] * k : (H + F.box[1] * k) / 2 - 10;
  const X = (u: number) => ox + u * k;
  const Y = (v: number) => oy - v * k;
  const cx = boki.reduce((s, b) => s + b.a[0], 0) / boki.length;
  const cy = boki.reduce((s, b) => s + b.a[1], 0) / boki.length;

  // ile boków przeszliśmy
  const dist = p * total;
  let acc = 0;
  let walker: V = boki[0]!.a;
  const stan = boki.map((b) => {
    const start = acc;
    acc += b.v;
    const f = clamp01((dist - start) / b.v);
    if (dist >= start && dist <= acc + 1e-9) walker = [b.a[0] + (b.b[0] - b.a[0]) * f, b.a[1] + (b.b[1] - b.a[1]) * f];
    return f;
  });
  const doneN = stan.filter((f) => f >= 1 - 1e-6).length;
  const walking = p > 0.0005 && walkOk;

  // jak wyróżnić boki (sposób liczenia prostokąta)
  const grupa = (i: number) => {
    if (figura !== "prostokat" || sposob === "kolejno") return "zwykly";
    if (sposob === "parami") return i % 2 === 0 ? "dlugi" : "krotki";
    return i < 2 ? "polowa" : "reszta";
  };

  // napis z sumą
  const vals = boki.map((b) => b.v);
  let suma: string;
  let pod = "";
  if (kafelki && !sklej) {
    suma = `16 + 16 = 32 ${jedn}`;
    pod = "każdy kafelek osobno: 4 + 4 + 4 + 4 = 16";
  } else if (figura === "prostokat" && sposob === "parami") {
    suma = `2 · ${vals[0]} + 2 · ${vals[1]} = ${2 * vals[0]!} + ${2 * vals[1]!} = ${total} ${jedn}`;
    pod = "dwa dłuższe i dwa krótsze boki";
  } else if (figura === "prostokat" && sposob === "polowa") {
    suma = `2 · (${vals[0]} + ${vals[1]}) = 2 · ${vals[0]! + vals[1]!} = ${total} ${jedn}`;
    pod = `pół drogi: ${vals[0]} + ${vals[1]} = ${vals[0]! + vals[1]!} ${jedn}`;
  } else if (figura === "kwadrat" && !walking) {
    suma = `4 · ${vals[0]} = ${total} ${jedn}`;
    pod = "cztery jednakowe boki";
  } else if (walking) {
    const terms = vals.slice(0, doneN);
    suma = terms.length ? terms.join(" + ") + (doneN === boki.length ? ` = ${total} ${jedn}` : " + …") : "…";
    pod = doneN === boki.length ? "obeszliśmy figurę dookoła" : "idziemy wzdłuż brzegu";
    if (kafelki && doneN === boki.length) pod = "o dwa schowane boki (2 · 4 = 8) mniej niż 32";
  } else {
    suma = `${vals.join(" + ")} = ${total} ${jedn}`;
    pod = kafelki ? "schowane boki nie należą do obwodu" : "obwód = suma długości wszystkich boków";
  }

  const fsL = narrow ? 17 : 18;
  const tx = narrow ? W / 2 : W - panelW + 10;
  const ta = narrow ? "middle" : "start";
  const ty = narrow ? oy + 64 : H / 2 - 30;

  const sideEl = (b: Bok, i: number, dx = 0, solo = false, cen: V = [cx, cy]) => {
    const f = solo ? 1 : stan[i]!;
    const g = solo ? "zwykly" : grupa(i);
    const lit = solo || (walking ? f > 0 : true);
    const dash = g === "krotki" || g === "reszta" ? "10 8" : undefined;
    const op = g === "reszta" ? 0.45 : lit ? 1 : 0.35;
    const x1 = X(b.a[0] + dx);
    const y1 = Y(b.a[1]);
    const x2 = X(b.b[0] + dx);
    const y2 = Y(b.b[1]);
    const xm = walking && !solo ? x1 + (x2 - x1) * f : x2;
    const ym = walking && !solo ? y1 + (y2 - y1) * f : y2;
    // podpis na zewnątrz figury
    const mx = (b.a[0] + b.b[0]) / 2;
    const my = (b.a[1] + b.b[1]) / 2;
    let nx = -(b.b[1] - b.a[1]);
    let ny = b.b[0] - b.a[0];
    const len = Math.hypot(nx, ny) || 1;
    nx /= len;
    ny /= len;
    if (nx * (mx - cen[0]) + ny * (my - cen[1]) < 0) {
      nx = -nx;
      ny = -ny;
    }
    const lx = X(mx + dx) + nx * 24;
    const ly = Y(my) - ny * 24 + 6;
    return (
      <g key={`${i}-${dx}-${solo}`}>
        {walking && !solo && <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={OBWOD} strokeOpacity={0.28} strokeWidth={4} strokeLinecap="round" />}
        <line x1={x1} y1={y1} x2={xm} y2={ym} stroke={OBWOD} strokeOpacity={op} strokeWidth={walking && f > 0 && f < 1 ? 7 : 5} strokeDasharray={dash} strokeLinecap="round" />
        <T x={lx} y={ly} fs={fsL} w={700} fill={walking && !solo ? (f >= 1 ? OBWOD : P.muted) : P.text} a="middle">
          {b.v}
          {i === 0 ? ` ${jedn}` : ""}
        </T>
      </g>
    );
  };

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Obwód: ${suma}`}>
      <style>{STYL}</style>
      {kafelki ? (
        <>
          {/* dwa kafelki 4 × 4: osobno albo sklejone bokiem */}
          <polygon points={`${X(0)},${Y(0)} ${X(4)},${Y(0)} ${X(4)},${Y(4)} ${X(0)},${Y(4)}`} fill="#ffffff" fillOpacity={0.05} />
          <polygon points={`${X(4 + sx!)},${Y(0)} ${X(8 + sx!)},${Y(0)} ${X(8 + sx!)},${Y(4)} ${X(4 + sx!)},${Y(4)}`} fill="#ffffff" fillOpacity={0.05} />
          {sx! > 0.05 || !sklej ? (
            <SvgPart id="plot" anchor={[X(0) - 14, Y(4) - 14]}>
              {KAFEL(0).map((b, i) => sideEl(b, i, 0, true, [2, 2]))}
              {KAFEL(4).map((b, i) => sideEl(b, i + 4, sx!, true, [6, 2]))}
            </SvgPart>
          ) : (
            <SvgPart id="plot" anchor={[X(0) - 14, Y(4) - 14]}>
              {boki.map((b, i) => sideEl(b, i))}
            </SvgPart>
          )}
          <SvgPart id="schowane" anchor={[X(4) + 16, Y(4) - 16]}>
            {sklej && sx! < 0.05 && <line x1={X(4)} x2={X(4)} y1={Y(0)} y2={Y(4)} stroke={P.text} strokeOpacity={0.45} strokeWidth={2.5} strokeDasharray="4 6" />}
          </SvgPart>
        </>
      ) : (
        <>
          <polygon points={boki.map((b) => `${X(b.a[0])},${Y(b.a[1])}`).join(" ")} fill="#ffffff" fillOpacity={0.05} />
          <SvgPart id="plot" anchor={[X(boki[0]!.a[0]) - 14, Y(boki[0]!.a[1]) - 14]}>
            {boki.map((b, i) => sideEl(b, i))}
          </SvgPart>
        </>
      )}
      <SvgPart id="spacer" anchor={[X(walker[0]) + 18, Y(walker[1]) - 18]}>
        {walking && p < 0.9999 && <circle cx={X(walker[0])} cy={Y(walker[1])} r={10} fill={P.text} stroke={OBWOD} strokeWidth={4} />}
        {!walking && walkOk && <circle cx={X(boki[0]!.a[0])} cy={Y(boki[0]!.a[1])} r={7} fill={P.text} fillOpacity={0.8} />}
      </SvgPart>
      <SvgPart id="suma" anchor={[narrow ? W - 30 : W - 26, ty - 30]}>
        <T x={tx} y={ty} fs={narrow ? 19 : 21} w={700} fill={OBWOD} a={ta}>
          {suma}
        </T>
        <T x={tx} y={ty + 32} fs={narrow ? 15 : 16} fill={P.muted} a={ta}>
          {pod}
        </T>
      </SvgPart>
    </SvgStage>
  );
}
