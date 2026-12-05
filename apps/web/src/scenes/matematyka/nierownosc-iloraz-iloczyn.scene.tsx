/**
 * Iloraz i iloczyn mają ten sam znak (SVG) – zespół M1b, LO 1 rozszerzony
 * „Nierówności wymierne i pułapka mianownika: dziedzina, sprowadzanie do zera i zamiana ilorazu na iloczyn”.
 *
 * Dwa pasy nad wspólną osią x:
 * - górny – prawdziwy wykres ilorazu y = L(x)/M(x): miejsca zerowe mianownika to pionowe asymptoty (różowa
 *   przerywana linia), wspólny czynnik licznika i mianownika to „dziurka” (puste kółko na wykresie);
 * - dolny (od etapu 2) – wykres iloczynu y = L(x)·M(x): w miejscach zerowych mianownika ma po prostu zero.
 * Nad każdym przedziałem między punktami krytycznymi stoi znak „+” albo „−” – w obu pasach ten sam (reguła znaków:
 * a/b i a·b są dodatnie albo ujemne razem). Kawałki wykresów, na których nierówność zachodzi, są podświetlone.
 * Punkt x (suwak `x` albo przeciąganie trójkąta po osi liczbowej): pionowa kreska przez oba pasy, a w opisie
 * wartości L, M, L/M i L·M dla tego x.
 *
 * Etapy (`etap`):
 *   0 – nierówność wyjściowa z liczbą po prawej (np. (x + 2)/(x − 3) ≥ 2): wykres lewej strony i prosta y = 2;
 *       `mnozenie: true` – różowa półprosta pod osią: błędny wynik mnożenia przez mianownik (x ≤ 8),
 *   1 – po przeniesieniu liczby na lewo: wykres zjeżdża w dół, prosta staje się osią x (zbiór się nie zmienia),
 *   2 – pod spodem iloczyn L·M i jego zbiór rozwiązań na osi (fiolet; zera mianownika jeszcze w nim są),
 *   3 – część wspólna z dziedziną: zera mianownika wypadają (różowe kółka), zostaje wynik (akcent).
 * Na osi liczbowej: etap 0–1 – zbiór rozwiązań odczytany z wykresu ilorazu, 2 – zbiór dla iloczynu, 3 – wynik.
 *
 * Przykłady (`przyklad`, liczby z lekcji): "wstep" (x + 2)/(x − 3) ≥ 2 → (−x + 8)/(x − 3) ≥ 0,
 *   "dwa-ulamki" (x + 3)/((x + 2)(x + 1)) > 0 (przykład 2), "wspolny-czynnik" (x − 2)(x + 2)/((x − 1)(x − 2)) ≤ 0
 *   (przykład 3: dziurka w x = 2, a w iloczynie punkt izolowany).
 *
 * Elementy (id → YAML `parts`): "iloraz", "iloczyn", "asymptoty", "znaki", "os", "punkt", "bledne", "dziedzina".
 * Stan (`params` / `state` / `controls`): przyklad, etap (0–3), rel ("<" | "<=" | ">" | ">="; domyślnie z przykładu),
 *   x (punkt; przeciąganie zmienia `x` przez setValue – w lekcji `x` musi być suwakiem `controls`),
 *   sonda (bool, domyślnie true – punkt x i jego wartości), mnozenie (bool, tylko etap 0).
 * Ruch: przejście z etapu 0 do 1 (zjazd wykresu o liczbę z prawej strony) – płynnie, bez ruchu przy
 *   ograniczeniu ruchu (`scene.motion === 0`).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, FONT_DISPLAY, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { ZbiorNaOsi, zapisZbioru, zbiorZWarunku, type Zbior } from "./wartosc-bezwzgledna-odleglosc-wspolne";
import { ulamekKrotko, ulamekLubPrzyblizenie, useDragSvg } from "./parabola-z-parametrem-viete-wspolne";

const H = 500;
const TLO = "#0b0a17";
type Rel = "<" | "<=" | ">" | ">=";

/** a·(x − r₁)(x − r₂)… */
interface Czynniki {
  a: number;
  r: number[];
}
interface Przyklad {
  /** postać wyjściowa (etap 0): licznik, mianownik, liczba po prawej */
  startL: string;
  startM: string;
  prawa: number;
  /** po przeniesieniu na lewą stronę: L(x) / M(x) ⋈ 0 */
  L: Czynniki;
  M: Czynniki;
  lTxt: string;
  mTxt: string;
  iloczynTxt: string;
  rel: Rel;
  od: number;
  do: number;
  yq: [number, number];
  yp: [number, number];
  /** błędny wynik mnożenia przez mianownik (etap 0, `mnozenie`) */
  bledny?: { t: string; Z: Zbior };
}

const PRZYKLADY: Record<string, Przyklad> = {
  wstep: {
    startL: "x + 2",
    startM: "x − 3",
    prawa: 2,
    L: { a: -1, r: [8] },
    M: { a: 1, r: [3] },
    lTxt: "−x + 8",
    mTxt: "x − 3",
    iloczynTxt: "(−x + 8)(x − 3)",
    rel: ">=",
    od: -1,
    do: 11,
    yq: [-5, 8],
    yp: [-10, 9],
    bledny: { t: "x ≤ 8", Z: [{ l: -Infinity, ld: false, r: 8, rd: true }] },
  },
  "dwa-ulamki": {
    startL: "x + 3",
    startM: "(x + 2)(x + 1)",
    prawa: 0,
    L: { a: 1, r: [-3] },
    M: { a: 1, r: [-2, -1] },
    lTxt: "x + 3",
    mTxt: "(x + 2)(x + 1)",
    iloczynTxt: "(x + 3)(x + 2)(x + 1)",
    rel: ">",
    od: -4.5,
    do: 1.5,
    yq: [-6, 6],
    yp: [-2, 2],
  },
  "wspolny-czynnik": {
    startL: "(x − 2)(x + 2)",
    startM: "(x − 1)(x − 2)",
    prawa: 0,
    L: { a: 1, r: [2, -2] },
    M: { a: 1, r: [1, 2] },
    lTxt: "(x − 2)(x + 2)",
    mTxt: "(x − 1)(x − 2)",
    iloczynTxt: "(x + 2)(x − 1)(x − 2)²",
    rel: "<=",
    od: -3.5,
    do: 3.5,
    yq: [-6, 7],
    yp: [-5, 5],
  },
};

const RELT: Record<Rel, string> = { "<": "<", "<=": "≤", ">": ">", ">=": "≥" };
const EPS = 1e-9;

const wartosc = (c: Czynniki, x: number) => c.r.reduce((v, r) => v * (x - r), c.a);
/** liczba po polsku: ułamek o małym mianowniku albo przybliżenie */
const ladna = (v: number) => (Math.abs(v - Math.round(v)) < 1e-9 ? liczba(Math.round(v)) : ulamekLubPrzyblizenie(v));
const znakSlowo = (v: number) => (Math.abs(v) < EPS ? "= 0" : v > 0 ? "> 0" : "< 0");

/** Ułamek w SVG: licznik nad kreską, mianownik pod nią. Zwraca szerokość. */
function szerokoscUlamka(l: string, m: string, fs: number) {
  return Math.max(l.length, m.length) * fs * 0.56 + fs * 0.5;
}
function Ulamek({ x, y, l, m, fs, color }: { x: number; y: number; l: string; m: string; fs: number; color: string }) {
  const w = szerokoscUlamka(l, m, fs);
  return (
    <g pointerEvents="none" fontFamily={FONT} fontWeight={700} fill={color}>
      <text x={x + w / 2} y={y - fs * 0.3} textAnchor="middle" fontSize={fs}>
        {l}
      </text>
      <line x1={x + fs * 0.1} x2={x + w - fs * 0.1} y1={y} y2={y} stroke={color} strokeWidth={1.8} />
      <text x={x + w / 2} y={y + fs * 1.02} textAnchor="middle" fontSize={fs}>
        {m}
      </text>
    </g>
  );
}

/** Ścieżka wykresu z przerwami w podanych punktach (asymptoty); `war` – tylko tam, gdzie warunek zachodzi. */
function sciezkaZPrzerwami(
  fn: (x: number) => number,
  od: number,
  doV: number,
  przerwy: number[],
  X: (v: number) => number,
  Y: (v: number) => number,
  lim: [number, number],
  war: (x: number) => boolean = () => true,
) {
  const pts = [od, ...przerwy.filter((p) => p > od && p < doV).sort((a, b) => a - b), doV];
  let d = "";
  for (let i = 0; i + 1 < pts.length; i++) {
    const a = pts[i]! + (i > 0 ? 1e-3 : 0);
    const b = pts[i + 1]! - (i + 1 < pts.length - 1 ? 1e-3 : 0);
    const n = 220;
    let pen = false;
    for (let t = 0; t <= n; t++) {
      const x = a + ((b - a) * t) / n;
      const v = fn(x);
      if (!war(x) || !Number.isFinite(v)) {
        pen = false;
        continue;
      }
      const vc = Math.max(lim[0], Math.min(lim[1], v));
      d += `${pen ? "L" : "M"}${X(x).toFixed(1)},${Y(vc).toFixed(1)}`;
      pen = true;
    }
  }
  return d;
}

export default function NierownoscIlorazIloczyn() {
  const scene = useScene();
  const przykladIn = String(useSceneValue("przyklad", "wstep"));
  const etapIn = Number(useSceneValue("etap", 1));
  const relIn = String(useSceneValue("rel", "")).trim();
  const xIn = Number(useSceneValue("x", 0));
  const sonda = useSceneValue<unknown>("sonda", true) !== false;
  const mnozenieIn = useSceneValue<unknown>("mnozenie", false) === true;
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 980);
  const wide = W >= 760;
  // na wąskim płótnie (telefon: viewBox ok. 480 jednostek na 290 px) napisy większe – jak w dwa-moduly-lamana
  const fz = wide ? 1 : 1.3;

  const ex = PRZYKLADY[przykladIn] ?? PRZYKLADY.wstep!;
  const etap = Math.max(0, Math.min(3, Math.round(Number.isFinite(etapIn) ? etapIn : 1)));
  const rel: Rel = relIn === "<" || relIn === "<=" || relIn === ">" || relIn === ">=" ? relIn : relIn === "≤" ? "<=" : relIn === "≥" ? ">=" : ex.rel;
  const mnozenie = mnozenieIn && etap === 0 && !!ex.bledny;
  const [przes] = useTween([etap === 0 ? ex.prawa : 0], 5, scene.motion !== 0) as [number];

  /* ── model ── */
  const zL = ex.L.r;
  const zM = ex.M.r;
  const wspolne = zL.filter((r) => zM.some((s) => Math.abs(s - r) < EPS));
  const Lc: Czynniki = { a: ex.L.a, r: zL.filter((r) => !wspolne.includes(r)) };
  const Mc: Czynniki = { a: ex.M.a, r: zM.filter((r) => !wspolne.some((s) => Math.abs(s - r) < EPS)) };
  const wD = (x: number) => !zM.some((r) => Math.abs(x - r) < EPS);
  const iloraz = (x: number) => wartosc(Lc, x) / wartosc(Mc, x); // po skróceniu – dla rysowania (dziurki osobno)
  const iloczyn = (x: number) => wartosc(ex.L, x) * wartosc(ex.M, x);
  const okD = (v: number) => {
    const t = Math.abs(v) < EPS ? 0 : v;
    return rel === "<" ? t < 0 : rel === "<=" ? t <= 0 : rel === ">" ? t > 0 : t >= 0;
  };
  const kryt = [...new Set([...zL, ...zM])].sort((a, b) => a - b);
  const SQ = zbiorZWarunku((x) => wD(x) && okD(wartosc(ex.L, x) / wartosc(ex.M, x)), kryt);
  const SP = zbiorZWarunku((x) => okD(iloczyn(x)), kryt);
  const zakazane = [...new Set(zM)].sort((a, b) => a - b);
  const Dtxt = `D = ℝ \\ {${zakazane.map((v) => liczba(v)).join(", ")}}`;
  const zp = (z: Zbior) => zapisZbioru(z, "kwadratowe", ulamekKrotko);

  /* ── układ ── */
  const L = wide ? 44 : 22;
  const R = wide ? W - 300 : W - 22;
  const T1 = wide ? 92 : 84;
  const B1 = wide ? 250 : 216;
  const T2 = wide ? 276 : 242;
  const B2 = wide ? 392 : 340;
  const yN = wide ? 432 : 376;
  const od = ex.od;
  const doV = ex.do;
  const X = (v: number) => L + ((v - od) / (doV - od)) * (R - L);
  const fromX = (px: number) => od + ((px - L) / (R - L)) * (doV - od);
  const Y1 = (v: number) => B1 - ((v - ex.yq[0]) / (ex.yq[1] - ex.yq[0])) * (B1 - T1);
  const Y2 = (v: number) => B2 - ((v - ex.yp[0]) / (ex.yp[1] - ex.yp[0])) * (B2 - T2);
  const lim1: [number, number] = [ex.yq[0] - 3 * (ex.yq[1] - ex.yq[0]), ex.yq[1] + 3 * (ex.yq[1] - ex.yq[0])];
  const lim2: [number, number] = [ex.yp[0] - 3 * (ex.yp[1] - ex.yp[0]), ex.yp[1] + 3 * (ex.yp[1] - ex.yp[0])];
  const fs = 16.5 * fz;

  // punkt x
  const xp = Math.max(od, Math.min(doV, Number.isFinite(xIn) ? xIn : 0));
  const dragX = useDragSvg(svgRef, (pt) => {
    const v = Math.round(Math.max(od, Math.min(doV, fromX(pt.x))) * 2) / 2;
    if (v !== xp) scene.setValue("x", v);
  });

  // wykresy
  const gora = (x: number) => iloraz(x) + przes;
  const dIloraz = sciezkaZPrzerwami(gora, od, doV, Mc.r, X, Y1, lim1);
  const dIlorazOk = sciezkaZPrzerwami(gora, od, doV, Mc.r, X, Y1, lim1, (x) => wD(x) && okD(iloraz(x)));
  const dIloczyn = sciezkaZPrzerwami(iloczyn, od, doV, [], X, Y2, lim2);
  const dIloczynOk = sciezkaZPrzerwami(iloczyn, od, doV, [], X, Y2, lim2, (x) => okD(iloczyn(x)));
  const pokazIloczyn = etap >= 2;

  // znaki przedziałów (ten sam znak ilorazu i iloczynu)
  const przedzialy: { x: number; z: number }[] = [];
  {
    const pts = [od, ...kryt.filter((k) => k > od && k < doV), doV];
    for (let i = 0; i + 1 < pts.length; i++) {
      const xm = (pts[i]! + pts[i + 1]!) / 2;
      if (X(pts[i + 1]!) - X(pts[i]!) < 18) continue;
      przedzialy.push({ x: xm, z: Math.sign(iloczyn(xm)) });
    }
  }

  // oś liczbowa: który zbiór
  const zbiorOsi: Zbior = etap === 2 ? SP : SQ;
  const kolorOsi = etap === 2 ? P.y : P.accent;
  const krokOsi = (R - L) / (doV - od) >= 30 * fz ? 1 : 2;
  const podzialka: number[] = [];
  for (let v = Math.ceil(od / krokOsi) * krokOsi; v <= doV + EPS; v += krokOsi) podzialka.push(Math.round(v * 1e6) / 1e6);

  /* ── opis punktu x i wyniku ── */
  const Lx = wartosc(ex.L, xp);
  const Mx = wartosc(ex.M, xp);
  const mZero = Math.abs(Mx) < EPS;
  const linie: { t: string; c: string; bold?: boolean }[] = [];
  if (etap === 0 && ex.prawa !== 0) {
    if (sonda) {
      const lewa = wartosc(ex.L, xp) / wartosc(ex.M, xp) + ex.prawa;
      if (mZero) linie.push({ t: `x = ${liczba(xp)}: mianownik = 0 – ułamek nie istnieje`, c: P.warn });
      else {
        const ok = okD(lewa - ex.prawa);
        if (mnozenie) {
          // przy błędnym wyniku mnożenia pod osią – jedna linia, żeby opis zmieścił się pod rysunkiem
          linie.push({ t: `x = ${liczba(xp)}: ${ladna(lewa)} ${RELT[rel]} ${liczba(ex.prawa)}? ${ok ? "prawda" : "fałsz"}`, c: ok ? P.accent : P.warn, bold: true });
        } else {
          linie.push({ t: `x = ${liczba(xp)}: lewa strona = ${ladna(lewa)}`, c: P.text });
          linie.push({ t: `${ladna(lewa)} ${RELT[rel]} ${liczba(ex.prawa)}? ${ok ? "prawda" : "fałsz"}`, c: ok ? P.accent : P.warn, bold: true });
        }
      }
    }
    const gdzie = rel === ">=" ? "na prostej lub nad nią" : rel === ">" ? "nad prostą" : rel === "<=" ? "na prostej lub pod nią" : "pod prostą";
    if (mnozenie && ex.bledny) linie.push({ t: `mnożenie przez ${ex.startM}: ${ex.bledny.t} – źle`, c: P.warn, bold: true });
    else linie.push({ t: `wykres ${gdzie}: x ∈ ${zp(SQ)}`, c: P.accent, bold: !sonda });
  } else {
    if (sonda && etap < 3) {
      if (mZero) {
        linie.push({ t: `x = ${liczba(xp)}: M = 0 – ułamek nie istnieje`, c: P.warn, bold: true });
        if (pokazIloczyn) linie.push({ t: `a iloczyn L · M = 0`, c: P.y });
      } else {
        linie.push({ t: `x = ${liczba(xp)}: L = ${ladna(Lx)},  M = ${ladna(Mx)}`, c: P.text });
        const q = Lx / Mx;
        const pr = Lx * Mx;
        linie.push({ t: `L/M = ${ladna(q)} ${znakSlowo(q)}`, c: P.text });
        if (pokazIloczyn) linie.push({ t: `L · M = ${ladna(pr)} ${znakSlowo(pr)}${Math.abs(q) > EPS ? " – ten sam znak" : ""}`, c: P.y });
      }
    }
    if (etap === 3) {
      linie.push({ t: Dtxt, c: P.warn });
      linie.push({ t: `${SP.length > 1 ? `(${zp(SP)})` : zp(SP)} ∩ D = ${zp(SQ)}`, c: P.accent, bold: true });
    } else if (etap === 2 && !sonda) linie.push({ t: `L · M ${RELT[rel]} 0: x ∈ ${zp(SP)}`, c: P.y, bold: true });
    else if (etap < 2 && !sonda) linie.push({ t: `x ∈ ${zp(SQ)}`, c: P.accent, bold: true });
  }

  /* ── nagłówek ── */
  const fsH = wide ? 22 : 24;
  const hl = etap === 0 && ex.prawa !== 0 ? ex.startL : ex.lTxt;
  const hm = etap === 0 && ex.prawa !== 0 ? ex.startM : ex.mTxt;
  const prawaTxt = ` ${RELT[rel]} ${etap === 0 ? liczba(ex.prawa) : "0"}`;
  const wU = szerokoscUlamka(hl, hm, fsH);
  const wH = wU + prawaTxt.length * fsH * 0.6;
  const hx = wide ? 22 : Math.max(10, W / 2 - wH / 2);

  const textX = wide ? W - 280 : W / 2;
  const textY0 = wide ? 120 : yN + (mnozenie ? 66 : 46);
  const textStep = wide ? 30 : 27;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Nierówność wymierna: iloraz i iloczyn, zbiór rozwiązań ${zp(SQ)}`}>
      <defs>
        <clipPath id="nii-g1">
          <rect x={L} y={T1 - 2} width={R - L} height={B1 - T1 + 4} />
        </clipPath>
        <clipPath id="nii-g2">
          <rect x={L} y={T2 - 2} width={R - L} height={B2 - T2 + 4} />
        </clipPath>
      </defs>

      {/* nagłówek: nierówność */}
      <g>
        <Ulamek x={hx} y={34} l={hl} m={hm} fs={fsH} color={P.text} />
        <text x={hx + wU + 4} y={34 + fsH * 0.35} fontSize={fsH + 2} fontWeight={700} fill={P.text} fontFamily={FONT_DISPLAY} pointerEvents="none">
          {prawaTxt}
        </text>
      </g>

      {/* tła pasów */}
      <rect x={L} y={T1} width={R - L} height={B1 - T1} rx={6} fill="rgba(242,241,248,0.035)" pointerEvents="none" />
      <rect x={L} y={T2} width={R - L} height={B2 - T2} rx={6} fill={pokazIloczyn ? "rgba(157,140,245,0.06)" : "rgba(242,241,248,0.02)"} pointerEvents="none" />
      <text x={L + 2} y={T1 - 6} fontSize={13.5 * fz} fontWeight={700} fill={P.muted} fontFamily={FONT} pointerEvents="none">
        {etap === 0 && ex.prawa !== 0 ? "lewa strona" : "iloraz L/M"}
      </text>
      <text x={L + 2} y={T2 - 6} fontSize={13.5 * fz} fontWeight={700} fill={pokazIloczyn ? P.y : P.dim} fontFamily={FONT} pointerEvents="none">
        {pokazIloczyn ? `iloczyn L · M = ${ex.iloczynTxt}` : "iloczyn L · M – w kolejnym etapie"}
      </text>

      {/* asymptoty i miejsca zerowe (pionowe prowadnice przez oba pasy) */}
      <SvgPart id="asymptoty" anchor={[X(zakazane[0]!) + 20, T1 + 40]}>
        <g pointerEvents="none">
          {kryt.map((k) =>
            k > od && k < doV ? (
              <line
                key={k}
                x1={X(k)}
                x2={X(k)}
                y1={T1}
                y2={yN}
                stroke={zakazane.includes(k) ? P.warn : P.faint}
                strokeWidth={zakazane.includes(k) ? 1.6 : 1.2}
                strokeDasharray={zakazane.includes(k) ? "6 6" : "3 5"}
                opacity={zakazane.includes(k) ? 0.85 : 1}
              />
            ) : null,
          )}
        </g>
      </SvgPart>

      {/* osie x w pasach */}
      {ex.yq[0] < 0 && ex.yq[1] > 0 && <line x1={L} x2={R} y1={Y1(0)} y2={Y1(0)} stroke={P.line} strokeWidth={1.6} pointerEvents="none" />}
      {pokazIloczyn && ex.yp[0] < 0 && ex.yp[1] > 0 && <line x1={L} x2={R} y1={Y2(0)} y2={Y2(0)} stroke={P.line} strokeWidth={1.6} pointerEvents="none" />}

      {/* znaki przedziałów */}
      <SvgPart id="znaki" anchor={[X(przedzialy[0]?.x ?? od) + 18, T1 + 44]}>
        <g pointerEvents="none" fontFamily={FONT} fontWeight={700} fontSize={20 * fz} stroke={TLO} strokeWidth={4} paintOrder="stroke">
          {przedzialy.map((p, i) => (
            <g key={i}>
              {etap >= 1 && (
                <text x={X(p.x)} y={T1 + 40} textAnchor="middle" fill={p.z > 0 ? P.text : P.warn} opacity={0.85}>
                  {p.z > 0 ? "+" : "−"}
                </text>
              )}
              {pokazIloczyn && (
                <text x={X(p.x)} y={T2 + 40} textAnchor="middle" fill={p.z > 0 ? P.text : P.warn} opacity={0.85}>
                  {p.z > 0 ? "+" : "−"}
                </text>
              )}
            </g>
          ))}
        </g>
      </SvgPart>

      {/* prosta y = liczba z prawej strony (etap 0; przy przejściu do etapu 1 zjeżdża na oś x) */}
      {przes > 0.02 && (
        <g pointerEvents="none">
          <line x1={L} x2={R} y1={Y1(przes)} y2={Y1(przes)} stroke={P.accent} strokeWidth={2.4} />
          <text x={R - 8} y={Y1(przes) - 8} textAnchor="end" fontSize={15 * fz} fontWeight={700} fill={P.accent} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke">
            {`y = ${liczba(Math.round(przes * 100) / 100)}`}
          </text>
        </g>
      )}

      {/* iloraz */}
      <SvgPart id="iloraz" anchor={[X(od + (doV - od) * 0.9), Y1(Math.max(ex.yq[0] + 1, Math.min(ex.yq[1] - 1, gora(od + (doV - od) * 0.9)))) - 24]}>
        <g clipPath="url(#nii-g1)">
          <path d={dIlorazOk} fill="none" stroke={P.accent} strokeWidth={9} strokeOpacity={0.45} strokeLinecap="round" strokeLinejoin="round" />
          <path d={dIloraz} fill="none" stroke={P.text} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
          <path d={dIloraz} fill="none" stroke="transparent" strokeWidth={16} />
          {/* dziurki: wspólny czynnik licznika i mianownika */}
          {wspolne.map((r) => (
            <circle key={r} cx={X(r)} cy={Y1(gora(r))} r={6.5} fill={TLO} stroke={P.text} strokeWidth={2.4} />
          ))}
        </g>
      </SvgPart>

      {/* iloczyn */}
      {pokazIloczyn && (
        <SvgPart id="iloczyn" anchor={[X(od + (doV - od) * 0.12), T2 + 64]}>
          <g clipPath="url(#nii-g2)">
            <path d={dIloczynOk} fill="none" stroke={P.accent} strokeWidth={9} strokeOpacity={0.4} strokeLinecap="round" strokeLinejoin="round" />
            <path d={dIloczyn} fill="none" stroke={P.y} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
            <path d={dIloczyn} fill="none" stroke="transparent" strokeWidth={16} />
          </g>
          {/* zera iloczynu: pełne – należą do zbioru iloczynu */}
          {kryt.map((k) =>
            k > od && k < doV ? <circle key={k} cx={X(k)} cy={Y2(0)} r={5.5} fill={okD(0) ? P.y : TLO} stroke={P.y} strokeWidth={2.2} pointerEvents="none" /> : null,
          )}
        </SvgPart>
      )}

      {/* oś liczbowa ze zbiorem */}
      <SvgPart id="os" anchor={[R - 20, yN - 30]}>
        <g pointerEvents="none">
          <line x1={L - 6} x2={R + 6} y1={yN} y2={yN} stroke={P.line} strokeWidth={2} />
          <path d={`M${R + 12},${yN} l-12,-6 v12 Z`} fill={P.line} />
          {podzialka.map((v) => (
            <g key={v}>
              <line x1={X(v)} x2={X(v)} y1={yN - 4} y2={yN + 4} stroke={P.line} strokeWidth={1.3} />
              <text x={X(v)} y={yN + 7 + 14 * fz} textAnchor="middle" fontSize={14 * fz} fill={kryt.includes(v) ? P.text : P.muted} fontWeight={kryt.includes(v) ? 700 : 400} fontFamily={FONT}>
                {liczba(v)}
              </text>
            </g>
          ))}
          <ZbiorNaOsi Z={zbiorOsi} X={X} y={yN} od={od} do={doV} kolor={kolorOsi} grubosc={7} promien={7} />
        </g>
      </SvgPart>

      {/* błędny wynik mnożenia przez mianownik */}
      {mnozenie && ex.bledny && (
        <SvgPart id="bledne" anchor={[X(od) + 30, yN + 58]}>
          <g pointerEvents="none">
            <ZbiorNaOsi Z={ex.bledny.Z} X={X} y={yN + (wide ? 36 : 38)} od={od} do={doV} kolor={P.warn} grubosc={5} promien={6} />
          </g>
        </SvgPart>
      )}

      {/* dziedzina: zera mianownika wypadają */}
      {etap === 3 && (
        <SvgPart id="dziedzina" anchor={[X(zakazane[zakazane.length - 1]!) + 22, yN - 26]}>
          <g pointerEvents="none">
            {zakazane.map((v) =>
              v > od && v < doV ? <circle key={v} cx={X(v)} cy={yN} r={10} fill="none" stroke={P.warn} strokeWidth={2.6} /> : null,
            )}
          </g>
        </SvgPart>
      )}

      {/* punkt x */}
      {sonda && (
        <SvgPart id="punkt" anchor={[X(xp) + 22, yN - 30]}>
          <g pointerEvents="none">
            <line x1={X(xp)} x2={X(xp)} y1={T1} y2={pokazIloczyn ? B2 : B1} stroke={P.x} strokeWidth={1.6} strokeDasharray="2 4" />
            {!mZero && gora(xp) >= ex.yq[0] && gora(xp) <= ex.yq[1] && <circle cx={X(xp)} cy={Y1(gora(xp))} r={7} fill={P.x} stroke={TLO} strokeWidth={2} />}
            {pokazIloczyn && iloczyn(xp) >= ex.yp[0] && iloczyn(xp) <= ex.yp[1] && <circle cx={X(xp)} cy={Y2(iloczyn(xp))} r={7} fill={P.x} stroke={TLO} strokeWidth={2} />}
          </g>
        </SvgPart>
      )}
      {sonda && (
        <g {...dragX} role="slider" aria-label="Punkt x – przeciągnij wzdłuż osi" aria-valuenow={xp}>
          <rect x={X(xp) - 20} y={yN - 30} width={40} height={30} fill="transparent" />
          <path d={`M${X(xp)},${yN - 6} l-9,-15 h18 Z`} fill={P.x} stroke={TLO} strokeWidth={1.5} pointerEvents="none" />
        </g>
      )}

      {/* opis: wartości w punkcie x i wynik */}
      <g pointerEvents="none" fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
        {linie.map((l, i) => {
          const maxW = wide ? 268 : W - 20;
          const f = Math.min(wide ? 17 : fs, maxW / Math.max(1, l.t.length * 0.55));
          return (
            <text key={i} x={textX} y={textY0 + i * textStep} textAnchor={wide ? "start" : "middle"} fontSize={f} fontWeight={l.bold ? 700 : 600} fill={l.c}>
              {l.t}
            </text>
          );
        })}
      </g>
    </SvgStage>
  );
}
