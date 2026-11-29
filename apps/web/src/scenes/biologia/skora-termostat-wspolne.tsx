/**
 * Pomocnicze rzeczy scen `biologia/skora-termostat` i `biologia/dotyk-dwa-punkty` (SVG, bez three.js):
 * szerokość rysunku zależna od proporcji płótna, płynne przejścia liczb, krótki „zryw” animacji po zmianie stanu,
 * przycisk w scenie, a także dwa widoki sceny skóry: bilans wodny („woda”) i zasada ABCDE („znamie”).
 *
 * Elementy widoków z tego pliku (id → YAML `parts`):
 *   woda:   "napoje", "pokarm", "woda-metaboliczna", "oddech", "pot", "mocz", "kal", "krew", "pragnienie", "hormon", "bilans"
 *   znamie: "znamie-typowe", "znamie-niepokojace", "asymetria", "brzegi", "kolor", "srednica", "ewolucja", "litery"
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { SvgPart, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp, lerp, mix, useStageAspect } from "./svg-wspolne";

/** wysokość rysunku w jednostkach viewBox; szerokość 600…960 zależy od proporcji płótna */
export const H = 600;
/** podstawowy napis: przy szerokości 600 jednostek na telefonie (375 px) daje ok. 13 px */
export const F = 23;
/** obwódka napisów leżących na rysunku */
export const HALO = "#141226";

/** Kolory znaczeniowe wspólne dla scen skóry i dotyku. */
export const C = {
  artery: "#e8707a", // krew utlenowana – jak w scenie transport-we-krwi
  vein: "#7d93e0", // krew odtlenowana (umownie niebieska)
  water: B.cyan, // pot i woda
  heat: B.sun, // ciepło
  nerve: "#9fb4ec", // receptory i włókna czuciowe – jak neuron czuciowy w scenie luk-odruchowy
  spike: "#ecc35a", // impuls nerwowy – jak w scenach luk-odruchowy i synapsa
  muscle: "#c9858f", // mięsień
  melanin: "#9a6a48", // melanina
  uv: B.violet, // fotony UV
  dna: "#d9d4f0",
  damage: B.pink, // uszkodzenie DNA
} as const;

/** Szerokość rysunku przy stałej wysokości `H` – telefon ≈ kwadrat (600), komputer szerzej. */
export function useStageWidth<T extends Element>() {
  const { ref, aspect } = useStageAspect<T>();
  const W = clamp(Math.round((H * aspect) / 20) * 20, 600, 960);
  return { ref, W };
}

/**
 * Płynne przejście liczby do wartości docelowej w `ms` milisekund (pętla rAF, która sama staje).
 * Przy `enabled = false` (ograniczenie ruchu) od razu zwraca cel.
 */
export function useTween(target: number, ms: number, enabled: boolean): number {
  const [v, setV] = useState(target);
  const cur = useRef(target);
  cur.current = v;
  useEffect(() => {
    if (!enabled) return;
    const start = cur.current;
    if (Math.abs(start - target) < 1e-6) return;
    let raf = 0;
    let t0 = -1;
    const tick = (now: number) => {
      if (t0 < 0) t0 = now;
      const p = Math.min(1, Math.max(0, now - t0) / ms);
      const e = p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
      setV(start + (target - start) * e);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms, enabled]);
  return enabled ? v : target;
}

/**
 * „Zryw” animacji: po każdej zmianie `key` przez `dur` sekund zwraca czas od zmiany (s), potem `null`
 * (scena w spoczynku nie zużywa procesora). Pierwsze wyświetlenie nie uruchamia ruchu.
 */
export function useBurst(key: string, dur: number, enabled: boolean): number | null {
  const [t, setT] = useState<number | null>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!enabled) {
      setT(null);
      return;
    }
    let raf = 0;
    let t0 = -1;
    const tick = (now: number) => {
      if (t0 < 0) t0 = now;
      const e = Math.max(0, now - t0) / 1000;
      if (e >= dur) {
        setT(null);
        return;
      }
      setT(e);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [key, dur, enabled]);
  return enabled ? t : null;
}

/** Liczba po polsku z przecinkiem dziesiętnym. */
export const pl = (x: number, digits = 1) => x.toFixed(digits).replace(".", ",").replace("-", "−");
/** Objętość w litrach: 0,35 → „0,35”, 1,5 → „1,5”, 2 → „2”. */
export const litry = (x: number) => String(Math.round(x * 100) / 100).replace(".", ",").replace("-", "−");

interface TxtProps {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  anchor?: "start" | "middle" | "end";
  color?: string;
  weight?: number;
  halo?: boolean;
}
/** Napis sceny (bez przechwytywania kliknięć). `halo` – ciemna obwódka, gdy napis leży na rysunku. */
export function Txt({ x, y, children, size = F, anchor = "start", color = B.text, weight, halo }: TxtProps) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize={size}
      fontWeight={weight}
      fill={color}
      fontFamily={FONT}
      pointerEvents="none"
      {...(halo ? { stroke: HALO, strokeWidth: 5, strokeLinejoin: "round" as const, paintOrder: "stroke" } : {})}
    >
      {children}
    </text>
  );
}

/** Przycisk w scenie (role="button") – wysokość co najmniej ok. 40 px na telefonie. */
export function SceneBtn({ x, y, w, h, label, onPress, on }: { x: number; y: number; w: number; h: number; label: string; onPress: () => void; on?: boolean }) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      aria-pressed={on}
      style={{ cursor: "pointer" }}
      onClick={(e) => {
        e.stopPropagation();
        onPress();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onPress();
        }
      }}
    >
      <rect x={x} y={y} width={w} height={h} rx={Math.min(h / 2, 22)} fill={B.accent} fillOpacity={on ? 0.28 : 0.12} stroke={B.accent} strokeWidth={2} />
      <text x={x + w / 2} y={y + h / 2 + F * 0.36} textAnchor="middle" fontSize={F + 1} fontWeight={700} fill={B.accent} fontFamily={FONT} pointerEvents="none">
        {label}
      </text>
    </g>
  );
}

/** Odczyt w pasku na górze: mały podpis i duża wartość. */
export function Readout({ x, label, value, color = B.text, anchor = "start", sub }: { x: number; label: string; value: string; color?: string; anchor?: "start" | "end" | "middle"; sub?: string }) {
  return (
    <g pointerEvents="none">
      <Txt x={x} y={28} anchor={anchor} color={B.muted}>
        {label}
      </Txt>
      <Txt x={x} y={66} anchor={anchor} size={36} weight={700} color={color}>
        {value}
      </Txt>
      {sub && (
        <Txt x={x} y={94} anchor={anchor} color={B.dim}>
          {sub}
        </Txt>
      )}
    </g>
  );
}

/** Szerokość pigułki: Inter ma średnio ok. 0,5 em na znak, liczymy z zapasem 0,52 em. */
const chipW = (text: string) => text.length * F * 0.52 + 40;

/** Etykieta-„pigułka” z kolorową kropką (kolor = co reaguje: naczynia, mięsień, pot…). */
export function Chip({ x, y, text, dot }: { x: number; y: number; text: string; dot: string }) {
  return (
    <g pointerEvents="none">
      <rect x={x} y={y - 20} width={chipW(text)} height={38} rx={19} fill="rgba(255,255,255,0.06)" stroke={B.line} />
      <circle cx={x + 16} cy={y - 1} r={6} fill={dot} />
      <Txt x={x + 29} y={y + 7}>
        {text}
      </Txt>
    </g>
  );
}

/** Rząd pigułek od lewej; zwraca elementy (zawija się, gdy brakuje miejsca). */
export function chipRow(items: { text: string; dot: string }[], x0: number, y: number, maxX: number) {
  const out: ReactNode[] = [];
  let x = x0;
  let yy = y;
  for (const it of items) {
    const w = chipW(it.text);
    if (x + w > maxX && x > x0) {
      x = x0;
      yy += 44;
    }
    out.push(<Chip key={it.text} x={x} y={yy} text={it.text} dot={it.dot} />);
    x += w + 8;
  }
  return out;
}

/* ═════════════════════════ widok „woda”: bilans wodny ═════════════════════════ */

/**
 * Model bilansu wodnego (litry na dobę, wartości typowe dla nastolatka – lekcja podaje łącznie ok. 2–2,5 l
 * w chłodny dzień i do 4–5 l strat w upale albo podczas treningu):
 *   przyjmowanie = napoje (suwak) + pokarm 0,7 + woda z oddychania komórkowego 0,3,
 *   utrata bez moczu: chłodny dzień – skóra 0,5, oddech 0,35, kał 0,15; upał/trening – pot 2,5, oddech 0,5, kał 0,1,
 *   nerki: mocz = przyjmowanie − pozostałe straty, ale nie mniej niż 0,5 l (trzeba usunąć mocznik).
 * Gdy wody brakuje nawet przy 0,5 l moczu, bilans jest ujemny – odwodnienie.
 */
export const WATER = {
  food: 0.7,
  metabolic: 0.3,
  minUrine: 0.5,
  day: {
    chlodny: { pot: 0.5, oddech: 0.35, kal: 0.15 },
    upal: { pot: 2.5, oddech: 0.5, kal: 0.1 },
  },
} as const;

export function waterModel(drink: number, day: "chlodny" | "upal") {
  const d = WATER.day[day];
  const intake = drink + WATER.food + WATER.metabolic;
  const other = d.pot + d.oddech + d.kal;
  const urine = Math.max(WATER.minUrine, intake - other);
  const out = other + urine;
  const balance = Math.round((intake - out) * 100) / 100;
  // stan krwi i reakcje: odwodnienie → oszczędzanie wody → norma → nadmiar wody
  const state: "odwodnienie" | "oszczedzanie" | "norma" | "nadmiar" =
    balance < -0.001 ? "odwodnienie" : urine < 1 ? "oszczedzanie" : urine <= 2 ? "norma" : "nadmiar";
  // barwa moczu: im mniej moczu (przy tej samej ilości mocznika), tym ciemniejszy
  const dark = clamp((2.5 - urine) / 2, 0, 1);
  return { intake, other, urine, out, balance, state, dark, ...d };
}

const URINE_LIGHT = "#f2eec4";
const URINE_DARK = "#d68f32";

/** Strzałka przepływu wody o grubości zależnej od objętości. */
function Flow({ x1, x2, y, v, dir, t, dashed }: { x1: number; x2: number; y: number; v: number; dir: 1 | -1; t: number | null; dashed?: boolean }) {
  const w = clamp(3 + 9 * v, 3, 30);
  const head = 10 + w * 0.6;
  const xs = dir > 0 ? x1 : x2;
  const xe = dir > 0 ? x2 : x1;
  const xb = xe - dir * head;
  // kropelki płynące wzdłuż strzałki podczas „zrywu” animacji
  const drops = t === null ? [] : [0, 0.33, 0.66].map((o) => ((t * 0.55 + o) % 1));
  return (
    <g pointerEvents="none">
      <line x1={xs} x2={xb} y1={y} y2={y} stroke={C.water} strokeWidth={w} strokeOpacity={0.55} strokeDasharray={dashed ? "8 7" : undefined} />
      <path d={`M${xb},${y - w / 2 - 7} L${xe},${y} L${xb},${y + w / 2 + 7} Z`} fill={C.water} fillOpacity={0.75} />
      {drops.map((f, i) => (
        <circle key={i} cx={lerp(xs, xb, f)} cy={y} r={Math.min(5, w / 2 + 1)} fill="#e9fbff" opacity={0.8} />
      ))}
    </g>
  );
}

/** Nerka (kształt fasoli) – środek (x, y). */
const KIDNEY = "M0,-26 C18,-26 26,-12 26,2 C26,18 16,28 2,28 C-6,28 -8,20 -6,12 C-4,6 -12,4 -12,-2 C-12,-8 -4,-10 -6,-16 C-8,-22 -6,-26 0,-26 Z";

export function WodaView({ W, t, uid }: { W: number; t: number | null; uid: string }) {
  const drink = clamp(Number(useSceneValue("picie", 1.5)), 0, 4);
  const day = String(useSceneValue("dzien", "chlodny")) === "upal" ? "upal" : "chlodny";
  const m = waterModel(drink, day);
  const cx = W / 2;
  const tw = 96; // pół szerokości tułowia
  const colL = cx - tw - 20; // prawa krawędź lewej kolumny
  const colR = cx + tw + 20;
  const deficit = m.balance < 0;
  const thirst = m.state === "odwodnienie" ? 1 : m.state === "oszczedzanie" ? 0.5 : 0;
  const hormone = m.state === "odwodnienie" || m.state === "oszczedzanie" ? 1 : m.state === "norma" ? 0.5 : 0.15;
  const urineColor = mix(URINE_LIGHT, URINE_DARK, m.dark);
  // poziom wody w tułowiu – symbol (pełny przy bilansie zero); niedobór obniża go wyraźnie
  const level = clamp(0.86 + m.balance * 0.22, 0.45, 0.9);
  const top = 236;
  const bottom = 522;
  const waterY = bottom - (bottom - top) * level;
  const normY = bottom - (bottom - top) * 0.86;
  const torso = `M${cx - 22},${top - 26} L${cx - 22},${top - 8} C${cx - 60},${top} ${cx - tw},${top + 2} ${cx - tw},${top + 40} L${cx - tw + 6},${bottom - 18} Q${cx - tw + 8},${bottom} ${cx - tw + 26},${bottom} L${cx + tw - 26},${bottom} Q${cx + tw - 8},${bottom} ${cx + tw - 6},${bottom - 18} L${cx + tw},${top + 40} C${cx + tw},${top + 2} ${cx + 60},${top} ${cx + 22},${top - 8} L${cx + 22},${top - 26} Z`;
  const headY = 160;
  const kid = { x: cx + 50, y: 444 };

  const row = (side: "L" | "R", y: number, id: string, name: string, v: number, extra?: ReactNode, dashed?: boolean) => {
    const L = side === "L";
    const xText = L ? 16 : W - 16;
    return (
      <SvgPart id={id} anchor={L ? [36, y - 30] : [W - 36, y - 30]}>
        <rect x={L ? 4 : colR - 4} y={y - 52} width={L ? colL - 4 + 6 : W - colR + 0} height={72} fill="transparent" />
        <Txt x={xText} y={y - 30} anchor={L ? "start" : "end"} color={B.muted}>
          {name}
        </Txt>
        <Txt x={xText} y={y - 6} anchor={L ? "start" : "end"} weight={700} size={F + 3}>
          {`${litry(v)} l`}
        </Txt>
        {L ? <Flow x1={16} x2={cx - tw + 4} y={y + 14} v={v} dir={1} t={t} dashed={dashed} /> : <Flow x1={cx + tw - 4} x2={W - 16} y={y + 14} v={v} dir={1} t={t} />}
        {extra}
      </SvgPart>
    );
  };

  return (
    <>
      {/* ───── pasek: przyjęte, utracone, bilans ───── */}
      <SvgPart id="bilans" anchor={[cx, 104]}>
        <rect x={4} y={2} width={W - 8} height={98} rx={16} fill={B.panel} stroke={B.line} />
        <Readout x={18} label="przyjęte" value={`${litry(m.intake)} l`} />
        <Readout x={cx} anchor="middle" label="bilans na dobę" value={deficit ? `${litry(m.balance)} l` : "0 l"} color={deficit ? B.pink : B.accent} />
        <Readout x={W - 18} anchor="end" label="utracone" value={`${litry(m.out)} l`} />
      </SvgPart>

      {/* ───── sylwetka: głowa (mózg, pragnienie) i tułów pełen wody ───── */}
      <SvgPart id="krew" anchor={[cx - 40, bottom - 40]}>
        <defs>
          <clipPath id={`${uid}-tulow`}>
            <path d={torso} />
          </clipPath>
        </defs>
        <path d={torso} fill="rgba(255,255,255,0.05)" />
        <g clipPath={`url(#${uid}-tulow)`}>
          <rect x={cx - tw - 10} y={waterY} width={tw * 2 + 20} height={bottom - waterY + 10} fill={C.water} opacity={0.2} />
          <line x1={cx - tw} x2={cx + tw} y1={waterY} y2={waterY} stroke={C.water} strokeWidth={3} opacity={0.7} />
        </g>
        {deficit && (
          <g pointerEvents="none">
            <line x1={cx - tw + 8} x2={cx + tw - 8} y1={normY} y2={normY} stroke={B.pink} strokeWidth={2} strokeDasharray="7 6" />
            <Txt x={cx - tw + 14} y={normY + (waterY - normY) / 2 + 8} weight={700} color={B.pink} halo>
              {`${litry(m.balance)} l`}
            </Txt>
          </g>
        )}
        <path d={torso} fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth={2} />
        <Txt x={cx - 14} y={top + 136} anchor="middle" color={B.text} halo>
          woda w ciele
        </Txt>
        <Txt x={cx - 14} y={top + 162} anchor="middle" color={deficit ? B.pink : B.muted} halo>
          {deficit ? "krew gęstnieje" : m.state === "oszczedzanie" ? "krew gęstsza" : "krew w normie"}
        </Txt>
      </SvgPart>

      <g pointerEvents="none">
        <ellipse cx={cx} cy={headY} rx={44} ry={50} fill="#1c1a30" stroke="rgba(255,255,255,0.28)" strokeWidth={2} />
        <path d={`M${cx - 30},${headY - 10} C${cx - 32},${headY - 40} ${cx + 32},${headY - 40} ${cx + 30},${headY - 10} C${cx + 20},${headY} ${cx - 20},${headY} ${cx - 30},${headY - 10} Z`} fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)" />
      </g>

      {/* pragnienie – ośrodek w mózgu */}
      <SvgPart id="pragnienie" anchor={[cx + 60, headY + 34]}>
        <circle cx={cx - 8} cy={headY - 14} r={7} fill={thirst > 0 ? C.water : "rgba(255,255,255,0.25)"} />
        {thirst > 0 ? (
          <g>
            <circle cx={cx + 46} cy={headY - 4} r={5} fill="rgba(111,205,230,0.14)" stroke={C.water} />
            <circle cx={cx + 58} cy={headY - 20} r={7} fill="rgba(111,205,230,0.14)" stroke={C.water} />
            <rect x={cx + 66} y={headY - 66} width={112} height={46} rx={23} fill="rgba(111,205,230,0.14)" stroke={C.water} strokeWidth={2} />
            <Txt x={cx + 122} y={headY - 35} anchor="middle" weight={700} color={C.water}>
              {thirst > 0.75 ? "Pić!" : "pić…"}
            </Txt>
          </g>
        ) : (
          <Txt x={cx + 58} y={headY - 34} color={B.dim}>
            bez pragnienia
          </Txt>
        )}
      </SvgPart>

      {/* hormon: przysadka → nerki */}
      <SvgPart id="hormon" anchor={[cx - 60, headY + 34]}>
        <circle cx={cx + 4} cy={headY + 16} r={7} fill={B.violet} opacity={0.4 + 0.6 * hormone} />
        <path
          d={`M${cx + 4},${headY + 22} C${cx + 30},${headY + 70} ${cx + tw - 8},${top + 10} ${cx + tw - 10},${top + 90} L${cx + tw - 10},${kid.y - 60} Q${cx + tw - 10},${kid.y - 30} ${kid.x + 22},${kid.y - 18}`}
          fill="none"
          stroke={B.violet}
          strokeWidth={2 + 3 * hormone}
          strokeDasharray="8 7"
          opacity={0.25 + 0.75 * hormone}
          strokeDashoffset={t === null ? 0 : -t * 30}
        />
        <Txt x={cx - 56} y={headY - 36} anchor="end" color={B.violet}>
          wazopresyna
        </Txt>
        <Txt x={cx - 56} y={headY - 8} anchor="end" weight={700}>
          {hormone >= 1 ? "dużo" : hormone >= 0.5 ? "w normie" : "mało"}
        </Txt>
      </SvgPart>

      {/* ───── przyjmowanie (lewa kolumna) ───── */}
      {row("L", 300, "napoje", "napoje", drink)}
      {row("L", 384, "pokarm", "pokarm", WATER.food)}
      {row("L", 468, "woda-metaboliczna", "z komórek", WATER.metabolic, undefined, true)}

      {/* ───── utrata (prawa kolumna) ───── */}
      {row("R", 290, "oddech", "oddech", m.oddech)}
      {row("R", 362, "pot", day === "upal" ? "pot" : "skóra", m.pot)}
      {row(
        "R",
        434,
        "mocz",
        "mocz",
        m.urine,
        <g pointerEvents="none">
          <path d={KIDNEY} transform={`translate(${kid.x} ${kid.y})`} fill="#8a5262" stroke="rgba(255,255,255,0.35)" strokeWidth={2} />
          <path d={`M${kid.x - 4},${kid.y + 26} Q${kid.x - 10},${kid.y + 40} ${kid.x - 22},${kid.y + 48}`} fill="none" stroke={urineColor} strokeWidth={3} />
          {/* pęcherz: barwa moczu zależy od zagęszczenia */}
          <ellipse cx={kid.x - 34} cy={kid.y + 56} rx={20} ry={14} fill={urineColor} opacity={0.92} stroke="rgba(255,255,255,0.4)" strokeWidth={1.5} />
        </g>,
      )}
      {row("R", 506, "kal", "kał", m.kal)}

      {/* ───── stopka: co robią nerki ───── */}
      <g pointerEvents="none">
        <Txt x={cx} y={588} anchor="middle" color={B.muted}>
          {m.state === "odwodnienie"
            ? "nerki oszczędzają, ale wody wciąż brakuje"
            : m.state === "oszczedzanie"
              ? "nerki oszczędzają wodę: mało ciemnego moczu"
              : m.state === "norma"
                ? "bilans wyrównany: mocz jasnożółty"
                : "nadmiar wody: dużo jasnego moczu"}
        </Txt>
      </g>
    </>
  );
}

/* ═════════════════════════ widok „znamie”: zasada ABCDE ═════════════════════════ */

type Cecha = "A" | "B" | "C" | "D" | "E" | "wszystkie";
const LETTERS: { k: Exclude<Cecha, "wszystkie">; id: string; title: string; lines: string[] }[] = [
  { k: "A", id: "asymetria", title: "A – asymetria", lines: ["połówki znamienia nie są", "takie same"] },
  { k: "B", id: "brzegi", title: "B – brzegi", lines: ["brzeg poszarpany", "albo rozmyty"] },
  { k: "C", id: "kolor", title: "C – kolor", lines: ["kilka odcieni: brąz,", "czerń, czerwień"] },
  { k: "D", id: "srednica", title: "D – duży rozmiar", lines: ["średnica powyżej", "5–6 mm"] },
  { k: "E", id: "ewolucja", title: "E – ewolucja", lines: ["znamię się zmienia: rośnie,", "ciemnieje, swędzi, krwawi"] },
];

const MOLE = "#4a2c20";
const MOLE_DARK = "#1c100c";
const MOLE_RED = "#9a3c48";
const MOLE_LIGHT = "#7a4e36";
const SKIN = "#b08b7e";

/** Kontur znamienia: r(θ) w milimetrach → ścieżka w jednostkach rysunku. */
function blob(cx: number, cy: number, k: number, r: (a: number) => number, n = 120) {
  let d = "";
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    const rr = r(a) * k;
    d += `${i ? "L" : "M"}${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`;
  }
  return `${d}Z`;
}

export function ZnamieView({ W, uid }: { W: number; uid: string }) {
  const scene = useScene();
  const raw = String(useSceneValue("cecha", "A"));
  const cecha: Cecha = (["A", "B", "C", "D", "E", "wszystkie"] as const).includes(raw as Cecha) ? (raw as Cecha) : "A";
  const has = (k: Exclude<Cecha, "wszystkie">) => cecha === "wszystkie" || cecha === k;
  const info = cecha === "wszystkie" ? null : LETTERS.find((l) => l.k === cecha)!;

  const K = 20; // jednostek rysunku na 1 mm (powiększenie)
  const patch = { x: 8, y: 108, w: W - 16, h: 378 };
  const cy = 252;
  const L = { x: patch.x + patch.w * 0.25 };
  const R = { x: patch.x + patch.w * 0.71 };
  const typR = 2; // typowe znamię: średnica 4 mm
  const bigR = has("D") ? 4.2 : 2.2; // niepokojące: 8,4 mm albo 4,4 mm (rozmiar zmienia tylko cecha D)
  const asym = has("A");
  const border = has("B");
  const rFun = (a: number) => {
    let r = bigR;
    if (asym) r *= 1 + 0.34 * Math.max(0, Math.cos(a - 0.5)) ** 2 - 0.12 * Math.max(0, Math.cos(a + 2.4)) ** 2;
    if (border) r *= 1 + 0.07 * Math.sin(9 * a + 0.6) + 0.045 * Math.sin(17 * a + 1.3);
    return r;
  };
  const molePath = blob(R.x, cy, K, rFun);
  // E: jak znamię wyglądało 3 miesiące temu – mniejsze i bardziej regularne
  const oldPath = blob(R.x, cy, K, (a) => bigR * 0.72 * (asym ? 1 + 0.15 * Math.max(0, Math.cos(a - 0.5)) ** 2 : 1));
  const typPath = blob(L.x, cy, K, () => typR);
  // wybranie litery z listy elementów (tryb „Odkrywaj”) przestawia znamię na tę cechę
  const sel = scene.active ?? scene.focus;
  const latest = useRef({ setValue: scene.setValue, cecha });
  latest.current = { setValue: scene.setValue, cecha };
  useEffect(() => {
    const l = LETTERS.find((x) => x.id === sel);
    const cur = latest.current.cecha;
    if (l && cur !== l.k && cur !== "wszystkie") latest.current.setValue("cecha", l.k);
  }, [sel]);
  const fillMain = has("C") ? `url(#${uid}-kolory)` : has("E") ? mix(MOLE, MOLE_DARK, 0.35) : MOLE;
  const rulerY = 392;
  const pick = (k: Cecha) => scene.setValue("cecha", k);

  return (
    <>
      <defs>
        <radialGradient id={`${uid}-kolory`} cx="0.42" cy="0.45" r="0.62">
          <stop offset="0" stopColor={MOLE_DARK} />
          <stop offset="0.35" stopColor={MOLE} />
          <stop offset="0.62" stopColor={MOLE_RED} />
          <stop offset="1" stopColor={MOLE_LIGHT} />
        </radialGradient>
        <filter id={`${uid}-rozmyj`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.6" />
        </filter>
      </defs>

      {/* ───── pasek: litera i jej znaczenie ───── */}
      <g pointerEvents="none">
        <rect x={4} y={2} width={W - 8} height={98} rx={16} fill={B.panel} stroke={B.line} />
        {info ? (
          <>
            <Txt x={20} y={40} size={30} weight={700} color={B.accent}>
              {info.title}
            </Txt>
            <Txt x={20} y={72} color={B.text}>
              {info.lines[0]}
            </Txt>
            <Txt x={20} y={96} color={B.text}>
              {info.lines[1]}
            </Txt>
          </>
        ) : (
          <>
            <Txt x={20} y={40} size={30} weight={700} color={B.accent}>
              ABCDE – wszystkie cechy naraz
            </Txt>
            <Txt x={20} y={72}>
              każda z nich to powód, żeby spokojnie
            </Txt>
            <Txt x={20} y={96}>
              pokazać znamię lekarzowi
            </Txt>
          </>
        )}
      </g>

      {/* ───── skóra w powiększeniu ───── */}
      <rect x={patch.x} y={patch.y} width={patch.w} height={patch.h} rx={22} fill={SKIN} opacity={0.55} pointerEvents="none" />
      <line x1={patch.x + patch.w * 0.48} x2={patch.x + patch.w * 0.48} y1={patch.y + 16} y2={patch.y + patch.h - 16} stroke="rgba(255,255,255,0.18)" strokeDasharray="6 8" pointerEvents="none" />

      <SvgPart id="znamie-typowe" anchor={[L.x - 3 * K, cy - 3 * K]}>
        <path d={typPath} fill={MOLE} />
        <Txt x={L.x} y={patch.y + 36} anchor="middle" color={B.text} halo>
          typowe znamię
        </Txt>
      </SvgPart>

      <SvgPart id="znamie-niepokojace" anchor={[R.x + 4.6 * K, cy + 4.2 * K]}>
        {has("E") && (
          <g pointerEvents="none">
            <path d={oldPath} fill="none" stroke={B.text} strokeWidth={2} strokeDasharray="6 6" opacity={0.8} />
          </g>
        )}
        <g filter={border ? `url(#${uid}-rozmyj)` : undefined}>
          <path d={molePath} fill={fillMain} />
        </g>
        {border && <path d={molePath} fill="none" stroke={mix(MOLE, MOLE_DARK, 0.5)} strokeWidth={2} opacity={0.6} />}
        {has("C") && (
          <g pointerEvents="none" opacity={0.9}>
            <ellipse cx={R.x + 0.9 * K} cy={cy - 0.8 * K} rx={0.8 * K} ry={0.55 * K} fill={MOLE_DARK} />
            <ellipse cx={R.x - 1.1 * K} cy={cy + 0.9 * K} rx={0.7 * K} ry={0.5 * K} fill={MOLE_RED} opacity={0.85} />
          </g>
        )}
        <Txt x={R.x} y={patch.y + 36} anchor="middle" color={B.text} halo>
          warto pokazać lekarzowi
        </Txt>
      </SvgPart>

      {/* A: osie symetrii – połówki się nie pokrywają */}
      {asym && (
        <SvgPart id="asymetria" anchor={[R.x - 4.2 * K, cy - 4.2 * K]}>
          <line x1={R.x - (bigR + 1.2) * K} x2={R.x + (bigR * 1.4 + 1) * K} y1={cy} y2={cy} stroke={B.accent} strokeWidth={2} strokeDasharray="7 6" />
          <line x1={R.x} x2={R.x} y1={cy - (bigR + 1) * K} y2={cy + (bigR * 1.3 + 0.6) * K} stroke={B.accent} strokeWidth={2} strokeDasharray="7 6" />
          {/* lustrzane odbicie górnej połówki – widać, że nie pasuje do dolnej */}
          <path d={molePath} fill="none" stroke={B.accent} strokeWidth={2} opacity={0.75} transform={`translate(0 ${2 * cy}) scale(1 -1)`} />
        </SvgPart>
      )}
      {/* B: brzeg w lupie */}
      {border && (
        <SvgPart id="brzegi" anchor={[R.x + rFun(-0.5) * K * Math.cos(-0.5) + 30, cy + rFun(-0.5) * K * Math.sin(-0.5) - 30]}>
          <circle cx={R.x + rFun(-0.5) * K * Math.cos(-0.5)} cy={cy + rFun(-0.5) * K * Math.sin(-0.5)} r={24} fill="none" stroke={B.accent} strokeWidth={2.5} />
        </SvgPart>
      )}
      {has("C") && (
        <SvgPart id="kolor" anchor={[patch.x + patch.w - 37, patch.y + 252]}>
          {[MOLE_LIGHT, MOLE, MOLE_DARK, MOLE_RED].map((c, i) => (
            <rect key={c} x={patch.x + patch.w - 54} y={patch.y + 64 + i * 40} width={34} height={30} rx={8} fill={c} stroke="rgba(255,255,255,0.4)" />
          ))}
        </SvgPart>
      )}
      {has("E") && (
        <SvgPart id="ewolucja" anchor={[R.x - 4.2 * K, cy + 4.2 * K]}>
          {/* legenda: kontur przerywany – jak było, pełny – jak jest */}
          <line x1={R.x - 110} x2={R.x - 74} y1={patch.y + patch.h - 38} y2={patch.y + patch.h - 38} stroke={B.text} strokeWidth={2} strokeDasharray="6 6" />
          <Txt x={R.x - 64} y={patch.y + patch.h - 30} halo>
            3 miesiące temu
          </Txt>
          <rect x={R.x - 110} y={patch.y + patch.h - 18} width={36} height={14} rx={7} fill={mix(MOLE, MOLE_DARK, 0.35)} />
          <Txt x={R.x - 64} y={patch.y + patch.h - 5} halo>
            teraz
          </Txt>
        </SvgPart>
      )}

      {/* D: linijka w milimetrach pod oboma znamionami */}
      <SvgPart id="srednica" anchor={[R.x - bigR * K - 28, rulerY]}>
        {[L.x, R.x].map((x0, j) => {
          const d = j === 0 ? 2 * typR : 2 * bigR;
          const left = x0 - (j === 0 ? typR : bigR) * K;
          const mm = Math.ceil(d + 0.6); // długość linijki w mm
          return (
            <g key={j} pointerEvents="none">
              <line x1={left} x2={left + mm * K} y1={rulerY} y2={rulerY} stroke="rgba(255,255,255,0.55)" strokeWidth={2} />
              {Array.from({ length: mm + 1 }, (_, i) => (
                <line key={i} x1={left + i * K} x2={left + i * K} y1={rulerY} y2={rulerY + (i % 5 === 0 ? 14 : 8)} stroke="rgba(255,255,255,0.55)" strokeWidth={1.5} />
              ))}
              {has("D") && j === 1 && <rect x={left + 6 * K - 1.5} y={rulerY - 4} width={3} height={24} fill={B.accent} />}
              <line x1={left} x2={left + d * K} y1={rulerY - 10} y2={rulerY - 10} stroke={j === 1 && has("D") ? B.accent : B.text} strokeWidth={3} />
              <Txt x={left + d * K * 0.5} y={rulerY + 40} anchor="middle" weight={700} color={j === 1 && has("D") ? B.accent : B.text} halo>
                {`${pl(d, d % 1 ? 1 : 0)} mm`}
              </Txt>
            </g>
          );
        })}
      </SvgPart>

      {/* ───── litery A–E: przyciski ───── */}
      <SvgPart id="litery" anchor={[18, 492]}>
        {(() => {
          const bw = Math.min(100, (W - 16 - 4 * 10) / 5);
          const x0 = (W - (5 * bw + 4 * 10)) / 2;
          return LETTERS.map((l, i) => {
            const on = cecha === l.k || cecha === "wszystkie";
            return (
              <SceneBtn key={l.k} x={x0 + i * (bw + 10)} y={496} w={bw} h={74} label={l.k} on={on} onPress={() => pick(cecha === l.k ? "wszystkie" : l.k)} />
            );
          });
        })()}
      </SvgPart>
    </>
  );
}

