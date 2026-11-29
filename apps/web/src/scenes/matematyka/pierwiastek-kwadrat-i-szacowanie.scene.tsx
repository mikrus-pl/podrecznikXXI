/**
 * Pierwiastek jako bok kwadratu (i krawędź sześcianu), szacowanie na osi oraz iloczyn i suma pod pierwiastkiem (SVG).
 *
 * Tryby (`tryb`):
 *  - "kwadrat"  – kwadrat o polu P na kratkach; jego bok to √P. Gdy P nie jest kwadratem liczby całkowitej,
 *                 widać sąsiednie kwadraty n · n i (n+1) · (n+1), między którymi się mieści.
 *  - "szescian" – sześcian o objętości V z kostek (rzut ukośny); jego krawędź to ∛V.
 *  - "os"       – oś liczbowa z kwadratami (sześcianami) liczb całkowitych; liczba `a` trafia między dwa sąsiednie,
 *                 więc pierwiastek leży między dwiema kolejnymi liczbami całkowitymi. Opcjonalnie wyrażenie c ± √a.
 *  - "iloczyn"  – kwadrat z b płytek o polu a: pole a · b, bok √a · √b (a i b – kwadraty liczb całkowitych).
 *  - "suma"     – kontrprzykład: kwadraty o polach a i b (boki √a i √b) oraz kwadrat o polu a + b (bok √(a+b)).
 *
 * Elementy (id → YAML `parts`): zapis, pole, bok, sasiedzi, os, punkt, wyrazenie, plytka, skladniki, suma, porownanie.
 * Stan (`params` / `state` / `controls`):
 *   tryb; pokaz (etap odsłaniania, 0…; domyślnie wszystko);
 *   kwadrat: P (pole) albo bok (wtedy P = bok²), jedn ("m", "cm"…);  szescian: V albo bok (V = bok³), jedn;
 *   os: a (liczba pod pierwiastkiem), stopien (2 | 3), c (liczba w wyrażeniu c ± √a; 0 – brak), minus (c − √a), cyfry;
 *       albo skrót wyr: "a", "a,stopien", "a,stopien,c", "a,stopien,c,-" (jedna kontrolka wyboru przykładu);
 *       pokaz: 0 pytanie, 1 sąsiednie kwadraty, 2 punkt na osi, 3 przybliżenie z kalkulatora, 4 wyrażenie c ± √a;
 *   iloczyn / suma: para ("a,b", np. "4,9").
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, sup, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { Pill } from "./zegar-skoki-wspolne";
import { Klamra, Naglowek, odmiana, pierwiastek, podloga, potega, znakP, type Linia } from "./pierwiastek-kwadrat-i-szacowanie-wspolne";

const H = 440;

interface Kadr {
  W: number;
  narrow: boolean;
  anim: boolean;
  pokaz: number;
}

const jednostka = (j: string, wyk: number) => (j ? ` ${j}${wyk > 1 ? sup(wyk) : ""}` : "");

/** Linie kratek jednostkowych w prostokącie w × h pikseli (lewy dolny róg x0, yb), co `u` pikseli. */
function Kratki({ x0, yb, u, w, h, color, op = 0.5 }: { x0: number; yb: number; u: number; w: number; h: number; color: string; op?: number }) {
  let d = "";
  for (let i = 1; i * u < w - 0.5; i++) d += `M${x0 + i * u},${yb} v${-h} `;
  for (let j = 1; j * u < h - 0.5; j++) d += `M${x0},${yb - j * u} h${w} `;
  return <path d={d} fill="none" stroke={color} strokeOpacity={op} strokeWidth={1} pointerEvents="none" />;
}

/* ───────────────────────── kwadrat: pole ↔ bok ───────────────────────── */

function Kwadrat({ W, narrow, anim, pokaz, pole, jedn }: Kadr & { pole: number; jedn: string }) {
  const s = Math.sqrt(pole);
  const n = podloga(pole, 2);
  const dosk = n * n === pole;
  const m = Math.max(dosk ? n : n + 1, 4);
  const top = 92;
  const bot = H - 66;
  const S = Math.min(bot - top, W - (narrow ? 196 : 260));
  const u = S / m;
  const sT = useTween([s], 7, anim)[0] ?? s;
  const x0 = (W - m * u) / 2;
  const nazwa = znakP(pole);
  const j1 = jednostka(jedn, 1);

  const lines: Linia[] =
    pokaz <= 0
      ? [{ t: `Kwadrat o polu ${liczba(pole)}${jednostka(jedn, 2)}` }, { t: "Jaką długość ma jego bok?" }]
      : dosk
        ? [{ t: `${n} · ${n} = ${pole}` }, { t: `więc ${nazwa} = ${n}`, c: P.accent }]
        : [{ t: `${n * n} < ${pole} < ${(n + 1) * (n + 1)}` }, { t: `więc ${n} < ${nazwa} < ${n + 1}`, c: P.accent }];
  const bokTxt = pokaz <= 0 ? "bok = ?" : dosk ? `${nazwa} = ${n}${j1}` : pokaz >= 2 ? `${nazwa} ≈ ${liczba(s, 2)}${j1}` : `${nazwa}${j1}`;
  const fsS = narrow ? 15 : 14.5;

  return (
    <>
      <Naglowek id="zapis" W={W} narrow={narrow} lines={lines} />
      {/* tło: kratki jednostkowe */}
      <rect x={x0} y={bot - m * u} width={m * u} height={m * u} fill="none" stroke={P.faint} strokeWidth={1} pointerEvents="none" />
      <Kratki x0={x0} yb={bot} u={u} w={m * u} h={m * u} color={P.text} op={0.12} />

      <SvgPart id="pole" anchor={[x0 + sT * u - 16, bot - sT * u + 18]}>
        <rect x={x0} y={bot - sT * u} width={sT * u} height={sT * u} fill={P.x} fillOpacity={0.26} stroke={P.x} strokeWidth={2.5} />
        <Kratki x0={x0} yb={bot} u={u} w={sT * u} h={sT * u} color={P.x} op={0.55} />
        <Pill x={x0 + (sT * u) / 2} y={bot - (sT * u) / 2} text={`pole ${liczba(pole)}${jednostka(jedn, 2)}`} color={P.x} size={narrow ? 16 : 15.5} />
      </SvgPart>

      {!dosk && pokaz >= 1 && (
        <SvgPart id="sasiedzi" anchor={[x0 + (n + 1) * u - 16, bot - (n + 1) * u - 18]}>
          <g pointerEvents="none" fontFamily={FONT}>
            {[n, n + 1].map((k) => (
              <g key={k}>
                <rect x={x0} y={bot - k * u} width={k * u} height={k * u} fill="none" stroke={P.y} strokeWidth={2} strokeDasharray="7 5" />
                <text x={x0 - 8} y={bot - k * u + (k === n ? 16 : 4)} textAnchor="end" fontSize={fsS} fontWeight={700} fill={P.y}>
                  {`${k} · ${k} = ${k * k}`}
                </text>
              </g>
            ))}
          </g>
        </SvgPart>
      )}

      <SvgPart id="bok" anchor={[x0 + sT * u + 22, bot + 16]}>
        <Klamra x1={x0} x2={x0 + sT * u} y={bot + 14} text={bokTxt} size={narrow ? 17.5 : 17} />
      </SvgPart>
    </>
  );
}

/* ───────────────────────── sześcian: objętość ↔ krawędź ───────────────────────── */

function Szescian({ W, narrow, anim, pokaz, V, jedn }: Kadr & { V: number; jedn: string }) {
  const e = Math.cbrt(V);
  const n = podloga(V, 3);
  const dosk = n * n * n === V;
  const m = Math.max(dosk ? n : n + 1, 3);
  const top = 100;
  const bot = H - 62;
  const u = Math.min((bot - top) / (2 * m), (W - 70) / (1.732 * m));
  const eT = useTween([e], 7, anim)[0] ?? e;
  const cx = W / 2;
  const y0 = bot - eT * u;
  const pr = (x: number, y: number, z: number) => `${(cx + (x - z) * 0.866 * u).toFixed(1)},${(y0 + (x + z) * 0.5 * u - y * u).toFixed(1)}`;
  const E = eT;
  const sciany = [
    { pts: [pr(0, E, 0), pr(E, E, 0), pr(E, E, E), pr(0, E, E)], op: 0.34 },
    { pts: [pr(E, 0, 0), pr(E, E, 0), pr(E, E, E), pr(E, 0, E)], op: 0.16 },
    { pts: [pr(0, 0, E), pr(E, 0, E), pr(E, E, E), pr(0, E, E)], op: 0.24 },
  ];
  let d = "";
  for (let k = 1; k < E - 1e-6; k++) {
    d += `M${pr(k, E, 0)} L${pr(k, E, E)} L${pr(k, 0, E)} `;
    d += `M${pr(0, E, k)} L${pr(E, E, k)} L${pr(E, 0, k)} `;
    d += `M${pr(0, k, E)} L${pr(E, k, E)} L${pr(E, k, 0)} `;
  }
  const nazwa = znakP(V, 3);
  const j1 = jednostka(jedn, 1);
  const lines: Linia[] =
    pokaz <= 0
      ? [{ t: `Sześcian o objętości ${liczba(V)}${jednostka(jedn, 3)}` }, { t: "Jaką długość ma jego krawędź?" }]
      : dosk
        ? [{ t: `${n} · ${n} · ${n} = ${V}` }, { t: `więc ${nazwa} = ${n}`, c: P.accent }]
        : [{ t: `${n * n * n} < ${V} < ${(n + 1) ** 3}` }, { t: `więc ${n} < ${nazwa} < ${n + 1}`, c: P.accent }];
  const krTxt = pokaz <= 0 ? "krawędź = ?" : dosk ? `${nazwa} = ${n}${j1}` : `${nazwa}${j1}`;
  const [ax, ay] = pr(0, 0, E).split(",").map(Number) as [number, number];
  const [bx, by] = pr(E, 0, E).split(",").map(Number) as [number, number];

  return (
    <>
      <Naglowek id="zapis" W={W} narrow={narrow} lines={lines} />
      <SvgPart id="pole" anchor={[cx + 0.866 * E * u - 6, y0 - E * u * 0.5 - 16]}>
        {sciany.map((s, i) => (
          <polygon key={i} points={s.pts.join(" ")} fill={P.x} fillOpacity={s.op} stroke={P.x} strokeWidth={2.2} strokeLinejoin="round" />
        ))}
        <path d={d} fill="none" stroke={P.x} strokeOpacity={0.6} strokeWidth={1} pointerEvents="none" />
        <Pill x={cx} y={y0 - E * u + E * u * 0.5} text={`objętość ${liczba(V)}${jednostka(jedn, 3)}`} color={P.x} size={narrow ? 16 : 15.5} />
      </SvgPart>
      <SvgPart id="bok" anchor={[ax - 20, ay - 8]}>
        <g pointerEvents="none" fontFamily={FONT}>
          <line x1={ax - 3} y1={ay + 8} x2={bx - 3} y2={by + 8} stroke={P.accent} strokeWidth={3.2} strokeLinecap="round" />
          <text x={(ax + bx) / 2 - 12} y={(ay + by) / 2 + 30} textAnchor="end" fontSize={narrow ? 17.5 : 17} fontWeight={700} fill={P.accent}>
            {krTxt}
          </text>
        </g>
      </SvgPart>
    </>
  );
}

/* ───────────────────────── oś: szacowanie między liczbami całkowitymi ───────────────────────── */

function Os({ W, narrow, anim, pokaz, a, st, c, minus, cyfry }: Kadr & { a: number; st: number; c: number; minus: boolean; cyfry: number }) {
  const A = st === 2 ? Math.max(0, a) : a;
  const val = pierwiastek(A, st);
  const lo = podloga(A, st);
  const dosk = potega(lo, st) === A;
  const hi = dosk ? lo : lo + 1;
  const hasC = c !== 0;
  const w = minus ? c - val : c + val;
  const wlo = minus ? c - hi : c + lo;
  const whi = minus ? c - lo : c + hi;
  const pts = hasC ? [lo, hi, c, wlo, whi] : [lo, hi];
  let mn = Math.min(...pts) - 1;
  let mx = Math.max(...pts) + 1;
  if (st === 2) mn = Math.max(0, mn);
  while (mx - mn < 6) {
    mx++;
    if (mx - mn < 6 && (st === 3 || mn > 0)) mn--;
  }
  const xL = narrow ? 30 : 64;
  const xR = W - xL;
  const unit = (xR - xL) / (mx - mn);
  const X = (v: number) => xL + (v - mn) * unit;
  const axisY = hasC ? 250 : 275;
  const [vT = val, wT = w] = useTween([val, w], 7, anim);
  const nazwa = znakP(A, st);
  const wyr = `${liczba(c)} ${minus ? "−" : "+"} ${nazwa}`;
  const pelne = unit >= (mn < 0 ? 104 : 80);
  const rodzaj = st === 3 ? "sześcianami" : "kwadratami";
  const nier = `${liczba(potega(lo, st))} < ${liczba(A)} < ${liczba(potega(hi, st))}`;

  const lines: Linia[] = dosk
    ? [{ t: `${nazwa} = ${liczba(lo)}` }, { t: `bo ${lo < 0 ? `(${liczba(lo)})` : lo}${sup(st)} = ${liczba(A)}`, c: P.accent }]
    : pokaz <= 0
      ? [{ t: `Między jakimi liczbami całkowitymi leży ${nazwa}?` }, { t: `nad osią: ${st === 3 ? "sześciany" : "kwadraty"} liczb całkowitych` }]
      : pokaz === 1
        ? [{ t: nier }, { t: `${liczba(A)} leży między sąsiednimi ${rodzaj}` }]
        : pokaz === 2
          ? [{ t: nier }, { t: `więc ${liczba(lo)} < ${nazwa} < ${liczba(hi)}`, c: P.accent }]
          : pokaz === 3 || !hasC
            ? [{ t: `${liczba(lo)} < ${nazwa} < ${liczba(hi)}` }, { t: `kalkulator: ${nazwa} ≈ ${liczba(val, cyfry)}`, c: P.accent }]
            : [{ t: `${liczba(lo)} < ${nazwa} < ${liczba(hi)}` }, { t: `więc ${liczba(wlo)} < ${wyr} < ${liczba(whi)}`, c: P.y }];
  if (narrow && lines[0] && lines[0].t.length > 40) lines[0] = { t: `Między jakimi liczbami leży ${nazwa}?` };

  const ticks: number[] = [];
  for (let t = mn; t <= mx; t++) ticks.push(t);
  const fsN = narrow ? 17 : 16;
  const fsP = narrow ? 15.5 : 14;
  const showExpr = hasC && pokaz >= 4 && !dosk;
  const pillX = Math.min(xR - 44, Math.max(xL + 44, X(vT)));
  const midArc = (X(c) + X(wT)) / 2;

  return (
    <>
      <Naglowek id="zapis" W={W} narrow={narrow} lines={lines} />

      <SvgPart id="sasiedzi" anchor={[X(hi) + 22, axisY - 52]}>
        <g pointerEvents="none" fontFamily={FONT}>
          {ticks.map((t) => {
            const on = pokaz >= 1 && !dosk && (t === lo || t === hi);
            return (
              <text key={t} x={X(t)} y={axisY - 26} textAnchor="middle" fontSize={on ? fsP + 2 : fsP} fontWeight={on ? 800 : 500} fill={on ? P.accent : P.muted}>
                {pelne ? `${t < 0 ? `(${liczba(t)})` : t}${sup(st)} = ${liczba(potega(t, st))}` : liczba(potega(t, st))}
              </text>
            );
          })}
          {pokaz >= 1 && !dosk && (
            <>
              <path d={`M${X(lo)},${axisY - 46} L${X(lo)},${axisY - 60} H${X(hi)} V${axisY - 46}`} fill="none" stroke={P.x} strokeWidth={1.6} strokeOpacity={0.8} />
              <Pill x={(X(lo) + X(hi)) / 2} y={axisY - 62} text={liczba(A)} color={P.x} size={narrow ? 16.5 : 16} />
            </>
          )}
        </g>
      </SvgPart>

      <SvgPart id="os" anchor={[xL + 6, axisY + 44]}>
        <g pointerEvents="none" fontFamily={FONT}>
          <line x1={xL - 14} y1={axisY} x2={xR + 14} y2={axisY} stroke={P.line} strokeWidth={2} />
          <path d={`M${xR + 14},${axisY} l-9,-5 M${xR + 14},${axisY} l-9,5`} stroke={P.line} strokeWidth={2} fill="none" />
          {ticks.map((t) => (
            <g key={t}>
              <line x1={X(t)} y1={axisY - 7} x2={X(t)} y2={axisY + 7} stroke={P.line} strokeWidth={2} />
              <text x={X(t)} y={axisY + 26} textAnchor="middle" fontSize={fsN} fontWeight={pokaz >= 2 && (t === lo || t === hi) ? 800 : 500} fill={pokaz >= 2 && (t === lo || t === hi) ? P.accent : P.text}>
                {liczba(t)}
              </text>
            </g>
          ))}
        </g>
      </SvgPart>

      {pokaz >= 2 && (
        <SvgPart id="punkt" anchor={[X(vT) + 24, axisY - 6]}>
          <g pointerEvents="none">
            {!dosk && <line x1={X(lo)} y1={axisY} x2={X(hi)} y2={axisY} stroke={P.accent} strokeWidth={5} strokeOpacity={0.45} strokeLinecap="round" />}
            <circle cx={X(vT)} cy={axisY} r={7} fill={P.accent} stroke="#0b0a1c" strokeWidth={2} />
            {!showExpr && (
              <>
                <line x1={X(vT)} y1={axisY + 9} x2={pillX} y2={axisY + 42} stroke={P.accent} strokeWidth={1.5} strokeOpacity={0.7} />
                <Pill x={pillX} y={axisY + 54} text={pokaz >= 3 && !dosk ? `${nazwa} ≈ ${liczba(val, cyfry)}` : nazwa} color={P.accent} size={narrow ? 17.5 : 17} />
              </>
            )}
          </g>
        </SvgPart>
      )}

      {showExpr && (
        <SvgPart id="wyrazenie" anchor={[X(wT) + 24, axisY + 60]}>
          <g pointerEvents="none" fontFamily={FONT}>
            <line x1={X(wlo)} y1={axisY} x2={X(whi)} y2={axisY} stroke={P.y} strokeWidth={5} strokeOpacity={0.55} strokeLinecap="round" />
            <path d={`M${X(c)},${axisY + 34} Q${midArc},${axisY + 150} ${X(wT)},${axisY + 34}`} fill="none" stroke={P.y} strokeWidth={2.2} strokeDasharray="6 5" />
            <circle cx={X(c)} cy={axisY} r={5} fill={P.text} />
            <circle cx={X(wT)} cy={axisY} r={7} fill={P.y} stroke="#0b0a1c" strokeWidth={2} />
            <Pill x={midArc} y={axisY + 96} text={`${minus ? "−" : "+"} ${nazwa}`} color={P.accent} size={narrow ? 16.5 : 16} />
            <Pill x={Math.min(xR - 56, Math.max(xL + 56, X(wT)))} y={axisY + 54} text={wyr} color={P.y} size={narrow ? 17.5 : 17} />
          </g>
        </SvgPart>
      )}
    </>
  );
}

/* ───────────────────────── iloczyn: √(a · b) = √a · √b ───────────────────────── */

function Iloczyn({ W, narrow, pokaz, a, b }: Kadr & { a: number; b: number }) {
  const ra = Math.max(1, Math.round(Math.sqrt(a)));
  const rb = Math.max(1, Math.round(Math.sqrt(b)));
  const A = ra * ra;
  const B = rb * rb;
  const n = ra * rb;
  const top = 92;
  const bot = H - 66;
  const S = Math.min(bot - top, W - 70);
  const u = S / n;
  const t = ra * u; // bok płytki
  const x0 = (W - S) / 2;
  const rows = pokaz <= 1 ? 1 : rb;
  const cols = pokaz <= 0 ? 1 : rb;
  const pl = (k: number) => odmiana(k, ["płytka", "płytki", "płytek"]);
  const lines: Linia[] =
    pokaz <= 0
      ? [{ t: `Jedna płytka ma pole ${A}` }, { t: `jej bok: ${znakP(A)} = ${ra}`, c: P.accent }]
      : pokaz === 1
        ? [{ t: `W rzędzie: ${rb} ${pl(rb)} o boku ${ra}` }, { t: `długość rzędu: ${rb} · ${ra} = ${n}`, c: P.accent }]
        : pokaz === 2
          ? [{ t: `${rb} · ${rb} = ${B} ${pl(B)}, każda o polu ${A}` }, { t: `pole dużego kwadratu: ${A} · ${B} = ${A * B}`, c: P.x }]
          : [{ t: `${znakP(`${A} · ${B}`)} = ${znakP(A * B)} = ${n}` }, { t: `${znakP(A)} · ${znakP(B)} = ${ra} · ${rb} = ${n} – to samo!`, c: P.accent }];
  const bokTxt = pokaz <= 0 ? `${znakP(A)} = ${ra}` : pokaz < 3 ? `${rb} · ${ra} = ${n}` : `${znakP(A)} · ${znakP(B)} = ${n}`;
  const tiles: { i: number; j: number }[] = [];
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) tiles.push({ i, j });

  return (
    <>
      <Naglowek id="zapis" W={W} narrow={narrow} lines={lines} />
      <rect x={x0} y={bot - S} width={S} height={S} fill="none" stroke={P.faint} strokeWidth={1.2} strokeDasharray="5 5" pointerEvents="none" />
      <SvgPart id="pole" anchor={[x0 + cols * t - 16, bot - rows * t + 18]}>
        {tiles.map(({ i, j }) => (
          <g key={`${i},${j}`}>
            <rect x={x0 + i * t} y={bot - (j + 1) * t} width={t} height={t} fill={P.x} fillOpacity={i === 0 && j === 0 ? 0.42 : 0.2} stroke={P.x} strokeWidth={2.2} />
            {u >= 9 && <Kratki x0={x0 + i * t} yb={bot - j * t} u={u} w={t} h={t} color={P.x} op={0.45} />}
          </g>
        ))}
        {pokaz >= 2 && <Pill x={x0 + S / 2} y={bot - S / 2} text={`pole ${A} · ${B} = ${A * B}`} color={P.x} size={narrow ? 16.5 : 16} />}
      </SvgPart>
      <SvgPart id="plytka" anchor={[x0 + t / 2, bot - t - 18]}>
        <rect x={x0} y={bot - t} width={t} height={t} fill="none" stroke={P.text} strokeWidth={2.6} pointerEvents="none" />
        {pokaz < 2 && t >= 44 && (
          <text x={x0 + t / 2} y={bot - t / 2} dy="0.36em" textAnchor="middle" fontSize={narrow ? 17.5 : 17} fontWeight={800} fill={P.text} fontFamily={FONT} pointerEvents="none">
            {A}
          </text>
        )}
      </SvgPart>
      <SvgPart id="bok" anchor={[x0 + cols * t + 22, bot + 16]}>
        <Klamra x1={x0} x2={x0 + cols * t} y={bot + 14} text={bokTxt} size={narrow ? 17.5 : 17} />
      </SvgPart>
    </>
  );
}

/* ───────────────────────── suma: √(a + b) ≠ √a + √b ───────────────────────── */

function Suma({ W, narrow, anim, pokaz, a, b }: Kadr & { a: number; b: number }) {
  const ra = Math.max(1, Math.round(Math.sqrt(a)));
  const rb = Math.max(1, Math.round(Math.sqrt(b)));
  const A = ra * ra;
  const B = rb * rb;
  const C = A + B;
  const s = Math.sqrt(C);
  const sn = podloga(C, 2);
  const dosk = sn * sn === C;
  const L = ra + rb; // „błędny” bok
  const gap = narrow ? 26 : 70;
  const top = 96;
  const bot = H - 104;
  const u = Math.min((W - 44 - gap) / (2 * L), (bot - top) / L);
  const lx = (W - (2 * L * u + gap)) / 2; // lewy blok: dwa kwadraty obok siebie
  const rx = lx + L * u + gap; // prawy blok: kwadrat sumy
  const tt = useTween([pokaz >= 1 ? 1 : 0], 5, anim)[0] ?? 1;
  const sTxt = dosk ? `= ${sn}` : `≈ ${liczba(s, 2)}`;
  const sum = `${A} + ${B}`;

  const lines: Linia[] =
    pokaz <= 0
      ? [{ t: `Dwa kwadraty: pola ${A} i ${B}` }, { t: `boki: ${znakP(A)} = ${ra} i ${znakP(B)} = ${rb}`, c: P.accent }]
      : pokaz === 1
        ? [{ t: `${sum} = ${C} – te same kratki w jednym kwadracie` }, { t: `jego bok: ${znakP(C)} ${sTxt}`, c: P.accent }]
        : pokaz === 2
          ? [{ t: `${znakP(sum)} ${sTxt}`, c: P.accent }, { t: `${znakP(A)} + ${znakP(B)} = ${ra} + ${rb} = ${L} – to nie to samo!`, c: P.warn }]
          : [{ t: `Bok ${L} dałby pole ${L} · ${L} = ${L * L}, a nie ${C}` }, { t: `${znakP(sum)} ≠ ${znakP(A)} + ${znakP(B)}`, c: P.warn }];
  if (narrow && pokaz === 1) lines[0] = { t: `${sum} = ${C} – te same kratki` };

  // kratki: skąd (dwa kwadraty) → dokąd (kwadrat sumy), tylko gdy suma jest kwadratem liczby całkowitej
  const cells: { x: number; y: number; col: string }[] = [];
  if (dosk) {
    for (let k = 0; k < C; k++) {
      const zA = k < A;
      const q = zA ? k : k - A;
      const side = zA ? ra : rb;
      const sx = (zA ? lx : lx + ra * u) + (q % side) * u;
      const sy = bot - (Math.floor(q / side) + 1) * u;
      const dx = rx + (k % sn) * u;
      const dy = bot - (Math.floor(k / sn) + 1) * u;
      cells.push({ x: sx + (dx - sx) * tt, y: sy + (dy - sy) * tt, col: zA ? P.x : P.y });
    }
  }
  const fs = narrow ? 16.5 : 16;
  const moved = pokaz >= 1;

  return (
    <>
      <Naglowek id="zapis" W={W} narrow={narrow} lines={lines} />

      <SvgPart id="skladniki" anchor={[lx + 14, bot - rb * u - 18]}>
        <rect x={lx} y={bot - ra * u} width={ra * u} height={ra * u} fill={P.x} fillOpacity={moved && dosk ? 0.05 : 0.24} stroke={P.x} strokeWidth={2.2} strokeDasharray={moved ? "6 5" : undefined} />
        <rect x={lx + ra * u} y={bot - rb * u} width={rb * u} height={rb * u} fill={P.y} fillOpacity={moved && dosk ? 0.05 : 0.24} stroke={P.y} strokeWidth={2.2} strokeDasharray={moved ? "6 5" : undefined} />
        {(!moved || !dosk) && (
          <>
            <Kratki x0={lx} yb={bot} u={u} w={ra * u} h={ra * u} color={P.x} />
            <Kratki x0={lx + ra * u} yb={bot} u={u} w={rb * u} h={rb * u} color={P.y} />
          </>
        )}
        <Pill x={lx + (ra * u) / 2} y={bot - (ra * u) / 2} text={String(A)} color={P.x} size={fs} />
        <Pill x={lx + ra * u + (rb * u) / 2} y={bot - (rb * u) / 2} text={String(B)} color={P.y} size={fs} />
        <Klamra x1={lx + 2} x2={lx + ra * u - 2} y={bot + 14} text={narrow ? String(ra) : `${znakP(A)} = ${ra}`} color={P.x} size={fs} />
        <Klamra x1={lx + ra * u + 2} x2={lx + L * u - 2} y={bot + 14} text={narrow ? String(rb) : `${znakP(B)} = ${rb}`} color={P.y} size={fs} />
      </SvgPart>

      {(moved || tt > 0.001) && (
        <SvgPart id="suma" anchor={[rx + s * u - 14, bot - s * u + 16]}>
          {dosk ? (
            <g pointerEvents="none">
              {cells.map((c, k) => (
                <rect key={k} x={c.x + 0.8} y={c.y + 0.8} width={u - 1.6} height={u - 1.6} rx={2} fill={c.col} fillOpacity={0.55} />
              ))}
            </g>
          ) : (
            <rect x={rx} y={bot - s * u} width={s * u} height={s * u} fill={P.accent} fillOpacity={0.16 * tt} />
          )}
          <rect x={rx} y={bot - s * u} width={s * u} height={s * u} fill="transparent" stroke={P.accent} strokeWidth={2.6} strokeOpacity={tt} />
          {tt > 0.95 && (
            <>
              <Pill x={rx + (s * u) / 2} y={bot - (s * u) / 2} text={String(C)} color={P.accent} size={fs} />
              <Klamra x1={rx} x2={rx + s * u} y={bot + 14} text={`${znakP(C)} ${sTxt}`} size={fs} />
            </>
          )}
        </SvgPart>
      )}

      {pokaz >= 2 && (
        <SvgPart id="porownanie" anchor={[rx + L * u - 12, bot + 58]}>
          <Klamra x1={lx} x2={lx + L * u} y={bot + 58} text={`${ra} + ${rb} = ${L}`} color={P.warn} size={fs} />
          <Klamra x1={rx} x2={rx + L * u} y={bot + 58} text={`${L} – za długi bok`} color={P.warn} size={fs} dash />
          {pokaz >= 3 && (
            <g pointerEvents="none" fontFamily={FONT}>
              <rect x={rx} y={bot - L * u} width={L * u} height={L * u} fill="none" stroke={P.warn} strokeWidth={2} strokeDasharray="7 6" />
              <text x={rx + L * u - 8} y={bot - L * u + 20} textAnchor="end" fontSize={fs} fontWeight={700} fill={P.warn}>
                {`${L} · ${L} = ${L * L}`}
              </text>
            </g>
          )}
        </SvgPart>
      )}
    </>
  );
}

/* ───────────────────────── scena ───────────────────────── */

const prawda = (v: unknown) => v === true || v === "true" || v === 1;

export default function PierwiastekKwadratISzacowanie() {
  const scene = useScene();
  const tryb = String(useSceneValue("tryb", "kwadrat"));
  const bok = Math.max(0, Math.round(Number(useSceneValue("bok", 0)) || 0));
  const poleP = Math.max(1, Math.round(Number(useSceneValue("P", 36)) || 36));
  const objV = Math.max(1, Math.round(Number(useSceneValue("V", 64)) || 64));
  let a = Math.round(Number(useSceneValue("a", 50)) || 0);
  let st = Number(useSceneValue("stopien", 2)) === 3 ? 3 : 2;
  let c = Math.round(Number(useSceneValue("c", 0)) || 0);
  let minus = prawda(useSceneValue<unknown>("minus", false));
  // skrót dla kontrolki wyboru przykładu: "a", "a,stopien" albo "a,stopien,c[,-]"
  const wyr = String(useSceneValue("wyr", "")).split(",").map((x) => x.trim());
  if (wyr[0]) {
    a = Math.round(Number(wyr[0]) || 0);
    st = wyr[1] === "3" ? 3 : 2;
    c = Math.round(Number(wyr[2] ?? 0) || 0);
    minus = wyr[3] === "-";
  }
  const cyfry = Math.min(4, Math.max(1, Number(useSceneValue("cyfry", 2)) || 2));
  const pokazRaw = Number(useSceneValue("pokaz", 9));
  const pokaz = Number.isFinite(pokazRaw) ? pokazRaw : 9;
  const jedn = String(useSceneValue("jedn", ""));
  const [pa = 9, pb = 16] = String(useSceneValue("para", "9,16"))
    .split(",")
    .map((x) => Math.max(1, Math.round(Number(x)) || 1));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 440, 860);
  const k: Kadr = { W, narrow: W < 600, anim: scene.motion > 0, pokaz };

  const opis =
    tryb === "szescian"
      ? "Sześcian i jego krawędź"
      : tryb === "os"
        ? "Szacowanie pierwiastka na osi liczbowej"
        : tryb === "iloczyn"
          ? "Pierwiastek z iloczynu"
          : tryb === "suma"
            ? "Pierwiastek z sumy – kontrprzykład"
            : "Kwadrat i jego bok";

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={opis}>
      {tryb === "szescian" ? (
        <Szescian {...k} V={bok > 0 ? bok ** 3 : objV} jedn={jedn} />
      ) : tryb === "os" ? (
        <Os {...k} a={a} st={st} c={c} minus={minus} cyfry={cyfry} />
      ) : tryb === "iloczyn" ? (
        <Iloczyn {...k} a={pa} b={pb} />
      ) : tryb === "suma" ? (
        <Suma {...k} a={pa} b={pb} />
      ) : (
        <Kwadrat {...k} pole={bok > 0 ? bok * bok : poleP} jedn={jedn} />
      )}
    </SvgStage>
  );
}
