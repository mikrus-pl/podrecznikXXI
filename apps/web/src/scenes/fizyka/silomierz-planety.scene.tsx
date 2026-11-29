/**
 * Siłomierz sprężynowy i waga szalkowa: jak mierzymy siłę, masa a ciężar (SVG, bez three.js).
 * Fizyka kl. VIII SP: t-3-3 (siłomierz) i t-3-4 (masa a ciężar).
 *
 * Na statywie wisi siłomierz: uchwyt, przezroczysta obudowa ze skalą w niutonach, sprężyna, wskazówka na końcu
 * sprężyny i haczyk z ciężarkiem. Wydłużenie sprężyny jest proporcjonalne do siły (skala równomierna):
 * siła F = m · g przesuwa wskazówkę o F · (L / zakres). Po każdej zmianie ciężarek przez chwilę drga i staje
 * (tłumione drgania, potem spoczynek; przy ograniczeniu ruchu – od razu stan końcowy).
 * Przeciążenie: gdy F > zakres, wskazówka opiera się o ogranicznik pod skalą, a sprężyna rozciąga się trwale –
 * po zdjęciu ciężarka wskazówka nie wraca do zera. Trwałe przesunięcie zera w modelu (umowne): 0,16 · (Fmax − zakres),
 * np. 10 N na siłomierzu 5 N → 0,8 N. Przycisk „nowy siłomierz” w scenie wymienia przyrząd.
 *
 * Prawa część rysunku (`widok`):
 *   "lupa" – skala w powiększeniu ×3 wokół wskazówki, tak jak widzi ją oko (przy oko ≠ 0 wskazówka wydaje się
 *            przesunięta – błąd paralaksy),
 *   "bok"  – widok z boku: skala, wskazówka odstająca od skali, oko na wysokości z suwaka `oko` i linia wzroku
 *            przez koniec wskazówki aż do skali. Odstęp wskazówki od skali i odległość oka są umowne (powiększone):
 *            błąd odczytu = 0,08 N na każdy centymetr różnicy wysokości oka i wskazówki (przy skali 2 cm/N),
 *   "wykres" – wydłużenie sprężyny (cm) w zależności od siły (N): prosta przez zero, punkt bieżącego pomiaru
 *            (siła sprężystości, wydłużenie); uszkodzona sprężyna daje punkt poza prostą,
 *   "waga" – waga szalkowa z takim samym ciężarkiem na lewej szalce i odważnikami na prawej: równoważy masą,
 *            więc wskazanie nie zależy od planety (obie szalki przyciągane są jednakowo),
 *   "brak" – nic.
 *
 * Elementy (id → YAML `parts`):
 *   budowa: true  – "uchwyt", "skala", "sprezyna", "wskazowka", "haczyk"; budowa: false – "silomierz" (cały przyrząd);
 *   zawsze "ciezarek", "odczyt" (napisy u góry po prawej), "statyw";
 *   "wydluzenie" (wymiar wydłużenia, gdy `wydluzenie`), "sila-ciezkosci", "sila-sprezystosci" (strzałki, gdy `sily`),
 *   "lupa" (widok "lupa"), "oko", "linia-wzroku" (widok "bok"), "wykres" (widok "wykres"),
 *   "waga", "ciezarek-na-wadze", "odwazniki" (widok "waga").
 *
 * Stan (`params` / `controls` / `state`):
 *   masa (kg, 0,3) – masa ciężarka, 0,1–1,
 *   planeta ("ziemia") – "ziemia" (g = 10 N/kg, jak w lekcji), "ksiezyc" (1,6), "mars" (3,7), "jowisz" (25),
 *   zawies (true) – ciężarek wisi na haczyku (false – stoi na podłodze),
 *   zakres (N, 5), dzialka (N, 0,2), co (N, 1) – co ile podpisane liczby; L = 140 px skali = 10 cm przy 5 N (2 cm na 1 N),
 *   widok ("lupa" | "bok" | "wykres" | "waga" | "brak"), oko (cm, 0; −6…6, + = oko wyżej niż wskazówka),
 *   sily (false) – strzałki: ciężkości (fioletowa, działa na odległość) i sprężystości (żółta, kontaktowa),
 *   sprezystosc (true) – czy rysować też strzałkę siły sprężystości, skalaSil (px na 1 N, 7),
 *   wydluzenie (false) – wymiar wydłużenia sprężyny w centymetrach,
 *   budowa (true) – osobne części siłomierza do klikania,
 *   przeciazenie (N, 0) – największa siła, jaka wcześniej działała na sprężynę (krok „po zdjęciu ciężarka”).
 */
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { F, FONT, clamp, fmt, liczba, useElementSize, viewWidth } from "./svg-wspolne";

const H = 440;
const GY = 436; // podłoga
const SX = 92; // środek obudowy siłomierza
const AX = SX - 7; // oś: uchwyt, sprężyna, wskazówka, haczyk, ciężarek
const TUBE_TOP = 30;
const SPR_TOP = 36;
const Y0 = 64; // kreska 0 N
const L = 140; // długość skali (0 → zakres), przy 5 N: 10 cm, czyli 14 px na 1 cm
const PX_CM_5N = L / 10;
const TUBE_BOT = Y0 + L + 10;
const ROD = TUBE_BOT - Y0 + 8; // wskazówka → haczyk
const STOP = 6; // ogranicznik: tyle px za końcem skali
const RX0 = SX + 64; // początek prawej części rysunku

/** Odstęp wskazówki od skali i odległość oka w widoku z boku (umowne): błąd = Δ · GAP / (EYE − GAP) = 0,16 · Δ. */
const GAP = 20;
const EYE = 145;

const C_FG = F.violet; // siła działająca na odległość (ciężkość)
const C_FS = F.light; // siła kontaktowa (sprężystość)
const C_WARN = F.plus;

interface Planeta {
  nazwa: string;
  g: number;
  kolor: string;
}
const PLANETY: Record<string, Planeta> = {
  ziemia: { nazwa: "Ziemia", g: 10, kolor: "#6f9fd8" },
  ksiezyc: { nazwa: "Księżyc", g: 1.6, kolor: "#b9b8c6" },
  mars: { nazwa: "Mars", g: 3.7, kolor: "#c98762" },
  jowisz: { nazwa: "Jowisz", g: 25, kolor: "#d2b48f" },
};

/** Liczba po polsku bez zbędnych zer (do `d` miejsc po przecinku). */
const num = (v: number, d = 2) => liczba(Math.abs(v) < 1e-9 ? 0 : v, d);

/* ───────────────────────── ruch wskazówki: tłumione drgania po zmianie ───────────────────────── */

function useSpringy(target: number, enabled: boolean, eps: number): number {
  const [x, setX] = useState(target);
  const st = useRef({ x: target, v: 0 });
  useEffect(() => {
    if (!enabled) {
      st.current = { x: target, v: 0 };
      setX(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    let last = t0;
    const w = 8.5; // rad/s
    const z = 0.2;
    const tick = (now: number) => {
      const dt = Math.min(0.033, Math.max(0, now - last) / 1000);
      last = now;
      const s = st.current;
      const a = -w * w * (s.x - target) - 2 * z * w * s.v;
      s.v += a * dt;
      s.x += s.v * dt;
      const done = (Math.abs(s.x - target) < eps && Math.abs(s.v) < eps * 4) || now - t0 > 5000;
      if (done) {
        s.x = target;
        s.v = 0;
      }
      setX(s.x);
      if (!done) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, enabled, eps]);
  return enabled ? x : target;
}

/* ───────────────────────── drobne kształty ───────────────────────── */

function Arrow({ x, y, len, color, up }: { x: number; y: number; len: number; color: string; up?: boolean }) {
  const s = up ? -1 : 1;
  if (len < 1.5) return <circle cx={x} cy={y} r={3} fill={color} />;
  const head = Math.min(11, len * 0.5);
  const ty = y + s * len;
  const by = ty - s * head;
  return (
    <g>
      <line x1={x} y1={y} x2={x} y2={by} stroke={color} strokeWidth={4} strokeLinecap="round" />
      <path d={`M${x},${ty} L${x - 6.5},${by} L${x + 6.5},${by} Z`} fill={color} />
      <circle cx={x} cy={y} r={3.2} fill={F.ink} stroke={color} strokeWidth={2} />
    </g>
  );
}

/** Ciężarek: walec z uszkiem; (x, top) – środek uszka u góry. Zwraca też wysokość. */
/** Szerokość metalowego walca o masie m (kg) – ta sama dla ciężarka i odważników (podobna gęstość). */
const szer = (m: number) => 6 + 26 * Math.cbrt(m);
function wymiaryCiezarka(m: number) {
  const w = szer(m);
  return { w, h: Math.min(40, w * 1.15) };
}
function Ciezarek({ x, top, m }: { x: number; top: number; m: number }) {
  const { w, h } = wymiaryCiezarka(m);
  const y = top + 8;
  return (
    <g>
      <circle cx={x} cy={top + 3} r={4} fill="none" stroke={F.metal} strokeWidth={2} />
      <rect x={x - w / 2} y={y} width={w} height={h} rx={4} fill="#5b607e" stroke={F.metal} strokeWidth={1.6} />
      <rect x={x - w / 2 + 3} y={y + 3} width={4} height={h - 6} rx={2} fill="#ffffff" fillOpacity={0.18} />
    </g>
  );
}

function Odwaznik({ x, bottom, g }: { x: number; bottom: number; g: number }) {
  const w = szer(g / 1000);
  const h = w * 1.1;
  return (
    <g>
      <rect x={x - w / 2} y={bottom - h} width={w} height={h} rx={3} fill="#8c8466" stroke="#d8cfa6" strokeWidth={1.3} />
      <rect x={x - w * 0.16} y={bottom - h - w * 0.28} width={w * 0.32} height={w * 0.3} rx={2} fill="#8c8466" stroke="#d8cfa6" strokeWidth={1.2} />
    </g>
  );
}

/** Odważniki z kompletu, które razem dają masę m (zachłannie z 1 kg, 500 g, 200 g, 200 g, 100 g, 50 g, 20 g, 20 g, 10 g). */
function odwazniki(gramy: number): number[] {
  const set = [1000, 500, 200, 200, 100, 50, 20, 20, 10];
  let r = Math.round(gramy);
  const out: number[] = [];
  for (const g of set) {
    if (g <= r + 0.5) {
      out.push(g);
      r -= g;
    }
  }
  return out;
}

function Eye({ x, y, lookX, lookY }: { x: number; y: number; lookX: number; lookY: number }) {
  const a = (Math.atan2(lookY - y, lookX - x) * 180) / Math.PI;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <path d="M-4,0 Q10,-13 24,0 Q10,13 -4,0 Z" fill={F.ink} stroke={F.text} strokeWidth={2} />
      <circle cx={13} cy={0} r={5.5} fill={F.text} />
      <circle cx={14.5} cy={0} r={2.4} fill={F.ink} />
    </g>
  );
}

function Spring({ x, y1, y2, damaged }: { x: number; y1: number; y2: number; damaged: boolean }) {
  const n = 22; // odcinki zygzaka
  const lead = 3;
  const a = y1 + lead;
  const b = y2 - lead;
  // uszkodzona sprężyna: dolna część rozciągnięta na stałe (zwoje rzadsze)
  const wts = Array.from({ length: n }, (_, i) => (damaged && i >= n * 0.55 ? 2 : 1));
  const sum = wts.reduce((s, v) => s + v, 0);
  let y = a;
  let d = `M${x},${y1} L${x},${a}`;
  for (let i = 0; i < n; i++) {
    y += ((b - a) * wts[i]!) / sum;
    const side = i === n - 1 ? 0 : i % 2 === 0 ? 1 : -1;
    d += ` L${x + side * 9},${y}`;
  }
  d += ` L${x},${y2}`;
  return <path d={d} fill="none" stroke={F.metal} strokeWidth={2} strokeLinejoin="round" />;
}

function Txt({ x, y, children, fs = 15, w = 500, c = F.text, a = "start" }: { x: number; y: number; children: ReactNode; fs?: number; w?: number; c?: string; a?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} fontSize={fs} fontWeight={w} fill={c} textAnchor={a} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
      {children}
    </text>
  );
}

/** F z indeksem dolnym. */
function Fx({ i }: { i: string }) {
  return (
    <>
      F
      <tspan dy={4} fontSize="0.72em">
        {i}
      </tspan>
      <tspan dy={-4}> </tspan>
    </>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function SilomierzPlanety() {
  const scene = useScene();
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 380, 900);
  const motion = scene.motion > 0;

  const masa = clamp(Number(useSceneValue("masa", 0.3)) || 0.1, 0.02, 1.5);
  const planeta = PLANETY[String(useSceneValue("planeta", "ziemia"))] ?? PLANETY.ziemia!;
  const zawies = !!useSceneValue("zawies", true);
  const zakres = Math.max(0.5, Number(useSceneValue("zakres", 5)) || 5);
  const dzialka = Math.max(0.01, Number(useSceneValue("dzialka", 0.2)) || 0.2);
  const co = Math.max(dzialka, Number(useSceneValue("co", 1)) || 1);
  const widok = String(useSceneValue("widok", "lupa"));
  const oko = clamp(Number(useSceneValue("oko", 0)) || 0, -8, 8);
  const sily = !!useSceneValue("sily", false);
  const pokazFs = !!useSceneValue("sprezystosc", true);
  const skalaSil = Math.max(0.5, Number(useSceneValue("skalaSil", 7)) || 7);
  const wydl = !!useSceneValue("wydluzenie", false);
  const budowa = !!useSceneValue("budowa", true);
  const przec0 = Math.max(0, Number(useSceneValue("przeciazenie", 0)) || 0);

  const pxN = L / zakres;
  const Fg = masa * planeta.g; // ciężar ciężarka
  const Fh = zawies ? Fg : 0; // siła rozciągająca sprężynę

  // pamięć przeciążenia: największa siła od wejścia w krok (albo od wymiany siłomierza)
  const resetKey = `${scene.step}|${zakres}|${przec0}`;
  const [mem, setMem] = useState({ key: resetKey, maxF: Math.max(przec0, Fh) });
  if (mem.key !== resetKey) setMem({ key: resetKey, maxF: Math.max(przec0, Fh) });
  const maxF = mem.key === resetKey ? mem.maxF : Math.max(przec0, Fh);
  useEffect(() => {
    if (Fh > maxF) setMem((s) => ({ ...s, maxF: Math.max(s.maxF, Fh) }));
  }, [Fh, maxF]);
  const set = maxF > zakres + 1e-9 ? Math.min(0.3 * zakres, 0.16 * (maxF - zakres)) : 0; // trwałe przesunięcie zera (N)
  const uszk = set > 1e-9;
  const poza = Fh > zakres + 1e-9;
  const stopN = zakres + STOP / pxN;
  const celN = Math.min(Fh + set, stopN);
  const posN = useSpringy(celN, motion, zakres * 0.0015);
  const yp = Y0 + posN * pxN; // wskazówka
  const hookY = yp + ROD; // góra haczyka
  const wskazanie = Math.min(Fh + set, zakres); // to, co pokazuje (przy przeciążeniu – koniec skali)

  // podziałka
  const nT = Math.round(zakres / dzialka);
  const perMajor = Math.max(1, Math.round(co / dzialka));
  const ticks = Array.from({ length: nT + 1 }, (_, i) => ({
    i,
    v: i * dzialka,
    major: i % perMajor === 0,
    mid: perMajor % 2 === 0 && i % (perMajor / 2) === 0,
  }));

  const RW = W - 12 - RX0;
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const cie = wymiaryCiezarka(masa);
  const ciezTop = hookY + 14; // uszko ciężarka
  const ciezC = ciezTop + 8 + cie.h / 2;

  /* ───── siłomierz ───── */
  const uchwyt = (
    <g>
      <line x1={AX} y1={10} x2={AX} y2={16} stroke={F.metal} strokeWidth={2.5} />
      <circle cx={AX} cy={22} r={6.5} fill="none" stroke={F.metal} strokeWidth={2.6} />
      <line x1={AX} y1={28.5} x2={AX} y2={TUBE_TOP} stroke={F.metal} strokeWidth={2.6} />
    </g>
  );
  const obudowa = (
    <g>
      <rect x={SX - 22} y={TUBE_TOP} width={44} height={TUBE_BOT - TUBE_TOP} rx={8} fill="#ffffff" fillOpacity={0.05} stroke={F.muted} strokeOpacity={0.7} strokeWidth={1.6} />
      {ticks.map((t) => {
        const y = Y0 + t.v * pxN;
        const len = t.major ? 14 : t.mid ? 10 : 6;
        return <line key={t.i} x1={SX + 22 - len} y1={y} x2={SX + 22} y2={y} stroke={F.text} strokeOpacity={t.major ? 0.95 : 0.7} strokeWidth={t.major ? 1.6 : 1.1} />;
      })}
      {ticks
        .filter((t) => t.major)
        .map((t) => (
          <Txt key={t.i} x={SX + 28} y={Y0 + t.v * pxN + 5} fs={15} w={600}>
            {num(t.v)}
          </Txt>
        ))}
      <Txt x={SX + 28} y={Y0 - 14} fs={14} c={F.muted}>
        N
      </Txt>
    </g>
  );
  const sprezyna = <Spring x={AX} y1={SPR_TOP} y2={yp} damaged={uszk} />;
  const wskazowka = (
    <g>
      <line x1={AX - 12} y1={yp} x2={SX + 22} y2={yp} stroke={F.accent} strokeWidth={3} strokeLinecap="round" />
      <path d={`M${SX + 22},${yp} L${SX + 14},${yp - 5} L${SX + 14},${yp + 5} Z`} fill={F.accent} />
    </g>
  );
  const haczyk = (
    <g>
      <line x1={AX} y1={yp} x2={AX} y2={hookY + 4} stroke={F.metal} strokeWidth={2.4} />
      <path d={`M${AX},${hookY + 2} L${AX},${hookY + 9} A5,5 0 1 1 ${AX - 9},${hookY + 8}`} fill="none" stroke={F.metal} strokeWidth={2.4} strokeLinecap="round" />
    </g>
  );

  const silomierz = budowa ? (
    <>
      <SvgPart id="uchwyt" anchor={[AX + 34, 20]}>
        {uchwyt}
      </SvgPart>
      <SvgPart id="skala" anchor={[SX + 52, TUBE_BOT + 16]}>
        {obudowa}
      </SvgPart>
      <SvgPart id="sprezyna" anchor={[AX - 40, 42]}>
        {sprezyna}
      </SvgPart>
      <SvgPart id="wskazowka" anchor={[SX + 62, yp - 20]}>
        {wskazowka}
      </SvgPart>
      <SvgPart id="haczyk" anchor={[AX - 34, hookY - 22]}>
        {haczyk}
      </SvgPart>
    </>
  ) : (
    <SvgPart id="silomierz" anchor={[AX - 34, Y0 + 20]}>
      {uchwyt}
      {obudowa}
      {sprezyna}
      {wskazowka}
      {haczyk}
    </SvgPart>
  );

  /* ───── strzałki sił na wiszącym ciężarku ───── */
  const lenG = Fg * skalaSil;
  const silyRys =
    sily && zawies && !poza ? (
      <>
        {pokazFs && (
          <SvgPart id="sila-sprezystosci" anchor={[AX + 104, ciezTop - lenG * 0.5]}>
            <Arrow x={AX} y={ciezTop} len={lenG} color={C_FS} up />
            <Txt x={AX + 12} y={ciezTop - lenG + 4} fs={15} w={700} c={C_FS}>
              <Fx i="s" />= {num(Fg)} N
            </Txt>
          </SvgPart>
        )}
        <SvgPart id="sila-ciezkosci" anchor={[AX - 34, Math.min(GY - 22, ciezC + lenG + 26)]}>
          <Arrow x={AX} y={ciezC} len={lenG} color={C_FG} />
          <Txt x={AX + cie.w / 2 + 6} y={Math.min(GY - 6, ciezC + lenG + 2)} fs={15} w={700} c={C_FG}>
            <Fx i="g" />
            {widok === "waga" ? "" : `= ${num(Fg)} N`}
          </Txt>
        </SvgPart>
      </>
    ) : null;

  /* ───── wymiar wydłużenia ───── */
  const wydlRys =
    wydl && posN > 0.02 ? (
      <SvgPart id="wydluzenie" anchor={[AX - 30, yp + 30]}>
        <line x1={AX - 12} y1={Y0} x2={AX - 34} y2={Y0} stroke={F.accent} strokeOpacity={0.7} strokeDasharray="3 3" strokeWidth={1.3} />
        <line x1={AX - 30} y1={Y0} x2={AX - 30} y2={yp} stroke={F.accent} strokeWidth={1.8} />
        <line x1={AX - 35} y1={Y0} x2={AX - 25} y2={Y0} stroke={F.accent} strokeWidth={1.8} />
        <line x1={AX - 35} y1={yp} x2={AX - 25} y2={yp} stroke={F.accent} strokeWidth={1.8} />
        <Txt x={AX - 36} y={(Y0 + yp) / 2 + 5} fs={15} w={700} c={F.accent} a="end">
          {num(((celN * pxN) / PX_CM_5N), 1)}
        </Txt>
        <Txt x={AX - 36} y={(Y0 + yp) / 2 + 22} fs={14} c={F.accent} a="end">
          cm
        </Txt>
      </SvgPart>
    ) : null;

  /* ───── statyw i podłoga ───── */
  const statyw = (
    <SvgPart id="statyw" anchor={[14 + 22, GY - 60]}>
      <rect x={2} y={GY - 8} width={62} height={8} rx={2} fill="#3a3954" stroke={F.dim} strokeWidth={1} />
      <line x1={14} y1={GY - 8} x2={14} y2={6} stroke="#8b8aa6" strokeWidth={5} strokeLinecap="round" />
      <line x1={12} y1={10} x2={AX + 6} y2={10} stroke="#8b8aa6" strokeWidth={4} strokeLinecap="round" />
    </SvgPart>
  );

  /* ───── prawa część: odczyt ───── */
  const g = planeta.g;

  // błąd paralaksy (liczony z rysunku widoku z boku: oko ograniczone do kadru)
  const okoY = Math.abs(oko) < 0.01 ? yp : clamp(yp - oko * PX_CM_5N, 66, GY - 24);
  const dY = yp - okoY; // + = oko wyżej
  const hitY = yp + (dY * GAP) / (EYE - GAP);
  const widziN = (hitY - Y0) / pxN;
  const widziR = Math.round(widziN / dzialka) * dzialka;
  const wskR = Math.round(wskazanie / dzialka) * dzialka;
  /** odczyt z dokładnością do działki: przy działce 0,2 N zawsze z jednym miejscem po przecinku („3,0 N”) */
  const odc = (v: number) => (dzialka < 1 ? fmt(Math.abs(v) < 1e-9 ? 0 : v, 1) : num(v));

  let linie: { t: ReactNode; c?: string; b?: boolean }[];
  if (widok === "waga") {
    linie = [
      { t: `${planeta.nazwa} · g = ${num(g, 1)} N/kg`, b: true },
      {
        t: (
          <>
            siłomierz: <Fx i="g" />= m · g
          </>
        ),
      },
      {
        t: (
          <>
            = {num(masa)} kg · {num(g, 1)} N/kg = <tspan fill={F.accent} fontWeight={700}>{num(Fg)} N</tspan>
          </>
        ),
      },
      { t: <>waga szalkowa: m = <tspan fill={F.accent} fontWeight={700}>{num(masa)} kg</tspan></> },
    ];
  } else if (zawies && poza) {
    linie = [
      { t: `poza zakresem! ${num(Fh)} N > ${num(zakres)} N`, c: C_WARN, b: true },
      { t: "sprężyna odkształca się na stałe", c: C_WARN },
    ];
  } else if (uszk && !zawies) {
    linie = [
      { t: "siłomierz uszkodzony", c: C_WARN, b: true },
      { t: `bez ciężarka wskazuje ${odc(set)} N`, c: C_WARN },
    ];
  } else if (uszk) {
    linie = [
      { t: `wskazuje ${odc(wskR)} N zamiast ${odc(Fh)} N`, c: C_WARN, b: true },
      { t: `każdy wynik zawyżony o ${odc(set)} N`, c: C_WARN },
    ];
  } else if (!zawies) {
    linie = [
      { t: "bez obciążenia: 0 N", b: true },
      { t: `zakres ${num(zakres)} N · działka ${num(dzialka)} N`, c: F.muted },
    ];
  } else if ((widok === "bok" || widok === "lupa") && Math.abs(dY) > 1) {
    const zaDuzo = widziR > wskR + 1e-9;
    const zaMalo = widziR < wskR - 1e-9;
    linie = [
      { t: `wskazówka: ${odc(wskR)} N`, b: true },
      {
        t: `oko widzi: ${odc(widziR)} N${zaDuzo ? " – za dużo" : zaMalo ? " – za mało" : ""}`,
        c: zaDuzo || zaMalo ? C_WARN : F.accent,
        b: true,
      },
    ];
  } else {
    linie = [
      { t: `ciężarek ${num(masa * 1000, 0)} g · ciężar ${num(Fh)} N`, b: true },
      { t: `zakres ${num(zakres)} N · działka ${num(dzialka)} N`, c: F.muted },
    ];
  }
  const odczyt = (
    <SvgPart id="odczyt" anchor={[W - 30, 64]}>
      {widok === "waga" && <circle cx={RX0 + 8} cy={21} r={8} fill={planeta.kolor} />}
      {linie.map((l, i) => (
        <Txt key={i} x={RX0 + (widok === "waga" && i === 0 ? 22 : 0)} y={27 + i * 22} fs={15} w={l.b ? 700 : 500} c={l.c ?? F.text}>
          {l.t}
        </Txt>
      ))}
    </SvgPart>
  );

  /* ───── prawa część: lupa ───── */
  let prawa: ReactNode = null;
  if (widok === "lupa") {
    const Z = 3;
    const bw = Math.min(170, RW - 24);
    const bx = RX0 + 14;
    const bh = 214;
    const by = clamp(yp - bh / 2, 82, GY - 12 - bh);
    const cyL = by + bh / 2;
    const ypL = Math.abs(dY) > 1 ? hitY : yp; // tak widzi oko
    const map = (y: number) => cyL + (y - ypL) * Z;
    const edge = bx + bw * 0.52;
    const src = bh / Z / 2;
    prawa = (
      <SvgPart id="lupa" anchor={[bx + bw - 6, by + 18]}>
        <defs>
          <clipPath id={`sp-lupa-${uid}`}>
            <rect x={bx} y={by} width={bw} height={bh} rx={14} />
          </clipPath>
        </defs>
        {/* fragment skali, który widać w lupie */}
        <rect x={SX + 2} y={ypL - src} width={22} height={src * 2} fill="none" stroke={F.accent} strokeOpacity={0.55} strokeWidth={1.2} rx={3} />
        <line x1={SX + 24} y1={ypL - src} x2={bx} y2={by + 10} stroke={F.accent} strokeOpacity={0.3} strokeWidth={1} />
        <line x1={SX + 24} y1={ypL + src} x2={bx} y2={by + bh - 10} stroke={F.accent} strokeOpacity={0.3} strokeWidth={1} />
        <rect x={bx} y={by} width={bw} height={bh} rx={14} fill="#0b0a1c" stroke={F.accent} strokeOpacity={0.6} strokeWidth={1.6} />
        <g clipPath={`url(#sp-lupa-${uid})`}>
          <rect x={bx} y={by} width={edge - bx} height={bh} fill="#ffffff" fillOpacity={0.05} />
          <line x1={edge} y1={by} x2={edge} y2={by + bh} stroke={F.muted} strokeOpacity={0.6} strokeWidth={1.6} />
          {ticks.map((t) => {
            const y = map(Y0 + t.v * pxN);
            if (y < by - 20 || y > by + bh + 20) return null;
            const len = t.major ? 40 : t.mid ? 28 : 17;
            return (
              <g key={t.i}>
                <line x1={edge - len} y1={y} x2={edge} y2={y} stroke={F.text} strokeOpacity={t.major ? 0.95 : 0.75} strokeWidth={t.major ? 2.4 : 1.6} />
                {t.major && (
                  <Txt x={edge + 10} y={y + 7} fs={20} w={700}>
                    {num(t.v)}
                  </Txt>
                )}
              </g>
            );
          })}
          {/* wskazówka (tak, jak widzi ją oko) */}
          <line x1={bx - 4} y1={cyL} x2={edge} y2={cyL} stroke={F.accent} strokeWidth={4} />
          <path d={`M${edge},${cyL} L${edge - 14},${cyL - 8} L${edge - 14},${cyL + 8} Z`} fill={F.accent} />
        </g>
        <Txt x={bx + 10} y={by - 8} fs={14} c={F.muted}>
          {Math.abs(dY) > 1 ? `lupa: tak widzi oko (${oko > 0 ? "z góry" : "z dołu"})` : "lupa ×3"}
        </Txt>
      </SvgPart>
    );
  } else if (widok === "bok") {
    const xs = Math.min(RX0 + 50, W - 12 - 26 - EYE);
    const ex = xs + EYE;
    prawa = (
      <>
        <Txt x={RX0} y={GY - 12} fs={14} c={F.muted}>
          widok z boku (odstęp powiększony)
        </Txt>
        {/* skala z boku: krawędź obudowy, kreski i liczby */}
        <g>
          <rect x={xs - 6} y={Y0 - 12} width={6} height={TUBE_BOT - Y0 + 12} fill="#ffffff" fillOpacity={0.08} stroke={F.muted} strokeOpacity={0.6} strokeWidth={1.2} />
          {ticks.map((t) => {
            const y = Y0 + t.v * pxN;
            return <line key={t.i} x1={xs} y1={y} x2={xs + (t.major ? 6 : 3)} y2={y} stroke={F.text} strokeOpacity={t.major ? 0.9 : 0.6} strokeWidth={t.major ? 1.5 : 1} />;
          })}
          {ticks
            .filter((t) => t.major)
            .map((t) => (
              <Txt key={t.i} x={xs - 12} y={Y0 + t.v * pxN + 5} fs={15} w={600} a="end">
                {num(t.v)}
              </Txt>
            ))}
        </g>
        {/* wskazówka odstaje od skali */}
        <line x1={xs} y1={yp} x2={xs + GAP} y2={yp} stroke={F.accent} strokeWidth={3.5} strokeLinecap="round" />
        <SvgPart id="linia-wzroku" anchor={[(xs + ex) / 2 + 6, Math.min(hitY, okoY) - 26]}>
          {Math.abs(dY) > 1 && <line x1={xs + GAP} y1={yp} x2={ex - 2} y2={yp} stroke={F.muted} strokeOpacity={0.5} strokeDasharray="4 5" strokeWidth={1.3} />}
          <line x1={xs} y1={hitY} x2={ex - 2} y2={okoY} stroke={F.light} strokeWidth={2.2} />
          <circle cx={xs} cy={hitY} r={4.5} fill={F.light} />
        </SvgPart>
        <SvgPart id="oko" anchor={[ex + 14, okoY + 34]}>
          <Eye x={ex - 2} y={okoY} lookX={xs} lookY={hitY} />
        </SvgPart>
      </>
    );
  } else if (widok === "wykres") {
    // wydłużenie sprężyny w zależności od siły: prosta przez zero (proporcjonalność)
    const cmN = pxN / PX_CM_5N; // cm na 1 N
    const cmMax = zakres * cmN;
    const gx0 = RX0 + 46;
    const gx1 = W - 22;
    const gy0 = 352;
    const gy1 = 136;
    const X = (f: number) => gx0 + (f / zakres) * (gx1 - gx0);
    const Y = (cm: number) => gy0 - (cm / cmMax) * (gy0 - gy1);
    const stepCm = cmMax > 6 ? 2 : 1;
    const nCm = Math.floor(cmMax / stepCm + 1e-9);
    const pf = Math.min(posN, stopN);
    const px = X(Math.max(0, pf - set)); // siła sprężystości (w spoczynku = ciężar); uszkodzona sprężyna – poza prostą
    const py = Y(pf * cmN);
    prawa = (
      <SvgPart id="wykres" anchor={[gx1 - 16, gy1 + 16]}>
        {Array.from({ length: Math.round(zakres / co) + 1 }, (_, i) => (
          <g key={`x${i}`}>
            <line x1={X(i * co)} y1={gy0} x2={X(i * co)} y2={gy1} stroke={F.line} strokeWidth={1} />
            <Txt x={X(i * co)} y={gy0 + 20} fs={14} c={F.muted} a="middle">
              {num(i * co)}
            </Txt>
          </g>
        ))}
        {Array.from({ length: nCm + 1 }, (_, i) => (
          <g key={`y${i}`}>
            <line x1={gx0} y1={Y(i * stepCm)} x2={gx1} y2={Y(i * stepCm)} stroke={F.line} strokeWidth={1} />
            <Txt x={gx0 - 8} y={Y(i * stepCm) + 5} fs={14} c={F.muted} a="end">
              {num(i * stepCm)}
            </Txt>
          </g>
        ))}
        <line x1={gx0} y1={gy0} x2={gx1} y2={gy0} stroke={F.muted} strokeWidth={1.6} />
        <line x1={gx0} y1={gy0} x2={gx0} y2={gy1 - 6} stroke={F.muted} strokeWidth={1.6} />
        <line x1={X(0)} y1={Y(0)} x2={X(zakres)} y2={Y(cmMax)} stroke={F.accent} strokeOpacity={0.45} strokeWidth={2} />
        <Txt x={gx1} y={gy0 + 40} fs={14} c={F.muted} a="end">
          siła (N)
        </Txt>
        <Txt x={RX0} y={gy1 - 16} fs={14} c={F.muted}>
          wydłużenie (cm)
        </Txt>
        {zawies && !poza && (
          <>
            <line x1={px} y1={gy0} x2={px} y2={py} stroke={F.accent} strokeDasharray="3 4" strokeWidth={1.4} />
            <line x1={gx0} y1={py} x2={px} y2={py} stroke={F.accent} strokeDasharray="3 4" strokeWidth={1.4} />
            <circle cx={px} cy={py} r={6} fill={F.accent} />
          </>
        )}
      </SvgPart>
    );
  } else if (widok === "waga") {
    // waga szalkowa: dwie jednakowe szalki na równych ramionach – zawsze w równowadze
    const bx = RX0 + RW / 2;
    const arm = Math.min(90, (RW - 88) / 2);
    const py = 214; // oś belki
    const panY = 318;
    const lx = bx - arm;
    const rx = bx + arm;
    const gramy = odwazniki(masa * 1000);
    const ws = gramy.map((gg) => szer(gg / 1000));
    const tot = ws.reduce((s, v) => s + v, 0) + (ws.length - 1) * 3;
    let ox = rx - tot / 2;
    const pos = ws.map((w) => {
      const c = ox + w / 2;
      ox += w + 3;
      return c;
    });
    const maxH = Math.max(...ws.map((w) => w * 1.1 + w * 0.28));
    const odwC = panY - 4 - maxH / 2;
    const lenP = Fg * skalaSil;
    const pan = (x: number) => (
      <g>
        <line x1={x} y1={py} x2={x - 38} y2={panY} stroke={F.muted} strokeWidth={1.2} />
        <line x1={x} y1={py} x2={x + 38} y2={panY} stroke={F.muted} strokeWidth={1.2} />
        <path d={`M${x - 42},${panY} Q${x},${panY + 18} ${x + 42},${panY} Z`} fill="#4b4a66" stroke={F.metal} strokeWidth={1.5} />
      </g>
    );
    const cw = wymiaryCiezarka(masa);
    const lTop = panY - 2 - cw.h - 8;
    prawa = (
      <>
        <SvgPart id="waga" anchor={[bx + 28, py + 70]}>
          <rect x={bx - 44} y={GY - 8} width={88} height={8} rx={2} fill="#3a3954" stroke={F.dim} strokeWidth={1} />
          <line x1={bx} y1={GY - 8} x2={bx} y2={py} stroke="#8b8aa6" strokeWidth={6} strokeLinecap="round" />
          <line x1={lx} y1={py} x2={rx} y2={py} stroke={F.metal} strokeWidth={5} strokeLinecap="round" />
          <circle cx={bx} cy={py} r={5} fill={F.ink} stroke={F.metal} strokeWidth={2} />
          {/* języczek wagi i podziałka: stoi na środku */}
          <line x1={bx} y1={py} x2={bx} y2={py - 40} stroke={F.accent} strokeWidth={2.5} />
          <path d={`M${bx - 16},${py - 44} Q${bx},${py - 50} ${bx + 16},${py - 44}`} fill="none" stroke={F.muted} strokeWidth={1.4} />
          <line x1={bx} y1={py - 47} x2={bx} y2={py - 55} stroke={F.text} strokeWidth={1.6} />
          {pan(lx)}
          {pan(rx)}
        </SvgPart>
        <SvgPart id="ciezarek-na-wadze" anchor={[lx - 30, lTop + 10]}>
          <Ciezarek x={lx} top={lTop} m={masa} />
        </SvgPart>
        <SvgPart id="odwazniki" anchor={[rx + 30, panY - 40]}>
          {gramy.map((gg, i) => (
            <Odwaznik key={i} x={pos[i]!} bottom={panY - 2} g={gg} />
          ))}
          <Txt x={rx} y={GY - 18} fs={14} c={F.muted} a="middle">
            {gramy.map((gg) => (gg >= 1000 ? "1 kg" : `${gg} g`)).join(" + ")}
          </Txt>
        </SvgPart>
        <Txt x={lx} y={GY - 18} fs={14} c={F.muted} a="middle">
          ciężarek
        </Txt>
        {sily && (
          <>
            <Arrow x={lx} y={lTop + 8 + cw.h / 2} len={lenP} color={C_FG} />
            <Arrow x={rx} y={odwC} len={lenP} color={C_FG} />
          </>
        )}
      </>
    );
  }

  /* ───── przycisk „nowy siłomierz” ───── */
  const nowy = () => setMem((s) => ({ ...s, maxF: Fh }));
  const btnW = 168;
  const btn = uszk && !poza && widok !== "waga" && (
    <g
      className="sp-btn"
      role="button"
      aria-label="nowy siłomierz"
      tabIndex={0}
      onClick={(e) => {
        e.stopPropagation();
        nowy();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          nowy();
        }
      }}
    >
      <rect x={W - 12 - btnW} y={GY - 52} width={btnW} height={42} rx={21} fill={F.accent} fillOpacity={0.12} stroke={F.accent} strokeWidth={1.6} />
      <Txt x={W - 12 - btnW / 2} y={GY - 25} fs={16} w={600} c={F.accent} a="middle">
        nowy siłomierz
      </Txt>
    </g>
  );

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Siłomierz sprężynowy na statywie z zawieszonym ciężarkiem">
      <style>{`
        .sp-btn { cursor: pointer; }
        .sp-btn:hover rect { fill-opacity: .26; }
      `}</style>
      <line x1={0} y1={GY} x2={W} y2={GY} stroke={F.line} strokeWidth={1.5} />
      {statyw}
      {silomierz}
      {zawies ? (
        <SvgPart id="ciezarek" anchor={[AX - 34, ciezC]}>
          <Ciezarek x={AX} top={ciezTop} m={masa} />
        </SvgPart>
      ) : (
        <SvgPart id="ciezarek" anchor={[SX + 74, GY - cie.h - 30]}>
          <Ciezarek x={SX + 44} top={GY - cie.h - 8} m={masa} />
        </SvgPart>
      )}
      {wydlRys}
      {silyRys}
      {prawa}
      {odczyt}
      {btn}
    </SvgStage>
  );
}
