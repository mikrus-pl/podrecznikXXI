import { useState } from "react";
import { Lab, Lead, type Reading } from "../lesson";
import {
  Echoes,
  PointOfView,
  Geometry,
  NearOne,
  Perspective,
  Problem,
  Sky,
  Valuation,
  openingLine,
  question,
} from "./Origins";
import { ParticleDiagram } from "./ParticleDiagram";
import type { Strand } from "./particles";

const links: readonly Strand[] = [
  {
    points: [
      [79, 366],
      [280, 56],
    ],
    color: "mint",
  },
  {
    points: [
      [280, 56],
      [481, 366],
    ],
    color: "rose",
    reverse: true,
  },
  {
    points: [
      [481, 366],
      [79, 366],
    ],
    color: "gold",
  },
];
const choices = [
  {
    name: "Gwiazda",
    detail: "W widmie i w wyniku musi wystąpić ta sama gwiazda. W tabeli filtrów nie ma numeru gwiazdy.",
  },
  {
    name: "Filtr",
    detail:
      "W opisie filtra i w wyniku musi wystąpić ten sam filtr. Widmo gwiazdy przed filtrem pozostaje bez zmian.",
  },
  {
    name: "Pasmo",
    detail:
      "Ilość czerwonego światła mnożymy przez ułamek podany dla czerwieni. W wyniku sumujemy wkład wszystkich pasm, dlatego nie trzeba w nim już podawać pasma.",
  },
];
function SkyTriangle({ cover = false }: { cover?: boolean }) {
  const [selected, select] = useState(2);
  return (
    <div className="sky-figure">
      <ParticleDiagram
        width={560}
        height={445}
        strands={links}
        large
        signal={selected}
        focus={cover ? undefined : links[selected]!.color}
        label={
          cover
            ? "Trzy strumienie cząstek tworzą boki trójkąta."
            : "Wierzchołkami trójkąta są widma, filtry i wyniki."
        }
        className="sky-map"
      >
        {!cover && (
          <>
            <text x="280" y="28" className={selected !== 2 ? "sky-selected" : ""}>
              Wyniki
            </text>
            <text x="79" y="426" className={selected !== 1 ? "sky-selected" : ""}>
              Widma
            </text>
            <text x="481" y="426" className={selected !== 0 ? "sky-selected" : ""}>
              Filtry
            </text>
            <path
              d={["M 79 366 L 280 56", "M 280 56 L 481 366", "M 481 366 L 79 366"][selected]}
              className="sky-edge"
            />
            <text x="280" y="286" className="sky-selected">
              {choices[selected]!.name}
            </text>
          </>
        )}
      </ParticleDiagram>
      {!cover && (
        <>
          <div role="group" aria-label="Co ma się zgadzać w dwóch tabelach?" className="sky-choices">
            {choices.map(({ name }, i) => (
              <button type="button" key={name} aria-pressed={selected === i} onClick={() => select(i)}>
                {name}
              </button>
            ))}
          </div>
          <output aria-live="polite">{choices[selected]!.detail}</output>
        </>
      )}
    </div>
  );
}

export const illustration = <SkyTriangle cover />;

export const introduction: Reading = {
  title: question,
  body: (
    <>
      <Lead>
        <p>{openingLine}</p>
      </Lead>
      <PointOfView />
      <Sky />
      <Problem />
      <h2>Trzy tabele, trzy odcinki</h2>
      <Geometry />
      <Lab title="Które dwie tabele łączy ten wybór?">
        <SkyTriangle />
      </Lab>
      <h2>Czy 1025 może być bliżej jedynki niż 2?</h2>
      <Perspective />
      <Lab title="Te same liczby, inna kolejność">
        <p>
          Pod każdą liczbą jest jej odległość od 1. Miejsca w szeregu pokazują kolejność od najbliższej do
          najdalszej.
        </p>
        <NearOne />
      </Lab>
      <p>
        Różnica między 1025 i 1 wynosi 1024. Możemy ją podzielić przez dwa bez reszty dziesięć razy z rzędu. Dlatego
        nowa odległość wynosi 1/1024. Tę miarę nazywamy <strong>odległością 2-adyczną</strong>. Wrócimy do niej w
        piątym rozdziale.
      </p>
      <p>
        Zależało nam na podzielności, więc tak wybraliśmy odległość, żeby dało się z niej odczytać liczbę wspólnych
        reszt. W zadaniu z teleskopem też możemy wybrać, co odległość ma mierzyć. Tym razem interesuje nas, ile
        trzeba informacji, żeby w dwóch tabelach wskazać to samo pasmo.
      </p>
      <h2>Gdy długość staje się argumentem w dowodzie</h2>
      <Valuation />
      <p>
        Naszym celem jest granica tempa wzrostu. Gdy tabele stają się coraz większe, jak szybko musi rosnąć liczba
        działań potrzebnych do uzyskania dokładnego wyniku? Szybszy procesor skróci czas oczekiwania, a samo pytanie
        pozostanie takie samo. Przejście od opisanej tu klasy algorytmów do szerszego modelu obliczeń wymaga
        osobnego uzasadnienia.
      </p>
      <p className="bits-source">
        Punktem wyjścia są dwie prace OpenAI z listopada 2026 roku. To preprinty, czyli udostępnione przez autorów
        wersje prac naukowych. W rozdziale o macierzach zobaczymy też, dlaczego sama geometria płaskiego trójkąta
        daje zbyt słabe ograniczenie. Oddzielimy to, co daje się wyprowadzić na kartce, od twierdzeń, które
        przyjmujemy z tych prac.
      </p>
      <Echoes />
      <p>
        Wróćmy do obserwatorium. Można wyrzucić z opisu gwiazdy, instrumenty, jednostki i wszystkie konkretne
        wartości pomiarów. Zostanie jeden wymóg, który łatwo przeoczyć. Jeśli po jednej stronie wybraliśmy czerwień,
        po drugiej musimy wiedzieć, że to właśnie czerwień.
      </p>
    </>
  ),
  sources: [
    {
      label: "Quanta Magazine · wektory, tensory i opis grawitacji",
      url: "https://www.quantamagazine.org/the-geometric-tool-that-solved-einsteins-relativity-problem-20240812/",
    },
    {
      label: "Europejska Agencja Kosmiczna · obserwacje misji Gaia",
      url: "https://www.esa.int/missions/about-us/directorates/science/gaia",
    },
    {
      label: "Gaia Collaboration · jak odtworzyć jasność obiektu w wybranym paśmie",
      url: "https://arxiv.org/abs/2206.06215",
    },
    { label: "Vaswani i in. · Attention Is All You Need, sekcja 3.2.1", url: "https://arxiv.org/abs/1706.03762" },

    {
      label: "Volker Strassen · Gaussian elimination is not optimal (1969)",
      url: "https://doi.org/10.1007/BF02165411",
    },
    {
      label: "University of Michigan · odległości p-adyczne",
      url: "https://websites.umich.edu/~lagarias/575chomework/p-adic-chap5.pdf#page=7",
    },
    {
      label: "Space Telescope Science Institute · sygnał z widma i czułości instrumentu",
      url: "https://www.stsci.edu/files/live/sites/www/files/home/hst/documentation/_documents/stis/stis_ihb_cycle28.pdf#page=117",
    },
    {
      label: "OpenAI · konstrukcja wycen geometrycznych, twierdzenie 1.1",
      url: "https://github.com/openai/math/tree/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026",
    },
    {
      label: "OpenAI · wykładnik mnożenia macierzy",
      url: "https://github.com/openai/math/tree/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026",
    },
    {
      label: "Clay Mathematics Institute · hipoteza Riemanna",
      url: "https://www.claymath.org/millennium/riemann-hypothesis/",
    },
    {
      label: "University of Maryland · interferencja fotonów",
      url: "https://lecdem.physics.umd.edu/p/p2/1307-p2-11.html",
    },
  ],
};
