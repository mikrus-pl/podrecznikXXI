/**
 * Skóra – „termostat w akcji” (2D, SVG). Cztery widoki tej samej sceny (`tryb`):
 *
 * „skora” – przekrój skóry: naskórek (warstwa rogowa, melanina w warstwie podstawnej), skóra właściwa (naczynia
 *   krwionośne, receptory, gruczoł potowy, gruczoł łojowy, mieszek włosowy z włosem i mięśniem przywłosowym),
 *   tkanka podskórna (komórki tłuszczowe). Suwak temperatury otoczenia (−15…+38 °C): poniżej 18 °C naczynia
 *   się zwężają (skóra blednie), poniżej 10 °C mięsień stawia włos („gęsia skórka”), od 0 °C w dół – dreszcze;
 *   powyżej 26 °C naczynia się rozszerzają (skóra czerwienieje), powyżej 28 °C gruczoł wydziela pot, który paruje.
 *   Parne powietrze (`wilgotne`) – pot nie paruje i spływa, chłodzenie słabnie. Temperatura wnętrza ciała prawie
 *   stoi: 36,6 + 0,008·(T − 22) °C (36,3…36,7 °C – w normie z lekcji 36,2–37,0 °C); w parnym upale rośnie
 *   o 0,08 °C na każdy stopień powyżej 30 °C. Progi są umowne (osoba w spoczynku), kierunki reakcji – jak w lekcji.
 * „uv” – naskórek w powiększeniu: fotony UV ze Słońca (albo podczerwień z kaloryfera) docierają do jąder komórek.
 *   Krem z filtrem przepuszcza 1/SPF promieniowania UVB, opalenizna (więcej melaniny – „parasole” nad jądrami)
 *   – ok. 30% (jak filtr SPF 3–4, wartość z lekcji). Odczyt: dawka UV przy DNA względem jasnej skóry bez ochrony.
 *   Strzałki to przykładowe fotony (10 kolumn – po jednej na jądro); gdy dociera choć trochę UV, rysujemy co
 *   najmniej jedną strzałkę – dokładną część podaje liczba w procentach.
 * „woda” – bilans wodny organizmu (model i rysunek w `skora-termostat-wspolne.tsx`).
 * „znamie” – zasada ABCDE oceny znamion (rysunek w `skora-termostat-wspolne.tsx`).
 *
 * Elementy (id → YAML `parts`):
 *   skora:  "naskorek", "warstwa-rogowa", "melanina", "skora-wlasciwa", "naczynia", "receptory", "gruczol-potowy",
 *           "gruczol-lojowy", "wlos", "miesien-wlosa", "tkanka-podskorna", "termometr"
 *   uv:     "promienie", "krem", "warstwa-rogowa", "melanina", "dna", "dawka"
 *   woda:   "napoje", "pokarm", "woda-metaboliczna", "oddech", "pot", "mocz", "kal", "krew", "pragnienie", "hormon", "bilans"
 *   znamie: "znamie-typowe", "znamie-niepokojace", "asymetria", "brzegi", "kolor", "srednica", "ewolucja", "litery"
 * Stan (`params` / `state` / `controls`):
 *   tryb        ("skora")    – "skora" | "uv" | "woda" | "znamie",
 *   temperatura (22)         – temperatura otoczenia w °C, −15…38 (skora),
 *   wilgotne    (false)      – parne, wilgotne powietrze (skora),
 *   zrodlo      ("slonce")   – "slonce" (UV) | "kaloryfer" (podczerwień) (uv),
 *   melanina    ("malo")     – "malo" (jasna skóra) | "duzo" (opalenizna) (uv),
 *   spf         (0)          – 0 | 15 | 30 | 50 – krem z filtrem (uv),
 *   picie       (1,5)        – wypite napoje w litrach na dobę, 0…4 (woda),
 *   dzien       ("chlodny")  – "chlodny" | "upal" (upał lub trening) (woda),
 *   cecha       ("A")        – "A" | "B" | "C" | "D" | "E" | "wszystkie" (znamie; przyciski A–E w scenie).
 */
import { useId, useMemo } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { B, clamp, lerp, mix } from "./svg-wspolne";
import { C, F, H, Txt, WodaView, ZnamieView, chipRow, pl, useBurst, useStageWidth, useTween, waterModel } from "./skora-termostat-wspolne";

type Pt = [number, number];
const poly = (pts: Pt[]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join("");

/* ───── wspólny układ przekroju ───── */
const X0 = 14;
const LBL = 150; // kolumna podpisów warstw po prawej
const S = 178; // powierzchnia skóry (przekrój)
const EPI = 38; // średnia grubość naskórka (rysunek, nie skala)
const YD = 432; // granica skóra właściwa / tkanka podskórna
const YB = 592; // dół wycinka

const EPI_BASE = "#5d4a60";
const EPI_COLD = "#57586c";
const EPI_HOT = "#7e4a5e";
const DERM = "#352c43";
const DERM_HOT = "#43304a";
const HYPO = "#29243a";
const CORNEUM = "#8c7f8c";
const HAIR = "#b9a08c";
const SEBUM = "#d3c7a2";
const DUCT = "#5b7f8f";

/** Nawias z podpisem warstwy w kolumnie po prawej. */
function LayerLabel({ x, y0, y1, lines }: { x: number; y0: number; y1: number; lines: string[] }) {
  const mid = (y0 + y1) / 2;
  const top = mid - ((lines.length - 1) * 26) / 2 + 8;
  return (
    <g>
      <rect x={x - 4} y={y0} width={LBL - 2} height={y1 - y0} fill="transparent" />
      <path d={`M${x},${y0 + 2} h8 M${x},${y0 + 2} V${y1 - 2} M${x},${y1 - 2} h8`} stroke="rgba(255,255,255,0.35)" strokeWidth={2} fill="none" pointerEvents="none" />
      {lines.map((l, i) => (
        <Txt key={l} x={x + 16} y={top + i * 26} color={B.text}>
          {l}
        </Txt>
      ))}
    </g>
  );
}

/* ═════════════════════════ widok „skora”: przekrój i termoregulacja ═════════════════════════ */

function SkinView({ W, uid }: { W: number; uid: string }) {
  const scene = useScene();
  const anim = scene.motion > 0;
  const Traw = clamp(Number(useSceneValue("temperatura", 22)), -15, 38);
  const humid = !!useSceneValue("wilgotne", false);
  const T = useTween(Traw, 900, anim);
  const t = useBurst(`${Traw}|${humid}|${scene.step}`, 5, anim);

  const x0 = X0;
  const x1 = W - LBL - 6;
  const BW = x1 - x0;
  const px = x0 + 112; // ujście mieszka włosowego
  const sx = x0 + 356; // por – ujście gruczołu potowego

  /* reakcje (0…1) */
  const cold = clamp((18 - T) / 18, 0, 1);
  const goose = clamp((10 - T) / 10, 0, 1);
  const hot = clamp((T - 26) / 8, 0, 1);
  const sweat = clamp((T - 28) / 8, 0, 1);
  const shiver = Traw <= 0;
  const vw = clamp(1 - 0.62 * cold + 1.05 * hot, 0.32, 2.1); // szerokość naczyń w skórze (1 = zwykła)
  const red = clamp((vw - 0.3) / 0.7, 0, 1);
  const core = 36.6 + 0.008 * (Traw - 22) + (humid ? 0.08 * Math.max(0, Traw - 30) : 0);
  const coreOk = core >= 36.2 - 1e-9 && core <= 37.0 + 1e-9;

  /* geometria */
  const eb = (x: number) => S + EPI + 8 * Math.cos((2 * Math.PI * (x - x0)) / 56);
  const bump = (x: number) => goose * 7 * Math.exp(-(((x - (px + 22)) / 22) ** 2));
  const sy = (x: number) => S - bump(x);
  const xs = useMemo(() => {
    const a: number[] = [];
    for (let x = x0; x < x1; x += 4) a.push(x);
    a.push(x1);
    return a;
  }, [x0, x1]);
  const surface: Pt[] = xs.map((x) => [x, sy(x)]);
  const epiBottom: Pt[] = xs.map((x) => [x, eb(x)]);
  const epiPath = `${poly(surface)}${poly([...epiBottom].reverse()).replace(/^M/, "L")}Z`;
  const corneumPath = `${poly(surface)}${poly(surface.map(([x, y]) => [x, y + 12] as Pt).reverse()).replace(/^M/, "L")}Z`;
  const dermPath = `${poly(epiBottom)}L${x1},${YD}L${x0},${YD}Z`;
  const hypoPath = `M${x0},${YD}H${x1}V${YB - 16}Q${x1},${YB} ${x1 - 16},${YB}H${x0 + 16}Q${x0},${YB} ${x0},${YB - 16}Z`;
  const blockPath = `${poly(surface)}L${x1},${YB - 16}Q${x1},${YB} ${x1 - 16},${YB}H${x0 + 16}Q${x0},${YB} ${x0},${YB - 16}Z`;

  /* włos i mieszek */
  const bulb: Pt = [px - 52, YD - 26];
  const follicleAt = (f: number): Pt => [lerp(px, bulb[0], f), lerp(S, bulb[1], f)];
  const hairAngle = (lerp(64, 16, goose) * Math.PI) / 180;
  const hairTip: Pt = [px + 66 * Math.sin(hairAngle), sy(px) - 66 * Math.cos(hairAngle)];
  const m0 = follicleAt(0.66);
  const m0b: Pt = [m0[0] + 8, m0[1]];
  const m1full: Pt = [px + 64, S + 50];
  const m1: Pt = [lerp(m1full[0], m0b[0], 0.08 * goose), lerp(m1full[1], m0b[1], 0.08 * goose)];

  /* gruczoł potowy */
  const gx = x0 + 330;
  const gy = YD - 28;
  const coil = useMemo(() => {
    const p: Pt[] = [];
    for (let i = 0; i <= 140; i++) {
      const u = (i / 140) * 4 * Math.PI;
      p.push([gx + 22 * Math.cos(u) + 8 * Math.cos(3.6 * u), gy + 13 * Math.sin(u) + 7 * Math.sin(3.6 * u)]);
    }
    return p;
  }, [gx, gy]);
  const duct = useMemo(() => {
    const p: Pt[] = [];
    const a: Pt = [gx + 18, gy - 20];
    const ebx = S + EPI + 8 * Math.cos((2 * Math.PI * (sx - x0)) / 56);
    for (let i = 0; i <= 30; i++) {
      const f = i / 30;
      p.push([lerp(a[0], sx, f) + 6 * Math.sin(f * 3 * Math.PI), lerp(a[1], ebx, f)]);
    }
    for (let i = 1; i <= 24; i++) {
      const f = i / 24;
      p.push([sx + 5 * Math.sin(f * 4 * Math.PI), lerp(ebx, S, f)]);
    }
    return p;
  }, [gx, gy, sx, x0]);
  const at = (pts: Pt[], f: number): Pt => {
    const i = clamp(f, 0, 1) * (pts.length - 1);
    const a = pts[Math.floor(i)]!;
    const b = pts[Math.min(pts.length - 1, Math.floor(i) + 1)]!;
    const u = i - Math.floor(i);
    return [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
  };

  /* receptory */
  const mx = x0 + 252;
  const my = S + 44;
  const fx = x0 + 196;
  const pc: Pt = [x0 + 226, YD - 40];
  const trunk: Pt = [x0 + 238, YD - 16];

  /* naczynia */
  const yA = (x: number) => S + 66 + 2 * Math.sin((x - x0) / 30);
  const yV = (x: number) => S + 82 + 2 * Math.sin((x - x0) / 30 + 1);
  const arteryColor = mix("#7a6872", C.artery, red);
  const veinColor = mix("#6a6a80", C.vein, red);
  const follicleX = (y: number) => lerp(px, bulb[0], (y - S) / (bulb[1] - S));
  const loops = useMemo(() => {
    const out: number[] = [];
    for (let k = 0; ; k++) {
      const x = x0 + 28 + 56 * k;
      if (x > x1 - 14) break;
      if (Math.abs(x - follicleX(S + 60)) < 26) continue; // mieszek włosowy
      if (Math.abs(x - sx) < 20) continue; // przewód potowy
      if (Math.abs(x - mx) < 6) continue; // brodawka z ciałkiem dotykowym
      out.push(x);
    }
    return out;
  }, [x0, x1, sx, mx]); // eslint-disable-line react-hooks/exhaustive-deps
  const ascending: number[] = [];
  for (let x = x0 + 170; x < x1 - 16; x += 240) ascending.push(x);

  /* tłuszcz */
  const fat = useMemo(() => {
    const rnd = seeded(7);
    const out: { x: number; y: number; r: number }[] = [];
    let row = 0;
    for (let y = YD + 30; y < YB + 10; y += 40, row++) {
      for (let x = x0 + (row % 2 ? 4 : 26); x < x1 + 20; x += 46) out.push({ x: x + (rnd() - 0.5) * 6, y: y + (rnd() - 0.5) * 6, r: 20 + rnd() * 4 });
    }
    return out;
  }, [x0, x1]);
  const melaninDots = useMemo(() => {
    const rnd = seeded(3);
    const out: Pt[] = [];
    for (let x = x0 + 8; x < x1 - 6; x += 13) out.push([x + rnd() * 5, S + EPI + 8 * Math.cos((2 * Math.PI * (x - x0)) / 56) - 6 - rnd() * 5]);
    return out;
  }, [x0, x1]);

  /* ciepło i pot w powietrzu */
  // ciepło oddawane przez skórę; w parnym upale pot nie paruje, więc skóra oddaje go znacznie mniej
  const flow = clamp(0.4 + 0.6 * hot - 0.3 * cold, 0.1, 1) * (humid ? lerp(1, 0.3, sweat) : 1);
  const nHeat = Math.max(1, Math.round(5 * flow));
  const heatSlots = [0.5, 0.66, 0.93, 0.42, 0.05].map((f) => x0 + f * BW);
  const drop = sweat > 0.02 ? 3 + 7 * sweat + (humid ? 4 : 0) : 0;
  const vapor = sweat > 0.02 ? (humid ? 0.25 : 1) * (0.35 + 0.65 * sweat) : 0;

  /* pigułki reakcji */
  const chips: { text: string; dot: string }[] = [];
  if (cold > 0.12) chips.push({ text: "naczynia zwężone", dot: arteryColor });
  if (goose > 0.1) chips.push({ text: "gęsia skórka", dot: C.muscle });
  if (shiver) chips.push({ text: "dreszcze", dot: C.muscle });
  if (hot > 0.12) chips.push({ text: "naczynia rozszerzone", dot: C.artery });
  if (sweat > 0.02) chips.push({ text: humid ? "pot nie paruje" : "pot paruje", dot: C.water });
  if (!chips.length) chips.push({ text: "komfort – skóra bez zmian", dot: B.accent });

  const deg = (v: number) => `${v > 0 ? "+" : ""}${pl(v, 0)} °C`;

  return (
    <>
      <defs>
        <clipPath id={`${uid}-blok`}>
          <path d={blockPath} />
        </clipPath>
      </defs>

      {/* ───── pasek: otoczenie, wnętrze ciała, reakcje ───── */}
      <rect x={4} y={2} width={W - 8} height={100} rx={16} fill={B.panel} stroke={B.line} pointerEvents="none" />
      <g pointerEvents="none">
        <Txt x={18} y={40} color={B.muted}>
          otoczenie
        </Txt>
        <Txt x={132} y={40} size={32} weight={700}>
          {deg(Math.round(Traw))}
        </Txt>
      </g>
      <SvgPart id="termometr" anchor={[W - 238, 32]}>
        <rect x={W - 250} y={6} width={242} height={48} fill="transparent" />
        <Txt x={W - 148} y={40} anchor="end" color={B.muted}>
          ciało
        </Txt>
        <Txt x={W - 18} y={40} anchor="end" size={32} weight={700} color={coreOk ? B.accent : B.pink}>
          {`${pl(core)} °C`}
        </Txt>
      </SvgPart>
      {chipRow(chips, 16, 76, W - 12)}

      {/* ───── warstwy ───── */}
      <SvgPart id="tkanka-podskorna" anchor={[x1 - 4, 522]}>
        <path d={hypoPath} fill={HYPO} />
        <g clipPath={`url(#${uid}-blok)`} pointerEvents="none">
          {fat.map((c, i) => (
            <circle key={i} cx={c.x} cy={c.y} r={c.r} fill="rgba(243,231,196,0.09)" stroke="rgba(243,231,196,0.32)" strokeWidth={1.5} />
          ))}
        </g>
        <LayerLabel x={x1 + 10} y0={YD} y1={YB} lines={["tkanka", "podskórna"]} />
      </SvgPart>

      <SvgPart id="skora-wlasciwa" anchor={[x1 - 4, 330]}>
        <path d={dermPath} fill={mix(DERM, DERM_HOT, hot)} />
        <g pointerEvents="none" stroke="rgba(255,255,255,0.05)" strokeWidth={2} fill="none">
          {/* włókna kolagenu i elastyny */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path key={i} d={`M${x0},${S + 110 + i * 52} C${x0 + BW * 0.3},${S + 96 + i * 52} ${x0 + BW * 0.6},${S + 128 + i * 52} ${x1},${S + 108 + i * 52}`} />
          ))}
        </g>
        <LayerLabel x={x1 + 10} y0={S + EPI + 2} y1={YD} lines={["skóra", "właściwa"]} />
      </SvgPart>

      <SvgPart id="naskorek" anchor={[x1 - 4, S + 22]}>
        <path d={epiPath} fill={mix(mix(EPI_BASE, EPI_COLD, cold), EPI_HOT, hot)} />
        <LayerLabel x={x1 + 10} y0={S - 4} y1={S + EPI + 2} lines={["naskórek"]} />
      </SvgPart>

      <SvgPart id="warstwa-rogowa" anchor={[x0 + 62, S - 4]}>
        <path d={corneumPath} fill={CORNEUM} opacity={0.75} />
        <g pointerEvents="none" stroke="rgba(20,18,38,0.45)" strokeWidth={1.2}>
          {xs
            .filter((_, i) => i % 6 === 3)
            .map((x) => (
              <line key={x} x1={x} x2={x + 6} y1={sy(x) + 4} y2={sy(x) + 8} />
            ))}
        </g>
      </SvgPart>

      <SvgPart id="melanina" anchor={[x0 + 300, S + 24]}>
        {melaninDots.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={2.6} fill={C.melanin} />
        ))}
      </SvgPart>

      {/* ───── naczynia krwionośne ───── */}
      <SvgPart id="naczynia" anchor={[x0 + 262, S + 84]}>
        <g clipPath={`url(#${uid}-blok)`}>
          {/* splot głęboki – na granicy z tkanką podskórną (szerokość stała) */}
          <path d={poly(xs.map((x) => [x, YD + 12 + 2 * Math.sin(x / 40)] as Pt))} fill="none" stroke={C.artery} strokeWidth={7} strokeLinecap="round" opacity={0.85} />
          <path d={poly(xs.map((x) => [x, YD + 28 + 2 * Math.sin(x / 40 + 1)] as Pt))} fill="none" stroke={C.vein} strokeWidth={8} strokeLinecap="round" opacity={0.8} />
          {/* naczynia wstępujące */}
          {ascending.map((x) => (
            <g key={x}>
              <path d={`M${x},${YD + 12} C${x + 8},${YD - 60} ${x - 8},${S + 140} ${x},${yA(x)}`} fill="none" stroke={arteryColor} strokeWidth={5 * vw} strokeLinecap="round" />
              <path d={`M${x + 14},${yV(x + 14)} C${x + 22},${S + 140} ${x + 6},${YD - 60} ${x + 14},${YD + 28}`} fill="none" stroke={veinColor} strokeWidth={5.5 * vw} strokeLinecap="round" />
            </g>
          ))}
          {/* splot powierzchowny i pętle naczyń włosowatych w brodawkach */}
          <path d={poly(xs.map((x) => [x, yV(x)] as Pt))} fill="none" stroke={veinColor} strokeWidth={5.5 * vw} strokeLinecap="round" />
          <path d={poly(xs.map((x) => [x, yA(x)] as Pt))} fill="none" stroke={arteryColor} strokeWidth={5 * vw} strokeLinecap="round" />
          {loops.map((x) => (
            <path
              key={x}
              d={`M${x - 5},${yA(x - 5)} L${x - 5},${S + 46} Q${x},${S + 33} ${x + 5},${S + 46} L${x + 5},${yV(x + 5)}`}
              fill="none"
              stroke={mix(arteryColor, veinColor, 0.35)}
              strokeWidth={3.2 * vw}
              strokeLinecap="round"
            />
          ))}
          {t !== null &&
            Array.from({ length: Math.round(4 + 5 * vw) }, (_, i) => {
              const f = (i / Math.round(4 + 5 * vw) + t * 0.07 * vw) % 1;
              const x = x0 + f * BW;
              return <circle key={i} cx={x} cy={yA(x)} r={1.5 + 1.2 * vw} fill="#ffd0d4" opacity={0.85} pointerEvents="none" />;
            })}
        </g>
      </SvgPart>

      {/* ───── receptory i nerw ───── */}
      <SvgPart id="receptory" anchor={[pc[0] + 34, pc[1] - 36]}>
        <g fill="none" stroke={C.nerve} strokeLinecap="round">
          <path d={`M${mx},${my + 11} C${mx},${S + 130} ${trunk[0] + 4},${YD - 70} ${trunk[0]},${trunk[1]}`} strokeWidth={2.5} />
          <path d={`M${fx},${S + 92} C${fx},${S + 170} ${trunk[0] - 8},${YD - 80} ${trunk[0] - 2},${trunk[1]}`} strokeWidth={2.5} />
          <path d={`M${fx},${S + 92} L${fx - 10},${S + 22} M${fx},${S + 92} L${fx + 2},${S + 14} M${fx},${S + 92} L${fx + 12},${S + 24}`} strokeWidth={1.8} />
          <path d={`M${pc[0] + 4},${pc[1] + 22} L${trunk[0]},${trunk[1] + 4}`} strokeWidth={2.5} />
          <path d={`M${trunk[0]},${trunk[1]} C${trunk[0] + 4},${YD + 40} ${trunk[0] + 10},${YB - 60} ${trunk[0] + 14},${YB}`} strokeWidth={5} />
          {/* ciałko dotykowe w brodawce skóry właściwej */}
          <ellipse cx={mx} cy={my} rx={7} ry={11} strokeWidth={2.2} fill="rgba(159,180,236,0.2)" />
          <path d={`M${mx - 5},${my - 4} h10 M${mx - 6},${my + 1} h12 M${mx - 5},${my + 6} h10`} strokeWidth={1.2} />
          {/* ciałko blaszkowate (ucisk) */}
          <g transform={`rotate(-14 ${pc[0]} ${pc[1]})`}>
            <ellipse cx={pc[0]} cy={pc[1]} rx={15} ry={24} strokeWidth={2} fill="rgba(159,180,236,0.12)" />
            <ellipse cx={pc[0]} cy={pc[1]} rx={10} ry={16} strokeWidth={1.5} />
            <ellipse cx={pc[0]} cy={pc[1]} rx={5} ry={8} strokeWidth={1.5} />
          </g>
        </g>
      </SvgPart>

      {/* ───── gruczoł potowy ───── */}
      <SvgPart id="gruczol-potowy" anchor={[gx + 40, gy - 26]}>
        <path d={poly(coil)} fill="none" stroke={DUCT} strokeWidth={9} strokeLinejoin="round" />
        <path d={poly(duct)} fill="none" stroke={DUCT} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" />
        <path d={poly(coil)} fill="none" stroke={C.water} strokeWidth={3} opacity={0.12 + 0.88 * sweat} />
        <path d={poly(duct)} fill="none" stroke={C.water} strokeWidth={3} opacity={0.12 + 0.88 * sweat} strokeLinecap="round" />
        {t !== null &&
          sweat > 0.02 &&
          [0, 0.25, 0.5, 0.75].map((o) => {
            const q = at(duct, (o + t * 0.3) % 1);
            return <circle key={o} cx={q[0]} cy={q[1]} r={3.5} fill="#e9fbff" pointerEvents="none" />;
          })}
        {/* kropla potu na skórze i para wodna */}
        {drop > 0 && (
          <g pointerEvents="none">
            <path d={`M${sx},${sy(sx) - drop * 2.1} C${sx + drop * 0.9},${sy(sx) - drop * 0.9} ${sx + drop},${sy(sx) + 1} ${sx},${sy(sx) + 1} C${sx - drop},${sy(sx) + 1} ${sx - drop * 0.9},${sy(sx) - drop * 0.9} ${sx},${sy(sx) - drop * 2.1} Z`} fill={C.water} opacity={0.85} />
            {humid && (
              <>
                <ellipse cx={sx + 26} cy={sy(sx + 26) - 4} rx={9} ry={5} fill={C.water} opacity={0.75} />
                <ellipse cx={sx - 28} cy={sy(sx - 28) - 3} rx={7} ry={4} fill={C.water} opacity={0.7} />
              </>
            )}
          </g>
        )}
        {vapor > 0 &&
          [-14, 0, 14].slice(0, humid ? 1 : 3).map((dx, i) => {
            const rise = t === null ? 0 : ((t * 16 + i * 9) % 22) - 6;
            const y0 = sy(sx) - drop * 2.2 - 8 - rise;
            return (
              <path
                key={dx}
                d={`M${sx + dx},${y0} c-6,-8 6,-14 0,-22 c-6,-8 6,-14 0,-22`}
                fill="none"
                stroke={C.water}
                strokeWidth={2.4}
                strokeLinecap="round"
                opacity={vapor * 0.8}
                pointerEvents="none"
              />
            );
          })}
      </SvgPart>

      {/* ───── mieszek włosowy, włos, gruczoł łojowy, mięsień ───── */}
      <SvgPart id="wlos" anchor={[bulb[0] - 2, bulb[1] + 4]}>
        <line x1={px} y1={sy(px) + 2} x2={bulb[0]} y2={bulb[1]} stroke="#4c3f5a" strokeWidth={24} strokeLinecap="round" />
        <circle cx={bulb[0]} cy={bulb[1]} r={16} fill="#5a4a66" stroke="rgba(255,255,255,0.25)" />
        <line x1={bulb[0]} y1={bulb[1]} x2={px} y2={sy(px)} stroke={HAIR} strokeWidth={4.5} strokeLinecap="round" />
        <line x1={px} y1={sy(px)} x2={hairTip[0]} y2={hairTip[1]} stroke={HAIR} strokeWidth={4.5} strokeLinecap="round" />
      </SvgPart>

      <SvgPart id="gruczol-lojowy" anchor={[px + 34, S + 60]}>
        {[
          [px + 2, S + 70, 11],
          [px + 12, S + 84, 12],
          [px - 2, S + 92, 10],
        ].map(([x, y, r]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={SEBUM} fillOpacity={0.35} stroke={SEBUM} strokeOpacity={0.65} strokeWidth={1.5} />
        ))}
      </SvgPart>

      <SvgPart id="miesien-wlosa" anchor={[m0b[0] + 64, m0b[1] - 14]}>
        <line x1={m0b[0]} y1={m0b[1]} x2={m1[0]} y2={m1[1]} stroke={mix("#7a5a64", C.muscle, 0.4 + 0.6 * goose)} strokeWidth={8 + 6 * goose} strokeLinecap="round" />
      </SvgPart>

      {/* ───── ciepło oddawane przez skórę ───── */}
      <g pointerEvents="none">
        {heatSlots.slice(0, nHeat).map((x, i) => {
          const len = 18 + 38 * flow;
          const y0 = S - 10;
          const off = t === null ? 0 : (t * 18 + i * 5) % 12;
          let d = `M${x},${y0 - off * 0.3}`;
          for (let k = 1; k <= 12; k++) {
            const f = k / 12;
            d += ` L${(x + 4 * Math.sin(f * Math.PI * 3 + off * 0.5)).toFixed(1)},${(y0 - f * len - off * 0.3).toFixed(1)}`;
          }
          return (
            <g key={i} opacity={0.3 + 0.6 * flow}>
              <path d={d} fill="none" stroke={C.heat} strokeWidth={2.6} strokeLinecap="round" />
              <path d={`M${x - 6},${y0 - len + 4 - off * 0.3} L${x},${y0 - len - 5 - off * 0.3} L${x + 6},${y0 - len + 4 - off * 0.3}`} fill="none" stroke={C.heat} strokeWidth={2.6} strokeLinecap="round" />
            </g>
          );
        })}
      </g>
    </>
  );
}

/* ═════════════════════════ widok „uv”: fotony, melanina, krem ═════════════════════════ */

const S2 = 236; // powierzchnia skóry w powiększeniu
const SPIN = { y0: S2 + 36, y1: S2 + 136 }; // warstwa kolczysta (żywe komórki)
const BAS = { y0: S2 + 144, y1: S2 + 230 }; // warstwa podstawna
const BM = S2 + 236; // błona podstawna

function UvView({ W }: { W: number }) {
  const scene = useScene();
  const anim = scene.motion > 0;
  const ir = String(useSceneValue("zrodlo", "slonce")) === "kaloryfer";
  const tan = String(useSceneValue("melanina", "malo")) === "duzo";
  const spfRaw = Number(useSceneValue("spf", 0));
  const spf = [15, 30, 50].includes(spfRaw) ? spfRaw : 0;
  const t = useBurst(`${ir}|${tan}|${spf}|${scene.step}`, 2.6, anim);

  const x0 = X0;
  const x1 = W - LBL - 6;
  const BW = x1 - x0;

  /* model: część promieniowania UV, która dociera do jąder */
  const pCream = spf ? 1 / spf : 1;
  const pMel = tan ? 0.3 : 1;
  const reach = ir ? 0 : pCream * pMel;
  const pctTxt = ir ? "0%" : reach >= 0.095 ? `${Math.round(reach * 100)}%` : reach >= 0.0095 ? `ok. ${Math.round(reach * 100)}%` : `ok. ${pl(reach * 100)}%`;

  /* komórki i jądra */
  const spin = [0, 1, 2, 3].map((i) => ({ x: x0 + (BW * (i + 0.5)) / 4, y: (SPIN.y0 + SPIN.y1) / 2, rx: 16, ry: 12 }));
  const bas = [0, 1, 2, 3, 4, 5].map((i) => ({ x: x0 + (BW * (i + 0.5)) / 6, y: (BAS.y0 + BAS.y1) / 2 + 2, rx: 11, ry: 15 }));
  const nuclei = [...spin, ...bas];
  // kolejność: które fotony przechodzą przez krem, a potem przez melaninę (rozrzucone po szerokości)
  const order = [7, 1, 9, 2, 4, 6, 0, 3, 5, 8];
  const K = nuclei.length;
  const passCream = Math.ceil(K * pCream - 1e-9);
  const passMel = Math.ceil(passCream * pMel - 1e-9);
  const fate = new Map<number, "krem" | "melanina" | "dna">();
  order.forEach((n, i) => fate.set(n, i >= passCream ? "krem" : i >= passMel ? "melanina" : "dna"));

  const lam = ir ? 46 : 15;
  const amp = ir ? 7 : 4.5;
  const color = ir ? C.heat : C.uv;
  const photonTop = 114;

  const melColor = C.melanin;
  const granules = useMemo(() => {
    const rnd = seeded(11);
    return Array.from({ length: 60 }, () => ({ u: rnd(), v: rnd(), r: 1.8 + rnd() * 1.4 }));
  }, []);

  const helix = (n: { x: number; y: number; rx: number }, hit: boolean) => {
    const w = n.rx * 2 - 8;
    let a = "";
    let b = "";
    for (let i = 0; i <= 16; i++) {
      const f = i / 16;
      const x = n.x - w / 2 + f * w;
      a += `${i ? "L" : "M"}${x.toFixed(1)},${(n.y + 3 * Math.sin(f * Math.PI * 3)).toFixed(1)}`;
      b += `${i ? "L" : "M"}${x.toFixed(1)},${(n.y - 3 * Math.sin(f * Math.PI * 3)).toFixed(1)}`;
    }
    return (
      <g pointerEvents="none">
        <path d={a} fill="none" stroke={C.dna} strokeWidth={1.4} opacity={0.75} />
        <path d={b} fill="none" stroke={C.dna} strokeWidth={1.4} opacity={0.75} />
        {hit && (
          <g>
            <circle cx={n.x} cy={n.y} r={7} fill="none" stroke={C.damage} strokeWidth={2.4} />
            <path d={`M${n.x - 5},${n.y - 5} L${n.x + 5},${n.y + 5} M${n.x + 5},${n.y - 5} L${n.x - 5},${n.y + 5}`} stroke={C.damage} strokeWidth={2.4} />
          </g>
        )}
      </g>
    );
  };

  const chips: { text: string; dot: string }[] = [];
  if (ir) chips.push({ text: "podczerwień tylko ogrzewa", dot: C.heat });
  else {
    if (tan) chips.push({ text: "opalenizna: 30%", dot: melColor });
    if (spf) chips.push({ text: `krem SPF ${spf}: ok. ${Math.round(100 / spf)}%`, dot: "#efe9d8" });
    if (!tan && !spf) chips.push({ text: "bez ochrony", dot: C.damage });
  }

  return (
    <>
      {/* ───── pasek ───── */}
      <rect x={4} y={2} width={W - 8} height={100} rx={16} fill={B.panel} stroke={B.line} pointerEvents="none" />
      <g pointerEvents="none">
        <Txt x={18} y={40} color={B.muted}>
          źródło
        </Txt>
        <Txt x={104} y={40} size={30} weight={700} color={color}>
          {ir ? "kaloryfer" : "Słońce"}
        </Txt>
      </g>
      <SvgPart id="dawka" anchor={[W - 196, 34]}>
        <rect x={W - 250} y={6} width={242} height={48} fill="transparent" />
        <Txt x={W - 32 - Math.max(70, pctTxt.length * 19)} y={40} anchor="end" color={B.muted}>
          UV przy DNA
        </Txt>
        <Txt x={W - 18} y={40} anchor="end" size={30} weight={700} color={reach > 0.05 ? B.pink : B.accent}>
          {pctTxt}
        </Txt>
      </SvgPart>
      {chipRow(chips, 16, 76, W - 12)}

      {/* ───── skóra właściwa ───── */}
      <g pointerEvents="none">
        <path d={`M${x0},${BM}H${x1}V${YB - 16}Q${x1},${YB} ${x1 - 16},${YB}H${x0 + 16}Q${x0},${YB} ${x0},${YB - 16}Z`} fill={DERM} />
        <path d={`M${x0 + BW * 0.25},${YB} C${x0 + BW * 0.25},${BM + 40} ${x0 + BW * 0.4},${BM + 20} ${x0 + BW * 0.42},${BM + 46} C${x0 + BW * 0.44},${BM + 70} ${x0 + BW * 0.5},${YB - 20} ${x0 + BW * 0.52},${YB}`} fill="none" stroke={C.artery} strokeWidth={6} opacity={0.6} />
        <LayerLabel x={x1 + 10} y0={BM} y1={YB} lines={["skóra", "właściwa"]} />
      </g>

      {/* ───── żywe komórki naskórka z jądrami ───── */}
      <SvgPart id="dna" anchor={[spin[1]!.x + 30, spin[1]!.y - 30]}>
        <rect x={x0} y={SPIN.y0 - 6} width={BW} height={BM - SPIN.y0 + 6} fill={EPI_BASE} />
        {spin.map((n, i) => (
          <rect key={`s${i}`} x={n.x - BW / 8 + 3} y={SPIN.y0} width={BW / 4 - 6} height={SPIN.y1 - SPIN.y0} rx={18} fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.22)" strokeWidth={1.5} />
        ))}
        {bas.map((n, i) => (
          <rect key={`b${i}`} x={n.x - BW / 12 + 3} y={BAS.y0} width={BW / 6 - 6} height={BAS.y1 - BAS.y0} rx={14} fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.22)" strokeWidth={1.5} />
        ))}
        <line x1={x0} x2={x1} y1={BM} y2={BM} stroke="rgba(255,255,255,0.35)" strokeWidth={2} />
        {nuclei.map((n, i) => (
          <g key={i}>
            <ellipse cx={n.x} cy={n.y} rx={n.rx} ry={n.ry} fill="#4a3f6a" stroke="rgba(217,212,240,0.55)" strokeWidth={1.5} />
            {helix(n, !ir && fate.get(i) === "dna" && (t === null || t > 1.25 + 0.05 * order.indexOf(i)))}
          </g>
        ))}
        <LayerLabel x={x1 + 10} y0={SPIN.y0} y1={BM} lines={["żywe", "komórki", "naskórka"]} />
      </SvgPart>

      {/* ───── melanina: melanocyt, ziarna i „parasole” nad jądrami ───── */}
      <SvgPart id="melanina" anchor={[x0 + BW / 2 + 40, BAS.y1 - 4]}>
        <g pointerEvents="none">
          {(() => {
            const mxx = x0 + BW / 2;
            const myy = BAS.y1 - 12;
            return (
              <g>
                <path d={`M${mxx},${myy} C${mxx - 10},${myy - 40} ${mxx - 40},${SPIN.y1 - 6} ${mxx - 56},${SPIN.y1 - 30} M${mxx},${myy} C${mxx + 12},${myy - 50} ${mxx + 34},${SPIN.y1} ${mxx + 50},${SPIN.y1 - 34} M${mxx},${myy} C${mxx - 4},${myy - 60} ${mxx + 4},${SPIN.y1 - 30} ${mxx - 2},${SPIN.y1 - 60}`} fill="none" stroke={melColor} strokeWidth={3} strokeLinecap="round" opacity={0.8} />
                <ellipse cx={mxx} cy={myy} rx={15} ry={9} fill={melColor} />
              </g>
            );
          })()}
          {granules.slice(0, tan ? 60 : 16).map((g, i) => {
            const inSpin = tan && i % 2 === 0;
            const y = inSpin ? lerp(SPIN.y0 + 10, SPIN.y1 - 10, g.v) : lerp(BAS.y0 + 8, BAS.y1 - 8, g.v);
            return <circle key={i} cx={x0 + 8 + g.u * (BW - 16)} cy={y} r={g.r} fill={melColor} opacity={0.85} />;
          })}
          {tan &&
            nuclei.map((n, i) => (
              <path
                key={i}
                d={`M${n.x - n.rx - 3},${n.y - 2} C${n.x - n.rx - 3},${n.y - n.ry - 12} ${n.x + n.rx + 3},${n.y - n.ry - 12} ${n.x + n.rx + 3},${n.y - 2} C${n.x + n.rx - 2},${n.y - n.ry - 4} ${n.x - n.rx + 2},${n.y - n.ry - 4} ${n.x - n.rx - 3},${n.y - 2} Z`}
                fill={melColor}
              />
            ))}
        </g>
      </SvgPart>

      {/* ───── warstwa rogowa ───── */}
      <SvgPart id="warstwa-rogowa" anchor={[x0 + 40, S2 + 16]}>
        <rect x={x0} y={S2} width={BW} height={SPIN.y0 - S2 - 6} fill={CORNEUM} opacity={0.55} />
        {[0, 1, 2].map((r) =>
          Array.from({ length: 7 }, (_, i) => {
            const w = BW / 5;
            const x = x0 + ((i + (r % 2) * 0.5) * w) - w * 0.25;
            return <rect key={`${r}-${i}`} x={Math.max(x0, x)} y={S2 + 3 + r * 10} width={Math.min(w - 6, x1 - Math.max(x0, x))} height={7} rx={3.5} fill="rgba(255,255,255,0.12)" pointerEvents="none" />;
          }),
        )}
        <LayerLabel x={x1 + 10} y0={S2} y1={SPIN.y0 - 6} lines={["warstwa", "rogowa"]} />
      </SvgPart>

      {/* ───── krem z filtrem ───── */}
      <SvgPart id="krem" anchor={[x0 + BW - 40, S2 - 9]}>
        <rect x={x0} y={S2 - 18} width={BW} height={18} rx={9} fill="#efe9d8" fillOpacity={spf ? 0.32 : 0} stroke="#efe9d8" strokeOpacity={spf ? 0.7 : 0.35} strokeDasharray={spf ? undefined : "6 6"} strokeWidth={1.5} />
      </SvgPart>

      {/* ───── fotony ───── */}
      <SvgPart id="promienie" anchor={[nuclei[order[0]!]!.x + 26, photonTop + 18]}>
        <Txt x={x1 + 10} y={photonTop + 30} color={color}>
          {ir ? "podczerwień" : "fotony UV"}
        </Txt>
        <Txt x={x1 + 10} y={photonTop + 56} color={B.muted}>
          {ir ? "mała" : "duża"}
        </Txt>
        <Txt x={x1 + 10} y={photonTop + 82} color={B.muted}>
          energia
        </Txt>
        {nuclei.map((n, i) => {
          const f = fate.get(i)!;
          const k = order.indexOf(i);
          const yEnd = ir ? S2 + 14 + (k % 3) * 14 : f === "krem" ? S2 - 9 : f === "melanina" ? n.y - n.ry - 10 : n.y;
          const e = t === null ? 1 : clamp((t - 0.05 * k) / 1.2, 0, 1);
          const y1 = lerp(photonTop, yEnd, e);
          let d = "";
          for (let y = photonTop, j = 0; y <= y1; y += 3, j++) d += `${j ? "L" : "M"}${(n.x + amp * Math.sin(((y - photonTop) / lam) * 2 * Math.PI)).toFixed(1)},${y.toFixed(1)}`;
          const xe = n.x + amp * Math.sin(((y1 - photonTop) / lam) * 2 * Math.PI);
          return (
            <g key={i} pointerEvents="none">
              <path d={d} fill="none" stroke={color} strokeWidth={2.4} strokeLinecap="round" opacity={0.9} />
              <path d={`M${xe - 6},${y1 - 9} L${xe},${y1} L${xe + 6},${y1 - 9}`} fill="none" stroke={color} strokeWidth={2.4} strokeLinecap="round" />
              {e >= 1 && ir && <circle cx={n.x} cy={yEnd} r={11} fill={C.heat} opacity={0.22} />}
              {e >= 1 && !ir && f !== "dna" && <circle cx={xe} cy={yEnd + 2} r={5} fill={f === "krem" ? "#efe9d8" : melColor} />}
            </g>
          );
        })}
      </SvgPart>
    </>
  );
}

/* ═════════════════════════ scena ═════════════════════════ */

export default function SkoraTermostat() {
  const scene = useScene();
  const { ref, W } = useStageWidth<SVGSVGElement>();
  const uid = useId().replace(/:/g, "");
  const tryb = String(useSceneValue("tryb", "skora"));
  const drink = Number(useSceneValue("picie", 1.5));
  const day = String(useSceneValue("dzien", "chlodny")) === "upal" ? "upal" : "chlodny";
  const temp = Math.round(Number(useSceneValue("temperatura", 22)));
  const tWater = useBurst(`${tryb}|${drink}|${day}|${scene.step}`, 4, scene.motion > 0 && tryb === "woda");

  let label = "";
  if (tryb === "woda") {
    const m = waterModel(drink, day);
    label = `Bilans wodny: przyjęte ${pl(m.intake, 2)} l, utracone ${pl(m.out, 2)} l na dobę, mocz ${pl(m.urine, 2)} l.`;
  } else if (tryb === "uv") label = "Naskórek w powiększeniu: fotony docierają do jąder komórek; melanina i krem z filtrem zatrzymują część promieniowania UV.";
  else if (tryb === "znamie") label = "Zasada ABCDE: typowe znamię obok znamienia z niepokojącymi cechami.";
  else label = `Przekrój skóry. Temperatura otoczenia ${temp} °C.`;

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} style={{ fontSize: F }}>
      {tryb === "woda" ? <WodaView W={W} t={tWater} uid={uid} /> : tryb === "uv" ? <UvView W={W} /> : tryb === "znamie" ? <ZnamieView W={W} uid={uid} /> : <SkinView W={W} uid={uid} />}
    </SvgStage>
  );
}
