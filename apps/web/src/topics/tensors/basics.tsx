import { Aside, Check, Formula, Lab, Lead, Lesson, MathTex, Refresh, Takeaway, Term, type Chapter } from "../lesson";
import { AddressBook, BitCount, Combine, Cut, Lamps, LocalOps, TestSignals, WireScale } from "./basicsLabs";

const paper = {
  label: "OpenAI · Euclidean geometry in the asymptotic spectrum of tensors, s. 1–3",
  url: "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf",
};

export const basics: Chapter = {
  id: "bit",
  opening: "Z obserwacji nieba otrzymaliśmy trzy tabele połączone w trójkąt. Na każdym boku trzeba uzgodnić jeden wybór. Zbadamy bok, na którym spotykają się widmo gwiazdy i opis filtra.",
  title: "Co łączy dwa końce odcinka?",
  steps: [
    {
      id: "jak-zmierzyc-bit",
      title: "Które światło dociera do detektora?",
      keywords: ["bit", "lampki", "widmo", "filtr", "pasmo"],
      body: <>
        <Lead><p>Filtr po przeróbce przepuszcza dwa razy więcej błękitu. O ile wzrośnie sygnał od gwiazdy? Z samego opisu filtra nie da się tego ustalić.</p></Lead>
        <p>Weźmy 40 jednostek błękitu i 100 czerwieni z naszego przykładu. Filtr przepuszczał połowę błękitu, po zmianie przepuszcza cały. Zamiast 20 jednostek tego światła otrzymamy 40. Przybyło 20. Czerwień przechodzi przez filtr jak dawniej, więc jej ilość nie ma wpływu na <em>różnicę</em> między pomiarami.</p>
        <p>Program, który przypisałby część tej różnicy czerwieni, popełniłby błąd. Możemy wskazać jego przyczynę nawet bez konkretnych liczb. W tabeli widm A i w tabeli filtrów B trzeba wskazać to samo pasmo.</p>
        <p>Oznaczmy ilości światła w obu pasmach przez <MathTex tex="s_0,s_1" />, a ułamki przepuszczane przez filtr przez <MathTex tex="f_0,f_1" />. Wzór na sygnał to <MathTex tex="s_0f_0+s_1f_1" />. Małe cyfry u dołu mówią, które liczby mają się spotkać w jednym iloczynie. W każdym składniku obie cyfry są takie same.</p>
        <p>Przy dwóch pasmach wystarczy na to jedna cyfra dwójkowa, czyli <strong>bit</strong>. Umówmy się, że 0 oznacza błękit, a 1 czerwień. Na rysunku dwie lampki pokazują, które pasmo wybraliśmy w A i w B. Zgaszona oznacza 0, zapalona 1. Czytamy od lewej do prawej.</p>
        <Lab title="Dwa odczyty tego samego wyboru"><Lamps /></Lab>
        <p>Jeden włącznik pozwala otrzymać 00 albo 11. To dokładnie dwie pary, które występują w sumie opisującej sygnał. Przy osobnych włącznikach możemy uzyskać także 10. Wzięlibyśmy wtedy ilość czerwieni i pomnożyli ją przez ułamek podany dla błękitu.</p>
        <p>Czy wolno obliczyć taki iloczyn po drodze? Tak. Szybki algorytm może go później odjąć. Znaczenie ma to, czy w końcowym wzorze jego wpływ znika dla <em>każdego</em> widma i filtra.</p>
        <Takeaway title="Co oznacza odcinek A–B"><p>Oba końce wskazują to samo pasmo. Będziemy oznaczać tę regułę kreską i nazywać ją przewodem. Odłożyliśmy na bok liczby 40 i 100. Zostawiliśmy to, co musi się zgadzać niezależnie od ich wartości.</p></Takeaway>
      </>,
      sources: [paper],
    },
    {
      id: "decyzje",
      title: "Co potrafi rozstrzygnąć jeden pomiar?",
      body: <>
        <Lead><p>Na zdjęciu obie lampki świecą. Minutę później obie są zgaszone. Potrzebujemy informacji, czy zawsze muszą się zgadzać. Fotografie mówią tylko, że dotąd się zgadzały.</p></Lead>
        <p>Rozważamy dwa sprawne układy. W jednym wspólny włącznik zawsze zapala lub gasi obie lampki jednocześnie. W drugim każda ma własny włącznik. W obu można uzyskać najpierw 11, potem 00.</p>
        <Lab title="Odsłaniaj kolejne odczyty i obserwuj, który układ przestaje do nich pasować"><TestSignals /></Lab>
        <p>Na trzecim zdjęciu widać 01. Jeden wspólny włącznik nie mógł tak ustawić lampek. Wśród dwóch rozważanych układów pozostaje więc ten z oddzielnymi włącznikami.</p>
        <p>Skąd biorą się cztery możliwości? Gdy A jest zgaszona, B może być zgaszona albo zapalona. Gdy A świeci, B znów ma oba stany do wyboru. Razem dostajemy 00, 01, 10 i 11.</p>
        <p>Trzecia niezależna lampka daje po dwie wersje każdej z czterech par, czyli osiem ustawień. Każdy kolejny niezależny wybór podwaja liczbę możliwości. Dlatego dla <MathTex tex="k" /> takich wyborów mnożymy przez 2 dokładnie <MathTex tex="k" /> razy i otrzymujemy <MathTex tex="2^k" /> ustawień.</p>
        <Takeaway title="Od obserwacji do reguły"><p>Tysiąc zgodnych par nadal pasuje do obu układów. Jeden odczyt 01 wyklucza wspólny włącznik. Żeby porównywać obliczenia, zapiszemy więc wszystkie dopuszczalne kombinacje, również te, których jeszcze nikt nie zaobserwował.</p></Takeaway>
      </>,
      questions: <>
        <Check question="Którego układu nie da się uzyskać, gdy lampki A i B dzielą jeden wspólny bit?"
        options={["00", "01", "11"]} correct={1}
        explanation="Wspólny przewód wymusza identyczną cyfrę po obu stronach. Dozwolone są wyłącznie stany 00 oraz 11 – odczyt 01 od razu wyklucza wspólny bit." />
      </>,
      sources: [paper],
    },
    {
      id: "adresy",
      title: "Jak zapisać całą regułę w jednej tabeli?",
      body: <>
        <Lead><p>Przy dwóch lampkach wystarczy wymienić dopuszczalne pary. Przy dziesięciu trzeba już rozważyć 1024 ustawienia. Potrzebujemy zapisu, dzięki któremu od razu trafimy do wybranego przypadku.</p></Lead>
        <p>Stan A niech wskazuje wiersz, a stan B kolumnę. Pod adresem 00 zapytamy, czy obie lampki mogą jednocześnie zgasnąć. Mogą, więc wpiszemy tam <strong>1</strong>. Dwa zera są adresem, a jedynka odpowiedzią „tak”.</p>
        <p>Wpis w tabeli jest równocześnie <strong>współczynnikiem</strong>. Przez tę liczbę mnożymy odpowiedni iloczyn we wzorze na sygnał. Jedynka zostawia go bez zmian, zero usuwa go z sumy.</p>
        <p>Pod adresem 01 wpiszemy 0, bo przy wspólnym włączniku sama B nie zaświeci. Po uzupełnieniu pozostałych pól dostaniemy jedynki na przekątnej i zera poza nią.</p>
        <Lab title="Zbadaj tabelę 2 × 2, a potem przełącz na trzy wskaźniki"><AddressBook /></Lab>
        <p>Dodajmy lampkę C, sterowaną tym samym włącznikiem. Dla każdej pary A i B pojawiają się teraz dwie możliwości do rozpatrzenia. Możemy otworzyć tabelę dla C = 0 lub dla C = 1. Razem mamy dwie warstwy po cztery pola.</p>
        <p>Gdy C jest zgaszona, możliwy jest tylko stan 000. W pierwszej warstwie wpisujemy więc jedynkę w lewym górnym rogu. Gdy C świeci, możliwy jest tylko stan 111. W drugiej warstwie jedynka trafia w prawy dolny róg.</p>
        <p>Każda cyfra w adresie nazywa się <strong>indeksem</strong>. Pierwszy wybiera wiersz, drugi kolumnę, trzeci warstwę. W ten sposób zapisaliśmy nasz pierwszy tensor o trzech indeksach. Tutaj jego współrzędne mówią „tak” lub „nie”. Gdy zaczniemy dodawać i odejmować, staną się współczynnikami i mogą być również ujemne.</p>
        <p>Warto odróżnić samą zależność od jej zapisu. Gdybyśmy przy A zamienili oznaczenia stanu zapalonego i zgaszonego, musielibyśmy zamienić wiersze. Włącznik nadal działałby tak samo. Za chwilę zobaczymy też, kiedy zmiana tabeli bezpowrotnie zaciera część informacji.</p>
        <Aside title="Jak ten sam zapis wygląda we wzorze z artykułu?">
          <p>W pracach matematycznych symbol <MathTex tex="e_0" /> oznacza listę (1, 0) wyróżniającą stan 0, a <MathTex tex="e_1" /> oznacza listę (0, 1) wyróżniającą stan 1. Znak <MathTex tex="\otimes" /> zestawia każdą pozycję lewej listy z każdą pozycją prawej i mnoży odpowiadające im liczby.</p>
          <p>W tabeli <MathTex tex="e_0 \otimes e_0" /> jedynka stoi tylko w lewym górnym rogu (00), a w <MathTex tex="e_1 \otimes e_1" /> tylko w prawym dolnym (11). Po dodaniu obu tabel dostajemy zapis wspólnego bitu.</p>
          <Formula
            tex="e_0 \otimes e_0 + e_1 \otimes e_1"
            parts={[
              {
                tex: "e_0,\\; e_1",
                label: "stany bazowe",
                meaning: "Listy (1, 0) oraz (0, 1), które wskazują odpowiednio stan 0 i stan 1 pojedynczej lampki.",
              },
              {
                tex: "\\otimes",
                label: "iloczyn tensorowy",
                meaning: "Zestawia każdą pozycję lewej listy z każdą pozycją prawej i mnoży ich wartości, budując tabelę 2 × 2 z dokładnie jedną jedynką.",
              },
              {
                tex: "e_0 \\otimes e_0 + e_1 \\otimes e_1",
                label: "przewód A–B",
                meaning: "Suma dwóch tabel z jedynkami w przeciwnych rogach na przekątnej – dokładny zapis wspólnego bitu łączącego A i B.",
              },
            ]}
          />
        </Aside>
        <Takeaway title="Adres i zawartość"><p>W polu o adresie 000 stoi 1. Trzy zera opisują lampki, a jedynka potwierdza, że wspólny włącznik pozwala je wszystkie zgasić.</p></Takeaway>
      </>,
      sources: [paper],
    },
    {
      id: "lokalna-zmiana",
      title: "Które zmiany można cofnąć?",
      body: <>
        <Lead><p>Dwa instrumenty mogą zapisać to samo widmo w odwrotnej kolejności pasm. Dopóki znamy kolejność, łatwo to naprawić. Gdy instrument poda tylko łączną ilość światła, nie odzyskamy już z niej osobno błękitu i czerwieni.</p></Lead>
        <p>Sprawdźmy tę różnicę w tabeli wspólnego bitu. Zamieńmy w A nazwy 0 i 1. Kolumna B nadal mówi dokładnie, który wiersz A jest możliwy. Trzeba tylko pamiętać, że teraz cyfry są przeciwne.</p>
        <p>To przykład zmiany <strong>lokalnej</strong>. Zmieniamy opis po stronie A według jednej instrukcji dla wszystkich kolumn. Gdybyśmy mogli uzależnić tę instrukcję od stanu B, moglibyśmy po prostu odczytać B i wpisać tę samą cyfrę w A. Dostawalibyśmy za darmo właśnie tę zgodność, którą chcemy mierzyć.</p>
        <ul>
          <li>Po <strong>zamianie etykiet</strong> jedynki przechodzą na drugą przekątną. Ponowna zamiana odtwarza tabelę.</li>
          <li>Po <strong>powieleniu</strong> wiersza tabelę można skrócić, usuwając kopię.</li>
          <li>Po <strong>dodaniu</strong> obu wierszy dostajemy jeden wiersz (1, 1). Do tej samej wartości A pasują już oba stany B.</li>
        </ul>
        <p>Skąd poznamy, czy coś zginęło? Policzmy, ile wierszy wystarczy zachować, żeby przez mnożenie ich przez liczby i dodawanie odtworzyć wszystkie pozostałe. Najmniejsza taka liczba to <strong>rząd macierzy</strong>. Macierz to nasza prostokątna tabela.</p>
        <Lab title="Co można odczytać z wiersza A?"><LocalOps /></Lab>
        <p>Wiersze (1, 0) i (0, 1) są niezależne. Mnożąc pierwszy przez dowolną liczbę, na drugim miejscu zawsze dostaniemy 0. Do zapisania obu potrzebujemy dwóch wierszy. Dopisanie kopii pierwszego niczego tu nie zmieni.</p>
        <p>Po złączeniu wierszy możemy jeszcze powielić wiersz (1, 1). Uzyskamy tabelę dwóch osobnych włączników. Wystarczy jeden i jego kopia. Możliwych odczytów jest więcej, ale A przestała mówić nam cokolwiek o B.</p>
        <p>Budowanie nowych wierszy ze starych przez mnożenie ich przez ustalone liczby i dodawanie nazywamy <strong>przekształceniem liniowym</strong>. Podobnie możemy potraktować kolumny, a w kostce także warstwy. Jeśli z X uzyskamy w ten sposób Y, zapiszemy <MathTex tex="Y \le X" />. Czytamy to jako „Y można otrzymać z X przez osobne zmiany w każdym miejscu”. Matematycy mówią wtedy, że Y jest <strong>restrykcją</strong> X.</p>
        <p>Wszystkie nowe wiersze zbudowaliśmy ze starych. Jeśli stare dawały się odtworzyć z dwóch, to i nowe dadzą się z nich zbudować. Ta sama zasada działa dla kolumn. Rząd przy takich operacjach nie wzrośnie.</p>
        <Takeaway title="Pierwsza przeszkoda dla algorytmu"><p>Z jednego wiersza (1, 1) można wytworzyć tysiące jego wielokrotności. Macierz nadal będzie miała rząd najwyżej 1. Nie odzyskamy macierzy wspólnego bitu o rzędzie 2. Wystarczyło porównać dwie liczby, żeby wykluczyć wszystkie takie próby.</p></Takeaway>
      </>,
      questions: <>
        <Check question="Czy po zlaniu stanów w jeden wiersz (1, 1) da się odzyskać poprzednią tabelę przez samo powielanie i mnożenie wierszy przez liczby?"
        options={["Tak, wystarczy zrobić dwie kopie wiersza (1, 1).", "Nie, obie pozycje w każdej kopii pozostaną równe."]} correct={1}
        explanation="Z wiersza (1, 1) przez mnożenie przez liczby powstanie (3, 3) albo (0, 0), ale nigdy (1, 0). Operacjami lokalnymi nie da się odtworzyć utraconego rozróżnienia." />
      </>,
      sources: [paper],
    },
  ],
};

export const spectrum: Chapter = {
  id: "widmo",
  opening: "Rząd macierzy pozwolił wykluczyć pewne przekształcenia między dwiema tabelami. Przy mnożeniu macierzy są już trzy miejsca na dane. Poszukamy miary, która działa także wtedy, gdy żadnego z nich nie chcemy pominąć.",
  title: "Jak wycenić powiązanie?",
  steps: [
    {
      id: "suma-i-iloczyn",
      title: "Co właściwie łączymy, gdy dokładamy drugi układ?",
      body: <>
        <Lead><p>W dużym obliczeniu ten sam fragment może wystąpić tysiące razy. Chcemy znać wycenę całości, gdy znamy już wyceny części. Nawet przy dwóch częściach musimy najpierw ustalić, czy wybieramy jedną z nich, czy korzystamy z obu.</p></Lead>
        <p>Zobaczmy najpierw, co ma zostać zapisane w tabeli. Przyjmijmy, że dwa końce przewodu mają uzgodnić jeden z dwóch stanów systemu X albo jeden z trzech stanów Y. W komunikacie zapisujemy również nazwę systemu. Dzięki temu X0 i Y0 znaczą co innego. Lista ma pięć pozycji, X0, X1, Y0, Y1 i Y2.</p>
        <p>Jeśli za każdym razem podajemy oba odczyty, pierwszy wybieramy na dwa sposoby, a dla każdego z nich drugi na trzy. Tym razem jest sześć par, 00, 01, 02, 10, 11 i 12.</p>
        <p>Ustaw w Y dwa stany. Oba rachunki dadzą 4. Przyjrzyj się samym zapisom i zmień liczbę stanów Y na trzy. Widać wtedy, dlaczego równość 2 + 2 = 2 × 2 była przypadkiem.</p>
        <Lab title="Porównaj dwa sposoby składania układów"><Combine /></Lab>
        <p>Te dwa sposoby łączenia mają w algebrze tensorów stałe nazwy i symbole. Rozłączne ustawienie układów obok siebie to <strong>suma prosta</strong> (<MathTex tex="X \oplus Y" />), a jednoczesne działanie obu układów równolegle to <strong>iloczyn tensorowy</strong> (<MathTex tex="X \otimes Y" />).</p>
        <Formula
          tex="X \oplus Y \qquad \text{oraz} \qquad X \otimes Y"
          parts={[
            {
              tex: "X \\oplus Y",
              label: "suma prosta",
              meaning: "Układy stoją rozłącznie obok siebie jako osobne zadania: korzystamy z X albo z Y, więc liczby zgodnych wariantów się dodają.",
            },
            {
              tex: "X \\otimes Y",
              label: "iloczyn tensorowy",
              meaning: "Oba układy działają równolegle naraz: każdy stan X występuje z każdym stanem Y, więc liczby zgodnych wariantów się mnożą.",
            },
          ]}
        />
        <h2>Po czym poznamy te operacje w tabeli?</h2>
          <p>Przy sumie prostej <MathTex tex="X \oplus Y" /> umieszczamy tabelę X w lewym górnym rogu, a tabelę Y w prawym dolnym rogu większej tablicy. Pozostałe pola wypełniamy zerami – dzięki temu obie strony muszą zawsze korzystać z tego samego systemu.</p>
          <p>Przy iloczynie tensorowym <MathTex tex="X \otimes Y" /> każdą kratkę tabeli X zastępujemy całą tabelą Y pomnożoną przez liczbę z tej kratki. Każdy wiersz i każda kolumna wyniku ma wtedy parę współrzędnych. Gdy obie tabele mają jedynki wyłącznie na przekątnej, wynik też ma jedynki wyłącznie na przekątnej.</p>
        <Takeaway title="Dwa sposoby łączenia"><p>W pierwszym układzie z komunikatu wiadomo, który system pracował. W drugim trzeba zapisać wynik obu systemów. Od naszej miary będziemy wymagać, by rozróżniała te sytuacje również dla bardziej złożonych tabel.</p></Takeaway>
      </>,
      sources: [paper],
    },
    {
      id: "punkt-widma",
      title: "Co można dostrzec, rozcinając układ w różnych miejscach?",
      body: <>
        <Lead><p>W archiwum astronomicznym A i w opisie filtra B trzeba uzgodnić pasmo. W tabeli odpowiedzi C nie ma już rubryki na pasmo. Gdy zapytamy, czy ten wybór wiąże A z resztą układu, odpowiemy „tak”. Gdy zapytamy o C, odpowiedź będzie inna.</p></Lead>
        <p>Nazwijmy taką liczbę <strong>wyceną</strong>. Symbol <MathTex tex="\varphi(T)" /> czytamy „fi od T”. Litera T oznacza tensor, a φ regułę, według której przypisujemy mu liczbę. Tabeli samych zer przypiszemy 0, a pojedynczej jedynce 1. Pozostałe wartości mają spełniać trzy warunki.</p>
        <ul>
          <li>Jeżeli z X możemy otrzymać Y przez lokalne zmiany, wycena Y nie może przewyższać wyceny X. Dzięki temu będziemy mogli wykryć przekształcenia niemożliwe.</li>
          <li>Gdy wybieramy między rozłącznymi układami i pamiętamy, którego użyliśmy, wyceny dodajemy.</li>
          <li>Gdy oba niezależne układy działają razem, wyceny mnożymy.</li>
        </ul>
        <Formula
          tex="\varphi(X \oplus Y) = \varphi(X) + \varphi(Y), \quad \varphi(X \otimes Y) = \varphi(X)\cdot\varphi(Y), \quad Y \le X \Rightarrow \varphi(Y) \le \varphi(X)"
          parts={[
            {
              tex: "\\varphi(X \\oplus Y) = \\varphi(X) + \\varphi(Y)",
              label: "addytywność",
              meaning: "Dwa rozłączne układy ustawione obok siebie mają wycenę równą sumie swoich wycen.",
            },
            {
              tex: "\\varphi(X \\otimes Y) = \\varphi(X)\\cdot\\varphi(Y)",
              label: "multiplikatywność",
              meaning: "Dwa układy działające równolegle naraz mają wycenę równą iloczynowi swoich wycen.",
            },
            {
              tex: "Y \\le X \\Rightarrow \\varphi(Y) \\le \\varphi(X)",
              label: "monotoniczność",
              meaning: "Jeśli choć jedna taka wycena wzrosłaby po przejściu od X do Y, lokalne przekształcenie X w Y jest niemożliwe.",
            },
          ]}
        />
        <p>W układzie złożonym wyłącznie z A i B tabela wspólnego bitu to suma prosta dwóch pojedynczych jedynek. Jedna jest w polu 00, a druga w 11. Zatem jej wycena musi wynosić 1 + 1 = 2.</p>
        <p>Teraz uwzględnijmy C. Na razie badamy sam wybór pasma, więc w C zostawiamy jedno ustalone oznaczenie. Ułóżmy tabelę na nowo. Stan A wyznacza wiersz, a para stanów B i C wyznacza kolumnę. Takie zebranie kilku indeksów w jeden nazywamy <strong>spłaszczeniem</strong> tensora.</p>
        <p>Tu łatwo o pomyłkę. Suma prosta dwóch jedynek w trzech miejscach dałaby wpisy 000 i 111. Wtedy także C odróżniałoby oba stany. Tymczasem gdy bit dzielą tylko A i B, a w C ustalimy 0, dostajemy 000 i 110. To inny tensor.</p>
        <p>Gdy odłączymy A od grupy BC, w dwóch wierszach A jedynki stoją w różnych kolumnach. Rząd wynosi 2. Gdy odłączymy C od grupy AB, mamy tylko jeden niezerowy wiersz, więc rząd wynosi 1. Dwie różne reguły mierzą w tej samej tabeli zależność między różnymi grupami.</p>
        <p>W każdym z tych dwóch sposobów liczymy rząd macierzy. Podział na grupy trzeba ustalić raz i zachować przy wszystkich porównaniach. Rząd przy lokalnych zmianach nie wzrasta. Dla macierzy ustawionych w osobnych blokach niezależne wiersze z obu bloków się dodają, a przy iloczynie tensorowym tworzą wszystkie możliwe pary.</p>
        <p>Regułę spełniającą trzy warunki nazywamy <strong>punktem widma</strong>. Zbiór takich reguł nosi nazwę <strong>widma Strassena</strong>. Słowo „widmo” ma tu drugie znaczenie. Mówimy już o zbiorze matematycznych wycen.</p>
        <Lab title="Czy przewód przecina linię podziału?"><Cut /></Lab>
        <Aside title="Skąd pochodzi nazwa „widmo asymptotyczne Strassena”?">
          <p>Każdy podział miejsc na dwie grupy daje prosty punkt widma (zwany rzędem spłaszczenia). Niemiecki matematyk Volker Strassen opisał zbiór wszystkich możliwych uczciwych wycen – również znacznie subtelniejszych niż proste cięcia – aby badać, co da się zbudować z bardzo wielu równoległych kopii tensora.</p>
        </Aside>
        <Takeaway title="Po co nam kilka wycen?"><p>Jeśli choć jedna dopuszczalna wycena daje dla X wartość 2, a dla Y wartość 3, przejście od X do Y jest wykluczone. Inna wycena może akurat tej różnicy nie zauważyć.</p></Takeaway>
      </>,
      questions: <>
        <Check question="Wspólny bit między A i B ma na przekątnej dwie jedynki – jest sumą prostą dwóch pojedynczych jedynek. Ile musi wynosić jego wycena φ?"
        options={["1", "2", "4"]} correct={1}
        explanation="Każda pojedyncza jedynka ma wycenę 1. Złożenie ich w sumę prostą wymusza dodanie: 1 + 1 = 2, mimo że tabela ma cztery pola." />
      </>,
      sources: [paper],
    },
    {
      id: "logarytm",
      title: "Jak z ośmiu możliwości odczytać trzy decyzje?",
      body: <>
        <Lead><p>Przy równoległym połączeniu dwóch układów wyceny się mnożą. Tymczasem gdy do dwóch niezależnych bitów dokładamy trzy kolejne, otrzymujemy pięć bitów. Przyda się skala, w której mnożenie wycen stanie się dodawaniem.</p></Lead>
        <p>Na razie rozpatrujemy tylko dwa miejsca, A i B. Jeden wspólny bit ma wycenę 2. Dwa niezależne bity wspólne dla tej samej pary dają 2 × 2 = 4 możliwości, trzy dają 8, a pięć aż 32.</p>
        <Lab title="Dodaj bit i obserwuj, jak podwaja się liczba stanów"><BitCount /></Lab>
        <p>Ustaw trzy przełączniki. Widać osiem stanów, bo <MathTex tex="2^3=8" />. Odwróćmy rachunek. Ile razy trzeba podwoić jedynkę, by otrzymać osiem? Trzy razy. Wykładnik, do którego podnosimy 2, by otrzymać liczbę x, to <strong>logarytm o podstawie 2</strong>. Stąd <MathTex tex="\log_2 8=3" />.</p>
        <p>Połączmy układ o czterech możliwościach z układem o ośmiu możliwościach. Razem dają 4 × 8 = 32 pary. Pierwszą część wyboru można zapisać dwiema cyframi, drugą trzema. Zapis całej pary ma więc pięć cyfr. To samo mówi równość <MathTex tex="\log_2(4\cdot8)=\log_2 4+\log_2 8=2+3" />.</p>
        <p>Dla każdego niezerowego tensora możemy wybrać po jednej współrzędnej na każdej osi tak, by został jeden niezerowy wpis. Wystarczy pomnożyć go przez jego odwrotność, by dostać 1. Skoro te lokalne kroki nie zwiększają wyceny, wynosiła ona co najmniej 1. Jej logarytm jest więc nieujemny.</p>
        <p>Ponieważ przy iloczynie tensorowym wyceny się mnożą, po zmianie skali ich logarytmy się dodają.</p>
        <Formula
          tex="\log_2 \varphi(X \otimes Y) = \log_2 \varphi(X) + \log_2 \varphi(Y)"
          parts={[
            {
              tex: "\\log_2 \\varphi(X \\otimes Y)",
              label: "cena całości",
              meaning: "Logarytm o podstawie 2 z wyceny dwóch układów działających równolegle naraz.",
            },
            {
              tex: "\\log_2 \\varphi(X) + \\log_2 \\varphi(Y)",
              label: "suma cen składowych",
              meaning: "Logarytm zamienia mnożenie wycen w zwykłe dodawanie – niezależne przewody można sumować jak zwykłe koszty.",
              lesson: { to: "/lekcja/pp2026-lo-2-matematyka-podstawowy/prawa-dzialan-na-logarytmach", label: "Prawa działań na logarytmach" },
            },
          ]}
        />
        <Aside title="A co z układem o trzech możliwościach?">
          <p>Liczba 3 leży między 2 i 4, więc <MathTex tex="\log_2 3" /> leży między 1 i 2 – wynosi około 1,585. Pojedynczego wyboru spośród trzech nie da się zapisać ułamkiem przełącznika. Ale już pięć niezależnych wyborów daje <MathTex tex="3^5 = 243" /> wyniki, które mieszczą się w 8 bitach, bo <MathTex tex="2^8 = 256" />. To zaledwie 1,6 bitu na jeden wybór.</p>
          <p>Przy zapisie całej serii musimy zaokrąglić liczbę bitów w górę tylko raz. Przy stu wyborach tracimy na tym mniej niż jedną setną bitu na wybór. Przy tysiącu mniej niż jedną tysięczną. Tak dochodzimy do wartości granicznej <MathTex tex="\log_2 3" />. To pierwszy przykład pytania <strong>asymptotycznego</strong>, czyli pytania o zachowanie przy coraz większej liczbie kopii.</p>
        </Aside>
        <Refresh><Lesson to="/lekcja/pp2026-lo-1-matematyka-podstawowy/logarytm">Logarytmy od podstaw</Lesson> · <Lesson to="/lekcja/pp2026-lo-2-matematyka-podstawowy/prawa-dzialan-na-logarytmach">Prawa działań</Lesson></Refresh>
        <Takeaway title="Dwie skale dla tego samego układu"><p>Dla dwóch połączonych miejsc trzy niezależne wspólne bity dają 8 zgodnych ustawień. Na skali logarytmicznej odczytujemy 3. W tej skali ceny niezależnych układów można dodawać.</p></Takeaway>
      </>,
      sources: [paper],
    },
    {
      id: "cena-bitu",
      title: "Od wspólnego bitu do odległości",
      body: <>
        <Lead><p>Mamy już sposób mierzenia pojedynczej zależności. Zamiast pytać, ile informacji łączy wszystkie dane w obserwatorium, zmierzymy tę samą prostą rzecz dla każdej pary miejsc. Ile według jednej ustalonej reguły jest wart jeden wspólny bit?</p></Lead>
        <p>Wybieramy punkt widma <MathTex tex="
        arphi" />. Pozostawiamy jeden przewód między A i B, a w pozostałych miejscach po jednym ustalonym stanie. Wycenę tego układu przeliczamy logarytmem na skalę, w której niezależne kopie się dodają.</p>
        <p>Na końcu wybieramy jednostkę. Mnożymy wszystko przez tę samą dodatnią liczbę s, tak jak przy przejściu z metrów na centymetry pomnożylibyśmy wszystkie długości przez 100. Otrzymaną liczbę nazywamy <strong>ceną</strong> i oznaczamy d(A, B).</p>
        <Formula
          tex="d(A, B) = s \cdot \log_2 \varphi(\text{przewód } AB)"
          parts={[
            {
              tex: "d(A, B)",
              label: "cena przewodu A–B",
              meaning: "Nieujemna cena pojedynczego przewodu między A i B (przy skali s = 1 jest równa po prostu log₂ φ(przewód AB)). W kolejnym rozdziale okaże się odległością między punktami A i B.",
            },
            {
              tex: "s",
              label: "wspólna skala",
              meaning: "Jeden wspólny mnożnik ustalający jednostkę miary dla całej sieci miejsc – jak zamiana metrów na kilometry.",
            },
            {
              tex: "\\log_2 \\varphi(\\text{przewód } AB)",
              label: "wartość w bitach",
              meaning: "Logarytm z uczciwej wyceny przewodu AB. Dla samych dwóch miejsc wynosi 1, ale w sieci wielu miejsc różne pary przewodów mogą otrzymywać różne wartości.",
            },
          ]}
        />
        <p>Sprawdźmy najpierw najprostszy układ z dwoma miejscami A i B. Ponieważ dla przewodu A–B mamy <MathTex tex="\varphi = 2" />, jego wartość w bitach wynosi <MathTex tex="\log_2 2 = 1" />. Po przemnożeniu przez skalę (na przykład 3) jeden przewód kosztuje tyle co ta skala, a <MathTex tex="k" /> niezależnych przewodów kosztuje <MathTex tex="k" /> razy więcej.</p>
        <Lab title="Jednostka miary i liczba wspólnych bitów"><WireScale /></Lab>
        <p>Przy skali 2 trzy przewody kosztują 6. Przesuń samą skalę na 3. Cena rośnie do 9, choć nie przybył żaden przewód. Dlatego porównanie wymaga tej samej jednostki i tej samej reguły wyceny.</p>
        <p>Logarytm zachowuje kolejność dodatnich liczb, podobnie mnożenie przez dodatnią stałą. Jeśli więc jedna wycena daje po przeliczeniu ceny 6 i 8, lokalne przekształcenie tańszego układu w droższy jest niemożliwe.</p>
        <p>W układzie z trzema miejscami jeden bit wspólny dla całej trójki ma wycenę 2. Można z niego otrzymać bit dla samej pary, zsumowawszy warstwy trzeciego miejsca. Dlatego wycena przewodu mieści się między 1 a 2. Jej logarytm leży między 0 a 1. Dopiero skala s pozwala zapisywać na mapie długości takie jak 3 czy 5.</p>
        <Aside title="Gdzie zaczyna się naprawdę trudne pytanie?">
          <p>Ustalenie jednej ceny jest łatwe, bo możemy dobrać jednostkę. Kiedy ustalimy ceny dla A–B oraz B–C, jednostki nie wolno już zmienić dla A–C. Wszystkie te pary są częścią jednego układu.</p>
          <p>Czy da się wtedy uzyskać ceny 3, 4 i 5 dla trzech różnych par? A czy da się uzyskać ceny 1, 1 i 10? I co się wydarzy, gdy dołożymy czwarte miejsce? Właśnie od tego pytania zaczniemy następny rozdział.</p>
        </Aside>
        <Takeaway title="Jedna skala dla całej mapy"><p>Mamy już po jednej liczbie dla każdej pary miejsc. Czy A i B mogą dostać 1, B i C również 1, a A i C aż 10? Zobaczymy, że odpowiedź da się znaleźć, zmieniając wyłącznie zapis w B.</p></Takeaway>
      </>,
      sources: [paper],
    },
  ],
};
