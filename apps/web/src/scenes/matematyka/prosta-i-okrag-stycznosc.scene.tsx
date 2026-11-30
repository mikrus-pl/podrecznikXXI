/**
 * Prosta w postaci ogólnej, odległość punktu od prostej, prosta i okrąg, dwa okręgi (SVG) – zespół R3b
 * (matematyka LO kl. III, zakres rozszerzony). Układ współrzędnych o równych jednostkach na obu osiach;
 * wszystkie odległości, rzuty i punkty wspólne są liczone z równań (dokładnie: ułamki i pierwiastki).
 *
 * Tryby (`tryb`):
 * - "punkt": prosta k: Ax + By + C = 0 i punkt P = (px, py) (przeciąganie po kratkach albo suwaki).
 *   Odcinek PP′ (P′ – rzut prostokątny P na k) o długości d(P, k) = |A·px + B·py + C| / √(A² + B²).
 *   `trojkat` – trójkąt PMN z wyprowadzenia (PM poziomo, PN pionowo do prostej k; d to wysokość na MN).
 *   `rownolegla` – prosta l ∥ k przez P (Ax + By + C₁ = 0), `prostopadla` – prosta m ⟂ k przez P
 *   (Bx − Ay + C₂ = 0; zawiera odcinek PP′). Prosta pionowa/pozioma i P na prostej – opisane wprost.
 * - "okrag": okrąg o środku S = (a, b) i promieniu r oraz prosta k: Ax + By + C = 0 (uchwyt na prostej przesuwa ją
 *   równolegle – zmienia C). Odcinek d(S, k) porównany z promieniem r (promień rysowany w tę samą stronę),
 *   pod rysunkiem oś porównania d z r: sieczna (d < r), styczna (d = r), rozłączna (d > r); punkty wspólne
 *   policzone (dla stycznej – punkt styczności T).
 * - "okregi": okręgi o₁ (a1, b1, r1) i o₂ (a2, b2, r2) (środek S₂ do przeciągania). Odcinek S₁S₂ o długości d,
 *   pod rysunkiem oś d z progami |r₁ − r₂| i r₁ + r₂ – sześć położeń (rozłączne zewn./wewn., styczne zewn./wewn.,
 *   przecinające się, pokrywające się; d = 0 – współśrodkowe). `cieciwa` – prosta z odjęcia równań o₁ − o₂
 *   (przez punkty wspólne).
 *
 * Kolory: błękit (P.x) – prosta k (i okrąg o₂), fiolet (P.y) – okrąg, promień, kroki PM i PN, akcent – odległość d
 * i wynik (punkty wspólne), przerywane – proste pomocnicze.
 *
 * Elementy (id → YAML `parts`):
 *   punkt:  "prosta", "punkt", "odleglosc", "rzut", "trojkat", "rownolegla", "prostopadla";
 *   okrag:  "okrag", "srodek", "prosta", "odleglosc", "promien", "punkty-wspolne", "porownanie";
 *   okregi: "okrag-1", "okrag-2", "odleglosc", "punkty-wspolne", "cieciwa", "os-d".
 *   Wiersze nad rysunkiem (równania, rachunek, nazwa położenia) nie są elementami – nie bledną przy fokusie.
 * Stan (`params` / `state` / `controls`):
 *   tryb ("punkt" | "okrag" | "okregi"); A, B, C (prosta); px, py (punkt P), trojkat, rownolegla, prostopadla;
 *   a, b, r (okrąg); a1, b1, r1, a2, b2, r2, cieciwa (dwa okręgi);
 *   xmin, xmax, ymin, ymax (params: widoczny zakres – oś krótsza się wydłuża, bo jednostki są równe).
 *   Przeciąganie przestawia: px, py (punkt), C (okrag), a2, b2 (okregi) – w lekcji najlepiej jako `controls`.
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { Label, RightMark } from "./trygonometria-trojkata-wspolne";
import { Siatka, Uchwyt, clamp, krokPodzialki, num, osie, useClipId, useDrag, type Osie } from "./wykladnicza-hiperbola-i-ciagi-wspolne";

const EPS = 1e-9;
type Pt = [number, number];

/* ───────────────────────── zapis liczb i równań ───────────────────────── */

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const calk = (...v: number[]) => v.every((x) => Number.isInteger(x));

/** Ułamek l/m po skróceniu (liczby całkowite). */
function fr(l: number, m: number): string {
  if (m === 0) return "—";
  const g = gcd(Math.abs(l), Math.abs(m)) || 1;
  let a = l / g;
  let b = m / g;
  if (b < 0) {
    a = -a;
    b = -b;
  }
  return b === 1 ? liczba(a, 0) : `${a < 0 ? "−" : ""}${Math.abs(a)}/${b}`;
}

/** D = s²·t, t bez kwadratów. */
function rozklad(D: number): [number, number] {
  let s = 1;
  let t = D;
  for (let k = 2; k * k <= t; k++) {
    while (t % (k * k) === 0) {
      t /= k * k;
      s *= k;
    }
  }
  return [s, t];
}

/** √D dokładnie: 5, 5√2, √13 (D całkowite). */
function pierw(D: number): string {
  if (!Number.isInteger(D) || D < 0) return liczba(Math.sqrt(D), 2);
  const [s, t] = rozklad(D);
  if (t === 1) return String(s);
  return `${s === 1 ? "" : s}√${t}`;
}

/** N/√D dokładnie (N ≥ 0, D > 0 całkowite): 17/5, √2/2, 3√2; przy niewymiernym – z przybliżeniem. */
function przezPierw(N: number, D: number): { t: string; niewym: boolean } {
  if (!calk(N, D) || D <= 0) return { t: liczba(N / Math.sqrt(D), 2), niewym: false };
  if (N === 0) return { t: "0", niewym: false };
  const [s, t] = rozklad(D);
  if (t === 1) return { t: fr(N, s), niewym: false };
  const g = gcd(N, s * t) || 1;
  const p = N / g;
  const q = (s * t) / g;
  return { t: `${p === 1 ? "" : p}√${t}${q === 1 ? "" : `/${q}`}`, niewym: true };
}

/** Wyraz równania: „3x”, „− 4y”, „+ 7”. */
function wyraz(k: number, s: string, pierwszy: boolean): string {
  const abs = Math.abs(k);
  const coef = s && abs === 1 ? "" : liczba(abs, 2);
  if (pierwszy) return `${k < 0 ? "−" : ""}${coef}${s}`;
  return `${k < 0 ? "−" : "+"} ${coef}${s}`;
}
function prostaTxt(A: number, B: number, C: number): string {
  const out: string[] = [];
  if (Math.abs(A) > EPS) out.push(wyraz(A, "x", out.length === 0));
  if (Math.abs(B) > EPS) out.push(wyraz(B, "y", out.length === 0));
  if (Math.abs(C) > EPS) out.push(wyraz(C, "", out.length === 0));
  return `${out.length ? out.join(" ") : "0"} = 0`;
}
function nawias(v: string, a: number): string {
  if (Math.abs(a) < EPS) return `${v}²`;
  return `(${v} ${a > 0 ? "−" : "+"} ${liczba(Math.abs(a), 2)})²`;
}
const okragTxt = (a: number, b: number, r: number) => `${nawias("x", a)} + ${nawias("y", b)} = ${liczba(r * r, 2)}`;
const par = (v: number) => (v < 0 ? `(${liczba(v, 2)})` : liczba(v, 2));
const pt = (x: number, y: number) => `(${liczba(x, 2)}, ${liczba(y, 2)})`;

/** |A·x + B·y + C| w zapisie podstawienia: „|3·2 − 4·(−1) + 7|”. */
function podstaw(A: number, B: number, C: number, x: number, y: number): string {
  const out: string[] = [];
  if (Math.abs(A) > EPS) out.push(`${liczba(A, 2)}·${par(x)}`);
  if (Math.abs(B) > EPS) out.push(out.length ? `${B < 0 ? "−" : "+"} ${liczba(Math.abs(B), 2)}·${par(y)}` : `${liczba(B, 2)}·${par(y)}`);
  if (Math.abs(C) > EPS) out.push(out.length ? `${C < 0 ? "−" : "+"} ${liczba(Math.abs(C), 2)}` : liczba(C, 2));
  return `|${out.join(" ") || "0"}|`;
}

/* ───────────────────────── wspólne rysowanie ───────────────────────── */

function useWymiary() {
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const narrow = size.w > 0 && size.w < 440;
  // na telefonie płótno jest prawie kwadratowe – wysokość viewBox = wysokość płótna (napisy w skali 1 : 1)
  const H = narrow ? Math.round(clamp(size.h || 420, 330, 420)) : 460;
  const W = viewWidth(size, H, 330, 900);
  return { svgRef, W, H, narrow, fs: narrow ? 14 : 15 };
}

type Wiersz = { t: string; c?: string; b?: boolean };
function Naglowek({ wiersze, narrow, fs }: { wiersze: Wiersz[]; narrow: boolean; fs: number }) {
  return (
    <g fontFamily={FONT} pointerEvents="none">
      {wiersze.map((w, i) => (
        <text key={i} x={14} y={(narrow ? 21 : 25) + i * (narrow ? 20 : 22)} fontSize={fs} fontWeight={w.b ? 700 : 500} fill={w.c ?? P.text}>
          {w.t}
        </text>
      ))}
    </g>
  );
}
const topDla = (n: number, narrow: boolean) => (narrow ? 21 : 25) + n * (narrow ? 20 : 22) - 4;

/** Odcinek prostej Ax + By + C = 0 wystający poza widok (rysowany z przycięciem). */
function prostaOdc(o: Osie, A: number, B: number, C: number): { x1: number; y1: number; x2: number; y2: number } | null {
  if (A * A + B * B < 1e-12) return null;
  const m = 2 + (o.x1 - o.x0);
  if (Math.abs(B) >= Math.abs(A)) {
    const xa = o.x0 - m;
    const xb = o.x1 + m;
    return { x1: o.X(xa), y1: o.Y((-C - A * xa) / B), x2: o.X(xb), y2: o.Y((-C - A * xb) / B) };
  }
  const ya = o.y0 - m;
  const yb = o.y1 + m;
  return { x1: o.X((-C - B * ya) / A), y1: o.Y(ya), x2: o.X((-C - B * yb) / A), y2: o.Y(yb) };
}

/** Punkt prostej najbliżej rogu widoku (do podpisu „k”). */
function podpisProstej(o: Osie, A: number, B: number, C: number, prawo = true): Pt | null {
  const pts: Pt[] = [];
  for (let i = 0; i <= 60; i++) {
    const t = i / 60;
    if (Math.abs(B) >= Math.abs(A)) {
      const x = o.x0 + (o.x1 - o.x0) * t;
      pts.push([x, (-C - A * x) / B]);
    } else {
      const y = o.y0 + (o.y1 - o.y0) * t;
      pts.push([(-C - B * y) / A, y]);
    }
  }
  const mx = (o.x1 - o.x0) * 0.08;
  const my = (o.y1 - o.y0) * 0.1;
  const inside = pts.filter(([x, y]) => x > o.x0 + mx && x < o.x1 - mx && y > o.y0 + my && y < o.y1 - my);
  if (!inside.length) return null;
  inside.sort((p, q) => (prawo ? q[0] - p[0] : p[0] - q[0]));
  return inside[0]!;
}

function useUklad(narrow: boolean, W: number, H: number, top: number, dol: number, def: [number, number, number, number]) {
  const xmin = num(useSceneValue<unknown>("xmin", def[0]), def[0]);
  const xmax = num(useSceneValue<unknown>("xmax", def[1]), def[1]);
  const ymin = num(useSceneValue<unknown>("ymin", def[2]), def[2]);
  const ymax = num(useSceneValue<unknown>("ymax", def[3]), def[3]);
  const box = { x: narrow ? 12 : 16, y: top + 8, w: 0, h: 0 };
  box.w = W - box.x - (narrow ? 22 : 28);
  box.h = H - box.y - dol - 14;
  const o = osie(box, xmin, xmax, ymin, ymax, true);
  const krok = krokPodzialki(Math.max(o.x1 - o.x0, o.y1 - o.y0), narrow ? 8 : 14);
  return { o, krok };
}

/* ═════════════════════════ tryb „punkt” ═════════════════════════ */

function Punkt() {
  const scene = useScene();
  const { svgRef, W, H, narrow, fs } = useWymiary();
  const AIn = num(useSceneValue<unknown>("A", 3), 3);
  const BIn = num(useSceneValue<unknown>("B", -4), -4);
  const CIn = num(useSceneValue<unknown>("C", 7), 7);
  const pxIn = num(useSceneValue<unknown>("px", 2), 2);
  const pyIn = num(useSceneValue<unknown>("py", -1), -1);
  const trojkat = !!useSceneValue("trojkat", false);
  const rown = !!useSceneValue("rownolegla", false);
  const prost = !!useSceneValue("prostopadla", false);
  const clipId = useClipId("pos-p");
  const [A, B, C, px, py] = useTween([AIn, BIn, CIn, pxIn, pyIn], 7, scene.motion > 0) as [number, number, number, number, number];

  /* rachunek – z wartości docelowych */
  const D = AIn * AIn + BIn * BIn;
  const brak = D < EPS;
  const Nv = AIn * pxIn + BIn * pyIn + CIn;
  const L = Math.abs(Nv);
  const dV = brak ? 0 : L / Math.sqrt(D);
  const dEx = przezPierw(L, D);
  const naProstej = !brak && L < EPS;

  const wiersze: Wiersz[] = [{ t: `k: ${prostaTxt(AIn, BIn, CIn)},   P = ${pt(pxIn, pyIn)}`, b: true }];
  const mian = narrow ? `√${liczba(D, 2)}` : `√(${par(AIn)}² + ${par(BIn)}²)`;
  const dKon = !calk(L, D) ? dEx.t : dEx.niewym ? `${dEx.t} ≈ ${liczba(dV, 2)}` : dEx.t.includes("/") ? `${dEx.t} = ${liczba(dV, 2)}` : dEx.t;
  if (brak) wiersze.push({ t: "A = B = 0 – to równanie nie opisuje prostej", c: P.warn, b: true });
  else if (naProstej) wiersze.push({ t: `${podstaw(AIn, BIn, CIn, pxIn, pyIn)} = 0  →  P leży na k, d = 0`, c: P.accent, b: true });
  else wiersze.push({ t: `d = ${podstaw(AIn, BIn, CIn, pxIn, pyIn)} / ${mian} = ${dKon}`, c: P.accent, b: true });
  if (trojkat && !brak && !naProstej) {
    if (Math.abs(AIn) < EPS) wiersze.push({ t: `k pozioma: d = |PN| = ${dEx.t} (punktu M nie ma)`, c: P.y });
    else if (Math.abs(BIn) < EPS) wiersze.push({ t: `k pionowa: d = |PM| = ${dEx.t} (punktu N nie ma)`, c: P.y });
    else if (calk(L, AIn, BIn)) {
      const mnTxt = Number.isInteger(Math.sqrt(D)) ? fr(L * Math.sqrt(D), Math.abs(AIn * BIn)) : `${L}√${D}/${Math.abs(AIn * BIn)}`;
      const pm = fr(L, Math.abs(AIn));
      const pn = fr(L, Math.abs(BIn));
      wiersze.push({ t: narrow ? `|PM| = ${pm}, |PN| = ${pn}, |MN| = ${mnTxt}` : `|PM| = L/|A| = ${pm},  |PN| = L/|B| = ${pn},  |MN| = ${mnTxt}   (L = ${liczba(L, 2)})`, c: P.y });
      wiersze.push({ t: `d = |PM| · |PN| / |MN| = ${dEx.t}`, c: P.muted });
    } else wiersze.push({ t: `|PM| = ${liczba(L / Math.abs(AIn), 2)},  |PN| = ${liczba(L / Math.abs(BIn), 2)}`, c: P.y });
  }
  const C1 = -(AIn * pxIn + BIn * pyIn);
  const C2 = -(BIn * pxIn - AIn * pyIn);
  if (rown && !brak) wiersze.push({ t: `l ∥ k: ${prostaTxt(AIn, BIn, C1)}${narrow ? "" : "   (A₁B₂ − A₂B₁ = 0)"}`, c: P.muted });
  if (prost && !brak) wiersze.push({ t: `m ⟂ k: ${prostaTxt(BIn, -AIn, C2)}${narrow ? "" : "   (A₁A₂ + B₁B₂ = 0)"}`, c: P.muted });

  const top = topDla(Math.max(3, wiersze.length), narrow);
  const { o, krok } = useUklad(narrow, W, H, top, 0, [-5, 7, -5, 6]);
  const { X, Y } = o;

  /* geometria – z wartości animowanych */
  const Dt = A * A + B * B;
  const ok = Dt > 1e-9;
  const Nt = A * px + B * py + C;
  const Pp: Pt = ok ? [px - (Nt / Dt) * A, py - (Nt / Dt) * B] : [px, py];
  const lk = ok ? prostaOdc(o, A, B, C) : null;
  const ll = ok && rown ? prostaOdc(o, A, B, -(A * px + B * py)) : null;
  const lm = ok && prost ? prostaOdc(o, B, -A, -(B * px - A * py)) : null;
  const labK = ok ? podpisProstej(o, A, B, C) : null;
  const M: Pt | null = ok && Math.abs(A) > 1e-6 ? [-(B * py + C) / A, py] : null;
  const Nn: Pt | null = ok && Math.abs(B) > 1e-6 ? [px, -(A * px + C) / B] : null;
  const dPx = Math.hypot(X(Pp[0]) - X(px), Y(Pp[1]) - Y(py));
  const u: Pt = dPx > 1 ? [(X(px) - X(Pp[0])) / dPx, (Y(py) - Y(Pp[1])) / dPx] : [0, -1];
  const along: Pt = [-u[1], u[0]];

  const drag = useDrag(svgRef, (p) => {
    const nx = clamp(Math.round(o.odX(p.x)), Math.ceil(o.x0), Math.floor(o.x1));
    const ny = clamp(Math.round(o.odY(p.y)), Math.ceil(o.y0), Math.floor(o.y1));
    if (nx !== pxIn) scene.setValue("px", nx);
    if (ny !== pyIn) scene.setValue("py", ny);
  });

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Odległość punktu P od prostej k: ${dEx.t}`}>
      <defs>
        <clipPath id={clipId}>
          <rect x={o.box.x} y={o.box.y} width={o.box.w} height={o.box.h} />
        </clipPath>
      </defs>
      <Naglowek wiersze={wiersze} narrow={narrow} fs={fs} />
      <Siatka o={o} krokX={krok} krokY={krok} fs={fs - 1} />

      <g clipPath={`url(#${clipId})`}>
        <SvgPart id="rownolegla" anchor={ll ? [X(px) - 40, Y(py) - 26] : [X(px), Y(py)]}>
          {ll && <line {...ll} stroke={P.muted} strokeWidth={2} strokeDasharray="9 6" />}
        </SvgPart>
        <SvgPart id="prostopadla" anchor={lm ? [X(px) + u[0] * 40 + 24, Y(py) + u[1] * 40] : [X(px), Y(py)]}>
          {lm && <line {...lm} stroke={P.accent} strokeOpacity={0.6} strokeWidth={1.8} strokeDasharray="4 6" />}
        </SvgPart>
        <SvgPart id="prosta" anchor={labK ? [X(labK[0]) - 18, Y(labK[1]) + 26] : [o.box.x + 30, o.box.y + 30]}>
          {lk && <line {...lk} stroke={P.x} strokeWidth={2.6} />}
          {labK && (
            <Label x={X(labK[0]) - 6} y={Y(labK[1]) - 16} size={fs + 1} color={P.x} weight={700} anchor="end">
              k
            </Label>
          )}
        </SvgPart>
        {trojkat && ok && !naProstej && (
          <SvgPart id="trojkat" anchor={M ? [X((M[0] + px) / 2), Y(py) + (Nn && Nn[1] > py ? 22 : -22)] : [X(px) + 20, Y(py)]}>
            {M && Nn && <path d={`M${X(px)},${Y(py)} L${X(M[0])},${Y(M[1])} L${X(Nn[0])},${Y(Nn[1])} Z`} fill={P.y} fillOpacity={0.08} />}
            {M && <line x1={X(px)} y1={Y(py)} x2={X(M[0])} y2={Y(M[1])} stroke={P.y} strokeWidth={3} strokeLinecap="round" />}
            {Nn && <line x1={X(px)} y1={Y(py)} x2={X(Nn[0])} y2={Y(Nn[1])} stroke={P.y} strokeWidth={3} strokeLinecap="round" />}
            {M && Nn && (
              <RightMark
                x={X(px)}
                y={Y(py)}
                d1={[Math.sign(M[0] - px) || 1, 0]}
                d2={[0, -(Math.sign(Nn[1] - py) || 1)]}
                size={12}
                color={P.y}
              />
            )}
            {M && (
              <>
                <circle cx={X(M[0])} cy={Y(M[1])} r={4.5} fill={P.y} />
                <Label x={X(M[0])} y={Y(M[1]) + (Nn && Nn[1] > py ? 16 : -16)} size={fs} color={P.y} weight={700}>
                  M
                </Label>
              </>
            )}
            {Nn && (
              <>
                <circle cx={X(Nn[0])} cy={Y(Nn[1])} r={4.5} fill={P.y} />
                <Label x={X(Nn[0]) + (M && M[0] < px ? 14 : -14)} y={Y(Nn[1])} size={fs} color={P.y} weight={700}>
                  N
                </Label>
              </>
            )}
          </SvgPart>
        )}
      </g>

      {ok && !naProstej && (
        <SvgPart id="odleglosc" anchor={[(X(px) + X(Pp[0])) / 2 + along[0] * 30, (Y(py) + Y(Pp[1])) / 2 + along[1] * 30]}>
          <line x1={X(px)} y1={Y(py)} x2={X(Pp[0])} y2={Y(Pp[1])} stroke={P.accent} strokeWidth={3.2} strokeLinecap="round" />
          <Label x={(X(px) + X(Pp[0])) / 2 - along[0] * 18} y={(Y(py) + Y(Pp[1])) / 2 - along[1] * 18} size={fs} color={P.accent} weight={700}>
            d
          </Label>
        </SvgPart>
      )}
      {ok && !naProstej && (
        <SvgPart id="rzut" anchor={[X(Pp[0]) - u[0] * 26 + along[0] * 22, Y(Pp[1]) - u[1] * 26 + along[1] * 22]}>
          <RightMark x={X(Pp[0])} y={Y(Pp[1])} d1={u} d2={along} size={11} color={P.accent} />
          <circle cx={X(Pp[0])} cy={Y(Pp[1])} r={4.5} fill={P.accent} stroke="#0b0a1c" strokeWidth={1.5} />
          <Label x={X(Pp[0]) - u[0] * 18 - along[0] * 16} y={Y(Pp[1]) - u[1] * 18 - along[1] * 16} size={fs} color={P.accent} weight={700}>
            P′
          </Label>
        </SvgPart>
      )}

      <SvgPart id="punkt" anchor={[X(px) + 26, Y(py) + 24]}>
        <Label x={X(px) + u[0] * 20 + 12} y={Y(py) + u[1] * 20 - 4} size={fs} weight={700} anchor="start">
          P
        </Label>
      </SvgPart>
      <g {...drag} aria-label="Przeciągnij punkt P">
        <Uchwyt x={X(px)} y={Y(py)} kolor={P.text} r={7} />
      </g>
    </SvgStage>
  );
}

/* ═════════════════════════ tryb „okrag” ═════════════════════════ */

function OsPorownania({ x0, x1, y, r, d, fs, narrow, stan }: { x0: number; x1: number; y: number; r: number; d: number; fs: number; narrow: boolean; stan: 0 | 1 | 2 }) {
  const max = Math.max(r * 2, d * 1.15, 1);
  const X = (v: number) => x0 + (clamp(v, 0, max) / max) * (x1 - x0);
  const kol = (s: number) => (s === stan ? P.accent : P.faint);
  return (
    <g pointerEvents="none" fontFamily={FONT}>
      <line x1={X(0)} y1={y} x2={X(r)} y2={y} stroke={kol(2)} strokeWidth={7} />
      <line x1={X(r)} y1={y} x2={X(max)} y2={y} stroke={kol(0)} strokeWidth={7} />
      <circle cx={X(r)} cy={y} r={6.5} fill="#0b0a1c" stroke={stan === 1 ? P.accent : P.y} strokeWidth={2.4} />
      <text x={X(r)} y={y - 12} textAnchor="middle" fontSize={fs - 1} fontWeight={600} fill={stan === 1 ? P.accent : P.y}>
        {stan === 1 ? `d = r = ${liczba(r, 2)}` : `r = ${liczba(r, 2)}`}
      </text>
      {X(r) - X(0) > (narrow ? 110 : 190) && (
        <text x={X(r / 2) - (narrow ? 12 : 20)} y={y - 12} textAnchor="middle" fontSize={fs - 2} fill={stan === 2 ? P.accent : P.dim}>
          {narrow ? "sieczna" : "d < r: sieczna"}
        </text>
      )}
      {X(max) - X(r) > (narrow ? 120 : 200) && (
        <text x={(X(r) + X(max)) / 2 + (narrow ? 12 : 20)} y={y - 12} textAnchor="middle" fontSize={fs - 2} fill={stan === 0 ? P.accent : P.dim}>
          {narrow ? "rozłączna" : "d > r: rozłączna"}
        </text>
      )}
      <text x={X(0)} y={y + 22} textAnchor="middle" fontSize={fs - 2} fill={P.dim}>
        0
      </text>
      <path d={`M${X(d)},${y + 5} l-7,12 h14 Z`} fill={P.accent} />
    </g>
  );
}

function Okrag() {
  const scene = useScene();
  const { svgRef, W, H, narrow, fs } = useWymiary();
  const aIn = num(useSceneValue<unknown>("a", 1), 1);
  const bIn = num(useSceneValue<unknown>("b", -2), -2);
  const rIn = Math.max(0.5, num(useSceneValue<unknown>("r", 5), 5));
  const AIn = num(useSceneValue<unknown>("A", 1), 1);
  const BIn = num(useSceneValue<unknown>("B", -1), -1);
  const CIn = num(useSceneValue<unknown>("C", -4), -4);
  const clipId = useClipId("pos-o");
  const [a, b, r, A, B, C] = useTween([aIn, bIn, rIn, AIn, BIn, CIn], 7, scene.motion > 0) as number[] as [number, number, number, number, number, number];

  /* rachunek – dokładnie, z wartości docelowych */
  const D = AIn * AIn + BIn * BIn;
  const brak = D < EPS;
  const L = Math.abs(AIn * aIn + BIn * bIn + CIn);
  const dV = brak ? 0 : L / Math.sqrt(D);
  const dEx = przezPierw(L, D);
  // porównanie d z r: d² · D = L² vs r² · D – dokładnie dla liczb całkowitych
  const cmp = brak ? 0 : calk(L, D, rIn * rIn) ? Math.sign(L * L - rIn * rIn * D) : Math.abs(dV - rIn) < 1e-9 ? 0 : Math.sign(dV - rIn);
  const stan: 0 | 1 | 2 = cmp > 0 ? 0 : cmp === 0 ? 1 : 2;
  const nazwy = narrow
    ? ["rozłączna: 0 punktów wspólnych", "styczna: 1 punkt wspólny", "sieczna: 2 punkty wspólne"]
    : ["prosta rozłączna z okręgiem: 0 punktów wspólnych", "prosta styczna do okręgu: 1 punkt wspólny", "prosta sieczna okręgu: 2 punkty wspólne"];
  const znak = [">", "=", "<"][stan]!;

  /* punkty wspólne (dokładne – z wartości docelowych) */
  const F0: Pt = brak ? [aIn, bIn] : [aIn - ((AIn * aIn + BIn * bIn + CIn) / D) * AIn, bIn - ((AIn * aIn + BIn * bIn + CIn) / D) * BIn];
  const tdir: Pt = brak ? [1, 0] : [-BIn / Math.sqrt(D), AIn / Math.sqrt(D)];
  const h0 = stan === 2 ? Math.sqrt(Math.max(0, rIn * rIn - dV * dV)) : 0;
  const wspolne: Pt[] = stan === 0 || brak ? [] : stan === 1 ? [F0] : [[F0[0] + tdir[0] * h0, F0[1] + tdir[1] * h0], [F0[0] - tdir[0] * h0, F0[1] - tdir[1] * h0]];
  const ladne = (v: number) => Math.abs(v * 2 - Math.round(v * 2)) < 1e-6;

  const wiersze: Wiersz[] = [
    { t: narrow ? `S = ${pt(aIn, bIn)}, r = ${liczba(rIn, 2)};  k: ${prostaTxt(AIn, BIn, CIn)}` : `o: ${okragTxt(aIn, bIn, rIn)},   k: ${prostaTxt(AIn, BIn, CIn)}`, b: true },
    brak
      ? { t: "A = B = 0 – to nie jest prosta", c: P.warn }
      : {
          t: narrow
            ? `d = ${podstaw(AIn, BIn, CIn, aIn, bIn)}/√${liczba(D, 2)} = ${dEx.t}${dEx.niewym ? ` ≈ ${liczba(dV, 2)}` : ""}`
            : `d(S, k) = ${podstaw(AIn, BIn, CIn, aIn, bIn)} / √(${par(AIn)}² + ${par(BIn)}²) = ${dEx.t}${dEx.niewym ? ` ≈ ${liczba(dV, 2)}` : ""}`,
          c: P.text,
        },
    { t: brak ? "" : `d ${znak} r  →  ${nazwy[stan]}`, c: P.accent, b: true },
  ];
  if (!brak && wspolne.length && wspolne.every((p) => ladne(p[0]) && ladne(p[1])))
    wiersze.push({ t: `${stan === 1 ? "T" : "P₁, P₂"} = ${wspolne.map((p) => pt(p[0], p[1])).join(", ")}`, c: P.muted });

  const dol = narrow ? 58 : 62;
  const top = topDla(Math.max(3, wiersze.length), narrow);
  const { o, krok } = useUklad(narrow, W, H, top, dol, [-6, 8, -8, 4]);
  const { X, Y } = o;
  const u = X(1) - X(0);

  /* geometria – animowana */
  const Dt = A * A + B * B;
  const ok = Dt > 1e-9;
  const Nt = A * a + B * b + C;
  const F: Pt = ok ? [a - (Nt / Dt) * A, b - (Nt / Dt) * B] : [a, b];
  const dT = ok ? Math.abs(Nt) / Math.sqrt(Dt) : 0;
  const nrm: Pt = ok ? (dT > 1e-6 ? [(F[0] - a) / dT, (F[1] - b) / dT] : [A / Math.sqrt(Dt), B / Math.sqrt(Dt)]) : [1, 0];
  const R: Pt = [a + nrm[0] * r, b + nrm[1] * r];
  const tt: Pt = ok ? [-B / Math.sqrt(Dt), A / Math.sqrt(Dt)] : [1, 0];
  const lk = ok ? prostaOdc(o, A, B, C) : null;
  const labK = ok ? podpisProstej(o, A, B, C) : null;
  // promień obok odcinka d (przesunięty wzdłuż prostej, żeby się nie nakładały)
  const off = 0.55;
  const Rs: Pt = [a + tt[0] * off, b + tt[1] * off];
  const Re: Pt = [R[0] + tt[0] * off, R[1] + tt[1] * off];

  const drag = useDrag(svgRef, (p) => {
    if (!ok) return;
    const x = o.odX(p.x);
    const y = o.odY(p.y);
    const nc = Math.round(-(AIn * x + BIn * y));
    if (nc !== CIn) scene.setValue("C", nc);
  });

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Okrąg i prosta: ${nazwy[stan]}`}>
      <defs>
        <clipPath id={clipId}>
          <rect x={o.box.x} y={o.box.y} width={o.box.w} height={o.box.h} />
        </clipPath>
      </defs>
      <Naglowek wiersze={wiersze} narrow={narrow} fs={fs} />
      <Siatka o={o} krokX={krok} krokY={krok} fs={fs - 1} />

      <g clipPath={`url(#${clipId})`}>
        <SvgPart id="okrag" anchor={[X(a - r * 0.71) - 8, Y(b + r * 0.71) - 8]}>
          <circle cx={X(a)} cy={Y(b)} r={r * u} fill={P.y} fillOpacity={0.06} stroke={P.y} strokeWidth={2.6} />
        </SvgPart>
        <SvgPart id="prosta" anchor={labK ? [X(labK[0]) - 18, Y(labK[1]) + 26] : [o.box.x + 30, o.box.y + 30]}>
          {lk && <line {...lk} stroke={P.x} strokeWidth={2.6} />}
          {labK && (
            <Label x={X(labK[0]) - 6} y={Y(labK[1]) - 16} size={fs + 1} color={P.x} weight={700} anchor="end">
              k
            </Label>
          )}
        </SvgPart>
        <SvgPart id="promien" anchor={[X((Rs[0] + Re[0]) / 2) + tt[0] * 26, Y((Rs[1] + Re[1]) / 2) - tt[1] * 26]}>
          <line x1={X(Rs[0])} y1={Y(Rs[1])} x2={X(Re[0])} y2={Y(Re[1])} stroke={P.y} strokeWidth={2.4} strokeDasharray="6 4" />
          <Label x={X((Rs[0] + Re[0]) / 2) + tt[0] * 16} y={Y((Rs[1] + Re[1]) / 2) - tt[1] * 16} size={fs} color={P.y} weight={700}>
            r
          </Label>
        </SvgPart>
      </g>

      {ok && dT > 1e-3 && (
        <SvgPart id="odleglosc" anchor={[X((a + F[0]) / 2) - tt[0] * 30, Y((b + F[1]) / 2) + tt[1] * 30]}>
          <line x1={X(a)} y1={Y(b)} x2={X(F[0])} y2={Y(F[1])} stroke={P.accent} strokeWidth={3.2} strokeLinecap="round" />
          <RightMark x={X(F[0])} y={Y(F[1])} d1={[-nrm[0], nrm[1]]} d2={[tt[0], -tt[1]]} size={10} color={P.accent} />
          <Label x={X((a + F[0]) / 2) - tt[0] * 16} y={Y((b + F[1]) / 2) + tt[1] * 16} size={fs} color={P.accent} weight={700}>
            d
          </Label>
        </SvgPart>
      )}

      <SvgPart id="srodek" anchor={[X(a) - 22, Y(b) + 22]}>
        <circle cx={X(a)} cy={Y(b)} r={5} fill={P.text} stroke="#0b0a1c" strokeWidth={1.5} />
        <Label x={X(a) - nrm[0] * 16} y={Y(b) + nrm[1] * 16} size={fs} weight={700}>
          S
        </Label>
      </SvgPart>

      <SvgPart id="punkty-wspolne" anchor={wspolne[0] ? [X(wspolne[0][0]) + 22, Y(wspolne[0][1]) - 18] : [X(F[0]), Y(F[1]) - 20]}>
        {wspolne.map((p, i) => (
          <g key={i}>
            <circle cx={X(p[0])} cy={Y(p[1])} r={6.5} fill={P.accent} stroke="#0b0a1c" strokeWidth={2} />
            {ladne(p[0]) && ladne(p[1]) && !narrow && (
              <Label x={X(p[0]) + 10} y={Y(p[1]) - 16} size={fs - 1} color={P.accent} anchor="start">
                {`${stan === 1 ? "T" : `P${i ? "₂" : "₁"}`} ${pt(p[0], p[1])}`}
              </Label>
            )}
          </g>
        ))}
      </SvgPart>

      {ok && (
        <g {...drag} aria-label="Przeciągnij prostą k">
          <circle cx={X(F[0]) + tt[0] * u * 1.6} cy={Y(F[1]) - tt[1] * u * 1.6} r={20} fill="transparent" />
          <rect
            x={X(F[0]) + tt[0] * u * 1.6 - 7}
            y={Y(F[1]) - tt[1] * u * 1.6 - 7}
            width={14}
            height={14}
            rx={3}
            fill={P.x}
            stroke="#0b0a1c"
            strokeWidth={2}
            transform={`rotate(45 ${X(F[0]) + tt[0] * u * 1.6} ${Y(F[1]) - tt[1] * u * 1.6})`}
          />
        </g>
      )}

      <SvgPart id="porownanie" anchor={[W - (narrow ? 26 : 34), H - dol + 6]}>
        {!brak && (
          <OsPorownania x0={narrow ? 22 : 40} x1={W - (narrow ? 22 : 40)} y={H - dol + 28} r={rIn} d={dV} fs={fs} narrow={narrow} stan={stan} />
        )}
      </SvgPart>
    </SvgStage>
  );
}

/* ═════════════════════════ tryb „okregi” ═════════════════════════ */

function Okregi() {
  const scene = useScene();
  const { svgRef, W, H, narrow, fs } = useWymiary();
  const a1In = num(useSceneValue<unknown>("a1", 1), 1);
  const b1In = num(useSceneValue<unknown>("b1", 2), 2);
  const r1In = Math.max(0.5, num(useSceneValue<unknown>("r1", 5), 5));
  const a2In = num(useSceneValue<unknown>("a2", 6), 6);
  const b2In = num(useSceneValue<unknown>("b2", 7), 7);
  const r2In = Math.max(0.5, num(useSceneValue<unknown>("r2", 5), 5));
  const cieciwa = !!useSceneValue("cieciwa", false);
  const clipId = useClipId("pos-oo");
  const [a1, b1, r1, a2, b2, r2] = useTween([a1In, b1In, r1In, a2In, b2In, r2In], 7, scene.motion > 0) as number[] as [number, number, number, number, number, number];

  /* klasyfikacja – dokładnie (porównanie kwadratów) */
  const dx = a2In - a1In;
  const dy = b2In - b1In;
  const d2 = dx * dx + dy * dy;
  const dV = Math.sqrt(d2);
  const lo = Math.abs(r1In - r2In);
  const hi = r1In + r2In;
  const sg = (x: number, y: number) => (Math.abs(x - y) < 1e-9 ? 0 : Math.sign(x - y));
  let nazwa: string;
  let pkt: number | "∞";
  let strefa: number; // 0 rozł. wewn., 1 styczne wewn., 2 przecinające, 3 styczne zewn., 4 rozł. zewn., 5 pokrywają się
  if (d2 < EPS && lo < EPS) [nazwa, pkt, strefa] = ["okręgi się pokrywają", "∞", 5];
  else if (sg(d2, hi * hi) > 0) [nazwa, pkt, strefa] = ["rozłączne zewnętrznie", 0, 4];
  else if (sg(d2, hi * hi) === 0) [nazwa, pkt, strefa] = ["styczne zewnętrznie", 1, 3];
  else if (sg(d2, lo * lo) > 0) [nazwa, pkt, strefa] = ["przecinają się", 2, 2];
  else if (sg(d2, lo * lo) === 0) [nazwa, pkt, strefa] = ["styczne wewnętrznie", 1, 1];
  else [nazwa, pkt, strefa] = [d2 < EPS ? "rozłączne wewnętrznie (współśrodkowe)" : "rozłączne wewnętrznie", 0, 0];
  const warunek = ["d < |r₁ − r₂|", "d = |r₁ − r₂|", "|r₁ − r₂| < d < r₁ + r₂", "d = r₁ + r₂", "d > r₁ + r₂", "d = 0, r₁ = r₂"][strefa]!;
  const ilePkt = pkt === "∞" ? "nieskończenie wiele punktów wspólnych" : pkt === 1 ? "1 punkt wspólny" : pkt === 2 ? "2 punkty wspólne" : "0 punktów wspólnych";

  /* punkty wspólne (dokładne) */
  const wspolne: Pt[] = [];
  if (pkt !== "∞" && pkt > 0 && dV > EPS) {
    const aa = (d2 + r1In * r1In - r2In * r2In) / (2 * dV);
    const h = pkt === 1 ? 0 : Math.sqrt(Math.max(0, r1In * r1In - aa * aa));
    const ex: Pt = [dx / dV, dy / dV];
    const M: Pt = [a1In + ex[0] * aa, b1In + ex[1] * aa];
    wspolne.push([M[0] - ex[1] * h, M[1] + ex[0] * h]);
    if (pkt === 2) wspolne.push([M[0] + ex[1] * h, M[1] - ex[0] * h]);
  }
  const ladne = (v: number) => Math.abs(v * 2 - Math.round(v * 2)) < 1e-6;

  /* prosta z odjęcia równań: 2(a₂ − a₁)x + 2(b₂ − b₁)y + (a₁² + b₁² − r₁² − a₂² − b₂² + r₂²) = 0 */
  let rA = 2 * dx;
  let rB = 2 * dy;
  let rC = a1In * a1In + b1In * b1In - r1In * r1In - a2In * a2In - b2In * b2In + r2In * r2In;
  if (calk(rA, rB, rC)) {
    const g = gcd(gcd(Math.abs(rA), Math.abs(rB)), Math.abs(rC)) || 1;
    const s = rA < 0 || (rA === 0 && rB < 0) ? -1 : 1;
    rA = (s * rA) / g;
    rB = (s * rB) / g;
    rC = (s * rC) / g;
  }

  const dTxt = calk(d2) && !Number.isInteger(dV) ? `√${d2}${pierw(d2) !== `√${d2}` ? ` = ${pierw(d2)}` : ""} ≈ ${liczba(dV, 2)}` : liczba(dV, 2);
  const wiersze: Wiersz[] = narrow
    ? [
        { t: `S₁${pt(a1In, b1In)}, r₁ = ${liczba(r1In, 2)};  S₂${pt(a2In, b2In)}, r₂ = ${liczba(r2In, 2)}`, b: true },
        { t: `d = |S₁S₂| = ${dTxt}`, c: P.text },
        { t: nazwa, c: P.accent, b: true },
      ]
    : [
        { t: `o₁: ${okragTxt(a1In, b1In, r1In)},   o₂: ${okragTxt(a2In, b2In, r2In)}`, b: true },
        { t: `d = |S₁S₂| = ${dTxt},   |r₁ − r₂| = ${liczba(lo, 2)},   r₁ + r₂ = ${liczba(hi, 2)}`, c: P.text },
        { t: W < 700 ? `${warunek}  →  ${nazwa}` : `${warunek}  →  ${nazwa}: ${ilePkt}`, c: P.accent, b: true },
      ];
  if (cieciwa && dV > EPS) wiersze.push({ t: `o₁ − o₂:  ${prostaTxt(rA, rB, rC)}`, c: P.muted });
  else if (wspolne.length && wspolne.every((p) => ladne(p[0]) && ladne(p[1]))) wiersze.push({ t: `punkty wspólne: ${wspolne.map((p) => pt(p[0], p[1])).join(", ")}`, c: P.muted });

  const dol = narrow ? 62 : 66;
  const top = topDla(Math.max(3, wiersze.length), narrow);
  const { o, krok } = useUklad(narrow, W, H, top, dol, [-5, 12, -4, 13]);
  const { X, Y } = o;
  const u = X(1) - X(0);

  /* prosta o₁ − o₂ – z wartości animowanych */
  const lc = cieciwa && Math.hypot(a2 - a1, b2 - b1) > 1e-6 ? prostaOdc(o, 2 * (a2 - a1), 2 * (b2 - b1), a1 * a1 + b1 * b1 - r1 * r1 - a2 * a2 - b2 * b2 + r2 * r2) : null;

  /* oś d */
  const dmax = Math.max(hi * 1.35, dV * 1.1, 4);
  const ax0 = narrow ? 22 : 40;
  const ax1 = W - (narrow ? 22 : 40);
  const ay = H - dol + 30;
  const DX = (v: number) => ax0 + (clamp(v, 0, dmax) / dmax) * (ax1 - ax0);
  const zone = (z: number) => (z === strefa ? P.accent : P.faint);
  const [dT] = useTween([dV], 7, scene.motion > 0) as [number];

  const drag = useDrag(svgRef, (p) => {
    const nx = clamp(Math.round(o.odX(p.x)), Math.ceil(o.x0), Math.floor(o.x1));
    const ny = clamp(Math.round(o.odY(p.y)), Math.ceil(o.y0), Math.floor(o.y1));
    if (nx !== a2In) scene.setValue("a2", nx);
    if (ny !== b2In) scene.setValue("b2", ny);
  });
  const e: Pt = Math.hypot(a2 - a1, b2 - b1) > 1e-6 ? [(a2 - a1) / Math.hypot(a2 - a1, b2 - b1), (b2 - b1) / Math.hypot(a2 - a1, b2 - b1)] : [1, 0];

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Dwa okręgi: ${nazwa}`}>
      <defs>
        <clipPath id={clipId}>
          <rect x={o.box.x} y={o.box.y} width={o.box.w} height={o.box.h} />
        </clipPath>
      </defs>
      <Naglowek wiersze={wiersze} narrow={narrow} fs={fs} />
      <Siatka o={o} krokX={krok} krokY={krok} fs={fs - 1} />

      <g clipPath={`url(#${clipId})`}>
        <SvgPart id="okrag-1" anchor={[X(a1 - r1 * 0.71) - 8, Y(b1 - r1 * 0.71) + 8]}>
          <circle cx={X(a1)} cy={Y(b1)} r={r1 * u} fill={P.y} fillOpacity={0.06} stroke={P.y} strokeWidth={2.6} />
          <circle cx={X(a1)} cy={Y(b1)} r={4.5} fill={P.y} />
          <Label x={X(a1) - e[0] * 18} y={Y(b1) + e[1] * 18} size={fs} color={P.y} weight={700}>
            S₁
          </Label>
        </SvgPart>
        <SvgPart id="okrag-2" anchor={[X(a2 + r2 * 0.71) + 8, Y(b2 + r2 * 0.71) - 8]}>
          <circle cx={X(a2)} cy={Y(b2)} r={r2 * u} fill={P.x} fillOpacity={0.06} stroke={P.x} strokeWidth={2.6} />
          <Label x={X(a2) + e[0] * 20} y={Y(b2) - e[1] * 20} size={fs} color={P.x} weight={700}>
            S₂
          </Label>
        </SvgPart>
        <SvgPart id="cieciwa" anchor={wspolne[0] ? [X(wspolne[0][0]) - 26, Y(wspolne[0][1]) - 20] : [X((a1 + a2) / 2), Y((b1 + b2) / 2) - 30]}>
          {lc && <line {...lc} stroke={P.muted} strokeWidth={1.8} strokeDasharray="8 6" />}
        </SvgPart>
      </g>

      <SvgPart id="odleglosc" anchor={[X((a1 + a2) / 2) + e[1] * 26, Y((b1 + b2) / 2) + e[0] * 26]}>
        {Math.hypot(a2 - a1, b2 - b1) > 1e-3 && (
          <>
            <line x1={X(a1)} y1={Y(b1)} x2={X(a2)} y2={Y(b2)} stroke={P.accent} strokeWidth={3} strokeLinecap="round" />
            <Label x={X((a1 + a2) / 2) - e[1] * 16} y={Y((b1 + b2) / 2) - e[0] * 16} size={fs} color={P.accent} weight={700}>
              d
            </Label>
          </>
        )}
      </SvgPart>

      <SvgPart id="punkty-wspolne" anchor={wspolne[0] ? [X(wspolne[0][0]) + 22, Y(wspolne[0][1]) - 18] : [X(a2), Y(b2) - 30]}>
        {wspolne.map((p, i) => (
          <circle key={i} cx={X(p[0])} cy={Y(p[1])} r={6.5} fill={P.accent} stroke="#0b0a1c" strokeWidth={2} />
        ))}
      </SvgPart>

      <g {...drag} aria-label="Przeciągnij środek drugiego okręgu">
        <Uchwyt x={X(a2)} y={Y(b2)} kolor={P.x} r={6} />
      </g>

      <SvgPart id="os-d" anchor={[ax1 - 6, ay - 30]}>
        <g pointerEvents="none" fontFamily={FONT}>
          {lo > EPS && <line x1={DX(0)} y1={ay} x2={DX(lo)} y2={ay} stroke={zone(0)} strokeWidth={7} />}
          <line x1={DX(lo)} y1={ay} x2={DX(hi)} y2={ay} stroke={zone(2)} strokeWidth={7} />
          <line x1={DX(hi)} y1={ay} x2={DX(dmax)} y2={ay} stroke={zone(4)} strokeWidth={7} />
          {[
            { v: lo, z: 1, t: narrow ? `|r₁−r₂| = ${liczba(lo, 2)}` : `|r₁ − r₂| = ${liczba(lo, 2)}`, anchor: "end" as const },
            { v: hi, z: 3, t: `r₁ + r₂ = ${liczba(hi, 2)}`, anchor: "start" as const },
          ].map((p) =>
            p.z === 1 && lo < EPS ? null : (
              <g key={p.z}>
                <circle cx={DX(p.v)} cy={ay} r={6.5} fill="#0b0a1c" stroke={strefa === p.z ? P.accent : P.text} strokeWidth={2.4} />
                <text x={DX(p.v) + (p.anchor === "end" ? 6 : -6)} y={ay - 13} textAnchor={p.anchor} fontSize={fs - 2} fontWeight={600} fill={strefa === p.z ? P.accent : P.text}>
                  {p.t}
                </text>
              </g>
            ),
          )}
          <text x={ax0} y={ay + 24} fontSize={fs - 2} fill={P.muted}>
            {`odległość środków d = ${liczba(dV, 2)}`}
          </text>
          <path d={`M${DX(dT)},${ay + 5} l-7,12 h14 Z`} fill={P.accent} />
        </g>
      </SvgPart>
    </SvgStage>
  );
}

export default function ProstaIOkragStycznosc() {
  const tryb = String(useSceneValue("tryb", "okrag"));
  if (tryb === "punkt") return <Punkt />;
  if (tryb === "okregi") return <Okregi />;
  return <Okrag />;
}
