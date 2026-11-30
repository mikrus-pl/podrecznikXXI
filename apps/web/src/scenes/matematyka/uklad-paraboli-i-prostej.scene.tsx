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
 *
 * Elementy (id → YAML `parts`):
 *   uklad: "krzywa", "prosta", "punkty", "rachunek";
 *   podstawienie: "wykres-t", "zakazane", "proste-t", "rozwiazania-x", "sonda", "rachunek".
 * Stan (`params` / `state` / `controls`): tryb ("uklad" | "podstawienie");
 *   uklad: krzywa ("parabola" | "okrag" | "hiperbola"), pa, pb, pc, r, k, ma (nachylenie prostej), n (wyraz wolny
 *   prostej; przeciąganie zmienia go przez setValue – w lekcji `n` musi być suwakiem `controls`), xmin, xmax,
 *   ymin, ymax (kadr – rozszerza się tak, żeby jednostki były równe), krok (dokładność przeciągania, 0,5);
 *   podstawienie: blok, ta, tb, tc, etap (0–2), sonda (bool), t (wartość sondy).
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
          <text x={L + 46} y={Y(tS) - 8} fontSize={14 * fz} fontWeight={700} fill={P.x} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke" pointerEvents="none">
            t = {liczba(tS)}: {sondaXs.length === 0 ? "brak x" : sondaXs.length === 1 ? "jedno x" : "dwa x"}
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

export default function UkladParaboliIProstej() {
  const tryb = String(useSceneValue("tryb", "uklad")) === "podstawienie" ? "podstawienie" : "uklad";
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 980);
  const wide = W >= 720;
  const fz = wide ? 1 : 1.3;
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={tryb === "uklad" ? "Układ równań: krzywa i prosta w układzie współrzędnych" : "Podstawienie: wykres bloku t i proste t = t₁, t = t₂"}>
      {tryb === "uklad" ? <Uklad W={W} wide={wide} fz={fz} svgRef={svgRef} /> : <Podstawienie W={W} wide={wide} fz={fz} svgRef={svgRef} />}
    </SvgStage>
  );
}
