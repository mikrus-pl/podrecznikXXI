/**
 * Od siecznej do stycznej – granica, pochodna i znak pochodnej (SVG; LO 4, zakres rozszerzony; zespół R4a).
 *
 * Trzy tryby (`tryb` w `params`), wszystkie liczone z wzoru funkcji:
 * - "granica": punkt (x, f(x)) zbliża się po wykresie do x₀ z lewej (h < 0) albo z prawej (h > 0), x = x₀ + h.
 *   Rzuty na osie pokazują, dokąd zmierza wartość; poziome kreski – granice jednostronne (liczone numerycznie
 *   tuż obok x₀). W x₀ wykres ma dziurę (puste kółko), skok (dwa puste kółka) albo asymptotę pionową.
 *   `wPunkcie` – sztucznie dopisana wartość w x₀ (pełna kropka), która granicy nie zmienia.
 * - "sieczna": P = (x₀, f(x₀)) stoi, Q = (x₀ + h, f(x₀ + h)) jedzie po wykresie (suwak h albo przeciąganie Q).
 *   Sieczna PQ, trójkąt przyrostów (h poziomo, przyrost wartości pionowo) i iloraz różnicowy liczony na żywo;
 *   dla h = 0 iloraz to 0/0. `styczna` – położenie graniczne siecznej i f′(x₀) (gdy nachylenia z lewej
 *   i z prawej są różne, jak dla |x| w zerze – napis, że pochodna nie istnieje). `kat` – kąt nachylenia stycznej
 *   (tylko funkcje rysowane w równych jednostkach na obu osiach), `rownanie` – równanie stycznej,
 *   `przyblizenie` – porównanie wartości na wykresie i na stycznej w x₀ + h, `sieczna: false` – bez siecznej
 *   i ilorazu (sama styczna), `pa`, `pb` – dodatkowa prosta
 *   y = pa·x + pb (np. prosta, do której styczna ma być równoległa).
 * - "znak": punkt (x, f(x)) z kawałkiem stycznej (limonkowy – funkcja rośnie, różowy – maleje) i pod wykresem
 *   pasek znaku f′: przedziały „+ ↗” i „− ↘”, miejsca zerowe pochodnej, punkty spoza dziedziny. `ekstrema` –
 *   podpisy maksimów i minimów (zmiana znaku) oraz punktów stacjonarnych bez ekstremum; `pasek: false` – pasek
 *   zakryty (pytanie w powtórce); `rownanie` – cała styczna i jej równanie.
 *
 * Funkcje (`f`): granica – "dziura" (x²−4)/(x−2), "znak" |x−3|/(x−3), "skok" |x−3|/(x−3)+2x, "asymptota" 1/(x−2),
 *   "asymptota2" 1/(x−2)², "wymierna" (x+1)/(x−2), "powt-dziura" (x³−8)/(x²−4), "powt-asymptota" (x+1)/(x−3);
 *   sieczna – "pociag" s(t)=2t², "parabola" ½x²−x+3, "modul" |x|, "x2" x², "szescian" x³−4x+1;
 *   znak – "parabola-h" x²−6x+5, "kolejka" 2x³−3x²−12x+5, "x3" x³, "wymierna-g" (x²+9)/x, "odwrotnosc" 1/x,
 *   "powt" (x²+4)/x dla x > 0.
 *
 * Elementy (id → YAML `parts`):
 *   granica: "wykres", "punkt-graniczny", "punkt-ruchomy", "granica-lewa", "granica-prawa", "odczyt", "osie";
 *   sieczna: "wykres", "punkt-p", "punkt-q", "sieczna", "trojkat", "styczna", "odczyt", "osie";
 *   znak: "wykres", "punkt", "styczna", "pasek-znaku", "punkty-stacjonarne", "odczyt", "osie".
 * Stan (`params` / `state` / `controls`): tryb, f, h (granica i sieczna), x0 (sieczna; domyślnie z funkcji),
 *   x (znak), styczna, sieczna, kat, rownanie, przyblizenie, pa, pb, poziomy (granica; domyślnie true), wPunkcie,
 *   pasek (domyślnie true), ekstrema.
 */
import type { ReactNode, RefObject } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, FONT_DISPLAY, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import {
  MALEJE,
  Osie,
  ROSNIE,
  TLO,
  Wiersze,
  nw,
  odcinekWOknie,
  powiekszenie,
  prosta,
  sciezka,
  skala,
  uchwyt,
  wPrzedziale,
  type Okno,
  type Ramka,
  type Wiersz,
} from "./sieczna-do-stycznej-pochodna-wspolne";

const H = 460;

type Fn = {
  /** litera funkcji */
  n: string;
  /** prawa strona wzoru */
  wzor: string;
  f: (x: number) => number;
  /** pochodna (tryby sieczna i znak) */
  d?: (x: number) => number;
  okno: Okno;
  x0: number;
  /** punkty nieciągłości / spoza dziedziny */
  przerwy?: number[];
  /** miejsca zerowe pochodnej */
  zera?: number[];
  nx?: string;
  ny?: string;
  /** te same jednostki na obu osiach (kąt nachylenia widać bez zniekształcenia) */
  rowne?: boolean;
  jedn?: string;
  /** dziedzina: x > od */
  od?: number;
};

const FN: Record<string, Fn> = {
  /* ── granica ── */
  dziura: { n: "f", wzor: "(x² − 4)/(x − 2)", f: (x) => (x === 2 ? NaN : x + 2), okno: { xa: -1, xb: 5, ya: -1, yb: 7 }, x0: 2 },
  znak: { n: "g", wzor: "|x − 3|/(x − 3)", f: (x) => (x === 3 ? NaN : x < 3 ? -1 : 1), okno: { xa: 0, xb: 6, ya: -3, yb: 3 }, x0: 3 },
  skok: { n: "g", wzor: "|x − 3|/(x − 3) + 2x", f: (x) => (x === 3 ? NaN : (x < 3 ? -1 : 1) + 2 * x), okno: { xa: 0, xb: 6, ya: -1, yb: 13 }, x0: 3 },
  asymptota: { n: "h", wzor: "1/(x − 2)", f: (x) => (x === 2 ? NaN : 1 / (x - 2)), okno: { xa: -1, xb: 5, ya: -8, yb: 8 }, x0: 2 },
  asymptota2: { n: "k", wzor: "1/(x − 2)²", f: (x) => (x === 2 ? NaN : 1 / (x - 2) ** 2), okno: { xa: -1, xb: 5, ya: -2, yb: 14 }, x0: 2 },
  wymierna: { n: "f", wzor: "(x + 1)/(x − 2)", f: (x) => (x === 2 ? NaN : (x + 1) / (x - 2)), okno: { xa: -3, xb: 7, ya: -8, yb: 10 }, x0: 2 },
  "powt-dziura": { n: "f", wzor: "(x³ − 8)/(x² − 4)", f: (x) => (x === 2 || x === -2 ? NaN : (x * x + 2 * x + 4) / (x + 2)), okno: { xa: -1, xb: 5, ya: -1, yb: 7 }, x0: 2 },
  "powt-asymptota": { n: "g", wzor: "(x + 1)/(x − 3)", f: (x) => (x === 3 ? NaN : (x + 1) / (x - 3)), okno: { xa: -2, xb: 8, ya: -8, yb: 10 }, x0: 3 },
  /* ── sieczna ── */
  pociag: { n: "s", wzor: "2t²", f: (t) => 2 * t * t, d: (t) => 4 * t, okno: { xa: -0.4, xb: 3.4, ya: -2, yb: 20 }, x0: 1, nx: "t", ny: "s", jedn: "m/s" },
  parabola: { n: "f", wzor: "½x² − x + 3", f: (x) => 0.5 * x * x - x + 3, d: (x) => x - 1, okno: { xa: -2, xb: 6, ya: -1, yb: 8 }, x0: 2, rowne: true },
  modul: { n: "g", wzor: "|x|", f: (x) => Math.abs(x), d: (x) => (x < 0 ? -1 : x > 0 ? 1 : NaN), okno: { xa: -4, xb: 4, ya: -1, yb: 4 }, x0: 0, rowne: true },
  x2: { n: "f", wzor: "x²", f: (x) => x * x, d: (x) => 2 * x, okno: { xa: -3, xb: 5, ya: -3, yb: 12 }, x0: 2 },
  szescian: { n: "f", wzor: "x³ − 4x + 1", f: (x) => x ** 3 - 4 * x + 1, d: (x) => 3 * x * x - 4, okno: { xa: -3.5, xb: 3.5, ya: -8, yb: 10 }, x0: 2 },
  /* ── znak pochodnej ── */
  "parabola-h": { n: "h", wzor: "x² − 6x + 5", f: (x) => x * x - 6 * x + 5, d: (x) => 2 * x - 6, okno: { xa: -1, xb: 7, ya: -6, yb: 8 }, x0: 1, zera: [3] },
  kolejka: { n: "f", wzor: "2x³ − 3x² − 12x + 5", f: (x) => 2 * x ** 3 - 3 * x * x - 12 * x + 5, d: (x) => 6 * (x + 1) * (x - 2), okno: { xa: -3, xb: 4, ya: -20, yb: 18 }, x0: -2, zera: [-1, 2] },
  x3: { n: "p", wzor: "x³", f: (x) => x ** 3, d: (x) => 3 * x * x, okno: { xa: -2, xb: 2, ya: -6, yb: 6 }, x0: -1, zera: [0] },
  "wymierna-g": { n: "g", wzor: "(x² + 9)/x", f: (x) => (x === 0 ? NaN : (x * x + 9) / x), d: (x) => (x === 0 ? NaN : (x * x - 9) / (x * x)), okno: { xa: -9, xb: 9, ya: -18, yb: 18 }, x0: -5, zera: [-3, 3], przerwy: [0] },
  odwrotnosc: { n: "k", wzor: "1/x", f: (x) => (x === 0 ? NaN : 1 / x), d: (x) => (x === 0 ? NaN : -1 / (x * x)), okno: { xa: -4, xb: 4, ya: -4, yb: 4 }, x0: -1, zera: [], przerwy: [0] },
  powt: { n: "f", wzor: "(x² + 4)/x,  x > 0", f: (x) => (x <= 0 ? NaN : (x * x + 4) / x), d: (x) => (x <= 0 ? NaN : (x * x - 4) / (x * x)), okno: { xa: -0.6, xb: 8, ya: -1, yb: 12 }, x0: 1, zera: [2], przerwy: [0], od: 0 },
};

const DOMYSLNA: Record<string, string> = { granica: "dziura", sieczna: "pociag", znak: "kolejka" };

const bool = (v: unknown) => v === true || v === "true" || v === 1;
const num = (v: unknown): number | null => (v === null || v === undefined || v === "" || !Number.isFinite(Number(v)) ? null : Number(v));
const zaokr = (v: number, d = 6) => Math.round(v * 10 ** d) / 10 ** d;

type Ctx = {
  fn: Fn;
  o: Okno;
  r: Ramka;
  X: (x: number) => number;
  Y: (y: number) => number;
  invX: (px: number) => number;
  W: number;
  narrow: boolean;
  /** mnożnik drobnych podpisów (telefon) */
  fz: number;
  svgRef: RefObject<SVGSVGElement | null>;
  set: (k: string, v: number) => void;
  /** panel z rachunkiem */
  px: number;
  py: number;
  pw: number;
  fs: number;
  rowH: number;
  /** rysuje panel jako element „odczyt” */
  panel: (rows: Wiersz[]) => ReactNode;
};

export default function SiecznaDoStycznej() {
  const scene = useScene();
  const trybIn = String(useSceneValue("tryb", "sieczna"));
  const tryb = trybIn === "granica" || trybIn === "znak" ? trybIn : "sieczna";
  const fKey = String(useSceneValue("f", ""));
  const hIn = Number(useSceneValue("h", 1));
  const x0In = num(useSceneValue<unknown>("x0", null));
  const xIn = Number(useSceneValue("x", 0));
  const styczna = bool(useSceneValue<unknown>("styczna", false));
  const kat = bool(useSceneValue<unknown>("kat", false));
  const rownanie = bool(useSceneValue<unknown>("rownanie", false));
  const przyblizenie = bool(useSceneValue<unknown>("przyblizenie", false));
  const zSieczna = useSceneValue<unknown>("sieczna", true) !== false;
  const poziomy = useSceneValue<unknown>("poziomy", true) !== false;
  const pasek = useSceneValue<unknown>("pasek", true) !== false;
  const ekstrema = bool(useSceneValue<unknown>("ekstrema", false));
  const wPunkcie = num(useSceneValue<unknown>("wPunkcie", null));
  const pa = num(useSceneValue<unknown>("pa", null));
  const pb = num(useSceneValue<unknown>("pb", null));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 960);
  const narrow = W < 640;
  const fz = powiekszenie(size, W, H);
  const ruch = scene.motion > 0;
  const hOk = Number.isFinite(hIn) ? hIn : 1;
  const xOk = Number.isFinite(xIn) ? xIn : 0;
  const [hAbs, xT, x0T, hT] = useTween([Math.abs(hOk), xOk, x0In ?? 0, hOk], 9, ruch) as [number, number, number, number];

  const fn = FN[fKey] ?? FN[DOMYSLNA[tryb]!]!;
  const zPaskiem = tryb === "znak";
  const r: Ramka = {
    L: narrow ? 36 : 48,
    R: narrow ? W - 16 : W - 322,
    T: narrow ? 52 : 60,
    B: narrow ? (zPaskiem ? 224 : 270) : zPaskiem ? H - 96 : H - 36,
  };
  const o: Okno = { ...fn.okno };
  if (fn.rowne) {
    // stały zakres y, zakres x liczony z proporcji płótna (wokół środka okna)
    const sr = (o.xa + o.xb) / 2;
    const pol = ((o.yb - o.ya) * (r.R - r.L)) / (r.B - r.T) / 2;
    o.xa = sr - pol;
    o.xb = sr + pol;
  }
  const { X, Y, invX } = skala(o, r);
  const px = narrow ? 14 : W - 300;
  const pw = narrow ? W - 28 : 286;
  const py = narrow ? (zPaskiem ? 346 : 318) : 92;
  const fs = 17 * Math.min(fz, 1.12);
  const rowH = narrow ? (fz > 1.1 ? 27 : 25) : 30;
  const panel = (rows: Wiersz[]) => (
    <SvgPart id="odczyt" anchor={narrow ? [W - 24, py - 8] : [px + pw - 14, py - 34]}>
      <rect x={px - 6} y={py - 22} width={pw + 12} height={rows.length * rowH + 14} rx={10} fill="transparent" />
      <Wiersze rows={rows} x={px} y={py} w={pw} fs={fs} rowH={rowH} srodek={narrow} />
    </SvgPart>
  );
  const c: Ctx = { fn, o, r, X, Y, invX, W, narrow, fz, svgRef, set: (k, v) => scene.setValue(k, v), px, py, pw, fs, rowH, panel };
  const naglowek = `${fn.n}(${fn.nx ?? "x"}) = ${fn.wzor}`;
  const ay = Y(wPrzedziale(0, o.ya, o.yb));

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Wykres funkcji ${naglowek}`}>
      <defs>
        <clipPath id="sds-plot">
          <rect x={r.L} y={r.T} width={r.R - r.L} height={r.B - r.T} />
        </clipPath>
      </defs>
      <text x={16} y={32} fontSize={Math.min(21, (W - 32) / (naglowek.length * 0.66))} fontWeight={700} fill={P.text} fontFamily={FONT_DISPLAY} pointerEvents="none">
        {naglowek}
      </text>
      <SvgPart id="osie" anchor={[r.R - 18, ay - 30]}>
        <Osie o={o} r={r} nx={fn.nx} ny={fn.ny} fs={(narrow ? 13 : 14) * fz} maxX={narrow ? 6 : 9} maxY={narrow ? 5 : 7} />
        <rect x={r.L} y={ay - 8} width={r.R - r.L} height={16} fill="transparent" />
      </SvgPart>
      {tryb === "granica" && <Granica c={c} h={hOk === 0 ? 0 : Math.sign(hOk) * hAbs} hCel={hOk} poziomy={poziomy} wPunkcie={wPunkcie} />}
      {tryb === "sieczna" && (
        <Sieczna
          c={c}
          h={hT}
          hCel={hOk}
          x0={x0In === null ? fn.x0 : x0T}
          styczna={styczna}
          kat={kat}
          rownanie={rownanie}
          przyblizenie={przyblizenie}
          zSieczna={zSieczna}
          pa={pa}
          pb={pb}
        />
      )}
      {tryb === "znak" && <Znak c={c} x={wPrzedziale(xT, o.xa, o.xb)} xCel={xOk} pasek={pasek} ekstrema={ekstrema} rownanie={rownanie} />}
    </SvgStage>
  );
}

/* ───────────────────────── granica w punkcie ───────────────────────── */

function Granica({ c, h, hCel, poziomy, wPunkcie }: { c: Ctx; h: number; hCel: number; poziomy: boolean; wPunkcie: number | null }) {
  const { fn, o, r, X, Y, invX, narrow, fz, svgRef, set } = c;
  const x0 = fn.x0;
  const lim = (s: number) => {
    const v = fn.f(x0 + s * 1e-7);
    return Math.abs(v) > 1e5 ? Math.sign(v) * Infinity : zaokr(v, 5);
  };
  const gl = lim(-1);
  const gp = lim(1);
  const x = x0 + h;
  const y = h === 0 ? NaN : fn.f(x);
  const jest = Number.isFinite(y);
  const wOknie = jest && y >= o.ya && y <= o.yb;
  const gr = (g: number) => (Number.isFinite(g) ? liczba(g, 4) : g > 0 ? "+∞" : "−∞");
  const d = sciezka(fn.f, o, X, Y, [x0, ...(fn.przerwy ?? [])]);
  const ax = X(wPrzedziale(0, o.xa, o.xb));
  const ay = Y(wPrzedziale(0, o.ya, o.yb));
  const xs = liczba(x0);

  const rows: Wiersz[] = [];
  if (h === 0) {
    rows.push(
      wPunkcie !== null
        ? { t: `${fn.n}(${xs}) = ${liczba(wPunkcie)} – dopisane w samym punkcie`, c: P.muted }
        : { t: `x = ${xs}: wartość ${fn.n}(${xs}) nie istnieje`, c: P.muted },
    );
  } else {
    rows.push({ t: `x = ${liczba(x, 4)}  (${h < 0 ? `z lewej, x < ${xs}` : `z prawej, x > ${xs}`})`, c: P.x, b: true });
    rows.push({ t: `${fn.n}(x) = ${liczba(y, Math.abs(y) >= 100 ? 1 : 4)}`, c: P.y, b: true });
  }
  if (poziomy) {
    rows.push({ t: `x → ${xs}⁻:  ${fn.n}(x) → ${gr(gl)}`, c: h < 0 ? P.accent : P.text });
    rows.push({ t: `x → ${xs}⁺:  ${fn.n}(x) → ${gr(gp)}`, c: h > 0 ? P.accent : P.text });
    if (gl === gp) rows.push({ t: Number.isFinite(gl) ? `granica w punkcie ${xs} jest równa ${gr(gl)}` : `granica niewłaściwa w ${xs}: ${gr(gl)}`, c: P.accent, b: true });
    else {
      rows.push({ t: `${gr(gl)} ≠ ${gr(gp)}`, c: P.warn, b: true });
      rows.push({ t: `granica obustronna w ${xs} nie istnieje`, c: P.warn, b: true });
    }
  }

  const hMax = Math.min(x0 - o.xa, o.xb - x0) - 0.05;
  const ciagnij = uchwyt(svgRef, (pxv) => {
    let v = Math.round((invX(pxv) - x0) * 100) / 100;
    v = wPrzedziale(v, -hMax, hMax);
    if (v !== hCel) set("h", v);
  });
  const kreska = (g: number, lewa: boolean) => {
    const kol = (lewa ? h < 0 : h > 0) ? P.accent : P.muted;
    if (!Number.isFinite(g)) {
      const gx = X(x0) + (lewa ? -16 : 16);
      const gora = g > 0;
      const yy = gora ? r.T + 10 : r.B - 10;
      return (
        <g>
          <path d={`M${gx},${yy + (gora ? 30 : -30)} V${yy} m-6,${gora ? 9 : -9} l6,${gora ? -9 : 9} l6,${gora ? 9 : -9}`} fill="none" stroke={kol} strokeWidth={2.5} strokeLinecap="round" />
          <text x={gx + (lewa ? -10 : 10)} y={yy + (gora ? 16 : -6)} textAnchor={lewa ? "end" : "start"} fontSize={16 * Math.min(fz, 1.2)} fontWeight={700} fill={kol} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke">
            {gr(g)}
          </text>
          <rect x={gx - 14} y={gora ? r.T : r.B - 44} width={28} height={44} fill="transparent" />
        </g>
      );
    }
    if (g < o.ya || g > o.yb) return null;
    const xa = lewa ? r.L : X(x0);
    const xb = lewa ? X(x0) : r.R;
    return (
      <g>
        <line x1={xa} x2={xb} y1={Y(g)} y2={Y(g)} stroke={kol} strokeWidth={2} strokeDasharray="7 6" />
        <line x1={xa} x2={xb} y1={Y(g)} y2={Y(g)} stroke="transparent" strokeWidth={16} />
        <text x={lewa ? r.L + 6 : r.R - 6} y={Y(g) - 7} textAnchor={lewa ? "start" : "end"} fontSize={16 * Math.min(fz, 1.2)} fontWeight={700} fill={kol} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke" pointerEvents="none">
          {gr(g)}
        </text>
      </g>
    );
  };

  return (
    <>
      <SvgPart id="punkt-graniczny" anchor={[X(x0) + 24, r.B - 22]}>
        <line x1={X(x0)} x2={X(x0)} y1={r.T} y2={r.B} stroke={P.faint} strokeWidth={1.6} strokeDasharray="5 6" />
        <rect x={X(x0) - 7} y={r.T} width={14} height={r.B - r.T} fill="transparent" />
      </SvgPart>
      {poziomy && (
        <>
          <SvgPart id="granica-lewa" anchor={[r.L + 26, Number.isFinite(gl) ? Y(wPrzedziale(gl, o.ya, o.yb)) + 26 : r.B - 60]}>
            {kreska(gl, true)}
          </SvgPart>
          <SvgPart id="granica-prawa" anchor={[r.R - 26, Number.isFinite(gp) ? Y(wPrzedziale(gp, o.ya, o.yb)) + 26 : r.T + 60]}>
            {kreska(gp, false)}
          </SvgPart>
        </>
      )}
      <SvgPart id="wykres" anchor={[X(o.xa + (o.xb - o.xa) * 0.12), Y(wPrzedziale(fn.f(o.xa + (o.xb - o.xa) * 0.12), o.ya, o.yb)) - 26]}>
        <g clipPath="url(#sds-plot)">
          <path d={d} fill="none" stroke={P.text} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
          <path d={d} fill="none" stroke="transparent" strokeWidth={20} />
        </g>
        {[gl, gp]
          .filter((g, i) => Number.isFinite(g) && g >= o.ya && g <= o.yb && (i === 0 || g !== gl))
          .map((g) => (
            <circle key={g} cx={X(x0)} cy={Y(g)} r={6.5} fill={TLO} stroke={P.text} strokeWidth={2.5} />
          ))}
        {wPunkcie !== null && wPunkcie >= o.ya && wPunkcie <= o.yb && <circle cx={X(x0)} cy={Y(wPunkcie)} r={6} fill={P.text} stroke={TLO} strokeWidth={2} />}
      </SvgPart>
      <SvgPart id="punkt-ruchomy" anchor={[X(x) + 26, wOknie ? Y(y) + 26 : ay + 26]}>
        {h !== 0 && (
          <>
            <line x1={X(x)} x2={X(x)} y1={ay} y2={wOknie ? Y(y) : y > o.yb ? r.T : r.B} stroke={P.x} strokeWidth={2} strokeDasharray="4 5" />
            <circle cx={X(x)} cy={ay} r={5} fill={P.x} stroke={TLO} strokeWidth={1.5} />
            {wOknie && (
              <>
                <line x1={ax} x2={X(x)} y1={Y(y)} y2={Y(y)} stroke={P.y} strokeWidth={2} strokeDasharray="4 5" />
                <circle cx={ax} cy={Y(y)} r={5} fill={P.y} stroke={TLO} strokeWidth={1.5} />
                <circle cx={X(x)} cy={Y(y)} r={8} fill={P.accent} stroke={TLO} strokeWidth={2.5} />
              </>
            )}
            {jest && !wOknie && <path d={y > o.yb ? `M${X(x)},${r.T + 2} l-8,13 h16 Z` : `M${X(x)},${r.B - 2} l-8,-13 h16 Z`} fill={P.accent} />}
          </>
        )}
      </SvgPart>
      {h !== 0 && <circle cx={X(x)} cy={wOknie ? Y(y) : y > o.yb ? r.T + 10 : r.B - 10} r={narrow ? 26 : 22} fill="transparent" {...ciagnij} />}
      {c.panel(rows)}
    </>
  );
}

/* ───────────────────────── sieczna → styczna ───────────────────────── */

function Sieczna({
  c,
  h,
  hCel,
  x0,
  styczna,
  kat,
  rownanie,
  przyblizenie,
  zSieczna,
  pa,
  pb,
}: {
  c: Ctx;
  h: number;
  hCel: number;
  x0: number;
  styczna: boolean;
  kat: boolean;
  rownanie: boolean;
  przyblizenie: boolean;
  zSieczna: boolean;
  pa: number | null;
  pb: number | null;
}) {
  const { fn, o, r, X, Y, invX, narrow, svgRef, set } = c;
  const df = fn.d ?? (() => NaN);
  const y0 = fn.f(x0);
  const zero = Math.abs(h) < 1e-9;
  const xq = x0 + h;
  const yq = fn.f(xq);
  const il = zero ? NaN : (yq - y0) / h;
  const dl = zaokr(df(x0 - 1e-7), 5);
  const dp = zaokr(df(x0 + 1e-7), 5);
  const gladka = Math.abs(dl - dp) < 1e-4;
  const a = gladka ? zaokr((dl + dp) / 2, 5) : NaN;
  const d = sciezka(fn.f, o, X, Y, fn.przerwy ?? []);
  const v = fn.nx ?? "x";
  const xs = liczba(x0);
  const linia = (nach: number, kolor: string, szer: number, dash?: string) => {
    const [x1, y1, x2, y2] = odcinekWOknie(nach, x0, y0, o);
    return x2 > x1 ? <line x1={X(x1)} y1={Y(y1)} x2={X(x2)} y2={Y(y2)} stroke={kolor} strokeWidth={szer} strokeDasharray={dash} strokeLinecap="round" /> : null;
  };

  const rows: Wiersz[] = [];
  rows.push({ t: zero ? `P = (${xs}; ${liczba(y0)})` : `P = (${xs}; ${liczba(y0)}),  Q = (${liczba(xq)}; ${liczba(yq, 3)})` });
  if (!zSieczna) {
    // sama styczna (lekcja o równaniu stycznej) – bez ilorazu różnicowego
  } else if (zero) rows.push({ t: "h = 0: iloraz 0/0 – nie istnieje", c: P.warn, b: true });
  else {
    rows.push({ t: `h = ${liczba(h)},  przyrost ${fn.jedn ? "drogi" : "wartości"} ${liczba(yq - y0, 4)}`, c: P.muted });
    rows.push({ t: `${fn.jedn ? "v śr" : "iloraz"} = ${liczba(yq - y0, 4)} : ${nw(h)} = ${liczba(il, 4)}${fn.jedn ? ` ${fn.jedn}` : ""}`, b: true });
  }
  if (styczna) {
    if (gladka) {
      rows.push({ t: fn.jedn ? `v(${xs}) = ${fn.n}′(${xs}) = ${liczba(a)} ${fn.jedn}` : `${fn.n}′(${xs}) = ${liczba(a)} – nachylenie stycznej`, c: P.accent, b: true });
      if (kat && fn.rowne) {
        const st = ((a >= 0 ? Math.atan(a) : Math.PI + Math.atan(a)) * 180) / Math.PI;
        rows.push({ t: `tg α = ${liczba(a)},  α ${Math.abs(st - Math.round(st)) < 1e-6 ? "=" : "≈"} ${liczba(st, 1)}°`, c: P.accent });
      }
      if (rownanie) rows.push({ t: `styczna: ${prosta(a, y0 - a * x0)}`, c: P.accent, b: true });
      if (przyblizenie && !zero) {
        const ys = y0 + a * h;
        rows.push({ t: `w ${liczba(xq)}: wykres ${liczba(yq, 4)}, styczna ${liczba(ys, 4)}` });
        rows.push({ t: `różnica ${liczba(Math.abs(yq - ys), 4)}`, c: P.muted });
      }
    } else {
      rows.push({ t: `nachylenie z lewej ${liczba(dl)}, z prawej ${liczba(dp)}`, c: P.warn });
      rows.push({ t: `${fn.n}′(${xs}) nie istnieje – brak stycznej`, c: P.warn, b: true });
    }
  }
  if (pa !== null && pb !== null) rows.push({ t: `prosta przerywana: ${prosta(pa, pb)}`, c: P.muted });

  const hMaxL = Math.max(o.xa + 0.05 - x0, -2);
  const hMaxP = Math.min(o.xb - 0.05 - x0, 2);
  const ciagnij = uchwyt(svgRef, (pxv) => {
    const w = wPrzedziale(Math.round((invX(pxv) - x0) * 100) / 100, hMaxL, hMaxP);
    if (w !== hCel) set("h", w);
  });
  const dlugi = Math.abs(X(xq) - X(x0)) > 34;
  const wysoki = Math.abs(Y(yq) - Y(y0)) > 22;
  const th = a >= 0 ? Math.atan(a) : Math.PI + Math.atan(a);
  const RK = 34;
  const qy = wPrzedziale(Y(yq), r.T, r.B);

  return (
    <>
      {pa !== null && pb !== null && (
        <g clipPath="url(#sds-plot)" pointerEvents="none">
          <line x1={X(o.xa)} y1={Y(pa * o.xa + pb)} x2={X(o.xb)} y2={Y(pa * o.xb + pb)} stroke={P.dim} strokeWidth={2} strokeDasharray="3 7" />
        </g>
      )}
      <SvgPart id="wykres" anchor={[X(o.xa + (o.xb - o.xa) * 0.1) + 24, Y(wPrzedziale(fn.f(o.xa + (o.xb - o.xa) * 0.1), o.ya, o.yb)) + 4]}>
        <g clipPath="url(#sds-plot)">
          <path d={d} fill="none" stroke={P.text} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
          <path d={d} fill="none" stroke="transparent" strokeWidth={18} />
        </g>
      </SvgPart>
      <SvgPart id="trojkat" anchor={[X(xq) + (h >= 0 ? 30 : -30), (Y(y0) + qy) / 2]}>
        {!zero && zSieczna && (
          <g clipPath="url(#sds-plot)">
            <line x1={X(x0)} y1={Y(y0)} x2={X(xq)} y2={Y(y0)} stroke={P.x} strokeWidth={3} />
            <line x1={X(xq)} y1={Y(y0)} x2={X(xq)} y2={Y(yq)} stroke={P.y} strokeWidth={3} />
            {dlugi && (
              <text x={(X(x0) + X(xq)) / 2} y={Y(y0) + (yq >= y0 ? 19 : -8)} textAnchor="middle" fontSize={15} fontWeight={700} fill={P.x} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke" pointerEvents="none">
                h
              </text>
            )}
            {wysoki && dlugi && (
              <text x={X(xq) + (h >= 0 ? 8 : -8)} y={(Y(y0) + qy) / 2 + 5} textAnchor={h >= 0 ? "start" : "end"} fontSize={15} fontWeight={700} fill={P.y} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke" pointerEvents="none">
                {liczba(yq - y0, 2)}
              </text>
            )}
          </g>
        )}
      </SvgPart>
      <SvgPart id="sieczna" anchor={[(X(x0) + X(xq)) / 2 - 26, (Y(y0) + qy) / 2 - 26]}>
        {!zero && zSieczna && <g clipPath="url(#sds-plot)">{linia(il, P.muted, 2.5)}</g>}
      </SvgPart>
      <SvgPart id="styczna" anchor={[X(x0) - 30, Y(y0) - 30]}>
        {styczna && gladka && (
          <>
            <g clipPath="url(#sds-plot)">{linia(a, P.accent, 3)}</g>
            {kat && fn.rowne && Math.abs(a) > 1e-6 && (
              <g pointerEvents="none">
                <line x1={X(x0)} x2={X(x0) + 76} y1={Y(y0)} y2={Y(y0)} stroke={P.accent} strokeWidth={1.6} strokeDasharray="4 5" />
                <path d={`M${X(x0) + RK},${Y(y0)} A${RK} ${RK} 0 0 0 ${X(x0) + RK * Math.cos(th)},${Y(y0) - RK * Math.sin(th)}`} fill="none" stroke={P.accent} strokeWidth={2.5} />
                <text x={X(x0) + (RK + 16) * Math.cos(th / 2)} y={Y(y0) - (RK + 16) * Math.sin(th / 2) + 5} textAnchor="middle" fontSize={17} fontWeight={700} fill={P.accent} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke">
                  α
                </text>
              </g>
            )}
            {przyblizenie && !zero && <circle cx={X(xq)} cy={Y(y0 + a * h)} r={5} fill={P.accent} stroke={TLO} strokeWidth={1.5} clipPath="url(#sds-plot)" />}
          </>
        )}
      </SvgPart>
      <SvgPart id="punkt-p" anchor={[X(x0) - 28, Y(y0) + 28]}>
        <circle cx={X(x0)} cy={Y(y0)} r={7.5} fill={P.accent} stroke={TLO} strokeWidth={2.5} />
        <circle cx={X(x0)} cy={Y(y0)} r={16} fill="transparent" />
        <text x={X(x0) - 12} y={Y(y0) - 10} textAnchor="end" fontSize={17} fontWeight={700} fill={P.accent} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke" pointerEvents="none">
          P
        </text>
      </SvgPart>
      <SvgPart id="punkt-q" anchor={[X(xq) + 28, qy - 28]}>
        {!zero && Y(yq) >= r.T - 1 && Y(yq) <= r.B + 1 && (
          <>
            <circle cx={X(xq)} cy={Y(yq)} r={7.5} fill={P.text} stroke={TLO} strokeWidth={2.5} />
            <text x={X(xq) + (h >= 0 ? 12 : -12)} y={Y(yq) - 10} textAnchor={h >= 0 ? "start" : "end"} fontSize={17} fontWeight={700} fill={P.text} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke" pointerEvents="none">
              Q
            </text>
          </>
        )}
      </SvgPart>
      <circle cx={X(xq)} cy={qy} r={narrow ? 26 : 22} fill="transparent" {...ciagnij} />
      {c.panel(rows)}
    </>
  );
}

/* ───────────────────────── znak pochodnej, monotoniczność, ekstrema ───────────────────────── */

function Znak({ c, x, xCel, pasek, ekstrema, rownanie }: { c: Ctx; x: number; xCel: number; pasek: boolean; ekstrema: boolean; rownanie: boolean }) {
  const { fn, o, r, X, Y, invX, narrow, fz, svgRef, set } = c;
  const df = fn.d ?? (() => NaN);
  const od = Math.max(o.xa, fn.od ?? -Infinity);
  const zera = (fn.zera ?? []).filter((z) => z > od && z < o.xb);
  const przerwy = (fn.przerwy ?? []).filter((b) => b >= od && b < o.xb);
  const d = sciezka(fn.f, o, X, Y, fn.przerwy ?? [], od);
  const granice = [od, ...[...zera, ...przerwy].filter((g) => g > od).sort((u, w) => u - w), o.xb];
  const odcinki = granice.slice(0, -1).map((g, i) => ({ a: g, b: granice[i + 1]!, s: Math.sign(df((g + granice[i + 1]!) / 2)) }));
  const rodzaj = (z: number) => {
    const sl = Math.sign(df(z - 1e-4));
    const sp = Math.sign(df(z + 1e-4));
    return sl > 0 && sp < 0 ? "max" : sl < 0 && sp > 0 ? "min" : "brak";
  };
  const y = fn.f(x);
  const jest = Number.isFinite(y) && x > (fn.od ?? -Infinity) && !(fn.przerwy ?? []).some((b) => Math.abs(b - x) < 1e-9);
  const a = jest ? df(x) : NaN;
  const sgn = Math.abs(a) < 1e-6 ? 0 : Math.sign(a);
  const kolor = sgn > 0 ? ROSNIE : sgn < 0 ? MALEJE : P.text;
  const sy = r.B + (narrow ? 28 : 30);
  const fm = 14 * fz;
  const sh = 28;

  const rows: Wiersz[] = [];
  if (!jest) rows.push({ t: `x = ${liczba(x)} – poza dziedziną`, c: P.warn, b: true });
  else {
    rows.push({ t: `x = ${liczba(x)},  ${fn.n}(x) = ${liczba(y)}` });
    rows.push({
      t: `${fn.n}′(x) = ${liczba(a)} ${sgn > 0 ? "> 0 – funkcja rośnie" : sgn < 0 ? "< 0 – funkcja maleje" : "– styczna pozioma"}`,
      c: kolor,
      b: true,
    });
    if (rownanie) rows.push({ t: `styczna: ${prosta(a, y - a * x)}`, c: P.accent, b: true });
  }
  if (ekstrema)
    for (const z of zera) {
      const k = rodzaj(z);
      rows.push({
        t: k === "max" ? `x = ${liczba(z)}: + → −, maksimum ${liczba(fn.f(z))}` : k === "min" ? `x = ${liczba(z)}: − → +, minimum ${liczba(fn.f(z))}` : `x = ${liczba(z)}: znak bez zmiany – brak ekstremum`,
        c: k === "brak" ? P.warn : P.text,
      });
    }

  const ciagnij = uchwyt(svgRef, (pxv) => {
    const w = wPrzedziale(Math.round(invX(pxv) * 20) / 20, Math.ceil(o.xa * 20) / 20, Math.floor(o.xb * 20) / 20);
    if (w !== xCel) set("x", w);
  });
  // kawałek stycznej o stałej długości na ekranie
  const jx = (r.R - r.L) / (o.xb - o.xa);
  const jy = (r.B - r.T) / (o.yb - o.ya);
  const dl = Math.hypot(jx, a * jy) || 1;
  const pol = narrow ? 44 : 58;
  const tx = (jx / dl) * pol;
  const ty = ((a * jy) / dl) * pol;
  const wOknie = jest && y >= o.ya && y <= o.yb;

  return (
    <>
      <SvgPart id="wykres" anchor={[X(od + (o.xb - od) * 0.9), Y(wPrzedziale(fn.f(od + (o.xb - od) * 0.9), o.ya, o.yb)) + 30]}>
        <g clipPath="url(#sds-plot)">
          <path d={d} fill="none" stroke={P.text} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
          <path d={d} fill="none" stroke="transparent" strokeWidth={18} />
        </g>
      </SvgPart>
      <SvgPart id="pasek-znaku" anchor={[r.R - 20, sy - 14]}>
        <text x={r.L - 8} y={sy + sh / 2 + 6} textAnchor="end" fontSize={16} fontWeight={700} fill={P.text} fontFamily={FONT} pointerEvents="none">
          {fn.n}′
        </text>
        <rect x={X(od)} y={sy} width={r.R - X(od)} height={sh} rx={6} fill="transparent" stroke={P.faint} />
        {pasek ? (
          odcinki.map((s, i) => {
            const k = s.s > 0 ? ROSNIE : s.s < 0 ? MALEJE : P.muted;
            const w = X(s.b) - X(s.a) - 4;
            return (
              <g key={i} pointerEvents="none">
                <rect x={X(s.a) + 2} y={sy + 2} width={Math.max(0, w)} height={sh - 4} rx={5} fill={k} fillOpacity={0.2} stroke={k} strokeWidth={1.4} />
                <text x={(X(s.a) + X(s.b)) / 2} y={sy + sh / 2 + 6} textAnchor="middle" fontSize={17} fontWeight={700} fill={k} fontFamily={FONT}>
                  {s.s > 0 ? (w > 52 ? "+  ↗" : "+") : s.s < 0 ? (w > 52 ? "−  ↘" : "−") : "0"}
                </text>
              </g>
            );
          })
        ) : (
          <text x={(X(od) + r.R) / 2} y={sy + sh / 2 + 6} textAnchor="middle" fontSize={17} fontWeight={700} fill={P.muted} fontFamily={FONT} pointerEvents="none">
            znak {fn.n}′ ?
          </text>
        )}
        {przerwy.map((b) => (
          <g key={`p${b}`} pointerEvents="none">
            <line x1={X(b)} x2={X(b)} y1={r.T} y2={sy + sh} stroke={P.warn} strokeWidth={1.6} strokeDasharray="4 5" />
            <text x={X(b)} y={sy + sh + fm + 3} textAnchor={X(b) - r.L < 30 ? "start" : "middle"} fontSize={fm} fontWeight={700} fill={P.warn} fontFamily={FONT}>
              {X(b) - r.L < 30 ? `x > ${liczba(b)}` : `${liczba(b)} ∉ D`}
            </text>
          </g>
        ))}
      </SvgPart>
      <SvgPart id="punkty-stacjonarne" anchor={zera.length ? [X(zera[0]!) - 28, sy + sh + 4] : [r.L + 20, sy + sh + 4]}>
        {(pasek || ekstrema) &&
          zera.map((z) => {
            const k = rodzaj(z);
            const fz = fn.f(z);
            const widac = fz >= o.ya && fz <= o.yb;
            return (
              <g key={z}>
                <circle cx={X(z)} cy={sy + sh / 2} r={6} fill={P.text} stroke={TLO} strokeWidth={2} />
                <text x={X(z)} y={sy + sh + fm + 3} textAnchor="middle" fontSize={fm} fontWeight={700} fill={P.text} fontFamily={FONT} pointerEvents="none">
                  {liczba(z)}
                </text>
                {ekstrema && widac && (
                  <>
                    <circle cx={X(z)} cy={Y(fz)} r={6} fill={k === "brak" ? TLO : P.text} stroke={k === "brak" ? P.warn : TLO} strokeWidth={2.2} />
                    <text x={X(z)} y={Y(fz) + (k === "min" ? 24 : -13)} textAnchor="middle" fontSize={15 * Math.min(fz, 1.2)} fontWeight={700} fill={k === "brak" ? P.warn : P.text} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke" pointerEvents="none">
                      {k === "brak" ? "brak ekstremum" : `${k} ${liczba(fz)}`}
                    </text>
                  </>
                )}
              </g>
            );
          })}
      </SvgPart>
      <SvgPart id="styczna" anchor={[X(x) + 30, wOknie ? Y(y) - 30 : r.T + 30]}>
        {wOknie &&
          (rownanie ? (
            <g clipPath="url(#sds-plot)">
              {(() => {
                const [x1, y1, x2, y2] = odcinekWOknie(a, x, y, o);
                return <line x1={X(x1)} y1={Y(y1)} x2={X(x2)} y2={Y(y2)} stroke={P.accent} strokeWidth={3} strokeLinecap="round" />;
              })()}
            </g>
          ) : (
            <g clipPath="url(#sds-plot)">
              <line x1={X(x) - tx} y1={Y(y) + ty} x2={X(x) + tx} y2={Y(y) - ty} stroke={kolor} strokeWidth={4} strokeLinecap="round" />
              <line x1={X(x) - tx} y1={Y(y) + ty} x2={X(x) + tx} y2={Y(y) - ty} stroke="transparent" strokeWidth={18} />
            </g>
          ))}
      </SvgPart>
      <SvgPart id="punkt" anchor={[X(x) - 28, wOknie ? Y(y) + 28 : r.B - 28]}>
        <line x1={X(x)} x2={X(x)} y1={wOknie ? Y(y) : r.T} y2={sy + sh} stroke={P.x} strokeWidth={1.6} strokeDasharray="4 5" />
        {wOknie && <circle cx={X(x)} cy={Y(y)} r={7.5} fill={kolor} stroke={TLO} strokeWidth={2.5} />}
        <path d={`M${X(x)},${sy - 2} l-6,-9 h12 Z`} fill={P.x} />
      </SvgPart>
      <circle cx={X(x)} cy={wOknie ? Y(y) : (r.T + r.B) / 2} r={narrow ? 26 : 22} fill="transparent" {...ciagnij} />
      {c.panel(rows)}
    </>
  );
}
