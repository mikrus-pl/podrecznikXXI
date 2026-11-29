/**
 * Prostokąt otaczający na kratce (SVG): pole skośnego wielokąta kratowego = ramka − narożne trójkąty prostokątne.
 *
 * Wielokąt wypukły o wierzchołkach w punktach kratowych (params `punkty`, np. "1,1;6,2;3,6" – kolejno po obwodzie).
 * Etapy (`etap`):
 *   0 – sam wielokąt i współrzędne wierzchołków,
 *   1 – prostokąt otaczający (ramka) z szerokością i wysokością liczonymi ze współrzędnych,
 *   2 – pole całej ramki,
 *   3 – narożne trójkąty prostokątne (różowe – to, co odcinamy) z przyprostokątnymi i polami; kliknięcie rogu
 *       pokazuje jego rachunek (`rog` = numer rogu, 0 = wszystkie),
 *   4 – odejmowanie: pole ramki − suma rogów = pole wielokąta.
 * Rogi numerowane są jak w lekcji: dolny prawy, górny prawy, górny lewy, dolny lewy (puste pomijamy).
 * Jeden wierzchołek może być ruchomy (`ruchomy: "C"`) – przeciągany po punktach kratowych, rachunek liczy się na żywo.
 *
 * Elementy (id → YAML `parts`): "kratka", "wielokat", "wierzcholki", "ramka", "rogi", "rachunek".
 * Stan / params: punkty (napis "x,y;x,y;…"), nazwy (np. "ABC"), etap (0–4), rog (0 = wszystkie), ruchomy (litera
 * wierzchołka albo ""), osie (bool – rysuj osie X, Y), wsp (bool – współrzędne przy wierzchołkach), jedn (np. "cm"),
 * podpis (napis w etapie 0 zamiast listy współrzędnych), xmin, xmax, ymin, ymax (zakres kratki; domyślnie z figury).
 */
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, svgPoint, useElementSize, viewWidth } from "./plansza";

type Pt = { x: number; y: number };
const H = 440;

function parse(s: string): Pt[] {
  return s
    .split(";")
    .map((p) => {
      const [x, y] = p.split(",").map((v) => Math.round(Number(v.trim())));
      return { x: x ?? NaN, y: y ?? NaN };
    })
    .filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y));
}
/** Podwojone pole ze znakiem (wzór sznurowadłowy). */
const area2 = (ps: Pt[]) =>
  ps.reduce((s, p, i) => {
    const q = ps[(i + 1) % ps.length]!;
    return s + p.x * q.y - q.x * p.y;
  }, 0);

interface Rog {
  nr: number;
  poly: Pt[];
  corner: Pt;
  a: number;
  b: number;
  pole: number;
  prosty: boolean;
}

/** Narożne kawałki ramki poza wielokątem wypukłym `ps` (wierzchołki przeciwnie do ruchu wskazówek zegara). */
function policzRogi(ps: Pt[], x0: number, x1: number, y0: number, y1: number): Rog[] {
  const n = ps.length;
  const idx = (pred: (p: Pt) => boolean, better: (p: Pt, q: Pt) => boolean) => {
    let best = -1;
    ps.forEach((p, i) => {
      if (pred(p) && (best < 0 || better(p, ps[best]!))) best = i;
    });
    return best;
  };
  const defs = [
    { corner: { x: x1, y: y0 }, s: idx((p) => p.y === y0, (p, q) => p.x > q.x), e: idx((p) => p.x === x1, (p, q) => p.y < q.y) },
    { corner: { x: x1, y: y1 }, s: idx((p) => p.x === x1, (p, q) => p.y > q.y), e: idx((p) => p.y === y1, (p, q) => p.x > q.x) },
    { corner: { x: x0, y: y1 }, s: idx((p) => p.y === y1, (p, q) => p.x < q.x), e: idx((p) => p.x === x0, (p, q) => p.y > q.y) },
    { corner: { x: x0, y: y0 }, s: idx((p) => p.x === x0, (p, q) => p.y < q.y), e: idx((p) => p.y === y0, (p, q) => p.x < q.x) },
  ];
  const out: Rog[] = [];
  for (const d of defs) {
    if (d.s < 0 || d.e < 0) continue;
    const chain: Pt[] = [];
    let i = d.s;
    for (let k = 0; k <= n; k++) {
      chain.push(ps[i]!);
      if (i === d.e) break;
      i = (i + 1) % n;
    }
    const poly = [...chain, d.corner];
    const pole = Math.abs(area2(poly)) / 2;
    if (pole === 0) continue;
    const st = chain[0]!;
    const en = chain[chain.length - 1]!;
    const a = Math.abs(st.x - d.corner.x) + Math.abs(st.y - d.corner.y);
    const b = Math.abs(en.x - d.corner.x) + Math.abs(en.y - d.corner.y);
    out.push({ nr: out.length + 1, poly, corner: d.corner, a: Math.max(a, b), b: Math.min(a, b), pole, prosty: chain.length === 2 });
  }
  return out;
}

const SUB = ["₀", "₁", "₂", "₃", "₄", "₅", "₆", "₇", "₈", "₉"];
const num = (v: unknown, d: number) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? n : d;
};
const wNawiasie = (v: number) => (v < 0 ? `(${liczba(v)})` : liczba(v));

export default function ProstokatOtaczajacyKratki() {
  const scene = useScene();
  const punkty = String(useSceneValue("punkty", "1,1;6,2;3,6"));
  const nazwy = String(useSceneValue("nazwy", "ABCDEFGHIJ"));
  const etap = Math.max(0, Math.min(4, num(useSceneValue("etap", 0), 0)));
  const rogSel = num(useSceneValue("rog", 0), 0);
  const ruchomy = String(useSceneValue("ruchomy", ""));
  const osie = !!useSceneValue("osie", true);
  const wsp = !!useSceneValue("wsp", true);
  const jedn = String(useSceneValue("jedn", ""));
  const podpis = String(useSceneValue("podpis", ""));
  const pxmin = useSceneValue<unknown>("xmin", null);
  const pxmax = useSceneValue<unknown>("xmax", null);
  const pymin = useSceneValue<unknown>("ymin", null);
  const pymax = useSceneValue<unknown>("ymax", null);

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 900);
  const narrow = W < 620;

  // wierzchołki: z params; przeciąganie zmienia je lokalnie (wracają przy zmianie kroku)
  const [pts, setPts] = useState<Pt[]>(() => parse(punkty));
  const key = `${punkty}|${scene.step}`;
  useEffect(() => setPts(parse(punkty)), [key]); // eslint-disable-line react-hooks/exhaustive-deps
  const base = parse(punkty);

  // zakres kratki liczony z figury wyjściowej (nie skacze podczas przeciągania)
  const bx = base.map((p) => p.x);
  const by = base.map((p) => p.y);
  const xmin = num(pxmin, Math.min(...bx, osie ? 0 : Infinity) - 1);
  const xmax = num(pxmax, Math.max(...bx) + 1);
  const ymin = num(pymin, Math.min(...by, osie ? 0 : Infinity) - 1);
  const ymax = num(pymax, Math.max(...by) + 1);

  const bottomText = 74;
  const nx = Math.max(1, xmax - xmin);
  const ny = Math.max(1, ymax - ymin);
  const u = Math.min((W - (narrow ? 40 : 70)) / (nx + 0.6), (H - bottomText - 30) / (ny + 0.6));
  const gw = nx * u;
  const gh = ny * u;
  const L = (W - gw) / 2;
  const T = 16 + (H - bottomText - 16 - gh) / 2;
  const X = (v: number) => L + (v - xmin) * u;
  const Y = (v: number) => T + (ymax - v) * u;
  const fs = narrow ? 15.5 : 16;

  /* ── rachunek ── */
  const a2 = area2(pts);
  const ccw = a2 >= 0 ? pts : [...pts].reverse();
  const poleW = Math.abs(a2) / 2;
  const xs = pts.map((p) => p.x);
  const ys = pts.map((p) => p.y);
  const x0 = Math.min(...xs);
  const x1 = Math.max(...xs);
  const y0 = Math.min(...ys);
  const y1 = Math.max(...ys);
  const w = x1 - x0;
  const h = y1 - y0;
  const rogi = poleW > 0 ? policzRogi(ccw, x0, x1, y0, y1) : [];
  const sumaRogow = rogi.reduce((s, r) => s + r.pole, 0);
  const rog = rogi.find((r) => r.nr === rogSel) ?? null;
  const cx = xs.reduce((s, v) => s + v, 0) / pts.length;
  const cy = ys.reduce((s, v) => s + v, 0) / pts.length;
  const j2 = jedn ? ` ${jedn}²` : "";
  const skosne = pts.every((p, i) => {
    const q = pts[(i + 1) % pts.length]!;
    return p.x !== q.x && p.y !== q.y;
  });

  let line1 = "";
  let line2 = "";
  let c1: string = P.accent;
  if (poleW === 0) {
    line1 = "punkty leżą na jednej prostej";
    line2 = "to nie jest wielokąt – przesuń wierzchołek";
    c1 = P.warn;
  } else if (etap === 0) {
    line1 = podpis || (wsp && pts.length <= 4 ? pts.map((p, i) => `${nazwy[i] ?? ""}(${liczba(p.x)}, ${liczba(p.y)})`).join("  ") : `${pts.length} wierzchołków w punktach kratowych`);
    line2 = skosne ? "żaden bok nie leży na linii kratki" : "skośne boki trudno zmierzyć – pomoże ramka";
    c1 = P.text;
  } else if (etap === 1) {
    line1 = `ramka ${w} × ${h}`;
    line2 = `szer. ${liczba(x1)} − ${wNawiasie(x0)} = ${w},  wys. ${liczba(y1)} − ${wNawiasie(y0)} = ${h}`;
  } else if (etap === 2) {
    line1 = `pole ramki: ${w} · ${h} = ${w * h}${j2}`;
    line2 = "cały prostokąt otaczający";
  } else if (etap === 3) {
    if (rog) {
      line1 = rog.prosty ? `P${SUB[rog.nr]} = ${rog.a} · ${rog.b} : 2 = ${liczba(rog.pole)}${j2}` : `P${SUB[rog.nr]} = ${liczba(rog.pole)}${j2}`;
      line2 = rog.prosty ? `przyprostokątne: ${rog.a} i ${rog.b}` : "ten kawałek trzeba jeszcze podzielić";
    } else {
      const same = rogi.length > 1 && rogi.every((r) => r.pole === rogi[0]!.pole);
      line1 = same
        ? `rogi: ${rogi.length} · ${liczba(rogi[0]!.pole)} = ${liczba(sumaRogow)}${j2}`
        : `rogi: ${rogi.map((r) => liczba(r.pole)).join(" + ")}${rogi.length > 1 ? ` = ${liczba(sumaRogow)}` : ""}${j2}`;
      line2 = "kliknij róg, żeby zobaczyć jego rachunek";
    }
    c1 = P.warn;
  } else {
    line1 = `P = ${w * h} − ${liczba(sumaRogow)} = ${liczba(w * h - sumaRogow)}${j2}`;
    line2 = "pole ramki minus odcięte rogi";
  }

  /* ── przeciąganie jednego wierzchołka ── */
  const ruchIdx = ruchomy ? nazwy.indexOf(ruchomy) : -1;
  const dragging = useRef(false);
  const moveTo = (e: PointerEvent<SVGElement>) => {
    if (!dragging.current || ruchIdx < 0) return;
    const pt = svgPoint(svgRef.current, e.clientX, e.clientY);
    if (!pt) return;
    const gx = Math.max(xmin, Math.min(xmax, Math.round(xmin + (pt.x - L) / u)));
    const gy = Math.max(ymin, Math.min(ymax, Math.round(ymax - (pt.y - T) / u)));
    setPts((s) => {
      const cur = s[ruchIdx];
      if (!cur || (cur.x === gx && cur.y === gy)) return s;
      if (s.some((p, i) => i !== ruchIdx && p.x === gx && p.y === gy)) return s;
      return s.map((p, i) => (i === ruchIdx ? { x: gx, y: gy } : p));
    });
  };
  const stop = () => {
    dragging.current = false;
  };

  const ticksX: number[] = [];
  for (let v = xmin; v <= xmax; v++) ticksX.push(v);
  const ticksY: number[] = [];
  for (let v = ymin; v <= ymax; v++) ticksY.push(v);
  const every = u < 26 ? 2 : 1;
  const osX = osie && ymin <= 0 && ymax >= 0;
  const osY = osie && xmin <= 0 && xmax >= 0;
  const d = (ps: Pt[]) => ps.map((p, i) => `${i ? "L" : "M"}${X(p.x)},${Y(p.y)}`).join(" ") + " Z";

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${line1}. ${line2}`} style={{ touchAction: "none" }}>
      <SvgPart id="kratka" anchor={[X(xmin) + 20, Y(ymax) + 20]}>
        <rect x={X(xmin)} y={Y(ymax)} width={gw} height={gh} fill="transparent" />
        <g pointerEvents="none">
          {ticksX.map((v) => (
            <line key={`gx${v}`} x1={X(v)} x2={X(v)} y1={Y(ymax)} y2={Y(ymin)} stroke="rgba(242,241,248,0.1)" strokeWidth={1} />
          ))}
          {ticksY.map((v) => (
            <line key={`gy${v}`} x1={X(xmin)} x2={X(xmax)} y1={Y(v)} y2={Y(v)} stroke="rgba(242,241,248,0.1)" strokeWidth={1} />
          ))}
          {osX && (
            <>
              <line x1={X(xmin) - 4} x2={X(xmax) + 10} y1={Y(0)} y2={Y(0)} stroke={P.line} strokeWidth={2} />
              <path d={`M${X(xmax) + 16},${Y(0)} l-11,-6 v12 Z`} fill={P.text} />
              {ticksX.map((v) =>
                v !== 0 && v % every === 0 ? (
                  <text key={v} x={X(v)} y={Y(0) + 17} textAnchor="middle" fontSize={13} fill={P.dim} fontFamily={FONT}>
                    {liczba(v)}
                  </text>
                ) : null,
              )}
            </>
          )}
          {osY && (
            <>
              <line x1={X(0)} x2={X(0)} y1={Y(ymin) + 4} y2={Y(ymax) - 10} stroke={P.line} strokeWidth={2} />
              <path d={`M${X(0)},${Y(ymax) - 16} l-6,11 h12 Z`} fill={P.text} />
              {ticksY.map((v) =>
                v !== 0 && v % every === 0 ? (
                  <text key={v} x={X(0) - 7} y={Y(v) + 5} textAnchor="end" fontSize={13} fill={P.dim} fontFamily={FONT}>
                    {liczba(v)}
                  </text>
                ) : null,
              )}
            </>
          )}
        </g>
      </SvgPart>

      {/* ramka – prostokąt otaczający */}
      {etap >= 1 && poleW > 0 && (
        <SvgPart id="ramka" anchor={[X(x0) + 22, Y(y1) + 22]}>
          <rect x={X(x0)} y={Y(y1)} width={w * u} height={h * u} fill={P.x} fillOpacity={etap === 2 ? 0.14 : 0.03} stroke={P.x} strokeWidth={2.5} strokeDasharray={etap >= 3 ? undefined : "8 6"} />
          {etap <= 2 && (
            <g pointerEvents="none" fontFamily={FONT} fontWeight={700} fontSize={fs + 2}>
              <text x={(X(x0) + X(x1)) / 2} y={Y(y0) + (osX && y0 === 0 ? 38 : 22)} textAnchor="middle" fill={P.x}>
                {w}
              </text>
              <text x={X(x1) + 10} y={(Y(y0) + Y(y1)) / 2 + 6} fill={P.y}>
                {h}
              </text>
            </g>
          )}
        </SvgPart>
      )}

      {/* narożne trójkąty – to, co odcinamy */}
      {etap >= 3 && rogi.length > 0 && (
        <SvgPart id="rogi" anchor={[X(rogi[0]!.corner.x) - 20, Y(rogi[0]!.corner.y) - 20]}>
          {rogi.map((r) => {
            const on = !rog || rog.nr === r.nr;
            const gxc = r.poly.reduce((s, p) => s + p.x, 0) / r.poly.length;
            const gyc = r.poly.reduce((s, p) => s + p.y, 0) / r.poly.length;
            const st = r.poly[0]!;
            const en = r.poly[r.poly.length - 2]!;
            const leg = (p: Pt, k: number) => {
              const poziomy = p.y === r.corner.y;
              const mx = (X(p.x) + X(r.corner.x)) / 2;
              const my = (Y(p.y) + Y(r.corner.y)) / 2;
              const out = poziomy ? (r.corner.y === y0 ? 20 : -9) : r.corner.x === x1 ? 9 : -9;
              return (
                <text
                  key={k}
                  x={poziomy ? mx : mx + out}
                  y={poziomy ? my + out : my + 5}
                  textAnchor={poziomy ? "middle" : r.corner.x === x1 ? "start" : "end"}
                  fontSize={fs}
                  fontWeight={700}
                  fill={poziomy ? P.x : P.y}
                  fontFamily={FONT}
                >
                  {Math.abs(p.x - r.corner.x) + Math.abs(p.y - r.corner.y)}
                </text>
              );
            };
            return (
              <g
                key={r.nr}
                role="button"
                aria-label={`Róg ${r.nr}`}
                style={{ cursor: "pointer" }}
                opacity={on ? 1 : 0.35}
                onClick={() => {
                  if (etap === 3) scene.setValue("rog", rogSel === r.nr ? 0 : r.nr);
                }}
              >
                <path d={d(r.poly)} fill={P.warn} fillOpacity={etap === 4 ? 0.12 : 0.26} stroke={P.warn} strokeWidth={1.5} strokeLinejoin="round" />
                {etap === 3 && (
                  <g pointerEvents="none">
                    {r.prosty && on && (rog || rogi.length <= 4) && [leg(st, 0), leg(en, 1)]}
                    <text x={X(gxc)} y={Y(gyc) + 5} textAnchor="middle" fontSize={fs} fontWeight={700} fill={P.text} fontFamily={FONT}>
                      {liczba(r.pole)}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </SvgPart>
      )}

      {/* wielokąt */}
      {pts.length >= 3 && (
        <SvgPart id="wielokat" anchor={[X(cx), Y(cy) - 26]}>
          <path d={d(pts)} fill={P.accent} fillOpacity={etap === 4 ? 0.3 : 0.12} stroke={P.accent} strokeWidth={3} strokeLinejoin="round" />
          {etap === 4 && poleW > 0 && (
            <text x={X(cx)} y={Y(cy) + 7} textAnchor="middle" fontSize={fs + 4} fontWeight={700} fill={P.accent} fontFamily={FONT} pointerEvents="none">
              {liczba(w * h - sumaRogow)}
            </text>
          )}
        </SvgPart>
      )}

      <SvgPart id="wierzcholki" anchor={pts[0] ? [X(pts[0].x) - 26, Y(pts[0].y) + 26] : [L, T]}>
        {pts.map((p, i) => {
          const lewo = p.x < cx;
          const dol = p.y < cy;
          const ruch = i === ruchIdx;
          // podpis odsuwamy od ramki: w bok przy lewym/prawym boku, w pionie przy górnym/dolnym, w narożniku – po skosie
          const naBoku = p.x === x0 || p.x === x1;
          const naPodstawie = p.y === y0 || p.y === y1;
          const tylkoPoziom = naBoku && !naPodstawie;
          const tylkoPion = naPodstawie && !naBoku;
          return (
            <g key={i}>
              {ruch && <circle cx={X(p.x)} cy={Y(p.y)} r={15} fill="none" stroke={P.accent} strokeWidth={1.5} strokeDasharray="3 4" pointerEvents="none" />}
              <circle cx={X(p.x)} cy={Y(p.y)} r={ruch ? 9 : 6} fill={P.accent} stroke="#0b0a1c" strokeWidth={2} pointerEvents="none" />
              {(wsp || pts.length <= 4) && (
                <text
                  x={X(p.x) + (tylkoPion ? 0 : lewo ? -12 : 12)}
                  y={Y(p.y) + (tylkoPoziom ? 5 : dol ? (osX && p.y === 0 ? 36 : 23) : -13)}
                  textAnchor={tylkoPion ? "middle" : lewo ? "end" : "start"}
                  fontSize={fs + 1}
                  fontWeight={700}
                  fill={P.accent}
                  fontFamily={FONT}
                  pointerEvents="none"
                  stroke="#0b0a1c"
                  strokeWidth={4}
                  paintOrder="stroke"
                >
                  {nazwy[i] ?? ""}
                  {wsp && etap <= 1 ? `(${liczba(p.x)}, ${liczba(p.y)})` : ""}
                </text>
              )}
              {ruch && (
                <circle
                  cx={X(p.x)}
                  cy={Y(p.y)}
                  r={24}
                  fill="transparent"
                  style={{ cursor: "grab" }}
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    dragging.current = true;
                    (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
                  }}
                  onPointerMove={moveTo}
                  onPointerUp={stop}
                  onPointerCancel={stop}
                />
              )}
            </g>
          );
        })}
      </SvgPart>

      <SvgPart id="rachunek" anchor={[narrow ? 26 : W / 2 - 220, H - 42]}>
        <rect x={10} y={H - 66} width={W - 20} height={60} fill="transparent" />
        <g pointerEvents="none">
          <text x={W / 2} y={H - 38} textAnchor="middle" fontSize={narrow ? 20 : 24} fontWeight={700} fill={c1} fontFamily={FONT}>
            {line1}
          </text>
          <text x={W / 2} y={H - 13} textAnchor="middle" fontSize={narrow ? 15.5 : 16} fill={P.muted} fontFamily={FONT}>
            {line2}
          </text>
        </g>
      </SvgPart>
    </SvgStage>
  );
}
