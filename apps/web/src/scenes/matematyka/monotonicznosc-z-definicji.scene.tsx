// zespół: mlo
/**
 * Dowód monotoniczności z definicji: znak różnicy f(x₂) − f(x₁) (SVG) – lekcja LO 2, zakres rozszerzony,
 * „Dowodzenie monotoniczności funkcji zadanej wzorem”.
 *
 * Wykres funkcji (`funkcja`) z zaznaczonym przedziałem A (`przedzial`). Dwa argumenty x₁ < x₂ (uchwyty na osi x
 * albo suwaki `x1`, `x2`): punkty wykresu, krok Δx = x₂ − x₁ (błękit) i zmiana wartości f(x₂) − f(x₁)
 * (akcent, gdy dodatnia; róż, gdy ujemna). Pod wykresem różnica zapisana jako ułamek z czynników – tak jak
 * w dowodzie – oraz znak każdego czynnika dla bieżących x₁, x₂ i wniosek. Gdy punkty leżą po dwóch stronach
 * asymptoty (poza jednym przedziałem), scena to mówi – stąd pułapka „rosnąca na każdym przedziale osobno,
 * ale nie w całej dziedzinie”.
 *
 * Funkcje (`funkcja`):
 *   "wymierna"   f(x) = (x − 1)/(x + 2):  f(x₂) − f(x₁) = 3(x₂ − x₁) / ((x₁ + 2)(x₂ + 2)); przedziały (−∞; −2), (−2; +∞),
 *   "kwadratowa" f(x) = x² − 4x:          f(x₂) − f(x₁) = (x₂ − x₁)(x₁ + x₂ − 4);           przedziały (−∞; 2⟩, ⟨2; +∞),
 *   "hiperbola"  f(x) = 2/x:              f(x₂) − f(x₁) = −2(x₂ − x₁) / (x₁x₂);             przedziały (−∞; 0), (0; +∞).
 *
 * Elementy (id → YAML `parts`): "wykres", "przedzial", "punkty", "przyrosty", "roznica", "znaki", "wniosek".
 * Stan (`params` / `state` / `controls`): funkcja, przedzial ("lewy" | "prawy" | "brak"), x1, x2 (przeciąganie
 *   uchwytów zmienia je przez setValue – w lekcji najlepiej jako suwaki).
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { Label } from "./trygonometria-trojkata-wspolne";
import { Siatka, Uchwyt, clamp, krokPodzialki, num, osie, useClipId, useDrag } from "./wykladnicza-hiperbola-i-ciagi-wspolne";

const EPS = 1e-9;

interface Czynnik {
  t: string;
  v: (x1: number, x2: number) => number;
}
interface Funkcja {
  wzor: string;
  f: (x: number) => number;
  /** miejsce poza dziedziną (asymptota pionowa) albo granica przedziałów monotoniczności */
  granica: number;
  asymptota: boolean;
  /** przedziały: [od, do, domknięty przy granicy] */
  lewy: string;
  prawy: string;
  stala: number;
  licznik: Czynnik[];
  mianownik: Czynnik[];
  widok: [number, number, number, number];
}

const FUNKCJE: Record<string, Funkcja> = {
  wymierna: {
    wzor: "f(x) = (x − 1)/(x + 2)",
    f: (x) => (x - 1) / (x + 2),
    granica: -2,
    asymptota: true,
    lewy: "(−∞; −2)",
    prawy: "(−2; +∞)",
    stala: 3,
    licznik: [{ t: "x₂ − x₁", v: (a, b) => b - a }],
    mianownik: [
      { t: "x₁ + 2", v: (a) => a + 2 },
      { t: "x₂ + 2", v: (_a, b) => b + 2 },
    ],
    widok: [-9, 5, -6, 8],
  },
  kwadratowa: {
    wzor: "f(x) = x² − 4x",
    f: (x) => x * x - 4 * x,
    granica: 2,
    asymptota: false,
    lewy: "(−∞; 2⟩",
    prawy: "⟨2; +∞)",
    stala: 1,
    licznik: [
      { t: "x₂ − x₁", v: (a, b) => b - a },
      { t: "x₁ + x₂ − 4", v: (a, b) => a + b - 4 },
    ],
    mianownik: [],
    widok: [-2, 7, -5, 12],
  },
  hiperbola: {
    wzor: "f(x) = 2/x",
    f: (x) => 2 / x,
    granica: 0,
    asymptota: true,
    lewy: "(−∞; 0)",
    prawy: "(0; +∞)",
    stala: -2,
    licznik: [{ t: "x₂ − x₁", v: (a, b) => b - a }],
    mianownik: [
      { t: "x₁", v: (a) => a },
      { t: "x₂", v: (_a, b) => b },
    ],
    widok: [-6, 6, -5, 5],
  },
};

const znakT = (v: number) => (Math.abs(v) < EPS ? "= 0" : v > 0 ? "> 0" : "< 0");

/** Ułamek w SVG: licznik nad kreską, mianownik pod nią. Zwraca szerokość. */
function szer(t: string, fs: number) {
  return t.length * fs * 0.56;
}

export default function MonotonicznoscZDefinicji() {
  const scene = useScene();
  const fKey = String(useSceneValue("funkcja", "wymierna"));
  const F = FUNKCJE[fKey] ?? FUNKCJE.wymierna!;
  const przedzial = String(useSceneValue("przedzial", "lewy"));
  const x1In = num(useSceneValue<unknown>("x1", -5), -5);
  const x2In = num(useSceneValue<unknown>("x2", -3), -3);
  const clipId = useClipId("mon");

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const narrow = size.w > 0 && size.w < 440;
  const H = narrow ? Math.round(clamp(size.h || 440, 400, 470)) : 480;
  const W = viewWidth(size, H, 330, 900);
  const fs = narrow ? 14 : 15;

  const [xs1, xs2] = useTween([x1In, x2In], 8, scene.motion > 0) as [number, number];
  const [xmin, xmax, ymin, ymax] = F.widok;

  /* ── układ: nagłówek, wykres, panel rachunku ── */
  const top = narrow ? 30 : 34;
  const panelH = narrow ? 156 : 132;
  const box = { x: narrow ? 12 : 16, y: top + 6, w: 0, h: 0 };
  box.w = W - box.x - (narrow ? 22 : 28);
  box.h = H - box.y - panelH - 10;
  const o = osie(box, xmin, xmax, ymin, ymax, false);
  const { X, Y } = o;
  const kx = krokPodzialki(xmax - xmin, narrow ? 8 : 14);
  const ky = krokPodzialki(ymax - ymin, narrow ? 6 : 9);

  /* ── wykres (gałęzie rozdzielone asymptotą) ── */
  const galezie: [number, number][] = F.asymptota
    ? [
        [xmin, F.granica - 1e-3],
        [F.granica + 1e-3, xmax],
      ]
    : [[xmin, xmax]];
  const sciezki = galezie.map(([p, q]) => {
    let d = "";
    const n = 240;
    for (let i = 0; i <= n; i++) {
      const x = p + ((q - p) * i) / n;
      const y = clamp(F.f(x), ymin - 40, ymax + 40);
      d += `${i ? "L" : "M"}${X(x).toFixed(1)},${Y(y).toFixed(1)}`;
    }
    return d;
  });

  /* ── przedział A ── */
  const pasA: [number, number] | null = przedzial === "lewy" ? [xmin, F.granica] : przedzial === "prawy" ? [F.granica, xmax] : null;
  const opisA = przedzial === "lewy" ? F.lewy : przedzial === "prawy" ? F.prawy : "";
  const wA = (x: number) =>
    przedzial === "lewy" ? (F.asymptota ? x < F.granica - EPS : x <= F.granica + EPS) : przedzial === "prawy" ? (F.asymptota ? x > F.granica + EPS : x >= F.granica - EPS) : true;

  /* ── rachunek z wartości docelowych ── */
  const okDziedzina = !F.asymptota || (Math.abs(x1In - F.granica) > EPS && Math.abs(x2In - F.granica) > EPS);
  const uporzadkowane = x1In < x2In - EPS;
  const y1 = okDziedzina ? F.f(x1In) : NaN;
  const y2 = okDziedzina ? F.f(x2In) : NaN;
  const roznica = y2 - y1;
  const czynL = F.licznik.map((c) => ({ t: c.t, v: c.v(x1In, x2In) }));
  const czynM = F.mianownik.map((c) => ({ t: c.t, v: c.v(x1In, x2In) }));
  const obaWA = wA(x1In) && wA(x2In);
  const poDwochStronach = F.asymptota && (x1In - F.granica) * (x2In - F.granica) < 0;

  let wniosek: { t: string; c: string };
  if (!okDziedzina) wniosek = { t: "punkt poza dziedziną – wybierz inne x", c: P.warn };
  else if (!uporzadkowane) wniosek = { t: "ustaw x₁ < x₂", c: P.warn };
  else if (Math.abs(roznica) < 1e-9) wniosek = { t: "f(x₂) − f(x₁) = 0 – wartości równe", c: P.muted };
  else if (roznica > 0) wniosek = { t: "różnica > 0, więc f(x₁) < f(x₂)", c: P.accent };
  else wniosek = { t: "różnica < 0, więc f(x₁) > f(x₂)", c: P.warn };
  const ok2 = okDziedzina && uporzadkowane && Math.abs(roznica) >= 1e-9;
  const uwaga: { t: string; c: string } | null = poDwochStronach
    ? { t: `x₁, x₂ po obu stronach ${liczba(F.granica)} – dwa przedziały`, c: P.warn }
    : !obaWA && pasA
      ? { t: `punkt poza przedziałem A = ${opisA}`, c: P.warn }
      : ok2 && pasA
        ? { t: roznica > 0 ? "tak jest w funkcji rosnącej" : "tak jest w funkcji malejącej", c: P.muted }
        : null;

  const drag1 = useDrag(svgRef, (p) => {
    const nx = clamp(Math.round(o.odX(p.x) * 2) / 2, xmin, xmax);
    if (Math.abs(nx - x1In) > EPS) scene.setValue("x1", nx);
  });
  const drag2 = useDrag(svgRef, (p) => {
    const nx = clamp(Math.round(o.odX(p.x) * 2) / 2, xmin, xmax);
    if (Math.abs(nx - x2In) > EPS) scene.setValue("x2", nx);
  });

  /* ── bieżące punkty do rysowania ── */
  const pkt = (x: number) => {
    const y = F.f(x);
    return Number.isFinite(y) && Math.abs(x - F.granica) > 1e-3 ? { x, y } : null;
  };
  const p1 = pkt(xs1);
  const p2 = pkt(xs2);
  const yAx = clamp(Y(0), box.y, box.y + box.h);
  const dodatnia = roznica > 0;
  const kolDy = dodatnia ? P.accent : P.warn;

  /* ── panel rachunku ── */
  const py0 = box.y + box.h + (narrow ? 22 : 26);
  const lewaStr = "f(x₂) − f(x₁) =";
  const stalaT = F.stala === 1 ? "" : F.stala === -1 ? "−" : liczba(F.stala);
  const wNawias = (t: string, ile: number) => (t.includes(" ") && (ile > 1 || stalaT) ? `(${t})` : t);
  const licznikT = `${stalaT}${czynL.map((c) => wNawias(c.t, czynL.length)).join("")}`;
  const mianT = czynM.length ? czynM.map((c) => (c.t.includes(" ") && czynM.length > 1 ? `(${c.t})` : c.t)).join("") : "";
  const fsF = fs;
  const wL = szer(lewaStr, fsF);
  const wFr = Math.max(szer(licznikT, fsF), szer(mianT, fsF));
  const fx0 = 14;
  const fracX = fx0 + wL + 10;
  const fracY = py0 + (mianT ? 14 : 4);
  const chips = [...czynL, ...czynM];
  const chipY = py0 + (mianT ? 44 : 28);

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${F.wzor}: znak różnicy f(x₂) − f(x₁)`}>
      <defs>
        <clipPath id={clipId}>
          <rect x={box.x} y={box.y} width={box.w} height={box.h} />
        </clipPath>
      </defs>

      <text x={14} y={narrow ? 21 : 24} fontSize={fs + 1} fontWeight={700} fill={P.text} fontFamily={FONT} pointerEvents="none">
        {F.wzor}
        {pasA && <tspan fill={P.accent} fontWeight={600}>{`   A = ${opisA}`}</tspan>}
      </text>

      <Siatka o={o} krokX={kx} krokY={ky} fs={fs - 1} />

      <g clipPath={`url(#${clipId})`}>
        <SvgPart id="przedzial" anchor={pasA ? [X((Math.max(pasA[0], xmin) + Math.min(pasA[1], xmax)) / 2), box.y + 18] : [box.x + 30, box.y + 20]}>
          {pasA && (
            <g pointerEvents="none">
              <rect x={X(pasA[0])} y={box.y} width={X(pasA[1]) - X(pasA[0])} height={box.h} fill={P.accent} fillOpacity={0.06} />
              <line x1={X(pasA[0])} y1={yAx} x2={X(pasA[1])} y2={yAx} stroke={P.accent} strokeWidth={5} strokeOpacity={0.55} />
            </g>
          )}
          {F.asymptota && <line x1={X(F.granica)} y1={box.y} x2={X(F.granica)} y2={box.y + box.h} stroke={P.warn} strokeWidth={1.6} strokeDasharray="6 6" />}
        </SvgPart>

        <SvgPart id="wykres" anchor={[X(xmax - (xmax - xmin) * 0.08), Y(clamp(F.f(xmax - (xmax - xmin) * 0.08), ymin + 1, ymax - 1)) - 22]}>
          {sciezki.map((d, i) => (
            <path key={i} d={d} fill="none" stroke={P.text} strokeWidth={3} strokeLinejoin="round" />
          ))}
        </SvgPart>

        <SvgPart id="przyrosty" anchor={p1 && p2 ? [X((p1.x + p2.x) / 2), Y(p1.y) + 22] : [box.x + 40, box.y + 40]}>
          {p1 && p2 && uporzadkowane && (
            <g pointerEvents="none">
              <line x1={X(p1.x)} y1={Y(p1.y)} x2={X(p2.x)} y2={Y(p1.y)} stroke={P.x} strokeWidth={3} />
              <line x1={X(p2.x)} y1={Y(p1.y)} x2={X(p2.x)} y2={Y(p2.y)} stroke={kolDy} strokeWidth={3.4} />
              <path
                d={`M${X(p2.x)},${Y(p2.y)} l-6,${dodatnia ? 10 : -10} h12 Z`}
                fill={kolDy}
                opacity={Math.abs(Y(p2.y) - Y(p1.y)) > 14 ? 1 : 0}
              />
            </g>
          )}
        </SvgPart>

        <SvgPart id="punkty" anchor={p2 ? [X(p2.x) + 22, Y(p2.y) - 18] : [box.x + 40, box.y + 40]}>
          <g pointerEvents="none">
            {[p1, p2].map((q, i) =>
              q ? (
                <g key={i}>
                  <line x1={X(q.x)} y1={Y(q.y)} x2={X(q.x)} y2={yAx} stroke={P.muted} strokeWidth={1.2} strokeDasharray="3 4" />
                  <circle cx={X(q.x)} cy={Y(q.y)} r={6} fill={P.text} stroke="#0b0a1c" strokeWidth={2} />
                  <Label x={X(q.x) + (i ? 10 : -10)} y={Y(q.y) - 14} size={fs - 1} color={P.text} anchor={i ? "start" : "end"}>
                    {`f(x${i ? "₂" : "₁"}) = ${liczba(F.f(q.x), 2)}`}
                  </Label>
                </g>
              ) : null,
            )}
          </g>
        </SvgPart>
      </g>

      {/* uchwyty x₁, x₂ na osi */}
      {[
        { x: xs1, d: drag1, t: "x₁" },
        { x: xs2, d: drag2, t: "x₂" },
      ].map((h, i) => (
        <g key={i}>
          <g {...h.d}>
            <Uchwyt x={X(clamp(h.x, xmin, xmax))} y={yAx} kolor={P.x} r={6.5} />
          </g>
          <Label x={clamp(X(h.x), box.x + 30, box.x + box.w - 30)} y={box.y + box.h - 11} size={fs - 1} color={P.x} weight={700}>
            {`${h.t} = ${liczba(i ? x2In : x1In, 2)}`}
          </Label>
        </g>
      ))}

      {/* ── różnica jako ułamek ── */}
      <SvgPart id="roznica" anchor={[Math.min(W - 24, fracX + wFr + 26), fracY - 2]}>
        <g fontFamily={FONT} pointerEvents="none">
          <text x={fx0} y={fracY} dy="0.35em" fontSize={fsF} fill={P.text} fontWeight={600}>
            {lewaStr}
          </text>
          {mianT ? (
            <>
              <text x={fracX + wFr / 2} y={fracY - 9} textAnchor="middle" fontSize={fsF} fill={P.text} fontWeight={600}>
                {licznikT}
              </text>
              <line x1={fracX} y1={fracY} x2={fracX + wFr} y2={fracY} stroke={P.text} strokeWidth={1.4} />
              <text x={fracX + wFr / 2} y={fracY + 19} textAnchor="middle" fontSize={fsF} fill={P.text} fontWeight={600}>
                {mianT}
              </text>
            </>
          ) : (
            <text x={fracX} y={fracY} dy="0.35em" fontSize={fsF} fill={P.text} fontWeight={600}>
              {licznikT}
            </text>
          )}
        </g>
      </SvgPart>

      {/* ── znaki czynników ── */}
      <SvgPart id="znaki" anchor={[W - 24, chipY + 10]}>
        <g fontFamily={FONT} pointerEvents="none">
          {(() => {
            let cx = 14;
            let cy = chipY;
            const out: ReactNode[] = [];
            chips.forEach((c, i) => {
              const t = `${c.t} = ${liczba(c.v, 2)} ${znakT(c.v)}`;
              const w = szer(t, fs - 1) + 14;
              if (cx + w > W - 10) {
                cx = 14;
                cy += 26;
              }
              const col = !okDziedzina ? P.muted : Math.abs(c.v) < EPS ? P.warn : c.v > 0 ? P.accent : P.x;
              out.push(
                <g key={i}>
                  <rect x={cx} y={cy} width={w} height={22} rx={11} fill={col} fillOpacity={0.12} stroke={col} strokeOpacity={0.6} />
                  <text x={cx + w / 2} y={cy + 11} dy="0.35em" textAnchor="middle" fontSize={fs - 1} fill={col} fontWeight={600}>
                    {t}
                  </text>
                </g>,
              );
              cx += w + 8;
            });
            return out;
          })()}
        </g>
      </SvgPart>

      {/* ── wniosek ── */}
      <SvgPart id="wniosek" anchor={[W - 24, H - 20]}>
        <g fontFamily={FONT} pointerEvents="none">
          <text x={14} y={H - (uwaga ? 30 : 12)} fontSize={fs} fontWeight={700} fill={wniosek.c}>
            {wniosek.t}
          </text>
          {uwaga && (
            <text x={14} y={H - 10} fontSize={fs - 1} fontWeight={500} fill={uwaga.c}>
              {uwaga.t}
            </text>
          )}
        </g>
      </SvgPart>
    </SvgStage>
  );
}
