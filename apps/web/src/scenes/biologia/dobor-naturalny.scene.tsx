/**
 * Dobór naturalny na żywo (2D, SVG): populacja ślimaków o muszlach od jasnych po ciemne na podłożu,
 * nad którym poluje drozd. Drozd najłatwiej dostrzega muszle odcinające się od tła – rozbija je i zjada.
 * Ocalałe ślimaki rozmnażają się z sąsiadami, a potomstwo ma barwę pośrednią między rodzicami
 * z drobną losową różnicą (mutacje, rekombinacja). Żaden ślimak nie zmienia barwy za życia –
 * zmienia się tylko to, które warianty przeżywają i zostawiają potomstwo.
 *
 * Elementy (id → YAML `parts`): podloze, slimaki, ofiary, drozd, histogram.
 * Stan (`state` / `controls`):
 *   podloze   ("ciemne") – "jasne" | "szare" | "ciemne" | "dwa" (lewa połowa jasna, prawa ciemna),
 *   drozd       (true)   – czy poluje drapieżnik (bez niego giną przypadkowe ślimaki – bez kierunku),
 *   rzeka      (false)   – rzeka dzieli teren na dwie części: ślimaki z obu brzegów nie spotykają się,
 *   pokolenie      (0)   – numer pokolenia 0…30,
 *   odtwarzaj  (false)   – scena sama przechodzi do kolejnych pokoleń.
 * Każde ustawienie zaczyna od tej samej populacji – zmiana podłoża pokazuje „co by było, gdyby…”.
 * Liczby są umowne (80 ślimaków, silna presja drapieżnika), kierunek zmian – zgodny z biologią.
 */
import { useId, useMemo } from "react";
import { SvgPart, SvgStage, seeded, smooth, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp, gauss, mix, useAutoplay, useStageAspect } from "./svg-wspolne";

const N = 80;
const MAX_GEN = 30;
/** barwę muszli wyznacza 5 genów; każdy ślimak ma po 2 allele każdego genu (od matki i od ojca) */
const LOCI = 5;
const ALLELES = LOCI * 2;
/** słupek na każdą możliwą liczbę „ciemnych” alleli: 0…10 */
const BINS = ALLELES + 1;

type Mode = "jasne" | "szare" | "ciemne" | "dwa";

interface Snail {
  x: number;
  y: number;
  /** allele jako bity: 1 = allel „ciemny” */
  genes: number;
  /** liczba ciemnych alleli 0…10 */
  dark: number;
  /** barwa muszli 0 (jasna) … 1 (ciemna) */
  c: number;
  rot: number;
}
interface Generation {
  all: Snail[];
  alive: Snail[];
  eaten: Snail[];
}

const SHELL_LIGHT = "#efe5cf";
const SHELL_DARK = "#2b2420";
const shade = (dark: number) => 0.04 + (0.92 * dark) / ALLELES;
const shellColor = (c: number) => mix(SHELL_LIGHT, SHELL_DARK, c);
const GROUND: Record<"jasne" | "szare" | "ciemne", string> = { jasne: "#cfc5ae", szare: "#857d72", ciemne: "#3a332d" };
const GROUND_VALUE: Record<"jasne" | "szare" | "ciemne", number> = { jasne: 0.1, szare: 0.5, ciemne: 0.88 };

function groundAt(mode: Mode, x: number): number {
  if (mode === "dwa") return x < 0.5 ? GROUND_VALUE.jasne : GROUND_VALUE.ciemne;
  return GROUND_VALUE[mode] ?? GROUND_VALUE.ciemne;
}

function popcount(v: number) {
  let n = 0;
  for (let b = v; b; b &= b - 1) n++;
  return n;
}

/** Stałe „miejsca” w terenie – na każdym w każdym pokoleniu żyje jeden ślimak (pojemność środowiska). */
function makeSlots() {
  const rnd = seeded(31);
  const cols = 10;
  const rows = 8;
  const slots: { x: number; y: number }[] = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      slots.push({ x: (c + 0.5 + (rnd() - 0.5) * 0.7) / cols, y: (r + 0.5 + (rnd() - 0.5) * 0.7) / rows });
    }
  return slots;
}
const SLOTS = makeSlots();

const sideOf = (x: number) => (x < 0.5 ? 0 : 1);
const d2 = (a: { x: number; y: number }, b: { x: number; y: number }) => (a.x - b.x) ** 2 + (a.y - b.y) ** 2;

function snail(x: number, y: number, genes: number, rot: number): Snail {
  const dark = popcount(genes);
  return { x, y, genes, dark, c: shade(dark), rot };
}

/**
 * Model genetyczny: barwa zależy od 5 genów (dziedziczenie wielogenowe). Potomek dostaje z każdego genu
 * jeden losowy allel od każdego z rodziców (prawa Mendla); rzadko allel losowo się zmienia (mutacja).
 * Dlatego zmienność nie znika sama z siebie, a mieszańce jasnych i ciemnych rodziców są szare.
 */
function simulate(mode: Mode, drozd: boolean, rzeka: boolean): Generation[] {
  const river = (x: number) => (rzeka ? (x < 0.5 ? Math.min(x, 0.43) : Math.max(x, 0.57)) : x);
  const r0 = seeded(7);
  let pop: Snail[] = SLOTS.map((s) => {
    let genes = 0;
    for (let b = 0; b < ALLELES; b++) if (r0() < 0.45) genes |= 1 << b;
    return snail(river(s.x), s.y, genes, r0() * 360);
  });
  const code = ["jasne", "szare", "ciemne", "dwa"].indexOf(mode) * 4 + (drozd ? 2 : 0) + (rzeka ? 1 : 0);
  const rnd = seeded(1000 + code * 17);
  const gens: Generation[] = [];

  /** losowy ocalały ślimak w pobliżu punktu (najpierw blisko, potem coraz dalej) – z tego samego brzegu, gdy jest rzeka */
  const pickNear = (alive: Snail[], p: { x: number; y: number }, except?: Snail) => {
    for (const R of [0.2, 0.32, 0.5, 2]) {
      const near = alive.filter((s) => s !== except && d2(s, p) < R * R && (!rzeka || sideOf(s.x) === sideOf(p.x)));
      if (near.length) return near[Math.floor(rnd() * near.length)]!;
    }
    return except ?? alive[Math.floor(rnd() * alive.length)]!;
  };
  const gamete = (genes: number) => {
    let g = 0;
    for (let l = 0; l < LOCI; l++) {
      const allele = (genes >> (2 * l + (rnd() < 0.5 ? 0 : 1))) & 1;
      g |= (rnd() < 0.01 ? 1 - allele : allele) << l;
    }
    return g;
  };

  for (let g = 0; g <= MAX_GEN; g++) {
    let alive: Snail[] = [];
    let eaten: Snail[] = [];
    for (const s of pop) {
      const visible = Math.abs(s.c - groundAt(mode, s.x));
      // drozd: im bardziej muszla odcina się od tła, tym łatwiej ją wypatrzyć; bez drozda – przypadkowe straty
      const death = drozd ? 0.04 + 0.86 * smooth(visible / 0.38) : 0.3;
      (rnd() < death ? eaten : alive).push(s);
    }
    if (alive.length < 8) {
      // na wszelki wypadek: kilka najlepiej ukrytych zawsze przeżywa
      const sorted = [...pop].sort((a, b) => Math.abs(a.c - groundAt(mode, a.x)) - Math.abs(b.c - groundAt(mode, b.x)));
      alive = sorted.slice(0, 8);
      eaten = sorted.slice(8);
    }
    gens.push({ all: pop, alive, eaten: drozd ? eaten : [] });

    // rozmnażanie: każde miejsce zajmuje potomek dwojga ocalałych z okolicy
    pop = SLOTS.map((slot) => {
      const here = { x: river(slot.x), y: slot.y };
      const a = pickNear(alive, here);
      const b = pickNear(alive, a, a);
      const ga = gamete(a.genes);
      const gb = gamete(b.genes);
      let genes = 0;
      for (let l = 0; l < LOCI; l++) genes |= (((ga >> l) & 1) << (2 * l)) | (((gb >> l) & 1) << (2 * l + 1));
      return snail(river(clamp(here.x + gauss(rnd) * 0.012, 0.02, 0.98)), clamp(here.y + gauss(rnd) * 0.012, 0.03, 0.97), genes, rnd() * 360);
    });
  }
  return gens;
}

function histogram(snails: Snail[]) {
  const h = new Array<number>(BINS).fill(0);
  for (const s of snails) h[s.dark]! += 1;
  return h;
}

/* ───────────────────────── rysunki ───────────────────────── */

const SPIRAL = "M0.6 0 A1.1 1.1 0 0 0 -1.6 0 A2.4 2.4 0 0 0 3.2 0 A3.6 3.6 0 0 0 -4 0 A4.8 4.8 0 0 0 5.6 0";

function SnailShape({ s, x, y, r }: { s: Snail; x: number; y: number; r: number }) {
  const col = shellColor(s.c);
  const k = r / 9;
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${s.rot.toFixed(0)}) scale(${k.toFixed(3)})`}>
      <ellipse cx={5} cy={4} rx={12} ry={4.2} fill="#a89c8a" opacity={0.85} />
      <circle cx={-6} cy={-2} r={1} fill="#a89c8a" />
      <circle r={9} fill={col} stroke={mix(col, "#000000", 0.45)} strokeWidth={1.3} />
      <path d={SPIRAL} fill="none" stroke={mix(col, s.c > 0.5 ? "#ffffff" : "#000000", 0.35)} strokeWidth={1.1} strokeLinecap="round" />
    </g>
  );
}

function BrokenShell({ s, x, y, r }: { s: Snail; x: number; y: number; r: number }) {
  const col = shellColor(s.c);
  const k = r / 9;
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${s.rot.toFixed(0)}) scale(${k.toFixed(3)})`} opacity={0.75}>
      <path d="M-8 -3 L-2 -8 L0 -1 Z" fill={col} stroke={B.pink} strokeWidth={1.2} strokeLinejoin="round" />
      <path d="M2 -7 L8 -2 L3 1 Z" fill={col} stroke={B.pink} strokeWidth={1.2} strokeLinejoin="round" />
      <path d="M-5 3 L1 2 L-1 8 Z" fill={col} stroke={B.pink} strokeWidth={1.2} strokeLinejoin="round" />
      <path d="M4 4 L9 5 L6 9 Z" fill={col} stroke={B.pink} strokeWidth={1.2} strokeLinejoin="round" />
    </g>
  );
}

/** Drozd – sylwetka ptaka na kamieniu („kowadełku”), na którym rozbija muszle. */
function Thrush({ x, y, s, on }: { x: number; y: number; s: number; on: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={on ? 1 : 0.22}>
      <ellipse cx={0} cy={34} rx={34} ry={11} fill="#5b5650" stroke="#2c2926" strokeWidth={1.5} />
      <path d="M-30 4 C-28 -14 -6 -20 10 -14 C22 -10 28 0 26 12 C24 22 8 28 -6 26 C-20 24 -30 16 -30 4 Z" fill="#7a6650" stroke="#3a2f25" strokeWidth={1.5} />
      <path d="M-30 4 L-52 -6 L-50 4 L-30 12 Z" fill="#6b5846" stroke="#3a2f25" strokeWidth={1.5} strokeLinejoin="round" />
      <circle cx={18} cy={-18} r={12} fill="#7a6650" stroke="#3a2f25" strokeWidth={1.5} />
      <path d="M28 -20 L42 -16 L28 -13 Z" fill="#d9b04a" stroke="#3a2f25" strokeWidth={1.2} strokeLinejoin="round" />
      <circle cx={21} cy={-20} r={2.4} fill="#111" />
      {/* nakrapiana pierś */}
      {[
        [8, 2],
        [14, 8],
        [6, 12],
        [16, 15],
        [0, 6],
        [10, 18],
      ].map(([px, py], i) => (
        <circle key={i} cx={px} cy={py} r={1.8} fill="#3a2f25" />
      ))}
      <path d="M-4 26 L-6 34 M6 26 L6 34" stroke="#3a2f25" strokeWidth={2} strokeLinecap="round" />
    </g>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function DoborNaturalny() {
  const uid = useId().replace(/:/g, "");
  const scene = useScene();
  const mode = useSceneValue<Mode>("podloze", "ciemne");
  const drozd = !!useSceneValue("drozd", true);
  const rzeka = !!useSceneValue("rzeka", false);
  const gen = clamp(Math.round(Number(useSceneValue<number>("pokolenie", 0))), 0, MAX_GEN);
  useAutoplay("odtwarzaj", "pokolenie", gen, { min: 0, max: MAX_GEN, inc: 1, ms: 850 });
  const { ref, aspect } = useStageAspect<SVGSVGElement>();
  const wide = aspect >= 1.25;

  const gens = useMemo(() => simulate(mode, drozd, rzeka), [mode, drozd, rzeka]);
  const cur = gens[gen]!;
  const first = gens[0]!;

  // układ: szeroki (komputer) – teren po lewej, wykres po prawej; kwadratowy (telefon) – wykres pod terenem
  const L = wide
    ? { vb: "0 0 960 560", fx: 24, fy: 24, fw: 560, fh: 512, hx: 640, hy: 92, hw: 290, hh: 300, r: 13, title: 26, small: 18 }
    : { vb: "0 0 600 680", fx: 20, fy: 16, fw: 560, fh: 380, hx: 52, hy: 470, hw: 500, hh: 120, r: 14, title: 28, small: 22 };
  const px = (x: number) => L.fx + x * L.fw;
  const py = (y: number) => L.fy + y * L.fh;

  const hAlive = histogram(cur.alive);
  const hEaten = histogram(cur.eaten);
  const h0 = histogram(first.all);
  const scaleMax = 40;
  const bw = L.hw / BINS;
  const barH = (n: number) => (Math.min(n, scaleMax) / scaleMax) * L.hh;
  const base = L.hy + L.hh;
  const mean = cur.all.reduce((a, s) => a + s.c, 0) / cur.all.length;
  const envMarks = mode === "dwa" ? [GROUND_VALUE.jasne, GROUND_VALUE.ciemne] : [GROUND_VALUE[mode] ?? 0.88];
  const anim = scene.motion > 0;

  const ghost = h0
    .map((n, i) => `${i === 0 ? "M" : "L"}${(L.hx + i * bw).toFixed(1)} ${(base - barH(n)).toFixed(1)} H${(L.hx + (i + 1) * bw).toFixed(1)}`)
    .join(" ");

  const speckles = useMemo(() => {
    const rnd = seeded(5);
    return Array.from({ length: 70 }, () => ({ x: rnd(), y: rnd(), r: 2 + rnd() * 6, t: rnd() }));
  }, []);

  return (
    <SvgStage
      ref={ref}
      viewBox={L.vb}
      role="img"
      aria-label={`Populacja ślimaków, pokolenie ${gen}. Podłoże: ${mode}. Drozd ${drozd ? "poluje" : "nie poluje"}. Średnia barwa muszli ${Math.round(mean * 100)} na 100 (0 – jasna, 100 – ciemna).`}
    >
      <defs>
        <clipPath id={`${uid}-field`}>
          <rect x={L.fx} y={L.fy} width={L.fw} height={L.fh} rx={18} />
        </clipPath>
        <linearGradient id={`${uid}-scale`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={SHELL_LIGHT} />
          <stop offset="1" stopColor={SHELL_DARK} />
        </linearGradient>
        <style>{`
          @keyframes ${uid}-in { from { opacity: 0; } to { opacity: 1; } }
          .${uid}-born { animation: ${uid}-in 0.6s ease-out both; }
          @keyframes ${uid}-crack { from { opacity: 0; } to { opacity: 1; } }
          .${uid}-crack { animation: ${uid}-crack 0.45s 0.9s ease-out both; }
          @keyframes ${uid}-out { 0% { opacity: 0; } 30% { opacity: 1; } 75% { opacity: 1; } 100% { opacity: 0; } }
          .${uid}-whole { animation: ${uid}-out 1.2s ease-out both; }
        `}</style>
      </defs>

      {/* podłoże */}
      <SvgPart id="podloze" anchor={[L.fx + 34, L.fy + 34]}>
        <g clipPath={`url(#${uid}-field)`}>
          {mode === "dwa" ? (
            <>
              <rect x={L.fx} y={L.fy} width={L.fw / 2} height={L.fh} fill={GROUND.jasne} />
              <rect x={L.fx + L.fw / 2} y={L.fy} width={L.fw / 2} height={L.fh} fill={GROUND.ciemne} />
            </>
          ) : (
            <rect x={L.fx} y={L.fy} width={L.fw} height={L.fh} fill={GROUND[mode] ?? GROUND.ciemne} />
          )}
          {speckles.map((p, i) => {
            const g = mode === "dwa" ? (p.x < 0.5 ? GROUND.jasne : GROUND.ciemne) : (GROUND[mode] ?? GROUND.ciemne);
            return <circle key={i} cx={px(p.x)} cy={py(p.y)} r={p.r} fill={mix(g, p.t > 0.5 ? "#ffffff" : "#000000", 0.1 + p.t * 0.06)} />;
          })}
          {rzeka && (
            <g>
              <rect x={px(0.455)} y={L.fy} width={L.fw * 0.09} height={L.fh} fill="#36576e" />
              {Array.from({ length: 9 }, (_, i) => {
                const yy = L.fy + 24 + i * (L.fh / 9);
                return (
                  <path
                    key={i}
                    d={`M${px(0.47)} ${yy} q${L.fw * 0.01} -6 ${L.fw * 0.02} 0 t${L.fw * 0.02} 0`}
                    fill="none"
                    stroke="#9fc3da"
                    strokeWidth={2}
                    strokeLinecap="round"
                    opacity={0.7}
                  />
                );
              })}
            </g>
          )}
        </g>
        <rect x={L.fx} y={L.fy} width={L.fw} height={L.fh} rx={18} fill="none" stroke={B.line} strokeWidth={1.5} />
      </SvgPart>

      {/* rozbite muszle – ofiary drozda w tym pokoleniu */}
      <SvgPart id="ofiary" anchor={cur.eaten[0] ? [px(cur.eaten[0].x), py(cur.eaten[0].y) - 22] : [L.fx + L.fw - 40, L.fy + L.fh - 40]}>
        {/* przy animacji: najpierw cały ślimak, chwilę później tylko skorupki */}
        {anim && (
          <g key={`w${gen}-${mode}-${drozd}-${rzeka}`} className={`${uid}-whole`}>
            {cur.eaten.map((s, i) => (
              <SnailShape key={i} s={s} x={px(s.x)} y={py(s.y)} r={L.r} />
            ))}
          </g>
        )}
        <g key={`e${gen}-${mode}-${drozd}-${rzeka}`} className={anim ? `${uid}-crack` : undefined}>
          {cur.eaten.map((s, i) => (
            <BrokenShell key={i} s={s} x={px(s.x)} y={py(s.y)} r={L.r} />
          ))}
        </g>
      </SvgPart>

      {/* żywe ślimaki */}
      <SvgPart id="slimaki" anchor={[L.fx + L.fw * 0.5, L.fy + L.fh * 0.5]}>
        <g key={`a${gen}-${mode}-${drozd}-${rzeka}`} className={anim ? `${uid}-born` : undefined}>
          {cur.alive.map((s, i) => (
            <SnailShape key={i} s={s} x={px(s.x)} y={py(s.y)} r={L.r} />
          ))}
        </g>
      </SvgPart>

      <SvgPart id="drozd" anchor={wide ? [L.fx + L.fw - 50, L.fy + 40] : [L.fx + L.fw - 46, L.fy + 34]}>
        <Thrush x={L.fx + L.fw - 62} y={L.fy + 56} s={wide ? 0.95 : 0.85} on={drozd} />
      </SvgPart>

      {rzeka && (
        <text x={px(0.5)} y={L.fy + L.fh - 14} textAnchor="middle" fontSize={L.small} fontWeight={700} fill="#d6e8f4" fontFamily={FONT}>
          rzeka
        </text>
      )}

      {/* rozkład barw muszli */}
      <SvgPart id="histogram" anchor={[L.hx + L.hw - 18, L.hy + 14]}>
        <rect x={L.hx - 16} y={L.hy - (wide ? 66 : 50)} width={L.hw + 32} height={L.hh + (wide ? 190 : 124)} rx={16} fill={B.panel} stroke={B.line} />
        <text x={L.hx} y={L.hy - (wide ? 30 : 18)} fontSize={L.title} fontWeight={700} fill={B.text} fontFamily={FONT}>
          pokolenie {gen}
        </text>
        {wide && (
          <text x={L.hx} y={L.hy - 6} fontSize={L.small - 2} fill={B.muted} fontFamily={FONT}>
            barwa muszli w populacji
          </text>
        )}
        {!wide && (
          <text x={L.hx + L.hw} y={L.hy - 18} textAnchor="end" fontSize={L.small - 1} fill={B.muted} fontFamily={FONT}>
            barwa muszli w populacji
          </text>
        )}
        {hAlive.map((n, i) => {
          const x = L.hx + i * bw + 3;
          const w = bw - 6;
          const ha = barH(n);
          const he = Math.max(0, Math.min(barH(n + hEaten[i]!), L.hh) - ha);
          return (
            <g key={i}>
              <rect x={x} y={base - ha} width={w} height={ha} rx={3} fill={shellColor(shade(i))} stroke={B.line} />
              {he > 0.5 && (
                <rect x={x + 1} y={base - ha - he} width={w - 2} height={he} rx={3} fill="rgba(236,122,162,0.16)" stroke={B.pink} strokeDasharray="4 3" strokeWidth={1.4} />
              )}
            </g>
          );
        })}
        <path d={ghost} fill="none" stroke={B.muted} strokeWidth={1.6} strokeDasharray="2 5" strokeLinecap="round" opacity={0.8} />
        {/* skala barw i podłoże */}
        <rect x={L.hx} y={base + 10} width={L.hw} height={14} rx={7} fill={`url(#${uid}-scale)`} stroke={B.line} />
        {envMarks.map((v, i) => (
          <g key={i} transform={`translate(${L.hx + v * L.hw} ${base + 30})`}>
            <path d="M0 0 L9 14 L-9 14 Z" fill={B.text} />
          </g>
        ))}
        <text x={L.hx} y={base + 66} fontSize={L.small - 2} fill={B.muted} fontFamily={FONT}>
          jasna
        </text>
        <text x={L.hx + L.hw} y={base + 66} textAnchor="end" fontSize={L.small - 2} fill={B.muted} fontFamily={FONT}>
          ciemna
        </text>
        <text x={L.hx + L.hw / 2} y={base + 66} textAnchor="middle" fontSize={L.small - 2} fill={B.text} fontFamily={FONT}>
          ▲ barwa podłoża
        </text>
        {/* średnia barwa populacji */}
        <g style={{ transform: `translate(${(L.hx + mean * L.hw).toFixed(1)}px, 0px)`, transition: anim ? "transform 0.6s ease" : undefined }}>
          <line x1={0} x2={0} y1={L.hy - 2} y2={base + 26} stroke={B.accent} strokeWidth={2.5} />
          <circle cx={0} cy={L.hy - 2} r={5} fill={B.accent} />
        </g>
        {wide && (
          <g fontFamily={FONT} fontSize={L.small - 3}>
            <line x1={L.hx} x2={L.hx + 18} y1={base + 96} y2={base + 96} stroke={B.accent} strokeWidth={2.5} />
            <text x={L.hx + 26} y={base + 101} fill={B.muted}>
              średnia
            </text>
            <line x1={L.hx + 100} x2={L.hx + 118} y1={base + 96} y2={base + 96} stroke={B.muted} strokeWidth={1.6} strokeDasharray="2 5" />
            <text x={L.hx + 126} y={base + 101} fill={B.muted}>
              start
            </text>
            <rect x={L.hx + 182} y={base + 89} width={14} height={14} rx={3} fill="rgba(236,122,162,0.16)" stroke={B.pink} strokeDasharray="4 3" />
            <text x={L.hx + 202} y={base + 101} fill={B.muted}>
              zjedzone
            </text>
          </g>
        )}
      </SvgPart>
    </SvgStage>
  );
}
