import { ParticleFigure } from "../../hero/ParticleFigure";
import { useScene, useSceneValue } from "../kit";

const FIGURES = ["atom-orbity", "atom-chmura", "atom-jadro"];

/**
 * Atom w trzech ujęciach: znany rysunek z torami elektronów, chmura elektronowa i samo jądro.
 * Rysunek z cząstek (ten sam styl co scena otwarcia strony głównej) – do oglądania, nie do ustawiania.
 * Krok przewodnika wybiera ujęcie wartością `ksztalt`: `atom-orbity` | `atom-chmura` | `atom-jadro`.
 */
export default function AtomZCzastek() {
  const k = String(useSceneValue("ksztalt", "atom-orbity"));
  const { motion } = useScene();
  return <ParticleFigure figures={FIGURES} current={k} still={motion === 0} label="Atom zbudowany z cząstek światła: jądro w środku, wokół niego elektrony" />;
}
