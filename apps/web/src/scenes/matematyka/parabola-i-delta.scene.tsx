/**
 * Parabola i wyróżnik Δ (SVG): wykres y = ax² + bx + c z suwakami a, b, c.
 *
 * Na żywo: Δ = b² − 4ac (z podstawionymi liczbami), rodzaj (Δ > 0, Δ = 0, Δ < 0) i liczba miejsc zerowych,
 * miejsca zerowe zaznaczone na osi x (dokładnie jako ułamek, gdy się da), punkt (0, c) na osi y, wierzchołek
 * i oś symetrii x = −b/(2a): miejsca zerowe leżą symetrycznie, w odległości √Δ/(2|a|) od osi – gdy Δ maleje do zera,
 * zbiegają się w wierzchołku, a gdy Δ < 0, parabola nie dotyka osi x.
 * Przykłady z lekcji ustawia `state` kroków (np. 2x² − 5x − 3, x² − 4x + 4, x² − 4x + 5).
 * Skala osi y dobiera się sama (±6, ±12 albo ±30) tak, żeby było widać wierzchołek.
 *
 * Elementy (id → YAML `parts`): parabola, delta, miejsca-zerowe, wyraz-wolny, wierzcholek, os-symetrii, os-x.
 * Stan: a, b, c (liczby; a = 0 – scena mówi, że to nie jest równanie kwadratowe), symetria (bool, domyślnie true).
 * Dodatkowe (domyślnie wyłączone – dotychczasowe osadzenia działają bez zmian; dopisał zespół M2):
 *   znak (">" | ">=" | "<" | "<=") – nierówność y ⋈ 0: część paraboli nad osią (> 0) albo pod nią (< 0) świeci,
 *   zbiór rozwiązań rysuje się na osi x (kółko pełne – miejsce zerowe należy, puste – nie należy), a w panelu
 *   zapis „x ∈ …” (nawiasy kwadratowe); element "rozwiazanie".
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, FONT_DISPLAY, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { ZbiorNaOsi, zapisZbioru, zbiorZWarunku } from "./wartosc-bezwzgledna-odleglosc-wspolne";

const H = 480;

/** Ułamek zwykły, gdy liczba ma mały mianownik (−1/2, 3, −1/3); inaczej przybliżenie dziesiętne. */
function ulamek(v: number): string {
  for (let d = 1; d <= 12; d++) {
    const p = Math.round(v * d);
    if (Math.abs(v * d - p) < 1e-9) {
      if (d === 1) return liczba(p, 0);
      // skrócony? (najmniejszy mianownik znajdujemy jako pierwszy)
      return `${p < 0 ? "−" : ""}${Math.abs(p)}/${d}`;
    }
  }
  return `≈ ${liczba(v, 2)}`;
}

/** Zapis trójmianu: 2x² − 5x − 3, x² − 9, −x² + 4x. */
function trojmian(a: number, b: number, c: number): string {
  const parts: string[] = [];
  const term = (k: number, s: string) => {
    if (k === 0) return;
    const abs = Math.abs(k);
    const coef = abs === 1 && s ? "" : liczba(abs);
    const sign = k < 0 ? "−" : "+";
    if (!parts.length) parts.push(`${k < 0 ? "−" : ""}${coef}${s}`);
    else parts.push(`${sign} ${coef}${s}`);
  };
  term(a, "x²");
  term(b, "x");
  term(c, "");
  return parts.length ? parts.join(" ") : "0";
}

/** Liczba w nawiasie, gdy ujemna (do podstawiania we wzór). */
const nw = (v: number) => (v < 0 ? `(${liczba(v)})` : liczba(v));

export default function ParabolaIDelta() {
  const scene = useScene();
  const a = Number(useSceneValue("a", 1));
  const b = Number(useSceneValue("b", -2));
  const c = Number(useSceneValue("c", -3));
  const symetria = useSceneValue<unknown>("symetria", true) !== false;
  const znakRaw = String(useSceneValue("znak", "")).trim();
  const znak = znakRaw === ">" || znakRaw === ">=" || znakRaw === "<" || znakRaw === "<=" ? znakRaw : znakRaw === "≥" ? ">=" : znakRaw === "≤" ? "<=" : "";
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 960);
  const narrow = W < 640;
  const fz = narrow ? 1.35 : 1;

  const kwadratowa = a !== 0;
  const delta = b * b - 4 * a * c;
  const rodzaj = !kwadratowa ? "brak" : Math.abs(delta) < 1e-9 ? "zero" : delta > 0 ? "plus" : "minus";
  const p = kwadratowa ? -b / (2 * a) : 0;
  const q = kwadratowa ? -delta / (4 * a) : 0;
  const roots: number[] =
    rodzaj === "plus"
      ? [(-b - Math.sqrt(delta)) / (2 * a), (-b + Math.sqrt(delta)) / (2 * a)].sort((u, v) => u - v)
      : rodzaj === "zero"
        ? [p]
        : !kwadratowa && b !== 0
          ? [-c / b]
          : [];

  /* ── obszar wykresu ── */
  const L = narrow ? 16 : 30;
  const R = narrow ? W - 16 : W - 340;
  const T = narrow ? 62 : 72;
  const B = narrow ? 304 : H - 30;
  const pw = R - L;
  const ph = B - T;
  const XM = narrow ? 7.5 : 8.5;
  const need = Math.max(3, kwadratowa ? Math.abs(q) * 1.12 : 0, Math.abs(c) * 1.12);
  const ymT = need <= 6 ? 6 : need <= 12 ? 12 : 30;
  const [ym] = useTween([ymT], 5, scene.motion > 0) as [number];
  const X = (v: number) => L + ((v + XM) / (2 * XM)) * pw;
  const Y = (v: number) => B - ((v + ym) / (2 * ym)) * ph;
  const x0 = X(0);
  const y0 = Y(0);
  const f = (x: number) => a * x * x + b * x + c;

  let d = "";
  const NP = 160;
  for (let i = 0; i <= NP; i++) {
    const x = -XM + (2 * XM * i) / NP;
    const y = Math.max(-ym * 3, Math.min(ym * 3, f(x)));
    d += `${i ? "L" : "M"}${X(x).toFixed(1)},${Y(y).toFixed(1)}`;
  }

  /* ── nierówność (opcjonalnie) ── */
  const spelnia = (x: number) => {
    const v = f(x);
    const z = Math.abs(v) < 1e-9 ? 0 : v;
    return znak === ">" ? z > 0 : znak === ">=" ? z >= 0 : znak === "<" ? z < 0 : z <= 0;
  };
  const Zn = znak ? zbiorZWarunku(spelnia, roots) : [];
  let dZn = "";
  if (znak) {
    let pen = false;
    for (let i = 0; i <= NP * 2; i++) {
      const x = -XM + (XM * i) / NP;
      const yv = f(x);
      const ok = (spelnia(x) || roots.some((r) => Math.abs(r - x) < (XM / NP) * 1.01)) && Math.abs(yv) < ym * 3;
      if (ok) {
        dZn += `${pen ? "L" : "M"}${X(x).toFixed(1)},${Y(Math.max(-ym * 3, Math.min(ym * 3, yv))).toFixed(1)}`;
        pen = true;
      } else pen = false;
    }
  }
  const znakT = znak === ">=" ? "≥" : znak === "<=" ? "≤" : znak;

  const yStep = ymT === 6 ? (narrow ? 2 : 1) : ymT === 12 ? (narrow ? 4 : 2) : narrow ? 10 : 5;
  const xTicks: number[] = [];
  for (let v = -Math.floor(XM); v <= Math.floor(XM); v++) if (v !== 0) xTicks.push(v);
  const yTicks: number[] = [];
  for (let v = -ymT; v <= ymT; v += yStep) if (v !== 0 && Math.abs(v) < ym * 0.98) yTicks.push(v);
  const xLabelEvery = narrow ? 2 : 1;

  /* ── kolory rodzaju Δ ── */
  const deltaColor = rodzaj === "plus" ? P.accent : rodzaj === "zero" ? P.y : rodzaj === "minus" ? P.warn : P.muted;

  /* ── panel ── */
  const panelX = narrow ? 14 : W - 318;
  const panelW = narrow ? W - 28 : 300;
  const py0 = narrow ? 330 : 82;
  const rowH = narrow ? 28 : 30;
  const fs = narrow ? 22 : 18;
  type Row = { t: string; c?: string; bold?: boolean };
  const rows: Row[] = [];
  if (!kwadratowa) {
    rows.push({ t: "a = 0 – to nie jest", c: P.warn, bold: true });
    rows.push({ t: "równanie kwadratowe", c: P.warn, bold: true });
    rows.push({ t: b !== 0 ? `zostaje prosta, x = ${ulamek(-c / b)}` : "zostaje stała – bez x", c: P.muted });
  } else {
    if (narrow) rows.push({ t: `Δ = ${nw(b)}² − 4 · ${nw(a)} · ${nw(c)}`, bold: true });
    else {
      rows.push({ t: "Δ = b² − 4ac", bold: true });
      rows.push({ t: `= ${nw(b)}² − 4 · ${nw(a)} · ${nw(c)}` });
    }
    const ac4 = 4 * a * c;
    rows.push({ t: `= ${liczba(b * b)} − ${nw(ac4)} = ${liczba(delta)}`, c: deltaColor, bold: true });
    if (rodzaj === "plus") {
      const sq = Math.sqrt(delta);
      const exact = Math.abs(sq - Math.round(sq)) < 1e-9;
      const xs = `x₁ = ${ulamek(roots[0]!)} i x₂ = ${ulamek(roots[1]!)}`;
      if (narrow) rows.push({ t: `√Δ ${exact ? "=" : "≈"} ${liczba(sq, 2)}:  ${xs}`, c: P.accent, bold: true });
      else {
        rows.push({ t: `√Δ ${exact ? "=" : "≈"} ${liczba(sq, 2)} → dwa rozwiązania`, c: P.accent });
        rows.push({ t: xs, c: P.accent, bold: true });
      }
    } else if (rodzaj === "zero") {
      if (!narrow) rows.push({ t: "√Δ = 0 → jedno rozwiązanie", c: P.y });
      rows.push({ t: `x₀ = −b/(2a) = ${ulamek(p)}`, c: P.y, bold: true });
    } else {
      if (!narrow) rows.push({ t: "√Δ nie istnieje w ℝ", c: P.warn });
      rows.push({ t: narrow ? "√Δ nie istnieje – brak miejsc zerowych" : "brak miejsc zerowych", c: P.warn, bold: true });
    }
  }
  if (znak && kwadratowa) {
    rows.push({ t: `${trojmian(a, b, c)} ${znakT} 0`, c: P.text, bold: true });
    const fmtU = (v: number) => {
      const u = ulamek(v);
      return u.startsWith("≈") ? liczba(v, 2) : u;
    };
    rows.push({ t: `x ∈ ${zapisZbioru(Zn, "kwadratowe", fmtU)}`, c: Zn.length ? P.accent : P.warn, bold: true });
  }
  const pills = [
    { k: "plus", t: "Δ > 0", n: "2", c: P.accent },
    { k: "zero", t: "Δ = 0", n: "1", c: P.y },
    { k: "minus", t: "Δ < 0", n: "0", c: P.warn },
  ];
  const pillsY = py0 + rows.length * rowH + (narrow ? 4 : 14);
  const pillW = narrow ? Math.min(130, (panelW - 16) / 3) : 92;
  const pillGap = 8;
  const pillsX0 = narrow ? W / 2 - (3 * pillW + 2 * pillGap) / 2 : panelX;

  // znacznik paraboli: widoczny punkt wykresu na prawo od wierzchołka
  let parAnchor: [number, number] = [X(XM * 0.5), Y(0) - 30];
  for (let k = 4; k <= 60; k++) {
    const x = (kwadratowa ? p : 0) + k * 0.25;
    if (Math.abs(x) < XM * 0.85 && Math.abs(f(x)) < ym * 0.75) {
      parAnchor = [X(x) + 26, Y(f(x))];
      break;
    }
  }
  const vVisible = kwadratowa && Math.abs(q) < ym * 0.97 && Math.abs(p) < XM;
  const cVisible = Math.abs(c) < ym * 0.97;
  const spread = rodzaj === "plus" ? Math.sqrt(delta) / (2 * Math.abs(a)) : 0;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Wykres funkcji y = ${trojmian(a, b, c)}, delta ${liczba(delta)}`}>
      <defs>
        <clipPath id="pd-plot">
          <rect x={L} y={T} width={pw} height={ph} />
        </clipPath>
      </defs>

      {/* nagłówek */}
      <text x={18} y={38} fontSize={narrow ? 24 : 23} fontWeight={700} fill={P.text} fontFamily={FONT_DISPLAY} pointerEvents="none">
        y = {trojmian(a, b, c)}
      </text>
      {!narrow && (
        <text x={W - 18} y={38} textAnchor="end" fontSize={17} fill={P.muted} fontFamily={FONT} pointerEvents="none">
          a = {liczba(a)} · b = {liczba(b)} · c = {liczba(c)}
        </text>
      )}

      {/* siatka */}
      <g clipPath="url(#pd-plot)" pointerEvents="none">
        {xTicks.map((v) => (
          <line key={`gx${v}`} x1={X(v)} x2={X(v)} y1={T} y2={B} stroke={P.grid} />
        ))}
        {yTicks.map((v) => (
          <line key={`gy${v}`} x1={L} x2={R} y1={Y(v)} y2={Y(v)} stroke={P.grid} />
        ))}
      </g>

      {/* oś y */}
      <g pointerEvents="none">
        <line x1={x0} x2={x0} y1={B} y2={T - 6} stroke={P.line} strokeWidth={2.5} />
        <path d={`M${x0},${T - 10} l-7,14 h14 Z`} fill={P.line} />
        {yTicks.map((v) => (
          <g key={`ty${v}`}>
            <line x1={x0 - 5} x2={x0 + 5} y1={Y(v)} y2={Y(v)} stroke={P.line} strokeWidth={1.5} />
            <text x={x0 - 9} y={Y(v) + 5} textAnchor="end" fontSize={14 * fz} fill={P.muted} fontFamily={FONT}>
              {liczba(v)}
            </text>
          </g>
        ))}
        <text x={x0 + 12} y={T + 4} fontSize={narrow ? 20 : 17} fontWeight={700} fill={P.y} fontFamily={FONT}>
          y
        </text>
      </g>

      {/* oś x */}
      <SvgPart id="os-x" anchor={[R - 22, y0 - 30]}>
        <line x1={L} x2={R} y1={y0} y2={y0} stroke={P.line} strokeWidth={2.5} />
        <path d={`M${R + 2},${y0} l-14,-7 v14 Z`} fill={P.line} />
        <rect x={L} y={y0 - 10} width={pw} height={20} fill="transparent" />
        {xTicks.map((v) => (
          <g key={`tx${v}`} pointerEvents="none">
            <line x1={X(v)} x2={X(v)} y1={y0 - 5} y2={y0 + 5} stroke={P.line} strokeWidth={1.5} />
            {v % xLabelEvery === 0 && (
              <text x={X(v)} y={y0 + 22} textAnchor="middle" fontSize={14 * fz} fill={P.muted} fontFamily={FONT}>
                {liczba(v)}
              </text>
            )}
          </g>
        ))}
        <text x={R - 4} y={y0 - 12} textAnchor="end" fontSize={narrow ? 20 : 17} fontWeight={700} fill={P.x} fontFamily={FONT} pointerEvents="none">
          x
        </text>
      </SvgPart>

      {/* oś symetrii i rozstaw miejsc zerowych */}
      {kwadratowa && symetria && Math.abs(p) < XM && (
        <SvgPart id="os-symetrii" anchor={[X(p) + 22, T + 22]}>
          <line x1={X(p)} x2={X(p)} y1={T} y2={B} stroke={P.muted} strokeWidth={1.8} strokeDasharray="6 7" />
          <rect x={X(p) - 8} y={T} width={16} height={ph} fill="transparent" />
          {spread > 0.25 && (
            <g pointerEvents="none">
              <line x1={X(p - spread) + 6} x2={X(p + spread) - 6} y1={y0 + (a > 0 ? 18 : -18)} y2={y0 + (a > 0 ? 18 : -18)} stroke={P.accent} strokeWidth={2} />
              <path d={`M${X(p - spread) + 4},${y0 + (a > 0 ? 18 : -18)} l9,-5 v10 Z M${X(p + spread) - 4},${y0 + (a > 0 ? 18 : -18)} l-9,-5 v10 Z`} fill={P.accent} />
            </g>
          )}
        </SvgPart>
      )}

      {/* parabola */}
      <SvgPart id="parabola" anchor={parAnchor}>
        <g clipPath="url(#pd-plot)">
          <path d={d} fill="none" stroke={P.text} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
          <path d={d} fill="none" stroke="transparent" strokeWidth={22} />
        </g>
      </SvgPart>

      {/* nierówność: część paraboli spełniająca warunek i zbiór rozwiązań na osi x */}
      {znak && kwadratowa && (
        <SvgPart id="rozwiazanie" anchor={[R - 30, y0 + (a > 0 ? 44 : -44)]}>
          <g clipPath="url(#pd-plot)" pointerEvents="none">
            <path d={dZn} fill="none" stroke={P.accent} strokeWidth={7} strokeOpacity={0.55} strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <ZbiorNaOsi Z={Zn} X={X} y={y0} od={-XM} do={XM} kolor={P.accent} grubosc={7} promien={7} />
        </SvgPart>
      )}

      {/* wyraz wolny: punkt (0, c) */}
      <SvgPart id="wyraz-wolny" anchor={[x0 + 30, Y(Math.max(-ym * 0.9, Math.min(ym * 0.9, c))) - 24]}>
        {cVisible && (
          <>
            <circle cx={x0} cy={Y(c)} r={7} fill={P.y} stroke="#0b0a17" strokeWidth={2} />
            {Math.abs(c) > ym * 0.12 && (
              <text x={x0 - 12} y={Y(c) + 5} textAnchor="end" fontSize={15 * fz} fontWeight={700} fill={P.y} stroke="#0b0a17" strokeWidth={5} paintOrder="stroke" fontFamily={FONT} pointerEvents="none">
                c = {liczba(c)}
              </text>
            )}
          </>
        )}
      </SvgPart>

      {/* wierzchołek */}
      <SvgPart id="wierzcholek" anchor={vVisible ? [X(p) + 28, Math.max(T + 22, Math.min(B - 22, Y(q) + (a > 0 ? -26 : 26)))] : [R - 30, T + 30]}>
        {vVisible && (
          <>
            <circle cx={X(p)} cy={Y(q)} r={6.5} fill={P.text} stroke="#0b0a17" strokeWidth={2} />
            <circle cx={X(p)} cy={Y(q)} r={16} fill="transparent" />
          </>
        )}
        {kwadratowa && !vVisible && (
          <text x={R - 8} y={a > 0 ? B - 10 : T + 20} textAnchor="end" fontSize={14 * fz} fill={P.muted} fontFamily={FONT} pointerEvents="none">
            wierzchołek poza kadrem ({ulamek(p)}; {ulamek(q)})
          </text>
        )}
      </SvgPart>

      {/* miejsca zerowe */}
      <SvgPart id="miejsca-zerowe" anchor={roots.length ? [X(Math.max(-XM, Math.min(XM, roots[roots.length - 1]!))) + 24, y0 + (a > 0 ? 34 : -34)] : [X(p), y0 + 30]}>
        {roots
          .filter((r) => Math.abs(r) < XM)
          .map((r, i) => (
            <g key={i}>
              <circle cx={X(r)} cy={y0} r={11} fill="none" stroke={rodzaj === "zero" ? P.y : P.accent} strokeWidth={3} />
              {!znak && <circle cx={X(r)} cy={y0} r={5} fill={rodzaj === "zero" ? P.y : P.accent} />}
              <text
                x={X(r)}
                y={y0 + (a > 0 ? -18 : 34)}
                textAnchor="middle"
                fontSize={16 * fz}
                fontWeight={700}
                fill={rodzaj === "zero" ? P.y : P.accent}
                fontFamily={FONT}
                pointerEvents="none"
              >
                {roots.length === 1 ? "x₀" : i === 0 ? "x₁" : "x₂"}
              </text>
            </g>
          ))}
      </SvgPart>

      {/* panel: wyróżnik i liczba rozwiązań */}
      <SvgPart id="delta" anchor={narrow ? [W - 26, py0 - 4] : [panelX + panelW - 14, py0 - 30]}>
        <rect x={panelX} y={py0 - 22} width={panelW} height={rows.length * rowH + 70} fill="transparent" />
        {rows.map((r, i) => {
          const fsr = Math.min(fs, (panelW - 8) / Math.max(1, r.t.length * 0.55));
          return (
            <text
              key={i}
              x={narrow ? W / 2 : panelX}
              y={py0 + i * rowH}
              textAnchor={narrow ? "middle" : "start"}
              fontSize={fsr}
              fontWeight={r.bold ? 700 : 500}
              fill={r.c ?? P.text}
              fontFamily={FONT}
              style={{ fontVariantNumeric: "tabular-nums" }}
            >
              {r.t}
            </text>
          );
        })}
        {kwadratowa &&
          !(znak && narrow) &&
          pills.map((pl, i) => {
            const on = pl.k === rodzaj;
            const x = pillsX0 + i * (pillW + pillGap);
            return (
              <g key={pl.k} pointerEvents="none">
                <rect x={x} y={pillsY} width={pillW} height={narrow ? 54 : 52} rx={12} fill={on ? pl.c : "transparent"} fillOpacity={on ? 0.16 : 0} stroke={on ? pl.c : P.faint} strokeWidth={on ? 2 : 1.2} />
                <text x={x + pillW / 2} y={pillsY + (narrow ? 23 : 22)} textAnchor="middle" fontSize={narrow ? 19 : 15} fontWeight={700} fill={on ? pl.c : P.dim} fontFamily={FONT}>
                  {pl.t}
                </text>
                <text x={x + pillW / 2} y={pillsY + (narrow ? 45 : 42)} textAnchor="middle" fontSize={narrow ? 18 : 14} fill={on ? pl.c : P.dim} fontFamily={FONT}>
                  {pl.n} rozw.
                </text>
              </g>
            );
          })}
      </SvgPart>
    </SvgStage>
  );
}
