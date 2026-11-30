/**
 * Dwa dowody na falową naturę światła – scena SVG (bez three.js) w dwóch trybach.
 * zespół: F3
 *
 * tryb "polaryzacja"   – lampa → polaryzator (oś pionowa) → [filtr środkowy] → analizator → ekran. Nad wiązką widok
 *                        „z przodu”: kierunki drgań pola E. Natężenia z prawa Malusa: światło niespolaryzowane
 *                        po pierwszym filtrze I₁ = ½·I_pad, dalej I = I₁·cos²α; z filtrem środkowym pod kątem β:
 *                        I₂ = I₁·cos²β, I₃ = I₂·cos²(α − β). Wykres I/I₁ w funkcji przesuwanego kąta.
 * tryb "young"         – dwie szczeliny i ekran (widok z góry, schemat): prążki o barwie zgodnej z λ, punkt P na
 *                        ekranie, różnica dróg Δr = r₂ − r₁ w nanometrach i w długościach fali, dodawanie dwóch fal.
 *
 * Elementy (id → YAML `parts`):
 *   polaryzacja: lampa, polaryzator, filtr-srodkowy, analizator, ekran, malus
 *   young:       zrodlo-swiatla, szczeliny, prazki, punkt-p, roznica-drog, fale
 * Wartości z `controls`/`state`:
 *   tryb          – "polaryzacja" | "young" (domyślnie "polaryzacja")
 *   kat           – [polaryzacja] kąt α osi analizatora względem osi polaryzatora, 0–180° (domyślnie 0)
 *   trzeci        – [polaryzacja] filtr środkowy wsunięty między dwa pozostałe (domyślnie false)
 *   kat-srodkowy  – [polaryzacja] kąt β osi filtru środkowego, 0–180° (domyślnie 45)
 *   lambda        – [young] długość fali w nm, 400–700 (domyślnie 600)
 *   rozstaw       – [young] odległość szczelin d w mm, 0,1–0,5 (domyślnie 0,2)
 *   punkt         – [young] położenie punktu P na ekranie w mm od środka, −16…16 (domyślnie 0); klik w ekran też je ustawia
 *   jedna         – [young] jedna szczelina zasłonięta (domyślnie false)
 *
 * Model Younga: ekran w odległości L = 2 m; Δr liczone dokładnie z geometrii (różnica odległości punktu P od
 * obu szczelin), I = 4·I₁·cos²(π·Δr/λ); przy jednej szczelinie I = I₁ (pomijamy obwiednię dyfrakcyjną pojedynczej
 * szczeliny). Rysunek jest schematem: rozstaw szczelin (ułamki milimetra) i odległość ekranu (metry) nie są w skali,
 * za to położenia prążków na ekranie – tak.
 */
import type { MouseEvent } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { Lines, type Linia } from "./dzialo-newtona-wspolne";
import { F, FONT, clamp, fmt, rad, svgPoint, useElementSize, viewWidth } from "./svg-wspolne";

/**
 * Kadr sceny: na telefonie (płótno węższe niż 480 px) viewBox ma stałą szerokość 380 i wysokość dobraną
 * do płótna (ok. 400), żeby napisy nie malały; poza tym wysokość 520 i szerokość 380–900.
 */
function useKadr() {
  const [ref, size] = useElementSize<SVGSVGElement>();
  const tel = size.w > 0 && size.w < 480;
  const H = tel ? clamp(Math.round((380 * size.h) / size.w), 380, 520) : 520;
  const W = tel ? 380 : viewWidth(size, 520, 380, 900);
  return { ref, W, H };
}

function T({ x, y, children, c = F.text, size = 15, anchor = "start", b = false }: { x: number; y: number; children: string; c?: string; size?: number; anchor?: "start" | "middle" | "end"; b?: boolean }) {
  return (
    <text x={x} y={y} fontSize={size} fontWeight={b ? 700 : 500} fill={c} textAnchor={anchor} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
      {children}
    </text>
  );
}

/** Barwa światła o długości fali 380–750 nm (to samo przybliżenie co w scenach 3D fizyki, `em.tsx`). */
function barwa(nm: number): string {
  let r = 0;
  let g = 0;
  let b = 0;
  if (nm >= 380 && nm < 440) {
    r = -(nm - 440) / 60;
    b = 1;
  } else if (nm < 490) {
    g = (nm - 440) / 50;
    b = 1;
  } else if (nm < 510) {
    g = 1;
    b = -(nm - 510) / 20;
  } else if (nm < 580) {
    r = (nm - 510) / 70;
    g = 1;
  } else if (nm < 645) {
    r = 1;
    g = -(nm - 645) / 65;
  } else if (nm <= 750) {
    r = 1;
  }
  let k = 0;
  if (nm >= 380 && nm < 420) k = 0.3 + (0.7 * (nm - 380)) / 40;
  else if (nm >= 420 && nm <= 700) k = 1;
  else if (nm > 700 && nm <= 750) k = 0.3 + (0.7 * (750 - nm)) / 50;
  const c = (v: number) => Math.round(255 * Math.pow(v * k, 0.8));
  return `rgb(${c(r)}, ${c(g)}, ${c(b)})`;
}

/* ───────────────────────── polaryzacja ───────────────────────── */

/** Dwustronna strzałka drgań pola E pod kątem `kat` od pionu, o połowie długości `r`. */
function Drgania({ cx, cy, r, kat, color = F.light, width = 2.5 }: { cx: number; cy: number; r: number; kat: number; color?: string; width?: number }) {
  if (r < 1.5) return <circle cx={cx} cy={cy} r={1.6} fill={F.dim} />;
  const a = rad(kat);
  const dx = Math.sin(a);
  const dy = -Math.cos(a);
  const g = Math.min(5, r * 0.5);
  const tip = (s: number) => {
    const tx = cx + s * dx * r;
    const ty = cy + s * dy * r;
    return `M${tx - s * dx * g - dy * g * 0.7},${ty - s * dy * g + dx * g * 0.7} L${tx},${ty} L${tx - s * dx * g + dy * g * 0.7},${ty - s * dy * g - dx * g * 0.7}`;
  };
  return (
    <g fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round">
      <line x1={cx - dx * r} y1={cy - dy * r} x2={cx + dx * r} y2={cy + dy * r} />
      <path d={tip(1)} />
      <path d={tip(-1)} />
    </g>
  );
}

function Filtr({ x, y, kat, ry }: { x: number; y: number; kat: number; ry: number }) {
  const rx = ry * 0.3;
  const a = rad(kat);
  // oś transmisji w płaszczyźnie filtru widzianego z ukosa: pion zostaje, poziom się skraca
  const ex = Math.sin(a) * rx;
  const ey = -Math.cos(a) * ry;
  const nx = Math.cos(a) * rx;
  const ny = Math.sin(a) * ry;
  return (
    <>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="rgba(160,170,210,0.16)" stroke={F.metal} strokeWidth={2} />
      {[-0.5, 0, 0.5].map((k) => {
        const s = Math.sqrt(1 - k * k) * 0.86;
        return <line key={k} x1={x + k * nx - s * ex} y1={y + k * ny - s * ey} x2={x + k * nx + s * ex} y2={y + k * ny + s * ey} stroke={k === 0 ? F.accent : F.metal} strokeWidth={k === 0 ? 3 : 1.2} strokeLinecap="round" opacity={k === 0 ? 1 : 0.6} />;
      })}
    </>
  );
}

function Polaryzacja({ W, H }: { W: number; H: number }) {
  const alfa = clamp(Number(useSceneValue("kat", 0)) || 0, 0, 180);
  const trzeci = useSceneValue<unknown>("trzeci", false) === true;
  const beta = clamp(Number(useSceneValue("kat-srodkowy", 45)) || 0, 0, 180);

  const c2 = (deg: number) => Math.cos(rad(deg)) ** 2;
  // natężenia w jednostkach I_pad
  const i1 = 0.5;
  const i2 = trzeci ? i1 * c2(beta) : i1;
  const iK = trzeci ? i2 * c2(alfa - beta) : i1 * c2(alfa);

  const waski = W < 640;
  const fs = waski ? 14 : 15.5;
  const X0 = 14;
  const Wc = W - 28;
  const tel = H < 450;
  const yb = tel ? 118 : waski ? 150 : 160;
  const ry = tel ? 34 : waski ? 40 : 50;
  const px = (f: number) => X0 + Wc * f;
  const xLamp = px(0.05);
  const x1 = px(0.27);
  const xm = px(0.5);
  const x2 = px(0.73);
  const xE = px(0.95);
  const yKolo = yb - ry - (tel ? 34 : 44);
  const rK = waski ? 17 : 21;

  // odcinki wiązki: [od, do, natężenie, kąt drgań | null = niespolaryzowane]
  const odc: { a: number; b: number; i: number; kat: number | null }[] = trzeci
    ? [
        { a: xLamp, b: x1, i: 1, kat: null },
        { a: x1, b: xm, i: i1, kat: 0 },
        { a: xm, b: x2, i: i2, kat: beta },
        { a: x2, b: xE, i: iK, kat: alfa },
      ]
    : [
        { a: xLamp, b: x1, i: 1, kat: null },
        { a: x1, b: x2, i: i1, kat: 0 },
        { a: x2, b: xE, i: iK, kat: alfa },
      ];
  const proc = (v: number) => `${fmt(v * 100, Math.abs(v * 100 - Math.round(v * 100)) < 0.05 ? 0 : 1)}%`;

  // wykres I/I₁ w funkcji przesuwanego kąta
  const gx0 = X0 + 40;
  const gx1 = waski ? W - 18 : px(0.52);
  const gy1 = tel ? 294 : waski ? 400 : 470;
  const gh = tel ? 70 : waski ? 84 : 120;
  const fW = trzeci ? (k: number) => c2(k) * c2(alfa - k) : (k: number) => c2(k);
  const kNow = trzeci ? beta : alfa;
  let d = "";
  for (let k = 0; k <= 180; k += 2) d += `${k === 0 ? "M" : "L"}${(gx0 + ((gx1 - gx0) * k) / 180).toFixed(1)},${(gy1 - gh * fW(k)).toFixed(1)}`;

  const wzory: Linia[] = trzeci
    ? [
        { t: "I₁ = ½·I_pad (po pierwszym filtrze)", c: F.muted },
        { t: `I₂ = I₁·cos²β = ${fmt(c2(beta), 2)}·I₁`, c: F.text },
        { t: `I₃ = I₂·cos²(α − β) = ${fmt(c2(beta) * c2(alfa - beta), 2)}·I₁`, c: F.accent, b: true },
        { t: `na ekranie: ${proc(iK)} światła lampy`, c: F.light },
      ]
    : [
        { t: "I₁ = ½·I_pad (po pierwszym filtrze)", c: F.muted },
        { t: `I = I₁·cos²α = I₁·cos²(${fmt(alfa, 0)}°)`, c: F.text },
        { t: `I = ${fmt(c2(alfa), 2)}·I₁`, c: F.accent, b: true },
        { t: `na ekranie: ${proc(iK)} światła lampy`, c: F.light },
      ];
  const tx = waski ? X0 + 4 : px(0.57);
  const ty = waski ? gy1 + (tel ? 44 : 46) : gy1 - gh + 6;

  return (
    <>
      <T x={X0} y={tel ? 16 : 22} c={F.muted} size={13.5}>
        kierunki drgań pola E (widok wzdłuż wiązki)
      </T>
      {odc.map((o, i) => {
        const cx = (o.a + o.b) / 2;
        return (
          <g key={i}>
            {o.i > 0.001 && <rect x={o.a} y={yb - 12} width={o.b - o.a} height={24} fill={F.light} opacity={0.12 + 0.8 * Math.pow(o.i, 0.7)} />}
            <circle cx={cx} cy={yKolo} r={rK + 5} fill={F.panel} stroke={F.line} />
            {o.kat === null ? [0, 30, 60, 90, 120, 150].map((k) => <Drgania key={k} cx={cx} cy={yKolo} r={rK} kat={k} width={1.6} />) : <Drgania cx={cx} cy={yKolo} r={rK * Math.sqrt(o.i / i1)} kat={o.kat} />}
            <T x={cx} y={yb + ry + (tel ? 20 : 24)} anchor="middle" c={F.light} size={fs} b>
              {proc(o.i)}
            </T>
          </g>
        );
      })}

      <SvgPart id="lampa" anchor={[xLamp, yb - 30]}>
        <circle cx={xLamp} cy={yb} r={15} fill={F.light} />
        <circle cx={xLamp} cy={yb} r={22} fill={F.light} opacity={0.25} />
      </SvgPart>
      <SvgPart id="polaryzator" anchor={[x1, yb - ry - 12]}>
        <Filtr x={x1} y={yb} kat={0} ry={ry} />
        <T x={x1} y={yb + ry + 46} anchor="middle" c={F.muted} size={13.5}>
          polaryzator
        </T>
      </SvgPart>
      {trzeci && (
        <SvgPart id="filtr-srodkowy" anchor={[xm, yb - ry - 12]}>
          <Filtr x={xm} y={yb} kat={beta} ry={ry} />
          <T x={xm} y={yb + ry + 46} anchor="middle" c={F.muted} size={13.5}>
            {`β = ${fmt(beta, 0)}°`}
          </T>
        </SvgPart>
      )}
      <SvgPart id="analizator" anchor={[x2, yb - ry - 12]}>
        <Filtr x={x2} y={yb} kat={alfa} ry={ry} />
        <T x={x2} y={yb + ry + 46} anchor="middle" c={F.muted} size={13.5}>
          {waski ? `α = ${fmt(alfa, 0)}°` : `analizator α = ${fmt(alfa, 0)}°`}
        </T>
      </SvgPart>
      <SvgPart id="ekran" anchor={[xE, yb - ry - 4]}>
        <rect x={xE - 7} y={yb - ry + 6} width={14} height={2 * ry - 12} rx={3} fill="#1a1a2c" stroke={F.metal} strokeWidth={1.5} />
        <rect x={xE - 7} y={yb - ry + 6} width={14} height={2 * ry - 12} rx={3} fill={F.light} opacity={Math.pow(clamp(iK / i1, 0, 1), 0.7)} />
      </SvgPart>

      <SvgPart id="malus" anchor={[gx1 - 14, gy1 - gh - 12]}>
        <rect x={gx0} y={gy1 - gh} width={gx1 - gx0} height={gh} fill="transparent" />
        <line x1={gx0} y1={gy1} x2={gx1} y2={gy1} stroke={F.muted} />
        <line x1={gx0} y1={gy1 - gh - 6} x2={gx0} y2={gy1} stroke={F.muted} />
        <line x1={gx0} y1={gy1 - gh} x2={gx1} y2={gy1 - gh} stroke={F.line} strokeDasharray="4 5" />
        <T x={gx0 - 6} y={gy1 - gh + 5} anchor="end" c={F.muted} size={13}>
          I₁
        </T>
        <T x={gx0 - 6} y={gy1 + 4} anchor="end" c={F.muted} size={13}>
          0
        </T>
        {[0, 45, 90, 135, 180].map((k) => (
          <T key={k} x={gx0 + ((gx1 - gx0) * k) / 180} y={gy1 + 19} anchor="middle" c={F.muted} size={13}>
            {`${k}°`}
          </T>
        ))}
        <T x={gx1} y={gy1 - gh - 10} anchor="end" c={F.muted} size={13}>
          {trzeci ? "natężenie na ekranie a kąt β" : "natężenie na ekranie a kąt α"}
        </T>
        <path d={d} fill="none" stroke={F.accent} strokeWidth={2.6} />
        <line x1={gx0 + ((gx1 - gx0) * kNow) / 180} y1={gy1} x2={gx0 + ((gx1 - gx0) * kNow) / 180} y2={gy1 - gh * fW(kNow)} stroke={F.accent} strokeDasharray="3 4" />
        <circle cx={gx0 + ((gx1 - gx0) * kNow) / 180} cy={gy1 - gh * fW(kNow)} r={6} fill={F.accent} />
      </SvgPart>
      <Lines x={tx} y={ty} size={fs} lines={tel ? wzory.slice(2) : waski ? wzory.slice(1) : wzory} />
    </>
  );
}

/* ───────────────────────── doświadczenie Younga ───────────────────────── */

const L_M = 2; // odległość ekranu, m
const Y_MAX = 16; // połowa wysokości ekranu, mm

/** Różnica dróg r₂ − r₁ (w nm) do punktu ekranu y (mm) dla szczelin odległych o d (mm). */
function roznicaDrog(yMm: number, dMm: number): number {
  const y = yMm * 1e-3;
  const d = dMm * 1e-3;
  const r1 = Math.hypot(L_M, y - d / 2);
  const r2 = Math.hypot(L_M, y + d / 2);
  return (r2 - r1) * 1e9;
}

function Young({ W, H }: { W: number; H: number }) {
  const scene = useScene();
  const lam = clamp(Number(useSceneValue("lambda", 600)) || 600, 400, 700);
  const dMm = clamp(Number(useSceneValue("rozstaw", 0.2)) || 0.2, 0.05, 1);
  const yP = clamp(Number(useSceneValue("punkt", 0)) || 0, -Y_MAX, Y_MAX);
  const jedna = useSceneValue<unknown>("jedna", false) === true;

  const kolor = barwa(lam);
  const waski = W < 700;
  const fs = waski ? 14 : 15;
  const tel = H < 450;
  const yc = tel ? 120 : waski ? 160 : 250;
  const hh = tel ? 100 : waski ? 116 : 196; // połowa wysokości ekranu w px
  const sk = hh / Y_MAX; // px na mm
  const xZ = waski ? 22 : 34;
  const xS = waski ? 84 : 110;
  const xE = waski ? W - 152 : W - 470;
  const sw = 30;
  const dpx = 14 + 80 * (dMm - 0.1);
  const s1 = { x: xS, y: yc - dpx / 2 };
  const s2 = { x: xS, y: yc + dpx / 2 };
  const P = { x: xE, y: yc - yP * sk };

  const dr = roznicaDrog(yP, dMm);
  const wLam = dr / lam;
  const faza = 2 * Math.PI * wLam;
  const odl = Math.abs(wLam - Math.round(wLam));
  const jasny = odl < 0.06;
  const ciemny = Math.abs(odl - 0.5) < 0.06;
  const odstep = (lam * 1e-9 * L_M) / (dMm * 1e-3) * 1e3; // mm
  const nat = (y: number) => (jedna ? 0.25 : Math.cos((Math.PI * roznicaDrog(y, dMm)) / lam) ** 2);

  const N = waski ? 128 : 196;
  const paski = Array.from({ length: N }, (_, i) => {
    const y = Y_MAX - ((i + 0.5) * 2 * Y_MAX) / N;
    return <rect key={i} x={xE} y={yc - hh + (i * 2 * hh) / N} width={sw} height={(2 * hh) / N + 0.6} fill={kolor} opacity={nat(y)} />;
  });
  const gw = waski ? 62 : 78;
  let wyk = "";
  for (let i = 0; i <= N; i++) {
    const y = Y_MAX - (i * 2 * Y_MAX) / N;
    wyk += `${i === 0 ? "M" : "L"}${(xE + sw + 8 + gw * nat(y)).toFixed(1)},${(yc - hh + (i * 2 * hh) / N).toFixed(1)}`;
  }
  const rzedy: number[] = [];
  if (!jedna && odstep * sk >= 15) for (let k = -Math.floor(Y_MAX / odstep); k <= Math.floor(Y_MAX / odstep); k++) rzedy.push(k);

  const klik = (e: MouseEvent<SVGRectElement>) => {
    e.stopPropagation();
    const p = svgPoint(e.currentTarget.ownerSVGElement, e.clientX, e.clientY);
    if (!p) return;
    const y = clamp(Math.round(((yc - p.y) / sk) * 2) / 2, -Y_MAX, Y_MAX);
    if (y !== yP) scene.setValue("punkt", y);
  };

  // dodawanie fal w punkcie P
  const fx0 = waski ? 16 : W - 300;
  const fw = waski ? W - 32 : 280;
  const fy0 = tel ? 310 : waski ? 408 : 270;
  const amp = tel ? 8 : 10;
  const rz = tel ? [0, 22, 54] : [0, 26, 66];
  const fala = (fn: (t: number) => number, y: number, c: string, szer = 2) => {
    let p = "";
    for (let i = 0; i <= 120; i++) {
      const t = (i / 120) * 6 * Math.PI;
      p += `${i === 0 ? "M" : "L"}${(fx0 + 80 + ((fw - 86) * i) / 120).toFixed(1)},${(y - amp * fn(t)).toFixed(1)}`;
    }
    return <path d={p} fill="none" stroke={c} strokeWidth={szer} />;
  };

  const werdykt = jedna
    ? "jedna szczelina – brak interferencji"
    : jasny
      ? `Δr = ${fmt(Math.round(Math.abs(wLam)), 0)}·λ → wzmocnienie, jasny prążek`
      : ciemny
        ? `Δr = ${fmt(Math.floor(Math.abs(wLam)) + 0.5, 1)}·λ → wygaszenie, ciemny prążek`
        : "pomiędzy prążkiem jasnym a ciemnym";
  const tx = waski ? 16 : W - 300;
  const ty = tel ? 258 : waski ? 318 : 70;
  const teksty: Linia[] = [
    { t: `λ = ${fmt(lam, 0)} nm,  d = ${fmt(dMm, 2)} mm,  L = ${fmt(L_M, 0)} m`, c: F.muted },
    { t: `Δr = r₂ − r₁ = ${fmt(Math.abs(dr), 0)} nm = ${fmt(Math.abs(wLam), 2)} λ`, c: F.text, b: true },
    { t: werdykt, c: jasny && !jedna ? F.accent : F.text },
    { t: `odstęp jasnych prążków: λ·L/d = ${fmt(odstep, 1)} mm`, c: F.muted },
  ];

  return (
    <>
      <SvgPart id="zrodlo-swiatla" anchor={[xZ + 10, yc - 34]}>
        <rect x={xZ - 10} y={yc - 9} width={26} height={18} rx={4} fill="#2b2c47" stroke={F.metal} />
        {[0, 1, 2, 3].map((i) => {
          const x = xZ + 24 + i * (5 + ((lam - 400) / 300) * 6);
          return x < xS - 6 ? <line key={i} x1={x} y1={yc - 20} x2={x} y2={yc + 20} stroke={kolor} strokeWidth={2} opacity={0.8} /> : null;
        })}
      </SvgPart>
      <SvgPart id="szczeliny" anchor={[xS, yc - hh * 0.62]}>
        <line x1={xS} y1={yc - hh * 0.55} x2={xS} y2={s1.y - 3} stroke={F.metal} strokeWidth={5} />
        <line x1={xS} y1={s1.y + 3} x2={xS} y2={s2.y - 3} stroke={F.metal} strokeWidth={5} />
        <line x1={xS} y1={s2.y + 3} x2={xS} y2={yc + hh * 0.55} stroke={F.metal} strokeWidth={5} />
        {jedna && <rect x={xS - 7} y={s2.y - 6} width={14} height={12} rx={2} fill={F.plus} />}
        <T x={xS - 10} y={yc + 5} anchor="end" c={F.muted} size={13.5}>
          d
        </T>
      </SvgPart>
      <SvgPart id="punkt-p" anchor={[(xS + xE) / 2, (yc + P.y) / 2 - 26]}>
        <line x1={s1.x} y1={s1.y} x2={P.x} y2={P.y} stroke={kolor} strokeWidth={2} />
        {!jedna && <line x1={s2.x} y1={s2.y} x2={P.x} y2={P.y} stroke={kolor} strokeWidth={2} strokeDasharray="7 4" />}
        <T x={(xS + xE) / 2} y={(s1.y + P.y) / 2 - 8 - (yP < 0 ? -22 : 0)} anchor="middle" c={F.text} size={13.5}>
          r₁
        </T>
        {!jedna && (
          <T x={(xS + xE) / 2} y={(s2.y + P.y) / 2 + 18 - (yP < 0 ? -22 : 0)} anchor="middle" c={F.text} size={13.5}>
            r₂
          </T>
        )}
      </SvgPart>
      <SvgPart id="prazki" anchor={[xE + sw / 2, yc - hh - 14]}>
        <rect x={xE} y={yc - hh} width={sw} height={2 * hh} fill="#07070f" />
        {paski}
        <rect x={xE} y={yc - hh} width={sw} height={2 * hh} fill="none" stroke={F.metal} strokeWidth={1.2} />
        <path d={wyk} fill="none" stroke={F.muted} strokeWidth={1.5} />
        {rzedy.map((k) => (
          <T key={k} x={xE + sw + 12 + gw} y={yc - k * odstep * sk + 5} c={F.dim} size={13}>
            {`k = ${k === 0 ? "0" : Math.abs(k)}`}
          </T>
        ))}
        <rect x={xE - 8} y={yc - hh} width={sw + 16} height={2 * hh} fill="transparent" style={{ cursor: "pointer" }} onClick={klik} />
        <circle cx={P.x} cy={P.y} r={6} fill={F.text} stroke={F.ink} strokeWidth={2} style={{ pointerEvents: "none" }} />
        <T x={P.x - 10} y={P.y - 9} anchor="end" c={F.text} size={14} b>
          P
        </T>
      </SvgPart>
      <T x={xE + sw / 2} y={yc + hh + 20} anchor="middle" c={F.muted} size={13}>
        ekran (kliknij, żeby przenieść P)
      </T>

      <SvgPart id="roznica-drog">
        <rect x={tx - 6} y={ty - 16} width={waski ? W - 24 : 290} height={tel ? 44 : 86} fill="transparent" />
        <Lines x={tx} y={ty} size={fs} lines={tel ? teksty.slice(1, 3) : teksty} />
      </SvgPart>

      <SvgPart id="fale" anchor={[fx0 + fw - 14, fy0 - 14]}>
        <rect x={fx0} y={fy0 - 14} width={fw} height={tel ? 92 : 112} rx={8} fill={F.panel} />
        <T x={fx0 + 8} y={fy0 + 5} c={F.muted} size={13}>
          fala 1
        </T>
        <T x={fx0 + 8} y={fy0 + rz[1]! + 5} c={F.muted} size={13}>
          fala 2
        </T>
        <T x={fx0 + 8} y={fy0 + rz[2]! + 5} c={F.text} size={13} b>
          suma w P
        </T>
        {fala((t) => Math.sin(t), fy0, kolor)}
        {fala((t) => (jedna ? 0 : Math.sin(t - faza)), fy0 + rz[1]!, kolor)}
        {fala((t) => Math.sin(t) + (jedna ? 0 : Math.sin(t - faza)), fy0 + rz[2]!, F.text, 2.6)}
      </SvgPart>
    </>
  );
}

export default function PolaryzacjaIInterferencja() {
  const tryb = useSceneValue<string>("tryb", "polaryzacja") === "young" ? "young" : "polaryzacja";
  const { ref: svgRef, W, H } = useKadr();
  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={tryb === "young" ? "Doświadczenie Younga: dwie szczeliny, prążki na ekranie i różnica dróg" : "Światło przechodzi przez polaryzatory: kierunki drgań i natężenie"}
    >
      {tryb === "young" ? <Young W={W} H={H} /> : <Polaryzacja W={W} H={H} />}
    </SvgStage>
  );
}
