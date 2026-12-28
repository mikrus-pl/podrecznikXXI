import { Material } from "../kit/Material";

// W obu doświadczeniach menisk i refleksy pozostają przy krawędzi.
// Środek cieczy jest przeznaczony na odczyt barwy lub wzór próbki.
export function Naczynie({
  x,
  y,
  szerokosc,
  ciecz,
}: {
  x: number;
  y: number;
  szerokosc: number;
  ciecz: readonly [string, string, string];
}) {
  const r = szerokosc / 2;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d={`M${-r} 0v78q0 11 11 11h${szerokosc - 22}q11 0 11 -11V0`}
        fill="#193049"
        fillOpacity=".42"
        stroke="#a4bdce"
        strokeWidth="3"
      />
      <ellipse rx={r + 3} ry="6" fill="#26354a" stroke="#a4bdce" strokeWidth="2" />
      <Material rodzaj="walec" barwy={ciecz}>
        {(farba) => <path d={`M${4 - r} 30h${szerokosc - 8}v45q0 9 -9 9H${13 - r}q-9 0 -9 -9Z`} fill={farba} />}
      </Material>
      <ellipse cy="30" rx={r - 4} ry="5" fill={ciecz[1]} stroke={ciecz[2]} strokeWidth="2" />
      <path
        d={`M${11 - r} 14V73 M${r - 9} 16V67`}
        stroke="#fff"
        strokeWidth="4"
        strokeLinecap="round"
        opacity=".27"
      />
    </g>
  );
}
