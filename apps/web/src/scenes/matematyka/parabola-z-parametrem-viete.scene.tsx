/**
 * Parabola z parametrem i wzory Viète'a (SVG) – zespół R2b, LO 2 rozszerzony: „Wzory Viète'a…”,
 * „Równania i nierówności z parametrem” oraz powtórka klasy II.
 *
 * Rodzina funkcji f_m(x) = a(m)·x² + b(m)·x + c(m), w której każdy współczynnik zależy od m liniowo
 * (a(m) = a₁m + a₀ itd.). Suwak `m` porusza wykresem (płynnie – po drodze widać, jak przy a(m) → 0 parabola
 * spłaszcza się i w chwili a(m) = 0 PROSTUJE SIĘ w prostą: równanie przestaje być kwadratowe).
 * Na żywo: równanie z podstawionym m, Δ = b² − 4ac, x₁ + x₂ = −b/a, x₁ · x₂ = c/a i werdykt o liczbie
 * i znakach pierwiastków. Gdy Δ < 0, wzory Viète'a są przekreślone – pierwiastków rzeczywistych nie ma.
 * `viete: true` – mechanizm na wykresie: pierwiastki leżą symetrycznie wokół osi x = p, więc x₁ + x₂ = 2p;
 *   punkt (0, c) – dla a = 1 wysokość c to dokładnie x₁ · x₂; pas między pierwiastkami: gdy zawiera 0,
 *   pierwiastki mają przeciwne znaki (wtedy f(0) i a mają przeciwne znaki).
 * `znak` (">" | ">=" | "<" | "<=") – nierówność f_m(x) ⋈ 0 „dla każdego x”: kawałki wykresu, które łamią
 *   nierówność, świecą na różowo; gdy żadnego nie ma – wykres świeci akcentem.
 * Pod wykresem OŚ PARAMETRU m (`pasek`): "liczba" – kolorami liczba rozwiązań (2 / 1 / 0; punkt a(m) = 0
 *   osobno), "warunek" – zbiór m spełniających `warunek` (akcent) z zapisem przedziałów. Kliknięcie albo
 *   przeciągnięcie po osi parametru przestawia m (w lekcji `m` musi być suwakiem `controls`).
 *
 * Elementy (id → YAML `parts`): "wykres", "pierwiastki", "os-symetrii", "wyraz-wolny", "delta", "viete",
 *   "werdykt", "os-parametru".
 * Stan (`params` / `state` / `controls`):
 *   rownanie – gotowy przykład z lekcji: "x2-(m+2)x+m+5", "(m-1)x2+2x+1", "(m-1)x2+2x+m-1", "mx2-2mx+4",
 *     "x2-2mx+m+2"; albo własne współczynniki wa, wb, wc – pary [a₁, a₀] (a(m) = a₁m + a₀),
 *   m (wartość parametru), od, do (zakres osi parametru, domyślnie −6…6), krok (dokładność przeciągania, 0,5),
 *   xmax (zakres osi x: −xmax…xmax, domyślnie 8), ymax (stała skala osi y; bez niej dobiera się sama),
 *   pasek ("liczba" | "warunek" | "brak"), warunek ("dodatnie" | "ujemne" | "przeciwne" | "kazde-x"),
 *   znak (">" | ">=" | "<" | "<="; razem z warunkiem "kazde-x"), viete (bool), odpowiedz (bool, domyślnie
 *   true; false – oś parametru bez pokolorowanego zbioru i werdykt „?” – do pytań w powtórce).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, FONT_DISPLAY, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { ZbiorNaOsi, zapisZbioru, zbiorZWarunku, type Zbior } from "./wartosc-bezwzgledna-odleglosc-wspolne";
import { Osie, krokPodpisow, podzialka, sciezka, trojmian, ulamekLubPrzyblizenie, useDragSvg, wNawiasie } from "./parabola-z-parametrem-viete-wspolne";

const H = 480;
const EPS = 1e-9;
type Lin = [number, number];

const PRZYKLADY: Record<string, { a: Lin; b: Lin; c: Lin }> = {
  "x2-(m+2)x+m+5": { a: [0, 1], b: [-1, -2], c: [1, 5] },
  "(m-1)x2+2x+1": { a: [1, -1], b: [0, 2], c: [0, 1] },
  "(m-1)x2+2x+m-1": { a: [1, -1], b: [0, 2], c: [1, -1] },
  "mx2-2mx+4": { a: [1, 0], b: [-2, 0], c: [0, 4] },
  "x2-2mx+m+2": { a: [0, 1], b: [-2, 0], c: [1, 2] },
};

/** Liczba jak w lekcji: 3,5 i −2,5 dziesiętnie, 7/3 jako ułamek, inaczej „≈ 1,76”. */
const ladna = (v: number) => (Math.abs(v * 100 - Math.round(v * 100)) < 1e-7 ? liczba(v) : ulamekLubPrzyblizenie(v));

const lin = (v: unknown, d: Lin): Lin =>
  Array.isArray(v) && v.length === 2 && v.every((t) => Number.isFinite(Number(t))) ? [Number(v[0]), Number(v[1])] : d;
const war = (w: Lin, m: number) => w[0] * m + w[1];

/* ───────── zapis współczynników z parametrem: (m − 1)x² − (m + 2)x + m + 5 ───────── */

function liniowe(k: number, l: number): string {
  const km = k === 1 ? "m" : k === -1 ? "−m" : `${liczba(k)}m`;
  if (l === 0) return km;
  return `${km} ${l < 0 ? "−" : "+"} ${liczba(Math.abs(l))}`;
}

function zapisZParametrem(A: Lin, B: Lin, C: Lin): string {
  const out: string[] = [];
  const push = (minus: boolean, body: string) => {
    if (!out.length) out.push(`${minus ? "−" : ""}${body}`);
    else out.push(`${minus ? "−" : "+"} ${body}`);
  };
  const term = ([k, l]: Lin, s: string) => {
    if (k === 0 && l === 0) return;
    if (k === 0) {
      const abs = Math.abs(l);
      push(l < 0, abs === 1 && s ? s : `${liczba(abs)}${s}`);
    } else if (l === 0) {
      const abs = Math.abs(k);
      push(k < 0, `${abs === 1 ? "" : liczba(abs)}m${s}`);
    } else if (!s) {
      term([k, 0], "");
      term([0, l], "");
    } else if (k < 0) push(true, `(${liniowe(-k, -l)})${s}`);
    else push(false, `(${liniowe(k, l)})${s}`);
  };
  term(A, "x²");
  term(B, "x");
  term(C, "");
  return out.length ? out.join(" ") : "0";
}

/* ───────── liczba rozwiązań, znaki, „dla każdego x” ───────── */

/** Liczba rozwiązań równania ax² + bx + c = 0 (−1 = nieskończenie wiele). */
function ileRozwiazan(a: number, b: number, c: number): number {
  if (Math.abs(a) < EPS) {
    if (Math.abs(b) > EPS) return 1;
    return Math.abs(c) < EPS ? -1 : 0;
  }
  const d = b * b - 4 * a * c;
  if (Math.abs(d) < 1e-9) return 1;
  return d > 0 ? 2 : 0;
}

type Znak = ">" | ">=" | "<" | "<=";
const spelnia = (v: number, z: Znak) => {
  const t = Math.abs(v) < 1e-9 ? 0 : v;
  return z === ">" ? t > 0 : z === ">=" ? t >= 0 : z === "<" ? t < 0 : t <= 0;
};

function kazdeX(a: number, b: number, c: number, z: Znak): boolean {
  if (Math.abs(a) < EPS) return Math.abs(b) < EPS && spelnia(c, z);
  const d = b * b - 4 * a * c;
  const dz = Math.abs(d) < 1e-9 ? 0 : d;
  if (z === ">") return a > 0 && dz < 0;
  if (z === ">=") return a > 0 && dz <= 0;
  if (z === "<") return a < 0 && dz < 0;
  return a < 0 && dz <= 0;
}

type Warunek = "dodatnie" | "ujemne" | "przeciwne" | "kazde-x";
function warunekSpelniony(a: number, b: number, c: number, w: Warunek, z: Znak): boolean {
  if (w === "kazde-x") return kazdeX(a, b, c, z);
  if (Math.abs(a) < EPS) return false;
  const d = b * b - 4 * a * c;
  if (d <= 1e-9) return false;
  const S = -b / a;
  const Pr = c / a;
  if (w === "przeciwne") return Pr < -1e-12;
  if (w === "dodatnie") return Pr > 1e-12 && S > 1e-12;
  return Pr > 1e-12 && S < -1e-12;
}

/** Miejsca zerowe wielomianu stopnia ≤ 2 w zmiennej m (do punktów krytycznych osi parametru). */
function zera2(A2: number, A1: number, A0: number): number[] {
  if (Math.abs(A2) < EPS) return Math.abs(A1) < EPS ? [] : [-A0 / A1];
  const d = A1 * A1 - 4 * A2 * A0;
  if (d < -1e-12) return [];
  const s = Math.sqrt(Math.max(0, d));
  return [(-A1 - s) / (2 * A2), (-A1 + s) / (2 * A2)];
}

export default function ParabolaZParametremViete() {
  const scene = useScene();
  const przyklad = String(useSceneValue("rownanie", "x2-(m+2)x+m+5"));
  const waIn = useSceneValue<unknown>("wa", null);
  const wbIn = useSceneValue<unknown>("wb", null);
  const wcIn = useSceneValue<unknown>("wc", null);
  const mRaw = Number(useSceneValue("m", 0));
  const odIn = Number(useSceneValue("od", -6));
  const doIn = Number(useSceneValue("do", 6));
  const krokIn = Number(useSceneValue("krok", 0.5));
  const xmaxIn = Number(useSceneValue("xmax", 8));
  const ymaxIn = Number(useSceneValue("ymax", 0));
  const pasekIn = String(useSceneValue("pasek", "liczba"));
  const warunekIn = String(useSceneValue("warunek", "dodatnie"));
  const znakIn = String(useSceneValue("znak", "")).trim();
  const viete = useSceneValue<unknown>("viete", false) === true;
  const odpowiedz = useSceneValue<unknown>("odpowiedz", true) !== false;
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 980);
  const wide = W >= 720;
  const fz = wide ? 1 : 1.3;

  const baza = PRZYKLADY[przyklad] ?? PRZYKLADY["x2-(m+2)x+m+5"]!;
  const A = lin(waIn, baza.a);
  const Bw = lin(wbIn, baza.b);
  const C = lin(wcIn, baza.c);
  const zParametrem = A[0] !== 0 || Bw[0] !== 0 || C[0] !== 0;
  const mOd = Number.isFinite(odIn) ? odIn : -6;
  const mDo = Number.isFinite(doIn) && doIn > mOd ? doIn : mOd + 12;
  const krok = Number.isFinite(krokIn) && krokIn > 0 ? krokIn : 0.5;
  const m = Number.isFinite(mRaw) ? Math.max(mOd, Math.min(mDo, mRaw)) : 0;
  const znak: Znak | "" = znakIn === ">" || znakIn === ">=" || znakIn === "<" || znakIn === "<=" ? znakIn : znakIn === "≥" ? ">=" : znakIn === "≤" ? "<=" : "";
  const warunek: Warunek = warunekIn === "ujemne" || warunekIn === "przeciwne" || warunekIn === "kazde-x" ? warunekIn : "dodatnie";
  const pasek = !zParametrem || pasekIn === "brak" ? "brak" : pasekIn === "warunek" ? "warunek" : "liczba";
  const znakR: Znak = znak || ">";

  /* ── wartości dla bieżącego m (panel) i dla m w ruchu (rysunek) ── */
  const [mT] = useTween([m], 5, scene.motion > 0) as [number];
  const settled = Math.abs(mT - m) < 1e-3 * Math.max(1, Math.abs(m));
  const a = war(A, m);
  const b = war(Bw, m);
  const c = war(C, m);
  const aT = war(A, mT);
  const bT = war(Bw, mT);
  const cT = war(C, mT);
  const liniowa = Math.abs(a) < EPS;
  const delta = b * b - 4 * a * c;
  const rodzaj = liniowa ? "lin" : Math.abs(delta) < 1e-9 ? "zero" : delta > 0 ? "plus" : "minus";
  const roots: number[] =
    rodzaj === "plus"
      ? [(-b - Math.sqrt(delta)) / (2 * a), (-b + Math.sqrt(delta)) / (2 * a)].sort((u, v) => u - v)
      : rodzaj === "zero"
        ? [-b / (2 * a)]
        : liniowa && Math.abs(b) > EPS
          ? [-c / b]
          : [];
  const S = liniowa ? NaN : -b / a;
  const Pr = liniowa ? NaN : c / a;

  /* ── wykres ── */
  const XM = Number.isFinite(xmaxIn) && xmaxIn > 1 ? xmaxIn : 8;
  const L = wide ? 26 : 14;
  const R = wide ? W - 334 : W - 16;
  const T = wide ? 66 : 84;
  const stripOn = pasek !== "brak";
  const B = wide ? (stripOn ? H - 116 : H - 34) : stripOn ? 282 : 330;
  const pw = R - L;
  const ph = B - T;
  const pT = !liniowa && Math.abs(aT) > EPS ? -bT / (2 * aT) : 0;
  const qT = !liniowa && Math.abs(aT) > EPS ? cT - (bT * bT) / (4 * aT) : cT;
  const need = Math.max(3, Math.abs(pT) < XM && Math.abs(aT) > 0.05 ? Math.abs(qT) * 1.12 : 0, Math.abs(cT) * 1.12);
  const ymAuto = need <= 6 ? 6 : need <= 12 ? 12 : 30;
  const ymTarget = Number.isFinite(ymaxIn) && ymaxIn > 0 ? ymaxIn : ymAuto;
  const [ym] = useTween([ymTarget], 5, scene.motion > 0) as [number];
  const X = (v: number) => L + ((v + XM) / (2 * XM)) * pw;
  const Y = (v: number) => B - ((v + ym) / (2 * ym)) * ph;
  const y0 = Y(0);
  const fT = (x: number) => aT * x * x + bT * x + cT;
  const dCurve = sciezka(fT, -XM, XM, X, Y, ym * 3, 220);

  // nierówność „dla każdego x”: kawałki, które ją łamią (liczone dla bieżącego, ustalonego m)
  let dZle = "";
  const holdsAll = znak ? kazdeX(a, b, c, znak) : false;
  if (znak && settled && !holdsAll) {
    let pen = false;
    const NZ = 300;
    for (let i = 0; i <= NZ; i++) {
      const x = -XM + (2 * XM * i) / NZ;
      const v = a * x * x + b * x + c;
      if (!spelnia(v, znak)) {
        dZle += `${pen ? "L" : "M"}${X(x).toFixed(1)},${Y(Math.max(-ym * 3, Math.min(ym * 3, v))).toFixed(1)}`;
        pen = true;
      } else pen = false;
    }
  }
  // pojedynczy punkt (styczność przy ostrej nierówności) – kropka zamiast kreski
  const touchBad = !!znak && settled && !holdsAll && rodzaj === "zero" && (znak === ">" || znak === "<") && (znak === ">" ? a > 0 : a < 0);

  const ySt = ym <= 6.5 ? (wide ? 1 : 2) : ym <= 12.5 ? (wide ? 2 : 4) : wide ? 5 : 10;
  const xLab = krokPodpisow(2 * XM, pw, 26 * fz);
  const fsAx = 13 * fz;

  /* ── oś parametru m ── */
  const sL = wide ? L + 34 : 44;
  const sR = wide ? R - 14 : W - 26;
  const sy = H - (wide ? 44 : 40);
  const M = (v: number) => sL + ((v - mOd) / (mDo - mOd)) * (sR - sL);
  const fromX = (x: number) => {
    const v = mOd + ((x - sL) / (sR - sL)) * (mDo - mOd);
    const s = Math.round(v / krok) * krok;
    return Math.round(Math.max(mOd, Math.min(mDo, s)) * 1e6) / 1e6;
  };
  const drag = useDragSvg(svgRef, (pt) => {
    const v = fromX(pt.x);
    if (v !== m) scene.setValue("m", v);
  });

  const krytyczne: number[] = [];
  if (A[0] !== 0) krytyczne.push(-A[1] / A[0]);
  if (Bw[0] !== 0) krytyczne.push(-Bw[1] / Bw[0]);
  if (C[0] !== 0) krytyczne.push(-C[1] / C[0]);
  krytyczne.push(
    ...zera2(
      Bw[0] * Bw[0] - 4 * A[0] * C[0],
      2 * Bw[0] * Bw[1] - 4 * (A[0] * C[1] + A[1] * C[0]),
      Bw[1] * Bw[1] - 4 * A[1] * C[1],
    ),
  );
  const ile = (mm: number) => ileRozwiazan(war(A, mm), war(Bw, mm), war(C, mm));
  const zbiory: { Z: Zbior; kolor: string }[] = [];
  let zapisWarunku = "";
  if (pasek === "liczba") {
    zbiory.push({ Z: zbiorZWarunku((mm) => ile(mm) === 0, krytyczne), kolor: P.warn });
    zbiory.push({ Z: zbiorZWarunku((mm) => ile(mm) === 2, krytyczne), kolor: P.accent });
    zbiory.push({ Z: zbiorZWarunku((mm) => ile(mm) === -1, krytyczne), kolor: P.text });
    zbiory.push({ Z: zbiorZWarunku((mm) => ile(mm) === 1, krytyczne), kolor: P.y });
  } else if (pasek === "warunek") {
    const Z = zbiorZWarunku((mm) => warunekSpelniony(war(A, mm), war(Bw, mm), war(C, mm), warunek, znakR), krytyczne);
    zbiory.push({ Z, kolor: P.accent });
    zapisWarunku = zapisZbioru(Z, "kwadratowe", (v) => ulamekLubPrzyblizenie(v).replace("≈ ", ""));
  }
  const mLin = A[0] !== 0 ? -A[1] / A[0] : NaN;
  const opisWarunku =
    warunek === "kazde-x"
      ? `f(x) ${znakR === ">=" ? "≥" : znakR === "<=" ? "≤" : znakR} 0 dla każdego x`
      : warunek === "dodatnie"
        ? "dwa różne dodatnie"
        : warunek === "ujemne"
          ? "dwa różne ujemne"
          : "znaki przeciwne";

  /* ── panel ── */
  type Row = { t: string; c?: string; bold?: boolean; skresl?: boolean; part?: "delta" | "viete" | "werdykt" };
  const rows: Row[] = [];
  const zn = znak === ">=" ? "≥" : znak === "<=" ? "≤" : znak;
  const rownanieTeraz = liniowa
    ? `${trojmian(0, b, c)} ${zn || "="} 0`
    : `${trojmian(a, b, c)} ${zn || "="} 0`;
  if (wide) rows.push({ t: rownanieTeraz, bold: true });
  const deltaColor = rodzaj === "plus" ? P.accent : rodzaj === "zero" ? P.y : rodzaj === "minus" ? P.warn : P.warn;
  if (liniowa) {
    rows.push({ t: "a = 0 – nie ma x², równanie liniowe", c: P.warn, bold: true, part: "delta" });
  } else {
    rows.push({ t: `Δ = ${liczba(b * b)} − ${wNawiasie(4 * a * c)} = ${liczba(delta)}`, c: deltaColor, bold: true, part: "delta" });
  }
  if (viete && !liniowa) {
    const sk = rodzaj === "minus";
    if (wide) {
      rows.push({ t: `x₁ + x₂ = −b/a = ${ladna(S)}`, c: sk ? P.dim : P.x, skresl: sk, part: "viete" });
      rows.push({ t: `x₁ · x₂ = c/a = ${ladna(Pr)}`, c: sk ? P.dim : P.y, skresl: sk, part: "viete" });
    } else rows.push({ t: `x₁ + x₂ = ${ladna(S)},  x₁ · x₂ = ${ladna(Pr)}`, c: sk ? P.dim : P.text, skresl: sk, part: "viete" });
  }
  // werdykt
  let werdykt = "";
  let wKolor: string = P.text;
  if (znak) {
    werdykt = holdsAll
      ? `TAK – ${liniowa ? `zostaje ${liczba(c)} ${zn} 0` : "cały wykres po właściwej stronie osi"}`
      : `NIE – ${liniowa ? (Math.abs(b) > EPS ? "prosta ukośna przecina oś x" : `${liczba(c)} ${zn} 0 to fałsz`) : (znak === ">" || znak === ">=") === a > 0 ? (rodzaj === "zero" ? "wykres dotyka osi x" : "wykres przecina oś x") : a > 0 ? "ramiona w górę" : "ramiona w dół"}`;
    wKolor = holdsAll ? P.accent : P.warn;
    werdykt = `dla każdego x? ${werdykt}`;
  } else if (liniowa) {
    if (Math.abs(b) > EPS) {
      werdykt = `równanie liniowe: jedno rozwiązanie x = ${ladna(-c / b)}`;
      wKolor = P.y;
    } else if (Math.abs(c) < EPS) {
      werdykt = "0 = 0 – każda liczba x jest rozwiązaniem";
      wKolor = P.text;
    } else {
      werdykt = `${liczba(c)} = 0 – sprzeczność, brak rozwiązań`;
      wKolor = P.warn;
    }
  } else if (rodzaj === "minus") {
    werdykt = viete ? "Δ < 0: brak pierwiastków – Viète nie działa" : "Δ < 0: brak rozwiązań";
    wKolor = P.warn;
  } else if (rodzaj === "zero") {
    werdykt = `Δ = 0: pierwiastek podwójny x₀ = ${ladna(roots[0]!)}`;
    wKolor = P.y;
  } else if (!viete) {
    werdykt = `dwa rozwiązania: ${ladna(roots[0]!)} i ${ladna(roots[1]!)}`;
    wKolor = P.accent;
  } else if (Pr < -1e-12) {
    werdykt = "x₁ · x₂ < 0 → znaki przeciwne";
    wKolor = P.text;
  } else if (Math.abs(Pr) <= 1e-12) {
    werdykt = "x₁ · x₂ = 0 → jeden z pierwiastków to 0";
    wKolor = P.text;
  } else if (S > 0) {
    werdykt = "iloczyn > 0, suma > 0 → oba dodatnie";
    wKolor = P.accent;
  } else {
    werdykt = "iloczyn > 0, suma < 0 → oba ujemne";
    wKolor = P.x;
  }
  if (!odpowiedz) {
    werdykt = "? – odpowiedz, zanim przejdziesz dalej";
    wKolor = P.muted;
  }
  rows.push({ t: werdykt, c: wKolor, bold: true, part: "werdykt" });

  const panelX = wide ? W - 310 : 16;
  const panelW = wide ? 294 : W - 32;
  const rowH = wide ? 29 : 25;
  const py0 = wide ? 96 : B + 34;
  const fsRow = wide ? 17 : 15 * fz;
  const rowFs = (t: string) => Math.min(fsRow, panelW / Math.max(1, t.length * 0.56));
  // szeroki układ: długie wiersze zawijamy po słowach; wąski – zmniejszamy czcionkę (brak miejsca w pionie)
  const cap = Math.floor(panelW / (fsRow * 0.56));
  const lines: Row[] = [];
  for (const r of rows) {
    if (!wide || r.t.length <= cap) {
      lines.push(r);
      continue;
    }
    let cur = "";
    for (const w of r.t.split(" ")) {
      if (cur && `${cur} ${w}`.length > cap) {
        lines.push({ ...r, t: cur });
        cur = w;
      } else cur = cur ? `${cur} ${w}` : w;
    }
    if (cur) lines.push({ ...r, t: cur });
  }
  const zakresCzesci = (id: Row["part"]): [number, number] | null => {
    const i0 = lines.findIndex((r) => r.part === id);
    if (i0 < 0) return null;
    let i1 = i0;
    while (i1 + 1 < lines.length && lines[i1 + 1]!.part === id) i1++;
    return [i0, i1];
  };
  const wiersz = (r: Row, i: number) => (
    <text
      key={i}
      x={panelX}
      y={py0 + i * rowH}
      fontSize={rowFs(r.t)}
      fontWeight={r.bold ? 700 : 600}
      fill={r.c ?? P.text}
      fontFamily={FONT}
      pointerEvents="none"
      style={{ fontVariantNumeric: "tabular-nums", textDecoration: r.skresl ? "line-through" : undefined }}
    >
      {r.t}
    </text>
  );
  const czesc = (id: "delta" | "viete" | "werdykt") => {
    const z = zakresCzesci(id);
    if (!z) return null;
    return (
      <SvgPart id={id} anchor={[panelX + panelW - 12, py0 + z[0] * rowH - 26]}>
        <rect x={panelX - 6} y={py0 + z[0] * rowH - rowH + 4} width={panelW} height={(z[1] - z[0] + 1) * rowH} fill="transparent" />
        {lines.map((r, i) => (i >= z[0] && i <= z[1] ? wiersz(r, i) : null))}
      </SvgPart>
    );
  };
  const linia2 = zParametrem ? `m = ${liczba(m)}:  ${rownanieTeraz}` : rownanieTeraz;
  const fsLinia2 = Math.min(19, (W - 36) / Math.max(1, linia2.length * 0.56));

  /* ── podpisy na wykresie (kotwice znaczników) ── */
  let curveAnchor: [number, number] = [X(XM * 0.55), y0 - 30];
  for (let k = 3; k <= 60; k++) {
    const x = (Math.abs(aT) > 0.05 ? pT : 0) + k * 0.25;
    const v = fT(x);
    if (Math.abs(x) < XM * 0.85 && Math.abs(v) < ym * 0.8) {
      curveAnchor = [X(x) + 24, Y(v)];
      break;
    }
  }
  const showRoots = settled && roots.length > 0;
  const rootsVisible = roots.filter((r) => Math.abs(r) < XM);
  const p = -b / (2 * a);
  const showAxis = viete && settled && !liniowa && rodzaj !== "minus" && Math.abs(p) < XM;
  const cVisible = Math.abs(c) < ym * 0.96;
  const spread = rodzaj === "plus" ? Math.sqrt(delta) / (2 * Math.abs(a)) : 0;
  const naglowek = `f(x) = ${zapisZParametrem(A, Bw, C)}`;
  const fsHead = Math.min(wide ? 22 : 21, (wide ? W - 340 : W - 28) / Math.max(1, naglowek.length * 0.6));

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Wykres ${naglowek} dla m = ${liczba(m)}: ${werdykt}`}>
      <defs>
        <clipPath id="pzp-plot">
          <rect x={L} y={T - 6} width={pw} height={ph + 6} />
        </clipPath>
      </defs>

      {/* nagłówek: rodzina funkcji i bieżące m */}
      <text x={18} y={34} fontSize={fsHead} fontWeight={700} fill={P.text} fontFamily={FONT_DISPLAY} pointerEvents="none">
        {naglowek}
      </text>
      {zParametrem && wide && (
        <text x={W - 18} y={34} textAnchor="end" fontSize={20} fontWeight={700} fill={P.accent} fontFamily={FONT} pointerEvents="none" style={{ fontVariantNumeric: "tabular-nums" }}>
          m = {liczba(m)}
        </text>
      )}
      {!wide && (
        <text x={18} y={66} fontSize={fsLinia2} fontWeight={700} fill={P.text} fontFamily={FONT} pointerEvents="none" style={{ fontVariantNumeric: "tabular-nums" }}>
          {zParametrem && <tspan fill={P.accent}>{`m = ${liczba(m)}:  `}</tspan>}
          {rownanieTeraz}
        </text>
      )}

      <Osie L={L} R={R} T={T} B={B} X={X} Y={Y} xmin={-XM} xmax={XM} ymin={-ym} ymax={ym} dx={1} dy={ySt} lx={xLab} ly={ySt} fs={fsAx} />

      {/* pas między pierwiastkami i oś symetrii (mechanizm wzorów Viète'a) */}
      {showAxis && (
        <SvgPart id="os-symetrii" anchor={[X(p) + 22, T + 20]}>
          <line x1={X(p)} x2={X(p)} y1={T} y2={B} stroke={P.muted} strokeWidth={1.8} strokeDasharray="6 7" />
          <rect x={X(p) - 8} y={T} width={16} height={ph} fill="transparent" />
          <text x={X(p) + 8} y={T + 14} fontSize={14 * fz} fontWeight={700} fill={P.x} fontFamily={FONT} pointerEvents="none" stroke="#0b0a17" strokeWidth={4} paintOrder="stroke">
            p = {ladna(p)}
          </text>
          {spread > 0.2 && (
            <g pointerEvents="none">
              <rect x={X(p - spread)} y={y0 - 5} width={X(p + spread) - X(p - spread)} height={10} fill={P.accent} fillOpacity={0.18} />
              <line x1={X(p - spread) + 6} x2={X(p + spread) - 6} y1={y0 + (a > 0 ? 20 : -20)} y2={y0 + (a > 0 ? 20 : -20)} stroke={P.x} strokeWidth={2} />
              <path
                d={`M${X(p - spread) + 4},${y0 + (a > 0 ? 20 : -20)} l9,-5 v10 Z M${X(p + spread) - 4},${y0 + (a > 0 ? 20 : -20)} l-9,-5 v10 Z`}
                fill={P.x}
              />
            </g>
          )}
        </SvgPart>
      )}

      {/* wykres */}
      <SvgPart id="wykres" anchor={curveAnchor}>
        <g clipPath="url(#pzp-plot)">
          <path d={dCurve} fill="none" stroke={znak && settled && holdsAll ? P.accent : P.text} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
          {dZle && <path d={dZle} fill="none" stroke={P.warn} strokeWidth={7} strokeOpacity={0.75} strokeLinecap="round" strokeLinejoin="round" pointerEvents="none" />}
          {touchBad && roots[0] !== undefined && <circle cx={X(roots[0])} cy={y0} r={8} fill={P.warn} pointerEvents="none" />}
          <path d={dCurve} fill="none" stroke="transparent" strokeWidth={22} />
        </g>
      </SvgPart>

      {settled && liniowa && (
        <text x={L + 10} y={B - 12} fontSize={Math.min(15 * fz, (pw - 20) / (44 * 0.55))} fontWeight={700} fill={P.warn} fontFamily={FONT} stroke="#0b0a17" strokeWidth={5} paintOrder="stroke" pointerEvents="none">
          a(m) = 0: parabola wyprostowała się w prostą
        </text>
      )}

      {/* wyraz wolny: punkt (0, c) */}
      {viete && settled && cVisible && (
        <SvgPart id="wyraz-wolny" anchor={[X(0) - 26, Y(c) - 22]}>
          <circle cx={X(0)} cy={Y(c)} r={7} fill={P.y} stroke="#0b0a17" strokeWidth={2} />
          <circle cx={X(0)} cy={Y(c)} r={16} fill="transparent" />
          <text x={X(0) + 12} y={Y(c) + (c >= 0 && Y(c) > T + 40 ? -10 : 24)} fontSize={14 * fz} fontWeight={700} fill={P.y} stroke="#0b0a17" strokeWidth={5} paintOrder="stroke" fontFamily={FONT} pointerEvents="none">
            f(0) = c = {liczba(c)}
          </text>
        </SvgPart>
      )}

      {/* pierwiastki */}
      <SvgPart id="pierwiastki" anchor={rootsVisible.length ? [X(rootsVisible[rootsVisible.length - 1]!) + 22, y0 + (a >= 0 ? -30 : 30)] : [X(0) + 30, y0 + 30]}>
        {showRoots &&
          rootsVisible.map((r, i) => {
            const col = rodzaj === "plus" ? P.accent : P.y;
            return (
              <g key={i}>
                <circle cx={X(r)} cy={y0} r={10} fill="none" stroke={col} strokeWidth={3} />
                <circle cx={X(r)} cy={y0} r={4.5} fill={col} />
                <text
                  x={X(r)}
                  y={y0 + (a > 0 || liniowa ? -16 : 32)}
                  textAnchor="middle"
                  fontSize={16 * fz}
                  fontWeight={700}
                  fill={col}
                  stroke="#0b0a17"
                  strokeWidth={4}
                  paintOrder="stroke"
                  fontFamily={FONT}
                  pointerEvents="none"
                >
                  {liniowa ? "x" : roots.length === 1 ? "x₀" : i === 0 ? "x₁" : "x₂"}
                </text>
              </g>
            );
          })}
        {showRoots && roots.length > rootsVisible.length && (
          <text x={R - 6} y={B - 8} textAnchor="end" fontSize={13 * fz} fill={P.muted} fontFamily={FONT} pointerEvents="none">
            pierwiastek poza kadrem
          </text>
        )}
      </SvgPart>

      {/* panel liczb */}
      {lines.map((r, i) => (r.part ? null : wiersz(r, i)))}
      {czesc("delta")}
      {czesc("viete")}
      {czesc("werdykt")}

      {/* oś parametru m */}
      {stripOn && (
        <SvgPart id="os-parametru" anchor={[sR - 4, sy - 34]}>
          <line x1={sL - 16} x2={sR + 12} y1={sy} y2={sy} stroke={P.faint} strokeWidth={6} strokeLinecap="round" />
          <text x={sL - 26} y={sy + 6} textAnchor="end" fontSize={17 * (wide ? 1 : 1.15)} fontWeight={700} fill={P.accent} fontFamily={FONT} pointerEvents="none">
            m
          </text>
          {podzialka(mOd, mDo, krokPodpisow(mDo - mOd, sR - sL, 30 * fz)).map((v) => (
            <g key={v} pointerEvents="none">
              <line x1={M(v)} x2={M(v)} y1={sy - 6} y2={sy + 6} stroke={P.line} strokeWidth={1.3} />
              <text x={M(v)} y={sy + 13 + 13 * fz} textAnchor="middle" fontSize={13 * fz} fill={P.muted} fontFamily={FONT}>
                {liczba(v)}
              </text>
            </g>
          ))}
          {odpowiedz &&
            zbiory.map((z, i) => <ZbiorNaOsi key={i} Z={z.Z} X={M} y={sy} od={mOd} do={mDo} kolor={z.kolor} grubosc={7} promien={6.5} />)}
          {pasek === "liczba" && Number.isFinite(mLin) && mLin >= mOd && mLin <= mDo && (
            <g pointerEvents="none">
              <circle cx={M(mLin)} cy={sy} r={11} fill="none" stroke={P.warn} strokeWidth={2} strokeDasharray="3 3" />
              <text x={M(mLin)} y={sy - 15} textAnchor="middle" fontSize={12.5 * fz} fontWeight={700} fill={P.warn} fontFamily={FONT}>
                a = 0
              </text>
            </g>
          )}
          {/* legenda / zapis zbioru */}
          {pasek === "liczba" ? (
            <text x={sL - 16} y={sy - 30} fontSize={13 * fz} fontWeight={700} fontFamily={FONT} pointerEvents="none">
              <tspan fill={P.muted}>liczba rozwiązań: </tspan>
              <tspan fill={P.accent}>2 </tspan>
              <tspan fill={P.muted}>· </tspan>
              <tspan fill={P.y}>1 </tspan>
              <tspan fill={P.muted}>· </tspan>
              <tspan fill={P.warn}>0</tspan>
            </text>
          ) : (
            <text x={sL - 16} y={sy - 30} fontSize={Math.min(13 * fz, (sR - sL + 30) / Math.max(1, (opisWarunku.length + zapisWarunku.length + 6) * 0.55))} fontWeight={700} fontFamily={FONT} pointerEvents="none">
              <tspan fill={P.muted}>{opisWarunku}: </tspan>
              <tspan fill={odpowiedz ? P.accent : P.muted}>{odpowiedz ? `m ∈ ${zapisWarunku}` : "m ∈ ?"}</tspan>
            </text>
          )}
        </SvgPart>
      )}
      {stripOn && (
        <g {...drag} role="slider" aria-label="Parametr m – przeciągnij po osi" aria-valuenow={m} aria-valuemin={mOd} aria-valuemax={mDo}>
          <rect x={sL - 14} y={sy - 18} width={sR - sL + 28} height={36} fill="transparent" />
          <g pointerEvents="none" transform={`translate(${M(mT)} ${sy})`}>
            <line x1={0} x2={0} y1={-16} y2={16} stroke={P.text} strokeWidth={2} />
            <circle r={10} fill="none" stroke={P.text} strokeWidth={2.6} />
          </g>
        </g>
      )}
    </SvgStage>
  );
}
