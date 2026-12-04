/**
 * Krzywa grzania lodu (SVG): wykres T(Q) dla 1 kg lodu ogrzewanego od t₀ (domyślnie −10 °C) do pary 120 °C,
 * obok okno z cząsteczkami wody (drgania, sprężynki wiązań, zrywanie wiązań) i dwa wskaźniki:
 * „średnia Eₖ cząsteczki (temperatura)” i „energia zrywania wiązań”.
 *
 * Model (liczby z lekcji t-iii-3): m = 1 kg, c_lodu = 2100, c_wody = 4200 J/(kg·K), L_t = 334 kJ/kg,
 * L_p = 2260 kJ/kg; ciepło właściwe pary ≈ 2000 J/(kg·K) (spoza lekcji, tylko krótki odcinek 100→120 °C).
 * Długości odcinków wykresu liczone z tych wartości (proporcje prawdziwe): 21 + 334 + 420 + 2260 + 40 kJ.
 * Średnia Eₖ cząsteczki jest proporcjonalna do temperatury w kelwinach – wskaźnik i szybkość drgań w oknie
 * zależą tylko od T, więc na płaskich odcinkach stoją, choć Q rośnie.
 *
 * Elementy (id → YAML `parts`): "wykres", "polka-topnienia", "polka-wrzenia", "czasteczki", "wiazania",
 *   "wskaznik-ek", "wskaznik-wiazan".
 * Stan (`params` / `state` / `controls`):
 *   q          – dostarczone ciepło w kJ (0 … ok. 3075 przy t₀ = −10 °C),
 *   zakres     – "calosc" (oś Q do końca) | "poczatek" (oś Q 0–1000 kJ: lepiej widać lód i wodę),
 *   odtwarzaj  – palnik o stałej mocy: scena sama zwiększa q (oś Q jest wtedy też osią czasu),
 *   t0         – temperatura początkowa lodu w °C (domyślnie −10),
 *   jakosciowo – true: wersja dla szkoły podstawowej (bez ciepła właściwego i ciepła przemiany) – znikają długości
 *                odcinków w kJ (21, 334, 420, 2260) i kreska „334 kJ topnienia”, oś jest podpisana słowami, a wskaźnik
 *                energii wiązań mówi tylko „rośnie” / „bez zmian”. Domyślnie false (dawny wygląd).
 */
import { useMemo } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { F, FONT, clamp, lerp, useElementSize, viewWidth } from "./svg-wspolne";
import { fm, reflect, useAnimTime, useAutoplayValue, useBurst } from "./krzywa-grzania-wspolne";

const H = 460;
const C_LOD = 2.1; // kJ/(kg·K)
const C_WODA = 4.2;
const C_PARA = 2.0;
const L_T = 334; // kJ/kg
const L_P = 2260;
const T_END = 120;
const T_MIN = -20;
const T_MAX = 130;
const N = 24;
const COLS = 6;

interface Stan {
  T: number;
  fMelt: number;
  fBoil: number;
  qBonds: number;
  faza: string;
  polka: 0 | 1 | 2;
}

function granice(t0: number) {
  const q1 = C_LOD * (0 - t0);
  const q2 = q1 + L_T;
  const q3 = q2 + C_WODA * 100;
  const q4 = q3 + L_P;
  const q5 = q4 + C_PARA * (T_END - 100);
  return [q1, q2, q3, q4, q5] as const;
}

function stan(q: number, t0: number): Stan {
  const [q1, q2, q3, q4] = granice(t0);
  if (q <= q1) return { T: t0 + q / C_LOD, fMelt: 0, fBoil: 0, qBonds: 0, faza: "lód", polka: 0 };
  if (q <= q2) {
    const f = (q - q1) / L_T;
    return { T: 0, fMelt: f, fBoil: 0, qBonds: q - q1, faza: "lód i woda – topnienie", polka: 1 };
  }
  if (q <= q3) return { T: (q - q2) / C_WODA, fMelt: 1, fBoil: 0, qBonds: L_T, faza: "woda", polka: 0 };
  if (q <= q4) {
    const f = (q - q3) / L_P;
    return { T: 100, fMelt: 1, fBoil: f, qBonds: L_T + (q - q3), faza: "woda i para – wrzenie", polka: 2 };
  }
  return { T: 100 + (q - q4) / C_PARA, fMelt: 1, fBoil: 1, qBonds: L_T + L_P, faza: "para wodna", polka: 0 };
}

function spring(x1: number, y1: number, x2: number, y2: number, n = 6, amp = 3.2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const L = Math.hypot(dx, dy) || 1;
  const nx = -dy / L;
  const ny = dx / L;
  let d = `M${x1.toFixed(1)},${y1.toFixed(1)}`;
  for (let k = 1; k < n; k++) {
    const s = k / n;
    const a = (k % 2 ? 1 : -1) * amp;
    d += ` L${(x1 + dx * s + nx * a).toFixed(1)},${(y1 + dy * s + ny * a).toFixed(1)}`;
  }
  return `${d} L${x2.toFixed(1)},${y2.toFixed(1)}`;
}

export default function KrzywaGrzania() {
  const scene = useScene();
  const t0 = clamp(Number(useSceneValue("t0", -10)) || -10, -40, 0);
  const G = granice(t0);
  const qTot = G[4];
  const q = clamp(Number(useSceneValue("q", 0)) || 0, 0, qTot);
  const zakres = String(useSceneValue("zakres", "calosc"));
  const jakosciowo = !!useSceneValue("jakosciowo", false);
  const playing = useAutoplayValue("odtwarzaj", "q", q, { min: 0, max: Math.round(qTot), inc: zakres === "poczatek" ? 10 : 30, ms: 80 });
  const burst = useBurst(`${q}|${zakres}|${scene.step}`, 4, scene.motion > 0);
  const t = useAnimTime((playing || burst) && scene.motion > 0);

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 460, 900);
  const narrow = W < 720;
  const fs = narrow ? 17 : 15;
  const fsS = narrow ? 16 : 13.5;

  const S = stan(q, t0);
  const TK = S.T + 273.15;

  /* ── wykres ── */
  const gx0 = narrow ? 52 : 66;
  const gx1 = narrow ? W - 18 : Math.round(W * 0.57);
  const gy0 = narrow ? 44 : 52;
  const gy1 = narrow ? 196 : 318;
  const qView = zakres === "poczatek" ? 1000 : qTot;
  const X = (v: number) => gx0 + (Math.min(v, qView) / qView) * (gx1 - gx0);
  const Y = (T: number) => gy1 - ((T - T_MIN) / (T_MAX - T_MIN)) * (gy1 - gy0);
  const pts: [number, number][] = [
    [0, t0],
    [G[0], 0],
    [G[1], 0],
    [G[2], 100],
    [G[3], 100],
    [G[4], T_END],
  ];
  const clip = (lim: number) => {
    const out: [number, number][] = [pts[0]!];
    for (let i = 1; i < pts.length; i++) {
      const [qa, Ta] = pts[i - 1]!;
      const [qb, Tb] = pts[i]!;
      if (qb <= lim) out.push([qb, Tb]);
      else {
        if (lim > qa) out.push([lim, Ta + ((Tb - Ta) * (lim - qa)) / (qb - qa)]);
        break;
      }
    }
    return out;
  };
  const toPath = (p: [number, number][]) => p.map(([a, b], i) => `${i ? "L" : "M"}${X(a).toFixed(1)},${Y(b).toFixed(1)}`).join(" ");
  const full = toPath(clip(qView));
  const done = toPath(clip(Math.min(q, qView)));
  const tickStep = zakres === "poczatek" ? 200 : narrow ? 1000 : 500;
  const xticks: number[] = [];
  for (let v = 0; v <= qView + 1e-6; v += tickStep) xticks.push(v);
  const segs = [
    { a: 0, b: G[0], v: G[0] },
    { a: G[0], b: G[1], v: L_T },
    { a: G[1], b: G[2], v: C_WODA * 100 },
    { a: G[2], b: G[3], v: L_P },
    { a: G[3], b: G[4], v: G[4] - G[3] },
  ];
  const px = X(q);
  const py = Y(S.T);
  const poza = q > qView;

  /* ── okno cząsteczek ── */
  const mx = narrow ? 12 : Math.round(W * 0.57) + 44;
  const mw = narrow ? Math.round(W * 0.5) - 20 : W - 18 - mx;
  const my = narrow ? 262 : 44;
  const mh = narrow ? 186 : 214;
  const sp = Math.min(mw / (COLS + 1), 36);
  const mol = useMemo(() => {
    const rnd = seeded(7);
    const rows = N / COLS;
    const list = Array.from({ length: N }, (_, i) => {
      const r = Math.floor(i / COLS);
      const c = i % COLS;
      return {
        r,
        c,
        // przesunięcia (w jednostkach odstępu sieci)
        lx: (rnd() - 0.5) * 0.7,
        ly: (rnd() - 0.5) * 0.6,
        gx: rnd(),
        gy: rnd(),
        vx: rnd() - 0.5,
        vy: rnd() - 0.5,
        ph: rnd() * Math.PI * 2,
        ph2: rnd() * Math.PI * 2,
        w: 0.8 + rnd() * 0.5,
        rankM: rows - 1 - r + rnd() * 0.9, // topnieje od góry (od powierzchni)
        rankB: rows - 1 - r + rnd() * 1.6, // paruje od powierzchni
      };
    });
    const ordM = [...list.keys()].sort((a, b) => list[b]!.rankM - list[a]!.rankM);
    const ordB = [...list.keys()].sort((a, b) => list[b]!.rankB - list[a]!.rankB);
    const im = new Array<number>(N);
    const ib = new Array<number>(N);
    ordM.forEach((k, n) => (im[k] = n));
    ordB.forEach((k, n) => (ib[k] = n));
    return list.map((m, i) => ({ ...m, iM: im[i]!, iB: ib[i]! }));
  }, []);
  const latW = (COLS - 1 + 0.5) * sp;
  const lx0 = mx + (mw - latW) / 2;
  const ly1 = my + mh - sp * 0.7;
  const speed = Math.sqrt(TK / 273.15);
  const pos = mol.map((m) => {
    const sx = lx0 + m.c * sp + (m.r % 2) * sp * 0.5;
    const sy = ly1 - m.r * sp * 0.88;
    const mM = clamp(S.fMelt * N - m.iM, 0, 1);
    const mB = clamp(S.fBoil * N - m.iB, 0, 1);
    // ciało stałe: drgania w miejscu
    const aS = sp * 0.07;
    const om = 7 * speed * m.w;
    let x = sx + aS * Math.sin(om * t + m.ph);
    let y = sy + aS * Math.cos(om * 1.13 * t + m.ph2);
    if (mM > 0) {
      // ciecz: cząsteczki blisko siebie, ale przesuwają się obok siebie
      const aL = sp * 0.32;
      const qx = sx + m.lx * sp + aL * Math.sin(1.6 * speed * m.w * t + m.ph);
      const qy = sy + sp * 0.12 + m.ly * sp + aL * 0.8 * Math.cos(1.3 * speed * m.w * t + m.ph2);
      x = lerp(x, qx, mM);
      y = lerp(y, qy, mM);
    }
    if (mB > 0) {
      // gaz: daleko od siebie, szybki lot i odbicia od ścianek okna
      const v = 70 * Math.sqrt(TK / 373.15);
      const r = 9;
      const gx = reflect(mx + r + m.gx * (mw - 2 * r), m.vx * v * 2, t, mx + r, mx + mw - r);
      const gy = reflect(my + 30 + m.gy * (mh - 40 - r), m.vy * v * 2, t, my + 30, my + mh - r);
      x = lerp(x, gx, mB);
      y = lerp(y, gy, mB);
    }
    const rr = sp * 0.27;
    return { x: clamp(x, mx + rr + 2, mx + mw - rr - 2), y: clamp(y, my + rr + 2, my + mh - rr - 2), mM, mB };
  });
  const bondsSolid = useMemo(() => {
    const out: [number, number][] = [];
    for (let i = 0; i < N; i++)
      for (let j = i + 1; j < N; j++) {
        const a = mol[i]!;
        const b = mol[j]!;
        const ax = a.c + (a.r % 2) * 0.5;
        const bx = b.c + (b.r % 2) * 0.5;
        const d = Math.hypot(ax - bx, (a.r - b.r) * 0.88);
        if (d < 1.05) out.push([i, j]);
      }
    return out;
  }, [mol]);
  const liquidBonds: [number, number][] = [];
  for (let i = 0; i < N; i++)
    for (let j = i + 1; j < N; j++) {
      const a = pos[i]!;
      const b = pos[j]!;
      if (a.mM < 0.5 || b.mM < 0.5 || a.mB > 0.3 || b.mB > 0.3) continue;
      if (Math.hypot(a.x - b.x, a.y - b.y) < sp * 1.08) liquidBonds.push([i, j]);
    }

  /* ── wskaźniki ── */
  const bx0 = narrow ? Math.round(W * 0.5) + 6 : mx;
  const bx1 = W - 16;
  const bw = bx1 - bx0;
  const by1 = narrow ? 284 : 312;
  const by2 = narrow ? 372 : 386;
  const fracEk = TK / 400;
  const fracB = S.qBonds / (L_T + L_P);
  const naPolce = S.polka > 0;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Krzywa grzania: Q = ${Math.round(q)} kJ, temperatura ${fm(S.T, 0)} °C, ${S.faza}`}>
      <g fontFamily={FONT}>
        {/* ── wykres T(Q) ── */}
        <SvgPart id="wykres" anchor={[gx0 + 24, gy0 + 10]}>
          <g pointerEvents="none">
            <text x={gx0 - 6} y={gy0 - 16} fontSize={fsS} fill={F.muted}>
              t [°C]
            </text>
            {[0, 50, 100].map((v) => (
              <g key={v}>
                <line x1={gx0} y1={Y(v)} x2={gx1} y2={Y(v)} stroke={F.text} strokeOpacity={0.07} />
                <text x={gx0 - 8} y={Y(v)} dy="0.35em" textAnchor="end" fontSize={fsS} fill={F.muted}>
                  {v}
                </text>
              </g>
            ))}
            <line x1={gx0} y1={gy0 - 6} x2={gx0} y2={gy1} stroke={F.line} strokeWidth={2} />
            <line x1={gx0} y1={gy1} x2={gx1 + 6} y2={gy1} stroke={F.line} strokeWidth={2} />
            {xticks.map((v) => (
              <g key={v}>
                <line x1={X(v)} y1={gy1} x2={X(v)} y2={gy1 + 5} stroke={F.line} strokeWidth={1.5} />
                <text x={X(v)} y={gy1 + 20} textAnchor="middle" fontSize={fsS} fill={F.muted}>
                  {v === 0 ? "0" : fm(v, 0)}
                </text>
              </g>
            ))}
            <text x={gx1} y={gy1 - 8} textAnchor="end" fontSize={fsS} fill={F.muted}>
              {jakosciowo ? "dostarczone ciepło [kJ]" : "Q [kJ]"}
            </text>
            {/* długości odcinków */}
            {!jakosciowo && segs.map((s, i) => {
              const a = X(s.a);
              const b = X(Math.min(s.b, qView));
              if (s.a >= qView) return null;
              const wide = b - a;
              const cut = s.b > qView;
              const lab = cut ? `${fm(s.v, 0)} kJ →` : `${fm(s.v, 0)}`;
              const lw = lab.length * fsS * 0.56;
              return (
                <g key={i}>
                  <path d={`M${a + 1},${gy1 + 28} v5 H${b - 1} v-5`} fill="none" stroke={i % 2 ? F.accent : F.dim} strokeOpacity={0.8} strokeWidth={1.4} />
                  {wide > lw + 4 && (
                    <text x={cut ? b - 2 : (a + b) / 2} y={gy1 + 50} textAnchor={cut ? "end" : "middle"} fontSize={fsS} fill={i % 2 ? F.accent : F.muted}>
                      {lab}
                    </text>
                  )}
                </g>
              );
            })}
            <path d={full} fill="none" stroke={F.text} strokeOpacity={0.28} strokeWidth={3} strokeLinejoin="round" />
            <path d={done} fill="none" stroke={F.hot} strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round" />
            {!poza && (
              <g>
                <line x1={gx0} y1={py} x2={px} y2={py} stroke={F.hot} strokeOpacity={0.45} strokeDasharray="4 4" />
                <line x1={px} y1={py} x2={px} y2={gy1} stroke={F.hot} strokeOpacity={0.45} strokeDasharray="4 4" />
                <circle cx={px} cy={py} r={7} fill={F.ink} stroke={F.hot} strokeWidth={3} />
              </g>
            )}
            <text x={gx0 + 58} y={gy0 - 16} fontSize={fs} fontWeight={600} fill={F.text}>
              {jakosciowo
                ? `ciepło: ${fm(q, 0)} kJ · temperatura: ${fm(S.T, S.T % 1 === 0 ? 0 : 1)} °C${poza ? " →" : ""}`
                : `Q = ${fm(q, 0)} kJ · t = ${fm(S.T, S.T % 1 === 0 ? 0 : 1)} °C${poza ? " (poza osią →)" : ""}`}
            </text>
          </g>
        </SvgPart>
        {
          <SvgPart id="polka-topnienia" anchor={[(X(G[0]) + X(G[1])) / 2, Y(0) + 22]}>
            <line x1={X(G[0])} y1={Y(0)} x2={X(G[1])} y2={Y(0)} stroke={F.accent} strokeOpacity={S.polka === 1 ? 0.5 : 0.18} strokeWidth={12} strokeLinecap="round" />
            {X(G[1]) - X(G[0]) > 60 && (
              <text x={(X(G[0]) + X(G[1])) / 2} y={Y(0) - 12} textAnchor="middle" fontSize={fsS} fill={F.accent} pointerEvents="none">
                topnienie
              </text>
            )}
          </SvgPart>
        }
        {G[2] < qView && (
          <SvgPart id="polka-wrzenia" anchor={[(X(G[2]) + X(Math.min(G[3], qView))) / 2, Y(100) + 22]}>
            <line x1={X(G[2])} y1={Y(100)} x2={X(Math.min(G[3], qView))} y2={Y(100)} stroke={F.accent} strokeOpacity={S.polka === 2 ? 0.5 : 0.18} strokeWidth={12} strokeLinecap="round" />
            {X(Math.min(G[3], qView)) - X(G[2]) > 60 && (
              <text x={(X(G[2]) + X(Math.min(G[3], qView))) / 2} y={Y(100) - 12} textAnchor="middle" fontSize={fsS} fill={F.accent} pointerEvents="none">
                wrzenie
              </text>
            )}
          </SvgPart>
        )}

        {/* ── okno cząsteczek ── */}
        <SvgPart id="czasteczki" anchor={[mx + mw - 16, my + 16]}>
          <rect x={mx} y={my} width={mw} height={mh} rx={12} fill={F.panel} stroke={F.line} />
          <text x={mx + 12} y={my + 22} fontSize={narrow ? 16 : fs} fontWeight={600} fill={F.text} pointerEvents="none">
            {S.faza}
          </text>
          {pos.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={sp * 0.27} fill={F.minus} fillOpacity={0.9} stroke={F.ink} strokeWidth={1.5} pointerEvents="none" />
          ))}
        </SvgPart>
        <SvgPart id="wiazania" anchor={[mx + 18, my + mh - 18]}>
          <g pointerEvents="none">
            {bondsSolid.map(([i, j]) => {
              const a = pos[i]!;
              const b = pos[j]!;
              if (a.mM >= 0.5 || b.mM >= 0.5) return null;
              const dx = b.x - a.x;
              const dy = b.y - a.y;
              const L = Math.hypot(dx, dy) || 1;
              const r = sp * 0.3;
              return <path key={`${i}-${j}`} d={spring(a.x + (dx / L) * r, a.y + (dy / L) * r, b.x - (dx / L) * r, b.y - (dy / L) * r)} fill="none" stroke={F.muted} strokeWidth={1.5} strokeOpacity={0.85} />;
            })}
            {liquidBonds.map(([i, j]) => {
              const a = pos[i]!;
              const b = pos[j]!;
              return <line key={`l${i}-${j}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={F.muted} strokeOpacity={0.45} strokeWidth={1.2} strokeDasharray="3 4" />;
            })}
          </g>
        </SvgPart>
        {naPolce && (
          <text x={narrow ? bx0 : mx + mw / 2} y={narrow ? 446 : my + mh + 26} textAnchor={narrow ? "start" : "middle"} fontSize={fsS} fontWeight={600} fill={F.accent} pointerEvents="none">
            {narrow ? "temperatura stoi!" : "temperatura stoi – ciepło zrywa wiązania"}
          </text>
        )}

        {/* ── wskaźniki ── */}
        <SvgPart id="wskaznik-ek" anchor={[bx1 - 12, by1 - 4]}>
          <g pointerEvents="none">
            <text x={bx0} y={by1} fontSize={fsS} fill={F.muted}>
              {narrow ? "średnia Eₖ cząsteczki" : "średnia Eₖ cząsteczki (temperatura)"}
            </text>
            <rect x={bx0} y={by1 + 10} width={bw} height={16} rx={8} fill={F.text} fillOpacity={0.06} />
            <rect x={bx0} y={by1 + 10} width={Math.max(4, bw * fracEk)} height={16} rx={8} fill={F.hot} />
            <text x={bx0} y={by1 + 48} fontSize={fs} fontWeight={600} fill={F.hot}>
              {`${fm(S.T, S.T % 1 === 0 ? 0 : 1)} °C = ${fm(TK, 0)} K`}
            </text>
          </g>
        </SvgPart>
        <SvgPart id="wskaznik-wiazan" anchor={[bx1 - 12, by2 - 4]}>
          <g pointerEvents="none">
            <text x={bx0} y={by2} fontSize={fsS} fill={F.muted}>
              energia zrywania wiązań
            </text>
            <rect x={bx0} y={by2 + 10} width={bw} height={16} rx={8} fill={F.text} fillOpacity={0.06} />
            <rect x={bx0} y={by2 + 10} width={Math.max(S.qBonds > 0 ? 4 : 0, bw * fracB)} height={16} rx={8} fill={F.accent} />
            <line x1={bx0 + (bw * L_T) / (L_T + L_P)} y1={by2 + 6} x2={bx0 + (bw * L_T) / (L_T + L_P)} y2={by2 + 30} stroke={F.text} strokeOpacity={0.5} strokeWidth={1.5} />
            <text x={bx0} y={by2 + 48} fontSize={fs} fontWeight={600} fill={F.accent}>
              {jakosciowo ? (naPolce ? "rośnie" : "bez zmian") : `${fm(S.qBonds, 0)} kJ`}
            </text>
            {!narrow && (
              <text x={bx1} y={by2 + 48} textAnchor="end" fontSize={fsS} fill={F.muted}>
                {jakosciowo ? "kreska: cały lód stopiony" : `kreska: ${L_T} kJ topnienia`}
              </text>
            )}
          </g>
        </SvgPart>
      </g>
    </SvgStage>
  );
}
