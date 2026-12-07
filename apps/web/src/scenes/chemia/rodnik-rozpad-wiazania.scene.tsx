/**
 * Rozpad wiązania kowalencyjnego: homolityczny i heterolityczny (SVG, bez three.js).
 * Zespół: C3b (chemia LO kl. III, zakres rozszerzony) – lekcja `wlasciwosci-fizyczne-i-mechanizmy-reakcji-organicznych`.
 *
 * Dwa atomy i wspólna para elektronowa (dwie niebieskie kropki między nimi). `rodzaj`:
 *   "homo"   – Cl–Cl w świetle (hν): wiązanie niepolarne, każdy atom zabiera po jednym elektronie (dwie półstrzałki);
 *              powstają dwa rodniki Cl• (po jednej niesparowanej kropce),
 *   "hetero" – (CH₃)₃C–Br w polarnym rozpuszczalniku: wiązanie spolaryzowane (δ⁺ przy C, δ⁻ przy Br), cała para
 *              przechodzi do bardziej elektroujemnego atomu Br (pełna strzałka); powstają jony: karbokation (CH₃)₃C⁺
 *              z sekstetem elektronów (pusty orbital) i anion bromkowy Br⁻.
 * `etap` 0 – przed rozpadem (strzałki pokazują, dokąd pójdą elektrony), 1 – po rozpadzie (atomy rozsunięte,
 * ładunki w kółkach jak w innych scenach chemii). Przejście płynne, przy ograniczeniu ruchu od razu stan końcowy.
 * Umowność: grupa (CH₃)₃C narysowana jako jedna kulka atomu C z podpisem; pozostałe elektrony walencyjne pominięte.
 *
 * Elementy (`parts`): "para-elektronowa", "produkty", "warunki".
 * Klucze stanu (`controls` / `state` / `params`): rodzaj ("homo"), etap (0).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { Atom, C, FONT, lerp } from "./svg-wspolne";
import { Tx } from "./wieza-destylacyjna-i-spalanie-wspolne";

const VB = "0 0 600 540";
const Y = 210;

function El({ x, y, r = 7 }: { x: number; y: number; r?: number }) {
  return <circle cx={x} cy={y} r={r} fill={C.minus} stroke={C.ink} strokeWidth={1.2} />;
}

/** łukowa strzałka od (x1,y1) do (x2,y2), wygięta w górę; `pol` – półgrot (jeden elektron) */
function Luk({ x1, y1, x2, y2, kol, pol }: { x1: number; y1: number; x2: number; y2: number; kol: string; pol: boolean }) {
  const mx = (x1 + x2) / 2;
  const my = Math.min(y1, y2) - 52;
  const dx = x2 - mx;
  const dy = y2 - my;
  const d = Math.hypot(dx, dy) || 1;
  const ux = dx / d;
  const uy = dy / d;
  const g = 13;
  const bx = x2 - ux * g;
  const by = y2 - uy * g;
  const grot = pol ? `M${x2},${y2} L${bx - uy * 7},${by + ux * 7} L${bx},${by} Z` : `M${x2},${y2} L${bx - uy * 7},${by + ux * 7} L${bx + uy * 7},${by - ux * 7} Z`;
  return (
    <g>
      <path d={`M${x1},${y1} Q${mx},${my} ${bx},${by}`} fill="none" stroke={kol} strokeWidth={3} strokeLinecap="round" />
      <path d={grot} fill={kol} />
    </g>
  );
}

export default function RodnikRozpadWiazania() {
  const scene = useScene();
  const homo = String(useSceneValue("rodzaj", "homo")) !== "hetero";
  const etapIn = Number(useSceneValue("etap", 0));
  const [t = 0] = useTween([etapIn >= 1 ? 1 : 0], 4, scene.motion > 0);

  const xl = lerp(250, 150, t);
  const xr = lerp(350, 450, t);
  const rl = homo ? 36 : 34;
  const rr = homo ? 36 : 40;
  const po = t > 0.5;
  const mid = (250 + 350) / 2;

  // elektrony pary: przed – między atomami; po – homo: po jednym przy każdym atomie, hetero: oba przy Br
  const e1x = homo ? lerp(mid, xl + rl + 13, t) : lerp(mid, xr + rr + 13, t);
  const e2x = homo ? lerp(mid, xr - rr - 13, t) : lerp(mid, xr + rr + 13, t);
  const e1y = lerp(Y - 9, homo ? Y : Y - 9, t);
  const e2y = lerp(Y + 9, homo ? Y : Y + 9, t);

  const lewy = homo ? "Cl" : "C";
  const prawy = homo ? "Cl" : "Br";

  return (
    <SvgStage
      viewBox={VB}
      role="img"
      aria-label={homo ? `Rozpad homolityczny Cl–Cl${po ? ": dwa rodniki Cl•" : ""}.` : `Rozpad heterolityczny (CH₃)₃C–Br${po ? ": karbokation i anion bromkowy" : ""}.`}
    >
      <text x={300} y={46} textAnchor="middle" fontSize={28} fontWeight={750} fill={C.accent} fontFamily={FONT}>
        {homo ? "rozpad homolityczny" : "rozpad heterolityczny"}
      </text>
      <SvgPart id="warunki" anchor={[575, 82]}>
        <text x={300} y={84} textAnchor="middle" fontSize={22} fill={C.muted} fontFamily={FONT}>
          {homo ? "wiązanie niepolarne, światło (hν)" : "wiązanie spolaryzowane, polarny rozpuszczalnik"}
        </text>
      </SvgPart>

      {/* wiązanie przed rozpadem */}
      {!po && <line x1={xl} y1={Y} x2={xr} y2={Y} stroke="rgba(255,255,255,0.35)" strokeWidth={3} opacity={1 - t * 2} />}
      <SvgPart id="produkty" anchor={[575, Y - 70]}>
        <Atom x={xl} y={Y} el={lewy} r={rl} ladunek={!homo && po ? 1 : undefined} wyroznij={po} />
        <Atom x={xr} y={Y} el={prawy} r={rr} ladunek={!homo && po ? -1 : undefined} wyroznij={po} />
        {!homo && (
          <text x={xl} y={Y + rl + 34} textAnchor="middle" fontSize={22} fill={C.muted} fontFamily={FONT}>
            (CH₃)₃C
          </text>
        )}
        {!homo && !po && (
          <g>
            <text x={xl - rl - 8} y={Y - rl + 2} textAnchor="end" fontSize={22} fontWeight={700} fill={C.plus} fontFamily={FONT}>
              δ+
            </text>
            <text x={xr + rr + 8} y={Y - rr + 2} textAnchor="start" fontSize={22} fontWeight={700} fill={C.minus} fontFamily={FONT}>
              δ−
            </text>
          </g>
        )}
        {po && (
          <g>
            <text x={xl} y={Y + rl + (homo ? 40 : 66)} textAnchor="middle" fontSize={23} fontWeight={650} fill={C.text} fontFamily={FONT}>
              {homo ? "rodnik Cl•" : "karbokation"}
            </text>
            <text x={xr} y={Y + rr + (homo ? 40 : 40)} textAnchor="middle" fontSize={23} fontWeight={650} fill={C.text} fontFamily={FONT}>
              {homo ? "rodnik Cl•" : "anion bromkowy"}
            </text>
            {!homo && (
              <text x={xl} y={Y + rl + 94} textAnchor="middle" fontSize={20} fill={C.muted} fontFamily={FONT}>
                sekstet, pusty orbital
              </text>
            )}
          </g>
        )}
      </SvgPart>
      <SvgPart id="para-elektronowa" anchor={[mid, Y + 64]}>
        <El x={e1x} y={e1y} />
        <El x={e2x} y={e2y} />
        {!po &&
          (homo ? (
            <g opacity={1 - t * 2}>
              <Luk x1={mid - 4} y1={Y - 20} x2={xl + 6} y2={Y - rl - 4} kol={C.light} pol />
              <Luk x1={mid + 4} y1={Y - 20} x2={xr - 6} y2={Y - rr - 4} kol={C.light} pol />
            </g>
          ) : (
            <g opacity={1 - t * 2}>
              <Luk x1={mid} y1={Y - 20} x2={xr + 4} y2={Y - rr - 6} kol={C.light} pol={false} />
            </g>
          ))}
      </SvgPart>

      <Tx x={300} y={392} s={homo ? "Cl–Cl → Cl^{•} + Cl^{•}" : "(CH_{3})_{3}C–Br → (CH_{3})_{3}C^{+} + Br^{−}"} size={28} anchor="middle" weight={650} />
      <text x={300} y={436} textAnchor="middle" fontSize={22} fill={C.muted} fontFamily={FONT}>
        {homo ? "każdy atom zabiera po jednym elektronie pary" : "obie kropki trafiają do atomu Br (δ−)"}
      </text>
      <text x={300} y={470} textAnchor="middle" fontSize={22} fill={C.muted} fontFamily={FONT}>
        {homo ? "półstrzałka = ruch jednego elektronu" : "pełna strzałka = ruch pary elektronów"}
      </text>
      <text x={300} y={512} textAnchor="middle" fontSize={23} fontWeight={700} fill={po ? C.accent : C.dim} fontFamily={FONT}>
        {po ? (homo ? "powstają rodniki – drobiny obojętne" : "powstają jony: kation i anion") : "przed rozpadem"}
      </text>
    </SvgStage>
  );
}
