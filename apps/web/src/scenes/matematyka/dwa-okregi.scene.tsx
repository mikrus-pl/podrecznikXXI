/**
 * Wzajemne położenie dwóch okręgów oraz prostej i okręgu (SVG) – lekcja LO1 „Okrąg: kąty wpisane, styczne,
 * łuki i wycinki koła” (t-iv-4).
 *
 * Tryb „okregi”: okręgi o promieniach r₁ (fiolet) i r₂ (błękit), środki w odległości d. Pod rysunkiem oś d
 * z dwiema liczbami granicznymi |r₁ − r₂| i r₁ + r₂, które dzielą ją na pięć położeń (rozłączne wewnętrznie,
 * styczne wewnętrznie, przecinające się, styczne zewnętrznie, rozłączne zewnętrznie). Bieżące położenie
 * podświetlone, punkty wspólne policzone z geometrii i narysowane. d = 0 i r₁ = r₂ – okręgi się pokrywają.
 * Skala rysunku zależy tylko od promieni i największego d (suwak d nie zmienia skali).
 * Tryb „prosta”: okrąg o promieniu r i prosta w odległości d od środka – rozłączne / styczna / sieczna.
 *
 * Elementy (id → YAML `parts`): "okrag-1", "okrag-2", "odleglosc", "punkty-wspolne", "os-d", "progi", "polozenie",
 *   "prosta".
 * Stan (`params` / `state` / `controls`):
 *   tryb ("okregi" | "prosta"), r1, r2 (promienie), d (odległość środków albo prostej od środka),
 *   r (tryb „prosta”), dmax (params: największe d na osi, domyślnie 14).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { Label } from "./trygonometria-trojkata-wspolne";

const EPS = 1e-9;

function odmianaPunktow(n: number) {
  return n === 1 ? "1 punkt wspólny" : n === 0 ? "0 punktów wspólnych" : `${n} punkty wspólne`;
}

/* ───────────────────────── dwa okręgi ───────────────────────── */

function Okregi({ W, H, narrow }: { W: number; H: number; narrow: boolean }) {
  const scene = useScene();
  const r1T = Math.max(0.5, Number(useSceneValue("r1", 7)) || 7);
  const r2T = Math.max(0.5, Number(useSceneValue("r2", 3)) || 3);
  const dmax = Math.max(4, Number(useSceneValue("dmax", 14)) || 14);
  const dT = Math.max(0, Math.min(dmax, Number(useSceneValue("d", 12)) || 0));
  const [r1, r2, d] = useTween([r1T, r2T, dT], 8, scene.motion > 0) as [number, number, number];
  const fs = narrow ? 14 : 15;

  /* klasyfikacja – z wartości docelowych (dokładnych), nie z animacji */
  const lo = Math.abs(r1T - r2T);
  const hi = r1T + r2T;
  let nazwa: string;
  let pkt: number | "∞";
  let strefa: number; // 0 rozł. wewn., 1 styczne wewn., 2 przecinające, 3 styczne zewn., 4 rozł. zewn., 5 pokrywają się
  if (dT < EPS && lo < EPS) [nazwa, pkt, strefa] = ["okręgi się pokrywają", "∞", 5];
  else if (dT > hi + EPS) [nazwa, pkt, strefa] = ["rozłączne zewnętrznie", 0, 4];
  else if (Math.abs(dT - hi) < EPS) [nazwa, pkt, strefa] = ["styczne zewnętrznie", 1, 3];
  else if (dT > lo + EPS) [nazwa, pkt, strefa] = ["przecinają się", 2, 2];
  else if (Math.abs(dT - lo) < EPS) [nazwa, pkt, strefa] = ["styczne wewnętrznie", 1, 1];
  else [nazwa, pkt, strefa] = [dT < EPS ? "rozłączne wewnętrznie (współśrodkowe)" : "rozłączne wewnętrznie", 0, 0];

  /* skala: tylko od promieni i dmax */
  const top = narrow ? 60 : 70;
  const axisH = narrow ? 92 : 100;
  const areaH = H - top - axisH;
  const ext = Math.max(r1T, r2T) + dmax + r2T;
  const s = Math.min((W - 28) / ext, (areaH - 8) / (2 * Math.max(r1T, r2T)));
  // rysunek wyśrodkowany: od lewego brzegu (okrąg 1 albo większy okrąg 2) do prawego
  const leftExt = Math.max(r1, r2 - d);
  const rightExt = Math.max(d + r2, r1);
  const x1 = (W - (leftExt + rightExt) * s) / 2 + leftExt * s;
  const x2 = x1 + d * s;
  const cy = top + areaH / 2;

  /* punkty wspólne (z bieżącej geometrii) */
  const pts: [number, number][] = [];
  if (pkt !== "∞" && pkt > 0 && d > EPS) {
    const a = (d * d + r1 * r1 - r2 * r2) / (2 * d);
    const h2 = r1 * r1 - a * a;
    const h = pkt === 1 ? 0 : Math.sqrt(Math.max(0, h2));
    const px = x1 + a * s;
    pts.push([px, cy - h * s]);
    if (pkt === 2) pts.push([px, cy + h * s]);
  }

  /* oś d */
  const ax0 = narrow ? 22 : 30;
  const ax1 = W - (narrow ? 22 : 30);
  const ay = H - axisH + 44;
  const X = (v: number) => ax0 + (Math.min(v, dmax) / dmax) * (ax1 - ax0);
  const ticks = Array.from({ length: Math.floor(dmax) + 1 }, (_, i) => i);
  const zoneCol = (z: number) => (z === strefa ? P.accent : P.faint);

  return (
    <>
      {/* ── nazwa położenia ── */}
      <SvgPart id="polozenie" anchor={[W - 22, narrow ? 22 : 26]}>
        <g fontFamily={FONT} pointerEvents="none">
          <text x={14} y={narrow ? 24 : 28} fontSize={narrow ? 15.5 : 18} fontWeight={700} fill={P.accent}>
            {nazwa}
          </text>
          <text x={14} y={narrow ? 46 : 52} fontSize={fs} fill={P.muted}>
            {pkt === "∞" ? "nieskończenie wiele punktów wspólnych" : odmianaPunktow(pkt)}
            {` · r₁ = ${liczba(r1T)}, r₂ = ${liczba(r2T)}, d = ${liczba(dT)}`}
          </text>
        </g>
      </SvgPart>

      {/* ── okręgi ── */}
      <SvgPart id="okrag-1" anchor={[x1 - r1 * s * 0.71 - 4, cy - r1 * s * 0.71 - 4]}>
        <circle cx={x1} cy={cy} r={r1 * s} fill={P.y} fillOpacity={0.06} stroke={P.y} strokeWidth={2.6} />
        <circle cx={x1} cy={cy} r={4} fill={P.y} />
        <Label x={x1 - r1 * s * 0.5} y={cy - 12} size={fs} color={P.y}>
          {`r₁ = ${liczba(r1T)}`}
        </Label>
        <line x1={x1} y1={cy} x2={x1 - r1 * s} y2={cy} stroke={P.y} strokeWidth={1.4} strokeDasharray="4 4" />
      </SvgPart>
      <SvgPart id="okrag-2" anchor={[x2 + r2 * s * 0.71 + 4, cy - r2 * s * 0.71 - 4]}>
        <circle cx={x2} cy={cy} r={r2 * s} fill={P.x} fillOpacity={0.06} stroke={P.x} strokeWidth={2.6} />
        <circle cx={x2} cy={cy} r={4} fill={P.x} />
        <line x1={x2} y1={cy} x2={x2} y2={cy + r2 * s} stroke={P.x} strokeWidth={1.4} strokeDasharray="4 4" />
        <Label x={x2 + 8} y={cy + Math.max(14, r2 * s * 0.5)} size={fs} color={P.x} anchor="start">
          {`r₂ = ${liczba(r2T)}`}
        </Label>
      </SvgPart>
      <SvgPart id="odleglosc" anchor={[(x1 + x2) / 2, cy + 26]}>
        {d > EPS && (
          <>
            <line x1={x1} y1={cy} x2={x2} y2={cy} stroke={P.text} strokeWidth={2} />
            <Label x={(x1 + x2) / 2} y={cy + 13} size={fs} color={P.text}>
              {`d = ${liczba(dT)}`}
            </Label>
          </>
        )}
      </SvgPart>
      <SvgPart id="punkty-wspolne" anchor={pts[0] ? [pts[0][0] + 22, pts[0][1] - 14] : [x2, cy - r2 * s - 16]}>
        {pts.map((p, i) => (
          <circle key={i} cx={p[0]} cy={p[1]} r={6.5} fill={P.accent} stroke="#0b0a1c" strokeWidth={2} />
        ))}
      </SvgPart>

      {/* ── oś d z progami ── */}
      <SvgPart id="os-d" anchor={[ax1 - 6, ay - 26]}>
        <g pointerEvents="none" fontFamily={FONT}>
          {/* strefy */}
          {lo > EPS && <line x1={X(0)} y1={ay} x2={X(lo)} y2={ay} stroke={zoneCol(0)} strokeWidth={8} strokeLinecap="butt" />}
          <line x1={X(lo)} y1={ay} x2={X(hi)} y2={ay} stroke={zoneCol(2)} strokeWidth={8} />
          {hi < dmax && <line x1={X(hi)} y1={ay} x2={X(dmax)} y2={ay} stroke={zoneCol(4)} strokeWidth={8} />}
          {ticks.map((t) => (
            <g key={t}>
              <line x1={X(t)} y1={ay + 6} x2={X(t)} y2={ay + 11} stroke={P.muted} strokeWidth={1.2} />
              {(!narrow || t % 2 === 0) && (
                <text x={X(t)} y={ay + 25} textAnchor="middle" fontSize={narrow ? 12 : 13} fill={P.dim}>
                  {t}
                </text>
              )}
            </g>
          ))}
          <text x={ax0} y={ay - 30} fontSize={narrow ? 12.5 : 13} fill={P.muted}>
            odległość środków d
          </text>
        </g>
      </SvgPart>
      <SvgPart id="progi" anchor={[X(hi) + 18, ay - 34]}>
        <g pointerEvents="none" fontFamily={FONT}>
          {[
            { v: lo, z: 1, t: `|r₁ − r₂| = ${liczba(lo)}`, anchor: "end" as const },
            { v: hi, z: 3, t: `r₁ + r₂ = ${liczba(hi)}`, anchor: "start" as const },
          ].map((p) =>
            p.v <= dmax + EPS && !(p.z === 1 && lo < EPS) ? (
              <g key={p.z}>
                <circle cx={X(p.v)} cy={ay} r={7} fill="#0b0a1c" stroke={strefa === p.z ? P.accent : P.text} strokeWidth={2.4} />
                <text
                  x={X(p.v) + (p.anchor === "end" ? 6 : -6)}
                  y={ay - 14}
                  textAnchor={p.anchor}
                  fontSize={narrow ? 12.5 : 14}
                  fontWeight={600}
                  fill={strefa === p.z ? P.accent : P.text}
                >
                  {p.t}
                </text>
              </g>
            ) : null,
          )}
        </g>
      </SvgPart>
      {/* znacznik bieżącego d */}
      <g pointerEvents="none">
        <path d={`M${X(d)},${ay + 4} l-7,12 l14,0 Z`} fill={P.accent} />
      </g>
    </>
  );
}

/* ───────────────────────── prosta i okrąg ───────────────────────── */

function Prosta({ W, H, narrow }: { W: number; H: number; narrow: boolean }) {
  const scene = useScene();
  const rT = Math.max(1, Number(useSceneValue("r", 4)) || 4);
  const dT = Math.max(0, Number(useSceneValue("d", 6)) || 0);
  const [r, d] = useTween([rT, dT], 8, scene.motion > 0) as [number, number];
  const fs = narrow ? 14 : 15;
  const [nazwa, pkt] = dT > rT + EPS ? ["prosta rozłączna z okręgiem", 0] : Math.abs(dT - rT) < EPS ? ["prosta styczna do okręgu", 1] : ["prosta sieczna okręgu", 2];

  const top = narrow ? 60 : 70;
  // skala stała dla r ≤ 6 i d ≤ 8: pionowo od −r do d
  const s = Math.min((H - top - 30) / (Math.max(rT, 6) + Math.max(dT, 8)), (W - 40) / (2 * Math.max(rT, 6)));
  const cx = W / 2;
  const cy = top + 14 + Math.max(rT, 6) * s;
  const yL = cy + d * s;
  const h = d < r ? Math.sqrt(r * r - d * d) : 0;
  return (
    <>
      <SvgPart id="polozenie" anchor={[W - 22, narrow ? 22 : 26]}>
        <g fontFamily={FONT} pointerEvents="none">
          <text x={14} y={narrow ? 24 : 28} fontSize={narrow ? 15.5 : 18} fontWeight={700} fill={P.accent}>
            {nazwa}
          </text>
          <text x={14} y={narrow ? 46 : 52} fontSize={fs} fill={P.muted}>
            {`${odmianaPunktow(pkt)} · d ${dT > rT + EPS ? ">" : pkt === 1 ? "=" : "<"} r (${liczba(dT)} i ${liczba(rT)})`}
          </text>
        </g>
      </SvgPart>
      <SvgPart id="okrag-1" anchor={[cx - r * s * 0.71 - 6, cy - r * s * 0.71 - 6]}>
        <circle cx={cx} cy={cy} r={r * s} fill={P.y} fillOpacity={0.06} stroke={P.y} strokeWidth={2.6} />
        <circle cx={cx} cy={cy} r={4} fill={P.text} />
        <line x1={cx} y1={cy} x2={cx - r * s} y2={cy} stroke={P.y} strokeWidth={1.4} strokeDasharray="4 4" />
        <Label x={cx - (r * s) / 2} y={cy - 12} size={fs} color={P.y}>
          {`r = ${liczba(rT)}`}
        </Label>
      </SvgPart>
      <SvgPart id="prosta" anchor={[W - 30, yL - 22]}>
        <line x1={10} y1={yL} x2={W - 10} y2={yL} stroke={P.x} strokeWidth={2.6} />
      </SvgPart>
      <SvgPart id="odleglosc" anchor={[cx + 40, (cy + yL) / 2]}>
        <line x1={cx} y1={cy} x2={cx} y2={yL} stroke={P.text} strokeWidth={2} strokeDasharray={d > 0 ? undefined : "0"} />
        <Label x={cx + 10} y={(cy + yL) / 2} size={fs} color={P.text} anchor="start">
          {`d = ${liczba(dT)}`}
        </Label>
      </SvgPart>
      <SvgPart id="punkty-wspolne" anchor={[cx + h * s + 24, yL + 20]}>
        {pkt > 0 &&
          (pkt === 1 ? [0] : [-h, h]).map((x, i) => <circle key={i} cx={cx + x * s} cy={yL} r={6.5} fill={P.accent} stroke="#0b0a1c" strokeWidth={2} />)}
      </SvgPart>
    </>
  );
}

export default function DwaOkregi() {
  const tryb = String(useSceneValue("tryb", "okregi"));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const H = size.w && size.w < 440 ? 380 : 440;
  const W = viewWidth(size, H, 330, 900);
  const narrow = W < 460;
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Wzajemne położenie okręgów">
      {tryb === "prosta" ? <Prosta W={W} H={H} narrow={narrow} /> : <Okregi W={W} H={H} narrow={narrow} />}
    </SvgStage>
  );
}
