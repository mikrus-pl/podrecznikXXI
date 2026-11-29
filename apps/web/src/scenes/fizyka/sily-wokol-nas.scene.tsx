/**
 * Siły wokół nas (SVG, bez three.js). Fizyka kl. VIII SP, lekcja t-3-1.
 *
 * Sześć sytuacji z lekcji (`sytuacja`), w każdej strzałki sił działających na wyróżnione ciało:
 *   "stol"       – książka 1 kg na stole: ciężkość 10 N, sprężystość podłoża (blatu) 10 N; do tego nacisk książki
 *                  na stół 10 N (ta siła działa na stół, nie na książkę),
 *   "sanki"      – sanki z bagażem (razem 15 kg) ciągnięte poziomo ze stałą prędkością: ciąg sznurka 30 N w prawo,
 *                  tarcie o śnieg 30 N w lewo (śnieg – współczynnik tarcia 0,2), ciężkość 150 N, sprężystość podłoża 150 N,
 *   "spadochron" – skoczek z otwartym spadochronem (80 kg) opada ze stałą prędkością: ciężkość 800 N, opór powietrza 800 N
 *                  na czaszę,
 *   "pilka"      – piłka 0,5 kg (promień 11 cm) pływa na wodzie: ciężkość 5 N ze środka piłki, wypór 5 N ze środka
 *                  wypartej wody (zanurzenie liczone z warunku pływania, czasza kuli ok. 4 cm),
 *   "magnes"     – magnes nad stołem podnosi spinacz 2 g: siła magnetyczna 0,05 N w górę, ciężkość 0,02 N,
 *   "balon"      – naelektryzowany balon podnosi skrawek papieru 0,1 g: siła elektryczna 0,003 N, ciężkość 0,001 N.
 * Długości strzałek są proporcjonalne do wartości; w każdej sytuacji inna skala (pasek w legendzie), g = 10 N/kg.
 * Gdy w książce, piłce i sankach dwie siły leżą na jednej prostej, strzałki sił kontaktowych rysujemy w innym punkcie
 * powierzchni styku (siła rozkłada się na całą powierzchnię), a w piłce obie strzałki są odsunięte o 5 px od osi.
 * Kolory: siły kontaktowe żółte, siły działające na odległość (przez pole) fioletowe; źródło wybranej siły – akcent.
 * Po kliknięciu siły: kropka w punkcie przyłożenia, przerywana prosta (kierunek), podświetlone źródło
 * i karta u góry: nazwa, rodzaj, kto na co działa, kierunek, zwrot i wartość.
 * Wybranie z listy siły, której nie ma w bieżącej sytuacji, przełącza scenę na pierwszą sytuację z tą siłą.
 *
 * Elementy (id → YAML `parts`): "ciezkosc", "sprezystosc", "nacisk", "tarcie", "ciag", "opor", "wypor",
 *   "magnetyczna", "elektryczna" (strzałki sił), "legenda".
 * Stan (`params` / `controls` / `state`): sytuacja ("stol") – jedna z sześciu powyżej.
 */
import { useEffect, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { F, FONT, liczba, useElementSize, viewWidth } from "./svg-wspolne";

const H = 440;
const GY = 396; // powierzchnia Ziemi (podłoga, dno)
const TOP = 94; // nad tą linią jest karta z opisem

type Pt = { x: number; y: number };
type Kat = "kontakt" | "pole";

const C_KONTAKT = F.light;
const C_POLE = F.violet;

interface Meta {
  nazwa: string;
  krotko: string;
  kat: Kat;
}
const META: Record<string, Meta> = {
  ciezkosc: { nazwa: "Siła ciężkości", krotko: "ciężkość", kat: "pole" },
  sprezystosc: { nazwa: "Siła sprężystości podłoża", krotko: "sprężystość", kat: "kontakt" },
  nacisk: { nazwa: "Siła nacisku", krotko: "nacisk", kat: "kontakt" },
  tarcie: { nazwa: "Siła tarcia", krotko: "tarcie", kat: "kontakt" },
  ciag: { nazwa: "Siła ciągu sznurka", krotko: "ciąg", kat: "kontakt" },
  opor: { nazwa: "Siła oporu powietrza", krotko: "opór", kat: "kontakt" },
  wypor: { nazwa: "Siła wyporu", krotko: "wypór", kat: "kontakt" },
  magnetyczna: { nazwa: "Siła magnetyczna", krotko: "magnetyczna", kat: "pole" },
  elektryczna: { nazwa: "Siła elektryczna", krotko: "elektryczna", kat: "pole" },
};

interface Sila {
  id: string;
  /** wartość w niutonach */
  F: number;
  /** punkt przyłożenia */
  p: Pt;
  /** zwrot (wektor jednostkowy) */
  d: Pt;
  zrodlo: string;
  naCo: string;
  /** podpis przy grocie: przesunięcie i wyrównanie */
  lab: { dx: number; dy: number; a: "start" | "middle" | "end" };
}

interface Uklad {
  nazwa: string;
  opis: string;
  /** px na 1 N */
  skala: number;
  /** wartość paska w legendzie (N) */
  wzor: number;
  sily: Sila[];
  tlo: ReactNode;
  /** podświetlenie źródła wybranej siły */
  zrodla: Partial<Record<string, ReactNode>>;
}

const SYTUACJE = ["stol", "sanki", "spadochron", "pilka", "magnes", "balon"] as const;

const kolor = (id: string) => (META[id]?.kat === "pole" ? C_POLE : C_KONTAKT);
const N = (v: number) => `${liczba(v, 3)} N`;

/* ───────────────────────── model piłki: zanurzenie z warunku pływania ───────────────────────── */

const PILKA_R = 0.11; // m
const PILKA_M = 0.5; // kg
/** głębokość zanurzenia d (m) i odległość środka wyporu od środka piłki (m) */
const PILKA = (() => {
  const V = PILKA_M / 1000; // m³ wypartej wody
  const R = PILKA_R;
  let a = 0;
  let b = 2 * R;
  for (let i = 0; i < 60; i++) {
    const m = (a + b) / 2;
    if ((Math.PI * m * m * (3 * R - m)) / 3 > V) b = m;
    else a = m;
  }
  const d = (a + b) / 2;
  const zc = (3 * (2 * R - d) ** 2) / (4 * (3 * R - d)); // środek czaszy od środka kuli
  return { d, zc };
})();

/* ───────────────────────── sytuacje ───────────────────────── */

function stol(cx: number): Uklad {
  const yT = 300;
  return {
    nazwa: "Książka na stole",
    opis: "Książka (1 kg) leży nieruchomo na stole.",
    skala: 9,
    wzor: 5,
    sily: [
      { id: "ciezkosc", F: 10, p: { x: cx, y: 287 }, d: { x: 0, y: 1 }, zrodlo: "Ziemia", naCo: "książkę", lab: { dx: -12, dy: -2, a: "end" } },
      { id: "sprezystosc", F: 10, p: { x: cx - 32, y: yT }, d: { x: 0, y: -1 }, zrodlo: "stół (blat)", naCo: "książkę", lab: { dx: -10, dy: 6, a: "end" } },
      { id: "nacisk", F: 10, p: { x: cx + 32, y: yT }, d: { x: 0, y: 1 }, zrodlo: "książka", naCo: "stół", lab: { dx: 10, dy: -2, a: "start" } },
    ],
    tlo: (
      <g>
        <rect x={cx - 150} y={yT} width={300} height={12} rx={3} fill="#5a4f45" stroke="#8a7a68" strokeWidth={1.2} />
        <rect x={cx - 138} y={yT + 12} width={10} height={GY - yT - 12} fill="#4a4139" />
        <rect x={cx + 128} y={yT + 12} width={10} height={GY - yT - 12} fill="#4a4139" />
        {/* książka */}
        <rect x={cx - 62} y={274} width={124} height={26} rx={3} fill="#5e5a86" stroke="#8d88b8" strokeWidth={1.3} />
        <rect x={cx + 50} y={277} width={9} height={20} fill="#e8e4d8" fillOpacity={0.75} />
        <line x1={cx - 56} y1={287} x2={cx + 44} y2={287} stroke="#8d88b8" strokeOpacity={0.5} />
      </g>
    ),
    zrodla: {
      sprezystosc: <rect x={cx - 150} y={yT} width={300} height={12} rx={3} fill="none" stroke={F.accent} strokeWidth={2.4} />,
      nacisk: <rect x={cx - 62} y={274} width={124} height={26} rx={3} fill="none" stroke={F.accent} strokeWidth={2.4} />,
    },
  };
}

function sanki(cx: number, W: number): Uklad {
  const yS = 280; // powierzchnia śniegu
  const x0 = cx - 82;
  const x1 = cx + 40;
  const yR = yS - 16; // sznurek
  const yB = yS - 52; // góra bagażu
  return {
    nazwa: "Sanki na śniegu",
    opis: "Ciągniesz sanki (15 kg) równym tempem.",
    skala: 0.9,
    wzor: 50,
    sily: [
      { id: "ciezkosc", F: 150, p: { x: cx - 22, y: yS - 32 }, d: { x: 0, y: 1 }, zrodlo: "Ziemia", naCo: "sanki", lab: { dx: 10, dy: 0, a: "start" } },
      { id: "sprezystosc", F: 150, p: { x: cx - 54, y: yS }, d: { x: 0, y: -1 }, zrodlo: "śnieg (podłoże)", naCo: "sanki", lab: { dx: -10, dy: 6, a: "end" } },
      { id: "tarcie", F: 30, p: { x: cx + 32, y: yS }, d: { x: -1, y: 0 }, zrodlo: "śnieg", naCo: "sanki", lab: { dx: 4, dy: 26, a: "start" } },
      { id: "ciag", F: 30, p: { x: cx + 56, y: yR }, d: { x: 1, y: 0 }, zrodlo: "sznurek (Twoja ręka)", naCo: "sanki", lab: { dx: -24, dy: -16, a: "start" } },
    ],
    tlo: (
      <g>
        <rect x={0} y={yS} width={W} height={GY - yS} fill="#dfe8f2" fillOpacity={0.16} />
        <line x1={0} y1={yS} x2={W} y2={yS} stroke="#dfe8f2" strokeOpacity={0.7} strokeWidth={2} />
        {/* płozy, siedzisko i bagaż */}
        <path d={`M${x0},${yS - 2} L${x1},${yS - 2} Q${x1 + 18},${yS - 2} ${x1 + 16},${yS - 18}`} fill="none" stroke={F.metal} strokeWidth={3.5} strokeLinecap="round" />
        {[x0 + 12, cx - 20, x1 - 10].map((x) => (
          <line key={x} x1={x} y1={yS - 2} x2={x} y2={yS - 14} stroke={F.metal} strokeWidth={3} />
        ))}
        <rect x={x0} y={yS - 20} width={x1 - x0 + 14} height={7} rx={3} fill="#7a5f45" stroke="#a7876a" strokeWidth={1} />
        <rect x={x0 + 10} y={yB} width={100} height={yS - 20 - yB} rx={4} fill="#6b6690" stroke="#938fbd" strokeWidth={1.3} />
        <line x1={x0 + 60} y1={yB} x2={x0 + 60} y2={yS - 20} stroke="#938fbd" strokeOpacity={0.6} />
        {/* sznurek do ręki */}
        <line x1={cx + 56} y1={yR} x2={W - 6} y2={yR} stroke="#d8c7a0" strokeWidth={2} />
      </g>
    ),
    zrodla: {
      sprezystosc: <line x1={0} y1={yS} x2={W} y2={yS} stroke={F.accent} strokeWidth={3} />,
      tarcie: <rect x={x0 - 4} y={yS + 1} width={x1 - x0 + 12} height={9} rx={3} fill="none" stroke={F.accent} strokeWidth={2} />,
      ciag: <line x1={cx + 56} y1={yR} x2={W - 6} y2={yR} stroke={F.accent} strokeWidth={3} />,
    },
  };
}

function spadochron(cx: number): Uklad {
  const rim = 174;
  const har = 294;
  const smugi = [-64, -40, -16, 16, 40, 64];
  return {
    nazwa: "Skok ze spadochronem",
    opis: "Skoczek (80 kg) opada ze stałą prędkością.",
    skala: 0.085,
    wzor: 500,
    sily: [
      { id: "opor", F: 800, p: { x: cx, y: 160 }, d: { x: 0, y: -1 }, zrodlo: "powietrze", naCo: "czaszę spadochronu", lab: { dx: 12, dy: 10, a: "start" } },
      { id: "ciezkosc", F: 800, p: { x: cx, y: 318 }, d: { x: 0, y: 1 }, zrodlo: "Ziemia", naCo: "skoczka", lab: { dx: 12, dy: 0, a: "start" } },
    ],
    tlo: (
      <g>
        <path d={`M${cx - 84},${rim} Q${cx - 80},${120} ${cx},${118} Q${cx + 80},${120} ${cx + 84},${rim} Q${cx},${rim - 16} ${cx - 84},${rim} Z`} fill="#4b4874" stroke="#8e89c0" strokeWidth={1.5} />
        {[-82, -40, 40, 82].map((dx) => (
          <line key={dx} x1={cx + dx} y1={rim - (Math.abs(dx) < 50 ? 10 : 0)} x2={cx + (dx > 0 ? 6 : -6)} y2={har} stroke={F.muted} strokeOpacity={0.6} strokeWidth={1} />
        ))}
        {/* skoczek */}
        <circle cx={cx} cy={har - 4} r={8} fill="#c9b8a6" />
        <rect x={cx - 9} y={har + 5} width={18} height={36} rx={7} fill="#5c7f9e" />
        <line x1={cx - 5} y1={har + 40} x2={cx - 7} y2={har + 64} stroke="#5c7f9e" strokeWidth={6} strokeLinecap="round" />
        <line x1={cx + 5} y1={har + 40} x2={cx + 7} y2={har + 64} stroke="#5c7f9e" strokeWidth={6} strokeLinecap="round" />
        <line x1={cx - 8} y1={har + 10} x2={cx - 8} y2={har - 14} stroke="#5c7f9e" strokeWidth={5} strokeLinecap="round" />
        <line x1={cx + 8} y1={har + 10} x2={cx + 8} y2={har - 14} stroke="#5c7f9e" strokeWidth={5} strokeLinecap="round" />
        {/* powietrze opływające czaszę (względem skoczka płynie w górę) */}
        {smugi.map((dx) => (
          <line key={dx} x1={cx + dx} y1={rim + 30} x2={cx + dx} y2={rim + 10} stroke={F.cold} strokeOpacity={0.45} strokeWidth={1.6} strokeDasharray="5 4" />
        ))}
      </g>
    ),
    zrodla: {
      opor: (
        <g>
          {smugi.map((dx) => (
            <line key={dx} x1={cx + dx} y1={rim + 30} x2={cx + dx} y2={rim + 10} stroke={F.accent} strokeWidth={2.2} strokeDasharray="5 4" />
          ))}
        </g>
      ),
    },
  };
}

function pilka(cx: number, W: number): Uklad {
  const yW = 250;
  const R = 46;
  const k = R / PILKA_R;
  const c = { x: cx, y: yW - (R - PILKA.d * k) };
  const cb = { x: cx, y: c.y + PILKA.zc * k };
  return {
    nazwa: "Piłka na wodzie",
    opis: "Piłka (0,5 kg) pływa częściowo zanurzona.",
    skala: 18,
    wzor: 2,
    sily: [
      { id: "ciezkosc", F: 5, p: { x: c.x + 5, y: c.y }, d: { x: 0, y: 1 }, zrodlo: "Ziemia", naCo: "piłkę", lab: { dx: 10, dy: 4, a: "start" } },
      { id: "wypor", F: 5, p: { x: cb.x - 5, y: cb.y }, d: { x: 0, y: -1 }, zrodlo: "woda", naCo: "piłkę", lab: { dx: -10, dy: 6, a: "end" } },
    ],
    tlo: (
      <g>
        <circle cx={c.x} cy={c.y} r={R} fill="#cfc6b0" stroke="#efe7d2" strokeWidth={1.4} />
        <path d={`M${c.x - R},${c.y} Q${c.x},${c.y - 26} ${c.x + R},${c.y}`} fill="none" stroke="#9b8f76" strokeWidth={1.4} />
        <path d={`M${c.x},${c.y - R} Q${c.x - 22},${c.y} ${c.x},${c.y + R}`} fill="none" stroke="#9b8f76" strokeWidth={1.4} />
        <rect x={0} y={yW} width={W} height={GY - yW} fill={F.minus} fillOpacity={0.22} />
        <line x1={0} y1={yW} x2={W} y2={yW} stroke={F.cold} strokeWidth={2} />
      </g>
    ),
    zrodla: {
      wypor: <rect x={1.5} y={yW} width={W - 3} height={GY - yW - 1.5} fill="none" stroke={F.accent} strokeWidth={2.6} rx={4} />,
    },
  };
}

function stolik(cx: number, kawalki: ReactNode) {
  const yT = 336;
  return (
    <g>
      <rect x={cx - 150} y={yT} width={300} height={10} rx={3} fill="#5a4f45" stroke="#8a7a68" strokeWidth={1.2} />
      <rect x={cx - 138} y={yT + 10} width={10} height={GY - yT - 10} fill="#4a4139" />
      <rect x={cx + 128} y={yT + 10} width={10} height={GY - yT - 10} fill="#4a4139" />
      {kawalki}
    </g>
  );
}

function Spinacz({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M-14,4 L12,4 A4,4 0 0 0 12,-4 L-16,-4 A5.5,5.5 0 0 0 -16,7 L10,7"
      fill="none"
      stroke={F.metal}
      strokeWidth={2}
      strokeLinecap="round"
    />
  );
}

function magnes(cx: number): Uklad {
  const top = 100;
  const bot = 158;
  const sp = { x: cx, y: 252 };
  const pole = [-12, 0, 12];
  return {
    nazwa: "Magnes i spinacz",
    opis: "Magnes podnosi spinacz (2 g) – bez dotyku.",
    skala: 1600,
    wzor: 0.02,
    sily: [
      { id: "magnetyczna", F: 0.05, p: sp, d: { x: 0, y: -1 }, zrodlo: "magnes", naCo: "spinacz", lab: { dx: 12, dy: 16, a: "start" } },
      { id: "ciezkosc", F: 0.02, p: sp, d: { x: 0, y: 1 }, zrodlo: "Ziemia", naCo: "spinacz", lab: { dx: 12, dy: 8, a: "start" } },
    ],
    tlo: (
      <g>
        {stolik(
          cx,
          <>
            <Spinacz x={cx - 78} y={331} s={0.9} />
            <Spinacz x={cx + 70} y={331} s={0.9} />
          </>,
        )}
        <rect x={cx - 17} y={top} width={34} height={(bot - top) / 2} rx={4} fill="#6a5e8c" stroke="#a79bd0" strokeWidth={1.2} />
        <rect x={cx - 17} y={(top + bot) / 2} width={34} height={(bot - top) / 2} rx={4} fill="#4d4868" stroke="#a79bd0" strokeWidth={1.2} />
        <text x={cx} y={top + 21} textAnchor="middle" fontSize={15} fontWeight={700} fill={F.text} fontFamily={FONT}>
          N
        </text>
        <text x={cx} y={bot - 9} textAnchor="middle" fontSize={15} fontWeight={700} fill={F.text} fontFamily={FONT}>
          S
        </text>
        <Spinacz x={sp.x} y={sp.y} />
      </g>
    ),
    zrodla: {
      magnetyczna: (
        <g>
          <rect x={cx - 17} y={top} width={34} height={bot - top} rx={4} fill="none" stroke={F.accent} strokeWidth={2.4} />
          {pole.map((dx) => (
            <path key={dx} d={`M${cx + dx},${bot} Q${cx + dx * 3.2},${(bot + sp.y) / 2} ${cx + dx * 0.8},${sp.y - 8}`} fill="none" stroke={C_POLE} strokeOpacity={0.6} strokeWidth={1.4} strokeDasharray="4 4" />
          ))}
        </g>
      ),
    },
  };
}

function balon(cx: number): Uklad {
  const c = { x: cx, y: 152 };
  const rx = 44;
  const ry = 52;
  const kp = { x: cx, y: 266 };
  // nadmiar elektronów na balonie (umownie kilka minusów na dolnej połowie, od strony papieru)
  const minusy = [
    [-0.5, 0.3],
    [0, 0.38],
    [0.5, 0.3],
    [-0.26, 0.68],
    [0.26, 0.68],
  ].map(([u, v]) => ({ x: c.x + u! * rx, y: c.y + v! * ry }));
  return {
    nazwa: "Balon i skrawek papieru",
    opis: "Potarty balon podnosi skrawek papieru.",
    skala: 18000,
    wzor: 0.002,
    sily: [
      { id: "elektryczna", F: 0.003, p: kp, d: { x: 0, y: -1 }, zrodlo: "naelektryzowany balon", naCo: "papier", lab: { dx: 14, dy: 18, a: "start" } },
      { id: "ciezkosc", F: 0.001, p: kp, d: { x: 0, y: 1 }, zrodlo: "Ziemia", naCo: "papier", lab: { dx: 14, dy: 10, a: "start" } },
    ],
    tlo: (
      <g>
        {stolik(
          cx,
          <>
            <rect x={cx - 92} y={330} width={16} height={5} fill="#ece8dc" transform={`rotate(-8 ${cx - 84} 333)`} />
            <rect x={cx - 60} y={331} width={12} height={4} fill="#ece8dc" />
            <rect x={cx + 54} y={330} width={15} height={5} fill="#ece8dc" transform={`rotate(10 ${cx + 61} 333)`} />
          </>,
        )}
        <path d={`M${cx},${c.y - ry} l-5,-8 l10,0 Z`} fill="#8a6fa0" />
        <ellipse cx={c.x} cy={c.y} rx={rx} ry={ry} fill="#7c6496" stroke="#ad97c8" strokeWidth={1.4} />
        <ellipse cx={c.x - 16} cy={c.y - 22} rx={9} ry={14} fill="#ffffff" fillOpacity={0.14} />
        {minusy.map((m, i) => (
          <text key={i} x={m.x} y={m.y + 7} textAnchor="middle" fontSize={24} fontWeight={800} fill={F.minus} fontFamily={FONT}>
            −
          </text>
        ))}
        <rect x={kp.x - 10} y={kp.y - 5} width={20} height={10} fill="#ece8dc" transform={`rotate(12 ${kp.x} ${kp.y})`} />
      </g>
    ),
    zrodla: {
      elektryczna: <ellipse cx={c.x} cy={c.y} rx={rx + 3} ry={ry + 3} fill="none" stroke={F.accent} strokeWidth={2.4} />,
    },
  };
}

function uklad(id: string, W: number): Uklad {
  const cx = W / 2;
  switch (id) {
    case "sanki":
      return sanki(cx + 10, W);
    case "spadochron":
      return spadochron(cx);
    case "pilka":
      return pilka(cx, W);
    case "magnes":
      return magnes(cx);
    case "balon":
      return balon(cx);
    default:
      return stol(cx);
  }
}

/** Które sytuacje zawierają daną siłę (do przełączania z listy „Odkrywaj”). */
const SILY_W: Record<string, string[]> = {
  stol: ["ciezkosc", "sprezystosc", "nacisk"],
  sanki: ["ciezkosc", "sprezystosc", "tarcie", "ciag"],
  spadochron: ["opor", "ciezkosc"],
  pilka: ["ciezkosc", "wypor"],
  magnes: ["magnetyczna", "ciezkosc"],
  balon: ["elektryczna", "ciezkosc"],
};

/* ───────────────────────── strzałka siły ───────────────────────── */

function Strzalka({ s, skala, wybrana }: { s: Sila; skala: number; wybrana: boolean }) {
  const len = s.F * skala;
  const col = kolor(s.id);
  const tip = { x: s.p.x + s.d.x * len, y: s.p.y + s.d.y * len };
  const head = Math.min(15, len * 0.55);
  const base = { x: tip.x - s.d.x * head, y: tip.y - s.d.y * head };
  const px = -s.d.y;
  const py = s.d.x;
  const hw = Math.min(7, head * 0.5);
  const meta = META[s.id]!;
  // znacznik po przeciwnej stronie niż podpis
  const side = s.lab.a === "end" ? 1 : s.lab.a === "start" ? -1 : 1;
  const mid = { x: (s.p.x + tip.x) / 2, y: (s.p.y + tip.y) / 2 };
  const anchor: [number, number] =
    Math.abs(s.d.y) > 0.5
      ? [mid.x + side * 26, mid.y]
      : s.d.x > 0
        ? [tip.x + 26, tip.y] // ciąg: za grotem, na sznurku
        : [mid.x, mid.y + (s.lab.dy > 0 ? -26 : 26)];
  return (
    <SvgPart id={s.id} anchor={anchor}>
      {wybrana && (
        <line
          x1={s.p.x - s.d.x * (len * 0.5 + 26)}
          y1={Math.max(TOP, s.p.y - s.d.y * (len * 0.5 + 26))}
          x2={tip.x + s.d.x * 30}
          y2={Math.min(GY + 20, Math.max(TOP, tip.y + s.d.y * 30))}
          stroke={col}
          strokeOpacity={0.55}
          strokeWidth={1.6}
          strokeDasharray="6 5"
        />
      )}
      {/* szerszy, niewidoczny pas – łatwiej trafić palcem */}
      <line x1={s.p.x} y1={s.p.y} x2={tip.x} y2={tip.y} stroke="#000" strokeOpacity={0.001} strokeWidth={26} />
      <line x1={s.p.x} y1={s.p.y} x2={base.x} y2={base.y} stroke={col} strokeWidth={5} strokeLinecap="round" />
      <path d={`M${tip.x},${tip.y} L${base.x + px * hw},${base.y + py * hw} L${base.x - px * hw},${base.y - py * hw} Z`} fill={col} />
      <circle cx={s.p.x} cy={s.p.y} r={wybrana ? 5.5 : 3.6} fill={F.ink} stroke={wybrana ? F.text : col} strokeWidth={2.2} />
      <text
        x={tip.x + s.lab.dx}
        y={tip.y + s.lab.dy}
        textAnchor={s.lab.a}
        fontSize={16}
        fontWeight={700}
        fill={col}
        fontFamily={FONT}
        style={{ fontVariantNumeric: "tabular-nums", paintOrder: "stroke" }}
        stroke="#08081a"
        strokeWidth={4}
        strokeLinejoin="round"
      >
        {meta.krotko} {N(s.F)}
      </text>
    </SvgPart>
  );
}

function opisKierunku(d: Pt): { kierunek: string; zwrot: string } {
  if (Math.abs(d.y) > Math.abs(d.x)) return { kierunek: "pionowy", zwrot: d.y > 0 ? "w dół" : "w górę" };
  return { kierunek: "poziomy", zwrot: d.x > 0 ? "w prawo" : "w lewo" };
}

/* ───────────────────────── scena ───────────────────────── */

export default function SilyWokolNas() {
  const scene = useScene();
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 380, 900);
  const sytId = String(useSceneValue("sytuacja", "stol"));
  const sytKey = (SYTUACJE as readonly string[]).includes(sytId) ? sytId : "stol";
  const u = uklad(sytKey, W);

  // wybór z listy siły spoza bieżącej sytuacji → pierwsza sytuacja, w której ta siła występuje
  const active = scene.active;
  useEffect(() => {
    if (!active || !META[active]) return;
    if ((SILY_W[sytKey] ?? []).includes(active)) return;
    const next = SYTUACJE.find((k) => SILY_W[k]!.includes(active));
    if (next && next !== sytKey) scene.setValue("sytuacja", next);
    // reagujemy tylko na nowy wybór elementu (sytKey czytamy jako bieżący)
  }, [active]); // eslint-disable-line react-hooks/exhaustive-deps
  // zmiana sytuacji (np. przyciskiem pod sceną) – zdejmij wybór siły, której tu nie ma
  useEffect(() => {
    if (scene.active && META[scene.active] && !(SILY_W[sytKey] ?? []).includes(scene.active)) scene.setActive(null);
  }, [sytKey]); // eslint-disable-line react-hooks/exhaustive-deps

  const sel = scene.active ?? scene.focus;
  const s = u.sily.find((x) => x.id === sel) ?? null;
  const ziemiaWyb = s?.id === "ciezkosc";

  // karta u góry
  let karta: { t: string; c?: string; b?: boolean; fs?: number }[];
  if (s) {
    const m = META[s.id]!;
    const k = opisKierunku(s.d);
    karta = [
      { t: `${m.nazwa} · ${m.kat === "pole" ? "na odległość" : "kontaktowa"}`, c: kolor(s.id), b: true },
      { t: `${s.zrodlo} działa na ${s.naCo}` },
      { t: `kierunek ${k.kierunek} · zwrot ${k.zwrot} · ${N(s.F)}` },
    ];
  } else {
    karta = [
      { t: u.nazwa, b: true },
      { t: u.opis },
      { t: "Kliknij strzałkę, żeby poznać siłę.", c: F.muted },
    ];
  }

  const wzorPx = u.wzor * u.skala;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Siły: ${u.nazwa.toLowerCase()}`}>
      {/* Ziemia – źródło siły ciężkości w każdej sytuacji */}
      <rect x={0} y={GY} width={W} height={H - GY} fill="#ffffff" fillOpacity={0.035} />
      <line x1={0} y1={GY} x2={W} y2={GY} stroke={ziemiaWyb ? F.accent : F.line} strokeWidth={ziemiaWyb ? 3 : 1.5} />
      <text x={W - 12} y={H - 10} textAnchor="end" fontSize={15} fontWeight={ziemiaWyb ? 700 : 500} fill={ziemiaWyb ? F.accent : F.muted} fontFamily={FONT}>
        {ziemiaWyb ? "źródło: Ziemia" : "Ziemia"}
      </text>

      {u.tlo}
      {s && u.zrodla[s.id]}
      {u.sily.map((x) => (
        <Strzalka key={x.id} s={x} skala={u.skala} wybrana={x.id === s?.id} />
      ))}

      {/* karta */}
      {karta.map((l, i) => (
        <text key={i} x={12} y={28 + i * 23} fontSize={l.fs ?? 16} fontWeight={l.b ? 700 : 500} fill={l.c ?? F.text} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
          {l.t}
        </text>
      ))}

      {/* legenda: rodzaje sił i skala */}
      <SvgPart id="legenda" anchor={[Math.max(292, 150 + wzorPx), H - 14]}>
        <rect x={6} y={GY + 4} width={240} height={H - GY - 6} fill="#000" fillOpacity={0.001} />
        <line x1={12} y1={GY + 15} x2={32} y2={GY + 15} stroke={C_KONTAKT} strokeWidth={5} strokeLinecap="round" />
        <text x={38} y={GY + 20} fontSize={15} fill={F.text} fontFamily={FONT}>
          kontaktowa
        </text>
        <line x1={134} y1={GY + 15} x2={154} y2={GY + 15} stroke={C_POLE} strokeWidth={5} strokeLinecap="round" />
        <text x={160} y={GY + 20} fontSize={15} fill={F.text} fontFamily={FONT}>
          na odległość
        </text>
        <text x={12} y={H - 5} fontSize={15} fill={F.muted} fontFamily={FONT}>
          skala:
        </text>
        <line x1={62} y1={H - 10} x2={62 + wzorPx} y2={H - 10} stroke={F.text} strokeWidth={3} />
        <line x1={62} y1={H - 15} x2={62} y2={H - 5} stroke={F.text} strokeWidth={1.5} />
        <line x1={62 + wzorPx} y1={H - 15} x2={62 + wzorPx} y2={H - 5} stroke={F.text} strokeWidth={1.5} />
        <text x={70 + wzorPx} y={H - 5} fontSize={15} fill={F.text} fontFamily={FONT}>
          = {N(u.wzor)}
        </text>
      </SvgPart>
    </SvgStage>
  );
}
