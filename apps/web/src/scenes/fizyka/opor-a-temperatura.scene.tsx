/**
 * Opór a temperatura: metal i półprzewodnik (SVG, bez three.js) – fizyka kl. I LO, wymaganie fakultatywne
 * „rozróżnia metale i półprzewodniki; omawia zależność oporu od temperatury”. zespół: flo1
 *
 * Co pokazuje (trzy części, jedna pod drugą albo – na szerokim płótnie – układ z lewej, okienko z prawej, wykres pod spodem):
 *   1. Układ: próbka zanurzona w zlewce z olejem na podgrzewaczu (płyta ciepła powyżej 20 °C, chłodna poniżej),
 *      termometr i omomierz z wyświetlaczem.
 *   2. Okienko „od środka” (powiększenie umowne):
 *      metal – kratka jonów (różowe „+”) drgających z amplitudą ∝ √T (T w kelwinach) i 30 swobodnych elektronów.
 *        Liczba elektronów NIE zależy od temperatury. Omomierz przykłada małe napięcie, więc elektrony między
 *        zderzeniami przyspieszają w lewo (dryf), a przy zderzeniu (krótki pierścień wokół kropki) dostają nowy,
 *        przypadkowy kierunek i tracą dryf. Średni czas między zderzeniami τ ∝ 1/R (model Drudego): im cieplej, tym
 *        mocniej drgają jony, tym częstsze zderzenia, mniejszy dryf i większy opór. Czas w okienku jest umowny.
 *      półprzewodnik – kratka atomów krzemu (szare, obojętne) połączonych wiązaniami (podwójne kreski = para
 *        elektronów wiązania). Swobodnych elektronów i dziur jest mało; im cieplej, tym więcej wiązań „pęka”:
 *        powstaje para elektron–dziura (dziura: różowy pierścień z „+” w miejscu brakującego elektronu wiązania).
 *        Liczba par na rysunku umowna: od 1 przy −20 °C do 20 przy 120 °C, rośnie jak ln(1/R) – naprawdę przybywa
 *        ich znacznie szybciej (napis w okienku). Elektrony dryfują w lewo, dziury przeskakują po wiązaniach w prawo.
 *      Ruch trwa ok. 8 s po każdej zmianie, potem rysunek staje; przy ograniczeniu ruchu – stoi od razu.
 *   3. Wykres R(t) od −20 °C do 120 °C dla wybranego materiału (cała krzywa cienko, punkt bieżący z wartością).
 *
 * Model:
 *   metal (zwojnica z cienkiego drutu miedzianego): R(t) = 5,00 Ω · (1 + 0,0039 1/K · (t − 20 °C))
 *     → −20 °C: 4,22 Ω; 20 °C: 5,00 Ω; 80 °C: 6,17 Ω; 120 °C: 6,95 Ω,
 *   półprzewodnik (termistor NTC 10 kΩ w 25 °C, B = 3950 K): R(t) = 10 kΩ · exp(3950 K · (1/T − 1/298,15 K))
 *     → −20 °C: 105 kΩ; 0 °C: 33,6 kΩ; 20 °C: 12,5 kΩ; 50 °C: 3,59 kΩ; 80 °C: 1,27 kΩ; 100 °C: 698 Ω; 120 °C: 407 Ω.
 *
 * Elementy (id → YAML `parts`): "probka", "omomierz", "termometr", "elektrony", "wykres" (zawsze);
 *   "jony" (metal); "wiazania", "dziury" (półprzewodnik).
 *
 * Stan (`params` / `controls` / `state`):
 *   material     "metal" | "polprzewodnik"                     ("metal")
 *   temperatura  temperatura kąpieli i próbki w °C, −20…120      (20)
 * Wysokość sceny: 480 (viewBox), osadzenie najlepiej z `height: 480`.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { F, FONT, MONO, clamp, fmt, useElementSize, viewWidth } from "./svg-wspolne";
import { useOzywienie } from "./rozpad-jadra-wspolne";
import { usePetla } from "./laboratorium-obwodow-wspolne";

const H = 480;
const T_MIN = -20;
const T_MAX = 120;

type Mat = "metal" | "polprzewodnik";

const R_METAL = (t: number) => 5 * (1 + 0.0039 * (t - 20));
const R_NTC = (t: number) => 10000 * Math.exp(3950 * (1 / (t + 273.15) - 1 / 298.15));
const opor = (m: Mat, t: number) => (m === "metal" ? R_METAL(t) : R_NTC(t));

/** Odczyt omomierza po polsku. */
function omy(R: number, m: Mat): string {
  if (m === "metal") return `${fmt(R, 2)} Ω`;
  if (R >= 100000) return `${fmt(R / 1000, 0)} kΩ`;
  if (R >= 10000) return `${fmt(R / 1000, 1)} kΩ`;
  if (R >= 1000) return `${fmt(R / 1000, 2)} kΩ`;
  return `${fmt(R, 0)} Ω`;
}

/** Liczba par elektron–dziura na rysunku (umowna): 1 przy −20 °C, 20 przy 120 °C, rośnie jak ln(1/R). */
function liczbaPar(t: number) {
  const a = Math.log(R_NTC(T_MIN) / R_NTC(t));
  const b = Math.log(R_NTC(T_MIN) / R_NTC(T_MAX));
  return 1 + Math.round(19 * clamp(a / b, 0, 1));
}

/* ───────────────────────── okienko: kratka i symulacja ───────────────────────── */

const VB_W = 260; // wirtualne pudełko okienka
const VB_H = 100;
const COLS = 6;
const ROWS = 3;
const ATOMY = Array.from({ length: COLS * ROWS }, (_, k) => ({ x: 25 + (k % COLS) * 42, y: 18 + Math.floor(k / COLS) * 32 }));
interface Wiazanie {
  a: number;
  b: number;
  x: number;
  y: number;
  poziome: boolean;
}
const WIAZANIA: Wiazanie[] = (() => {
  const w: Wiazanie[] = [];
  for (let j = 0; j < ROWS; j++)
    for (let i = 0; i < COLS; i++) {
      const k = j * COLS + i;
      if (i < COLS - 1) w.push({ a: k, b: k + 1, x: (ATOMY[k]!.x + ATOMY[k + 1]!.x) / 2, y: ATOMY[k]!.y, poziome: true });
      if (j < ROWS - 1) w.push({ a: k, b: k + COLS, x: ATOMY[k]!.x, y: (ATOMY[k]!.y + ATOMY[k + COLS]!.y) / 2, poziome: false });
    }
  return w;
})();
/** sąsiednie wiązania (mają wspólny atom) */
const SASIEDZI = WIAZANIA.map((w, i) => WIAZANIA.map((v, j) => (j !== i && (v.a === w.a || v.a === w.b || v.b === w.a || v.b === w.b) ? j : -1)).filter((j) => j >= 0));
/** kolejność „pękania” wiązań (powtarzalna) */
const KOLEJNOSC = (() => {
  const r = seeded(4242);
  const idx = WIAZANIA.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [idx[i], idx[j]] = [idx[j]!, idx[i]!];
  }
  return idx;
})();

const DT = 1 / 120;
const V0 = 62; // prędkość ruchu chaotycznego, jedn./s (umowna)
const ACC = 64; // przyspieszenie od pola omomierza, jedn./s²
const TAU20 = 0.34; // średni czas między zderzeniami w 20 °C (umowny)
const N_EL = 30;

interface El {
  x: number;
  y: number;
  vx: number;
  vy: number;
  vd: number;
  wolny: number;
  blysk: number;
}
interface Para {
  el: El;
  wiaz: number;
  skok: number;
}
interface Sym {
  key: string;
  t: number;
  acc: number;
  rng: () => number;
  el: El[];
  pary: Para[];
}

const losCzas = (rng: () => number, tau: number) => -tau * Math.log(1 - rng() * 0.999);
function kierunek(e: El, rng: () => number) {
  const a = rng() * 2 * Math.PI;
  e.vx = V0 * Math.cos(a);
  e.vy = V0 * Math.sin(a);
}
function nowyEl(x: number, y: number, rng: () => number, tau: number): El {
  const e: El = { x, y, vx: 0, vy: 0, vd: 0, wolny: losCzas(rng, tau), blysk: 0 };
  kierunek(e, rng);
  return e;
}
function nowaSym(key: string, m: Mat, nPar: number): Sym {
  const rng = seeded(m === "metal" ? 31 : 57);
  const s: Sym = { key, t: 0, acc: 0, rng, el: [], pary: [] };
  if (m === "metal") for (let i = 0; i < N_EL; i++) s.el.push(nowyEl(rng() * VB_W, 4 + rng() * (VB_H - 8), rng, TAU20));
  else dopasujPary(s, nPar);
  return s;
}
function dopasujPary(s: Sym, n: number) {
  while (s.pary.length > n) s.pary.pop();
  let k = 0;
  while (s.pary.length < n && k < KOLEJNOSC.length) {
    const w = KOLEJNOSC[k++]!;
    if (s.pary.some((p) => p.wiaz === w)) continue;
    const wz = WIAZANIA[w]!;
    const e = nowyEl(wz.x + (wz.poziome ? 0 : 7), wz.y + (wz.poziome ? 7 : 0), s.rng, TAU20);
    s.pary.push({ el: e, wiaz: w, skok: losCzas(s.rng, 0.6) });
  }
}
function krokEl(e: El, tau: number, rng: () => number) {
  e.vd -= ACC * DT;
  e.x += (e.vx + e.vd) * DT;
  e.y += e.vy * DT;
  if (e.x < 0) e.x += VB_W;
  if (e.x > VB_W) e.x -= VB_W;
  if (e.y < 3) {
    e.y = 6 - e.y;
    e.vy = Math.abs(e.vy);
  }
  if (e.y > VB_H - 3) {
    e.y = 2 * (VB_H - 3) - e.y;
    e.vy = -Math.abs(e.vy);
  }
  e.blysk = Math.max(0, e.blysk - DT);
  e.wolny -= DT;
  if (e.wolny <= 0) {
    kierunek(e, rng);
    e.vd = 0;
    e.wolny = losCzas(rng, tau);
    e.blysk = 0.16;
  }
}
function krok(s: Sym, m: Mat, tau: number) {
  s.t += DT;
  if (m === "metal") {
    for (const e of s.el) krokEl(e, tau, s.rng);
    return;
  }
  for (const p of s.pary) {
    krokEl(p.el, TAU20, s.rng);
    p.skok -= DT;
    if (p.skok <= 0) {
      // dziura przeskakuje: elektron z sąsiedniego wiązania zajmuje puste miejsce (częściej w prawo – pole omomierza)
      const z = WIAZANIA[p.wiaz]!;
      const kand = SASIEDZI[p.wiaz]!.filter((j) => !s.pary.some((q) => q.wiaz === j));
      if (kand.length) {
        const wagi = kand.map((j) => (WIAZANIA[j]!.x > z.x + 1 ? 3 : 1));
        let r = s.rng() * wagi.reduce((a, b) => a + b, 0);
        let wyb = kand[0]!;
        for (let i = 0; i < kand.length; i++) {
          r -= wagi[i]!;
          if (r <= 0) {
            wyb = kand[i]!;
            break;
          }
        }
        p.wiaz = wyb;
      }
      p.skok = losCzas(s.rng, 0.6);
    }
  }
}

/* ───────────────────────── rysunek ───────────────────────── */

function Tx({ x, y, s = 14, c = F.text, w = 500, a = "start", f = FONT, children }: { x: number; y: number; s?: number; c?: string; w?: number; a?: "start" | "middle" | "end"; f?: string; children: ReactNode }) {
  return (
    <text x={x} y={y} fontSize={s} fill={c} fontWeight={w} textAnchor={a} fontFamily={f} style={{ fontVariantNumeric: "tabular-nums" }}>
      {children}
    </text>
  );
}

function mix(a: string, b: string, t: number) {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const k = clamp(t, 0, 1);
  const c = (s: number) => Math.round(((pa >> s) & 255) + (((pb >> s) & 255) - ((pa >> s) & 255)) * k);
  return `rgb(${c(16)},${c(8)},${c(0)})`;
}

export default function OporATemperatura() {
  const scene = useScene();
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 900);
  const motion = scene.motion > 0;

  const material: Mat = String(useSceneValue("material", "metal")) === "polprzewodnik" ? "polprzewodnik" : "metal";
  const tRaw = Number(useSceneValue("temperatura", 20));
  const temp = clamp(Number.isFinite(tRaw) ? tRaw : 20, T_MIN, T_MAX);
  const R = opor(material, temp);
  const nPar = liczbaPar(temp);
  const tau = (TAU20 * R_METAL(20)) / R_METAL(temp);

  // ── symulacja okienka ──
  const key = `${material}|${scene.step}`;
  const simRef = useRef<Sym | null>(null);
  if (simRef.current === null || simRef.current.key !== key) simRef.current = nowaSym(key, material, nPar);
  const [, setTick] = useState(0);
  useEffect(() => {
    const s = simRef.current;
    if (!s || material !== "polprzewodnik") return;
    dopasujPary(s, nPar);
    setTick((x) => x + 1);
  }, [nPar, key, material]);
  const ruch = useOzywienie(`${material}|${temp}|${scene.step}`, 8, motion);
  usePetla(ruch, (dt) => {
    const s = simRef.current;
    if (!s) return;
    s.acc += dt;
    let n = 0;
    while (s.acc >= DT && n < 12) {
      krok(s, material, tau);
      s.acc -= DT;
      n++;
    }
    if (n >= 12) s.acc = 0;
    setTick((x) => (x + 1) % 1_000_000);
  });
  const sim = simRef.current;

  // ── układ ──
  const narrow = W < 600;
  const L = narrow
    ? {
        ohm: { x: W - 144, y: 14, w: 128, h: 64 },
        bxC: 82,
        bTop: 74,
        bBot: 160,
        bHalf: 50,
        grz: [162, 174] as const,
        term: { x: 42, top: 60, bot: 152 },
        okno: { x: 12, y: 184, w: W - 24, h: 176 },
        wyk: { x0: 58, x1: W - 20, y0: 392, y1: 448, tytul: 382 },
      }
    : (() => {
        const sx1 = Math.round(W * 0.4);
        const bxC = Math.max(112, Math.round((16 + sx1) / 2));
        return {
          ohm: { x: 16, y: 14, w: 150, h: 72 },
          bxC,
          bTop: 132,
          bBot: 256,
          bHalf: 64,
          grz: [258, 272] as const,
          term: { x: bxC + 44, top: 116, bot: 246 },
          okno: { x: sx1 + 12, y: 14, w: W - 16 - (sx1 + 12), h: 266 },
          wyk: { x0: 66, x1: W - 28, y0: 330, y1: 444, tytul: 316 },
        };
      })();

  // ── próbka i przewody ──
  const sY = narrow ? 124 : 204; // środek próbki
  const sX = narrow ? L.bxC + 14 : L.bxC - 8;
  const koncowki: [number, number] = material === "metal" ? [sX - 30, sX + 30] : [sX - 6, sX + 6];
  let przewody: string[];
  if (narrow) {
    const yA = 30;
    const yB = 50;
    przewody = [
      `M${L.ohm.x},${yA} L${koncowki[0]},${yA} L${koncowki[0]},${sY}`,
      `M${L.ohm.x},${yB} L${koncowki[1]},${yB} L${koncowki[1]},${sY}`,
    ];
  } else {
    const yP = 112;
    const s1 = L.ohm.x + 44;
    const s2 = L.ohm.x + 106;
    przewody = [`M${s1},${L.ohm.y + L.ohm.h} L${s1},${yP} L${koncowki[0]},${yP} L${koncowki[0]},${sY}`, `M${s2},${L.ohm.y + L.ohm.h} L${s2},${yP - 8} L${koncowki[1]},${yP - 8} L${koncowki[1]},${sY}`];
  }

  const grzKol = temp >= 20 ? mix("#33324c", F.hot, ((temp - 20) / 100) * 0.85) : mix("#33324c", F.cold, ((20 - temp) / 40) * 0.8);

  // ── okienko ──
  const ok = L.okno;
  const inX = ok.x + 10;
  const inY = ok.y + 30;
  const inW = ok.w - 20;
  const inH = ok.h - 30 - 44;
  const sc = Math.min(inW / VB_W, inH / VB_H);
  const ox = inX + (inW - VB_W * sc) / 2;
  const oy = inY + (inH - VB_H * sc) / 2;
  const X = (x: number) => ox + x * sc;
  const Y = (y: number) => oy + y * sc;
  const TK = temp + 273.15;
  const amp = 2.4 * Math.sqrt(TK / 293.15);
  const tSim = sim?.t ?? 0;
  const fazy = seeded(9);

  // ── wykres ──
  const wk = L.wyk;
  const yMax = material === "metal" ? 8 : 120000;
  const yTicks = material === "metal" ? [0, 2, 4, 6, 8] : [0, 40000, 80000, 120000];
  const GX = (t: number) => wk.x0 + ((t - T_MIN) / (T_MAX - T_MIN)) * (wk.x1 - wk.x0);
  const GY = (r: number) => wk.y1 - (clamp(r, 0, yMax) / yMax) * (wk.y1 - wk.y0);
  let krzywa = "";
  for (let i = 0; i <= 140; i++) {
    const t = T_MIN + i;
    krzywa += `${i ? "L" : "M"}${GX(t).toFixed(1)},${GY(opor(material, t)).toFixed(1)} `;
  }
  const px = GX(temp);
  const py = GY(R);
  const etykietaPunktu = omy(R, material);
  const etX = px > (wk.x0 + wk.x1) / 2 ? px - 10 : px + 10;
  const etA = px > (wk.x0 + wk.x1) / 2 ? "end" : "start";

  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={material === "metal" ? "Opór zwojnicy z drutu miedzianego rośnie, gdy rośnie temperatura" : "Opór termistora, czyli półprzewodnika, maleje, gdy rośnie temperatura"}
    >
      {/* ── zlewka, podgrzewacz, próbka ── */}
      <g pointerEvents="none">
        <rect x={L.bxC - L.bHalf - 14} y={L.grz[0]} width={2 * L.bHalf + 28} height={L.grz[1] - L.grz[0]} rx={3} fill={grzKol} stroke={F.dim} strokeWidth={1} />
        <rect x={L.bxC - L.bHalf + 2} y={L.bTop + 16} width={2 * L.bHalf - 4} height={L.bBot - L.bTop - 18} fill="#e0b85a" fillOpacity={0.14} />
        <path d={`M${L.bxC - L.bHalf},${L.bTop} L${L.bxC - L.bHalf},${L.bBot} L${L.bxC + L.bHalf},${L.bBot} L${L.bxC + L.bHalf},${L.bTop}`} fill="none" stroke={F.muted} strokeWidth={1.6} />
        {!narrow && (
          <Tx x={L.bxC + L.bHalf - 8} y={L.bBot - 8} s={13} c={F.dim} a="end">
            olej
          </Tx>
        )}
      </g>

      <SvgPart id="probka" anchor={[sX + (material === "metal" ? 0 : 22), sY + (material === "metal" ? 30 : 24)]}>
        {przewody.map((d, i) => (
          <path key={i} d={d} fill="none" stroke={i === 0 ? F.plus : F.dim} strokeWidth={2} strokeLinejoin="round" />
        ))}
        {material === "metal" ? (
          <g>
            {Array.from({ length: 9 }, (_, i) => (
              <ellipse key={i} cx={sX - 24 + i * 6} cy={sY} rx={4} ry={narrow ? 12 : 15} fill="none" stroke={F.copper} strokeWidth={2.2} />
            ))}
            <line x1={koncowki[0]} y1={sY} x2={sX - 24} y2={sY} stroke={F.copper} strokeWidth={2.2} />
            <line x1={sX + 24} y1={sY} x2={koncowki[1]} y2={sY} stroke={F.copper} strokeWidth={2.2} />
          </g>
        ) : (
          <g>
            <line x1={koncowki[0]} y1={sY - 20} x2={koncowki[0]} y2={sY} stroke={F.metal} strokeWidth={1.4} />
            <line x1={koncowki[1]} y1={sY - 20} x2={koncowki[1]} y2={sY} stroke={F.metal} strokeWidth={1.4} />
            <ellipse cx={sX} cy={sY + 4} rx={10} ry={8} fill="#3a2f2a" stroke={F.muted} strokeWidth={1.2} />
          </g>
        )}
        <rect x={sX - 36} y={sY - 22} width={72} height={44} fill="transparent" />
      </SvgPart>

      {/* ── termometr ── */}
      <SvgPart id="termometr" anchor={[L.term.x + 18, L.term.top + 14]}>
        <rect x={L.term.x - 4} y={L.term.top} width={8} height={L.term.bot - L.term.top} rx={4} fill="#1f1e36" stroke={F.muted} strokeWidth={1} />
        <circle cx={L.term.x} cy={L.term.bot} r={7} fill={F.plus} />
        {(() => {
          const h = ((temp + 30) / 160) * (L.term.bot - L.term.top - 10);
          return <rect x={L.term.x - 2} y={L.term.bot - 4 - h} width={4} height={h + 2} fill={F.plus} />;
        })()}
        <Tx x={L.term.x} y={L.term.top - 7} s={13} a="middle" w={600} c={temp > 20 ? F.hot : temp < 20 ? F.cold : F.text}>{`${Math.round(temp)} °C`}</Tx>
      </SvgPart>

      {/* ── omomierz ── */}
      <SvgPart id="omomierz" anchor={[L.ohm.x + L.ohm.w - 4, L.ohm.y + 4]}>
        <rect x={L.ohm.x} y={L.ohm.y} width={L.ohm.w} height={L.ohm.h} rx={10} fill="#232238" stroke={F.dim} strokeWidth={1.4} />
        <rect x={L.ohm.x + 10} y={L.ohm.y + 9} width={L.ohm.w - 20} height={narrow ? 34 : 38} rx={5} fill="#0b0f0a" stroke={F.line} />
        <Tx x={L.ohm.x + L.ohm.w - 18} y={L.ohm.y + (narrow ? 33 : 36)} s={narrow ? 20 : 22} a="end" f={MONO} w={600} c={F.accent}>
          {omy(R, material)}
        </Tx>
        <Tx x={L.ohm.x + 12} y={L.ohm.y + L.ohm.h - 8} s={13} c={F.muted}>
          omomierz
        </Tx>
      </SvgPart>

      {/* ── okienko „od środka” ── */}
      <g pointerEvents="none">
        <rect x={ok.x} y={ok.y} width={ok.w} height={ok.h} rx={12} fill={F.panel} stroke={F.line} strokeWidth={1.2} />
        <Tx x={ok.x + 12} y={ok.y + 20} s={13} c={F.muted} w={600}>
          {narrow ? "od środka (powiększenie umowne)" : material === "metal" ? "od środka: miedź (powiększenie umowne)" : "od środka: krzem (powiększenie umowne)"}
        </Tx>
        <Tx x={ok.x + 12} y={ok.y + ok.h - 26} s={13} c={material === "metal" ? F.minus : F.text} w={600}>
          {material === "metal"
            ? narrow
              ? "30 elektronów – w każdej temperaturze"
              : "30 swobodnych elektronów – tyle samo w każdej temperaturze"
            : `${nPar} ${nPar === 1 ? "para" : nPar % 10 >= 2 && nPar % 10 <= 4 && (nPar < 12 || nPar > 14) ? "pary" : "par"} elektron–dziura`}
        </Tx>
        <Tx x={ok.x + 12} y={ok.y + ok.h - 9} s={13} c={F.dim}>
          {material === "metal"
            ? narrow
              ? "im cieplej, tym częstsze zderzenia z jonami"
              : "im cieplej, tym mocniej drgają jony i tym częstsze są zderzenia"
            : narrow
              ? "liczba umowna – naprawdę rośnie szybciej"
              : "liczba kropek umowna – naprawdę przybywa ich znacznie szybciej"}
        </Tx>
      </g>

      {material === "metal" ? (
        <SvgPart id="jony" anchor={[X(ATOMY[COLS - 1]!.x) + 4, Y(ATOMY[COLS - 1]!.y) - 10 * sc]}>
          {ATOMY.map((a, i) => {
            const f1 = fazy() * 6.28;
            const f2 = fazy() * 6.28;
            const w1 = 13 + fazy() * 5;
            const w2 = 13 + fazy() * 5;
            const x = X(a.x + amp * Math.sin(w1 * tSim + f1));
            const y = Y(a.y + amp * Math.cos(w2 * tSim + f2));
            const r = 7 * sc;
            return (
              <g key={i}>
                <circle cx={x} cy={y} r={r} fill={F.plus} fillOpacity={0.85} />
                <line x1={x - r * 0.5} y1={y} x2={x + r * 0.5} y2={y} stroke={F.ink} strokeWidth={1.6} />
                <line x1={x} y1={y - r * 0.5} x2={x} y2={y + r * 0.5} stroke={F.ink} strokeWidth={1.6} />
              </g>
            );
          })}
        </SvgPart>
      ) : (
        <SvgPart id="wiazania" anchor={[X(ATOMY[0]!.x) - 2, Y(ATOMY[0]!.y) - 10 * sc]}>
          {WIAZANIA.map((w, i) => {
            const zlamane = sim?.pary.some((p) => p.wiaz === i) ?? false;
            const A = ATOMY[w.a]!;
            const B = ATOMY[w.b]!;
            const o = 2.2;
            const linia = (d: number) =>
              w.poziome ? (
                <line x1={X(A.x + 7)} y1={Y(A.y + d)} x2={X(B.x - 7)} y2={Y(B.y + d)} stroke={F.metal} strokeOpacity={0.55} strokeWidth={1.3} />
              ) : (
                <line x1={X(A.x + d)} y1={Y(A.y + 7)} x2={X(B.x + d)} y2={Y(B.y - 7)} stroke={F.metal} strokeOpacity={0.55} strokeWidth={1.3} />
              );
            return (
              <g key={i}>
                {linia(-o)}
                {!zlamane && linia(o)}
              </g>
            );
          })}
          {ATOMY.map((a, i) => (
            <circle key={i} cx={X(a.x)} cy={Y(a.y)} r={7 * sc} fill="#4b4966" stroke={F.dim} strokeWidth={1} />
          ))}
        </SvgPart>
      )}

      {material === "polprzewodnik" && (
        <SvgPart id="dziury" anchor={[X(VB_W) - 6, Y(VB_H) + 2]}>
          {(sim?.pary ?? []).map((p, i) => {
            const w = WIAZANIA[p.wiaz]!;
            const r = 5 * sc;
            const x = X(w.x);
            const y = Y(w.y);
            return (
              <g key={i}>
                <circle cx={x} cy={y} r={r} fill={F.ink} stroke={F.plus} strokeWidth={1.8} />
                <line x1={x - r * 0.5} y1={y} x2={x + r * 0.5} y2={y} stroke={F.plus} strokeWidth={1.4} />
                <line x1={x} y1={y - r * 0.5} x2={x} y2={y + r * 0.5} stroke={F.plus} strokeWidth={1.4} />
              </g>
            );
          })}
        </SvgPart>
      )}

      <SvgPart id="elektrony" anchor={[X(VB_W * 0.5), Y(VB_H) + 2]}>
        {(material === "metal" ? sim?.el ?? [] : (sim?.pary ?? []).map((p) => p.el)).map((e, i) => (
          <g key={i}>
            {e.blysk > 0 && <circle cx={X(e.x)} cy={Y(e.y)} r={(3 + 5 * (1 - e.blysk / 0.16)) * sc} fill="none" stroke={F.minus} strokeOpacity={e.blysk / 0.16} strokeWidth={1.2} />}
            <circle cx={X(e.x)} cy={Y(e.y)} r={Math.max(2.6, 2.8 * sc)} fill={F.minus} />
          </g>
        ))}
      </SvgPart>

      {/* ── wykres R(t) ── */}
      <SvgPart id="wykres" anchor={[wk.x1 - 8, wk.y0 + 8]}>
        <Tx x={wk.x0 - 46} y={wk.tytul} s={13} c={F.muted} w={600}>
          {material === "metal" ? "opór R [Ω]" : "opór R [kΩ]"}
        </Tx>
        <Tx x={wk.x1} y={wk.tytul} s={13} a="end" w={700} c={F.accent}>
          {material === "metal" ? "opór rośnie z temperaturą" : "opór maleje z temperaturą"}
        </Tx>
        {yTicks.map((v) => (
          <g key={v}>
            <line x1={wk.x0} y1={GY(v)} x2={wk.x1} y2={GY(v)} stroke={F.line} strokeWidth={v === 0 ? 1.4 : 1} />
            <Tx x={wk.x0 - 8} y={GY(v) + 4.5} s={13} a="end" c={F.muted}>
              {material === "metal" ? String(v) : String(v / 1000)}
            </Tx>
          </g>
        ))}
        {[-20, 0, 20, 40, 60, 80, 100, 120].map((t) => (
          <g key={t}>
            <line x1={GX(t)} y1={wk.y1} x2={GX(t)} y2={wk.y1 + 5} stroke={F.dim} strokeWidth={1.2} />
            {(!narrow || t % 40 === 0 || t === -20) && (
              <Tx x={GX(t)} y={wk.y1 + 20} s={13} a={t === 120 ? "end" : "middle"} c={F.muted}>
                {t === 120 ? "120 °C" : t < 0 ? `−${-t}` : String(t)}
              </Tx>
            )}
          </g>
        ))}
        <line x1={wk.x0} y1={wk.y0 - 4} x2={wk.x0} y2={wk.y1} stroke={F.dim} strokeWidth={1.4} />
        <path d={krzywa} fill="none" stroke={material === "metal" ? F.copper : F.violet} strokeWidth={2} strokeLinejoin="round" />
        <line x1={px} y1={py} x2={px} y2={wk.y1} stroke={F.accent} strokeOpacity={0.5} strokeDasharray="3 3" strokeWidth={1.2} />
        <circle cx={px} cy={py} r={5.5} fill={F.accent} stroke={F.ink} strokeWidth={1.5} />
        <Tx x={etX} y={Math.max(wk.y0 + 10, py - 9)} s={13} a={etA} w={700} c={F.accent}>
          {etykietaPunktu}
        </Tx>
        <rect x={wk.x0} y={wk.y0 - 6} width={wk.x1 - wk.x0} height={wk.y1 - wk.y0 + 6} fill="transparent" />
      </SvgPart>
    </SvgStage>
  );
}
