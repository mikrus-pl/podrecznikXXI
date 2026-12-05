/**
 * Układ „krzywa + prosta” i powrót z podstawienia (SVG) – zespół R2b, LO 2 rozszerzony
 * „Równania sprowadzalne podstawieniem i układy prowadzące do równania kwadratowego”.
 *
 * Tryb "uklad": krzywa drugiego stopnia (`krzywa`: parabola y = pa·x² + pb·x + pc, okrąg x² + y² = r²,
 *   hiperbola xy = k) i prosta y = ma·x + n (przeciągana w górę i w dół za kółko albo suwakiem `n` –
 *   zostaje równoległa). Rozwiązania układu to punkty wspólne: po podstawieniu y z prostej do krzywej
 *   wychodzi równanie kwadratowe (skrócone przez wspólny dzielnik, jak w lekcji), a znak jego Δ mówi, ile jest par:
 *   dwie (sieczna), jedna (styczna), zero (prosta mija krzywą). Pary (x, y) podpisane przy punktach.
 *   Te same jednostki na obu osiach (okrąg jest okrągły).
 * Tryb "podstawienie": wykres t = W(x) dla bloku W (`blok`: "x2" – t = x², "pierwiastek" – t = √x,
 *   "modul" – t = |x|, "x2-3x" – t = x² − 3x, "odwrotnosc" – t = 1/x) i proste t = t₁, t = t₂ – pierwiastki
 *   równania pomocniczego ta·t² + tb·t + tc = 0. Każda prosta t = tᵢ trafia w wykres tyle razy, ile rozwiązań
 *   ma równanie W(x) = tᵢ; prosta w zakazanym pasie (t < 0 dla x², √x, |x|; t < −9/4 dla x² − 3x; t = 0 dla 1/x)
 *   nie trafia w nic – to jest powód odrzucenia. `etap`: 0 – równanie i wykres bloku, 1 – proste t₁, t₂
 *   (✓ / ✗), 2 – rozwiązania x na osi i zapis. `sonda: true` – dodatkowa prosta t = `t` (suwak) z liczbą rozwiązań.
 * Tryb "okregi" (zespół M1c, LO 1 rozsz. „uklady-rownan-liniowo-kwadratowych-i-okregow”; pozostałe tryby bez zmian):
 *   dwa okręgi (1) o środku (a1, b1) i promieniu r1 (biały) oraz (2) o środku (a2, b2) i promieniu r2 (fiolet),
 *   u góry ich równania w postaci x² + y² + Dx + Ey = F. `etap`: 0 – same okręgi (w panelu środki i promienie),
 *   1 – równanie (1) − (2): kwadraty znikają, zostaje prosta (skrócona przez wspólny dzielnik), narysowana –
 *   przechodzi przez punkty wspólne okręgów; 2 – podstawienie prostej do (1), Δ i pary (x, y) przy punktach.
 *   Okręgi współśrodkowe: po odjęciu zostaje 0 = liczba (sprzeczność albo tożsamość) – prostej nie ma.
 *
 * Elementy (id → YAML `parts`):
 *   uklad: "krzywa", "prosta", "punkty", "rachunek";
 *   podstawienie: "wykres-t", "zakazane", "proste-t", "rozwiazania-x", "sonda", "rachunek";
 *   okregi: "okrag-1", "okrag-2", "prosta", "punkty", "rachunek".
 * Stan (`params` / `state` / `controls`): tryb ("uklad" | "podstawienie");
 *   uklad: krzywa ("parabola" | "okrag" | "hiperbola"), pa, pb, pc, r, k, ma (nachylenie prostej), n (wyraz wolny
 *   prostej; przeciąganie zmienia go przez setValue – w lekcji `n` musi być suwakiem `controls`), xmin, xmax,
 *   ymin, ymax (kadr – rozszerza się tak, żeby jednostki były równe), krok (dokładność przeciągania, 0,5);
 *   podstawienie: blok, ta, tb, tc, etap (0–2), sonda (bool), t (wartość sondy);
 *   okregi: a1, b1, r1, a2, b2, r2 (domyślnie przykład z lekcji: (1, 2), 2 i (3, 4), 2), etap (0–2), xmin, xmax,
 *   ymin, ymax (kadr, równe jednostki).
 */
import type { RefObject } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, FONT_DISPLAY, P, liczba, useElementSize, viewWidth } from "./plansza";
import { Osie, krokPodpisow, sciezka, trojmian, ulamekKrotko, ulamekLubPrzyblizenie, useDragSvg } from "./parabola-z-parametrem-viete-wspolne";

const H = 460;
const TLO = "#0b0a17";
const num = (v: unknown, d: number) => {
  const n = Number(v);
  return v === null || v === undefined || v === "" || !Number.isFinite(n) ? d : n;
};
const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const calk = (v: number) => Math.abs(v - Math.round(v)) < 1e-9;

/** Pierwiastki ax² + bx + c = 0 (a może być 0 – wtedy równanie liniowe). */
function pierwiastki(a: number, b: number, c: number): { xs: number[]; delta: number | null } {
  if (Math.abs(a) < 1e-12) return { xs: Math.abs(b) < 1e-12 ? [] : [-c / b], delta: null };
  const d = b * b - 4 * a * c;
  if (Math.abs(d) < 1e-9) return { xs: [-b / (2 * a)], delta: 0 };
  if (d < 0) return { xs: [], delta: d };
  const s = Math.sqrt(d);
  return { xs: [(-b - s) / (2 * a), (-b + s) / (2 * a)].sort((u, v) => u - v), delta: d };
}

/** Para (x, y): przecinek między liczbami całkowitymi, średnik przy ułamkach dziesiętnych; „≈”, gdy przybliżona. */
function para(x: number, y: number): string {
  const ax = ulamekLubPrzyblizenie(x);
  const ay = ulamekLubPrzyblizenie(y);
  const przybl = ax.startsWith("≈") || ay.startsWith("≈");
  const sx = ulamekKrotko(x);
  const sy = ulamekKrotko(y);
  const sep = sx.includes(",") || sy.includes(",") ? "; " : ", ";
  return `${przybl ? "≈ " : ""}(${sx}${sep}${sy})`;
}

function prostaZapis(ma: number, n: number): string {
  const ladna = (v: number) => Math.abs(v * 100 - Math.round(v * 100)) < 1e-7;
  const rel = ladna(n) && ladna(ma) ? "=" : "≈";
  const ax = Math.abs(ma) < 1e-12 ? "" : ma === 1 ? "x" : ma === -1 ? "−x" : `${liczba(ma)}x`;
  if (!ax) return `y ${rel} ${liczba(n)}`;
  if (Math.abs(n) < 1e-12) return `y ${rel} ${ax}`;
  return `y ${rel} ${ax} ${n < 0 ? "−" : "+"} ${liczba(Math.abs(n))}`;
}

/* ───────────────────────── tryb „podstawienie” ───────────────────────── */

type Blok = "x2" | "pierwiastek" | "modul" | "x2-3x" | "odwrotnosc";
const BLOKI: Record<Blok, { W: (x: number) => number; ok: (x: number) => boolean; nazwa: string; kw: string; xr: [number, number]; tr: [number, number]; dol: number | null; warunek: string; xz: (t: number) => number[] }> = {
  x2: { W: (x) => x * x, ok: () => true, nazwa: "x²", kw: "x⁴", xr: [-5, 5], tr: [-5, 11], dol: 0, warunek: "t ≥ 0", xz: (t) => (t > 1e-12 ? [-Math.sqrt(t), Math.sqrt(t)] : Math.abs(t) <= 1e-12 ? [0] : []) },
  pierwiastek: { W: (x) => Math.sqrt(x), ok: (x) => x >= 0, nazwa: "√x", kw: "x", xr: [-3, 30], tr: [-5, 7], dol: 0, warunek: "t ≥ 0", xz: (t) => (t >= -1e-12 ? [Math.max(0, t) ** 2] : []) },
  modul: { W: (x) => Math.abs(x), ok: () => true, nazwa: "|x|", kw: "x²", xr: [-6, 6], tr: [-3, 7], dol: 0, warunek: "t ≥ 0", xz: (t) => (t > 1e-12 ? [-t, t] : Math.abs(t) <= 1e-12 ? [0] : []) },
  "x2-3x": {
    W: (x) => x * x - 3 * x,
    ok: () => true,
    nazwa: "(x² − 3x)",
    kw: "(x² − 3x)²",
    xr: [-3, 6],
    tr: [-4, 8],
    dol: -9 / 4,
    warunek: "t ≥ −9/4 (najmniejsza wartość)",
    xz: (t) => {
      const d = 9 + 4 * t;
      if (d < -1e-12) return [];
      if (Math.abs(d) <= 1e-12) return [1.5];
      return [(3 - Math.sqrt(d)) / 2, (3 + Math.sqrt(d)) / 2];
    },
  },
  odwrotnosc: { W: (x) => 1 / x, ok: (x) => Math.abs(x) > 1e-9, nazwa: "1/x", kw: "1/x²", xr: [-2, 2], tr: [-5, 5], dol: null, warunek: "t ≠ 0", xz: (t) => (Math.abs(t) > 1e-12 ? [1 / t] : []) },
};

/** Zapis równania wyjściowego: ta·B² + tb·B + tc = 0 dla bloku B. */
function rownanieZBlokiem(blok: Blok, ta: number, tb: number, tc: number): string {
  const b = BLOKI[blok];
  const out: string[] = [];
  const term = (k: number, s: string, ulamek: boolean) => {
    if (Math.abs(k) < 1e-12) return;
    const abs = Math.abs(k);
    let body: string;
    if (ulamek && s) body = `${liczba(abs)}/${s.replace("1/", "")}`;
    else body = abs === 1 && s ? s : `${liczba(abs)}${s}`;
    out.push(out.length ? `${k < 0 ? "−" : "+"} ${body}` : `${k < 0 ? "−" : ""}${body}`);
  };
  const ul = blok === "odwrotnosc";
  term(ta, b.kw, ul);
  term(tb, b.nazwa, ul);
  term(tc, "", false);
  return `${out.join(" ")} = 0`;
}

function Podstawienie({ W, wide, fz, svgRef }: { W: number; wide: boolean; fz: number; svgRef: RefObject<SVGSVGElement | null> }) {
  const scene = useScene();
  const blokIn = String(useSceneValue("blok", "x2"));
  const ta = num(useSceneValue("ta", 1), 1);
  const tb = num(useSceneValue("tb", -7), -7);
  const tc = num(useSceneValue("tc", -18), -18);
  const etap = Math.max(0, Math.min(2, Math.round(num(useSceneValue("etap", 2), 2))));
  const sonda = useSceneValue<unknown>("sonda", false) === true;
  const tS = num(useSceneValue("t", 4), 4);
  const blok: Blok = blokIn in BLOKI ? (blokIn as Blok) : "x2";
  const B0 = BLOKI[blok];

  const L = wide ? 30 : 16;
  const R = wide ? W - 320 : W - 18;
  const T = wide ? 66 : 82;
  const Bp = wide ? H - 34 : 300;
  const pw = R - L;
  const ph = Bp - T;
  const [xmin, xmax] = B0.xr;
  const [tmin, tmax] = B0.tr;
  const X = (v: number) => L + ((v - xmin) / (xmax - xmin)) * pw;
  const Y = (v: number) => Bp - ((v - tmin) / (tmax - tmin)) * ph;
  const fromY = (py: number) => tmin + ((Bp - py) / ph) * (tmax - tmin);
  const fs = 13 * fz;

  const { xs: ts } = pierwiastki(ta, tb, tc);
  const tLines = ts.map((t) => ({ t, xs: B0.xz(t).filter((x) => B0.ok(x)) }));
  const wszystkieX = [...new Set(tLines.flatMap((l) => l.xs).map((x) => Math.round(x * 1e9) / 1e9))].sort((u, v) => u - v);

  const galezie: [number, number][] = blok === "odwrotnosc" ? [[xmin, -0.02], [0.02, xmax]] : blok === "pierwiastek" ? [[0, xmax]] : [[xmin, xmax]];
  const dW = galezie.map(([a, b]) => sciezka(B0.W, a, b, X, Y, (tmax - tmin) * 4, 300, B0.ok)).join(" ");

  const dragT = useDragSvg(svgRef, (pt) => {
    const v = Math.round(Math.max(tmin, Math.min(tmax, fromY(pt.y))) * 2) / 2;
    if (v !== tS) scene.setValue("t", v);
  });
  const sondaXs = B0.xz(tS).filter((x) => B0.ok(x));
  // podpis sondy: w najszerszej luce między punktami wspólnymi (nie na wykresie); pod prostą, gdy prosta leży tuż pod osią x
  const sondaTxt = `t = ${liczba(tS)}: ${sondaXs.length === 0 ? "brak x" : sondaXs.length === 1 ? "jedno x" : "dwa x"}`;
  const sondaLab = (() => {
    const ys = Y(tS) - Y(0) > 0 && Y(tS) - Y(0) < 36 ? Y(tS) + 21 * fz * 0.85 : Y(tS) - 8;
    const xsPx = sondaXs.filter((x) => x >= xmin && x <= xmax).map(X).sort((a, b) => a - b);
    if (!xsPx.length) return { x: L + 46, y: ys, anchor: "start" as const };
    const brzegi = [L + 40, ...xsPx, R];
    let best = 0;
    for (let i = 1; i < brzegi.length - 1; i++) if (brzegi[i + 1]! - brzegi[i]! > brzegi[best + 1]! - brzegi[best]!) best = i;
    return { x: (brzegi[best]! + brzegi[best + 1]!) / 2, y: ys, anchor: "middle" as const };
  })();

  // panel
  type Row = { t: string; c: string; bold?: boolean };
  const rows: Row[] = [];
  rows.push({ t: `t = ${B0.nazwa.replace(/^\((.*)\)$/, "$1")},  ${B0.warunek}`, c: P.y, bold: true });
  rows.push({ t: `${trojmian(ta, tb, tc, "t")} = 0`, c: P.text, bold: true });
  if (etap >= 1) {
    if (!ts.length) rows.push({ t: "brak t – równanie pomocnicze bez rozwiązań", c: P.warn, bold: true });
    else rows.push({ t: tLines.map((l, i) => `t${ts.length > 1 ? (i ? "₂" : "₁") : "₀"} = ${ulamekLubPrzyblizenie(l.t)} ${l.xs.length ? "✓" : "✗"}`).join("   "), c: P.text, bold: true });
  }
  if (etap >= 2) {
    for (const l of tLines) {
      if (!l.xs.length) continue;
      rows.push({ t: `${B0.nazwa.replace(/^\((.*)\)$/, "$1")} = ${ulamekKrotko(l.t)} → x = ${l.xs.map(ulamekKrotko).join(" lub x = ")}`, c: P.muted });
    }
    rows.push({ t: wszystkieX.length ? `x ∈ {${wszystkieX.map(ulamekKrotko).join(", ")}}` : "x ∈ ∅ – brak rozwiązań", c: wszystkieX.length ? P.accent : P.warn, bold: true });
  }
  const panelX = wide ? W - 300 : 16;
  const panelW = wide ? 286 : W - 32;
  const rowH = wide ? 30 : 24;
  const py0 = wide ? 96 : Bp + 36;
  const fsRow = wide ? 17 : 14.5 * fz;
  const rowFs = (t: string) => Math.min(fsRow, panelW / Math.max(1, t.length * 0.56));
  const naglowek = rownanieZBlokiem(blok, ta, tb, tc);

  const pasDol = B0.dol;
  return (
    <>
      <text x={18} y={38} fontSize={Math.min(22, (W - 30) / Math.max(1, naglowek.length * 0.6))} fontWeight={700} fill={P.text} fontFamily={FONT_DISPLAY} pointerEvents="none">
        {naglowek}
      </text>
      {!wide && (
        <text x={18} y={66} fontSize={15 * fz * 0.9} fontWeight={600} fill={P.muted} fontFamily={FONT} pointerEvents="none">
          oś pionowa: t = {B0.nazwa.replace(/^\((.*)\)$/, "$1")}
        </text>
      )}
      <defs>
        <clipPath id="upp-t">
          <rect x={L} y={T - 4} width={pw} height={ph + 8} />
        </clipPath>
      </defs>

      {/* zakazany pas wartości t */}
      <SvgPart id="zakazane" anchor={[R - 28, pasDol !== null ? Math.min(Bp - 16, (Y(pasDol) + Bp) / 2) : Y(0) - 20]}>
        {pasDol !== null ? (
          <g>
            <rect x={L} y={Y(pasDol)} width={pw} height={Bp - Y(pasDol)} fill={P.warn} fillOpacity={0.09} />
            <line x1={L} x2={R} y1={Y(pasDol)} y2={Y(pasDol)} stroke={P.warn} strokeWidth={1.2} strokeOpacity={0.6} strokeDasharray="5 5" />
            <text x={R - 6} y={Bp - 8} textAnchor="end" fontSize={12.5 * fz} fontWeight={700} fill={P.warn} fontFamily={FONT} pointerEvents="none">
              {blok === "x2-3x" ? "t < −9/4: tu wykres nie sięga" : "t < 0: tu wykres nie sięga"}
            </text>
          </g>
        ) : (
          <g>
            <line x1={L} x2={R} y1={Y(0)} y2={Y(0)} stroke={P.warn} strokeWidth={5} strokeOpacity={0.35} />
            <text x={X(xmin) + 8} y={Y(0) + 22} fontSize={12.5 * fz} fontWeight={700} fill={P.warn} fontFamily={FONT} pointerEvents="none">
              t = 0: tu wykres nie sięga
            </text>
          </g>
        )}
      </SvgPart>

      <Osie L={L} R={R} T={T} B={Bp} X={X} Y={Y} xmin={xmin} xmax={xmax} ymin={tmin} ymax={tmax} dx={krokPodpisow(xmax - xmin, pw, 14)} dy={1} lx={krokPodpisow(xmax - xmin, pw, 26 * fz)} ly={krokPodpisow(tmax - tmin, ph, 24 * fz)} fs={fs} yName="t" />

      <SvgPart id="wykres-t" anchor={[X(xmax * 0.72) + 16, Y(Math.min(tmax * 0.8, B0.W(xmax * 0.72))) - 8]}>
        <g clipPath="url(#upp-t)">
          <path d={dW} fill="none" stroke={P.y} strokeWidth={3.8} strokeLinecap="round" strokeLinejoin="round" />
          <path d={dW} fill="none" stroke="transparent" strokeWidth={20} />
        </g>
      </SvgPart>

      {/* proste t = t₁, t₂ */}
      {etap >= 1 && (
        <SvgPart id="proste-t" anchor={[L + 30, Y(Math.max(tmin + 0.5, Math.min(tmax - 0.5, ts[ts.length - 1] ?? 0))) - 22]}>
          {tLines.map((l, i) =>
            l.t >= tmin && l.t <= tmax ? (
              <g key={i}>
                <line x1={L} x2={R} y1={Y(l.t)} y2={Y(l.t)} stroke={l.xs.length ? P.accent : P.warn} strokeWidth={2.6} strokeDasharray={l.xs.length ? undefined : "8 6"} />
                <text x={l.t < 0 ? L + 6 : R - 6} y={l.t < 0 ? Y(l.t) + 20 : Y(l.t) - 8} textAnchor={l.t < 0 ? "start" : "end"} fontSize={14.5 * fz} fontWeight={700} fill={l.xs.length ? P.accent : P.warn} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke" pointerEvents="none">
                  t{ts.length > 1 ? (i ? "₂" : "₁") : "₀"} = {ulamekLubPrzyblizenie(l.t)} {l.xs.length ? "✓" : "✗"}
                </text>
              </g>
            ) : (
              <text key={i} x={R - 6} y={l.t > tmax ? T + 16 : Bp - 28} textAnchor="end" fontSize={13 * fz} fontWeight={700} fill={l.xs.length ? P.accent : P.warn} fontFamily={FONT} pointerEvents="none">
                t = {ulamekLubPrzyblizenie(l.t)} poza kadrem {l.t > tmax ? "↑" : "↓"}
              </text>
            ),
          )}
        </SvgPart>
      )}

      {/* rozwiązania x */}
      {etap >= 2 && (
        <SvgPart id="rozwiazania-x" anchor={[X(wszystkieX[wszystkieX.length - 1] ?? 0) + 22, Y(0) + 34]}>
          {tLines.flatMap((l, i) =>
            l.xs
              .filter((x) => x >= xmin && x <= xmax && l.t >= tmin && l.t <= tmax)
              .map((x, j) => (
                <g key={`${i}-${j}`} pointerEvents="none">
                  <line x1={X(x)} x2={X(x)} y1={Y(l.t)} y2={Y(0)} stroke={P.accent} strokeWidth={1.5} strokeDasharray="3 4" />
                  <circle cx={X(x)} cy={Y(l.t)} r={6.5} fill={P.accent} stroke={TLO} strokeWidth={2} />
                  <circle cx={X(x)} cy={Y(0)} r={7} fill={P.accent} stroke={TLO} strokeWidth={2} />
                  <text x={X(x)} y={Y(0) + 24 * fz * 0.85} textAnchor="middle" fontSize={14 * fz} fontWeight={700} fill={P.accent} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke">
                    {ulamekKrotko(x)}
                  </text>
                </g>
              )),
          )}
        </SvgPart>
      )}

      {/* sonda */}
      {sonda && (
        <SvgPart id="sonda" anchor={[L + 24, Y(tS) + 26]}>
          <line x1={L} x2={R} y1={Y(tS)} y2={Y(tS)} stroke={P.x} strokeWidth={2.2} strokeDasharray="10 5" />
          <text x={sondaLab.x} y={sondaLab.y} textAnchor={sondaLab.anchor} fontSize={14 * fz} fontWeight={700} fill={P.x} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke" pointerEvents="none">
            {sondaTxt}
          </text>
          {sondaXs.filter((x) => x >= xmin && x <= xmax).map((x, i) => (
            <circle key={i} cx={X(x)} cy={Y(tS)} r={6} fill={TLO} stroke={P.x} strokeWidth={2.5} pointerEvents="none" />
          ))}
        </SvgPart>
      )}
      {sonda && (
        <g {...dragT} role="slider" aria-label="Wartość t – przeciągnij w górę lub w dół" aria-valuenow={tS}>
          <circle cx={L + 16} cy={Y(tS)} r={20} fill="transparent" />
          <circle cx={L + 16} cy={Y(tS)} r={10} fill={TLO} stroke={P.x} strokeWidth={3} pointerEvents="none" />
        </g>
      )}

      {/* panel */}
      <SvgPart id="rachunek" anchor={[panelX + panelW - 12, py0 - 26]}>
        <rect x={panelX - 6} y={py0 - rowH + 2} width={panelW} height={rows.length * rowH + 4} fill="transparent" />
        {rows.map((r, i) => (
          <text key={i} x={panelX} y={py0 + i * rowH} fontSize={rowFs(r.t)} fontWeight={r.bold ? 700 : 600} fill={r.c} fontFamily={FONT} pointerEvents="none" style={{ fontVariantNumeric: "tabular-nums" }}>
            {r.t}
          </text>
        ))}
      </SvgPart>
    </>
  );
}

/* ───────────────────────── tryb „układ” ───────────────────────── */

type Krzywa = "parabola" | "okrag" | "hiperbola";

function Uklad({ W, wide, fz, svgRef }: { W: number; wide: boolean; fz: number; svgRef: RefObject<SVGSVGElement | null> }) {
  const scene = useScene();
  const krzywaIn = String(useSceneValue("krzywa", "okrag"));
  const pa = num(useSceneValue("pa", 1), 1);
  const pb = num(useSceneValue("pb", 0), 0);
  const pc = num(useSceneValue("pc", -4), -4);
  const r = Math.max(0.5, num(useSceneValue("r", 5), 5));
  const k = num(useSceneValue("k", 6), 6);
  const ma = num(useSceneValue("ma", 1), 1);
  const n = num(useSceneValue("n", 1), 1);
  const krok = Math.max(0.01, num(useSceneValue("krok", 0.5), 0.5));
  const krzywa: Krzywa = krzywaIn === "parabola" || krzywaIn === "hiperbola" ? krzywaIn : "okrag";
  const domyslny: Record<Krzywa, [number, number, number, number]> = { okrag: [-8, 8, -8, 8], parabola: [-6, 6, -6, 10], hiperbola: [-2, 13, -2, 13] };
  const d0 = domyslny[krzywa];
  const xmin0 = num(useSceneValue("xmin", d0[0]), d0[0]);
  const xmax0 = num(useSceneValue("xmax", d0[1]), d0[1]);
  const ymin0 = num(useSceneValue("ymin", d0[2]), d0[2]);
  const ymax0 = num(useSceneValue("ymax", d0[3]), d0[3]);

  // równanie po podstawieniu y = ma·x + n
  let qa: number;
  let qb: number;
  let qc: number;
  if (krzywa === "parabola") {
    qa = pa;
    qb = pb - ma;
    qc = pc - n;
  } else if (krzywa === "okrag") {
    qa = 1 + ma * ma;
    qb = 2 * ma * n;
    qc = n * n - r * r;
  } else {
    qa = ma;
    qb = n;
    qc = -k;
  }
  // znak wiodący dodatni i skrócenie przez wspólny dzielnik (jak w lekcji: 2x² + 2x − 24 = 0 → x² + x − 12 = 0)
  if (qa < 0 || (Math.abs(qa) < 1e-12 && qb < 0)) {
    qa = -qa;
    qb = -qb;
    qc = -qc;
  }
  if (calk(qa) && calk(qb) && calk(qc)) {
    const g = gcd(gcd(Math.round(qa), Math.round(qb)), Math.round(qc));
    if (g > 1) {
      qa /= g;
      qb /= g;
      qc /= g;
    }
  }
  const { xs, delta } = pierwiastki(qa, qb, qc);
  const pary = xs.map((x) => [x, ma * x + n] as [number, number]);

  // kadr o równych jednostkach
  const L = wide ? 30 : 16;
  const R = wide ? W - 320 : W - 18;
  const T = wide ? 64 : 76;
  const B = wide ? H - 30 : 342;
  const pw = R - L;
  const ph = B - T;
  const s = Math.min(pw / (xmax0 - xmin0), ph / (ymax0 - ymin0));
  const cx = (xmin0 + xmax0) / 2;
  const cy = (ymin0 + ymax0) / 2;
  const xmin = cx - pw / (2 * s);
  const xmax = cx + pw / (2 * s);
  const ymin = cy - ph / (2 * s);
  const ymax = cy + ph / (2 * s);
  const X = (v: number) => L + (v - xmin) * s;
  const Y = (v: number) => B - (v - ymin) * s;
  const fromY = (py: number) => ymin + (B - py) / s;
  const fs = 13 * fz;
  const lab = krokPodpisow(xmax - xmin, pw, 26 * fz);
  const grid = lab >= 5 ? lab / 5 : 1;

  let dK = "";
  const lim = (ymax - ymin) * 4;
  if (krzywa === "parabola") dK = sciezka((x) => pa * x * x + pb * x + pc, xmin, xmax, X, Y, lim + Math.abs(ymax), 300);
  else if (krzywa === "okrag") dK = `M${X(r)},${Y(0)} A${r * s},${r * s} 0 1 0 ${X(-r)},${Y(0)} A${r * s},${r * s} 0 1 0 ${X(r)},${Y(0)} Z`;
  else {
    const g = (x: number) => k / x;
    const lewa = xmin < -0.01 ? sciezka(g, xmin, -0.01, X, Y, lim + Math.abs(ymax), 300) : "";
    const prawa = xmax > 0.01 ? sciezka(g, Math.max(0.01, xmin), xmax, X, Y, lim + Math.abs(ymax), 300) : "";
    dK = `${lewa} ${prawa}`;
  }
  const lineY = (x: number) => ma * x + n;

  const krzywaTxt = krzywa === "parabola" ? `y = ${trojmian(pa, pb, pc)}` : krzywa === "okrag" ? `x² + y² = ${liczba(r * r)}` : `xy = ${liczba(k)}`;
  const prostaTxt = prostaZapis(ma, n);
  const rodzaj = delta === null ? (xs.length ? "jedna" : "brak") : Math.abs(delta) < 1e-9 ? "styczna" : delta > 0 ? "dwie" : "brak";
  const rows: { t: string; c: string; bold?: boolean }[] = [];
  rows.push({ t: `po podstawieniu: ${trojmian(qa, qb, qc)} = 0`, c: P.text, bold: true });
  if (delta !== null) rows.push({ t: `Δ = ${liczba(qb * qb)} − ${qa * qc < 0 ? `(${liczba(4 * qa * qc)})` : liczba(4 * qa * qc)} = ${liczba(delta, 2)}`, c: rodzaj === "dwie" ? P.accent : rodzaj === "styczna" ? P.y : P.warn, bold: true });
  rows.push({
    t:
      rodzaj === "dwie"
        ? "Δ > 0 → dwie pary (x, y): sieczna"
        : rodzaj === "styczna"
          ? "Δ = 0 → jedna para: prosta styczna"
          : rodzaj === "jedna"
            ? "równanie liniowe → jedna para"
            : "brak par – prosta mija krzywą",
    c: rodzaj === "dwie" ? P.accent : rodzaj === "styczna" || rodzaj === "jedna" ? P.y : P.warn,
  });
  if (pary.length) rows.push({ t: pary.map(([x, y]) => para(x, y)).join(" i "), c: P.accent, bold: true });
  const panelX = wide ? W - 300 : 16;
  const panelW = wide ? 286 : W - 32;
  const rowH = wide ? 30 : 23;
  const py0 = wide ? 100 : B + 36;
  const fsRow = wide ? 17 : 14.5 * fz;
  const rowFs = (t: string) => Math.min(fsRow, panelW / Math.max(1, t.length * 0.56));
  const head = `${prostaTxt}   i   ${krzywaTxt}`;

  // uchwyt prostej: blisko końca widocznego kawałka prostej
  let lo = xmin + (xmax - xmin) * 0.05;
  let hi = xmax - (xmax - xmin) * 0.05;
  if (Math.abs(ma) > 1e-12) {
    const m1 = (ymin + (ymax - ymin) * 0.06 - n) / ma;
    const m2 = (ymax - (ymax - ymin) * 0.06 - n) / ma;
    lo = Math.max(lo, Math.min(m1, m2));
    hi = Math.min(hi, Math.max(m1, m2));
  }
  const xh = lo + (hi - lo) * 0.9;
  const yh = lineY(xh);
  const handleVisible = hi > lo && yh > ymin && yh < ymax;
  const dragN = useDragSvg(svgRef, (pt) => {
    const v = Math.round((fromY(pt.y) - ma * xh) / krok) * krok;
    const vv = Math.round(v * 1e6) / 1e6;
    if (vv !== n) scene.setValue("n", vv);
  });
  // kotwica krzywej
  const kx = krzywa === "okrag" ? -r * 0.7071 : krzywa === "hiperbola" ? Math.min(xmax * 0.8, Math.max(1, Math.sqrt(Math.abs(k)) * 1.8)) : xmin + (xmax - xmin) * 0.2;
  const ky = krzywa === "okrag" ? r * 0.7071 : krzywa === "hiperbola" ? k / kx : pa * kx * kx + pb * kx + pc;

  return (
    <>
      <text x={18} y={38} fontSize={Math.min(wide ? 22 : 21, (W - 30) / Math.max(1, head.length * 0.58))} fontWeight={700} fill={P.text} fontFamily={FONT_DISPLAY} pointerEvents="none">
        <tspan fill={P.x}>{prostaTxt}</tspan>
        <tspan fill={P.muted}>{"\u2002 i \u2002"}</tspan>
        <tspan fill={P.text}>{krzywaTxt}</tspan>
      </text>
      <defs>
        <clipPath id="upp-u">
          <rect x={L} y={T - 4} width={pw} height={ph + 8} />
        </clipPath>
      </defs>
      <Osie L={L} R={R} T={T} B={B} X={X} Y={Y} xmin={xmin} xmax={xmax} ymin={ymin} ymax={ymax} dx={grid} dy={grid} lx={lab} ly={lab} fs={fs} />

      <SvgPart id="krzywa" anchor={[X(kx) - 24, Y(Math.max(ymin + 1, Math.min(ymax - 1, ky))) - 18]}>
        <g clipPath="url(#upp-u)">
          <path d={dK} fill="none" stroke={P.text} strokeWidth={3.6} strokeLinecap="round" strokeLinejoin="round" />
          <path d={dK} fill="none" stroke="transparent" strokeWidth={20} />
        </g>
      </SvgPart>

      <SvgPart id="prosta" anchor={[X(xmin + (xmax - xmin) * 0.22), Y(lineY(xmin + (xmax - xmin) * 0.22)) - 26]}>
        <g clipPath="url(#upp-u)">
          <line x1={X(xmin)} x2={X(xmax)} y1={Y(lineY(xmin))} y2={Y(lineY(xmax))} stroke={P.x} strokeWidth={3} />
          <line x1={X(xmin)} x2={X(xmax)} y1={Y(lineY(xmin))} y2={Y(lineY(xmax))} stroke="transparent" strokeWidth={18} />
        </g>
      </SvgPart>
      {handleVisible && (
        <g {...dragN} role="slider" aria-label="Prosta – przeciągnij w górę lub w dół (zostaje równoległa)" aria-valuenow={n}>
          <circle cx={X(xh)} cy={Y(yh)} r={20} fill="transparent" />
          <circle cx={X(xh)} cy={Y(yh)} r={10.5} fill={TLO} stroke={P.x} strokeWidth={3} pointerEvents="none" />
          <path d={`M${X(xh)},${Y(yh) - 5.5} l-4,4 h8 Z M${X(xh)},${Y(yh) + 5.5} l-4,-4 h8 Z`} fill={P.x} pointerEvents="none" />
        </g>
      )}

      <SvgPart id="punkty" anchor={pary.length ? [X(pary[pary.length - 1]![0]) + 24, Y(pary[pary.length - 1]![1]) + 26] : [X(0) + 30, Y(0) - 30]}>
        {pary
          .filter(([x, y]) => x >= xmin && x <= xmax && y >= ymin && y <= ymax)
          .map(([x, y], i) => {
            const prawo = X(x) < (L + R) / 2;
            return (
              <g key={i} pointerEvents="none">
                <circle cx={X(x)} cy={Y(y)} r={8} fill={P.accent} stroke={TLO} strokeWidth={2.2} />
                <text x={X(x) + (prawo ? 13 : -13)} y={Y(y) - 12} textAnchor={prawo ? "start" : "end"} fontSize={15 * fz} fontWeight={700} fill={P.accent} fontFamily={FONT} stroke={TLO} strokeWidth={5} paintOrder="stroke">
                  {para(x, y)}
                </text>
              </g>
            );
          })}
      </SvgPart>

      <SvgPart id="rachunek" anchor={[panelX + panelW - 12, py0 - 24]}>
        <rect x={panelX - 6} y={py0 - rowH + 2} width={panelW} height={rows.length * rowH + 4} fill="transparent" />
        {rows.map((rw, i) => (
          <text key={i} x={panelX} y={py0 + i * rowH} fontSize={rowFs(rw.t)} fontWeight={rw.bold ? 700 : 600} fill={rw.c} fontFamily={FONT} pointerEvents="none" style={{ fontVariantNumeric: "tabular-nums" }}>
            {rw.t}
          </text>
        ))}
      </SvgPart>
    </>
  );
}

/* ───────────────────────── tryb „okregi” (zespół M1c) ───────────────────────── */

/** Okrąg o środku (a, b) i promieniu r w postaci x² + y² + Dx + Ey = F. */
function okragOgolny(a: number, b: number, r: number) {
  const D = -2 * a;
  const E = -2 * b;
  const F = r * r - a * a - b * b;
  const parts = ["x² + y²"];
  const term = (k: number, s: string) => {
    if (Math.abs(k) < 1e-12) return;
    parts.push(`${k < 0 ? "−" : "+"} ${Math.abs(k) === 1 ? "" : liczba(Math.abs(k))}${s}`);
  };
  term(D, "x");
  term(E, "y");
  return { D, E, F, t: `${parts.join(" ")} = ${liczba(F)}` };
}

/** Lewa strona Ax + By (bez zerowych wyrazów). */
function liniowa(A: number, B: number): string {
  const out: string[] = [];
  const term = (k: number, s: string) => {
    if (Math.abs(k) < 1e-12) return;
    const abs = Math.abs(k);
    const body = `${abs === 1 ? "" : liczba(abs)}${s}`;
    out.push(out.length ? `${k < 0 ? "−" : "+"} ${body}` : `${k < 0 ? "−" : ""}${body}`);
  };
  term(A, "x");
  term(B, "y");
  return out.length ? out.join(" ") : "0";
}

function UkladOkregow({ W, wide, fz }: { W: number; wide: boolean; fz: number }) {
  const a1 = num(useSceneValue("a1", 1), 1);
  const b1 = num(useSceneValue("b1", 2), 2);
  const r1 = Math.max(0.25, num(useSceneValue("r1", 2), 2));
  const a2 = num(useSceneValue("a2", 3), 3);
  const b2 = num(useSceneValue("b2", 4), 4);
  const r2 = Math.max(0.25, num(useSceneValue("r2", 2), 2));
  const etap = Math.max(0, Math.min(2, Math.round(num(useSceneValue("etap", 2), 2))));
  const xmin0 = num(useSceneValue("xmin", -2.5), -2.5);
  const xmax0 = num(useSceneValue("xmax", 8.5), 8.5);
  const ymin0 = num(useSceneValue("ymin", -1.5), -1.5);
  const ymax0 = num(useSceneValue("ymax", 9.5), 9.5);

  const o1 = okragOgolny(a1, b1, r1);
  const o2 = okragOgolny(a2, b2, r2);
  // (1) − (2): Ax + By = C
  let A = o1.D - o2.D;
  let B = o1.E - o2.E;
  let C = o1.F - o2.F;
  const surowe = `${liniowa(A, B)} = ${liczba(C)}`;
  const wspolsrodkowe = Math.abs(A) < 1e-9 && Math.abs(B) < 1e-9;
  if (!wspolsrodkowe) {
    if (A < 0 || (Math.abs(A) < 1e-12 && B < 0)) {
      A = -A;
      B = -B;
      C = -C;
    }
    if (calk(A) && calk(B) && calk(C)) {
      const g = gcd(gcd(Math.round(A), Math.round(B)), Math.round(C));
      if (g > 1) {
        A /= g;
        B /= g;
        C /= g;
      }
    }
  }
  const prostaTxt = wspolsrodkowe ? "" : `${liniowa(A, B)} = ${liczba(C)}`;

  // podstawienie prostej do (1)
  let qa = 0;
  let qb = 0;
  let qc = 0;
  let zmienna = "x";
  let podstTxt = "";
  if (!wspolsrodkowe) {
    if (Math.abs(B) > 1e-12) {
      qa = A * A + B * B;
      qb = -2 * A * C + o1.D * B * B - o1.E * A * B;
      qc = C * C + o1.E * B * C - o1.F * B * B;
      podstTxt = prostaZapis(-A / B, C / B);
    } else {
      const x0 = C / A;
      zmienna = "y";
      qa = 1;
      qb = o1.E;
      qc = x0 * x0 + o1.D * x0 - o1.F;
      podstTxt = `x = ${ulamekKrotko(x0)}`;
    }
    if (qa < 0) {
      qa = -qa;
      qb = -qb;
      qc = -qc;
    }
    if (calk(qa) && calk(qb) && calk(qc)) {
      const g = gcd(gcd(Math.round(qa), Math.round(qb)), Math.round(qc));
      if (g > 1) {
        qa /= g;
        qb /= g;
        qc /= g;
      }
    }
  }
  const { xs: rozw, delta } = wspolsrodkowe ? { xs: [] as number[], delta: null } : pierwiastki(qa, qb, qc);
  const pary: [number, number][] = wspolsrodkowe ? [] : rozw.map((v) => (Math.abs(B) > 1e-12 ? [v, (C - A * v) / B] : [C / A, v]));

  // panel – wiersz z dwiema częściami łamie się na dwa, gdy w wąskim kadrze litery byłyby za drobne
  const panelX = wide ? W - 300 : 16;
  const panelW = wide ? 286 : W - 32;
  const fsRow = wide ? 16 : 14.5 * fz;
  const rowFs = (t: string) => Math.min(fsRow, panelW / Math.max(1, t.length * 0.55));
  const rows: { t: string; c: string; bold?: boolean }[] = [];
  const wiersz = (czesci: string[], c: string, bold = true) => {
    const razem = czesci.join(" ");
    if (czesci.length < 2 || rowFs(razem) >= fsRow * 0.86) rows.push({ t: razem, c, bold });
    else czesci.forEach((t, i) => rows.push({ t, c, bold: bold && i === 0 }));
  };
  if (etap === 0) {
    wiersz([`(1): środek (${liczba(a1)}, ${liczba(b1)}), r = ${liczba(r1)}`], P.text);
    wiersz([`(2): środek (${liczba(a2)}, ${liczba(b2)}), r = ${liczba(r2)}`], P.y);
  } else if (wspolsrodkowe) {
    const sprz = Math.abs(C) > 1e-9;
    wiersz([`(1) − (2):  0 = ${liczba(C)}`], P.warn);
    wiersz(sprz ? ["sprzeczność – wspólny środek,", "brak punktów wspólnych"] : ["tożsamość – to ten sam okrąg"], P.warn, false);
  } else {
    wiersz(surowe !== prostaTxt ? [`(1) − (2): ${surowe}`, `→ ${prostaTxt}`] : [`(1) − (2): ${surowe}`], P.x);
    if (etap >= 2) {
      wiersz([`${podstTxt} do (1):`, `${trojmian(qa, qb, qc, zmienna)} = 0`], P.text);
      if (delta !== null) {
        const zero = Math.abs(delta) < 1e-9;
        const c = zero ? P.y : delta > 0 ? P.accent : P.warn;
        const d = `Δ = ${liczba(qb * qb)} − ${qa * qc < 0 ? `(${liczba(4 * qa * qc)})` : liczba(4 * qa * qc)} = ${liczba(delta, 2)}`;
        const rodz = zero ? "→ jeden punkt wspólny" : delta > 0 ? "> 0 → dwa punkty wspólne" : "< 0 → brak punktów wspólnych";
        if (wide) {
          rows.push({ t: d, c, bold: true });
          rows.push({ t: `Δ ${rodz}`, c });
        } else wiersz([d, `Δ ${rodz}`], c);
      }
      if (pary.length) wiersz([pary.map(([u, v]) => para(u, v)).join(" i ")], P.accent);
    }
  }
  const rowH = wide ? 30 : rows.length > 4 ? 21 : 23;

  // kadr o równych jednostkach
  const L = wide ? 30 : 16;
  const R = wide ? W - 320 : W - 18;
  const T = wide ? 84 : 80;
  const Bp = wide ? H - 30 : 334 - Math.max(0, rows.length - 5) * rowH; // przy wielu wierszach rysunek jest niższy
  const py0 = wide ? 112 : Bp + 33;
  const pw = R - L;
  const ph = Bp - T;
  const s = Math.min(pw / (xmax0 - xmin0), ph / (ymax0 - ymin0));
  const cx = (xmin0 + xmax0) / 2;
  const cy = (ymin0 + ymax0) / 2;
  const xmin = cx - pw / (2 * s);
  const xmax = cx + pw / (2 * s);
  const ymin = cy - ph / (2 * s);
  const ymax = cy + ph / (2 * s);
  const X = (v: number) => L + (v - xmin) * s;
  const Y = (v: number) => Bp - (v - ymin) * s;
  const fs = 13 * fz;
  const lab = krokPodpisow(xmax - xmin, pw, 26 * fz);
  const grid = lab >= 5 ? lab / 5 : 1;

  // odcinek prostej w kadrze
  let lin: [number, number, number, number] | null = null;
  if (!wspolsrodkowe) {
    if (Math.abs(B) > 1e-12) lin = [xmin, (C - A * xmin) / B, xmax, (C - A * xmax) / B];
    else lin = [C / A, ymin, C / A, ymax];
  }
  // podpis prostej: przy końcu, który leży w kadrze najwyżej po lewej
  let linLab: [number, number] | null = null;
  if (lin) {
    const pts: [number, number][] = [];
    for (let i = 0; i <= 40; i++) {
      const t = i / 40;
      const px = lin[0] + (lin[2] - lin[0]) * t;
      const py = lin[1] + (lin[3] - lin[1]) * t;
      if (px >= xmin && px <= xmax && py >= ymin && py <= ymax) pts.push([px, py]);
    }
    if (pts.length) {
      const k = pts.reduce((m, p) => (p[1] > m[1] ? p : m), pts[0]!);
      linLab = [X(k[0]), Y(k[1])];
    }
  }


  const glowaFs = (t: string) => Math.min(wide ? 21 : 20, (W - 30) / Math.max(1, t.length * 0.58));
  const h1 = `(1)  ${o1.t}`;
  const h2 = `(2)  ${o2.t}`;
  // podpisy okręgów: (1) z lewej, (2) z prawej – z dala od osi i od punktów wspólnych
  const e1: [number, number] = [X(a1 - r1) - 8, Y(b1) + 6 * fz];
  const e2: [number, number] = [X(a2 + r2) + 8, Y(b2) + 6 * fz];

  return (
    <>
      <text x={18} y={32} fontSize={glowaFs(h1)} fontWeight={700} fill={P.text} fontFamily={FONT_DISPLAY} pointerEvents="none">
        {h1}
      </text>
      <text x={18} y={62} fontSize={glowaFs(h2)} fontWeight={700} fill={P.y} fontFamily={FONT_DISPLAY} pointerEvents="none">
        {h2}
      </text>
      <defs>
        <clipPath id="upp-o">
          <rect x={L} y={T - 4} width={pw} height={ph + 8} />
        </clipPath>
      </defs>
      <Osie L={L} R={R} T={T} B={Bp} X={X} Y={Y} xmin={xmin} xmax={xmax} ymin={ymin} ymax={ymax} dx={grid} dy={grid} lx={lab} ly={lab} fs={fs} />

      <SvgPart id="okrag-1" anchor={[Math.max(L + 14, e1[0] - 6), Math.min(Bp - 14, e1[1] + 30)]}>
        <g clipPath="url(#upp-o)">
          <circle cx={X(a1)} cy={Y(b1)} r={r1 * s} fill={P.text} fillOpacity={0.04} stroke={P.text} strokeWidth={3.2} />
          <circle cx={X(a1)} cy={Y(b1)} r={4} fill={P.text} />
        </g>
        <text x={e1[0]} y={e1[1]} textAnchor="end" fontSize={15 * fz} fontWeight={700} fill={P.text} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke" pointerEvents="none">
          (1)
        </text>
      </SvgPart>
      <SvgPart id="okrag-2" anchor={[Math.min(R - 14, e2[0] + 6), Math.max(T + 14, e2[1] - 30)]}>
        <g clipPath="url(#upp-o)">
          <circle cx={X(a2)} cy={Y(b2)} r={r2 * s} fill={P.y} fillOpacity={0.05} stroke={P.y} strokeWidth={3.2} />
          <circle cx={X(a2)} cy={Y(b2)} r={4} fill={P.y} />
        </g>
        {e2[0] < R - 30 * fz && e2[1] > T + 10 && e2[1] < Bp && (
          <text x={e2[0]} y={e2[1]} textAnchor="start" fontSize={15 * fz} fontWeight={700} fill={P.y} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke" pointerEvents="none">
            (2)
          </text>
        )}
      </SvgPart>

      {etap >= 1 && lin && (
        <SvgPart id="prosta" anchor={linLab ? [Math.min(R - 16, linLab[0] + 26), Math.max(T + 16, linLab[1] + 22)] : undefined}>
          <g clipPath="url(#upp-o)">
            <line x1={X(lin[0])} y1={Y(lin[1])} x2={X(lin[2])} y2={Y(lin[3])} stroke={P.x} strokeWidth={3} />
            <line x1={X(lin[0])} y1={Y(lin[1])} x2={X(lin[2])} y2={Y(lin[3])} stroke="transparent" strokeWidth={18} />
          </g>
          {linLab && (
            <text x={Math.min(R - 6, linLab[0] + 10)} y={Math.max(T + 18, linLab[1] + 18)} textAnchor={linLab[0] + 10 > R - 120 ? "end" : "start"} fontSize={15 * fz} fontWeight={700} fill={P.x} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke" pointerEvents="none">
              {prostaTxt}
            </text>
          )}
        </SvgPart>
      )}

      {etap >= 2 && (
        <SvgPart id="punkty" anchor={pary.length ? [X(pary[pary.length - 1]![0]) + 24, Y(pary[pary.length - 1]![1]) + 26] : [X(a1) + 30, Y(b1) - 30]}>
          {pary
            .filter(([u, v]) => u >= xmin && u <= xmax && v >= ymin && v <= ymax)
            .map(([u, v], i) => {
              const prawo = u >= (a1 + a2) / 2 + 1e-9 ? true : u < (a1 + a2) / 2 - 1e-9 ? false : v < (b1 + b2) / 2;
              return (
                <g key={i} pointerEvents="none">
                  <circle cx={X(u)} cy={Y(v)} r={8} fill={P.accent} stroke={TLO} strokeWidth={2.2} />
                  <text x={X(u) + (prawo ? 13 : -13)} y={Y(v) + 5 * fz} textAnchor={prawo ? "start" : "end"} fontSize={15 * fz} fontWeight={700} fill={P.accent} fontFamily={FONT} stroke={TLO} strokeWidth={5} paintOrder="stroke">
                    {para(u, v)}
                  </text>
                </g>
              );
            })}
        </SvgPart>
      )}

      <SvgPart id="rachunek" anchor={[panelX + panelW - 12, py0 - 24]}>
        <rect x={panelX - 6} y={py0 - rowH + 2} width={panelW} height={rows.length * rowH + 4} fill="transparent" />
        {rows.map((rw, i) => (
          <text key={i} x={panelX} y={py0 + i * rowH} fontSize={rowFs(rw.t)} fontWeight={rw.bold ? 700 : 600} fill={rw.c} fontFamily={FONT} pointerEvents="none" style={{ fontVariantNumeric: "tabular-nums" }}>
            {rw.t}
          </text>
        ))}
      </SvgPart>
    </>
  );
}

export default function UkladParaboliIProstej() {
  const trybIn = String(useSceneValue("tryb", "uklad"));
  const tryb = trybIn === "podstawienie" || trybIn === "okregi" ? trybIn : "uklad";
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 980);
  const wide = W >= 720;
  const fz = wide ? 1 : 1.3;
  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={tryb === "uklad" ? "Układ równań: krzywa i prosta w układzie współrzędnych" : tryb === "okregi" ? "Układ dwóch okręgów i prosta z odjęcia ich równań" : "Podstawienie: wykres bloku t i proste t = t₁, t = t₂"}
    >
      {tryb === "uklad" ? <Uklad W={W} wide={wide} fz={fz} svgRef={svgRef} /> : tryb === "okregi" ? <UkladOkregow W={W} wide={wide} fz={fz} /> : <Podstawienie W={W} wide={wide} fz={fz} svgRef={svgRef} />}
    </SvgStage>
  );
}
