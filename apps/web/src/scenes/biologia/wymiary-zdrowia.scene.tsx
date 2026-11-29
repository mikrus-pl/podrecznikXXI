/**
 * Trzy wymiary zdrowia (2D, SVG) – obraz z lekcji „Czym jest zdrowie?”: wymiar fizyczny, psychiczny i społeczny
 * „działają jak połączone naczynia”. Trzy naczynia połączone u dołu rurką; poziom w naczyniu pokazuje tylko
 * kierunek zmiany dobrostanu (wyżej / niżej niż zwykle), nie jest pomiarem. Wybrany nawyk albo sytuacja zmienia
 * najpierw jedno naczynie, a potem zmiana przepływa rurką do pozostałych – tylko tam, gdzie mówi o tym lekcja:
 *   przypadek – osoba z początku lekcji: bez gorączki i z dobrymi wynikami (fizyczny bez zmian), ale niepokój
 *               (psychiczny niżej) i unikanie znajomych (społeczny niżej) – brak choroby to nie pełne zdrowie;
 *   stres     – przewlekły stres: psychiczny niżej → fizyczny (bóle brzucha, bezsenność, słabsza odporność)
 *               i społeczny (mniej chęci do spotkań, jak u osoby z początku lekcji);
 *   ruch      – ruch na świeżym powietrzu: fizyczny wyżej → psychiczny (mniej hormonów stresu, lepszy nastrój)
 *               → społeczny (łatwiej o znajomości).
 * Przebieg (ok. 4 s) rusza sam po zmianie nawyku; przycisk w scenie: pauza / dalej / powtórz. Przy ograniczeniu
 * ruchu scena od razu pokazuje stan końcowy.
 *
 * Elementy (id → YAML `parts`): "fizyczny", "psychiczny", "spoleczny", "polaczenie", "nawyk".
 * Stan (`state` / `controls` / `params`):
 *   nawyk ("brak") – "brak" | "przypadek" | "stres" | "ruch",
 *   uklad ("auto") – "waski" | "szeroki" wymusza szerokość rysunku.
 * Kolory: dobrostan – spokojny niebieski, zmiana na lepsze – akcent (limonka), na gorsze – bursztyn.
 */
import { useId, useState } from "react";
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import { F, H, HALO, useSceneWidth } from "./bariery-ochronne-wspolne";
import { B, FONT, clamp } from "./svg-wspolne";
import { Guzik, STYL_GUZIKA, useNaEkranie, usePlayer } from "../fizyka/rozpad-jadra-wspolne";

type Dim = 0 | 1 | 2;
interface Effect {
  dim: Dim;
  /** +1 lepiej, −1 gorzej, 0 bez zmian (ale warto o tym powiedzieć) */
  dir: -1 | 0 | 1;
  /** etap przebiegu (0 – od razu, 1, 2 – po przepływie rurką) */
  stage: number;
  /** skąd przepływa zmiana (naczynie) */
  from?: Dim;
  text: string;
}
interface Habit {
  title: string;
  sub: string;
  /** naczynia, do których „wlewa się” nawyk (strzałka z góry) */
  pour: Dim[];
  effects: Effect[];
  /** krótki opis wymiaru, gdy nawyk go nie zmienia (widok „trzy wymiary”) */
  notes?: [string, string, string];
  summary: string;
}

const HABITS: Record<string, Habit> = {
  brak: {
    title: "Trzy wymiary zdrowia",
    sub: "według Światowej Organizacji Zdrowia (WHO)",
    pour: [],
    effects: [],
    notes: ["sprawne narządy, kondycja, regenerujący sen", "radzenie sobie z emocjami i stresem, radość", "życzliwe relacje, poczucie przynależności"],
    summary: "Zdrowie = dobrostan we wszystkich trzech.",
  },
  przypadek: {
    title: "Osoba z początku lekcji",
    sub: "bez gorączki, z wzorowymi wynikami krwi",
    pour: [],
    effects: [
      { dim: 0, dir: 0, stage: 0, text: "bez gorączki i kaszlu, dobre wyniki krwi" },
      { dim: 1, dir: -1, stage: 0, text: "ciągły niepokój, brak radości" },
      { dim: 2, dir: -1, stage: 0, text: "unika spotkań ze znajomymi" },
    ],
    summary: "Brak choroby to jeszcze nie pełne zdrowie.",
  },
  stres: {
    title: "Przewlekły stres",
    sub: "napięcie, które trwa tygodniami",
    pour: [1],
    effects: [
      { dim: 1, dir: -1, stage: 0, text: "ciągłe napięcie, gorszy nastrój" },
      { dim: 0, dir: -1, stage: 1, from: 1, text: "bóle brzucha, bezsenność, słabsza odporność" },
      { dim: 2, dir: -1, stage: 1, from: 1, text: "mniej chęci do spotkań" },
    ],
    summary: "Stres psychiczny odbija się też na ciele.",
  },
  ruch: {
    title: "Ruch na świeżym powietrzu",
    sub: "spacer, rower, pływanie, taniec",
    pour: [0],
    effects: [
      { dim: 0, dir: 1, stage: 0, text: "lepsza kondycja, więcej energii" },
      { dim: 1, dir: 1, stage: 1, from: 0, text: "mniej hormonów stresu, lepszy nastrój" },
      { dim: 2, dir: 1, stage: 2, from: 1, text: "łatwiej o nowe znajomości" },
    ],
    summary: "Ruch poprawia wszystkie trzy wymiary.",
  },
};

const NAMES = ["fizyczny", "psychiczny", "społeczny"] as const;
const IDS = ["fizyczny", "psychiczny", "spoleczny"] as const;

const C_WATER = B.cyan;
const C_UP = B.accent;
const C_DOWN = B.sun;

/** s – początek etapu */
const STAGE = [0.2, 1.4, 2.6];
/** s – czas zmiany poziomu */
const FILL = 0.9;
const DUR = 4;

const BASE = 0.55;
const AMP = 0.27;

const V_TOP = 176;
const V_BOT = 344;
const V_W = 112;
const PIPE_Y = 366;
/** wiersz „lepiej / gorzej” i opisy pod naczyniami */
const MARK_Y = 408;
const TEXT_Y = 440;

/** Prosty podział tekstu na wiersze (ok. `max` znaków w wierszu). */
function wrap(text: string, max: number): string[] {
  const out: string[] = [];
  let line = "";
  for (const w of text.split(" ")) {
    if (line && (line + " " + w).length > max) {
      out.push(line);
      line = w;
    } else line = line ? `${line} ${w}` : w;
  }
  if (line) out.push(line);
  return out;
}

function Arrow({ x1, y1, x2, y2, color, u = 1 }: { x1: number; y1: number; x2: number; y2: number; color: string; u?: number }) {
  if (u <= 0) return null;
  const x = x1 + (x2 - x1) * u;
  const y = y1 + (y2 - y1) * u;
  const a = Math.atan2(y - y1, x - x1);
  const h = 11;
  return (
    <g stroke={color} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={`M${x1} ${y1} L${x.toFixed(1)} ${y.toFixed(1)}`} />
      <path d={`M${(x - h * Math.cos(a - 0.5)).toFixed(1)} ${(y - h * Math.sin(a - 0.5)).toFixed(1)} L${x.toFixed(1)} ${y.toFixed(1)} L${(x - h * Math.cos(a + 0.5)).toFixed(1)} ${(y - h * Math.sin(a + 0.5)).toFixed(1)}`} />
    </g>
  );
}

export default function WymiaryZdrowia() {
  const uid = useId().replace(/:/g, "");
  const scene = useScene();
  const { ref, W } = useSceneWidth<SVGSVGElement>();
  const visible = useNaEkranie(ref);
  const key = String(useSceneValue("nawyk", "brak"));
  const habit = HABITS[key] ?? HABITS.brak!;
  const [replay, setReplay] = useState(0);
  const motion = scene.motion > 0;
  const player = usePlayer(`${key}|${scene.step}|${W}|${replay}`, DUR, motion && habit.effects.length > 0, visible);
  const t = player.t;

  const cx = [W / 6, W / 2, (5 * W) / 6].map(Math.round) as [number, number, number];
  const colW = W / 3 - 14;
  const maxChars = Math.floor(colW / (0.52 * (F - 1)));

  const effectOf = (d: Dim) => habit.effects.find((e) => e.dim === d);
  const progress = (e: Effect | undefined) => (e ? smooth((t - STAGE[e.stage]!) / FILL) : 0);
  const level = (d: Dim) => {
    const e = effectOf(d);
    return BASE + (e ? e.dir * AMP * progress(e) : 0);
  };
  const shown = (e: Effect | undefined) => !!e && t >= STAGE[e.stage]! - 0.05;

  /* ── przycisk ── */
  const label = player.running ? "pauza" : player.paused ? "dalej" : "powtórz";
  const onButton = () => (player.running || player.paused ? player.toggle() : setReplay((n) => n + 1));

  /* ── przepływ rurką: kropki od naczynia źródłowego do docelowego w czasie etapu ── */
  const flows = habit.effects
    .filter((e) => e.from !== undefined)
    .map((e) => {
      const t0 = STAGE[e.stage]! - 0.9;
      const u = clamp((t - t0) / 1.1, 0, 1);
      const live = t > t0 && t < STAGE[e.stage]! + 0.4;
      return { e, u, live, x0: cx[e.from!], x1: cx[e.dim], color: e.dir > 0 ? C_UP : C_DOWN };
    });

  const describe = `${habit.title}. Wymiar fizyczny, psychiczny i społeczny jako połączone naczynia. ${
    habit.effects.length
      ? habit.effects.map((e) => `${NAMES[e.dim]}: ${e.dir > 0 ? "lepiej" : e.dir < 0 ? "gorzej" : "bez zmian"} – ${e.text}`).join("; ")
      : "Wszystkie trzy na zwykłym poziomie."
  }. ${habit.summary}`;

  const vessel = (d: Dim) => {
    const x = cx[d];
    const e = effectOf(d);
    const lv = level(d);
    const yLiquid = V_BOT - lv * (V_BOT - V_TOP);
    const baseY = V_BOT - BASE * (V_BOT - V_TOP);
    const changed = !!e && e.dir !== 0 && shown(e);
    const col = e && e.dir > 0 ? C_UP : C_DOWN;
    const note = !e ? habit.notes?.[d] : undefined;
    const lines = e && shown(e) ? wrap(e.text, maxChars) : note ? wrap(note, maxChars) : [];
    const fade = e ? clamp((t - STAGE[e.stage]!) / 0.5, 0, 1) : 0;
    return (
      <SvgPart key={d} id={IDS[d]} anchor={[x + V_W / 2 + 4, V_TOP + 6]}>
        <text x={x} y={V_TOP - 16} textAnchor="middle" fontSize={F} fontWeight={700} fill={B.text} fontFamily={FONT}>
          {NAMES[d]}
        </text>
        {/* naczynie */}
        <rect x={x - V_W / 2} y={V_TOP} width={V_W} height={V_BOT - V_TOP} rx={14} fill="rgba(255,255,255,0.03)" />
        <clipPath id={`${uid}-clip-${d}`}>
          <rect x={x - V_W / 2} y={V_TOP} width={V_W} height={V_BOT - V_TOP} rx={14} />
        </clipPath>
        <g clipPath={`url(#${uid}-clip-${d})`}>
          <rect x={x - V_W / 2} y={yLiquid} width={V_W} height={V_BOT - yLiquid + 2} fill={C_WATER} fillOpacity={0.3} />
          <line x1={x - V_W / 2} x2={x + V_W / 2} y1={yLiquid} y2={yLiquid} stroke={changed ? col : C_WATER} strokeWidth={3} />
        </g>
        {/* zwykły poziom – przerywana kreska */}
        <line x1={x - V_W / 2 - 8} x2={x + V_W / 2 + 8} y1={baseY} y2={baseY} stroke={B.muted} strokeWidth={1.4} strokeDasharray="4 5" opacity={0.7} />
        <rect x={x - V_W / 2} y={V_TOP} width={V_W} height={V_BOT - V_TOP} rx={14} fill="none" stroke={B.muted} strokeWidth={2} />
        {/* zmiana słownie i opis z lekcji */}
        {e && shown(e) && (
          <g opacity={fade} fontFamily={FONT}>
            {e.dir !== 0 ? (
              <g>
                <path d={e.dir > 0 ? `M${x - 44} ${MARK_Y} l7 -12 l7 12 Z` : `M${x - 44} ${MARK_Y - 12} l7 12 l7 -12 Z`} fill={col} />
                <text x={x - 26} y={MARK_Y} fontSize={F} fontWeight={700} fill={col}>
                  {e.dir > 0 ? "lepiej" : "gorzej"}
                </text>
              </g>
            ) : (
              <text x={x} y={MARK_Y} textAnchor="middle" fontSize={F} fontWeight={700} fill={B.text}>
                w porządku
              </text>
            )}
            {lines.map((l, k) => (
              <text key={k} x={x} y={TEXT_Y + k * 27} textAnchor="middle" fontSize={F - 1} fill={B.muted}>
                {l}
              </text>
            ))}
          </g>
        )}
        {note &&
          lines.map((l, k) => (
            <text key={k} x={x} y={MARK_Y + k * 27} textAnchor="middle" fontSize={F - 1} fill={B.muted} fontFamily={FONT}>
              {l}
            </text>
          ))}
      </SvgPart>
    );
  };

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={describe}>
      <defs>
        <style>{STYL_GUZIKA}</style>
      </defs>

      {/* nawyk albo sytuacja */}
      <SvgPart id="nawyk" anchor={[Math.min(W - 180, 16 + habit.title.length * 14), 34]}>
        <text x={16} y={40} fontSize={F + 3} fontWeight={700} fill={B.text} fontFamily={FONT}>
          {habit.title}
        </text>
        <text x={16} y={72} fontSize={F - 1} fill={B.muted} fontFamily={FONT}>
          {habit.sub}
        </text>
        {habit.pour.map((d) => {
          const e = effectOf(d);
          const u = clamp((t - STAGE[0]! + 0.25) / 0.5, 0, 1);
          return <Arrow key={d} x1={cx[d]} y1={96} x2={cx[d]} y2={V_TOP - 44} color={e && e.dir > 0 ? C_UP : C_DOWN} u={u} />;
        })}
      </SvgPart>
      {motion && habit.effects.length > 0 && <Guzik x={W - 156} y={10} w={140} h={44} label={label} onClick={onButton} fs={F - 1} />}

      {/* rurka łącząca naczynia */}
      <SvgPart id="polaczenie" anchor={[(cx[0] + cx[1]) / 2, PIPE_Y + 24]}>
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={`M${cx[0]} ${V_BOT - 2} V${PIPE_Y} H${cx[2]} V${V_BOT - 2} M${cx[1]} ${V_BOT - 2} V${PIPE_Y}`} stroke={B.muted} strokeWidth={16} />
          <path d={`M${cx[0]} ${V_BOT - 2} V${PIPE_Y} H${cx[2]} V${V_BOT - 2} M${cx[1]} ${V_BOT - 2} V${PIPE_Y}`} stroke="#1e2b3d" strokeWidth={11} />
          <path d={`M${cx[0]} ${V_BOT} V${PIPE_Y} H${cx[2]} V${V_BOT} M${cx[1]} ${V_BOT} V${PIPE_Y}`} stroke={C_WATER} strokeOpacity={0.35} strokeWidth={11} />
        </g>
        {flows.map((f, k) =>
          f.live ? (
            <g key={k} fill={f.color}>
              {[0, 0.18, 0.36].map((o) => {
                const u = clamp(f.u - o, 0, 1);
                if (u <= 0 || u >= 1) return null;
                return <circle key={o} cx={f.x0 + (f.x1 - f.x0) * u} cy={PIPE_Y} r={5} />;
              })}
            </g>
          ) : null,
        )}
      </SvgPart>

      {vessel(0)}
      {vessel(1)}
      {vessel(2)}

      {/* wniosek */}
      {(habit.effects.length === 0 || t >= DUR - 0.5) && (
        <text x={W / 2} y={576} textAnchor="middle" fontSize={F} fontWeight={700} fill={B.text} fontFamily={FONT} paintOrder="stroke" stroke={HALO} strokeWidth={6} strokeLinejoin="round">
          {habit.summary}
        </text>
      )}
    </SvgStage>
  );
}
