/**
 * Camera obscura (SVG): świeczka przed pudełkiem z otworkiem i matówką. Widok z boku plus okienko
 * „obraz na matówce” (widok matówki od tyłu, tak jak ogląda ją uczeń).
 *
 * Model (wszystko liczone z prostoliniowego biegu promieni, w centymetrach):
 *   - pudełko ma długość L = 15 cm (otworek → matówka) i wysokość 14 cm,
 *   - świeczka z płomieniem ma 10 cm (od podstawy do czubka płomienia), jej środek leży na osi otworka,
 *   - wysokość obrazu = 10 cm · L / d (d – odległość świeczki od otworka): przy d = 40 cm → 3,75 cm,
 *     przy d = 20 cm → 7,5 cm (dwa razy więcej),
 *   - promienie z jednego punktu płomienia przechodzą przez cały otworek i dają na matówce plamkę
 *     o średnicy D · (d + L) / d (D – średnica otworka); obraz to nakładające się plamki wszystkich punktów,
 *     dlatego duży otworek rozmywa obraz,
 *   - przez otworek wpada światło proporcjonalne do jego pola, czyli do D² (otworek 2 mm – 4 razy więcej
 *     niż 1 mm); jasność obrazu w okienku rośnie z D (skala jasności umowna),
 *   - kilka otworków (co 2 cm) – każdy rysuje własny odwrócony obraz, przesunięty o 2 cm · (d + L) / d.
 *
 * Elementy (id → YAML `parts`): "swieczka", "otworek", "matowka", "pudelko", "promienie", "obraz".
 * Stan (`params` / `controls` / `state`):
 *   odleglosc (cm, 15–50, 40), otworek (mm, 1–20, 1), otworki (1 | 2 | 3, 1),
 *   promienie (bool, true), pokaz ("oba" | "gora" | "dol" – które promienie rysować, "oba").
 * Świeczkę można przeciągać (odległość od otworka).
 */
import {
  useRef,
  type MouseEvent as RMouseEvent,
  type PointerEvent as RPointerEvent,
} from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import {
  F,
  FONT,
  clamp,
  liczba,
  svgPoint,
  useElementSize,
  viewWidth,
} from "./svg-wspolne";

const H = 440;
const L = 15; // cm: otworek → matówka
const BOX = 7; // cm: połowa wysokości pudełka
const HC = 10; // cm: świeczka z płomieniem
const SEP = 2; // cm: odstęp otworków (obok siebie, w poziomie – na widoku z boku pokrywają się)
const D_MAX = 50;
const BASE = "#b79bf0"; // promienie z podstawy świeczki (F.violet, trochę jaśniej na ciemnym tle)

type Pt = { x: number; y: number };

/** Kształt świeczki w cm (układ: y w górę, 0 = oś otworka); punkty [x, y]. */
const WAX: [number, number][] = [
  [-0.8, -5],
  [0.8, -5],
  [0.8, 2.4],
  [-0.8, 2.4],
];
/** płomień: kropla od 2,6 do 5 cm */
const flamePath = (tx: (x: number, y: number) => string) =>
  `M${tx(0, 5)} C${tx(0.55, 4.1)} ${tx(0.85, 3.2)} ${tx(0, 2.6)} C${tx(-0.85, 3.2)} ${tx(-0.55, 4.1)} ${tx(0, 5)} Z`;

export default function CameraObscura() {
  const scene = useScene();
  const d = clamp(Number(useSceneValue("odleglosc", 40)), 15, D_MAX);
  const Dmm = clamp(Number(useSceneValue("otworek", 1)), 1, 20);
  const n = clamp(Math.round(Number(useSceneValue("otworki", 1)) || 1), 1, 3);
  const rays = !!useSceneValue("promienie", true);
  const pokaz = String(useSceneValue("pokaz", "oba"));
  const [ref, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 420, 880, 780);
  const wide = W >= 660;

  const D = Dmm / 10; // cm
  // położenia otworków w poziomie (w poprzek rysunku z boku)
  const holes = n === 1 ? [0] : n === 2 ? [SEP / 2, -SEP / 2] : [SEP, 0, -SEP];
  const m = L / d; // powiększenie
  const blur = (D * (d + L)) / d; // cm: plamka z jednego punktu
  const imgH = HC * m;
  const rel = Dmm * Dmm;

  /* ── układ: widok z boku ── */
  const side = wide
    ? { x0: 20, x1: W - 250, y0: 70, y1: 330 }
    : { x0: 14, x1: W - 14, y0: 70, y1: 232 };
  const spanCm = D_MAX + 2 + L + 1.5;
  const k = Math.min(
    (side.x1 - side.x0) / spanCm,
    (side.y1 - side.y0) / (2 * BOX + 3),
  );
  const ox = side.x1 - (L + 1) * k; // x otworka
  const oy = (side.y0 + side.y1) / 2;
  const X = (cm: number) => ox + cm * k;
  const Y = (cm: number) => oy - cm * k;
  const tx = (x: number, y: number) => `${X(x - d)},${Y(y)}`;

  /* ── okienko matówki ── */
  const ins = wide
    ? { cx: W - 125, cy: 210, half: 100 }
    : { cx: W - 82 - 14, cy: 338, half: 82 };
  const ki = ins.half / BOX;
  const IX = (cm: number) => ins.cx + cm * ki;
  const IY = (cm: number) => ins.cy - cm * ki;

  // obraz przez otworek przesunięty w poziomie o h: punkt (x, y) → (h(1 + m) − x·m, −y·m) – odwrócony
  const imgTx = (h: number, dx: number, dy: number) => (x: number, y: number) =>
    `${IX(h * (1 + m) - x * m + dx)},${IY(-y * m + dy)}`;
  const offsets: Pt[] = (() => {
    const px = blur * ki;
    const N = px < 1.5 ? 1 : Math.min(40, Math.max(7, Math.round(px * 0.9)));
    if (N === 1) return [{ x: 0, y: 0 }];
    const out: Pt[] = [];
    for (let i = 0; i < N; i++) {
      const r = (blur / 2) * Math.sqrt((i + 0.5) / N);
      const a = i * 2.39996;
      out.push({ x: r * Math.cos(a), y: r * Math.sin(a) });
    }
    return out;
  })();
  const bright = 0.4 + (0.6 * Math.log(rel)) / Math.log(400);
  const alpha = 1 - Math.pow(1 - bright, 1 / offsets.length);

  const ratio = blur / imgH;
  const ostrosc =
    ratio < 0.05
      ? "ostry"
      : ratio < 0.2
        ? "lekko rozmyty"
        : ratio < 0.6
          ? "rozmazany"
          : "prawie sama jasna plama";
  const jasnosc =
    Dmm < 2
      ? "ciemny"
      : Dmm < 5
        ? "średnio jasny"
        : Dmm < 10
          ? "jasny"
          : "bardzo jasny";

  /* ── promienie ── */
  const top: Pt = { x: -d, y: 5 };
  const bot: Pt = { x: -d, y: -5 };
  /** koniec promienia z punktu p przez (0, y0) – na matówce albo na ściance pudełka */
  const endOf = (p: Pt, y0: number): Pt => {
    const s = (y0 - p.y) / -p.x;
    const y = y0 + s * L;
    if (y > BOX) return { x: (BOX - y0) / s, y: BOX };
    if (y < -BOX) return { x: (-BOX - y0) / s, y: -BOX };
    return { x: L, y };
  };
  const beam = (p: Pt, h: number, col: string, key: string) => {
    const a = h + D / 2;
    const b = h - D / 2;
    const ea = endOf(p, a);
    const eb = endOf(p, b);
    return (
      <g key={key}>
        <path
          d={`M${X(p.x)},${Y(p.y)} L${X(0)},${Y(a)} L${X(0)},${Y(b)} Z`}
          fill={col}
          fillOpacity={0.1}
        />
        <path
          d={`M${X(0)},${Y(a)} L${X(ea.x)},${Y(ea.y)} L${X(eb.x)},${Y(eb.y)} L${X(0)},${Y(b)} Z`}
          fill={col}
          fillOpacity={0.32}
        />
        <line
          x1={X(p.x)}
          y1={Y(p.y)}
          x2={X(ea.x)}
          y2={Y(ea.y)}
          stroke={col}
          strokeWidth={1.3}
        />
        {D * k > 2.5 && (
          <line
            x1={X(p.x)}
            y1={Y(p.y)}
            x2={X(eb.x)}
            y2={Y(eb.y)}
            stroke={col}
            strokeWidth={1.3}
          />
        )}
        {ea.x >= L - 1e-6 && eb.x >= L - 1e-6 && (
          <line
            x1={X(L)}
            y1={Y(ea.y)}
            x2={X(L)}
            y2={Math.max(Y(eb.y), Y(ea.y) + 3)}
            stroke={col}
            strokeWidth={5}
            strokeLinecap="round"
          />
        )}
      </g>
    );
  };

  const svgRef = useRef<SVGSVGElement | null>(null);
  const moved = useRef(false);

  const holeGap = Math.max(2.5, D * k);
  const frontSegs: [number, number][] = [];
  {
    // przednia ścianka z otworkami (od góry)
    let yTop = BOX;
    [0].forEach((h) => {
      const gTop = h + holeGap / k / 2;
      frontSegs.push([yTop, gTop]);
      yTop = h - holeGap / k / 2;
    });
    frontSegs.push([yTop, -BOX]);
  }

  const readY = wide ? 372 : 398;
  return (
    <SvgStage
      ref={ref}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Camera obscura: obraz ${liczba(imgH, 2)} cm, ${ostrosc}`}
    >
      <defs>
        <filter id="co-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation={Math.max(0.5, blur * ki * 0.12)} />
        </filter>
        <clipPath id="co-screen">
          <rect
            x={IX(-BOX)}
            y={IY(BOX)}
            width={2 * BOX * ki}
            height={2 * BOX * ki}
          />
        </clipPath>
      </defs>

      {/* oś */}
      <line
        x1={X(-D_MAX - 1)}
        y1={oy}
        x2={X(L)}
        y2={oy}
        stroke={F.line}
        strokeDasharray="4 6"
      />

      {/* świeczka */}
      <SvgPart id="swieczka" anchor={[X(-d), Y(5) - 26]}>
        <g
          style={{ cursor: "grab", touchAction: "none" }}
          onPointerDown={(e) => {
            svgRef.current = (e.currentTarget as SVGGElement).ownerSVGElement;
            moved.current = false;
            (e.currentTarget as SVGGElement).setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e: RPointerEvent<SVGGElement>) => {
            if (
              !(e.currentTarget as SVGGElement).hasPointerCapture(e.pointerId)
            )
              return;
            const p = svgPoint(svgRef.current, e.clientX, e.clientY);
            if (!p) return;
            moved.current = true;
            const v = Math.round(clamp((ox - p.x) / k, 15, D_MAX));
            if (v !== d) scene.setValue("odleglosc", v);
          }}
          onPointerUp={(e) =>
            (e.currentTarget as SVGGElement).releasePointerCapture(e.pointerId)
          }
          onClickCapture={(e: RMouseEvent) => {
            if (moved.current) e.stopPropagation();
            moved.current = false;
          }}
        >
          <rect
            x={X(-d - 3)}
            y={Y(6)}
            width={6 * k}
            height={12 * k}
            fill="transparent"
          />
          <path
            d={`M${WAX.map(([x, y]) => tx(x, y)).join(" L")} Z`}
            fill="#e8e2d0"
            fillOpacity={0.85}
          />
          <line
            x1={X(-d)}
            y1={Y(2.4)}
            x2={X(-d)}
            y2={Y(2.8)}
            stroke={F.ink}
            strokeWidth={1.5}
          />
          <path d={flamePath(tx)} fill={F.light} />
        </g>
        <text
          x={X(-d)}
          y={Y(-5) + 22}
          textAnchor="middle"
          fontSize={16}
          fill={F.muted}
          fontFamily={FONT}
        >
          {liczba(d, 0)} cm
        </text>
      </SvgPart>

      {/* promienie */}
      {rays && (
        <SvgPart id="promienie" anchor={[X(-d / 2), Y(5 - 5 * 0.5) - 20]}>
          {[0].map((h, i) => (
            <g key={i}>
              {pokaz !== "dol" && beam(top, h, F.light, `t${i}`)}
              {pokaz !== "gora" && beam(bot, h, BASE, `b${i}`)}
            </g>
          ))}
        </SvgPart>
      )}

      {/* pudełko */}
      <SvgPart id="pudelko" anchor={[X(L / 2), Y(BOX) - 20]}>
        <rect
          x={X(0)}
          y={Y(BOX)}
          width={L * k}
          height={2 * BOX * k}
          fill="#0a0914"
          fillOpacity={0.55}
        />
        <line
          x1={X(0)}
          y1={Y(BOX)}
          x2={X(L)}
          y2={Y(BOX)}
          stroke={F.muted}
          strokeWidth={4}
        />
        <line
          x1={X(0)}
          y1={Y(-BOX)}
          x2={X(L)}
          y2={Y(-BOX)}
          stroke={F.muted}
          strokeWidth={4}
        />
      </SvgPart>
      <SvgPart id="otworek" anchor={[X(0) - 22, Y(-BOX) + 22]}>
        {n > 1 && (
          <text
            x={X(0)}
            y={Y(BOX) - 10}
            textAnchor="middle"
            fontSize={16}
            fill={F.muted}
            fontFamily={FONT}
          >
            {n} otworki obok siebie
          </text>
        )}
        {frontSegs.map(([a, b], i) => (
          <line
            key={i}
            x1={X(0)}
            y1={Y(a)}
            x2={X(0)}
            y2={Y(b)}
            stroke={F.muted}
            strokeWidth={4}
          />
        ))}
      </SvgPart>
      <SvgPart id="matowka" anchor={[X(L) + 18, Y(-BOX) + 22]}>
        <line
          x1={X(L)}
          y1={Y(BOX)}
          x2={X(L)}
          y2={Y(-BOX)}
          stroke="#e9e7f5"
          strokeOpacity={0.55}
          strokeWidth={4}
        />
        <text
          x={X(L) + 2}
          y={Y(-BOX) + 22}
          textAnchor="end"
          fontSize={16}
          fill={F.muted}
          fontFamily={FONT}
        >
          matówka
        </text>
      </SvgPart>

      {/* obraz na matówce */}
      <SvgPart id="obraz" anchor={[IX(BOX) + 4, IY(BOX) - 4]}>
        <rect
          x={IX(-BOX)}
          y={IY(BOX)}
          width={2 * BOX * ki}
          height={2 * BOX * ki}
          rx={4}
          fill="#111020"
          stroke={F.line}
        />
        <g clipPath="url(#co-screen)">
          <g filter={offsets.length > 1 ? "url(#co-blur)" : undefined}>
            {holes.map((h, j) =>
              offsets.map((o, i) => {
                const t = imgTx(h, o.x, o.y);
                return (
                  <g key={`${j}-${i}`} opacity={alpha}>
                    <path
                      d={`M${WAX.map(([x, y]) => t(x, y)).join(" L")} Z`}
                      fill="#e8e2d0"
                      fillOpacity={0.55}
                    />
                    <path d={flamePath(t)} fill={F.light} />
                  </g>
                );
              }),
            )}
          </g>
        </g>
        <text
          x={ins.cx}
          y={IY(BOX) - 10}
          textAnchor="middle"
          fontSize={16}
          fill={F.muted}
          fontFamily={FONT}
        >
          obraz na matówce
        </text>
      </SvgPart>

      {/* odczyty */}
      <g fontFamily={FONT} fontSize={17}>
        {wide ? (
          <>
            <text x={16} y={30} fontWeight={600} fill={F.text}>
              otworek {liczba(Dmm, 0)} mm{n > 1 ? ` × ${n}` : ""}: obraz{" "}
              {jasnosc}, {ostrosc}
            </text>
            <text x={16} y={readY} fill={F.muted}>
              wysokość obrazu: 10 cm · 15 cm : {liczba(d, 0)} cm ={" "}
              {liczba(imgH, 2)} cm (odwrócony)
            </text>
            <text x={16} y={readY + 26} fill={F.muted}>
              plamka z jednego punktu: {liczba(blur * 10, 1)} mm · światła: ×
              {liczba(rel, 0)} (wobec otworka 1 mm)
            </text>
          </>
        ) : (
          <>
            <text x={14} y={26} fill={F.muted}>
              otworek {liczba(Dmm, 0)} mm{n > 1 ? ` × ${n}` : ""} · światła ×
              {liczba(rel, 0)}
            </text>
            <text x={14} y={50} fontWeight={600} fill={F.text}>
              {jasnosc}, {ostrosc}
            </text>
            <text x={14} y={292} fill={F.muted}>
              obraz: {liczba(imgH, 2)} cm
            </text>
            <text x={14} y={316} fill={F.muted}>
              (odwrócony)
            </text>
            <text x={14} y={348} fill={F.muted}>
              plamka: {liczba(blur * 10, 1)} mm
            </text>
          </>
        )}
      </g>
    </SvgStage>
  );
}
