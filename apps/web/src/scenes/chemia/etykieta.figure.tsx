import type { FigureProps } from "../../components/widgets/TaskFigure";
import { Piktogram } from "./piktogramy-i-szklo-wspolne";

export default function Etykieta({ answered }: FigureProps) {
  return (
    <svg viewBox="0 0 520 205" textAnchor="middle" fontSize="20" aria-hidden="true">
      <Piktogram id="utleniajace" x={134} y={88} r={77} />
      <Piktogram id="srodowisko" x={386} y={88} r={77} />
      <text x={134} y={192}>{answered ? "Utleniacz" : "A"}</text>
      <text x={386} y={192}>{answered ? "Zagrożenie dla wód" : "B"}</text>
    </svg>
  );
}
