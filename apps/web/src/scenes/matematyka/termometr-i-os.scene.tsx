/**
 * Termometr, który obraca się w oś liczb całkowitych (SVG).
 *
 * Pionowy termometr z podziałką od `min` do `max` (°C): wyżej = cieplej. Przełącznik „poziomo” obraca go
 * płynnie o 90° w prawo – góra termometru staje się prawą stroną osi, a dół lewą. Tryby:
 * - „odczyt”: jedna temperatura / liczba a (punkt do przeciągania),
 * - „lustro”: liczba a i jej lustrzane odbicie −a względem zera (liczby przeciwne, ta sama odległość od zera),
 * - „porownaj”: dwie liczby a i b – większa leży wyżej (na termometrze) / dalej w prawo (na osi),
 * - „odleglosc”: dwie liczby a i b, skoki co jedną kratkę i licznik kratek; gdy po drodze jest zero,
 *   odległość rozbija się na dwie części (np. 7 + 5 = 12), a po jednej stronie zera – na różnicę (11 − 4 = 7).
 *
 * Elementy (id → YAML `parts`): "zero", "dodatnie", "ujemne", "zwrot", "punkt", "drugi" (porownaj/odleglosc),
 * "lustro" (tryb lustro), "odleglosc" (tryb odleglosc), "podzialka".
 * Stan: poziomo (bool), tryb ("odczyt" | "lustro" | "porownaj" | "odleglosc"), a, b (liczby całkowite – w lekcji
 * jako suwaki `controls`, bo przeciąganie punktów je przestawia), min, max (params: zakres podziałki, domyślnie −10…10),
 * krok (params: dokładność liczb a, b – domyślnie 1, np. 0,5 dla −6,5 °C; podziałka dostaje wtedy drobne kreski,
 * skoki nadal idą co jedną kratkę, a reszta krótszym skokiem – przy przejściu przez zero osobno do zera i od zera).
 */
import { useRef, type PointerEvent } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, svgPoint, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";

const H = 440;

export default function TermometrIOs() {
  const scene = useScene();
  const poziomo = !!useSceneValue("poziomo", false);
  const tryb = String(useSceneValue("tryb", "odczyt"));
  const lo = Math.round(Number(useSceneValue("min", -10)));
  const hi = Math.max(lo + 4, Math.round(Number(useSceneValue("max", 10))));
  const krokRaw = Number(useSceneValue("krok", 1));
  const krok = Number.isFinite(krokRaw) && krokRaw > 0 && krokRaw < 1 ? krokRaw : 1;
  // krok 1: dokładnie jak dotąd (liczby całkowite); drobniejszy krok – wielokrotności kroku bez błędów zaokrągleń
  const snapK = (v: number) => (krok === 1 ? Math.round(v) : Math.round(Math.round(v / krok) * krok * 1e6) / 1e6);
  const clampV = (v: number) => Math.max(lo, Math.min(hi, snapK(v)));
  const a = clampV(Number(useSceneValue("a", -6)) || 0);
  const b = clampV(Number(useSceneValue("b", 3)) || 0);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 900);
  const narrow = W < 620;
  const dwa = tryb === "porownaj" || tryb === "odleglosc";

  const [o] = useTween([poziomo ? 1 : 0], 3.2, scene.motion > 0);
  const ob = o!;
  const vert = ob < 0.5;

  /* ── geometria: wszystko liczymy w układzie osi (x wzdłuż osi, y w poprzek), potem obracamy ── */
  const n = hi - lo;
  const lenV = 262;
  const lenH = Math.min(W - (narrow ? 92 : 140), 800);
  const len = lenV + (lenH - lenV) * ob;
  const u = len / n;
  const mid = (lo + hi) / 2;
  const cx = W / 2 + (narrow ? 0 : -40) * (1 - ob);
  const cy = 176 + 8 * ob;
  const phi = (-90 * (1 - ob) * Math.PI) / 180;
  const cs = Math.cos(phi);
  const sn = Math.sin(phi);
  const S = (v: number, fy = 0): [number, number] => {
    const fx = (v - mid) * u;
    return [cx + fx * cs - fy * sn, cy + fx * sn + fy * cs];
  };
  const toV = (px: number, py: number) => {
    const X = px - cx;
    const Y = py - cy;
    return clampV((X * cs + Y * sn) / u + mid);
  };

  const dragging = useRef<"a" | "b" | null>(null);
  const setFrom = (e: PointerEvent<SVGElement>) => {
    const p = svgPoint(svgRef.current, e.clientX, e.clientY);
    if (!p || !dragging.current) return;
    const v = toV(p.x, p.y);
    if (v !== (dragging.current === "a" ? a : b)) scene.setValue(dragging.current, v);
  };
  const drag = (which: "a" | "b") => ({
    onPointerDown: (e: PointerEvent<SVGElement>) => {
      e.stopPropagation();
      dragging.current = which;
      (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
      setFrom(e);
    },
    onPointerMove: (e: PointerEvent<SVGElement>) => setFrom(e),
    onPointerUp: () => (dragging.current = null),
    onPointerCancel: () => (dragging.current = null),
    style: { cursor: "grab" },
  });

  const sel = scene.active ?? scene.focus;
  const tube = 1 - ob; // jak bardzo to jeszcze termometr
  const labelEvery = vert ? (u >= 18 ? 1 : 2) : u >= 30 ? 1 : u >= 16 ? 2 : 4;
  const stC = vert ? " °C" : "";
  const fsL = narrow ? 15 : 16;

  // napisy obok osi: na termometrze po prawej, na osi pod spodem
  const lab = (v: number, off: number): { x: number; y: number; anchor: "start" | "middle" } => {
    const [x, y] = S(v, off);
    return vert ? { x: x + 2, y: y + 5, anchor: "start" } : { x, y: y + 5, anchor: "middle" };
  };

  /* ── teksty ── */
  let line1 = "";
  let line2 = "";
  let c1: string = P.text;
  if (tryb === "odczyt") {
    line1 = vert ? `Termometr: ${liczba(a)} °C` : `Liczba ${liczba(a)} na osi`;
    line2 =
      a < 0
        ? vert
          ? `${liczba(-a)}° poniżej zera – mróz`
          : `${liczba(-a)} ${kratki(-a)} na lewo od zera – liczba ujemna`
        : a > 0
          ? vert
            ? `${liczba(a)}° powyżej zera`
            : `${liczba(a)} ${kratki(a)} na prawo od zera – liczba dodatnia`
          : "zero – ani dodatnie, ani ujemne";
    c1 = P.accent;
  } else if (tryb === "lustro") {
    line1 = a === 0 ? "Liczbą przeciwną do 0 jest 0" : `${liczba(a)} i ${liczba(-a)} – liczby przeciwne`;
    line2 = a === 0 ? "zero jest swoim własnym odbiciem" : `obie leżą ${liczba(Math.abs(a))} ${kratki(Math.abs(a))} od zera, po dwóch stronach`;
    c1 = P.accent;
  } else if (tryb === "porownaj") {
    const rel = a < b ? "<" : a > b ? ">" : "=";
    line1 = `${liczba(a)} ${rel} ${liczba(b)}`;
    c1 = P.accent;
    if (a === b) line2 = "to ta sama liczba";
    else {
      const mn = Math.min(a, b);
      line2 = vert ? `${liczba(mn)} °C leży niżej – jest zimniej, liczba jest mniejsza` : `${liczba(mn)} leży dalej w lewo – jest mniejsza`;
    }
  } else {
    const p = Math.min(a, b);
    const q = Math.max(a, b);
    const d = Math.round((q - p) * 1e6) / 1e6;
    c1 = P.accent;
    line1 = `od ${liczba(p)} do ${liczba(q)}: ${liczba(d)} ${kratki(d)}`;
    if (p < 0 && q > 0) line2 = `przez zero: ${liczba(-p)} + ${liczba(q)} = ${liczba(d)}`;
    else if (q <= 0 && p < 0 && q !== 0) line2 = `po jednej stronie zera: ${liczba(-p)} − ${liczba(-q)} = ${liczba(d)}`;
    else if (p >= 0 && q > 0 && p !== 0) line2 = `po jednej stronie zera: ${liczba(q)} − ${liczba(p)} = ${liczba(d)}`;
    else line2 = d === 0 ? "ten sam punkt – odległość 0" : `od zera: ${liczba(d)}`;
  }

  /* ── elementy ── */
  const ticks: number[] = [];
  for (let v = lo; v <= hi; v++) ticks.push(v);
  // drobne kreski między liczbami całkowitymi (tylko przy kroku < 1)
  const fine: number[] = [];
  if (krok < 1) {
    const m = Math.round(1 / krok);
    for (let v = lo; v < hi; v++) for (let j = 1; j < m; j++) fine.push(v + j * krok);
  }
  const [zx, zy] = S(0);
  const [ax, ay] = S(a);
  const [bx, by] = S(b);
  const [mx, my] = S(-a);
  const [endX, endY] = S(hi + 0.9);
  const [loX, loY] = S(lo - 0.6);
  const zeroIn = lo <= 0 && hi >= 0;

  // rurka termometru (w układzie osi: prostokąt od lo−1 do hi+0,6, szerokość 22) i bańka
  const tubePath = () => {
    const pts = [S(lo - 1.1, -11), S(hi + 0.6, -11), S(hi + 0.6, 11), S(lo - 1.1, 11)];
    return `M${pts.map((p) => p.join(",")).join(" L")} Z`;
  };
  const [bulbX, bulbY] = S(lo - 1.1 - 14 / u);
  const mercury = () => {
    const pts = [S(lo - 1.1, -5.5), S(a, -5.5), S(a, 5.5), S(lo - 1.1, 5.5)];
    return `M${pts.map((p) => p.join(",")).join(" L")} Z`;
  };

  // skoki po kratkach (tryb odległość)
  // skoki co jedną kratkę; przy ułamkach ostatni skok jest krótszy, a przy przejściu przez zero skok kończy się na zerze
  const hops: { p: number; q: number }[] = [];
  if (tryb === "odleglosc") {
    const q0 = Math.max(a, b);
    for (let v = Math.min(a, b); v < q0 - 1e-9; ) {
      let w = Math.min(q0, v + 1);
      if (v < 0 && w > 0) w = 0;
      hops.push({ p: v, q: w });
      v = w;
    }
  }
  const arc = (p: number, q: number, h: number) => {
    const [x0, y0] = S(p, 0);
    const [x1, y1] = S(q, 0);
    const [qx, qy] = S((p + q) / 2, -h);
    return `M${x0},${y0} Q${qx},${qy} ${x1},${y1}`;
  };
  // klamry pod osią: części odległości (do zera i od zera)
  const brace = (p: number, q: number, off: number) => {
    const A1 = S(p, off - 6);
    const A2 = S(p, off);
    const B2 = S(q, off);
    const B1 = S(q, off - 6);
    return `M${A1.join(",")} L${A2.join(",")} L${B2.join(",")} L${B1.join(",")}`;
  };
  const parts: { p: number; q: number }[] = [];
  if (tryb === "odleglosc") {
    const p = Math.min(a, b);
    const q = Math.max(a, b);
    if (p < 0 && q > 0) parts.push({ p, q: 0 }, { p: 0, q });
    else if (p !== q) parts.push({ p, q });
  }
  const braceOff = vert ? 72 : 54;

  const bw = (text: string) => text.length * 10.5 + 22;
  const bubble = (x: number, y: number, text: string, col: string, shift = 0) => {
    // dymek z wartością: na termometrze z lewej strony, na osi nad punktem; `shift` odsuwa drugi dymek
    const w = bw(text);
    const bxp = vert ? x - 34 - w - shift : x - w / 2;
    const byp = vert ? y - 17 : y - 62 - shift;
    return (
      <g pointerEvents="none">
        <rect x={bxp} y={byp} width={w} height={34} rx={17} fill={P.panel} stroke={col} strokeWidth={2} />
        <text x={bxp + w / 2} y={byp + 23} textAnchor="middle" fontSize={18} fontWeight={700} fill={col} fontFamily={FONT}>
          {text}
        </text>
      </g>
    );
  };

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${line1}. ${line2}`} style={{ touchAction: "none" }}>
      {/* rurka i bańka termometru (znikają w miarę obrotu) */}
      {tube > 0.02 && (
        <g opacity={tube} pointerEvents="none">
          <path d={tubePath()} fill="rgba(242,241,248,0.06)" stroke={P.faint} strokeWidth={2} strokeLinejoin="round" />
          <circle cx={bulbX} cy={bulbY} r={17} fill={P.accent} fillOpacity={0.75} stroke={P.faint} strokeWidth={2} />
          <path d={mercury()} fill={P.accent} fillOpacity={0.6} />
        </g>
      )}

      {/* oś: dwie połowy jako elementy do odkrycia */}
      {zeroIn && (
        <SvgPart id="ujemne" anchor={(() => {
          const [x, y] = S((lo + 0) / 2, vert ? -40 : -40);
          return [x, y] as [number, number];
        })()}>
          <line x1={loX} y1={loY} x2={zx} y2={zy} stroke={sel === "ujemne" ? P.warn : P.line} strokeWidth={sel === "ujemne" ? 5 : 3} />
          <line x1={loX} y1={loY} x2={zx} y2={zy} stroke="transparent" strokeWidth={22} />
        </SvgPart>
      )}
      <SvgPart id="dodatnie" anchor={(() => {
        const [x, y] = S((Math.max(0, lo) + hi) / 2, -40);
        return [x, y] as [number, number];
      })()}>
        <line x1={zeroIn ? zx : loX} y1={zeroIn ? zy : loY} x2={endX} y2={endY} stroke={sel === "dodatnie" ? P.x : P.line} strokeWidth={sel === "dodatnie" ? 5 : 3} />
        <line x1={zeroIn ? zx : loX} y1={zeroIn ? zy : loY} x2={endX} y2={endY} stroke="transparent" strokeWidth={22} />
      </SvgPart>

      {/* zwrot osi */}
      <SvgPart id="zwrot" anchor={S(hi + 0.9, -34)}>
        {(() => {
          const t = S(hi + 1.4, 0);
          const l = S(hi + 0.55, -9);
          const r = S(hi + 0.55, 9);
          return <path d={`M${t.join(",")} L${l.join(",")} L${r.join(",")} Z`} fill={P.text} />;
        })()}
        {ob > 0.5 && (
          <text {...(() => { const [x, y] = S(hi + 0.9, -22); return { x, y }; })()} textAnchor="middle" fontSize={14} fill={P.muted} fontFamily={FONT} opacity={(ob - 0.5) * 2}>
            rośnie
          </text>
        )}
      </SvgPart>

      {/* podziałka */}
      <SvgPart id="podzialka" anchor={S(lo + 1.5, vert ? 46 : 64)}>
        {fine.map((v) => {
          const t0 = S(v, -4);
          const t1 = S(v, 4);
          return <line key={`f${v}`} x1={t0[0]} y1={t0[1]} x2={t1[0]} y2={t1[1]} stroke={P.muted} strokeWidth={1} opacity={0.7} pointerEvents="none" />;
        })}
        {ticks.map((v) => {
          const big = v % 5 === 0;
          const t0 = S(v, big ? -12 : -7);
          const t1 = S(v, big ? 12 : 7);
          const show = v % labelEvery === 0 || v === 0;
          const L = lab(v, vert ? 24 : 32);
          return (
            <g key={v} pointerEvents="none">
              <line x1={t0[0]} y1={t0[1]} x2={t1[0]} y2={t1[1]} stroke={v === 0 ? P.text : P.muted} strokeWidth={big ? 2.4 : 1.4} />
              {show && (
                <text x={L.x} y={L.y} textAnchor={L.anchor} fontSize={v === 0 ? fsL + 2 : fsL} fontWeight={v === 0 ? 700 : 500} fill={v < 0 ? P.text : v === 0 ? P.text : P.text} opacity={v === 0 ? 1 : 0.85} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
                  {liczba(v)}
                </text>
              )}
            </g>
          );
        })}

      </SvgPart>

      {/* zero */}
      {zeroIn && (
        <SvgPart id="zero" anchor={S(0, vert ? -44 : -44)}>
          <circle cx={zx} cy={zy} r={7} fill={P.text} />
          <circle cx={zx} cy={zy} r={16} fill="transparent" />
        </SvgPart>
      )}

      {/* lustro: liczba przeciwna */}
      {tryb === "lustro" && zeroIn && (
        <SvgPart id="lustro" anchor={S(0, vert ? 60 : 70)}>
          {(() => {
            const m0 = S(0, -48);
            const m1 = S(0, 18); // nie zasłania podpisu „0”
            const off = vert ? 72 : 60; // klamry pod podpisami osi
            return (
              <>
                <line x1={m0[0]} y1={m0[1]} x2={m1[0]} y2={m1[1]} stroke={P.muted} strokeWidth={2} strokeDasharray="5 5" />
                {a !== 0 && (
                  <>
                    <path d={brace(Math.min(a, 0), Math.max(a, 0), off)} fill="none" stroke={P.accent} strokeWidth={2} transform="" />
                    <path d={brace(Math.min(-a, 0), Math.max(-a, 0), off)} fill="none" stroke={P.x} strokeWidth={2} />
                    {[a, -a].map((v, i) => {
                      const [tx, ty] = S(v / 2, off + 16);
                      return (
                        <text key={i} x={tx} y={ty + 5} textAnchor="middle" fontSize={16} fontWeight={700} fill={i === 0 ? P.accent : P.x} fontFamily={FONT}>
                          {liczba(Math.abs(a))}
                        </text>
                      );
                    })}
                  </>
                )}
              </>
            );
          })()}
        </SvgPart>
      )}

      {/* skoki po kratkach i klamry odległości */}
      {tryb === "odleglosc" && (
        <SvgPart id="odleglosc" anchor={S((a + b) / 2, braceOff + 34)}>
          {hops.map((h, i) => (
            <path key={i} d={arc(h.p, h.q, Math.min(26, u * 0.9) * Math.min(1, h.q - h.p))} fill="none" stroke={P.accent} strokeOpacity={0.7} strokeWidth={2} />
          ))}
          {parts.map((pt, i) => {
            const [tx, ty] = S((pt.p + pt.q) / 2, braceOff + 18);
            return (
              <g key={i}>
                <path d={brace(pt.p, pt.q, braceOff)} fill="none" stroke={i === 0 ? P.accent : P.x} strokeWidth={2} />
                <text x={vert ? tx + 4 : tx} y={ty + 6} textAnchor={vert ? "start" : "middle"} fontSize={17} fontWeight={700} fill={i === 0 ? P.accent : P.x} fontFamily={FONT}>
                  {liczba(pt.q - pt.p)}
                </text>
              </g>
            );
          })}
        </SvgPart>
      )}

      {/* liczba przeciwna (lustro) */}
      {tryb === "lustro" && (
        <g pointerEvents="none">
          <circle cx={mx} cy={my} r={10} fill={P.x} />
          {bubble(mx, my, `${liczba(-a)}${stC}`, P.x)}
        </g>
      )}

      {/* drugi punkt */}
      {dwa && (
        <SvgPart id="drugi" anchor={vert ? [bx + 40, by - 30] : [bx + 30, by + 30]}>
          <circle cx={bx} cy={by} r={10} fill={P.x} />
          {bubble(bx, by, `${liczba(b)}${stC}`, P.x, Math.abs(a - b) * u < (vert ? 38 : 90) ? (vert ? bw(`${liczba(a)}${stC}`) + 8 : 40) : 0)}
          <circle cx={bx} cy={by} r={24} fill="transparent" {...drag("b")} />
        </SvgPart>
      )}

      {/* punkt a */}
      <SvgPart id="punkt" anchor={vert ? [ax + 40, ay + 30] : [ax - 30, ay + 30]}>
        <circle cx={ax} cy={ay} r={11} fill={P.accent} stroke="#0b0a1c" strokeWidth={2} />
        {bubble(ax, ay, `${liczba(a)}${stC}`, P.accent)}
        <circle cx={ax} cy={ay} r={26} fill="transparent" {...drag("a")} />
      </SvgPart>

      {/* opis */}
      <g pointerEvents="none">
        <text x={W / 2} y={H - 42} textAnchor="middle" fontSize={narrow ? 21 : 24} fontWeight={700} fill={c1} fontFamily={FONT}>
          {line1}
        </text>
        <text x={W / 2} y={H - 16} textAnchor="middle" fontSize={narrow ? 15 : 16} fill={P.muted} fontFamily={FONT}>
          {line2}
        </text>
      </g>
    </SvgStage>
  );
}

function kratki(n: number) {
  if (!Number.isInteger(n)) return "kratki"; // 6,5 kratki
  const m10 = n % 10;
  const m100 = n % 100;
  if (n === 1) return "kratka";
  if (m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)) return "kratki";
  return "kratek";
}
