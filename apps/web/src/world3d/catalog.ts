export interface WorldTopic {
  id: string;
  title: string;
  question: string;
  levels: readonly [string, string] | readonly [string, string, string] | readonly [string, string, string, string];
  /** Co jest w środku, gdy temat ma miejsca do wyboru, a nie jedną drogę w głąb. */
  summary?: string;
}

/** Pierwszy poziom pokazuje cały obiekt. Każdy kolejny odsłania detal poprzedniego. */
export const worldTopics: WorldTopic[] = [
  {
    id: "atom",
    title: "Atom",
    question: "Z czego jest zrobiony świat?",
    levels: ["Atom węgla", "Jądro z protonami i neutronami", "Kwarki i gluony wewnątrz protonu"],
  },
  {
    id: "komorka",
    title: "Komórka",
    question: "Skąd Twoje ciało ma siłę?",
    levels: ["Komórka zwierzęca", "Mitochondrium", "Fałd wewnętrznej błony", "Syntaza ATP"],
  },
  {
    id: "uklad-sloneczny",
    title: "Układ Słoneczny",
    question: "Czy dałoby się żyć na innej planecie?",
    summary: "Słońce i 8 planet",
    levels: ["Układ Słoneczny", "Saturn i jego księżyce", "Pierścienie Saturna", "Pojedyncza bryła lodu"],
  },
  {
    id: "dna",
    title: "DNA",
    question: "Skąd ciało wie, jak ma wyglądać?",
    levels: ["Podwójna helisa", "Nukleotydy obu nici", "Para zasad – guanina i cytozyna"],
  },
  {
    id: "wulkan",
    title: "Wulkan",
    question: "Dlaczego wulkan wybucha?",
    levels: ["Wulkan w przekroju", "Komora magmowa", "Kryształ oliwinu w magmie"],
  },
  {
    id: "mikroprocesor",
    title: "Mikroprocesor",
    question: "Jak komputer liczy 2 + 2?",
    levels: ["Mikroprocesor", "Pojedynczy rdzeń", "Bramka logiczna", "Tranzystor"],
  },
  {
    id: "serce",
    title: "Serce",
    question: "Po co serce bije?",
    levels: ["Bijące serce", "Serce w przekroju", "Zastawka z bliska"],
  },
  {
    id: "oko",
    title: "Oko",
    question: "Jak to się dzieje, że widzisz?",
    levels: ["Oko w przekroju", "Siatkówka z pręcikami i czopkami", "Pojedynczy pręcik", "Rodopsyna, która łapie światło"],
  },
];
