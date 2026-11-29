/**
 * Pojemność i litry (SVG, rzut ukośny – bez three.js) – matematyka kl. VIII, objętość graniastosłupów.
 *
 * Trzy widoki (`widok`):
 *  - "litr": sześcian o krawędzi 1 dm = 10 cm układany z kostek 1 cm³: kostka → rząd 10 kostek → warstwa
 *    10 · 10 = 100 → 10 warstw = 1000 cm³ = 1 dm³. „Woda” wypełnia ten sam sześcian: 1 dm³ = 1 l.
 *    Skala "dm": ten sam obraz w 10 razy większych jednostkach – kostka 1 dm³ = 1 l, sześcian 1 m³ = 1000 l.
 *  - "akwarium": prostopadłościenne akwarium a × b × c (cm); wlewamy `litry` wody. Dno w kratkę decymetrową:
 *    każda warstwa „litrowych kostek” ma a·b/100 litrów i podnosi wodę o 1 dm. Poziom wody H = V : P_p,
 *    wolne miejsce do rantu c − H.
 *  - "basen": basen z pochyłym dnem jako LEŻĄCY graniastosłup prosty. Podstawa = trapez prostokątny (ściana
 *    boczna) o równoległych bokach h1, h2 (głębokości) i wysokości dl (długość basenu). Trapez „przesuwa się”
 *    w poprzek basenu o `wysun` metrów i zostawia za sobą wodę: V = P_p · H, H = szerokość basenu.
 *    Głębokość jest rysowana `pion` razy większa niż w skali (napis w rysunku).
 * Kolory: kostki objętości – fiolet, woda i pole podstawy – błękit, wysokość / wynik – akcent.
 * Wszystkie liczby liczone z wymiarów.
 *
 * Elementy (id → YAML `parts`):
 *   litr:     "kostka" (kostki), "decymetr" (sześcian 1 dm³ / 1 m³ z wymiarami), "woda", "obliczenia"
 *   akwarium: "dno" (P_p w kratkę dm²), "woda", "wolne" (miejsce do rantu), "wymiary", "obliczenia"
 *   basen:    "podstawa" (trapez P_p), "szerokosc" (H), "woda", "obliczenia"
 *
 * Stan (`params` / `state` / `controls`):
 *   widok   – "litr" (domyślnie) | "akwarium" | "basen"
 *   etap    – litr: 1 kostka | 2 rząd | 3 warstwa | 4 warstwy (domyślnie 4);
 *             akwarium i basen: ile wierszy rachunku pokazać (0–4, domyślnie 4)
 *   wynik   – false: ostatni wiersz rachunku kończy się „?” (pytanie w powtórce); w widoku „litr” zostaje sam ten wiersz
 *   litr:     warstwy (1–10, przy etap 4), skala ("cm" | "dm"), woda (bool – sześcian pełen wody)
 *   akwarium: a, b, c (cm; domyślnie 80, 40, 50), litry (0 – pojemność), kratka (bool – siatka decymetrowa)
 *   basen:    dl, szer, h1, h2 (m; domyślnie 25, 10, 1,2, 2,4), wysun (0 – szer, m), pion (powiększenie głębokości, 4)
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { fmt, useTween } from "./wspolne-2d";

type V3 = [number, number, number];
type P2 = [number, number];

const C_KOSTKA = P.y; // kostki objętości (cm³, dm³)
const C_WODA = P.x; // woda i pole podstawy
const C_WYNIK = P.accent; // wysokość, wynik – to, na co teraz patrzymy

/** Rzut ukośny: głębokość z idzie w prawo i w górę, skrócona o połowę (kąt 35°). */
const KX = 0.41;
const KY = 0.29;

const num = (v: unknown, d: number) => {
  const x = typeof v === "number" ? v : Number(v);
  return Number.isFinite(x) ? x : d;
};
const bool = (v: unknown, d: boolean) => (v === undefined || v === null ? d : v === true || v === "true" || v === 1);
const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));
const pts2 = (ps: P2[]) => ps.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
/** Liczba całkowita z odstępami (450 000), ułamek z przecinkiem. */
const ile = (v: number) => (Math.abs(v - Math.round(v)) < 1e-6 ? fmt(Math.round(v)) : liczba(v, 3));
const szer = (s: string, size: number) => s.replace(/_/g, "").length * size * 0.56;

interface Region {
  x: number;
  y: number;
  w: number;
  h: number;
}
interface Marg {
  l: number;
  r: number;
  t: number;
  b: number;
}
type Rz = (p: V3) => P2;

const q0 = (p: V3): P2 => [p[0] + p[2] * KX, -(p[1] + p[2] * KY)];

/** Rzut dopasowany do regionu (z marginesami na podpisy). */
function dopasuj(pts: V3[], reg: Region, m: Marg): Rz {
  let x0 = Infinity;
  let x1 = -Infinity;
  let y0 = Infinity;
  let y1 = -Infinity;
  for (const p of pts) {
    const [x, y] = q0(p);
    x0 = Math.min(x0, x);
    x1 = Math.max(x1, x);
    y0 = Math.min(y0, y);
    y1 = Math.max(y1, y);
  }
  const w = Math.max(1e-6, x1 - x0);
  const h = Math.max(1e-6, y1 - y0);
  const s = Math.max(0.01, Math.min((reg.w - m.l - m.r) / w, (reg.h - m.t - m.b) / h));
  const ox = reg.x + m.l + (reg.w - m.l - m.r - s * w) / 2 - s * x0;
  const oy = reg.y + m.t + (reg.h - m.t - m.b - s * h) / 2 - s * y0;
  return (p: V3) => {
    const [x, y] = q0(p);
    return [ox + s * x, oy + s * y];
  };
}

/** Napis z obwódką; „P_p”, „H_w” → indeks dolny. */
function Napis({
  x,
  y,
  children,
  size = 15,
  fill = P.text,
  anchor = "middle",
  weight = 600,
}: {
  x: number;
  y: number;
  children: string;
  size?: number;
  fill?: string;
  anchor?: "start" | "middle" | "end";
  weight?: number;
}) {
  const parts: ReactNode[] = [];
  const re = /_([a-zA-Z0-9])/g;
  let last = 0;
  let sub = false;
  let i = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(children))) {
    parts.push(
      <tspan key={i++} dy={sub ? "-0.28em" : undefined}>
        {children.slice(last, m.index)}
      </tspan>,
      <tspan key={i++} dy="0.38em" fontSize="0.74em">
        {m[1]}
      </tspan>,
    );
    sub = true;
    last = m.index + 2;
  }
  parts.push(
    <tspan key={i++} dy={sub ? "-0.28em" : undefined}>
      {children.slice(last) || "​"}
    </tspan>,
  );
  return (
    <text
      x={x}
      y={y}
      dy="0.35em"
      textAnchor={anchor}
      fontSize={size}
      fontWeight={weight}
      fill={fill}
      fontFamily={FONT}
      stroke="#0d0b22"
      strokeWidth={4}
      strokeLinejoin="round"
      paintOrder="stroke"
      pointerEvents="none"
    >
      {parts}
    </text>
  );
}

/** Krawędzie prostopadłościanu: niewidoczne (przy tylnym dolnym lewym narożniku) przerywane. */
function Krawedzie({ rz, a, b, tyl, op = 0.85 }: { rz: Rz; a: V3; b: V3; tyl: boolean; op?: number }) {
  const c = (i: number, j: number, k: number): V3 => [i ? b[0] : a[0], j ? b[1] : a[1], k ? b[2] : a[2]];
  const e: [V3, V3, boolean][] = [];
  for (const j of [0, 1])
    for (const k of [0, 1]) e.push([c(0, j, k), c(1, j, k), j === 0 && k === 1]);
  for (const i of [0, 1])
    for (const k of [0, 1]) e.push([c(i, 0, k), c(i, 1, k), i === 0 && k === 1]);
  for (const i of [0, 1])
    for (const j of [0, 1]) e.push([c(i, j, 0), c(i, j, 1), i === 0 && j === 0]);
  return (
    <g pointerEvents="none">
      {e
        .filter(([, , h]) => h === tyl)
        .map(([p, q], n) => {
          const P1 = rz(p);
          const Q1 = rz(q);
          return (
            <line
              key={n}
              x1={P1[0]}
              y1={P1[1]}
              x2={Q1[0]}
              y2={Q1[1]}
              stroke={P.text}
              strokeOpacity={(tyl ? 0.4 : 1) * op}
              strokeWidth={tyl ? 1.2 : 1.7}
              strokeDasharray={tyl ? "5 5" : undefined}
              strokeLinecap="round"
            />
          );
        })}
    </g>
  );
}

/** Widoczne ściany prostopadłościanu (przód, prawa, góra) z opcjonalną kratką co `krok`. */
function Pudlo({
  rz,
  a,
  b,
  kolor,
  op = [0.32, 0.2, 0.42],
  krok = 0,
  siatka = P.text,
  siatkaOp = 0.45,
}: {
  rz: Rz;
  a: V3;
  b: V3;
  kolor: string;
  op?: [number, number, number];
  krok?: number;
  siatka?: string;
  siatkaOp?: number;
}) {
  const [x0, y0, z0] = a;
  const [x1, y1, z1] = b;
  if (x1 - x0 < 1e-6 || y1 - y0 < 1e-6 || z1 - z0 < 1e-6) return null;
  const przod: V3[] = [
    [x0, y0, z0],
    [x1, y0, z0],
    [x1, y1, z0],
    [x0, y1, z0],
  ];
  const prawa: V3[] = [
    [x1, y0, z0],
    [x1, y0, z1],
    [x1, y1, z1],
    [x1, y1, z0],
  ];
  const gora: V3[] = [
    [x0, y1, z0],
    [x1, y1, z0],
    [x1, y1, z1],
    [x0, y1, z1],
  ];
  const linie: [V3, V3][] = [];
  if (krok > 0) {
    for (let i = 1; x0 + i * krok < x1 - 1e-6; i++) {
      const x = x0 + i * krok;
      linie.push([[x, y0, z0], [x, y1, z0]], [[x, y1, z0], [x, y1, z1]]);
    }
    for (let i = 1; y0 + i * krok < y1 - 1e-6; i++) {
      const y = y0 + i * krok;
      linie.push([[x0, y, z0], [x1, y, z0]], [[x1, y, z0], [x1, y, z1]]);
    }
    for (let i = 1; z0 + i * krok < z1 - 1e-6; i++) {
      const z = z0 + i * krok;
      linie.push([[x0, y1, z], [x1, y1, z]], [[x1, y0, z], [x1, y1, z]]);
    }
  }
  const sciana = (f: V3[], o: number) => (
    <polygon points={pts2(f.map(rz))} fill={kolor} fillOpacity={o} stroke={kolor} strokeOpacity={0.9} strokeWidth={1.4} strokeLinejoin="round" />
  );
  return (
    <g>
      {sciana(prawa, op[1])}
      {sciana(gora, op[2])}
      {sciana(przod, op[0])}
      <g pointerEvents="none">
        {linie.map(([p, q], i) => {
          const P1 = rz(p);
          const Q1 = rz(q);
          return <line key={i} x1={P1[0]} y1={P1[1]} x2={Q1[0]} y2={Q1[1]} stroke={siatka} strokeOpacity={siatkaOp} strokeWidth={1} />;
        })}
      </g>
    </g>
  );
}

/** Pionowa miarka z kreskami na końcach i podpisem z lewej. */
function Miarka({ p, q, kolor, label, size, dash }: { p: P2; q: P2; kolor: string; label: string; size: number; dash?: boolean }) {
  return (
    <g pointerEvents="none">
      <line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={kolor} strokeWidth={2.2} strokeDasharray={dash ? "4 4" : undefined} />
      <line x1={p[0] - 5} y1={p[1]} x2={p[0] + 5} y2={p[1]} stroke={kolor} strokeWidth={2.2} />
      <line x1={q[0] - 5} y1={q[1]} x2={q[0] + 5} y2={q[1]} stroke={kolor} strokeWidth={2.2} />
      {label && (
        <Napis x={p[0] - 9} y={(p[1] + q[1]) / 2} size={size} fill={kolor} anchor="end" weight={700}>
          {label}
        </Napis>
      )}
    </g>
  );
}

/** Wiersz rachunku: lewa strona i wynik; przy pytaniu wynik zamienia się na „?”. */
interface Wiersz {
  l: string;
  r?: string;
}
const zapis = (w: Wiersz, pytanie: boolean) => {
  const r = pytanie ? "?" : w.r;
  if (r === undefined) return w.l;
  return w.l ? `${w.l} = ${r}` : `= ${r}`;
};

export default function PojemnoscILitry() {
  const scene = useScene();
  const widokRaw = String(useSceneValue<unknown>("widok", "litr"));
  const widok = widokRaw === "akwarium" || widokRaw === "basen" ? widokRaw : "litr";
  const etap = Math.round(num(useSceneValue<unknown>("etap", 4), 4));
  const wynik = bool(useSceneValue<unknown>("wynik", true), true);
  /* litr */
  const warstwyT = clamp(Math.round(num(useSceneValue<unknown>("warstwy", 10), 10)), 1, 10);
  const dm = String(useSceneValue<unknown>("skala", "cm")) === "dm";
  const woda = bool(useSceneValue<unknown>("woda", false), false);
  /* akwarium */
  const aA = clamp(num(useSceneValue<unknown>("a", 80), 80), 10, 1000);
  const bA = clamp(num(useSceneValue<unknown>("b", 40), 40), 10, 1000);
  const cA = clamp(num(useSceneValue<unknown>("c", 50), 50), 10, 1000);
  const pojemnosc = (aA * bA * cA) / 1000;
  const litryT = clamp(num(useSceneValue<unknown>("litry", 96), 96), 0, pojemnosc);
  const kratka = bool(useSceneValue<unknown>("kratka", true), true);
  /* basen */
  const dl = clamp(num(useSceneValue<unknown>("dl", 25), 25), 1, 200);
  const szerB = clamp(num(useSceneValue<unknown>("szer", 10), 10), 1, 200);
  const h1 = clamp(num(useSceneValue<unknown>("h1", 1.2), 1.2), 0.1, 20);
  const h2 = clamp(num(useSceneValue<unknown>("h2", 2.4), 2.4), 0.1, 20);
  const wysunT = clamp(num(useSceneValue<unknown>("wysun", szerB), szerB), 0, szerB);
  const pion = clamp(num(useSceneValue<unknown>("pion", 4), 4), 1, 20);

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const VH = size.w && size.w < 440 ? 400 : 440;
  const W = viewWidth(size, VH, 320, 900);
  const side = W >= 700;
  const fs = side ? 16 : 14;
  const ls = side ? 15 : 14; // podpisy w rysunku

  const tw = useTween([warstwyT, woda ? 10 : 0, litryT, wysunT], 6, scene.motion > 0);

  /* ── rachunek ── */
  let tytul = "";
  let wiersze: Wiersz[] = [];
  let pytanieTylko = false;
  if (widok === "litr") {
    const u = dm ? "dm" : "cm";
    const U = dm ? "m" : "dm";
    const poj = dm ? "l" : "ml";
    tytul = dm ? "Kostki 1 dm³ w sześcianie 1 m³" : "Kostki 1 cm³ w sześcianie 1 dm³";
    if (woda) {
      wiersze = [
        { l: "10 · 10 · 10", r: `1000 kostek po 1 ${u}³` },
        dm ? { l: "1 m³", r: "1000 dm³ = 1000 l" } : { l: "1 l = 1 dm³", r: "1000 cm³ = 1000 ml" },
      ];
    } else if (etap <= 1) {
      wiersze = [{ l: `1 kostka: 1 ${u} · 1 ${u} · 1 ${u}` }, { l: "", r: `1 ${u}³ = 1 ${poj}` }];
    } else if (etap === 2) {
      wiersze = [{ l: "rząd: 10 kostek", r: `10 ${u}³ = 10 ${poj}` }];
    } else if (etap === 3) {
      wiersze = [{ l: "warstwa: 10 · 10", r: "100 kostek" }, { l: "", r: `100 ${u}³ = 100 ${poj}` }];
    } else {
      const n = 100 * warstwyT;
      wiersze = [{ l: `10 · 10 · ${warstwyT}`, r: `${fmt(n)} kostek` }];
      wiersze.push(warstwyT === 10 ? { l: `1000 ${u}³`, r: `1 ${U}³` } : { l: "", r: `${fmt(n)} ${u}³ = ${fmt(n)} ${poj}` });
    }
    pytanieTylko = !wynik;
  } else if (widok === "akwarium") {
    const Pp = (aA * bA) / 100; // dm²
    const Hdm = litryT / Pp;
    tytul = `Akwarium ${liczba(aA)} cm × ${liczba(bA)} cm × ${liczba(cA)} cm`;
    wiersze = [
      { l: `P_p = ${liczba(aA / 10)} dm · ${liczba(bA / 10)} dm`, r: `${liczba(Pp)} dm²` },
      { l: `V = ${liczba(litryT)} l`, r: `${liczba(litryT)} dm³` },
      { l: `H = ${liczba(litryT)} : ${liczba(Pp)}`, r: `${liczba(Hdm, 3)} dm = ${liczba(Hdm * 10)} cm` },
      { l: `wolne: ${liczba(cA)} − ${liczba(Hdm * 10)}`, r: `${liczba(cA - Hdm * 10)} cm` },
    ].slice(0, clamp(etap, 0, 4));
  } else {
    const Pp = ((h1 + h2) * dl) / 2;
    const V = Pp * wysunT;
    tytul = `Basen ${liczba(dl)} m × ${liczba(szerB)} m`;
    wiersze = [
      { l: `P_p = (${liczba(h1)} + ${liczba(h2)}) · ${liczba(dl)} : 2`, r: `${liczba(Pp)} m²` },
      { l: "H", r: `${liczba(wysunT)} m` },
      { l: `V = P_p · H = ${liczba(Pp)} · ${liczba(wysunT)}`, r: `${liczba(V)} m³` },
      { l: `${liczba(V)} m³`, r: `${ile(V * 1000)} l` },
    ].slice(0, clamp(etap, 0, 4));
  }
  let linie = wiersze.map((w, i) => zapis(w, !wynik && i === wiersze.length - 1));
  if (pytanieTylko && linie.length) linie = [linie[linie.length - 1]!];
  if (tytul) linie = [tytul, ...linie];

  /* ── układ ── */
  const lineH = side ? 28 : 22;
  const panelH = side ? 0 : linie.length * lineH + 10;
  const reg: Region = side ? { x: 8, y: 8, w: W * 0.58 - 16, h: VH - 16 } : { x: 6, y: 6, w: W - 12, h: VH - panelH - 10 };
  const panelX = side ? W * 0.6 : 14;
  const linesY = side ? VH / 2 - ((linie.length - 1) * lineH) / 2 : VH - panelH + 10;

  const warstwy: ReactNode[] = [];
  let opis = "";

  if (widok === "litr") {
    /* ═══════════ litr: kostki w sześcianie 1 dm³ ═══════════ */
    const N = 10;
    const u = dm ? "dm" : "cm";
    const U = dm ? "m" : "dm";
    opis = dm ? "Sześcian 1 m³ z kostek 1 dm³" : "Sześcian 1 dm³ z kostek 1 cm³";
    const rz = dopasuj(
      [
        [0, 0, 0],
        [N, N, N],
        [N, 0, N],
        [0, N, 0],
      ],
      reg,
      { l: 62, r: 54, t: 14, b: 30 },
    );
    const lvl = tw[1]!;
    const wT = tw[0]!;
    const blok: V3 = etap <= 1 ? [1, 1, 1] : etap === 2 ? [N, 1, 1] : etap === 3 ? [N, 1, N] : [N, wT, N];
    warstwy.push(
      <g key="tyl">
        <Krawedzie rz={rz} a={[0, 0, 0]} b={[N, N, N]} tyl op={0.8} />
      </g>,
    );
    if (!woda || lvl < N - 1e-3)
      warstwy.push(
        <SvgPart key="kostka" id="kostka" anchor={rz([blok[0] * 0.5, blok[1], blok[2] * 0.5])}>
          <Pudlo rz={rz} a={[0, 0, 0]} b={blok} kolor={C_KOSTKA} op={[0.3, 0.2, 0.42]} krok={1} siatka={P.text} siatkaOp={0.42} />
        </SvgPart>,
      );
    if (woda)
      warstwy.push(
        <SvgPart key="woda" id="woda" anchor={rz([N * 0.5, Math.max(lvl, 0.5) * 0.6, 0])}>
          <Pudlo rz={rz} a={[0, 0, 0]} b={[N, lvl, N]} kolor={C_WODA} op={[0.42, 0.28, 0.5]} />
        </SvgPart>,
      );
    const lewy = rz([0, N / 2, 0]);
    const dol = rz([N / 2, 0, 0]);
    const glab = rz([N, 0, N / 2]);
    warstwy.push(
      <SvgPart key="dm" id="decymetr" anchor={rz([N, N, N])}>
        <Krawedzie rz={rz} a={[0, 0, 0]} b={[N, N, N]} tyl={false} op={0.75} />
        <Napis x={dol[0]} y={dol[1] + 18} size={ls} fill={P.text}>
          {`10 ${u} = 1 ${U}`}
        </Napis>
        <Napis x={lewy[0] - 10} y={lewy[1]} size={ls} fill={P.muted} anchor="end">
          {`10 ${u}`}
        </Napis>
        <Napis x={glab[0] + 12} y={glab[1] + 6} size={ls} fill={P.muted} anchor="start">
          {`10 ${u}`}
        </Napis>
      </SvgPart>,
    );
    if (!woda && etap <= 2) {
      const r0 = rz([blok[0], blok[1], 0]);
      warstwy.push(
        <g key="pod">
          <Napis x={r0[0] + 8} y={r0[1] - 14} size={ls} fill={C_WYNIK} anchor="start" weight={700}>
            {etap <= 1 ? `1 ${u}³` : `10 ${u}³`}
          </Napis>
        </g>,
      );
    }
  } else if (widok === "akwarium") {
    /* ═══════════ akwarium: poziom wody z litrów ═══════════ */
    opis = `Akwarium ${liczba(aA)} × ${liczba(bA)} × ${liczba(cA)} cm, ${liczba(litryT)} l wody`;
    const rz = dopasuj(
      [
        [0, 0, 0],
        [aA, cA, bA],
        [aA, 0, bA],
        [0, cA, 0],
      ],
      reg,
      { l: 70, r: 92, t: 14, b: 30 },
    );
    const Pp = (aA * bA) / 100;
    const hw = clamp(((tw[2]! / Pp) * 10), 0, cA); // cm
    const hwT = (litryT / Pp) * 10;
    warstwy.push(
      <g key="tyl">
        <Krawedzie rz={rz} a={[0, 0, 0]} b={[aA, cA, bA]} tyl />
      </g>,
    );
    /* dno w kratkę decymetrową */
    const dno: V3[] = [
      [0, 0, 0],
      [aA, 0, 0],
      [aA, 0, bA],
      [0, 0, bA],
    ];
    const kr: [V3, V3][] = [];
    if (kratka) {
      for (let x = 10; x < aA - 1e-6; x += 10) kr.push([[x, 0, 0], [x, 0, bA]]);
      for (let z = 10; z < bA - 1e-6; z += 10) kr.push([[0, 0, z], [aA, 0, z]]);
    }
    warstwy.push(
      <SvgPart key="dno" id="dno" anchor={rz([aA * 0.3, 0, bA * 0.5])}>
        <polygon points={pts2(dno.map(rz))} fill={C_WODA} fillOpacity={0.14} stroke={C_WODA} strokeWidth={1.8} strokeLinejoin="round" />
        {kr.map(([p, q], i) => {
          const P1 = rz(p);
          const Q1 = rz(q);
          return <line key={i} x1={P1[0]} y1={P1[1]} x2={Q1[0]} y2={Q1[1]} stroke={C_WODA} strokeOpacity={0.6} strokeWidth={1} />;
        })}
      </SvgPart>,
    );
    if (hw > 0.05)
      warstwy.push(
        <SvgPart key="woda" id="woda" anchor={rz([aA * 0.55, hw * 0.5, 0])}>
          <Pudlo rz={rz} a={[0, 0, 0]} b={[aA, hw, bA]} kolor={C_WODA} op={[0.3, 0.2, 0.36]} krok={kratka ? 10 : 0} siatka={C_KOSTKA} siatkaOp={0.75} />
        </SvgPart>,
      );
    warstwy.push(
      <g key="przod">
        <Krawedzie rz={rz} a={[0, 0, 0]} b={[aA, cA, bA]} tyl={false} />
      </g>,
    );
    /* wymiary */
    const dol = rz([aA / 2, 0, 0]);
    const glab = rz([aA, 0, bA / 2]);
    const wys = rz([aA, cA / 2, bA]);
    warstwy.push(
      <SvgPart key="wym" id="wymiary" anchor={rz([aA, cA, bA])}>
        <Napis x={dol[0]} y={dol[1] + 18} size={ls}>
          {`${liczba(aA)} cm = ${liczba(aA / 10)} dm`}
        </Napis>
        <Napis x={glab[0] + 12} y={glab[1] + 8} size={ls} anchor="start">
          {`${liczba(bA)} cm`}
        </Napis>
        <Napis x={wys[0] + 10} y={wys[1]} size={ls} anchor="start">
          {`${liczba(cA)} cm`}
        </Napis>
      </SvgPart>,
    );
    /* miarki: woda i wolne miejsce (wynik dopiero od etapu 3 / 4) */
    const x0 = rz([0, 0, 0])[0] - 14;
    const y0 = rz([0, 0, 0])[1];
    const yw = rz([0, hw, 0])[1];
    const yc = rz([0, cA, 0])[1];
    const pokazH = etap >= 3;
    const pokazWolne = etap >= 4;
    const etH = !pokazH ? "" : !wynik && etap === 3 ? "?" : `${liczba(hwT)} cm`;
    const etW = !pokazWolne ? "" : !wynik && etap === 4 ? "?" : `${liczba(cA - hwT)} cm`;
    if (hw > 0.05)
      warstwy.push(
        <g key="mH">
          <Miarka p={[x0, y0]} q={[x0, yw]} kolor={C_WYNIK} label={etH} size={ls} />
        </g>,
      );
    if (pokazWolne && cA - hw > 0.05)
      warstwy.push(
        <SvgPart key="wolne" id="wolne" anchor={[x0, (yw + yc) / 2]}>
          <Miarka p={[x0, yw]} q={[x0, yc]} kolor={P.muted} label={etW} size={ls} dash />
        </SvgPart>,
      );
  } else {
    /* ═══════════ basen: leżący graniastosłup o podstawie trapezu ═══════════ */
    opis = `Basen ${liczba(dl)} × ${liczba(szerB)} m, głębokość od ${liczba(h1)} do ${liczba(h2)} m`;
    const yL = -h2 * pion; // głęboki koniec (x = 0)
    const yR = -h1 * pion; // płytki koniec (x = dl)
    const trap = (z: number): V3[] => [
      [0, 0, z],
      [dl, 0, z],
      [dl, yR, z],
      [0, yL, z],
    ];
    const rz = dopasuj([...trap(0), ...trap(szerB)], reg, { l: 58, r: 74, t: 14, b: pion > 1 ? 30 : 12 });
    const w = tw[3]!;
    const line = (p: V3, q: V3, hidden: boolean, k: string) => {
      const P1 = rz(p);
      const Q1 = rz(q);
      return (
        <line
          key={k}
          x1={P1[0]}
          y1={P1[1]}
          x2={Q1[0]}
          y2={Q1[1]}
          stroke={P.text}
          strokeOpacity={hidden ? 0.36 : 0.85}
          strokeWidth={hidden ? 1.2 : 1.7}
          strokeDasharray={hidden ? "5 5" : undefined}
          strokeLinecap="round"
        />
      );
    };
    const f = trap(0);
    const t = trap(szerB);
    /* niewidoczne: tylna lewa krawędź, tylne pochyłe dno, krawędź przy głębokim dnie */
    warstwy.push(
      <g key="tyl" pointerEvents="none">
        {line(t[2]!, t[3]!, true, "a")}
        {line(t[3]!, t[0]!, true, "b")}
        {line(f[3]!, t[3]!, true, "c")}
      </g>,
    );
    /* woda: przesuwany trapez zostawia za sobą wodę */
    if (w > 0.02) {
      const s = trap(w);
      const top: V3[] = [f[0]!, f[1]!, s[1]!, s[0]!];
      const prawa: V3[] = [f[1]!, f[2]!, s[2]!, s[1]!];
      warstwy.push(
        <SvgPart key="woda" id="woda" anchor={rz([dl * 0.7, 0, w * 0.6])}>
          <polygon points={pts2(s.map(rz))} fill={C_WODA} fillOpacity={0.12} stroke={C_WODA} strokeWidth={2} strokeDasharray="6 4" strokeLinejoin="round" />
          <polygon points={pts2(prawa.map(rz))} fill={C_WODA} fillOpacity={0.2} stroke="none" />
          <polygon points={pts2(top.map(rz))} fill={C_WODA} fillOpacity={0.18} stroke="none" />
        </SvgPart>,
      );
    }
    const sr = rz([dl * 0.42, (yL + yR) * 0.28, 0]);
    warstwy.push(
      <SvgPart key="podstawa" id="podstawa" anchor={[sr[0], sr[1] + 26]}>
        <polygon points={pts2(f.map(rz))} fill={C_WODA} fillOpacity={0.32} stroke={C_WODA} strokeWidth={2.4} strokeLinejoin="round" />
        <Napis x={sr[0]} y={sr[1]} size={fs} fill={P.text} weight={700}>
          P_p
        </Napis>
      </SvgPart>,
    );
    warstwy.push(
      <g key="przod" pointerEvents="none">
        {line(t[0]!, t[1]!, false, "d")}
        {line(t[1]!, t[2]!, false, "e")}
        {line(f[0]!, t[0]!, false, "g")}
        {line(f[2]!, t[2]!, false, "h")}
      </g>,
    );
    const g0 = rz([dl / 2, 0, 0]);
    const gl = rz([0, yL / 2, 0]);
    const gp = rz([dl, yR / 2, 0]);
    warstwy.push(
      <g key="wym">
        <Napis x={g0[0]} y={g0[1] + 15} size={ls}>
          {`${liczba(dl)} m`}
        </Napis>
        <Napis x={gl[0] - 9} y={gl[1]} size={ls} anchor="end">
          {`${liczba(h2)} m`}
        </Napis>
        <Napis x={gp[0] - 9} y={gp[1]} size={ls} anchor="end">
          {`${liczba(h1)} m`}
        </Napis>
      </g>,
    );
    /* szerokość basenu = wysokość graniastosłupa */
    const s0 = rz([dl, 0, 0]);
    const s1 = rz([dl, 0, szerB]);
    const sm = rz([dl, 0, szerB / 2]);
    const jestH = etap >= 2;
    warstwy.push(
      <SvgPart key="szer" id="szerokosc" anchor={[sm[0] + 30, sm[1] - 22]}>
        <line x1={s0[0]} y1={s0[1]} x2={s1[0]} y2={s1[1]} stroke="transparent" strokeWidth={18} />
        <line x1={s0[0]} y1={s0[1]} x2={s1[0]} y2={s1[1]} stroke={jestH ? C_WYNIK : P.text} strokeWidth={jestH ? 4 : 2} strokeLinecap="round" />
        <Napis x={s1[0] + 8} y={s1[1] - 4} size={ls} anchor="start" fill={jestH ? C_WYNIK : P.text} weight={700}>
          {jestH ? `H = ${liczba(szerB)} m` : `${liczba(szerB)} m`}
        </Napis>
      </SvgPart>,
    );
    if (pion > 1)
      warstwy.push(
        <g key="pion">
          <Napis x={reg.x + 6} y={reg.y + reg.h - 10} size={13} fill={P.muted} anchor="start" weight={500}>
            {`głębokość narysowana ${liczba(pion)} razy większa`}
          </Napis>
        </g>,
      );
  }

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${VH}`} role="img" aria-label={opis}>
      {warstwy}
      {linie.length > 0 && (
        <SvgPart
          id="obliczenia"
          anchor={[Math.min(W - 24, panelX + Math.max(...linie.map((l) => szer(l, fs))) + 26), linesY + ((linie.length - 1) * lineH) / 2]}
        >
          {linie.map((s, i) => {
            const head = !!tytul && i === 0;
            const last = i === linie.length - 1 && linie.length > 1;
            return (
              <Napis key={i} x={panelX} y={linesY + i * lineH} size={head ? fs - 1 : fs} anchor="start" fill={last ? C_WYNIK : head ? P.muted : P.text} weight={last ? 700 : head ? 600 : 500}>
                {s}
              </Napis>
            );
          })}
        </SvgPart>
      )}
    </SvgStage>
  );
}
