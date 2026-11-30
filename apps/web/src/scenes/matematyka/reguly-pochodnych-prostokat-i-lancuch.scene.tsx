/**
 * Skąd się biorą reguły różniczkowania: pochodna iloczynu jako rosnący prostokąt i reguła łańcuchowa jako
 * dwa rozciągnięcia po kolei (SVG; LO 4, zakres rozszerzony). zespół: R4a (scena spoza listy – lekcja
 * „Reguły liczenia pochodnych” opisuje oba obrazy słowami, a żadna istniejąca scena ich nie pokazuje).
 *
 * Tryby (`tryb` w `params`):
 * - "iloczyn": prostokąt o bokach f(x) = x² i g(x) = x³ (przykład z lekcji). Gdy x rośnie o h, pole rośnie
 *   o pionowy pasek Δf·g, poziomy pasek f·Δg i mały narożnik Δf·Δg. Po podzieleniu przez h narożnik
 *   znika razem z h – zostaje f′·g + f·g′. Wszystkie pola liczone z wzorów; rysunek w skali dobranej do x.
 * - "lancuch": złożenie x → u → y. `f`: "paliwo" (u = 2t litrów, y = 6u złotych – oba kroki liniowe) albo
 *   "kwadrat" (u = 3x + 2, y = u² – przykład z lekcji). Trzy paski w jednej skali pokazują Δx, Δu, Δy:
 *   drugi jest tyle razy dłuższy od pierwszego, ile wynosi Δu/Δx, trzeci – Δy/Δu razy dłuższy od drugiego.
 *   Rozciągnięcia się mnożą: Δy/Δx = (Δy/Δu)·(Δu/Δx).
 * `granica: true` – dopisuje wiersz z tym, co zostaje, gdy przyrost dąży do zera.
 *
 * Elementy (id → YAML `parts`): iloczyn – "prostokat", "pasek-pionowy", "pasek-poziomy", "naroznik", "rachunek";
 *   lancuch – "wejscie", "posrednia", "wyjscie", "rozciagniecia", "rachunek".
 * Stan (`params` / `state` / `controls`): tryb, f (lancuch), x (punkt; domyślnie 1 w iloczynie, 0 w łańcuchu),
 *   h (przyrost argumentu, ≥ 0), granica.
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, FONT_DISPLAY, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import { TLO, Wiersze, powiekszenie, type Wiersz } from "./sieczna-do-stycznej-pochodna-wspolne";

const H = 460;
const bool = (v: unknown) => v === true || v === "true" || v === 1;
const num = (v: unknown): number | null => (v === null || v === undefined || v === "" || !Number.isFinite(Number(v)) ? null : Number(v));

const Podpis = ({ x, y, t, c = P.text, anchor = "middle", fs = 15 }: { x: number; y: number; t: string; c?: string; anchor?: "start" | "middle" | "end"; fs?: number }) => (
  <text x={x} y={y} textAnchor={anchor} fontSize={fs} fontWeight={700} fill={c} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke" pointerEvents="none">
    {t}
  </text>
);

type Zlozenie = { nx: string; nu: string; ny: string; g: (x: number) => number; f: (u: number) => number; dg: (x: number) => number; df: (u: number) => number; wg: string; wf: string; tytul: string; jx: string; ju: string; jy: string; gran: string };
const ZLOZENIA: Record<"paliwo" | "kwadrat", Zlozenie> = {
  paliwo: { nx: "t", nu: "u", ny: "k", g: (t: number) => 2 * t, f: (u: number) => 6 * u, dg: () => 2, df: () => 6, wg: "2t", wf: "6u", tytul: "litry u = 2t,  koszt k = 6u", jx: " h", ju: " l", jy: " zł", gran: "6 · 2 = 12 zł/h – zawsze, bo oba kroki są liniowe" },
  kwadrat: { nx: "x", nu: "u", ny: "y", g: (x: number) => 3 * x + 2, f: (u: number) => u * u, dg: () => 3, df: (u: number) => 2 * u, wg: "3x + 2", wf: "u²", tytul: "p(x) = (3x + 2)²:  u = 3x + 2,  y = u²", jx: "", ju: "", jy: "", gran: "" },
};

export default function RegulyPochodnych() {
  const scene = useScene();
  const tryb = String(useSceneValue("tryb", "iloczyn")) === "lancuch" ? "lancuch" : "iloczyn";
  const fKey = String(useSceneValue("f", "kwadrat")) === "paliwo" ? "paliwo" : "kwadrat";
  const xIn = num(useSceneValue<unknown>("x", null));
  const hIn = Number(useSceneValue("h", 0.5));
  const granica = bool(useSceneValue<unknown>("granica", false));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 960);
  const szer = W >= 600;
  const fz = Math.min(powiekszenie(size, W, H), 1.2);
  const x0 = xIn ?? (tryb === "iloczyn" ? 1 : 0);
  const [xT, hT] = useTween([x0, Math.max(0, Number.isFinite(hIn) ? hIn : 0.5)], 9, scene.motion > 0) as [number, number];
  const x = xT;
  const h = hT < 1e-6 ? 0 : hT;
  const rowH = szer ? 28 : 25;
  const rows: Wiersz[] = [];

  if (tryb === "iloczyn") {
    const f = x * x;
    const g = x ** 3;
    const df = (x + h) ** 2 - f;
    const dg = (x + h) ** 3 - g;
    // skala dobrana do największego przyrostu (h = 0,5), żeby prostokąt nie skakał przy ruchu suwaka h
    const fM = (x + 0.5) ** 2;
    const gM = (x + 0.5) ** 3;
    const pole = { x: szer ? 110 : 104, y: 56, w: (szer ? W * 0.5 : W - 104) - 24, h: szer ? 330 : 228 };
    const u = Math.min(pole.w / fM, (pole.h - 26) / gM);
    const X0 = pole.x;
    const Y0 = pole.y + pole.h - 26;
    const py = szer ? 110 : 300;
    const px = szer ? W * 0.5 + 70 : 14;
    const pw = szer ? W - px - 18 : W - 28;
    const d4 = (v: number) => liczba(v, 4);
    rows.push({ t: `x = ${liczba(x)},  h = ${liczba(h)}:  f = x² = ${d4(f)},  g = x³ = ${d4(g)}`, c: P.muted });
    if (h === 0) rows.push({ t: "h = 0 – pole się nie zmienia", c: P.muted });
    else {
      rows.push({ t: `przyrost pola = ${d4(df * g)} + ${d4(f * dg)} + ${d4(df * dg)}`, b: true });
      rows.push({ t: `podzielony przez h:  ${d4((df * g) / h)} + ${d4((f * dg) / h)} + ${d4((df * dg) / h)}`, b: true });
      rows.push({ t: `narożnik : h = ${d4((df * dg) / h)} – maleje razem z h`, c: P.warn });
    }
    if (granica) {
      rows.push({ t: `h → 0:  f′·g + f·g′ + 0 = ${d4(2 * x * g)} + ${d4(f * 3 * x * x)} = ${d4(5 * x ** 4)}`, c: P.accent, b: true });
      rows.push({ t: `kontrola: (x⁵)′ = 5x⁴ = ${d4(5 * x ** 4)}`, c: P.accent });
    }
    const tytul = "pole = f(x) · g(x) = x² · x³";
    return (
      <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Prostokąt o bokach f i g rośnie o dwa paski i narożnik">
        <text x={16} y={32} fontSize={Math.min(20, (W - 32) / (tytul.length * 0.66))} fontWeight={700} fill={P.text} fontFamily={FONT_DISPLAY} pointerEvents="none">
          {tytul}
        </text>
        <SvgPart id="prostokat" anchor={[X0 + (f * u) / 2, Y0 - (g * u) / 2]}>
          <rect x={X0} y={Y0 - g * u} width={f * u} height={g * u} fill={P.text} fillOpacity={0.1} stroke={P.text} strokeWidth={2} />
          <Podpis x={X0 + (f * u) / 2} y={Y0 + 19} t={`f = ${liczba(f)}`} fs={15 * fz} />
          <Podpis x={X0 - 8} y={Y0 - (g * u) / 2 + 5} t={`g = ${liczba(g)}`} anchor="end" fs={15 * fz} />
        </SvgPart>
        {h > 0 && (
          <>
            <SvgPart id="pasek-pionowy" anchor={[X0 + f * u + (df * u) / 2, Y0 - (g * u) / 2]}>
              <rect x={X0 + f * u} y={Y0 - g * u} width={df * u} height={g * u} fill={P.x} fillOpacity={0.32} stroke={P.x} strokeWidth={1.8} />
              {df * u > 48 && <Podpis x={X0 + f * u + (df * u) / 2} y={Y0 + 19} t={`Δf = ${liczba(df, 3)}`} c={P.x} fs={14 * fz} />}
            </SvgPart>
            <SvgPart id="pasek-poziomy" anchor={[X0 + (f * u) / 2, Y0 - g * u - (dg * u) / 2]}>
              <rect x={X0} y={Y0 - (g + dg) * u} width={f * u} height={dg * u} fill={P.y} fillOpacity={0.32} stroke={P.y} strokeWidth={1.8} />
              {dg * u > 16 && <Podpis x={X0 - 8} y={Y0 - (g + dg / 2) * u + 5} t={`Δg = ${liczba(dg, 3)}`} c={P.y} anchor="end" fs={14 * fz} />}
            </SvgPart>
            <SvgPart id="naroznik" anchor={[X0 + (f + df) * u + 22, Y0 - (g + dg) * u - 4]}>
              <rect x={X0 + f * u} y={Y0 - (g + dg) * u} width={df * u} height={dg * u} fill={P.warn} fillOpacity={0.4} stroke={P.warn} strokeWidth={1.8} />
            </SvgPart>
          </>
        )}
        <SvgPart id="rachunek" anchor={[px + pw - 12, py - 30]}>
          <rect x={px - 6} y={py - 22} width={pw + 12} height={rows.length * rowH + 12} rx={10} fill="transparent" />
          <Wiersze rows={rows} x={px} y={py} w={pw} fs={17} rowH={szer ? rowH : 24} srodek={!szer} />
        </SvgPart>
      </SvgStage>
    );
  }

  /* ── reguła łańcuchowa ── */
  const Z = ZLOZENIA[fKey];
  const u0 = Z.g(x);
  const y0 = Z.f(u0);
  const u1 = Z.g(x + h);
  const y1 = Z.f(u1);
  const du = u1 - u0;
  const dy = y1 - y0;
  // skala pasków dobrana do największego przyrostu suwaka (0,5)
  const hM = 0.5;
  const dyM = Math.abs(Z.f(Z.g(x + hM)) - y0) || 1;
  const bL = 16;
  const bW = W - 32 - 70;
  const k = bW / dyM;
  const my = 58;
  const mh = 62;
  const gap = szer ? 110 : 62;
  const bw = (W - 32 - 2 * gap) / 3;
  const boxes = [
    { id: "wejscie", n: Z.nx, a: x, b: x + h, c: P.x, j: Z.jx },
    { id: "posrednia", n: Z.nu, a: u0, b: u1, c: P.text, j: Z.ju },
    { id: "wyjscie", n: Z.ny, a: y0, b: y1, c: P.y, j: Z.jy },
  ];
  const by = 156;
  const bStep = 50;
  const paski = [
    { t: `Δ${Z.nx} = ${liczba(h)}${Z.jx}`, v: h, c: P.x },
    { t: `Δ${Z.nu} = ${liczba(du, 3)}${Z.ju}`, v: du, c: P.text },
    { t: `Δ${Z.ny} = ${liczba(dy, 3)}${Z.jy}`, v: dy, c: P.y },
  ];
  if (h === 0) rows.push({ t: "przyrost 0 – nic się nie zmienia", c: P.muted });
  else {
    rows.push({ t: `Δ${Z.nu}/Δ${Z.nx} = ${liczba(du / h, 3)},   Δ${Z.ny}/Δ${Z.nu} = ${liczba(dy / du, 3)}` });
    rows.push({ t: `Δ${Z.ny}/Δ${Z.nx} = ${liczba(dy / du, 3)} · ${liczba(du / h, 3)} = ${liczba(dy / h, 3)}`, b: true });
  }
  if (granica)
    rows.push({
      t: fKey === "paliwo" ? Z.gran : `Δx → 0:  2u · 3 = 2 · ${liczba(u0)} · 3 = ${liczba(Z.df(u0) * Z.dg(x))}`,
      c: P.accent,
      b: true,
    });
  const py = by + 3 * bStep + (szer ? 44 : 36);
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Złożenie funkcji: ${Z.tytul}`}>
      <text x={16} y={32} fontSize={Math.min(20, (W - 32) / (Z.tytul.length * 0.62))} fontWeight={700} fill={P.text} fontFamily={FONT_DISPLAY} pointerEvents="none">
        {Z.tytul}
      </text>
      {boxes.map((b, i) => {
        const bx = 16 + i * (bw + gap);
        return (
          <SvgPart key={b.id} id={b.id} anchor={[bx + bw - 6, my + 4]}>
            <rect x={bx} y={my} width={bw} height={mh} rx={10} fill={b.c} fillOpacity={0.1} stroke={b.c} strokeWidth={1.8} />
            <text x={bx + bw / 2} y={my + 24} textAnchor="middle" fontSize={17} fontWeight={700} fill={b.c} fontFamily={FONT} pointerEvents="none">
              {b.n}
            </text>
            <text x={bx + bw / 2} y={my + 49} textAnchor="middle" fontSize={Math.min(16, (bw - 8) / (`${liczba(b.a, 2)} → ${liczba(b.b, 2)}`.length * 0.56))} fontWeight={600} fill={P.text} fontFamily={FONT} pointerEvents="none" style={{ fontVariantNumeric: "tabular-nums" }}>
              {h === 0 ? liczba(b.a, 2) : `${liczba(b.a, 2)} → ${liczba(b.b, 2)}`}
            </text>
            {i < 2 && (
              <g pointerEvents="none">
                <line x1={bx + bw + 6} x2={bx + bw + gap - 8} y1={my + mh / 2 + 8} y2={my + mh / 2 + 8} stroke={P.muted} strokeWidth={2} />
                <path d={`M${bx + bw + gap - 4},${my + mh / 2 + 8} l-10,-5 v10 Z`} fill={P.muted} />
                <text x={bx + bw + gap / 2} y={my + mh / 2 - 2} textAnchor="middle" fontSize={szer ? 16 : 14} fontWeight={700} fill={P.muted} fontFamily={FONT}>
                  {i === 0 ? Z.wg : Z.wf}
                </text>
              </g>
            )}
          </SvgPart>
        );
      })}
      <SvgPart id="rozciagniecia" anchor={[W - 30, by + 6]}>
        <rect x={bL} y={by - 4} width={W - 32} height={3 * bStep} fill="transparent" />
        {paski.map((p, i) => (
          <g key={i} pointerEvents="none">
            <text x={bL} y={by + i * bStep + 12} fontSize={15 * fz} fontWeight={700} fill={p.c} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
              {p.t}
            </text>
            <rect x={bL} y={by + i * bStep + 19} width={Math.max(2, Math.abs(p.v) * k)} height={16} rx={3} fill={p.c} fillOpacity={0.55} stroke={p.c} strokeWidth={1.4} />
            {i > 0 && h > 0 && (
              <text x={W - 16} y={by + i * bStep + 12} textAnchor="end" fontSize={15 * fz} fontWeight={700} fill={P.accent} fontFamily={FONT}>
                × {liczba(i === 1 ? du / h : dy / du, 3)}
              </text>
            )}
          </g>
        ))}
      </SvgPart>
      <SvgPart id="rachunek" anchor={[W - 26, py - 10]}>
        <rect x={14} y={py - 22} width={W - 28} height={rows.length * rowH + 12} rx={10} fill="transparent" />
        <Wiersze rows={rows} x={14} y={py} w={W - 28} fs={szer ? 18 : 17} rowH={rowH} srodek />
      </SvgPart>
    </SvgStage>
  );
}
