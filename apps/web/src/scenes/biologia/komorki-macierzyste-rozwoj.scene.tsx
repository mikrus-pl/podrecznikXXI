/**
 * Komórki macierzyste w medycynie (2D, SVG): z czego może powstać jaka komórka i co z tego ma medycyna.
 *
 * Po lewej – skąd pochodzi komórka macierzysta (`zrodlo`):
 *   "zarodkowa" – z wczesnego zarodka; może dać niemal każdy typ komórki ciała,
 *   "dorosla"   – ze szpiku kostnego; tworzy tylko komórki krwi (nie zamieni się samoistnie w neuron – jak w lekcji),
 *   "skora"     – dorosła z głębszej warstwy skóry; tworzy tylko komórki naskórka,
 *   "ipsc"      – zwykła komórka skóry pacjenta „cofnięta” w laboratorium (przeprogramowanie); niemal każdy typ
 *                 i to samo DNA co pacjent.
 * Po prawej – pięć komórek wyspecjalizowanych z lekcji: komórki krwi, komórka naskórka, komórka nerwowa,
 * kardiomiocyt (komórka mięśnia sercowego), komórka beta trzustki (wydziela insulinę – błękitne ziarenka).
 * Wybór `cel` (albo przycisk „Różnicuj” w scenie) – komórka potomna wędruje do wybranej komórki i zmienia kształt
 * (ok. 1,4 s); gdy źródło tego nie potrafi – zatrzymuje się w pół drogi (✕). Komórka macierzysta zostaje na miejscu.
 * `zastosowania` – pod każdą komórką choroba, w której medycyna jej potrzebuje, kolorem: mięta – leczenie stosowane
 * już w szpitalach (przeszczep krwiotwórczych komórek szpiku przy białaczkach, hodowle naskórka przy oparzeniach),
 * słońce – badania kliniczne (choroba Parkinsona i urazy rdzenia, zawał serca, cukrzyca typu 1).
 * Schemat bez zachowania skali; kształty komórek umowne. Kod kolorów jak w `biologia/gamety` (komórka macierzysta
 * miętowa, jądro fioletowe, krew czerwona, mięsień różowobrązowy).
 *
 * Elementy (id → YAML `parts`): "zrodlo", "komorka-macierzysta", "komorki-krwi", "naskorek", "neuron",
 *   "kardiomiocyt", "komorka-beta", "wynik".
 * Stan (`params` / `state` / `controls`):
 *   zrodlo ("zarodkowa") – "zarodkowa" | "dorosla" | "skora" | "ipsc",
 *   cel ("neuron") – "krew" | "naskorek" | "neuron" | "kardiomiocyt" | "beta",
 *   zastosowania (false) – podpisy chorób i stan leczenia.
 */
import { useRef, useState } from "react";
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import { B, FONT, mix } from "./svg-wspolne";
import { ArrowLine, BG, BLOOD, C_NUC, FS, H, Head, Label, SvgButton, W, useOnce, type Pt } from "./gamety-wspolne";

type Zrodlo = "zarodkowa" | "dorosla" | "skora" | "ipsc";
type Cel = "krew" | "naskorek" | "neuron" | "kardiomiocyt" | "beta";

const C_STEM = B.mint;
const C_MUSCLE = "#c9858f";
const C_SZPIK = "#b24b5e"; // czerwony szpik – jak w `kosc-laboratorium`
const C_KOSC = "#e3d8bf";
const C_INSULINA = B.cyan; // ziarenka z insuliną
const PRAKTYKA = B.mint;
const BADANIA = B.sun;

interface CelInfo {
  id: Cel;
  part: string;
  name: string;
  krotko: string;
  choroba: string;
  praktyka: boolean;
}
const CELE: CelInfo[] = [
  { id: "krew", part: "komorki-krwi", name: "komórki krwi", krotko: "komórki krwi", choroba: "białaczki (przeszczep)", praktyka: true },
  { id: "naskorek", part: "naskorek", name: "komórka naskórka", krotko: "naskórek", choroba: "rozległe oparzenia", praktyka: true },
  { id: "neuron", part: "neuron", name: "komórka nerwowa", krotko: "neuron", choroba: "Parkinson, uraz rdzenia", praktyka: false },
  { id: "kardiomiocyt", part: "kardiomiocyt", name: "kardiomiocyt", krotko: "kardiomiocyt", choroba: "zawał serca", praktyka: false },
  { id: "beta", part: "komorka-beta", name: "komórka beta trzustki", krotko: "komórka beta", choroba: "cukrzyca typu 1", praktyka: false },
];
/** co potrafi dana komórka macierzysta */
const POTRAFI: Record<Zrodlo, Cel[]> = {
  zarodkowa: ["krew", "naskorek", "neuron", "kardiomiocyt", "beta"],
  ipsc: ["krew", "naskorek", "neuron", "kardiomiocyt", "beta"],
  dorosla: ["krew"],
  skora: ["naskorek"],
};

const ROW_Y = [140, 234, 328, 422, 516];
const TX = 300; // środek rysunku komórki docelowej
const S: Pt = [120, 318]; // komórka macierzysta
const S_R = 50;

/* ───── rysunki komórek (środek w 0,0, szerokość ok. 80) ───── */

function StemCell({ x, y, r, opacity = 1 }: { x: number; y: number; r: number; opacity?: number }) {
  return (
    <g opacity={opacity} pointerEvents="none">
      <circle cx={x} cy={y} r={r} fill={mix(C_STEM, BG, 0.8)} stroke={C_STEM} strokeWidth={2.5} />
      <circle cx={x + r * 0.08} cy={y - r * 0.05} r={r * 0.45} fill={C_NUC} fillOpacity={0.45} stroke={C_NUC} strokeWidth={2} />
    </g>
  );
}

function CellShape({ type }: { type: Cel }) {
  switch (type) {
    case "krew":
      return (
        <g>
          <circle cx={-16} cy={-4} r={21} fill={BLOOD} fillOpacity={0.85} stroke={mix(BLOOD, "#ffffff", 0.3)} strokeWidth={2} />
          <circle cx={-16} cy={-4} r={9} fill={mix(BLOOD, BG, 0.4)} />
          <circle cx={20} cy={6} r={18} fill={mix(B.text, BG, 0.8)} stroke={B.text} strokeOpacity={0.6} strokeWidth={2} />
          <circle cx={15} cy={3} r={5} fill={C_NUC} />
          <circle cx={23} cy={0} r={5} fill={C_NUC} />
          <circle cx={21} cy={10} r={5} fill={C_NUC} />
          <ellipse cx={-2} cy={26} rx={7} ry={3.5} fill="#d9a0b0" />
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
    case "kardiomiocyt":
      return (
        <g>
          <path
            d="M-40 -13 L20 -13 L32 -26 L42 -19 L30 -6 L30 6 L42 19 L32 26 L20 13 L-40 13 Z"
            fill={C_MUSCLE}
            fillOpacity={0.5}
            stroke={C_MUSCLE}
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <g stroke={C_MUSCLE} strokeWidth={1.6} opacity={0.9}>
            {[-33, -26, -19, 3, 10, 17].map((x) => (
              <line key={x} x1={x} y1={-10} x2={x} y2={10} />
            ))}
          </g>
          <line x1={-40} y1={-13} x2={-40} y2={13} stroke={B.text} strokeWidth={3.5} strokeOpacity={0.7} />
          <ellipse cx={-8} cy={0} rx={8} ry={5} fill={C_NUC} />
        </g>
      );
    case "beta":
      return (
        <g>
          <path d="M-30 -18 Q-6 -34 22 -22 Q38 -6 30 16 Q12 34 -14 28 Q-36 16 -30 -18 Z" fill={B.muted} fillOpacity={0.2} stroke={B.text} strokeOpacity={0.75} strokeWidth={2} />
          <circle cx={-4} cy={0} r={9} fill={C_NUC} fillOpacity={0.6} stroke={C_NUC} strokeWidth={1.5} />
          {[
            [14, -14],
            [20, 2],
            [12, 16],
            [-14, 18],
            [-20, -8],
            [2, -20],
            [24, -6],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={3.2} fill={C_INSULINA} />
          ))}
        </g>
      );
  }
}

/* ───── źródło komórki macierzystej ───── */

function Zrodlo({ z }: { z: Zrodlo }) {
  const cx = S[0];
  const cy = 148;
  if (z === "zarodkowa") {
    const pts = [
      [0, 0],
      [-21, -12],
      [21, -12],
      [-21, 12],
      [21, 12],
      [0, -24],
      [0, 24],
      [-36, 0],
      [36, 0],
      [-12, -26],
      [12, 26],
    ];
    return (
      <g pointerEvents="none">
        {pts.map(([dx, dy], i) => (
          <circle key={i} cx={cx + dx!} cy={cy + dy!} r={11.5} fill={mix(C_STEM, BG, 0.8)} stroke={C_STEM} strokeWidth={1.8} />
        ))}
        <Label x={cx} y={214} anchor="middle" color={B.muted}>
          wczesny zarodek
        </Label>
      </g>
    );
  }
  if (z === "dorosla") {
    return (
      <g pointerEvents="none">
        {[
          [-70, -12],
          [-70, 12],
          [70, -12],
          [70, 12],
        ].map(([dx, dy], i) => (
          <circle key={i} cx={cx + dx!} cy={cy + dy!} r={16} fill={C_KOSC} />
        ))}
        <rect x={cx - 72} y={cy - 18} width={144} height={36} rx={6} fill={C_KOSC} />
        <rect x={cx - 58} y={cy - 10} width={116} height={20} rx={8} fill={C_SZPIK} />
        {[-40, -18, 6, 28, 46].map((dx, i) => (
          <circle key={i} cx={cx + dx} cy={cy + (i % 2 ? 3 : -3)} r={4} fill={C_STEM} />
        ))}
        <Label x={cx} y={214} anchor="middle" color={B.muted}>
          szpik kostny
        </Label>
      </g>
    );
  }
  if (z === "skora") {
    return (
      <g pointerEvents="none">
        {[0, 1, 2].map((i) => (
          <rect key={i} x={cx - 90} y={cy - 40 + i * 16} width={180} height={14} rx={4} fill={B.muted} fillOpacity={0.3 - i * 0.06} stroke={B.text} strokeOpacity={0.35} />
        ))}
        <rect x={cx - 90} y={cy + 8} width={180} height={34} rx={6} fill="#e0a08a" fillOpacity={0.35} />
        {[-70, -42, -14, 14, 42, 70].map((dx) => (
          <circle key={dx} cx={cx + dx} cy={cy + 8} r={6} fill={C_STEM} />
        ))}
        <Label x={cx} y={214} anchor="middle" color={B.muted}>
          skóra
        </Label>
      </g>
    );
  }
  return (
    <g pointerEvents="none">
      <g transform={`translate(${cx} ${cy}) scale(1.35)`}>
        <CellShape type="naskorek" />
      </g>
      <Label x={cx} y={214} anchor="middle" color={B.muted}>
        komórka skóry
      </Label>
    </g>
  );
}

/* ════════════════════════════ scena ════════════════════════════ */

export default function KomorkiMacierzysteRozwoj() {
  const scene = useScene();
  const anim = scene.motion > 0;
  const zRaw = useSceneValue<string>("zrodlo", "zarodkowa");
  const zrodlo: Zrodlo = zRaw === "dorosla" || zRaw === "skora" || zRaw === "ipsc" ? zRaw : "zarodkowa";
  const celRaw = useSceneValue<string>("cel", "neuron");
  const cel: Cel = CELE.find((c) => c.id === celRaw)?.id ?? "neuron";
  const zastosowania = !!useSceneValue<boolean>("zastosowania", false);

  // każda zmiana źródła albo celu (i przycisk „Różnicuj”) odtwarza różnicowanie od nowa
  const [proba, setProba] = useState(0);
  const p = useOnce(`${zrodlo}|${cel}|${proba}`, 1400, anim);
  const animating = p < 1;
  const potrafi = POTRAFI[zrodlo].includes(cel);

  const rowOf = (c: Cel) => CELE.findIndex((x) => x.id === c);
  const curve = (c: Cel) => {
    const y = ROW_Y[rowOf(c)]!;
    const a: Pt = [S[0] + S_R + 4, S[1]];
    const b: Pt = [TX - 48, y];
    const m: Pt = [(a[0] + b[0]) / 2 + 6, (S[1] + y) / 2];
    return { a, b, m };
  };
  const qAt = (c: Cel, t: number): Pt => {
    const { a, b, m } = curve(c);
    const u = 1 - t;
    return [u * u * a[0] + 2 * u * t * m[0] + t * t * b[0], u * u * a[1] + 2 * u * t * m[1] + t * t * b[1]];
  };

  // faza podziału (0–0,3) i wędrówki (0,3–1); gdy źródło nie potrafi – komórka staje w połowie drogi
  const split = animating ? smooth(Math.min(1, p / 0.3)) : 0;
  const travelRaw = animating ? smooth(Math.max(0, (p - 0.3) / 0.7)) : 1;
  const travel = potrafi ? travelRaw : 0.5 * travelRaw;
  const dPos: Pt = animating ? (p < 0.3 ? [S[0] + 30 * split, S[1]] : qAt(cel, travel)) : qAt(cel, travel);

  const typNazwa = zrodlo === "zarodkowa" ? "zarodkowa" : zrodlo === "ipsc" ? "iPSC" : "dorosła";
  const typSub = { zarodkowa: "z zarodka", dorosla: "ze szpiku", skora: "ze skóry", ipsc: "przeprogramowana" }[zrodlo];
  const sub = {
    zarodkowa: "zarodkowa – z wczesnego zarodka",
    dorosla: "dorosła – ze szpiku kostnego",
    skora: "dorosła – z głębszej warstwy skóry",
    ipsc: "iPSC – z komórki skóry pacjenta",
  }[zrodlo];
  const celInfo = CELE[rowOf(cel)]!;

  const press = () => setProba((n) => n + 1);

  return (
    <SvgStage
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Komórka macierzysta ${typNazwa}. ${potrafi ? "Może" : "Nie może"} stać się: ${celInfo.name}.`}
    >
      <Head title="Komórka macierzysta" sub={sub} />

      {/* skąd pochodzi */}
      <SvgPart id="zrodlo" anchor={[S[0] - 84, 110]}>
        <rect x={10} y={100} width={220} height={124} fill="transparent" />
        <Zrodlo z={zrodlo} />
      </SvgPart>
      <ArrowLine from={[S[0], 226]} to={[S[0], S[1] - S_R - 4]} color={zrodlo === "ipsc" ? B.accent : B.muted} width={2.5} />

      {/* strzałki różnicowania */}
      <g pointerEvents="none">
        {CELE.map((c) => {
          const { a, b, m } = curve(c.id);
          const on = c.id === cel;
          const moze = POTRAFI[zrodlo].includes(c.id);
          const mid = qAt(c.id, 0.5);
          return (
            <g key={c.id}>
              <path
                d={`M${a[0]} ${a[1]} Q${m[0]} ${m[1]} ${b[0]} ${b[1]}`}
                fill="none"
                stroke={on ? (moze ? B.accent : B.pink) : moze ? B.muted : B.dim}
                strokeWidth={on ? 3 : 2}
                strokeDasharray={moze ? undefined : "5 8"}
                opacity={moze ? 0.9 : 0.6}
              />
              {!moze && (
                <text x={mid[0] + 2} y={mid[1] + 9} textAnchor="middle" fontSize={24} fontWeight={700} fill={on ? B.pink : B.dim} fontFamily={FONT}>
                  ✕
                </text>
              )}
            </g>
          );
        })}
      </g>

      {/* komórki wyspecjalizowane */}
      {CELE.map((c, i) => {
        const y = ROW_Y[i]!;
        const on = c.id === cel;
        const moze = POTRAFI[zrodlo].includes(c.id);
        const done = on && moze && !animating;
        return (
          <SvgPart key={c.id} id={c.part} anchor={[TX - 40, y - 30]}>
            <rect
              x={TX - 52}
              y={y - 40}
              width={W - 8 - (TX - 52)}
              height={82}
              rx={14}
              fill={done ? B.accent : B.panel}
              fillOpacity={done ? 0.08 : 1}
              stroke={done ? B.accent : on ? B.text : B.line}
              strokeOpacity={done ? 0.7 : on ? 0.4 : 1}
            />
            <g transform={`translate(${TX} ${y})`} opacity={moze ? 1 : 0.5} pointerEvents="none">
              <CellShape type={c.id} />
            </g>
            <text x={TX + 52} y={zastosowania ? y - 6 : y + 9} fontSize={FS} fontWeight={on ? 700 : 400} fill={moze ? B.text : B.muted} fontFamily={FONT} pointerEvents="none">
              {c.name}
            </text>
            {zastosowania && (
              <text x={TX + 52} y={y + 26} fontSize={24} fill={c.praktyka ? PRAKTYKA : BADANIA} fontFamily={FONT} pointerEvents="none">
                {c.choroba}
              </text>
            )}
          </SvgPart>
        );
      })}
      {zastosowania && (
        <g pointerEvents="none">
          <circle cx={TX - 40} cy={598} r={7} fill={PRAKTYKA} />
          <Label x={TX - 26} y={606} color={B.muted} fs={24}>
            w szpitalach
          </Label>
          <circle cx={TX + 160} cy={598} r={7} fill={BADANIA} />
          <Label x={TX + 174} y={606} color={B.muted} fs={24}>
            w badaniach
          </Label>
        </g>
      )}

      {/* komórka macierzysta – zostaje na miejscu */}
      <SvgPart id="komorka-macierzysta" anchor={[S[0] - S_R - 4, S[1] - S_R + 4]}>
        <StemCell x={S[0] - 30 * split * (1 - travelRaw)} y={S[1]} r={S_R * (1 - 0.12 * split * (1 - travelRaw))} />
        <Label x={S[0]} y={S[1] + S_R + 34} anchor="middle" weight={700}>
          {typNazwa}
        </Label>
        <Label x={S[0]} y={S[1] + S_R + 62} anchor="middle" color={B.muted} fs={24}>
          {typSub}
        </Label>
      </SvgPart>

      {/* komórka potomna w drodze: okrągła → kształt docelowy (albo zatrzymana w pół drogi) */}
      {animating && (
        <g pointerEvents="none">
          <StemCell
            x={dPos[0]}
            y={dPos[1]}
            r={S_R * (potrafi ? 0.85 - 0.4 * travel : 0.6)}
            opacity={potrafi ? 1 - travel : 1 - travelRaw}
          />
          {potrafi && travel > 0 && (
            <g transform={`translate(${dPos[0]} ${dPos[1]}) scale(${0.5 + 0.5 * travel})`} opacity={travel}>
              <CellShape type={cel} />
            </g>
          )}
        </g>
      )}

      <SvgButton x={16} y={452} w={208} h={76} label="Różnicuj" onPress={press} dim={animating} />

      <SvgPart id="wynik" anchor={[14, 548]}>
        <rect x={10} y={540} width={226} height={96} fill="transparent" />
        {!animating && (
          <>
            <Label x={22} y={570} weight={700} color={potrafi ? B.accent : B.pink}>
              {potrafi ? (cel === "krew" ? "✓ powstają:" : "✓ powstaje:") : "✕ nie potrafi"}
            </Label>
            <Label x={22} y={600} color={B.text}>
              {potrafi ? celInfo.krotko : zrodlo === "skora" ? "(tylko naskórek)" : "(tylko krwinki)"}
            </Label>
            {potrafi && zrodlo === "ipsc" && (
              <Label x={22} y={630} color={B.muted} fs={24}>
                DNA pacjenta
              </Label>
            )}
          </>
        )}
      </SvgPart>
    </SvgStage>
  );
}
