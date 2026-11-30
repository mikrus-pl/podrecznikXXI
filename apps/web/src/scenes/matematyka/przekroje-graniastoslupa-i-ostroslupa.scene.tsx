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
