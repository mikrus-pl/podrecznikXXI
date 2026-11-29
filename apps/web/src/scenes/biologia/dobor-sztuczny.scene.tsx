/**
 * Dobór sztuczny (2D, SVG): od dzikiej kapusty z nadmorskiego klifu do odmian warzyw – pokolenie po pokoleniu.
 *
 * Na polu rośnie 8 roślin jednego pokolenia. Różnią się trochę wybraną cechą (zmienność dziedziczna).
 * Hodowca zbiera nasiona tylko z 2 roślin, u których ta cecha jest największa (zaznaczone ramką) – z nich
 * wyrasta następne pokolenie. Potomstwo ma wartość cechy zbliżoną do średniej rodziców z losową różnicą
 * (mutacje, mieszanie się genów), dlatego zmienność nie znika. Po 15 pokoleniach typowa roślina to już
 * odmiana z lekcji:
 *   liście          → jarmuż,
 *   pąk szczytowy   → kapusta głowiasta,
 *   pąki boczne     → brukselka,
 *   kwiatostan      → brokuł (i kalafior),
 *   łodyga          → kalarepa.
 * Tryb „przyroda” to kontrast z doborem naturalnym: na klifie nikt nie wybiera wielkich liści ani główek –
 * nasiona wydają rośliny dopasowane do warunków klifu, a wielkość cechy nie daje przewagi (model: przeżywa
 * połowa roślin najbliższych formie dzikiej – dobór stabilizujący), więc populacja pozostaje dziką kapustą.
 * Liczby są umowne: 15 pokoleń w modelu to w rzeczywistości setki pokoleń i ok. 2 tys. lat uprawy;
 * jednostka cechy dobrana tak, że po 15 pokoleniach hodowli średnia cecha jest 5 razy większa niż u dzikiej.
 *
 * Elementy (id → YAML `parts`): rosliny, wybrane, wykres, odmiana.
 * Stan (`state` / `controls` / `params`):
 *   cecha     ("pak-szczytowy") – "liscie" | "pak-szczytowy" | "paki-boczne" | "kwiatostan" | "lodyga",
 *   wybiera   ("hodowca")       – "hodowca" (dobór sztuczny) | "przyroda" (dobór naturalny na klifie),
 *   pokolenie (0)               – numer pokolenia 0…15,
 *   odtwarzaj (false)           – scena sama przechodzi do kolejnych pokoleń (wyłączenie = pauza).
 */
import { useId, useMemo } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp, gauss, mix, useAutoplay, useStageAspect } from "./svg-wspolne";

type Trait = "liscie" | "pak-szczytowy" | "paki-boczne" | "kwiatostan" | "lodyga";
type Who = "hodowca" | "przyroda";

const TRAITS: Trait[] = ["liscie", "pak-szczytowy", "paki-boczne", "kwiatostan", "lodyga"];
const INFO: Record<Trait, { what: [string, string]; variety: string; short: string }> = {
  liscie: { what: ["największe", "liście"], variety: "jarmuż", short: "liście" },
  "pak-szczytowy": { what: ["największy", "pąk szczytowy"], variety: "kapusta głowiasta", short: "pąk szczytowy" },
  "paki-boczne": { what: ["największe", "pąki boczne"], variety: "brukselka", short: "pąki boczne" },
  kwiatostan: { what: ["największy", "kwiatostan"], variety: "brokuł i kalafior", short: "kwiatostan" },
  lodyga: { what: ["najgrubsza", "łodyga"], variety: "kalarepa", short: "łodyga" },
};

const N = 8;
const MAX_GEN = 15;
/** ile razy większa jest cecha po 15 pokoleniach hodowli niż u dzikiej kapusty (jednostka umowna) */
const GAIN = 4;

interface Gen {
  /** wartość cechy (0 = jak u dzikiej kapusty, 1 = odmiana) – to, co widać */
  t: number[];
  /** indeksy roślin, z których zebrano nasiona */
  parents: [number, number];
}

function simulate(trait: Trait, who: Who): Gen[] {
  const code = TRAITS.indexOf(trait);
  const rnd = seeded(97 + code * 31 + (who === "przyroda" ? 500 : 0));
  let g = Array.from({ length: N }, () => gauss(rnd) * 0.06);
  const raw: { ph: number[]; parents: [number, number] }[] = [];
  for (let gen = 0; gen <= MAX_GEN; gen++) {
    const ph = g.map((v) => v + gauss(rnd) * 0.025);
    const idx = ph.map((_, i) => i);
    let parents: [number, number];
    if (who === "hodowca") {
      const best = [...idx].sort((a, b) => ph[b]! - ph[a]!);
      parents = [best[0]!, best[1]!];
    } else {
      // na klifie: wydają nasiona rośliny najbliższe formie dzikiej (połowa populacji), wśród nich losowo dwie
      const fit = [...idx].sort((a, b) => Math.abs(ph[a]!) - Math.abs(ph[b]!)).slice(0, 4);
      const i = Math.floor(rnd() * 4);
      let j = Math.floor(rnd() * 3);
      if (j >= i) j++;
      parents = [fit[i]!, fit[j]!];
    }
    raw.push({ ph, parents });
    const mid = (g[parents[0]]! + g[parents[1]]!) / 2;
    g = Array.from({ length: N }, () => mid + gauss(rnd) * 0.065);
  }
  // jednostka umowna: po 15 pokoleniach hodowli średnia = 1
  const last = raw[MAX_GEN]!.ph;
  const scale = who === "hodowca" ? 1 / Math.max(0.3, last.reduce((a, v) => a + v, 0) / N) : 1;
  return raw.map((r) => ({ t: r.ph.map((v) => v * scale), parents: r.parents }));
}

/* ───────────────────────── rysunek rośliny ───────────────────────── */

interface Traits {
  liscie: number;
  pak: number;
  boczne: number;
  kwiat: number;
  lodyga: number;
}

const pos = (v: number) => Math.max(0, v);

function leafPath(len: number, w: number, curl: number) {
  const n = 16;
  const top: string[] = [];
  const bot: string[] = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    const env = Math.pow(Math.sin(Math.PI * u), 0.75);
    const rip = curl * Math.sin(u * Math.PI * 10) * Math.sin(Math.PI * u);
    top.push(`${(len * u).toFixed(1)} ${(-w * env - rip).toFixed(1)}`);
    bot.unshift(`${(len * u).toFixed(1)} ${(w * env * 0.8 + rip * 0.6).toFixed(1)}`);
  }
  return `M${top.join(" L")} L${bot.join(" L")} Z`;
}

function Plant({ tr, x, y, s }: { tr: Traits; x: number; y: number; s: number }) {
  const L = clamp(tr.liscie, -0.2, 1.3);
  const P = pos(clamp(tr.pak, -0.2, 1.3));
  const Bk = pos(clamp(tr.boczne, -0.2, 1.3));
  const K = pos(clamp(tr.kwiat, -0.2, 1.3));
  const S = pos(clamp(tr.lodyga, -0.2, 1.3));

  // zgrubiała łodyga (kalarepa) – kula tuż nad ziemią
  const rg = 4 + 26 * S;
  const globe = S > 0.04;
  const base = globe ? -(2 * rg + 1) : 0;
  const stemLen = Math.max(22, 60 + 78 * Bk - 28 * P - 26 * S);
  const top = base - stemLen;
  const leafCol = mix("#8fb3a6", "#3f7d52", clamp(L * 1.1, 0, 1));
  const leafEdge = mix("#5d7f73", "#24502f", clamp(L, 0, 1));
  const len = (26 + 30 * L) * (1 - 0.3 * clamp(Bk, 0, 1));
  const curl = L > 0.15 ? 1 + 3.2 * (L - 0.15) : 0;

  const rh = 5 + 30 * P;
  const headCy = top - rh * 0.75;
  const headTop = headCy - rh;
  const rk = 6 + 26 * K;
  const kCy = headTop - rk * 0.55 + 2;
  const floret = mix("#d9c85a", "#3f7f4c", clamp(K * 1.8, 0, 1));
  const rb = 1.2 + 7.5 * Bk;

  const leaves = Array.from({ length: 6 }, (_, i) => {
    const side = i % 2 ? 1 : -1;
    const ly = base - (0.12 + (0.72 * i) / 5) * stemLen;
    const ang = -(18 + i * 9);
    const l = len * (1 - i * 0.07);
    return { side, ly, ang, l };
  });

  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(3)})`}>
      <ellipse cx={0} cy={2} rx={34} ry={5} fill="#3a3328" opacity={0.8} />
      {/* łodyga */}
      <path d={`M0 ${base} L0 ${top}`} stroke="#7fa37a" strokeWidth={4 + 3 * Bk} strokeLinecap="round" />
      {globe && (
        <g>
          <circle cx={0} cy={-rg - 1} r={rg} fill="#bcd69a" stroke="#6f9a64" strokeWidth={1.4} />
          <path d={`M${-rg * 0.5} ${-rg * 1.6} q${rg * 0.5} ${rg * 0.4} ${rg} 0`} fill="none" stroke="#8fb27b" strokeWidth={1.2} />
        </g>
      )}
      {/* liście */}
      {leaves.map((lf, i) => (
        <g key={i} transform={`translate(0 ${lf.ly.toFixed(1)}) scale(${lf.side} 1) rotate(${lf.ang})`}>
          <path d={leafPath(lf.l, lf.l * 0.3, curl)} fill={leafCol} stroke={leafEdge} strokeWidth={1.2} strokeLinejoin="round" />
          <path d={`M0 0 L${(lf.l * 0.9).toFixed(1)} 0`} stroke={leafEdge} strokeWidth={1} opacity={0.7} />
        </g>
      ))}
      {/* pąki boczne (w kątach liści) */}
      {Bk > 0.03 &&
        leaves.map((lf, i) => <circle key={`b${i}`} cx={lf.side * (3 + rb * 0.7)} cy={lf.ly - rb * 0.6} r={rb} fill="#a9cf86" stroke="#5f8f55" strokeWidth={1.1} />)}
      {/* pąk szczytowy (główka) */}
      <g>
        <circle cx={0} cy={headCy} r={rh} fill="#c3dca4" stroke="#6f9a64" strokeWidth={1.4} />
        {P > 0.2 && (
          <>
            <path d={`M${-rh * 0.8} ${headCy - rh * 0.1} q${rh * 0.8} ${-rh * 0.9} ${rh * 1.6} ${-rh * 0.1}`} fill="none" stroke="#8db27a" strokeWidth={1.4} />
            <path d={`M${-rh * 0.6} ${headCy + rh * 0.4} q${rh * 0.6} ${-rh * 0.6} ${rh * 1.2} 0`} fill="none" stroke="#8db27a" strokeWidth={1.2} />
            <path d={`M0 ${headCy - rh} q${-rh * 0.3} ${rh} 0 ${rh * 2}`} fill="none" stroke="#8db27a" strokeWidth={1} opacity={0.7} />
          </>
        )}
      </g>
      {/* kwiatostan */}
      <g>
        {[
          [0, -0.45],
          [-0.55, -0.1],
          [0.55, -0.1],
          [-0.3, -0.6],
          [0.3, -0.6],
          [0, 0.05],
          [-0.75, 0.2],
          [0.75, 0.2],
        ].map(([dx, dy], i) => (
          <circle key={i} cx={dx! * rk} cy={kCy + dy! * rk} r={rk * (K > 0.2 ? 0.42 : 0.36)} fill={floret} stroke={mix("#8a7f2e", "#24502f", clamp(K * 1.8, 0, 1))} strokeWidth={1} />
        ))}
      </g>
    </g>
  );
}

function traitsFor(trait: Trait, t: number, i: number): Traits {
  // pozostałe cechy – drobne różnice między roślinami (wygląd), bez doboru
  const j = (k: number) => (((i * 37 + k * 11) % 7) - 3) * 0.012;
  const tr: Traits = { liscie: j(1), pak: j(2), boczne: j(3), kwiat: j(4), lodyga: j(5) };
  if (trait === "liscie") tr.liscie = t;
  if (trait === "pak-szczytowy") tr.pak = t;
  if (trait === "paki-boczne") tr.boczne = t;
  if (trait === "kwiatostan") tr.kwiat = t;
  if (trait === "lodyga") tr.lodyga = t;
  return tr;
}

const fx = (v: number) => `×${(Math.round(v * 10) / 10).toFixed(1).replace(".", ",")}`;

/* ───────────────────────── scena ───────────────────────── */

export default function DoborSztuczny() {
  const uid = useId().replace(/:/g, "");
  const scene = useScene();
  const rawTrait = useSceneValue<string>("cecha", "pak-szczytowy");
  const trait: Trait = (TRAITS as string[]).includes(rawTrait) ? (rawTrait as Trait) : "pak-szczytowy";
  const who: Who = useSceneValue<string>("wybiera", "hodowca") === "przyroda" ? "przyroda" : "hodowca";
  const gen = clamp(Math.round(Number(useSceneValue<number>("pokolenie", 0)) || 0), 0, MAX_GEN);
  useAutoplay("odtwarzaj", "pokolenie", gen, { min: 0, max: MAX_GEN, inc: 1, ms: 900 });
  const { ref, aspect } = useStageAspect<SVGSVGElement>();
  const wide = aspect >= 1.25;
  const anim = scene.motion > 0;

  const gens = useMemo(() => simulate(trait, who), [trait, who]);
  const cur = gens[gen]!;
  const mean = (g: Gen) => g.t.reduce((a, v) => a + v, 0) / N;
  const M = (t: number) => 1 + GAIN * t;
  const info = INFO[trait];

  const L = wide
    ? { vb: "0 0 960 540", field: { x: 16, y: 64, w: 600, h: 460 }, cols: 4, fs: 19, big: 28, tag: 16, chart: { x0: 690, x1: 930, y0: 168, y1: 350 } }
    : { vb: "0 0 600 600", field: { x: 8, y: 48, w: 584, h: 344 }, cols: 4, fs: 22, big: 30, tag: 21, chart: { x0: 62, x1: 292, y0: 430, y1: 552 } };
  const F = L.field;
  const cw = F.w / L.cols;
  const ch = F.h / 2;
  /** miejsce na roślinę: komórka bez marginesu na podpis „✓ nasiona” */
  const ps = Math.min(cw / 150, (ch - 40) / 178);

  const C = L.chart;
  const X = (g: number) => C.x0 + (g / MAX_GEN) * (C.x1 - C.x0);
  const Y = (m: number) => C.y1 - ((clamp(m, 0.5, 6) - 0.5) / 5.5) * (C.y1 - C.y0);

  const meanNow = mean(cur);
  const line = gens
    .slice(0, gen + 1)
    .map((g, i) => `${i ? "L" : "M"}${X(i).toFixed(1)} ${Y(M(mean(g))).toFixed(1)}`)
    .join("");

  const T = wide ? { x: 650, y: 46 } : { x: 322, y: 428 };
  const reached = who === "hodowca" && meanNow >= 0.85;

  return (
    <SvgStage
      ref={ref}
      viewBox={L.vb}
      role="img"
      aria-label={`Pokolenie ${gen}. Wybiera ${who === "hodowca" ? "hodowca" : "przyroda"}. Średnia wielkość cechy (${info.short}) ${fx(M(meanNow))} względem dzikiej kapusty.`}
    >
      <defs>
        <style>{`
          @keyframes ${uid}-in { from { opacity: 0; } to { opacity: 1; } }
          .${uid}-born { animation: ${uid}-in 0.55s ease-out both; }
          .${uid}-pick { animation: ${uid}-in 0.4s 0.45s ease-out both; }
        `}</style>
      </defs>

      {/* nagłówek */}
      <g fontFamily={FONT}>
        <text x={F.x + 8} y={wide ? 42 : 36} fontSize={L.big} fontWeight={700} fill={B.text}>
          pokolenie {gen}
        </text>
        <text x={F.x + F.w - 8} y={wide ? 42 : 36} textAnchor="end" fontSize={L.fs} fill={B.muted}>
          {who === "hodowca" ? "pole hodowcy" : "nadmorski klif"}
        </text>
      </g>

      {/* rośliny */}
      <SvgPart id="rosliny" anchor={[F.x + cw * 0.5, F.y + 18]}>
        <rect x={F.x} y={F.y} width={F.w} height={F.h} rx={18} fill={who === "hodowca" ? "#2a2a20" : "#22303a"} stroke={B.line} />
        {who === "przyroda" && <path d={`M${F.x} ${F.y + F.h - 90} q${F.w * 0.3} -40 ${F.w * 0.55} -12 t${F.w * 0.45} -30 V${F.y + F.h - 18} q0 18 -18 18 H${F.x + 18} q-18 0 -18 -18 Z`} fill="#3a3a33" opacity={0.6} />}
        <g key={`p${gen}-${trait}-${who}`} className={anim ? `${uid}-born` : undefined}>
          {cur.t.map((t, i) => {
            const c = i % L.cols;
            const r = Math.floor(i / L.cols);
            return <Plant key={i} tr={traitsFor(trait, t, i)} x={F.x + (c + 0.5) * cw} y={F.y + (r + 1) * ch - (wide ? 38 : 34)} s={ps} />;
          })}
        </g>
      </SvgPart>

      {/* rośliny, z których zebrano nasiona */}
      <SvgPart id="wybrane" anchor={[F.x + ((cur.parents[0] % L.cols) + 1) * cw - 18, F.y + Math.floor(cur.parents[0] / L.cols) * ch + 20]}>
        <g key={`s${gen}-${trait}-${who}`} className={anim ? `${uid}-pick` : undefined}>
          {cur.parents.map((i) => {
            const c = i % L.cols;
            const r = Math.floor(i / L.cols);
            const x = F.x + c * cw + 5;
            const y = F.y + r * ch + 4;
            return (
              <g key={i}>
                <rect x={x} y={y} width={cw - 10} height={ch - 8} rx={14} fill="none" stroke={B.accent} strokeWidth={2.5} />
                <text x={x + (cw - 10) / 2} y={y + ch - (wide ? 18 : 15)} textAnchor="middle" fontSize={L.tag} fontWeight={700} fill={B.accent} fontFamily={FONT}>
                  ✓ nasiona
                </text>
              </g>
            );
          })}
        </g>
      </SvgPart>

      {/* kto wybiera i co */}
      <SvgPart id="odmiana" anchor={[T.x + (wide ? 260 : 230), T.y + 8]}>
        <g fontFamily={FONT}>
          <text x={T.x} y={T.y} fontSize={L.fs} fill={B.muted}>
            {who === "hodowca" ? "hodowca wybiera:" : "wybiera przyroda:"}
          </text>
          {(who === "hodowca" ? info.what : (["przeżywają rośliny", "dopasowane do klifu"] as const)).map((ln, i) => (
            <text key={i} x={T.x} y={T.y + (i + 1) * (L.fs + 8)} fontSize={L.fs + 1} fontWeight={700} fill={who === "hodowca" ? B.accent : B.text}>
              {ln}
            </text>
          ))}
          {wide ? (
            <>
              <text x={T.x} y={C.y1 + 74} fontSize={L.fs} fill={B.muted}>
                {who === "hodowca" ? (reached ? "powstała odmiana:" : "cel hodowcy:") : "na klifie rośnie:"}
              </text>
              <text x={T.x} y={C.y1 + 104} fontSize={L.fs + 3} fontWeight={700} fill={reached ? B.accent : B.text}>
                {who === "hodowca" ? info.variety : "dzika kapusta"}
              </text>
              <text x={T.x} y={C.y1 + 136} fontSize={L.fs} fill={B.muted}>
                {info.short}: średnio {fx(M(meanNow))}
              </text>
            </>
          ) : (
            <>
              <text x={T.x} y={T.y + 94} fontSize={L.fs} fill={B.muted}>
                {who === "hodowca" ? (reached ? "powstała odmiana:" : "cel hodowcy:") : "na klifie rośnie:"}
              </text>
              <text x={T.x} y={T.y + 122} fontSize={L.fs + 2} fontWeight={700} fill={reached ? B.accent : B.text}>
                {who === "hodowca" ? info.variety : "dzika kapusta"}
              </text>
              <text x={T.x} y={T.y + 156} fontSize={L.fs} fill={B.muted}>
                średnio {fx(M(meanNow))}
              </text>
            </>
          )}
        </g>
      </SvgPart>

      {/* wykres: średnia wielkość cechy w kolejnych pokoleniach */}
      <SvgPart id="wykres" anchor={[C.x0 + 16, C.y0 + 10]}>
        <g fontFamily={FONT} fontSize={L.fs - 2}>
          {[1, 3, 5].map((m) => (
            <g key={m}>
              <line x1={C.x0} x2={C.x1} y1={Y(m)} y2={Y(m)} stroke={B.line} />
              <text x={C.x0 - 8} y={Y(m) + 6} textAnchor="end" fill={B.muted}>
                {`×${m}`}
              </text>
            </g>
          ))}
          <line x1={C.x0} x2={C.x0} y1={C.y0} y2={C.y1} stroke={B.muted} strokeWidth={1.4} />
          <line x1={C.x0} x2={C.x1} y1={C.y1} y2={C.y1} stroke={B.muted} strokeWidth={1.4} />
          {[0, 5, 10, 15].map((g) => (
            <text key={g} x={X(g)} y={C.y1 + 24} textAnchor="middle" fill={B.muted}>
              {g}
            </text>
          ))}
          <text x={C.x1} y={C.y0 - 12} textAnchor="end" fill={B.muted}>
            {wide ? "średnia cecha · pokolenia" : "pokolenia"}
          </text>
          {/* rozrzut w każdym pokoleniu: od najmniejszej do największej rośliny */}
          {gens.slice(0, gen + 1).map((g, i) => (
            <line key={i} x1={X(i)} x2={X(i)} y1={Y(M(Math.min(...g.t)))} y2={Y(M(Math.max(...g.t)))} stroke={B.accent} strokeWidth={3} opacity={0.28} strokeLinecap="round" />
          ))}
          <path d={line} fill="none" stroke={B.accent} strokeWidth={3} strokeLinejoin="round" />
          {gens.slice(0, gen + 1).map((g, i) => (
            <circle key={`m${i}`} cx={X(i)} cy={Y(M(mean(g)))} r={i === gen ? 6 : 3} fill={B.accent} />
          ))}
        </g>
      </SvgPart>
    </SvgStage>
  );
}
