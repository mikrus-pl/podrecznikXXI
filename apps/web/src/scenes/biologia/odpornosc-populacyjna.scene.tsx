/**
 * Odporność populacyjna (2D, SVG): 120 osób, jeden chory i łańcuch zakażeń krok po kroku.
 * Każda osoba ma z góry wylosowaną listę osób, z którymi się styka; chory przekazuje zarazek pierwszym R₀ osobom
 * ze swojej listy (R₀ = 2, 5 albo 15 – grypa sezonowa, błonica, odra, jak w lekcji). Zaszczepieni się nie zakażają
 * i nie podają zarazka dalej, więc każdy kontakt z osobą zaszczepioną to ślepy zaułek łańcucha.
 * Pięć osób nie może być zaszczepionych z powodów medycznych (bursztynowa obwódka) – chroni je tylko otoczenie.
 * Pasek pod polem pokazuje odsetek zaszczepionych i (po włączeniu) próg p = 1 − 1/R₀.
 *
 * Elementy (id → YAML `parts`): "podatni", "zaszczepieni", "bez-szczepienia", "zakazeni", "kontakty", "prog", "licznik".
 * Stan (`state` / `controls` / `params`):
 *   choroba ("odra")     – "grypa" (R₀ ≈ 2) | "blonica" (R₀ ≈ 5) | "odra" (R₀ ≈ 15),
 *   zaszczepieni  (0)    – odsetek zaszczepionych w całej populacji, 0…95 (%),
 *   krok          (0)    – krok łańcucha zakażeń, 0…14 (14 = zawsze stan końcowy),
 *   prog       (false)   – pokaż na pasku próg odporności populacyjnej,
 *   odtwarzaj  (false)   – scena sama przechodzi kolejne kroki i staje, gdy łańcuch się urywa,
 *   uklad      ("auto")  – "waski" | "szeroki" wymusza szerokość rysunku.
 *
 * Symulacja jest deterministyczna: listy kontaktów i kolejność szczepienia losuje raz `seeded` (stałe ziarno).
 * Zbiory są zagnieżdżone – większy odsetek zaszczepionych to te same osoby co wcześniej plus kolejne, a większe R₀
 * to te same kontakty plus kolejne – więc liczba chorych nigdy nie rośnie, gdy przybywa zaszczepionych.
 * To jedna z wielu możliwych historii (w prawdziwej epidemii rządzi przypadek). Ziarno wybrano celowo – spośród
 * 20 tys. sprawdzonych – tak, żeby dla wszystkich trzech chorób łańcuch urywał się dokładnie przy progu ze wzoru
 * (na siatce co 5%): odra 90% → 9 chorych, 95% → 1; błonica 75% → 18, 80% → 2; grypa 45% → 28, 50% → 1.
 * W przypadkowym losowaniu granica jest zwykle mniej ostra (tuż pod progiem ognisko bywa małe, tuż nad – zdarza się
 * pojedyncze zakażenie). Uproszczenia: szczepionka chroni w 100%, każdy styka się z każdym z tym samym
 * prawdopodobieństwem.
 */
import { useId, useMemo } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { C_CELL, C_GERM, H, HALO, usePlayback, useSceneWidth } from "./bariery-ochronne-wspolne";
import { B, FONT, clamp } from "./svg-wspolne";

const N = 120;
const COLS = 12;
const ROWS = 10;
/** osoby, których nie można szczepić */
const NU = 5;
const SEED = 6196;
const MAX_STEP = 14;
const MAX_R0 = 15;

const DISEASES: Record<string, { r0: number; name: string }> = {
  grypa: { r0: 2, name: "grypa sezonowa" },
  blonica: { r0: 5, name: "błonica" },
  odra: { r0: 15, name: "odra" },
};

const C_SUS = "#9794ae";
const C_VAC = C_CELL;
const C_INF = C_GERM;
const C_UNV = B.sun;

type Status = "S" | "V" | "U";

interface World {
  /** pierwszy chory */
  index: number;
  unvacc: number[];
  /** kolejność, w jakiej szczepią się pozostali */
  order: number[];
  /** lista kontaktów każdej osoby (pierwsze R₀ pozycji to osoby, którym przekaże zarazek) */
  contacts: number[][];
  /** położenie osoby w polu (ułamki 0…1) */
  pos: { x: number; y: number }[];
}

function shuffle<T>(arr: T[], rnd: () => number) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [arr[i], arr[j]] = [arr[j]!, arr[i]!];
  }
  return arr;
}

function makeWorld(): World {
  const rnd = seeded(SEED);
  const all = Array.from({ length: N }, (_, i) => i);
  const index = 53;
  const others = shuffle(
    all.filter((i) => i !== index),
    rnd,
  );
  const unvacc = others.slice(0, NU);
  const order = others.slice(NU);
  const contacts = all.map((i) =>
    shuffle(
      all.filter((j) => j !== i),
      rnd,
    ).slice(0, MAX_R0),
  );

  // rozmieszczenie w polu nie wpływa na przebieg (każdy styka się z każdym) – pierwszy chory stoi w środku,
  // a osoby, których nie można szczepić, są rozrzucone po całym polu
  const place = seeded(77);
  const cellOf = (c: number, r: number) => r * COLS + c;
  const special = [cellOf(5, 4), cellOf(2, 1), cellOf(9, 2), cellOf(7, 7), cellOf(1, 6), cellOf(10, 8)];
  const free = shuffle(
    Array.from({ length: N }, (_, i) => i).filter((c) => !special.includes(c)),
    place,
  );
  const cell = new Array<number>(N).fill(0);
  cell[index] = special[0]!;
  unvacc.forEach((u, k) => (cell[u] = special[k + 1]!));
  let f = 0;
  for (const i of order) cell[i] = free[f++]!;
  const pos = cell.map((c) => ({
    x: ((c % COLS) + 0.5 + (place() - 0.5) * 0.3) / COLS,
    y: (Math.floor(c / COLS) + 0.5 + (place() - 0.5) * 0.14) / ROWS,
  }));
  return { index, unvacc, order, contacts, pos };
}

const WORLD = makeWorld();

interface Outbreak {
  status: Status[];
  /** krok, w którym osoba zachorowała (−1 = nie zachorowała) */
  gen: number[];
  /** kto ją zakaził */
  from: number[];
  /** numer ostatniego kroku z nowym zakażeniem */
  last: number;
  nVac: number;
}

function outbreak(r0: number, cover: number): Outbreak {
  const w = WORLD;
  const nVac = Math.min(w.order.length, Math.round((cover / 100) * N));
  const status = new Array<Status>(N).fill("S");
  for (const u of w.unvacc) status[u] = "U";
  for (let i = 0; i < nVac; i++) status[w.order[i]!] = "V";
  const gen = new Array<number>(N).fill(-1);
  const from = new Array<number>(N).fill(-1);
  gen[w.index] = 0;
  let frontier = [w.index];
  let g = 0;
  while (frontier.length) {
    const next: number[] = [];
    for (const i of frontier)
      for (const j of w.contacts[i]!.slice(0, r0)) {
        if (status[j] !== "V" && gen[j]! < 0) {
          gen[j] = g + 1;
          from[j] = i;
          next.push(j);
        }
      }
    frontier = next;
    if (next.length) g++;
  }
  return { status, gen, from, last: g, nVac };
}

/** Sylwetka „pionka”: głowa i ramiona. */
function Pawn({ x, y, s = 1, fill, stroke, sw = 0 }: { x: number; y: number; s?: number; fill: string; stroke?: string; sw?: number }) {
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})`} style={{ transition: "fill 0.45s" }} fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round">
      <path d="M-9.5 13 Q-9.5 0 0 0 Q9.5 0 9.5 13 Z" />
      <circle cy={-7.5} r={6.2} />
    </g>
  );
}

export default function OdpornoscPopulacyjna() {
  const uid = useId().replace(/:/g, "");
  const scene = useScene();
  const key = String(useSceneValue("choroba", "odra"));
  const disease = DISEASES[key] ?? DISEASES.odra!;
  const cover = clamp(Math.round(Number(useSceneValue<number>("zaszczepieni", 0)) || 0), 0, 95);
  const stepIn = clamp(Math.round(Number(useSceneValue<number>("krok", 0)) || 0), 0, MAX_STEP);
  const showThreshold = !!useSceneValue("prog", false);
  const { ref, W } = useSceneWidth<SVGSVGElement>();

  const o = useMemo(() => outbreak(disease.r0, cover), [disease.r0, cover]);
  const end = Math.min(MAX_STEP, o.last + 1);
  usePlayback("odtwarzaj", "krok", stepIn, { min: 0, max: end, inc: 1, ms: 1100 });
  const k = Math.min(stepIn, end);
  const finished = k > o.last;
  const anim = scene.motion > 0;

  /* ── układ ── */
  const fx = 16;
  const fy = 16;
  const fw = W - 32;
  const fh = 346;
  const px = (i: number) => fx + WORLD.pos[i]!.x * fw;
  const py = (i: number) => fy + WORLD.pos[i]!.y * fh + 2;
  const bx = 20;
  const bw = W - 40;
  const barY = 396;
  const F = 23;

  /* ── kto jest kim w tym kroku ── */
  const infected = (i: number) => o.gen[i]! >= 0 && o.gen[i]! <= k;
  const ids = Array.from({ length: N }, (_, i) => i);
  const sick = ids.filter(infected);
  const sickUnv = WORLD.unvacc.filter(infected).length;
  const groupS = ids.filter((i) => o.status[i] === "S" && !infected(i));
  const groupV = ids.filter((i) => o.status[i] === "V");
  const groupI = ids.filter((i) => o.status[i] === "S" && infected(i));

  /* ── kontakty w tym kroku: udane zakażenia i (gdy chorych jest garstka) kontakty bez zakażenia ── */
  const lines = useMemo(() => {
    const hit: [number, number][] = [];
    const miss: [number, number][] = [];
    if (k === 0) return { hit, miss };
    for (let j = 0; j < N; j++) if (o.gen[j] === k) hit.push([o.from[j]!, j]);
    const spreaders = ids.filter((i) => o.gen[i] === k - 1);
    if (spreaders.length <= 4)
      for (const i of spreaders)
        for (const j of WORLD.contacts[i]!.slice(0, disease.r0)) if (!(o.gen[j] === k && o.from[j] === i)) miss.push([i, j]);
    return { hit, miss };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [o, k, disease.r0]);

  const threshold = 1 - 1 / disease.r0;
  const tx = bx + threshold * bw;
  const tRight = tx > W - 170;
  const stepText = k === 0 ? "początek" : !finished ? `krok ${k}` : o.last === 0 ? "bez nowych zakażeń" : `koniec po ${o.last} ${o.last === 1 ? "kroku" : "krokach"}`;
  const firstS = groupS[0];
  const firstV = groupV[0];
  const firstLine = lines.hit[0] ?? lines.miss[0];

  const pawn = (i: number) => {
    const st = o.status[i]!;
    const inf = infected(i);
    const isNew = inf && o.gen[i] === k && k > 0;
    const x = px(i);
    const y = py(i);
    return (
      <g key={i}>
        {isNew && <circle cx={x} cy={y} r={17} fill="none" stroke={C_INF} strokeWidth={2} className={anim ? `${uid}-ping` : undefined} opacity={anim ? undefined : 0.7} />}
        {i === WORLD.index && <circle cx={x} cy={y} r={18.5} fill="none" stroke={B.text} strokeWidth={1.8} strokeDasharray="4 4" />}
        {st === "U" ? (
          <Pawn x={x} y={y} s={0.88} fill={inf ? C_INF : "#201d38"} stroke={C_UNV} sw={3.2} />
        ) : (
          <Pawn x={x} y={y} fill={inf ? C_INF : st === "V" ? C_VAC : C_SUS} />
        )}
      </g>
    );
  };

  const legendPawn = (x: number, y: number, kind: "S" | "V" | "U" | "I") =>
    kind === "U" ? <Pawn x={x} y={y} s={0.8} fill="#201d38" stroke={C_UNV} sw={3.2} /> : <Pawn x={x} y={y} s={0.9} fill={kind === "S" ? C_SUS : kind === "V" ? C_VAC : C_INF} />;

  const describe = `Populacja ${N} osób, ${disease.name}: jeden chory zakaża średnio ${disease.r0} osób (R₀). Zaszczepionych ${cover}%. ${stepText}. Chorych: ${sick.length}, w tym ${sickUnv} z ${NU} osób, których nie można szczepić.`;

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={describe}>
      <defs>
        <style>{`
          @keyframes ${uid}-ping { 0% { opacity: 0.9; transform: scale(0.5); } 100% { opacity: 0; transform: scale(1.5); } }
          .${uid}-ping { transform-box: fill-box; transform-origin: center; animation: ${uid}-ping 0.9s ease-out both; }
          @keyframes ${uid}-draw { from { opacity: 0; } to { opacity: 1; } }
          .${uid}-draw { animation: ${uid}-draw 0.5s ease-out both; }
        `}</style>
      </defs>

      {/* kontakty chorych z tego kroku */}
      <SvgPart id="kontakty" anchor={firstLine ? [(px(firstLine[0]) + px(firstLine[1])) / 2, (py(firstLine[0]) + py(firstLine[1])) / 2] : [fx + fw / 2, fy + fh - 24]}>
        <g key={`${key}-${cover}-${k}`} className={anim ? `${uid}-draw` : undefined} strokeLinecap="round">
          {lines.miss.map(([a, b], i) => (
            <line key={`m${i}`} x1={px(a)} y1={py(a)} x2={px(b)} y2={py(b)} stroke={B.muted} strokeWidth={1.6} strokeDasharray="3 6" opacity={0.6} />
          ))}
          {lines.hit.map(([a, b], i) => (
            <line key={`h${i}`} x1={px(a)} y1={py(a)} x2={px(b)} y2={py(b)} stroke={C_INF} strokeWidth={lines.hit.length > 30 ? 1.4 : 2.2} opacity={lines.hit.length > 30 ? 0.45 : 0.75} />
          ))}
        </g>
        <circle cx={fx + fw / 2} cy={fy + fh - 24} r={1} fill="transparent" />
      </SvgPart>

      {/* ludzie */}
      <SvgPart id="zaszczepieni" anchor={firstV !== undefined ? [px(firstV), py(firstV)] : undefined}>
        {groupV.map(pawn)}
      </SvgPart>
      <SvgPart id="podatni" anchor={firstS !== undefined ? [px(firstS), py(firstS)] : undefined}>
        {groupS.map(pawn)}
      </SvgPart>
      <SvgPart id="zakazeni" anchor={[px(WORLD.index), py(WORLD.index)]}>
        {groupI.map(pawn)}
      </SvgPart>
      <SvgPart id="bez-szczepienia" anchor={[px(WORLD.unvacc[0]!), py(WORLD.unvacc[0]!)]}>
        {WORLD.unvacc.map(pawn)}
      </SvgPart>

      {/* pasek: odsetek zaszczepionych i próg */}
      <SvgPart id="prog" anchor={[bx + bw - 22, barY + 8]}>
        <text x={bx} y={barY - 12} fontSize={F} fontFamily={FONT} fill={B.muted}>
          zaszczepieni:{" "}
          <tspan fill={C_VAC} fontWeight={700}>
            {cover}%
          </tspan>
        </text>
        <rect x={bx} y={barY} width={bw} height={16} rx={8} fill="rgba(255,255,255,0.08)" />
        <rect x={bx} y={barY} width={Math.max(0, (o.nVac / N) * bw)} height={16} rx={8} fill={C_VAC} style={{ transition: anim ? "width 0.3s" : undefined }} />
        {showThreshold && (
          <g>
            <line x1={tx} x2={tx} y1={barY - 8} y2={barY + 24} stroke={HALO} strokeWidth={7} strokeLinecap="round" />
            <line x1={tx} x2={tx} y1={barY - 8} y2={barY + 24} stroke={B.text} strokeWidth={3} strokeLinecap="round" />
            <text x={tRight ? tx - 9 : tx + 9} y={barY - 12} textAnchor={tRight ? "end" : "start"} fontSize={F} fontWeight={700} fontFamily={FONT} fill={B.text}>
              próg {Math.round(threshold * 100)}%
            </text>
          </g>
        )}
      </SvgPart>

      {/* licznik */}
      <SvgPart id="licznik" anchor={[bx + bw - 22, 472]}>
        <text x={bx} y={450} fontSize={F} fontFamily={FONT} fill={B.muted}>
          chorzy:{" "}
          <tspan fill={C_INF} fontWeight={700} fontSize={F + 3}>
            {sick.length}
          </tspan>{" "}
          ze {N}
        </text>
        <text x={bx + bw} y={450} textAnchor="end" fontSize={F} fontFamily={FONT} fill={finished ? B.text : B.muted}>
          {stepText}
        </text>
        <text x={bx} y={484} fontSize={F} fontFamily={FONT} fill={B.muted}>
          w tym{" "}
          <tspan fill={sickUnv > 0 ? C_INF : B.text} fontWeight={700}>
            {sickUnv} z {NU}
          </tspan>{" "}
          osób, których nie można szczepić
        </text>
      </SvgPart>

      {/* legenda */}
      <g fontFamily={FONT} fontSize={F - 1} fill={B.muted}>
        <SvgPart id="podatni" anchor={firstS === undefined ? [bx + 12, 528] : undefined}>
          {legendPawn(bx + 12, 528, "S")}
          <text x={bx + 34} y={537}>
            podatni
          </text>
        </SvgPart>
        <SvgPart id="zaszczepieni" anchor={firstV === undefined ? [bx + 342, 528] : undefined}>
          {legendPawn(bx + 342, 528, "V")}
          <text x={bx + 364} y={537}>
            zaszczepieni
          </text>
        </SvgPart>
        <SvgPart id="bez-szczepienia">
          {legendPawn(bx + 12, 564, "U")}
          <text x={bx + 34} y={573}>
            nie można ich szczepić
          </text>
        </SvgPart>
        <SvgPart id="zakazeni">
          {legendPawn(bx + 342, 564, "I")}
          <text x={bx + 364} y={573}>
            chorzy
          </text>
        </SvgPart>
      </g>
    </SvgStage>
  );
}
