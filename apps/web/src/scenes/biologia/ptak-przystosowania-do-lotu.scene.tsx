/**
 * Ptak – przystosowania do lotu (2D, SVG), lekcja `ptaki-mistrzowie-przestworzy`.
 *
 * U góry gołąb w locie widziany od spodu (skrzydła rozłożone, ogon rozpostarty). Zależnie od widoku (`pokaz`)
 * ciało jest pełne albo „prześwietlone”; pod spodem ramka z powiększeniem:
 *   „piora”      – pióra konturowe, lotki, sterówki, puch pod piórami konturowymi i gruczoł kuprowy; w ramce trzy
 *                  pióra: lotka, sterówka i pióro puchowe (`pioro` wybiera, które świeci),
 *   „miesnie”    – mostek z grzebieniem, mięśnie piersiowe i kości skrzydła; w ramce przekrój przez klatkę piersiową:
 *                  `mach` = "dol" – mięśnie się kurczą i ściągają skrzydła w dół, "gora" – skrzydła uniesione,
 *   „szkielet”   – lekki szkielet, dziób bez zębów, żołądek mięśniowy; w ramce (`lupa`) kość pneumatyczna
 *                  w przekroju (pusta, z beleczkami) albo żołądek mięśniowy z kamykami,
 *   „oddychanie” – tchawica, płuca i worki powietrzne; w ramce schemat przepływu powietrza: `oddech` = "wdech" /
 *                  "wydech" – w obu fazach świeże powietrze (limonka) płynie przez płuca.
 * Rysunki są schematyczne (kolory i skala umowne, narządy „jak na prześwietleniu”). Ruch tylko po zmianie stanu
 * (skrzydła, worki) – potem scena stoi.
 *
 * Elementy (id → YAML `parts`):
 *   piora:      "konturowe", "lotki", "sterowki", "puch", "kuprowy",
 *   miesnie:    "grzebien", "miesnie", "skrzydlo",
 *   szkielet:   "kosci", "dziob", "zoladek",
 *   oddychanie: "tchawica", "pluca", "worki-tylne", "worki-przednie".
 * Stan (`controls` / `state` / `params`):
 *   pokaz  ("piora")     – "piora" | "miesnie" | "szkielet" | "oddychanie",
 *   pioro  ("wszystkie") – "wszystkie" | "lotki" | "sterowki" | "puch" (widok piora),
 *   mach   ("gora")      – "gora" | "dol" (widok miesnie),
 *   lupa   ("kosc")      – "kosc" | "zoladek" (widok szkielet),
 *   oddech ("wdech")     – "wdech" | "wydech" (widok oddychanie).
 * zespół: B6d
 */
import { useEffect, useRef, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { B, lerp } from "./svg-wspolne";
import { Karta, Napis, Strzalka, VB, Z, gladka, usePlynnie, type Pt } from "./gad-przystosowania-do-ladu-wspolne";

type Pokaz = "piora" | "miesnie" | "szkielet" | "oddychanie";
const POKAZ: readonly Pokaz[] = ["piora", "miesnie", "szkielet", "oddychanie"];

const P = {
  cialo: "#8f95aa", // pióra konturowe gołębia
  pokrywy: "#a9aebf",
  lotka: "#7d8398",
  ster: "#757b90",
  glowa: "#7b8196",
  stopa: "#d48f8f",
  pluco: Z.krew,
} as const;

const fx = (v: number) => Math.round(v * 10) / 10;

/** Pióro jako „liść” od nasady do końca; `wl`, `wr` – szerokość chorągiewki po obu stronach stosiny. */
function pioro(b: Pt, t: Pt, wl: number, wr: number) {
  const dx = t[0] - b[0];
  const dy = t[1] - b[1];
  const l = Math.hypot(dx, dy) || 1;
  const ux = dx / l;
  const uy = dy / l;
  const nx = -uy;
  const ny = ux;
  const p = (f: number, w: number) => `${fx(b[0] + ux * l * f + nx * w)},${fx(b[1] + uy * l * f + ny * w)}`;
  return `M${fx(b[0])},${fx(b[1])} C${p(0.25, wl)} ${p(0.82, wl * 1.15)} ${fx(t[0])},${fx(t[1])} C${p(0.82, -wr * 1.15)} ${p(0.25, -wr)} ${fx(b[0])},${fx(b[1])} Z`;
}
const kwadr = (a: Pt, c: Pt, b: Pt, t: number): Pt => [(1 - t) * (1 - t) * a[0] + 2 * t * (1 - t) * c[0] + t * t * b[0], (1 - t) * (1 - t) * a[1] + 2 * t * (1 - t) * c[1] + t * t * b[1]];
const miedzy = (a: Pt, b: Pt, t: number): Pt => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];

/* ───────── gołąb od spodu: prawa połowa (lewa to odbicie względem x = 300) ───────── */

const BARK: Pt = [330, 108]; // staw barkowy
const LOKIEC: Pt = [364, 128];
const NADG: Pt = [404, 104]; // nadgarstek
const DLON: Pt = [442, 120]; // koniec kości dłoni

/** lotki pierwszego rzędu (na dłoni) i drugiego rzędu (na przedramieniu) */
const LOTKI_1 = Array.from({ length: 10 }, (_, i) => {
  const t = i / 9;
  return pioro(miedzy(DLON, NADG, t * 0.95), kwadr([579, 168], [566, 214], [466, 217], t), 10, 12);
});
const LOTKI_2 = Array.from({ length: 9 }, (_, i) => {
  const t = i / 8;
  return pioro(miedzy(NADG, [338, 132], t), kwadr([452, 218], [396, 224], [336, 200], t), 12, 13);
});
const POKRYWY = gladka(
  [
    [318, 98],
    [360, 90],
    [404, 92],
    [446, 108],
    [500, 132],
    [470, 152],
    [420, 162],
    [372, 164],
    [334, 158],
    [322, 130],
  ],
  true,
);
const STEROWKI = Array.from({ length: 12 }, (_, i) => {
  const a = ((-27.5 + i * 5) * Math.PI) / 180;
  return pioro([300 + Math.sin(a) * 14, 206], [300 + Math.sin(a) * 104, 204 + Math.cos(a) * 96], 9.5, 9.5);
});
const TULOW_P: Pt[] = [
  [300, 40],
  [317, 52],
  [315, 74],
  [324, 92],
  [339, 114],
  [341, 142],
  [334, 172],
  [322, 198],
  [311, 214],
  [300, 220],
];
const TULOW = gladka([...TULOW_P, ...TULOW_P.slice(1, -1).reverse().map(([x, y]) => [600 - x, y] as Pt)], true);
const lewo = "translate(600 0) scale(-1 1)";

/** Część rysunku: klikalna (`SvgPart`) albo tylko tło widoku „prześwietlonego”. */
function Cz({ id, on, anchor, children }: { id: string; on: boolean; anchor?: [number, number]; children: ReactNode }) {
  return on ? (
    <SvgPart id={id} anchor={anchor}>
      {children}
    </SvgPart>
  ) : (
    <g pointerEvents="none">{children}</g>
  );
}

function Sylwetka({ pelna, sw }: { pelna: boolean; sw: (id: string) => boolean }) {
  const op = pelna ? 1 : 0.2;
  const kontur = (id: string) => (pelna && sw(id) ? Z.akcent : pelna ? "#3b3f52" : Z.linia);
  const grub = (id: string) => (pelna && sw(id) ? 2.4 : 1.1);
  const skrzydlo = (
    <>
      {LOTKI_2.map((d, i) => (
        <path key={`s${i}`} d={d} fill={P.lotka} fillOpacity={op} stroke={kontur("lotki")} strokeOpacity={pelna ? 1 : 0.4} strokeWidth={grub("lotki")} strokeLinejoin="round" />
      ))}
      {LOTKI_1.map((d, i) => (
        <path key={`p${i}`} d={d} fill={P.lotka} fillOpacity={op} stroke={kontur("lotki")} strokeOpacity={pelna ? 1 : 0.4} strokeWidth={grub("lotki")} strokeLinejoin="round" />
      ))}
    </>
  );
  return (
    <g>
      <Cz id="sterowki" on={pelna} anchor={[300, 262]}>
        {STEROWKI.map((d, i) => (
          <path key={i} d={d} fill={P.ster} fillOpacity={op} stroke={kontur("sterowki")} strokeOpacity={pelna ? 1 : 0.4} strokeWidth={grub("sterowki")} strokeLinejoin="round" />
        ))}
      </Cz>
      <Cz id="lotki" on={pelna} anchor={[520, 190]}>
        {skrzydlo}
        <g transform={lewo}>{skrzydlo}</g>
      </Cz>
      <Cz id="konturowe" on={pelna} anchor={[396, 126]}>
        {/* stopy podkulone pod ogonem */}
        {[-1, 1].map((s) => (
          <path key={s} d={`M${300 + s * 9},212 l${s * 5},16 M${300 + s * 9},212 l${-s * 1},18 M${300 + s * 9},212 l${-s * 6},14`} fill="none" stroke={P.stopa} strokeOpacity={pelna ? 1 : 0.35} strokeWidth={2.6} strokeLinecap="round" />
        ))}
        <path d={POKRYWY} fill={P.pokrywy} fillOpacity={op} stroke={kontur("konturowe")} strokeOpacity={pelna ? 1 : 0.4} strokeWidth={grub("konturowe")} />
        <path d={POKRYWY} transform={lewo} fill={P.pokrywy} fillOpacity={op} stroke={kontur("konturowe")} strokeOpacity={pelna ? 1 : 0.4} strokeWidth={grub("konturowe")} />
        <path d={TULOW} fill={P.cialo} fillOpacity={pelna ? 1 : 0.24} stroke={kontur("konturowe")} strokeOpacity={pelna ? 1 : 0.5} strokeWidth={pelna && sw("konturowe") ? 2.6 : 1.4} />
        <circle cx={300} cy={60} r={18.5} fill={P.glowa} fillOpacity={pelna ? 1 : 0.24} stroke={kontur("konturowe")} strokeOpacity={pelna ? 1 : 0.5} strokeWidth={pelna && sw("konturowe") ? 2.6 : 1.4} />
        {pelna && (
          <g pointerEvents="none">
            {/* dachówkowaty układ piór konturowych */}
            {Array.from({ length: 6 }, (_, r) => {
              const n = r === 0 || r === 5 ? 3 : r === 4 ? 4 : 5;
              return Array.from({ length: n }, (_, c) => {
                const x = 300 + (c - (n - 1) / 2) * 15;
                const y = 108 + r * 17;
                return <path key={`${r}-${c}`} d={`M${x - 6},${y} q6,8 12,0`} fill="none" stroke="#5d6278" strokeWidth={1.2} />;
              });
            })}
          </g>
        )}
      </Cz>
    </g>
  );
}

function Dziob({ akcent, klik }: { akcent: boolean; klik: boolean }) {
  return (
    <Cz id="dziob" on={klik} anchor={[336, 30]}>
      <path d="M291,47 Q293,30 300,22 Q307,30 309,47 Q300,52 291,47 Z" fill={Z.rog} stroke={akcent ? Z.akcent : "#5d5132"} strokeWidth={akcent ? 3 : 1.5} strokeLinejoin="round" />
      <path d="M300,24 L300,46" fill="none" stroke="#5d5132" strokeWidth={1} opacity={0.7} />
    </Cz>
  );
}

/* ───────── szkielet i narządy „na prześwietleniu” ───────── */

function Kosc({ a, b, w, kolor }: { a: Pt; b: Pt; w: number; kolor: string }) {
  return (
    <>
      <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={Z.koscCien} strokeWidth={w + 1.8} strokeLinecap="round" />
      <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={kolor} strokeWidth={w} strokeLinecap="round" />
    </>
  );
}

function KosciSkrzydla({ kolor }: { kolor: string }) {
  // ramię, przedramię (dwie kości), dłoń z resztkami palców
  return (
    <>
      <Kosc a={BARK} b={LOKIEC} w={6} kolor={kolor} />
      <Kosc a={[LOKIEC[0] + 1, LOKIEC[1] - 4]} b={[NADG[0] - 2, NADG[1] - 2]} w={3} kolor={kolor} />
      <Kosc a={[LOKIEC[0] + 3, LOKIEC[1] + 2]} b={[NADG[0] + 1, NADG[1] + 4]} w={4} kolor={kolor} />
      <Kosc a={NADG} b={DLON} w={4.4} kolor={kolor} />
      <Kosc a={DLON} b={[456, 127]} w={2.6} kolor={kolor} />
      <Kosc a={[NADG[0] + 4, NADG[1] - 3]} b={[416, 100]} w={2.4} kolor={kolor} />
    </>
  );
}

const MOSTEK = "M277,113 Q300,106 323,113 Q329,134 318,166 Q309,190 300,198 Q291,190 282,166 Q271,134 277,113 Z";
const MIESIEN = "M302,113 Q322,104 342,105 Q356,110 354,124 Q342,150 322,180 Q312,193 302,196 Z";

function Szkielet({ mocny, akcentSkrzydla, klikSkrzydlo }: { mocny: boolean; akcentSkrzydla: boolean; klikSkrzydlo: boolean }) {
  const k = mocny ? Z.kosc : "#bdb39b";
  const op = mocny ? 1 : 0.6;
  return (
    <g>
      <g pointerEvents="none" opacity={op}>
        {/* czaszka, szyja, kręgosłup, żebra, miednica */}
        <circle cx={300} cy={60} r={11.5} fill="none" stroke={k} strokeWidth={2.4} />
        <path d="M300,72 L300,104" fill="none" stroke={k} strokeWidth={4.4} strokeDasharray="4.5 2.2" />
        <path d="M300,104 L300,214" fill="none" stroke={k} strokeWidth={5} strokeDasharray="6 2.2" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <path d={`M302,${120 + i * 13} Q${326 + i},${118 + i * 13} ${324 - i * 2},${136 + i * 12}`} fill="none" stroke={k} strokeWidth={1.8} />
            <path d={`M298,${120 + i * 13} Q${274 - i},${118 + i * 13} ${276 + i * 2},${136 + i * 12}`} fill="none" stroke={k} strokeWidth={1.8} />
          </g>
        ))}
        <path d="M288,186 Q300,178 312,186 L308,212 Q300,218 292,212 Z" fill="none" stroke={k} strokeWidth={2} />
        {/* obojczyki zrośnięte w widełki, kości krucze */}
        <path d={`M${BARK[0]},${BARK[1]} Q312,112 300,124 Q288,112 ${600 - BARK[0]},${BARK[1]}`} fill="none" stroke={k} strokeWidth={2.4} />
        <path d={`M${BARK[0] - 1},${BARK[1] + 1} L320,116 M${601 - BARK[0]},${BARK[1] + 1} L280,116`} fill="none" stroke={k} strokeWidth={4} strokeLinecap="round" />
      </g>
      <Cz id="skrzydlo" on={klikSkrzydlo} anchor={[404, 78]}>
        <g opacity={op}>
          <KosciSkrzydla kolor={akcentSkrzydla ? Z.akcent : k} />
          <g transform={lewo}>
            <KosciSkrzydla kolor={akcentSkrzydla ? Z.akcent : k} />
          </g>
        </g>
      </Cz>
    </g>
  );
}

const WORKI_PRZ: [number, number, number, number][] = [
  [316, 99, 8, 9],
  [323, 122, 9, 11],
];
const WORKI_TYL: [number, number, number, number][] = [
  [325, 150, 11, 14],
  [315, 184, 12, 21],
];

function UkladOddechowy({ sw, napelnienie }: { sw: (id: string) => boolean; napelnienie: number }) {
  const s = 0.8 + 0.2 * napelnienie;
  const worki = (lista: [number, number, number, number][], id: string) =>
    [1, -1].flatMap((strona) =>
      lista.map(([x, y, rx, ry], i) => (
        <ellipse key={`${strona}${i}`} cx={strona === 1 ? x : 600 - x} cy={y} rx={rx * s} ry={ry * s} fill={Z.powietrze} fillOpacity={0.5} stroke={sw(id) ? Z.akcent : Z.powietrze} strokeWidth={sw(id) ? 2.6 : 1.6} />
      )),
    );
  return (
    <g>
      <SvgPart id="worki-tylne" anchor={[352, 190]}>
        {worki(WORKI_TYL, "worki-tylne")}
      </SvgPart>
      <SvgPart id="worki-przednie" anchor={[352, 104]}>
        {worki(WORKI_PRZ, "worki-przednie")}
      </SvgPart>
      <SvgPart id="tchawica" anchor={[272, 84]}>
        <path d="M300,46 L300,112 M300,112 L290,122 M300,112 L310,122" fill="none" stroke={sw("tchawica") ? Z.akcent : Z.powietrze} strokeWidth={sw("tchawica") ? 5 : 4} strokeLinecap="round" />
        <path d="M300,50 L300,110" fill="none" stroke={Z.tlo} strokeWidth={1.2} strokeDasharray="1.5 3" />
      </SvgPart>
      <SvgPart id="pluca" anchor={[248, 138]}>
        {[-1, 1].map((strona) => (
          <rect key={strona} x={300 + strona * 12 - 8} y={118} width={16} height={38} rx={7} fill={P.pluco} fillOpacity={0.85} stroke={sw("pluca") ? Z.akcent : "#f2f1f8"} strokeWidth={sw("pluca") ? 2.6 : 1.4} />
        ))}
      </SvgPart>
    </g>
  );
}

/* ───────── ramki z powiększeniem (pole 576 × 226) ───────── */

const RX = 12;
const RY = 324;
const RW = 576;
const RH = 226;

function PioroDuze({ x, y, h, wl, wr, skos, kolor, akcent }: { x: number; y: number; h: number; wl: number; wr: number; skos: number; kolor: string; akcent: boolean }) {
  const s = (f: number) => x + skos * (1 - f); // stosina: lekko pochylona
  const ch = gladka(
    [
      [s(0.8), y + h * 0.8],
      [s(0.62) - wl * 0.85, y + h * 0.62],
      [s(0.34) - wl, y + h * 0.34],
      [s(0.1) - wl * 0.7, y + h * 0.1],
      [s(0), y, 1],
      [s(0.1) + wr * 0.72, y + h * 0.1],
      [s(0.36) + wr, y + h * 0.36],
      [s(0.64) + wr * 0.85, y + h * 0.64],
    ],
    true,
  );
  let promienie = "";
  for (let i = 1; i < 10; i++) {
    const f = 0.08 + i * 0.07;
    promienie += `M${fx(s(f))},${fx(y + h * f)} l${fx(-wl * 0.85)},${fx(-h * 0.06)} M${fx(s(f))},${fx(y + h * f)} l${fx(wr * 0.85)},${fx(-h * 0.06)} `;
  }
  return (
    <g>
      <path d={ch} fill={kolor} stroke={akcent ? Z.akcent : "#3b3f52"} strokeWidth={akcent ? 3 : 1.6} strokeLinejoin="round" />
      <path d={promienie} fill="none" stroke="#3b3f52" strokeWidth={1.1} opacity={0.7} />
      <line x1={x + skos} y1={y + 2} x2={x} y2={y + h} stroke={Z.kosc} strokeWidth={3} strokeLinecap="round" />
    </g>
  );
}

function PioroPuchowe({ x, y, akcent }: { x: number; y: number; akcent: boolean }) {
  // krótka dutka, a z jej końca pęk długich, miękkich promieni z luźnymi promykami – nie sczepiają się w chorągiewkę
  const bx = x;
  const by = y + 92;
  let d = "";
  let promyki = "";
  const n = 21;
  for (let i = 0; i < n; i++) {
    // promienie rozchodzą się na wszystkie strony, także w dół – pióro jest puszystym pękiem
    const a = ((-205 + (230 * i) / (n - 1)) * Math.PI) / 180;
    const l = 56 + ((i * 37) % 13) - Math.abs(i - (n - 1) / 2) * 0.6;
    const ex = bx + Math.cos(a) * l;
    const ey = by + Math.sin(a) * l * 0.95;
    // promień lekko się ugina (miękki), końce opadają
    const wob = (i % 2 ? 1 : -1) * 7;
    const c1x = bx + Math.cos(a) * l * 0.4 - Math.sin(a) * wob;
    const c1y = by + Math.sin(a) * l * 0.4 + Math.cos(a) * wob;
    const c2x = bx + Math.cos(a) * l * 0.8 + Math.sin(a) * wob;
    const c2y = by + Math.sin(a) * l * 0.8 - Math.cos(a) * wob + 6;
    d += `M${fx(bx)},${fx(by)} C${fx(c1x)},${fx(c1y)} ${fx(c2x)},${fx(c2y)} ${fx(ex)},${fx(ey + 4)} `;
    // promyki: krótkie, luźne kreski po obu stronach promienia
    for (let k = 1; k <= 4; k++) {
      const t = 0.3 + k * 0.15;
      const px = bx + Math.cos(a) * l * t;
      const py = by + Math.sin(a) * l * t * 0.95 + t * 4;
      const s2 = k % 2 ? 1 : -1;
      const ang = a + s2 * 0.75;
      promyki += `M${fx(px)},${fx(py)} q${fx(Math.cos(ang) * 6)},${fx(Math.sin(ang) * 6 - 2)} ${fx(Math.cos(ang) * 11)},${fx(Math.sin(ang) * 11 + 2)} `;
    }
  }
  const kolor = akcent ? Z.akcent : "#d5d8e4";
  return (
    <g>
      <path d={promyki} fill="none" stroke={kolor} strokeWidth={1.1} strokeLinecap="round" opacity={0.75} />
      <path d={d} fill="none" stroke={kolor} strokeWidth={akcent ? 2 : 1.7} strokeLinecap="round" />
      <line x1={bx} y1={by - 4} x2={bx} y2={by + 30} stroke={Z.kosc} strokeWidth={3.4} strokeLinecap="round" />
    </g>
  );
}

function RamkaPior({ sw }: { sw: (id: string) => boolean }) {
  return (
    <g transform={`translate(${RX} ${RY})`}>
      <SvgPart id="lotki">
        <rect x={10} y={8} width={180} height={210} fill="transparent" />
        <PioroDuze x={92} y={14} h={160} wl={9} wr={27} skos={16} kolor={P.lotka} akcent={sw("lotki")} />
        <Napis x={100} y={210} anchor="middle" size={26} weight={sw("lotki") ? 700 : 400}>
          lotka
        </Napis>
      </SvgPart>
      <SvgPart id="sterowki">
        <rect x={198} y={8} width={180} height={210} fill="transparent" />
        <PioroDuze x={288} y={14} h={160} wl={21} wr={21} skos={0} kolor={P.ster} akcent={sw("sterowki")} />
        <Napis x={288} y={210} anchor="middle" size={26} weight={sw("sterowki") ? 700 : 400}>
          sterówka
        </Napis>
      </SvgPart>
      <SvgPart id="puch">
        <rect x={386} y={8} width={180} height={210} fill="transparent" />
        <PioroPuchowe x={476} y={50} akcent={sw("puch")} />
        <Napis x={476} y={210} anchor="middle" size={25} weight={sw("puch") ? 700 : 400}>
          pióro puchowe
        </Napis>
      </SvgPart>
    </g>
  );
}

/** Przekrój przez klatkę piersiową: `d` = 0 skrzydła w górze, 1 – ściągnięte w dół przez mięśnie piersiowe. */
function RamkaMiesni({ d, sw }: { d: number; sw: (id: string) => boolean }) {
  const cx = RW / 2;
  const kat = ((-32 + 60 * d) * Math.PI) / 180;
  const strona = (s: 1 | -1) => {
    const jx = cx + s * 58;
    const jy = 78;
    const ux = Math.cos(kat) * s;
    const uy = Math.sin(kat);
    const tx = jx + ux * 132;
    const ty = jy + uy * 132;
    // przyczep mięśnia na spodzie kości ramiennej
    const p1: Pt = [jx + ux * 20, jy + uy * 20 + 4];
    const p2: Pt = [jx + ux * 46, jy + uy * 46 + 5];
    const wyp = 16 + 16 * d; // skurczony mięsień jest krótszy i grubszy
    const miesien = gladka(
      [
        [cx + s * 4, 204, 1],
        [cx + s * (44 + wyp), 176 + 6 * d],
        [p2[0] + s * 6, p2[1] + 22],
        [p2[0], p2[1], 1],
        [p1[0], p1[1], 1],
        [cx + s * 40, 124],
        [cx + s * 4, 136, 1],
      ],
      true,
    );
    return (
      <g key={s}>
        {/* skrzydło widziane od przodu: kość i pióra */}
        <path d={`M${fx(jx)},${fx(jy - 6)} L${fx(tx)},${fx(ty - 1)} L${fx(tx)},${fx(ty + 2)} L${fx(jx + ux * 30)},${fx(jy + uy * 30 + 9)} L${fx(jx)},${fx(jy + 7)} Z`} fill={P.lotka} stroke="#3b3f52" strokeWidth={1.4} strokeLinejoin="round" />
        <line x1={jx} y1={jy} x2={jx + ux * 62} y2={jy + uy * 62} stroke={Z.kosc} strokeWidth={6} strokeLinecap="round" />
        <path d={miesien} fill={Z.miesien} fillOpacity={0.92} stroke={sw("miesnie") || d > 0.5 ? Z.akcent : "#7a4852"} strokeWidth={sw("miesnie") || d > 0.5 ? 2.8 : 1.6} strokeLinejoin="round" />
        <path d={`M${fx(cx + s * 9)},190 Q${fx(cx + s * 40)},${fx(170)} ${fx(p2[0] - s * 4)},${fx(p2[1] + 12)} M${fx(cx + s * 9)},160 Q${fx(cx + s * 34)},${fx(150)} ${fx(p1[0] + s * 8)},${fx(p1[1] + 12)}`} fill="none" stroke="#7a4852" strokeWidth={1.3} opacity={0.8} />
        {d > 0.5 && <Strzalka x1={tx - s * 26} y1={ty - 44} x2={tx - s * 26} y2={ty - 12} color={Z.akcent} />}
      </g>
    );
  };
  return (
    <g transform={`translate(${RX} ${RY})`} clipPath="url(#ptak-ramka)">
      {/* kręgosłup i żebra */}
      <g pointerEvents="none">
        <ellipse cx={cx} cy={88} rx={58} ry={50} fill="rgba(255,255,255,0.05)" stroke={Z.kosc} strokeWidth={2.4} strokeDasharray="7 4" />
        <circle cx={cx} cy={40} r={10} fill={Z.kosc} stroke={Z.koscCien} strokeWidth={1.6} />
      </g>
      <SvgPart id="miesnie">
        {strona(1)}
        {strona(-1)}
      </SvgPart>
      <SvgPart id="grzebien">
        {/* mostek z wysokim grzebieniem – jak kil statku */}
        <path d={`M${cx - 48},118 Q${cx},146 ${cx + 48},118`} fill="none" stroke={sw("grzebien") ? Z.akcent : Z.kosc} strokeWidth={8} strokeLinecap="round" />
        <path d={`M${cx - 5},132 L${cx + 5},132 L${cx + 2.5},208 L${cx - 2.5},208 Z`} fill={sw("grzebien") ? Z.akcent : Z.kosc} stroke={sw("grzebien") ? Z.akcent : Z.koscCien} strokeWidth={1.4} strokeLinejoin="round" />
      </SvgPart>
      <g pointerEvents="none">
        <line x1={222} y1={208} x2={cx - 8} y2={204} stroke={B.dim} strokeWidth={1.6} />
      </g>
      <Napis x={12} y={216} size={24} color={sw("grzebien") ? Z.akcent : B.text}>
        grzebień mostka
      </Napis>
      <Napis x={RW - 10} y={208} anchor="end" size={24} color={sw("miesnie") ? Z.akcent : B.text}>
        mięsień piersiowy
      </Napis>
    </g>
  );
}

function RamkaKosci({ sw }: { sw: (id: string) => boolean }) {
  const y = 92;
  const sciana = sw("kosci") ? Z.akcent : Z.kosc;
  // trzon kości: rura rozszerzona na końcach
  const gora: Pt[] = [
    [34, y - 44],
    [70, y - 40],
    [120, y - 31],
    [230, y - 29],
    [340, y - 31],
    [390, y - 40],
    [426, y - 44],
  ];
  const dol = gora.map(([px, py]) => [px, 2 * y - py] as Pt).reverse();
  const zewn = `${gladka(gora)} Q446,${y} ${dol[0]![0]},${dol[0]![1]} ${gladka(dol).replace(/^M[^C]*/, "")} Q14,${y} ${gora[0]![0]},${gora[0]![1]} Z`;
  let belki = "";
  for (let i = 0; i < 12; i++) {
    const x0 = 52 + i * 30;
    const h = i === 0 || i === 11 ? 30 : i === 1 || i === 10 ? 25 : 21;
    belki += `M${x0},${y - h} L${x0 + 30},${y + h} M${x0 + 30},${y - h} L${x0},${y + h} `;
  }
  return (
    <g transform={`translate(${RX} ${RY})`}>
      <SvgPart id="kosci">
        <path d={zewn} fill={Z.powietrze} fillOpacity={0.16} stroke={sciana} strokeWidth={9} strokeLinejoin="round" />
        <path d={belki} fill="none" stroke={sciana} strokeWidth={2.6} strokeLinecap="round" opacity={0.95} />
        {/* przekrój poprzeczny */}
        <circle cx={510} cy={y} r={38} fill={Z.powietrze} fillOpacity={0.16} stroke={sciana} strokeWidth={9} />
        <path d={`M478,${y - 12} L540,${y + 14} M484,${y + 18} L536,${y - 20} M510,${y - 34} L506,${y + 34}`} fill="none" stroke={sciana} strokeWidth={2.6} strokeLinecap="round" />
      </SvgPart>
      <Napis x={230} y={176} anchor="middle" size={22} color={B.muted}>
        przekrój wzdłuż
      </Napis>
      <Napis x={510} y={176} anchor="middle" size={22} color={B.muted}>
        w poprzek
      </Napis>
      <Napis x={RW / 2} y={212} anchor="middle" size={23}>
        w środku powietrze i beleczki
      </Napis>
    </g>
  );
}

function RamkaZoladka({ sw }: { sw: (id: string) => boolean }) {
  const cx = RW / 2;
  const cy = 92;
  const kamyki: [number, number, number][] = [
    [-70, 6, 13],
    [-34, -18, 11],
    [-4, 14, 14],
    [38, -10, 12],
    [72, 12, 11],
    [-44, 22, 9],
    [20, 24, 9],
  ];
  const ziarna: [number, number, number][] = [
    [-88, -14, 20],
    [-56, -6, -30],
    [-16, -24, 10],
    [12, -8, 60],
    [52, 18, -15],
    [84, -12, 35],
    [-20, 30, 80],
    [60, -26, -50],
  ];
  return (
    <g transform={`translate(${RX} ${RY})`}>
      <SvgPart id="zoladek">
        {/* gruba, umięśniona ściana */}
        <path d={`M${cx - 196},${cy - 46} Q${cx - 150},${cy - 52} ${cx - 120},${cy - 40}`} fill="none" stroke={Z.miesien} strokeWidth={20} strokeLinecap="round" opacity={0.7} />
        <path d={`M${cx + 122},${cy + 40} Q${cx + 160},${cy + 56} ${cx + 204},${cy + 50}`} fill="none" stroke={Z.miesien} strokeWidth={18} strokeLinecap="round" opacity={0.7} />
        <ellipse cx={cx} cy={cy} rx={150} ry={78} fill={Z.miesien} stroke={sw("zoladek") ? Z.akcent : "#7a4852"} strokeWidth={sw("zoladek") ? 3 : 1.8} />
        {[0.9, 0.8].map((k) => (
          <ellipse key={k} cx={cx} cy={cy} rx={150 * k} ry={78 * k - 4} fill="none" stroke="#7a4852" strokeWidth={1.3} opacity={0.7} />
        ))}
        <ellipse cx={cx} cy={cy} rx={108} ry={46} fill="#221c26" stroke="#7a4852" strokeWidth={1.6} />
        {/* ziarna i połknięte kamyki */}
        {ziarna.map(([x, y2, a], i) => (
          <ellipse key={`z${i}`} cx={cx + x} cy={cy + y2} rx={8} ry={4.6} transform={`rotate(${a} ${cx + x} ${cy + y2})`} fill={Z.pokarm} stroke="#8a6f2a" strokeWidth={1} />
        ))}
        {kamyki.map(([x, y2, r], i) => (
          <path
            key={`k${i}`}
            d={gladka(
              [
                [cx + x - r, cy + y2],
                [cx + x - r * 0.4, cy + y2 - r * 0.8],
                [cx + x + r * 0.7, cy + y2 - r * 0.6],
                [cx + x + r, cy + y2 + r * 0.2],
                [cx + x + r * 0.2, cy + y2 + r * 0.8],
              ],
              true,
            )}
            fill="#9a98a8"
            stroke="#d5d8e4"
            strokeWidth={1.2}
          />
        ))}
      </SvgPart>
      <Napis x={RW / 2} y={212} anchor="middle" size={23}>
        kamyki rozcierają ziarna
      </Napis>
    </g>
  );
}

/** Schemat przepływu powietrza. `w` = 1 – wdech (worki się napełniają), 0 – wydech. */
function RamkaOddychania({ wdech, w, sw }: { wdech: boolean; w: number; sw: (id: string) => boolean }) {
  const s = 0.82 + 0.18 * w;
  const SW = Z.akcent; // świeże powietrze
  const ZU = "#8d8a9c"; // powietrze zużyte
  const rura = { fill: "none", stroke: Z.powietrze, strokeOpacity: 0.45, strokeWidth: 15, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <g transform={`translate(${RX} ${RY})`}>
      {/* drogi oddechowe */}
      <g pointerEvents="none">
        <path d="M150,60 Q160,120 200,130 L420,138" {...rura} />
        <path d="M438,112 Q420,66 372,62" {...rura} />
        <path d="M196,92 Q170,112 150,128" {...rura} />
      </g>
      <SvgPart id="tchawica">
        <path d="M10,60 L196,60" {...rura} stroke={sw("tchawica") ? Z.akcent : Z.powietrze} />
        <Napis x={14} y={36} size={22} color={B.muted}>
          tchawica
        </Napis>
      </SvgPart>
      <SvgPart id="worki-przednie">
        <ellipse cx={104} cy={156} rx={64 * s} ry={36 * s} fill={Z.powietrze} fillOpacity={0.3} stroke={sw("worki-przednie") ? Z.akcent : Z.powietrze} strokeWidth={sw("worki-przednie") ? 3.4 : 2.2} />
        <Napis x={104} y={150} anchor="middle" size={22}>
          przednie
        </Napis>
        <Napis x={104} y={174} anchor="middle" size={22}>
          worki
        </Napis>
      </SvgPart>
      <SvgPart id="worki-tylne">
        <ellipse cx={486} cy={146} rx={80 * s} ry={62 * s} fill={Z.powietrze} fillOpacity={0.3} stroke={sw("worki-tylne") ? Z.akcent : Z.powietrze} strokeWidth={sw("worki-tylne") ? 3.4 : 2.2} />
        <Napis x={486} y={154} anchor="middle" size={23}>
          tylne worki
        </Napis>
      </SvgPart>
      <SvgPart id="pluca">
        <rect x={196} y={28} width={178} height={68} rx={18} fill={P.pluco} fillOpacity={0.6} stroke={sw("pluca") ? Z.akcent : "#f2f1f8"} strokeWidth={sw("pluca") ? 3.4 : 1.8} />
        {[42, 54, 70, 82].map((y) => (
          <line key={y} x1={212} y1={y} x2={358} y2={y} stroke="#f2f1f8" strokeOpacity={0.35} strokeWidth={1.6} />
        ))}
        <Napis x={285} y={20} anchor="middle" size={23} weight={700}>
          płuca
        </Napis>
      </SvgPart>
      {/* przepływ: limonka – świeże powietrze, szary – zużyte */}
      {wdech ? (
        <g>
          <Strzalka x1={24} y1={60} x2={128} y2={60} color={SW} w={4.5} />
          <Strzalka x1={214} y1={131} x2={392} y2={137} color={SW} w={4.5} />
          <Strzalka x1={432} y1={104} x2={388} y2={66} color={SW} w={3.4} />
          <Strzalka x1={352} y1={62} x2={222} y2={62} color={SW} w={4.5} />
          <Strzalka x1={194} y1={96} x2={160} y2={122} color={ZU} w={4} />
        </g>
      ) : (
        <g>
          <Strzalka x1={432} y1={104} x2={388} y2={66} color={SW} w={4.5} />
          <Strzalka x1={352} y1={62} x2={222} y2={62} color={SW} w={4.5} />
          <Strzalka x1={158} y1={122} x2={190} y2={98} color={ZU} w={4} />
          <Strzalka x1={132} y1={60} x2={24} y2={60} color={ZU} w={4} />
        </g>
      )}
      <Napis x={286} y={182} anchor="middle" size={22} color={Z.akcent}>
        świeże powietrze
      </Napis>
      <Napis x={286} y={208} anchor="middle" size={22} color={ZU}>
        zużyte powietrze
      </Napis>
    </g>
  );
}

const Z_ELEMENTU: Record<string, { klucz: string; wartosc: string }> = {
  lotki: { klucz: "pioro", wartosc: "lotki" },
  sterowki: { klucz: "pioro", wartosc: "sterowki" },
  puch: { klucz: "pioro", wartosc: "puch" },
  kosci: { klucz: "lupa", wartosc: "kosc" },
  zoladek: { klucz: "lupa", wartosc: "zoladek" },
};

export default function PtakPrzystosowaniaDoLotu() {
  const scene = useScene();
  const pokazIn = useSceneValue<string>("pokaz", "piora");
  const pokaz: Pokaz = (POKAZ as readonly string[]).includes(pokazIn) ? (pokazIn as Pokaz) : "piora";
  const pioroW = useSceneValue<string>("pioro", "wszystkie");
  const mach = useSceneValue<string>("mach", "gora") === "dol" ? 1 : 0;
  const lupa = useSceneValue<string>("lupa", "kosc") === "zoladek" ? "zoladek" : "kosc";
  const wdech = useSceneValue<string>("oddech", "wdech") !== "wydech";
  const ruch = scene.motion > 0;
  const d = usePlynnie(mach, 600, ruch);
  const w = usePlynnie(wdech ? 1 : 0, 800, ruch);

  // wybór elementu z listy przestawia przyciski pod sceną (rodzaj pióra, powiększenie)
  const stan = useRef(scene.state);
  stan.current = scene.state;
  const setValue = useRef(scene.setValue);
  setValue.current = scene.setValue;
  useEffect(() => {
    const cel = scene.active ? Z_ELEMENTU[scene.active] : undefined;
    if (cel && stan.current[cel.klucz] !== cel.wartosc) setValue.current(cel.klucz, cel.wartosc);
  }, [scene.active]);

  const wyb = scene.active ?? scene.focus;
  /** czy element świeci akcentem: wybrany na liście / w kroku albo wskazany przyciskiem pod sceną */
  const sw = (id: string) => wyb === id || (wyb == null && ((pokaz === "piora" && pioroW === id) || (pokaz === "szkielet" && ((lupa === "kosc" && id === "kosci") || (lupa === "zoladek" && id === "zoladek")))));
  const pelna = pokaz === "piora";

  return (
    <SvgStage viewBox={`0 0 ${VB.W} ${VB.H}`} role="img" aria-label="Gołąb w locie widziany od spodu i ramka z powiększeniem wybranego przystosowania do lotu.">
      <defs>
        <clipPath id="ptak-ramka">
          <rect x={0} y={0} width={RW} height={RH} rx={16} />
        </clipPath>
      </defs>
      <Sylwetka pelna={pelna} sw={sw} />
      {!pelna && <Szkielet mocny={pokaz !== "oddychanie"} akcentSkrzydla={sw("skrzydlo")} klikSkrzydlo={pokaz === "miesnie"} />}

      {pokaz === "piora" && (
        <>
          <SvgPart id="puch" anchor={[262, 150]}>
            {/* puch leży pod piórami konturowymi, przy skórze – tu odsłonięty w „okienku” na piersi */}
            <ellipse cx={300} cy={150} rx={23} ry={30} fill="#3b3f52" stroke={sw("puch") ? Z.akcent : "#d5d8e4"} strokeWidth={sw("puch") ? 2.6 : 1.4} strokeDasharray="4 3" />
            {(
              [
                [292, 134],
                [308, 140],
                [294, 154],
                [309, 160],
                [298, 172],
              ] as [number, number][]
            ).map(([px, py], i) => (
              <path
                key={i}
                d={Array.from({ length: 7 }, (_, k) => {
                  const a = ((-160 + k * 23) * Math.PI) / 180;
                  return `M${px},${py + 4} q${fx(Math.cos(a) * 5 + 2)},${fx(Math.sin(a) * 5)} ${fx(Math.cos(a) * 9)},${fx(Math.sin(a) * 9 + 1)}`;
                }).join(" ")}
                fill="none"
                stroke={sw("puch") ? Z.akcent : "#eef0f6"}
                strokeWidth={1.3}
                strokeLinecap="round"
              />
            ))}
          </SvgPart>
          <SvgPart id="kuprowy" anchor={[336, 222]}>
            <path d="M300,203 q-8,3 -6,10 q6,7 12,0 q2,-7 -6,-10 Z" fill={Z.pokarm} fillOpacity={0.85} stroke={sw("kuprowy") ? Z.akcent : "#f2f1f8"} strokeWidth={sw("kuprowy") ? 2.6 : 1.3} strokeDasharray={sw("kuprowy") ? undefined : "3 2"} />
          </SvgPart>
        </>
      )}

      {pokaz === "miesnie" && (
        <>
          <SvgPart id="grzebien" anchor={[262, 176]}>
            <path d={MOSTEK} fill={Z.kosc} fillOpacity={0.35} stroke={Z.kosc} strokeWidth={1.8} />
            <line x1={300} y1={111} x2={300} y2={197} stroke={sw("grzebien") ? Z.akcent : Z.kosc} strokeWidth={sw("grzebien") ? 5 : 3.6} strokeLinecap="round" />
          </SvgPart>
          <SvgPart id="miesnie" anchor={[352, 160]}>
            {[undefined, lewo].map((t, i) => (
              <g key={i} transform={t}>
                <path d={MIESIEN} fill={Z.miesien} fillOpacity={0.82} stroke={sw("miesnie") ? Z.akcent : "#7a4852"} strokeWidth={sw("miesnie") ? 2.8 : 1.5} strokeLinejoin="round" />
                <path d="M306,124 Q328,116 348,116 M306,146 Q326,132 346,126 M306,170 Q322,150 340,138" fill="none" stroke="#7a4852" strokeWidth={1.2} opacity={0.85} />
              </g>
            ))}
          </SvgPart>
        </>
      )}

      {pokaz === "szkielet" && (
        <SvgPart id="zoladek" anchor={[258, 172]}>
          <ellipse cx={292} cy={170} rx={17} ry={13} transform="rotate(-20 292 170)" fill={Z.miesien} stroke={sw("zoladek") ? Z.akcent : "#7a4852"} strokeWidth={sw("zoladek") ? 2.8 : 1.5} />
          {(
            [
              [286, 172, 2.6],
              [292, 166, 2.2],
              [297, 172, 2.4],
              [291, 177, 1.8],
            ] as [number, number, number][]
          ).map(([kx, ky, kr], i) => (
            <circle key={i} cx={kx} cy={ky} r={kr} fill="#9a98a8" stroke="#d5d8e4" strokeWidth={0.8} />
          ))}
        </SvgPart>
      )}
      {pokaz === "szkielet" && (
        <SvgPart id="kosci" anchor={[404, 78]}>
          <KosciSkrzydla kolor={sw("kosci") ? Z.akcent : Z.kosc} />
          <g transform={lewo}>
            <KosciSkrzydla kolor={sw("kosci") ? Z.akcent : Z.kosc} />
          </g>
        </SvgPart>
      )}

      {pokaz === "oddychanie" && <UkladOddechowy sw={sw} napelnienie={w} />}

      <Dziob akcent={sw("dziob")} klik={pokaz === "szkielet"} />

      <Karta x={RX} y={RY} w={RW} h={RH} />
      {pokaz === "piora" && <RamkaPior sw={sw} />}
      {pokaz === "miesnie" && <RamkaMiesni d={d} sw={sw} />}
      {pokaz === "szkielet" && (lupa === "kosc" ? <RamkaKosci sw={sw} /> : <RamkaZoladka sw={sw} />)}
      {pokaz === "oddychanie" && <RamkaOddychania wdech={wdech} w={w} sw={sw} />}
    </SvgStage>
  );
}
