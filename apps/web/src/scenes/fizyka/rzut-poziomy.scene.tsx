/**
 * Rzut poziomy krok po kroku (SVG, bez three.js). zespół: F1a – fizyka LO kl. 1, zakres rozszerzony,
 * lekcja „Ruchy złożone, składanie prędkości i rzut poziomy”.
 *
 * Widok z boku. Skala w metrach jest jednakowa w poziomie i w pionie, więc kąt wektora prędkości jest prawdziwy.
 * Dron leci poziomo na wysokości H z prędkością v₀ i w chwili t = 0 (nad punktem x = 0) uwalnia paczkę B.
 * W tej samej chwili tuż obok, z tej samej wysokości, zaczyna swobodnie spadać paczka A (bez prędkości poziomej).
 * Model: bez oporu powietrza, g stałe (domyślnie 10 m/s²): x = v₀t, y = H − ½gt², v_x = v₀, v_y = −gt.
 * Zdjęcie stroboskopowe co `dt` (domyślnie 0,4 s): paczki A i B są w każdej chwili na tej samej wysokości
 * (przerywana pozioma kreska), w pionie odstępy rosną (0,8; 2,4; 4,0; … m), w poziomie są równe (v₀·dt),
 * a dron cały czas jest nad paczką B. Wektory prędkości mają własną skalę (px na m/s, stałą między krokami).
 *
 * Elementy (id → YAML `parts`): "dron", "paczka", "spadek", "tor", "slady", "predkosc", "skladowe", "zasieg", "liczby".
 * Klucze stanu (`params` / `state` / `controls`):
 *   v0 (15)        – prędkość drona = prędkość początkowa paczki, m/s (1–40),
 *   H (20)         – wysokość lotu, m (1–60),
 *   g (10)         – przyspieszenie ziemskie, m/s²,
 *   dt (0.4)       – odstęp zdjęć stroboskopowych, s,
 *   spadek (true)  – paczka A spadająca swobodnie obok (porównanie),
 *   slady (true)   – zdjęcie stroboskopowe co dt (paczki A i B, znaczniki na ziemi),
 *   wektory ("teraz") – "brak" | "teraz" (v i składowe w bieżącej chwili) | "co-chwile" (także w każdym zdjęciu),
 *   do (0)         – zatrzymaj lot w tej chwili, s (0 = aż do uderzenia o ziemię),
 *   xmax (40), ymax (22) – zakres rysunku w metrach (stała skala między krokami).
 * Przycisk w scenie: „rzuć” – lot (film zwolniony 2 razy), w trakcie „pauza”, po pauzie „dalej”.
 * Przy ograniczeniu ruchu scena od razu pokazuje stan końcowy.
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { F, FONT, clamp, fmt } from "./svg-wspolne";
import { Btn, runLabel, useRun, type Pt } from "./dzialo-newtona-wspolne";
import { Napisy, Wektor, type Napis } from "./zakret-i-sila-dosrodkowa-wspolne";
import { useStage } from "./wozek-sily-wspolne";

/** ile razy film jest wolniejszy od prawdziwego lotu */
const SLOW = 2;
/** paczka A spada tuż obok punktu wyrzutu (m), żeby nie zasłaniała paczki B na starcie */
const XA = -1.6;

const C_V = F.minus; // prędkość
const C_VX = F.mint; // składowa pozioma
const C_VY = F.violet; // składowa pionowa

/** liczba po polsku z prawdziwym minusem */
const n = (x: number, d = 1) => fmt(Math.abs(x) < 0.5 * 10 ** -d ? 0 : x, d).replace("-", "−");

export default function RzutPoziomy() {
  const scene = useScene();
  const { ref, W, H } = useStage(300, 320, 820);
  const motion = scene.motion > 0;

  const v0 = clamp(Number(useSceneValue("v0", 15)) || 15, 1, 40);
  const Hm = clamp(Number(useSceneValue("H", 20)) || 20, 1, 60);
  const g = clamp(Number(useSceneValue("g", 10)) || 10, 1, 30);
  const dt = clamp(Number(useSceneValue("dt", 0.4)) || 0.4, 0.1, 2);
  const spadek = !!useSceneValue("spadek", true);
  const slady = !!useSceneValue("slady", true);
  const wektory = String(useSceneValue("wektory", "teraz"));
  const doT = Math.max(0, Number(useSceneValue("do", 0)) || 0);
  const xmax = Math.max(5, Number(useSceneValue("xmax", 40)) || 40);
  const ymax = Math.max(Hm + 2, Number(useSceneValue("ymax", 22)) || 22);

  const tl = Math.sqrt((2 * Hm) / g);
  const tEnd = doT > 0 ? Math.min(doT, tl) : tl;
  const dur = Math.max(0.6, tEnd * SLOW);
  const run = useRun(`${v0}|${Hm}|${g}|${tEnd}|${scene.step}`, dur, motion);
  const btn = runLabel(run, dur, "rzuć");
  const t = Math.min(tEnd, run.t / SLOW);
  const ladunek = t >= tl - 1e-6;

  // ── układ: na górze przycisk, niżej rysunek, pod ziemią pas na strzałki prędkości, na dole liczby ──
  const wide = W >= 480;
  const kv = wide ? 3 : 2.1; // px na 1 m/s
  const L = 36;
  const R = 12;
  const top = wide ? 58 : 64;
  const pas = Math.round(22 * kv) + 6; // tyle mogą sięgać strzałki pod ziemię (v_y do ok. 20 m/s)
  const gap = wide ? 23 : 20;
  const tekst = 3 * gap + 12;
  const xmin = -4;
  const s = Math.max(2, Math.min((W - R - L) / (xmax - xmin), (H - top - pas - tekst) / ymax));
  const ground = top + ymax * s;
  const X = (x: number) => L + (x - xmin) * s;
  const Y = (y: number) => ground - y * s;
  const P = (x: number, y: number): Pt => ({ x: X(x), y: Y(y) });
  const py0 = ground + pas + (wide ? 18 : 14);

  const stan = (tt: number) => ({ x: v0 * tt, y: Math.max(0, Hm - 0.5 * g * tt * tt), vx: v0, vy: -g * tt });
  const B = stan(t);
  const Bp = P(B.x, B.y);
  const Ap = P(XA, B.y);
  const v = Math.hypot(B.vx, B.vy);
  const alfa = (Math.atan2(-B.vy, B.vx) * 180) / Math.PI;
  const Z = v0 * tl;

  /** tor paczki B od t = 0 do t1 */
  const torD = (t1: number) => {
    let d = "";
    const N = 60;
    for (let i = 0; i <= N; i++) {
      const q = stan((t1 * i) / N);
      d += `${i ? "L" : "M"}${X(q.x).toFixed(1)},${Y(q.y).toFixed(1)} `;
    }
    return d;
  };

  // chwile zdjęć stroboskopowych do bieżącej chwili
  const chwile: number[] = [];
  for (let k = 0; k * dt <= t + 1e-9; k++) chwile.push(k * dt);

  // podziałki
  const krokX = xmax > 60 ? 10 : 5;
  const ticksX: number[] = [];
  for (let x = 0; x <= xmax + 1e-9; x += krokX) ticksX.push(x);
  const ticksY: number[] = [];
  for (let y = 5; y <= ymax - 1; y += 5) ticksY.push(y);

  /** składowe prędkości (i – w zdjęciach – sama prędkość) zaczepione w punkcie p */
  const strzalki = (p: Pt, vx: number, vy: number, cienkie: boolean) => {
    const w = cienkie ? 2 : 3.2;
    const vxTo = { x: p.x + vx * kv, y: p.y };
    const vyTo = { x: p.x, y: p.y - vy * kv };
    const vTo = { x: p.x + vx * kv, y: p.y - vy * kv };
    return (
      <g opacity={cienkie ? 0.7 : 1}>
        {!cienkie && Math.abs(vy) * kv > 6 && (
          <path d={`M${vxTo.x},${vxTo.y} L${vTo.x},${vTo.y} L${vyTo.x},${vyTo.y}`} fill="none" stroke={F.muted} strokeWidth={1} strokeDasharray="4 4" />
        )}
        <Wektor from={p} to={vxTo} color={C_VX} width={w} label={cienkie ? undefined : "v_x"} size={14} dy={-15} dx={-4} />
        <Wektor from={p} to={vyTo} color={C_VY} width={w} label={cienkie ? undefined : "v_y"} size={14} dx={-10} dy={-6} />
        {cienkie && <Wektor from={p} to={vTo} color={C_V} width={2} />}
      </g>
    );
  };

  // ── napisy ──
  const sz = wide ? 14.5 : 13.5;
  const kol1: Napis[] = ladunek
    ? [
        { t: `t_l = √(2H/g) = ${n(tl, 2)} s`, b: true },
        { t: `Z = v_0 · t_l = ${n(Z, 1)} m`, c: F.accent, b: true },
        { t: `H = ${n(Hm, 0)} m,  g = ${n(g, g % 1 ? 2 : 0)} m/s²`, c: F.muted },
      ]
    : [
        { t: `t = ${n(t, 2)} s`, b: true },
        { t: `x = v_0t = ${n(B.x, 1)} m` },
        { t: `y = H − ½gt² = ${n(B.y, 1)} m` },
      ];
  const kol2: Napis[] = [
    { t: `v_x = v_0 = ${n(B.vx, 1)} m/s`, c: C_VX },
    { t: `v_y = −gt = ${n(B.vy, 1)} m/s`, c: C_VY },
    { t: `v = ${n(v, 1)} m/s,  α = ${n(alfa, 1)}°`, c: C_V, b: ladunek },
  ];
  const waskie: Napis[] = [
    ladunek
      ? { t: `t_l = ${n(tl, 2)} s,  Z = ${n(Z, 1)} m`, b: true, c: F.accent }
      : { t: `t = ${n(t, 2)} s,  x = ${n(B.x, 1)} m,  y = ${n(B.y, 1)} m`, b: true },
    { t: `v_x = ${n(B.vx, 1)} m/s,  v_y = ${n(B.vy, 1)} m/s` },
    { t: `v = ${n(v, 1)} m/s,  α = ${n(alfa, 1)}°`, c: C_V },
  ];

  const dronX = X(B.x);
  const dronY = Y(Hm) - 16;
  // łuk kąta uderzenia (pod ziemią, między poziomem a wektorem prędkości)
  const aRad = (alfa * Math.PI) / 180;
  const rk = 26;

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Rzut poziomy: paczka zrzucona z lecącego drona i paczka spadająca swobodnie">
      {/* ── ziemia, podziałki, pion przez punkt wyrzutu ── */}
      <g fontFamily={FONT} pointerEvents="none">
        <rect x={X(xmin)} y={ground} width={X(xmax) - X(xmin) + 6} height={pas} fill="rgba(255,255,255,0.04)" />
        <line x1={X(xmin)} y1={ground} x2={X(xmax) + 6} y2={ground} stroke={F.muted} strokeWidth={1.6} />
        {ticksX.map((x, i) => (
          <g key={`x${x}`}>
            <line x1={X(x)} y1={ground} x2={X(x)} y2={ground + 5} stroke={F.muted} />
            {(wide || i % 2 === 0 || i === ticksX.length - 1) && !(ladunek && wektory !== "brak" && X(x) > X(Z) - 16) && (
              <text x={X(x)} y={ground + 19} textAnchor={i === ticksX.length - 1 ? "end" : "middle"} fontSize={13} fill={F.muted}>
                {i === ticksX.length - 1 ? `${x} m` : String(x)}
              </text>
            )}
          </g>
        ))}
        <line x1={L - 6} y1={ground} x2={L - 6} y2={Y(ymax - 1)} stroke={F.dim} strokeWidth={1} />
        {ticksY.map((y) => (
          <g key={`y${y}`}>
            <line x1={L - 10} y1={Y(y)} x2={L - 6} y2={Y(y)} stroke={F.muted} />
            <text x={L - 12} y={Y(y) + 4.5} textAnchor="end" fontSize={13} fill={F.muted}>
              {y}
            </text>
          </g>
        ))}
        <text x={L - 30} y={Y(ymax - 1) - 10} fontSize={13} fill={F.muted}>
          y [m]
        </text>
        <line x1={X(0)} y1={ground} x2={X(0)} y2={Y(Hm)} stroke={F.dim} strokeWidth={1} strokeDasharray="3 5" />
        <text x={X(0) + 6} y={Y(Hm / 2) + 5} fontSize={13} fill={F.muted} stroke={F.ink} strokeWidth={3} paintOrder="stroke">
          {`H = ${n(Hm, 0)} m`}
        </text>
      </g>

      {/* ── tor paczki B ── */}
      <SvgPart id="tor" anchor={[X(Z * 0.75), Y(Hm - 0.5 * g * (0.75 * tl) ** 2) - 20]}>
        <path d={torD(tl)} fill="none" stroke={F.dim} strokeWidth={1.4} strokeDasharray="5 6" />
        <path d={torD(t)} fill="none" stroke={F.accent} strokeWidth={2.4} strokeLinecap="round" opacity={0.7} />
      </SvgPart>

      {/* ── zdjęcie stroboskopowe ── */}
      {slady && (
        <SvgPart id="slady" anchor={[X(v0 * dt * 1.5), ground - 18]}>
          {chwile.map((tk, i) => {
            const q = stan(tk);
            return (
              <g key={i}>
                {spadek && <line x1={X(XA)} y1={Y(q.y)} x2={X(q.x)} y2={Y(q.y)} stroke={F.muted} strokeWidth={1} strokeDasharray="2 5" opacity={0.7} />}
                <line x1={X(q.x)} y1={ground - 6} x2={X(q.x)} y2={ground + 6} stroke={F.accent} strokeWidth={2} opacity={0.85} />
                <rect x={X(q.x) - 5} y={Y(q.y) - 5} width={10} height={10} rx={2} fill="none" stroke={F.accent} strokeWidth={1.4} opacity={0.6} />
                {spadek && <circle cx={X(XA)} cy={Y(q.y)} r={5} fill="none" stroke={C_VY} strokeWidth={1.4} opacity={0.75} />}
                {wektory === "co-chwile" && tk < t - 1e-6 && strzalki(P(q.x, q.y), q.vx, q.vy, true)}
              </g>
            );
          })}
        </SvgPart>
      )}

      {/* ── paczka A: spadek swobodny obok ── */}
      {spadek && (
        <SvgPart id="spadek" anchor={[Ap.x - 20, Ap.y + 20]}>
          <circle cx={Ap.x} cy={Ap.y} r={7} fill={C_VY} />
          <text x={Ap.x - 11} y={Ap.y + 5} textAnchor="end" fontSize={14} fontWeight={700} fill={C_VY} fontFamily={FONT} stroke={F.ink} strokeWidth={3} paintOrder="stroke">
            A
          </text>
        </SvgPart>
      )}

      {/* ── zasięg i kąt uderzenia ── */}
      {ladunek && (
        <SvgPart id="zasieg" anchor={[X(Z / 2), ground - 40]}>
          <g fontFamily={FONT}>
            <path d={`M${X(0)},${ground - 8} L${X(0)},${ground - 14} L${X(Z)},${ground - 14} L${X(Z)},${ground - 8}`} fill="none" stroke={F.accent} strokeWidth={1.6} />
            <text x={X(Z / 2)} y={ground - 20} textAnchor="middle" fontSize={14} fontWeight={700} fill={F.accent} stroke={F.ink} strokeWidth={3} paintOrder="stroke">
              {`Z = ${n(Z, 1)} m`}
            </text>
            {wektory !== "brak" && (
              <>
                <path
                  d={`M${Bp.x + rk},${Bp.y} A${rk},${rk} 0 0 1 ${Bp.x + rk * Math.cos(aRad)},${Bp.y + rk * Math.sin(aRad)}`}
                  fill="none"
                  stroke={F.text}
                  strokeWidth={1.4}
                />
                <text x={Bp.x + (rk + 12) * Math.cos(aRad / 2)} y={Bp.y + (rk + 12) * Math.sin(aRad / 2) + 5} fontSize={14} fontWeight={700} fill={F.text} stroke={F.ink} strokeWidth={3} paintOrder="stroke">
                  α
                </text>
              </>
            )}
          </g>
        </SvgPart>
      )}

      {/* ── dron ── */}
      <SvgPart id="dron" anchor={[dronX + 34, dronY - 4]}>
        <g transform={`translate(${dronX.toFixed(1)} ${dronY.toFixed(1)})`}>
          <line x1={-22} y1={-7} x2={22} y2={-7} stroke={F.metal} strokeWidth={2} />
          <ellipse cx={-22} cy={-9} rx={10} ry={2.4} fill={F.metal} opacity={0.7} />
          <ellipse cx={22} cy={-9} rx={10} ry={2.4} fill={F.metal} opacity={0.7} />
          <rect x={-12} y={-6} width={24} height={10} rx={4} fill="#3a4170" stroke={F.metal} strokeWidth={1.2} />
          {t <= 0.02 && <line x1={0} y1={4} x2={0} y2={9} stroke={F.metal} strokeWidth={1.4} />}
        </g>
      </SvgPart>

      {/* ── paczka B ── */}
      <SvgPart id="paczka" anchor={[Bp.x + 20, Bp.y + 20]}>
        <rect x={Bp.x - 7} y={Bp.y - 7} width={14} height={14} rx={3} fill={F.accent} />
        {t > 0.15 && !ladunek && (
          <text x={Bp.x - 11} y={Bp.y - 9} textAnchor="end" fontSize={14} fontWeight={700} fill={F.accent} fontFamily={FONT} stroke={F.ink} strokeWidth={3} paintOrder="stroke">
            B
          </text>
        )}
      </SvgPart>

      {/* ── prędkość w bieżącej chwili ── */}
      {wektory !== "brak" && (
        <>
          <SvgPart id="skladowe">{strzalki(Bp, B.vx, B.vy, false)}</SvgPart>
          <SvgPart id="predkosc" anchor={[Bp.x + B.vx * kv + 16, Bp.y - B.vy * kv + 4]}>
            <Wektor from={Bp} to={{ x: Bp.x + B.vx * kv, y: Bp.y - B.vy * kv }} color={C_V} width={3.6} label="v" size={15} />
          </SvgPart>
        </>
      )}

      {/* ── liczby ── */}
      <SvgPart id="liczby" anchor={[W - 26, py0 - 10]}>
        {wide ? (
          <>
            <Napisy x={16} y={py0} lines={kol1} size={sz} gap={gap} />
            <Napisy x={Math.max(262, W * 0.5)} y={py0} lines={kol2} size={sz} gap={gap} />
          </>
        ) : (
          <Napisy x={10} y={py0} lines={waskie} size={sz} gap={gap} />
        )}
      </SvgPart>
      <Btn x={W - (wide ? 136 : 118)} y={6} w={wide ? 124 : 110} label={btn.label} icon={btn.icon} on={run.toggle} />
    </SvgStage>
  );
}
