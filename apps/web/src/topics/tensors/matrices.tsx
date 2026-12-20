import { type Chapter, Lab, Aside, Term, Check, Lesson, MathTex, Refresh } from "../lesson";
import { Bills, Growth, Petals, SharedWork, Triangle } from "./matrices-labs";

import { Tripod } from "./Tripod";

const matrixPaper = {
  label: "OpenAI · The matrix multiplication exponent is nine fourths, s. 1–4",
  url: "https://github.com/openai/math/tree/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026",
};
export const matrices: Chapter = {
  id: "macierze",
  title: "Jak szybko można mnożyć macierze?",
  steps: [
    {
      id: "dwa-kina",
      title: "Dwa zamówienia, dwa kina",
      body: (
        <>
          <p>Ola chce kupić 2 bilety i 3 kawy. W kinie „Park” bilet kosztuje 5 zł, a kawa 2 zł. Razem ma do zapłacenia <strong>2 · 5 + 3 · 2 = 16 zł</strong>.</p>
          <p>Jan składa inne zamówienie. Drugie kino, „Port”, ma inny cennik. Jak wyliczyć za jednym razem koszt obu zamówień w obu kinach?</p>
          <Lab title="Wybierz kwotę w C i sprawdź, skąd pochodzi każdy składnik">
            <Bills />
          </Lab>
          <p>Tak właśnie mnoży się <Term definition="Prostokątna tabela liczb. Położenie każdej liczby określają numer wiersza i numer kolumny.">macierze</Term>. Wybierz <strong>wiersz</strong> z tabeli A i <strong>kolumnę</strong> z B. Pomnóż liczby parami, potem dodaj wyniki. Kolejność produktów musi się zgadzać, żeby nie pomnożyć liczby kaw przez cenę biletu.</p>
          <Check
            question="Trzy osoby, trzy produkty i trzy kina. Ile mnożeń wykonasz, licząc każdą kwotę osobno?"
            options={["9", "27", "6"]}
            correct={1}
            explanation="Każda z 3 osób ma 3 kwoty do sprawdzenia. To 9 pól, a w każdym mnożysz 3 pary liczb. Razem 9 · 3 = 27."
          />
        </>
      ),
    },
    {
      id: "wspolny-rachunek",
      title: "Czy dwa wyniki mogą dzielić się pracą?",
      body: (
        <>
          <p>Jan chce 3 bilety i 2 kawy. Ola chce 2 bilety i 3 kawy. Zauważasz coś, gdy złożysz te listy w jedną?</p>
          <p>Razem potrzebują po 5 sztuk każdego produktu. Mogą kupić <strong>5 identycznych par</strong>, po bilecie i kawie. W „Parku” każda para kosztuje 5 + 2 zł.</p>
          <Lab title="Znamy już liczbę par. Porównaj sposoby liczenia cen.">
            <SharedWork />
          </Lab>
          <p>W pierwotnym zamówieniu od wspólnej kwoty odejmij rachunek Oli. Zostanie rachunek Jana. Oszczędzamy jedno mnożenie kosztem jednego odejmowania. Na samą wycenę nadal potrzeba sześciu działań.</p>
          <Aside title="A gdy liczby nie pasują tak ładnie?">
            <p>Najprostszy wariant skrótu działa dzięki równym sumom. Volker Strassen znalazł sposób działający dla <strong>dowolnych</strong> dwóch macierzy 2 × 2. Potrzebuje 7 mnożeń zamiast 8, kosztem większej liczby dodawań i odejmowań.</p>
            <p>Podziel teraz macierz 4 × 4 na cztery kwadraty 2 × 2. Ten sam przepis działa na całych kwadratach. Każde z 7 mnożeń kwadratów wymaga znów 7 mnożeń liczb. Dostajesz 49 zamiast 64. Przy kolejnych podziałach przewaga rośnie, aż opłaca się nawet po doliczeniu dodawań.</p>
          </Aside>
          <p>Skoro da się wykorzystywać częściowe wyniki wielokrotnie, <strong>jak daleko można się posunąć?</strong></p>
        </>
      ),
      sources: [matrixPaper],
    },
    {
      id: "wykladnik-omega",
      title: "Co właściwie oznacza 2,25?",
      body: (
        <>
          <p>Niech bok każdej tabeli ma n pól. Wynik ma n wierszy po n pól, czyli <strong>n²</strong> liczb. Licząc osobno, w każdym polu mnożysz n par. To <strong>n³</strong> mnożeń.</p>
          <p>Podwój bok. Teraz pól jest 4 razy więcej, a mnożeń 8 razy więcej. Jak szybko rośnie coś pomiędzy?</p>
          <Lab title="Przesuń suwak o jeden krok, żeby podwoić bok">
            <Growth />
          </Lab>
          <p>Przy potędze 9/4, czyli 2,25, podwojenie boku zwiększa wartość około 4,76 razy. To <strong>tempo wzrostu</strong>. Słupek nie podaje liczby działań konkretnego programu.</p>
          <Aside title="Skąd wziąć ułamkową potęgę?">
            <MathTex block tex="n^{9/4} = n^{2 + 1/4} = n^2 \cdot \sqrt[4]{n}" />
            <p>Dla 16 pierwiastek czwartego stopnia wynosi 2, bo 2 · 2 · 2 · 2 = 16. Środkowy pasek pokazuje więc 256 · 2 = 512.</p>
          </Aside>
          <Refresh><Lesson to="/lekcja/pp2026-lo-1-matematyka-podstawowy/potegi-i-pierwiastki">Potęgi o wykładnikach ułamkowych</Lesson></Refresh>
          <p>Grecka litera <strong>ω</strong> (omega) oznacza granicę między wykładnikami, które wystarczą, a tymi, które są za małe. W październiku znano już górne ograniczenie. Dla każdego wykładnika większego od 2,25 da się zmieścić w takim tempie.</p>
          <p>Listopadowa praca OpenAI podaje brakującą połowę. <strong>W modelu arytmetycznym z pracy wykładnik mniejszy od 2,25 jest niemożliwy.</strong> Razem daje to <MathTex tex="\omega = \frac{9}{4}" hint="Wykładnik ω to granica (kres dolny) między tempami wzrostu osiągalnymi przez algorytmy mnożenia macierzy a tymi, które są niemożliwe dla dużych n." />.</p>
          <p className="tensor-caption">Wykładnik dla macierzy kwadratowych jest wymieniony w <a href="https://github.com/openai/math/blob/main/lean/docs/379.md">opisie formalizacji w Lean</a>. Podany w artykule osobny próg liczby mnożeń lub dzieleń dla każdego n nie jest objęty tą samą deklaracją.</p>
          <Aside title="Jakie zasady obowiązują w tym wyścigu?">
            <p>Wybierz wykładnik s. Pytamy, czy dla wszystkich dużych n wystarczy co najwyżej stała razy n<sup>s</sup> działań. Stała może zależeć od s, ale musi być wspólna dla wszystkich tych rozmiarów. Właśnie dlatego wynik dopuszcza ogromne koszty początkowe. Nie rozstrzyga też, czy wystarczy stała razy n<sup>2,25</sup> bez żadnego dodatkowego czynnika.</p>
            <p>Liczymy dodawanie, odejmowanie i mnożenie pojedynczych liczb. Wzory wynikowe muszą być identyczne algebraicznie z przepisem na iloczyn. Wynik obowiązuje nad każdym <Term definition="System liczb, w którym działają zwykłe reguły dodawania, odejmowania, mnożenia i dzielenia przez liczbę różną od zera. Przykładem są liczby wymierne.">ciałem</Term>. Dopuszczenie dzielenia w modelu pracy też nie zmienia wykładnika.</p>
          </Aside>
          <Check
            question="Program mnoży tabele 16 × 16 w rekordowo krótkim czasie. Czy sam pomiar podważa wynik o ω?"
            options={["Tak, rekord to dowód.", "Nie, trzeba wykazać lepsze tempo wzrostu."]}
            correct={1}
            explanation="Stoper mierzy czas na konkretnym urządzeniu. Żeby zejść poniżej ω, trzeba pokazać metodę z mniejszym wykładnikiem liczby działań dla wszystkich dostatecznie dużych tabel."
          />
        </>
      ),
      sources: [
        { label: "Amanov, van den Berg i Zuiddam · górna granica nad każdym ciałem", url: "https://arxiv.org/abs/2610.30054v1" },
        matrixPaper,
      ],
    },
    {
      id: "trojkat-mnozenia",
      title: "Gdzie w rachunku kryje się trójkąt?",
      body: (
        <>
          <p>Wróć do zamówienia Oli. Żeby policzyć jeden składnik rachunku, wybierasz trzy rzeczy. Osobę oznaczymy przez <strong>i</strong>, produkt przez <strong>j</strong>, kino przez <strong>k</strong>. W każdej parze pierwsza opcja ma numer 1, druga numer 2.</p>
          <p>Ilość w A zależy od osoby i produktu. Cena w B zależy od produktu i kina. Ich iloczyn trafia na rachunek C danej osoby w danym kinie.</p>
          <Lab title="Zmieniaj po jednym wyborze. Śledź adresy pól.">
            <Triangle />
          </Lab>
          <p>Zmień produkt. Zmienią się adresy w A i B, ale składnik sumy nadal trafia do tego samego pola C. <strong>Każda litera łączy dokładnie dwa adresy.</strong> Te trzy połączenia układają się w trójkąt.</p>
          <Aside title="Jak z tej instrukcji zrobić tensor?">
            <p>Wyobraź sobie tabelę o trzech osiach. Na pierwszej wypisz wszystkie adresy w A, na drugiej adresy w B, na trzeciej adresy w C. Wpisz 1, jeśli iloczyn obu wybranych liczb wchodzi do wybranego wyniku. W pozostałych miejscach wpisz 0.</p>
            <p>Jedynka wymaga trzech zgodności. Musi pasować osoba, produkt i kino. To właśnie trzy niezależne testy równości, po jednym na krawędź. Ich iloczyn daje <strong>tensor mnożenia macierzy</strong>.</p>
          </Aside>
          <Check
            question="Zmieniasz tylko kino. Który adres pozostaje bez zmian?"
            options={["A · liczba sztuk", "B · cena", "C · rachunek"]}
            correct={0}
            explanation="Adres w A zależy tylko od osoby i produktu. Numer kina k występuje w B i C."
          />
        </>
      ),
      sources: [matrixPaper],
    },
    {
      id: "granica-trojnogu",
      keywords: ["trójnóg", "8/3", "9/4"],
      title: "Dlaczego płaski trójkąt nie wystarczy?",
      body: (
        <>
          <p>W tabelach 2 × 2 każdy z trzech indeksów ma dwie możliwe wartości. Indeks osoby łączy A z C, produktu A z B, a kina B z C. Potrzebujemy więc trzech niezależnych bitów, po jednym dla każdej pary.</p>
          <p>Wspólny numer od 1 do r działa inaczej. Wybiera jedno z r mnożeń. W miejscu A i w miejscu B wskazuje, które kombinacje liczb pomnożyć. W C określa, do których wyników dodać iloczyn i z jakimi współczynnikami. To <strong>rozkład biliniowy</strong>. Przykład kombinacji to dwukrotność pierwszej liczby minus druga.</p>
          <p>Każde miejsce przetwarza swoją część. Skoro takie działania nie mogą zwiększyć ceny, koszt wspólnego numeru musi wystarczyć na wszystkie trzy połączenia. Zobacz, dlaczego tak wiele zależy od ceny jednego wspólnego bitu.</p>
          <Lab title="Skąd bierze się 8/3?"><Tripod /></Lab>
          <Refresh><Lesson to="/lekcja/pp2026-lo-2-matematyka-podstawowy/prawa-dzialan-na-logarytmach">Jak logarytm przenosi wykładnik przed nawias?</Lesson></Refresh>
        </>
      ),
      sources: [
        { label: "OpenAI · propozycja 8.1 i granica dla długiego ramienia, s. 30–33", url: matrixPaper.url.replace("/tree/", "/blob/") + "/paper.pdf" },
        { label: "OpenAI · profile i propagacja równości, §9–11 oraz pełny dowód", url: matrixPaper.url },
        { label: "Zakres formalizacji w Lean · rodzina 379", url: "https://github.com/openai/math/blob/main/lean/docs/379.md" },
      ],
    },
    {
      id: "sloneczniki",
      title: "Co ma do tego słonecznik?",
      body: (
        <>
          <p>Trzy zbiory tworzą <strong>słonecznik</strong>, jeśli każda para ma dokładnie tę samą część wspólną. To środek kwiatu. Reszta każdego zbioru jest osobnym płatkiem. Środek może być nawet pusty.</p>
          <Lab title="Każdy wiersz to zbiór. Zmień środkową literę ostatniego.">
            <Petals />
          </Lab>
          <p>Przeszkodą jest litera wspólna dla dwóch zbiorów, której brakuje w trzecim. Podobnie jak przy mnożeniu macierzy, takie zgodności można zapisać w tensorze.</p>
          <p>Ile różnych zbiorów po k elementów da się zebrać, unikając słonecznika? W pracy OpenAI granica ma postać <strong>B<sup>k</sup></strong>. Gdy ją przekroczysz, słonecznik jest nieunikniony. Najważniejsze, że ta sama liczba B wystarczy dla każdego k, jeśli z góry ustalimy liczbę płatków, co najmniej trzy.</p>
          <Aside title="Jak w dowodzie pomaga cena informacji?">
            <p>W szczególnym układzie z doświadczenia każda kolumna ma własny alfabet. Sprawdzamy, czy w każdej kolumnie litery są wszystkie równe albo wszystkie różne. Gdy w rodzinie nie ma słonecznika, taki test przejdą tylko trzy kopie tego samego wiersza.</p>
            <p>Jeśli mamy N wierszy, test pozwala więc wymusić zgodność jednego numeru z N możliwości. Cena tego powiązania rośnie jak log₂ N. Trudność tkwi w pokazaniu, że koszt testów rośnie najwyżej jak stała razy k, nawet przy wielkim alfabecie. Ograniczenie log₂ N przez stałą razy k daje właśnie granicę wykładniczą dla N.</p>
          </Aside>
          <Aside title="Gdzie jeszcze pojawia się pytanie o koszt?">
            <p>W każdym z poniższych problemów schemat jest ten sam: szukamy struktury powiązań, którą musi wytworzyć poprawny algorytm, i wyceniamy ją tak, by wykluczyć zbyt małe sieci obliczeń.</p>
            <p><strong>Obwody arytmetyczne.</strong> Ola i Jan wybierają po zadaniu, każde inne. Ola zna 2 sposoby na pierwsze i 3 na drugie. Jan zna odpowiednio 4 i 5. Gdy Ola bierze pierwsze zadanie, mają 2 · 5 możliwości. Po zamianie ról mają 3 · 4. Suma 2 · 5 + 3 · 4 to <strong>permanent</strong> tabeli z ich liczbami.</p>
            <p>Przy n osobach i n zadaniach też sumujemy po wszystkich przydziałach. Jak mała może być sieć działań licząca taki wzór? Liczba działań z czasem przerasta każdą ustaloną potęgę n. Wynik wyłącza ciała, w których 1 + 1 = 0.</p>
            <p><strong>Transformata Fouriera.</strong> Jak rozłożyć próbki dźwięku na składowe o różnych częstotliwościach? W modelu, gdzie jeden krok łączy dwie liczby w ważoną sumę, badacze wskazują granicę wzrostu kosztu bliską n razy pierwiastek z logarytmu n dla n próbek.</p>
            <p><strong>Mnożenie liczb całkowitych.</strong> Podobna granica pojawia się dla liczb o n bitach na modelu komputera zapisującego dane na taśmach. Tutaj dolne ograniczenie zależy od dodatkowej hipotezy o trudności rozwiązywania układów warunków logicznych, zwanej Weak ETH.</p>
          </Aside>
        </>
      ),
      sources: [
        { label: "OpenAI · An exponential bound for sunflowers, § 1", url: "https://github.com/openai/math/tree/main/preprints/An-exponential-bound-for-sunflowers-November-24-2026" },
        { label: "Wszystkie prace z serii 379", url: "https://github.com/openai/math/blob/main/CONTENTS.md#family-379" },
      ],
    },
  ],
};
