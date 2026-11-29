import { ParticleFigure } from "../../hero/ParticleFigure";
import { useScene, useSceneValue } from "../kit";

const FIGURES = ["neuron", "neuron-dendryty", "neuron-akson"];

/**
 * Neuron w całości, a potem z podświetlonymi dendrytami albo aksonem (impulsy biegną we właściwą stronę).
 * Rysunek z cząstek (ten sam styl co scena otwarcia strony głównej) – do oglądania, nie do ustawiania.
 * Krok przewodnika wybiera ujęcie wartością `ksztalt`: `neuron` | `neuron-dendryty` | `neuron-akson`.
 */
export default function NeuronZCzastek() {
  const k = String(useSceneValue("ksztalt", "neuron"));
  const { motion } = useScene();
  return <ParticleFigure figures={FIGURES} current={k} still={motion === 0} label="Neuron: ciało komórki z rozgałęzionymi dendrytami i długim aksonem w osłonce" />;
}
