/**
 * Dane z innych źródeł: odczyt z wykresu, porównanie dwóch odczytów i pułapka uciętej osi (SVG).
 * Do lekcji fizyki kl. VII „Dane z innych źródeł: pogoda, klimat, sport”. Wzorowane na `matematyka/uczciwa-os`.
 *
 * Zestawy danych (dokładnie z lekcji):
 *   pogoda  – dobowy przebieg temperatury w słoneczny dzień w maju (co 3 h: 11, 9, 8, 14, 20, 23, 21, 16, 12 °C), wykres liniowy,
 *   klimat  – średnia temperatura roczna w Polsce w dekadach 1961–2020 (7,5 … 9,4 °C), wykres liniowy,
 *   sport   – średnia prędkość sprintera na kolejnych 20 m, liczona z międzyczasów 2,9; 4,7; 6,3; 7,9; 9,6 s (v = 20 m : Δt), słupki,
 *   baterie – reklama: bateria A 10,0 h, bateria B 10,4 h, słupki.
 * Kliknięcie punktu/słupka ustawia odczyt A, drugie – odczyt B (trzecie zaczyna od nowa). Przerywane linie prowadzą
 * od punktu do obu osi. Pod tytułem: odczyty, zmiana B − A, a dla danych w czasie – tempo zmiany (°C/h, °C na 10 lat);
 * dla słupków – ile razy naprawdę i ile razy „na rysunku”. Suwak `start` przesuwa początek osi pionowej (ucięta oś).
 *
 * Elementy (id → YAML `parts`): wykres, os, odczyt, porownanie.
 * Stan (`params` / `state` / `controls`):
 *   dane  ("pogoda" | "klimat" | "sport" | "baterie"),
 *   start (początek osi pionowej; ograniczany do wartości poniżej największej danej),
 *   a, b  (numery punktów A i B od 0; -1 = brak) – kroki przewodnika ustawiają je, uczeń zmienia kliknięciem.
 */
import { useId } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { F, FONT, fmt, liczba, useElementSize, viewWidth } from "./svg-wspolne";
import { useTween } from "../matematyka/wspolne-2d";
import { useStepLocal } from "../matematyka/zegar-skoki-wspolne";

const H = 440;

interface Dane {
  tytul: string;
  tytulKrotko: string;
  typ: "linia" | "slupki";
  etyk: string[];
  etykKrotko: string[];
  /** położenie na osi poziomej (godziny) – tylko dla osi liczbowej */
  x?: number[];
  v: number[];
  jedn: string;
  cyfry: number;
  /** jak opisać tempo zmiany (dane w czasie) */
  tempo?: "h" | "dekada";
  osX: string;
  osXKrotko: string;
  nazwa: (i: number) => string;
}

const GODZ = [0, 3, 6, 9, 12, 15, 18, 21, 24];
const MIEDZYCZASY = [0, 2.9, 4.7, 6.3, 7.9, 9.6];
const DEKADY = ["1961–1970", "1971–1980", "1981–1990", "1991–2000", "2001–2010", "2011–2020"];

const DANE: Record<string, Dane> = {
  pogoda: {
    tytul: "Temperatura powietrza w słoneczny dzień w maju",
    tytulKrotko: "Temperatura w maju",
    typ: "linia",
    etyk: GODZ.map((g) => `${g}:00`),
    etykKrotko: GODZ.map((g) => `${g}:00`),
    x: GODZ,
    v: [11, 9, 8, 14, 20, 23, 21, 16, 12],
    jedn: "°C",
    cyfry: 0,
    tempo: "h",
    osX: "godzina",
    osXKrotko: "godzina",
    nazwa: (i) => `${GODZ[i]}:00`,
  },
  klimat: {
    tytul: "Średnia temperatura roczna w Polsce (dane IMGW-PIB, w przybliżeniu)",
    tytulKrotko: "Średnia roczna w Polsce",
    typ: "linia",
    etyk: DEKADY,
    etykKrotko: DEKADY.map((d) => `${d.slice(2, 4)}–${d.slice(-2)}`),
    v: [7.5, 7.7, 8.0, 8.3, 8.6, 9.4],
    jedn: "°C",
    cyfry: 1,
    tempo: "dekada",
    osX: "dekada",
    osXKrotko: "dekada (19…/20…)",
    nazwa: (i) => DEKADY[i]!,
  },
  sport: {
    tytul: "Sprint na 100 m: średnia prędkość na kolejnych 20 m",
    tytulKrotko: "Sprint 100 m: prędkość",
    typ: "slupki",
    etyk: [0, 1, 2, 3, 4].map((i) => `${i * 20}–${i * 20 + 20} m`),
    etykKrotko: [0, 1, 2, 3, 4].map((i) => `${i * 20}–${i * 20 + 20}`),
    v: [0, 1, 2, 3, 4].map((i) => Math.round((20 / (MIEDZYCZASY[i + 1]! - MIEDZYCZASY[i]!)) * 10) / 10),
    jedn: "m/s",
    cyfry: 1,
    osX: "odcinek trasy",
    osXKrotko: "odcinek [m]",
    nazwa: (i) => `odcinek ${i * 20}–${i * 20 + 20} m`,
  },
  baterie: {
    tytul: "Reklama: jak długo działa bateria do latarki",
    tytulKrotko: "Reklama baterii",
    typ: "slupki",
    etyk: ["bateria A", "bateria B"],
    etykKrotko: ["bateria A", "bateria B"],
    v: [10.0, 10.4],
    jedn: "h",
    cyfry: 1,
    osX: "",
    osXKrotko: "",
    nazwa: (i) => (i === 0 ? "bateria A" : "bateria B"),
  },
};

const KOL_A = F.accent;
const KOL_B = F.violet;
const SERIA = F.cold;

function niceStep(span: number): number {
  const raw = span / 5;
  for (const s of [0.1, 0.2, 0.5, 1, 2, 5, 10]) if (s >= raw - 1e-9) return s;
  return 10;
}

function razy(v: number): string {
  if (!Number.isFinite(v)) return "∞";
  const digits = v < 1.1 ? 2 : 1;
  const r = Math.round(v * 10 ** digits) / 10 ** digits;
  const s = liczba(r, digits);
  if (Number.isInteger(r)) return `${s} ${r === 1 ? "raz" : "razy"}`;
  return `${s} raza`;
}

const znak = (v: number, cyfry: number) => (v > 0 ? "+" : v < 0 ? "−" : "") + liczba(Math.abs(v), cyfry);

export default function DaneZWykresu() {
  const scene = useScene();
  const klucz = String(useSceneValue("dane", "pogoda"));
  const D = DANE[klucz] ?? DANE.pogoda!;
  const n = D.v.length;
  const vmax = Math.max(...D.v);
  const startRaw = Math.max(0, Number(useSceneValue("start", 0)) || 0);
  const start = Math.min(startRaw, Math.round((vmax - 0.1) * 10) / 10);
  const aP = Number(useSceneValue("a", -1));
  const bP = Number(useSceneValue("b", -1));
  const ok = (i: number) => (Number.isInteger(i) && i >= 0 && i < n ? i : -1);
  const [sel, setSel] = useStepLocal<[number, number]>([ok(aP), ok(bP)], `${klucz}|${aP}|${bP}`);
  const [a, b] = sel;
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 420, 900);
  const narrow = W < 620;
  const clipId = `dzw-obszar-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  /* górna granica osi: tak, żeby najwyższa wartość zajmowała ok. 85% wysokości wykresu */
  const step = niceStep((vmax - start) / 0.85);
  const top = Math.ceil((start + (vmax - start) / 0.85) / step - 1e-9) * step;
  const [s0, t0] = useTween([start, top], 6, scene.motion > 0);
  const ucieta = start > 0;

  /* obszar wykresu */
  const fs = narrow ? 16 : 15.5;
  const lineH = narrow ? 24 : 24;
  const cTop = narrow ? 150 : 146;
  const cBot = H - (narrow ? 50 : 48);
  const cx0 = narrow ? 52 : 70;
  const cx1 = W - (narrow ? 14 : 24);
  const Y = (v: number) => cBot - ((v - s0!) / (t0! - s0!)) * (cBot - cTop);
  const slot = (cx1 - cx0) / n;
  const PX = (i: number) => (D.x ? cx0 + 14 + ((D.x[i]! - D.x[0]!) / (D.x[n - 1]! - D.x[0]!)) * (cx1 - cx0 - 28) : cx0 + slot * (i + 0.5));
  const ticks: number[] = [];
  for (let t = Math.ceil(start / step - 1e-9) * step; t <= top + 1e-9; t += step) ticks.push(Math.round(t * 100) / 100);
  const barW = Math.min(narrow ? 48 : 70, slot * 0.6);

  const click = (i: number) => (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    if (a < 0) setSel([i, -1]);
    else if (b < 0 && i !== a) setSel([a, i]);
    else setSel([i, -1]);
  };

  const val = (i: number) => `${fmt(D.v[i]!, D.cyfry)} ${D.jedn}`;
  const nm = (i: number) => (narrow ? D.etykKrotko[i]! : D.nazwa(i));

  /* opis porównania */
  let zmiana = "";
  let uwaga = "";
  let uwagaWarn = false;
  if (a >= 0 && b >= 0) {
    const [p, q] = D.typ === "linia" && b < a ? [b, a] : [a, b];
    const dv = D.v[q]! - D.v[p]!;
    if (D.tempo === "h") {
      const dt = D.x![q]! - D.x![p]!;
      zmiana = `od ${D.nazwa(p)} do ${D.nazwa(q)}: ${znak(dv, D.cyfry)} ${D.jedn} w ${dt} h`;
      uwaga = `tempo zmiany: ${znak(dv, D.cyfry)} ${D.jedn} : ${dt} h = ${znak(dv / dt, 1)} °C/h`;
    } else if (D.tempo === "dekada") {
      const lat = 10 * (q - p);
      zmiana = `${narrow ? D.etykKrotko[p] : D.nazwa(p)} → ${narrow ? D.etykKrotko[q] : D.nazwa(q)}: ${znak(dv, 1)} °C w ${lat} lat`;
      uwaga = `tempo: ${znak(dv / (lat / 10), 2)} °C na każde 10 lat`;
    } else {
      zmiana = `B − A = ${znak(dv, D.cyfry)} ${D.jedn} · naprawdę B : A = ${razy(D.v[q]! / D.v[p]!)}`;
      if (ucieta) {
        const hp = D.v[p]! - start;
        const hq = D.v[q]! - start;
        uwagaWarn = true;
        uwaga = hp <= 1e-9 ? `na rysunku słupek A w ogóle zniknął!` : `na rysunku słupek B jest ${razy(hq / hp)} wyższy!`;
      } else uwaga = "oś od zera – wysokości słupków mówią prawdę";
    }
  }

  const zigzag = ucieta && (
    <path d={`M${cx0 - 9},${cBot - 10} l6,-5 l6,5 l6,-5`} fill="none" stroke={F.plus} strokeWidth={2.4} />
  );

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${D.tytul}; oś pionowa od ${liczba(start, 1)} ${D.jedn}`}>
      <g fontFamily={FONT}>
        <defs>
          <clipPath id={clipId}>
            <rect x={cx0} y={cTop - 14} width={cx1 - cx0} height={cBot - cTop + 14} />
          </clipPath>
        </defs>

        {/* tytuł i odczyty */}
        <SvgPart id="odczyt" anchor={[W - 30, 18]}>
          <g pointerEvents="none">
            <text x={14} y={22} fontSize={fs} fontWeight={700} fill={F.muted}>
              {narrow ? `${D.tytulKrotko} [${D.jedn}]` : D.tytul}
            </text>
            {a < 0 ? (
              <text x={14} y={22 + lineH * 1.1} fontSize={fs} fill={F.text}>
                {narrow ? "Kliknij punkt – odczytasz wartość." : "Kliknij punkt lub słupek: to odczyt A. Potem drugi: odczyt B."}
              </text>
            ) : (
              <text x={14} y={22 + lineH * 1.1} fontSize={fs} fill={F.text}>
                <tspan fill={KOL_A} fontWeight={700}>A </tspan>
                <tspan>{`${nm(a)}: ${val(a)}`}</tspan>
                {b >= 0 && (
                  <>
                    <tspan fill={F.dim}>{"   ·   "}</tspan>
                    <tspan fill={KOL_B} fontWeight={700}>B </tspan>
                    <tspan>{`${nm(b)}: ${val(b)}`}</tspan>
                  </>
                )}
              </text>
            )}
          </g>
        </SvgPart>
        <SvgPart id="porownanie" anchor={[W - 30, 22 + lineH * 2.2]}>
          <g pointerEvents="none">
            {a >= 0 && b < 0 && (
              <text x={14} y={22 + lineH * 2.2} fontSize={fs} fill={F.dim}>
                {narrow ? "Kliknij drugi punkt (B)." : "Kliknij drugi punkt (B), żeby porównać."}
              </text>
            )}
            {zmiana && (
              <text x={14} y={22 + lineH * 2.2} fontSize={fs} fontWeight={600} fill={F.text}>
                {zmiana}
              </text>
            )}
            {uwaga && (
              <text x={14} y={22 + lineH * 3.25} fontSize={fs} fontWeight={700} fill={uwagaWarn ? F.plus : F.accent}>
                {uwaga}
              </text>
            )}
          </g>
        </SvgPart>

        {/* oś pionowa */}
        <SvgPart id="os" anchor={[cx0 - 26, cTop - 26]}>
          <g pointerEvents="none">
            {ticks.map((t) => (
              <g key={t}>
                <line x1={cx0} y1={Y(t)} x2={cx1} y2={Y(t)} stroke={F.text} strokeOpacity={0.07} />
                <text x={cx0 - 8} y={Y(t)} dy="0.36em" textAnchor="end" fontSize={narrow ? 15 : 13.5} fill={t === start && ucieta ? F.plus : F.muted} fontWeight={t === start && ucieta ? 700 : 400}>
                  {liczba(t, 1)}
                </text>
              </g>
            ))}
            <text x={cx0 - 8} y={cTop - 22} textAnchor="end" fontSize={narrow ? 15 : 13.5} fill={F.muted}>
              {D.jedn}
            </text>
            <line x1={cx0} y1={cTop - 12} x2={cx0} y2={cBot} stroke={ucieta ? F.plus : F.line} strokeWidth={2} />
            <line x1={cx0} y1={cBot} x2={cx1} y2={cBot} stroke={F.text} strokeOpacity={0.5} strokeWidth={2} />
            {zigzag}
            {ucieta && (
              <text x={cx0 + 10} y={cTop - 22} fontSize={narrow ? 15 : 14} fontWeight={600} fill={F.plus}>
                {`oś zaczyna się od ${liczba(start, 1)} ${D.jedn}, nie od 0!`}
              </text>
            )}
          </g>
        </SvgPart>

        {/* podpisy osi poziomej */}
        <g pointerEvents="none">
          {D.etyk.map((e, i) => {
            const co = D.x && narrow ? i % 2 === 0 : true;
            if (!co) return null;
            return (
              <text key={e} x={PX(i)} y={cBot + 20} textAnchor="middle" fontSize={narrow ? 15 : 13.5} fill={i === a ? KOL_A : i === b ? KOL_B : F.muted} fontWeight={i === a || i === b ? 700 : 400}>
                {narrow ? D.etykKrotko[i] : e}
              </text>
            );
          })}
          {D.osX && (
            <text x={cx1} y={cBot + 40} textAnchor="end" fontSize={narrow ? 14 : 13} fill={F.dim}>
              {narrow ? D.osXKrotko : D.osX}
            </text>
          )}
        </g>

        {/* seria danych */}
        <SvgPart id="wykres" anchor={[PX(n - 1), Y(D.v[n - 1]!) - 26]}>
          <g clipPath={`url(#${clipId})`}>
            {D.typ === "linia" ? (
              <polyline points={D.v.map((v, i) => `${PX(i).toFixed(1)},${Y(v).toFixed(1)}`).join(" ")} fill="none" stroke={SERIA} strokeWidth={2.6} strokeLinejoin="round" pointerEvents="none" />
            ) : (
              D.v.map((v, i) => {
                const gone = v <= s0! + 1e-6;
                return (
                  <g key={i} pointerEvents="none">
                    <rect
                      x={PX(i) - barW / 2}
                      y={Y(v)}
                      width={barW}
                      height={Math.max(0, cBot - Y(v))}
                      rx={3}
                      fill={i === a ? KOL_A : i === b ? KOL_B : SERIA}
                      fillOpacity={i === a || i === b ? 0.75 : 0.55}
                    />
                    {gone && (
                      <text x={PX(i)} y={cBot - 8} textAnchor="middle" fontSize={17} fontWeight={700} fill={F.plus}>
                        ?
                      </text>
                    )}
                  </g>
                );
              })
            )}
          </g>
          {/* punkty / pola kliknięcia */}
          {D.v.map((v, i) => {
            const on = i === a || i === b;
            const col = i === a ? KOL_A : i === b ? KOL_B : SERIA;
            const visible = v >= s0! - 1e-6;
            return (
              <g key={i} role="button" aria-label={`${D.nazwa(i)}: ${val(i)}`} style={{ cursor: "pointer" }} onClick={click(i)}>
                {D.typ === "linia" ? (
                  <rect x={PX(i) - Math.min(22, slot / 2)} y={cTop - 14} width={Math.min(44, slot)} height={cBot - cTop + 14} fill="transparent" />
                ) : (
                  <rect x={PX(i) - slot / 2 + 2} y={cTop - 14} width={slot - 4} height={cBot - cTop + 14} fill="transparent" />
                )}
                {D.typ === "linia" && visible && <circle cx={PX(i)} cy={Y(v)} r={on ? 7.5 : 5} fill={on ? col : F.ink} stroke={col} strokeWidth={2.4} pointerEvents="none" />}
              </g>
            );
          })}
          {/* linie odczytu do osi */}
          {[a, b].map((i, j) =>
            i >= 0 && D.v[i]! >= s0! - 1e-6 ? (
              <g key={j} pointerEvents="none">
                <line x1={cx0} y1={Y(D.v[i]!)} x2={PX(i)} y2={Y(D.v[i]!)} stroke={j === 0 ? KOL_A : KOL_B} strokeWidth={1.8} strokeDasharray="5 4" />
                {D.typ === "linia" && <line x1={PX(i)} y1={Y(D.v[i]!)} x2={PX(i)} y2={cBot} stroke={j === 0 ? KOL_A : KOL_B} strokeWidth={1.8} strokeDasharray="5 4" />}
                {(() => {
                  const txt = `${j === 0 ? "A" : "B"}: ${val(i)}`;
                  const lfs = narrow ? 16 : 15;
                  const w = txt.length * lfs * 0.58 + 14;
                  const right = PX(i) > (cx0 + cx1) / 2;
                  const x0 = right ? PX(i) - 12 - w : PX(i) + 12;
                  const yc = Math.max(cTop - 2, Y(D.v[i]!) - 20);
                  return (
                    <g>
                      <rect x={x0} y={yc - lfs * 0.78} width={w} height={lfs * 1.56} rx={lfs * 0.78} fill="rgba(10,9,26,0.88)" stroke={j === 0 ? KOL_A : KOL_B} strokeOpacity={0.5} />
                      <text x={x0 + w / 2} y={yc} dy="0.36em" textAnchor="middle" fontSize={lfs} fontWeight={700} fill={j === 0 ? KOL_A : KOL_B}>
                        {txt}
                      </text>
                    </g>
                  );
                })()}
              </g>
            ) : null,
          )}
        </SvgPart>
      </g>
    </SvgStage>
  );
}

