// zespół: c3a
/**
 * Metal w kwasie nieutleniającym i utleniającym – produkty, barwy i pasywacja (SVG, bez three.js) – chemia LO kl. 3
 * (rozszerzona), lekcje `reakcje-metali-z-kwasami-i-redukcja-mno4-cr2o7`
 * i `metale-grup-1-2-glin-pasywacja-i-wiazanie-metaliczne`.
 *
 * Z lewej probówka: metal (Cu, Ag, Fe, Al) wpada do kwasu (HCl, rozcieńczony HNO₃, stężony HNO₃, stężony H₂SO₄),
 * na zimno albo na gorąco (`grzanie` – palnik pod probówką). Po każdej zmianie ok. 2,6 s przebiegu, potem obraz stoi:
 * pęcherzyki, barwa roztworu (Cu²⁺ niebieski, Fe²⁺ bladozielony, Fe³⁺ żółtobrunatny, Ag⁺ i Al³⁺ bezbarwne) i gaz:
 * H₂, SO₂ i NO bezbarwne, NO₂ brunatny; NO brunatnieje dopiero u wylotu, w kontakcie z tlenem (2NO + O₂ → 2NO₂).
 * Z prawej „drabina” stopni utlenienia na wspólnej skali: metal 0 → +I / +II / +III (oddaje elektrony) i pierwiastek,
 * który je przyjmuje: H (+I → 0) w HCl, N (+V → +IV w NO₂ ze stężonego, +V → +II w NO z rozcieńczonego),
 * S (+VI → +IV w SO₂). Fe i Al w zimnym stężonym HNO₃ i H₂SO₄ – pasywacja: zamiast drabiny zbliżenie powierzchni
 * z warstewką tlenku, od której odbijają się drobiny kwasu; po ogrzaniu warstewka znika i metal reaguje.
 * Cu i Ag w HCl – brak reakcji (H⁺ to za słaby utleniacz); w zimnym stężonym H₂SO₄ reakcja praktycznie nie zachodzi.
 * Produkty i równania jak w tabeli „Mapa produktów” z lekcji. Liczba pęcherzyków i tempo – umowne.
 *
 * Elementy (id → YAML `parts`): "probowka", "gaz", "drabina", "warstewka", "rownanie".
 * Stan (`controls` / `state` / `params`):
 *   metal    ("Cu")        – "Cu" | "Ag" | "Fe" | "Al",
 *   kwas     ("hno3-stez") – "hcl" | "hno3-rozc" | "hno3-stez" | "h2so4-stez",
 *   grzanie  (false)       – ogrzewanie probówki (palnik),
 *   rownanie (true)        – czy pod rysunkiem widać równanie reakcji (false – gdy krok pyta o produkty).
 */
import { useId, type ReactElement } from "react";
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import { useRun } from "../fizyka/rozpad-jadra-wspolne";
import { Babelek, Rown, ulamek } from "./ogniwo-volty-i-daniella-wspolne";
import { Plomien, Probowka, WnetrzeProbowki } from "./gazy-powietrza-lab-wspolne";
import { Rownanie, Zdanie } from "./skala-ph-i-zobojetnianie-wspolne";
import { Atom, C, FONT, clamp, kolorPierwiastka, lerp, losowe } from "./svg-wspolne";

const W = 480;
const H = 520;
const DUR = 2.6;
const T_WPADA = 0.6;

type Metal = "Cu" | "Ag" | "Fe" | "Al";
type Kwas = "hcl" | "hno3-rozc" | "hno3-stez" | "h2so4-stez";
type Gaz = "H2" | "NO" | "NO2" | "SO2";
type Typ = "reakcja" | "pasywacja" | "brak";
type Kawalek = string | { w: string; kolor?: string };

/* ───────────────────────── dane z lekcji ───────────────────────── */

const RZYMSKIE = ["0", "+I", "+II", "+III", "+IV", "+V", "+VI"];

/** Poziomy metalu na drabinie: stopień → wzór drobiny. */
const POZIOMY_METALU: Record<Metal, [number, string][]> = {
  Cu: [
    [0, "Cu"],
    [2, "Cu^2+"],
  ],
  Ag: [
    [0, "Ag"],
    [1, "Ag^+"],
  ],
  Fe: [
    [0, "Fe"],
    [2, "Fe^2+"],
    [3, "Fe^3+"],
  ],
  Al: [
    [0, "Al"],
    [3, "Al^3+"],
  ],
};

/** Pierwiastek, który przyjmuje elektrony, i jego poziomy. */
const UTLENIACZ: Record<Kwas, { el: string; poziomy: [number, string][]; od: number; do: number; gaz: Gaz }> = {
  hcl: {
    el: "H",
    poziomy: [
      [1, "H^+"],
      [0, "H2"],
    ],
    od: 1,
    do: 0,
    gaz: "H2",
  },
  "hno3-rozc": {
    el: "N",
    poziomy: [
      [5, "HNO3"],
      [4, "NO2"],
      [2, "NO"],
    ],
    od: 5,
    do: 2,
    gaz: "NO",
  },
  "hno3-stez": {
    el: "N",
    poziomy: [
      [5, "HNO3"],
      [4, "NO2"],
      [2, "NO"],
    ],
    od: 5,
    do: 4,
    gaz: "NO2",
  },
  "h2so4-stez": {
    el: "S",
    poziomy: [
      [6, "H2SO4"],
      [4, "SO2"],
    ],
    od: 6,
    do: 4,
    gaz: "SO2",
  },
};

const NAZWA_KWASU: Record<Kwas, Kawalek[]> = {
  hcl: ["kwas solny ", { w: "HCl" }],
  "hno3-rozc": ["rozcieńczony ", { w: "HNO3" }],
  "hno3-stez": ["stężony ", { w: "HNO3" }],
  "h2so4-stez": ["stężony ", { w: "H2SO4" }],
};

const BARWA_JONU: Record<string, { kolor: string | null; nazwa: string }> = {
  "Cu^2+": { kolor: "#3f8fe0", nazwa: "niebieski" },
  "Fe^2+": { kolor: "#9fd6a0", nazwa: "bladozielony" },
  "Fe^3+": { kolor: "#d9a441", nazwa: "żółtobrunatny" },
  "Ag^+": { kolor: null, nazwa: "bezbarwny" },
  "Al^3+": { kolor: null, nazwa: "bezbarwny" },
};

const BRUNATNY = "#b0532a";

interface Wynik {
  typ: Typ;
  /** stopień utlenienia metalu po reakcji (dla „brak” – ten, do którego by doszło) */
  st: number;
  jon: string;
  czesci?: string[];
  nad?: string;
  stan: Kawalek[];
}

function wynik(m: Metal, k: Kwas, gor: boolean): Wynik {
  const st = m === "Cu" ? 2 : m === "Ag" ? 1 : m === "Al" ? 3 : k === "hcl" ? 2 : 3;
  const jon = POZIOMY_METALU[m].find(([s]) => s === st)![1];
  const gaz = UTLENIACZ[k].gaz;
  const reakcja = (czesci: string[], nad?: string): Wynik => ({ typ: "reakcja", st, jon, czesci, nad, stan: ["roztwarza się, wydziela się ", { w: gaz }] });
  const pasywacja: Wynik = { typ: "pasywacja", st, jon, stan: ["pasywacja: warstewka tlenku"] };
  if (k === "hcl") {
    if (m === "Cu" || m === "Ag") return { typ: "brak", st, jon, stan: [{ w: "H^+" }, " nie utlenia tego metalu"] };
    return m === "Fe" ? reakcja(["Fe", "+", "2 HCl", "->", "FeCl2", "+", "H2↑"]) : reakcja(["2 Al", "+", "6 HCl", "->", "2 AlCl3", "+", "3 H2↑"]);
  }
  if (k === "hno3-rozc") {
    if (m === "Cu") return reakcja(["3 Cu", "+", "8 HNO3", "->", "3 Cu(NO3)2", "+", "2 NO↑", "+", "4 H2O"]);
    if (m === "Ag") return reakcja(["3 Ag", "+", "4 HNO3", "->", "3 AgNO3", "+", "NO↑", "+", "2 H2O"]);
    return reakcja([m, "+", "4 HNO3", "->", `${m}(NO3)3`, "+", "NO↑", "+", "2 H2O"]);
  }
  if (k === "hno3-stez") {
    if (m === "Cu") return reakcja(["Cu", "+", "4 HNO3", "->", "Cu(NO3)2", "+", "2 NO2↑", "+", "2 H2O"]);
    if (m === "Ag") return reakcja(["Ag", "+", "2 HNO3", "->", "AgNO3", "+", "NO2↑", "+", "H2O"]);
    if (!gor) return pasywacja;
    return reakcja([m, "+", "6 HNO3", "->", `${m}(NO3)3`, "+", "3 NO2↑", "+", "3 H2O"], "T");
  }
  // stężony H₂SO₄
  if (m === "Cu" || m === "Ag") {
    if (!gor) return { typ: "brak", st, jon, stan: ["na zimno reakcja prawie nie zachodzi"] };
    return m === "Cu" ? reakcja(["Cu", "+", "2 H2SO4", "->", "CuSO4", "+", "SO2↑", "+", "2 H2O"], "T") : reakcja(["2 Ag", "+", "2 H2SO4", "->", "Ag2SO4", "+", "SO2↑", "+", "2 H2O"], "T");
  }
  if (!gor) return pasywacja;
  return reakcja([`2 ${m}`, "+", "6 H2SO4", "->", `${m}2(SO4)3`, "+", "3 SO2↑", "+", "6 H2O"], "T");
}

/* ───────────────────────── geometria ───────────────────────── */

const TX = 96; // oś probówki
const TR = 30;
const T_WYLOT = 126;
const T_DNO = 400;
const LUSTRO = 262;

const Y0 = 400; // poziom „0” drabiny
const DY = 44;
const yPoz = (st: number) => Y0 - st * DY;
const KOL_M = 246;
const KOL_U = 392;

/* ───────────────────────── rysunki ───────────────────────── */

function Strzalka({ x, y1, y2, kolor, przerywana }: { x: number; y1: number; y2: number; kolor: string; przerywana: boolean }) {
  const dir = y2 > y1 ? 1 : -1;
  const yk = y2 - dir * 12;
  return (
    <g pointerEvents="none">
      <line x1={x} y1={y1 + dir * 9} x2={x} y2={yk} stroke={kolor} strokeWidth={4} strokeLinecap="round" strokeDasharray={przerywana ? "3 8" : undefined} />
      <path d={`M${x - 8},${yk - dir * 2} L${x},${yk + dir * 9} L${x + 8},${yk - dir * 2}`} fill="none" stroke={kolor} strokeWidth={3.6} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

/** Kolumna drabiny: oś, poziomy (rzymska liczba z lewej, drobina z prawej), strzałka od → do. */
function Kolumna({ x, poziomy, od, doPoz, kolor, reaguje, naglowek }: { x: number; poziomy: [number, string][]; od: number; doPoz: number; kolor: string; reaguje: boolean; naglowek: string }) {
  const st = poziomy.map(([s]) => s);
  const lo = Math.min(...st);
  const hi = Math.max(...st);
  return (
    <g>
      <text x={x} y={yPoz(6) - 30} textAnchor="middle" fontSize={22} fontWeight={600} fill={C.muted} fontFamily={FONT} pointerEvents="none">
        {naglowek}
      </text>
      <line x1={x} y1={yPoz(lo) + 14} x2={x} y2={yPoz(hi) - 14} stroke={C.line} strokeWidth={8} strokeLinecap="round" />
      {poziomy.map(([s, wzor]) => {
        const wazny = s === od || s === doPoz;
        return (
          <g key={s} opacity={wazny ? 1 : 0.5}>
            <text x={x - 16} y={yPoz(s) + 8} textAnchor="end" fontSize={22} fontWeight={700} fill={wazny ? C.text : C.muted} fontFamily={FONT} pointerEvents="none">
              {RZYMSKIE[s]}
            </text>
            <Zdanie x={x + 15} y={yPoz(s) + 8} czesci={[{ w: wzor, kolor: wazny ? C.text : C.muted }]} size={23} anchor="start" />
            <circle cx={x} cy={yPoz(s)} r={6} fill={s === doPoz && reaguje ? kolor : C.ink} stroke={wazny ? kolor : C.dim} strokeWidth={2.4} />
          </g>
        );
      })}
      <Strzalka x={x} y1={yPoz(od)} y2={yPoz(doPoz)} kolor={reaguje ? kolor : C.dim} przerywana={!reaguje} />
    </g>
  );
}

/** Drobina kwasu do zbliżenia: atom centralny (N albo S) z atomami tlenu. */
function Reszta({ x, y, el }: { x: number; y: number; el: "N" | "S" }) {
  const n = el === "N" ? 3 : 4;
  const out: ReactElement[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    out.push(<Atom key={i} x={x + Math.cos(a) * 12} y={y + Math.sin(a) * 12} el="O" r={7} podpis={false} />);
  }
  return (
    <g pointerEvents="none">
      {out}
      <Atom x={x} y={y} el={el} r={9} podpis={false} />
    </g>
  );
}

/** Zbliżenie powierzchni metalu z warstewką tlenku – drobiny kwasu podchodzą i odbijają się. */
function Zblizenie({ metal, kwas, p, t }: { metal: Metal; kwas: Kwas; p: number; t: number }) {
  const clip = useId();
  const cx = 352;
  const cy = 258;
  const R = 112;
  const yW = cy + 14; // warstewka
  const el = kwas === "h2so4-stez" ? "S" : "N";
  const drobiny: [number, number, number][] = [
    [cx - 70, cy - 58, 0],
    [cx - 18, cy - 84, 0.4],
    [cx + 34, cy - 50, 0.75],
    [cx + 82, cy - 74, 0.2],
  ];
  return (
    <g>
      <clipPath id={clip}>
        <circle cx={cx} cy={cy} r={R - 3} />
      </clipPath>
      <circle cx={cx} cy={cy} r={R} fill="rgba(13,12,24,0.92)" />
      <g clipPath={`url(#${clip})`}>
        <rect x={cx - R} y={cy - R} width={2 * R} height={R + 2} fill={C.woda} />
        {[0, 1, 2].map((r) =>
          Array.from({ length: 8 }, (_, i) => <Atom key={`${r}-${i}`} x={cx - R + 8 + i * 34 + (r % 2) * 17} y={yW + 38 + r * 32} el={metal} r={16} podpis={r === 0 && i % 3 === 1} />),
        )}
        <g opacity={p}>
          <rect x={cx - R} y={yW - 15} width={2 * R} height={30} fill="rgba(200,242,87,0.08)" />
          {Array.from({ length: 12 }, (_, i) => {
            const x = cx - R + 6 + i * 20;
            return i % 2 ? <Atom key={i} x={x} y={yW} el="O" r={9} podpis={false} /> : <Atom key={i} x={x} y={yW} el={metal} r={8} podpis={false} />;
          })}
          <line x1={cx - R} y1={yW - 15} x2={cx + R} y2={yW - 15} stroke={C.accent} strokeWidth={2.5} />
          <line x1={cx - R} y1={yW + 15} x2={cx + R} y2={yW + 15} stroke={C.accent} strokeWidth={2.5} />
        </g>
        {drobiny.map(([x, y, faza], i) => {
          // podejście do warstewki i odbicie (podczas przebiegu); po końcu – drobiny stoją nad warstewką
          const u = ulamek(t * 0.55 + faza);
          const q = 1 - Math.abs(1 - 2 * u);
          const yy = lerp(y, yW - 30, smooth(q) * clamp((yW - 30 - y) / 90, 0, 1));
          return <Reszta key={i} x={x} y={yy} el={el} />;
        })}
      </g>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={C.szklo} strokeWidth={4} />
      <Zdanie x={cx} y={cy + R + 30} czesci={metal === "Al" ? ["szczelna warstewka ", { w: "Al2O3", kolor: C.accent }] : ["szczelna warstewka tlenków żelaza"]} size={22} color={C.accent} />
    </g>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function MetaleKwasyUtleniajace() {
  const scene = useScene();
  const mRaw = String(useSceneValue<string>("metal", "Cu"));
  const metal: Metal = mRaw === "Ag" || mRaw === "Fe" || mRaw === "Al" ? mRaw : "Cu";
  const kRaw = String(useSceneValue<string>("kwas", "hno3-stez"));
  const kwas: Kwas = kRaw === "hcl" || kRaw === "hno3-rozc" || kRaw === "h2so4-stez" ? kRaw : "hno3-stez";
  const grzanie = Boolean(useSceneValue<boolean>("grzanie", false));
  const pokazRownanie = Boolean(useSceneValue<boolean>("rownanie", true));
  const t = useRun(`${metal}|${kwas}|${grzanie}|${scene.step}`, DUR, scene.motion > 0);

  const w = wynik(metal, kwas, grzanie);
  const u = UTLENIACZ[kwas];
  const reaguje = w.typ === "reakcja";
  const tau = t - T_WPADA;
  const p = smooth(clamp(tau / (DUR - T_WPADA), 0, 1)); // postęp reakcji 0–1
  const gaz = u.gaz;

  /* metal: spada do kwasu, potem (gdy reaguje) maleje */
  const yMetal = lerp(T_WYLOT - 30, T_DNO - 18, smooth(clamp(t / T_WPADA, 0, 1)));
  const rozm = reaguje ? 1 - 0.3 * p : 1;
  const mw = 36 * rozm;
  const mh = 16 * rozm;

  /* pęcherzyki */
  const babelki: ReactElement[] = [];
  if (reaguje && tau > 0) {
    const rnd = losowe(metal.length * 17 + kwas.length * 5 + (grzanie ? 3 : 0));
    const n = grzanie ? 16 : 12;
    for (let i = 0; i < n; i++) {
      const phi = rnd();
      const xo = (rnd() * 2 - 1) * (TR * 0.55);
      const br = 2.6 + rnd() * 3;
      const s = (grzanie ? 1.15 : 0.8) * (0.75 + rnd() * 0.5);
      const uu = tau * s + phi;
      if ((Math.floor(uu) - phi) / s < 0) continue;
      const f = ulamek(uu);
      babelki.push(<Babelek key={i} x={TX + xo * (0.5 + 0.5 * f)} y={lerp(T_DNO - 22, LUSTRO + 4, f)} r={br} opacity={f > 0.85 ? (1 - f) / 0.15 : 1} />);
    }
  }

  /* barwa roztworu */
  const barwa = BARWA_JONU[w.jon] ?? { kolor: null, nazwa: "bezbarwny" };
  const brunatnyWSrodku = reaguje && gaz === "NO2";
  const brunatnyUWylotu = reaguje && (gaz === "NO2" || gaz === "NO");

  /* obserwacja pod równaniem */
  const obs: Kawalek[] = !reaguje
    ? ["brak pęcherzyków, metal bez zmian"]
    : gaz === "SO2"
      ? [`roztwór ${barwa.nazwa}, `, { w: "SO2" }, " – ostry zapach"]
      : [`roztwór ${barwa.nazwa}, gaz ${gaz === "NO2" ? "brunatny" : "bezbarwny"}`];

  const tytul: Kawalek[] = [{ w: metal }, " + ", ...NAZWA_KWASU[kwas]];

  return (
    <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Probówka: metal ${metal} i kwas; obok stopnie utlenienia metalu i pierwiastka, który przyjmuje elektrony.`}>
      {/* nagłówek */}
      <Zdanie x={16} y={34} czesci={tytul} size={25} anchor="start" color={C.text} weight={600} />
      <text x={W - 14} y={34} textAnchor="end" fontSize={22} fontWeight={700} fill={grzanie ? C.hot : C.muted} fontFamily={FONT} pointerEvents="none">
        {grzanie ? "na gorąco" : "na zimno"}
      </text>
      <Zdanie x={16} y={68} czesci={w.stan} size={22} anchor="start" color={w.typ === "pasywacja" ? C.accent : w.typ === "brak" ? C.muted : C.text} weight={600} />

      {/* probówka */}
      <SvgPart id="probowka" anchor={[TX + 54, 330]}>
        <WnetrzeProbowki cx={TX} wylot={T_WYLOT} dno={T_DNO} r={TR} y1={LUSTRO} y2={T_DNO} fill={C.woda} />
        {barwa.kolor && reaguje && (
          <g opacity={0.6 * p}>
            <WnetrzeProbowki cx={TX} wylot={T_WYLOT} dno={T_DNO} r={TR} y1={LUSTRO} y2={T_DNO} fill={barwa.kolor} />
          </g>
        )}
        <line x1={TX - TR + 2} y1={LUSTRO} x2={TX + TR - 2} y2={LUSTRO} stroke={C.wodaBrzeg} strokeWidth={2} pointerEvents="none" />
        {babelki}
        <rect x={TX - mw / 2} y={yMetal - mh / 2} width={mw} height={mh} rx={4} fill={kolorPierwiastka(metal)} stroke={w.typ === "pasywacja" && tau > 0 ? C.accent : "rgba(255,255,255,0.5)"} strokeWidth={w.typ === "pasywacja" && tau > 0 ? 3.2 : 1.4} />
        <Probowka cx={TX} wylot={T_WYLOT} dno={T_DNO} r={TR} />
        <rect x={TX - TR - 10} y={T_WYLOT - 10} width={2 * TR + 20} height={T_DNO - T_WYLOT + 20} fill="transparent" />
      </SvgPart>

      {/* gaz nad cieczą i u wylotu */}
      <SvgPart id="gaz" anchor={[TX + 56, T_WYLOT - 6]}>
        <rect x={TX - TR} y={T_WYLOT - 40} width={2 * TR + 90} height={LUSTRO - T_WYLOT + 40} fill="transparent" />
        {brunatnyWSrodku && (
          <g opacity={0.5 * p}>
            <WnetrzeProbowki cx={TX} wylot={T_WYLOT} dno={T_DNO} r={TR} y1={T_WYLOT + 2} y2={LUSTRO} fill={BRUNATNY} />
          </g>
        )}
        {brunatnyUWylotu &&
          [0, 1, 2].map((i) => {
            const f = clamp(p * 1.4 - i * 0.15, 0, 1);
            return <circle key={i} cx={TX - 14 + i * 14} cy={T_WYLOT - 10 - i * 9 - f * 8} r={9 + i * 2} fill={BRUNATNY} opacity={0.55 * f} pointerEvents="none" />;
          })}
        {reaguje && p > 0.25 && (
          <g opacity={clamp((p - 0.25) / 0.3, 0, 1)}>
            <Zdanie x={TX + 46} y={T_WYLOT + 4} czesci={[{ w: gaz === "NO" ? "NO2" : gaz, kolor: brunatnyUWylotu ? "#e08a5a" : C.text }]} size={23} anchor="start" />
            {gaz === "NO" && <Zdanie x={TX} y={LUSTRO - 40} czesci={[{ w: "NO", kolor: C.text }]} size={22} anchor="middle" />}
          </g>
        )}
      </SvgPart>

      {/* palnik */}
      {grzanie && (
        <g pointerEvents="none">
          <Plomien x={TX} y={T_DNO + 40} s={0.85} />
          <rect x={TX - 18} y={T_DNO + 40} width={36} height={12} rx={3} fill={C.panel} stroke={C.line} />
        </g>
      )}

      {/* prawa strona: drabina albo zbliżenie powierzchni */}
      {w.typ === "pasywacja" ? (
        <SvgPart id="warstewka" anchor={[452, 160]}>
          <Zblizenie metal={metal} kwas={kwas} p={clamp(tau / 0.5, 0, 1)} t={Math.max(0, tau)} />
        </SvgPart>
      ) : (
        <SvgPart id="drabina" anchor={[458, 118]}>
          <Kolumna x={KOL_M} poziomy={POZIOMY_METALU[metal]} od={0} doPoz={w.st} kolor={C.text} reaguje={reaguje} naglowek="metal" />
          <Kolumna x={KOL_U} poziomy={u.poziomy} od={u.od} doPoz={u.do} kolor={C.accent} reaguje={reaguje} naglowek="utleniacz" />
          {reaguje ? (
            <g>
              <Rown x={KOL_M} y={Y0 + 44} s={`−${w.st} e^{-}`} size={23} color={C.text} weight={700} />
              <Rown x={KOL_U} y={Y0 + 44} s={`+${u.od - u.do} e^{-}`} size={23} color={C.accent} weight={700} />
            </g>
          ) : (
            <Rown x={(KOL_M + KOL_U) / 2} y={Y0 + 44} s="e^{-} zostają w metalu" size={22} color={C.muted} weight={600} />
          )}
          <rect x={KOL_M - 50} y={yPoz(6) - 54} width={KOL_U - KOL_M + 130} height={Y0 - yPoz(6) + 110} fill="transparent" />
        </SvgPart>
      )}

      {/* równanie i obserwacja */}
      {pokazRownanie && w.czesci && (
        <SvgPart id="rownanie" anchor={[22, 470]}>
          <Rownanie x={W / 2} y={478} czesci={w.czesci.map((c) => (/[↑↓]$/.test(c) ? `${c} ` : c))} nad={w.nad} size={23} maxW={W - 24} />
        </SvgPart>
      )}
      <Zdanie x={W / 2} y={pokazRownanie && w.czesci ? 510 : 490} czesci={obs} size={22} color={C.muted} />
    </SvgStage>
  );
}
