/**
 * Granica ciągu i szereg geometryczny (SVG) – zespół R3b (matematyka LO kl. III, zakres rozszerzony).
 * Wszystkie liczby (n₀, sumy częściowe, sumy szeregów) są liczone z wzorów, nie wpisane „na oko”.
 *
 * Tryby (`tryb`):
 * - "granica": wyrazy ciągu jako punkty (n, aₙ) i pas (g − ε; g + ε) wokół granicy g. Scena sama znajduje
 *   najmniejsze n₀, od którego WSZYSTKIE dalsze wyrazy leżą w pasie (sprawdza daleko poza rysunkiem), i podaje
 *   ostatni wyraz, który jeszcze wystaje. Z prawej – oś wartości: te same wyrazy rzutowane na jedną oś (gęstnieją
 *   przy g). `ciag`: "1/n" (→ 0), "sprzezenie" (√(n² + 6n) − n → 3), "iloraz" ((6n³ − 5n + 4)/(2n³ + 9n² − 1) → 3),
 *   "pierwiastek" (ⁿ√0,001 → 1), "naprzemienny" ((−1)ⁿ – bez granicy; środek pasu ustawia się kluczem `g`).
 * - "kwadrat": kwadrat o polu 1 dzielony na połowy: 1/2 + 1/4 + 1/8 + … Kawałek k ma pole 1/2ᵏ, a niezamalowana
 *   reszta po n kawałkach ma pole 1/2ⁿ – dokładnie tyle co ostatni kawałek. Pod spodem bieżnia 0–1 (biegacz
 *   z lekcji): suma Sₙ = 1 − 1/2ⁿ. Przycisk w scenie dokłada kawałek (po 12 – „Od nowa”).
 * - "szereg": sumy częściowe Sₙ szeregu a₁ + a₁q + a₁q² + … jako punkty, skoki (składniki) jako strzałki,
 *   pozioma linia S = a₁/(1 − q), gdy |q| < 1. Pod spodem oś ilorazu q z przedziałem zbieżności (−1; 1).
 *   Dla |q| ≥ 1 scena mówi „rozbieżny” i pokazuje, co dałby (błędnie) wzór a₁/(1 − q). Wartości poza
 *   rysunkiem – strzałka przy brzegu. `q` przyjmuje też ułamki jako napis ("1/2", "-1/3").
 *
 * Kolory: fiolet (P.y) – wartości (wyrazy, sumy), akcent – pas / granica / to, co już „w środku”,
 * błękit (P.x) – składniki szeregu (skoki), różowy (P.warn) – rozbieżność.
 *
 * Elementy (id → YAML `parts`):
 *   granica: "wyrazy", "pas", "granica", "n0", "os";
 *   kwadrat: "kawalki", "reszta", "bieznia", "przycisk";
 *   szereg:  "sumy", "skladniki", "granica", "przedzial".
 * Stan (`params` / `state` / `controls`):
 *   tryb ("granica" | "kwadrat" | "szereg");
 *   granica: ciag, eps (0,01–2, domyślnie 0,2), g (środek pasu – tylko dla ciągu bez granicy, domyślnie 1;
 *            uchwyt na prawym końcu linii g przesuwa pas), ile (liczba wyrazów na rysunku; domyślnie zależna od ciągu);
 *   kwadrat: n (1–12 kawałków, domyślnie 3);
 *   szereg:  a1 (domyślnie 1), q (domyślnie 1/2), ile (liczba sum, 4–20, domyślnie 12), ymin, ymax (zakres osi
 *            wartości; domyślnie dobrany do a₁).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { Btn, Label } from "./trygonometria-trojkata-wspolne";
import { Siatka, Uchwyt, clamp, indeks, krokPodzialki, num, osie, useClipId, useDrag, type Osie } from "./wykladnicza-hiperbola-i-ciagi-wspolne";

/* ───────────────────────── liczby ───────────────────────── */

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));

/** Liczba z YAML-a: także ułamek zwykły jako napis ("1/2", "−1/3"). */
function frac(v: unknown, d: number): number {
  if (typeof v === "string" && v.includes("/")) {
    const [l, m] = v.replace("−", "-").split("/");
    const a = Number(l);
    const b = Number(m);
    if (Number.isFinite(a) && Number.isFinite(b) && b !== 0) return a / b;
  }
  return num(v, d);
}

/** Ułamek o małym mianowniku (do 12), gdy v jest nim dokładnie; inaczej null. */
function wymierna(v: number, maxDen = 12): [number, number] | null {
  for (let m = 1; m <= maxDen; m++) {
    const l = Math.round(v * m);
    if (Math.abs(v * m - l) < 1e-9) {
      const g = gcd(Math.abs(l), m) || 1;
      return [l / g, m / g];
    }
  }
  return null;
}

/** Zapis ułamka: 3/4, −1/3, 2; przy braku – liczba dziesiętna. */
function ulamek(v: number, maxDen = 12, d = 3): string {
  const w = wymierna(v, maxDen);
  if (!w) return liczba(v, d);
  const [l, m] = w;
  return m === 1 ? liczba(l, 0) : `${l < 0 ? "−" : ""}${Math.abs(l)}/${m}`;
}
/** Ujemne w nawiasie: (−1/3). */
const wNaw = (s: string) => (s.startsWith("−") ? `(${s})` : s);

/* ───────────────────────── wymiary ───────────────────────── */

function useWymiary() {
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const narrow = size.w > 0 && size.w < 440;
  // na telefonie płótno jest prawie kwadratowe – wysokość viewBox = wysokość płótna (napisy w skali 1 : 1)
  const H = narrow ? Math.round(clamp(size.h || 400, 330, 400)) : 440;
  const W = viewWidth(size, H, 330, 900);
  return { svgRef, W, H, narrow, fs: narrow ? 14 : 15 };
}

function Naglowek({ wiersze, narrow, fs }: { wiersze: { t: string; c?: string; b?: boolean }[]; narrow: boolean; fs: number }) {
  return (
    <g fontFamily={FONT} pointerEvents="none">
      {wiersze.map((w, i) => (
        <text key={i} x={14} y={(narrow ? 22 : 26) + i * (narrow ? 21 : 23)} fontSize={i === 0 ? fs + 1 : fs} fontWeight={w.b || i === 0 ? 700 : 500} fill={w.c ?? P.text}>
          {w.t}
        </text>
      ))}
    </g>
  );
}

/* ═════════════════════════ tryb „granica” ═════════════════════════ */

interface Ciag {
  litera: string;
  tekst: string;
  f: (n: number) => number;
  g: number | null; // granica (null – brak)
  gTekst: string;
  ile: number;
  ymin: number;
  ymax: number;
}

const CIAGI: Record<string, Ciag> = {
  "1/n": { litera: "a", tekst: "aₙ = 1/n", f: (n) => 1 / n, g: 0, gTekst: "0", ile: 30, ymin: -0.25, ymax: 1.1 },
  sprzezenie: {
    litera: "w",
    tekst: "wₙ = √(n² + 6n) − n",
    // postać po sprzężeniu – liczbowo stabilna (to ta sama liczba)
    f: (n) => (6 * n) / (Math.sqrt(n * n + 6 * n) + n),
    g: 3,
    gTekst: "3",
    ile: 40,
    ymin: 0,
    ymax: 3.6,
  },
  iloraz: {
    litera: "u",
    tekst: "uₙ = (6n³ − 5n + 4)/(2n³ + 9n² − 1)",
    f: (n) => (6 * n ** 3 - 5 * n + 4) / (2 * n ** 3 + 9 * n ** 2 - 1),
    g: 3,
    gTekst: "3",
    ile: 60,
    ymin: 0,
    ymax: 3.6,
  },
  pierwiastek: { litera: "b", tekst: "bₙ = ⁿ√0,001", f: (n) => 0.001 ** (1 / n), g: 1, gTekst: "1", ile: 80, ymin: 0, ymax: 1.25 },
  naprzemienny: { litera: "a", tekst: "aₙ = (−1)ⁿ", f: (n) => (n % 2 ? -1 : 1), g: null, gTekst: "?", ile: 20, ymin: -1.9, ymax: 1.9 },
};

/** Jak daleko sprawdzamy „wszystkie dalsze wyrazy” (ciągi z lekcji są od pewnego miejsca monotoniczne). */
const SPRAWDZ_DO = 5000;

function Granica() {
  const scene = useScene();
  const { svgRef, W, H, narrow, fs } = useWymiary();
  const ciagKey = String(useSceneValue("ciag", "1/n"));
  const c = CIAGI[ciagKey] ?? CIAGI["1/n"]!;
  const epsIn = clamp(Math.round(num(useSceneValue<unknown>("eps", 0.2), 0.2) * 1e4) / 1e4, 0.01, 2);
  const gIn = useSceneValue<unknown>("g", null);
  const ileIn = useSceneValue<unknown>("ile", null);
  const clipId = useClipId("sgk-gr");
  // środek pasu: granica ciągu; tylko dla ciągu bez granicy – `g` (przeciąganie albo stan kroku)
  const g = c.g !== null ? c.g : num(gIn, 1);
  const N = clamp(Math.round(num(ileIn, c.ile)), 5, 120);
  const [eps, gT] = useTween([epsIn, g], 8, scene.motion > 0) as [number, number];

  /* n₀: najmniejsze n, od którego wszystkie wyrazy (do SPRAWDZ_DO) są w pasie */
  const wPasie = (n: number) => Math.abs(c.f(n) - g) < epsIn - 1e-12;
  let n0: number | null = 1;
  for (let n = SPRAWDZ_DO; n >= 1; n--) {
    if (!wPasie(n)) {
      n0 = n + 1;
      break;
    }
  }
  // wyraz poza pasem tuż przy końcu sprawdzania (np. (−1)ⁿ) – pas opuszczają wyrazy dowolnie daleko
  if (n0 !== null && n0 > SPRAWDZ_DO - 10) n0 = null;
  const ostatniPoza = n0 !== null && n0 > 1 ? n0 - 1 : null;

  /* nagłówek */
  const gTxt = c.g === null ? `środek pasu g = ${liczba(g, 2)}` : `g = ${c.gTekst}`;
  const pasTxt = `(${liczba(g - epsIn, 3)}; ${liczba(g + epsIn, 3)})`;
  const wiersze: { t: string; c?: string; b?: boolean }[] = [
    { t: `${c.tekst}${c.g === null ? "" : `  →  ${c.gTekst}`}` },
    {
      t: narrow ? `ε = ${liczba(epsIn, 3)} → pas ${pasTxt}${c.g === null ? `, g = ${liczba(g, 2)}` : ""}` : `ε = ${liczba(epsIn, 3)}: pas (g − ε; g + ε) = ${pasTxt}, ${gTxt}`,
      c: P.muted,
    },
  ];
  const poza = ostatniPoza !== null ? `${c.litera}${indeks(ostatniPoza)} ≈ ${liczba(c.f(ostatniPoza), 3)} jeszcze poza` : "";
  if (n0 === null) {
    if (narrow) {
      wiersze.push({ t: "żadne n₀ nie działa", c: P.warn, b: true });
      wiersze.push({ t: "wyrazy wciąż wychodzą z pasa", c: P.muted });
    } else wiersze.push({ t: "wyrazy wciąż wychodzą z pasa – żadne n₀ nie działa", c: P.warn, b: true });
  } else if (n0 === 1) wiersze.push({ t: "wszystkie wyrazy od pierwszego leżą w pasie", c: P.accent, b: true });
  else if (narrow) {
    wiersze.push({ t: `od n₀ = ${n0} wszystkie w pasie`, c: P.accent, b: true });
    wiersze.push({ t: poza, c: P.muted });
  } else wiersze.push({ t: `od n₀ = ${n0} wszystkie w pasie; ${poza}`, c: P.accent, b: true });

  /* układ */
  const osW = narrow ? 36 : 46;
  const top = (narrow ? 22 : 26) + wiersze.length * (narrow ? 21 : 23) - 4;
  const box = { x: narrow ? 34 : 40, y: top, w: 0, h: H - top - 30 };
  box.w = W - box.x - 14 - osW - 8;
  const o: Osie = osie(box, 0, N + 1, c.ymin, c.ymax);
  const { X, Y } = o;
  const krokX = krokPodzialki(N, narrow ? 5 : 10);
  const krokY = krokPodzialki(c.ymax - c.ymin, 5);
  const yClamp = (v: number) => clamp(v, c.ymin, c.ymax);
  const pasTop = Y(yClamp(gT + eps));
  const pasBot = Y(yClamp(gT - eps));
  const rPkt = N > 50 ? 2.6 : N > 30 ? 3.2 : 4;
  const xs = Array.from({ length: N }, (_, i) => i + 1);

  /* oś wartości z prawej */
  const osX = box.x + box.w + 8 + osW / 2;


  const n0X = n0 !== null && n0 <= N ? X(n0) : null;

  /* przesuwanie środka pasu (tylko ciąg bez granicy) */
  const drag = useDrag(svgRef, (pt) => {
    const v = clamp(Math.round(o.odY(pt.y) * 10) / 10, c.ymin + 0.1, c.ymax - 0.1);
    if (Math.abs(v - g) > 1e-9) scene.setValue("g", v);
  });

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Wyrazy ciągu ${c.tekst} i pas o szerokości dwa razy epsilon`}>
      <defs>
        <clipPath id={clipId}>
          <rect x={box.x} y={box.y} width={box.w} height={box.h} />
        </clipPath>
      </defs>
      <Naglowek wiersze={wiersze} narrow={narrow} fs={fs} />
      <Siatka o={o} krokX={krokX} krokY={krokY} nazwaX="n" nazwaY={`${c.litera}ₙ`} fs={fs - 1} />

      <SvgPart id="pas" anchor={[box.x + box.w - 16, pasTop - 14]}>
        <rect x={box.x} y={pasTop} width={box.w} height={Math.max(0, pasBot - pasTop)} fill={P.accent} fillOpacity={0.1} />
        <line x1={box.x} y1={pasTop} x2={box.x + box.w} y2={pasTop} stroke={P.accent} strokeOpacity={0.6} strokeWidth={1.4} strokeDasharray="6 5" />
        <line x1={box.x} y1={pasBot} x2={box.x + box.w} y2={pasBot} stroke={P.accent} strokeOpacity={0.6} strokeWidth={1.4} strokeDasharray="6 5" />
        <Label x={box.x + box.w - 6} y={pasTop + 11} size={fs - 2} color={P.accent} anchor="end" weight={600}>
          {"g + ε"}
        </Label>
        <Label x={box.x + box.w - 6} y={pasBot - 11} size={fs - 2} color={P.accent} anchor="end" weight={600}>
          {"g − ε"}
        </Label>
      </SvgPart>

      <SvgPart id="granica" anchor={[box.x + 22, Y(yClamp(gT)) - 16]}>
        <line x1={box.x} y1={Y(yClamp(gT))} x2={box.x + box.w} y2={Y(yClamp(gT))} stroke={P.accent} strokeWidth={2} />
        <Label x={box.x + 8} y={Y(yClamp(gT)) - 12} size={fs - 1} color={P.accent} anchor="start">
          {c.g === null ? `g = ${liczba(g, 2)}?` : `g = ${c.gTekst}`}
        </Label>
      </SvgPart>

      <SvgPart id="n0" anchor={n0X !== null ? [n0X + 18, box.y + 14] : [box.x + box.w - 20, box.y + 14]}>
        {n0X !== null && (
          <g pointerEvents="none">
            <rect x={n0X - (X(1) - X(0)) / 2} y={box.y} width={box.x + box.w - (n0X - (X(1) - X(0)) / 2)} height={box.h} fill={P.accent} fillOpacity={0.04} />
            <line x1={n0X} y1={box.y} x2={n0X} y2={box.y + box.h} stroke={P.accent} strokeWidth={1.6} strokeDasharray="3 4" />
            <Label x={n0X + 6} y={box.y + 12} size={fs - 1} color={P.accent} anchor="start">
              {`n₀ = ${n0}`}
            </Label>
          </g>
        )}
        {n0 !== null && n0 > N && (
          <Label x={box.x + box.w - 6} y={box.y + 12} size={fs - 1} color={P.accent} anchor="end">
            {`n₀ = ${n0} – dalej niż rysunek →`}
          </Label>
        )}
      </SvgPart>

      <SvgPart id="wyrazy" anchor={[X(1) + 18, Y(yClamp(c.f(1))) - 4]}>
        <g clipPath={`url(#${clipId})`}>
          {xs.map((n) => {
            const v = c.f(n);
            const odN0 = n0 !== null && n >= n0;
            const wPas = Math.abs(v - g) < epsIn - 1e-12;
            const kol = odN0 ? P.accent : wPas ? P.text : P.y;
            return <circle key={n} cx={X(n)} cy={Y(v)} r={rPkt} fill={kol} stroke="#0b0a1c" strokeWidth={1} />;
          })}
        </g>
      </SvgPart>

      {c.g === null && (
        <g {...drag} aria-label="Przeciągnij środek pasu g">
          <Uchwyt x={box.x + box.w - 2} y={Y(yClamp(gT))} kolor={P.accent} r={6} />
        </g>
      )}

      {/* oś wartości: te same wyrazy rzutowane na jedną oś */}
      <SvgPart id="os" anchor={[osX, box.y - 12]}>
        <g pointerEvents="none">
          <rect x={osX - 9} y={pasTop} width={18} height={Math.max(0, pasBot - pasTop)} fill={P.accent} fillOpacity={0.16} rx={4} />
          <line x1={osX} y1={box.y} x2={osX} y2={box.y + box.h} stroke={P.line} strokeWidth={1.4} />
          {xs.map((n) => {
            const v = c.f(n);
            if (v < c.ymin || v > c.ymax) return null;
            const odN0 = n0 !== null && n >= n0;
            return <line key={n} x1={osX - 7} y1={Y(v)} x2={osX + 7} y2={Y(v)} stroke={odN0 ? P.accent : P.y} strokeOpacity={0.75} strokeWidth={1.6} />;
          })}
          <text x={osX} y={box.y + box.h + 18} textAnchor="middle" fontSize={fs - 2} fill={P.muted} fontFamily={FONT}>
            oś
          </text>
        </g>
      </SvgPart>
    </SvgStage>
  );
}

/* ═════════════════════════ tryb „kwadrat” ═════════════════════════ */

interface Prost {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Kawałki 1/2, 1/4, … układane spiralnie (lewa połowa, górna, prawa, dolna, …) i reszta po każdym kroku. */
function kawalki(ile: number): { k: Prost[]; reszta: Prost[] } {
  let R: Prost = { x: 0, y: 0, w: 1, h: 1 };
  const k: Prost[] = [];
  const reszta: Prost[] = [];
  for (let i = 1; i <= ile; i++) {
    const s = i % 4;
    if (s === 1) {
      k.push({ x: R.x, y: R.y, w: R.w / 2, h: R.h });
      R = { x: R.x + R.w / 2, y: R.y, w: R.w / 2, h: R.h };
    } else if (s === 2) {
      k.push({ x: R.x, y: R.y, w: R.w, h: R.h / 2 });
      R = { x: R.x, y: R.y + R.h / 2, w: R.w, h: R.h / 2 };
    } else if (s === 3) {
      k.push({ x: R.x + R.w / 2, y: R.y, w: R.w / 2, h: R.h });
      R = { x: R.x, y: R.y, w: R.w / 2, h: R.h };
    } else {
      k.push({ x: R.x, y: R.y + R.h / 2, w: R.w, h: R.h / 2 });
      R = { x: R.x, y: R.y, w: R.w, h: R.h / 2 };
    }
    reszta.push(R);
  }
  return { k, reszta };
}

const MAXK = 12;

function Kwadrat() {
  const scene = useScene();
  const { svgRef, W, H, narrow, fs } = useWymiary();
  const nIn = clamp(Math.round(num(useSceneValue<unknown>("n", 3), 3)), 1, MAXK);
  const [nT] = useTween([nIn], 5, scene.motion > 0) as [number];
  const { k: kaw, reszta } = kawalki(MAXK);
  const den = 2 ** nIn;

  /* układ: kwadrat, pod nim bieżnia (wąsko: przycisk między kwadratem a bieżnią) */
  const top = narrow ? 58 : 90;
  const biezH = narrow ? 70 : 74;
  const btnH = 40;
  const side = narrow ? Math.min(H - top - biezH - btnH - 16, W - 28) : Math.min(H - top - biezH - 14, W - 28 - 200);
  const sx = narrow ? (W - side) / 2 : Math.max(14, (W - side - 200) / 2);
  const sy = top;
  const R = (p: Prost) => ({ x: sx + p.x * side, y: sy + p.y * side, w: p.w * side, h: p.h * side });
  const rest = R(reszta[nIn - 1]!);

  /* nagłówek */
  const skladniki = nIn <= 3 ? kaw.slice(0, nIn).map((_, i) => `1/${2 ** (i + 1)}`).join(" + ") : `1/2 + 1/4 + … + 1/${den}`;
  const wiersze = [
    { t: nIn === 1 ? "S₁ = 1/2" : `S${indeks(nIn)} = ${skladniki} = ${den - 1}/${den}` },
    { t: narrow ? `brakuje 1/${den} – tyle, ile ostatni kawałek` : `brakuje 1/${den} – tyle samo, ile ma ostatni kawałek`, c: P.muted },
    { t: `Sₙ = 1 − 1/2ⁿ → 1`, c: P.accent, b: true },
  ];

  /* bieżnia */
  const bx0 = narrow ? 24 : 40;
  const bx1 = W - (narrow ? 24 : 40);
  const by = H - biezH + 36;
  const BX = (v: number) => bx0 + v * (bx1 - bx0);
  const S = (n: number) => 1 - 1 / 2 ** n;
  const sT = 1 - 1 / 2 ** nT;

  /* przycisk */
  const bw = narrow ? 190 : 176;
  const btnX = narrow ? (W - bw) / 2 : sx + side + 24;
  const btnY = narrow ? sy + side + 8 : sy + side - btnH;
  const koniec = nIn >= MAXK;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Kwadrat o polu 1 podzielony na ${nIn} kawałków: suma ${den - 1}/${den}`}>
      <Naglowek wiersze={narrow ? wiersze.slice(0, 2) : wiersze} narrow={narrow} fs={fs} />

      <SvgPart id="kawalki" anchor={[sx + side * 0.25, sy + side * 0.5 + 30]}>
        <rect x={sx} y={sy} width={side} height={side} fill="none" stroke={P.line} strokeWidth={2} />
        {kaw.map((p, i) => {
          const op = clamp(nT - i, 0, 1);
          if (op <= 0.001) return null;
          const r = R(p);
          const ost = i === nIn - 1;
          const etykieta = `1/${2 ** (i + 1)}`;
          const fsK = clamp(Math.min(r.w, r.h * 1.6) / 3.2, 10, fs + 4);
          return (
            <g key={i} opacity={op}>
              <rect x={r.x} y={r.y} width={r.w} height={r.h} fill={ost ? P.accent : P.y} fillOpacity={ost ? 0.42 : 0.18 + 0.32 * (1 - i / MAXK)} stroke="#0b0a1c" strokeWidth={1.5} />
              {r.w > 30 && r.h > 20 && (
                <text x={r.x + r.w / 2} y={r.y + r.h / 2} dy="0.35em" textAnchor="middle" fontSize={fsK} fontWeight={700} fill={P.text} fontFamily={FONT} pointerEvents="none">
                  {etykieta}
                </text>
              )}
            </g>
          );
        })}
      </SvgPart>

      <SvgPart id="reszta" anchor={[rest.x + rest.w + 14, rest.y + rest.h / 2]}>
        <rect x={rest.x + 1} y={rest.y + 1} width={Math.max(0, rest.w - 2)} height={Math.max(0, rest.h - 2)} fill="none" stroke={P.accent} strokeWidth={2} strokeDasharray="5 4" />
        {rest.w > 44 && rest.h > 22 && (
          <text x={rest.x + rest.w / 2} y={rest.y + rest.h / 2} dy="0.35em" textAnchor="middle" fontSize={Math.min(fs, rest.w / 4)} fill={P.accent} fontFamily={FONT} pointerEvents="none">
            {`1/${den}`}
          </text>
        )}
      </SvgPart>

      {!narrow && (
        <g fontFamily={FONT} pointerEvents="none">
          <text x={sx + side + 24} y={sy + 18} fontSize={fs} fill={P.muted}>
            pole całego kwadratu = 1
          </text>
          <text x={sx + side + 24} y={sy + 42} fontSize={fs} fill={P.text}>
            {`zamalowane: ${den - 1}/${den}`}
          </text>
          <text x={sx + side + 24} y={sy + 66} fontSize={fs} fill={P.accent}>
            {`reszta: 1/${den}`}
          </text>
        </g>
      )}

      <SvgPart id="przycisk" anchor={[btnX - 14, btnY + 20]}>
        <Btn
          x={btnX}
          y={btnY}
          w={bw}
          label={koniec ? "Od nowa" : "Dodaj połowę reszty"}
          aria={koniec ? "Zacznij od jednego kawałka" : "Dodaj kawałek równy połowie reszty"}
          size={fs - 1}
          onClick={() => scene.setValue("n", koniec ? 1 : nIn + 1)}
        />
      </SvgPart>

      <SvgPart id="bieznia" anchor={[BX(sT), by - 28]}>
        <g pointerEvents="none" fontFamily={FONT}>
          <line x1={BX(0)} y1={by} x2={BX(1)} y2={by} stroke={P.line} strokeWidth={2} />
          <line x1={BX(0)} y1={by} x2={BX(sT)} y2={by} stroke={P.accent} strokeWidth={5} strokeLinecap="round" />
          {Array.from({ length: Math.min(nIn, 6) }, (_, i) => i + 1).map((n) => {
            const a = BX(S(n - 1));
            const b = BX(S(n));
            const h = Math.min(22, (b - a) * 0.45);
            return (
              <path key={n} d={`M${a},${by - 3} Q${(a + b) / 2},${by - 3 - h * 2} ${b},${by - 3}`} fill="none" stroke={P.y} strokeWidth={1.4} />
            );
          })}
          {[0, 1].map((v) => (
            <g key={v}>
              <line x1={BX(v)} y1={by - 8} x2={BX(v)} y2={by + 8} stroke={P.line} strokeWidth={2} />
              <text x={BX(v)} y={by + 24} textAnchor="middle" fontSize={fs - 1} fill={P.muted}>
                {v === 0 ? "start 0" : "meta 1"}
              </text>
            </g>
          ))}
          {[1, 2, 3].map((n) =>
            n <= nIn ? (
              <text key={n} x={BX(S(n))} y={by + 24} textAnchor="middle" fontSize={fs - 2} fill={P.dim}>
                {`${2 ** n - 1}/${2 ** n}`}
              </text>
            ) : null,
          )}
          <circle cx={BX(sT)} cy={by} r={7} fill={P.accent} stroke="#0b0a1c" strokeWidth={2} />
          <text x={bx0} y={by - 30} fontSize={fs - 1} fill={P.muted}>
            {`bieżnia 1 m: biegacz po ${nIn} ${nIn === 1 ? "kroku" : "krokach"}`}
          </text>
        </g>
      </SvgPart>
    </SvgStage>
  );
}

/* ═════════════════════════ tryb „szereg” ═════════════════════════ */

function Szereg() {
  const scene = useScene();
  const { svgRef, W, H, narrow, fs } = useWymiary();
  const a1 = frac(useSceneValue<unknown>("a1", 1), 1);
  const qIn = clamp(frac(useSceneValue<unknown>("q", "1/2"), 0.5), -3, 3);
  const N = clamp(Math.round(num(useSceneValue<unknown>("ile", 12), 12)), 4, 20);
  const yminIn = useSceneValue<unknown>("ymin", null);
  const ymaxIn = useSceneValue<unknown>("ymax", null);
  const clipId = useClipId("sgk-sz");
  const [qT] = useTween([qIn], 8, scene.motion > 0) as [number];

  const q = qIn;
  const zb = Math.abs(q) < 1 - 1e-12;
  const Sgr = zb ? a1 / (1 - q) : null;
  const sumy: number[] = [];
  let acc = 0;
  for (let k = 1; k <= N; k++) {
    acc += a1 * q ** (k - 1);
    sumy.push(acc);
  }

  /* zakres wartości – domyślnie od −1,5·|a₁| do 3·|a₁| (mieści sumę dla q ∈ (−1; 2/3⟩) */
  const sc = Math.abs(a1) || 1;
  let ymin = num(yminIn, Math.min(-1.5 * sc, a1 < 0 ? 3 * a1 : -1.5 * sc));
  let ymax = num(ymaxIn, Math.max(3 * sc, a1 < 0 ? 1.5 * sc : 3 * sc));
  if (ymax - ymin < 1e-6) {
    ymin -= 1;
    ymax += 1;
  }

  /* układ */
  const top = narrow ? 84 : 94;
  const pasQ = narrow ? 58 : 62;
  const box = { x: narrow ? 34 : 44, y: top, w: 0, h: H - top - pasQ - 28 };
  box.w = W - box.x - 20;
  const o = osie(box, 0, N + 1, ymin, ymax);
  const { X, Y } = o;
  const krokX = krokPodzialki(N, narrow ? 5 : 10);
  const krokY = krokPodzialki(ymax - ymin, 6);
  const inY = (v: number) => v >= ymin - 1e-9 && v <= ymax + 1e-9;
  const yc = (v: number) => Y(clamp(v, ymin, ymax));

  /* nagłówek */
  const qTxt = ulamek(q);
  const a1Txt = ulamek(a1);
  const wyr = [a1, a1 * q, a1 * q * q].map((v) => ulamek(v, 64));
  const szeregTxt = `${wyr[0]}${wyr
    .slice(1)
    .map((s) => (s.startsWith("−") ? ` − ${s.slice(1)}` : ` + ${s}`))
    .join("")} + …`;
  const wiersze: { t: string; c?: string; b?: boolean }[] = [{ t: `a₁ = ${a1Txt}, q = ${qTxt}:  ${szeregTxt}` }];
  if (zb) {
    const wq = wymierna(q);
    const wa = wymierna(a1);
    let sTxt = liczba(Sgr!, 3);
    if (wq && wa) {
      const l = wa[0] * wq[1];
      const m = wa[1] * (wq[1] - wq[0]);
      const g = gcd(Math.abs(l), Math.abs(m)) || 1;
      const L = (m < 0 ? -l : l) / g;
      const M = Math.abs(m) / g;
      sTxt = M === 1 ? liczba(L, 0) : `${L < 0 ? "−" : ""}${Math.abs(L)}/${M}`;
    }
    wiersze.push({ t: `${narrow ? "" : "|q| < 1  →  "}S = a₁/(1 − q) = ${a1Txt}/(1 − ${wNaw(qTxt)}) = ${sTxt}`, c: P.accent, b: true });
    wiersze.push({ t: `S${indeks(N)} ≈ ${liczba(sumy[N - 1]!, 4)} – sumy zbliżają się do ${sTxt}`, c: P.muted });
  } else if (Math.abs(Math.abs(q) - 1) < 1e-12) {
    wiersze.push({ t: `|q| = 1  →  szereg rozbieżny`, c: P.warn, b: true });
    wiersze.push({ t: q > 0 ? `Sₙ = n · a₁ rośnie bez końca` : `sumy skaczą: ${sumy.slice(0, 4).map((v) => ulamek(v)).join(", ")}, …${narrow ? "" : " – brak granicy"}`, c: P.muted });
  } else {
    const zly = Math.abs(1 - q) > 1e-12 ? ulamek(a1 / (1 - q), 12) : "—";
    wiersze.push({ t: narrow ? "|q| > 1  →  szereg rozbieżny" : `|q| > 1  →  szereg rozbieżny, wzoru nie wolno użyć`, c: P.warn, b: true });
    wiersze.push({ t: `(wzór dałby a₁/(1 − q) = ${zly} – bez sensu)`, c: P.muted });
  }

  /* oś q */
  const qx0 = narrow ? 30 : 50;
  const qx1 = W - (narrow ? 30 : 50);
  const qy = H - 24;
  const QX = (v: number) => qx0 + ((clamp(v, -1.5, 1.5) + 1.5) / 3) * (qx1 - qx0);

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Sumy częściowe szeregu geometrycznego o ilorazie ${qTxt}`}>
      <defs>
        <clipPath id={clipId}>
          <rect x={box.x - 6} y={box.y - 2} width={box.w + 12} height={box.h + 4} />
        </clipPath>
      </defs>
      <Naglowek wiersze={wiersze} narrow={narrow} fs={fs} />
      <Siatka o={o} krokX={krokX} krokY={krokY} nazwaX="n" nazwaY="Sₙ" fs={fs - 1} />

      <SvgPart id="granica" anchor={[box.x + box.w - 18, Sgr !== null ? yc(Sgr) - 18 : box.y + 14]}>
        {Sgr !== null && inY(Sgr) && (
          <>
            <line x1={box.x} y1={Y(Sgr)} x2={box.x + box.w} y2={Y(Sgr)} stroke={P.accent} strokeWidth={2} strokeDasharray="8 6" />
            <Label x={box.x + box.w - 6} y={Y(Sgr) - 13} size={fs - 1} color={P.accent} anchor="end">
              {`S = ${liczba(Sgr, 3)}`}
            </Label>
          </>
        )}
      </SvgPart>

      <SvgPart id="skladniki" anchor={[X(1) + 16, (yc(0) + yc(sumy[0]!)) / 2]}>
        <g clipPath={`url(#${clipId})`} pointerEvents="none">
          {sumy.map((s, i) => {
            const prev = i === 0 ? 0 : sumy[i - 1]!;
            const x = X(i + 1);
            const y0 = yc(prev);
            const y1 = yc(s);
            if (Math.abs(y1 - y0) < 1.5) return null;
            const dir = y1 < y0 ? 1 : -1;
            const head = Math.min(7, Math.abs(y1 - y0) / 2);
            return (
              <g key={i}>
                {i > 0 && <line x1={X(i)} y1={y0} x2={x} y2={y0} stroke={P.x} strokeOpacity={0.35} strokeWidth={1.2} strokeDasharray="3 3" />}
                <line x1={x} y1={y0} x2={x} y2={y1 + dir * head} stroke={P.x} strokeWidth={2} />
                <path d={`M${x},${y1} l-4,${dir * head} h8 Z`} fill={P.x} />
              </g>
            );
          })}
        </g>
      </SvgPart>

      <SvgPart id="sumy" anchor={[X(2) + 18, yc(sumy[1]!) - 14]}>
        {sumy.map((s, i) => {
          const poza = !inY(s);
          const x = X(i + 1);
          if (poza) {
            const yy = s > ymax ? box.y + 2 : box.y + box.h - 2;
            const d = s > ymax ? -1 : 1;
            return <path key={i} d={`M${x},${yy + d * 8} l-6,${-d * 10} h12 Z`} fill={P.warn} />;
          }
          return <circle key={i} cx={x} cy={Y(s)} r={narrow ? 4.5 : 5} fill={P.y} stroke="#0b0a1c" strokeWidth={1.5} />;
        })}
      </SvgPart>

      <SvgPart id="przedzial" anchor={[QX(1) + 18, qy - 22]}>
        <g pointerEvents="none" fontFamily={FONT}>
          <line x1={qx0} y1={qy} x2={qx1} y2={qy} stroke={P.line} strokeWidth={1.5} />
          <line x1={QX(-1)} y1={qy} x2={QX(1)} y2={qy} stroke={P.accent} strokeOpacity={0.55} strokeWidth={7} />
          {[-1, 1].map((v) => (
            <circle key={v} cx={QX(v)} cy={qy} r={5.5} fill="#0b0a1c" stroke={P.accent} strokeWidth={2} />
          ))}
          {[-1, 0, 1].map((v) => (
            <text key={v} x={QX(v)} y={qy + 18} textAnchor="middle" fontSize={fs - 2} fill={P.dim}>
              {liczba(v, 0)}
            </text>
          ))}
          <text x={qx0} y={qy - 12} fontSize={fs - 2} fill={P.muted}>
            {narrow ? "q: zbieżny w (−1; 1)" : "iloraz q – szereg zbieżny tylko dla q ∈ (−1; 1)"}
          </text>
          <path d={`M${QX(qT)},${qy - 4} l-7,-12 h14 Z`} fill={zb ? P.accent : P.warn} />
        </g>
      </SvgPart>
    </SvgStage>
  );
}

export default function SzeregGeometrycznyKwadrat() {
  const tryb = String(useSceneValue("tryb", "granica"));
  if (tryb === "kwadrat") return <Kwadrat />;
  if (tryb === "szereg") return <Szereg />;
  return <Granica />;
}
