/**
 * Punkt, prosta, półprosta, odcinek i linijka (SVG, kl. IV).
 *
 * Tryby (`tryb`):
 *   "figury"      – dwa przeciągane punkty A i B oraz figura `figura`: "punkt" | "odcinek" | "polprosta-ab" |
 *                   "polprosta-ba" | "prosta". Półprosta to smuga światła latarki (początek = pierwsza litera),
 *                   prosta biegnie w obie strony bez końca (strzałki przy brzegu rysunku). Napis liczy końce figury.
 *   "przez-punkt" – wachlarz prostych przez jeden punkt (`ile` prostych). `drugi`: drugi punkt B – zostaje dokładnie
 *                   jedna prosta. `trzeci`: trzeci punkt C (przeciągany) – czy wszystkie trzy leżą na jednej prostej?
 *   "linijka"     – odcinek AB długości `dlugosc` (mm) i linijka z marginesem przed zerem. Linijkę przesuwa się
 *                   (suwak `przesun` = kreska przy punkcie A, w mm; −5 = sam brzeg linijki, albo przeciąganie).
 *                   `zlamana`: linijka ułamana – zaczyna się dopiero od 3 cm. `lupa`: powiększenie podziałki przy B.
 *
 * Przeciągane punkty to stan lokalny – każdy krok przewodnika zaczyna od swojego ustawienia.
 * Elementy (id → YAML `parts`): punkt-a, punkt-b, punkt-c, figura, wachlarz, jedyna-prosta, linijka, zero, margines,
 *   lupa, odczyt.
 * Stan: tryb, figura, ile, drugi, trzeci, dlugosc, przesun, zlamana, lupa.
 */
import { useRef } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import { Heading, add, clamp, cmMm, dirDeg, dist, polar, useSmooth, useStepLocal, useSvgDrag, type Pt } from "./kat-obrot-wspolne";

const H = 420;

/** Punkt, w którym półprosta z `p` w kierunku `d` opuszcza prostokąt [x0, x1] × [y0, y1]. */
function exitPoint(p: Pt, d: Pt, x0: number, y0: number, x1: number, y1: number): Pt {
  let t = Infinity;
  if (d.x > 1e-9) t = Math.min(t, (x1 - p.x) / d.x);
  if (d.x < -1e-9) t = Math.min(t, (x0 - p.x) / d.x);
  if (d.y > 1e-9) t = Math.min(t, (y1 - p.y) / d.y);
  if (d.y < -1e-9) t = Math.min(t, (y0 - p.y) / d.y);
  if (!Number.isFinite(t)) t = 0;
  return add(p, d, Math.max(0, t));
}

const arrowHead = (tip: Pt, ang: number, color: string, size = 14) => {
  const a = polar(tip, size, ang + 180 - 26);
  const b = polar(tip, size, ang + 180 + 26);
  return <path d={`M ${tip.x} ${tip.y} L ${a.x} ${a.y} L ${b.x} ${b.y} Z`} fill={color} />;
};

function Figury({ W, narrow, svg }: { W: number; narrow: boolean; svg: { current: SVGSVGElement | null } }) {
  const tryb = String(useSceneValue("tryb", "figury"));
  const figura = String(useSceneValue("figura", "odcinek"));
  const ile = clamp(Math.round(Number(useSceneValue("ile", 1))), 1, 12);
  const drugi = Boolean(useSceneValue("drugi", false));
  const trzeci = Boolean(useSceneValue("trzeci", false));
  const top = narrow ? 104 : 92;
  const mid = top + (H - top) / 2;
  const box = { x0: 12, y0: top - 4, x1: W - 12, y1: H - 12 };

  const startA: Pt = tryb === "figury" ? { x: W * 0.32, y: mid + 34 } : { x: W * 0.42, y: mid + 18 };
  const startB: Pt = tryb === "figury" ? { x: W * 0.66, y: mid - 26 } : { x: W * 0.72, y: mid - 52 };
  const startC: Pt = { x: W * 0.3, y: mid + 80 };
  const [pts, setPts] = useStepLocal<{ A: Pt; B: Pt; C: Pt } | null>(null, `${tryb}|${W}`);
  const A = pts?.A ?? startA;
  const B = pts?.B ?? startB;
  let C = pts?.C ?? startC;
  const which = useRef<"A" | "B" | "C">("A");
  const drag = useSvgDrag(svg, (p) => {
    const q = { x: clamp(p.x, 24, W - 24), y: clamp(p.y, top + 10, H - 22) };
    const cur = { A, B, C };
    const other = which.current === "A" ? B : A;
    if (which.current !== "C" && dist(q, other) < 40) return; // dwa różne punkty
    setPts({ ...cur, [which.current]: q });
  });
  const handle = (k: "A" | "B" | "C", p: Pt) => (
    <circle
      cx={p.x}
      cy={p.y}
      r={24}
      fill="transparent"
      {...drag.handlers}
      onPointerDown={(e) => {
        which.current = k;
        drag.handlers.onPointerDown(e);
      }}
    />
  );

  const d = { x: (B.x - A.x) / (dist(A, B) || 1), y: (B.y - A.y) / (dist(A, B) || 1) };
  const nd = { x: -d.x, y: -d.y };
  const ang = dirDeg(A, B);

  // trzeci punkt: przyklej do prostej AB, gdy jest bardzo blisko (pachołki w jednym rzędzie)
  const off = (C.x - A.x) * -d.y + (C.y - A.y) * d.x;
  const naProstej = Math.abs(off) < 7;
  if (trzeci && naProstej) C = { x: C.x + d.y * off, y: C.y - d.x * off };

  const lines: { t: string; c?: string }[] = [];
  if (tryb === "figury") {
    const opis: Record<string, [string, string]> = {
      punkt: ["punkty A i B", "punkt to samo położenie – bez długości"],
      odcinek: ["odcinek AB", "2 końce: A i B – można go zmierzyć"],
      "polprosta-ab": ["półprosta AB", "1 początek: A – biegnie przez B bez końca"],
      "polprosta-ba": ["półprosta BA", "1 początek: B – biegnie przez A bez końca"],
      prosta: ["prosta AB", "0 końców – biegnie w obie strony bez końca"],
    };
    const [t0, t1] = opis[figura] ?? opis.odcinek!;
    lines.push({ t: t0, c: P.accent }, { t: t1 });
  } else if (!drugi) {
    lines.push({ t: "przez jeden punkt P", c: P.text }, { t: ile === 1 ? "obracaj linijkę wokół P…" : `${ile} prostych – i można rysować dalej, bez końca`, c: P.muted });
  } else if (!trzeci) {
    lines.push({ t: "przez dwa punkty A i B", c: P.text }, { t: "dokładnie jedna prosta", c: P.accent });
  } else {
    lines.push({ t: "trzy punkty A, B, C", c: P.text });
    lines.push(naProstej ? { t: "leżą na jednej prostej", c: P.accent } : { t: "żadna prosta nie przechodzi przez wszystkie trzy", c: P.warn });
  }

  const pointMark = (p: Pt, label: string, color: string, k: "A" | "B" | "C", dy = -14) => (
    <g>
      <circle cx={p.x} cy={p.y} r={7} fill={color} stroke="#0b0a17" strokeWidth={2} pointerEvents="none" />
      <text x={p.x + 12} y={p.y + dy} fontSize={20} fontWeight={700} fill={color} fontFamily={FONT} pointerEvents="none">
        {label}
      </text>
      {handle(k, p)}
    </g>
  );

  /* ── figury ── */
  let fig = null;
  if (tryb === "figury") {
    if (figura === "odcinek") fig = <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={P.accent} strokeWidth={5} strokeLinecap="round" />;
    if (figura === "polprosta-ab" || figura === "polprosta-ba") {
      const s0 = figura === "polprosta-ab" ? A : B;
      const dir = figura === "polprosta-ab" ? d : nd;
      const e = exitPoint(s0, dir, box.x0, box.y0, box.x1, box.y1);
      const a2 = dirDeg(s0, e);
      const w1 = polar(s0, dist(s0, e), a2 + 7);
      const w2 = polar(s0, dist(s0, e), a2 - 7);
      fig = (
        <>
          <path d={`M ${s0.x} ${s0.y} L ${w1.x} ${w1.y} L ${w2.x} ${w2.y} Z`} fill={P.accent} fillOpacity={0.09} />
          <line x1={s0.x} y1={s0.y} x2={e.x} y2={e.y} stroke={P.accent} strokeWidth={5} strokeLinecap="round" />
          {arrowHead(e, a2, P.accent)}
          {/* latarka: obudowa za początkiem */}
          {(() => {
            const back = polar(s0, 22, a2 + 180);
            return <line x1={s0.x} y1={s0.y} x2={back.x} y2={back.y} stroke={P.muted} strokeWidth={11} strokeLinecap="round" opacity={0.7} />;
          })()}
        </>
      );
    }
    if (figura === "prosta") {
      const e1 = exitPoint(A, d, box.x0, box.y0, box.x1, box.y1);
      const e2 = exitPoint(A, nd, box.x0, box.y0, box.x1, box.y1);
      fig = (
        <>
          <line x1={e1.x} y1={e1.y} x2={e2.x} y2={e2.y} stroke={P.accent} strokeWidth={5} strokeLinecap="round" />
          {arrowHead(e1, ang, P.accent)}
          {arrowHead(e2, ang + 180, P.accent)}
        </>
      );
    }
  }

  /* ── wachlarz prostych przez jeden punkt ── */
  const fan = tryb === "przez-punkt"
    ? Array.from({ length: ile }, (_, i) => 18 + (180 / ile) * i).map((a) => {
        const dd = polar({ x: 0, y: 0 }, 1, a);
        const e1 = exitPoint(A, dd, box.x0, box.y0, box.x1, box.y1);
        const e2 = exitPoint(A, { x: -dd.x, y: -dd.y }, box.x0, box.y0, box.x1, box.y1);
        return <line key={a} x1={e1.x} y1={e1.y} x2={e2.x} y2={e2.y} stroke={P.x} strokeWidth={2.2} strokeOpacity={drugi ? 0.18 : 0.75} />;
      })
    : null;

  return (
    <>
      {tryb === "figury" && fig && (
        <SvgPart id="figura" anchor={[(A.x + B.x) / 2 + 20, (A.y + B.y) / 2 + 30]}>
          {fig}
        </SvgPart>
      )}
      {tryb === "przez-punkt" && (
        <SvgPart id="wachlarz" anchor={[polar(A, 120, 18).x, polar(A, 120, 18).y - 16]}>
          <g pointerEvents="none">{fan}</g>
        </SvgPart>
      )}
      {tryb === "przez-punkt" && drugi && (
        <SvgPart id="jedyna-prosta" anchor={[polar(B, 50, ang).x, polar(B, 50, ang).y - 24]}>
          {(() => {
            const e1 = exitPoint(A, d, box.x0, box.y0, box.x1, box.y1);
            const e2 = exitPoint(A, nd, box.x0, box.y0, box.x1, box.y1);
            return <line x1={e1.x} y1={e1.y} x2={e2.x} y2={e2.y} stroke={P.accent} strokeWidth={4} strokeLinecap="round" />;
          })()}
        </SvgPart>
      )}

      <SvgPart id="punkt-a" anchor={[A.x - 26, A.y + 28]}>
        {pointMark(A, tryb === "przez-punkt" && !drugi ? "P" : "A", P.text, "A")}
      </SvgPart>
      {(tryb === "figury" || drugi) && (
        <SvgPart id="punkt-b" anchor={[B.x + 30, B.y + 26]}>
          {pointMark(B, "B", P.text, "B")}
        </SvgPart>
      )}
      {tryb === "przez-punkt" && drugi && trzeci && (
        <SvgPart id="punkt-c" anchor={[C.x - 28, C.y + 26]}>
          {pointMark(C, "C", naProstej ? P.accent : P.warn, "C")}
        </SvgPart>
      )}

      <SvgPart id="odczyt" anchor={[W - 30, 30]}>
        <Heading x={18} y={34} lines={lines} size={narrow ? 19 : 21} />
      </SvgPart>
    </>
  );
}

function Linijka({ W, narrow, svg }: { W: number; narrow: boolean; svg: { current: SVGSVGElement | null } }) {
  const scene = useScene();
  const dl = clamp(Math.round(Number(useSceneValue("dlugosc", 43))), 5, 90);
  const przesunT = clamp(Math.round(Number(useSceneValue("przesun", 0))), -5, 60);
  const zlamana = Boolean(useSceneValue("zlamana", false));
  const lupa = Boolean(useSceneValue("lupa", false));
  const top = narrow ? 112 : 100;

  const mmPx = Math.min((W - 40) / (dl + 50), 7.5);
  const xA = 20 + 10 * mmPx;
  const xB = xA + dl * mmPx;
  const ySeg = top + 30 + Math.max(16, (H - top - 30 - 178) / 2); // całość (odcinek, linijka, lupa) na środku kadru
  const yR = ySeg + 6; // górna krawędź linijki
  const hR = 50;

  const grab = useRef(0);
  const drag = useSvgDrag(svg, (p) => {
    let v = Math.round(grab.current - (p.x - xA) / mmPx);
    v = clamp(v, zlamana ? 30 : -5, 60);
    if (v !== przesunT) scene.setValue("przesun", v);
  });
  const przesun = useSmooth(przesunT, 7, scene.motion > 0 && !drag.dragging);
  const X = (m: number) => xA + (m - przesun) * mmPx; // położenie kreski m (mm) linijki

  const start = zlamana ? 30 : -5; // lewy brzeg linijki (mm)
  const end = 110;
  const readA = przesunT;
  const readB = przesunT + dl;

  const lines: { t: string; c?: string }[] = [];
  if (readA === 0) {
    lines.push({ t: `|AB| = ${cmMm(dl)}`, c: P.accent });
    lines.push({ t: "A przy kresce 0 – odczyt przy B to długość", c: P.muted });
  } else if (readA < 0 && !zlamana) {
    lines.push({ t: `przy B: ${cmMm(readB)} – za mało!`, c: P.warn });
    lines.push({ t: `brzeg linijki zamiast zera – zgubione ${-readA} mm`, c: P.warn });
  } else {
    lines.push({ t: `A przy ${cmMm(readA)}, B przy ${cmMm(readB)}`, c: P.text });
    lines.push({ t: `${cmMm(readB)} − ${cmMm(readA)} = ${cmMm(dl)}`, c: P.accent });
  }

  const ticks = [];
  for (let m = Math.ceil(start); m <= end; m++) {
    if (m < 0) continue;
    const x = X(m);
    if (x < -10 || x > W + 10) continue;
    const big = m % 10 === 0;
    const half = m % 5 === 0;
    ticks.push(<line key={m} x1={x} x2={x} y1={yR} y2={yR + (big ? 18 : half ? 12 : 7)} stroke={P.x} strokeWidth={big ? 1.8 : 1} />);
    if (big)
      ticks.push(
        <text key={`t${m}`} x={x} y={yR + 36} textAnchor="middle" fontSize={14} fontWeight={600} fill={P.x} fontFamily={FONT}>
          {m / 10}
        </text>,
      );
  }

  const rx0 = X(start);
  const rx1 = X(end);
  const jag = zlamana
    ? `M ${rx0} ${yR} L ${rx0 + 5} ${yR + 12} L ${rx0 - 3} ${yR + 22} L ${rx0 + 6} ${yR + 34} L ${rx0 - 2} ${yR + hR}`
    : `M ${rx0} ${yR} L ${rx0} ${yR + hR}`;

  // lupa: ±6 mm wokół B, powiększenie
  const lw = Math.min(W - 36, 280);
  const lx = clamp(xB - lw / 2, 18, W - 18 - lw);
  const ly = yR + hR + 26;
  const lh = 96;
  const zoom = lw / 14;

  return (
    <>
      <SvgPart id="linijka" anchor={[Math.min(W - 30, X(60)), yR + hR + 14]}>
        <path
          d={`${jag} L ${rx1} ${yR + hR} L ${rx1} ${yR} Z`}
          fill="rgba(111,205,230,0.1)"
          stroke={P.x}
          strokeWidth={1.6}
          {...drag.handlers}
          onPointerDown={(e) => {
            const pt = e.currentTarget.ownerSVGElement;
            const m = pt?.getScreenCTM();
            if (m) {
              const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
              grab.current = przesunT + (q.x - xA) / mmPx;
            }
            drag.handlers.onPointerDown(e);
          }}
          style={{ cursor: "ew-resize", touchAction: "none" }}
        />
        <g pointerEvents="none">{ticks}</g>
      </SvgPart>
      {!zlamana && (
        <SvgPart id="margines" anchor={[X(-2.5), yR + hR + 14]}>
          <rect x={X(-5)} y={yR} width={5 * mmPx} height={hR} fill={P.warn} fillOpacity={0.22} pointerEvents="none" />
        </SvgPart>
      )}
      {!zlamana && (
        <SvgPart id="zero" anchor={[X(0) - 20, yR - 26]}>
          <line x1={X(0)} x2={X(0)} y1={yR - 4} y2={yR + 20} stroke={P.accent} strokeWidth={2.5} pointerEvents="none" />
        </SvgPart>
      )}

      {/* odcinek AB leży tuż nad podziałką */}
      <SvgPart id="punkt-a" anchor={[xA - 24, ySeg - 30]}>
        <line x1={xA} y1={ySeg} x2={xB} y2={ySeg} stroke={P.accent} strokeWidth={4} strokeLinecap="round" />
        <circle cx={xA} cy={ySeg} r={5.5} fill={P.text} />
        <text x={xA} y={ySeg - 14} textAnchor="middle" fontSize={19} fontWeight={700} fill={P.text} fontFamily={FONT}>
          A
        </text>
        <line x1={xA} x2={xA} y1={ySeg} y2={yR + hR} stroke={P.text} strokeOpacity={0.5} strokeWidth={1} strokeDasharray="3 4" />
      </SvgPart>
      <SvgPart id="punkt-b" anchor={[xB + 24, ySeg - 30]}>
        <circle cx={xB} cy={ySeg} r={5.5} fill={P.text} />
        <text x={xB} y={ySeg - 14} textAnchor="middle" fontSize={19} fontWeight={700} fill={P.text} fontFamily={FONT}>
          B
        </text>
        <line x1={xB} x2={xB} y1={ySeg} y2={yR + hR} stroke={P.text} strokeOpacity={0.5} strokeWidth={1} strokeDasharray="3 4" />
      </SvgPart>

      {lupa && (
        <SvgPart id="lupa" anchor={[lx + lw - 16, ly + 14]}>
          <defs>
            <clipPath id="pio-lupa">
              <rect x={lx} y={ly} width={lw} height={lh} rx={12} />
            </clipPath>
          </defs>
          <line x1={xB} y1={yR + hR} x2={clamp(xB, lx + 20, lx + lw - 20)} y2={ly} stroke={P.faint} strokeWidth={1.5} pointerEvents="none" />
          <rect x={lx} y={ly} width={lw} height={lh} rx={12} fill="#0b0a17" stroke={P.faint} strokeWidth={1.5} />
          <g clipPath="url(#pio-lupa)" pointerEvents="none">
            {Array.from({ length: 17 }, (_, i) => {
              const m = Math.round(readB) - 8 + i;
              if (m < start) return null;
              const x = lx + lw / 2 + (m - (przesun + dl)) * zoom;
              const big = m % 10 === 0;
              const half = m % 5 === 0;
              return (
                <g key={m}>
                  <line x1={x} x2={x} y1={ly + 22} y2={ly + 22 + (big ? 30 : half ? 21 : 13)} stroke={P.x} strokeWidth={big ? 2.4 : 1.6} />
                  {big && (
                    <text x={x} y={ly + 76} textAnchor="middle" fontSize={16} fontWeight={700} fill={P.x} fontFamily={FONT}>
                      {m / 10}
                    </text>
                  )}
                </g>
              );
            })}
            <line x1={lx + lw / 2} x2={lx + lw / 2} y1={ly + 8} y2={ly + lh - 8} stroke={P.accent} strokeWidth={2.4} />
            <text x={lx + lw / 2 + 8} y={ly + 18} fontSize={13} fontWeight={700} fill={P.accent} fontFamily={FONT}>
              B
            </text>
          </g>
        </SvgPart>
      )}

      <SvgPart id="odczyt" anchor={[W - 30, 30]}>
        <Heading x={18} y={34} lines={lines} size={narrow ? 19 : 21} />
      </SvgPart>
    </>
  );
}

export default function PunktyIOdcinki() {
  const tryb = String(useSceneValue("tryb", "figury"));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 900);
  const narrow = W < 560;
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Punkt, prosta, półprosta, odcinek" style={{ touchAction: "none" }}>
      {tryb === "linijka" ? <Linijka W={W} narrow={narrow} svg={svgRef} /> : <Figury W={W} narrow={narrow} svg={svgRef} />}
    </SvgStage>
  );
}
