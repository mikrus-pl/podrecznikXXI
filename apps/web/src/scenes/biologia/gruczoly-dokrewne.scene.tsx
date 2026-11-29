/**
 * Gruczoły dokrewne i hormony – klucz i zamek (2D, SVG). Po lewej schemat ciała (widok z przodu, bez skali)
 * z gruczołami dokrewnymi: przysadka (pod mózgiem), tarczyca (szyja), trzustka (za żołądkiem), nadnercza
 * (na nerkach) i z narządami, do których płynie krew. Wybrany hormon wypływa z gruczołu prosto do krwi,
 * przez serce rozchodzi się do WSZYSTKICH narządów, ale „zatrzaskuje się” tylko w tych, które mają pasujący
 * receptor (obrys tego samego kształtu przy narządzie) – tam pojawia się reakcja. Przy innych narządach
 * hormon przepływa dalej. Adrenalinę poprzedza impuls nerwowy z mózgu do nadnerczy (szybki – dla porównania).
 * Po prawej: nazwa hormonu, gruczoł, lista komórek docelowych z ich reakcją i powiększenie „klucz i zamek”
 * (komórka z pasującym receptorem reaguje, z innym – nie).
 *
 * Kształt i kolor hormonu: adrenalina – pomarańczowy trójkąt, tyroksyna – limonkowy kwadrat (jak tyroksyna
 * w scenie `sprzezenie-zwrotne`), insulina – fioletowe kółko, glukagon – różowy krzyżyk (kolory jak w scenie
 * `insulina-glukagon`), hormony przysadki – niebieski sześciokąt (jak TSH w `sprzezenie-zwrotne`).
 *
 * Przebieg (postęp 0–1): 0–0,15 sygnał / wydzielanie · 0,15–0,35 hormon płynie do serca · 0,35–0,7 krew
 * rozwozi go po ciele · 0,7–0,85 hormon łączy się z receptorami · 0,85–1 reakcja komórek docelowych.
 *
 * Elementy (id → YAML `parts`): "przysadka", "tarczyca", "trzustka", "nadnercza", "krew", "receptor", "lista".
 * Stan (`controls` / `state` / `params`):
 *   hormon ("adrenalina") – "adrenalina" | "tyroksyna" | "insulina" | "glukagon" | "przysadka",
 *   widok  ("hormon")     – "hormon" | "gruczoly" (sam przegląd gruczołów, bez przebiegu),
 *   od, do (0, 1)         – odcinek przebiegu odtwarzany w kroku przewodnika.
 */
import type { ReactElement } from "react";
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp } from "./svg-wspolne";
import { J, RunButton, atDist, mkPath, runLabel, useSegmentRun, useStageK, type Pt } from "./nefron-wspolne";

const W = 640;
const H = 660;

type Organ = "mozg" | "oko" | "tarczyca" | "pluca" | "serce" | "watroba" | "nadnercza" | "jelito" | "tluszcz" | "miesnie" | "kosci";
type Gland = "przysadka" | "tarczyca" | "trzustka" | "nadnercza";
type Hormone = "adrenalina" | "tyroksyna" | "insulina" | "glukagon" | "przysadka";
type ShapeKind = "tri" | "sq" | "circ" | "cross" | "hex";

/** miejsce receptora (tu „zatrzaskuje się” hormon) i nazwa narządu */
const ORGANS: Record<Organ, { rec: Pt; name: string }> = {
  mozg: { rec: [194, 40], name: "mózg" },
  oko: { rec: [196, 106], name: "oko" },
  tarczyca: { rec: [186, 132], name: "tarczyca" },
  pluca: { rec: [96, 186], name: "płuca" },
  serce: { rec: [204, 226], name: "serce" },
  watroba: { rec: [92, 268], name: "wątroba" },
  nadnercza: { rec: [96, 316], name: "nadnercza" },
  jelito: { rec: [212, 370], name: "jelito" },
  tluszcz: { rec: [236, 402], name: "tkanka tłuszczowa" },
  miesnie: { rec: [100, 470], name: "mięśnie" },
  kosci: { rec: [222, 520], name: "kości" },
};
const ORGAN_LIST = Object.keys(ORGANS) as Organ[];
const GLANDS: Record<Gland, { at: Pt[]; name: string; where: string }> = {
  przysadka: { at: [[160, 84]], name: "przysadka", where: "pod mózgiem" },
  tarczyca: { at: [[160, 140]], name: "tarczyca", where: "na szyi" },
  trzustka: { at: [[168, 312]], name: "trzustka", where: "za żołądkiem" },
  nadnercza: {
    at: [
      [120, 328],
      [200, 328],
    ],
    name: "nadnercza",
    where: "na nerkach",
  },
};
const HORMONES: Record<
  Hormone,
  { name: string; gland: Gland; color: string; shape: ShapeKind; targets: Partial<Record<Organ, string>>; note?: string; other: ShapeKind }
> = {
  adrenalina: {
    name: "adrenalina",
    gland: "nadnercza",
    color: J.urea,
    shape: "tri",
    other: "sq",
    targets: { serce: "bije szybciej", pluca: "szybszy oddech", watroba: "oddaje glukozę", oko: "szersze źrenice", jelito: "trawienie czeka" },
  },
  tyroksyna: {
    name: "tyroksyna",
    gland: "tarczyca",
    color: B.accent,
    shape: "sq",
    other: "circ",
    targets: { mozg: "", oko: "", pluca: "", serce: "", watroba: "", jelito: "", tluszcz: "", miesnie: "", kosci: "" },
    note: "prawie wszystkie komórki: tempo przemiany materii, wzrost i rozwój",
  },
  insulina: {
    name: "insulina",
    gland: "trzustka",
    color: J.insulin,
    shape: "circ",
    other: "tri",
    targets: { miesnie: "biorą glukozę", tluszcz: "bierze glukozę", watroba: "robi glikogen" },
  },
  glukagon: {
    name: "glukagon",
    gland: "trzustka",
    color: J.glucagon,
    shape: "cross",
    other: "circ",
    targets: { watroba: "oddaje glukozę" },
  },
  przysadka: {
    name: "hormony przysadki",
    gland: "przysadka",
    color: B.cyan,
    shape: "hex",
    other: "tri",
    targets: { tarczyca: "pobudza", nadnercza: "pobudza", kosci: "wzrost", miesnie: "wzrost" },
    note: "a także jajniki lub jądra",
  },
};
const HEART: Pt = [170, 240];
const TRUNK_X = 160;
const SPIKE = "#ecc35a"; // impuls nerwowy – jak w scenie `luk-odruchowy`

/** kształt hormonu (klucz) albo – z `outline` – receptora (zamek) */
function Key({ kind, x, y, r, color, outline = false, opacity = 1 }: { kind: ShapeKind; x: number; y: number; r: number; color: string; outline?: boolean; opacity?: number }) {
  const common = outline
    ? { fill: "none", stroke: color, strokeWidth: 2.5, strokeDasharray: "4 3", opacity }
    : { fill: color, stroke: "rgba(0,0,0,0.4)", strokeWidth: 1, opacity };
  switch (kind) {
    case "tri":
      return <path d={`M${x - r},${y - r * 0.8} L${x + r},${y - r * 0.8} L${x},${y + r} Z`} {...common} />;
    case "sq":
      return <rect x={x - r * 0.85} y={y - r * 0.85} width={r * 1.7} height={r * 1.7} {...common} />;
    case "circ":
      return <circle cx={x} cy={y} r={r * 0.95} {...common} />;
    case "cross": {
      const a = r * 0.36;
      return (
        <path
          d={`M${x - a},${y - r} H${x + a} V${y - a} H${x + r} V${y + a} H${x + a} V${y + r} H${x - a} V${y + a} H${x - r} V${y - a} H${x - a} Z`}
          {...common}
        />
      );
    }
    case "hex": {
      let d = "";
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 3) * i;
        d += `${i ? "L" : "M"}${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`;
      }
      return <path d={`${d}Z`} {...common} />;
    }
  }
}

/* ───── ciało (widok z przodu) ───── */
const BODY_FILL = "#1b1a31";
const BODY_EDGE = "#3d3a5a";
function Body() {
  const limb = (pts: Pt[], w: number, key: string) => (
    <g key={key}>
      <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={BODY_EDGE} strokeWidth={w + 4} strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={BODY_FILL} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
  return (
    <g pointerEvents="none">
      {limb(
        [
          [76, 182],
          [60, 292],
          [54, 392],
        ],
        26,
        "ra",
      )}
      {limb(
        [
          [244, 182],
          [260, 292],
          [266, 392],
        ],
        26,
        "la",
      )}
      {limb(
        [
          [132, 410],
          [128, 636],
        ],
        48,
        "rl",
      )}
      {limb(
        [
          [188, 410],
          [192, 636],
        ],
        48,
        "ll",
      )}
      <path
        d="M104,156 Q78,160 76,186 L84,332 Q90,404 106,424 L214,424 Q230,404 236,332 L244,186 Q242,160 216,156 Z"
        fill={BODY_FILL}
        stroke={BODY_EDGE}
        strokeWidth={2}
      />
      <rect x={146} y={108} width={28} height={52} fill={BODY_FILL} />
      <ellipse cx={160} cy={64} rx={44} ry={52} fill={BODY_FILL} stroke={BODY_EDGE} strokeWidth={2} />
      <line x1={146} x2={146} y1={114} y2={156} stroke={BODY_EDGE} strokeWidth={2} />
      <line x1={174} x2={174} y1={114} y2={156} stroke={BODY_EDGE} strokeWidth={2} />
    </g>
  );
}

/** narządy (bez gruczołów) – spokojne, przygaszone kolory */
function Organs({ glow }: { glow: Partial<Record<Organ, string>> }) {
  const ring = (o: Organ) => glow[o];
  const st = (o: Organ, base = "#6d6488") => ({ stroke: ring(o) ?? base, strokeWidth: ring(o) ? 3 : 1.5 });
  return (
    <g pointerEvents="none">
      {/* mózg */}
      <ellipse cx={160} cy={52} rx={32} ry={24} fill="#3a3350" {...st("mozg")} />
      <path d="M138,46 Q148,36 158,46 Q168,36 180,46 M140,60 Q152,52 162,60 Q172,52 182,60" fill="none" stroke="#6d6488" strokeWidth={1.5} />
      {/* oczy */}
      {[142, 178].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy={98} rx={8} ry={5.5} fill="#cfcbe0" opacity={0.75} {...(x === 178 ? st("oko", "#cfcbe0") : {})} />
          <circle cx={x} cy={98} r={ring("oko") ? 3.6 : 2.4} fill="#14132a" />
        </g>
      ))}
      {/* płuca i serce */}
      <ellipse cx={120} cy={216} rx={28} ry={46} fill="#33293f" {...st("pluca")} />
      <ellipse cx={200} cy={216} rx={28} ry={46} fill="#33293f" {...st("pluca")} />
      <path d="M170,256 C150,240 150,222 162,218 C168,216 170,222 170,226 C170,222 174,216 180,218 C192,222 190,240 170,256 Z" fill="#5c2a3a" {...st("serce", "#a05a6c")} />
      {/* wątroba */}
      <path d="M90,280 Q128,262 196,272 Q172,300 116,306 Q92,302 90,280 Z" fill="#4a2e2b" {...st("watroba", "#8a5a50")} />
      {/* nerki */}
      <ellipse cx={120} cy={352} rx={11} ry={18} fill="#4a2c34" stroke="#8a5a60" strokeWidth={1.5} />
      <ellipse cx={200} cy={352} rx={11} ry={18} fill="#4a2c34" stroke="#8a5a60" strokeWidth={1.5} />
      {/* jelito */}
      <path
        d="M118,370 Q118,360 132,362 L190,362 Q204,362 204,374 Q204,386 190,386 L130,386 Q118,386 118,398 Q118,410 132,410 L196,410"
        fill="none"
        stroke={ring("jelito") ?? "#7a4f58"}
        strokeWidth={9}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.8}
      />
      {/* tkanka tłuszczowa */}
      <ellipse cx={222} cy={398} rx={10} ry={13} fill="#4f4630" {...st("tluszcz", "#8a7a50")} />
      {/* mięśnie uda i kość */}
      <ellipse cx={126} cy={484} rx={17} ry={46} fill="#552b36" {...st("miesnie", "#8a4a58")} />
      <path d="M192,452 L194,600" stroke={ring("kosci") ?? "#cfc8b4"} strokeWidth={9} strokeLinecap="round" opacity={0.75} />
      <circle cx={192} cy={450} r={7} fill="#cfc8b4" opacity={0.75} />
      <circle cx={194} cy={602} r={7} fill="#cfc8b4" opacity={0.75} />
    </g>
  );
}

export default function GruczolyDokrewne() {
  const scene = useScene();
  const raw = useSceneValue<string>("hormon", "adrenalina");
  const hk: Hormone = (Object.keys(HORMONES) as Hormone[]).includes(raw as Hormone) ? (raw as Hormone) : "adrenalina";
  const glandsView = useSceneValue<string>("widok", "hormon") === "gruczoly";
  const from = clamp(Number(useSceneValue<number>("od", 0)), 0, 1);
  const to = clamp(Number(useSceneValue<number>("do", 1)), from, 1);
  const motion = scene.motion > 0;
  const { ref, k } = useStageK<SVGSVGElement>(W, H);
  const hor = HORMONES[hk];

  // w krokach nowy hormon = nowy przebieg; w „Odkrywaj” zmiana hormonu od razu pokazuje stan końcowy
  const run = useSegmentRun({
    from,
    to,
    rate: 0.14,
    runKey: scene.step < 0 ? "odkrywaj" : `${scene.step}|${hk}|${from}|${to}|${glandsView}`,
    motion,
    startAtEnd: scene.step < 0,
  });
  const t = glandsView ? 0 : run.t;

  const fs = 25 * k;
  const fsS = 23 * k;
  const text = (x: number, y: number, s: string, anchor: "start" | "middle" | "end" = "start", color: string = B.muted, size = fs, weight = 400) => (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={color} fontFamily={FONT} pointerEvents="none">
      {s}
    </text>
  );

  /* ───── hormon w drodze ───── */
  const srcs = GLANDS[hor.gland].at;
  const targets = hor.targets;
  const isTarget = (o: Organ) => o in targets;
  const keys: ReactElement[] = [];
  const docked: Partial<Record<Organ, boolean>> = {};
  ORGAN_LIST.filter((o) => o !== hor.gland).forEach((o, i) => {
    const src = srcs[i % srcs.length]!;
    const rec = ORGANS[o].rec;
    const target = isTarget(o);
    const beyond: Pt = [rec[0] + (rec[0] < TRUNK_X ? -26 : 26), rec[1] + 18];
    const pts: Pt[] = [src, [TRUNK_X, src[1]], [TRUNK_X, HEART[1]], HEART, [TRUNK_X, HEART[1] + 8], [TRUNK_X, rec[1]], rec];
    if (!target) pts.push(beyond);
    const path = mkPath(pts);
    const dHeart = path.L[3]!;
    const dRec = path.L[6]!;
    const lag = (i % 4) * 0.012;
    let d = 0;
    let op = 1;
    if (t < 0.15 + lag) {
      d = 0;
      op = clamp((t - 0.08) / 0.07, 0, 1);
    } else if (t < 0.35 + lag) d = dHeart * smooth((t - 0.15 - lag) / 0.2);
    else if (t < 0.7) d = dHeart + (dRec - 6 - dHeart) * smooth((t - 0.35 - lag) / (0.35 - lag));
    else if (target) d = dRec - 6 + 6 * smooth((t - 0.7) / 0.12);
    else {
      d = dRec - 6 + (path.total - dRec + 6) * smooth((t - 0.7) / 0.15);
      op = 1 - smooth((t - 0.7) / 0.15); // przepływa obok i znika z widoku
    }
    if (target && t >= 0.8) docked[o] = true;
    if (t <= 0.001 || op <= 0.01) return;
    const [x, y] = atDist(path, d);
    keys.push(<Key key={o} kind={hor.shape} x={x} y={y} r={8} color={hor.color} opacity={op} />);
  });
  const reacting = t >= 0.86;
  const glow: Partial<Record<Organ, string>> = {};
  if (reacting) for (const o of Object.keys(targets) as Organ[]) glow[o] = hor.color;

  // impuls nerwowy: mózg → rdzeń → nadnercza (tylko adrenalina)
  const nerve = mkPath([
    [150, 76],
    [148, 150],
    [148, 300],
    [124, 322],
  ]);
  const spike = hk === "adrenalina" && t > 0 && t < 0.16 ? atDist(nerve, nerve.total * smooth(t / 0.12)) : null;

  /* ───── gruczoły ───── */
  const gland = (g: Gland) => {
    const on = !glandsView && g === hor.gland;
    const lit = glandsView || (on && t > 0.05);
    const color = glandsView ? B.text : on ? hor.color : "#8f8aa8";
    const target = !glandsView && (g === "tarczyca" || g === "nadnercza") && isTarget(g as Organ);
    const recLit = target && docked[g as Organ];
    const anchor: Record<Gland, Pt> = { przysadka: [116, 84], tarczyca: [116, 140], trzustka: [216, 306], nadnercza: [76, 340] };
    return (
      <SvgPart key={g} id={g} anchor={anchor[g]}>
        {g === "przysadka" && <circle cx={160} cy={84} r={7} fill={color} fillOpacity={lit ? 0.9 : 0.45} stroke={color} strokeWidth={2} />}
        {g === "tarczyca" && (
          <g fill={color} fillOpacity={lit ? 0.85 : 0.4} stroke={recLit ? hor.color : color} strokeWidth={recLit ? 3 : 1.5}>
            <ellipse cx={151} cy={140} rx={9} ry={12} />
            <ellipse cx={169} cy={140} rx={9} ry={12} />
          </g>
        )}
        {g === "trzustka" && <ellipse cx={168} cy={312} rx={30} ry={7} transform="rotate(-8 168 312)" fill={color} fillOpacity={lit ? 0.85 : 0.4} stroke={color} strokeWidth={1.5} />}
        {g === "nadnercza" &&
          GLANDS.nadnercza.at.map(([x, y]) => (
            <path key={x} d={`M${x - 12},${y + 8} Q${x},${y - 12} ${x + 12},${y + 8} Z`} fill={color} fillOpacity={lit ? 0.85 : 0.4} stroke={recLit ? hor.color : color} strokeWidth={recLit ? 3 : 1.5} />
          ))}
      </SvgPart>
    );
  };

  /* ───── panel ───── */
  const PX = 332;
  const targetRows = Object.entries(targets) as [Organ, string][];
  const btn = { x: 340, y: 580, w: 290, h: 76 };

  // powiększenie: komórka z pasującym receptorem i komórka z innym
  const cellA: Pt = [410, 466];
  const cellB: Pt = [560, 466];
  const recY = cellA[1] - 42;
  const keyA = t < 0.7 ? null : ([cellA[0], recY - 34 + 34 * smooth((t - 0.7) / 0.12)] as Pt);
  const uB = clamp((t - 0.7) / 0.15, 0, 1);
  // drugi klucz dochodzi do obcego receptora, nie pasuje i odpływa
  const keyB = t < 0.7 ? null : ([cellB[0] + 18 * uB, recY - 34 + 22 * Math.sin(Math.PI * uB)] as Pt);
  const aOn = t >= 0.82;

  return (
    <SvgStage
      ref={ref}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={
        glandsView
          ? "Gruczoły dokrewne na schemacie ciała: przysadka, tarczyca, trzustka i nadnercza."
          : `Hormon: ${hor.name}, gruczoł: ${GLANDS[hor.gland].name}. Komórki docelowe: ${hor.note ?? targetRows.map(([o, e]) => `${ORGANS[o].name} – ${e}`).join(", ")}.`
      }
    >
      <Body />
      {/* naczynia krwionośne: pień przez środek ciała, odgałęzienia do nóg i głowy */}
      <SvgPart id="krew" anchor={[TRUNK_X, 446]}>
        <g fill="none" stroke={J.vesselEdge} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" opacity={0.55}>
          <polyline points={`${TRUNK_X},104 ${TRUNK_X},432`} />
          <polyline points={`${TRUNK_X},432 ${132},452 ${130},630`} />
          <polyline points={`${TRUNK_X},432 ${190},452 ${192},630`} />
          <polyline points={`${TRUNK_X},${HEART[1]} ${HEART[0]},${HEART[1]}`} />
        </g>
      </SvgPart>
      <Organs glow={glow} />
      {/* receptory przy narządach docelowych */}
      {!glandsView &&
        (Object.keys(targets) as Organ[]).map((o) => {
          const [x, y] = ORGANS[o].rec;
          return <Key key={`r${o}`} kind={hor.shape} x={x} y={y} r={10} color={hor.color} outline opacity={0.9} />;
        })}
      {(["przysadka", "tarczyca", "trzustka", "nadnercza"] as Gland[]).map(gland)}
      {hk === "adrenalina" && !glandsView && (
        <g pointerEvents="none">
          <polyline points={nerve.pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={SPIKE} strokeWidth={2.5} strokeDasharray="2 5" opacity={0.6} />
          {spike && <circle cx={spike[0]} cy={spike[1]} r={7} fill={SPIKE} />}
        </g>
      )}
      <g pointerEvents="none">{keys}</g>

      {/* ───── panel po prawej ───── */}
      {glandsView ? (
        <SvgPart id="lista" anchor={[612, 30]}>
          {text(PX, 40, "gruczoły dokrewne", "start", B.text, 29 * k, 700)}
          {text(PX, 72, "wydzielają hormony", "start", B.muted, fsS)}
          {text(PX, 98, "prosto do krwi", "start", B.muted, fsS)}
          {(["przysadka", "tarczyca", "trzustka", "nadnercza"] as Gland[]).map((g, i) => (
            <g key={g}>
              {text(PX, 150 + i * 62, GLANDS[g].name, "start", B.text, fs, 700)}
              {text(PX, 176 + i * 62, GLANDS[g].where, "start", B.muted, fsS)}
            </g>
          ))}
          {text(PX, 418, "Nie mają przewodów", "start", B.muted, fsS)}
          {text(PX, 444, "wyprowadzających.", "start", B.muted, fsS)}
        </SvgPart>
      ) : (
        <SvgPart id="lista" anchor={[612, 30]}>
          {text(PX, 40, hor.name, "start", hor.color, (hk === "przysadka" ? 27 : 31) * k, 700)}
          {text(PX, 72, `gruczoł: ${GLANDS[hor.gland].name}`, "start", B.muted, fsS)}
          {text(PX, 108, "działa na:", "start", B.muted, fsS)}
          {hor.note && hk === "tyroksyna" ? (
            <g>
              <Key kind={hor.shape} x={PX + 9} y={134} r={8} color={hor.color} outline={!reacting} />
              {text(PX + 26, 142, "prawie wszystkie", "start", B.text, fs)}
              {text(PX + 26, 170, "komórki ciała:", "start", B.text, fs)}
              {text(PX + 26, 200, "tempo przemiany", "start", reacting ? B.text : B.muted, fsS)}
              {text(PX + 26, 226, "materii, wzrost", "start", reacting ? B.text : B.muted, fsS)}
              {text(PX + 26, 252, "i rozwój", "start", reacting ? B.text : B.muted, fsS)}
            </g>
          ) : (
            targetRows.map(([o, eff], i) => (
              <g key={o}>
                <Key kind={hor.shape} x={PX + 9} y={134 + i * 48} r={8} color={hor.color} outline={!docked[o]} />
                {text(PX + 26, 142 + i * 48, ORGANS[o].name, "start", B.text, fs, 700)}
                {text(PX + 26, 166 + i * 48, eff, "start", reacting ? hor.color : B.dim, fsS)}
              </g>
            ))
          )}
          {hor.note && hk === "przysadka" && text(PX, 134 + targetRows.length * 48 + 8, hor.note, "start", B.muted, fsS)}
        </SvgPart>
      )}

      {/* ───── klucz i zamek ───── */}
      {!glandsView && (
        <SvgPart id="receptor" anchor={[620, 400]}>
          {[cellA, cellB].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r={42} fill={i === 0 && aOn ? hor.color : "rgba(255,255,255,0.06)"} fillOpacity={i === 0 && aOn ? 0.22 : 1} stroke={B.muted} strokeWidth={2} />
              <circle cx={x - 8} cy={y + 8} r={10} fill="rgba(255,255,255,0.08)" />
              <Key kind={i === 0 ? hor.shape : hor.other} x={x} y={recY} r={10} color={i === 0 ? hor.color : B.muted} outline />
            </g>
          ))}
          {keyA && <Key kind={hor.shape} x={keyA[0]} y={keyA[1]} r={10} color={hor.color} />}
          {keyB && <Key kind={hor.shape} x={keyB[0]} y={keyB[1]} r={10} color={hor.color} opacity={1 - 0.5 * uB} />}
          {text(cellA[0], 536, "pasuje", "middle", B.text, fsS, 700)}
          {text(cellB[0], 536, "nie pasuje", "middle", B.text, fsS, 700)}
          {text(cellA[0], 562, aOn ? "reaguje" : "receptor", "middle", aOn ? hor.color : B.muted, fsS)}
          {text(cellB[0], 562, aOn ? "bez reakcji" : "inny receptor", "middle", B.muted, fsS)}
        </SvgPart>
      )}
      {!glandsView && (
        <RunButton x={btn.x} y={btn.y} w={btn.w} h={btn.h} fs={25 * k} label={runLabel(run, "Wydziel hormon")} icon={run.playing ? "pause" : "play"} active={run.playing} on={run.toggle} />
      )}
    </SvgStage>
  );
}
