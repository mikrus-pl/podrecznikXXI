import { conclusion } from "./tensors/conclusion";
import { geometry } from "./tensors/geometry";
import { matrices } from "./tensors/matrices";
import { arithmetic, primes } from "./tensors/arithmetic";
import type { Topic } from "./lesson";
import { basics, spectrum } from "./tensors/basics";

export const topics: Topic[] = [
  {
    id: "geometria-tensorow",
    title: "Geometria tensorów",
    description: "Czy z zasad dzielenia się informacją można odzyskać odległość? Jak wykorzystać ją, żeby wyznaczyć granicę szybkości obliczeń? Od dwóch połączonych wskaźników przejdziemy do mnożenia macierzy i rozmieszczenia liczb pierwszych.",
    chapters: [basics, spectrum, geometry, matrices, arithmetic, primes, conclusion],
  },
];
