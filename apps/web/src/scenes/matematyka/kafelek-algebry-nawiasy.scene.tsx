/**
 * Kafelki algebry (SVG) – lekcje kl. VII o wyrażeniach algebraicznych.
 *
 * Kafelki: duży kwadrat = x², pasek = x, mały kwadracik = 1. Kolor niesie znak: niebieski pełny – dodatni,
 * różowy z przerywaną ramką – ujemny. Te same kafelki (ten sam kształt) = wyrazy podobne. Przykład (`przyklad`)
 * wybiera też tryb sceny:
 *  - suma     – redukcja wyrazów podobnych i opuszczanie nawiasów: 0 zapis (nawiasy), 1 opuszczamy nawiasy (minus
 *               przed nawiasem odwraca kolor KAŻDEGO kafelka w środku), 2 rodziny (te same kafelki razem; dodatnie
 *               u góry, ujemne pod nimi), 3 pary przeciwne dają zero, 4 wynik,
 *  - wartosc  – wartość wyrażenia: każdy kafelek x zamienia się w |x| jedynek (ujemne x – kolor odwrócony),
 *               x² w kwadrat x · x jedynek (zawsze dodatni); pary +1 i −1 znikają; liczba x z suwaka `x`,
 *  - iloczyn  – jednomian razy suma i dwumian razy dwumian jako prostokąt: boki = czynniki (paski na krawędziach),
 *               pole = kafelki „każdy z każdym”; znak kafelka = znak iloczynu; 0 boki, 1 pola, 2 suma pól, 3 redukcja,
 *  - wylacz   – to samo wstecz: kafelki sumy układamy w prostokąt i odczytujemy boki (wspólny czynnik i nawias),
 *  - wzor     – przekształcanie wzoru (fizyka, geometria, chemia) na wadze szalkowej: ten sam ruch po obu stronach,
 *               ruch tylko po lewej przechyla wagę; test liczbowy (`test`) podstawia liczby i liczy obie strony.
 * Długość paska x jest umowna (nie jest wielokrotnością jedynki) – liczy się kształt i kolor.
 * Liczby, wyniki i podpisy liczy scena z danych przykładu (nic nie jest wpisane „na oko”).
 *
 * Elementy (id → YAML `parts`): "zapis", "kafelki", "nawias", "pary-zero", "boki", "pola", "lewa", "prawa",
 *   "belka", "test", "ruchy".
 * Stan (`params` / `controls` / `state`): przyklad (klucz z PRZYKLADY niżej), etap (od 0; przyciski w scenie
 *   zmieniają go lokalnie i wracają do ustawienia kroku przy zmianie kroku/przykładu), x (tryb „wartosc”, −3…3),
 *   test (bool, tryb „wzor”), blad (bool, tryb „wzor” – następny ruch tylko po lewej), pulapka (bool, „gestosc” –
 *   pierwszy ruch „: m”, który zostawia V w mianowniku).
 */
import { useEffect, useState, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import {
  Bogaty,
  Kafelek,
  MINUS,
  NAZWA_RODZAJU,
  Przyciski,
  STYL,
  Wzor,
  czynnik,
  parsuj,
  razyRodzaj,
  siatka,
  suma,
  szerokoscNapisu,
  ulozWiersze,
  wartosc,
  wymiaryWzoru,
  wyraz,
  zastosuj,
  type Blok,
  type Przycisk,
  type Rodzaj,
  type Wn,
  type Wyraz,
} from "./kafelek-algebry-nawiasy-wspolne";

const H = 440;
const TOP = 98; // początek obszaru kafelków (pod zapisem i opisem)
const BOT = H - 60; // koniec obszaru (nad przyciskami)
const BTN_Y = H - 50;

/* ═════════════════════════ przykłady ═════════════════════════ */

interface Grupa {
  /** znak przed nawiasem (bez nawiasu zawsze +1) */
  s: 1 | -1;
  nawias?: boolean;
  /** pokaż „+” przed pierwszym nawiasem */
  plus?: boolean;
  t: Wyraz[];
}
interface Ruch {
  op: "*" | "/" | "-" | "+" | "swap";
  arg?: string;
  L: string;
  R: string;
}
type Przyklad =
  | { tryb: "suma"; L?: string; g: Grupa[] }
  | { tryb: "wartosc"; L?: string; t: Wyraz[] }
  | { tryb: "iloczyn"; L?: string; lewy: Wyraz[]; gorny: Wyraz[]; kwadrat?: boolean; minusJeden?: boolean }
  | { tryb: "wylacz"; L?: string; lewy: Wyraz[]; gorny: Wyraz[]; opisNwd: string; opisNawias: string }
  | { tryb: "wzor"; wzor: string; szukana: string; ruchy: Ruch[]; test: Record<string, number>; pulapka?: Ruch & { uwaga: string } };

const w = (c: number, k: Rodzaj): Wyraz => ({ c, k });

const PRZYKLADY: Record<string, Przyklad> = {
  /* suma – jednomiany i redukcja */
  sad: { tryb: "suma", g: [{ s: 1, t: [w(2, "x"), w(3, "x2"), w(4, "x"), w(-1, "x2")] }] },
  rodziny: { tryb: "suma", g: [{ s: 1, t: [w(5, "x2"), w(-2, "x"), w(3, "1"), w(-4, "x2"), w(7, "x"), w(-8, "1")] }] },
  /* suma – nawiasy */
  "plus-nawias": { tryb: "suma", g: [{ s: 1, nawias: true, plus: true, t: [w(3, "x"), w(-5, "1")] }] },
  "minus-nawias": { tryb: "suma", g: [{ s: -1, nawias: true, t: [w(3, "x"), w(-5, "1")] }] },
  "dwa-nawiasy": {
    tryb: "suma",
    g: [
      { s: -1, nawias: true, t: [w(1, "x2"), w(-4, "x"), w(3, "1")] },
      { s: -1, nawias: true, t: [w(-2, "x2"), w(1, "x"), w(-5, "1")] },
    ],
  },
  trojkat: {
    tryb: "suma",
    g: [
      { s: 1, nawias: true, t: [w(7, "x"), w(5, "1")] },
      { s: -1, nawias: true, t: [w(2, "x"), w(1, "1")] },
      { s: -1, nawias: true, t: [w(3, "x"), w(-2, "1")] },
    ],
  },
  ochronny: { tryb: "suma", g: [{ s: 1, t: [w(10, "1")] }, { s: -1, nawias: true, t: [w(1, "x2"), w(1, "x"), w(-6, "1")] }] },
  /* wartość wyrażenia */
  "wartosc-liniowe": { tryb: "wartosc", t: [w(2, "x"), w(5, "1")] },
  "wartosc-kwadrat": { tryb: "wartosc", t: [w(1, "x2"), w(-3, "x"), w(5, "1")] },
  /* iloczyn – jednomian razy suma */
  pakiety: { tryb: "iloczyn", lewy: [w(3, "1")], gorny: [w(2, "x"), w(5, "1")] },
  "w-przod": { tryb: "iloczyn", lewy: [w(2, "x")], gorny: [w(3, "x"), w(-5, "1")] },
  "jednomian-razy-suma": { tryb: "iloczyn", lewy: [w(3, "x")], gorny: [w(2, "x"), w(-5, "1")] },
  "minus-jeden": { tryb: "iloczyn", lewy: [w(-1, "1")], gorny: [w(2, "x"), w(-3, "1")], minusJeden: true },
  /* iloczyn – dwa dwumiany */
  "dwumiany-plusy": { tryb: "iloczyn", lewy: [w(1, "x"), w(3, "1")], gorny: [w(1, "x"), w(5, "1")] },
  "dwumiany-jeden-minus": { tryb: "iloczyn", lewy: [w(2, "x"), w(-3, "1")], gorny: [w(1, "x"), w(4, "1")] },
  "dwumiany-dwa-minusy": { tryb: "iloczyn", lewy: [w(1, "x"), w(-5, "1")], gorny: [w(1, "x"), w(-2, "1")] },
  "dwumiany-przeciwne": { tryb: "iloczyn", lewy: [w(1, "x"), w(-4, "1")], gorny: [w(1, "x"), w(4, "1")] },
  "kwadrat-dwumianu": { tryb: "iloczyn", lewy: [w(1, "x"), w(3, "1")], gorny: [w(1, "x"), w(3, "1")], kwadrat: true },
  "ochronny-iloczyn": { tryb: "iloczyn", lewy: [w(1, "x"), w(-2, "1")], gorny: [w(1, "x"), w(3, "1")] },
  /* wyłączanie przed nawias */
  "wylacz-2x": {
    tryb: "wylacz",
    lewy: [w(2, "x")],
    gorny: [w(3, "x"), w(-5, "1")],
    opisNwd: "NWD(6, 10) = 2, a x stoi w obu wyrazach → wspólny bok 2x",
    opisNawias: "6x² : 2x = 3x,   −10x : 2x = −5",
  },
  "wylacz-jedynka": {
    tryb: "wylacz",
    L: "y",
    lewy: [w(3, "x")],
    gorny: [w(3, "x"), w(-1, "1")],
    opisNwd: "NWD(9, 3) = 3, a y stoi w obu wyrazach → wspólny bok 3y",
    opisNawias: "−3y : 3y = −1 – kolumna ma szerokość 1, jedynka zostaje!",
  },
  /* przekształcanie wzorów */
  droga: {
    tryb: "wzor",
    wzor: "s=v*t",
    szukana: "t",
    ruchy: [
      { op: "/", arg: "v", L: "s/v", R: "t" },
      { op: "swap", L: "t", R: "s/v" },
    ],
    test: { v: 5, t: 4 },
  },
  sila: {
    tryb: "wzor",
    wzor: "F=m*a",
    szukana: "a",
    ruchy: [
      { op: "/", arg: "m", L: "F/m", R: "a" },
      { op: "swap", L: "a", R: "F/m" },
    ],
    test: { m: 2, a: 3 },
  },
  ohm: {
    tryb: "wzor",
    wzor: "U=I*R",
    szukana: "R",
    ruchy: [
      { op: "/", arg: "I", L: "U/I", R: "R" },
      { op: "swap", L: "R", R: "U/I" },
    ],
    test: { I: 2, R: 6 },
  },
  gestosc: {
    tryb: "wzor",
    wzor: "d=m/V",
    szukana: "V",
    ruchy: [
      { op: "*", arg: "V", L: "d*V", R: "m" },
      { op: "/", arg: "d", L: "V", R: "m/d" },
    ],
    test: { m: 10, V: 2 },
    pulapka: { op: "/", arg: "m", L: "d/m", R: "1/V", uwaga: "równość prawdziwa, ale V wciąż siedzi w mianowniku" },
  },
  stezenie: {
    tryb: "wzor",
    wzor: "c_p=m_s/m_r*100%",
    szukana: "m_r",
    ruchy: [
      { op: "*", arg: "m_r", L: "c_p*m_r", R: "m_s*100%" },
      { op: "/", arg: "c_p", L: "m_r", R: "m_s*100%/c_p" },
    ],
    test: { m_s: 20, m_r: 200 },
  },
  "trojkat-pole": {
    tryb: "wzor",
    wzor: "P=a*h/2",
    szukana: "h",
    ruchy: [
      { op: "*", arg: "2", L: "2P", R: "a*h" },
      { op: "/", arg: "a", L: "2P/a", R: "h" },
      { op: "swap", L: "h", R: "2P/a" },
    ],
    test: { a: 6, h: 4 },
  },
  trapez: {
    tryb: "wzor",
    wzor: "P=(a+b)*h/2",
    szukana: "a",
    ruchy: [
      { op: "*", arg: "2", L: "2P", R: "(a+b)*h" },
      { op: "/", arg: "h", L: "2P/h", R: "a+b" },
      { op: "-", arg: "b", L: "2P/h-b", R: "a" },
      { op: "swap", L: "a", R: "2P/h-b" },
    ],
    test: { a: 5, b: 3, h: 4 },
  },
  obwod: {
    tryb: "wzor",
    wzor: "L=2a+2b",
    szukana: "a",
    ruchy: [
      { op: "-", arg: "2b", L: "L-2b", R: "2a" },
      { op: "/", arg: "2", L: "(L-2b)/2", R: "a" },
      { op: "swap", L: "a", R: "(L-2b)/2" },
    ],
    test: { a: 5, b: 3 },
  },
};

/* ═════════════════════════ wspólne kawałki ═════════════════════════ */

/** Opis w jednej albo dwóch linijkach (łamany przy spacji najbliżej środka). */
function linieOpisu(s: string, maxW: number, fs0: number): { linie: string[]; fs: number } {
  const fits = (t: string, fs: number) => szerokoscNapisu(t, fs) * 0.95 <= maxW;
  if (fits(s, fs0)) return { linie: [s], fs: fs0 };
  const mid = s.length / 2;
  let best = -1;
  for (let i = 0; i < s.length; i++) if (s[i] === " " && (best < 0 || Math.abs(i - mid) < Math.abs(best - mid))) best = i;
  const linie = best > 0 ? [s.slice(0, best), s.slice(best + 1)] : [s];
  let fs = fs0;
  while (fs > 13 && !linie.every((l) => fits(l, fs))) fs -= 0.5;
  return { linie, fs };
}

function Naglowek({ W, zapis, opis, narrow, kolor }: { W: number; zapis: string; opis: string; narrow: boolean; kolor?: string }) {
  const fsZ = Math.max(15, Math.min(narrow ? 25 : 28, (W - 28) / (Math.max(1, zapis.length) * 0.56)));
  const { linie, fs } = linieOpisu(opis, W - 24, 16);
  return (
    <SvgPart id="zapis" anchor={[W - 20, 20]}>
      <g fontFamily={FONT} pointerEvents="none" textAnchor="middle">
        <text x={W / 2} y={36} fontSize={fsZ} fontWeight={700} fill={kolor ?? P.text} style={{ fontVariantNumeric: "tabular-nums" }}>
          {zapis}
        </text>
        {linie.map((l, i) => (
          <text key={i} x={W / 2} y={63 + i * 19} fontSize={fs} fill={P.muted}>
            {l}
          </text>
        ))}
      </g>
    </SvgPart>
  );
}

/** Etap sceny: z kroku (`etap`), zmieniany lokalnie przyciskami; wraca do ustawienia kroku przy zmianie kroku/przykładu. */
function useEtap(etapy: number[], etapIn: number, resetKey: string): [number, (e: number) => void] {
  const norm = (e: number) => {
    let best = etapy[0] ?? 0;
    for (const v of etapy) if (v <= e) best = v;
    return best;
  };
  const [et, setEt] = useState(() => norm(etapIn));
  useEffect(() => {
    setEt(norm(etapIn));
  }, [resetKey]); // eslint-disable-line react-hooks/exhaustive-deps
  return [norm(et), setEt];
}

/** Przyciski „◀” i „▶ następny etap” (nazwy etapów z trybu). */
function przyciskiEtapow(etapy: number[], et: number, setEt: (e: number) => void, nazwy: Record<number, string>): Przycisk[] {
  const i = Math.max(0, etapy.indexOf(et));
  const out: Przycisk[] = [];
  if (i > 0) out.push({ key: "wstecz", label: "◀ wstecz", on: () => setEt(etapy[i - 1]!), ton: "zwykly" });
  if (i < etapy.length - 1) out.push({ key: "dalej", label: `▶ ${nazwy[etapy[i + 1]!] ?? "dalej"}`, on: () => setEt(etapy[i + 1]!), ton: "akcent" });
  else if (etapy.length > 1) out.push({ key: "reset", label: "↺ od nowa", on: () => setEt(etapy[0]!), ton: "zwykly" });
  return out;
}

function Ruchy({ W, przyciski, narrow }: { W: number; przyciski: Przycisk[]; narrow: boolean }) {
  if (!przyciski.length) return null;
  return (
    <SvgPart id="ruchy" anchor={[W - 22, BTN_Y + 20]}>
      <Przyciski W={W} y={BTN_Y} przyciski={przyciski} narrow={narrow} />
    </SvgPart>
  );
}

/** Wymiary kafelka danego rodzaju (pasek x stoi pionowo). */
const wymiary = (k: Rodzaj, u: number, Lx: number): [number, number] => (k === "x2" ? [Lx, Lx] : k === "x" ? [u, Lx] : [u, u]);
const MAXKOL: Record<Rodzaj, number> = { x2: 3, x: 6, "1": 4 };
const podpisKafelka = (k: Rodzaj, znak: number, L: string, u: number) =>
  k === "x2" ? `${znak < 0 ? MINUS : ""}${L}²` : k === "x" ? (u >= 15 ? `${znak < 0 ? MINUS : ""}${L}` : undefined) : u >= 24 ? `${znak < 0 ? MINUS : ""}1` : undefined;

/** Klaster n kafelków jednego rodzaju (siatka) – pozycje względem lewego górnego rogu. */
function klaster(n: number, tw: number, th: number, g: number, maxKol: number) {
  const { kol, rz } = siatka(n, maxKol);
  const pos = Array.from({ length: n }, (_, j) => ({ x: (j % kol) * (tw + g), y: Math.floor(j / kol) * (th + g) }));
  return { w: kol * tw + Math.max(0, kol - 1) * g, h: rz * th + Math.max(0, rz - 1) * g, pos };
}

/* ═════════════════════════ tryb: suma (redukcja, nawiasy) ═════════════════════════ */

interface KS {
  id: string;
  k: Rodzaj;
  s0: number;
  s1: number;
  gi: number;
  ti: number;
}

const RODZAJE: Rodzaj[] = ["x2", "x", "1"];

function Suma({ ex, W, narrow, etapIn, resetKey }: { ex: Extract<Przyklad, { tryb: "suma" }>; W: number; narrow: boolean; etapIn: number; resetKey: string }) {
  const scene = useScene();
  const L = ex.L ?? "x";
  const ruch = scene.motion > 0;

  const kafelki: KS[] = [];
  ex.g.forEach((g, gi) =>
    g.t.forEach((t, ti) => {
      for (let j = 0; j < Math.abs(t.c); j++) kafelki.push({ id: `${gi}-${ti}-${j}`, k: t.k, s0: Math.sign(t.c), s1: Math.sign(t.c) * (g.nawias ? g.s : 1), gi, ti });
    }),
  );
  const maNawias = ex.g.some((g) => g.nawias);
  const maMinusNawias = ex.g.some((g) => g.nawias && g.s < 0);
  const plaskie: Wyraz[] = ex.g.flatMap((g) => g.t.map((t) => ({ c: t.c * (g.nawias ? g.s : 1), k: t.k })));
  const rodziny = RODZAJE.map((k) => {
    const ws = plaskie.filter((x) => x.k === k);
    const dod = kafelki.filter((t) => t.k === k && t.s1 > 0).map((t) => t.id);
    const uj = kafelki.filter((t) => t.k === k && t.s1 < 0).map((t) => t.id);
    return { k, ws, dod, uj, sum: ws.reduce((s, x) => s + x.c, 0) };
  }).filter((r) => r.ws.length > 0);
  const maRedukcje = rodziny.some((r) => r.ws.length > 1);
  const maPary = rodziny.some((r) => r.dod.length > 0 && r.uj.length > 0);
  const etapy = [0, ...(maNawias ? [1] : []), ...(maRedukcje ? [2] : []), ...(maPary ? [3] : []), 4];
  const [et, setEt] = useEtap(etapy, etapIn, resetKey);
  const [rodzina, setRodzina] = useState<Rodzaj | null>(null);
  useEffect(() => setRodzina(null), [resetKey]);

  /* zapisy */
  const zapis0 = ex.g
    .map((g, gi) => {
      if (g.nawias) {
        const pre = gi === 0 ? (g.s < 0 ? MINUS : g.plus ? "+" : "") : g.s < 0 ? ` ${MINUS} ` : " + ";
        return `${pre}(${suma(g.t, L)})`;
      }
      return g.t.map((t, ti) => wyraz(t, L, gi === 0 && ti === 0)).join("");
    })
    .join("");
  const zapis1 = suma(plaskie, L);
  const zapis2 = rodziny
    .map((r, i) => (r.ws.length > 1 ? `${i ? " + " : ""}(${suma(r.ws, L)})` : wyraz(r.ws[0]!, L, i === 0)))
    .join("");
  const wynik = suma(
    rodziny.map((r) => ({ c: r.sum, k: r.k })),
    L,
  );
  const zapis = et === 0 ? zapis0 : et === 1 ? zapis1 : et <= 3 ? zapis2 : wynik;

  /* układ: rozmiar kafelka dobrany tak, by mieściły się oba ułożenia (zapis i rodziny) */
  const availW = W - (narrow ? 20 : 48);
  const availH = BOT - TOP;
  const lab = (u: number) => Math.max(13, Math.min(16, u * 0.8));
  function policz(u: number) {
    const Lx = u * 2.4;
    const g = Math.max(3, u * 0.2);
    /* A: kolejność zapisu – klastry wyrazów; nawias = jeden niełamliwy blok */
    const blokiA: Blok[] = [];
    const wnetrzeA: { tiles: { id: string; x: number; y: number }[]; nawias?: { sign: string; h: number; x0: number; x1: number; sw: number } }[] = [];
    ex.g.forEach((gr, gi) => {
      const klastry = gr.t.map((t, ti) => {
        const [tw, th] = wymiary(t.k, u, Lx);
        const kl = klaster(Math.abs(t.c), tw, th, g, MAXKOL[t.k]);
        return { ...kl, ti };
      });
      if (gr.nawias) {
        const sign = gi === 0 ? (gr.s < 0 ? MINUS : gr.plus ? "+" : "") : gr.s < 0 ? MINUS : "+";
        const sw = sign ? u * 1.3 : 0;
        const bw = Math.max(9, u * 0.55);
        const hh = Math.max(...klastry.map((k) => k.h));
        let x = sw + bw + g;
        const tiles: { id: string; x: number; y: number }[] = [];
        klastry.forEach((k, i) => {
          k.pos.forEach((p, j) => tiles.push({ id: `${gi}-${k.ti}-${j}`, x: x + p.x, y: (hh - k.h) / 2 + p.y + u * 0.3 }));
          x += k.w + (i < klastry.length - 1 ? u * 0.9 : g);
        });
        const wTot = x + bw;
        blokiA.push({ w: wTot, h: hh + u * 0.6 });
        wnetrzeA.push({ tiles, nawias: { sign, h: hh + u * 0.6, x0: sw, x1: wTot - bw, sw: bw } });
      } else {
        klastry.forEach((k) => {
          blokiA.push({ w: k.w, h: k.h });
          wnetrzeA.push({ tiles: k.pos.map((p, j) => ({ id: `${gi}-${k.ti}-${j}`, x: p.x, y: p.y })) });
        });
      }
    });
    const uA = ulozWiersze(blokiA, availW, u * 1.2, u * 0.9);
    /* B: rodziny – dodatnie w górnym rzędzie, ujemne pod nimi (pary w tych samych kolumnach) */
    const lfs = lab(u);
    const blokiB: Blok[] = [];
    const wnetrzeB: { id: string; x: number; y: number }[][] = [];
    const etykB: { cx: number; y: number }[] = [];
    const blokiC: Blok[] = [];
    const wnetrzeC: { id: string; x: number; y: number }[][] = [];
    rodziny.forEach((r) => {
      const [tw, th] = wymiary(r.k, u, Lx);
      const p = r.dod.length;
      const n = r.uj.length;
      const C = Math.min(Math.max(p, n), r.k === "x2" ? 6 : 10);
      const pr = Math.ceil(p / C);
      const nr = Math.ceil(n / C);
      const gp = p && n ? Math.max(6, u * 0.45) : 0;
      const yN = pr * th + Math.max(0, pr - 1) * g + gp;
      const tiles: { id: string; x: number; y: number }[] = [];
      r.dod.forEach((id, i) => tiles.push({ id, x: (i % C) * (tw + g), y: Math.floor(i / C) * (th + g) }));
      r.uj.forEach((id, i) => tiles.push({ id, x: (i % C) * (tw + g), y: yN + Math.floor(i / C) * (th + g) }));
      const iw = C * tw + (C - 1) * g;
      const ih = yN + nr * th + Math.max(0, nr - 1) * g;
      const etyk = r.ws.length > 1 ? `${suma(r.ws, L)} = ${wyraz({ c: r.sum, k: r.k }, L)}` : wyraz(r.ws[0]!, L);
      const ew = szerokoscNapisu(etyk, lfs);
      const bw = Math.max(iw, ew);
      blokiB.push({ w: bw, h: ih + lfs + 10 });
      wnetrzeB.push(tiles.map((t) => ({ ...t, x: t.x + (bw - iw) / 2 })));
      etykB.push({ cx: bw / 2, y: ih + lfs + 4 });
      /* C: po redukcji – zostają kafelki „nadwyżki” */
      const zost = r.sum > 0 ? r.dod.slice(n) : r.sum < 0 ? r.uj.slice(p) : [];
      const Cc = Math.max(1, Math.min(zost.length, 10));
      const tilesC = zost.map((id, i) => ({ id, x: (i % Cc) * (tw + g), y: Math.floor(i / Cc) * (th + g) }));
      const rc = Math.ceil(zost.length / Cc);
      const iwc = zost.length ? Cc * tw + (Cc - 1) * g : u * 1.6;
      const ihc = zost.length ? rc * th + (rc - 1) * g : th;
      const ewc = szerokoscNapisu(r.sum === 0 ? "0" : wyraz({ c: r.sum, k: r.k }, L), lfs);
      const bwc = Math.max(iwc, ewc);
      blokiC.push({ w: bwc, h: ihc + lfs + 10 });
      wnetrzeC.push(tilesC.map((t) => ({ ...t, x: t.x + (bwc - iwc) / 2 })));
    });
    const uB = ulozWiersze(blokiB, availW, u * 1.6, u * 0.8);
    const uC = ulozWiersze(blokiC, availW, u * 1.6, u * 0.8);
    return { u, Lx, g, lfs, blokiA, wnetrzeA, uA, blokiB, wnetrzeB, etykB, uB, blokiC, wnetrzeC, uC };
  }
  let lay = policz(narrow ? 27 : 30);
  for (let u = narrow ? 27 : 30; u >= 9; u -= 1) {
    lay = policz(u);
    const okA = lay.uA.w <= availW + 0.5 && lay.uA.h <= availH;
    const okB = lay.uB.w <= availW + 0.5 && lay.uB.h <= availH;
    if (okA && okB) break;
  }
  const { u, Lx, lfs } = lay;
  const ox = (W - availW) / 2;
  const oyA = TOP + (availH - lay.uA.h) / 2;
  const oyB = TOP + (availH - lay.uB.h) / 2;
  const oyC = TOP + (availH - lay.uC.h) / 2;

  const posA = new Map<string, { x: number; y: number }>();
  lay.wnetrzeA.forEach((wn, bi) => wn.tiles.forEach((t) => posA.set(t.id, { x: ox + lay.uA.pos[bi]!.x + t.x, y: oyA + lay.uA.pos[bi]!.y + t.y })));
  const posB = new Map<string, { x: number; y: number }>();
  lay.wnetrzeB.forEach((wn, bi) => wn.forEach((t) => posB.set(t.id, { x: ox + lay.uB.pos[bi]!.x + t.x, y: oyB + lay.uB.pos[bi]!.y + t.y })));
  const posC = new Map<string, { x: number; y: number }>();
  lay.wnetrzeC.forEach((wn, bi) => wn.forEach((t) => posC.set(t.id, { x: ox + lay.uC.pos[bi]!.x + t.x, y: oyC + lay.uC.pos[bi]!.y + t.y })));
  /* kafelki, które znoszą się parami */
  const znosi = new Set<string>();
  rodziny.forEach((r) => {
    const m = Math.min(r.dod.length, r.uj.length);
    r.dod.slice(0, m).forEach((id) => znosi.add(id));
    r.uj.slice(0, m).forEach((id) => znosi.add(id));
  });

  /* opis */
  const nazwa = (k: Rodzaj) => NAZWA_RODZAJU[k](L);
  let opis: string;
  if (rodzina) {
    const lista =
      et === 0
        ? ex.g.flatMap((g) => g.t.filter((t) => t.k === rodzina)).map((t) => wyraz(t, L))
        : et === 4
          ? [wyraz({ c: rodziny.find((r) => r.k === rodzina)?.sum ?? 0, k: rodzina }, L)]
          : plaskie.filter((t) => t.k === rodzina).map((t) => wyraz(t, L));
    opis = `kafelki ${nazwa(rodzina)} – wyrazy podobne: ${lista.join(", ")}`;
  } else if (et === 0)
    opis = maMinusNawias
      ? "minus przed nawiasem odwróci kolor każdego kafelka w środku"
      : maNawias
        ? "plus przed nawiasem – kafelki w środku zostaną, jakie są"
        : "kliknij kafelek: te same kafelki to wyrazy podobne";
  else if (et === 1) opis = maMinusNawias ? "minus przed nawiasem odwrócił kolor każdego kafelka w środku" : "nawias znika, a kolory się nie zmieniają";
  else if (et === 2) opis = "zbieramy rodziny: te same kafelki razem, ujemne pod dodatnimi";
  else if (et === 3) opis = "kafelek dodatni i ujemny tego samego kształtu dają razem zero";
  else {
    const zera = rodziny.filter((r) => r.sum === 0 && r.ws.length > 1).map((r) => nazwa(r.k));
    opis = zera.length ? `wynik – kafelki ${zera.join(" i ")} zniosły się do zera` : rodziny.length < 2 ? "wynik" : "wynik – różnych kafelków nie łączymy";
  }

  const nazwyEtapow: Record<number, string> = { 1: "opuść nawiasy", 2: "zbierz rodziny", 3: "pary dają zero", 4: "wynik" };
  const przyciski = przyciskiEtapow(etapy, et, setEt, nazwyEtapow);

  /* rysunek */
  const tiles: ReactNode[] = kafelki.map((t) => {
    const [tw, th] = wymiary(t.k, u, Lx);
    const znak = et === 0 ? t.s0 : t.s1;
    const p = et <= 1 ? posA.get(t.id) : et <= 3 ? posB.get(t.id) : (posC.get(t.id) ?? posB.get(t.id));
    const zn = znosi.has(t.id);
    const alfa = (et === 3 && zn ? 0.28 : et === 4 && zn ? 0 : 1) * (rodzina && rodzina !== t.k ? 0.35 : 1);
    return (
      <Kafelek
        key={t.id}
        x={p?.x ?? 0}
        y={p?.y ?? 0}
        w={tw}
        h={th}
        znak={znak}
        podpis={podpisKafelka(t.k, znak, L, u)}
        ruch={ruch}
        obrot={ruch && et >= 1 && t.s0 !== t.s1}
        wybrany={rodzina === t.k}
        alfa={alfa}
        onClick={() => setRodzina(rodzina === t.k ? null : t.k)}
      />
    );
  });

  /* nawiasy (etap 0) */
  const nawiasy: ReactNode[] = [];
  let kotwicaNawiasu: [number, number] | undefined;
  if (et === 0)
    lay.wnetrzeA.forEach((wn, bi) => {
      if (!wn.nawias) return;
      const b = lay.uA.pos[bi]!;
      const x = ox + b.x;
      const y = oyA + b.y;
      const { sign, h, x0, x1, sw } = wn.nawias;
      const nawias = (xa: number, dir: 1 | -1) => `M${xa + dir * sw * 0.15},${y} Q${xa - dir * sw * 0.75},${y + h / 2} ${xa + dir * sw * 0.15},${y + h}`;
      if (!kotwicaNawiasu) kotwicaNawiasu = [x + 6, y - 10];
      nawiasy.push(
        <g key={bi} className="ka-fade">
          {sign && (
            <text x={x + x0 / 2} y={y + h / 2} dy="0.35em" textAnchor="middle" fontSize={Math.max(20, u * 1.5)} fontWeight={700} fill={sign === MINUS ? P.warn : P.text} fontFamily={FONT}>
              {sign}
            </text>
          )}
          <path d={nawias(x + x0 + sw * 0.7, 1)} fill="none" stroke={P.muted} strokeWidth={2.4} strokeLinecap="round" />
          <path d={nawias(x + x1 + sw * 0.3, -1)} fill="none" stroke={P.muted} strokeWidth={2.4} strokeLinecap="round" />
        </g>,
      );
    });

  /* podpisy rodzin i pary zerowe (etapy 2–4) */
  const podpisy: ReactNode[] = [];
  const pary: ReactNode[] = [];
  if (et >= 2) {
    rodziny.forEach((r, bi) => {
      const b = et === 4 ? lay.uC.pos[bi]! : lay.uB.pos[bi]!;
      const bl = et === 4 ? lay.blokiC[bi]! : lay.blokiB[bi]!;
      const oy = et === 4 ? oyC : oyB;
      const t = et === 4 ? (r.sum === 0 ? "0" : wyraz({ c: r.sum, k: r.k }, L)) : et === 2 ? suma(r.ws, L) : r.ws.length > 1 ? `${suma(r.ws, L)} = ${wyraz({ c: r.sum, k: r.k }, L)}` : wyraz(r.ws[0]!, L);
      podpisy.push(
        <text key={`p${bi}`} x={ox + b.x + bl.w / 2} y={oy + b.y + bl.h - 6} textAnchor="middle" fontSize={lfs} fontWeight={600} fill={et === 4 ? P.accent : P.muted} fontFamily={FONT} pointerEvents="none">
          {t}
        </text>,
      );
      if (et === 3) {
        const m = Math.min(r.dod.length, r.uj.length);
        const [tw, th] = wymiary(r.k, u, Lx);
        for (let i = 0; i < m; i++) {
          const a = posB.get(r.dod[i]!);
          const c = posB.get(r.uj[i]!);
          if (!a || !c) continue;
          pary.push(<rect key={`z${bi}-${i}`} x={a.x - 2.5} y={a.y - 2.5} width={tw + 5} height={c.y + th - a.y + 5} rx={6} fill="none" stroke={P.accent} strokeWidth={1.6} strokeDasharray="4 3" className="ka-fade" />);
        }
      }
    });
  }
  const pierwszaPara = rodziny.find((r) => r.dod.length && r.uj.length);
  const kotwicaPar = pierwszaPara ? posB.get(pierwszaPara.uj[0]!) : undefined;

  return (
    <>
      <Naglowek W={W} zapis={zapis} opis={opis} narrow={narrow} kolor={et === 4 ? P.accent : undefined} />
      <SvgPart id="kafelki" anchor={[W - 22, TOP + 6]}>
        <rect x={0} y={TOP - 6} width={W} height={BOT - TOP + 12} fill="transparent" onClick={() => setRodzina(null)} />
        {tiles}
        <g pointerEvents="none">{podpisy}</g>
      </SvgPart>
      {nawiasy.length > 0 && (
        <SvgPart id="nawias" anchor={kotwicaNawiasu}>
          {nawiasy}
        </SvgPart>
      )}
      {pary.length > 0 && (
        <SvgPart id="pary-zero" anchor={kotwicaPar ? [kotwicaPar.x + u / 2, kotwicaPar.y + Lx + 18] : undefined}>
          <g pointerEvents="none">{pary}</g>
        </SvgPart>
      )}
      <Ruchy W={W} przyciski={przyciski} narrow={narrow} />
    </>
  );
}

/* ═════════════════════════ tryb: wartość wyrażenia ═════════════════════════ */

function Wartosc({ ex, W, narrow, etapIn, resetKey, xVal }: { ex: Extract<Przyklad, { tryb: "wartosc" }>; W: number; narrow: boolean; etapIn: number; resetKey: string; xVal: number }) {
  const scene = useScene();
  const L = ex.L ?? "x";
  const ruch = scene.motion > 0;
  const x = xVal;
  const xs = x < 0 ? `(${liczba(x)})` : liczba(x);
  const ile = (k: Rodzaj) => (k === "x2" ? x * x : k === "x" ? Math.abs(x) : 1);
  const znakJedynki = (t: Wyraz) => Math.sign(t.c) * (t.k === "x" ? Math.sign(x) || 1 : 1);

  /* jedynki po podstawieniu */
  interface J {
    id: string;
    ti: number;
    j: number;
    q: number;
    s: number;
  }
  const jedynki: J[] = [];
  ex.t.forEach((t, ti) => {
    for (let j = 0; j < Math.abs(t.c); j++) for (let q = 0; q < ile(t.k); q++) jedynki.push({ id: `${ti}-${j}-${q}`, ti, j, q, s: znakJedynki(t) });
  });
  const dod = jedynki.filter((j) => j.s > 0);
  const uj = jedynki.filter((j) => j.s < 0);
  const m = Math.min(dod.length, uj.length);
  const znosi = new Set([...dod.slice(0, m), ...uj.slice(0, m)].map((j) => j.id));
  const wartosci = ex.t.map((t) => t.c * (t.k === "x2" ? x * x : t.k === "x" ? x : 1));
  const wynik = wartosci.reduce((s, v) => s + v, 0);
  const etapy = [0, 1, ...(m > 0 ? [2] : []), 3];
  const [et, setEt] = useEtap(etapy, etapIn, resetKey);

  /* zapisy */
  const podst = ex.t
    .map((t, i) => {
      const a = Math.abs(t.c);
      const body = t.k === "1" ? String(a) : t.k === "x" ? (a === 1 ? xs : `${a} · ${xs}`) : a === 1 ? `${xs}²` : `${a} · ${xs}²`;
      return i === 0 ? (t.c < 0 ? MINUS : "") + body : (t.c < 0 ? ` ${MINUS} ` : " + ") + body;
    })
    .join("");
  const wart = wartosci.map((v, i) => (i === 0 ? liczba(v) : v < 0 ? ` ${MINUS} ${liczba(-v)}` : ` + ${liczba(v)}`)).join("");
  const wyr = suma(ex.t, L);
  const zapis = et === 0 ? wyr : et === 1 ? podst : et === 2 ? wart : `${wyr} = ${liczba(wynik)}`;
  const maX2 = ex.t.some((t) => t.k === "x2");
  const opis =
    et === 0
      ? x < 0
        ? `wstawiamy ${L} = ${liczba(x)} – liczbę ujemną zawsze w nawiasie`
        : `każdy kafelek ${L} zamienimy na liczbę ${liczba(x)}`
      : et === 1
        ? x === 0
          ? `${L} = 0: kafelki z literą ${L} nic nie znaczą`
          : `kafelek ${L} → ${Math.abs(x)} ${x < 0 ? "ujemne" : "dodatnie"} jedynki` + (maX2 ? `, ${L}² → ${xs}² = ${x * x} dodatnich` : "")
        : et === 2
          ? `para +1 i −1 to zero: znika ${m} ${m === 1 ? "para" : m % 10 >= 2 && m % 10 <= 4 && (m % 100 < 12 || m % 100 > 14) ? "pary" : "par"}`
          : `dla ${L} = ${liczba(x)}: ${wart} = ${liczba(wynik)}`;

  /* układ */
  const availW = W - (narrow ? 20 : 48);
  const availH = BOT - TOP;
  function policz(u: number) {
    const Lx = u * 2.4;
    const g = Math.max(3, u * 0.2);
    const lfs = Math.max(13, Math.min(16, u * 0.8));
    /* A: kafelki wyrażenia (klaster na wyraz) z podpisem wyrazu */
    const blokiA: Blok[] = [];
    const wnA: { x: number; y: number; id: string }[][] = [];
    const podA: string[] = [];
    ex.t.forEach((t, ti) => {
      const [tw, th] = wymiary(t.k, u, Lx);
      const kl = klaster(Math.abs(t.c), tw, th, g, MAXKOL[t.k]);
      const lab = wyraz(t, L);
      const bw = Math.max(kl.w, szerokoscNapisu(lab, lfs));
      blokiA.push({ w: bw, h: kl.h + lfs + 10 });
      wnA.push(kl.pos.map((p, j) => ({ id: `${ti}-${j}`, x: p.x + (bw - kl.w) / 2, y: p.y })));
      podA.push(lab);
    });
    /* B: po podstawieniu – każdy kafelek to kępka jedynek */
    const blokiB: Blok[] = [];
    const wnB: { x: number; y: number; id: string }[][] = [];
    const podB: string[] = [];
    ex.t.forEach((t, ti) => {
      const n = ile(t.k);
      const side = t.k === "x2" ? Math.abs(x) : 1;
      const rows = t.k === "x2" ? Math.abs(x) : t.k === "x" ? n : 1;
      const tiles: { x: number; y: number; id: string }[] = [];
      let cx = 0;
      let hmax = 0;
      if (t.k === "1") {
        const kl = klaster(Math.abs(t.c), u, u, g, 4);
        kl.pos.forEach((p, j) => tiles.push({ id: `${ti}-${j}-0`, x: p.x, y: p.y }));
        cx = kl.w;
        hmax = kl.h;
      } else {
        for (let j = 0; j < Math.abs(t.c); j++) {
          for (let q = 0; q < n; q++) {
            const col = t.k === "x2" ? q % side : 0;
            const row = t.k === "x2" ? Math.floor(q / side) : q;
            tiles.push({ id: `${ti}-${j}-${q}`, x: cx + col * (u + g), y: row * (u + g) });
          }
          const sw = n ? side * u + (side - 1) * g : u;
          cx += sw + (j < Math.abs(t.c) - 1 ? g * 3 : 0);
          hmax = Math.max(hmax, rows * u + Math.max(0, rows - 1) * g);
        }
      }
      const val = wartosci[ti]!;
      const lab = t.k === "1" ? wyraz(t, L) : `${(t.c < 0 ? MINUS : "") + (Math.abs(t.c) === 1 ? "" : `${Math.abs(t.c)} · `) + (t.k === "x2" ? `${xs}²` : xs)} = ${liczba(val)}`;
      const iw = Math.max(cx, u);
      const ih = Math.max(hmax, u);
      const bw = Math.max(iw, szerokoscNapisu(lab, lfs));
      blokiB.push({ w: bw, h: ih + lfs + 10 });
      wnB.push(tiles.map((p) => ({ ...p, x: p.x + (bw - iw) / 2, y: p.y + (ih - hmax) })));
      podB.push(lab);
    });
    /* C: dodatnie nad ujemnymi (pary w tych samych miejscach); D: po skreśleniu par */
    const C = Math.max(1, Math.min(12, Math.max(dod.length, uj.length), Math.floor((availW + g) / (u + g))));
    const pr = Math.ceil(dod.length / C);
    const gp = dod.length && uj.length ? u * 0.7 : 0;
    const posC = new Map<string, { x: number; y: number }>();
    dod.forEach((j, i) => posC.set(j.id, { x: (i % C) * (u + g), y: Math.floor(i / C) * (u + g) }));
    uj.forEach((j, i) => posC.set(j.id, { x: (i % C) * (u + g), y: pr * (u + g) + gp + Math.floor(i / C) * (u + g) }));
    const hC = (pr + Math.ceil(uj.length / C)) * (u + g) + gp;
    const wC = Math.min(C, Math.max(dod.length, uj.length)) * (u + g) - g;
    const zost = wynik >= 0 ? dod.slice(m) : uj.slice(m);
    const Cd = Math.max(1, Math.min(12, zost.length, Math.floor((availW + g) / (u + g))));
    const posD = new Map<string, { x: number; y: number }>();
    zost.forEach((j, i) => posD.set(j.id, { x: (i % Cd) * (u + g), y: Math.floor(i / Cd) * (u + g) }));
    const hD = Math.ceil(zost.length / Cd) * (u + g);
    const wD = Math.max(0, Math.min(Cd, zost.length) * (u + g) - g);
    const uA = ulozWiersze(blokiA, availW, u * 1.4, u * 0.8);
    const uB = ulozWiersze(blokiB, availW, u * 1.4, u * 0.8);
    return { u, Lx, g, lfs, blokiA, wnA, podA, uA, blokiB, wnB, podB, uB, posC, hC, wC, pr, posD, hD, wD };
  }
  let lay = policz(narrow ? 27 : 30);
  for (let u = narrow ? 27 : 30; u >= 8; u -= 1) {
    lay = policz(u);
    if (lay.uA.w <= availW + 0.5 && lay.uA.h <= availH && lay.uB.w <= availW + 0.5 && lay.uB.h <= availH && lay.hC <= availH) break;
  }
  const { u, Lx, lfs } = lay;
  const ox = (W - availW) / 2;
  const oy = (h: number) => TOP + (availH - h) / 2;

  const nodes: ReactNode[] = [];
  const podpisy: ReactNode[] = [];
  if (et === 0) {
    lay.wnA.forEach((wn, bi) => {
      const b = lay.uA.pos[bi]!;
      const t = ex.t[bi]!;
      const [tw, th] = wymiary(t.k, u, Lx);
      wn.forEach((p) =>
        nodes.push(<Kafelek key={`k${p.id}`} x={ox + b.x + p.x} y={oy(lay.uA.h) + b.y + p.y} w={tw} h={th} znak={Math.sign(t.c)} podpis={podpisKafelka(t.k, Math.sign(t.c), L, u)} ruch={ruch} />),
      );
      podpisy.push(
        <text key={`a${bi}`} x={ox + b.x + lay.blokiA[bi]!.w / 2} y={oy(lay.uA.h) + b.y + lay.blokiA[bi]!.h - 6} textAnchor="middle" fontSize={lfs} fontWeight={600} fill={P.muted} fontFamily={FONT}>
          {lay.podA[bi]}
        </text>,
      );
    });
  } else {
    const posB = new Map<string, { x: number; y: number }>();
    lay.wnB.forEach((wn, bi) => wn.forEach((p) => posB.set(p.id, { x: ox + lay.uB.pos[bi]!.x + p.x, y: oy(lay.uB.h) + lay.uB.pos[bi]!.y + p.y })));
    const oxC = (W - lay.wC) / 2;
    const oxD = (W - lay.wD) / 2;
    jedynki.forEach((j) => {
      let p: { x: number; y: number } | undefined;
      let alfa = 1;
      if (et === 1) p = posB.get(j.id);
      else if (et === 2) {
        const c = lay.posC.get(j.id);
        p = c && { x: oxC + c.x, y: oy(lay.hC) + c.y };
        if (znosi.has(j.id)) alfa = 0.28;
      } else {
        const d = lay.posD.get(j.id);
        const c = lay.posC.get(j.id);
        p = d ? { x: oxD + d.x, y: oy(lay.hD) + d.y } : c && { x: oxC + c.x, y: oy(lay.hC) + c.y };
        if (!d) alfa = 0;
      }
      nodes.push(
        <g key={`j${j.id}`} className={ruch ? "ka-fade" : undefined}>
          <Kafelek x={p?.x ?? 0} y={p?.y ?? 0} w={u} h={u} znak={j.s} ruch={ruch} alfa={alfa} />
        </g>,
      );
    });
    if (et === 1)
      lay.wnB.forEach((_, bi) => {
        const b = lay.uB.pos[bi]!;
        podpisy.push(
          <text key={`b${bi}`} x={ox + b.x + lay.blokiB[bi]!.w / 2} y={oy(lay.uB.h) + b.y + lay.blokiB[bi]!.h - 6} textAnchor="middle" fontSize={lfs} fontWeight={600} fill={P.muted} fontFamily={FONT}>
            {lay.podB[bi]}
          </text>,
        );
      });
    if (et === 3)
      podpisy.push(
        <text key="w" x={W / 2} y={oy(lay.hD) + lay.hD + lfs + 10} textAnchor="middle" fontSize={lfs + 2} fontWeight={700} fill={P.accent} fontFamily={FONT}>
          {wynik === 0 ? "nic nie zostało: 0" : `zostaje ${Math.abs(wynik)} ${wynik > 0 ? "dodatnich" : "ujemnych"} → ${liczba(wynik)}`}
        </text>,
      );
  }
  const pary: ReactNode[] = [];
  if (et === 2 && m > 0 && lay.pr === 1) {
    const oxC = (W - lay.wC) / 2;
    for (let i = 0; i < m; i++) {
      const a = lay.posC.get(dod[i]!.id)!;
      const b = lay.posC.get(uj[i]!.id)!;
      if (a.x !== b.x) continue;
      pary.push(<rect key={i} x={oxC + a.x - 2} y={oy(lay.hC) + a.y - 2} width={u + 4} height={b.y - a.y + u + 4} rx={4} fill="none" stroke={P.accent} strokeWidth={1.4} strokeDasharray="3 3" className="ka-fade" />);
    }
  }

  const nazwyEtapow: Record<number, string> = { 1: `wstaw ${L} = ${liczba(x)}`, 2: "pary dają zero", 3: "wynik" };
  return (
    <>
      <Naglowek W={W} zapis={zapis} opis={opis} narrow={narrow} kolor={et === 3 ? P.accent : undefined} />
      <SvgPart id="kafelki" anchor={[W - 22, TOP + 6]}>
        {nodes}
        <g pointerEvents="none">{podpisy}</g>
      </SvgPart>
      {pary.length > 0 && (
        <SvgPart id="pary-zero" anchor={[(W - lay.wC) / 2 - 16, oy(lay.hC) + 10]}>
          <g pointerEvents="none">{pary}</g>
        </SvgPart>
      )}
      <Ruchy W={W} przyciski={przyciskiEtapow(etapy, et, setEt, nazwyEtapow)} narrow={narrow} />
    </>
  );
}

/* ═════════════════════════ tryb: iloczyn i wyłączanie (prostokąt) ═════════════════════════ */

interface Pasek {
  k: Rodzaj;
  s: number;
  ti: number;
  off: number;
  len: number;
}

function paski(ws: Wyraz[], u: number, Lx: number): Pasek[] {
  const out: Pasek[] = [];
  let off = 0;
  ws.forEach((t, ti) => {
    for (let j = 0; j < Math.abs(t.c); j++) {
      const len = t.k === "x" ? Lx : u;
      out.push({ k: t.k, s: Math.sign(t.c), ti, off, len });
      off += len;
    }
  });
  return out;
}

function Prostokat({
  ex,
  W,
  narrow,
  etapIn,
  resetKey,
}: {
  ex: Extract<Przyklad, { tryb: "iloczyn" | "wylacz" }>;
  W: number;
  narrow: boolean;
  etapIn: number;
  resetKey: string;
}) {
  const scene = useScene();
  const L = ex.L ?? "x";
  const ruch = scene.motion > 0;
  const wstecz = ex.tryb === "wylacz";
  const lewy = ex.lewy;
  const gorny = ex.gorny;

  /* iloczyny „każdy z każdym” */
  const bloki = lewy.flatMap((a, ta) => gorny.map((b, tb) => ({ ta, tb, a, b, p: { c: a.c * b.c, k: razyRodzaj(a.k, b.k) } as Wyraz })));
  const rodz = RODZAJE.map((k) => {
    const bs = bloki.filter((b) => b.p.k === k);
    return { k, bs, sum: bs.reduce((s, b) => s + b.p.c, 0) };
  }).filter((r) => r.bs.length);
  const maRedukcje = rodz.some((r) => r.bs.length > 1);
  const etapy = wstecz ? [0, 1, 2, 3, 4] : [0, 1, 2, ...(maRedukcje ? [3] : [])];
  const [et, setEt] = useEtap(etapy, etapIn, resetKey);
  const [wyb, setWyb] = useState<number | null>(null);
  useEffect(() => setWyb(null), [resetKey]);

  const lewyTxt = lewy.length === 1 ? wyraz(lewy[0]!, L) : `(${suma(lewy, L)})`;
  const czynniki = ex.tryb === "iloczyn" && ex.kwadrat ? `(${suma(gorny, L)})²` : ex.tryb === "iloczyn" && ex.minusJeden ? `${MINUS}(${suma(gorny, L)})` : `${lewyTxt}(${suma(gorny, L)})`;
  const iloczynyTxt = bloki.map((b) => `${czynnik(b.a, L)} · ${czynnik(b.b, L)}`).join(" + ");
  const sumaPol = bloki.map((b, i) => wyraz(b.p, L, i === 0)).join("");
  const zredukowana = suma(
    rodz.map((r) => ({ c: r.sum, k: r.k })),
    L,
  );

  /* zapis i opis */
  let zapis: string;
  let opis: string;
  let kolor: string | undefined;
  if (!wstecz) {
    if (et === 0) {
      zapis = `${czynniki} = ?`;
      opis =
        ex.tryb === "iloczyn" && ex.kwadrat
          ? `kwadrat to iloczyn dwóch takich samych nawiasów: boki ${suma(lewy, L)} i ${suma(gorny, L)}`
          : ex.tryb === "iloczyn" && ex.minusJeden
            ? `minus przed nawiasem to mnożenie przez −1: boki −1 i ${suma(gorny, L)}`
            : `boki prostokąta to czynniki: ${suma(lewy, L)} i ${suma(gorny, L)}`;
    } else if (et === 1) {
      zapis = iloczynyTxt;
      opis = `każdy wyraz z lewej razy każdy z góry – ${bloki.length} ${bloki.length >= 2 && bloki.length <= 4 ? "pola" : "pól"}`;
    } else if (et === 2) {
      zapis = `${czynniki} = ${sumaPol}`;
      opis = maRedukcje ? "pole całości = suma pól wszystkich kawałków" : "znak kafelka = znak iloczynu (minus razy minus to plus)";
      if (!maRedukcje) kolor = P.accent;
    } else {
      zapis = `${czynniki} = ${zredukowana}`;
      kolor = P.accent;
      const r = rodz.find((q) => q.bs.length > 1);
      opis = r
        ? r.sum === 0
          ? `${r.bs.map((b, i) => wyraz(b.p, L, i === 0)).join("")} = 0 – te kafelki się znoszą`
          : `${r.bs.map((b, i) => wyraz(b.p, L, i === 0)).join("")} = ${wyraz({ c: r.sum, k: r.k }, L)} – te same kafelki, tylko obrócone`
        : "";
    }
  } else {
    const sumaTxt = sumaPol;
    if (et === 0) {
      zapis = sumaTxt;
      opis = "z tych kafelków ułożymy prostokąt";
    } else if (et === 1) {
      zapis = `${sumaTxt} = ?`;
      opis = "kafelki tworzą prostokąt – jego boki to czynniki";
    } else if (et === 2) {
      zapis = `${sumaTxt} = ${lewyTxt}(…)`;
      opis = ex.tryb === "wylacz" ? ex.opisNwd : "";
    } else if (et === 3) {
      zapis = `${sumaTxt} = ${czynniki}`;
      opis = ex.tryb === "wylacz" ? ex.opisNawias : "";
      kolor = P.accent;
    } else {
      zapis = `${sumaTxt} = ${czynniki}`;
      kolor = P.accent;
      opis = `sprawdzenie: ${bloki.map((b) => `${czynnik(b.a, L)} · ${czynnik(b.b, L)} = ${wyraz(b.p, L)}`).join(",  ")}`;
    }
  }
  if (wyb !== null && bloki[wyb]) {
    const b = bloki[wyb]!;
    opis = `${czynnik(b.a, L)} · ${czynnik(b.b, L)} = ${wyraz(b.p, L)}`;
  }

  /* układ */
  const availW = W - (narrow ? 16 : 40);
  const availH = BOT - TOP;
  const sfs = narrow ? 17 : 18;
  const labW = Math.max(...lewy.map((t) => szerokoscNapisu(wyraz(t, L), sfs))) + 10;
  function policz(u: number) {
    const Lx = u * 2.6;
    const gS = Math.max(4, u * 0.25);
    const rz = paski(lewy, u, Lx);
    const kol = paski(gorny, u, Lx);
    const rw = kol.reduce((s, p) => s + p.len, 0);
    const rh = rz.reduce((s, p) => s + p.len, 0);
    const leftM = labW + u + gS;
    const topM = sfs + 8 + u + gS;
    /* stos kafelków (wyłączanie, etap 0) */
    const g = Math.max(3, u * 0.2);
    const blokiS: Blok[] = [];
    const wnS: { x: number; y: number }[][] = [];
    bloki.forEach((b) => {
      const n = Math.abs(b.a.c) * Math.abs(b.b.c);
      const tw = b.b.k === "x" ? Lx : u;
      const th = b.a.k === "x" ? Lx : u;
      const kl = klaster(n, tw, th, g, b.p.k === "x2" ? 3 : 6);
      blokiS.push({ w: kl.w, h: kl.h });
      wnS.push(kl.pos);
    });
    const uS = ulozWiersze(blokiS, availW, u * 1.4, u * 0.9);
    return { u, Lx, gS, rz, kol, rw, rh, leftM, topM, uS, wnS };
  }
  let lay = policz(narrow ? 38 : 44);
  for (let u = narrow ? 38 : 44; u >= 10; u -= 1) {
    lay = policz(u);
    const ok = lay.leftM + lay.rw <= availW && lay.topM + lay.rh <= availH - 10 && (!wstecz || (lay.uS.w <= availW + 0.5 && lay.uS.h <= availH));
    if (ok) break;
  }
  const { u, Lx, gS, rz, kol, rw, rh, leftM, topM } = lay;
  const rx = (W - (leftM + rw)) / 2 + leftM;
  const ry = TOP + topM + (availH - 10 - topM - rh) / 2;

  /* kafelki wnętrza: komórka (pasek wiersza i, pasek kolumny j) */
  const kom: { id: string; bi: number; x: number; y: number; w: number; h: number; s: number; idx: number }[] = [];
  const licznik = new Map<number, number>();
  rz.forEach((pr, i) =>
    kol.forEach((pc, j) => {
      const bi = bloki.findIndex((b) => b.ta === pr.ti && b.tb === pc.ti);
      const idx = licznik.get(bi) ?? 0;
      licznik.set(bi, idx + 1);
      kom.push({ id: `c${i}_${j}`, bi, x: rx + pc.off, y: ry + pr.off, w: pc.len, h: pr.len, s: pr.s * pc.s, idx });
    }),
  );
  /* pozycje na stosie (wyłączanie, etap 0) */
  const oxS = (W - availW) / 2;
  const oyS = TOP + (availH - lay.uS.h) / 2;
  const stos = (bi: number, idx: number) => {
    const b = lay.uS.pos[bi]!;
    const p = lay.wnS[bi]![idx]!;
    return { x: oxS + b.x + p.x, y: oyS + b.y + p.y };
  };

  const pokazPola = wstecz ? true : et >= 1;
  const pokazLewy = wstecz ? et >= 2 : true;
  const pokazGorny = wstecz ? et >= 3 : true;
  const naStosie = wstecz && et === 0;
  const redukcja = !wstecz && et >= 3;
  const zeroweBloki = new Set<number>();
  const podobneBloki = new Set<number>();
  if (redukcja)
    rodz.forEach((r) => {
      if (r.bs.length < 2) return;
      r.bs.forEach((b) => {
        const bi = bloki.indexOf(b);
        if (r.sum === 0) zeroweBloki.add(bi);
        else podobneBloki.add(bi);
      });
    });

  const wnetrze: ReactNode[] = [];
  if (pokazPola)
    kom.forEach((c) => {
      const p = naStosie ? stos(c.bi, c.idx) : { x: c.x + 1, y: c.y + 1 };
      const w2 = naStosie ? c.w : c.w - 2;
      const h2 = naStosie ? c.h : c.h - 2;
      const alfa = zeroweBloki.has(c.bi) ? 0.3 : wyb !== null && wyb !== c.bi ? 0.45 : 1;
      wnetrze.push(
        <g key={c.id} className={!wstecz && ruch ? "ka-fade" : undefined} style={!wstecz && ruch ? { animationDelay: `${Math.min(1.2, c.bi * 0.18)}s` } : undefined}>
          <Kafelek
            x={p.x}
            y={p.y}
            w={w2}
            h={h2}
            znak={c.s}
            ruch={ruch}
            alfa={alfa}
            onClick={naStosie ? undefined : () => setWyb(wyb === c.bi ? null : c.bi)}
            wybrany={wyb === c.bi}
          />
        </g>,
      );
    });

  /* zakresy bloków (do podpisów i obwódek) */
  const zakres = (bi: number) => {
    const cs = kom.filter((c) => c.bi === bi);
    const x0 = Math.min(...cs.map((c) => c.x));
    const y0 = Math.min(...cs.map((c) => c.y));
    const x1 = Math.max(...cs.map((c) => c.x + c.w));
    const y1 = Math.max(...cs.map((c) => c.y + c.h));
    return { x0, y0, x1, y1 };
  };
  const podpisy: ReactNode[] = [];
  const obwodki: ReactNode[] = [];
  if (pokazPola && !naStosie)
    bloki.forEach((b, bi) => {
      const z = zakres(bi);
      const t = wyraz(b.p, L);
      const bw = z.x1 - z.x0;
      const bh = z.y1 - z.y0;
      const fs = Math.min(18, bh * 0.5, (bw - 6) / (t.length * 0.6));
      if (fs >= 11.5) {
        const tw = t.length * fs * 0.6 + 10;
        podpisy.push(
          <g key={bi} pointerEvents="none" className={ruch ? "ka-fade" : undefined}>
            <rect x={(z.x0 + z.x1) / 2 - tw / 2} y={(z.y0 + z.y1) / 2 - fs * 0.8} width={tw} height={fs * 1.6} rx={6} fill={P.panel} opacity={0.85} />
            <text x={(z.x0 + z.x1) / 2} y={(z.y0 + z.y1) / 2} dy="0.36em" textAnchor="middle" fontSize={fs} fontWeight={700} fill={b.p.c < 0 ? P.warn : P.text} fontFamily={FONT}>
              {t}
            </text>
          </g>,
        );
      }
      if (podobneBloki.has(bi) || zeroweBloki.has(bi) || wyb === bi)
        obwodki.push(<rect key={`o${bi}`} x={z.x0 - 2} y={z.y0 - 2} width={bw + 4} height={bh + 4} rx={5} fill="none" stroke={P.accent} strokeWidth={2.4} strokeDasharray={zeroweBloki.has(bi) ? "6 4" : undefined} pointerEvents="none" />);
    });
  if (pokazPola && !naStosie) obwodki.push(<rect key="ramka" x={rx} y={ry} width={rw} height={rh} fill="none" stroke={P.line} strokeWidth={1.5} pointerEvents="none" />);
  if (!pokazPola) obwodki.push(<rect key="pusty" x={rx} y={ry} width={rw} height={rh} rx={4} fill="none" stroke={P.faint} strokeWidth={2} strokeDasharray="7 6" pointerEvents="none" />);
  if (!pokazPola)
    podpisy.push(
      <text key="q" x={rx + rw / 2} y={ry + rh / 2} dy="0.36em" textAnchor="middle" fontSize={34} fontWeight={700} fill={P.dim} fontFamily={FONT} pointerEvents="none">
        ?
      </text>,
    );

  /* boki: paski na krawędziach + podpisy czynników */
  const wybB = wyb !== null ? bloki[wyb] : undefined;
  const boki: ReactNode[] = [];
  if (pokazLewy && !naStosie) {
    rz.forEach((p, i) =>
      boki.push(<Kafelek key={`l${i}`} x={rx - gS - u} y={ry + p.off + 1} w={u} h={p.len - 2} znak={p.s} wybrany={wybB?.ta === p.ti} alfa={1} />),
    );
    lewy.forEach((t, ti) => {
      const ps = rz.filter((p) => p.ti === ti);
      const y0 = ps[0]!.off;
      const y1 = ps[ps.length - 1]!.off + ps[ps.length - 1]!.len;
      boki.push(
        <text key={`lt${ti}`} x={rx - gS - u - 8} y={ry + (y0 + y1) / 2} dy="0.36em" textAnchor="end" fontSize={sfs} fontWeight={700} fill={wstecz ? P.accent : t.c < 0 ? P.warn : P.text} fontFamily={FONT}>
          {wyraz(t, L)}
        </text>,
      );
    });
  }
  if (pokazGorny && !naStosie) {
    kol.forEach((p, j) =>
      boki.push(<Kafelek key={`g${j}`} x={rx + p.off + 1} y={ry - gS - u} w={p.len - 2} h={u} znak={p.s} wybrany={wybB?.tb === p.ti} alfa={1} />),
    );
    gorny.forEach((t, ti) => {
      const ps = kol.filter((p) => p.ti === ti);
      const x0 = ps[0]!.off;
      const x1 = ps[ps.length - 1]!.off + ps[ps.length - 1]!.len;
      boki.push(
        <text key={`gt${ti}`} x={rx + (x0 + x1) / 2} y={ry - gS - u - 8} textAnchor="middle" fontSize={sfs} fontWeight={700} fill={wstecz ? P.accent : t.c < 0 ? P.warn : P.text} fontFamily={FONT}>
          {wyraz(t, L)}
        </text>,
      );
    });
  }

  const nazwyEtapow: Record<number, string> = wstecz
    ? { 1: "ułóż prostokąt", 2: "wspólny bok", 3: "drugi bok", 4: "sprawdź" }
    : { 1: "każdy z każdym", 2: "suma pól", 3: "redukcja" };

  return (
    <>
      <Naglowek W={W} zapis={zapis} opis={opis} narrow={narrow} kolor={kolor} />
      <SvgPart id="pola" anchor={naStosie ? [W - 22, TOP + 6] : [rx + rw - 10, ry + rh + 16]}>
        <rect x={0} y={TOP - 6} width={W} height={BOT - TOP + 12} fill="transparent" onClick={() => setWyb(null)} />
        {wnetrze}
        {obwodki}
        {podpisy}
      </SvgPart>
      {boki.length > 0 && (
        <SvgPart id="boki" anchor={[rx - gS - u / 2, ry - gS - u / 2]}>
          {boki}
        </SvgPart>
      )}
      <Ruchy W={W} przyciski={przyciskiEtapow(etapy, et, setEt, nazwyEtapow)} narrow={narrow} />
    </>
  );
}

/* ═════════════════════════ tryb: przekształcanie wzoru (waga) ═════════════════════════ */

const opisRuchu = (r: Ruch) => {
  const a = r.arg ?? "";
  switch (r.op) {
    case "*":
      return `mnożymy obie strony przez ${a}`;
    case "/":
      return `dzielimy obie strony przez ${a}`;
    case "-":
      return `odejmujemy ${a} od obu stron`;
    case "+":
      return `dodajemy ${a} do obu stron`;
    default:
      return "zamieniamy strony – szukana litera z lewej";
  }
};
const znakRuchu = (r: Ruch) => (r.op === "*" ? `· ${r.arg}` : r.op === "/" ? `: ${r.arg}` : r.op === "-" ? `− ${r.arg}` : r.op === "+" ? `+ ${r.arg}` : "↔");

function Waga({ ex, W, narrow, etapIn, resetKey, test, bladIn, pulapkaIn }: { ex: Extract<Przyklad, { tryb: "wzor" }>; W: number; narrow: boolean; etapIn: number; resetKey: string; test: boolean; bladIn: boolean; pulapkaIn: boolean }) {
  const scene = useScene();
  const [L0s, R0s] = ex.wzor.split("=") as [string, string];
  const stany = [{ L: L0s, R: R0s }, ...ex.ruchy.map((r) => ({ L: r.L, R: r.R }))];
  const n = ex.ruchy.length;
  const [k, setK] = useState(Math.min(n, Math.max(0, etapIn)));
  const [blad, setBlad] = useState(bladIn);
  const [pul, setPul] = useState(pulapkaIn && !!ex.pulapka);
  useEffect(() => {
    setK(Math.min(n, Math.max(0, etapIn)));
    setBlad(bladIn);
    setPul(pulapkaIn && !!ex.pulapka);
  }, [resetKey]); // eslint-disable-line react-hooks/exhaustive-deps

  /* wartości testowe: zmienna z lewej strony wzoru liczona z prawej */
  const R0 = parsuj(R0s);
  const L0 = parsuj(L0s);
  const vals: Record<string, number> = { ...ex.test };
  if (L0.t === "var") vals[L0.n + (L0.sub ? `_${L0.sub}` : "")] = wartosc(R0, ex.test);

  const kk = Math.min(k, n);
  const nast = !pul ? ex.ruchy[kk] : undefined;
  const cur = pul && ex.pulapka ? { L: ex.pulapka.L, R: ex.pulapka.R } : stany[kk]!;
  let Le: Wn = parsuj(cur.L);
  let Re: Wn = parsuj(cur.R);
  const zle = blad && nast && nast.op !== "swap" && nast.arg;
  if (zle && nast?.arg) Le = zastosuj(nast.op as "*" | "/" | "-" | "+", parsuj(nast.arg), Le);
  const vL = wartosc(Le, vals);
  const vR = wartosc(Re, vals);
  const rowne = Math.abs(vL - vR) < 1e-9 * Math.max(1, Math.abs(vL));

  /* ruch, którym tu doszliśmy – zapis „przed skróceniem” */
  const poprzedni = pul ? ex.pulapka : kk > 0 ? ex.ruchy[kk - 1] : undefined;
  const przed = kk > 0 || pul ? (pul ? stany[0]! : stany[kk - 1]!) : null;
  let nieskrocony: { L: Wn; R: Wn } | null = null;
  if (poprzedni && przed && poprzedni.op !== "swap" && poprzedni.arg) {
    const a = parsuj(poprzedni.arg);
    nieskrocony = { L: zastosuj(poprzedni.op as "*" | "/" | "-" | "+", a, parsuj(przed.L)), R: zastosuj(poprzedni.op as "*" | "/" | "-" | "+", a, parsuj(przed.R)) };
  }

  /* waga */
  const theta = rowne ? 0 : Math.max(-10, Math.min(10, ((vL - vR) / Math.max(Math.abs(vL), Math.abs(vR), 1e-9)) * 10)) * (Math.PI / 180);
  const [thT] = useTween([theta], 5, scene.motion > 0);
  const th = thT ?? theta;
  const cx = W / 2;
  const pivotY = 64;
  const HB = Math.min(W * 0.27, 230);
  const lx = cx - HB * Math.cos(th);
  const ly = pivotY + HB * Math.sin(th);
  const rxp = cx + HB * Math.cos(th);
  const ryp = pivotY - HB * Math.sin(th);
  const SL = 88;
  const PW = Math.min(W * 0.42, 260);
  const baseY = 210;

  /* wzory na szalkach */
  const fsMax = narrow ? 25 : 28;
  const fit = (e: Wn) => {
    let fs = fsMax;
    while (fs > 15 && wymiaryWzoru(e, { fs }).w > PW - 16) fs -= 1;
    return fs;
  };
  const fsP = Math.min(fit(Le), fit(Re));
  const wysL = wymiaryWzoru(Le, { fs: fsP });
  const wysR = wymiaryWzoru(Re, { fs: fsP });
  const szalka = (px: number, py: number, e: Wn, wm: { w: number; up: number; dn: number }, id: "lewa" | "prawa") => (
    <SvgPart id={id} anchor={[px + (id === "lewa" ? -PW / 2 + 10 : PW / 2 - 10), py + 18]}>
      <path d={`M${px},${py - SL} L${px - PW / 2 + 10},${py} M${px},${py - SL} L${px + PW / 2 - 10},${py}`} stroke={P.faint} strokeWidth={1.6} fill="none" />
      <path d={`M${px - PW / 2},${py} L${px + PW / 2},${py} L${px + PW / 2 - 16},${py + 12} L${px - PW / 2 + 16},${py + 12} Z`} fill="rgba(242,241,248,0.14)" stroke={P.line} strokeWidth={2} strokeLinejoin="round" />
      <rect x={px - wm.w / 2 - 8} y={py - 8 - wm.dn - wm.up - 6} width={wm.w + 16} height={wm.up + wm.dn + 12} rx={8} fill={P.panel} stroke={P.faint} />
      <Wzor e={e} x={px - wm.w / 2} y={py - 8 - wm.dn - 0} fs={fsP} szukana={ex.szukana} />
    </SvgPart>
  );

  /* test liczbowy pod szalkami */
  const fsT = narrow ? 17 : 18;
  const testWiersz = (e: Wn, v: number, px: number) => {
    const sub = { fs: fsT, liczby: vals };
    const m = wymiaryWzoru(e, sub);
    const prosta = e.t === "var" || e.t === "num";
    if (prosta)
      return (
        <text x={px} y={baseY + 38} textAnchor="middle" fontSize={fsT} fontWeight={700} fill={rowne ? P.accent : P.warn} fontFamily={FONT}>
          {liczba(v)}
        </text>
      );
    const rest = ` = ${liczba(v)}`;
    const rw = rest.length * fsT * 0.56;
    const tot = m.w + rw;
    const x0 = px - tot / 2;
    return (
      <g>
        <Wzor e={e} x={x0} y={baseY + 38} {...sub} />
        <text x={x0 + m.w} y={baseY + 38} fontSize={fsT} fontWeight={700} fill={rowne ? P.accent : P.warn} fontFamily={FONT} style={{ whiteSpace: "pre" }}>
          {rest}
        </text>
      </g>
    );
  };

  /* opis i zapis */
  const gotowe = !pul && kk === n && !zle;
  let opis: string;
  if (pul && ex.pulapka) opis = `${opisRuchu(ex.pulapka)} – ${ex.pulapka.uwaga}`;
  else if (zle) opis = `${znakRuchu(nast!)} tylko po lewej – waga się przechyla, równość nie zachodzi`;
  else if (gotowe) opis = `${ex.szukana} jest sama po lewej – wzór gotowy`;
  else if (kk === 0) opis = `szukamy ${ex.szukana} – ma zostać sama po jednej stronie`;
  else opis = opisRuchu(ex.ruchy[kk - 1]!);
  const eqFs = narrow ? 24 : 27;
  const rowWzor = (Lw: Wn, Rw: Wn, fs: number, y: number, znakR = "=") => {
    const a = wymiaryWzoru(Lw, { fs });
    const b = wymiaryWzoru(Rw, { fs });
    const eqW = fs * 1.5;
    let f = fs;
    let tot = a.w + eqW + b.w;
    if (tot > W - 24) {
      f = fs * ((W - 24) / tot);
      tot = W - 24;
    }
    const aa = wymiaryWzoru(Lw, { fs: f });
    const x0 = W / 2 - tot / 2;
    return (
      <g>
        <Wzor e={Lw} x={x0} y={y} fs={f} szukana={ex.szukana} />
        <text x={x0 + aa.w + (f * 1.5) / 2} y={y} textAnchor="middle" fontSize={f} fontWeight={700} fill={znakR === "=" ? P.text : P.warn} fontFamily={FONT}>
          {znakR}
        </text>
        <Wzor e={Rw} x={x0 + aa.w + f * 1.5} y={y} fs={f} szukana={ex.szukana} />
      </g>
    );
  };

  /* przyciski */
  const przyciski: Przycisk[] = [];
  if (zle || pul) przyciski.push({ key: "cofnij", label: "↶ cofnij", on: () => (setBlad(false), setPul(false)), ton: "zwykly" });
  else if (nast) {
    if (nast.op === "swap") przyciski.push({ key: "obie", label: "↔ zamień strony", on: () => setK(kk + 1), ton: "akcent" });
    else {
      przyciski.push({ key: "obie", label: `${znakRuchu(nast)} z obu stron`, on: () => setK(kk + 1), ton: "akcent" });
      przyciski.push({ key: "lewa", label: `${znakRuchu(nast)} tylko z lewej`, on: () => setBlad(true), ton: "blad" });
    }
  }
  if (kk > 0 && !zle && !pul) przyciski.push({ key: "reset", label: "↺", on: () => setK(0), ton: "zwykly" });

  const zapisY = 352;
  return (
    <>
      {/* opis u góry */}
      <SvgPart id="zapis" anchor={[W - 20, zapisY - 34]}>
        <g pointerEvents="none">
          {(() => {
            const { linie, fs } = linieOpisu(opis, W - 24, 16);
            return linie.map((l, i) => (
              <text key={i} x={W / 2} y={24 + i * 18} textAnchor="middle" fontSize={fs} fill={zle ? P.warn : P.muted} fontFamily={FONT}>
                <Bogaty s={l} fs={fs} />
              </text>
            ));
          })()}
          {nieskrocony && !zle && <g opacity={0.75}>{rowWzor(nieskrocony.L, nieskrocony.R, narrow ? 16 : 17, zapisY - 50)}</g>}
          {rowWzor(Le, Re, eqFs, zapisY, rowne ? "=" : "≠")}
        </g>
      </SvgPart>

      {/* statyw i belka */}
      <path d={`M${cx},${pivotY} L${cx},${baseY}`} stroke={P.line} strokeWidth={5} strokeLinecap="round" />
      <path d={`M${cx - 44},${baseY + 6} Q${cx},${baseY - 12} ${cx + 44},${baseY + 6} Z`} fill="rgba(242,241,248,0.14)" stroke={P.line} strokeWidth={2} />
      {szalka(lx, ly + SL, Le, wysL, "lewa")}
      {szalka(rxp, ryp + SL, Re, wysR, "prawa")}
      <SvgPart id="belka" anchor={[cx + 34, pivotY - 26]}>
        <line x1={lx} y1={ly} x2={rxp} y2={ryp} stroke={P.text} strokeWidth={6} strokeLinecap="round" />
        <line x1={lx} y1={ly} x2={rxp} y2={ryp} stroke="transparent" strokeWidth={22} />
        <circle cx={cx} cy={pivotY} r={7} fill="#0b0a1c" stroke={rowne ? P.accent : P.warn} strokeWidth={3} />
      </SvgPart>

      {test && (
        <SvgPart id="test" anchor={[W - 22, baseY + 30]}>
          <g pointerEvents="none">
            {testWiersz(Le, vL, cx - HB)}
            {testWiersz(Re, vR, cx + HB)}
          </g>
        </SvgPart>
      )}
      {przyciski.length > 0 && (
        <SvgPart id="ruchy" anchor={[W - 22, BTN_Y + 20]}>
          <Przyciski W={W} y={BTN_Y} przyciski={przyciski} narrow={narrow} />
        </SvgPart>
      )}
    </>
  );
}

/* ═════════════════════════ scena ═════════════════════════ */

export default function KafelekAlgebryNawiasy() {
  const scene = useScene();
  const klucz = String(useSceneValue("przyklad", "sad"));
  const etapIn = Math.max(0, Math.round(Number(useSceneValue("etap", 0)) || 0));
  const xVal = Math.max(-3, Math.min(3, Math.round(Number(useSceneValue("x", -2)) || 0)));
  const test = !!useSceneValue("test", false);
  const bladIn = !!useSceneValue("blad", false);
  const pulapkaIn = !!useSceneValue("pulapka", false);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 380, 900);
  const narrow = W < 620;
  const ex = PRZYKLADY[klucz] ?? PRZYKLADY.sad!;
  const resetKey = `${klucz}|${etapIn}|${bladIn}|${pulapkaIn}|${scene.step}`;

  let body: ReactNode;
  let aria = "";
  switch (ex.tryb) {
    case "suma":
      body = <Suma ex={ex} W={W} narrow={narrow} etapIn={etapIn} resetKey={resetKey} />;
      aria = "Kafelki algebry: redukcja wyrazów podobnych i opuszczanie nawiasów";
      break;
    case "wartosc":
      body = <Wartosc ex={ex} W={W} narrow={narrow} etapIn={etapIn} resetKey={resetKey} xVal={xVal} />;
      aria = "Kafelki algebry: wartość wyrażenia po podstawieniu liczby";
      break;
    case "iloczyn":
    case "wylacz":
      body = <Prostokat ex={ex} W={W} narrow={narrow} etapIn={etapIn} resetKey={resetKey} />;
      aria = ex.tryb === "iloczyn" ? "Kafelki algebry: mnożenie jako pole prostokąta" : "Kafelki algebry: wyłączanie przed nawias";
      break;
    case "wzor":
      body = <Waga ex={ex} W={W} narrow={narrow} etapIn={etapIn} resetKey={resetKey} test={test} bladIn={bladIn} pulapkaIn={pulapkaIn} />;
      aria = `Waga szalkowa: przekształcanie wzoru ${ex.wzor.replace(/\*/g, "·")}`;
      break;
  }

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={aria}>
      <style>{STYL}</style>
      {body}
    </SvgStage>
  );
}
