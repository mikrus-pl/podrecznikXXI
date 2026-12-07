/**
 * Substytucja rodnikowa (SR): łańcuch reakcji i selektywność chlorowania / bromowania (SVG, bez three.js).
 * Zespół: C3b (chemia LO kl. III, zakres rozszerzony) – lekcje `alkany-rzedowosc-wegla-i-substytucja-rodnikowa`
 * i `powtorka-i-sprawdzian-chemia-rozszerzona-lo3`.
 *
 * Dwa widoki (`widok`):
 * 1. "mechanizm" – chlorowanie metanu etap po etapie (`etap` 0–3) na modelu z kulek i elektronów (niebieskie kropki:
 *    para wiążąca = dwie kropki między atomami, rodnik = jedna niesparowana kropka przy atomie):
 *      0 inicjacja: Cl–Cl + hν → 2 Cl• (każdy atom zabiera po jednym elektronie wspólnej pary – rozpad homolityczny),
 *      1 propagacja 2a: Cl• + CH₄ → HCl + •CH₃ (atom H odchodzi z jednym elektronem wiązania C–H; H• nie powstaje),
 *      2 propagacja 2b: •CH₃ + Cl₂ → CH₃Cl + Cl• (odtworzony Cl• wraca do etapu 2a),
 *      3 terminacja: łączenie dwóch rodników (Cl₂, CH₃Cl, C₂H₆).
 *    Na dole schemat cyklu 2a ⇄ 2b z dopływem z inicjacji i wyjściem do terminacji; bieżący etap wyróżniony.
 * 2. "selektywnosc" – monohalogenowanie `alkan` ("propan" | "2-metylopropan") `halogen`em ("Cl" | "Br") w świetle.
 *    Atomy H pokolorowane według rzędowości atomu C, przy którym siedzą. Udział produktu = liczba atomów H danego typu
 *    × względna reaktywność jednego atomu H (z tabeli lekcji: Cl 5 : 3,8 : 1, Br 1600 : 82 : 1 dla 3° : 2° : 1°),
 *    podzielone przez sumę. Propan: Cl 44 % / 56 %, Br 3,5 % / 96,5 %; 2-metylopropan: Cl 64 % / 36 %, Br 0,6 % / 99,4 %.
 *
 * Elementy (`parts`): mechanizm – "elektrony", "rodnik", "rownanie", "cykl";
 *   selektywność – "czasteczka", "atomy-h", "udzialy", "produkt-glowny".
 * Klucze stanu (`controls` / `state` / `params`): widok ("mechanizm"), etap (0), alkan ("propan"), halogen ("Cl"),
 *   wyniki (true – false zakrywa procenty i produkt główny: pytanie w kroku przewodnika).
 */
import type { ReactElement } from "react";
import { SvgPart, SvgStage, useSceneValue } from "../kit";
import { Atom, C, FONT, clamp, fmt } from "./svg-wspolne";
import { Tx } from "./wieza-destylacyjna-i-spalanie-wspolne";

const VB = "0 0 600 600";
const E_KOL = C.minus;
const H1 = "#6fcde6"; // H przy węglu I-rzędowym
const H23 = "#f2c14e"; // H przy węglu II- lub III-rzędowym

function El({ x, y, r = 5.4 }: { x: number; y: number; r?: number }) {
  return <circle cx={x} cy={y} r={r} fill={E_KOL} stroke={C.ink} strokeWidth={1} />;
}
/** para wiążąca między dwoma środkami (dwie kropki w poprzek wiązania) */
function Para({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const d = Math.hypot(dx, dy) || 1;
  const nx = -dy / d;
  const ny = dx / d;
  return (
    <g>
      <El x={mx + nx * 6.5} y={my + ny * 6.5} />
      <El x={mx - nx * 6.5} y={my - ny * 6.5} />
    </g>
  );
}

function Strz({ x1, y1, x2, y2, kol = C.muted, w = 2.6 }: { x1: number; y1: number; x2: number; y2: number; kol?: string; w?: number }) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const d = Math.hypot(dx, dy) || 1;
  const ux = dx / d;
  const uy = dy / d;
  const g = 11;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2 - ux * g} y2={y2 - uy * g} stroke={kol} strokeWidth={w} strokeLinecap="round" />
      <path d={`M${x2},${y2} L${x2 - ux * g - uy * 6},${y2 - uy * g + ux * 6} L${x2 - ux * g + uy * 6},${y2 - uy * g - ux * 6} Z`} fill={kol} />
    </g>
  );
}

/* ── drobiny ── */
const RCL = 28;
const RC = 24;
const RH = 15;
const DCL = 60; // Cl–Cl
const DCH = 50; // C–H

function Cl2({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <Atom x={x} y={y} el="Cl" r={RCL} />
      <Atom x={x + DCL} y={y} el="Cl" r={RCL} />
      <Para x1={x} y1={y} x2={x + DCL} y2={y} />
    </g>
  );
}
function ClRodnik({ x, y, strona = 1, wyr = false }: { x: number; y: number; strona?: number; wyr?: boolean }) {
  return (
    <g>
      <Atom x={x} y={y} el="Cl" r={RCL} wyroznij={wyr} />
      <El x={x + strona * (RCL + 10)} y={y} r={6.5} />
    </g>
  );
}
/** CH₃ z trzema H: kąty w stopniach (płasko, umownie); `rodnik` – kąt niesparowanego elektronu albo null */
function Metyl({ x, y, katy, rodnik, wyr = false, bez = -1 }: { x: number; y: number; katy: number[]; rodnik: number | null; wyr?: boolean; bez?: number }) {
  const h = katy.map((k) => [x + Math.cos((k * Math.PI) / 180) * DCH, y - Math.sin((k * Math.PI) / 180) * DCH] as const);
  return (
    <g>
      {h.map(([hx, hy], i) => (i === bez ? null : <line key={`l${i}`} x1={x} y1={y} x2={hx} y2={hy} stroke="rgba(255,255,255,0.35)" strokeWidth={2} />))}
      {h.map(([hx, hy], i) => (i === bez ? null : <Atom key={`h${i}`} x={hx} y={hy} el="H" r={RH} />))}
      <Atom x={x} y={y} el="C" r={RC} wyroznij={wyr} />
      {h.map(([hx, hy], i) => (i === bez ? null : <Para key={`p${i}`} x1={x} y1={y} x2={hx} y2={hy} />))}
      {rodnik !== null && <El x={x + Math.cos((rodnik * Math.PI) / 180) * (RC + 10)} y={y - Math.sin((rodnik * Math.PI) / 180) * (RC + 10)} r={6.5} />}
    </g>
  );
}

const ETAPY = [
  { tytul: "1. inicjacja", rown: "Cl_{2} → 2 Cl^{•}", opis: ["rozpad homolityczny: każdy atom Cl", "zabiera po jednym elektronie pary"] },
  { tytul: "2a. propagacja", rown: "CH_{4} + Cl^{•} → HCl + CH_{3}^{•}", opis: ["Cl• odrywa atom H z jednym", "elektronem wiązania C–H (bez H•)"] },
  { tytul: "2b. propagacja", rown: "CH_{3}^{•} + Cl_{2} → CH_{3}Cl + Cl^{•}", opis: ["•CH₃ odrywa atom Cl z cząsteczki Cl₂;", "nowy Cl• wraca do etapu 2a"] },
  { tytul: "3. terminacja", rown: "Cl^{•} + CH_{3}^{•} → CH_{3}Cl", opis: ["dwa rodniki łączą się w cząsteczkę –", "łańcuch gaśnie (np. też Cl₂, C₂H₆)"] },
];

function Mechanizm({ etap }: { etap: number }) {
  const Y = 200;
  let rys: ReactElement;
  if (etap === 0)
    rys = (
      <g>
        <Cl2 x={92} y={Y} />
        <path d={`M232,${Y - 58} q 8,-8 16,0 t 16,0 t 16,0 t 16,0`} fill="none" stroke={C.light} strokeWidth={2.4} />
        <text x={256} y={Y - 74} textAnchor="middle" fontSize={22} fill={C.light} fontFamily={FONT}>
          hν
        </text>
        <SvgPart id="rodnik" anchor={[560, Y - 52]}>
          <ClRodnik x={380} y={Y} wyr />
          <ClRodnik x={492} y={Y} wyr />
        </SvgPart>
      </g>
    );
  else if (etap === 1)
    rys = (
      <g>
        <ClRodnik x={58} y={Y} wyr />
        <Metyl x={196} y={Y} katy={[180, 90, 0, 270]} rodnik={null} />
        <g>
          <Atom x={372} y={Y} el="Cl" r={RCL} />
          <Atom x={372 + 44} y={Y} el="H" r={RH} />
          <Para x1={372} y1={Y} x2={416} y2={Y} />
        </g>
        <SvgPart id="rodnik" anchor={[560, Y - 70]}>
          <Metyl x={510} y={Y} katy={[180, 90, 0, 270]} rodnik={180} bez={0} wyr />
        </SvgPart>
      </g>
    );
  else if (etap === 2)
    rys = (
      <g>
        <Metyl x={78} y={Y} katy={[180, 90, 0, 270]} rodnik={0} bez={2} wyr />
        <Cl2 x={160} y={Y} />
        <g>
          <Metyl x={384} y={Y} katy={[180, 90, 0, 270]} rodnik={null} bez={2} />
          <Atom x={440} y={Y} el="Cl" r={RCL} />
          <Para x1={384} y1={Y} x2={440} y2={Y} />
        </g>
        <SvgPart id="rodnik" anchor={[560, Y - 52]}>
          <ClRodnik x={530} y={Y} strona={-1} wyr />
        </SvgPart>
      </g>
    );
  else
    rys = (
      <g>
        <SvgPart id="rodnik" anchor={[120, Y - 66]}>
          <ClRodnik x={58} y={Y} wyr />
          <Metyl x={196} y={Y} katy={[180, 90, 0, 270]} rodnik={180} bez={0} wyr />
        </SvgPart>
        <g>
          <Metyl x={384} y={Y} katy={[180, 90, 0, 270]} rodnik={null} bez={2} />
          <Atom x={440} y={Y} el="Cl" r={RCL} />
          <Para x1={384} y1={Y} x2={440} y2={Y} />
        </g>
      </g>
    );
  const e = ETAPY[etap]!;
  const boxy: { x: number; y: number; t: string; nr: number }[] = [
    { x: 150, y: 454, t: "2a: Cl^{•} + CH_{4} → HCl + CH_{3}^{•}", nr: 1 },
    { x: 150, y: 532, t: "2b: CH_{3}^{•} + Cl_{2} → CH_{3}Cl + Cl^{•}", nr: 2 },
  ];
  return (
    <g>
      <text x={300} y={46} textAnchor="middle" fontSize={28} fontWeight={750} fill={C.accent} fontFamily={FONT}>
        {e.tytul}
      </text>
      <SvgPart id="elektrony" anchor={[300, Y + 58]}>
        {rys}
        <Strz x1={266} y1={Y} x2={310} y2={Y} />
      </SvgPart>
      <SvgPart id="rownanie" anchor={[30, 300]}>
        <Tx x={300} y={300} s={e.rown} size={27} anchor="middle" weight={650} />
        {e.opis.map((l, i) => (
          <text key={i} x={300} y={340 + i * 30} textAnchor="middle" fontSize={22} fill={C.muted} fontFamily={FONT}>
            {l}
          </text>
        ))}
      </SvgPart>
      <SvgPart id="cykl" anchor={[24, 494]}>
        {boxy.map((b) => (
          <g key={b.nr}>
            <rect x={b.x} y={b.y - 26} width={420} height={42} rx={12} fill="rgba(255,255,255,0.04)" stroke={etap === b.nr ? C.accent : C.line} strokeWidth={etap === b.nr ? 2.6 : 1.4} />
            <Tx x={b.x + 210} y={b.y + 3} s={b.t} size={21} anchor="middle" weight={etap === b.nr ? 700 : 500} color={etap === b.nr ? C.text : C.muted} />
          </g>
        ))}
        {/* •CH₃ z 2a do 2b, Cl• z 2b do 2a */}
        <path d="M576,452 C600,470 600,516 576,532" fill="none" stroke={etap === 1 ? C.accent : C.dim} strokeWidth={2.4} />
        <Strz x1={586} y1={524} x2={574} y2={533} kol={etap === 1 ? C.accent : C.dim} />
        <path d="M144,532 C118,516 118,470 144,452" fill="none" stroke={etap === 2 ? C.accent : C.dim} strokeWidth={2.4} />
        <Strz x1={133} y1={460} x2={145} y2={452} kol={etap === 2 ? C.accent : C.dim} />
        <text x={66} y={434} textAnchor="middle" fontSize={19} fill={etap === 0 ? C.accent : C.dim} fontFamily={FONT}>
          inicjacja
        </text>
        <Strz x1={66} y1={440} x2={140} y2={446} kol={etap === 0 ? C.accent : C.dim} w={2} />
        <text x={66} y={588} textAnchor="middle" fontSize={19} fill={etap === 3 ? C.accent : C.dim} fontFamily={FONT}>
          terminacja
        </text>
        <Strz x1={150} y1={556} x2={80} y2={568} kol={etap === 3 ? C.accent : C.dim} w={2} />
      </SvgPart>
    </g>
  );
}

/* ───────────────────────── selektywność ───────────────────────── */

const REAKT: Record<string, Record<number, number>> = { Cl: { 1: 1, 2: 3.8, 3: 5 }, Br: { 1: 1, 2: 82, 3: 1600 } };

interface Wegiel {
  x: number;
  y: number;
  rz: number;
  /** kąty atomów H */
  h: number[];
  /** przesunięcie podpisu rzędowości względem atomu C */
  et: [number, number];
}
interface Alkan {
  nazwa: string;
  c: Wegiel[];
  wiazania: [number, number][];
  /** typy H: rzędowość → [nazwa produktu dla Cl, dla Br] */
  produkty: Record<number, [string, string]>;
}
const ALKANY: Record<string, Alkan> = {
  propan: {
    nazwa: "propan",
    c: [
      { x: 180, y: 190, rz: 1, h: [180, 90, 270], et: [0, 76] },
      { x: 300, y: 190, rz: 2, h: [90, 270], et: [0, 76] },
      { x: 420, y: 190, rz: 1, h: [0, 90, 270], et: [0, 76] },
    ],
    wiazania: [
      [0, 1],
      [1, 2],
    ],
    produkty: { 1: ["1-chloropropan", "1-bromopropan"], 2: ["2-chloropropan", "2-bromopropan"] },
  },
  "2-metylopropan": {
    nazwa: "2-metylopropan",
    c: [
      { x: 300, y: 230, rz: 3, h: [270], et: [34, -14] },
      { x: 300, y: 132, rz: 1, h: [90, 160, 20], et: [-44, -24] },
      { x: 205, y: 270, rz: 1, h: [180, 250, 110], et: [-50, 42] },
      { x: 395, y: 270, rz: 1, h: [0, 290, 70], et: [50, 42] },
    ],
    wiazania: [
      [0, 1],
      [0, 2],
      [0, 3],
    ],
    produkty: { 1: ["1-chloro-2-metylopropan", "1-bromo-2-metylopropan"], 3: ["2-chloro-2-metylopropan", "2-bromo-2-metylopropan"] },
  },
};

function Selektywnosc({ alkan, halogen, wyniki }: { alkan: string; halogen: string; wyniki: boolean }) {
  const a = ALKANY[alkan] ?? ALKANY.propan!;
  const hal = halogen === "Br" ? "Br" : "Cl";
  const k = REAKT[hal]!;
  const typy = Object.keys(a.produkty)
    .map(Number)
    .sort((x, y) => x - y);
  const liczbaH = (rz: number) => a.c.filter((c) => c.rz === rz).reduce((s, c) => s + c.h.length, 0);
  const wagi = typy.map((rz) => liczbaH(rz) * k[rz]!);
  const suma = wagi.reduce((s, w) => s + w, 0);
  const udz = wagi.map((w) => (100 * w) / suma);
  const iMax = udz.indexOf(Math.max(...udz));
  const pct = (v: number) => (v < 10 ? fmt(v, 1) : fmt(v, 0));

  const atomyH: ReactElement[] = [];
  a.c.forEach((c, i) =>
    c.h.forEach((kat, j) => {
      const hx = c.x + Math.cos((kat * Math.PI) / 180) * 40;
      const hy = c.y - Math.sin((kat * Math.PI) / 180) * 40;
      atomyH.push(
        <g key={`${i}-${j}`}>
          <line x1={c.x} y1={c.y} x2={hx} y2={hy} stroke="rgba(255,255,255,0.35)" strokeWidth={2} />
          <circle cx={hx} cy={hy} r={11} fill={c.rz === 1 ? H1 : H23} stroke="rgba(255,255,255,0.45)" strokeWidth={1.2} />
        </g>,
      );
    }),
  );

  return (
    <g>
      <Tx x={300} y={44} s={`${a.nazwa} + ${hal}_{2} (światło)`} size={27} anchor="middle" weight={700} />
      <SvgPart id="czasteczka" anchor={[560, 110]}>
        {a.wiazania.map(([p, q], i) => (
          <line key={i} x1={a.c[p]!.x} y1={a.c[p]!.y} x2={a.c[q]!.x} y2={a.c[q]!.y} stroke="rgba(255,255,255,0.6)" strokeWidth={3.4} />
        ))}
      </SvgPart>
      <SvgPart id="atomy-h" anchor={[48, 120]}>
        {atomyH}
      </SvgPart>
      {a.c.map((c, i) => (
        <g key={`c${i}`}>
          <Atom x={c.x} y={c.y} el="C" r={21} />
          <text x={c.x + c.et[0]} y={c.y + c.et[1]} textAnchor="middle" fontSize={22} fontWeight={700} fill={c.rz === 1 ? H1 : H23} fontFamily={FONT}>
            {c.rz}°
          </text>
        </g>
      ))}
      <SvgPart id="udzialy" anchor={[575, 360]}>
        {typy.map((rz, i) => {
          const y = 338 + i * 100;
          const kol = rz === 1 ? H1 : H23;
          const n = liczbaH(rz);
          return (
            <g key={rz}>
              <text x={30} y={y} fontSize={23} fill={kol} fontWeight={650} fontFamily={FONT}>
                H przy C {rz}°: {n} {n === 1 ? "atom" : n < 5 ? "atomy" : "atomów"} × {fmt(k[rz]!, k[rz]! % 1 ? 1 : 0)}
              </text>
              <rect x={30} y={y + 14} width={400} height={26} rx={13} fill="rgba(255,255,255,0.06)" stroke={C.line} />
              {wyniki && <rect x={30} y={y + 14} width={Math.max(4, 4 * clamp(udz[i]!, 0, 100))} height={26} rx={13} fill={i === iMax ? C.accent : kol} opacity={i === iMax ? 0.9 : 0.6} />}
              <text x={446} y={y + 35} fontSize={24} fontWeight={750} fill={wyniki ? (i === iMax ? C.accent : C.text) : C.dim} fontFamily={FONT}>
                {wyniki ? `${pct(udz[i]!)} %` : "? %"}
              </text>
              <text x={30} y={y + 66} fontSize={21} fill={C.muted} fontFamily={FONT}>
                {a.produkty[rz]![hal === "Cl" ? 0 : 1]}
              </text>
            </g>
          );
        })}
      </SvgPart>
      <SvgPart id="produkt-glowny" anchor={[575, 572]}>
        <text x={30} y={580} fontSize={23} fontWeight={700} fill={wyniki ? C.accent : C.dim} fontFamily={FONT}>
          {wyniki ? `produkt główny: ${a.produkty[typy[iMax]!]![hal === "Cl" ? 0 : 1]}` : "który produkt przeważy?"}
        </text>
      </SvgPart>
    </g>
  );
}

export default function SubstytucjaRodnikowa() {
  const widok = String(useSceneValue("widok", "mechanizm"));
  const etap = clamp(Math.round(Number(useSceneValue("etap", 0)) || 0), 0, 3);
  const alkan = String(useSceneValue("alkan", "propan"));
  const halogen = String(useSceneValue("halogen", "Cl"));
  const wyniki = useSceneValue<unknown>("wyniki", true) !== false;
  const sel = widok === "selektywnosc";
  return (
    <SvgStage viewBox={VB} role="img" aria-label={sel ? `Monohalogenowanie: ${alkan} i ${halogen}₂ w świetle – udział produktów.` : `Substytucja rodnikowa, ${ETAPY[etap]!.tytul}.`}>
      {sel ? <Selektywnosc alkan={alkan} halogen={halogen} wyniki={wyniki} /> : <Mechanizm etap={etap} />}
    </SvgStage>
  );
}
