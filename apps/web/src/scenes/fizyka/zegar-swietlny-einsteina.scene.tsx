/**
 * Zegar świetlny Einsteina – skąd z twierdzenia Pitagorasa bierze się dylatacja czasu (scena SVG, bez three.js).
 * zespół: F3
 *
 * Dwa widoki tego samego tyknięcia (przelot błysku od lustra na podłodze do lustra na suficie):
 *   u góry – w wagonie: błysk biegnie pionowo, droga c·Δt₀ = h,
 *   u dołu – z peronu: wagon jedzie w prawo, błysk biegnie po przeciwprostokątnej c·Δt, a lustro odjeżdża o v·Δt.
 * Obok stoi taki sam zegar na peronie – w czasie jednego tyknięcia zegara w wagonie tyka on γ razy.
 *
 * Elementy (id → YAML `parts`): zegar-wagon, zegar-peron, tor-ukosny, trojkat, wagon, gamma.
 * Wartości z `controls`/`state`:
 *   v        – prędkość wagonu jako ułamek c, 0–0,95 (domyślnie 0,6)
 *   trojkat  – podpisy boków trójkąta i rachunek z Pitagorasa (domyślnie true)
 *   dlugosc  – pokaż skrócenie długości: obrys wagonu w spoczynku i L = L₀/γ (domyślnie false)
 *
 * Model (wszystko liczone, nic „na oko”): h = c·Δt₀ = 3 m, czyli Δt₀ = 10 ns; γ = 1/√(1 − v²/c²);
 * Δt = γ·Δt₀; przesunięcie lustra v·Δt = (v/c)·γ·h; droga błysku c·Δt = γ·h; długość wagonu L = L₀/γ (L₀ = 12 m).
 * Rysunek zachowuje skalę (te same metry w pionie i w poziomie). Animacja jest zwolniona: jedno tyknięcie trwa
 * na ekranie 1,8 s · γ.
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { Btn, Lines, Strzalka, runLabel, useRun, type Linia } from "./dzialo-newtona-wspolne";
import { F, FONT, clamp, fmt, useElementSize, viewWidth } from "./svg-wspolne";

/**
 * Kadr sceny: na telefonie (płótno węższe niż 480 px) viewBox ma stałą szerokość 380 i wysokość dobraną
 * do płótna (ok. 400), żeby napisy nie malały; poza tym wysokość 520 i szerokość 380–900.
 */
function useKadr() {
  const [ref, size] = useElementSize<SVGSVGElement>();
  const tel = size.w > 0 && size.w < 480;
  const H = tel ? clamp(Math.round((380 * size.h) / size.w), 380, 520) : 520;
  const W = tel ? 380 : viewWidth(size, 520, 380, 900);
  return { ref, W, H };
}
/** wysokość zegara, m (= c·Δt₀) */
const H_M = 3;
/** czas własny jednego tyknięcia, ns */
const DT0 = 10;
/** długość wagonu w spoczynku, m */
const L0 = 12;

function Lustro({ x, y, w }: { x: number; y: number; w: number }) {
  return <rect x={x - w / 2} y={y - 2.5} width={w} height={5} rx={2} fill={F.metal} />;
}

function Blysk({ x, y }: { x: number; y: number }) {
  return (
    <>
      <circle cx={x} cy={y} r={9} fill={F.light} opacity={0.22} />
      <circle cx={x} cy={y} r={4.5} fill={F.light} />
    </>
  );
}

function Wagon({ x, yTop, w, h, dashed }: { x: number; yTop: number; w: number; h: number; dashed?: boolean }) {
  return (
    <>
      <rect
        x={x}
        y={yTop - 8}
        width={w}
        height={h + 16}
        rx={8}
        fill={dashed ? "none" : F.panel}
        stroke={dashed ? F.dim : F.metal}
        strokeWidth={dashed ? 1.2 : 1.8}
        strokeDasharray={dashed ? "5 5" : undefined}
      />
      {!dashed && (
        <>
          <circle cx={x + Math.min(18, w * 0.25)} cy={yTop + h + 13} r={5} fill={F.dim} />
          <circle cx={x + w - Math.min(18, w * 0.25)} cy={yTop + h + 13} r={5} fill={F.dim} />
        </>
      )}
    </>
  );
}

export default function ZegarSwietlnyEinsteina() {
  const scene = useScene();
  const vIn = useSceneValue("v", 0.6);
  const trojkat = useSceneValue<unknown>("trojkat", true) === true;
  const dlugosc = useSceneValue<unknown>("dlugosc", false) === true;
  const { ref: svgRef, W, H } = useKadr();
  const tel = H < 450;

  const beta = clamp(Number(vIn) || 0, 0, 0.95);
  const gamma = 1 / Math.sqrt(1 - beta * beta);
  const dt = gamma * DT0;
  const przesM = beta * gamma * H_M;
  const drogaM = gamma * H_M;
  const Lm = L0 / gamma;

  const dur = 1.8 * gamma;
  const run = useRun(`${beta}`, dur, scene.motion !== 0);
  const p = dur > 0 ? run.t / dur : 1;

  const waski = W < 640;
  const x0 = 16;
  const A = waski ? W - 32 : W - 300;
  const s = Math.min(30, (A - 56) / 13.2);
  const h = H_M * s;

  // widok w wagonie
  const top1 = tel ? 34 : 44;
  const xw1 = x0 + 46;
  const xm1 = xw1 + (L0 * s) / 2;
  // widok z peronu
  const top2 = top1 + h + (tel ? 62 : 84);
  const floor2 = top2 + h;
  const xp = x0 + 18; // zegar na peronie
  const xw = x0 + 46; // lewy brzeg wagonu w chwili startu
  const Lpx = Lm * s;
  const przes = przesM * s;
  const xm0 = xw + Lpx / 2;
  const xmNow = xm0 + p * przes;

  // zegar na peronie: liczba przelotów błysku w czasie p·Δt
  const q = p * gamma;
  const fr = q % 2;
  const wys = fr <= 1 ? fr : 2 - fr;

  const btn = runLabel(run, dur, "puść błysk");
  const yBtn = floor2 + (tel ? 46 : 50);

  const liczby: Linia[] = [
    { t: `v = ${fmt(beta, 2)} c`, c: F.cold, b: true },
    { t: `w wagonie: Δt₀ = ${fmt(DT0, 1)} ns`, c: F.text },
    { t: `na peronie: Δt = γ·Δt₀ = ${fmt(dt, 1)} ns`, c: F.text },
  ];
  const pit: Linia[] = trojkat
    ? [
        { t: "(c·Δt)² = (c·Δt₀)² + (v·Δt)²", c: F.muted },
        { t: `${fmt(drogaM * drogaM, 1)} = ${fmt(H_M * H_M, 1)} + ${fmt(przesM * przesM, 1)}  (m²)`, c: F.muted },
      ]
    : [];
  const dl: Linia[] = dlugosc ? [{ t: `wagon: L = L₀/γ = ${fmt(L0, 0)} m / ${fmt(gamma, 2)} = ${fmt(Lm, 1)} m`, c: F.text }] : [];

  const xT = waski ? x0 + 4 : W - 280;
  const yT = waski ? yBtn + (tel ? 62 : 66) : top1 + 6;
  const kompakt: Linia[] = [
    { t: `v = ${fmt(beta, 2)} c,  Δt = γ·Δt₀ = ${fmt(dt, 1)} ns`, c: F.text },
    ...(dlugosc ? dl : pit.slice(1)),
  ];
  const fs = waski ? 14.5 : 15.5;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Zegar świetlny w wagonie widziany z wagonu i z peronu">
      {/* ───── widok w wagonie ───── */}
      <text x={x0} y={tel ? 16 : 22} fontSize={fs} fontWeight={600} fill={F.muted} fontFamily={FONT}>
        W wagonie: błysk biegnie pionowo
      </text>
      <Wagon x={xw1} yTop={top1} w={L0 * s} h={h} />
      <SvgPart id="zegar-wagon" anchor={[xm1 + 34, top1 + h / 2]}>
        <rect x={xm1 - 26} y={top1 - 6} width={52} height={h + 12} fill="transparent" />
        <Lustro x={xm1} y={top1} w={36} />
        <Lustro x={xm1} y={top1 + h} w={36} />
        <line x1={xm1} y1={top1 + h} x2={xm1} y2={top1 + h - p * h} stroke={F.light} strokeWidth={2.5} strokeLinecap="round" />
        <Blysk x={xm1} y={top1 + h - p * h} />
        <text x={xm1 - 14} y={top1 + h / 2 + 5} textAnchor="end" fontSize={fs} fill={F.light} fontFamily={FONT}>
          {`c·Δt₀ = ${fmt(H_M, 0)} m`}
        </text>
      </SvgPart>

      {/* ───── widok z peronu ───── */}
      <text x={x0} y={top2 - (tel ? 22 : 36)} fontSize={fs} fontWeight={600} fill={F.muted} fontFamily={FONT}>
        Z peronu: wagon jedzie w prawo
      </text>
      <line x1={x0} y1={floor2 + 20} x2={x0 + A} y2={floor2 + 20} stroke={F.line} strokeWidth={2} />

      <SvgPart id="zegar-peron" anchor={[xp, top2 - 16]}>
        <rect x={xp - 14} y={top2 - 6} width={28} height={h + 12} fill="transparent" />
        <Lustro x={xp} y={top2} w={22} />
        <Lustro x={xp} y={floor2} w={22} />
        <line x1={xp} y1={floor2} x2={xp} y2={top2} stroke={F.light} strokeWidth={1} opacity={0.35} />
        <Blysk x={xp} y={floor2 - wys * h} />
      </SvgPart>

      <SvgPart id="wagon" anchor={[xw + p * przes + Lpx - 6, top2 - 8]}>
        {dlugosc && <Wagon x={xw} yTop={top2} w={L0 * s} h={h} dashed />}
        <Wagon x={xw + p * przes} yTop={top2} w={Lpx} h={h} />
        {beta > 0 && (
          <Strzalka from={{ x: xw + p * przes + Lpx + 6, y: top2 + h + 2 }} to={{ x: xw + p * przes + Lpx + 6 + 14 + 26 * beta, y: top2 + h + 2 }} color={F.cold} width={2.5} />
        )}
        {dlugosc && !tel && (
          <text x={xw + 4} y={top2 - 14} fontSize={fs - 1} fill={F.dim} fontFamily={FONT}>
            {`L₀ = ${fmt(L0, 0)} m (w spoczynku)`}
          </text>
        )}
      </SvgPart>

      <SvgPart id="tor-ukosny" anchor={[xm0 + przes / 2, top2 + h / 2 - 22]}>
        <Lustro x={xmNow} y={top2} w={30} />
        <Lustro x={xmNow} y={floor2} w={30} />
        <line x1={xm0} y1={floor2} x2={xm0 + p * przes} y2={floor2 - p * h} stroke={F.light} strokeWidth={2.5} strokeLinecap="round" />
        <Blysk x={xm0 + p * przes} y={floor2 - p * h} />
      </SvgPart>

      <SvgPart id="trojkat" anchor={[xm0 + przes + 20, floor2 - h / 2]}>
        {p >= 1 && beta > 0 && (
          <>
            <line x1={xm0} y1={floor2} x2={xm0 + przes} y2={floor2} stroke={F.cold} strokeWidth={2} strokeDasharray="6 4" />
            <line x1={xm0 + przes} y1={floor2} x2={xm0 + przes} y2={top2} stroke={F.light} strokeWidth={1.5} strokeDasharray="4 4" opacity={0.7} />
            <path d={`M${xm0 + przes - 9},${floor2} v-9 h9`} fill="none" stroke={F.muted} strokeWidth={1.2} />
          </>
        )}
        {trojkat && p >= 1 && (
          <>
            <text x={xm0 + przes / 2} y={floor2 + 38} textAnchor="middle" fontSize={fs} fill={F.cold} fontFamily={FONT}>
              {`v·Δt = ${fmt(przesM, 2)} m`}
            </text>
            <text
              x={clamp(xm0 + przes / 2 - 10, x0 + 96, x0 + A - 4)}
              y={top2 + h / 2 - 8}
              textAnchor="end"
              fontSize={fs}
              fontWeight={700}
              fill={F.light}
              fontFamily={FONT}
              paintOrder="stroke"
              stroke={F.ink}
              strokeWidth={4}
            >
              {`c·Δt = ${fmt(drogaM, 2)} m`}
            </text>
          </>
        )}
      </SvgPart>

      <Btn x={x0 + 2} y={yBtn} w={156} label={btn.label} icon={btn.icon} on={run.toggle} />
      <Lines
        x={x0 + 172}
        y={yBtn + 16}
        size={fs - 0.5}
        lines={[
          { t: `zegar w wagonie: ${fmt(p * DT0, 1)} ns`, c: F.muted },
          { t: `zegar na peronie: ${fmt(p * dt, 1)} ns`, c: F.muted },
        ]}
      />

      {/* ───── liczby ───── */}
      <SvgPart id="gamma">
        <rect x={xT - 6} y={yT - 18} width={waski ? W - 24 : 270} height={30} rx={8} fill="transparent" />
        <text x={xT} y={yT + 2} fontSize={fs + 2.5} fontWeight={700} fill={F.accent} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
          {`γ = 1/√(1 − v²/c²) = ${fmt(gamma, 2)}`}
        </text>
      </SvgPart>
      <Lines x={xT} y={yT + 26} size={fs} lines={tel ? kompakt : [...liczby, ...pit, ...dl]} />
    </SvgStage>
  );
}
