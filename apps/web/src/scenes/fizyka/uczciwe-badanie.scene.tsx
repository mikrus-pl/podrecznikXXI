/**
 * Uczciwe badanie (SVG, bez three.js) – fizyka kl. VIII, lekcja t-p1-1 „Laboratorium badawcze: własny problem
 * od pytania do wniosku”. Doświadczenie z lekcji: siłomierz ciągnie drewniany klocek ruchem jednostajnym,
 * a jego wskazanie to siła tarcia F_t.
 *
 * Trzy stanowiska obok siebie (trzy wartości zmiennej niezależnej). Uczeń wybiera, co zmienia:
 *   podloze       – gładki blat / tektura / papier ścierny,
 *   nacisk        – klocek bez odważnika / z 1 / z 2 odważnikami (nacisk 3, 5, 7 N),
 *   powierzchnia  – klocek płasko (96 cm²) / bokiem (48 cm²) / na sztorc (32 cm²).
 * Wszystko inne jest stałe (zmienne kontrolowane). Przełącznik `dwie` psuje plan: razem ze zmienną niezależną
 * zmienia się druga rzecz (przy podłożu i powierzchni – odważniki, przy nacisku – podłoże). Wtedy wynik nic
 * nie rozstrzyga – a przy powierzchni styku pokazuje nawet fałszywy „efekt”.
 *
 * Model (liczony, nie wpisany): F_t = μ · F_n, μ: blat 0,21, tektura 0,33, papier ścierny 0,60; klocek 3,0 N,
 * odważnik 2,0 N; powierzchnia styku nie zmienia siły tarcia. Odczyt w próbie = F_t + „drżenie ręki” (stała
 * tabela, ±0,06 N, żeby wyniki były powtarzalne) zaokrąglone do działki siłomierza 0,1 N. Blat daje w trzech
 * pierwszych próbach 0,6; 0,7; 0,6 N – dokładnie przykład z tekstu lekcji. Żadna seria nie powtarza liczb
 * z zadania „Przykładowe opracowanie” ani z quizu (scena liczy na innym klocku).
 * Opracowanie jak w lekcji: średnia arytmetyczna prób, zaokrąglona do działki (0,1 N); niepewność = działka
 * siłomierza 0,1 N, a gdyby połowa rozrzutu (największy − najmniejszy wynik) była większa – ta połowa
 * (w danych sceny rozrzut nie przekracza 0,1 N, więc wychodzi 0,1 N jak w lekcji). Wynik: średnia ± niepewność,
 * na wykresie kreska średniej i „wąsy” ± niepewność. Wniosek: czy przedziały sąsiednich wyników się nakładają.
 * Przy ruszaniu klocka siłomierz na chwilę pokazuje więcej (tarcie spoczynkowe) – odczyt w czasie równego ruchu.
 *
 * Przycisk „zmierz jeszcze raz” dokłada próbę (woła `setValue("proby", …)`, więc w osadzeniu `proby` MUSI być
 * suwakiem w `controls`); w czasie pomiaru zmienia się w „pauza” / „dalej”, przy 5 próbach – „od nowa”.
 * Pomiar (ok. 2,6 s) rusza sam po zmianie zmiennej, przełącznika `dwie` albo liczby prób; potem scena stoi.
 *
 * Elementy (id → YAML `parts`): "zmienna-niezalezna", "zmienne-kontrolowane", "klocek", "silomierz", "proby",
 *   "srednia", "niepewnosc", "wykres", "wniosek".
 * Stan (`params` / `state` / `controls`):
 *   zmienna      "podloze" | "nacisk" | "powierzchnia"                      (domyślnie "podloze")
 *   dwie         zmieniam dwie rzeczy naraz                                 (false)
 *   proby        liczba prób na każdym stanowisku, 1–5                      (3)
 *   opracowanie  "wyniki" | "srednia" | "niepewnosc"                        ("wyniki")
 */
import { useEffect, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { F, FONT, clamp, fmt, useElementSize, viewWidth } from "./svg-wspolne";
import { Btn, runLabel, useRun } from "./cisnienie-wspolne";

const H = 440;
const FS = 16.5; // napisy: ok. 13 px na telefonie (skala ok. 0,79)

/* ───────────────────────── model ───────────────────────── */

type Zmienna = "podloze" | "nacisk" | "powierzchnia";
type Podl = "blat" | "tektura" | "papier";
type Opr = "wyniki" | "srednia" | "niepewnosc";

const DZIALKA = 0.1; // N – działka elementarna siłomierza
const KLOCEK = 3.0; // N – ciężar klocka
const ODWAZNIK = 2.0; // N – ciężar jednego odważnika
const ZAKRES = 5; // N – zakres siłomierza
const MAX_PROB = 5;
const MU: Record<Podl, number> = { blat: 0.21, tektura: 0.33, papier: 0.6 };
const PODLOZA: Podl[] = ["blat", "tektura", "papier"];
const PODL_NAZWA: Record<Podl, string> = { blat: "gładki blat", tektura: "tektura", papier: "papier ścierny" };
/** ułożenie klocka 12 cm × 8 cm × 4 cm: długość styku i wysokość w widoku z boku (cm), pole styku (cm²) */
const ULOZENIA = [
  { nazwa: "płasko", L: 12, h: 4, S: 96 },
  { nazwa: "bokiem", L: 12, h: 8, S: 48 },
  { nazwa: "na sztorc", L: 8, h: 12, S: 32 },
];
/** „drżenie ręki” [N] – stanowisko × próba; dobrane tak, żeby żaden odczyt nie wypadał na granicy zaokrąglenia */
const DRZENIE = [
  [-0.02, 0.045, -0.005, 0.035, -0.04],
  [0.025, -0.05, 0.035, -0.015, 0.03],
  [-0.01, 0.055, -0.03, 0.04, -0.045],
];

const r1 = (x: number) => Math.round(x * 10 + 1e-9) / 10;
const r2 = (x: number) => Math.round(x * 100 + 1e-9) / 100;
const ceil1 = (x: number) => Math.ceil(x * 10 - 1e-9) / 10;

interface Stanowisko {
  podl: Podl;
  odw: number;
  ul: number;
  Fn: number;
  Ft: number;
  odczyty: number[];
}

function stanowiska(zm: Zmienna, dwie: boolean): Stanowisko[] {
  return [0, 1, 2].map((i) => {
    let podl: Podl = "blat";
    let odw = 0;
    let ul = 0;
    if (zm === "podloze") {
      podl = PODLOZA[i]!;
      if (dwie) odw = i;
    } else if (zm === "nacisk") {
      odw = i;
      if (dwie) podl = PODLOZA[i]!;
    } else {
      ul = i;
      if (dwie) odw = i;
    }
    const Fn = KLOCEK + ODWAZNIK * odw;
    const Ft = MU[podl] * Fn; // powierzchnia styku (ul) nie zmienia siły tarcia
    return { podl, odw, ul, Fn, Ft, odczyty: DRZENIE[i]!.map((j) => r1(Ft + j)) };
  });
}

interface Wynik {
  n: number;
  srednia: number;
  zaokr: number;
  rozrzut: number;
  u: number;
}

function opracuj(v: number[]): Wynik | null {
  if (!v.length) return null;
  const s = v.reduce((a, b) => a + b, 0) / v.length;
  const rozrzut = r1(Math.max(...v) - Math.min(...v));
  return { n: v.length, srednia: s, zaokr: r1(s), rozrzut, u: Math.max(DZIALKA, ceil1(rozrzut / 2)) };
}

const ZM: Record<Zmienna, { nazwa: string; krotko: string; dopelniacz: string; stale: string; druga: string }> = {
  podloze: { nazwa: "rodzaj podłoża", krotko: "podłoże", dopelniacz: "rodzaju podłoża", stale: "klocek 3 N, płasko, stała prędkość", druga: "nacisk (odważniki)" },
  nacisk: { nazwa: "nacisk (odważniki)", krotko: "nacisk", dopelniacz: "nacisku", stale: "blat, płasko, stała prędkość", druga: "rodzaj podłoża" },
  powierzchnia: { nazwa: "powierzchnia styku", krotko: "powierzchnia", dopelniacz: "powierzchni styku", stale: "nacisk 3 N, blat, stała prędkość", druga: "nacisk (odważniki)" },
};

/** Etykieta stanowiska: wartość zmiennej niezależnej (i drugiej zmiany przy `dwie`). */
function etykieta(zm: Zmienna, s: Stanowisko, dwie: boolean): { glowna: string; dodatek: string } {
  const nacisk = `nacisk ${fmt(s.Fn, 0)} N`;
  if (zm === "podloze") return { glowna: PODL_NAZWA[s.podl], dodatek: dwie ? nacisk : "" };
  if (zm === "nacisk") return { glowna: nacisk, dodatek: dwie ? PODL_NAZWA[s.podl] : "" };
  const u = ULOZENIA[s.ul]!;
  return { glowna: `${u.nazwa} · ${u.S} cm²`, dodatek: dwie ? nacisk : "" };
}

/* ───────────────────────── przebieg pomiaru ───────────────────────── */

const T_NAPIN = 0.35; // siłomierz napina się, klocek stoi
const T_RUSZA = 0.55; // klocek rusza
const T_HAMUJE = 1.95; // koniec równego ruchu
const T_STOP = 2.2; // klocek stoi, odczyt zapisany
const PRZESUNIECIE = 0.2; // opóźnienie kolejnych stanowisk
const DUR = T_STOP + 2 * PRZESUNIECIE;
const DROGA = 0.5 * (T_RUSZA - T_NAPIN) + (T_HAMUJE - T_RUSZA) + 0.5 * (T_STOP - T_HAMUJE);

/** Droga przebyta przez klocek (0…1) – prędkość rośnie, stała, maleje. */
function droga(t: number): number {
  if (t <= T_NAPIN) return 0;
  let d = 0;
  const a = T_RUSZA - T_NAPIN;
  const tt = Math.min(t, T_RUSZA) - T_NAPIN;
  d += (0.5 * tt * tt) / a;
  if (t > T_RUSZA) d += Math.min(t, T_HAMUJE) - T_RUSZA;
  if (t > T_HAMUJE) {
    const b = T_STOP - T_HAMUJE;
    const x = Math.min(t, T_STOP) - T_HAMUJE;
    d += x - (0.5 * x * x) / b;
  }
  return Math.min(1, d / DROGA);
}

/** Wskazanie siłomierza w chwili t (przed zaokrągleniem): napinanie, szczyt przy ruszaniu, równy ruch z drżeniem. */
function wskazanie(t: number, f: number, fazaDrzenia: number): number {
  if (t <= 0) return 0;
  if (t < T_NAPIN) return 1.2 * f * (t / T_NAPIN);
  if (t < T_RUSZA) return f * (1.2 - 0.2 * ((t - T_NAPIN) / (T_RUSZA - T_NAPIN)));
  if (t < T_HAMUJE) return f + 0.035 * Math.sin(11 * t + fazaDrzenia);
  return f;
}

/* ───────────────────────── rysunek ───────────────────────── */

function Podloze({ x0, x1, y, rodzaj }: { x0: number; x1: number; y: number; rodzaj: Podl }) {
  const h = 8;
  const kreski: ReactNode[] = [];
  if (rodzaj === "tektura") for (let x = x0 + 3; x < x1 - 1; x += 6) kreski.push(<line key={x} x1={x} y1={y + 1.5} x2={x} y2={y + h - 1.5} stroke="#7d5f3d" strokeWidth={1} />);
  if (rodzaj === "papier")
    for (let x = x0 + 2, k = 0; x < x1 - 1; x += 3.4, k++) kreski.push(<circle key={x} cx={x} cy={y + 2.2 + ((k * 7) % 5) * 0.9} r={0.85} fill="#a9a7bd" />);
  const fill = rodzaj === "blat" ? "#5d6584" : rodzaj === "tektura" ? "#a37f55" : "#3f3e50";
  return (
    <g>
      <rect x={x0} y={y} width={x1 - x0} height={h} rx={2} fill={fill} />
      <line x1={x0 + 1} y1={y + 0.6} x2={x1 - 1} y2={y + 0.6} stroke={rodzaj === "blat" ? "#b9c0e6" : "rgba(255,255,255,0.25)"} strokeWidth={1} />
      {kreski}
    </g>
  );
}

function Klocek({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <rect x={x} y={y - h} width={w} height={h} rx={2} fill="#c08a58" stroke="#7a5233" strokeWidth={1} />
      <line x1={x + 3} y1={y - h * 0.35} x2={x + w - 3} y2={y - h * 0.42} stroke="#d9a877" strokeWidth={0.8} opacity={0.8} />
      {h > 14 && <line x1={x + 3} y1={y - h * 0.72} x2={x + w - 3} y2={y - h * 0.66} stroke="#d9a877" strokeWidth={0.8} opacity={0.8} />}
    </g>
  );
}

function Odwazniki({ cx, y, n, w }: { cx: number; y: number; n: number; w: number }) {
  return (
    <g>
      {Array.from({ length: n }, (_, k) => (
        <rect key={k} x={cx - w / 2} y={y - 7 * (k + 1)} width={w} height={6.4} rx={2} fill={F.metal} stroke="#7f86ad" strokeWidth={0.8} />
      ))}
    </g>
  );
}

/** Siłomierz poziomy: obudowa ze skalą 0–5 N, znacznik wskazania; haczyk z lewej, uchwyt z prawej. */
function Silomierz({ x, y, w, f }: { x: number; y: number; w: number; f: number }) {
  const h = 11;
  const s0 = x + 6;
  const s1 = x + w - 8;
  const fx = s0 + (clamp(f, 0, ZAKRES) / ZAKRES) * (s1 - s0);
  return (
    <g>
      <rect x={x} y={y - h / 2} width={w} height={h} rx={5.5} fill="#24223a" stroke={F.muted} strokeWidth={1.2} />
      {Array.from({ length: ZAKRES + 1 }, (_, k) => {
        const tx = s0 + (k / ZAKRES) * (s1 - s0);
        return <line key={k} x1={tx} y1={y - h / 2 + 1.5} x2={tx} y2={y - h / 2 + 4.5} stroke={F.muted} strokeWidth={0.9} />;
      })}
      <rect x={s0} y={y - 1.6} width={Math.max(0, fx - s0)} height={3.2} rx={1.6} fill={F.light} opacity={0.85} />
      <line x1={fx} y1={y - h / 2 + 1} x2={fx} y2={y + h / 2 - 1} stroke={F.light} strokeWidth={2} />
      <circle cx={x + w + 4} cy={y} r={3.2} fill="none" stroke={F.muted} strokeWidth={1.4} />
    </g>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function UczciweBadanie() {
  const scene = useScene();
  const motion = scene.motion > 0;
  const zRaw = String(useSceneValue("zmienna", "podloze"));
  const zm: Zmienna = zRaw === "nacisk" || zRaw === "powierzchnia" ? zRaw : "podloze";
  const dwie = !!useSceneValue("dwie", false);
  const proby = Math.round(clamp(Number(useSceneValue("proby", 3)) || 3, 1, MAX_PROB));
  const oRaw = String(useSceneValue("opracowanie", "wyniki"));
  const opr: Opr = oRaw === "srednia" || oRaw === "niepewnosc" ? oRaw : "wyniki";
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 640, 520);
  const waski = W < 470;

  // „Odkrywaj”: wybrany element „średnia” / „wąsy” musi być narysowany – przełącz opracowanie (efekt zależy
  // tylko od wyboru elementu, nie od samej wartości `opracowanie`)
  const aktywny = scene.active;
  useEffect(() => {
    if (aktywny === "srednia" && opr === "wyniki") scene.setValue("opracowanie", "srednia");
    if (aktywny === "niepewnosc" && opr !== "niepewnosc") scene.setValue("opracowanie", "niepewnosc");
  }, [aktywny]); // eslint-disable-line react-hooks/exhaustive-deps

  const st = stanowiska(zm, dwie);
  const run = useRun(`${zm}|${dwie}|${proby}`, DUR, motion);
  const btn = runLabel(run, DUR, proby < MAX_PROB ? "zmierz jeszcze raz" : "od nowa");
  const wTrakcie = run.playing || (run.t > 0 && run.t < DUR);
  const naPrzycisk = () => {
    if (wTrakcie) run.toggle();
    else scene.setValue("proby", proby < MAX_PROB ? proby + 1 : 1);
  };

  /* ── układ ── */
  const AX = Math.round(W * (waski ? 0.5 : 0.47)); // prawy brzeg kolumny stanowisk
  const SX = AX + 16; // początek osi wykresu
  const SE = W - 20; // koniec osi wykresu
  const LANE = [58, 145, 232];
  const yOs = 340;
  const sc = waski ? 2.6 : 2.9; // jednostek rysunku na 1 cm klocka
  const SL = waski ? 64 : 80; // długość siłomierza
  const travel = clamp(AX - 14 - 12 * sc - 12 - SL - 22 - 14, 16, 60);

  // pełne wyniki (wszystkie próby) – do wniosku i skali osi; widoczne – bez próby, która właśnie trwa
  const wszystkie = st.map((s) => opracuj(s.odczyty.slice(0, proby))!);
  const lokalnyCzas = (i: number) => (motion ? run.t - i * PRZESUNIECIE : T_STOP);
  const widoczne = st.map((s, i) => {
    const gotowe = lokalnyCzas(i) >= T_STOP - 1e-6;
    return s.odczyty.slice(0, gotowe ? proby : proby - 1);
  });
  const wyniki = widoczne.map((v) => opracuj(v));

  // oś siły tarcia: od zera, „ładny” koniec
  const potrzeba = Math.max(...wszystkie.map((w) => w.zaokr + w.u), ...st.map((s) => Math.max(...s.odczyty.slice(0, proby)))) * 1.08;
  const fMax = [1, 1.5, 2, 2.5, 3, 4, 5].find((m) => m >= potrzeba) ?? 5;
  const krok = fMax <= 1 ? 0.2 : fMax <= 3 ? 0.5 : 1;
  const X = (f: number) => SX + (f / fMax) * (SE - SX);

  /* ── wniosek ── */
  const k = ZM[zm];
  let wn: { t: string; c: string }[];
  if (dwie) {
    wn = [
      { t: "Zmieniły się dwie rzeczy naraz!", c: F.plus },
      { t: `${k.krotko[0]!.toUpperCase()}${k.krotko.slice(1)} czy ${zm === "nacisk" ? "podłoże" : "nacisk"}? Nie wiadomo.`, c: F.text },
    ];
  } else if (proby < 3) {
    wn = [
      { t: proby === 1 ? "Jeden pomiar to za mało – brak rozrzutu." : "Dwa pomiary to wciąż za mało.", c: F.text },
      { t: "Powtórz pomiar co najmniej 3 razy.", c: F.muted },
    ];
  } else if (opr === "wyniki") {
    wn = [
      { t: "Każdy wynik jest trochę inny – to rozrzut.", c: F.text },
      { t: "Policz średnią z prób każdego stanowiska.", c: F.muted },
    ];
  } else if (opr === "srednia") {
    wn = [
      { t: "Średnia = suma wyników : liczba prób.", c: F.text },
      { t: "Zaokrąglamy ją do działki siłomierza.", c: F.muted },
    ];
  } else {
    const przedz = wszystkie.map((w) => [r1(w.zaokr - w.u), r1(w.zaokr + w.u)] as const);
    const nakl = (a: number, b: number) => przedz[a]![1] >= przedz[b]![0] - 1e-9 && przedz[b]![1] >= przedz[a]![0] - 1e-9;
    const pary = [nakl(0, 1), nakl(1, 2), nakl(0, 2)];
    if (pary.every((p) => !p))
      wn = [
        { t: "Wąsy się nie nakładają – efekt wyraźny.", c: F.accent },
        { t: `Siła tarcia zależy od ${k.dopelniacz}.`, c: F.text },
      ];
    else if (pary.every((p) => p))
      wn = [
        { t: "Wąsy się nakładają – to tylko rozrzut.", c: F.text },
        { t: `Brak wpływu ${k.dopelniacz}.`, c: F.text },
      ];
    else
      wn = [
        { t: "Część wąsów się nakłada.", c: F.text },
        { t: "Nie każda różnica jest pewna.", c: F.muted },
      ];
  }

  /* ── rysowanie stanowisk ── */
  const geo = st.map((s, i) => {
    const y0 = LANE[i]!;
    const ground = y0 + 58; // wiersz: wynik y0+22, kropki y0+48, podłoże y0+58, etykieta y0+82
    const u = ULOZENIA[s.ul]!;
    const bw = u.L * sc;
    const bh = u.h * sc;
    const t = lokalnyCzas(i);
    const bx = 14 + travel * (motion ? droga(t) : 1);
    const sx = bx + bw + 12;
    const sy = ground - 7;
    const fWsk = s.odczyty[proby - 1]!; // odczyt tej próby (zaokrąglony)
    const fSurowe = s.Ft + DRZENIE[i]![proby - 1]!;
    const gotowe = t >= T_STOP - 1e-6;
    const fTeraz = gotowe ? fWsk : wskazanie(Math.max(0, t), fSurowe, i * 1.7);
    return { s, i, y0, ground, bw, bh, bx, sx, sy, fTeraz, gotowe, wTrakcie: t > 0 && !gotowe };
  });

  const ramkaZmiennej = (g: (typeof geo)[number], kolor: string, co: "podloze" | "odwazniki" | "klocek", dash?: string) => {
    const { ground, bx, bw, bh, s } = g;
    if (co === "podloze") return <rect x={8} y={ground - 3} width={AX - 8} height={14} rx={5} fill="none" stroke={kolor} strokeWidth={2} strokeDasharray={dash} />;
    if (co === "klocek") return <rect x={bx - 4} y={ground - bh - 4} width={bw + 8} height={bh + 7} rx={4} fill="none" stroke={kolor} strokeWidth={2} strokeDasharray={dash} />;
    const n = Math.max(1, s.odw);
    return <rect x={bx + bw / 2 - 13} y={ground - bh - 7 * n - 4} width={26} height={7 * n + 3} rx={4} fill="none" stroke={kolor} strokeWidth={2} strokeDasharray={s.odw ? dash : "3 3"} />;
  };
  const coZmieniam: "podloze" | "odwazniki" | "klocek" = zm === "podloze" ? "podloze" : zm === "nacisk" ? "odwazniki" : "klocek";
  const coDrugie: "podloze" | "odwazniki" = zm === "nacisk" ? "podloze" : "odwazniki";

  const dotY = (y0: number) => y0 + 48;
  const g1 = geo[1]!;
  const kotwicaZmiennej: [number, number] =
    coZmieniam === "podloze" ? [Math.min(AX - 30, g1.bx + g1.bw + 40), g1.ground + 4] : [g1.bx + g1.bw / 2, g1.ground - g1.bh - 22];

  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Trzy stanowiska: siłomierz ciągnie klocek po podłożu; obok wykres wyników z wąsami niepewności"
    >
      {/* ── nagłówek: co zmieniam, co jest stałe ── */}
      <SvgPart id="zmienna-niezalezna" anchor={kotwicaZmiennej}>
        <text x={14} y={25} fontSize={19} fontFamily={FONT} fill={F.muted}>
          Zmieniam:{" "}
          <tspan fill={F.cold} fontWeight={700}>
            {k.nazwa}
          </tspan>
        </text>
        {geo.map((g) => (
          <g key={g.i}>{ramkaZmiennej(g, F.cold, coZmieniam)}</g>
        ))}
      </SvgPart>
      <SvgPart id="zmienne-kontrolowane" anchor={[W - 26, 22]}>
        {dwie ? (
          <text x={14} y={48} fontSize={FS} fontFamily={FONT} fill={F.plus}>
            Zmienia się też:{" "}
            <tspan fontWeight={700}>{k.druga}</tspan>
          </text>
        ) : (
          <text x={14} y={48} fontSize={FS} fontFamily={FONT} fill={F.muted}>
            Stałe: <tspan fill={F.text}>{k.stale}</tspan>
          </text>
        )}
        {dwie && geo.map((g) => <g key={g.i}>{ramkaZmiennej(g, F.plus, coDrugie, "5 3")}</g>)}
      </SvgPart>

      {/* ── siatka wykresu ── */}
      <SvgPart id="wykres" anchor={[SE - 8, yOs + 2]}>
        {Array.from({ length: Math.round(fMax / krok) + 1 }, (_, j) => {
          const f = j * krok;
          const x = X(f);
          return (
            <g key={j}>
              <line x1={x} y1={LANE[0]! + 4} x2={x} y2={LANE[2]! + 66} stroke={j === 0 ? F.muted : F.line} strokeWidth={j === 0 ? 1.4 : 1} />
              <text x={x} y={yOs} textAnchor="middle" fontSize={15.5} fontFamily={FONT} fill={F.muted}>
                {fmt(f, krok < 1 && j % (1 / krok) !== 0 ? 1 : 0)}
              </text>
            </g>
          );
        })}
        <text x={SX - 12} y={yOs} textAnchor="end" fontSize={15.5} fontFamily={FONT} fill={F.muted}>
          siła tarcia [N]
        </text>
        {LANE.map((y0) => (
          <line key={y0} x1={SX} y1={dotY(y0)} x2={SE} y2={dotY(y0)} stroke={F.line} strokeWidth={1} />
        ))}
      </SvgPart>

      {/* ── stanowiska: podłoże, klocek, odważniki ── */}
      <SvgPart id="klocek" anchor={[geo[0]!.bx + geo[0]!.bw / 2, geo[0]!.ground - geo[0]!.bh - 16]}>
        {geo.map((g) => (
          <g key={g.i}>
            <Podloze x0={10} x1={AX - 4} y={g.ground} rodzaj={g.s.podl} />
            <Klocek x={g.bx} y={g.ground} w={g.bw} h={g.bh} />
            <Odwazniki cx={g.bx + g.bw / 2} y={g.ground - g.bh} n={g.s.odw} w={waski ? 15 : 17} />
            <line x1={g.bx + g.bw} y1={g.sy} x2={g.sx} y2={g.sy} stroke={F.muted} strokeWidth={1.2} />
          </g>
        ))}
      </SvgPart>

      {/* ── siłomierze i ich wskazania ── */}
      <SvgPart id="silomierz" anchor={[geo[0]!.sx + SL / 2, geo[0]!.sy - 30]}>
        {geo.map((g) => (
          <g key={g.i}>
            <Silomierz x={g.sx} y={g.sy} w={SL} f={g.fTeraz} />
            <path d={`M${g.sx + SL + 9},${g.sy} L${g.sx + SL + 20},${g.sy}`} stroke={F.muted} strokeWidth={1.4} />
            <path d={`M${g.sx + SL + 24},${g.sy} L${g.sx + SL + 17},${g.sy - 4} L${g.sx + SL + 17},${g.sy + 4} Z`} fill={F.muted} />
            <text x={g.sx + SL / 2} y={g.sy - 12} textAnchor="middle" fontSize={16} fontWeight={600} fontFamily={FONT} fill={g.wTrakcie ? F.light : F.text} style={{ fontVariantNumeric: "tabular-nums" }}>
              {g.fTeraz > 0.001 ? `${fmt(r1(g.fTeraz), 1)} N` : "0 N"}
            </text>
          </g>
        ))}
      </SvgPart>

      {/* ── etykiety stanowisk (poza elementami – zawsze czytelne) ── */}
      {geo.map((g) => {
        const e = etykieta(zm, g.s, dwie);
        return (
          <text key={g.i} x={10} y={g.y0 + 82} fontSize={16} fontFamily={FONT} fill={F.cold}>
            <tspan fontWeight={600}>{e.glowna}</tspan>
            {e.dodatek && <tspan fill={F.plus}>{` · ${e.dodatek}`}</tspan>}
          </text>
        );
      })}

      {/* ── średnia ── */}
      {opr !== "wyniki" && (
        <SvgPart id="srednia" anchor={[clamp(X(wyniki[1]?.zaokr ?? 0), SX + 20, SE - 20), dotY(LANE[1]!) + 26]}>
          {geo.map((g) => {
            const w = wyniki[g.i];
            if (!w) return null;
            const y = dotY(g.y0);
            const xm = X(w.zaokr);
            const napis = opr === "srednia" ? `${waski ? "" : "średnia "}${fmt(r2(w.srednia), 2)} ≈ ${fmt(w.zaokr, 1)} N` : `${fmt(w.zaokr, 1)} ± ${fmt(w.u, 1)} N`;
            const szer = napis.length * 0.53 * FS;
            const xt = clamp(xm, SX + szer / 2, SE - szer / 2);
            return (
              <g key={g.i}>
                <line x1={xm} y1={y - 12} x2={xm} y2={y + 12} stroke={F.accent} strokeWidth={3.2} strokeLinecap="round" />
                <text x={xt} y={g.y0 + 22} textAnchor="middle" fontSize={FS} fontWeight={600} fontFamily={FONT} fill={F.accent} style={{ fontVariantNumeric: "tabular-nums" }}>
                  {napis}
                </text>
              </g>
            );
          })}
        </SvgPart>
      )}

      {/* ── niepewność: wąsy ── */}
      {opr === "niepewnosc" && (
        <SvgPart id="niepewnosc" anchor={[clamp(X((wyniki[2]?.zaokr ?? 0) + (wyniki[2]?.u ?? 0)) + 20, SX + 20, SE - 4), dotY(LANE[2]!) + 20]}>
          {geo.map((g) => {
            const w = wyniki[g.i];
            if (!w) return null;
            const y = dotY(g.y0);
            const xa = X(Math.max(0, w.zaokr - w.u));
            const xb = X(w.zaokr + w.u);
            return (
              <g key={g.i} stroke={F.accent} strokeWidth={2} strokeLinecap="round">
                <line x1={xa} y1={y} x2={xb} y2={y} />
                <line x1={xa} y1={y - 7} x2={xa} y2={y + 7} />
                <line x1={xb} y1={y - 7} x2={xb} y2={y + 7} />
              </g>
            );
          })}
        </SvgPart>
      )}

      {/* ── wyniki prób: kropki na osi i liczby ── */}
      <SvgPart id="proby" anchor={[SE - 14, dotY(LANE[0]!) + 20]}>
        {geo.map((g) => {
          const v = widoczne[g.i]!;
          const y = dotY(g.y0);
          const slot = waski ? 35 : 38;
          return (
            <g key={g.i}>
              {v.map((f, j) => {
                // jednakowe wyniki: na przemian nad i pod osią (0, −8, +8, −16, +16)
                const dup = v.slice(0, j).filter((x) => Math.abs(x - f) < 1e-6).length;
                const dy = dup === 0 ? 0 : (dup % 2 ? -1 : 1) * 8 * Math.ceil(dup / 2);
                return <circle key={j} cx={X(f)} cy={y + dy} r={4.6} fill={F.text} fillOpacity={0.86} stroke={F.ink} strokeWidth={1} />;
              })}
              {opr === "wyniki" &&
                v.map((f, j) => (
                  <text key={`t${j}`} x={SX + 7 + j * slot} y={g.y0 + 22} fontSize={16} fontFamily={FONT} fill={F.text} style={{ fontVariantNumeric: "tabular-nums" }}>
                    {fmt(f, 1)}
                  </text>
                ))}
            </g>
          );
        })}
      </SvgPart>

      {/* ── wniosek ── */}
      <SvgPart id="wniosek" anchor={[W - 26, 414]}>
        {wn.map((l, j) => (
          <text key={j} x={14} y={365 + j * 22} fontSize={FS} fontWeight={j === 0 ? 600 : 400} fontFamily={FONT} fill={l.c}>
            {l.t}
          </text>
        ))}
      </SvgPart>

      {/* ── przycisk pomiaru ── */}
      <Btn x={14} y={398} w={waski ? 200 : 212} label={btn.label} icon={wTrakcie ? btn.icon : proby < MAX_PROB ? "play" : "reset"} on={naPrzycisk} />
      <text x={14 + (waski ? 200 : 212) + 14} y={423} fontSize={16} fontFamily={FONT} fill={F.muted}>
        {`próby: ${proby} z ${MAX_PROB}`}
      </text>
    </SvgStage>
  );
}
