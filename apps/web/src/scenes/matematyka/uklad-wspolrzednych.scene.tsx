/**
 * Układ współrzędnych: „najpierw korytarzem x, potem windą y” (SVG).
 *
 * Krata z osiami X i Y. Tryby:
 * - „adres”: punkt P = (x, y) do przeciągania; droga z początku układu rysuje się po kolei – najpierw poziomo
 *   po osi X (korytarz), potem pionowo (winda); pod rysunkiem odczyt (x, y),
 * - „zamiana”: punkty A = (x, y) i B = (y, x) – ta sama para liczb w innej kolejności to inne miejsce,
 * - „cwiartki”: cztery ćwiartki I–IV; podświetla się ćwiartka punktu P (albo oś, gdy współrzędna jest zerem),
 * - „odleglosc”: dwa punkty A i B na tej samej prostej poziomej (kierunek „poziomo”) albo pionowej („pionowo”);
 *   skoki co kratkę, licznik kratek i rachunek przez oś (3 + 4 = 7) albo po jednej stronie (5 − 1 = 4),
 * - „prostokat”: prostokąt o bokach równoległych do osi (wierzchołki z params), długości boków, obwód i pole;
 *   `czwarty: false` ukrywa czwarty wierzchołek (zadanie „brakujący wierzchołek”).
 *
 * Elementy (id → YAML `parts`): "os-x", "os-y", "poczatek", "punkt", "korytarz", "winda", "zamieniony",
 * "cwiartka", "odcinek", "prostokat", "drugi".
 * Stan: tryb, x, y (punkt P / A – w lekcji jako suwaki `controls`, bo przeciąganie je przestawia), droga (bool:
 * rysuj drogę, domyślnie true), kierunek ("poziomo" | "pionowo"), ax, ay, bx, by (tryb odległość; przeciąganie
 * lokalne), x1, y1, x2, y2, nazwy (np. "ABCD"), czwarty, pole (bool – pokaż kratki pola) (tryb prostokąt),
 * xmin, xmax, ymin, ymax (params: zakres kraty, domyślnie −7…7 i −5…6).
 */
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, svgPoint, useElementSize, viewWidth } from "./plansza";

const H = 440;
const DUR = 1700;

/** Animacja drogi 0 → 1 uruchamiana od nowa, gdy zmienia się `key` (np. współrzędne punktu). */
function useReplay(key: string, enabled: boolean, paused: boolean) {
  const [t, setT] = useState(1);
  useEffect(() => {
    if (!enabled || paused) {
      setT(1);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const v = Math.min(1, Math.max(0, now - t0) / DUR);
      setT(v);
      if (v < 1) raf = requestAnimationFrame(tick);
    };
    setT(0);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [key, enabled]); // eslint-disable-line react-hooks/exhaustive-deps
  return paused ? 1 : t;
}

const int = (v: unknown, d: number) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? n : d;
};

export default function UkladWspolrzednych() {
  const scene = useScene();
  const tryb = String(useSceneValue("tryb", "adres"));
  const xmin = int(useSceneValue("xmin", -7), -7);
  const xmax = int(useSceneValue("xmax", 7), 7);
  const ymin = int(useSceneValue("ymin", -5), -5);
  const ymax = int(useSceneValue("ymax", 6), 6);
  const cX = (v: number) => Math.max(xmin, Math.min(xmax, Math.round(v)));
  const cY = (v: number) => Math.max(ymin, Math.min(ymax, Math.round(v)));
  const px = cX(int(useSceneValue("x", -4), -4));
  const py = cY(int(useSceneValue("y", 2), 2));
  const droga = !!useSceneValue("droga", true);
  const kierunek = String(useSceneValue("kierunek", "poziomo"));
  const axIn = cX(int(useSceneValue("ax", -3), -3));
  const ayIn = cY(int(useSceneValue("ay", 1), 1));
  const bxIn = cX(int(useSceneValue("bx", 4), 4));
  const byIn = cY(int(useSceneValue("by", 5), 5));
  const x1 = cX(int(useSceneValue("x1", -3), -3));
  const y1 = cY(int(useSceneValue("y1", 1), 1));
  const x2 = cX(int(useSceneValue("x2", 4), 4));
  const y2 = cY(int(useSceneValue("y2", 5), 5));
  const nazwy = String(useSceneValue("nazwy", "ABCD")).padEnd(4, " ");
  const czwarty = !!useSceneValue("czwarty", true);
  const pole = !!useSceneValue("pole", false);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 900);
  const narrow = W < 620;

  // tryb odległość: punkty przeciągane lokalnie (wracają do ustawień kroku przy zmianie kroku)
  const [ab, setAb] = useState({ ax: axIn, ay: ayIn, bx: bxIn, by: byIn });
  const abKey = `${axIn}|${ayIn}|${bxIn}|${byIn}|${kierunek}|${scene.step}`;
  useEffect(() => setAb({ ax: axIn, ay: ayIn, bx: bxIn, by: byIn }), [abKey]); // eslint-disable-line react-hooks/exhaustive-deps
  const A = { x: ab.ax, y: ab.ay };
  const B = kierunek === "pionowo" ? { x: ab.ax, y: ab.by } : { x: ab.bx, y: ab.ay };

  /* ── geometria kraty ── */
  const bottomText = 74;
  const nx = xmax - xmin;
  const ny = ymax - ymin;
  const u = Math.min((W - (narrow ? 28 : 60)) / (nx + 0.8), (H - bottomText - 24) / (ny + 0.8));
  const gw = nx * u;
  const gh = ny * u;
  const L = (W - gw) / 2;
  const T = 16 + ((H - bottomText - 16) - gh) / 2;
  const X = (v: number) => L + (v - xmin) * u;
  const Y = (v: number) => T + (ymax - v) * u;
  const x0 = X(0);
  const y0 = Y(0);
  const fs = narrow ? 15 : u < 30 ? 14 : 15;

  /* ── przeciąganie ── */
  const dragging = useRef<"p" | "a" | "b" | null>(null);
  const moveTo = (e: PointerEvent<SVGElement>) => {
    const pt = svgPoint(svgRef.current, e.clientX, e.clientY);
    const d = dragging.current;
    if (!pt || !d) return;
    const gx = cX(xmin + (pt.x - L) / u);
    const gy = cY(ymax - (pt.y - T) / u);
    if (d === "p") {
      if (gx !== px) scene.setValue("x", gx);
      if (gy !== py) scene.setValue("y", gy);
    } else if (d === "a") setAb((s) => (s.ax === gx && s.ay === gy ? s : { ...s, ax: gx, ay: gy }));
    else setAb((s) => (kierunek === "pionowo" ? (s.by === gy ? s : { ...s, by: gy }) : s.bx === gx ? s : { ...s, bx: gx }));
  };
  const drag = (which: "p" | "a" | "b") => ({
    onPointerDown: (e: PointerEvent<SVGElement>) => {
      e.stopPropagation();
      dragging.current = which;
      setDrag(true);
      (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
    },
    onPointerMove: moveTo,
    onPointerUp: () => {
      dragging.current = null;
      setDrag(false);
    },
    onPointerCancel: () => {
      dragging.current = null;
      setDrag(false);
    },
    style: { cursor: "grab" },
  });
  const [isDrag, setDrag] = useState(false);

  const pathMode = tryb === "adres" || tryb === "zamiana" || tryb === "cwiartki";
  const t = useReplay(`${tryb}|${px}|${py}|${scene.step}`, scene.motion > 0 && pathMode && droga, isDrag);
  const sel = scene.active ?? scene.focus;

  /* ── droga: korytarz (x), potem winda (y) ── */
  const walk = (x: number, y: number, tt: number, col: { x: string; y: string }, dashed = false, idx = "") => {
    const tx = Math.min(1, tt * 2);
    const ty = Math.max(0, tt * 2 - 1);
    const ex = X(x * tx);
    const ey = Y(y * ty);
    return (
      <g pointerEvents="none" key={`walk${idx}`}>
        {x !== 0 && <line x1={x0} y1={y0} x2={ex} y2={y0} stroke={col.x} strokeWidth={5} strokeLinecap="round" strokeDasharray={dashed ? "8 7" : undefined} />}
        {ty > 0 && y !== 0 && <line x1={X(x)} y1={y0} x2={X(x)} y2={ey} stroke={col.y} strokeWidth={5} strokeLinecap="round" strokeDasharray={dashed ? "8 7" : undefined} />}
        {tt < 1 && <circle cx={ty > 0 ? X(x) : ex} cy={ty > 0 ? ey : y0} r={7} fill={P.text} />}
      </g>
    );
  };
  const walkLabels = (x: number, y: number, tt: number) => (
    <g pointerEvents="none">
      {tt >= 0.5 && (
        <text x={(x0 + X(x)) / 2} y={y0 - 12} textAnchor="middle" fontSize={fs + 1} fontWeight={700} fill={P.x} fontFamily={FONT}>
          x = {liczba(x)}
        </text>
      )}
      {tt >= 1 && y !== 0 && (
        <text x={X(x) + (x < 0 ? -10 : 10)} y={(y0 + Y(y)) / 2 + 5} textAnchor={x < 0 ? "end" : "start"} fontSize={fs + 1} fontWeight={700} fill={P.y} fontFamily={FONT}>
          y = {liczba(y)}
        </text>
      )}
    </g>
  );

  const dot = (x: number, y: number, col: string, label: string, dx = 12, dy = -12) => (
    <g pointerEvents="none">
      <circle cx={X(x)} cy={Y(y)} r={9} fill={col} stroke="#0b0a1c" strokeWidth={2} />
      <text x={X(x) + dx} y={Y(y) + dy} textAnchor={dx < 0 ? "end" : "start"} fontSize={fs + 3} fontWeight={700} fill={col} fontFamily={FONT}>
        {label}
      </text>
    </g>
  );

  /* ── teksty ── */
  let line1 = "";
  let line2 = "";
  let c1: string = P.text;
  const krok = (v: number, plus: string, minus: string) => (v === 0 ? "" : `${Math.abs(v)} ${v > 0 ? plus : minus}`);
  const opis = (x: number, y: number) => {
    const a1 = krok(x, "w prawo", "w lewo");
    const b1 = krok(y, "w górę", "w dół");
    if (!a1 && !b1) return "stoimy w początku układu";
    if (!a1) return `korytarzem 0, windą ${b1}`;
    if (!b1) return `korytarzem ${a1}, bez windy`;
    return `najpierw ${a1}, potem ${b1}`;
  };
  const cw = (x: number, y: number) => {
    if (x === 0 && y === 0) return "początek układu – żadna ćwiartka";
    if (y === 0) return "leży na osi X – żadna ćwiartka";
    if (x === 0) return "leży na osi Y – żadna ćwiartka";
    const q = x > 0 ? (y > 0 ? "I" : "IV") : y > 0 ? "II" : "III";
    return `${q} ćwiartka: x ${x > 0 ? ">" : "<"} 0, y ${y > 0 ? ">" : "<"} 0`;
  };
  const pt = (x: number, y: number) => `(${liczba(x)}, ${liczba(y)})`;

  if (tryb === "adres") {
    line1 = `P = ${pt(px, py)}`;
    line2 = opis(px, py);
    c1 = P.accent;
  } else if (tryb === "zamiana") {
    line1 = px === py ? `A = B = ${pt(px, py)}` : `A = ${pt(px, py)}  ≠  B = ${pt(py, px)}`;
    line2 = px === py ? "gdy x = y, zamiana nic nie zmienia" : "te same liczby, inna kolejność – inne miejsce";
    c1 = P.accent;
  } else if (tryb === "cwiartki") {
    line1 = `P = ${pt(px, py)}`;
    line2 = cw(px, py);
    c1 = P.accent;
  } else if (tryb === "odleglosc") {
    const poz = kierunek !== "pionowo";
    const p = poz ? Math.min(A.x, B.x) : Math.min(A.y, B.y);
    const q = poz ? Math.max(A.x, B.x) : Math.max(A.y, B.y);
    const d = q - p;
    c1 = P.accent;
    const co = poz ? "x" : "y";
    line1 = `${nazwy[0]}${nazwy[1]} = ${d}  ·  odcinek ${poz ? `poziomy (y = ${liczba(A.y)})` : `pionowy (x = ${liczba(A.x)})`}`;
    if (d === 0) line2 = "oba końce w tym samym miejscu";
    else if (p < 0 && q > 0) line2 = `${co}: od ${liczba(p)} do ${liczba(q)} przez oś: ${-p} + ${q} = ${d}`;
    else if (p === 0 || q === 0) line2 = `${co}: od ${liczba(p)} do ${liczba(q)}: ${d}`;
    else if (q < 0) line2 = `${co}: od ${liczba(p)} do ${liczba(q)}: ${-p} − ${-q} = ${d}`;
    else line2 = `${co}: od ${liczba(p)} do ${liczba(q)}: ${q} − ${p} = ${d}`;
  } else {
    const a = Math.abs(x2 - x1);
    const b = Math.abs(y2 - y1);
    if (!czwarty) {
      line1 = `${nazwy[3]} = ?`;
      line2 = `x jak u ${nazwy[0]}, y jak u ${nazwy[2]}`;
      c1 = P.warn;
    } else if (pole) {
      line1 = `pole: ${a} · ${b} = ${a * b}`;
      line2 = `tyle kratek mieści się w środku`;
      c1 = P.accent;
    } else {
      line1 = `boki: ${a} i ${b}`;
      line2 = `obwód: 2 · ${a} + 2 · ${b} = ${2 * a + 2 * b}`;
      c1 = P.accent;
    }
  }

  /* ── ćwiartki ── */
  const quads = [
    { n: "I", x: (x0 + X(xmax)) / 2, y: (Y(ymax) + y0) / 2, on: px > 0 && py > 0, r: [x0, Y(ymax), X(xmax) - x0, y0 - Y(ymax)] },
    { n: "II", x: (X(xmin) + x0) / 2, y: (Y(ymax) + y0) / 2, on: px < 0 && py > 0, r: [X(xmin), Y(ymax), x0 - X(xmin), y0 - Y(ymax)] },
    { n: "III", x: (X(xmin) + x0) / 2, y: (y0 + Y(ymin)) / 2, on: px < 0 && py < 0, r: [X(xmin), y0, x0 - X(xmin), Y(ymin) - y0] },
    { n: "IV", x: (x0 + X(xmax)) / 2, y: (y0 + Y(ymin)) / 2, on: px > 0 && py < 0, r: [x0, y0, X(xmax) - x0, Y(ymin) - y0] },
  ];

  /* ── prostokąt ── */
  const rx0 = Math.min(x1, x2);
  const rx1 = Math.max(x1, x2);
  const ry0 = Math.min(y1, y2);
  const ry1 = Math.max(y1, y2);
  const verts: { n: string; x: number; y: number }[] = [
    { n: nazwy[0]!, x: x1, y: y1 },
    { n: nazwy[1]!, x: x2, y: y1 },
    { n: nazwy[2]!, x: x2, y: y2 },
    { n: nazwy[3]!, x: x1, y: y2 },
  ];

  /* ── odcinek ── */
  const poz = kierunek !== "pionowo";
  const segP = poz ? Math.min(A.x, B.x) : Math.min(A.y, B.y);
  const segQ = poz ? Math.max(A.x, B.x) : Math.max(A.y, B.y);
  const hops: number[] = [];
  for (let v = segP; v < segQ; v++) hops.push(v);

  const ticksX: number[] = [];
  for (let v = xmin; v <= xmax; v++) ticksX.push(v);
  const ticksY: number[] = [];
  for (let v = ymin; v <= ymax; v++) ticksY.push(v);
  const every = u < 26 ? 2 : 1;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${line1}. ${line2}`} style={{ touchAction: "none" }}>
      {/* ćwiartki */}
      {tryb === "cwiartki" && (
        <SvgPart id="cwiartka" anchor={(() => {
          const q = quads.find((qq) => qq.on) ?? quads[0]!;
          return [q.x, q.y - 30] as [number, number];
        })()}>
          {quads.map((q) => (
            <g key={q.n}>
              <rect x={q.r[0]} y={q.r[1]} width={q.r[2]} height={q.r[3]} fill={P.accent} fillOpacity={q.on ? 0.1 : 0} />
              <text x={q.x} y={q.y + 10} textAnchor="middle" fontSize={narrow ? 26 : 32} fontWeight={700} fill={q.on ? P.accent : P.text} opacity={q.on ? 0.95 : 0.3} fontFamily={FONT} pointerEvents="none">
                {q.n}
              </text>
            </g>
          ))}
        </SvgPart>
      )}

      {/* krata */}
      <g pointerEvents="none">
        {ticksX.map((v) => (
          <line key={`gx${v}`} x1={X(v)} x2={X(v)} y1={Y(ymax)} y2={Y(ymin)} stroke="rgba(242,241,248,0.1)" strokeWidth={1} />
        ))}
        {ticksY.map((v) => (
          <line key={`gy${v}`} x1={X(xmin)} x2={X(xmax)} y1={Y(v)} y2={Y(v)} stroke="rgba(242,241,248,0.1)" strokeWidth={1} />
        ))}
      </g>

      {/* prostokąt: pole i boki */}
      {tryb === "prostokat" && (
        <SvgPart id="prostokat" anchor={[X(rx1) + 18, Y(ry1) - 18]}>
          {pole &&
            Array.from({ length: (rx1 - rx0) * (ry1 - ry0) }, (_, i) => {
              const cx = rx0 + (i % (rx1 - rx0));
              const cy = ry0 + Math.floor(i / (rx1 - rx0));
              return <rect key={i} x={X(cx) + 2} y={Y(cy + 1) + 2} width={u - 4} height={u - 4} rx={3} fill={P.accent} fillOpacity={0.16} />;
            })}
          <path
            d={czwarty ? `M${X(rx0)},${Y(ry0)} H${X(rx1)} V${Y(ry1)} H${X(rx0)} Z` : `M${X(x1)},${Y(y2)} M${X(x1)},${Y(y1)} L${X(x2)},${Y(y1)} L${X(x2)},${Y(y2)}`}
            fill={czwarty ? P.accent : "none"}
            fillOpacity={0.05}
            stroke={P.accent}
            strokeWidth={3}
            strokeLinejoin="round"
          />
          {!czwarty && <path d={`M${X(x2)},${Y(y2)} L${X(x1)},${Y(y2)} L${X(x1)},${Y(y1)}`} fill="none" stroke={P.accent} strokeWidth={2} strokeDasharray="6 6" opacity={0.6} />}
          {czwarty && !pole && (
            <g pointerEvents="none">
              <text x={(X(rx0) + X(rx1)) / 2} y={Y(ry0) + 22} textAnchor="middle" fontSize={fs + 2} fontWeight={700} fill={P.x} fontFamily={FONT}>
                {rx1 - rx0}
              </text>
              <text x={X(rx1) + 10} y={(Y(ry0) + Y(ry1)) / 2 + 5} fontSize={fs + 2} fontWeight={700} fill={P.y} fontFamily={FONT}>
                {ry1 - ry0}
              </text>
            </g>
          )}
        </SvgPart>
      )}

      {/* osie */}
      <SvgPart id="os-x" anchor={[X(xmax) - 4, y0 - 28]}>
        <line x1={X(xmin) - 6} x2={X(xmax) + 14} y1={y0} y2={y0} stroke={P.line} strokeWidth={2.5} />
        <path d={`M${X(xmax) + 20},${y0} L${X(xmax) + 8},${y0 - 7} L${X(xmax) + 8},${y0 + 7} Z`} fill={P.text} />
        <line x1={X(xmin)} x2={X(xmax)} y1={y0} y2={y0} stroke="transparent" strokeWidth={18} />
        <text x={X(xmax) + 6} y={y0 - 12} fontSize={fs + 2} fontWeight={700} fill={P.x} fontFamily={FONT} pointerEvents="none">
          X
        </text>
        {ticksX.map((v) =>
          v !== 0 && v % every === 0 ? (
            <text key={v} x={X(v)} y={y0 + 18} textAnchor="middle" fontSize={fs} fill={P.muted} fontFamily={FONT} pointerEvents="none">
              {liczba(v)}
            </text>
          ) : null,
        )}
      </SvgPart>
      <SvgPart id="os-y" anchor={[x0 + 28, Y(ymax) + 4]}>
        <line x1={x0} x2={x0} y1={Y(ymin) + 6} y2={Y(ymax) - 14} stroke={P.line} strokeWidth={2.5} />
        <path d={`M${x0},${Y(ymax) - 20} L${x0 - 7},${Y(ymax) - 8} L${x0 + 7},${Y(ymax) - 8} Z`} fill={P.text} />
        <line x1={x0} x2={x0} y1={Y(ymin)} y2={Y(ymax)} stroke="transparent" strokeWidth={18} />
        <text x={x0 + 14} y={Y(ymax) - 6} textAnchor="start" fontSize={fs + 2} fontWeight={700} fill={P.y} fontFamily={FONT} pointerEvents="none">
          Y
        </text>
        {ticksY.map((v) =>
          v !== 0 && v % every === 0 ? (
            <text key={v} x={x0 - 7} y={Y(v) + 5} textAnchor="end" fontSize={fs} fill={P.muted} fontFamily={FONT} pointerEvents="none">
              {liczba(v)}
            </text>
          ) : null,
        )}
      </SvgPart>
      <SvgPart id="poczatek" anchor={[x0 - 24, y0 + 30]}>
        <circle cx={x0} cy={y0} r={5} fill={P.text} />
        <circle cx={x0} cy={y0} r={14} fill="transparent" />
        <text x={x0 + 5} y={y0 + 17} textAnchor="start" fontSize={fs - 1} fontWeight={700} fill={P.text} fontFamily={FONT} pointerEvents="none">
          O
        </text>
      </SvgPart>

      {/* droga i punkty */}
      {pathMode && droga && (
        <>
          {tryb === "zamiana" && px !== py && (
            <SvgPart id="zamieniony" anchor={[X(py) + 26, Y(px) + 28]}>
              {walk(py, px, t, { x: P.warn, y: P.warn }, true, "b")}
              <circle cx={X(py)} cy={Y(px)} r={16} fill="transparent" />
            </SvgPart>
          )}
          <SvgPart id="korytarz" anchor={[(x0 + X(px)) / 2, y0 + (py >= 0 ? 44 : -34)]}>
            {px !== 0 && <line x1={x0} y1={y0} x2={X(px * Math.min(1, t * 2))} y2={y0} stroke={P.x} strokeWidth={5} strokeLinecap="round" />}
            {t < 0.5 && <circle cx={X(px * t * 2)} cy={y0} r={7} fill={P.text} />}
            <line x1={x0} x2={X(px)} y1={y0} y2={y0} stroke="transparent" strokeWidth={16} />
          </SvgPart>
          <SvgPart id="winda" anchor={[X(px) + (px < 0 ? -30 : 30), (y0 + Y(py)) / 2 - 18]}>
            {t > 0.5 && py !== 0 && (
              <line x1={X(px)} y1={y0} x2={X(px)} y2={Y(py * Math.max(0, t * 2 - 1))} stroke={P.y} strokeWidth={5} strokeLinecap="round" />
            )}
            {t > 0.5 && t < 1 && <circle cx={X(px)} cy={Y(py * Math.max(0, t * 2 - 1))} r={7} fill={P.text} />}
            <line x1={X(px)} x2={X(px)} y1={y0} y2={Y(py)} stroke="transparent" strokeWidth={16} />
          </SvgPart>
          {walkLabels(px, py, t)}
        </>
      )}

      {pathMode && (
        <>
          {tryb === "zamiana" && px !== py && (
            <>
              {(!droga || t >= 1) && dot(py, px, P.warn, `B${pt(py, px)}`, py < 0 ? -12 : 12, px < 0 ? 26 : -12)}
              <circle cx={X(py)} cy={Y(px)} r={22} fill="transparent" pointerEvents="none" />
            </>
          )}
          <SvgPart id="punkt" anchor={[X(px) + (px < 0 ? -34 : 34), Y(py) + 30]}>
            {(!droga || t >= 1) && dot(px, py, P.accent, `${tryb === "zamiana" ? "A" : "P"}${pt(px, py)}`, px < 0 ? -12 : 12, py < 0 ? 26 : -12)}
            {droga && t < 1 && <circle cx={X(px)} cy={Y(py)} r={9} fill="none" stroke={P.accent} strokeWidth={2} strokeDasharray="3 4" />}
            <circle cx={X(px)} cy={Y(py)} r={24} fill="transparent" {...drag("p")} />
          </SvgPart>
        </>
      )}

      {/* odcinek poziomy / pionowy */}
      {tryb === "odleglosc" && (
        <>
          <SvgPart id="odcinek" anchor={poz ? [(X(A.x) + X(B.x)) / 2, Y(A.y) + 40] : [X(A.x) + 40, (Y(A.y) + Y(B.y)) / 2]}>
            <line x1={X(A.x)} y1={Y(A.y)} x2={X(B.x)} y2={Y(B.y)} stroke={P.accent} strokeWidth={4} strokeLinecap="round" />
            {hops.map((v) => {
              const a0 = poz ? [X(v), Y(A.y)] : [X(A.x), Y(v)];
              const a1 = poz ? [X(v + 1), Y(A.y)] : [X(A.x), Y(v + 1)];
              const c = poz ? [(a0[0]! + a1[0]!) / 2, Y(A.y) - u * 0.7] : [X(A.x) - u * 0.7, (a0[1]! + a1[1]!) / 2];
              return <path key={v} d={`M${a0[0]},${a0[1]} Q${c[0]},${c[1]} ${a1[0]},${a1[1]}`} fill="none" stroke={poz ? P.x : P.y} strokeWidth={2} opacity={0.8} />;
            })}
            {segP < 0 && segQ > 0 &&
              [
                [segP, 0],
                [0, segQ],
              ].map(([p, q], i) => {
                const m = (p! + q!) / 2;
                const tx = poz ? X(m) : X(A.x) + 16;
                const ty = poz ? Y(A.y) + 24 : Y(m) + 5;
                return (
                  <text key={i} x={tx} y={ty} textAnchor={poz ? "middle" : "start"} fontSize={fs + 2} fontWeight={700} fill={poz ? P.x : P.y} fontFamily={FONT} pointerEvents="none">
                    {q! - p!}
                  </text>
                );
              })}
            <line x1={X(A.x)} y1={Y(A.y)} x2={X(B.x)} y2={Y(B.y)} stroke="transparent" strokeWidth={18} />
          </SvgPart>
          <SvgPart id="drugi" anchor={poz ? [X(B.x) + 30, Y(B.y) + 30] : [X(B.x) + 30, Y(B.y) - 26]}>
            {dot(B.x, B.y, P.accent, `${nazwy[1]}${pt(B.x, B.y)}`, poz ? (B.x >= A.x ? 14 : -14) : 14, poz ? 6 : B.y >= A.y ? -8 : 20)}
            <circle cx={X(B.x)} cy={Y(B.y)} r={24} fill="transparent" {...drag("b")} />
          </SvgPart>
          <SvgPart id="punkt" anchor={[X(A.x) - 30, Y(A.y) + 30]}>
            {dot(A.x, A.y, P.accent, `${nazwy[0]}${pt(A.x, A.y)}`, poz ? (A.x > B.x ? 14 : -14) : 14, poz ? 6 : A.y > B.y ? -8 : 20)}
            <circle cx={X(A.x)} cy={Y(A.y)} r={24} fill="transparent" {...drag("a")} />
          </SvgPart>
        </>
      )}

      {tryb === "prostokat" &&
        verts.map((v, i) =>
          i === 3 && !czwarty ? (
            <g key={i} pointerEvents="none">
              <circle cx={X(v.x)} cy={Y(v.y)} r={10} fill="none" stroke={P.warn} strokeWidth={2.5} strokeDasharray="4 4" />
              <text x={X(v.x) - 12} y={Y(v.y) - 12} textAnchor="end" fontSize={fs + 3} fontWeight={700} fill={P.warn} fontFamily={FONT}>
                {v.n} = ?
              </text>
            </g>
          ) : (
            <g key={i}>{dot(v.x, v.y, P.accent, `${v.n}${pt(v.x, v.y)}`, v.x === rx0 ? -12 : 12, v.y === ry0 ? 24 : -12)}</g>
          ),
        )}

      {/* opis */}
      <g pointerEvents="none">
        <text x={W / 2} y={H - 38} textAnchor="middle" fontSize={narrow ? 21 : 24} fontWeight={700} fill={c1} fontFamily={FONT}>
          {line1}
        </text>
        <text x={W / 2} y={H - 13} textAnchor="middle" fontSize={narrow ? 15 : 16} fill={P.muted} fontFamily={FONT}>
          {line2}
        </text>
      </g>
    </SvgStage>
  );
}
