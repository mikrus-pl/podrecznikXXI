/**
 * Co dzieje się z falą elektromagnetyczną w oku (SVG) – ciekawostka w lekcji o rodzinie fal:
 * dlaczego oko widzi tylko wąski pasek widma. Przekrój oka z boku, z lewej nadbiega fala.
 *
 * Wartość z `controls`/`state`:
 *   fala – "radio" | "podczerwien" | "swiatlo" | "nadfiolet" | "rentgen" (domyślnie "swiatlo")
 * Elementy (id → YAML `parts`): "rogowka", "soczewka", "siatkowka", "nerw", "czasteczka".
 *
 * Fizyka i biologia, których pilnujemy:
 *  - czujnikiem jest cząsteczka barwnika w komórkach siatkówki; jej zgięty element (retinal) po pochłonięciu światła
 *    widzialnego prostuje się – to uruchamia sygnał w nerwie wzrokowym;
 *  - podczerwień (bliska) dociera do siatkówki, ale nie prostuje cząsteczki – najwyżej wzmaga jej drgania (ciepło);
 *  - nadfiolet pochłaniają rogówka i soczewka, zanim dotrze do siatkówki;
 *  - promieniowanie rentgenowskie i fale radiowe przechodzą przez oko prawie bez pochłaniania.
 * Umowne: długości fal na rysunku (pokazują tylko kolejność), rozmiar cząsteczki (jest miliony razy mniejsza od oka),
 * powrót cząsteczki do zgiętego kształtu (naprawdę komórka wymienia wyprostowaną cząsteczkę na nową – trwa to minuty).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { F, FONT, MONO, useElementSize, viewWidth } from "./svg-wspolne";
import { useAnimTime } from "./krzywa-grzania-wspolne";

const H = 380;

interface Kind {
  name: string;
  sees: boolean;
  /** długość fali na rysunku (px) – tylko kolejność, nie skala */
  lambda: number;
  color: string;
  /** dokąd dociera: przez całe oko, do siatkówki albo tylko do soczewki */
  reach: "through" | "retina" | "lens";
  why: [string, string];
  molecule: string;
}

const KINDS: Record<string, Kind> = {
  radio: {
    name: "Fale radiowe",
    sees: false,
    lambda: 150,
    color: F.metal,
    reach: "through",
    why: ["przelatują przez oko i całą głowę –", "cząsteczki barwnika w ogóle ich nie zauważają"],
    molecule: "bez zmian",
  },
  podczerwien: {
    name: "Podczerwień",
    sees: false,
    lambda: 62,
    color: F.hot,
    reach: "retina",
    why: ["dociera do siatkówki, ale za słabo popycha cząsteczkę –", "ta tylko mocniej drga: to ciepło, nie obraz"],
    molecule: "tylko drga – ciepło",
  },
  swiatlo: {
    name: "Światło widzialne",
    sees: true,
    lambda: 38,
    color: F.light,
    reach: "retina",
    why: ["dociera do siatkówki i prostuje cząsteczkę barwnika –", "komórka wysyła sygnał nerwem do mózgu"],
    molecule: "prostuje się – sygnał!",
  },
  nadfiolet: {
    name: "Nadfiolet",
    sees: false,
    lambda: 24,
    color: F.violet,
    reach: "lens",
    why: ["pochłaniają go rogówka i soczewka –", "do siatkówki prawie nic nie dociera"],
    molecule: "nic do niej nie dociera",
  },
  rentgen: {
    name: "Promieniowanie rentgenowskie",
    sees: false,
    lambda: 11,
    color: "#d7dcf5",
    reach: "through",
    why: ["przenika przez oko na wylot –", "prawie nigdy nie trafia w cząsteczkę barwnika"],
    molecule: "bez zmian",
  },
};

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Łańcuch cząsteczki: `k` = 0 zgięta, 1 wyprostowana; `shake` – drgania (px). */
function chain(x: number, y: number, k: number, shake: number, t: number): [number, number][] {
  const seg = 21;
  const pts: [number, number][] = [[x, y]];
  let dir = -0.42;
  for (let i = 0; i < 6; i++) {
    // zygzak; w zgiętej cząsteczce jedno wiązanie (czwarte) skręca łańcuch w bok
    const zig = i % 2 === 0 ? 0.84 : -0.84;
    const bend = i === 3 ? (1 - k) * 1.5 : 0;
    dir += zig + bend;
    const p = pts[pts.length - 1]!;
    const jx = shake * Math.sin(t * 31 + i * 2.1);
    const jy = shake * Math.cos(t * 27 + i * 1.3);
    pts.push([p[0] + Math.cos(dir) * seg + jx, p[1] + Math.sin(dir) * seg + jy]);
    dir -= zig;
  }
  return pts;
}

export default function OkoIFale() {
  const scene = useScene();
  const id = String(useSceneValue("fala", "swiatlo"));
  const kind = KINDS[id] ?? KINDS.swiatlo!;
  const moving = scene.motion > 0;
  const t = useAnimTime(moving);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 860);
  const narrow = W < 620;

  // przekrój oka
  const R = narrow ? 92 : 112;
  const cx = narrow ? W * 0.4 : W * 0.46;
  const cy = narrow ? 176 : 214;
  const xCornea = cx - R - 20;
  const xLens = cx - R * 0.56;
  const xRetina = cx + R - 7;
  const nerve: [number, number, number, number] = [cx + R * 0.95, cy + 30, Math.min(W - 16, cx + R + (narrow ? 78 : 150)), cy + (narrow ? 62 : 78)];

  // fala: biegnie z lewej; wszystkie rodzaje z tą samą prędkością (jak w próżni)
  const xEnd = kind.reach === "through" ? W - 8 : kind.reach === "retina" ? xRetina : xLens + 6;
  const phase = (t * 110 * 2 * Math.PI) / kind.lambda;
  let d = "";
  for (let x = 10; x <= xEnd; x += 2.5) {
    // nadfiolet gaśnie między rogówką a soczewką – tam jest pochłaniany
    const fade = kind.reach === "lens" ? 1 - smooth(xCornea + 6, xLens + 6, x) : kind.reach === "retina" ? 1 - 0.75 * smooth(xRetina - 14, xRetina, x) : 1;
    const y = cy + 15 * fade * Math.sin((2 * Math.PI * (x - 10)) / kind.lambda - phase);
    d += `${d ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }

  // cząsteczka barwnika: przy świetle widzialnym co chwilę prostuje się i wraca (powrót jest umowny)
  const cycle = moving ? (t % 3) / 3 : 0.6;
  const straight = id === "swiatlo" ? smooth(0.3, 0.36, cycle) * (1 - smooth(0.92, 1, cycle)) : 0;
  const shake = id === "podczerwien" && moving ? 1.7 : 0;
  // wąsko (także w układzie „rysunek + przewodnik obok”): powiększenie w prawym dolnym rogu, pod nerwem
  const box = narrow ? { x: W - 204, y: H - 112, w: 192, h: 102 } : { x: W - 232, y: 96, w: 214, h: 150 };
  const mol = chain(box.x + (narrow ? 20 : 26), box.y + (narrow ? 68 : 104), straight, shake, t);
  const signal = id === "swiatlo" && straight > 0.5;
  const pulse = moving ? (t * 0.9) % 1 : 0.5;

  const fs = narrow ? 15.5 : 14;
  const label = (x: number, y: number, text: string, anchor: "start" | "middle" | "end" = "middle") => (
    <text x={x} y={y} textAnchor={anchor} fontFamily={MONO} fontSize={narrow ? 13 : 11.5} fill={F.dim} style={{ pointerEvents: "none" }}>
      {text}
    </text>
  );

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Przekrój oka i ${kind.name.toLowerCase()}: ${kind.sees ? "oko widzi" : "oko nie widzi"}. ${kind.why.join(" ")}`}>
      {/* werdykt i powód – zawsze u góry, żeby było wiadomo, na co patrzeć */}
      <text x={16} y={30} fontFamily={FONT} fontWeight={700} fontSize={narrow ? 19 : 18} fill={kind.sees ? F.accent : F.text}>
        {kind.name}: {kind.sees ? "oko widzi" : "oko nie widzi"}
      </text>
      <text x={16} y={narrow ? 53 : 52} fontFamily={FONT} fontSize={fs} fill={F.muted}>
        <tspan x={16}>{kind.why[0]}</tspan>
        <tspan x={16} dy={narrow ? 20 : 19}>
          {kind.why[1]}
        </tspan>
      </text>

      {/* gałka oczna */}
      <circle cx={cx} cy={cy} r={R} fill="rgba(140,160,255,0.05)" stroke={F.metal} strokeWidth={2.2} strokeOpacity={0.55} />

      <SvgPart id="siatkowka">
        <path
          d={`M${cx + R * Math.cos(-1.25) * 0.94} ${cy + R * Math.sin(-1.25) * 0.94} A${R * 0.94} ${R * 0.94} 0 0 1 ${cx + R * Math.cos(1.25) * 0.94} ${cy + R * Math.sin(1.25) * 0.94}`}
          fill="none"
          stroke={F.plus}
          strokeWidth={6}
          strokeLinecap="round"
          strokeOpacity={0.85}
        />
      </SvgPart>
      {label(cx + R * 0.52, cy - R * 0.62, "siatkówka", "end")}

      <SvgPart id="nerw">
        <line x1={nerve[0]} y1={nerve[1]} x2={nerve[2]} y2={nerve[3]} stroke={F.copper} strokeWidth={13} strokeLinecap="round" strokeOpacity={0.8} />
      </SvgPart>
      {narrow ? label(W - 12, cy + 26, "nerw wzrokowy → mózg", "end") : label(nerve[2], nerve[3] + 26, "nerw wzrokowy → mózg", "end")}
      {signal && (
        <circle cx={nerve[0] + (nerve[2] - nerve[0]) * pulse} cy={nerve[1] + (nerve[3] - nerve[1]) * pulse} r={5.5} fill={F.accent} style={{ pointerEvents: "none" }} />
      )}

      <SvgPart id="rogowka">
        <path d={`M${cx - R * 0.8} ${cy - R * 0.6} Q${xCornea - 22} ${cy} ${cx - R * 0.8} ${cy + R * 0.6}`} fill="rgba(111,205,230,0.1)" stroke={F.cold} strokeWidth={3.4} strokeLinecap="round" />
      </SvgPart>
      {label(cx - R * 0.8 - 8, cy - R * 0.6 - 12, "rogówka", "end")}

      {/* tęczówka – zostawia otwór (źrenicę) */}
      <g stroke={F.violet} strokeWidth={6} strokeLinecap="round" strokeOpacity={0.55} style={{ pointerEvents: "none" }}>
        <line x1={cx - R * 0.72} y1={cy - R * 0.52} x2={cx - R * 0.72} y2={cy - R * 0.2} />
        <line x1={cx - R * 0.72} y1={cy + R * 0.2} x2={cx - R * 0.72} y2={cy + R * 0.52} />
      </g>

      <SvgPart id="soczewka">
        <ellipse
          cx={xLens}
          cy={cy}
          rx={R * 0.16}
          ry={R * 0.4}
          fill={kind.reach === "lens" ? "rgba(160,139,255,0.42)" : "rgba(111,205,230,0.16)"}
          stroke={kind.reach === "lens" ? F.violet : F.cold}
          strokeWidth={2.4}
        />
      </SvgPart>
      {label(xLens + 4, cy + R * 0.4 + 20, "soczewka")}

      {/* fala */}
      <path d={d} fill="none" stroke={kind.color} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" style={{ pointerEvents: "none" }} />
      {kind.reach === "retina" && (
        <circle cx={xRetina} cy={cy} r={kind.sees ? 7 + 3 * Math.sin(t * 6) : 5} fill={kind.sees ? F.accent : F.hot} fillOpacity={kind.sees ? 0.95 : 0.7} style={{ pointerEvents: "none" }} />
      )}

      {/* powiększenie: cząsteczka barwnika w komórce siatkówki */}
      <SvgPart id="czasteczka">
        <rect x={box.x} y={box.y} width={box.w} height={box.h} rx={12} fill="rgba(10,9,26,0.72)" stroke={F.line} />
        <text x={box.x + 12} y={box.y + 20} fontFamily={MONO} fontSize={narrow ? 12.5 : 11} fill={F.dim}>
          {narrow ? "cząsteczka barwnika" : "cząsteczka barwnika (w powiększeniu)"}
        </text>
        <polyline points={mol.map((p) => p.join(",")).join(" ")} fill="none" stroke={signal ? F.accent : F.text} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
        {mol.map((p, i) => (
          <circle key={i} cx={p[0]} cy={p[1]} r={3.6} fill={signal ? F.accent : i === 4 && straight < 0.5 ? F.plus : F.text} />
        ))}
        <text x={box.x + box.w - 12} y={box.y + (narrow ? 42 : 44)} textAnchor="end" fontFamily={FONT} fontWeight={600} fontSize={narrow ? 14.5 : 13} fill={signal ? F.accent : F.muted}>
          {id === "swiatlo" ? (signal ? "wyprostowana – sygnał!" : "zgięta – czeka") : kind.molecule}
        </text>
      </SvgPart>
      {!narrow && (
        <line x1={xRetina + 4} y1={cy - 6} x2={box.x} y2={box.y + box.h * 0.55} stroke={F.line} strokeDasharray="3 5" style={{ pointerEvents: "none" }} />
      )}
    </SvgStage>
  );
}
