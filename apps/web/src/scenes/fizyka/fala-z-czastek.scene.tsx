import { ParticleFigure } from "../../hero/ParticleFigure";
import { useScene, useSceneValue } from "../kit";

const FIGURES = ["fala-e", "fala-b", "fala-eb"];

/**
 * Fala elektromagnetyczna: najpierw samo pole elektryczne, potem magnetyczne, na końcu oba razem.
 * Rysunek z cząstek (ten sam styl co scena otwarcia strony głównej) – do oglądania, nie do ustawiania.
 * Krok przewodnika wybiera ujęcie wartością `ksztalt`: `fala-e` | `fala-b` | `fala-eb`.
 */
export default function FalaZCzastek() {
  const k = String(useSceneValue("ksztalt", "fala-e"));
  const { motion } = useScene();
  return <ParticleFigure figures={FIGURES} current={k} still={motion === 0} label="Fala elektromagnetyczna: dwie prostopadłe wstęgi pola elektrycznego i magnetycznego wzdłuż wspólnej osi" />;
}
