/**
 * Nierówność liniowa z parametrem A(m)·x ⋈ B(m) (SVG) – zespół M1b, LO 1 rozszerzony
 * „Nierówności i równania liniowe z parametrem: dzielenie przez wyrażenie z parametrem bez gubienia przypadków”.
 *
 * Obie strony nierówności jako wykresy w układzie xy: lewa strona y = A(m)·x to prosta przez początek układu
 * o nachyleniu A(m) (biała), prawa strona y = B(m) – pozioma prosta (fioletowa). Rozwiązania to te x, dla których
 * pochyła prosta leży nad poziomą / pod nią – kawałek pochyłej prostej jest podświetlony, a zbiór rozwiązań
 * rysuje się na osi x (półprosta, kółko pełne – kraniec należy, puste – nie należy). Gdy A(m) > 0, prosta rośnie
 * i zbiór idzie w prawo; gdy A(m) < 0 – prosta opada i zbiór idzie w lewo (stąd odwrócenie znaku przy dzieleniu
 * przez liczbę ujemną); gdy A(m) = 0 – prosta kładzie się na osi x i zostaje porównanie 0 ⋈ B(m): cała oś (ℝ)
 * albo nic (∅). Zmiana m obraca prostą płynnie (przy ograniczeniu ruchu – od razu).
 * Pod wykresem OŚ PARAMETRU m: przedziały, w których A(m) > 0 i A(m) < 0, miejsca zerowe A(m) (kółko pełne –
 * wtedy x ∈ ℝ, puste różowe – x ∈ ∅) i trójkąt bieżącego m (przeciąganie zmienia `m`).
 *
 * Przykłady (`przyklad`, z lekcji): "wstep" (m − 2)x > 6, "przyklad1" (m − 2)x > 2(m − 2),
 *   "przyklad2" (m² − 4)x ≤ m + 2, "przyklad3" (2m − 6)x > m² − 9.
 * Elementy (id → YAML `parts`): "lewa", "prawa", "przeciecie", "rozwiazanie", "os-parametru", "opis".
 * Stan (`params` / `state` / `controls`): przyklad, m (wartość parametru; przeciąganie zmienia `m` przez setValue –
 *   w lekcji `m` musi być suwakiem `controls`), rel ("<" | "<=" | ">" | ">="; domyślnie z przykładu),
 *   odpowiedz (bool, domyślnie true; false – zbiór zakryty „x ∈ ?”, a oś m bez wyników dla A(m) = 0).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, FONT_DISPLAY, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { ZbiorNaOsi, zapisZbioru, zbiorZWarunku } from "./wartosc-bezwzgledna-odleglosc-wspolne";
import { Osie, krokPodpisow, ulamekKrotko, ulamekLubPrzyblizenie, useDragSvg } from "./parabola-z-parametrem-viete-wspolne";

const H = 480;
const TLO = "#0b0a17";
const EPS = 1e-9;
type Rel = "<" | "<=" | ">" | ">=";
/** wielomian zmiennej m: [m², m¹, m⁰] */
type Wm = [number, number, number];

const PRZYKLADY: Record<string, { tekst: string; A: Wm; B: Wm; rel: Rel; y: [number, number] }> = {
  wstep: { tekst: "(m − 2)x > 6", A: [0, 1, -2], B: [0, 0, 6], rel: ">", y: [-4, 10] },
  przyklad1: { tekst: "(m − 2)x > 2(m − 2)", A: [0, 1, -2], B: [0, 2, -4], rel: ">", y: [-11, 11] },
  przyklad2: { tekst: "(m² − 4)x ≤ m + 2", A: [1, 0, -4], B: [0, 1, 2], rel: "<=", y: [-5, 9] },
  przyklad3: { tekst: "(2m − 6)x > m² − 9", A: [0, 2, -6], B: [1, 0, -9], rel: ">", y: [-10, 20] },
};
const M_OD = -4;
const M_DO = 6;
const X_OD = -6;
const X_DO = 6;

const RELT: Record<Rel, string> = { "<": "<", "<=": "≤", ">": ">", ">=": "≥" };
const ODW: Record<Rel, Rel> = { "<": ">", "<=": ">=", ">": "<", ">=": "<=" };
const w = (p: Wm, m: number) => p[0] * m * m + p[1] * m + p[2];
const holds = (v: number, r: Rel) => {
  const t = Math.abs(v) < EPS ? 0 : v;
  return r === "<" ? t < 0 : r === "<=" ? t <= 0 : r === ">" ? t > 0 : t >= 0;
};
/** „3x”, „−x”, „x”, „2,25x”, „0 · x” */
const wspX = (a: number) => (Math.abs(a) < EPS ? "0 · x" : a === 1 ? "x" : a === -1 ? "−x" : `${liczba(a)}x`);
const ladna = (v: number) => (Math.abs(v * 100 - Math.round(v * 100)) < 1e-7 ? liczba(v) : ulamekLubPrzyblizenie(v));

/** Miejsca zerowe wielomianu zmiennej m (stopień ≤ 2), rosnąco. */
function zeraA(p: Wm): number[] {
  const [a, b, c] = p;
  if (Math.abs(a) < EPS) return Math.abs(b) < EPS ? [] : [-c / b];
  const d = b * b - 4 * a * c;
  if (d < -EPS) return [];
  if (Math.abs(d) < EPS) return [-b / (2 * a)];
  const s = Math.sqrt(d);
  return [(-b - s) / (2 * a), (-b + s) / (2 * a)].sort((u, v) => u - v);
}

export default function NierownoscLiniowaZParametrem() {
  const scene = useScene();
  const przykladIn = String(useSceneValue("przyklad", "wstep"));
  const mIn = Number(useSceneValue("m", 5));
  const relIn = String(useSceneValue("rel", "")).trim();
  const odpowiedz = useSceneValue<unknown>("odpowiedz", true) !== false;
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 980);
  const wide = W >= 760;
  // na wąskim płótnie (telefon: viewBox ok. 460 jednostek na 290 px) napisy większe – jak w dwa-moduly-lamana
  const fz = wide ? 1 : 1.3;

  const ex = PRZYKLADY[przykladIn] ?? PRZYKLADY.wstep!;
  const rel: Rel = relIn === "<" || relIn === "<=" || relIn === ">" || relIn === ">=" ? relIn : relIn === "≤" ? "<=" : relIn === "≥" ? ">=" : ex.rel;
  const m = Math.max(M_OD, Math.min(M_DO, Number.isFinite(mIn) ? mIn : 5));
  const [mt] = useTween([m], 5, scene.motion !== 0) as [number];

  /* ── model: wartości dla bieżącego m (tekst) i dla m w ruchu (rysunek) ── */
  const A = w(ex.A, m);
  const B = w(ex.B, m);
  const A0 = Math.abs(A) < EPS;
  const Ag = Math.abs(w(ex.A, mt)) < EPS ? 0 : w(ex.A, mt);
  const Bg = w(ex.B, mt);
  const zbior = (a: number, b: number) => zbiorZWarunku((x) => holds(a * x - b, rel), Math.abs(a) < EPS ? [] : [b / a]);
  const Z = zbior(A, B);
  const Zg = zbior(Ag, Bg);
  const zapis = zapisZbioru(Z, "kwadratowe", ulamekKrotko);
  const zeraM = zeraA(ex.A);

  /* ── układ ── */
  const L = wide ? 40 : 24;
  const R = wide ? W - 300 : W - 24;
  const T = 66;
  const B0 = wide ? 330 : 286; // dół wykresu
  const yM = wide ? 400 : 340; // oś parametru
  const X = (v: number) => L + ((v - X_OD) / (X_DO - X_OD)) * (R - L);
  const Y = (v: number) => B0 - ((v - ex.y[0]) / (ex.y[1] - ex.y[0])) * (B0 - T);
  const XM = (v: number) => L + ((v - M_OD) / (M_DO - M_OD)) * (R - L);
  const fromXM = (px: number) => M_OD + ((px - L) / (R - L)) * (M_DO - M_OD);
  const y0 = Y(0);
  const fsAx = 13 * fz;
  const dyL = krokPodpisow(ex.y[1] - ex.y[0], B0 - T, 22 * fz);
  const dxL = krokPodpisow(X_DO - X_OD, R - L, 26 * fz);

  const dragM = useDragSvg(svgRef, (pt) => {
    const v = Math.round(Math.max(M_OD, Math.min(M_DO, fromXM(pt.x))) * 2) / 2;
    if (v !== m) scene.setValue("m", v);
  });

  // lewa strona: prosta y = Ag·x (przycięta do kadru), kawałek spełniający nierówność
  const lim = (ex.y[1] - ex.y[0]) * 4;
  const yc = (v: number) => Math.max(ex.y[0] - lim, Math.min(ex.y[1] + lim, v));
  let dOk = "";
  {
    let pen = false;
    const n = 240;
    for (let i = 0; i <= n; i++) {
      const x = X_OD + ((X_DO - X_OD) * i) / n;
      if (holds(Ag * x - Bg, rel)) {
        dOk += `${pen ? "L" : "M"}${X(x).toFixed(1)},${Y(yc(Ag * x)).toFixed(1)}`;
        pen = true;
      } else pen = false;
    }
  }
  const x0 = Math.abs(Ag) < EPS ? null : Bg / Ag;
  const x0Widac = x0 !== null && x0 > X_OD && x0 < X_DO && Bg >= ex.y[0] && Bg <= ex.y[1];

  // podpis lewej prostej: tam, gdzie wychodzi z kadru (albo przy prawym brzegu)
  let podpisL: { x: number; y: number } | null = null;
  if (Math.abs(Ag) > EPS) {
    for (let i = 0; i <= 60; i++) {
      const x = (Ag > 0 ? X_DO : X_OD) - ((X_DO - X_OD) * 0.06 + (X_DO - X_OD) * 0.85 * (i / 60)) * (Ag > 0 ? 1 : -1);
      const v = Ag * x;
      if (v >= ex.y[0] + (ex.y[1] - ex.y[0]) * 0.1 && v <= ex.y[1] - (ex.y[1] - ex.y[0]) * 0.06) {
        podpisL = { x: X(x), y: Y(v) };
        break;
      }
    }
  }
  const tekstL = `y = ${wspX(Ag)}`;

  /* ── oś parametru: znak A(m) w przedziałach ── */
  const przedzialyM: { l: number; r: number; z: number }[] = [];
  {
    const pts = [M_OD, ...zeraM.filter((z) => z > M_OD && z < M_DO), M_DO];
    for (let i = 0; i + 1 < pts.length; i++) przedzialyM.push({ l: pts[i]!, r: pts[i + 1]!, z: Math.sign(w(ex.A, (pts[i]! + pts[i + 1]!) / 2)) });
  }
  const krokM = (R - L) / (M_DO - M_OD) >= 30 * fz ? 1 : 2;
  const podzialkaM: number[] = [];
  for (let v = Math.ceil(M_OD / krokM) * krokM; v <= M_DO + EPS; v += krokM) podzialkaM.push(v);

  /* ── opis ── */
  const nier = `${wspX(A)} ${RELT[rel]} ${liczba(B)}`;
  const linie: { t: string; c: string; bold?: boolean; part?: string }[] = [];
  linie.push({ t: `m = ${liczba(m)}:  ${nier}`, c: P.text, bold: true });
  if (A0) {
    const ok = holds(-B, rel);
    linie.push({ t: `A(m) = 0 → nie dzielimy: 0 ${RELT[rel]} ${liczba(B)} – ${ok ? "prawda" : "fałsz"}`, c: ok ? P.accent : P.warn });
    linie.push({ t: odpowiedz ? `x ∈ ${ok ? "ℝ" : "∅"}` : "x ∈ ?", c: odpowiedz ? (ok ? P.accent : P.warn) : P.muted, bold: true });
  } else {
    linie.push({ t: `A(m) = ${ladna(A)} ${A > 0 ? "> 0 → znak zostaje" : "< 0 → znak się odwraca"}`, c: A > 0 ? P.text : P.warn });
    const r2 = A > 0 ? rel : ODW[rel];
    linie.push({ t: odpowiedz ? `x ${RELT[r2]} ${ulamekKrotko(B / A)},  x ∈ ${zapis}` : "x ∈ ?", c: odpowiedz ? P.accent : P.muted, bold: true });
  }
  const textX = wide ? W - 280 : W / 2;
  const textY0 = wide ? 120 : yM + 50;
  const textStep = wide ? 34 : 28;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Nierówność ${ex.tekst} dla m = ${liczba(m)}: ${nier}, ${odpowiedz ? `x ∈ ${zapis}` : "zbiór zakryty"}`}>
      <defs>
        <clipPath id="nlp-plot">
          <rect x={L} y={T - 4} width={R - L} height={B0 - T + 8} />
        </clipPath>
      </defs>

      <text x={wide ? 22 : W / 2} y={38} textAnchor={wide ? "start" : "middle"} fontSize={Math.min(24, (W - 30) / (ex.tekst.length * 0.62))} fontWeight={700} fill={P.text} fontFamily={FONT_DISPLAY} pointerEvents="none">
        {ex.tekst}
      </text>

      <Osie L={L} R={R} T={T} B={B0} X={X} Y={Y} xmin={X_OD} xmax={X_DO} ymin={ex.y[0]} ymax={ex.y[1]} dx={1} dy={dyL} lx={dxL} ly={dyL} fs={fsAx} />

      {/* prawa strona: y = B(m) */}
      <SvgPart id="prawa" anchor={[L + 30, Y(Math.max(ex.y[0], Math.min(ex.y[1], Bg))) - 26]}>
        {Bg >= ex.y[0] && Bg <= ex.y[1] && (
          <g>
            <line x1={L} x2={R} y1={Y(Bg)} y2={Y(Bg)} stroke={P.y} strokeWidth={2.8} />
            <rect x={L} y={Y(Bg) - 8} width={R - L} height={16} fill="transparent" />
            <text x={L + 8} y={Y(Bg) + (Bg > (ex.y[0] + ex.y[1]) / 2 ? 22 * fz : -9)} fontSize={15 * fz} fontWeight={700} fill={P.y} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke" pointerEvents="none">
              {`y = ${ladna(Bg)}`}
            </text>
          </g>
        )}
      </SvgPart>

      {/* lewa strona: y = A(m)·x */}
      <SvgPart id="lewa" anchor={podpisL ? [podpisL.x - 30, podpisL.y + 26] : [R - 40, y0 - 30]}>
        <g clipPath="url(#nlp-plot)">
          {odpowiedz && dOk && <path d={dOk} fill="none" stroke={P.accent} strokeWidth={9} strokeOpacity={0.45} strokeLinecap="round" />}
          <line x1={X(X_OD)} x2={X(X_DO)} y1={Y(yc(Ag * X_OD))} y2={Y(yc(Ag * X_DO))} stroke={P.text} strokeWidth={3.4} strokeLinecap="round" />
          <line x1={X(X_OD)} x2={X(X_DO)} y1={Y(yc(Ag * X_OD))} y2={Y(yc(Ag * X_DO))} stroke="transparent" strokeWidth={16} />
        </g>
        {podpisL && (
          <text x={podpisL.x - 8} y={podpisL.y + (Ag > 0 ? 20 * fz : -10)} textAnchor="end" fontSize={15 * fz} fontWeight={700} fill={P.text} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke" pointerEvents="none">
            {tekstL}
          </text>
        )}
      </SvgPart>

      {/* punkt przecięcia i kraniec zbioru */}
      {x0Widac && x0 !== null && (
        <SvgPart id="przeciecie" anchor={[X(x0) + 24, Y(Bg) - 24]}>
          <g pointerEvents="none">
            <line x1={X(x0)} x2={X(x0)} y1={Y(Bg)} y2={y0} stroke={P.accent} strokeWidth={1.4} strokeDasharray="3 4" />
            <circle cx={X(x0)} cy={Y(Bg)} r={7} fill={P.accent} stroke={TLO} strokeWidth={2} />
          </g>
        </SvgPart>
      )}

      {/* zbiór rozwiązań na osi x */}
      <SvgPart id="rozwiazanie" anchor={[X(X_DO) - 30, y0 + 34]}>
        {odpowiedz && <ZbiorNaOsi Z={Zg} X={X} y={y0} od={X_OD} do={X_DO} kolor={P.accent} grubosc={7} promien={7} />}
        {odpowiedz && !Zg.length && (
          <text x={(L + X(0)) / 2} y={y0 - 12} textAnchor="middle" fontSize={17 * fz} fontWeight={700} fill={P.warn} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke" pointerEvents="none">
            brak rozwiązań: ∅
          </text>
        )}
      </SvgPart>

      {/* oś parametru m */}
      <SvgPart id="os-parametru" anchor={[XM(M_DO) - 16, yM - 34]}>
        <g pointerEvents="none" fontFamily={FONT}>
          <text x={L} y={yM - 28 * fz} fontSize={13 * fz} fontWeight={700} fill={P.muted}>
            oś parametru m
          </text>
          <line x1={L - 6} x2={R + 6} y1={yM} y2={yM} stroke={P.line} strokeWidth={2} />
          <path d={`M${R + 12},${yM} l-12,-6 v12 Z`} fill={P.line} />
          {przedzialyM.map((p, i) => {
            const biez = m > p.l && m < p.r;
            const x1 = XM(p.l);
            const x2 = XM(p.r);
            const opis = x2 - x1 > 92 * fz ? `A(m) ${p.z > 0 ? ">" : "<"} 0` : p.z > 0 ? "+" : "−";
            // podpis przedziału jak najdalej od trójkąta bieżącego m (żeby go nie zasłaniał)
            const pol = (opis.length > 2 ? opis.length * 0.56 * 13 : 10) * fz * 0.5 + 6;
            const kand = [(x1 + x2) / 2, x1 + pol + 4, x2 - pol - 4].filter((x) => x - pol >= x1 - 1 && x + pol <= x2 + 1);
            const lx = kand.length ? kand.reduce((b, x) => (Math.abs(x - XM(m)) > Math.abs(b - XM(m)) ? x : b)) : (x1 + x2) / 2;
            return (
              <g key={i}>
                <line x1={x1 + (i ? 8 : 0)} x2={x2 - (i < przedzialyM.length - 1 ? 8 : 0)} y1={yM} y2={yM} stroke={biez ? P.accent : p.z > 0 ? P.text : P.warn} strokeWidth={biez ? 6 : 4} strokeOpacity={biez ? 0.9 : 0.55} />
                <text x={lx} y={yM - 10} textAnchor="middle" fontSize={(opis.length > 2 ? 13 : 17) * fz} fontWeight={700} fill={biez ? P.accent : p.z > 0 ? P.text : P.warn}>
                  {opis}
                </text>
              </g>
            );
          })}
          {podzialkaM.map((v) => (
            <g key={v}>
              <line x1={XM(v)} x2={XM(v)} y1={yM - 4} y2={yM + 4} stroke={P.line} strokeWidth={1.2} />
              <text x={XM(v)} y={yM + 8 + 13 * fz} textAnchor="middle" fontSize={13 * fz} fill={zeraM.some((z) => Math.abs(z - v) < EPS) ? P.text : P.muted} fontWeight={zeraM.some((z) => Math.abs(z - v) < EPS) ? 700 : 400}>
                {liczba(v)}
              </text>
            </g>
          ))}
          <text x={R + 4} y={yM + 8 + 13 * fz} textAnchor="end" fontSize={15 * fz} fontWeight={700} fill={P.x}>
            m
          </text>
          {zeraM.map((z) => {
            if (z < M_OD || z > M_DO) return null;
            const ok = holds(-w(ex.B, z), rel);
            const biez = Math.abs(m - z) < EPS;
            return (
              <circle
                key={z}
                cx={XM(z)}
                cy={yM}
                r={biez ? 8 : 6.5}
                fill={odpowiedz && ok ? P.accent : TLO}
                stroke={!odpowiedz ? P.text : ok ? P.accent : P.warn}
                strokeWidth={2.6}
              />
            );
          })}
        </g>
      </SvgPart>
      <g {...dragM} role="slider" aria-label="Parametr m – przeciągnij po osi parametru" aria-valuenow={m}>
        <rect x={L - 6} y={yM - 26} width={R - L + 12} height={40} fill="transparent" />
        <path d={`M${XM(m)},${yM - 7} l-9,-15 h18 Z`} fill={P.x} stroke={TLO} strokeWidth={1.5} pointerEvents="none" />
      </g>

      {/* opis: nierówność dla bieżącego m, przypadek i wynik */}
      <SvgPart id="opis" anchor={wide ? [W - 30, textY0 - 30] : [W - 26, textY0 - 22]}>
        <g pointerEvents="none" fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
          {linie.map((l, i) => {
            const maxW = wide ? 268 : W - 20;
            const f = Math.min(17 * fz, maxW / Math.max(1, l.t.length * 0.55));
            return (
              <text key={i} x={textX} y={textY0 + i * textStep} textAnchor={wide ? "start" : "middle"} fontSize={f} fontWeight={l.bold ? 700 : 600} fill={l.c}>
                {l.t}
              </text>
            );
          })}
        </g>
      </SvgPart>
    </SvgStage>
  );
}
