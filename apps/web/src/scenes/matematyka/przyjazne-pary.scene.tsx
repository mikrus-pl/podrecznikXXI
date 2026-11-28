/**
 * Przyjazne pary – przemienność i łączność dodawania na paskach (SVG, kl. IV).
 *
 * Tryby (`tryb`):
 * - `pary` (domyślny): składniki sumy to paski o długości proporcjonalnej do liczby, ułożone w jednym rzędzie.
 *   Cały rząd ma zawsze tę samą długość (= suma). Klik w dwa paski zamienia je miejscami (przemienność),
 *   przycisk „Połącz w pary” ustawia przyjazne pary obok siebie i łączy je klamrą (łączność). Przyjazne pary
 *   (dające pełną setkę albo pełną dziesiątkę) mają wspólny kolor. Pod paskami – zapis sumy z nawiasami.
 * - `gauss`: liczby 1, 2, …, n jako schodki z pasków; „Połącz skrajne” dokłada największy pasek do najmniejszego,
 *   drugi największy do drugiego najmniejszego… – każdy rząd ma tę samą długość n + 1 (sztuczka małego Gaussa).
 * - `wydatki`: odejmowanie od budżetu. Warianty (`wariant`):
 *   `po-kolei` – wydatki odcinane od budżetu po jednym, `suma` – najpierw wydatki łączą się w jeden pasek
 *   (ich suma), potem odejmujemy raz; `zamiana` – odjemna i odjemnik zamienione miejscami (10 − 3 i 3 − 10:
 *   dłuższego paska nie da się odciąć od krótszego); `nawias` – (10 − 6) − 2 i 10 − (6 − 2) dają różne wyniki.
 *
 * Elementy (id → YAML `parts`): "pasek", "suma", "klamra", "zapis", "przyciski" (pary);
 *   "schodki", "rzad", "zapis", "przyciski" (gauss); "budzet", "wydatek", "reszta", "zapis", "przyciski" (wydatki).
 * Stan / params:
 * - pary: liczby ("37,48,63,52"), uloz (bool – pary obok siebie), nawiasy (bool – klamry), sumy (bool – sumy par),
 *   wynik (bool – cała suma), jednosci (bool – wyróżnij cyfry jedności), kolory (bool – kolory par od początku).
 * - gauss: n (3–12), pary (bool), wynik (bool).
 * - wydatki: dzialanie ("100-24-36": budżet i wydatki), wariant ("po-kolei" | "suma" | "zamiana" | "nawias"),
 *   krok (0 … ostatni; przycisk „Dalej” w scenie przestawia tę wartość), jedn (jednostka, domyślnie "zł").
 * Zamiany pasków klikiem są lokalne – wracają do ustawień kroku przy zmianie kroku albo liczb.
 */
import { useEffect, useMemo, useState } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";

const H = 440;
const M = 18;
const MV = "pp-mv";

/* ───────────────────────── pomocniki ───────────────────────── */

function parseList(s: string, def: number[]): number[] {
  const arr = s
    .split(/[,;\s]+/)
    .map((x) => Math.round(Number(x)))
    .filter((n) => Number.isFinite(n) && n > 0);
  return arr.length ? arr.slice(0, 9) : def;
}

/** Przyjazne pary (indeksy): najpierw takie, które dają pełną setkę, potem pełną dziesiątkę. */
function przyjaznePary(v: number[]): [number, number][] {
  const used = new Set<number>();
  const out: [number, number][] = [];
  for (const mod of [100, 10]) {
    for (let i = 0; i < v.length; i++) {
      if (used.has(i)) continue;
      for (let j = i + 1; j < v.length; j++) {
        if (used.has(j)) continue;
        if ((v[i]! + v[j]!) % mod === 0) {
          out.push([i, j]);
          used.add(i);
          used.add(j);
          break;
        }
      }
    }
  }
  return out;
}

/** Kolejne grupy w rzędzie: przyjazna para stojąca obok siebie albo pojedyncza liczba. */
function grupy(order: number[], pairOf: Map<number, number>): number[][] {
  const g: number[][] = [];
  for (let p = 0; p < order.length; p++) {
    const a = order[p]!;
    const b = order[p + 1];
    if (b !== undefined && pairOf.has(a) && pairOf.get(a) === pairOf.get(b)) {
      g.push([a, b]);
      p++;
    } else g.push([a]);
  }
  return g;
}

const parForm = (k: number) => {
  if (k === 1) return "para";
  const d = k % 10;
  const dd = k % 100;
  return d >= 2 && d <= 4 && !(dd >= 12 && dd <= 14) ? "pary" : "par";
};
const fitFs = (text: string, maxW: number, fs: number, min = 13) => Math.max(min, Math.min(fs, maxW / (text.length * 0.6)));

interface Btn {
  key: string;
  label: string;
  on: () => void;
  tone: "accent" | "muted";
}

/** Rząd przycisków w scenie (min. 42 px wysokości). */
function Przyciski({ buttons, W, y, fs, id, note }: { buttons: Btn[]; W: number; y: number; fs: number; id: string; note?: string }) {
  if (!buttons.length) return null;
  const ws = buttons.map((b) => b.label.length * fs * 0.56 + 30);
  const gap = 12;
  const total = ws.reduce((a, b) => a + b, 0) + gap * (buttons.length - 1);
  let x = (W - total) / 2;
  return (
    <SvgPart id={id} anchor={[Math.min(W - 24, x + total + 22), y + 21]}>
      {buttons.map((b, i) => {
        const w = ws[i]!;
        const bx = x;
        x += w + gap;
        const col = b.tone === "accent" ? P.accent : P.muted;
        return (
          <g
            key={b.key}
            className="pp-btn"
            role="button"
            aria-label={b.label}
            onClick={(e) => {
              e.stopPropagation();
              b.on();
            }}
          >
            <rect x={bx} y={y} width={w} height={42} rx={21} fill={col} fillOpacity={0.13} stroke={col} strokeWidth={1.6} />
            <text x={bx + w / 2} y={y + 27} textAnchor="middle" fontSize={fs} fontWeight={600} fill={col} fontFamily={FONT}>
              {b.label}
            </text>
          </g>
        );
      })}
      {note && (
        <text x={W / 2} y={y + 62} textAnchor="middle" fontSize={14} fill={P.muted} fontFamily={FONT}>
          {note}
        </text>
      )}
    </SvgPart>
  );
}

const STYLE = `
  .${MV} { transition: transform .6s cubic-bezier(.3,.7,.2,1), opacity .45s, width .6s cubic-bezier(.3,.7,.2,1); }
  .pp-btn, .pp-bar { cursor: pointer; }
  .pp-btn:hover rect { fill-opacity: .26; }
  @media (prefers-reduced-motion: reduce) { .${MV} { transition: none; } }
`;

/* ───────────────────────── tryb „pary” ───────────────────────── */

const PARA_KOLOR = [P.x, P.y];

function Pary() {
  const scene = useScene();
  const liczbyS = String(useSceneValue("liczby", "37,48,63,52"));
  const v = useMemo(() => parseList(liczbyS, [37, 48, 63, 52]), [liczbyS]);
  const ulozIn = !!useSceneValue("uloz", false);
  const nawiasyIn = !!useSceneValue("nawiasy", false);
  const sumy = !!useSceneValue("sumy", false);
  const wynik = !!useSceneValue("wynik", false);
  const jednosci = !!useSceneValue("jednosci", false);
  const koloryIn = !!useSceneValue("kolory", false);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 900);
  const narrow = W < 620;
  const anim = scene.motion > 0 ? MV : "";

  const pary = useMemo(() => przyjaznePary(v), [v]);
  const pairOf = useMemo(() => {
    const m = new Map<number, number>();
    pary.forEach(([a, b], k) => {
      m.set(a, k);
      m.set(b, k);
    });
    return m;
  }, [pary]);
  const start = useMemo(() => v.map((_, i) => i), [v]);
  const paryOrder = useMemo(() => [...pary.flat(), ...start.filter((i) => !pairOf.has(i))], [pary, start, pairOf]);

  const [order, setOrder] = useState<number[]>(ulozIn ? paryOrder : start);
  const [nawiasy, setNawiasy] = useState(nawiasyIn);
  const [wyb, setWyb] = useState<number | null>(null);
  const resetKey = `${liczbyS}|${ulozIn}|${nawiasyIn}|${scene.step}`;
  useEffect(() => {
    setOrder(ulozIn ? paryOrder : start);
    setNawiasy(nawiasyIn);
    setWyb(null);
  }, [resetKey]); // eslint-disable-line react-hooks/exhaustive-deps
  const ord = order.length === v.length ? order : start;

  const total = v.reduce((a, b) => a + b, 0);
  const scale = (W - 2 * M) / total;
  const kolory = koloryIn || nawiasy;
  const xs: number[] = [];
  {
    let acc = 0;
    for (const i of ord) {
      xs[i] = M + acc * scale;
      acc += v[i]!;
    }
  }
  const g = grupy(ord, pairOf);

  /* geometria pionowa */
  const yLine = 52;
  const yBar = 74;
  const hBar = 62;
  const yBr = yBar + hBar + 10;

  const kolor = (i: number) => (kolory && pairOf.has(i) ? PARA_KOLOR[pairOf.get(i)! % 2]! : null);

  /* zapis */
  const expr = nawiasy
    ? g.map((gr) => (gr.length === 2 ? `(${v[gr[0]!]} + ${v[gr[1]!]})` : `${v[gr[0]!]}`)).join(" + ")
    : ord.map((i) => v[i]).join(" + ");
  const maBr = nawiasy && g.some((gr) => gr.length === 2);
  let line2 = "";
  if (maBr && (sumy || wynik)) {
    line2 = "= " + g.map((gr) => gr.reduce((a, i) => a + v[i]!, 0)).join(" + ");
    if (wynik && g.length > 1) line2 += ` = ${total}`;
  } else if (wynik) line2 = `= ${total}`;
  const fsExpr = fitFs(expr, W - 2 * M, narrow ? 24 : 28, 16);
  const fsL2 = fitFs(line2, W - 2 * M, narrow ? 22 : 26, 16);

  const swap = (i: number) => {
    if (wyb === null) return setWyb(i);
    if (wyb === i) return setWyb(null);
    const pa = ord.indexOf(wyb);
    const pb = ord.indexOf(i);
    const next = [...ord];
    next[pa] = i;
    next[pb] = wyb;
    setOrder(next);
    setWyb(null);
  };

  const ulozone = ord.join(",") === paryOrder.join(",");
  const buttons: Btn[] = [];
  if (pary.length && !(ulozone && nawiasy))
    buttons.push({
      key: "pary",
      label: "Połącz w pary",
      tone: "accent",
      on: () => {
        setOrder(paryOrder);
        setNawiasy(true);
        setWyb(null);
      },
    });
  if (ord.join(",") !== start.join(",") || nawiasy)
    buttons.push({
      key: "reset",
      label: "↺ po kolei",
      tone: "muted",
      on: () => {
        setOrder(start);
        setNawiasy(false);
        setWyb(null);
      },
    });

  const hint = wyb !== null ? `kliknij drugi pasek – zamieni się miejscami z ${v[wyb]}` : "kliknij dwa paski, żeby zamienić je miejscami";

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Suma ${ord.map((i) => v[i]).join(" + ")} na paskach`}>
      <style>{STYLE}</style>

      {/* cała długość = suma */}
      <SvgPart id="suma" anchor={[W - M - 12, yLine - 26]}>
        <g>
          <line x1={M} x2={W - M} y1={yLine} y2={yLine} stroke={P.line} strokeWidth={1.6} />
          <line x1={M} x2={M} y1={yLine - 8} y2={yLine + 8} stroke={P.line} strokeWidth={1.6} />
          <line x1={W - M} x2={W - M} y1={yLine - 8} y2={yLine + 8} stroke={P.line} strokeWidth={1.6} />
          <rect x={W / 2 - 78} y={yLine - 30} width={156} height={26} fill="#0b0a1c" opacity={0} />
          <text x={W / 2} y={yLine - 12} textAnchor="middle" fontSize={18} fontWeight={700} fill={wynik ? P.accent : P.text} fontFamily={FONT}>
            {wynik ? `cały rząd: ${total}` : "cały rząd: ?"}
          </text>
        </g>
      </SvgPart>

      {/* paski */}
      <SvgPart id="pasek" anchor={[M + 14, yBar + hBar + 2]}>
        {v.map((val, i) => {
          const w = val * scale;
          const col = kolor(i);
          const picked = wyb === i;
          const s = String(val);
          const fs = Math.min(24, Math.max(13, (w - 6) / (s.length * 0.62)));
          const fits = w >= s.length * fs * 0.6 + 4;
          return (
            <g
              key={i}
              className={`pp-bar ${anim}`}
              role="button"
              aria-label={`pasek ${val}`}
              style={{ transform: `translate(${xs[i]}px, ${yBar - (picked ? 12 : 0)}px)` }}
              onClick={(e) => {
                e.stopPropagation();
                swap(i);
              }}
            >
              <rect
                x={1}
                y={0}
                width={Math.max(2, w - 2)}
                height={hBar}
                rx={Math.min(8, w / 3)}
                fill={col ?? P.text}
                fillOpacity={col ? 0.3 : 0.1}
                stroke={picked ? P.accent : col ?? P.line}
                strokeWidth={picked ? 3 : 1.6}
              />
              {fits ? (
                <text x={w / 2} y={hBar / 2 + fs * 0.36} textAnchor="middle" fontSize={fs} fontWeight={700} fill={P.text} fontFamily={FONT}>
                  {jednosci && s.length > 1 ? (
                    <>
                      {s.slice(0, -1)}
                      <tspan fill={P.accent} fontSize={fs * 1.12}>
                        {s.slice(-1)}
                      </tspan>
                    </>
                  ) : (
                    s
                  )}
                </text>
              ) : (
                <text x={w / 2} y={-6} textAnchor="middle" fontSize={13} fill={P.text} fontFamily={FONT}>
                  {s}
                </text>
              )}
            </g>
          );
        })}
      </SvgPart>

      {/* klamry przyjaznych par */}
      <SvgPart id="klamra" anchor={[M + 14, yBr + 44]}>
        {pary.map(([a, b], k) => {
          const pa = ord.indexOf(a);
          const pb = ord.indexOf(b);
          const show = nawiasy && Math.abs(pa - pb) === 1;
          const L = Math.min(xs[a]!, xs[b]!) + 3;
          const R = Math.max(xs[a]! + v[a]! * scale, xs[b]! + v[b]! * scale) - 3;
          const col = PARA_KOLOR[k % 2]!;
          const s = v[a]! + v[b]!;
          return (
            <g key={k} opacity={show ? 1 : 0} className={anim} style={{ pointerEvents: "none" }}>
              <path d={`M${L},${yBr} v10 H${R} v-10 M${(L + R) / 2},${yBr + 10} v8`} fill="none" stroke={col} strokeWidth={2.2} strokeLinejoin="round" />
              <text x={(L + R) / 2} y={yBr + 42} textAnchor="middle" fontSize={24} fontWeight={700} fill={col} fontFamily={FONT}>
                {sumy || wynik ? s : "?"}
              </text>
            </g>
          );
        })}
        <rect x={M} y={yBr} width={W - 2 * M} height={48} fill="transparent" />
      </SvgPart>

      <text x={W / 2} y={yBr + 80} textAnchor="middle" fontSize={narrow ? 14 : 15} fill={wyb !== null ? P.accent : P.muted} fontFamily={FONT}>
        {hint}
      </text>

      {/* zapis */}
      <SvgPart id="zapis" anchor={[W - M - 10, yBr + 112]}>
        <text x={W / 2} y={yBr + 130} textAnchor="middle" fontSize={fsExpr} fontWeight={700} fill={P.text} fontFamily={FONT}>
          {expr}
        </text>
        {line2 && (
          <text x={W / 2} y={yBr + 166} textAnchor="middle" fontSize={fsL2} fontWeight={700} fill={wynik ? P.accent : P.text} fontFamily={FONT}>
            {line2}
          </text>
        )}
      </SvgPart>

      <Przyciski buttons={buttons} W={W} y={H - 62} fs={narrow ? 17 : 16} id="przyciski" />
    </SvgStage>
  );
}

/* ───────────────────────── tryb „gauss” ───────────────────────── */

function Gauss() {
  const scene = useScene();
  const n = Math.max(3, Math.min(12, Math.round(Number(useSceneValue("n", 10)) || 10)));
  const paryIn = !!useSceneValue("pary", false);
  const wynik = !!useSceneValue("wynik", false);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 900);
  const narrow = W < 620;
  const anim = scene.motion > 0 ? MV : "";
  const [pary, setPary] = useState(paryIn);
  useEffect(() => setPary(paryIn), [paryIn, n, scene.step]);

  const labelR = narrow ? 58 : 76;
  const maxBarsW = Math.min(W - 2 * M - labelR, 620);
  const u = maxBarsW / (n + 1);
  const x0 = (W - (maxBarsW + labelR)) / 2;
  const top = 18;
  const rowH = Math.min(30, 262 / n);
  const bh = Math.max(12, rowH - 6);
  const fs = Math.min(16, bh * 0.78);
  const k = Math.floor(n / 2);
  const mid = n % 2 ? (n + 1) / 2 : 0;
  const total = (n * (n + 1)) / 2;
  const rows = pary ? Math.ceil(n / 2) : n;
  const bottom = top + rows * rowH;
  const sel = scene.active ?? scene.focus;

  const pos = (val: number) => {
    const big = val > n + 1 - val;
    if (pary && big) return { row: n - val, x: x0 + (n + 1 - val) * u, rodzaj: "duza" as const };
    return { row: val - 1, x: x0, rodzaj: 2 * val === n + 1 ? ("srodek" as const) : big ? ("duza" as const) : ("mala" as const) };
  };

  const line1 = pary ? `(1 + ${n}) + (2 + ${n - 1}) + …${mid ? ` + ${mid}` : ""}` : `1 + 2 + 3 + … + ${n} = ?`;
  const line2 = pary
    ? `${k} ${parForm(k)} po ${n + 1}${mid ? ` i ${mid}` : ""}: ${k} · ${n + 1}${mid ? ` + ${mid}` : ""} = ${wynik ? total : "?"}`
    : "";
  const yZ = 336;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Suma liczb od 1 do ${n}`}>
      <style>{STYLE}</style>
      <SvgPart id="schodki" anchor={[x0 + 12, top + n * rowH * 0.5]}>
        {Array.from({ length: n }, (_, i) => {
          const val = i + 1;
          const p = pos(val);
          const col = p.rodzaj === "mala" ? P.x : p.rodzaj === "duza" ? P.y : P.muted;
          const w = val * u;
          return (
            <g key={val} className={anim} style={{ transform: `translate(${p.x}px, ${top + p.row * rowH}px)` }}>
              <rect x={1} y={0} width={w - 2} height={bh} rx={4} fill={col} fillOpacity={0.3} stroke={col} strokeWidth={1.4} />
              {w >= 16 && (
                <text x={w / 2} y={bh / 2 + fs * 0.36} textAnchor="middle" fontSize={fs} fontWeight={700} fill={P.text} fontFamily={FONT}>
                  {val}
                </text>
              )}
            </g>
          );
        })}
        <rect x={x0} y={top} width={maxBarsW} height={n * rowH} fill="transparent" opacity={sel === "schodki" ? 1 : 0} />
      </SvgPart>

      {/* sumy rzędów */}
      <SvgPart id="rzad" anchor={[x0 + maxBarsW + labelR - 14, top + 8]}>
        <g opacity={pary ? 1 : 0} className={anim}>
          <line x1={x0 + (n + 1) * u} x2={x0 + (n + 1) * u} y1={top - 6} y2={top + Math.ceil(n / 2) * rowH} stroke={P.accent} strokeWidth={2} strokeDasharray="5 5" />
          {Array.from({ length: Math.ceil(n / 2) }, (_, r) => {
            const isMid = mid && r === k;
            return (
              <text
                key={r}
                x={x0 + (isMid ? mid : n + 1) * u + 8}
                y={top + r * rowH + bh / 2 + fs * 0.36}
                fontSize={fs}
                fontWeight={700}
                fill={isMid ? P.muted : P.accent}
                fontFamily={FONT}
              >
                {isMid ? `${mid}` : `= ${n + 1}`}
              </text>
            );
          })}
        </g>
        <rect x={x0 + maxBarsW} y={top} width={labelR} height={Math.max(40, bottom - top)} fill="transparent" />
      </SvgPart>

      <SvgPart id="zapis" anchor={[W - M - 10, yZ - 26]}>
        <text x={W / 2} y={yZ} textAnchor="middle" fontSize={fitFs(line1, W - 2 * M, narrow ? 22 : 26, 15)} fontWeight={700} fill={P.text} fontFamily={FONT}>
          {line1}
        </text>
        {line2 && (
          <text x={W / 2} y={yZ + 34} textAnchor="middle" fontSize={fitFs(line2, W - 2 * M, narrow ? 20 : 24, 14)} fontWeight={700} fill={wynik ? P.accent : P.text} fontFamily={FONT}>
            {line2}
          </text>
        )}
      </SvgPart>

      <Przyciski
        buttons={[
          pary
            ? { key: "r", label: "↺ po kolei", tone: "muted", on: () => setPary(false) }
            : { key: "p", label: "Połącz skrajne", tone: "accent", on: () => setPary(true) },
        ]}
        W={W}
        y={H - 62}
        fs={narrow ? 17 : 16}
        id="przyciski"
      />
    </SvgStage>
  );
}

/* ───────────────────────── tryb „wydatki” ───────────────────────── */

interface Kawalek {
  key: string;
  x: number; // w jednostkach budżetu, od lewej
  w: number;
  y: number; // px
  h: number;
  label: string;
  tone: "wydatek" | "blad" | "oddane";
  cut?: boolean; // leży na budżecie (odcięty)
}

function Wydatki() {
  const scene = useScene();
  const dz = String(useSceneValue("dzialanie", "100-24-36"));
  const jedn = String(useSceneValue("jedn", "zł"));
  const nums = dz
    .split(/[-−–]/)
    .map((s) => Math.round(Number(s.trim())))
    .filter((x) => Number.isFinite(x) && x > 0);
  const B = nums[0] ?? 100;
  const E = nums.length > 1 ? nums.slice(1, 5) : [24, 36];
  let wariant = String(useSceneValue("wariant", "po-kolei"));
  if (wariant === "nawias" && E.length < 2) wariant = "po-kolei";
  const maxK = wariant === "po-kolei" ? E.length : wariant === "zamiana" ? 1 : 2;
  const k = Math.max(0, Math.min(maxK, Math.round(Number(useSceneValue("krok", 0)) || 0)));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 900);
  const narrow = W < 620;
  const anim = scene.motion > 0 ? MV : "";
  const zl = (x: number) => (jedn ? `${x} ${jedn}` : `${x}`);

  // kolejność wydatków (klik zamienia) – lokalnie
  const start = useMemo(() => E.map((_, i) => i), [E.length]); // eslint-disable-line react-hooks/exhaustive-deps
  const [order, setOrder] = useState(start);
  const [wyb, setWyb] = useState<number | null>(null);
  useEffect(() => {
    setOrder(start);
    setWyb(null);
  }, [dz, wariant, scene.step]); // eslint-disable-line react-hooks/exhaustive-deps
  const ord = order.length === E.length ? order : start;
  const canSwap = (wariant === "po-kolei" || wariant === "suma") && k === 0 && E.length > 1;

  const big = wariant === "zamiana" ? Math.max(B, E[0]!) : B;
  const u = (W - 2 * M) / big;
  const X = (units: number) => M + units * u;
  const yB = 92;
  const hB = 58;
  const yE = 196;
  const hE = 46;

  const pieces: Kawalek[] = [];
  let reszta = B;
  let budzetW = B; // długość paska odjemnej
  let budzetX = 0;
  let overhang: { x: number; w: number } | null = null;
  const lines: { t: string; c: string }[] = [];
  let bracket: { x: number; w: number; y: number; label: string } | null = null;

  if (wariant === "po-kolei" || wariant === "suma") {
    const sumE = E.reduce((a, b) => a + b, 0);
    let cum = 0;
    const gap = 10 / u;
    const together = wariant === "suma" && k >= 1;
    ord.forEach((i, p) => {
      const e = E[i]!;
      const xs = B - cum - e;
      cum += e;
      const cut = wariant === "po-kolei" ? p < k : k >= 2;
      const shift = cut || together ? 0 : p * gap;
      pieces.push({ key: `e${i}`, x: xs - shift, w: e, y: cut ? yB : yE, h: cut ? hB : hE, label: cut ? `−${e}` : `${e}`, tone: "wydatek", cut });
    });
    const cutSum = wariant === "po-kolei" ? ord.slice(0, k).reduce((a, i) => a + E[i]!, 0) : k >= 2 ? sumE : 0;
    reszta = B - cutSum;
    lines.push({ t: `${B} − ${ord.map((i) => E[i]).join(" − ")} = ${k === maxK ? reszta : "?"}`, c: k === maxK ? P.accent : P.muted });
    if (wariant === "po-kolei") {
      let r = B;
      ord.slice(0, k).forEach((i) => {
        lines.push({ t: `${r} − ${E[i]} = ${r - E[i]!}`, c: P.text });
        r -= E[i]!;
      });
    } else if (k >= 1) {
      const pp = przyjaznePary(E);
      const pairOf = new Map<number, number>();
      pp.forEach(([a, b], q) => {
        pairOf.set(a, q);
        pairOf.set(b, q);
      });
      const gr = grupy(ord, pairOf);
      const ex = gr.map((g) => (g.length === 2 && gr.length > 1 ? `(${E[g[0]!]} + ${E[g[1]!]})` : g.map((i) => E[i]).join(" + "))).join(" + ");
      const mids = gr.length > 1 && gr.some((g) => g.length === 2) ? ` = ${gr.map((g) => g.reduce((a, i) => a + E[i]!, 0)).join(" + ")}` : "";
      lines.push({ t: `wydatki: ${ex}${mids} = ${sumE}`, c: P.y });
      bracket = { x: B - sumE, w: sumE, y: k >= 2 ? yB + hB + 6 : yE + hE + 6, label: `razem ${zl(sumE)}` };
      if (k >= 2) lines.push({ t: `${B} − ${sumE} = ${B - sumE}`, c: P.text });
    }
  } else if (wariant === "zamiana") {
    const a = E[0]!;
    // k = 0: B − a (dobrze); k = 1: a − B (zamiana)
    const odj = k === 0 ? B : a;
    const odjN = k === 0 ? a : B;
    budzetW = odj;
    budzetX = big - odj;
    pieces.push({ key: "e0", x: big - odjN, w: odjN, y: yE, h: hE, label: `${odjN}`, tone: k === 0 ? "wydatek" : "blad" });
    reszta = odj - odjN;
    if (reszta < 0) overhang = { x: big - odjN, w: odjN - odj };
    lines.push({ t: `${B} − ${a} = ${B - a}`, c: k === 0 ? P.accent : P.text });
    if (k >= 1) {
      lines.push({ t: `${a} − ${B} = ?`, c: P.warn });
      lines.push({ t: `od ${a} nie da się zabrać ${B}`, c: P.warn });
    }
  } else {
    // nawias: (B − e1) − e2 oraz B − (e1 − e2)
    const [e1, e2] = [E[0]!, E[1]!];
    const dobrze = B - e1 - e2;
    const zle = B - (e1 - e2);
    if (k === 0) {
      pieces.push({ key: "e0", x: B - e1, w: e1, y: yE, h: hE, label: `${e1}`, tone: "wydatek" });
      pieces.push({ key: "e1", x: B - e1 - e2 - 10 / u, w: e2, y: yE, h: hE, label: `${e2}`, tone: "wydatek" });
      lines.push({ t: `(${B} − ${e1}) − ${e2} = ?`, c: P.text });
      lines.push({ t: `${B} − (${e1} − ${e2}) = ?`, c: P.text });
    } else if (k === 1) {
      pieces.push({ key: "e0", x: B - e1, w: e1, y: yB, h: hB, label: `−${e1}`, tone: "wydatek", cut: true });
      pieces.push({ key: "e1", x: B - e1 - e2, w: e2, y: yB, h: hB, label: `−${e2}`, tone: "wydatek", cut: true });
      reszta = dobrze;
      lines.push({ t: `(${B} − ${e1}) − ${e2} = ${B - e1} − ${e2} = ${dobrze}`, c: P.accent });
      lines.push({ t: `${B} − (${e1} − ${e2}) = ?`, c: P.text });
    } else {
      // najpierw nawias: e1 − e2 – z paska e1 „oddajemy” e2, od budżetu odcinamy tylko różnicę
      pieces.push({ key: "e0", x: B - e1, w: e1, y: yE, h: hE, label: `${e1}`, tone: "wydatek" });
      pieces.push({ key: "e1", x: B - e1, w: e2, y: yE, h: hE, label: `−${e2}`, tone: "oddane" });
      pieces.push({ key: "c", x: B - (e1 - e2), w: e1 - e2, y: yB, h: hB, label: `−${e1 - e2}`, tone: "blad", cut: true });
      reszta = zle;
      lines.push({ t: `(${B} − ${e1}) − ${e2} = ${dobrze}`, c: P.accent });
      lines.push({ t: `${B} − (${e1} − ${e2}) = ${B} − ${e1 - e2} = ${zle}`, c: P.warn });
      lines.push({ t: `${dobrze} ≠ ${zle} – nawias zmienia wynik!`, c: P.warn });
    }
  }

  const swapE = (i: number) => {
    if (!canSwap) return;
    if (wyb === null) return setWyb(i);
    if (wyb === i) return setWyb(null);
    const pa = ord.indexOf(wyb);
    const pb = ord.indexOf(i);
    const next = [...ord];
    next[pa] = i;
    next[pb] = wyb;
    setOrder(next);
    setWyb(null);
  };

  const buttons: Btn[] = [];
  if (k < maxK) buttons.push({ key: "dalej", label: "Dalej ▸", tone: "accent", on: () => scene.setValue("krok", k + 1) });
  if (k > 0) buttons.push({ key: "reset", label: "↺ od początku", tone: "muted", on: () => scene.setValue("krok", 0) });

  const resztaW = Math.max(0, reszta) * u;
  const yZ = bracket && k < 2 ? 276 : 262;
  const lh = lines.length > 3 ? 28 : narrow ? 30 : 32;
  const odjLabel = wariant === "zamiana" ? `odjemna: ${budzetW}` : `${zl(B)} na start`;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={lines[0]?.t ?? "odejmowanie"}>
      <style>{STYLE}</style>

      {/* odjemna (budżet) */}
      <SvgPart id="budzet" anchor={[X(budzetX) + 14, yB - 4]}>
        <g>
          <text
            x={wariant === "zamiana" ? W - M : X(budzetX)}
            y={yB - 12}
            textAnchor={wariant === "zamiana" ? "end" : "start"}
            fontSize={17}
            fontWeight={700}
            fill={P.x}
            fontFamily={FONT}
          >
            {odjLabel}
          </text>
          <rect
            className={anim}
            x={X(budzetX) + 1}
            y={yB}
            width={Math.max(2, budzetW * u - 2)}
            height={hB}
            rx={8}
            fill={P.x}
            fillOpacity={0.2}
            stroke={P.x}
            strokeWidth={1.8}
          />
        </g>
      </SvgPart>

      {/* reszta */}
      <SvgPart id="reszta" anchor={[X(budzetX) + 16, yB + hB + 4]}>
        {reszta >= 0 && resztaW > 0 && (
          <g>
            <rect x={X(budzetX) + 3} y={yB + 3} width={Math.max(0, resztaW - 6)} height={hB - 6} rx={6} fill="none" stroke={k === maxK ? P.accent : P.line} strokeWidth={2} strokeDasharray={k === maxK ? undefined : "5 4"} />
            {resztaW > 54 && (
              <text x={X(budzetX) + resztaW / 2} y={yB + hB / 2 + 8} textAnchor="middle" fontSize={resztaW > 120 ? 22 : 18} fontWeight={700} fill={k === maxK ? P.accent : P.text} fontFamily={FONT}>
                {resztaW > 150 ? `zostaje ${reszta}` : reszta}
              </text>
            )}
          </g>
        )}
        {reszta < 0 && (
          <text x={X(budzetX) + (budzetW * u) / 2} y={yB + hB / 2 + 8} textAnchor="middle" fontSize={22} fontWeight={700} fill={P.x} fontFamily={FONT}>
            {budzetW}
          </text>
        )}
        {overhang && (
          <g>
            <rect x={X(overhang.x) + 1} y={yB} width={overhang.w * u - 2} height={hB} rx={8} fill={P.warn} fillOpacity={0.1} stroke={P.warn} strokeWidth={2} strokeDasharray="6 5" />
            <text x={X(overhang.x) + (overhang.w * u) / 2} y={yB + hB / 2 + 7} textAnchor="middle" fontSize={narrow ? 16 : 19} fontWeight={700} fill={P.warn} fontFamily={FONT}>
              {overhang.w * u > 150 ? `brakuje ${overhang.w}!` : `−${overhang.w}?`}
            </text>
          </g>
        )}
      </SvgPart>

      {/* wydatki / odjemnik */}
      <text x={M} y={yE - 10} fontSize={15} fill={P.muted} fontFamily={FONT}>
        {wariant === "zamiana" ? "odjemnik" : canSwap ? "wydatki – kliknij dwa, żeby zamienić" : "wydatki"}
      </text>
      <SvgPart id="wydatek" anchor={[X(pieces[0] ? pieces[0].x + pieces[0].w : B) - 14, yE + hE + 4]}>
        {pieces.map((p) => {
          const col = p.tone === "wydatek" ? P.y : P.warn;
          const w = p.w * u;
          const idx = p.key.startsWith("e") ? Number(p.key.slice(1)) : -1;
          const picked = wyb === idx && canSwap;
          return (
            <g
              key={p.key}
              className={`${anim}${canSwap ? " pp-bar" : ""}`}
              style={{ transform: `translate(${X(p.x)}px, ${p.y - (picked ? 10 : 0)}px)` }}
              role={canSwap ? "button" : undefined}
              aria-label={canSwap ? `wydatek ${p.label}` : undefined}
              onClick={(e) => {
                if (!canSwap) return;
                e.stopPropagation();
                swapE(idx);
              }}
            >
              <rect
                x={1}
                y={0}
                width={Math.max(2, w - 2)}
                height={p.h}
                rx={7}
                fill={p.cut ? "#0b0a1c" : col}
                fillOpacity={p.cut ? 0.55 : p.tone === "oddane" ? 0.06 : 0.3}
                stroke={picked ? P.accent : col}
                strokeWidth={picked ? 3 : 1.8}
                strokeDasharray={p.cut || p.tone === "oddane" ? "6 4" : undefined}
              />
              {w > 26 && (
                <text x={w / 2} y={p.h / 2 + 7} textAnchor="middle" fontSize={w > 60 ? 20 : 16} fontWeight={700} fill={p.tone === "wydatek" ? P.text : P.warn} fontFamily={FONT}>
                  {p.label}
                </text>
              )}
              {p.tone === "oddane" && (
                <text x={w / 2} y={p.h + 18} textAnchor="middle" fontSize={14} fill={P.warn} fontFamily={FONT}>
                  oddane?
                </text>
              )}
            </g>
          );
        })}
        {bracket && (
          <g className={anim} style={{ pointerEvents: "none" }}>
            <path d={`M${X(bracket.x) + 3},${bracket.y} v9 H${X(bracket.x + bracket.w) - 3} v-9`} fill="none" stroke={P.y} strokeWidth={2.2} />
            <text x={Math.max(M + 60, Math.min(W - M - 60, X(bracket.x + bracket.w / 2)))} y={bracket.y + 30} textAnchor="middle" fontSize={17} fontWeight={700} fill={P.y} fontFamily={FONT}>
              {bracket.label}
            </text>
          </g>
        )}
      </SvgPart>

      {/* zapis */}
      <SvgPart id="zapis" anchor={[W - M - 10, yZ + 12]}>
        {lines.map((l, i) => (
          <text key={i} x={W / 2} y={yZ + 36 + i * lh} textAnchor="middle" fontSize={fitFs(l.t, W - 2 * M, i === 0 ? (narrow ? 20 : 22) : narrow ? 19 : 21, 13)} fontWeight={i === 0 ? 600 : 700} fill={l.c} fontFamily={FONT}>
            {l.t}
          </text>
        ))}
      </SvgPart>

      <Przyciski buttons={buttons} W={W} y={H - 52} fs={narrow ? 17 : 16} id="przyciski" />
    </SvgStage>
  );
}

export default function PrzyjaznePary() {
  const tryb = String(useSceneValue("tryb", "pary"));
  if (tryb === "gauss") return <Gauss />;
  if (tryb === "wydatki") return <Wydatki />;
  return <Pary />;
}
