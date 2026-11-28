/**
 * Siatka 10 × 10 – mnożenie ułamków dziesiętnych (SVG).
 *
 * Kwadrat jednostkowy 1 × 1 pocięty na 100 kratek; jedna kratka to 0,01 (setna). Pierwszy czynnik to szerokość
 * (paski pionowe, niebieskie), drugi – wysokość (paski poziome, fioletowe). Iloczyn to prostokąt a × b:
 * dziesiąte razy dziesiąte dają setne (0,3 · 0,4 = 12 kratek = 0,12). Dla czynników większych od 1 obok
 * stają kolejne kwadraty (1,2 · 0,5 = 60 kratek = 0,6). Róg prostokąta można przeciągać.
 *
 * Elementy (id → YAML `parts`): kwadrat, kratka, pierwszy, drugi, iloczyn, odczyt, rog.
 * Stan: a, b (czynniki, co 0,1, do 2), amax, bmax (ile kwadratów w poziomie / pionie: 1 albo 2 – rośnie samo, gdy czynnik > 1),
 * etap (1 = tylko pierwszy czynnik, 2 = oba paski, 3 = iloczyn z policzonymi kratkami).
 */
import { useRef, type PointerEvent } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, svgPoint, useElementSize, viewWidth } from "./plansza";

const H = 460;

/** 1 kratka, 2–4 kratki, 5+ kratek (12–14 → kratek). */
function kratek(n: number) {
  if (n === 1) return "kratka";
  const d = n % 10;
  const dd = n % 100;
  return d >= 2 && d <= 4 && !(dd >= 12 && dd <= 14) ? "kratki" : "kratek";
}
function dziesiatych(n: number) {
  if (n === 1) return "dziesiąta";
  const d = n % 10;
  const dd = n % 100;
  return d >= 2 && d <= 4 && !(dd >= 12 && dd <= 14) ? "dziesiąte" : "dziesiątych";
}
function setnych(n: number) {
  if (n === 1) return "setna";
  const d = n % 10;
  const dd = n % 100;
  return d >= 2 && d <= 4 && !(dd >= 12 && dd <= 14) ? "setne" : "setnych";
}
const L = (v: number) => liczba(v, 3);
const decs = (v: number) => (Number.isInteger(Math.round(v * 1000) / 1000) ? 0 : 1);

export default function SiatkaDziesietnych() {
  const scene = useScene();
  const ta = Math.max(1, Math.min(20, Math.round((Number(useSceneValue("a", 0.4)) || 0) * 10)));
  const tb = Math.max(1, Math.min(20, Math.round((Number(useSceneValue("b", 0.3)) || 0) * 10)));
  // ile kwadratów: z parametru, ale zawsze tyle, żeby czynnik się zmieścił
  const amax = Math.max(ta > 10 ? 2 : 1, Math.min(2, Math.round(Number(useSceneValue("amax", 1)) || 1)));
  const bmax = Math.max(tb > 10 ? 2 : 1, Math.min(2, Math.round(Number(useSceneValue("bmax", 1)) || 1)));
  const etap = Math.max(1, Math.min(3, Math.round(Number(useSceneValue("etap", 3)) || 3)));
  const a = ta / 10;
  const b = tb / 10;
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 960);
  const narrow = W < 640;
  const sel = scene.active ?? scene.focus;
  const dim = (id: string) => (sel && sel !== id ? 0.3 : 1);

  /* ── układ: siatka po lewej (albo na górze), opis po prawej (albo pod spodem) ── */
  const padL = narrow ? 46 : 64;
  const padT = narrow ? 40 : 52;
  const areaW = narrow ? W - padL - 16 : W * 0.56 - padL;
  const areaH = narrow ? H - padT - 172 : H - padT - 30;
  const s = Math.min(areaW / (10 * amax), areaH / (10 * bmax)); // bok kratki
  const gx = padL;
  const gy = padT;
  const gw = 10 * amax * s;
  const gh = 10 * bmax * s;
  const tx = narrow ? 18 : W * 0.6;
  const ty = narrow ? gy + gh + 30 : 92;

  /* ── przeciąganie rogu ── */
  const dragging = useRef(false);
  const setFrom = (clientX: number, clientY: number) => {
    const p = svgPoint(svgRef.current, clientX, clientY);
    if (!p) return;
    const na = Math.max(1, Math.min(10 * amax, Math.round((p.x - gx) / s)));
    const nb = Math.max(1, Math.min(10 * bmax, Math.round((p.y - gy) / s)));
    if (na !== ta) scene.setValue("a", na / 10);
    if (nb !== tb) scene.setValue("b", nb / 10);
  };
  const dragProps = {
    onPointerDown: (e: PointerEvent<SVGElement>) => {
      dragging.current = true;
      (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
      setFrom(e.clientX, e.clientY);
    },
    onPointerMove: (e: PointerEvent<SVGElement>) => {
      if (dragging.current) setFrom(e.clientX, e.clientY);
    },
    onPointerUp: () => {
      dragging.current = false;
    },
    onPointerCancel: () => {
      dragging.current = false;
    },
  };

  const n = ta * tb; // liczba kratek iloczynu
  const prod = n / 100;
  const ca = Math.ceil(a - 1e-9); // ile kwadratów zajmuje pierwszy czynnik
  const cb = Math.ceil(b - 1e-9);
  const numery = etap === 3 && s >= 21 && n <= 60;

  /* ── opis ── */
  const lines: { t: string; c: string; big?: boolean }[] = [];
  lines.push({ t: `${L(a)} · ${L(b)} = ?`, c: P.text, big: true });
  if (etap >= 1) lines.push({ t: `${L(a)} = ${ta} ${dziesiatych(ta)} – szerokość`, c: P.x });
  if (etap >= 2) lines.push({ t: `${L(b)} = ${tb} ${dziesiatych(tb)} – wysokość`, c: P.y });
  if (etap >= 3) {
    lines.push({ t: `${ta} · ${tb} = ${n} ${kratek(n)}`, c: P.text });
    if (!narrow) lines.push({ t: `1 kratka = 0,01 (setna)`, c: P.muted });
    const zapisSetne = (n / 100).toFixed(2).replace(".", ",");
    const krotki = L(prod);
    lines.push({ t: `${n} ${setnych(n)} = ${zapisSetne}${zapisSetne !== krotki ? ` = ${krotki}` : ""}`, c: P.accent, big: true });
    if (n >= 100) lines.push({ t: `100 kratek = cały kwadrat = 1`, c: P.muted });
    const da = decs(a);
    const db = decs(b);
    if (da + db > 0) lines.push({ t: `cyfry po przecinku: ${da} + ${db} = ${da + db}`, c: P.muted });
  }
  if (etap === 3) lines[0] = { t: `${L(a)} · ${L(b)} = ${L(prod)}`, c: P.text, big: true };

  const fsBig = narrow ? 22 : 28;
  const fs = narrow ? 15 : 17;
  const lh = narrow ? 22 : 30;
  // na telefonie opis w dwóch kolumnach, żeby się zmieścił pod siatką
  const placeLine = (i: number) => {
    if (!narrow) return { x: tx, y: ty + (i === 0 ? 0 : 14 + i * lh) };
    if (i === 0) return { x: tx, y: ty };
    return { x: tx, y: ty + 8 + i * lh };
  };

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Siatka kratek: ${L(a)} · ${L(b)} = ${L(prod)}`}>
      {/* kwadraty jednostkowe i kratki */}
      <SvgPart id="kwadrat" anchor={[gx + 10 * s - 4, gy - 16]}>
        <g opacity={dim("kwadrat")} pointerEvents="none">
          {Array.from({ length: 10 * amax + 1 }, (_, i) => (
            <line key={`v${i}`} x1={gx + i * s} x2={gx + i * s} y1={gy} y2={gy + gh} stroke={i % 10 === 0 ? P.line : P.faint} strokeWidth={i % 10 === 0 ? 2.5 : 1} />
          ))}
          {Array.from({ length: 10 * bmax + 1 }, (_, i) => (
            <line key={`h${i}`} x1={gx} x2={gx + gw} y1={gy + i * s} y2={gy + i * s} stroke={i % 10 === 0 ? P.line : P.faint} strokeWidth={i % 10 === 0 ? 2.5 : 1} />
          ))}
        </g>
      </SvgPart>

      {/* pierwszy czynnik: paski pionowe */}
      <SvgPart id="pierwszy" anchor={[gx + a * 10 * s - 10, gy + 14]}>
        <g opacity={dim("pierwszy")} pointerEvents="none">
          {etap <= 2 && <rect x={gx} y={gy} width={ta * s} height={cb * 10 * s} fill={P.x} fillOpacity={etap === 1 ? 0.35 : 0.2} />}
          <line x1={gx} x2={gx + ta * s} y1={gy - 12} y2={gy - 12} stroke={P.x} strokeWidth={3} />
          <line x1={gx} x2={gx} y1={gy - 18} y2={gy - 6} stroke={P.x} strokeWidth={2.5} />
          <line x1={gx + ta * s} x2={gx + ta * s} y1={gy - 18} y2={gy - 6} stroke={P.x} strokeWidth={2.5} />
          <text x={gx + (ta * s) / 2} y={gy - 20} textAnchor="middle" fontSize={narrow ? 15 : 18} fontWeight={700} fill={P.x} fontFamily={FONT}>
            {L(a)}
          </text>
        </g>
      </SvgPart>

      {/* drugi czynnik: paski poziome */}
      <SvgPart id="drugi" anchor={[gx + 14, gy + b * 10 * s - 10]}>
        {etap >= 2 && (
          <g opacity={dim("drugi")} pointerEvents="none">
            {etap === 2 && <rect x={gx} y={gy} width={ca * 10 * s} height={tb * s} fill={P.y} fillOpacity={0.28} />}
            <line x1={gx - 12} x2={gx - 12} y1={gy} y2={gy + tb * s} stroke={P.y} strokeWidth={3} />
            <line x1={gx - 18} x2={gx - 6} y1={gy} y2={gy} stroke={P.y} strokeWidth={2.5} />
            <line x1={gx - 18} x2={gx - 6} y1={gy + tb * s} y2={gy + tb * s} stroke={P.y} strokeWidth={2.5} />
            <text x={gx - 18} y={gy + (tb * s) / 2 + 6} textAnchor="end" fontSize={narrow ? 15 : 18} fontWeight={700} fill={P.y} fontFamily={FONT}>
              {L(b)}
            </text>
          </g>
        )}
      </SvgPart>

      {/* iloczyn: część wspólna */}
      <SvgPart id="iloczyn" anchor={[gx + (ta * s) / 2, gy + (tb * s) / 2]}>
        {etap >= 2 && (
          <g opacity={dim("iloczyn")} pointerEvents="none">
            <rect x={gx} y={gy} width={ta * s} height={tb * s} fill={P.accent} fillOpacity={etap === 3 ? 0.55 : 0.4} stroke={P.accent} strokeWidth={3} />
            {etap === 3 &&
              Array.from({ length: ta + 1 }, (_, i) => <line key={`iv${i}`} x1={gx + i * s} x2={gx + i * s} y1={gy} y2={gy + tb * s} stroke="#0b0a17" strokeOpacity={0.45} strokeWidth={1} />)}
            {etap === 3 &&
              Array.from({ length: tb + 1 }, (_, i) => <line key={`ih${i}`} x1={gx} x2={gx + ta * s} y1={gy + i * s} y2={gy + i * s} stroke="#0b0a17" strokeOpacity={0.45} strokeWidth={1} />)}
            {numery &&
              Array.from({ length: n }, (_, i) => {
                const r = Math.floor(i / ta);
                const c = i % ta;
                return (
                  <text key={i} x={gx + c * s + s / 2} y={gy + r * s + s / 2 + 4} textAnchor="middle" fontSize={Math.min(12, s * 0.48)} fontWeight={700} fill="#0b0a17" fontFamily={FONT}>
                    {i + 1}
                  </text>
                );
              })}
          </g>
        )}
      </SvgPart>

      {/* jedna kratka (podpis) */}
      <SvgPart id="kratka" anchor={[gx + gw - s / 2, gy + gh + 16]}>
        <g opacity={dim("kratka")} pointerEvents="none">
          <rect x={gx + gw - s} y={gy + gh - s} width={s} height={s} fill="none" stroke={P.text} strokeWidth={2} />
        </g>
      </SvgPart>

      {/* uchwyt do przeciągania */}
      <SvgPart id="rog" anchor={[gx + ta * s + 18, gy + tb * s + 18]}>
        <rect x={gx} y={gy} width={gw} height={gh} fill="transparent" style={{ cursor: "nwse-resize", touchAction: "none" }} {...dragProps} />
        <circle cx={gx + ta * s} cy={gy + tb * s} r={10} fill={P.accent} stroke="#0b0a17" strokeWidth={3} pointerEvents="none" />
      </SvgPart>

      {/* opis */}
      <SvgPart id="odczyt" anchor={[tx - 2, ty - 30]}>
        <g opacity={dim("odczyt")} pointerEvents="none">
          {lines.map((l, i) => {
            const pos = placeLine(i);
            return (
              <text key={i} x={pos.x} y={pos.y} fontSize={l.big ? fsBig : fs} fontWeight={l.big ? 700 : 500} fill={l.c} fontFamily={FONT}>
                {l.t}
              </text>
            );
          })}
        </g>
      </SvgPart>
    </SvgStage>
  );
}
