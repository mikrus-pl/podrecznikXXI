import { memo } from "react";
import type { FigureProps } from "../../components/widgets/TaskFigure";
import { ZWIERZETA, type ZwierzeId } from "./stawonogi-plan-budowy-wspolne";

const Okaz = memo(function Okaz({ id }: { id: ZwierzeId }) {
  const { ramka: [x, y, x1, y1], Rys } = ZWIERZETA[id];
  return (
    <svg viewBox={`${x - 5} ${y - 5} ${x1 - x + 10} ${y1 - y + 10}`} aria-hidden="true">
      <Rys on={() => false} k={(x1 - x) / 380} czesc={(cz, dzieci) => <g key={cz}>{dzieci}</g>} />
    </svg>
  );
});

export default function Okazy({ answered }: FigureProps) {
  return (
    <div className="figure-panes animals">
      {(["pajak", "owad", "rak"] as const).map((id, index) => (
        <div key={id}>
          <span>Okaz {"ABC"[index]}</span>
          <Okaz id={id} />
          {answered && <span className="figure-detail">{ZWIERZETA[id].grupa}</span>}
        </div>
      ))}
    </div>
  );
}
