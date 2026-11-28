/**
 * Potrójna lupa tysięcznych (SVG).
 *
 * Trzy osie jedna pod drugą. Górna: jedność podzielona na 10 części (dziesiąte). Lupa bierze tę dziesiątą,
 * w której leży punkt, i rozciąga ją na całą szerokość – to druga oś (setne). Druga lupa robi to samo
 * z setną – trzecia oś (tysięczne). Punkt można przeciągać na każdej osi; pod osią widać, ile dziesiątych,
 * setnych i tysięcznych ma liczba (np. 0,5 = 5 dziesiątych = 50 setnych = 500 tysięcznych).
 * Tryb porównania: druga liczba (fioletowa) – jej położenie na osiach rozstrzyga, która jest większa.
 * Tryb zaokrąglania: na osi wybranego rzędu widać dwóch sąsiadów, połowę odcinka i strzałkę do bliższego.
 *
 * Elementy (id → YAML `parts`): punkt, os-dziesiatych, os-setnych, os-tysiecznych, lupa, porownanie,
 * sasiad, polowa, odczyt.
 * Stan: t (część po przecinku w tysięcznych, 0–999), cale (część całkowita, domyślnie 0),
 * poziom (1–3: ile osi widać), b (druga liczba w tysięcznych albo −1 = brak),
 * do (0 = bez zaokrąglania, 1 = do całości, 2 = do dziesiątych, 3 = do setnych), jedn (np. "zł" w odczycie).
 */
import { useRef, type PointerEvent } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, svgPoint, useElementSize, viewWidth } from "./plansza";

const H = 470;
const LY = [132, 262, 392]; // wysokości trzech osi
const SPAN = [1000, 100, 10]; // długość odcinka osi w tysięcznych
const ROW_ID = ["os-dziesiatych", "os-setnych", "os-tysiecznych"] as const;

/** Liczba w tysięcznych → zapis z przecinkiem i dokładnie `dec` cyframi po przecinku. */
function zapis(T: number, dec: number): string {
  const v = T / 1000;
  return v.toFixed(dec).replace(".", ",");
}
/** Najkrótszy zapis (bez zer na końcu). */
function krotko(T: number): string {
  let s = (T / 1000).toFixed(3);
  s = s.replace(/0+$/, "").replace(/\.$/, "");
  return s.replace(".", ",");
}

/** Odmiana: 1 dziesiąta, 2–4 dziesiąte, 5+ dziesiątych (12–14 → dziesiątych). */
function odm(n: number, f: [string, string, string]): string {
  if (n === 1) return f[0];
  const d = n % 10;
  const dd = n % 100;
  if (d >= 2 && d <= 4 && !(dd >= 12 && dd <= 14)) return f[1];
  return f[2];
}
const NAZWY: [string, string, string][] = [
  ["dziesiąta", "dziesiąte", "dziesiątych"],
  ["setna", "setne", "setnych"],
  ["tysięczna", "tysięczne", "tysięcznych"],
];

export default function LupaTysiecznych() {
  const scene = useScene();
  const cale = Math.max(0, Math.round(Number(useSceneValue("cale", 0)) || 0));
  const t = Math.min(999, Math.max(0, Math.round(Number(useSceneValue("t", 375)) || 0)));
  const bRaw = Math.round(Number(useSceneValue("b", -1)));
  const b = Number.isFinite(bRaw) && bRaw >= 0 ? Math.min(1000, bRaw) : -1;
  const doRz = Math.min(3, Math.max(0, Math.round(Number(useSceneValue("do", 0)) || 0)));
  const poziom = Math.max(Math.min(3, Math.max(1, Math.round(Number(useSceneValue("poziom", 3)) || 1))), doRz);
  const jedn = String(useSceneValue("jedn", "") ?? "");
  const jS = jedn ? ` ${jedn}` : "";
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 960);
  const narrow = W < 620;
  const xL = narrow ? 26 : 56;
  const xR = W - xL;
  const len = xR - xL;
  const sel = scene.active ?? scene.focus;
  const dim = (id: string) => (sel && sel !== id ? 0.3 : 1);

  const base = cale * 1000;
  const T = base + t; // cała liczba w tysięcznych
  const B = b >= 0 ? base + b : -1;
  // początki odcinków na kolejnych osiach (w tysięcznych)
  const starts = [base, base + Math.floor(t / 100) * 100, base + Math.floor(t / 10) * 10];
  const X = (row: number, v: number) => xL + ((v - starts[row]!) / SPAN[row]!) * len;

  /* ── przeciąganie ── */
  const drag = useRef<{ row: number; start: number } | null>(null);
  const setFrom = (clientX: number, clientY: number) => {
    const d = drag.current;
    const p = svgPoint(svgRef.current, clientX, clientY);
    if (!d || !p) return;
    const raw = d.start + ((p.x - xL) / len) * SPAN[d.row]!;
    const snap = d.row === 0 ? 10 : 1; // na górnej osi co 0,01, niżej co 0,001
    const v = Math.round(raw / snap) * snap;
    const nt = Math.min(999, Math.max(0, Math.min(d.start + SPAN[d.row]!, Math.max(d.start, v)) - base));
    if (nt !== t) scene.setValue("t", nt);
  };
  const dragProps = (row: number) => ({
    onPointerDown: (e: PointerEvent<SVGElement>) => {
      drag.current = { row, start: starts[row]! };
      (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
      setFrom(e.clientX, e.clientY);
    },
    onPointerMove: (e: PointerEvent<SVGElement>) => {
      if (drag.current) setFrom(e.clientX, e.clientY);
    },
    onPointerUp: () => {
      drag.current = null;
    },
    onPointerCancel: () => {
      drag.current = null;
    },
  });

  /* ── zaokrąglanie ── */
  const rRow = doRz - 1; // oś, na której szukamy sąsiadów
  let lo = 0,
    hi = 0,
    near = 0,
    half = 0;
  if (doRz > 0) {
    lo = starts[rRow]!;
    hi = lo + SPAN[rRow]!;
    half = lo + SPAN[rRow]! / 2;
    near = T >= half ? hi : lo;
  }
  const decR = doRz - 1; // ile cyfr po przecinku ma wynik zaokrąglenia
  const zaokr = doRz > 0 ? zapis(near, decR) : "";

  /* ── odczyt na górze ── */
  const dz = Math.floor(t / 100);
  const st = Math.floor(t / 10) % 10;
  const ty = t % 10;
  let glowny = krotko(T) + jS;
  let pod = "";
  if (doRz > 0) {
    glowny = `${krotko(T)}${jS} ≈ ${zaokr}${jS}`;
    const nazwa = ["", "do całości", "do części dziesiątych", "do części setnych"][doRz];
    pod = `${nazwa}: bliżej ${zapis(lo, decR)} czy ${zapis(hi, decR)}? Połowa to ${zapis(half, decR + 1)}`;
  } else if (B >= 0) {
    const znak = T < B ? "<" : T > B ? ">" : "=";
    glowny = `${krotko(T)} ${znak} ${krotko(B)}`;
    pod = `wyrównaj zerami: ${zapis(T, 3)} ${znak} ${zapis(B, 3)}${narrow ? "" : `, czyli ${t} ${znak} ${b} tysięcznych`}`;
  } else {
    const czesci: string[] = [];
    if (cale > 0) czesci.push(`${cale}`);
    czesci.push(`${dz} ${odm(dz, NAZWY[0]!)}`, `${st} ${odm(st, NAZWY[1]!)}`, `${ty} ${odm(ty, NAZWY[2]!)}`);
    pod = czesci.join(" + ");
  }

  /* ── podpisy pod osiami: ile dziesiątych / setnych / tysięcznych ── */
  const opisOsi = (row: number) => {
    if (doRz - 1 === row) return `${zapis(lo, decR)} czy ${zapis(hi, decR)}? Bliżej jest ${zaokr}`;
    const n = row === 0 ? dz : row === 1 ? Math.floor(t / 10) : t;
    const reszta = row === 0 ? t % 100 : row === 1 ? t % 10 : 0;
    const pre = cale > 0 ? `${cale} ${cale === 1 ? "cała" : cale < 5 ? "całe" : "całych"} i ` : "";
    return `${pre}${n} ${odm(n, NAZWY[row]!)}${reszta ? " i jeszcze trochę" : ""}`;
  };

  const fsTick = narrow ? 15 : 15;
  const rows = [0, 1, 2].slice(0, poziom);

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Oś liczbowa z lupami: ${glowny}`}>
      {/* odczyt */}
      <SvgPart id="odczyt" anchor={[W / 2 + (narrow ? 90 : 140), 30]}>
        <text x={W / 2} y={40} textAnchor="middle" fontSize={narrow ? 26 : 32} fontWeight={700} fill={P.accent} fontFamily={FONT}>
          {glowny}
        </text>
        <text x={W / 2} y={68} textAnchor="middle" fontSize={narrow ? 15 : 16} fill={P.muted} fontFamily={FONT}>
          {pod}
        </text>
      </SvgPart>

      {/* lupy: lejki od zaznaczonego odcinka do następnej osi */}
      <SvgPart id="lupa" anchor={[X(0, starts[1]! + 50), LY[0]! + 52]}>
        {rows.slice(1).map((row) => {
          const up = row - 1;
          const a0 = X(up, starts[row]!);
          const a1 = X(up, starts[row]! + SPAN[row]!);
          const y0 = LY[up]! + 34;
          const y1 = LY[row]! - 62;
          return (
            <g key={row} opacity={dim("lupa")} pointerEvents="none">
              <line x1={a0} x2={a1} y1={LY[up]!} y2={LY[up]!} stroke={P.x} strokeWidth={7} strokeLinecap="round" opacity={0.85} />
              <path d={`M${a0},${y0} L${a1},${y0} L${xR},${y1} L${xL},${y1} Z`} fill={P.x} fillOpacity={0.07} stroke={P.x} strokeOpacity={0.35} strokeWidth={1.5} />
              <text x={W / 2} y={(y0 + y1) / 2 + 5} textAnchor="middle" fontSize={narrow ? 12 : 13} fill={P.x} fontFamily={FONT}>
                lupa × 10
              </text>
            </g>
          );
        })}
      </SvgPart>

      {/* osie */}
      {rows.map((row) => {
        const y = LY[row]!;
        const unit = SPAN[row]! / 10;
        const dec = row + 1;
        const ticks = Array.from({ length: 11 }, (_, i) => starts[row]! + i * unit);
        const labelEvery = narrow && row > 0 ? 5 : narrow && len / 10 < 34 ? 2 : 1;
        const isR = doRz - 1 === row;
        return (
          <SvgPart key={row} id={ROW_ID[row]!} anchor={[xL - 2, y - 26]}>
            <g opacity={dim(ROW_ID[row]!)}>
              <rect x={xL - 16} y={y - 30} width={len + 32} height={58} fill="transparent" style={{ cursor: "ew-resize", touchAction: "none" }} {...dragProps(row)} />
              <line x1={xL} x2={xR} y1={y} y2={y} stroke={P.line} strokeWidth={2.5} pointerEvents="none" />
              {ticks.map((v, i) => {
                const big = i === 0 || i === 10;
                const mid = i === 5;
                const showL = i % labelEvery === 0;
                const isHalf = isR && v === half;
                const isB = B >= 0 && v === B;
                return (
                  <g key={i} pointerEvents="none">
                    <line x1={X(row, v)} x2={X(row, v)} y1={y - (big ? 12 : mid ? 9 : 6)} y2={y + (big ? 12 : mid ? 9 : 6)} stroke={P.line} strokeWidth={big ? 2.5 : 1.5} />
                    {showL && (
                      <text x={X(row, v)} y={y + 30} textAnchor="middle" fontSize={fsTick} fontWeight={big || isHalf || isB ? 700 : 400} fill={isB ? P.y : big ? P.text : P.muted} fontFamily={FONT}>
                        {zapis(v, dec)}
                      </text>
                    )}
                  </g>
                );
              })}
              <text x={xL} y={y - 44} fontSize={16} fill={isR ? P.accent : P.text} fontFamily={FONT} pointerEvents="none">
                {opisOsi(row)}
              </text>
            </g>
          </SvgPart>
        );
      })}

      {/* zaokrąglanie: połowa i bliższy sąsiad */}
      <SvgPart id="polowa" anchor={[X(Math.max(0, rRow), half) + 18, (LY[Math.max(0, rRow)] ?? 0) + 52]}>
        {doRz > 0 && (
          <g opacity={dim("polowa")} pointerEvents="none">
            <line x1={X(rRow, half)} x2={X(rRow, half)} y1={LY[rRow]! - 26} y2={LY[rRow]! + 14} stroke={P.muted} strokeWidth={2} strokeDasharray="4 4" />
          </g>
        )}
      </SvgPart>
      <SvgPart id="sasiad" anchor={[X(Math.max(0, rRow), near) + (near === hi ? -20 : 20), (LY[Math.max(0, rRow)] ?? 0) - 24]}>
        {doRz > 0 &&
          (() => {
            const y = LY[rRow]!;
            const px = X(rRow, T);
            const nx = X(rRow, near);
            const top = y - 30;
            return (
              <g opacity={dim("sasiad")} pointerEvents="none">
                <circle cx={nx} cy={y} r={11} fill="none" stroke={P.accent} strokeWidth={3} />
                {Math.abs(px - nx) > 14 && (
                  <>
                    <path d={`M${px},${y - 12} Q${(px + nx) / 2},${top} ${nx + (px > nx ? 9 : -9)},${y - 12}`} fill="none" stroke={P.accent} strokeWidth={2.5} />
                    <path d={`M${nx + (px > nx ? 9 : -9)},${y - 12} l${px > nx ? 9 : -9},-6 l${px > nx ? -1 : 1},9 Z`} fill={P.accent} />
                  </>
                )}
              </g>
            );
          })()}
      </SvgPart>

      {/* druga liczba (porównanie) */}
      <SvgPart id="porownanie" anchor={[X(0, B >= 0 ? B : base) + 16, LY[0]! + 22]}>
        {B >= 0 &&
          rows.map((row) => {
            const y = LY[row]!;
            const inside = B >= starts[row]! && B <= starts[row]! + SPAN[row]!;
            if (!inside) {
              const right = B > starts[row]!;
              const ex = right ? xR + (narrow ? 4 : 10) : xL - (narrow ? 4 : 10);
              return (
                <g key={row} opacity={dim("porownanie")} pointerEvents="none">
                  <path d={right ? `M${ex - 8},${y - 8} L${ex + 4},${y} L${ex - 8},${y + 8} Z` : `M${ex + 8},${y - 8} L${ex - 4},${y} L${ex + 8},${y + 8} Z`} fill={P.y} />
                  <text x={right ? xR : xL} y={y - 16} textAnchor={right ? "end" : "start"} fontSize={15} fontWeight={700} fill={P.y} fontFamily={FONT}>
                    {right ? `${krotko(B)} dalej →` : `← ${krotko(B)} dalej`}
                  </text>
                </g>
              );
            }
            const bx = X(row, B);
            return (
              <g key={row} opacity={dim("porownanie")} pointerEvents="none">
                <path d={`M${bx},${y - 3} l-8,-14 h16 Z`} fill={P.y} stroke="#0b0a17" strokeWidth={1.5} />
                {B % (SPAN[row]! / 10) !== 0 && (
                  <text x={bx} y={y + 50} textAnchor="middle" fontSize={15} fontWeight={700} fill={P.y} fontFamily={FONT}>
                    {zapis(B, 3)}
                  </text>
                )}
              </g>
            );
          })}
      </SvgPart>

      {/* punkt na każdej osi */}
      <SvgPart id="punkt" anchor={[X(0, T) + 18, LY[0]! - 20]}>
        {rows.map((row) => {
          const y = LY[row]!;
          const px = X(row, T);
          const showBubble = !(doRz - 1 === row);
          return (
            <g key={row} opacity={dim("punkt")} style={{ cursor: "ew-resize", touchAction: "none" }} {...dragProps(row)}>
              <circle cx={px} cy={y} r={16} fill="transparent" />
              <circle cx={px} cy={y} r={8.5} fill={P.accent} stroke="#0b0a17" strokeWidth={2.5} />
              {showBubble && (
                <text x={Math.min(xR - 10, Math.max(xL + 10, px))} y={y - 16} textAnchor="middle" fontSize={16} fontWeight={700} fill={P.accent} fontFamily={FONT} pointerEvents="none">
                  {T % (SPAN[row]! / 10) === 0 ? zapis(T, row + 1) : krotko(T)}
                </text>
              )}
            </g>
          );
        })}
      </SvgPart>
    </SvgStage>
  );
}
