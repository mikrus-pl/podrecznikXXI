import { type Chapter, Aside, Check, Formula, Lab, Lesson, MathTex, Term } from "../lesson";
import { EuclideanWire, Hull, JoinWires, MapLimits, SquareTest, TriangleLabels } from "./geometryLabs";

import { Shadow } from "./Shadow";

const paper = "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf";

function reference(section: string) {
  return [{ label: "OpenAI · Euclidean geometry in the asymptotic spectrum of tensors · " + section, url: paper }];
}

export const geometry: Chapter = {
  id: "geometria",
  title: "Jak z ceny powstaje odległość?",
  steps: [
    {
      id: "dwa-przewody",
      title: "Czy przez B może być taniej?",
      body: (
        <>
          <p>Na razie A, B i C to tylko nazwy trzech miejsc. Nie mamy mapy. Każda para może mieć wspólny bit. Takie połączenie pary nazywamy <strong>przewodem</strong>.</p>
          <p>W miejscu B spotykają się dwa przewody. Zostaw tam tylko te układy, w których oba bity są równe. Spójrz na skrajne kolumny.</p>
          <Lab title="Co zostanie na końcach A i C?"><JoinWires /></Lab>
          <p>Z dwóch przewodów powstał jeden. Ceny niezależnych przewodów się dodają, a operacja w B nie może podnieść ceny. Zatem <strong>cena AC ≤ cena AB + cena BC</strong>.</p>
          <p>To dokładnie <Lesson to="/lekcja/pp2025-sp-7-matematyka/nierownosc-trojkata">nierówność trójkąta</Lesson>. Dostaliśmy ją, zanim narysowaliśmy choćby jeden odcinek.</p>
          <Aside title="Co dokładnie robimy z indeksem w B?">
            <p>W B są cztery pary etykiet. Przypisujemy parom 00 i 11 współczynnik 1, a parom 01 i 10 współczynnik 0. Następnie sumujemy po parach w B. To lokalne przekształcenie liniowe, bo każdy składnik mnożymy przez ustaloną liczbę i dodajemy wyniki.</p>
            <p>Zostają dwa niezerowe wpisy tensora w A i C, przy 00 i 11. Indeks B znika.</p>
          </Aside>
          <Aside title="Czy cena zero oznacza to samo miejsce?">
            <p>Każdy punkt widma daje ceny nieujemne dla przewodów. Zamiana końców nic nie zmienia, a połączenie miejsca z samym sobą kosztuje zero. Taką samą cenę mogą jednak dostać dwa różne miejsca.</p>
            <p>Tę wersję odległości nazywamy <strong>pseudometryką</strong>. Gdy połączymy w jedno wszystkie miejsca odległe od siebie o zero, dostajemy zwykłą odległość, czyli metrykę.</p>
          </Aside>
          <Check question="Połączenie AB kosztuje 3, a BC kosztuje 4. Co już wiadomo o AC?"
            options={["Kosztuje dokładnie 7.", "Kosztuje najwyżej 7.", "Kosztuje dokładnie 5."]} correct={1}
            explanation="Umiemy otrzymać AC za 3 + 4. To daje górną granicę. Aby wyliczyć 5 z twierdzenia Pitagorasa, trzeba byłoby jeszcze znać kąt prosty i mieć geometrię euklidesową." />
        </>
      ),
      sources: reference("§ 2, s. 7–8"),
    },
    {
      id: "cztery-rogi",
      title: "Czy każda mapa się nada?",
      body: (
        <>
          <p>Wokół kwadratowego parku biegną cztery ulice długości 1. Kiedy bramy są zamknięte, na przeciwległy róg dojdziesz po dwóch bokach. Kiedy są otwarte, możesz przeciąć park.</p>
          <p>Obie mapy spełniają nierówność trójkąta. Ale ceny przewodów muszą zdać jeszcze jeden test. Dodaj <strong>kwadraty odległości</strong> AC i BD. Ich suma nie może przekroczyć sumy kwadratów czterech boków, czyli 1 + 1 + 1 + 1 = 4.</p>
          <Formula
            tex="AC^2 + BD^2 \le AB^2 + BC^2 + CD^2 + DA^2"
            parts={[
              {
                tex: "AC^2 + BD^2",
                meaning: "Suma kwadratów obu przekątnych czworokąta.",
              },
              {
                tex: "AB^2 + BC^2 + CD^2 + DA^2",
                meaning: "Suma kwadratów wszystkich czterech boków (dla kwadratu o boku 1 wynosi 4).",
              },
              {
                tex: "\\le",
                meaning: "Na płaskiej kartce zachodzi równość (prawo równoległoboku). Na rozdrożu lub siodle przekątne są krótsze; na ulicach suma przekracza limit i żaden punkt widma jej nie zrealizuje.",
              },
            ]}
          />
          <p>Skąd akurat kwadraty? Na płaskiej kartce w każdym kwadracie i równoległoboku suma kwadratów przekątnych jest dokładnie równa sumie kwadratów czterech boków — to prawo równoległoboku. Jeśli zamiast płaszczyzny mamy rozdroże z alejkami przez środek (przestrzeń „chudszą”, wygiętą jak drzewo lub siodło), przekątne są krótsze i wynik spada poniżej 4. Gdy skróty są zablokowane jak na ulicach, przekątne robią się za długie.</p>
          <Lab title="Zmień zasady spaceru"><SquareTest /></Lab>
          <p>Gdy można iść tylko ulicami, wynik to 8. Żaden punkt widma nie da takich cen sześciu przewodom naraz. Już cztery miejsca ujawniają ograniczenie, którego nie widać w pojedynczym trójkącie.</p>
          <Aside title="Gdzie tu krzywizna?">
            <p>Wyobraź sobie trójkąt z najkrótszych dróg. Narysuj na kartce drugi o takich samych długościach boków. Zaznacz w obu środek każdego boku i zmierz odległość do przeciwległego wierzchołka.</p>
            <p>W geometrii zwanej <strong>CAT(0)</strong> taka odległość może być krótsza niż na kartce albo jej równa. Ta sama zasada obowiązuje dla dowolnej pary odpowiadających sobie punktów na bokach. To sens niedodatniej krzywizny w tej pracy.</p>
            <p>W parku z jednym rozdrożem taki trójkąt wręcz składa się w trzy gałązki — dlatego spełnia warunek CAT(0) z dużym zapasem. Ten sam układ rozdroża wróci za chwilę przy mnożeniu macierzy.</p>
            <p>Twierdzenie 4.3 mówi, że układ zgodnych cen można rozszerzyć do przestrzeni o tej własności, zachowując dotychczasowe ceny. Test czterech rogów jest jedną z konsekwencji. Samo przejście testu nie wystarcza do zbudowania całej wyceny.</p>
          </Aside>
        </>
      ),
      sources: reference("tw. 4.3 i nierówność dla czterech punktów, § 4"),
    },
    {
      id: "plaska-przestrzen",
      title: "Czy da się wycenić całą płaszczyznę?",
      body: (
        <>
          <p>Odwróćmy pytanie. Najpierw zaznaczmy miejsca na kartce. Chcemy, żeby cena każdego przewodu była równa odległości mierzonej linijką. Przesuń punkt A i sprawdź, jakiej ceny potrzebujemy.</p>
          <Lab title="Kąt przy B jest prosty"><EuclideanWire /></Lab>
          <p>Dla boków 3 i 4 <Lesson to="/lekcja/pp2025-sp-8-matematyka/pitagoras-skad-ten-wzor">twierdzenie Pitagorasa</Lesson> daje 3² + 4² = 25, więc AC = 5. Wpisać tę liczbę do tabeli jest łatwo.</p>
          <p>Trudność polega na wycenie <strong>wszystkich tensorów</strong>, również bardzo skomplikowanych, z zachowaniem reguł widma. Jeśli dodasz na kartce nowe miejsce, dotychczasowe ceny muszą zostać takie same.</p>
          <p>Główny wynik OpenAI mówi, że taki zgodny system istnieje. Całą przestrzeń euklidesową z takimi cenami autorzy nazywają <em>spectral flat</em>. Może mieć dwa, trzy, sto lub dowolnie wiele skończonych wymiarów.</p>
          <Aside title="Jak autorzy wykluczają ostatni możliwy wymiar?">
            <p>To szkic pomysłu. Gdyby dało się dojść tylko do dwóch wymiarów, można by rozmieścić rogi kwadratu, ale zabrakłoby miejsca na rogi sześcianu z właściwymi odległościami. Autorzy rozważają dowolny taki rzekomy limit.</p>
            <p>Pokazują, że brak kolejnego wymiaru pozwalałby ogromnie skracać sieci obliczeniowe. Skrócona sieć może się mylić, ale błąd musi mieć cenę poniżej ustalonego progu.</p>
            <p>Potem budują sieć, która mieści w sobie obliczenie własnej skróconej wersji. Polecają jej dodać do uzyskanego wyniku składnik, którego cena jest równa progowi. To sprzeczność. Błąd musi być zarazem tańszy od progu i dokładnie tyle kosztować.</p>
          </Aside>
          <Aside title="Co zmienia czwarty wymiar? A przestrzeń Hilberta?">
            <p>Na kartce położenie opisują dwie liczby. Jeśli między punktami różnią się o 3 i 4, kwadrat odległości to 9 + 16. W trzecim wymiarze dopisz różnicę 12. Teraz mamy 9 + 16 + 144 = 169, czyli odległość 13. W czwartym dodasz jeszcze jeden kwadrat.</p>
            <p>W <strong>rzeczywistej przestrzeni Hilberta</strong> można dodawać wektory, mierzyć ich długość i mówić o prostopadłości. Jest też zupełna. Gdy punkty ciągu z czasem zbliżają się do siebie dowolnie mocno, ich granica też należy do przestrzeni.</p>
            <p>Przykładem z nieskończenie wieloma osiami są ciągi liczb, dla których suma kwadratów jest skończona. Twierdzenie 1.1 obejmuje również takie przestrzenie. W konkretnym pomiarze wciąż używamy tylko skończenie wielu miejsc.</p>
          </Aside>
        </>
      ),
      sources: reference("tw. 1.1, 1.2 oraz 6.1"),
    },
    {
      id: "jeden-czy-trzy",
      title: "Jeden bit czy trzy?",
      body: (
        <>
          <p>Wracamy do trójkąta o bokach 3, 4, 5. Wyobraź sobie trzy osoby. W pierwszej grze wszystkie znają wynik tego samego rzutu monetą. W drugiej każda para rzuca własną monetą i tylko ta para zna wynik.</p>
          <Lab title="Ten sam trójkąt, dwie różne gry"><TriangleLabels /></Lab>
          <p>W drugiej grze dodajemy ceny trzech niezależnych przewodów. Dostajemy cały obwód. W pierwszej mamy jeden wspólny bit. Twierdzenie z pracy daje wtedy <strong>połowę obwodu</strong>. W następnym kroku zobaczysz, skąd w geometrii bierze się ta połowa.</p>
          <Aside title="Dlaczego nie 5 ani 7?">
            <p>Z jednego wspólnego bitu możemy zostawić tylko parę AC. Dlatego jego cena wynosi co najmniej 5. Z drugiej strony za 3 + 4 możemy połączyć przewody w B, tym razem zachowując tam kopię bitu. Cena wynosi najwyżej 7.</p>
            <p>Wynik 6 wymaga mocniejszego założenia. Ceny muszą działać zgodnie na całej płaszczyźnie, również po dodaniu innych punktów. Same oszacowania od 5 do 7 nie wybierają środka przedziału.</p>
          </Aside>
          <Check question="Każda para rzuciła własną monetą. Przypadkiem wypadły trzy orły. Czy to zmienia wycenę?"
            options={["Tak, teraz cena to 6.", "Nie, cena nadal wynosi 12."]} correct={1}
            explanation="Wyceniamy układ możliwych wyników. W grze z trzema monetami nadal jest ich osiem. Zgodność w jednym losowaniu nie zmienia reguł gry." />
        </>
      ),
      sources: reference("rys. 1 na s. 2, tw. 5.3"),
    },
    {
      id: "cien-trojkata",
      title: "Ile mierzy cień trójkąta?",
      body: (
        <>
          <p>Wyobraź sobie, że światło pada pionowo z góry. Na dole jest linijka. Cień trójkąta zajmuje na niej odcinek od skrajnego lewego do skrajnego prawego punktu. To <Term definition="Rzut prostopadły na prostą. Z każdego punktu prowadzimy do prostej najkrótszy odcinek. Zaznaczamy, gdzie ją przecina.">rzut</Term> trójkąta.</p>
          <p>Obróć trójkąt. Poszukaj ustawienia, w którym cień mierzy prawie 5. Który bok leży wtedy równolegle do linijki?</p>
          <Lab title="Każdy bok ma własny cień"><Shadow /></Lab>
          <p>Uśrednij długości cienia ze wszystkich kierunków. Zrób to samo z odcinkiem o długości 1. Jego średni cień jest krótszy od 1, bo odcinek bywa ustawiony ukośnie.</p>
          <p>Podziel pierwszą średnią przez drugą. Dzięki temu zwykły odcinek znów mierzy tyle, ile powinien. Tak przeliczony wynik to <strong>znormalizowana średnia szerokość</strong>, w skrócie W.</p>
          <h2>Dlaczego połowa obwodu?</h2>
          <p>Spójrz na pionowe linie prowadzące do rzutów. Cień jednego boku łączy skrajne kropki. Cienie dwóch pozostałych łączą lewą ze środkową i środkową z prawą.</p>
          <p>Dodając długości cieni trzech boków, przechodzisz więc cały cień trójkąta <strong>dwa razy</strong>. To działa po każdym obrocie, więc także po uśrednieniu i przeliczeniu skali.</p>
          <p>Każdy bok po przeliczeniu odzyskuje swoją długość. Mamy więc 2 × W = 3 + 4 + 5. To wyjaśnia geometrię liczby 6. Osobną, trudniejszą częścią pracy jest wykazanie, że właśnie W musi być ceną wspólnego bitu.</p>
          <Aside title="Skąd dokładnie bierze się 3,82?">
            <p>Na płaszczyźnie średni cień odcinka długości 1 ma długość <MathTex tex="\frac{2}{\pi}" hint="Średnia wartość |cos θ| po wszystkich kątach obrotu odcinka długości 1." />, czyli około 0,637. Dla boków o łącznej długości 12 suma średnich cieni wynosi więc <MathTex tex="\frac{24}{\pi}" />. Połowa tej sumy to <MathTex tex="\frac{12}{\pi} \approx 3{,}82" />. Dzieląc przez <MathTex tex="\frac{2}{\pi}" />, dostajemy dokładnie <MathTex tex="\frac{12/\pi}{2/\pi} = 6" />.</p>
          </Aside>
        </>
      ),
      sources: reference("definicja W w § 1, tw. 5.3 i przypadek wielokąta na s. 27"),
    },
    {
      id: "czwarty-punkt",
      title: "Czy czwarta osoba zawsze kosztuje więcej?",
      body: (
        <>
          <p>Wbij w deskę trzy pinezki i opasaj je napiętą gumką. Dodaj czwartą pinezkę D w środku. Zanim ją przesuniesz, zgadnij, kiedy gumka zacznie się rozciągać.</p>
          <Lab title="Dostawiamy kopię tego samego bitu w D"><Hull /></Lab>
          <p>Dopóki D pozostaje w trójkącie lub na jego brzegu, gumka wciąż mierzy 12. W żadnym kierunku D nie wydłuża też cienia. <strong>Cena zostaje równa 6.</strong> W ostatnim położeniu mamy prostokąt o obwodzie 14 i cenę 7.</p>
          <p>Obszar otoczony gumką wraz z brzegiem to <Term definition="Najmniejszy zbiór zawierający podane punkty i cały odcinek między każdymi dwoma swoimi punktami.">otoczka wypukła</Term>. Dla dowolnej skończonej grupy miejsc w tej geometrii bit kosztuje W ich otoczki. Połowa obwodu działa dla wielokąta na płaszczyźnie. W wyższych wymiarach wracamy do średniej z rzutów na prostą.</p>
          <Aside title="A jeśli wspólna wiadomość ma więcej niż dwa możliwe wyniki?">
            <p>Dwie niezależne monety dają cztery możliwości. Dla wspólnego wyniku obu monet mnożymy cenę jednego bitu przez 2. Dla ośmiu możliwości mnożymy przez 3.</p>
            <p>Ogólna reguła dla q możliwych etykiet to W × log₂ q. Właśnie dlatego w rachunku cen potrzebny był logarytm.</p>
          </Aside>
          <Aside title="Jaką rolę gra tu punkt widma?">
            <p>Spójrz na całą grupę miejsc S. Dla wspólnego bitu tej grupy punkt widma F daje zawsze 2. Logarytm przy podstawie 2 wynosi więc 1. Na naszej mapie chcemy jednak otrzymać 6 dla trójkąta i 7 dla prostokąta.</p>
            <p>Dlatego dla każdej grupy wybieramy punkt widma i skalę. Cenę dowolnego niezerowego tensora T obliczamy jako:</p>
            <Formula
              tex="\operatorname{cena}(T) = W(S) \cdot \log_2 F(T)"
              parts={[
                {
                  tex: "W(S)",
                  meaning: "Skala geometryczna całej grupy miejsc S: znormalizowana średnia szerokość ich otoczki wypukłej (dla trójkąta 3–4–5 wynosi 6, dla prostokąta 3 × 4 wynosi 7).",
                },
                {
                  tex: "\\log_2 F(T)",
                  meaning: "Liczba efektywnych bitów zmierzona przez punkt widma F dla konkretnego tensora T (dla wspólnego bitu całej grupy wynosi 1).",
                },
              ]}
            />
            <p>To samo W(S) mnoży każdą wycenę na tej mapie.</p>
            <p>Co się dzieje po dodaniu czwartego rogu prostokąta? Skala rośnie z 6 do 7. Punkt widma dla czterech miejsc musi więc tak zmienić ocenę bitu dzielonego tylko przez pierwszą trójkę, żeby jego końcowa cena wciąż wynosiła 6.</p>
          </Aside>
          <Check question="Na rogach prostokąta 3 na 4 i w jego środku umieszczamy tę samą etykietę o czterech możliwych wartościach. Jaka jest cena?"
            options={["7", "14", "28"]} correct={1}
            explanation="Środek nie zmienia otoczki. Dla jednego bitu płacimy 14 / 2 = 7. Cztery stany oznaczają dwa bity, więc cena to 2 × 7 = 14." />
        </>
      ),
      sources: reference("tw. 1.1 oraz tw. 5.3"),
    },
    {
      id: "granice-geometrii",
      title: "Czy to wyjaśnia, skąd się wzięła przestrzeń?",
      body: (
        <>
          <p>Porównaj dwa zdania. „Z reguł cen wynika nierówność trójkąta”. „Z reguł cen wynika, że Wszechświat ma trzy wymiary przestrzenne”. Co trzeba by sprawdzić w każdym przypadku?</p>
          <p>Pierwsze zdanie potrafimy uzasadnić, łącząc przewody w B. W drugim trzeba by jeszcze pokazać, jakie obiekty w przyrodzie odpowiadają tensorom i co mierzy ich cena. Trzeba też wyjaśnić, dlaczego akurat trzy wymiary, skoro konstrukcja matematyczna dopuszcza również cztery albo sto.</p>
          <p>27 listopada Stephen Pimentel zasugerował, że wynik wspiera hipotezę o pierwszeństwie przestrzeni Hilberta wobec czasoprzestrzeni. To <strong>interpretacja filozoficzna</strong>. W pracy możemy umieścić indeksy w wybranej przestrzeni Hilberta i uzyskać zgodne ceny. Nie ma tam pomiaru odległości między galaktykami ani modelu upływu czasu.</p>
          <Lab title="Jakiego uzasadnienia potrzeba?"><MapLimits /></Lab>
          <Check question="Który wniosek jest treścią wyniku matematycznego?"
            options={["Można tak dobrać zgodne wyceny tensorów, by ceny przewodów odtwarzały zwykłe odległości.", "Każdy możliwy punkt widma daje tę samą mapę.", "Odległość w kosmosie jest ceną przesyłu danych."]} correct={0}
            explanation="Twierdzenie mówi o istnieniu odpowiednich wycen. Różne punkty widma mogą nadawać różne ceny. Żeby przejść do fizyki, potrzeba dodatkowego modelu i sprawdzalnych przewidywań." />
          <p>Wróćmy do trzech niezależnych bitów na bokach trójkąta. Za chwilę ten sam układ pojawi się w zadaniu z mnożenia macierzy.</p>
        </>
      ),
      sources: [...reference("zakres tw. 1.1 i 1.2"), { label: "Stephen Pimentel · komentarz z 27 listopada", url: "https://x.com/StephenPiment/status/2126126210661158927" }],
    },
  ],
};
