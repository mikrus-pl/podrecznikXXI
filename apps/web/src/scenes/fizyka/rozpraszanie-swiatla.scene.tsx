// zespół: flo3
/**
 * Rozpraszanie światła w ośrodku (SVG, bez three.js): akwarium z odrobiną mleka i barwa nieba.
 *
 * Model: drobinki dużo mniejsze od długości fali (cząsteczki powietrza, najmniejsze drobinki w rozcieńczonym mleku)
 * rozpraszają światło tym silniej, im krótsza fala: współczynnik ∝ 1/λ⁴ (rozpraszanie Rayleigha). Światło białe
 * liczymy w trzech pasmach: czerwonym (620 nm), zielonym (540 nm) i niebieskim (460 nm); względem 550 nm ich
 * współczynniki rozpraszania to 0,62 · 1,08 · 2,04. Wiązka po drodze s traci w każdym paśmie część światła:
 * T = exp(−τ · k · s). Z boku widać światło rozproszone: ∝ k · T(s) (stąd niebieskawy odcień przy wejściu do akwarium
 * i żółtawy dalej, gdy w wiązce zostało mniej niebieskiego).
 *
 * Tryby (`tryb`):
 *   "akwarium" – latarka (białe światło), akwarium z wodą, ekran za akwarium i oko z boku. Suwak `mleko` (0–100)
 *                to ilość mleka; τ dla 550 nm na całej długości akwarium = 0,03 · mleko. Pomijamy rozpraszanie
 *                wielokrotne (przy dużej ilości mleka prawdziwa woda robi się po prostu biała) i pochłanianie.
 *   "niebo"    – obserwator na Ziemi, Słońce na wysokości `slonce` nad horyzontem. Droga światła w powietrzu liczona
 *                dla atmosfery jednorodnej o grubości 8 km na kuli o promieniu 6371 km:
 *                L = √((R + 8)² − R² cos² h) − R sin h (8 km w zenicie, ok. 320 km przy horyzoncie);
 *                τ pionowe dla 550 nm = 0,1. Barwa tarczy Słońca = światło, które przeszło; barwa nieba ∝ k · T(L/2).
 *                Warstwa powietrza na rysunku jest płaska i ogromnie pogrubiona; barwy przybliżone (pomijamy pył
 *                i parę wodną, które w prawdziwej atmosferze też rozpraszają).
 *
 * Elementy (id → YAML `parts`):
 *   akwarium: "latarka", "akwarium", "drobinki", "wiazka", "poswiata", "ekran", "oko"
 *   niebo:    "slonce", "atmosfera", "droga", "rozpraszanie", "obserwator", "niebo"
 * Klucze stanu (`controls` / `state` / `params`):
 *   tryb ("akwarium" | "niebo"), domyślnie "akwarium"
 *   mleko – 0–100, domyślnie 30
 *   slonce – wysokość Słońca nad horyzontem w stopniach, 0–90, domyślnie 60
 *   paski (bool, true) – paski z udziałem barw, które przeszły
 */
import { useId } from "react";
import { SvgPart, SvgStage, useSceneValue } from "../kit";
import { F, FONT, clamp, fmt, rad, useElementSize, viewWidth } from "./svg-wspolne";

const H = 420;
const K = { r: 0.619, g: 1.076, b: 2.044 };
type RGB = { r: number; g: number; b: number };

const rgb = (c: RGB, k = 1) => {
  const m = Math.max(c.r, c.g, c.b, 1e-9);
  const f = (v: number) => Math.round(255 * Math.pow(clamp((v / m) * k, 0, 1), 0.85));
  return `rgb(${f(c.r)},${f(c.g)},${f(c.b)})`;
};
const trans = (tau: number, s: number): RGB => ({ r: Math.exp(-tau * K.r * s), g: Math.exp(-tau * K.g * s), b: Math.exp(-tau * K.b * s) });

function Paski({ x, y, T, title }: { x: number; y: number; T: RGB; title: string }) {
  const rows: [string, number, string][] = [
    ["czerwone", T.r, "#ff6b5a"],
    ["zielone", T.g, "#6fe08a"],
    ["niebieskie", T.b, "#6aa8ff"],
  ];
  const bw = 70;
  return (
    <g style={{ pointerEvents: "none" }}>
      <text x={x} y={y} fontFamily={FONT} fontSize={14} fill={F.muted}>
        {title}
      </text>
      {rows.map(([n, v, c], i) => (
        <g key={n}>
          <text x={x} y={y + 22 + i * 21} fontFamily={FONT} fontSize={14} fill={F.text}>
            {n}
          </text>
          <rect x={x + 86} y={y + 12 + i * 21} width={bw} height={10} rx={5} fill={F.panel} stroke={F.line} />
          <rect x={x + 86} y={y + 12 + i * 21} width={Math.max(2, bw * v)} height={10} rx={5} fill={c} />
          <text x={x + 86 + bw + 8} y={y + 22 + i * 21} fontFamily={FONT} fontSize={14} fontWeight={700} fill={F.text} style={{ fontVariantNumeric: "tabular-nums" }}>
            {Math.round(v * 100)} %
          </text>
        </g>
      ))}
    </g>
  );
}

function Oko({ x, y, rot }: { x: number; y: number; rot: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <path d="M-4,0 Q10,-12 24,0 Q10,12 -4,0 Z" fill={F.ink} stroke={F.text} strokeWidth={2} />
      <circle cx={13} cy={0} r={5} fill={F.text} />
      <circle cx={14.5} cy={0} r={2.2} fill={F.ink} />
    </g>
  );
}

/* ───────────────────────── akwarium z mlekiem ───────────────────────── */

function Akwarium({ W }: { W: number }) {
  const mleko = clamp(Number(useSceneValue("mleko", 30)) || 0, 0, 100);
  const paski = !!useSceneValue("paski", true);
  const tau = 0.03 * mleko;
  const xa = 104;
  const xb = W - 116;
  const yt = 128;
  const yw = 140; // poziom wody
  const yd = 334;
  const yB = 226; // oś wiązki
  const bh = 20;
  const xs = W - 66; // ekran

  const N = 28;
  const segs = Array.from({ length: N }, (_, i) => {
    const s0 = i / N;
    const s1 = (i + 1) / N;
    const T = trans(tau, (s0 + s1) / 2);
    const sc: RGB = { r: K.r * T.r, g: K.g * T.g, b: K.b * T.b };
    const glow = clamp(tau * 0.55 * ((sc.r + sc.g + sc.b) / 3), 0, 0.85);
    return { x0: xa + (xb - xa) * s0, x1: xa + (xb - xa) * s1, T, sc, glow };
  });
  const Tend = trans(tau, 1);
  const bright = Math.max(Tend.r, Tend.g, Tend.b);

  // drobinki – tyle, ile mleka (powtarzalne położenia)
  const nDrob = Math.round(mleko * 1.4);
  const drob: { x: number; y: number }[] = [];
  let s = 12345;
  for (let i = 0; i < nDrob; i++) {
    s = (s * 16807) % 2147483647;
    const u = s / 2147483647;
    s = (s * 16807) % 2147483647;
    const v = s / 2147483647;
    drob.push({ x: xa + 6 + u * (xb - xa - 12), y: yw + 6 + v * (yd - yw - 12) });
  }

  return (
    <>
      <SvgPart id="akwarium" anchor={[xa + 18, yd + 22]}>
        <rect x={xa} y={yw} width={xb - xa} height={yd - yw} fill={F.minus} fillOpacity={0.1 + mleko * 0.0012} />
        <path d={`M${xa},${yt} L${xa},${yd} L${xb},${yd} L${xb},${yt}`} fill="none" stroke={F.metal} strokeWidth={3} strokeOpacity={0.7} />
        <line x1={xa} y1={yw} x2={xb} y2={yw} stroke={F.cold} strokeOpacity={0.5} />
      </SvgPart>
      <SvgPart id="drobinki" anchor={[xa + (xb - xa) * 0.8, yd - 22]}>
        <rect x={xa} y={yw + 40} width={xb - xa} height={yd - yw - 40} fill="transparent" />
        {drob.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={1.6} fill="#f4f2ff" fillOpacity={0.55} />
        ))}
      </SvgPart>
      <SvgPart id="poswiata" anchor={[xa + (xb - xa) * 0.25, yB - bh / 2 - 26]}>
        {segs.map((g, i) =>
          g.glow > 0.004 ? (
            <rect key={i} x={g.x0} y={yB - bh / 2 - 22} width={g.x1 - g.x0 + 0.6} height={bh + 44} fill={rgb(g.sc)} fillOpacity={g.glow} />
          ) : null,
        )}
      </SvgPart>
      <SvgPart id="wiazka" anchor={[xa + (xb - xa) * 0.6, yB + 36]}>
        <rect x={74} y={yB - bh / 2} width={xa - 74} height={bh} fill="#fffdf4" fillOpacity={0.9} />
        {segs.map((g, i) => (
          <rect key={i} x={g.x0} y={yB - bh / 2} width={g.x1 - g.x0 + 0.6} height={bh} fill={rgb(g.T)} fillOpacity={0.35 + 0.6 * Math.max(g.T.r, g.T.g, g.T.b)} />
        ))}
        <rect x={xb} y={yB - bh / 2} width={xs - xb} height={bh} fill={rgb(Tend)} fillOpacity={0.3 + 0.6 * bright} />
      </SvgPart>
      <SvgPart id="latarka" anchor={[40, yB + 34]}>
        <rect x={20} y={yB - 15} width={44} height={30} rx={5} fill={F.metal} />
        <path d={`M64,${yB - 15} L76,${yB - 21} L76,${yB + 21} L64,${yB + 15} Z`} fill={F.metal} />
      </SvgPart>
      <SvgPart id="ekran" anchor={[xs + 28, yB - 70]}>
        <rect x={xs} y={yB - 68} width={10} height={136} rx={2} fill="#e9e7f2" />
        <ellipse cx={xs} cy={yB} rx={4} ry={bh * 0.75} fill={rgb(Tend)} fillOpacity={0.4 + 0.6 * bright} />
        <text x={xs + 5} y={yB + 92} textAnchor="middle" fontFamily={FONT} fontSize={14} fill={F.muted}>
          ekran
        </text>
      </SvgPart>
      <SvgPart id="oko" anchor={[(xa + xb) / 2 + 40, H - 30]}>
        <Oko x={(xa + xb) / 2} y={H - 46} rot={-90} />
        <text x={(xa + xb) / 2 + 22} y={H - 30} fontFamily={FONT} fontSize={14} fill={F.muted}>
          z boku
        </text>
      </SvgPart>
      {paski && <Paski x={14} y={24} T={Tend} title="do ekranu dociera:" />}
      <text x={W - 14} y={24} textAnchor="end" fontFamily={FONT} fontSize={15} fontWeight={600} fill={F.text}>
        mleko: {Math.round(mleko)}
      </text>
    </>
  );
}

/* ───────────────────────── niebo ───────────────────────── */

const R_Z = 6371;
const H_ATM = 8;

function droga(hDeg: number) {
  const h = rad(hDeg);
  return Math.sqrt((R_Z + H_ATM) ** 2 - (R_Z * Math.cos(h)) ** 2) - R_Z * Math.sin(h);
}

function Niebo({ W }: { W: number }) {
  const h = clamp(Number(useSceneValue("slonce", 60)), 0, 90);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const paski = !!useSceneValue("paski", true);
  const L = droga(h);
  const Tsun = trans(0.1, L / H_ATM);
  const Tmid = trans(0.1, L / H_ATM / 2);
  const sky: RGB = { r: K.r * Tmid.r, g: K.g * Tmid.g, b: K.b * Tmid.b };
  const jasno = clamp(0.25 + 0.75 * Math.sin(rad(Math.max(h, 0) + 4)), 0.25, 1);

  const yg = 362; // ziemia
  const ya = 222; // górna granica warstwy powietrza (umownie)
  const O = { x: W * 0.3, y: yg - 2 };
  const Eye = { x: O.x, y: O.y - 34 };
  // Słońce na prostej pod kątem h do poziomu, jak najdalej, ale w kadrze i pod napisami
  const c = Math.cos(rad(h));
  const sn = Math.sin(rad(h));
  const dS = Math.min(c > 1e-3 ? (W - 26 - Eye.x) / c : 1e9, sn > 1e-3 ? (Eye.y - 160) / sn : 1e9, 340);
  const S = { x: Eye.x + dS * c, y: Eye.y - dS * sn };
  // wejście promienia w warstwę powietrza
  const kIn = S.y < ya ? (ya - S.y) / (Eye.y - S.y) : 0;
  const Pin = { x: S.x + (Eye.x - S.x) * kIn, y: S.y + (Eye.y - S.y) * kIn };
  const at = (k: number) => ({ x: Pin.x + (Eye.x - Pin.x) * k, y: Pin.y + (Eye.y - Pin.y) * k });
  const scat = [at(0.3), at(0.65)];
  const skyPt = { x: Math.max(40, O.x - 96), y: ya + 40 };

  const arrows = (c: { x: number; y: number }, color: string, n = 6) =>
    Array.from({ length: n }, (_, i) => {
      const a = (i / n) * 2 * Math.PI + 0.4;
      const e = { x: c.x + 22 * Math.cos(a), y: c.y + 22 * Math.sin(a) };
      return (
        <g key={i}>
          <line x1={c.x + 5 * Math.cos(a)} y1={c.y + 5 * Math.sin(a)} x2={e.x} y2={e.y} stroke={color} strokeWidth={2} strokeLinecap="round" />
          <circle cx={e.x} cy={e.y} r={2.2} fill={color} />
        </g>
      );
    });

  const kmTxt = L < 20 ? fmt(L, 0) : fmt(Math.round(L / 5) * 5, 0);

  return (
    <>
      <defs>
        <linearGradient id={`rozp-niebo-${uid}`} x1={0} x2={0} y1={0} y2={1}>
          <stop offset="0%" stopColor="#05040c" />
          <stop offset="100%" stopColor={rgb(sky)} stopOpacity={0.85 * jasno} />
        </linearGradient>
        <linearGradient id={`rozp-droga-${uid}`} gradientUnits="userSpaceOnUse" x1={Pin.x} y1={Pin.y} x2={Eye.x} y2={Eye.y}>
          <stop offset="0%" stopColor="#fffdf4" />
          <stop offset="100%" stopColor={rgb(Tsun)} />
        </linearGradient>
      </defs>
      {/* barwa nieba jest treścią sceny – nie przygasa razem z elementami poza fokusem */}
      <rect x={0} y={0} width={W} height={yg} fill={`url(#rozp-niebo-${uid})`} style={{ pointerEvents: "none" }} />
      <SvgPart id="niebo" anchor={[W - 30, ya + 30]}>
        <rect x={0} y={0} width={W} height={ya} fill="transparent" />
      </SvgPart>
      <SvgPart id="atmosfera" anchor={[22, ya + 12]}>
        <rect x={0} y={ya} width={W} height={yg - ya} fill="#ffffff" fillOpacity={0.04} />
        <line x1={0} y1={ya} x2={W} y2={ya} stroke={F.muted} strokeDasharray="6 6" strokeOpacity={0.6} />
      </SvgPart>
      <rect x={0} y={yg} width={W} height={H - yg} fill="#1b1a24" />
      <SvgPart id="slonce" anchor={[S.x - 30, S.y - 22]}>
        <circle cx={S.x} cy={S.y} r={17} fill={rgb(Tsun)} fillOpacity={0.35 + 0.65 * Math.max(Tsun.r, Tsun.g, Tsun.b)} />
      </SvgPart>
      <SvgPart id="droga" anchor={[(Pin.x + Eye.x) / 2 + 20, (Pin.y + Eye.y) / 2 - 22]}>
        {kIn > 0 && <line x1={S.x} y1={S.y} x2={Pin.x} y2={Pin.y} stroke="#fffdf4" strokeWidth={2} strokeOpacity={0.7} />}
        <line x1={Pin.x} y1={Pin.y} x2={Eye.x} y2={Eye.y} stroke={`url(#rozp-droga-${uid})`} strokeWidth={5} strokeLinecap="round" />
      </SvgPart>
      <SvgPart id="rozpraszanie" anchor={[skyPt.x - 30, skyPt.y - 20]}>
        {scat.map((c, i) => (
          <g key={i}>{arrows(c, "#6aa8ff", 6)}</g>
        ))}
        <g>{arrows(skyPt, "#6aa8ff", 5)}</g>
        <line x1={skyPt.x} y1={skyPt.y} x2={Eye.x - 8} y2={Eye.y} stroke="#6aa8ff" strokeWidth={2} strokeDasharray="5 5" />
      </SvgPart>
      <SvgPart id="obserwator" anchor={[O.x - 30, yg + 30]}>
        <circle cx={O.x} cy={O.y - 34} r={7} fill={F.ink} stroke={F.text} strokeWidth={2} />
        <path d={`M${O.x - 9},${O.y} Q${O.x},${O.y - 28} ${O.x + 9},${O.y}`} fill={F.ink} stroke={F.text} strokeWidth={2} />
      </SvgPart>
      <g style={{ pointerEvents: "none" }}>
        <text x={W - 14} y={26} textAnchor="end" fontFamily={FONT} fontSize={15} fontWeight={600} fill={F.text}>
          Słońce {Math.round(h)}° nad horyzontem
        </text>
        <text x={W - 14} y={48} textAnchor="end" fontFamily={FONT} fontSize={15} fontWeight={700} fill={F.light} style={{ fontVariantNumeric: "tabular-nums" }}>
          droga w powietrzu ≈ {kmTxt} km
        </text>
      </g>
      {paski && <Paski x={W - 250} y={78} T={Tsun} title="ze światła Słońca dociera:" />}
    </>
  );
}

export default function RozpraszanieSwiatla() {
  const tryb = String(useSceneValue("tryb", "akwarium"));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 380, 860);
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={tryb === "niebo" ? "Barwa nieba i Słońca zależnie od wysokości Słońca" : "Wiązka światła w akwarium z odrobiną mleka"}>
      {tryb === "niebo" ? <Niebo W={W} /> : <Akwarium W={W} />}
    </SvgStage>
  );
}
