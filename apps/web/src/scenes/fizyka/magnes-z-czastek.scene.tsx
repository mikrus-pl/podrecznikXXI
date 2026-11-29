import { ParticleFigure } from "../../hero/ParticleFigure";
import { useScene, useSceneValue } from "../kit";

const FIGURES = ["magnes-stol", "magnes-przestrzen"];

/**
 * Pole magnesu sztabkowego: najpierw sama płaska warstwa linii (tyle pokazują kompasy i opiłki na stole),
 * potem linie we wszystkich kierunkach – pole wypełnia całą przestrzeń wokół magnesu.
 * Rysunek z cząstek (ten sam styl co scena otwarcia strony głównej) – do oglądania, nie do ustawiania.
 * Krok przewodnika wybiera ujęcie wartością `ksztalt`: `magnes-stol` | `magnes-przestrzen`.
 */
export default function MagnesZCzastek() {
  const k = String(useSceneValue("ksztalt", "magnes-stol"));
  const { motion } = useScene();
  return <ParticleFigure figures={FIGURES} current={k} still={motion === 0} label="Magnes sztabkowy i linie jego pola magnetycznego biegnące łukami od bieguna północnego do południowego" />;
}
