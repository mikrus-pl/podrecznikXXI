/**
 * Gamety (2D, SVG) – trzy widoki (`widok`), każdy uczy jednej rzeczy:
 *
 *  "skala"       – komórka jajowa i plemnik w PRAWDZIWYCH proporcjach (jedna skala dla obu, 2800 j. = 1 mm):
 *                  komórka jajowa 0,12 mm, z osłonkami ok. 0,15 mm, główka plemnika ok. 0,005 mm (liczby z lekcji);
 *                  wstawka ok. 0,005 mm i witka ok. 0,045 mm (cały plemnik ok. 0,055 mm – wiedza medyczna, w scenie
 *                  bez liczby). Suwak `glowki` układa główki plemnika wzdłuż średnicy komórki jajowej:
 *                  n × 0,005 mm, przy n = 24 dokładnie 0,12 mm. `objetosc` – rachunek objętości (główka jako kulka):
 *                  24 · 24 · 24 = 13 824 („kilkanaście tysięcy razy” z lekcji). Lupa (5 razy większa skala) –
 *                  budowa plemnika: główka (jądro, pęcherzyk z enzymami), wstawka (mitochondria), witka.
 *  "chromosomy"  – jądro komórki jajowej (23 chromosomy, różowe – od matki) i plemnika (23, błękitne – od ojca);
 *                  `polacz` – zapłodnienie: zygota ma 46 = 23 pary. `polowa: false` – eksperyment myślowy z lekcji:
 *                  gamety z pełnym zestawem → 46 + 46 = 92, w kolejnym pokoleniu 92 + 92 = 184, potem 368.
 *  "macierzyste" – komórka macierzysta zarodka: każdy podział daje jedną komórkę macierzystą (zapas zostaje)
 *                  i jedną, która różnicuje się w wybrany typ (`cel`): krwinka czerwona (bez jądra), komórka naskórka,
 *                  nerwowa, mięśniowa (gładka, wrzecionowata), kostna. Przycisk „Podziel komórkę” w scenie (ok. 1,3 s).
 *
 * Elementy (id → YAML `parts`):
 *   skala:       "komorka-jajowa", "oslonki", "jadro-jajowe", "plemnik", "glowka", "wstawka", "witka", "skala", "szereg"
 *   chromosomy:  "gameta-zenska", "gameta-meska", "zygota", "rachunek"
 *   macierzyste: "zarodek", "komorka-macierzysta", "krwinka", "naskorek", "neuron", "miesniowa", "kostna"
 * Stan (`params` / `state` / `controls`):
 *   widok ("skala") – "skala" | "chromosomy" | "macierzyste",
 *   glowki (0) – 0…24, objetosc (false),
 *   polacz (true), polowa (true), pokolenie (1) – 1…3,
 *   cel ("krwinka") – "krwinka" | "naskorek" | "neuron" | "miesniowa" | "kostna",
 *   podzialy (0) – 0…12 (przycisk w scenie dodaje 1; suwak o tym id przesuwa się razem z nim).
 */
import { useId, useMemo, useRef, type ReactNode } from "react";
import { SvgPart, SvgStage, seeded, smooth, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp, mix } from "./svg-wspolne";
import {
  ArrowLine,
  BG,
  BLOOD,
  C_MAT,
  C_MITO,
  C_NUC,
  C_PAT,
  FS,
  H,
  Head,
  Label,
  SvgButton,
  W,
  pl,
  useOnce,
  useTween,
} from "./gamety-wspolne";

type Pt = [number, number];

/* ════════════════════════════ widok „skala” ════════════════════════════ */

const K = 2800; // jednostek viewBox na 1 mm
const R_CELL = (0.12 / 2) * K; // 168
const R_ZONA = (0.15 / 2) * K; // 210
const HEAD_L = 0.005 * K; // 14
const HEAD_W = 0.003 * K; // 8,4
const MID_L = 0.005 * K; // 14
const TAIL_L = 0.045 * K; // 126
const EC: Pt = [250, 335];
const LUPA = { x: 540, y: 518, r: 115, s: 5 };
const N_ROW = Math.round((2 * R_CELL) / HEAD_L); // 24

/** Plemnik zwrócony główką w lewo; (x, y) – środek główki, s – powiększenie względem skali K. */
function Sperm({ x, y, s, detail = false, ids = false }: { x: number; y: number; s: number; detail?: boolean; ids?: boolean }) {
  const rx = (HEAD_L / 2) * s;
  const ry = (HEAD_W / 2) * s;
  const m0 = x + rx;
  const m1 = m0 + MID_L * s;
  const hm = Math.max(3, 0.0012 * K * s); // grubość wstawki
  const tailPts: string[] = [];
  const N = 48;
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    const px = m1 + u * TAIL_L * s;
    const py = y + 2.6 * s * Math.sin(u * Math.PI * 5) * (0.25 + 0.75 * u);
    tailPts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
  }
  const head = (
    <g>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={detail ? mix(C_PAT, BG, 0.75) : C_PAT} stroke={C_PAT} strokeWidth={detail ? 2.5 : 0} />
      {detail && (
        <>
          {/* jądro z 23 chromosomami */}
          <ellipse cx={x + rx * 0.14} cy={y} rx={rx * 0.66} ry={ry * 0.72} fill={C_NUC} fillOpacity={0.55} stroke={C_NUC} strokeWidth={2} />
          {/* pęcherzyk z enzymami na czubku (akrosom) */}
          <path
            d={`M${x - rx * 0.2} ${y - ry * 0.98} A${rx} ${ry} 0 0 0 ${x - rx * 0.2} ${y + ry * 0.98} A${rx * 0.36} ${ry * 0.98} 0 0 1 ${x - rx * 0.2} ${y - ry * 0.98} Z`}
            fill={B.mint}
            fillOpacity={0.7}
          />
        </>
      )}
    </g>
  );
  const mid = (
    <g>
      <rect x={m0 - 1} y={y - hm / 2} width={m1 - m0 + 1} height={hm} rx={hm / 2} fill={C_MITO} fillOpacity={detail ? 0.35 : 0.9} stroke={detail ? C_MITO : "none"} strokeWidth={2} />
      {detail &&
        Array.from({ length: 7 }, (_, i) => {
          const xa = m0 + ((i + 0.3) / 7) * (m1 - m0);
          return <line key={i} x1={xa - 3} y1={y - hm / 2 + 2} x2={xa + 5} y2={y + hm / 2 - 2} stroke={C_MITO} strokeWidth={4} strokeLinecap="round" />;
        })}
    </g>
  );
  const tail = <polyline points={tailPts.join(" ")} fill="none" stroke={C_PAT} strokeWidth={Math.max(1.8, 0.6 * s)} strokeLinecap="round" strokeLinejoin="round" />;
  if (!ids) return <g>{tail}{mid}{head}</g>;
  return (
    <>
      <SvgPart id="witka" anchor={[LUPA.x + 74, LUPA.y + 30]}>
        {tail}
      </SvgPart>
      <SvgPart id="wstawka" anchor={[(m0 + m1) / 2 + 12, y - 30]}>
        {mid}
      </SvgPart>
      <SvgPart id="glowka" anchor={[x - rx - 4, y + 34]}>
        {head}
      </SvgPart>
    </>
  );
}

function Skala() {
  const clip = `gamety-lupa-${useId().replace(/:/g, "")}`;
  const n = clamp(Math.round(Number(useSceneValue<number>("glowki", 0))), 0, N_ROW);
  const vol = !!useSceneValue("objetosc", false);

  const granules = useMemo(() => {
    const r = seeded(7);
    const out: { x: number; y: number; r: number }[] = [];
    while (out.length < 70) {
      const a = r() * Math.PI * 2;
      const d = Math.sqrt(r()) * (R_CELL - 12);
      const x = EC[0] + Math.cos(a) * d;
      const y = EC[1] + Math.sin(a) * d;
      if (Math.abs(y - EC[1]) < 10) continue; // pas średnicy zostaje wolny na szereg główek
      out.push({ x, y, r: 2.5 + r() * 3.5 });
    }
    return out;
  }, []);

  const [cx, cy] = EC;
  const ring = `M${cx - R_ZONA} ${cy} a${R_ZONA} ${R_ZONA} 0 1 0 ${2 * R_ZONA} 0 a${R_ZONA} ${R_ZONA} 0 1 0 ${-2 * R_ZONA} 0 Z M${cx - R_CELL} ${cy} a${R_CELL} ${R_CELL} 0 1 1 ${2 * R_CELL} 0 a${R_CELL} ${R_CELL} 0 1 1 ${-2 * R_CELL} 0 Z`;
  const spermAt: Pt = [494, 250];
  const len = n * 0.005;
  const countLine = n === 0 ? "Ile główek w średnicy?" : `${n} × 0,005 mm = ${pl(len)} mm`;
  const ratio = (2 * R_CELL) / HEAD_L; // 24

  return (
    <>
      <Head title="Prawdziwe proporcje" />

      {/* podziałka: 0,05 mm */}
      <SvgPart id="skala" anchor={[624, 56]}>
        <g pointerEvents="none">
          <line x1={480} x2={480 + 0.05 * K} y1={40} y2={40} stroke={B.text} strokeWidth={3} />
          <line x1={480} x2={480} y1={32} y2={48} stroke={B.text} strokeWidth={3} />
          <line x1={480 + 0.05 * K} x2={480 + 0.05 * K} y1={32} y2={48} stroke={B.text} strokeWidth={3} />
        </g>
        <rect x={470} y={24} width={0.05 * K + 20} height={58} fill="transparent" />
        <Label x={480 + 0.025 * K} y={74} anchor="middle" color={B.muted}>
          0,05 mm
        </Label>
      </SvgPart>

      {/* osłonki: pierścień 0,12 → 0,15 mm */}
      <SvgPart id="oslonki" anchor={[cx + R_ZONA * 0.72, cy - R_ZONA * 0.72]}>
        <path d={ring} fillRule="evenodd" fill={B.text} fillOpacity={0.07} stroke={B.text} strokeOpacity={0.4} strokeWidth={2} />
        <g pointerEvents="none">
          <line x1={cx - R_ZONA} x2={cx + R_ZONA} y1={112} y2={112} stroke={B.muted} strokeWidth={1.5} />
          <line x1={cx - R_ZONA} x2={cx - R_ZONA} y1={104} y2={120} stroke={B.muted} strokeWidth={1.5} />
          <line x1={cx + R_ZONA} x2={cx + R_ZONA} y1={104} y2={120} stroke={B.muted} strokeWidth={1.5} />
        </g>
        <Label x={cx} y={100} anchor="middle" color={B.muted} backing="z osłonkami ok. 0,15 mm">
          z osłonkami ok. 0,15 mm
        </Label>
      </SvgPart>

      {/* komórka jajowa: cytoplazma z materiałami zapasowymi */}
      <SvgPart id="komorka-jajowa" anchor={[cx - R_CELL * 0.62, cy + R_CELL * 0.62]}>
        <circle cx={cx} cy={cy} r={R_CELL} fill={mix(C_MAT, BG, 0.82)} stroke={C_MAT} strokeOpacity={0.7} strokeWidth={2.5} />
        <g pointerEvents="none">
          {granules.map((g, i) => (
            <circle key={i} cx={g.x} cy={g.y} r={g.r} fill={B.sun} fillOpacity={0.32} />
          ))}
        </g>
        <Label x={cx} y={cy + 118} anchor="middle" backing="komórka jajowa">
          komórka jajowa
        </Label>
      </SvgPart>

      <SvgPart id="jadro-jajowe" anchor={[cx - 50 + 44, cy - 76 - 30]}>
        <circle cx={cx - 50} cy={cy - 76} r={32} fill={C_NUC} fillOpacity={0.4} stroke={C_NUC} strokeWidth={2.5} />
      </SvgPart>

      {/* szereg główek wzdłuż średnicy */}
      <SvgPart id="szereg" anchor={[cx + R_CELL - 30, cy + 30]}>
        <g pointerEvents="none">
          <line x1={cx - R_CELL} x2={cx + R_CELL} y1={cy} y2={cy} stroke={B.text} strokeOpacity={n ? 0.25 : 0.6} strokeWidth={1.5} strokeDasharray={n ? "4 5" : undefined} />
          <line x1={cx - R_CELL} x2={cx - R_CELL} y1={cy - 9} y2={cy + 9} stroke={B.text} strokeOpacity={0.6} strokeWidth={1.5} />
          <line x1={cx + R_CELL} x2={cx + R_CELL} y1={cy - 9} y2={cy + 9} stroke={B.text} strokeOpacity={0.6} strokeWidth={1.5} />
          {Array.from({ length: n }, (_, i) => (
            <ellipse key={i} cx={cx - R_CELL + HEAD_L / 2 + i * HEAD_L} cy={cy} rx={HEAD_L / 2 - 0.6} ry={HEAD_W / 2} fill={C_PAT} />
          ))}
        </g>
        <rect x={cx - R_CELL} y={cy - 14} width={2 * R_CELL} height={28} fill="transparent" />
        <Label x={cx} y={cy - 16} anchor="middle" backing="0,12 mm">
          0,12 mm
        </Label>
      </SvgPart>

      {/* plemnik w tej samej skali */}
      <SvgPart id="plemnik" anchor={[spermAt[0] + 70, spermAt[1] + 34]}>
        <rect x={spermAt[0] - 14} y={spermAt[1] - 14} width={TAIL_L + MID_L + HEAD_L + 18} height={28} fill="transparent" />
        <Sperm x={spermAt[0]} y={spermAt[1]} s={1} />
        <Label x={spermAt[0] + 70} y={spermAt[1] - 26} anchor="middle">
          plemnik
        </Label>
      </SvgPart>

      {/* lupa: budowa plemnika */}
      <g pointerEvents="none">
        <line x1={spermAt[0] + HEAD_L} y1={spermAt[1] + 6} x2={LUPA.x - 30} y2={LUPA.y - LUPA.r + 4} stroke={B.muted} strokeWidth={1.5} strokeDasharray="5 5" />
        <Label x={LUPA.x - 6} y={LUPA.y - LUPA.r - 30} color={B.muted}>
          lupa ×{LUPA.s}
        </Label>
      </g>
      <defs>
        <clipPath id={clip}>
          <circle cx={LUPA.x} cy={LUPA.y} r={LUPA.r - 2} />
        </clipPath>
      </defs>
      <circle cx={LUPA.x} cy={LUPA.y} r={LUPA.r} fill={BG} stroke={B.muted} strokeWidth={3} />
      <g clipPath={`url(#${clip})`}>
        <Sperm x={LUPA.x - 70} y={LUPA.y} s={LUPA.s} detail ids />
      </g>
      <Label x={LUPA.x - 92} y={LUPA.y - 34}>
        główka
      </Label>
      <Label x={LUPA.x + 6} y={LUPA.y + 56} anchor="middle">
        wstawka
      </Label>
      <Label x={LUPA.x + 102} y={LUPA.y - 26} anchor="end">
        witka
      </Label>

      {/* rachunek */}
      <g pointerEvents="none">
        <text x={24} y={594} fontSize={FS} fontWeight={n === N_ROW ? 700 : 400} fill={n ? B.text : B.muted} fontFamily={FONT}>
          {countLine}
        </text>
        {vol && (
          <text x={24} y={628} fontSize={FS} fill={B.text} fontFamily={FONT}>
            {ratio} · {ratio} · {ratio} = <tspan fontWeight={700}>{pl(ratio ** 3)}</tspan> główek
          </text>
        )}
      </g>
    </>
  );
}

/* ════════════════════════════ widok „chromosomy” ════════════════════════════ */

/** Siatka pałeczek-chromosomów w kwadracie o boku `side` (gdy się nie mieszczą – wychodzą poza). */
function chromoGrid(n: number, cx: number, cy: number, side: number, colorOf: (i: number) => string, pairs = false, key = "c") {
  if (n <= 0) return null;
  const units = pairs ? Math.ceil(n / 2) : n;
  let best = { cols: 1, rows: units, score: Infinity };
  for (let cols = 1; cols <= units; cols++) {
    const rows = Math.ceil(units / cols);
    const dx = side / cols;
    const dy = side / rows;
    const ratio = (0.85 * dy) / ((pairs ? 0.8 : 0.55) * dx);
    const score = Math.abs(Math.log(ratio / 2.4)) + (cols * rows - units) * 0.02;
    if (score < best.score) best = { cols, rows, score };
  }
  let dx = side / best.cols;
  let dy = side / best.rows;
  const minW = pairs ? 8 : 4;
  const wFor = (d: number) => (pairs ? 0.8 : 0.55) * d;
  if (wFor(dx) < minW) {
    const k = minW / wFor(dx);
    dx *= k;
    dy *= k;
  }
  dy = Math.max(dy, 12);
  const gh = dy * best.rows;
  const out: ReactNode[] = [];
  for (let u = 0; u < units; u++) {
    const c = u % best.cols;
    const r = Math.floor(u / best.cols);
    // ostatni wiersz wyśrodkowany
    const inRow = r === best.rows - 1 ? units - r * best.cols : best.cols;
    const x0 = cx - (inRow * dx) / 2 + c * dx + dx / 2;
    const y0 = cy - gh / 2 + r * dy + dy / 2;
    const h = 0.8 * dy;
    if (pairs) {
      const w = Math.max(3, 0.32 * dx);
      for (let k = 0; k < 2 && 2 * u + k < n; k++) {
        const x = x0 + (k ? 0.5 : -0.5) * (w + 2);
        out.push(<rect key={`${key}${u}-${k}`} x={x - w / 2} y={y0 - h / 2} width={w} height={h} rx={w / 2} fill={colorOf(2 * u + k)} />);
      }
    } else {
      const w = Math.max(3, 0.5 * dx);
      out.push(<rect key={`${key}${u}`} x={x0 - w / 2} y={y0 - h / 2} width={w} height={h} rx={w / 2} fill={colorOf(u)} />);
    }
  }
  return out;
}

function Chromosomy() {
  const scene = useScene();
  const clip = `gamety-zygota-${useId().replace(/:/g, "")}`;
  const half = !!useSceneValue("polowa", true);
  const joined = !!useSceneValue("polacz", true);
  const gen = clamp(Math.round(Number(useSceneValue<number>("pokolenie", 1))), 1, 3);
  const g = half ? 23 : 46 * 2 ** (gen - 1); // chromosomy w jednej gamecie
  const z = 2 * g; // w zygocie
  const k = useTween(joined ? 1 : 0, 900, scene.motion > 0);
  const over = z / 46;

  const EGG: Pt = [165, 222];
  const SP: Pt = [494, 222];
  const ZY: Pt = [330, 530];
  const nucR = 78;
  const zR = 100;
  const zNuc = 80;
  const side = nucR * 1.38;

  const title = half ? (joined ? "23 + 23 = 46" : "23 + 23 = ?") : `${pl(g)} + ${pl(g)} = ${joined ? pl(z) : "?"}`;
  const sub = half
    ? gen > 1
      ? `Każda gameta niesie połowę · pokolenie ${gen}`
      : "Każda gameta niesie połowę zestawu"
    : `Gdyby gamety miały pełny zestaw · pokolenie ${gen}`;
  const zygColor = !half ? B.pink : B.text;
  const gameteCount = (c: number) => `${pl(c)} chromosom${c === 1 ? "" : c % 10 >= 2 && c % 10 <= 4 && (c % 100 < 12 || c % 100 > 14) ? "y" : "ów"}`;

  return (
    <>
      <Head title={title} sub={sub} subColor={half ? B.muted : B.pink} />

      {/* komórka jajowa – jądro z chromosomami od matki */}
      <SvgPart id="gameta-zenska" anchor={[EGG[0] - 90, EGG[1] - 80]}>
        <circle cx={EGG[0]} cy={EGG[1]} r={116} fill={mix(C_MAT, BG, 0.85)} stroke={C_MAT} strokeOpacity={0.7} strokeWidth={2.5} />
        <circle cx={EGG[0]} cy={EGG[1]} r={nucR} fill={mix(C_NUC, BG, 0.72)} stroke={C_NUC} strokeWidth={2.5} />
        <g pointerEvents="none">{chromoGrid(g, EGG[0], EGG[1], side, () => C_MAT, false, "e")}</g>
        <Label x={EGG[0]} y={376} anchor="middle">
          komórka jajowa
        </Label>
        <Label x={EGG[0]} y={410} anchor="middle" color={C_MAT} weight={700}>
          {gameteCount(g)}
        </Label>
      </SvgPart>

      <text x={330} y={238} textAnchor="middle" fontSize={52} fontWeight={700} fill={B.muted} fontFamily={FONT} pointerEvents="none">
        +
      </text>

      {/* plemnik – główka z jądrem (chromosomy od ojca) */}
      <SvgPart id="gameta-meska" anchor={[SP[0] + 96, SP[1] - 84]}>
        <path d={`M${SP[0] + 146} ${SP[1]} q6 -10 12 0 t12 0`} fill="none" stroke={C_PAT} strokeWidth={3} strokeLinecap="round" />
        <rect x={SP[0] + 100} y={SP[1] - 11} width={48} height={22} rx={11} fill={C_MITO} fillOpacity={0.35} stroke={C_MITO} strokeWidth={2} />
        <ellipse cx={SP[0]} cy={SP[1]} rx={112} ry={94} fill={mix(C_PAT, BG, 0.85)} stroke={C_PAT} strokeOpacity={0.8} strokeWidth={2.5} />
        <circle cx={SP[0] + 14} cy={SP[1]} r={nucR} fill={mix(C_NUC, BG, 0.72)} stroke={C_NUC} strokeWidth={2.5} />
        <g pointerEvents="none">{chromoGrid(g, SP[0] + 14, SP[1], side, () => C_PAT, false, "s")}</g>
        <Label x={SP[0]} y={376} anchor="middle">
          plemnik
        </Label>
        <Label x={SP[0]} y={410} anchor="middle" color={C_PAT} weight={700}>
          {gameteCount(g)}
        </Label>
      </SvgPart>

      {/* strzałki do zygoty */}
      <ArrowLine from={[200, 424]} to={[252, 466]} color={joined ? B.text : B.dim} width={3} opacity={0.4 + 0.6 * k} />
      <ArrowLine from={[460, 424]} to={[408, 466]} color={joined ? B.text : B.dim} width={3} opacity={0.4 + 0.6 * k} />

      {/* zygota */}
      <SvgPart id="zygota" anchor={[ZY[0] + 86, ZY[1] - 80]}>
        <circle cx={ZY[0]} cy={ZY[1]} r={zR} fill={mix(C_MAT, BG, 0.86)} fillOpacity={k} stroke={B.text} strokeOpacity={0.35 + 0.4 * k} strokeWidth={2.5} strokeDasharray={k < 0.5 ? "8 8" : undefined} />
        <defs>
          <clipPath id={clip}>
            <circle cx={ZY[0]} cy={ZY[1]} r={zR - 3} />
          </clipPath>
        </defs>
        <circle cx={ZY[0]} cy={ZY[1]} r={zNuc} fill={mix(C_NUC, BG, 0.72)} fillOpacity={k} stroke={over > 1 ? B.pink : C_NUC} strokeOpacity={k} strokeWidth={2.5} />
        <g pointerEvents="none" opacity={k} clipPath={`url(#${clip})`}>
          {chromoGrid(z, ZY[0], ZY[1], zNuc * 1.38, (i) => (half ? (i % 2 ? C_PAT : C_MAT) : i < g ? C_MAT : C_PAT), half, "z")}
        </g>
        {k < 0.5 && (
          <text x={ZY[0]} y={ZY[1] + 22} textAnchor="middle" fontSize={64} fontWeight={700} fill={B.dim} fontFamily={FONT} pointerEvents="none">
            ?
          </text>
        )}
      </SvgPart>

      <SvgPart id="rachunek" anchor={[110, 470]}>
        <rect x={16} y={488} width={196} height={110} fill="transparent" />
        <Label x={24} y={518} weight={700}>
          zygota
        </Label>
        <Label x={24} y={552} color={joined ? zygColor : B.dim} weight={700}>
          {joined ? pl(z) : "?"}
        </Label>
        {joined && half && (
          <Label x={24} y={586} color={B.muted}>
            = 23 pary
          </Label>
        )}
        {joined && !half && (
          <Label x={24} y={586} color={B.pink}>
            {over} razy za dużo!
          </Label>
        )}
      </SvgPart>
      {joined && (
        <g pointerEvents="none">
          {half ? (
            <>
              <Label x={448} y={518} color={B.muted}>
                tyle, ile ma
              </Label>
              <Label x={448} y={552} color={B.muted}>
                każda komórka
              </Label>
              <Label x={448} y={586} color={B.muted}>
                ciała: 46
              </Label>
            </>
          ) : (
            <>
              <Label x={448} y={518} color={B.muted}>
                co pokolenie
              </Label>
              <Label x={448} y={552} color={B.pink} weight={700}>
                2 razy więcej
              </Label>
            </>
          )}
        </g>
      )}
    </>
  );
}

/* ════════════════════════════ widok „macierzyste” ════════════════════════════ */

type Cel = "krwinka" | "naskorek" | "neuron" | "miesniowa" | "kostna";
const CELE: { id: Cel; name: string }[] = [
  { id: "krwinka", name: "krwinka czerwona" },
  { id: "naskorek", name: "komórka naskórka" },
  { id: "neuron", name: "komórka nerwowa" },
  { id: "miesniowa", name: "komórka mięśniowa" },
  { id: "kostna", name: "komórka kostna" },
];
const ROW_Y = [128, 226, 324, 422, 520];
const TX = 440; // środek rysunku komórki docelowej
const S: Pt = [150, 330];
const S_R = 58;
const C_STEM = B.mint;
const C_MUSCLE = "#c9858f";
const C_BONE = "#d9d2bf";

function StemCell({ x, y, r, opacity = 1 }: { x: number; y: number; r: number; opacity?: number }) {
  return (
    <g opacity={opacity}>
      <circle cx={x} cy={y} r={r} fill={mix(C_STEM, BG, 0.8)} stroke={C_STEM} strokeWidth={2.5} />
      <circle cx={x + r * 0.08} cy={y - r * 0.05} r={r * 0.45} fill={C_NUC} fillOpacity={0.45} stroke={C_NUC} strokeWidth={2} />
    </g>
  );
}

/** Rysunek komórki wyspecjalizowanej, środek w (0,0), szerokość ok. 80. */
function CellShape({ type }: { type: Cel }) {
  switch (type) {
    case "krwinka":
      return (
        <g>
          <circle r={30} fill={BLOOD} fillOpacity={0.85} stroke={mix(BLOOD, "#ffffff", 0.3)} strokeWidth={2} />
          <circle r={13} fill={mix(BLOOD, BG, 0.4)} />
        </g>
      );
    case "naskorek":
      return (
        <g>
          <path d="M-38 -10 L-22 -22 L24 -22 L38 -8 L34 16 L-32 18 Z" fill={B.muted} fillOpacity={0.22} stroke={B.text} strokeOpacity={0.75} strokeWidth={2} strokeLinejoin="round" />
          <ellipse cx={0} cy={-2} rx={11} ry={6} fill={C_NUC} fillOpacity={0.6} stroke={C_NUC} strokeWidth={1.5} />
        </g>
      );
    case "neuron":
      return (
        <g fill="none" stroke={B.text} strokeOpacity={0.8} strokeWidth={2.4} strokeLinecap="round">
          <path d="M-26 -4 L-40 -18 M-34 -12 L-40 -6 M-24 6 L-38 20 M-32 14 L-40 10 M-16 -12 L-14 -28 M-15 -20 L-22 -26 M-14 12 L-10 26" />
          <path d="M-4 0 L32 0 M32 0 L40 -8 M32 0 L41 0 M32 0 L40 8" />
          <circle cx={-18} cy={0} r={14} fill={mix(B.text, BG, 0.75)} />
          <circle cx={-18} cy={0} r={6} fill={C_NUC} stroke={C_NUC} strokeWidth={1} />
        </g>
      );
    case "miesniowa":
      return (
        <g>
          <path d="M-42 0 Q0 -20 42 0 Q0 20 -42 0 Z" fill={C_MUSCLE} fillOpacity={0.55} stroke={C_MUSCLE} strokeWidth={2} />
          <ellipse cx={0} cy={0} rx={11} ry={4} fill={C_NUC} stroke={C_NUC} strokeWidth={1} />
        </g>
      );
    case "kostna":
      return (
        <g>
          <g stroke={C_BONE} strokeWidth={2.2} strokeLinecap="round" fill="none">
            {Array.from({ length: 9 }, (_, i) => {
              const a = (i / 9) * Math.PI * 2 + 0.3;
              const x1 = Math.cos(a) * 15;
              const y1 = Math.sin(a) * 10;
              const x2 = Math.cos(a) * 34;
              const y2 = Math.sin(a) * 26;
              const bx = Math.cos(a + 0.35) * 30;
              const by = Math.sin(a + 0.35) * 23;
              return <path key={i} d={`M${x1} ${y1} L${x2} ${y2} M${(x1 + x2) / 1.9} ${(y1 + y2) / 1.9} L${bx} ${by}`} />;
            })}
          </g>
          <ellipse rx={17} ry={11} fill={mix(C_BONE, BG, 0.55)} stroke={C_BONE} strokeWidth={2} />
          <circle r={5.5} fill={C_NUC} />
        </g>
      );
  }
}

function Macierzyste() {
  const scene = useScene();
  const anim = scene.motion > 0;
  const celRaw = useSceneValue<string>("cel", "krwinka");
  const cel: Cel = (CELE.find((c) => c.id === celRaw)?.id ?? "krwinka") as Cel;
  const n = clamp(Math.round(Number(useSceneValue<number>("podzialy", 0))), 0, 12);

  // historia: dokąd poszła każda komórka potomna (przycisk dopisuje aktualny cel; zmiana z zewnątrz – uzupełnia)
  const hist = useRef<Cel[]>([]);
  if (hist.current.length > n) hist.current = hist.current.slice(0, n);
  while (hist.current.length < n) hist.current.push(cel);
  const last = n > 0 ? hist.current[n - 1]! : cel;

  // animujemy tylko podział „o jeden” (przycisk albo suwak o krok); skok z kroku przewodnika – bez animacji
  const prevN = useRef(n);
  const animKey = useRef(0);
  if (n !== prevN.current) {
    if (n === prevN.current + 1) animKey.current += 1;
    prevN.current = n;
  }
  const p = useOnce(animKey.current, 1300, anim);
  const animating = p < 1 && n > 0;
  const counts: Record<Cel, number> = { krwinka: 0, naskorek: 0, neuron: 0, miesniowa: 0, kostna: 0 };
  hist.current.forEach((c, i) => {
    if (!(animating && i === n - 1)) counts[c] += 1;
  });

  const setValue = useRef(scene.setValue);
  setValue.current = scene.setValue;
  const nRef = useRef(n);
  nRef.current = n;
  const press = () => {
    if (nRef.current >= 12) setValue.current("podzialy", 0);
    else {
      hist.current = [...hist.current.slice(0, nRef.current), cel];
      setValue.current("podzialy", nRef.current + 1);
    }
  };

  const rowOf = (c: Cel) => CELE.findIndex((x) => x.id === c);
  const curve = (c: Cel) => {
    const y = ROW_Y[rowOf(c)]!;
    const a: Pt = [S[0] + S_R + 6, S[1]];
    const b: Pt = [TX - 52, y];
    const m: Pt = [(a[0] + b[0]) / 2 + 10, (S[1] + y) / 2];
    return { a, b, m };
  };
  const qAt = (c: Cel, t: number): Pt => {
    const { a, b, m } = curve(c);
    const u = 1 - t;
    return [u * u * a[0] + 2 * u * t * m[0] + t * t * b[0], u * u * a[1] + 2 * u * t * m[1] + t * t * b[1]];
  };

  // faza podziału i wędrówki komórki potomnej
  const split = animating ? smooth(p / 0.3) : 0;
  const travel = animating ? smooth((p - 0.3) / 0.7) : 0;
  const dPos: Pt = animating ? (p < 0.3 ? [S[0] + 34 * split, S[1]] : qAt(last, travel)) : S;

  const sub = n === 0 ? "Wybierz cel i podziel komórkę" : `podziałów: ${n} · nowych komórek: ${n - (animating ? 1 : 0)}`;

  return (
    <>
      <Head title="Komórka macierzysta" sub={sub} />

      {/* wczesny zarodek */}
      <SvgPart id="zarodek" anchor={[S[0] + 58, 118]}>
        <circle cx={S[0]} cy={150} r={50} fill="transparent" />
        {[
          [0, 0],
          [-24, -14],
          [24, -14],
          [-24, 14],
          [24, 14],
          [0, -28],
          [0, 28],
          [-40, 0],
          [40, 0],
          [-14, -30],
          [14, 30],
        ].map(([dx, dy], i) => (
          <circle key={i} cx={S[0] + dx!} cy={150 + dy!} r={13} fill={mix(C_STEM, BG, 0.8)} stroke={C_STEM} strokeWidth={1.8} />
        ))}
        <Label x={S[0]} y={226} anchor="middle" color={B.muted}>
          wczesny zarodek
        </Label>
      </SvgPart>
      <ArrowLine from={[S[0], 236]} to={[S[0], S[1] - S_R - 6]} color={B.muted} width={2.5} />

      {/* strzałki różnicowania */}
      <g pointerEvents="none">
        {CELE.map((c) => {
          const { a, b, m } = curve(c.id);
          const on = c.id === cel;
          return (
            <path
              key={c.id}
              d={`M${a[0]} ${a[1]} Q${m[0]} ${m[1]} ${b[0]} ${b[1]}`}
              fill="none"
              stroke={on ? B.accent : B.dim}
              strokeWidth={on ? 3 : 2}
              strokeDasharray={on ? undefined : "6 7"}
              opacity={on ? 0.9 : 0.7}
            />
          );
        })}
      </g>

      {/* komórki docelowe */}
      {CELE.map((c, i) => {
        const y = ROW_Y[i]!;
        const on = c.id === cel;
        return (
          <SvgPart key={c.id} id={c.id} anchor={[TX - 44, y - 30]}>
            <rect x={TX - 54} y={y - 44} width={W - 8 - (TX - 54)} height={92} rx={14} fill={on ? B.accent : B.panel} fillOpacity={on ? 0.07 : 1} stroke={on ? B.accent : B.line} strokeOpacity={on ? 0.6 : 1} />
            <g transform={`translate(${TX} ${y - 8})`}>
              <CellShape type={c.id} />
            </g>
            <text x={TX + 58} y={y + 2} fontSize={FS + 2} fontWeight={700} fill={counts[c.id] ? B.text : B.dim} fontFamily={FONT} pointerEvents="none">
              × {counts[c.id]}
            </text>
            <text x={TX - 44} y={y + 38} fontSize={FS} fill={on ? B.text : B.muted} fontFamily={FONT} pointerEvents="none">
              {c.name}
            </text>
          </SvgPart>
        );
      })}

      {/* komórka macierzysta (zostaje) */}
      <SvgPart id="komorka-macierzysta" anchor={[S[0] - S_R - 2, S[1] - S_R + 6]}>
        <StemCell x={S[0] - 34 * split * (1 - travel)} y={S[1]} r={S_R * (1 - 0.12 * split * (1 - travel))} />
        <Label x={S[0]} y={S[1] + S_R + 34} anchor="middle" weight={700}>
          komórka macierzysta
        </Label>
        <Label x={S[0]} y={S[1] + S_R + 66} anchor="middle" color={B.muted}>
          niewyspecjalizowana
        </Label>
      </SvgPart>

      {/* komórka potomna w drodze: okrągła → kształt docelowy */}
      {animating && (
        <g pointerEvents="none">
          <StemCell x={dPos[0]} y={dPos[1]} r={S_R * (0.88 - 0.4 * travel)} opacity={1 - travel} />
          {travel > 0 && (
            <g transform={`translate(${dPos[0]} ${dPos[1]}) scale(${0.5 + 0.5 * travel})`} opacity={travel}>
              <CellShape type={last} />
            </g>
          )}
        </g>
      )}

      <SvgButton x={30} y={498} w={240} label={n >= 12 ? "Od nowa" : "Podziel komórkę"} onPress={press} dim={animating} />
      <Label x={24} y={606} color={B.muted}>
        komórek macierzystych:
      </Label>
      <Label x={24} y={636} weight={700} color={C_STEM}>
        wciąż 1 – zapas zostaje
      </Label>
    </>
  );
}

/* ════════════════════════════ scena ════════════════════════════ */

export default function Gamety() {
  const widokRaw = useSceneValue<string>("widok", "skala");
  const widok = widokRaw === "chromosomy" || widokRaw === "macierzyste" ? widokRaw : "skala";
  const label =
    widok === "skala"
      ? "Komórka jajowa (0,12 mm, z osłonkami ok. 0,15 mm) i plemnik (główka 0,005 mm) w tej samej skali. W średnicy komórki jajowej mieszczą się 24 główki."
      : widok === "chromosomy"
        ? "Komórka jajowa ma 23 chromosomy, plemnik 23, zygota 46."
        : "Komórka macierzysta dzieli się: jedna komórka zostaje macierzystą, druga różnicuje się w wybrany typ komórki.";
  return (
    <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      {widok === "skala" ? <Skala /> : widok === "chromosomy" ? <Chromosomy /> : <Macierzyste />}
    </SvgStage>
  );
}
