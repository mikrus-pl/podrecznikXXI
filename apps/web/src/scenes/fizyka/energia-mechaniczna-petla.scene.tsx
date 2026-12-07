/**
 * Pionowa pętla: zasada zachowania energii i warunek nieoderwania się (SVG, bez three.js). zespół: F1b
 *
 * Wózek (punkt materialny) rusza bez prędkości z wysokości h po gładkim torze (bez tarcia i oporu powietrza):
 * pochylnia, krótki poziomy odcinek i pionowa pętla o promieniu R (wózek jedzie po wewnętrznej stronie, bez kół
 * trzymających go od spodu szyny). Liczone z modelu (g = 10 m/s²):
 *   na pętli w punkcie o kącie θ od dołu: y = R(1 − cos θ), v² = 2g(h − y),
 *   reakcja toru N = m·v²/R + m·g·cos θ, czyli N / mg = 2h/R − 2 + 3·cos θ,
 *   h ≤ R      – wózek wjeżdża na wysokość h (tam N ≥ 0) i zjeżdża z powrotem,
 *   R < h < 2,5R – w miejscu, gdzie N spada do zera (cos θ = (2 − 2h/R)/3), wózek odrywa się od toru i leci
 *                po paraboli, aż uderzy w tor,
 *   h ≥ 2,5R   – przejeżdża przez szczyt (tam v² = 2g(h − 2R) ≥ gR) i wyjeżdża z pętli.
 * Ruch w czasie rzeczywistym (całkowanie po drodze małymi krokami). Strzałki na pętli: ciężar (fioletowy) i reakcja
 * toru (żółta, do środka pętli), w skali (ciężar = 22 px; reakcja najwyżej 100 px, wartość w podpisie).
 *
 * Elementy (id → YAML `parts`): "wozek", "tor", "petla", "start", "szczyt", "oderwanie", "rachunek".
 *
 * Stan (`params` / `state` / `controls`): h (8) m – wysokość startu, 0,5–14; R (4) m – promień pętli;
 *   sily (true) – strzałki ciężaru i reakcji toru.
 */
import { useMemo } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { Btn, runLabel, useRun, type Pt } from "./dzialo-newtona-wspolne";
import { F, FONT, clamp } from "./svg-wspolne";
import { useStage } from "./wozek-sily-wspolne";
import { Napisy, Wektor, type Napis } from "./zakret-i-sila-dosrodkowa-wspolne";

const G = 10;
/** największa wysokość startu (skala rysunku), m */
const H_MAX = 14;
const TG_POCH = Math.tan((50 * Math.PI) / 180);
/** poziomy odcinek przed pętlą, m */
const PROSTY = 4;

const num = (v: unknown, d: number) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
};
const lb = (x: number, d = 1) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toLocaleString("pl-PL", { maximumFractionDigits: d });

interface Probka {
  t: number;
  x: number;
  y: number;
  /** kierunek ruchu (rad, układ z osią y w górę) */
  kat: number;
  v: number;
  /** na pętli: kąt θ od dołu; poza pętlą: NaN */
  th: number;
  /** N / mg na pętli */
  n: number;
  /** po oderwaniu (lot) */
  lot: boolean;
}

type Wynik = "wraca" | "odrywa" | "przejezdza";

/** Przebieg ruchu: próbki co ok. 2 cm drogi (albo 5 ms lotu). */
function przebieg(h: number, R: number): { pr: Probka[]; wynik: Wynik; thD: number } {
  const pr: Probka[] = [];
  let t = 0;
  let vPrev = 0;
  const ds = 0.02;
  const push = (x: number, y: number, kat: number, th: number, n: number, lot = false) => {
    const v = Math.sqrt(Math.max(0, 2 * G * (h - y)));
    if (pr.length) t += ds / Math.max(0.05, (v + vPrev) / 2);
    vPrev = v;
    pr.push({ t, x, y, kat, v, th, n, lot });
  };
  // pochylnia
  const xStart = -PROSTY - h / TG_POCH;
  const dl = Math.hypot(h / TG_POCH, h);
  const katP = -Math.atan2(h, h / TG_POCH);
  for (let s = 0; s <= dl; s += ds) {
    const f = s / dl;
    push(xStart + (h / TG_POCH) * f, h * (1 - f), katP, NaN, 1);
  }
  for (let s = 0; s <= PROSTY; s += ds) push(-PROSTY + s, 0, 0, NaN, 1);
  // pętla
  const cosD = (2 - (2 * h) / R) / 3;
  const wynik: Wynik = h <= R ? "wraca" : h < 2.5 * R ? "odrywa" : "przejezdza";
  const thMax = wynik === "wraca" ? Math.acos(clamp(1 - h / R, -1, 1)) : wynik === "odrywa" ? Math.acos(clamp(cosD, -1, 1)) : 2 * Math.PI;
  for (let th = 0; th <= thMax + 1e-9; th += ds / R) {
    const thc = Math.min(th, thMax);
    push(R * Math.sin(thc), R - R * Math.cos(thc), thc, thc, (2 * h) / R - 2 + 3 * Math.cos(thc));
    if (thc >= thMax) break;
  }
  if (wynik === "przejezdza") for (let s = ds; s <= R + 3; s += ds) push(s, 0, 0, NaN, 1);
  if (wynik === "odrywa") {
    // lot po paraboli od punktu oderwania, aż wózek znów dotknie toru (wyjdzie poza okrąg) albo ziemi
    const thD = thMax;
    let x = R * Math.sin(thD);
    let y = R - R * Math.cos(thD);
    const v0 = Math.sqrt(Math.max(0, 2 * G * (h - y)));
    let vx = v0 * Math.cos(thD);
    let vy = v0 * Math.sin(thD);
    const dt = 0.005;
    let wewnatrz = false;
    for (let i = 0; i < 2000; i++) {
      x += vx * dt;
      y += vy * dt - 0.5 * G * dt * dt;
      vy -= G * dt;
      t += dt;
      pr.push({ t, x, y, kat: Math.atan2(vy, vx), v: Math.hypot(vx, vy), th: NaN, n: 0, lot: true });
      const r = Math.hypot(x, y - R);
      if (r < R - 0.02) wewnatrz = true;
      if ((wewnatrz && r >= R) || y <= 0) break;
    }
    return { pr, wynik, thD };
  }
  return { pr, wynik, thD: NaN };
}

export default function Petla() {
  const scene = useScene();
  // viewBox w pikselach płótna (na telefonie najwyżej ok. 1,17 raza większy – napisy zostają czytelne)
  const { ref: svgRef, W, H } = useStage(340, 340, 860);
  const kompakt = H < 420;
  const gap = kompakt ? 19 : 21;
  const motion = scene.motion > 0;

  const h = clamp(num(useSceneValue("h", 8), 8), 0.5, H_MAX);
  const R = clamp(num(useSceneValue("R", 4), 4), 1, 6);
  const sily = !!useSceneValue("sily", true);

  const { pr, wynik, thD } = useMemo(() => przebieg(h, R), [h, R]);
  const dur = pr[pr.length - 1]!.t;
  const run = useRun(`${h}|${R}|${scene.step}`, dur, motion);
  const btn = runLabel(run, dur, "puść");
  // próbka w bieżącej chwili (wyszukiwanie binarne)
  let lo = 0;
  let hi = pr.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (pr[mid]!.t <= run.t) lo = mid;
    else hi = mid;
  }
  const p = pr[lo]!;

  // ── skala ──
  const xMin = -PROSTY - H_MAX / TG_POCH - 0.3;
  const xMaxM = R + 3;
  const yTop = 24 + (kompakt ? 1 : 3) * gap + 26;
  const yG = H - 62;
  const k = Math.min((yG - yTop) / Math.max(H_MAX, 2 * R), (W - 36) / (xMaxM - xMin));
  const X = (x: number) => 18 + (x - xMin) * k;
  const Y = (y: number) => yG - y * k;
  const C: Pt = { x: X(0), y: Y(R) };

  // ── napisy ──
  const linie: Napis[] = [];
  linie.push({ t: `h = ${lb(h)} m = ${lb(h / R, 2)}·R, R = ${lb(R)} m, g = 10 m/s²`, c: F.muted });
  linie.push({ t: kompakt ? `w szczycie trzeba v² ≥ gR = ${lb(G * R)} m²/s²` : `na szczycie potrzeba v² ≥ g·R = ${lb(G * R)} m²/s² (wtedy N ≥ 0)`, c: F.light });
  if (wynik === "przejezdza") {
    const v2 = 2 * G * (h - 2 * R);
    const nS = lb((2 * h) / R - 5, 2);
    linie.push({ t: kompakt ? `szczyt: v² = ${lb(v2)} m²/s², N = ${nS}·mg` : `szczyt: v² = 2g(h − 2R) = ${lb(v2)} m²/s², N = ${nS}·mg`, c: F.accent, b: true });
  } else if (wynik === "odrywa") {
    const yD = R - R * Math.cos(thD);
    linie.push({ t: kompakt ? `N = 0 na wysokości ${lb(yD)} m – odpada` : `N spada do zera na wysokości ${lb(yD)} m – wózek odpada`, c: F.plus, b: true });
  } else {
    linie.push({ t: kompakt ? `wjeżdża na ${lb(h)} m i wraca (N ≥ 0)` : `wjeżdża na ${lb(h)} m (N ≥ 0) i zjeżdża z powrotem`, c: F.text, b: true });
  }
  if (Number.isFinite(p.th) && run.t > 0 && run.t < dur) linie.push({ t: `teraz: wysokość ${lb(p.y)} m, v = ${lb(p.v)} m/s, N = ${lb(Math.max(0, p.n), 2)}·mg`, c: F.muted });

  // ── tor ──
  const tor = `M${X(-PROSTY - H_MAX / TG_POCH).toFixed(1)},${Y(H_MAX).toFixed(1)} L${X(-PROSTY).toFixed(1)},${Y(0).toFixed(1)} L${X(R + 3).toFixed(1)},${Y(0).toFixed(1)}`;
  const lot = pr.filter((q) => q.lot);
  const lotPath = lot.length > 1 ? lot.map((q, i) => `${i ? "L" : "M"}${X(q.x).toFixed(1)},${Y(q.y).toFixed(1)}`).join(" ") : "";
  const ptD: Pt | null = Number.isFinite(thD) ? { x: X(R * Math.sin(thD)), y: Y(R - R * Math.cos(thD)) } : null;
  const xStart = X(-PROSTY - h / TG_POCH);

  // wózek
  const wx = X(p.x);
  const wy = Y(p.y);
  const rot = (-p.kat * 180) / Math.PI;
  // normalna do toru po stronie wózka (na pętli: do środka); wózek stoi „na” torze
  const nIn: Pt = Number.isFinite(p.th) ? { x: -Math.sin(p.th), y: -Math.cos(p.th) } : { x: -Math.sin(p.kat), y: -Math.cos(p.kat) };
  const off = p.lot ? 0 : 7;
  const wc: Pt = { x: wx + nIn.x * off, y: wy + nIn.y * off };
  const naPetli = Number.isFinite(p.th) && !p.lot;
  /** kierunek jazdy po pętli (współrzędne ekranu) */
  const tor1: Pt = naPetli ? { x: Math.cos(p.th), y: -Math.sin(p.th) } : { x: 1, y: 0 };
  /** ciężar = 22 px; reakcja w tej samej skali, ale nie dłuższa niż 100 px (wartość w podpisie) */
  const kQ = 22;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`}>
      <SvgPart id="rachunek">
        <Napisy x={16} y={24} lines={kompakt ? linie.slice(1, 3) : linie} size={15} gap={gap} />
      </SvgPart>
      <SvgPart id="tor" anchor={[X(-PROSTY - 2), Y(1.6)]}>
        <line x1={10} y1={yG} x2={W - 10} y2={yG} stroke={F.dim} strokeWidth={1.2} />
        <path d={tor} fill="none" stroke={F.metal} strokeWidth={3.2} strokeLinejoin="round" />
      </SvgPart>
      <SvgPart id="petla" anchor={[C.x + R * k + 20, C.y]}>
        <circle cx={C.x} cy={C.y} r={R * k} fill="none" stroke={F.metal} strokeWidth={3.2} />
      </SvgPart>
      <SvgPart id="szczyt" anchor={[C.x - R * k - 24, Y(2 * R)]}>
        <line x1={X(-PROSTY - 2 * R / TG_POCH) - 4} y1={Y(2 * R)} x2={C.x + R * k + 26} y2={Y(2 * R)} stroke={F.light} strokeOpacity={0.55} strokeWidth={1.2} strokeDasharray="5 5" />
        <text x={C.x + R * k + 30} y={Y(2 * R) + 5} fontSize={14} fill={F.light} fontFamily={FONT} fontWeight={600}>
          2R
        </text>
      </SvgPart>
      <SvgPart id="start" anchor={[xStart - 26, Y(h) - 4]}>
        <line x1={xStart} y1={Y(h)} x2={C.x + R * k + 26} y2={Y(h)} stroke={F.accent} strokeOpacity={0.5} strokeWidth={1.2} strokeDasharray="2 5" />
        <circle cx={xStart} cy={Y(h)} r={4} fill={F.accent} />
        <text x={xStart + 8} y={Y(h) - 8} fontSize={14} fill={F.accent} fontFamily={FONT} fontWeight={700}>
          {`h = ${lb(h)} m`}
        </text>
      </SvgPart>
      {lotPath && <path d={lotPath} fill="none" stroke={F.plus} strokeWidth={1.8} strokeDasharray="4 4" />}
      {ptD && (
        <SvgPart id="oderwanie" anchor={[ptD.x + 22, ptD.y - 20]}>
          <circle cx={ptD.x} cy={ptD.y} r={6} fill="none" stroke={F.plus} strokeWidth={2.4} />
          <text
            x={ptD.x + ((ptD.x - C.x) / (R * k)) * 30}
            y={ptD.y + ((ptD.y - C.y) / (R * k)) * 26 + 5}
            textAnchor="middle"
            fontSize={14}
            fill={F.plus}
            fontFamily={FONT}
            fontWeight={700}
            stroke={F.ink}
            strokeWidth={3}
            paintOrder="stroke"
          >
            N = 0
          </text>
        </SvgPart>
      )}
      <SvgPart id="wozek" anchor={[wc.x + 24, wc.y - 24]}>
        <g transform={`translate(${wc.x.toFixed(1)} ${wc.y.toFixed(1)}) rotate(${(Number.isFinite(p.th) && !p.lot ? (-p.th * 180) / Math.PI : rot).toFixed(1)})`}>
          <rect x={-12} y={-7} width={24} height={14} rx={4} fill={F.accent} stroke={F.ink} strokeWidth={1.4} />
        </g>
      </SvgPart>
      {sily && naPetli && run.t > 0 && (
        <g>
          {/* obie strzałki lekko rozsunięte wzdłuż toru, żeby w szczycie (obie w dół) nie nachodziły na siebie */}
          <Wektor from={{ x: wc.x - tor1.x * 6, y: wc.y - tor1.y * 6 }} to={{ x: wc.x - tor1.x * 6, y: wc.y - tor1.y * 6 + kQ }} color={F.violet} label="mg" size={13.5} dx={-tor1.x * 16} />
          {p.n > 0.02 && (
            <Wektor
              from={{ x: wc.x + tor1.x * 6, y: wc.y + tor1.y * 6 }}
              to={{ x: wc.x + tor1.x * 6 + nIn.x * Math.min(100, kQ * p.n), y: wc.y + tor1.y * 6 + nIn.y * Math.min(100, kQ * p.n) }}
              color={F.light}
              label={`N = ${lb(p.n, 1)}·mg`}
              size={13.5}
              dx={tor1.x * 34}
            />
          )}
        </g>
      )}
      <Btn x={16} y={H - 48} w={124} label={btn.label} icon={btn.icon} on={run.toggle} />
    </SvgStage>
  );
}
