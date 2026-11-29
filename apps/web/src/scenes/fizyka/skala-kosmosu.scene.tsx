/**
 * Skala Kosmosu – Układ Słoneczny w prawdziwych proporcjach i „odjazd kamery” od Ziemi do sąsiedniej galaktyki
 * (SVG, bez three.js).
 *
 * Widoki (`widok`):
 *   "rozmiary"  – Słońce i osiem planet w JEDNEJ skali rozmiarów (z prawdziwych średnic); odległości nie w skali.
 *   "ziemia"    – odległości w skali: Słońce, Merkury, Wenus, Ziemia, Mars; klamra 1 j.a.
 *   "uklad"     – cały Układ Słoneczny do Neptuna (30 j.a.).
 *   "sasiedzi"  – Słońce i najbliższa gwiazda Proxima Centauri (4,2 r.ś.); Układ Słoneczny to mniej niż kropka.
 *   "galaktyka" – Droga Mleczna (średnica ok. 100 000 r.ś.), Słońce 26 000 r.ś. od środka, w Ramieniu Oriona.
 *   "andromeda" – Droga Mleczna i Galaktyka Andromedy (2,5 mln r.ś.).
 *   Przejście między widokami odległości to płynny „odjazd kamery” (skala zmienia się wykładniczo), a linijka
 *   na dole na bieżąco pokazuje okrągłą długość w j.a. albo r.ś., tę samą długość w km i czas lotu światła.
 * Przełącznik `wspolna` – jedna skala dla wszystkiego:
 *   w widokach odległości kropki ciał dostają prawdziwy rozmiar (Ziemia ma ułamek piksela – zostaje po niej
 *   tylko przerywane kółko „tu jest”), a w widoku rozmiarów scena podaje, jak daleko w tej skali byłyby planety
 *   (w szerokościach rysunku). Bez przełącznika kropki są powiększone – scena podaje, ile razy.
 *
 * Liczby: 1 j.a. = 150 mln km, prędkość światła 300 000 km/s, 1 r.ś. = 9,46 bln km (jak w lekcji). Średnie
 * odległości planet od Słońca (Merkury 0,39 … Neptun 30,1 j.a.) i ich średnice – prawdziwe; Słońce 1 392 700 km.
 * Umowne: wszystkie planety stoją na jednej linii (naprawdę krążą po swoich orbitach w różnych miejscach),
 * Droga Mleczna narysowana „z góry” (nikt jej tak nie sfotografował – to model), Andromeda ok. 1,4 razy większa.
 *
 * Elementy (id → YAML `parts`): "slonce", "planety-skaliste", "olbrzymy", "odleglosc", "linijka", "proxima",
 *   "galaktyka", "tu-jestesmy", "andromeda".
 * Klucze stanu (`controls` / `state` / `params`):
 *   widok ("rozmiary" | "ziemia" | "uklad" | "sasiedzi" | "galaktyka" | "andromeda"), domyślnie "ziemia"
 *   wspolna (bool, domyślnie false) – jedna skala dla rozmiarów i odległości
 * W trybie „Odkrywaj” kliknięcie elementu, którego nie ma w bieżącym widoku, przełącza widok.
 */
import { useEffect, useRef, type ReactNode } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { F, FONT, sup, useElementSize, viewWidth } from "./svg-wspolne";
import { useRun } from "./rozpad-jadra-wspolne";

const H = 400;
const AU = 150e6; // km
const LY = 9.46e12; // km
const C_KMS = 300_000; // km/s
const SUN_D = 1_392_700; // km
const ROK_S = 365.25 * 86400;

type Widok = "rozmiary" | "ziemia" | "uklad" | "sasiedzi" | "galaktyka" | "andromeda";
type WidokOdl = Exclude<Widok, "rozmiary">;
const WIDOKI: Widok[] = ["rozmiary", "ziemia", "uklad", "sasiedzi", "galaktyka", "andromeda"];

/* ───────────────────────── dane ───────────────────────── */

const C_SKALA = F.copper;
const C_ZIEMIA = F.minus;
const C_GAZ = "#d9b98c";
const C_LOD = F.cold;
const C_SLONCE = F.light;
const C_GWIAZDY = F.metal;

interface Planeta {
  nazwa: string;
  /** średnia odległość od Słońca [j.a.] */
  a: number;
  /** średnica [km] */
  d: number;
  kolor: string;
  skalista: boolean;
}

const PLANETY: Planeta[] = [
  { nazwa: "Merkury", a: 0.39, d: 4879, kolor: C_SKALA, skalista: true },
  { nazwa: "Wenus", a: 0.72, d: 12104, kolor: C_SKALA, skalista: true },
  { nazwa: "Ziemia", a: 1, d: 12742, kolor: C_ZIEMIA, skalista: true },
  { nazwa: "Mars", a: 1.52, d: 6779, kolor: C_SKALA, skalista: true },
  { nazwa: "Jowisz", a: 5.2, d: 139820, kolor: C_GAZ, skalista: false },
  { nazwa: "Saturn", a: 9.58, d: 116460, kolor: C_GAZ, skalista: false },
  { nazwa: "Uran", a: 19.2, d: 50724, kolor: C_LOD, skalista: false },
  { nazwa: "Neptun", a: 30.1, d: 49244, kolor: C_LOD, skalista: false },
];
const SKALISTE = PLANETY.filter((p) => p.skalista);
const OLBRZYMY = PLANETY.filter((p) => !p.skalista);
const ZIEMIA = PLANETY[2]!;
const JOWISZ = PLANETY[4]!;
const NEPTUN = PLANETY[7]!;

// Słońce w (0, 0); oś x w prawo, oś y w dół (jak w SVG). Wszystko w kilometrach.
const PROXIMA_X = 4.24 * LY;
const PROXIMA_D = 0.154 * SUN_D;
const R_GAL = 50_000 * LY; // promień dysku Drogi Mlecznej (średnica ok. 100 000 r.ś.)
const D_GC = 26_000 * LY; // Słońce – środek Galaktyki
const GAL = { x: D_GC, y: 0 }; // środek Galaktyki
const D_AND = 2.5e6 * LY;
const KAT_AND = -0.2;
const AND = { x: GAL.x + D_AND * Math.cos(KAT_AND), y: GAL.y + D_AND * Math.sin(KAT_AND) };
const R_AND = 70_000 * LY;

/** Kadry widoków odległości: środek i wymiary prostokąta, który ma się zmieścić [km]. */
interface Rama {
  cx: number;
  cy: number;
  w: number;
  h: number;
}
const RAMY: Record<WidokOdl, Rama> = {
  ziemia: { cx: 0.8 * AU, cy: 0, w: 1.86 * AU, h: 0.7 * AU },
  uklad: { cx: 15.1 * AU, cy: 0, w: 33.2 * AU, h: 8 * AU },
  sasiedzi: { cx: 2.17 * LY, cy: 0, w: 5.15 * LY, h: 1.4 * LY },
  galaktyka: { cx: GAL.x, cy: 0, w: 2.24 * R_GAL, h: 2.24 * R_GAL },
  andromeda: { cx: (GAL.x + AND.x) / 2, cy: AND.y / 2, w: AND.x - GAL.x + 2.9 * R_AND, h: Math.abs(AND.y) + 3.4 * R_AND },
};

/* ───────────────────────── liczby po polsku ───────────────────────── */

const tw = (s: string, fs: number) => s.length * fs * 0.56;

/** Dwie cyfry znaczące, po polsku (spacja tysięcy, przecinek dziesiętny). */
function sig2(v: number): string {
  if (!Number.isFinite(v) || v === 0) return "0";
  const e = Math.floor(Math.log10(Math.abs(v)));
  const f = 10 ** (e - 1);
  const r = Math.round(v / f) * f;
  return r.toLocaleString("pl-PL", { maximumFractionDigits: Math.max(0, 1 - e) });
}

function fmtKm(km: number): string {
  if (km < 1e6) return `${sig2(km)} km`;
  if (km < 1e9) return `${sig2(km / 1e6)} mln km`;
  if (km < 1e12) return `${sig2(km / 1e9)} mld km`;
  if (km < 1e15) return `${sig2(km / 1e12)} bln km`;
  const e = Math.floor(Math.log10(km));
  return `${sig2(km / 10 ** e)}·10${sup(e)} km`;
}

function lat(n: number): string {
  const n10 = n % 10;
  const n100 = n % 100;
  if (n === 1) return "rok";
  if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return "lata";
  return "lat";
}

/** Czas lotu światła po polsku. */
function fmtCzas(s: number): string {
  if (s < 10) return `${s.toLocaleString("pl-PL", { maximumFractionDigits: 1 })} s`;
  if (s < 60) return `${Math.round(s)} s`;
  if (s < 3600) {
    let m = Math.floor(s / 60);
    let r = Math.round(s - 60 * m);
    if (r === 60) {
      m += 1;
      r = 0;
    }
    return r ? `${m} min ${r} s` : `${m} min`;
  }
  if (s < 2 * 86400) {
    let h = Math.floor(s / 3600);
    let m = Math.round((s - 3600 * h) / 60);
    if (m === 60) {
      h += 1;
      m = 0;
    }
    return m ? `${h} h ${m} min` : `${h} h`;
  }
  if (s < ROK_S * 0.995) return `${Math.round(s / 86400)} dni`;
  // lata zaokrąglone do dwóch cyfr znaczących (1 r.ś. / 300 000 km/s = 0,9992 roku → „1 rok”)
  const y = Number((s / ROK_S).toPrecision(2));
  if (y >= 1e6) return `${fmtN(y / 1e6)} mln lat`;
  if (y >= 1e4) return `${fmtN(y / 1e3)} tys. lat`;
  if (Number.isInteger(y)) return `${y.toLocaleString("pl-PL")} ${lat(y)}`;
  return `${y.toLocaleString("pl-PL")} roku`;
}

/** Długość linijki: największa „okrągła” liczba (1, 2, 5 × 10ⁿ) nie większa niż x. */
function okragla(x: number): number {
  const e = Math.floor(Math.log10(x));
  const f = x / 10 ** e;
  return (f >= 5 ? 5 : f >= 2 ? 2 : 1) * 10 ** e;
}

function fmtN(n: number): string {
  return n.toLocaleString("pl-PL", { maximumFractionDigits: 3 });
}

/** Ułamek piksela po polsku (rozmiar „w prawdziwej skali”). */
function fmtPx(px: number): string {
  if (px >= 10) return `${Math.round(px)} pikseli`;
  if (px >= 1) return `${px.toLocaleString("pl-PL", { maximumFractionDigits: 1 })} piksela`;
  if (px < 1e-4) return "mniej niż 0,0001 piksela";
  return `${px.toLocaleString("pl-PL", { maximumSignificantDigits: 1 })} piksela`;
}

/* ───────────────────────── kamera ───────────────────────── */

interface Cam {
  x: number;
  y: number;
  /** km na jednostkę rysunku */
  s: number;
}

interface Obszar {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  cx: number;
  cy: number;
}

function obszar(W: number): Obszar {
  const x0 = 18;
  const x1 = W - 18;
  const y0 = 88;
  const y1 = H - 86;
  return { x0, x1, y0, y1, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
}

function kamera(w: WidokOdl, A: Obszar): Cam {
  const r = RAMY[w];
  return { x: r.cx, y: r.cy, s: Math.max(r.w / (A.x1 - A.x0), r.h / (A.y1 - A.y0)) };
}

/** Przejazd kamery: skala zmienia się wykładniczo, a środek tak, żeby jeden punkt stał w miejscu (zoom wokół punktu). */
function posrednia(a: Cam, b: Cam, e: number): Cam {
  if (e <= 0) return a;
  if (e >= 1) return b;
  const s = Math.exp(Math.log(a.s) + (Math.log(b.s) - Math.log(a.s)) * e);
  const k = Math.abs(b.s - a.s) < 1e-9 * a.s ? e : (s - a.s) / (b.s - a.s);
  return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, s };
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const smooth = (x: number) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
};

/* ───────────────────────── drobne elementy rysunku ───────────────────────── */

function Napis({ x, y, children, fs = 15, kolor = F.text, waga = 500, anchor = "start" }: { x: number; y: number; children: ReactNode; fs?: number; kolor?: string; waga?: number; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} fontSize={fs} fontWeight={waga} fill={kolor} fontFamily={FONT} textAnchor={anchor} style={{ fontVariantNumeric: "tabular-nums" }}>
      {children}
    </text>
  );
}

/** Napis wyśrodkowany nad punktem, ale nigdy poza rysunkiem. */
function NapisPrzy({ x, y, s, W, fs = 15, kolor = F.text, waga = 500 }: { x: number; y: number; s: string; W: number; fs?: number; kolor?: string; waga?: number }) {
  const w = tw(s, fs);
  const cx = Math.min(W - 8 - w / 2, Math.max(8 + w / 2, x));
  return (
    <Napis x={cx} y={y} fs={fs} kolor={kolor} waga={waga} anchor="middle">
      {s}
    </Napis>
  );
}

/** Klamra wymiarowa z napisem pod spodem. */
function Klamra({ x1, x2, y, s, W, kolor = F.accent, nad = false }: { x1: number; x2: number; y: number; s: string; W: number; kolor?: string; nad?: boolean }) {
  return (
    <g>
      <line x1={x1} y1={y} x2={x2} y2={y} stroke={kolor} strokeWidth={1.8} />
      <line x1={x1} y1={y - 6} x2={x1} y2={y + 6} stroke={kolor} strokeWidth={1.8} />
      <line x1={x2} y1={y - 6} x2={x2} y2={y + 6} stroke={kolor} strokeWidth={1.8} />
      <NapisPrzy x={(x1 + x2) / 2} y={nad ? y - 10 : y + 21} s={s} W={W} kolor={kolor} waga={700} />
    </g>
  );
}

/** Przerywane kółko: „tu jest – ale w tej skali za małe, żeby je zobaczyć”. */
const TuJest = ({ x, y, kolor }: { x: number; y: number; kolor: string }) => (
  <circle cx={x} cy={y} r={7} fill="none" stroke={kolor} strokeOpacity={0.8} strokeWidth={1.4} strokeDasharray="3 3" />
);

/* ───────────────────────── Droga Mleczna (model) ───────────────────────── */

const PITCH = Math.tan((12 * Math.PI) / 180); // nachylenie ramion spiralnych ok. 12°
const R0_RAMION = 12_000 * LY;
const OBROT_RAMION = 0.4; // tak, żeby Słońce (26 000 r.ś.) leżało między dwoma ramionami
/** Ramiona: kąt startu (rad) i grubość [r.ś.] – dwa główne, dwa słabsze. */
const RAMIONA = [
  { k0: 0, gr: 3000, jasne: true },
  { k0: Math.PI / 2, gr: 2200, jasne: false },
  { k0: Math.PI, gr: 3000, jasne: true },
  { k0: (3 * Math.PI) / 2, gr: 2200, jasne: false },
];

function punktRamienia(k0: number, th: number) {
  const r = R0_RAMION * Math.exp(PITCH * th);
  const psi = th + k0 + OBROT_RAMION;
  return { x: GAL.x + r * Math.cos(psi), y: GAL.y + r * Math.sin(psi) };
}

/** Gwiazdy rozsiane wzdłuż ramion (powtarzalnie). */
const GWIAZDY_GAL = (() => {
  const rnd = seeded(20261129);
  const out: { x: number; y: number }[] = [];
  for (let i = 0; i < 520; i++) {
    const arm = RAMIONA[i % 4]!;
    const th = rnd() * 2 * Math.PI;
    const p = punktRamienia(arm.k0, th);
    const spread = (arm.gr * 1.6 + 600 * th) * LY;
    const a = rnd() * 2 * Math.PI;
    const d = (rnd() + rnd() - 1) * spread;
    out.push({ x: p.x + d * Math.cos(a), y: p.y + d * Math.sin(a) });
  }
  return out;
})();

/* ───────────────────────── widoki odległości ───────────────────────── */

interface WarstwaProps {
  cam: Cam;
  W: number;
  A: Obszar;
  widok: WidokOdl;
  wspolna: boolean;
  /** pikseli ekranu na jednostkę rysunku */
  px: number;
  /** czy to warstwa docelowa (ma znaczniki i opisy) */
  glowna: boolean;
  /** 0…1 – jak bardzo pokazać opisy docelowego widoku */
  opisy: number;
}

function Odleglosci({ cam, W, A, widok, wspolna, glowna, opisy }: WarstwaProps) {
  const X = (x: number) => A.cx + (x - cam.x) / cam.s;
  const Y = (y: number) => A.cy + (y - cam.y) / cam.s;
  const widac = (x: number, y: number, m = 30) => x > -m && x < W + m && y > -m && y < H + m;
  const sx = X(0);
  const sy = Y(0);
  const au = AU / cam.s; // j.a. w jednostkach rysunku
  const rGal = R_GAL / cam.s;
  const lp = (a: [number, number]) => (glowna ? a : undefined);

  // ── Galaktyka ──
  const galaktyka: ReactNode[] = [];
  if (rGal > 2 && rGal < 3e4) {
    const gx = X(GAL.x);
    const gy = Y(GAL.y);
    const ramiona = rGal > 24;
    galaktyka.push(<circle key="dysk" cx={gx} cy={gy} r={rGal} fill={C_GWIAZDY} fillOpacity={ramiona ? 0.045 : 0.16} />);
    if (ramiona) {
      RAMIONA.forEach((arm, i) => {
        let d = "";
        for (let j = 0; j <= 80; j++) {
          const p = punktRamienia(arm.k0, (j / 80) * 2 * Math.PI);
          d += `${j ? "L" : "M"}${X(p.x).toFixed(1)},${Y(p.y).toFixed(1)}`;
        }
        galaktyka.push(
          <path key={`r${i}`} d={d} fill="none" stroke={C_GWIAZDY} strokeOpacity={arm.jasne ? 0.26 : 0.16} strokeWidth={Math.max(1.2, (arm.gr * LY) / cam.s)} strokeLinecap="round" />,
        );
      });
      // Ramię Oriona – krótka odnoga, w której leży Słońce
      let spur = "";
      for (let j = 0; j <= 20; j++) {
        const psi = Math.PI - 0.42 + (j / 20) * 0.72;
        const r = D_GC * Math.exp(PITCH * (psi - Math.PI));
        spur += `${j ? "L" : "M"}${X(GAL.x + r * Math.cos(psi)).toFixed(1)},${Y(GAL.y + r * Math.sin(psi)).toFixed(1)}`;
      }
      galaktyka.push(<path key="orion" d={spur} fill="none" stroke={C_GWIAZDY} strokeOpacity={0.16} strokeWidth={Math.max(1, (1500 * LY) / cam.s)} strokeLinecap="round" />);
      if (rGal > 40) {
        let d = "";
        const rr = rGal > 200 ? 1.1 : 0.8;
        for (const g of GWIAZDY_GAL) {
          const x = X(g.x);
          const y = Y(g.y);
          if (!widac(x, y, 2)) continue;
          d += `M${(x - rr).toFixed(1)},${y.toFixed(1)}a${rr},${rr} 0 1,0 ${2 * rr},0a${rr},${rr} 0 1,0 ${-2 * rr},0`;
        }
        galaktyka.push(<path key="gw" d={d} fill={C_GWIAZDY} fillOpacity={0.55} />);
      }
    }
    // zgrubienie centralne z poprzeczką
    const bx = Math.max(1.6, (9000 * LY) / cam.s);
    const by = Math.max(1.2, (3800 * LY) / cam.s);
    galaktyka.push(<ellipse key="bar" cx={gx} cy={gy} rx={bx} ry={by} transform={`rotate(28 ${gx} ${gy})`} fill="#e9dcc0" fillOpacity={0.38} />);
  }

  // ── Andromeda ──
  let andromeda: ReactNode = null;
  {
    const ax = X(AND.x);
    const ay = Y(AND.y);
    const ra = R_AND / cam.s;
    if (ra > 0.6 && ra < 3e4 && widac(ax, ay, ra + 10)) {
      andromeda = (
        <SvgPart id="andromeda" anchor={lp([ax, ay + 34])}>
          <g transform={`rotate(-36 ${ax} ${ay})`}>
            <ellipse cx={ax} cy={ay} rx={ra} ry={ra * 0.3} fill={C_GWIAZDY} fillOpacity={0.2} />
            <ellipse cx={ax} cy={ay} rx={ra * 0.62} ry={ra * 0.17} fill="none" stroke={C_GWIAZDY} strokeOpacity={0.3} strokeWidth={Math.max(0.8, ra * 0.04)} />
            <ellipse cx={ax} cy={ay} rx={Math.max(1.2, ra * 0.16)} ry={Math.max(0.8, ra * 0.07)} fill="#e9dcc0" fillOpacity={0.5} />
          </g>
          {widok === "andromeda" && <NapisPrzy x={ax} y={ay - Math.max(16, ra * 0.5)} s="Galaktyka Andromedy" W={W} kolor={F.text} waga={600} />}
        </SvgPart>
      );
    }
  }

  // ── orbity i planety ──
  const orbity: ReactNode[] = [];
  const kropki: { p: Planeta; x: number; r: number; prawda: number }[] = [];
  for (const p of PLANETY) {
    const ro = p.a * au;
    if (ro > 2 && ro < 8000) orbity.push(<circle key={p.nazwa} cx={sx} cy={sy} r={ro} fill="none" stroke={F.line} strokeWidth={1} />);
    if (ro >= 3) {
      const prawda = p.d / 2 / cam.s;
      const r = wspolna ? prawda : p.skalista ? (p === ZIEMIA ? 3.8 : 3.2) : p === JOWISZ ? 5.6 : 4.8;
      kropki.push({ p, x: sx + ro, r, prawda });
    }
  }
  // podpisy planet: dwa piętra, a gdy i tam brak miejsca – bez podpisu
  const pietra = [-15, -36];
  const ostatni = [-1e9, -1e9];
  const podpisy: { p: Planeta; x: number; y: number }[] = [];
  for (const k of kropki) {
    if (!widac(k.x, sy, 0)) continue;
    const w = tw(k.p.nazwa, 15);
    for (let l = 0; l < 2; l++) {
      if (k.x - w / 2 > ostatni[l]! + 6 && k.x - w / 2 > sx + 14) {
        podpisy.push({ p: k.p, x: k.x, y: sy + pietra[l]! });
        ostatni[l] = k.x + w / 2;
        break;
      }
    }
  }
  const tlok = SKALISTE[3]!.a * au; // gdzie kończą się planety skaliste
  const grupaSkalistych = tlok > 4 && tlok < 40;

  const planety = (lista: Planeta[]) =>
    kropki
      .filter((k) => lista.includes(k.p) && widac(k.x, sy))
      .map((k) =>
        k.prawda * 2 < 0.5 && wspolna ? (
          <TuJest key={k.p.nazwa} x={k.x} y={sy} kolor={k.p.kolor} />
        ) : (
          <circle key={k.p.nazwa} cx={k.x} cy={sy} r={Math.max(k.r, 0.25)} fill={k.p.kolor} />
        ),
      );

  // ── Słońce ──
  const rSlonca = wspolna ? SUN_D / 2 / cam.s : widok === "galaktyka" || widok === "andromeda" ? 3 : widok === "sasiedzi" ? 6 : 8;
  const slonceWidac = widac(sx, sy) && D_GC / cam.s > 12;

  // ── Proxima ──
  const px = X(PROXIMA_X);
  const proximaWidac = widac(px, sy) && PROXIMA_X / cam.s > 16;
  const rProx = wspolna ? PROXIMA_D / 2 / cam.s : 4.5;

  // ── klamra „odległość” w docelowym widoku ──
  let klamra: ReactNode = null;
  let kotwicaKlamry: [number, number] = [0, 0];
  if (glowna && opisy > 0.01) {
    const yk = sy + 46;
    if (widok === "ziemia" || widok === "uklad" || widok === "sasiedzi") {
      const x2 = widok === "ziemia" ? sx + au : widok === "uklad" ? sx + NEPTUN.a * au : px;
      klamra = <Klamra x1={sx} x2={x2} y={yk} s={widok === "ziemia" ? "1 j.a." : widok === "uklad" ? "30 j.a." : "4,2 r.ś."} W={W} />;
      kotwicaKlamry = [Math.min(W - 30, (sx + x2) / 2 + 60), yk];
    } else if (widok === "galaktyka") {
      const gx = X(GAL.x);
      const gy = Y(GAL.y);
      klamra = <Klamra x1={gx - rGal} x2={gx + rGal} y={gy + rGal + 8} s="ok. 100 000 r.ś." W={W} nad />;
      kotwicaKlamry = [gx + rGal * 0.62, gy + rGal - 12];
    } else if (widok === "andromeda") {
      const gx = X(GAL.x);
      const gy = Y(GAL.y);
      const ax = X(AND.x);
      const ay = Y(AND.y);
      klamra = (
        <g>
          <line x1={gx} y1={gy} x2={ax} y2={ay} stroke={F.accent} strokeWidth={1.6} strokeDasharray="6 5" />
          <NapisPrzy x={(gx + ax) / 2 + 10} y={(gy + ay) / 2 + 26} s="2,5 mln r.ś." W={W} kolor={F.accent} waga={700} />
        </g>
      );
      kotwicaKlamry = [(gx + ax) / 2 - 40, (gy + ay) / 2 - 24];
    }
  }

  return (
    <g>
      {galaktyka.length > 0 && (
        <SvgPart id="galaktyka" anchor={lp(widok === "andromeda" ? [X(GAL.x), Y(GAL.y) - 34] : [X(GAL.x) + rGal * 0.55, Y(GAL.y) - rGal * 0.7])}>
          {galaktyka}
          {glowna && (widok === "galaktyka" || widok === "andromeda") && (
            <NapisPrzy
              x={widok === "andromeda" ? X(GAL.x) : X(GAL.x) + rGal * 0.35}
              y={widok === "andromeda" ? Y(GAL.y) + Math.max(26, rGal + 20) : Y(GAL.y) - rGal * 0.82}
              s="Droga Mleczna"
              W={W}
              waga={600}
            />
          )}
        </SvgPart>
      )}
      {andromeda}
      {klamra && (
        <g opacity={opisy}>
          <SvgPart id="odleglosc" anchor={lp(kotwicaKlamry)}>
            {klamra}
          </SvgPart>
        </g>
      )}
      {orbity}
      {kropki.length > 0 && (
        <SvgPart id="planety-skaliste" anchor={lp([sx + SKALISTE[2]!.a * au, sy + 64])}>
          {planety(SKALISTE)}
          {podpisy
            .filter((q) => q.p.skalista)
            .map((q) => (
              <NapisPrzy key={q.p.nazwa} x={q.x} y={q.y} s={q.p.nazwa} W={W} kolor={q.p === ZIEMIA ? C_ZIEMIA : F.text} />
            ))}
          {grupaSkalistych && slonceWidac && glowna && (
            <Napis x={sx + 46} y={sy + 24} kolor={C_SKALA}>
              planety skaliste
            </Napis>
          )}
        </SvgPart>
      )}
      {kropki.some((k) => !k.p.skalista) && (
        <SvgPart id="olbrzymy" anchor={lp([sx + 9.58 * au, sy + 64])}>
          {planety(OLBRZYMY)}
          {podpisy
            .filter((q) => !q.p.skalista)
            .map((q) => (
              <NapisPrzy key={q.p.nazwa} x={q.x} y={q.y} s={q.p.nazwa} W={W} />
            ))}
        </SvgPart>
      )}
      {slonceWidac && (
        <SvgPart id="slonce" anchor={lp([sx, sy - 34])}>
          {wspolna && rSlonca * 2 < 0.5 ? <TuJest x={sx} y={sy} kolor={C_SLONCE} /> : <circle cx={sx} cy={sy} r={Math.max(rSlonca, 0.3)} fill={C_SLONCE} />}
          {(widok === "ziemia" || widok === "uklad") && glowna && <NapisPrzy x={sx} y={sy + 24} s="Słońce" W={W} kolor={C_SLONCE} />}
          {widok === "sasiedzi" && glowna && (
            <g opacity={opisy}>
              <Napis x={Math.max(10, sx - 12)} y={sy + 24} kolor={C_SLONCE}>
                Słońce
              </Napis>
              <Napis x={Math.max(10, sx - 12)} y={sy - 18} kolor={F.muted} fs={14}>
                z całym Układem Słonecznym
              </Napis>
            </g>
          )}
        </SvgPart>
      )}
      {slonceWidac && widok === "galaktyka" && glowna && (
        <g opacity={opisy}>
          <SvgPart id="tu-jestesmy" anchor={lp([sx - 2, sy + 40])}>
            <line x1={sx} y1={sy} x2={X(GAL.x)} y2={Y(GAL.y)} stroke={F.accent} strokeWidth={1.4} strokeDasharray="4 4" />
            <circle cx={sx} cy={sy} r={8} fill="none" stroke={F.accent} strokeWidth={2} />
            <Napis x={Math.max(8, sx - 30)} y={sy - 16} kolor={F.accent} waga={700}>
              tu jesteśmy
            </Napis>
            <NapisPrzy x={(sx + X(GAL.x)) / 2} y={sy + 20} s="26 000 r.ś." W={W} kolor={F.accent} fs={14} />
          </SvgPart>
        </g>
      )}
      {proximaWidac && (
        <SvgPart id="proxima" anchor={lp([px, sy + 64])}>
          {wspolna && rProx * 2 < 0.5 ? <TuJest x={px} y={sy} kolor={F.hot} /> : <circle cx={px} cy={sy} r={Math.max(rProx, 0.3)} fill={F.hot} />}
          {widok === "sasiedzi" && <NapisPrzy x={px} y={sy - 16} s="Proxima Centauri" W={W} kolor={F.hot} />}
        </SvgPart>
      )}
    </g>
  );
}

/* ───────────────────────── widok rozmiarów ───────────────────────── */

const FS_R = 15;

function ukladRozmiarow(W: number) {
  const sunVis = 56;
  const x0 = sunVis + 24;
  const avail = W - x0 - 14;
  const gap = 14;
  const slot = (p: Planeta, k: number) => Math.max(p.d * k, tw(p.nazwa, FS_R));
  const rzad = (lista: Planeta[], k: number) => lista.reduce((s, p) => s + slot(p, k), 0) + gap * (lista.length - 1);
  let Rs = 600;
  for (; Rs > 160; Rs -= 4) {
    const k = (2 * Rs) / SUN_D;
    if (rzad(OLBRZYMY, k) <= avail && rzad(SKALISTE, k) <= avail) break;
  }
  const k = (2 * Rs) / SUN_D; // jednostek rysunku na km
  const pozycje = (lista: Planeta[]) => {
    let x = x0;
    return lista.map((p) => {
      const w = slot(p, k);
      const c = x + w / 2;
      x += w + gap;
      return { p, x: c, r: (p.d / 2) * k };
    });
  };
  return { sunVis, x0, Rs, k, skaliste: pozycje(SKALISTE), olbrzymy: pozycje(OLBRZYMY) };
}

function Rozmiary({ W, wspolna, glowna }: { W: number; wspolna: boolean; glowna: boolean }) {
  const L = ukladRozmiarow(W);
  const lp = (a: [number, number]) => (glowna ? a : undefined);
  const yS = 124;
  const rJ = L.olbrzymy[0]!.r;
  const yO = 190 + rJ;
  const widzialne = wspolna ? 0.22 : 1;
  // w tej samej skali odległości: ile szerokości rysunku dalej leżałyby planety
  const szer = (p: Planeta) => (p.a * AU * L.k) / W;
  return (
    <g>
      <SvgPart id="slonce" anchor={lp([L.sunVis / 2, H / 2 + 40])}>
        <circle cx={L.sunVis - L.Rs} cy={H / 2} r={L.Rs} fill={C_SLONCE} fillOpacity={0.2} stroke={C_SLONCE} strokeWidth={2} />
        <Napis x={8} y={H / 2 + 6} kolor={C_SLONCE} waga={700}>
          Słońce
        </Napis>
      </SvgPart>
      <g opacity={widzialne}>
        <SvgPart id="planety-skaliste" anchor={lp([L.skaliste[3]!.x + 30, yS - 34])}>
          <Napis x={L.x0} y={yS - 22} kolor={C_SKALA} fs={14}>
            planety skaliste
          </Napis>
          {L.skaliste.map((q) => (
            <g key={q.p.nazwa}>
              <circle cx={q.x} cy={yS} r={q.r} fill={q.p.kolor} />
              <NapisPrzy x={q.x} y={yS + 26} s={q.p.nazwa} W={W} kolor={q.p === ZIEMIA ? C_ZIEMIA : F.text} />
            </g>
          ))}
        </SvgPart>
        <SvgPart id="olbrzymy" anchor={lp([L.olbrzymy[1]!.x, yO - rJ - 30])}>
          <Napis x={L.x0} y={yO - rJ - 12} kolor={C_GAZ} fs={14}>
            olbrzymy gazowe i lodowe
          </Napis>
          {L.olbrzymy.map((q) => (
            <g key={q.p.nazwa}>
              <circle cx={q.x} cy={yO} r={q.r} fill={q.p.kolor} fillOpacity={0.9} />
              <NapisPrzy x={q.x} y={yO + rJ + 22} s={q.p.nazwa} W={W} />
            </g>
          ))}
        </SvgPart>
      </g>
      {wspolna && glowna && (
        <g>
          <rect x={L.x0 - 10} y={150} width={W - L.x0 - 4} height={104} rx={12} fill={F.ink} fillOpacity={0.88} stroke={F.line} />
          <Napis x={L.x0} y={176} kolor={F.muted}>
            Gdyby odległości były w tej skali:
          </Napis>
          <Napis x={L.x0} y={202}>
            {`Ziemia – ok. ${sig2(szer(ZIEMIA))} szerokości`}
          </Napis>
          <Napis x={L.x0} y={224}>
            {`Neptun – ok. ${sig2(szer(NEPTUN))} szerokości`}
          </Napis>
          <Napis x={L.x0} y={246} kolor={F.muted} fs={14}>
            tego rysunku w prawo od Słońca
          </Napis>
        </g>
      )}
    </g>
  );
}

/* ───────────────────────── opisy i linijka ───────────────────────── */

const TYTUL: Record<Widok, string> = {
  rozmiary: "Rozmiary w jednej skali",
  ziemia: "Słońce i Ziemia",
  uklad: "Cały Układ Słoneczny",
  sasiedzi: "Najbliższa gwiazda",
  galaktyka: "Nasza Galaktyka",
  andromeda: "Sąsiednia galaktyka",
};

function opisWidoku(widok: Widok, wspolna: boolean, cam: Cam | null, px: number): { t: string; c?: string }[] {
  const s = cam?.s ?? 1;
  const razy = (r: number, d: number) => `ok. ${sig2(r / (d / 2 / s))} razy`;
  const wSkali = (d: number) => fmtPx((d / s) * px);
  switch (widok) {
    case "rozmiary":
      return [
        { t: `Słońce = ${Math.round(SUN_D / ZIEMIA.d)} Ziem, Jowisz = ${Math.round(JOWISZ.d / ZIEMIA.d)} Ziem` },
        wspolna ? { t: "odległości też w tej skali – patrz niżej", c: F.accent } : { t: "odległości – nie w skali", c: F.muted },
      ];
    case "ziemia":
      return [
        { t: "Ziemia – Słońce: 1 j.a. ≈ 150 mln km" },
        wspolna ? { t: `w tej skali Ziemia: ${wSkali(ZIEMIA.d)}`, c: F.accent } : { t: `kropki powiększone (Ziemia ${razy(3.8, ZIEMIA.d)})`, c: F.muted },
      ];
    case "uklad":
      return [
        { t: "Mars 1,5 · Jowisz 5,2 · Neptun 30 j.a." },
        wspolna ? { t: `w tej skali Jowisz: ${wSkali(JOWISZ.d)}`, c: F.accent } : { t: `kropki powiększone (Jowisz ${razy(5.6, JOWISZ.d)})`, c: F.muted },
      ];
    case "sasiedzi":
      return [
        { t: "Proxima Centauri: 4,2 r.ś. ≈ 40 bln km" },
        wspolna ? { t: "w tej skali Słońca nie widać wcale", c: F.accent } : { t: "kropki powiększone miliony razy", c: F.muted },
      ];
    case "galaktyka":
      return [{ t: "średnica ok. 100 000 r.ś." }, { t: "Słońce: 26 000 r.ś. od środka", c: F.muted }];
    case "andromeda":
      return [{ t: "Andromeda: ok. 2,5 mln r.ś. od nas" }, { t: "widzimy ją sprzed 2,5 mln lat", c: F.muted }];
  }
}

function Linijka({ W, kmNaJedn, glowna }: { W: number; kmNaJedn: number; glowna: boolean }) {
  const cel = (W - 36) * 0.58;
  const km = cel * kmNaJedn;
  let n: number;
  let jedn: string;
  let kmJedn: number;
  if (km < 0.02 * AU) {
    n = okragla(km);
    jedn = "km";
    kmJedn = 1;
  } else if (km < 0.05 * LY) {
    n = okragla(km / AU);
    jedn = "j.a.";
    kmJedn = AU;
  } else {
    n = okragla(km / LY);
    jedn = "r.ś.";
    kmJedn = LY;
  }
  const dl = (n * kmJedn) / kmNaJedn;
  const x0 = 18;
  const y = H - 60;
  const nazwa = jedn === "km" ? fmtKm(n) : n >= 1e6 ? `${fmtN(n / 1e6)} mln ${jedn}` : `${fmtN(n)} ${jedn}`;
  const druga = jedn === "km" ? "" : ` ≈ ${fmtKm(n * kmJedn)}`;
  return (
    <SvgPart id="linijka" anchor={glowna ? [x0 + dl + 28, y] : undefined}>
      <line x1={x0} y1={y} x2={x0 + dl} y2={y} stroke={F.accent} strokeWidth={3} strokeLinecap="round" />
      <line x1={x0} y1={y - 7} x2={x0} y2={y + 7} stroke={F.accent} strokeWidth={2} />
      <line x1={x0 + dl} y1={y - 7} x2={x0 + dl} y2={y + 7} stroke={F.accent} strokeWidth={2} />
      <text x={x0} y={y + 25} fontSize={15} fontFamily={FONT} fill={F.muted} style={{ fontVariantNumeric: "tabular-nums" }}>
        <tspan fill={F.accent} fontWeight={700}>
          {nazwa}
        </tspan>
        {druga}
      </text>
      <Napis x={x0} y={y + 46} kolor={F.muted}>
        {`światło przebiega to w ${fmtCzas((n * kmJedn) / C_KMS)}`}
      </Napis>
    </SvgPart>
  );
}

/* ───────────────────────── scena ───────────────────────── */

const GDZIE_WIDAC: Record<string, Widok[]> = {
  slonce: ["rozmiary", "ziemia", "uklad", "sasiedzi", "galaktyka"],
  "planety-skaliste": ["rozmiary", "ziemia", "uklad"],
  olbrzymy: ["rozmiary", "uklad"],
  odleglosc: ["ziemia", "uklad", "sasiedzi", "galaktyka", "andromeda"],
  proxima: ["sasiedzi"],
  galaktyka: ["galaktyka", "andromeda"],
  "tu-jestesmy": ["galaktyka"],
  andromeda: ["andromeda"],
};

const CZAS_PRZEJAZDU = 1.8;

export default function SkalaKosmosu() {
  const scene = useScene();
  const surowy = String(useSceneValue("widok", "ziemia"));
  const widok: Widok = (WIDOKI as string[]).includes(surowy) ? (surowy as Widok) : "ziemia";
  const wspolna = !!useSceneValue("wspolna", false);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 960, 440);
  const px = size.w > 0 ? size.w / W : 1;
  const A = obszar(W);

  // przejazd: skąd i dokąd (zapamiętane między renderami)
  const tr = useRef<{ z: Widok; do: Widok }>({ z: widok, do: widok });
  if (tr.current.do !== widok) tr.current = { z: tr.current.do, do: widok };
  const t = useRun(widok, CZAS_PRZEJAZDU, scene.motion > 0);
  const e = ease(Math.min(1, t / CZAS_PRZEJAZDU));
  const z = tr.current.z;
  const oba = z !== widok && e < 1;

  // „Odkrywaj”: kliknięty element spoza bieżącego widoku przełącza widok
  const widokRef = useRef(widok);
  widokRef.current = widok;
  useEffect(() => {
    const a = scene.active;
    if (!a) return;
    const gdzie = GDZIE_WIDAC[a];
    if (!gdzie || gdzie.includes(widokRef.current)) return;
    // najbliższy (w kolejności odjazdu kamery) widok, w którym ten element widać
    const i0 = WIDOKI.indexOf(widokRef.current);
    const cel = [...gdzie].sort((p, q) => Math.abs(WIDOKI.indexOf(p) - i0) - Math.abs(WIDOKI.indexOf(q) - i0))[0];
    if (cel) scene.setValue("widok", cel);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene.active]);

  let warstwy: ReactNode;
  let kmNaJedn: number;
  let camDocel: Cam | null = null;
  const opisy = oba ? smooth((e - 0.55) / 0.45) : 1;
  if (widok !== "rozmiary" && (z === "rozmiary" || !oba)) {
    // wejście z widoku rozmiarów (przenikanie) albo spokojny widok odległości
    camDocel = kamera(widok, A);
    kmNaJedn = camDocel.s;
    warstwy = (
      <>
        {oba && (
          <g opacity={1 - e}>
            <Rozmiary W={W} wspolna={wspolna} glowna={false} />
          </g>
        )}
        <g opacity={oba ? e : 1}>
          <Odleglosci cam={camDocel} W={W} A={A} widok={widok} wspolna={wspolna} px={px} glowna opisy={opisy} />
        </g>
      </>
    );
  } else if (widok === "rozmiary") {
    const L = ukladRozmiarow(W);
    kmNaJedn = 1 / L.k;
    warstwy = (
      <>
        {oba && z !== "rozmiary" && (
          <g opacity={1 - e}>
            <Odleglosci cam={kamera(z, A)} W={W} A={A} widok={z} wspolna={wspolna} px={px} glowna={false} opisy={0} />
          </g>
        )}
        <g opacity={oba ? e : 1}>
          <Rozmiary W={W} wspolna={wspolna} glowna />
        </g>
      </>
    );
  } else {
    // przejazd kamery między dwoma widokami odległości
    const cam = posrednia(kamera(z as WidokOdl, A), kamera(widok, A), e);
    camDocel = cam;
    kmNaJedn = cam.s;
    warstwy = <Odleglosci cam={cam} W={W} A={A} widok={widok} wspolna={wspolna} px={px} glowna opisy={opisy} />;
  }

  const linie = opisWidoku(widok, wspolna, camDocel, px);
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Skala Kosmosu: ${TYTUL[widok]}`}>
      {warstwy}
      <g pointerEvents="none">
        <Napis x={16} y={28} fs={17} waga={700}>
          {TYTUL[widok]}
        </Napis>
        {linie.map((l, i) => (
          <Napis key={i} x={16} y={52 + i * 22} kolor={l.c ?? F.text}>
            {l.t}
          </Napis>
        ))}
      </g>
      <Linijka W={W} kmNaJedn={kmNaJedn} glowna />
    </SvgStage>
  );
}
