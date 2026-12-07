/**
 * Stechiometria na wadze (2D, SVG) – dwa tryby (`tryb`):
 *
 * 1. "masa" – masa cząsteczkowa (masa wzoru): „linijka mas” – każdy atom wzoru to klocek o długości proporcjonalnej
 *    do jego masy atomowej (H₂O w hydracie jako osobne klocki wody), pod nią wiersze „liczba atomów · masa atomowa”
 *    i suma. Masy atomowe jak w lekcji (H 1, C 12, N 14, O 16, Na 23, P 31, S 32, Cl 35,5, Ca 40, Cu 63,5, Ag 108).
 *    Klik w wiersz podświetla klocki tego pierwiastka. Nawias: indeks za nawiasem mnoży wszystko w środku;
 *    hydrat: kropka = dodawanie mas wody krystalizacyjnej (udział wody w masie liczony z modelu).
 *    `procenty` (dodane przez zespół C1b, domyślnie false – dawne zachowanie): przy każdym wierszu udział masowy
 *    pierwiastka w %, pod linijką kreski na granicach pierwiastków, nad linijką wzór empiryczny i krotność k
 *    (liczone z modelu: NWD indeksów). Związki o tym samym wzorze empirycznym (CH₂O, C₂H₄O₂, C₃H₆O₃, C₆H₁₂O₆)
 *    mają granice kolorów w tych samych miejscach linijki – ten sam skład procentowy, inna masa molowa.
 * 2. "reakcja" – waga szalkowa: na lewej szalce substraty, na prawej produkty (klocki o wysokości proporcjonalnej
 *    do masy współczynnik · masa wzoru). Masy równe – belka w poziomie (prawo zachowania masy). `jednostka` "g"
 *    przelicza ten sam stosunek masowy na gramy dla masy produktu z lekcji (4,0 g CuO albo 2,87 g AgCl) i pokazuje
 *    proporcję. `bladWspolczynnika` – pominięty współczynnik 2 przed NaOH: masy się nie zgadzają, belka się przechyla
 *    (umowny wskaźnik błędu w równaniu).
 *
 * Elementy (id → YAML `parts`):
 *   masa:    "linijka", "sklad", "suma"
 *   reakcja: "szalka-substraty", "szalka-produkty", "belka", "rachunek"
 * Stan (`controls` / `state` / `params`):
 *   tryb               ("masa")  – "masa" | "reakcja",
 *   zwiazek            ("NaOH")  – "NaOH" | "CuO" | "CuSO4" | "Ca3(PO4)2" | "CuSO4·5H2O" | "CaSO4·2H2O" | "AgNO3" | "NaCl" | "AgCl" | "H2O"
 *                                  | "CH2O" | "C2H4O2" | "C3H6O3" | "C6H12O6" | "C2H3O2" | "C4H6O4" (C1b),
 *   suma               (true)    – pokaż wynik (false: wiersze bez wyników – „policz sam”),
 *   procenty           (false)   – [masa] udziały masowe pierwiastków i wzór empiryczny (C1b),
 *   reakcja            ("cuo")   – "cuo" (CuSO₄ + 2NaOH → CuO + Na₂SO₄ + H₂O) | "agcl" (AgNO₃ + NaCl → AgCl + NaNO₃),
 *   jednostka          ("u")     – "u" | "g",
 *   bladWspolczynnika  (false)   – tylko "cuo": NaOH bez współczynnika 2.
 */
import { useState } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { Atom, C, FONT, Wzor, clamp, fmt, kolorPierwiastka, ciemnyTekst } from "./svg-wspolne";
import { FS, Rownanie, Tekst, VB } from "./stracanie-osadow-wspolne";

const MASY: Record<string, number> = { H: 1, C: 12, N: 14, O: 16, Na: 23, P: 31, S: 32, Cl: 35.5, Ca: 40, Cu: 63.5, Ag: 108 };

interface Zwiazek {
  sklad: [string, number][];
  woda?: number;
  /** rozpisanie nawiasu (wiersz pod składem) */
  nawias?: string[];
  /** nazwa części bezwodnej hydratu */
  sol?: string;
}

const ZW: Record<string, Zwiazek> = {
  NaOH: { sklad: [["Na", 1], ["O", 1], ["H", 1]] },
  CuO: { sklad: [["Cu", 1], ["O", 1]] },
  CuSO4: { sklad: [["Cu", 1], ["S", 1], ["O", 4]] },
  "Ca3(PO4)2": { sklad: [["Ca", 3], ["P", 2], ["O", 8]], nawias: ["(PO4)2:", "P", "2", ",", "O", "2", "·", "4", "=", "8"] },
  "CuSO4·5H2O": { sklad: [["Cu", 1], ["S", 1], ["O", 4]], woda: 5, sol: "CuSO4" },
  "CaSO4·2H2O": { sklad: [["Ca", 1], ["S", 1], ["O", 4]], woda: 2, sol: "CaSO4" },
  AgNO3: { sklad: [["Ag", 1], ["N", 1], ["O", 3]] },
  NaCl: { sklad: [["Na", 1], ["Cl", 1]] },
  AgCl: { sklad: [["Ag", 1], ["Cl", 1]] },
  H2O: { sklad: [["H", 2], ["O", 1]] },
  // wzór empiryczny a rzeczywisty (C1b): ten sam stosunek C : H : O
  CH2O: { sklad: [["C", 1], ["H", 2], ["O", 1]] },
  C2H4O2: { sklad: [["C", 2], ["H", 4], ["O", 2]] },
  C3H6O3: { sklad: [["C", 3], ["H", 6], ["O", 3]] },
  C6H12O6: { sklad: [["C", 6], ["H", 12], ["O", 6]] },
  C2H3O2: { sklad: [["C", 2], ["H", 3], ["O", 2]] },
  C4H6O4: { sklad: [["C", 4], ["H", 6], ["O", 4]] },
};

const nwd = (a: number, b: number): number => (b ? nwd(b, a % b) : a);

const u = (v: number) => `${fmt(v, Number.isInteger(v) ? 0 : 1)} u`;

export default function StechiometriaWaga() {
  const tryb = String(useSceneValue("tryb", "masa"));
  return tryb === "reakcja" ? <Reakcja /> : <Masa />;
}

/* ═══════════ tryb 1: masa cząsteczkowa ═══════════ */

function Masa() {
  const id = String(useSceneValue("zwiazek", "NaOH"));
  const z = ZW[id] ?? ZW.NaOH!;
  const suma = useSceneValue<unknown>("suma", true) !== false;
  const procenty = !!useSceneValue<unknown>("procenty", false) && !z.woda;
  const [hl, setHl] = useState<string | null>(null);

  const mSoli = z.sklad.reduce((s, [el, n]) => s + MASY[el]! * n, 0);
  const mWody = (z.woda ?? 0) * 18;
  const M = mSoli + mWody;

  // klocki linijki
  const X0 = 24;
  const SZ = 552;
  const k = SZ / M;
  const klocki: { el: string; m: number }[] = [];
  for (const [el, n] of z.sklad) for (let i = 0; i < n; i++) klocki.push({ el, m: MASY[el]! });
  for (let i = 0; i < (z.woda ?? 0); i++) klocki.push({ el: "H2O", m: 18 });
  let xx = X0;

  const wiersze: { el: string; n: number; m: number }[] = z.sklad.map(([el, n]) => ({ el, n, m: MASY[el]! }));
  if (z.woda) wiersze.push({ el: "H2O", n: z.woda, m: 18 });
  const RY = 268;
  const DY = 50;

  // wzór empiryczny i krotność k (NWD indeksów)
  const k0 = z.sklad.reduce((g, [, n]) => nwd(g, n), 0) || 1;
  const emp = z.sklad.map(([el, n]) => `${el}${n / k0 > 1 ? n / k0 : ""}`).join("");
  const granice: number[] = [];
  {
    let acc = 0;
    z.sklad.forEach(([el, n], i) => {
      acc += MASY[el]! * n;
      if (i < z.sklad.length - 1) granice.push(X0 + acc * k);
    });
  }

  const sumaTok = z.woda
    ? ["M", "=", u(mSoli), "+", `${z.woda}`, "·", "18 u", "=", u(M)]
    : ["M", "=", ...wiersze.flatMap((w, i) => (i ? ["+", u(w.n * w.m)] : [u(w.n * w.m)])), "=", u(M)];

  return (
    <SvgStage viewBox={VB}>
      <Wzor x={300} y={62} s={id} size={40} anchor="middle" weight={700} />
      {procenty && <Rownanie x={300} y={100} t={["wzór", "empiryczny:", emp, ...(suma ? ["·", "k", "=", `${k0}`] : [])]} anchor="middle" size={23} weight={500} color={C.muted} />}

      <SvgPart id="linijka" anchor={[572, 104]}>
        <Tekst x={X0} y={112} size={FS.small} color={C.muted}>
          0 u
        </Tekst>
        <Tekst x={X0 + SZ} y={112} size={FS.small} color={C.muted} anchor="end">
          {suma ? u(M) : "? u"}
        </Tekst>
        {klocki.map((b, i) => {
          const w = b.m * k;
          const x = xx;
          xx += w;
          const woda = b.el === "H2O";
          const fill = woda ? "#4aa8ff" : kolorPierwiastka(b.el);
          const on = hl === b.el;
          return (
            <g key={i}>
              <rect x={x + 0.8} y={124} width={Math.max(1, w - 1.6)} height={56} rx={Math.min(6, w / 3)} fill={fill} opacity={hl && !on ? 0.4 : woda ? 0.75 : 1} stroke={on ? C.accent : "rgba(0,0,0,0.45)"} strokeWidth={on ? 2.5 : 1} />
              {w >= (woda ? 46 : 26) && (
                <text x={x + w / 2} y={159} textAnchor="middle" fontSize={woda ? 18 : 20} fontWeight={700} fill={woda ? C.ink : ciemnyTekst(fill) ? C.ink : C.text} fontFamily={FONT} pointerEvents="none">
                  {woda ? "H₂O" : b.el}
                </text>
              )}
            </g>
          );
        })}
        {procenty &&
          granice.map((gx, i) => <line key={`g${i}`} x1={gx} y1={118} x2={gx} y2={198} stroke={C.text} strokeWidth={2} strokeDasharray="5 4" opacity={0.75} />)}
        {mWody > 0 && suma && (
          <g>
            <line x1={X0 + mSoli * k} y1={192} x2={X0 + SZ} y2={192} stroke="#4aa8ff" strokeWidth={2} />
            <Rownanie x={Math.min(X0 + SZ - 96, X0 + mSoli * k + (mWody * k) / 2)} y={220} t={[`woda:`, `${fmt((mWody / M) * 100, 0)}%`, "masy"]} anchor="middle" size={21} color="#7cc0ff" />
          </g>
        )}
      </SvgPart>

      <SvgPart id="sklad" anchor={[572, RY - 6]}>
        {wiersze.map((w, i) => {
          const y = RY + i * DY;
          const woda = w.el === "H2O";
          const on = hl === w.el;
          const przelacz = () => setHl(on ? null : w.el);
          return (
            <g
              key={w.el}
              role="button"
              tabIndex={0}
              aria-label={`Podświetl ${woda ? "wodę" : w.el}`}
              style={{ cursor: "pointer" }}
              onClick={(e) => {
                e.stopPropagation();
                przelacz();
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  przelacz();
                }
              }}
            >
              <rect x={16} y={y - 24} width={568} height={46} rx={10} fill={on ? "rgba(200,242,87,0.08)" : "rgba(255,255,255,0.03)"} stroke={on ? C.accent : "transparent"} />
              {woda ? (
                <g>
                  <Atom x={46} y={y} el="O" r={15} />
                  <Atom x={30} y={y + 10} el="H" r={9} podpis={false} />
                  <Atom x={62} y={y + 10} el="H" r={9} podpis={false} />
                </g>
              ) : (
                <Atom x={46} y={y} el={w.el} r={17} />
              )}
              <Rownanie x={84} y={y + 9} t={[woda ? "H2O" : w.el]} size={FS.eq} weight={700} />
              <Rownanie
                x={190}
                y={y + 9}
                t={suma ? [`${w.n}`, "·", u(w.m), "=", u(w.n * w.m)] : [`${w.n}`, "·", u(w.m), "=", "?"]}
                size={FS.eq}
                weight={500}
              />
              {procenty && (
                <Tekst x={578} y={y + 9} anchor="end" size={FS.eq} weight={700} color={C.accent}>
                  {suma ? `${fmt(((w.n * w.m) / M) * 100, 1)}%` : "? %"}
                </Tekst>
              )}
            </g>
          );
        })}
        {z.nawias && <Rownanie x={24} y={RY + wiersze.length * DY + 4} t={["indeks", "za", "nawiasem", "–", ...z.nawias]} size={21} weight={500} color={C.muted} />}
        {z.woda && z.sol && <Rownanie x={24} y={RY + wiersze.length * DY + 4} t={["kropka", "=", "dodajemy", "masę", `${z.woda}`, "cząsteczek", "wody"]} size={21} weight={500} color={C.muted} />}
      </SvgPart>

      <SvgPart id="suma" anchor={[572, 556]}>
        <rect x={8} y={524} width={584} height={68} rx={14} fill={C.panel} stroke={C.line} />
        {suma ? (
          <Rownanie x={300} y={568} t={sumaTok} anchor="middle" size={sumaTok.length > 9 ? 23 : 26} weight={700} color={C.accent} />
        ) : (
          <Tekst x={300} y={568} anchor="middle" size={FS.txt} color={C.muted}>
            policz sumę – potem sprawdź
          </Tekst>
        )}
      </SvgPart>
    </SvgStage>
  );
}

/* ═══════════ tryb 2: waga szalkowa – reakcja ═══════════ */

interface Reagent {
  wzor: string;
  k: number;
  M: number;
  kol: string;
}

const REAKCJE: Record<string, { sub: Reagent[]; prod: Reagent[]; eq: string[]; cel: number; celG: number; cyfry: number }> = {
  cuo: {
    sub: [
      { wzor: "CuSO4", k: 1, M: 159.5, kol: "#d98a5a" },
      { wzor: "NaOH", k: 2, M: 40, kol: "#a08bff" },
    ],
    prod: [
      { wzor: "CuO", k: 1, M: 79.5, kol: "#8a5a3c" },
      { wzor: "Na2SO4", k: 1, M: 142, kol: "#c9b25a" },
      { wzor: "H2O", k: 1, M: 18, kol: "#4aa8ff" },
    ],
    eq: ["CuSO4", "+", "2NaOH", "→", "CuO", "+", "Na2SO4", "+", "H2O"],
    cel: 0,
    celG: 4.0,
    cyfry: 2,
  },
  agcl: {
    sub: [
      { wzor: "AgNO3", k: 1, M: 170, kol: "#c9ccd8" },
      { wzor: "NaCl", k: 1, M: 58.5, kol: "#5fd38a" },
    ],
    prod: [
      { wzor: "AgCl", k: 1, M: 143.5, kol: "#ecebe4" },
      { wzor: "NaNO3", k: 1, M: 85, kol: "#5b8cff" },
    ],
    eq: ["AgNO3", "+", "NaCl", "→", "AgCl↓", "+", "NaNO3"],
    cel: 0,
    celG: 2.87,
    cyfry: 3,
  },
};

/** liczba z zadaną liczbą cyfr znaczących, po polsku */
function znaczace(v: number, cyfry: number): string {
  if (v === 0) return "0";
  const rzad = Math.floor(Math.log10(Math.abs(v)));
  const miejsca = Math.max(0, cyfry - 1 - rzad);
  return fmt(v, miejsca);
}

const PIV_X = 300;
const PIV_Y = 150;
const RAMIE = 196;
const SZER = 164;
const H_MAX = 160;

function Reakcja() {
  const rid = String(useSceneValue("reakcja", "cuo"));
  const r = REAKCJE[rid] ?? REAKCJE.cuo!;
  const gramy = String(useSceneValue("jednostka", "u")) === "g";
  const blad = !!useSceneValue("bladWspolczynnika", false) && rid === "cuo";

  const sub = r.sub.map((x, i) => (blad && i === 1 ? { ...x, k: 1 } : x));
  const mS = sub.reduce((s, x) => s + x.k * x.M, 0);
  const mP = r.prod.reduce((s, x) => s + x.k * x.M, 0);
  const czynnik = r.celG / (r.prod[r.cel]!.k * r.prod[r.cel]!.M); // g na u
  const skala = H_MAX / Math.max(mS, mP);
  const katCel = clamp(((mP - mS) / Math.max(mS, mP)) * 60, -9, 9);
  const scene = useScene();
  const [kat] = useTween([katCel], 5, scene.motion > 0) as [number];
  const rad = (kat * Math.PI) / 180;
  const L: [number, number] = [PIV_X - RAMIE * Math.cos(rad), PIV_Y - RAMIE * Math.sin(rad)];
  const R: [number, number] = [PIV_X + RAMIE * Math.cos(rad), PIV_Y + RAMIE * Math.sin(rad)];
  const rowne = Math.abs(mS - mP) < 1e-6;

  const etykieta = (x: Reagent) => (gramy ? `${znaczace(x.k * x.M * czynnik, r.cyfry)} g` : x.k > 1 ? `${x.k} · ${u(x.M)}` : u(x.M));
  const wzorK = (x: Reagent) => (x.k > 1 ? `${x.k}${x.wzor}` : x.wzor);

  const szalka = (id: string, end: [number, number], items: Reagent[]) => {
    const top = end[1] + 22;
    const pan = end[1] + 214;
    const x0 = end[0] - SZER / 2;
    const ord = [...items].sort((a, b) => b.k * b.M - a.k * a.M);
    let y = pan;
    return (
      <SvgPart id={id} anchor={[end[0], pan + 26]}>
        <line x1={end[0]} y1={end[1]} x2={end[0]} y2={top} stroke={C.dim} strokeWidth={2.5} />
        <line x1={x0} y1={top} x2={x0 + SZER} y2={top} stroke={C.dim} strokeWidth={2.5} />
        <line x1={x0} y1={top} x2={x0} y2={pan} stroke={C.dim} strokeWidth={1.6} />
        <line x1={x0 + SZER} y1={top} x2={x0 + SZER} y2={pan} stroke={C.dim} strokeWidth={1.6} />
        {ord.map((x, i) => {
          const h = x.k * x.M * skala;
          y -= h;
          const yy = y;
          const male = h < 50;
          const ciemny = ciemnyTekst(x.kol);
          return (
            <g key={i}>
              <rect x={x0 + 10} y={yy} width={SZER - 20} height={h} rx={Math.min(6, h / 3)} fill={x.kol} opacity={0.88} stroke="rgba(0,0,0,0.4)" />
              {!male && (
                <>
                  <Rownanie x={end[0]} y={yy + h / 2 - 2} t={[wzorK(x)]} anchor="middle" size={21} color={ciemny ? C.ink : C.text} />
                  <Tekst x={end[0]} y={yy + h / 2 + 22} anchor="middle" size={20} weight={600} color={ciemny ? C.ink : C.text}>
                    {etykieta(x)}
                  </Tekst>
                </>
              )}
              {male && <Rownanie x={end[0]} y={yy - 8} t={[wzorK(x), etykieta(x)]} anchor="middle" size={20} color={C.text} />}
            </g>
          );
        })}
        <rect x={x0 - 8} y={pan} width={SZER + 16} height={9} rx={4} fill="#5b5e74" />
      </SvgPart>
    );
  };

  const rachunek = (() => {
    if (!gramy) {
      const lewa = sub.map((x) => u(x.k * x.M));
      const prawa = r.prod.map((x) => u(x.k * x.M));
      return (
        <>
          <Rownanie x={24} y={466} t={["substraty:", ...lewa.flatMap((v, i) => (i ? ["+", v] : [v])), "=", u(mS)]} size={21} weight={500} />
          <Rownanie x={24} y={500} t={["produkty:", ...prawa.flatMap((v, i) => (i ? ["+", v] : [v])), "=", u(mP)]} size={21} weight={500} />
          <Tekst x={24} y={542} size={FS.txt} weight={700} color={rowne ? C.accent : C.plus}>
            {rowne ? "masy równe – prawo zachowania masy" : `${u(mS)} ≠ ${u(mP)} – brakuje współczynnika!`}
          </Tekst>
          {!rowne && (
            <Tekst x={24} y={576} size={21} color={C.plus}>
              bez „2” przed NaOH zabraknie połowy wodorotlenku
            </Tekst>
          )}
        </>
      );
    }
    const cel = r.prod[r.cel]!;
    const celTxt = znaczace(r.celG, r.cyfry);
    const linie = sub.map((x) => [
      `m(${x.wzor})`,
      "=",
      `${u(x.k * x.M).replace(" u", "")} g`,
      "·",
      `${celTxt} g`,
      "/",
      `${u(cel.M).replace(" u", "")} g`,
      "≈",
      `${znaczace(x.k * x.M * czynnik, r.cyfry)} g`,
    ]);
    const sS = sub.reduce((s, x) => s + x.k * x.M * czynnik, 0);
    const sP = r.prod.reduce((s, x) => s + x.k * x.M * czynnik, 0);
    return (
      <>
        {linie.map((t, i) => (
          <Rownanie key={i} x={24} y={466 + i * 34} t={t} size={21} weight={500} />
        ))}
        <Tekst x={24} y={548} size={FS.small} color={C.muted}>
          {`ten sam stosunek mas co w unitach (dla ${celTxt} g ${cel.wzor.replace(/\d/g, (d) => "₀₁₂₃₄₅₆₇₈₉"[Number(d)]!)})`}
        </Tekst>
        <Tekst x={24} y={580} size={FS.txt} weight={700} color={rowne ? C.accent : C.plus}>
          {`substraty ${znaczace(sS, r.cyfry)} g ${rowne ? "=" : "≠"} produkty ${znaczace(sP, r.cyfry)} g`}
        </Tekst>
      </>
    );
  })();

  return (
    <SvgStage viewBox={VB}>
      <Rownanie x={300} y={40} t={blad ? r.eq.map((t) => (t === "2NaOH" ? "NaOH" : t)) : r.eq} anchor="middle" size={FS.eq} weight={700} kolory={blad ? { 2: C.plus } : {}} />
      <SvgPart id="belka" anchor={[PIV_X + 30, PIV_Y + 60]}>
        <rect x={PIV_X - 8} y={PIV_Y} width={16} height={240} fill="#4a4d5e" />
        <rect x={PIV_X - 70} y={PIV_Y + 236} width={140} height={14} rx={5} fill="#4a4d5e" />
        <line x1={L[0]} y1={L[1]} x2={R[0]} y2={R[1]} stroke={C.muted} strokeWidth={7} strokeLinecap="round" />
        <path d={`M${PIV_X},${PIV_Y - 4} l-13,24 l26,0 Z`} fill={C.muted} />
        {/* wskazówka */}
        <line x1={PIV_X} y1={PIV_Y} x2={PIV_X + 70 * Math.sin(rad)} y2={PIV_Y - 70 * Math.cos(rad)} stroke={rowne ? C.accent : C.plus} strokeWidth={3} strokeLinecap="round" />
        <Tekst x={PIV_X} y={PIV_Y - 80} anchor="middle" size={20} color={C.muted}>
          {gramy ? "g" : "u"}
        </Tekst>
      </SvgPart>
      {szalka("szalka-substraty", L, sub)}
      {szalka("szalka-produkty", R, r.prod)}
      <SvgPart id="rachunek" anchor={[572, 440]}>
        <rect x={8} y={434} width={584} height={160} rx={14} fill={C.panel} stroke={C.line} />
        {rachunek}
      </SvgPart>
    </SvgStage>
  );
}
