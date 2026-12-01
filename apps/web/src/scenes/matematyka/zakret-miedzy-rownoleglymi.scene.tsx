// zespół: msp
/**
 * Kąt „w zakręcie” między prostymi równoległymi (SVG, kl. VII).
 *
 * Proste a (góra) i b (dół) są równoległe. Łamana A–P–B: punkt A leży na prostej a, punkt B na prostej b,
 * a wierzchołek P – między prostymi, po prawej stronie. Kąt α przy A (między prostą a w stronę P a odcinkiem AP)
 * i kąt β przy B (między prostą b w stronę P a odcinkiem BP) są znane; szukamy kąta APB.
 * Etapy (`etap`):
 *   0 – rysunek, znane α i β, kąt przy P to „?”,
 *   1 – przez P prowadzimy prostą równoległą do a i b (przerywana),
 *   2 – górna część kąta przy P jest naprzemianległa do α (litera Z z prostą a) – ma tyle samo,
 *   3 – dolna część jest naprzemianległa do β,
 *   4 – kąt przy P = α + β.
 * Punkt P przeciąga się (lokalnie – wraca przy zmianie kroku); miary liczone z rysunku, zaokrąglone do pełnych
 * stopni tak, żeby suma zawsze się zgadzała.
 *
 * Elementy (id → YAML `parts`): "prosta-a", "prosta-b", "lamana", "pomocnicza", "kat-alfa", "kat-beta", "kat-p",
 *   "rachunek".
 * Stan (`params` / `state` / `controls`): etap (0–4, domyślnie 4), alfa, beta (stopnie, domyślnie 35 i 50 – z nich
 *   scena ustawia P; 10–80).
 */
import { useEffect, useState } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import { K, arcPath, clamp, deg, lineHit, polar, rad, useSvgDrag, type Pt } from "./katy-wspolne";

const H = 420;

export default function ZakretMiedzyRownoleglymi() {
  const scene = useScene();
  const etap = Math.round(clamp(Number(useSceneValue("etap", 4)) || 0, 0, 4));
  const alfaIn = clamp(Number(useSceneValue("alfa", 35)) || 35, 10, 80);
  const betaIn = clamp(Number(useSceneValue("beta", 50)) || 50, 10, 80);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 430, 900);
  const narrow = W < 580;
  const fs = narrow ? 18 : 16;

  const yA = 92;
  const yB = 286;
  const A: Pt = { x: narrow ? 70 : W * 0.32, y: yA };
  const B: Pt = { x: narrow ? 70 : W * 0.32, y: yB };

  // P z kątów α i β (przecięcie dwóch półprostych z A i z B)
  const zKatow = (al: number, be: number): Pt =>
    lineHit(A, { x: Math.cos(rad(al)), y: Math.sin(rad(al)) }, B, { x: Math.cos(rad(be)), y: -Math.sin(rad(be)) }) ?? { x: A.x + 200, y: (yA + yB) / 2 };
  const [lok, setLok] = useState<Pt | null>(null);
  useEffect(() => setLok(null), [scene.step, alfaIn, betaIn]);
  const Pp = lok ?? zKatow(alfaIn, betaIn);

  const drag = useSvgDrag(svgRef, (p) => {
    setLok({ x: clamp(p.x, A.x + 60, W - 40), y: clamp(p.y, yA + 30, yB - 30) });
  });

  // miary z rysunku
  const alfaF = deg(Math.atan2(Pp.y - yA, Pp.x - A.x));
  const betaF = deg(Math.atan2(yB - Pp.y, Pp.x - B.x));
  const alfa = Math.round(alfaF);
  const beta = Math.round(betaF);
  const katP = alfa + beta;

  const pokazPom = etap >= 1;
  const r = 46;
  const rP = 40;
  // kąty w układzie „matematycznym” (oś y w górę), jak w polar()
  const kAP = deg(Math.atan2(-(Pp.y - yA), Pp.x - A.x)); // kierunek A→P (ujemny – w dół)
  const kBP = deg(Math.atan2(-(Pp.y - yB), Pp.x - B.x)); // kierunek B→P (dodatni – w górę)
  const kPA = kAP + 180; // z P do A
  const kPB = kBP + 180; // z P do B
  const xPom0 = narrow ? 24 : W * 0.12;
  const xPom1 = W - 24;

  const lpA = polar(A, r + 22, kAP / 2);
  const lpB = polar(B, r + 22, kBP / 2);
  const lpG = polar(Pp, rP + 24, (180 + kPA) / 2);
  const lpD = polar(Pp, rP + 24, (kPB + 180) / 2);
  const lpP = polar(Pp, rP + 26, (kPA + kPB) / 2);

  let l1 = "";
  let l2 = "";
  if (etap === 0) {
    l1 = `α = ${alfa}°,  β = ${beta}°,  kąt przy P = ?`;
    l2 = "proste a i b są równoległe";
  } else if (etap === 1) {
    l1 = "przez P prowadzimy prostą równoległą do a i b";
    l2 = "dzieli kąt przy P na dwie części";
  } else if (etap === 2) {
    l1 = `górna część = α = ${alfa}°`;
    l2 = "kąty naprzemianległe przy prostych równoległych";
  } else if (etap === 3) {
    l1 = `dolna część = β = ${beta}°`;
    l2 = "też kąty naprzemianległe – litera Z z prostą b";
  } else {
    l1 = `kąt przy P = ${alfa}° + ${beta}° = ${katP}°`;
    l2 = "kąt w zakręcie = suma kątów przy prostych";
  }
  const fit = (t: string, f: number, k: number) => Math.min(f, (W - 24) / (t.length * k));

  const zStyle = (on: boolean) => ({ opacity: on ? 1 : 0, transition: scene.motion ? "opacity .4s" : "none" });

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={l1} style={{ touchAction: "none" }} fontFamily={FONT}>
      <SvgPart id="prosta-a" anchor={[xPom1 - 30, yA - 24]}>
        <line x1={12} x2={W - 12} y1={yA} y2={yA} stroke={P.line} strokeWidth={3} />
        <text x={W - 22} y={yA - 10} textAnchor="end" fontSize={fs} fill={P.muted} fontStyle="italic">
          a
        </text>
        <path d={`M ${W * 0.84 - 6} ${yA - 7} l 9 7 l -9 7`} fill="none" stroke={P.muted} strokeWidth={2} />
      </SvgPart>
      <SvgPart id="prosta-b" anchor={[xPom1 - 30, yB + 26]}>
        <line x1={12} x2={W - 12} y1={yB} y2={yB} stroke={P.line} strokeWidth={3} />
        <text x={W - 22} y={yB - 10} textAnchor="end" fontSize={fs} fill={P.muted} fontStyle="italic">
          b
        </text>
        <path d={`M ${W * 0.84 - 6} ${yB - 7} l 9 7 l -9 7`} fill="none" stroke={P.muted} strokeWidth={2} />
      </SvgPart>

      {/* prosta pomocnicza przez P */}
      <SvgPart id="pomocnicza" anchor={[xPom1 - 26, Pp.y - 22]}>
        <g style={zStyle(pokazPom)} pointerEvents="none">
          <line x1={xPom0} x2={xPom1} y1={Pp.y} y2={Pp.y} stroke={P.accent} strokeWidth={2} strokeDasharray="8 7" />
          <path d={`M ${W * 0.84 - 6} ${Pp.y - 7} l 9 7 l -9 7`} fill="none" stroke={P.accent} strokeWidth={2} />
        </g>
      </SvgPart>

      {/* litera Z przy etapach 2 i 3 */}
      <g pointerEvents="none">
        <path
          d={`M ${Pp.x - 90} ${Pp.y} L ${Pp.x} ${Pp.y} L ${A.x} ${yA} L ${A.x + 90} ${yA}`}
          fill="none"
          stroke={K.a}
          strokeWidth={7}
          strokeLinejoin="round"
          opacity={etap === 2 ? 0.28 : 0}
        />
        <path
          d={`M ${Pp.x - 90} ${Pp.y} L ${Pp.x} ${Pp.y} L ${B.x} ${yB} L ${B.x + 90} ${yB}`}
          fill="none"
          stroke={K.b}
          strokeWidth={7}
          strokeLinejoin="round"
          opacity={etap === 3 ? 0.28 : 0}
        />
      </g>

      {/* łamana A–P–B */}
      <SvgPart id="lamana" anchor={[(A.x + Pp.x) / 2 - 18, (yA + Pp.y) / 2 + 22]}>
        <path d={`M ${A.x} ${yA} L ${Pp.x} ${Pp.y} L ${B.x} ${yB}`} fill="none" stroke={P.text} strokeWidth={3.5} strokeLinejoin="round" />
        <circle cx={A.x} cy={yA} r={5} fill={P.text} />
        <circle cx={B.x} cy={yB} r={5} fill={P.text} />
        <text x={A.x - 10} y={yA - 12} textAnchor="end" fontSize={fs} fontWeight={700} fill={P.text}>
          A
        </text>
        <text x={B.x - 10} y={yB + 24} textAnchor="end" fontSize={fs} fontWeight={700} fill={P.text}>
          B
        </text>
      </SvgPart>

      {/* kąty α i β */}
      <SvgPart id="kat-alfa" anchor={[lpA.x + 26, lpA.y - 6]}>
        <path d={arcPath(A, r, kAP, 0)} fill="none" stroke={K.a} strokeWidth={3} />
        <text x={lpA.x} y={lpA.y} dy="0.35em" textAnchor="middle" fontSize={fs} fontWeight={700} fill={K.a}>
          {`${alfa}°`}
        </text>
      </SvgPart>
      <SvgPart id="kat-beta" anchor={[lpB.x + 26, lpB.y + 6]}>
        <path d={arcPath(B, r, 0, kBP)} fill="none" stroke={K.b} strokeWidth={3} />
        <text x={lpB.x} y={lpB.y} dy="0.35em" textAnchor="middle" fontSize={fs} fontWeight={700} fill={K.b}>
          {`${beta}°`}
        </text>
      </SvgPart>

      {/* kąt przy P: albo „?”, albo dwie części */}
      <SvgPart id="kat-p" anchor={[Pp.x + 30, Pp.y + 34]}>
        <g pointerEvents="none">
          {etap < 2 && <path d={arcPath(Pp, rP, kPA, kPB)} fill="none" stroke={P.accent} strokeWidth={3} />}
          {etap >= 2 && <path d={arcPath(Pp, rP, kPA, 180)} fill="none" stroke={K.a} strokeWidth={3} />}
          {etap >= 3 && <path d={arcPath(Pp, rP + 7, 180, kPB)} fill="none" stroke={K.b} strokeWidth={3} />}
          {etap < 2 && (
            <text x={lpP.x} y={lpP.y} dy="0.35em" textAnchor="middle" fontSize={fs + 1} fontWeight={700} fill={P.accent}>
              ?
            </text>
          )}
          {etap >= 2 && (
            <text x={lpG.x} y={lpG.y} dy="0.35em" textAnchor="middle" fontSize={fs} fontWeight={700} fill={K.a}>
              {`${alfa}°`}
            </text>
          )}
          {etap >= 3 && (
            <text x={lpD.x} y={lpD.y} dy="0.35em" textAnchor="middle" fontSize={fs} fontWeight={700} fill={K.b}>
              {`${beta}°`}
            </text>
          )}
          {etap >= 4 && (
            <text x={Pp.x + 16} y={Pp.y + 28} fontSize={fs + 1} fontWeight={700} fill={P.accent}>
              {`${katP}°`}
            </text>
          )}
        </g>
        <g {...drag} role="button" aria-label="Przesuń punkt P">
          <circle cx={Pp.x} cy={Pp.y} r={24} fill="transparent" />
          <circle cx={Pp.x} cy={Pp.y} r={8} fill={P.accent} stroke="rgba(10,9,26,0.9)" strokeWidth={3} />
        </g>
        <text x={Pp.x + 4} y={Pp.y - 14} fontSize={fs} fontWeight={700} fill={P.text} pointerEvents="none">
          P
        </text>
      </SvgPart>

      <SvgPart id="rachunek" anchor={[narrow ? 26 : W / 2 - 170, H - 64]}>
        <rect x={12} y={H - 76} width={W - 24} height={68} rx={10} fill="transparent" />
      </SvgPart>
      {/* tekst poza elementem sceny – nie przygasa przy innym fokusie */}
      <g pointerEvents="none">
        <text x={W / 2} y={H - 52} textAnchor="middle" fontSize={fit(l1, narrow ? 21 : 21, 0.56)} fontWeight={700} fill={etap >= 4 ? P.accent : P.text} pointerEvents="none">
          {l1}
        </text>
        <text x={W / 2} y={H - 22} textAnchor="middle" fontSize={fit(l2, fs - 1, 0.5)} fill={P.muted} pointerEvents="none">
          {l2}
        </text>
      </g>
    </SvgStage>
  );
}
