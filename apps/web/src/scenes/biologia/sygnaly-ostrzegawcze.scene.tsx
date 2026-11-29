/**
 * Sygnały ostrzegawcze zaburzeń odżywiania (2D, SVG) – „kiedy zasady jedzenia zaczynają rządzić dniem”.
 *
 * Pierścień to plan dnia: nauka, przyjaciele, pasje i ruch, rodzina oraz jedzenie. Na kolejnych etapach
 * wycinek „jedzenie” zmienia się w zasady i myśli o jedzeniu i wypiera resztę dnia (najmocniej przyjaciół),
 * w środku – samopoczucie. Pod pierścieniem: co może zauważyć otoczenie na danym etapie (według lekcji),
 * na dole zawsze – gdzie szukać pomocy (116 111, psycholog/pedagog szkolny, lekarz, zaufany dorosły).
 * Celowo bez sylwetek, masy ciała, kalorii i BMI: sygnały to zmiany w zachowaniu, emocjach i relacjach.
 * Proporcje wycinków są umowne.
 *
 * Elementy (id → YAML `parts`): "dzien", "zasady", "nastroj", "sygnaly", "pomoc".
 * Stan (`controls` / `state` / `params`):
 *   etap (0) – 0 zdrowe nawyki | 1 pierwsze sygnały | 2 zasady rządzą dniem.
 */
import { useEffect, useRef, useState } from "react";
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp, lerp, useStageAspect } from "./svg-wspolne";

const H = 640;
/** napisy: przy szerokości 600 jednostek na telefonie (ok. 340 px) 23 j. ≈ 13 px */
const F = 24;
const FS = 23;

/** kolor etapu: zdrowe nawyki – mięta, pierwsze sygnały – bursztyn, wyraźne sygnały – róż */
const STAGE_COL = [B.mint, B.sun, B.pink] as const;

/** udziały w planie dnia (umowne): jedzenie, nauka, przyjaciele, pasje i ruch, rodzina */
const SHARES = [
  [0.12, 0.28, 0.24, 0.2, 0.16],
  [0.32, 0.24, 0.17, 0.14, 0.13],
  [0.58, 0.18, 0.07, 0.07, 0.1],
] as const;
const OTHER = [
  { name: "nauka", op: 0.5 },
  { name: "przyjaciele", op: 0.36 },
  { name: "pasje i ruch", op: 0.26 },
  { name: "rodzina", op: 0.18 },
] as const;
const FOOD_NAME = ["jedzenie", "zasady jedzenia", "myśli o jedzeniu"] as const;
const MOOD = [
  ["spokój", "i siły"],
  ["napięcie", "i kontrola"],
  ["lęk, wina", "samotność"],
] as const;
const LIST = [
  {
    head: "zdrowe nawyki",
    items: ["mniej słodzonych napojów, więcej warzyw", "więcej sił i dobre samopoczucie", "na urodzinach spokojnie zje kawałek tortu"],
  },
  {
    head: "pierwsze sygnały ostrzegawcze",
    items: ["wyklucza całe grupy produktów", "godzinami czyta składy, planuje posiłki", "lęk i wina po „zakazanym” jedzeniu"],
  },
  {
    head: "wyraźne sygnały ostrzegawcze",
    items: ["unika wspólnych posiłków", "rezygnuje z urodzin i wycieczek", "brak sił, ciągle marznie, zawroty głowy"],
  },
] as const;

/** wycinek pierścienia od kąta a0 do a1 (ułamki obrotu, 0 = godzina 12) */
function arc(cx: number, cy: number, R: number, r: number, a0: number, a1: number) {
  const p = (a: number, rad: number) => {
    const t = a * Math.PI * 2 - Math.PI / 2;
    return `${(cx + rad * Math.cos(t)).toFixed(1)} ${(cy + rad * Math.sin(t)).toFixed(1)}`;
  };
  const large = a1 - a0 > 0.5 ? 1 : 0;
  return `M${p(a0, R)} A${R} ${R} 0 ${large} 1 ${p(a1, R)} L${p(a1, r)} A${r} ${r} 0 ${large} 0 ${p(a0, r)} Z`;
}

/** Płynne przejście udziałów po zmianie etapu (bez ruchu – od razu). */
function useShares(etap: number, anim: boolean) {
  const target = SHARES[etap]!;
  const [shown, setShown] = useState<number[]>(() => [...target]);
  const cur = useRef<number[]>([...target]);
  useEffect(() => {
    const from = [...cur.current];
    if (!anim) {
      cur.current = [...target];
      setShown([...target]);
      return;
    }
    let raf = 0;
    let t0 = -1;
    const tick = (now: number) => {
      if (t0 < 0) t0 = now;
      const k = smooth(clamp(Math.max(0, now - t0) / 900, 0, 1));
      const v = from.map((f, i) => lerp(f, target[i]!, k));
      cur.current = v;
      setShown(v);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [etap, anim, target]);
  return shown;
}

export default function SygnalyOstrzegawcze() {
  const scene = useScene();
  const etap = clamp(Math.round(Number(useSceneValue<number>("etap", 0))), 0, 2);
  const anim = scene.motion > 0;
  const shares = useShares(etap, anim);
  const { ref, aspect } = useStageAspect<SVGSVGElement>();
  const W = clamp(Math.round((H * aspect) / 20) * 20, 600, 1040);
  const ox = Math.max(0, Math.round((W - 720) / 2));
  const col = STAGE_COL[etap]!;

  // pierścień
  const R = 128;
  const r = 80;
  const cx = ox + 22 + R;
  const cy = 172;
  const segs: { a0: number; a1: number; fill: string; op: number }[] = [];
  let a = 0;
  shares.forEach((s, i) => {
    const a1 = a + s;
    segs.push({ a0: a + 0.003, a1: a1 - 0.003, fill: i === 0 ? col : B.text, op: i === 0 ? 0.85 : OTHER[i - 1]!.op });
    a = a1;
  });

  const lx = cx + R + 30;
  const list = LIST[etap]!;
  const ly = 362;
  const hy = 494;

  return (
    <SvgStage
      ref={ref}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Plan dnia: ${FOOD_NAME[etap]} zajmuje ${etap === 0 ? "zwykłe miejsce" : etap === 1 ? "coraz więcej miejsca" : "większość dnia"}. ${list.head}: ${list.items.join(", ")}. Pomoc: zaufany dorosły, psycholog lub pedagog szkolny, lekarz, Telefon Zaufania 116 111.`}
    >
      {/* pierścień: plan dnia */}
      <SvgPart id="dzien" anchor={[cx - R + 10, cy - R + 10]}>
        {segs.slice(1).map((s, i) => (
          <path key={i} d={arc(cx, cy, R, r, s.a0, s.a1)} fill={s.fill} fillOpacity={s.op} />
        ))}
      </SvgPart>
      <SvgPart id="zasady" anchor={[cx + R * 0.72, cy - R * 0.92]}>
        <path d={arc(cx, cy, R + (etap === 2 ? 8 : 0), r, segs[0]!.a0, segs[0]!.a1)} fill={col} fillOpacity={0.85} />
      </SvgPart>
      <SvgPart id="nastroj" anchor={[cx, cy + r - 16]}>
        <circle cx={cx} cy={cy} r={r - 6} fill="rgba(255,255,255,0.04)" />
        <text x={cx} y={cy - 4} textAnchor="middle" fontSize={F + 1} fontWeight={700} fill={etap === 0 ? B.text : col} fontFamily={FONT}>
          {MOOD[etap]![0]}
        </text>
        <text x={cx} y={cy + 26} textAnchor="middle" fontSize={FS} fill={B.muted} fontFamily={FONT}>
          {MOOD[etap]![1]}
        </text>
      </SvgPart>

      {/* legenda pierścienia */}
      <g fontFamily={FONT} fontSize={FS} pointerEvents="none">
        <text x={lx} y={46} fill={B.muted}>
          mój dzień:
        </text>
        <rect x={lx} y={66} width={22} height={22} rx={6} fill={col} fillOpacity={0.85} />
        <text x={lx + 32} y={84} fill={etap === 0 ? B.text : col} fontWeight={700}>
          {FOOD_NAME[etap]}
        </text>
        {OTHER.map((o, i) => (
          <g key={o.name}>
            <rect x={lx} y={108 + i * 40} width={22} height={22} rx={6} fill={B.text} fillOpacity={o.op} />
            <text x={lx + 32} y={126 + i * 40} fill={B.text}>
              {o.name}
            </text>
          </g>
        ))}
      </g>

      {/* co widać z zewnątrz */}
      <SvgPart id="sygnaly" anchor={[W - ox - 34, ly - 18]}>
        <rect x={ox + 12} y={ly - 46} width={W - 2 * ox - 24} height={140} rx={16} fill="rgba(255,255,255,0.03)" stroke={B.line} />
        <text x={ox + 28} y={ly - 14} fontSize={F} fontWeight={700} fill={col} fontFamily={FONT}>
          {list.head}
        </text>
        {list.items.map((t, i) => (
          <g key={t}>
            {etap === 0 ? (
              <path d={`M${ox + 30} ${ly + 16 + i * 30} l5 5 l10 -11`} stroke={col} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            ) : (
              <circle cx={ox + 37} cy={ly + 14 + i * 30} r={5.5} fill={col} />
            )}
            <text x={ox + 54} y={ly + 22 + i * 30} fontSize={FS} fill={B.text} fontFamily={FONT}>
              {t}
            </text>
          </g>
        ))}
      </SvgPart>

      {/* gdzie szukać pomocy – zawsze widoczne */}
      <SvgPart id="pomoc" anchor={[W - ox - 34, hy + 22]}>
        <rect x={ox + 12} y={hy} width={W - 2 * ox - 24} height={H - hy - 10} rx={16} fill={B.accent} fillOpacity={etap === 2 ? 0.1 : 0.05} stroke={B.accent} strokeOpacity={etap === 2 ? 0.9 : 0.45} strokeWidth={etap === 2 ? 2 : 1.5} />
        <text x={ox + 28} y={hy + 32} fontSize={F} fontWeight={700} fill={B.accent} fontFamily={FONT}>
          gdzie szukać pomocy
        </text>
        {["zaufany dorosły, psycholog, pedagog szkolny", "lekarz rodzinny, poradnia dla młodzieży"].map((t, i) => (
          <text key={t} x={ox + 28} y={hy + 64 + i * 28} fontSize={FS} fill={B.muted} fontFamily={FONT}>
            {t}
          </text>
        ))}
        <text x={ox + 28} y={hy + 120} fontSize={FS} fill={B.text} fontFamily={FONT}>
          <tspan fontWeight={700}>116 111</tspan> – całą dobę, bezpłatnie, anonimowo
        </text>
      </SvgPart>
    </SvgStage>
  );
}
