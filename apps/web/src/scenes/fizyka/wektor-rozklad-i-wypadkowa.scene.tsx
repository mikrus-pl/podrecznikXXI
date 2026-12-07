/**
 * Rozkład siły na składowe i wypadkowa metodą składowych (SVG, bez three.js). zespół: F1a – fizyka LO kl. 1,
 * zakres rozszerzony, lekcja „Wektory w fizyce: dodawanie, odejmowanie i rozkład na składowe z trygonometrią”.
 *
 * Układ osi OXY z kratką, skala jednakowa w obu kierunkach (kąty są prawdziwe). Siły różowe, składowe x zielone,
 * składowe y fioletowe, wypadkowa w kolorze akcentu.
 *
 * Tryby (`tryb`):
 *   "rozklad" (domyślny) – jedna siła F (wartość `F`, kierunek `kierunek` w stopniach od dodatniej półosi OX,
 *       przeciwnie do wskazówek zegara). Rzuty grota na osie dają składowe F_x i F_y ze znakiem. Kąt ostry opisujący
 *       siłę mierzymy od osi wybranej w `od`: "ox" (kąt α od najbliższej półosi OX) albo "oy" (kąt β od najbliższej
 *       półosi OY). Trójkąt prostokątny: bok PRZY kącie dostaje cosinus, bok NAPRZECIW kąta – sinus; znak składowej
 *       wynika z ćwiartki. Grot siły można przeciągać (co 5° i co 5 jednostek).
 *   "suma" – siły F₁ (`f1: [wartość, kierunek]`) i F₂ (`F`, `kierunek` – te same klucze co w rozkładzie, więc suwaki
 *       i przeciąganie sterują siłą F₂). Tabela składowych: F₁, F₂ i ich sumy wzdłuż osi; wypadkowa F_wyp (akcent)
 *       ze składowymi na osiach, wartością z Pitagorasa i kątem φ od półosi OX. `rownowaga: true` – zamiast wypadkowej
 *       trzecia siła F₃ = −(F₁ + F₂), która równoważy układ.
 *
 * Elementy (id → YAML `parts`): "osie", "sila", "sila-1", "sila-2", "skladowa-x", "skladowa-y", "trojkat", "kat",
 *   "wypadkowa", "rownowazaca", "tabela".
 * Klucze stanu (`params` / `state` / `controls`):
 *   tryb ("rozklad" | "suma"), F (50), kierunek (60, stopnie), od ("ox" | "oy"), f1 ([30, 0]), rownowaga (false),
 *   jedn ("N" | "kN"), fmax (0 = dobierana do sił; w lekcji lepiej stała, np. 80) – największa wartość mieszcząca się
 *   w kadrze.
 */
import { useRef, type PointerEvent as RPointerEvent } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { F, FONT, clamp, fmt, svgPoint } from "./svg-wspolne";
import { type Pt } from "./dzialo-newtona-wspolne";
import { Napisy, Wektor, type Napis } from "./zakret-i-sila-dosrodkowa-wspolne";
import { useStage } from "./wozek-sily-wspolne";

const C_F = F.plus; // siły
const C_X = F.mint; // składowe x
const C_Y = F.violet; // składowe y
const C_R = F.accent; // wypadkowa

const n = (x: number, d = 1) => fmt(Math.abs(x) < 0.5 * 10 ** -d ? 0 : x, d).replace("-", "−");
const zn = (x: number, d = 1) => (x > 0.5 * 10 ** -d ? "+" : "") + n(x, d);
const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

/** „ładna” podziałka kratki */
function krok(max: number) {
  for (const k of [1, 2, 5, 10, 20, 25, 50, 100, 200, 500]) if (max / k <= 5) return k;
  return max / 4;
}

export default function WektorRozkladIWypadkowa() {
  const scene = useScene();
  const { ref, W, H } = useStage(300, 320, 820);

  const tryb = String(useSceneValue("tryb", "rozklad")) === "suma" ? "suma" : "rozklad";
  const Fv = clamp(Number(useSceneValue("F", 50)) || 0, 0, 1e6);
  const kier = Number(useSceneValue("kierunek", 60)) || 0;
  const od = String(useSceneValue("od", "ox")) === "oy" ? "oy" : "ox";
  const f1Raw = useSceneValue<unknown>("f1", [30, 0]);
  const rownowaga = !!useSceneValue("rownowaga", false);
  const jedn = String(useSceneValue("jedn", "N"));
  const fmaxIn = Number(useSceneValue("fmax", 0)) || 0;
  const drag = useRef(false);

  const f1 = Array.isArray(f1Raw) && f1Raw.length >= 2 ? [Number(f1Raw[0]) || 0, Number(f1Raw[1]) || 0] : [30, 0];
  const wek = (w: number, k: number): Pt => ({ x: w * Math.cos(rad(k)), y: w * Math.sin(rad(k)) });
  const A = wek(Fv, kier); // siła F (rozkład) albo F₂ (suma)
  const B = wek(f1[0]!, f1[1]!); // F₁
  const S = { x: A.x + B.x, y: A.y + B.y }; // F₁ + F₂
  const F3 = { x: -S.x, y: -S.y };

  // ── układ ──
  const wide = W >= 480;
  const fs = wide ? 14.5 : 13.5;
  const tabH = tryb === "rozklad" ? (wide ? 84 : 66) : wide ? 120 : 100;
  const plotTop = 10;
  const plotH = H - tabH - plotTop - 6;
  const cx = W / 2;
  const cy = plotTop + plotH / 2;
  const Rpx = Math.min(plotH / 2 - 18, W / 2 - 24);
  const wartosci = tryb === "rozklad" ? [Fv] : [f1[0]!, Fv, Math.hypot(S.x, S.y)];
  // stała skala z lekcji, chyba że któryś wektor by się nie zmieścił
  const fmax = Math.max(fmaxIn > 0 ? fmaxIn : 10, Math.max(...wartosci) * 1.06);
  const s = Rpx / fmax; // px na jednostkę siły
  const Pp = (p: Pt): Pt => ({ x: cx + p.x * s, y: cy - p.y * s });
  const O = Pp({ x: 0, y: 0 });
  const kr = krok(fmax);
  const siatka: number[] = [];
  for (let k = kr; k <= (Math.max(W, plotH) / 2 / s) + kr; k += kr) siatka.push(k);

  // przeciąganie grota (siła F / F₂): co 5° i co 5 jednostek
  const ustaw = (e: RPointerEvent<SVGElement>) => {
    const p = svgPoint(e.currentTarget.ownerSVGElement, e.clientX, e.clientY);
    if (!p) return;
    const wx = (p.x - cx) / s;
    const wy = (cy - p.y) / s;
    const krokW = fmax >= 30 ? 5 : 1;
    const w = clamp(Math.round(Math.hypot(wx, wy) / krokW) * krokW, krokW, Math.round(fmax / krokW) * krokW);
    let k = Math.round(deg(Math.atan2(wy, wx)) / 5) * 5;
    if (k < 0) k += 360;
    if (k >= 360) k -= 360;
    scene.setValue("F", w);
    scene.setValue("kierunek", k);
  };
  const uchwyt = (tip: Pt) => (
    <g
      onPointerDown={(e) => {
        e.stopPropagation();
        drag.current = true;
        (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
        ustaw(e);
      }}
      onPointerMove={(e) => drag.current && ustaw(e)}
      onPointerUp={() => (drag.current = false)}
      onPointerCancel={() => (drag.current = false)}
      onClick={(e) => e.stopPropagation()}
      style={{ cursor: "grab", touchAction: "none" }}
    >
      <circle cx={tip.x} cy={tip.y} r={22} fill="transparent" />
      <circle cx={tip.x} cy={tip.y} r={9} fill="none" stroke={F.text} strokeWidth={1.6} strokeDasharray="3 3" />
    </g>
  );

  const osie = (
    <SvgPart id="osie" anchor={[W - 22, cy - 18]}>
      <g fontFamily={FONT} pointerEvents="none">
        {siatka.map((k) => (
          <g key={k}>
            <line x1={cx + k * s} y1={plotTop} x2={cx + k * s} y2={plotTop + plotH} stroke={F.line} strokeWidth={1} opacity={0.6} />
            <line x1={cx - k * s} y1={plotTop} x2={cx - k * s} y2={plotTop + plotH} stroke={F.line} strokeWidth={1} opacity={0.6} />
            {cy - k * s > plotTop && <line x1={0} y1={cy - k * s} x2={W} y2={cy - k * s} stroke={F.line} strokeWidth={1} opacity={0.6} />}
            {cy + k * s < plotTop + plotH && <line x1={0} y1={cy + k * s} x2={W} y2={cy + k * s} stroke={F.line} strokeWidth={1} opacity={0.6} />}
          </g>
        ))}
        <line x1={6} y1={cy} x2={W - 8} y2={cy} stroke={F.muted} strokeWidth={1.5} />
        <line x1={cx} y1={plotTop + plotH} x2={cx} y2={plotTop + 4} stroke={F.muted} strokeWidth={1.5} />
        <path d={`M${W - 16},${cy - 5} L${W - 6},${cy} L${W - 16},${cy + 5}`} fill="none" stroke={F.muted} strokeWidth={1.5} />
        <path d={`M${cx - 5},${plotTop + 14} L${cx},${plotTop + 4} L${cx + 5},${plotTop + 14}`} fill="none" stroke={F.muted} strokeWidth={1.5} />
        <text x={W - 10} y={cy + 20} textAnchor="end" fontSize={14} fontWeight={700} fill={F.muted}>
          x
        </text>
        <text x={cx + 10} y={plotTop + 16} fontSize={14} fontWeight={700} fill={F.muted}>
          y
        </text>
        <text x={8} y={plotTop + plotH - 6} fontSize={13} fill={F.muted}>
          {`kratka: ${kr} ${jedn}`}
        </text>
      </g>
    </SvgPart>
  );

  if (tryb === "rozklad") {
    const tip = Pp(A);
    const X1 = Pp({ x: A.x, y: 0 });
    const Y1 = Pp({ x: 0, y: A.y });
    const ax = Math.abs(A.x);
    const ay = Math.abs(A.y);
    const katOstry = od === "ox" ? deg(Math.atan2(ay, ax)) : deg(Math.atan2(ax, ay));
    const nazwa = od === "ox" ? "α" : "β";
    const os = od === "ox" ? "OX" : "OY";
    // półoś, od której mierzymy kąt (kierunek w stopniach, matematycznie)
    const pol = od === "ox" ? (A.x >= 0 ? 0 : 180) : A.y >= 0 ? 90 : 270;
    const kat = (kier % 360 + 360) % 360;
    let dk = kat - pol;
    while (dk > 180) dk -= 360;
    while (dk < -180) dk += 360;
    const ra = Math.min(46, Math.max(26, Fv * s * 0.3));
    const a0 = rad(pol);
    const a1 = rad(pol + dk);
    const arcP = (a: number) => ({ x: O.x + ra * Math.cos(a), y: O.y - ra * Math.sin(a) });
    const p0 = arcP(a0);
    const p1 = arcP(a1);
    const am = (a0 + a1) / 2;
    const cwiartka = A.x >= 0 ? (A.y >= 0 ? "I" : "IV") : A.y >= 0 ? "II" : "III";
    const zx = A.x < -1e-9 ? "−" : "+";
    const zy = A.y < -1e-9 ? "−" : "+";
    const fx = od === "ox" ? "cos" : "sin";
    const fy = od === "ox" ? "sin" : "cos";
    const trig = (f: string) => (f === "cos" ? Math.cos(rad(katOstry)) : Math.sin(rad(katOstry)));
    // boki trójkąta: przy kącie (na osi) i naprzeciw (od rzutu do grota)
    const przyA = od === "ox" ? X1 : Y1;
    const naprzeciwOd = od === "ox" ? X1 : Y1;
    const linie: Napis[] = [
      { t: `F = ${n(Fv, 0)} ${jedn},  ${nazwa} = ${n(katOstry, 0)}° od osi ${os}  (${cwiartka} ćwiartka)`, c: F.text, b: true },
      { t: `F_x = ${zx}F·${fx} ${nazwa} = ${zx}${n(Fv, 0)} · ${n(trig(fx), 3)} = ${zn(A.x, 1)} ${jedn}`, c: C_X, b: true },
      { t: `F_y = ${zy}F·${fy} ${nazwa} = ${zy}${n(Fv, 0)} · ${n(trig(fy), 3)} = ${zn(A.y, 1)} ${jedn}`, c: C_Y, b: true },
    ];
    const waskie: Napis[] = [
      { t: `${nazwa} = ${n(katOstry, 0)}° od osi ${os}  (${cwiartka} ćw.)`, c: F.text, b: true },
      { t: `F_x = ${zx}F·${fx} ${nazwa} = ${zn(A.x, 1)} ${jedn}`, c: C_X, b: true },
      { t: `F_y = ${zy}F·${fy} ${nazwa} = ${zn(A.y, 1)} ${jedn}`, c: C_Y, b: true },
    ];
    const ty = H - tabH + (wide ? 22 : 18);
    // podpisy boków trójkąta: „cos” przy boku leżącym przy kącie, „sin” przy boku naprzeciw – od środka trójkąta
    const midPrzy = { x: (O.x + przyA.x) / 2, y: (O.y + przyA.y) / 2 };
    const midNap = { x: (naprzeciwOd.x + tip.x) / 2, y: (naprzeciwOd.y + tip.y) / 2 };
    const Gc = { x: (O.x + przyA.x + tip.x) / 3, y: (O.y + przyA.y + tip.y) / 3 };
    // podpis na zewnątrz trójkąta (od strony przeciwnej do jego środka)
    const naZewnatrz = (m: Pt, d: number) => {
      const l = Math.hypot(Gc.x - m.x, Gc.y - m.y) || 1;
      return { x: m.x - ((Gc.x - m.x) / l) * d, y: m.y - ((Gc.y - m.y) / l) * d + 5 };
    };
    const podpisPrzy = naZewnatrz(midPrzy, 18);
    const podpisNap = naZewnatrz(midNap, 22);
    return (
      <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Rozkład siły na składowe prostokątne">
        {osie}
        <SvgPart id="trojkat" anchor={[midNap.x + 18, midNap.y]}>
          <polygon points={`${O.x},${O.y} ${przyA.x},${przyA.y} ${tip.x},${tip.y}`} fill={C_R} fillOpacity={0.07} stroke="none" />
          <line x1={naprzeciwOd.x} y1={naprzeciwOd.y} x2={tip.x} y2={tip.y} stroke={od === "ox" ? C_Y : C_X} strokeWidth={1.6} strokeDasharray="5 4" />
          <line x1={(od === "ox" ? Y1 : X1).x} y1={(od === "ox" ? Y1 : X1).y} x2={tip.x} y2={tip.y} stroke={F.dim} strokeWidth={1.2} strokeDasharray="3 5" />
          <g fontFamily={FONT} fontSize={wide ? 14 : 13} fontWeight={700} stroke={F.ink} strokeWidth={3} paintOrder="stroke">
            <text x={podpisPrzy.x} y={podpisPrzy.y} textAnchor="middle" fill={F.text}>
              cos
            </text>
            <text x={podpisNap.x} y={podpisNap.y} textAnchor="middle" fill={F.text}>
              sin
            </text>
          </g>
        </SvgPart>
        <SvgPart id="skladowa-x">
          <Wektor from={O} to={X1} color={C_X} width={3.4} label="F_x" dy={A.y >= 0 ? 16 : -18} />
        </SvgPart>
        <SvgPart id="skladowa-y">
          <Wektor from={O} to={Y1} color={C_Y} width={3.4} label="F_y" dx={A.x >= 0 ? -22 : 22} />
        </SvgPart>
        {Math.abs(dk) > 0.5 && (
          <SvgPart id="kat">
            <path d={`M${p0.x},${p0.y} A${ra},${ra} 0 0 ${dk > 0 ? 0 : 1} ${p1.x},${p1.y}`} fill="none" stroke={C_R} strokeWidth={2} />
            <text x={O.x + (ra + 14) * Math.cos(am)} y={O.y - (ra + 14) * Math.sin(am) + 5} textAnchor="middle" fontSize={15} fontWeight={700} fill={C_R} fontFamily={FONT} stroke={F.ink} strokeWidth={3} paintOrder="stroke">
              {nazwa}
            </text>
          </SvgPart>
        )}
        <SvgPart id="sila">
          <Wektor from={O} to={tip} color={C_F} width={4} label="F" size={16} dx={Math.cos(rad(kier)) * 10} dy={-Math.sin(rad(kier)) * 10} />
        </SvgPart>
        {uchwyt(tip)}
        <SvgPart id="tabela" anchor={[W - 24, ty - 8]}>
          <Napisy x={wide ? 16 : 8} y={ty} lines={wide ? linie : waskie} size={fs} gap={wide ? 23 : 20} />
        </SvgPart>
      </SvgStage>
    );
  }

  // ── tryb „suma” ──
  const R = rownowaga ? { x: 0, y: 0 } : S;
  const Rw = Math.hypot(R.x, R.y);
  const phi = deg(Math.atan2(R.y, R.x));
  const tB = Pp(B);
  const tA = Pp(A);
  const tR = Pp(R);
  const t3 = Pp(F3);
  const Rx = Pp({ x: S.x, y: 0 });
  const Ry = Pp({ x: 0, y: S.y });
  const kolX = wide ? 130 : 112;
  const kolY = wide ? 260 : 214;
  const ty = H - tabH + (wide ? 22 : 18);
  const g = wide ? 22 : 19;
  const wiersze: { nazwa: string; x: number; y: number; c: string; b?: boolean }[] = [
    { nazwa: "F_1", x: B.x, y: B.y, c: C_F },
    { nazwa: "F_2", x: A.x, y: A.y, c: C_F },
    rownowaga ? { nazwa: "F_3", x: F3.x, y: F3.y, c: C_F } : { nazwa: "suma", x: S.x, y: S.y, c: C_R, b: true },
  ];
  const wynik: Napis = rownowaga
    ? { t: `F_3 = ${n(Math.hypot(F3.x, F3.y), 1)} ${jedn}: suma wszystkich składowych = 0`, c: C_R, b: true }
    : Rw < 1e-6
      ? { t: "F_{wyp} = 0 – siły się równoważą", c: C_R, b: true }
      : { t: wide ? `F_{wyp} = √(${n(S.x, 1)}² + ${n(S.y, 1)}²) = ${n(Rw, 1)} ${jedn},  φ = ${n(phi, 1)}°` : `F_{wyp} = ${n(Rw, 1)} ${jedn},  φ = ${n(phi, 1)}°`, c: C_R, b: true };
  const phiR = rad(phi);
  const rphi = 34;

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Wypadkowa sił metodą składowych">
      {osie}
      {!rownowaga && Rw > 1e-6 && (
        <>
          <path d={`M${tA.x},${tA.y} L${tR.x},${tR.y} L${tB.x},${tB.y}`} fill="none" stroke={F.dim} strokeWidth={1.2} strokeDasharray="4 5" pointerEvents="none" />
          <line x1={tR.x} y1={tR.y} x2={Rx.x} y2={Rx.y} stroke={F.dim} strokeWidth={1} strokeDasharray="2 4" pointerEvents="none" />
          <line x1={tR.x} y1={tR.y} x2={Ry.x} y2={Ry.y} stroke={F.dim} strokeWidth={1} strokeDasharray="2 4" pointerEvents="none" />
          <SvgPart id="skladowa-x">
            <Wektor from={O} to={Rx} color={C_X} width={3} label="F_{wyp,x}" size={13.5} dy={S.y >= 0 ? 16 : -18} />
          </SvgPart>
          <SvgPart id="skladowa-y">
            <Wektor from={O} to={Ry} color={C_Y} width={3} label="F_{wyp,y}" size={13.5} dx={S.x >= 0 ? -34 : 34} />
          </SvgPart>
        </>
      )}
      <SvgPart id="sila-1">
        <Wektor from={O} to={tB} color={C_F} width={3.6} label="F_1" />
      </SvgPart>
      <SvgPart id="sila-2">
        <Wektor from={O} to={tA} color={C_F} width={3.6} label="F_2" dx={Math.cos(rad(kier)) * 10} dy={-Math.sin(rad(kier)) * 10} />
      </SvgPart>
      {rownowaga ? (
        <SvgPart id="rownowazaca">
          <Wektor from={O} to={t3} color={C_R} width={4} label="F_3" size={16} />
        </SvgPart>
      ) : (
        Rw > 1e-6 && (
          <SvgPart id="wypadkowa">
            <Wektor from={O} to={tR} color={C_R} width={4} label="F_{wyp}" size={16} />
            {Math.abs(phi) > 1 && (
              <path d={`M${O.x + rphi},${O.y} A${rphi},${rphi} 0 0 ${phi > 0 ? 0 : 1} ${O.x + rphi * Math.cos(phiR)},${O.y - rphi * Math.sin(phiR)}`} fill="none" stroke={C_R} strokeWidth={1.6} />
            )}
          </SvgPart>
        )
      )}
      {uchwyt(tA)}
      <SvgPart id="tabela" anchor={[W - 24, ty - 8]}>
        <g fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
          <Napisy x={kolX} y={ty} lines={[{ t: "składowa x", c: C_X, b: true }]} size={fs - 1} anchor="end" />
          <Napisy x={kolY} y={ty} lines={[{ t: "składowa y", c: C_Y, b: true }]} size={fs - 1} anchor="end" />
          {wiersze.map((w, i) => (
            <g key={i}>
              <Napisy x={wide ? 16 : 8} y={ty + (i + 1) * g} lines={[{ t: w.nazwa, c: w.c, b: true }]} size={fs} />
              <Napisy x={kolX} y={ty + (i + 1) * g} lines={[{ t: `${zn(w.x, 1)} ${jedn}`, c: w.b ? C_X : F.text, b: w.b }]} size={fs} anchor="end" />
              <Napisy x={kolY} y={ty + (i + 1) * g} lines={[{ t: `${zn(w.y, 1)} ${jedn}`, c: w.b ? C_Y : F.text, b: w.b }]} size={fs} anchor="end" />
            </g>
          ))}
          <line x1={wide ? 12 : 6} y1={ty + 2.5 * g + 3} x2={kolY + 4} y2={ty + 2.5 * g + 3} stroke={F.line} />
          <Napisy x={wide ? 16 : 8} y={Math.min(ty + 4 * g + 2, H - 7)} lines={[wynik]} size={fs} />
        </g>
      </SvgPart>
    </SvgStage>
  );
}
