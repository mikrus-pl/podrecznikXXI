/**
 * Przekrój osiowy i rozwinięcie walca i stożka, kula wpisana w walec, silos i puszka (SVG, własny rzut 3D – bez three.js).
 * zespół: M4 – lekcje LO kl. IV „Walec, stożek i kula” i „Stereometria w zadaniach praktycznych”.
 *
 * Bryły (`bryla`):
 *  - "walec" (r, H): `przekroj` – prostokąt 2r × H w płaszczyźnie przez oś (zwróconej do widza – każdy przekrój
 *    osiowy jest taki sam), przekątna d i kąt α między przekątną a podstawą (`katy`). `rozwin` (0–100) – etykieta
 *    rozwija się w prostokąt 2πr × H, a koła podstaw odchylają się na zawiasach nad i pod prostokąt (siatka).
 *    `dane: przekatna` – r i H z przekątnej `d` i kąta `alfa`: H = d · sin α, 2r = d · cos α.
 *    `objetosc` (> 0, jako wielokrotność π) – puszka o stałej objętości: H = V : r² liczone z suwaka r;
 *    panel porównuje denka 2πr² i ściankę 2πrH; `wykres` – mały wykres P_c(r) z kropką (minimum przy H = 2r).
 *  - "stozek" (r, H, tworząca l): przekrój osiowy – trójkąt równoramienny o podstawie 2r, ramionach l i wysokości H;
 *    `katy` – kąt nachylenia tworzącej β (przy podstawie) i kąt rozwarcia 2α (przy wierzchołku); `polowa` – wyjęta
 *    połówka: trójkąt prostokątny (r, H, l) z kątem prostym w środku podstawy i kątem α przy wierzchołku.
 *    `rozwin` – powierzchnia boczna rozkłada się w wycinek koła o promieniu l i kącie γ = r : l · 360°, podstawa
 *    odchyla się i dotyka łuku. `dane: rozwarcie` – r z wysokości H i kąta rozwarcia `rozwarcie` (2α): r = H · tg α.
 *  - "kula" (R): kula wpisana w walec (r = R, H = 2R), `stozek` – także stożek o tej samej podstawie i wysokości
 *    (objętości 1 : 2 : 3); panel – stosunki objętości i pól (Archimedes).
 *  - "silos": walec (r, `H1`) na stożkowym leju (`H2`), płaski dach; krążek styku walca i leja jest pusty („styk”).
 * Panel (`licz`): "brak" | "przekroj" | "objetosc" | "pole" | "siatka" | "archimedes" | "silos" | "puszka";
 *   `wynik: false` – ostatni wiersz kończy się „?” (pytanie w powtórce); `pi` – przybliżenie π w wynikach
 *   (domyślnie dokładne, np. 3.14 jak w lekcji o silosie); `jedn` – jednostka długości.
 * Model jest rysowany w prawdziwych proporcjach; kamera patrzy lekko z góry (`pochyl`), przy rozwijaniu ustawia się
 * prostopadle do siatki. Brył obrotowych nie obracamy – obrót wokół osi niczego by nie zmienił.
 *
 * Elementy (id → YAML `parts`): "podstawa", "powierzchnia-boczna", "przekroj", "promien" (r albo 2r), "wysokosc",
 *   "tworzaca", "przekatna", "kat", "polowa", "siatka", "kula", "stozek-w-walcu", "dach", "lej", "styk",
 *   "obliczenia", "wykres". Ściany (podstawa, bok, dach, lej) są tylko „łapkami” do klikania w trybie „Odkrywaj” –
 *   w krokach nie dawaj im `focus` (ściany malujemy w kolejności głębokości, więc nie przygasają).
 * Stan (`params` / `state` / `controls`): bryla, r, H, R, H1, H2, dane, d, alfa, rozwarcie, przekroj, katy, polowa,
 *   rozwin, licz, wynik, pi, jedn, objetosc, wykres, stozek, pochyl.
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { P, liczba, useElementSize, viewWidth } from "./plansza";
import { smoothstep, useTween } from "./wspolne-2d";
import {
  RAD,
  Tekst,
  cien,
  dodaj,
  dokladnie,
  kierunekWidza,
  kwadrat,
  kwadratZapis,
  odejmij,
  razy,
  rzut,
  skalarny,
  srednia,
  swiatlo,
  szer,
  wart,
  type Kamera,
  type P2,
  type V3,
} from "./przekroje-graniastoslupa-i-ostroslupa-wspolne";

const C_BASE = P.x; // podstawy, promień, obwód podstawy
const C_SIDE = P.y; // powierzchnia boczna, tworząca
const C_H = P.accent; // wysokość
const C_D = P.text; // przekątna przekroju
const C_KAT = P.warn; // kąty
const C_KULA = "#e8c35a";
const N = 48;

const num = (v: unknown, d: number) => {
  const x = typeof v === "number" ? v : Number(v);
  return Number.isFinite(x) ? x : d;
};
const bool = (v: unknown, d: boolean) => (v === undefined || v === null ? d : v === true || v === "true" || v === 1);
const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));
const pts2 = (ps: P2[]) => ps.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");

interface Sciana {
  pts: V3[];
  n: V3;
  kolor: string;
  op: number;
  part: string;
}
interface Kreska {
  a: V3;
  b: V3;
  solid: boolean;
}

/** Pierścień pasów powierzchni bocznej (N pasów): punkty dolnej i górnej krawędzi + normalne pasów. */
interface Pierscien {
  dol: V3[]; // N + 1 punktów
  gora: V3[]; // N + 1 punktów (stożek: same wierzchołki)
  n: V3[]; // N normalnych
  zamkniety: boolean;
}

function okrag(rho: number, y: number, ile = N): V3[] {
  return Array.from({ length: ile + 1 }, (_, i) => {
    const f = -Math.PI + (2 * Math.PI * i) / ile;
    return [rho * Math.sin(f), y, rho * Math.cos(f)] as V3;
  });
}

/** Bok bryły obrotowej między okręgami (r0, y0) i (r1, y1), bez rozwijania. */
function bok(r0: number, y0: number, r1: number, y1: number): Pierscien {
  const dol = okrag(r0, y0);
  const gora = okrag(r1, y1);
  const n: V3[] = [];
  const nachyl = Math.atan2(r0 - r1, y1 - y0); // > 0: zwęża się ku górze
  for (let i = 0; i < N; i++) {
    const f = -Math.PI + (2 * Math.PI * (i + 0.5)) / N;
    n.push([Math.cos(nachyl) * Math.sin(f), Math.sin(nachyl), Math.cos(nachyl) * Math.cos(f)]);
  }
  return { dol, gora, n, zamkniety: true };
}

/** Wartość z π: „162π”, „72√3π”, „π”; przy przybliżeniu `pi` > 0 – „≈ 263,76”. */
function zPi(c: number): string {
  const z = dokladnie(c);
  if (z.txt.startsWith("≈")) return `≈ ${liczba(c * Math.PI)}`;
  if (z.txt === "1") return "π";
  return `${z.txt}π`;
}

/** „= 162π” albo „≈ 268,08” (gdy wartość nie ma ładnej postaci dokładnej). */
const ePi = (c: number) => {
  const z = zPi(c);
  return z.startsWith("≈") ? z : `= ${z}`;
};
/** „= 6√3 ≈ 10,39” albo „≈ 14,22”. */
const eW = (v: number) => {
  const z = wart(v);
  return z.startsWith("≈") ? z : `= ${z}`;
};

export default function PrzekrojOsiowyIRozwiniecie() {
  const scene = useScene();
  const brylaRaw = String(useSceneValue<unknown>("bryla", "walec"));
  const bryla = brylaRaw === "stozek" || brylaRaw === "kula" || brylaRaw === "silos" ? brylaRaw : "walec";
  const dane = String(useSceneValue<unknown>("dane", "rH"));
  const rIn = num(useSceneValue<unknown>("r", 3), 3);
  const HIn = num(useSceneValue<unknown>("H", 6), 6);
  const RIn = num(useSceneValue<unknown>("R", 3), 3);
  const H1 = clamp(num(useSceneValue<unknown>("H1", 8), 8), 0.5, 1000);
  const H2 = clamp(num(useSceneValue<unknown>("H2", 4), 4), 0.5, 1000);
  const dIn = num(useSceneValue<unknown>("d", 12), 12);
  const alfa = clamp(num(useSceneValue<unknown>("alfa", 30), 30), 5, 85);
  const rozwarcie = clamp(num(useSceneValue<unknown>("rozwarcie", 60), 60), 10, 170);
  const przekroj = bool(useSceneValue<unknown>("przekroj", false), false);
  const katy = bool(useSceneValue<unknown>("katy", false), false);
  const polowa = bool(useSceneValue<unknown>("polowa", false), false);
  const rozwinT = clamp(num(useSceneValue<unknown>("rozwin", 0), 0), 0, 100);
  const licz = String(useSceneValue<unknown>("licz", "brak"));
  const wynik = bool(useSceneValue<unknown>("wynik", true), true);
  const piW = num(useSceneValue<unknown>("pi", 0), 0);
  const jedn = String(useSceneValue<unknown>("jedn", ""));
  const objetosc = num(useSceneValue<unknown>("objetosc", 0), 0);
  const wykres = bool(useSceneValue<unknown>("wykres", false), false);
  const zeStozkiem = bool(useSceneValue<unknown>("stozek", false), false);
  const rMin = num(useSceneValue<unknown>("rmin", 2), 2);
  const rMax = num(useSceneValue<unknown>("rmax", 8), 8);
  const pochyl = clamp(num(useSceneValue<unknown>("pochyl", 22), 22), 0, 70);

  /* ── wymiary docelowe ── */
  const puszka = bryla === "walec" && objetosc > 0;
  let rT = clamp(rIn, 0.1, 1000);
  let HT = clamp(HIn, 0.1, 1000);
  if (bryla === "walec" && dane === "przekatna") {
    HT = dIn * Math.sin(alfa * RAD);
    rT = (dIn * Math.cos(alfa * RAD)) / 2;
  } else if (bryla === "stozek" && dane === "rozwarcie") rT = HT * Math.tan((rozwarcie / 2) * RAD);
  if (puszka) HT = objetosc / (rT * rT);
  if (bryla === "kula") {
    rT = clamp(RIn, 0.1, 1000);
    HT = 2 * rT;
  }
  if (bryla === "silos") HT = H1 + H2;
  const lT = Math.hypot(rT, bryla === "silos" ? H2 : HT);
  const rozwijalna = bryla === "walec" || bryla === "stozek";
  const tT = rozwijalna ? rozwinT / 100 : 0;

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const VH = size.w && size.w < 440 ? 400 : 440;
  const W = viewWidth(size, VH, 330, 900);
  const side = W >= 700;
  const narrow = W < 460;
  const fs = narrow ? 14 : 15;
  const j1 = jedn ? ` ${jedn}` : "";
  const j2 = jedn ? ` ${jedn}²` : "";
  const j3 = jedn ? ` ${jedn}³` : "";
  const pi = piW > 0 ? piW : Math.PI;
  const piTxt = piW > 0 ? ` (π ≈ ${liczba(piW)})` : "";

  /* ── panel (liczony z wartości docelowych) ── */
  const linie: { t: string; kolor?: string }[] = [];
  const r = rT;
  const H = HT;
  const l = lT;
  const ok = (c: number) => liczba(c * pi);
  const rDok = (v: number) => dokladnie(v).txt.replace("≈ ", "");
  /** „= 162π ≈ 508,94” albo samo „≈ 268,08”. */
  const ePiOk = (c: number) => (zPi(c).startsWith("≈") ? `≈ ${ok(c)}` : `= ${zPi(c)} ≈ ${ok(c)}`);
  if (licz === "przekroj" && bryla === "walec") {
    const d = Math.hypot(2 * r, H);
    linie.push({ t: `przekrój osiowy: prostokąt 2r × H`, kolor: P.muted });
    linie.push({ t: `2r ${eW(2 * r)}${j1},  H ${eW(H)}${j1}` });
    linie.push({ t: `d² = ${kwadratZapis(2 * r)} + ${kwadratZapis(H)} = ${kwadrat(d)}` });
    linie.push({ t: `d ${eW(d)}${j1}`, kolor: C_D });
    if (katy) linie.push({ t: `kąt α przy A: ${liczba(Math.atan2(H, 2 * r) / RAD, 1)}°`, kolor: C_KAT });
  } else if (licz === "przekroj" && bryla === "stozek") {
    linie.push({ t: polowa ? `połówka przekroju: trójkąt (r, H, l)` : `przekrój osiowy: trójkąt 2r, l, l`, kolor: P.muted });
    linie.push({ t: `r ${eW(r)}${j1},  H ${eW(H)}${j1}` });
    linie.push({ t: `l² = ${kwadratZapis(r)} + ${kwadratZapis(H)} = ${kwadrat(l)}` });
    linie.push({ t: `l ${eW(l)}${j1}`, kolor: C_SIDE });
    if (katy) {
      const beta = Math.atan2(H, r) / RAD;
      linie.push({ t: `β = ${liczba(beta, 1)}°,  2α = ${liczba(180 - 2 * beta, 1)}°${polowa ? `,  α = ${liczba(90 - beta, 1)}°` : ""}`, kolor: C_KAT });
    }
  } else if (licz === "objetosc" && (bryla === "walec" || bryla === "stozek")) {
    if (bryla === "walec") {
      linie.push({ t: `V = πr²H = π · ${liczba(r * r)} · ${dokladnie(H).txt.replace("≈ ", "")}` });
      linie.push({ t: `V ${ePiOk(r * r * H)}${j3}`, kolor: C_H });
    } else {
      linie.push({ t: `V = ⅓πr²H = ⅓π · ${liczba(r * r)} · ${dokladnie(H).txt.replace("≈ ", "")}` });
      linie.push({ t: `V ${ePiOk((r * r * H) / 3)}${j3}`, kolor: C_H });
    }
  } else if (licz === "pole" && bryla === "walec") {
    const a = 2 * r * r;
    const b = 2 * r * H;
    linie.push({ t: `2 podstawy: 2πr² ${ePi(a)}`, kolor: C_BASE });
    linie.push({ t: `bok: 2πrH ${ePi(b)}`, kolor: C_SIDE });
    const razem = dokladnie(a).prosta && dokladnie(b).prosta ? zPi(a + b) : `${zPi(a)} + ${zPi(b)}`;
    linie.push({ t: `P_c = ${razem}` });
    linie.push({ t: `P_c ≈ ${ok(a + b)}${j2}`, kolor: C_H });
  } else if (licz === "pole" && bryla === "stozek") {
    linie.push({ t: `podstawa: πr² ${ePi(r * r)}`, kolor: C_BASE });
    linie.push({ t: `bok: πrl = π · ${rDok(r)} · ${rDok(l)} ${ePi(r * l)}`, kolor: C_SIDE });
    const razem = dokladnie(r * r).prosta && dokladnie(r * l).prosta ? zPi(r * r + r * l) : `${zPi(r * r)} + ${zPi(r * l)}`;
    linie.push({ t: `P_c = ${razem} ≈ ${ok(r * r + r * l)}${j2}`, kolor: C_H });
  } else if (licz === "siatka" && bryla === "walec") {
    linie.push({ t: `rozwinięcie boku: prostokąt 2πr × H`, kolor: P.muted });
    linie.push({ t: `szerokość: 2πr ${ePiOk(2 * r)}${j1}`, kolor: C_BASE });
    linie.push({ t: `P_b = 2πr · H ${ePi(2 * r * H)}${j2}`, kolor: C_SIDE });
  } else if (licz === "siatka" && bryla === "stozek") {
    linie.push({ t: `rozwinięcie boku: wycinek koła o promieniu l`, kolor: P.muted });
    linie.push({ t: `łuk = obwód podstawy = 2πr ${ePi(2 * r)}`, kolor: C_BASE });
    linie.push({ t: `γ = r : l · 360° = ${liczba((r / l) * 360, 1)}°`, kolor: C_KAT });
    linie.push({ t: `P_b = (r : l) · πl² = πrl ${ePi(r * l)}${j2}`, kolor: C_SIDE });
  } else if (licz === "archimedes" && bryla === "kula") {
    const R = r;
    linie.push({ t: `kula: V = ⁴⁄₃πR³ ${ePi((4 * R ** 3) / 3)}`, kolor: C_KULA });
    linie.push({ t: `walec: V = πR² · 2R ${ePi(2 * R ** 3)}`, kolor: C_SIDE });
    if (zeStozkiem) linie.push({ t: `stożek: V = ⅓πR² · 2R ${ePi((2 * R ** 3) / 3)}`, kolor: C_BASE });
    linie.push({ t: zeStozkiem ? `stożek : kula : walec = 1 : 2 : 3` : `V kuli : V walca = 2 : 3` });
    linie.push({ t: `pola: 4πR² : 6πR² = 2 : 3` });
  } else if (licz === "silos" && bryla === "silos") {
    const v1 = r * r * H1;
    const v2 = (r * r * H2) / 3;
    linie.push({ t: `walec: πr²H₁ ${ePi(v1)}, lej: ⅓πr²H₂ ${ePi(v2)}` });
    linie.push({ t: `V ${ePiOk(v1 + v2)}${j3}${piTxt}`, kolor: C_H });
    linie.push({ t: `blacha: dach ${zPi(r * r)} + bok ${zPi(2 * r * H1)} + lej ${zPi(r * l)}` });
    linie.push({ t: `P ${ePiOk(r * r + 2 * r * H1 + r * l)}${j2} (bez krążka styku)`, kolor: C_SIDE });
  } else if (licz === "puszka" && puszka) {
    linie.push({ t: `V = πr²H ${ePi(objetosc)} (stała),  H ${eW(H)}${j1}`, kolor: P.muted });
    linie.push({ t: `denka: 2πr² ${ePi(2 * r * r)}`, kolor: C_BASE });
    linie.push({ t: `ścianka: 2πrH ${ePi(2 * r * H)}`, kolor: C_SIDE });
    const pc = 2 * r * r + 2 * r * H;
    const naj = Math.abs(H - 2 * r) < 1e-6;
    linie.push({ t: `P_c ${ePiOk(pc)}${j2}${naj ? "  – najmniej (H = 2r)" : ""}`, kolor: C_H });
  }
  if (!wynik && linie.length) {
    const s = linie[linie.length - 1]!.t;
    const i1 = s.indexOf(" = ");
    const i2 = s.indexOf(" ≈ ");
    const i = i1 < 0 ? i2 : i2 < 0 ? i1 : Math.min(i1, i2);
    linie[linie.length - 1] = { ...linie[linie.length - 1]!, t: i >= 0 ? `${s.slice(0, i)} = ?` : "?" };
  }
  const maxSzer = Math.max(0, ...linie.map((x) => szer(x.t, 16)));
  const lfs = side ? (maxSzer > W * 0.4 - 10 ? 14 : 16) : linie.some((x) => szer(x.t, fs) > W - 28) ? 13 : fs;
  const lineH = side ? 28 : 22;
  const wykresH = wykres && puszka ? (side ? 130 : 96) : 0;
  const panelH = side ? 0 : linie.length ? linie.length * lineH + 12 + wykresH : 0;
  const reg = side && (linie.length || wykresH) ? { x: 6, y: 6, w: W * 0.56 - 12, h: VH - 12 } : { x: 4, y: 4, w: W - 8, h: VH - panelH - 8 };
  const panelX = side ? W * 0.58 : 14;
  const panelY = side ? VH / 2 - ((linie.length - 1) * lineH) / 2 - wykresH / 2 : VH - panelH + 12;

  /* ── kamera i rozwijanie (płynnie) ── */
  const elKoniec = bryla === "stozek" ? Math.atan2(rT, HT) / RAD : 4;
  const tw = useTween([tT, rT, HT, pochyl], 6, scene.motion > 0);
  const t = clamp(tw[0]!, 0, 1);
  const ts = smoothstep(t);
  const rr = tw[1]!;
  const hh = tw[2]!;
  const elDeg = tw[3]! + (elKoniec - tw[3]!) * ts;

  /* ═══════════ geometria ═══════════ */
  const sciany: Sciana[] = [];
  const kreski: Kreska[] = [];
  const pierscienie: { p: Pierscien; dolneSasiedztwo: V3 | null; gorneSasiedztwo: V3 | null }[] = [];
  const opMur = przekroj ? 0.1 : 0.26;

  const dodajPierscien = (p: Pierscien, part: string, kolor: string, nDol: V3 | null, nGora: V3 | null) => {
    for (let i = 0; i < N; i++) {
      const q = [p.dol[i]!, p.dol[i + 1]!, p.gora[i + 1]!, p.gora[i]!];
      sciany.push({ pts: q, n: p.n[i]!, kolor, op: opMur, part });
    }
    pierscienie.push({ p, dolneSasiedztwo: nDol, gorneSasiedztwo: nGora });
  };
  const dodajKolo = (pts: V3[], n: V3, part: string, kolor: string, op = przekroj ? 0.12 : 0.3) => sciany.push({ pts, n, kolor, op, part });

  let siatkaAnchor: V3 = [0, 0, 0];
  if (bryla === "walec") {
    const R0 = rr;
    const Hh = hh;
    const gen = (f: number, y: number): V3 => {
      const u = R0 * f;
      if (t > 0.999) return [u, y, R0];
      const Rt = R0 / (1 - t);
      const a = u / Rt;
      return [Rt * Math.sin(a), y, R0 - Rt + Rt * Math.cos(a)];
    };
    const nor = (f: number): V3 => {
      if (t > 0.999) return [0, 0, 1];
      const Rt = R0 / (1 - t);
      const a = (R0 * f) / Rt;
      return [Math.sin(a), 0, Math.cos(a)];
    };
    const dol: V3[] = [];
    const gora: V3[] = [];
    const n: V3[] = [];
    for (let i = 0; i <= N; i++) {
      const f = -Math.PI + (2 * Math.PI * i) / N;
      dol.push(gen(f, 0));
      gora.push(gen(f, Hh));
      if (i < N) n.push(nor(-Math.PI + (2 * Math.PI * (i + 0.5)) / N));
    }
    /* koła podstaw na zawiasach z przodu */
    const th = (Math.PI / 2) * ts;
    const kGora = okrag(R0, Hh).map(([x, , z]): V3 => {
      const a = z - R0;
      return [x, Hh - a * Math.sin(th), R0 + a * Math.cos(th)];
    });
    const kDol = okrag(R0, 0).map(([x, , z]): V3 => {
      const a = z - R0;
      return [x, a * Math.sin(th), R0 + a * Math.cos(th)];
    });
    const nG: V3 = [0, Math.cos(th), Math.sin(th)];
    const nD: V3 = [0, -Math.cos(th), Math.sin(th)];
    dodajKolo(kDol.slice(0, N), nD, "podstawa", C_BASE);
    dodajKolo(kGora.slice(0, N), nG, "podstawa", C_BASE);
    dodajPierscien({ dol, gora, n, zamkniety: t < 0.002 }, "powierzchnia-boczna", C_SIDE, t < 0.02 ? nD : null, t < 0.02 ? nG : null);
    if (t >= 0.02) {
      // obrysy kół na zawiasach
      for (const k of [kDol, kGora]) for (let i = 0; i < N; i++) kreski.push({ a: k[i]!, b: k[i + 1]!, solid: true });
    }
    siatkaAnchor = [R0 * Math.PI * 0.55, Hh * 0.5, R0];
  } else if (bryla === "stozek") {
    const R0 = rr;
    const Hh = hh;
    const L = Math.hypot(R0, Hh);
    const A: V3 = [0, Hh, 0];
    const g: V3 = [0, -Hh / L, R0 / L];
    const e2: V3 = [0, -R0 / L, -Hh / L];
    const psi0 = Math.asin(R0 / L);
    const psi = psi0 + (Math.PI / 2 - psi0) * t;
    const ax = dodaj(razy(g, Math.cos(psi)), razy(e2, Math.sin(psi)));
    const er = odejmij(razy(g, Math.sin(psi)), razy(e2, Math.cos(psi)));
    const u: V3 = [1, 0, 0];
    const kierunek = (f: number): V3 => {
      const th = (f * (R0 / L)) / Math.sin(psi);
      return dodaj(razy(ax, Math.cos(psi)), razy(dodaj(razy(er, Math.cos(th)), razy(u, Math.sin(th))), Math.sin(psi)));
    };
    const normalna = (f: number): V3 => {
      const th = (f * (R0 / L)) / Math.sin(psi);
      return odejmij(razy(dodaj(razy(er, Math.cos(th)), razy(u, Math.sin(th))), Math.cos(psi)), razy(ax, Math.sin(psi)));
    };
    const dol: V3[] = [];
    const gora: V3[] = [];
    const n: V3[] = [];
    for (let i = 0; i <= N; i++) {
      const f = -Math.PI + (2 * Math.PI * i) / N;
      dol.push(dodaj(A, razy(kierunek(f), L)));
      gora.push(A);
      if (i < N) n.push(normalna(-Math.PI + (2 * Math.PI * (i + 0.5)) / N));
    }
    const th = (Math.PI - Math.atan2(Hh, R0)) * ts;
    const kDol = okrag(R0, 0).map(([x, , z]): V3 => {
      const a = z - R0;
      return [x, a * Math.sin(th), R0 + a * Math.cos(th)];
    });
    const nD: V3 = [0, -Math.cos(th), Math.sin(th)];
    dodajKolo(kDol.slice(0, N), nD, "podstawa", C_BASE);
    dodajPierscien({ dol, gora, n, zamkniety: t < 0.002 }, "powierzchnia-boczna", C_SIDE, t < 0.02 ? nD : null, null);
    if (t >= 0.02) for (let i = 0; i < N; i++) kreski.push({ a: kDol[i]!, b: kDol[i + 1]!, solid: true });
    siatkaAnchor = dodaj(A, razy(kierunek(Math.PI * 0.5), L * 0.6));
  } else if (bryla === "kula") {
    const R0 = rr;
    dodajKolo(okrag(R0, 0).slice(0, N), [0, -1, 0], "podstawa", C_BASE, 0.12);
    dodajKolo(okrag(R0, 2 * R0).slice(0, N), [0, 1, 0], "podstawa", C_BASE, 0.12);
    dodajPierscien(bok(R0, 0, R0, 2 * R0), "powierzchnia-boczna", C_SIDE, [0, -1, 0], [0, 1, 0]);
    for (const s of sciany) s.op = Math.min(s.op, 0.12);
  } else {
    /* silos: lej (stożek czubkiem w dół) + walec + dach */
    const R0 = rr;
    dodajKolo(okrag(R0, H2 + H1).slice(0, N), [0, 1, 0], "dach", C_BASE);
    dodajPierscien(bok(R0, H2, R0, H2 + H1), "powierzchnia-boczna", C_SIDE, null, [0, 1, 0]);
    dodajPierscien(bok(0.0001, 0, R0, H2), "lej", C_BASE, null, null);
  }

  /* ── kamera i dopasowanie ── */
  const cam: Kamera = { az: 0, el: elDeg * RAD };
  const d = kierunekWidza(cam);
  const Lsw = swiatlo(cam);
  const wszystkie: V3[] = sciany.flatMap((s) => s.pts);
  // dopasowanie z punktów docelowych (bez „oddychania” w trakcie przejścia): skalę też wygładzamy
  let x0 = Infinity;
  let x1 = -Infinity;
  let y0 = Infinity;
  let y1 = -Infinity;
  for (const p of wszystkie) {
    const q = rzut(p, cam);
    x0 = Math.min(x0, q[0]);
    x1 = Math.max(x1, q[0]);
    y0 = Math.min(y0, q[1]);
    y1 = Math.max(y1, q[1]);
  }
  const mX = narrow ? 30 : 44;
  const mY = narrow ? 26 : 34;
  let skala = Math.min((reg.w - 2 * mX) / Math.max(1e-6, x1 - x0), (reg.h - 2 * mY) / Math.max(1e-6, y1 - y0));
  let cx = reg.x + reg.w / 2 - (skala * (x0 + x1)) / 2;
  let cy = reg.y + reg.h / 2 - (skala * (y0 + y1)) / 2;
  if (puszka) {
    // stała skala dla całego zakresu suwaka r – puszki o tej samej objętości porównujemy w jednej skali
    const hMax = objetosc / (rMin * rMin);
    const ce = Math.cos(cam.el);
    const se = Math.sin(cam.el);
    skala = Math.min((reg.w - 2 * mX) / (2 * rMax), (reg.h - 2 * mY) / (hMax * ce + 2 * Math.max(rMax, rT) * se));
    cx = reg.x + reg.w / 2;
    cy = reg.y + reg.h - mY - skala * rT * se;
  }
  const sm = useTween([skala, cx, cy], 6, scene.motion > 0);
  const rz = (p: V3): P2 => {
    const q = rzut(p, cam);
    return [sm[1]! + sm[0]! * q[0], sm[2]! + sm[0]! * q[1]];
  };
  const odcien = (kolor: string, n: V3) => cien(kolor, 0.5 + 0.5 * Math.max(0, skalarny(n, Lsw)));

  /* ── kreski: obrysy pierścieni (krawędzie, kontury, cięcie) ── */
  for (const { p, dolneSasiedztwo, gorneSasiedztwo } of pierscienie) {
    const front = p.n.map((n) => skalarny(n, d) > 0);
    for (let i = 0; i < N; i++) {
      const fD = !!dolneSasiedztwo && skalarny(dolneSasiedztwo, d) > 0;
      const fG = !!gorneSasiedztwo && skalarny(gorneSasiedztwo, d) > 0;
      kreski.push({ a: p.dol[i]!, b: p.dol[i + 1]!, solid: front[i]! || fD });
      if (p.gora[i]![0] !== p.gora[i + 1]![0] || p.gora[i]![2] !== p.gora[i + 1]![2]) kreski.push({ a: p.gora[i]!, b: p.gora[i + 1]!, solid: front[i]! || fG });
      const nast = (i + 1) % N;
      if (i + 1 < N || p.zamkniety) {
        if (front[i] !== front[nast]) kreski.push({ a: p.dol[i + 1]!, b: p.gora[i + 1]!, solid: true });
      }
    }
    if (!p.zamkniety) {
      kreski.push({ a: p.dol[0]!, b: p.gora[0]!, solid: front[0]! });
      kreski.push({ a: p.dol[N]!, b: p.gora[N]!, solid: front[N - 1]! });
    }
  }

  /* ── przekrój osiowy (płaszczyzna przez oś, zwrócona do widza) ── */
  const pokazPrzekroj = przekroj && t < 0.02 && (bryla === "walec" || bryla === "stozek");
  const warstwyPrzekroju: ReactNode[] = [];
  const napisy: ReactNode[] = [];
  const odcinek = (key: string, part: string, a: V3, b: V3, kolor: string, label: string, strona: P2, sw = 3.5, napisW?: P2) => {
    const A = rz(a);
    const B = rz(b);
    const mx = napisW ? napisW[0] : (A[0] + B[0]) / 2;
    const my = napisW ? napisW[1] : (A[1] + B[1]) / 2;
    const off = 14 + Math.abs(strona[0]) * szer(label, fs) * 0.5;
    return (
      <SvgPart key={key} id={part} anchor={[mx + strona[0] * (off + 22), my + strona[1] * (off + 14)]}>
        <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke="transparent" strokeWidth={16} />
        <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={kolor} strokeWidth={sw} strokeLinecap="round" />
        {label && (
          <Tekst x={mx + strona[0] * off} y={my + strona[1] * off} size={fs} fill={kolor} weight={700}>
            {label}
          </Tekst>
        )}
      </SvgPart>
    );
  };
  /** Łuk kąta w płaszczyźnie przekroju (x, y): wierzchołek V, od kierunku a do kierunku b (radiany w tej płaszczyźnie). */
  const luk = (key: string, V: V3, a0: number, a1: number, rad: number, label: string, lr = 1.75) => {
    const pts: V3[] = Array.from({ length: 17 }, (_, i) => {
      const a = a0 + ((a1 - a0) * i) / 16;
      return [V[0] + rad * Math.cos(a), V[1] + rad * Math.sin(a), 0];
    });
    const am = (a0 + a1) / 2;
    const lp = rz([V[0] + rad * lr * Math.cos(am), V[1] + rad * lr * Math.sin(am), 0]);
    return (
      <g key={key}>
        <polyline points={pts2(pts.map(rz))} fill="none" stroke={C_KAT} strokeWidth={2.4} strokeLinecap="round" />
        <Tekst x={lp[0]} y={lp[1]} size={fs} fill={C_KAT} weight={700}>
          {label}
        </Tekst>
      </g>
    );
  };
  if (pokazPrzekroj && bryla === "walec") {
    const A: V3 = [-rr, 0, 0];
    const B: V3 = [rr, 0, 0];
    const C: V3 = [rr, hh, 0];
    const D: V3 = [-rr, hh, 0];
    warstwyPrzekroju.push(
      <SvgPart key="przekroj" id="przekroj" anchor={rz([-rr * 0.45, hh * 0.72, 0])}>
        <polygon points={pts2([A, B, C, D].map(rz))} fill={P.text} fillOpacity={0.16} stroke={P.text} strokeOpacity={0.9} strokeWidth={1.6} />
      </SvgPart>,
    );
    warstwyPrzekroju.push(odcinek("p-2r", "promien", A, B, C_BASE, `2r = ${rDok(2 * rT)}`, [0, 1], 3.5, rz([0, 0, rr])));
    warstwyPrzekroju.push(odcinek("p-H", "wysokosc", B, C, C_H, `H = ${rDok(HT)}`, [1, 0]));
    warstwyPrzekroju.push(odcinek("p-d", "przekatna", A, C, C_D, `d = ${rDok(Math.hypot(2 * rT, HT))}`, [-0.6, -0.8], 3));
    if (katy) {
      const ang = Math.atan2(hh, 2 * rr);
      warstwyPrzekroju.push(
        <SvgPart key="kat" id="kat" anchor={rz([-rr + 0.45 * rr, 0.25 * hh, 0])}>
          {luk("k", A, 0, ang, Math.min(0.5 * rr, 0.45 * hh), `${liczba(Math.atan2(HT, 2 * rT) / RAD, 1)}°`)}
        </SvgPart>,
      );
    }
    napisy.push(
      ...(
        [
          [A, "A", -12, 12],
          [B, "B", 12, 12],
          [C, "C", 12, -10],
          [D, "D", -12, -10],
        ] as [V3, string, number, number][]
      ).map(([p, s, dx, dy]) => (
        <Tekst key={s} x={rz(p)[0] + dx} y={rz(p)[1] + dy} size={13} fill={P.muted}>
          {s}
        </Tekst>
      )),
    );
  } else if (pokazPrzekroj && bryla === "stozek") {
    const A: V3 = [-rr, 0, 0];
    const B: V3 = [rr, 0, 0];
    const S: V3 = [0, hh, 0];
    const O: V3 = [0, 0, 0];
    warstwyPrzekroju.push(
      <SvgPart key="przekroj" id="przekroj" anchor={rz([-rr * 0.35, hh * 0.3, 0])}>
        <polygon points={pts2([A, B, S].map(rz))} fill={P.text} fillOpacity={polowa ? 0.08 : 0.16} stroke={P.text} strokeOpacity={0.9} strokeWidth={1.6} />
      </SvgPart>,
    );
    if (polowa) {
      const e = 0.09 * Math.max(rr, hh);
      warstwyPrzekroju.push(
        <SvgPart key="polowa" id="polowa" anchor={rz([rr * 0.35, hh * 0.3, 0])}>
          <polygon points={pts2([O, B, S].map(rz))} fill={P.text} fillOpacity={0.2} />
          <polyline points={pts2(([[e, 0, 0], [e, e, 0], [0, e, 0]] as V3[]).map(rz))} fill="none" stroke={P.text} strokeWidth={1.5} />
        </SvgPart>,
      );
    }
    warstwyPrzekroju.push(
      odcinek("p-r", "promien", polowa ? O : A, B, C_BASE, polowa ? `r = ${rDok(rT)}` : `2r = ${rDok(2 * rT)}`, [0, 1], 3.5, polowa ? undefined : rz([0, 0, rr])),
    );
    warstwyPrzekroju.push(odcinek("p-H", "wysokosc", S, O, C_H, `H = ${rDok(HT)}`, [-1, 0], 3));
    warstwyPrzekroju.push(odcinek("p-l", "tworzaca", S, B, C_SIDE, `l = ${rDok(lT)}`, [1, -0.4]));
    if (!polowa) warstwyPrzekroju.push(odcinek("p-l2", "tworzaca", S, A, C_SIDE, "", [-1, -0.4]));
    if (katy) {
      const beta = Math.atan2(hh, rr);
      const rad = Math.min(0.35 * rr, 0.3 * hh);
      const betaT = Math.atan2(HT, rT) / RAD;
      warstwyPrzekroju.push(
        <SvgPart key="kat" id="kat" anchor={rz([rr * 0.55, hh * 0.15, 0])}>
          {luk("kb", B, Math.PI - beta, Math.PI, rad, `${liczba(betaT, 1)}°`)}
          {polowa
            ? luk("ka", S, -Math.PI / 2, -Math.PI / 2 + (Math.PI / 2 - beta), rad * 1.3, `α = ${liczba(90 - betaT, 1)}°`, 2.1)
            : luk("ks", S, -Math.PI / 2 - (Math.PI / 2 - beta), -Math.PI / 2 + (Math.PI / 2 - beta), rad * 1.3, `2α = ${liczba(180 - 2 * betaT, 1)}°`, 2.1)}
        </SvgPart>,
      );
    }
    napisy.push(
      ...(
        [
          [A, "A", -12, 12],
          [B, "B", 12, 12],
          [S, "S", 0, -14],
          [O, "O", -10, 13],
        ] as [V3, string, number, number][]
      )
        .filter(([, s]) => polowa || s !== "O")
        .map(([p, s, dx, dy]) => (
        <Tekst key={s} x={rz(p)[0] + dx} y={rz(p)[1] + dy} size={13} fill={P.muted}>
          {s}
        </Tekst>
      )),
    );
  }

  /* ── kula wpisana w walec (i stożek) ── */
  const wnetrze: ReactNode[] = [];
  if (bryla === "kula") {
    const R0 = rr;
    if (zeStozkiem) {
      // kontur stożka w rzucie: styczne z wierzchołka do elipsy podstawy (sin φ = −(r/H) · tg el)
      const ap = rz([0, 2 * R0, 0]);
      const sn = clamp(-0.5 * Math.tan(cam.el), -1, 1);
      const cs = Math.sqrt(1 - sn * sn);
      const pL = rz([-R0 * cs, 0, R0 * sn]);
      const pR = rz([R0 * cs, 0, R0 * sn]);
      const przednia = okrag(R0, 0).filter((p) => p[2] >= R0 * sn).map(rz);
      wnetrze.push(
        <SvgPart key="stozek" id="stozek-w-walcu" anchor={[ap[0] + 26, ap[1] + 34]}>
          <polygon points={pts2([ap, pL, ...przednia.sort((a, b) => a[0] - b[0]), pR])} fill={C_BASE} fillOpacity={0.16} stroke="none" />
          <line x1={ap[0]} y1={ap[1]} x2={pL[0]} y2={pL[1]} stroke={C_BASE} strokeWidth={2} />
          <line x1={ap[0]} y1={ap[1]} x2={pR[0]} y2={pR[1]} stroke={C_BASE} strokeWidth={2} />
        </SvgPart>,
      );
    }
    const c = rz([0, R0, 0]);
    const rad = R0 * sm[0]!;
    wnetrze.push(
      <SvgPart key="kula" id="kula" anchor={[c[0] + rad * 0.55, c[1] - rad * 0.55]}>
        <defs>
          <radialGradient id="poi-kula" cx="38%" cy="32%" r="70%">
            <stop offset="0%" stopColor={cien(C_KULA, 1.15)} />
            <stop offset="70%" stopColor={cien(C_KULA, 0.7)} />
            <stop offset="100%" stopColor={cien(C_KULA, 0.45)} />
          </radialGradient>
        </defs>
        <circle cx={c[0]} cy={c[1]} r={rad} fill="url(#poi-kula)" fillOpacity={0.85} />
        <polyline points={pts2(okrag(R0, R0).filter((p) => p[2] >= 0).map(rz))} fill="none" stroke="#3b2f10" strokeOpacity={0.5} strokeWidth={1.2} />
      </SvgPart>,
    );
  }

  /* ── silos: krążek styku walca i leja (pusty) ── */
  if (bryla === "silos") {
    const k = okrag(rr, H2).map(rz);
    wnetrze.push(
      <SvgPart key="styk" id="styk" anchor={[k[N / 2]![0] - 30, k[N / 2]![1] + 6]}>
        <polygon points={pts2(k)} fill="none" stroke={P.warn} strokeWidth={1.8} strokeDasharray="6 5" />
      </SvgPart>,
    );
  }

  /* ── malowanie: od najdalszej ściany do najbliższej ── */
  const posort = sciany.map((s, i) => ({ s, i, z: skalarny(srednia(s.pts), d) })).sort((a, b) => a.z - b.z);
  const grupy: Record<string, ReactNode[]> = {};
  const kolej: string[] = [];
  const tlo: ReactNode[] = [];
  const przod: ReactNode[] = [];
  for (const { s, i } of posort) {
    const front = skalarny(s.n, d) > 0;
    const el = (
      <polygon
        key={i}
        points={pts2(s.pts.map(rz))}
        fill={odcien(s.kolor, front ? s.n : razy(s.n, -1))}
        fillOpacity={s.op * (front ? 1 : 0.7)}
        stroke={odcien(s.kolor, front ? s.n : razy(s.n, -1))}
        strokeOpacity={s.op * 0.6}
        strokeWidth={0.6}
      />
    );
    (front ? przod : tlo).push(el);
    if (!grupy[s.part]) {
      grupy[s.part] = [];
      kolej.push(s.part);
    }
  }
  // każda rodzina ścian dostaje swój SvgPart (kotwica do znacznika), rysowany jako przezroczysta „łapka”
  const anchors: Record<string, P2> = {
    podstawa: rz(bryla === "silos" ? [rr * 0.3, H2 + H1, rr * 0.4] : t > 0.5 ? (bryla === "stozek" ? [0, -rr * 0.5, rr * 1.6] : [0, -rr * 0.6, rr]) : [rr * 0.35, 0, rr * 0.55]),
    "powierzchnia-boczna": rz(t > 0.5 ? siatkaAnchor : bryla === "silos" ? [rr, H2 + H1 * 0.6, 0] : bryla === "stozek" ? [rr * 0.55, hh * 0.45, rr * 0.3] : [rr, hh * 0.6, 0]),
    dach: rz([rr * 0.3, H2 + H1, rr * 0.4]),
    lej: rz([rr * 0.5, H2 * 0.5, rr * 0.2]),
  };
  const lapki = kolej.map((part) => (
    <SvgPart key={`p-${part}`} id={part} anchor={anchors[part] ?? rz([0, 0, 0])}>
      {sciany
        .filter((s) => s.part === part && skalarny(s.n, d) > 0)
        .map((s, i) => (
          <polygon key={i} points={pts2(s.pts.map(rz))} fill="transparent" stroke="none" />
        ))}
    </SvgPart>
  ));

  /* ── podpisy na siatce ── */
  if (t > 0.92 && rozwijalna) {
    if (bryla === "walec") {
      const R0 = rr;
      const a = rz([-Math.PI * R0, 0, R0]);
      const b = rz([Math.PI * R0, 0, R0]);
      const c = rz([Math.PI * R0, hh, R0]);
      napisy.push(
        // szerokość – pod prostokątem, z lewej (środek dolnego brzegu zajmuje koło podstawy)
        <Tekst key="w" x={a[0] + (b[0] - a[0]) * 0.2} y={a[1] + 16} size={fs} fill={C_BASE} weight={700}>
          {`2πr ${ePi(2 * rT)}`}
        </Tekst>,
        // wysokość – w środku prostokąta przy prawym brzegu (na telefonie z prawej nie ma miejsca)
        <Tekst key="h" x={b[0] - 8} y={(b[1] + c[1]) / 2} size={fs} fill={C_H} weight={700} anchor="end">
          {`H = ${rDok(HT)}`}
        </Tekst>,
      );
    } else {
      const R0 = rr;
      const L = Math.hypot(R0, hh);
      const gam = (2 * Math.PI * R0) / L;
      // płaski wycinek leży w płaszczyźnie (g, u); g w dół-do przodu, u w prawo
      const g: V3 = [0, -hh / L, R0 / L];
      const pt = (w: number, s: number): V3 => dodaj([0, hh, 0], razy(dodaj(razy(g, Math.cos(w)), [Math.sin(w), 0, 0]), s));
      const lk: V3[] = Array.from({ length: 17 }, (_, i) => pt(-gam / 2 + (gam * i) / 16, Math.min(0.22 * L, 26 / sm[0]!)));
      const lpos = rz(pt(0, Math.min(0.22 * L, 26 / sm[0]!) + 18 / sm[0]!));
      const brzeg = rz(pt(gam / 2, L * 0.55));
      const lukP = rz(pt(-gam / 4, L * 1.06));
      napisy.push(
        <polyline key="g" points={pts2(lk.map(rz))} fill="none" stroke={C_KAT} strokeWidth={2.4} />,
        <Tekst key="gt" x={lpos[0]} y={lpos[1]} size={fs} fill={C_KAT} weight={700}>
          {`γ = ${liczba((rT / lT) * 360, 1)}°`}
        </Tekst>,
        <Tekst key="l" x={brzeg[0] + 14} y={brzeg[1] - 6} size={fs} fill={C_SIDE} weight={700} anchor="start">
          {`l = ${rDok(lT)}`}
        </Tekst>,
        <Tekst key="luk" x={lukP[0] - 8} y={lukP[1] + 4} size={fs} fill={C_BASE} weight={700} anchor="end">
          {`łuk 2πr ${ePi(2 * rT)}`}
        </Tekst>,
      );
    }
  }

  /* ── panel wykresu puszki ── */
  let wykresEl: ReactNode = null;
  if (wykresH && puszka) {
    const gx = side ? W * 0.58 : 46;
    const gw = side ? W * 0.38 : W - 64;
    const gy = side ? panelY + linie.length * lineH + 8 : VH - wykresH - 4;
    const gh = wykresH - 30;
    const f = (x: number) => 2 * x * x + (2 * objetosc) / x;
    const xs = Array.from({ length: 61 }, (_, i) => rMin + ((rMax - rMin) * i) / 60);
    const ymax = Math.max(...xs.map(f));
    const ymin = Math.min(...xs.map(f));
    const X = (x: number) => gx + ((x - rMin) / (rMax - rMin)) * gw;
    const Y = (y: number) => gy + gh - ((y - ymin * 0.9) / (ymax - ymin * 0.9)) * gh;
    wykresEl = (
      <SvgPart id="wykres" anchor={[gx + gw - 8, gy + 4]}>
        <line x1={gx} y1={gy + gh} x2={gx + gw} y2={gy + gh} stroke={P.faint} />
        <polyline points={xs.map((x) => `${X(x).toFixed(1)},${Y(f(x)).toFixed(1)}`).join(" ")} fill="none" stroke={C_H} strokeWidth={2} />
        <circle cx={X(clamp(rT, rMin, rMax))} cy={Y(f(clamp(rT, rMin, rMax)))} r={6} fill={C_H} />
        <Tekst x={gx} y={gy + gh + 16} size={13} fill={P.muted} anchor="start">
          {`r = ${liczba(rMin)}`}
        </Tekst>
        <Tekst x={gx + gw} y={gy + gh + 16} size={13} fill={P.muted} anchor="end">
          {`r = ${liczba(rMax)}`}
        </Tekst>
        <Tekst x={gx} y={gy - 4} size={13} fill={P.muted} anchor="start">
          zużycie blachy P_c
        </Tekst>
      </SvgPart>
    );
  }

  const opis =
    bryla === "walec"
      ? `Walec r = ${liczba(rT)}, H = ${liczba(HT)}${t > 0.5 ? ", rozwinięty" : ""}`
      : bryla === "stozek"
        ? `Stożek r = ${liczba(rT)}, H = ${liczba(HT)}${t > 0.5 ? ", rozwinięty" : ""}`
        : bryla === "kula"
          ? `Kula o promieniu ${liczba(rT)} wpisana w walec`
          : `Silos: walec i lej stożkowy`;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${VH}`} role="img" aria-label={opis}>
      <g pointerEvents="none">{tlo}</g>
      {wnetrze}
      {warstwyPrzekroju}
      <g pointerEvents="none">{przod}</g>
      <g pointerEvents="none">
        {kreski.map((k, i) => {
          const a = rz(k.a);
          const b = rz(k.b);
          return (
            <line
              key={i}
              x1={a[0]}
              y1={a[1]}
              x2={b[0]}
              y2={b[1]}
              stroke={P.text}
              strokeOpacity={k.solid ? 0.85 : 0.35}
              strokeWidth={k.solid ? 1.7 : 1.2}
              strokeDasharray={k.solid ? undefined : "5 5"}
              strokeLinecap="round"
            />
          );
        })}
      </g>
      {lapki}
      {t > 0.92 && rozwijalna && (
        <SvgPart id="siatka" anchor={rz(siatkaAnchor)}>
          <circle cx={rz(siatkaAnchor)[0]} cy={rz(siatkaAnchor)[1]} r={1} fill="transparent" />
        </SvgPart>
      )}
      <g pointerEvents="none">{napisy}</g>
      {linie.length > 0 && (
        <SvgPart id="obliczenia" anchor={[Math.min(W - 22, panelX + Math.max(...linie.map((x) => szer(x.t, lfs))) + 22), panelY + ((linie.length - 1) * lineH) / 2]}>
          {linie.map((x, i) => (
            <Tekst key={i} x={panelX} y={panelY + i * lineH} size={lfs} anchor="start" fill={x.kolor ?? P.text} weight={i === linie.length - 1 ? 700 : 600} halo={false}>
              {x.t}
            </Tekst>
          ))}
        </SvgPart>
      )}
      {wykresEl}
    </SvgStage>
  );
}
