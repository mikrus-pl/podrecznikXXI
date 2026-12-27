import { introduction, illustration } from "./tensors/introduction";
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
    field: "Matematyka",
    description: "Tę samą drogę komety na niebie można opisać zupełnie różnymi liczbami. A co pozostaje takie samo, gdy zmieniamy sposób liczenia? Od jednej strzałki na mapie nieba do pytania o granice algorytmów.",
    introduction,
    illustration,
    chapters: [basics, spectrum, geometry, matrices, arithmetic, primes, conclusion],
  },
];
