/**
 * Rytm dobowy, światło i melatonina (2D, SVG) – biologia kl. VII, lekcja „Światło, ekrany i sen”.
 * U góry głowa z profilu: światło (słońce, ekran, ciepła lampka) trafia do oka, informacja biegnie do zegara
 * biologicznego, a ten daje (albo wstrzymuje) sygnał dla szyszynki, która wydziela melatoninę do krwi
 * (fioletowe kropki w naczyniu). Na dole doba od południa do południa: pasek „jakie światło trafia do oczu”,
 * schematyczny poziom melatoniny (bez jednostek), pasek snu do budzika o 7:00 i suwak godziny (w scenie).
 * Gdy trwa sen, ramka u góry pokazuje, co robi mózg (tylko to, co wymienia lekcja).
 *
 * Model (umowny – kierunki zmian zgodne z lekcją):
 *   zmrok 19:00, wieczorem ekran do godziny `ekranDo`, potem ciepła lampka; bez ekranu melatonina rośnie
 *   od 21:00 (przez 2 h), a ekran po 21:00 ją blokuje – zaczyna rosnąć dopiero po odłożeniu ekranu (przez 1 h).
 *   Zasypiasz, gdy melatoniny jest już połowa: 22:00 albo pół godziny po odłożeniu ekranu
 *   (ekran do 22:30 → 23:00, do 23:30 → 0:00, czyli o 1–2 h później, jak w lekcji). Budzik zawsze o 7:00.
 *   Od 5:00 melatonina powoli spada; jasne światło dzienne (odsłonięte okno o 7:00, bez niego – dopiero o 9:00)
 *   szybko ją hamuje.
 *
 * Elementy (id → YAML `parts`): "oko", "zegar", "szyszynka", "melatonina", "zrodlo-swiatla", "pasek-swiatla", "sen".
 * Stan (`controls` / `state` / `params`):
 *   godzina     (13)   – godzina na zegarze 0–24 (np. 22.5 = 22:30); ustawia ją też suwak i przycisk „Odtwórz dobę”,
 *   ekranDo     (19)   – o której wieczorem odkładasz ekran: 19 (bez ekranu wieczorem) | 21 | 22.5 | 23.5,
 *   swiatloRano (true) – rano odsłonięte okno (światło dzienne od 7:00),
 *   temperatura (false) – (opcjonalnie, liceum) na wykresie dodatkowo dobowa fala temperatury wnętrza ciała (rdzenia)
 *                         z odczytem przy kursorze: minimum 36,2 °C ok. 4:30, maksimum 37,1 °C ok. 18:00 (amplituda 0,9 °C –
 *                         w zakresie 0,5–1,0 °C z lekcji LO kl. III; wartości typowe dla osoby śpiącej nocą). Dwa łuki
 *                         kosinusa: spadek 18:00 → 4:30 (10,5 h), wzrost 4:30 → 18:00 (13,5 h). Krzywa jest typowa –
 *                         nie zależy od `ekranDo` ani `swiatloRano` (w lekcji z temperaturą tych kontrolek nie ma).
 *                         Element: "temperatura". Domyślnie wyłączone – dawny wygląd sceny.
 */
import { useEffect, useRef, useState, type PointerEvent as RPointerEvent } from "react";
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import { B, BOX, Btn, FONT, Label, N, clamp, smoothPath, type Pt } from "./mozgowie-wspolne";

const X0 = 40;
const X1 = 620;
/** t – godziny od południa (0…24) → x na osi */
const XT = (t: number) => X0 + (clamp(t, 0, 24) / 24) * (X1 - X0);
const STRIP = { y: 372, h: 32 };
const PLOT = { top: 416, base: 550 };
const SLEEP = { y: 560, h: 30 };
const AXIS_Y = 614;

const C = {
  day: B.sun,
  screen: B.cyan,
  lamp: "#e39a5a",
  dusk: "#6b6a8c",
  night: "#26254a",
  mel: B.violet,
  sleep: "#3a3970",
  vessel: "#b8606c",
} as const;

type Light = "dzien" | "ekran" | "lampka" | "ciemnosc" | "polmrok";

function model(ekranDo: number, rano: boolean) {
  const tS = ekranDo - 12; // odłożenie ekranu (godz. od południa)
  const delayed = tS > 9; // ekran po 21:00 blokuje melatoninę
  const tOn = delayed ? tS + 0.5 : 10; // zaśnięcie
  const tDay = rano ? 19 : 21; // światło dzienne rano
  const mel = (t: number) => {
    const rise = delayed ? smooth((t - tS) / 1) : smooth((t - 9) / 2);
    const fall = (1 - 0.5 * smooth((t - 17) / (tDay - 17))) * (1 - smooth(t - tDay));
    return 0.05 + 0.9 * rise * fall;
  };
  const light = (t: number): Light => {
    if (t < 7) return "dzien";
    if (t < tS) return "ekran";
    if (t < tOn) return "lampka";
    if (t < 19) return "ciemnosc";
    if (t < tDay) return "polmrok";
    return "dzien";
  };
  return { tS, tOn, tDay, mel, light, sleepH: 19 - tOn };
}

/** temperatura rdzenia (°C) w chwili t (godz. od południa): maksimum 37,1 °C o 18:00 (t = 6), minimum 36,2 °C o 4:30 (t = 16,5) */
const T_SR = 36.65;
const T_AMP = 0.45;
function tempRdzenia(t: number) {
  if (t >= 6 && t <= 16.5) return T_SR + T_AMP * Math.cos((Math.PI * (t - 6)) / 10.5);
  const u = (((t - 16.5) % 24) + 24) % 24; // 0…13,5 h od minimum
  return T_SR - T_AMP * Math.cos((Math.PI * u) / 13.5);
}
const C_TEMP = "#ee9a78";
const stopnie = (v: number) => `${v.toFixed(1).replace(".", ",")} °C`;

const clock = (h: number) => {
  const m = Math.round((((h % 24) + 24) % 24) * 4) * 15;
  const hh = Math.floor(m / 60) % 24;
  const mm = m % 60;
  return `${hh}:${String(mm).padStart(2, "0")}`;
};
const toT = (h: number) => (((h - 12) % 24) + 24) % 24;
const toH = (t: number) => (12 + t) % 24;

/* ───── głowa z profilu (twarzą w prawo) ───── */
const HEAD: Pt[] = [
  [222, 300], [230, 280], [276, 276], [288, 262], [284, 252], [296, 240], [312, 230], [292, 214], [294, 196], [286, 164], [258, 124],
  [198, 102], [132, 108], [88, 140], [70, 188], [80, 236], [108, 270], [126, 300],
];
const EYE: Pt = [276, 196];
const SCN: Pt = [226, 212];
const PIN: Pt = [150, 180];
const VESSEL = { x: 150, y0: 196, y1: 300 };

function Sun({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={30} fill={C.day} />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4;
        return <line key={i} x1={x + 40 * Math.cos(a)} y1={y + 40 * Math.sin(a)} x2={x + 54 * Math.cos(a)} y2={y + 54 * Math.sin(a)} stroke={C.day} strokeWidth={5} strokeLinecap="round" />;
      })}
    </g>
  );
}
function Lamp({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y + 6} r={34} fill={C.lamp} opacity={0.16} />
      <path d={`M${x - 30},${y - 4} L${x + 30},${y - 4} L${x + 18},${y - 38} L${x - 18},${y - 38} Z`} fill={C.lamp} opacity={0.85} />
      <circle cx={x} cy={y + 4} r={10} fill="#f3c48e" />
      <line x1={x} y1={y + 14} x2={x} y2={y + 52} stroke={B.muted} strokeWidth={4} />
      <line x1={x - 22} y1={y + 54} x2={x + 22} y2={y + 54} stroke={B.muted} strokeWidth={5} strokeLinecap="round" />
    </g>
  );
}
function Phone({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`rotate(-12 ${x} ${y})`}>
      <rect x={x - 24} y={y - 42} width={48} height={84} rx={9} fill="#1d1c2e" stroke={B.muted} strokeWidth={2} />
      <rect x={x - 19} y={y - 34} width={38} height={66} rx={4} fill={C.screen} opacity={0.9} />
      <circle cx={x + 14} cy={y - 28} r={6} fill={B.pink} />
    </g>
  );
}
function Moon({ x, y }: { x: number; y: number }) {
  return <path d={`M${x + 6},${y - 22} A22,22 0 1,0 ${x + 6},${y + 22} A17,17 0 1,1 ${x + 6},${y - 22} Z`} fill="#d9d4ef" opacity={0.85} />;
}
function Window({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 40} y={y - 44} width={80} height={88} rx={6} fill="#3a3a5a" stroke={B.muted} strokeWidth={2} />
      <path d={`M${x - 40},${y - 44} Q${x - 12},${y} ${x - 34},${y + 44} L${x - 40},${y + 44} Z M${x + 40},${y - 44} Q${x + 12},${y} ${x + 34},${y + 44} L${x + 40},${y + 44} Z`} fill="#5b4a6e" />
      <rect x={x - 46} y={y - 50} width={92} height={8} rx={4} fill={B.muted} />
    </g>
  );
}

export default function RytmDobowy() {
  const scene = useScene();
  const godzina = Number(useSceneValue<number>("godzina", 13));
  const ekranDo = clamp(Number(useSceneValue<number>("ekranDo", 19)), 19, 23.5);
  const rano = useSceneValue<boolean>("swiatloRano", true) !== false;
  const pokazTemp = useSceneValue<boolean>("temperatura", false) === true;
  const M = model(ekranDo, rano);
  const t = toT(Number.isFinite(godzina) ? godzina : 13);
  const m = M.mel(t);
  const light = M.light(t);
  const dm = M.mel(t + 0.15) - M.mel(t - 0.15);
  const blocked = light === "ekran" && t >= 9;
  const melState = blocked
    ? "zablokowana"
    : m < 0.12
      ? "niska"
      : light === "dzien" && t >= 19
        ? "spada – hamuje ją światło"
        : dm > 0.01
          ? "rośnie"
          : dm < -0.01
            ? "spada"
            : "wysoka";
  const secreting = melState === "rośnie" || melState === "wysoka";
  const asleep = light === "ciemnosc";
  const motion = scene.motion > 0;

  /* ───── suwak godziny i odtwarzanie ───── */
  const setValue = useRef(scene.setValue);
  setValue.current = scene.setValue;
  const setT = (nt: number) => {
    const v = Math.round(toH(clamp(nt, 0, 23.75)) * 4) / 4;
    if (Math.abs(v - godzina) > 1e-6) setValue.current("godzina", v);
  };
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    setPlaying(false);
    setPaused(false);
  }, [scene.step]);
  useEffect(() => {
    if (!playing) return;
    if (!motion) {
      setPlaying(false);
      return;
    }
    const id = window.setTimeout(() => {
      const nt = t + 0.125;
      if (nt >= 23.75) {
        setT(23.75);
        setPlaying(false);
      } else setT(nt);
    }, 55);
    return () => window.clearTimeout(id);
  }, [playing, t, motion]); // eslint-disable-line react-hooks/exhaustive-deps
  const press = () => {
    if (!motion) {
      setT(t >= 23.75 ? 0 : t + 1);
      return;
    }
    if (playing) {
      setPlaying(false);
      setPaused(true);
    } else {
      if (t >= 23.75) setT(0);
      setPaused(false);
      setPlaying(true);
    }
  };
  const btnLabel = playing ? "Pauza" : !motion ? "+1 godzina" : t >= 23.75 ? "Od nowa" : paused ? "Dalej" : "Odtwórz dobę";
  const drag = useRef(false);
  const fromPointer = (e: RPointerEvent<SVGElement>) => {
    const svg = (e.currentTarget as SVGElement).ownerSVGElement;
    const ctm = svg?.getScreenCTM();
    if (!svg || !ctm) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
    setT(((p.x - X0) / (X1 - X0)) * 24);
  };

  /* ───── wykres ───── */
  const yOf = (v: number) => PLOT.base - v * (PLOT.base - PLOT.top);
  const curve: Pt[] = [];
  for (let s = 0; s <= 24.001; s += 0.1) curve.push([XT(s), yOf(M.mel(s))]);
  const curveD = smoothPath(curve);
  const areaD = `${curveD} L${X1},${PLOT.base} L${X0},${PLOT.base} Z`;
  // temperatura rdzenia: 36,0 °C = podstawa wykresu, 37,3 °C = góra
  const yT = (v: number) => PLOT.base - ((v - 36) / 1.3) * (PLOT.base - PLOT.top);
  const tempPts: Pt[] = [];
  for (let s = 0; s <= 24.001; s += 0.25) tempPts.push([XT(s), yT(tempRdzenia(s))]);
  const tempD = smoothPath(tempPts);
  const tNow = tempRdzenia(t);
  const segs: { a: number; b: number; l: Light }[] = [];
  {
    const cuts = [0, 7, Math.max(7, M.tS), M.tOn, 19, M.tDay, 24];
    for (let i = 0; i < cuts.length - 1; i++) {
      const a = cuts[i]!;
      const b = cuts[i + 1]!;
      if (b - a > 1e-6) segs.push({ a, b, l: M.light((a + b) / 2) });
    }
  }
  const segColor: Record<Light, string> = { dzien: C.day, ekran: C.screen, lampka: C.lamp, ciemnosc: C.night, polmrok: C.dusk };
  const segText: Record<Light, string> = { dzien: "słońce", ekran: "ekran", lampka: "lampka", ciemnosc: "ciemność", polmrok: "półmrok" };

  /* ───── źródło światła i komunikat ───── */
  const SRC: Pt = light === "ekran" ? [392, 206] : [500, 172];
  const rayW = { dzien: 4, ekran: 4, lampka: 2.5, polmrok: 2, ciemnosc: 0 }[light];
  const rayColor = segColor[light];
  const srcName = { dzien: "światło dzienne", ekran: "ekran telefonu", lampka: "ciepła lampka", polmrok: "zasłonięte okno", ciemnosc: "ciemność" }[light];
  const signal =
    light === "dzien"
      ? t >= 19
        ? "„Rozpoczął się dzień!”"
        : "„Jest dzień”"
      : light === "ekran"
        ? "Fałszywy alarm: „wciąż jest południe!”"
        : light === "lampka"
          ? "„Zbliża się noc”"
          : light === "polmrok"
            ? "Półmrok: zegar nie dostał sygnału „dzień”"
            : "Noc – śpisz";
  const signalColor = light === "ciemnosc" ? B.text : light === "polmrok" ? B.muted : segColor[light];
  const nDots = Math.round(m * 7);
  const eyeOpen = !asleep;
  const lightToClock = light === "ciemnosc" ? 0.15 : light === "lampka" || light === "polmrok" ? 0.5 : 1;

  return (
    <SvgStage
      viewBox={`0 0 ${BOX.w} ${BOX.h}`}
      role="img"
      aria-label={`Rytm dobowy. Godzina ${clock(godzina)}. Światło: ${srcName}. Melatonina: ${melState}.${pokazTemp ? ` Temperatura rdzenia: ${stopnie(tNow)}.` : ""} Sen od ${clock(toH(M.tOn))} do 7:00, czyli ${M.sleepH} h.`}
      style={{ fontFamily: FONT }}
    >
      {/* ───── zegar i przycisk ───── */}
      <text x={20} y={62} fontSize={48} fontWeight={700} fill={B.text} fontFamily={FONT} pointerEvents="none">
        {clock(godzina)}
      </text>
      <Btn x={404} y={12} w={228} label={btnLabel} icon={playing ? "pause" : "play"} size={24} onPress={press} />

      {/* ───── głowa ───── */}
      <path d={`${smoothPath([...HEAD, HEAD[0]!])}`} fill={N.skin} stroke={N.skinEdge} strokeWidth={3} pointerEvents="none" />
      <ellipse cx={180} cy={166} rx={92} ry={56} fill={N.lobe.czolowy} opacity={0.16} stroke={N.lobe.czolowy} strokeOpacity={0.35} strokeWidth={2} pointerEvents="none" />

      {/* naczynie krwionośne z melatoniną */}
      <SvgPart id="melatonina">
        <rect x={VESSEL.x - 9} y={VESSEL.y0} width={18} height={VESSEL.y1 - VESSEL.y0} rx={9} fill={C.vessel} opacity={0.35} />
        {Array.from({ length: nDots }, (_, i) => (
          <circle key={i} cx={VESSEL.x + (i % 2 ? 3 : -3)} cy={VESSEL.y1 - 10 - i * 13} r={6} fill={C.mel} stroke={N.ink} strokeWidth={1} />
        ))}
      </SvgPart>
      <Label x={136} y={292} anchor="end" size={24} color={B.muted}>krew</Label>

      {/* sygnał: oko → zegar → szyszynka */}
      <path d={smoothPath([[EYE[0] - 8, EYE[1] + 4], [250, 206], [SCN[0] + 14, SCN[1]]])} fill="none" stroke={N.sens} strokeWidth={3.5} strokeLinecap="round" opacity={0.25 + 0.75 * lightToClock} pointerEvents="none" />
      <path
        d={smoothPath([[SCN[0] - 16, SCN[1] - 4], [190, 200], [PIN[0] + 14, PIN[1] + 4]])}
        fill="none"
        stroke={secreting ? C.mel : B.dim}
        strokeWidth={3}
        strokeDasharray="7 6"
        pointerEvents="none"
      />
      {blocked && (
        <g stroke={B.pink} strokeWidth={4} strokeLinecap="round" pointerEvents="none">
          <line x1={180} y1={186} x2={196} y2={202} />
          <line x1={196} y1={186} x2={180} y2={202} />
        </g>
      )}

      <SvgPart id="szyszynka" anchor={[106, 172]}>
        <ellipse cx={PIN[0]} cy={PIN[1]} rx={11} ry={14} fill={secreting ? C.mel : "#5d5880"} stroke={N.ink} strokeWidth={1.5} />
        <path d={`M${PIN[0] - 7},${PIN[1] - 4} h14 M${PIN[0] - 8},${PIN[1] + 4} h16`} stroke={N.ink} strokeOpacity={0.5} strokeWidth={1.5} />
      </SvgPart>
      <Label x={150} y={146} color={B.text}>szyszynka</Label>

      <SvgPart id="zegar" anchor={[226, 270]}>
        <circle cx={SCN[0]} cy={SCN[1]} r={15} fill="#e8e4f2" stroke={N.ink} strokeWidth={2} />
        {(() => {
          const ah = ((godzina % 12) / 12) * 2 * Math.PI;
          const am = ((godzina % 1) * 2 * Math.PI);
          return (
            <g stroke={N.ink} strokeLinecap="round">
              <line x1={SCN[0]} y1={SCN[1]} x2={SCN[0] + 7 * Math.sin(ah)} y2={SCN[1] - 7 * Math.cos(ah)} strokeWidth={3} />
              <line x1={SCN[0]} y1={SCN[1]} x2={SCN[0] + 11 * Math.sin(am)} y2={SCN[1] - 11 * Math.cos(am)} strokeWidth={2} />
            </g>
          );
        })()}
      </SvgPart>
      <Label x={232} y={256} color={B.text}>zegar</Label>

      <SvgPart id="oko" anchor={[318, 170]}>
        {eyeOpen ? (
          <>
            <path d={`M${EYE[0] - 14},${EYE[1]} Q${EYE[0]},${EYE[1] - 12} ${EYE[0] + 12},${EYE[1]} Q${EYE[0]},${EYE[1] + 10} ${EYE[0] - 14},${EYE[1]} Z`} fill="#e8e4f2" stroke={N.ink} strokeWidth={1.5} />
            <circle cx={EYE[0] + 2} cy={EYE[1]} r={4.5} fill={N.ink} />
          </>
        ) : (
          <path d={`M${EYE[0] - 14},${EYE[1]} Q${EYE[0]},${EYE[1] + 9} ${EYE[0] + 12},${EYE[1]}`} fill="none" stroke="#e8e4f2" strokeWidth={3} strokeLinecap="round" />
        )}
      </SvgPart>

      {/* ───── źródło światła albo „we śnie” ───── */}
      {asleep ? (
        <g pointerEvents="none">
          <Moon x={600} y={122} />
          <Label x={352} y={124} anchor="start" color={B.text} weight={700}>We śnie mózg:</Label>
          <Label x={352} y={164} anchor="start" color={B.text}>• utrwala pamięć</Label>
          <Label x={352} y={198} anchor="start" color={B.text}>• usuwa odpady</Label>
          <Label x={352} y={232} anchor="start" color={B.text}>• regeneruje ciało</Label>
          <Label x={352} y={266} anchor="start" size={22} color={B.muted}>(wzrost, odporność)</Label>
        </g>
      ) : (
        <SvgPart id="zrodlo-swiatla" anchor={light === "ekran" ? [432, 150] : [566, 116]}>
          {rayW > 0 &&
            [-14, 0, 14].map((o) => (
              <line key={o} x1={SRC[0] - 40} y1={SRC[1] + o} x2={EYE[0] + 16} y2={EYE[1] + o * 0.15} stroke={rayColor} strokeWidth={rayW} strokeLinecap="round" opacity={0.75} />
            ))}
          {light === "dzien" && <Sun x={SRC[0]} y={SRC[1]} />}
          {light === "lampka" && <Lamp x={SRC[0]} y={SRC[1]} />}
          {light === "ekran" && <Phone x={SRC[0]} y={SRC[1]} />}
          {light === "polmrok" && <Window x={SRC[0]} y={SRC[1]} />}
          <Label x={light === "ekran" ? 520 : 500} y={light === "ekran" ? 206 : 264} color={B.text} anchor="middle">
            {srcName}
          </Label>
          {light === "ekran" && (
            <Label x={520} y={238} color={B.pink} size={22} anchor="middle">
              + powiadomienia
            </Label>
          )}
        </SvgPart>
      )}

      {/* ───── komunikat ───── */}
      <Label x={20} y={327} anchor="start" color={signalColor} weight={700}>
        {signal}
      </Label>
      <Label x={20} y={355} anchor="start" size={24} color={C.mel}>
        {`melatonina we krwi: ${melState}`}
      </Label>

      {/* ───── doba ───── */}
      <rect x={XT(7)} y={STRIP.y - 4} width={XT(19) - XT(7)} height={AXIS_Y - STRIP.y + 4} fill="#14143a" opacity={0.7} pointerEvents="none" />
      <SvgPart id="pasek-swiatla" anchor={[XT(M.tS) + 4, STRIP.y - 2]}>
        {segs.map((s, i) => {
          const w = XT(s.b) - XT(s.a);
          return (
            <g key={i}>
              <rect x={XT(s.a)} y={STRIP.y} width={w} height={STRIP.h} fill={segColor[s.l]} opacity={s.l === "ciemnosc" ? 1 : 0.85} />
              {w > segText[s.l].length * 12 + 10 && (
                <Label x={XT(s.a) + w / 2} y={STRIP.y + 23} size={22} color={s.l === "ciemnosc" || s.l === "polmrok" ? B.muted : N.ink} weight={600}>
                  {segText[s.l]}
                </Label>
              )}
            </g>
          );
        })}
      </SvgPart>

      <SvgPart id="melatonina" anchor={[XT(15), PLOT.top - 2]}>
        <path d={areaD} fill={C.mel} opacity={0.18} />
        <path d={curveD} fill="none" stroke={C.mel} strokeWidth={4} strokeLinejoin="round" />
      </SvgPart>
      <Label x={X0 + 6} y={PLOT.top + 26} anchor="start" color={C.mel} weight={700}>melatonina</Label>
      {pokazTemp && (
        <SvgPart id="temperatura" anchor={[XT(6), yT(37.1) - 4]}>
          <path d={tempD} fill="none" stroke={C_TEMP} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" />
          {Math.abs(t - 6) > 1.5 && <Label x={XT(6)} y={yT(37.1) + 30} size={22} color={C_TEMP} weight={700}>max 37,1 °C</Label>}
          {Math.abs(t - 16.5) > 1.5 && <Label x={XT(16.5)} y={yT(36.2) - 14} size={22} color={C_TEMP} weight={700}>min 36,2 °C</Label>}
          <Label x={X0 + 6} y={PLOT.base - 24} anchor="start" size={22} color={C_TEMP} weight={700}>temperatura rdzenia</Label>
        </SvgPart>
      )}

      <SvgPart id="sen" anchor={[XT(M.tOn) - 2, SLEEP.y + SLEEP.h / 2]}>
        <rect x={XT(M.tOn)} y={SLEEP.y} width={XT(19) - XT(M.tOn)} height={SLEEP.h} rx={SLEEP.h / 2} fill={C.sleep} stroke={C.mel} strokeWidth={1.5} />
        <Label x={(XT(M.tOn) + XT(19)) / 2} y={SLEEP.y + 23} color={B.text} weight={700} size={23}>
          {`sen ${M.sleepH} h`}
        </Label>
      </SvgPart>
      <Label x={XT(19) + 8} y={SLEEP.y + 23} anchor="start" size={22} color={B.muted}>budzik</Label>

      {/* oś i suwak godziny */}
      <g
        role="slider"
        tabIndex={0}
        aria-label="Godzina"
        aria-valuemin={0}
        aria-valuemax={24}
        aria-valuenow={godzina}
        aria-valuetext={clock(godzina)}
        style={{ cursor: "pointer", touchAction: "none" }}
        onKeyDown={(e) => {
          const step = e.key === "PageUp" || e.key === "PageDown" ? 1 : 0.25;
          if (e.key === "ArrowRight" || e.key === "ArrowUp" || e.key === "PageUp") setT(t + step);
          else if (e.key === "ArrowLeft" || e.key === "ArrowDown" || e.key === "PageDown") setT(t - step);
          else return;
          e.preventDefault();
          setPlaying(false);
          setPaused(false);
        }}
        onPointerDown={(e) => {
          drag.current = true;
          (e.currentTarget as SVGElement).setPointerCapture?.(e.pointerId);
          setPlaying(false);
          setPaused(false);
          fromPointer(e);
          e.stopPropagation();
        }}
        onPointerMove={(e) => {
          if (drag.current) fromPointer(e);
        }}
        onPointerUp={() => {
          drag.current = false;
        }}
        onPointerCancel={() => {
          drag.current = false;
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <rect x={X0 - 24} y={AXIS_Y - 26} width={X1 - X0 + 48} height={BOX.h - AXIS_Y + 26} fill="transparent" />
        <line x1={X0} x2={X1} y1={AXIS_Y} y2={AXIS_Y} stroke={B.line} strokeWidth={8} strokeLinecap="round" />
        {Array.from({ length: 9 }, (_, k) => (
          <g key={k} pointerEvents="none">
            <line x1={XT(3 * k)} x2={XT(3 * k)} y1={AXIS_Y - 9} y2={AXIS_Y + 9} stroke={B.muted} strokeWidth={2} />
            <Label x={XT(3 * k)} y={AXIS_Y + 34} color={B.muted}>
              {String(toH(3 * k))}
            </Label>
          </g>
        ))}
      </g>
      <g pointerEvents="none">
        <line x1={XT(t)} x2={XT(t)} y1={STRIP.y - 6} y2={AXIS_Y} stroke={B.accent} strokeWidth={2.5} />
        <circle cx={XT(t)} cy={yOf(m)} r={7} fill={C.mel} stroke={B.accent} strokeWidth={2.5} />
        {pokazTemp && (
          <>
            <circle cx={XT(t)} cy={yT(tNow)} r={7} fill={C_TEMP} stroke={B.accent} strokeWidth={2.5} />
            {/* odczyt obok kropki: po prawej, a przy prawym brzegu – po lewej */}
            <rect x={XT(t) > X1 - 110 ? XT(t) - 108 : XT(t) + 10} y={yT(tNow) - 7} width={98} height={30} rx={8} fill="#14143a" opacity={0.85} />
            <Label x={XT(t) > X1 - 110 ? XT(t) - 59 : XT(t) + 59} y={yT(tNow) + 16} size={22} color={C_TEMP} weight={700}>
              {stopnie(tNow)}
            </Label>
          </>
        )}
        <circle cx={XT(t)} cy={AXIS_Y} r={14} fill={B.accent} stroke={N.ink} strokeWidth={2} />
      </g>
    </SvgStage>
  );
}
