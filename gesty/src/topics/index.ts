import type { Body } from '../playground/objects/shapes';

/** Tematy strony „Świat 3D”. Identyfikatory są te same co w katalogu portalu; model ładuje się dopiero przy otwarciu. */
export interface Topic { id: string; title: string; question: string; load: () => Promise<() => Body> }

export const TOPICS: Topic[] = [
  { id: 'atom', title: 'Atom', question: 'Z czego jest zrobiony świat?', load: async () => (await import('./atom/index')).atom },
  { id: 'komorka', title: 'Komórka', question: 'Skąd Twoje ciało ma siłę?', load: async () => (await import('./komorka/index')).cell },
  { id: 'uklad-sloneczny', title: 'Układ Słoneczny', question: 'Czy dałoby się żyć na innej planecie?', load: async () => (await import('./uklad-sloneczny/index')).solarSystem },
  { id: 'dna', title: 'DNA', question: 'Skąd ciało wie, jak ma wyglądać?', load: async () => (await import('./dna/index')).dna },
  { id: 'wulkan', title: 'Wulkan', question: 'Dlaczego wulkan wybucha?', load: async () => (await import('./wulkan/index')).volcano },
  { id: 'mikroprocesor', title: 'Mikroprocesor', question: 'Jak komputer liczy 2 + 2?', load: async () => (await import('./mikroprocesor/index')).processor },
  { id: 'serce', title: 'Serce', question: 'Po co serce bije?', load: async () => (await import('./serce/index')).heart },
  { id: 'oko', title: 'Oko', question: 'Jak to się dzieje, że widzisz?', load: async () => (await import('./oko/index')).eye },
];
