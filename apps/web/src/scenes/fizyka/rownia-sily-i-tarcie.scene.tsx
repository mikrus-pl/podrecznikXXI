/**
 * Równia pochyła: rozkład ciężaru, tarcie statyczne i kinetyczne, kąt graniczny (SVG, bez three.js). zespół: F1b
 *
 * Klocek o masie m na równi o kącie α (g = 10 m/s²). Wszystkie liczby liczone z modelu:
 *   Q = mg, Q∥ = mg·sin α (wzdłuż równi, w dół), Q⊥ = mg·cos α (w głąb równi), N = Q⊥,
 *   spoczynek, gdy tg α ≤ μs: tarcie statyczne T_s = Q∥ (a nie μs·N!),
 *   zsuwanie, gdy tg α > μs: T_k = μk·N w górę równi, a = g(sin α − μk·cos α),
 *   wjazd w górę z prędkością v0: T_k w dół równi, a = g(sin α + μk·cos α); po zatrzymaniu klocek zostaje,
 *   gdy tg α ≤ μs, albo zsuwa się z powrotem.
 * Kąty (`katy`): α przy podstawie, 90° − α między równią a pionem ciężaru, α między ciężarem a składową dociskającą –
 * dowód, że w trójkącie rozkładu ciężaru przy składowej dociskającej leży kąt α. Składowe podpisane mg·sin α i
 * mg·cos α (znak ∥ nie wyświetla się w czcionce portalu). Strzałki sił w skali (ciężar ≈ 58 px).
 * Wykres (`wykres`, tryb „tarcie”): mg·sin α (fioletowy), granica μs·mg·cos α (przerywana), rzeczywiste tarcie
 * (pomarańczowe): rośnie razem z Q∥ aż do kąta granicznego tg α_gr = μs, potem spada do μk·mg·cos α.
 * Przycisk „puść” (pauza / dalej): ruch klocka w czasie rzeczywistym (równia o długości `dlugosc`).
 *
 * Elementy (id → YAML `parts`): "rownia", "klocek", "ciezar", "skladowe", "reakcja", "tarcie", "katy", "osie",
 *   "wykres", "rachunek".
 *
 * Stan (`params` / `state` / `controls`):
 *   tryb ("tarcie") – "rozklad" | "tarcie",
 *   kat (30) – kąt nachylenia w stopniach, 0…katMax; katMax (60) – największy kąt (koniec osi wykresu),
 *   m (2) kg, mus (0.45), muk (0.25),
 *   skladowe (true) – składowe ciężaru, osie (false) – obrócone osie x, y, katy (false) – oznaczenia kątów,
 *   wykres (true) – wykres sił od kąta (tylko tryb „tarcie”),
 *   ruch ("spoczynek") – "spoczynek" (klocek położony na górze równi) | "w-gore" (pchnięty od dołu z prędkością v0),
 *   v0 (8) m/s, dlugosc (5) m – długość równi,
 *   pytanie (false) – krok z pytaniem (powtórka): bez tarcia, wykresu, rachunku i ruchu – odpowiedź zostaje zakryta.
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { Btn, runLabel, useRun, type Pt } from "./dzialo-newtona-wspolne";
import { F, FONT, clamp, fmt, rad } from "./svg-wspolne";
import { useStage } from "./wozek-sily-wspolne";
import { Napisy, Wektor, zIndeksem, type Napis } from "./zakret-i-sila-dosrodkowa-wspolne";

const G = 10;
const KOL = { q: F.violet, n: F.light, t: F.hot, v: F.cold, a: F.accent } as const;

const num = (v: unknown, d: number) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
};
/** liczba po polsku bez zbędnych zer */
const lb = (x: number, d = 1) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toLocaleString("pl-PL", { maximumFractionDigits: d });

interface Ruch {
  /** położenie klocka wzdłuż równi od dołu, m */
  s: number;
  /** prędkość wzdłuż równi (+ w górę), m/s */
  v: number;
  /** faza: 0 – stoi, 1 – jedzie w górę, 2 – zsuwa się */
  faza: 0 | 1 | 2;
}

export default function RowniaSilyITarcie() {
  const scene = useScene();
  // viewBox w pikselach płótna (na telefonie najwyżej ok. 1,17 raza większy – napisy zostają czytelne)
  const { ref: svgRef, W, H } = useStage(340, 340, 860);
  const kompakt = H < 430;
  const motion = scene.motion > 0;

  const tryb = String(useSceneValue("tryb", "tarcie")) === "rozklad" ? "rozklad" : "tarcie";
  const katMax = clamp(num(useSceneValue("katMax", 60), 60), 20, 80);
  const katDeg = clamp(num(useSceneValue("kat", 30), 30), 0, katMax);
  const m = clamp(num(useSceneValue("m", 2), 2), 0.1, 100);
  const mus = clamp(num(useSceneValue("mus", 0.45), 0.45), 0, 3);
  const muk = Math.min(mus, clamp(num(useSceneValue("muk", 0.25), 0.25), 0, 3));
  const skladowe = !!useSceneValue("skladowe", true);
  const osie = !!useSceneValue("osie", false);
  const katy = !!useSceneValue("katy", false);
  const wykresIn = !!useSceneValue("wykres", true);
  const wGore = String(useSceneValue("ruch", "spoczynek")) === "w-gore";
  const v0 = clamp(num(useSceneValue("v0", 8), 8), 0, 30);
  const L = clamp(num(useSceneValue("dlugosc", 5), 5), 1, 20);
  const pytanie = !!useSceneValue("pytanie", false);

  const tarcie = tryb === "tarcie";
  const wykres = tarcie && wykresIn && !wGore && !pytanie;
  const al = rad(katDeg);
  const sin = Math.sin(al);
  const cos = Math.cos(al);
  const Q = m * G;
  const Qr = Q * sin;
  const N = Q * cos;
  const Tsmax = mus * N;
  const Tk = muk * N;
  const stoiNaRowni = Qr <= Tsmax + 1e-9; // tg α ≤ μs
  const aZs = G * (sin - muk * cos); // zsuwanie (w dół, > 0 gdy przyspiesza)
  const aHam = G * (sin + muk * cos); // wjazd w górę (opóźnienie)
  const katGr = Math.atan(mus);

  // ── przebieg ruchu ──
  let dur = 0;
  let t1 = 0;
  let s1 = 0;
  let wyjezdza = false;
  if (pytanie) {
    dur = 0;
  } else if (tarcie && wGore && v0 > 0 && aHam > 0) {
    t1 = v0 / aHam;
    s1 = (v0 * v0) / (2 * aHam);
    if (s1 >= L) {
      wyjezdza = true;
      s1 = L;
      t1 = (v0 - Math.sqrt(Math.max(0, v0 * v0 - 2 * aHam * L))) / aHam;
    }
    dur = t1 + (!wyjezdza && !stoiNaRowni && aZs > 0 ? Math.sqrt((2 * s1) / aZs) : 0);
  } else if (tarcie && !wGore && !stoiNaRowni && aZs > 0) {
    dur = Math.sqrt((2 * L) / aZs);
  }
  const animuje = dur > 0;
  const run = useRun(`${tryb}|${katDeg}|${m}|${mus}|${muk}|${wGore}|${v0}|${L}|${scene.step}`, Math.max(0.01, dur), motion && animuje);
  const btn = runLabel(run, Math.max(0.01, dur), "puść");
  const t = animuje ? run.t : 0;
  const stan: Ruch = (() => {
    if (!tarcie) return { s: 0.62 * L, v: 0, faza: 0 };
    if (wGore) {
      if (!animuje) return { s: 0, v: 0, faza: 0 };
      if (t <= t1) return { s: v0 * t - 0.5 * aHam * t * t, v: v0 - aHam * t, faza: t < t1 ? 1 : 0 };
      const tt = t - t1;
      if (stoiNaRowni || wyjezdza) return { s: s1, v: 0, faza: 0 };
      return { s: Math.max(0, s1 - 0.5 * aZs * tt * tt), v: -aZs * tt, faza: tt > 0 && t < dur ? 2 : 0 };
    }
    if (stoiNaRowni || !animuje) return { s: L, v: 0, faza: 0 };
    return { s: Math.max(0, L - 0.5 * aZs * t * t), v: -aZs * t, faza: t > 0 && t < dur ? 2 : 0 };
  })();
  const naDole = tarcie && animuje && t >= dur - 1e-6 && stan.s <= 1e-6;
  // tarcie w tej chwili: faza 1 – w dół równi (T_k), faza 2 – w górę (T_k), spoczynek – statyczne w górę równi
  const ruchW = stan.faza === 1 ? 1 : stan.faza === 2 ? -1 : 0;
  const Tterasz = ruchW !== 0 ? Tk : stoiNaRowni ? Qr : Tk;
  // przed startem (klocek położony na górze, tg α > μs): pokazujemy już tarcie kinetyczne zsuwania
  const zwrotT = ruchW === 1 ? -1 : 1;

  // ── napisy ──
  const linie: Napis[] = [];
  if (!tarcie) {
    linie.push({ t: `α = ${lb(katDeg)}°, m = ${lb(m)} kg, Q = mg = ${lb(Q)} N`, c: F.muted });
    if (skladowe) {
      linie.push({ t: `zsuwająca: mg·sin α = ${lb(Qr)} N`, c: KOL.q, b: true });
      linie.push({ t: `dociskająca: mg·cos α = ${lb(N)} N`, c: KOL.q, b: true });
      linie.push({ t: `reakcja równi N = mg·cos α = ${lb(N)} N`, c: KOL.n });
    }
  } else {
    linie.push({ t: `α = ${lb(katDeg)}°, tg α = ${fmt(Math.tan(al), 2)}, μ_s = ${fmt(mus, 2)}, μ_k = ${fmt(muk, 2)}`, c: F.muted });
    if (pytanie) {
      linie.push({ t: `m = ${lb(m)} kg, Q = ${lb(Q)} N`, c: F.muted });
      linie.push({ t: "Stoi czy się zsuwa? Ile wynosi tarcie?", c: F.text, b: true });
    } else if (wGore) {
      linie.push({ t: `w górę: T_k = μ_k·N = ${lb(Tk, 2)} N w dół równi`, c: KOL.t });
      linie.push({ t: `a = g(sin α + μ_k cos α) = ${lb(aHam, 2)} m/s²`, c: KOL.a, b: true });
      if (!animuje || t >= t1 - 1e-6)
        linie.push(
          wyjezdza
            ? { t: "klocek dojeżdża do szczytu równi", c: F.text }
            : { t: `staje po ${lb(s1, 2)} m: ${stoiNaRowni ? "tg α ≤ μ_s → zostaje" : `tg α > μ_s → zsuwa się, a = ${lb(aZs, 2)} m/s²`}`, c: F.text, b: true },
        );
    } else if (stoiNaRowni) {
      linie.push({ t: `mg·sin α = ${lb(Qr, kompakt ? 1 : 2)} N ≤ μ_s·N = ${lb(Tsmax, kompakt ? 1 : 2)} N → stoi`, b: true });
      linie.push({ t: `tarcie statyczne T_s = mg·sin α = ${lb(Qr, 2)} N`, c: KOL.t, b: true });
    } else {
      linie.push({ t: `${kompakt ? "" : "mg·sin α = "}${lb(Qr, kompakt ? 1 : 2)} N > μ_s·N = ${lb(Tsmax, kompakt ? 1 : 2)} N → zsuwa się`, b: true, c: F.accent });
      linie.push({ t: `T_k = μ_k·N = ${lb(Tk, 2)} N, a = ${lb(aZs, 2)} m/s²`, c: KOL.t, b: true });
    }
    if (animuje && (t > 0 || !motion)) linie.push({ t: `t = ${fmt(t, 2)} s, prędkość ${fmt(Math.abs(stan.v), 1)} m/s`, c: F.muted });
  }

  // ── układ ──
  const szeroki = W >= 640 && wykres;
  const fs = 15;
  const gap = kompakt ? 19 : 21;
  const yTxt = 24;
  // na małym płótnie tylko najważniejsze wiersze rachunku
  const pokaz = kompakt ? (tarcie ? (wGore && !pytanie ? linie.slice(1, 4) : linie.slice(0, 3)) : linie.slice(1, 3)) : linie;
  const top = yTxt + (pokaz.length - 1) * gap + 18;
  const ghStos = kompakt ? 104 : 128;
  const yB = !tarcie ? H - 28 : wykres && !szeroki ? H - 56 - ghStos - 10 : H - 70;
  const lewyX = 24;
  const panelW = szeroki ? W * 0.56 : W;
  const availW = panelW - lewyX - 24;
  const availH = yB - top;
  // równia dopasowana do bieżącego kąta (klocek i strzałki mają stałą skalę)
  const Lpx = Math.min(availW, availH / Math.max(0.25, sin));
  const A: Pt = { x: lewyX, y: yB };
  const u: Pt = { x: cos, y: -sin };
  const nOut: Pt = { x: -sin, y: -cos };
  const Ct: Pt = { x: A.x + Lpx * cos, y: A.y - Lpx * sin };
  const wb = kompakt ? (tarcie ? 42 : 52) : tarcie ? 52 : 66;
  const hb = kompakt ? (tarcie ? 26 : 34) : tarcie ? 34 : 42;
  const d0 = wb / 2 + 8;
  const d1 = Lpx - wb / 2 - 34;
  const dBl = !tarcie ? Lpx * 0.55 : d0 + (d1 - d0) * clamp(stan.s / L, 0, 1);
  const add = (p: Pt, d: Pt, k: number): Pt => ({ x: p.x + d.x * k, y: p.y + d.y * k });
  const B = add(add(A, u, dBl), nOut, hb / 2);
  const kontakt = add(A, u, dBl);
  // długość strzałki ciężaru, px; w trybie „rozkład” tyle, ile mieści się pod klockiem – kąty i podpisy składowych
  // potrzebują miejsca, inaczej łuki i napisy przy klocku nachodzą na siebie
  const Lq = tarcie ? (kompakt ? 42 : 66) : clamp(H - 38 - B.y, 84, kompakt ? 120 : 160);
  const kF = Lq / Q;

  const rogi = [add(add(B, u, -wb / 2), nOut, -hb / 2), add(add(B, u, wb / 2), nOut, -hb / 2), add(add(B, u, wb / 2), nOut, hb / 2), add(add(B, u, -wb / 2), nOut, hb / 2)]
    .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ");

  // ── wykres sił od kąta ──
  let wykresEl = null;
  if (wykres) {
    const gx = szeroki ? panelW + 8 : 16;
    const gy = szeroki ? top : yB + 10;
    const gw = szeroki ? W - panelW - 24 : W - 32;
    const gh = szeroki ? yB - top : ghStos;
    const x0 = gx + 38;
    const x1 = gx + gw - 8;
    const y0 = gy + gh - 20;
    const y1 = gy + 18;
    const aMaxW = katMax;
    const px = (deg: number) => x0 + ((x1 - x0) * deg) / aMaxW;
    const py = (f: number) => y0 - ((y0 - y1) * f) / Q;
    const sciezka = (f: (a: number) => number, od = 0, doK = aMaxW) => {
      let d = "";
      for (let k = 0; k <= 60; k++) {
        const deg = od + ((doK - od) * k) / 60;
        d += `${k ? "L" : "M"}${px(deg).toFixed(1)},${py(f(rad(deg))).toFixed(1)}`;
      }
      return d;
    };
    const gr = (katGr * 180) / Math.PI;
    const tReal = (a: number) => (Math.tan(a) <= mus ? Q * Math.sin(a) : muk * Q * Math.cos(a));
    const ticks = [0, 15, 30, 45, 60, 75].filter((d) => d <= aMaxW);
    wykresEl = (
      <SvgPart id="wykres" anchor={[x1 - 14, y1 + 10]}>
        <rect x={gx} y={gy} width={gw} height={gh} rx={10} fill={F.panel} />
        <line x1={x0} y1={y0} x2={x1} y2={y0} stroke={F.muted} strokeWidth={1.3} />
        <line x1={x0} y1={y0} x2={x0} y2={y1 - 6} stroke={F.muted} strokeWidth={1.3} />
        {ticks.map((d) => (
          <g key={d}>
            <line x1={px(d)} y1={y0} x2={px(d)} y2={y0 + 4} stroke={F.muted} />
            <text x={px(d)} y={y0 + 16} textAnchor="middle" fontSize={13} fill={F.muted} fontFamily={FONT}>
              {d}°
            </text>
          </g>
        ))}
        <text x={x0 - 6} y={py(Q) + 4} textAnchor="end" fontSize={13} fill={F.muted} fontFamily={FONT}>
          {lb(Q)}
        </text>
        <text x={x0 - 6} y={y0 + 4} textAnchor="end" fontSize={13} fill={F.muted} fontFamily={FONT}>
          0
        </text>
        <text x={x0 + 4} y={y1 - 4} fontSize={13} fill={F.text} fontFamily={FONT} fontWeight={600}>
          siła, N
        </text>
        <path d={sciezka((a) => Q * Math.sin(a))} fill="none" stroke={KOL.q} strokeWidth={2.2} />
        <path d={sciezka((a) => mus * Q * Math.cos(a))} fill="none" stroke={KOL.t} strokeWidth={1.8} strokeDasharray="6 5" opacity={0.85} />
        <path d={sciezka(tReal, 0, Math.min(gr, aMaxW))} fill="none" stroke={KOL.t} strokeWidth={3.4} />
        {gr < aMaxW && (
          <>
            <path d={sciezka(tReal, gr + 0.01, aMaxW)} fill="none" stroke={KOL.t} strokeWidth={3.4} />
            <line x1={px(gr)} y1={py(Q * Math.sin(katGr))} x2={px(gr)} y2={py(muk * Q * Math.cos(katGr))} stroke={KOL.t} strokeWidth={1.4} strokeDasharray="2 3" />
            <text x={px(gr)} y={y0 - 6} textAnchor="middle" fontSize={13} fill={KOL.t} fontFamily={FONT} fontWeight={600}>
              {zIndeksem("α_{gr}")}
            </text>
          </>
        )}
        <line x1={px(katDeg)} y1={y0} x2={px(katDeg)} y2={y1} stroke={KOL.a} strokeWidth={1.6} />
        <circle cx={px(katDeg)} cy={py(tReal(al))} r={5} fill={KOL.t} stroke={F.ink} strokeWidth={1.5} />
        <text x={x1} y={py(Q * Math.sin(rad(aMaxW))) + (szeroki ? -8 : 14)} textAnchor="end" fontSize={13} fill={KOL.q} fontFamily={FONT} fontWeight={600}>
          mg·sin α
        </text>
        <text x={px(Math.min(aMaxW * 0.18, 10))} y={py(mus * Q) - 6} fontSize={13} fill={KOL.t} fontFamily={FONT} fontWeight={600}>
          {zIndeksem("μ_s·N")}
        </text>
      </SvgPart>
    );
  }

  // ── strzałki ──
  const pokazSily = !naDole;
  const Qend: Pt = { x: B.x, y: B.y + Q * kF };
  const QrEnd = add(B, u, -Qr * kF);
  const QpEnd = add(B, nOut, -N * kF);
  const tStart = add(kontakt, u, 0);
  const pokazT = tarcie && !pytanie && Tterasz > 0.01 && !(wGore && !animuje);

  const luk = (c: Pt, r: number, a1: number, a2: number) => {
    // kąty w układzie ekranu (rad), łuk od a1 do a2 krótszą drogą
    const p1 = { x: c.x + r * Math.cos(a1), y: c.y + r * Math.sin(a1) };
    const p2 = { x: c.x + r * Math.cos(a2), y: c.y + r * Math.sin(a2) };
    const sweep = ((a2 - a1 + Math.PI * 4) % (Math.PI * 2)) < Math.PI ? 1 : 0;
    return `M${p1.x.toFixed(1)},${p1.y.toFixed(1)} A${r},${r} 0 0 ${sweep} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`;
  };
  const kQ = Math.PI / 2; // ciężar: w dół
  const kQr = Math.atan2(-u.y, -u.x); // w dół równi
  const kQp = Math.atan2(-nOut.y, -nOut.x); // w głąb równi
  const etykieta = (c: Pt, r: number, a1: number, a2: number, t: string) => {
    const am = (a1 + a2) / 2;
    return (
      <text x={c.x + r * Math.cos(am)} y={c.y + r * Math.sin(am) + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={KOL.a} fontFamily={FONT} stroke={F.ink} strokeWidth={3} paintOrder="stroke">
        {t}
      </text>
    );
  };

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`}>
      <SvgPart id="rachunek">
        <Napisy x={16} y={yTxt} lines={pokaz} size={fs} gap={gap} />
      </SvgPart>
      <SvgPart id="rownia" anchor={[A.x + Lpx * cos * 0.72, yB - 14]}>
        {katDeg > 0.2 ? (
          <polygon points={`${A.x},${A.y} ${Ct.x.toFixed(1)},${Ct.y.toFixed(1)} ${Ct.x.toFixed(1)},${A.y}`} fill="rgba(255,255,255,0.06)" stroke={F.metal} strokeWidth={1.8} strokeLinejoin="round" />
        ) : (
          <rect x={A.x} y={A.y} width={Lpx} height={10} fill="rgba(255,255,255,0.08)" stroke={F.metal} strokeWidth={1.6} />
        )}
        <line x1={A.x - 10} y1={yB} x2={Math.max(Ct.x, A.x + Lpx) + 12} y2={yB} stroke={F.dim} strokeWidth={1.4} />
      </SvgPart>
      {katy && katDeg > 0.2 && (
        <SvgPart id="katy" anchor={[B.x + 34, B.y + 54]}>
          <path d={luk(A, 46, -al, 0)} fill="none" stroke={KOL.a} strokeWidth={2} />
          {etykieta(A, 62, -al, 0, "α")}
          <path d={luk(B, Lq * 0.37, kQr, kQ)} fill="none" stroke={KOL.a} strokeWidth={2} />
          {etykieta(B, Lq * 0.61, kQr, kQ, "90° − α")}
          <path d={luk(B, Lq * 0.49, kQ, kQp)} fill="none" stroke={KOL.a} strokeWidth={2} />
          {etykieta(B, Lq * 0.64, kQ, kQp, "α")}
        </SvgPart>
      )}
      {osie && (
        <SvgPart id="osie" anchor={[add(B, u, 92).x, add(B, u, 92).y - 18]}>
          <g stroke={F.muted} strokeWidth={1.3} strokeDasharray="4 4">
            <line x1={add(B, u, -96).x} y1={add(B, u, -96).y} x2={add(B, u, 96).x} y2={add(B, u, 96).y} />
            <line x1={add(B, nOut, -86).x} y1={add(B, nOut, -86).y} x2={add(B, nOut, 86).x} y2={add(B, nOut, 86).y} />
          </g>
          <text x={add(B, u, 104).x} y={add(B, u, 104).y + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={F.muted} fontFamily={FONT}>
            x
          </text>
          <text x={add(B, nOut, 96).x} y={add(B, nOut, 96).y + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={F.muted} fontFamily={FONT}>
            y
          </text>
        </SvgPart>
      )}
      <SvgPart id="klocek" anchor={[add(B, nOut, 34).x - 30, add(B, nOut, 34).y]}>
        <polygon points={rogi} fill="#2b2943" stroke={F.metal} strokeWidth={2} strokeLinejoin="round" />
      </SvgPart>
      {pokazSily && (
        <>
          {skladowe && (
            <SvgPart id="skladowe" anchor={[QrEnd.x - 18, QrEnd.y - 14]}>
              <g strokeDasharray="5 4" opacity={0.75}>
                <line x1={Qend.x} y1={Qend.y} x2={QrEnd.x} y2={QrEnd.y} stroke={KOL.q} strokeWidth={1.2} />
                <line x1={Qend.x} y1={Qend.y} x2={QpEnd.x} y2={QpEnd.y} stroke={KOL.q} strokeWidth={1.2} />
              </g>
              <Wektor from={B} to={QrEnd} color={KOL.q} label={kompakt && tarcie ? undefined : "mg·sin α"} size={14} width={2.6} opacity={0.9} />
              <Wektor from={B} to={QpEnd} color={KOL.q} label={kompakt && tarcie ? undefined : "mg·cos α"} size={14} width={2.6} opacity={0.9} />
            </SvgPart>
          )}
          <SvgPart id="ciezar" anchor={[Qend.x + 22, Qend.y - 6]}>
            <Wektor from={B} to={Qend} color={KOL.q} label="Q" size={15} />
          </SvgPart>
          <SvgPart id="reakcja" anchor={[add(B, nOut, hb / 2 + N * kF).x - 22, add(B, nOut, hb / 2 + N * kF).y]}>
            <Wektor from={add(B, nOut, hb / 2)} to={add(B, nOut, hb / 2 + N * kF)} color={KOL.n} label="N" size={15} />
          </SvgPart>
          {pokazT && (
            <SvgPart id="tarcie" anchor={[add(tStart, u, zwrotT * (Tterasz * kF + 18)).x, add(tStart, u, zwrotT * (Tterasz * kF + 18)).y + 20]}>
              <Wektor from={tStart} to={add(tStart, u, zwrotT * Tterasz * kF)} color={KOL.t} label={ruchW === 0 && stoiNaRowni ? "T_s" : "T_k"} size={15} dy={-18} />
            </SvgPart>
          )}
          {tarcie && ruchW !== 0 && Math.abs(stan.v) > 0.05 && (
            <Wektor from={add(add(B, nOut, hb / 2 + 12), u, -ruchW * 6)} to={add(add(B, nOut, hb / 2 + 12), u, ruchW * clamp(Math.abs(stan.v) * 7, 14, 56))} color={KOL.v} label="v" size={14} width={2.6} />
          )}
        </>
      )}
      {wykresEl}
      {tarcie && animuje ? (
        <Btn x={16} y={H - 48} w={124} label={btn.label} icon={btn.icon} on={run.toggle} />
      ) : tarcie && !wGore && !pytanie ? (
        <text x={16} y={H - 22} fontSize={15} fill={F.muted} fontFamily={FONT}>
          klocek stoi
        </text>
      ) : null}
      {naDole && (
        <text x={W - 16} y={H - 22} textAnchor="end" fontSize={15} fill={F.text} fontFamily={FONT}>
          {`na dole po ${fmt(dur, 2)} s`}
        </text>
      )}
    </SvgStage>
  );
}
