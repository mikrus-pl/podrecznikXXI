/** Treść manifestu projektu – wspólne źródło dla strony głównej i podstrony „Manifest”. */
export interface ManifestSection {
  id: string;
  heading: string;
  paragraphs: string[];
}

export const MANIFEST = {
  eyebrow: "Manifest projektu",
  pullQuote: "Jeśli ten projekt pomoże choć jednemu dziecku powiedzieć: „o, wreszcie rozumiem!” – to spełnił swoje zadanie.",
  note: "Darmowy, bez logowania, budowany od przedmiotów ścisłych i otwarty na recenzje nauczycieli.",
  sections: [
    {
      id: "po-co",
      heading: "Po co to powstało",
      paragraphs: [
        "Mówi się dziś dużo o tym, że sztuczna inteligencja zmieni edukację – to, jak się uczymy, czego się uczymy i po co w ogóle się uczymy. Pracuję z AI na co dzień w bardzo różnych zastosowaniach i nie mam co do tego żadnych wątpliwości: ta zmiana już trwa.",
        "Pamiętam jednak coś znacznie starszego niż algorytmy. Od dziecka, kiedy naprawdę chciałem coś zrozumieć, zderzałem się ze ścianą. Nauczyciel czasem nie miał czasu, a czasem nie potrafił wytłumaczyć zagadnienia w inny sposób. Papierowy podręcznik rzadko pomagał tam, gdzie do głębokiego zrozumienia potrzeba było ruchu, przestrzeni, zobaczenia na własne oczy, co właściwie się dzieje – gdy dzieli się ułamek, rozchodzi się fala albo ożywa wnętrze komórki.",
        "Potem przyszedł internet i YouTube. Magiczny czas dla ciekawych świata, bo teoretycznie wszystko można już znaleźć. Teoretycznie. W praktyce ta wiedza jest rozproszona, nie przystaje do polskich programów nauczania, a najlepsza jej część istnieje wyłącznie po angielsku. Nie przekonuje mnie odpowiedź „no to powinni znać angielski”. Tak, warto go znać, bo to dziś wspólny język świata. Ale ludzie – a więc i dzieci – są różni. Mają różne talenty, różne trudności i własne tempo. Jeśli możemy dać wszystkim narzędzia, które naprawdę im pomogą, po prostu powinniśmy to zrobić.",
        "Nie każdy ma dziś dostęp do dobrych narzędzi AI. Nie każdego stać na świetne, ale płatne platformy do nauki.",
      ],
    },
    {
      id: "co-znajdziesz",
      heading: "Co tutaj znajdziesz",
      paragraphs: [
        "Dokładam więc swoją cegiełkę. Oddaję w ręce uczniów, rodziców i nauczycieli otwarty, interaktywny podręcznik na miarę XXI wieku – całkowicie za darmo, bez zakładania konta i bez logowania. Zbudowany w zgodzie z polską podstawą programową, tak aby mógł być realnym wsparciem w codziennej nauce i rozumieniu, a nie tylko ciekawostką obok szkoły.",
        "Zaczynam tam, gdzie mur jest dla większości uczniów najwyższy – od przedmiotów ścisłych i przyrodniczych: matematyki, fizyki, chemii i biologii. Z czasem będą pojawiać się kolejne przedmioty, wszędzie tam, gdzie wiedzę da się poprowadzić jasno, rzetelnie i obiektywnie.",
      ],
    },
    {
      id: "czym-nie-jest",
      heading: "Czym ten portal nie jest",
      paragraphs: [
        "To miejsce nie zastąpi papierowych książek, pracy ludzi wkładanej w ich przygotowanie, dodatkowych zadań ani obecności nauczyciela. Tak samo jak papierowa strona nie zastąpi modelu, który można poruszyć, przekroić i sprawdzić w działaniu. Te dwa światy nie konkurują ze sobą – uzupełniają się.",
        "Istnieje też rządowa platforma z materiałami edukacyjnymi. Szczerze mówiąc, dokładnie taka jakość i przejrzystość powinny być właśnie tam. Każdy jednak, kto próbował z niej korzystać w codziennej nauce, wie, że jakość materiałów jest bardzo nierówna, a nawigacja nie prowadzi ucznia po ścieżce jego nauki w szkole. Zamiast to ignorować, dobre materiały stamtąd będę tu z czasem linkować jako wartościowe uzupełnienie.",
      ],
    },
  ] satisfies ManifestSection[],
  /** Podpis pod manifestem: portal ma autora, który sam czyta i poprawia lekcje (zdjęcie: `public/autor.jpg`). */
  author: {
    eyebrow: "Człowiek za projektem",
    heading: "To nie jest anonimowy portal",
    text: "Podpisuję się pod nim własnym nazwiskiem. Sam przechodzę lekcja po lekcji i krok po kroku staram się podnosić zrozumiałość i przystępność tematów.",
    name: "Michał S. Wasążnik",
    role: "autor projektu",
    photo: "/autor.jpg",
    links: [
      { id: "linkedin" as const, label: "LinkedIn", href: "https://www.linkedin.com/in/michalwasaznik/" },
      { id: "facebook" as const, label: "Facebook", href: "https://www.facebook.com/profile.php?id=1658412788" },
    ],
  },
  closingHeading: "Jedyna miara sukcesu",
  closingLead: "Jeśli ten projekt pomoże choć jednemu dziecku powiedzieć:",
  closingQuote: "„o, wreszcie rozumiem!”",
  closingTail: "– to spełnił swoje zadanie.",
} as const;
