/**
 * Lupa na osi liczbowej (SVG): dziesiąte i setne.
 *
 * Górna oś biegnie od `od` do `do` (jedna albo dwie jednostki) i każdą jednostkę dzieli na `podzial` części
 * (zwykle 10 – kreski co 0,1). Lupa obejmuje jeden odcinek 0,1 i pokazuje go pod spodem w powiększeniu:
 * podzielony na dziesięć setnych (0,20; 0,21; …; 0,30). Punkt przeciąga się po osi (albo po powiększeniu) i ma
 * odczyt; lupa jedzie razem z nim. Skoki pokazują drogę: od całości skoki po 0,1, potem w lupie skoki po 0,01.
 * Drugi punkt (biały) służy do porównywania: większa liczba leży na osi bardziej w prawo.
 *
 * Elementy (id → YAML `parts`): os, dzialka, lupa, setna, punkt, drugi.
 * Stan: od, do (końce osi, liczby całkowite), podzial (10 | 20 | 5 | 4 | 2), punkt (liczba), lupa (bool),
 * lupaOd (początek odcinka w lupie, np. 0.2; gdy punkt jest poza nim – lupa idzie za punktem), skoki (bool),
 * drugi (liczba albo brak / −1 – bez drugiego punktu), wskaz ("" | "dzialka" | "setna").
 */
import { useRef, type PointerEvent } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { liczba, svgPoint, useElementSize, viewWidth } from "./plansza";
import { FONT, FONT_NUM, KD, P, dziesietny } from "./setka-dziesietna-wspolne";

const H = 440;
const MX = 44; // margines poziomy osi

const num = (v: unknown, d: number) => {
  const n = Number(v);
  return v === null || v === undefined || v === "" || !Number.isFinite(n) ? d : n;
};
const r2 = (v: number) => Math.round(v * 100) / 100;

export default function LupaNaOsi() {
  const scene = useScene();
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 960);

  const od = Math.round(num(useSceneValue("od", 0), 0));
  const doo = Math.max(od + 1, Math.min(od + 2, Math.round(num(useSceneValue("do", od + 1), od + 1))));
  const podzialRaw = num(useSceneValue("podzial", 10), 10);
  const podzial = [2, 4, 5, 10, 20].includes(podzialRaw) ? podzialRaw : 10;
  const lupaOn = !!useSceneValue("lupa", true) && (podzial === 10 || podzial === 20);
  const skoki = !!useSceneValue("skoki", false);
  const wskaz = String(useSceneValue("wskaz", "") ?? "");
  const step = lupaOn ? 0.01 : 1 / podzial;
  const snap = (v: number) => r2(Math.min(doo, Math.max(od, Math.round(v / step) * step)));
  const p = snap(num(useSceneValue("punkt", od + 0.34), od + 0.34));
  const drugiRaw = num(useSceneValue("drugi", -1), -1);
  const drugi = drugiRaw >= od && drugiRaw <= doo ? r2(drugiRaw) : null;
  const lupaOdRaw = num(useSceneValue("lupaOd", -1), -1);

  // odcinek w lupie: zadany (gdy punkt w nim leży) albo ten, w którym jest punkt
  const auto = Math.min(doo - 0.1, Math.floor(p * 10 + 1e-6) / 10);
  const a = r2(lupaOdRaw >= od && lupaOdRaw <= doo - 0.1 && p >= lupaOdRaw - 1e-6 && p <= lupaOdRaw + 0.1 + 1e-6 ? lupaOdRaw : auto);
  const b = r2(a + 0.1);

  const Y1 = lupaOn ? 122 : 200;
  const Y2 = 296;
  const X = (v: number) => MX + ((v - od) / (doo - od)) * (W - 2 * MX);
  const XM = (v: number) => MX + ((v - a) / 0.1) * (W - 2 * MX);
  const unitPx = (W - 2 * MX) / (doo - od);

  // kreski górnej osi
  const nT = (doo - od) * podzial;
  const ticks = Array.from({ length: nT + 1 }, (_, i) => {
    const v = r2(od + i / podzial);
    const whole = i % podzial === 0;
    const tenth = podzial === 20 ? i % 2 === 0 : true;
    return { v, whole, tenth };
  });
  const labelEvery = (() => {
    if (podzial <= 5) return 1;
    const tenthPx = unitPx / 10;
    return tenthPx >= 42 ? 1 : tenthPx >= 21 ? 5 : 10; // w dziesiątych
  })();

  // powiększenie: setne
  const magPx = (W - 2 * MX) / 10;
  const magLabelAll = magPx >= 54;

  // przeciąganie
  const drag = useRef<"os" | "lupa" | null>(null);
  const valueAt = (where: "os" | "lupa", clientX: number, clientY: number) => {
    const q = svgPoint(svgRef.current, clientX, clientY);
    if (!q) return null;
    if (where === "os") return snap(od + ((q.x - MX) / (W - 2 * MX)) * (doo - od));
    const v = a + ((q.x - MX) / (W - 2 * MX)) * 0.1;
    return r2(Math.min(b, Math.max(a, Math.round(v * 100) / 100)));
  };
  const handlers = (where: "os" | "lupa") => ({
    onPointerDown: (e: PointerEvent<SVGRectElement>) => {
      e.stopPropagation();
      (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
      drag.current = where;
      const v = valueAt(where, e.clientX, e.clientY);
      if (v !== null && v !== p) scene.setValue("punkt", v);
    },
    onPointerMove: (e: PointerEvent<SVGRectElement>) => {
      if (drag.current !== where) return;
      const v = valueAt(where, e.clientX, e.clientY);
      if (v !== null && v !== p) scene.setValue("punkt", v);
    },
    onPointerUp: () => (drag.current = null),
    onPointerCancel: () => (drag.current = null),
  });

  // skoki: od całości po 0,1 do początku lupy, potem w lupie po 0,01
  const hopsTop: [number, number][] = [];
  const hopsMag: [number, number][] = [];
  if (skoki) {
    const base = Math.floor(p + 1e-6);
    const st = lupaOn ? 0.1 : 1 / podzial;
    const endTop = lupaOn ? a : p;
    for (let v = base; v < endTop - 1e-6; v = r2(v + st)) hopsTop.push([v, r2(v + st)]);
    if (lupaOn) for (let v = a; v < p - 1e-6; v = r2(v + 0.01)) hopsMag.push([v, r2(v + 0.01)]);
  }
  const arc = (x1: number, x2: number, y: number, color: string, key: string, delay: number) => {
    const h = Math.min(34, (x2 - x1) * 0.55 + 6);
    return (
      <path
        key={key}
        className="ln-hop"
        pathLength={1}
        style={{ animationDelay: `${delay}s` }}
        d={`M${x1},${y - 4} Q${(x1 + x2) / 2},${y - 4 - h * 2} ${x2},${y - 4}`}
        fill="none"
        stroke={color}
        strokeWidth={2.6}
        strokeLinecap="round"
      />
    );
  };

  const fmt2 = (v: number) => dziesietny(Math.round(v * 100), 2);
  const inMag = (v: number | null) => v !== null && v >= a - 1e-6 && v <= b + 1e-6;
  const lit = (id: string) => wskaz === id || scene.active === id;
  const px = X(p);
  const bubbleW = Math.max(74, liczba(p).length * 19 + 26);
  const bx = Math.min(W - bubbleW / 2 - 6, Math.max(bubbleW / 2 + 6, px));
  const keyHops = `${p}-${a}-${skoki}`;

  let porownanie = "";
  if (drugi !== null) {
    const s = p > drugi ? ">" : p < drugi ? "<" : "=";
    porownanie = `${liczba(p)} ${s} ${liczba(drugi)}`;
  }

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Oś liczbowa od ${od} do ${doo}, punkt ${liczba(p)}`}>
      <style>{`
        .ln-hop { stroke-dasharray: 1; stroke-dashoffset: 1; animation: ln-hop .28s ease-in-out forwards; }
        @keyframes ln-hop { to { stroke-dashoffset: 0; } }
        .ln-move { transition: transform .35s cubic-bezier(.3,.7,.2,1); }
        @media (prefers-reduced-motion: reduce) { .ln-hop { animation-duration: .01s; animation-delay: 0s !important; } .ln-move { transition: none; } }
      `}</style>

      {/* ── lejek lupy: od ramki na osi do powiększenia ── */}
      {lupaOn && (
        <SvgPart id="lupa" anchor={[X(b) + 22, Y1 - 30]}>
          <path
            d={`M${X(a)},${Y1 + 26} L${MX - 14},${Y2 - 44} L${W - MX + 14},${Y2 - 44} L${X(b)},${Y1 + 26} Z`}
            fill={P.text}
            fillOpacity={0.035}
            stroke={P.faint}
            strokeWidth={1.5}
          />
          <rect x={MX - 18} y={Y2 - 44} width={W - 2 * MX + 36} height={98} rx={14} fill="rgba(10,9,26,0.6)" stroke={P.line} strokeOpacity={0.5} strokeWidth={2} />
          <rect x={X(a) - 6} y={Y1 - 26} width={X(b) - X(a) + 12} height={52} rx={10} fill={P.text} fillOpacity={0.06} stroke={P.text} strokeWidth={2.5} />
          <text x={W - MX + 8} y={Y2 - 52} textAnchor="end" fontSize={18} fill={P.muted} fontFamily={FONT}>
            lupa: od {fmt2(a)} do {fmt2(b)}
          </text>
        </SvgPart>
      )}

      {/* ── górna oś ── */}
      <SvgPart id="os" anchor={[W - MX + 2, Y1 - 34]}>
        <line x1={MX - 16} x2={W - MX + 22} y1={Y1} y2={Y1} stroke={P.text} strokeWidth={3} />
        <path d={`M${W - MX + 16},${Y1 - 8} L${W - MX + 32},${Y1} L${W - MX + 16},${Y1 + 8} Z`} fill={P.text} />
        {ticks.map(({ v, whole, tenth }, i) => {
          const x = X(v);
          const hgt = whole ? 18 : tenth ? 11 : 7;
          const showLabel = whole || (podzial <= 5 ? true : tenth && Math.round((v - od) * 10) % labelEvery === 0);
          return (
            <g key={i}>
              <line x1={x} x2={x} y1={Y1 - hgt} y2={Y1 + hgt} stroke={whole ? P.text : tenth && podzial >= 10 ? KD.dziesiate : P.muted} strokeWidth={whole ? 3 : 2} strokeLinecap="round" />
              {showLabel && (
                <text x={x} y={Y1 + (whole ? 46 : 40)} textAnchor="middle" fontSize={whole ? 26 : 19} fontWeight={700} fill={whole ? P.text : podzial >= 10 ? KD.dziesiate : P.muted} fontFamily={FONT_NUM}>
                  {liczba(v)}
                </text>
              )}
            </g>
          );
        })}
      </SvgPart>

      {/* działka 0,1 (albo 1/podział) na górnej osi */}
      <SvgPart id="dzialka" anchor={[X(od + 1 / podzial / 2), Y1 - 54]}>
        <path
          d={`M${X(od)},${Y1 - 20} L${X(od)},${Y1 - 30} L${X(od + 1 / podzial)},${Y1 - 30} L${X(od + 1 / podzial)},${Y1 - 20}`}
          fill="none"
          stroke={P.accent}
          strokeWidth={lit("dzialka") ? 3 : 0}
          strokeLinejoin="round"
        />
        {lit("dzialka") && (
          <text x={X(od + 1 / podzial / 2)} y={Y1 - 38} textAnchor="middle" fontSize={19} fontWeight={700} fill={P.accent} fontFamily={FONT_NUM}>
            {liczba(1 / podzial)}
          </text>
        )}
        <rect x={X(od)} y={Y1 - 40} width={Math.max(16, X(od + 1 / podzial) - X(od))} height={22} fill="transparent" />
      </SvgPart>

      {/* skoki po górnej osi */}
      {hopsTop.map(([u, v], i) => arc(X(u), X(v), Y1, KD.dziesiate, `${keyHops}-t${i}`, i * 0.28))}

      {/* drugi punkt (biały) – na górnej osi */}
      {drugi !== null && (
        <SvgPart id="drugi" anchor={[X(drugi) + 26, Y1 + 74]}>
          <circle cx={X(drugi)} cy={Y1} r={9} fill={P.text} stroke="#0b0a17" strokeWidth={2.5} />
          <text x={X(drugi)} y={Y1 + (lupaOn ? 76 : 80)} textAnchor="middle" fontSize={21} fontWeight={700} fill={P.text} fontFamily={FONT_NUM}>
            {liczba(drugi)}
          </text>
        </SvgPart>
      )}

      {/* punkt z odczytem */}
      <SvgPart id="punkt" anchor={[bx + bubbleW / 2 + 16, 46]}>
        <g className="ln-move" style={{ transform: `translateX(${px}px)` }}>
          <line x1={0} x2={0} y1={Y1 - 10} y2={70} stroke={P.accent} strokeWidth={2} strokeDasharray="4 5" opacity={0.6} />
          <circle cx={0} cy={Y1} r={11} fill={P.accent} stroke="#0b0a17" strokeWidth={2.5} />
        </g>
        <g className="ln-move" style={{ transform: `translateX(${bx}px)` }}>
          <rect x={-bubbleW / 2} y={24} width={bubbleW} height={46} rx={23} fill={P.panel} stroke={P.accent} strokeWidth={2.5} />
          <text x={0} y={56} textAnchor="middle" fontSize={25} fontWeight={700} fill={P.accent} fontFamily={FONT_NUM}>
            {liczba(p)}
          </text>
        </g>
      </SvgPart>

      {/* przeciąganie po górnej osi */}
      <rect x={MX - 24} y={Y1 - 40} width={W - 2 * MX + 48} height={70} fill="transparent" style={{ touchAction: "none", cursor: "ew-resize" }} {...handlers("os")} />

      {/* ── powiększenie: setne ── */}
      {lupaOn && (
        <g>
          <line x1={MX} x2={W - MX} y1={Y2} y2={Y2} stroke={P.text} strokeWidth={3} />
          {Array.from({ length: 11 }, (_, i) => {
            const v = r2(a + i / 100);
            const x = XM(v);
            const end = i === 0 || i === 10;
            const mid = i === 5;
            const show = magLabelAll || end || mid;
            return (
              <g key={i}>
                <line x1={x} x2={x} y1={Y2 - (end ? 16 : mid ? 12 : 9)} y2={Y2 + (end ? 16 : mid ? 12 : 9)} stroke={end ? KD.dziesiate : KD.setne} strokeWidth={end ? 3 : 2} strokeLinecap="round" />
                {show && (
                  <text x={x} y={Y2 + 40} textAnchor="middle" fontSize={end ? 21 : 19} fontWeight={700} fill={end ? KD.dziesiate : KD.setne} fontFamily={FONT_NUM}>
                    {fmt2(v)}
                  </text>
                )}
              </g>
            );
          })}
          <SvgPart id="setna" anchor={[XM(a + 0.005), Y2 - 46]}>
            <path
              d={`M${XM(a)},${Y2 - 18} L${XM(a)},${Y2 - 26} L${XM(a + 0.01)},${Y2 - 26} L${XM(a + 0.01)},${Y2 - 18}`}
              fill="none"
              stroke={P.accent}
              strokeWidth={lit("setna") ? 3 : 0}
              strokeLinejoin="round"
            />
            {lit("setna") && (
              <text x={XM(a + 0.005)} y={Y2 - 32} textAnchor="middle" fontSize={19} fontWeight={700} fill={P.accent} fontFamily={FONT_NUM}>
                0,01
              </text>
            )}
            <rect x={XM(a)} y={Y2 - 36} width={magPx} height={20} fill="transparent" />
          </SvgPart>
          {hopsMag.map(([u, v], i) => arc(XM(u), XM(v), Y2, KD.setne, `${keyHops}-m${i}`, hopsTop.length * 0.28 + i * 0.22))}
          {inMag(drugi) && (
            <g pointerEvents="none">
              <circle cx={XM(drugi!)} cy={Y2} r={9} fill={P.text} stroke="#0b0a17" strokeWidth={2.5} />
            </g>
          )}
          {inMag(p) && (
            <g className="ln-move" style={{ transform: `translateX(${XM(p)}px)` }} pointerEvents="none">
              <circle cx={0} cy={Y2} r={11} fill={P.accent} stroke="#0b0a17" strokeWidth={2.5} />
            </g>
          )}
          <rect x={MX - 12} y={Y2 - 30} width={W - 2 * MX + 24} height={60} fill="transparent" style={{ touchAction: "none", cursor: "ew-resize" }} {...handlers("lupa")} />
        </g>
      )}

      {/* porównanie dwóch punktów */}
      {porownanie && (
        <text x={W / 2} y={H - 22} textAnchor="middle" fontSize={24} fontWeight={700} fill={P.text} fontFamily={FONT_NUM} pointerEvents="none">
          {porownanie}
          <tspan fontSize={18} fontWeight={500} fill={P.muted} fontFamily={FONT}>
            {"  "}
            {p === drugi ? "– ten sam punkt" : "– bardziej w prawo = większa"}
          </tspan>
        </text>
      )}
    </SvgStage>
  );
}
