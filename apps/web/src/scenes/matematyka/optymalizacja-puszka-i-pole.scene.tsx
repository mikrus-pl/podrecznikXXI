/**
 * Optymalizacja z pochodną: kształt bryły albo figury i punkt na wykresie funkcji celu (SVG; LO 4, zakres
 * rozszerzony; zespół R4a). Nazwa pliku pochodzi z listy scen flagowych („puszka”); lekcja liczy jednak inne
 * przykłady, więc scena pokazuje dokładnie je – trzy modele (`model` w `params`):
 *
 * - "pudelko": arkusz `bok` × `bok` (12 dm) z wyciętymi narożnikami x × x i złożone z niego otwarte pudełko
 *   (rzut ukośny, w skali) + wykres V(x) = x(bok − 2x)² na (0; bok/2).
 * - "zbiornik": otwarty zbiornik o kwadratowym dnie a × a i objętości `objetosc` (32 m³), wysokość h = V/a²
 *   (rzut ukośny, w skali; dla bardzo wąskich zbiorników rysunek się pomniejsza) + wykres pola blachy
 *   P(a) = a² + 4V/a.
 * - "prostokat": prostokąt pod parabolą y = 12 − x² (połowa szerokości x; te same jednostki na obu osiach)
 *   + wykres pola P(x) = 2x(12 − x²).
 *
 * Suwak `x` (dla zbiornika to bok dna a) zmienia kształt i przesuwa punkt po wykresie; punkt można też
 * przeciągać. Kawałek stycznej w punkcie ma kolor znaku pochodnej (limonkowy – funkcja celu rośnie, różowy –
 * maleje, biały – styczna pozioma). `pochodna` – wiersz z wartością pochodnej, `optimum` – zaznaczone ekstremum
 * (liczone z równania F′ = 0 metodą bisekcji), `amin`, `amax` – przedział domknięty (dziedzina modelu),
 * `kandydaci` – wartości na krańcach przedziału i w punkcie stacjonarnym.
 *
 * Elementy (id → YAML `parts`): "arkusz" (tylko pudełko), "bryla", "wykres-celu", "punkt-celu", "optimum",
 *   "dziedzina", "rachunek".
 * Stan (`params` / `state` / `controls`): model, x, bok, objetosc, pochodna, optimum, amin, amax, kandydaci.
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, FONT_DISPLAY, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { MALEJE, Osie, ROSNIE, TLO, Wiersze, powiekszenie, sciezka, skala, uchwyt, wPrzedziale, type Okno, type Ramka, type Wiersz } from "./sieczna-do-stycznej-pochodna-wspolne";

const H = 460;
const bool = (v: unknown) => v === true || v === "true" || v === 1;
const num = (v: unknown): number | null => (v === null || v === undefined || v === "" || !Number.isFinite(Number(v)) ? null : Number(v));

type Pole = { x: number; y: number; w: number; h: number };
const KD = 0.45; // skrót głębokości w rzucie ukośnym
const KX = KD * Math.cos(Math.PI / 6);
const KY = KD * Math.sin(Math.PI / 6);

/** Otwarte pudełko a × a × h w rzucie ukośnym; (x, y) = lewy dolny róg przedniej ściany, u = piksele na jednostkę. */
function Pudlo({ x, y, a, h, u }: { x: number; y: number; a: number; h: number; u: number }) {
  const w = a * u;
  const hh = h * u;
  const dx = a * u * KX;
  const dy = a * u * KY;
  const pt = (px: number, py: number) => `${px.toFixed(1)},${py.toFixed(1)}`;
  const dno = `M${pt(x, y)} L${pt(x + w, y)} L${pt(x + w + dx, y - dy)} L${pt(x + dx, y - dy)} Z`;
  const tyl = `M${pt(x + dx, y - dy)} h${w.toFixed(1)} v${(-hh).toFixed(1)} h${(-w).toFixed(1)} Z`;
  const lewa = `M${pt(x, y)} L${pt(x + dx, y - dy)} L${pt(x + dx, y - dy - hh)} L${pt(x, y - hh)} Z`;
  const prawa = `M${pt(x + w, y)} L${pt(x + w + dx, y - dy)} L${pt(x + w + dx, y - dy - hh)} L${pt(x + w, y - hh)} Z`;
  const przod = `M${pt(x, y)} h${w.toFixed(1)} v${(-hh).toFixed(1)} h${(-w).toFixed(1)} Z`;
  return (
    <g strokeLinejoin="round">
      <path d={dno} fill={P.x} fillOpacity={0.3} stroke={P.x} strokeWidth={1.6} />
      <path d={tyl} fill={P.y} fillOpacity={0.1} stroke={P.y} strokeWidth={1.4} />
      <path d={lewa} fill={P.y} fillOpacity={0.16} stroke={P.y} strokeWidth={1.4} />
      <path d={prawa} fill={P.y} fillOpacity={0.16} stroke={P.y} strokeWidth={1.4} />
      <path d={przod} fill={P.y} fillOpacity={0.24} stroke={P.y} strokeWidth={2} />
    </g>
  );
}

const Podpis = ({ x, y, t, c = P.text, anchor = "middle", fs = 15 }: { x: number; y: number; t: string; c?: string; anchor?: "start" | "middle" | "end"; fs?: number }) => (
  <text x={x} y={y} textAnchor={anchor} fontSize={fs} fontWeight={700} fill={c} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke" pointerEvents="none">
    {t}
  </text>
);

export default function OptymalizacjaPuszkaIPole() {
  const scene = useScene();
  const modelIn = String(useSceneValue("model", "pudelko"));
  const model = modelIn === "zbiornik" || modelIn === "prostokat" ? modelIn : "pudelko";
  const xIn = Number(useSceneValue("x", 1));
  const bok = Number(useSceneValue("bok", 12)) || 12;
  const objetosc = Number(useSceneValue("objetosc", 32)) || 32;
  const pochodna = bool(useSceneValue<unknown>("pochodna", false));
  const pokazOpt = bool(useSceneValue<unknown>("optimum", false));
  const kandydaci = bool(useSceneValue<unknown>("kandydaci", false));
  const amin = num(useSceneValue<unknown>("amin", null));
  const amax = num(useSceneValue<unknown>("amax", null));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 960);
  const szer = W >= 600;
  const fz = powiekszenie(size, W, H);
  const [xT] = useTween([Number.isFinite(xIn) ? xIn : 1], 9, scene.motion > 0) as [number];

  /* ── model: funkcja celu, pochodna, dziedzina ── */
  const M =
    model === "pudelko"
      ? {
          lo: 0,
          hi: bok / 2,
          F: (x: number) => x * (bok - 2 * x) ** 2,
          dF: (x: number) => (bok - 2 * x) * (bok - 6 * x),
          okno: { xa: 0, xb: bok / 2 + 0.4, ya: 0, yb: ((2 * bok ** 3) / 27) * 1.14 } as Okno,
          nx: "x",
          ny: "V",
          tytul: `V(x) = x(${liczba(bok)} − 2x)²`,
          jedn: "dm³",
          krokX: 0.1,
        }
      : model === "zbiornik"
        ? {
            lo: 0,
            hi: 9,
            F: (a: number) => a * a + (4 * objetosc) / a,
            dF: (a: number) => 2 * a - (4 * objetosc) / (a * a),
            okno: { xa: 0, xb: 9, ya: 0, yb: 140 } as Okno,
            nx: "a",
            ny: "P",
            tytul: `P(a) = a² + ${liczba(4 * objetosc)}/a`,
            jedn: "m²",
            krokX: 0.1,
          }
        : {
            lo: 0,
            hi: Math.sqrt(12),
            F: (x: number) => 2 * x * (12 - x * x),
            dF: (x: number) => 24 - 6 * x * x,
            okno: { xa: 0, xb: 3.7, ya: 0, yb: 37 } as Okno,
            nx: "x",
            ny: "P",
            tytul: "P(x) = 2x(12 − x²)",
            jedn: "",
            krokX: 0.05,
          };
  const x = wPrzedziale(xT, M.lo + 1e-6, M.hi - 1e-6);
  const Fx = M.F(x);
  const dFx = M.dF(x);
  // punkt stacjonarny wewnątrz dziedziny: bisekcja równania F′ = 0
  let ba = M.lo + 1e-3;
  let bb = M.hi - 1e-3;
  const sa = Math.sign(M.dF(ba));
  for (let i = 0; i < 60; i++) {
    const m = (ba + bb) / 2;
    if (Math.sign(M.dF(m)) === sa) ba = m;
    else bb = m;
  }
  const xs = Math.round(((ba + bb) / 2) * 1e6) / 1e6;
  const maks = sa > 0;
  const zPrzedzialem = amin !== null && amax !== null && amax > amin;
  const wDziedzinie = !zPrzedzialem || (x >= amin! - 1e-9 && x <= amax! + 1e-9);
  const sgn = Math.abs(dFx) < 1e-6 * Math.max(1, Math.abs(Fx)) ? 0 : Math.sign(dFx);
  const kolor = sgn > 0 ? ROSNIE : sgn < 0 ? MALEJE : P.text;

  /* ── układ ── */
  const fig: Pole = szer ? { x: 16, y: 56, w: W * 0.4 - 16, h: 258 } : { x: 14, y: 48, w: W - 28, h: 128 };
  const r: Ramka = szer ? { L: W * 0.4 + 54, R: W - 24, T: 66, B: 290 } : { L: 48, R: W - 20, T: 196, B: 304 };
  const o = M.okno;
  const { X, Y, invX } = skala(o, r);
  const py = szer ? 352 : 350;
  const rowH = szer ? 28 : 25;
  const d = sciezka(M.F, o, X, Y, [], M.lo + 1e-4, M.hi);

  const ciagnij = uchwyt(svgRef, (pxv) => {
    const k = Math.round(1 / M.krokX);
    const v = wPrzedziale(Math.round(invX(pxv) * k) / k, M.krokX, Math.floor((M.hi - 1e-9) * k) / k);
    if (v !== xIn) scene.setValue("x", v);
  });

  /* ── rysunek modelu ── */
  let rysunek: ReactNode = null;
  let arkusz: ReactNode = null;
  const rows: Wiersz[] = [];
  if (model === "pudelko") {
    const b = bok - 2 * x;
    const obok = fig.w > fig.h * 1.45;
    const pa: Pole = obok ? { x: fig.x, y: fig.y, w: fig.w * 0.4, h: fig.h } : { x: fig.x, y: fig.y, w: fig.w, h: fig.h * 0.5 };
    const pb: Pole = obok ? { x: fig.x + fig.w * 0.44, y: fig.y, w: fig.w * 0.56, h: fig.h } : { x: fig.x, y: fig.y + fig.h * 0.54, w: fig.w, h: fig.h * 0.46 };
    const S = Math.min(pa.w, pa.h) - 8;
    const u2 = S / bok;
    const ax0 = pa.x + (pa.w - S) / 2;
    const ay0 = pa.y + (pa.h - S) / 2;
    const cx = x * u2;
    arkusz = (
      <SvgPart id="arkusz" anchor={[ax0 + S - 8, ay0 + 8]}>
        <rect x={ax0} y={ay0} width={S} height={S} fill="transparent" stroke={P.faint} strokeWidth={1.4} strokeDasharray="4 4" />
        {/* ścianki (paski do zagięcia) */}
        {[
          [ax0 + cx, ay0, S - 2 * cx, cx],
          [ax0 + cx, ay0 + S - cx, S - 2 * cx, cx],
          [ax0, ay0 + cx, cx, S - 2 * cx],
          [ax0 + S - cx, ay0 + cx, cx, S - 2 * cx],
        ].map(([rx, ry, rw, rh], i) => (
          <rect key={i} x={rx} y={ry} width={Math.max(0, rw!)} height={Math.max(0, rh!)} fill={P.y} fillOpacity={0.2} stroke={P.y} strokeWidth={1.4} />
        ))}
        {/* dno */}
        <rect x={ax0 + cx} y={ay0 + cx} width={Math.max(0, S - 2 * cx)} height={Math.max(0, S - 2 * cx)} fill={P.x} fillOpacity={0.3} stroke={P.x} strokeWidth={1.6} />
        {/* wycięty narożnik – podpis x */}
        {cx > 15 && <Podpis fs={15 * Math.min(fz, 1.2)} x={ax0 + cx / 2} y={ay0 + cx / 2 + 5} t="x" c={P.muted} />}
        {S - 2 * cx > 70 && <Podpis fs={15 * Math.min(fz, 1.2)} x={ax0 + S / 2} y={ay0 + S / 2 + 5} t={`${liczba(b)} × ${liczba(b)}`} c={P.x} />}
      </SvgPart>
    );
    const u = Math.min(pb.w / (bok * (1 + KX) + 0.6), pb.h / (bok / 2 + 0.6 + 1.6));
    const bw = b * u * (1 + KX);
    const bx = pb.x + (pb.w - bw) / 2;
    const by = pb.y + pb.h - 20;
    rysunek = (
      <SvgPart id="bryla" anchor={[bx + bw + 14, by - x * u - b * u * KY - 10]}>
        <Pudlo x={bx} y={by} a={b} h={x} u={u} />
        <rect x={bx} y={by - x * u - b * u * KY} width={bw} height={x * u + b * u * KY} fill="transparent" />
        {b * u > 60 && <Podpis fs={15 * Math.min(fz, 1.2)} x={bx + (b * u) / 2} y={by + 17} t={`${liczba(b)} dm`} c={P.x} />}
        <Podpis fs={15 * Math.min(fz, 1.2)} x={bx - 6} y={by - (x * u) / 2 + 5} t={`${liczba(x)} dm`} c={P.y} anchor="end" />
      </SvgPart>
    );
    rows.push({ t: `dno ${liczba(b)} × ${liczba(b)} dm, wysokość x = ${liczba(x)} dm` });
    rows.push({ t: `V = ${liczba(x)} · ${liczba(b)}² = ${liczba(Fx, 1)} ${M.jedn}`, b: true });
    if (pochodna) rows.push({ t: `V′(x) = ${bok === 12 ? "12(x − 2)(x − 6)" : `(${liczba(bok)} − 2x)(${liczba(bok)} − 6x)`} = ${liczba(dFx, 1)} ${sgn > 0 ? "> 0 – V rośnie" : sgn < 0 ? "< 0 – V maleje" : "– styczna pozioma"}`, c: kolor, b: true });
  } else if (model === "zbiornik") {
    const a = x;
    const h = objetosc / (a * a);
    const u0 = Math.min(fig.w / (8 * (1 + KX) + 3.2), (fig.h - 24) / 5.9); // skala stała dla a od 2,5 do 8
    const u = Math.min(u0, (fig.w - 60) / (a * (1 + KX)), (fig.h - 24) / (h + a * KY));
    const bw = a * u * (1 + KX);
    const bx = fig.x + (fig.w - bw) / 2;
    const by = fig.y + fig.h - 20;
    rysunek = (
      <SvgPart id="bryla" anchor={[bx + bw + 16, by - h * u - a * u * KY + 8]}>
        <Pudlo x={bx} y={by} a={a} h={h} u={u} />
        <rect x={bx} y={by - h * u - a * u * KY} width={bw} height={h * u + a * u * KY} fill="transparent" />
        <Podpis fs={15 * Math.min(fz, 1.2)} x={bx + (a * u) / 2} y={by + 17} t={`a = ${liczba(a)} m`} c={P.x} />
        <Podpis fs={15 * Math.min(fz, 1.2)} x={bx - 6} y={by - (h * u) / 2 + 5} t={`h = ${liczba(h)} m`} c={P.y} anchor="end" />
        {u < u0 - 1e-6 && (
          <text x={fig.x + fig.w} y={fig.y + 12} textAnchor="end" fontSize={13} fill={P.dim} fontFamily={FONT} pointerEvents="none">
            rysunek pomniejszony
          </text>
        )}
      </SvgPart>
    );
    rows.push({ t: `dno ${liczba(a)} × ${liczba(a)} m, wysokość h = ${liczba(objetosc)} : ${liczba(a * a)} = ${liczba(h)} m` });
    rows.push({ t: `P = dno ${liczba(a * a)} + ściany ${liczba((4 * objetosc) / a)} = ${liczba(Fx)} ${M.jedn}`, b: true });
    if (pochodna) rows.push({ t: `P′(a) = 2a − ${liczba(4 * objetosc)}/a² = ${liczba(dFx)} ${sgn > 0 ? "> 0 – P rośnie" : sgn < 0 ? "< 0 – P maleje" : "– styczna pozioma"}`, c: kolor, b: true });
  } else {
    const wys = 12 - x * x;
    const u = Math.min(fig.w / 8.4, (fig.h - 8) / 14.2);
    const cx = fig.x + fig.w / 2;
    const y0 = fig.y + fig.h - 1.2 * u;
    const FX = (v: number) => cx + v * u;
    const FY = (v: number) => y0 - v * u;
    let dp = "";
    for (let i = 0; i <= 80; i++) {
      const v = -3.9 + (7.8 * i) / 80;
      dp += `${i ? "L" : "M"}${FX(v).toFixed(1)},${FY(12 - v * v).toFixed(1)}`;
    }
    rysunek = (
      <SvgPart id="bryla" anchor={[FX(x) + 22, FY(wys) - 8]}>
        <line x1={FX(-4.1)} x2={FX(4.1)} y1={y0} y2={y0} stroke={P.line} strokeWidth={1.8} />
        <line x1={cx} x2={cx} y1={FY(-1)} y2={FY(13)} stroke={P.line} strokeWidth={1.8} />
        <path d={dp} fill="none" stroke={P.text} strokeWidth={2.5} />
        <rect x={FX(-x)} y={FY(wys)} width={2 * x * u} height={wys * u} fill={P.x} fillOpacity={0.28} stroke={P.x} strokeWidth={2} />
        <circle cx={FX(x)} cy={FY(wys)} r={4.5} fill={P.text} />
        <circle cx={FX(-x)} cy={FY(wys)} r={4.5} fill={P.text} />
        <Podpis fs={15 * Math.min(fz, 1.2)} x={FX(2.2)} y={FY(11.5)} t="y = 12 − x²" c={P.muted} anchor="start" />
        {2 * x * u > 46 && wys * u > 24 && <Podpis fs={15 * Math.min(fz, 1.2)} x={cx} y={FY(wys / 2) + 5} t={`${liczba(2 * x)} × ${liczba(wys)}`} c={P.x} />}
      </SvgPart>
    );
    rows.push({ t: `szerokość 2x = ${liczba(2 * x)}, wysokość 12 − x² = ${liczba(wys)}` });
    rows.push({ t: `P = ${liczba(2 * x)} · ${liczba(wys)} = ${liczba(Fx)}`, b: true });
    if (pochodna) rows.push({ t: `P′(x) = 24 − 6x² = ${liczba(dFx)} ${sgn > 0 ? "> 0 – P rośnie" : sgn < 0 ? "< 0 – P maleje" : "– styczna pozioma"}`, c: kolor, b: true });
  }
  if (zPrzedzialem && !wDziedzinie) rows.push({ t: `${M.nx} = ${liczba(x)} leży poza przedziałem ⟨${liczba(amin!)}; ${liczba(amax!)}⟩`, c: P.warn, b: true });
  const kand = zPrzedzialem ? [amin!, ...(xs > amin! && xs < amax! ? [xs] : []), amax!] : [];
  if (kandydaci && kand.length) rows.push({ t: kand.map((k) => `${M.ny}(${liczba(k)}) = ${liczba(M.F(k))}`).join(",  "), c: P.accent, b: true });

  // kawałek stycznej o stałej długości na ekranie
  const jx = (r.R - r.L) / (o.xb - o.xa);
  const jy = (r.B - r.T) / (o.yb - o.ya);
  const dl = Math.hypot(jx, dFx * jy) || 1;
  const pol = szer ? 50 : 38;
  const tx = (jx / dl) * pol;
  const ty = ((dFx * jy) / dl) * pol;
  const pktY = wPrzedziale(Y(Fx), r.T, r.B);
  const optWOknie = M.F(xs) <= o.yb;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Optymalizacja: ${M.tytul}`}>
      <defs>
        <clipPath id="opt-plot">
          <rect x={r.L} y={r.T} width={r.R - r.L} height={r.B - r.T} />
        </clipPath>
      </defs>
      <text x={16} y={32} fontSize={Math.min(20, (W - 32) / (M.tytul.length * 0.66))} fontWeight={700} fill={P.text} fontFamily={FONT_DISPLAY} pointerEvents="none">
        {M.tytul}
      </text>
      {arkusz}
      {rysunek}

      <Osie o={o} r={r} nx={M.nx} ny={M.ny} fs={13 * fz} maxX={szer ? 9 : 7} maxY={szer ? 6 : 4} />
      <SvgPart id="wykres-celu" anchor={[r.R - 22, r.T + 22]}>
        <g clipPath="url(#opt-plot)">
          <path d={d} fill="none" stroke={P.text} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
          <path d={d} fill="none" stroke="transparent" strokeWidth={18} />
        </g>
      </SvgPart>
      <SvgPart id="dziedzina" anchor={[X(zPrzedzialem ? amax! : M.hi) - 4, r.B - 26]}>
        {zPrzedzialem ? (
          <>
            <rect x={r.L} y={r.T} width={Math.max(0, X(amin!) - r.L)} height={r.B - r.T} fill={TLO} fillOpacity={0.62} />
            <rect x={X(amax!)} y={r.T} width={Math.max(0, r.R - X(amax!))} height={r.B - r.T} fill={TLO} fillOpacity={0.62} />
            <line x1={X(amin!)} x2={X(amax!)} y1={r.B} y2={r.B} stroke={P.accent} strokeWidth={5} strokeLinecap="round" />
            <circle cx={X(amin!)} cy={r.B} r={6} fill={P.accent} stroke={TLO} strokeWidth={1.5} />
            <circle cx={X(amax!)} cy={r.B} r={6} fill={P.accent} stroke={TLO} strokeWidth={1.5} />
          </>
        ) : (
          <>
            <line x1={X(M.lo)} x2={X(Math.min(M.hi, o.xb))} y1={r.B} y2={r.B} stroke={P.x} strokeWidth={4} strokeLinecap="round" strokeOpacity={0.7} />
            <circle cx={X(M.lo)} cy={r.B} r={5.5} fill={TLO} stroke={P.x} strokeWidth={2} />
            {M.hi < o.xb && <circle cx={X(M.hi)} cy={r.B} r={5.5} fill={TLO} stroke={P.x} strokeWidth={2} />}
          </>
        )}
        <rect x={r.L} y={r.B - 8} width={r.R - r.L} height={16} fill="transparent" />
      </SvgPart>
      <SvgPart id="optimum" anchor={[X(xs) + 24, optWOknie ? Y(M.F(xs)) + (maks ? 30 : -30) : r.T + 30]}>
        {pokazOpt && optWOknie && (
          <>
            <line x1={X(xs)} x2={X(xs)} y1={r.B} y2={Y(M.F(xs))} stroke={P.accent} strokeWidth={1.8} strokeDasharray="5 5" />
            <circle cx={X(xs)} cy={Y(M.F(xs))} r={9} fill="none" stroke={P.accent} strokeWidth={2.5} />
            <Podpis fs={15 * Math.min(fz, 1.2)} x={X(xs)} y={Y(M.F(xs)) + (maks ? -16 : 28)} t={`${maks ? "max" : "min"} ${liczba(M.F(xs))} dla ${M.nx} = ${liczba(xs)}`} c={P.accent} anchor={X(xs) > (r.L + r.R) / 2 ? "end" : "start"} />
          </>
        )}
        {kandydaci &&
          kand.map((k) => (
            <g key={k}>
              <circle cx={X(k)} cy={Y(M.F(k))} r={6} fill={P.accent} stroke={TLO} strokeWidth={2} />
              {!pokazOpt || Math.abs(k - xs) > 1e-6 ? <Podpis fs={15 * Math.min(fz, 1.2)} x={X(k)} y={Y(M.F(k)) - 12} t={liczba(M.F(k))} c={P.accent} /> : null}
            </g>
          ))}
      </SvgPart>
      <SvgPart id="punkt-celu" anchor={[X(x) - 26, pktY + 26]}>
        <line x1={X(x)} x2={X(x)} y1={r.B} y2={pktY} stroke={P.x} strokeWidth={1.6} strokeDasharray="4 5" />
        <g clipPath="url(#opt-plot)">
          <line x1={X(x) - tx} y1={Y(Fx) + ty} x2={X(x) + tx} y2={Y(Fx) - ty} stroke={kolor} strokeWidth={4} strokeLinecap="round" />
        </g>
        {Y(Fx) >= r.T - 1 && <circle cx={X(x)} cy={Y(Fx)} r={7.5} fill={wDziedzinie ? kolor : P.dim} stroke={TLO} strokeWidth={2.5} />}
      </SvgPart>
      <circle cx={X(x)} cy={pktY} r={szer ? 22 : 26} fill="transparent" {...ciagnij} />

      <SvgPart id="rachunek" anchor={[W - 26, py - 10]}>
        <rect x={14} y={py - 22} width={W - 28} height={rows.length * rowH + 12} rx={10} fill="transparent" />
        <Wiersze rows={rows} x={14} y={py} w={W - 28} fs={szer ? 18 : 17} rowH={rowH} srodek />
      </SvgPart>
    </SvgStage>
  );
}
