// zespół: flo3
/**
 * Efekt Dopplera (SVG, bez three.js) – widok z góry: źródło porusza się w prawo wzdłuż prostej, z obu stron stoją
 * obserwatorzy A (z tyłu) i B (z przodu).
 *
 * Każdy grzbiet fali (okrąg) rozchodzi się z prędkością fali v z punktu, w którym źródło BYŁO w chwili jego wysłania –
 * dlatego z przodu grzbiety leżą gęściej, a z tyłu rzadziej. Fala biegnie tak samo szybko w obie strony (prędkość
 * zależy od ośrodka, nie od ruchu źródła).
 *
 * Tryby (`rodzaj`):
 *   "dzwiek" – karetka z syreną f = 680 Hz w powietrzu (v = 340 m/s). Odczyty: częstotliwość słyszana przez
 *              nieruchomego obserwatora na linii ruchu: f' = f · v / (v ∓ u) (− z przodu, + z tyłu).
 *              Suwak `predkosc` (m/s) 0–240.
 *   "swiatlo" – gwiazda i jej widmo z liniami wodoru (Hα 656,3, Hβ 486,1, Hγ 434,0, Hδ 410,2 nm) oglądane przez A i B.
 *              Przesunięcie liczone wzorem relatywistycznym dla ruchu wzdłuż linii widzenia:
 *              λ' = λ · √((1 + β)/(1 − β)) gdy gwiazda się oddala (A), λ' = λ · √((1 − β)/(1 + β)) gdy się zbliża (B).
 *              Suwak `beta` = u/c, 0–0,3 – umownie ogromne prędkości, żeby przesunięcie było widać gołym okiem
 *              (gwiazdy w Galaktyce: zwykle dziesiątki–setki km/s, β ≈ 0,0001–0,001).
 * Umowne: odległości i prędkość fali na ekranie (ruch bardzo zwolniony), długość fali światła na rysunku
 *   (naprawdę ułamek mikrometra), barwy widma przybliżone.
 *
 * Elementy (id → YAML `parts`): "zrodlo", "grzbiety", "slady", "obserwator-a", "obserwator-b", "widmo-a", "widmo-b".
 * Klucze stanu (`controls` / `state` / `params`):
 *   rodzaj ("dzwiek" | "swiatlo"), domyślnie "dzwiek"
 *   predkosc – prędkość źródła dźwięku [m/s], 0–240, domyślnie 100
 *   beta – prędkość gwiazdy jako ułamek c, 0–0,3, domyślnie 0,15
 *   slady (bool, false) – kropki w miejscach, w których źródło wysłało kolejne grzbiety
 *   klamry (bool, true) – klamry długości fali z przodu i z tyłu źródła
 * Ruch: jeden przejazd źródła (przycisk w scenie: start / pauza / dalej), rusza sam po wejściu w krok i po zmianie
 * prędkości; przy ograniczeniu ruchu – zatrzymany kadr w połowie przejazdu.
 */
import { useId } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { Btn, runLabel, useRun } from "./dzialo-newtona-wspolne";
import { F, FONT, clamp, fmt, useElementSize, viewWidth } from "./svg-wspolne";

const H = 440;
const V_PX = 70; // prędkość fali na ekranie, px/s
const F0 = 680; // Hz
const BALMER = [656.3, 486.1, 434.0, 410.2];

/** Barwa światła o długości fali λ [nm] (przybliżenie), z przygaszeniem na krańcach widma. */
function barwa(l: number): string {
  let r = 0;
  let g = 0;
  let b = 0;
  if (l >= 380 && l < 440) {
    r = -(l - 440) / 60;
    b = 1;
  } else if (l < 490) {
    g = (l - 440) / 50;
    b = 1;
  } else if (l < 510) {
    g = 1;
    b = -(l - 510) / 20;
  } else if (l < 580) {
    r = (l - 510) / 70;
    g = 1;
  } else if (l < 645) {
    r = 1;
    g = -(l - 645) / 65;
  } else if (l <= 750) r = 1;
  let k = 1;
  if (l < 420) k = 0.3 + (0.7 * (l - 380)) / 40;
  else if (l > 700) k = 0.3 + (0.7 * (750 - l)) / 50;
  const c = (x: number) => Math.round(255 * Math.pow(clamp(x * k, 0, 1), 0.8));
  return `rgb(${c(r)},${c(g)},${c(b)})`;
}

function Klamra({ a, b, y }: { a: number; b: number; y: number }) {
  if (Math.abs(b - a) < 8) return null;
  return (
    <g style={{ pointerEvents: "none" }}>
      <line x1={a} y1={y - 6} x2={a} y2={y + 6} stroke={F.text} strokeWidth={1.4} />
      <line x1={b} y1={y - 6} x2={b} y2={y + 6} stroke={F.text} strokeWidth={1.4} />
      <line x1={a} y1={y} x2={b} y2={y} stroke={F.text} strokeWidth={1.6} />
      <text x={(a + b) / 2} y={y - 10} textAnchor="middle" fontFamily={FONT} fontSize={17} fontWeight={700} fill={F.text}>
        λ
      </text>
    </g>
  );
}

function Osoba({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g>
      <circle cx={x} cy={y - 14} r={7} fill={F.ink} stroke={F.text} strokeWidth={2} />
      <path d={`M${x - 9},${y + 12} Q${x},${y - 8} ${x + 9},${y + 12}`} fill={F.ink} stroke={F.text} strokeWidth={2} />
      <text x={x} y={y + 32} textAnchor="middle" fontFamily={FONT} fontSize={16} fontWeight={700} fill={F.text}>
        {label}
      </text>
    </g>
  );
}

function Widmo({ x, y, w, beta, zbliza, label, uid }: { x: number; y: number; w: number; beta: number; zbliza: boolean; label: string; uid: string }) {
  const k = zbliza ? Math.sqrt((1 - beta) / (1 + beta)) : Math.sqrt((1 + beta) / (1 - beta));
  const X = (l: number) => x + ((l - 380) / (750 - 380)) * w;
  const stops = [];
  for (let l = 380; l <= 750; l += 10) stops.push(l);
  const gid = `dop-widmo-${zbliza ? "b" : "a"}-${uid}`;
  return (
    <g>
      <defs>
        <linearGradient id={gid} x1={0} x2={1} y1={0} y2={0}>
          {stops.map((l) => (
            <stop key={l} offset={(l - 380) / 370} stopColor={barwa(l)} />
          ))}
        </linearGradient>
      </defs>
      <text x={x} y={y - 9} fontFamily={FONT} fontSize={14} fill={F.muted}>
        {label}
      </text>
      <rect x={x} y={y} width={w} height={22} rx={3} fill={`url(#${gid})`} />
      {BALMER.map((l0) => {
        const l = l0 * k;
        return (
          <g key={l0}>
            {/* położenie linii w laboratorium */}
            <line x1={X(l0)} y1={y - 4} x2={X(l0)} y2={y + 1} stroke={F.text} strokeWidth={1.6} />
            {l >= 380 && l <= 750 && <rect x={X(l) - 1.6} y={y} width={3.2} height={22} fill="#05040c" />}
          </g>
        );
      })}
    </g>
  );
}

export default function EfektDopplera() {
  const scene = useScene();
  const rodzaj = String(useSceneValue("rodzaj", "dzwiek")) === "swiatlo" ? "swiatlo" : "dzwiek";
  const uIn = clamp(Number(useSceneValue("predkosc", 100)) || 0, 0, 240);
  const betaIn = clamp(Number(useSceneValue("beta", 0.15)) || 0, 0, 0.3);
  const slady = !!useSceneValue("slady", false);
  const klamry = !!useSceneValue("klamry", true);
  const motion = scene.motion > 0;
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 380, 860);
  const narrow = W < 560;

  const swiatlo = rodzaj === "swiatlo";
  const ratio = swiatlo ? betaIn : uIn / 340; // u / v
  const uPx = ratio * V_PX;
  const lamPx = swiatlo ? 46 : 52;
  const P = lamPx / V_PX;
  const yRoad = swiatlo ? 168 : 236;
  const xStart = W * 0.3;
  const xEnd = W - 104;
  const dur = uPx > 0.5 ? clamp((xEnd - xStart) / uPx, 3, 14) : 10;
  const run = useRun(`${rodzaj}|${scene.step}|${swiatlo ? betaIn : uIn}`, dur, motion);
  const t = motion ? run.t : dur / 2;
  const btn = runLabel(run, dur, "jedź jeszcze raz");
  const xs = (tau: number) => xStart + uPx * tau;
  const S = { x: xs(t), y: yRoad };

  // grzbiety: wysłane w chwilach m·P (także „przed startem” – źródło nadjeżdżało z lewej)
  const Rmax = W + 120;
  const crests: { c: number; r: number }[] = [];
  for (let m = Math.floor(t / P); m > -400; m--) {
    const te = m * P;
    const r = V_PX * (t - te);
    if (r > Rmax) break;
    crests.push({ c: xs(te), r });
  }
  // przecięcia grzbietów z prostą ruchu: z przodu i z tyłu źródła
  const ahead = crests.map((q) => q.c + q.r).filter((x) => x > S.x + 1).sort((a, b) => a - b);
  const behind = crests.map((q) => q.c - q.r).filter((x) => x < S.x - 1).sort((a, b) => b - a);

  const xA = 26;
  const xB = W - 26;
  const kolor = swiatlo ? F.light : F.cold;

  const fB = (F0 * 340) / (340 - uIn);
  const fA = (F0 * 340) / (340 + uIn);

  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={
        swiatlo
          ? `Gwiazda porusza się z prędkością ${fmt(betaIn, 2)} c: linie widma przesunięte ku czerwieni dla obserwatora z tyłu i ku fioletowi dla obserwatora z przodu.`
          : `Karetka jedzie z prędkością ${Math.round(uIn)} m/s: obserwator z przodu słyszy ${Math.round(fB)} Hz, z tyłu ${Math.round(fA)} Hz.`
      }
    >
      <defs>
        <clipPath id={`dop-pole-${uid}`}>
          <rect x={0} y={56} width={W} height={swiatlo ? 214 : 320} />
        </clipPath>
      </defs>
      {/* prosta ruchu */}
      <line x1={0} y1={yRoad} x2={W} y2={yRoad} stroke={F.line} strokeWidth={swiatlo ? 1.4 : 26} strokeOpacity={swiatlo ? 1 : 0.6} />

      <SvgPart id="grzbiety" anchor={[S.x - 50, yRoad - 92]}>
        <g clipPath={`url(#dop-pole-${uid})`}>
          {crests.map((q, i) => (
            <circle key={i} cx={q.c} cy={yRoad} r={Math.max(0.1, q.r)} fill="none" stroke={kolor} strokeWidth={2.2} strokeOpacity={clamp(1.1 - q.r / (Rmax * 1.1), 0.3, 0.95)} />
          ))}
        </g>
      </SvgPart>
      {slady && (
        <SvgPart id="slady" anchor={[W * 0.3, yRoad + 40]}>
          {crests.map((q, i) =>
            q.c > -10 ? <circle key={i} cx={q.c} cy={yRoad} r={3.4} fill={F.accent} /> : null,
          )}
        </SvgPart>
      )}
      {/* klamry o jeden grzbiet dalej od źródła, żeby nie nachodziły na nie */}
      {klamry && ahead.length > 2 && behind.length > 2 && (
        <g>
          <Klamra a={ahead[1]!} b={ahead[2]!} y={yRoad - (swiatlo ? 22 : 30)} />
          <Klamra a={behind[2]!} b={behind[1]!} y={yRoad - (swiatlo ? 22 : 30)} />
        </g>
      )}

      <SvgPart id="zrodlo" anchor={[S.x, yRoad + (swiatlo ? 44 : 50)]}>
        {swiatlo ? (
          <>
            <circle cx={S.x} cy={S.y} r={15} fill={F.light} />
            <circle cx={S.x} cy={S.y} r={20} fill="none" stroke={F.light} strokeOpacity={0.4} strokeWidth={3} />
          </>
        ) : (
          <g>
            <rect x={S.x - 22} y={S.y - 11} width={44} height={22} rx={6} fill="#e9e7f5" />
            <rect x={S.x - 5} y={S.y - 15} width={10} height={6} rx={2} fill={F.minus} />
            <rect x={S.x - 2} y={S.y - 7} width={4} height={14} fill={F.plus} />
            <rect x={S.x - 7} y={S.y - 2} width={14} height={4} fill={F.plus} />
          </g>
        )}
        {uPx > 0.5 && (
          <g>
            <line x1={S.x + 26} y1={S.y} x2={S.x + 52} y2={S.y} stroke={F.accent} strokeWidth={3} strokeLinecap="round" />
            <path d={`M${S.x + 60},${S.y} L${S.x + 50},${S.y - 6} L${S.x + 50},${S.y + 6} Z`} fill={F.accent} />
          </g>
        )}
      </SvgPart>

      <SvgPart id="obserwator-a" anchor={[xA + 14, yRoad + 70]}>
        <Osoba x={xA} y={yRoad} label="A" />
      </SvgPart>
      <SvgPart id="obserwator-b" anchor={[xB - 14, yRoad + 70]}>
        <Osoba x={xB} y={yRoad} label="B" />
      </SvgPart>

      {swiatlo ? (
        <>
          <text x={14} y={26} fontFamily={FONT} fontSize={15} fontWeight={600} fill={F.text} style={{ fontVariantNumeric: "tabular-nums" }}>
            gwiazda: u = {fmt(betaIn, 2)} c {narrow ? "" : `(${fmt(betaIn * 300000, 0)} km/s)`}
          </text>
          <SvgPart id="widmo-a" anchor={[W - 30, 310]}>
            <Widmo x={16} y={308} w={W - 32} beta={betaIn} zbliza={false} label="A (z tyłu): gwiazda się oddala" uid={uid} />
          </SvgPart>
          <SvgPart id="widmo-b" anchor={[W - 30, 372]}>
            <Widmo x={16} y={370} w={W - 32} beta={betaIn} zbliza={true} label="B (z przodu): gwiazda się zbliża" uid={uid} />
          </SvgPart>
          <text x={16} y={H - 24} fontFamily={FONT} fontSize={13.5} fill={F.dim}>
            {narrow ? "kreski nad paskiem: linie w laboratorium" : "białe kreski nad paskiem: położenie tych samych linii w laboratorium"}
          </text>
        </>
      ) : (
        <>
          <text x={14} y={30} fontFamily={FONT} fontSize={16} fontWeight={700} fill={F.text} style={{ fontVariantNumeric: "tabular-nums" }}>
            A słyszy {Math.round(fA)} Hz
          </text>
          <text x={W - 14} y={30} textAnchor="end" fontFamily={FONT} fontSize={16} fontWeight={700} fill={F.accent} style={{ fontVariantNumeric: "tabular-nums" }}>
            B słyszy {Math.round(fB)} Hz
          </text>
          <text x={14} y={H - 46} fontFamily={FONT} fontSize={15} fill={F.muted} style={{ fontVariantNumeric: "tabular-nums" }}>
            syrena: {F0} Hz
          </text>
          <text x={14} y={H - 22} fontFamily={FONT} fontSize={15} fill={F.muted} style={{ fontVariantNumeric: "tabular-nums" }}>
            karetka: u = {Math.round(uIn)} m/s{narrow ? "" : `, dźwięk: v = 340 m/s`}
          </text>
        </>
      )}

      {motion && <Btn x={W - 16 - 178} y={swiatlo ? 8 : H - 56} w={178} label={btn.label} icon={btn.icon} on={run.toggle} />}
    </SvgStage>
  );
}

