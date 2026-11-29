/**
 * Scena SVG: kwasy i wodorotlenki jako modele – budowa i rozpad na jony w wodzie (dysocjacja elektrolityczna).
 *
 * Kwas: model kulkowy cząsteczki (wiązania jak we wzorze strukturalnym z lekcji), ramka wokół reszty kwasowej.
 * Po włączeniu `rozpad` do zlewki „wlewa się” woda, atomy wodoru kwasowego odłączają się (z ładunkiem +, gdy
 * `jony`), a reszta kwasowa zostaje jako anion o ładunku równym liczbie oderwanych wodorów.
 * Wodorotlenek: kation metalu otoczony anionami OH⁻. W wodzie rozpuszczalny wodorotlenek rozpada się na swobodne
 * jony (powstaje zasada); nierozpuszczalny opada na dno jako osad – nie tworzy zasady i nie piszemy równania.
 * Pod zlewką: reszta kwasowa i jej wartościowość / jony, a gdy `rownanie` – równanie dysocjacji z H₂O nad strzałką.
 *
 * Elementy (`parts`): "wodor" (atomy wodoru kwasowego / kationy H⁺), "reszta" (reszta kwasowa / anion),
 *   "metal" (kation metalu), "grupa-oh" (aniony wodorotlenkowe), "woda" (zlewka z wodą), "osad" (nierozpuszczalny
 *   wodorotlenek na dnie), "rownanie" (zapis pod zlewką), "piktogram" (znak substancji żrącej).
 * Klucze stanu:
 *   zwiazek ("hcl") – hcl | hno3 | h2so4 | h2co3 | h3po4 | ch3cooh | naoh | koh | lioh | caoh2 | baoh2 | mgoh2 |
 *                     cuoh2 | feoh3 | aloh3,
 *   rozpad (false)  – związek w wodzie (rozpad na jony albo osad),
 *   jony (true)     – pokazuj ładunki jonów (false: tylko „oderwane atomy wodoru” i reszta kwasowa),
 *   rownanie (true) – pokazuj równanie dysocjacji i nazwy jonów.
 */
import type { ReactElement } from "react";
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { Atom, C, FONT, Wiazanie, Zlewka, promien } from "./svg-wspolne";
import { PiktogramZracy, Rownanie, Zdanie } from "./skala-ph-i-zobojetnianie-wspolne";

const VB = "0 0 600 600";
const CX = 300;
const CY = 258;
const L = 64; // długość wiązania na rysunku
const R0 = 24; // bazowy promień drobin
const DNO = 450; // dno zlewki
const RZYM = ["", "I", "II", "III"];

type A = { el: string; x: number; y: number; kw?: boolean };
type W = [number, number, 1 | 2];

interface Kwas {
  typ: "kwas";
  nazwa: string;
  /** nazwa czystej substancji, gdy inna niż nazwa kwasu (chlorowodór) */
  nazwaBezWody?: string;
  wzor: string;
  wzorBezWody?: string;
  reszta: string;
  anion: string;
  nazwaAnionu: string;
  n: number;
  tlenowy: boolean;
  uwaga?: string;
  zracy?: boolean;
  /** w równaniu najpierw anion (kwas octowy) */
  anionPierwszy?: boolean;
  atomy: A[];
  wiazania: W[];
}

interface Wodorotlenek {
  typ: "wod";
  nazwa: string;
  nazwaZasady?: string;
  wzor: string;
  metal: string;
  n: number;
  /** czy w wodzie powstaje zasada */
  rozp: boolean;
  uwaga?: string;
  zracy?: boolean;
  /** barwa osadu nierozpuszczalnego wodorotlenku */
  osad?: string;
}

const ZWIAZKI: Record<string, Kwas | Wodorotlenek> = {
  hcl: {
    typ: "kwas",
    nazwa: "kwas chlorowodorowy (solny)",
    nazwaBezWody: "chlorowodór (gaz)",
    wzor: "HCl(aq)",
    wzorBezWody: "HCl(g)",
    reszta: "Cl",
    anion: "Cl^-",
    nazwaAnionu: "anion chlorkowy",
    n: 1,
    tlenowy: false,
    zracy: true,
    atomy: [
      { el: "H", x: -0.55, y: 0, kw: true },
      { el: "Cl", x: 0.45, y: 0 },
    ],
    wiazania: [[0, 1, 1]],
  },
  hno3: {
    typ: "kwas",
    nazwa: "kwas azotowy(V)",
    wzor: "HNO3",
    reszta: "NO3",
    anion: "NO3^-",
    nazwaAnionu: "anion azotanowy(V)",
    n: 1,
    tlenowy: true,
    zracy: true,
    atomy: [
      { el: "H", x: -1.7, y: 0, kw: true },
      { el: "O", x: -0.7, y: 0 },
      { el: "N", x: 0.3, y: 0 },
      { el: "O", x: 1.0, y: -0.8 },
      { el: "O", x: 1.0, y: 0.8 },
    ],
    wiazania: [
      [0, 1, 1],
      [1, 2, 1],
      [2, 3, 2],
      [2, 4, 2],
    ],
  },
  h2so4: {
    typ: "kwas",
    nazwa: "kwas siarkowy(VI)",
    wzor: "H2SO4",
    reszta: "SO4",
    anion: "SO4^2-",
    nazwaAnionu: "anion siarczanowy(VI)",
    n: 2,
    tlenowy: true,
    zracy: true,
    atomy: [
      { el: "H", x: -2, y: 0, kw: true },
      { el: "O", x: -1, y: 0 },
      { el: "S", x: 0, y: 0 },
      { el: "O", x: 1, y: 0 },
      { el: "H", x: 2, y: 0, kw: true },
      { el: "O", x: 0, y: -1 },
      { el: "O", x: 0, y: 1 },
    ],
    wiazania: [
      [0, 1, 1],
      [1, 2, 1],
      [2, 3, 1],
      [3, 4, 1],
      [2, 5, 2],
      [2, 6, 2],
    ],
  },
  h2co3: {
    typ: "kwas",
    nazwa: "kwas węglowy",
    wzor: "H2CO3",
    reszta: "CO3",
    anion: "CO3^2-",
    nazwaAnionu: "anion węglanowy",
    n: 2,
    tlenowy: true,
    uwaga: "kwas słaby i nietrwały – dysocjuje tylko część cząsteczek",
    atomy: [
      { el: "H", x: -2, y: 0.25, kw: true },
      { el: "O", x: -1, y: 0.25 },
      { el: "C", x: 0, y: 0.25 },
      { el: "O", x: 1, y: 0.25 },
      { el: "H", x: 2, y: 0.25, kw: true },
      { el: "O", x: 0, y: -0.75 },
    ],
    wiazania: [
      [0, 1, 1],
      [1, 2, 1],
      [2, 3, 1],
      [3, 4, 1],
      [2, 5, 2],
    ],
  },
  h3po4: {
    typ: "kwas",
    nazwa: "kwas fosforowy(V)",
    wzor: "H3PO4",
    reszta: "PO4",
    anion: "PO4^3-",
    nazwaAnionu: "anion fosforanowy(V)",
    n: 3,
    tlenowy: true,
    zracy: true,
    atomy: [
      { el: "H", x: -2, y: -0.5, kw: true },
      { el: "O", x: -1, y: -0.5 },
      { el: "P", x: 0, y: -0.5 },
      { el: "O", x: 1, y: -0.5 },
      { el: "H", x: 2, y: -0.5, kw: true },
      { el: "O", x: 0, y: -1.5 },
      { el: "O", x: 0, y: 0.5 },
      { el: "H", x: 0, y: 1.5, kw: true },
    ],
    wiazania: [
      [0, 1, 1],
      [1, 2, 1],
      [2, 3, 1],
      [3, 4, 1],
      [2, 5, 2],
      [2, 6, 1],
      [6, 7, 1],
    ],
  },
  ch3cooh: {
    typ: "kwas",
    nazwa: "kwas octowy (etanowy)",
    wzor: "CH3COOH",
    reszta: "CH3COO",
    anion: "CH3COO^-",
    nazwaAnionu: "anion octanowy",
    n: 1,
    tlenowy: true,
    anionPierwszy: true,
    uwaga: "kwas słaby – dysocjuje tylko niewielka część cząsteczek",
    atomy: [
      { el: "H", x: -2.1, y: 0 },
      { el: "H", x: -1.1, y: -1 },
      { el: "H", x: -1.1, y: 1 },
      { el: "C", x: -1.1, y: 0 },
      { el: "C", x: -0.1, y: 0 },
      { el: "O", x: 0.6, y: -0.8 },
      { el: "O", x: 0.6, y: 0.8 },
      { el: "H", x: 1.6, y: 0.8, kw: true },
    ],
    wiazania: [
      [0, 3, 1],
      [1, 3, 1],
      [2, 3, 1],
      [3, 4, 1],
      [4, 5, 2],
      [4, 6, 1],
      [6, 7, 1],
    ],
  },
  naoh: { typ: "wod", nazwa: "wodorotlenek sodu", nazwaZasady: "zasada sodowa", wzor: "NaOH", metal: "Na", n: 1, rozp: true, zracy: true, uwaga: "bardzo dobrze rozpuszcza się w wodzie" },
  koh: { typ: "wod", nazwa: "wodorotlenek potasu", nazwaZasady: "zasada potasowa", wzor: "KOH", metal: "K", n: 1, rozp: true, zracy: true, uwaga: "bardzo dobrze rozpuszcza się w wodzie" },
  lioh: { typ: "wod", nazwa: "wodorotlenek litu", nazwaZasady: "zasada litowa", wzor: "LiOH", metal: "Li", n: 1, rozp: true, zracy: true, uwaga: "dobrze rozpuszcza się w wodzie" },
  caoh2: { typ: "wod", nazwa: "wodorotlenek wapnia", nazwaZasady: "zasada wapniowa", wzor: "Ca(OH)2", metal: "Ca", n: 2, rozp: true, zracy: true, uwaga: "słabo rozpuszcza się w wodzie – woda wapienna" },
  baoh2: { typ: "wod", nazwa: "wodorotlenek baru", nazwaZasady: "zasada barowa", wzor: "Ba(OH)2", metal: "Ba", n: 2, rozp: true, zracy: true, uwaga: "rozpuszcza się w wodzie" },
  mgoh2: { typ: "wod", nazwa: "wodorotlenek magnezu", wzor: "Mg(OH)2", metal: "Mg", n: 2, rozp: true, uwaga: "rozpuszcza się tylko w śladowej ilości" },
  cuoh2: { typ: "wod", nazwa: "wodorotlenek miedzi(II)", wzor: "Cu(OH)2", metal: "Cu", n: 2, rozp: false, osad: "#4f8fd6" },
  feoh3: { typ: "wod", nazwa: "wodorotlenek żelaza(III)", wzor: "Fe(OH)3", metal: "Fe", n: 3, rozp: false, osad: "#a8582c" },
  aloh3: { typ: "wod", nazwa: "wodorotlenek glinu", wzor: "Al(OH)3", metal: "Al", n: 3, rozp: false, osad: "#e6e6ea" },
};

/** Znaczek ładunku całej grupy atomów (anion reszty kwasowej). */
function Ladunek({ x, y, n }: { x: number; y: number; n: number }) {
  const znak = `${Math.abs(n) > 1 ? Math.abs(n) : ""}${n > 0 ? "+" : "−"}`;
  const kol = n > 0 ? C.plus : C.minus;
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={16} fill={C.ink} stroke={kol} strokeWidth={2} />
      <text x={x} y={y + 6.5} textAnchor="middle" fontSize={znak.length > 1 ? 17 : 21} fontWeight={700} fill={kol} fontFamily={FONT}>
        {znak}
      </text>
    </g>
  );
}

function ModelKwasu({ k, e, jony }: { k: Kwas; e: number; jony: boolean }) {
  const pos = k.atomy.map((a) => ({ x: CX + a.x * L, y: CY + a.y * L }));
  // atom wodoru kwasowego odsuwa się od atomu, z którym był związany
  const sasiad = (i: number) => {
    const w = k.wiazania.find(([a, b]) => a === i || b === i)!;
    return w[0] === i ? w[1] : w[0];
  };
  const ruch = k.atomy.map((a, i) => {
    if (!a.kw) return pos[i]!;
    const s = pos[sasiad(i)]!;
    const dx = pos[i]!.x - s.x;
    const dy = pos[i]!.y - s.y;
    const d = Math.hypot(dx, dy) || 1;
    const far = 58;
    return { x: pos[i]!.x + (dx / d) * far * e, y: pos[i]!.y + (dy / d) * far * e };
  });
  const stale = k.atomy.map((a, i) => (a.kw ? -1 : i)).filter((i) => i >= 0);
  const kwasowe = k.atomy.map((a, i) => (a.kw ? i : -1)).filter((i) => i >= 0);
  const xs = stale.map((i) => [pos[i]!.x - promien(k.atomy[i]!.el, R0), pos[i]!.x + promien(k.atomy[i]!.el, R0)]).flat();
  const ys = stale.map((i) => [pos[i]!.y - promien(k.atomy[i]!.el, R0), pos[i]!.y + promien(k.atomy[i]!.el, R0)]).flat();
  const bx0 = Math.min(...xs) - 9;
  const bx1 = Math.max(...xs) + 9;
  const by0 = Math.min(...ys) - 9;
  const by1 = Math.max(...ys) + 9;
  const jon = jony && e > 0.5;
  const pierwszyH = ruch[kwasowe[0]!]!;
  return (
    <>
      {/* wiązania wodoru kwasowego – znikają przy rozpadzie */}
      <g opacity={Math.max(0, 1 - 1.6 * e)} pointerEvents="none">
        {k.wiazania
          .filter(([a, b]) => k.atomy[a]!.kw || k.atomy[b]!.kw)
          .map(([a, b, kr], i) => (
            <Wiazanie key={i} x1={ruch[a]!.x} y1={ruch[a]!.y} x2={ruch[b]!.x} y2={ruch[b]!.y} krotnosc={kr} />
          ))}
      </g>
      <SvgPart id="reszta" anchor={[bx1 - 4, by1 + 4]}>
        <rect x={bx0} y={by0} width={bx1 - bx0} height={by1 - by0} rx={18} fill="rgba(200,242,87,0.05)" stroke={C.accent} strokeWidth={2} strokeDasharray="7 6" />
        {k.wiazania
          .filter(([a, b]) => !k.atomy[a]!.kw && !k.atomy[b]!.kw)
          .map(([a, b, kr], i) => (
            <Wiazanie key={i} x1={pos[a]!.x} y1={pos[a]!.y} x2={pos[b]!.x} y2={pos[b]!.y} krotnosc={kr} />
          ))}
        {stale.map((i) => (
          <Atom key={i} x={pos[i]!.x} y={pos[i]!.y} el={k.atomy[i]!.el} r={promien(k.atomy[i]!.el, R0)} />
        ))}
        {jon && <Ladunek x={bx1 - 2} y={by0 + 2} n={-k.n} />}
      </SvgPart>
      <SvgPart id="wodor" anchor={[pierwszyH.x, pierwszyH.y - 44]}>
        {kwasowe.map((i) => (
          <Atom key={i} x={ruch[i]!.x} y={ruch[i]!.y} el="H" r={promien("H", R0)} ladunek={jon ? 1 : undefined} wyroznij />
        ))}
      </SvgPart>
    </>
  );
}

const KIER: Record<number, [number, number][]> = {
  1: [[1, 0]],
  2: [
    [-1, 0],
    [1, 0],
  ],
  3: [
    [-0.87, -0.5],
    [0.87, -0.5],
    [0, 1],
  ],
};

function ModelWodorotlenku({ w, e, jony }: { w: Wodorotlenek; e: number; jony: boolean }) {
  const rM = promien(w.metal, R0);
  const rO = promien("O", R0);
  const rH = promien("H", R0);
  const dol = CY + (w.n === 3 ? rM + 2 * rO + 40 : rM); // najniższy punkt modelu
  const cx = CX - (w.n === 1 ? 36 : 0);
  const opad = w.rozp ? 0 : (DNO - 16 - dol) * e;
  const rozsuw = w.rozp ? 78 * e : 0;
  const cy = CY + opad;
  const grupy = KIER[w.n]!.map(([dx, dy]) => {
    const d0 = rM + rO + 2 + rozsuw;
    return { ox: cx + dx * d0, oy: cy + dy * d0, hx: cx + dx * (d0 + 40), hy: cy + dy * (d0 + 40) };
  });
  return (
    <>
      {!w.rozp && e > 0.02 && (
        <SvgPart id="osad" anchor={[CX + 150, DNO - 26]}>
          <path d={`M${CX - 190},${DNO - 2} Q${CX},${DNO - 2 - 130 * e} ${CX + 190},${DNO - 2} Z`} fill={w.osad ?? C.osad} opacity={0.85 * e} />
        </SvgPart>
      )}
      <SvgPart id="grupa-oh" anchor={[grupy[grupy.length - 1]!.hx + 6, grupy[grupy.length - 1]!.hy - 40]}>
        {grupy.map((g, i) => (
          <g key={i}>
            <Wiazanie x1={g.ox} y1={g.oy} x2={g.hx} y2={g.hy} />
            <Atom x={g.hx} y={g.hy} el="H" r={rH} />
            <Atom x={g.ox} y={g.oy} el="O" r={rO} ladunek={jony ? -1 : undefined} />
          </g>
        ))}
      </SvgPart>
      <SvgPart id="metal" anchor={[cx, cy - rM - 26]}>
        <Atom x={cx} y={cy} el={w.metal} r={rM} ladunek={jony ? w.n : undefined} wyroznij />
      </SvgPart>
    </>
  );
}

export default function Dysocjacja() {
  const scene = useScene();
  const id = String(useSceneValue("zwiazek", "hcl"));
  const z = ZWIAZKI[id] ?? ZWIAZKI.hcl!;
  const rozpad = !!useSceneValue("rozpad", false);
  const jony = !!useSceneValue<boolean>("jony", true);
  const rownanie = !!useSceneValue<boolean>("rownanie", true);
  const [p] = useTween([rozpad ? 1 : 0], 3.2, scene.motion > 0);
  const e = smooth(Math.min(1, Math.max(0, p ?? 0)));
  const wWodzie = e > 0.5;

  let nazwa = z.nazwa;
  let wzor = z.wzor;
  if (z.typ === "kwas") {
    if (!wWodzie && z.nazwaBezWody) nazwa = z.nazwaBezWody;
    if (!wWodzie && z.wzorBezWody) wzor = z.wzorBezWody;
  } else if (wWodzie && z.rozp) {
    if (z.nazwaZasady) nazwa = z.nazwaZasady;
    wzor = `${z.wzor}(aq)`;
  }

  // zapis pod zlewką
  const kation = z.typ === "wod" ? `${z.metal}^${z.n > 1 ? z.n : ""}+` : "H^+";
  const ile = (n: number, s: string) => (n > 1 ? `${n} ${s}` : s);
  let liniaA: ReactElement;
  let liniaB = "";
  let liniaC = "";
  if (z.typ === "kwas") {
    const czesci = z.anionPierwszy ? [z.wzor.replace("(aq)", ""), "->", z.anion, "+", ile(z.n, "H^+")] : [z.wzor.replace("(aq)", ""), "->", ile(z.n, "H^+"), "+", z.anion];
    if (rownanie && wWodzie) {
      liniaA = <Rownanie x={CX} y={500} czesci={czesci} nad="H2O" size={26} />;
      liniaB = `${z.n === 1 ? "kation wodoru" : z.n === 2 ? "dwa kationy wodoru" : "trzy kationy wodoru"} i ${z.nazwaAnionu}`;
    } else {
      liniaA = <Zdanie x={CX} y={500} size={24} color={C.text} czesci={["reszta kwasowa ", { w: z.reszta, kolor: C.accent }, ` – wartościowość ${RZYM[z.n]}`]} />;
      liniaB = wWodzie ? `${z.n === 1 ? "oderwał się 1 atom wodoru" : `oderwały się ${z.n} atomy wodoru`}` : z.tlenowy ? "kwas tlenowy – w reszcie kwasowej jest tlen" : "kwas beztlenowy – w reszcie kwasowej nie ma tlenu";
    }
    liniaC = z.uwaga && wWodzie && rownanie ? z.uwaga : "";
  } else {
    if (wWodzie && !z.rozp) {
      liniaA = <Zdanie x={CX} y={500} size={24} color={C.text} czesci={[{ w: z.wzor, kolor: C.accent }, " nie rozpuszcza się w wodzie – osad"]} />;
      liniaB = "wodorotlenek, ale nie zasada";
      liniaC = rownanie ? "równania dysocjacji nie piszemy" : "";
    } else if (wWodzie && rownanie) {
      liniaA = <Rownanie x={CX} y={500} czesci={[z.wzor, "->", kation, "+", ile(z.n, "OH^-")]} nad="H2O" size={26} />;
      liniaB = `kation metalu i ${z.n === 1 ? "anion wodorotlenkowy" : z.n === 2 ? "dwa aniony wodorotlenkowe" : "trzy aniony wodorotlenkowe"}`;
      liniaC = z.uwaga ?? "";
    } else {
      liniaA = <Zdanie x={CX} y={500} size={24} color={C.text} czesci={["jony: ", { w: kation, kolor: C.accent }, " i ", { w: ile(z.n, "OH^-"), kolor: C.accent }, ` – metal ma wartościowość ${RZYM[z.n]}`]} />;
      liniaB = wWodzie ? `jony pływają swobodnie – to ${z.nazwaZasady ? "zasada" : "roztwór o odczynie zasadowym"}` : "ciało stałe o budowie jonowej";
      liniaC = wWodzie ? (z.uwaga ?? "") : "";
    }
  }

  return (
    <SvgStage viewBox={VB} role="img" aria-label={`${nazwa}: model ${rozpad ? "w wodzie" : "budowy"}.`}>
      <text x={CX} y={40} textAnchor="middle" fontSize={25} fontWeight={700} fill={C.text} fontFamily={FONT} pointerEvents="none">
        {nazwa}
      </text>
      <Zdanie x={CX} y={82} czesci={[{ w: wzor, kolor: C.accent }]} size={28} />
      {z.zracy && (
        <SvgPart id="piktogram">
          <PiktogramZracy x={548} y={46} r={26} />
          <text x={574} y={98} textAnchor="end" fontSize={21} fill={C.muted} fontFamily={FONT}>
            żrące
          </text>
        </SvgPart>
      )}

      <SvgPart id="woda" anchor={[66, 150]}>
        <g opacity={e}>
          <Zlewka x={40} y={108} w={520} h={DNO - 108} poziom={0.94} />
          <text x={60} y={DNO - 16} fontSize={21} fill={C.minus} fontFamily={FONT} opacity={0.9}>
            woda
          </text>
        </g>
        {/* pusta zlewka – sam obrys */}
        <g opacity={(1 - e) * 0.45}>
          <Zlewka x={40} y={108} w={520} h={DNO - 108} poziom={0} ciecz="none" brzeg="none" podzialka={false} />
        </g>
      </SvgPart>

      {z.typ === "kwas" ? <ModelKwasu k={z} e={e} jony={jony} /> : <ModelWodorotlenku w={z} e={e} jony={jony} />}

      <SvgPart id="rownanie" anchor={[36, 492]}>
        <rect x={20} y={466} width={560} height={48} rx={12} fill="transparent" />
        {liniaA}
      </SvgPart>
      <text x={CX} y={540} textAnchor="middle" fontSize={22} fill={C.muted} fontFamily={FONT} pointerEvents="none">
        {liniaB}
      </text>
      <text x={CX} y={574} textAnchor="middle" fontSize={21} fill={C.dim} fontFamily={FONT} pointerEvents="none">
        {liniaC}
      </text>
    </SvgStage>
  );
}
