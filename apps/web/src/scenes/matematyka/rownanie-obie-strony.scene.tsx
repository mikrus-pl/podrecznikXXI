// zespół: mlo
/**
 * Obie strony równania (nierówności) liniowej jako dwie proste (SVG) – lekcja LO 1, zakres podstawowy,
 * „Równania i nierówności sprzeczne i tożsamościowe”.
 *
 * Lewa strona L(x) = a1·x + b1 (błękit) i prawa strona R(x) = a2·x + b2 (fiolet) to dwie proste. Rozwiązania
 * równania L(x) = R(x) to argumenty punktów wspólnych, a nierówności L(x) < R(x) – te argumenty, dla których
 * błękitna prosta leży niżej od fioletowej. Gdy a1 = a2, proste są równoległe (b1 ≠ b2: równanie sprzeczne,
 * nierówność sprzeczna albo tożsamościowa) albo się pokrywają (b1 = b2: równanie tożsamościowe).
 * Nad wykresem: zapis, postać po przeniesieniu wyrazów z x na lewą stronę, a liczb na prawą ((a1 − a2)·x ⋈ b2 − b1)
 * i werdykt. Pod wykresem: oś liczbowa ze zbiorem rozwiązań (pas w tle wykresu to te same x).
 * Sonda: pionowa kreska w punkcie x (uchwyt na osi pod wykresem albo suwak `x`) – wartości obu stron
 * i odpowiedź „prawda / fałsz”.
 *
 * Elementy (id → YAML `parts`): "lewa", "prawa", "punkt-wspolny", "rachunek", "zbior", "sonda".
 * Stan (`params` / `state` / `controls`):
 *   a1, b1, a2, b2 – współczynniki (liczby; z YAML-a także napis z przecinkiem),
 *   znak – "=" | "<" | ">" | "≤" | "≥" (także "<=" i ">="),
 *   x – położenie sondy (przeciąganie uchwytu zmienia `x` przez setValue – w lekcji `x` najlepiej jako suwak),
 *   sonda – czy pokazać sondę (domyślnie true),
 *   xmin, xmax, ymin, ymax – widoczny zakres (params; domyślnie −5…7 i −6…12).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { Label } from "./trygonometria-trojkata-wspolne";
import { Siatka, Uchwyt, clamp, krokPodzialki, num, osie, useClipId, useDrag } from "./wykladnicza-hiperbola-i-ciagi-wspolne";

const EPS = 1e-9;
type Znak = "=" | "<" | ">" | "≤" | "≥";

function znakZ(v: unknown): Znak {
  const s = String(v ?? "=").trim();
  if (s === "<=" || s === "≤") return "≤";
  if (s === ">=" || s === "≥") return "≥";
  if (s === "<" || s === ">") return s;
  return "=";
}
const odwroc = (z: Znak): Znak => (z === "<" ? ">" : z === ">" ? "<" : z === "≤" ? "≥" : z === "≥" ? "≤" : "=");
function prawda(l: number, z: Znak, r: number): boolean {
  if (z === "=") return Math.abs(l - r) < EPS;
  if (z === "<") return l < r - EPS;
  if (z === ">") return l > r + EPS;
  if (z === "≤") return l <= r + EPS;
  return l >= r - EPS;
}

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
/** Iloraz d / c po polsku: liczba (z przecinkiem), gdy wychodzi dokładnie do dwóch miejsc, inaczej ułamek „7/3”. */
function iloraz(d: number, c: number): string {
  const v = d / c;
  if (Math.abs(v * 100 - Math.round(v * 100)) < 1e-7) return liczba(v, 2);
  if (Number.isInteger(d) && Number.isInteger(c)) {
    const g = gcd(Math.abs(d), Math.abs(c)) || 1;
    const l = d / g;
    const m = c / g;
    const neg = l * m < 0;
    return `${neg ? "−" : ""}${Math.abs(l)}/${Math.abs(m)}`;
  }
  return `≈ ${liczba(v, 2)}`;
}

/** Wyrażenie liniowe a·x + b po polsku: „2x + 2”, „−x”, „x − 4”, „3”, „0”. */
function lin(a: number, b: number): string {
  const out: string[] = [];
  if (Math.abs(a) > EPS) out.push(`${a < 0 ? "−" : ""}${Math.abs(Math.abs(a) - 1) < EPS ? "" : liczba(Math.abs(a), 2)}x`);
  if (Math.abs(b) > EPS || !out.length) {
    if (!out.length) out.push(liczba(b, 2));
    else out.push(`${b < 0 ? "−" : "+"} ${liczba(Math.abs(b), 2)}`);
  }
  return out.join(" ");
}

/** Zbiór rozwiązań: { tekst, rodzaj, granica, pelna }. */
interface Zbior {
  tekst: string;
  rodzaj: "pusty" | "wszystko" | "punkt" | "lewo" | "prawo";
  g: number;
  pelna: boolean;
}
function zbior(c: number, d: number, z: Znak): Zbior {
  if (Math.abs(c) < EPS) {
    return prawda(0, z, d) ? { tekst: "ℝ", rodzaj: "wszystko", g: 0, pelna: true } : { tekst: "∅", rodzaj: "pusty", g: 0, pelna: false };
  }
  const g = d / c;
  const gt = iloraz(d, c);
  if (z === "=") return { tekst: `{${gt}}`, rodzaj: "punkt", g, pelna: true };
  const zz = c < 0 ? odwroc(z) : z;
  if (zz === "<") return { tekst: `(−∞; ${gt})`, rodzaj: "lewo", g, pelna: false };
  if (zz === "≤") return { tekst: `(−∞; ${gt}⟩`, rodzaj: "lewo", g, pelna: true };
  if (zz === ">") return { tekst: `(${gt}; +∞)`, rodzaj: "prawo", g, pelna: false };
  return { tekst: `⟨${gt}; +∞)`, rodzaj: "prawo", g, pelna: true };
}

export default function RownanieObieStrony() {
  const scene = useScene();
  const a1T = num(useSceneValue<unknown>("a1", 2), 2);
  const b1T = num(useSceneValue<unknown>("b1", 2), 2);
  const a2T = num(useSceneValue<unknown>("a2", 2), 2);
  const b2T = num(useSceneValue<unknown>("b2", 5), 5);
  const z = znakZ(useSceneValue<unknown>("znak", "="));
  const xIn = num(useSceneValue<unknown>("x", 1), 1);
  const sonda = useSceneValue<unknown>("sonda", true) !== false;
  const xmin = num(useSceneValue<unknown>("xmin", -5), -5);
  const xmax = num(useSceneValue<unknown>("xmax", 7), 7);
  const ymin = num(useSceneValue<unknown>("ymin", -6), -6);
  const ymax = num(useSceneValue<unknown>("ymax", 12), 12);
  const clipId = useClipId("rob");

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const narrow = size.w > 0 && size.w < 440;
  const H = narrow ? Math.round(clamp(size.h || 420, 360, 440)) : 470;
  const W = viewWidth(size, H, 330, 900);
  const fs = narrow ? 14 : 15;

  const xT = clamp(xIn, xmin, xmax);
  const [a1, b1, a2, b2, xs] = useTween([a1T, b1T, a2T, b2T, xT], 8, scene.motion > 0) as [number, number, number, number, number];

  /* ── algebra z wartości docelowych (dokładnych) ── */
  const c = a1T - a2T;
  const d = b2T - b1T;
  const Z = zbior(c, d, z);
  const rownanie = z === "=";
  const nazwa = rownanie ? "równanie" : "nierówność";
  // werdykt w dwóch kawałkach: rachunek (w1) i nazwa przypadku (w2); na telefonie w dwóch wierszach
  let w1: string;
  let w2: string;
  let kol: string = P.text;
  if (Math.abs(c) < EPS) {
    const ok0 = prawda(0, z, d);
    w1 = `0 ${z} ${liczba(d, 2)} – ${ok0 ? "prawda" : "fałsz"} dla każdego x`;
    w2 = `${nazwa} ${ok0 ? "tożsamościow" : "sprzeczn"}${rownanie ? "e" : "a"}`;
    kol = ok0 ? P.accent : P.warn;
  } else if (rownanie) {
    w1 = Math.abs(c - 1) < EPS ? `x = ${iloraz(d, c)}` : `${lin(c, 0)} = ${liczba(d, 2)}, więc x = ${iloraz(d, c)}`;
    w2 = "dokładnie jedno rozwiązanie";
  } else {
    w1 = `${Math.abs(c - 1) < EPS ? "" : `${lin(c, 0)} ${z} ${liczba(d, 2)}, więc `}x ${c < 0 ? odwroc(z) : z} ${iloraz(d, c)}`;
    w2 = c < 0 ? `dzielenie przez ${liczba(c, 2)} odwraca znak` : "nieskończenie wiele rozwiązań";
  }

  /* ── układ ── */
  const rowH = narrow ? 20 : 22;
  // „2x − x = 5 − 2”: wyrazy z x na lewo, liczby na prawo (przed redukcją)
  const nawias = (t: string) => (t.startsWith("−") ? `(${t})` : t);
  const lewaP = Math.abs(a2T) < EPS ? lin(a1T, 0) : `${Math.abs(a1T) < EPS ? "0" : lin(a1T, 0)} − ${nawias(lin(a2T, 0))}`;
  const prawaP = Math.abs(b1T) < EPS ? liczba(b2T, 2) : `${liczba(b2T, 2)} − ${nawias(liczba(b1T, 2))}`;
  const przeniesienie = `${lewaP} ${z} ${prawaP}`;
  const wiersze: { t: string; c: string; b?: boolean }[] = [
    { t: `po przeniesieniu: ${przeniesienie}`, c: P.muted },
    ...(narrow
      ? [
          { t: w1, c: kol, b: true },
          { t: w2, c: kol, b: Math.abs(c) < EPS },
        ]
      : [{ t: `${w1}${Math.abs(c) < EPS ? ": " : " – "}${w2}`, c: kol, b: true }]),
  ];
  const top = (narrow ? 8 : 10) + (wiersze.length + 1) * rowH + 6;
  const dolPas = narrow ? 50 : 54;
  const dolSonda = sonda ? (narrow ? 24 : 26) : 0;
  const box = { x: narrow ? 14 : 18, y: top + 4, w: 0, h: 0 };
  box.w = W - box.x - (narrow ? 22 : 28);
  box.h = H - box.y - dolPas - dolSonda - 12;
  const o = osie(box, xmin, xmax, ymin, ymax, false);
  const { X, Y } = o;
  const krokX = krokPodzialki(xmax - xmin, narrow ? 7 : 14);
  const krokY = krokPodzialki(ymax - ymin, narrow ? 7 : 10);

  const L = (x: number) => a1 * x + b1;
  const R = (x: number) => a2 * x + b2;
  const odc = (f: (x: number) => number) => ({ x1: X(xmin - 1), y1: Y(f(xmin - 1)), x2: X(xmax + 1), y2: Y(f(xmax + 1)) });
  const pokrywaja = Math.abs(c) < EPS && Math.abs(d) < EPS;

  /* podpis prostej: punkt przy prawym (lewa) albo lewym (prawa) brzegu, w kadrze */
  const podpis = (f: (x: number) => number, prawo: boolean): [number, number] | null => {
    for (let i = 0; i <= 40; i++) {
      const t = i / 40;
      const x = prawo ? xmax - (xmax - xmin) * (0.16 + 0.5 * t) : xmin + (xmax - xmin) * (0.16 + 0.5 * t);
      const y = f(x);
      if (y > ymin + (ymax - ymin) * 0.22 && y < ymax - (ymax - ymin) * 0.22) return [x, y];
    }
    return null;
  };
  const pL = podpis(L, true);
  const pR = podpis(R, !pokrywaja);
  /* podpis odsunięty prostopadle od prostej: `nizej` – pod prostą (na ekranie), inaczej nad nią */
  const etykieta = (f: (x: number) => number, p: [number, number], nizej: boolean): [number, number] => {
    const sx = X(p[0] + 1) - X(p[0]);
    const sy = Y(f(p[0] + 1)) - Y(f(p[0]));
    const l = Math.hypot(sx, sy) || 1;
    let nx = -sy / l;
    let ny = sx / l;
    if ((nizej && ny < 0) || (!nizej && ny > 0)) {
      nx = -nx;
      ny = -ny;
    }
    return [X(p[0]) + nx * 22, Y(p[1]) + ny * 22];
  };
  const lPod = pL ? R(pL[0]) >= L(pL[0]) - 1e-9 : true;
  const eL = pL ? etykieta(L, pL, lPod) : null;
  const eR = pR ? etykieta(R, pR, pokrywaja ? false : R(pR[0]) < L(pR[0])) : null;

  /* punkt wspólny (bieżąca geometria) */
  const cc = a1 - a2;
  const xw = Math.abs(cc) > 1e-6 ? (b2 - b1) / cc : NaN;
  const wKadrze = Number.isFinite(xw) && xw > xmin && xw < xmax && L(xw) > ymin && L(xw) < ymax;

  /* pas rozwiązań w tle wykresu */
  let pas: [number, number] | null = null;
  if (Z.rodzaj === "wszystko") pas = [xmin, xmax];
  else if (Z.rodzaj === "lewo") pas = [xmin, clamp(Z.g, xmin, xmax)];
  else if (Z.rodzaj === "prawo") pas = [clamp(Z.g, xmin, xmax), xmax];

  /* oś liczbowa pod wykresem */
  const osY = box.y + box.h + (narrow ? 30 : 32);
  const ticks: number[] = [];
  for (let t = Math.ceil(xmin / krokX) * krokX; t <= xmax + EPS; t += krokX) ticks.push(Math.round(t * 1e6) / 1e6);

  /* sonda */
  const xsT = xT;
  const lv = a1T * xsT + b1T;
  const rv = a2T * xsT + b2T;
  const ok = prawda(lv, z, rv);
  const drag = useDrag(svgRef, (p) => {
    const nx = clamp(Math.round(o.odX(p.x) * 2) / 2, Math.ceil(xmin), Math.floor(xmax));
    if (Math.abs(nx - xIn) > EPS) scene.setValue("x", nx);
  });

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${lin(a1T, b1T)} ${z} ${lin(a2T, b2T)}: zbiór rozwiązań ${Z.tekst}`}>
      <defs>
        <clipPath id={clipId}>
          <rect x={box.x} y={box.y} width={box.w} height={box.h} />
        </clipPath>
      </defs>

      {/* ── zapis i rachunek ── */}
      <g fontFamily={FONT} pointerEvents="none">
        <text x={14} y={(narrow ? 8 : 10) + rowH - 4} fontSize={fs + 2} fontWeight={700}>
          <tspan fill={P.x}>{lin(a1T, b1T)}</tspan>
          <tspan fill={P.text}>{` ${z} `}</tspan>
          <tspan fill={P.y}>{lin(a2T, b2T)}</tspan>
        </text>
      </g>
      <SvgPart id="rachunek" anchor={[W - 24, (narrow ? 8 : 10) + rowH * 2 - 8]}>
        <g fontFamily={FONT} pointerEvents="none">
          {wiersze.map((w, i) => (
            <text key={i} x={14} y={(narrow ? 8 : 10) + rowH * (i + 2) - 4} fontSize={fs} fontWeight={w.b ? 700 : 500} fill={w.c}>
              {w.t}
            </text>
          ))}
        </g>
      </SvgPart>

      <Siatka o={o} krokX={krokX} krokY={krokY} fs={fs - 1} />

      <g clipPath={`url(#${clipId})`}>
        {/* pas rozwiązań */}
        {pas && pas[1] - pas[0] > EPS && (
          <rect x={X(pas[0])} y={box.y} width={X(pas[1]) - X(pas[0])} height={box.h} fill={P.accent} fillOpacity={0.07} pointerEvents="none" />
        )}
        {Z.rodzaj === "punkt" && <line x1={X(Z.g)} y1={box.y} x2={X(Z.g)} y2={box.y + box.h} stroke={P.accent} strokeOpacity={0.45} strokeWidth={1.6} strokeDasharray="5 5" pointerEvents="none" />}

        <SvgPart id="lewa" anchor={pL ? [X(pL[0]) - 10, Y(pL[1]) + 26] : [box.x + 30, box.y + 30]}>
          <line {...odc(L)} stroke={P.x} strokeWidth={3} />
        </SvgPart>
        <SvgPart id="prawa" anchor={pR ? [X(pR[0]) + 10, Y(pR[1]) - 26] : [box.x + box.w - 30, box.y + 30]}>
          <line {...odc(R)} stroke={P.y} strokeWidth={3} strokeDasharray={pokrywaja ? "10 9" : undefined} />
        </SvgPart>
        {eL && (
          <Label x={eL[0]} y={eL[1]} size={fs} color={P.x} anchor="middle" weight={700}>
            {`y = ${lin(a1T, b1T)}`}
          </Label>
        )}
        {eR && (
          <Label x={eR[0]} y={eR[1]} size={fs} color={P.y} anchor="middle" weight={700}>
            {`y = ${lin(a2T, b2T)}`}
          </Label>
        )}

        <SvgPart id="punkt-wspolny" anchor={wKadrze ? [X(xw) + 24, Y(L(xw)) + 22] : [box.x + box.w / 2, box.y + 26]}>
          {wKadrze && <circle cx={X(xw)} cy={Y(L(xw))} r={7} fill={P.accent} stroke="#0b0a1c" strokeWidth={2.5} />}
        </SvgPart>

        {/* sonda */}
        {sonda && (
          <g pointerEvents="none">
            <line x1={X(xs)} y1={box.y} x2={X(xs)} y2={box.y + box.h} stroke={P.text} strokeOpacity={0.5} strokeWidth={1.4} strokeDasharray="3 5" />
            <line x1={X(xs)} y1={Y(L(xs))} x2={X(xs)} y2={Y(R(xs))} stroke={ok ? P.accent : P.warn} strokeWidth={3} />
            <circle cx={X(xs)} cy={Y(L(xs))} r={5.5} fill={P.x} stroke="#0b0a1c" strokeWidth={2} />
            <circle cx={X(xs)} cy={Y(R(xs))} r={5.5} fill={P.y} stroke="#0b0a1c" strokeWidth={2} />
          </g>
        )}
      </g>

      {/* ── oś liczbowa ze zbiorem rozwiązań ── */}
      <SvgPart id="zbior" anchor={[narrow ? W - 28 : W - 34, osY - 22]}>
        <g pointerEvents="none" fontFamily={FONT}>
          <line x1={box.x} y1={osY} x2={box.x + box.w + 8} y2={osY} stroke={P.line} strokeWidth={1.4} />
          <path d={`M${box.x + box.w + 12},${osY} l-9,-4.5 v9 Z`} fill={P.line} />
          {ticks.map((t) => (
            <g key={t}>
              <line x1={X(t)} y1={osY - 4} x2={X(t)} y2={osY + 4} stroke={P.muted} strokeWidth={1.1} />
              <text x={X(t)} y={osY + 17} textAnchor="middle" fontSize={fs - 2} fill={P.dim}>
                {liczba(t, 2)}
              </text>
            </g>
          ))}
          {Z.rodzaj === "wszystko" && <line x1={box.x} y1={osY} x2={box.x + box.w + 4} y2={osY} stroke={P.accent} strokeWidth={6} strokeLinecap="round" />}
          {(Z.rodzaj === "lewo" || Z.rodzaj === "prawo") && (
            <line
              x1={Z.rodzaj === "lewo" ? box.x : X(clamp(Z.g, xmin, xmax))}
              y1={osY}
              x2={Z.rodzaj === "lewo" ? X(clamp(Z.g, xmin, xmax)) : box.x + box.w + 4}
              y2={osY}
              stroke={P.accent}
              strokeWidth={6}
              strokeLinecap="round"
            />
          )}
          {(Z.rodzaj === "punkt" || Z.rodzaj === "lewo" || Z.rodzaj === "prawo") && Z.g >= xmin && Z.g <= xmax && (
            <circle cx={X(Z.g)} cy={osY} r={6.5} fill={Z.pelna ? P.accent : "#0b0a1c"} stroke={P.accent} strokeWidth={2.6} />
          )}
          <Label x={box.x + 2} y={osY - 17} size={fs} color={Z.rodzaj === "pusty" ? P.warn : P.accent} anchor="start" weight={700}>
            {`zbiór rozwiązań: ${Z.tekst}${Z.rodzaj === "pusty" ? " (żadna liczba)" : Z.rodzaj === "wszystko" ? " (każda liczba)" : ""}`}
          </Label>
        </g>
      </SvgPart>

      {/* ── sonda: uchwyt i odczyt ── */}
      {sonda && (
        <>
          <SvgPart id="sonda" anchor={[clamp(X(xs) + 30, box.x + 20, W - 24), osY + 2]}>
            <g {...drag}>
              <Uchwyt x={X(xs)} y={osY} kolor={P.text} r={7} />
            </g>
          </SvgPart>
          <text x={14} y={H - 10} fontSize={fs} fontFamily={FONT} pointerEvents="none">
            <tspan fill={P.muted}>{`x = ${liczba(xsT, 2)}: `}</tspan>
            <tspan fill={P.x} fontWeight={700}>
              {liczba(lv, 2)}
            </tspan>
            <tspan fill={P.text}>{` ${z} `}</tspan>
            <tspan fill={P.y} fontWeight={700}>
              {liczba(rv, 2)}
            </tspan>
            <tspan fill={ok ? P.accent : P.warn} fontWeight={700}>
              {ok ? " – prawda" : " – fałsz"}
            </tspan>
          </text>
        </>
      )}
    </SvgStage>
  );
}
