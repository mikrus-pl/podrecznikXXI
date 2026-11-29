/**
 * Wspólne rysunki zespołu C3 (SVG, bez three.js – plik pomocniczy, nie scena) dla scen
 * `chemia/piktogramy-i-szklo` i `chemia/plan-doswiadczenia`:
 *
 * - `SPRZET`, `RODZINY` – 26 elementów szkła i sprzętu z lekcji `szklo-i-sprzet-laboratoryjny`, w pięciu rodzinach
 *   (kolejność i nazwy jak w lekcji), `RysSprzetu` – schematyczny rysunek każdego z nich;
 * - pojedyncze rysunki z parametrami (poziom cieczy, płomień, sączek…) do składania zestawów w doświadczeniach:
 *   `Zlewka150`, `KolbaStozkowa`, `Lejek`, `StatywLab`, `Parownica`, `Trojnog`, `Palnik`, `Waga`, `Bagietka`;
 * - `GHS`, `Piktogram` – 9 piktogramów zagrożeń: biały romb z czerwoną ramką i czarny symbol (rysunki własne,
 *   schematyczne – nie kopie oficjalnych grafik);
 * - `podziel` – łamanie napisu na wiersze.
 *
 * Układ współrzędnych każdego rysunku sprzętu: punkt (0, 0) to środek podstawy, rysunek rośnie w górę (y < 0),
 * mieści się w ok. 96 × 104 jednostkach. Wysokość rysunku – pole `wys` w `SPRZET` (rozmiary umowne, nie w skali).
 */
import type { ReactNode } from "react";
import { F } from "../fizyka/svg-wspolne";
import { C } from "./svg-wspolne";

/* ───────────────────────── barwy materiałów ───────────────────────── */

export const M = {
  szklo: C.szklo,
  szkloTlo: "rgba(220,230,255,0.07)",
  ciecz: C.woda,
  cieczBrzeg: C.wodaBrzeg,
  porcelana: "#e6e1d6",
  porcelanaCien: "#aaa496",
  metal: "#9aa1c4",
  metalCiemny: "#5d6385",
  drewno: "#b98a5e",
  drewnoCiemne: "#7a5636",
  guma: "#8f6a5e",
  bibula: "#efece3",
  bibulaBrzeg: "#bdb7a8",
  olej: "rgba(242,193,78,0.32)",
  plomien: F.hot,
  plomienJadro: "#6fcde6",
  sol: "#eef0f7",
  piasek: "#c9a96a",
  /** piktogramy GHS */
  ghsCzerwony: "#e3343c",
  ghsCzarny: "#111118",
} as const;

/* ───────────────────────── katalog sprzętu ───────────────────────── */

export interface ElementSprzetu {
  id: string;
  nazwa: string;
  rodzina: 1 | 2 | 3 | 4 | 5;
  /** wysokość rysunku w jednostkach rysunku */
  wys: number;
}

export const RODZINY: Record<number, string> = {
  1: "mieszanie, obserwacja i reakcje",
  2: "pomiar objętości, masy i temperatury",
  3: "rozdzielanie mieszanin i odparowywanie",
  4: "ogrzewanie i spalanie",
  5: "statywy, uchwyty i drobny sprzęt",
};

export const SPRZET: ElementSprzetu[] = [
  { id: "probowka", nazwa: "probówka", rodzina: 1, wys: 96 },
  { id: "zlewka", nazwa: "zlewka", rodzina: 1, wys: 66 },
  { id: "kolba-stozkowa", nazwa: "kolba stożkowa", rodzina: 1, wys: 78 },
  { id: "kolba-kulista", nazwa: "kolba kulista", rodzina: 1, wys: 98 },
  { id: "szkielko-zegarkowe", nazwa: "szkiełko zegarkowe", rodzina: 1, wys: 24 },
  { id: "szalka-petriego", nazwa: "szalka Petriego", rodzina: 1, wys: 34 },
  { id: "cylinder-miarowy", nazwa: "cylinder miarowy", rodzina: 2, wys: 104 },
  { id: "pipeta", nazwa: "pipeta", rodzina: 2, wys: 100 },
  { id: "waga", nazwa: "waga laboratoryjna", rodzina: 2, wys: 46 },
  { id: "termometr", nazwa: "termometr", rodzina: 2, wys: 100 },
  { id: "lejek", nazwa: "lejek", rodzina: 3, wys: 92 },
  { id: "bibula", nazwa: "bibuła filtracyjna", rodzina: 3, wys: 62 },
  { id: "rozdzielacz", nazwa: "rozdzielacz", rodzina: 3, wys: 104 },
  { id: "parownica", nazwa: "parownica", rodzina: 3, wys: 28 },
  { id: "krystalizator", nazwa: "krystalizator", rodzina: 3, wys: 32 },
  { id: "palnik", nazwa: "palnik laboratoryjny", rodzina: 4, wys: 98 },
  { id: "trojnog", nazwa: "trójnóg z siatką", rodzina: 4, wys: 84 },
  { id: "lyzeczka-do-spalan", nazwa: "łyżeczka do spalań", rodzina: 4, wys: 104 },
  { id: "statyw-na-probowki", nazwa: "statyw na probówki", rodzina: 5, wys: 82 },
  { id: "statyw-laboratoryjny", nazwa: "statyw laboratoryjny", rodzina: 5, wys: 104 },
  { id: "lapa-do-probowek", nazwa: "łapa do probówek", rodzina: 5, wys: 78 },
  { id: "szczypce", nazwa: "szczypce", rodzina: 5, wys: 100 },
  { id: "mozdzierz", nazwa: "moździerz", rodzina: 5, wys: 84 },
  { id: "bagietka", nazwa: "bagietka", rodzina: 5, wys: 100 },
  { id: "szpatulka", nazwa: "szpatułka", rodzina: 5, wys: 100 },
  { id: "korek", nazwa: "korek", rodzina: 5, wys: 38 },
];

/** Łamie napis na wiersze o długości najwyżej `max` znaków (po słowach). */
export function podziel(t: string, max: number): string[] {
  const out: string[] = [];
  let line = "";
  for (const w of t.split(" ")) {
    if (!line) line = w;
    else if ((line + " " + w).length <= max) line += " " + w;
    else {
      out.push(line);
      line = w;
    }
  }
  if (line) out.push(line);
  return out;
}

/* ───────────────────────── pojedyncze rysunki ───────────────────────── */

const szk = { fill: M.szkloTlo, stroke: M.szklo, strokeWidth: 2.2, strokeLinejoin: "round" as const };

export function Probowka({ poziom = 0.35, ciecz = M.ciecz }: { poziom?: number; ciecz?: string }) {
  const top = -96;
  const lvl = -9 - (96 - 9) * poziom;
  return (
    <g>
      {poziom > 0 && <path d={`M-8,${lvl} L-8,-12 A8,8 0 0 0 8,-12 L8,${lvl} Z`} fill={ciecz} />}
      {poziom > 0 && <line x1={-8} y1={lvl} x2={8} y2={lvl} stroke={M.cieczBrzeg} strokeWidth={1.6} />}
      <path d={`M-9,${top} L-9,-12 A9,9 0 0 0 9,-12 L9,${top}`} {...szk} />
      <line x1={-11} y1={top} x2={11} y2={top} stroke={M.szklo} strokeWidth={2.2} strokeLinecap="round" />
    </g>
  );
}

/** Zlewka (ok. 150 cm³): 60 × 64, dzióbek z lewej, orientacyjna podziałka. `poziom` 0–1. */
export function Zlewka150({ poziom = 0.45, ciecz = M.ciecz, w = 60, h = 64, podzialka = true }: { poziom?: number; ciecz?: string; w?: number; h?: number; podzialka?: boolean }) {
  const x = -w / 2;
  const y = -h;
  const lvl = y + h - h * 0.9 * Math.max(0, Math.min(1, poziom));
  const r = Math.min(9, w * 0.15);
  return (
    <g>
      {poziom > 0 && (
        <path d={`M${x},${lvl} L${x},${-r} Q${x},0 ${x + r},0 L${-x - r},0 Q${-x},0 ${-x},${-r} L${-x},${lvl} Z`} fill={ciecz} />
      )}
      {poziom > 0 && <line x1={x} y1={lvl} x2={-x} y2={lvl} stroke={M.cieczBrzeg} strokeWidth={1.6} />}
      <path d={`M${x - 6},${y - 1} L${x},${y + 6} L${x},${-r} Q${x},0 ${x + r},0 L${-x - r},0 Q${-x},0 ${-x},${-r} L${-x},${y}`} {...szk} />
      {podzialka &&
        [1, 2, 3].map((i) => (
          <line key={i} x1={-x - w * 0.24} y1={-(h * 0.9 * i) / 4} x2={-x - 2} y2={-(h * 0.9 * i) / 4} stroke={M.szklo} strokeWidth={1.2} opacity={0.75} />
        ))}
    </g>
  );
}

/** Kolba stożkowa: dno 64, szyjka 18, wysokość 78. `poziom` 0–1 (część stożka wypełniona cieczą). */
export function KolbaStozkowa({ poziom = 0.32, ciecz = M.ciecz }: { poziom?: number; ciecz?: string }) {
  const yN = -54; // początek szyjki
  const yB = -6;
  const xAt = (y: number) => 9 + 22 * ((yN - y) / (yN - yB));
  const lvl = yB - (yB - yN) * Math.max(0, Math.min(1, poziom));
  const xl = xAt(lvl);
  return (
    <g>
      {poziom > 0 && <path d={`M${-xl},${lvl} L-31,-6 Q-33,0 -26,0 L26,0 Q33,0 31,-6 L${xl},${lvl} Z`} fill={ciecz} />}
      {poziom > 0 && <line x1={-xl} y1={lvl} x2={xl} y2={lvl} stroke={M.cieczBrzeg} strokeWidth={1.6} />}
      <path d="M-9,-78 L-9,-54 L-31,-6 Q-33,0 -26,0 L26,0 Q33,0 31,-6 L9,-54 L9,-78" {...szk} />
      <line x1={-12} y1={-78} x2={12} y2={-78} stroke={M.szklo} strokeWidth={2.2} strokeLinecap="round" />
    </g>
  );
}

function KolbaKulista() {
  const cy = -36;
  const r = 31;
  const ny = cy - Math.sqrt(r * r - 64);
  const ly = cy + 9;
  const lx = Math.sqrt(r * r - 81);
  return (
    <g>
      <rect x={-20} y={-6} width={40} height={6} rx={3} fill={M.drewno} opacity={0.85} />
      <path d={`M${-lx},${ly} A${r},${r} 0 0 0 ${lx},${ly} Z`} fill={M.ciecz} />
      <line x1={-lx} y1={ly} x2={lx} y2={ly} stroke={M.cieczBrzeg} strokeWidth={1.6} />
      <path d={`M-8,-98 L-8,${ny} A${r},${r} 0 1 0 8,${ny} L8,-98`} {...szk} />
      <line x1={-11} y1={-98} x2={11} y2={-98} stroke={M.szklo} strokeWidth={2.2} strokeLinecap="round" />
    </g>
  );
}

function SzkielkoZegarkowe() {
  return (
    <g>
      <ellipse cx={0} cy={-16} rx={36} ry={7} {...szk} />
      <path d="M-36,-16 Q0,4 36,-16" fill="none" stroke={M.szklo} strokeWidth={2.2} />
    </g>
  );
}

function SzalkaPetriego() {
  return (
    <g>
      {/* dno */}
      <path d="M-34,-12 L-34,-2 Q-34,0 -32,0 L32,0 Q34,0 34,-2 L34,-12" {...szk} />
      <ellipse cx={0} cy={-12} rx={34} ry={5} fill="none" stroke={M.szklo} strokeWidth={1.6} />
      {/* uniesione wieczko (trochę większe) */}
      <path d="M-37,-22 L-37,-31 Q-37,-34 -34,-34 L34,-34 Q37,-34 37,-31 L37,-22" {...szk} />
      <line x1={-37} y1={-22} x2={37} y2={-22} stroke={M.szklo} strokeWidth={1.4} opacity={0.6} />
    </g>
  );
}

function CylinderMiarowy() {
  const ticks: ReactNode[] = [];
  for (let i = 0; i <= 10; i++) {
    const y = -14 - i * 8;
    ticks.push(<line key={i} x1={9} y1={y} x2={i % 5 === 0 ? 1 : 4} y2={y} stroke={M.szklo} strokeWidth={1.1} />);
  }
  return (
    <g>
      <path d="M-24,0 L24,0 L17,-8 L-17,-8 Z" {...szk} />
      <path d="M-9,-58 Q0,-52 9,-58 L9,-8 L-9,-8 Z" fill={M.ciecz} />
      <path d="M-9,-58 Q0,-52 9,-58" fill="none" stroke={M.cieczBrzeg} strokeWidth={1.6} />
      <path d="M-9,-104 L-9,-8 L9,-8 L9,-104" {...szk} />
      <path d="M-9,-104 L-13,-107" stroke={M.szklo} strokeWidth={2.2} strokeLinecap="round" />
      {ticks}
    </g>
  );
}

function Pipeta() {
  return (
    <g>
      <ellipse cx={0} cy={-86} rx={9} ry={14} fill={M.guma} stroke="rgba(255,255,255,0.3)" strokeWidth={1.2} />
      <rect x={-5} y={-74} width={10} height={6} rx={2} fill={M.guma} />
      <path d="M-3,-14 L-1,-6 L1,-6 L3,-14 Z" fill={M.ciecz} />
      <path d="M-3.5,-69 L-3.5,-30 L-1,-4 L1,-4 L3.5,-30 L3.5,-69" {...szk} />
    </g>
  );
}

/** Waga laboratoryjna z wyświetlaczem i przyciskiem TARE. `odczyt` – napis na wyświetlaczu. */
export function Waga({ odczyt = "0,00 g", tare = false, szalka = true }: { odczyt?: string; tare?: boolean; szalka?: boolean }) {
  return (
    <g>
      <path d="M-44,0 L44,0 L40,-24 L-40,-24 Z" fill="#3a3956" stroke={F.muted} strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={-34} y={-19} width={40} height={14} rx={2} fill="#bfe8c9" />
      <text x={3} y={-8.5} textAnchor="end" fontSize={10} fontWeight={700} fill="#14261b" fontFamily="ui-monospace, monospace">
        {odczyt}
      </text>
      <rect x={14} y={-18} width={22} height={12} rx={3} fill={tare ? F.accent : "#5b5a7c"} />
      <text x={25} y={-9.4} textAnchor="middle" fontSize={7.5} fontWeight={700} fill={tare ? C.ink : F.text} fontFamily="ui-monospace, monospace">
        TARE
      </text>
      <rect x={-4} y={-30} width={8} height={6} fill={M.metalCiemny} />
      {szalka && <rect x={-30} y={-34} width={60} height={4} rx={2} fill={M.metal} />}
    </g>
  );
}

function Termometr() {
  const ticks: ReactNode[] = [];
  for (let i = 0; i < 8; i++) ticks.push(<line key={i} x1={4} y1={-22 - i * 10} x2={9} y2={-22 - i * 10} stroke={M.szklo} strokeWidth={1.1} />);
  return (
    <g>
      <circle cx={0} cy={-7} r={6.5} fill="#e0605a" />
      <rect x={-1.6} y={-62} width={3.2} height={56} fill="#e0605a" />
      <path d="M-4,-12 L-4,-98 A4,4 0 0 1 4,-98 L4,-12" fill="none" stroke={M.szklo} strokeWidth={2} />
      <circle cx={0} cy={-7} r={7.5} fill="none" stroke={M.szklo} strokeWidth={2} />
      {ticks}
    </g>
  );
}

/**
 * Lejek szklany: stożek 68 szeroki, nóżka do y = −8. `saczek` – złożona bibuła w środku, `poziom` 0–1 – ciecz
 * w lejku, `osad` 0–1 – warstwa piasku na sączku.
 */
export function Lejek({ saczek = false, poziom = 0, osad = 0 }: { saczek?: boolean; poziom?: number; osad?: number }) {
  // stożek: od (−34, −92) do (−4, −52); nóżka do −8
  const yTop = -92;
  const yNeck = -52;
  const xAt = (y: number) => 4 + 30 * ((yNeck - y) / (yNeck - yTop));
  const lvl = yNeck - (yNeck - (yTop + 8)) * Math.max(0, Math.min(1, poziom));
  const yOs = yNeck + 4 - 16 * Math.max(0, Math.min(1, osad));
  return (
    <g>
      {saczek && <path d={`M${-xAt(yTop + 4)},${yTop + 4} L0,${yNeck + 6} L${xAt(yTop + 4)},${yTop + 4} Z`} fill={M.bibula} opacity={0.9} stroke={M.bibulaBrzeg} strokeWidth={1} />}
      {poziom > 0 && <path d={`M${-xAt(lvl) + 3},${lvl} L0,${yNeck + 4} L${xAt(lvl) - 3},${lvl} Z`} fill={M.ciecz} />}
      {osad > 0 && <path d={`M${-xAt(yOs) + 4},${yOs} L0,${yNeck + 5} L${xAt(yOs) - 4},${yOs} Z`} fill={M.piasek} />}
      <path d={`M-34,${yTop} L-4,${yNeck} L-4,-10 L4,-6 L4,${yNeck} L34,${yTop}`} {...szk} fill="none" />
      <ellipse cx={0} cy={yTop} rx={34} ry={4} fill="none" stroke={M.szklo} strokeWidth={1.6} />
    </g>
  );
}

function Bibula() {
  return (
    <g>
      <circle cx={-18} cy={-34} r={24} fill={M.bibula} stroke={M.bibulaBrzeg} strokeWidth={1.2} />
      <line x1={-42} y1={-34} x2={6} y2={-34} stroke={M.bibulaBrzeg} strokeWidth={1} strokeDasharray="3 3" />
      <line x1={-18} y1={-58} x2={-18} y2={-10} stroke={M.bibulaBrzeg} strokeWidth={1} strokeDasharray="3 3" />
      {/* złożony sączek */}
      <path d="M14,-62 L44,-62 L29,-12 Z" fill={M.bibula} stroke={M.bibulaBrzeg} strokeWidth={1.2} strokeLinejoin="round" />
      <path d="M22,-62 L29,-12" stroke={M.bibulaBrzeg} strokeWidth={1} />
    </g>
  );
}

function Rozdzielacz() {
  return (
    <g>
      {/* warstwy cieczy: olej na górze, woda na dole */}
      <path d="M-25,-62 C-25,-50 -14,-40 -4,-36 L4,-36 C14,-40 25,-50 25,-62 Z" fill={M.ciecz} />
      <path d="M-26,-74 C-27,-70 -26,-66 -25,-62 L25,-62 C26,-66 27,-70 26,-74 Z" fill={M.olej} />
      <line x1={-25} y1={-62} x2={25} y2={-62} stroke={M.cieczBrzeg} strokeWidth={1.4} />
      <path d="M-6,-96 C-30,-84 -30,-46 -4,-36 L-4,-28 M4,-28 L4,-36 C30,-46 30,-84 6,-96" {...szk} fill="none" />
      <rect x={-6} y={-104} width={12} height={8} rx={2} fill={M.guma} />
      {/* kranik */}
      <rect x={-4} y={-28} width={8} height={10} fill={M.szkloTlo} stroke={M.szklo} strokeWidth={1.6} />
      <rect x={-14} y={-25} width={28} height={4} rx={2} fill={M.metal} />
      <path d="M-2.5,-18 L-2.5,-4 L2.5,-4 L2.5,-18" fill="none" stroke={M.szklo} strokeWidth={1.8} />
    </g>
  );
}

/** Parownica porcelanowa: 70 szeroka, z dzióbkiem. `poziom` 0–1 – ciecz, `osad` 0–1 – biały osad soli. */
export function Parownica({ poziom = 0, osad = 0 }: { poziom?: number; osad?: number }) {
  const lvl = -4 - 18 * Math.max(0, Math.min(1, poziom));
  const hw = 6 + 28 * Math.sqrt(Math.max(0, Math.min(1, (lvl + 0) / -22)));
  return (
    <g>
      <path d="M-35,-24 Q-33,0 0,0 Q33,0 35,-24 Z" fill={M.porcelana} stroke={M.porcelanaCien} strokeWidth={1.2} strokeLinejoin="round" />
      <ellipse cx={0} cy={-24} rx={35} ry={4.5} fill="#cfc9bb" stroke={M.porcelanaCien} strokeWidth={1} />
      {poziom > 0.02 && <ellipse cx={0} cy={lvl - 1} rx={hw} ry={Math.max(1.5, 4 * (hw / 34))} fill="rgba(74,168,255,0.45)" />}
      {osad > 0 && <ellipse cx={0} cy={-6} rx={8 + 16 * osad} ry={2 + 2 * osad} fill={M.sol} opacity={0.55 + 0.45 * osad} />}
      <path d="M-35,-24 L-42,-27 L-34,-21" fill={M.porcelana} stroke={M.porcelanaCien} strokeWidth={1} strokeLinejoin="round" />
    </g>
  );
}

function Krystalizator() {
  return (
    <g>
      <path d="M-42,-18 L-42,-4 Q-42,0 -38,0 L38,0 Q42,0 42,-4 L42,-18 Z" fill={M.ciecz} />
      <path d="M-42,-30 L-42,-4 Q-42,0 -38,0 L38,0 Q42,0 42,-4 L42,-30" {...szk} />
      <ellipse cx={0} cy={-30} rx={42} ry={4} fill="none" stroke={M.szklo} strokeWidth={1.6} />
      {/* kryształki na dnie */}
      {[-24, -10, 6, 20].map((x, i) => (
        <rect key={x} x={x} y={-8 - (i % 2) * 2} width={6} height={6} fill={M.sol} opacity={0.85} transform={`rotate(${i * 17} ${x + 3} ${-5})`} />
      ))}
    </g>
  );
}

/** Palnik gazowy (Bunsena/Teklu). `ogien` – płomień (0 – zgaszony, 1 – pełny), `y0` – wysokość płomienia. */
export function Palnik({ ogien = 1 }: { ogien?: number }) {
  const f = Math.max(0, Math.min(1, ogien));
  return (
    <g>
      {f > 0.01 && (
        <g>
          <path d={`M-7,-62 C-9,${-70 - 14 * f} -4,${-80 - 16 * f} 0,${-84 - 14 * f} C4,${-80 - 16 * f} 9,${-70 - 14 * f} 7,-62 Z`} fill={M.plomien} opacity={0.75} />
          <path d={`M-4.5,-62 C-4,${-68 - 6 * f} -2,${-72 - 6 * f} 0,${-74 - 6 * f} C2,${-72 - 6 * f} 4,${-68 - 6 * f} 4.5,-62 Z`} fill={M.plomienJadro} opacity={0.9} />
        </g>
      )}
      <path d="M-22,0 L22,0 L16,-8 L-16,-8 Z" fill={M.metalCiemny} stroke={M.metal} strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={-5} y={-62} width={10} height={54} fill={M.metal} />
      <rect x={-7} y={-24} width={14} height={8} rx={2} fill={M.metalCiemny} />
      <path d="M-16,-5 L-34,-5" stroke={M.guma} strokeWidth={4} strokeLinecap="round" />
    </g>
  );
}

/** Trójnóg z siatką z wkładem ceramicznym; górna płaszczyzna siatki na y = −84. */
export function Trojnog() {
  return (
    <g>
      <line x1={-26} y1={-78} x2={-34} y2={0} stroke={M.metal} strokeWidth={3} strokeLinecap="round" />
      <line x1={26} y1={-78} x2={34} y2={0} stroke={M.metal} strokeWidth={3} strokeLinecap="round" />
      <line x1={4} y1={-76} x2={6} y2={-4} stroke={M.metalCiemny} strokeWidth={3} strokeLinecap="round" />
      <ellipse cx={0} cy={-78} rx={28} ry={4} fill="none" stroke={M.metal} strokeWidth={3} />
      <path d="M-42,-80 L-30,-88 L42,-88 L30,-80 Z" fill="#6f7493" stroke={M.metal} strokeWidth={1} strokeLinejoin="round" />
      <ellipse cx={0} cy={-84} rx={17} ry={3} fill={M.porcelana} opacity={0.85} />
    </g>
  );
}

function LyzeczkaDoSpalan() {
  return (
    <g>
      <rect x={-5} y={-104} width={10} height={18} rx={3} fill={M.drewno} />
      <line x1={0} y1={-86} x2={0} y2={-20} stroke={M.metal} strokeWidth={2.4} />
      <rect x={-17} y={-64} width={34} height={4} rx={2} fill={M.metal} />
      <path d="M-9,-20 A9,9 0 0 0 9,-20 Z" fill={M.metal} stroke={M.metalCiemny} strokeWidth={1} />
    </g>
  );
}

function StatywNaProbowki() {
  return (
    <g>
      {[-24, 0, 24].map((x, i) => (
        <g key={x} transform={`translate(${x} ${-14})`}>{i !== 1 && <Probowka poziom={i === 0 ? 0.3 : 0.18} />}</g>
      ))}
      <path d="M-44,-30 L-36,-38 L44,-38 L36,-30 Z" fill="#c99a6c" stroke={M.drewnoCiemne} strokeWidth={1} strokeLinejoin="round" />
      {[-24, 0, 24].map((x) => (
        <ellipse key={x} cx={x + 1} cy={-34} rx={8} ry={2.6} fill={M.drewnoCiemne} />
      ))}
      <rect x={-44} y={-30} width={80} height={30} rx={2} fill={M.drewno} stroke={M.drewnoCiemne} strokeWidth={1} />
    </g>
  );
}

/** Statyw laboratoryjny: podstawa, pręt z lewej, pierścień na wysokości `pierscien` (y < 0) sięgający do x = `px`. */
export function StatywLab({ pierscien = -70, px = 14, pr = 18, pretX = -26, wys = 104 }: { pierscien?: number; px?: number; pr?: number; pretX?: number; wys?: number }) {
  return (
    <g>
      <rect x={pretX - 16} y={-8} width={86} height={8} rx={2} fill={M.metalCiemny} stroke={M.metal} strokeWidth={1} />
      <line x1={pretX} y1={-8} x2={pretX} y2={-wys} stroke={M.metal} strokeWidth={4} strokeLinecap="round" />
      <rect x={pretX - 5} y={pierscien - 5} width={10} height={10} rx={2} fill={M.metalCiemny} stroke={M.metal} strokeWidth={1} />
      <line x1={pretX + 5} y1={pierscien} x2={px - pr} y2={pierscien} stroke={M.metal} strokeWidth={2.6} />
      <ellipse cx={px} cy={pierscien} rx={pr} ry={4} fill="none" stroke={M.metal} strokeWidth={2.6} />
    </g>
  );
}

function LapaDoProbowek() {
  return (
    <g>
      <g transform="translate(30 -6)">
        <Probowka poziom={0.25} />
      </g>
      <rect x={-46} y={-44} width={74} height={7} rx={3} fill={M.drewno} stroke={M.drewnoCiemne} strokeWidth={1} />
      <rect x={-46} y={-54} width={74} height={7} rx={3} fill={M.drewno} stroke={M.drewnoCiemne} strokeWidth={1} />
      <path d="M-12,-54 C-16,-62 -4,-62 -8,-54" fill="none" stroke={M.metal} strokeWidth={2} />
      <rect x={18} y={-58} width={6} height={24} rx={2} fill={M.metal} />
    </g>
  );
}

function Szczypce() {
  return (
    <g fill="none" stroke={M.metal} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round">
      <path d="M-18,-2 L-2,-66 C-8,-76 -10,-88 -2,-98" />
      <path d="M18,-2 L2,-66 C8,-76 10,-88 2,-98" />
      <circle cx={0} cy={-66} r={3.2} fill={M.metalCiemny} />
    </g>
  );
}

function Mozdzierz() {
  return (
    <g>
      <line x1={8} y1={-34} x2={32} y2={-82} stroke={M.porcelana} strokeWidth={9} strokeLinecap="round" />
      <path d="M-34,-36 Q-32,-2 0,0 Q32,-2 34,-36 Z" fill={M.porcelana} stroke={M.porcelanaCien} strokeWidth={1.2} strokeLinejoin="round" />
      <ellipse cx={0} cy={-36} rx={34} ry={5} fill="#cfc9bb" stroke={M.porcelanaCien} strokeWidth={1} />
      <line x1={8} y1={-38} x2={16} y2={-54} stroke={M.porcelana} strokeWidth={9} strokeLinecap="round" />
    </g>
  );
}

/** Bagietka: szklana pałeczka od (x1, y1) do (x2, y2). */
export function Bagietka({ x1 = -10, y1 = -2, x2 = 10, y2 = -100 }: { x1?: number; y1?: number; x2?: number; y2?: number }) {
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={M.szklo} strokeWidth={5} strokeLinecap="round" />
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.ink} strokeWidth={1.4} strokeLinecap="round" opacity={0.5} />
    </g>
  );
}

function Szpatulka() {
  return (
    <g>
      <rect x={-2} y={-90} width={4} height={74} fill={M.metal} />
      <ellipse cx={0} cy={-12} rx={6} ry={9} fill={M.metal} stroke={M.metalCiemny} strokeWidth={1} />
      <path d="M-6,-90 L6,-90 L5,-100 L-5,-100 Z" fill={M.metal} stroke={M.metalCiemny} strokeWidth={1} strokeLinejoin="round" />
    </g>
  );
}

function Korek() {
  return (
    <g>
      <path d="M-20,-34 L20,-34 L14,0 L-14,0 Z" fill={M.guma} stroke="rgba(255,255,255,0.25)" strokeWidth={1.2} strokeLinejoin="round" />
      <ellipse cx={0} cy={-34} rx={20} ry={4} fill="#a5807a" />
      <ellipse cx={0} cy={-34} rx={4.5} ry={1.8} fill={C.ink} />
    </g>
  );
}

/** Rysunek sprzętu o danym `id` (z `SPRZET`) w jego własnym układzie (podstawa w (0, 0)). */
export function RysSprzetu({ id }: { id: string }) {
  switch (id) {
    case "probowka":
      return <Probowka />;
    case "zlewka":
      return <Zlewka150 />;
    case "kolba-stozkowa":
      return <KolbaStozkowa />;
    case "kolba-kulista":
      return <KolbaKulista />;
    case "szkielko-zegarkowe":
      return <SzkielkoZegarkowe />;
    case "szalka-petriego":
      return <SzalkaPetriego />;
    case "cylinder-miarowy":
      return <CylinderMiarowy />;
    case "pipeta":
      return <Pipeta />;
    case "waga":
      return <Waga />;
    case "termometr":
      return <Termometr />;
    case "lejek":
      return <Lejek />;
    case "bibula":
      return <Bibula />;
    case "rozdzielacz":
      return <Rozdzielacz />;
    case "parownica":
      return <Parownica />;
    case "krystalizator":
      return <Krystalizator />;
    case "palnik":
      return <Palnik />;
    case "trojnog":
      return <Trojnog />;
    case "lyzeczka-do-spalan":
      return <LyzeczkaDoSpalan />;
    case "statyw-na-probowki":
      return <StatywNaProbowki />;
    case "statyw-laboratoryjny":
      return <StatywLab />;
    case "lapa-do-probowek":
      return <LapaDoProbowek />;
    case "szczypce":
      return <Szczypce />;
    case "mozdzierz":
      return <Mozdzierz />;
    case "bagietka":
      return <Bagietka />;
    case "szpatulka":
      return <Szpatulka />;
    case "korek":
      return <Korek />;
    default:
      return null;
  }
}

/* ───────────────────────── piktogramy GHS ───────────────────────── */

export interface Zagrozenie {
  id: string;
  /** nazwa zagrożenia (jak w lekcji) – w wierszach do karty */
  nazwa: string;
  /** krótki podpis do potwierdzenia dopasowania */
  krotko: string;
  /** podpis na karcie (1–2 wiersze) */
  karta: string[];
  /** przykład produktu z lekcji */
  np: string;
  /** opis do zadania „znajdź znak” (mała litera – ciąg dalszy zdania „…substancji, która…”) */
  opis: string;
}

export const GHS: Zagrozenie[] = [
  { id: "wybuchowe", nazwa: "substancje wybuchowe", krotko: "wybuchowe", karta: ["wybuchowe"], np: "fajerwerki", opis: "może wybuchnąć od wstrząsu, tarcia, iskry lub ognia" },
  { id: "latwopalne", nazwa: "substancje łatwopalne", krotko: "łatwopalne", karta: ["łatwopalne"], np: "aceton", opis: "łatwo zapala się od iskry, płomienia lub gorącej powierzchni" },
  { id: "utleniajace", nazwa: "substancje utleniające", krotko: "utleniające", karta: ["utleniające"], np: "azotany", opis: "sama nie musi się palić, ale dostarcza tlenu i wzmacnia pożar" },
  { id: "gaz", nazwa: "gazy pod ciśnieniem", krotko: "gaz pod ciśnieniem", karta: ["gaz pod", "ciśnieniem"], np: "tlen w butli", opis: "jest gazem sprężonym w butli – ogrzana butla może się rozerwać" },
  { id: "zrace", nazwa: "substancje żrące", krotko: "żrące", karta: ["żrące"], np: "mocne kwasy", opis: "parzy skórę, trwale uszkadza oczy i niszczy metale" },
  { id: "toksyczne", nazwa: "ostra toksyczność", krotko: "toksyczne", karta: ["ostra", "toksyczność"], np: "metanol", opis: "nawet w małej ilości może zagrażać życiu" },
  { id: "drazniace", nazwa: "działanie drażniące lub szkodliwe", krotko: "drażniące", karta: ["drażniące,", "szkodliwe"], np: "płyn do szyb", opis: "podrażnia skórę, oczy lub drogi oddechowe" },
  { id: "zdrowie", nazwa: "poważne zagrożenie dla zdrowia", krotko: "zagrożenie zdrowia", karta: ["zagrożenie", "dla zdrowia"], np: "benzyna", opis: "może powodować długotrwałe, ciężkie choroby narządów" },
  { id: "srodowisko", nazwa: "zagrożenie dla środowiska wodnego", krotko: "środowisko wodne", karta: ["zagrożenie dla", "środowiska"], np: "wybielacze", opis: "truje organizmy żyjące w wodzie" },
];

/** Płomień (do piktogramów): podstawa w (cx, by), wysokość h. */
function plomienD(cx: number, by: number, h: number) {
  const k = h / 40;
  const p = (x: number, y: number) => `${cx + x * k},${by + (y - 18) * k}`;
  return `M${p(0, -22)} C${p(9, -12)} ${p(15, -4)} ${p(13, 6)} C${p(12, 14)} ${p(7, 18)} ${p(0, 18)} C${p(-7, 18)} ${p(-13, 13)} ${p(-13, 4)} C${p(-13, -4)} ${p(-8, -8)} ${p(-6, -15)} C${p(-3, -9)} ${p(-1, -6)} ${p(0, -3)} C${p(2, -9)} ${p(2, -15)} ${p(0, -22)} Z`;
}

function gwiazdaD(cx: number, cy: number, ro: number, ri: number, n: number) {
  const pts: string[] = [];
  for (let i = 0; i < 2 * n; i++) {
    const a = (Math.PI * i) / n - Math.PI / 2;
    const r = i % 2 ? ri : ro;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return `M${pts.join(" L")} Z`;
}

function Symbol({ id }: { id: string }) {
  const k = M.ghsCzarny;
  switch (id) {
    case "wybuchowe":
      return (
        <g fill={k}>
          <circle cx={-2} cy={15} r={9} />
          <path d={gwiazdaD(0, -8, 15, 6, 8)} />
          <rect x={-22} y={-16} width={5} height={3} transform="rotate(-30 -20 -15)" />
          <rect x={17} y={-18} width={5} height={3} transform="rotate(25 19 -17)" />
          <rect x={-19} y={3} width={4} height={3} transform="rotate(20 -17 4)" />
          <rect x={14} y={2} width={4} height={3} transform="rotate(-20 16 3)" />
        </g>
      );
    case "latwopalne":
      return (
        <g fill={k}>
          <path d={plomienD(0, 16, 42)} />
          <rect x={-17} y={20} width={34} height={4} rx={1} />
        </g>
      );
    case "utleniajace":
      return (
        <g fill={k}>
          <path d={plomienD(0, 3, 30)} />
          <circle cx={0} cy={13} r={9} fill="none" stroke={k} strokeWidth={5} />
          <rect x={-17} y={25} width={34} height={3.5} rx={1} />
        </g>
      );
    case "gaz":
      return (
        <g fill={k} transform="rotate(-18)">
          <rect x={-22} y={0} width={36} height={16} rx={8} />
          <rect x={13} y={4} width={8} height={8} rx={1} />
          <rect x={20} y={2} width={4} height={12} rx={1} />
        </g>
      );
    case "zrace":
      return (
        <g fill={k}>
          {/* dwie probówki wylewające krople */}
          <rect x={-20} y={-26} width={7} height={18} rx={3} transform="rotate(-35 -16 -17)" />
          <rect x={13} y={-26} width={7} height={18} rx={3} transform="rotate(35 16 -17)" />
          <circle cx={-12} cy={-4} r={2.2} />
          <circle cx={-12} cy={3} r={2.2} />
          <circle cx={12} cy={-4} r={2.2} />
          <circle cx={12} cy={3} r={2.2} />
          {/* metal z wżerem i dłoń z wżerem */}
          <path d="M-26,12 L-14,12 Q-12,15 -10,12 L-2,12 L-2,19 L-26,19 Z" />
          <path d="M2,19 L2,12 L6,12 Q8,15 10,12 L13,12 L13,7 L16,7 L16,12 L19,9 L21,11 L18,19 Z" />
          <rect x={-28} y={21} width={56} height={3} rx={1} />
        </g>
      );
    case "toksyczne":
      return (
        <g>
          <g stroke={k} strokeWidth={4.6} strokeLinecap="round">
            <line x1={-19} y1={6} x2={19} y2={22} />
            <line x1={19} y1={6} x2={-19} y2={22} />
          </g>
          <circle cx={0} cy={-9} r={13} fill={k} />
          <rect x={-7} y={0} width={14} height={9} rx={2} fill={k} />
          <circle cx={-5} cy={-10} r={3.6} fill="#fff" />
          <circle cx={5} cy={-10} r={3.6} fill="#fff" />
          <path d="M0,-5 L-2,-1 L2,-1 Z" fill="#fff" />
        </g>
      );
    case "drazniace":
      return (
        <g fill={k}>
          <path d="M-5,-25 L5,-25 L3,9 L-3,9 Z" />
          <circle cx={0} cy={18} r={5} />
        </g>
      );
    case "zdrowie":
      return (
        <g>
          <circle cx={0} cy={-19} r={8} fill={k} />
          <path d="M-22,27 L-22,8 Q-22,-6 -8,-8 L8,-8 Q22,-6 22,8 L22,27 Z" fill={k} />
          <path d={gwiazdaD(0, 9, 11, 4.5, 8)} fill="#fff" />
        </g>
      );
    case "srodowisko":
      return (
        <g>
          <g stroke={k} strokeWidth={3} strokeLinecap="round" fill="none">
            <line x1={-14} y1={20} x2={-14} y2={-20} />
            <line x1={-14} y1={-6} x2={-24} y2={-16} />
            <line x1={-14} y1={-12} x2={-5} y2={-22} />
            <line x1={-14} y1={2} x2={-4} y2={-6} />
            <line x1={-28} y1={21} x2={26} y2={21} />
          </g>
          <ellipse cx={10} cy={13} rx={10} ry={5} fill={k} />
          <path d="M19,13 L27,7 L27,19 Z" fill={k} />
          <path d="M4,10.5 L7,13.5 M7,10.5 L4,13.5" stroke="#fff" strokeWidth={1.4} />
        </g>
      );
    default:
      return null;
  }
}

/** Piktogram GHS: biały romb z czerwoną ramką i czarny symbol; środek w (x, y), połowa przekątnej `r`. */
export function Piktogram({ id, x, y, r }: { id: string; x: number; y: number; r: number }) {
  const s = r / 50;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0,-45 L45,0 L0,45 L-45,0 Z" fill="#fff" stroke={M.ghsCzerwony} strokeWidth={8} strokeLinejoin="round" />
      <Symbol id={id} />
    </g>
  );
}
