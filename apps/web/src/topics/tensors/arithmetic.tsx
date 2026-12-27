import { ContradictionScale, PrimeStairs, ZeroWave } from "./primeWaves";
import { type Chapter, Formula, Lab, Aside, Term, Check, Lesson, MathTex, Lead, Takeaway } from "../lesson";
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
  opening: "Ile można zaoszczędzić, jeśli zgodzimy się na wynik przybliżony? Zanim wrócimy do kosztu wspólnego bitu, przyjrzymy się dwóm sposobom mierzenia błędu. W jednym z nich pomyłka o milion może być mniejsza niż pomyłka o jeden.",
  title: "Różne miary bliskości",
  steps: [
    {
      id: "bliskosc-liczb",
      keywords: ["odległość 2-adyczna", "p-adyczna"],
      title: "Jak daleko jest od 1 do 9?",
      body: <>
        <Lead><p>Załóżmy, że obliczenie miało dać 1, a dało 9. Gdyby chodziło o jasność gwiazdy, pomyłka byłaby ogromna. Gdybyśmy potrzebowali tylko reszty z dzielenia przez 8, dostalibyśmy dokładnie to, czego szukamy.</p></Lead>
        <p>Wcześniej umieszczaliśmy w przestrzeni miejsca, w których zapisujemy dane. Tym razem punktami będą same liczby. Ich odległość ma nam powiedzieć, jak długo wyniki pozostają zgodne, gdy żądamy coraz dokładniejszej informacji o resztach.</p>
        <p>Spójrzmy na reszty. Po podzieleniu 9 przez 2 otrzymujemy 4 i resztę 1. Przy dzieleniu przez 4 mamy 2 i resztę 1. Przy dzieleniu przez 8 mamy 1 i resztę 1. Za każdym razem dostajemy taką samą resztę jak przy dzieleniu jedynki. Dopiero dzielenie przez 16 odróżni te liczby.</p>
        <p>Da się to przewidzieć bez wykonywania wszystkich dzieleń. Dwie liczby mają tę samą resztę z dzielenia przez 8 dokładnie wtedy, gdy ich różnica dzieli się przez 8. Tutaj 9 − 1 = 8. Dla pary 65 i 1 różnica wynosi 64, więc zgodność utrzymuje się także przy dzieleniu przez 16, 32 i 64.</p>
        <p>Umówmy się, że różnica nieparzysta daje odległość 1. Za każdą dwójkę w <Lesson to="/lekcja/pp2026-sp-5-matematyka/rozklad-na-czynniki-pierwsze">rozkładzie różnicy na czynniki pierwsze</Lesson> zmniejszamy odległość o połowę. Tak określamy <strong>odległość 2-adyczną</strong>. Od 1 do 2 jest teraz 1, od 1 do 9 jest ⅛, a od 1 do 65 już tylko 1/64. Dwie identyczne liczby mają odległość zero.</p>
        <Lab title="Porównaj zwykłą oś (turkus) i miarę 2-adyczną (bursztyn)">
          <TwoDistances />
        </Lab>
        <h2>Dlaczego wybieramy liczby pierwsze?</h2>
        <p>Chcemy móc przewidzieć rozmiar iloczynu, znając rozmiary czynników. Dla dwójki to działa. W liczbie 12 są dwie dwójki, w 10 jedna. Razem dają trzy dwójki w 120. Odległość iloczynu od zera wynosi więc ¼ · ½ = ⅛.</p>
        <p>Z szóstką mielibyśmy kłopot. Ani 2, ani 3 nie dzielą się przez 6, a ich iloczyn już tak. Nowy czynnik 6 powstałby dopiero w trakcie mnożenia. <Term definition="Liczba naturalna większa od 1 mająca dokładnie dwa dodatnie dzielniki, jedynkę i samą siebie.">Liczba pierwsza</Term> ma tę szczególną własność, że jeśli dzieli iloczyn, musi dzielić przynajmniej jeden z czynników.</p>
        <Takeaway title="Jedna odległość dla każdej liczby pierwszej"><p>Możemy wybrać dowolną liczbę pierwszą p. Każdy czynnik p w różnicy zmniejsza odległość p razy. Jaką informację o jednej liczbie odzyskamy, jeśli zestawimy wszystkie te pomiary?</p></Takeaway>
      </>,
      sources: [padics],
    },
    {
      id: "wzor-iloczynowy",
      title: "Dlaczego po wymnożeniu odległości wychodzi jeden?",
      body: <>
        <Lead><p>Do zera można się zbliżać, idąc coraz dalej w prawo po osi. Wystarczy wypisywać kolejne potęgi dwójki. Gdy zwykła odległość rośnie dwa razy, odległość 2-adyczna maleje dwa razy. Po pomnożeniu obu odległości zawsze dostaniemy 1. Co się stanie, gdy w rozkładzie pojawi się też trójka?</p></Lead>
        <p>Weźmy <MathTex tex="12 = 2^2 \cdot 3" />. Będziemy często mówić o odległości liczby od zera, więc nazwijmy ją krótko <strong>rozmiarem</strong>.</p>
        <p>Na zwykłej osi rozmiar wynosi <strong>12</strong>. W mierze 2-adycznej dwie dwójki w rozkładzie dają <strong>¼</strong>. W mierze 3-adycznej jedna trójka daje <strong>⅓</strong>. Ponieważ w rozkładzie liczby 12 nie ma piątki, siódemki ani żadnej większej liczby pierwszej, wszystkie pozostałe miary <MathTex tex="p" />-adyczne wynoszą dokładnie <strong>1</strong>.</p>
        <p className="arith-equation">12 · ¼ · ⅓ · 1 · 1 · … = <strong>1</strong></p>
        <p>Każdy z czynników liczby 12 skrócił się ze swoją odwrotnością. Podzielmy teraz 12 przez 5. Na osi rozmiar zmalał pięciokrotnie. Jak musi się zmienić rozmiar 5-adyczny, żeby po pomnożeniu ułamka przez 5 odtworzyć 12? Skoro mnożenie przez 5 zmniejsza ten rozmiar pięciokrotnie, dzielenie przez 5 musi go pięciokrotnie zwiększyć.</p>
        <p className="arith-equation">12/5 · ¼ · ⅓ · 5 · 1 · … = <strong>1</strong></p>
        <p>To samo rozumowanie działa dla każdego czynnika w liczniku i w mianowniku. Zmiana znaku zachowuje wszystkie odległości od zera. Otrzymaliśmy <strong>wzór iloczynowy</strong> dla każdej niezerowej liczby wymiernej. W zapisie poniżej symbol ∞ oznacza pomiar na zwykłej osi.</p>
        <Formula
          tex="|x|_\infty \cdot \prod_{p} |x|_p = 1"
          parts={[
            {
              tex: "|x|_\\infty",
              label: "zwykły rozmiar",
              meaning: "Klasyczna wartość bezwzględna liczby x na osi liczbowej (np. dla 12 wynosi 12, dla −12/5 wynosi 12/5).",
            },
            {
              tex: "|x|_p",
              label: "miara p-adyczna",
              meaning: "Rozmiar x względem liczby pierwszej p: czynnik pᵏ w liczniku daje 1/pᵏ, a czynnik pᵏ w mianowniku ułamka daje pᵏ.",
              lesson: { to: "/lekcja/pp2026-sp-5-matematyka/rozklad-na-czynniki-pierwsze", label: "Rozkład na czynniki pierwsze" },
            },
            {
              tex: "\\prod_{p}",
              label: "iloczyn po pierwszych",
              meaning: "Mnożymy wyniki ze wszystkich liczb pierwszych p = 2, 3, 5, 7, … Prawie wszystkie są równe 1, więc iloczyn ma tylko skończenie wiele nietrywialnych czynników.",
            },
            {
              tex: "= 1",
              label: "zawsze równy 1",
              meaning: "Dla każdej niezerowej liczby wymiernej x zyski i straty w różnych miarach znoszą się co do joty.",
            },
          ]}
        />
        <Lab title="Sprawdź, jak czynniki znoszą się we wzorze iloczynowym"><ProductRule /></Lab>
        <p>Dlaczego wykluczyliśmy zero? Jest jedyną liczbą wymierną, której wszystkie rozmiary są mniejsze od jedynki. Dla każdej innej liczby już jeden wynik mniejszy od 1 wymusza gdzieś wynik większy od 1. Inaczej iloczyn byłby mniejszy od 1.</p>
        <Takeaway title="Które pomiary wystarczą?"><p>Chcemy wykryć, czy w wyniku obliczeń pozostał choćby drobny błąd. Wzór mówi, że jedna z miar na pewno go ujawni. Kiedy wystarczy sprawdzić tylko dwie?</p></Takeaway>
      </>,
      questions: <>
          <Check
          question="Liczba 18 ma miarę 2-adyczną równą ½. Jakiej miary 3-adycznej brakuje, żeby cały iloczyn wyniósł 1?"
          options={["⅓", "1/9", "9"]}
          correct={1}
          explanation="Mamy 18 = 2 · 3², więc dwie trójki w liczniku dają miarę 3-adyczną 1/9. Sprawdźmy iloczyn: 18 · ½ · 1/9 = 1."
        />
      </>,
      sources: [padics],
    },
    {
      id: "dwa-bledy",
      title: "Ile można zyskać, dopuszczając błąd?",
      body: <>
        <Lead><p>Dowód, że dokładny wynik wymaga wielu działań, pozostawia otwarte ważne pytanie. Czy znacznie tańsza metoda mogłaby dać wynik tak bliski prawdziwemu, że po zaokrągleniu różnica byłaby niewidoczna?</p></Lead>
        <p>Jeśli w jednym polu zamiast 1 zapiszemy 1 + 1/64, zwykły błąd wyniesie 1/64. W mierze 2-adycznej sześć dwójek w mianowniku daje rozmiar 64. Czy można tak dobrać błąd, żeby obie miary dały wynik poniżej 1?</p>
        <p>Przy dowolnych ułamkach można. Wystarczy 8/1001. Na osi to mniej niż 0,01, a w mierze 2-adycznej dokładnie ⅛. We wzorze iloczynowym brakujące czynniki znajdziemy w mianowniku. To 7, 11 i 13.</p>
        <p>W skończonym zapisie dwójkowym po przecinku występują połówki, ćwiartki, ósme części i tak dalej. Każda taka liczba jest ułamkiem postaci <MathTex tex="m/2^b" />. Różnica dwóch takich liczb też ma tę postać, bo za wspólny mianownik możemy wziąć większą potęgę dwójki.</p>
        <p>Skróćmy ułamek opisujący niezerowy błąd. Jeśli został mianownik <MathTex tex="2^b" /> większy od 1, licznik jest nieparzysty i rozmiar 2-adyczny wynosi <MathTex tex="2^b" />. Jeśli został mianownik 1, na osi mamy niezerową liczbę całkowitą. W obu przypadkach przynajmniej jeden pomiar da wynik równy 1 lub większy.</p>
        <h2>A gdyby rozdzielić błąd na dwa składniki?</h2>
        <p>Żądanie, by ten sam błąd był mały w obu miarach, wymusiłoby więc dokładność. Autorzy preprintu dopuszczają więcej swobody. Każdy składnik wolno ocenić inną miarą. Zobaczmy, jak wiele to zmienia, gdy zamiast 1 dostajemy 9 + 1/64.</p>
        <p className="arith-equation">(9 + 1/64) − 1 = <strong>8 + 1/64</strong> = 513/64</p>
        <p>Ósemkę ocenimy w mierze 2-adycznej, w której ma rozmiar ⅛. Ułamek 1/64 ocenimy na osi. Oba wyniki są małe. Tymczasem suma 8 + 1/64, czyli rzeczywisty błąd, przekracza 8 na osi i ma rozmiar 64 w mierze 2-adycznej, bo licznik 513 jest nieparzysty.</p>
        <Lab title="Zmieniaj potęgę dwójki i obserwuj oba składniki błędu">
          <SplitError />
        </Lab>
        <p>Im większy wykładnik q, tym mniejszy rozmiar 2-adyczny pierwszego składnika. Jednocześnie cała suma oddala się na osi od zera. Taki warunek daje więc twórcy algorytmu znacznie więcej swobody niż zwykłe zaokrąglanie.</p>
        <h2>Czy dzięki tej swobodzie można taniej odtworzyć wspólny bit?</h2>
        <p>Wróćmy do trzech punktów w wierzchołkach trójkąta równobocznego o boku 1. Dla dokładnej zgodności bitu we wszystkich trzech punktach otrzymaliśmy koszt równy połowie obwodu, czyli 1,5.</p>
        <p>Teraz przybliżamy całą tabelę opisującą zgodność wielu bitów. W każdym polu dopuszczamy sumę dwóch błędów. Pierwszy ma być mały 2-adycznie, a rozmiar drugiego oceniamy na zwykłej osi łącznie dla całej tabeli, względem rozmiaru celu. Autorzy podają, że przy poniższych ograniczeniach koszt w przeliczeniu na bit wciąż nie może spaść poniżej 1,5.</p>
        <Aside title="Jakie ograniczenia nakładamy na przybliżenia?">
          <p>Bierzemy <MathTex tex="n" /> kopii wspólnego bitu i budujemy przybliżenie, sumując wyniki lokalnych przekształceń połączeń między parami punktów. Liczba składników może rosnąć wraz z <MathTex tex="n" />, ale jej logarytm podzielony przez <MathTex tex="n" /> ma dążyć do zera.</p>
          <p>Wpisy przybliżenia mają postać <MathTex tex="\frac{m}{2^b}" hint="Liczba całkowita m podzielona przez potęgę dwójki – dokładność zapisu dwójkowego." /> (dla całkowitego <MathTex tex="m" />). Jeśli pierwszy błąd dzieli się w każdym polu przez <MathTex tex="2^q" />, to zakładamy <MathTex tex="\frac{b}{q} \to 0" hint={<>Iloraz b/q zbliża się do zera, czyli wykładnik b potrzebny do zapisu przybliżenia staje się znikomy wobec q. Podzielność przez 2 do potęgi q ogranicza rozmiar 2-adyczny błędu z góry przez 1/2 do potęgi q. <Lesson to="/lekcja/pp2026-lo-3-matematyka-rozszerzony/granica-ciagu-i-arytmetyka-granic">Granica ciągu</Lesson></>} />. Wielkość drugiego błędu mierzymy jako długość wektora wszystkich wpisów podzieloną przez długość celu – ten iloraz również ma zmierzać do zera.</p>
        </Aside>
        <Aside title="Jak wzór iloczynowy przenosi się na tensory (porównanie adeliczne)?">
          <p>Dla pojedynczej liczby wymiernej wzór iloczynowy daje iloczyn równy 1, czyli po zlogarytmowaniu sumę równą 0. W towarzyszącej pracy o porównaniu adelicznym autorzy zestawiają pomiary całego tensora w różnych miarach (zwykłej i <MathTex tex="p" />-adycznych) z jego globalną wyceną. Różnicę między nimi kontroluje tak zwana wysokość tensora – miara tego, jak dużych liczb potrzeba do zapisu jego współczynników.</p>
        </Aside>
        <Takeaway title="Co pokazał rachunek dla jednego pola?"><p>Rozdzielenie błędu naprawdę poszerza zbiór dopuszczalnych odpowiedzi. Utrzymanie tej samej granicy kosztu dla całych tabel wymaga osobnego twierdzenia. Z samego wzoru iloczynowego dla liczb nie da się odczytać wartości 1,5.</p></Takeaway>
      </>,
      sources: [
        paper("OpenAI · Arithmetic tensor geometry, wniosek 1.2", "Arithmetic-tensor-geometry-December-11-2026"),
        paper("OpenAI · porównanie adeliczne", "Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026"),
      ],
    },
    {
      id: "hipoteza-abc",
      title: "Co dodawanie robi z czynnikami pierwszymi?",
      body: <>
        <Lead><p>W poprzednim przykładzie każdą część błędu umieliśmy zmierzyć osobno, a po dodaniu musieliśmy zacząć rachunek od początku. W tej różnicy między dodawaniem a mnożeniem kryje się jeden z najtrudniejszych problemów teorii liczb.</p></Lead>
        <p>Pomnóżmy 32 przez 49. Zanim policzymy wynik, znamy już cały jego rozkład na czynniki pierwsze. Z 32 weźmiemy pięć dwójek, z 49 dwie siódemki. Dodajmy teraz te same liczby. Otrzymamy 81, czyli cztery trójki. W rozkładzie sumy pojawiła się liczba pierwsza, której nie było w żadnym ze składników.</p>
        <p>Spójrzmy na całą równość <MathTex tex="2^5+7^2=3^4" />. Jak wielkie liczby mogą wystąpić w takim dodawaniu, jeśli pozwolimy sobie dowolnie wiele razy powtarzać te same czynniki pierwsze? Bez żadnego ograniczenia łatwo byłoby zapisać <MathTex tex="2^k+2^k=2^{k+1}" /> i zwiększać k bez końca. Dlatego wyłączymy przypadki, w których całe równanie da się skrócić.</p>
        <p>Weźmy dodatnie liczby całkowite a, b i c spełniające <MathTex tex="a+b=c" /> bez <Lesson to="/lekcja/pp2026-sp-5-matematyka/nwd-i-nww">wspólnego dzielnika</Lesson> większego od 1. Pomnóżmy wszystkie występujące w nich liczby pierwsze, każdą tylko raz. Ten iloczyn nazywamy <strong>radykałem</strong> liczby abc. Dla 32 + 49 = 81 wynosi on 2 · 7 · 3 = 42.</p>
        <p>Czy taki zapis naprawdę coś nam mówi o wielkości sumy? Skreśliliśmy przecież wszystkie informacje o wykładnikach. W przykładzie już sama suma 81 jest niemal dwa razy większa od 42.</p>
        <Lab title="Skreśl powtórki potęg i porównaj sumę c z radykałem">
          <Radical />
        </Lab>
        <p>Można znaleźć trójki, dla których iloraz sumy i radykału jest dowolnie duży. Spróbujmy więc dopuścić nieco szybszy wzrost po prawej stronie nierówności. Podnieśmy radykał do potęgi 1,001. Teraz pytamy, czy po tej jednej zmianie da się już ograniczyć iloraz przez jakąś stałą K.</p>
        <p>Według <strong>hipotezy abc</strong> wystarczy dowolnie małe zwiększenie wykładnika. Najpierw wybieramy liczbę <MathTex tex="\varepsilon > 0" />. Potem wolno nam dobrać jedną stałą K. Od tej chwili musi ona wystarczyć dla wszystkich rozważanych trójek.</p>
        <Formula
          tex="c \le K \cdot \operatorname{rad}(abc)^{1 + \varepsilon}"
          parts={[
            {
              tex: "c",
              label: "suma a + b",
              meaning: "Większa liczba w równaniu a + b = c, gdzie a, b, c są dodatnimi liczbami całkowitymi bez wspólnego dzielnika większego od 1.",
            },
            {
              tex: "K",
              label: "wspólna stała",
              meaning: "Jedna stała zależna wyłącznie od wybranego ε – może być astronomicznie duża, ale musi zadziałać dla wszystkich nieskończenie wielu trójek naraz.",
            },
            {
              tex: "\\operatorname{rad}(abc)",
              label: "radykał",
              meaning: "Iloczyn wszystkich różnych czynników pierwszych dzielących a, b lub c, liczonych bez powtórzeń potęg.",
              lesson: { to: "/lekcja/pp2026-sp-5-matematyka/rozklad-na-czynniki-pierwsze", label: "Rozkład na czynniki pierwsze" },
            },
            {
              tex: "1 + \\varepsilon",
              label: "zapas w wykładniku",
              meaning: "Jeśli ε wynosi 0,001, podnosimy radykał do potęgi 1,001. Im mniejszy wybierzemy dodatek, tym trudniej spełnić nierówność.",
              lesson: { to: "/lekcja/pp2026-lo-1-matematyka-podstawowy/potegi-i-pierwiastki", label: "Potęgi o wykładnikach ułamkowych" },
            },
          ]}
        />
        <Aside title="Dlaczego nie wystarczy sam mnożnik K?">
          <p>W równości 1 + 8 = 9 występuje tylko jedna trójka w radykale, choć 9 = 3². Podnośmy prawą stronę do kwadratu i za każdym razem zapisujmy nową liczbę jako 1 + reszta. Otrzymamy kolejno 1 + 80 = 81, potem 1 + 6560 = 6561.</p>
          <p>Jeśli poprzednia suma wynosiła c, nowy drugi składnik to <MathTex tex="c^2-1=(c-1)(c+1)" />. Liczba c jest nieparzysta, więc do poprzedniego składnika c − 1 dochodzi w iloczynie kolejny czynnik parzysty. Przy każdym kroku przybywa co najmniej jedna dwójka.</p>
          <p>Gdy w drugim składniku jest k dwójek, skreślenie samych powtórzeń dwójki zmniejsza go <MathTex tex="2^{k-1}" /> razy. Z prawej strony równości do radykału dochodzi wyłącznie trójka, bo każda suma jest potęgą 3. Zatem iloraz sumy i radykału przekracza <MathTex tex="2^{k-1}/3" />. Ostatecznie przekroczy każdą ustaloną stałą.</p>
        </Aside>
        <h2>Gdzie w tym równaniu są odległości?</h2>
        <p>Zapiszmy 32 + 49 = 81 jako 32/81 + 49/81 = 1. Ułamek 32/81 leży 2-adycznie blisko zera, bo ma w liczniku pięć dwójek. Od jedynki dzieli go 49/81, więc w mierze 7-adycznej leży blisko jedynki. Odwróćmy jeszcze ułamek. Liczba 81/32 jest 3-adycznie blisko zera.</p>
        <p>Odzyskaliśmy dokładnie trzy liczby pierwsze tworzące radykał. Dla dowolnej dopuszczalnej trójki można tak samo badać odległości ułamka a/c od 0 i 1 oraz jego odwrotności od 0. Tędy prowadzi jedna z dróg od dodawania do geometrii.</p>
        <p className="tensor-caption">Autorzy preprintu o abc podają również wzór na wystarczającą stałą K. <a href="https://math.mit.edu/~drew/abc/">Raport Andrew Sutherlanda z MIT</a> opisuje, którą formalną wersję twierdzenia sprawdzono niezależnie.</p>
        <Takeaway title="Co pozostało po skreśleniu potęg?"><p>Radykał pamięta, które liczby pierwsze występują w równaniu. Hipoteza abc mówi, jak ściśle sama ta informacja ogranicza sumę, choć zapomnieliśmy, ile razy każdy czynnik się powtarzał.</p></Takeaway>
      </>,
      sources: [
        paper("OpenAI · The abc conjecture, twierdzenie A", "The-abc-conjecture-December-11-2026"),
        paper("OpenAI · hipoteza Vojty, dodatek A", "Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026"),
      ],
    },
    {
      id: "schanuel",
      keywords: ["hipoteza Schanuela", "przestępność"],
      title: "Czy π i e spełniają wspólne równanie wielomianowe?",
      body: <>
        <Lead><p>W pytaniu o abc znaliśmy równanie i szukaliśmy ograniczeń na liczby, które je spełniają. Odwróćmy pytanie. Znamy dwie liczby, π z geometrii okręgu i e z opisu ciągłego wzrostu. Czy istnieje choć jedno równanie, które wyróżnia tę parę spośród innych, jeśli wolno nam używać tylko liczb całkowitych, dodawania, odejmowania i mnożenia?</p></Lead>
        <p>Liczba <Term definition="Około 2,71828. Gdy wielkość zaczyna od 1 i przez jednostkę czasu rośnie w tempie równym swojej bieżącej wartości, na końcu osiąga dokładnie e.">e</Term> oraz liczba <MathTex tex="\pi" /> są z osobna <Term definition="Liczba przestępna nie jest rozwiązaniem żadnego niezerowego równania wielomianowego o współczynnikach całkowitych. Dla porównania √2 nie jest przestępna, bo spełnia x² − 2 = 0.">przestępne</Term>: żadna z nich nie zeruje żadnego niezerowego <Lesson to="/lekcja/pp2026-lo-2-matematyka-podstawowy/dzialania-na-wielomianach">wielomianu</Lesson> o całkowitych współczynnikach.</p>
        <p>To jeszcze nie rozstrzyga pytania o parę. Weźmy π i 5 − π. Druga liczba też jest przestępna, bo z każdego równania wielomianowego dla niej przez podstawienie 5 − x uzyskalibyśmy równanie dla π. Mimo to obie razem spełniają proste równanie <MathTex tex="x+y-5=0" />.</p>
        <p>Jeżeli dla danej pary nie istnieje żaden taki niezerowy wielomian, mówimy, że liczby są <strong>niezależne algebraicznie</strong>. Dopisek „niezerowy” wyklucza zapisy takie jak x + y − y − x = 0, które byłyby prawdziwe dla każdej pary.</p>
        <Lab title="Sprawdź, kiedy jeden wielomian zdradza zależność"><Relation /></Lab>
        <h2>Jak w jednym rachunku spotykają się wzrost i obrót?</h2>
        <p>Funkcja <MathTex tex="e^t" /> dla rzeczywistego t opisuje wzrost. Na płaszczyźnie liczb zespolonych pojawia się druga możliwość. Liczba i spełnia <MathTex tex="i^2=-1" />, a mnożenie przez i obraca punkt o ćwierć obrotu wokół zera. Według wzoru Eulera punkt <MathTex tex="e^{it}" /> porusza się po okręgu o promieniu 1. Startuje z 1, a po pół obrotu, dla t = π, trafia do −1.</p>
        <p>Mamy więc dwie wartości tej samej funkcji. Dla argumentu 1 dostajemy e, dla argumentu iπ dostajemy −1. <strong>Hipoteza Schanuela</strong> mówi, ile liczb niezależnych algebraicznie powinno się znaleźć wśród argumentów i wyników łącznie.</p>
        <p>Warunek dotyczy samych argumentów. Wybieramy m liczb zespolonych. Jeśli przemnożymy każdą przez jakąś liczbę wymierną i dodamy wyniki, suma ma być równa zeru tylko wtedy, gdy wszystkie mnożniki były zerami. To <strong>niezależność liniowa nad liczbami wymiernymi</strong>.</p>
        <p>Do każdego wybranego argumentu z dopisujemy <MathTex tex="e^z" />. Według hipotezy na powiększonej liście można znaleźć co najmniej m liczb niezależnych algebraicznie. To znacznie silniejsze wymaganie. Teraz wykluczamy też zależności zawierające iloczyny i potęgi liczb z wybranej części listy.</p>
        <p>Nasze dwa argumenty spełniają warunek początkowy. Wielokrotność 1 leży na osi poziomej, a wielokrotność iπ na pionowej. Mogą się znieść tylko w zerze. Szukamy więc dwóch liczb niezależnych algebraicznie na liście <strong>1, iπ, e, −1</strong>.</p>
        <p>Odpadają 1 i −1. Każda sama spełnia równanie wielomianowe, odpowiednio x − 1 = 0 lub x + 1 = 0. Zostają iπ oraz e. Gdyby π i e łączyło równanie wielomianowe, dałoby się je przerobić na równanie dla iπ i e. Z hipotezy otrzymujemy więc odpowiedź przeczącą na pytanie w tytule.</p>
        <p className="tensor-caption">Powyżej wyprowadziliśmy wniosek z hipotezy. Jej uzasadnienie to osobny problem, któremu autorzy poświęcają grudniową pracę. <a href="https://math.mit.edu/~drew/schanuel/">Raport z niezależnej weryfikacji</a> podaje dokładny zakres sprawdzonego zapisu formalnego.</p>
        <Aside title="Dlaczego z niezależności π i e wynika przestępność π + e?">
          <p>Gdyby niezerowy wielomian P o całkowitych współczynnikach znikał dla sumy, mielibyśmy równanie <MathTex tex="P(x+y)=0" /> spełnione przez parę π i e. Skąd wiemy, że nowy wielomian nie jest zerowy? Wystarczy podstawić y = 0. Odzyskamy wyjściowy wielomian P(x).</p>
        </Aside>
        <Aside title="Jak dokładnie przechodzimy z pary (iπ, e) do pary (π, e)?">
          <p>Przypuśćmy, że <MathTex tex="P(\pi,e)=0" />. Aby wstawić iπ w miejsce π, można cofnąć ćwierć obrotu i użyć <MathTex tex="P(-ix,y)" />. Przy x = iπ pierwszy argument wyniesie π, bo −i² = 1. Problem w tym, że wśród współczynników pojawiło się i.</p>
            <p>Pomnóżmy więc ten wielomian przez <MathTex tex="P(ix,y)" />. Zamiana i na −i tylko przestawia czynniki, więc w wyniku znikają wyrazy z nieparzystymi potęgami i. Parzyste potęgi i to 1 lub −1. Zostaje niezerowy wielomian o współczynnikach całkowitych, który znika dla pary iπ i e.</p>
          </Aside>
          <Takeaway title="Dlaczego trzeba badać parę"><p>Nawet pełna lista równań wielomianowych spełnianych przez każdą liczbę z osobna może nic nie mówić o ich sumie. Dopiero badając liczby razem, odróżnimy parę π i 5 − π od pary π i e.</p></Takeaway>
      </>,
      questions: <>
          <Check
          question="Liczby π oraz π² są osobno przestępne. Czy para (π, π²) jest algebraicznie niezależna?"
          options={[
            "Tak, bo żadna z nich nie jest pierwiastkiem wielomianu o całkowitych współczynnikach.",
            "Nie, bo łączy je proste równanie wielomianowe y − x² = 0.",
          ]}
          correct={1}
          explanation="Wielomian y − x² ma całkowite współczynniki i znika dla x = π oraz y = π². Niezależność algebraiczna wyklucza istnienie jakiegokolwiek takiego powiązania między obiema liczbami naraz."
        />
      </>,
      sources: [paper("OpenAI · hipoteza Schanuela, twierdzenie 1.1", "Schanuels-conjecture-December-11-2026")],
    },
    {
      id: "hipoteza-beala",
      title: "Czy trzy wysokie potęgi mogą nie mieć wspólnego dzielnika?",
      body: <>
        <Lead><p>Wróćmy do dodawania liczb całkowitych. W równości 32 + 49 = 81 każde z trzech miejsc zajmuje potęga. Podstawy 2, 7 i 3 nie mają wspólnego dzielnika większego od 1. Tylko jeden wykładnik, dwójka w 7², jest mniejszy od trzech. Czy można znaleźć choć jeden taki przykład z trzema wykładnikami większymi od dwóch?</p></Lead>
        <p>Gdy trzy wykładniki są równe i większe od dwóch, Wielkie Twierdzenie Fermata wyklucza rozwiązania w dodatnich liczbach całkowitych. Wystarczy jednak pozwolić na różne wykładniki, żeby znaleźć przykład.</p>
        <p className="arith-equation">2³ + 2³ = 8 + 8 = 16 = 2⁴</p>
        <p>W tym przykładzie wszystkie podstawy to dwójki. Przyjrzyjmy się teraz równości z dwiema różnymi podstawami.</p>
        <p className="arith-equation">3³ + 6³ = 27 + 216 = 243 = 3⁵</p>
        <p>Teraz wszystkie trzy podstawy są podzielne przez 3. Według <strong>hipotezy Beala</strong> za każdym razem, gdy dodatnie liczby całkowite spełniają równanie</p>
        <Formula
          tex="A^x + B^y = C^z \qquad (x,\, y,\, z \ge 3)"
          parts={[
            {
              tex: "A, B, C",
              label: "podstawy",
              meaning: "Dodatnie liczby całkowite. Hipoteza przewiduje, że wszystkie trzy muszą dzielić się przez wspólną liczbę pierwszą.",
            },
            {
              tex: "x,\\, y,\\, z \\ge 3",
              label: "wysokie wykładniki",
              meaning: "Każdy z trzech wykładników musi być co najmniej równy 3 – już jedna dwójka (jak w 3² + 4² = 5² albo 1³ + 2³ = 3²) otwiera furtkę dla rozwiązań bez wspólnego czynnika.",
            },
          ]}
        />
        <p>podstawy <MathTex tex="A" />, <MathTex tex="B" /> i <MathTex tex="C" /> <strong>muszą mieć wspólny dzielnik pierwszy</strong>.</p>
        <Lab title="Sprawdź, które założenie znika przy próbie skrócenia"><Powers /></Lab>
        <p>Podzielmy 3³ + 6³ = 3⁵ przez 27. Po lewej zostaje 1³ + 2³, po prawej 3². Usunęliśmy wspólny dzielnik, a razem z nim jeden z warunków pytania. Po prawej znów mamy kwadrat.</p>
        <h2>Jak daleko można dojść za pomocą abc?</h2>
        <p>Spróbujmy ograniczyć rozmiary ewentualnego kontrprzykładu. Gdyby wszystkie wykładniki wynosiły 3, mielibyśmy przypadek wykluczony przez Wielkie Twierdzenie Fermata. Przynajmniej jeden wykładnik musi więc wynosić 4 lub więcej.</p>
        <p>Oznaczmy sumę przez <MathTex tex="N=C^z" />. Po skreśleniu powtórzeń w rozkładzie trzech potęg radykał nie przekroczy ABC. Jak duży może być ten iloczyn w porównaniu z N?</p>
        <p>Skoro <MathTex tex="A^x" /> jest tylko częścią sumy, mamy <MathTex tex="A < N^{1/x}" />. Podobnie <MathTex tex="B < N^{1/y}" />, a <MathTex tex="C=N^{1/z}" />. Mnożąc te trzy oszacowania, dodajemy wykładniki. Ich suma nie przekracza ⅓ + ⅓ + ¼ = 11/12. Radykał jest więc mniejszy od <MathTex tex="N^{11/12}" />.</p>
        <p>To właśnie miejsce na niewielki dodatkowy wykładnik z abc. Wybierzmy ε = 1/22. Po podniesieniu radykału do potęgi 1 + ε wykładnik przy N wciąż jest mniejszy od jedynki, bo 11/12 · 23/22 = 23/24.</p>
        <p>Z abc dostalibyśmy <MathTex tex="N \le K N^{23/24}" />. Po podzieleniu obu stron przez <MathTex tex="N^{23/24}" /> pozostaje <MathTex tex="N^{1/24}\le K" />, czyli <MathTex tex="N\le K^{24}" />.</p>
        <Aside title="Dlaczego dla równych wykładników wolno skracać?">
          <p>Jeżeli A, B i C mają wspólny dzielnik d, a wykładniki są równe n, można podzielić całe równanie przez dⁿ. Każdą podstawę dzielimy wtedy przez d i wszystkie wykładniki zostają takie jak przedtem. Dla różnych wykładników ta sama operacja wymagałaby podzielenia równania przez różne potęgi d naraz.</p>
        </Aside>
        <Takeaway title="Granica wielkości a wykluczenie wyjątku"><p>Z nierówności abc otrzymaliśmy warunkowe ograniczenie wielkości sumy. Wystarczyłby jeden wyjątek poniżej tej granicy, żeby obalić hipotezę Beala. Wykluczenie takich wyjątków wymaga dalszego argumentu. To osobna część pracy przywołanej poniżej.</p></Takeaway>
      </>,
      questions: <>
          <Check
          question="Co łączy podstawy 3, 6 oraz 3 w równaniu 3³ + 6³ = 3⁵?"
          options={["Każda dzieli się przez 3", "Wszystkie są liczbami pierwszymi", "Wszystkie są nieparzyste"]}
          correct={0}
          explanation="Szóstka jest parzysta i złożona (6 = 2 · 3), ale liczba pierwsza 3 dzieli każdą z trzech podstaw."
        />
      </>,
      sources: [paper("OpenAI · hipoteza Beala", "Beals-conjecture-and-primes-of-order-three-December-14-2026")],
    },
  ],
};

export const primes: Chapter = {
  id: "pierwsze",
  opening: "Dotąd szukaliśmy czynników pierwszych w pojedynczych równaniach. Spójrzmy teraz na wszystkie liczby pierwsze razem. Jak dokładnie można przewidzieć, ile ich spotkamy na coraz dłuższym odcinku osi?",
  title: "Rytm liczb pierwszych",
  steps: [
    {
      id: "schody",
      title: "Dlaczego przy 49 pojawia się stopień?",
      body: <>
        <Lead><p>Po 89 trzeba przejść osiem kroków do następnej liczby pierwszej. Po 101 wystarczą dwa. Gdy jednak patrzymy na coraz dłuższe odcinki zaczynające się w zerze, potrafimy coraz trafniej przewidzieć, jaki odsetek liczb będzie pierwszy. Jak duża pomyłka może się kryć za dobrą prognozą?</p></Lead>
        <p>Zacznijmy od liczenia. Do 10 włącznie mamy cztery liczby pierwsze, 2, 3, 5 i 7. Piszemy <MathTex tex="\pi(10)=4" />. Litera π oznacza tu funkcję liczącą. Jej wykres rośnie o 1 przy każdej liczbie pierwszej. Twierdzenie o liczbach pierwszych mówi, że iloraz <MathTex tex="\pi(x)" /> i <MathTex tex="x/\ln x" /> dąży do 1. Dla bardzo dużych x znamy więc ogólną skalę wyniku. Nie wiemy jeszcze, jak dokładnie potrafimy śledzić jego wahania.</p>
        <h2>Drugi sposób liczenia</h2>
        <p>Wróćmy do rozkładu na czynniki pierwsze. Jaka jest najmniejsza dodatnia liczba podzielna przez wszystkie liczby od 1 do 6? To 60. Musimy uwzględnić 4, 3 i 5. Zawarte w nich czynniki wystarczają też dla 2 i 6. Dołączenie 7 wymaga pomnożenia wyniku przez 7. Przy 8 potrzebujemy jeszcze jednej dwójki, a przy 9 jeszcze jednej trójki.</p>
        <p>Ta <Lesson to="/lekcja/pp2026-sp-5-matematyka/nwd-i-nww">najmniejsza wspólna wielokrotność</Lesson> zwiększa się tylko wtedy, gdy trafiamy na liczbę pierwszą p lub kolejną jej potęgę. Za każdym razem zwiększa się p razy. Przy 49 potrzebujemy drugiej siódemki. Przy 50 mamy już i dwójkę, i dwie piątki.</p>
        <p>Weźmy logarytm naturalny tej wielokrotności. Ponieważ logarytm iloczynu jest sumą logarytmów, każde mnożenie przez p zamienia się w skok o <MathTex tex="\ln p" />. Otrzymaliśmy funkcję <MathTex tex="\psi(x)" />, czytaną „psi od x”. Wystarczy śledzić, o ile jej wykres odchyla się od prostej y = x.</p>
        <Lab title="Przełącz widok na odchylenie i porównaj 48, 49 oraz 50"><PrimeStairs /></Lab>
        <p>Na pierwszym wykresie łatwo przeoczyć, jak nieregularnie rozłożone są skoki. Po odjęciu x widać to wyraźnie. Tam, gdzie schody stoją w miejscu, odchylenie maleje przy każdym kroku o 1. Między 48 a 49 wykres ψ podnosi się o ln 7, a prosta o 1. Odchylenie zmienia się więc o ln 7 − 1, czyli około 0,95.</p>
        <Aside title="Dlaczego ten wykres też mówi o samych liczbach pierwszych?">
          <p>Każdy dodatkowy skok przy kwadracie lub wyższej potędze pochodzi od liczby pierwszej nie większej niż √x. Do miliona taki dodatkowy wkład mogą dać tylko liczby pierwsze do tysiąca. Dla każdej podstawy p łączna wysokość jej skoków wynosi najwyżej ln x, bo dla ostatniej potęgi mamy <MathTex tex="p^k\le x" />, a więc <MathTex tex="k\ln p\le\ln x" />.</p>
          <p>Wkład wyższych potęg nie przekroczy więc √x · ln x. W porównaniu z x stanowi coraz mniejszą część sumy. W szczegółowym badaniu wahań trzeba go nadal uwzględniać.</p>
        </Aside>
        <Takeaway title="Pytanie o wielkość wahań"><p>Twierdzenie o liczbach pierwszych można też wyrazić stwierdzeniem, że ψ(x)/x dąży do 1. Hipoteza Riemanna pozwoliłaby znacznie dokładniej ograniczyć różnicę ψ(x) − x. Żeby zobaczyć, skąd bierze się to powiązanie, potrzebujemy sposobu na zapisanie wszystkich skoków w jednej funkcji.</p></Takeaway>
      </>,
      sources: [primeSource],
    },
    {
      id: "iloczyn-eulera",
      title: "Jak odczytać liczby pierwsze z sumy, w której są wszystkie liczby?",
      body: <>
        <Lead><p>Żeby narysować schody do miliona, możemy po kolei znaleźć wszystkie liczby pierwsze i ich potęgi w tym zakresie. Jak jednak powiedzieć coś o dowolnie dalekim fragmencie schodów? Euler zauważył, że te same potęgi występują w sumie, którą można zapisać bez wyszukiwania choćby jednej liczby pierwszej.</p></Lead>
        <p>Zacznijmy od sumy odwrotności kwadratów kolejnych dodatnich liczb całkowitych. Oznaczymy ją grecką literą ζ, czytaną „dzeta”. Dwójka w nawiasie mówi, do jakiej potęgi podnosimy liczby w mianownikach.</p>
        <Formula
          tex="\zeta(2) = 1 + \frac{1}{2^2} + \frac{1}{3^2} + \frac{1}{4^2} + \dots"
          parts={[
            {
              tex: "\\zeta(2)",
              label: "funkcja dzeta w 2",
              meaning: "Wartość funkcji dzeta Riemanna dla wykładnika s = 2 (czytamy „dzeta od dwóch”).",
            },
            {
              tex: "\\frac{1}{n^2}",
              label: "kolejny składnik",
              meaning: "Odwrotności kwadratów maleją wystarczająco szybko, by nieskończona suma miała skończoną wartość równą dokładnie π²/6 ≈ 1,645.",
            },
            {
              tex: "+\\dots",
              label: "wszystkie naturalne",
              meaning: "Sumujemy po wszystkich dodatnich liczbach całkowitych n = 1, 2, 3, … bez szukania liczb pierwszych.",
              lesson: { to: "/lekcja/pp2026-lo-3-matematyka-rozszerzony/szereg-geometryczny-zbieznosc-i-suma", label: "Szereg geometryczny – zbieżność i suma" },
            },
          ]}
        />
        <h2>Dlaczego ta suma jest skończona?</h2>
        <p>W grupie od 2 do 3 mamy dwa ułamki, każdy najwyżej równy ¼. Od 4 do 7 są cztery, każdy najwyżej równy 1/16. Od 8 do 15 jest osiem, każdy najwyżej równy 1/64. Suma całej grupy nie przekracza kolejno ½, ¼, ⅛ i tak dalej. Razem z początkową jedynką daje to co najwyżej 2.</p>
        <p>Zastąpmy wykładnik 2 przez dowolną liczbę rzeczywistą s. W kolejnej grupie składników jest dwa razy więcej, a oszacowanie każdego dzielimy przez <MathTex tex="2^s" />. Gdy s &gt; 1, kolejne ograniczenia tworzą zbieżny <Lesson to="/lekcja/pp2026-lo-3-matematyka-rozszerzony/szereg-geometryczny-zbieznosc-i-suma">szereg geometryczny</Lesson> o ilorazie <MathTex tex="2/2^s" /> mniejszym od 1.</p>
        <h2>Skąd w sumie weźmie się iloczyn?</h2>
        <p>Znajdźmy w sumie ułamek <MathTex tex="1/18^s" />. Ponieważ 18 = 2 · 3², możemy go złożyć z czynników <MathTex tex="1/2^s" /> i <MathTex tex="1/3^{2s}" />. Dla każdej liczby pierwszej p wypiszmy w jednym nawiasie wszystkie możliwe wybory jej potęgi. Jedynka na początku oznacza pominięcie tej liczby pierwszej. Znów mamy szereg geometryczny.</p>
        <MathTex block tex="\frac{1}{1 - p^{-s}} = 1 + \frac{1}{p^s} + \frac{1}{p^{2s}} + \frac{1}{p^{3s}} + \dots" />
        <p>Przy mnożeniu nawiasów wybieramy z każdego po jednym składniku. Dla 18 bierzemy drugą pozycję z nawiasu dla 2, trzecią z nawiasu dla 3, a z każdego następnego jedynkę. Spróbuj złożyć ten ułamek dla s = 2.</p>
        <Lab title="Wybierz po jednej potędze z trzech nawiasów i zbuduj ułamek 1/n²">
          <EulerProduct />
        </Lab>
        <p>Gdybyśmy skończyli na nawiasie dla 5, zabrakłoby choćby 7 i 14. Dołączajmy kolejne nawiasy. Każda dodatnia liczba całkowita w końcu pojawi się w mianowniku pod potęgą s, a dzięki jednoznaczności rozkładu na czynniki pierwsze pojawi się tylko raz.</p>
        <p>Możemy bezpiecznie przejść do granicy. Dla rzeczywistego s &gt; 1 wszystkie składniki są dodatnie, ich suma jest skończona, a po uwzględnieniu liczb pierwszych do N na pewno mamy już pierwszych N wyrazów sumy. Tak otrzymujemy <strong>iloczyn Eulera</strong>.</p>
        <Formula
          tex="\zeta(s) = \sum_{n=1}^{\infty} \frac{1}{n^s} = \prod_{p} \frac{1}{1 - p^{-s}}"
          parts={[
            {
              tex: "\\sum_{n=1}^{\\infty} \\frac{1}{n^s}",
              label: "suma po naturalnych",
              meaning: "Lewa strona nie wymaga znajomości liczb pierwszych – sumuje odwrotności potęg wszystkich kolejnych liczb naturalnych n.",
            },
            {
              tex: "\\prod_{p} \\frac{1}{1 - p^{-s}}",
              label: "iloczyn po pierwszych",
              meaning: "Prawa strona to iloczyn szeregów geometrycznych po wszystkich liczbach pierwszych p = 2, 3, 5, 7, … – każda ma tu swój własny czynnik.",
            },
          ]}
        />
        <p>Jak ten iloczyn pomoże odzyskać wysokości stopni? Najpierw weźmy jego logarytm. Dzięki temu wkłady kolejnych liczb pierwszych będziemy dodawać. Potem sprawdźmy, jak szybko zmienia się ta suma, gdy zwiększamy s. Właśnie przy mierzeniu tempa zmian <MathTex tex="p^{-s}" /> pojawia się czynnik ln p.</p>
        <Aside title="Jak z nawiasu dla dwójki powstają skoki przy 2, 4, 8 i 16?">
          <p>Pochodna <MathTex tex="2^{-s}=e^{-s\ln 2}" /> wynosi <MathTex tex="-(\ln 2)\,2^{-s}" />. Różniczkując logarytm nawiasu dla 2 i zmieniając znak, dostajemy <MathTex tex="(\ln 2)\,2^{-s}/(1-2^{-s})" />. Rozwińmy mianownik za pomocą tego samego szeregu geometrycznego co przed chwilą.</p>
          <Formula
            tex="-\frac{d}{ds}\ln\!\left(\frac{1}{1 - 2^{-s}}\right) = \ln 2 \cdot \left(\frac{1}{2^s} + \frac{1}{4^s} + \frac{1}{8^s} + \dots\right)"
            parts={[
              {
                tex: "\\frac{1}{1 - 2^{-s}}",
                label: "czynnik dla p = 2",
                meaning: "Suma szeregu geometrycznego o ilorazie 2⁻ˢ (dla rzeczywistego s > 1 szereg jest zbieżny).",
                lesson: { to: "/lekcja/pp2026-lo-3-matematyka-rozszerzony/szereg-geometryczny-zbieznosc-i-suma", label: "Szereg geometryczny – zbieżność i suma" },
              },
              {
                tex: "\\ln 2 \\cdot \\left(\\frac{1}{2^s} + \\frac{1}{4^s} + \\frac{1}{8^s} + \\dots\\right)",
                label: "wagi skoków dwójki",
                meaning: "Ujemna pochodna logarytmu tego czynnika przypisuje wagę ln 2 każdej potędze dwójki (2, 4, 8, …) z tłumieniem przez nˢ – dokładnie tak, jak w naszych schodach ψ(x).",
                lesson: { to: "/lekcja/pp2026-lo-4-matematyka-rozszerzony/pochodna-funkcji-sens-geometryczny-i-fizyczny", label: "Sens pochodnej funkcji" },
              },
            ]}
          />
          <p>Dla dowolnej liczby pierwszej p otrzymujemy po jednym wyrazie dla każdej jej dodatniej potęgi. W całej sumie przy <MathTex tex="1/49^s" /> stoi więc ln 7, a przy <MathTex tex="1/50^s" /> zero.</p>
          </Aside>
          <Takeaway title="Skąd schody wiedzą o 49?"><p>W ujemnej pochodnej logarytmu dzety współczynniki przy kolejnych ułamkach są wysokościami skoków. Aby dostać ψ(x), sumujemy same współczynniki dla n ≤ x. W opisie schodów pojawiła się funkcja, której argument s możemy teraz zmieniać.</p></Takeaway>
      </>,
      sources: [{ label: "NIST · definicja funkcji dzeta i iloczyn Eulera", url: "https://dlmf.nist.gov/25.2" }],
    },
    {
      id: "prosta-krytyczna",
      keywords: ["hipoteza Riemanna", "dzeta", "ζ"],
      title: "Skąd w pytaniu o liczby pierwsze wzięła się pionowa prosta?",
      body: <>
        <Lead><p>Zmienianie wykładnika s przypomina regulowanie zasięgu. Gdy zwiększamy go z 2 do 3, udział liczby 2 maleje dwa razy, a liczby 100 aż sto razy. Zmieniają się wagi, ale wszystkie składniki wciąż dodajemy z tym samym znakiem. A gdybyśmy chcieli wykryć w nich powtarzające się wahania?</p></Lead>
        <p>Wróćmy do związku między potęgowaniem a obrotem. Wprowadzimy drugą współrzędną t i zapiszemy <MathTex tex="s=\sigma+it" />. Grecką literą σ oznaczamy teraz współrzędną poziomą. Jeden ułamek w sumie możemy zapisać jako iloczyn</p>
        <MathTex block tex="\frac{1}{n^{\sigma+it}}=\frac{1}{n^\sigma}\, e^{-it\ln n}." />
        <p>Pierwszy czynnik określa długość strzałki. Drugi obraca ją o kąt −t ln n. Gdy zwiększamy t, strzałka dla 4 obraca się dwa razy szybciej niż ta dla 2, bo ln 4 = 2 ln 2. Strzałki mogą się teraz wzmacniać lub znosić.</p>
        <h2>Czy wszystkie strzałki mogą się znieść?</h2>
        <p>Gdy σ &gt; 1, suma długości jest skończona i wciąż działa iloczyn Eulera. W tym obszarze dzeta nigdy nie przyjmuje wartości zero.</p>
        <Aside title="Czy wystarczy, że żaden czynnik nie jest zerem?">
          <p>Nie. Iloczyn samych połówek dąży przecież do zera. W iloczynie Eulera dla σ &gt; 1 mamy dodatkową gwarancję. Suma długości <MathTex tex="|p^{-s}|=1/p^\sigma" /> jest skończona, bo to część zbieżnego szeregu po wszystkich liczbach. Twierdzenie o iloczynach nieskończonych zapewnia wtedy, że iloczyn niezerowych czynników <MathTex tex="1-p^{-s}" /> ma niezerową granicę. Jego odwrotnością jest dzeta.</p>
        </Aside>
        <p>Na lewo od tej granicy nasz szereg przestaje działać. Dzięki twierdzeniu o <strong>przedłużeniu analitycznym</strong> znamy jednak jednoznaczne rozszerzenie funkcji dzeta na resztę płaszczyzny z wyjątkiem punktu 1. Właśnie w tej części płaszczyzny znajdują się argumenty, dla których dzeta ma wartość zero.</p>
        <p>Zera przy −2, −4, −6 i kolejnych ujemnych liczbach parzystych znamy z osobnego wzoru. Pozostałe nazywamy <strong>nietrywialnymi</strong>. Wiadomo, że leżą w pionowym pasie między 0 i 1. To ich położenie chcemy poznać dokładniej.</p>
        <Lab title="Zbadaj pas krytyczny i pięć pierwszych znanych zer (zielone punkty)">
          <CriticalLine />
        </Lab>
        <p>Dlaczego wyróżniamy akurat środek pasa? Jedna z tożsamości spełnianych przez dzetę, zwana równaniem funkcyjnym, wraz z symetrią względem osi poziomej daje następujący wniosek. Jeśli na danej wysokości jest zero o współrzędnej poziomej β, to na tej samej wysokości musi być też zero o współrzędnej 1 − β.</p>
        <p>Symetria dopuszczałaby więc parę w punktach 0,4 i 0,6. <strong>Hipoteza Riemanna</strong> mówi znacznie więcej. Każde nietrywialne zero leży dokładnie na środku, gdzie obie współrzędne poziome się pokrywają, bo 1 − ½ = ½.</p>
        <Aside title="Dlaczego nie można po prostu zsumować wyrazów 1/nˢ w pasie krytycznym?">
          <p>Spójrzmy na prosty szereg geometryczny <MathTex tex="1 + t + t^2 + \dots" /> Dla <MathTex tex="|t| < 1" /> jego suma wynosi <MathTex tex="\frac{1}{1 - t}" />. Kiedy wstawimy <MathTex tex="t = 2" />, sama suma rośnie do nieskończoności, ale ułamek <MathTex tex="\frac{1}{1 - 2} = -1" /> nadal ma pełny sens jako naturalne przedłużenie tej samej funkcji. Z funkcją dzeta dzieje się podobnie – w pasie między 0 a 1 jej wartość wyznacza jednoznaczne przedłużenie analityczne, a nie dosłowne dodawanie wyrazów.</p>
        </Aside>
        <Takeaway title="Co mówi położenie punktu?"><p>Zielone punkty pokazują argumenty, dla których dzeta znika. Nadal brakuje nam drugiej połowy odpowiedzi. Jak z położenia takiego punktu odczytać wielkość wahań na wykresie liczącym potęgi liczb pierwszych?</p></Takeaway>
      </>,
      sources: [
        { label: "LMFDB · współrzędne pięciu zer", url: "https://www.lmfdb.org/zeros/zeta/list?N=0&limit=5" },
        { label: "NIST · zera funkcji dzeta", url: "https://dlmf.nist.gov/25.10" },
        erh,
      ],
    },
    {
      id: "fale",
      keywords: ["rytm liczb pierwszych", "wzór jawny", "funkcja dzeta"],
      title: "Co położenie zera mówi o wahaniach wykresu ψ?",
      body: <>
        <Lead><p>Weźmy pierwsze zero nad osią poziomą. Na mapie ma współrzędne w przybliżeniu 0,5 i 14,135. Co te dwie liczby mają wspólnego z tym, że przy 49 schody podnoszą się o ln 7?</p></Lead>
        <p>W poprzednich krokach szliśmy od skoków do funkcji dzeta. Powrót umożliwia twierdzenie z analizy matematycznej zwane <strong>wzorem jawnym</strong>. Przedstawia wykres ψ jako sumę prostej y = x, niewielkich poprawek i nieskończenie wielu fal. Wybierzmy jedną z nich i zobaczmy, co możemy o niej powiedzieć bez wyprowadzania całego wzoru.</p>
        <p>Każdemu zeru nad osią odpowiada zero pod nią. Oznaczmy tę parę przez <MathTex tex="\beta+i\gamma" /> i <MathTex tex="\beta-i\gamma" />. Oba składniki wzoru obracają się w przeciwnych kierunkach. Ich pionowe części się znoszą, a poziome dodają. Na wykresie zostaje jedna rzeczywista fala.</p>
        <p>O tempie obrotu decyduje wysokość γ. Kąt zmienia się o γ · ln 2 przy każdym podwojeniu x. Od 10 do 20 przechodzimy więc taką samą część cyklu jak od tysiąca do dwóch tysięcy.</p>
        <p>O wzroście amplitudy decyduje pozioma współrzędna β. We wzorze pojawia się <MathTex tex="x^\beta" />. Dla β = ½ to √x. Podzielmy całą falę przez √x. Jeżeli po tej operacji obwiednia pozostaje pozioma, amplituda rosła dokładnie w tym tempie.</p>
        <Lab title="Przesuń β z 0,50 w prawo i obserwuj amplitudę fali względem √x"><ZeroWave /></Lab>
        <p>Przy β = 0,6 po podzieleniu zostaje czynnik <MathTex tex="x^{0{,}1}" />. Od 1 do miliona amplituda na tym wykresie rośnie <MathTex tex="10^{0{,}6}" /> razy, czyli prawie czterokrotnie. Zmieniliśmy parametr we wzorze jednej fali. Znane zero pozostało na swoim miejscu.</p>
        <h2>Co można powiedzieć o wszystkich falach razem?</h2>
        <p>Już z twierdzenia o liczbach pierwszych wiemy, że błąd względny, czyli <MathTex tex="|\psi(x)-x|/x" />, dąży do zera. Pytanie dotyczy tempa. Z hipotezy Riemanna można wyprowadzić, że dla dostatecznie dużego x wartość <MathTex tex="|\psi(x)-x|" /> nie przekracza stałej pomnożonej przez <MathTex tex="\sqrt{x}(\ln x)^2" />.</p>
        <p>Dodatkowe logarytmy są śladem trudności, której nie widać na wykresie jednej fali. Trzeba jeszcze oszacować sumę wkładów wielu par zer, w tym tych na bardzo dużych wysokościach.</p>
        <Aside title="Dlaczego to akurat zera dzety tworzą te fale?">
          <p>Skoki pojawiły się, gdy obliczaliśmy ujemną pochodną logarytmu dzety, czyli <MathTex tex="-\zeta'(s)/\zeta(s)" />. W pobliżu zera iloraz ten ma szczególną postać. Nawet jeśli licznik też dąży do zera, w mianowniku pozostaje o jeden czynnik więcej.</p>
          <p>Dla funkcji <MathTex tex="f(s) = s - 3" /> mamy <MathTex tex="\frac{f'(s)}{f(s)} = \frac{1}{s - 3}" hint={<>Pochodna f'(s) mierzy chwilowe tempo zmian funkcji. Dzieląc ją przez f(s), wzmacniamy miejsca, w których f(s) zbliża się do zera. <Lesson to="/lekcja/pp2026-lo-4-matematyka-rozszerzony/pochodna-funkcji-sens-geometryczny-i-fizyczny">Sens pochodnej funkcji</Lesson></>} />. Kiedy matematycy odwracają ten rachunek, aby odzyskać schody <MathTex tex="\psi(x)" />, osobliwość funkcji dzeta w punkcie 1 daje główną prostą <MathTex tex="x" />, a każde nietrywialne zero dokłada swoją falę.</p>
        </Aside>
        <Aside title="Jaki dokładny wzór rysuje falę z laboratorium?">
          <p>We wzorze jawnym każde wystąpienie zera <MathTex tex="\rho=\beta+i\gamma" /> wnosi następujący składnik.</p>
          <Formula
            tex="-\frac{x^{\rho}}{\rho}, \qquad \rho = \beta + i\gamma"
            parts={[
              {
                tex: "\\beta",
                label: "wzrost amplitudy",
                meaning: <>Pozioma współrzędna zera: decyduje, jak szybko rośnie amplituda fali (<MathTex tex="x^\beta" />). Na prostej krytycznej daje dokładnie <MathTex tex="\sqrt{x}" />.</>,
              },
              {
                tex: "\\gamma",
                label: "częstość drgań",
                meaning: "Wysokość zera nad osią: wyznacza częstość fali w skali ln x (dla pierwszego znanego zera około 14,135).",
              },
              {
                tex: "x^{\\rho}",
                label: "obracająca się strzałka",
                meaning: <>Liczba zespolona o długości <MathTex tex="x^\beta" /> i kącie obrotu równym <MathTex tex="\gamma \cdot \ln x" />.</>,
              },
              {
                tex: "\\frac{1}{\\rho}",
                label: "tłumienie wyższych nut",
                meaning: "Zmniejsza amplitudę i przesuwa fazę – dzięki temu zera leżące wyżej wnoszą cichsze fale.",
              },
            ]}
          />
          <p>Odległość zera od początku układu to <MathTex tex="|\rho|=\sqrt{\beta^2+\gamma^2}" />. Dzielenie przez ρ skraca strzałkę w tym stosunku i zmienia jej kąt. Po dodaniu wkładu drugiego zera i podzieleniu przez √x dostajemy falę z rysunku o amplitudzie <MathTex tex="2x^{\beta-1/2}/|\rho|" />.</p>
          <p>W pełnym wzorze do prostej x dochodzą stała, poprawka od zer trywialnych oraz wkłady wszystkich zer nietrywialnych sumowane symetrycznie do coraz większych wysokości. W samym punkcie skoku taki wzór daje średnią wartości tuż przed skokiem i tuż po nim.</p>
        </Aside>
        <Takeaway title="Czy jedna fala wystarczy?"><p>Para zer z β większym od ½ dałaby falę rosnącą szybciej niż √x. Inne fale mogą się z nią chwilami znosić. Skąd wiadomo, że nie zdołają ukryć jej wpływu na cały wykres?</p></Takeaway>
      </>,
      sources: [primeSource, {
        label: "Montgomery i Vaughan · wkład zer w odchylenia, rozdział 13",
        url: "https://personal.science.psu.edu/rcv4/personal/Publications/MNTI/17.0_pp_419_451_Conditional_estimates.pdf",
      }],
    },
    {
      id: "wazenie-pierwszych",
      keywords: ["rozszerzona hipoteza Riemanna", "ERH", "Dedekind"],
      title: "Jak wykluczyć zero, którego wpływ mogą maskować inne zera?",
      body: <>
        <Lead><p>Gdy dwie fale mają przeciwne znaki, ich suma może w jednej chwili wynosić zero. Pomiar w takim punkcie nic nam nie powie o ich amplitudach. W poszukiwaniu śladu jednego zera matematycy badają więc całe przedziały i nadają składnikom sumy różne wagi.</p></Lead>
        <p>Skąd w takim badaniu mogłaby się wziąć górna granica sumy wag? Przypomnijmy sobie prosty fakt o podzielności. Żadna dodatnia liczba całkowita mniejsza od 100 nie dzieli się jednocześnie przez 2, 3, 5 i 7. Musiałaby zawierać w rozkładzie co najmniej ich iloczyn, czyli 210.</p>
        <p>Jeśli przez N oznaczymy badaną liczbę, suma ln p po różnych dzielących ją liczbach pierwszych p nie może przekroczyć ln N. Ustaliliśmy ograniczenie dla całej sumy, choć nie znamy żadnego konkretnego dzielnika N. Właśnie taki rodzaj informacji chcielibyśmy uzyskać dla bardziej skomplikowanych wag.</p>
        <h2>Dlaczego autorzy wracają do tensorów?</h2>
        <p>W preprincie z grudnia 2026 roku o rozszerzonej hipotezie Riemanna autorzy rozpatrują między innymi wagi postaci <MathTex tex="(\ln p)/p" />. Wkład siódemki byłby tu siedem razy mniejszy niż w prostym rachunku z dzielnikami. Potrzeba konstrukcji, która uwzględni te różne proporcje.</p>
        <p>Autorzy budują tensor tak, by wybrane liczby pierwsze wpływały na jego wyceny w poszczególnych miarach p-adycznych. Następnie porównują te wyceny z ograniczeniem dla całego tensora. W przykładzie z N podobną rolę odgrywało porównanie sumy logarytmów z ln N. To analogia pomagająca odczytać strategię pracy. Sam przykład nie daje potrzebnego oszacowania.</p>
        <p>Załóżmy, że istnieje zero poza prostą krytyczną. Dzięki symetrii możemy wybrać takie, dla którego β &gt; ½. Dowód przez sprzeczność wymaga teraz wykazania dwóch rzeczy. Takie zero musi wymusić dostatecznie duże odchylenia pomimo wpływu innych zer. Jednocześnie ograniczenie uzyskane z tensorów musi wykluczać tak duże odchylenia dla tych samych sum.</p>
        <p>Na rysunku zostawiamy tylko porównanie tempa wzrostu. Dzielimy x przez 100, żeby każda krzywa zaczynała się na wysokości 1 przy x = 100. Sprawdź, co się dzieje, gdy podnosisz próg lub zmniejszasz różnicę między β a ½.</p>
        <Lab title="Jak długo wzrost może pozostać niezauważony?"><ContradictionScale /></Lab>
        <Aside title="Co dokładnie rozszerza hipoteza ERH?">
          <p>Do zwykłych liczb wymiernych można dołączyć na przykład <MathTex tex="\sqrt{2}" />. Liczby postaci <MathTex tex="a + b\sqrt{2}" /> (dla wymiernych <MathTex tex="a, b" />) nadal można dodawać, odejmować, mnożyć i dzielić przez niezerowe elementy – to przykład ciała liczbowego.</p>
          <p>Dla każdego takiego skończonego rozszerzenia istnieje odpowiednik funkcji dzeta, zwany funkcją dzeta Dedekinda. Rozszerzona hipoteza Riemanna (ERH) z omawianego preprintu stawia ten sam warunek prostej krytycznej <MathTex tex="\tfrac{1}{2}" /> dla wszystkich tych funkcji naraz. Gdy zostajemy przy zwykłych liczbach wymiernych, dostajemy klasyczną hipotezę Riemanna.</p>
        </Aside>
        <Takeaway title="Czego jeszcze trzeba dowieść?"><p>Dodatnia potęga w końcu przekracza każdy stały próg. W modelu sami wybraliśmy krzywą i próg. W pracy matematycznej trzeba uzasadnić oba oszacowania. Jak odróżnić to, co sami właśnie sprawdziliśmy, od tego, co przyjmujemy za autorami?</p></Takeaway>
      </>,
      questions: <>
          <Check
          question="A jeśli wymagamy, żeby dodatnia liczba dzieliła się przez kwadraty liczb 2, 3 oraz 5?"
          options={["Wystarczy 30", "Wystarczy 4 + 9 + 25", "Potrzeba co najmniej 900"]}
          correct={2}
          explanation="W rozkładzie muszą wystąpić dwie dwójki, dwie trójki i dwie piątki, więc najmniejsza taka liczba to 2² · 3² · 5² = 30² = 900."
        />
      </>,
      sources: [erh],
    },
  ],
};
