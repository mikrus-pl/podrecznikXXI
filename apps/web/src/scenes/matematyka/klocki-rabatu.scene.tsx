/**
 * Klocki rabatu – procent danej liczby (SVG, kl. V).
 *
 * Cena to pasek = 100%, pocięty na 10 klocków po 10% (w każdym klocku jego wartość w zł). Wybrany procent
 * składa się z klocków od prawego końca paska: pełne klocki 10%, klocek 5% (połowa klocka 10%) i klocki 1%
 * (dziesiąte części klocka 10%), np. 35% z 80 zł = 3 · 8 zł + 4 zł = 28 zł. Pod paskiem jeden klocek 10%
 * w powiększeniu – widać, że 5% to jego połowa, a 1% to jego dziesiąta część.
 * Przełącznik „rabat” odcina wybrane klocki: zjeżdżają w dół jako rabat, a na pasku zostaje cena po obniżce.
 * Kolory: klocki 10% – akcent, klocek 5% – niebieski, klocki 1% – fioletowy (te same kolory w rachunku).
 *
 * Elementy (id → YAML `parts`): pasek, klocek-10, klocek-5, klocek-1, lupa, rachunek, rabat, zostaje.
 * Stan: cena (zł, wielokrotność 10), p (procent 0–100), rabat (odetnij wybrane klocki).
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";

const H = 440;
const DARK = "#0b0a17";

/** Kwota w złotych: całe złote bez przecinka, inaczej zawsze dwa miejsca po przecinku. */
export function zl(v: number) {
  const r = Math.round(v * 100) / 100;
  if (Number.isInteger(r)) return `${liczba(r, 0)} zł`;
  return `${r.toFixed(2).replace(".", ",")} zł`;
}

type Kawalek = { s: string; c: string };

/** Linia złożona z kolorowych kawałków, dopasowana szerokością. */
function Linia({ parts, x, y, fs: fs0, maxW, anchor = "middle" }: { parts: Kawalek[]; x: number; y: number; fs: number; maxW: number; anchor?: "middle" | "start" | "end" }) {
  const len = parts.reduce((a, p) => a + p.s.length, 0);
  const fs = Math.min(fs0, maxW / (len * 0.56));
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={fs} fontWeight={700} fontFamily={FONT}>
      {parts.map((p, i) => (
        <tspan key={i} fill={p.c}>
          {p.s}
        </tspan>
      ))}
    </text>
  );
}

export default function KlockiRabatu() {
  const scene = useScene();
  const cena = Math.max(10, Math.round((Number(useSceneValue("cena", 240)) || 240) / 10) * 10);
  const p = Math.round(Math.min(100, Math.max(0, Number(useSceneValue("p", 15)) || 0)));
  const rabat = !!useSceneValue("rabat", false) && p > 0;
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 460, 940);
  const sel = scene.active ?? scene.focus;

  /* ── rozkład procentu na klocki ── */
  const dz = Math.floor(p / 10); // klocki 10%
  const reszta = p % 10;
  const piec = reszta >= 5 ? 1 : 0; // klocek 5%
  const jed = reszta - 5 * piec; // klocki 1%
  const c10 = cena / 10;
  const c5 = cena / 20;
  const c1 = cena / 100;
  const wynik = (cena * p) / 100;

  /* ── układ ── */
  const x0 = 22;
  const x1 = W - 22;
  const bw = x1 - x0;
  const kw = bw / 10;
  const by = 62;
  const bh = 62;
  const xs = x1 - (bw * p) / 100; // początek wybranej części
  const pb = 9 - dz; // klocek częściowy (gdy reszta > 0)
  const pbR = x0 + (pb + 1) * kw;
  const cut = { dx: 8, dy: 116 };

  /* ── lupa: jeden klocek 10% w powiększeniu ── */
  const zrodlo = dz < 10 ? pb : -1;
  const lw = Math.min(bw, 400);
  const lx = (W - lw) / 2;
  const ly = 194;
  const lh = 58;

  /* ── rachunek ── */
  const skladA: Kawalek[] = [];
  const skladB: Kawalek[] = [];
  const dodaj = (a: Kawalek, b: Kawalek) => {
    if (skladA.length) {
      skladA.push({ s: " + ", c: P.text });
      skladB.push({ s: " + ", c: P.text });
    }
    skladA.push(a);
    skladB.push(b);
  };
  if (dz > 0) dodaj({ s: dz === 1 ? "10%" : `${dz} · 10%`, c: P.accent }, { s: dz === 1 ? zl(c10) : `${dz} · ${zl(c10)}`, c: P.accent });
  if (piec) dodaj({ s: "5%", c: P.x }, { s: zl(c5), c: P.x });
  if (jed > 0) dodaj({ s: jed === 1 ? "1%" : `${jed} · 1%`, c: P.y }, { s: jed === 1 ? zl(c1) : `${jed} · ${zl(c1)}`, c: P.y });
  const liniaA: Kawalek[] = p === 0 ? [{ s: "0% – nic nie wybrano", c: P.muted }] : [{ s: `${p}% = `, c: P.text }, ...skladA];
  const liniaB: Kawalek[] =
    p === 0
      ? [{ s: `0% z ${zl(cena)} = 0 zł`, c: P.text }]
      : [
          { s: `${p}% z ${zl(cena)} = `, c: P.text },
          ...(skladB.length > 1 || skladB[0]!.s.includes("·") ? [...skladB, { s: " = ", c: P.text }] : []),
          { s: zl(wynik), c: P.accent },
        ];

  /* ── wybrane kawałki paska (dla rysunku i lupy) ── */
  const pelne = Array.from({ length: dz }, (_, i) => 9 - i);
  const wybrane = (
    <g>
      {pelne.map((k) => (
        <g key={k}>
          <rect x={x0 + k * kw + 1.5} y={by} width={kw - 3} height={bh} rx={6} fill={P.accent} fillOpacity={0.88} />
          <text x={x0 + k * kw + kw / 2} y={by + bh / 2 + 7} textAnchor="middle" fontSize={kw > 40 ? 19 : 16} fontWeight={700} fill={DARK} fontFamily={FONT}>
            {liczba(c10, 0)}
          </text>
        </g>
      ))}
      {piec > 0 && <rect x={pbR - kw / 2 + 0.5} y={by} width={kw / 2 - 2} height={bh} rx={4} fill={P.x} fillOpacity={0.9} />}
      {jed > 0 && (
        <rect x={pbR - (piec ? kw / 2 : 0) - (jed * kw) / 10 + 0.5} y={by} width={(jed * kw) / 10 - (piec ? 1 : 2)} height={bh} rx={2} fill={P.y} fillOpacity={0.95} />
      )}
    </g>
  );

  const hl = (id: string) => sel === id;
  const ring = (id: string, x: number, y: number, w: number, h: number): ReactNode =>
    hl(id) ? <rect x={x - 4} y={y - 4} width={w + 8} height={h + 8} rx={8} fill="none" stroke={P.text} strokeWidth={2.5} pointerEvents="none" /> : null;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${p}% z ${zl(cena)} to ${zl(wynik)}`}>
      <style>{`
        .kr-cut { transition: transform .7s cubic-bezier(.3,.7,.2,1); }
        @media (prefers-reduced-motion: reduce) { .kr-cut { transition: none; } }
      `}</style>

      {/* nagłówek */}
      <text x={x0} y={36} fontSize={20} fontWeight={700} fill={P.text} fontFamily={FONT}>
        cena: {zl(cena)} = 100%
      </text>
      <text x={x1} y={36} textAnchor="end" fontSize={17} fill={P.muted} fontFamily={FONT}>
        klocek: 10% = {zl(c10)}
      </text>

      {/* pasek: 10 klocków po 10% */}
      <SvgPart id="pasek" anchor={[x0 + 14, by - 4]}>
        {Array.from({ length: 10 }, (_, k) => (
          <g key={k}>
            <rect x={x0 + k * kw + 1.5} y={by} width={kw - 3} height={bh} rx={6} fill="rgba(242,241,248,0.1)" stroke={P.faint} strokeWidth={1.5} />
            {(k < pb || (k === pb && reszta === 0)) && (
              <text x={x0 + k * kw + kw / 2} y={by + bh / 2 + 7} textAnchor="middle" fontSize={kw > 40 ? 19 : 16} fontWeight={600} fill={P.muted} fontFamily={FONT}>
                {liczba(c10, 0)}
              </text>
            )}
          </g>
        ))}
        {/* po rabacie: puste miejsce po odciętych klockach */}
        {rabat && (
          <rect x={xs + 1} y={by - 1} width={x1 - xs - 1} height={bh + 2} rx={5} fill={DARK} stroke={P.dim} strokeWidth={1.5} strokeDasharray="5 5" pointerEvents="none" />
        )}
        {/* linie połówek i dziesiątych w klocku częściowym */}
        {reszta > 0 && !rabat && (
          <g pointerEvents="none" stroke={P.faint}>
            {Array.from({ length: 9 }, (_, i) => (
              <line key={i} x1={x0 + pb * kw + ((i + 1) * kw) / 10} x2={x0 + pb * kw + ((i + 1) * kw) / 10} y1={by + (i === 4 ? 4 : 30)} y2={by + bh - 4} strokeWidth={i === 4 ? 2 : 1} />
            ))}
          </g>
        )}
      </SvgPart>

      {/* wybrane klocki – przy rabacie zjeżdżają w dół */}
      <g className="kr-cut" style={{ transform: rabat ? `translate(${cut.dx}px, ${cut.dy}px)` : "translate(0px, 0px)" }}>
        <SvgPart id="klocek-10" anchor={[dz > 0 ? x0 + (10 - dz / 2) * kw : x1 - 10, by + bh + 16]}>
          {wybrane}
          {dz > 0 && ring("klocek-10", x0 + (10 - dz) * kw, by, dz * kw, bh)}
        </SvgPart>
        <SvgPart id="klocek-5" anchor={[pbR - kw / 4, by - 14]}>
          {piec > 0 && ring("klocek-5", pbR - kw / 2, by, kw / 2, bh)}
        </SvgPart>
        <SvgPart id="klocek-1" anchor={[pbR - (piec ? kw / 2 : 0) - (jed * kw) / 20, by - 14]}>
          {jed > 0 && ring("klocek-1", pbR - (piec ? kw / 2 : 0) - (jed * kw) / 10, by, (jed * kw) / 10, bh)}
        </SvgPart>
      </g>

      {/* lupa: jeden klocek 10% w powiększeniu */}
      <SvgPart id="lupa" anchor={[lx + lw - 6, ly + lh + 10]}>
        {!rabat && zrodlo >= 0 && (
          <g pointerEvents="none">
            <path
              d={`M${x0 + zrodlo * kw + 2},${by + bh + 2} L${lx},${ly - 2} M${x0 + (zrodlo + 1) * kw - 2},${by + bh + 2} L${lx + lw},${ly - 2}`}
              stroke={P.faint}
              strokeWidth={1.5}
              strokeDasharray="4 5"
              fill="none"
            />
            <rect x={lx} y={ly} width={lw} height={lh} rx={8} fill="rgba(242,241,248,0.05)" stroke={P.line} strokeWidth={2} />
            {piec > 0 && <rect x={lx + lw / 2} y={ly} width={lw / 2} height={lh} rx={6} fill={P.x} fillOpacity={0.85} />}
            {jed > 0 && <rect x={lx + lw - (piec ? lw / 2 : 0) - (jed * lw) / 10} y={ly} width={(jed * lw) / 10} height={lh} fill={P.y} fillOpacity={0.9} />}
            {Array.from({ length: 9 }, (_, i) => (
              <line key={i} x1={lx + ((i + 1) * lw) / 10} x2={lx + ((i + 1) * lw) / 10} y1={ly + (i === 4 ? 0 : 20)} y2={ly + lh} stroke={i === 4 ? P.text : P.faint} strokeWidth={i === 4 ? 3 : 1.5} />
            ))}
            <text x={lx + lw / 4} y={ly + 16} textAnchor="middle" fontSize={15} fontWeight={700} fill={P.muted} fontFamily={FONT}>
              5%
            </text>
            <text x={lx + (3 * lw) / 4} y={ly + 16} textAnchor="middle" fontSize={15} fontWeight={700} fill={piec ? DARK : P.muted} fontFamily={FONT}>
              5%
            </text>
            <Linia
              parts={[
                { s: `5% = ${zl(c5)}`, c: P.x },
                { s: "  ·  ", c: P.dim },
                { s: `1% = ${zl(c1)}`, c: P.y },
              ]}
              x={W / 2}
              y={ly + lh + 26}
              fs={18}
              maxW={bw}
            />
          </g>
        )}
      </SvgPart>

      {/* rabat i cena po obniżce */}
      <SvgPart id="rabat" anchor={[x1 - 10, by + cut.dy + bh + 18]}>
        {rabat && (
          <text x={x1} y={by + cut.dy + bh + 26} textAnchor="end" fontSize={18} fontWeight={700} fill={P.accent} fontFamily={FONT}>
            rabat: {zl(wynik)} ({p}%)
          </text>
        )}
      </SvgPart>
      <SvgPart id="zostaje" anchor={[x0 + 10, by + bh + 14]}>
        {rabat && p < 100 && (
          <g>
            <path d={`M${x0 + 2},${by + bh + 8} v8 H${xs - 2} v-8`} fill="none" stroke={P.text} strokeWidth={2} />
            <text x={x0} y={by + bh + 40} fontSize={18} fontWeight={700} fill={P.text} fontFamily={FONT}>
              zostaje: {zl(cena - wynik)} ({100 - p}%)
            </text>
          </g>
        )}
      </SvgPart>

      {/* rachunek */}
      <SvgPart id="rachunek" anchor={[x0 + 6, 300]}>
        <Linia parts={liniaA} x={W / 2} y={322} fs={21} maxW={bw} />
        <Linia parts={liniaB} x={W / 2} y={358} fs={21} maxW={bw} />
        {rabat && (
          <Linia
            parts={[
              { s: `${zl(cena)} − ${zl(wynik)} = `, c: P.text },
              { s: zl(cena - wynik), c: P.text },
              { s: "  (po obniżce)", c: P.muted },
            ]}
            x={W / 2}
            y={400}
            fs={21}
            maxW={bw}
          />
        )}
      </SvgPart>
    </SvgStage>
  );
}
