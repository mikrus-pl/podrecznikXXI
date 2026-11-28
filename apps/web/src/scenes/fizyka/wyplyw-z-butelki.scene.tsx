/**
 * Wirtualne stanowisko: wypływ wody z otworu przy dnie butelki (SVG) – temat 1 laboratorium kl. VII.
 *
 * Butelka (górę odcięto, żeby łatwo dolewać wodę) stoi na podstawce 10 cm nad tacką, otwór jest 2 cm nad dnem,
 * czyli 12 cm nad tacką. Woda nad otworem tworzy słup o wysokości h. Strumień leci łukiem (rzut poziomy) i spada
 * na tackę z linijką – tam odczytujemy zasięg z. Przycisk „Zmierz czas” podstawia kubek z kreską 200 ml i włącza
 * stoper; w trakcie pomiaru dolewamy wodę z dzbanka do kreski na butelce, więc h się nie zmienia. Każdy pomiar
 * trafia do tabeli w scenie, a kolumna „zmiana” pokazuje, co zmieniono względem poprzedniego wiersza
 * (dwie zmiany naraz → ostrzeżenie: tak nie wiemy, która z nich zadziałała).
 *
 * Model (liczony, nie wpisany; g = 981 cm/s²):
 *   prędkość wypływu (prawo Torricellego): v = φ·√(2gh), φ = 0,97 (strata na tarcie w otworze),
 *   czas lotu z wysokości y = 12 cm: τ = √(2y/g), zasięg z = v·τ – nie zależy od średnicy otworu!,
 *   wydatek: Q = μ·(πd²/4)·√(2gh), μ = 0,62 (strumień tuż za otworem się zwęża), czas wypływu 200 ml: t = 200 cm³ / Q.
 *   Dla d = 5 mm: h = 20 cm → v ≈ 1,92 m/s, z ≈ 30 cm, t ≈ 8,3 s; h = 5 cm → z ≈ 15 cm, t ≈ 16,6 s.
 * Pomiar „ręczny” ma mały rozrzut (deterministyczny, `seeded`): stoper ±0,3 s (refleks), zasięg ±0,5 cm (strumień drga),
 * zasięg zaokrąglany do 0,5 cm, czas do 0,1 s. Wiersze z `seria` (kroki przewodnika) to wartości modelu bez rozrzutu.
 * Animacja pomiaru jest przyspieszona (4× albo 10× przy długich pomiarach – napis przy stoperze).
 *
 * Elementy (id → YAML `parts`): butelka, otwor, strumien, linijka, stoper, tabela.
 * Stan (`params` / `state` / `controls`):
 *   h     – wysokość słupa wody nad otworem [cm], 5–20 (domyślnie 20),
 *   d     – średnica otworu [mm], 2–6 (domyślnie 5),
 *   seria – gotowe wiersze tabeli: "" (pusta), "h" (h = 5, 10, 15, 20 przy d = 5 mm),
 *           "d" (d = 3, 4, 5, 6 mm przy h = 20 cm), "zle" (trzy wiersze, w ostatnim zmieniono h i d naraz),
 *   mierz – true: po wejściu w krok sam rusza pomiar czasu dla bieżących h i d.
 * Przyciski w scenie: „Zmierz czas”, „Wyczyść” (role="button").
 */
import { useEffect, useRef, useState } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { F, FONT, MONO, clamp, fmt, useElementSize, viewWidth } from "./svg-wspolne";
import { useStepLocal } from "../matematyka/zegar-skoki-wspolne";

const H = 440;
const G = 981; // cm/s²
const PHI = 0.97;
const MU = 0.62;
const STAND = 10; // podstawka [cm]
const HOLE = 2; // otwór nad dnem butelki [cm]
const Y0 = STAND + HOLE; // otwór nad tacką [cm]
const BOTTLE_W = 9;
const BOTTLE_H = 25;
const CUP_R = 3.5; // promień kubka [cm]
const CUP_H = 6;
const CUP_200 = 200 / (Math.PI * CUP_R * CUP_R); // wysokość kreski 200 ml ≈ 5,2 cm
const RULER = 35;

interface Row {
  h: number;
  d: number;
  z: number;
  t: number;
}

function model(h: number, d: number) {
  const vId = Math.sqrt(2 * G * h);
  const v = PHI * vId;
  const tau = Math.sqrt((2 * Y0) / G);
  const z = v * tau;
  const a = (Math.PI * (d / 10) ** 2) / 4;
  const Q = MU * a * vId;
  return { v, z, Q, t: 200 / Q };
}

const half = (x: number) => Math.round(x * 2) / 2;
const tenth = (x: number) => Math.round(x * 10) / 10;

function exact(h: number, d: number): Row {
  const m = model(h, d);
  return { h, d, z: half(m.z), t: tenth(m.t) };
}

/** Pomiar „ręczny”: wynik modelu plus mały, powtarzalny rozrzut zależny od numeru pomiaru. */
function measured(h: number, d: number, n: number): Row {
  const m = model(h, d);
  const rnd = seeded(1009 + n * 7919 + Math.round(h * 10) * 31 + Math.round(d * 10) * 131);
  rnd();
  const dt = (rnd() - 0.5) * 0.6;
  const dz = (rnd() - 0.5) * 1.0;
  return { h, d, z: half(m.z + dz), t: tenth(m.t + dt) };
}

function preset(seria: string): Row[] {
  if (seria === "h") return [5, 10, 15, 20].map((h) => exact(h, 5));
  if (seria === "d") return [3, 4, 5, 6].map((d) => exact(20, d));
  if (seria === "zle") return [exact(10, 5), exact(15, 5), exact(20, 3)];
  return [];
}

interface Run {
  t0: number;
  tEnd: number; // czas, przy którym „ręka” zatrzymała stoper [s]
  tFull: number; // czas napełnienia do 200 ml (model) [s]
  speed: number;
  row: Row;
  done: boolean;
}

function Button({ x, y, w, label, onClick, color = F.accent, fs }: { x: number; y: number; w: number; label: string; onClick: () => void; color?: string; fs: number }) {
  return (
    <g
      role="button"
      aria-label={label}
      tabIndex={0}
      style={{ cursor: "pointer" }}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <rect x={x} y={y} width={w} height={42} rx={21} fill={color} fillOpacity={0.13} stroke={color} strokeWidth={1.6} />
      <text x={x + w / 2} y={y + 21} dy="0.36em" textAnchor="middle" fontSize={fs} fontWeight={600} fill={color} fontFamily={FONT}>
        {label}
      </text>
    </g>
  );
}

export default function WyplywZButelki() {
  const scene = useScene();
  const h = clamp(Number(useSceneValue("h", 20)) || 20, 5, 20);
  const d = clamp(Number(useSceneValue("d", 5)) || 5, 2, 6);
  const seria = String(useSceneValue("seria", ""));
  const mierz = !!useSceneValue("mierz", false);
  const [rows, setRows] = useStepLocal<Row[]>(preset(seria), `seria:${seria}`);
  const [count, setCount] = useState(0);
  const [run, setRun] = useState<Run | null>(null);
  const [now, setNow] = useState(0);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 420, 900);
  const narrow = W < 620;
  const m = model(h, d);

  const start = () => {
    const row = measured(h, d, count);
    setCount((c) => c + 1);
    const speed = m.t > 30 ? 10 : 4;
    if (scene.motion === 0) {
      setRun({ t0: 0, tEnd: row.t, tFull: m.t, speed, row, done: true });
      setRows([...rows, row]);
      return;
    }
    const t0 = performance.now();
    setNow(t0);
    setRun({ t0, tEnd: row.t, tFull: m.t, speed, row, done: false });
  };

  /* zmiana h, d albo kroku przerywa pomiar; krok z `mierz: true` sam go zaczyna */
  const startRef = useRef(start);
  startRef.current = start;
  const sig = `${scene.step}|${h}|${d}|${seria}|${mierz}`;
  // krok przewodnika może zmienić `step` i `state` w dwóch kolejnych renderach – pomiar startuje raz na krok,
  // gdy `mierz` jest już włączone
  const startedAt = useRef<number | null>(null);
  useEffect(() => {
    setRun(null);
    if (!mierz) {
      startedAt.current = null;
      return undefined;
    }
    if (startedAt.current === scene.step) return undefined;
    const id = window.setTimeout(() => {
      startedAt.current = scene.step;
      startRef.current();
    }, 450);
    return () => window.clearTimeout(id);
  }, [sig]); // eslint-disable-line react-hooks/exhaustive-deps

  /* zegar pomiaru */
  const rowsRef = useRef(rows);
  rowsRef.current = rows;
  useEffect(() => {
    if (!run || run.done) return;
    let raf = 0;
    const tick = (tNow: number) => {
      const el = ((tNow - run.t0) / 1000) * run.speed;
      if (el >= run.tEnd) {
        setRun({ ...run, done: true });
        setRows([...rowsRef.current, run.row]);
        return;
      }
      setNow(tNow);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run]); // eslint-disable-line react-hooks/exhaustive-deps

  const elapsed = run ? (run.done ? run.tEnd : Math.min(run.tEnd, ((now - run.t0) / 1000) * run.speed)) : 0;
  const running = !!run && !run.done;
  const vol = run ? Math.min(200, (elapsed / run.tFull) * 200) : 0;
  const cupOn = !!run;

  /* ── układ ── */
  const rigTop = narrow ? 8 : 14;
  const rigH = narrow ? 250 : H - 24;
  const rigWAvail = narrow ? W - 150 : W * 0.56;
  const k = Math.min(rigH / 48.8, rigWAvail / 55);
  const ox = 8 + 16 * k;
  const oy = rigTop + 44 * k;
  const X = (cx: number) => ox + cx * k;
  const Y = (cy: number) => oy - cy * k;
  const fs = narrow ? 17 : 15;

  /* strumień */
  const yEnd = cupOn ? CUP_H : 0;
  const tauEnd = Math.sqrt((2 * (Y0 - yEnd)) / G);
  const xCup = m.v * Math.sqrt((2 * (Y0 - CUP_H)) / G);
  const pts: string[] = [];
  for (let i = 0; i <= 24; i++) {
    const tau = (tauEnd * i) / 24;
    pts.push(`${X(m.v * tau).toFixed(1)},${Y(Y0 - (G * tau * tau) / 2).toFixed(1)}`);
  }
  const streamW = Math.max(2, (d / 10) * k * 1.1);
  const level = Y0 + h;

  /* tabela */
  const maxRows = narrow ? 5 : 6;
  const shown = rows.slice(-maxRows);
  const first = rows.length - shown.length;
  const tx0 = narrow ? 10 : X(38) + 18;
  const tx1 = W - (narrow ? 10 : 16);
  const tw = tx1 - tx0;
  const rowH = narrow ? 26 : 30;
  const ty0 = narrow ? oy + 1.4 * k + Math.max(14, 1.6 * k) + 22 : 168;
  const cols = [0.17, 0.17, 0.18, 0.18, 0.3];
  const colX: number[] = [];
  cols.reduce((acc, c) => (colX.push(tx0 + acc * tw), acc + c), 0);
  const heads = ["h [cm]", "d [mm]", "z [cm]", "t [s]", "zmiana"];
  const tfs = narrow ? 17 : 14.5;

  /* panel: stoper, odczyt, przyciski */
  const px0 = narrow ? W - 140 : tx0;
  const pw = narrow ? 132 : Math.min(170, tw * 0.48);
  const swY = narrow ? 12 : 16;
  const btnY = narrow ? 152 : 100;
  const btnW = narrow ? 132 : Math.min(150, (tw - 12) / 2);

  const zmiana = (i: number) => {
    if (i === 0) return { t: "—", warn: false };
    const a = rows[i - 1]!;
    const b = rows[i]!;
    const dh = a.h !== b.h;
    const dd = a.d !== b.d;
    if (dh && dd) return { t: "h i d naraz!", warn: true };
    if (dh) return { t: "tylko h", warn: false };
    if (dd) return { t: "tylko d", warn: false };
    return { t: "powtórka", warn: false };
  };

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Wypływ wody z butelki: h = ${h} cm, d = ${fmt(d)} mm, zasięg ok. ${Math.round(m.z)} cm`}>
      <g fontFamily={FONT}>
        {/* tacka */}
        <g pointerEvents="none">
          <rect x={X(-14)} y={Y(0)} width={(RULER + 17) * k} height={1.4 * k} rx={3} fill={F.panel} stroke={F.line} />
          {/* podstawka */}
          <rect x={X(-BOTTLE_W - 1)} y={Y(STAND)} width={(BOTTLE_W + 2) * k} height={STAND * k} rx={4} fill="rgba(255,255,255,0.06)" stroke={F.line} />
          {!narrow && (
            <text x={X(-BOTTLE_W / 2)} y={Y(STAND / 2)} dy="0.36em" textAnchor="middle" fontSize={13} fill={F.dim}>
              podstawka
            </text>
          )}
        </g>

        {/* linijka na tacce */}
        <SvgPart id="linijka" anchor={[X(RULER - 3), Y(0) + 3.2 * k]}>
          <g pointerEvents="none">
            <rect x={X(0)} y={Y(0) + 1.4 * k} width={RULER * k} height={Math.max(14, 1.6 * k)} fill="rgba(242,193,78,0.10)" stroke={F.light} strokeOpacity={0.5} />
            {Array.from({ length: RULER + 1 }, (_, i) => (
              <line key={i} x1={X(i)} y1={Y(0) + 1.4 * k} x2={X(i)} y2={Y(0) + 1.4 * k + (i % 5 === 0 ? 8 : 4)} stroke={F.light} strokeOpacity={0.7} />
            ))}
            {[0, 10, 20, 30].map((i) => (
              <text key={i} x={X(i)} y={Y(0) + 1.4 * k + Math.max(14, 1.6 * k) + (narrow ? 15 : 14)} textAnchor="middle" fontSize={narrow ? 17 : 13} fill={F.muted}>
                {i}
              </text>
            ))}
            {!cupOn && (
              <>
                <line x1={X(m.z)} y1={Y(0) - 4} x2={X(m.z)} y2={Y(0) + 1.4 * k + 12} stroke={F.accent} strokeWidth={2.4} />
                <line x1={X(0)} y1={Y(0) - 6} x2={X(m.z)} y2={Y(0) - 6} stroke={F.accent} strokeOpacity={0.6} strokeDasharray="3 3" />
              </>
            )}
          </g>
        </SvgPart>
        {/* butelka z wodą */}
        <SvgPart id="butelka" anchor={[X(-BOTTLE_W / 2), Y(STAND + BOTTLE_H) - 12]}>
          <g pointerEvents="none">
            <rect x={X(-BOTTLE_W)} y={Y(level)} width={BOTTLE_W * k} height={(level - STAND) * k} fill={F.minus} fillOpacity={0.32} />
            <line x1={X(-BOTTLE_W)} y1={Y(level)} x2={X(0)} y2={Y(level)} stroke={F.minus} strokeWidth={2} />
            <path
              d={`M${X(-BOTTLE_W)},${Y(STAND + BOTTLE_H)} L${X(-BOTTLE_W)},${Y(STAND) - 6} Q${X(-BOTTLE_W)},${Y(STAND)} ${X(-BOTTLE_W) + 6},${Y(STAND)} L${X(0) - 6},${Y(STAND)} Q${X(0)},${Y(STAND)} ${X(0)},${Y(STAND) - 6} L${X(0)},${Y(STAND + BOTTLE_H)}`}
              fill="none"
              stroke={F.metal}
              strokeOpacity={0.75}
              strokeWidth={2}
            />
            {/* kreska markerem na poziomie wody */}
            <line x1={X(-BOTTLE_W) - 5} y1={Y(level)} x2={X(-BOTTLE_W) + 10} y2={Y(level)} stroke={F.text} strokeWidth={2.4} />
            {/* wymiar h: od otworu do powierzchni wody */}
            <line x1={X(-BOTTLE_W - 2.4)} y1={Y(Y0)} x2={X(-BOTTLE_W - 2.4)} y2={Y(level)} stroke={F.minus} strokeWidth={1.6} />
            <line x1={X(-BOTTLE_W - 3.3)} y1={Y(Y0)} x2={X(-BOTTLE_W - 1.5)} y2={Y(Y0)} stroke={F.minus} strokeWidth={1.6} />
            <line x1={X(-BOTTLE_W - 3.3)} y1={Y(level)} x2={X(-BOTTLE_W - 1.5)} y2={Y(level)} stroke={F.minus} strokeWidth={1.6} />
            <line x1={X(-BOTTLE_W - 2.4)} y1={Y(Y0)} x2={X(0)} y2={Y(Y0)} stroke={F.minus} strokeOpacity={0.45} strokeDasharray="3 3" />
            <text
              transform={`translate(${X(-BOTTLE_W - 2.4) - (narrow ? 9 : 10)} ${(Y(Y0) + Y(level)) / 2}) rotate(-90)`}
              textAnchor="middle"
              fontSize={narrow ? 15.5 : 15}
              fontWeight={700}
              fill={F.minus}
            >
              {`h = ${h} cm`}
            </text>
          </g>
        </SvgPart>

        {/* dzbanek: w czasie pomiaru dolewamy wodę do kreski */}
        {running && (
          <g pointerEvents="none">
            <path
              d={`M${X(-BOTTLE_W - 5)},${Y(44)} l${4 * k},${-0.5 * k} l${1.5 * k},${2.6 * k} l${-0.6 * k},${0.8 * k} l${-4.5 * k},${0.4 * k} z`}
              fill="rgba(255,255,255,0.07)"
              stroke={F.metal}
              strokeOpacity={0.6}
            />
            <line x1={X(-BOTTLE_W + 0.6)} y1={Y(41)} x2={X(-BOTTLE_W + 1)} y2={Y(level)} stroke={F.minus} strokeOpacity={0.6} strokeWidth={2} strokeDasharray="6 4">
              <animate attributeName="stroke-dashoffset" from="10" to="0" dur="0.4s" repeatCount="indefinite" />
            </line>
          </g>
        )}

        {/* otwór */}
        <SvgPart id="otwor" anchor={[X(2.4), Y(Y0) - 16]}>
          <circle cx={X(0)} cy={Y(Y0)} r={Math.max(3.5, streamW / 2 + 1.5)} fill={F.ink} stroke={F.text} strokeWidth={1.4} pointerEvents="none" />
        </SvgPart>

        {/* strumień */}
        <SvgPart id="strumien" anchor={[X(m.z * 0.5), Y(Y0 - (Y0 - yEnd) * 0.25) - 16]}>
          <polyline points={pts.join(" ")} fill="none" stroke={F.minus} strokeOpacity={0.9} strokeWidth={streamW} strokeLinecap="round" pointerEvents="none" />
          {running && (
            <polyline points={pts.join(" ")} fill="none" stroke={F.text} strokeOpacity={0.45} strokeWidth={Math.max(1, streamW * 0.35)} strokeDasharray="3 9" pointerEvents="none">
              <animate attributeName="stroke-dashoffset" from="12" to="0" dur="0.3s" repeatCount="indefinite" />
            </polyline>
          )}
        </SvgPart>

        {/* stoper i kubek 200 ml */}
        <SvgPart id="stoper" anchor={[px0 + pw - 24, swY + 24]}>
          <g pointerEvents="none">
            {cupOn && (
              <g>
                <rect x={X(xCup - CUP_R)} y={Y(vol / (Math.PI * CUP_R * CUP_R))} width={2 * CUP_R * k} height={(vol / (Math.PI * CUP_R * CUP_R)) * k} fill={F.minus} fillOpacity={0.4} />
                <path d={`M${X(xCup - CUP_R)},${Y(CUP_H)} L${X(xCup - CUP_R)},${Y(0)} L${X(xCup + CUP_R)},${Y(0)} L${X(xCup + CUP_R)},${Y(CUP_H)}`} fill="none" stroke={F.metal} strokeWidth={1.8} />
                <line x1={X(xCup + CUP_R) - 10} y1={Y(CUP_200)} x2={X(xCup + CUP_R)} y2={Y(CUP_200)} stroke={F.text} strokeWidth={2} />
                <text x={X(xCup + CUP_R) + 5} y={Y(CUP_200)} dy="0.36em" fontSize={narrow ? 15 : 13} fill={F.muted}>
                  200 ml
                </text>
              </g>
            )}
            <rect x={px0} y={swY} width={pw} height={58} rx={14} fill="rgba(255,255,255,0.05)" stroke={run ? F.accent : F.line} />
            <text x={px0 + 12} y={swY + 17} fontSize={narrow ? 14 : 12.5} fill={F.muted}>
              {running ? (narrow ? `film ${run!.speed}× szybciej` : `stoper · film ${run!.speed}× szybciej`) : "stoper"}
            </text>
            <text x={px0 + pw / 2} y={swY + 42} textAnchor="middle" fontSize={narrow ? 24 : 24} fontWeight={700} fill={run ? F.accent : F.dim} fontFamily={MONO}>
              {`${fmt(elapsed, 1)} s`}
            </text>
          </g>
        </SvgPart>

        {/* odczyt prędkości i zasięgu */}
        <g pointerEvents="none">
          <text x={narrow ? px0 : px0 + pw + 14} y={narrow ? swY + 86 : swY + 16} fontSize={narrow ? 15 : 14} fill={F.muted}>
            prędkość wypływu
          </text>
          <text x={narrow ? px0 : px0 + pw + 14} y={narrow ? swY + 107 : swY + 37} fontSize={17} fontWeight={700} fill={F.text}>
            {`v ≈ ${fmt(m.v / 100, 2)} m/s`}
          </text>
          <text x={narrow ? px0 : px0 + pw + 14} y={narrow ? swY + 130 : swY + 59} fontSize={17} fontWeight={700} fill={F.accent}>
            {`z ≈ ${fmt(m.z, 0)} cm`}
          </text>
        </g>

        <Button x={px0} y={btnY} w={btnW} fs={narrow ? 16 : 15} label={running ? "Mierzę…" : "Zmierz czas"} onClick={() => !running && start()} />
        <Button
          x={narrow ? px0 : px0 + btnW + 12}
          y={narrow ? btnY + 50 : btnY}
          w={btnW}
          fs={narrow ? 16 : 15}
          color={F.muted}
          label="Wyczyść"
          onClick={() => {
            setRows([]);
            setRun(null);
          }}
        />

        {/* tabela pomiarów */}
        <SvgPart id="tabela" anchor={[tx1 - 14, ty0 + rowH / 2]}>
          <g pointerEvents="none">
            {heads.map((t, i) => (
              <text key={t} x={colX[i]! + 6} y={ty0 + rowH / 2} dy="0.36em" fontSize={tfs} fontWeight={700} fill={F.muted}>
                {t}
              </text>
            ))}
            <line x1={tx0} y1={ty0 + rowH} x2={tx1} y2={ty0 + rowH} stroke={F.line} />
            {shown.length === 0 && (
              <text x={tx0 + 6} y={ty0 + rowH * 1.6} dy="0.36em" fontSize={tfs} fill={F.dim}>
                pusta – kliknij „Zmierz czas”
              </text>
            )}
            {shown.map((r, j) => {
              const i = first + j;
              const y = ty0 + rowH * (j + 1);
              const zm = zmiana(i);
              const prev = i > 0 ? rows[i - 1] : undefined;
              const last = i === rows.length - 1;
              const cells = [String(r.h), fmt(r.d, 1), fmt(r.z, r.z % 1 ? 1 : 0), fmt(r.t, 1)];
              const changed = [prev && prev.h !== r.h, prev && prev.d !== r.d, false, false];
              return (
                <g key={i}>
                  {last && <rect x={tx0} y={y} width={tw} height={rowH} fill={zm.warn ? F.plus : F.accent} fillOpacity={0.07} />}
                  {cells.map((c, ci) => (
                    <text key={ci} x={colX[ci]! + 6} y={y + rowH / 2} dy="0.36em" fontSize={tfs} fontWeight={changed[ci] ? 700 : 500} fill={changed[ci] ? (zm.warn ? F.plus : F.accent) : F.text} fontFamily={MONO}>
                      {c}
                    </text>
                  ))}
                  <text x={colX[4]! + 6} y={y + rowH / 2} dy="0.36em" fontSize={tfs - 1} fontWeight={zm.warn ? 700 : 500} fill={zm.warn ? F.plus : F.muted}>
                    {zm.t}
                  </text>
                  <line x1={tx0} y1={y + rowH} x2={tx1} y2={y + rowH} stroke={F.line} strokeOpacity={0.5} />
                </g>
              );
            })}
          </g>
        </SvgPart>
      </g>
    </SvgStage>
  );
}
