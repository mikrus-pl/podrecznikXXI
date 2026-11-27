/**
 * Widok przez okular mikroskopu (2D, SVG): komórki nabłonka z jamy ustnej w polu widzenia.
 * Uczeń zmienia obiektyw (4×, 10×, 40× przy okularze 10×), kręci śrubą (ostrość) i barwi preparat.
 * Elementy (id → YAML `parts`): blona, cytozol, jadro, pecherzyk (pęcherzyk powietrza — częsty „fałszywy trop”).
 * Stan (`state` / `controls`):
 *   obiektyw  (10)    — 4 | 10 | 40,
 *   ostrosc   (30)    — 0…100, obraz ostry przy ok. 62,
 *   barwienie (false) — preparat wybarwiony błękitem metylenowym.
 * Wielkości są realistyczne: pole widzenia ok. 4,5 mm / 1,8 mm / 0,45 mm, komórka nabłonka ok. 50–70 µm.
 */
import { useId, useMemo } from "react";
import { SvgPart, SvgStage, seeded, useSceneValue } from "../kit";

const CX = 285;
const CY = 270;
const R = 240;
const SHARP = 62;

/** średnica pola widzenia w µm dla okularu 10× o numerze pola 18 mm */
const FOV: Record<number, number> = { 4: 4500, 10: 1800, 40: 450 };

interface Cell {
  x: number;
  y: number;
  pts: [number, number][];
  nx: number;
  ny: number;
  nr: number;
  rot: number;
  fold: [number, number][];
}

function makeCell(rnd: () => number, x: number, y: number, size: number): Cell {
  const n = 9;
  const pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + rnd() * 0.3;
    const r = size * (0.78 + rnd() * 0.32);
    pts.push([Math.cos(a) * r, Math.sin(a) * r * (0.8 + rnd() * 0.2)]);
  }
  const fa = rnd() * Math.PI;
  const fold: [number, number][] = [
    [Math.cos(fa) * size * 0.7, Math.sin(fa) * size * 0.5],
    [Math.cos(fa + 0.4) * size * 0.1, Math.sin(fa + 0.6) * size * 0.25],
    [-Math.cos(fa) * size * 0.55, -Math.sin(fa) * size * 0.45],
  ];
  return { x, y, pts, nx: (rnd() - 0.5) * size * 0.25, ny: (rnd() - 0.5) * size * 0.25, nr: 4 + rnd() * 1.5, rot: rnd() * 180, fold };
}

function useSpecimen() {
  return useMemo(() => {
    const rnd = seeded(19);
    const cells: Cell[] = [];
    // komórka „główna” w środku pola i jej sąsiadki
    cells.push(makeCell(rnd, 0, 0, 36));
    const clumps: [number, number, number][] = [
      [0, 0, 7],
      [-420, -260, 9],
      [380, 220, 8],
      [520, -380, 6],
      [-650, 420, 7],
      [-180, 640, 5],
      [800, 120, 6],
      [-900, -120, 6],
      [150, -820, 5],
    ];
    for (const [cx, cy, count] of clumps) {
      for (let i = 0; i < count; i++) {
        const a = rnd() * Math.PI * 2;
        const d = 55 + rnd() * 110;
        const x = cx + Math.cos(a) * d;
        const y = cy + Math.sin(a) * d;
        if (Math.hypot(x, y) < 80 || Math.hypot(x - BUBBLE.x, y - BUBBLE.y) < 60) continue;
        cells.push(makeCell(rnd, x, y, 24 + rnd() * 10));
      }
    }
    const debris = Array.from({ length: 140 }, () => ({ x: (rnd() - 0.5) * 2600, y: (rnd() - 0.5) * 2600, r: 1.5 + rnd() * 3 }));
    return { cells, debris };
  }, []);
}

const BUBBLE = { x: -128, y: 92, r: 30 };

export default function PoleWidzenia() {
  const uid = useId().replace(/:/g, "");
  const objective = Number(useSceneValue<number>("obiektyw", 10));
  const focus = Number(useSceneValue<number>("ostrosc", 30));
  const stained = !!useSceneValue("barwienie", false);
  const { cells, debris } = useSpecimen();
  const fov = FOV[objective] ?? 1800;
  const k = (2 * R) / fov; // piksele na mikrometr
  const blur = Math.abs(focus - SHARP) * (objective === 40 ? 0.22 : 0.16);
  const sx = (x: number) => CX + x * k;
  const sy = (y: number) => CY + y * k;
  const poly = (c: Cell) => c.pts.map(([x, y]) => `${sx(c.x + x).toFixed(1)},${sy(c.y + y).toFixed(1)}`).join(" ");
  const fold = (c: Cell) =>
    `M${sx(c.x + c.fold[0]![0])},${sy(c.y + c.fold[0]![1])} Q${sx(c.x + c.fold[1]![0])},${sy(c.y + c.fold[1]![1])} ${sx(c.x + c.fold[2]![0])},${sy(c.y + c.fold[2]![1])}`;

  const fill = stained ? "rgba(120, 150, 255, 0.32)" : "rgba(255, 255, 255, 0.18)";
  const stroke = stained ? "#5b78e6" : "rgba(120, 135, 170, 0.55)";
  const nucleus = stained ? "#2b3aa8" : "rgba(140, 150, 185, 0.5)";
  const fl = blur > 0.05 ? `url(#${uid}-blur)` : undefined;
  const clip = `url(#${uid}-clip)`;
  const main = cells[0]!;
  const sw = Math.max(0.6, Math.min(2.2, k * 1.4));
  const scaleUm = objective === 40 ? 50 : objective === 10 ? 200 : 500;

  return (
    <SvgStage viewBox="0 0 900 540" role="img" aria-label={`Widok przez mikroskop: powiększenie ${10 * objective} razy`}>
      <defs>
        <radialGradient id={`${uid}-light`} cx="50%" cy="48%" r="55%">
          <stop offset="0" stopColor={stained ? "#f3f6ff" : "#fbfcff"} />
          <stop offset="0.75" stopColor={stained ? "#e3e9fb" : "#eef1f8"} />
          <stop offset="1" stopColor="#b9c2d8" />
        </radialGradient>
        <clipPath id={`${uid}-clip`}>
          <circle cx={CX} cy={CY} r={R} />
        </clipPath>
        <filter id={`${uid}-blur`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation={blur} />
        </filter>
      </defs>

      {/* pole widzenia — jasne koło światła */}
      <circle cx={CX} cy={CY} r={R + 10} fill="#02020a" />
      <circle cx={CX} cy={CY} r={R} fill={`url(#${uid}-light)`} />

      <g clipPath={clip}>
        <g filter={fl}>
          {debris.map((d, i) => (
            <circle key={i} cx={sx(d.x)} cy={sy(d.y)} r={Math.max(0.6, d.r * k)} fill={stained ? "rgba(60, 80, 190, 0.45)" : "rgba(110, 120, 150, 0.35)"} />
          ))}
          {cells.slice(1).map((c, i) => (
            <g key={i}>
              <polygon points={poly(c)} fill={fill} stroke={stroke} strokeWidth={sw} strokeLinejoin="round" />
              {k > 0.2 && <path d={fold(c)} fill="none" stroke={stroke} strokeWidth={sw * 0.6} opacity={0.5} />}
              <ellipse cx={sx(c.x + c.nx)} cy={sy(c.y + c.ny)} rx={Math.max(0.8, c.nr * k)} ry={Math.max(0.7, c.nr * 0.8 * k)} fill={nucleus} />
            </g>
          ))}
        </g>
      </g>

      {/* komórka w środku pola — jej elementy można klikać */}
      <SvgPart id="cytozol" anchor={[sx(main.x - 14), sy(main.y + 12) + 22]}>
        <polygon points={poly(main)} fill={fill} clipPath={clip} filter={fl} />
        {k > 0.2 && <path d={fold(main)} fill="none" stroke={stroke} strokeWidth={sw * 0.6} opacity={0.5} clipPath={clip} filter={fl} />}
      </SvgPart>
      <SvgPart id="blona" anchor={[sx(main.x + main.pts[1]![0]) + 26, sy(main.y + main.pts[1]![1]) + 8]}>
        <polygon points={poly(main)} fill="none" stroke={stroke} strokeWidth={sw * 1.4} strokeLinejoin="round" clipPath={clip} filter={fl} />
      </SvgPart>
      <SvgPart id="jadro" anchor={[sx(main.x + main.nx) + 6, sy(main.y + main.ny) - 30]}>
        <ellipse
          cx={sx(main.x + main.nx)}
          cy={sy(main.y + main.ny)}
          rx={Math.max(0.8, main.nr * k)}
          ry={Math.max(0.7, main.nr * 0.8 * k)}
          fill={nucleus}
          clipPath={clip}
          filter={fl}
        />
      </SvgPart>
      <SvgPart id="pecherzyk" anchor={[sx(BUBBLE.x) - 30, sy(BUBBLE.y) + 34]}>
        <circle cx={sx(BUBBLE.x)} cy={sy(BUBBLE.y)} r={BUBBLE.r * k} fill="rgba(255,255,255,0.75)" stroke="#2a2f45" strokeWidth={Math.max(1.2, BUBBLE.r * k * 0.28)} clipPath={clip} filter={fl} />
        <circle cx={sx(BUBBLE.x) - BUBBLE.r * k * 0.25} cy={sy(BUBBLE.y) - BUBBLE.r * k * 0.25} r={BUBBLE.r * k * 0.18} fill="#ffffff" clipPath={clip} filter={fl} />
      </SvgPart>

      {/* winieta i obręcz okularu */}
      <circle cx={CX} cy={CY} r={R} fill="none" stroke="rgba(0,0,0,0.35)" strokeWidth={18} />
      <circle cx={CX} cy={CY} r={R + 6} fill="none" stroke="#2f3448" strokeWidth={6} />

      {/* opis powiększenia i podziałka */}
      <g fontFamily="var(--font-body, sans-serif)" fill="#eafff6">
        <text x={585} y={110} fontSize={15} opacity={0.7}>
          powiększenie
        </text>
        <text x={585} y={148} fontSize={30} fontWeight={700}>
          10× · {objective}× = <tspan fill="#c6ff3d">{10 * objective}×</tspan>
        </text>
        <text x={585} y={200} fontSize={15} opacity={0.7}>
          średnica pola widzenia
        </text>
        <text x={585} y={230} fontSize={22} fontWeight={600}>
          ok. {(fov / 1000).toLocaleString("pl-PL")} mm
        </text>
        <text x={585} y={282} fontSize={15} opacity={0.7}>
          podziałka
        </text>
        <rect x={585} y={296} width={scaleUm * k} height={6} rx={3} fill="#2ee59d" />
        <text x={585} y={326} fontSize={15}>
          {scaleUm} µm = {(scaleUm / 1000).toLocaleString("pl-PL")} mm
        </text>
        <text x={585} y={378} fontSize={15} opacity={0.7}>
          ostrość
        </text>
        <text x={585} y={404} fontSize={20} fontWeight={600} fill={blur < 1 ? "#2ee59d" : "#ffcc33"}>
          {blur < 1 ? "obraz ostry" : blur < 4 ? "prawie ostro…" : "obraz rozmyty"}
        </text>
      </g>
    </SvgStage>
  );
}
