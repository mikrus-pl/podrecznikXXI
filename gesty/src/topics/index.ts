import type { Body } from '../playground/objects/shapes';

/** Tematy strony „Świat 3D”. Identyfikatory są te same co w katalogu portalu; model ładuje się dopiero przy otwarciu. */
export interface Topic { id: string; title: string; question: string; load: () => Promise<() => Body> }

export const TOPICS: Topic[] = [
  { id: 'atom', title: 'Atom', question: 'Co kryje się wewnątrz protonu?', load: async () => (await import('./atom/index')).atom },
  { id: 'komorka', title: 'Komórka', question: 'Gdzie w komórce pracuje maleńka turbina?', load: async () => (await import('./komorka/index')).cell },
  { id: 'uklad-sloneczny', title: 'Układ Słoneczny', question: 'Czy dałoby się żyć na innej planecie?', load: async () => (await import('./uklad-sloneczny/index')).solarSystem },
  { id: 'dna', title: 'DNA', question: 'Co łączy dwie nici DNA?', load: async () => (await import('./dna/index')).dna },
  { id: 'wulkan', title: 'Wulkan', question: 'Co można znaleźć w magmie pod wulkanem?', load: async () => (await import('./wulkan/index')).volcano },
  { id: 'mikroprocesor', title: 'Mikroprocesor', question: 'Jak mały jest przełącznik w sercu komputera?', load: async () => (await import('./mikroprocesor/index')).processor },
  { id: 'serce', title: 'Serce', question: 'Po co serce bije?', load: async () => (await import('./serce/index')).heart },
  { id: 'oko', title: 'Oko', question: 'Co robi światło, gdy wpada do oka?', load: async () => (await import('./oko/index')).eye },
];
