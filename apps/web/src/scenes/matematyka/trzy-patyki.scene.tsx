/**
 * Trzy patyki na zawiasach – nierówność trójkąta i rodzaje trójkątów (SVG).
 *
 * Najdłuższy patyk leży jako podstawa, dwa krótsze stoją na zawiasach przy jego końcach. Suwak „złóż” pochyla je ku sobie:
 *   – gdy suma dwóch krótszych jest MNIEJSZA od najdłuższego, nawet położone płasko nie sięgają do siebie (zostaje luka),
 *   – gdy jest RÓWNA, końce stykają się dopiero płasko na podstawie (odcinek, nie trójkąt),
 *   – gdy jest WIĘKSZA, końce spotykają się nad podstawą – powstaje trójkąt; scena podaje jego nazwę (boki + kąty) i kąty.
 * Łuki zasięgu pokazują, dokąd w ogóle może sięgnąć koniec każdego z krótszych patyków.
 *
 * Elementy (id → YAML `parts`): najdluzszy, krotsze, zawias, luka, rachunek.
 * Stan (`controls`/`state`/`params`):
 *   a, b, c – długości trzech patyków w cm (1–12); scena sama kładzie najdłuższy jako podstawę
 *   zloz    – 0–100: jak bardzo krótsze patyki są złożone ku sobie (0 = stoją pionowo, 100 = tyle, ile się da)
 *   luki    – pokaż łuki zasięgu końców (domyślnie true)
 */
import { useEffect } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, FONT_DISPLAY, P, liczba, useElementSize, viewWidth } from "./plansza";
import { K, clamp, deg, dirDeg, lerp, polar, roundSum, useSmooth, useSvgDrag, type Pt } from "./katy-wspolne";

const H = 400;

function nazwa(p: number, q: number, L: number) {
  const boki = p === q && q === L ? "równoboczny" : p === q || q === L || p === L ? "równoramienny" : "różnoboczny";
  const d = L * L - (p * p + q * q);
  const katy = Math.abs(d) < 1e-9 ? "prostokątny" : d < 0 ? "ostrokątny" : "rozwartokątny";
  return { boki, katy };
}

export default function TrzyPatyki() {
  const scene = useScene();
  const num = (key: string, d: number) => {
    const v = Number(scene.state[key] ?? d);
    return Math.round(clamp(Number.isFinite(v) ? v : d, 1, 12));
  };
  const a = num("a", 2);
  const b = num("b", 3);
  const c = num("c", 6);
  const zlozN = clamp(Number(useSceneValue("zloz", 0)), 0, 100);
  const luki = !!useSceneValue("luki", true);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 430, 900);
  const narrow = W < 580;
  const motion = scene.motion !== 0;
  const t = useSmooth(zlozN / 100, 6, motion);

  // najdłuższy patyk = podstawa; dwa pozostałe w kolejności suwaków: lewy i prawy
  const all = [a, b, c];
  let iL = 0;
  all.forEach((v, i) => {
    if (v > all[iL]!) iL = i;
  });
  const L = all[iL]!;
  const rest = all.filter((_, i) => i !== iL);
  const p = rest[0]!;
  const q = rest[1]!;
  const sum = p + q;
  const ok = sum > L;
  const flat = sum === L;

  // „luka” istnieje tylko wtedy, gdy trójkąt się nie zamyka – po kliknięciu jej na liście pokaż zestaw Antka
  const { active, setValue } = scene;
  useEffect(() => {
    if (active === "luka" && ok) {
      setValue("a", 2);
      setValue("b", 3);
      setValue("c", 6);
      setValue("zloz", 100);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const baseY = 262;
  const u = Math.min((W - 96) / Math.max(L, 5), (baseY - 44) / Math.max(p, q, 1), 58);
  const A: Pt = { x: W / 2 - (L * u) / 2, y: baseY };
  const B: Pt = { x: W / 2 + (L * u) / 2, y: baseY };
  const alphaF = ok ? deg(Math.acos(clamp((p * p + L * L - q * q) / (2 * p * L), -1, 1))) : 0;
  const betaF = ok ? deg(Math.acos(clamp((q * q + L * L - p * p) / (2 * q * L), -1, 1))) : 0;
  const alpha = lerp(90, alphaF, t);
  const beta = lerp(90, betaF, t);
  const tipA = polar(A, p * u, alpha);
  const tipB = polar(B, q * u, 180 - beta);
  const closed = t > 0.985;
  const names = nazwa(p, q, L);
  const [k1, k2, k3] = ok ? roundSum([alphaF, betaF, 180 - alphaF - betaF], 180) : [0, 0, 0];

  const setZloz = (v: number) => {
    const z = Math.round(clamp(v, 0, 1) * 100);
    if (z !== Math.round(zlozN)) scene.setValue("zloz", z);
  };
  const dragA = useSvgDrag(svgRef, (pt) => {
    const ang = dirDeg(A, pt);
    const up = ang > 180 ? (ang > 270 ? 0 : 90) : Math.min(ang, 90);
    setZloz((90 - up) / Math.max(1, 90 - alphaF));
  });
  const dragB = useSvgDrag(svgRef, (pt) => {
    const ang = dirDeg(B, pt);
    const fromLeft = ang > 180 ? (ang < 270 ? 0 : 90) : Math.max(0, 180 - ang);
    setZloz((90 - Math.min(fromLeft, 90)) / Math.max(1, 90 - betaF));
  });

  const fs = narrow ? 17 : 15;
  const sign = ok ? ">" : flat ? "=" : "<";
  const verdictCol = ok ? P.accent : P.warn;
  const gapX0 = A.x + p * u;
  const gapX1 = B.x - q * u;
  const info: string[] = ok
    ? closed
      ? [`trójkąt ${names.katy} ${names.boki}`, `kąty: ${k1}°, ${k2}°, ${k3}°`]
      : ["jest nadwyżka – końce spotkają się w górze"]
    : flat
      ? closed
        ? ["końce stykają się dopiero płasko", "to odcinek, nie trójkąt"]
        : ["suma równa najdłuższemu – złóż i zobacz"]
      : closed
        ? ["nawet płasko nie sięgają do siebie", `zostaje luka ${liczba(L - sum)} cm`]
        : ["suma mniejsza od najdłuższego – złóż i sprawdź"];

  const stickLabel = (from: Pt, to: Pt, text: string, col: string, side: number) => {
    const mx = (from.x + to.x) / 2;
    const my = (from.y + to.y) / 2;
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const l = Math.hypot(dx, dy) || 1;
    // podpis odsuwamy od patyka mocniej, gdy patyk stoi pionowo (napis jest szeroki, nie wysoki)
    const off = 15 + 17 * Math.abs(dy / l);
    return (
      <text x={mx + (-dy / l) * off * side} y={my + (dx / l) * off * side} textAnchor="middle" dy="0.35em" fontSize={fs} fontWeight={700} fill={col} pointerEvents="none">
        {text}
      </text>
    );
  };

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Patyki ${p} cm, ${q} cm i ${L} cm`} style={{ touchAction: "none" }}>
      <g fontFamily={FONT}>
        {/* łuki zasięgu: dokąd może sięgnąć koniec patyka */}
        <g opacity={luki ? 1 : 0} style={{ transition: "opacity .4s" }} pointerEvents="none">
          <path d={`M ${A.x + p * u} ${A.y} A ${p * u} ${p * u} 0 0 0 ${A.x} ${A.y - p * u}`} fill="none" stroke={K.a} strokeWidth={1.5} strokeDasharray="4 7" opacity={0.55} />
          <path d={`M ${B.x - q * u} ${B.y} A ${q * u} ${q * u} 0 0 1 ${B.x} ${B.y - q * u}`} fill="none" stroke={K.b} strokeWidth={1.5} strokeDasharray="4 7" opacity={0.55} />
        </g>

        {/* trójkąt – wypełnienie, gdy się zamknął */}
        {ok && <path d={`M ${A.x} ${A.y} L ${B.x} ${B.y} L ${tipA.x} ${tipA.y} Z`} fill={P.accent} opacity={closed ? 0.13 : 0} style={{ transition: "opacity .35s" }} pointerEvents="none" />}

        <SvgPart id="najdluzszy" anchor={[W / 2, baseY + 30]}>
          <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={P.line} strokeWidth={9} strokeLinecap="round" />
          {stickLabel(A, B, `${L} cm`, P.text, 1)}
        </SvgPart>

        {/* luka albo styk na płasko */}
        {!ok && (
          <SvgPart id="luka" anchor={[(gapX0 + gapX1) / 2, baseY - 34]}>
            <g opacity={closed ? 1 : 0} style={{ transition: "opacity .3s" }}>
              {flat ? (
                <circle cx={gapX0} cy={baseY - 9} r={7} fill="none" stroke={P.warn} strokeWidth={2.5} />
              ) : (
                <>
                  <line x1={gapX0} y1={baseY - 9} x2={gapX1} y2={baseY - 9} stroke={P.warn} strokeWidth={3} strokeDasharray="3 5" />
                  <line x1={gapX0} y1={baseY - 22} x2={gapX0} y2={baseY + 4} stroke={P.warn} strokeWidth={2} />
                  <line x1={gapX1} y1={baseY - 22} x2={gapX1} y2={baseY + 4} stroke={P.warn} strokeWidth={2} />
                  <text x={(gapX0 + gapX1) / 2} y={baseY - 30} textAnchor="middle" fontSize={fs} fontWeight={700} fill={P.warn}>
                    {`luka ${liczba(L - sum)} cm`}
                  </text>
                </>
              )}
            </g>
          </SvgPart>
        )}

        <SvgPart id="krotsze" anchor={[tipA.x - 4, tipA.y - 30]}>
          <line x1={A.x} y1={A.y - (ok ? 0 : 9 * t)} x2={tipA.x} y2={tipA.y - (ok ? 0 : 9 * t)} stroke={K.a} strokeWidth={9} strokeLinecap="round" />
          <line x1={B.x} y1={B.y - (ok ? 0 : 9 * t)} x2={tipB.x} y2={tipB.y - (ok ? 0 : 9 * t)} stroke={K.b} strokeWidth={9} strokeLinecap="round" />
          {stickLabel({ x: A.x, y: A.y - (ok ? 0 : 9 * t) }, { x: tipA.x, y: tipA.y - (ok ? 0 : 9 * t) }, `${p} cm`, K.a, alpha > 75 ? 1 : -1)}
          {stickLabel({ x: tipB.x, y: tipB.y - (ok ? 0 : 9 * t) }, { x: B.x, y: B.y - (ok ? 0 : 9 * t) }, `${q} cm`, K.b, beta > 75 ? 1 : -1)}
          <g {...dragA}>
            <circle cx={tipA.x} cy={tipA.y - (ok ? 0 : 9 * t)} r={26} fill="transparent" />
            <circle cx={tipA.x} cy={tipA.y - (ok ? 0 : 9 * t)} r={9} fill={ok && closed ? P.accent : K.a} stroke="rgba(10,9,26,0.9)" strokeWidth={3} />
          </g>
          <g {...dragB}>
            <circle cx={tipB.x} cy={tipB.y - (ok ? 0 : 9 * t)} r={26} fill="transparent" />
            <circle cx={tipB.x} cy={tipB.y - (ok ? 0 : 9 * t)} r={9} fill={ok && closed ? P.accent : K.b} stroke="rgba(10,9,26,0.9)" strokeWidth={3} />
          </g>
        </SvgPart>

        <SvgPart id="zawias" anchor={[A.x - 26, A.y]}>
          <circle cx={A.x} cy={A.y} r={7} fill="rgba(10,9,26,0.95)" stroke={P.text} strokeWidth={2.5} />
          <circle cx={B.x} cy={B.y} r={7} fill="rgba(10,9,26,0.95)" stroke={P.text} strokeWidth={2.5} />
        </SvgPart>

        <SvgPart id="rachunek" anchor={[narrow ? 34 : W / 2 - 190, 326]}>
          <text x={W / 2} y={334} textAnchor="middle" fontSize={narrow ? 27 : 30} fontWeight={700} fontFamily={FONT_DISPLAY}>
            <tspan fill={K.a}>{p}</tspan>
            <tspan fill={P.muted}>{" + "}</tspan>
            <tspan fill={K.b}>{q}</tspan>
            <tspan fill={P.muted}>{` = ${sum} `}</tspan>
            <tspan fill={verdictCol}>{sign}</tspan>
            <tspan fill={P.text}>{` ${L}`}</tspan>
          </text>
          {info.map((line, i) => (
            <text key={i} x={W / 2} y={366 + i * 24} textAnchor="middle" fontSize={fs} fontWeight={closed ? 600 : 400} fill={closed ? (ok ? P.accent : P.warn) : P.muted}>
              {line}
            </text>
          ))}
        </SvgPart>
      </g>
    </SvgStage>
  );
}
