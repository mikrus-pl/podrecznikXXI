/**
 * Dlaczego widzimy? Światło biegnie prosto (SVG, widok z boku).
 *
 * Tryb „pokoj” (domyślny): ciemny pokój, lampa pod sufitem, książka na stole i oko z prawej strony.
 * Z lampy wybiegają promienie po liniach prostych (wachlarz bladych linii zatrzymuje się na pierwszej
 * przeszkodzie). Oko widzi lampę, gdy prosty odcinek lampa → oko jest wolny; widzi książkę, gdy książka
 * jest oświetlona (odcinek lampa → książka wolny) i światło odbite od niej dociera prosto do oka.
 * Czarna zasłona zawieszona na nitce może zasłonić jeden albo drugi odcinek. Strzałki zawsze od źródła do oka.
 * Uczeń przeciąga oko (w górę/dół), książkę (wzdłuż stołu) i zasłonę (w górę/dół).
 *
 * Tryb „kartoniki”: latarka, trzy tekturki z otworkiem (średnica 1 cm) i oko. Środkową tekturkę można
 * przesunąć (przeciągnij albo suwak). Wiązka jest liczona dokładnie: z punktowej latarki przechodzą tylko
 * te promienie, które trafiają we wszystkie otworki naraz; reszta zatrzymuje się na tekturce (jasna plamka).
 *
 * Tryb „wiazki”: wiązka rozbieżna (żarówka), równoległa (laser) i zbieżna (lupa skupia równoległe promienie
 * w jednym punkcie, za którym promienie znów się rozchodzą).
 *
 * Elementy (id → YAML `parts`):
 *   pokoj:     "lampa", "ksiazka", "oko", "zaslona", "promien"
 *   kartoniki: "latarka", "kartonik", "oko", "wiazka", "nitka"
 *   wiazki:    "zrodlo", "wiazka", "promien", "soczewka"
 * Stan (`params` / `controls` / `state`):
 *   tryb ("pokoj" | "kartoniki" | "wiazki"),
 *   pokoj:     lampa (bool, true), ksiazkaNaStole (bool, true), oko (0–100, wysokość oka, 45), ksiazka (0–100, położenie na stole, 50),
 *              zaslona (bool, false), zaslonaY (0–100, wysokość zasłony, 30), promienie (bool – wachlarz, true),
 *   kartoniki: przesun (cm, 0–3, przesunięcie środkowej tekturki, 0), nitka (bool, false),
 *   wiazki:    wiazka ("rozbiezna" | "rownolegla" | "zbiezna"), promien (bool – wyróżnij jeden promień).
 */
import {
  useRef,
  type MouseEvent as RMouseEvent,
  type PointerEvent as RPointerEvent,
  type ReactNode,
} from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import {
  F,
  FONT,
  clamp,
  fmt,
  lerp,
  svgPoint,
  useElementSize,
  viewWidth,
} from "./svg-wspolne";

const H = 440;

type Pt = { x: number; y: number };
type Rect = { x: number; y: number; w: number; h: number };

/** Parametr t ∈ (0,1] pierwszego przecięcia odcinka a→b z prostokątem (albo null). */
function hitRect(a: Pt, b: Pt, r: Rect): number | null {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  let t0 = 0;
  let t1 = 1;
  const clip = (p: number, q: number) => {
    if (Math.abs(p) < 1e-12) return q >= 0;
    const t = q / p;
    if (p < 0) {
      if (t > t1) return false;
      if (t > t0) t0 = t;
    } else {
      if (t < t0) return false;
      if (t < t1) t1 = t;
    }
    return true;
  };
  if (
    clip(-dx, a.x - r.x) &&
    clip(dx, r.x + r.w - a.x) &&
    clip(-dy, a.y - r.y) &&
    clip(dy, r.y + r.h - a.y)
  ) {
    return t0 > 1e-6 ? t0 : t1 > 1e-6 && t0 <= 1e-6 ? 1e-6 : null;
  }
  return null;
}

/** Pierwsze trafienie odcinka w którąkolwiek przeszkodę: t (0…1) albo 1, gdy wolny. */
function firstHit(a: Pt, b: Pt, obstacles: Rect[]) {
  let best = 1;
  for (const r of obstacles) {
    const t = hitRect(a, b, r);
    if (t !== null && t < best) best = t;
  }
  return best;
}

const at = (a: Pt, b: Pt, t: number): Pt => ({
  x: a.x + (b.x - a.x) * t,
  y: a.y + (b.y - a.y) * t,
});

/** Grot strzałki w punkcie odcinka a→b (ułamek `f` długości). */
function head(a: Pt, b: Pt, f = 0.55, s = 9) {
  const p = at(a, b, f);
  const L = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  const ux = (b.x - a.x) / L;
  const uy = (b.y - a.y) / L;
  return `M${p.x + ux * s},${p.y + uy * s} L${p.x - ux * s * 0.6 - uy * s * 0.7},${p.y - uy * s * 0.6 + ux * s * 0.7} L${p.x - ux * s * 0.6 + uy * s * 0.7},${p.y - uy * s * 0.6 - ux * s * 0.7} Z`;
}

function Ray({
  a,
  b,
  strong,
  mid,
  arrow = true,
  f = 0.55,
  dash,
}: {
  a: Pt;
  b: Pt;
  strong?: boolean;
  /** średnio wyraźny promień (rysunek wiązek) */
  mid?: boolean;
  arrow?: boolean;
  f?: number;
  dash?: string;
}) {
  return (
    <g>
      <line
        x1={a.x}
        y1={a.y}
        x2={b.x}
        y2={b.y}
        stroke={F.light}
        strokeWidth={strong ? 3.2 : mid ? 2 : 1.4}
        strokeOpacity={strong ? 1 : mid ? 0.75 : 0.38}
        strokeLinecap="round"
        strokeDasharray={dash}
      />
      {arrow && (
        <path
          d={head(a, b, f, strong ? 10 : 7)}
          fill={F.light}
          fillOpacity={strong ? 1 : mid ? 0.9 : 0.6}
        />
      )}
    </g>
  );
}

/** Oko patrzące w lewo (źrenica po lewej stronie). */
function Eye({ x, y, lit }: { x: number; y: number; lit: boolean }) {
  return (
    <g>
      <path
        d={`M${x - 26},${y} Q${x - 2},${y - 22} ${x + 22},${y - 4} L${x + 22},${y + 4} Q${x - 2},${y + 22} ${x - 26},${y} Z`}
        fill="#e9e7f5"
        fillOpacity={0.9}
        stroke={F.text}
        strokeWidth={1.5}
      />
      <circle
        cx={x - 12}
        cy={y}
        r={9}
        fill={lit ? F.accent : F.muted}
        fillOpacity={0.85}
      />
      <circle cx={x - 15} cy={y} r={4.5} fill={F.ink} />
    </g>
  );
}

function useDrag(onMove: (p: Pt) => void) {
  const svg = useRef<SVGSVGElement | null>(null);
  const moved = useRef(false);
  return {
    bind: {
      onPointerDown: (e: RPointerEvent<SVGGElement>) => {
        svg.current = (e.currentTarget as SVGGElement).ownerSVGElement;
        moved.current = false;
        (e.currentTarget as SVGGElement).setPointerCapture(e.pointerId);
      },
      onPointerMove: (e: RPointerEvent<SVGGElement>) => {
        if (!(e.currentTarget as SVGGElement).hasPointerCapture(e.pointerId))
          return;
        const p = svgPoint(svg.current, e.clientX, e.clientY);
        if (!p) return;
        moved.current = true;
        onMove(p);
      },
      onPointerUp: (e: RPointerEvent<SVGGElement>) => {
        (e.currentTarget as SVGGElement).releasePointerCapture(e.pointerId);
      },
      onClickCapture: (e: RMouseEvent) => {
        if (moved.current) e.stopPropagation();
        moved.current = false;
      },
      style: { cursor: "grab", touchAction: "none" as const },
    },
  };
}

/* ───────────────────────── tryb „pokój” ───────────────────────── */

function Pokoj({ W }: { W: number }) {
  const scene = useScene();
  const lampa = !!useSceneValue("lampa", true);
  const oko = clamp(Number(useSceneValue("oko", 45)), 0, 100);
  const ks = clamp(Number(useSceneValue("ksiazka", 50)), 0, 100);
  const zaslona = !!useSceneValue("zaslona", false);
  const zy = clamp(Number(useSceneValue("zaslonaY", 30)), 0, 100);
  const fan = !!useSceneValue("promienie", true);
  const naStole = !!useSceneValue("ksiazkaNaStole", true);

  const floor = 392;
  const ceil = 22;
  const L: Pt = { x: clamp(W * 0.17, 70, 150), y: 96 };
  const tableL = L.x + 40;
  const tableR = W * 0.6;
  const tableY = 318;
  const bw = 64;
  const bh = 16;
  const bookX = lerp(tableL + bw / 2 + 6, tableR - bw / 2 - 6, ks / 100);
  const book: Rect = { x: bookX - bw / 2, y: tableY - bh, w: bw, h: bh };
  const P: Pt = { x: bookX, y: tableY - bh }; // punkt odbicia: środek okładki
  const E: Pt = { x: W - 50, y: lerp(382, 120, oko / 100) };
  const pupil: Pt = { x: E.x - 15, y: E.y };
  const zx = lerp(tableR, E.x, 0.48);
  const zh = 96;
  const zTop = lerp(floor - 16 - zh, 70, zy / 100);
  const zRect: Rect = { x: zx - 6, y: zTop, w: 12, h: zh };
  const table: Rect = { x: tableL, y: tableY, w: tableR - tableL, h: 9 };

  const obst: Rect[] = [
    table,
    ...(naStole ? [book] : []),
    ...(zaslona ? [zRect] : []),
  ];
  const obstNoBook: Rect[] = [table, ...(zaslona ? [zRect] : [])];

  // lampa → oko
  const tLE = firstHit(L, pupil, obst);
  const seesLamp = lampa && tLE >= 1;
  // lampa → książka (punkt na okładce; sama książka nie jest przeszkodą dla własnej okładki)
  const tLB = firstHit(L, P, obstNoBook);
  const bookLit = naStole && lampa && tLB >= 1;
  // książka → oko
  const tBE = firstHit({ x: P.x, y: P.y - 0.5 }, pupil, obstNoBook);
  const seesBook = bookLit && tBE >= 1;

  // wachlarz promieni z lampy do pierwszej przeszkody albo ściany pokoju
  const room: Rect = { x: 6, y: ceil, w: W - 12, h: floor - ceil };
  const fanRays: { a: Pt; b: Pt }[] = [];
  if (lampa && fan) {
    const n = 22;
    for (let i = 0; i < n; i++) {
      const ang = (i / n) * Math.PI * 2 + 0.13;
      const far: Pt = {
        x: L.x + Math.cos(ang) * 2000,
        y: L.y + Math.sin(ang) * 2000,
      };
      // koniec na ścianie pokoju
      const dx = far.x - L.x;
      const dy = far.y - L.y;
      const ts = [
        dx > 0
          ? (room.x + room.w - L.x) / dx
          : dx < 0
            ? (room.x - L.x) / dx
            : Infinity,
        dy > 0
          ? (room.y + room.h - L.y) / dy
          : dy < 0
            ? (room.y - L.y) / dy
            : Infinity,
      ];
      const end = at(L, far, Math.min(...ts));
      const t = firstHit(L, end, obst);
      fanRays.push({
        a: { x: L.x + Math.cos(ang) * 16, y: L.y + Math.sin(ang) * 16 },
        b: at(L, end, t),
      });
    }
  }
  // rozproszenie na okładce (światło odbite we wszystkie strony)
  const scatter: { a: Pt; b: Pt }[] = [];
  if (bookLit) {
    for (let i = 0; i < 7; i++) {
      const ang = -Math.PI * (0.12 + (0.76 * i) / 6);
      scatter.push({
        a: P,
        b: { x: P.x + Math.cos(ang) * 62, y: P.y + Math.sin(ang) * 62 },
      });
    }
  }

  const sees = [seesLamp && "lampę", seesBook && "książkę"].filter(
    Boolean,
  ) as string[];
  const status = !lampa
    ? "Ciemno: do oka nie dociera żadne światło"
    : sees.length
      ? `Oko widzi: ${sees.join(" i ")}`
      : "Oko nic nie widzi";

  const dragEye = useDrag((p) => {
    const v = Math.round(clamp(((382 - p.y) / (382 - 120)) * 100, 0, 100));
    if (v !== Math.round(oko)) scene.setValue("oko", v);
  });
  const dragBook = useDrag((p) => {
    const v = Math.round(
      clamp(
        ((p.x - (tableL + bw / 2 + 6)) / (tableR - tableL - bw - 12)) * 100,
        0,
        100,
      ),
    );
    if (v !== Math.round(ks)) scene.setValue("ksiazka", v);
  });
  const dragZ = useDrag((p) => {
    const top = p.y - zh / 2;
    const v = Math.round(
      clamp(((floor - 16 - zh - top) / (floor - 16 - zh - 70)) * 100, 0, 100),
    );
    if (v !== Math.round(zy)) scene.setValue("zaslonaY", v);
  });

  const dark = !lampa;
  const furn = dark ? 0.22 : 0.8;

  return (
    <>
      {/* pokój */}
      <rect
        x={6}
        y={ceil}
        width={W - 12}
        height={floor - ceil}
        rx={10}
        fill={dark ? "#07060f" : "rgba(255,255,255,0.025)"}
        stroke={F.line}
      />
      {/* stół */}
      <g opacity={furn}>
        <rect
          x={table.x}
          y={table.y}
          width={table.w}
          height={table.h}
          rx={2}
          fill="#5b5470"
        />
        <rect
          x={tableL + 10}
          y={tableY + 9}
          width={7}
          height={floor - tableY - 9}
          fill="#4a445c"
        />
        <rect
          x={tableR - 17}
          y={tableY + 9}
          width={7}
          height={floor - tableY - 9}
          fill="#4a445c"
        />
      </g>

      {/* wachlarz promieni */}
      {fanRays.map((r, i) => (
        <Ray key={i} a={r.a} b={r.b} f={0.42} />
      ))}

      {/* wyróżnione promienie: lampa → oko, lampa → książka → oko */}
      <SvgPart
        id="promien"
        anchor={[lerp(L.x, pupil.x, 0.3), lerp(L.y, pupil.y, 0.3) - 26]}
      >
        {lampa && (
          <Ray
            a={{ x: L.x + 14, y: L.y + 4 }}
            b={at(L, pupil, tLE)}
            strong={seesLamp}
            f={0.5}
          />
        )}
        {lampa && naStole && (
          <Ray
            a={{ x: L.x + 8, y: L.y + 12 }}
            b={at(L, P, tLB)}
            strong={bookLit}
            f={0.5}
          />
        )}
        {scatter.map((r, i) => (
          <Ray key={i} a={r.a} b={r.b} f={0.7} />
        ))}
        {bookLit && (
          <Ray a={P} b={at(P, pupil, tBE)} strong={seesBook} f={0.5} />
        )}
        {lampa && !seesLamp && tLE < 1 && (
          <circle
            cx={at(L, pupil, tLE).x}
            cy={at(L, pupil, tLE).y}
            r={4}
            fill={F.light}
          />
        )}
        {bookLit && !seesBook && tBE < 1 && (
          <circle
            cx={at(P, pupil, tBE).x}
            cy={at(P, pupil, tBE).y}
            r={4}
            fill={F.light}
          />
        )}
      </SvgPart>

      {/* lampa */}
      <SvgPart id="lampa" anchor={[L.x - 34, L.y - 30]}>
        <line
          x1={L.x}
          y1={ceil}
          x2={L.x}
          y2={L.y - 26}
          stroke={F.dim}
          strokeWidth={2}
        />
        <path
          d={`M${L.x - 22},${L.y - 6} L${L.x - 10},${L.y - 26} L${L.x + 10},${L.y - 26} L${L.x + 22},${L.y - 6} Z`}
          fill="#3b3650"
          stroke={F.muted}
          strokeWidth={1.5}
        />
        <circle
          cx={L.x}
          cy={L.y}
          r={12}
          fill={lampa ? F.light : "#2a2838"}
          stroke={lampa ? F.light : F.dim}
          strokeWidth={1.5}
        />
        <text
          x={L.x}
          y={L.y + 40}
          textAnchor="middle"
          fontSize={17}
          fill={lampa ? F.light : F.dim}
          fontFamily={FONT}
        >
          lampa
        </text>
      </SvgPart>

      {/* książka */}
      <SvgPart id="ksiazka" anchor={[bookX + 40, tableY + 34]}>
        {naStole && (
          <>
            <g {...dragBook.bind}>
              <rect
                x={book.x - 10}
                y={book.y - 20}
                width={bw + 20}
                height={bh + 30}
                fill="transparent"
              />
              <rect
                x={book.x}
                y={book.y}
                width={bw}
                height={bh}
                rx={2}
                fill={bookLit ? "#9d8cf5" : "#262338"}
                stroke={bookLit ? "#d9d2ff" : "#3a3650"}
                strokeWidth={1.5}
              />
              <rect
                x={book.x + 3}
                y={book.y + 3}
                width={bw - 6}
                height={4}
                fill={bookLit ? "#f2f1f8" : "#2f2c40"}
              />
            </g>
            <text
              x={bookX}
              y={tableY + 32}
              textAnchor="middle"
              fontSize={17}
              fill={bookLit ? F.text : F.dim}
              fontFamily={FONT}
            >
              książka
            </text>
          </>
        )}
      </SvgPart>

      {/* zasłona */}
      {zaslona && (
        <SvgPart id="zaslona" anchor={[zx + 26, zTop + 16]}>
          <g {...dragZ.bind}>
            <rect
              x={zx - 22}
              y={zTop - 6}
              width={44}
              height={zh + 12}
              fill="transparent"
            />
            <line
              x1={zx}
              y1={ceil}
              x2={zx}
              y2={zTop}
              stroke={F.dim}
              strokeWidth={1}
              strokeOpacity={0.5}
            />
            <rect
              x={zRect.x}
              y={zRect.y}
              width={zRect.w}
              height={zRect.h}
              rx={2}
              fill="#14121f"
              stroke={F.muted}
              strokeWidth={1.5}
            />
          </g>
        </SvgPart>
      )}

      {/* oko */}
      <SvgPart id="oko" anchor={[E.x + 4, E.y + 38]}>
        <g {...dragEye.bind}>
          <rect
            x={E.x - 32}
            y={E.y - 30}
            width={62}
            height={60}
            fill="transparent"
          />
          <Eye x={E.x} y={E.y} lit={sees.length > 0} />
        </g>
      </SvgPart>

      {/* odczyt */}
      <text
        x={20}
        y={426}
        fontSize={18}
        fontWeight={600}
        fill={sees.length ? F.accent : F.muted}
        fontFamily={FONT}
      >
        {status}
      </text>
    </>
  );
}

/* ───────────────────────── tryb „kartoniki” ───────────────────────── */

function Kartoniki({ W }: { W: number }) {
  const scene = useScene();
  const przesun = clamp(Number(useSceneValue("przesun", 0)), 0, 3);
  const nitka = !!useSceneValue("nitka", false);

  const cy = 236;
  const cm = 14; // px na 1 cm (otworek ma średnicę 1 cm)
  const hr = cm / 2;
  const S: Pt = { x: 62, y: cy };
  const xs = [W * 0.32, W * 0.51, W * 0.7];
  const hy = [cy, cy - przesun * cm, cy];
  const E: Pt = { x: W - 46, y: cy };
  const cardTop = cy - 120;
  const cardBot = cy + 120;

  // przedziały nachyleń (dy/dx) promieni z punktowej latarki
  const sl = (x: number, y: number) => (y - S.y) / (x - S.x);
  let I: [number, number] | null = [-0.55, 0.55];
  const segs: { x0: number; x1: number; I: [number, number] }[] = [];
  const spots: { x: number; y0: number; y1: number }[] = [];
  let stopped = -1;
  xs.forEach((x, i) => {
    if (!I) return;
    const prevX = i === 0 ? S.x + 18 : xs[i - 1]!;
    segs.push({ x0: prevX, x1: x, I });
    const hole: [number, number] = [sl(x, hy[i]! - hr), sl(x, hy[i]! + hr)];
    const lo = Math.max(I[0], hole[0]);
    const hi = Math.min(I[1], hole[1]);
    // to, co trafiło w tekturkę obok otworka – jasna plamka na tekturce
    const yA = S.y + I[0] * (x - S.x);
    const yB = S.y + I[1] * (x - S.x);
    if (yA < hy[i]! - hr)
      spots.push({
        x,
        y0: Math.max(cardTop, yA),
        y1: Math.min(hy[i]! - hr, yB),
      });
    if (yB > hy[i]! + hr)
      spots.push({
        x,
        y0: Math.max(hy[i]! + hr, yA),
        y1: Math.min(cardBot, yB),
      });
    if (lo < hi) I = [lo, hi];
    else {
      I = null;
      stopped = i;
    }
  });
  const pupil: [number, number] = [
    sl(E.x - 14, E.y - 6),
    sl(E.x - 14, E.y + 6),
  ];
  let sees = false;
  if (I) {
    segs.push({ x0: xs[2]!, x1: E.x - 14, I });
    sees = Math.max(I[0], pupil[0]) < Math.min(I[1], pupil[1]);
  }
  const yAt = (x: number, s: number) => S.y + s * (x - S.x);

  const drag = useDrag((p) => {
    const v = Math.round(clamp((cy - p.y) / cm, 0, 3) * 10) / 10;
    if (v !== przesun) scene.setValue("przesun", v);
  });

  const card = (i: number) => (
    <g>
      <rect
        x={xs[i]! - 5}
        y={cardTop}
        width={10}
        height={hy[i]! - hr - cardTop}
        fill="#8a7a63"
      />
      <rect
        x={xs[i]! - 5}
        y={hy[i]! + hr}
        width={10}
        height={cardBot - hy[i]! - hr}
        fill="#8a7a63"
      />
    </g>
  );

  const status = sees
    ? "Oko widzi światło latarki"
    : stopped >= 0
      ? `Światło zatrzymało się na tekturce nr ${stopped + 1}`
      : "Oko nie widzi światła";

  return (
    <>
      {/* wiązka – wielokąty między skrajnymi promieniami */}
      <SvgPart id="wiazka" anchor={[lerp(xs[0]!, xs[1]!, 0.5), cy + 52]}>
        {segs.map((s, i) => (
          <path
            key={i}
            d={`M${s.x0},${yAt(s.x0, s.I[0])} L${s.x1},${yAt(s.x1, s.I[0])} L${s.x1},${yAt(s.x1, s.I[1])} L${s.x0},${yAt(s.x0, s.I[1])} Z`}
            fill={F.light}
            fillOpacity={i === 0 ? 0.13 : 0.55}
          />
        ))}
        {spots.map((s, i) => (
          <rect
            key={i}
            x={s.x - 7}
            y={s.y0}
            width={4}
            height={Math.max(0, s.y1 - s.y0)}
            fill={F.light}
          />
        ))}
        {segs.length > 1 && (
          <path
            d={head(
              {
                x: segs[1]!.x0,
                y: yAt(segs[1]!.x0, (segs[1]!.I[0] + segs[1]!.I[1]) / 2),
              },
              {
                x: segs[1]!.x1,
                y: yAt(segs[1]!.x1, (segs[1]!.I[0] + segs[1]!.I[1]) / 2),
              },
              0.5,
              10,
            )}
            fill={F.light}
          />
        )}
      </SvgPart>

      <SvgPart id="latarka" anchor={[S.x - 18, S.y - 44]}>
        <rect
          x={S.x - 52}
          y={S.y - 12}
          width={46}
          height={24}
          rx={5}
          fill="#3b3650"
          stroke={F.muted}
          strokeWidth={1.5}
        />
        <path
          d={`M${S.x - 8},${S.y - 18} L${S.x + 4},${S.y - 18} L${S.x + 4},${S.y + 18} L${S.x - 8},${S.y + 18} Z`}
          fill="#4a445c"
          stroke={F.muted}
          strokeWidth={1.5}
        />
        <circle cx={S.x + 4} cy={S.y} r={5} fill={F.light} />
        <text
          x={S.x - 24}
          y={S.y + 44}
          textAnchor="middle"
          fontSize={17}
          fill={F.muted}
          fontFamily={FONT}
        >
          latarka
        </text>
      </SvgPart>

      {card(0)}
      <SvgPart id="kartonik" anchor={[xs[1]! + 30, cardTop + 10]}>
        <g {...drag.bind}>
          <rect
            x={xs[1]! - 22}
            y={cardTop - 4}
            width={44}
            height={cardBot - cardTop + 8}
            fill="transparent"
          />
          {card(1)}
        </g>
        {przesun > 0 && (
          <text
            x={xs[1]!}
            y={cardBot + 30}
            textAnchor="middle"
            fontSize={17}
            fill={F.text}
            fontFamily={FONT}
          >
            o {fmt(przesun, 1)} cm
          </text>
        )}
      </SvgPart>
      {card(2)}
      {[0, 1, 2].map((i) => (
        <text
          key={i}
          x={xs[i]!}
          y={cardTop - 12}
          textAnchor="middle"
          fontSize={17}
          fill={F.muted}
          fontFamily={FONT}
        >
          {i + 1}
        </text>
      ))}

      {nitka && (
        <SvgPart
          id="nitka"
          anchor={[lerp(xs[1]!, xs[2]!, 0.5), Math.min(hy[1]!, hy[2]!) - 24]}
        >
          <polyline
            points={xs.map((x, i) => `${x},${hy[i]}`).join(" ")}
            fill="none"
            stroke={F.text}
            strokeWidth={1.6}
            strokeDasharray="2 4"
          />
          <line
            x1={xs[0]! - 30}
            y1={cy}
            x2={xs[0]!}
            y2={cy}
            stroke={F.text}
            strokeWidth={1.6}
            strokeDasharray="2 4"
          />
          <line
            x1={xs[2]!}
            y1={cy}
            x2={xs[2]! + 30}
            y2={cy}
            stroke={F.text}
            strokeWidth={1.6}
            strokeDasharray="2 4"
          />
        </SvgPart>
      )}

      <SvgPart id="oko" anchor={[E.x, E.y + 40]}>
        <Eye x={E.x} y={E.y} lit={sees} />
      </SvgPart>

      <text
        x={20}
        y={48}
        fontSize={18}
        fontWeight={600}
        fill={sees ? F.accent : F.muted}
        fontFamily={FONT}
      >
        {status}
      </text>
      <text
        x={20}
        y={cardBot + 70}
        fontSize={16}
        fill={F.dim}
        fontFamily={FONT}
      >
        widok z boku · otworki mają średnicę 1 cm
      </text>
    </>
  );
}

/* ───────────────────────── tryb „wiązki” ───────────────────────── */

function Wiazki({ W }: { W: number }) {
  const rodzaj = String(useSceneValue("wiazka", "rozbiezna"));
  const jeden = !!useSceneValue("promien", false);
  const cy = 230;
  const n = 7;
  const rays: { a: Pt; b: Pt; c?: Pt }[] = [];
  let source: ReactNode = null;
  let lens: ReactNode = null;
  const x0 = 70;
  const xEnd = W - 30;
  let label = "";
  if (rodzaj === "rownolegla") {
    label = "wiązka równoległa";
    for (let i = 0; i < n; i++) {
      const y = cy + (i - (n - 1) / 2) * 22;
      rays.push({ a: { x: x0 + 20, y }, b: { x: xEnd, y } });
    }
    source = (
      <path
        d={`M10,${cy - 150} A 190 190 0 0 1 10,${cy + 150} L0,${cy + 150} L0,${cy - 150} Z`}
        fill={F.light}
      />
    );
  } else if (rodzaj === "zbiezna") {
    label = "wiązka zbieżna";
    const xl = W * 0.36;
    const f = Math.min(W * 0.34, 260);
    const Fp: Pt = { x: xl + f, y: cy };
    for (let i = 0; i < n; i++) {
      const y = cy + (i - (n - 1) / 2) * 22;
      const a = { x: x0 + 20, y };
      const b = { x: xl, y };
      // za ogniskiem promień biegnie dalej prosto (rozchodzi się)
      const t = (xEnd - xl) / (Fp.x - xl);
      rays.push({
        a,
        b,
        c: { x: xl + (Fp.x - xl) * t, y: y + (Fp.y - y) * t },
      });
    }
    source = (
      <path
        d={`M10,${cy - 150} A 190 190 0 0 1 10,${cy + 150} L0,${cy + 150} L0,${cy - 150} Z`}
        fill={F.light}
      />
    );
    lens = (
      <SvgPart id="soczewka" anchor={[xl, cy - 108]}>
        <ellipse
          cx={xl}
          cy={cy}
          rx={13}
          ry={92}
          fill="rgba(111,205,230,0.18)"
          stroke={F.cold}
          strokeWidth={1.8}
        />
        <circle cx={Fp.x} cy={Fp.y} r={5} fill={F.text} />
        <text
          x={Fp.x}
          y={cy + 118}
          textAnchor="middle"
          fontSize={17}
          fill={F.muted}
          fontFamily={FONT}
        >
          punkt skupienia
        </text>
        <text
          x={xl}
          y={cy + 118}
          textAnchor="middle"
          fontSize={17}
          fill={F.cold}
          fontFamily={FONT}
        >
          lupa
        </text>
      </SvgPart>
    );
  } else {
    label = "wiązka rozbieżna";
    const S = { x: x0 + 10, y: cy };
    for (let i = 0; i < n; i++) {
      const ang = rad(-36 + (72 * i) / (n - 1));
      // koniec: prawa krawędź albo góra/dół kadru – co pierwsze
      const tx = (xEnd - S.x) / Math.cos(ang);
      const ty =
        Math.abs(Math.sin(ang)) > 1e-6
          ? (Math.sin(ang) > 0 ? 400 - S.y : S.y - 70) / Math.abs(Math.sin(ang))
          : Infinity;
      const len = Math.min(tx, ty);
      rays.push({
        a: { x: S.x + Math.cos(ang) * 22, y: S.y + Math.sin(ang) * 22 },
        b: { x: S.x + Math.cos(ang) * len, y: S.y + Math.sin(ang) * len },
      });
    }
    source = <circle cx={S.x} cy={S.y} r={15} fill={F.light} />;
  }
  const mid = Math.floor(n / 2);
  return (
    <>
      <SvgPart id="zrodlo" anchor={[x0 - 16, cy - 108]}>
        {source}
        <text
          x={14}
          y={cy + 176}
          fontSize={17}
          fill={F.muted}
          fontFamily={FONT}
        >
          {rodzaj === "rozbiezna"
            ? "żarówka"
            : rodzaj === "rownolegla"
              ? "dalekie Słońce"
              : "dalekie Słońce"}
        </text>
      </SvgPart>
      <SvgPart id="wiazka" anchor={[W * 0.62, cy - 96]}>
        {rays.map((r, i) =>
          i === mid && jeden ? null : (
            <g key={i}>
              <Ray a={r.a} b={r.b} f={0.6} mid />
              {r.c && <Ray a={r.b} b={r.c} f={0.78} mid />}
            </g>
          ),
        )}
      </SvgPart>
      <SvgPart id="promien" anchor={[W * 0.5, cy + 30]}>
        {jeden && (
          <>
            <Ray a={rays[mid]!.a} b={rays[mid]!.b} strong f={0.6} />
            {rays[mid]!.c && <Ray a={rays[mid]!.b} b={rays[mid]!.c!} strong f={0.78} />}
            <text
              x={W * 0.5}
              y={cy - 14}
              textAnchor="middle"
              fontSize={17}
              fill={F.light}
              fontFamily={FONT}
            >
              promień
            </text>
          </>
        )}
      </SvgPart>
      {lens}
      <text
        x={20}
        y={48}
        fontSize={18}
        fontWeight={600}
        fill={F.accent}
        fontFamily={FONT}
      >
        {label}
      </text>
    </>
  );
}

const rad = (d: number) => (d * Math.PI) / 180;

export default function SwiatloIWidzenie() {
  const tryb = String(useSceneValue("tryb", "pokoj"));
  const [ref, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 420, 860, 760);
  return (
    <SvgStage
      ref={ref}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Bieg światła od źródła do oka"
    >
      {tryb === "kartoniki" ? (
        <Kartoniki W={W} />
      ) : tryb === "wiazki" ? (
        <Wiazki W={W} />
      ) : (
        <Pokoj W={W} />
      )}
    </SvgStage>
  );
}
