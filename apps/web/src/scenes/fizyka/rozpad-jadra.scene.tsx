/**
 * Jądro atomowe z policzalnymi nukleonami: izotopy oraz rozpady α, β⁻ i emisja γ (SVG).
 *
 * Nukleony leżą płasko w krążku – każdy widać i da się policzyć: protony różowe (z plusem), neutrony szare.
 * Obok liczniki Z, N, A i zapis ᴬ_Z X liczone z rysunku.
 *
 * Widok „izotopy” (`widok: izotopy`): duże jądro wybranego izotopu i rząd izotopów tego samego pierwiastka
 *   (wodór: ¹H, ²H, ³H; węgiel: ¹²C, ¹³C, ¹⁴C; uran: ²³⁵U, ²³⁸U). Kliknięcie izotopu zmienia liczbę neutronów,
 *   liczba protonów zostaje ta sama.
 * Widok „rozpad” (`widok: rozpad`): jądro startowe (`jadro`, np. "Ra-226") i przyciski „rozpad α”, „rozpad β⁻”,
 *   „emisja γ”. Każde jądro ulega tylko swojej prawdziwej przemianie (tabela ROZPADY: szereg uranowo-radowy
 *   ²³⁸U → … → ²²⁶Ra → … → ²⁰⁶Pb, ¹⁴C, ³H, ¹³⁷Cs, ¹³¹I; boczne, bardzo rzadkie gałęzie pominięte). Po rozpadach β⁻
 *   oznaczonych `gamma` jądro pochodne jest wzbudzone (gwiazdka w zapisie) i najpierw wysyła foton γ.
 *   α: 2 protony i 2 neutrony z brzegu odlatują jako ⁴₂He, krążek się domyka; β⁻: jeden neutron zmienia się
 *   w proton i wylatuje elektron (antyneutrina nie rysujemy); γ: wylatuje foton, nukleony zostają.
 *   Pod jądrem równanie reakcji i sprawdzenie sum indeksów – wszystko liczone z modelu.
 *
 * Elementy (id → YAML `parts`): "proton", "neutron", "liczniki", "zapis", "izotopy", "czastka", "przemiany".
 * Stan (`params` / `state` / `controls`):
 *   widok       – "rozpad" | "izotopy"
 *   pierwiastek – "wodor" | "wegiel" | "uran" (widok izotopy)
 *   izotop      – numer wybranego izotopu od 0 (ustawia krok; kliknięcie w scenie jest lokalne)
 *   jadro       – jądro startowe widoku rozpad: "Ra-226" | "C-14" | "Cs-137" | "H-3" | "U-238" | "I-131"
 *   wykonane    – ile przemian scena wykonuje sama przy wejściu w krok (kolejne prawdziwe przemiany jądra)
 *   podswietl   – "p" | "n" | "" – wyróżnij protony albo neutrony (drugie bledną)
 * Przemiany wykonane przyciskami są lokalne – wracają do ustawień kroku przy zmianie kroku albo jądra.
 * Model nie zachowuje skali: duże jądra są rysowane mniejszymi kulkami, cząstka α, elektron i foton są powiększone.
 */
import { useMemo, type ReactNode } from "react";
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import { F, FONT, clamp, lerp, useElementSize, viewWidth } from "./svg-wspolne";
import {
  Guzik,
  J,
  Kulka,
  Nuklid,
  R_KULKI,
  Rownanie,
  STYL_GUZIKA,
  falka,
  faza,
  miejsca,
  mieszaj,
  nazwa,
  nuklid,
  promienJadra,
  symbol,
  szerNuklidu,
  typyNukleonow,
  useNaEkranie,
  useRun,
  useStanKroku,
  zaokraglij,
  type Czlon,
  type Pt,
} from "./rozpad-jadra-wspolne";

const H = 440;
const CZAS = 2.1;

type Typ = "alfa" | "beta" | "gamma";

/** Prawdziwe przemiany jąder używanych w lekcji (główne gałęzie). `gamma` – jądro pochodne zwykle powstaje wzbudzone. */
const ROZPADY: Record<string, { typ: "alfa" | "beta"; gamma?: boolean }> = {
  "H-3": { typ: "beta" },
  "C-14": { typ: "beta" },
  "I-131": { typ: "beta", gamma: true },
  "Cs-137": { typ: "beta", gamma: true },
  "U-238": { typ: "alfa" },
  "Th-234": { typ: "beta" },
  "Pa-234": { typ: "beta" },
  "U-234": { typ: "alfa" },
  "Th-230": { typ: "alfa" },
  "Ra-226": { typ: "alfa" },
  "Rn-222": { typ: "alfa" },
  "Po-218": { typ: "alfa" },
  "Pb-214": { typ: "beta", gamma: true },
  "Bi-214": { typ: "beta", gamma: true },
  "Po-214": { typ: "alfa" },
  "Pb-210": { typ: "beta" },
  "Bi-210": { typ: "beta" },
  "Po-210": { typ: "alfa" },
};

const IZOTOPY: Record<string, { Z: number; lista: { A: number; nazwa: string; trwaly: boolean }[] }> = {
  wodor: {
    Z: 1,
    lista: [
      { A: 1, nazwa: "prot", trwaly: true },
      { A: 2, nazwa: "deuter", trwaly: true },
      { A: 3, nazwa: "tryt", trwaly: false },
    ],
  },
  wegiel: {
    Z: 6,
    lista: [
      { A: 12, nazwa: "węgiel-12", trwaly: true },
      { A: 13, nazwa: "węgiel-13", trwaly: true },
      { A: 14, nazwa: "węgiel-14", trwaly: false },
    ],
  },
  uran: {
    Z: 92,
    lista: [
      { A: 235, nazwa: "uran-235", trwaly: false },
      { A: 238, nazwa: "uran-238", trwaly: false },
    ],
  },
};

const klucz = (Z: number, A: number) => `${symbol(Z)}-${A}`;
const NAZWY_TYPOW: Record<Typ, string> = { alfa: "rozpad α", beta: "rozpad β⁻", gamma: "emisja γ" };
/** celownik: „ulega rozpadowi α” */
const CZEMU: Record<Typ, string> = { alfa: "rozpadowi α", beta: "rozpadowi β⁻", gamma: "emisji γ" };

function odm(n: number, [jeden, kilka, wiele]: [string, string, string]): string {
  if (n === 1) return `${n} ${jeden}`;
  const j = n % 10;
  const dz = Math.floor(n / 10) % 10;
  return `${n} ${j >= 2 && j <= 4 && dz !== 1 ? kilka : wiele}`;
}
const PROTONY: [string, string, string] = ["proton", "protony", "protonów"];
const NEUTRONY: [string, string, string] = ["neutron", "neutrony", "neutronów"];

interface Nk {
  id: number;
  p: boolean;
  slot: number;
}
interface Etap {
  Z: number;
  A: number;
  /** jądro wzbudzone – czeka na emisję fotonu γ */
  wzb: boolean;
  nk: Nk[];
  /** przemiana, która doprowadziła do tego etapu */
  typ?: Typ;
  /** id czterech nukleonów cząstki α */
  alfa?: number[];
  /** id neutronu, który zmienił się w proton */
  zmieniony?: number;
}

/** Jaka przemiana czeka jądro w danym stanie (null – jądro trwałe albo spoza tabeli). */
function mozliwa(Z: number, A: number, wzb: boolean): Typ | null {
  if (wzb) return "gamma";
  return ROZPADY[klucz(Z, A)]?.typ ?? null;
}

/** Kolejne prawdziwe przemiany jądra startowego (najwyżej `ile`). */
function auto(Z0: number, A0: number, ile: number): Typ[] {
  const out: Typ[] = [];
  let Z = Z0;
  let A = A0;
  let wzb = false;
  for (let i = 0; i < ile; i++) {
    const m = mozliwa(Z, A, wzb);
    if (!m) break;
    out.push(m);
    if (m === "gamma") wzb = false;
    else {
      wzb = !!ROZPADY[klucz(Z, A)]?.gamma;
      if (m === "alfa") {
        Z -= 2;
        A -= 4;
      } else Z += 1;
    }
  }
  return out;
}

/** Stany jądra (które nukleony, na których miejscach) po kolejnych przemianach. */
function buduj(Z0: number, A0: number, typy: Typ[], d: number): { pts: Pt[]; etapy: Etap[] } {
  const pts = miejsca(A0, d);
  const R = promienJadra(A0, d);
  let cur: Etap = { Z: Z0, A: A0, wzb: false, nk: typyNukleonow(Z0, A0).map((p, i) => ({ id: i, p, slot: i })) };
  const etapy = [cur];
  const odl = (n: Nk, c: Pt) => (pts[n.slot]!.x - c.x) ** 2 + (pts[n.slot]!.y - c.y) ** 2;
  for (const typ of typy) {
    if (mozliwa(cur.Z, cur.A, cur.wzb) !== typ) break;
    if (typ === "gamma") {
      cur = { Z: cur.Z, A: cur.A, wzb: false, nk: cur.nk, typ };
    } else if (typ === "beta") {
      // neutron z prawego brzegu (żeby elektron miał wolną drogę)
      const cel = { x: R * 0.82, y: -R * 0.3 };
      const kandydaci = cur.nk.filter((n) => !n.p).sort((a, b) => odl(a, cel) - odl(b, cel));
      const n0 = kandydaci[0];
      if (!n0) break;
      cur = {
        Z: cur.Z + 1,
        A: cur.A,
        wzb: !!ROZPADY[klucz(cur.Z, cur.A)]?.gamma,
        nk: cur.nk.map((n) => (n.id === n0.id ? { ...n, p: true } : n)),
        typ,
        zmieniony: n0.id,
      };
    } else {
      // 2 protony i 2 neutrony najbliższe prawemu brzegowi krążka
      const cel = { x: R, y: 0 };
      const wg = [...cur.nk].sort((a, b) => odl(a, cel) - odl(b, cel));
      const wybrane = [...wg.filter((n) => n.p).slice(0, 2), ...wg.filter((n) => !n.p).slice(0, 2)];
      if (wybrane.length < 4) break;
      const ids = wybrane.map((n) => n.id);
      const zostaja = cur.nk.filter((n) => !ids.includes(n.id));
      const slot = new Array<number>(A0).fill(-1);
      for (const n of zostaja) slot[n.id] = n.slot;
      const nowe = zaokraglij(slot, zostaja.length, pts, d);
      cur = { Z: cur.Z - 2, A: cur.A - 4, wzb: false, nk: zostaja.map((n) => ({ ...n, slot: nowe[n.id]! })), typ, alfa: ids };
    }
    etapy.push(cur);
  }
  return { pts, etapy };
}

export default function RozpadJadra() {
  const scene = useScene();
  const widok = String(useSceneValue("widok", "rozpad"));
  const izo = widok === "izotopy";
  const pierw = String(useSceneValue("pierwiastek", "wegiel"));
  const izotopIn = Math.round(Number(useSceneValue("izotop", 0)) || 0);
  const jadroIn = String(useSceneValue("jadro", "Ra-226"));
  const wykonane = Math.max(0, Math.round(Number(useSceneValue("wykonane", 0)) || 0));
  const podswietl = String(useSceneValue("podswietl", ""));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 720);
  const narrow = W < 580;
  const naEkranie = useNaEkranie(svgRef);

  const grupa = IZOTOPY[pierw] ?? IZOTOPY.wegiel!;
  const [wyb, setWyb] = useStanKroku(`${pierw}|${izotopIn}|${scene.step}`, () => clamp(izotopIn, 0, grupa.lista.length - 1));
  const start = izo ? { Z: grupa.Z, A: grupa.lista[Math.min(wyb, grupa.lista.length - 1)]!.A } : (nuklid(jadroIn) ?? { Z: 88, A: 226 });
  const [lok, setLok] = useStanKroku<{ typy: Typ[]; msg: string }>(`${jadroIn}|${wykonane}|${scene.step}|${widok}`, () => ({
    typy: izo ? [] : auto(start.Z, start.A, wykonane),
    msg: "",
  }));

  /* ── układ ── */
  const fs = narrow ? 17 : 15;
  const fsL = narrow ? 21 : 20;
  const cx = Math.round(W * (narrow ? 0.29 : 0.27));
  const cy = narrow ? (izo ? 118 : 128) : izo ? 130 : 142;
  const Rmax = narrow ? (izo ? 84 : 92) : izo ? 100 : 112;
  const d = Math.min(start.A <= 4 ? 40 : narrow ? 30 : 34, Rmax / promienJadra(start.A, 1));
  const r = R_KULKI * d;

  const typyKey = lok.typy.join(",");
  const { pts, etapy } = useMemo(() => buduj(start.Z, start.A, lok.typy, d), [start.Z, start.A, typyKey, d]); // eslint-disable-line react-hooks/exhaustive-deps
  const k = etapy.length - 1;
  const etap = etapy[k]!;
  const poprz = k > 0 ? etapy[k - 1]! : null;
  const t = useRun(`${start.Z}-${start.A}|${k}|${scene.step}|${widok}`, CZAS, scene.motion > 0 && k > 0, naEkranie);
  const tt = k > 0 ? t : CZAS;
  const poZmianie = tt >= 1.0;
  const pokaz = poprz && !poZmianie ? poprz : etap;

  /* ── nukleony ── */
  const P: Pt = narrow ? { x: W - 84, y: 198 } : { x: cx + Rmax + 66, y: cy + 14 };
  const rA = clamp(r, 7.5, 11);
  const offA = miejsca(4, rA * 2.15);
  const slotTeraz = new Map(etap.nk.map((n) => [n.id, n.slot]));
  const ruch = smooth(faza(tt, 0.85, 1.6));
  const lot = smooth(faza(tt, 0.2, 1.45));
  const prot: ReactNode[] = [];
  const neut: ReactNode[] = [];
  const czastka: ReactNode[] = [];
  let pA = 0;
  let nA = 0;
  let miejsceZmiany: Pt | null = null;
  for (const n of (poprz ?? etap).nk) {
    const a = pts[n.slot]!;
    if (etap.alfa?.includes(n.id)) {
      const o = offA[n.p ? (pA++ ? 2 : 0) : nA++ ? 3 : 1]!;
      czastka.push(<Kulka key={n.id} x={lerp(cx + a.x, P.x + o.x, lot)} y={lerp(cy + a.y, P.y + o.y, lot)} r={lerp(r, rA, lot)} p={n.p} ring={tt < 0.45 ? F.accent : undefined} />);
      continue;
    }
    const b = pts[slotTeraz.get(n.id) ?? n.slot]!;
    const x = cx + lerp(a.x, b.x, ruch);
    const y = cy + lerp(a.y, b.y, ruch);
    if (etap.zmieniony === n.id) {
      miejsceZmiany = { x, y };
      const f = faza(tt, 0.35, 0.95);
      if (f >= 1) prot.push(<Kulka key={n.id} x={x} y={y} r={r} p ring={F.accent} />);
      else neut.push(<circle key={n.id} cx={x} cy={y} r={r} fill={mieszaj(J.neutron, J.proton, f)} stroke={F.accent} strokeWidth={Math.max(1.6, r * 0.22)} />);
      continue;
    }
    if (n.p) prot.push(<Kulka key={n.id} x={x} y={y} r={r} p />);
    else neut.push(<Kulka key={n.id} x={x} y={y} r={r} p={false} />);
  }
  const Rj = promienJadra(pokaz.A, d);
  const ax = Math.max(24, cx - Rj - 28);

  // elektron β⁻ i foton γ
  if (etap.typ === "beta" && miejsceZmiany && tt >= 0.55) {
    const f = smooth(faza(tt, 0.55, 1.6));
    const ex = lerp(miejsceZmiany.x, P.x, f);
    const ey = lerp(miejsceZmiany.y, P.y, f);
    czastka.push(
      <g key="e">
        <line x1={miejsceZmiany.x} y1={miejsceZmiany.y} x2={ex} y2={ey} stroke={J.elektron} strokeWidth={2} strokeDasharray="3 5" opacity={0.5 * (1 - faza(tt, 1.6, CZAS))} />
        <circle cx={ex} cy={ey} r={8} fill={J.elektron} stroke={J.kontur} strokeWidth={1} />
        <path d={`M${ex - 4},${ey} H${ex + 4}`} stroke={J.kontur} strokeWidth={2} strokeLinecap="round" />
      </g>,
    );
  }
  if (etap.typ === "gamma") {
    const S = { x: cx + Rj + 6, y: cy };
    const L = Math.hypot(P.x + 22 - S.x, P.y - S.y);
    const ux = (P.x + 22 - S.x) / L;
    const uy = (P.y - S.y) / L;
    const glowa = lerp(0, L, faza(tt, 0.25, 1.3));
    const ogon = Math.max(0, glowa - 46);
    if (glowa > 4)
      czastka.push(
        <g key="g" pointerEvents="none">
          <path d={falka(S.x + ux * ogon, S.y + uy * ogon, S.x + ux * (glowa - 7), S.y + uy * (glowa - 7), 4.5, 13)} fill="none" stroke={J.gamma} strokeWidth={2.6} strokeLinecap="round" />
          <path
            d={`M${S.x + ux * glowa},${S.y + uy * glowa} L${S.x + ux * (glowa - 9) - uy * 5},${S.y + uy * (glowa - 9) + ux * 5} L${S.x + ux * (glowa - 9) + uy * 5},${S.y + uy * (glowa - 9) - ux * 5} Z`}
            fill={J.gamma}
          />
        </g>,
      );
  }
  const wzbudzenie = etap.typ === "gamma" && poprz?.wzb ? 1 - faza(tt, 0.2, 0.9) : etap.wzb ? (k > 0 ? faza(tt, 1.0, 1.5) : 1) : 0;

  /* ── liczniki ── */
  const lx = narrow ? W - 156 : W - 198;
  const ly = narrow ? 34 : 46;
  const pitch = narrow ? 46 : 50;
  const dZ = poprz && poZmianie ? etap.Z - poprz.Z : null;
  const dA = poprz && poZmianie ? etap.A - poprz.A : null;
  const dN = dZ !== null && dA !== null ? dA - dZ : null;
  const zmiana = (v: number | null) => (v === null ? "" : v === 0 ? "±0" : v > 0 ? `+${v}` : `−${-v}`);
  const wiersze: { znak: string; v: number; opis: string; d: number | null; kolory: string[]; on: boolean }[] = [
    { znak: "Z", v: pokaz.Z, opis: "protony", d: dZ, kolory: [J.proton], on: podswietl !== "n" },
    { znak: "N", v: pokaz.A - pokaz.Z, opis: "neutrony", d: dN, kolory: [J.neutron], on: podswietl !== "p" },
    { znak: "A", v: pokaz.A, opis: "razem nukleonów", d: dA, kolory: [J.proton, J.neutron], on: podswietl === "" },
  ];

  /* ── zapis: symbol albo równanie przemiany ── */
  const eqY = narrow ? 270 : 302;
  const eqFs = narrow ? 27 : 30;
  const sym = (e: Etap) => symbol(e.Z) + (e.wzb ? "*" : "");
  let czlony: Czlon[] = [];
  let sumy: string[] = [];
  if (poprz && etap.typ) {
    const lewa: Czlon = { k: "n", A: poprz.A, Z: poprz.Z, sym: sym(poprz) };
    const prawa: Czlon = { k: "n", A: etap.A, Z: etap.Z, sym: sym(etap) };
    if (etap.typ === "alfa") {
      czlony = [lewa, { k: "t", s: "→" }, prawa, { k: "t", s: "+" }, { k: "n", A: 4, Z: 2, sym: "He" }];
      sumy = [`nukleony (góra): ${poprz.A} = ${etap.A} + 4`, `ładunek (dół): ${poprz.Z} = ${etap.Z} + 2`];
    } else if (etap.typ === "beta") {
      czlony = [lewa, { k: "t", s: "→" }, prawa, { k: "t", s: "+" }, { k: "n", A: 0, Z: -1, sym: "e", fill: J.elektron }];
      sumy = [`nukleony (góra): ${poprz.A} = ${etap.A} + 0`, `ładunek (dół): ${poprz.Z} = ${etap.Z} + (−1)`];
    } else {
      czlony = [lewa, { k: "t", s: "→" }, prawa, { k: "t", s: "+" }, { k: "t", s: "γ", fill: J.gamma, waga: 700 }];
      sumy = ["A i Z bez zmian –", "ten sam pierwiastek i ten sam izotop"];
    }
  }
  const eqOp = poprz ? faza(tt, 1.0, 1.4) : 1;
  const Ne = etap.A - etap.Z;

  /* ── przyciski przemian ── */
  const czeka = mozliwa(etap.Z, etap.A, etap.wzb);
  const nz = `${nazwa(etap.Z)}-${etap.A}`;
  const Nz = nz.charAt(0).toUpperCase() + nz.slice(1);
  const wskazowka = etap.wzb ? "Jądro wzbudzone – wyśle foton γ." : czeka ? `${Nz} ulega ${CZEMU[czeka]}.` : `${Nz} to jądro trwałe – nie rozpada się.`;
  const klik = (typ: Typ) => () => {
    if (czeka === typ) setLok({ typy: [...lok.typy.slice(0, k), typ], msg: "" });
    else if (etap.wzb) setLok({ ...lok, msg: "Najpierw emisja γ – jądro jest wzbudzone." });
    else if (typ === "gamma") setLok({ ...lok, msg: "Bez wzbudzenia jądro nie wyśle fotonu γ." });
    else setLok({ ...lok, msg: czeka ? `To jądro ulega ${CZEMU[czeka]}, nie ${CZEMU[typ]}.` : "To jądro jest trwałe – nie rozpada się." });
  };
  const policzone = poprz && !poZmianie ? k - 1 : k; // bieżąca przemiana liczy się dopiero, gdy się dokona
  const ile = (typ: Typ) => lok.typy.slice(0, policzone).filter((x) => x === typ).length;
  const bilans = [ile("alfa") ? `${ile("alfa")} × α` : "", ile("beta") ? `${ile("beta")} × β⁻` : "", ile("gamma") ? `${ile("gamma")} × γ` : ""].filter(Boolean).join(", ");
  const by = narrow ? 330 : 350;
  const bh = narrow ? 52 : 42;
  const gap = 8;
  const bwR = narrow ? 54 : 60;
  const bw = Math.min(150, (W - 24 - bwR - 3 * gap) / 3);
  const bx0 = (W - (3 * bw + bwR + 3 * gap)) / 2;
  const KOLORY_TYPOW: Record<Typ, string> = { alfa: J.proton, beta: J.elektron, gamma: J.gamma };

  /* ── izotopy: rząd do wyboru ── */
  const n = grupa.lista.length;
  const chY = narrow ? 270 : 292;
  const chH = narrow ? 116 : 118;
  const chW = Math.min(190, (W - 24 - gap * (n - 1)) / n);
  const chX0 = (W - (n * chW + gap * (n - 1))) / 2;
  const wybrany = grupa.lista[Math.min(wyb, n - 1)]!;
  const zy = narrow ? 208 : 228;

  const etykietaCzastki = etap.typ === "alfa" ? "cząstka α" : etap.typ === "beta" ? "elektron" : etap.typ === "gamma" ? "foton γ" : "";

  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Jądro ${nz}: ${odm(etap.Z, PROTONY)}, ${odm(Ne, NEUTRONY)}, liczba masowa ${etap.A}.${etap.typ ? ` Ostatnia przemiana: ${NAZWY_TYPOW[etap.typ]}.` : ""}`}
    >
      <style>{STYL_GUZIKA}</style>

      {/* jądro */}
      {wzbudzenie > 0 && (
        <g opacity={wzbudzenie} pointerEvents="none">
          <circle cx={cx} cy={cy} r={Rj + 7} fill="none" stroke={J.gamma} strokeWidth={2.4} strokeDasharray="3 7" strokeLinecap="round" />
          <text x={cx} y={cy - Rj - 14} textAnchor="middle" fontSize={fs} fontWeight={600} fill={J.gamma} fontFamily={FONT}>
            jądro wzbudzone
          </text>
        </g>
      )}
      <SvgPart id="neutron" anchor={[ax, cy + 26]}>
        <g opacity={podswietl === "p" ? 0.22 : 1}>{neut}</g>
      </SvgPart>
      <SvgPart id="proton" anchor={[ax, cy - 26]}>
        <g opacity={podswietl === "n" ? 0.22 : 1}>{prot}</g>
      </SvgPart>

      {/* wyrzucona cząstka */}
      {czastka.length > 0 && (
        <SvgPart id="czastka" anchor={[P.x + 34, P.y - 26]}>
          {czastka}
          {etykietaCzastki && (
            <text x={P.x} y={P.y + (etap.typ === "alfa" ? rA * 2.2 + 20 : 30)} textAnchor="middle" fontSize={fs} fill={F.muted} fontFamily={FONT} opacity={faza(tt, 1.3, 1.7)}>
              {etykietaCzastki}
            </text>
          )}
        </SvgPart>
      )}

      {/* liczniki Z, N, A */}
      <SvgPart id="liczniki" anchor={[W - 24, ly - 6]}>
        <rect x={lx - 8} y={ly - 26} width={W - lx} height={pitch * 3 + 6} fill="transparent" />
        {wiersze.map((w, i) => {
          const y = ly + i * pitch;
          const tekst = `${w.znak} = ${w.v}`;
          return (
            <g key={w.znak} opacity={w.on ? 1 : 0.4} fontFamily={FONT}>
              {w.kolory.map((c, j) => (
                <circle key={j} cx={lx + 7 + j * 9} cy={y - 7} r={6} fill={c} stroke={J.kontur} strokeWidth={1} />
              ))}
              <text x={lx + (w.kolory.length > 1 ? 32 : 22)} y={y} fontSize={fsL} fontWeight={700} fill={F.text} style={{ fontVariantNumeric: "tabular-nums" }}>
                {tekst}
              </text>
              {w.d !== null && (
                <text x={lx + (w.kolory.length > 1 ? 32 : 22) + tekst.length * fsL * 0.6 + 6} y={y} fontSize={fs} fontWeight={700} fill={F.accent}>
                  {zmiana(w.d)}
                </text>
              )}
              <text x={lx + 1} y={y + 19} fontSize={fs - 0.5} fill={F.muted}>
                {w.opis}
              </text>
            </g>
          );
        })}
      </SvgPart>

      {izo ? (
        <>
          {/* zapis wybranego izotopu */}
          <SvgPart id="zapis" anchor={[W - 24, zy + 32]}>
            <rect x={lx - 8} y={zy - 36} width={W - lx} height={88} fill="transparent" />
            <Nuklid x={lx} y={zy} A={etap.A} Z={etap.Z} sym={symbol(etap.Z)} fs={narrow ? 36 : 38} />
            <text x={lx} y={zy + 25} fontSize={fs} fontWeight={600} fill={F.text} fontFamily={FONT}>
              {wybrany.nazwa}
            </text>
            <text x={lx} y={zy + 46} fontSize={fs - 0.5} fill={wybrany.trwaly ? F.muted : J.gamma} fontFamily={FONT}>
              {wybrany.trwaly ? "jądro trwałe" : "promieniotwórczy"}
            </text>
          </SvgPart>
          <SvgPart id="izotopy" anchor={[chX0 + n * chW + gap * (n - 1) - 18, chY + 18]}>
            {grupa.lista.map((iz, i) => {
              const x = chX0 + i * (chW + gap);
              const dm = iz.A <= 4 ? 13 : Math.min(11, 27 / promienJadra(iz.A, 1));
              const mp = miejsca(iz.A, dm);
              const mt = typyNukleonow(grupa.Z, iz.A);
              const on = i === wyb;
              const fsN = narrow ? 22 : 23;
              const sw = szerNuklidu(iz.A, grupa.Z, symbol(grupa.Z), fsN);
              return (
                <g
                  key={iz.A}
                  className="jg-btn"
                  role="button"
                  tabIndex={0}
                  aria-label={iz.nazwa}
                  aria-pressed={on}
                  onClick={(e) => {
                    e.stopPropagation();
                    setWyb(i);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setWyb(i);
                    }
                  }}
                >
                  <rect x={x} y={chY} width={chW} height={chH} rx={14} fill={on ? F.accent : F.text} fillOpacity={on ? 0.1 : 0.04} stroke={on ? F.accent : F.line} strokeWidth={on ? 2.2 : 1.2} />
                  <g pointerEvents="none">
                    {mp.map((q, j) => (
                      <circle key={j} cx={x + chW / 2 + q.x} cy={chY + 36 + q.y} r={dm * R_KULKI} fill={mt[j] ? J.proton : J.neutron} stroke={J.kontur} strokeWidth={dm > 6 ? 0.8 : 0.3} />
                    ))}
                    <Nuklid x={x + chW / 2 - sw / 2} y={chY + 88} A={iz.A} Z={grupa.Z} sym={symbol(grupa.Z)} fs={fsN} />
                    <text x={x + chW / 2} y={chY + 108} textAnchor="middle" fontSize={fs - 0.5} fill={iz.trwaly ? F.muted : J.gamma} fontFamily={FONT}>
                      {iz.trwaly ? "trwały" : "nietrwały"}
                    </text>
                  </g>
                </g>
              );
            })}
            <text x={W / 2} y={chY + chH + (narrow ? 28 : 24)} textAnchor="middle" fontSize={fs - 0.5} fill={F.muted} fontFamily={FONT}>
              {`Każdy ma ${odm(grupa.Z, PROTONY)} – różnią się liczbą neutronów.`}
            </text>
          </SvgPart>
        </>
      ) : (
        <>
          {/* równanie przemiany albo sam zapis jądra */}
          <SvgPart id="zapis" anchor={[W - 24, eqY - 34]}>
            <rect x={12} y={eqY - 30} width={W - 24} height={narrow ? 82 : 58} fill="transparent" />
            {poprz && etap.typ ? (
              <g opacity={eqOp}>
                <Rownanie cx={W / 2} y={eqY} fs={eqFs} czlony={czlony} maxW={W - 28} />
                {narrow ? (
                  sumy.map((s, i) => (
                    <text key={i} x={W / 2} y={eqY + 28 + i * 21} textAnchor="middle" fontSize={fs - 0.5} fill={F.muted} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
                      {s}
                    </text>
                  ))
                ) : (
                  <text x={W / 2} y={eqY + 30} textAnchor="middle" fontSize={fs} fill={F.muted} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
                    {etap.typ === "gamma" ? sumy.join(" ") : sumy.join("   ·   ")}
                  </text>
                )}
              </g>
            ) : (
              <>
                <Rownanie cx={W / 2} y={eqY} fs={eqFs + 4} czlony={[{ k: "n", A: etap.A, Z: etap.Z, sym: sym(etap) }]} />
                <text x={W / 2} y={eqY + (narrow ? 32 : 30)} textAnchor="middle" fontSize={fs} fill={F.muted} fontFamily={FONT}>
                  {`${nz}: ${odm(etap.Z, PROTONY)} + ${odm(Ne, NEUTRONY)}`}
                </text>
              </>
            )}
          </SvgPart>
          <SvgPart id="przemiany" anchor={[bx0 + 14, by - 14]}>
            {(["alfa", "beta", "gamma"] as Typ[]).map((typ, i) => (
              <Guzik key={typ} x={bx0 + i * (bw + gap)} y={by} w={bw} h={bh} label={NAZWY_TYPOW[typ]} onClick={klik(typ)} kolor={KOLORY_TYPOW[typ]} wyl={czeka !== typ} fs={narrow ? 17 : 16} />
            ))}
            <Guzik x={bx0 + 3 * (bw + gap)} y={by} w={bwR} h={bh} label="↺" opis="od nowa" onClick={() => setLok({ typy: [], msg: "" })} kolor={F.muted} wyl={k === 0} fs={narrow ? 21 : 19} />
            <text x={W / 2} y={by + bh + 22} textAnchor="middle" fontSize={fs - 0.5} fill={lok.msg ? F.plus : F.muted} fontFamily={FONT}>
              {lok.msg || (poprz && !poZmianie && etap.typ ? `${NAZWY_TYPOW[etap.typ]}…` : wskazowka)}
            </text>
            {bilans && (
              <text x={W / 2} y={by + bh + 43} textAnchor="middle" fontSize={fs - 0.5} fill={F.text} fontFamily={FONT}>
                {`Wykonane przemiany: ${bilans}`}
              </text>
            )}
          </SvgPart>
        </>
      )}
    </SvgStage>
  );
}
