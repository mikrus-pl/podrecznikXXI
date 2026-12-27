import { type Chapter, Aside, Check, Formula, Lab, Lead, Lesson, MathTex, Refresh, Takeaway, Term } from "../lesson";
import { Observations, Growth, Petals, WorkComparison, Strassen, Triangle } from "./matrices-labs";
import { Tripod } from "./Tripod";

const matrixPaper = {
  label: "OpenAI · The matrix multiplication exponent is nine fourths, s. 1–4",
  url: "https://github.com/openai/math/tree/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026",
};

export const matrices: Chapter = {
  opening: "W obserwatorium pojawiły się trzy tabele, w geometrii trzy punkty. Teraz ustalimy, co musi zachować każdy poprawny sposób mnożenia tych tabel, nawet jeśli poszczególne działania przestają przypominać obliczanie jasności.",
  id: "macierze",
  title: "Jak szybko można mnożyć macierze?",
  steps: [
    {
      id: "dwa-kina",
      title: "Dlaczego mnożymy wiersz przez kolumnę?",
      body: (
        <>
          <Lead><p>Chcemy przewidzieć, ile światła od dwóch gwiazd przepuszczą dwa filtry. Mamy po cztery liczby w każdej z dwóch tabel. Gdybyśmy po prostu pomnożyli liczby leżące w tych samych miejscach, także dostalibyśmy cztery wyniki. Co byśmy zgubili?</p></Lead>
          <p>Wiersz tabeli A to widmo jednej gwiazdy. W tabeli B ten sam numer wiersza oznacza już coś innego, bo każdy wiersz opisuje jedno pasmo. To <strong>kolumna A i wiersz B</strong> muszą wskazać tę samą barwę.</p>
          <p>Użyjemy prostych danych przykładowych. Od G1 dociera 20 jednostek błękitu i 30 czerwieni. W A zapisujemy liczbę dziesiątek, czyli 2 i 3. W B podajemy, ile z każdych dziesięciu jednostek filtr przepuszcza. Dla F1 to 5 w błękicie i 2 w czerwieni.</p>
          <p>Dwie dziesiątki po 5 dają 10 jednostek błękitu. Trzy dziesiątki po 2 dają 6 czerwieni. Otrzymujemy 16. Takie jednostki pozwalają od razu mnożyć liczby wpisane do tabel. Gdybyśmy wzięli tylko lewe górne pola, mielibyśmy sam błękit.</p>
          <Lab title="Wybierz wynik w C i prześledź oba składniki sygnału"><Observations /></Lab>
          <p>Wybór gwiazdy ustala wiersz w A. Wybór filtra ustala kolumnę w B. Przechodzimy po wszystkich pasmach, mnożąc odpowiadające sobie liczby i dodając iloczyny. Tak powstaje jedno pole <Term definition="Prostokątna tabela liczb. W naszym wyniku wiersze odpowiadają gwiazdom, a kolumny filtrom.">macierzy</Term> C.</p>
          <Takeaway title="Skąd trzecia potęga?"><p>Przy n gwiazdach i n filtrach jest n² wyników. Gdy do każdego z osobna bierzemy n pasm, otrzymujemy n³ mnożeń. Policzyliśmy pracę tej jednej metody. Dopiero teraz możemy sprawdzić, czy inna wykona jej mniej.</p></Takeaway>
        </>
      ),
      questions: <>
        <Check
          question="Trzy gwiazdy, trzy pasma i trzy filtry. Ile mnożeń wykonamy, obliczając każdy wynik osobno?"
          options={["9", "27", "6"]}
          correct={1}
          explanation="Mamy 3 × 3 = 9 wyników i trzy mnożenia na każdy z nich. Daje to 27 mnożeń."
        />
      </>,
    },
    {
      id: "wspolny-rachunek",
      keywords: ["Strassen", "Winograd", "siedem mnożeń"],
      title: "Jak jeden iloczyn może się przydać przy dwóch filtrach?",
      body: (
        <>
          <Lead><p>Czy zmiana jednego filtra może wpłynąć na ilość światła przechodzącego przez drugi? W naszym doświadczeniu każdy filtr pracuje osobno. A jednak w metodzie Strassena po zmianie F2 zmienią się aż trzy iloczyny użyte do obliczenia sygnału dla F1. Dlaczego wynik dla F1 pozostanie taki sam?</p></Lead>
          <p>Zacznijmy od G1 i F2. W błękicie mamy dwie dziesiątki jednostek światła, w czerwieni trzy. F2 przepuszcza odpowiednio 4 i 3 jednostki z dziesięciu. W zwykłym rachunku sygnał to 2 · 4 + 3 · 3 = 17.</p>
          <p>Policzmy najpierw obie barwy tak, jakby filtr przepuszczał po 3 z każdych dziesięciu jednostek. Dostajemy (2 + 3) · 3 = 15. Dla błękitu pominęliśmy po jednej jednostce na każdą dziesiątkę. Poprawka wynosi 2 · (4 − 3) = 2. Razem znów 17.</p>
          <p>Nadal wykonaliśmy dwa mnożenia. Różnicę widać dopiero po przejściu do drugiego filtra. Iloczyn (2 + 3) · 3, oznaczony na liście numerem 5, wchodzi tam ze znakiem minus. Pozostałe składniki są tak dobrane, by wpływ F2 na wynik dla F1 dokładnie się zniósł.</p>
          <Lab title="Przełącz z G1 · F2 na G1 · F1 i zmień przepuszczalność F2"><Strassen /></Lab>
          <p>Dla wyniku G1 · F2 nazwijmy ilości światła w obu pasmach a i b, a przepuszczalności f i h. Trzeci iloczyn na liście to poprawka a(f − h). Piąty to (a + b)h. Po rozwinięciu nawiasów widzimy, dlaczego sposób działa nawet wtedy, gdy przepuszczalności są zupełnie inne.</p>
          <MathTex block tex="a(f-h)+(a+b)h=af-ah+ah+bh=af+bh" />
          <p>Składniki −ah i +ah się znoszą. Po podobnym sprawdzeniu pozostałych trzech pól okazuje się, że wystarcza ta sama lista siedmiu iloczynów. Jest to własność wzorów, więc nie wymaga przypadkowej równości dwóch liczb w naszych danych.</p>
          <h2>Kiedy oszczędność jednego mnożenia ma znaczenie?</h2>
          <p>W przedstawionym przepisie przygotowanie nawiasów wymaga dziesięciu dodawań lub odejmowań. Złożenie wyników z siedmiu iloczynów wymaga jeszcze ośmiu. Dla macierzy 2 × 2 to łącznie 7 + 18 = 25 działań. Zwykła metoda wymaga 8 + 4 = 12. Przy tym rozmiarze wygrywa zwykła metoda.</p>
          <p>Podzielmy teraz każdą dużą macierz na cztery kwadratowe bloki. We wzorach po lewej stronie każdego mnożenia stoją tylko dane z A, a po prawej tylko z B. Kolejności czynników nigdzie nie zamieniamy. Dlatego te same nawiasy działają także dla bloków, chociaż przy mnożeniu macierzy kolejność na ogół ma znaczenie.</p>
          <p>W tabeli 4 × 4 wystarczy siedem mnożeń bloków 2 × 2. Każde rozbijamy znowu na siedem mnożeń liczb. Razem jest ich 49. Z dodawaniem jest inaczej. Suma dwóch bloków 2 × 2 wymaga tylko czterech dodawań, po jednym na pole. Stąd na pierwszym poziomie 18 · 4 = 72 działania, a wewnątrz bloków 7 · 18. Razem 198.</p>
          <Lab title="Policz wszystkie działania. Porównaj boki 512 i 1024"><WorkComparison /></Lab>
          <p>Liczymy każde działanie na dwóch liczbach jako jedną operację. Dla obu metod stosujemy ten sam sposób liczenia. Podział Strassena powtarzamy aż do pojedynczych liczb. W rzeczywistym programie można wcześniej przejść na zwykłą metodę. Czas zależy też od przenoszenia danych w pamięci.</p>
          <h2>Co w takim razie udowodnił Winograd?</h2>
          <p>Postawmy węższe pytanie. Wolno nam za darmo dodawać, odejmować i mnożyć przez stałe. Liczymy tylko iloczyny wyrażenia z A i wyrażenia z B. Z nich składamy odpowiedzi. Minimalną liczbę takich iloczynów nazywamy <strong>rangą tensora mnożenia</strong>.</p>
          <p>W 1971 roku Shmuel Winograd wykazał, że dla dowolnych macierzy 2 × 2 sześć takich mnożeń nie wystarczy. To osobny dowód. Lista Strassena pozwalała wyłącznie stwierdzić, że siedem wystarcza.</p>
          <Takeaway title="Trzy różne pytania"><p>Siedem to minimum mnożeń w opisanej klasie przepisów dla 2 × 2. Liczba wszystkich działań rozstrzyga inne porównanie. Jeszcze innym pytaniem jest to, jak szybko rośnie ilość pracy w miarę powiększania tabel.</p></Takeaway>
        </>
      ),
      sources: [
        matrixPaper,
        { label: "MIT · metoda Strassena", url: "https://math.mit.edu/~djk/18.310/Lecture-Notes/Matrix_Multiplication.html" },
        { label: "Shmuel Winograd · dlaczego dla tabel 2 × 2 potrzeba siedmiu mnożeń", url: "https://research.ibm.com/publications/on-multiplication-of-2-2-matrices" },
      ],
    },
    {
      id: "wykladnik-omega",
      title: "Co rośnie szybciej od liczby wyników?",
      body: (
        <>
          <Lead><p>W poprzednim porównaniu zwycięzca zależał od rozmiaru tabel. Jeśli chcemy mówić o granicy obowiązującej dla wszystkich wielkich macierzy, potrzebujemy sposobu opisywania tempa wzrostu.</p></Lead>
          <p>Niech każda tabela ma bok długości <strong>n</strong> (czyli n wierszy i n kolumn). Tabela wynikowa C ma <strong>n²</strong> pól. W szkolnym sposobie każde z n² pól wymaga n mnożeń, co daje razem <strong>n³</strong> mnożeń. Gdy podwoimy bok tabeli, liczba pól wyniku rośnie 2² = <strong>4 razy</strong>, a liczba szkolnych mnożeń 2³ = <strong>8 razy</strong>.</p>
          <p>Przy pełnym podziale Strassena podwojenie boku mnoży liczbę mnożeń przez 7. Szukamy potęgi <MathTex tex="n^s" />, która przy zmianie n na 2n rośnie siedmiokrotnie. Ponieważ <MathTex tex="(2n)^s=2^s n^s" />, potrzebujemy <MathTex tex="2^s=7" />. Stąd <MathTex tex="s=\log_2 7\approx 2{,}807" />.</p>
          <p>Co z dodawaniem? Przy każdym kolejnym podziale mamy siedem razy więcej podproblemów, ale każdy blok zawiera cztery razy mniej pól. Liczba dodawań na poziom rośnie więc w stosunku 7 do 4. Licząc od ostatniego poziomu wstecz, dostajemy coraz mniejsze porcje, każdą równą 4/7 poprzedniej. Ich suma nie przekroczy 7/3 ostatniej porcji. Dodawania zmieniają stały mnożnik, lecz nie podnoszą wykładnika.</p>
          <p>Przejdźmy od samej liczby mnożeń do <strong>liczby działań arytmetycznych</strong>. Wliczymy teraz także dodawania i odejmowania. Pytamy, czy dla wszystkich dostatecznie dużych tabel można zmieścić się w granicy <MathTex tex="C \cdot n^s" /> działań. Liczba C może być duża, ale nie może rosnąć wraz z n.</p>
          <p>Jeśli wystarczy pewna potęga, wystarczy też każda większa. Dolną granicę wykładników, które wystarczają, oznaczamy <strong>ω</strong> i czytamy „omega”. Możemy zbliżać się do granicy, nawet jeśli żaden przepis nie osiąga jej dokładnie.</p>
          <p>Dla n ≥ 2 każdy z n² wyników jest innym wyrażeniem złożonym z danych wejściowych. Jedno działanie na dwóch liczbach daje tylko jedną liczbę. Potrzeba więc co najmniej n² działań, czyli ω ≥ 2. Pozostaje pytanie, ile dodatkowej pracy trzeba wykonać, zanim powstaną te wyniki.</p>
          <p>Na wykresie pojawia się też potęga 9/4. Skąd wybór tej liczby? Autorzy omawianych preprintów wskazują ją jako granicę dla mnożenia kwadratowych macierzy. Najpierw zobaczmy, co taki wykładnik znaczy. Potem przyjrzymy się ich argumentowi.</p>
          <Lab title="Podwajaj bok tabeli i porównuj tempa wzrostu">
            <Growth />
          </Lab>
          <p>Na wykresie porównujemy same potęgi. Dla <strong>9/4 = 2,25</strong> podwojenie boku mnoży wartość potęgi przez <MathTex tex="2^{9/4} \approx 4{,}76" />. Ułamkowy wykładnik można rozłożyć na dwie części.</p>
          <Formula
            tex="n^{9/4} = n^{2 + 1/4} = n^2 \cdot \sqrt[4]{n}"
            parts={[
              {
                tex: "n^2",
                label: "pola wyniku",
                meaning: "Tyle różnych wyrażeń trzeba otrzymać, po jednym dla każdego pola wyniku.",
              },
              {
                tex: "\\sqrt[4]{n}",
                label: "dodatkowy narzut",
                meaning: "Pierwiastek czwartego stopnia z n – rośnie bardzo wolno! Dla n = 16 wynosi zaledwie 2 (bo 2 · 2 · 2 · 2 = 16), więc n^(9/4) = 256 · 2 = 512.",
              },
              {
                tex: "9/4",
                label: "wykładnik 2,25",
                meaning: "Pośrednie tempo wzrostu pomiędzy nieprzekraczalnym minimum 2 a metodą Strassena (≈ 2,807) i szkolną potęgą 3.",
              },
            ]}
          />
          <Refresh><Lesson to="/lekcja/pp2026-lo-1-matematyka-podstawowy/potegi-i-pierwiastki">Potęgi o wykładnikach ułamkowych</Lesson></Refresh>
          <p>W październiku 2026 roku Amanov, van den Berg i Zuiddam opisali, jak uzyskać górne ograniczenie nad dowolnym ciałem. Dla każdego wykładnika większego od 2,25 istnieje algorytm mieszczący się w takim tempie wzrostu. Listopadowy preprint OpenAI podaje dolne ograniczenie. Według autorów żaden mniejszy wykładnik nie wystarcza w rozpatrywanym modelu arytmetycznym. Dopiero oba kierunki razem dają <MathTex tex="\omega=\frac94" />.</p>
          <p className="tensor-caption">Deklaracja wykładnika dla macierzy kwadratowych jest wymieniona w <a href="https://github.com/openai/math/blob/main/lean/docs/379.md">opisie formalizacji w Lean</a> (prace pozostają preprintami w trakcie weryfikacji społeczności). Osobny próg liczby mnożeń lub dzieleń dla konkretnego n z artykułu nie jest objęty tą samą deklaracją.</p>
          <Aside title="Co dokładnie liczymy?">
            <p>Dla wybranego wykładnika s pytamy, czy dla wszystkich dużych n wystarczy co najwyżej <strong>stała · n<sup>s</sup></strong> działań. Stała może zależeć od s (i być ogromna!), ale musi być wspólna dla wszystkich dużych n. Dlatego wynik o ω dotyczy wielkich tabel i nie rozstrzyga, czy istnieje program szybszy w praktyce na małym komputerze ani czy wystarczy czysta stała razy n<sup>2,25</sup> bez dodatkowych czynników.</p>
            <p>Liczymy dodawanie, odejmowanie i mnożenie pojedynczych liczb, a wzory wynikowe muszą być algebraicznie identyczne z definicją iloczynu macierzy. Autorzy podają wynik nad każdym <Term definition="System liczb, w którym działają zwykłe reguły dodawania, odejmowania, mnożenia i dzielenia przez liczbę różną od zera. Przykładem są liczby wymierne, rzeczywiste albo zespolone.">ciałem</Term>. Dopuszczenie dzielenia w modelu z pracy również nie obniża wykładnika.</p>
          </Aside>
          <Takeaway title="Co oznacza 2,25"><p>W pracach, które omawiamy, 2,25 oddziela wykładniki osiągalne od zbyt małych w określonym modelu obliczeń. Stoperem przy jednym komputerze nie da się ustalić takiej granicy.</p></Takeaway>
        </>
      ),
      questions: <>
        <Check
          question="Nowy program mnoży tabele 16 × 16 na laptopie szybciej niż wszystkie dotychczasowe. Czy sam taki pomiar podważa wynik o ω?"
          options={["Tak, rekord czasu obala ograniczenie.", "Nie, liczy się tempo wzrostu dla dowolnie dużych tabel."]}
          correct={1}
          explanation="Stoper mierzy czas wykonania na jednym rozmiarze i konkretnym sprzęcie. Żeby zejść poniżej ω, trzeba podać metodę o mniejszym wykładniku liczby działań dla wszystkich dostatecznie dużych tabel n × n."
        />
      </>,
      sources: [
        { label: "Amanov, van den Berg i Zuiddam · górna granica nad każdym ciałem", url: "https://arxiv.org/abs/2610.30054v1" },
        matrixPaper,
      ],
    },
    {
      id: "trojkat-mnozenia",
      title: "Gdzie w mnożeniu są trzy boki?",
      body: (
        <>
          <Lead><p>Na liście Strassena filtr F2 pojawiał się nawet w obliczeniu dla F1. Jak porównać taki przepis ze zwykłym rachunkiem, skoro po drodze wykonują zupełnie inne działania?</p></Lead>
          <p>Zapiszmy to, co musi zostać po rozwinięciu wszystkich nawiasów. Wybieramy gwiazdę i, pasmo j oraz filtr k. W widmie A sięgamy do pola A(i, j). W opisie filtra B bierzemy B(j, k). Ich iloczyn trafia do wyniku C(i, k).</p>
          <p>Wybierz inne pasmo, zostawiając tę samą gwiazdę i ten sam filtr. Zmienią się oba czynniki, a adres wyniku pozostanie ten sam.</p>
          <Lab title="Zmieniaj po jednym wyborze i obserwuj, które dwa adresy reagują">
            <Triangle />
          </Lab>
          <p>Litera j występuje w A i B, i łączy A z C, a k łączy B z C. W naszym przykładzie każda z tych trzech niezależnych decyzji ma dwie możliwości. Na rysunku każdy bok odpowiada jednemu wspólnemu bitowi.</p>
          <h2>Jak zapisać wymagania zadania?</h2>
          <p>Utwórzmy tablicę z trzema osiami. Na pierwszej wypiszmy adresy pól z A, na drugiej z B, na trzeciej z C. Każda komórka odpowiada pytaniu, czy iloczyn tej liczby z A i tej z B powinien wystąpić w tym polu C. Wpisujemy jego współczynnik.</p>
          <p>Dla A(1, 2), B(2, 1) i C(1, 1) jest to 1. Gdy zmienimy tylko B na B(1, 1), pasma przestaną się zgadzać i wpiszemy 0. Taka tablica opisuje <strong>tensor mnożenia</strong>. Przy czterech adresach na każdej osi ma 64 komórki. Tylko osiem zawiera jedynkę, po jednej dla każdej trójki i, j, k.</p>
          <h2>Jak opisać metodę liczenia w tym samym języku?</h2>
          <p>Ponumerujmy pomocnicze mnożenia od 1 do r. Na początek każda z trzech osi ma te same r numerów. Jedynki leżą tylko tam, gdzie wszystkie trzy numery są równe. Dla Strassena jest ich siedem, od (1, 1, 1) do (7, 7, 7). To <strong>tensor diagonalny</strong>, zapis jednego wspólnego wyboru.</p>
          <p>Weźmy numer 5. Na osi A zastępujemy go instrukcją „dodaj oba pasma G1”. Na osi B wybieramy przepuszczalność F2 dla czerwieni. Na osi C wpisujemy +1 przy wyniku G1 przez F2 oraz −1 przy G1 przez F1. W pozostałych polach C ten iloczyn ma wagę zero.</p>
          <p>Każda z tych instrukcji jest listą współczynników dotyczącą tylko jednej tabeli. Dlatego zastąpienie numerów instrukcjami na każdej osi z osobna jest lokalnym przekształceniem liniowym. Po zsumowaniu wkładów ze wszystkich r numerów musimy odzyskać każdą z 64 wag zadania. Inaczej dla pewnych danych odpowiedź będzie błędna.</p>
          <Takeaway title="Teraz możemy porównać ceny"><p>Algorytm pozwala przejść od jednego wspólnego numeru do trzech niezależnych zgodności w parach. Znamy już kierunek nierówności. Cena układu na początku musi wystarczyć na pokrycie ceny układu na końcu.</p></Takeaway>
        </>
      ),
      questions: <>
        <Check
          question="Zmieniamy wyłącznie filtr k. Który adres pozostaje bez zmian?"
          options={["A · widmo", "B · przepuszczalność", "C · wynik"]}
          correct={0}
          explanation="Adres w A zależy od gwiazdy i pasma. Numer filtra k łączy tylko B i C."
        />
      </>,
      sources: [matrixPaper],
    },
    {
      id: "granica-trojnogu",
      keywords: ["trójnóg", "8/3", "9/4"],
      title: "Dlaczego płaski trójkąt nie wystarczy?",
      body: (
        <>
          <Lead><p>Gdy mierzymy czas wykonania programu, poznajemy jedną metodę. Gdy wyceniamy tensor zadania, dostajemy warunek dla każdej metody, którą da się zapisać w postaci r pomocniczych iloczynów. Sprawdźmy, jak wiele taki warunek potrafi wykluczyć.</p></Lead>
          <p>Niech każda para punktów leży w odległości 2. Dla tabel n × n wybór gwiazdy, pasma i filtra ma po n możliwości. Każdy z tych wyborów jest wspólny dla pary miejsc. Przy koszcie 2 za bit jeden bok kosztuje 2 log₂ n. Trzy niezależne boki kosztują razem 6 log₂ n.</p>
          <p>W algorytmie mamy jeden wspólny numer od 1 do r. Oznaczmy cenę bitu wspólnego dla trójki przez D. Wybór numeru kosztuje D · log₂ r. Logarytm mierzy tu wycenę r możliwości. Nie zaokrąglamy go do liczby cyfr w pamięci komputera.</p>
          <MathTex block tex="D \cdot \log_2 r \ge 6 \log_2 n \quad\Longleftrightarrow\quad \log_2 r \ge \frac{6}{D}\log_2 n \quad\Longleftrightarrow\quad r \ge n^{6/D}." />
          <p>Najpierw dzielimy obie strony przez dodatnie D. Następnie podnosimy 2 do potęgi po lewej i po prawej. Porządek liczb zostaje zachowany, a <MathTex tex="2^{\log_2 r} = r" />. Mniejsza cena jednego wspólnego bitu oznacza, że do pokrycia tej samej wartości potrzeba więcej bitów.</p>
          <p>Na płaszczyźnie mamy D = (2 + 2 + 2) ÷ 2 = 3. Stąd r ≥ n². Tę granicę można było przewidzieć już z liczby pól w odpowiedzi. Co by się jednak stało, gdyby udało się zmniejszyć D przy zachowaniu wszystkich trzech odległości?</p>
          <p>Połączmy trzy końce z jednym środkiem ramionami długości 1. Na tym trójnogu między końcami nadal jest 1 + 1 = 2. Jednak drogi zachodzą teraz na siebie. Wzór na połowę obwodu wyprowadziliśmy dla płaszczyzny, więc tu trzeba na nowo zbadać D.</p>
          <p>Nie wolno nam jednak po prostu wybrać wygodnej wartości D. W preprincie autorzy najpierw ograniczają możliwe ceny, a następnie badają, kiedy zachodzi równość. Trójnóg pojawia się w jednej z dwóch gałęzi dowodu przez sprzeczność. Druga gałąź wymaga oddzielnego argumentu o sieciach obliczeń.</p>
          <Lab title="Skąd się bierze 8/3 i dlaczego prowadzi do 9/4?">
            <Tripod />
          </Lab>
          <p>Warto odróżnić tu wynik dla r od samego wykładnika ω. W preprincie autorzy podają także dolne ograniczenie rangi dla każdego rozmiaru. Dla opisanych algorytmów biliniowych daje ono <MathTex tex="r\ge n^{9/4}" />. Przy n = 2 prawa strona wynosi około 4,76. Dostajemy co najmniej pięć iloczynów. Osobny wynik Winograda daje dla tego małego rozmiaru mocniejszą odpowiedź, siedem.</p>
          <Refresh><Lesson to="/lekcja/pp2026-lo-2-matematyka-podstawowy/prawa-dzialan-na-logarytmach">Jak logarytm przenosi wykładnik przed nawias?</Lesson></Refresh>
          <Takeaway title="Gdzie leży trudność"><p>Ramiona trójnogu dają koszt 6 za trzy oddzielne bity. Rachunek 6 ÷ (8/3) = 9/4 jest elementarny. Trudnym fragmentem pracy jest uzasadnienie granicy 8/3 i warunków, w których osiąga się równość. Sam rysunek trójnogu ich nie zapewnia.</p></Takeaway>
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
      title: "Co mają wspólnego trzy zbiory i słonecznik?",
      body: (
        <>
          <Lead><p>Przy mnożeniu macierzy zależało nam na zgodności dwóch z trzech miejsc. W innym problemie właśnie taka częściowa zgodność jest jedyną przeszkodą. To pozwoli sprawdzić, ile z poznanej metody da się przenieść poza rachunek macierzowy.</p></Lead>
          <p>Wypiszmy trzy różne zbiory liter. Jeśli wszystkie trzy pary mają dokładnie tę samą część wspólną, matematycy nazywają taki układ <strong>słonecznikiem</strong>. Wspólne litery tworzą środek. Litery występujące w jednym zbiorze należą do jego płatka. Środek może być pusty.</p>
          <Lab title="Każdy wiersz to zbiór. Zmień środkową literę ostatniego i sprawdź, kiedy powstaje słonecznik">
            <Petals />
          </Lab>
          <p>Wystarczy jedna litera obecna dokładnie w dwóch zbiorach, by zepsuć słonecznik. Nie może należeć do środka, bo trzecia lista jej nie zawiera. Nie może też należeć do płatka, bo występuje na dwóch listach. Powstała znów reguła, która każdej trójce przypisuje 0 lub 1.</p>
          <p>Jak wielka musi być rodzina różnych zbiorów po k elementów, żeby taki układ był nieunikniony? W preprincie o słonecznikach autorzy podają granicę postaci Bᵏ. Przy ustalonej liczbie płatków ma wystarczyć jedna stała B dla wszystkich rozmiarów k. To stwierdzenie o dowolnych rodzinach zbiorów. Nasze trzy wiersze pokazują tylko, jak rozpoznać jeden słonecznik.</p>
          <Aside title="Jak w dowodzie dla słoneczników pomaga cena informacji?">
            <p>Rozważmy szczególny przypadek. Każda kolumna ma własny alfabet, jak na rysunku. Z każdego wiersza powstaje zbiór, po jednej literze z każdej kolumny. Dla trójki wierszy sprawdzamy, czy w każdej kolumnie litery są wszystkie równe albo wszystkie różne. Trzy różne wiersze przechodzą test dokładnie wtedy, gdy tworzą słonecznik.</p>
            <p>Jeśli dwa wiersze są kopiami, trzeci różny od nich musi w jakiejś kolumnie dać zakazaną parę zgodnych liter. Gdy w rodzinie nie ma słonecznika, test akceptuje więc wyłącznie trzy kopie jednego wiersza. Otrzymujemy znajomy tensor diagonalny.</p>
            <p>To znaczy, że test wymusza zgodność jednego wspólnego numeru od 1 do N – a jego cena rośnie jak <strong>log₂ N</strong>. Najtrudniejszy krok pracy polega na pokazaniu, że koszt samych testów rośnie najwyżej jak <strong>stała · k</strong>, niezależnie od wielkości alfabetu. Nierówność <MathTex tex="\log_2 N \le C \cdot k" /> po podniesieniu 2 do obu stron daje od razu granicę wykładniczą <MathTex tex="N \le (2^C)^k = B^k" />.</p>
          </Aside>
          <p>W następnym rozdziale zmienimy obiekt, który mierzymy. Dotąd punktami były miejsca zapisu danych. Teraz będą nimi same liczby całkowite. Wrócimy do 1 i 1025, tym razem z pytaniem, co ich bliskość mówi o błędach w obliczeniach.</p>
          <Takeaway title="Co przeszło z jednego problemu do drugiego"><p>W obu przypadkach zapisaliśmy dozwolone trójki jako jedynki w tabeli. Gdy jedynki mogą leżeć tylko na przekątnej, potrafimy wycenić całą tabelę za pomocą jednego wspólnego numeru.</p></Takeaway>
        </>
      ),
      sources: [
        { label: "OpenAI · An exponential bound for sunflowers, § 1", url: "https://github.com/openai/math/tree/main/preprints/An-exponential-bound-for-sunflowers-November-24-2026" },
        { label: "Wszystkie prace z serii 379", url: "https://github.com/openai/math/blob/main/CONTENTS.md#family-379" },
      ],
    },
  ],
};
