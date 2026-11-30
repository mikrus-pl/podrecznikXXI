/**
 * Dwie wartości bezwzględne jako łamana (SVG) – flagowa scena nr 4, zespół R2b, LO 2 rozszerzony
 * „Równania i nierówności z dwiema wartościami bezwzględnymi” i powtórka klasy II.
 *
 * Wykres f(x) = k₁|x − a| ± k₂|x − b| (`typ` "suma" | "roznica") i pozioma prosta y = c (przeciągana za uchwyt
 * na prawym końcu albo suwakiem `c`). Rozwiązania f(x) ⋈ c to miejsca, gdzie wykres jest na prostej / nad nią /
 * pod nią – zbiór rysuje się na osi x (kółko pełne – kraniec należy, puste – nie należy) i zapisuje w panelu.
 * Strefy (`strefy`, domyślnie tak): miejsca zerowe a i b dzielą oś na przedziały I, II, III; pod wykresem tabelka
 * znaków obu wyrażeń spod modułu, a w panelu wzór łamanej w każdej strefie (np. −2x + 2, 4, 2x − 2) – w każdej
 * strefie moduły znikają i zostaje zwykła funkcja liniowa. Odcinki o stałej wartości („płaskie dno” sumy między
 * a i b, „półki” różnicy) są wyróżnione: tam prosta y = c leży albo cała na wykresie (nieskończenie wiele
 * rozwiązań), albo wcale go nie dotyka.
 * `punkt: true` – paczkomat x (suwak `x` albo przeciąganie po osi): słupek nad x złożony z dwóch kawałków
 *   k₁|x − a| (niebieski) i k₂|x − b| (fioletowy) – jego wierzch leży dokładnie na wykresie; przy sumie i k = 1
 *   na osi widać same odległości od a i od b (między a i b ich suma się nie zmienia – stąd płaskie dno).
 * `typ: "zagniezdzony"` – f(x) = ||x − a| − d|: wnętrze g(x) = |x − a| − d przerywaną linią, prosta y = c
 *   i jej odbicie y = −c; |g| = c ⇔ g = c lub g = −c – obie proste trafiają w te same x.
 *
 * Elementy (id → YAML `parts`): "wykres", "prosta", "rozwiazanie", "strefy", "wzory", "dno", "punkt",
 *   "wnetrze", "os-x".
 * Stan (`params` / `state` / `controls`): typ ("suma" | "roznica" | "zagniezdzony"), a, b (miejsca zerowe
 *   wyrażeń pod modułami), k1, k2 (współczynniki przy x, dodatnie: |2x − 4| = k1 2, a 2), d (zagnieżdżony),
 *   c (prawa strona), rel ("=" | "<" | "<=" | ">" | ">="; w YAML-u w cudzysłowie), strefy (bool), punkt (bool),
 *   x (paczkomat), od, do (zakres osi x, domyślnie −6…8), ymin, ymax (stała skala osi y; bez nich – z wykresu),
 *   krok (dokładność przeciągania c i x, domyślnie 0,5), odpowiedz (bool, domyślnie true; false – zbiór
 *   rozwiązań zakryty: „x ∈ ?”, do pytań w powtórce).
 * Przeciąganie prostej i paczkomatu zmienia `c` i `x` przez setValue – w lekcji muszą być suwakami `controls`.
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, FONT_DISPLAY, P, liczba, useElementSize, viewWidth } from "./plansza";
import { ZbiorNaOsi, zapisZbioru, zbiorZWarunku } from "./wartosc-bezwzgledna-odleglosc-wspolne";
import { Osie, krokPodpisow, sciezka, ulamekKrotko, useDragSvg } from "./parabola-z-parametrem-viete-wspolne";

const H = 480;
const TLO = "#0b0a17";
const RZYM = ["I", "II", "III", "IV"];
type Rel = "=" | "<" | "<=" | ">" | ">=";

const num = (v: unknown, d: number) => {
  const n = Number(v);
  return v === null || v === undefined || v === "" || !Number.isFinite(n) ? d : n;
};

/** Wnętrze modułu k(x − a) zapisane jak w lekcji: x + 1, 2x − 4. */
function wnetrze(k: number, a: number): string {
  const kx = k === 1 ? "x" : `${liczba(k)}x`;
  const w = -k * a;
  if (Math.abs(w) < 1e-12) return kx;
  return `${kx} ${w < 0 ? "−" : "+"} ${liczba(Math.abs(w))}`;
}

/** Funkcja liniowa αx + β zapisana po polsku: −2x + 2, 4, x − 5. */
function liniowa(al: number, be: number): string {
  if (Math.abs(al) < 1e-12) return liczba(be);
  const ax = al === 1 ? "x" : al === -1 ? "−x" : `${liczba(al)}x`;
  if (Math.abs(be) < 1e-12) return ax;
  return `${ax} ${be < 0 ? "−" : "+"} ${liczba(Math.abs(be))}`;
}

const relTxt = (r: Rel) => (r === "<=" ? "≤" : r === ">=" ? "≥" : r);

function odmiana(n: number) {
  if (n === 1) return "1 rozwiązanie";
  const j = n % 10;
  const d = Math.floor(n / 10) % 10;
  return `${n} ${j >= 2 && j <= 4 && d !== 1 ? "rozwiązania" : "rozwiązań"}`;
}

export default function DwaModulyLamana() {
  const scene = useScene();
  const typIn = String(useSceneValue("typ", "suma"));
  const aIn = num(useSceneValue("a", -1), -1);
  const bIn = num(useSceneValue("b", 3), 3);
  const k1In = num(useSceneValue("k1", 1), 1);
  const k2In = num(useSceneValue("k2", 1), 1);
  const dIn = num(useSceneValue("d", 3), 3);
  const cIn = num(useSceneValue("c", 6), 6);
  const relIn = String(useSceneValue("rel", "=")).trim();
  const strefyIn = useSceneValue<unknown>("strefy", true) !== false;
  const punkt = useSceneValue<unknown>("punkt", false) === true;
  const xIn = num(useSceneValue("x", 1), 1);
  const odIn = num(useSceneValue("od", -6), -6);
  const doIn = num(useSceneValue("do", 8), 8);
  const yminIn = useSceneValue<unknown>("ymin", null);
  const ymaxIn = useSceneValue<unknown>("ymax", null);
  const krokIn = num(useSceneValue("krok", 0.5), 0.5);
  const odpowiedz = useSceneValue<unknown>("odpowiedz", true) !== false;
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 980);
  const wide = W >= 720;
  const fz = wide ? 1 : 1.3;

  const typ = typIn === "roznica" ? "roznica" : typIn === "zagniezdzony" ? "zagniezdzony" : "suma";
  const zagn = typ === "zagniezdzony";
  const sg = typ === "roznica" ? -1 : 1;
  const a = aIn;
  const b = bIn;
  const k1 = Math.abs(k1In) || 1;
  const k2 = Math.abs(k2In) || 1;
  const d = dIn;
  const c = cIn;
  const rel: Rel = relIn === "<" || relIn === "<=" || relIn === ">" || relIn === ">=" ? relIn : relIn === "≤" ? "<=" : relIn === "≥" ? ">=" : "=";
  const strefy = strefyIn && !zagn;
  const od = odIn;
  const doV = doIn > od + 2 ? doIn : od + 14;
  const krok = krokIn > 0 ? krokIn : 0.5;

  const f = (x: number) => (zagn ? Math.abs(Math.abs(x - a) - d) : k1 * Math.abs(x - a) + sg * k2 * Math.abs(x - b));
  const g = (x: number) => Math.abs(x - a) - d;

  /* ── strefy i wzory łamanej ── */
  const zera = zagn ? (d > 0 ? [a - d, a, a + d] : [a]) : [...new Set([a, b])].sort((u, v) => u - v);
  type Strefa = { l: number; r: number; al: number; be: number; s1: number; s2: number };
  const strefyL: Strefa[] = [];
  if (!zagn) {
    for (let j = 0; j <= zera.length; j++) {
      const l = j === 0 ? -Infinity : zera[j - 1]!;
      const r = j === zera.length ? Infinity : zera[j]!;
      const t = l === -Infinity ? r - 1 : r === Infinity ? l + 1 : (l + r) / 2;
      const s1 = t >= a ? 1 : -1;
      const s2 = t >= b ? 1 : -1;
      strefyL.push({ l, r, al: k1 * s1 + sg * k2 * s2, be: -k1 * s1 * a - sg * k2 * s2 * b, s1, s2 });
    }
  }

  /* ── zbiór rozwiązań f(x) ⋈ c ── */
  const ok = (v: number) => {
    const t = Math.abs(v - c) < 1e-9 ? 0 : v - c;
    return rel === "=" ? t === 0 : rel === "<" ? t < 0 : rel === "<=" ? t <= 0 : rel === ">" ? t > 0 : t >= 0;
  };
  const kryt: number[] = [...zera];
  for (const s of strefyL) if (Math.abs(s.al) > 1e-12) kryt.push((c - s.be) / s.al);
  if (zagn) kryt.push(a - d - c, a - d + c, a + d - c, a + d + c);
  const Z = zbiorZWarunku((x) => ok(f(x)), kryt);
  const nieskonczenie = Z.some((k) => k.l !== k.r);
  const zapis = zapisZbioru(Z, "kwadratowe", ulamekKrotko);
  // punkty wspólne wykresu i prostej (pojedyncze)
  const wspolne: number[] = [];
  if (zagn) {
    for (const x of [a - d - c, a - d + c, a + d - c, a + d + c]) if (Math.abs(f(x) - c) < 1e-9 && !wspolne.some((u) => Math.abs(u - x) < 1e-9)) wspolne.push(x);
  } else {
    for (const s of strefyL) {
      if (Math.abs(s.al) < 1e-12) continue;
      const x = (c - s.be) / s.al;
      const wStrefie = (s.l === -Infinity || x >= s.l - 1e-9) && (s.r === Infinity || x <= s.r + 1e-9);
      if (wStrefie && !wspolne.some((u) => Math.abs(u - x) < 1e-9)) wspolne.push(x);
    }
  }
  wspolne.sort((u, v) => u - v);
  const plaskie = strefyL.filter((s) => Math.abs(s.al) < 1e-12);

  /* ── układ ── */
  const L = wide ? 30 : 16;
  const R = wide ? W - 318 : W - 18;
  const T = wide ? 64 : 60;
  const rowStep = 25;
  const nDol = !wide ? (strefy ? 3 : 0) + 1 + (punkt && !zagn ? 1 : 0) + (zagn ? 1 : 0) : 0;
  const yDol0 = H - 14 - (nDol - 1) * rowStep;
  const B = wide ? (strefy ? H - 92 : H - 36) : yDol0 - (strefy ? 38 : 44);
  const pw = R - L;
  const ph = B - T;

  // skala y z wykresu (nie z c – prosta przesuwa się po stałej skali)
  let fmin = Infinity;
  let fmax = -Infinity;
  for (let i = 0; i <= 200; i++) {
    const x = od + ((doV - od) * i) / 200;
    const v = f(x);
    fmin = Math.min(fmin, v, zagn ? g(x) : v);
    fmax = Math.max(fmax, v);
  }
  if (zagn) fmin = Math.min(fmin, -Math.abs(c));
  fmin = Math.min(fmin, 0, c);
  fmax = Math.max(fmax, 0, c);
  const pad = (fmax - fmin) * 0.08 + 0.5;
  const ymin = yminIn !== null && Number.isFinite(Number(yminIn)) ? Number(yminIn) : Math.floor(fmin - pad);
  const ymax = ymaxIn !== null && Number.isFinite(Number(ymaxIn)) ? Number(ymaxIn) : Math.ceil(fmax + pad);
  const X = (v: number) => L + ((v - od) / (doV - od)) * pw;
  const Y = (v: number) => B - ((v - ymin) / (ymax - ymin)) * ph;
  const fromX = (px: number) => od + ((px - L) / pw) * (doV - od);
  const fromY = (py: number) => ymin + ((B - py) / ph) * (ymax - ymin);
  const snap = (v: number) => Math.round(Math.round(v / krok) * krok * 1e6) / 1e6;
  const y0 = Y(0);
  const fsAx = 13 * fz;
  const dyL = krokPodpisow(ymax - ymin, ph, 24 * fz);
  const dxL = krokPodpisow(doV - od, pw, 26 * fz);

  const dragC = useDragSvg(svgRef, (pt) => {
    const v = snap(Math.max(ymin, Math.min(ymax, fromY(pt.y))));
    if (v !== c) scene.setValue("c", v);
  });
  const dragX = useDragSvg(svgRef, (pt) => {
    const v = snap(Math.max(od, Math.min(doV, fromX(pt.x))));
    if (v !== xIn) scene.setValue("x", v);
  });

  const dWykres = sciezka(f, od, doV, X, Y, (ymax - ymin) * 3 + Math.abs(ymax), 280);
  const dWnetrze = zagn ? sciezka(g, od, doV, X, Y, (ymax - ymin) * 3 + Math.abs(ymax), 280) : "";
  // wykres w miejscach, gdzie nierówność zachodzi (świeci akcentem)
  let dOk = "";
  {
    let pen = false;
    const N = 400;
    for (let i = 0; i <= N; i++) {
      const x = od + ((doV - od) * i) / N;
      const v = f(x);
      const on = rel === "=" ? Math.abs(v - c) < 1e-9 : ok(v);
      if (on) {
        dOk += `${pen ? "L" : "M"}${X(x).toFixed(1)},${Y(Math.max(ymin - 5, Math.min(ymax + 5, v))).toFixed(1)}`;
        pen = true;
      } else pen = false;
    }
  }

  /* ── napisy ── */
  const naglowek = zagn
    ? `||x ${a < 0 ? "+" : "−"} ${liczba(Math.abs(a))}| − ${liczba(d)}| ${relTxt(rel)} ${liczba(c)}`
    : `|${wnetrze(k1, a)}| ${sg > 0 ? "+" : "−"} |${wnetrze(k2, b)}| ${relTxt(rel)} ${liczba(c)}`;
  const fsHead = Math.min(wide ? 24 : 24, (wide ? W - 330 : W - 30) / Math.max(1, naglowek.length * 0.6));
  const ileTxt = !Z.length ? "brak rozwiązań" : nieskonczenie ? (rel === "=" ? "nieskończenie wiele rozwiązań" : "") : rel === "=" ? odmiana(Z.length) : "";
  const zapisTxt = odpowiedz ? `x ∈ ${zapis}` : "x ∈ ?";
  const wiersze: { t: string; c: string; bold?: boolean; part?: string }[] = [];
  const opisStrefy = (s: Strefa, i: number) => {
    const lw = s.l === -Infinity ? "" : `${liczba(s.l)} ≤ `;
    const rw = s.r === Infinity ? (s.l === -Infinity ? "x" : "x") : `x < ${liczba(s.r)}`;
    const zakres = s.l === -Infinity ? `x < ${liczba(s.r)}` : s.r === Infinity ? `x ≥ ${liczba(s.l)}` : `${lw}${rw}`;
    return `${RZYM[i]}: ${zakres} → ${liniowa(s.al, s.be)}`;
  };
  if (wide) {
    if (strefy) strefyL.forEach((s, i) => wiersze.push({ t: opisStrefy(s, i), c: Math.abs(s.al) < 1e-12 ? P.y : P.text, part: "wzory" }));
    if (zagn) {
      wiersze.push({ t: `|x ${a < 0 ? "+" : "−"} ${liczba(Math.abs(a))}| − ${liczba(d)} = ${liczba(c)} lub = ${liczba(-c)}`, c: P.text, part: "wnetrze" });
      wiersze.push({ t: `|x ${a < 0 ? "+" : "−"} ${liczba(Math.abs(a))}| = ${liczba(d + c)} lub = ${liczba(d - c)}`, c: P.muted, part: "wnetrze" });
    }
    wiersze.push({ t: zapisTxt, c: odpowiedz ? (Z.length ? P.accent : P.warn) : P.muted, bold: true, part: "rozwiazanie" });
    if (odpowiedz && ileTxt) wiersze.push({ t: ileTxt, c: Z.length ? P.accent : P.warn, part: "rozwiazanie" });
  }
  const panelX = W - 296;
  const panelW = 282;
  const panelY: number[] = [];
  {
    let y = 100;
    wiersze.forEach((w, i) => {
      if (i > 0 && wiersze[i - 1]!.part !== w.part) y += 16;
      panelY.push(y);
      y += 30;
    });
  }

  // paczkomat
  const xp = Math.max(od, Math.min(doV, xIn));
  const t1 = k1 * Math.abs(xp - a);
  const t2 = k2 * Math.abs(xp - b);
  const sondaTxt = `${k1 === 1 ? "" : liczba(k1)}|${liczba(xp)} ${a < 0 ? "+" : "−"} ${liczba(Math.abs(a))}| ${sg > 0 ? "+" : "−"} ${k2 === 1 ? "" : liczba(k2)}|${liczba(xp)} ${b < 0 ? "+" : "−"} ${liczba(Math.abs(b))}| = ${liczba(t1)} ${sg > 0 ? "+" : "−"} ${liczba(t2)} = ${liczba(f(xp))}`;

  // tabelka znaków: wiersze pod wykresem
  const znY1 = wide ? B + 34 : B + 38;
  const znY2 = znY1 + (wide ? 24 : rowStep);
  const zonesX = strefyL.map((s) => [X(Math.max(od, s.l === -Infinity ? od : s.l)), X(Math.min(doV, s.r === Infinity ? doV : s.r))] as [number, number]);

  // kotwice
  const xAnchorCurve = od + (doV - od) * 0.86;
  const linia1Y = Y(c);
  const cVisible = c >= ymin && c <= ymax;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Wykres ${naglowek}: ${odpowiedz ? zapisTxt : "zbiór rozwiązań zakryty"}`}>
      <defs>
        <clipPath id="dml-plot">
          <rect x={L} y={T - 4} width={pw} height={ph + 8} />
        </clipPath>
      </defs>

      <text x={18} y={38} fontSize={fsHead} fontWeight={700} fill={P.text} fontFamily={FONT_DISPLAY} pointerEvents="none">
        {naglowek}
      </text>

      {/* strefy: pasy w tle */}
      {strefy && (
        <SvgPart id="strefy" anchor={[zonesX[0] ? (zonesX[0][0] + zonesX[0][1]) / 2 + 26 : L + 40, T + 16]}>
          {zonesX.map(([x1, x2], i) => (
            <g key={i}>
              <rect x={x1} y={T} width={Math.max(0, x2 - x1)} height={ph} fill={i % 2 ? "rgba(242,241,248,0.045)" : "rgba(111,205,230,0.05)"} />
              {x2 - x1 > 22 && (
                <text x={(x1 + x2) / 2} y={T + 18} textAnchor="middle" fontSize={15 * fz} fontWeight={700} fill={P.muted} fontFamily={FONT} pointerEvents="none">
                  {RZYM[i]}
                </text>
              )}
            </g>
          ))}
          {zera.map((z, i) =>
            z > od && z < doV ? <line key={i} x1={X(z)} x2={X(z)} y1={T} y2={B} stroke={P.faint} strokeWidth={1.4} strokeDasharray="4 5" pointerEvents="none" /> : null,
          )}
          {/* tabelka znaków pod wykresem */}
          {[
            { y: znY1, k: k1, z: a, s: (st: Strefa) => st.s1 },
            { y: znY2, k: k2, z: b, s: (st: Strefa) => st.s2 },
          ].map((w, j) => (
            <g key={j} pointerEvents="none">
              <text x={L} y={w.y} fontSize={13 * fz} fontWeight={700} fill={j ? P.y : P.x} fontFamily={FONT}>
                {wnetrze(w.k, w.z)}
              </text>
              {strefyL.map((st, i) => {
                const [x1, x2] = zonesX[i]!;
                const sgn = w.s(st);
                // pierwsza strefa: znak na prawo od podpisu wyrażenia (o ile się mieści)
                const lw = L + wnetrze(w.k, w.z).length * 0.56 * 13 * fz + 16;
                const xs = i === 0 ? Math.min(Math.max((x1 + x2) / 2, lw), x2 - 8) : (x1 + x2) / 2;
                return (
                  <text key={i} x={xs} y={w.y} textAnchor="middle" fontSize={17 * fz} fontWeight={700} fill={sgn > 0 ? P.text : P.warn} fontFamily={FONT}>
                    {sgn > 0 ? "+" : "−"}
                  </text>
                );
              })}
            </g>
          ))}
        </SvgPart>
      )}

      <Osie L={L} R={R} T={T} B={B} X={X} Y={Y} xmin={od} xmax={doV} ymin={ymin} ymax={ymax} dx={1} dy={dyL} lx={dxL} ly={dyL} fs={fsAx} />
      <SvgPart id="os-x" anchor={[R - 24, y0 + 28]}>
        <rect x={L} y={y0 - 8} width={pw} height={16} fill="transparent" />
      </SvgPart>

      {/* wnętrze zagnieżdżonego modułu */}
      {zagn && (
        <SvgPart id="wnetrze" anchor={[X(a) + 26, Y(-d) + 18]}>
          <g clipPath="url(#dml-plot)">
            <path d={dWnetrze} fill="none" stroke={P.muted} strokeWidth={2.4} strokeDasharray="7 6" />
            <path d={dWnetrze} fill="none" stroke="transparent" strokeWidth={16} />
          </g>
          {c > 0 && -c >= ymin && (
            <g pointerEvents="none">
              <line x1={L} x2={R} y1={Y(-c)} y2={Y(-c)} stroke={P.accent} strokeWidth={2} strokeDasharray="8 6" strokeOpacity={0.7} />
              <text x={L + 6} y={Y(-c) + 18} fontSize={14 * fz} fontWeight={700} fill={P.accent} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke">
                y = {liczba(-c)}
              </text>
              {[a - d - c, a - d + c, a + d - c, a + d + c].map((x, i) =>
                Math.abs(g(x) + c) < 1e-9 && x > od && x < doV ? (
                  <g key={i}>
                    <line x1={X(x)} x2={X(x)} y1={Y(-c)} y2={Y(c)} stroke={P.accent} strokeWidth={1.4} strokeDasharray="3 4" />
                    <circle cx={X(x)} cy={Y(-c)} r={6} fill={TLO} stroke={P.accent} strokeWidth={2.5} />
                  </g>
                ) : null,
              )}
              {[a - d - c, a - d + c, a + d - c, a + d + c].map((x, i) =>
                Math.abs(g(x) - c) < 1e-9 && x > od && x < doV ? <circle key={`p${i}`} cx={X(x)} cy={Y(c)} r={6} fill={TLO} stroke={P.accent} strokeWidth={2.5} /> : null,
              )}
            </g>
          )}
        </SvgPart>
      )}

      {/* płaskie odcinki łamanej */}
      {plaskie.length > 0 && (
        <SvgPart id="dno" anchor={(() => {
          const s = plaskie.find((p) => p.l !== -Infinity && p.r !== Infinity) ?? plaskie[0]!;
          const xm = s.l === -Infinity ? Math.max(od + 0.8, s.r - 1.5) : s.r === Infinity ? Math.min(doV - 0.8, s.l + 1.5) : (s.l + s.r) / 2;
          return [X(xm) + 24, Y(s.be) - 30] as [number, number];
        })()}>
          {plaskie.map((s, i) => {
            const x1 = X(Math.max(od, s.l === -Infinity ? od : s.l));
            const x2 = X(Math.min(doV, s.r === Infinity ? doV : s.r));
            if (x2 - x1 < 2) return null;
            const yy = Y(s.be);
            return (
              <g key={i}>
                <line x1={x1} x2={x2} y1={yy} y2={yy} stroke={P.y} strokeWidth={9} strokeOpacity={0.35} strokeLinecap="round" />
                {x2 - x1 > 70 && (
                  <text x={(x1 + x2) / 2} y={yy + (s.be >= (ymin + ymax) / 2 ? 24 : -12)} textAnchor="middle" fontSize={13.5 * fz} fontWeight={700} fill={P.y} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke" pointerEvents="none">
                    {s.l !== -Infinity && s.r !== Infinity && typ === "suma" ? `dno: ${liczba(s.be)}` : `stała wartość ${liczba(s.be)}`}
                  </text>
                )}
              </g>
            );
          })}
        </SvgPart>
      )}

      {/* wykres */}
      <SvgPart id="wykres" anchor={[X(xAnchorCurve) + 6, Y(f(xAnchorCurve)) - 26]}>
        <g clipPath="url(#dml-plot)">
          {dOk && odpowiedz && <path d={dOk} fill="none" stroke={P.accent} strokeWidth={rel === "=" ? 9 : 8} strokeOpacity={0.5} strokeLinecap="round" strokeLinejoin="round" pointerEvents="none" />}
          <path d={dWykres} fill="none" stroke={P.text} strokeWidth={3.6} strokeLinecap="round" strokeLinejoin="round" />
          <path d={dWykres} fill="none" stroke="transparent" strokeWidth={20} />
        </g>
      </SvgPart>

      {/* paczkomat: słupek z dwóch kawałków */}
      {punkt && !zagn && (
        <SvgPart id="punkt" anchor={[X(xp) - 26, Y(f(xp)) - 18]}>
          {(() => {
            const xx = X(xp);
            const yA = Y(t1);
            const yF = Y(f(xp));
            const w = 9;
            return (
              <g pointerEvents="none">
                <rect x={xx - w - 1} y={Math.min(y0, yA)} width={w} height={Math.abs(y0 - yA)} fill={P.x} fillOpacity={0.85} rx={2} />
                <rect x={xx + 1} y={Math.min(yA, yF)} width={w} height={Math.abs(yA - yF)} fill={P.y} fillOpacity={0.85} rx={2} />
                <line x1={xx - w - 4} x2={xx + w + 4} y1={yA} y2={yA} stroke={P.text} strokeWidth={1.2} strokeDasharray="2 3" />
                <circle cx={xx} cy={yF} r={6} fill={P.text} stroke={TLO} strokeWidth={2} />
                {k1 === 1 && Math.abs(xp - a) > 0.05 && <line x1={X(a)} x2={xx} y1={y0 + 7} y2={y0 + 7} stroke={P.x} strokeWidth={4} strokeLinecap="round" />}
                {k2 === 1 && Math.abs(xp - b) > 0.05 && <line x1={X(b)} x2={xx} y1={y0 + 13} y2={y0 + 13} stroke={P.y} strokeWidth={4} strokeLinecap="round" />}
              </g>
            );
          })()}
        </SvgPart>
      )}
      {punkt && !zagn && (
        <g {...dragX} role="slider" aria-label="Paczkomat x – przeciągnij po osi" aria-valuenow={xp}>
          <rect x={X(xp) - 18} y={y0 - 4} width={36} height={34} fill="transparent" />
          <path d={`M${X(xp)},${y0 + 4} l-9,16 h18 Z`} fill={P.text} stroke={TLO} strokeWidth={1.5} pointerEvents="none" />
        </g>
      )}

      {/* prosta y = c */}
      {cVisible && (
        <SvgPart id="prosta" anchor={[L + 30, linia1Y - 24]}>
          <line x1={L} x2={R} y1={linia1Y} y2={linia1Y} stroke={P.accent} strokeWidth={2.6} />
          <rect x={L} y={linia1Y - 8} width={pw - 40} height={16} fill="transparent" />
          <text x={L + 60} y={linia1Y - 9} fontSize={14 * fz} fontWeight={700} fill={P.accent} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke" pointerEvents="none">
            y = {liczba(c)}
          </text>
        </SvgPart>
      )}
      {cVisible && (
        <g {...dragC} role="slider" aria-label="Prosta y = c – przeciągnij w górę lub w dół" aria-valuenow={c}>
          <circle cx={R - 16} cy={linia1Y} r={20} fill="transparent" />
          <circle cx={R - 16} cy={linia1Y} r={11} fill={TLO} stroke={P.accent} strokeWidth={3} pointerEvents="none" />
          <path d={`M${R - 16},${linia1Y - 6} l-4,4 h8 Z M${R - 16},${linia1Y + 6} l-4,-4 h8 Z`} fill={P.accent} pointerEvents="none" />
        </g>
      )}

      {/* rozwiązanie: punkty wspólne i zbiór na osi x */}
      <SvgPart id="rozwiazanie" anchor={[X(Z.length ? Math.min(doV - 0.5, Math.max(od + 0.5, Z[Z.length - 1]!.r === Infinity ? doV - 1 : Z[Z.length - 1]!.r)) : (od + doV) / 2) + 18, y0 + 34]}>
        {odpowiedz && (
          <>
            {wspolne
              .filter((x) => x > od && x < doV)
              .map((x, i) => (
                <g key={i} pointerEvents="none">
                  <line x1={X(x)} x2={X(x)} y1={Y(c)} y2={y0} stroke={P.accent} strokeWidth={1.4} strokeDasharray="3 4" />
                  <circle cx={X(x)} cy={Y(c)} r={7} fill={P.accent} stroke={TLO} strokeWidth={2} />
                </g>
              ))}
            <ZbiorNaOsi Z={Z} X={X} y={y0} od={od} do={doV} kolor={P.accent} grubosc={7} promien={7} />
          </>
        )}
        {!wide && (
          <text x={W / 2} y={H - 14 - (punkt && !zagn ? rowStep : 0)} textAnchor="middle" fontSize={Math.min(17 * fz, (W - 30) / Math.max(1, (zapisTxt.length + ileTxt.length + 3) * 0.56))} fontWeight={700} fill={odpowiedz ? (Z.length ? P.accent : P.warn) : P.muted} fontFamily={FONT} pointerEvents="none">
            {zapisTxt}
            {odpowiedz && ileTxt ? ` – ${ileTxt}` : ""}
          </text>
        )}
      </SvgPart>

      {/* wzory w strefach (wąsko: jedna linia pod tabelką znaków) */}
      {!wide && strefy && (
        <SvgPart id="wzory" anchor={[W - 30, znY2 + rowStep - 22]}>
          {(() => {
            const t = strefyL.map((s, i) => `${RZYM[i]}: ${liniowa(s.al, s.be)}`).join("  ·  ");
            return (
              <text x={W / 2} y={znY2 + rowStep + 2} textAnchor="middle" fontSize={Math.min(15.5 * fz, (W - 30) / Math.max(1, t.length * 0.56))} fontWeight={700} fill={P.text} fontFamily={FONT}>
                {t}
              </text>
            );
          })()}
        </SvgPart>
      )}
      {!wide && zagn && (
        <text x={W / 2} y={H - 14 - rowStep} textAnchor="middle" fontSize={Math.min(15 * fz, (W - 30) / 28 / 0.56)} fontWeight={600} fill={P.muted} fontFamily={FONT} pointerEvents="none">
          {`|x ${a < 0 ? "+" : "−"} ${liczba(Math.abs(a))}| = ${liczba(d + c)} lub ${liczba(d - c)}`}
        </text>
      )}
      {!wide && punkt && !zagn && (
        <text x={W / 2} y={H - 14} textAnchor="middle" fontSize={Math.min(15 * fz, (W - 30) / Math.max(1, sondaTxt.length * 0.56))} fontWeight={600} fill={P.text} fontFamily={FONT} pointerEvents="none">
          {sondaTxt}
        </text>
      )}

      {/* panel (szeroko) */}
      {wide && (
        <g>
          {wiersze.map((w, i) =>
            w.part === "wzory" ? null : (
              <text key={i} x={panelX} y={panelY[i]} fontSize={Math.min(17, panelW / Math.max(1, w.t.length * 0.56))} fontWeight={w.bold ? 700 : 600} fill={w.c} fontFamily={FONT} pointerEvents="none" style={{ fontVariantNumeric: "tabular-nums" }}>
                {w.t}
              </text>
            ),
          )}
          {strefy && (
            <SvgPart id="wzory" anchor={[panelX + panelW - 10, panelY[0]! - 28]}>
              <rect x={panelX - 6} y={panelY[0]! - 24} width={panelW} height={strefyL.length * 30} fill="transparent" />
              {wiersze.map((w, i) =>
                w.part === "wzory" ? (
                  <text key={i} x={panelX} y={panelY[i]} fontSize={Math.min(17, panelW / Math.max(1, w.t.length * 0.56))} fontWeight={600} fill={w.c} fontFamily={FONT} pointerEvents="none">
                    {w.t}
                  </text>
                ) : null,
              )}
            </SvgPart>
          )}
          {punkt && !zagn && (
            <text x={panelX} y={H - 40} fontSize={Math.min(16, panelW / Math.max(1, sondaTxt.length * 0.56))} fontWeight={600} fill={P.text} fontFamily={FONT} pointerEvents="none">
              {sondaTxt}
            </text>
          )}
        </g>
      )}
    </SvgStage>
  );
}
