/**
 * Koło dni tygodnia – reszta z dzielenia przez 7 (SVG).
 *
 * Tarcza z siedmioma dniami tygodnia (albo dwunastoma miesiącami). Skaczemy o `dni` pól: każde pełne okrążenie
 * (tydzień) przyprowadza nas z powrotem do dnia startu, więc się nie liczy – o wyniku decyduje tylko reszta
 * z dzielenia przez 7. Zapis: 30 = 4 · 7 + 2 → 2 dni dalej. Kliknięcie dnia na tarczy zmienia dzień startu.
 *
 * Elementy (id → YAML `parts`): tarcza, start, tygodnie, reszta, wynik.
 * Stan (`params` / `state` / `controls`):
 *   cykl  – "tydzien" (7 dni) | "miesiace" (12 miesięcy),
 *   start – numer pola startu (0 = poniedziałek / styczeń),
 *   dni   – o ile pól skaczemy (liczba dni albo miesięcy),
 *   wstecz – true: cofamy się („16 dni temu”),
 *   etap  – 0: tylko start, 1: pełne okrążenia, 2: cała droga i wynik (domyślnie 2).
 */
import { useEffect, useRef, useState } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import { DNI, DNI_KROTKO, MIESIACE, MIES_KROTKO, odmiana, useStepLocal } from "./zegar-skoki-wspolne";

const H = 440;

/** Wskazówka goni cel ze stałą (ograniczoną) prędkością – widać każde okrążenie, ale nie trwa to w nieskończoność. */
function useChase(target: number, perSecond: number, enabled: boolean): number {
  const [cur, setCur] = useState(target);
  const ref = useRef(target);
  useEffect(() => {
    if (!enabled) {
      ref.current = target;
      setCur(target);
      return;
    }
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const d = target - ref.current;
      const v = Math.min(perSecond, Math.max(2.5, Math.abs(d) * 3));
      const step = Math.sign(d) * Math.min(Math.abs(d), v * dt);
      ref.current += step;
      setCur(ref.current);
      if (Math.abs(target - ref.current) > 1e-4) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, perSecond, enabled]);
  return cur;
}

const pol = (cx: number, cy: number, r: number, deg: number): [number, number] => {
  const a = (deg * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
};

function sector(cx: number, cy: number, r0: number, r1: number, a0: number, a1: number) {
  const [x0, y0] = pol(cx, cy, r1, a0);
  const [x1, y1] = pol(cx, cy, r1, a1);
  const [x2, y2] = pol(cx, cy, r0, a1);
  const [x3, y3] = pol(cx, cy, r0, a0);
  return `M${x0},${y0} A${r1},${r1} 0 0 1 ${x1},${y1} L${x2},${y2} A${r0},${r0} 0 0 0 ${x3},${y3} Z`;
}

export default function KoloTygodnia() {
  const scene = useScene();
  const miesiace = String(useSceneValue("cykl", "tydzien")) === "miesiace";
  const N = miesiace ? 12 : 7;
  const startParam = ((Math.round(Number(useSceneValue("start", 2)) || 0) % N) + N) % N;
  const k = Math.max(0, Math.round(Number(useSceneValue("dni", 25)) || 0));
  const wstecz = !!useSceneValue("wstecz", false);
  const etap = Math.max(0, Math.min(2, Math.round(Number(useSceneValue("etap", 2)))));
  const [start, setStart] = useStepLocal(startParam, `${startParam}|${N}`);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 900);
  const narrow = W < 640;
  const sel = scene.active ?? scene.focus;

  const dir = wstecz ? -1 : 1;
  const q = Math.floor(k / N);
  const r = k % N;
  const end = (((start + dir * r) % N) + N) % N;
  const nazwy = miesiace ? MIESIACE : DNI;
  const krotko = miesiace ? MIES_KROTKO : DNI_KROTKO;

  const target = etap === 0 ? start : etap === 1 ? start + dir * q * N : start + dir * k;
  const p = useChase(target, 5 * N, scene.motion > 0);

  /* ── układ ── */
  const R = narrow ? 124 : 158;
  const cx = narrow ? W / 2 : Math.max(R + 46, Math.min(W * 0.34, 250));
  const cy = narrow ? 156 : H / 2 + 4;
  const r0 = R * 0.56;
  const step = 360 / N;
  const ang = (i: number) => -90 + i * step; // środek pola i
  const fsDay = narrow ? (miesiace ? 13 : 15) : miesiace ? 15 : 18;

  // pole, na którym właśnie stoi wskazówka (do podświetlenia w trakcie skoków)
  const here = ((Math.round(p) % N) + N) % N;
  const resztaWidac = etap === 2;

  // łuki skoków reszty (na zewnątrz tarczy)
  const hops: { d: string; n: number; mid: [number, number] }[] = [];
  if (resztaWidac)
    for (let j = 1; j <= r; j++) {
      const a0 = ang(start + dir * (j - 1));
      const a1 = ang(start + dir * j);
      const rr = R + 10;
      const [x0, y0] = pol(cx, cy, rr, a0 + dir * 6);
      const [x1, y1] = pol(cx, cy, rr, a1 - dir * 6);
      const [mx, my] = pol(cx, cy, rr + (narrow ? 18 : 22), (a0 + a1) / 2);
      hops.push({ d: `M${x0},${y0} A${rr},${rr} 0 0 ${dir > 0 ? 1 : 0} ${x1},${y1}`, n: j, mid: [mx, my] });
    }

  const rings = Math.min(q, 6);
  const jednostka: [string, string, string] = miesiace ? ["miesiąc", "miesiące", "miesięcy"] : ["dzień", "dni", "dni"];
  const okrazenie: [string, string, string] = miesiace ? ["pełny rok", "pełne lata", "pełnych lat"] : ["pełny tydzień", "pełne tygodnie", "pełnych tygodni"];

  /* ── tekst ── */
  const tx = narrow ? W / 2 : Math.min(W - 24, cx + R + 60 + (W - cx - R - 60 - 24) / 2);
  const anchorT = "middle";
  const lines = narrow
    ? { a: 336, b: 368, c: 396, d: 426 }
    : { a: cy - 118, b: cy - 64, c: cy - 10, d: cy + 56 };
  const textW = narrow ? W - 20 : W - cx - R - 70;
  const fsBig = Math.min(narrow ? 26 : 34, textW / 8.5);

  const kiedy = wstecz ? `${k} ${odmiana(k, jednostka)} temu` : `za ${k} ${odmiana(k, jednostka)}`;
  const teraz = `${miesiace ? "Teraz" : "Dziś"}: ${nazwy[start]}`;
  const rownanie = `${k} = ${q} · ${N} + ${r}`;
  const pelne = q === 0 ? `0 pełnych okrążeń` : `${q} ${odmiana(q, okrazenie)} → znowu ${nazwy[start]}`;
  const reszta =
    r === 0
      ? `reszta 0 → ten sam ${miesiace ? "miesiąc" : "dzień"}`
      : `reszta ${r} → ${r} ${odmiana(r, jednostka)} ${wstecz ? "wstecz" : "dalej"}`;

  const [hx, hy] = pol(cx, cy, r0 - 10, -90 + p * step);

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${teraz}, ${kiedy}: ${rownanie}, wynik ${nazwy[end]}`}>
      {/* ── tarcza ── */}
      <SvgPart id="tarcza" anchor={[cx - R * 0.78, cy - R * 0.78]}>
        <circle cx={cx} cy={cy} r={R + 2} fill="rgba(255,255,255,0.025)" stroke={P.faint} strokeWidth={1.5} />
        {Array.from({ length: N }, (_, i) => {
          const isStart = i === start;
          const isEnd = resztaWidac && i === end;
          const isHere = i === here && Math.abs(p - target) > 0.02;
          const weekend = !miesiace && i >= 5;
          return (
            <g
              key={i}
              style={{ cursor: "pointer" }}
              onClick={(e) => {
                e.stopPropagation();
                setStart(i);
              }}
            >
              <path
                d={sector(cx, cy, r0, R, ang(i) - step / 2 + 0.8, ang(i) + step / 2 - 0.8)}
                fill={isEnd ? P.accent : isHere ? P.text : weekend ? "rgba(255,255,255,0.09)" : "rgba(255,255,255,0.05)"}
                fillOpacity={isEnd ? 0.3 : isHere ? 0.18 : 1}
                stroke={isEnd ? P.accent : isStart ? P.y : P.faint}
                strokeWidth={isEnd || isStart ? 2.6 : 1}
              />
              {(() => {
                const [lx, ly] = pol(cx, cy, (r0 + R) / 2, ang(i));
                return (
                  <text x={lx} y={ly} dy="0.36em" textAnchor="middle" fontSize={fsDay} fontWeight={isEnd || isStart ? 700 : 500} fill={isEnd ? P.accent : isStart ? P.y : P.text} fontFamily={FONT} pointerEvents="none">
                    {krotko[i]}
                  </text>
                );
              })()}
            </g>
          );
        })}
      </SvgPart>

      {/* ── start ── */}
      <SvgPart id="start" anchor={pol(cx, cy, R + 24, ang(start) - step * 0.42)}>
        {(() => {
          const [fx, fy] = pol(cx, cy, r0 + 9, ang(start));
          return <circle cx={fx} cy={fy} r={5} fill={P.y} pointerEvents="none" />;
        })()}
        <path d={sector(cx, cy, r0, R, ang(start) - step / 2 + 0.8, ang(start) + step / 2 - 0.8)} fill="none" stroke={P.y} strokeWidth={sel === "start" ? 4 : 0} pointerEvents="none" />
      </SvgPart>

      {/* ── pełne okrążenia (w środku tarczy) ── */}
      <SvgPart id="tygodnie" anchor={[cx + r0 * 0.62, cy - r0 * 0.62]}>
        {etap >= 1 &&
          Array.from({ length: rings }, (_, i) => {
            const rr = r0 * (0.86 - i * 0.1);
            return <circle key={i} cx={cx} cy={cy} r={rr} fill="none" stroke={P.y} strokeOpacity={0.55 - i * 0.05} strokeWidth={2} strokeDasharray="10 7" pointerEvents="none" />;
          })}
        <circle cx={cx} cy={cy} r={r0 * 0.42} fill={P.panel} stroke={P.faint} pointerEvents="none" />
        <text x={cx} y={cy - 6} textAnchor="middle" fontSize={narrow ? 24 : 30} fontWeight={700} fill={etap >= 1 ? P.y : P.dim} fontFamily={FONT} pointerEvents="none">
          {etap >= 1 ? `${q} ×` : "?"}
        </text>
        <text x={cx} y={cy + (narrow ? 15 : 19)} textAnchor="middle" fontSize={13} fill={P.muted} fontFamily={FONT} pointerEvents="none">
          {miesiace ? "po 12 mies." : "po 7 dni"}
        </text>
      </SvgPart>

      {/* wskazówka */}
      <circle cx={hx} cy={hy} r={narrow ? 8 : 9} fill={P.accent} stroke="#0b0a1c" strokeWidth={2} pointerEvents="none" />

      {/* ── skoki reszty ── */}
      <SvgPart id="reszta" anchor={hops.length ? [hops[hops.length - 1]!.mid[0] + 20, hops[hops.length - 1]!.mid[1] - 18] : pol(cx, cy, R + 26, ang(end) + step * 0.42)}>
        {hops.map((h) => (
          <g key={h.n} pointerEvents="none">
            <path d={h.d} fill="none" stroke={P.accent} strokeWidth={sel === "reszta" ? 4 : 3} strokeLinecap="round" />
            <circle cx={h.mid[0]} cy={h.mid[1]} r={narrow ? 10 : 11} fill={P.panel} stroke={P.accent} strokeWidth={1.5} />
            <text x={h.mid[0]} y={h.mid[1]} dy="0.36em" textAnchor="middle" fontSize={13} fontWeight={700} fill={P.accent} fontFamily={FONT}>
              {h.n}
            </text>
          </g>
        ))}
      </SvgPart>

      {/* ── zapis ── */}
      <SvgPart id="wynik" anchor={narrow ? [W - 26, lines.b - 8] : [tx + textW / 2 - 6, lines.a - 26]}>
        <g pointerEvents="none" fontFamily={FONT}>
          <text x={tx} y={lines.a} textAnchor={anchorT} fontSize={narrow ? 15 : 18} fill={P.muted}>
            {narrow ? `${teraz} · ${kiedy}` : teraz}
          </text>
          {!narrow && (
            <text x={tx} y={lines.a + 26} textAnchor={anchorT} fontSize={18} fill={P.muted}>
              {kiedy}
            </text>
          )}
          <text x={tx} y={lines.b + (narrow ? 0 : 18)} textAnchor={anchorT} fontSize={fsBig} fontWeight={700} fill={P.text} style={{ fontVariantNumeric: "tabular-nums" }}>
            {rownanie}
          </text>
          <text x={tx} y={lines.c + (narrow ? 0 : 14)} textAnchor={anchorT} fontSize={narrow ? 15 : 17} fill={etap >= 1 ? P.y : P.dim}>
            {etap >= 1 ? pelne : `${q} · ${N} = ${q * N} – pełne okrążenia`}
          </text>
          <text x={tx} y={lines.c + (narrow ? 0 : 42)} textAnchor={anchorT} fontSize={narrow ? 0 : 17} fill={resztaWidac ? P.accent : P.dim}>
            {narrow ? "" : reszta}
          </text>
          <text x={tx} y={lines.d + (narrow ? 0 : 30)} textAnchor={anchorT} fontSize={narrow ? 19 : 30} fontWeight={700} fill={resztaWidac ? P.accent : P.dim}>
            {narrow ? (resztaWidac ? `${reszta.replace(/ (dalej|wstecz)$/, "")} → ${nazwy[end]}` : "reszta ?") : resztaWidac ? nazwy[end] : "?"}
          </text>
        </g>
      </SvgPart>
    </SvgStage>
  );
}
