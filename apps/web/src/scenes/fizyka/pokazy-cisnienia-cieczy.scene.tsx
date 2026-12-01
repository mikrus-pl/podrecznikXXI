/**
 * Pokazy: prawo Pascala (kula Pascala) i ciśnienie hydrostatyczne mierzone sondą z manometrem (SVG, bez three.js).
 * zespół: f7 – fizyka kl. VII SP, lekcja „Pokazy: prawo Pascala i ciśnienie w głębi cieczy”.
 *
 * Tryby (`tryb`):
 *   "kula"  – kula Pascala: pompka (cylinder z tłokiem, pole tłoka S = 5 cm²) połączona ze szklaną kulą z siedmioma
 *             otworkami. Siła `F` (0–30 N) na tłoku podnosi ciśnienie wody o Δp = F : S (20 N → 40 kPa) – jednakowo
 *             w całej wodzie, więc woda tryska ze wszystkich otworków tak samo mocno: strumienie mają równą długość
 *             (długość ∝ prędkości wypływu √(2Δp/ρ); umownie, strumienie lekko opadają pod wpływem ciężaru).
 *             Różnica ciśnień między górą a dołem kuli (ok. 1 kPa na 10 cm) jest pomijalnie mała – pomijamy ją.
 *             `osrodek: "dym"` – ta sama kula z powietrzem i dymem: prawo Pascala działa też w gazach.
 *   "sonda" – naczynie z wodą (40 cm), sonda (lejek zakryty gumową błoną) na głębokości `h` (0–35 cm, można ją
 *             przeciągać) połączona rurką z manometrem (U-rurka z zabarwioną wodą). Błona skierowana `kierunek`:
 *             "gora" | "bok" | "dol" – odczyt manometru się nie zmienia. Różnica poziomów w manometrze = h
 *             (w obu miejscach woda), p = ρ · g · h, g = 10 N/kg: 10 cm → 1000 Pa.
 *
 * Elementy (id → YAML `parts`):
 *   kula:  "tlok", "kula", "otworki", "strumienie", "rachunek"
 *   sonda: "naczynie", "sonda", "blona", "manometr", "roznica", "rachunek"
 * Stan (`params` / `state` / `controls`): tryb ("kula"), F (0), osrodek ("woda" | "dym"),
 *   h (10), kierunek ("gora").
 */
import { useRef, type PointerEvent, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { Strzalka } from "./dzialo-newtona-wspolne";
import { F, FONT, clamp, fmt, svgPoint, useElementSize } from "./svg-wspolne";

const S_TLOKA = 5; // cm²
const RHO = 1000; // kg/m³
const G = 10; // N/kg

const pl = (x: number, d = 1) => {
  const r = Math.round(x * 10 ** d) / 10 ** d;
  return (r < 0 ? "−" : "") + Math.abs(r).toLocaleString("pl-PL", { maximumFractionDigits: d });
};

function Napis({ x, y, t, c = F.text, size = 15, b = false, anchor = "start" }: { x: number; y: number; t: string; c?: string; size?: number; b?: boolean; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={b ? 700 : 500} fill={c} fontFamily={FONT} stroke={F.ink} strokeWidth={3} paintOrder="stroke" style={{ fontVariantNumeric: "tabular-nums" }}>
      {t}
    </text>
  );
}

export default function PokazyCisnieniaCieczy() {
  const scene = useScene();
  const tryb = String(useSceneValue("tryb", "kula")) === "sonda" ? "sonda" : "kula";
  const FIn = Number(useSceneValue("F", 0));
  const dym = String(useSceneValue("osrodek", "woda")) === "dym";
  const hIn = Number(useSceneValue("h", 10));
  const kierunek = String(useSceneValue("kierunek", "gora"));

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = Math.max(300, Math.round(size.w || 640));
  const H = Math.max(320, Math.round(size.h || 440));
  const narrow = W < 560;
  const fs = narrow ? 14.5 : 15.5;

  // przeciąganie sondy (hooki zawsze, bez warunku)
  const drag = useRef(false);

  let tresc: ReactNode;

  if (tryb === "kula") {
    const Fn = clamp(Number.isFinite(FIn) ? FIn : 0, 0, 30);
    const dp = Fn / (S_TLOKA / 10000); // Pa
    const v = Math.sqrt((2 * dp) / (dym ? 1.2 : RHO)); // prędkość wypływu (dla dymu tylko do porównania długości)
    const cy = H * 0.5 + 10;
    const R = Math.min(W * 0.11, H * 0.15);
    const cx = W * (narrow ? 0.62 : 0.6);
    const cylX0 = Math.max(12, cx - R - W * 0.42);
    const cylX1 = cx - R * 0.8;
    const cylH = R * 0.9;
    const tlokX = cylX0 + (cylX1 - cylX0) * (Fn > 0 ? 0.42 : 0.32);
    const Lmax = Math.min(W - cx - R - 16, H * 0.3, R * 2.6, cy - R - 70, (H - (narrow ? 52 : 30) - cy - R) / 1.22);
    const L = Fn > 0 ? Lmax * clamp(0.35 + 0.65 * Math.sqrt(Fn / 30), 0, 1) : 0;
    const kolor = dym ? "#9a98ab" : F.minus;
    const katy = [-135, -90, -45, 0, 45, 90, 135];
    const otwory = katy.map((a) => {
      const r = (a * Math.PI) / 180;
      return { a: r, x: cx + R * Math.cos(r), y: cy - R * Math.sin(r) };
    });
    const strumien = (o: { a: number; x: number; y: number }) => {
      const dx = Math.cos(o.a);
      const dy = -Math.sin(o.a);
      let d = "";
      for (let i = 0; i <= 16; i++) {
        const tau = i / 16;
        const x = o.x + dx * L * tau;
        const y = o.y + dy * L * tau + (dym ? 0.04 : 0.22) * L * tau * tau;
        d += `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`;
      }
      return d;
    };
    tresc = (
      <>
        <Napis x={16} y={28} t={`nacisk na tłok F = ${pl(Fn, 0)} N, pole tłoka S = ${S_TLOKA} cm²`} c={F.muted} size={fs} />
        <SvgPart id="rachunek" anchor={[W - 26, 46]}>
          <Napis
            x={16}
            y={54}
            t={Fn > 0 ? `Δp = F : S = ${pl(Fn, 0)} N : ${S_TLOKA} cm² = ${pl(dp / 1000, 0)} kPa` : "Naciśnij tłok (suwak siły pod rysunkiem)."}
            c={Fn > 0 ? F.accent : F.muted}
            size={fs}
            b={Fn > 0}
          />
        </SvgPart>
        {/* pompka: cylinder, tłok, drążek */}
        <SvgPart id="tlok" anchor={[tlokX - 14, cy - cylH / 2 - 22]}>
          <rect x={tlokX} y={cy - cylH / 2} width={cylX1 - tlokX} height={cylH} fill={kolor} opacity={dym ? 0.35 : 0.45} />
          <path d={`M${cylX1},${cy - cylH / 2} L${cylX0},${cy - cylH / 2} L${cylX0},${cy + cylH / 2} L${cylX1},${cy + cylH / 2}`} fill="none" stroke={F.metal} strokeWidth={2} />
          <rect x={tlokX - 8} y={cy - cylH / 2 + 1} width={10} height={cylH - 2} rx={2} fill={F.metal} />
          <line x1={tlokX - 8} x2={Math.max(4, cylX0 - 10)} y1={cy} y2={cy} stroke={F.metal} strokeWidth={4} />
          {Fn > 0 && <Strzalka from={{ x: Math.max(6, tlokX - 26 - Fn * 2.2), y: cy - cylH / 2 - 16 }} to={{ x: tlokX - 4, y: cy - cylH / 2 - 16 }} color={F.light} width={3} />}
          {Fn > 0 && <Napis x={Math.max(10, tlokX - 26 - Fn * 2.2)} y={cy - cylH / 2 - 26} t="F" c={F.light} size={15} b />}
        </SvgPart>
        {/* kula ze szkła */}
        <SvgPart id="kula" anchor={[cx, cy - R - 24]}>
          <circle cx={cx} cy={cy} r={R} fill={kolor} opacity={dym ? 0.35 : 0.45} stroke={F.cold} strokeWidth={2} />
          <ellipse cx={cx - R * 0.35} cy={cy - R * 0.45} rx={R * 0.18} ry={R * 0.1} fill="#fff" opacity={0.3} />
        </SvgPart>
        <SvgPart id="strumienie">
          {L > 0 && otwory.map((o, i) => <path key={i} d={strumien(o)} fill="none" stroke={kolor} strokeWidth={dym ? 7 : 4.5} strokeLinecap="round" opacity={dym ? 0.55 : 0.9} />)}
        </SvgPart>
        <SvgPart id="otworki" anchor={[otwory[1]!.x + 22, otwory[1]!.y + 20]}>
          {otwory.map((o, i) => (
            <circle key={i} cx={o.x} cy={o.y} r={3.5} fill={F.ink} stroke={F.text} strokeWidth={1.2} />
          ))}
        </SvgPart>
        {Fn > 0 ? (
          <>
            <Napis x={16} y={H - (narrow ? 36 : 16)} t={`${dym ? "dym wydobywa się" : "woda tryska"} jednakowo${narrow ? "" : " we wszystkich kierunkach"}`} c={F.text} size={narrow ? 13.5 : 14.5} />
            {narrow && <Napis x={16} y={H - 16} t={`we wszystkich kierunkach${dym ? "" : ` (ok. ${pl(v, 0)} m/s)`}`} c={F.text} size={13.5} />}
            {!narrow && !dym && <Napis x={W - 16} y={H - 16} t={`ok. ${pl(v, 0)} m/s`} c={F.muted} size={14.5} anchor="end" />}
          </>
        ) : (
          <Napis x={16} y={H - 16} t={`w kuli: ${dym ? "powietrze z dymem" : "woda"}`} c={F.muted} size={narrow ? 13.5 : 14.5} />
        )}
      </>
    );
  } else {
    // ───────────── sonda i manometr ─────────────
    const h = clamp(Math.round(Number.isFinite(hIn) ? hIn : 10), 0, 35);
    const p = RHO * G * (h / 100);
    const top = 92;
    const k = (H - top - 40) / 42; // px na cm
    const yWody = top + k * 2; // powierzchnia wody (naczynie ma 42 cm, wody 40 cm)
    const nX0 = Math.max(32, W * 0.06);
    const nX1 = W * (narrow ? 0.44 : 0.4);
    const yDno = yWody + 40 * k;
    const sx = (nX0 + nX1) / 2 + 6;
    const sy = yWody + h * k;
    // manometr
    const mX = W * (narrow ? 0.7 : 0.66);
    const mGap = Math.max(34, W * 0.08);
    const mL = mX - mGap / 2;
    const mR = mX + mGap / 2;
    const mRow = yWody + 20 * k; // poziom równowagi
    const dH = h * k; // różnica poziomów w px
    const yLewe = mRow + dH / 2;
    const yPrawe = mRow - dH / 2;
    const mTop = Math.min(yWody - 10, mRow - 18.5 * k);
    const mBot = mRow + 19 * k;
    // lejek sondy: w położeniu 0 błona jest u dołu (patrzy w dół), wąski koniec z rurką u góry
    const rot = kierunek === "bok" ? 90 : kierunek === "dol" ? 0 : 180;
    const rr = (rot * Math.PI) / 180;
    const neck = { x: sx + 18 * Math.sin(rr), y: sy - 18 * Math.cos(rr) };
    const szyja = { x: sx + 12 * Math.sin(rr), y: sy - 12 * Math.cos(rr) };
    const ustawH = (y: number) => {
      const v = clamp(Math.round((y - yWody) / k), 0, 35);
      if (v !== h) scene.setValue("h", v);
    };
    const onDown = (e: PointerEvent<SVGGElement>) => {
      e.stopPropagation();
      drag.current = true;
      (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
    };
    const onMove = (e: PointerEvent<SVGGElement>) => {
      if (!drag.current) return;
      const q = svgPoint(svgRef.current, e.clientX, e.clientY);
      if (q) ustawH(q.y);
    };
    const onUp = (e: PointerEvent<SVGGElement>) => {
      drag.current = false;
      (e.currentTarget as Element).releasePointerCapture?.(e.pointerId);
    };
    const podz: ReactNode[] = [];
    for (let c = 0; c <= 40; c += 5) {
      const y = yWody + c * k;
      podz.push(<line key={c} x1={nX0} x2={nX0 + (c % 10 === 0 ? 12 : 7)} y1={y} y2={y} stroke={F.text} strokeWidth={1.2} opacity={0.75} />);
      if (c % 10 === 0)
        podz.push(
          <text key={`t${c}`} x={nX0 - 6} y={y + 4.5} textAnchor="end" fontSize={12.5} fill={F.muted} fontFamily={FONT}>
            {c}
          </text>,
        );
    }
    const wlotX = mL;
    const wlotY = mTop;
    tresc = (
      <>
        <SvgPart id="rachunek" anchor={[W - 26, 24]}>
          <Napis x={16} y={26} t={`głębokość sondy h = ${h} cm, błona ${kierunek === "bok" ? "w bok" : kierunek === "dol" ? "w dół" : "w górę"}`} c={F.muted} size={fs} />
          <Napis x={16} y={50} t={`p = ρ · g · h = 1000 · 10 · ${fmt(h / 100, 2)} = ${pl(p, 0)} Pa`} c={F.accent} size={fs} b />
        </SvgPart>
        <SvgPart id="naczynie" anchor={[nX1 - 18, yDno - 18]}>
          <rect x={nX0} y={yWody} width={nX1 - nX0} height={yDno - yWody} fill={F.minus} opacity={0.22} />
          <line x1={nX0} x2={nX1} y1={yWody} y2={yWody} stroke={F.cold} strokeWidth={1.6} />
          <path d={`M${nX0},${top} L${nX0},${yDno} L${nX1},${yDno} L${nX1},${top}`} fill="none" stroke={F.metal} strokeWidth={2.2} />
          {podz}
          <text x={nX0 - 6} y={yWody - 8} textAnchor="end" fontSize={12.5} fill={F.muted} fontFamily={FONT}>
            cm
          </text>
        </SvgPart>
        {/* rurka od sondy do manometru */}
        <path d={`M${szyja.x},${szyja.y} L${neck.x},${neck.y} L${sx + 24},${neck.y} L${sx + 24},${top - 22} L${wlotX},${top - 22} L${wlotX},${wlotY}`} fill="none" stroke={F.dim} strokeWidth={3.5} strokeLinejoin="round" />
        <SvgPart id="sonda" anchor={[sx + 32, sy]}>
          <g
            role="slider"
            aria-label="głębokość sondy"
            aria-valuenow={h}
            tabIndex={0}
            style={{ cursor: "grab", touchAction: "none" }}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            onKeyDown={(e) => {
              if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                e.preventDefault();
                const v = clamp(h + (e.key === "ArrowDown" ? 1 : -1), 0, 35);
                if (v !== h) scene.setValue("h", v);
              }
            }}
          >
            <rect x={sx - 26} y={sy - 26} width={52} height={52} fill="transparent" />
            <g transform={`rotate(${rot} ${sx} ${sy})`}>
              <path d={`M${sx - 13},${sy - 1} L${sx - 4},${sy - 12} L${sx + 4},${sy - 12} L${sx + 13},${sy - 1} Z`} fill="#3a3954" stroke={F.metal} strokeWidth={1.6} />
              <SvgPart id="blona">
                <line x1={sx - 14} x2={sx + 14} y1={sy} y2={sy} stroke={F.accent} strokeWidth={3} strokeLinecap="round" />
              </SvgPart>
            </g>
            <line x1={nX0 + 14} x2={sx - 16} y1={sy} y2={sy} stroke={F.light} strokeWidth={1.2} strokeDasharray="3 3" />
          </g>
        </SvgPart>
        <SvgPart id="manometr" anchor={[mR + 26, mTop + 14]}>
          {/* ciecz w U-rurce */}
          <path d={`M${mL - 6},${yLewe} L${mL - 6},${mBot} Q${mL - 6},${mBot + mGap / 2 + 6} ${mX},${mBot + mGap / 2 + 6} Q${mR + 6},${mBot + mGap / 2 + 6} ${mR + 6},${mBot} L${mR + 6},${yPrawe} L${mR - 6},${yPrawe} L${mR - 6},${mBot} Q${mR - 6},${mBot + mGap / 2 - 6} ${mX},${mBot + mGap / 2 - 6} Q${mL + 6},${mBot + mGap / 2 - 6} ${mL + 6},${mBot} L${mL + 6},${yLewe} Z`} fill={F.violet} opacity={0.75} />
          {/* szkło */}
          <path d={`M${mL - 7},${mTop} L${mL - 7},${mBot} Q${mL - 7},${mBot + mGap / 2 + 7} ${mX},${mBot + mGap / 2 + 7} Q${mR + 7},${mBot + mGap / 2 + 7} ${mR + 7},${mBot} L${mR + 7},${mTop}`} fill="none" stroke={F.metal} strokeWidth={1.6} />
          <path d={`M${mL + 7},${mTop} L${mL + 7},${mBot} Q${mL + 7},${mBot + mGap / 2 - 7} ${mX},${mBot + mGap / 2 - 7} Q${mR - 7},${mBot + mGap / 2 - 7} ${mR - 7},${mBot} L${mR - 7},${mTop}`} fill="none" stroke={F.metal} strokeWidth={1.6} />
          <Napis x={mR + 12} y={mTop + 4} t="otwarte" c={F.dim} size={13} />
        </SvgPart>
        <SvgPart id="roznica" anchor={[mR + 40, (yLewe + yPrawe) / 2]}>
          <line x1={mL - 10} x2={mR + 26} y1={yLewe} y2={yLewe} stroke={F.light} strokeWidth={1.3} strokeDasharray="3 3" />
          <line x1={mR - 4} x2={mR + 26} y1={yPrawe} y2={yPrawe} stroke={F.light} strokeWidth={1.3} strokeDasharray="3 3" />
          {dH > 4 && <line x1={mR + 20} x2={mR + 20} y1={yLewe} y2={yPrawe} stroke={F.light} strokeWidth={2} />}
          <Napis x={mR + 26} y={(yLewe + yPrawe) / 2 + 5} t={`${h} cm`} c={F.light} size={14.5} b />
        </SvgPart>
      </>
    );
  }

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`}>
      {tresc}
    </SvgStage>
  );
}
