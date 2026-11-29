/**
 * Dźwignia i złota zasada mechaniki (SVG, fizyka kl. VIII SP, lekcja t-3-p1-8).
 *
 * Sztywna belka obraca się wokół osi. Działają na nią dwie siły pionowe:
 *   F₁ (żółta) – siła, którą działamy (ciężar lewego odważnika, córka, nacisk ręki, biceps), na ramieniu r₁,
 *   F₂ (fioletowa) – ciężar, który podnosimy albo równoważymy, na ramieniu r₂.
 * Ramię = odległość od osi do punktu przyłożenia siły, mierzona wzdłuż belki. Gdy belka się pochyla, odległości
 * w poziomie (prawdziwe ramiona sił pionowych) skracają się po obu stronach tyle samo razy – warunek równowagi
 * się nie zmienia, więc w scenie i w panelu zostają długości wzdłuż belki.
 * Długość strzałki jest proporcjonalna do wartości siły (skala zależy od trybu).
 *
 * Statyka: F₁·r₁ = F₂·r₂ → równowaga (belka zostaje w położeniu spoczynkowym); inaczej belka obraca się w stronę
 * większego iloczynu aż do oparcia (ziemia, nóżki taczki, ogranicznik). Panel: oba iloczyny z liczbami i werdykt.
 *
 * Podnoszenie (złota zasada mechaniki): przycisk „Podnieś” w scenie (pojawia się tylko w równowadze) powoli obraca
 * belkę z położenia spoczynkowego do końcowego (3,2 s; w trakcie przycisk „pauza”, po pauzie „dalej”). Każdy punkt
 * belki przesuwa się w pionie o s = r · Δ(sin φ), więc s₁ : s₂ = r₁ : r₂. Panel liczy W₁ = F₁·s₁ i W₂ = F₂·s₂ – są równe.
 * Przy ograniczeniu ruchu (`motion = 0`) przycisk od razu pokazuje stan końcowy. W trakcie i po podnoszeniu wymiary
 * ramion chowają się, a widać przerywaną belkę w położeniu startowym i drogi s₁, s₂ (jedna rzecz naraz).
 *
 * Tryby (`tryb`), liczby domyślne z lekcji:
 *   "belka"      – belka laboratoryjna na statywie, odważniki po 1 N, otwory co 10 cm (ramiona w cm), dwustronna;
 *                  domyślnie 3 N na 40 cm i 6 N na 20 cm,
 *   "hustawka"   – huśtawka wagowa (deska 4 m, oś 0,6 m nad ziemią), dwustronna: córka 250 N na 1,8 m,
 *                  tata 750 N na 0,6 m; podnoszenie: tata 18 cm w górę, córka 54 cm w dół (W = 135 J),
 *   "lom"        – łom na podpórce, dwustronna: głaz 500 N na 0,25 m, ręce na 1,25 m → 100 N;
 *                  podnoszenie: głaz 10 cm w górę, ręce 50 cm w dół (W = 50 J),
 *   "taczka"     – jednostronna, oś w osi koła: ładunek 600 N na 0,4 m, ręce ciągną w górę na 1,2 m → 200 N;
 *                  podnoszenie: ładunek 10 cm, rączki 30 cm (W = 60 J),
 *   "przedramie" – jednostronna „na niekorzyść siły”, oś w łokciu (ramiona w cm): biceps na 4 cm, hantel 50 N
 *                  na 32 cm → 400 N; podnoszenie: przyczep mięśnia 2 cm, dłoń 16 cm (W = 8 J).
 *
 * Elementy (id → YAML `parts`): "os", "dzwignia", "sila-1", "sila-2", "ramie-1", "ramie-2",
 *   "iloczyny" (panel, gdy belka stoi), "prace" (panel w trakcie i po podnoszeniu),
 *   "drogi" (drogi s₁ i s₂ oraz położenie startowe belki – w trakcie i po podnoszeniu).
 *
 * Stan (`params` / `state` / `controls`):
 *   tryb ("hustawka"),
 *   f1, r1, f2, r2 – siły w N, ramiona w m (w trybach "belka" i "przedramie" w cm); domyślne zależą od trybu,
 *   rownowaga (false) – F₁ liczy scena tak, żeby była równowaga: F₁ = F₂·r₂ / r₁ (wtedy bez suwaka f1),
 *   podnies (true) – czy pokazywać przycisk „Podnieś” (i tak tylko w równowadze),
 *   auto (false) – po wejściu w krok podnoszenie rusza samo,
 *   koniec (false) – krok pokazuje od razu stan po podniesieniu.
 */
import { useEffect, useState, type ReactNode } from "react";
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { F, FONT, clamp, lerp, liczba, useElementSize, viewWidth } from "./svg-wspolne";

const H = 440;
const MX = 14;
/** pod paskiem z przyciskiem i nazwą */
const Y_TOP = 70;
/** ziemia / dolna krawędź rysunku */
const Y_G = 302;
/** wiersze panelu */
const Y_ROW = [348, 374, 404] as const;
/** czas podnoszenia [s] */
const DUR = 3.2;

const KOL = { f1: F.light, f2: F.violet, os: F.text, belka: F.metal, wynik: F.accent } as const;

type P2 = [number, number];
type Tryb = "belka" | "hustawka" | "lom" | "taczka" | "przedramie";
type Gdzie = "nad" | "pod";

interface Cfg {
  nazwa: string;
  rodzaj: string;
  /** ramiona w centymetrach (inaczej w metrach) */
  cm: boolean;
  /** po której stronie osi leży ciężar F₂: +1 – w prawo, −1 – w lewo */
  sg: 1 | -1;
  /** F₁ po tej samej (+1, dźwignia jednostronna) albo po przeciwnej stronie osi (−1, dwustronna) */
  k: 1 | -1;
  def: { f1: number; r1: number; f2: number; r2: number };
  zakresR1: [number, number];
  zakresR2: [number, number];
  /** sinus kąta belki (+ = ciężar w górę): [oparcie po stronie ciężaru, spoczynek, koniec podnoszenia] */
  sin: [number, number, number];
  /** jednostek rysunku na 1 N (długość strzałek) */
  kF: number;
  /** zakres rysunku względem osi w jednostkach trybu (y w górę): xmin, xmax, ymin, ymax */
  ext: [number, number, number, number];
  /** zapas nad i pod rysunkiem na strzałki i podpisy (jednostki rysunku) */
  padTop: number;
  padBot: number;
  /** wysokość osi nad ziemią (jednostki trybu); null – rysunek bez ziemi */
  hOs: (r2: number) => number | null;
  /** grubość belki (jednostki trybu) */
  gr: number;
  /** po której stronie belki rysujemy strzałki */
  str: [Gdzie, Gdzie];
  /** wymiary ramion: nad (+1) czy pod (−1) belką */
  wym: 1 | -1;
  /** werdykt: [przeważa F₂·r₂, przeważa F₁·r₁] */
  opada: [string, string];
}

const TRYBY: Record<Tryb, Cfg> = {
  belka: {
    nazwa: "Belka z odważnikami",
    rodzaj: "dźwignia dwustronna",
    cm: true,
    sg: 1,
    k: -1,
    def: { f1: 3, r1: 40, f2: 6, r2: 20 },
    zakresR1: [5, 60],
    zakresR2: [5, 60],
    sin: [-0.25, 0, 0.25],
    kF: 7,
    ext: [-70, 70, -54, 17],
    padTop: 30,
    padBot: 0,
    hOs: () => 54,
    gr: 3,
    str: ["pod", "pod"],
    wym: 1,
    opada: ["opada prawa strona", "opada lewa strona"],
  },
  hustawka: {
    nazwa: "Huśtawka wagowa",
    rodzaj: "dźwignia dwustronna",
    cm: false,
    sg: 1,
    k: -1,
    def: { f1: 250, r1: 1.8, f2: 750, r2: 0.6 },
    zakresR1: [0.1, 2],
    zakresR2: [0.1, 2],
    sin: [-0.3, 0, 0.3],
    kF: 0.075,
    ext: [-2.3, 2.3, -0.6, 1.68],
    padTop: 30,
    padBot: 0,
    hOs: () => 0.6,
    gr: 0.08,
    str: ["nad", "nad"],
    wym: -1,
    opada: ["opada prawa strona", "opada lewa strona"],
  },
  lom: {
    nazwa: "Łom",
    rodzaj: "dźwignia dwustronna",
    cm: false,
    sg: 1,
    k: -1,
    def: { f1: 100, r1: 1.25, f2: 500, r2: 0.25 },
    zakresR1: [0.3, 1.5],
    zakresR2: [0.05, 0.5],
    sin: [-0.4, -0.4, 0],
    kF: 0.11,
    ext: [-1.62, 0.92, -0.22, 0.68],
    padTop: 24,
    padBot: 0,
    hOs: (r2) => 0.4 * r2 + 0.02,
    gr: 0.035,
    str: ["nad", "nad"],
    wym: 1,
    opada: ["głaz ani drgnie", "głaz idzie w górę"],
  },
  taczka: {
    nazwa: "Taczka",
    rodzaj: "dźwignia jednostronna",
    cm: false,
    sg: -1,
    k: 1,
    def: { f1: 200, r1: 1.2, f2: 600, r2: 0.4 },
    zakresR1: [0.7, 1.5],
    zakresR2: [0.1, 0.9],
    sin: [0.25, 0.25, 0.5],
    kF: 0.1,
    ext: [-1.62, 0.25, -0.2, 0.82],
    padTop: 30,
    padBot: 0,
    hOs: () => 0.2,
    gr: 0.04,
    str: ["nad", "nad"],
    wym: -1,
    opada: ["taczka stoi na nóżkach", "taczka się unosi"],
  },
  przedramie: {
    nazwa: "Przedramię z bicepsem",
    rodzaj: "dźwignia jednostronna",
    cm: true,
    sg: 1,
    k: 1,
    def: { f1: 400, r1: 4, f2: 50, r2: 32 },
    zakresR1: [2, 8],
    zakresR2: [24, 38],
    sin: [-0.25, 0, 0.5],
    kF: 0.25,
    ext: [-9, 44, -7, 26],
    padTop: 8,
    padBot: 58,
    hOs: () => null,
    gr: 4.5,
    str: ["nad", "nad"],
    wym: -1,
    opada: ["dłoń opada", "dłoń idzie w górę"],
  },
};

/* ───────────────────────── drobiazgi ───────────────────────── */

const add = (a: P2, b: P2, k = 1): P2 => [a[0] + b[0] * k, a[1] + b[1] * k];
const mix = (a: P2, b: P2, t: number): P2 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const pts = (p: P2[]) => p.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" ");
/** szacunkowa szerokość napisu krojem Inter */
const szer = (s: string, fs: number) => s.length * fs * 0.56;
const fitFs = (s: string, maxW: number, fs: number, min = 13) => Math.max(min, Math.min(fs, maxW / (s.length * 0.56)));

function Txt({ x, y, fs, c = F.text, w = 600, a = "start", halo, children }: { x: number; y: number; fs: number; c?: string; w?: number; a?: "start" | "middle" | "end"; halo?: boolean; children: ReactNode }) {
  return (
    <text
      x={x}
      y={y}
      fontSize={fs}
      fill={c}
      fontWeight={w}
      textAnchor={a}
      fontFamily={FONT}
      style={{ fontVariantNumeric: "tabular-nums", pointerEvents: "none" }}
      {...(halo ? { stroke: "#08081a", strokeWidth: 5, strokeLinejoin: "round" as const, paintOrder: "stroke" } : {})}
    >
      {children}
    </text>
  );
}

/** Strzałka między dwoma punktami (jednostki rysunku). */
function Strzalka({ a, b, col, w = 3.4, dash }: { a: P2; b: P2; col: string; w?: number; dash?: string }) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (L < 2) return null;
  const ux = (b[0] - a[0]) / L;
  const uy = (b[1] - a[1]) / L;
  const g = Math.min(11, L * 0.6);
  const bx = b[0] - ux * g;
  const by = b[1] - uy * g;
  return (
    <g>
      <line x1={a[0]} y1={a[1]} x2={bx} y2={by} stroke={col} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash} />
      <path d={`M${b[0]},${b[1]} L${bx - uy * g * 0.5},${by + ux * g * 0.5} L${bx + uy * g * 0.5},${by - ux * g * 0.5} Z`} fill={col} />
    </g>
  );
}

/** Przycisk w scenie (pigułka 40 jednostek wysokości). */
function Przycisk({ x, y, w, label, icon, on }: { x: number; y: number; w: number; label: string; icon: "play" | "pause"; on(): void }) {
  const ix = x + 22;
  const iy = y + 20;
  return (
    <g
      className="dz-btn"
      role="button"
      tabIndex={0}
      aria-label={label}
      onClick={(e) => {
        e.stopPropagation();
        on();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          on();
        }
      }}
    >
      <rect x={x} y={y} width={w} height={40} rx={20} fill={KOL.wynik} fillOpacity={0.12} stroke={KOL.wynik} strokeWidth={1.6} />
      {icon === "play" ? (
        <path d={`M${ix - 5},${iy - 7} L${ix + 7},${iy} L${ix - 5},${iy + 7} Z`} fill={KOL.wynik} />
      ) : (
        <g fill={KOL.wynik}>
          <rect x={ix - 6} y={iy - 7} width={4.5} height={14} rx={1} />
          <rect x={ix + 1.5} y={iy - 7} width={4.5} height={14} rx={1} />
        </g>
      )}
      <text x={x + w / 2 + 10} y={y + 26} textAnchor="middle" fontSize={16} fontWeight={600} fill={KOL.wynik} fontFamily={FONT} style={{ pointerEvents: "none" }}>
        {label}
      </text>
    </g>
  );
}

/* ───────────────────────── podnoszenie: start, pauza, dalej ───────────────────────── */

interface Lift {
  t: number;
  playing: boolean;
  toggle(): void;
}

/**
 * Jeden przebieg podnoszenia (0 … DUR). Nowe ustawienia albo nowy krok → wracamy na początek.
 * `auto` i `koniec` działają tylko przy wejściu w krok (nie po każdym ruchu suwaka). Widżet przestawia suwaki
 * na wartości kroku dopiero chwilę po zmianie kroku – dlatego czekamy (`czeka`), aż wartości w scenie będą
 * zgodne ze `state` kroku (`zgodny`), i dopiero wtedy uruchamiamy podnoszenie albo pokazujemy stan końcowy.
 */
function useLift(key: string, step: number, motion: boolean, auto: boolean, koniec: boolean, zgodny: boolean): Lift {
  const init = (fresh: boolean) => ({
    t: fresh && (koniec || (auto && !motion)) ? DUR : 0,
    playing: fresh && auto && !koniec && motion,
  });
  const [st, setSt] = useState(() => ({ key, step, id: 0, czeka: !zgodny, ...init(zgodny) }));
  let cur = st;
  if (st.step !== step) {
    cur = { key, step, id: st.id + 1, czeka: !zgodny, ...init(zgodny) };
    setSt(cur);
  } else if (st.key !== key) {
    // pierwsza zmiana po wejściu w krok = suwaki dochodzą do wartości kroku; każda następna – ruch ucznia
    cur = { key, step, id: st.id + 1, czeka: false, ...init(st.czeka && zgodny) };
    setSt(cur);
  }
  const from = st.t;
  useEffect(() => {
    if (!st.playing) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const e = from + Math.max(0, now - t0) / 1000;
      if (e >= DUR) {
        setSt((s) => ({ ...s, t: DUR, playing: false }));
        return;
      }
      setSt((s) => ({ ...s, t: e }));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // `from` czytamy tylko przy starcie albo wznowieniu przebiegu (zmiana id / playing)
  }, [st.id, st.playing]); // eslint-disable-line react-hooks/exhaustive-deps
  const toggle = () =>
    setSt((s) => {
      if (!motion) return { ...s, t: s.t >= DUR ? 0 : DUR, playing: false, id: s.id + 1 };
      if (s.playing) return { ...s, playing: false };
      if (s.t >= DUR) return { ...s, t: 0, playing: true, id: s.id + 1 };
      return { ...s, playing: true, id: s.id + 1 };
    });
  return { t: clamp(cur.t, 0, DUR), playing: cur.playing, toggle };
}

/* ───────────────────────── rysunki trybów ───────────────────────── */

/** Osoba siedząca na desce huśtawki (S – punkt na wierzchu deski, m – jednostek rysunku na metr × wzrost). */
function Osoba({ S, m, face, uc, col, yG }: { S: P2; m: number; face: 1 | -1; uc: P2; col: string; yG: number }) {
  const hip: P2 = [S[0], S[1] - 0.07 * m];
  const sh: P2 = [hip[0] + face * 0.05 * m, hip[1] - 0.48 * m];
  const head: P2 = [sh[0] + face * 0.03 * m, sh[1] - 0.17 * m];
  const knee: P2 = [hip[0] + uc[0] * 0.34 * m, hip[1] + uc[1] * 0.34 * m - 0.03 * m];
  const foot: P2 = [knee[0] + face * 0.05 * m, Math.min(knee[1] + 0.4 * m, yG - 3)];
  const hand: P2 = [hip[0] + uc[0] * 0.3 * m, hip[1] + uc[1] * 0.3 * m - 0.03 * m];
  const elbow: P2 = [(sh[0] + hand[0]) / 2 + face * 0.05 * m, (sh[1] + hand[1]) / 2 + 0.03 * m];
  const kreska = { fill: "none", stroke: col, strokeOpacity: 0.42, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <g>
      <polyline points={pts([hip, knee, foot])} {...kreska} strokeWidth={0.1 * m} />
      <line x1={hip[0]} y1={hip[1]} x2={sh[0]} y2={sh[1]} {...kreska} strokeWidth={0.2 * m} />
      <polyline points={pts([sh, elbow, hand])} {...kreska} strokeWidth={0.075 * m} />
      <circle cx={head[0]} cy={head[1]} r={0.11 * m} fill={col} fillOpacity={0.18} stroke={col} strokeOpacity={0.55} strokeWidth={1.6} />
    </g>
  );
}

/** Obrys głazu: zaokrąglony, lekko nieregularny (bez losowania – zawsze ten sam). */
function glaz(cx: number, cy: number, rx: number, ry: number) {
  const q = [1, 0.94, 1.03, 0.97, 1.05, 0.92, 1.02, 0.96];
  const p = q.map((v, i): P2 => {
    const a = (i / q.length) * 2 * Math.PI;
    return [cx + Math.cos(a) * rx * v, cy + Math.sin(a) * ry * v];
  });
  const mid = (i: number) => mix(p[i % p.length]!, p[(i + 1) % p.length]!, 0.5);
  let d = `M${mid(0)[0].toFixed(1)},${mid(0)[1].toFixed(1)}`;
  for (let i = 1; i <= p.length; i++) {
    const c = p[i % p.length]!;
    const m = mid(i);
    d += ` Q${c[0].toFixed(1)},${c[1].toFixed(1)} ${m[0].toFixed(1)},${m[1].toFixed(1)}`;
  }
  return d + " Z";
}

/* ───────────────────────── etykiety bez nakładania ───────────────────────── */

interface Etykieta {
  x: number;
  y: number;
  w: number;
}

/** Rozsuwa w poziomie etykiety leżące na tej samej wysokości i dociska je do krawędzi rysunku. */
function rozsun(e: Etykieta[], W: number) {
  for (let it = 0; it < 3; it++) {
    for (let i = 0; i < e.length; i++)
      for (let j = i + 1; j < e.length; j++) {
        const a = e[i]!;
        const b = e[j]!;
        if (Math.abs(a.y - b.y) > 17) continue;
        const need = (a.w + b.w) / 2 + 8 - Math.abs(a.x - b.x);
        if (need <= 0) continue;
        const s = a.x <= b.x ? 1 : -1;
        a.x -= (s * need) / 2;
        b.x += (s * need) / 2;
      }
    for (const l of e) l.x = clamp(l.x, MX + l.w / 2, W - MX - l.w / 2);
  }
}

/* ───────────────────────── scena ───────────────────────── */

function Dzwignia({ W }: { W: number }) {
  const scene = useScene();
  const trybRaw = String(useSceneValue("tryb", "hustawka"));
  const tryb: Tryb = trybRaw in TRYBY ? (trybRaw as Tryb) : "hustawka";
  const cfg = TRYBY[tryb];
  const d = cfg.def;
  const liczbaZ = (v: unknown, def: number, [a, b]: [number, number]) => {
    const n = Number(v);
    return Number.isFinite(n) && n > 0 ? clamp(n, a, b) : def;
  };
  const r1 = liczbaZ(useSceneValue("r1", d.r1), d.r1, cfg.zakresR1);
  const r2 = liczbaZ(useSceneValue("r2", d.r2), d.r2, cfg.zakresR2);
  const f2 = liczbaZ(useSceneValue("f2", d.f2), d.f2, [0.1, 5000]);
  const rownowaga = !!useSceneValue("rownowaga", false);
  const f1In = liczbaZ(useSceneValue("f1", d.f1), d.f1, [0.1, 5000]);
  const f1 = rownowaga ? (f2 * r2) / r1 : f1In;
  const podnies = (useSceneValue("podnies", true) as unknown) !== false;
  const auto = !!useSceneValue("auto", false);
  const koniec = !!useSceneValue("koniec", false);
  const motion = scene.motion > 0;

  const M1 = f1 * r1;
  const M2 = f2 * r2;
  const balans = Math.abs(M1 - M2) <= 1e-9 * Math.max(M1, M2, 1);
  const moznaPodniesc = podnies && balans;
  const stanKroku = scene.stepInfo?.state ?? {};
  const zgodny = ["tryb", "f1", "r1", "f2", "r2"].every((k) => !(k in stanKroku) || String(scene.state[k]) === String(stanKroku[k]));
  const lift = useLift(`${tryb}|${f1}|${r1}|${f2}|${r2}|${moznaPodniesc}`, scene.step, motion, auto && moznaPodniesc, koniec && moznaPodniesc, zgodny);

  /* ── położenie belki ── */
  const [sMin, sRest, sMax] = cfg.sin;
  const sStat = balans ? sRest : M1 > M2 ? sMax : sMin;
  const podnosi = moznaPodniesc && (lift.t > 0 || lift.playing);
  const sLift = lerp(sRest, sMax, smooth(lift.t / DUR));
  const [sTw] = useTween([podnosi ? sLift : sStat], 5, motion);
  const sinPhi = podnosi ? sLift : (sTw ?? sStat);

  /* ── skala i oś ── */
  const [xmin, xmax, ymin, ymax] = cfg.ext;
  const sx = (W - 2 * MX) / (xmax - xmin);
  const sy = (Y_G - cfg.padBot - (Y_TOP + cfg.padTop)) / (ymax - ymin);
  const s = Math.min(sx, sy);
  const px = (W - (xmax - xmin) * s) / 2 - xmin * s;
  const hOs = cfg.hOs(r2);
  const py = hOs === null ? Y_G - cfg.padBot + ymin * s : Y_G - cfg.padBot - hOs * s;
  const P: P2 = [px, py];
  const belkaW = (sinV: number) => {
    const c = Math.sqrt(1 - sinV * sinV);
    const u: P2 = [cfg.sg * c, -sinV];
    return { u, at: (dd: number): P2 => [px + dd * s * u[0], py + dd * s * u[1]] };
  };
  const { u, at } = belkaW(sinPhi);
  const nUp: P2 = [cfg.sg * u[1], -cfg.sg * u[0]]; // prostopadła do belki, „w górę”
  const gr = cfg.gr * s;
  const d1 = cfg.k * r1;
  const d2 = r2;
  const A1 = at(d1);
  const A2 = at(d2);
  const fs = W < 600 ? 16 : 15.5;
  const fsL = fs - 1;
  const jR = cfg.cm ? "cm" : "m";

  /* ── strzałki sił ── */
  type Sila = { tail: P2; head: P2; lab: P2; dot: P2 };
  const strzalka = (A: P2, Fv: number, wDol: boolean, gdzie: Gdzie, gap: number): Sila => {
    const yS = gdzie === "nad" ? A[1] - gr / 2 : A[1] + gr / 2;
    let L = Math.max(12, Fv * cfg.kF);
    if (gdzie === "nad") L = Math.min(L, yS - gap - (Y_TOP + 4));
    else L = Math.min(L, Y_ROW[0] - 40 - (yS + gap));
    const x = A[0];
    // punkt przyłożenia: na powierzchni belki, a gdy strzałka zaczyna się dalej (dłoń, hantel) – w osi belki
    const dot: P2 = gap > 0 ? A : [x, yS];
    if (gdzie === "nad") {
      const top = yS - gap - L;
      return wDol ? { tail: [x, top], head: [x, yS - gap], lab: [x, top - 9], dot } : { tail: [x, yS - gap], head: [x, top], lab: [x, top - 9], dot };
    }
    const bot = yS + gap + L;
    return wDol ? { tail: [x, yS + gap], head: [x, bot], lab: [x, bot + 19], dot } : { tail: [x, bot], head: [x, yS + gap], lab: [x, bot + 19], dot };
  };
  const f1wDol = cfg.k === -1; // dwustronna: naciskamy w dół; jednostronna: ciągniemy w górę

  /* ── elementy trybu ── */
  let deko: ReactNode = null; // tło (statyw, ramię)
  let belkaRys: ReactNode = null;
  let osRys: ReactNode = null;
  let obj1: ReactNode = null; // to, co działa siłą F₁
  let obj2: ReactNode = null; // ciężar F₂
  let gap1 = 0;
  let gap2 = 0;
  let labTop1: number | null = null; // podpis siły nad głową osoby itp.
  let labTop2: number | null = null;
  let belkaAnchor: P2 = add(at(d1 / 2), nUp, -20);

  const prost = (a: P2, b: P2, w: number, fill: string, stroke: string) => {
    const h: P2 = [(nUp[0] * w) / 2, (nUp[1] * w) / 2];
    return <polygon points={pts([add(a, h), add(b, h), add(b, h, -1), add(a, h, -1)])} fill={fill} stroke={stroke} strokeWidth={1.4} strokeLinejoin="round" />;
  };

  if (tryb === "belka") {
    const baseY = Y_G;
    deko = (
      <g>
        <rect x={px - 34} y={baseY - 7} width={68} height={7} rx={2} fill="rgba(185,192,230,0.16)" stroke={F.dim} strokeWidth={1.2} />
        <rect x={px - 4} y={py} width={8} height={baseY - 7 - py} fill="rgba(185,192,230,0.16)" stroke={F.dim} strokeWidth={1.2} />
      </g>
    );
    belkaRys = (
      <g>
        {prost(at(-65), at(65), gr, "rgba(185,192,230,0.2)", KOL.belka)}
        {[-60, -50, -40, -30, -20, -10, 10, 20, 30, 40, 50, 60].map((q) => {
          const c = at(q);
          return <circle key={q} cx={c[0]} cy={c[1]} r={Math.max(1.6, 0.55 * s)} fill={F.ink} stroke={F.dim} strokeWidth={1} />;
        })}
      </g>
    );
    belkaAnchor = add(at(52), nUp, -22);
    osRys = <circle cx={px} cy={py} r={4.5} fill={F.ink} stroke={KOL.os} strokeWidth={2} />;
    const stos = (A: P2, Fv: number, col: string) => {
      const n = clamp(Math.round(Fv), 0, 20);
      const hk = A[1] + gr / 2;
      const top = hk + 4 * s;
      const dh = 2.5 * s;
      const w = 6.5 * s;
      return (
        <g>
          <line x1={A[0]} x2={A[0]} y1={hk} y2={top} stroke={F.muted} strokeWidth={1.3} />
          {Array.from({ length: n }, (_, i) => (
            <rect key={i} x={A[0] - w / 2} y={top + i * dh} width={w} height={dh - 0.6} rx={1.5} fill="rgba(185,192,230,0.3)" stroke={col} strokeOpacity={0.65} strokeWidth={1} />
          ))}
        </g>
      );
    };
    obj1 = stos(A1, f1, KOL.f1);
    obj2 = stos(A2, f2, KOL.f2);
  } else if (tryb === "hustawka") {
    const ground = Y_G;
    belkaRys = prost(at(-2), at(2), gr, "rgba(185,192,230,0.22)", KOL.belka);
    belkaAnchor = add(at(-1.0), nUp, -24);
    osRys = (
      <g>
        <polygon points={pts([[px, py + gr / 2], [px - 0.28 * s, ground], [px + 0.28 * s, ground]])} fill="rgba(185,192,230,0.12)" stroke={F.dim} strokeWidth={1.4} strokeLinejoin="round" />
        <circle cx={px} cy={py} r={4.5} fill={F.ink} stroke={KOL.os} strokeWidth={2} />
      </g>
    );
    const ucTo = (A: P2): P2 => {
      const v: P2 = [px - A[0], py - A[1]];
      const L = Math.hypot(v[0], v[1]) || 1;
      return [v[0] / L, v[1] / L];
    };
    const sz = (Fv: number) => clamp(Math.cbrt(Fv / 750), 0.6, 1.08) * s;
    const seat = (A: P2): P2 => add(A, nUp, gr / 2);
    const glowa = (A: P2, Fv: number) => seat(A)[1] - (0.07 + 0.48 + 0.17 + 0.11) * sz(Fv);
    obj1 = <Osoba S={seat(A1)} m={sz(f1)} face={A1[0] < px ? 1 : -1} uc={ucTo(A1)} col={KOL.f1} yG={ground} />;
    obj2 = <Osoba S={seat(A2)} m={sz(f2)} face={A2[0] < px ? 1 : -1} uc={ucTo(A2)} col={KOL.f2} yG={ground} />;
    labTop1 = glowa(A1, f1);
    labTop2 = glowa(A2, f2);
  } else if (tryb === "lom") {
    belkaRys = (
      <g>
        {prost(at(-(r1 + 0.04)), at(r2 + 0.035), gr, "#6f7596", KOL.belka)}
        <circle cx={at(-(r1 + 0.04))[0]} cy={at(-(r1 + 0.04))[1]} r={gr * 0.55} fill="#6f7596" stroke={KOL.belka} strokeWidth={1.2} />
      </g>
    );
    belkaAnchor = add(at(-r1 * 0.55), nUp, -22);
    osRys = (
      <g>
        <path d={`M${px - 0.11 * s},${Y_G} Q${px - 0.1 * s},${py + gr / 2 - 1} ${px},${py + gr / 2} Q${px + 0.1 * s},${py + gr / 2 - 1} ${px + 0.11 * s},${Y_G} Z`} fill="rgba(185,192,230,0.14)" stroke={F.dim} strokeWidth={1.4} />
        <circle cx={px} cy={py} r={3.6} fill={F.ink} stroke={KOL.os} strokeWidth={1.8} />
      </g>
    );
    const g = clamp(Math.cbrt(f2 / 500), 0.7, 1.35);
    const rx = 0.24 * g * s;
    const ry = 0.18 * g * s;
    const tipTop = A2[1] - gr / 2;
    obj2 = <path d={glaz(A2[0] + 0.02 * s, tipTop - 1.03 * ry, rx, ry)} fill={KOL.f2} fillOpacity={0.14} stroke={KOL.f2} strokeOpacity={0.6} strokeWidth={1.6} />;
  } else if (tryb === "taczka") {
    const R = 0.2 * s;
    osRys = (
      <g>
        <circle cx={px} cy={py} r={R} fill="rgba(8,8,26,0.6)" stroke={F.dim} strokeWidth={0.035 * s} />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const a = (i * Math.PI) / 3 + 0.3;
          return <line key={i} x1={px} y1={py} x2={px + Math.cos(a) * R * 0.85} y2={py + Math.sin(a) * R * 0.85} stroke={F.dim} strokeWidth={1.2} />;
        })}
        <circle cx={px} cy={py} r={4.2} fill={F.ink} stroke={KOL.os} strokeWidth={2} />
      </g>
    );
    // nóżki: przy spoczynku (sin = sRest) dotykają ziemi
    const dN = 0.62;
    const { at: atR } = belkaW(sRest);
    const lN = Y_G - (atR(dN)[1] + gr / 2);
    const nA = add(at(dN), [0, gr / 2]);
    deko = (
      <g>
        <line x1={nA[0]} y1={nA[1]} x2={nA[0]} y2={nA[1] + lN} stroke={KOL.belka} strokeWidth={0.03 * s} strokeLinecap="round" />
        <line x1={nA[0] - 0.05 * s} y1={nA[1] + lN} x2={nA[0] + 0.05 * s} y2={nA[1] + lN} stroke={KOL.belka} strokeWidth={0.025 * s} strokeLinecap="round" />
      </g>
    );
    belkaRys = prost(at(-0.02), at(r1 + 0.1), gr, "#6f7596", KOL.belka);
    belkaAnchor = add(at((r1 + r2) / 2 + 0.1), nUp, -26);
    const g = clamp(Math.cbrt(f2 / 600), 0.7, 1.3);
    const c = add(A2, nUp, gr / 2);
    const bw = 0.2 * g;
    const tw = 0.31 * g;
    const hh = 0.28 * g * s;
    const pu = (dd: number): P2 => [u[0] * dd * s, u[1] * dd * s];
    const kosz = [add(c, pu(-bw)), add(c, pu(bw)), add(add(c, pu(tw)), nUp, hh), add(add(c, pu(-tw)), nUp, hh)];
    const piach = [add(c, pu(-bw * 0.9)), add(c, pu(bw * 0.9)), add(add(c, pu(tw * 0.92)), nUp, hh * 0.72), add(add(c, pu(-tw * 0.92)), nUp, hh * 0.72)];
    obj2 = (
      <g>
        <polygon points={pts(piach)} fill={KOL.f2} fillOpacity={0.22} />
        <polygon points={pts(kosz)} fill={KOL.f2} fillOpacity={0.08} stroke={KOL.f2} strokeOpacity={0.6} strokeWidth={1.6} strokeLinejoin="round" />
      </g>
    );
    obj1 = <circle cx={A1[0]} cy={A1[1]} r={0.045 * s} fill={KOL.f1} fillOpacity={0.16} stroke={KOL.f1} strokeOpacity={0.6} strokeWidth={1.5} />;
    gap1 = Math.max(0, 0.045 * s - gr / 2);
  } else {
    // przedramię: ramię (kość ramienna) pionowo, przedramię = dźwignia, łokieć = oś
    const S: P2 = [px - 1.5 * s, py - 23 * s];
    const T: P2 = [px + 1.8 * s, py - 20 * s];
    deko = (
      <g>
        <line x1={S[0]} y1={S[1]} x2={px} y2={py} stroke="#6d6b8c" strokeOpacity={0.55} strokeWidth={6.5 * s} strokeLinecap="round" />
        <circle cx={S[0]} cy={S[1]} r={4 * s} fill="#6d6b8c" fillOpacity={0.35} />
      </g>
    );
    const H2 = at(r2);
    const w0 = 5.4 * s;
    const w1 = 3.8 * s;
    const kon = at(r2 - 1.5);
    belkaRys = (
      <polygon
        points={pts([add(P, nUp, w0 / 2), add(kon, nUp, w1 / 2), add(kon, nUp, -w1 / 2), add(P, nUp, -w0 / 2)])}
        fill="#aeacc4"
        fillOpacity={0.26}
        stroke={KOL.belka}
        strokeOpacity={0.8}
        strokeWidth={1.4}
        strokeLinejoin="round"
      />
    );
    belkaAnchor = add(at(r2 * 0.55), nUp, 26);
    osRys = (
      <g>
        <circle cx={px} cy={py} r={3.2 * s} fill={F.ink} fillOpacity={0.8} stroke={KOL.os} strokeWidth={2} />
        <circle cx={px} cy={py} r={2.6} fill={KOL.os} />
      </g>
    );
    // biceps: od przyczepu przy barku do przyczepu na przedramieniu (r₁ od łokcia)
    const wAt = lerp(w0, w1, r1 / (r2 - 1.5));
    const B0 = add(A1, nUp, wAt / 2);
    const { at: atR } = belkaW(sRest);
    const B0r = add(atR(d1), [0, -wAt / 2]);
    const L0 = Math.hypot(T[0] - B0r[0], T[1] - B0r[1]);
    const L = Math.hypot(T[0] - B0[0], T[1] - B0[1]) || 1;
    const dir: P2 = [(T[0] - B0[0]) / L, (T[1] - B0[1]) / L];
    const perp: P2 = [dir[1], -dir[0]]; // w stronę przedramienia (do przodu)
    const wB = 3.3 * s * Math.pow(L0 / L, 1.6);
    const b1 = mix(B0, T, 0.18);
    const b2 = mix(B0, T, 0.84);
    const bm = mix(b1, b2, 0.5);
    const przod = add(bm, perp, wB);
    const tyl = add(bm, perp, -wB * 0.45);
    obj1 = (
      <g>
        <line x1={B0[0]} y1={B0[1]} x2={b1[0]} y2={b1[1]} stroke={KOL.f1} strokeOpacity={0.6} strokeWidth={2.2} strokeLinecap="round" />
        <line x1={b2[0]} y1={b2[1]} x2={T[0]} y2={T[1]} stroke={KOL.f1} strokeOpacity={0.6} strokeWidth={2.2} strokeLinecap="round" />
        <path d={`M${b1[0]},${b1[1]} Q${przod[0]},${przod[1]} ${b2[0]},${b2[1]} Q${tyl[0]},${tyl[1]} ${b1[0]},${b1[1]} Z`} fill={KOL.f1} fillOpacity={0.16} stroke={KOL.f1} strokeOpacity={0.6} strokeWidth={1.5} />
      </g>
    );
    gap1 = 0;
    const g = clamp(Math.cbrt(f2 / 50), 0.7, 1.4);
    const rP = 4.4 * g * s;
    obj2 = (
      <g>
        <circle cx={H2[0]} cy={H2[1]} r={rP} fill={KOL.f2} fillOpacity={0.16} stroke={KOL.f2} strokeOpacity={0.65} strokeWidth={1.6} />
        <circle cx={H2[0]} cy={H2[1]} r={3.4 * s} fill="#aeacc4" fillOpacity={0.4} stroke={KOL.belka} strokeOpacity={0.7} strokeWidth={1.2} />
      </g>
    );
    gap2 = rP - gr / 2;
  }

  const sila1 = strzalka(A1, f1, f1wDol, cfg.str[0], gap1);
  const sila2 = strzalka(A2, f2, true, cfg.str[1], gap2);
  if (labTop1 !== null) sila1.lab = [sila1.lab[0], Math.min(sila1.lab[1], labTop1 - 9)];
  if (labTop2 !== null) sila2.lab = [sila2.lab[0], Math.min(sila2.lab[1], labTop2 - 9)];

  /* ── wymiary ramion ── */
  const jedno = cfg.k === 1;
  const krotszy1 = r1 <= r2;
  const off1 = 15 + (jedno && !krotszy1 ? 25 : 0);
  const off2 = 15 + (jedno && krotszy1 ? 25 : 0);
  const nW: P2 = [nUp[0] * cfg.wym, nUp[1] * cfg.wym];
  const wymiar = (dd: number, off: number) => {
    const p0 = add(P, nW, off);
    const p1 = add(at(dd), nW, off);
    return { p0, p1 };
  };
  const w1 = wymiar(d1, off1);
  const w2 = wymiar(d2, off2);
  const txtR1 = `r₁ = ${liczba(r1, 2)} ${jR}`;
  const txtR2 = `r₂ = ${liczba(r2, 2)} ${jR}`;
  const txtF1 = `F₁ = ${liczba(f1, 1)} N`;
  const txtF2 = `F₂ = ${liczba(f2, 1)} N`;
  const labWym = (w: { p0: P2; p1: P2 }, txt: string): Etykieta => {
    const len = Math.hypot(w.p1[0] - w.p0[0], w.p1[1] - w.p0[1]);
    const tw = szer(txt, fsL);
    if (len < tw + 8) {
      // krótkie ramię: podpis po tej samej stronie belki, przesunięty na zewnątrz (za koniec ramienia)
      const dirx = Math.sign(w.p1[0] - w.p0[0]) || 1;
      const c = add(w.p1, nW, 15);
      return { x: c[0] + dirx * (tw / 2 + 2), y: c[1] + fsL * 0.35, w: tw };
    }
    const c = add(mix(w.p0, w.p1, 0.5), nW, 15);
    return { x: c[0], y: c[1] + fsL * 0.35, w: tw };
  };
  const eR1 = labWym(w1, txtR1);
  const eR2 = labWym(w2, txtR2);
  const eF1: Etykieta = { x: sila1.lab[0], y: sila1.lab[1], w: szer(txtF1, fsL) };
  const eF2: Etykieta = { x: sila2.lab[0], y: sila2.lab[1], w: szer(txtF2, fsL) };
  rozsun(podnosi ? [eF1, eF2] : [eF1, eF2, eR1, eR2], W);

  /* ── drogi przy podnoszeniu ── */
  const u2m = cfg.cm ? 0.01 : 1;
  const dSin = Math.max(0, sinPhi - sRest);
  const rMin = Math.min(r1, r2);
  const ratio = Math.max(r1, r2) / rMin;
  const sMala = Math.round(rMin * u2m * dSin * 1000) / 1000;
  const s1m = r1 <= r2 ? sMala : sMala * ratio;
  const s2m = r2 <= r1 ? sMala : sMala * ratio;
  const praca = f2 * s2m;
  const { at: atRest } = belkaW(sRest);
  const tor = (dd: number, A: P2) => {
    const A0 = atRest(dd);
    const yA0 = A0[1];
    const out = A[0] >= px ? 1 : -1;
    let xt = A[0] + out * 14;
    if (xt < MX + 4 || xt > W - MX - 4) xt = A[0] - out * 14;
    return { A0, yA0, xt, out };
  };
  const tor1 = tor(d1, A1);
  const tor2 = tor(d2, A2);
  const txtS1 = `s₁ = ${liczba(s1m * 100, 1)} cm`;
  const txtS2 = `s₂ = ${liczba(s2m * 100, 1)} cm`;
  const koliduje = (a: Etykieta, b: Etykieta) => Math.abs(a.y - b.y) < 17 && Math.abs(a.x - b.x) < (a.w + b.w) / 2 + 6;
  const labTor = (t: ReturnType<typeof tor>, A: P2, txt: string) => {
    const tw = szer(txt, fsL);
    const strona = t.xt >= A[0] ? 1 : -1;
    let x = t.xt + strona * (8 + tw / 2);
    if (x - tw / 2 < MX || x + tw / 2 > W - MX) x = t.xt - strona * (8 + tw / 2);
    // podpis drogi przesuwamy wzdłuż toru, jeśli wpada na podpis siły
    for (const q of [0.5, 0.25, 0.75, 0.1, 0.9]) {
      const e = { x, y: lerp(t.yA0, A[1], q) + fsL * 0.35, w: tw };
      if (!koliduje(e, eF1) && !koliduje(e, eF2)) return e;
    }
    return { x, y: (t.yA0 + A[1]) / 2 + fsL * 0.35, w: tw };
  };
  const eS1 = labTor(tor1, A1, txtS1);
  const eS2 = labTor(tor2, A2, txtS2);
  if (podnosi) rozsun([eS1, eS2, eF1, eF2], W);

  /* ── panel ── */
  const pW = W - 2 * MX;
  const nM = cfg.cm ? "N·cm" : "N·m";
  const wiersz1 = podnosi ? `W₁ = F₁ · s₁ = ${liczba(f1, 1)} N · ${liczba(s1m, 3)} m = ${liczba(praca, 1)} J` : `F₁ · r₁ = ${liczba(f1, 1)} N · ${liczba(r1, 2)} ${jR} = ${liczba(M1, 2)} ${nM}`;
  const wiersz2 = podnosi ? `W₂ = F₂ · s₂ = ${liczba(f2, 1)} N · ${liczba(s2m, 3)} m = ${liczba(praca, 1)} J` : `F₂ · r₂ = ${liczba(f2, 1)} N · ${liczba(r2, 2)} ${jR} = ${liczba(M2, 2)} ${nM}`;
  const nTxt = liczba(ratio, 2);
  const wiersz3 = podnosi
    ? Math.abs(ratio - 1) < 1e-9
      ? "W₁ = W₂ · siły równe i drogi równe"
      : r1 > r2
        ? `W₁ = W₂ · siła ${nTxt}× mniejsza, droga ${nTxt}× dłuższa`
        : `W₁ = W₂ · siła ${nTxt}× większa, droga ${nTxt}× krótsza`
    : balans
      ? "F₁ · r₁ = F₂ · r₂ – równowaga"
      : `${M1 > M2 ? "F₁ · r₁ > F₂ · r₂" : "F₂ · r₂ > F₁ · r₁"} – ${cfg.opada[M1 > M2 ? 1 : 0]}`;
  const kol3 = podnosi ? (lift.t >= DUR - 1e-6 ? KOL.wynik : F.text) : balans ? KOL.wynik : F.muted;
  const [glow1, reszta1] = splitRow(wiersz1);
  const [glow2, reszta2] = splitRow(wiersz2);

  /* ── przycisk ── */
  const btn = lift.playing ? { label: "pauza", icon: "pause" as const } : lift.t > 0 && lift.t < DUR ? { label: "dalej", icon: "play" as const } : { label: "Podnieś", icon: "play" as const };
  const xT = moznaPodniesc ? MX + 136 : MX;

  const dot = (p: P2, col: string) => <circle cx={p[0]} cy={p[1]} r={3.4} fill={col} stroke={F.ink} strokeWidth={1.2} />;
  const wymRys = (w: { p0: P2; p1: P2 }, col: string) => {
    const t: P2 = [nUp[0] * 5, nUp[1] * 5];
    return (
      <g>
        <line x1={w.p0[0]} y1={w.p0[1]} x2={w.p1[0]} y2={w.p1[1]} stroke={col} strokeOpacity={0.8} strokeWidth={1.5} />
        <line x1={w.p0[0] - t[0]} y1={w.p0[1] - t[1]} x2={w.p0[0] + t[0]} y2={w.p0[1] + t[1]} stroke={col} strokeOpacity={0.8} strokeWidth={1.5} />
        <line x1={w.p1[0] - t[0]} y1={w.p1[1] - t[1]} x2={w.p1[0] + t[0]} y2={w.p1[1] + t[1]} stroke={col} strokeOpacity={0.8} strokeWidth={1.5} />
      </g>
    );
  };
  const torRys = (t: ReturnType<typeof tor>, A: P2, col: string) => (
    <g>
      <line x1={t.A0[0]} y1={t.yA0} x2={t.xt} y2={t.yA0} stroke={col} strokeOpacity={0.7} strokeWidth={1.4} strokeDasharray="3 3" />
      {Math.abs(A[1] - t.yA0) > 3 && <Strzalka a={[t.xt, t.yA0]} b={[t.xt, A[1]]} col={col} w={2.4} />}
    </g>
  );
  const ZAKRES: Record<Tryb, [number, number]> = {
    belka: [-65, 65],
    hustawka: [-2, 2],
    lom: [-(r1 + 0.04), r2 + 0.035],
    taczka: [-0.02, r1 + 0.1],
    przedramie: [0, r2],
  };
  const [dMin, dMax] = ZAKRES[tryb];
  const g0 = atRest(dMin);
  const g1 = atRest(dMax);

  return (
    <g>
      {/* pasek: przycisk i nazwa dźwigni */}
      {moznaPodniesc && <Przycisk x={MX} y={12} w={124} label={btn.label} icon={btn.icon} on={lift.toggle} />}
      <Txt x={xT} y={29} fs={fs + 1} w={700}>
        {cfg.nazwa}
      </Txt>
      <Txt x={xT} y={50} fs={fs - 1.5} c={F.muted} w={500}>
        {cfg.rodzaj}
      </Txt>

      {hOs !== null && <line x1={MX - 4} x2={W - MX + 4} y1={Y_G} y2={Y_G} stroke={F.line} strokeWidth={2} />}
      {deko}

      {podnosi && (
        <line x1={g0[0]} y1={g0[1]} x2={g1[0]} y2={g1[1]} stroke={F.dim} strokeOpacity={0.7} strokeWidth={1.4} strokeDasharray="5 5" />
      )}

      <SvgPart id="dzwignia" anchor={belkaAnchor}>
        {belkaRys}
      </SvgPart>
      <SvgPart id="os" anchor={tryb === "przedramie" ? [px - 24, py + 22] : [px + 24, Math.min(Y_G - 14, py + 24)]}>
        {osRys}
      </SvgPart>

      <SvgPart id="sila-2" anchor={[clamp(eF2.x + eF2.w / 2 + 16, 24, W - 24), eF2.y - 5]}>
        {obj2}
        <Strzalka a={sila2.tail} b={sila2.head} col={KOL.f2} />
        {dot(sila2.dot, KOL.f2)}
        <Txt x={eF2.x} y={eF2.y} fs={fsL} c={KOL.f2} w={700} a="middle" halo>
          {txtF2}
        </Txt>
      </SvgPart>
      <SvgPart id="sila-1" anchor={[clamp(eF1.x - eF1.w / 2 - 16, 24, W - 24), eF1.y - 5]}>
        {obj1}
        <Strzalka a={sila1.tail} b={sila1.head} col={KOL.f1} />
        {dot(sila1.dot, KOL.f1)}
        <Txt x={eF1.x} y={eF1.y} fs={fsL} c={KOL.f1} w={700} a="middle" halo>
          {txtF1}
        </Txt>
      </SvgPart>

      {/* ramiona znikają przy podnoszeniu – wtedy patrzymy na drogi s₁ i s₂ */}
      {!podnosi && (
        <>
          <SvgPart id="ramie-1" anchor={[clamp(eR1.x - eR1.w / 2 - 14, 24, W - 24), eR1.y - 5]}>
            {wymRys(w1, KOL.f1)}
            <Txt x={eR1.x} y={eR1.y} fs={fsL} c={KOL.f1} w={600} a="middle" halo>
              {txtR1}
            </Txt>
          </SvgPart>
          <SvgPart id="ramie-2" anchor={[clamp(eR2.x + eR2.w / 2 + 14, 24, W - 24), eR2.y - 5]}>
            {wymRys(w2, KOL.f2)}
            <Txt x={eR2.x} y={eR2.y} fs={fsL} c={KOL.f2} w={600} a="middle" halo>
              {txtR2}
            </Txt>
          </SvgPart>
        </>
      )}

      {podnosi && (
        <SvgPart id="drogi" anchor={[clamp(eS1.x, 24, W - 24), eS1.y + 22]}>
          {torRys(tor1, A1, KOL.f1)}
          {torRys(tor2, A2, KOL.f2)}
          <Txt x={eS1.x} y={eS1.y} fs={fsL} c={KOL.f1} w={700} a="middle" halo>
            {txtS1}
          </Txt>
          <Txt x={eS2.x} y={eS2.y} fs={fsL} c={KOL.f2} w={700} a="middle" halo>
            {txtS2}
          </Txt>
        </SvgPart>
      )}

      {/* panel pod rysunkiem */}
      <SvgPart id={podnosi ? "prace" : "iloczyny"} anchor={[W - MX - 18, Y_ROW[1] - 6]}>
        <rect x={MX} y={Y_ROW[0] - 20} width={pW} height={Y_ROW[2] - Y_ROW[0] + 30} fill="transparent" />
        <Txt x={MX} y={Y_ROW[0]} fs={fitFs(wiersz1, pW, fs)} c={F.text} w={500}>
          <tspan fill={KOL.f1} fontWeight={700}>
            {glow1}
          </tspan>
          {reszta1}
        </Txt>
        <Txt x={MX} y={Y_ROW[1]} fs={fitFs(wiersz2, pW, fs)} c={F.text} w={500}>
          <tspan fill={KOL.f2} fontWeight={700}>
            {glow2}
          </tspan>
          {reszta2}
        </Txt>
        <Txt x={MX} y={Y_ROW[2]} fs={fitFs(wiersz3, pW, fs)} c={kol3} w={700}>
          {wiersz3}
        </Txt>
      </SvgPart>
    </g>
  );
}

/** Wiersz panelu: pogrubiony początek (do pierwszego „ = ”) i reszta. */
function splitRow(s: string): [string, string] {
  const i = s.indexOf(" = ");
  return i < 0 ? [s, ""] : [s.slice(0, i), s.slice(i)];
}

export default function DzwigniaScene() {
  const tryb = String(useSceneValue("tryb", "hustawka"));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 900);
  const opis: Record<string, string> = {
    belka: "Belka z odważnikami na osi obrotu",
    hustawka: "Huśtawka wagowa: córka i tata po dwóch stronach osi",
    lom: "Łom podważający głaz",
    taczka: "Taczka: oś koła, ładunek i rączki",
    przedramie: "Przedramię zginane przez biceps",
  };
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={opis[tryb] ?? opis.hustawka}>
      <style>{`
        .dz-btn { cursor: pointer; }
        .dz-btn:hover rect { fill-opacity: .26; }
      `}</style>
      <Dzwignia W={W} />
    </SvgStage>
  );
}
