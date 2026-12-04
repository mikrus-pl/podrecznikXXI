/**
 * Wspólne klocki scen zespołu F7 o zjawiskach cieplnych (SVG, BEZ three.js – plik pomocniczy, nie scena):
 * `konwekcja-prady`, `konwekcja-w-pokoju`, `parowanie-wrzenie-sublimacja`, `przemiany-stanow-skupienia`,
 * `rownowaga-termiczna`, `praca-i-cieplo`. zespół: F7
 *
 * Wspólny język tych scen (zgodny z `krzywa-grzania` i `temperatura-i-energia-wewnetrzna`):
 *   cząsteczka wody – niebieskie kółko z ciemnym obrysem (`Czast`),
 *   ciepło, ogrzana porcja, „pobiera ciepło” – pomarańczowy (`F.hot`); chłód, „oddaje ciepło” – jasnoniebieski (`F.cold`),
 *   to, o czym mowa w kroku – akcent portalu.
 *
 * - `usePlansza` – plansza o stałej wysokości 460 j. i szerokości dopasowanej do proporcji płótna; wielkości napisów
 *   dobrane tak, żeby na telefonie miały co najmniej ok. 13 px,
 * - `useOdtwarzanie` – przełącznik „odtwarzaj” przesuwający suwak czasu (z `krzywa-grzania-wspolne`), który przy
 *   ograniczeniu ruchu od razu ustawia stan końcowy,
 * - `Zlewka`, `Trojnog`, `Palnik`, `Plomien`, `Termometr` – sprzęt laboratoryjny rysowany tak samo w każdej scenie,
 * - `Czast`, `kolorT`, `odcinkami`, `Pasek`.
 */
import { useEffect, useRef, type ReactNode } from "react";
import { useScene } from "../kit";
import { F, FONT, clamp, useElementSize, viewWidth } from "./svg-wspolne";
import { mixHex, useAutoplayValue } from "./krzywa-grzania-wspolne";

export const H_PL = 460;

/** Plansza sceny: szerokość viewBox z proporcji płótna, napisy co najmniej ok. 13 px na ekranie. */
export function usePlansza(minW = 430, maxW = 640) {
  const [ref, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H_PL, minW, maxW, 520);
  const skala = size.w && size.h ? Math.min(size.w / W, size.h / H_PL) : 1;
  const fs = Math.round(clamp(13.8 / skala, 15, 21) * 2) / 2;
  const fsS = Math.round(clamp(13.2 / skala, 13.5, 20) * 2) / 2;
  return { ref, W, H: H_PL, skala, fs, fsS, waski: W < 500 };
}

/**
 * Odtwarzanie suwakiem: przełącznik `odtwarzaj` zwiększa wartość `key` aż do `max`, potem sam się wyłącza.
 * Przy ograniczeniu ruchu (`scene.motion === 0`) włączenie od razu ustawia stan końcowy.
 */
export function useOdtwarzanie(key: string, value: number, opts: { min: number; max: number; inc: number; ms: number }): boolean {
  const scene = useScene();
  const ruch = scene.motion > 0;
  const gra = useAutoplayValue(ruch ? "odtwarzaj" : "odtwarzaj-wstrzymane", key, value, opts);
  const chce = !!scene.state.odtwarzaj;
  const setValue = useRef(scene.setValue);
  setValue.current = scene.setValue;
  const max = opts.max;
  useEffect(() => {
    if (ruch || !chce) return;
    setValue.current(key, max);
    setValue.current("odtwarzaj", false);
  }, [ruch, chce, key, max]);
  return gra;
}

/** środek skali barw temperatury – jasny, ciepłobiały (prosta mieszanka błękitu z pomarańczem daje brudny szarobeż) */
const SRODEK_T = "#ece3c6";

/** Barwa od chłodnej (0) przez jasną (0,5) do ciepłej (1). */
export const kolorT = (x: number) => (x <= 0.5 ? mixHex(F.cold, SRODEK_T, x * 2) : mixHex(SRODEK_T, F.hot, (x - 0.5) * 2));

/**
 * Barwa porcji płynu według nadwyżki temperatury nad otoczeniem `e`: 1 – dużo cieplejsza (pomarańczowa),
 * 0 – jak otoczenie (jasnoniebieska), poniżej zera – chłodniejsza (ciemniejszy niebieski).
 */
export const barwaPorcji = (e: number) => (e >= 0 ? kolorT(e) : mixHex(F.cold, F.minus, -e / 0.3));

/** Funkcja odcinkami liniowa zadana punktami [x, y] (x rosnące). */
export function odcinkami(x: number, pts: readonly (readonly [number, number])[]): number {
  if (x <= pts[0]![0]) return pts[0]![1];
  for (let i = 1; i < pts.length; i++) {
    const [x1, y1] = pts[i]!;
    if (x <= x1) {
      const [x0, y0] = pts[i - 1]!;
      return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0 || 1);
    }
  }
  return pts[pts.length - 1]![1];
}

/** Cząsteczka wody – ten sam wygląd co w oknie cząsteczek sceny `krzywa-grzania`. */
export function Czast({ x, y, r = 8, fill = F.minus, op = 0.9 }: { x: number; y: number; r?: number; fill?: string; op?: number }) {
  return <circle cx={x} cy={y} r={r} fill={fill} fillOpacity={op} stroke={F.ink} strokeWidth={1.5} pointerEvents="none" />;
}

/** Zlewka: szkło z dzióbkiem i podziałką, woda do poziomu `yWody`. `children` rysowane są w wodzie, pod szkłem. */
export function Zlewka({
  x,
  y,
  w,
  h,
  yWody,
  barwa = F.minus,
  op = 0.16,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  yWody: number;
  barwa?: string;
  op?: number;
  children?: ReactNode;
}) {
  const r = 14;
  const yB = y + h;
  return (
    <g>
      <path
        d={`M${x + 2},${yWody} L${x + 2},${yB - r} Q${x + 2},${yB - 2} ${x + r},${yB - 2} L${x + w - r},${yB - 2} Q${x + w - 2},${yB - 2} ${x + w - 2},${yB - r} L${x + w - 2},${yWody} Z`}
        fill={barwa}
        fillOpacity={op}
      />
      {children}
      <line x1={x + 3} y1={yWody} x2={x + w - 3} y2={yWody} stroke={F.cold} strokeOpacity={0.75} strokeWidth={1.6} pointerEvents="none" />
      <g pointerEvents="none" stroke={F.metal} strokeOpacity={0.4} strokeWidth={1.4}>
        {[0.3, 0.5, 0.7].map((k) => (
          <line key={k} x1={x + w - 16} x2={x + w - 5} y1={yB - h * k} y2={yB - h * k} />
        ))}
      </g>
      <path
        d={`M${x - 9},${y - 4} Q${x - 1},${y - 1} ${x},${y + 9} L${x},${yB - r} Q${x},${yB} ${x + r},${yB} L${x + w - r},${yB} Q${x + w},${yB} ${x + w},${yB - r} L${x + w},${y + 6} Q${x + w},${y} ${x + w + 4},${y - 3}`}
        fill="none"
        stroke={F.metal}
        strokeOpacity={0.8}
        strokeWidth={2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

/** Trójnóg z siatką: siatka na wysokości `y`, nogi do `yDna`. */
export function Trojnog({ x0, x1, y, yDna }: { x0: number; x1: number; y: number; yDna: number }) {
  return (
    <g pointerEvents="none">
      <line x1={x0 - 6} y1={y + 3} x2={x1 + 6} y2={y + 3} stroke={F.metal} strokeOpacity={0.55} strokeWidth={5} strokeDasharray="3 2.5" />
      <line x1={x0 - 10} y1={y + 8} x2={x1 + 10} y2={y + 8} stroke={F.dim} strokeWidth={3} strokeLinecap="round" />
      <line x1={x0 - 2} y1={y + 9} x2={x0 - 16} y2={yDna} stroke={F.dim} strokeWidth={3.5} strokeLinecap="round" />
      <line x1={x1 + 2} y1={y + 9} x2={x1 + 16} y2={yDna} stroke={F.dim} strokeWidth={3.5} strokeLinecap="round" />
    </g>
  );
}

/** Płomień w kształcie łezki; (x, y) – nasada. */
export function Plomien({ x, y, h = 60, w = 13 }: { x: number; y: number; h?: number; w?: number }) {
  const lza = (hh: number, ww: number) =>
    `M${x},${y} C${x - ww * 1.25},${y - hh * 0.2} ${x - ww * 0.8},${y - hh * 0.62} ${x},${y - hh} C${x + ww * 0.8},${y - hh * 0.62} ${x + ww * 1.25},${y - hh * 0.2} ${x},${y} Z`;
  return (
    <g pointerEvents="none">
      <path d={lza(h, w)} fill={F.hot} fillOpacity={0.92} />
      <path d={lza(h * 0.55, w * 0.55)} fill={F.light} fillOpacity={0.95} />
    </g>
  );
}

/** Palnik spirytusowy stojący na `yDna`; płomień sięga do `yDna - wys`. */
export function Palnik({ x, yDna, zapalony, wys = 128 }: { x: number; yDna: number; zapalony: boolean; wys?: number }) {
  const bw = 38;
  const bh = 44;
  const yT = yDna - bh;
  const yKnot = yT - 20;
  return (
    <g>
      <path
        d={`M${x - bw + 6},${yDna} Q${x - bw - 6},${yDna - 4} ${x - bw},${yDna - bh * 0.45} Q${x - bw + 4},${yT + 2} ${x - 13},${yT} L${x + 13},${yT} Q${x + bw - 4},${yT + 2} ${x + bw},${yDna - bh * 0.45} Q${x + bw + 6},${yDna - 4} ${x + bw - 6},${yDna} Z`}
        fill={F.minus}
        fillOpacity={0.1}
        stroke={F.metal}
        strokeOpacity={0.75}
        strokeWidth={2.2}
      />
      <path
        d={`M${x - bw + 3},${yDna - bh * 0.42} Q${x - bw - 3},${yDna - 5} ${x - bw + 7},${yDna - 3} L${x + bw - 7},${yDna - 3} Q${x + bw + 3},${yDna - 5} ${x + bw - 3},${yDna - bh * 0.42} Z`}
        fill={F.violet}
        fillOpacity={0.22}
        pointerEvents="none"
      />
      <rect x={x - 12} y={yT - 12} width={24} height={13} rx={3} fill={F.metal} fillOpacity={0.75} />
      <rect x={x - 3.5} y={yKnot} width={7} height={9} rx={1.5} fill="#e9e4d2" />
      {zapalony && <Plomien x={x} y={yKnot + 2} h={wys - bh - 18} />}
    </g>
  );
}

/** Termometr laboratoryjny: zbiorniczek w (x, yDol), rurka do yGora; `frac` – wysokość słupka 0…1. */
export function Termometr({ x, yGora, yDol, frac, kolor = F.plus }: { x: number; yGora: number; yDol: number; frac: number; kolor?: string }) {
  const f = clamp(frac, 0, 1);
  const y0 = yDol - 8;
  const yS = y0 - (y0 - yGora - 6) * f;
  return (
    <g pointerEvents="none">
      <rect x={x - 4.5} y={yGora} width={9} height={yDol - yGora} rx={4.5} fill={F.ink} fillOpacity={0.6} stroke={F.metal} strokeOpacity={0.8} strokeWidth={1.6} />
      <circle cx={x} cy={yDol} r={7.5} fill={kolor} stroke={F.metal} strokeOpacity={0.8} strokeWidth={1.6} />
      <line x1={x} y1={yDol - 4} x2={x} y2={yS} stroke={kolor} strokeWidth={4} strokeLinecap="round" />
      {[0.25, 0.5, 0.75].map((k) => (
        <line key={k} x1={x + 5} x2={x + 10} y1={y0 - (y0 - yGora - 6) * k} y2={y0 - (y0 - yGora - 6) * k} stroke={F.metal} strokeOpacity={0.6} strokeWidth={1.2} />
      ))}
    </g>
  );
}

/** Poziomy pasek wskaźnika (0…1) z opcjonalną kreską odniesienia. */
export function Pasek({ x, y, w, frac, kolor, znak, h = 14 }: { x: number; y: number; w: number; frac: number; kolor: string; znak?: number; h?: number }) {
  const f = clamp(frac, 0, 1);
  return (
    <g pointerEvents="none">
      <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={F.text} fillOpacity={0.07} />
      {f > 0 && <rect x={x} y={y} width={Math.max(h, w * f)} height={h} rx={h / 2} fill={kolor} />}
      {znak !== undefined && <line x1={x + w * znak} y1={y - 4} x2={x + w * znak} y2={y + h + 4} stroke={F.text} strokeOpacity={0.7} strokeWidth={1.6} strokeDasharray="3 2" />}
    </g>
  );
}

/** Napis wielowierszowy wyśrodkowany albo wyrównany (bez przechwytywania kliknięć). */
export function Wiersze({
  x,
  y,
  linie,
  fs,
  c = F.text,
  a = "start",
  w = 500,
  odstep = 1.3,
}: {
  x: number;
  y: number;
  linie: string[];
  fs: number;
  c?: string;
  a?: "start" | "middle" | "end";
  w?: number;
  odstep?: number;
}) {
  return (
    <text x={x} y={y} textAnchor={a} fontSize={fs} fontWeight={w} fill={c} fontFamily={FONT} pointerEvents="none">
      {linie.map((l, i) => (
        <tspan key={i} x={x} dy={i === 0 ? 0 : fs * odstep}>
          {l}
        </tspan>
      ))}
    </text>
  );
}
