/**
 * Paski ułamków (SVG): paski tej samej długości – jedna całość – jeden pod drugim.
 *
 * Tryby (`tryb`):
 * - `porownaj` – dwa paski: n1/d1 i n2/d2. Ten sam mianownik → więcej kawałków to więcej; ten sam licznik →
 *   im więcej części, tym mniejszy każdy kawałek (klamra „jeden kawałek” pod każdym paskiem).
 *   Elementy: pasek-gorny, pasek-dolny, kawalek, znak. Stan: n1, d1, n2, d2, polowa (znacznik połowy całości).
 * - `rowne` – górny pasek n/d, dolny ten sam, ale każdą część przecięto na `razy` mniejszych kawałków:
 *   zamalowana długość się nie zmienia, zmienia się liczba kawałków (n·razy)/(d·razy).
 *   Elementy: przed, po, ciecia, zapis. Stan: n, d, razy (1–6).
 * - `dodaj` – kawałki ułamka b/d dosuwają się na pasek z a/d (dzialanie "+"); gdy przekroczą całość,
 *   przechodzą na drugi pasek. Przy dzialanie "−" ostatnie b kawałków zjeżdża z paska.
 *   Elementy: pierwszy, dokladane, druga-calosc, zapis. Stan: a, b, d, dzialanie ("+" | "−"), ruch (dosuń / zabierz).
 * - `czesc` – ułamek danej wielkości: pasek (całość) dzielimy na d części, pod spodem tyle samo długości
 *   wypełnia `ile` elementów (np. 60 minut), które przy dzieleniu układają się w d równych grup.
 *   Elementy: calosc, jedna-czesc, elementy, zapis.
 *   Stan: ile (≤ 72, podzielne przez d), n, d, jednostka (np. "min"), nazwa (np. "1 godzina"), etap (0 całość, 1 dzielimy, 2 jedna część, 3 n części).
 */
import type { CSSProperties, ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useElementSize, viewWidth } from "./plansza";
import { FONT_NUM, FONT_TXT, Formula, Frac, FractionDefs, K, Note, int, nwd, useDefsIds, type Tok } from "./paski-ulamkow-wspolne";

const H = 440;
const LX = 62; // środek kolumny podpisów po lewej
const X0 = 128; // początek pasków

const css = `
.pu-mv { transition: transform .8s cubic-bezier(.45,0,.2,1), opacity .5s, fill .4s; }
.pu-fade { transition: opacity .5s, fill .4s, width .6s cubic-bezier(.45,0,.2,1); }
.pu-cut { animation: pu-cut .55s cubic-bezier(.34,1.4,.64,1) both; transform-box: fill-box; transform-origin: center; }
@keyframes pu-cut { from { transform: scaleY(0); opacity: 0; } to { transform: none; opacity: 1; } }
.pu-in { animation: pu-in .45s ease-out both; }
@keyframes pu-in { from { opacity: 0; } to { opacity: 1; } }
.pu-still .pu-mv, .pu-still .pu-fade { transition: none; }
.pu-still .pu-cut, .pu-still .pu-in { animation: none; }
@media (prefers-reduced-motion: reduce) { .pu-mv, .pu-fade { transition: none; } .pu-cut, .pu-in { animation: none; } }
`;

type Ids = ReturnType<typeof useDefsIds>;

/** Pasek-całość: tło, zamalowana długość (jeden prostokąt – widać, że długość jest ta sama), cięcia, obrys. */
function Bar({ x, y, w, h, d, n, ids, cuts, extra }: { x: number; y: number; w: number; h: number; d: number; n: number; ids: Ids; cuts?: ReactNode; extra?: ReactNode }) {
  const pw = w / d;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={K.pusty} />
      <rect className="pu-fade" x={x} y={y} width={Math.max(0, n * pw)} height={h} rx={10} fill={`url(#${ids.on})`} />
      {extra}
      {cuts ??
        Array.from({ length: d - 1 }, (_, k) => (
          <line key={`${d}-${k}`} className="pu-cut" style={{ animationDelay: `${k * 0.03}s` }} x1={x + (k + 1) * pw} x2={x + (k + 1) * pw} y1={y} y2={y + h} stroke={K.tlo} strokeWidth={d > 16 ? 3 : 5} />
        ))}
      <rect x={x} y={y} width={w} height={h} rx={10} fill="none" stroke={K.obrys} strokeWidth={2.5} />
    </g>
  );
}

/** Klamra pod odcinkiem [x1, x2] z podpisem. */
function Brace({ x1, x2, y, children, color = K.muted }: { x1: number; x2: number; y: number; children?: ReactNode; color?: string }) {
  return (
    <g>
      <path d={`M${x1},${y} L${x1},${y + 8} L${x2},${y + 8} L${x2},${y}`} fill="none" stroke={color} strokeWidth={2.5} strokeLinejoin="round" />
      {children}
    </g>
  );
}

/* ───────────────────────── porównywanie ───────────────────────── */

function Porownaj({ W, ids }: { W: number; ids: Ids }) {
  const d1 = int(useSceneValue("d1", 3), 1, 12, 3);
  const n1 = int(useSceneValue("n1", 1), 0, d1, 1);
  const d2 = int(useSceneValue("d2", 5), 1, 12, 5);
  const n2 = int(useSceneValue("n2", 1), 0, d2, 1);
  const polowa = !!useSceneValue("polowa", false);
  const BW = W - X0 - 30;
  const BH = 70;
  const yA = 44;
  const yB = 176;
  const l = n1 * d2;
  const r = n2 * d1;
  const sign = l > r ? ">" : l < r ? "<" : "=";
  const xa = X0 + (n1 / d1) * BW;
  const xb = X0 + (n2 / d2) * BW;
  const hint =
    d1 === d2 && n1 !== n2
      ? "Ten sam mianownik – kawałki są równe, więc więcej kawałków to więcej."
      : n1 === n2 && d1 !== d2 && n1 > 0
        ? "Ten sam licznik – im więcej części, tym mniejszy każdy kawałek."
        : sign === "="
          ? "Zamalowana długość jest taka sama – ułamki są równe."
          : "Porównaj zamalowane długości.";
  return (
    <g>
      <SvgPart id="pasek-gorny" anchor={[X0 + BW - 6, yA - 6]}>
        <Bar x={X0} y={yA} w={BW} h={BH} d={d1} n={n1} ids={ids} />
        <Frac x={LX} y={yA + BH / 2} n={n1} d={d1} fs={30} />
      </SvgPart>
      <SvgPart id="pasek-dolny" anchor={[X0 + BW - 6, yB - 6]}>
        <Bar x={X0} y={yB} w={BW} h={BH} d={d2} n={n2} ids={ids} />
        <Frac x={LX} y={yB + BH / 2} n={n2} d={d2} fs={30} />
      </SvgPart>
      {/* koniec zamalowanej długości – przez oba paski */}
      {n1 > 0 && <line className="pu-fade" x1={xa} x2={xa} y1={yA - 10} y2={yB + BH + 10} stroke={K.akcent} strokeWidth={2} strokeDasharray="6 6" opacity={0.75} />}
      {n2 > 0 && xb !== xa && <line className="pu-fade" x1={xb} x2={xb} y1={yA - 10} y2={yB + BH + 10} stroke={K.akcent} strokeWidth={2} strokeDasharray="6 6" opacity={0.75} />}
      <SvgPart id="kawalek" anchor={[X0 + BW / d1 + 26, yA + BH + 26]}>
        <Brace x1={X0 + 2} x2={X0 + BW / d1 - 2} y={yA + BH + 8} color={K.mianownik} />
        <text x={X0 + BW / d1 + 10} y={yA + BH + 24} fontSize={16} fontWeight={600} fill={K.muted} fontFamily={FONT_TXT} stroke={K.tlo} strokeWidth={5} paintOrder="stroke">
          {`1 kawałek = 1/${d1}`}
        </text>
        <Brace x1={X0 + 2} x2={X0 + BW / d2 - 2} y={yB + BH + 8} color={K.mianownik} />
        <text x={X0 + BW / d2 + 10} y={yB + BH + 24} fontSize={16} fontWeight={600} fill={K.muted} fontFamily={FONT_TXT} stroke={K.tlo} strokeWidth={5} paintOrder="stroke">
          {`1 kawałek = 1/${d2}`}
        </text>
      </SvgPart>
      {polowa && (
        <g>
          <line x1={X0 + BW / 2} x2={X0 + BW / 2} y1={yA - 22} y2={yB + BH + 6} stroke={K.wskaz} strokeWidth={2.5} />
          <text x={X0 + BW / 2} y={yA - 27} textAnchor="middle" fontSize={16} fontWeight={700} fill={K.wskaz} fontFamily={FONT_TXT}>
            połowa
          </text>
        </g>
      )}
      <SvgPart id="znak" anchor={[W / 2 + 120, 346]}>
        <Formula
          cx={W / 2}
          y={352}
          fs={40}
          maxW={W - 40}
          toks={[
            { t: "f", n: n1, d: d1 },
            { t: "op", v: sign },
            { t: "f", n: n2, d: d2 },
          ]}
        />
        <rect x={W / 2 - 22} y={330} width={44} height={46} fill="transparent" />
      </SvgPart>
      <Note x={W / 2} y={418} maxW={W - 30} text={hint} />
    </g>
  );
}

/* ───────────────────────── ułamki równe ───────────────────────── */

function Rowne({ W, ids }: { W: number; ids: Ids }) {
  const d = int(useSceneValue("d", 2), 1, 12, 2);
  const n = int(useSceneValue("n", 1), 0, d, 1);
  const kMax = Math.max(1, Math.floor(24 / d));
  const k = int(useSceneValue("razy", 1), 1, Math.min(6, kMax), 1);
  const BW = W - X0 - 30;
  const BH = 70;
  const yA = 44;
  const yB = 190;
  const D = d * k;
  const pw = BW / D;
  const xe = X0 + (n / d) * BW;
  // cięcia dolnego paska: stare (grube) i nowe (cieńsze, „spadają” po zmianie suwaka)
  const cuts = Array.from({ length: D - 1 }, (_, i) => {
    const j = i + 1;
    const old = j % k === 0;
    const x = X0 + j * pw;
    return old ? (
      <line key={`o${d}-${j / k}`} x1={x} x2={x} y1={yB} y2={yB + BH} stroke={K.tlo} strokeWidth={6} />
    ) : (
      <line key={`n${D}-${j}`} className="pu-cut" style={{ animationDelay: `${(i % k) * 0.08 + Math.floor(i / k) * 0.05}s` }} x1={x} x2={x} y1={yB + 4} y2={yB + BH - 4} stroke={K.tlo} strokeWidth={3} />
    );
  });
  const toks: Tok[] = [
    { t: "f", n, d },
    { t: "op", v: "=" },
  ];
  if (k > 1) toks.push({ t: "f", n: `${n}·${k}`, d: `${d}·${k}` }, { t: "op", v: "=" });
  toks.push({ t: "f", n: n * k, d: D });
  return (
    <g>
      <SvgPart id="przed" anchor={[X0 + BW - 6, yA - 6]}>
        <Bar x={X0} y={yA} w={BW} h={BH} d={d} n={n} ids={ids} />
        <Frac x={LX} y={yA + BH / 2} n={n} d={d} fs={30} />
      </SvgPart>
      <SvgPart id="po" anchor={[X0 + 18, yB + BH + 30]}>
        <Bar x={X0} y={yB} w={BW} h={BH} d={D} n={n * k} ids={ids} />
        <Frac x={LX} y={yB + BH / 2} n={n * k} d={D} fs={30} />
      </SvgPart>
      <SvgPart id="ciecia" anchor={[X0 + BW - 6, yB + BH + 30]}>
        <g>
          {cuts}
          <rect x={X0} y={yB} width={BW} height={BH} fill="transparent" />
        </g>
      </SvgPart>
      {/* ta sama zamalowana długość */}
      {n > 0 && n < d && (
        <g>
          <line x1={xe} x2={xe} y1={yA - 10} y2={yB + BH + 10} stroke={K.akcent} strokeWidth={2.5} strokeDasharray="6 6" />
          <Brace x1={X0} x2={xe} y={yA + BH + 10} color={K.akcent} />
          <text x={(X0 + xe) / 2} y={yA + BH + 44} textAnchor="middle" fontSize={16} fontWeight={600} fill={K.akcent} fontFamily={FONT_TXT}>
            ta sama długość
          </text>
        </g>
      )}
      <Note x={W / 2} y={yB + BH + 34} maxW={W - 30} text={k === 1 ? "Przesuń suwak – każdy kawałek przetniemy na mniejsze." : `Każdy kawałek przecięto na ${k} – kawałków jest ${k} razy więcej.`} />
      <SvgPart id="zapis" anchor={[W / 2 + 150, 350]}>
        <Formula cx={W / 2} y={364} fs={38} maxW={W - 40} toks={toks} />
      </SvgPart>
    </g>
  );
}

/* ───────────────────────── dodawanie i odejmowanie ───────────────────────── */

function Dodaj({ W, ids }: { W: number; ids: Ids }) {
  const d = int(useSceneValue("d", 8), 2, 12, 8);
  const minus = String(useSceneValue("dzialanie", "+")).trim() !== "+";
  const a = int(useSceneValue("a", 2), 0, d, 2);
  const b = int(useSceneValue("b", 3), 0, minus ? a : d, 3);
  const ruch = !!useSceneValue("ruch", false);
  const BW = W - X0 - 30;
  const BH = 64;
  const y1 = 40;
  const y2 = 136;
  const yS = 226;
  const pw = BW / d;
  const sum = minus ? a - b : a + b;
  const over = !minus && sum > d;
  const pos = (i: number, row: number) => ({ x: X0 + i * pw, y: row });

  // kawałki pierwszego ułamka (zostają na pasku; przy odejmowaniu ostatnie b zjeżdżają)
  const first = Array.from({ length: a }, (_, i) => {
    const gone = minus && i >= a - b;
    const p = gone && ruch ? pos(i - (a - b), yS) : pos(i, y1);
    return { key: `a${i}`, ...p, gone, delay: gone ? (i - (a - b)) * 0.1 : 0 };
  });
  // kawałki dokładane (przy dodawaniu)
  const added = minus
    ? []
    : Array.from({ length: b }, (_, j) => {
        const t = a + j;
        const p = ruch ? pos(t % d, t >= d ? y2 : y1) : pos(j, yS);
        return { key: `b${j}`, ...p, delay: j * 0.1 };
      });

  const piece = (fill: string, op = 1) => (
    <>
      <rect x={3} y={0} width={pw - 6} height={BH} rx={7} fill={fill} opacity={op} />
      <rect x={8} y={6} width={Math.max(2, pw - 16)} height={BH - 12} rx={4} fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth={1.5} opacity={op} />
      <rect x={0} y={0} width={pw} height={BH} fill="transparent" />
    </>
  );
  const mv = (x: number, y: number, delay: number): CSSProperties => ({ transform: `translate(${x}px, ${y}px)`, transitionDelay: `${delay}s` });

  const frame = (y: number, show = true) => (
    <g className="pu-fade" opacity={show ? 1 : 0}>
      <rect x={X0} y={y} width={BW} height={BH} rx={10} fill={K.pusty} stroke={K.obrys} strokeWidth={2.5} />
      {Array.from({ length: d - 1 }, (_, k) => (
        <line key={k} x1={X0 + (k + 1) * pw} x2={X0 + (k + 1) * pw} y1={y + 6} y2={y + BH - 6} stroke={K.obrys} strokeWidth={1} opacity={0.5} />
      ))}
    </g>
  );

  // podpisy po lewej
  const lab1: ReactNode = minus ? (
    ruch ? <Frac x={LX} y={y1 + BH / 2} n={sum} d={d} fs={28} /> : a === d ? (
      <text x={LX} y={y1 + BH / 2 + 12} textAnchor="middle" fontSize={34} fontWeight={700} fill={K.text} fontFamily={FONT_NUM}>1</text>
    ) : <Frac x={LX} y={y1 + BH / 2} n={a} d={d} fs={28} />
  ) : ruch && sum >= d ? (
    <text x={LX} y={y1 + BH / 2 + 12} textAnchor="middle" fontSize={34} fontWeight={700} fill={K.text} fontFamily={FONT_NUM}>1</text>
  ) : (
    <Frac x={LX} y={y1 + BH / 2} n={ruch ? sum : a} d={d} fs={28} />
  );

  const toks: Tok[] = [];
  if (minus && a === d) toks.push({ t: "n", v: 1 }, { t: "op", v: "−" }, { t: "f", n: b, d }, { t: "op", v: "=" });
  toks.push({ t: "f", n: a, d }, { t: "op", v: minus ? "−" : "+" }, { t: "f", n: b, d });
  if (ruch) {
    toks.push({ t: "op", v: "=" }, { t: "f", n: minus ? `${a}−${b}` : `${a}+${b}`, d }, { t: "op", v: "=" }, { t: "f", n: sum, d });
    if (sum > d && sum % d !== 0) toks.push({ t: "op", v: "=" }, { t: "f", c: Math.floor(sum / d), n: sum % d, d });
    else if (sum >= d && sum % d === 0) toks.push({ t: "op", v: "=" }, { t: "n", v: sum / d });
    const r = sum % d;
    const g = nwd(r, d);
    if (r > 0 && g > 1) toks.push({ t: "op", v: "=" }, { t: "f", c: sum > d ? Math.floor(sum / d) : "", n: r / g, d: d / g });
  }

  return (
    <g>
      {frame(y1)}
      {frame(y2, over && ruch)}
      <SvgPart id="pierwszy" anchor={[X0 + Math.max(1, a) * pw - 10, y1 - 4]}>
        {first.map((p) => (
          <g key={p.key} className="pu-mv" style={mv(p.x, p.y, p.delay)}>
            {piece(p.gone && ruch ? `url(#${ids.hatch})` : `url(#${ids.on})`, p.gone && ruch ? 0.45 : 1)}
          </g>
        ))}
      </SvgPart>
      <SvgPart id="dokladane" anchor={[X0 + Math.max(1, b) * pw + 18, yS + BH / 2]}>
        {added.map((p) => (
          <g key={p.key} className="pu-mv" style={mv(p.x, p.y, p.delay)}>
            {piece(`url(#${ids.hatch})`)}
          </g>
        ))}
        {minus && b > 0 && <rect x={X0 + (a - b) * pw} y={y1} width={b * pw} height={BH} fill="transparent" />}
      </SvgPart>
      {lab1}
      <SvgPart id="druga-calosc" anchor={[X0 + BW - 6, y2 - 4]}>
        <g className="pu-fade" opacity={over && ruch ? 1 : 0}>
          <Frac x={LX} y={y2 + BH / 2} n={sum - d} d={d} fs={28} />
          <rect x={X0} y={y2} width={BW} height={BH} fill="transparent" />
        </g>
      </SvgPart>
      {/* podpis wiersza kawałków dokładanych / zabranych */}
      <g className="pu-fade" opacity={b > 0 && (minus ? ruch : !ruch) ? 1 : 0.0}>
        <text x={LX - 34} y={yS + BH / 2 + 10} textAnchor="middle" fontSize={30} fontWeight={600} fill={K.muted} fontFamily={FONT_TXT}>
          {minus ? "−" : "+"}
        </text>
        <Frac x={LX + 6} y={yS + BH / 2} n={b} d={d} fs={26} />
      </g>
      {over && ruch && (
        <g className="pu-in" style={{ animationDelay: "0.9s" }}>
          <Note x={W / 2} y={y2 - 12} maxW={W - 30} fs={14} color={K.akcent} text={`Pełny pasek: ${d}/${d} = 1. Reszta – na następny pasek.`} />
        </g>
      )}
      <SvgPart id="zapis" anchor={[W / 2, 418]}>
        <Formula cx={W / 2} y={366} fs={36} maxW={W - 30} toks={toks} />
      </SvgPart>
    </g>
  );
}

/* ───────────────────────── ułamek danej wielkości ───────────────────────── */

/** 2, 3, 4 (ale nie 12–14) – „dwie grupy”, w przeciwnym razie „pięć grup”. */
const malo = (k: number) => k % 10 >= 2 && k % 10 <= 4 && (k % 100 < 12 || k % 100 > 14);

/** Siatka m kropek w prostokącie szer. w × wys. h: odstęp jak największy, ale wszystko się mieści. */
function grid(m: number, w: number, h: number) {
  for (let s = 30; s >= 5; s -= 0.5) {
    const cols = Math.max(1, Math.floor((w - 4) / s));
    const rows = Math.ceil(m / cols);
    if (rows * s <= h) return { s, cols };
  }
  return { s: 5, cols: Math.max(1, Math.floor(w / 5)) };
}

function Czesc({ W, ids }: { W: number; ids: Ids }) {
  const d = int(useSceneValue("d", 4), 1, 12, 4);
  const n = int(useSceneValue("n", 3), 0, d, 3);
  let ile = int(useSceneValue("ile", 60), 1, 72, 60);
  if (ile % d !== 0) ile = Math.max(d, ile - (ile % d)); // zawsze równe grupy
  const jedn = String(useSceneValue("jednostka", ""));
  const nazwa = String(useSceneValue("nazwa", ""));
  const etap = int(useSceneValue("etap", 0), 0, 3, 0);
  const BW = W - X0 - 30;
  const BH = 56;
  const yBar = 50;
  const yDots = 132;
  const hDots = 178;
  const m = ile / d;
  const cw = BW / d;
  const u = jedn ? ` ${jedn}` : "";
  const lit = etap >= 3 ? n : etap === 2 ? 1 : 0;
  const shown = etap >= 1 ? d : 1;

  const gAll = grid(ile, BW, hDots);
  const gCol = grid(m, cw - 8, hDots);
  const dots = Array.from({ length: ile }, (_, i) => {
    let x: number;
    let y: number;
    let s: number;
    if (etap === 0) {
      s = gAll.s;
      const rowsAll = Math.ceil(ile / gAll.cols);
      const sx = BW / Math.min(ile, gAll.cols); // kropki rozłożone na całą długość paska
      x = X0 + (i % gAll.cols) * sx + sx / 2;
      y = yDots + (hDots - rowsAll * s) / 2 + Math.floor(i / gAll.cols) * s + s / 2;
    } else {
      s = gCol.s;
      const g = Math.floor(i / m);
      const j = i % m;
      const rows = Math.ceil(m / gCol.cols);
      const sx = (cw - 8) / Math.min(m, gCol.cols);
      x = X0 + g * cw + 4 + (j % gCol.cols) * sx + sx / 2;
      y = yDots + (hDots - rows * s) / 2 + Math.floor(j / gCol.cols) * s + s / 2;
    }
    const on = Math.floor(i / m) < lit;
    return { i, x, y, r: Math.min(gAll.s, gCol.s) * 0.34, on };
  });

  const calc: Tok[] = [];
  if (etap >= 2) calc.push({ t: "n", v: ile }, { t: "txt", v: u }, { t: "op", v: ":" }, { t: "n", v: d, c: K.mianownik }, { t: "op", v: "=" }, { t: "n", v: m }, { t: "txt", v: u });
  if (etap >= 3) calc.push({ t: "txt", v: "   " }, { t: "n", v: n, c: K.licznik }, { t: "op", v: "·" }, { t: "n", v: m }, { t: "txt", v: u }, { t: "op", v: "=" }, { t: "n", v: n * m, c: K.akcent }, { t: "txt", v: u });

  return (
    <g>
      <text x={X0 + BW / 2} y={yBar - 14} textAnchor="middle" fontSize={18} fontWeight={700} fill={K.text} fontFamily={FONT_TXT}>
        {nazwa ? `${nazwa} = ${ile}${u}` : `całość = ${ile}${u}`}
      </text>
      <SvgPart id="calosc" anchor={[X0 + BW - 6, yBar + BH + 2]}>
        <Bar x={X0} y={yBar} w={BW} h={BH} d={shown} n={lit} ids={ids} />
      </SvgPart>
      {etap >= 2 && (
        <g className="pu-in">
          <Frac x={LX} y={yBar + BH / 2} n={lit} d={d} fs={28} />
        </g>
      )}
      {/* cięcia paska przedłużone w dół – granice grup */}
      {etap >= 1 &&
        Array.from({ length: d - 1 }, (_, k) => (
          <line key={`${d}-${k}`} className="pu-in" x1={X0 + (k + 1) * cw} x2={X0 + (k + 1) * cw} y1={yBar + BH + 6} y2={yDots + hDots + 6} stroke={K.obrys} strokeWidth={1.5} strokeDasharray="4 6" />
        ))}
      <SvgPart id="elementy" anchor={[X0 + BW + 4, yDots + 12]}>
        {dots.map((p) => (
          <circle key={p.i} className="pu-mv" style={{ transform: `translate(${p.x}px, ${p.y}px)`, transitionDelay: `${(p.i % m) * 0.008}s` }} cx={0} cy={0} r={p.r} fill={p.on ? K.akcent : "rgba(244,242,255,0.5)"} />
        ))}
        <rect x={X0} y={yDots} width={BW} height={hDots} fill="transparent" />
      </SvgPart>
      <SvgPart id="jedna-czesc" anchor={[X0 + cw / 2, yDots + hDots + 50]}>
        {etap >= 2 &&
          Array.from({ length: d }, (_, g) => (
            <text key={g} className="pu-in" x={X0 + g * cw + cw / 2} y={yDots + hDots + 30} textAnchor="middle" fontSize={d > 8 ? 15 : 20} fontWeight={700} fill={g < lit ? K.akcent : K.muted} fontFamily={FONT_NUM}>
              {m}
            </text>
          ))}
        <rect x={X0} y={yDots + hDots + 8} width={cw} height={30} fill="transparent" />
      </SvgPart>
      {etap >= 3 && n > 0 && <Brace x1={X0 + 2} x2={X0 + n * cw - 2} y={yDots + hDots + 38} color={K.akcent} />}
      <SvgPart id="zapis" anchor={[W / 2, 428]}>
        {etap >= 2 ? (
          <Formula cx={W / 2} y={398} fs={28} maxW={W - 30} toks={calc} />
        ) : (
          <Note x={W / 2} y={400} maxW={W - 30} fs={16} text={etap === 0 ? `${ile} ${malo(ile) ? "kropki wypełniają" : "kropek wypełnia"} całą długość paska.` : `Dzielimy całość na ${d} ${malo(d) ? "równe części" : "równych części"} – kropki układają się w ${d} ${malo(d) ? "grupy" : "grup"}.`} />
        )}
      </SvgPart>
    </g>
  );
}

export default function PaskiUlamkow() {
  const scene = useScene();
  const tryb = String(useSceneValue("tryb", "porownaj"));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 960);
  const ids = useDefsIds("pu");
  const body =
    tryb === "rowne" ? <Rowne W={W} ids={ids} /> : tryb === "dodaj" ? <Dodaj W={W} ids={ids} /> : tryb === "czesc" ? <Czesc W={W} ids={ids} /> : <Porownaj W={W} ids={ids} />;
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} className={scene.motion ? undefined : "pu-still"} role="img" aria-label="Paski ułamków tej samej długości">
      <style>{css}</style>
      <FractionDefs ids={ids} />
      {body}
    </SvgStage>
  );
}
