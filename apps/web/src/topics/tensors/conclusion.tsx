import { PriceTest, ProofScope } from "./conclusionLabs";
import { Hull } from "./geometryLabs";
import { Aside, Check, Lab, Lead, MathTex, Takeaway, type Chapter } from "../lesson";

const repository = "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676";

export const conclusion: Chapter = {
  id: "wnioski",
  opening: "Na wykresie łatwo było zobaczyć, jak rośnie fala. Znacznie trudniej wykazać, że przyjęty wzór opisuje dokładnie tę wielkość, o którą pytaliśmy. Wróćmy do geometrii i sprawdźmy, co naprawdę wynika z obliczonej ceny.",
  title: "Co daje ta geometria?",
  steps: [
    {
      id: "koszt-kopii",
      title: "Czy czwarty punkt zawsze zwiększa koszt?",
      body: <>
        <Lead><p>W jednym miejscu naszej opowieści da się prześledzić całą drogę od rysunku przez rachunek aż do wniosku o tym, czego nie zdoła zrobić żaden algorytm z rozważanej klasy. Wystarczy przesunąć jeden punkt na płaszczyźnie.</p></Lead>
        <p>Trzy ekrany mają zawsze pokazywać ten sam kolor. Rozważmy cztery możliwości. Możemy je oznaczyć parami bitów 00, 01, 10 i 11. Każdy z dwóch bitów trzeba uzgodnić między wszystkimi trzema ekranami.</p>
        <p>Zaznaczmy ekrany w wierzchołkach trójkąta o bokach 6, 8 i 10. W naszej płaskiej wycenie jeden wspólny bit kosztuje połowę obwodu, czyli (6 + 8 + 10) ÷ 2 = 12. Dwa niezależne bity kosztują 24. Dodajmy teraz czwarty ekran. Wciąż wystarczają te same dwa bity. Czy pozostanie też ta sama cena?</p>
        <Aside title="Co się zmieni, gdy kolorów będzie tylko trzy?">
          <p>Jeśli każdy kolor ma mieć kod tej samej długości, potrzebujemy dwóch bitów na kolor. Jeden kod pozostaje wolny. Zapiszmy teraz pięć kolejnych wyborów jednym kodem. Możliwych sekwencji jest 3⁵ = 243, więc osiem bitów wystarczy, bo 2⁸ = 256. Na jeden wybór przypada 8 ÷ 5 = 1,6 bitu.</p>
          <p>Tu zysk pochodzi z lepszego wykorzystania kodów. W rachunku dla wielu kopii tensora dopuszczamy także wspólne przekształcenia wszystkich kopii. Takie przekształcenia mogą dać oszczędności nawet wtedy, gdy żadnego zaokrąglenia nie było.</p>
        </Aside>
        <p>Zacznijmy od punktu D wewnątrz trójkąta. Oświetlajmy figurę z różnych stron. W każdym kierunku cień D mieści się w cieniu trójkąta. Żaden pomiar szerokości się nie zmienił, więc ich średnia i obliczona z niej cena także pozostały takie same.</p>
        <Lab title="Przesuń czwartą stację i porównaj cenę czterech kolorów"><Hull double /></Lab>
        <p>Po przekroczeniu boku AC czwarty punkt wydłuża cień w niektórych kierunkach. Jeśli z wybranej strony różnicy nie widać, zmień kąt padania światła. W skrajnym położeniu D zewnętrzny obrys jest prostokątem o bokach 6 i 8. Połowa obwodu wynosi 14. Koszt uzgodnienia dwóch bitów wzrósł do 28.</p>
        <Takeaway title="Co właściwie wzrosło z 24 do 28?"><p>Na wszystkich ekranach wciąż mamy do wyboru cztery kolory. Zmieniło się położenie jednego punktu, a wraz z nim geometryczna wycena tej samej zgodności. Teraz możemy jej użyć, żeby sprawdzić, czy podane zasoby wystarczą.</p></Takeaway>
      </>,
      questions: <>
          <Check
          question="Ile kosztuje ta zgodność czterech kolorów na płaszczyźnie?"
          options={["12", "24", "48"]}
          correct={1}
          explanation="Wybór jednego z czterech kolorów to dwie kopie wspólnego bitu. Każdy bit kosztuje połowę obwodu, czyli 12, więc razem cena wynosi 2 · 12 = 24."
        />
          <Check
          question="Co stanie się z ceną po dodaniu czwartej stacji w środku trójkąta?"
          options={["Zostanie taka sama.", "Wzrośnie o jedną trzecią.", "Podwoi się."]}
          correct={0}
          explanation="Nowa stacja nie wprowadza żadnego nowego wyboru i leży wewnątrz dotychczasowej otoczki wypukłej. Żaden cień figury nie wydłuży się ani o milimetr, więc cena pozostaje równa 24."
        />
      </>,
    },
    {
      id: "granica",
      title: "Kiedy można odrzucić algorytm, nie znając jego instrukcji?",
      body: <>
        <Lead><p>Cofnijmy punkt D do wnętrza trójkąta. Nasz cel ma znów cenę 24. Ktoś twierdzi, że potrafi uzyskać tę zgodność, zaczynając od połączeń o łącznej cenie 20. Co musiałoby się wydarzyć po drodze?</p></Lead>
        <p>Gdyby po każdym działaniu zapisywać cenę, gdzieś na liście musiałby pojawić się pierwszy wzrost. Inaczej od 20 nigdy nie doszlibyśmy do 24.</p>
        <p>Właśnie takiego kroku zabrania twierdzenie o wycenie. Każde dozwolone lokalne przekształcenie liniowe może cenę zachować lub obniżyć. Wystarczyło znaleźć jedną wycenę, dla której cel kosztuje więcej niż zasoby. Wniosek obejmuje dowolną liczbę kroków i każdą ich kolejność.</p>
        <Lab title="Sprawdź, kiedy nierówność wyklucza metodę, a kiedy milczy"><PriceTest /></Lab>
        <p>Ustaw teraz 30. Przejście od 30 do 24 byłoby zgodne z tą nierównością. Jakie działania miałyby je zrealizować? Z liczb 30 i 24 tego nie odczytamy. Może się nawet okazać, że przy innym rozmieszczeniu punktów te same zasoby zostaną wycenione niżej niż cel. Jedna taka przeszkoda wystarczy, by wykluczyć przekształcenie.</p>
        <h2>Dlaczego w pracy o macierzach potrzebne są dwa wyniki?</h2>
        <p>Wyobraźmy sobie, że umiemy mnożyć macierze o boku n, wykonując co najwyżej stałą razy <MathTex tex="n^{2{,}3}" /> działań. Osobny argument wyklucza każdy wykładnik poniżej 2,2. Co wiemy o 2,25? Mieści się w luce między wynikami. Oba mogłyby być prawdziwe, a my wciąż nie wiedzielibyśmy, czy 2,25 da się osiągnąć.</p>
        <p>W pracach o macierzach autorzy podają dwa wyniki. Przedstawiają konstrukcje z wykładnikami dowolnie bliskimi 9/4 od góry i argument wykluczający każdy mniejszy wykładnik. Jeśli oba rozumowania obejmują ten sam model, wyznaczają jego granicę. Samo zbliżanie się do 9/4 nie gwarantuje jeszcze jednego algorytmu osiągającego dokładnie ten wykładnik.</p>
        <p>W zapisie formalnym rozważane są kwadratowe macierze i działania arytmetyczne bez dzielenia. Traktujemy wpisy jako zmienne. Dla każdego pola wyniku po rozwinięciu rachunku musi wyjść właściwy wielomian z tymi samymi współczynnikami. To wymóg znacznie silniejszy od zgodności na wybranych danych pomiarowych.</p>
        <p>Wróćmy do metody Strassena. Przy małych tabelach dodatkowe sumy kosztowały więcej niż zaoszczędzone mnożenia. Podobnie tutaj sam wykładnik nie mówi, przy jakim rozmiarze tabel nowa metoda się opłaci ani ile czasu zajmie przenoszenie danych w pamięci.</p>
        <Takeaway title="Dwa kierunki dowodu"><p>Konstrukcja mówi, ile działań wystarczy. Ograniczenie dolne mówi, ilu nie da się uniknąć. Żeby wnioski mogły się spotkać, trzeba w obu dowodach tak samo rozumieć słowa „działanie” i „poprawny wynik”.</p></Takeaway>
      </>,
      questions: <>
          <Check
          question="A gdyby połączenia na wejściu kosztowały 30, czy mielibyśmy pewność, że urządzenie potrafi zbudować cel o cenie 24?"
          options={["Tak, bo zostaje zapas 6.", "Nie – ta jedna wycena po prostu go nie wyklucza."]}
          correct={1}
          explanation="Jedna nierówność wystarcza do wykazania niemożliwości, gdy wejście jest tańsze od celu. Jej spełnienie nie daje jeszcze przepisu na algorytm ani nie gwarantuje, że inna wycena z widma nie zablokuje przekształcenia."
        />
      </>,
    },
    {
      id: "co-sprawdzil-komputer",
      title: "Co naprawdę sprawdził komputer?",
      body: <>
        <Lead><p>Przy granicy 9/4 jedno słowo w treści twierdzenia może zmienić odpowiedź. Czy dopuszczamy dzielenie? Czy szukamy wyniku dokładnego? Gdy w opisie pracy czytamy, że komputer sprawdził dowód, skąd wiadomo, na które z tych pytań odpowiedział?</p></Lead>
        <p>Zobaczmy, jak łatwo zawęzić treść twierdzenia. Chcemy wykazać, że suma dwóch dowolnych liczb nieparzystych jest parzysta. Rachunek <MathTex tex="n+n=2n" /> jest bezbłędny. Obejmuje 3 + 3 i 5 + 5. Gdzie zmieści się w nim 3 + 5?</p>
        <p>Dajmy obu liczbom osobne oznaczenia. Każda nieparzysta liczba całkowita jest o jeden większa od pewnej wielokrotności dwójki. Zapiszmy więc składniki jako 2k + 1 i 2m + 1. Ich suma to <MathTex tex="2(k+m+1)" />. Możemy wybrać k i m niezależnie, a dwójka przed nawiasem zostanie.</p>
        <Lab title="Porównaj, które pary liczb obejmuje każdy z dwóch wzorów"><ProofScope /></Lab>
        <p>W systemie <strong>Lean</strong> zapisuje się twierdzenie i jego dowód w języku o ściśle określonych regułach. Jeśli zapiszemy ogólne twierdzenie, sam rachunek n + n nie wystarczy do jego zatwierdzenia. Jeżeli jednak zawęzimy już samo twierdzenie do par identycznych liczb, taki dowód przejdzie. Komputer nie widzi pytania, które mieliśmy w głowie.</p>
        <p>Dlatego trzeba przeczytać także definicje i założenia. Czy zarezerwowane dla dwóch macierzy zmienne są niezależne? Które operacje wolno wykonywać? Czy twierdzenie dotyczy pojedynczego rozmiaru tabeli, czy granicy tempa wzrostu?</p>
        <h2>Jak czytać doniesienia o tych pracach?</h2>
        <p>W opisie formalizacji geometrii autorzy wskazują konstrukcję wycen w dowolnej skończonej liczbie wymiarów. W tekście pracy rozważają też nieskończenie wiele wymiarów. Ten ostatni przypadek wykracza poza opisany zakres kontroli formalnej.</p>
        <p>Dla macierzy raport dotyczy równości ω = 9/4 w opisanym wyżej modelu bez dzielenia. Przejście od tego zdania do twierdzeń o konkretnych rozmiarach macierzy lub innych rodzajach operacji wymaga dalszych argumentów.</p>
        <p>Andrew Sutherland z MIT opublikował osobne raporty dotyczące abc, rozszerzonej hipotezy Riemanna i hipotezy Schanuela. Opisują pomyślne niezależne sprawdzenie wskazanych twierdzeń formalnych. Ocena, czy definicje w każdym szczególe odpowiadają pytaniom znanym z literatury, wymaga też lektury matematycznej.</p>
        <Aside title="Dlaczego w raporcie dotyczącym Schanuela pojawia się wzmianka o braku pamięci?">
          <p>W jednej dodatkowej próbie weryfikator miał ponownie sprawdzić wszystkie zależności w jednym procesie. Zabrakło pamięci, więc ta próba nie dała rozstrzygnięcia. Pozostałe kontrole, w tym sprawdzenie przez drugi weryfikator, opisano osobno. Wynik każdej z nich odnosi się do konkretnej wykonanej procedury.</p>
        </Aside>
        <Takeaway title="Co zostaje, gdy zasłonimy wszystkie działania?"><p>Przez pierwszy filtr przeszło 45 jednostek światła. Gdy zwiększyliśmy przepuszczalność dla czerwieni, wynik wzrósł do 70. Obydwie liczby można wpisać do programu z góry. Od algorytmu oczekujemy jednak, że poda właściwy wynik dla każdego możliwego widma i każdego filtra.</p>
        <p>To wymaganie można zapisać raz, niezależnie od tego, jaką kolejność działań ktoś kiedyś wymyśli. Właśnie temu zapisowi nadaliśmy geometrię. Dlatego z kształtu trójkąta mogliśmy dowiedzieć się czegoś o algorytmie, którego instrukcji nigdy nie widzieliśmy.</p></Takeaway>
      </>,
      questions: <>
          <Check
          question="Której sumy nie obejmuje rachunek n + n = 2n?"
          options={["3 + 3", "3 + 5", "101 + 101"]}
          correct={1}
          explanation="Dowód dotyczy wyłącznie podwojenia tej samej liczby (n + n), podczas gdy zadanie mówi o dwóch dowolnych liczbach nieparzystych. Jeśli w twierdzeniu użyjemy tej samej zmiennej dwa razy, zawęzimy jego zakres już w chwili zapisu."
        />
      </>,
      sources: [
        { label: "OpenAI · pochodzenie materiałów", url: `${repository}/README.md` },
        { label: "OpenAI · zakres Lean dla geometrii i macierzy", url: `${repository}/lean/docs/379.md` },
        { label: "OpenAI · zakres Lean dla teorii przestępności", url: `${repository}/lean/docs/382.md` },
        { label: "MIT · raport o abc", url: "https://math.mit.edu/~drew/abc/" },
        { label: "MIT · raport o ERH", url: "https://math.mit.edu/~drew/erh/" },
        { label: "MIT · raport o hipotezie Schanuela", url: "https://math.mit.edu/~drew/schanuel/" },
      ],
    },
  ],
};
