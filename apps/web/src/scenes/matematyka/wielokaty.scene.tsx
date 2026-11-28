/**
 * Wielokąty, prostokąt i kwadrat (SVG, kl. IV).
 *
 * Tryby (`tryb`):
 *   "wielokat"  – wielokąt o `n` wierzchołkach (3–8) z przeciąganymi wierzchołkami. `pokaz` podświetla i numeruje:
 *                 boki, wierzchołki, kąty (łuki po stronie wnętrza – wgniecenie daje kąt wklęsły), wszystkie przekątne
 *                 (pojawiają się po kolei) albo przekątne z jednego wierzchołka A (n − 3). Gdy boki się skrzyżują,
 *                 scena ostrzega, że to już nie jest wielokąt. Przeciąganie nie zapisuje się w stanie – każdy krok
 *                 zaczyna od zgrabnego kształtu.
 *   "prostokat" – czworokąt ABCD o bokach `a` × `b` (cm). `wlasnosc` podświetla: boki równoległe, boki równe, kąty proste,
 *                 przekątne (równe, dzielą się na połowy; w kwadracie – pod kątem prostym). `przechyl` (stopnie) pochyla
 *                 boki przy tych samych długościach – kąty przestają być proste (z kwadratu robi się romb). `obroc` stawia
 *                 figurę „na rogu” (obrót o 45°): obrócony kwadrat to nadal kwadrat.
 *
 * Elementy (id → YAML `parts`): boki, wierzcholki, katy, przekatne, wnetrze, odczyt,
 *   boki-rownolegle, boki-rowne, katy-proste, srodek.
 * Stan: tryb, n, pokaz ("nic" | "boki" | "wierzcholki" | "katy" | "przekatne" | "z-jednego"),
 *   a, b, przechyl, obroc, wlasnosc ("nic" | "boki-rownolegle" | "boki-rowne" | "katy-proste" | "przekatne").
 */
import { useRef } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { Heading, Pill, add, clamp, dirDeg, dist, polar, rightMark, sectorPath, useSmooth, useStepLocal, useSvgDrag, type Pt } from "./kat-obrot-wspolne";

const H = 440;
const NAZWY = ["", "", "", "trójkąt", "czworokąt", "pięciokąt", "sześciokąt", "siedmiokąt", "ośmiokąt"];
const LITERY = "ABCDEFGH";

const odm = (k: number, one: string, few: string, many: string) => {
  if (k === 1) return one;
  const d = k % 10;
  const t = k % 100;
  return d >= 2 && d <= 4 && (t < 12 || t > 14) ? few : many;
};

/** Czy odcinki p1p2 i q1q2 przecinają się (właściwie). */
function cross(p1: Pt, p2: Pt, q1: Pt, q2: Pt): boolean {
  const o = (a: Pt, b: Pt, c: Pt) => Math.sign((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x));
  return o(p1, p2, q1) * o(p1, p2, q2) < 0 && o(q1, q2, p1) * o(q1, q2, p2) < 0;
}

function Wielokat({ W, narrow, svg }: { W: number; narrow: boolean; svg: { current: SVGSVGElement | null } }) {
  const scene = useScene();
  const n = clamp(Math.round(Number(useSceneValue("n", 5))), 3, 8);
  const pokaz = String(useSceneValue("pokaz", "nic"));
  const top = narrow ? 104 : 92;
  const C: Pt = { x: W / 2, y: top + (H - top - 14) / 2 + 4 };
  const R = Math.min(W / 2 - 34, (H - top - 50) / 2);

  // zgrabny kształt startowy: wielokąt foremny z lekkim „przekoszeniem” (żeby nie wyglądał jak z szablonu)
  const base: Pt[] = Array.from({ length: n }, (_, i) => {
    const a = 270 - 180 / n + (360 / n) * i;
    const k = 1 + 0.07 * Math.sin(i * 2.3 + n);
    return polar(C, R * k, a);
  });
  const [moved, setMoved] = useStepLocal<Pt[] | null>(null, `${n}|${W}`);
  const V = moved && moved.length === n ? moved : base;
  const dragIdxRef = useRef(-1);
  const drag = useSvgDrag(svg, (p) => {
    const i = dragIdxRef.current;
    if (i < 0) return;
    const q = { x: clamp(p.x, 16, W - 16), y: clamp(p.y, top + 6, H - 14) };
    const next = V.slice();
    next[i] = q;
    setMoved(next);
  });

  // orientacja (pole ze znakiem w układzie „y w górę”) – po której stronie leży wnętrze
  let area2 = 0;
  for (let i = 0; i < n; i++) {
    const p = V[i]!;
    const q = V[(i + 1) % n]!;
    area2 += p.x * -q.y - q.x * -p.y;
  }
  const ccw = area2 > 0;

  // czy boki się krzyżują
  let crossed = false;
  for (let i = 0; i < n && !crossed; i++)
    for (let j = i + 2; j < n; j++) {
      if (i === 0 && j === n - 1) continue;
      if (cross(V[i]!, V[(i + 1) % n]!, V[j]!, V[(j + 1) % n]!)) {
        crossed = true;
        break;
      }
    }

  const diags: [number, number][] = [];
  for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) if (!(i === 0 && j === n - 1)) diags.push([i, j]);
  const fromA = diags.filter(([i]) => i === 0);
  const total = diags.length;
  const reveal = useSmooth(pokaz === "przekatne" ? total : 0, 1.6, scene.motion > 0);
  const shownDiags = pokaz === "przekatne" ? diags.slice(0, Math.round(reveal)) : pokaz === "z-jednego" ? fromA : [];

  const lines: { t: string; c?: string }[] = [];
  const nazwa = `${NAZWY[n]} ${LITERY.slice(0, n)}`;
  if (crossed) {
    lines.push({ t: "to nie jest wielokąt", c: P.warn });
    lines.push({ t: "boki się krzyżują – rozplącz wierzchołki", c: P.warn });
  } else {
    lines.push({ t: nazwa, c: P.text });
    if (pokaz === "boki") lines.push({ t: `${n} ${odm(n, "bok", "boki", "boków")}`, c: P.accent });
    else if (pokaz === "wierzcholki") lines.push({ t: `${n} ${odm(n, "wierzchołek", "wierzchołki", "wierzchołków")}`, c: P.accent });
    else if (pokaz === "katy") lines.push({ t: `${n} ${odm(n, "kąt", "kąty", "kątów")}`, c: P.accent });
    else if (pokaz === "przekatne")
      lines.push({ t: n === 3 ? "0 przekątnych – wszyscy są sąsiadami" : `przekątnych: ${n} · ${n - 3} : 2 = ${total}`, c: P.y });
    else if (pokaz === "z-jednego")
      lines.push({ t: `z wierzchołka A: ${n} − 3 = ${n - 3} ${odm(n - 3, "przekątna", "przekątne", "przekątnych")}`, c: P.y });
    else
      lines.push({
        t: `${n} ${odm(n, "bok", "boki", "boków")}, ${n} ${odm(n, "wierzchołek", "wierzchołki", "wierzchołków")}, ${n} ${odm(n, "kąt", "kąty", "kątów")}`,
        c: P.muted,
      });
  }

  const edgeColor = crossed ? P.warn : pokaz === "boki" ? P.accent : P.text;
  const dimSides = pokaz === "przekatne" || pokaz === "z-jednego";

  return (
    <>
      <SvgPart id="wnetrze" anchor={[C.x - R * 0.3, C.y + R * 0.2]}>
        <path d={`M ${V.map((p) => `${p.x} ${p.y}`).join(" L ")} Z`} fill={crossed ? P.warn : P.y} fillOpacity={crossed ? 0.08 : 0.1} pointerEvents="none" />
      </SvgPart>

      {/* kąty wielokąta: łuk po stronie wnętrza */}
      {pokaz === "katy" && !crossed && (
        <SvgPart id="katy" anchor={[V[1]!.x + 26, V[1]!.y - 30]}>
          {V.map((v, i) => {
            const prev = V[(i - 1 + n) % n]!;
            const next = V[(i + 1) % n]!;
            const aP = dirDeg(v, prev);
            const aN = dirDeg(v, next);
            const a0 = ccw ? aN : aP;
            const span = ((ccw ? aP - aN : aN - aP) + 360) % 360;
            const r = Math.min(30, dist(v, prev) * 0.35, dist(v, next) * 0.35);
            const m = polar(v, r + 13, a0 + span / 2);
            return (
              <g key={i} pointerEvents="none">
                <path d={sectorPath(v, r, a0, span)} fill={span > 180 ? P.warn : P.accent} fillOpacity={0.3} stroke={span > 180 ? P.warn : P.accent} strokeWidth={2} />
                <text x={m.x} y={m.y + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill={span > 180 ? P.warn : P.accent} fontFamily={FONT}>
                  {i + 1}
                </text>
              </g>
            );
          })}
        </SvgPart>
      )}

      {/* przekątne */}
      {(pokaz === "przekatne" || pokaz === "z-jednego") && !crossed && (
        <SvgPart id="przekatne" anchor={[C.x + 18, C.y - 22]}>
          {shownDiags.map(([i, j]) => (
            <line key={`${i}-${j}`} x1={V[i]!.x} y1={V[i]!.y} x2={V[j]!.x} y2={V[j]!.y} stroke={P.y} strokeWidth={2.6} strokeLinecap="round" />
          ))}
        </SvgPart>
      )}

      {/* boki */}
      <SvgPart id="boki" anchor={[(V[0]!.x + V[1]!.x) / 2, (V[0]!.y + V[1]!.y) / 2 + 30]}>
        {V.map((p, i) => {
          const q = V[(i + 1) % n]!;
          const isNeighbourOfA = pokaz === "z-jednego" && (i === 0 || i === n - 1);
          return (
            <line
              key={i}
              x1={p.x}
              y1={p.y}
              x2={q.x}
              y2={q.y}
              stroke={isNeighbourOfA ? P.x : edgeColor}
              strokeOpacity={dimSides && !isNeighbourOfA ? 0.55 : 1}
              strokeWidth={pokaz === "boki" ? 5 : 3.5}
              strokeLinecap="round"
            />
          );
        })}
        {pokaz === "boki" &&
          !crossed &&
          V.map((p, i) => {
            const q = V[(i + 1) % n]!;
            const mid = { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 };
            const out = dirDeg(p, q) + (ccw ? -90 : 90);
            const m = polar(mid, 18, out);
            return (
              <text key={`t${i}`} x={m.x} y={m.y + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={P.accent} fontFamily={FONT} pointerEvents="none">
                {i + 1}
              </text>
            );
          })}
      </SvgPart>

      {/* wierzchołki: przeciągane */}
      <SvgPart id="wierzcholki" anchor={[V[0]!.x - 30, V[0]!.y + 8]}>
        {V.map((p, i) => {
          const out = polar({ x: 0, y: 0 }, 24, dirDeg(C, p));
          const hl = pokaz === "wierzcholki" || (pokaz === "z-jednego" && i === 0);
          return (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r={hl ? 8 : 6.5} fill={hl ? P.accent : P.text} stroke="#0b0a17" strokeWidth={2} pointerEvents="none" />
              <text x={p.x + out.x} y={p.y + out.y + 6} textAnchor="middle" fontSize={18} fontWeight={700} fill={hl ? P.accent : P.text} fontFamily={FONT} pointerEvents="none">
                {LITERY[i]}
              </text>
              {pokaz === "wierzcholki" && (
                <text x={p.x - out.x * 0.75} y={p.y - out.y * 0.75 + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill={P.muted} fontFamily={FONT} pointerEvents="none">
                  {i + 1}
                </text>
              )}
              <circle
                cx={p.x}
                cy={p.y}
                r={22}
                fill="transparent"
                {...drag.handlers}
                onPointerDown={(e) => {
                  dragIdxRef.current = i;
                  drag.handlers.onPointerDown(e);
                }}
              />
            </g>
          );
        })}
      </SvgPart>

      <SvgPart id="odczyt" anchor={[W - 30, 30]}>
        <Heading x={18} y={34} lines={lines} size={narrow ? 19 : 21} />
      </SvgPart>
    </>
  );
}

function Prostokat({ W, narrow }: { W: number; narrow: boolean }) {
  const scene = useScene();
  const a = clamp(Number(useSceneValue("a", 5)), 1, 8);
  const b = clamp(Number(useSceneValue("b", 3)), 1, 6);
  const pT = clamp(Number(useSceneValue("przechyl", 0)), 0, 30);
  const obroc = Boolean(useSceneValue("obroc", false));
  const wl = String(useSceneValue("wlasnosc", "nic"));
  const p = useSmooth(pT, 6, scene.motion > 0);
  const rho = useSmooth(obroc ? 45 : 0, 4, scene.motion > 0);
  const aS = useSmooth(a, 7, scene.motion > 0);
  const bS = useSmooth(b, 7, scene.motion > 0);
  const top = narrow ? 112 : 100;

  const sin = Math.sin((p * Math.PI) / 180);
  const cos = Math.cos((p * Math.PI) / 180);
  const sc = obroc ? Math.min(W - 56, H - top - 44) / 10.3 : Math.min((W - 64) / (8 + 6 * sin), (H - top - 56) / 6);
  const s = useSmooth(sc, 5, scene.motion > 0);
  const M = { x: (aS + bS * sin) / 2, y: (bS * cos) / 2 };
  const O: Pt = { x: W / 2, y: top + (H - top - 18) / 2 + 4 };
  const cr = Math.cos((rho * Math.PI) / 180);
  const sr = Math.sin((rho * Math.PI) / 180);
  const map = (x: number, y: number): Pt => {
    const dx = x - M.x;
    const dy = y - M.y;
    return { x: O.x + (dx * cr - dy * sr) * s, y: O.y - (dx * sr + dy * cr) * s };
  };
  const A = map(0, 0);
  const B = map(aS, 0);
  const C = map(aS + bS * sin, bS * cos);
  const D = map(bS * sin, bS * cos);
  const V = [A, B, C, D];
  const Sx = { x: (A.x + C.x) / 2, y: (A.y + C.y) / 2 };
  const kwadrat = a === b;
  const prosty = pT === 0;

  const AC = Math.hypot(a + b * Math.sin((pT * Math.PI) / 180), b * Math.cos((pT * Math.PI) / 180));
  const BD = Math.hypot(a - b * Math.sin((pT * Math.PI) / 180), b * Math.cos((pT * Math.PI) / 180));

  const lines: { t: string; c?: string }[] = [];
  lines.push(
    prosty
      ? { t: kwadrat ? "kwadrat ABCD – to też prostokąt" : "prostokąt ABCD", c: P.text }
      : { t: kwadrat ? "romb – kąty nie są proste" : "kąty nie są proste – to nie prostokąt", c: P.warn },
  );
  lines.push({ t: `boki ${liczba(a)} cm i ${liczba(b)} cm${obroc ? " · obrócony" : ""}`, c: P.muted });
  if (wl === "boki-rownolegle") lines.push({ t: "AB ∥ DC i AD ∥ BC", c: P.accent });
  if (wl === "boki-rowne")
    lines.push({ t: kwadrat ? `wszystkie 4 boki po ${liczba(a)} cm` : `AB = DC = ${liczba(a)} cm, AD = BC = ${liczba(b)} cm`, c: P.accent });
  if (wl === "katy-proste") lines.push(prosty ? { t: "4 kąty proste", c: P.accent } : { t: "2 kąty ostre i 2 rozwarte", c: P.warn });
  if (wl === "przekatne")
    lines.push(
      prosty
        ? { t: `AC = BD ≈ ${liczba(AC, 1)} cm${kwadrat ? ", przecinają się pod kątem prostym" : ", S dzieli je na połowy"}`, c: P.y }
        : { t: `AC ≈ ${liczba(AC, 1)} cm, BD ≈ ${liczba(BD, 1)} cm – różne`, c: P.warn },
    );

  const sides: [Pt, Pt, number][] = [
    [A, B, 0],
    [B, C, 1],
    [C, D, 0],
    [D, A, 1],
  ];
  // kolor boku: para AB/DC – niebieska, para BC/AD – fioletowa (gdy pokazujemy pary)
  const sideColor = (pair: number) => (wl === "boki-rownolegle" || wl === "boki-rowne" ? (wl === "boki-rowne" && kwadrat ? P.accent : pair === 0 ? P.x : P.y) : P.text);

  const chevrons = (p0: Pt, p1: Pt, k: number, color: string) => {
    const mid = { x: (p0.x + p1.x) / 2, y: (p0.y + p1.y) / 2 };
    const ang = dirDeg(p0, p1);
    return Array.from({ length: k }, (_, i) => {
      const c = polar(mid, (i - (k - 1) / 2) * 9, ang);
      const t1 = polar(c, 9, ang + 180 - 35);
      const t2 = polar(c, 9, ang + 180 + 35);
      return <path key={i} d={`M ${t1.x} ${t1.y} L ${c.x} ${c.y} L ${t2.x} ${t2.y}`} fill="none" stroke={color} strokeWidth={2.4} strokeLinecap="round" />;
    });
  };
  const ticks = (p0: Pt, p1: Pt, k: number, color: string) => {
    const mid = { x: (p0.x + p1.x) / 2, y: (p0.y + p1.y) / 2 };
    const ang = dirDeg(p0, p1);
    return Array.from({ length: k }, (_, i) => {
      const c = polar(mid, (i - (k - 1) / 2) * 7, ang);
      const t1 = polar(c, 8, ang + 90);
      const t2 = polar(c, 8, ang - 90);
      return <line key={i} x1={t1.x} y1={t1.y} x2={t2.x} y2={t2.y} stroke={color} strokeWidth={2.4} strokeLinecap="round" />;
    });
  };
  const outside = (p0: Pt, p1: Pt, d: number) => {
    const mid = { x: (p0.x + p1.x) / 2, y: (p0.y + p1.y) / 2 };
    return polar(mid, d, dirDeg(Sx, mid));
  };

  return (
    <>
      <SvgPart id="wnetrze" anchor={[Sx.x - 30, Sx.y + 30]}>
        <path d={`M ${A.x} ${A.y} L ${B.x} ${B.y} L ${C.x} ${C.y} L ${D.x} ${D.y} Z`} fill={P.y} fillOpacity={0.09} pointerEvents="none" />
      </SvgPart>

      {/* przekątne */}
      {wl === "przekatne" && (
        <SvgPart id="przekatne" anchor={[(Sx.x + B.x) / 2 + 18, (Sx.y + B.y) / 2]}>
          <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={P.y} strokeWidth={3} />
          <line x1={B.x} y1={B.y} x2={D.x} y2={D.y} stroke={P.y} strokeWidth={3} />
          {ticks(A, Sx, 1, P.y)}
          {ticks(Sx, C, 1, P.y)}
          {ticks(B, Sx, prosty ? 1 : 2, P.y)}
          {ticks(Sx, D, prosty ? 1 : 2, P.y)}
          {prosty && kwadrat && <path d={rightMark(Sx, dirDeg(Sx, B), dirDeg(Sx, C), 13)} fill="none" stroke={P.accent} strokeWidth={2.4} />}
        </SvgPart>
      )}
      {wl === "przekatne" && (
        <SvgPart id="srodek" anchor={[Sx.x - 26, Sx.y - 20]}>
          <circle cx={Sx.x} cy={Sx.y} r={5.5} fill={P.text} />
          <text x={Sx.x} y={Sx.y + 24} textAnchor="middle" fontSize={16} fontWeight={700} fill={P.text} fontFamily={FONT}>
            S
          </text>
        </SvgPart>
      )}

      {/* boki */}
      <SvgPart id={wl === "boki-rowne" ? "boki-rowne" : "boki-rownolegle"} anchor={[outside(A, B, 0).x + 40, outside(A, B, 0).y + 26]}>
        {sides.map(([p0, p1, pair], i) => (
          <g key={i}>
            <line x1={p0.x} y1={p0.y} x2={p1.x} y2={p1.y} stroke={sideColor(pair)} strokeWidth={4} strokeLinecap="round" />
            {wl === "boki-rownolegle" && chevrons(i < 2 ? p0 : p1, i < 2 ? p1 : p0, pair + 1, sideColor(pair))}
            {wl === "boki-rowne" && ticks(p0, p1, kwadrat ? 1 : pair + 1, sideColor(pair))}
          </g>
        ))}
        {(wl === "boki-rowne" ? sides : sides.filter((_, i) => i === 0 || i === 3)).map(([p0, p1, pair], i) => {
          const o = outside(p0, p1, 30);
          return <Pill key={`l${i}`} x={o.x} y={o.y} text={`${liczba(pair === 0 ? a : b)} cm`} color={wl === "boki-rowne" ? sideColor(pair) : P.muted} size={14} />;
        })}
      </SvgPart>

      {/* kąty */}
      {wl === "katy-proste" && (
        <SvgPart id="katy-proste" anchor={[A.x + 30, A.y - 34]}>
          {V.map((v, i) => {
            const prev = V[(i + 3) % 4]!;
            const next = V[(i + 1) % 4]!;
            if (Math.abs(p) < 0.3) return <path key={i} d={rightMark(v, dirDeg(v, next), dirDeg(v, prev), 15)} fill="none" stroke={P.accent} strokeWidth={2.6} />;
            const a0 = dirDeg(v, next);
            const span = ((dirDeg(v, prev) - a0 + 360) % 360 + 360) % 360;
            const sp = span > 180 ? span - 360 : span;
            return <path key={i} d={sectorPath(v, 22, a0, sp)} fill={P.warn} fillOpacity={0.25} stroke={P.warn} strokeWidth={2} />;
          })}
        </SvgPart>
      )}

      {/* wierzchołki */}
      {V.map((v, i) => {
        const o = add(v, polar({ x: 0, y: 0 }, 1, dirDeg(Sx, v)), 22);
        return (
          <g key={i} pointerEvents="none">
            <circle cx={v.x} cy={v.y} r={5.5} fill={P.text} />
            <text x={o.x} y={o.y + 6} textAnchor="middle" fontSize={18} fontWeight={700} fill={P.text} fontFamily={FONT}>
              {"ABCD"[i]}
            </text>
          </g>
        );
      })}

      <SvgPart id="odczyt" anchor={[W - 30, 30]}>
        <Heading x={18} y={34} lines={lines} size={narrow ? 19 : 21} />
      </SvgPart>
    </>
  );
}

export default function Wielokaty() {
  const tryb = String(useSceneValue("tryb", "wielokat")) === "prostokat" ? "prostokat" : "wielokat";
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 900);
  const narrow = W < 560;
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={tryb === "prostokat" ? "Prostokąt i kwadrat" : "Wielokąt"} style={{ touchAction: "none" }}>
      {tryb === "prostokat" ? <Prostokat W={W} narrow={narrow} /> : <Wielokat W={W} narrow={narrow} svg={svgRef} />}
    </SvgStage>
  );
}
