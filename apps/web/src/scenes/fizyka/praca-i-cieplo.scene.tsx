/**
 * Dwa sposoby zmiany energii wewnętrznej: ciepło i praca (SVG, bez three.js).
 * zespół: F7 – fizyka kl. VII SP, lekcja „Energia wewnętrzna: jak praca i ciepło rozpędzają cząsteczki?”.
 *
 * Co widać: dwa jednakowe cylindry z tą samą ilością powietrza o temperaturze 20 °C.
 *   lewy  – tłok zablokowany, pod dnem płomień: powietrze dostaje energię jako CIEPŁO (od gorącego dna),
 *   prawy – bez płomienia, siła wciska tłok: powietrze dostaje energię jako PRACĘ (ściskanie, jak w pompce rowerowej).
 * Suwak `energia` ustala, ile dżuli dostał każdy gaz. Kropki to cząsteczki powietrza, ogonek – droga z ostatniej
 * chwili (im dłuższy, tym szybciej). W obu cylindrach temperatura i energia wewnętrzna rosną tak samo.
 *
 * Model (liczony): powietrze m = 0,25 g, energia potrzebna do ogrzania o 1 °C: 0,25 g · 0,718 J/(g·°C) ≈ 0,18 J
 * (stała objętość), więc t = 20 °C + E / 0,18 J/°C (10 J → ok. 76 °C). Energia wewnętrzna gazu zależy tylko od
 * temperatury, dlatego ta sama porcja energii dostarczona pracą (szybkie ściskanie bez wymiany ciepła) daje tę samą
 * temperaturę; objętość po ściśnięciu: V/V₀ = (T₀/T)^2,5 w kelwinach (10 J → ok. 65% objętości początkowej).
 * Umowność: cząsteczek jest kilkanaście, ruch bardzo spowolniony, a różnice szybkości narysowane z przesadą
 * (naprawdę przy 76 °C cząsteczki są średnio tylko o ok. 9% szybsze niż przy 20 °C).
 *
 * Elementy (id → YAML `parts`): "gaz-cieplo", "gaz-praca", "plomien", "tlok", "bilans".
 * Stan (`params` / `state` / `controls`): energia (0…10 J), odtwarzaj (ruch cząsteczek bez końca; bez tego
 *   cząsteczki poruszają się przez 6 s po każdej zmianie).
 */
import { useMemo } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { F, FONT, clamp } from "./svg-wspolne";
import { Napis, Strzalka, useFollow } from "./cisnienie-wspolne";
import { ArrowLine, fm, reflect, useAnimTime, useBurst } from "./krzywa-grzania-wspolne";
import { Pasek, Plomien, kolorT, usePlansza } from "./konwekcja-prady-wspolne";

const C_GAZU = 0.25 * 0.718; // J/°C – 0,25 g powietrza przy stałej objętości
const E_MAX = 10;
const T0 = 20;
const NCZ = 14;

export default function PracaICieplo() {
  const scene = useScene();
  const { ref, W, H, fs, fsS } = usePlansza(430, 640);
  const eIn = clamp(Number(useSceneValue("energia", 0)) || 0, 0, E_MAX);
  const play = !!useSceneValue("odtwarzaj", false);
  const ruch = scene.motion > 0;
  const { v: E } = useFollow(eIn, 6, ruch);
  const burst = useBurst(`${eIn}|${scene.step}`, 6, ruch);
  const t = useAnimTime((play || burst) && ruch);

  /* ── model ── */
  const T = T0 + E / C_GAZU;
  const vRel = ((T0 + 273.15) / (T + 273.15)) ** 2.5; // objętość po ściśnięciu / objętość początkowa
  const grzeje = E > 0.05;
  const kol = kolorT(clamp((T - T0) / 60, 0, 1));
  const szybkosc = 34 * (1 + (1.3 * (T - T0)) / 56);

  const czast = useMemo(() => {
    const rnd = seeded(29);
    return [0, 1].map(() =>
      Array.from({ length: NCZ }, () => {
        const ang = rnd() * Math.PI * 2;
        const s = 0.6 + rnd() * 0.8;
        return { x: rnd(), y: rnd(), vx: Math.cos(ang) * s, vy: Math.sin(ang) * s };
      }),
    );
  }, []);

  /* ── geometria ── */
  const cw = Math.min(150, W * 0.3);
  const xs = [W * 0.27, W * 0.73];
  const yDno = 272;
  const yTlok0 = 120; // dolna krawędź tłoka na początku
  const hGaz0 = yDno - yTlok0;
  const yGory = 72;

  const cylinder = (i: number) => {
    const xc = xs[i]!;
    const xl = xc - cw / 2;
    const yT = i === 0 ? yTlok0 : yDno - hGaz0 * vRel;
    const r = 5;
    const box: [number, number, number, number] = [xl + 4, yT + 2, xl + cw - 4, yDno - 3];
    return (
      <g>
        <SvgPart id={i === 0 ? "gaz-cieplo" : "gaz-praca"} anchor={[xl - 16, (yT + yDno) / 2]}>
          <Napis x={xc} y={30} s={i === 0 ? "przez ciepło" : "przez pracę"} fs={fs} w={700} a="middle" />
          <rect x={xl} y={yT} width={cw} height={yDno - yT} fill={kol} fillOpacity={0.1} />
          <g pointerEvents="none">
            {czast[i]!.map((p, k) => {
              const X = (tt: number) => reflect(box[0] + r + p.x * (box[2] - box[0] - 2 * r), p.vx * szybkosc, tt, box[0] + r, box[2] - r);
              const Y = (tt: number) => reflect(box[1] + r + p.y * (box[3] - box[1] - 2 * r), p.vy * szybkosc, tt, box[1] + r, box[3] - r);
              return (
                <g key={k}>
                  <line x1={X(t - 0.22)} y1={Y(t - 0.22)} x2={X(t)} y2={Y(t)} stroke={kol} strokeOpacity={0.45} strokeWidth={2.2} strokeLinecap="round" />
                  <circle cx={X(t)} cy={Y(t)} r={r} fill={kol} />
                </g>
              );
            })}
          </g>
          <path d={`M${xl},${yGory} L${xl},${yDno} L${xl + cw},${yDno} L${xl + cw},${yGory}`} fill="none" stroke={F.metal} strokeOpacity={0.8} strokeWidth={3} strokeLinejoin="round" />
        </SvgPart>
        <SvgPart id="tlok" anchor={i === 1 ? [xl + cw + 18, yT - 10] : undefined}>
          <rect x={xc - 5} y={yT - 66} width={10} height={54} fill={F.metal} fillOpacity={0.75} />
          <rect x={xc - 24} y={yT - 74} width={48} height={10} rx={5} fill={F.metal} />
          <rect x={xl + 3} y={yT - 16} width={cw - 6} height={16} rx={3} fill="#3b4062" stroke={F.metal} strokeWidth={1.6} />
          {i === 0 && (
            <g pointerEvents="none" fill={F.dim} stroke={F.metal} strokeWidth={1.2}>
              <circle cx={xl} cy={yT - 8} r={4.5} />
              <circle cx={xl + cw} cy={yT - 8} r={4.5} />
            </g>
          )}
          {i === 1 && grzeje && (
            <g pointerEvents="none">
              <Strzalka x1={xc - cw * 0.27} y1={yT - 62} x2={xc - cw * 0.27} y2={yT - 18} c={F.accent} w={5} head={13} />
              <Strzalka x1={xc + cw * 0.27} y1={yT - 62} x2={xc + cw * 0.27} y2={yT - 18} c={F.accent} w={5} head={13} />
              <Napis x={xl - 9} y={yT - 34} s="siła" fs={fsS} c={F.accent} w={600} a="end" />
            </g>
          )}
        </SvgPart>
      </g>
    );
  };

  const yOdc = 354;
  const kolumna = (i: number) => {
    const xc = xs[i]!;
    const pw = Math.min(cw + 40, W / 2 - 24);
    return (
      <g key={i}>
        <Napis x={xc} y={yOdc} s={`${fm(T, 0)} °C`} fs={fs + 5} c={kol} w={700} a="middle" />
        <Pasek x={xc - pw / 2} y={yOdc + 16 + fsS * 1.2} w={pw} frac={0.3 + (0.7 * E) / E_MAX} kolor={F.accent} znak={0.3} />
        <Napis x={xc} y={yOdc + 36 + fsS * 2.5} s={grzeje ? `wzrosła o ${fm(E, 1)} J` : "jak na początku"} fs={fsS} c={grzeje ? F.accent : F.muted} w={grzeje ? 700 : 500} a="middle" />
      </g>
    );
  };

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Dwa cylindry z powietrzem: lewy ogrzewany płomieniem, prawy ściskany tłokiem. Każdy dostał ${fm(E, 1)} J, temperatura w obu ${fm(T, 0)} °C`}>
      <g fontFamily={FONT}>
        {cylinder(0)}
        {cylinder(1)}
        <SvgPart id="plomien" anchor={[xs[0]! + 44, yDno + 28]}>
          <rect x={xs[0]! - 26} y={yDno + 44} width={52} height={9} rx={4} fill={F.dim} />
          <rect x={xs[0]! - 3} y={yDno + 36} width={6} height={9} fill="#e9e4d2" />
          {grzeje && <Plomien x={xs[0]!} y={yDno + 38} h={30} w={10} />}
          {grzeje && (
            <g pointerEvents="none">
              <ArrowLine x1={xs[0]! - cw * 0.3} y1={yDno + 22} x2={xs[0]! - cw * 0.3} y2={yDno - 14} w={6} color={F.hot} opacity={0.9} />
              <ArrowLine x1={xs[0]! + cw * 0.3} y1={yDno + 22} x2={xs[0]! + cw * 0.3} y2={yDno - 14} w={6} color={F.hot} opacity={0.9} />
              <Napis x={xs[0]! + cw / 2 + 9} y={yDno + 8} s="ciepło" fs={fsS} c={F.hot} w={600} />
            </g>
          )}
        </SvgPart>
        <SvgPart id="bilans" anchor={[W / 2, yOdc + 30]}>
          {/* jeden podpis nad oboma paskami – dwa osobne zlewały się na wąskim ekranie */}
          <Napis x={W / 2} y={yOdc + 8 + fsS * 1.2} s="energia wewnętrzna" fs={fsS} c={F.muted} a="middle" />
          {kolumna(0)}
          {kolumna(1)}
        </SvgPart>
      </g>
    </SvgStage>
  );
}
