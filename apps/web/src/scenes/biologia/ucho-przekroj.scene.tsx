/**
 * Przekrój ucha (2D, SVG) – droga dźwięku i błędnik. Bez dźwięku z głośnika.
 *
 * Góra: ucho zewnętrzne (małżowina, przewód słuchowy), środkowe (błona bębenkowa, młoteczek, kowadełko,
 * strzemiączko, trąbka słuchowa) i wewnętrzne (przedsionek, trzy kanały półkoliste, ślimak, nerw słuchowy).
 *
 * Tryb "sluch" (dół): ślimak „rozwinięty” – błona w ślimaku od podstawy (przy strzemiączku) do szczytu. Ton pobudza
 * odcinek wyliczony ze wzoru Greenwooda dla człowieka: f = 165,4·(10^(2,1·x) − 0,88), x – odległość od szczytu
 * (0…1); wysokie tony – przy podstawie, niskie – przy szczycie. Fala biegnie od podstawy i wygasa tuż za swoim
 * miejscem. Okienko „komórki rzęsate” pokazuje rzęski w pobudzonym miejscu; głośność zmienia rozmach drgań
 * i liczbę impulsów w nerwie. Progi z lekcji: szept ok. 30 dB, rozmowa 55–60 dB, ulica 80–85 dB, koncert / petarda
 * 100–120 dB. Od 80 dB scena radzi przerwy w ciszy (zasada 60/60), od 100 dB ostrzega, że hałas niszczy komórki
 * rzęsate (połamane rzęski na różowo). Przełącznik `gra` puszcza drgania na 12 s (potem sam się wyłącza):
 * fala w przewodzie, błona bębenkowa i kosteczki drgają, impulsy biegną nerwem. Ruch jest zwolniony tysiące razy
 * (wyższy ton = szybsze drgania na ekranie), rozmach drgań narysowany umownie. Przy ograniczeniu ruchu – stan bez drgań.
 *
 * Tryb "rownowaga" (dół): kanał półkolisty z góry, głowa z góry i słupki prędkości obrotu głowy i płynu.
 * Model: głowa (czas w s) stoi do 1 s, rozpędza się do 2 s, kręci w prawo do 8 s, staje w 0,4 s. Płyn jest
 * „ciągnięty” przez ściany kanału z opóźnieniem: dω_płyn/dt = (ω_głowa − ω_płyn)/τ, τ = 1,6 s (czas skrócony).
 * Wygięcie rzęsek ~ (ω_głowa − ω_płyn): na starcie płyn zostaje w tyle, przy stałym obrocie dogania głowę
 * (rzęski się prostują), po zatrzymaniu płynie dalej z bezwładności (rzęski w drugą stronę – zawroty).
 * Przełącznik `kreci` odtwarza czas 0 → 14 s (suwak `czas` przesuwa się sam).
 *
 * Elementy (id → YAML `parts`): "malzowina", "przewod-sluchowy", "fala", "blona-bebenkowa", "mloteczek", "kowadelko",
 *   "strzemiaczko", "jama-bebenkowa", "trabka-sluchowa", "przedsionek", "kanaly-polkoliste", "slimak",
 *   "nerw-sluchowy"; tryb sluch: "slimak-rozwiniety", "komorki-rzesate"; tryb rownowaga: "glowa", "kanal", "plyn",
 *   "rzeski", "predkosc".
 * Stan (`controls` / `state` / `params`):
 *   tryb      ("sluch" | "rownowaga", "sluch"),
 *   ton       (0–30, 17) – wysokość dźwięku: numer częstotliwości z szeregu 20, 25, 31,5 … 1000 (17) … 20 000 Hz (30),
 *   glosnosc  (30–115, 60) – dB,
 *   gra       (false) – drgania (sama się wyłącza po 12 s),
 *   czas      (0–14, 0) – s, tryb rownowaga,
 *   kreci     (false) – odtwarzanie czasu w trybie rownowaga.
 */
import { useEffect, useRef, useState } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { F } from "../fizyka/svg-wspolne";
import { B, FONT, clamp, mix, useAutoplay } from "./svg-wspolne";

const W = 700;
const H = 672;
const FS = 27;

/* ───── dźwięk ───── */
// szereg częstotliwości (Hz) co 1/10 dekady – tak opisuje się pasma w akustyce
const FREQ = [20, 25, 31.5, 40, 50, 63, 80, 100, 125, 160, 200, 250, 315, 400, 500, 630, 800, 1000, 1250, 1600, 2000, 2500, 3150, 4000, 5000, 6300, 8000, 10000, 12500, 16000, 20000];
/** Greenwood (człowiek): miejsce w ślimaku licząc od PODSTAWY (0) do szczytu (1) */
const placeFromBase = (f: number) => 1 - clamp(Math.log10(f / 165.4 + 0.88) / 2.1, 0, 1);
const DUR = 12; // s – tyle trwają drgania po włączeniu

/* ───── równowaga ───── */
const T_MAX = 14;
const OMEGA0 = 120; // °/s na ekranie
const TAU = 1.6;
function headOmega(t: number) {
  if (t < 1) return 0;
  if (t < 2) return OMEGA0 * (t - 1);
  if (t < 8) return OMEGA0;
  if (t < 8.4) return OMEGA0 * (1 - (t - 8) / 0.4);
  return 0;
}
/** całkowanie od zera (deterministycznie): kąt głowy, kąt płynu, prędkości */
function spin(t: number) {
  const dt = 0.01;
  let th = 0;
  let tf = 0;
  let wf = 0;
  let wh = 0;
  const n = Math.round(t / dt);
  for (let i = 0; i < n; i++) {
    const tt = i * dt;
    wh = headOmega(tt);
    wf += ((wh - wf) / TAU) * dt;
    th += wh * dt;
    tf += wf * dt;
  }
  wh = headOmega(t);
  return { th, tf, wh, wf };
}

/* ───── kolory ───── */
const C_SKIN = "#cf9f96";
const C_BONE = "#ece2c6";
const C_DRUM = "#f0d9df";
const C_FLUID = B.cyan;
const C_NERVE = "#e6d28a"; // jak nerw wzrokowy w scenie oka
const C_SPIKE = "#ecc35a"; // impuls – jak w synapsie i w oku
const C_MEMB = "#8b88a6";
const INK = "#0d0c18";

const p = (x: number, y: number) => `${x.toFixed(1)},${y.toFixed(1)}`;

function Txt({
  x,
  y,
  children,
  anchor = "start",
  size = FS,
  color = B.muted,
  weight = 400,
}: {
  x: number;
  y: number;
  children: React.ReactNode;
  anchor?: "start" | "middle" | "end";
  size?: number;
  color?: string;
  weight?: number;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fill={color} fontWeight={weight} fontFamily={FONT} pointerEvents="none">
      {children}
    </text>
  );
}

/* ───── ślimak: spirala ───── */
const SC = { x: 532, y: 262 };
const SR0 = 70;
const SR1 = 13;
const STURNS = 2.5;
const STH0 = Math.atan2(-36, -60);
const SPIRAL = (() => {
  const pts: [number, number][] = [];
  const n = 170;
  const Phi = STURNS * 2 * Math.PI;
  for (let i = 0; i < n; i++) {
    const f = i / (n - 1);
    const r = SR0 * (SR1 / SR0) ** f;
    const a = STH0 + f * Phi;
    pts.push([SC.x + r * Math.cos(a), SC.y + r * Math.sin(a)]);
  }
  const L = [0];
  for (let i = 1; i < n; i++) L.push(L[i - 1]! + Math.hypot(pts[i]![0] - pts[i - 1]![0], pts[i]![1] - pts[i - 1]![1]));
  const total = L[n - 1]!;
  return { pts, s: L.map((l) => l / total) };
})();
const spiralWidth = (s: number) => 22 - 13 * s;

/* ───── ślimak „rozwinięty” ───── */
const SX0 = 44;
const SX1 = 660;
const SY = 446;

export default function UchoPrzekroj() {
  const scene = useScene();
  const anim = scene.motion > 0;
  const tryb = String(useSceneValue<unknown>("tryb", "sluch")) === "rownowaga" ? "rownowaga" : "sluch";
  const tonIdx = clamp(Math.round(Number(useSceneValue<unknown>("ton", 17)) || 0), 0, FREQ.length - 1);
  const dB = clamp(Math.round(Number(useSceneValue<unknown>("glosnosc", 60)) || 30), 30, 115);
  const gra = useSceneValue<unknown>("gra", false) === true;
  const czas = clamp(Number(useSceneValue<unknown>("czas", 0)) || 0, 0, T_MAX);
  const kreci = useAutoplay("kreci", "czas", czas, { min: 0, max: T_MAX, inc: 0.1, ms: 50 });

  const setValue = useRef(scene.setValue);
  setValue.current = scene.setValue;

  // równowaga: zmiana kroku zatrzymuje odtwarzanie; przy ograniczeniu ruchu – od razu stan końcowy
  const kreciRef = useRef(kreci);
  kreciRef.current = kreci;
  useEffect(() => {
    if (kreciRef.current) setValue.current("kreci", false);
  }, [scene.step]);
  useEffect(() => {
    if (kreci && !anim) {
      setValue.current("kreci", false);
      setValue.current("czas", T_MAX);
    }
  }, [kreci, anim]);

  /* ───── słuch: drgania (własna pętla, liczy od zera i sama staje) ───── */
  const f = FREQ[tonIdx]!;
  const fVis = 0.7 + 3.3 * (Math.log10(f / 20) / 3); // drgań na sekundę na ekranie
  const loud = (dB - 30) / 85; // 0 … 1
  const fVisRef = useRef(fVis);
  fVisRef.current = fVis;
  const [phase, setPhase] = useState(0);
  const playing = gra && anim && tryb === "sluch";
  useEffect(() => {
    if (!playing) {
      setPhase(0);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    let last = t0;
    const tick = (now: number) => {
      const el = Math.max(0, now - t0) / 1000;
      const dt = Math.min(0.05, Math.max(0, now - last) / 1000);
      last = now;
      if (el >= DUR) {
        setPhase(0);
        setValue.current("gra", false);
        return;
      }
      setPhase((ph) => ph + 2 * Math.PI * fVisRef.current * dt);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const sounding = tryb === "sluch" && gra; // dźwięk „gra” (także bez animacji)
  const amp = 1.5 + 6.5 * loud; // wychylenie błony (umownie)
  const d = playing ? amp * Math.sin(phase) : 0;
  const sDisp = d / 1.3; // strzemiączko: mniejszy ruch, większa siła (dźwignia)

  /* ───── słuch: miejsce w ślimaku ───── */
  const sB = placeFromBase(f);
  const env = (s: number) => (s <= sB ? Math.exp(-(((sB - s) / 0.22) ** 2)) : Math.exp(-(((s - sB) / 0.05) ** 2)));
  const fTxt = `${f.toLocaleString("pl-PL")} Hz`;
  const toneWord = f < 250 ? "ton niski" : f <= 2000 ? "ton średni" : "ton wysoki";
  const dbWord = dB < 45 ? "jak szept" : dB < 70 ? "jak rozmowa" : dB < 90 ? "jak ruchliwa ulica" : dB < 100 ? "bardzo głośno" : "jak głośny koncert";
  const danger = dB >= 100;
  const caution = dB >= 80 && !danger;

  /* ───── równowaga ───── */
  const sp = spin(czas);
  const cup = (sp.wh - sp.wf) / OMEGA0; // wygięcie rzęsek: + w tył (płyn zostaje), − w przód (płyn płynie dalej)
  const phaseB =
    czas < 1 && sp.wh === 0
      ? "spokoj"
      : sp.wh > 0
        ? cup > 0.2
          ? "start"
          : "staly"
        : cup < -0.2
          ? "stop"
          : "koniec";
  const balanceTxt: Record<string, { a: string; b: string; c: string }> = {
    spokoj: { a: "Spokój: głowa i płyn stoją.", b: "Rzęski proste – mózg: „nie obracam się”.", c: B.text },
    start: { a: "Głowa rusza, a płyn zostaje w tyle.", b: "Rzęski wygięte – mózg: „obracam się w prawo”.", c: B.accent },
    staly: { a: "Płyn dogonił głowę i kręci się z nią.", b: "Rzęski się prostują – obrót czuć słabiej.", c: B.text },
    stop: { a: "Głowa stoi, a płyn wciąż płynie!", b: "Rzęski wygięte w drugą stronę – zawroty głowy.", c: B.sun },
    koniec: { a: "Płyn też się zatrzymał.", b: "Rzęski proste – zawroty mijają.", c: B.text },
  };
  const bt = balanceTxt[phaseB]!;

  /* ───── kształty: góra ───── */
  const drumPath = `M300,148 Q${(316 + 1.8 * d).toFixed(1)},190 300,232`;
  const umbo: [number, number] = [308 + 0.9 * d, 190];
  const excited = (() => {
    const out: string[] = [];
    SPIRAL.pts.forEach((q, i) => {
      if (Math.abs(SPIRAL.s[i]! - sB) <= 0.06) out.push(p(q[0], q[1]));
    });
    return out.join(" ");
  })();
  const spiralChunks = (() => {
    const out: { pts: string; w: number }[] = [];
    const n = SPIRAL.pts.length;
    for (let i = 0; i < n - 1; i += 8) {
      const seg = SPIRAL.pts.slice(i, Math.min(n, i + 9)).map((q) => p(q[0], q[1]));
      out.push({ pts: seg.join(" "), w: spiralWidth(SPIRAL.s[Math.min(n - 1, i + 4)]!) });
    }
    return out;
  })();
  const pulse = playing ? 0.55 + 0.45 * Math.abs(Math.sin(phase)) : 0.85;

  // fala w przewodzie słuchowym: łuki zagęszczeń biegną do błony bębenkowej
  const lambda = 120 / fVis; // jednostek rysunku (prędkość na ekranie 120/s)
  const waveArcs: number[] = [];
  if (tryb === "sluch") {
    const off = sounding ? ((phase / (2 * Math.PI)) * lambda) % lambda : 0;
    for (let x = 104 + off; x < 296; x += lambda) waveArcs.push(x);
  }

  // impulsy w nerwie (więcej przy głośniejszym dźwięku)
  const nSpikes = sounding ? 2 + Math.round(4 * loud) : 0;
  const spikeT = playing ? phase / (2 * Math.PI * fVis) : 0;
  const nerveA: [number, number] = [602, 248];
  const nerveB: [number, number] = [692, 224];

  /* ───── dół: ślimak rozwinięty ───── */
  const stripAmp = 4 + 14 * loud;
  const stripPts = (sign: 1 | -1) => {
    const out: string[] = [];
    for (let i = 0; i <= 80; i++) {
      const s = i / 80;
      const x = SX0 + (SX1 - SX0) * s;
      const h = 4 + 10 * s;
      const yo = sounding && playing ? stripAmp * env(s) * Math.sin(2 * Math.PI * 6 * s - phase) : 0;
      out.push(p(x, SY + yo + sign * h));
    }
    return out;
  };
  const membrane = `M${stripPts(-1).join(" L")} L${stripPts(1).reverse().join(" L")} Z`;
  const envelope = (() => {
    const up: string[] = [];
    const dn: string[] = [];
    for (let i = 0; i <= 80; i++) {
      const s = i / 80;
      const x = SX0 + (SX1 - SX0) * s;
      const h = 4 + 10 * s + stripAmp * env(s) + 2;
      up.push(p(x, SY - h));
      dn.push(p(x, SY + h));
    }
    return `M${up.join(" L")} L${dn.reverse().join(" L")} Z`;
  })();
  const xPeak = SX0 + (SX1 - SX0) * sB;

  /* ───── dół: komórki rzęsate ───── */
  const bend = playing ? (0.15 + 0.55 * loud) * Math.sin(phase) : 0; // rad
  const cells = [0, 1, 2, 3, 4].map((i) => 54 + i * 46);
  const broken = (i: number) => danger && i !== 1 && i !== 4;

  /* ───── dół: równowaga ───── */
  const HC = { x: 92, y: 500 };
  const RC = { x: 300, y: 500 };
  const RR = 82;
  const rad = (deg: number) => (deg * Math.PI) / 180;
  const ampA = rad(sp.th + 90);
  const onRing = (a: number, r: number): [number, number] => [RC.x + r * Math.cos(a), RC.y + r * Math.sin(a)];
  const tang = (a: number): [number, number] => [-Math.sin(a), Math.cos(a)]; // kierunek „w prawo” (zgodnie ze wskazówkami)
  const cupBase = onRing(ampA, RR + 19);
  const cupTipR = onRing(ampA, RR - 11);
  const tg = tang(ampA);
  const cupTip: [number, number] = [cupTipR[0] - tg[0] * cup * 22, cupTipR[1] - tg[1] * cup * 22];
  const cupMid = onRing(ampA, RR + 4);
  // przepływ płynu względem kanału (strzałka w środku pierścienia): przeciwnie do wygięcia „w tył”
  const flow = -cup; // > 0: płyn płynie względem kanału w prawo (zgodnie ze wskazówkami)
  const flowArrow = (() => {
    if (Math.abs(flow) < 0.2) return null;
    const r = RR - 30;
    const span = 0.35 + 0.5 * Math.min(1, Math.abs(flow));
    const a0 = ampA - (Math.sign(flow) * span) / 2;
    const a1 = ampA + (Math.sign(flow) * span) / 2;
    const P0 = onRing(a0, r);
    const P1 = onRing(a1, r);
    const t1 = tang(a1);
    const sg = Math.sign(flow);
    const n1: [number, number] = [Math.cos(a1), Math.sin(a1)];
    const head = `M${p(P1[0] + t1[0] * sg * 10, P1[1] + t1[1] * sg * 10)} L${p(P1[0] + n1[0] * 7, P1[1] + n1[1] * 7)} L${p(P1[0] - n1[0] * 7, P1[1] - n1[1] * 7)} Z`;
    return { d: `M${p(P0[0], P0[1])} A${r},${r} 0 0 ${sg > 0 ? 1 : 0} ${p(P1[0], P1[1])}`, head };
  })();
  const cupBent = Math.abs(cup) > 0.2;

  const label =
    tryb === "sluch"
      ? `Przekrój ucha. Dźwięk ${fTxt} (${toneWord}), ${dB} dB – ${dbWord}. Pobudzony odcinek ślimaka: ${sB < 0.35 ? "przy podstawie" : sB > 0.65 ? "przy szczycie" : "w środku"}.${danger ? " Uwaga: taki hałas niszczy komórki rzęsate." : ""}`
      : `Przekrój ucha i kanał półkolisty z góry. Czas ${czas.toLocaleString("pl-PL")} s. ${bt.a} ${bt.b}`;

  return (
    <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      {/* ───── podpisy trzech części ───── */}
      <g pointerEvents="none">
        {[
          { x0: 24, x1: 296, t: "zewnętrzne" },
          { x0: 302, x1: 414, t: "środkowe" },
          { x0: 420, x1: 690, t: "wewnętrzne" },
        ].map((r) => (
          <g key={r.t}>
            <path d={`M${r.x0},44 L${r.x0},38 L${r.x1},38 L${r.x1},44`} fill="none" stroke={B.line} strokeWidth={2} />
            <Txt x={(r.x0 + r.x1) / 2} y={28} anchor="middle" size={24}>
              {r.t}
            </Txt>
          </g>
        ))}
      </g>

      {/* kość skroniowa (tło) */}
      <rect x={130} y={52} width={566} height={298} rx={26} fill="rgba(255,255,255,0.025)" pointerEvents="none" />

      {/* ───── nerw słuchowy (pod ślimakiem) ───── */}
      <SvgPart id="nerw-sluchowy" anchor={[660, 262]}>
        <path d={`M${SC.x + 4},${SC.y - 4} Q590,250 ${nerveB[0]},${nerveB[1]}`} fill="none" stroke={C_NERVE} strokeWidth={18} strokeLinecap="round" opacity={0.85} />
        <path d={`M458,170 Q520,200 600,244`} fill="none" stroke={C_NERVE} strokeWidth={9} strokeLinecap="round" opacity={0.6} />
        {Array.from({ length: nSpikes }, (_, k) => {
          const fr = (((spikeT * 0.9 + k / nSpikes) % 1) + 1) % 1;
          const x = nerveA[0] + (nerveB[0] - nerveA[0]) * fr;
          const y = nerveA[1] + (nerveB[1] - nerveA[1]) * fr;
          return <circle key={k} cx={x} cy={y} r={5} fill={C_SPIKE} stroke={INK} strokeWidth={1.2} />;
        })}
      </SvgPart>

      {/* ───── małżowina ───── */}
      <SvgPart id="malzowina" anchor={[44, 96]}>
        <path
          d="M130,84 C88,52 32,80 30,148 C28,214 52,280 96,312 C112,324 126,318 130,306 L130,262 C104,250 80,214 80,162 C80,120 104,104 130,120 Z"
          fill={C_SKIN}
          fillOpacity={0.45}
          stroke={C_SKIN}
          strokeWidth={2.5}
          strokeLinejoin="round"
        />
      </SvgPart>

      {/* ───── przewód słuchowy zewnętrzny ───── */}
      <SvgPart id="przewod-sluchowy" anchor={[190, 136]}>
        <rect x={100} y={166} width={198} height={48} fill="rgba(255,255,255,0.035)" />
        <line x1={100} y1={166} x2={298} y2={166} stroke={C_SKIN} strokeWidth={4} strokeLinecap="round" />
        <line x1={100} y1={214} x2={298} y2={214} stroke={C_SKIN} strokeWidth={4} strokeLinecap="round" />
      </SvgPart>

      {/* ───── fala dźwiękowa w przewodzie ───── */}
      {tryb === "sluch" && (
        <SvgPart id="fala" anchor={[150, 246]}>
          {waveArcs.map((x, i) => (
            <path
              key={i}
              d={`M${p(x, 172)} Q${p(x + 9, 190)} ${p(x, 208)}`}
              fill="none"
              stroke={B.accent}
              strokeWidth={2 + 3 * loud}
              strokeLinecap="round"
              opacity={sounding ? 0.45 + 0.5 * loud : 0.3}
            />
          ))}
        </SvgPart>
      )}

      {/* ───── jama bębenkowa (ucho środkowe, powietrze) ───── */}
      <SvgPart id="jama-bebenkowa" anchor={[318, 252]}>
        <rect x={302} y={98} width={112} height={164} rx={22} fill="rgba(111,205,230,0.05)" stroke={B.line} strokeWidth={2} />
      </SvgPart>

      {/* ───── trąbka słuchowa ───── */}
      <SvgPart id="trabka-sluchowa" anchor={[262, 304]}>
        <path d="M340,258 C332,300 292,330 228,342" fill="none" stroke="#8f86a6" strokeWidth={16} strokeLinecap="round" opacity={0.55} />
        <path d="M340,258 C332,300 292,330 228,342" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" opacity={0.6} />
      </SvgPart>

      {/* ───── przedsionek, kanały półkoliste ───── */}
      <SvgPart id="kanaly-polkoliste" anchor={[560, 74]}>
        <ellipse cx={458} cy={100} rx={26} ry={46} fill="none" stroke={C_FLUID} strokeWidth={9} opacity={0.75} />
        <ellipse cx={514} cy={120} rx={44} ry={24} fill="none" stroke={C_FLUID} strokeWidth={9} opacity={0.75} transform="rotate(-35 514 120)" />
        <ellipse cx={490} cy={152} rx={48} ry={13} fill="none" stroke={C_FLUID} strokeWidth={9} opacity={0.75} />
      </SvgPart>
      <SvgPart id="przedsionek" anchor={[440, 232]}>
        <ellipse cx={446} cy={186} rx={28} ry={26} fill={C_FLUID} fillOpacity={0.28} stroke={C_FLUID} strokeWidth={2.5} />
      </SvgPart>

      {/* ───── ślimak ───── */}
      <SvgPart id="slimak" anchor={[598, 318]}>
        {spiralChunks.map((c, i) => (
          <polyline key={i} points={c.pts} fill="none" stroke={C_FLUID} strokeOpacity={0.42} strokeWidth={c.w} strokeLinecap="round" strokeLinejoin="round" />
        ))}
        <polyline points={SPIRAL.pts.map((q) => p(q[0], q[1])).join(" ")} fill="none" stroke={C_FLUID} strokeWidth={1.5} opacity={0.8} />
        {sounding && excited && (
          <polyline points={excited} fill="none" stroke={danger ? F.plus : B.accent} strokeWidth={spiralWidth(sB) + 2} strokeLinecap="round" strokeLinejoin="round" opacity={pulse} />
        )}
      </SvgPart>

      {/* ───── błona bębenkowa ───── */}
      <SvgPart id="blona-bebenkowa" anchor={[286, 120]}>
        <path d={drumPath} fill="none" stroke={C_DRUM} strokeWidth={4.5} strokeLinecap="round" />
      </SvgPart>

      {/* ───── kosteczki słuchowe ───── */}
      <SvgPart id="mloteczek" anchor={[318, 84]}>
        <line x1={331} y1={128} x2={umbo[0]} y2={umbo[1]} stroke={C_BONE} strokeWidth={7} strokeLinecap="round" />
        <circle cx={330 + d * 0.15} cy={118} r={12} fill={C_BONE} stroke={INK} strokeWidth={1.2} />
      </SvgPart>
      <SvgPart id="kowadelko" anchor={[384, 84]}>
        <ellipse cx={354 + d * 0.15} cy={116} rx={14} ry={11} fill={C_BONE} stroke={INK} strokeWidth={1.2} />
        <line x1={358 + d * 0.15} y1={124} x2={372 + sDisp} y2={182} stroke={C_BONE} strokeWidth={6} strokeLinecap="round" />
      </SvgPart>
      <SvgPart id="strzemiaczko" anchor={[392, 236]}>
        <path d={`M${p(372 + sDisp, 186)} L${p(408 + sDisp, 174)} M${p(372 + sDisp, 186)} L${p(408 + sDisp, 198)}`} fill="none" stroke={C_BONE} strokeWidth={4} strokeLinecap="round" />
        <line x1={410 + sDisp} y1={170} x2={410 + sDisp} y2={202} stroke={C_BONE} strokeWidth={6} strokeLinecap="round" />
      </SvgPart>

      {/* ═════ dół ═════ */}
      {tryb === "sluch" ? (
        <>
          <g pointerEvents="none">
            <Txt x={20} y={392}>
              ślimak „rozwinięty”
            </Txt>
            <Txt x={680} y={392} anchor="end" color={B.text} weight={700} size={27}>
              {`${fTxt} · ${toneWord}`}
            </Txt>
          </g>
          <SvgPart id="slimak-rozwiniety" anchor={[344, SY + 38]}>
            {/* strzemiączko przy podstawie */}
            <rect x={SX0 - 22} y={SY - 16} width={8} height={32} rx={3} fill={C_BONE} />
            {sounding && <path d={envelope} fill={danger ? F.plus : B.accent} fillOpacity={0.16} />}
            <path d={membrane} fill={C_MEMB} fillOpacity={0.75} stroke={C_MEMB} strokeWidth={1} />
            {sounding && (
              <>
                <path d={`M${p(xPeak - 10, SY - 46)} L${p(xPeak + 10, SY - 46)} L${p(xPeak, SY - 32)} Z`} fill={danger ? F.plus : B.accent} />
                <line x1={xPeak} x2={xPeak} y1={SY - 30} y2={SY + 30} stroke={danger ? F.plus : B.accent} strokeWidth={2} strokeDasharray="4 5" />
              </>
            )}
            <Txt x={SX0 - 22} y={SY + 56}>
              podstawa: wysokie
            </Txt>
            <Txt x={SX1} y={SY + 56} anchor="end">
              szczyt: niskie
            </Txt>
          </SvgPart>

          <SvgPart id="komorki-rzesate" anchor={[250, 524]}>
            <rect x={20} y={516} width={244} height={140} rx={16} fill={B.panel} stroke={B.line} />
            <Txt x={34} y={546} size={24}>
              komórki rzęsate
            </Txt>
            <line x1={30} x2={254} y1={634} y2={634} stroke={C_MEMB} strokeWidth={5} strokeLinecap="round" />
            {cells.map((cx, i) => {
              const exc = sounding;
              const body = exc ? mix("#3a3550", danger && broken(i) ? F.plus : B.accent, 0.35) : "#3a3550";
              return (
                <g key={i}>
                  <rect x={cx - 13} y={588} width={26} height={42} rx={9} fill={body} stroke={INK} strokeWidth={1} />
                  {[0, 1, 2].map((j) => {
                    const x0 = cx - 7 + 7 * j;
                    const len = 14 + 6 * j;
                    const a = broken(i) ? 0.9 - 0.5 * j : bend;
                    const L = broken(i) ? len * 0.55 : len;
                    return (
                      <line
                        key={j}
                        x1={x0}
                        y1={588}
                        x2={x0 + Math.sin(a) * L}
                        y2={588 - Math.cos(a) * L}
                        stroke={broken(i) ? F.plus : B.text}
                        strokeWidth={2.6}
                        strokeLinecap="round"
                      />
                    );
                  })}
                  {exc && !broken(i) && (!playing || Math.sin(phase + i) > 0.2) && <circle cx={cx} cy={645} r={4} fill={C_SPIKE} />}
                </g>
              );
            })}
          </SvgPart>

          <g pointerEvents="none">
            <Txt x={284} y={548} color={B.text} weight={700}>
              {`${dB} dB – ${dbWord}`}
            </Txt>
            {danger ? (
              <>
                <Txt x={284} y={584} color={F.plus} weight={700}>
                  Uwaga! Taki hałas niszczy
                </Txt>
                <Txt x={284} y={618} color={F.plus}>
                  komórki rzęsate, a one
                </Txt>
                <Txt x={284} y={652} color={F.plus}>
                  nie odrastają.
                </Txt>
              </>
            ) : caution ? (
              <>
                <Txt x={284} y={584} color={B.sun} weight={700}>
                  Głośno – po godzinie
                </Txt>
                <Txt x={284} y={618} color={B.sun}>
                  zrób przerwę w ciszy.
                </Txt>
              </>
            ) : (
              <Txt x={284} y={584} color={B.accent} weight={700}>
                Bezpiecznie dla uszu.
              </Txt>
            )}
            {!danger && sounding && (
              <Txt x={284} y={caution ? 652 : 618} color={B.muted}>
                {`impulsy: ${nSpikes <= 2 ? "nieliczne" : nSpikes <= 4 ? "częste" : "bardzo częste"}`}
              </Txt>
            )}
          </g>
        </>
      ) : (
        <>
          <g pointerEvents="none">
            <Txt x={20} y={392}>
              widok z góry
            </Txt>
          </g>
          {/* głowa z góry */}
          <SvgPart id="glowa" anchor={[HC.x + 44, HC.y - 60]}>
            <g transform={`rotate(${sp.th.toFixed(2)} ${HC.x} ${HC.y})`}>
              <ellipse cx={HC.x - 50} cy={HC.y} rx={7} ry={13} fill="#3a3850" stroke={B.muted} strokeWidth={1.5} />
              <ellipse cx={HC.x + 50} cy={HC.y} rx={7} ry={13} fill="#3a3850" stroke={B.muted} strokeWidth={1.5} />
              <circle cx={HC.x} cy={HC.y} r={48} fill="#2f2d42" stroke={B.muted} strokeWidth={2} />
              <path d={`M${HC.x - 9},${HC.y - 46} L${HC.x},${HC.y - 62} L${HC.x + 9},${HC.y - 46} Z`} fill="#3a3850" stroke={B.muted} strokeWidth={1.5} />
            </g>
            {sp.wh > 1 && (
              <g opacity={0.9}>
                <path d={`M${p(HC.x + 68 * Math.cos(rad(-150)), HC.y + 68 * Math.sin(rad(-150)))} A68,68 0 0 1 ${p(HC.x + 68 * Math.cos(rad(-40)), HC.y + 68 * Math.sin(rad(-40)))}`} fill="none" stroke={B.text} strokeWidth={3} />
                <path
                  d={`M${p(HC.x + 68 * Math.cos(rad(-30)), HC.y + 68 * Math.sin(rad(-30)))} L${p(HC.x + 58 * Math.cos(rad(-46)), HC.y + 58 * Math.sin(rad(-46)))} L${p(HC.x + 80 * Math.cos(rad(-44)), HC.y + 80 * Math.sin(rad(-44)))} Z`}
                  fill={B.text}
                />
              </g>
            )}
          </SvgPart>

          {/* kanał półkolisty z góry – obraca się razem z głową */}
          <SvgPart id="kanal" anchor={[RC.x + 70, RC.y - 84]}>
            <circle cx={RC.x} cy={RC.y} r={RR} fill="none" stroke={C_FLUID} strokeOpacity={0.18} strokeWidth={26} />
            <circle cx={RC.x} cy={RC.y} r={RR + 13} fill="none" stroke={B.muted} strokeWidth={2} />
            <circle cx={RC.x} cy={RC.y} r={RR - 13} fill="none" stroke={B.muted} strokeWidth={2} />
            {/* bańka kanału */}
            <circle cx={onRing(ampA, RR)[0]} cy={onRing(ampA, RR)[1]} r={27} fill={mix("#08081a", C_FLUID, 0.18)} stroke={B.muted} strokeWidth={2} />
          </SvgPart>
          <SvgPart id="plyn" anchor={[RC.x - 74, RC.y + 70]}>
            {Array.from({ length: 10 }, (_, i) => {
              const [x, y] = onRing(rad(sp.tf + i * 36), RR);
              return <circle key={i} cx={x} cy={y} r={5} fill="#bdf0fb" stroke={INK} strokeWidth={1} />;
            })}
            {flowArrow && (
              <g opacity={0.9}>
                <path d={flowArrow.d} fill="none" stroke="#bdf0fb" strokeWidth={3} />
                <path d={flowArrow.head} fill="#bdf0fb" />
              </g>
            )}
          </SvgPart>
          <SvgPart id="rzeski" anchor={[onRing(ampA, RR + 48)[0], onRing(ampA, RR + 48)[1]]}>
            <path
              d={`M${p(cupBase[0], cupBase[1])} Q${p(cupMid[0] - tg[0] * cup * 4, cupMid[1] - tg[1] * cup * 4)} ${p(cupTip[0], cupTip[1])}`}
              fill="none"
              stroke={cupBent ? B.accent : B.mint}
              strokeWidth={8}
              strokeLinecap="round"
            />
            {[-1, 0, 1].map((k) => {
              const b0 = onRing(ampA + k * 0.07, RR + 19);
              return <circle key={k} cx={b0[0]} cy={b0[1]} r={3} fill={cupBent ? C_SPIKE : B.muted} />;
            })}
          </SvgPart>

          {/* słupki prędkości */}
          <SvgPart id="predkosc" anchor={[630, 440]}>
            <Txt x={522} y={414} anchor="middle" size={25}>
              prędkość obrotu
            </Txt>
            {[
              { x: 456, v: sp.wh, c: B.text, t: "głowa" },
              { x: 554, v: sp.wf, c: C_FLUID, t: "płyn" },
            ].map((b) => {
              const h = 150 * clamp(b.v / OMEGA0, 0, 1);
              return (
                <g key={b.t}>
                  <rect x={b.x} y={430} width={34} height={150} rx={6} fill={B.panel} stroke={B.line} />
                  <rect x={b.x} y={580 - h} width={34} height={h} rx={6} fill={b.c} opacity={0.85} />
                  <Txt x={b.x + 17} y={608} anchor="middle" size={24} color={B.text}>
                    {b.t}
                  </Txt>
                </g>
              );
            })}
          </SvgPart>

          <g pointerEvents="none">
            <Txt x={20} y={638} color={bt.c} weight={700}>
              {bt.a}
            </Txt>
            <Txt x={20} y={666} color={B.text}>
              {bt.b}
            </Txt>
          </g>
        </>
      )}
    </SvgStage>
  );
}
