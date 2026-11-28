/**
 * Drzewko rozkładu na czynniki pierwsze i zapis z pionową kreską (SVG).
 *
 * Drzewko: liczba złożona (kółko z przerywaną obwódką) po kliknięciu rozgałęzia się na dwa czynniki większe od 1.
 * Liczby pierwsze to liście (pełne niebieskie kółka) – nie rozgałęziają się dalej. Pierwszy podział można wybrać
 * (60 = 6 · 10, 4 · 15 albo 3 · 20), dalej scena dzieli przez najmniejszą liczbę pierwszą. Każda droga kończy się
 * tym samym zestawem liści. Na dole iloczyn tego, co już mamy, a na końcu zapis z potęgami.
 * Pionowa kreska: po lewej liczba i kolejne ilorazy, po prawej czynniki pierwsze, przez które dzielimy, aż do 1.
 *
 * Elementy (id → YAML `parts`): korzen, galaz, zlozona, lisc, iloczyn, kreska.
 * Stan: liczba (4–999), pierwszy (pierwszy czynnik w podziale korzenia; 0 – najmniejsza liczba pierwsza),
 * rozwin (ile liczb złożonych rozłożyć – po kolei, piętro po piętrze; 99 – wszystkie), widok ("drzewko" | "kreska" | "oba"),
 * krok (ile dzieleń pokazać przy kresce; 99 – wszystkie).
 */
import { useState } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { P, useElementSize, viewWidth } from "./plansza";
import { KOLOR_A, T, clampInt, czynniki, najmniejszyCzynnik, pierwsza, zPotegami } from "./prostokaty-dzielnikow-wspolne";

const H = 460;

interface Wezel {
  id: string;
  v: number;
  depth: number;
  kids: Wezel[];
  x: number; // pozycja w jednostkach liści
}

/** Pełne drzewo rozkładu (do stałego układu – węzły nie skaczą, gdy drzewo rośnie). */
function drzewo(n: number, pierwszy: number): Wezel {
  let leaf = 0;
  const build = (v: number, id: string, depth: number): Wezel => {
    if (pierwsza(v) || v < 4) {
      const w: Wezel = { id, v, depth, kids: [], x: leaf };
      leaf += 1;
      return w;
    }
    const a = id === "r" && pierwszy > 1 && pierwszy < v && v % pierwszy === 0 ? pierwszy : najmniejszyCzynnik(v);
    const kids = [build(a, `${id}0`, depth + 1), build(v / a, `${id}1`, depth + 1)];
    return { id, v, depth, kids, x: (kids[0]!.x + kids[1]!.x) / 2 };
  };
  return build(n, "r", 0);
}

function wszystkie(w: Wezel): Wezel[] {
  return [w, ...w.kids.flatMap(wszystkie)];
}

export default function DrzewkoCzynnikow() {
  const scene = useScene();
  const n = clampInt(useSceneValue("liczba", 60), 4, 999, 60);
  const pierwszy = clampInt(useSceneValue("pierwszy", 0), 0, 999, 0);
  const rozwin = clampInt(useSceneValue("rozwin", 0), 0, 99, 0);
  const widokRaw = String(useSceneValue("widok", "drzewko"));
  const widok = widokRaw === "kreska" || widokRaw === "oba" ? widokRaw : "drzewko";
  const krok = clampInt(useSceneValue("krok", 99), 0, 99, 99);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 900);
  const narrow = W < 560;
  const sel = scene.active ?? scene.focus;

  /* kliknięte przez ucznia – zerowane, gdy zmienia się liczba, droga albo krok przewodnika */
  const klucz = `${n}|${pierwszy}|${rozwin}`;
  const [klik, setKlik] = useState<{ klucz: string; ids: string[] }>({ klucz, ids: [] });
  const klikniete = klik.klucz === klucz ? klik.ids : [];

  const root = drzewo(n, pierwszy);
  const nodes = wszystkie(root);
  const zlozone = [...nodes].filter((w) => w.kids.length).sort((a, b) => a.depth - b.depth || a.x - b.x);
  const rozwiniete = new Set([...zlozone.slice(0, rozwin).map((w) => w.id), ...klikniete]);
  const widoczne = new Set<string>(["r"]);
  const visit = (w: Wezel) => {
    if (rozwiniete.has(w.id) && widoczne.has(w.id)) w.kids.forEach((k) => (widoczne.add(k.id), visit(k)));
  };
  visit(root);
  const front = nodes.filter((w) => widoczne.has(w.id) && !(w.kids.length && rozwiniete.has(w.id))).sort((a, b) => a.x - b.x);
  const gotowe = front.every((w) => !w.kids.length);
  const doRozlozenia = front.find((w) => w.kids.length);

  /* układ */
  const pokazDrzewo = widok !== "kreska";
  const pokazKreske = widok !== "drzewko";
  const kreskaW = widok === "oba" ? (narrow ? 132 : 170) : W;
  const treeX0 = 26;
  const treeX1 = widok === "oba" ? W - kreskaW - 10 : W - 26;
  const leaves = nodes.filter((w) => !w.kids.length).length;
  const maxDepth = Math.max(...nodes.map((w) => w.depth));
  const unit = leaves > 1 ? (treeX1 - treeX0) / (leaves - 1) : 0;
  const spanX = (x: number) => (leaves > 1 ? treeX0 + x * Math.min(unit, 90) + ((treeX1 - treeX0) - (leaves - 1) * Math.min(unit, 90)) / 2 : (treeX0 + treeX1) / 2);
  const top = 50;
  const levelH = Math.min(78, (H - top - 120) / Math.max(1, maxDepth));
  const Y = (d: number) => top + d * levelH;
  const R = Math.min(25, Math.max(19, Math.min(unit, 90) * 0.38));
  const fsN = (v: number) => (v >= 100 ? R * 0.8 : R * 0.9);

  /* pionowa kreska */
  const wiersze: { v: number; p?: number }[] = [];
  for (let v = n; v > 1; ) {
    const p = najmniejszyCzynnik(v);
    wiersze.push({ v, p });
    v /= p;
  }
  wiersze.push({ v: 1 });
  const ile = Math.min(krok, wiersze.length - 1);
  const rowH = Math.min(36, (H - 150) / wiersze.length);
  const kx = widok === "oba" ? W - kreskaW / 2 - 6 : W / 2;
  const ky = widok === "oba" ? top - 8 : top + 6;

  const f = czynniki(n);
  const linia1 = gotowe ? `${n} = ${f.join(" · ")}` : `${n} = ${front.map((w) => w.v).join(" · ")}`;
  const linia2 = gotowe ? (f.length > 1 ? `${n} = ${zPotegami(f)}` : `${n} jest liczbą pierwszą`) : `kliknij liczbę złożoną (przerywane kółko)`;

  const rozloz = (id: string) => setKlik({ klucz, ids: [...klikniete, id] });

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Rozkład liczby ${n} na czynniki pierwsze: ${linia1}`}>
      <style>{`
        .dc-pop { animation: dc-pop .45s cubic-bezier(.2,.9,.3,1.25) both; transform-box: fill-box; transform-origin: center; }
        .dc-edge { stroke-dasharray: 1; animation: dc-draw .35s ease-out both; }
        @keyframes dc-pop { from { opacity: 0; transform: scale(.3); } to { opacity: 1; transform: scale(1); } }
        @keyframes dc-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
        @media (prefers-reduced-motion: reduce) { .dc-pop, .dc-edge { animation: none; } }
      `}</style>

      {pokazDrzewo && (
        <>
          {/* gałęzie */}
          <SvgPart id="galaz" anchor={root.kids[0] ? [(spanX(root.x) + spanX(root.kids[0].x)) / 2 - 18, (Y(0) + Y(1)) / 2] : [spanX(root.x), Y(0)]}>
            <g pointerEvents="none">
              {nodes
                .filter((w) => w.kids.length && widoczne.has(w.id) && rozwiniete.has(w.id))
                .flatMap((w) =>
                  w.kids.map((k) => (
                    <line key={`${klucz}-${k.id}`} className="dc-edge" pathLength={1} x1={spanX(w.x)} y1={Y(w.depth) + R} x2={spanX(k.x)} y2={Y(k.depth) - R} stroke={P.line} strokeOpacity={0.6} strokeWidth={2.2} strokeLinecap="round" />
                  )),
                )}
            </g>
          </SvgPart>

          {/* węzły */}
          {nodes
            .filter((w) => widoczne.has(w.id))
            .map((w) => {
              const lisc = !w.kids.length;
              const otwarta = !lisc && !rozwiniete.has(w.id);
              const cx = spanX(w.x);
              const cy = Y(w.depth);
              const dim = sel === "lisc" ? !lisc : sel === "zlozona" ? !otwarta : sel === "korzen" ? w.id !== "r" : false;
              return (
                <g
                  key={`${klucz}-${w.id}`}
                  className={w.id === "r" ? undefined : "dc-pop"}
                  opacity={dim ? 0.25 : 1}
                  style={{ cursor: otwarta ? "pointer" : "default", transition: "opacity .3s" }}
                  role={otwarta ? "button" : undefined}
                  aria-label={otwarta ? `Rozłóż ${w.v}` : undefined}
                  onClick={(e) => {
                    if (!otwarta) return;
                    e.stopPropagation();
                    rozloz(w.id);
                  }}
                >
                  <circle cx={cx} cy={cy} r={R} fill={lisc ? KOLOR_A : otwarta ? P.accent : "#0b0a17"} fillOpacity={lisc ? 0.2 : otwarta ? 0.12 : 0.6} stroke={lisc ? KOLOR_A : otwarta ? P.accent : P.faint} strokeWidth={lisc ? 2.4 : 2} strokeDasharray={otwarta ? "5 4" : undefined} />
                  <T x={cx} y={cy + fsN(w.v) * 0.36} fs={fsN(w.v)} weight={700} fill={lisc ? KOLOR_A : otwarta ? P.accent : P.text}>
                    {w.v}
                  </T>
                </g>
              );
            })}

          <SvgPart id="korzen" anchor={[spanX(root.x) + R + 6, Y(0) - R + 2]}>
            <rect x={spanX(root.x) - 1} y={Y(0) - 1} width={1} height={1} fill="transparent" />
          </SvgPart>
          <SvgPart id="zlozona" anchor={doRozlozenia ? [spanX(doRozlozenia.x) + R + 4, Y(doRozlozenia.depth) - R] : [spanX(root.x) - R - 8, Y(0) - R]}>
            <rect x={0} y={0} width={1} height={1} fill="transparent" />
          </SvgPart>
          {(() => {
            const l = front.find((w) => !w.kids.length) ?? nodes.find((w) => !w.kids.length)!;
            return (
              <SvgPart id="lisc" anchor={[spanX(l.x) - R - 4, Y(l.depth) + R + 4]}>
                <rect x={0} y={0} width={1} height={1} fill="transparent" />
              </SvgPart>
            );
          })()}

          {/* iloczyn */}
          <SvgPart id="iloczyn" anchor={[(treeX0 + treeX1) / 2 + Math.min(150, (treeX1 - treeX0) / 2 - 10), H - 66]}>
            <g>
              <T x={(treeX0 + treeX1) / 2} y={H - 50} fs={narrow ? 20 : 21} weight={700} fill={gotowe ? KOLOR_A : P.text}>
                {linia1}
              </T>
              <T x={(treeX0 + treeX1) / 2} y={H - 20} fs={gotowe ? (narrow ? 18 : 21) : narrow ? 17 : 15} weight={gotowe ? 700 : 400} fill={gotowe ? P.accent : P.muted}>
                {linia2}
              </T>
            </g>
          </SvgPart>
        </>
      )}

      {pokazKreske && (
        <SvgPart id="kreska" anchor={[kx + 52, ky + 8]}>
          <g
            style={{ cursor: ile < wiersze.length - 1 ? "pointer" : "default" }}
            onClick={(e) => {
              if (ile >= wiersze.length - 1) return;
              e.stopPropagation();
              scene.setValue("krok", ile + 1);
            }}
          >
            <rect x={kx - 70} y={ky} width={140} height={rowH * wiersze.length + 16} fill="transparent" />
            <line x1={kx} x2={kx} y1={ky + 6} y2={ky + 10 + rowH * (ile + 1)} stroke={P.line} strokeWidth={2.5} strokeLinecap="round" />
            {wiersze.slice(0, ile + 1).map((w, i) => {
              const y = ky + 10 + rowH * i + rowH * 0.68;
              const nowy = i === ile;
              return (
                <g key={`${n}-${i}`} className={nowy && i > 0 ? "dc-pop" : undefined}>
                  <T x={kx - 14} y={y} fs={Math.min(22, rowH * 0.62)} weight={600} anchor="end" fill={w.v === 1 ? P.muted : P.text}>
                    {w.v}
                  </T>
                  {w.p && i < ile && (
                    <T x={kx + 14} y={y} fs={Math.min(22, rowH * 0.62)} weight={700} anchor="start" fill={KOLOR_A}>
                      {w.p}
                    </T>
                  )}
                </g>
              );
            })}
          </g>
          {widok === "kreska" && (
            <>
              <T x={W / 2} y={H - 50} fs={narrow ? 20 : 21} weight={700} fill={ile === wiersze.length - 1 ? KOLOR_A : P.text}>
                {ile === wiersze.length - 1 ? `${n} = ${f.join(" · ")} = ${zPotegami(f)}` : ile === 0 ? `dzielimy ${n} przez najmniejszą liczbę pierwszą` : `${wiersze[ile - 1]!.v} : ${wiersze[ile - 1]!.p} = ${wiersze[ile]!.v}`}
              </T>
              <T x={W / 2} y={H - 20} fs={narrow ? 17 : 15} fill={P.muted}>
                {ile === wiersze.length - 1 ? "po lewej 1 – koniec; czynniki czytamy z prawej strony" : "kliknij słupek: następne dzielenie"}
              </T>
            </>
          )}
        </SvgPart>
      )}
    </SvgStage>
  );
}
