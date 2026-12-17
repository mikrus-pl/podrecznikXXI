import { memo, useId, useMemo } from "react";
import type { FigureProps } from "../../components/widgets/TaskFigure";
import { PALETY, preparat, type Preparat, type Obj } from "./mikroskop-tkanek-wspolne";
import { PoleMikroskopu } from "./PoleMikroskopu";

const probki = [
  ["nablonek-migawkowy", 40, "Nabłonek urzęsiony"],
  ["tluszczowa", 10, "Tkanka tłuszczowa"],
  ["krew", 40, "Krew"],
  ["kosc", 10, "Tkanka kostna"],
] as const;

const PreparatPodSzklem = memo(function PreparatPodSzklem({ typ, obj }: { typ: Preparat; obj: Obj }) {
  const uid = useId();
  const drawing = useMemo(() => preparat(typ, obj), [typ, obj]);
  return (
    <svg viewBox="0 0 540 540" aria-hidden="true">
      <PoleMikroskopu uid={uid} drawing={drawing} pal={PALETY.he} cx={270} cy={270}
        obj={obj} krew={typ === "krew"} blur={0} />
    </svg>
  );
});

export default function Preparaty({ answered }: FigureProps) {
  return (
    <div className="figure-panes tissues">
      {probki.map(([typ, obj, nazwa], index) => (
        <div key={typ}>
          <span>{index + 1} · {obj * 10}×</span>
          <PreparatPodSzklem typ={typ} obj={obj} />
          {answered && <span className="figure-detail">{nazwa}</span>}
        </div>
      ))}
    </div>
  );
}
