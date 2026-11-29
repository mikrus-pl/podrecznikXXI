/**
 * Roztwór i rozpuszczalność (2D, SVG) – dwa widoki tej samej zlewki.
 *
 * `widok: drobiny` – model drobinowy: duża zlewka z drobinami wody (małe niebieskie kółka) i substancji
 *   rozpuszczonej (cukier – kremowe kwadraty, etanol – fioletowe kółka). Suwak mieszania prowadzi od kryształu
 *   na dnie (cukier) albo dwóch warstw (etanol) do jednorodnego roztworu; suwak dolewania wody podnosi poziom
 *   cieczy i dodaje drobiny wody – liczba drobin substancji się nie zmienia. Liczniki drobin na żywo.
 * `widok: wykres` – zlewka z „lupą” (drobiny wody i soli, umownie po jednym kółku na drobinę soli) sprzężona
 *   z wykresem krzywych rozpuszczalności KNO₃, NaCl i bezwodnego CuSO₄. Punkt = (temperatura, masa substancji
 *   przeliczona na 100 g wody); nadmiar ponad krzywą leży na dnie jako kryształki. Odczyty na żywo: rodzaj
 *   roztworu, limit, masa w roztworze, osad, cₚ. Dane krzywych – patrz `roztwor-i-rozpuszczalnosc-wspolne.tsx`.
 *
 * Elementy (id → YAML `parts`):
 *   widok drobiny: "zlewka", "woda", "substancja", "licznik";
 *   widok wykres:  "zlewka", "osad", "lupa", "odczyty", "wykres", "punkt".
 * Stan (`controls` / `state` / `params`):
 *   widok       ("wykres")  – "drobiny" | "wykres",
 *   substancja  ("cukier")  – [drobiny] "cukier" | "etanol",
 *   mieszanie   (0)         – [drobiny] postęp rozpuszczania / mieszania w procentach (0–100),
 *   dolej       (0)         – [drobiny] dolana woda w procentach początkowej ilości (0–100),
 *   sol         ("KNO3")    – [wykres] "KNO3" | "NaCl" | "CuSO4",
 *   temperatura (20)        – [wykres] °C, 0–80,
 *   masa        (20)        – [wykres] masa wsypanej substancji w gramach,
 *   woda        (100)       – [wykres] masa wody w gramach,
 *   zT          (brak)      – [wykres] temperatura początkowa: rysuje pusty punkt i strzałkę do bieżącego (schładzanie).
 * Zmiany stanu są wygładzane (krótka animacja po zmianie, potem scena stoi); przy ograniczeniu ruchu – od razu stan końcowy.
 */
import type { ReactElement } from "react";
import { SvgPart, SvgStage, seeded, smooth, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { C, FONT, Wzor, Zlewka, clamp, lerp, mieszajKolor } from "./svg-wspolne";
import { Drobina, FS, KOL, Napis, SOLE, VB, gramy, halton, procent, rozpuszczalnosc, solId, stos } from "./roztwor-i-rozpuszczalnosc-wspolne";

/* ─────────────────────────── widok: model drobinowy ─────────────────────────── */

const NW0 = 24; // drobiny wody na początku
const CUKIER_KONIEC: [number, number][] = [
  [0.15, 0.22],
  [0.52, 0.12],
  [0.86, 0.3],
  [0.3, 0.62],
  [0.7, 0.66],
  [0.48, 0.92],
];

function Drobiny() {
  const scene = useScene();
  const sub = useSceneValue<string>("substancja", "cukier") === "etanol" ? "etanol" : "cukier";
  const mT = clamp(Number(useSceneValue<number>("mieszanie", 0)), 0, 100) / 100;
  const dT = clamp(Number(useSceneValue<number>("dolej", 0)), 0, 100) / 100;
  const [m = mT, d = dT] = useTween([mT, dT], 4, scene.motion > 0);

  const NS = sub === "cukier" ? 6 : 8;
  const nW = Math.round(NW0 * (1 + dT));
  const nWdraw = Math.round(NW0 * (1 + d));

  const BX = 36;
  const BY = 70;
  const BW = 330;
  const BH = 500;
  const lvl = 0.46 * (1 + d);
  const top = BY + BH - BH * 0.92 * lvl;
  const dno = BY + BH;
  const pad = 24;
  const pos = (u: number, v: number): [number, number] => [BX + pad + u * (BW - 2 * pad), top + pad + v * (dno - top - 2 * pad)];
  const pAll = smooth(m);

  const woda: ReactElement[] = [];
  for (let i = 0; i < nWdraw; i++) {
    const u = halton(i + 1, 2);
    let v = halton(i + 1, 3);
    // etanol przed wymieszaniem: woda w dolnej warstwie
    if (sub === "etanol") v = lerp(0.46 + 0.54 * v, v, pAll);
    const [x, y] = pos(u, v);
    woda.push(<Drobina key={i} x={x} y={y} rodzaj="woda" r={9} />);
  }

  const subs: ReactElement[] = [];
  let kotwica: [number, number] = [BX + BW / 2, dno - 40];
  for (let i = 0; i < NS; i++) {
    let x: number;
    let y: number;
    if (sub === "cukier") {
      // kryształ 3 × 2 na dnie; drobiny odrywają się po kolei, od górnego rzędu
      const s = 30;
      const col = i % 3;
      const row = i < 3 ? 1 : 0;
      const sx = BX + BW / 2 + (col - 1) * s;
      const sy = dno - 8 - s / 2 - row * s;
      const p = smooth(clamp((m - i * 0.1) / 0.5, 0, 1));
      const [ex, ey] = pos(CUKIER_KONIEC[i]![0], CUKIER_KONIEC[i]![1]);
      x = lerp(sx, ex, p);
      y = lerp(sy, ey, p);
    } else {
      // etanol: najpierw górna warstwa, potem równomiernie
      const [sx, sy] = pos((i % 4 + 0.5) / 4, 0.06 + 0.2 * Math.floor(i / 4));
      const [ex, ey] = pos(halton(i + 41, 2), halton(i + 41, 3));
      x = lerp(sx, ex, pAll);
      y = lerp(sy, ey, pAll);
    }
    if (i === 0) kotwica = [x, y];
    subs.push(<Drobina key={i} x={x} y={y} rodzaj={sub} r={sub === "cukier" ? 9.5 : 9} />);
  }

  const nazwa = sub === "cukier" ? "cukier" : "etanol";
  const opis =
    mT <= 0.02
      ? sub === "cukier"
        ? "kryształ na dnie"
        : "dwie warstwy"
      : mT >= 0.98
        ? dT > 0
          ? "roztwór rozcieńczony"
          : "roztwór jednorodny"
        : sub === "cukier"
          ? "rozpuszczanie…"
          : "mieszanie (dyfuzja)…";
  const RX = 392;
  const na10 = (NS / nW) * 10;

  return (
    <SvgStage viewBox={`0 0 ${VB} ${VB}`} role="img" aria-label={`Model drobinowy: ${NS} drobin substancji (${nazwa}) i ${nW} drobin wody. ${opis}.`}>
      <Napis x={BX + BW / 2} y={40} s={opis} anchor="middle" color={C.muted} />
      <SvgPart id="zlewka" anchor={[BX + 6, BY + 26]}>
        <Zlewka x={BX} y={BY} w={BW} h={BH} poziom={lvl} podzialka={false} />
      </SvgPart>
      <SvgPart id="woda" anchor={[BX + BW - 30, top + 34]}>
        {woda}
      </SvgPart>
      <SvgPart id="substancja" anchor={[kotwica[0] - 30, kotwica[1] - 30]}>
        {subs}
      </SvgPart>
      <SvgPart id="licznik" anchor={[VB - 24, 60]}>
        <rect x={RX - 8} y={84} width={VB - RX} height={330} rx={14} fill={C.panel} />
        <Drobina x={RX + 14} y={118} rodzaj="woda" r={9} />
        <Napis x={RX + 34} y={126} s="woda" color={C.muted} />
        <Napis x={RX + 8} y={166} s={String(nW)} size={FS.big} weight={700} color={KOL.woda} />
        <Drobina x={RX + 14} y={214} rodzaj={sub} r={8} />
        <Napis x={RX + 38} y={222} s={nazwa} color={C.muted} />
        <Napis x={RX + 8} y={262} s={String(NS)} size={FS.big} weight={700} color={sub === "cukier" ? KOL.cukier : KOL.etanol} />
        <Napis x={RX + 8} y={318} s="na 10 drobin wody" size={FS.small} color={C.muted} />
        <Napis x={RX + 8} y={344} s={`przypada (${sub === "cukier" ? "cukru" : "etanolu"}):`} size={FS.small} color={C.muted} />
        <Napis x={RX + 8} y={390} s={na10.toLocaleString("pl-PL", { minimumFractionDigits: 1, maximumFractionDigits: 2 })} size={FS.big} weight={700} color={C.accent} />
      </SvgPart>
    </SvgStage>
  );
}

/* ─────────────────────────── widok: zlewka + wykres ─────────────────────────── */

const X0 = 78;
const X1 = 578;
const Y0 = 304;
const Y1 = 540;
const RMAX = 180;
const px = (T: number) => X0 + (clamp(T, 0, 80) / 80) * (X1 - X0);
const py = (R: number) => Y1 - (clamp(R, 0, RMAX) / RMAX) * (Y1 - Y0);

// stałe miejsca drobin w lupie: spirala słonecznikowa, kolejność przetasowana powtarzalnie
const LUPA_N = 38;
const LUPA_PERM = (() => {
  const rnd = seeded(11);
  const a = Array.from({ length: LUPA_N }, (_, i) => i);
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
})();
const LUPA_WODA = 14;

function Wykres() {
  const scene = useScene();
  const sol = solId(useSceneValue<string>("sol", "KNO3"));
  const TT = clamp(Number(useSceneValue<number>("temperatura", 20)), 0, 80);
  const masaT = Math.max(0, Number(useSceneValue<number>("masa", 20)));
  const wodaT = clamp(Number(useSceneValue<number>("woda", 100)), 10, 400);
  const zTraw = useSceneValue<number | null>("zT", null);
  const zT = zTraw === null || Number.isNaN(Number(zTraw)) ? null : clamp(Number(zTraw), 0, 80);
  const [T = TT, masa = masaT, woda = wodaT] = useTween([TT, masaT, wodaT], 3.5, scene.motion > 0);
  const S = SOLE[sol];

  // liczby w odczytach – z wartości docelowych (bez „pływania” w trakcie animacji)
  const R = rozpuszczalnosc(sol, TT);
  const limit = (R * wodaT) / 100;
  const nasycony = Math.abs(masaT - limit) < 0.05;
  const wRoztworze = nasycony ? limit : Math.min(masaT, limit);
  const osad = nasycony ? 0 : Math.max(0, masaT - limit);
  const cp = wRoztworze + wodaT > 0 ? (wRoztworze / (wRoztworze + wodaT)) * 100 : 0;
  const stan = masaT <= 0 ? "sama woda" : nasycony ? "nasycony" : osad > 0 ? "nasycony + osad" : "nienasycony";

  // rysunek – z wartości wygładzonych
  const Rg = rozpuszczalnosc(sol, T);
  const limitG = (Rg * woda) / 100;
  const rozpG = Math.min(masa, limitG);
  const osadG = Math.max(0, masa - limitG);
  const na100 = woda > 0 ? (masa / woda) * 100 : 0;
  const rozpNa100 = woda > 0 ? (rozpG / woda) * 100 : 0;

  const BX = 24;
  const BY = 44;
  const BW = 170;
  const BH = 214;
  const lvl = clamp(0.25 + (woda / 200) * 0.67, 0.2, 1);
  const top = BY + BH - BH * 0.92 * lvl;
  const dno = BY + BH;
  const ciecz = sol === "CuSO4" ? `rgba(111,205,230,${(0.14 + 0.34 * clamp(rozpNa100 / 56, 0, 1)).toFixed(3)})` : C.woda;
  const nKr = osadG > 0.2 ? Math.min(66, Math.ceil(osadG / 4)) : 0;

  // lupa
  const LX = 298;
  const LY = 142;
  const LR = 82;
  const nSol = clamp(Math.round(rozpNa100 / 8), masa > 0.5 ? 1 : 0, LUPA_N - LUPA_WODA);
  const slot = (k: number): [number, number] => {
    const i = LUPA_PERM[k]!;
    const r = (LR - 16) * Math.sqrt((i + 0.5) / LUPA_N);
    const th = i * 2.399963;
    return [LX + r * Math.cos(th), LY + r * Math.sin(th)];
  };
  const probka: [number, number] = [BX + BW - 34, top + (dno - top) * 0.4];

  const krzywa = (id: keyof typeof SOLE) => {
    let dPath = "";
    for (let t = 0; t <= 80; t += 2) dPath += `${t === 0 ? "M" : "L"}${px(t).toFixed(1)},${py(rozpuszczalnosc(id, t)).toFixed(1)}`;
    return dPath;
  };
  const ponad = na100 > RMAX;
  const PX = px(T);
  const PY = py(na100);
  const tKolor = mieszajKolor(C.cold, C.hot, TT / 80);
  const RX = 402;

  return (
    <SvgStage
      viewBox={`0 0 ${VB} ${VB}`}
      role="img"
      aria-label={`${S.wzor}: ${gramy(masaT)} g substancji w ${gramy(wodaT)} g wody, ${TT} stopni Celsjusza. Roztwór: ${stan}. W roztworze ${gramy(wRoztworze)} g, osad ${gramy(osad)} g, stężenie ${procent(cp)}.`}
    >
      {/* zlewka */}
      <Napis x={BX + BW / 2} y={30} s={`${TT} °C`} anchor="middle" color={tKolor} weight={700} />
      <SvgPart id="zlewka" anchor={[BX + 8, BY + 22]}>
        <Zlewka x={BX} y={BY} w={BW} h={BH} poziom={lvl} ciecz={ciecz} />
      </SvgPart>
      <SvgPart id="osad" anchor={[BX + 26, dno - 34]}>
        {/* niewidoczne pole, żeby element dało się wskazać także bez osadu */}
        <rect x={BX + 4} y={dno - 16} width={BW - 8} height={14} fill="transparent" />
        {stos(nKr, BX + BW / 2, dno - 3, 11, 11, S.kolor)}
      </SvgPart>

      {/* lupa */}
      <SvgPart id="lupa" anchor={[LX - 62, LY - 66]}>
        <circle cx={probka[0]} cy={probka[1]} r={11} fill="none" stroke={C.muted} strokeWidth={1.6} />
        <line x1={probka[0] + 9} y1={probka[1] - 6} x2={LX - LR * 0.86} y2={LY - LR * 0.5} stroke={C.muted} strokeWidth={1.2} strokeDasharray="4 4" />
        <line x1={probka[0] + 9} y1={probka[1] + 6} x2={LX - LR * 0.86} y2={LY + LR * 0.5} stroke={C.muted} strokeWidth={1.2} strokeDasharray="4 4" />
        <circle cx={LX} cy={LY} r={LR} fill={ciecz} stroke={C.szklo} strokeWidth={2.4} />
        {Array.from({ length: LUPA_WODA }, (_, k) => {
          const [x, y] = slot(k);
          return <Drobina key={`w${k}`} x={x} y={y} rodzaj="woda" r={7} />;
        })}
        {Array.from({ length: nSol }, (_, k) => {
          const [x, y] = slot(LUPA_WODA + k);
          return <Drobina key={`s${k}`} x={x} y={y} rodzaj="sol" r={6.5} kolor={S.kolor} />;
        })}
      </SvgPart>

      {/* odczyty */}
      <SvgPart id="odczyty" anchor={[VB - 22, 26]}>
        <Wzor x={RX} y={36} s={S.wzor} size={24} color={S.kolor} weight={700} />
        <Napis x={RX} y={64} s={`w ${gramy(wodaT)} g wody`} size={FS.small} color={C.muted} />
        <Napis x={RX} y={102} s={stan} weight={700} color={C.text} />
        <Napis x={RX} y={136} s={`limit: ${gramy(limit)} g`} size={FS.small} color={C.muted} />
        <Napis x={RX} y={164} s={`w roztworze: ${gramy(wRoztworze)} g`} size={FS.small} color={C.muted} />
        <Napis x={RX} y={192} s={`osad: ${gramy(osad)} g`} size={FS.small} color={osad > 0 ? S.kolor : C.muted} weight={osad > 0 ? 700 : 500} />
        <Napis x={RX} y={234} s={`c_p = ${procent(cp)}`} size={26} weight={700} color={C.accent} />
        <Drobina x={RX + 8} y={262} rodzaj="woda" r={7} />
        <Napis x={RX + 22} y={269} s="woda" size={FS.small} color={C.muted} />
        <Drobina x={RX + 96} y={262} rodzaj="sol" r={6.5} kolor={S.kolor} />
        <Napis x={RX + 112} y={269} s="sól" size={FS.small} color={C.muted} />
      </SvgPart>

      {/* wykres */}
      <SvgPart id="wykres" anchor={[X1 - 22, Y1 - 30]}>
        <rect x={X0} y={Y0} width={X1 - X0} height={Y1 - Y0} fill={C.panel} />
        {[0, 40, 80, 120, 160].map((r) => (
          <g key={r}>
            <line x1={X0} y1={py(r)} x2={X1} y2={py(r)} stroke={C.line} strokeWidth={1} />
            <text x={X0 - 8} y={py(r) + 7} textAnchor="end" fontSize={FS.small} fill={C.muted} fontFamily={FONT}>
              {r}
            </text>
          </g>
        ))}
        {[0, 20, 40, 60, 80].map((t) => (
          <g key={t}>
            <line x1={px(t)} y1={Y0} x2={px(t)} y2={Y1} stroke={C.line} strokeWidth={1} />
            <text x={px(t)} y={Y1 + 24} textAnchor="middle" fontSize={FS.small} fill={C.muted} fontFamily={FONT}>
              {t}
            </text>
          </g>
        ))}
        <Napis x={X0 + 8} y={Y0 + 24} s="R, g / 100 g wody" size={FS.small} color={C.muted} />
        <Napis x={X1} y={Y1 + 52} s="temperatura, °C" size={FS.small} color={C.muted} anchor="end" />
        {(Object.keys(SOLE) as (keyof typeof SOLE)[]).map((id) => (
          <path key={id} d={krzywa(id)} fill="none" stroke={SOLE[id].kolor} strokeWidth={id === sol ? 4 : 2.2} strokeOpacity={id === sol ? 1 : 0.4} strokeLinecap="round" />
        ))}
        <Wzor x={px(57)} y={py(142)} s="KNO3" size={FS.small} color={SOLE.KNO3.kolor} anchor="end" weight={sol === "KNO3" ? 700 : 500} />
        <Wzor x={X0 + 150} y={py(36) - 10} s="NaCl" size={FS.small} color={SOLE.NaCl.kolor} weight={sol === "NaCl" ? 700 : 500} />
        <Wzor x={X1 - 6} y={py(56) - 12} s="CuSO4" size={FS.small} color={SOLE.CuSO4.kolor} anchor="end" weight={sol === "CuSO4" ? 700 : 500} />
      </SvgPart>

      <SvgPart id="punkt" anchor={[clamp(PX + 30, X0 + 30, X1 - 10), clamp(PY - 30, Y0 + 10, Y1)]}>
        <line x1={PX} y1={PY} x2={PX} y2={Y1} stroke={C.accent} strokeWidth={1.4} strokeDasharray="5 5" opacity={0.7} />
        <line x1={X0} y1={PY} x2={PX} y2={PY} stroke={C.accent} strokeWidth={1.4} strokeDasharray="5 5" opacity={0.7} />
        {/* nadmiar ponad krzywą = osad */}
        {na100 > Rg + 0.5 && <line x1={PX} y1={py(Rg)} x2={PX} y2={PY} stroke={S.kolor} strokeWidth={6} strokeLinecap="round" opacity={0.85} />}
        {zT !== null && Math.abs(zT - T) > 0.5 && (
          <g>
            <line x1={px(zT)} y1={PY} x2={PX + (zT > T ? 14 : -14)} y2={PY} stroke={C.text} strokeWidth={2} strokeDasharray="7 5" />
            <path d={`M${PX + (zT > T ? 24 : -24)},${PY - 8} L${PX + (zT > T ? 12 : -12)},${PY} L${PX + (zT > T ? 24 : -24)},${PY + 8}`} fill="none" stroke={C.text} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
            <circle cx={px(zT)} cy={PY} r={9} fill={C.ink} stroke={C.text} strokeWidth={2.4} />
          </g>
        )}
        <circle cx={PX} cy={PY} r={10} fill={C.accent} stroke={C.ink} strokeWidth={2.5} />
        {ponad && <path d={`M${PX - 9},${PY - 16} L${PX},${PY - 28} L${PX + 9},${PY - 16}`} fill="none" stroke={C.accent} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />}
      </SvgPart>
    </SvgStage>
  );
}

export default function RoztworIRozpuszczalnosc() {
  const widok = useSceneValue<string>("widok", "wykres");
  return widok === "drobiny" ? <Drobiny /> : <Wykres />;
}
