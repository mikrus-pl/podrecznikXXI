/**
 * Balon z balonikami i workami piasku – dodawanie i odejmowanie liczb całkowitych (SVG).
 *
 * Kosz balonu wisi na pionowej osi (metry). Każdy balonik z helem to +1 (ciągnie 1 m w górę), każdy worek
 * piasku to −1 (ciągnie 1 m w dół); wysokość = liczba baloników − liczba worków. Cztery przyciski-ruchy:
 * dodaj balonik (+ (+1)), dodaj worek (+ (−1)), odczep balonik (− (+1)), odczep worek (− (−1)).
 * Kolejne kliknięcia tego samego ruchu sumują się w jeden rachunek, np. trzy razy „odczep worek”:
 * 5 − (−3) = 5 + 3 = 8 – balon idzie w górę. Rachunek zapisuje się w panelu obok rysunku.
 * Przełącznik „pary” łączy balonik z workiem w parę, która znosi się do zera (+1 i −1 = 0).
 *
 * Elementy (id → YAML `parts`): "balonik", "worek", "kosz", "os", "zero", "ruchy", "rachunek".
 * Stan: p, n (ile baloników i worków na starcie), ruch ("" | "+b" | "+w" | "-b" | "-w") i ile (ile razy ruch
 * wykonano – do kroków przewodnika), pary (bool), min, max (params: zakres osi, domyślnie −8…10).
 * Ruchy z przycisków są lokalne i wracają do ustawień kroku przy zmianie kroku.
 */
import { useEffect, useState } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";

const H = 440;
const MAXN = 12;

type Ruch = "" | "+b" | "+w" | "-b" | "-w";

export default function BalonIWorki() {
  const scene = useScene();
  const pIn = clampInt(useSceneValue("p", 8), 0, MAXN);
  const nIn = clampInt(useSceneValue("n", 3), 0, MAXN);
  const ruchIn = String(useSceneValue("ruch", "")) as Ruch;
  const ileIn = clampInt(useSceneValue("ile", 0), 0, MAXN);
  const pary = !!useSceneValue("pary", false);
  const lo = Math.round(Number(useSceneValue("min", -8)));
  const hi = Math.max(lo + 6, Math.round(Number(useSceneValue("max", 10))));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 900);
  const narrow = W < 620;

  // stan lokalny: start + jeden rodzaj ruchu powtórzony `ile` razy
  const [st, setSt] = useState({ p0: pIn, n0: nIn, ruch: ruchIn, ile: ileIn });
  const resetKey = `${pIn}|${nIn}|${ruchIn}|${ileIn}|${scene.step}`;
  useEffect(() => setSt({ p0: pIn, n0: nIn, ruch: ruchIn, ile: ileIn }), [resetKey]); // eslint-disable-line react-hooks/exhaustive-deps

  const after = (s: typeof st) => {
    let p = s.p0;
    let n = s.n0;
    if (s.ruch === "+b") p += s.ile;
    if (s.ruch === "+w") n += s.ile;
    if (s.ruch === "-b") p -= s.ile;
    if (s.ruch === "-w") n -= s.ile;
    return { p: Math.max(0, p), n: Math.max(0, n) };
  };
  const { p, n } = after(st);
  const h0 = st.p0 - st.n0;
  const h = p - n;

  const can = (r: Ruch) => {
    const q = { p: p + (r === "+b" ? 1 : r === "-b" ? -1 : 0), n: n + (r === "+w" ? 1 : r === "-w" ? -1 : 0) };
    return q.p >= 0 && q.n >= 0 && q.p <= MAXN && q.n <= MAXN && q.p - q.n >= lo && q.p - q.n <= hi;
  };
  const doMove = (r: Ruch) => {
    if (!can(r)) return;
    setSt((s) => {
      if (s.ruch === r) return { ...s, ile: s.ile + 1 };
      const cur = after(s);
      return { p0: cur.p, n0: cur.n, ruch: r, ile: 1 };
    });
  };
  const reset = () => setSt({ p0: pIn, n0: nIn, ruch: ruchIn, ile: ileIn });

  /* ── geometria ── */
  // na wąskim płótnie: rysunek po lewej, rachunek po prawej, przyciski w rzędzie na dole
  const colW = narrow ? 214 : Math.min(470, W * 0.5);
  const axX = narrow ? 42 : 74;
  const bxC = axX + (colW - axX) * 0.56;
  const top = narrow ? 128 : 108;
  const bot = narrow ? 318 : 352;
  const Y = (v: number) => bot - ((v - lo) / (hi - lo)) * (bot - top);
  const [hT] = useTween([h], 3.5, scene.motion > 0);
  const basketY = Y(hT!);
  const labelEvery = (bot - top) / (hi - lo) >= 20 ? 1 : 2;

  const sel = scene.active ?? scene.focus;
  const paired = pary ? Math.min(p, n) : 0;

  // układ baloników (nad koszem) i worków (pod koszem): rzędy po 6
  const per = narrow ? 5 : 6;
  const balloon = (i: number, count = p) => {
    const r = Math.floor(i / per);
    const inRow = Math.min(per, count - r * per);
    const c = i % per;
    return { x: bxC + (c - (inRow - 1) / 2) * 23, y: -58 - r * 25 };
  };
  const bag = (i: number, count: number) => {
    const r = Math.floor(i / per);
    const inRow = Math.min(per, count - r * per);
    const c = i % per;
    return { x: bxC + (c - (inRow - 1) / 2) * 23, y: 30 + r * 24 };
  };

  // odczepione (animacja jednorazowa): baloniki odlatują, worki spadają
  const detachedB = st.ruch === "-b" ? st.ile : 0;
  const detachedW = st.ruch === "-w" ? st.ile : 0;

  /* ── rachunek ── */
  const z = (v: number) => liczba(v);
  const k = st.ile;
  let r1 = `wysokość: ${z(h)} m`;
  let r2 = "";
  let r3 = `${p} ${odm(p, "balonik", "baloniki", "baloników")}, ${n} ${odm(n, "worek", "worki", "worków")}`;
  if (st.ruch && k > 0) {
    if (st.ruch === "+b") {
      r1 = `${z(h0)} + ${k} = ${z(h)}`;
      r3 = `dokładamy ${k} ${odm(k, "balonik", "baloniki", "baloników")} – w górę o ${k}`;
    }
    if (st.ruch === "+w") {
      r1 = `${z(h0)} + (−${k}) = ${z(h)}`;
      r2 = `= ${z(h0)} − ${k} = ${z(h)}`;
      r3 = `doczepiamy ${k} ${odm(k, "worek", "worki", "worków")} – w dół o ${k}`;
    }
    if (st.ruch === "-b") {
      r1 = `${z(h0)} − ${k} = ${z(h)}`;
      r3 = `odczepiamy ${k} ${odm(k, "balonik", "baloniki", "baloników")} – w dół o ${k}`;
    }
    if (st.ruch === "-w") {
      r1 = `${z(h0)} − (−${k}) = ${z(h)}`;
      r2 = `= ${z(h0)} + ${k} = ${z(h)}`;
      r3 = `odczepiamy ${k} ${odm(k, "worek", "worki", "worków")} – w górę o ${k}`;
    }
  }
  if (pary && paired > 0) r3 = `${paired} ${odm(paired, "para", "pary", "par")} (+1 i −1) = 0, zostaje ${z(h)}`;

  /* ── przyciski ── */
  const panelX = colW + (narrow ? 4 : 24);
  const panelW = W - panelX - (narrow ? 8 : 24);
  const btnW = narrow ? (W - 16 - 24) / 4 : (panelW - 10) / 2;
  const btnH = narrow ? 46 : 60;
  const BTN: { r: Ruch; top: string; sub: string; col: string }[] = [
    { r: "+b", top: "+ (+1)", sub: "dodaj balonik", col: P.accent },
    { r: "+w", top: "+ (−1)", sub: "dodaj worek", col: P.warn },
    { r: "-b", top: "− (+1)", sub: "odczep balonik", col: P.accent },
    { r: "-w", top: "− (−1)", sub: "odczep worek", col: P.warn },
  ];
  const btnTop = narrow ? H - btnH - 8 : 26;
  const textY = narrow ? 150 : btnTop + 2 * btnH + 10 + 52;
  const fsR = narrow ? 25 : 28;
  const r3lines = narrow ? r3.split(/ – |, /) : [r3];

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Balon na wysokości ${z(h)} m. ${r1}`}>
      <style>{`
        .bw-fly { animation: bw-fly 1.2s cubic-bezier(.4,.1,.6,1) forwards; }
        .bw-fall { animation: bw-fall .9s cubic-bezier(.5,0,.9,.6) forwards; }
        @keyframes bw-fly { from { transform: translateY(0); opacity: 1; } to { transform: translateY(-140px); opacity: 0; } }
        @keyframes bw-fall { from { transform: translateY(0); opacity: 1; } to { transform: translateY(150px); opacity: 0; } }
        .bw-btn { cursor: pointer; }
        .bw-btn:hover rect { fill-opacity: .26; }
        @media (prefers-reduced-motion: reduce) { .bw-fly, .bw-fall { animation: none; opacity: 0; } }
      `}</style>

      {/* oś wysokości */}
      <SvgPart id="os" anchor={[axX - 22, top - 34]}>
        <line x1={axX} x2={axX} y1={bot + 10} y2={top - 30} stroke={P.line} strokeWidth={3} />
        <path d={`M${axX - 8},${top - 26} L${axX},${top - 42} L${axX + 8},${top - 26} Z`} fill={P.text} />
        <text x={axX + 14} y={top - 30} fontSize={14} fill={P.muted} fontFamily={FONT}>
          m
        </text>
        {Array.from({ length: hi - lo + 1 }, (_, i) => lo + i).map((v) => (
          <g key={v} pointerEvents="none">
            <line x1={axX - (v % 5 === 0 ? 9 : 5)} x2={axX + (v % 5 === 0 ? 9 : 5)} y1={Y(v)} y2={Y(v)} stroke={P.muted} strokeWidth={v % 5 === 0 ? 2 : 1.2} />
            {(v % labelEvery === 0 || v === 0) && (
              <text x={axX - 14} y={Y(v) + 5} textAnchor="end" fontSize={v === 0 ? 17 : 15} fontWeight={v === 0 ? 700 : 500} fill={P.text} opacity={v === 0 ? 1 : 0.8} fontFamily={FONT}>
                {liczba(v)}
              </text>
            )}
          </g>
        ))}
        <rect x={axX - 40} y={top - 40} width={54} height={bot - top + 56} fill="transparent" />
      </SvgPart>

      {/* poziom zero */}
      <SvgPart id="zero" anchor={[colW - 18, Y(0) - 22]}>
        <line x1={axX} x2={colW} y1={Y(0)} y2={Y(0)} stroke={P.muted} strokeWidth={1.6} strokeDasharray="6 6" />
        <line x1={axX} x2={colW} y1={Y(0)} y2={Y(0)} stroke="transparent" strokeWidth={16} />
      </SvgPart>

      {/* linia odczytu wysokości */}
      <line x1={axX} x2={bxC - 18} y1={basketY} y2={basketY} stroke={P.accent} strokeWidth={1.6} strokeDasharray="3 5" opacity={0.7} pointerEvents="none" />
      <g pointerEvents="none">
        <rect x={axX + 6} y={basketY - 13} width={46} height={26} rx={13} fill={P.panel} stroke={P.accent} strokeWidth={1.6} />
        <text x={axX + 29} y={basketY + 6} textAnchor="middle" fontSize={16} fontWeight={700} fill={P.accent} fontFamily={FONT}>
          {z(Math.round(hT!))}
        </text>
      </g>

      {/* balon: grupa przesuwana w pionie */}
      <g style={{ transform: `translate(0px, ${basketY}px)` }}>
        {/* odczepione baloniki i worki */}
        {Array.from({ length: detachedB }, (_, i) => {
          const q = balloon(p + i, p + detachedB);
          return (
            <g key={`fb${st.p0}-${i}`} className="bw-fly" pointerEvents="none">
              <ellipse cx={q.x} cy={q.y} rx={10} ry={12} fill={P.accent} fillOpacity={0.5} />
            </g>
          );
        })}
        {Array.from({ length: detachedW }, (_, i) => {
          const q = bag(n + i, n + detachedW);
          return (
            <g key={`fw${st.n0}-${i}`} className="bw-fall" pointerEvents="none">
              <path d={bagPath(q.x, q.y)} fill={P.warn} fillOpacity={0.5} />
            </g>
          );
        })}

        <SvgPart id="balonik" anchor={p ? [balloon(Math.min(p - 1, per - 1)).x + 26, balloon(0).y - 6] : [bxC + 40, -60]}>
          {Array.from({ length: p }, (_, i) => {
            const q = balloon(i);
            const pa = i < paired;
            return (
              <g key={`b${i}`} opacity={pa ? 0.38 : 1}>
                <line x1={q.x} y1={q.y + 12} x2={bxC + (q.x - bxC) * 0.25} y2={-12} stroke={P.faint} strokeWidth={1.2} />
                <ellipse cx={q.x} cy={q.y} rx={10} ry={12} fill={P.accent} fillOpacity={0.9} stroke={pa ? P.text : "none"} strokeDasharray="3 3" />
                <text x={q.x} y={q.y + 4} textAnchor="middle" fontSize={10} fontWeight={700} fill="#0b0a1c" fontFamily={FONT}>
                  +1
                </text>
              </g>
            );
          })}
        </SvgPart>

        <SvgPart id="kosz" anchor={[bxC - 40, 0]}>
          <path d={`M${bxC - 15},-12 L${bxC + 15},-12 L${bxC + 11},10 L${bxC - 11},10 Z`} fill="rgba(242,241,248,0.22)" stroke={P.line} strokeWidth={2} strokeLinejoin="round" />
        </SvgPart>

        <SvgPart id="worek" anchor={n ? [bag(Math.min(n - 1, per - 1), n).x + 26, bag(0, n).y + 8] : [bxC + 40, 40]}>
          {Array.from({ length: n }, (_, i) => {
            const q = bag(i, n);
            const pa = i < paired;
            return (
              <g key={`w${i}`} opacity={pa ? 0.38 : 1}>
                <line x1={bxC + (q.x - bxC) * 0.25} y1={10} x2={q.x} y2={q.y - 9} stroke={P.faint} strokeWidth={1.2} />
                <path d={bagPath(q.x, q.y)} fill={P.warn} fillOpacity={0.9} stroke={pa ? P.text : "none"} strokeDasharray="3 3" />
                <text x={q.x} y={q.y + 7} textAnchor="middle" fontSize={10} fontWeight={700} fill="#0b0a1c" fontFamily={FONT}>
                  −1
                </text>
              </g>
            );
          })}
        </SvgPart>
      </g>

      {/* przyciski-ruchy */}
      <SvgPart id="ruchy" anchor={narrow ? [W - 20, btnTop - 14] : [panelX + panelW - 6, btnTop - 6]}>
        {BTN.map((bt, i) => {
          const x = narrow ? 8 + i * (btnW + 8) : panelX + (i % 2) * (btnW + 10);
          const y = narrow ? btnTop : btnTop + Math.floor(i / 2) * (btnH + 10);
          const ix = narrow ? x + 17 : 0;
          const iy = y + btnH / 2;
          const ok = can(bt.r);
          return (
            <g
              key={bt.r}
              className="bw-btn"
              role="button"
              aria-label={`${bt.sub} ${bt.top}`}
              opacity={ok ? 1 : 0.35}
              onClick={(e) => {
                e.stopPropagation();
                doMove(bt.r);
              }}
            >
              <rect x={x} y={y} width={btnW} height={btnH} rx={14} fill={bt.col} fillOpacity={st.ruch === bt.r && k > 0 ? 0.3 : 0.12} stroke={bt.col} strokeWidth={1.6} />
              {narrow ? (
                <>
                  {bt.r.endsWith("b") ? <ellipse cx={ix} cy={iy} rx={7} ry={9} fill={P.accent} /> : <path d={bagPath(ix, iy)} fill={P.warn} />}
                  {bt.r.startsWith("-") && <line x1={ix - 10} y1={iy + 11} x2={ix + 10} y2={iy - 11} stroke={P.text} strokeWidth={2} />}
                  <text x={x + 31 + (btnW - 31) / 2} y={iy + 6} textAnchor="middle" fontSize={17} fontWeight={700} fill={bt.col} fontFamily={FONT}>
                    {bt.top}
                  </text>
                </>
              ) : (
                <>
                  <text x={x + btnW / 2} y={y + 25} textAnchor="middle" fontSize={20} fontWeight={700} fill={bt.col} fontFamily={FONT}>
                    {bt.top}
                  </text>
                  <text x={x + btnW / 2} y={y + 45} textAnchor="middle" fontSize={14} fill={P.text} opacity={0.85} fontFamily={FONT}>
                    {bt.sub}
                  </text>
                </>
              )}
            </g>
          );
        })}
      </SvgPart>

      {/* rachunek */}
      <SvgPart id="rachunek" anchor={[panelX + panelW - 6, textY - 40]}>
        <rect x={panelX} y={textY - 40} width={panelW} height={130} fill="transparent" />
        <text x={panelX + panelW / 2} y={textY} textAnchor="middle" fontSize={fsR} fontWeight={700} fill={P.accent} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
          {r1}
        </text>
        {r2 && (
          <text x={panelX + panelW / 2} y={textY + 34} textAnchor="middle" fontSize={fsR - 6} fontWeight={600} fill={P.text} fontFamily={FONT}>
            {r2}
          </text>
        )}
        {r3lines.map((ln, i) => (
          <text key={i} x={panelX + panelW / 2} y={textY + (r2 ? 66 : 38) + i * 21} textAnchor="middle" fontSize={narrow ? 16 : 15} fill={P.muted} fontFamily={FONT}>
            {ln}
          </text>
        ))}
      </SvgPart>
      {(st.p0 !== pIn || st.n0 !== nIn || st.ruch !== ruchIn || st.ile !== ileIn) && (
        <g
          className="bw-btn"
          role="button"
          aria-label="od nowa"
          onClick={(e) => {
            e.stopPropagation();
            reset();
          }}
        >
          <rect x={panelX + panelW / 2 - 56} y={narrow ? 290 : H - 50} width={112} height={34} rx={17} fill={P.muted} fillOpacity={0.12} stroke={P.muted} strokeWidth={1.4} />
          <text x={panelX + panelW / 2} y={narrow ? 312 : H - 28} textAnchor="middle" fontSize={15} fontWeight={600} fill={P.muted} fontFamily={FONT}>
            ↺ od nowa
          </text>
        </g>
      )}
    </SvgStage>
  );
}

function bagPath(x: number, y: number) {
  // worek: węższa szyjka u góry, pękaty dół
  return `M${x - 4},${y - 9} L${x + 4},${y - 9} Q${x + 12},${y + 2} ${x + 9},${y + 10} Q${x},${y + 13} ${x - 9},${y + 10} Q${x - 12},${y + 2} ${x - 4},${y - 9} Z`;
}

function clampInt(v: unknown, a: number, b: number) {
  return Math.max(a, Math.min(b, Math.round(Number(v) || 0)));
}

function odm(n: number, one: string, few: string, many: string) {
  const m10 = n % 10;
  const m100 = n % 100;
  if (n === 1) return one;
  if (m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)) return few;
  return many;
}
