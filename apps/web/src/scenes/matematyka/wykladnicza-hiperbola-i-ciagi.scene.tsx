/**
 * Funkcja wykładnicza, hiperbola i ciągi (SVG) – zespół M3, matematyka LO kl. III (zakres podstawowy).
 * Wartości, wzory i podpisy są liczone z modelu (te same liczby co w lekcjach).
 *
 * Tryby (`tryb`; w lekcji najlepiej jako `controls` typu choice – widoczne przyciski pod rysunkiem):
 * - "wykladnicza": f(x) = aˣ z suwakiem podstawy a (także przez a = 1: wzrost / funkcja stała / zanik).
 *   Punkt P = (x, aˣ) przeciąga się wzdłuż osi x (albo suwakiem `x`); obok punkt dla x + 1 i łuk „· a”:
 *   krok w prawo o 1 mnoży wartość przez a. Zawsze widać punkt (0, 1) i asymptotę y = 0.
 *   `lustro` – przerywany wykres (1/a)ˣ = a⁻ˣ, odbicie względem osi OY. `krok: false` chowa krok „· a”.
 * - "hiperbola": f(x) = a/x. Punkt P na gałęzi (przeciąganie albo suwak `x`) i prostokąt od (0, 0) do P – jego
 *   „pole ze znakiem” x · y jest zawsze równe a (stały iloczyn). Ćwiartki z gałęziami się podświetlają
 *   (a > 0: I i III, a < 0: II i IV), osie są asymptotami. `pulapka` – punkty x = −1 i x = 1: −1 < 1,
 *   a mimo to f(−1) < f(1) (dla a > 0) – hiperbola nie jest malejąca w całej dziedzinie.
 *   `dodatnie` – tylko I ćwiartka i osobne skale osi (np. podróż 240 km: `nazwy: "v;t"`, `jednostki: "km/h;h"`).
 * - "ciagi": wyrazy ciągu nad numerami n = 1, 2, 3, … (`ile` wyrazów).
 *   `rodzaj` "arytmetyczny" – słupki i schodki o stałym kroku r (podpisy +r na stopniach),
 *   "geometryczny" – słupki mnożone przez q (łuki · q), "oba" – oba ciągi o tym samym a₁ obok siebie,
 *   "wzor" – ciąg z `wzor` jako osobne punkty (ciąg to funkcja tylko dla n = 1, 2, 3, …); `funkcja` – przerywany
 *   wykres funkcji o tym samym wzorze, `roznice` – różnice sąsiadów aₙ₊₁ − aₙ.
 *   `n` – wybrany wyraz (suwak albo klik w słupek): rachunek aₙ = a₁ + (n − 1)·r albo aₙ = a₁·qⁿ⁻¹, kroki do niego
 *   w akcencie; `z` – „przeskok” od wyrazu o numerze z (np. a₁₀ = a₄ + 6·r). `suma` – suma ile wyrazów: w ciągu arytmetycznym nad słupkami kładzie się ten sam ciąg od końca
 *   (pomysł Gaussa: każda kolumna ma wysokość a₁ + aₙ), w geometrycznym – sama wartość Sₙ.
 *   `od` – numer pierwszego wyrazu (0 dla lokaty: K₀, K₁, …), `litera` – litera ciągu, `nazwy` – podpisy ciągów
 *   w trybie „oba” („A;B”), `jednostka` – np. „zł”, `dokl` – miejsca po przecinku, `prog` – różowa pozioma linia
 *   (granica rzeczywistości, np. liczba uczniów szkoły w modelu wzrostu wykładniczego).
 *
 * Kolory: akcent – to, na co patrzymy (krok · a, prostokąt, wybrany wyraz, suma); błękit (P.x) – argumenty
 * i ciąg arytmetyczny; fiolet (P.y) – wartości i ciąg geometryczny; różowy (P.warn) – pułapka (a = 1, a = 0,
 * punkty pułapki monotoniczności).
 *
 * Elementy (id → YAML `parts`):
 *   wykladnicza: "wykres", "punkt", "krok", "punkt-0-1", "asymptota", "lustro";
 *   hiperbola:   "wykres", "punkt", "prostokat", "asymptoty", "cwiartki", "pulapka";
 *   ciagi:       "wyrazy", "krok", "wyraz", "suma", "funkcja", "roznice", "prog".
 *   Wiersze nad wykresem (wzór, opis, rachunek) nie są elementami – nie bledną przy fokusie kroku.
 * Stan (`params` / `state` / `controls`):
 *   tryb ("wykladnicza" | "hiperbola" | "ciagi");
 *   wykladnicza: a (0,1–6), x (punkt P), lustro, krok, xmin (−3), xmax (3), ymax (8), krokX (0,5);
 *   hiperbola:   a, x, prostokat (true), cwiartki (true), pulapka, dodatnie, xmax (6), ymax (6), krokX (0,5),
 *                nazwy ("x;y"), jednostki (";");
 *   ciagi:       rodzaj, a1 (3), r (3), q (2), ile (6), n (wybrany wyraz), z (start przeskoku), suma, wzor ("nieparzyste" | "kwadratowy" |
 *                "ulamek" | "fibonacci" | "naprzemienny" | "kwadraty" | "malejacy" | "liniowy" (aₙ = 2n − 3) |
 *                "kwadratowy-c" (cₙ = n² − 7n + 15) – dwa ostatnie dodał zespół R3b), funkcja, roznice, od (1),
 *                litera ("a"), nazwy ("A;B"), jednostka (""), dokl (2), ymin, ymax, okres (podpis numeru w trybie
 *                „oba”, domyślnie "n =", np. "rok"), prog (pozioma linia na tej wysokości, np. 600) i progOpis (jej podpis).
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, sup, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { Label } from "./trygonometria-trojkata-wspolne";
import { Siatka, Uchwyt, clamp, indeks, krokPodzialki, kwota, num, osie, useClipId, useDrag, type Osie } from "./wykladnicza-hiperbola-i-ciagi-wspolne";

type Size = { w: number; h: number };

function wymiary(size: Size) {
  const narrow = size.w > 0 && size.w < 440;
  const H = narrow ? 380 : 440;
  const W = viewWidth(size, H, 330, 900);
  return { H, W, narrow, fs: narrow ? 14 : 15 };
}

/** Wartość do podpisu: całkowita bez „≈”, inna – z „≈” i trzema cyframi po przecinku. */
function wart(v: number, d = 3): { eq: string; s: string } {
  if (!Number.isFinite(v)) return { eq: "=", s: "—" };
  const r = Math.round(v * 10 ** d) / 10 ** d;
  const dokladna = Math.abs(v - r) < 1e-9;
  return { eq: dokladna ? "=" : "≈", s: kwota(v, d) };
}

/** Podstawa w zapisie potęgi: liczby niecałkowite w nawiasie, np. (0,5)ˣ. */
const podstawa = (a: number) => (Number.isInteger(Math.round(a * 1000) / 1000) ? liczba(a, 2) : `(${liczba(a, 2)})`);

/** Nagłówek sceny: do trzech wierszy tekstu nad wykresem. */
function Naglowek({ wiersze, fs, narrow }: { wiersze: { t: ReactNode; c?: string; b?: boolean; big?: boolean }[]; fs: number; narrow: boolean }) {
  return (
    <g fontFamily={FONT} pointerEvents="none">
      {wiersze.map((w, i) => (
        <text key={i} x={14} y={(narrow ? 24 : 27) + i * (narrow ? 21 : 23)} fontSize={w.big ? fs + 3 : fs} fontWeight={w.b || w.big ? 700 : 500} fill={w.c ?? P.text}>
          {w.t}
        </text>
      ))}
    </g>
  );
}

export default function WykladniczaHiperbolaICiagi() {
  const tryb = String(useSceneValue("tryb", "wykladnicza"));
  if (tryb === "hiperbola") return <Hiperbola />;
  if (tryb === "ciagi") return <Ciagi />;
  return <Wykladnicza />;
}

/** Ścieżka wykresu funkcji (punkty poza wykresem przycięte – i tak zasłania je clipPath). */
function sciezka(o: Osie, f: (x: number) => number, a: number, b: number, n = 220, gesto = false): string {
  let d = "";
  let pen = false;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const xv = gesto ? a + (b - a) * t * t : a + (b - a) * t;
    const yv = f(xv);
    if (!Number.isFinite(yv)) {
      pen = false;
      continue;
    }
    const py = clamp(o.Y(yv), o.box.y - 40, o.box.y + o.box.h + 40);
    d += `${pen ? "L" : "M"}${o.X(xv).toFixed(1)},${py.toFixed(1)}`;
    pen = true;
  }
  return d;
}

/* ───────────────────────── funkcja wykładnicza ───────────────────────── */

function Wykladnicza() {
  const scene = useScene();
  const aIn = num(useSceneValue<unknown>("a", 2), 2);
  const xIn = num(useSceneValue<unknown>("x", 1), 1);
  const lustro = !!useSceneValue("lustro", false);
  const krok = useSceneValue<unknown>("krok", true) !== false;
  const xmin = num(useSceneValue<unknown>("xmin", -3), -3);
  const xmax = Math.max(xmin + 2, num(useSceneValue<unknown>("xmax", 3), 3));
  const ymax = Math.max(1.5, num(useSceneValue<unknown>("ymax", 8), 8));
  const krokX = Math.max(0.05, num(useSceneValue<unknown>("krokX", 0.5), 0.5));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const clip = useClipId("wyk");
  const { H, W, narrow, fs } = wymiary(size);

  const aT = clamp(aIn, 0.1, 6);
  const xT = clamp(xIn, xmin, xmax - (krok ? 1 : 0));
  const [a, x] = useTween([aT, xT], 10, scene.motion > 0) as [number, number];
  const jeden = Math.abs(aT - 1) < 1e-6;

  const box = { x: narrow ? 30 : 44, y: narrow ? 84 : 96, w: 0, h: 0 };
  box.w = W - 22 - box.x;
  box.h = H - (narrow ? 50 : 54) - box.y;
  const o = osie(box, xmin, xmax, -ymax * 0.04, ymax * 1.04);
  const kY = krokPodzialki(ymax, narrow ? 5 : 8);
  const f = (t: number) => a ** t;

  const setX = (px: number) => {
    const v = clamp(Math.round(o.odX(px) / krokX) * krokX, xmin, xmax - (krok ? 1 : 0));
    const r = Math.round(v * 1000) / 1000;
    if (Math.abs(r - xIn) > 1e-9) scene.setValue("x", r);
  };
  const drag = useDrag(svgRef, (pt) => setX(pt.x));

  const v1 = f(x);
  const v2 = f(x + 1);
  const P1 = { x: o.X(x), y: o.Y(v1) };
  const P2 = { x: o.X(x + 1), y: o.Y(v2) };
  const y0 = o.Y(0);
  const top = box.y + 4;
  const aTxt = liczba(aT, 2);

  /* nagłówek */
  const w1 = wart(aT ** xT);
  const w2 = wart(aT ** (xT + 1));
  const status = jeden
    ? { t: "a = 1: zawsze 1ˣ = 1 – nie ma wzrostu ani zaniku", c: P.warn }
    : aT > 1
      ? { t: `a = ${aTxt} > 1 → funkcja rosnąca`, c: P.text }
      : { t: `0 < a = ${aTxt} < 1 → funkcja malejąca`, c: P.text };
  const wiersz3 = krok ? `krok o 1 w prawo: ${w1.s} · ${aTxt} ${w2.eq} ${w2.s}` : `f(${liczba(xT, 2)}) ${w1.eq} ${w1.s}`;

  /* asymptota: podpis z tej strony, z której wykres przylega do osi */
  const lewa = aT > 1;
  const asX = lewa ? box.x + 6 : box.x + box.w - 6;

  /* lustro (1/a)ˣ: podpis tam, gdzie wykres ma ok. 70% wysokości */
  const g = (t: number) => a ** -t;
  let xl = Math.abs(Math.log(a)) > 1e-6 ? -Math.log(ymax * 0.7) / Math.log(a) : xmax - 0.4;
  xl = clamp(xl, xmin + 0.4, xmax - 0.4);

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Wykres funkcji f(x) = ${aTxt} do potęgi x`}>
      <defs>
        <clipPath id={clip}>
          <rect x={box.x} y={box.y - 2} width={box.w} height={box.h + 4} />
        </clipPath>
      </defs>
      <rect x={box.x} y={box.y} width={box.w} height={box.h} fill="transparent" onPointerDown={(e) => setX(svgPointX(svgRef.current, e.clientX, e.clientY) ?? P1.x)} />
      <Siatka o={o} krokX={1} krokY={kY} fs={fs - 1} />

      <Naglowek fs={fs} narrow={narrow} wiersze={[{ t: `f(x) = ${podstawa(aT)}ˣ`, c: P.accent, big: true }, status, { t: wiersz3, c: P.muted }]} />

      {/* asymptota y = 0 */}
      <SvgPart id="asymptota" anchor={[lewa ? box.x + 30 : box.x + box.w - 30, y0 + fs + 34]}>
        <line x1={box.x} y1={y0} x2={box.x + box.w} y2={y0} stroke={P.text} strokeOpacity={0.75} strokeWidth={2.6} strokeDasharray="7 6" />
        {!jeden && (
          <text x={asX} y={y0 + fs + 20} textAnchor={lewa ? "start" : "end"} fontSize={fs - 1} fill={P.muted} fontFamily={FONT} pointerEvents="none">
            {`asymptota y = 0 (przy x → ${lewa ? "−∞" : "+∞"})`}
          </text>
        )}
      </SvgPart>

      {/* lustro (1/a)ˣ */}
      {lustro && (
        <SvgPart id="lustro" anchor={[o.X(xl) + (aT > 1 ? 40 : -40), o.Y(g(xl)) - 26]}>
          <path d={sciezka(o, g, xmin, xmax)} fill="none" stroke={P.muted} strokeWidth={2.4} strokeDasharray="8 6" clipPath={`url(#${clip})`} />
          <Label x={o.X(xl) + (aT > 1 ? 10 : -10)} y={o.Y(g(xl))} size={fs - 1} color={P.muted} anchor={aT > 1 ? "start" : "end"} weight={600}>
            {`(1/a)ˣ = ${podstawa(1 / aT)}ˣ`}
          </Label>
        </SvgPart>
      )}

      {/* wykres */}
      <SvgPart id="wykres" anchor={[o.X(xmax - 0.35), clamp(o.Y(f(xmax - 0.35)), box.y + 18, y0 - 18)]}>
        <path d={sciezka(o, f, xmin, xmax)} fill="none" stroke="transparent" strokeWidth={16} clipPath={`url(#${clip})`} />
        <path d={sciezka(o, f, xmin, xmax)} fill="none" stroke={P.line} strokeWidth={3.2} strokeLinecap="round" clipPath={`url(#${clip})`} />
      </SvgPart>

      {/* krok o 1 w prawo = mnożenie przez a */}
      {krok && (
        <SvgPart id="krok" anchor={[(P1.x + P2.x) / 2, Math.max(top + 14, Math.min(P1.y, P2.y) - 52)]}>
          <g clipPath={`url(#${clip})`}>
            <line x1={P1.x} y1={y0} x2={P1.x} y2={P1.y} stroke={P.y} strokeWidth={4} strokeLinecap="round" />
            <line x1={P2.x} y1={y0} x2={P2.x} y2={P2.y} stroke={P.y} strokeWidth={4} strokeLinecap="round" />
          </g>
          <line x1={P1.x} y1={y0} x2={P2.x} y2={y0} stroke={P.x} strokeWidth={5} strokeLinecap="round" />
          <Label x={(P1.x + P2.x) / 2} y={y0 - 13} size={fs - 1} color={P.x}>
            +1
          </Label>
          {(() => {
            const yA = Math.max(top, P1.y);
            const yB = Math.max(top, P2.y);
            const cy = Math.max(top - 6, Math.min(yA, yB) - 34);
            const mx = (P1.x + P2.x) / 2;
            return (
              <>
                <path d={`M${P1.x},${yA - 6} Q${mx},${cy} ${P2.x},${yB - 6}`} fill="none" stroke={P.accent} strokeWidth={2.4} />
                <path d={`M${P2.x},${yB - 6} l${-7},${-6} m7,6 l${-1},${-9}`} stroke={P.accent} strokeWidth={2.4} fill="none" strokeLinecap="round" />
                <Label x={mx} y={Math.max(top + 8, (cy + Math.min(yA, yB)) / 2 - 12)} size={fs + 1} color={P.accent} weight={700}>
                  {`· ${aTxt}`}
                </Label>
                {P2.y > top && (
                  <Label x={P2.x + 9} y={P2.y} size={fs - 1} color={P.y} anchor="start">
                    {wart(v2, 2).s}
                  </Label>
                )}
              </>
            );
          })()}
        </SvgPart>
      )}

      {/* punkt (0, 1) */}
      <SvgPart id="punkt-0-1" anchor={[o.X(0) - 30, o.Y(1) + 26]}>
        <circle cx={o.X(0)} cy={o.Y(1)} r={6} fill={P.text} stroke="#0b0a1c" strokeWidth={2} />
        <Label x={o.X(0) - 9} y={o.Y(1) - 13} size={fs - 1} anchor="end">
          (0, 1)
        </Label>
      </SvgPart>

      {/* punkt P do przeciągania */}
      <SvgPart id="punkt" anchor={[P1.x - 30, Math.max(top + 24, P1.y) + 28]}>
        <g {...drag}>
          <Uchwyt x={P1.x} y={Math.max(top, P1.y)} />
        </g>
        {P1.y > top && (
          <Label x={P1.x - 13} y={P1.y - 15} size={fs - 1} color={P.y} anchor="end">
            {wart(v1, 2).s}
          </Label>
        )}
      </SvgPart>
    </SvgStage>
  );
}

/** Położenie x wskaźnika w viewBox (klik w pusty obszar wykresu przesuwa punkt). */
function svgPointX(svg: SVGSVGElement | null, cx: number, cy: number): number | null {
  const m = svg?.getScreenCTM();
  if (!svg || !m) return null;
  return new DOMPoint(cx, cy).matrixTransform(m.inverse()).x;
}

/* ───────────────────────── hiperbola ───────────────────────── */

function Hiperbola() {
  const scene = useScene();
  const aIn = num(useSceneValue<unknown>("a", 4), 4);
  const xIn = num(useSceneValue<unknown>("x", 2), 2);
  const prost = useSceneValue<unknown>("prostokat", true) !== false;
  const cwiartki = useSceneValue<unknown>("cwiartki", true) !== false;
  const pulapka = !!useSceneValue("pulapka", false);
  const dodatnie = !!useSceneValue("dodatnie", false);
  const xmaxP = Math.max(1, num(useSceneValue<unknown>("xmax", 6), 6));
  const ymaxP = Math.max(1, num(useSceneValue<unknown>("ymax", 6), 6));
  const krokX = Math.max(0.01, num(useSceneValue<unknown>("krokX", 0.5), 0.5));
  const [nx = "x", ny = "y"] = String(useSceneValue("nazwy", "x;y")).split(";").map((s) => s.trim());
  const [jx = "", jy = ""] = String(useSceneValue("jednostki", ";")).split(";").map((s) => s.trim());
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const clip = useClipId("hip");
  const { H, W, narrow, fs } = wymiary(size);
  const [a] = useTween([aIn], 7, scene.motion > 0) as [number];

  const box = { x: narrow ? 30 : 44, y: narrow ? 84 : 96, w: 0, h: 0 };
  box.w = W - 22 - box.x;
  box.h = H - (narrow ? 30 : 34) - box.y;
  if (dodatnie) {
    box.x = narrow ? 40 : 52;
    box.w = W - 22 - box.x;
  }
  const o = dodatnie ? osie(box, 0, xmaxP, 0, ymaxP) : osie(box, -xmaxP, xmaxP, -ymaxP, ymaxP, true);
  const kX = dodatnie ? krokPodzialki(xmaxP, narrow ? 5 : 8) : krokPodzialki(o.x1 - o.x0, narrow ? 7 : 12);
  const kY = dodatnie ? krokPodzialki(ymaxP, narrow ? 5 : 6) : kX;
  const fn = ny === "y" ? "f" : ny;
  const zero = Math.abs(aIn) < 1e-9;

  /* punkt P: x ≠ 0 i wartość w zasięgu wykresu */
  const snap = (v: number, znak: number) => {
    let s = Math.round(v / krokX) * krokX;
    if (Math.abs(s) < krokX * 0.5) s = znak * krokX;
    const xlim = dodatnie ? o.x1 : o.x1 - krokX * 0.5;
    const minAbs = zero ? krokX : Math.abs(aIn) / (o.y1 * 0.98);
    if (Math.abs(s) < minAbs) s = Math.sign(s || znak) * Math.ceil(minAbs / krokX - 1e-9) * krokX;
    s = clamp(s, dodatnie ? krokX : -xlim, xlim);
    if (dodatnie && s <= 0) s = krokX;
    return Math.round(s * 1000) / 1000;
  };
  const x = snap(xIn, xIn < 0 ? -1 : 1);
  const y = a / x;
  const setX = (px: number) => {
    const raw = o.odX(px);
    const v = snap(raw, raw < 0 ? -1 : 1);
    if (Math.abs(v - xIn) > 1e-9) scene.setValue("x", v);
  };
  const drag = useDrag(svgRef, (pt) => setX(pt.x));

  const PX = o.X(x);
  const PY = clamp(o.Y(y), box.y, box.y + box.h);
  const OX = o.X(0);
  const OY = o.Y(0);
  const iloczyn = x * (aIn / x);
  const aTxt = liczba(aIn, 2);
  const xs = liczba(x, 2);
  const ysW = wart(aIn / x, 2);

  /* nagłówek */
  const w1 = { t: `${fn}(${nx}) = ${aTxt}/${nx}`, c: P.accent, big: true };
  let w2: { t: string; c?: string };
  let w3: { t: string; c?: string };
  if (zero) {
    w2 = { t: `a = 0: 0/${nx} = 0 – prosta bez punktu (0, 0)`, c: P.warn };
    w3 = { t: "to nie jest hiperbola", c: P.muted };
  } else if (dodatnie) {
    w2 = { t: `${nx} · ${ny} = ${kwota(aIn, 2)} – stały iloczyn` };
    w3 = { t: `${nx} = ${xs}${jx ? ` ${jx}` : ""} → ${ny} = ${kwota(aIn, 2)} : ${xs} ${ysW.eq} ${ysW.s}${jy ? ` ${jy}` : ""}`, c: P.muted };
  } else {
    w2 = aIn > 0 ? { t: `a = ${aTxt} > 0: ${nx} i ${ny} mają ten sam znak (I i III ćw.)` } : { t: `a = ${aTxt} < 0: znaki przeciwne (II i IV ćwiartka)` };
    w3 = { t: `${nx} · ${ny} = ${liczba(x, 2).startsWith("−") ? `(${xs})` : xs} · ${ysW.s.startsWith("−") ? `(${ysW.s})` : ysW.s} = ${liczba(iloczyn, 2)}`, c: P.muted };
  }
  /* pułapka monotoniczności: x = −1 i x = 1 */
  const fm1 = aIn / -1;
  const fp1 = aIn;
  if (pulapka && !zero && !dodatnie) {
    w3 = { t: `−1 < 1, a ${fn}(−1) = ${liczba(fm1, 2)} ${fm1 < fp1 ? "<" : ">"} ${fn}(1) = ${liczba(fp1, 2)}`, c: P.warn };
  }

  /* gałęzie */
  const eps = Math.max(1e-3, Math.abs(a) / (Math.max(o.y1, -o.y0) * 1.6));
  const f = (t: number) => a / t;
  const galazPrawa = sciezka(o, f, eps, o.x1, 260, true);
  const galazLewa = sciezka(o, f, -eps, o.x0, 260, true);

  /* prostokąt */
  const rx = Math.min(OX, PX);
  const ry = Math.min(OY, PY);
  const rw = Math.abs(PX - OX);
  const rh = Math.abs(PY - OY);
  const duzy = rw > 120 && rh > 56;

  const cw = (nr: string, sx: number, sy: number) => {
    const on = !zero && (aIn > 0 ? nr === "I" || nr === "III" : nr === "II" || nr === "IV");
    return (
      <text
        key={nr}
        x={o.X(sx * o.x1 * 0.84)}
        y={o.Y(sy * o.y1 * 0.84)}
        dy="0.35em"
        textAnchor="middle"
        fontSize={fs + 2}
        fontWeight={700}
        fill={on ? P.text : P.dim}
        fillOpacity={on ? 0.9 : 0.6}
        fontFamily={FONT}
        pointerEvents="none"
      >
        {nr}
      </text>
    );
  };

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Hiperbola ${fn}(${nx}) = ${aTxt}/${nx}`}>
      <defs>
        <clipPath id={clip}>
          <rect x={box.x} y={box.y - 2} width={box.w} height={box.h + 4} />
        </clipPath>
      </defs>
      <rect x={box.x} y={box.y} width={box.w} height={box.h} fill="transparent" onPointerDown={(e) => setX(svgPointX(svgRef.current, e.clientX, e.clientY) ?? PX)} />
      <Siatka o={o} krokX={kX} krokY={kY} fs={fs - 1} nazwaX={nx} nazwaY={ny} />

      <Naglowek fs={fs} narrow={narrow} wiersze={[w1, w2, w3]} />

      {/* asymptoty = osie */}
      <SvgPart id="asymptoty" anchor={[OX + 26, box.y + 22]}>
        <line x1={OX} y1={box.y} x2={OX} y2={box.y + box.h} stroke={P.text} strokeOpacity={0.7} strokeWidth={2.4} strokeDasharray="7 6" />
        <line x1={box.x} y1={OY} x2={box.x + box.w} y2={OY} stroke={P.text} strokeOpacity={0.7} strokeWidth={2.4} strokeDasharray="7 6" />
        {!dodatnie && (
          <>
            <Label x={OX + 8} y={box.y + 10} size={fs - 2} color={P.muted} anchor="start" weight={500}>
              x = 0
            </Label>
            <Label x={box.x + box.w - 4} y={OY - 12} size={fs - 2} color={P.muted} anchor="end" weight={500}>
              y = 0
            </Label>
          </>
        )}
      </SvgPart>

      {cwiartki && !dodatnie && (
        <SvgPart id="cwiartki" anchor={[o.X(o.x1 * 0.84) - 30, o.Y(o.y1 * 0.84)]}>
          {cw("I", 1, 1)}
          {cw("II", -1, 1)}
          {cw("III", -1, -1)}
          {cw("IV", 1, -1)}
        </SvgPart>
      )}

      {/* prostokąt o stałym polu x · y = a */}
      {prost && !zero && (
        <SvgPart id="prostokat" anchor={[rx + rw / 2, ry + rh / 2 + (duzy ? 26 : 0)]}>
          <rect x={rx} y={ry} width={rw} height={rh} fill={P.accent} fillOpacity={0.13} stroke={P.accent} strokeWidth={1.6} />
          <line x1={OX} y1={OY} x2={PX} y2={OY} stroke={P.x} strokeWidth={4} strokeLinecap="round" />
          <line x1={PX} y1={OY} x2={PX} y2={PY} stroke={P.y} strokeWidth={4} strokeLinecap="round" />
          <Label x={(OX + PX) / 2} y={OY + (y > 0 ? -12 : 14)} size={fs - 1} color={P.x}>
            {`${nx} = ${xs}`}
          </Label>
          <Label x={PX + (x > 0 ? 8 : -8)} y={(OY + PY) / 2} size={fs - 1} color={P.y} anchor={x > 0 ? "start" : "end"}>
            {`${ny} ${ysW.eq} ${ysW.s}`}
          </Label>
          {duzy && (
            <Label x={rx + rw / 2} y={ry + rh / 2} size={fs} color={P.accent} weight={700}>
              {`${nx} · ${ny} = ${kwota(aIn, 2)}`}
            </Label>
          )}
        </SvgPart>
      )}

      {/* wykres */}
      <SvgPart id="wykres" anchor={[o.X(o.x1 * 0.62), clamp(o.Y(a / (o.x1 * 0.62)) - 24, box.y + 20, box.y + box.h - 20)]}>
        <g clipPath={`url(#${clip})`}>
          {zero ? (
            <>
              <line x1={box.x} y1={OY} x2={box.x + box.w} y2={OY} stroke={P.line} strokeWidth={3.2} />
              <circle cx={OX} cy={OY} r={6} fill="#0b0a1c" stroke={P.warn} strokeWidth={2.5} />
            </>
          ) : (
            <>
              <path d={galazPrawa} fill="none" stroke={P.line} strokeWidth={3.2} strokeLinecap="round" />
              {!dodatnie && <path d={galazLewa} fill="none" stroke={P.line} strokeWidth={3.2} strokeLinecap="round" />}
            </>
          )}
        </g>
      </SvgPart>

      {pulapka && !zero && !dodatnie && (
        <SvgPart id="pulapka" anchor={[o.X(1) + 34, o.Y(fp1) + 26]}>
          {[
            { xv: -1, yv: fm1 },
            { xv: 1, yv: fp1 },
          ].map((p) => (
            <g key={p.xv}>
              <line x1={o.X(p.xv)} y1={OY} x2={o.X(p.xv)} y2={o.Y(p.yv)} stroke={P.warn} strokeWidth={2} strokeDasharray="4 4" />
              <circle cx={o.X(p.xv)} cy={o.Y(p.yv)} r={6.5} fill={P.warn} stroke="#0b0a1c" strokeWidth={2} />
              <Label x={o.X(p.xv) + (p.xv > 0 ? 10 : -10)} y={o.Y(p.yv) + (p.yv > 0 ? -12 : 12)} size={fs - 1} color={P.warn} anchor={p.xv > 0 ? "start" : "end"}>
                {`${fn}(${liczba(p.xv)}) = ${liczba(p.yv, 2)}`}
              </Label>
            </g>
          ))}
        </SvgPart>
      )}

      {!zero && (
        <SvgPart id="punkt" anchor={[PX + (x > 0 ? 34 : -34), PY + (y > 0 ? -26 : 26)]}>
          <g {...drag}>
            <Uchwyt x={PX} y={PY} />
          </g>
          <Label x={PX + (x > 0 ? 14 : -14)} y={PY + (y > 0 ? -16 : 16)} size={fs} anchor={x > 0 ? "start" : "end"} weight={700}>
            P
          </Label>
        </SvgPart>
      )}
    </SvgStage>
  );
}

/* ───────────────────────── ciągi ───────────────────────── */

interface Wzor {
  litera: string;
  tekst: string;
  f: (n: number) => number;
  ciagla?: (x: number) => number;
  opis: (n: number) => string;
}

const fib = (n: number) => {
  let p = 1;
  let q = 1;
  for (let i = 3; i <= n; i++) [p, q] = [q, p + q];
  return n <= 2 ? 1 : q;
};

const WZORY: Record<string, Wzor> = {
  nieparzyste: {
    litera: "a",
    tekst: "aₙ = 2n − 1",
    f: (n) => 2 * n - 1,
    ciagla: (x) => 2 * x - 1,
    opis: (n) => `a${indeks(n)} = 2 · ${n} − 1 = ${2 * n - 1}`,
  },
  kwadratowy: {
    litera: "b",
    tekst: "bₙ = n² − 7n + 15",
    f: (n) => n * n - 7 * n + 15,
    ciagla: (x) => x * x - 7 * x + 15,
    opis: (n) => `b${indeks(n)} = ${n}² − 7 · ${n} + 15 = ${liczba(n * n - 7 * n + 15)}`,
  },
  ulamek: {
    litera: "a",
    tekst: "aₙ = 3n/(n + 2)",
    f: (n) => (3 * n) / (n + 2),
    ciagla: (x) => (3 * x) / (x + 2),
    opis: (n) => `a${indeks(n)} = ${3 * n}/${n + 2} ${wart((3 * n) / (n + 2)).eq} ${wart((3 * n) / (n + 2)).s}`,
  },
  fibonacci: {
    litera: "F",
    tekst: "F₁ = F₂ = 1,  Fₙ₊₂ = Fₙ + Fₙ₊₁",
    f: fib,
    opis: (n) => (n <= 2 ? `F${indeks(n)} = 1` : `F${indeks(n)} = F${indeks(n - 2)} + F${indeks(n - 1)} = ${fib(n - 2)} + ${fib(n - 1)} = ${fib(n)}`),
  },
  naprzemienny: {
    litera: "a",
    tekst: "aₙ = (−1)ⁿ",
    f: (n) => (n % 2 ? -1 : 1),
    opis: (n) => `a${indeks(n)} = (−1)${sup(n)} = ${n % 2 ? "−1" : "1"}`,
  },
  kwadraty: {
    litera: "c",
    tekst: "cₙ = n²",
    f: (n) => n * n,
    ciagla: (x) => x * x,
    opis: (n) => `c${indeks(n)} = ${n}² = ${n * n}`,
  },
  malejacy: {
    litera: "a",
    tekst: "aₙ = 10 − 2n",
    f: (n) => 10 - 2 * n,
    ciagla: (x) => 10 - 2 * x,
    opis: (n) => `a${indeks(n)} = 10 − 2 · ${n} = ${liczba(10 - 2 * n)}`,
  },
  // zespół R3b (LO3 rozszerzony, „Ciągi rekurencyjne i monotoniczność”): te same wzory i litery co w lekcji
  liniowy: {
    litera: "a",
    tekst: "aₙ = 2n − 3",
    f: (n) => 2 * n - 3,
    ciagla: (x) => 2 * x - 3,
    opis: (n) => `a${indeks(n)} = 2 · ${n} − 3 = ${liczba(2 * n - 3)}`,
  },
  "kwadratowy-c": {
    litera: "c",
    tekst: "cₙ = n² − 7n + 15",
    f: (n) => n * n - 7 * n + 15,
    ciagla: (x) => x * x - 7 * x + 15,
    opis: (n) => `c${indeks(n)} = ${n}² − 7 · ${n} + 15 = ${liczba(n * n - 7 * n + 15)}`,
  },
};

function Ciagi() {
  const scene = useScene();
  const rodzajIn = String(useSceneValue("rodzaj", "arytmetyczny"));
  const a1 = num(useSceneValue<unknown>("a1", 3), 3);
  const r = num(useSceneValue<unknown>("r", 3), 3);
  const q = num(useSceneValue<unknown>("q", 2), 2);
  const N = clamp(Math.round(num(useSceneValue<unknown>("ile", 6), 6)), 2, 24);
  const od = Math.round(num(useSceneValue<unknown>("od", 1), 1));
  const nSel = Math.round(num(useSceneValue<unknown>("n", -999), -999));
  const zIn = useSceneValue<unknown>("z", null);
  const sumaOn = !!useSceneValue("suma", false);
  const wzorKey = String(useSceneValue("wzor", "nieparzyste"));
  const funkcja = !!useSceneValue("funkcja", false);
  const roznice = !!useSceneValue("roznice", false);
  const literaIn = String(useSceneValue("litera", ""));
  const [nA = "A", nB = "B"] = String(useSceneValue("nazwy", "A;B")).split(";").map((s) => s.trim());
  const jedn = String(useSceneValue("jednostka", ""));
  const dokl = clamp(Math.round(num(useSceneValue<unknown>("dokl", 2), 2)), 0, 4);
  const progIn = useSceneValue<unknown>("prog", null);
  const progOpis = String(useSceneValue("progOpis", "") ?? "");
  const okres = String(useSceneValue("okres", "n =") ?? "n =");
  const yminP = useSceneValue<unknown>("ymin", null);
  const ymaxP = useSceneValue<unknown>("ymax", null);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const { H, W, narrow, fs } = wymiary(size);

  const rodzaj = ["arytmetyczny", "geometryczny", "oba", "wzor"].includes(rodzajIn) ? rodzajIn : "arytmetyczny";
  const wz = WZORY[wzorKey] ?? WZORY.nieparzyste!;
  const L = literaIn || (rodzaj === "wzor" ? wz.litera : "a");
  const ar = rodzaj === "arytmetyczny" || rodzaj === "oba";
  const ge = rodzaj === "geometryczny" || rodzaj === "oba";
  const wzor = rodzaj === "wzor";
  const gauss = sumaOn && rodzaj === "arytmetyczny";

  const ks = Array.from({ length: N }, (_, i) => i + 1);
  const A = ks.map((k) => a1 + (k - 1) * r);
  const G = ks.map((k) => a1 * q ** (k - 1));
  const Z = ks.map((k) => wz.f(k));
  const shown = [...(ar ? A : []), ...(ge ? G : []), ...(wzor ? Z : [])];
  let lo = Math.min(0, ...shown);
  let hi = Math.max(0, ...shown);
  if (gauss) hi = Math.max(hi, a1 + A[N - 1]!, ...A.map((v, i) => v + A[N - 1 - i]!));
  if (wzor && funkcja && wz.ciagla) {
    for (let t = 0.5; t <= N + 0.5; t += 0.25) {
      const v = wz.ciagla(t);
      if (Number.isFinite(v)) {
        lo = Math.min(lo, v);
        hi = Math.max(hi, v);
      }
    }
  }
  const prog = progIn === null || progIn === undefined || progIn === "" ? null : num(progIn, 0);
  if (prog !== null) {
    lo = Math.min(lo, prog);
    hi = Math.max(hi, prog);
  }
  if (hi - lo < 1e-9) hi = lo + 1;
  const span = hi - lo;
  hi += span * 0.14;
  if (lo < 0) lo -= span * 0.1;
  if (yminP !== null && yminP !== undefined) lo = num(yminP, lo);
  if (ymaxP !== null && ymaxP !== undefined) hi = num(ymaxP, hi);

  const tw = useTween([lo, hi, ...A, ...G, ...Z, gauss ? 1 : 0], 7, scene.motion > 0);
  const [tlo = lo, thi = hi] = tw;
  const tA = tw.slice(2, 2 + N);
  const tG = tw.slice(2 + N, 2 + 2 * N);
  const tZ = tw.slice(2 + 2 * N, 2 + 3 * N);
  const pS = tw[2 + 3 * N] ?? 0;

  const box = { x: narrow ? 44 : 60, y: narrow ? 86 : 98, w: 0, h: 0 };
  box.w = W - 16 - box.x;
  box.h = H - (narrow ? 30 : 34) - box.y;
  const o = osie(box, 0, N, tlo, thi);
  const kY = krokPodzialki(thi - tlo, narrow ? 5 : 7);
  const slot = box.w / N;
  const Xc = (k: number) => box.x + (k - 0.5) * slot;
  const Y = o.Y;
  const Y0 = Y(0);
  const bw1 = Math.min(slot * 0.62, 60);
  const bw2 = Math.min(slot * 0.36, 34);
  const kSel = nSel - od + 1;
  const sel = kSel >= 1 && kSel <= N ? kSel : 0;
  /* „przeskok”: kroki liczone od wyrazu z (domyślnie od pierwszego) */
  const kZ = zIn === null || zIn === undefined || zIn === "" ? 1 : clamp(Math.round(num(zIn, od)) - od + 1, 1, N);
  const kStart = sel && kZ < sel ? kZ : 1;
  const f = (v: number) => kwota(v, dokl);
  const fz = (v: number) => (jedn ? `${f(v)} ${jedn}` : f(v));
  const pokazWartosci = rodzaj === "oba" ? slot >= 78 : slot >= (narrow ? 30 : 36);
  const krokOpis = (k: number) => (slot >= 30 || k === 1);
  const idx = (k: number) => od + k - 1;
  const wybierz = (k: number) => {
    if (idx(k) !== nSel) scene.setValue("n", idx(k));
  };

  /* zapis kroków: (n − 1) przy od = 1, n przy od = 0 */
  const krokiTxt = od === 1 ? "(n − 1)" : od === 0 ? "n" : `(n − ${od})`;
  const wykTxt = od === 1 ? "ⁿ⁻¹" : od === 0 ? "ⁿ" : `ⁿ⁻${sup(od)}`;
  const a1n = `${L}${indeks(od)}`;
  const rTxt = r < 0 ? `(${kwota(r, dokl)})` : kwota(r, dokl);
  /** a₁ + krok · r z ładnym znakiem: „10 − (n − 1) · 2” zamiast „10 + (n − 1) · (−2)” */
  const plusR = (a: string, k: string) => `${a} ${r < 0 ? "−" : "+"} ${k} · ${kwota(Math.abs(r), dokl)}`;
  const qTxt = q < 0 ? `(${liczba(q, 4)})` : liczba(q, 4);
  const lista = (vals: number[]) => {
    const budzet = Math.max(18, Math.floor((W - 40) / (fs * 0.56)) - 6);
    let s = "";
    for (const v of vals) {
      const nxt = (s ? `${s}, ` : "") + f(v);
      if (nxt.length > budzet) break;
      s = nxt;
    }
    return `${s}, …`;
  };

  /* nagłówek */
  type Wiersz = { t: ReactNode; c?: string; b?: boolean; big?: boolean };
  const wiersze: Wiersz[] = [];
    if (rodzaj === "arytmetyczny") {
    wiersze.push({ t: `${L}ₙ = ${plusR(f(a1), krokiTxt)}`, c: P.accent, big: true });
    wiersze.push({ t: `stały krok: każdy wyraz = poprzedni ${r < 0 ? "−" : "+"} ${liczba(Math.abs(r), dokl)}`, c: P.x });
  } else if (rodzaj === "geometryczny") {
    wiersze.push({ t: `${L}ₙ = ${f(a1)} · ${qTxt}${wykTxt}`, c: P.accent, big: true });
    wiersze.push({ t: `stały mnożnik: każdy wyraz = poprzedni · ${qTxt}`, c: P.y });
  } else if (rodzaj === "oba") {
    wiersze.push({
      t: (
        <>
          <tspan fill={P.x}>{`${nA}: ${plusR(f(a1), krokiTxt)}`}</tspan>
          <tspan fill={P.y} dx={fs * 1.2}>{`${nB}: ${f(a1)} · ${qTxt}${wykTxt}`}</tspan>
        </>
      ),
      b: true,
    });
  } else {
    wiersze.push({ t: wz.tekst, c: P.accent, big: true });
    wiersze.push({ t: lista(Z), c: P.muted });
  }
  if (rodzaj === "arytmetyczny" || rodzaj === "geometryczny") {
    if (gauss) {
      const an = A[N - 1]!;
      wiersze.push({ t: `2 · S${indeks(N)} = ${N} · (${f(a1)} + ${f(an)}) = ${f(N * (a1 + an))} → S${indeks(N)} = ${f((N * (a1 + an)) / 2)}`, c: P.accent, b: true });
    } else if (sumaOn && rodzaj === "geometryczny") {
      const S = G.reduce((x, y) => x + y, 0);
      wiersze.push({ t: `S${indeks(N)} = ${f(G[0]!)} + ${f(G[1]!)} + … + ${f(G[N - 1]!)} ${wart(S, dokl).eq} ${f(S)}`, c: P.accent, b: true });
    } else if (sel) {
      const n = idx(sel);
      const ks0 = idx(kStart);
      const kroki = n - ks0;
      const start = `${L}${indeks(ks0)}`;
      if (rodzaj === "arytmetyczny")
        wiersze.push({ t: `${L}${indeks(n)} = ${start} + ${kroki} · r = ${plusR(f(A[kStart - 1]!), String(kroki))} = ${fz(A[sel - 1]!)}`, c: P.accent, b: true });
      else {
        const v = G[sel - 1]!;
        wiersze.push({ t: `${L}${indeks(n)} = ${start} · q${sup(kroki)} = ${f(G[kStart - 1]!)} · ${qTxt}${sup(kroki)} ${wart(v, dokl).eq} ${fz(v)}`, c: P.accent, b: true });
      }
    } else wiersze.push({ t: lista(rodzaj === "arytmetyczny" ? A : G), c: P.muted });
  } else if (rodzaj === "oba") {
    if (sel) {
      const n = idx(sel);
      const va = A[sel - 1]!;
      const vg = G[sel - 1]!;
      wiersze.push({
        t: (
          <>
            <tspan fill={P.muted}>{`${okres} ${n}:`}</tspan>
            <tspan fill={P.x} dx={fs * 0.5}>{`${nA} = ${fz(va)}`}</tspan>
            <tspan fill={P.dim}>{","}</tspan>
            <tspan fill={P.y} dx={fs * 0.5}>{`${nB} ${wart(vg, dokl).eq} ${fz(vg)}`}</tspan>
          </>
        ),
        b: true,
      });
      wiersze.push({ t: `różnica ${wart(vg - va, dokl).eq} ${fz(vg - va)}`, c: P.accent, b: true });
    } else {
      wiersze.push({ t: <tspan fill={P.x}>{`${nA}: ${lista(A)}`}</tspan> });
      wiersze.push({ t: <tspan fill={P.y}>{`${nB}: ${lista(G)}`}</tspan> });
    }
  } else if (sel) wiersze.push({ t: wz.opis(idx(sel)), c: P.accent, b: true });

  /* podpisy numerów */
  const coIle = slot >= 22 ? 1 : slot >= 12 ? 2 : 5;

  const slupek = (k: number, v: number, kolor: string, dx: number, bw: number, key: string) => {
    const on = sel === k;
    const y1 = Y(v);
    return (
      <rect
        key={key}
        x={Xc(k) + dx - bw / 2}
        y={Math.min(Y0, y1)}
        width={bw}
        height={Math.max(1.5, Math.abs(y1 - Y0))}
        rx={3}
        fill={on ? P.accent : kolor}
        fillOpacity={on ? 0.34 : 0.26}
        stroke={on ? P.accent : kolor}
        strokeWidth={on ? 2.8 : 1.6}
      />
    );
  };
  const podpis = (k: number, v: number, kolor: string, dx: number, wSrodku = false) => (
    <Label key={`p${k}${dx}`} x={Xc(k) + dx} y={wSrodku ? (Y(v) + Y0) / 2 : Y(v) + (v >= 0 ? -13 : 13)} size={fs - 1} color={sel === k ? P.accent : kolor}>
      {f(v)}
    </Label>
  );

  /* schodki ciągu arytmetycznego */
  const schodki = () => {
    let d = "";
    tA.forEach((v, i) => {
      const k = i + 1;
      const xl = Xc(k) - slot / 2 + (k === 1 ? slot * 0.19 : 0);
      const xr = Xc(k) + slot / 2 - (k === N ? slot * 0.19 : 0);
      d += `${i ? "L" : "M"}${xl},${Y(v)} L${xr},${Y(v)}`;
    });
    return d;
  };

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Ciąg ${rodzaj}: ${N} wyrazów`}>
      <Siatka o={o} krokX={N} krokY={kY} fs={fs - 1} liczbyX={false} nazwaX="" nazwaY={`${L}ₙ`} />
      {/* numery wyrazów */}
      <g fontFamily={FONT} pointerEvents="none">
        {ks
          .filter((k) => (k - 1) % coIle === 0 || k === sel)
          .map((k) => (
            <text key={k} x={Xc(k)} y={box.y + box.h + fs + 4} textAnchor="middle" fontSize={fs - 1} fontWeight={sel === k ? 700 : 500} fill={sel === k ? P.accent : P.x}>
              {idx(k)}
            </text>
          ))}
        <text x={box.x - 24} y={box.y + box.h + fs + 4} textAnchor="end" fontSize={fs - 1} fill={P.x} fontStyle="italic">
          n
        </text>
      </g>

      <Naglowek fs={fs} narrow={narrow} wiersze={wiersze.slice(0, 3)} />

      {/* funkcja o tym samym wzorze (ciąg = jej punkty dla n naturalnych) */}
      {wzor && funkcja && wz.ciagla && (
        <SvgPart id="funkcja" anchor={[Xc(N) - slot * 0.2, Y(wz.ciagla(N - 0.2)) - 26]}>
          <path
            d={(() => {
              let d = "";
              for (let i = 0; i <= 160; i++) {
                const t = 0.5 + (N * i) / 160;
                const v = wz.ciagla!(t);
                d += `${i ? "L" : "M"}${box.x + (t - 0.5) * slot},${clamp(Y(v), box.y - 20, box.y + box.h + 20)}`;
              }
              return d;
            })()}
            fill="none"
            stroke={P.muted}
            strokeWidth={2}
            strokeDasharray="7 6"
          />
        </SvgPart>
      )}

      {/* wyrazy */}
      <SvgPart id="wyrazy" anchor={[Xc(Math.max(1, Math.ceil(N / 2))) - slot * 0.5, Y(Math.max(0, ...shown.slice(0, Math.ceil(N / 2)))) - 34]}>
        {ks.map((k) => (
          <g
            key={k}
            role="button"
            aria-label={`Wyraz numer ${idx(k)}`}
            style={{ cursor: "pointer" }}
            onClick={(e) => {
              e.stopPropagation();
              wybierz(k);
            }}
          >
            <rect x={Xc(k) - slot / 2} y={box.y} width={slot} height={box.h} fill="transparent" />
            {k !== sel && ar && slupek(k, tA[k - 1]!, P.x, rodzaj === "oba" ? -(bw2 / 2 + 2) : 0, rodzaj === "oba" ? bw2 : bw1, `a${k}`)}
            {k !== sel && ge && slupek(k, tG[k - 1]!, P.y, rodzaj === "oba" ? bw2 / 2 + 2 : 0, rodzaj === "oba" ? bw2 : bw1, `g${k}`)}
            {k !== sel && wzor && (
              <>
                <line x1={Xc(k)} y1={Y0} x2={Xc(k)} y2={Y(tZ[k - 1]!)} stroke={P.faint} strokeWidth={1.4} strokeDasharray="3 4" />
                <circle cx={Xc(k)} cy={Y(tZ[k - 1]!)} r={sel === k ? 8 : 6.5} fill={sel === k ? P.accent : P.text} stroke="#0b0a1c" strokeWidth={2} />
              </>
            )}
          </g>
        ))}
        {pokazWartosci &&
          ks.filter((k) => k !== sel).map((k) => (
            <g key={`w${k}`}>
              {ar && podpis(k, tA[k - 1]!, P.x, rodzaj === "oba" ? -(bw2 / 2 + 2) : 0, gauss)}
              {ge && podpis(k, tG[k - 1]!, P.y, rodzaj === "oba" ? bw2 / 2 + 2 : 0)}
              {wzor && podpis(k, tZ[k - 1]!, P.text, 0)}
            </g>
          ))}
      </SvgPart>

      {/* krok: schodki +r / łuki · q */}
      {(rodzaj === "arytmetyczny" || rodzaj === "geometryczny") && (
        <SvgPart id="krok" anchor={[Xc(1) + slot / 2 + 26, Y(rodzaj === "arytmetyczny" ? tA[1]! : tG[1]!) - 30]}>
          {rodzaj === "arytmetyczny" && <path d={schodki()} fill="none" stroke={P.x} strokeWidth={2} strokeOpacity={0.85} />}
          {ks.slice(0, N - 1).map((k) => {
            const doWybr = sel > 0 && k < sel && k >= kStart;
            const kol = doWybr ? P.accent : rodzaj === "arytmetyczny" ? P.x : P.y;
            if (rodzaj === "arytmetyczny") {
              const xr = Xc(k) + slot / 2;
              const ya = Y(tA[k - 1]!);
              const yb = Y(tA[k]!);
              return (
                <g key={k}>
                  <line x1={xr} y1={ya} x2={xr} y2={yb} stroke={kol} strokeWidth={doWybr ? 4 : 3} strokeLinecap="round" />
                  {(krokOpis(k) || doWybr) && !gauss && (
                    <Label x={xr} y={Math.min(ya, yb) - 12} size={fs - 2} color={kol} weight={700}>
                      {`${r < 0 ? "−" : "+"}${liczba(Math.abs(r), dokl)}`}
                    </Label>
                  )}
                </g>
              );
            }
            const x1 = Xc(k);
            const x2 = Xc(k + 1);
            const v1 = tG[k - 1]!;
            const v2 = tG[k]!;
            const y1 = Y(v1) - (v1 >= 0 ? 4 : -4);
            const y2 = Y(v2) - (v2 >= 0 ? 4 : -4);
            // oba wyrazy ujemne – łuk pod słupkami, w pozostałych przypadkach nad nimi
            const dol = v1 < 0 && v2 < 0;
            const cy = dol ? Math.min(box.y + box.h + 4, Math.max(y1, y2) + 26) : Math.max(box.y - 4, Math.min(y1, y2) - 26);
            const ly = dol ? Math.min(box.y + box.h - 6, (cy + Math.max(y1, y2)) / 2 + 6) : Math.max(box.y + 6, (cy + Math.min(y1, y2)) / 2 - 6);
            return (
              <g key={k}>
                <path d={`M${x1},${y1} Q${(x1 + x2) / 2},${cy} ${x2},${y2}`} fill="none" stroke={kol} strokeWidth={doWybr ? 2.8 : 1.8} strokeOpacity={doWybr ? 1 : 0.8} />
                {(krokOpis(k) || doWybr) && (
                  <Label x={(x1 + x2) / 2} y={ly} size={fs - 2} color={kol} weight={700}>
                    {`·${qTxt}`}
                  </Label>
                )}
              </g>
            );
          })}
        </SvgPart>
      )}

      {/* różnice sąsiadów */}
      {wzor && roznice && (
        <SvgPart id="roznice" anchor={[(Xc(1) + Xc(2)) / 2, Math.min(Y(tZ[0]!), Y(tZ[1]!)) - 40]}>
          {ks.slice(0, N - 1).map((k) => {
            const d = Z[k]! - Z[k - 1]!;
            const ym = Math.min(Y(tZ[k - 1]!), Y(tZ[k]!));
            return (
              <g key={k}>
                <line x1={Xc(k) + 8} y1={Y(tZ[k - 1]!)} x2={Xc(k + 1) - 8} y2={Y(tZ[k]!)} stroke={P.faint} strokeWidth={1.6} />
                <Label x={(Xc(k) + Xc(k + 1)) / 2} y={ym - 16} size={fs - 2} color={P.muted} weight={700}>
                  {`${d > 1e-9 ? "+" : ""}${liczba(d, 2)}`}
                </Label>
              </g>
            );
          })}
        </SvgPart>
      )}

      {/* suma: ten sam ciąg od końca nad słupkami (Gauss) */}
      {gauss && pS > 0.01 && (
        <SvgPart id="suma" anchor={[Xc(N) + slot * 0.3, Y(a1 + A[N - 1]!) - 22]}>
          {ks.map((k) => {
            const v = tA[k - 1]!;
            const rv = tA[N - k]!;
            const yb = Y(v);
            const yt = Y(v + rv);
            const off = (1 - pS) * -box.h * 0.5;
            return (
              <g key={k} opacity={pS}>
                <rect
                  x={Xc(k) - bw1 / 2}
                  y={Math.min(yb, yt) + off}
                  width={bw1}
                  height={Math.abs(yb - yt)}
                  rx={3}
                  fill={P.accent}
                  fillOpacity={0.12}
                  stroke={P.accent}
                  strokeWidth={1.6}
                  strokeDasharray="5 4"
                />
                {pokazWartosci && (
                  <Label x={Xc(k)} y={(yb + yt) / 2 + off} size={fs - 2} color={P.accent}>
                    {f(A[N - k]!)}
                  </Label>
                )}
              </g>
            );
          })}
          <line x1={box.x} y1={Y(a1 + A[N - 1]!)} x2={box.x + box.w} y2={Y(a1 + A[N - 1]!)} stroke={P.accent} strokeWidth={1.6} strokeDasharray="6 5" opacity={pS} />
          <Label x={box.x + 6} y={Y(a1 + A[N - 1]!) - 12} size={fs - 1} color={P.accent} anchor="start" weight={700}>
            {`${L}₁ + ${L}${indeks(N)} = ${f(a1 + A[N - 1]!)}`}
          </Label>
        </SvgPart>
      )}

      {/* próg (np. liczba uczniów szkoły) – granica, której model nie widzi */}
      {prog !== null && (
        <SvgPart id="prog" anchor={[box.x + box.w - 30, Y(prog) + 26]}>
          <line x1={box.x} y1={Y(prog)} x2={box.x + box.w} y2={Y(prog)} stroke={P.warn} strokeWidth={2} strokeDasharray="8 6" />
          <Label x={box.x + 8} y={Y(prog) - 12} size={fs - 1} color={P.warn} anchor="start" weight={700}>
            {progOpis || f(prog)}
          </Label>
        </SvgPart>
      )}

      {/* wybrany wyraz – osobny element, żeby fokus go nie przygaszał */}
      {sel > 0 && (
        <SvgPart id="wyraz" anchor={[Xc(sel) + (sel > N / 2 ? -34 : 34), Y(Math.max(ar ? tA[sel - 1]! : -Infinity, ge ? tG[sel - 1]! : -Infinity, wzor ? tZ[sel - 1]! : -Infinity)) - 40]}>
          <g
            role="button"
            aria-label={`Wyraz numer ${idx(sel)}`}
            onClick={(e) => e.stopPropagation()}
          >
            {ar && slupek(sel, tA[sel - 1]!, P.x, rodzaj === "oba" ? -(bw2 / 2 + 2) : 0, rodzaj === "oba" ? bw2 : bw1, "as")}
            {ge && slupek(sel, tG[sel - 1]!, P.y, rodzaj === "oba" ? bw2 / 2 + 2 : 0, rodzaj === "oba" ? bw2 : bw1, "gs")}
            {wzor && <circle cx={Xc(sel)} cy={Y(tZ[sel - 1]!)} r={8} fill={P.accent} stroke="#0b0a1c" strokeWidth={2} />}
            {ar && podpis(sel, tA[sel - 1]!, P.x, rodzaj === "oba" ? -(bw2 / 2 + 2) : 0, gauss)}
            {ge && podpis(sel, tG[sel - 1]!, P.y, rodzaj === "oba" ? bw2 / 2 + 2 : 0)}
            {wzor && podpis(sel, tZ[sel - 1]!, P.text, 0)}
            <rect x={Xc(sel) - slot / 2 + 2} y={box.y + box.h - 3} width={slot - 4} height={3} fill={P.accent} rx={1.5} />
          </g>
        </SvgPart>
      )}
    </SvgStage>
  );
}
