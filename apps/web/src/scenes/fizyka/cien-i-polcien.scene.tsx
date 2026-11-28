/**
 * Cień i półcień (SVG).
 *
 * Tryb „cien” (domyślny) – widok z góry: na dole lampa (albo dwie lampy A i B), w środku piłka, u góry ściana
 * 2 m od lamp. Każdy punkt źródła rzuca za piłką własny cień – klin między dwoma promieniami stycznymi do piłki.
 * Kliny wszystkich punktów źródła nakładają się: tam, gdzie zasłonięte jest całe źródło (wszystkie lampy),
 * jest cień; tam, gdzie tylko część – półcień. Pasek nad ścianą pokazuje, jaka część światła dociera
 * do każdego miejsca ściany (liczone z geometrii promieni). Granice cienia i półcienia liczone są
 * dokładnie z promieni stycznych poprowadzonych od skrajnych punktów źródeł.
 * Piłkę można przeciągać (odległość od lamp).
 *
 * Tryb „zacmienie” – widok z boku, bez zachowania skali: Słońce (źródło rozciągłe), Księżyc i Ziemia.
 * Cień i półcień wyznaczają styczne wspólne do tarczy Słońca i przeszkody (zewnętrzne – cień, wewnętrzne – półcień).
 * Okienko „widok z Ziemi” pokazuje, co widzi obserwator: tarczę Słońca częściowo albo całkiem zakrytą
 * przez Księżyc (zaćmienie Słońca) albo tarczę Księżyca wchodzącą w cień Ziemi (zaćmienie Księżyca).
 *
 * Elementy (id → YAML `parts`):
 *   cien:      "lampa", "pilka", "sciana", "cien", "polcien", "promienie"
 *   zacmienie: "slonce", "ksiezyc", "ziemia", "cien", "polcien", "widok"
 * Stan (`params` / `controls` / `state`):
 *   tryb ("cien" | "zacmienie"),
 *   cien:      zrodlo (cm, 0–40: średnica źródła, 0 = punktowe), odleglosc (m, 0,3–1,9: lampa → środek piłki),
 *              dwie (bool – dwie lampy A i B, 30 cm od siebie), lampaA, lampaB (bool – wyłączniki),
 *              promienie (bool – promienie skrajne),
 *   zacmienie: zacmienie ("slonca" | "ksiezyca"), ksiezyc (−100…100: położenie Księżyca w poprzek osi),
 *              promienie (bool – linie styczne).
 */
import {
  useRef,
  type MouseEvent as RMouseEvent,
  type PointerEvent as RPointerEvent,
  type ReactElement,
} from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import {
  F,
  FONT,
  clamp,
  fmt,
  svgPoint,
  useElementSize,
  viewWidth,
} from "./svg-wspolne";

const H = 440;
type Pt = { x: number; y: number };

/* ───────────────────────── tryb „cień” ───────────────────────── */

const WALL = 2; // m: lampy → ściana
const R = 0.1; // m: promień piłki
const ROZSTAW = 0.3; // m: odległość lamp A i B

/** Krawędzie cienia na ścianie rzucanego przez punkt źródła (xs, 0) i piłkę o środku (0, d). */
function pointShadow(xs: number, d: number): [number, number] {
  const th = Math.atan2(-xs, d);
  const b = Math.asin(R / Math.hypot(xs, d));
  return [xs + WALL * Math.tan(th - b), xs + WALL * Math.tan(th + b)];
}

interface Lamp {
  key: "A" | "B" | "0";
  c: number;
  on: boolean;
}

function CienTryb({ W }: { W: number }) {
  const scene = useScene();
  const d = clamp(Number(useSceneValue("odleglosc", 1)), 0.3, 1.9);
  const dwie = !!useSceneValue("dwie", false);
  // dwie lampy po 30 cm od siebie: każda najwyżej 20 cm, żeby się nie nakładały
  const z = clamp(Number(useSceneValue("zrodlo", 0)), 0, dwie ? 20 : 40) / 100;
  const onA = !!useSceneValue("lampaA", true);
  const onB = !!useSceneValue("lampaB", true);
  const rays = !!useSceneValue("promienie", false);

  const yL = 384;
  const yW = 100;
  const k = (yL - yW) / WALL;
  const cx = W / 2;
  const X = (m: number) => cx + m * k;
  const Y = (m: number) => yL - m * k;

  const lamps: Lamp[] = dwie
    ? [
        { key: "A", c: -ROZSTAW / 2, on: onA },
        { key: "B", c: ROZSTAW / 2, on: onB },
      ]
    : [{ key: "0", c: 0, on: true }];
  const lit = lamps.filter((l) => l.on);
  const ends = (l: Lamp) => (z > 0.004 ? [l.c - z / 2, l.c + z / 2] : [l.c]);
  const samples = (l: Lamp, n: number) =>
    z > 0.004
      ? Array.from({ length: n }, (_, i) => l.c - z / 2 + (z * i) / (n - 1))
      : [l.c];

  // jaka część danej lampy oświetla punkt ściany Xm
  const frac = (l: Lamp, Xm: number) => {
    const ss = samples(l, 41);
    let free = 0;
    for (const s of ss) {
      const [a, b] = pointShadow(s, d);
      if (Xm < a || Xm > b) free++;
    }
    return free / ss.length;
  };
  // klasy: cień (wszystkie lampy całkiem zasłonięte), oświetlone (żadna nie zasłonięta), półcień
  const lampClass = (l: Lamp, Xm: number) => {
    const sh = ends(l).map((s) => pointShadow(s, d));
    const lo = Math.min(...sh.map((q) => q[0]));
    const hi = Math.max(...sh.map((q) => q[1]));
    const ulo = Math.max(...sh.map((q) => q[0]));
    const uhi = Math.min(...sh.map((q) => q[1]));
    if (Xm >= ulo && Xm <= uhi) return 0;
    if (Xm >= lo && Xm <= hi) return 0.5;
    return 1;
  };
  const cls = (Xm: number): "cien" | "polcien" | "jasno" => {
    if (!lit.length) return "cien";
    const c = lit.map((l) => lampClass(l, Xm));
    if (c.every((v) => v === 0)) return "cien";
    if (c.every((v) => v === 1)) return "jasno";
    return "polcien";
  };
  // granice stref – z krawędzi cieni skrajnych punktów źródeł
  const edges = Array.from(
    new Set(lit.flatMap((l) => ends(l).flatMap((s) => pointShadow(s, d)))),
  ).sort((a, b) => a - b);
  const zones: { a: number; b: number; c: "cien" | "polcien" }[] = [];
  for (let i = 0; i + 1 < edges.length; i++) {
    const a = edges[i]!;
    const b = edges[i + 1]!;
    if (b - a < 1e-6) continue;
    const c = cls((a + b) / 2);
    if (c === "jasno") continue;
    const last = zones[zones.length - 1];
    if (last && last.c === c && Math.abs(last.b - a) < 1e-6) last.b = b;
    else zones.push({ a, b, c });
  }
  const umbra = zones.filter((q) => q.c === "cien");
  const pen = zones.filter((q) => q.c === "polcien");
  const cm = (m: number) => Math.round(m * 100);

  // pasek jasności ściany
  const Wm = (W - 24) / k;
  const NS = 160;
  const strip = Array.from({ length: NS }, (_, i) => {
    const xm = -Wm / 2 + ((i + 0.5) / NS) * Wm;
    const v = lit.length
      ? lit.reduce((p, l) => p + frac(l, xm), 0) / lamps.length
      : 0;
    return { x: X(-Wm / 2 + (i / NS) * Wm), w: (Wm / NS) * k + 0.6, v };
  });

  // kliny cienia za piłką (od wielu punktów źródła) – nakładają się w cień i półcień
  const wedgeN = z > 0.004 ? 9 : 1;
  const wedges = lit.flatMap((l) =>
    samples(l, wedgeN).map((s) => {
      const [a, b] = pointShadow(s, d);
      // punkty styczności na piłce
      const th = Math.atan2(-s, d);
      const be = Math.asin(R / Math.hypot(s, d));
      const tl = Math.cos(be) * Math.hypot(s, d);
      const t1 = { x: s + tl * Math.sin(th - be), y: tl * Math.cos(th - be) };
      const t2 = { x: s + tl * Math.sin(th + be), y: tl * Math.cos(th + be) };
      return `M${X(t1.x)},${Y(t1.y)} L${X(a)},${Y(WALL)} L${X(b)},${Y(WALL)} L${X(t2.x)},${Y(t2.y)} Z`;
    }),
  );
  const nW = Math.max(1, wedges.length);
  const wedgeAlpha = 1 - Math.pow(0.12, 1 / nW);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const moved = useRef(false);
  const onMove = (e: RPointerEvent<SVGGElement>) => {
    if (!(e.currentTarget as SVGGElement).hasPointerCapture(e.pointerId))
      return;
    const p = svgPoint(svgRef.current, e.clientX, e.clientY);
    if (!p) return;
    moved.current = true;
    const v = Math.round(clamp((yL - p.y) / k, 0.3, 1.9) * 10) / 10;
    if (v !== d) scene.setValue("odleglosc", v);
  };

  const ballY = Y(d);
  const status = !lit.length
    ? "Obie lampy zgaszone – wszędzie ciemno"
    : `cień: ${umbra.length ? `${cm(umbra.reduce((p, q) => p + q.b - q.a, 0))} cm` : "brak"}  ·  półcień: ${
        pen.length
          ? pen.length === 2 &&
            Math.abs(pen[0]!.b - pen[0]!.a - (pen[1]!.b - pen[1]!.a)) < 0.006
            ? `2 pasy po ${cm(pen[0]!.b - pen[0]!.a)} cm`
            : `${cm(pen.reduce((p, q) => p + q.b - q.a, 0))} cm`
          : "brak"
      }`;

  const lampStroke = (l: Lamp) => (l.on ? F.light : F.dim);

  return (
    <>
      {/* podłoga oświetlona przez zapalone lampy */}
      <rect
        x={12}
        y={yW}
        width={W - 24}
        height={yL - yW}
        fill={F.light}
        fillOpacity={lit.length ? 0.09 * lit.length : 0}
      />
      <SvgPart
        id="cien"
        anchor={[X(umbra[0] ? (umbra[0].a + umbra[0].b) / 2 : 0), yW + 44]}
      >
        {wedges.map((p, i) => (
          <path key={i} d={p} fill="#05040c" fillOpacity={wedgeAlpha} />
        ))}
        {umbra.map((q, i) => (
          <g key={i}>
            <line
              x1={X(q.a)}
              y1={yW + 6}
              x2={X(q.b)}
              y2={yW + 6}
              stroke={F.accent}
              strokeWidth={3}
            />
            {(q.b - q.a) * k > 46 && (
              <text
                x={X((q.a + q.b) / 2)}
                y={yW + 26}
                textAnchor="middle"
                fontSize={17}
                fill={F.accent}
                fontFamily={FONT}
              >
                cień
              </text>
            )}
          </g>
        ))}
      </SvgPart>
      <SvgPart
        id="polcien"
        anchor={[X(pen[0] ? (pen[0].a + pen[0].b) / 2 : -0.8), yW + 70]}
      >
        {pen.map((q, i) => (
          <g key={i}>
            <line
              x1={X(q.a)}
              y1={yW + 6}
              x2={X(q.b)}
              y2={yW + 6}
              stroke={F.muted}
              strokeWidth={3}
              strokeDasharray="6 4"
            />
            {(q.b - q.a) * k > 70 && (
              <text
                x={X((q.a + q.b) / 2)}
                y={yW + 26}
                textAnchor="middle"
                fontSize={17}
                fill={F.muted}
                fontFamily={FONT}
              >
                półcień
              </text>
            )}
          </g>
        ))}
      </SvgPart>

      {/* ściana i jej jasność */}
      <SvgPart id="sciana" anchor={[W - 34, yW - 44]}>
        {strip.map((s, i) => (
          <rect
            key={i}
            x={s.x}
            y={yW - 30}
            width={s.w}
            height={26}
            fill={F.light}
            fillOpacity={0.05 + 0.85 * s.v}
          />
        ))}
        <rect
          x={12}
          y={yW - 30}
          width={W - 24}
          height={26}
          fill="none"
          stroke={F.line}
        />
        <line
          x1={12}
          y1={yW}
          x2={W - 12}
          y2={yW}
          stroke={F.text}
          strokeWidth={3}
        />
        <text
          x={W - 16}
          y={yW - 40}
          textAnchor="end"
          fontSize={16}
          fill={F.muted}
          fontFamily={FONT}
        >
          ściana – 2 m od źródła
        </text>
      </SvgPart>

      {/* promienie skrajne */}
      {rays && (
        <SvgPart id="promienie" anchor={[X(0.5), Y(0.55)]}>
          {lit.flatMap((l) =>
            ends(l).flatMap((s, j) =>
              pointShadow(s, d).map((xe, i) => (
                <line
                  key={`${l.key}${j}${i}`}
                  x1={X(s)}
                  y1={Y(0)}
                  x2={X(xe)}
                  y2={Y(WALL)}
                  stroke={F.light}
                  strokeWidth={1.8}
                  strokeDasharray={l.key === "B" ? "7 5" : undefined}
                  strokeOpacity={0.9}
                />
              )),
            ),
          )}
        </SvgPart>
      )}

      {/* piłka */}
      <SvgPart id="pilka" anchor={[X(0) + 34, ballY - 20]}>
        <g
          style={{ cursor: "grab", touchAction: "none" }}
          onPointerDown={(e) => {
            svgRef.current = (e.currentTarget as SVGGElement).ownerSVGElement;
            moved.current = false;
            (e.currentTarget as SVGGElement).setPointerCapture(e.pointerId);
          }}
          onPointerMove={onMove}
          onPointerUp={(e) =>
            (e.currentTarget as SVGGElement).releasePointerCapture(e.pointerId)
          }
          onClickCapture={(e: RMouseEvent) => {
            if (moved.current) e.stopPropagation();
            moved.current = false;
          }}
        >
          <circle cx={X(0)} cy={ballY} r={R * k + 14} fill="transparent" />
          <circle
            cx={X(0)}
            cy={ballY}
            r={R * k}
            fill="#cfcbe6"
            stroke={F.text}
            strokeWidth={1.5}
          />
        </g>
        <text
          x={X(0) + R * k + 10}
          y={ballY + 6}
          fontSize={17}
          fill={F.text}
          fontFamily={FONT}
        >
          {fmt(d, 1)} m
        </text>
      </SvgPart>

      {/* lampy */}
      <SvgPart id="lampa" anchor={[X(lamps[lamps.length - 1]!.c) + 46, yL + 6]}>
        {lamps.map((l) => (
          <g key={l.key}>
            {z > 0.004 ? (
              <rect
                x={X(l.c - z / 2)}
                y={yL - 4}
                width={z * k}
                height={8}
                rx={4}
                fill={l.on ? F.light : "#2a2838"}
                stroke={lampStroke(l)}
              />
            ) : (
              <circle
                cx={X(l.c)}
                cy={yL}
                r={5}
                fill={l.on ? F.light : "#2a2838"}
                stroke={lampStroke(l)}
                strokeWidth={1.5}
              />
            )}
            <text
              x={
                l.key === "A" ? X(l.c) - 8 : l.key === "B" ? X(l.c) + 8 : X(l.c)
              }
              y={yL + 28}
              textAnchor={
                l.key === "A" ? "end" : l.key === "B" ? "start" : "middle"
              }
              fontSize={17}
              fontWeight={600}
              fill={l.on ? F.light : F.dim}
              fontFamily={FONT}
            >
              {l.key === "0"
                ? z > 0.004
                  ? `źródło ${cm(z)} cm`
                  : "lampka punktowa"
                : `${l.key}${l.on ? "" : " (wył.)"}`}
            </text>
          </g>
        ))}
      </SvgPart>

      <text
        x={16}
        y={34}
        fontSize={18}
        fontWeight={600}
        fill={F.text}
        fontFamily={FONT}
      >
        {status}
      </text>
    </>
  );
}

/* ───────────────────────── tryb „zaćmienie” ───────────────────────── */

/** Styczne wspólne dwóch okręgów: zewnętrzne (cień) albo wewnętrzne (półcień). Zwraca pary punktów styczności. */
function tangents(
  c1: Pt,
  r1: number,
  c2: Pt,
  r2: number,
  inner: boolean,
): [Pt, Pt][] {
  const dx = c2.x - c1.x;
  const dy = c2.y - c1.y;
  const D = Math.hypot(dx, dy);
  const ux = dx / D;
  const uy = dy / D;
  const c = (inner ? r1 + r2 : r1 - r2) / D;
  const h = Math.sqrt(Math.max(0, 1 - c * c));
  return [1, -1].map((sg) => {
    const nx = c * ux - sg * h * uy;
    const ny = c * uy + sg * h * ux;
    return [
      { x: c1.x + r1 * nx, y: c1.y + r1 * ny },
      { x: c2.x + (inner ? -r2 : r2) * nx, y: c2.y + (inner ? -r2 : r2) * ny },
    ];
  });
}

/** Punkt na prostej p→q w odległości (wzdłuż x) do xEnd. */
const extendTo = (p: Pt, q: Pt, xEnd: number): Pt => {
  const t = (xEnd - p.x) / (q.x - p.x);
  return { x: xEnd, y: p.y + (q.y - p.y) * t };
};

function lineX(p: Pt, q: Pt, r: Pt, s: Pt): Pt | null {
  const d = (q.x - p.x) * (s.y - r.y) - (q.y - p.y) * (s.x - r.x);
  if (Math.abs(d) < 1e-9) return null;
  const t = ((r.x - p.x) * (s.y - r.y) - (r.y - p.y) * (s.x - r.x)) / d;
  return { x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t };
}

function Zacmienie({ W }: { W: number }) {
  const rodzaj = String(useSceneValue("zacmienie", "slonca"));
  const pos = clamp(Number(useSceneValue("ksiezyc", 0)), -100, 100) / 100;
  const rays = !!useSceneValue("promienie", true);
  const solar = rodzaj !== "ksiezyca";

  // model (jednostki umowne, kadr 820 × 400), potem skala do szerokości płótna
  const s = Math.min(W / 820, 1.15);
  const oy = 176;
  const T = (p: Pt): Pt => ({ x: p.x * s, y: oy + (p.y - 200) * s });
  const sun = { c: { x: -52, y: 200 }, r: 112 };
  const earth = { c: solar ? { x: 740, y: 200 } : { x: 470, y: 200 }, r: 50 };
  const moon = {
    c: solar ? { x: 600, y: 200 + pos * 64 } : { x: 650, y: 200 + pos * 130 },
    r: 14,
  };
  const obst = solar ? moon : earth;
  const xFar = 830;

  const ext = tangents(sun.c, sun.r, obst.c, obst.r, false);
  const int = tangents(sun.c, sun.r, obst.c, obst.r, true);
  // cień: między stycznymi zewnętrznymi aż do wierzchołka stożka
  const tip = lineX(ext[0]![0], ext[0]![1], ext[1]![0], ext[1]![1]);
  const umbraPts: Pt[] =
    tip && tip.x > obst.c.x && tip.x < xFar
      ? [ext[0]![1], tip, ext[1]![1]]
      : [
          ext[0]![1],
          extendTo(ext[0]![0], ext[0]![1], xFar),
          extendTo(ext[1]![0], ext[1]![1], xFar),
          ext[1]![1],
        ];
  const penPts: Pt[] = [
    int[0]![1],
    extendTo(int[0]![0], int[0]![1], xFar),
    extendTo(int[1]![0], int[1]![1], xFar),
    int[1]![1],
  ];
  const poly = (pts: Pt[]) =>
    pts.map((p, i) => `${i ? "L" : "M"}${T(p).x},${T(p).y}`).join(" ") + " Z";

  // co widać z Ziemi
  let status = "";
  const ins = { x: W - 40 - 18 - 8, y: 362, r: 40 };
  let inset: ReactElement;
  if (solar) {
    const O = { x: earth.c.x - earth.r, y: 200 }; // obserwator w punkcie zwróconym do Słońca
    const dirS = Math.atan2(sun.c.y - O.y, sun.c.x - O.x);
    const dirM = Math.atan2(moon.c.y - O.y, moon.c.x - O.x);
    const aS = Math.asin(sun.r / Math.hypot(sun.c.x - O.x, sun.c.y - O.y));
    const aM = Math.asin(moon.r / Math.hypot(moon.c.x - O.x, moon.c.y - O.y));
    let dl = dirM - dirS;
    while (dl > Math.PI) dl -= 2 * Math.PI;
    while (dl < -Math.PI) dl += 2 * Math.PI;
    const sep = Math.abs(dl);
    status =
      sep + aS <= aM
        ? "całkowite zaćmienie Słońca"
        : sep < aS + aM
          ? "częściowe zaćmienie Słońca"
          : "brak zaćmienia – widać całe Słońce";
    // obserwator patrzy w stronę Słońca (w lewo); w górę na rysunku = w górę na niebie
    const k = ins.r / aS;
    inset = (
      <g>
        <clipPath id="cp-sky">
          <circle cx={ins.x} cy={ins.y} r={ins.r + 18} />
        </clipPath>
        <circle
          cx={ins.x}
          cy={ins.y}
          r={ins.r + 18}
          fill="#0a0918"
          stroke={F.line}
        />
        <g clipPath="url(#cp-sky)">
          <circle cx={ins.x} cy={ins.y} r={ins.r} fill={F.light} />
          <circle cx={ins.x} cy={ins.y - dl * k} r={aM * k} fill="#1a1828" />
        </g>
        <circle cx={T(O).x} cy={T(O).y} r={4} fill={F.accent} />
      </g>
    );
  } else {
    // promienie cienia i półcienia Ziemi w odległości Księżyca (w poprzek osi)
    const xm = moon.c.x;
    const yU = [ext[0]!, ext[1]!].map(([p, q]) => extendTo(p, q, xm).y);
    const yP = [int[0]!, int[1]!].map(([p, q]) => extendTo(p, q, xm).y);
    const ru = Math.abs(yU[0]! - yU[1]!) / 2;
    const rp = Math.abs(yP[0]! - yP[1]!) / 2;
    const off = Math.abs(moon.c.y - 200);
    status =
      off + moon.r <= ru
        ? "całkowite zaćmienie Księżyca"
        : off - moon.r < ru
          ? "częściowe zaćmienie Księżyca"
          : off - moon.r < rp
            ? "Księżyc w półcieniu – lekko przygaszony"
            : "brak zaćmienia – Księżyc w pełni";
    const k = ins.r / moon.r;
    const dy = (200 - moon.c.y) * k; // środek cienia względem tarczy Księżyca
    inset = (
      <g>
        <clipPath id="cp-moon">
          <circle cx={ins.x} cy={ins.y} r={ins.r} />
        </clipPath>
        <circle
          cx={ins.x}
          cy={ins.y}
          r={ins.r + 18}
          fill="#0a0918"
          stroke={F.line}
        />
        <circle cx={ins.x} cy={ins.y} r={ins.r} fill="#d9d6e8" />
        <g clipPath="url(#cp-moon)">
          <circle
            cx={ins.x}
            cy={ins.y + dy}
            r={rp * k}
            fill="#05040c"
            fillOpacity={0.35}
          />
          <circle
            cx={ins.x}
            cy={ins.y + dy}
            r={ru * k}
            fill="#05040c"
            fillOpacity={0.85}
          />
        </g>
      </g>
    );
  }

  const t = (p: Pt) => T(p);
  const lbl = (
    p: Pt,
    txt: string,
    col: string,
    anchor: "start" | "middle" | "end" = "middle",
  ) => (
    <text
      x={t(p).x}
      y={t(p).y}
      textAnchor={anchor}
      fontSize={17}
      fill={col}
      fontFamily={FONT}
    >
      {txt}
    </text>
  );

  const earthEl = (
    <SvgPart
      id="ziemia"
      anchor={[
        T({ x: earth.c.x, y: 200 + earth.r + 26 }).x,
        T({ x: earth.c.x, y: 200 + earth.r + 26 }).y,
      ]}
    >
      <circle
        cx={T(earth.c).x}
        cy={T(earth.c).y}
        r={earth.r * s}
        fill="#2f6fae"
        stroke={F.minus}
        strokeWidth={1.5}
      />
      {lbl({ x: earth.c.x, y: 200 - earth.r - 12 }, "Ziemia", F.minus)}
    </SvgPart>
  );
  const moonEl = (
    <SvgPart
      id="ksiezyc"
      anchor={[
        T({ x: moon.c.x, y: moon.c.y - 38 }).x,
        T({ x: moon.c.x, y: moon.c.y - 38 }).y,
      ]}
    >
      <circle
        cx={T(moon.c).x}
        cy={T(moon.c).y}
        r={Math.max(4, moon.r * s)}
        fill="#d9d6e8"
      />
      {lbl({ x: moon.c.x, y: moon.c.y + moon.r + 26 }, "Księżyc", F.muted)}
    </SvgPart>
  );

  return (
    <>
      <SvgPart
        id="slonce"
        anchor={[T({ x: 40, y: 80 }).x + 10, T({ x: 40, y: 80 }).y]}
      >
        <circle cx={T(sun.c).x} cy={T(sun.c).y} r={sun.r * s} fill={F.light} />
        {lbl({ x: 4, y: 336 }, "Słońce", F.light, "start")}
      </SvgPart>

      {/* umownie: przestrzeń oświetlona przez Słońce lekko rozjaśniona, żeby było widać cień i półcień */}
      <rect
        x={0}
        y={0}
        width={W}
        height={H}
        fill={F.light}
        fillOpacity={0.06}
        pointerEvents="none"
      />
      {/* kolejność: w zaćmieniu Słońca cienie padają na Ziemię, w zaćmieniu Księżyca – na Księżyc */}
      {solar ? earthEl : moonEl}
      <SvgPart
        id="polcien"
        anchor={[T({ x: 760, y: 100 }).x, T({ x: 760, y: 100 }).y]}
      >
        <path d={poly(penPts)} fill="#05040c" fillOpacity={0.4} stroke="none" />
      </SvgPart>

      <SvgPart
        id="cien"
        anchor={[T(umbraPts[1]!).x + 4, T(umbraPts[1]!).y - 26]}
      >
        <path
          d={poly(umbraPts)}
          fill="#05040c"
          fillOpacity={0.82}
          stroke="none"
        />
      </SvgPart>

      {solar ? moonEl : earthEl}
      {rays && (
        <g pointerEvents="none">
          {ext.map(([p, q], i) => {
            const e =
              tip && tip.x > obst.c.x && tip.x < xFar
                ? tip
                : extendTo(p, q, xFar);
            return (
              <line
                key={`e${i}`}
                x1={T(p).x}
                y1={T(p).y}
                x2={T(e).x}
                y2={T(e).y}
                stroke={F.light}
                strokeWidth={1.3}
                strokeOpacity={0.75}
              />
            );
          })}
          {int.map(([p, q], i) => {
            const e = extendTo(p, q, xFar);
            return (
              <line
                key={`i${i}`}
                x1={T(p).x}
                y1={T(p).y}
                x2={T(e).x}
                y2={T(e).y}
                stroke={F.light}
                strokeWidth={1.3}
                strokeOpacity={0.75}
                strokeDasharray="6 5"
              />
            );
          })}
        </g>
      )}

      <SvgPart id="widok" anchor={[ins.x - ins.r - 30, ins.y - ins.r - 10]}>
        {inset}
        <text
          x={ins.x}
          y={ins.y - ins.r - 26}
          textAnchor="middle"
          fontSize={16}
          fill={F.muted}
          fontFamily={FONT}
        >
          {solar ? "widok z Ziemi" : "Księżyc z Ziemi"}
        </text>
      </SvgPart>

      <text
        x={16}
        y={34}
        fontSize={18}
        fontWeight={600}
        fill={status.startsWith("brak") ? F.muted : F.accent}
        fontFamily={FONT}
      >
        {status}
      </text>
      <text x={16} y={H - 14} fontSize={15} fill={F.dim} fontFamily={FONT}>
        rysunek bez zachowania skali
      </text>
    </>
  );
}

export default function CienIPolcien() {
  const tryb = String(useSceneValue("tryb", "cien"));
  const [ref, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 420, 860, 760);
  return (
    <SvgStage
      ref={ref}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={
        tryb === "zacmienie"
          ? "Zaćmienia Słońca i Księżyca"
          : "Cień i półcień za piłką"
      }
    >
      {tryb === "zacmienie" ? <Zacmienie W={W} /> : <CienTryb W={W} />}
    </SvgStage>
  );
}
