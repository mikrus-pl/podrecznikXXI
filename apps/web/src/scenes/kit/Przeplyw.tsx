import { strzalka } from "./Plansza";
import "./przeplyw.css";

// Kierunek jest czytelny także w nieruchomej klatce. Jeden impuls
// po zmianie drogi nie konkuruje z dalszym czytaniem opisu.
export function Przeplyw({
  x,
  od,
  doY,
  kolor,
  grubosc,
}: {
  x: number;
  od: number;
  doY: number;
  kolor: string;
  grubosc: number;
}) {
  const koniec = doY - Math.sign(doY - od) * 13;
  return (
    <g key={`${od}-${doY}`}>
      {strzalka(x, od, x, doY, kolor, grubosc)}
      <path
        d={`M${x} ${od}V${koniec}`}
        pathLength="1"
        className="scena-impuls"
        stroke="#fff"
        strokeWidth={grubosc + 1}
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}
