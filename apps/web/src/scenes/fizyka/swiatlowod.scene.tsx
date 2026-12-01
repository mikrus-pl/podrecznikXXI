// zespół: flo3
/**
 * Odbicie i załamanie naraz, całkowite wewnętrzne odbicie i światłowód (SVG, bez three.js).
 *
 * Tryby (`tryb`):
 *   "granica"    – płaska granica dwóch ośrodków, światło przychodzi z dołu. Na granicy część światła się odbija
 *                  (kąt odbicia = kąt padania), a część przechodzi i się załamuje (prawo Snelliusa:
 *                  sin α / sin β = v₁ / v₂ = n₂ / n₁). Jasność i grubość promieni = udział energii, liczony wzorami
 *                  Fresnela dla światła niespolaryzowanego (średnia z polaryzacji s i p). Gdy światło przechodzi do
 *                  ośrodka, w którym jest szybsze, i α ≥ α_gr (sin α_gr = n₂ / n₁), promienia załamanego nie ma –
 *                  całe światło się odbija (całkowite wewnętrzne odbicie).
 *                  Pary (`para`): "szklo-powietrze" (n 1,50 → 1, α_gr ≈ 41,8°), "woda-powietrze" (1,33 → 1,
 *                  α_gr ≈ 48,8°), "powietrze-szklo" (1 → 1,50 – całkowitego odbicia nie ma).
 *   "swiatlowod" – odcinek światłowodu: rdzeń (n = 1,49), płaszcz (n = 1,40), zewnętrzna osłona pochłaniająca
 *                  światło. Promień z lasera wpada w czoło rdzenia pod kątem θ do osi (w powietrzu), załamuje się
 *                  (sin θ = 1,49 · sin θ'), a potem odbija od granicy rdzeń–płaszcz. Kąt padania na tę granicę
 *                  φ = 90° − θ'. Gdy φ ≥ φ_gr = arcsin(1,40 / 1,49) ≈ 70,0°, odbicie jest całkowite i światło biegnie
 *                  dalej bez strat; gdy φ < φ_gr, przy każdym odbiciu część światła (1 − R) ucieka do płaszcza
 *                  i ginie w osłonie. Największy kąt wejścia: sin θ_max = √(1,49² − 1,40²) ≈ 0,51 → θ_max ≈ 30,7°.
 *                  (Takie współczynniki ma światłowód z tworzywa; w szklanych telekomunikacyjnych różnica jest mniejsza.)
 * Umowne: grubość światłowodu względem długości (naprawdę rdzeń ma mikrometry, a światłowód – kilometry),
 *   pochłanianie w samym materiale pominięte.
 *
 * Elementy (id → YAML `parts`):
 *   granica:    "osrodek-dolny", "osrodek-gorny", "granica", "normalna", "padajacy", "odbity", "zalamany", "kat-graniczny"
 *   swiatlowod: "laser", "rdzen", "plaszcz", "oslona", "promien", "wyciek", "koniec"
 * Klucze stanu (`controls` / `state` / `params`):
 *   tryb ("granica" | "swiatlowod"), domyślnie "granica"
 *   para – tryb granica, domyślnie "szklo-powietrze"
 *   alfa – tryb granica: kąt padania 0–89°, domyślnie 30
 *   graniczny (bool, true) – tryb granica: przerywana linia kąta granicznego
 *   kat – tryb światłowód: kąt wejścia θ 0–60°, domyślnie 15
 */
import { SvgPart, SvgStage, useSceneValue } from "../kit";
import { F, FONT, clamp, deg, fmt, rad, useElementSize, viewWidth } from "./svg-wspolne";

const H = 440;

type Pt = { x: number; y: number };

/** Odbicie (część energii) dla światła niespolaryzowanego; 1 przy całkowitym odbiciu. */
function fresnel(n1: number, n2: number, a: number): { R: number; b: number | null } {
  const s = (n1 / n2) * Math.sin(a);
  if (s >= 1) return { R: 1, b: null };
  const b = Math.asin(s);
  const ca = Math.cos(a);
  const cb = Math.cos(b);
  const rs = (n1 * ca - n2 * cb) / (n1 * ca + n2 * cb);
  const rp = (n2 * ca - n1 * cb) / (n2 * ca + n1 * cb);
  return { R: (rs * rs + rp * rp) / 2, b };
}

const pct = (x: number) => (x > 0.995 ? "100 %" : x < 0.005 ? "0 %" : `${fmt(x * 100, x < 0.1 ? 1 : 0)} %`);

function Ray({ a, b, I, arrow = true, dash }: { a: Pt; b: Pt; I: number; arrow?: boolean; dash?: string }) {
  const L = Math.hypot(b.x - a.x, b.y - a.y);
  if (L < 2 || I < 0.002) return null;
  const d = { x: (b.x - a.x) / L, y: (b.y - a.y) / L };
  const w = 1.2 + 3.4 * Math.sqrt(I);
  const op = 0.25 + 0.75 * Math.sqrt(I);
  const m = { x: a.x + d.x * L * 0.58, y: a.y + d.y * L * 0.58 };
  const px = -d.y;
  const py = d.x;
  const s = 0.7 + 0.5 * Math.sqrt(I);
  return (
    <g opacity={op}>
      <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={F.light} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash} />
      {arrow && L > 40 && (
        <path
          d={`M${m.x + d.x * 9 * s},${m.y + d.y * 9 * s} L${m.x - d.x * 5 * s + px * 6 * s},${m.y - d.y * 5 * s + py * 6 * s} L${m.x - d.x * 5 * s - px * 6 * s},${m.y - d.y * 5 * s - py * 6 * s} Z`}
          fill={F.light}
        />
      )}
      <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="transparent" strokeWidth={16} />
    </g>
  );
}

function Lines({ x, y, lines, anchor = "start" }: { x: number; y: number; lines: { t: string; c?: string; b?: boolean }[]; anchor?: "start" | "end" }) {
  return (
    <>
      {lines.map((l, i) => (
        <text key={i} x={x} y={y + i * 22} textAnchor={anchor} fontFamily={FONT} fontSize={15} fontWeight={l.b ? 700 : 500} fill={l.c ?? F.text} style={{ fontVariantNumeric: "tabular-nums", pointerEvents: "none" }}>
          {l.t}
        </text>
      ))}
    </>
  );
}

/* ───────────────────────── granica dwóch ośrodków ───────────────────────── */

const OSRODKI: Record<string, { dol: { nazwa: string; n: number; v: string; c: string }; gora: { nazwa: string; n: number; v: string; c: string } }> = {
  "szklo-powietrze": {
    dol: { nazwa: "szkło", n: 1.5, v: "200 000 km/s", c: F.metal },
    gora: { nazwa: "powietrze", n: 1, v: "300 000 km/s", c: "transparent" },
  },
  "woda-powietrze": {
    dol: { nazwa: "woda", n: 1.33, v: "225 000 km/s", c: F.minus },
    gora: { nazwa: "powietrze", n: 1, v: "300 000 km/s", c: "transparent" },
  },
  "powietrze-szklo": {
    dol: { nazwa: "powietrze", n: 1, v: "300 000 km/s", c: "transparent" },
    gora: { nazwa: "szkło", n: 1.5, v: "200 000 km/s", c: F.metal },
  },
};

function arcPath(P: Pt, r: number, a1: number, a2: number) {
  const p1 = { x: P.x + r * Math.cos(a1), y: P.y + r * Math.sin(a1) };
  const p2 = { x: P.x + r * Math.cos(a2), y: P.y + r * Math.sin(a2) };
  const sweep = a2 > a1 ? 1 : 0;
  return `M${p1.x},${p1.y} A${r},${r} 0 0 ${sweep} ${p2.x},${p2.y}`;
}

function Granica({ W }: { W: number }) {
  const paraId = String(useSceneValue("para", "szklo-powietrze"));
  const para = OSRODKI[paraId] ?? OSRODKI["szklo-powietrze"]!;
  const alfa = clamp(Number(useSceneValue("alfa", 30)) || 0, 0, 89);
  const pokazGr = !!useSceneValue("graniczny", true);
  const n1 = para.dol.n;
  const n2 = para.gora.n;
  const a = rad(alfa);
  const { R, b } = fresnel(n1, n2, a);
  const T = 1 - R;
  const agr = n1 > n2 ? Math.asin(n2 / n1) : null;
  const calk = b === null;

  const P = { x: W / 2, y: 214 };
  const L = 165;
  const S = { x: P.x - L * Math.sin(a), y: P.y + L * Math.cos(a) };
  const Er = { x: P.x + L * Math.sin(a), y: P.y + L * Math.cos(a) };
  const Et = b === null ? null : { x: P.x + L * Math.sin(b), y: P.y - L * Math.cos(b) };
  const G = agr === null ? null : { x: P.x - (L + 10) * Math.sin(agr), y: P.y + (L + 10) * Math.cos(agr) };

  const narrow = W < 560;
  const status = calk
    ? { t: "całkowite odbicie", c: F.accent, b: true }
    : { t: n1 > n2 ? "skręca od normalnej" : "skręca ku normalnej", c: F.muted };

  return (
    <>
      <SvgPart id="osrodek-gorny" anchor={[narrow ? W - 30 : W - 40, P.y - 30]}>
        <rect x={0} y={0} width={W} height={P.y} fill={para.gora.c} fillOpacity={para.gora.c === "transparent" ? 0 : 0.14} />
        <Lines x={14} y={narrow ? P.y - 36 : P.y - 14} lines={narrow ? [{ t: para.gora.nazwa, c: F.muted }, { t: `v ≈ ${para.gora.v}`, c: F.muted }] : [{ t: `${para.gora.nazwa}: v ≈ ${para.gora.v}`, c: F.muted }]} />
      </SvgPart>
      <SvgPart id="osrodek-dolny" anchor={[narrow ? W - 30 : W - 40, H - 30]}>
        <rect x={0} y={P.y} width={W} height={H - P.y} fill={para.dol.c} fillOpacity={para.dol.c === "transparent" ? 0 : 0.16} />
        <Lines x={14} y={narrow ? H - 40 : H - 18} lines={narrow ? [{ t: para.dol.nazwa, c: F.muted }, { t: `v ≈ ${para.dol.v}`, c: F.muted }] : [{ t: `${para.dol.nazwa}: v ≈ ${para.dol.v}`, c: F.muted }]} />
      </SvgPart>
      <SvgPart id="granica" anchor={[W - 30, P.y + 2]}>
        <line x1={0} y1={P.y} x2={W} y2={P.y} stroke={F.text} strokeOpacity={0.6} strokeWidth={2} />
        <line x1={0} y1={P.y} x2={W} y2={P.y} stroke="transparent" strokeWidth={16} />
      </SvgPart>
      <SvgPart id="normalna" anchor={[P.x + 20, P.y - 150]}>
        <line x1={P.x} y1={P.y - 170} x2={P.x} y2={P.y + 170} stroke={F.muted} strokeWidth={1.6} strokeDasharray="7 6" />
        <line x1={P.x} y1={P.y - 170} x2={P.x} y2={P.y + 170} stroke="transparent" strokeWidth={14} />
      </SvgPart>
      {pokazGr && G && (
        <SvgPart id="kat-graniczny" anchor={[G.x - 22, G.y - 4]}>
          <line x1={P.x} y1={P.y} x2={G.x} y2={G.y} stroke={F.accent} strokeWidth={1.8} strokeDasharray="4 5" />
          <line x1={P.x} y1={P.y} x2={G.x} y2={G.y} stroke="transparent" strokeWidth={14} />
          <text x={G.x + 6} y={G.y + 20} fontFamily={FONT} fontSize={14} fontWeight={700} fill={F.accent}>
            kąt graniczny {fmt(deg(agr!), 1)}°
          </text>
        </SvgPart>
      )}
      <SvgPart id="padajacy" anchor={[S.x + (P.x - S.x) * 0.35 - 22, S.y + (P.y - S.y) * 0.35]}>
        <Ray a={S} b={P} I={1} />
      </SvgPart>
      <SvgPart id="odbity" anchor={[P.x + (Er.x - P.x) * 0.7 + 22, P.y + (Er.y - P.y) * 0.7]}>
        <Ray a={P} b={Er} I={R} />
      </SvgPart>
      {Et && (
        <SvgPart id="zalamany" anchor={[P.x + (Et.x - P.x) * 0.7 + 22, P.y + (Et.y - P.y) * 0.7]}>
          <Ray a={P} b={Et} I={T} />
        </SvgPart>
      )}
      {alfa >= 3 && <path d={arcPath(P, 46, Math.PI / 2, Math.PI / 2 + a)} fill="none" stroke={F.light} strokeWidth={1.8} />}
      {b !== null && deg(b) >= 3 && <path d={arcPath(P, 60, -Math.PI / 2, -Math.PI / 2 + b)} fill="none" stroke={F.light} strokeWidth={1.8} strokeOpacity={0.7} />}
      <circle cx={P.x} cy={P.y} r={3.5} fill={F.text} />
      <Lines
        x={14}
        y={28}
        lines={[
          { t: `α = ${Math.round(alfa)}°   β = ${b === null ? "brak" : `${fmt(deg(b), 1)}°`}` },
          { t: `odbite: ${pct(R)}`, b: true, c: F.light },
          { t: `przechodzi: ${pct(T)}`, b: true, c: calk ? F.dim : F.light },
          status,
        ]}
      />
    </>
  );
}

/* ───────────────────────── światłowód ───────────────────────── */

const N_RDZEN = 1.49;
const N_PLASZCZ = 1.4;

function Swiatlowod({ W }: { W: number }) {
  const theta = clamp(Number(useSceneValue("kat", 15)) || 0, 0, 60);
  const narrow = W < 560;
  const th = rad(theta);
  const thIn = Math.asin(Math.sin(th) / N_RDZEN);
  const phi = Math.PI / 2 - thIn;
  const phiGr = Math.asin(N_PLASZCZ / N_RDZEN);
  const calk = phi >= phiGr - 1e-9;

  const yc = 250;
  const hc = 36; // połowa grubości rdzenia
  const hp = 66; // połowa grubości płaszcza
  const ho = 74; // zewnętrzna krawędź osłony
  const x0 = 82;
  const x1 = W - 22;
  const E = { x: x0, y: yc };

  // promień w rdzeniu: zygzak, natężenie maleje przy odbiciach częściowych
  const segs: { a: Pt; b: Pt; I: number }[] = [];
  const leaks: { a: Pt; b: Pt; I: number }[] = [];
  let p = { ...E };
  let dir = { x: Math.cos(thIn), y: -Math.sin(thIn) };
  let I = 1;
  for (let k = 0; k < 60 && p.x < x1 - 0.5; k++) {
    if (Math.abs(dir.y) < 1e-6) {
      segs.push({ a: p, b: { x: x1, y: p.y }, I });
      p = { x: x1, y: p.y };
      break;
    }
    const yWall = dir.y < 0 ? yc - hc : yc + hc;
    const tWall = (yWall - p.y) / dir.y;
    const tEnd = (x1 - p.x) / dir.x;
    if (tEnd <= tWall) {
      const q = { x: x1, y: p.y + dir.y * tEnd };
      segs.push({ a: p, b: q, I });
      p = q;
      break;
    }
    const q = { x: p.x + dir.x * tWall, y: yWall };
    segs.push({ a: p, b: q, I });
    const { R, b } = fresnel(N_RDZEN, N_PLASZCZ, phi);
    if (b !== null) {
      // część światła ucieka do płaszcza i dochodzi do osłony
      const out = { x: Math.sin(b), y: dir.y < 0 ? -Math.cos(b) : Math.cos(b) };
      const yO = dir.y < 0 ? yc - hp : yc + hp;
      const tO = (yO - q.y) / out.y;
      leaks.push({ a: q, b: { x: Math.min(x1, q.x + out.x * tO), y: yO }, I: I * (1 - R) });
      I *= R;
    }
    dir = { x: dir.x, y: -dir.y };
    p = q;
    if (I < 0.002) break;
  }
  const Iend = p.x >= x1 - 1 ? I : 0;

  // laser w powietrzu, przed czołem rdzenia
  const Lz = 60;
  const Ls = { x: E.x - Lz * Math.cos(th), y: E.y + Lz * Math.sin(th) };

  return (
    <>
      <SvgPart id="oslona" anchor={[W * 0.62, yc - ho - 22]}>
        <rect x={x0} y={yc - ho} width={x1 - x0} height={ho - hp} fill="#2a2838" />
        <rect x={x0} y={yc + hp} width={x1 - x0} height={ho - hp} fill="#2a2838" />
      </SvgPart>
      <SvgPart id="plaszcz" anchor={[W * 0.36, yc - hp + 14]}>
        <rect x={x0} y={yc - hp} width={x1 - x0} height={2 * hp} fill={F.cold} fillOpacity={0.1} />
      </SvgPart>
      <SvgPart id="rdzen" anchor={[W * 0.36, yc + 20]}>
        <rect x={x0} y={yc - hc} width={x1 - x0} height={2 * hc} fill={F.cold} fillOpacity={0.22} />
        <line x1={x0} y1={yc - hc} x2={x1} y2={yc - hc} stroke={F.cold} strokeOpacity={0.6} />
        <line x1={x0} y1={yc + hc} x2={x1} y2={yc + hc} stroke={F.cold} strokeOpacity={0.6} />
      </SvgPart>
      <SvgPart id="laser" anchor={[Ls.x - 4, Ls.y + 30]}>
        <g transform={`translate(${Ls.x} ${Ls.y}) rotate(${-theta})`}>
          <rect x={-46} y={-9} width={46} height={18} rx={4} fill={F.metal} />
          <rect x={-4} y={-4} width={6} height={8} fill={F.plus} />
        </g>
      </SvgPart>
      <SvgPart id="promien" anchor={[segs[0] ? (segs[0].a.x + segs[0].b.x) / 2 : W / 2, yc + hc + 22]}>
        <Ray a={Ls} b={E} I={1} />
        {segs.map((s, i) => (
          <Ray key={i} a={s.a} b={s.b} I={s.I} arrow={i < 3} />
        ))}
      </SvgPart>
      {leaks.length > 0 && (
        <SvgPart id="wyciek" anchor={[leaks[0]!.b.x + 20, leaks[0]!.b.y - 18]}>
          {leaks.map((s, i) => (
            <Ray key={i} a={s.a} b={s.b} I={s.I} arrow={false} />
          ))}
          {leaks.map((s, i) => (s.I > 0.01 ? <circle key={`o${i}`} cx={s.b.x} cy={s.b.y} r={4} fill={F.hot} opacity={0.4 + 0.6 * s.I} /> : null))}
        </SvgPart>
      )}
      <SvgPart id="koniec" anchor={[x1 - 18, yc + ho + 26]}>
        <rect x={x1 - 3} y={yc - hc} width={6} height={2 * hc} fill={F.light} opacity={0.15 + 0.85 * Iend} />
        <text x={x1} y={yc + ho + 22} textAnchor="end" fontFamily={FONT} fontSize={15} fontWeight={700} fill={Iend > 0.5 ? F.accent : F.muted}>
          na końcu: {pct(Iend)}
        </text>
      </SvgPart>
      <Lines
        x={14}
        y={28}
        lines={[
          { t: `kąt wejścia θ = ${Math.round(theta)}°` },
          { t: `${narrow ? "kąt padania φ" : "kąt padania na granicę rdzeń–płaszcz φ"} = ${fmt(deg(phi), 1)}°`, c: F.light },
          { t: `kąt graniczny = ${fmt(deg(phiGr), 1)}°`, c: F.muted },
          calk ? { t: "φ większy: całkowite odbicie", c: F.accent, b: true } : { t: "φ mniejszy: światło ucieka", c: F.hot, b: true },
        ]}
      />
      <text x={14} y={H - 18} fontFamily={FONT} fontSize={14} fill={F.dim}>
        rdzeń n = 1,49 · płaszcz n = 1,40
      </text>
    </>
  );
}

export default function SwiatlowodScena() {
  const tryb = String(useSceneValue("tryb", "granica"));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 380, 860);
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={tryb === "swiatlowod" ? "Promień światła w światłowodzie" : "Odbicie i załamanie światła na granicy dwóch ośrodków"}>
      {tryb === "swiatlowod" ? <Swiatlowod W={W} /> : <Granica W={W} />}
    </SvgStage>
  );
}
