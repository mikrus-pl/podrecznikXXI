/**
 * Masa i gęstość (SVG, bez three.js). zespół: f7 – fizyka kl. VII SP, lekcje „Masa i gęstość” i „Doświadczenie:
 * wyznaczamy gęstość”. Liczby liczone z modelu (m = ρ · V), nie wpisane na sztywno.
 *
 * Tryby (`tryb`):
 *   "porownanie" – waga elektroniczna i stos sześciennych kostek o objętości 1 cm³ każda (powiększone) z wybranej
 *                  `substancja`. Suwak `V` (1–8 cm³) dokłada kostki: masa rośnie proporcjonalnie, a iloraz m : V
 *                  zostaje ten sam – to gęstość substancji. Inna substancja – inna masa tej samej objętości.
 *   "stany"      – ta sama substancja (woda) w trzech stanach skupienia, w okienkach tej samej wielkości:
 *                  lód (ażurowa sieć sześciokątów), woda (cząsteczki ciasno, bez porządku), para wodna
 *                  (2 cząsteczki – naprawdę w tak małym okienku zwykle nie ma żadnej: w parze o temp. 100 °C
 *                  cząsteczki są średnio ok. 12 razy dalej od siebie niż w wodzie). Pod okienkami gęstości:
 *                  920 kg/m³, 1000 kg/m³, 0,6 kg/m³ (para 100 °C). Przycisk „ruch cząsteczek” – 6 s ruchu
 *                  (drgania w lodzie, przepychanie w wodzie, swobodny lot w parze), potem stop.
 *   "pomiar"     – wyznaczanie gęstości:
 *                  `cialo: klocek` – prostopadłościan na wadze, krawędzie zmierzone przymiarem (linijka pod klockiem,
 *                  działka 1 mm); V = a · b · c, ρ = m : V. `material`: aluminium 5,0 × 4,0 × 2,0 cm (108,0 g),
 *                  stal 5,0 × 2,0 × 2,0 cm (156,0 g), miedz 4,0 × 2,5 × 2,0 cm (178,0 g),
 *                  drewno (sosnowe) 8,0 × 5,0 × 3,0 cm (60,0 g).
 *                  `cialo: kamien` – kamień 52,0 g; cylinder miarowy (działka 2 ml) z 50 ml wody, `zanurz` – kamień
 *                  na dnie, woda podnosi się do 70 ml; V = 70 ml − 50 ml = 20 cm³, ρ = 2,6 g/cm³.
 *                  `odczyt: false` – bez wyniku (uczeń liczy sam z odczytów wagi i przymiaru/cylindra).
 *
 * Elementy (id → YAML `parts`):
 *   porownanie: "waga", "kostki", "kostka", "rachunek"
 *   stany:      "lod", "woda", "para", "gestosci"
 *   pomiar:     "waga", "klocek", "przymiar", "kamien", "cylinder", "rachunek"
 * Stan (`params` / `state` / `controls`):
 *   tryb ("porownanie"), substancja ("zelazo": drewno | lod | aluminium | zelazo | olow | zloto), V (1),
 *   cialo ("klocek" | "kamien"), material ("aluminium"), zanurz (false), odczyt (true).
 */
import { type ReactNode } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { Btn, runLabel, useRun } from "./dzialo-newtona-wspolne";
import { F, FONT, clamp, fmt, useElementSize } from "./svg-wspolne";

/* ───────────────────────── dane ───────────────────────── */

const SUBSTANCJE: Record<string, { nazwa: string; rho: number; kolor: string; brzeg: string }> = {
  drewno: { nazwa: "drewno sosnowe", rho: 0.5, kolor: "#9b7652", brzeg: "#c9a27a" },
  lod: { nazwa: "lód", rho: 0.92, kolor: "#5d8fa3", brzeg: "#a9dcec" },
  aluminium: { nazwa: "aluminium", rho: 2.7, kolor: "#8e95ad", brzeg: "#d3d8ea" },
  zelazo: { nazwa: "żelazo", rho: 7.8, kolor: "#5f6577", brzeg: "#a4abc2" },
  olow: { nazwa: "ołów", rho: 11.3, kolor: "#4d5263", brzeg: "#8a90a6" },
  zloto: { nazwa: "złoto", rho: 19.3, kolor: "#b8902e", brzeg: "#f2c14e" },
};

const KLOCKI: Record<string, { nazwa: string; rho: number; a: number; b: number; c: number; kolor: string; brzeg: string }> = {
  aluminium: { nazwa: "aluminium", rho: 2.7, a: 5, b: 4, c: 2, kolor: "#8e95ad", brzeg: "#d3d8ea" },
  stal: { nazwa: "stal", rho: 7.8, a: 5, b: 2, c: 2, kolor: "#5f6577", brzeg: "#a4abc2" },
  miedz: { nazwa: "miedź", rho: 8.9, a: 4, b: 2.5, c: 2, kolor: "#9a5c3c", brzeg: "#d98a5a" },
  drewno: { nazwa: "drewno sosnowe", rho: 0.5, a: 8, b: 5, c: 3, kolor: "#9b7652", brzeg: "#c9a27a" },
};

const KAMIEN_M = 52; // g
const KAMIEN_V = 20; // cm³
const WODA_V = 50; // ml

/** liczba po polsku bez zbędnych zer (do `d` miejsc) */
const pl = (x: number, d = 2) => {
  const r = Math.round(x * 10 ** d) / 10 ** d;
  return r.toLocaleString("pl-PL", { maximumFractionDigits: d });
};

/* ───────────────────────── rysunki ───────────────────────── */

/** Prostopadłościan w rzucie ukośnym: (x, y) = lewy dolny róg ściany przedniej. */
function Prostopadloscian({ x, y, w, h, d, kolor, brzeg }: { x: number; y: number; w: number; h: number; d: number; kolor: string; brzeg: string }) {
  const dx = d * 0.62;
  const dy = d * 0.42;
  return (
    <g>
      <path d={`M${x},${y - h} L${x + dx},${y - h - dy} L${x + w + dx},${y - h - dy} L${x + w},${y - h} Z`} fill={brzeg} opacity={0.9} />
      <path d={`M${x + w},${y} L${x + w},${y - h} L${x + w + dx},${y - h - dy} L${x + w + dx},${y - dy} Z`} fill={kolor} opacity={0.75} />
      <rect x={x} y={y - h} width={w} height={h} fill={kolor} stroke={brzeg} strokeWidth={1.2} />
    </g>
  );
}

/** Waga elektroniczna: (cx, y) = środek górnej krawędzi szalki. */
function Waga({ cx, y, w, odczyt }: { cx: number; y: number; w: number; odczyt: string }) {
  const hBody = Math.max(40, w * 0.26);
  return (
    <g>
      <rect x={cx - w / 2} y={y} width={w} height={7} rx={3} fill={F.metal} />
      <rect x={cx - w * 0.06} y={y + 7} width={w * 0.12} height={8} fill={F.metal} opacity={0.6} />
      <rect x={cx - w * 0.55} y={y + 15} width={w * 1.1} height={hBody} rx={10} fill="#22213a" stroke={F.line} strokeWidth={1.5} />
      <rect x={cx - w * 0.3} y={y + 15 + hBody * 0.2} width={w * 0.6} height={hBody * 0.6} rx={5} fill="#0f1a10" stroke={F.accent} strokeWidth={1} />
      <text x={cx + w * 0.27} y={y + 15 + hBody * 0.5} dy="0.36em" textAnchor="end" fontSize={Math.min(20, hBody * 0.42)} fontWeight={700} fill={F.accent} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
        {odczyt}
      </text>
    </g>
  );
}

interface Linia {
  t: string;
  c?: string;
  b?: boolean;
}
function Linie({ x, y, lines, size, gap }: { x: number; y: number; lines: Linia[]; size: number; gap: number }) {
  return (
    <>
      {lines.map((l, i) => (
        <text key={i} x={x} y={y + i * gap} fontSize={size} fontWeight={l.b ? 700 : 500} fill={l.c ?? F.text} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
          {l.t}
        </text>
      ))}
    </>
  );
}

/* ───────────────────────── cząsteczki ───────────────────────── */

/** Sieć sześciokątów (plaster miodu) o boku d wewnątrz kwadratu [0, a]. */
function plaster(a: number, d: number, r: number) {
  const out: { x: number; y: number }[] = [];
  const ax = Math.sqrt(3) * d;
  for (let j = -1; j * 1.5 * d < a + d; j++) {
    for (let i = -1; i * ax < a + ax; i++) {
      const x0 = i * ax + (j % 2 !== 0 ? ax / 2 : 0);
      const y0 = j * 1.5 * d;
      for (const p of [
        { x: x0, y: y0 },
        { x: x0, y: y0 + d },
      ]) {
        if (p.x >= r && p.x <= a - r && p.y >= r && p.y <= a - r) out.push(p);
      }
    }
  }
  return out;
}

/** Losowe (powtarzalne) ułożenie n punktów z najmniejszą odległością `md`, w kwadracie [0, a]. */
function upakuj(a: number, n: number, md: number, r: number, seed: number) {
  const rnd = seeded(seed);
  const out: { x: number; y: number }[] = [];
  let m = md;
  let proby = 0;
  while (out.length < n && m > md * 0.5) {
    const p = { x: r + rnd() * (a - 2 * r), y: r + rnd() * (a - 2 * r) };
    if (out.every((q) => (q.x - p.x) ** 2 + (q.y - p.y) ** 2 >= m * m)) out.push(p);
    if (++proby > 4000) {
      proby = 0;
      m *= 0.96;
    }
  }
  return out;
}

/** ułożenia cząsteczek liczymy raz dla danej wielkości okienka (nie w każdej klatce animacji) */
const UKLADY = new Map<string, { lod: { x: number; y: number }[]; woda: { x: number; y: number }[] }>();

export default function Gestosc() {
  const scene = useScene();
  const tryb = String(useSceneValue("tryb", "porownanie"));
  const subKey = String(useSceneValue("substancja", "zelazo"));
  const VIn = Number(useSceneValue("V", 1));
  const cialo = String(useSceneValue("cialo", "klocek")) === "kamien" ? "kamien" : "klocek";
  const matKey = String(useSceneValue("material", "aluminium"));
  const zanurz = !!useSceneValue("zanurz", false);
  const odczyt = useSceneValue<unknown>("odczyt", true) !== false;

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = Math.max(300, Math.round(size.w || 640));
  const H = Math.max(320, Math.round(size.h || 440));
  const narrow = W < 560;
  const fs = narrow ? 14.5 : 15.5;
  const gap = narrow ? 21 : 23;

  const motion = scene.motion > 0;
  const stany = tryb === "stany";
  const RUCH = 6;
  const run = useRun(`${tryb}|${scene.step}`, RUCH, motion && stany);
  const btn = runLabel(run, RUCH, "ruch cząsteczek");

  let tresc: ReactNode = null;

  if (tryb === "stany") {
    // ───────────── trzy stany skupienia wody ─────────────
    const btnH = 56;
    const labH = 30;
    const barH = narrow ? 62 : 80;
    const a = Math.min((W - 32 - 2 * 12) / 3, H - 16 - labH - barH - btnH - 20);
    const x0 = (W - 3 * a - 2 * 12) / 2;
    const y0 = 16 + labH;
    const r = a / 24;
    const d = a / 8.2;
    const klucz = a.toFixed(1);
    let uklad = UKLADY.get(klucz);
    if (!uklad) {
      const l = plaster(a, d, r * 1.2);
      uklad = { lod: l, woda: upakuj(a, Math.round(l.length * 1.09), d * 0.86, r * 1.2, 17) };
      UKLADY.set(klucz, uklad);
    }
    const { lod, woda } = uklad;
    // sąsiedzi w sieci lodu (odległość ≈ bok sześciokąta) – kreski pokazują ażurową budowę
    const wiazania: [number, number][] = [];
    for (let i = 0; i < lod.length; i++)
      for (let j = i + 1; j < lod.length; j++) if (Math.hypot(lod[i]!.x - lod[j]!.x, lod[i]!.y - lod[j]!.y) < d * 1.08) wiazania.push([i, j]);
    const para = [
      { x: a * 0.3, y: a * 0.62 },
      { x: a * 0.72, y: a * 0.28 },
    ];
    const t = stany ? run.t : 0;
    const grajacy = run.playing || (run.t > 0 && run.t < RUCH);
    const rnd = seeded(5);
    const faza = Array.from({ length: 200 }, () => ({ p: rnd() * 6.28, q: rnd() * 6.28, f: 0.8 + rnd() * 0.6 }));
    const przes = (i: number, amp: number) => {
      if (!grajacy) return { x: 0, y: 0 };
      const ph = faza[i % 200]!;
      return { x: amp * Math.sin(t * 9 * ph.f + ph.p), y: amp * Math.cos(t * 8 * ph.f + ph.q) };
    };
    // para: lot z odbiciami od ścianek okienka
    const lot = (p: { x: number; y: number }, i: number) => {
      if (!grajacy && t === 0) return p;
      const vx = (i ? -1 : 1) * a * 0.55;
      const vy = (i ? 0.8 : -0.6) * a * 0.55;
      const odb = (s: number) => {
        const L = a - 2 * r;
        const m = ((s - r) % (2 * L) + 2 * L) % (2 * L);
        return r + (m < L ? m : 2 * L - m);
      };
      return { x: odb(p.x + vx * t), y: odb(p.y + vy * t) };
    };
    const okno = (k: number, id: string, nazwa: string, czastki: ReactNode) => {
      const x = x0 + k * (a + 12);
      return (
        <SvgPart key={id} id={id} anchor={[x + a - 14, y0 + 14]}>
          <text x={x + a / 2} y={y0 - 10} textAnchor="middle" fontSize={fs} fontWeight={700} fill={F.text} fontFamily={FONT}>
            {nazwa}
          </text>
          <rect x={x} y={y0} width={a} height={a} rx={8} fill="rgba(255,255,255,0.04)" stroke={F.line} strokeWidth={1.5} />
          <g transform={`translate(${x} ${y0})`}>{czastki}</g>
        </SvgPart>
      );
    };
    const yb = y0 + a + 14;
    const slupek = (k: number, rho: string, h: number) => {
      const x = x0 + k * (a + 12);
      return (
        <g key={k}>
          <rect x={x + a * 0.3} y={yb + barH - 22 - Math.max(2, h)} width={a * 0.4} height={Math.max(2, h)} rx={3} fill={F.minus} opacity={0.75} />
          <line x1={x + 4} x2={x + a - 4} y1={yb + barH - 22} y2={yb + barH - 22} stroke={F.dim} strokeWidth={1.2} />
          <text x={x + a / 2} y={yb + barH - 4} textAnchor="middle" fontSize={narrow ? 13.5 : 14.5} fontWeight={600} fill={F.text} fontFamily={FONT}>
            {rho}
          </text>
        </g>
      );
    };
    const hMax = barH - 30;
    tresc = (
      <>
        {okno(
          0,
          "lod",
          "lód",
          <>
            {wiazania.map(([i, j], k) => {
              const o1 = przes(i, r * 0.35);
              const o2 = przes(j, r * 0.35);
              return <line key={`w${k}`} x1={lod[i]!.x + o1.x} y1={lod[i]!.y + o1.y} x2={lod[j]!.x + o2.x} y2={lod[j]!.y + o2.y} stroke={F.minus} strokeWidth={Math.max(1, r * 0.35)} opacity={0.45} />;
            })}
            {lod.map((p, i) => {
              const o = przes(i, r * 0.35);
              return <circle key={i} cx={p.x + o.x} cy={p.y + o.y} r={r} fill={F.minus} />;
            })}
          </>,
        )}
        {okno(
          1,
          "woda",
          "woda",
          <>
            {woda.map((p, i) => {
              const o = przes(i + 50, r * 0.9);
              return <circle key={i} cx={p.x + o.x} cy={p.y + o.y} r={r} fill={F.minus} />;
            })}
          </>,
        )}
        {okno(
          2,
          "para",
          "para wodna",
          <>
            {para.map((p, i) => {
              const q = lot(p, i);
              return <circle key={i} cx={q.x} cy={q.y} r={r} fill={F.minus} />;
            })}
          </>,
        )}
        <SvgPart id="gestosci" anchor={[x0 - 2, yb + barH - 40]}>
          {slupek(0, "920 kg/m³", hMax * 0.92)}
          {slupek(1, "1000 kg/m³", hMax)}
          {slupek(2, "0,6 kg/m³", hMax * 0.0006)}
        </SvgPart>
        <Btn x={16} y={H - 48} w={narrow ? 196 : 210} label={btn.label} icon={btn.icon} on={run.toggle} />
      </>
    );
  } else if (tryb === "pomiar") {
    // ───────────── wyznaczanie gęstości ─────────────
    const wide = W >= 760;
    const panelY = wide ? 28 : H - 4 * gap - 18;
    const panelX = wide ? W * 0.56 : 16;
    const drawW = wide ? W * 0.52 : W;
    const drawB = wide ? H - 20 : panelY - 20; // dolna granica rysunku
    const lines: Linia[] = [];
    let rys: ReactNode;
    if (cialo === "klocek") {
      const K = KLOCKI[matKey] ?? KLOCKI.aluminium!;
      const V = K.a * K.b * K.c;
      const m = K.rho * V;
      // skala: najdłuższy klocek (8 cm) mieści się w rysunku
      // skala: najdłuższy klocek (8 cm) mieści się w szerokości, najwyższy zestaw (przymiar + klocek + waga) – w wysokości
      const s = Math.min((drawW - 70) / 9.6, (drawB - 75) / 8, 34);
      const wW = Math.min(drawW - 40, 11 * s);
      const cx = drawW / 2;
      const yS = drawB - Math.max(40, wW * 0.26) - 15; // górna krawędź szalki
      const bw = K.a * s;
      const bh = K.c * s;
      const bd = K.b * s;
      const bx = cx - bw / 2 - bd * 0.31;
      // pełne podpisy wymiarów tylko wtedy, gdy się mieszczą; inaczej sama litera (wartości są w rachunku)
      const cPelny = bx - 16 >= 88;
      const bPelny = drawW - (bx + bw + bd * 0.62 + 10) >= 88;
      const yLin = yS - bh - bd * 0.42 - 44; // przymiar nad klockiem, rzutujemy na niego przednią krawędź
      const ticks: ReactNode[] = [];
      for (let i = 0; i <= (K.a + 1) * 10; i++) {
        const cm = i % 10 === 0;
        const pol = i % 5 === 0;
        if (!cm && !pol && s < 30) continue;
        const x = bx + (i / 10) * s;
        ticks.push(<line key={i} x1={x} x2={x} y1={yLin + 24} y2={yLin + 24 - (cm ? 11 : pol ? 8 : 5)} stroke="#2a2416" strokeWidth={cm ? 1.4 : 0.8} />);
        if (cm)
          ticks.push(
            <text key={`t${i}`} x={x} y={yLin + 10} textAnchor="middle" fontSize={12.5} fontWeight={700} fill="#2a2416" fontFamily={FONT}>
              {i / 10}
            </text>,
          );
      }
      rys = (
        <>
          <SvgPart id="waga" anchor={[cx + wW * 0.55 - 8, yS + 30]}>
            <Waga cx={cx} y={yS} w={wW} odczyt={`${fmt(m, 1)} g`} />
          </SvgPart>
          <SvgPart id="klocek" anchor={[bx - 22, yS - bh - 14]}>
            <Prostopadloscian x={bx} y={yS} w={bw} h={bh} d={bd} kolor={K.kolor} brzeg={K.brzeg} />
            <line x1={bx - 10} x2={bx - 10} y1={yS} y2={yS - bh} stroke={F.light} strokeWidth={1.6} />
            <text x={bx - 16} y={yS - bh / 2 + 5} textAnchor="end" fontSize={14} fontWeight={700} fill={F.light} fontFamily={FONT}>
              {cPelny ? `c = ${fmt(K.c, 1)} cm` : "c"}
            </text>
            <line x1={bx + bw + 6} y1={yS - 4} x2={bx + bw + 6 + bd * 0.62} y2={yS - 4 - bd * 0.42} stroke={F.light} strokeWidth={1.6} />
            <text x={bx + bw + bd * 0.62 + 10} y={yS - bd * 0.42 + 2} fontSize={14} fontWeight={700} fill={F.light} fontFamily={FONT}>
              {bPelny ? `b = ${fmt(K.b, 1)} cm` : "b"}
            </text>
          </SvgPart>
          <SvgPart id="przymiar" anchor={[bx + (K.a + 1.2) * s + 14, yLin + 12]}>
            <rect x={bx - 0.4 * s} y={yLin} width={(K.a + 1.6) * s} height={24} rx={3} fill="#e8dcb4" opacity={0.92} />
            {ticks}
            <line x1={bx} x2={bx} y1={yLin + 24} y2={yS - bh} stroke={F.light} strokeWidth={1.2} strokeDasharray="3 3" />
            <line x1={bx + bw} x2={bx + bw} y1={yLin + 24} y2={yS - bh} stroke={F.light} strokeWidth={1.2} strokeDasharray="3 3" />
            <text x={bx + bw / 2} y={yLin + 42} textAnchor="middle" fontSize={14} fontWeight={700} fill={F.light} fontFamily={FONT} stroke={F.ink} strokeWidth={3} paintOrder="stroke">
              a = {fmt(K.a, 1)} cm
            </text>
          </SvgPart>
        </>
      );
      lines.push({ t: `klocek: ${odczyt ? K.nazwa : "?"}`, c: F.muted });
      lines.push({ t: `m = ${fmt(m, 1)} g (waga)` });
      lines.push({ t: `V = a · b · c = ${fmt(K.a, 1)} · ${fmt(K.b, 1)} · ${fmt(K.c, 1)} = ${pl(V)} cm³` });
      lines.push(odczyt ? { t: `ρ = m : V = ${pl(m, 1)} g : ${pl(V)} cm³ = ${pl(K.rho)} g/cm³`, c: F.accent, b: true } : { t: "ρ = m : V = ?", c: F.accent, b: true });
    } else {
      // kamień: waga + cylinder miarowy
      const s = Math.min((drawB - 70) / 140, 2.4); // px na mm słupa w cylindrze (zakres 100 ml)
      const cylH = 100 * s * 1.25;
      const cylW = Math.max(46, Math.min(70, drawW * 0.16));
      const cylX = drawW * 0.66 - cylW / 2;
      const cylB = drawB - 30;
      const ml = (v: number) => cylB - 8 - (v / 100) * (cylH - 20);
      const poziom = zanurz ? WODA_V + KAMIEN_V : WODA_V;
      const wW = Math.min(drawW * 0.42, 150);
      const wcx = drawW * 0.24;
      const yS = cylB - Math.max(40, wW * 0.26) - 15;
      const kam = (cx: number, cy: number, k: number) => (
        <path
          d={`M${cx - 16 * k},${cy} C${cx - 20 * k},${cy - 14 * k} ${cx - 6 * k},${cy - 22 * k} ${cx + 6 * k},${cy - 19 * k} C${cx + 19 * k},${cy - 16 * k} ${cx + 20 * k},${cy - 3 * k} ${cx + 12 * k},${cy} Z`}
          fill="#7d7a8c"
          stroke="#b5b2c6"
          strokeWidth={1.3}
        />
      );
      const kreski: ReactNode[] = [];
      const krokOpisu = (cylH - 20) / 10 < 16 ? 20 : 10;
      for (let v = 0; v <= 100; v += 2) {
        const y = ml(v);
        const dl = v % 10 === 0 ? 14 : 7;
        kreski.push(<line key={v} x1={cylX + cylW - dl} x2={cylX + cylW} y1={y} y2={y} stroke={F.text} strokeWidth={v % 10 === 0 ? 1.4 : 0.8} opacity={0.8} />);
        if (v % (krokOpisu) === 0 && v > 0)
          kreski.push(
            <text key={`t${v}`} x={cylX + cylW + 6} y={y + 4.5} fontSize={12.5} fill={F.muted} fontFamily={FONT}>
              {v}
            </text>,
          );
      }
      rys = (
        <>
          <SvgPart id="waga" anchor={[wcx + wW * 0.55 - 8, yS + 30]}>
            <Waga cx={wcx} y={yS} w={wW} odczyt={zanurz ? "0,0 g" : `${fmt(KAMIEN_M, 1)} g`} />
          </SvgPart>
          <SvgPart id="cylinder" anchor={[cylX - 14, ml(90)]}>
            <rect x={cylX} y={ml(poziom)} width={cylW} height={cylB - ml(poziom)} fill={F.minus} opacity={0.28} />
            <path d={`M${cylX},${ml(poziom) - 3} Q${cylX + cylW / 2},${ml(poziom) + 4} ${cylX + cylW},${ml(poziom) - 3}`} fill="none" stroke={F.cold} strokeWidth={1.8} />
            <path d={`M${cylX},${cylB - cylH} L${cylX},${cylB} L${cylX + cylW},${cylB} L${cylX + cylW},${cylB - cylH}`} fill="none" stroke={F.metal} strokeWidth={2} />
            <rect x={cylX - 12} y={cylB} width={cylW + 24} height={7} rx={3} fill={F.metal} opacity={0.7} />
            {kreski}
            <text x={cylX + cylW / 2} y={cylB - cylH - 8} textAnchor="middle" fontSize={13} fill={F.muted} fontFamily={FONT}>
              ml
            </text>
            <line x1={cylX - 30} x2={cylX - 2} y1={ml(poziom)} y2={ml(poziom)} stroke={F.light} strokeWidth={1.4} strokeDasharray="3 3" />
            <text x={cylX - 34} y={ml(poziom) + 5} textAnchor="end" fontSize={14} fontWeight={700} fill={F.light} fontFamily={FONT}>
              {poziom} ml
            </text>
          </SvgPart>
          <SvgPart id="kamien" anchor={zanurz ? [cylX + cylW / 2, cylB - 46] : [wcx, yS - 40]}>
            {zanurz ? kam(cylX + cylW / 2, cylB - 2, Math.min(1, cylW / 46)) : kam(wcx, yS, 1.25)}
          </SvgPart>
        </>
      );
      lines.push({ t: `m = ${fmt(KAMIEN_M, 1)} g (waga)` });
      lines.push({ t: `przed: ${WODA_V} ml, z kamieniem: ${zanurz ? `${WODA_V + KAMIEN_V} ml` : "?"}`, c: F.muted });
      lines.push(zanurz ? { t: `V = ${WODA_V + KAMIEN_V} ml − ${WODA_V} ml = ${KAMIEN_V} ml = ${KAMIEN_V} cm³` } : { t: "V = ? (zanurz kamień)", c: F.muted });
      lines.push(odczyt && zanurz ? { t: `ρ = m : V = ${pl(KAMIEN_M)} g : ${KAMIEN_V} cm³ = ${pl(KAMIEN_M / KAMIEN_V)} g/cm³`, c: F.accent, b: true } : { t: "ρ = m : V = ?", c: F.accent, b: true });
    }
    tresc = (
      <>
        {rys}
        <SvgPart id="rachunek" anchor={[W - 26, panelY - 8]}>
          <Linie x={panelX} y={panelY + 8} lines={lines} size={narrow ? 14 : 15} gap={gap} />
        </SvgPart>
      </>
    );
  } else {
    // ───────────── porównanie: kostki 1 cm³ na wadze ─────────────
    const S = SUBSTANCJE[subKey] ?? SUBSTANCJE.zelazo!;
    const V = clamp(Math.round(Number.isFinite(VIn) ? VIn : 1), 1, 8);
    const m = S.rho * V;
    const wide = W >= 760;
    const lines: Linia[] = wide
      ? [
          { t: S.nazwa, c: F.muted, b: true },
          { t: `V = ${V} cm³` },
          { t: `m = ${fmt(m, 1)} g` },
          { t: `m : V = ${pl(m, 1)} g : ${V} cm³` },
          { t: `= ${pl(S.rho)} g/cm³`, c: F.accent, b: true },
        ]
      : [
          { t: S.nazwa, c: F.muted, b: true },
          { t: `V = ${V} cm³,  m = ${fmt(m, 1)} g` },
          { t: `m : V = ${pl(m, 1)} g : ${V} cm³ = ${pl(S.rho)} g/cm³`, c: F.accent, b: true },
        ];
    const drawW = wide ? W * 0.55 : W;
    const panelX = wide ? W * 0.58 : 16;
    const panelY = wide ? 40 : H - lines.length * gap - 12;
    const drawB = wide ? H - 16 : panelY - 18;
    const c = Math.min((drawW - 60) / 5, (drawB - 110) / 2.6, 52); // krawędź kostki 1 cm na ekranie
    const wW = Math.min(drawW - 40, 5.4 * c);
    const cx = drawW / 2;
    const yS = drawB - Math.max(40, wW * 0.26) - 15;
    const kostki: ReactNode[] = [];
    const x0 = cx - 2 * c - c * 0.15;
    for (let i = 0; i < V; i++) {
      const rz = Math.floor(i / 4);
      const kol = i % 4;
      kostki.push(<Prostopadloscian key={i} x={x0 + kol * c} y={yS - rz * c} w={c} h={c} d={c * 0.5} kolor={S.kolor} brzeg={S.brzeg} />);
    }
    tresc = (
      <>
        <SvgPart id="waga" anchor={[cx + wW * 0.55 - 6, yS + 32]}>
          <Waga cx={cx} y={yS} w={wW} odczyt={`${fmt(m, 1)} g`} />
        </SvgPart>
        <SvgPart id="kostki" anchor={[x0 - 16, yS - c * 0.6]}>
          {kostki}
          <text x={x0 + c / 2} y={yS - c / 2 + 5} textAnchor="middle" fontSize={Math.min(14, c * 0.34)} fontWeight={700} fill={F.text} fontFamily={FONT} stroke={F.ink} strokeWidth={3} paintOrder="stroke">
            1 cm³
          </text>
        </SvgPart>
        <SvgPart id="rachunek" anchor={[W - 26, panelY - 8]}>
          <Linie x={panelX} y={panelY + 8} lines={lines} size={fs} gap={gap} />
        </SvgPart>
      </>
    );
  }

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`}>
      {tresc}
    </SvgStage>
  );
}
