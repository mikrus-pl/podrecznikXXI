/**
 * Pokój w kształcie litery L – trzy sposoby na pole (SVG, kl. IV).
 *
 * Plan pokoju Niny (kratka = 1 m): dolna ściana 8 m, lewa 6 m, górna (po lewej) 3 m, prawa (na dole) 2 m,
 * w prawym górnym rogu wnęka 5 × 4. Przełącznik `metoda`:
 *   "brakujace"   – krok zero: brakujące boki 8 − 3 = 5 i 6 − 2 = 4,
 *   "pionowe"     – cięcie pionowe: 3 · 6 + 5 · 2 = 18 + 10 = 28,
 *   "poziome"     – cięcie poziome: 3 · 4 + 8 · 2 = 12 + 16 = 28,
 *   "dopelnienie" – duży prostokąt minus wnęka: 8 · 6 − 5 · 4 = 48 − 20 = 28.
 * Kawałki po cięciu rozsuwają się, rachunek pod rysunkiem; z boku lista wyników obejrzanych metod (zawsze ten sam).
 *
 * Elementy (id → YAML `parts`): pokoj, wneka, brakujace, ciecie, kawalek-a, kawalek-b, rachunek, wyniki.
 * Stan: metoda, widziane (obejrzane metody – scena zapisuje sama), kratki (siatka 1 m), dol (8), lewa (6), gora (3), prawa (2), jedn ("m").
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import { OBWOD, POLE, STYL, TLO, UBYTEK, useWidziane } from "./plot-i-trawnik-wspolne";

const H = 440;
const DOPISANE = P.y; // boki wyliczone (nie było ich na planie)

const T = (props: { x: number; y: number; children: ReactNode; fs?: number; fill?: string; w?: number; a?: "start" | "middle" | "end" }) => (
  <text x={props.x} y={props.y} fontSize={props.fs ?? 18} fontWeight={props.w ?? 500} fill={props.fill ?? P.text} textAnchor={props.a ?? "start"} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }} pointerEvents="none">
    {props.children}
  </text>
);

const NAZWY: Record<string, string> = { pionowe: "cięcie pionowe", poziome: "cięcie poziome", dopelnienie: "dopełnienie" };

export default function PokojL() {
  const metoda = String(useSceneValue("metoda", "brakujace"));
  const kratki = useSceneValue<boolean>("kratki", true) !== false;
  const D = Math.round(Number(useSceneValue("dol", 8)) || 8);
  const L = Math.round(Number(useSceneValue("lewa", 6)) || 6);
  const G = Math.min(D - 1, Math.round(Number(useSceneValue("gora", 3)) || 3));
  const R = Math.min(L - 1, Math.round(Number(useSceneValue("prawa", 2)) || 2));
  const jedn = String(useSceneValue("jedn", "m"));
  const nw = D - G; // szerokość wnęki
  const nh = L - R; // wysokość wnęki
  const pole = D * L - nw * nh;
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 420, 900, 540);
  const narrow = W < 640;
  const seen = useWidziane("widziane", NAZWY[metoda] ? metoda : null);

  const c = narrow ? Math.min(40, (W - 130) / D, (H - 200) / L) : Math.min(46, (H - 160) / L, (W - 340) / D);
  const ox = narrow ? (W - D * c) / 2 - 14 : 70;
  const oy = narrow ? 30 + L * c : 44 + L * c;
  const X = (u: number) => ox + u * c;
  const Y = (v: number) => oy - v * c;
  const gap = 0.55 * c;

  const room = [[0, 0], [D, 0], [D, R], [G, R], [G, L], [0, L]] as const;
  const roomPts = room.map(([u, v]) => `${X(u)},${Y(v)}`).join(" ");

  const grid: ReactNode[] = [];
  if (kratki) {
    for (let i = 1; i < D; i++) grid.push(<line key={`v${i}`} x1={X(i)} x2={X(i)} y1={Y(0)} y2={Y(i < G ? L : R)} />);
    for (let j = 1; j < L; j++) grid.push(<line key={`h${j}`} x1={X(0)} x2={X(j < R ? D : G)} y1={Y(j)} y2={Y(j)} />);
  }

  /** prostokąt-kawałek [u0,v0]–[u1,v1] z podpisem; przesunięcie (dx, dy) w pikselach – rozsuwa się po wejściu */
  const piece = (id: string, u0: number, v0: number, u1: number, v1: number, dx: number, dy: number, op: number) => {
    const w = u1 - u0;
    const h = v1 - v0;
    return (
      <SvgPart key={`${metoda}-${id}`} id={id} anchor={[X(u1) + dx - 4, Y(v1) + dy + 4]}>
        <g className="pl-split" style={{ transform: `translate(${dx}px, ${dy}px)` }}>
          <rect x={X(u0)} y={Y(v1)} width={w * c} height={h * c} fill={POLE} fillOpacity={op} stroke={POLE} strokeWidth={2.5} />
          <rect x={X(u0 + w / 2) - 46} y={Y(v0 + h / 2) - 17} width={92} height={30} rx={8} fill={TLO} fillOpacity={0.8} />
          <T x={X(u0 + w / 2)} y={Y(v0 + h / 2) + 5} fs={18} w={700} a="middle">
            {w} · {h} = {w * h}
          </T>
        </g>
      </SvgPart>
    );
  };

  let pieces: ReactNode = null;
  let rachunek: [string, string];
  if (metoda === "pionowe") {
    pieces = (
      <>
        {piece("kawalek-a", 0, 0, G, L, 0, 0, 0.5)}
        {piece("kawalek-b", G, 0, D, R, gap, 0, 0.3)}
      </>
    );
    rachunek = [`${G} · ${L} + ${nw} · ${R}`, `= ${G * L} + ${nw * R} = ${pole} ${jedn}²`];
  } else if (metoda === "poziome") {
    pieces = (
      <>
        {piece("kawalek-a", 0, R, G, L, 0, -gap, 0.5)}
        {piece("kawalek-b", 0, 0, D, R, 0, 0, 0.3)}
      </>
    );
    rachunek = [`${G} · ${nh} + ${D} · ${R}`, `= ${G * nh} + ${D * R} = ${pole} ${jedn}²`];
  } else if (metoda === "dopelnienie") {
    pieces = (
      <>
        <SvgPart key="dop-a" id="kawalek-a" anchor={[X(0) - 4, Y(L) - 16]}>
          <rect x={X(0)} y={Y(L)} width={D * c} height={L * c} fill={POLE} fillOpacity={0.3} />
          <rect x={X(0)} y={Y(L)} width={D * c} height={L * c} fill="none" stroke={P.text} strokeWidth={2} strokeDasharray="7 6" />
          <rect x={X(G / 2) - 46} y={Y(R / 2) - 17} width={92} height={30} rx={8} fill={TLO} fillOpacity={0.8} />
          <T x={X(G / 2)} y={Y(R / 2) + 5} fs={18} w={700} a="middle">
            {D} · {L} = {D * L}
          </T>
        </SvgPart>
        <SvgPart key="dop-b" id="kawalek-b" anchor={[X(D) + 4, Y(L) - 16]}>
          <g className="pl-in">
            <rect x={X(G)} y={Y(L)} width={nw * c} height={nh * c} fill={UBYTEK} fillOpacity={0.28} stroke={UBYTEK} strokeWidth={2.5} strokeDasharray="7 6" />
            <rect x={X(G + nw / 2) - 52} y={Y(R + nh / 2) - 17} width={104} height={30} rx={8} fill={TLO} fillOpacity={0.8} />
            <T x={X(G + nw / 2)} y={Y(R + nh / 2) + 5} fs={18} w={700} fill={UBYTEK} a="middle">
              − {nw} · {nh} = {nw * nh}
            </T>
          </g>
        </SvgPart>
      </>
    );
    rachunek = [`${D} · ${L} − ${nw} · ${nh}`, `= ${D * L} − ${nw * nh} = ${pole} ${jedn}²`];
  } else {
    rachunek = [`${D} − ${G} = ${nw} ${jedn}  (szerokość wnęki)`, `${L} − ${R} = ${nh} ${jedn}  (wysokość wnęki)`];
  }

  // linia cięcia
  const ciecie =
    metoda === "pionowe" ? [X(G), Y(0) + 12, X(G), Y(R) - 12] : metoda === "poziome" ? [X(0) - 12, Y(R), X(G) + 12, Y(R)] : null;

  const tx = narrow ? W / 2 : ox + (D * c) / 2;
  const ty = oy + 58;
  const rx = X(D) + 56;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Pokój w kształcie litery L, ${NAZWY[metoda] ?? "brakujące boki"}: ${rachunek.join(" ")}`}>
      <style>{`${STYL}
        .pl-split { animation: pl-split .8s cubic-bezier(.3,.7,.2,1) .25s backwards; }
        @keyframes pl-split { from { transform: translate(0px, 0px); } }
        .pl-in { animation: pl-in .6s ease-out both .2s; }
        @keyframes pl-in { from { opacity: 0; } to { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .pl-split { animation: none; } .pl-in { animation: none; } }
      `}</style>

      <SvgPart id="wneka" anchor={[X(D) - 14, Y(L) + 14]}>
        <rect x={X(G)} y={Y(L)} width={nw * c} height={nh * c} fill="transparent" />
        {metoda !== "dopelnienie" && <rect x={X(G)} y={Y(L)} width={nw * c} height={nh * c} fill="none" stroke={P.faint} strokeWidth={1.5} strokeDasharray="5 7" />}
        {metoda !== "dopelnienie" && (
          <T x={X(G + nw / 2)} y={Y(R + nh / 2) + 6} fs={16} fill={P.dim} a="middle">
            wnęka
          </T>
        )}
      </SvgPart>

      <SvgPart id="pokoj" anchor={[X(0) + 16, Y(L) + 16]}>
        {metoda === "brakujace" && <polygon points={roomPts} fill={POLE} fillOpacity={0.3} />}
        {metoda === "dopelnienie" && <polygon points={roomPts} fill={POLE} fillOpacity={0.22} />}
      </SvgPart>
      {pieces}
      <g stroke={TLO} strokeOpacity={0.5} strokeWidth={1.2} pointerEvents="none">
        {metoda === "brakujace" || metoda === "dopelnienie" ? grid : null}
      </g>
      {/* ściany pokoju */}
      {(metoda === "brakujace" || metoda === "dopelnienie") && (
        <polygon points={roomPts} fill="none" stroke={OBWOD} strokeWidth={metoda === "brakujace" ? 4 : 2.5} strokeOpacity={metoda === "brakujace" ? 1 : 0.7} strokeLinejoin="round" pointerEvents="none" />
      )}

      {ciecie && (
        <SvgPart id="ciecie" anchor={[ciecie[2]! + 14, ciecie[3]! - 14]}>
          <line x1={ciecie[0]} y1={ciecie[1]} x2={ciecie[2]} y2={ciecie[3]} stroke={P.text} strokeWidth={2.5} strokeDasharray="8 6" className="pl-in" />
        </SvgPart>
      )}

      {/* wymiary z planu */}
      <T x={X(D / 2)} y={Y(0) + 26} fs={17} w={700} a="middle">
        {D} {jedn}
      </T>
      <T x={X(0) - 12} y={Y(L / 2) + 6} fs={17} w={700} a="end">
        {L} {jedn}
      </T>
      <T x={X(G / 2)} y={Y(L) - 10} fs={17} w={700} a="middle">
        {G} {jedn}
      </T>
      <T x={X(D) + (metoda === "pionowe" ? gap : 0) + 10} y={Y(R / 2) + 6} fs={17} w={700}>
        {R} {jedn}
      </T>
      {/* boki wyliczone */}
      <SvgPart id="brakujace" anchor={[X(G + nw / 2) + 40, Y(R) - 30]}>
        <T x={X(G + nw / 2) + (metoda === "pionowe" ? gap : 0)} y={Y(R) - 10} fs={17} w={700} fill={DOPISANE} a="middle">
          {metoda === "brakujace" ? `${D} − ${G} = ${nw}` : nw}
        </T>
        <T x={X(G) + 10} y={Y(R + nh / 2) + (metoda === "poziome" ? -gap : 0) + 6} fs={17} w={700} fill={DOPISANE}>
          {metoda === "brakujace" ? `${L} − ${R} = ${nh}` : nh}
        </T>
      </SvgPart>

      <SvgPart id="rachunek" anchor={[tx + 150, ty - 26]}>
        <T x={tx} y={ty} fs={narrow ? 18 : 20} w={600} a="middle" fill={metoda === "brakujace" ? DOPISANE : P.text}>
          {rachunek[0]}
        </T>
        <T x={tx} y={ty + 32} fs={narrow ? 19 : 22} w={700} a="middle" fill={metoda === "brakujace" ? DOPISANE : POLE}>
          {rachunek[1]}
        </T>
      </SvgPart>

      {seen.length > 0 && (
        <SvgPart id="wyniki" anchor={narrow ? [W - 24, H - 40] : [W - 24, Y(L) - 4]}>
          {narrow ? (
            <T x={W / 2} y={H - 16} fs={15} fill={P.muted} a="middle">
              {seen.map((m) => `${NAZWY[m]}: ${pole}`).join(" · ")}
            </T>
          ) : (
            <>
              <T x={rx} y={Y(L) + 10} fs={16} fill={P.muted}>
                obejrzane sposoby
              </T>
              {seen.map((m, i) => (
                <T key={m} x={rx} y={Y(L) + 44 + i * 32} fs={18} w={m === metoda ? 700 : 500} fill={m === metoda ? POLE : P.text}>
                  {NAZWY[m]}: {pole} {jedn}²
                </T>
              ))}
              {seen.length >= 2 && (
                <T x={rx} y={Y(L) + 44 + seen.length * 32 + 8} fs={16} fill={P.muted}>
                  ✓ za każdym razem to samo
                </T>
              )}
            </>
          )}
        </SvgPart>
      )}
    </SvgStage>
  );
}
