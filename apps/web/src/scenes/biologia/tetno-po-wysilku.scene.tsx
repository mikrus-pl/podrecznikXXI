/**
 * Laboratorium: wysiłek, tętno i oddechy (2D, SVG) – trzy widoki jednej sceny (`widok`). Wartości wyłącznie
 * z tabeli w lekcji (przykładowa osoba z klasy VII):
 *   spoczynek 72 ud./min, 14 oddechów/min, SpO₂ 98% · 0 min po wysiłku 140 / 32 / 98% ·
 *   2 min po 96 / 20 / 98% · 5 min po 76 / 15 / 99%.
 *
 * 1. "pomiar" – stoper (przyspieszony 3×) i dwa paski: tętno liczone przez 15 s (każde uderzenie = ząbek;
 *    liczba uderzeń × 4) i oddechy liczone przez 30 s (jeden pełny oddech = jedna fala wdech + wydech;
 *    liczba × 2; przy 15 oddechach/min w 30 s wychodzi 7,5 – pół oddechu też się liczy). Przycisk „Zmierz”
 *    wpisuje wynik do tabeli z czterema momentami pomiaru. Liczby uderzeń wynikają z tętna: 72 → 18, 140 → 35,
 *    96 → 24, 76 → 19 (wszystkie dzielą się przez 4).
 * 2. "wykres" – tętno i oddechy w czasie (spoczynek przed wysiłkiem, minuta wysiłku, 0, 2 i 5 min po nim),
 *    przerywana linia wartości spoczynkowej i wiersz SpO₂. Punkty łączymy odcinkami – to uproszczenie, między
 *    pomiarami nic nie mierzono. `pokaz` – ile pomiarów widać (1–4).
 * 3. "dlaczego" – płuca, serce i pracujące mięśnie: każdy skurcz serca wypycha jedną porcję krwi (uproszczenie –
 *    model nie pokazuje, że porcja po wysiłku jest też większa), więc do mięśni płynie tyle porcji z tlenem na
 *    minutę, ile wynosi tętno. Przycisk „Pokaż 10 s” odtwarza 10 sekund pracy serca i płuc w prawdziwym tempie.
 *    `uklad` pokazuje, co by było, gdyby przyspieszył tylko jeden układ (opis jakościowy z lekcji, bez liczb SpO₂).
 *
 * Elementy (id → YAML `parts`):
 *   pomiar:   "stoper", "pasek-tetna", "pasek-oddechow", "pulsoksymetr", "tabela"
 *   wykres:   "wykres-tetna", "wykres-oddechow", "wysilek", "linia-spoczynkowa", "saturacja"
 *   dlaczego: "pluca", "serce", "miesnie", "porcje-krwi", "bilans"
 * Stan (`controls` / `state` / `params`):
 *   widok       ("pomiar")    – "pomiar" | "wykres" | "dlaczego",
 *   moment      ("spoczynek") – "spoczynek" | "0" | "2" | "5",
 *   wypelnione  (0)           – ile pierwszych wierszy tabeli jest już wpisanych (0–4),
 *   pokaz       (4)           – ile pomiarów widać na wykresie (1–4),
 *   uklad       ("oba")       – "oba" | "tylko-serce" | "tylko-pluca".
 */
import { useEffect, useRef, useState } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { B, clamp, lerp, mix } from "./svg-wspolne";
import { FS, Guzik, K, Napis, VB_H, VB_W, napisGuzika, pl, usePlay } from "./kosc-laboratorium-wspolne";

const VB = `0 0 ${VB_W} ${VB_H}`;

interface Pomiar {
  id: string;
  nazwa: string;
  opis: string;
  t: number; // minuty względem końca wysiłku (spoczynek – przed wysiłkiem)
  hr: number;
  rr: number;
  spo2: number;
}
/** tabela z lekcji */
const POMIARY: Pomiar[] = [
  { id: "spoczynek", nazwa: "spoczynek", opis: "po 3 min siedzenia", t: -2.2, hr: 72, rr: 14, spo2: 98 },
  { id: "0", nazwa: "0 min po", opis: "tuż po 30 przysiadach", t: 0, hr: 140, rr: 32, spo2: 98 },
  { id: "2", nazwa: "2 min po", opis: "po 2 min odpoczynku", t: 2, hr: 96, rr: 20, spo2: 98 },
  { id: "5", nazwa: "5 min po", opis: "po 5 min odpoczynku", t: 5, hr: 76, rr: 15, spo2: 99 },
];
const REST = POMIARY[0]!;
const findP = (id: string) => POMIARY.find((p) => p.id === id) ?? REST;
/** odmiana: 1 uderzenie, 2–4 uderzenia (bez 12–14), 5+ uderzeń */
function odm(n: number, one: string, few: string, many: string) {
  if (n === 1) return one;
  const d = n % 10;
  const dd = n % 100;
  return d >= 2 && d <= 4 && !(dd >= 12 && dd <= 14) ? few : many;
}

export default function TetnoPoWysilku() {
  const widok = String(useSceneValue("widok", "pomiar"));
  if (widok === "wykres") return <Wykres />;
  if (widok === "dlaczego") return <Dlaczego />;
  return <PomiarWidok />;
}

/* ═══════════════════════════ 1. pomiar ═══════════════════════════ */

const SPEED = 3; // stoper przyspieszony 3×
const X0 = 18;
const XW = 564;

function PomiarWidok() {
  const scene = useScene();
  const moment = String(useSceneValue("moment", "spoczynek"));
  const wypelnione = clamp(Math.round(Number(useSceneValue<number>("wypelnione", 0))), 0, 4);
  const p = findP(moment);
  const anim = scene.motion > 0;
  const play = usePlay(`${moment}|${scene.step}`, 30 / SPEED, anim);

  // zmierzone w tym kroku (resetuje się przy zmianie kroku)
  const [zmierzone, setZmierzone] = useState<string[]>([]);
  const [stepSeen, setStepSeen] = useState(scene.step);
  if (stepSeen !== scene.step) {
    setStepSeen(scene.step);
    setZmierzone([]);
  }
  const faza = play.faza;
  const momentRef = useRef(moment);
  momentRef.current = moment;
  useEffect(() => {
    if (faza === "done") setZmierzone((z) => (z.includes(momentRef.current) ? z : [...z, momentRef.current]));
  }, [faza]);

  const filled = (id: string, i: number) => i < wypelnione || zmierzone.includes(id);
  const curIdx = POMIARY.findIndex((q) => q.id === p.id);
  const curFilled = filled(p.id, curIdx);
  // czas na stoperze (sekundy „prawdziwe”): w trakcie – z animacji, po pomiarze – 30 s, przed – 0
  const ts = faza === "run" || faza === "pause" || faza === "done" ? play.t * SPEED : curFilled ? 30 : 0;

  // tętno: uderzenia w chwilach (k + ½)·(60/hr), liczymy te przed 15 s
  const beatDt = 60 / p.hr;
  const nBeats = Math.floor(15 / beatDt + 0.5);
  const beatsSoFar = clamp(Math.floor(Math.min(ts, 15) / beatDt + 0.5), 0, nBeats);
  // oddechy: jeden pełny oddech = jedna fala; liczymy połówki (wdech, wydech)
  const breathT = 60 / p.rr;
  const halvesSoFar = Math.floor((Math.min(ts, 30) / breathT) * 2 + 1e-6);
  const breaths = halvesSoFar / 2;

  /* paski */
  const PY = 128; // linia bazowa paska tętna
  const RY = 262; // środek paska oddechów
  const xs15 = (s: number) => X0 + (s / 15) * XW;
  const xs30 = (s: number) => X0 + (s / 30) * XW;
  const ecg: string[] = [`M${X0},${PY}`];
  for (let k = 0; k < beatsSoFar; k++) {
    const x = xs15((k + 0.5) * beatDt);
    ecg.push(`L${(x - 5).toFixed(1)},${PY} L${x.toFixed(1)},${PY - 24} L${(x + 4).toFixed(1)},${PY + 9} L${(x + 7).toFixed(1)},${PY}`);
  }
  ecg.push(`L${xs15(Math.min(ts, 15)).toFixed(1)},${PY}`);
  const wave: string[] = [];
  const tEnd = Math.min(ts, 30);
  for (let s = 0; s <= tEnd + 1e-6; s += 0.1) {
    const y = RY - 18 * Math.sin((2 * Math.PI * s) / breathT);
    wave.push(`${xs30(s).toFixed(1)},${y.toFixed(1)}`);
  }

  const pulseDone = ts >= 15 - 1e-6;
  const breathDone = ts >= 30 - 1e-6;
  const btn = faza === "run" || faza === "pause" ? napisGuzika(faza, "Zmierz") : curFilled ? "Zmierz jeszcze raz" : "Zmierz";

  const col = { m: 22, hr: 300, rr: 446, sp: 552 };

  return (
    <SvgStage viewBox={VB} role="img" aria-label={`Pomiar: ${p.nazwa}. Stoper ${Math.round(ts)} s. Uderzenia w 15 s: ${beatsSoFar}. Oddechy w 30 s: ${pl(breaths, breaths % 1 ? 1 : 0)}.`}>
      {/* nagłówek i stoper */}
      <Napis x={X0} y={34} color={B.text} weight={700}>
        {`pomiar: ${p.nazwa}${p.id === "spoczynek" ? "" : " wysiłku"}`}
      </Napis>
      <SvgPart id="stoper" anchor={[470, 30]}>
        <rect x={472} y={6} width={118} height={50} rx={14} fill={B.panel} stroke={B.line} />
        <Napis x={531} y={42} anchor="middle" size={30} weight={700} color={B.text}>
          {`${Math.floor(ts)} s`}
        </Napis>
      </SvgPart>
      <Napis x={X0} y={62} size={FS.small} color={B.dim}>
        {`${p.opis} · stoper 3× szybszy`}
      </Napis>

      {/* tętno: 15 s */}
      <SvgPart id="pasek-tetna" anchor={[566, 88]}>
        <Napis x={X0} y={94} size={FS.small} color={K.serce} weight={600}>
          tętno – licz uderzenia przez 15 s
        </Napis>
        <rect x={X0} y={102} width={XW} height={46} rx={8} fill={B.panel} />
        {[0, 5, 10, 15].map((s) => (
          <line key={s} x1={xs15(s)} x2={xs15(s)} y1={146} y2={152} stroke={B.dim} strokeWidth={1.5} />
        ))}
        <path d={ecg.join(" ")} fill="none" stroke={K.serce} strokeWidth={2.6} strokeLinejoin="round" />
        <Napis x={X0} y={182} size={FS.txt} weight={700} color={pulseDone ? K.serce : B.text}>
          {pulseDone
            ? `${nBeats} ${odm(nBeats, "uderzenie", "uderzenia", "uderzeń")} × 4 = ${p.hr} ud./min`
            : ts > 0
              ? `${beatsSoFar} ${odm(beatsSoFar, "uderzenie", "uderzenia", "uderzeń")}…`
              : "naciśnij „Zmierz”"}
        </Napis>
      </SvgPart>

      {/* oddechy: 30 s */}
      <SvgPart id="pasek-oddechow" anchor={[566, 220]}>
        <Napis x={X0} y={226} size={FS.small} color={K.oddech} weight={600}>
          oddechy – licz przez 30 s
        </Napis>
        <rect x={X0} y={234} width={XW} height={56} rx={8} fill={B.panel} />
        {[0, 10, 20, 30].map((s) => (
          <line key={s} x1={xs30(s)} x2={xs30(s)} y1={288} y2={294} stroke={B.dim} strokeWidth={1.5} />
        ))}
        {wave.length > 1 && <polyline points={wave.join(" ")} fill="none" stroke={K.oddech} strokeWidth={2.6} strokeLinejoin="round" />}
        <Napis x={X0} y={324} size={FS.txt} weight={700} color={breathDone ? K.oddech : B.text}>
          {breathDone ? `${pl(breaths, breaths % 1 ? 1 : 0)} × 2 = ${p.rr} na min` : ts > 0 ? `oddechy: ${pl(breaths, breaths % 1 ? 1 : 0)}…` : ""}
        </Napis>
      </SvgPart>

      <SvgPart id="pulsoksymetr" anchor={[455, 316]}>
        <Napis x={584} y={324} anchor="end" size={FS.txt} weight={700} color={breathDone ? B.text : B.dim}>
          {`SpO₂ ${breathDone ? `${p.spo2}%` : "…"}`}
        </Napis>
      </SvgPart>

      {/* tabela */}
      <SvgPart id="tabela" anchor={[12, 368]}>
        <rect x={8} y={340} width={584} height={186} rx={14} fill={B.panel} stroke={B.line} />
        {(
          [
            ["moment", col.m, "start"],
            ["tętno", col.hr, "middle"],
            ["oddechy", col.rr, "middle"],
            ["SpO₂", col.sp, "middle"],
          ] as [string, number, "start" | "middle"][]
        ).map(([h, x, a]) => (
          <Napis key={h} x={x} y={366} anchor={a} size={FS.small} color={B.dim}>
            {h}
          </Napis>
        ))}
        {POMIARY.map((q, i) => {
          const y = 400 + i * 34;
          const on = filled(q.id, i);
          const cur = q.id === p.id;
          return (
            <g key={q.id}>
              {cur && <rect x={12} y={y - 25} width={576} height={33} rx={9} fill={B.accent} fillOpacity={0.08} stroke={B.accent} strokeOpacity={0.6} strokeWidth={1.5} />}
              <Napis x={col.m} y={y} size={FS.txt} color={cur ? B.text : B.muted} weight={cur ? 700 : 400}>
                {q.nazwa}
              </Napis>
              <Napis x={col.hr} y={y} anchor="middle" size={FS.txt} color={on ? K.serce : B.dim} weight={on ? 700 : 400}>
                {on ? `${q.hr} ud./min` : "…"}
              </Napis>
              <Napis x={col.rr} y={y} anchor="middle" size={FS.txt} color={on ? K.oddech : B.dim} weight={on ? 700 : 400}>
                {on ? `${q.rr} /min` : "…"}
              </Napis>
              <Napis x={col.sp} y={y} anchor="middle" size={FS.txt} color={on ? B.text : B.dim} weight={on ? 700 : 400}>
                {on ? `${q.spo2}%` : "…"}
              </Napis>
            </g>
          );
        })}
      </SvgPart>

      <Guzik x={14} y={538} w={262} h={58} label={btn} onClick={play.toggle} />
    </SvgStage>
  );
}

/* ═══════════════════════════ 2. wykres ═══════════════════════════ */

const GX0 = 78;
const GX1 = 580;
const T0 = -3;
const T1 = 5.6;
const gx = (t: number) => GX0 + ((t - T0) / (T1 - T0)) * (GX1 - GX0);

function Graph({
  y0,
  y1,
  vmin,
  vmax,
  ticks,
  key2,
  color,
  title,
  n,
}: {
  y0: number;
  y1: number;
  vmin: number;
  vmax: number;
  ticks: number[];
  key2: "hr" | "rr";
  color: string;
  title: string;
  n: number;
}) {
  const gy = (v: number) => y1 - ((v - vmin) / (vmax - vmin)) * (y1 - y0);
  const pts = POMIARY.slice(0, n).map((q) => [gx(q.t), gy(q[key2])] as [number, number]);
  return (
    <g>
      <Napis x={GX0 + 6} y={y0 - 12} size={FS.small} color={color} weight={700}>
        {title}
      </Napis>
      {ticks.map((v) => (
        <g key={v}>
          <line x1={GX0} x2={GX1} y1={gy(v)} y2={gy(v)} stroke={B.line} strokeWidth={1} />
          <Napis x={GX0 - 10} y={gy(v) + 7} anchor="end" size={FS.small} color={B.dim}>
            {v}
          </Napis>
        </g>
      ))}
      {pts.length > 1 &&
        pts.slice(1).map((q, i) => {
          const a = pts[i]!;
          // od spoczynku do 0 min trwał wysiłek – tu nie mierzyliśmy (linia przerywana)
          return <line key={i} x1={a[0]} y1={a[1]} x2={q[0]} y2={q[1]} stroke={color} strokeWidth={3} strokeDasharray={i === 0 ? "3 7" : undefined} strokeLinecap="round" />;
        })}
      {pts.map((q, i) => {
        const v = POMIARY[i]![key2];
        const above = i !== 0;
        return (
          <g key={i}>
            <circle cx={q[0]} cy={q[1]} r={7} fill={color} stroke="#08081a" strokeWidth={2} />
            <Napis x={q[0] + (i === 1 ? -12 : 0)} y={q[1] + (above ? -14 : 28)} anchor={i === 1 ? "end" : "middle"} size={FS.txt} weight={700} color={B.text}>
              {v}
            </Napis>
          </g>
        );
      })}
    </g>
  );
}

function Wykres() {
  const n = clamp(Math.round(Number(useSceneValue<number>("pokaz", 4))), 1, 4);
  const linia = !!useSceneValue("linia", true);
  return (
    <SvgStage viewBox={VB} role="img" aria-label={`Wykres tętna i oddechów w czasie – ${n} pomiary.`}>
      {/* pas wysiłku */}
      <SvgPart id="wysilek" anchor={[gx(-0.5), 40]}>
        <rect x={gx(-1)} y={36} width={gx(0) - gx(-1)} height={468} fill={B.accent} fillOpacity={0.07} />
        <Napis x={gx(-0.5)} y={30} anchor="middle" size={FS.small} color={B.accent} weight={600}>
          wysiłek
        </Napis>
      </SvgPart>
      <SvgPart id="wykres-tetna" anchor={[GX1 - 14, 60]}>
        <Graph y0={66} y1={262} vmin={40} vmax={160} ticks={[40, 80, 120, 160]} key2="hr" color={K.serce} title="tętno (ud./min)" n={n} />
      </SvgPart>
      <SvgPart id="wykres-oddechow" anchor={[GX1 - 14, 316]}>
        <Graph y0={322} y1={474} vmin={0} vmax={40} ticks={[0, 20, 40]} key2="rr" color={K.oddech} title="oddechy (na min)" n={n} />
      </SvgPart>
      {linia && (
        <SvgPart id="linia-spoczynkowa" anchor={[GX1 - 6, 230]}>
          <line x1={GX0} x2={GX1} y1={262 - ((REST.hr - 40) / 120) * 196} y2={262 - ((REST.hr - 40) / 120) * 196} stroke={K.serce} strokeOpacity={0.6} strokeWidth={2} strokeDasharray="7 6" />
          <line x1={GX0} x2={GX1} y1={474 - (REST.rr / 40) * 152} y2={474 - (REST.rr / 40) * 152} stroke={K.oddech} strokeOpacity={0.6} strokeWidth={2} strokeDasharray="7 6" />
          <Napis x={GX1} y={262 - ((REST.hr - 40) / 120) * 196 + 24} anchor="end" size={FS.small} color={B.muted}>
            spoczynek
          </Napis>
        </SvgPart>
      )}
      {/* oś czasu */}
      <g pointerEvents="none">
        {POMIARY.map((q) => (
          <Napis key={q.id} x={gx(q.t)} y={502} anchor="middle" size={FS.small} color={B.muted}>
            {q.id === "spoczynek" ? "przed" : `${q.id} min`}
          </Napis>
        ))}
      </g>
      <SvgPart id="saturacja" anchor={[24, 548]}>
        <rect x={8} y={520} width={584} height={64} rx={14} fill={B.panel} stroke={B.line} />
        <Napis x={22} y={560} size={FS.small} color={B.text} weight={700}>
          SpO₂
        </Napis>
        {POMIARY.slice(0, n).map((q) => (
          <Napis key={q.id} x={gx(q.t)} y={560} anchor="middle" size={FS.txt} weight={700} color={B.text}>
            {`${q.spo2}%`}
          </Napis>
        ))}
      </SvgPart>
    </SvgStage>
  );
}

/* ═══════════════════════════ 3. dlaczego ═══════════════════════════ */

const HEART: [number, number] = [300, 270];
const LOOP_Y = { top: 226, bot: 314 };
const LUNG_X = 104;
const MUS_X = 494;
const HL = 252; // lewy brzeg serca (pętla płucna)
const HR_ = 348; // prawy brzeg serca (pętla do mięśni)

/** położenie na pętli (u ∈ [0,1)): od serca dołem do narządu, potem górą z powrotem (płuca) albo odwrotnie (mięśnie) */
function onLoop(u: number, side: "pluca" | "miesnie"): [number, number] {
  const xa = side === "pluca" ? HL : HR_;
  const xb = side === "pluca" ? LUNG_X + 50 : MUS_X - 44;
  const span = Math.abs(xb - xa);
  const vert = LOOP_Y.bot - LOOP_Y.top;
  const total = 2 * span + 2 * vert * 0.5;
  let d = (((u % 1) + 1) % 1) * total;
  const dir = side === "pluca" ? -1 : 1;
  // płuca: z serca dołem (krew bez tlenu) do płuc, w górę, górą (z tlenem) do serca
  // mięśnie: z serca górą (z tlenem) do mięśni, w dół, dołem (bez tlenu) do serca
  const first = side === "pluca" ? LOOP_Y.bot : LOOP_Y.top;
  const second = side === "pluca" ? LOOP_Y.top : LOOP_Y.bot;
  if (d < span) return [xa + dir * d, first];
  d -= span;
  if (d < vert * 0.5) return [xb, lerp(first, (first + second) / 2, d / (vert * 0.5))];
  d -= vert * 0.5;
  if (d < vert * 0.5) return [xb, lerp((first + second) / 2, second, d / (vert * 0.5))];
  d -= vert * 0.5;
  return [xb - dir * d, second];
}

function Dlaczego() {
  const scene = useScene();
  const moment = String(useSceneValue("moment", "0"));
  const uklad = String(useSceneValue("uklad", "oba"));
  const p = findP(moment);
  const anim = scene.motion > 0;
  const DUR = 10;
  const play = usePlay(`${moment}|${uklad}|${scene.step}`, DUR, anim);
  const running = play.faza === "run" || play.faza === "pause";
  const t = running ? play.t : 0;

  const tylkoSerce = uklad === "tylko-serce" && p.id !== "spoczynek";
  const tylkoPluca = uklad === "tylko-pluca" && p.id !== "spoczynek";
  const hr = tylkoPluca ? REST.hr : p.hr;
  const rr = tylkoSerce ? REST.rr : p.rr;
  const pracuja = p.id !== "spoczynek";

  // serce: porcja krwi przy każdym skurczu (ruch szarpany), skurcz – krótkie zmniejszenie
  const beats = (t * hr) / 60;
  const fr = beats - Math.floor(beats);
  const pump = Math.floor(beats) + Math.min(1, fr / 0.35);
  const squeeze = running ? 1 - 0.1 * Math.sin(Math.PI * Math.min(1, fr / 0.35)) : 1;
  const breath = running ? Math.sin((Math.PI * t * rr) / 60) ** 2 : 0;
  const N = 8; // porcje na każdej pętli (umowne)
  const step = 1 / N;
  const oxColor = tylkoSerce ? mix(K.tlen, K.bezTlenu, 0.45) : K.tlen;
  const ratio = hr / REST.hr;

  const dotsFor = (side: "pluca" | "miesnie") =>
    Array.from({ length: N }, (_, i) => {
      const u = (i + pump) * step;
      const [x, y] = onLoop(u, side);
      const uu = ((u % 1) + 1) % 1;
      // płuca: pierwsza połowa drogi – bez tlenu, druga – z tlenem; mięśnie – odwrotnie
      const withO2 = side === "pluca" ? uu > 0.5 : uu < 0.5;
      return <circle key={`${side}${i}`} cx={x} cy={y} r={8} fill={withO2 ? oxColor : K.bezTlenu} stroke="#08081a" strokeWidth={1.5} />;
    });

  const statusTxt = tylkoSerce ? "serce szybciej, oddech jak w spoczynku" : tylkoPluca ? "oddech szybciej, serce jak w spoczynku" : pracuja ? "oba układy przyspieszają razem" : "spoczynek";
  const statusCol = tylkoSerce || tylkoPluca ? B.pink : pracuja ? B.accent : B.muted;
  let wniosek: string;
  if (tylkoSerce) wniosek = "ale coraz uboższej w tlen";
  else if (tylkoPluca) wniosek = "tlen czeka w płucach – krew płynie za wolno";
  else if (!pracuja) wniosek = "mięśnie potrzebują mało tlenu";
  else if (ratio < 1.1) wniosek = "prawie tyle, co w spoczynku";
  else wniosek = `${pl(ratio, 1)} razy więcej niż w spoczynku`;

  const btn = napisGuzika(play.faza, "Pokaż 10 s", "Pokaż jeszcze raz");

  return (
    <SvgStage viewBox={VB} role="img" aria-label={`${p.nazwa}: tętno ${hr} na minutę, ${rr} oddechów na minutę. ${statusTxt}.`}>
      <Napis x={300} y={34} anchor="middle" color={statusCol} weight={700}>
        {statusTxt}
      </Napis>

      {/* pętle naczyń */}
      <g pointerEvents="none">
        {(["pluca", "miesnie"] as const).map((side) => {
          const xa = side === "pluca" ? HL : HR_;
          const xb = side === "pluca" ? LUNG_X + 50 : MUS_X - 44;
          return (
            <rect
              key={side}
              x={Math.min(xa, xb)}
              y={LOOP_Y.top}
              width={Math.abs(xb - xa)}
              height={LOOP_Y.bot - LOOP_Y.top}
              fill="none"
              stroke={B.line}
              strokeWidth={14}
              strokeLinejoin="round"
            />
          );
        })}
      </g>
      <SvgPart id="porcje-krwi" anchor={[200, LOOP_Y.top - 22]}>
        {dotsFor("pluca")}
        {dotsFor("miesnie")}
      </SvgPart>

      <SvgPart id="pluca" anchor={[LUNG_X - 54, 190]}>
        {[-1, 1].map((s) => (
          <ellipse
            key={s}
            cx={LUNG_X + s * 25}
            cy={272}
            rx={30 + 3 * breath}
            ry={64 + 6 * breath}
            fill={K.oddech}
            fillOpacity={0.18 + 0.1 * breath}
            stroke={K.oddech}
            strokeWidth={2}
          />
        ))}
        <line x1={LUNG_X} y1={190} x2={LUNG_X} y2={222} stroke={K.oddech} strokeWidth={5} strokeLinecap="round" />
        <Napis x={LUNG_X} y={140} anchor="middle" color={B.text} weight={700}>
          płuca
        </Napis>
        <Napis x={LUNG_X} y={168} anchor="middle" size={FS.small} color={K.oddech} weight={700}>
          {`oddechy ${rr}/min`}
        </Napis>
      </SvgPart>

      <SvgPart id="serce" anchor={[HEART[0], 186]}>
        <g transform={`translate(${HEART[0]} ${HEART[1]}) scale(${1.35 * squeeze})`}>
          <path d="M0,34 C-30,14 -44,-4 -40,-20 C-36,-38 -12,-40 0,-22 C12,-40 36,-38 40,-20 C44,-4 30,14 0,34 Z" fill={K.serce} fillOpacity={0.3} stroke={K.serce} strokeWidth={2.5} />
        </g>
        <Napis x={HEART[0]} y={140} anchor="middle" color={B.text} weight={700}>
          serce
        </Napis>
        <Napis x={HEART[0]} y={168} anchor="middle" size={FS.small} color={K.serce} weight={700}>
          {`${hr} ud./min`}
        </Napis>
      </SvgPart>

      <SvgPart id="miesnie" anchor={[MUS_X + 54, 190]}>
        <path
          d={`M${MUS_X - 34},206 C${MUS_X - 52},248 ${MUS_X - 42},306 ${MUS_X - 18},336 L${MUS_X + 18},336 C${MUS_X + 42},306 ${MUS_X + 52},248 ${MUS_X + 34},206 Z`}
          fill={K.miesien}
          fillOpacity={pracuja ? 0.75 : 0.4}
          stroke={K.miesienCiemny}
          strokeWidth={2}
        />
        {[-12, 0, 12].map((d) => (
          <line key={d} x1={MUS_X + d} y1={218} x2={MUS_X + d * 1.2} y2={324} stroke={K.miesienCiemny} strokeWidth={1.5} opacity={0.7} />
        ))}
        <Napis x={MUS_X} y={140} anchor="middle" color={B.text} weight={700}>
          mięśnie nóg
        </Napis>
        <Napis x={MUS_X} y={168} anchor="middle" size={FS.small} color={pracuja ? B.accent : B.muted} weight={700}>
          {pracuja ? "pracowały" : "odpoczywają"}
        </Napis>
        <Napis x={MUS_X} y={358} anchor="middle" size={FS.small} color={K.tlen} weight={600}>
          biorą O₂
        </Napis>
        <Napis x={MUS_X} y={381} anchor="middle" size={FS.small} color={K.bezTlenu} weight={600}>
          oddają CO₂
        </Napis>
      </SvgPart>

      <SvgPart id="bilans" anchor={[22, 400]}>
        <rect x={8} y={388} width={584} height={136} rx={16} fill={B.panel} stroke={B.line} />
        <Napis x={24} y={420} size={FS.small} color={B.muted}>
          do mięśni na minutę płynie
        </Napis>
        <Napis x={584} y={420} anchor="end" size={FS.small} color={B.dim}>
          1 skurcz = 1 porcja
        </Napis>
        <Napis x={24} y={458} size={FS.big} color={B.text} weight={700}>
          {`${hr} ${odm(hr, "porcja", "porcje", "porcji")} krwi${tylkoSerce ? "" : " z tlenem"}`}
        </Napis>
        <Napis x={24} y={500} size={FS.txt} color={tylkoSerce || tylkoPluca ? B.pink : pracuja ? B.accent : B.muted} weight={700}>
          {wniosek}
        </Napis>
      </SvgPart>

      <Guzik x={14} y={538} w={262} h={58} label={btn} onClick={play.toggle} />
      <Napis x={292} y={574} size={FS.small} color={B.dim}>
        {running ? `${Math.floor(t)} s z 10 s` : "prawdziwe tempo"}
      </Napis>
    </SvgStage>
  );
}
