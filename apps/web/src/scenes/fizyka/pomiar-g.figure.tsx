import { F, FONT } from "./svg-wspolne";
import { Punkt, wykres } from "./rozszerzenie/pomiar";

const pomiary = [[.25, 20.1], [.45, 26.9], [.65, 32.4], [.85, 37], [1, 40.1]] as const;
const { x, y, siatka } = wykres(1, 4.2);

export default function Rozwiazanie() {
  return (
    <svg viewBox="0 0 540 420" fontFamily={FONT} textAnchor="middle" fontSize={22} fill={F.text} aria-hidden="true">
      <text x={270} y={42} fontWeight={600} fontSize={25}>Kwadrat okresu a długość nici</text>

      {siatka("l [m]", "T² [s²]", [0, .25, .5, .75, 1], [0, 1, 2, 3, 4])}
      <path d={`M76 314L492 ${y(4.02)}`} fill="none" stroke={F.cold} strokeWidth={4}/>
      {pomiary.map(([l, t]) => <Punkt key={l} x={x(l)} y={y((t / 20) ** 2)} kolor={l === .65 ? F.light : F.accent}/>)}
      <text x={103} y={143} textAnchor="start" fill={F.light}>T₃² ≈ 2,62 s²</text>
      <text x={142} y={397} fill={F.cold}>a = 4,02 s²/m</text>
      <text x={402} y={397} fill={F.light}>g ≈ 9,82 m/s²</text>
    </svg>
  );
}
