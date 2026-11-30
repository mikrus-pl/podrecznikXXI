/**
 * Przekroje graniastosłupa i ostrosłupa (SVG, własny rzut 3D – bez three.js) – matematyka kl. VIII, rozdział o ostrosłupach.
 *
 * Obracana (suwak `obrot` albo przeciągnięcie palcem/myszą) „szklana” bryła prawidłowa o podstawie trójkąta, kwadratu
 * albo sześciokąta. Pokazuje:
 *  - ostrosłup: wysokość bryły H (limonka), wysokość ściany bocznej h_b (fiolet), krawędź boczną k (biel), odcinki
 *    w podstawie (błękit): OM (połowa boku / promień okręgu wpisanego) i OA (połowa przekątnej / promień opisanego);
 *    ukryte trójkąty prostokątne 1 (SOM), 2 (SOA), 3 (SMA) – podświetlone w bryle i „wyjęte” obok, z twierdzeniem
 *    Pitagorasa na liczbach; kąt nachylenia ściany bocznej / krawędzi bocznej do podstawy;
 *  - siatkę: ściany boczne odchylają się wokół krawędzi podstawy (`rozloz`), kamera przechodzi do widoku z góry;
 *    pola P_p, P_b, P_c;
 *  - objętość: sześcian z 3 przystających ostrosłupów (wierzchołek w narożniku) albo z 6 (wierzchołek w środku),
 *    rozsuwane suwakiem `rozsun`; przesypywanie piasku z ostrosłupa do graniastosłupa o tej samej podstawie
 *    i wysokości (3 porcje) → V = ⅓ · P_p · H.
 *  - TRYB GRANIASTOSŁUPA (`bryla: graniastoslup`) – dla zespołu od graniastosłupów: graniastosłup prawidłowy
 *    z trójkątem 1 (a, H, przekątna ściany bocznej d_b) i trójkątem 2 (przekątna podstawy d_p, H, przekątna bryły D;
 *    tylko n = 4 i n = 6), z `licz: pole` (P_c = 2·P_p + P_b, przy √3 w postaci dokładnej, np. (18√3 + 180) cm²)
 *    i `licz: objetosc` (V = P_p · H). Oznaczenia jak w lekcjach: d_p, d_b, D. Wierzchołki graniastosłupa mają litery
 *    K, L, M, N, P, R (górne z primem) – litera D jest zajęta przez przekątną bryły.
 *    `kat: przekatna` – łuk kąta nachylenia przekątnej (bryły w trójkącie 2, ściany w trójkącie 1) do podstawy.
 *    Prostopadłościan: `n: 4` i `b` > 0 → podstawa a × b; wysokość z `c` (podpis „c”) albo z `H` (podpis „H”).
 *    Dodatki zespołu M4 (LO kl. IV; domyślnie dawne działanie):
 *      `trojkat: 3` (tylko n = 4) – trójkąt C'B'A (C₁B₁A) do kąta między przekątną bryły a ścianą boczną KLL'K' (ABB₁A₁):
 *        kąt prosty przy B', przyprostokątne B'C' = a (albo b) i przekątna ściany d_b, przeciwprostokątna D;
 *      `trojkat: 4` (tylko n = 4) – trójkąt w podstawie MLK (CBA): a, b (albo a) i przekątna podstawy d_p
 *        (pierwsze twierdzenie Pitagorasa przy przekątnej prostopadłościanu);
 *      `dane: kat-przekatnej` + `alfa` – wysokość z kąta nachylenia przekątnej do podstawy: przy `trojkat: 1`
 *        przekątnej ściany (H = a · tg α), w pozostałych – przekątnej bryły (H = d_p · tg α); łuk kąta rysuje się sam;
 *      `wierzcholki: A1` – litery jak w liceum: A, B, C, D… w podstawie i A₁, B₁, C₁… u góry (zamiast K, L, M… i K', L'…).
 *    Ostrosłup: `krawedz` – symbol krawędzi bocznej w podpisach (domyślnie „k”, w liceum „b”);
 *      `kat: trojkat` – łuk kąta dobiera się do podświetlonego trójkąta (1 → kąt ściany, 2 → kąt krawędzi).
 * Wszystkie liczby liczone z modelu; długości zapisywane dokładnie (5√2, 4√3) z przybliżeniem.
 *
 * TRYB PRZEKROJU PŁASZCZYZNĄ (`widok: przekroj`, dodatek zespołu R4b – LO kl. IV rozszerzony; dawne widoki bez zmian):
 *   bryła prawidłowa (`bryla`: "graniastoslup" domyślnie | "ostroslup", `n` 3 | 4 | 6, `a`, `H` – liczba albo napis
 *   „6√3”) z literami jak w liceum: A, B, C… w podstawie, A′, B′… u góry (graniastosłup) albo S (wierzchołek
 *   ostrosłupa), O – środek podstawy (O′ – środek górnej). Płaszczyzna tnie bryłę, a wielokąt przekroju scena liczy
 *   sama (część wspólna płaszczyzny z krawędziami) – reguła równoległych śladów domyka się więc „z rachunku”.
 *   `punkty` – dodatkowe punkty: „M=B'C'” (środek), „P=SN:0.25” (część odcinka od S), „P=SN:przekroj” (przecięcie
 *     odcinka SN z płaszczyzną przekroju);
 *   `przekroj` – „B,D,M” (płaszczyzna przez trzy punkty) | „A,B” + `nachylenie` (stopnie: płaszczyzna przez AB
 *     pochylona do podstawy w stronę bryły) | „poziomo” + `wys` (równoległa do podstawy na wysokości `wys`);
 *   `nazwy` – litery nowych wierzchołków przekroju wg krawędzi: „K=SC, L=SD”;
 *   `etap` – 0: tylko dane punkty, 1: + boki łączące dane punkty na jednej ścianie, 2: cały obrys (nowe boki
 *     przerywane), 3: wypełniony przekrój (domyślnie);
 *   `pomocniczy` – trójkąt pomocniczy „C',C,B” (fiolet; kąt prosty zaznacza się sam), `kat` – wierzchołek łuku kąta
 *     (domyślnie trzeci punkt trójkąta, „brak” – bez łuku); `odcinki` – przerywane odcinki pomocnicze „SO, OM”;
 *   `wyjmij` – "trojkat" (domyślnie, gdy jest `pomocniczy`) | "przekroj" (przekrój w prawdziwym kształcie: boki,
 *     kąty proste, wysokość trapezu/trójkąta, przekątne rombu) | "brak";
 *   `licz` – lista po przecinku: typ (rodzaj figury), pole, kat (kąt płaszczyzny z podstawą), rzut (P · cos φ),
 *     trojkat (boki trójkąta pomocniczego); `nazwa` – podpis przekroju („BMND”); `wynik: false` – „?” zamiast liczb;
 *   `rzut: true` – rzut prostokątny przekroju na podstawę; `obrot`, `pochyl`, `litery`, `jedn` jak w widoku bryły.
 *   Elementy (id): "bryla", "przekroj", "trojkat", "kat", "odcinki", "rzut", "wyjety" (płaski przekrój), "obliczenia".
 *
 * Elementy (id → YAML `parts`): "wysokosc", "wysokosc-sciany", "krawedz-boczna", "polowa-boku" (OM),
 *   "polowa-przekatnej" (OA), "polowa-krawedzi" (MA), "podstawa", "sciany-boczne", "trojkat", "kat", "obliczenia",
 *   "ostroslupy", "graniastoslup", "piasek", "przekatna-sciany", "przekatna-podstawy", "przekatna-bryly";
 *   tylko graniastosłup: "krawedz-podstawy" (odcinek a; "podstawa" to wielokąty obu podstaw), "krawedz-b" (prostopadłościan).
 *
 * Stan (`params` / `state` / `controls`):
 *   widok   – "bryla" (domyślnie) | "trzy" | "szesc" | "piasek"
 *   bryla   – "ostroslup" (domyślnie) | "graniastoslup"
 *   n       – 3 | 4 | 6 (podstawa), a – krawędź podstawy
 *   dane    – skąd wysokość: "H" (klucz H) | "hb" (klucz hb) | "k" (klucz k) | "kat-sciany" | "kat-krawedzi" (klucz alfa, stopnie)
 *   obrot   – obrót bryły w stopniach (jeśli scena ma go zmieniać w krokach, a uczeń suwakiem – dodaj do `controls`)
 *   pochyl  – wzniesienie kamery w stopniach (domyślnie 20)
 *   pokaz   – lista odcinków po przecinku: H, hb, k, r (OM), R (OA), m (MA); domyślnie "H,hb,k"
 *   trojkat – 0 | 1 | 2 | 3 (graniastosłup n = 4: także 4): podświetlony trójkąt prostokątny (−1 = dobierz do kąta z `dane`); szukane – klucz szukanego boku (domyślnie przeciwprostokątna)
 *   kat     – "brak" | "sciana" | "krawedz": łuk kąta nachylenia (domyślnie zgodnie z `dane`);
 *             graniastosłup: "przekatna" – kąt między przekątną z podświetlonego trójkąta a podstawą (domyślnie brak)
 *   b, c    – tylko graniastosłup z n = 4: b > 0 robi prostopadłościan a × b; c > 0 – wysokość podpisana „c” (domyślnie 0 = brak)
 *   rozloz  – 0–100: rozkładanie siatki ostrosłupa
 *   licz    – "brak" | "odcinki" | "pole" | "objetosc": rachunek w panelu; etap – ile wierszy (1–3)
 *   wynik   – false: ostatni wiersz rachunku kończy się znakiem „?” (pytanie w powtórce)
 *   nierownosc – true: wiersz H < h_b < k; litery – false chowa litery wierzchołków; jedn – jednostka ("cm")
 *   rozsun  – 0–100: rozsunięcie ostrosłupów w widokach "trzy"/"szesc"; jeden – true: w "szesc" tylko dolny ostrosłup
 *   porcje  – 0–3: ile ostrosłupów piasku przesypano (przycisk w scenie zmienia tę wartość – musi być w `controls`)
 */
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { P, liczba, useElementSize, viewWidth } from "./plansza";
import { smoothstep, useTween } from "./wspolne-2d";
import {
  Guzik,
  RAD,
  Tekst,
  analiza,
  cien,
  dlugosc,
  dodaj,
  dokladnie,
  graniastoslupK,
  jednostkowy,
  kierunekWidza,
  kwadrat,
  kwadratZapis,
  odejmij,
  ostroslupK,
  podstawa,
  przesun,
  razy,
  rzut,
  skalarny,
  srednia,
  srodek,
  swiatlo,
  szer,
  wart,
  type Kamera,
  type Kawalek,
  type P2,
  type V3,
  wektorowy,
} from "./przekroje-graniastoslupa-i-ostroslupa-wspolne";

const C_H = P.accent;
const C_HB = P.y;
const C_K = P.text;
const C_BASE = P.x;
const C_SAND = "#d9b76a";
const C_PIECES = ["#6fcde6", "#c8f257", "#9d8cf5"] as const;
const LITERY = ["A", "B", "C", "D", "E", "F"];
/** Graniastosłup: bez litery D (to przekątna bryły) i bez O. */
const LITERY_G = ["K", "L", "M", "N", "P", "R"];

const num = (v: unknown, d: number) => {
  const x = typeof v === "number" ? v : Number(v);
  return Number.isFinite(x) ? x : d;
};
const bool = (v: unknown, d: boolean) => (v === undefined || v === null ? d : v === true || v === "true" || v === 1);
const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));
const pts2 = (ps: P2[]) => ps.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");

interface Bok {
  klucz: string;
  sym: string;
  val: number;
  kolor: string;
  part: string;
}
/** Trójkąt prostokątny: T – górny wierzchołek, Q – wierzchołek kąta prostego, B – trzeci. */
interface Troj {
  lit: [string, string, string];
  pts: [V3, V3, V3];
  pion: Bok;
  poziom: Bok;
  przeciw: Bok;
}

const symKw = (b: Bok) => (b.sym.replace(/_/g, "").length > 2 ? `(${b.sym})²` : `${b.sym}²`);

function rownanie(t: Troj, szukane: string, wynik: boolean, jedn: string): string[] {
  const u = [t.pion, t.poziom, t.przeciw].find((b) => b.klucz === szukane) ?? t.przeciw;
  const j = jedn ? ` ${jedn}` : "";
  if (u === t.przeciw) {
    if (!wynik) return [`${symKw(u)} = ${symKw(t.pion)} + ${symKw(t.poziom)}`, `${u.sym} = ?`];
    return [
      `${symKw(u)} = ${kwadratZapis(t.pion.val)} + ${kwadratZapis(t.poziom.val)}`,
      `${symKw(u)} = ${kwadrat(t.pion.val)} + ${kwadrat(t.poziom.val)} = ${kwadrat(u.val)}`,
      `${u.sym} = ${wart(u.val)}${j}`,
    ];
  }
  const inny = u === t.pion ? t.poziom : t.pion;
  if (!wynik) return [`${symKw(u)} = ${symKw(t.przeciw)} − ${symKw(inny)}`, `${u.sym} = ?`];
  return [
    `${symKw(u)} = ${kwadratZapis(t.przeciw.val)} − ${kwadratZapis(inny.val)}`,
    `${symKw(u)} = ${kwadrat(t.przeciw.val)} − ${kwadrat(inny.val)} = ${kwadrat(u.val)}`,
    `${u.sym} = ${wart(u.val)}${j}`,
  ];
}

/** Pole podstawy n-kąta foremnego: zapis dokładny i wartość. */
function polePodstawy(n: number, a: number) {
  if (n === 4) return { wzor: "a²", txt: liczba(a * a), val: a * a, pierw: false, wsp: a * a };
  const wsp = n === 3 ? (a * a) / 4 : (3 * a * a) / 2;
  return { wzor: n === 3 ? "a²√3/4" : "6 · a²√3/4", txt: `${liczba(wsp)}√3`, val: wsp * Math.sqrt(3), pierw: true, wsp };
}

/** Ostatni wiersz jako pytanie: „P_b = ?”. */
const pytanie = (s: string) => `${s.split(" = ")[0]} = ?`;

interface Region {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Rzut na ekran dopasowany do regionu; skala nie zależy od obrotu (bryła nie „oddycha” przy obracaniu). */
function dopasuj(pts: V3[], cam: Kamera, reg: Region, mx: number, my: number) {
  let rho = 1e-6;
  let y0 = Infinity;
  let y1 = -Infinity;
  for (const p of pts) {
    rho = Math.max(rho, Math.hypot(p[0], p[2]));
    y0 = Math.min(y0, p[1]);
    y1 = Math.max(y1, p[1]);
  }
  const ce = Math.cos(cam.el);
  const se = Math.sin(cam.el);
  const span = (y1 - y0) * ce + 2 * rho * se;
  const s = Math.min((reg.w - 2 * mx) / (2 * rho), (reg.h - 2 * my) / Math.max(span, 1e-6));
  const cx = reg.x + reg.w / 2;
  const cy = reg.y + reg.h / 2 + (s * (y1 + y0) * ce) / 2;
  return (p: V3): P2 => {
    const q = rzut(p, cam);
    return [cx + s * q[0], cy + s * q[1]];
  };
}

type Rz = (p: V3) => P2;

/** Krawędzie bryły wypukłej: niewidoczne przerywane (z tyłu), widoczne ciągłe (z przodu). */
function krawedzie(k: Kawalek, rz: Rz, d: V3, key: string, op = 1): { tyl: ReactNode; przod: ReactNode } {
  const an = analiza(k, d);
  const line = (e: { a: number; b: number }, i: number, hidden: boolean) => {
    const p = rz(k.pts[e.a]!);
    const q = rz(k.pts[e.b]!);
    return (
      <line
        key={`${key}${hidden ? "h" : "v"}${i}`}
        x1={p[0]}
        y1={p[1]}
        x2={q[0]}
        y2={q[1]}
        stroke={P.text}
        strokeOpacity={(hidden ? 0.38 : 0.85) * op}
        strokeWidth={hidden ? 1.3 : 1.9}
        strokeDasharray={hidden ? "5 5" : undefined}
        strokeLinecap="round"
      />
    );
  };
  return {
    tyl: <g pointerEvents="none">{an.edges.map((e, i) => (e.front ? null : line(e, i, true)))}</g>,
    przod: <g pointerEvents="none">{an.edges.map((e, i) => (e.front ? line(e, i, false) : null))}</g>,
  };
}

/** Pełna (nieprzezroczysta) bryła wypukła: tylko ściany zwrócone do widza, cieniowane. */
function pelna(k: Kawalek, rz: Rz, cam: Kamera, kolor: string, key: string, op = 1): ReactNode {
  const an = analiza(k, kierunekWidza(cam));
  const L = swiatlo(cam);
  return (
    <g key={key}>
      {k.faces.map((f, i) =>
        an.front[i] ? (
          <polygon
            key={i}
            points={pts2(f.map((j) => rz(k.pts[j]!)))}
            fill={cien(kolor, 0.5 + 0.5 * Math.max(0, skalarny(an.normals[i]!, L)))}
            fillOpacity={op}
            stroke="#0d0b22"
            strokeWidth={1.3}
            strokeLinejoin="round"
          />
        ) : null,
      )}
    </g>
  );
}

/** Odcinek z podpisem odsuniętym w bok. */
function Odcinek({
  p,
  q,
  kolor,
  sw,
  label,
  strona,
  size,
  op = 1,
}: {
  p: P2;
  q: P2;
  kolor: string;
  sw: number;
  label?: string;
  /** wektor, w którego stronę odsunąć podpis */
  strona?: P2;
  size: number;
  op?: number;
}) {
  const mx = (p[0] + q[0]) / 2;
  const my = (p[1] + q[1]) / 2;
  let nx = -(q[1] - p[1]);
  let ny = q[0] - p[0];
  const nl = Math.hypot(nx, ny) || 1;
  nx /= nl;
  ny /= nl;
  if (strona && nx * strona[0] + ny * strona[1] < 0) {
    nx = -nx;
    ny = -ny;
  }
  const off = 13 + (label ? Math.abs(nx) * szer(label, size) * 0.5 : 0);
  return (
    <>
      <line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke="transparent" strokeWidth={18} />
      <line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={kolor} strokeWidth={sw} strokeLinecap="round" strokeOpacity={op} />
      {label && (
        <Tekst x={mx + nx * off} y={my + ny * off} size={size} fill={kolor} weight={700} opacity={op}>
          {label}
        </Tekst>
      )}
    </>
  );
}

export default function PrzekrojeGraniastoslupaIOstroslupa() {
  const widok = String(useSceneValue<unknown>("widok", "bryla"));
  return widok === "przekroj" ? <WidokPrzekroju /> : <WidokBryly />;
}

function WidokBryly() {
  const scene = useScene();
  const widok = String(useSceneValue<unknown>("widok", "bryla"));
  const pryzma = String(useSceneValue<unknown>("bryla", "ostroslup")) === "graniastoslup";
  const nRaw = Math.round(num(useSceneValue<unknown>("n", 4), 4));
  const n = nRaw === 3 || nRaw === 6 ? nRaw : 4;
  const aT = clamp(num(useSceneValue<unknown>("a", 6), 6), 0.5, 100000);
  const dane = String(useSceneValue<unknown>("dane", "H"));
  const vH = num(useSceneValue<unknown>("H", 4), 4);
  const vHb = num(useSceneValue<unknown>("hb", 5), 5);
  const vK = num(useSceneValue<unknown>("k", 5), 5);
  const alfa = clamp(num(useSceneValue<unknown>("alfa", 45), 45), 5, 85);
  const obrot = num(useSceneValue<unknown>("obrot", 30), 30);
  const pochyl = clamp(num(useSceneValue<unknown>("pochyl", 20), 20), 0, 90);
  const pokaz = String(useSceneValue<unknown>("pokaz", "H,hb,k"));
  const trojkatRaw = Math.round(num(useSceneValue<unknown>("trojkat", 0), 0));
  const szukane = String(useSceneValue<unknown>("szukane", ""));
  const katRaw = String(useSceneValue<unknown>("kat", "auto"));
  const rozlozT = clamp(num(useSceneValue<unknown>("rozloz", 0), 0), 0, 100);
  const licz = String(useSceneValue<unknown>("licz", "brak"));
  const etap = Math.round(num(useSceneValue<unknown>("etap", 3), 3));
  const wynik = bool(useSceneValue<unknown>("wynik", true), true);
  const nierownosc = bool(useSceneValue<unknown>("nierownosc", false), false);
  const litery = bool(useSceneValue<unknown>("litery", true), true);
  const jedn = String(useSceneValue<unknown>("jedn", "cm"));
  const rozsunT = clamp(num(useSceneValue<unknown>("rozsun", 0), 0), 0, 100);
  const jeden = bool(useSceneValue<unknown>("jeden", false), false);
  const porcjeT = clamp(Math.round(num(useSceneValue<unknown>("porcje", 0), 0)), 0, 3);
  const bRaw = num(useSceneValue<unknown>("b", 0), 0);
  const cRaw = num(useSceneValue<unknown>("c", 0), 0);
  const wierzcholki = String(useSceneValue<unknown>("wierzcholki", "KLM"));
  const symK = String(useSceneValue<unknown>("krawedz", "k"));
  /** prostopadłościan a × b × (c albo H) – tylko tryb graniastosłupa z kwadratową siatką wierzchołków */
  const prosto = pryzma && n === 4 && bRaw > 0;
  const bT = prosto ? clamp(bRaw, 0.5, 100000) : aT;
  const sH = prosto && cRaw > 0 ? "c" : "H";
  /** litery graniastosłupa: K, L, M… i K', L'… albo (liceum) A, B, C… i A₁, B₁, C₁… */
  const licealne = wierzcholki === "A1";
  const LG = licealne ? LITERY : LITERY_G;
  const gornaL = (s: string) => (licealne ? `${s}_1` : `${s}'`);
  /** przekątna podstawy graniastosłupa (n = 4: kwadrat albo prostokąt, n = 6: 2a) */
  const dpT = n === 6 ? 2 * aT : Math.hypot(aT, bT);

  const r1 = 1 / (2 * Math.tan(Math.PI / n)); // OM dla a = 1
  const R1 = 1 / (2 * Math.sin(Math.PI / n)); // OA dla a = 1
  let HT = prosto && cRaw > 0 ? cRaw : vH;
  if (!pryzma) {
    if (dane === "hb") HT = Math.sqrt(Math.max(0, vHb * vHb - (aT * r1) ** 2));
    else if (dane === "k") HT = Math.sqrt(Math.max(0, vK * vK - (aT * R1) ** 2));
    else if (dane === "kat-sciany") HT = aT * r1 * Math.tan(alfa * RAD);
    else if (dane === "kat-krawedzi") HT = aT * R1 * Math.tan(alfa * RAD);
  } else if (dane === "kat-przekatnej") HT = (trojkatRaw === 1 || n === 3 ? aT : dpT) * Math.tan(alfa * RAD);
  HT = Math.max(HT, aT * 0.05);
  let kat =
    katRaw === "auto"
      ? dane === "kat-sciany"
        ? "sciana"
        : dane === "kat-krawedzi"
          ? "krawedz"
          : pryzma && dane === "kat-przekatnej"
            ? "przekatna"
            : "brak"
      : katRaw;

  /* ── obrót przeciągnięciem (dodatek do `obrot`; zeruje się przy zmianie kroku albo suwaka) ── */
  const [dAz, setDAz] = useState(0);
  const drag = useRef<{ x: number; az: number } | null>(null);
  const przeciagnieto = useRef(false);
  useEffect(() => {
    setDAz(0);
  }, [scene.step, obrot]);
  const onDown = (e: PointerEvent<SVGSVGElement>) => {
    drag.current = { x: e.clientX, az: dAz };
    przeciagnieto.current = false;
  };
  const onMove = (e: PointerEvent<SVGSVGElement>) => {
    const g = drag.current;
    if (!g || (e.pointerType === "mouse" && !(e.buttons & 1))) return;
    const dx = e.clientX - g.x;
    if (Math.abs(dx) > 4) {
      przeciagnieto.current = true;
      setDAz(g.az + dx * 0.6);
    }
  };
  const onUp = () => {
    drag.current = null;
  };

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const VH = size.w && size.w < 440 ? 380 : 440;
  const W = viewWidth(size, VH, 330, 900);
  const side = W >= 700;
  const narrow = W < 460;
  const fs = narrow ? 14 : 15;

  const tw = useTween([obrot + dAz, pochyl, rozlozT, rozsunT, porcjeT, aT, HT, bT], 7, scene.motion > 0);
  const a = tw[5]!;
  const H = tw[6]!;
  const bb = tw[7]!;
  const net = widok === "bryla" && !pryzma ? smoothstep(tw[2]! / 100) : 0;
  const cam: Kamera = { az: tw[0]! * RAD, el: (tw[1]! + (90 - tw[1]!) * net) * RAD };
  const d = kierunekWidza(cam);

  /* ── długości docelowe (do napisów) ── */
  const rT = aT * r1;
  const RT = aT * R1;
  const hbT = Math.hypot(HT, rT);
  const kT = Math.hypot(HT, RT);
  const rSym = n === 4 ? "a/2" : n === 3 ? "a√3/6" : "a√3/2";
  const RSym = n === 4 ? "a√2/2" : n === 3 ? "a√3/3" : "a";
  const j1 = jedn ? ` ${jedn}` : "";
  const j2 = jedn ? ` ${jedn}²` : "";
  const j3 = jedn ? ` ${jedn}³` : "";

  /* ── geometria (wartości płynne) ── */
  const prostokat = (y: number): V3[] => [
    [-a / 2, y, bb / 2],
    [a / 2, y, bb / 2],
    [a / 2, y, -bb / 2],
    [-a / 2, y, -bb / 2],
  ];
  const base = prosto ? prostokat(0) : podstawa(n, a);
  const O: V3 = [0, 0, 0];
  const S: V3 = [0, H, 0];
  const A = base[0]!;
  const B = base[1]!;
  const M = srodek(A, B);
  const r = a * r1;
  const hb = Math.hypot(H, r);
  const top = prosto ? prostokat(H) : podstawa(n, a, H);
  const przeciwlegly = n === 6 ? 3 : 2; // wierzchołek naprzeciw A (dla trójkąta 2 graniastosłupa)

  /* ── trójkąt prostokątny ── */
  const trojkatAuto = trojkatRaw < 0 ? (dane === "kat-sciany" ? 1 : dane === "kat-krawedzi" ? 2 : 0) : trojkatRaw;
  const trojkat = pryzma ? (n === 3 ? clamp(trojkatAuto, 0, 1) : n === 4 ? clamp(trojkatAuto, 0, 4) : clamp(trojkatAuto, 0, 2)) : clamp(trojkatAuto, 0, 3);
  if (kat === "trojkat") kat = !pryzma && trojkat === 1 ? "sciana" : !pryzma && trojkat === 2 ? "krawedz" : "brak";
  /** łuk kąta przekątnej w graniastosłupie (w trójkącie podstawy 4 – tylko na wyraźne `kat: przekatna`) */
  const katPryzmy = kat === "przekatna" && !(trojkat === 4 && katRaw === "auto");
  let troj: Troj | null = null;
  if (widok === "bryla" && trojkat > 0) {
    const bH: Bok = { klucz: "H", sym: sH, val: HT, kolor: C_H, part: "wysokosc" };
    if (!pryzma) {
      const bHb: Bok = { klucz: "hb", sym: "h_b", val: hbT, kolor: C_HB, part: "wysokosc-sciany" };
      const bK: Bok = { klucz: "k", sym: symK, val: kT, kolor: C_K, part: "krawedz-boczna" };
      const bR: Bok = { klucz: "r", sym: rSym, val: rT, kolor: C_BASE, part: "polowa-boku" };
      const bRR: Bok = { klucz: "R", sym: RSym, val: RT, kolor: C_BASE, part: "polowa-przekatnej" };
      const bM: Bok = { klucz: "m", sym: "a/2", val: aT / 2, kolor: C_BASE, part: "polowa-krawedzi" };
      if (trojkat === 1) troj = { lit: ["S", "O", "M"], pts: [S, O, M], pion: bH, poziom: bR, przeciw: bHb };
      else if (trojkat === 2) troj = { lit: ["S", "O", "A"], pts: [S, O, A], pion: bH, poziom: bRR, przeciw: bK };
      else troj = { lit: ["S", "M", "A"], pts: [S, M, A], pion: bHb, poziom: bM, przeciw: bK };
    } else if (trojkat === 1) {
      const bA: Bok = { klucz: "a", sym: "a", val: aT, kolor: C_BASE, part: "krawedz-podstawy" };
      const bD: Bok = { klucz: "ds", sym: "d_b", val: Math.hypot(aT, HT), kolor: C_HB, part: "przekatna-sciany" };
      troj = { lit: [gornaL(LG[1]!), LG[1]!, LG[0]!], pts: [top[1]!, B, A], pion: bH, poziom: bA, przeciw: bD };
    } else if (trojkat === 3 || trojkat === 4) {
      /* n = 4 (zespół M4): 3 – kąt przekątnej bryły ze ścianą boczną (C'B'A), 4 – przekątna podstawy (CBA) */
      const bBC: Bok = prosto
        ? { klucz: "b", sym: "b", val: bT, kolor: C_BASE, part: "krawedz-b" }
        : { klucz: "a", sym: "a", val: aT, kolor: C_BASE, part: "krawedz-podstawy" };
      if (trojkat === 3) {
        const bDs: Bok = { klucz: "ds", sym: "d_b", val: Math.hypot(aT, HT), kolor: C_HB, part: "przekatna-sciany" };
        const bD: Bok = { klucz: "D", sym: "D", val: Math.hypot(dpT, HT), kolor: C_K, part: "przekatna-bryly" };
        troj = { lit: [gornaL(LG[2]!), gornaL(LG[1]!), LG[0]!], pts: [top[2]!, top[1]!, A], pion: bBC, poziom: bDs, przeciw: bD };
      } else {
        const bA: Bok = { klucz: "a", sym: "a", val: aT, kolor: C_BASE, part: "krawedz-podstawy" };
        const bP: Bok = { klucz: "dp", sym: "d_p", val: dpT, kolor: C_BASE, part: "przekatna-podstawy" };
        troj = { lit: [LG[2]!, LG[1]!, LG[0]!], pts: [base[2]!, B, A], pion: prosto ? bBC : { ...bA, klucz: "a2" }, poziom: bA, przeciw: bP };
      }
    } else {
      const bP: Bok = { klucz: "dp", sym: "d_p", val: dpT, kolor: C_BASE, part: "przekatna-podstawy" };
      const bD: Bok = { klucz: "D", sym: "D", val: Math.hypot(dpT, HT), kolor: C_K, part: "przekatna-bryly" };
      const L = LG[przeciwlegly]!;
      troj = { lit: [gornaL(L), L, LG[0]!], pts: [top[przeciwlegly]!, base[przeciwlegly]!, A], pion: bH, poziom: bP, przeciw: bD };
    }
  }

  /* ── panel: tytuł i wiersze rachunku ── */
  let tytul = "";
  let linie: string[] = [];
  const guzik = widok === "piasek";
  if (troj) {
    tytul = `Trójkąt ${trojkat}: △${troj.lit.join("")}`;
    linie = rownanie(troj, szukane, wynik, jedn);
    if (pryzma ? katPryzmy : (kat === "sciana" && trojkat === 1) || (kat === "krawedz" && trojkat === 2)) {
      const deg = Math.atan2(troj.pion.val, troj.poziom.val) / RAD;
      linie = [`kąt przy ${troj.lit[2]}: ${liczba(deg, 1)}°`, ...linie.filter((_, i) => !wynik || i !== 1)];
    }
  } else if (widok === "bryla") {
    const pp = prosto ? { wzor: "a · b", txt: liczba(aT * bT), val: aT * bT, pierw: false, wsp: aT * bT } : polePodstawy(n, aT);
    if (licz === "odcinki" && !pryzma) {
      linie = [`H = ${wart(HT)}   h_b = ${wart(hbT)}   ${symK} = ${wart(kT)}`];
      if (nierownosc) linie.push(`H < h_b < ${symK}, bo ${liczba(HT)} < ${liczba(hbT)} < ${liczba(kT)}`);
    } else if (licz === "pole" || licz === "objetosc") {
      const hBoku = pryzma ? HT : hbT;
      const hz = dokladnie(hBoku);
      const pbVal = prosto ? 2 * (aT + bT) * HT : pryzma ? n * aT * HT : (n * aT * hbT) / 2;
      const pbTxt = hz.prosta ? liczba(pbVal) : `≈ ${liczba(pbVal)}`;
      const all: string[] = [`P_p = ${pp.wzor} = ${pp.txt}${j2}`];
      if (licz === "pole") {
        all.push(
          prosto
            ? `P_b = 2 · (a + b) · ${sH} = 2 · ${liczba(aT + bT)} · ${liczba(HT)} = ${liczba(pbVal)}${j2}`
            : pryzma
            ? `P_b = ${n} · a · H = ${n} · ${liczba(aT)} · ${liczba(HT)} = ${liczba(pbVal)}${j2}`
            : hz.prosta
              ? `P_b = ${n} · ½ · a · h_b = ${n} · ½ · ${liczba(aT)} · ${hz.txt} = ${pbTxt}${j2}`
              : `P_b = ${n} · ½ · a · h_b ${pbTxt}${j2}`,
        );
        const pcVal = (pryzma ? 2 : 1) * pp.val + pbVal;
        const lewa = pryzma ? "P_c = 2 · P_p + P_b" : "P_c = P_p + P_b";
        all.push(
          !pp.pierw && hz.prosta
            ? `${lewa} = ${pryzma ? `2 · ${pp.txt}` : pp.txt} + ${liczba(pbVal)} = ${liczba(pcVal)}${j2}`
            : pryzma && pp.pierw && hz.prosta
              ? // graniastosłup: wynik dokładny jak w lekcji, np. (18√3 + 180) cm²
                `${lewa} = (${liczba(2 * pp.wsp)}√3 + ${liczba(pbVal)})${j2}`
              : `${lewa} ≈ ${liczba(pcVal)}${j2}`,
        );
      } else {
        const Hz = dokladnie(HT);
        const ulamek = pryzma ? "" : "⅓ · ";
        all.push(`V = ${ulamek}P_p · ${sH} = ${ulamek}${pp.txt} · ${Hz.txt.replace("≈ ", "")}`);
        const vVal = (pp.val * HT) / (pryzma ? 1 : 3);
        const wsp = (pp.wsp * HT) / (pryzma ? 1 : 3);
        all.push(Hz.prosta ? `V = ${liczba(wsp)}${pp.pierw ? "√3" : ""}${j3}` : `V ≈ ${liczba(vVal)}${j3}`);
      }
      linie = all.slice(0, clamp(etap, 1, 3));
      if (!wynik && linie.length) linie[linie.length - 1] = pytanie(linie[linie.length - 1]!);
    }
  } else if (widok === "trzy") {
    const all = ["3 przystające ostrosłupy: P_p = a², H = a", "V = a³/3 = ⅓ · a² · a = ⅓ · P_p · H"];
    linie = all.slice(0, clamp(etap, 0, 2));
  } else if (widok === "szesc") {
    const all = ["6 ostrosłupów: P_p = a², H = a/2", "V = a³/6 = ⅓ · a² · a/2 = ⅓ · P_p · H"];
    linie = all.slice(0, clamp(etap, 0, 2));
  } else if (widok === "piasek") {
    linie = [`Przesypane ostrosłupy: ${porcjeT}`];
    if (porcjeT >= 3) linie.push("Pełny: 3 ostrosłupy = 1 graniastosłup", "V = ⅓ · P_p · H");
    else linie.push(porcjeT === 0 ? "Ile razy trzeba przesypać?" : "Graniastosłup jeszcze niepełny");
  }
  if (tytul) linie = [tytul, ...linie];
  const hasPanel = linie.length > 0 || guzik;

  /* ── układ ── */
  const lineH = side ? 28 : 22;
  const lfs = side ? 16 : fs;
  const bottomH = side ? 0 : (troj ? Math.max(132, linie.length * lineH + 20) : linie.length ? linie.length * lineH + 12 : 0) + (guzik ? 48 : 0);
  const reg: Region = side ? { x: 6, y: 6, w: (hasPanel ? W * 0.56 : W) - 12, h: VH - 12 } : { x: 4, y: 4, w: W - 8, h: VH - bottomH - 8 };
  const panelX = side ? W * 0.58 : troj ? W * 0.44 : 14;
  const flatBox: Region = side ? { x: W * 0.58, y: 26, w: W * 0.4, h: 190 } : { x: 6, y: VH - bottomH + 2, w: W * 0.44 - 10, h: bottomH - 8 };
  const linesY = side ? (troj ? 250 : VH / 2 - (linie.length * lineH) / 2 - (guzik ? 30 : 0)) : VH - bottomH + 14;

  const warstwy: ReactNode[] = [];
  const napisy: ReactNode[] = [];
  let opis = "";

  if (widok === "bryla" && !pryzma) {
    /* ═══════════ ostrosłup: odcinki, trójkąty, siatka ═══════════ */
    opis = `Ostrosłup prawidłowy, n = ${n}, a = ${liczba(aT)}, H = ${liczba(HT)}`;
    const g0 = Math.PI - Math.atan2(H, r);
    const gam = g0 * (1 - net);
    const apexy = base.map((_, i) => {
      const phi = (2 * Math.PI * i) / n;
      const u: V3 = [Math.sin(phi), 0, Math.cos(phi)];
      return dodaj(razy(u, r + hb * Math.cos(gam)), [0, hb * Math.sin(gam), 0]);
    });
    const zlozona = net < 0.002;
    const rz = dopasuj([...base, ...apexy], cam, reg, narrow ? 30 : 40, narrow ? 24 : 30);
    const c2 = rz(srednia([O, S]));
    const b2 = base.map(rz);
    const sciany = base
      .map((p, i) => ({ i, pts: [p, base[(i + 1) % n]!, apexy[i]!] as V3[] }))
      .map((f) => ({ ...f, z: skalarny(srednia(f.pts), d) }))
      .sort((x, y) => x.z - y.z);
    const wnetrze = net > 0.02;
    const pok = new Set(pokaz.split(",").map((s) => s.trim()));
    const wTroj = new Set(troj ? [troj.pion.klucz, troj.poziom.klucz, troj.przeciw.klucz] : []);
    const ap0 = apexy[0]!;

    warstwy.push(
      <SvgPart key="podstawa" id="podstawa" anchor={rz(srednia([O, base[2 % n]!]))}>
        <polygon points={pts2(b2)} fill={C_BASE} fillOpacity={0.1 + 0.1 * net} stroke="none" />
      </SvgPart>,
    );
    warstwy.push(
      <SvgPart key="sciany" id="sciany-boczne" anchor={rz(srednia(sciany[sciany.length - 1]!.pts))}>
        {sciany.map((f) => (
          <polygon
            key={f.i}
            points={pts2(f.pts.map(rz))}
            fill={C_HB}
            fillOpacity={0.06 + 0.14 * net}
            stroke={zlozona ? "none" : P.text}
            strokeOpacity={0.8}
            strokeWidth={1.7}
            strokeLinejoin="round"
          />
        ))}
      </SvgPart>,
    );
    const kr = zlozona ? krawedzie(ostroslupK(base, S), rz, d, "o") : null;
    if (kr) warstwy.push(<g key="kr-tyl">{kr.tyl}</g>);
    else
      warstwy.push(
        <polygon key="obrys" points={pts2(b2)} fill="none" stroke={P.text} strokeOpacity={0.8} strokeWidth={1.7} strokeLinejoin="round" pointerEvents="none" />,
      );

    if (troj && !wnetrze) {
      const [T, Q, Bx] = troj.pts;
      const e = 0.07 * Math.max(a, H);
      const u = razy(jednostkowy(odejmij(T, Q)), e);
      const v = razy(jednostkowy(odejmij(Bx, Q)), e);
      warstwy.push(
        <SvgPart key="trojkat" id="trojkat" anchor={rz(srednia([T, Q, Bx]))}>
          <polygon points={pts2([T, Q, Bx].map(rz))} fill={P.text} fillOpacity={0.16} stroke="none" />
          <polyline points={pts2([dodaj(Q, u), dodaj(dodaj(Q, u), v), dodaj(Q, v)].map(rz))} fill="none" stroke={P.text} strokeWidth={1.5} />
        </SvgPart>,
      );
    }

    const odc = (klucz: string, part: string, p: V3, q: V3, kolor: string, label: string, strona: P2 | "odsrodka", wewn: boolean) => {
      const wT = wTroj.has(klucz);
      if (!(wT || pok.has(klucz)) || (wewn && wnetrze)) return;
      const P1 = rz(p);
      const Q1 = rz(q);
      const mid: P2 = [(P1[0] + Q1[0]) / 2, (P1[1] + Q1[1]) / 2];
      const st: P2 = strona === "odsrodka" ? [mid[0] - c2[0], mid[1] - c2[1] + 0.01] : strona;
      const slaby = !!troj && !wT;
      warstwy.push(
        <SvgPart key={`o-${klucz}`} id={part} anchor={[mid[0] + (st[0] < 0 ? 24 : -24), mid[1]]}>
          <Odcinek p={P1} q={Q1} kolor={kolor} sw={slaby ? 2 : 4} op={slaby ? 0.5 : 1} label={slaby ? undefined : label} strona={st} size={fs} />
        </SvgPart>,
      );
    };
    // z góry podpisy OM i OA rozchodzą się na zewnątrz kąta MOA; z boku oba leżą pod odcinkami
    const zGory = cam.el > 40 * RAD;
    const m2 = rz(M);
    const a2 = rz(A);
    odc("r", "polowa-boku", O, M, C_BASE, rSym, zGory ? [m2[0] - a2[0], m2[1] - a2[1]] : [0, 1], true);
    odc("R", "polowa-przekatnej", O, A, C_BASE, RSym, zGory ? [a2[0] - m2[0], a2[1] - m2[1]] : [0, 1], true);
    odc("H", "wysokosc", S, O, C_H, "H", [-1, 0], true);
    if (kr) warstwy.push(<g key="kr-przod">{kr.przod}</g>);
    odc("m", "polowa-krawedzi", M, A, C_BASE, "a/2", [0, 1], false);
    odc("hb", "wysokosc-sciany", ap0, M, C_HB, "h_b", net > 0.5 ? [1, 0] : "odsrodka", false);
    odc("k", "krawedz-boczna", ap0, A, C_K, symK, net > 0.5 ? [-1, 0] : "odsrodka", false);

    /* kąt nachylenia */
    if (kat !== "brak" && !wnetrze) {
      const V = kat === "sciana" ? M : A;
      const e1 = jednostkowy(odejmij(O, V));
      const ang = Math.atan2(H, dlugosc(odejmij(O, V)));
      const rad = 0.2 * dlugosc(odejmij(O, V)) + 0.06 * a;
      const luk: V3[] = Array.from({ length: 13 }, (_, i) => {
        const t = (ang * i) / 12;
        return dodaj(V, dodaj(razy(e1, rad * Math.cos(t)), [0, rad * Math.sin(t), 0]));
      });
      const lp = rz(dodaj(V, dodaj(razy(e1, rad * 1.75 * Math.cos(ang / 2)), [0, rad * 1.75 * Math.sin(ang / 2), 0])));
      const degT = Math.atan2(HT, kat === "sciana" ? rT : RT) / RAD;
      warstwy.push(
        <SvgPart key="kat" id="kat" anchor={[lp[0], lp[1] - 26]}>
          <polyline points={pts2(luk.map(rz))} fill="none" stroke={P.warn} strokeWidth={2.4} strokeLinecap="round" />
          <Tekst x={lp[0]} y={lp[1]} size={fs} fill={P.warn} weight={700}>{`${liczba(degT, 1)}°`}</Tekst>
        </SvgPart>,
      );
    }

    /* litery */
    if (litery) {
      const lit = (p: P2, dx: number, dy: number, s: string, key: string) =>
        napisy.push(
          <Tekst key={key} x={p[0] + dx} y={p[1] + dy} size={13} fill={P.muted} weight={600}>
            {s}
          </Tekst>,
        );
      const o2 = rz(O);
      b2.forEach((p, i) => {
        const vx = p[0] - o2[0];
        const vy = p[1] - o2[1];
        const l = Math.hypot(vx, vy) || 1;
        lit(p, (vx / l) * 13, (vy / l) * 13, LITERY[i]!, `l${i}`);
      });
      if (!wnetrze) {
        lit(rz(S), 0, -13, "S", "lS");
        if (pok.has("H") || wTroj.has("H") || pok.has("r") || pok.has("R")) lit(o2, -11, 9, "O", "lO");
      }
      if (pok.has("hb") || wTroj.has("hb") || wTroj.has("r") || wTroj.has("m") || pok.has("r") || pok.has("m")) lit(rz(M), 4, 14, "M", "lM");
      if (net > 0.9 && licz === "pole") {
        napisy.push(
          <Tekst key="pp" x={o2[0]} y={o2[1]} size={fs} fill={C_BASE} weight={700}>
            P_p
          </Tekst>,
        );
        const e1 = rz(srodek(base[1]!, base[2 % n]!));
        napisy.push(
          <Tekst key="a" x={e1[0] + (e1[0] - o2[0]) * 0.12} y={e1[1] + (e1[1] - o2[1]) * 0.12} size={fs} fill={P.text} weight={700}>
            a
          </Tekst>,
        );
      }
    }
  } else if (widok === "bryla") {
    /* ═══════════ graniastosłup prawidłowy (tryb dla zespołu od graniastosłupów) ═══════════ */
    opis = prosto
      ? `Prostopadłościan ${liczba(aT)} × ${liczba(bT)} × ${liczba(HT)}`
      : `Graniastosłup prawidłowy, n = ${n}, a = ${liczba(aT)}, H = ${liczba(HT)}`;
    const bryla = graniastoslupK(base, top);
    const rz = dopasuj(bryla.pts, cam, reg, narrow ? 30 : 40, narrow ? 24 : 30);
    const kr = krawedzie(bryla, rz, d, "g");
    const b2 = base.map(rz);
    const t2 = top.map(rz);
    const c2 = rz([0, H / 2, 0]);
    warstwy.push(
      <SvgPart key="podstawa" id="podstawa" anchor={rz([0, 0, 0])}>
        <polygon points={pts2(b2)} fill={C_BASE} fillOpacity={0.12} />
        <polygon points={pts2(t2)} fill={C_BASE} fillOpacity={0.12} />
      </SvgPart>,
    );
    warstwy.push(
      <SvgPart key="sciany" id="sciany-boczne" anchor={rz(srednia([A, B, top[0]!, top[1]!]))}>
        {base.map((p, i) => (
          <polygon key={i} points={pts2([p, base[(i + 1) % n]!, top[(i + 1) % n]!, top[i]!].map(rz))} fill={C_HB} fillOpacity={0.05} />
        ))}
      </SvgPart>,
    );
    warstwy.push(<g key="kt">{kr.tyl}</g>);
    const seg = (b: Bok, p: V3, q: V3, strona: P2 | "odsrodka") => {
      const P1 = rz(p);
      const Q1 = rz(q);
      const mid: P2 = [(P1[0] + Q1[0]) / 2, (P1[1] + Q1[1]) / 2];
      const st: P2 = strona === "odsrodka" ? [mid[0] - c2[0], mid[1] - c2[1] + 0.01] : strona;
      warstwy.push(
        <SvgPart key={`o-${b.klucz}`} id={b.part} anchor={[mid[0] + 24, mid[1]]}>
          <Odcinek p={P1} q={Q1} kolor={b.kolor} sw={4} label={b.sym} strona={st} size={fs} />
        </SvgPart>,
      );
    };
    if (troj) {
      const [T, Q, Bx] = troj.pts;
      const e = 0.07 * Math.max(a, H);
      const u = razy(jednostkowy(odejmij(T, Q)), e);
      const v = razy(jednostkowy(odejmij(Bx, Q)), e);
      warstwy.push(
        <SvgPart key="trojkat" id="trojkat" anchor={rz(srednia([T, Q, Bx]))}>
          <polygon points={pts2([T, Q, Bx].map(rz))} fill={P.text} fillOpacity={0.16} />
          <polyline points={pts2([dodaj(Q, u), dodaj(dodaj(Q, u), v), dodaj(Q, v)].map(rz))} fill="none" stroke={P.text} strokeWidth={1.5} />
        </SvgPart>,
      );
      seg(troj.poziom, Q, Bx, [0, 1]);
      seg(troj.pion, T, Q, "odsrodka");
      seg(troj.przeciw, T, Bx, [-1, -1]);
      if (katPryzmy) {
        /* kąt nachylenia przekątnej (bryły albo ściany bocznej) do podstawy – przy wierzchołku K */
        const pozioma = dlugosc(odejmij(Q, Bx));
        const pionowa = dlugosc(odejmij(T, Q));
        const e1 = jednostkowy(odejmij(Q, Bx));
        // drugi kierunek łuku: wzdłuż przyprostokątnej TQ (w trójkątach 1 i 2 to pion, w 3 i 4 – krawędź poziomo)
        const e2 = jednostkowy(odejmij(T, Q));
        const ang = Math.atan2(pionowa, pozioma);
        const rad = Math.min(0.24 * pozioma, 0.45 * pionowa) + 0.04 * a;
        const pkt = (t: number, k: number): V3 => dodaj(Bx, dodaj(razy(e1, rad * k * Math.cos(t)), razy(e2, rad * k * Math.sin(t))));
        const luk: V3[] = Array.from({ length: 13 }, (_, i) => pkt((ang * i) / 12, 1));
        const lp = rz(pkt(ang / 2, 1.7));
        const degT = Math.atan2(troj.pion.val, troj.poziom.val) / RAD;
        warstwy.push(
          <SvgPart key="kat" id="kat" anchor={[lp[0], lp[1] - 26]}>
            <polyline points={pts2(luk.map(rz))} fill="none" stroke={P.warn} strokeWidth={2.4} strokeLinecap="round" />
            <Tekst x={lp[0]} y={lp[1]} size={fs} fill={P.warn} weight={700}>{`${liczba(degT, 1)}°`}</Tekst>
          </SvgPart>,
        );
      }
    } else {
      seg({ klucz: "H", sym: sH, val: HT, kolor: C_H, part: "wysokosc" }, top[1]!, B, "odsrodka");
      seg({ klucz: "a", sym: "a", val: aT, kolor: C_BASE, part: "krawedz-podstawy" }, A, B, [0, 1]);
      if (prosto) seg({ klucz: "b", sym: "b", val: bT, kolor: C_BASE, part: "krawedz-b" }, B, base[2]!, "odsrodka");
    }
    warstwy.push(<g key="kp">{kr.przod}</g>);
    if (litery) {
      const o2 = rz(O);
      const ot = rz([0, H, 0]);
      b2.forEach((p, i) => {
        const l = Math.hypot(p[0] - o2[0], p[1] - o2[1]) || 1;
        napisy.push(
          <Tekst key={`l${i}`} x={p[0] + ((p[0] - o2[0]) / l) * 13} y={p[1] + ((p[1] - o2[1]) / l) * 13 + 4} size={13} fill={P.muted}>
            {LG[i]!}
          </Tekst>,
        );
      });
      t2.forEach((p, i) => {
        const l = Math.hypot(p[0] - ot[0], p[1] - ot[1]) || 1;
        napisy.push(
          <Tekst key={`t${i}`} x={p[0] + ((p[0] - ot[0]) / l) * 13} y={p[1] + ((p[1] - ot[1]) / l) * 13 - 4} size={13} fill={P.muted}>
            {gornaL(LG[i]!)}
          </Tekst>,
        );
      });
    }
  } else if (widok === "trzy" || widok === "szesc") {
    /* ═══════════ sześcian z 3 albo z 6 ostrosłupów ═══════════ */
    const h = 0.5;
    const e = (tw[3]! / 100) * (widok === "trzy" ? 0.75 : 0.62);
    opis = widok === "trzy" ? "Sześcian z trzech przystających ostrosłupów" : "Sześcian z sześciu ostrosłupów o wierzchołku w środku";
    const sciana = (os: number, znak: number): V3[] => {
      const j = (os + 1) % 3;
      const k = (os + 2) % 3;
      return (
        [
          [-h, -h],
          [h, -h],
          [h, h],
          [-h, h],
        ] as P2[]
      ).map(([u, v]) => {
        const p: V3 = [0, 0, 0];
        p[os] = znak * h;
        p[j] = u;
        p[k] = v;
        return p;
      });
    };
    const kier = (os: number, znak: number): V3 => {
      const p: V3 = [0, 0, 0];
      p[os] = znak;
      return p;
    };
    const szescian = graniastoslupK(sciana(1, -1), sciana(1, 1));
    const S0: V3 = [-h, h, h];
    const spec: { os: number; znak: number; kolor: string }[] =
      widok === "trzy"
        ? [
            { os: 0, znak: 1, kolor: C_PIECES[0] },
            { os: 1, znak: -1, kolor: C_PIECES[1] },
            { os: 2, znak: -1, kolor: C_PIECES[2] },
          ]
        : jeden
          ? [{ os: 1, znak: -1, kolor: C_PIECES[1] }]
          : [0, 1, 2].flatMap((os) => [1, -1].map((znak) => ({ os, znak, kolor: C_PIECES[os]! })));
    const kaw = spec.map((s) => {
      const przes = razy(kier(s.os, s.znak), jeden ? 0 : e);
      return { ...s, przes, k: przesun(ostroslupK(sciana(s.os, s.znak), widok === "trzy" ? S0 : [0, 0, 0]), przes) };
    });
    const lim = h + (widok === "trzy" ? 0.75 : 0.62) * (tw[3]! / 100);
    const rz = dopasuj(
      [
        [-lim, -lim, -lim],
        [lim, lim, lim],
        [lim, -lim, -lim],
        [-lim, lim, lim],
        [lim, -lim, lim],
        [-lim, lim, -lim],
        [lim, lim, -lim],
        [-lim, -lim, lim],
      ],
      cam,
      reg,
      narrow ? 14 : 24,
      narrow ? 16 : 24,
    );
    const kr = krawedzie(szescian, rz, d, "sz", jeden || e < 0.02 ? 1 : 0.45);
    warstwy.push(
      <SvgPart key="szescian" id="graniastoslup" anchor={rz([h, h, -h])}>
        {kr.tyl}
      </SvgPart>,
    );
    const posort = kaw.map((x) => ({ ...x, z: skalarny(srednia(x.k.pts), d) })).sort((x, y) => x.z - y.z);
    warstwy.push(
      <SvgPart key="kawalki" id="ostroslupy" anchor={rz(srednia(posort[posort.length - 1]!.k.pts))}>
        {posort.map((x) => pelna(x.k, rz, cam, x.kolor, `k${x.os}${x.znak}`, jeden ? 0.5 : 1))}
      </SvgPart>,
    );
    if (jeden || e < 0.02) warstwy.push(<g key="szp">{kr.przod}</g>);
    /* wysokość jednego ostrosłupa */
    if (etap >= 1) {
      if (widok === "trzy") {
        const dol = kaw[1]!;
        const p = rz(dodaj(S0, dol.przes));
        const q = rz(dodaj([-h, -h, h], dol.przes));
        warstwy.push(
          <SvgPart key="H" id="wysokosc" anchor={[p[0] - 26, (p[1] + q[1]) / 2]}>
            <Odcinek p={p} q={q} kolor={C_H} sw={4.5} label="H = a" strona={[-1, 0]} size={fs} />
          </SvgPart>,
        );
      } else if (jeden) {
        const p = rz([0, 0, 0]);
        const q = rz([0, -h, 0]);
        warstwy.push(
          <SvgPart key="H" id="wysokosc" anchor={[p[0] - 26, (p[1] + q[1]) / 2]}>
            <Odcinek p={p} q={q} kolor={C_H} sw={4.5} label="H = a/2" strona={[-1, 0]} size={fs} />
          </SvgPart>,
        );
      }
    }
    if (jeden || e < 0.02) {
      const p = rz([0, -h, h]);
      napisy.push(
        <Tekst key="a" x={p[0]} y={p[1] + 15} size={fs} weight={700}>
          a
        </Tekst>,
      );
    }
  } else {
    /* ═══════════ piasek: z ostrosłupa do graniastosłupa ═══════════ */
    opis = `Przesypywanie piasku z ostrosłupa do graniastosłupa, przesypano ${porcjeT} z 3`;
    const R = a * R1;
    const dx = R + 0.22 * a;
    const lewo: V3 = [-dx, 0, 0];
    const prawo: V3 = [dx, 0, 0];
    const miarka = przesun(ostroslupK(top, O), lewo);
    const naczynie = przesun(graniastoslupK(base, top), prawo);
    const poziom = (clamp(tw[4]!, 0, 3) / 3) * H;
    const rz = dopasuj([...miarka.pts, ...naczynie.pts], cam, reg, narrow ? 32 : 40, narrow ? 26 : 32);
    const kr = krawedzie(naczynie, rz, d, "n");
    const krM = krawedzie(miarka, rz, d, "m");
    warstwy.push(<g key="mt">{krM.tyl}</g>);
    warstwy.push(
      <SvgPart key="miarka" id="ostroslupy" anchor={rz(dodaj(lewo, [0, H * 0.7, 0]))}>
        {pelna(miarka, rz, cam, C_SAND, "miarka", 0.92)}
      </SvgPart>,
    );
    warstwy.push(
      <SvgPart key="naczynie" id="graniastoslup" anchor={rz(dodaj(prawo, [0, H, 0]))}>
        <polygon points={pts2(naczynie.pts.slice(0, n).map(rz))} fill={P.text} fillOpacity={0.06} />
        {kr.tyl}
      </SvgPart>,
    );
    if (poziom > H * 0.004) {
      const slup = przesun(graniastoslupK(base, podstawa(n, a, poziom)), prawo);
      warstwy.push(
        <SvgPart key="piasek" id="piasek" anchor={rz(dodaj(prawo, [0, poziom / 2, 0]))}>
          {pelna(slup, rz, cam, C_SAND, "slup", 0.95)}
        </SvgPart>,
      );
    }
    warstwy.push(<g key="np">{kr.przod}</g>);
    /* wspólna wysokość H między naczyniami */
    const hp = rz([0, H, 0]);
    const hq = rz([0, 0, 0]);
    warstwy.push(
      <SvgPart key="H" id="wysokosc" anchor={[hp[0], (hp[1] + hq[1]) / 2 - 26]}>
        <Odcinek p={hp} q={hq} kolor={C_H} sw={3} label="H" strona={[-1, 0]} size={fs} />
        <line x1={hp[0] - 7} y1={hp[1]} x2={hp[0] + 7} y2={hp[1]} stroke={C_H} strokeWidth={2.5} />
        <line x1={hq[0] - 7} y1={hq[1]} x2={hq[0] + 7} y2={hq[1]} stroke={C_H} strokeWidth={2.5} />
      </SvgPart>,
    );
    /* kreski ⅓ i ⅔ – dopiero po pierwszym przesypaniu (nie zdradzają odpowiedzi na pytanie „ile razy?”) */
    if (porcjeT >= 1) {
      let best = 0;
      naczynie.pts.slice(0, n).forEach((p, i) => {
        if (rz(p)[0] > rz(naczynie.pts[best]!)[0]) best = i;
      });
      const bp = naczynie.pts[best]!;
      ["⅓", "⅔"].forEach((s, i) => {
        const p = rz(dodaj(bp, [0, (H * (i + 1)) / 3, 0]));
        napisy.push(
          <g key={s}>
            <line x1={p[0] - 5} y1={p[1]} x2={p[0] + 7} y2={p[1]} stroke={P.text} strokeWidth={2} />
            <Tekst x={p[0] + 17} y={p[1]} size={fs}>
              {s}
            </Tekst>
          </g>,
        );
      });
    }
    const pm = rz(dodaj(lewo, [0, H, 0]));
    const pn = rz(dodaj(prawo, [0, H, 0]));
    const szczyt = (k: Kawalek) => Math.min(...k.pts.map((p) => rz(p)[1])) - 14;
    napisy.push(
      <Tekst key="tm" x={pm[0]} y={szczyt(miarka)} size={13} fill={P.muted}>
        ostrosłup
      </Tekst>,
      <Tekst key="tn" x={pn[0]} y={szczyt(naczynie)} size={13} fill={P.muted}>
        graniastosłup
      </Tekst>,
    );
  }

  /* ── „wyjęty” trójkąt z podpisami boków ── */
  let plaski: ReactNode = null;
  if (troj) {
    const u = [troj.pion, troj.poziom, troj.przeciw].find((b) => b.klucz === szukane) ?? troj.przeciw;
    const pod = (b: Bok) => `${b.sym} = ${!wynik && b === u ? "?" : dokladnie(b.val).txt.replace("≈ ", "")}`;
    const sz = narrow ? 13 : 14;
    const lv = pod(troj.pion);
    const lh = pod(troj.poziom);
    const lc = pod(troj.przeciw);
    const padL = szer(lv, sz) + 12;
    const padR = Math.min(szer(lc, sz) * 0.75 + 8, flatBox.w * 0.3);
    const padB = 24;
    const padT = 18;
    const sc = Math.min((flatBox.w - padL - padR) / troj.poziom.val, (flatBox.h - padT - padB) / troj.pion.val);
    const tw2 = troj.poziom.val * sc;
    const th2 = troj.pion.val * sc;
    const x0 = flatBox.x + padL + Math.max(0, (flatBox.w - padL - padR - tw2) / 2);
    const y0 = flatBox.y + padT + th2 + Math.max(0, (flatBox.h - padT - padB - th2) / 2);
    const Q: P2 = [x0, y0];
    const T: P2 = [x0, y0 - th2];
    const Bx: P2 = [x0 + tw2, y0];
    const m = Math.min(10, tw2 * 0.3, th2 * 0.3);
    plaski = (
      <SvgPart id="trojkat" anchor={[x0 + tw2 * 0.3, y0 - th2 * 0.3]}>
        <polygon points={pts2([T, Q, Bx])} fill={P.text} fillOpacity={0.1} stroke="none" />
        <polyline points={pts2([[x0 + m, y0], [x0 + m, y0 - m], [x0, y0 - m]])} fill="none" stroke={P.text} strokeWidth={1.4} />
        <line x1={T[0]} y1={T[1]} x2={Q[0]} y2={Q[1]} stroke={troj.pion.kolor} strokeWidth={3.5} strokeLinecap="round" />
        <line x1={Q[0]} y1={Q[1]} x2={Bx[0]} y2={Bx[1]} stroke={troj.poziom.kolor} strokeWidth={3.5} strokeLinecap="round" />
        <line x1={T[0]} y1={T[1]} x2={Bx[0]} y2={Bx[1]} stroke={troj.przeciw.kolor} strokeWidth={3.5} strokeLinecap="round" />
        <Tekst x={x0 - 8} y={y0 - th2 / 2} size={sz} fill={troj.pion.kolor} anchor="end" weight={700}>
          {lv}
        </Tekst>
        <Tekst x={Math.max(x0 + tw2 / 2, flatBox.x + szer(lh, sz) / 2 + 2)} y={y0 + 15} size={sz} fill={troj.poziom.kolor} weight={700}>
          {lh}
        </Tekst>
        <Tekst x={x0 + tw2 / 2 + 7} y={y0 - th2 / 2 - 9} size={sz} fill={troj.przeciw.kolor} anchor="start" weight={700}>
          {lc}
        </Tekst>
        <Tekst x={T[0]} y={T[1] - 10} size={12} fill={P.muted}>
          {troj.lit[0]}
        </Tekst>
        <Tekst x={Q[0] - 9} y={Q[1] - 1} size={12} fill={P.muted}>
          {troj.lit[1]}
        </Tekst>
        <Tekst x={Bx[0] + 9} y={Bx[1] - 1} size={12} fill={P.muted}>
          {troj.lit[2]}
        </Tekst>
      </SvgPart>
    );
  }

  const gw = 190;
  const gx = side ? W * 0.58 : W / 2 - gw / 2;
  const gy = side ? linesY + linie.length * lineH + 10 : VH - 46;

  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${VH}`}
      role="img"
      aria-label={opis}
      style={{ touchAction: "pan-y", cursor: "grab" }}
      onClickCapture={(e) => {
        // koniec przeciągania to nie kliknięcie w element
        if (przeciagnieto.current) {
          przeciagnieto.current = false;
          e.stopPropagation();
        }
      }}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerLeave={onUp}
      onPointerCancel={onUp}
    >
      {warstwy}
      <g pointerEvents="none">{napisy}</g>
      {plaski}
      {linie.length > 0 && (
        <SvgPart
          id="obliczenia"
          anchor={[Math.min(W - 24, panelX + Math.max(...linie.map((l) => szer(l, lfs))) + 26), linesY + ((linie.length - 1) * lineH) / 2]}
        >
          {linie.map((s, i) => {
            const last = i === linie.length - 1 && linie.length > 1 && widok !== "piasek";
            const head = !!tytul && i === 0;
            return (
              <Tekst key={i} x={panelX} y={linesY + i * lineH} size={lfs} anchor="start" fill={last ? P.accent : head ? P.muted : P.text} weight={last ? 700 : head ? 600 : 500} halo={false}>
                {s}
              </Tekst>
            );
          })}
        </SvgPart>
      )}
      {guzik && (
        <Guzik
          x={gx}
          y={gy}
          w={gw}
          label={porcjeT < 3 ? "Przesyp ostrosłup" : "Od nowa"}
          onClick={() => scene.setValue("porcje", porcjeT < 3 ? porcjeT + 1 : 0)}
        />
      )}
    </SvgStage>
  );
}

/* ═════════════════════════ TRYB PRZEKROJU PŁASZCZYZNĄ (zespół R4b, `widok: przekroj`) ═════════════════════════ */

/** Liczba z YAML-u: 6, 10,5, „6√3”, „4√3”. */
function liczbaZPierw(v: unknown, d: number): number {
  if (typeof v === "number" && Number.isFinite(v)) return v;
  if (typeof v === "string") {
    const s = v.replace(/,/g, ".").replace(/\s/g, "");
    const m = s.match(/^(\d*\.?\d*)√(\d+(?:\.\d+)?)$/);
    if (m) return (m[1] ? Number(m[1]) : 1) * Math.sqrt(Number(m[2]));
    const x = Number(s);
    if (s && Number.isFinite(x)) return x;
  }
  return d;
}
/** Nazwy punktów w napisie: „B'C'” → ["B'", "C'"]; prim może być ' albo ′. */
const tokeny = (s: string) => (s.match(/[A-Z](?:'|′)?/g) ?? []).map((t) => t.replace("′", "'"));
/** Litera z primem do wyświetlenia. */
const nazwaWysw = (s: string) => s.replace("'", "′");

interface Plaszczyzna {
  p0: V3;
  n: V3;
}

/** Część wspólna płaszczyzny i bryły wypukłej: wierzchołki wielokąta przekroju w kolejności obiegu. */
function przekrojBryly(kraw: [V3, V3][], pl: Plaszczyzna, skala: number): V3[] {
  const eps = 1e-7 * skala;
  const out: V3[] = [];
  const dodajPkt = (p: V3) => {
    if (!out.some((q) => dlugosc(odejmij(p, q)) < 1e-5 * skala)) out.push(p);
  };
  for (const [u, v] of kraw) {
    const du = skalarny(pl.n, odejmij(u, pl.p0));
    const dv = skalarny(pl.n, odejmij(v, pl.p0));
    if (Math.abs(du) < eps) dodajPkt(u);
    if (Math.abs(dv) < eps) dodajPkt(v);
    if ((du > eps && dv < -eps) || (du < -eps && dv > eps)) dodajPkt(dodaj(u, razy(odejmij(v, u), du / (du - dv))));
  }
  if (out.length < 3) return out;
  const c = srednia(out);
  const e1 = jednostkowy(odejmij(out[0]!, c));
  const e2 = jednostkowy(wektorowy(pl.n, e1));
  return out
    .map((p) => ({ p, a: Math.atan2(skalarny(odejmij(p, c), e2), skalarny(odejmij(p, c), e1)) }))
    .sort((x, y) => x.a - y.a)
    .map((x) => x.p);
}

/** Pole wielokąta płaskiego w przestrzeni. */
function poleWielokata(pts: V3[]): number {
  let s: V3 = [0, 0, 0];
  pts.forEach((p, i) => {
    s = dodaj(s, wektorowy(p, pts[(i + 1) % pts.length]!));
  });
  return dlugosc(s) / 2;
}

/** Rodzaj wielokąta przekroju (z długości boków i równoległości). */
function rodzaj(pts: V3[]): string {
  const n = pts.length;
  const bok = (i: number) => odejmij(pts[(i + 1) % n]!, pts[i]!);
  const L = pts.map((_, i) => dlugosc(bok(i)));
  const rowne = (a: number, b: number) => Math.abs(a - b) < 1e-6 * Math.max(a, b, 1);
  const rownolegle = (i: number, j: number) => dlugosc(wektorowy(jednostkowy(bok(i)), jednostkowy(bok(j)))) < 1e-6;
  const prosty = (i: number) => Math.abs(skalarny(jednostkowy(bok(i)), jednostkowy(bok((i + 1) % n)))) < 1e-6;
  if (n === 3) {
    const [a, b, c] = L as [number, number, number];
    const ktoryProsty = [0, 1, 2].some(prosty);
    if (rowne(a, b) && rowne(b, c)) return "trójkąt równoboczny";
    const rr = rowne(a, b) || rowne(b, c) || rowne(a, c);
    if (ktoryProsty) return rr ? "trójkąt prostokątny równoramienny" : "trójkąt prostokątny";
    return rr ? "trójkąt równoramienny" : "trójkąt";
  }
  if (n === 4) {
    const p1 = rownolegle(0, 2);
    const p2 = rownolegle(1, 3);
    const wszystkieRowne = L.every((x) => rowne(x, L[0]!));
    if (p1 && p2) {
      if (prosty(0)) return wszystkieRowne ? "kwadrat" : "prostokąt";
      return wszystkieRowne ? "romb" : "równoległobok";
    }
    if (p1 || p2) {
      const [r1, r2] = p1 ? [1, 3] : [0, 2];
      if ([0, 1, 2, 3].some(prosty)) return "trapez prostokątny";
      return rowne(L[r1]!, L[r2]!) ? "trapez równoramienny" : "trapez";
    }
    return "czworokąt";
  }
  if (n === 5) return "pięciokąt";
  if (n === 6) return L.every((x) => rowne(x, L[0]!)) ? "sześciokąt (boki równe)" : "sześciokąt";
  return "wielokąt";
}

/** Rzut wielokąta płaskiego na jego własną płaszczyznę: współrzędne 2D (u, v). */
function plaskie(pts: V3[], dolA: number, dolB: number): P2[] {
  // oś u wzdłuż boku dolA → dolB, oś v prostopadła w płaszczyźnie, w stronę reszty wielokąta
  const a = pts[dolA]!;
  const u = jednostkowy(odejmij(pts[dolB]!, a));
  const nrm = jednostkowy(wektorowy(odejmij(pts[dolB]!, a), odejmij(srednia(pts), a)));
  const v = jednostkowy(wektorowy(nrm, u));
  return pts.map((p) => [skalarny(odejmij(p, a), u), skalarny(odejmij(p, a), v)] as P2);
}

const katPrzy = (A: V3, V: V3, B: V3) => Math.acos(clamp(skalarny(jednostkowy(odejmij(A, V)), jednostkowy(odejmij(B, V))), -1, 1)) / RAD;

function WidokPrzekroju() {
  const scene = useScene();
  const pryzma = String(useSceneValue<unknown>("bryla", "graniastoslup")) !== "ostroslup";
  const nRaw = Math.round(num(useSceneValue<unknown>("n", 4), 4));
  const n = nRaw === 3 || nRaw === 6 ? nRaw : 4;
  const a = clamp(liczbaZPierw(useSceneValue<unknown>("a", 6), 6), 0.5, 1000);
  const H = clamp(liczbaZPierw(useSceneValue<unknown>("H", a), a), 0.2, 1000);
  const punktyTxt = String(useSceneValue<unknown>("punkty", ""));
  const przekrojTxt = String(useSceneValue<unknown>("przekroj", ""));
  const nachylenie = num(useSceneValue<unknown>("nachylenie", NaN), NaN);
  const wys = liczbaZPierw(useSceneValue<unknown>("wys", H / 2), H / 2);
  const nazwyTxt = String(useSceneValue<unknown>("nazwy", ""));
  const etap = Math.round(clamp(num(useSceneValue<unknown>("etap", 3), 3), 0, 3));
  const pomocTxt = String(useSceneValue<unknown>("pomocniczy", ""));
  const katTxt = String(useSceneValue<unknown>("kat", ""));
  const odcinkiTxt = String(useSceneValue<unknown>("odcinki", ""));
  const wyjmijRaw = String(useSceneValue<unknown>("wyjmij", "auto"));
  const licz = String(useSceneValue<unknown>("licz", ""));
  const rzutOn = bool(useSceneValue<unknown>("rzut", false), false);
  const nazwaTxt = String(useSceneValue<unknown>("nazwa", ""));
  const wynik = bool(useSceneValue<unknown>("wynik", true), true);
  const obrot = num(useSceneValue<unknown>("obrot", 30), 30);
  const pochyl = clamp(num(useSceneValue<unknown>("pochyl", 22), 22), 0, 90);
  const litery = bool(useSceneValue<unknown>("litery", true), true);
  const jedn = String(useSceneValue<unknown>("jedn", "cm"));

  /* ── obrót przeciągnięciem (jak w widoku bryły) ── */
  const [dAz, setDAz] = useState(0);
  const drag = useRef<{ x: number; az: number } | null>(null);
  const przeciagnieto = useRef(false);
  useEffect(() => {
    setDAz(0);
  }, [scene.step, obrot]);
  const onDown = (e: PointerEvent<SVGSVGElement>) => {
    drag.current = { x: e.clientX, az: dAz };
    przeciagnieto.current = false;
  };
  const onMove = (e: PointerEvent<SVGSVGElement>) => {
    const g = drag.current;
    if (!g || (e.pointerType === "mouse" && !(e.buttons & 1))) return;
    const dx = e.clientX - g.x;
    if (Math.abs(dx) > 4) {
      przeciagnieto.current = true;
      setDAz(g.az + dx * 0.6);
    }
  };
  const onUp = () => {
    drag.current = null;
  };

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const VH = size.w && size.w < 440 ? 380 : 440;
  const W = viewWidth(size, VH, 330, 900);
  const side = W >= 700;
  const narrow = W < 460;
  const fs = narrow ? 14 : 15;
  const tw = useTween([obrot + dAz, pochyl], 7, scene.motion > 0);
  const cam: Kamera = { az: tw[0]! * RAD, el: tw[1]! * RAD };
  const d = kierunekWidza(cam);

  /* ── bryła i nazwane punkty ── */
  const base = podstawa(n, a, 0);
  const pts = new Map<string, V3>();
  const kraw: [V3, V3][] = [];
  base.forEach((p, i) => pts.set(LITERY[i]!, p));
  pts.set("O", [0, 0, 0]);
  let kaw: Kawalek;
  if (pryzma) {
    const top = podstawa(n, a, H);
    top.forEach((p, i) => pts.set(`${LITERY[i]!}'`, p));
    pts.set("O'", [0, H, 0]);
    kaw = graniastoslupK(base, top);
    base.forEach((p, i) => kraw.push([p, base[(i + 1) % n]!], [top[i]!, top[(i + 1) % n]!], [p, top[i]!]));
  } else {
    const S: V3 = [0, H, 0];
    pts.set("S", S);
    kaw = ostroslupK(base, S);
    base.forEach((p, i) => kraw.push([p, base[(i + 1) % n]!], [p, S]));
  }
  const wierzcholki = new Set(pts.keys());
  const dodatkowe: string[] = [];
  /** punkty „P=SN:przekroj” – przecięcie odcinka SN z płaszczyzną przekroju (liczone po wyznaczeniu płaszczyzny) */
  const odlozone: { nazwa: string; X: string; Y: string }[] = [];
  for (const def of punktyTxt.split(",")) {
    const [lewa, prawa] = def.split("=");
    if (!lewa || !prawa) continue;
    const nazwa = tokeny(lewa)[0];
    const [odc, tStr] = prawa.split(":");
    const tk = tokeny(odc ?? "");
    if (!nazwa || tk.length < 2) continue;
    if (tStr && /przekr/.test(tStr)) {
      odlozone.push({ nazwa, X: tk[0]!, Y: tk[1]! });
      continue;
    }
    const P1 = pts.get(tk[0]!);
    const P2 = pts.get(tk[1]!);
    if (!P1 || !P2) continue;
    const t = tStr !== undefined ? num(tStr.replace(",", "."), 0.5) : 0.5;
    pts.set(nazwa, dodaj(P1, razy(odejmij(P2, P1), t)));
    dodatkowe.push(nazwa);
  }
  const skala = Math.max(a, H);
  const pt = (s: string) => pts.get(s);

  /* ── płaszczyzna przekroju ── */
  let pl: Plaszczyzna | null = null;
  let dane: string[] = [];
  const tkP = tokeny(przekrojTxt);
  if (/poziom/.test(przekrojTxt)) pl = { p0: [0, wys, 0], n: [0, 1, 0] };
  else if (tkP.length >= 3) {
    const [A, B, C] = tkP.slice(0, 3).map(pt);
    if (A && B && C) {
      const nn = wektorowy(odejmij(B, A), odejmij(C, A));
      if (dlugosc(nn) > 1e-9 * skala * skala) pl = { p0: A, n: jednostkowy(nn) };
    }
    dane = tkP;
  } else if (tkP.length === 2 && Number.isFinite(nachylenie)) {
    const [A, B] = tkP.map(pt);
    if (A && B) {
      const k = jednostkowy(odejmij(B, A));
      const mid = srodek(A, B);
      let u = jednostkowy(wektorowy(k, [0, 1, 0]));
      if (skalarny(u, odejmij([0, mid[1], 0], mid)) < 0) u = razy(u, -1);
      const phi = clamp(nachylenie, 0.5, 89.5) * RAD;
      const w = dodaj(razy(u, Math.cos(phi)), [0, Math.sin(phi), 0]);
      pl = { p0: A, n: jednostkowy(wektorowy(k, w)) };
    }
    dane = tkP;
  }
  for (const o of odlozone) {
    const X = pts.get(o.X);
    const Y = pts.get(o.Y);
    if (!pl || !X || !Y) continue;
    const dx = skalarny(pl.n, odejmij(X, pl.p0));
    const dy = skalarny(pl.n, odejmij(Y, pl.p0));
    if (Math.abs(dx - dy) < 1e-12 || dx * dy > 0) continue;
    pts.set(o.nazwa, dodaj(X, razy(odejmij(Y, X), dx / (dx - dy))));
    dodatkowe.push(o.nazwa);
  }
  const wiel0 = pl ? przekrojBryly(kraw, pl, skala) : [];
  const jestPrzekroj = wiel0.length >= 3;

  /* nazwy wierzchołków przekroju: nazwany punkt albo `nazwy` („K=SC, L=SD” – punkt na krawędzi SC to K) */
  const mapaNazw: { nazwa: string; P: V3; Q: V3 }[] = [];
  for (const def of nazwyTxt.split(",")) {
    const [lewa, prawa] = def.split("=");
    const nazwa = tokeny(lewa ?? "")[0];
    const tk = tokeny(prawa ?? "");
    const P1 = tk[0] ? pt(tk[0]) : undefined;
    const P2 = tk[1] ? pt(tk[1]) : undefined;
    if (nazwa && P1 && P2) mapaNazw.push({ nazwa, P: P1, Q: P2 });
  }
  const nazwij = (p: V3): string | null => {
    for (const [k, q] of pts) if (dlugosc(odejmij(p, q)) < 1e-5 * skala) return k;
    for (const m of mapaNazw) {
      const dv = odejmij(m.Q, m.P);
      const t = skalarny(odejmij(p, m.P), dv) / skalarny(dv, dv);
      if (t > 1e-6 && t < 1 - 1e-6 && dlugosc(odejmij(p, dodaj(m.P, razy(dv, t)))) < 1e-5 * skala) return m.nazwa;
    }
    return null;
  };
  /* kolejność obiegu jak w lekcji: od pierwszego danego punktu, w stronę najwcześniej podanego sąsiada */
  let wiel = wiel0;
  {
    const nz = wiel0.map(nazwij);
    const m = wiel0.length;
    const st = dane.length ? nz.indexOf(dane[0]!) : -1;
    if (st >= 0 && m >= 3) {
      const ranga = (x: string | null) => (x && dane.includes(x) ? dane.indexOf(x) : 99);
      const naprzod = ranga(nz[(st + 1) % m]!) <= ranga(nz[(st + m - 1) % m]!);
      wiel = Array.from({ length: m }, (_, i) => wiel0[(st + (naprzod ? i : m - i)) % m]!);
    }
  }
  const nazwyWiel = wiel.map(nazwij);
  const dany = (i: number) => {
    const nz = nazwyWiel[i];
    return !!nz && dane.includes(nz);
  };

  /* ── trójkąt pomocniczy i odcinki ── */
  const tkT = tokeny(pomocTxt);
  const troj = tkT.length >= 3 && tkT.slice(0, 3).every((s) => pts.has(s)) ? (tkT.slice(0, 3) as [string, string, string]) : null;
  const katV = /brak/.test(katTxt) ? null : (tokeny(katTxt)[0] ?? (troj ? troj[2] : null));
  const odcinki = odcinkiTxt
    .split(",")
    .map((s) => tokeny(s))
    .filter((t) => t.length >= 2 && pts.has(t[0]!) && pts.has(t[1]!)) as [string, string][];
  const wyjmij = wyjmijRaw === "auto" ? (troj ? "trojkat" : "brak") : wyjmijRaw;

  /* ── wartości do panelu ── */
  const pole = jestPrzekroj ? poleWielokata(wiel) : 0;
  const cosPhi = pl ? Math.abs(pl.n[1]) : 1;
  const phiDeg = Math.acos(clamp(cosPhi, 0, 1)) / RAD;
  const typ = jestPrzekroj ? rodzaj(wiel) : "";
  const nazwaPrzekroju = nazwaTxt
    ? tokeny(nazwaTxt).map(nazwaWysw).join("")
    : nazwyWiel.every(Boolean)
      ? nazwyWiel.map((s) => nazwaWysw(s!)).join("")
      : "";
  const j1 = jedn ? ` ${jedn}` : "";
  const j2 = jedn ? ` ${jedn}²` : "";
  const pozycje = new Set(licz.split(",").map((s) => s.trim()));
  const linie: string[] = [];
  if (jestPrzekroj && etap >= 2) {
    if (pozycje.has("typ")) linie.push(`${typ}${nazwaPrzekroju ? ` ${typ.startsWith("trójkąt") ? "△" : ""}${nazwaPrzekroju}` : ""}`);
    if (pozycje.has("pole")) linie.push(`P = ${wynik ? dokladnie(pole).txt.replace("≈ ", "≈ ") : "?"}${j2}`);
    if (pozycje.has("kat") && pl) linie.push(`kąt z podstawą: ${wynik ? `${liczba(phiDeg, 1)}°` : "?"}`);
    if (pozycje.has("rzut") && pl && wynik)
      linie.push(`P · cos ${liczba(phiDeg, 1)}° = ${dokladnie(pole * cosPhi).txt}${j2}`);
  }
  if (troj && pozycje.has("trojkat") && wynik) {
    const [T, Q, B] = troj.map((s) => pts.get(s)!) as [V3, V3, V3];
    const bok = (x: V3, y: V3) => dokladnie(dlugosc(odejmij(x, y))).txt;
    linie.push(`△${troj.map(nazwaWysw).join("")}: ${bok(T, Q)}, ${bok(Q, B)}, ${bok(T, B)}`);
  }

  /* ── układ ── */
  const flat = (wyjmij === "trojkat" && !!troj) || (wyjmij === "przekroj" && jestPrzekroj && etap >= 2);
  const lineH = side ? 26 : 22;
  const lfs = side ? 16 : fs;
  const bottomH = side ? 0 : flat ? Math.max(140, linie.length * lineH + 20) : linie.length ? linie.length * lineH + 14 : 0;
  const reg: Region = side ? { x: 6, y: 6, w: (flat || linie.length ? W * 0.56 : W) - 12, h: VH - 12 } : { x: 4, y: 4, w: W - 8, h: VH - bottomH - 8 };
  const flatBox: Region = side ? { x: W * 0.58, y: 24, w: W * 0.4, h: linie.length ? 230 : VH - 48 } : { x: 6, y: VH - bottomH + 4, w: (linie.length ? W * 0.5 : W) - 12, h: bottomH - 10 };
  const panelX = side ? W * 0.58 : flat ? W * 0.52 : 14;
  const panelW = side ? W * 0.4 : flat ? W * 0.48 - 12 : W - 28;
  const linesY = side ? (flat ? 290 : VH / 2 - (linie.length * lineH) / 2) : VH - bottomH + 18;

  const rz = dopasuj([...pts.values()].filter((p) => p[1] >= -1e-9), cam, reg, narrow ? 30 : 40, narrow ? 24 : 30);
  const kr = krawedzie(kaw, rz, d, "p");
  const warstwy: ReactNode[] = [];
  const napisy: ReactNode[] = [];

  /* podstawa i niewidoczne krawędzie bryły */
  const kotwicaBryly = rz(pryzma ? pts.get("A'")! : srodek(pts.get("S")!, pts.get("A")!));
  warstwy.push(
    <SvgPart key="kt" id="bryla" anchor={[kotwicaBryly[0] - 22, kotwicaBryly[1]]}>
      <polygon points={pts2(base.map(rz))} fill={C_BASE} fillOpacity={0.1} stroke="none" />
      {kr.tyl}
    </SvgPart>,
  );

  /* rzut przekroju na podstawę */
  if (rzutOn && jestPrzekroj && etap >= 2) {
    const cien2 = wiel.map((p) => [p[0], 0, p[2]] as V3);
    warstwy.push(
      <SvgPart key="rzut" id="rzut" anchor={rz(srednia(cien2))}>
        <polygon points={pts2(cien2.map(rz))} fill={C_BASE} fillOpacity={0.3} stroke={C_BASE} strokeWidth={1.6} strokeDasharray="5 4" />
        {wiel.map((p, i) => {
          const A = rz(p);
          const B = rz([p[0], 0, p[2]]);
          return Math.abs(p[1]) > 1e-6 * skala ? <line key={i} x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={C_BASE} strokeOpacity={0.6} strokeDasharray="3 4" /> : null;
        })}
      </SvgPart>,
    );
  }

  /* przekrój */
  if (jestPrzekroj && etap >= 1) {
    const w2 = wiel.map(rz);
    const boki = wiel.map((_, i) => {
      const j = (i + 1) % wiel.length;
      const znany = dany(i) && dany(j);
      if (!znany && etap < 2) return null;
      const P1 = w2[i]!;
      const Q1 = w2[j]!;
      return (
        <line
          key={i}
          x1={P1[0]}
          y1={P1[1]}
          x2={Q1[0]}
          y2={Q1[1]}
          stroke={P.accent}
          strokeWidth={3}
          strokeLinecap="round"
          strokeDasharray={!znany && etap === 2 ? "7 5" : undefined}
        />
      );
    });
    warstwy.push(
      <SvgPart key="przekroj" id="przekroj" anchor={rz(srednia(wiel))}>
        {etap >= 3 && <polygon points={pts2(w2)} fill={P.accent} fillOpacity={0.2} stroke="none" />}
        {boki}
      </SvgPart>,
    );
  }

  /* odcinki pomocnicze */
  if (odcinki.length)
    warstwy.push(
      <SvgPart key="odc" id="odcinki" anchor={rz(srodek(pts.get(odcinki[0]![0])!, pts.get(odcinki[0]![1])!))}>
        {odcinki.map(([x, y], i) => {
          const A = rz(pts.get(x)!);
          const B = rz(pts.get(y)!);
          return <line key={i} x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={C_BASE} strokeWidth={2.2} strokeDasharray="6 4" strokeLinecap="round" />;
        })}
      </SvgPart>,
    );

  /* trójkąt pomocniczy w bryle */
  const prostyPrzy = (tri: [V3, V3, V3]) => [0, 1, 2].filter((i) => Math.abs(katPrzy(tri[(i + 2) % 3]!, tri[i]!, tri[(i + 1) % 3]!) - 90) < 0.05);
  if (troj) {
    const tri = troj.map((s) => pts.get(s)!) as [V3, V3, V3];
    const t2 = tri.map(rz);
    const znacznik = prostyPrzy(tri).map((i) => {
      const V = tri[i]!;
      const e = 0.07 * skala;
      const u = razy(jednostkowy(odejmij(tri[(i + 1) % 3]!, V)), e);
      const v = razy(jednostkowy(odejmij(tri[(i + 2) % 3]!, V)), e);
      return <polyline key={i} points={pts2([dodaj(V, u), dodaj(dodaj(V, u), v), dodaj(V, v)].map(rz))} fill="none" stroke={P.text} strokeWidth={1.4} />;
    });
    warstwy.push(
      <SvgPart key="troj" id="trojkat" anchor={rz(srednia(tri))}>
        <polygon points={pts2(t2)} fill={C_HB} fillOpacity={0.22} stroke={C_HB} strokeWidth={2.6} strokeLinejoin="round" />
        {znacznik}
      </SvgPart>,
    );
    if (katV && troj.includes(katV)) {
      const i = troj.indexOf(katV);
      const V = tri[i]!;
      const A1 = tri[(i + 1) % 3]!;
      const B1 = tri[(i + 2) % 3]!;
      const e1 = jednostkowy(odejmij(A1, V));
      const ang = katPrzy(A1, V, B1) * RAD;
      const e2 = jednostkowy(odejmij(odejmij(B1, V), razy(e1, skalarny(odejmij(B1, V), e1))));
      const rad = 0.13 * Math.min(dlugosc(odejmij(A1, V)), dlugosc(odejmij(B1, V))) + 0.05 * skala;
      const pkt = (t: number, k: number): V3 => dodaj(V, dodaj(razy(e1, rad * k * Math.cos(t)), razy(e2, rad * k * Math.sin(t))));
      const luk = Array.from({ length: 13 }, (_, j) => pkt((ang * j) / 12, 1));
      const lp = rz(pkt(ang / 2, 1.9));
      warstwy.push(
        <SvgPart key="kat" id="kat" anchor={[lp[0], lp[1] - 24]}>
          <polyline points={pts2(luk.map(rz))} fill="none" stroke={P.warn} strokeWidth={2.4} strokeLinecap="round" />
          {wynik && (
            <Tekst x={lp[0]} y={lp[1]} size={fs} fill={P.warn} weight={700}>{`${liczba(ang / RAD, 1)}°`}</Tekst>
          )}
        </SvgPart>,
      );
    }
  }
  warstwy.push(
    <SvgPart key="kp" id="bryla">
      {kr.przod}
    </SvgPart>,
  );

  /* punkty: dane (od początku), nowe wierzchołki przekroju (od etapu 2), nazwane punkty pomocnicze */
  const c2 = rz([0, H / 2, 0]);
  const pokazane = new Set<string>();
  const kropka = (p: V3, nazwa: string | null, kolor: string, key: string, r = 4.5) => {
    const q = rz(p);
    warstwy.push(<circle key={`k${key}`} cx={q[0]} cy={q[1]} r={r} fill={kolor} stroke="#0d0b22" strokeWidth={1.5} pointerEvents="none" />);
    if (nazwa && litery && !pokazane.has(nazwa)) {
      pokazane.add(nazwa);
      const vx = q[0] - c2[0];
      const vy = q[1] - c2[1];
      const l = Math.hypot(vx, vy) || 1;
      napisy.push(
        <Tekst key={`n${key}`} x={q[0] + (vx / l) * 14} y={q[1] + (vy / l) * 14} size={14} fill={kolor === P.accent ? P.accent : P.text} weight={700}>
          {nazwaWysw(nazwa)}
        </Tekst>,
      );
    }
  };
  if (jestPrzekroj) {
    wiel.forEach((p, i) => {
      if (dany(i) || etap >= 2) kropka(p, nazwyWiel[i] ?? null, P.accent, `w${i}`);
    });
  } else dane.forEach((s, i) => pts.has(s) && kropka(pts.get(s)!, s, P.accent, `d${i}`));
  const uzyte = new Set<string>([...(troj ?? []), ...odcinki.flat(), ...dane]);
  dodatkowe.forEach((s, i) => {
    if (uzyte.has(s) && !pokazane.has(s)) kropka(pts.get(s)!, s, P.text, `x${i}`, 3.5);
  });
  if (!pryzma && litery && (uzyte.has("O") || odcinki.length)) {
    if (!pokazane.has("O")) kropka(pts.get("O")!, "O", P.text, "O", 3);
  }
  /* litery wierzchołków bryły */
  if (litery) {
    for (const s of wierzcholki) {
      if (s === "O" || s === "O'" || pokazane.has(s)) continue;
      const q = rz(pts.get(s)!);
      const vx = q[0] - c2[0];
      const vy = q[1] - c2[1];
      const l = Math.hypot(vx, vy) || 1;
      napisy.push(
        <Tekst key={`v${s}`} x={q[0] + (vx / l) * 13} y={q[1] + (vy / l) * 13} size={13} fill={P.muted} weight={600}>
          {nazwaWysw(s)}
        </Tekst>,
      );
    }
  }

  /* ── płaski rysunek: trójkąt pomocniczy albo przekrój ── */
  let plaski: ReactNode = null;
  if (flat) {
    let wsp: P2[] = [];
    let etyk: string[] = [];
    let kolor: string = C_HB;
    let id = "trojkat";
    let wysokosci: { od: number; do: [number, number] }[] = [];
    let przekatne = false;
    if (wyjmij === "trojkat" && troj) {
      const tri = troj.map((s) => pts.get(s)!) as V3[];
      // podstawa rysunku: bok Q–B (drugi i trzeci punkt), wierzchołek T u góry
      wsp = plaskie([tri[1]!, tri[2]!, tri[0]!], 0, 1);
      wsp = [wsp[2]!, wsp[0]!, wsp[1]!];
      etyk = troj;
    } else {
      kolor = P.accent;
      id = "wyjety";
      // dolny bok: leżący w podstawie bryły, a jeśli nie ma – najdłuższy
      const m = wiel.length;
      let dol = wiel.findIndex((p, i) => Math.abs(p[1]) < 1e-6 * skala && Math.abs(wiel[(i + 1) % m]![1]) < 1e-6 * skala);
      if (dol < 0) {
        let best = 0;
        wiel.forEach((p, i) => {
          if (dlugosc(odejmij(wiel[(i + 1) % m]!, p)) > dlugosc(odejmij(wiel[(best + 1) % m]!, wiel[best]!)) + 1e-9) best = i;
        });
        dol = best;
      }
      const kol = Array.from({ length: m }, (_, i) => wiel[(dol + i) % m]!);
      wsp = plaskie(kol, 0, 1);
      etyk = Array.from({ length: m }, (_, i) => nazwyWiel[(dol + i) % m] ?? "");
      if (typ.startsWith("trapez") || typ.startsWith("trójkąt")) {
        // wysokość opuszczona na dolny bok (u trapezu z obu końców krótszej podstawy)
        const odIdx = typ.startsWith("trójkąt") ? [2] : [m - 1, 2].filter((i) => i < m);
        wysokosci = odIdx.map((i) => ({ od: i, do: [wsp[i]![0], 0] as [number, number] }));
        if (typ.startsWith("trójkąt prostokątny") && (Math.abs(wsp[2]![0]) < 1e-6 || Math.abs(wsp[2]![0] - wsp[1]![0]) < 1e-6)) wysokosci = [];
        if (typ === "trapez prostokątny") wysokosci = wysokosci.filter((h) => Math.abs(h.do[0]) > 1e-6 && Math.abs(h.do[0] - wsp[1]![0]) > 1e-6);
      }
      przekatne = typ === "romb";
    }
    // dopasowanie do pola
    const xs = wsp.map((p) => p[0]);
    const ys = wsp.map((p) => p[1]);
    const minX = Math.min(...xs, 0);
    const maxX = Math.max(...xs);
    const maxY = Math.max(...ys);
    const padL = 34;
    const padR = 34;
    const padT = 22;
    const padB = 26;
    const sc = Math.min((flatBox.w - padL - padR) / Math.max(1e-6, maxX - minX), (flatBox.h - padT - padB) / Math.max(1e-6, maxY));
    const ox = flatBox.x + padL + (flatBox.w - padL - padR - (maxX - minX) * sc) / 2 - minX * sc;
    const oy = flatBox.y + padT + (flatBox.h - padT - padB + maxY * sc) / 2;
    const S2 = (p: P2): P2 => [ox + p[0] * sc, oy - p[1] * sc];
    const s2 = wsp.map(S2);
    const sc2: P2 = [s2.reduce((s, p) => s + p[0], 0) / s2.length, s2.reduce((s, p) => s + p[1], 0) / s2.length];
    const m = s2.length;
    const dlug3 = (i: number, j: number) => Math.hypot(wsp[i]![0] - wsp[j]![0], wsp[i]![1] - wsp[j]![1]);
    const elementy: ReactNode[] = [];
    elementy.push(<polygon key="f" points={pts2(s2)} fill={kolor} fillOpacity={0.14} stroke={kolor} strokeWidth={2.6} strokeLinejoin="round" />);
    const sz = narrow ? 13 : 14;
    for (let i = 0; i < m; i++) {
      const j = (i + 1) % m;
      const A = s2[i]!;
      const B = s2[j]!;
      const mx = (A[0] + B[0]) / 2;
      const my = (A[1] + B[1]) / 2;
      let nx = -(B[1] - A[1]);
      let ny = B[0] - A[0];
      const nl = Math.hypot(nx, ny) || 1;
      nx /= nl;
      ny /= nl;
      if (nx * (mx - sc2[0]) + ny * (my - sc2[1]) < 0) {
        nx = -nx;
        ny = -ny;
      }
      const txt = wynik ? dokladnie(dlug3(i, j)).txt.replace("≈ ", "≈") : "";
      if (txt)
        elementy.push(
          <Tekst key={`b${i}`} x={mx + nx * (10 + Math.abs(nx) * szer(txt, sz) * 0.5)} y={my + ny * 12} size={sz} fill={P.text} weight={600}>
            {txt}
          </Tekst>,
        );
    }
    // kąty proste
    for (let i = 0; i < m; i++) {
      const V = wsp[i]!;
      const A = wsp[(i + m - 1) % m]!;
      const B = wsp[(i + 1) % m]!;
      const u: P2 = [A[0] - V[0], A[1] - V[1]];
      const v: P2 = [B[0] - V[0], B[1] - V[1]];
      const cosk = (u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v) || 1);
      if (Math.abs(cosk) < 1e-4) {
        const e = 9 / sc;
        const ul = Math.hypot(...u);
        const vl = Math.hypot(...v);
        const p1: P2 = [V[0] + (u[0] / ul) * e, V[1] + (u[1] / ul) * e];
        const p3: P2 = [V[0] + (v[0] / vl) * e, V[1] + (v[1] / vl) * e];
        const p2: P2 = [p1[0] + (v[0] / vl) * e, p1[1] + (v[1] / vl) * e];
        elementy.push(<polyline key={`r${i}`} points={pts2([p1, p2, p3].map(S2))} fill="none" stroke={P.text} strokeWidth={1.3} />);
      }
    }
    // wysokości (przerywane) z podpisem h
    wysokosci.forEach((h, k) => {
      const A = S2(wsp[h.od]!);
      const B = S2(h.do);
      const dlug = wsp[h.od]![1];
      elementy.push(<line key={`h${k}`} x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={P.text} strokeWidth={1.6} strokeDasharray="5 4" />);
      // przedłużenie podstawy, gdy spodek wypada poza bok
      if (h.do[0] < -1e-6 || h.do[0] > wsp[1]![0] + 1e-6) {
        const E = S2([h.do[0] < 0 ? 0 : wsp[1]![0], 0]);
        elementy.push(<line key={`e${k}`} x1={E[0]} y1={E[1]} x2={B[0]} y2={B[1]} stroke={P.text} strokeOpacity={0.5} strokeWidth={1.2} strokeDasharray="3 4" />);
      }
      if (k === 0 && wynik)
        elementy.push(
          <Tekst key={`ht${k}`} x={A[0] + 8} y={(A[1] + B[1]) / 2} size={sz} anchor="start" fill={P.text} weight={600}>
            {`h = ${dokladnie(dlug).txt}`}
          </Tekst>,
        );
    });
    if (przekatne && m === 4) {
      [
        [0, 2],
        [1, 3],
      ].forEach(([i, j], k) => {
        const A = s2[i!]!;
        const B = s2[j!]!;
        elementy.push(<line key={`d${k}`} x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={P.text} strokeWidth={1.4} strokeDasharray="5 4" />);
        if (wynik) {
          const t = 0.3 + 0.4 * k;
          elementy.push(
            <Tekst key={`dt${k}`} x={A[0] + (B[0] - A[0]) * t} y={A[1] + (B[1] - A[1]) * t - 10} size={sz} fill={P.text} weight={600}>
              {dokladnie(dlug3(i!, j!)).txt}
            </Tekst>,
          );
        }
      });
    }
    // kąt w trójkącie pomocniczym
    if (wyjmij === "trojkat" && troj && katV && troj.includes(katV)) {
      const i = troj.indexOf(katV);
      const V = s2[i]!;
      const A = s2[(i + 1) % 3]!;
      const B = s2[(i + 2) % 3]!;
      const a1 = Math.atan2(A[1] - V[1], A[0] - V[0]);
      let a2 = Math.atan2(B[1] - V[1], B[0] - V[0]);
      if (a2 - a1 > Math.PI) a2 -= 2 * Math.PI;
      if (a1 - a2 > Math.PI) a2 += 2 * Math.PI;
      const r = 22;
      const luk = Array.from({ length: 13 }, (_, j) => {
        const t = a1 + ((a2 - a1) * j) / 12;
        return [V[0] + r * Math.cos(t), V[1] + r * Math.sin(t)] as P2;
      });
      elementy.push(<polyline key="kat" points={pts2(luk)} fill="none" stroke={P.warn} strokeWidth={2.2} />);
    }
    // litery
    s2.forEach((p, i) => {
      const nz = etyk[i];
      if (!nz) return;
      const vx = p[0] - sc2[0];
      const vy = p[1] - sc2[1];
      const l = Math.hypot(vx, vy) || 1;
      elementy.push(
        <Tekst key={`l${i}`} x={p[0] + (vx / l) * 13} y={p[1] + (vy / l) * 13} size={12} fill={P.muted}>
          {nazwaWysw(nz)}
        </Tekst>,
      );
    });
    plaski = (
      <SvgPart id={id} anchor={[flatBox.x + flatBox.w - 18, flatBox.y + 14]}>
        {elementy}
      </SvgPart>
    );
  }

  const opis = `${pryzma ? "Graniastosłup" : "Ostrosłup"} prawidłowy, n = ${n}${jestPrzekroj ? `, przekrój: ${typ}` : ""}`;

  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${VH}`}
      role="img"
      aria-label={opis}
      style={{ touchAction: "pan-y", cursor: "grab" }}
      onClickCapture={(e) => {
        if (przeciagnieto.current) {
          przeciagnieto.current = false;
          e.stopPropagation();
        }
      }}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerLeave={onUp}
      onPointerCancel={onUp}
    >
      {warstwy}
      <g pointerEvents="none">{napisy}</g>
      {plaski}
      {linie.length > 0 && (
        <SvgPart id="obliczenia" anchor={[Math.min(W - 24, panelX + Math.max(...linie.map((l) => szer(l, lfs))) + 26), linesY + ((linie.length - 1) * lineH) / 2]}>
          {linie.map((s, i) => (
            <Tekst
              key={i}
              x={panelX}
              y={linesY + i * lineH}
              size={Math.min(lfs, (lfs * panelW) / Math.max(1, szer(s, lfs)))}
              anchor="start"
              fill={i === 0 ? P.accent : P.text}
              weight={i === 0 ? 700 : 500}
              halo={false}
            >
              {s}
            </Tekst>
          ))}
        </SvgPart>
      )}
    </SvgStage>
  );
}
