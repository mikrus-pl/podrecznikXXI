/**
 * Temperatura, energia wewnętrzna i przewodzenie ciepła (SVG) – lekcja t-iii-1 (fizyka kl. I LO). Trzy tryby (`tryb`):
 *
 * 1. "kubek-jezioro" – kubek wrzątku (250 g, 100 °C) i jezioro (ok. 1 mld kg wody, 10 °C). Kropki to cząsteczki,
 *    ogonek = droga z ostatnich 0,15 s (szybkość). Średnia Eₖ jednej cząsteczki ∝ T w kelwinach, więc szybkość
 *    ∝ √T: przy 100 °C cząsteczki są średnio tylko ok. 15% szybsze niż przy 10 °C (373 K : 283 K = 1,32 dla Eₖ).
 *    Energia wewnętrzna ≈ liczba cząsteczek × średnia energia (uproszczenie: liczymy energię ruchu cieplnego),
 *    jezioro ma jej ok. 3 mld razy więcej.
 *    Elementy: "kubek", "jezioro", "srednia-ek", "energia-wewnetrzna".
 *    Stan: tKubek (°C, domyślnie 100), tJezioro (°C, domyślnie 10), pokaz (1 = tylko temperatura, 2 = też energia
 *    wewnętrzna), odtwarzaj (ruch bez końca), jakosciowo (true: wersja dla szkoły podstawowej – bez znaku
 *    proporcjonalności, bez ilorazu średnich energii „× 1,32” i bez liczb cząsteczek w zapisie 10²⁴; domyślnie false).
 * 2. "plytka-dywanik" – stopa (skóra 34 °C) na płytce i na dywaniku o tej samej temperaturze (21 °C).
 *    Model styku dwóch ciał: temperatura skóry przy styku t_s = (e₁·34 + e₂·t)/(e₁ + e₂), strumień ciepła
 *    ∝ e₁e₂/(e₁ + e₂)·(34 − t), gdzie e = √(kρc) – „chłonność cieplna” (typowe wartości: skóra 1100,
 *    płytka ceramiczna 1590, dywan wełniany 115 J/(m²·K·s^½)). Wynik: skóra przy płytce ok. 26 °C, przy dywaniku
 *    ok. 33 °C, płytka zabiera ciepło ok. 6 razy szybciej. Kropki ciepła wnikają w płytkę ok. 2 razy głębiej
 *    (√(k/ρc) – dyfuzyjność).
 *    Elementy: "stopa", "plytka", "dywanik", "strumien", "styk".  Stan: tPodloga (°C, 21), stopa (bool, true), odtwarzaj.
 * 3. "skale" – spięte osie °C i K (T = t + 273,15), znacznik temperatury, zero bezwzględne, różnica Δt = ΔT.
 *    Elementy: "os-celsjusza", "os-kelvina", "zero-bezwzgledne", "znacznik", "roznica".
 *    Stan: t (°C, suwak może zejść poniżej −273,15 – znacznik zatrzymuje się na zerze bezwzględnym), roznica (bool:
 *    herbata stygnie z 80 °C do 30 °C).
 */
import { useMemo } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { F, FONT, clamp, useElementSize, viewWidth } from "./svg-wspolne";
import {
  ArrowLine,
  fm,
  mixHex,
  reflect,
  useAnimTime,
  useBurst,
} from "./krzywa-grzania-wspolne";

const H = 460;
const M_KUBEK = 0.25; // kg
const M_JEZIORO = 1e9; // kg (ok. 1 mln m³)
const T_SKORA = 34;
const E_SKORA = 1100;
const E_PLYTKA = 1590;
const E_DYWAN = 115;

const kolorT = (t: number) => mixHex(F.cold, F.hot, (t - 0) / 100);

function mld(x: number) {
  if (x >= 1e9) return `${fm(x / 1e9, x >= 1e10 ? 0 : 1)} mld`;
  if (x >= 1e6) return `${fm(x / 1e6, 0)} mln`;
  return fm(x, 0);
}

export default function TemperaturaIEnergiaWewnetrzna() {
  const scene = useScene();
  const tryb = String(useSceneValue("tryb", "kubek-jezioro"));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 460, 880);
  const narrow = W < 680;
  const fs = narrow ? 16 : 15;
  const fsS = narrow ? 15 : 13.5;

  const tKubek = clamp(Number(useSceneValue("tKubek", 100)), 0, 100);
  const tJezioro = clamp(Number(useSceneValue("tJezioro", 10)), 0, 100);
  const pokaz = Number(useSceneValue("pokaz", 2)) || 2;
  const jakosciowo = !!useSceneValue("jakosciowo", false);
  const tPodloga = clamp(Number(useSceneValue("tPodloga", 21)), 0, T_SKORA);
  const stopa = useSceneValue<unknown>("stopa", true) !== false;
  const tRaw = Number(useSceneValue("t", 20));
  const roznica = !!useSceneValue("roznica", false);
  const play = !!useSceneValue("odtwarzaj", false);

  const ruchomy = tryb !== "skale";
  const burst = useBurst(
    `${tryb}|${tKubek}|${tJezioro}|${tPodloga}|${stopa}|${scene.step}`,
    6,
    scene.motion > 0 && ruchomy,
  );
  const t = useAnimTime((play || burst) && scene.motion > 0 && ruchomy);

  const gap = 16;
  const cw = (W - 3 * gap) / 2;
  const colA = gap;
  const colB = gap * 2 + cw;

  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Temperatura i energia wewnętrzna – tryb ${tryb}`}
    >
      <g fontFamily={FONT}>
        {tryb === "skale" ? (
          <Skale
            W={W}
            narrow={narrow}
            fs={fs}
            fsS={fsS}
            tRaw={tRaw}
            roznica={roznica}
          />
        ) : tryb === "plytka-dywanik" ? (
          <Plytka
            W={W}
            narrow={narrow}
            fs={fs}
            fsS={fsS}
            cw={cw}
            colA={colA}
            colB={colB}
            t={t}
            tPodloga={tPodloga}
            stopa={stopa}
          />
        ) : (
          <KubekJezioro
            W={W}
            narrow={narrow}
            fs={fs}
            fsS={fsS}
            cw={cw}
            colA={colA}
            colB={colB}
            t={t}
            tKubek={tKubek}
            tJezioro={tJezioro}
            pokaz={pokaz}
            jakosciowo={jakosciowo}
          />
        )}
      </g>
    </SvgStage>
  );
}

/* ───────────── 1. kubek i jezioro ───────────── */

interface Kol {
  W: number;
  narrow: boolean;
  fs: number;
  fsS: number;
  cw: number;
  colA: number;
  colB: number;
  t: number;
}

function useCzasteczki(n: number, seed: number) {
  return useMemo(() => {
    const rnd = seeded(seed);
    return Array.from({ length: n }, () => {
      const ang = rnd() * Math.PI * 2;
      // szybkości rozrzucone wokół średniej (jak w rozkładzie Maxwella – kilka wolnych, kilka szybkich)
      const s = 0.55 + rnd() * 0.5 + rnd() * 0.45;
      return {
        x: rnd(),
        y: rnd(),
        vx: Math.cos(ang) * s,
        vy: Math.sin(ang) * s,
      };
    });
  }, [n, seed]);
}

function Rój({
  parts,
  box,
  tC,
  t,
  r,
}: {
  parts: ReturnType<typeof useCzasteczki>;
  box: [number, number, number, number];
  tC: number;
  t: number;
  r: number;
}) {
  const [x0, y0, x1, y1] = box;
  const v = 55 * Math.sqrt((tC + 273.15) / 373.15);
  const col = kolorT(tC);
  return (
    <g pointerEvents="none">
      {parts.map((p, i) => {
        const sx = x0 + r + p.x * (x1 - x0 - 2 * r);
        const sy = y0 + r + p.y * (y1 - y0 - 2 * r);
        const X = (tt: number) => reflect(sx, p.vx * v, tt, x0 + r, x1 - r);
        const Y = (tt: number) => reflect(sy, p.vy * v, tt, y0 + r, y1 - r);
        const x = X(t);
        const y = Y(t);
        const xp = X(t - 0.15);
        const yp = Y(t - 0.15);
        return (
          <g key={i}>
            <line
              x1={xp}
              y1={yp}
              x2={x}
              y2={y}
              stroke={col}
              strokeOpacity={0.4}
              strokeWidth={2}
              strokeLinecap="round"
            />
            <circle cx={x} cy={y} r={r} fill={col} />
          </g>
        );
      })}
    </g>
  );
}

function KubekJezioro({
  W,
  narrow,
  fs,
  fsS,
  cw,
  colA,
  colB,
  t,
  tKubek,
  tJezioro,
  pokaz,
  jakosciowo,
}: Kol & { tKubek: number; tJezioro: number; pokaz: number; jakosciowo: boolean }) {
  const pK = useCzasteczki(12, 3);
  const pJ = useCzasteczki(narrow ? 40 : 56, 11);
  const TKk = tKubek + 273.15;
  const TKj = tJezioro + 273.15;
  // kubek
  const cupW = Math.min(cw * 0.5, 120);
  const cupH = 150;
  const cupX = colA + (cw - cupW) / 2 - 10;
  const cupY = 70;
  const lakeY = 112;
  const lakeH = 108;
  const UK = M_KUBEK * TKk;
  const UJ = M_JEZIORO * TKj;
  const razy = UJ / UK;
  const nK = (M_KUBEK / 0.018) * 6.022e23;
  const nJ = (M_JEZIORO / 0.018) * 6.022e23;
  const yEk = 300;
  const yU = 380;
  const barW = cw - 8;
  return (
    <g>
      <SvgPart id="kubek" anchor={[cupX + cupW + 22, cupY + 6]}>
        <text
          x={colA + cw / 2}
          y={34}
          textAnchor="middle"
          fontSize={fs}
          fontWeight={600}
          fill={F.text}
          pointerEvents="none"
        >
          {`kubek wrzątku · ${fm(tKubek, 0)} °C`}
        </text>
        <path
          d={`M${cupX},${cupY} L${cupX + 8},${cupY + cupH} Q${cupX + 10},${cupY + cupH + 8} ${cupX + 20},${cupY + cupH + 8} L${cupX + cupW - 20},${cupY + cupH + 8} Q${cupX + cupW - 10},${cupY + cupH + 8} ${cupX + cupW - 8},${cupY + cupH} L${cupX + cupW},${cupY}`}
          fill={F.panel}
          stroke={F.metal}
          strokeOpacity={0.7}
          strokeWidth={3}
        />
        <path
          d={`M${cupX + cupW - 3},${cupY + 30} q34,6 30,40 q-4,30 -34,36`}
          fill="none"
          stroke={F.metal}
          strokeOpacity={0.7}
          strokeWidth={6}
          strokeLinecap="round"
        />
        <rect
          x={cupX + 6}
          y={cupY + 18}
          width={cupW - 12}
          height={cupH - 14}
          fill={F.minus}
          fillOpacity={0.12}
        />
        <Rój
          parts={pK}
          box={[cupX + 10, cupY + 20, cupX + cupW - 10, cupY + cupH + 2]}
          tC={tKubek}
          t={t}
          r={4.5}
        />
        <text
          x={colA + cw / 2}
          y={262}
          textAnchor="middle"
          fontSize={fsS}
          fill={F.muted}
          pointerEvents="none"
        >
          {narrow || jakosciowo
            ? "250 g wody"
            : `250 g wody · ok. ${fm(nK / 1e24, 0)}·10²⁴ cząsteczek`}
        </text>
      </SvgPart>

      <SvgPart id="jezioro" anchor={[colB + cw - 18, lakeY - 22]}>
        <text
          x={colB + cw / 2}
          y={34}
          textAnchor="middle"
          fontSize={fs}
          fontWeight={600}
          fill={F.text}
          pointerEvents="none"
        >
          {`jezioro · ${fm(tJezioro, 0)} °C`}
        </text>
        <path
          d={`M${colB},${lakeY - 6} Q${colB + 10},${lakeY} ${colB + 16},${lakeY} L${colB + cw - 16},${lakeY} Q${colB + cw - 10},${lakeY} ${colB + cw},${lakeY - 6} L${colB + cw},${lakeY + lakeH + 30} L${colB},${lakeY + lakeH + 30} Z`}
          fill={F.dim}
          fillOpacity={0.18}
        />
        <path
          d={`M${colB + 10},${lakeY} L${colB + cw - 10},${lakeY} Q${colB + cw - 18},${lakeY + lakeH} ${colB + cw / 2},${lakeY + lakeH} Q${colB + 18},${lakeY + lakeH} ${colB + 10},${lakeY} Z`}
          fill={F.minus}
          fillOpacity={0.14}
          stroke={F.minus}
          strokeOpacity={0.35}
        />
        <Rój
          parts={pJ}
          box={[colB + 34, lakeY + 6, colB + cw - 34, lakeY + lakeH * 0.72]}
          tC={tJezioro}
          t={t}
          r={4.5}
        />
        <text
          x={colB + cw / 2}
          y={262}
          textAnchor="middle"
          fontSize={fsS}
          fill={F.muted}
          pointerEvents="none"
        >
          {narrow || jakosciowo
            ? "ok. 1 mld kg wody"
            : `ok. 1 mld kg wody · ok. ${fm(nJ / 1e34, 0)}·10³⁴ cząsteczek`}
        </text>
      </SvgPart>

      <SvgPart id="srednia-ek" anchor={[W - 30, yEk - 6]}>
        <g pointerEvents="none">
          <text x={colA} y={yEk} fontSize={fsS} fill={F.muted}>
            {narrow
              ? "średnia Eₖ jednej cząsteczki (temperatura)"
              : jakosciowo
                ? "średnia Eₖ jednej cząsteczki – to mierzy temperatura"
                : "średnia Eₖ jednej cząsteczki – to mierzy temperatura (∝ T w kelwinach)"}
          </text>
          {[
            { x: colA, T: TKk, tc: tKubek },
            { x: colB, T: TKj, tc: tJezioro },
          ].map((b, i) => (
            <g key={i}>
              <rect
                x={b.x}
                y={yEk + 10}
                width={barW}
                height={16}
                rx={8}
                fill={F.text}
                fillOpacity={0.06}
              />
              <rect
                x={b.x}
                y={yEk + 10}
                width={(barW * b.T) / 400}
                height={16}
                rx={8}
                fill={kolorT(b.tc)}
              />
              <text
                x={b.x}
                y={yEk + 47}
                fontSize={fs}
                fontWeight={600}
                fill={kolorT(b.tc)}
              >
                {`${fm(b.T, 0)} K`}
              </text>
            </g>
          ))}
          <text
            x={W - 16}
            y={yEk + 47}
            textAnchor="end"
            fontSize={fsS}
            fill={F.muted}
          >
            {TKk === TKj
              ? "równo"
              : jakosciowo
                ? `${TKk > TKj ? "kubek" : "jezioro"}: większa`
              : narrow
                ? `${TKk > TKj ? "kubek" : "jezioro"} ×${fm(Math.max(TKk, TKj) / Math.min(TKk, TKj), 2)}`
                : TKk > TKj
                ? `kubek: ${fm(TKk / TKj, 2)} × więcej`
                : `jezioro: ${fm(TKj / TKk, 2)} × więcej`}
          </text>
        </g>
      </SvgPart>

      {pokaz >= 2 && (
        <SvgPart id="energia-wewnetrzna" anchor={[W - 30, yU - 6]}>
          <g pointerEvents="none">
            <text x={colA} y={yU} fontSize={fsS} fill={F.muted}>
              energia wewnętrzna – suma energii wszystkich cząsteczek
            </text>
            <rect
              x={colA}
              y={yU + 10}
              width={barW}
              height={16}
              rx={8}
              fill={F.text}
              fillOpacity={0.06}
            />
            <rect x={colA} y={yU + 10} width={3} height={16} fill={F.accent} />
            <text
              x={colA}
              y={yU + 47}
              fontSize={fs}
              fontWeight={600}
              fill={F.accent}
            >
              {narrow
                ? "prawie 0 na tej skali"
                : "kubek: prawie zero na tej skali"}
            </text>
            <rect
              x={colB}
              y={yU + 10}
              width={barW - 14}
              height={16}
              fill={F.accent}
            />
            <path
              d={`M${colB + barW - 14},${yU + 6} l7,6 l-7,6 l7,6 l-7,6`}
              fill="none"
              stroke={F.accent}
              strokeWidth={2.5}
            />
            <text
              x={colB}
              y={yU + 47}
              fontSize={fs}
              fontWeight={600}
              fill={F.accent}
            >
              {narrow ? `ok. ${mld(razy)} × więcej` : `jezioro: ok. ${mld(razy)} razy więcej`}
            </text>
            <text x={colB} y={yU + 68} fontSize={fsS} fill={F.muted}>
              {narrow ? "pasek się nie mieści" : "pasek nie mieści się w kadrze"}
            </text>
          </g>
        </SvgPart>
      )}
    </g>
  );
}

/* ───────────── 2. płytka i dywanik ───────────── */

function useCieplo(n: number, seed: number) {
  return useMemo(() => {
    const rnd = seeded(seed);
    return Array.from({ length: n }, () => ({
      x: rnd(),
      ph: rnd(),
      s: 0.75 + rnd() * 0.5,
    }));
  }, [n, seed]);
}

function Plytka({
  W,
  narrow,
  fs,
  fsS,
  cw,
  colA,
  colB,
  t,
  tPodloga,
  stopa,
}: Kol & { tPodloga: number; stopa: boolean }) {
  const dT = stopa ? T_SKORA - tPodloga : 0;
  const k1 = (E_SKORA * E_PLYTKA) / (E_SKORA + E_PLYTKA);
  const k2 = (E_SKORA * E_DYWAN) / (E_SKORA + E_DYWAN);
  const q1 = k1 * dT;
  const q2 = k2 * dT;
  const qRef = k1 * (T_SKORA - 0);
  const ts1 = stopa
    ? (E_SKORA * T_SKORA + E_PLYTKA * tPodloga) / (E_SKORA + E_PLYTKA)
    : null;
  const ts2 = stopa
    ? (E_SKORA * T_SKORA + E_DYWAN * tPodloga) / (E_SKORA + E_DYWAN)
    : null;
  const heatA = useCieplo(26, 5);
  const heatB = useCieplo(26, 9);
  const floorY = 132;
  const floorH = 136;
  const soleY = 132; // podeszwa leży na podłodze
  const footW = Math.min(cw * 0.66, 190);
  const cols = [
    {
      id: "plytka",
      x: colA,
      nazwa: "płytka ceramiczna",
      q: q1,
      ts: ts1,
      depth: 118,
      heat: heatA,
    },
    {
      id: "dywanik",
      x: colB,
      nazwa: "dywanik",
      q: q2,
      ts: ts2,
      depth: 62,
      heat: heatB,
    },
  ];
  const yS = 304;
  const yQ = 380;
  return (
    <g>
      {cols.map((c) => (
        <g key={c.id}>
          <SvgPart id={c.id} anchor={[c.x + cw - 18, floorY + floorH - 18]}>
            <text
              x={c.x + cw / 2}
              y={34}
              textAnchor="middle"
              fontSize={fs}
              fontWeight={600}
              fill={F.text}
              pointerEvents="none"
            >
              {`${c.nazwa} · ${fm(tPodloga, 0)} °C`}
            </text>
            <rect
              x={c.x}
              y={floorY}
              width={cw}
              height={floorH}
              rx={8}
              fill={c.id === "plytka" ? "#2b3352" : "#2a2438"}
              stroke={F.line}
            />
            {c.id === "plytka" ? (
              <g pointerEvents="none">
                {Array.from({ length: 7 }, (_, r) =>
                  Array.from({ length: Math.floor(cw / 18) }, (_, k) => (
                    <circle
                      key={`${r}-${k}`}
                      cx={c.x + 12 + k * 18 + (r % 2) * 9}
                      cy={floorY + 14 + r * 18}
                      r={3}
                      fill={F.metal}
                      fillOpacity={0.35}
                    />
                  )),
                )}
                <line
                  x1={c.x + cw * 0.5}
                  y1={floorY}
                  x2={c.x + cw * 0.5}
                  y2={floorY + floorH}
                  stroke={F.text}
                  strokeOpacity={0.12}
                  strokeWidth={3}
                />
              </g>
            ) : (
              <g pointerEvents="none">
                {Array.from({ length: Math.floor(cw / 14) }, (_, k) => {
                  const x = c.x + 10 + k * 14;
                  return (
                    <path
                      key={k}
                      d={`M${x},${floorY + 4} q5,10 0,20 q-5,10 0,20 q5,10 0,20 q-5,10 0,20`}
                      fill="none"
                      stroke={F.violet}
                      strokeOpacity={0.55}
                      strokeWidth={2}
                    />
                  );
                })}
                <text
                  x={c.x + cw / 2}
                  y={floorY + floorH - 14}
                  textAnchor="middle"
                  fontSize={fsS}
                  fill={F.muted}
                >
                  {narrow
                    ? "między włóknami powietrze"
                    : "między włóknami – nieruchome powietrze"}
                </text>
              </g>
            )}
          </SvgPart>
        </g>
      ))}
      {stopa && (
        <SvgPart id="stopa" anchor={[colA + (cw + footW) / 2 - 10, soleY - 34]}>
          {cols.map((c) => {
            const fx = c.x + (cw - footW) / 2;
            return (
              <g key={c.id}>
                <path
                  d={`M${fx},${soleY} Q${fx - 4},${soleY - 30} ${fx + 18},${soleY - 34} L${fx + footW * 0.55},${soleY - 40} Q${fx + footW * 0.7},${soleY - 58} ${fx + footW * 0.86},${soleY - 52} Q${fx + footW + 6},${soleY - 40} ${fx + footW},${soleY} Z`}
                  fill={F.hot}
                  fillOpacity={0.28}
                  stroke={F.hot}
                  strokeWidth={2}
                />
                <text
                  x={fx + footW * 0.42}
                  y={soleY - 12}
                  textAnchor="middle"
                  fontSize={fsS}
                  fill={F.hot}
                  pointerEvents="none"
                >
                  skóra 34 °C
                </text>
              </g>
            );
          })}
        </SvgPart>
      )}
      {stopa && dT > 0 && (
        <SvgPart
          id="strumien"
          anchor={[colA + (cw - footW) / 2 - 14, floorY + 30]}
        >
          {cols.map((c) => {
            const fx = c.x + (cw - footW) / 2;
            const nVis = Math.round((c.q / qRef) * 26);
            return (
              <g key={c.id}>
                <ArrowLine
                  x1={c.x + cw / 2}
                  y1={soleY + 4}
                  x2={c.x + cw / 2}
                  y2={floorY + c.depth * 0.9}
                  w={Math.max(3, (c.q / qRef) * 34)}
                  color={F.hot}
                  opacity={0.32}
                />
                <g pointerEvents="none">
                  {c.heat.slice(0, nVis).map((h, i) => {
                    const p = (((t * 0.35 * h.s + h.ph) % 1) + 1) % 1;
                    const x =
                      fx +
                      10 +
                      h.x * (footW - 20) +
                      Math.sin((p + h.ph) * 9) * 4;
                    const y = soleY + 4 + p * (floorY - soleY + c.depth);
                    return (
                      <circle
                        key={i}
                        cx={x}
                        cy={y}
                        r={3.6}
                        fill={F.hot}
                        fillOpacity={0.95 * (1 - p)}
                      />
                    );
                  })}
                </g>
              </g>
            );
          })}
        </SvgPart>
      )}

      <SvgPart id="styk" anchor={[W - 30, yS - 6]}>
        <g pointerEvents="none">
          <text x={colA} y={yS} fontSize={fsS} fill={F.muted}>
            temperatura skóry tuż przy podłodze
          </text>
          {cols.map((c) => (
            <text
              key={c.id}
              x={c.x}
              y={yS + 30}
              fontSize={fs + 2}
              fontWeight={700}
              fill={
                c.ts === null ? F.dim : (c.ts < 30 ? F.cold : F.hot)
              }
            >
              {c.ts === null ? "–" : `ok. ${fm(c.ts, 0)} °C`}
            </text>
          ))}
          <text x={colA} y={yQ} fontSize={fsS} fill={F.muted}>
            jak szybko ciepło ucieka ze stopy
          </text>
          {cols.map((c) => (
            <g key={c.id}>
              <rect
                x={c.x}
                y={yQ + 10}
                width={cw - 8}
                height={16}
                rx={8}
                fill={F.text}
                fillOpacity={0.06}
              />
              {c.q > 0 && (
                <rect
                  x={c.x}
                  y={yQ + 10}
                  width={Math.max(4, ((cw - 8) * c.q) / qRef)}
                  height={16}
                  rx={8}
                  fill={F.hot}
                />
              )}
            </g>
          ))}
          <text
            x={colA}
            y={yQ + 50}
            fontSize={fs}
            fontWeight={600}
            fill={F.hot}
          >
            {dT > 0
              ? `płytka: ok. ${fm(q1 / q2, 0)} razy szybciej`
              : stopa
                ? "brak różnicy temperatur – brak przepływu"
                : "stopa jeszcze nie dotyka podłogi"}
          </text>
        </g>
      </SvgPart>
    </g>
  );
}

/* ───────────── 3. skale Celsjusza i Kelvina ───────────── */

function Skale({
  W,
  narrow,
  fs,
  fsS,
  tRaw,
  roznica,
}: {
  W: number;
  narrow: boolean;
  fs: number;
  fsS: number;
  tRaw: number;
  roznica: boolean;
}) {
  const ZERO = -273.15;
  const tt = Math.max(ZERO, Math.min(130, Number.isFinite(tRaw) ? tRaw : 20));
  const ponizej = tRaw < ZERO;
  const yT = 92;
  const yB = H - 26;
  const Y = (c: number) => yB - ((c - -280) / (130 - -280)) * (yB - yT);
  const xc = Math.round(narrow ? W * 0.52 : W * 0.42);
  const xk = xc + (narrow ? 100 : 140);
  const punkty = [
    { c: 100, nazwa: narrow ? "wrzenie wody" : "woda wrze" },
    { c: 0, nazwa: narrow ? "lód topnieje" : "lód topnieje" },
  ];
  const kStr = (c: number) =>
    `${fm(c + 273.15, Number.isInteger(c) ? 2 : 2)} K`;
  const tStr = (c: number) => `${fm(c, Number.isInteger(c) ? 0 : 2)} °C`;
  return (
    <g>
      <SvgPart id="znacznik" anchor={[xk + 34, Y(tt) - 22]}>
        <g pointerEvents="none">
          <text
            x={W / 2}
            y={34}
            textAnchor="middle"
            fontSize={fs + 3}
            fontWeight={700}
            fill={F.accent}
          >
            {`t = ${tStr(tt)}   ↔   T = ${tt === ZERO ? "0 K" : kStr(tt)}`}
          </text>
          <text
            x={W / 2}
            y={60}
            textAnchor="middle"
            fontSize={fsS}
            fill={ponizej ? F.plus : F.muted}
          >
            {ponizej
              ? "niżej się nie da – to zero bezwzględne"
              : "T [K] = t [°C] + 273,15"}
          </text>
          <line
            x1={xc - 8}
            y1={Y(tt)}
            x2={xk + 8}
            y2={Y(tt)}
            stroke={F.accent}
            strokeWidth={2.5}
          />
          <circle cx={xc} cy={Y(tt)} r={6} fill={F.accent} />
          <circle cx={xk} cy={Y(tt)} r={6} fill={F.accent} />
        </g>
      </SvgPart>
      <SvgPart id="os-celsjusza" anchor={[xc, yT - 14]}>
        <g pointerEvents="none">
          <text
            x={xc}
            y={yT - 10}
            textAnchor="middle"
            fontSize={fs}
            fontWeight={600}
            fill={F.text}
          >
            °C
          </text>
          <line
            x1={xc}
            y1={yT}
            x2={xc}
            y2={yB}
            stroke={F.text}
            strokeOpacity={0.5}
            strokeWidth={3}
          />
          {[-250, -200, -150, -100, -50, 50].map((c) => (
            <g key={c}>
              <line
                x1={xc}
                y1={Y(c)}
                x2={xc + 8}
                y2={Y(c)}
                stroke={F.text}
                strokeOpacity={0.5}
                strokeWidth={1.5}
              />
              <text
                x={xc + 12}
                y={Y(c)}
                dy="0.35em"
                fontSize={fsS - 1}
                fill={F.dim}
              >
                {fm(c, 0)}
              </text>
            </g>
          ))}
          {punkty.map((p) => (
            <g key={p.c}>
              <line
                x1={xc - 8}
                y1={Y(p.c)}
                x2={xc + 8}
                y2={Y(p.c)}
                stroke={F.text}
                strokeWidth={2}
              />
              <text
                x={xc - 14}
                y={Y(p.c)}
                dy="0.35em"
                textAnchor="end"
                fontSize={fsS}
                fill={F.text}
              >
                {`${p.nazwa} ${tStr(p.c)}`}
              </text>
            </g>
          ))}
        </g>
      </SvgPart>
      <SvgPart id="os-kelvina" anchor={[xk, yT - 14]}>
        <g pointerEvents="none">
          <text
            x={xk}
            y={yT - 10}
            textAnchor="middle"
            fontSize={fs}
            fontWeight={600}
            fill={F.text}
          >
            K
          </text>
          <line
            x1={xk}
            y1={yT}
            x2={xk}
            y2={yB}
            stroke={F.text}
            strokeOpacity={0.5}
            strokeWidth={3}
          />
          {[50, 100, 150, 200, 250, 300, 350].map((k) => (
            <g key={k}>
              <line
                x1={xk - 8}
                y1={Y(k - 273.15)}
                x2={xk}
                y2={Y(k - 273.15)}
                stroke={F.text}
                strokeOpacity={0.5}
                strokeWidth={1.5}
              />
              <text
                x={xk - 12}
                y={Y(k - 273.15)}
                dy="0.35em"
                textAnchor="end"
                fontSize={fsS - 1}
                fill={F.dim}
              >
                {k}
              </text>
            </g>
          ))}
          {punkty.map((p) => (
            <g key={p.c}>
              <line
                x1={xk - 8}
                y1={Y(p.c)}
                x2={xk + 8}
                y2={Y(p.c)}
                stroke={F.text}
                strokeWidth={2}
              />
              <text
                x={xk + 14}
                y={Y(p.c)}
                dy="0.35em"
                fontSize={fsS}
                fill={F.text}
              >
                {kStr(p.c)}
              </text>
            </g>
          ))}
        </g>
      </SvgPart>
      <SvgPart id="zero-bezwzgledne" anchor={[xc - 40, Y(ZERO) - 30]}>
        <g pointerEvents="none">
          <line
            x1={xc - 10}
            y1={Y(ZERO)}
            x2={xk + 10}
            y2={Y(ZERO)}
            stroke={F.cold}
            strokeWidth={3}
          />
          <text
            x={xc - 14}
            y={Y(ZERO) - 22}
            textAnchor="end"
            fontSize={fsS}
            fill={F.cold}
          >
            zero bezwzględne
          </text>
          <text
            x={xc - 14}
            y={Y(ZERO)}
            dy="0.35em"
            textAnchor="end"
            fontSize={fsS}
            fontWeight={600}
            fill={F.cold}
          >
            −273,15 °C
          </text>
          <text
            x={xk + 14}
            y={Y(ZERO)}
            dy="0.35em"
            fontSize={fsS}
            fontWeight={600}
            fill={F.cold}
          >
            0 K
          </text>
        </g>
      </SvgPart>
      {roznica && (
        <SvgPart id="roznica" anchor={[xc - 70, Y(55)]}>
          <g pointerEvents="none">
            {[
              { x: xc - 34, d: -1, txt: "Δt = 50 °C", sub: "80 °C → 30 °C" },
              { x: xk + 34, d: 1, txt: "ΔT = 50 K", sub: "353,15 → 303,15 K" },
            ].map((b, i) => (
              <g key={i}>
                <path
                  d={`M${b.x - b.d * 8},${Y(80)} h${b.d * 8} V${Y(30)} h${-b.d * 8}`}
                  fill="none"
                  stroke={F.hot}
                  strokeWidth={2.5}
                />
                <text
                  x={b.x + b.d * 10}
                  y={Y(55) - 6}
                  textAnchor={b.d < 0 ? "end" : "start"}
                  fontSize={fs}
                  fontWeight={700}
                  fill={F.hot}
                >
                  {b.txt}
                </text>
                {!narrow && (
                  <text
                    x={b.x + b.d * 10}
                    y={Y(55) + 14}
                    textAnchor={b.d < 0 ? "end" : "start"}
                    fontSize={fsS}
                    fill={F.muted}
                  >
                    {b.sub}
                  </text>
                )}
              </g>
            ))}
          </g>
        </SvgPart>
      )}
    </g>
  );
}
