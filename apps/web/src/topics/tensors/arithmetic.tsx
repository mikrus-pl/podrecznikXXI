import { ContradictionScale, PrimeStairs, ZeroWave } from "./primeWaves";
import { type Chapter, Formula, Lab, Aside, Term, Check, Lesson, MathTex } from "../lesson";
import { CriticalLine, EulerProduct, Radical, SplitError, TwoDistances, ProductRule, Relation, Powers } from "./arithmeticLabs";

const repository = "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676";

function paper(label: string, folder: string) {
  return { label, url: `${repository}/preprints/${folder}/paper.pdf` };
}

const padics = {
  label: "University of Michigan · odległość p-adyczna i wzór iloczynowy",
  url: "https://websites.umich.edu/~lagarias/575chomework/p-adic-chap5.pdf#page=7",
};

const erh = paper("OpenAI · rozszerzona hipoteza Riemanna, §1.2",
  "The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026");

const primeSource = {
  label: "James Maynard · Patterns in the primes, wagi i wzór Riemanna",
  url: "https://www.claymath.org/wp-content/uploads/2022/03/maynard_slides.pdf",
};

export const arithmetic: Chapter = {
  id: "arytmetyka",
  title: "Różne miary bliskości",
  steps: [
    {
      id: "bliskosc-liczb",
      title: "Co jest bliżej jedynki, 2 czy 9?",
      body: <>
        <p>W pierwszej części mierzyliśmy koszt dokładnego wyniku. A jeśli dopuścimy niewielki błąd? Najpierw trzeba ustalić, co znaczy „niewielki”.</p>
        <p>Na osi liczbowej bliżej jedynki leży 2. Teraz porównaj reszty z dzielenia przez 2. Liczby 1 i 9 dają tę samą resztę. Podziel przez 4 albo przez 8. Znów się zgadzają!</p>
        <p>Dlaczego? Różnica 9 − 1 = 8 dzieli się przez 2, 4 i 8. Dla różnicy 2 − 1 = 1 to się nie uda.</p>
        <p>Ustalmy inną miarę bliskości. Z każdą dwójką w <Lesson to="/lekcja/pp2026-sp-5-matematyka/rozklad-na-czynniki-pierwsze">rozkładzie różnicy na czynniki pierwsze</Lesson> odległość maleje o połowę. W liczbie 8 = 2 · 2 · 2 mamy trzy dwójki. Odległość spada z 1 do ½, potem do ¼, a w końcu do ⅛.</p>
        <Lab title="Przesuń suwak z 9 na 10, potem na 17">
          <TwoDistances />
        </Lab>
        <p>To <strong>odległość 2-adyczna</strong>. Dwie identyczne liczby mają odległość zero. Gdy zamiast 2 wybierzesz dowolną <Term definition="Liczba naturalna większa od 1, która ma dokładnie dwa dodatnie dzielniki. Są nimi 1 i ona sama.">liczbę pierwszą</Term> p, każdy czynnik p dzieli odległość przez p. Tak powstaje odległość p-adyczna.</p>
      </>,
      sources: [padics],
    },
    {
      id: "wzor-iloczynowy",
      title: "Dlaczego iloczyn zawsze daje 1?",
      body: <>
        <p>Zmierz odległość liczby 12 od zera na wszystkie poznane sposoby. <strong>12 = 2 · 2 · 3</strong>, więc znamy już komplet wyników.</p>
        <p>Na osi mamy <strong>12</strong>. Dwie dwójki dają <strong>¼</strong> w mierze 2-adycznej. Jedna trójka daje <strong>⅓</strong> w mierze 3-adycznej. Ani piątki, ani siódemki, ani żadnej większej liczby pierwszej w rozkładzie nie ma. Wszystkie pozostałe miary dają <strong>1</strong>.</p>
        <p className="arith-equation">12 · ¼ · ⅓ · 1 · … = <strong>1</strong></p>
        <p>Każdy czynnik pojawił się raz w liczniku i raz w mianowniku. Tak działa <strong>wzór iloczynowy</strong> dla każdej niezerowej liczby wymiernej.</p>
        <Lab title="Dokąd trafia każdy czynnik?"><ProductRule /></Lab>
        <Aside title="A jeśli zaczniemy od ułamka?">
          <p>Dla 12/5 wszystko zostaje tak samo z wyjątkiem piątki. Jest w mianowniku, więc w mierze 5-adycznej mnożymy przez 5. Dostajemy <MathTex tex="\frac{12}{5} \cdot \frac{1}{4} \cdot \frac{1}{3} \cdot 5 = 1" />. Znak minus też niczego nie zmienia, bo odległość jest nieujemna.</p>
        </Aside>
        <Check question="Liczba 18 ma miarę 2-adyczną równą ½. Jakiej miary 3-adycznej brakuje do iloczynu 1?"
          options={["⅓", "1/9", "9"]} correct={1}
          explanation="18 = 2 · 3 · 3. Dwie trójki dają 1/9. Sprawdź mnożenie 18 · ½ · 1/9 = 1." />
        <p>To ważne ograniczenie. Liczba różna od zera nie może być bardzo mała we wszystkich tych miarach naraz. Czy podobna zasada chroni koszt tensora?</p>
      </>,
      sources: [padics],
    },
    {
      id: "dwa-bledy",
      title: "Czy przybliżenie obniży cenę bitu?",
      body: <>
        <p>Wróć do gry ze wspólną monetą. Ustaw teraz troje graczy w wierzchołkach trójkąta równobocznego o boku 1. Wspólny bit kosztuje połowę obwodu, czyli 1,5. W grudniowej pracy <em>Arithmetic tensor geometry</em> (ATG) autorzy pytają, co się zmieni, jeśli wolno się trochę pomylić.</p>
        <p>W tej grze zapisujemy liczby jako ułamki z potęgą dwójki w mianowniku. Taki niezerowy ułamek po skróceniu albo ma w mianowniku dwójkę i wtedy jego rozmiar 2-adyczny przekracza 1, albo jest liczbą całkowitą i jego zwykła wartość bezwzględna wynosi co najmniej 1.</p>
        <p>Ograniczenie mianownika jest ważne. Na przykład 8/1001 ma na osi rozmiar mniejszy od 0,01, a w mierze 2-adycznej tylko 1/8. Mianownik 1001 jest nieparzysty, więc nie zmienia liczby dwójek.</p>
        <p>Co się stanie, jeśli w dozwolonym zapisie rozbijemy błąd na dwa składniki? Jeden ma być mały 2-adycznie, drugi na zwykłej osi. Czy to pozwoli zapłacić mniej niż 1,5 za bit?</p>
        <p>Jeden wpis w tablicy ma wynieść 1. Ktoś wpisuje 9 + 1/64. Różnica to <strong>8 + 1/64</strong>. Pierwszy składnik dzieli się przez 8. Drugi jest mały na zwykłej osi.</p>
        <Lab title="Zamiast 8 wstaw inną potęgę dwójki">
          <SplitError />
        </Lab>
        <p>To przykład samego podziału błędu. W pracy dopuszcza się <strong>dwa osobne błędy</strong> w całej tablicy. Jeden ma wpisy podzielne przez ustaloną potęgę dwójki. Drugi ma być coraz mniejszy względem celu w zwykłej mierze euklidesowej.</p>
        <Aside title="Jakie są dokładne warunki?">
          <p>Weź n kopii wspólnego bitu. Buduj przybliżenie, dodając wyniki lokalnych przekształceń połączeń między parami punktów. Liczba składników może rosnąć, ale jej logarytm podzielony przez n ma zmierzać do zera.</p>
          <p>Wpisy przybliżenia mają postać <MathTex tex="\frac{m}{2^b}" hint="Liczba całkowita m podzielona przez potęgę dwójki — dokładność zapisu dwójkowego." /> (dla całkowitego m). Jeśli pierwszy błąd dzieli się wpis po wpisie przez 2<sup>q</sup>, to <MathTex tex="\frac{b}{q} \to 0" hint={<>Iloraz b/q zbliża się do zera, czyli wykładnik b potrzebny do zapisu przybliżenia staje się znikomy w porównaniu z q. Podzielność przez 2 do potęgi q ogranicza rozmiar 2-adyczny błędu z góry przez 1/2 do potęgi q. <Lesson to="/lekcja/pp2026-lo-3-matematyka-rozszerzony/granica-ciagu-i-arytmetyka-granic">Granica ciągu</Lesson></>} />. Wielkość drugiego błędu obliczamy jak długość wektora ze wszystkich wpisów i dzielimy przez długość celu. Ten iloraz też ma dążyć do zera.</p>
        </Aside>
        <p>Budujemy przybliżenie z połączeń między parami punktów i sumujemy efekty. Przy rosnącej liczbie kopii w co najmniej jednym składniku sumy koszt połączeń na bit <strong>nie może trwale spaść poniżej 1,5</strong>.</p>
        <Aside title="Gdzie tu wzór iloczynowy?">
          <p>W drugiej pracy autorzy zestawiają pomiary tensora w różnych miarach. To znaczy „porównanie adeliczne”. Dla liczby iloczyn był równy 1, więc suma logarytmów była równa 0. Dla tensorów porównują lokalne wyniki z globalnym i ograniczają łączną rozbieżność. W ograniczeniu pojawia się wysokość, czyli miara tego, jak duże liczby są potrzebne do zapisu współczynników.</p>
        </Aside>
      </>,
      sources: [
        paper("OpenAI · Arithmetic tensor geometry, wniosek 1.2", "Arithmetic-tensor-geometry-December-11-2026"),
        paper("OpenAI · porównanie adeliczne", "Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026"),
      ],
    },
    {
      id: "hipoteza-abc",
      title: "Co zgubimy, skreślając powtórki?",
      body: <>
        <p>W równaniu <strong>a + b = c</strong> weź dodatnie liczby całkowite bez <Lesson to="/lekcja/pp2026-sp-5-matematyka/nwd-i-nww">wspólnego dzielnika</Lesson> większego od 1. Rozłóż je na czynniki pierwsze i pomnóż wszystkie różne czynniki, każdy tylko raz. Wynik nazywamy <strong>radykałem</strong> iloczynu abc.</p>
        <Lab title="Porównaj dwa sposoby uzyskania 9, potem 81">
          <Radical />
        </Lab>
        <p>Dla 1 + 8 = 9 radykał wynosi tylko 2 · 3 = 6. Czy suma może wyprzedzać radykał bez ograniczeń? Tak. Ale pozwólmy radykałowi rosnąć choćby odrobinę szybciej.</p>
        <p>Dodawanie i mnożenie nie lubią ze sobą współpracować. Gdy a i b złożymy z wysokich potęg małych liczb pierwszych (jak 32 = 2⁵ i 49 = 7²), ich suma niemal nigdy nie układa się znów w wysoką potęgę (tu wyjątkowo 81 = 3⁴). Radykał wyłapuje takie osobliwości, bo po skreśleniu powtórek jest dużo mniejszy niż suma c.</p>
        <p className="tensor-caption">Przykłady służą do zrozumienia nierówności. <a href="https://math.mit.edu/~drew/abc/">Raport o abc</a> opisuje niezależne sprawdzenie konkretnych formalnych zdań.</p>
        <p><strong>Hipoteza abc</strong> mówi, że dla dowolnego dodatniego ε, choćby 0,001, można dobrać jedną stałą K tak, żeby dla <em>wszystkich</em> takich trójek zachodziło</p>
        <Formula
          tex="c \le K \cdot \operatorname{rad}(abc)^{1 + \varepsilon}"
          parts={[
            {
              tex: "c",
              meaning: "Suma a + b dla dodatnich liczb całkowitych bez wspólnego dzielnika większego od 1.",
            },
            {
              tex: "K",
              meaning: "Jedna wspólna stała zależna tylko od wybranego ε (może być ogromna, ale działa dla wszystkich trójek naraz).",
            },
            {
              tex: "\\operatorname{rad}(abc)",
              meaning: "Iloczyn wszystkich różnych czynników pierwszych liczb a, b, c — bez powtórzeń.",
              lesson: { to: "/lekcja/pp2026-sp-5-matematyka/rozklad-na-czynniki-pierwsze", label: "Rozkład na czynniki pierwsze" },
            },
            {
              tex: "1 + \\varepsilon",
              meaning: "Dowolnie mały zapas w wykładniku (np. 1,001); bez niego suma c potrafi wyprzedzać radykał bez ograniczeń.",
              lesson: { to: "/lekcja/pp2026-lo-1-matematyka-podstawowy/potegi-i-pierwiastki", label: "Potęgi o wykładnikach ułamkowych" },
            },
          ]}
        />
        <Aside title="Jak wielką stałą podaje praca?">
          <p>Dla ε = 0,1 zacznij od <MathTex tex="11 \cdot 10^{15}" />. Zastąp tę liczbę dwójką podniesioną do tej potęgi. Wykonaj taką zamianę łącznie sześć razy. Już po pierwszej liczba cyfr przekroczy trzy miliony milionów.</p>
          <p>Twierdzenie A podaje taką wystarczającą stałą. Może być daleka od najmniejszej. To pokazuje różnicę między istnieniem jawnej granicy a możliwością użycia jej w obliczeniach.</p>
        </Aside>
        <Aside title="Co łączy ten wynik z geometrią?">
          <p>Wystarczy obserwować ułamek a/c. Liczby pierwsze dzielące a widzą go blisko 0, a te dzielące b widzą go blisko 1, bo 1 − a/c = b/c. Dla dzielników c patrzymy na odwrotność c/a, która jest blisko 0. Tak jedna liczba i trzy wyróżnione miejsca kodują całą trójkę.</p>
          <p>W pracy o hipotezie Vojty autorzy ograniczają wielkość zapisu punktu za pomocą takich spotkań, licząc każdą liczbę pierwszą tylko raz. Zastosowanie do tej prostej daje jawną granicę dla abc.</p>
          <p>W drugim, bezpośrednim podejściu do abc badacze kodują trójki w tensorach. Na płaszczyźnie wybierają cztery punkty. Dokładając kolejne trójki, zapisują wybór składnika tylko w jednym z nich. Dzięki temu mogą ograniczyć łączny przyrost kosztu niezależnie od długości listy. To jeden z kroków, które mają wykluczyć długą listę wyjątków o odpowiednio różnych rozmiarach.</p>
        </Aside>
      </>,
      sources: [
        paper("OpenAI · The abc conjecture, twierdzenie A", "The-abc-conjecture-December-11-2026"),
        paper("OpenAI · hipoteza Vojty, dodatek A", "Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026"),
      ],
    },
    {
      id: "schanuel",
      title: "Co może łączyć π i e?",
      body: <>
        <p>Liczba π to stosunek obwodu koła do jego średnicy. Liczba <Term definition="Około 2,71828. Zaczynasz od 1 i przez jednostkę czasu rośniesz w tempie równym bieżącej wartości. Na końcu osiągasz e.">e</Term> pojawia się przy ciągłym wzroście. Czy mogą razem spełniać jakieś <Lesson to="/lekcja/pp2026-lo-2-matematyka-podstawowy/dzialania-na-wielomianach">równanie wielomianowe</Lesson> o całkowitych współczynnikach?</p>
        <p>Spójrz na inną parę. Niech x = π, a y = 5 − π. Osobno każda z tych liczb jest <Term definition="Liczba przestępna nie jest rozwiązaniem żadnego niezerowego równania wielomianowego o współczynnikach całkowitych. Dla porównania √2 jest rozwiązaniem x² − 2 = 0.">przestępna</Term>. Razem jednak spełniają równanie x + y − 5 = 0.</p>
        <Lab title="Kiedy jeden przykład wystarczy?"><Relation /></Lab>
        <p>Autorzy preprintu o hipotezie Schanuela podają znacznie silniejszy wniosek dla π i e. <strong>Żaden niezerowy wielomian</strong> o współczynnikach całkowitych nie znika dla tej pary. Nazywamy to niezależnością algebraiczną.</p>
        <p>W praktyce oznacza to, że świata koła (π) i świata ciągłego wzrostu (e) nie spina żaden wzór wielomianowy o całkowitych współczynnikach. Ani π + e, ani π · e, ani choćby 3π² − 5e nie może dać żadnej liczby wymiernej.</p>
        <Check
          question="Liczby π oraz π² są osobno przestępne. Czy para (π, π²) jest algebraicznie niezależna?"
          options={[
            "Tak, bo żadna z nich nie jest pierwiastkiem wielomianu o całkowitych współczynnikach.",
            "Nie, bo łączy je proste równanie wielomianowe y − x² = 0.",
          ]}
          correct={1}
          explanation="Wielomian y − x² ma całkowite współczynniki i znika dla x = π, y = π². Niezależność algebraiczna wyklucza istnienie jakiegokolwiek takiego powiązania między obiema liczbami naraz."
        />
        <p className="tensor-caption"><a href="https://math.mit.edu/~drew/schanuel/">Raport z weryfikacji</a> rozróżnia poszczególne testy. Jedna z prób odtworzenia wszystkich zależności w jednym procesie wyczerpała pamięć.</p>
        <Aside title="Dlaczego wynika stąd przestępność π + e?">
          <p>Gdyby suma spełniała na przykład t² − 34 = 0, to para spełniałaby (x + y)² − 34 = 0. Z każdym innym niezerowym wielomianem można zrobić dokładnie to samo. Wystarczy w miejsce t wstawić x + y.</p>
        </Aside>
        <Aside title="Co dokładnie mówi hipoteza Schanuela?">
          <p>Weź m liczb zespolonych, których nie da się połączyć w sumę równą zero za pomocą wymiernych mnożników, chyba że wszystkie mnożniki są zerowe. Do każdej liczby z dopisz e<sup>z</sup>. Wśród tych 2m liczb ma istnieć co najmniej m algebraicznie niezależnych.</p>
          <p>Weź 1 oraz iπ. Pierwsza leży na osi poziomej, druga na pionowej. Po dopisaniu potęg mamy 1, iπ, e oraz −1, bo <MathTex tex="e^{i\pi} = -1" hint="Obrót liczby 1 na płaszczyźnie zespolonej o pół obrotu, czyli π radianów, przenosi ją do −1." />. Niezależną parą mogą być tylko iπ oraz e. Czynnik i jest algebraiczny, więc można go usunąć.</p>
          <p>Dlaczego? Gdyby istniało równanie P(π, e) = 0, to wielomian <MathTex tex="P(-ix, y) \cdot P(ix, y)" /> znikałby dla x = iπ, y = e. Przy mnożeniu składniki z nieparzystymi potęgami i znikają, zostają całkowite współczynniki.</p>
        </Aside>
        <Aside title="Gdzie w tym rozumowaniu są tensory?">
          <p>Autorzy opisują z jako wynik sumowania małych przyrostów wzdłuż drogi od 1 do e<sup>z</sup>. Każdy przyrost dzielą przez bieżącą wartość. W granicy daje to całkę. W pracy porównują takie całki przy użyciu oszacowań wyprowadzonych z arytmetycznej geometrii tensorów.</p>
          <p>W tej samej grupie prac są osobne wyniki dotyczące hipotez Leopoldta i Mumforda–Tate’a.</p>
        </Aside>
      </>,
      sources: [paper("OpenAI · hipoteza Schanuela, twierdzenie 1.1", "Schanuels-conjecture-December-11-2026")],
    },
    {
      id: "hipoteza-beala",
      title: "Czy trzy potęgi muszą mieć coś wspólnego?",
      body: <>
        <p>Wróćmy do równania a + b = c. Co się zmieni, gdy wszystkie trzy liczby mają być potęgami o wykładnikach większych niż 2?</p>
        <p className="arith-equation">2³ + 2³ = 8 + 8 = 16 = 2⁴</p>
        <p>Podstawy są tu jednakowe. Spójrz na trudniejszy przykład.</p>
        <p className="arith-equation">3³ + 6³ = 27 + 216 = 243 = 3⁵</p>
        <Check question="Co łączy podstawy 3, 6 i 3?"
          options={["Każda dzieli się przez 3", "Są liczbami pierwszymi", "Wszystkie są nieparzyste"]} correct={0}
          explanation="Szóstka jest parzysta i złożona, ale 6 = 2 · 3. Trójka dzieli wszystkie trzy podstawy." />
        <p><strong>Hipoteza Beala</strong> mówi, że jeśli x<sup>i</sup> + y<sup>j</sup> = z<sup>k</sup> dla dodatnich liczb całkowitych i wszystkie trzy wykładniki są co najmniej równe 3, to podstawy x, y, z mają wspólny dzielnik pierwszy.</p>
        <Lab title="Które założenie znika po skróceniu?"><Powers /></Lab>
        <Aside title="Po co warunek o wykładnikach?">
          <p>Przypomnij sobie trójkąt o bokach 3, 4 i 5. Mamy 3² + 4² = 5², a żadna liczba pierwsza nie dzieli wszystkich trzech podstaw.</p>
        </Aside>
        <p>Wróć do równania 3³ + 6³ = 3⁵. Gdybyśmy skrócili obie strony przez 3³, dostalibyśmy 1 + 2³ = 3². Wykładnik po prawej spadł poniżej trzech. Wspólny czynnik ma więc znaczenie dla samej postaci problemu.</p>
        <p>Zobacz, jak ten problem łączy się z radykałem. Gdyby istniało rozwiązanie x<sup>i</sup> + y<sup>j</sup> = z<sup>k</sup> bez wspólnego dzielnika, to w iloczynie x<sup>i</sup> · y<sup>j</sup> · z<sup>k</sup> każda podstawa powtarza się co najmniej trzy razy. Skreślając powtórki, dostajemy radykał co najwyżej równy x · y · z — znacznie mniejszy niż sama potęga z<sup>k</sup>. Hipoteza abc natychmiast ogranicza takie przypadki do skończenie wielu możliwych rozwiązań, a przy wielkich wykładnikach całkowicie je wyklucza.</p>
        <Aside title="Co łączy Beala z Wielkim Twierdzeniem Fermata i pracą z 14 grudnia?">
          <p>Gdy wszystkie trzy wykładniki są równe (i = j = k ≥ 3), hipoteza Beala obejmuje Wielkie Twierdzenie Fermata — bo gdyby a<sup>n</sup> + b<sup>n</sup> = c<sup>n</sup> miało rozwiązanie bez wspólnego dzielnika, naruszałoby jej tezę. Sama granica z abc zostawia jednak skończoną (choć ogromną) pulę potencjalnych wyjątków. W grudniowej pracy z 14 grudnia autorzy łączą narzędzia arytmetycznej geometrii tensorów z analizą punktów na krzywych, żeby zamknąć drogę także dla pozostałych przypadków.</p>
        </Aside>
      </>,
      sources: [paper("OpenAI · hipoteza Beala", "Beals-conjecture-and-primes-of-order-three-December-14-2026")],
    },
  ],
};

export const primes: Chapter = {
  id: "pierwsze",
  title: "Rytm liczb pierwszych",
  steps: [
    {
      id: "schody",
      title: "Jak regularne są liczby pierwsze?",
      body: <>
        <p>Po 89 na kolejną liczbę pierwszą trzeba czekać aż do 97. A po 101 wystarczą dwa kroki do 103. Czy z tych nierównych odstępów wyłania się jakiś porządek?</p>
        <p>Wyobraź sobie licznik, który podskakuje przy każdej liczbie pierwszej. Ponieważ dalej na osi jest ich przeciętnie coraz mniej, nadamy późniejszym skokom większą wagę.</p>
        <p>Przy liczbie pierwszej p dodajemy <Term definition="Logarytm naturalny ma podstawę e, czyli około 2,718. Tak jak logarytm o podstawie 2 zamienia mnożenie w dodawanie. Różni się skalą.">ln p</Term>. Ten sam skok powtarzamy przy jej kolejnych potęgach. Dlatego przy 7, 49 i 343 dodajemy za każdym razem ln 7.</p>
        <Lab title="Przełącz widok i porównaj 48 z 49"><PrimeStairs /></Lab>
        <p>Zielone schody biegną blisko niebieskiej prostej. Do liczby x uzbieramy w przybliżeniu wagę x. Po odjęciu x zostają same wahania.</p>
        <p>To sedno pytania Riemanna. <strong>Jak duże mogą być odchylenia, gdy przesuwamy się coraz dalej?</strong> Dwa wykresy mogą wyglądać niemal identycznie z daleka, a po odjęciu trendu różnić się o miliony.</p>
        <Aside title="Dlaczego liczymy także potęgi i skąd te wagi?">
          <p>Weź najmniejszą liczbę podzielną przez wszystkie liczby od 1 do 6. To 60. Po dołączeniu 7 musisz pomnożyć ją przez 7. Po dołączeniu 8 wystarczy pomnożyć przez 2, bo czynnik 4 już masz. Przy 9 trzeba dołożyć jeszcze jedną trójkę. Przy 10 nie dopisujesz nic.</p>
          <p>Każdy nowy czynnik p pojawia się właśnie przy potędze p. Logarytm tego ogromnego iloczynu jest równy sumie naszych skoków. To ten sam pomiar zapisany na dwa sposoby.</p>
        </Aside>
      </>,
      sources: [primeSource],
    },
    {
      id: "iloczyn-eulera",
      title: "Jak zapisać wszystkie liczby pierwsze naraz?",
      body: <>
        <p>Chcemy badać wszystkie skoki jednym wzorem. Wykorzystamy fakt, że znając liczby pierwsze, możemy przez mnożenie odtworzyć wszystkie dodatnie liczby całkowite.</p>
        <p>Żeby nieskończenie wiele liczb zmieścić w skończonej sumie, zacznijmy od odwrotności ich kwadratów. Ich nieskończona suma ma krótką nazwę, <strong>ζ(2)</strong>. Czytamy „dzeta od dwóch”.</p>
        <Formula
          tex="\zeta(2) = 1 + \frac{1}{2^2} + \frac{1}{3^2} + \frac{1}{4^2} + \dots"
          parts={[
            {
              tex: "\\zeta(2)",
              meaning: "Wartość funkcji dzeta Riemanna w punkcie 2 (czytamy „dzeta od dwóch”).",
            },
            {
              tex: "\\frac{1}{n^2}",
              meaning: "Odwrotności kolejnych kwadratów maleją szybko, dzięki czemu cała nieskończona suma ma skończoną wartość równą około 1,645 (dokładnie π²/6).",
            },
            {
              tex: "+\\dots",
              meaning: "Sumowanie po wszystkich dodatnich liczbach całkowitych.",
              lesson: { to: "/lekcja/pp2026-lo-3-matematyka-rozszerzony/szereg-geometryczny-zbieznosc-i-suma", label: "Szereg geometryczny — zbieżność i suma" },
            },
          ]}
        />
        <p>Spróbuj odtworzyć te ułamki, mnożąc wybrane wyrazy z trzech list. W mianownikach użyjemy kwadratów potęg dwójki, trójki i piątki. Listy zaczynają się od 1, bo każda dodatnia liczba podniesiona do potęgi zero daje 1.</p>
        <Lab title="Zbuduj jeden wyraz sumy">
          <EulerProduct />
        </Lab>
        <Aside title="Dlaczego dwie pierwsze listy nie wystarczają?">
          <p>18 to 2 · 9. Żeby dostać 10 = 2 · 5, potrzebujesz jeszcze listy dla piątki. A dla 7? Kolejnej listy.</p>
        </Aside>
        <p>Dodaj listę dla każdej liczby pierwszej. Teraz każdy dodatni numer powstanie <strong>dokładnie raz</strong>, bo ma jednoznaczny rozkład. Gdy pomnożysz sumy z tych list, po rozwinięciu nawiasów dostaniesz właśnie ζ(2). To przykład <strong>iloczynu Eulera</strong>.</p>
        <p>To połączenie działa w obie strony. Sumę łatwo zapisać bez wyszukiwania liczb pierwszych, a w iloczynie każda liczba pierwsza ma swój własny czynnik. Zmieniając wykładnik, zmieniamy wagę wszystkich składników naraz.</p>
        <Aside title="Gdzie w tym iloczynie ukryte są schody?">
          <p>Lista dla 2 ma sumę szeregu geometrycznego o ilorazie 2<sup>−s</sup>. Po zlogarytmowaniu całego iloczynu i zmierzeniu tempa zmian dostajemy wkład dwójki do naszych schodów:</p>
          <Formula
            tex="\frac{1}{1 - 2^{-s}} = 1 + \frac{1}{2^s} + \frac{1}{4^s} + \frac{1}{8^s} + \dots"
            parts={[
              {
                tex: "\\frac{1}{1 - 2^{-s}}",
                meaning: "Suma szeregu geometrycznego o ilorazie 2⁻ˢ (dla rzeczywistego s większego od 1 iloraz leży między 0 a 1, więc suma istnieje).",
                lesson: { to: "/lekcja/pp2026-lo-3-matematyka-rozszerzony/szereg-geometryczny-zbieznosc-i-suma", label: "Szereg geometryczny — zbieżność i suma" },
              },
              {
                tex: "\\ln 2 \\cdot \\left(\\frac{1}{2^s} + \\frac{1}{4^s} + \\frac{1}{8^s} + \\dots\\right)",
                meaning: "Ujemna pochodna logarytmu tego czynnika: przypisuje wagę ln 2 każdej potędze dwójki, czyli dokładnie listę skoków naszego licznika z tłumieniem przez nˢ.",
                lesson: { to: "/lekcja/pp2026-lo-4-matematyka-rozszerzony/pochodna-funkcji-sens-geometryczny-i-fizyczny", label: "Sens pochodnej funkcji" },
              },
            ]}
          />
          <p>Tak samo działa każda liczba pierwsza. Tutaj bierzemy rzeczywiste s większe od 1.</p>
        </Aside>
        <Lesson to="/lekcja/pp2026-lo-3-matematyka-rozszerzony/szereg-geometryczny-zbieznosc-i-suma">Jak dodać nieskończenie wiele wyrazów?</Lesson>
      </>,
      sources: [{ label: "NIST · definicja funkcji dzeta i iloczyn Eulera", url: "https://dlmf.nist.gov/25.2" }],
    },
    {
      id: "prosta-krytyczna",
      title: "Czy wszystkie zera leżą na jednej prostej?",
      body: <>
        <p>Zamiast 2 wpisz w wykładniku 3. Dostajesz ζ(3). Zmień wykładnik na 1,5. Suma nadal ma skończoną wartość. To pozwala wzmacniać lub tłumić kolejne składniki sumy. A gdyby można je było jeszcze obracać, jak wskazówki zegara? W tym celu do wykładnika dodamy drugą współrzędną. Jeśli nie znasz jeszcze liczb zespolonych, rozwiń najpierw krótkie wyjaśnienie poniżej.</p>
        <Aside title="Jak liczba może mieć dwie współrzędne?">
          <p>Liczba zespolona x + yi to punkt na płaszczyźnie z regułami dodawania i mnożenia. Poziomo odkładasz część rzeczywistą x, pionowo urojoną y. Jednostka i spełnia i² = −1. Mnożenie przez i obraca punkt o ćwierć obrotu w lewo.</p>
          <p>Co robi taki wykładnik? W wyrazie <MathTex tex="\frac{1}{n^{x + yi}}" hint="Część rzeczywista x zmniejsza długość strzałki jak 1/nˣ, a część urojona y obraca ją wokół zera — dzięki temu strzałki potrafią się wzajemnie znosić." /> liczba x ustala długość strzałki, a y wpływa na jej kierunek. Strzałki mogą się wzajemnie znosić.</p>
        </Aside>
        <p>Dla <Term definition="Oznaczamy ją zwykle literą x. To pierwsza współrzędna punktu na płaszczyźnie liczb zespolonych.">części rzeczywistej</Term> większej od 1 możemy liczyć sumę jak poprzednio. Dalej matematycy przedłużają funkcję inną metodą. Interesują nas miejsca, gdzie tak przedłużona funkcja daje zero.</p>
        <Lab title="Zielone punkty to pierwsze znane zera nad osią">
          <CriticalLine />
        </Lab>
        <p>Dlaczego szukamy miejsc, w których wszystko się znosi? Każde takie zero niesie informację o jednej składowej wahań, które przed chwilą oglądaliśmy na wykresie schodów.</p>
        <p><strong>Hipoteza Riemanna</strong> mówi, że w całym pasie między 0 a 1 każde zero ma pierwszą współrzędną ½. Zobaczyliśmy pięć takich zer. Teza dotyczy nieskończenie wielu.</p>
        <Aside title="Dlaczego nie można po prostu zsumować wyrazów w tym pasie?">
          <p>Wyobraź sobie sumę 1 + t + t² + … Dla |t| &lt; 1 daje <MathTex tex="\frac{1}{1 - t}" />. Gdy t = 2, ułamek ma sens, choć szereg rośnie bez końca. Obliczamy wtedy wartość przedłużonej funkcji. Podobne rozróżnienie obowiązuje dla dzety. Jej przedłużenie wymaga bardziej złożonego wzoru.</p>
        </Aside>
      </>,
      sources: [
        { label: "LMFDB · współrzędne pięciu zer", url: "https://www.lmfdb.org/zeros/zeta/list?N=0&limit=5" },
        { label: "NIST · zera funkcji dzeta", url: "https://dlmf.nist.gov/25.10" },
        erh,
      ],
    },
    {
      id: "fale",
      title: "Dlaczego akurat prosta ½?",
      body: <>
        <p>Wróćmy do wahań wokół prostej. Podobnie jak dźwięk można rozłożyć na tony, tak odchylenia naszych schodów można opisać sumą fal i kilkoma poprawkami. W tym rozkładzie każdej parze zer, jednemu nad osią i drugiemu pod nią, odpowiada jedna fala.</p>
        <p><strong>Wysokość</strong> zera mówi, jak szybko fala oscyluje w skali logarytmicznej. <strong>Położenie w poziomie</strong> mówi, jak szybko rośnie jej amplituda, czyli maksymalne wychylenie fali. Przy współrzędnej ½ rośnie jak x<sup>½</sup>, czyli √x.</p>
        <p>Podzielmy falę przez √x. Wtedy wzrost dokładnie się znosi. Co by się stało, gdyby przesunąć zero zaledwie o jedną dziesiątą w prawo?</p>
        <Lab title="Jedna para zer, od 1 do miliona"><ZeroWave /></Lab>
        <p>Dla współrzędnej 0,6 amplituda tej fali przy milionie byłaby prawie 4 razy większa niż dla ½. Przy bilionie byłaby prawie 16 razy większa. Małe przesunięcie punktu oznacza zmianę, której znaczenie rośnie wraz z zakresem liczenia.</p>
        <p>Hipoteza Riemanna daje dla całego odchylenia granicę rzędu <MathTex tex="\sqrt{x} \cdot (\ln x)^2" hint="Ta granica rośnie nieco szybciej niż samo √x, ale nieporównanie wolniej niż x — dlatego względny błąd w przybliżeniu liczby liczb pierwszych maleje do zera." />. Wyznacza, jak duży błąd trzeba dopuścić w przybliżeniu. Konkretne odstępy między kolejnymi liczbami pierwszymi nadal bywają bardzo różne.</p>
        <Aside title="Dlaczego w ogóle interesują nas zera?">
          <p>Skoki schodów można zakodować, mierząc względne tempo zmian funkcji dzeta. W tym rachunku dzielimy pochodną funkcji przez wartość samej funkcji. W pobliżu zera ten iloraz staje się ogromny.</p>
          <p>Przykład. Dla prostej f(s) = s − 3 tempo zmian wynosi 1, więc <MathTex tex="\frac{f'(s)}{f(s)} = \frac{1}{s - 3}" hint={<>Pochodna f'(s) mierzy chwilowe tempo zmian funkcji. Dzieląc ją przez f(s), wzmacniamy miejsca, w których f(s) zbliża się do zera. <Lesson to="/lekcja/pp2026-lo-4-matematyka-rozszerzony/pochodna-funkcji-sens-geometryczny-i-fizyczny">Sens pochodnej funkcji</Lesson></>} />. Im bliżej trójki, tym wyraźniejszy ślad zera.</p>
          <p>Gdy matematycy odwracają rachunek, żeby odzyskać sumę wag, właśnie takie szczególne miejsca wnoszą osobne składniki. Osobliwość dzety w punkcie 1 odpowiada za prostą x. Nietrywialne zera odpowiadają za fale.</p>
        </Aside>
        <Aside title="Jaki wzór rysuje falę?">
          <p>Niech zero leży w punkcie ρ = β + iγ. We wzorze na sumę wag wnosi ono składnik:</p>
          <Formula
            tex="-\frac{x^{\rho}}{\rho}, \qquad \rho = \beta + i\gamma"
            parts={[
              {
                tex: "\\beta",
                meaning: <>Pozioma współrzędna zera: decyduje, jak szybko rośnie amplituda fali (x<sup>β</sup>). Na prostej krytycznej daje dokładnie √x.</>,
              },
              {
                tex: "\\gamma",
                meaning: "Wysokość zera nad osią: wyznacza częstość drgań fali w skali ln x (dla pierwszego zera około 14,135).",
              },
              {
                tex: "x^{\\rho}",
                meaning: <>Obracająca się strzałka o długości x<sup>β</sup> i kącie obrotu γ · ln x.</>,
              },
              {
                tex: "\\frac{1}{\\rho}",
                meaning: "Zmniejsza skalę i przesuwa fazę fali, więc zera położone wyżej wnoszą słabsze fale.",
              },
            ]}
          />
          <p>Zero po drugiej stronie osi daje lustrzane odbicie. Po dodaniu obu strzałek pionowe części się znoszą. Na wykresie widzisz pozostałą część poziomą podzieloną przez √x. Kolejne równe odcinki osi poziomej oznaczają ten sam mnożnik x.</p>
          <p>Do odtworzenia schodów potrzeba całej sumy z odpowiednim przejściem do granicy. W samym miejscu skoku wzór daje średnią wartości przed i po skoku.</p>
        </Aside>
      </>,
      sources: [primeSource, {
        label: "Montgomery i Vaughan · wkład zer w odchylenia, rozdział 13",
        url: "https://personal.science.psu.edu/rcv4/personal/Publications/MNTI/17.0_pp_419_451_Conditional_estimates.pdf",
      }],
    },
    {
      id: "wazenie-pierwszych",
      title: "Jak tensor pomaga policzyć liczby pierwsze?",
      body: <>
        <p>Jak wykluczyć falę, która rośnie zbyt szybko? Potrzebujemy ograniczenia sumy wag. Zacznijmy od prostszego ograniczenia.</p>
        <p>Spróbuj znaleźć dodatnią liczbę całkowitą do 100, która dzieli się przez 2, 3, 5 i 7. Nie uda się. Najmniejsza możliwa to 2 · 3 · 5 · 7 = 210. <strong>Każdy wymagany dzielnik pierwszy podnosi dolną granicę.</strong></p>
        <Check question="Co jeśli wymagamy, by liczba dzieliła się przez kwadraty 2, 3 i 5?"
          options={["Wystarczy 30", "Wystarczy 4 + 9 + 25", "Potrzeba co najmniej 900"]} correct={2}
          explanation="W rozkładzie muszą wystąpić dwie dwójki, dwie trójki i dwie piątki. Ich iloczyn to 30²." />
        <p>Po zlogarytmowaniu mnożenie zmienia się w dodawanie. Każda liczba pierwsza p wnosi teraz wagę ln p za każde swoje wystąpienie. Ograniczając rozmiar liczby, ograniczamy sumę wag.</p>
        <h2>Jak to się łączy z zerami?</h2>
        <p>W rozumowaniu OpenAI zero <strong>w pasie, ale poza środkową prostą</strong>, zdradziłoby się nadmiarem łącznej wagi liczb pierwszych w starannie dobranych przedziałach. Autorzy używają tam wag <MathTex tex="\frac{\ln p}{p}" hint="Waga pojedynczego skoku ln p podzielona przez samą liczbę p — odzwierciedla wkład liczby pierwszej w gęstość dzielników." />.</p>
        <p>Zwykła liczba daje zbyt luźne oszacowanie. Autorzy rozmieszczają indeksy tensora na płaszczyźnie. Położenie podpowiada im, które składniki sumy zachować, by wzmocnić wkład wybranych liczb pierwszych i zarazem kontrolować rozmiar całości. Uzyskana górna granica ma wykluczyć taki nadmiar. To pomysł na <Term definition="Przyjmij na chwilę, że teza jest fałszywa. Jeśli wynika stąd niemożliwość, trzeba odrzucić to założenie.">dowód przez sprzeczność</Term>.</p>
        <Lab title="Model tempa wzrostu. Co zmieni przesunięcie progu?"><ContradictionScale /></Lab>
        <Aside title="Co rozszerza hipoteza ERH?">
          <p>Do liczb wymiernych można dołączyć na przykład √2. Liczby postaci a + b√2 dla wymiernych a i b nadal można dodawać, odejmować, mnożyć i dzielić przez niezerowe elementy. To przykład ciała liczbowego.</p>
          <p>Dla każdego takiego skończonego rozszerzenia liczb wymiernych istnieje odpowiednik dzety zwany funkcją dzeta Dedekinda. Rozszerzona hipoteza Riemanna (ERH) z tej pracy stawia ten sam warunek o prostej ½ dla wszystkich tych funkcji. Jeśli zostajemy przy samych liczbach wymiernych, dostajemy klasyczną hipotezę Riemanna.</p>
        </Aside>
      </>,
      sources: [erh],
    },
  ],
};
