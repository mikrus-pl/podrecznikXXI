/**
 * Zmysły pracują razem (2D, SVG) – model dwóch doświadczeń z lekcji „Laboratorium: zmysły pracują razem”.
 *
 * Tryb "rownowaga": osoba stoi na jednej nodze (dłonie na biodrach). Móżdżek łączy trzy źródła: wzrok, błędnik
 *   i czucie głębokie (mięśnie, ścięgna, stawy). Zamknięte oczy wyłączają wzrok, miękka poduszka osłabia czucie
 *   głębokie (stopa „nie wie”, jak ustawiona jest kostka). Stoper i wykres kołysania ciała.
 *   Model kołysania (przykładowy, deterministyczny): kąt = A(t)·s(t), s(t) = 0,6·sin(2π·0,31t) + 0,3·sin(2π·0,83t + 1,1)
 *   + 0,18·sin(2π·1,7t + 0,4), A(t) = 1,3°·k_oczy·k_podłoże·(1 + t/45) (zmęczenie), k_oczy = 3 przy zamkniętych oczach,
 *   k_podłoże = 1,4 na poduszce. Podparcie, gdy kąt przekroczy 6°. Limit próby 60 s (jak w lekcji). Wychodzi:
 *   oczy otwarte – 60 s (limit, kołysanie do ok. 3°), oczy zamknięte – ok. 26,6 s, poduszka + oczy zamknięte – ok. 5,7 s
 *   (jak w zadaniu o Marku), sama poduszka – 60 s.
 *   To wyniki modelu, nie pomiary – u każdej osoby są inne.
 * Tryb "smak": przekrój głowy z boku. Kęs na języku: kubki smakowe rozpoznają tylko 5 smaków podstawowych, a lotne
 *   cząsteczki zapachowe z jedzenia wędrują od tyłu gardła w górę do nabłonka węchowego w jamie nosowej. Zatkany
 *   nos – nie ma przepływu powietrza, cząsteczki zostają w jamie ustnej i gardle, mózg zna tylko smak z języka.
 *   Profile smaków są orientacyjne (jabłko: słodkie i kwaśne, gruszka: słodka, surowy ziemniak: prawie bez smaku).
 *
 * Elementy (id → YAML `parts`):
 *   rownowaga: "postac", "oko", "blednik", "czucie-glebokie", "podloze", "wzrok", "zrodlo-blednik", "zrodlo-czucie",
 *              "mozdzek", "stoper", "wykres";
 *   smak:      "jama-nosowa", "nablonek-wechowy", "jama-ustna", "jezyk", "kes", "gardlo", "czasteczki",
 *              "sygnal-nos", "sygnal-jezyk", "smaki", "mozg".
 * Stan (`controls` / `state` / `params`):
 *   tryb ("rownowaga" | "smak", "rownowaga"),
 *   oczy ("otwarte" | "zamkniete"), podloze ("twarde" | "poduszka"), czas (0–60 s), odtwarzaj (false – stoper biegnie),
 *   pokarm ("jablko" | "gruszka" | "ziemniak"), nos ("otwarty" | "zatkany").
 */
import { useEffect, useRef } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { B, FONT, clamp, mix, useAutoplay } from "./svg-wspolne";

const W = 700;
const H = 660;
const FS = 27;
const INK = "#0d0c18";
const C_BODY = "#cfcbe3";
const C_SPIKE = "#ecc35a"; // impuls – jak w innych scenach biologii
const C_SMELL = B.violet; // cząsteczki zapachowe
const C_TONGUE = "#d98a95";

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

/* ───── model kołysania ───── */
const T_LIMIT = 60;
const TH_MAX = 6; // °
const wobble = (t: number) => 0.6 * Math.sin(2 * Math.PI * 0.31 * t) + 0.3 * Math.sin(2 * Math.PI * 0.83 * t + 1.1) + 0.18 * Math.sin(2 * Math.PI * 1.7 * t + 0.4);
const swayK = (eyes: boolean, soft: boolean) => (eyes ? 1 : 3) * (soft ? 1.4 : 1);
const sway = (t: number, k: number) => 1.3 * k * (1 + t / 45) * wobble(t);
function fallTime(k: number) {
  for (let t = 0; t <= T_LIMIT; t += 0.05) if (Math.abs(sway(t, k)) > TH_MAX) return Math.round(t * 10) / 10;
  return T_LIMIT;
}

/* ───── smaki ───── */
const TASTES = ["słodki", "słony", "kwaśny", "gorzki", "umami"] as const;
const FOOD: Record<string, { name: string; taste: number[]; aroma: string; color: string; guess: [string, string] }> = {
  jablko: { name: "jabłko", taste: [0.7, 0, 0.5, 0, 0], aroma: "zapach jabłka", color: "#e9e3a0", guess: ["Słodko-kwaśne…", "jabłko? gruszka?"] },
  gruszka: { name: "gruszka", taste: [0.8, 0, 0.15, 0, 0], aroma: "zapach gruszki", color: "#efe7c0", guess: ["Słodkie…", "gruszka? jabłko?"] },
  ziemniak: { name: "surowy ziemniak", taste: [0.12, 0, 0, 0, 0], aroma: "zapach ziemniaka", color: "#f1ead2", guess: ["Prawie bez smaku…", "może jabłko?"] },
};

/* ścieżka cząsteczek zapachowych: kęs → tył jamy ustnej → gardło → jama nosowa → nabłonek węchowy */
const SMELL_PATH: [number, number][] = [
  [214, 258],
  [292, 262],
  [338, 250],
  [352, 214],
  [338, 182],
  [288, 166],
  [240, 156],
  [214, 146],
];
const SMELL_LEN = (() => {
  const L = [0];
  for (let i = 1; i < SMELL_PATH.length; i++) L.push(L[i - 1]! + Math.hypot(SMELL_PATH[i]![0] - SMELL_PATH[i - 1]![0], SMELL_PATH[i]![1] - SMELL_PATH[i - 1]![1]));
  return L;
})();
function alongSmell(f: number): [number, number] {
  const total = SMELL_LEN[SMELL_LEN.length - 1]!;
  const d = clamp(f, 0, 1) * total;
  for (let i = 1; i < SMELL_PATH.length; i++) {
    if (d <= SMELL_LEN[i]! || i === SMELL_PATH.length - 1) {
      const seg = SMELL_LEN[i]! - SMELL_LEN[i - 1]! || 1;
      const u = clamp((d - SMELL_LEN[i - 1]!) / seg, 0, 1);
      const a = SMELL_PATH[i - 1]!;
      const b = SMELL_PATH[i]!;
      return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
    }
  }
  return SMELL_PATH[SMELL_PATH.length - 1]!;
}

export default function ZmyslyRazem() {
  const scene = useScene();
  const anim = scene.motion > 0;
  const tryb = String(useSceneValue<unknown>("tryb", "rownowaga")) === "smak" ? "smak" : "rownowaga";

  /* ───── równowaga ───── */
  const eyes = String(useSceneValue<unknown>("oczy", "otwarte")) !== "zamkniete";
  const soft = String(useSceneValue<unknown>("podloze", "twarde")) === "poduszka";
  const czas = clamp(Number(useSceneValue<unknown>("czas", 0)) || 0, 0, T_LIMIT);
  const playing = useAutoplay("odtwarzaj", "czas", czas, { min: 0, max: T_LIMIT, inc: 0.5, ms: 50 });
  const k = swayK(eyes, soft);
  const tFall = fallTime(k);
  const fallen = czas >= tFall && tFall < T_LIMIT;
  const tShown = Math.min(czas, tFall);

  const setValue = useRef(scene.setValue);
  setValue.current = scene.setValue;
  const playRef = useRef(playing);
  playRef.current = playing;
  // zmiana kroku zatrzymuje stoper
  useEffect(() => {
    if (playRef.current) setValue.current("odtwarzaj", false);
  }, [scene.step]);
  // start po zakończonej próbie – od zera; podparcie – stoper staje; ograniczenie ruchu – od razu wynik końcowy
  const prevPlay = useRef(false);
  useEffect(() => {
    const rising = playing && !prevPlay.current;
    prevPlay.current = playing;
    if (!playing) return;
    if (!anim) {
      setValue.current("odtwarzaj", false);
      setValue.current("czas", tFall);
    } else if (rising && czas >= tFall - 1e-9) {
      setValue.current("czas", 0);
    } else if (czas >= tFall && tFall < T_LIMIT) {
      setValue.current("odtwarzaj", false);
    }
  }, [playing, anim, czas, tFall]);

  const theta = fallen ? 0 : sway(tShown, k);
  const tTxt = `${tShown.toLocaleString("pl-PL", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} s`;

  /* ───── smak ───── */
  const food = FOOD[String(useSceneValue<unknown>("pokarm", "jablko"))] ?? FOOD.jablko!;
  const noseOpen = String(useSceneValue<unknown>("nos", "otwarty")) !== "zatkany";
  const [reach] = useTween([noseOpen ? 1 : 0.42], 2.2, anim) as [number];
  const smellArrived = reach > 0.9;

  /* ───── geometria postaci ───── */
  const PIV: [number, number] = [150, soft ? 432 : 440];
  const footY = PIV[1];
  const raised = !fallen;

  const label =
    tryb === "rownowaga"
      ? `Stanie na jednej nodze: oczy ${eyes ? "otwarte" : "zamknięte"}, podłoże ${soft ? "miękka poduszka" : "twarde"}. Czas ${tTxt}. ${fallen ? "Podparcie drugą stopą." : "Osoba stoi."}`
      : `Przekrój głowy. Na języku ${food.name}. Nos ${noseOpen ? "otwarty – zapach dociera do nabłonka węchowego" : "zatkany – zapach nie dociera do nabłonka węchowego"}.`;

  if (tryb === "smak") {
    const tasteWords = TASTES.filter((_, i) => food.taste[i]! >= 0.3);
    const tasteTxt = tasteWords.length ? tasteWords.join(", ") : "prawie nic";
    const nMol = 14;
    return (
      <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
        {/* głowa z boku (twarz w lewo) */}
        <path
          d="M150,60 C220,30 360,30 420,80 C460,120 462,210 440,270 C428,310 400,330 380,350 L380,400 L210,400 L206,350 C170,348 140,340 128,322 C118,306 122,290 112,282 C104,276 108,266 112,262 C102,254 104,244 112,240 C104,232 100,222 104,212 C88,206 70,196 72,186 C76,170 100,150 112,130 C118,100 128,76 150,60 Z"
          fill="rgba(255,255,255,0.04)"
          stroke={B.line}
          strokeWidth={2.5}
          pointerEvents="none"
        />
        {/* mózg (schematycznie) */}
        <path d="M160,92 C200,52 360,52 404,96 C420,112 414,128 396,132 L180,132 C160,130 150,110 160,92 Z" fill="rgba(157,140,245,0.10)" stroke={B.line} strokeWidth={2} pointerEvents="none" />

        {/* jama nosowa */}
        <SvgPart id="jama-nosowa" anchor={[150, 228]}>
          <path d="M104,196 C120,168 170,152 240,150 C300,148 336,160 352,182 C356,196 346,210 330,212 L130,212 C114,212 104,206 104,196 Z" fill="rgba(111,205,230,0.08)" stroke={B.cyan} strokeOpacity={0.6} strokeWidth={2} />
        </SvgPart>
        {/* nabłonek węchowy + nerw do mózgu */}
        <SvgPart id="nablonek-wechowy" anchor={[262, 118]}>
          <path d="M188,152 C204,142 232,140 252,146" fill="none" stroke={smellArrived ? B.accent : B.muted} strokeWidth={7} strokeLinecap="round" />
          <line x1={220} y1={144} x2={222} y2={132} stroke="#e6d28a" strokeWidth={6} strokeLinecap="round" opacity={0.8} />
          {smellArrived && <circle cx={221} cy={136} r={5} fill={C_SPIKE} stroke={INK} strokeWidth={1} />}
        </SvgPart>

        {/* gardło */}
        <SvgPart id="gardlo" anchor={[396, 240]}>
          <path d="M330,186 C352,190 366,206 366,232 L366,400 L332,400 L332,290 C332,272 324,262 314,258" fill="rgba(255,255,255,0.03)" stroke={B.line} strokeWidth={2} />
        </SvgPart>

        {/* jama ustna, język, kęs */}
        <SvgPart id="jama-ustna" anchor={[132, 300]}>
          <path d="M112,250 L320,244 C334,250 336,272 326,290 C300,306 180,312 128,300 C114,290 110,268 112,250 Z" fill="rgba(255,255,255,0.03)" stroke={B.line} strokeWidth={2} />
        </SvgPart>
        <SvgPart id="jezyk" anchor={[288, 312]}>
          <path d="M128,296 C150,262 220,250 280,258 C312,262 326,276 324,290 C300,304 180,308 128,296 Z" fill={C_TONGUE} fillOpacity={0.75} stroke={C_TONGUE} strokeWidth={2} />
          {[150, 180, 210, 240, 270, 298].map((x) => (
            <circle key={x} cx={x} cy={x < 200 ? 282 - (x - 150) * 0.3 : 266 + (x - 200) * 0.05} r={3} fill="#f3c2c8" />
          ))}
        </SvgPart>
        <SvgPart id="kes" anchor={[176, 226]}>
          <rect x={196} y={238} width={26} height={22} rx={4} fill={food.color} stroke={INK} strokeWidth={1.2} transform="rotate(-8 209 249)" />
        </SvgPart>

        {/* palce zatykające nos */}
        {!noseOpen && (
          <g pointerEvents="none">
            <ellipse cx={86} cy={176} rx={16} ry={11} fill="#c99a94" stroke={INK} strokeWidth={1.2} transform="rotate(-30 86 176)" />
            <ellipse cx={92} cy={212} rx={16} ry={11} fill="#c99a94" stroke={INK} strokeWidth={1.2} transform="rotate(25 92 212)" />
          </g>
        )}

        {/* cząsteczki zapachowe */}
        <SvgPart id="czasteczki" anchor={[396, 174]}>
          <polyline points={SMELL_PATH.map((q) => p(q[0], q[1])).join(" ")} fill="none" stroke={C_SMELL} strokeWidth={2} strokeDasharray="4 7" opacity={0.5} />
          {Array.from({ length: nMol }, (_, i) => {
            const f = (reach * (i + 0.5)) / nMol;
            const [x, y] = alongSmell(f);
            const jx = Math.sin(i * 2.3) * 5;
            const jy = Math.cos(i * 1.7) * 5;
            return <circle key={i} cx={x + jx} cy={y + jy} r={5} fill={C_SMELL} stroke={INK} strokeWidth={1} />;
          })}
        </SvgPart>

        {/* sygnały do mózgu */}
        <line x1={256} y1={146} x2={470} y2={128} stroke={smellArrived ? C_SPIKE : B.line} strokeWidth={2} strokeDasharray={smellArrived ? undefined : "4 6"} pointerEvents="none" />
        <line x1={300} y1={274} x2={470} y2={298} stroke={C_SPIKE} strokeWidth={2} pointerEvents="none" />
        <SvgPart id="sygnal-nos" anchor={[676, 86]}>
          <rect x={470} y={78} width={214} height={102} rx={16} fill={B.panel} stroke={smellArrived ? B.accent : B.line} />
          <Txt x={486} y={110} size={24}>
            nos (węch)
          </Txt>
          <Txt x={486} y={152} color={smellArrived ? B.text : B.dim} weight={700}>
            {smellArrived ? food.aroma : "nic nie czuje"}
          </Txt>
        </SvgPart>
        <SvgPart id="sygnal-jezyk" anchor={[676, 256]}>
          <rect x={470} y={248} width={214} height={102} rx={16} fill={B.panel} stroke={B.line} />
          <Txt x={486} y={280} size={24}>
            język (smak)
          </Txt>
          <Txt x={486} y={322} color={B.text} weight={700}>
            {tasteTxt}
          </Txt>
        </SvgPart>

        {/* dół: smaki podstawowe i wynik */}
        <SvgPart id="smaki" anchor={[300, 444]}>
          <Txt x={20} y={446}>
            5 smaków z języka
          </Txt>
          {TASTES.map((t, i) => {
            const y = 470 + i * 36;
            const v = food.taste[i]!;
            return (
              <g key={t}>
                <Txt x={20} y={y + 20} size={24} color={v > 0.05 ? B.text : B.dim}>
                  {t}
                </Txt>
                <rect x={130} y={y + 4} width={170} height={18} rx={9} fill={B.panel} stroke={B.line} />
                <rect x={130} y={y + 4} width={Math.max(0, 170 * v)} height={18} rx={9} fill={C_TONGUE} />
              </g>
            );
          })}
        </SvgPart>
        <SvgPart id="mozg" anchor={[676, 420]}>
          <rect x={330} y={414} width={354} height={232} rx={18} fill={B.panel} stroke={smellArrived ? B.accent : B.sun} strokeOpacity={0.7} />
          <Txt x={348} y={448} size={24}>
            mózg łączy smak i zapach
          </Txt>
          {smellArrived ? (
            <>
              <Txt x={348} y={504} color={B.accent} weight={700} size={30}>
                {`To ${food.name}!`}
              </Txt>
              <Txt x={348} y={552} color={B.text} size={26}>
                Smak z języka + zapach
              </Txt>
              <Txt x={348} y={586} color={B.text} size={26}>
                z nosa = pełny aromat.
              </Txt>
            </>
          ) : (
            <>
              <Txt x={348} y={496} color={B.sun} weight={700}>
                {food.guess[0]}
              </Txt>
              <Txt x={348} y={530} color={B.sun} weight={700}>
                {food.guess[1]}
              </Txt>
              <Txt x={348} y={584} color={B.text} size={26}>
                Sam język zna tylko
              </Txt>
              <Txt x={348} y={618} color={B.text} size={26}>
                5 smaków podstawowych.
              </Txt>
            </>
          )}
        </SvgPart>
      </SvgStage>
    );
  }

  /* ═════ tryb równowagi ═════ */
  // punkty postaci (przed obrotem wokół kostki)
  const hipY = PIV[1] - 170;
  const shY = PIV[1] - 270;
  const headC: [number, number] = [PIV[0] + 2, PIV[1] - 300];
  const raisedAnkle: [number, number] = raised ? [PIV[0] + 24, PIV[1] - 34] : [PIV[0] + 30, footY];
  const raisedKnee: [number, number] = raised ? [PIV[0] - 8, PIV[1] - 96] : [PIV[0] + 12, PIV[1] - 86];
  const src = [
    { id: "wzrok", name: "wzrok", on: eyes, weak: false, y: 50 },
    { id: "zrodlo-blednik", name: "błędnik", on: true, weak: false, y: 140 },
    { id: "zrodlo-czucie", name: "czucie głębokie", on: true, weak: soft, y: 230 },
  ];
  const MZ = { x: 562, y: 122, w: 128, h: 96 };

  // wykres kołysania
  const GX0 = 70;
  const GX1 = 664;
  const GY = 548;
  const GH = 50; // 6° = GH
  const gx = (t: number) => GX0 + ((GX1 - GX0) * t) / T_LIMIT;
  const gy = (th: number) => GY - (th / TH_MAX) * GH;
  const trace: string[] = [];
  for (let t = 0; t <= tShown + 1e-6; t += 0.1) trace.push(p(gx(t), gy(clamp(sway(t, k), -TH_MAX * 1.1, TH_MAX * 1.1))));

  return (
    <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      {/* podłoże */}
      <SvgPart id="podloze" anchor={[262, 466]}>
        <line x1={20} x2={290} y1={442} y2={442} stroke={B.muted} strokeWidth={3} strokeLinecap="round" />
        {soft && <rect x={98} y={426} width={112} height={18} rx={9} fill="#8a7fb5" fillOpacity={0.6} stroke="#8a7fb5" />}
      </SvgPart>

      {/* postać (obrót wokół kostki) */}
      <SvgPart id="postac" anchor={[56, 200]}>
        <line x1={PIV[0] - 26} y1={footY} x2={PIV[0] + 8} y2={footY} stroke={C_BODY} strokeWidth={12} strokeLinecap="round" />
        <g transform={`rotate(${theta.toFixed(2)} ${PIV[0]} ${PIV[1]})`}>
          {/* noga stojąca */}
          <line x1={PIV[0]} y1={PIV[1]} x2={PIV[0]} y2={hipY} stroke={C_BODY} strokeWidth={14} strokeLinecap="round" />
          {/* noga uniesiona */}
          <polyline points={`${p(PIV[0] + 6, hipY + 6)} ${p(...raisedKnee)} ${p(...raisedAnkle)} ${p(raisedAnkle[0] - 22, raisedAnkle[1] + (raised ? 4 : 0))}`} fill="none" stroke={mix(C_BODY, "#08081a", 0.25)} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
          {/* tułów i ręce na biodrach */}
          <line x1={PIV[0] + 2} y1={hipY} x2={PIV[0] + 2} y2={shY} stroke={C_BODY} strokeWidth={18} strokeLinecap="round" />
          <polyline points={`${p(PIV[0] + 4, shY + 12)} ${p(PIV[0] + 38, shY + 60)} ${p(PIV[0] + 8, hipY - 4)}`} fill="none" stroke={mix(C_BODY, "#08081a", 0.12)} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={headC[0]} cy={headC[1]} r={28} fill="#2f2d42" stroke={C_BODY} strokeWidth={4} />
        </g>
      </SvgPart>
      {/* oko i ucho na głowie (też się kołyszą) */}
      <g transform={`rotate(${theta.toFixed(2)} ${PIV[0]} ${PIV[1]})`}>
        <SvgPart id="oko" anchor={[headC[0] - 58, headC[1] - 26]}>
          {eyes ? (
            <>
              <ellipse cx={headC[0] - 12} cy={headC[1] - 4} rx={8} ry={5} fill="#f2f1f8" />
              <circle cx={headC[0] - 15} cy={headC[1] - 4} r={3} fill={INK} />
            </>
          ) : (
            <path d={`M${p(headC[0] - 20, headC[1] - 4)} Q${p(headC[0] - 12, headC[1] + 2)} ${p(headC[0] - 4, headC[1] - 4)}`} fill="none" stroke="#f2f1f8" strokeWidth={2.5} strokeLinecap="round" />
          )}
        </SvgPart>
        <SvgPart id="blednik" anchor={[headC[0] + 50, headC[1] - 30]}>
          <ellipse cx={headC[0] + 10} cy={headC[1] + 2} rx={6} ry={9} fill={B.cyan} fillOpacity={0.6} stroke={B.cyan} strokeWidth={1.5} />
        </SvgPart>
      </g>
      <SvgPart id="czucie-glebokie" anchor={[48, 420]}>
        {[
          [PIV[0], PIV[1] - 6],
          [PIV[0], PIV[1] - 86],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={9} fill={soft ? "#3a3550" : B.mint} fillOpacity={soft ? 1 : 0.85} stroke={INK} strokeWidth={1.2} transform={`rotate(${theta.toFixed(2)} ${PIV[0]} ${PIV[1]})`} />
        ))}
      </SvgPart>

      {/* trzech doradców móżdżku */}
      {src.map((s) => {
        const y = s.y;
        const active = s.on;
        const col = !active ? B.dim : s.weak ? B.sun : C_SPIKE;
        return (
          <g key={s.id}>
            <line
              x1={524}
              y1={y + 30}
              x2={MZ.x}
              y2={MZ.y + MZ.h / 2 + (s.y - 140) * 0.25}
              stroke={col}
              strokeWidth={active ? (s.weak ? 2.5 : 4) : 2}
              strokeDasharray={!active ? "5 6" : s.weak ? "8 6" : undefined}
            />
            <SvgPart id={s.id} anchor={[512, y + 2]}>
              <rect x={296} y={y} width={228} height={60} rx={14} fill={B.panel} stroke={active ? (s.weak ? B.sun : B.line) : B.line} strokeDasharray={active ? undefined : "5 6"} />
              <Txt x={310} y={y + 39} color={active ? B.text : B.dim} weight={600} size={26}>
                {s.name}
              </Txt>
              {!active && <line x1={310} y1={y + 30} x2={310 + 70} y2={y + 30} stroke={B.dim} strokeWidth={3} />}
            </SvgPart>
          </g>
        );
      })}
      <SvgPart id="mozdzek" anchor={[MZ.x + MZ.w / 2, MZ.y - 16]}>
        <rect x={MZ.x} y={MZ.y} width={MZ.w} height={MZ.h} rx={18} fill={mix("#08081a", B.violet, 0.22)} stroke={B.violet} strokeWidth={2} />
        <Txt x={MZ.x + MZ.w / 2} y={MZ.y + 56} anchor="middle" color={B.text} weight={700} size={26}>
          móżdżek
        </Txt>
      </SvgPart>

      {/* stoper */}
      <SvgPart id="stoper" anchor={[672, 330]}>
        <Txt x={296} y={352}>
          stoper
        </Txt>
        <Txt x={296} y={398} color={B.text} weight={700} size={38}>
          {tTxt}
        </Txt>
        <Txt x={460} y={398} color={fallen ? B.sun : czas >= T_LIMIT ? B.accent : B.muted} weight={fallen ? 700 : 400}>
          {fallen ? "podparcie!" : czas >= T_LIMIT ? "limit 60 s" : playing ? "stoi…" : ""}
        </Txt>
      </SvgPart>

      {/* wykres kołysania */}
      <SvgPart id="wykres" anchor={[GX1 - 6, GY - GH - 34]}>
        <Txt x={20} y={484}>
          kołysanie ciała
        </Txt>
        <rect x={GX0} y={GY - GH} width={GX1 - GX0} height={2 * GH} fill={B.panel} />
        <line x1={GX0} x2={GX1} y1={gy(TH_MAX)} y2={gy(TH_MAX)} stroke={B.sun} strokeWidth={1.5} strokeDasharray="6 6" />
        <line x1={GX0} x2={GX1} y1={gy(-TH_MAX)} y2={gy(-TH_MAX)} stroke={B.sun} strokeWidth={1.5} strokeDasharray="6 6" />
        <line x1={GX0} x2={GX1} y1={GY} y2={GY} stroke={B.line} strokeWidth={1.5} />
        {[0, 20, 40, 60].map((t) => (
          <Txt key={t} x={gx(t)} y={GY + GH + 30} anchor="middle" size={24}>
            {`${t} s`}
          </Txt>
        ))}
        {trace.length > 1 && <polyline points={trace.join(" ")} fill="none" stroke={B.accent} strokeWidth={2.5} strokeLinejoin="round" />}
        {fallen && (
          <g>
            <line x1={gx(tFall)} x2={gx(tFall)} y1={GY - GH - 4} y2={GY + GH + 4} stroke={B.sun} strokeWidth={2} />
          </g>
        )}
      </SvgPart>
    </SvgStage>
  );
}
