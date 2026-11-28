/**
 * Pole jako liczba kwadratów jednostkowych (SVG, kl. IV).
 *
 * Kwadraty wskakują na figurę jeden po drugim, a licznik rośnie. Tryby (`tryb`):
 *   "kartki"    – kartka Mai 6 × 2 i kartka Kacpra 4 × 4: nałożone na siebie obie wystają (`naloz`),
 *                 więc mierzymy jednakowymi kwadratami: 12 < 16,
 *   "czworki"   – pięć różnych kształtów z 4 kwadratów (pasek, kwadrat, L, T, schodek) – to samo pole,
 *   "polowki"   – łódka z 7 całych kratek i 4 połówek: dwie połówki = jedna kratka, pole 9,
 *   "prostokat" – prostokąt a × b liczony rzędami: b rzędów po a kratek → P = a · b.
 *
 * Elementy (id → YAML `parts`): jednostka, figura-a, figura-b, licznik, pasek, kwadrat, litera-l, litera-t, schodek,
 *   cala, polowka, rzad, bok-a, bok-b, wzor.
 * Stan: tryb, ile (ile kwadratów ułożono – kartki/czworki/polowki), naloz (kartki), a, b, rzedy (prostokat),
 *   wzor (pokaż wzór P = a · b), jedn (jednostka długości boku, np. "cm"; puste = kratki),
 *   amax, bmax (największe boki – stała skala rysunku), podpisA, podpisB (nazwy kartek).
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import { OBWOD, POLE, STYL, TLO, brzeg, kratek, kwadratow, useLinear } from "./plot-i-trawnik-wspolne";

const H = 440;

type Half = "ur" | "ul" | "ll" | "lr";
interface Cell {
  x: number;
  y: number;
  half?: Half;
}

const prostokat = (a: number, b: number): Cell[] => {
  const out: Cell[] = [];
  for (let y = 0; y < b; y++) for (let x = 0; x < a; x++) out.push({ x, y });
  return out;
};

/** Kształty z czterech kwadratów (x w prawo, y w dół). */
const CZWORKI: { id: string; nazwa: string; cells: Cell[]; w: number; h: number }[] = [
  { id: "pasek", nazwa: "pasek", cells: [{ x: 0, y: 0 }, { x: 0, y: 1 }, { x: 0, y: 2 }, { x: 0, y: 3 }], w: 1, h: 4 },
  { id: "kwadrat", nazwa: "kwadrat", cells: prostokat(2, 2), w: 2, h: 2 },
  { id: "litera-l", nazwa: "L", cells: [{ x: 0, y: 0 }, { x: 0, y: 1 }, { x: 0, y: 2 }, { x: 1, y: 2 }], w: 2, h: 3 },
  { id: "litera-t", nazwa: "T", cells: [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 }, { x: 1, y: 1 }], w: 3, h: 2 },
  { id: "schodek", nazwa: "schodek", cells: [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 1, y: 1 }, { x: 2, y: 1 }], w: 3, h: 2 },
];

/** Łódka: 7 całych kratek (najpierw) i 4 połówki (potem). */
const LODKA: Cell[] = [
  { x: 0, y: 2 }, { x: 1, y: 2 }, { x: 2, y: 2 }, { x: 3, y: 2 }, // pokład
  { x: 1, y: 3 }, { x: 2, y: 3 }, // kadłub
  { x: 1, y: 1 }, // żagiel
  { x: 0, y: 3, half: "ur" }, { x: 3, y: 3, half: "ul" }, // dziób i rufa
  { x: 2, y: 1, half: "ll" }, { x: 1, y: 0, half: "ll" }, // skos żagla
];
const LODKA_OBRYS = [[1, 4], [3, 4], [4, 3], [4, 2], [3, 2], [1, 0], [1, 2], [0, 2], [0, 3]] as const;

/** Kwadrat jednostkowy albo jego połówka (trójkąt) w pikselach. */
function Kafel({ X, Y, c, half, pop = true }: { X: number; Y: number; c: number; half?: Half; pop?: boolean }) {
  const g = Math.max(1.5, c * 0.05);
  if (!half)
    return <rect className={pop ? "pt-pop" : undefined} x={X + g} y={Y + g} width={c - 2 * g} height={c - 2 * g} rx={Math.min(5, c * 0.12)} fill={POLE} fillOpacity={0.82} />;
  const TL = `${X + g},${Y + g}`;
  const TR = `${X + c - g},${Y + g}`;
  const BL = `${X + g},${Y + c - g}`;
  const BR = `${X + c - g},${Y + c - g}`;
  const pts = { ur: [TL, TR, BR], ul: [TL, TR, BL], ll: [TL, BL, BR], lr: [TR, BR, BL] }[half];
  return <polygon className={pop ? "pt-pop" : undefined} points={pts.join(" ")} fill={POLE} fillOpacity={0.55} stroke={POLE} strokeWidth={1.5} strokeLinejoin="round" />;
}

/** Siatka kratek w prostokącie (cienkie linie). */
function Siatka({ x, y, w, h, c, opacity = 0.16 }: { x: number; y: number; w: number; h: number; c: number; opacity?: number }) {
  const l: ReactNode[] = [];
  for (let i = 1; i < w; i++) l.push(<line key={`v${i}`} x1={x + i * c} x2={x + i * c} y1={y} y2={y + h * c} />);
  for (let j = 1; j < h; j++) l.push(<line key={`h${j}`} x1={x} x2={x + w * c} y1={y + j * c} y2={y + j * c} />);
  return (
    <g stroke={P.text} strokeOpacity={opacity} strokeWidth={1} pointerEvents="none">
      {l}
    </g>
  );
}

/** Brzeg figury z całych kratek. */
function Obrys({ cells, X, Y, c, color = P.line, width = 2.5 }: { cells: Cell[]; X: number; Y: number; c: number; color?: string; width?: number }) {
  return (
    <g stroke={color} strokeWidth={width} strokeLinecap="round" pointerEvents="none">
      {brzeg(cells).map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={X + x1 * c} y1={Y + y1 * c} x2={X + x2 * c} y2={Y + y2 * c} />
      ))}
    </g>
  );
}

const T = (props: { x: number; y: number; children: ReactNode; fs?: number; fill?: string; w?: number; a?: "start" | "middle" | "end" }) => (
  <text x={props.x} y={props.y} fontSize={props.fs ?? 18} fontWeight={props.w ?? 500} fill={props.fill ?? P.text} textAnchor={props.a ?? "start"} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
    {props.children}
  </text>
);

export default function KratkiPola() {
  const scene = useScene();
  const tryb = String(useSceneValue("tryb", "kartki"));
  const ile = Math.max(0, Number(useSceneValue("ile", 0)) || 0);
  const naloz = !!useSceneValue("naloz", false);
  const amax = Number(useSceneValue("amax", 10)) || 10;
  const bmax = Number(useSceneValue("bmax", 8)) || 8;
  const a = Math.min(amax, Math.max(1, Math.round(Number(useSceneValue("a", 6)) || 6)));
  const b = Math.min(bmax, Math.max(1, Math.round(Number(useSceneValue("b", 4)) || 4)));
  const rzedy = Math.min(b, Math.max(0, Math.round(Number(useSceneValue("rzedy", 0)) || 0)));
  const wzor = !!useSceneValue("wzor", false);
  const jedn = String(useSceneValue("jedn", "cm"));
  const podpisA = String(useSceneValue("podpisA", "kartka Mai"));
  const podpisB = String(useSceneValue("podpisB", "kartka Kacpra"));
  const ruch = scene.motion > 0;
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 420, 900, 540);
  const narrow = W < 620;
  const sel = scene.active ?? scene.focus;

  const ileT = useLinear(ile, tryb === "polowki" ? 5 : 8, ruch);
  const rzT = useLinear(tryb === "prostokat" ? rzedy : 0, 2.2, ruch);
  const n = Math.floor(ileT + 1e-6);

  let body: ReactNode = null;
  let opis = "";

  if (tryb === "kartki") {
    /* ── kartka Mai 6 × 2 i kartka Kacpra 4 × 4 ── */
    const A = prostokat(6, 2);
    const B = prostokat(4, 4);
    const c = narrow ? Math.min(44, (W - 24 - 150) / 6, (H - 110) / 7) : Math.min(46, (W - 60) / 12);
    const x0 = narrow ? 24 : (W - 12 * c) / 2;
    const y0 = narrow ? 70 : 96;
    const K = narrow ? { x: x0 + c, y: y0 + 3 * c } : { x: x0 + 8 * c, y: y0 };
    const M0 = narrow ? { x: x0, y: y0 } : { x: x0, y: y0 + 2 * c };
    const M = naloz ? { x: K.x - c, y: K.y + c } : M0;
    const nA = Math.min(A.length, n);
    const nB = Math.min(B.length, n);
    const lab = (cx: number, cy: number, name: string, k: number, anchor: "middle" | "start") => (
      <g pointerEvents="none">
        <T x={cx} y={cy} fs={17} fill={P.muted} a={anchor}>
          {name}
        </T>
        <T x={cx} y={cy + 28} fs={22} w={700} fill={k > 0 ? POLE : P.dim} a={anchor}>
          {k} {kwadratow(k)}
        </T>
      </g>
    );
    const labA = narrow ? [M0.x + 6 * c + 14, M0.y + c - 6, "start"] as const : [M0.x + 3 * c, y0 + 4 * c + 34, "middle"] as const;
    const labB = narrow ? [K.x + 4 * c + 14, K.y + 2 * c - 6, "start"] as const : [K.x + 2 * c, y0 + 4 * c + 34, "middle"] as const;
    body = (
      <>
        <SvgPart id="jednostka" anchor={[x0 + c + 18, 28]}>
          <Kafel X={x0} Y={18} c={Math.min(c, 40)} pop={false} />
          <T x={x0 + Math.min(c, 40) + 12} y={18 + Math.min(c, 40) / 2 + 6} fs={16} fill={P.muted}>
            jednostka: jeden kwadrat
          </T>
        </SvgPart>
        <SvgPart id="figura-b" anchor={[K.x + 4 * c, K.y]}>
          <rect x={K.x} y={K.y} width={4 * c} height={4 * c} fill="#ffffff" fillOpacity={0.04} />
          <Siatka x={K.x} y={K.y} w={4} h={4} c={c} opacity={n > 0 ? 0.16 : 0} />
          {B.slice(0, nB).map((q, i) => (
            <Kafel key={i} X={K.x + q.x * c} Y={K.y + q.y * c} c={c} />
          ))}
          <Obrys cells={B} X={K.x} Y={K.y} c={c} />
        </SvgPart>
        <SvgPart id="figura-a" anchor={[M.x, M.y]}>
          <g className="pt-mv" style={{ transform: `translate(${M.x}px, ${M.y}px)` }}>
            <rect x={0} y={0} width={6 * c} height={2 * c} fill={naloz ? P.y : "#ffffff"} fillOpacity={naloz ? 0.28 : 0.04} />
            <Siatka x={0} y={0} w={6} h={2} c={c} opacity={n > 0 ? 0.16 : 0} />
            {A.slice(0, nA).map((q, i) => (
              <Kafel key={i} X={q.x * c} Y={q.y * c} c={c} />
            ))}
            <Obrys cells={A} X={0} Y={0} c={c} color={naloz ? P.y : P.line} />
          </g>
        </SvgPart>
        <SvgPart id="licznik" anchor={[labB[0] + (narrow ? 120 : 70), labB[1] + 10]}>
          <g className="pt-fade" style={{ opacity: naloz ? 0 : 1 }}>
            {lab(labA[0], labA[1], podpisA, nA, labA[2])}
            {lab(labB[0], labB[1], podpisB, nB, labB[2])}
          </g>
        </SvgPart>
      </>
    );
    opis = naloz
      ? "Obie kartki wystają poza siebie – nakładanie nic nie rozstrzyga."
      : nB >= 16
        ? `${nB} > ${nA} – ${podpisB} ma większe pole`
        : n > 0
          ? "Jednakowe kwadraty: bez szpar i bez nakładania"
          : "Która kartka ma większe pole?";
  } else if (tryb === "czworki") {
    /* ── pięć kształtów z czterech kwadratów ── */
    const rows = narrow ? [[0, 1, 2], [3, 4]] : [[0, 1, 2, 3, 4]];
    const c = narrow ? Math.min(44, (W - 40) / 7, (H - 230) / 6) : Math.min(46, (W - 40) / 15);
    const k = Math.min(4, n);
    let y = narrow ? 34 : 110;
    const items: ReactNode[] = [];
    rows.forEach((row, ri) => {
      const rowW = row.reduce((s, i) => s + CZWORKI[i]!.w, 0) + (row.length - 1);
      const rowH = Math.max(...row.map((i) => CZWORKI[i]!.h));
      let x = (W - rowW * c) / 2;
      row.forEach((i) => {
        const f = CZWORKI[i]!;
        const X = x;
        const Y = y + (rowH - f.h) * c;
        items.push(
          <SvgPart key={f.id} id={f.id} anchor={[X + f.w * c, Y]}>
            {f.cells.map((q, j) => (
              <rect key={`b${j}`} x={X + q.x * c} y={Y + q.y * c} width={c} height={c} fill="#ffffff" fillOpacity={0.04} />
            ))}
            {f.cells.slice(0, k).map((q, j) => (
              <Kafel key={j} X={X + q.x * c} Y={Y + q.y * c} c={c} />
            ))}
            <Obrys cells={f.cells} X={X} Y={Y} c={c} />
            <T x={X + (f.w * c) / 2} y={y + rowH * c + 28} fs={17} fill={P.muted} a="middle">
              {f.nazwa}
            </T>
          </SvgPart>,
        );
        x += (f.w + 1) * c;
      });
      y += rowH * c + (ri === 0 && narrow ? 52 : 0);
    });
    body = (
      <>
        {items}
        <SvgPart id="licznik" anchor={[W / 2 + 150, H - 66]}>
          <T x={W / 2} y={H - 56} fs={22} w={700} fill={k > 0 ? POLE : P.dim} a="middle">
            {k} {kwadratow(k)} w każdej figurze
          </T>
        </SvgPart>
      </>
    );
    opis = k >= 4 ? "Różne kształty – to samo pole: 4 kwadraty" : "Układamy po jednym kwadracie w każdej figurze";
  } else if (tryb === "polowki") {
    /* ── łódka: całe kratki i połówki ── */
    const c = narrow ? Math.min(56, (H - 200) / 4, (W - 60) / 4) : Math.min(72, (H - 130) / 4);
    const bx = narrow ? (W - 4 * c) / 2 : W * 0.42 - 4 * c;
    const by = narrow ? 26 : (H - 4 * c) / 2 - 20;
    const k = Math.min(LODKA.length, n);
    const cale = LODKA.slice(0, k).filter((q) => !q.half).length;
    const pol = k - cale;
    const tx = narrow ? 28 : W * 0.42 + 40;
    let ty = narrow ? by + 4 * c + 44 : by + 30;
    const dy = narrow ? 30 : 40;
    const line = (key: string, el: ReactNode) => {
      const y = ty;
      ty += dy;
      return <g key={key} transform={`translate(0 ${y})`}>{el}</g>;
    };
    body = (
      <>
        <SvgPart id="cala" anchor={[bx + 3 * c, by + 2 * c]}>
          <polygon points={LODKA_OBRYS.map(([x, y]) => `${bx + x * c},${by + y * c}`).join(" ")} fill="#ffffff" fillOpacity={0.04} />
          <Siatka x={bx} y={by} w={4} h={4} c={c} opacity={0.14} />
          {LODKA.slice(0, k).filter((q) => !q.half).map((q, i) => (
            <Kafel key={i} X={bx + q.x * c} Y={by + q.y * c} c={c} />
          ))}
        </SvgPart>
        <SvgPart id="polowka" anchor={[bx + 0.3 * c, by + 3.7 * c]}>
          {LODKA.slice(0, k).filter((q) => q.half).map((q, i) => (
            <g key={i}>
              <Kafel X={bx + q.x * c} Y={by + q.y * c} c={c} half={q.half} />
              <text
                x={bx + q.x * c + (q.half === "ur" || q.half === "lr" ? 0.68 : 0.32) * c}
                y={by + q.y * c + (q.half === "ur" || q.half === "ul" ? 0.4 : 0.78) * c}
                fontSize={Math.max(15, c * 0.3)}
                fontWeight={700}
                fill={TLO}
                textAnchor="middle"
                fontFamily={FONT}
                pointerEvents="none"
              >
                ½
              </text>
            </g>
          ))}
        </SvgPart>
        <polygon points={LODKA_OBRYS.map(([x, y]) => `${bx + x * c},${by + y * c}`).join(" ")} fill="none" stroke={P.line} strokeWidth={2.5} strokeLinejoin="round" pointerEvents="none" />
        <SvgPart id="licznik" anchor={[tx + 240, ty + 4]}>
          {line("c", <T x={tx} y={0} fs={19}>całe kratki: <tspan fill={POLE} fontWeight={700}>{cale}</tspan></T>)}
          {line("p", <T x={tx} y={0} fs={19}>połówki: <tspan fill={POLE} fontWeight={700}>{pol}</tspan></T>)}
          {pol >= 2 && line("z", <T x={tx} y={0} fs={17} fill={P.muted}>{pol} połówki = {Math.floor(pol / 2)} {kratek(Math.floor(pol / 2))}</T>)}
          {k >= LODKA.length && line("w", <T x={tx} y={0} fs={22} w={700} fill={POLE}>pole: {cale} + {pol / 2} = {cale + pol / 2} {kratek(cale + pol / 2)}</T>)}
        </SvgPart>
      </>
    );
    opis = k >= LODKA.length ? "Dwie połówki składają się w jedną całą kratkę" : k > 7 ? "Teraz połówki: każda to ½ kratki" : "Najpierw liczymy całe kratki";
  } else {
    /* ── prostokąt a × b liczony rzędami ── */
    const panelW = narrow ? 0 : 300;
    const c = narrow ? Math.min(46, (W - 90) / amax, (H - 172) / bmax) : Math.min(48, (W - panelW - 110) / amax, (H - 120) / bmax);
    const rx = narrow ? (W - amax * c) / 2 + 10 : 70;
    const bottom = narrow ? 26 + bmax * c : (H + bmax * c) / 2 - 10;
    const ry = bottom - b * c;
    const full = Math.floor(rzT + 1e-6);
    const frac = rzT - full;
    const cells: ReactNode[] = [];
    for (let r = 0; r < b; r++) {
      const shown = r < full ? a : r === full ? Math.floor(frac * a + 1e-6) : 0;
      for (let x = 0; x < shown; x++) cells.push(<Kafel key={`${r}-${x}`} X={rx + x * c} Y={bottom - (r + 1) * c} c={c} />);
    }
    const u = jedn ? ` ${jedn}` : "";
    const u2 = jedn ? ` ${jedn}²` : ` ${kratek(a * b)}`;
    const sq = a === b;
    const suma = full > 0 && full <= 5 ? Array(full).fill(a).join(" + ") + (full > 1 ? ` = ${a * full}` : "") : full > 5 ? `${full} · ${a} = ${a * full}` : "";
    const tx = narrow ? 24 : W - panelW + 6;
    const ty0 = narrow ? bottom + 50 : 90;
    const off = narrow ? [0, 28, 58, 88] : [0, 38, 84, 128];
    const fs = narrow ? 18 : 19;
    body = (
      <>
        <SvgPart id="rzad" anchor={[rx + a * c + 34, bottom - c / 2]}>
          <rect x={rx} y={ry} width={a * c} height={b * c} fill="#ffffff" fillOpacity={0.04} />
          <Siatka x={rx} y={ry} w={a} h={b} c={c} />
          {cells}
          {sel === "rzad" && <rect x={rx - 4} y={bottom - c - 4} width={a * c + 8} height={c + 8} rx={8} fill="none" stroke={P.text} strokeWidth={2.5} />}
          {Array.from({ length: Math.min(full, b) }, (_, r) => (
            <T key={r} x={rx + a * c + 12} y={bottom - r * c - c / 2 + 6} fs={Math.min(17, c * 0.5)} fill={P.muted}>
              {a}
            </T>
          ))}
        </SvgPart>
        <rect x={rx} y={ry} width={a * c} height={b * c} fill="none" stroke={OBWOD} strokeOpacity={0.9} strokeWidth={3} pointerEvents="none" />
        <SvgPart id="bok-a" anchor={[rx + (a * c) / 2 + 60, bottom + 26]}>
          <T x={rx + (a * c) / 2} y={bottom + 28} fs={18} w={700} a="middle">
            a = {a}
            {u}
          </T>
        </SvgPart>
        <SvgPart id="bok-b" anchor={[rx - 30, ry - 20]}>
          <T x={rx - 12} y={ry + (b * c) / 2 + 6} fs={18} w={700} a="end">
            {narrow ? b : `b = ${b}${u}`}
          </T>
        </SvgPart>
        <SvgPart id="wzor" anchor={[tx + 200, ty0 + (narrow ? 66 : 120)]}>
          <T x={tx} y={ty0} fs={fs} fill={P.muted}>
            {full === 0 ? `w rzędzie mieści się ${a} ${kwadratow(a)}` : `${full} ${odmRzad(full)} po ${a} ${kwadratow(a)}`}
          </T>
          {suma && (
            <T x={tx} y={ty0 + off[1]!} fs={fs}>
              {suma}
            </T>
          )}
          {full >= b && (
            <T x={tx} y={ty0 + off[2]!} fs={22} w={700} fill={POLE}>
              P = {a} · {b} = {a * b}
              {u2}
            </T>
          )}
          {wzor && (
            <T x={tx} y={ty0 + off[3]!} fs={fs} w={700}>
              {sq ? "kwadrat: P = a · a" : "P = a · b"}
            </T>
          )}
        </SvgPart>
      </>
    );
    opis = full >= b ? `${b} ${odmRzad(b)} po ${a} – zamiast liczyć po jednym, mnożymy` : "Kwadraty układamy rzędami, jeden rząd nad drugim";
  }

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Pole jako liczba kwadratów jednostkowych. ${opis}`}>
      <style>{STYL}</style>
      {body}
      {!(narrow && tryb === "prostokat") && (
      <T x={W / 2} y={H - 22} fs={narrow ? 16 : 18} fill={P.muted} a="middle">
        {opis}
      </T>
      )}
    </SvgStage>
  );
}

function odmRzad(n: number) {
  if (n === 1) return "rząd";
  const d = n % 10;
  const s = n % 100;
  return d >= 2 && d <= 4 && (s < 12 || s > 14) ? "rzędy" : "rzędów";
}
