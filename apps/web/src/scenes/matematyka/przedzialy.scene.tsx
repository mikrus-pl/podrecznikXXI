/**
 * Przedziały na osi liczbowej i wartość bezwzględna (SVG).
 *
 * Tryb „przedzial”: odcinek osi od `lewy` do `prawy` (albo do +∞). Kraniec domknięty = pełna kropka i nawias ⟨ ⟩
 * (liczba należy), otwarty = pusta kropka i nawias ( ) (liczba nie należy). Punkt x (suwak albo przeciąganie)
 * sprawdza przynależność: x ∈ … albo x ∉ ….
 * Tryb „modul”: |x| jako odległość od zera – łuk od zera do x i ten sam łuk do −x.
 *
 * Elementy (id → YAML `parts`): przedzial, lewy-kraniec, prawy-kraniec, punkt, odleglosc.
 * Stan: tryb ("przedzial" | "modul"), lewy, prawy (liczby), lewyDomkniety, prawyDomkniety, nieskonczonosc, x.
 */
import { useRef, type PointerEvent } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, svgPoint, useElementSize, viewWidth } from "./plansza";

const H = 400;
const MIN = -8;
const MAX = 8;

export default function Przedzialy() {
  const scene = useScene();
  const tryb = String(useSceneValue("tryb", "przedzial")) === "modul" ? "modul" : "przedzial";
  const lewy = Number(useSceneValue("lewy", -2));
  const prawyRaw = Number(useSceneValue("prawy", 5));
  const prawy = Math.max(prawyRaw, lewy);
  const lD = !!useSceneValue("lewyDomkniety", true);
  const pD = !!useSceneValue("prawyDomkniety", false);
  const inf = !!useSceneValue("nieskonczonosc", false);
  const x = Math.min(MAX, Math.max(MIN, Number(useSceneValue("x", 3))));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 460, 920);
  const narrow = W < 640;
  const dragging = useRef(false);

  const L = 40;
  const R = W - 40;
  const Y0 = 220;
  const X = (v: number) => L + ((v - MIN) / (MAX - MIN)) * (R - L);
  const every = (R - L) / (MAX - MIN) < 30 ? 2 : 1;

  const right = inf ? Infinity : prawy;
  const pDomk = !inf && pD;
  const nalezy = (v: number) => (lD ? v >= lewy : v > lewy) && (inf || (pDomk ? v <= prawy : v < prawy));
  const zapis = `${lD ? "⟨" : "("}${liczba(lewy)}; ${inf ? "+∞" : liczba(prawy)}${inf ? ")" : pDomk ? "⟩" : ")"}`;
  const nier = inf ? `x ${lD ? "≥" : ">"} ${liczba(lewy)}` : `${liczba(lewy)} ${lD ? "≤" : "<"} x ${pDomk ? "≤" : "<"} ${liczba(prawy)}`;
  const isIn = nalezy(x);

  const setX = (cx: number, cy: number) => {
    const p = svgPoint(svgRef.current, cx, cy);
    if (!p) return;
    const v = Math.min(MAX, Math.max(MIN, Math.round((MIN + ((p.x - L) / (R - L)) * (MAX - MIN)) * 10) / 10));
    if (v !== x) scene.setValue("x", v);
  };
  const drag = {
    onPointerDown: (e: PointerEvent<SVGElement>) => {
      dragging.current = true;
      (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
      setX(e.clientX, e.clientY);
    },
    onPointerMove: (e: PointerEvent<SVGElement>) => dragging.current && setX(e.clientX, e.clientY),
    onPointerUp: () => (dragging.current = false),
    onPointerCancel: () => (dragging.current = false),
  };

  const xr = Math.min(R + 20, X(right === Infinity ? MAX + 0.9 : right));
  const fsBig = narrow ? 30 : 36;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={tryb === "modul" ? `Wartość bezwzględna liczby ${liczba(x)}` : `Przedział ${zapis}`} style={{ touchAction: "none" }}>
      {/* przeciąganie punktu po osi */}
      <rect x={L} y={Y0 - 50} width={R - L} height={100} fill="transparent" style={{ cursor: "ew-resize" }} {...drag} />

      {/* oś */}
      <g pointerEvents="none">
        <line x1={L - 16} x2={R + 18} y1={Y0} y2={Y0} stroke={P.line} strokeWidth={3} />
        <path d={`M${R + 24},${Y0} l-14,-7 v14 Z`} fill={P.line} />
        {Array.from({ length: MAX - MIN + 1 }, (_, i) => MIN + i).map((v) => (
          <g key={v}>
            <line x1={X(v)} x2={X(v)} y1={Y0 - (v === 0 ? 10 : 6)} y2={Y0 + (v === 0 ? 10 : 6)} stroke={P.line} strokeWidth={v === 0 ? 2.5 : 1.5} />
            {(v % every === 0 || v === 0) && (
              <text x={X(v)} y={Y0 + 30} textAnchor="middle" fontSize={15} fill={v === 0 ? P.text : P.muted} fontWeight={v === 0 ? 700 : 400} fontFamily={FONT}>
                {liczba(v)}
              </text>
            )}
          </g>
        ))}
      </g>

      {tryb === "przedzial" ? (
        <>
          <SvgPart id="przedzial" anchor={[(X(lewy) + Math.min(xr, R)) / 2, Y0 - 44]}>
            <line x1={X(lewy)} x2={xr} y1={Y0} y2={Y0} stroke={P.accent} strokeWidth={9} strokeLinecap={inf ? "butt" : "round"} opacity={0.9} />
            {inf && <path d={`M${R + 26},${Y0} l-16,-10 v20 Z`} fill={P.accent} />}
          </SvgPart>
          <SvgPart id="lewy-kraniec" anchor={[X(lewy) - 26, Y0 - 34]}>
            <circle cx={X(lewy)} cy={Y0} r={10} fill={lD ? P.accent : "#0b0a17"} stroke={P.accent} strokeWidth={3.5} />
            <text x={X(lewy)} y={Y0 - 22} textAnchor="middle" fontSize={26} fontWeight={700} fill={P.accent} fontFamily={FONT}>
              {lD ? "⟨" : "("}
            </text>
          </SvgPart>
          <SvgPart id="prawy-kraniec" anchor={[inf ? R - 10 : X(prawy) + 26, Y0 - 34]}>
            {inf ? (
              <text x={R - 4} y={Y0 - 22} textAnchor="middle" fontSize={20} fontWeight={700} fill={P.accent} fontFamily={FONT}>
                +∞ )
              </text>
            ) : (
              <>
                <circle cx={X(prawy)} cy={Y0} r={10} fill={pDomk ? P.accent : "#0b0a17"} stroke={P.accent} strokeWidth={3.5} />
                <text x={X(prawy)} y={Y0 - 22} textAnchor="middle" fontSize={26} fontWeight={700} fill={P.accent} fontFamily={FONT}>
                  {pDomk ? "⟩" : ")"}
                </text>
              </>
            )}
          </SvgPart>

          <text x={W / 2} y={58} textAnchor="middle" fontSize={fsBig} fontWeight={700} fill={P.text} fontFamily={FONT} pointerEvents="none">
            x ∈ {zapis}
          </text>
          <text x={W / 2} y={96} textAnchor="middle" fontSize={narrow ? 18 : 20} fill={P.muted} fontFamily={FONT} pointerEvents="none">
            czyli {nier}
          </text>
        </>
      ) : (
        <>
          <SvgPart id="odleglosc" anchor={[X(x / 2), Y0 - Math.min(90, Math.abs(X(x) - X(0)) * 0.5) - 26]}>
            {x !== 0 && (
              <>
                <path d={`M${X(0)},${Y0 - 6} Q${(X(0) + X(x)) / 2},${Y0 - Math.min(120, Math.abs(X(x) - X(0)) * 0.7)} ${X(x)},${Y0 - 6}`} fill="none" stroke={P.accent} strokeWidth={3} />
                <path d={`M${X(0)},${Y0 + 6} Q${(X(0) + X(-x)) / 2},${Y0 + Math.min(120, Math.abs(X(x) - X(0)) * 0.7)} ${X(-x)},${Y0 + 6}`} fill="none" stroke={P.y} strokeWidth={2.5} strokeDasharray="6 6" />
                <text x={(X(0) + X(x)) / 2} y={Y0 - Math.min(120, Math.abs(X(x) - X(0)) * 0.7) / 2 - 12} textAnchor="middle" fontSize={18} fontWeight={700} fill={P.accent} fontFamily={FONT}>
                  {liczba(Math.abs(x))}
                </text>
                <circle cx={X(-x)} cy={Y0} r={7} fill={P.y} />
                <text x={X(-x)} y={Y0 + 56} textAnchor="middle" fontSize={15} fill={P.y} fontFamily={FONT}>
                  {liczba(-x)}
                </text>
              </>
            )}
          </SvgPart>
          <text x={W / 2} y={58} textAnchor="middle" fontSize={fsBig} fontWeight={700} fill={P.text} fontFamily={FONT} pointerEvents="none">
            |{liczba(x)}| = {liczba(Math.abs(x))}
          </text>
          <text x={W / 2} y={96} textAnchor="middle" fontSize={narrow ? 17 : 19} fill={P.muted} fontFamily={FONT} pointerEvents="none">
            {`odległość od zera; liczba ${liczba(-x)} jest tak samo daleko`}
          </text>
        </>
      )}

      {/* punkt x */}
      <SvgPart id="punkt" anchor={[X(x) + 28, Y0 + 70]}>
        <line x1={X(x)} x2={X(x)} y1={Y0 - 34} y2={Y0 + 34} stroke={tryb === "modul" ? P.accent : isIn ? P.accent : P.warn} strokeWidth={2.5} strokeDasharray="5 5" />
        <circle cx={X(x)} cy={Y0} r={8} fill={P.text} stroke="#0b0a17" strokeWidth={3} />
        <circle cx={X(x)} cy={Y0} r={24} fill="transparent" style={{ cursor: "grab" }} {...drag} />
        <text x={X(x)} y={Y0 + 56} textAnchor="middle" fontSize={16} fontWeight={700} fill={P.text} fontFamily={FONT}>
          x = {liczba(x)}
        </text>
      </SvgPart>

      {tryb === "przedzial" && (
        <text x={W / 2} y={H - 30} textAnchor="middle" fontSize={narrow ? 20 : 22} fontWeight={700} fill={isIn ? P.accent : P.warn} fontFamily={FONT} pointerEvents="none">
          {liczba(x)} {isIn ? "∈" : "∉"} {zapis}
          <tspan fontSize={narrow ? 15 : 16} fontWeight={400} fill={P.muted}>
            {isIn ? "  – należy" : "  – nie należy"}
          </tspan>
        </text>
      )}
    </SvgStage>
  );
}
