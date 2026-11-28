/**
 * Kreator wykresu z punktów pomiarowych (SVG) – lekcje „Tabela: porządek w wynikach” i „Rysujemy wykres z pomiarów”.
 *
 * Obok siebie (na telefonie: jedno nad drugim) tabela pomiarów i układ osi. Kliknięcie wiersza tabeli podświetla
 * jego punkt na wykresie (z liniami odczytu do obu osi) i odwrotnie. Przycisk „Nanieś punkt” przenosi kolejny wiersz
 * na wykres: najpierw kropka jedzie po osi poziomej do wartości zmiennej niezależnej, potem linia rośnie w górę do
 * wartości zmiennej zależnej i dopiero wtedy stawiamy krzyżyk. Linia przez punkty: łamana od kropki do kropki albo
 * gładka linia trendu (prosta najmniejszych kwadratów albo krzywa stygnięcia T = 20 °C + A·e^(−k·t) dopasowana
 * do punktów). Suwak rozrzutu dodaje do wyników powtarzalne (seeded) odchylenia – niepewność pomiaru; łamana
 * zaczyna skakać, a linia trendu prawie się nie zmienia. Przełącznik skali: „równa” (2 kratki = zawsze tyle samo)
 * albo „zepsuta” (co 2 kratki kolejna liczba z tabeli – nierówne przyrosty fałszują kształt).
 * W tabeli: przełącznik kolejności wierszy (jak w notatce / rosnąco) i miejsca jednostki (nagłówek / każda kratka).
 *
 * Dane (dokładnie z lekcji):
 *   herbata  – kubek otwarty i przykryty Kuby (0–16 min, 88 → 61 °C i 88 → 70 °C), kolejność z notatki: 0, 8, 4, 16, 12 min,
 *   sprezyna – sprężyna Oli (0–200 g, 0,0 → 8,0 cm),
 *   nierowna – pomiary po 0, 2, 4, 10 i 20 min (90, 86, 82, 72, 58 °C – ten sam model stygnięcia co scena
 *              `fizyka/stygniecie` i tabela w lekcji „Wykres mówi: o ile i jak szybko?”).
 *
 * Elementy (id → YAML `parts`): naglowek, zmienna-niezalezna, wyniki, os-pozioma, os-pionowa, punkt, linia, skala.
 * Stan (`params` / `state` / `controls`):
 *   dane ("herbata" | "sprezyna" | "nierowna"), naniesione (ile wierszy jest na wykresie, 0–5),
 *   linia ("brak" | "lamana" | "gladka" | "obie"), rozrzut (0–3: 0 = dane z lekcji), skala ("rowna" | "zepsuta"),
 *   uloz (true = wiersze rosnąco, false = w kolejności z notatki), jednostki ("naglowek" | "kratki"),
 *   wybor (numer wybranego wiersza od 0, -1 = brak).
 */
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { F, FONT, fmt, useElementSize } from "./svg-wspolne";
import { Cross, Pill, Sym, SvgButton, bool, num, pl, textW, useStepLocal } from "./wykres-z-punktow-wspolne";

interface Os {
  nazwa: string;
  sym: string;
  unit: string;
  min: number;
  max: number;
  /** co ile podpis (2 kratki) */
  step: number;
  /** jedna kratka */
  minor: number;
  dec: number;
}
interface Seria {
  nazwa: string;
  sym: string;
  kolor: string;
  v: number[];
}
interface Dane {
  x: Os & { v: number[] };
  y: Os;
  serie: Seria[];
  /** kolejność wierszy przed uporządkowaniem (numery wierszy) */
  notatka: number[];
  trend: "prosta" | "stygniecie";
  /** ile jednostek osi pionowej daje 1 stopień rozrzutu */
  szum: number;
}

const TEA_Y: Os = { nazwa: "temperatura", sym: "T", unit: "°C", min: 50, max: 92, step: 10, minor: 5, dec: 0 };

const DANE: Record<string, Dane> = {
  herbata: {
    x: { nazwa: "czas", sym: "t", unit: "min", min: 0, max: 18, step: 4, minor: 2, dec: 0, v: [0, 4, 8, 12, 16] },
    y: TEA_Y,
    serie: [
      { nazwa: "otwarty", sym: "T_A", kolor: F.cold, v: [88, 79, 72, 66, 61] },
      { nazwa: "przykryty", sym: "T_B", kolor: F.plus, v: [88, 83, 78, 74, 70] },
    ],
    notatka: [0, 2, 1, 4, 3],
    trend: "stygniecie",
    szum: 1.5,
  },
  sprezyna: {
    x: { nazwa: "masa", sym: "m", unit: "g", min: 0, max: 220, step: 50, minor: 25, dec: 0, v: [0, 50, 100, 150, 200] },
    y: { nazwa: "wydłużenie", sym: "x", unit: "cm", min: 0, max: 9.4, step: 2, minor: 1, dec: 1 },
    serie: [{ nazwa: "wydłużenie", sym: "x", kolor: F.cold, v: [0, 2.1, 3.9, 6.1, 8.0] }],
    notatka: [0, 1, 2, 3, 4],
    trend: "prosta",
    szum: 0.3,
  },
  nierowna: {
    x: { nazwa: "czas", sym: "t", unit: "min", min: 0, max: 21.5, step: 2, minor: 1, dec: 0, v: [0, 2, 4, 10, 20] },
    y: TEA_Y,
    serie: [{ nazwa: "temperatura", sym: "T", kolor: F.cold, v: [90, 86, 82, 72, 58] }],
    notatka: [0, 1, 2, 3, 4],
    trend: "stygniecie",
    szum: 1.5,
  },
};

const ROOM = 20; // °C – temperatura pokoju w modelu stygnięcia
const PHASE = 1300; // ms na naniesienie jednego punktu

/** Linia trendu dopasowana metodą najmniejszych kwadratów. */
function fitTrend(kind: Dane["trend"], xs: number[], ys: number[]): ((x: number) => number) | null {
  if (xs.length < 2) return null;
  const pts = kind === "stygniecie" ? ys.map((y) => Math.log(Math.max(0.5, y - ROOM))) : ys;
  const n = xs.length;
  const mx = xs.reduce((a, b) => a + b, 0) / n;
  const my = pts.reduce((a, b) => a + b, 0) / n;
  let sxy = 0;
  let sxx = 0;
  xs.forEach((x, i) => {
    sxy += (x - mx) * (pts[i]! - my);
    sxx += (x - mx) ** 2;
  });
  if (sxx === 0) return null;
  const b = sxy / sxx;
  const a = my - b * mx;
  return kind === "stygniecie" ? (x) => ROOM + Math.exp(a + b * x) : (x) => a + b * x;
}

const ease = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t));

export default function WykresZPunktow() {
  const scene = useScene();
  const klucz = String(useSceneValue("dane", "herbata"));
  const D = DANE[klucz] ?? DANE.herbata!;
  const N = D.x.v.length;
  const nS = D.serie.length;
  const n = Math.round(Math.min(N, Math.max(0, num(useSceneValue("naniesione", N), N))));
  const linia = String(useSceneValue("linia", "brak"));
  const rozrzut = Math.max(0, num(useSceneValue("rozrzut", 0), 0));
  const zepsuta = String(useSceneValue("skala", "rowna")) === "zepsuta";
  const uloz = bool(useSceneValue<unknown>("uloz", true));
  const wKratkach = String(useSceneValue("jednostki", "naglowek")) === "kratki";
  const wyborP = Math.round(num(useSceneValue("wybor", -1), -1));
  const [wybor, setWybor] = useStepLocal(wyborP, `${klucz}|${wyborP}`);

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = Math.max(300, Math.round(size.w || 760));
  const H = Math.max(300, Math.round(size.h || 440));
  const narrow = W < 620;
  const motion = scene.motion > 0;

  /* ── wyniki z rozrzutem (powtarzalne odchylenia, pierwszy wiersz bez zmian) ── */
  const zs = useMemo(() => {
    const r = seeded(klucz === "sprezyna" ? 41 : klucz === "nierowna" ? 17 : 23);
    return D.serie.map(() => D.x.v.map((_, i) => (i === 0 ? 0 : 2 * r() - 1)));
  }, [klucz, D]);
  const p10 = 10 ** D.y.dec;
  const vals = D.serie.map((s, si) => s.v.map((v, i) => Math.round((v + rozrzut * D.szum * zs[si]![i]!) * p10) / p10));

  /* ── kolejność wierszy ── */
  const order = uloz ? D.x.v.map((_, i) => i) : D.notatka;
  const rank = D.x.v.map((_, i) => order.indexOf(i));
  const rk = useTween(rank, 7, motion);

  /* ── nanoszenie punktów po jednym ── */
  const [anim, setAnim] = useState<{ from: number; p: number } | null>(null);
  const prevN = useRef(n);
  const prevKey = useRef(klucz);
  useEffect(() => {
    const a = prevKey.current === klucz ? prevN.current : n;
    prevN.current = n;
    prevKey.current = klucz;
    if (n <= a || !motion) {
      setAnim(null);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.max(0, now - t0) / PHASE;
      if (p >= n - a) {
        setAnim(null);
        return;
      }
      setAnim({ from: a, p });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [n, klucz, motion]);
  // zanim efekt wystartuje, nie pokazuj z wyprzedzeniem nowych punktów
  const pending = !anim && motion && prevKey.current === klucz && prevN.current < n;
  const fullUpTo = anim ? anim.from + Math.floor(anim.p) : pending ? prevN.current : n; // tyle wierszy (wg kolejności) w pełni
  const animRank = anim ? anim.from + Math.floor(anim.p) : pending ? prevN.current : -1;
  const phase = anim ? anim.p - Math.floor(anim.p) : 0;
  const animRow = animRank >= 0 ? order[animRank] : undefined;
  const plotted = order.slice(0, fullUpTo);

  /* ── układ: tabela ── */
  const pad = 14;
  const fs = narrow ? 13 : 14;
  const horiz = narrow; // na telefonie tabela pozioma (wielkości w wierszach)
  // tabela pionowa (komputer)
  const c0 = 84;
  const cw = 96;
  const hdrH = 48;
  const rowH = 32;
  const tabWv = c0 + nS * cw;
  // tabela pozioma (telefon)
  const hc = 74;
  const rowHh = 30;
  const cwh = (W - 2 * pad - hc) / N;
  const tabW = horiz ? W - 2 * pad : tabWv;
  const tabH = horiz ? rowHh * (1 + nS) : hdrH + N * rowH;
  const tx = pad;
  const ty = pad;

  /** prostokąt komórki: col = -1 (zmienna niezależna) albo numer serii; r = pozycja wiersza (może być ułamkowa) albo "h" */
  const cell = (col: number, r: number | "h") => {
    if (horiz) {
      const y = ty + (col + 1) * rowHh;
      return r === "h" ? { x: tx, y, w: hc, h: rowHh } : { x: tx + hc + r * cwh, y, w: cwh, h: rowHh };
    }
    const x = tx + (col < 0 ? 0 : c0 + col * cw);
    const w = col < 0 ? c0 : cw;
    return r === "h" ? { x, y: ty, w, h: hdrH } : { x, y: ty + hdrH + r * rowH, w, h: rowH };
  };

  /* ── układ: wykres ── */
  const btnY = horiz ? ty + tabH + 10 : ty + tabH + 16;
  const left = horiz ? 54 : tx + tabWv + 70;
  const right = W - (narrow ? 18 : 30);
  const top = horiz ? btnY + 54 : 44; // telefon: podpis osi pionowej w jednym rzędzie z przyciskiem
  const bottom = H - (narrow ? 44 : 50);
  const X0 = (x: number) => left + ((x - D.x.min) / (D.x.max - D.x.min)) * (right - left);
  // zepsuta skala: co 2 kratki (jeden „step”) kolejna liczba z tabeli
  const xsSorted = [...D.x.v].sort((a, b) => a - b);
  const brokenPos = xsSorted.map((_, k) => X0(D.x.min + k * D.x.step));
  const X = (x: number) => {
    if (!zepsuta) return X0(x);
    for (let k = 0; k < xsSorted.length - 1; k++) {
      const a = xsSorted[k]!;
      const b = xsSorted[k + 1]!;
      if (x <= b || k === xsSorted.length - 2) return brokenPos[k]! + ((x - a) / (b - a)) * (brokenPos[k + 1]! - brokenPos[k]!);
    }
    return brokenPos[0]!;
  };
  const Y = (v: number) => bottom - ((v - D.y.min) / (D.y.max - D.y.min)) * (bottom - top);

  const xTicks: number[] = [];
  if (zepsuta) xTicks.push(...xsSorted);
  else for (let t = D.x.min; t <= D.x.max + 1e-9; t += D.x.step) xTicks.push(Math.round(t * 1000) / 1000);
  const yTicks: number[] = [];
  for (let t = Math.ceil(D.y.min / D.y.step) * D.y.step; t <= D.y.max + 1e-9; t += D.y.step) yTicks.push(Math.round(t * 1000) / 1000);
  // kratka papieru: zawsze taka sama
  const gridX: number[] = [];
  for (let t = D.x.min; t <= D.x.max + 1e-9; t += D.x.minor) gridX.push(X0(t));
  const gridY: number[] = [];
  for (let t = Math.ceil(D.y.min / D.y.minor) * D.y.minor; t <= D.y.max + 1e-9; t += D.y.minor) gridY.push(Y(t));

  const xs = (i: number) => D.x.v[i]!;
  const fx = (v: number) => pl(v, D.x.dec);
  const fy = (v: number) => fmt(v, D.y.dec);
  const sel = wybor >= 0 && wybor < N ? wybor : -1;
  const selPlotted = sel >= 0 && plotted.includes(sel);
  const pick = (i: number) => (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    setWybor(sel === i ? -1 : i);
  };
  const hl = (i: number) => i === sel || i === animRow;

  /* ── linie ── */
  const showLam = linia === "lamana" || linia === "obie";
  const showTrend = linia === "gladka" || linia === "obie";
  const trendPaths = D.serie.map((_, si) => {
    if (!showTrend || plotted.length < 2) return null;
    const px = plotted.map(xs);
    const f = fitTrend(D.trend, px, plotted.map((i) => vals[si]![i]!));
    if (!f) return null;
    const a = Math.min(...px);
    const b = Math.max(...px);
    const pts: string[] = [];
    for (let k = 0; k <= 60; k++) {
      const x = a + ((b - a) * k) / 60;
      pts.push(`${X(x).toFixed(1)},${Y(f(x)).toFixed(1)}`);
    }
    return `M${pts.join(" L")}`;
  });

  /* ── punkt w trakcie nanoszenia ── */
  let animEl: ReactNode = null;
  if (animRow !== undefined) {
    const xv = xs(animRow);
    const fA = ease(phase / 0.4);
    const fB = ease((phase - 0.4) / 0.4);
    const dotX = X(D.x.min) + (X(xv) - X(D.x.min)) * fA;
    const ysA = D.serie.map((_, si) => Y(vals[si]![animRow]!));
    const topY = Math.min(...ysA);
    const lineTop = bottom + (topY - bottom) * fB;
    animEl = (
      <g pointerEvents="none">
        {phase >= 0.4 && <line x1={X(xv)} y1={bottom} x2={X(xv)} y2={lineTop} stroke={F.accent} strokeWidth={2} strokeDasharray="5 4" />}
        <circle cx={dotX} cy={bottom} r={6} fill={F.accent} />
        <Pill x={dotX} y={bottom + 18} text={fx(narrow ? xv : xv)} color={F.accent} size={13} />
        {D.serie.map((s, si) => {
          const y = ysA[si]!;
          if (lineTop > y + 0.5) return null;
          return (
            <g key={si}>
              <line x1={left} y1={y} x2={X(xv)} y2={y} stroke={s.kolor} strokeWidth={1.6} strokeDasharray="4 4" opacity={0.85} />
              <Cross x={X(xv)} y={y} color={F.accent} r={7} width={2.8} />
              <Pill x={left - 4} y={y} text={fy(vals[si]![animRow]!)} color={s.kolor} size={13} anchor="end" />
            </g>
          );
        })}
      </g>
    );
  }

  /* ── tabela ── */
  const unitTxt = (u: string) => (wKratkach ? ` ${u}` : "");
  const headerLines = (col: number) => {
    const o = col < 0 ? D.x : D.serie[col]!;
    const sym = o.sym;
    const unit = col < 0 ? D.x.unit : D.y.unit;
    return { name: o.nazwa, sym: wKratkach ? sym : `${sym} [${unit}]` };
  };

  const cols = [-1, ...D.serie.map((_, si) => si)];
  const tableCells = (which: "x" | "y") =>
    D.x.v.map((xv, i) =>
      cols
        .filter((c) => (which === "x" ? c < 0 : c >= 0))
        .map((c) => {
          const r = cell(c, rk[i] ?? rank[i]!);
          const on = hl(i);
          const v = c < 0 ? `${fx(xv)}${unitTxt(D.x.unit)}` : `${fy(vals[c]![i]!)}${unitTxt(D.y.unit)}`;
          const changed = c >= 0 && rozrzut > 0 && vals[c]![i] !== D.serie[c]!.v[i];
          return (
            <g key={`${i}-${c}`} onClick={pick(i)} style={{ cursor: "pointer" }}>
              <rect x={r.x} y={r.y} width={r.w} height={r.h} fill={on ? F.accent : c < 0 ? "rgba(255,255,255,0.05)" : "transparent"} fillOpacity={on ? 0.2 : 1} stroke={on ? F.accent : F.line} strokeWidth={on ? 2 : 1} />
              <text
                x={horiz ? r.x + r.w / 2 : r.x + r.w - 12}
                y={r.y + r.h / 2}
                dy="0.36em"
                textAnchor={horiz ? "middle" : "end"}
                fontSize={fs}
                fontWeight={on ? 700 : 500}
                fill={on ? F.accent : c < 0 ? F.text : changed ? F.light : F.text}
                fontFamily={FONT}
                pointerEvents="none"
              >
                {v}
              </text>
            </g>
          );
        }),
    );

  const header = cols.map((c) => {
    const r = cell(c, "h");
    const h = headerLines(c);
    const color = c < 0 ? F.text : D.serie[c]!.kolor;
    return (
      <g key={c} pointerEvents="none">
        <rect x={r.x} y={r.y} width={r.w} height={r.h} fill="rgba(255,255,255,0.08)" stroke={F.line} />
        {horiz ? (
          <text x={r.x + 8} y={r.y + r.h / 2} dy="0.36em" fontSize={fs} fontWeight={700} fill={color} fontFamily={FONT}>
            <Sym s={h.sym} />
          </text>
        ) : (
          <text x={r.x + r.w / 2} textAnchor="middle" fontFamily={FONT} fill={color}>
            <tspan x={r.x + r.w / 2} y={r.y + 19} fontSize={13} fill={F.muted}>
              {h.name}
            </tspan>
            <tspan x={r.x + r.w / 2} y={r.y + 38} fontSize={fs} fontWeight={700}>
              <Sym s={h.sym} />
            </tspan>
          </text>
        )}
      </g>
    );
  });

  /* ── odczyt wybranego wiersza (napis pod tabelą) ── */
  let readout = "";
  if (sel >= 0) {
    const xv = `${D.x.sym} = ${fx(xs(sel))} ${D.x.unit}`;
    if (nS === 1) readout = narrow ? `(${fx(xs(sel))} ${D.x.unit}; ${fy(vals[0]![sel]!)} ${D.y.unit})` : `${xv}  →  ${D.y.sym} = ${fy(vals[0]![sel]!)} ${D.y.unit}`;
    else {
      const a = vals[0]![sel]!;
      const b = vals[1]![sel]!;
      readout = narrow ? `${fx(xs(sel))} ${D.x.unit}: ${fy(a)} i ${fy(b)} ${D.y.unit}` : `${xv}: różnica ${fy(Math.abs(b - a))} ${D.y.unit}`;
    }
  }

  const btnW = horiz ? 146 : Math.min(tabWv, 200);
  const done = n >= N;
  const firstPt = plotted[0];
  const ptAnchor: [number, number] =
    firstPt !== undefined ? [X(xs(firstPt)) + 22, Y(vals[0]![firstPt]!) - 22] : [(left + right) / 2, (top + bottom) / 2];

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Tabela pomiarów i wykres: ${D.y.nazwa} od ${D.x.nazwa}`}>
      {/* ── tabela ── */}
      <SvgPart id="naglowek" anchor={horiz ? [tx + hc, ty + 2] : [tx + tabWv - 6, ty + 4]}>
        {header}
      </SvgPart>
      <SvgPart id="zmienna-niezalezna" anchor={horiz ? [tx + 6, ty + rowHh / 2] : [tx + c0 / 2, ty + tabH + 4]}>
        {tableCells("x")}
        {(() => {
          const h = cell(-1, "h");
          return horiz ? (
            <rect x={tx} y={h.y} width={tabW} height={rowHh} fill="none" stroke={F.text} strokeOpacity={0.5} strokeWidth={1.5} pointerEvents="none" />
          ) : (
            <rect x={tx} y={ty} width={c0} height={tabH} fill="none" stroke={F.text} strokeOpacity={0.5} strokeWidth={1.5} pointerEvents="none" />
          );
        })()}
      </SvgPart>
      <SvgPart id="wyniki" anchor={horiz ? [tx + tabW - 6, ty + tabH - 4] : [tx + tabWv - 6, ty + tabH - 4]}>
        {tableCells("y")}
      </SvgPart>

      {/* przycisk i odczyt */}
      <SvgButton
        x={horiz ? W - pad - btnW : tx}
        y={btnY}
        w={btnW}
        label={done ? "Od nowa" : `Nanieś punkt ${Math.min(N, n + 1)}/${N}`}
        size={narrow ? 13 : 14}
        onPress={() => scene.setValue("naniesione", done ? 0 : n + 1)}
      />
      <g fontFamily={FONT} pointerEvents="none">
        {horiz ? null : (
          <text x={tx} y={btnY + 66} fontSize={14} fontWeight={sel >= 0 ? 700 : 400} fill={sel >= 0 ? F.accent : F.muted}>
            {readout || "Kliknij wiersz albo punkt."}
          </text>
        )}
        {!horiz && rozrzut > 0 && (
          <text x={tx} y={btnY + 90} fontSize={13} fill={F.light}>
            {`rozrzut: do ±${pl(rozrzut * D.szum, 2)} ${D.y.unit}`}
          </text>
        )}
      </g>

      {/* ── kratka ── */}
      <g pointerEvents="none">
        {gridX.map((x, k) => (
          <line key={`gx${k}`} x1={x} y1={top} x2={x} y2={bottom} stroke={F.text} strokeOpacity={0.06} />
        ))}
        {gridY.map((y, k) => (
          <line key={`gy${k}`} x1={left} y1={y} x2={right} y2={y} stroke={F.text} strokeOpacity={0.06} />
        ))}
      </g>

      {/* ── oś pionowa ── */}
      <SvgPart id="os-pionowa" anchor={[left + 18, top - 4]}>
        <g fontFamily={FONT} pointerEvents="none">
          <line x1={left} y1={bottom} x2={left} y2={top - 14} stroke={F.text} strokeOpacity={0.8} strokeWidth={2} />
          <path d={`M${left - 5},${top - 6} L${left},${top - 16} L${left + 5},${top - 6}`} fill="none" stroke={F.text} strokeOpacity={0.8} strokeWidth={2} />
          {yTicks.map((t) => (
            <g key={t}>
              <line x1={left - 5} y1={Y(t)} x2={left} y2={Y(t)} stroke={F.text} strokeOpacity={0.8} />
              <text x={left - 9} y={Y(t)} dy="0.36em" textAnchor="end" fontSize={13} fill={F.muted}>
                {pl(t, 1)}
              </text>
            </g>
          ))}
          <text x={left - (narrow ? 44 : 50)} y={top - 24} fontSize={13} fill={F.text}>
            {`${D.y.nazwa} `}
            <tspan fontWeight={700}>{`${D.y.sym} [${D.y.unit}]`}</tspan>
          </text>
        </g>
      </SvgPart>

      {/* ── oś pozioma ── */}
      <SvgPart id="os-pozioma" anchor={[right - 14, bottom - 18]}>
        <g fontFamily={FONT} pointerEvents="none">
          <line x1={left} y1={bottom} x2={right + 10} y2={bottom} stroke={F.text} strokeOpacity={0.8} strokeWidth={2} />
          <path d={`M${right + 2},${bottom - 5} L${right + 12},${bottom} L${right + 2},${bottom + 5}`} fill="none" stroke={F.text} strokeOpacity={0.8} strokeWidth={2} />
          {xTicks.map((t, k) => {
            const x = X(t);
            const skip = !zepsuta && narrow && xTicks.length > 8 && k % 2 === 1;
            return (
              <g key={t}>
                <line x1={x} y1={bottom} x2={x} y2={bottom + 5} stroke={F.text} strokeOpacity={0.8} />
                {!skip && (
                  <text x={x} y={bottom + 19} textAnchor="middle" fontSize={13} fill={zepsuta ? F.hot : F.muted} fontWeight={zepsuta ? 700 : 400}>
                    {pl(t, 1)}
                  </text>
                )}
              </g>
            );
          })}
          <text x={right + 10} y={bottom + 38} textAnchor="end" fontSize={13} fill={F.text}>
            {`${D.x.nazwa} `}
            <tspan fontWeight={700}>{`${D.x.sym} [${D.x.unit}]`}</tspan>
          </text>
        </g>
      </SvgPart>

      {/* ── skala: co oznaczają 2 kratki ── */}
      {klucz === "nierowna" && (
        <SvgPart id="skala" anchor={[(left + X(xsSorted[xsSorted.length - 1]!)) / 2, bottom - 44]}>
          <g fontFamily={FONT} pointerEvents="none">
            {xsSorted.slice(1).map((b, k) => {
              const a = xsSorted[k]!;
              const x1 = X(a);
              const x2 = X(b);
              if (!zepsuta && k > 0) return null;
              const label = zepsuta ? `+${pl(b - a)}` : "2 kratki = 2 min";
              return (
                <g key={k}>
                  <path d={`M${x1 + 2},${bottom - 8} L${x1 + 2},${bottom - 14} L${x2 - 2},${bottom - 14} L${x2 - 2},${bottom - 8}`} fill="none" stroke={zepsuta ? F.hot : F.accent} strokeWidth={1.6} />
                  <text x={zepsuta ? (x1 + x2) / 2 : x1} y={bottom - 22} textAnchor={zepsuta ? "middle" : "start"} fontSize={13} fontWeight={700} fill={zepsuta ? F.hot : F.accent}>
                    {label}
                  </text>
                </g>
              );
            })}
            <text x={right} y={top + 4} textAnchor="end" fontSize={13} fontWeight={700} fill={zepsuta ? F.hot : F.accent}>
              {zepsuta ? "te same 2 kratki: raz 2 min, raz 10 min!" : "równa skala: 1 kratka = 1 min"}
            </text>
          </g>
        </SvgPart>
      )}

      {/* ── linie ── */}
      <SvgPart id="linia" anchor={[left + (right - left) * 0.55, top + (bottom - top) * 0.35]}>
        <g pointerEvents="none">
          {showLam &&
            D.serie.map((s, si) =>
              plotted.length >= 2 ? (
                <polyline
                  key={si}
                  points={plotted.map((i) => `${X(xs(i)).toFixed(1)},${Y(vals[si]![i]!).toFixed(1)}`).join(" ")}
                  fill="none"
                  stroke={s.kolor}
                  strokeWidth={1.8}
                  strokeLinejoin="round"
                  opacity={0.8}
                />
              ) : null,
            )}
          {trendPaths.map((d, si) => (d ? <path key={si} d={d} fill="none" stroke={F.accent} strokeWidth={3} strokeLinecap="round" opacity={0.85} /> : null))}
        </g>
      </SvgPart>

      {/* ── linie odczytu wybranego punktu ── */}
      {selPlotted && (
        <g pointerEvents="none" fontFamily={FONT}>
          {D.serie.map((s, si) => {
            const x = X(xs(sel));
            const y = Y(vals[si]![sel]!);
            return (
              <g key={si}>
                <line x1={x} y1={bottom} x2={x} y2={y} stroke={F.accent} strokeWidth={1.6} strokeDasharray="5 4" />
                <line x1={left} y1={y} x2={x} y2={y} stroke={F.accent} strokeWidth={1.6} strokeDasharray="5 4" />
                <Pill x={left - 4} y={y} text={fy(vals[si]![sel]!)} color={s.kolor} size={13} anchor="end" />
              </g>
            );
          })}
          <Pill x={X(xs(sel))} y={bottom + 18} text={fx(xs(sel))} color={F.accent} size={13} />
        </g>
      )}

      {/* ── punkty ── */}
      <SvgPart id="punkt" anchor={ptAnchor}>
        {plotted.map((i) =>
          D.serie.map((s, si) => {
            const x = X(xs(i));
            const y = Y(vals[si]![i]!);
            const on = i === sel;
            return (
              <g key={`${i}-${si}`} onClick={pick(i)} style={{ cursor: "pointer" }}>
                <circle cx={x} cy={y} r={16} fill="transparent" />
                {on && <circle cx={x} cy={y} r={11} fill="none" stroke={F.accent} strokeWidth={2} />}
                <Cross x={x} y={y} color={on ? F.accent : s.kolor} r={6.5} width={2.6} />
              </g>
            );
          }),
        )}
      </SvgPart>

      {/* ── legenda dwóch serii ── */}
      {nS > 1 && (
        <g fontFamily={FONT} pointerEvents="none">
          {D.serie.map((s, si) => {
            const lx = right - (narrow ? 96 : 110) * (nS - si);
            return (
              <g key={si} transform={`translate(${lx} ${top + 4})`}>
                <Cross x={6} y={0} color={s.kolor} r={5} width={2.4} />
                <text x={18} y={0} dy="0.36em" fontSize={13} fill={F.text}>
                  {s.nazwa}
                </text>
              </g>
            );
          })}
        </g>
      )}

      {animEl}

      {/* brak punktów – podpowiedź */}
      {plotted.length === 0 && animRow === undefined && (
        <text x={(left + right) / 2} y={(top + bottom) / 2} textAnchor="middle" fontSize={14} fill={F.muted} fontFamily={FONT} pointerEvents="none">
          {textW("Naciśnij „Nanieś punkt”", 14) < right - left ? "Naciśnij „Nanieś punkt”" : "Nanieś punkt"}
        </text>
      )}
    </SvgStage>
  );
}
