/**
 * Trójkąt przyrostów i tempo zmiany (SVG) – lekcja „Wykres mówi: o ile i jak szybko?”.
 *
 * Wykres z lekcji: stygnięcie otwartego kubka herbaty (pomiary co 4 min: 90, 82, 75, 69, 63, 58 °C) albo wycieczka
 * rowerowa z postojem (0, 15, 30, 40, 50 min → 0, 4, 8, 8, 11 km). Na osi poziomej są przesuwane znaczniki.
 *   tryb „przyrost” – dwa znaczniki t₁ i t₂; trójkąt przyrostów: poziomy bok = Δt, pionowy bok = ΔT (albo Δs),
 *                     przeciwprostokątna = średnie tempo zmiany; w ramce rachunek: Δ = koniec − początek, tempo = Δ : Δt
 *                     (°C/min albo km/min i km/h).
 *   tryb „odczyt”   – jeden znacznik t; od osi w górę do krzywej i w lewo do osi pionowej – odczyt między pomiarami
 *                     (interpolacja).
 * Herbata: gładka krzywa to model stygnięcia T = 20 °C + 70 °C · e^(−0,03·t) – ten sam co w scenie `fizyka/stygniecie`;
 * przechodzi przez pomiary z tabeli (różnice < 0,2 °C). W chwilach pomiarów scena podaje wartości z tabeli,
 * między nimi – odczyt z krzywej (np. 6 min → 78,5 °C). Rower: między pomiarami jazda ze stałą prędkością (odcinki).
 *
 * Elementy (id → YAML `parts`): krzywa, pomiary, znacznik, przyrost-czasu, przyrost-wartosci, tempo, odczyt.
 * Stan (`params` / `state` / `controls`):
 *   dane ("herbata" | "rower"), tryb ("przyrost" | "odczyt"), t1, t2 (min – znaczniki trójkąta), t (min – odczyt).
 * Znaczniki można przeciągać po osi czasu; scena ustawia wtedy suwaki `t1`, `t2`, `t` (krok 1 min).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { F, FONT, svgPoint, useElementSize } from "./svg-wspolne";
import { Cross, Pill, num, pl, plRate } from "./wykres-z-punktow-wspolne";
import { useRef, type PointerEvent } from "react";

interface Dane {
  x: { nazwa: string; sym: string; unit: string; min: number; max: number; step: number; minor: number };
  y: { nazwa: string; sym: string; unit: string; min: number; max: number; step: number; minor: number; dec: number };
  t: number[];
  v: number[];
  /** wartość w dowolnej chwili (krzywa) */
  f: (t: number) => number;
  /** czy między pomiarami rysujemy odcinki (true) czy gładką krzywą */
  odcinki: boolean;
}

const tea = (t: number) => 20 + 70 * Math.exp(-0.03 * t);

const DANE: Record<string, Dane> = {
  herbata: {
    x: { nazwa: "czas", sym: "t", unit: "min", min: 0, max: 21.5, step: 4, minor: 1 },
    y: { nazwa: "temperatura", sym: "T", unit: "°C", min: 50, max: 93, step: 10, minor: 5, dec: 1 },
    t: [0, 4, 8, 12, 16, 20],
    v: [90, 82, 75, 69, 63, 58],
    f: tea,
    odcinki: false,
  },
  rower: {
    x: { nazwa: "czas", sym: "t", unit: "min", min: 0, max: 53, step: 10, minor: 5 },
    y: { nazwa: "droga", sym: "s", unit: "km", min: 0, max: 12.5, step: 2, minor: 1, dec: 2 },
    t: [0, 15, 30, 40, 50],
    v: [0, 4, 8, 8, 11],
    f: (t) => {
      const T = [0, 15, 30, 40, 50];
      const V = [0, 4, 8, 8, 11];
      for (let k = 0; k < T.length - 1; k++) if (t <= T[k + 1]!) return V[k]! + ((t - T[k]!) / (T[k + 1]! - T[k]!)) * (V[k + 1]! - V[k]!);
      return V[V.length - 1]!;
    },
    odcinki: true,
  },
};

export default function TrojkatPrzyrostow() {
  const scene = useScene();
  const klucz = String(useSceneValue("dane", "herbata"));
  const D = DANE[klucz] ?? DANE.herbata!;
  const tryb = String(useSceneValue("tryb", "przyrost")) === "odczyt" ? "odczyt" : "przyrost";
  const tLast = D.t[D.t.length - 1]!;
  const clampT = (v: number) => Math.min(tLast, Math.max(D.t[0]!, Math.round(v)));
  const t1 = clampT(num(useSceneValue("t1", 0), 0));
  const t2 = clampT(num(useSceneValue("t2", 4), 4));
  const tR = clampT(num(useSceneValue("t", 6), 6));

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = Math.max(300, Math.round(size.w || 760));
  const H = Math.max(300, Math.round(size.h || 440));
  const narrow = W < 640;

  /** wartość w chwili t: w chwilach pomiarów – z tabeli, między nimi – z krzywej (zaokrąglona jak odczyt z wykresu) */
  const value = (t: number) => {
    const k = D.t.indexOf(t);
    if (k >= 0) return D.v[k]!;
    const p = 10 ** D.y.dec;
    return Math.round(D.f(t) * p) / p;
  };
  const fy = (v: number) => pl(v, D.y.dec);

  /* ── układ ── */
  const panelW = narrow ? W - 28 : Math.min(300, Math.max(240, W * 0.34));
  const panelH = narrow ? 84 : 0;
  const left = 56;
  const right = narrow ? W - 22 : W - panelW - 44;
  const top = narrow ? 14 + panelH + 40 : 46;
  const bottom = H - 62;
  const hy = bottom + 15; // znaczniki wiszą pod osią czasu, żeby nie zasłaniać podpisów osi pionowej
  const X = (t: number) => left + ((t - D.x.min) / (D.x.max - D.x.min)) * (right - left);
  const tOfX = (x: number) => D.x.min + ((x - left) / (right - left)) * (D.x.max - D.x.min);
  const Y = (v: number) => bottom - ((v - D.y.min) / (D.y.max - D.y.min)) * (bottom - top);

  const xTicks: number[] = [];
  for (let t = D.x.min; t <= D.x.max + 1e-9; t += D.x.step) xTicks.push(t);
  const yTicks: number[] = [];
  for (let v = Math.ceil(D.y.min / D.y.step) * D.y.step; v <= D.y.max + 1e-9; v += D.y.step) yTicks.push(v);
  const gridX: number[] = [];
  for (let t = D.x.min; t <= D.x.max + 1e-9; t += D.x.minor) gridX.push(X(t));
  const gridY: number[] = [];
  for (let v = Math.ceil(D.y.min / D.y.minor) * D.y.minor; v <= D.y.max + 1e-9; v += D.y.minor) gridY.push(Y(v));

  /* krzywa */
  const curve = D.odcinki
    ? `M${D.t.map((t, k) => `${X(t).toFixed(1)},${Y(D.v[k]!).toFixed(1)}`).join(" L")}`
    : `M${Array.from({ length: 81 }, (_, k) => {
        const t = (tLast * k) / 80;
        return `${X(t).toFixed(1)},${Y(D.f(t)).toFixed(1)}`;
      }).join(" L")}`;

  /* ── przeciąganie znaczników ── */
  const dragKey = useRef<string | null>(null);
  const cur = { t1, t2, t: tR } as Record<string, number>;
  const onDown = (key: string) => (e: PointerEvent<SVGGElement>) => {
    e.stopPropagation();
    dragKey.current = key;
    (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: PointerEvent<SVGGElement>) => {
    const key = dragKey.current;
    if (!key) return;
    const p = svgPoint(svgRef.current, e.clientX, e.clientY);
    if (!p) return;
    const v = clampT(tOfX(p.x));
    if (v !== cur[key]) scene.setValue(key, v);
  };
  const onUp = (e: PointerEvent<SVGGElement>) => {
    dragKey.current = null;
    (e.currentTarget as Element).releasePointerCapture?.(e.pointerId);
  };
  const handle = (key: string, t: number, label: string, color: string) => (
    <g
      key={key}
      role="slider"
      aria-label={`znacznik ${label}`}
      aria-valuenow={t}
      tabIndex={0}
      style={{ cursor: "grab", touchAction: "none" }}
      onPointerDown={onDown(key)}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          const v = clampT(t + (e.key === "ArrowLeft" ? -1 : 1));
          if (v !== t) scene.setValue(key, v);
        }
      }}
    >
      <rect x={X(t) - 22} y={bottom - 10} width={44} height={50} fill="transparent" />
      <line x1={X(t)} y1={bottom} x2={X(t)} y2={hy - 13} stroke={color} strokeWidth={2} />
      <circle cx={X(t)} cy={hy} r={13} fill={F.ink} stroke={color} strokeWidth={2.2} />
      <text x={X(t)} y={hy} dy="0.36em" textAnchor="middle" fontSize={13} fontWeight={700} fill={color} fontFamily={FONT} pointerEvents="none">
        {label}
      </text>
    </g>
  );

  /* ── rachunek ── */
  const a = Math.min(t1, t2);
  const b = Math.max(t1, t2);
  const va = value(a);
  const vb = value(b);
  const dt = b - a;
  const dv = Math.round((vb - va) * 100) / 100;
  const rate = dt > 0 ? dv / dt : NaN;
  const rower = klucz === "rower";
  const yS = D.y.sym;
  const lines: { text: string; color: string; bold?: boolean; big?: boolean }[] = [];
  if (tryb === "przyrost") {
    if (dt === 0) {
      lines.push({ text: "Rozsuń znaczniki t₁ i t₂.", color: F.muted });
    } else {
      lines.push({ text: `Δt = ${pl(b)} − ${pl(a)} = ${pl(dt)} min`, color: F.light, bold: true });
      lines.push({ text: `Δ${yS} = ${fy(vb)} − ${fy(va)} = ${dv > 0 ? "+" : ""}${fy(dv)} ${D.y.unit}`, color: F.violet, bold: true });
      if (rower) {
        const kmh = rate * 60;
        const kmmin = Math.round(rate * 100) / 100;
        const exact = Math.abs(kmmin - rate) < 1e-9;
        lines.push({ text: `tempo = ${fy(dv)} km : ${pl(dt)} min ${exact ? "=" : "≈"} ${plRate(kmmin)} km/min`, color: F.text });
        lines.push({ text: `prędkość = ${pl(kmh, 1)} km/h`, color: F.accent, bold: true, big: true });
        const ile = 60 / dt;
        const ileExact = Math.abs(Math.round(ile * 100) / 100 - ile) < 1e-9;
        lines.push({
          text: dv === 0 ? "droga się nie zmienia – postój" : `w 60 min: ${fy(dv)} km · ${pl(ile, 2)} ${ileExact ? "=" : "≈"} ${pl(kmh, 1)} km`,
          color: F.muted,
        });
      } else {
        lines.push({ text: `tempo = ${fy(dv)} °C : ${pl(dt)} min`, color: F.text });
        lines.push({ text: `= ${plRate(Math.round(rate * 100) / 100)} °C/min`, color: F.accent, bold: true, big: true });
        lines.push({ text: dv < 0 ? `stygnie o ${plRate(Math.round(-rate * 100) / 100)} °C w każdą minutę` : dv === 0 ? "temperatura się nie zmienia" : "temperatura rośnie", color: F.muted });
      }
    }
  } else {
    const k = D.t.indexOf(tR);
    lines.push({ text: `t = ${pl(tR)} min`, color: F.light, bold: true });
    lines.push({ text: `${yS} ${k >= 0 ? "=" : "≈"} ${fy(value(tR))} ${D.y.unit}`, color: F.accent, bold: true, big: true });
    if (k >= 0) lines.push({ text: "to pomiar z tabeli", color: F.muted });
    else {
      let j = 0;
      while (D.t[j + 1]! < tR) j++;
      lines.push({ text: `między pomiarami: ${fy(D.v[j]!)} i ${fy(D.v[j + 1]!)} ${D.y.unit}`, color: F.muted });
      lines.push({ text: "odczyt z linii = interpolacja", color: F.muted });
    }
  }

  /* ── punkty trójkąta ── */
  const P1 = { x: X(a), y: Y(va) };
  const P2 = { x: X(b), y: Y(vb) };
  const down = vb < va;
  const dtBelow = !down && dv !== 0 && P1.y + 22 < bottom - 6; // pod bokiem tylko, gdy nie wchodzi na oś czasu
  const dtLabelY = dtBelow ? P1.y + 22 : P1.y - 12;
  const dvW = 14 * 0.56 * `Δ${D.y.sym} = ${fy(Math.round((vb - va) * 100) / 100)} ${D.y.unit}`.length + 6;
  const dvLabelRight = P2.x + 12 + dvW < W - 6 && (narrow || P2.x + 12 + dvW < right + 36);
  // brak miejsca po prawej: podpis na lewo od całego trójkąta (nie w środku)

  const panelX = narrow ? 14 : right + 40;
  const panelY = narrow ? 12 : top - 4;
  const lineH = narrow ? 19 : 26;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Wykres: ${D.y.nazwa} od czasu, ${tryb === "odczyt" ? "odczyt między pomiarami" : "trójkąt przyrostów"}`}>
      {/* kratka */}
      <g pointerEvents="none">
        {gridX.map((x, k) => (
          <line key={`gx${k}`} x1={x} y1={top} x2={x} y2={bottom} stroke={F.text} strokeOpacity={0.06} />
        ))}
        {gridY.map((y, k) => (
          <line key={`gy${k}`} x1={left} y1={y} x2={right} y2={y} stroke={F.text} strokeOpacity={0.06} />
        ))}
      </g>

      {/* osie */}
      <g fontFamily={FONT} pointerEvents="none">
        <line x1={left} y1={bottom} x2={left} y2={top - 14} stroke={F.text} strokeOpacity={0.8} strokeWidth={2} />
        <path d={`M${left - 5},${top - 6} L${left},${top - 16} L${left + 5},${top - 6}`} fill="none" stroke={F.text} strokeOpacity={0.8} strokeWidth={2} />
        <line x1={left} y1={bottom} x2={right + 10} y2={bottom} stroke={F.text} strokeOpacity={0.8} strokeWidth={2} />
        <path d={`M${right + 2},${bottom - 5} L${right + 12},${bottom} L${right + 2},${bottom + 5}`} fill="none" stroke={F.text} strokeOpacity={0.8} strokeWidth={2} />
        {yTicks.map((v) => (
          <g key={v}>
            <line x1={left - 5} y1={Y(v)} x2={left} y2={Y(v)} stroke={F.text} strokeOpacity={0.8} />
            <text x={left - 9} y={Y(v)} dy="0.36em" textAnchor="end" fontSize={13} fill={F.muted}>
              {pl(v)}
            </text>
          </g>
        ))}
        {xTicks.map((t) => (
          <g key={t}>
            <line x1={X(t)} y1={bottom} x2={X(t)} y2={bottom + 5} stroke={F.text} strokeOpacity={0.8} />
            <text x={X(t)} y={bottom + 42} textAnchor="middle" fontSize={13} fill={F.muted}>
              {pl(t)}
            </text>
          </g>
        ))}
        <text x={left - 46} y={top - 24} fontSize={13} fill={F.text}>
          {`${D.y.nazwa} `}
          <tspan fontWeight={700}>{`${D.y.sym} [${D.y.unit}]`}</tspan>
        </text>
        <text x={right + 10} y={bottom + 58} textAnchor="end" fontSize={13} fill={F.text}>
          {`${D.x.nazwa} `}
          <tspan fontWeight={700}>{`${D.x.sym} [${D.x.unit}]`}</tspan>
        </text>
      </g>

      {/* krzywa i pomiary */}
      <SvgPart id="krzywa" anchor={[X(tLast * 0.62), Y(D.f(tLast * 0.62)) - 26]}>
        <path d={curve} fill="none" stroke={F.cold} strokeWidth={2.6} strokeLinejoin="round" strokeLinecap="round" opacity={0.9} pointerEvents="stroke" />
      </SvgPart>
      <SvgPart id="pomiary" anchor={[X(D.t[1]!) + 20, Y(D.v[1]!) + (rower ? -24 : 24)]}>
        {D.t.map((t, k) => (
          <g key={t}>
            <circle cx={X(t)} cy={Y(D.v[k]!)} r={12} fill="transparent" />
            <Cross x={X(t)} y={Y(D.v[k]!)} color={F.text} r={5.5} width={2.2} />
          </g>
        ))}
      </SvgPart>

      {/* trójkąt przyrostów */}
      {tryb === "przyrost" && dt > 0 && (
        <g fontFamily={FONT}>
          <polygon points={`${P1.x},${P1.y} ${P2.x},${P1.y} ${P2.x},${P2.y}`} fill={F.accent} fillOpacity={0.08} pointerEvents="none" />
          <g pointerEvents="none">
            <line x1={P1.x} y1={bottom} x2={P1.x} y2={P1.y} stroke={F.light} strokeOpacity={0.55} strokeWidth={1.4} strokeDasharray="4 4" />
            <line x1={P2.x} y1={bottom} x2={P2.x} y2={Math.max(P1.y, P2.y)} stroke={F.light} strokeOpacity={0.55} strokeWidth={1.4} strokeDasharray="4 4" />
            <line x1={left} y1={P1.y} x2={P1.x} y2={P1.y} stroke={F.violet} strokeOpacity={0.55} strokeWidth={1.4} strokeDasharray="4 4" />
            <line x1={left} y1={P2.y} x2={P2.x} y2={P2.y} stroke={F.violet} strokeOpacity={0.55} strokeWidth={1.4} strokeDasharray="4 4" />
            <Pill x={left - 4} y={P1.y} text={fy(va)} color={F.violet} size={13} anchor="end" />
            {Math.abs(P2.y - P1.y) > 22 && <Pill x={left - 4} y={P2.y} text={fy(vb)} color={F.violet} size={13} anchor="end" />}
          </g>
          <SvgPart id="przyrost-czasu" anchor={[(P1.x + P2.x) / 2, dtLabelY + (dtBelow ? 22 : -22)]}>
            <line x1={P1.x} y1={P1.y} x2={P2.x} y2={P1.y} stroke={F.light} strokeWidth={3} strokeLinecap="round" />
            <text x={(P1.x + P2.x) / 2} y={dtLabelY} textAnchor="middle" fontSize={14} fontWeight={700} fill={F.light} pointerEvents="none">
              {`Δt = ${pl(dt)} min`}
            </text>
          </SvgPart>
          {dv !== 0 && (
            <SvgPart id="przyrost-wartosci" anchor={[P2.x + (dvLabelRight ? 22 : -22), (P1.y + P2.y) / 2 + 26]}>
              <line x1={P2.x} y1={P1.y} x2={P2.x} y2={P2.y} stroke={F.violet} strokeWidth={3} strokeLinecap="round" />
              <text
                x={dvLabelRight ? P2.x + 10 : Math.min(P1.x, P2.x) - 10}
                y={(P1.y + P2.y) / 2}
                dy="0.36em"
                textAnchor={dvLabelRight ? "start" : "end"}
                fontSize={14}
                fontWeight={700}
                fill={F.violet}
                pointerEvents="none"
              >
                {`Δ${yS} = ${dv > 0 ? "+" : ""}${fy(dv)} ${D.y.unit}`}
              </text>
            </SvgPart>
          )}
          <line x1={P1.x} y1={P1.y} x2={P2.x} y2={P2.y} stroke={F.accent} strokeWidth={2.4} strokeDasharray={dv === 0 ? undefined : "7 5"} pointerEvents="none" />
          <circle cx={P1.x} cy={P1.y} r={6} fill={F.accent} pointerEvents="none" />
          <circle cx={P2.x} cy={P2.y} r={6} fill={F.accent} pointerEvents="none" />
        </g>
      )}

      {/* odczyt między pomiarami */}
      {tryb === "odczyt" && (
        <SvgPart id="odczyt" anchor={[X(tR) + 24, Y(value(tR)) - 24]}>
          <g pointerEvents="none">
            <line x1={X(tR)} y1={bottom} x2={X(tR)} y2={Y(value(tR))} stroke={F.light} strokeWidth={2} strokeDasharray="5 4" />
            <line x1={left} y1={Y(value(tR))} x2={X(tR)} y2={Y(value(tR))} stroke={F.accent} strokeWidth={2} strokeDasharray="5 4" />
            <circle cx={X(tR)} cy={Y(value(tR))} r={6.5} fill={F.accent} />
            <Pill x={left - 4} y={Y(value(tR))} text={fy(value(tR))} color={F.accent} size={13} anchor="end" />
          </g>
        </SvgPart>
      )}

      {/* znaczniki na osi czasu */}
      <SvgPart id="znacznik" anchor={[(tryb === "odczyt" ? X(tR) : X(t2)) + 28, bottom - 30]}>
        {tryb === "odczyt" ? handle("t", tR, "t", F.light) : [handle("t1", t1, "t₁", F.light), handle("t2", t2, "t₂", F.light)]}
      </SvgPart>

      {/* rachunek */}
      <SvgPart id="tempo" anchor={[panelX + panelW - 16, panelY + 14]}>
        <g fontFamily={FONT} pointerEvents="none">
          {!narrow && <rect x={panelX - 14} y={panelY - 8} width={panelW + 14} height={lines.length * lineH + 30} rx={14} fill={F.panel} stroke={F.line} />}
          {narrow
            ? (() => {
                // telefon: zwięźle w trzech wierszach
                const t = lines.map((l) => l.text);
                const rows =
                  tryb === "odczyt"
                    ? [
                        { text: `${t[0]}  →  ${t[1]}`, color: F.accent, bold: true },
                        { text: t[2] ?? "", color: F.muted },
                        { text: t[3] ?? "", color: F.muted },
                      ]
                    : dt === 0
                      ? [lines[0]!]
                      : [
                          { text: `${t[0]}`, color: F.light, bold: true },
                          { text: `${t[1]}`, color: F.violet, bold: true },
                          {
                            text: rower ? `tempo = ${fy(dv)} km : ${pl(dt)} min → ${pl(rate * 60, 1)} km/h` : `${t[2]} ${t[3]}`,
                            color: F.accent,
                            bold: true,
                          },
                        ];
                return rows.map((l, k) => (
                  <text key={k} x={panelX} y={panelY + 14 + k * 24} fontSize={14} fontWeight={l.bold ? 700 : 400} fill={l.color}>
                    {l.text}
                  </text>
                ));
              })()
            : lines.map((l, k) => (
                <text key={k} x={panelX} y={panelY + 22 + k * lineH} fontSize={l.big ? 19 : 14} fontWeight={l.bold ? 700 : 400} fill={l.color}>
                  {l.text}
                </text>
              ))}
        </g>
      </SvgPart>
    </SvgStage>
  );
}
