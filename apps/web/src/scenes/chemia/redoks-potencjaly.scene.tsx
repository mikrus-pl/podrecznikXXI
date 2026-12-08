// zespół: c2b
/**
 * Szereg potencjałów standardowych E° (SVG, bez three.js) – chemia LO, zakres rozszerzony, kl. II:
 * lekcje „Bilans elektronowo-jonowy… i przewidywanie kierunku reakcji redoks” oraz „Ogniwa galwaniczne… SEM”.
 *
 * Z lewej pionowa oś E° (od −2,5 V do +1,6 V, w skali) z parami z tablicy w lekcji; dwie wybrane pary są podpisane,
 * odcinek osi między nimi świeci akcentem (to jest ΔE° albo SEM°). Kolory: forma, która oddaje elektrony
 * (utlenianie) – różowa, forma, która je przyjmuje (redukcja) – niebieska.
 * Dwa tryby (`tryb`):
 *  "kierunek" – `utl`: para, której forma utleniona ma być utleniaczem; `red`: para, której forma zredukowana ma być
 *     reduktorem. Z prawej bilans elektronów: k₁ drobin utleniacza przyjmuje po n₁ e⁻, k₂ drobin reduktora oddaje po
 *     n₂ e⁻, k₁·n₁ = k₂·n₂ = NWW(n₁, n₂). Pod spodem równania połówkowe z mnożnikami, równanie sumaryczne
 *     (po skróceniu H⁺ i H₂O), ΔE° = E°(utl) − E°(red) i werdykt: > 0 zachodzi, < 0 zachodzi reakcja odwrotna.
 *     Potencjałów nie mnożymy przez współczynniki – mnożniki dotyczą tylko równań.
 *  "ogniwo"   – `p1`, `p2`: dwa półogniwa; anodą (−) jest to o niższym E°. Z prawej szkic ogniwa: elektrody
 *     (metal albo Pt), przewód z woltomierzem (SEM°), strzałka elektronów od anody do katody, klucz elektrolityczny:
 *     kationy ku katodzie, aniony ku anodzie. Pod spodem schemat IUPAC, równania elektrodowe, równanie sumaryczne
 *     i SEM° = E°(katody) − E°(anody).
 *
 * Elementy (id → YAML `parts`): "os", "elektrony" (kierunek), "ogniwo" (ogniwo), "rownania".
 * Stan (`params` / `state` / `controls`):
 *   tryb ("kierunek") – "kierunek" | "ogniwo"
 *   utl ("ag"), red ("cu") – kierunek; p1 ("zn"), p2 ("cu") – ogniwo. Pary: "mg" "al" "zn" "fe" "ni" "h" "cu" "i"
 *       "fe3" "ag" "br" "cr2o7" "cl" "mno4" (wartości E° z lekcji).
 */
import { SvgPart, SvgStage, useSceneValue } from "../kit";
import { Rownanie, Tekst } from "./stracanie-osadow-wspolne";
import { C, MONO, Zlewka, fmt, kolorPierwiastka } from "./svg-wspolne";

const VB = "0 0 600 600";
const UTL = C.plus; // oddaje elektrony
const RED = C.minus; // przyjmuje elektrony

type Sk = [number, string];
interface Para {
  e0: number;
  n: number;
  ox: Sk;
  red: Sk;
  /** dodatkowe drobiny przy formie utlenionej (H⁺) i zredukowanej (H₂O) */
  oxX?: Sk[];
  redX?: Sk[];
  etyk: string[];
  /** elektroda półogniwa I rodzaju (symbol metalu); null – platyna */
  metal: string | null;
  /** zapis półogniwa po stronie katody (od roztworu do elektrody); dla anody kolejność odwrotna */
  kat: string[];
  /** barwa roztworu w szkicu ogniwa */
  barwa?: string;
  gaz?: boolean;
}

const PARY: Record<string, Para> = {
  mg: { e0: -2.37, n: 2, ox: [1, "Mg^2+"], red: [1, "Mg"], etyk: ["Mg^2+", "/", "Mg"], metal: "Mg", kat: ["Mg^2+", "|", "Mg"] },
  al: { e0: -1.66, n: 3, ox: [1, "Al^3+"], red: [1, "Al"], etyk: ["Al^3+", "/", "Al"], metal: "Al", kat: ["Al^3+", "|", "Al"] },
  zn: { e0: -0.76, n: 2, ox: [1, "Zn^2+"], red: [1, "Zn"], etyk: ["Zn^2+", "/", "Zn"], metal: "Zn", kat: ["Zn^2+", "|", "Zn"] },
  fe: { e0: -0.44, n: 2, ox: [1, "Fe^2+"], red: [1, "Fe"], etyk: ["Fe^2+", "/", "Fe"], metal: "Fe", kat: ["Fe^2+", "|", "Fe"] },
  ni: { e0: -0.25, n: 2, ox: [1, "Ni^2+"], red: [1, "Ni"], etyk: ["Ni^2+", "/", "Ni"], metal: "Ni", kat: ["Ni^2+", "|", "Ni"], barwa: "rgba(80,190,120,0.25)" },
  h: { e0: 0, n: 2, ox: [2, "H^+"], red: [1, "H2"], etyk: ["2H^+", "/", "H2"], metal: null, kat: ["H^+", "|", "H2", "|", "Pt"], gaz: true },
  cu: { e0: 0.34, n: 2, ox: [1, "Cu^2+"], red: [1, "Cu"], etyk: ["Cu^2+", "/", "Cu"], metal: "Cu", kat: ["Cu^2+", "|", "Cu"], barwa: "rgba(63,143,230,0.42)" },
  i: { e0: 0.54, n: 2, ox: [1, "I2"], red: [2, "I^-"], etyk: ["I2", "/", "2I^-"], metal: null, kat: ["I2", ",", "I^-", "|", "Pt"], barwa: "rgba(150,90,40,0.35)" },
  fe3: { e0: 0.77, n: 1, ox: [1, "Fe^3+"], red: [1, "Fe^2+"], etyk: ["Fe^3+", "/", "Fe^2+"], metal: null, kat: ["Fe^3+", ",", "Fe^2+", "|", "Pt"], barwa: "rgba(201,141,44,0.35)" },
  ag: { e0: 0.8, n: 1, ox: [1, "Ag^+"], red: [1, "Ag"], etyk: ["Ag^+", "/", "Ag"], metal: "Ag", kat: ["Ag^+", "|", "Ag"] },
  br: { e0: 1.07, n: 2, ox: [1, "Br2"], red: [2, "Br^-"], etyk: ["Br2", "/", "2Br^-"], metal: null, kat: ["Br2", ",", "Br^-", "|", "Pt"], barwa: "rgba(200,110,40,0.4)" },
  cr2o7: {
    e0: 1.33,
    n: 6,
    ox: [1, "Cr2O7^2-"],
    red: [2, "Cr^3+"],
    oxX: [[14, "H^+"]],
    redX: [[7, "H2O"]],
    etyk: ["Cr2O7^2-", "/", "Cr^3+"],
    metal: null,
    kat: ["Cr2O7^2-", ",", "Cr^3+", ",", "H^+", "|", "Pt"],
    barwa: "rgba(232,131,42,0.45)",
  },
  cl: { e0: 1.36, n: 2, ox: [1, "Cl2"], red: [2, "Cl^-"], etyk: ["Cl2", "/", "2Cl^-"], metal: null, kat: ["Cl^-", "|", "Cl2", "|", "Pt"], gaz: true },
  mno4: {
    e0: 1.51,
    n: 5,
    ox: [1, "MnO4^-"],
    red: [1, "Mn^2+"],
    oxX: [[8, "H^+"]],
    redX: [[4, "H2O"]],
    etyk: ["MnO4^-", "/", "Mn^2+"],
    metal: null,
    kat: ["MnO4^-", ",", "Mn^2+", ",", "H^+", "|", "Pt"],
    barwa: "rgba(144,70,200,0.5)",
  },
};

/* ───────────────────────── rachunek ───────────────────────── */

const nwd = (a: number, b: number): number => (b === 0 ? a : nwd(b, a % b));
const nww = (a: number, b: number) => (a * b) / nwd(a, b);
const zKoef = (k: number, s: string) => (k > 1 ? `${k}${s}` : s);
const plus = (lista: string[]) => lista.flatMap((t, i) => (i ? ["+", t] : [t]));
const eTok = (n: number) => (n > 1 ? `${n}e^-` : "e^-");

/** redukcja pary: ox + (H⁺) + ne⁻ → red + (H₂O) */
function redukcja(p: Para): string[] {
  return [...plus([zKoef(p.ox[0], p.ox[1]), ...(p.oxX ?? []).map(([k, s]) => zKoef(k, s)), eTok(p.n)]), "→", ...plus([zKoef(p.red[0], p.red[1]), ...(p.redX ?? []).map(([k, s]) => zKoef(k, s))])];
}
/** utlenianie pary: red + (H₂O) → ox + (H⁺) + ne⁻ */
function utlenianie(p: Para): string[] {
  return [...plus([zKoef(p.red[0], p.red[1]), ...(p.redX ?? []).map(([k, s]) => zKoef(k, s))]), "→", ...plus([zKoef(p.ox[0], p.ox[1]), ...(p.oxX ?? []).map(([k, s]) => zKoef(k, s)), eTok(p.n)])];
}

/** Równanie sumaryczne: utleniacz z pary `o` (k₁ razy), reduktor z pary `r` (k₂ razy); wspólne drobiny skrócone. */
function suma(o: Para, r: Para): { t: string[]; k1: number; k2: number; L: number } {
  const L = nww(o.n, r.n);
  const k1 = L / o.n;
  const k2 = L / r.n;
  const lewa = new Map<string, number>();
  const prawa = new Map<string, number>();
  const dodaj = (m: Map<string, number>, [k, s]: Sk, x: number) => m.set(s, (m.get(s) ?? 0) + k * x);
  dodaj(lewa, o.ox, k1);
  (o.oxX ?? []).forEach((d) => dodaj(lewa, d, k1));
  dodaj(lewa, r.red, k2);
  (r.redX ?? []).forEach((d) => dodaj(lewa, d, k2));
  dodaj(prawa, o.red, k1);
  (o.redX ?? []).forEach((d) => dodaj(prawa, d, k1));
  dodaj(prawa, r.ox, k2);
  (r.oxX ?? []).forEach((d) => dodaj(prawa, d, k2));
  for (const [s, k] of [...lewa]) {
    const kp = prawa.get(s);
    if (kp === undefined) continue;
    const m = Math.min(k, kp);
    lewa.set(s, k - m);
    prawa.set(s, kp - m);
  }
  const zapis = (m: Map<string, number>) => [...m].filter(([, k]) => k > 0).map(([s, k]) => zKoef(k, s));
  return { t: [...plus(zapis(lewa)), "→", ...plus(zapis(prawa))], k1, k2, L };
}

const V = (e: number) => `${e > 0 ? "+" : e < 0 ? "−" : ""}${fmt(Math.abs(e), 2)} V`;
/** wartość do odejmowania: ujemna w nawiasie, dodatnia bez znaku */
const Vnaw = (e: number) => (e < 0 ? `(${V(e)})` : `${fmt(e, 2)} V`);
/** pierwszy wyraz różnicy: bez plusa */
const V1 = (e: number) => (e < 0 ? V(e) : `${fmt(e, 2)} V`);

/* ───────────────────────── oś E° ───────────────────────── */

const AX = 74;
const EMAX = 1.6;
const EMIN = -2.5;
const YT = 50;
const YB = 336;
const yE = (e: number) => YT + ((EMAX - e) / (EMAX - EMIN)) * (YB - YT);

function Os({ gora, dol, kolGora, kolDol, pusta = false }: { gora: Para; dol: Para; kolGora: string; kolDol: string; pusta?: boolean }) {
  // podpisy dwóch par – rozsunięte, gdy leżą blisko siebie
  let yg = yE(gora.e0);
  let yd = yE(dol.e0);
  const MIN = 66;
  if (yd - yg < MIN) {
    const sr = (yg + yd) / 2;
    yg = sr - MIN / 2;
    yd = sr + MIN / 2;
  }
  if (yg < YT + 4) {
    yd += YT + 4 - yg;
    yg = YT + 4;
  }
  if (yd > YB - 10) {
    yg -= yd - (YB - 10);
    yd = YB - 10;
  }
  const podpis = (p: Para, y: number, kol: string, key: string) => (
    <g key={key} pointerEvents="none">
      <line x1={AX + 8} y1={yE(p.e0)} x2={AX + 22} y2={y - 8} stroke={kol} strokeWidth={1.6} />
      <Rownanie x={AX + 26} y={y} t={p.etyk} size={25} color={kol} weight={700} anchor="start" />
      <Tekst x={AX + 26} y={y + 28} size={23} color={C.muted}>
        {`E° = ${V(p.e0)}`}
      </Tekst>
    </g>
  );
  return (
    <g>
      <line x1={AX} y1={YT - 10} x2={AX} y2={YB + 10} stroke={C.muted} strokeWidth={2} />
      {[1.5, 1, 0.5, 0, -0.5, -1, -1.5, -2, -2.5].map((e) => (
        <g key={e} pointerEvents="none">
          {/* kreska i liczba odsunięte w lewo: wybrane pary mają na osi kropki r = 7, które inaczej zakrywają kreskę
              i dotykają liczby */}
          <line x1={AX - 13} y1={yE(e)} x2={AX - 2} y2={yE(e)} stroke={C.muted} strokeWidth={1.4} />
          <Tekst x={AX - 18} y={yE(e) + 8} size={22} color={e === 0 ? C.text : C.dim} anchor="end">
            {e === 0 ? "0 V" : `${e > 0 ? "+" : "−"}${fmt(Math.abs(e), 1)}`}
          </Tekst>
        </g>
      ))}
      {Object.values(PARY).map((p, i) => (
        <circle key={i} cx={AX} cy={yE(p.e0)} r={3.6} fill={C.dim} />
      ))}
      {!pusta && (
        <>
          <line x1={AX} y1={yE(gora.e0)} x2={AX} y2={yE(dol.e0)} stroke={C.accent} strokeWidth={6} strokeLinecap="round" />
          <circle cx={AX} cy={yE(gora.e0)} r={7} fill={kolGora} stroke={C.ink} strokeWidth={2} />
          <circle cx={AX} cy={yE(dol.e0)} r={7} fill={kolDol} stroke={C.ink} strokeWidth={2} />
          {podpis(gora, yg, kolGora, "g")}
          {podpis(dol, yd, kolDol, "d")}
        </>
      )}
    </g>
  );
}

/* ───────────────────────── tryb „kierunek” ───────────────────────── */

function Elektrony({ o, r, k1, k2, L, zachodzi }: { o: Para; r: Para; k1: number; k2: number; L: number; zachodzi: boolean }) {
  const kol = Math.min(10, L);
  const rzedy = Math.ceil(L / kol);
  const kropki = Array.from({ length: L }, (_, i) => {
    const rz = Math.floor(i / kol);
    const c = i % kol;
    const wRz = rz === rzedy - 1 ? L - rz * kol : kol;
    return <circle key={i} cx={445 - ((wRz - 1) * 24) / 2 + c * 24} cy={208 - ((rzedy - 1) * 22) / 2 + rz * 22} r={8} fill={C.elektron} stroke={C.ink} strokeWidth={1.2} />;
  });
  return (
    <g pointerEvents="none" opacity={zachodzi ? 1 : 0.55}>
      <Tekst x={322} y={66} size={24} color={RED} weight={600}>
        przyjmuje elektrony
      </Tekst>
      <Rownanie x={322} y={104} t={[`${k1} ×`, zKoef(o.ox[0], o.ox[1])]} size={28} color={RED} weight={700} anchor="start" />
      <Rownanie x={322} y={140} t={[`${k1} · ${o.n}e^-`, "=", `${L}e^-`]} size={24} color={C.text} anchor="start" />
      {kropki}
      <path d="M586,300 L586,96" stroke={C.elektron} strokeWidth={3} strokeDasharray={zachodzi ? undefined : "7 7"} />
      <path d="M577,104 L586,84 L595,104 Z" fill={C.elektron} />
      <Rownanie x={322} y={276} t={[`${k2} · ${r.n}e^-`, "=", `${L}e^-`]} size={24} color={C.text} anchor="start" />
      <Rownanie x={322} y={314} t={[`${k2} ×`, zKoef(r.red[0], r.red[1])]} size={28} color={UTL} weight={700} anchor="start" />
      <Tekst x={322} y={348} size={24} color={UTL} weight={600}>
        oddaje elektrony
      </Tekst>
    </g>
  );
}

function Kierunek() {
  const uId = String(useSceneValue("utl", "ag"));
  const rId = String(useSceneValue("red", "cu"));
  const o = PARY[uId] ?? PARY.ag!;
  const r = PARY[rId] ?? PARY.cu!;
  const ta = uId === rId;
  const dE = o.e0 - r.e0;
  const zachodzi = dE > 0;
  const s = suma(o, r);
  const gora = o.e0 >= r.e0 ? o : r;
  const dol = gora === o ? r : o;
  return (
    <SvgStage viewBox={VB} role="img" aria-label={`Utleniacz z pary o E° ${V(o.e0)}, reduktor z pary o E° ${V(r.e0)}: ΔE° = ${V(dE)}.`}>
      <SvgPart id="os" anchor={[AX, YT - 24]}>
        <rect x={0} y={YT - 30} width={312} height={YB - YT + 60} fill="transparent" />
        <Os gora={gora} dol={dol} kolGora={gora === o ? RED : UTL} kolDol={dol === o ? RED : UTL} pusta={ta} />
      </SvgPart>
      {!ta && (
        <SvgPart id="elektrony" anchor={[560, 60]}>
          <rect x={314} y={40} width={280} height={320} fill="transparent" />
          <Elektrony o={o} r={r} k1={s.k1} k2={s.k2} L={s.L} zachodzi={zachodzi} />
        </SvgPart>
      )}
      <SvgPart id="rownania" anchor={[24, 386]}>
        <rect x={10} y={366} width={580} height={232} fill="transparent" />
        <line x1={20} y1={370} x2={580} y2={370} stroke={C.line} strokeWidth={1.2} />
        {ta ? (
          <Tekst x={24} y={410} size={26} color={C.muted}>
            wybierz dwie różne pary
          </Tekst>
        ) : (
          <>
            <Rownanie x={24} y={404} t={[...utlenianie(r), "|", `·${s.k2}`]} size={24} color={UTL} anchor="start" />
            <Rownanie x={24} y={442} t={[...redukcja(o), "|", `·${s.k1}`]} size={24} color={RED} anchor="start" />
            <Rownanie x={24} y={486} t={s.t} size={26} weight={700} color={zachodzi ? C.text : C.dim} anchor="start" skresl={zachodzi ? [] : s.t.map((_, i) => i)} />
            <Tekst x={24} y={530} size={25} color={C.text}>
              {`ΔE° = ${V1(o.e0)} − ${Vnaw(r.e0)} = ${V(dE)}`}
            </Tekst>
            <Tekst x={24} y={570} size={26} weight={700} color={zachodzi ? C.accent : C.plus}>
              {zachodzi ? "ΔE° > 0: reakcja zachodzi samorzutnie" : "ΔE° < 0: zachodzi reakcja odwrotna"}
            </Tekst>
          </>
        )}
      </SvgPart>
    </SvgStage>
  );
}

/* ───────────────────────── tryb „ogniwo” ───────────────────────── */

function Elektroda({ x, p }: { x: number; p: Para }) {
  const kol = p.metal ? kolorPierwiastka(p.metal) : C.metal;
  return (
    <g pointerEvents="none">
      <Zlewka x={x - 52} y={210} w={104} h={112} poziom={0.8} ciecz={p.barwa ?? C.woda} podzialka={false} />
      <rect x={x - 12} y={146} width={24} height={156} rx={3} fill={kol} stroke="rgba(255,255,255,0.5)" strokeWidth={1.2} />
      {p.gaz && [0, 1, 2].map((i) => <circle key={i} cx={x + 18 + (i % 2) * 6} cy={292 - i * 20} r={4.5} fill="rgba(233,233,242,0.18)" stroke="rgba(233,233,242,0.85)" strokeWidth={1.3} />)}
      <Tekst x={x} y={136} size={24} weight={700} color={C.text} anchor="middle">
        {p.metal ?? "Pt"}
      </Tekst>
    </g>
  );
}

function Ogniwo() {
  const aId = String(useSceneValue("p1", "zn"));
  const bId = String(useSceneValue("p2", "cu"));
  const pa = PARY[aId] ?? PARY.zn!;
  const pb = PARY[bId] ?? PARY.cu!;
  const ta = aId === bId;
  const an = pa.e0 <= pb.e0 ? pa : pb; // anoda: niższy E°
  const kt = an === pa ? pb : pa;
  const sem = kt.e0 - an.e0;
  const s = suma(kt, an);
  const schemat = ["(−)", ...[...an.kat].reverse(), "||", ...kt.kat, "(+)"];
  const XA = 382;
  const XK = 532;
  return (
    <SvgStage viewBox={VB} role="img" aria-label={ta ? "Wybierz dwa różne półogniwa." : `Ogniwo: anoda E° ${V(an.e0)}, katoda E° ${V(kt.e0)}, SEM° = ${fmt(sem, 2)} V.`}>
      <SvgPart id="os" anchor={[AX, YT - 24]}>
        <rect x={0} y={YT - 30} width={312} height={YB - YT + 60} fill="transparent" />
        <Os gora={kt} dol={an} kolGora={RED} kolDol={UTL} pusta={ta} />
      </SvgPart>
      {!ta && (
        <SvgPart id="ogniwo" anchor={[580, 210]}>
          <rect x={314} y={40} width={280} height={330} fill="transparent" />
          {/* przewód i woltomierz */}
          <polyline points={`${XA},146 ${XA},86 ${XK},86 ${XK},146`} fill="none" stroke={C.metal} strokeWidth={2.6} />
          <rect x={(XA + XK) / 2 - 50} y={66} width={100} height={40} rx={9} fill={C.ink} stroke={C.accent} strokeWidth={2} />
          <text x={(XA + XK) / 2} y={94} textAnchor="middle" fontSize={23} fontWeight={700} fill={C.accent} fontFamily={MONO} pointerEvents="none">
            {`${fmt(sem, 2)} V`}
          </text>
          <Rownanie x={XA + 6} y={58} t={["e^-", "→"]} size={25} color={C.elektron} weight={700} anchor="start" />
          {/* klucz */}
          <path d={`M${XA + 40},250 L${XA + 40},186 L${XK - 40},186 L${XK - 40},250`} fill="none" stroke={C.szklo} strokeWidth={16} strokeLinejoin="round" />
          <path d={`M${XA + 40},250 L${XA + 40},186 L${XK - 40},186 L${XK - 40},250`} fill="none" stroke="#2a2b45" strokeWidth={11} strokeLinejoin="round" />
          <Rownanie x={(XA + XK) / 2} y={140} t={["K^+", "→"]} size={23} color={C.plus} weight={700} anchor="middle" />
          <Rownanie x={(XA + XK) / 2} y={170} t={["←", "NO3^-"]} size={23} color={C.minus} weight={700} anchor="middle" />
          <Elektroda x={XA} p={an} />
          <Elektroda x={XK} p={kt} />
          <Tekst x={XA} y={352} size={24} weight={700} color={UTL} anchor="middle">
            anoda (−)
          </Tekst>
          <Tekst x={XK} y={352} size={24} weight={700} color={RED} anchor="middle">
            katoda (+)
          </Tekst>
        </SvgPart>
      )}
      <SvgPart id="rownania" anchor={[24, 386]}>
        <rect x={10} y={366} width={580} height={232} fill="transparent" />
        <line x1={20} y1={370} x2={580} y2={370} stroke={C.line} strokeWidth={1.2} />
        {ta ? (
          <Tekst x={24} y={410} size={26} color={C.muted}>
            wybierz dwa różne półogniwa
          </Tekst>
        ) : (
          <>
            <Rownanie x={24} y={404} t={schemat} size={25} weight={700} color={C.accent} anchor="start" />
            <Rownanie x={24} y={444} t={["A(−):", ...utlenianie(an)]} size={24} color={UTL} anchor="start" />
            <Rownanie x={24} y={482} t={["K(+):", ...redukcja(kt)]} size={24} color={RED} anchor="start" />
            <Rownanie x={24} y={524} t={s.t} size={25} weight={600} anchor="start" />
            <Tekst x={24} y={570} size={26} weight={700} color={C.accent}>
              {`SEM° = ${V1(kt.e0)} − ${Vnaw(an.e0)} = ${fmt(sem, 2)} V`}
            </Tekst>
          </>
        )}
      </SvgPart>
    </SvgStage>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function RedoksPotencjaly() {
  const tryb = String(useSceneValue("tryb", "kierunek"));
  return tryb === "ogniwo" ? <Ogniwo /> : <Kierunek />;
}

