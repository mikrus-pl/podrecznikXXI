import { ParticleFigure } from "../../hero/ParticleFigure";
import { useScene, useSceneValue } from "../kit";

const FIGURES = ["dna", "dna-drabina"];

/**
 * DNA: podwójna helisa, która rozkręca się w drabinę (tę samą, którą uczeń zobaczy w kolejnym modelu).
 * Rysunek z cząstek (ten sam styl co scena otwarcia strony głównej) – do oglądania, nie do ustawiania.
 * Krok przewodnika wybiera ujęcie wartością `ksztalt`: `dna` | `dna-drabina`.
 */
export default function DnaZCzastek() {
  const k = String(useSceneValue("ksztalt", "dna"));
  const { motion } = useScene();
  return <ParticleFigure figures={FIGURES} current={k} still={motion === 0} label="Cząsteczka DNA: dwie nici skręcone w podwójną helisę, połączone szczeblami" />;
}
