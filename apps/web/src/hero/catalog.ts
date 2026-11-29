/**
 * Rysunki sceny otwarcia – same podpisy (lekkie, potrzebne od razu do pierwszego widoku).
 * Kształty i ich ruch są w `forms.ts`, który ładuje się razem z silnikiem dopiero na stronie głównej.
 * Kolejność = kolejność w scenie; każdy rysunek prowadzi do lekcji, z której pochodzi.
 */
export interface HeroFigure {
  id: string;
  title: string;
  note: string;
  subjectId: string;
  subject: string;
  grade: string;
  href: string;
}

export const HERO_FIGURES: HeroFigure[] = [
  { id: "atom", title: "Atom", note: "jądro i chmura elektronów", subjectId: "chemia", subject: "chemia", grade: "klasa VII", href: "/lekcja/pp2026-sp-7-chemia/budowa-atomu-i-czastki" },
  { id: "dna", title: "DNA", note: "podwójna helisa – instrukcja życia", subjectId: "biologia", subject: "biologia", grade: "klasa VIII", href: "/lekcja/pp2026-sp-8-biologia/dna-instrukcja-zycia" },
  { id: "ulamek", title: "Ułamek 3/4", note: "trzy z czterech równych części", subjectId: "matematyka", subject: "matematyka", grade: "klasa IV", href: "/lekcja/pp2026-sp-4-matematyka/ulamek-jako-czesc-calosci" },
  { id: "fala", title: "Fala elektromagnetyczna", note: "pole elektryczne i magnetyczne drgają razem", subjectId: "fizyka", subject: "fizyka", grade: "klasa VII", href: "/lekcja/pp2026-sp-7-fizyka/pole-elektromagnetyczne" },
  { id: "neuron", title: "Neuron", note: "impuls biegnie wzdłuż aksonu", subjectId: "biologia", subject: "biologia", grade: "klasa VII", href: "/lekcja/pp2026-sp-7-biologia/tkanka-nerwowa" },
  { id: "ostroslup", title: "Ostrosłup", note: "jedna trzecia graniastosłupa", subjectId: "matematyka", subject: "matematyka", grade: "klasa VIII", href: "/lekcja/pp2026-sp-8-matematyka/objetosc-ostroslupow-skad-jedna-trzecia" },
  { id: "magnes", title: "Pole magnetyczne", note: "linie pola biegną od bieguna N do S", subjectId: "fizyka", subject: "fizyka", grade: "klasa VII", href: "/lekcja/pp2026-sp-7-fizyka/magnes-kompas-prad" },
];
