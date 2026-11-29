/**
 * Prostokąt mnożenia (SVG) – jeden model do kilku lekcji kl. IV o mnożeniu i dzieleniu.
 *
 * Iloczyn a · b to prostokąt z kratek: a rzędów po b kratek. Tryby (`tryb`):
 *  - "grupy"      – liczenie rzędami („3 rzędy po 4”), obrót o 90° (przemienność 3 · 4 = 4 · 3), 0 i 1 rzędów;
 *  - "polowienie" – przekrawanie na pół i doklejanie z boku: 8 · 15 = 4 · 30 = 2 · 60;
 *  - "ciecie"     – przesuwana (przeciągana) linia cięcia: 6 · 14 = 6 · 10 + 6 · 4; odcinanie paska 7 · 19 = 7 · 20 − 7 · 1;
 *                   sklejanie dwóch prostokątów o wspólnej wysokości (8 · 17 + 8 · 3 = 8 · 20); błąd „6 · 10 + 4”;
 *  - "pokoje"     – cięcie krzyżowe na pokoje (23 · 14 = 200 + 30 + 80 + 12) zsynchronizowane ze słupkiem pisemnym;
 *                   dla dużych liczb (237 · 4, 146 · 23) rysunek schematyczny (nie w skali);
 *  - "dzielenie"  – ten sam prostokąt czytany wstecz: 12 kratek układamy w 3 rzędy kolumna po kolumnie → 12 : 3 = 4;
 *                   z rozbiciem dzielnej (72 : 6 = 60 : 6 + 12 : 6) i „rodziną działań”.
 *
 * Elementy (id → YAML `parts`): rzad, kratka, iloczyn, ciecie, lewa, prawa, pasek, pokoj, slupek, kolumna, iloraz.
 * Stan (`params` / `controls` / `state`):
 *  - grupy:      rzedy, kolumny, obrot (bool), licz (ile rzędów policzono; domyślnie wszystkie)
 *  - polowienie: rzedy (8), kolumny (15), etap (0, 1, 2 – ile razy przekrojono)
 *  - ciecie:     rzedy, kolumny, ciecie (0 = bez cięcia), odejmij (prawa część odcięta), rozsun (części osobno),
 *                zapis ("rozetnij" | "sklej" – kierunek rachunku), blad (prawa część tylko w jednym rzędzie)
 *  - pokoje:     dzialanie ("23*14"; albo a, b), etap (0 – całość, 1 – cięcie, 2… – kolejne paski/kolumny), pulapka (bool)
 *  - dzielenie:  dzielna, dzielnik, wypelnij (ile kratek już ułożono; domyślnie wszystkie), rozbicie (np. 60), rodzina (bool)
 */
import { useRef, type PointerEvent, type ReactNode, type RefObject } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, svgPoint, useElementSize, viewWidth } from "./plansza";

const H = 440;
/** kolor kratki „neutralnej” i dwóch części (te same znaczenia we wszystkich trybach) */
const C1 = P.x; // pierwsza część / pasek dziesiątek
const C2 = P.y; // druga część / pasek jedności
const NEUTRAL = "#d9d6ea";

const fmt = (n: number) => (Math.abs(n) >= 10000 ? n.toLocaleString("pl-PL").replace(/ /g, " ") : String(n));

/** odmiana: 1 rząd, 2 rzędy, 5 rzędów */
function odm(n: number, one: string, few: string, many: string) {
  if (n === 1) return one;
  const d = n % 10;
  const t = n % 100;
  return d >= 2 && d <= 4 && (t < 12 || t > 14) ? few : many;
}
const rzedow = (n: number) => `${n} ${odm(n, "rząd", "rzędy", "rzędów")}`;

function T({ x, y, children, fs = 18, fill = P.text, anchor = "middle", weight = 500, className, opacity }: {
  x: number; y: number; children: ReactNode; fs?: number; fill?: string; anchor?: "start" | "middle" | "end"; weight?: number; className?: string; opacity?: number;
}) {
  return (
    <text x={x} y={y} fontSize={fs} fill={fill} textAnchor={anchor} fontWeight={weight} fontFamily={FONT} className={className} opacity={opacity}
      style={{ fontVariantNumeric: "tabular-nums" }} pointerEvents="none">
      {children}
    </text>
  );
}

const STYLE = `
  .pm-cell { transition: transform .6s cubic-bezier(.3,.7,.2,1), width .6s, height .6s, fill .35s, fill-opacity .35s, stroke-opacity .35s; }
  .pm-rot { transition: transform .9s cubic-bezier(.45,.05,.25,1); }
  .pm-fade { animation: pm-fade .45s ease-out both; }
  .pm-late { animation: pm-fade .45s ease-out .75s both; }
  @keyframes pm-fade { from { opacity: 0; } to { opacity: 1; } }
  @media (prefers-reduced-motion: reduce) { .pm-cell, .pm-rot { transition: none; } .pm-fade, .pm-late { animation: none; } }
`;

/** Dwie linijki rachunku na dole płótna (wspólne dla trybów). */
function Rachunek({ W, top, bottom, topColor = P.accent, bottomColor = P.muted, anchor }: {
  W: number; top: string; bottom?: string; topColor?: string; bottomColor?: string; anchor?: [number, number];
}) {
  // napis dłuższy niż płótno – mniejsza czcionka (ale nie poniżej 17 / 15)
  const scene = useScene();
  const fit = (t: string, base: number, min: number) => Math.max(min, Math.min(base, (W - 36) / (t.length * 0.55)));
  const on = (scene.active ?? scene.focus) === "iloczyn";
  // rachunek nigdy nie przygasa (jest potrzebny w każdym kroku); element „iloczyn” to obszar do kliknięcia i obwódka
  return (
    <>
      <T x={W / 2} y={H - 50} fs={fit(top, W < 560 ? 23 : 24, 17)} weight={700} fill={topColor}>{top}</T>
      {bottom && <T x={W / 2} y={H - 20} fs={fit(bottom, W < 560 ? 19 : 18, 16)} fill={bottomColor}>{bottom}</T>}
      <SvgPart id="iloczyn" anchor={anchor ?? [W - 26, H - 92]}>
        <rect x={12} y={H - 82} width={W - 24} height={74} rx={12} fill="transparent" stroke={P.accent} strokeOpacity={on ? 0.8 : 0} strokeWidth={2} />
      </SvgPart>
    </>
  );
}

/* ═════════════════════════ tryb: grupy (rzędy, obrót) ═════════════════════════ */

function Grupy({ W }: { W: number }) {
  const a = Math.max(0, Math.min(12, Math.round(Number(useSceneValue("rzedy", 3)))));
  const b = Math.max(1, Math.min(12, Math.round(Number(useSceneValue("kolumny", 4)))));
  const obrot = !!useSceneValue("obrot", false);
  const R = obrot ? b : a; // rzędy, które widać
  const Cc = obrot ? a : b; // kratek w widocznym rzędzie
  const licz = Math.max(0, Math.min(R, Math.round(Number(useSceneValue("licz", R)))));
  const M = Math.max(a, b, 1);
  const top = 64;
  const availH = H - 100 - top;
  const s = Math.min(54, (W - 250) / M, availH / M);
  const cx = W / 2 - 18;
  const cy = top + availH / 2;
  const w = Cc * s;
  const h = R * s;
  const x0 = cx - w / 2;
  const y0 = cy - h / 2;
  const fs = W < 560 ? 19 : 18;

  const cells: ReactNode[] = [];
  for (let r = 0; r < a; r++)
    for (let c = 0; c < b; c++) {
      const shownRow = obrot ? c : r;
      const counted = shownRow < licz;
      const last = counted && shownRow === licz - 1 && licz < R + 1;
      cells.push(
        <rect key={`${r}-${c}`} className="pm-cell" x={c * s + 2} y={r * s + 2} width={s - 4} height={s - 4} rx={Math.min(6, s * 0.18)}
          fill={counted ? (last ? P.accent : C1) : NEUTRAL} fillOpacity={counted ? (last ? 0.75 : 0.55) : 0.16}
          stroke={counted ? (last ? P.accent : C1) : NEUTRAL} strokeOpacity={0.8} strokeWidth={1.5} />,
      );
    }

  const sumTerms = licz > 6 ? `${Cc} + ${Cc} + … + ${Cc}` : Array(licz).fill(Cc).join(" + ");
  const key = `${obrot}-${a}-${b}`;
  const zero = a === 0;

  return (
    <>
      {/* kratki: obrót całej grupy wokół środka */}
      <SvgPart id="kratka" anchor={a > 0 ? [cx + (obrot ? h / 2 : w / 2) - s / 2, y0 - 4] : undefined}>
        <g className="pm-rot" style={{ transform: `translate(${cx}px, ${cy}px) rotate(${obrot ? 90 : 0}deg) translate(${(-b * s) / 2}px, ${(-a * s) / 2}px)` }}>
          {cells}
        </g>
      </SvgPart>

      {zero && (
        <g className="pm-fade">
          <rect x={cx - 120} y={cy - 40} width={240} height={80} rx={12} fill="none" stroke={P.faint} strokeDasharray="6 6" />
          <T x={cx} y={cy - 6} fs={fs} fill={P.muted}>0 rzędów –</T>
          <T x={cx} y={cy + 20} fs={fs} fill={P.muted}>nie ma ani jednej kratki</T>
        </g>
      )}

      {/* podpisy wymiarów i sumy narastające – po obrocie pojawiają się dopiero, gdy prostokąt stanie */}
      {!zero && (
        <g key={key} className={obrot ? "pm-late" : "pm-fade"}>
          <T x={cx} y={y0 - 14} fs={fs} fill={P.muted}>{`po ${Cc} w rzędzie`}</T>
          <T x={x0 - 14} y={cy + 6} fs={fs} fill={P.muted} anchor="end">{rzedow(R)}</T>
          {licz > 0 && (
            <SvgPart id="rzad" anchor={[x0 - 16, y0 + s / 2]}>
              <rect x={x0 - 3} y={y0 - 1} width={w + 6} height={s + 2} rx={8} fill="transparent" stroke={P.accent} strokeOpacity={0.9} strokeWidth={2} />
            </SvgPart>
          )}
          {Array.from({ length: licz }, (_, k) => (
            <T key={k} x={x0 + w + 14} y={y0 + k * s + s / 2 + 6} fs={Math.min(fs, s * 0.62 + 4)} anchor="start" fill={k === licz - 1 ? P.accent : P.muted} weight={k === licz - 1 ? 700 : 500}>
              {String((k + 1) * Cc)}
            </T>
          ))}
        </g>
      )}

      <Rachunek
        W={W}
        top={zero ? `0 · ${b} = 0` : licz === 0 ? `${R} · ${Cc} = ?` : licz < R ? `${sumTerms} = ${licz * Cc}  …` : obrot ? `${R} · ${Cc} = ${a * b} = ${a} · ${b}` : `${R} · ${Cc} = ${a * b}`}
        bottom={
          zero ? "zero rzędów to zero kratek"
          : licz === 0 ? (obrot ? "ile kratek ma obrócony prostokąt?" : "policz kratki rzędami")
          : licz < R ? `policzono ${rzedow(licz)} z ${R}`
          : R === 1 ? "jeden rząd – tyle kratek, ile w rzędzie"
          : `${sumTerms} = ${a * b}${obrot ? " – tyle samo co przed obrotem" : ""}`
        }
      />
    </>
  );
}

/* ═════════════════════════ tryb: połowienie (8 · 15 = 4 · 30) ═════════════════════════ */

function Polowienie({ W }: { W: number }) {
  const a = Math.max(2, Math.round(Number(useSceneValue("rzedy", 8))));
  const b = Math.max(1, Math.round(Number(useSceneValue("kolumny", 15))));
  let kmax = 0;
  for (let t = a; t % 2 === 0 && kmax < 2; t /= 2) kmax++;
  const k = Math.max(0, Math.min(kmax, Math.round(Number(useSceneValue("etap", 0)))));
  // kratka dopasowana do bieżącego kształtu (60 kratek w rzędzie nie zmieściłoby się czytelnie od początku)
  const rowsK = a / 2 ** k;
  const colsK = b * 2 ** k;
  const s = Math.min(34, (W - 96) / colsK, (H - 170) / a);
  const x0 = (W - colsK * s) / 2 - 4;
  const top = 60 + (H - 160 - rowsK * s) / 2;

  const cells: ReactNode[] = [];
  for (let r0 = 0; r0 < a; r0++)
    for (let c0 = 0; c0 < b; c0++) {
      let r = r0;
      let c = c0;
      let moved = -1;
      for (let j = 1; j <= k; j++) {
        const half = a / 2 ** j;
        if (r >= half) {
          r -= half;
          c += b * 2 ** (j - 1);
          moved = j;
        }
      }
      const fresh = moved === k && k > 0;
      cells.push(
        <rect key={`${r0}-${c0}`} className="pm-cell" x={0} y={0} rx={Math.min(4, s * 0.2)}
          style={{ transform: `translate(${x0 + c * s + 1}px, ${top + r * s + 1}px)`, width: s - 2, height: s - 2 }}
          fill={fresh ? C2 : C1} fillOpacity={fresh ? 0.7 : 0.45} />,
      );
    }

  const canCut = k < kmax;
  const cutY = top + (rowsK / 2) * s;
  const chain = Array.from({ length: k + 1 }, (_, j) => `${a / 2 ** j} · ${b * 2 ** j}`).join(" = ");

  return (
    <>
      <T x={x0 + (colsK * s) / 2} y={top - 14} fs={18} fill={P.muted}>{`${colsK} w rzędzie`}</T>
      <T x={x0 - 8} y={top + (rowsK * s) / 2 + 6} fs={18} fill={P.muted} anchor="end">{String(rowsK)}</T>
      <SvgPart id="pasek" anchor={k > 0 ? [x0 + (b * 2 ** (k - 1) * 1.5) * s, top + (rowsK * s) / 2] : [x0 + (b * s) / 2, top + (rowsK * s * 3) / 4]}>
        <g>{cells}</g>
      </SvgPart>
      {canCut && (
        <SvgPart id="ciecie" anchor={[x0 + colsK * s + 22, cutY]}>
          <line x1={x0 - 6} x2={x0 + colsK * s + 6} y1={cutY} y2={cutY} stroke={P.accent} strokeWidth={2.5} strokeDasharray="8 6" />
          <T x={x0 + colsK * s + 12} y={cutY + 6} fs={18} anchor="start" fill={P.accent}>✂</T>
        </SvgPart>
      )}
      <Rachunek
        W={W}
        top={`${chain} = ${a * b}`}
        bottom={k === 0 ? `${rzedow(a)} po ${b} – tniemy na pół` : canCut ? "połowa rzędów, a każdy rząd dwa razy dłuższy" : "liczba kratek ani drgnęła"}
      />
    </>
  );
}

/* ═════════════════════════ tryb: cięcie (rozdzielność) ═════════════════════════ */

function Ciecie({ W, svgRef }: { W: number; svgRef: RefObject<SVGSVGElement | null> }) {
  const scene = useScene();
  const a = Math.max(1, Math.min(20, Math.round(Number(useSceneValue("rzedy", 6)))));
  const b = Math.max(2, Math.min(30, Math.round(Number(useSceneValue("kolumny", 14)))));
  const c = Math.max(0, Math.min(b - 1, Math.round(Number(useSceneValue("ciecie", 10)))));
  const odejmij = !!useSceneValue("odejmij", false) && c > 0;
  const rozsun = !!useSceneValue("rozsun", false) && c > 0;
  const blad = !!useSceneValue("blad", false) && c > 0 && !odejmij;
  const sklej = String(useSceneValue("zapis", "rozetnij")) === "sklej";
  const d = b - c;
  const gap = rozsun ? 1.4 : 0;
  const top = 92;
  const s = Math.min(36, (W - 130) / (b + gap), (H - 118 - top) / a);
  const gw = (b + gap) * s;
  const x0 = (W - gw) / 2 + 12;
  const y0 = top;
  const xCut = x0 + c * s;
  const gh = a * s;
  const dragging = useRef(false);

  const cells: ReactNode[] = [];
  for (let r = 0; r < a; r++)
    for (let k = 0; k < b; k++) {
      const left = c === 0 || k < c;
      const ghost = !left && (odejmij || (blad && r > 0));
      const x = k * s + (!left ? gap * s : 0);
      cells.push(
        <rect key={`${r}-${k}`} className="pm-cell" x={0} y={0} width={s - 3} height={s - 3} rx={Math.min(5, s * 0.18)}
          style={{ transform: `translate(${x0 + x + 1.5}px, ${y0 + r * s + 1.5}px)` }}
          fill={ghost ? "transparent" : c === 0 ? NEUTRAL : left ? C1 : C2}
          fillOpacity={ghost ? 0 : c === 0 ? 0.22 : 0.55}
          stroke={ghost ? (blad ? P.warn : P.dim) : c === 0 ? NEUTRAL : left ? C1 : C2}
          strokeOpacity={ghost ? 0.85 : 0.75} strokeWidth={1.4} strokeDasharray={ghost ? "3 3" : undefined} />,
      );
    }

  const setCut = (clientX: number, clientY: number) => {
    const p = svgPoint(svgRef.current, clientX, clientY);
    if (!p) return;
    const v = Math.max(1, Math.min(b - 1, Math.round((p.x - x0) / s)));
    if (v !== c) scene.setValue("ciecie", v);
  };
  const drag = {
    onPointerDown: (e: PointerEvent<SVGElement>) => {
      e.stopPropagation();
      dragging.current = true;
      (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
      setCut(e.clientX, e.clientY);
    },
    onPointerMove: (e: PointerEvent<SVGElement>) => {
      if (dragging.current) setCut(e.clientX, e.clientY);
    },
    onPointerUp: () => (dragging.current = false),
    onPointerCancel: () => (dragging.current = false),
  };

  const leftMid = x0 + (c * s) / 2;
  const rightMid = x0 + (c + gap) * s + (d * s) / 2;
  const fs = W < 560 ? 19 : 18;
  const narrowRight = d * s < 46;

  /* rachunek */
  let top1: string;
  let bottom1: string;
  let topColor: string = P.accent;
  if (c === 0) {
    top1 = `${a} · ${b} = ?`;
    bottom1 = "przeciągnij linię cięcia albo przesuń suwak";
  } else if (odejmij) {
    top1 = sklej ? `${a} · ${b} − ${a} · ${d} = ${a} · (${b} − ${d})` : `${a} · ${c} = ${a} · ${b} − ${a} · ${d}`;
    bottom1 = sklej ? `= ${a} · ${c} = ${a * c}` : `= ${a * b} − ${a * d} = ${a * c}`;
  } else if (blad) {
    top1 = `${a} · ${b} ≠ ${a} · ${c} + ${d} = ${a * c + d}`;
    bottom1 = `prawa część ma ${rzedow(a)}, nie jeden: ${a} · ${d} = ${a * d}`;
    topColor = P.warn;
  } else if (sklej) {
    top1 = rozsun ? `${a} · ${c} + ${a} · ${d} = ?` : `${a} · ${c} + ${a} · ${d} = ${a} · (${c} + ${d})`;
    bottom1 = rozsun ? `oba prostokąty mają ${rzedow(a)} – dosuń je do siebie` : `= ${a} · ${b} = ${a * b}`;
  } else {
    top1 = `${a} · ${b} = ${a} · (${c} + ${d}) = ${a} · ${c} + ${a} · ${d}`;
    bottom1 = `= ${a * c} + ${a * d} = ${a * b}`;
  }

  return (
    <>
      {/* wymiary: całość nad klamrą, części nad częściami */}
      {!rozsun && (
        <g>
          <path d={`M${x0} ${y0 - 44} v-6 H${x0 + b * s} v6`} fill="none" stroke={P.faint} strokeWidth={1.5} />
          <T x={x0 + (b * s) / 2} y={y0 - 58} fs={fs} fill={P.muted}>{String(b)}</T>
        </g>
      )}
      {c > 0 && (
        <g>
          <T x={leftMid} y={y0 - 16} fs={fs} fill={C1} weight={700}>{String(c)}</T>
          <T x={narrowRight ? rightMid + 4 : rightMid} y={y0 - 16} fs={fs} fill={odejmij ? P.dim : C2} weight={700} anchor={narrowRight ? "start" : "middle"}>
            {odejmij ? `− ${d}` : String(d)}
          </T>
        </g>
      )}
      <T x={x0 - 12} y={y0 + gh / 2 + 6} fs={fs} fill={P.muted} anchor="end">{String(a)}</T>

      <SvgPart id="lewa" anchor={c > 0 ? [leftMid, y0 + gh / 2] : [x0 + (b * s) / 2, y0 + gh / 2]}>
        <g>{cells.filter((_, i) => c === 0 || i % b < c)}</g>
      </SvgPart>
      <SvgPart id="prawa" anchor={c > 0 ? [rightMid, y0 + gh / 2] : undefined}>
        <g>{cells.filter((_, i) => c > 0 && i % b >= c)}</g>
      </SvgPart>

      {/* iloczyny części pod rysunkiem */}
      {c > 0 && (
        <g className="pm-fade" key={`${c}-${odejmij}-${blad}`}>
          <T x={leftMid} y={y0 + gh + 24} fs={fs} fill={C1} weight={700}>{String(a * c)}</T>
          <T x={narrowRight ? rightMid + 4 : rightMid} y={y0 + gh + 24} fs={fs} fill={odejmij ? P.dim : blad ? P.warn : C2} weight={700} anchor={narrowRight ? "start" : "middle"}>
            {odejmij ? `− ${a * d}` : blad ? `${a * d}, nie ${d}` : String(a * d)}
          </T>
        </g>
      )}

      {/* linia cięcia z uchwytem */}
      {!rozsun && (
        <SvgPart id="ciecie" anchor={[c > 0 ? xCut : x0 + (b * s) / 2, y0 - 44]}>
          {c > 0 && (
            <g {...drag} style={{ cursor: "ew-resize", touchAction: "none" }}>
              <rect x={xCut - 18} y={y0 - 30} width={36} height={gh + 36} fill="transparent" />
              <line x1={xCut} x2={xCut} y1={y0 - 30} y2={y0 + gh + 6} stroke={P.accent} strokeWidth={3} strokeDasharray="9 6" />
              <rect x={xCut - 13} y={y0 + gh / 2 - 17} width={26} height={34} rx={13} fill={P.panel} stroke={P.accent} strokeWidth={2} />
              <path d={`M${xCut - 6} ${y0 + gh / 2} l5 -6 v12 z M${xCut + 6} ${y0 + gh / 2} l-5 -6 v12 z`} fill={P.accent} />
            </g>
          )}
        </SvgPart>
      )}

      <Rachunek W={W} top={top1} bottom={bottom1} topColor={topColor} />
    </>
  );
}

/* ═════════════════════════ tryb: pokoje + słupek ═════════════════════════ */

/** Rozkład liczby na rzędy: 237 → [200, 30, 7] (od najwyższego), 406 → [400, 0, 6]. */
function rozklad(n: number): number[] {
  const s = String(n);
  return s.split("").map((ch, i) => Number(ch) * 10 ** (s.length - 1 - i));
}

function Pokoje({ W }: { W: number }) {
  const dz = String(useSceneValue("dzialanie", ""));
  const m = dz.match(/^(\d+)\s*[*x·]\s*(\d+)$/);
  const aIn = useSceneValue("a", 23);
  const bIn = useSceneValue("b", 14);
  const a = m ? Number(m[1]) : Math.max(1, Math.round(Number(aIn)));
  const b = m ? Number(m[2]) : Math.max(1, Math.round(Number(bIn)));
  const pa = rozklad(a);
  const pb = rozklad(b); // od najwyższego: [10, 4]
  const twoB = pb.length >= 2;
  const nA = pa.length;
  const maxEtap = twoB ? 4 : 2 + nA;
  const etap = Math.max(0, Math.min(maxEtap, Math.round(Number(useSceneValue("etap", maxEtap)))));
  const pulapka = !!useSceneValue("pulapka", false) && twoB && nA === 2;
  const grid = a <= 30 && b <= 20;
  const narrow = W < 640;

  /* ── słupek: wymiary ── */
  const prod = a * b;
  const rowsB = [...pb].reverse(); // od jedności: [4, 10]
  const partial = rowsB.map((v) => a * v); // [92, 230]
  const cols = Math.max(String(prod).length, String(a).length, String(b).length, ...partial.map((v) => String(v).length)) + 1.4;
  const sfs = narrow ? 25 : 30;
  const dw = sfs * 0.64;
  const colW = cols * dw;
  const SR = W - (narrow ? 18 : 34); // prawa krawędź słupka
  const SL = SR - colW;

  /* ── prostokąt ── */
  const L = 58;
  const RX = SL - (narrow ? 22 : 44);
  const top = 70;
  const availW = RX - L;
  const availH = H - 108 - top;
  let xs: number[]; // granice kolumn (piksele, od lewej), długość nA + 1
  let ys: number[]; // granice pasków (od góry), długość pb.length + 1
  let cell = 0;
  if (grid) {
    cell = Math.min(30, availW / a, availH / b);
    xs = [L];
    pa.forEach((v) => xs.push(xs[xs.length - 1]! + v * cell));
    ys = [top];
    pb.forEach((v) => ys.push(ys[ys.length - 1]! + v * cell));
  } else {
    const wA = pa.map((v) => Math.max(0.2, Math.sqrt(v / Math.max(...pa))));
    const wB = pb.map((v) => Math.max(0.34, Math.sqrt(v / Math.max(...pb))));
    const sA = wA.reduce((p, q) => p + q, 0);
    const sB = wB.reduce((p, q) => p + q, 0);
    const k = Math.min(availW / sA, (availH * 1.0) / sB, 200);
    xs = [L];
    wA.forEach((v) => xs.push(xs[xs.length - 1]! + v * k));
    ys = [top];
    // jeden pasek (mnożenie przez liczbę jednocyfrową): wyraźna wysokość, niezależna od szerokości
    wB.forEach((v) => ys.push(ys[ys.length - 1]! + (wB.length === 1 ? Math.min(availH * 0.62, 150) : v * k)));
  }
  const gW = xs[nA]! - L;
  const gH = ys[pb.length]! - top;

  /** czy pokój (i – pasek od góry, j – kolumna od lewej) jest już policzony */
  const cut = etap >= 1;
  const stripLit = (i: number) => {
    // i: indeks od góry; pasek jedności b = ostatni
    const fromOnes = pb.length - 1 - i;
    return twoB ? etap >= 2 + fromOnes : etap >= 2;
  };
  const roomLit = (i: number, j: number) => {
    if (twoB) return stripLit(i);
    const fromOnes = nA - 1 - j;
    return etap >= 2 + fromOnes;
  };
  const roomGhost = (i: number, j: number) => pulapka && i !== j;
  const stripColor = (i: number) => (pb.length - 1 - i === 0 ? C2 : C1);

  const rooms: ReactNode[] = [];
  pb.forEach((vb, i) =>
    pa.forEach((va, j) => {
      const x = xs[j]!;
      const y = ys[i]!;
      const w = xs[j + 1]! - x;
      const h = ys[i + 1]! - y;
      const lit = cut && roomLit(i, j);
      const ghost = roomGhost(i, j);
      const col = twoB ? stripColor(i) : !twoB && etap === 2 + (nA - 1 - j) ? P.accent : C1;
      const v = va * vb;
      const label = fmt(v);
      const lfs = Math.min(narrow ? 17 : 21, w / (label.length * 0.62 + 0.4), h * 0.55);
      rooms.push(
        <g key={`${i}-${j}`}>
          {grid ? (
            Array.from({ length: vb }, (_, r) =>
              Array.from({ length: va }, (_, c) => (
                <rect key={`${r}-${c}`} className="pm-cell" x={x + c * cell + 1} y={y + r * cell + 1} width={cell - 2} height={cell - 2} rx={Math.min(3, cell * 0.2)}
                  fill={ghost ? "transparent" : lit ? col : NEUTRAL} fillOpacity={ghost ? 0 : lit ? (j % 2 ? 0.42 : 0.6) : 0.15}
                  stroke={ghost ? P.warn : "none"} strokeOpacity={0.6} strokeDasharray="2 2" />
              )),
            )
          ) : (
            <rect className="pm-cell" x={x + 1.5} y={y + 1.5} width={Math.max(0, w - 3)} height={Math.max(0, h - 3)} rx={6}
              fill={ghost ? "transparent" : lit ? col : NEUTRAL} fillOpacity={ghost ? 0 : lit ? (j % 2 ? 0.38 : 0.55) : 0.13}
              stroke={ghost ? P.warn : lit ? col : NEUTRAL} strokeOpacity={0.7} strokeDasharray={ghost ? "5 4" : undefined} />
          )}
          {cut && (lit || ghost) && lfs >= 11 && (
            <T x={x + w / 2} y={y + h / 2 + lfs * 0.36} fs={lfs} weight={700} fill={ghost ? P.warn : P.text} className="pm-fade">
              {ghost ? "?" : label}
            </T>
          )}
        </g>,
      );
    }),
  );

  /* ── słupek: wiersze ── */
  const lines: { y: number; digits: string; color: string; sign?: string; dimLast?: number; key: string }[] = [];
  const carries: { col: number; d: number }[] = []; // col liczone od prawej (0 = jedności)
  let resultDigits = "";
  const yA = top + 30;
  const lh = sfs * 1.22;
  lines.push({ y: yA, digits: String(a), color: P.text, key: "a" });
  lines.push({ y: yA + lh, digits: String(b), color: P.text, sign: "·", key: "b" });
  const line1 = yA + lh + sfs * 0.42;
  let line2 = 0;
  if (twoB) {
    if (etap >= 2) lines.push({ y: line1 + lh, digits: String(partial[0]), color: C2, key: "p0" });
    if (etap >= 3)
      partial.slice(1).forEach((p, k) => lines.push({ y: line1 + lh * (2 + k), digits: String(p), color: C1, sign: k === partial.length - 2 ? "+" : undefined, dimLast: k + 1, key: `p${k + 1}` }));
    line2 = line1 + lh * partial.length + sfs * 0.42;
    if (etap >= 4) lines.push({ y: line2 + lh, digits: String(prod), color: P.accent, key: "sum" });
  } else {
    // mnożenie przez jednocyfrową: cyfry wyniku od prawej, przeniesienia nad kolumnami
    const da = String(a).split("").map(Number).reverse();
    let carry = 0;
    const done = Math.max(0, Math.min(nA, etap - 1));
    for (let k = 0; k < Math.min(done, nA); k++) {
      const p = da[k]! * b + carry;
      const last = k === nA - 1;
      resultDigits = (last ? String(p) : String(p % 10)) + resultDigits;
      carry = Math.floor(p / 10);
      if (!last && carry > 0) carries.push({ col: k + 1, d: carry });
    }
    if (resultDigits) lines.push({ y: line1 + lh, digits: resultDigits, color: etap >= maxEtap ? P.accent : P.text, key: "w" });
  }
  const digitX = (fromRight: number) => SR - dw / 2 - fromRight * dw;

  /* ── opis bieżącego etapu ── */
  let top1 = `${a} · ${b} = ?`;
  let bottom1 = "ile kratek ma cały prostokąt?";
  let topColor: string = P.accent;
  if (etap >= 1) {
    top1 = `${a} = ${pa.join(" + ")}${twoB ? `,   ${b} = ${pb.join(" + ")}` : ""}`;
    bottom1 = twoB ? `${pa.length * pb.length} pokoje: każda część ${a} razy każda część ${b}` : `mnożymy każdą część przez ${b} – od jedności`;
  }
  if (twoB && etap >= 2) {
    const idx = Math.min(etap - 2, partial.length - 1);
    const vb = rowsB[idx]!;
    top1 = `${vb} · ${a} = ${pa.map((v) => fmt(v * vb)).join(" + ")} = ${fmt(a * vb)}`;
    bottom1 = idx === 0 ? `dolny pasek = pierwszy wiersz słupka` : `górny pasek = drugi wiersz (przesunięty: to dziesiątki)`;
  }
  if (twoB && etap >= 4) {
    top1 = `${partial.map(fmt).join(" + ")} = ${fmt(prod)}`;
    bottom1 = nA === 2 ? `${pb.flatMap((vb) => pa.map((va) => fmt(va * vb))).join(" + ")} = ${fmt(prod)}` : "suma obu pasków to wynik mnożenia";
  }
  if (!twoB && etap >= 2) {
    const k = Math.min(etap - 2, nA - 1);
    const da = String(a).split("").map(Number).reverse();
    let carry = 0;
    for (let q = 0; q < k; q++) carry = Math.floor((da[q]! * b + carry) / 10);
    const nazwy = ["jedności", "dziesiątki", "setki", "tysiące"];
    const p = da[k]! * b + carry;
    const last = k === nA - 1;
    top1 = `${nazwy[k]}: ${da[k]} · ${b}${carry ? ` + ${carry}` : ""} = ${p}`;
    bottom1 = last ? `piszemy ${p}` : p >= 10 ? `piszemy ${p % 10}, ${Math.floor(p / 10)} w pamięci` : `piszemy ${p}`;
    if (etap >= maxEtap) {
      top1 = `${pa.map((v) => fmt(v * b)).reverse().join(" + ")} = ${fmt(prod)}`;
      bottom1 = `${a} · ${b} = ${fmt(prod)}`;
    }
  }
  if (pulapka) {
    top1 = `${pa[0]! * pb[0]!} + ${pa[1]! * pb[1]!} = ${pa[0]! * pb[0]! + pa[1]! * pb[1]!}  ✗`;
    bottom1 = `zniknęły dwa pokoje: ${pa[1]! * pb[0]!} i ${pa[0]! * pb[1]!}`;
    topColor = P.warn;
  }

  const fsDim = narrow ? 18 : 17;
  return (
    <>
      {/* wymiary części */}
      {cut ? (
        <g className="pm-fade">
          {pa.map((v, j) => (
            <T key={j} x={(xs[j]! + xs[j + 1]!) / 2} y={top - 12} fs={fsDim} fill={P.muted}>{String(v)}</T>
          ))}
          {pb.map((v, i) => (
            <T key={i} x={L - 10} y={(ys[i]! + ys[i + 1]!) / 2 + 6} fs={fsDim} anchor="end" fill={twoB ? stripColor(i) : P.muted} weight={twoB ? 700 : 500}>{String(v)}</T>
          ))}
        </g>
      ) : (
        <g>
          <T x={L + gW / 2} y={top - 12} fs={fsDim} fill={P.muted}>{String(a)}</T>
          <T x={L - 10} y={top + gH / 2 + 6} fs={fsDim} anchor="end" fill={P.muted}>{String(b)}</T>
        </g>
      )}

      <SvgPart id="pokoj" anchor={[xs[nA]! - 8, ys[pb.length]! - 8]}>
        <g>{rooms}</g>
      </SvgPart>

      {/* linie cięcia */}
      {cut && (
        <SvgPart id="ciecie" anchor={[xs[nA - 1]!, top - 30]}>
          <g className="pm-fade">
            {xs.slice(1, -1).map((x, j) => (
              <line key={`v${j}`} x1={x} x2={x} y1={top - 6} y2={top + gH + 6} stroke={P.accent} strokeWidth={2.5} strokeDasharray="8 5" />
            ))}
            {ys.slice(1, -1).map((y, i) => (
              <line key={`h${i}`} x1={L - 6} x2={L + gW + 6} y1={y} y2={y} stroke={P.accent} strokeWidth={2.5} strokeDasharray="8 5" />
            ))}
          </g>
        </SvgPart>
      )}
      {!grid && <T x={L + gW / 2} y={top + gH + 24} fs={15} fill={P.dim}>rysunek nie w skali</T>}

      {/* słupek */}
      <SvgPart id="slupek" anchor={[SL - 14, yA - sfs * 0.4]}>
        <g>
          <rect x={SL - 10} y={yA - sfs - 24} width={colW + 20} height={Math.max(line2, line1 + lh) + lh - yA + sfs + 14} fill="transparent" />
          {carries.map((cr) => (
            <T key={`c${cr.col}`} x={digitX(cr.col)} y={yA - sfs * 0.95} fs={sfs * 0.6} fill={P.accent} weight={700} className="pm-fade">{String(cr.d)}</T>
          ))}
          {lines.map((ln) => {
            const ds = ln.digits.split("");
            return (
              <g key={ln.key} className="pm-fade">
                {ln.sign && <T x={SL + dw * 0.35} y={ln.y} fs={sfs} fill={P.muted}>{ln.sign}</T>}
                {ds.map((ch, k) => {
                  const fromRight = ds.length - 1 - k;
                  const dimmed = ln.dimLast !== undefined && fromRight < ln.dimLast;
                  return (
                    <T key={k} x={digitX(fromRight)} y={ln.y} fs={sfs} fill={ln.color} weight={700} opacity={dimmed ? 0.4 : 1}>{ch}</T>
                  );
                })}
              </g>
            );
          })}
          <line x1={SL} x2={SR} y1={line1} y2={line1} stroke={P.line} strokeWidth={2} />
          {twoB && etap >= 3 && <line x1={SL} x2={SR} y1={line2} y2={line2} stroke={P.line} strokeWidth={2} className="pm-fade" />}
        </g>
      </SvgPart>

      <Rachunek W={W} top={top1} bottom={bottom1} topColor={topColor} />
    </>
  );
}

/* ═════════════════════════ tryb: dzielenie (prostokąt czytany wstecz) ═════════════════════════ */

function Dzielenie({ W }: { W: number }) {
  const d = Math.max(0, Math.min(120, Math.round(Number(useSceneValue("dzielna", 12)))));
  const r = Math.max(1, Math.min(12, Math.round(Number(useSceneValue("dzielnik", 3)))));
  const n = Math.max(0, Math.min(d, Math.round(Number(useSceneValue("wypelnij", d)))));
  const p = Math.max(0, Math.min(d, Math.round(Number(useSceneValue("rozbicie", 0)))));
  const rodzina = !!useSceneValue("rodzina", false);
  const q = Math.ceil(d / r);
  const qf = Math.floor(d / r);
  const rem = d - qf * r;
  const top = 72;
  const s = Math.min(40, (W - 200) / Math.max(q, 1), (H - 118 - top) / r);
  const x0 = (W - q * s) / 2 + 10;
  const fullCols = Math.floor(n / r);
  const done = n === d;
  const fs = W < 560 ? 19 : 18;

  const cells: ReactNode[] = [];
  for (let j = 0; j < n; j++) {
    const col = Math.floor(j / r);
    const row = j % r;
    const latest = col === Math.floor((n - 1) / r) && !done;
    const second = p > 0 && j >= p;
    cells.push(
      <rect key={j} x={x0 + col * s + 1.5} y={top + row * s + 1.5} width={s - 3} height={s - 3} rx={Math.min(5, s * 0.18)}
        className="pm-cell pm-fade" fill={latest ? P.accent : second ? C2 : C1} fillOpacity={latest ? 0.7 : 0.55} />,
    );
  }

  let top1: string;
  let bottom1: string;
  if (done && rem > 0) {
    top1 = `${d} : ${r} = ${qf} r. ${rem}`;
    bottom1 = `${rzedow(r)} po ${qf} i jeszcze ${rem} – ostatnia kolumna niepełna`;
  } else if (rodzina && done) {
    top1 = `${r} · ${q} = ${d},   ${q} · ${r} = ${d}`;
    bottom1 = `${d} : ${r} = ${q},   ${d} : ${q} = ${r}`;
  } else if (p > 0) {
    const q1 = p / r;
    top1 = n >= p ? `${d} : ${r} = ${p} : ${r} + ${d - p} : ${r}` : `${d} = ${p} + ${d - p}`;
    bottom1 = done ? `= ${q1} + ${(d - p) / r} = ${q}` : n >= p ? `${p} : ${r} = ${q1} – i układamy dalej` : `najpierw ${p}: na razie po ${fullCols} w każdym rzędzie`;
  } else {
    top1 = done ? `${d} : ${r} = ${q}` : `${d} : ${r} = ?`;
    bottom1 = done ? `bo ${r} · ${q} = ${d}` : `ułożono ${n} z ${d} – po ${fullCols} w każdym rzędzie`;
  }

  return (
    <>
      <T x={x0 - 12} y={top + (r * s) / 2 + 6} fs={fs} fill={P.muted} anchor="end">{rzedow(r)}</T>
      <SvgPart id="iloraz" anchor={[x0 + q * s + 20, top - 20]}>
        <T x={x0 + (q * s) / 2} y={top - 14} fs={fs} fill={done ? P.accent : P.muted} weight={done ? 700 : 500}>
          {done ? (rem ? `po ${qf} w rzędzie + ${rem}` : `po ${q} w rzędzie`) : "ile w rzędzie?"}
        </T>
      </SvgPart>
      <SvgPart id="rzad" anchor={[x0 - 14, top + s / 2]}>
        <rect x={x0 - 3} y={top - 1} width={Math.max(fullCols, 1) * s + 6} height={s + 2} rx={8} fill="transparent" stroke={P.accent} strokeOpacity={done ? 0.9 : 0} strokeWidth={2} />
      </SvgPart>
      <SvgPart id="kolumna" anchor={[x0 + s / 2, top + r * s + 16]}>
        <g>{cells}</g>
      </SvgPart>
      <T x={x0 + (q * s) / 2} y={top + r * s + 28} fs={fs - 1} fill={P.dim}>
        {done ? `${d} kratek` : `zostało do ułożenia: ${d - n}`}
      </T>
      <Rachunek W={W} top={top1} bottom={bottom1} />
    </>
  );
}

/* ═════════════════════════ scena ═════════════════════════ */

export default function ProstokatMnozenia() {
  const tryb = String(useSceneValue("tryb", "grupy"));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 460, 900);
  const opis: Record<string, string> = {
    grupy: "Prostokąt z kratek: rzędy po tyle samo kratek",
    polowienie: "Prostokąt przecięty na pół i doklejony z boku",
    ciecie: "Prostokąt rozcięty na dwie części",
    pokoje: "Prostokąt pocięty na pokoje i mnożenie w słupku",
    dzielenie: "Kratki układane w równe rzędy – dzielenie",
  };
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={opis[tryb] ?? opis.grupy}>
      <style>{STYLE}</style>
      {tryb === "polowienie" ? (
        <Polowienie W={W} />
      ) : tryb === "ciecie" ? (
        <Ciecie W={W} svgRef={svgRef} />
      ) : tryb === "pokoje" ? (
        <Pokoje W={W} />
      ) : tryb === "dzielenie" ? (
        <Dzielenie W={W} />
      ) : (
        <Grupy W={W} />
      )}
    </SvgStage>
  );
}
