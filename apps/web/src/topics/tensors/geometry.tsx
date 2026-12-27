import { type Chapter, Aside, Check, Formula, Lab, Lead, Lesson, MathTex, Takeaway, Term } from "../lesson";
import { EuclideanWire, Hull, JoinWires, MapLimits, SquareTest, TriangleLabels } from "./geometryLabs";
import { Shadow } from "./Shadow";

const paper = "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/paper.pdf";

function reference(section: string) {
  return [{ label: "OpenAI · Euclidean geometry in the asymptotic spectrum of tensors · " + section, url: paper }];
}

export const geometry: Chapter = {
  id: "geometria",
  opening: "Na mapie cen mamy liczby dla każdej pary miejsc. Nie wiemy jeszcze, czy wolno traktować je jak odległości. Sprawdzimy najpierw, czy przejście przez pośrednika może być tańsze od bezpośredniego połączenia.",
  title: "Jak z ceny powstaje odległość?",
  steps: [
    {
      id: "dwa-przewody",
      title: "Jak z dwóch połączeń powstaje trzecie?",
      body: (
        <>
          <Lead><p>Załóżmy, że wycena daje 1 za wspólny bit A i B, tyle samo za wspólny bit B i C, a za zgodność A i C aż 10. Żeby obalić tę wycenę, wystarczy pokazać, jak z dwóch tanich połączeń uzyskać drogie.</p></Lead>
          <p>Weźmy trzy miejsca A, B i C oraz dwa oddzielne przewody: jeden łączy A z B (jego cena to <MathTex tex="d(A, B)" />), a drugi łączy B z C (cena <MathTex tex="d(B, C)" />). Zanim cokolwiek zrobimy, oba bity są zupełnie niezależne, więc mamy cztery możliwe układy: 00, 01, 10 oraz 11.</p>
          <p>W miejscu B są dwa odczyty. Pierwszy zgadza się z A, drugi z C. Jeśli w B widzimy 01, to A pokazuje 0, a C pokazuje 1. Kiedy w B widzimy 11, również na obu końcach musi być 1.</p>
          <p>Potrzebujemy tylko tych przypadków, w których A i C mają tę samą cyfrę. W B widać oba odczyty, więc tu możemy wykonać całą operację. Cztery warstwy tabeli oznaczamy kolejno 00, 01, 10, 11. Mnożymy je odpowiednio przez 1, 0, 0, 1 i dodajemy.</p>
          <p>W rezultacie z czterech warstw zostaje jedna. Zastosowaliśmy dokładnie ten sam przepis dla każdego pola A i C. Jest to więc dozwolona lokalna zmiana w B.</p>
          <p>W laboratorium poniżej pierwsza kolumna pokazuje stan w A, środkowa parę końcówek w B, a ostatnia stan w C. Kliknij „Połącz lokalnie w B” i sprawdź, co zostaje na skrajnych końcach A i C.</p>
          <Lab title="Co zostaje na końcach A i C po złączeniu przewodów w B?"><JoinWires /></Lab>
          <p>Po zsumowaniu warstw zostały tylko dwie jedynki, przy 00 i 11 na końcach A i C. Powstała tabela pojedynczego przewodu A–C.</p>
          <p>Ceny niezależnych przewodów dodajemy. Ich połączenie w B nie zwiększa ceny. Gdy zapiszemy te dwa fakty w jednym wierszu, otrzymamy znajomy wzór.</p>
          <Formula
            tex="d(A, C) \le d(A, B) + d(B, C)"
            parts={[
              {
                tex: "d(A, C)",
                label: "cena prosto z A do C",
                meaning: "Cena jednego bezpośredniego przewodu łączącego miejsca A i C, czyli wynik operacji wykonanej w punkcie B.",
              },
              {
                tex: "\\le",
                label: "nie większa niż",
                meaning: "Lokalna operacja w jednym miejscu (tutaj w B) nigdy nie może podnieść ceny tensora – dlatego wynik nie może być droższy od zestawu startowego.",
              },
              {
                tex: "d(A, B) + d(B, C)",
                label: "suma cen dwóch przewodów",
                meaning: "Łączna cena dwóch niezależnych przewodów A–B oraz B–C przed ich złączeniem. Dla niezależnych połączeń ceny po prostu się dodają.",
                lesson: { to: "/lekcja/pp2025-sp-7-matematyka/nierownosc-trojkata", label: "Nierówność trójkąta" },
              },
            ]}
          />
          <p>To <Lesson to="/lekcja/pp2025-sp-7-matematyka/nierownosc-trojkata">nierówność trójkąta</Lesson>. Zwykle uzasadniamy ją rysunkiem. Tutaj wynikła z dodawania tabel. W żadnym miejscu dowodu nie zakładaliśmy, że punkty leżą na płaszczyźnie.</p>
          <Aside title="Dlaczego złączenie w B jest dozwoloną operacją lokalną?">
            <p>W punkcie B widzimy cztery pary etykiet: 00, 01, 10 oraz 11. Przypisujemy parom zgodnym (00 i 11) wagę 1, a parom niezgodnym (01 i 10) wagę 0, po czym sumujemy po wszystkich parach w B. Ponieważ każdy wkład mnożymy przez ustaloną liczbę i dodajemy wyniki, jest to <strong>lokalne przekształcenie liniowe</strong> działające wyłącznie na indeksie w B.</p>
            <p>Nie dotykamy przy tym ani A, ani C. Indeks w B znika, a między A i C zostają dokładnie dwa niezerowe wpisy tensora: przy 00 i przy 11.</p>
          </Aside>
          <Aside title="Czy cena zero oznacza to samo miejsce?">
            <p>Cena jest nieujemna, bo wycena niezerowego tensora wynosi co najmniej 1. Przewód A–B i B–A opisują tę samą zgodność, więc ich ceny są równe. Dla A i A nie trzeba uzgadniać dwóch różnych miejsc. Wystarczy pojedyncza jedynka, której wycena wynosi 1, a cena 0.</p>
            <p>Warto przypomnieć sobie cięcie oddzielające C od pary AB. Przewód A–B zostaje w całości po jednej stronie. Rząd spłaszczenia wynosi 1, zatem cena A–B wynosi 0, chociaż A i B są dwoma miejscami.</p>
            <p>Taką wersję odległości nazywamy <strong>pseudometryką</strong>. Wystarczy skleić w jeden punkt wszystkie miejsca odległe od siebie o zero, a dostajemy pełnoprawną odległość, czyli metrykę.</p>
          </Aside>
          <Takeaway title="Odległość pojawia się przed rysunkiem"><p>Z połączeń za 1 i 1 uzyskaliśmy połączenie A z C. Jego cena może więc wynosić najwyżej 2. Tak z reguł przekształcania tabel dostajemy pierwszą wskazówkę, że ceny mogą pełnić rolę odległości.</p></Takeaway>
        </>
      ),
      questions: <>
        <Check
          question="Przewód AB kosztuje 3, a przewód BC kosztuje 4. Co na pewno wiadomo już o cenie przewodu AC?"
          options={["Kosztuje dokładnie 7.", "Kosztuje najwyżej 7.", "Kosztuje dokładnie 5."]}
          correct={1}
          explanation="Z łącznej ceny 3 + 4 umiemy lokalnie w B otrzymać przewód AC, więc jego cena nie może przekroczyć 7. Aby wyliczyć dokładnie 5 z twierdzenia Pitagorasa, trzeba byłoby jeszcze wiedzieć, że w B jest kąt prosty i że mamy płaską geometrię euklidesową."
        />
      </>,
      sources: reference("§ 2, s. 7–8"),
    },
    {
      id: "cztery-rogi",
      title: "Czy każda mapa odległości może być mapą cen?",
      body: (
        <>
          <Lead><p>Każda trójka punktów na mapie może spełniać nierówność trójkąta, a mimo to całej mapy nie da się uzyskać z jednej wyceny. Pierwszą przeszkodę widać już przy czterech punktach.</p></Lead>
          <p>Oznaczmy cztery bramy parku kolejno A, B, C i D. Między sąsiednimi bramami droga ma długość 1. Zmienimy teraz to, które drogi są dostępne i jak mierzymy ich długość.</p>
          <p><strong>Przez park.</strong> Na planie kwadratu o boku 1 można iść po prostej. Odległość do przeciwległej bramy wynosi <MathTex tex="\sqrt{2}" />.</p>
          <p><strong>Przez rozdroże.</strong> Teraz rysunek przedstawia sieć połączeń. Każda z czterech gałęzi ma przypisaną długość ½, niezależnie od długości kreski na ekranie. Między dowolnymi dwiema bramami trzeba przejść dwie gałęzie, czyli ½ + ½ = 1.</p>
          <p><strong>Tylko ulicami.</strong> Gdy bramy są zamknięte, dojście do przeciwległego rogu wymaga przejścia dwóch boków. Droga ma długość 2.</p>
          <p>W każdym z tych przykładów liczymy długość najkrótszej dostępnej drogi. Pójście przez dodatkową bramę nie może jej skrócić. Wszystkie trzy mapy spełniają więc nierówność trójkąta.</p>
          <p>Autorzy preprintu o geometrii tensorów wyprowadzają z reguł wyceny dodatkowe ograniczenie. Nazwijmy odległości AC i BD przekątnymi. Nawet jeśli droga zakręca, mierzymy ją zgodnie z regułami wybranej mapy. <strong>Suma kwadratów przekątnych nie może przekroczyć sumy kwadratów boków.</strong></p>
          <Formula
            tex="AC^2 + BD^2 \le AB^2 + BC^2 + CD^2 + DA^2"
            parts={[
              {
                tex: "AC^2 + BD^2",
                label: "kwadraty przekątnych",
                meaning: "Suma kwadratów odległości między obiema parami przeciwległych rogów czworokąta (w laboratorium pokazuje ją górny słupek „Przekątne²”).",
              },
              {
                tex: "\\le",
                label: "granica płaskości",
                meaning: "Równość zachodzi na przykład w prostokącie na płaszczyźnie. Przekroczenie granicy wyklucza mapę. Spełnienie tej jednej nierówności nie wystarcza do skonstruowania wyceny.",
              },
              {
                tex: "AB^2 + BC^2 + CD^2 + DA^2",
                label: "kwadraty czterech boków",
                meaning: "Suma kwadratów długości wszystkich czterech boków obwodu. Dla kwadratu o boku 1 wynosi 1² + 1² + 1² + 1² = 4 (dolny słupek „Boki²”).",
              },
            ]}
          />
          <p>Po prawej stronie zawsze mamy 1² + 1² + 1² + 1² = 4. Porównajmy z tą liczbą lewą stronę. Na trawniku każda przekątna wnosi 2, razem 4. Na rozdrożu każda wnosi 1, razem 2.</p>
          <Lab title="Sprawdź test czterech rogów na trzech mapach parku"><SquareTest /></Lab>
          <p>Przy zamkniętych bramach dostajemy 2² + 2² = 8. Ponieważ 8 przekracza 4, żadna z rozważanych wycen nie może jednocześnie przypisać tych sześciu odległości sześciu parom bram.</p>
          <Aside title="Gdzie tu krzywizna i co oznacza warunek CAT(0)?">
            <p>Wyobraź sobie trójkąt utworzony z najkrótszych dróg w jakiejś przestrzeni, a obok narysuj na płaskiej kartce trójkąt porównawczy o dokładnie takich samych długościach boków. Zaznacz w obu środek jednego boku i zmierz odległość do przeciwległego wierzchołka.</p>
            <p>Jeśli w badanej przestrzeni taka odległość (oraz odległość między dowolnymi dwoma odpowiadającymi sobie punktami na bokach) jest zawsze <strong>równa lub mniejsza</strong> niż na płaskiej kartce, mówimy, że przestrzeń ma niedodatnią krzywiznę – spełnia warunek <strong>CAT(0)</strong>. Mówiąc obrazowo: jej trójkąty nie są „grubsze” niż płaskie.</p>
            <p>Na drzewie część tras biegnie tym samym ramieniem. Dwa punkty leżące na różnych drogach mogą się wręcz pokryć. W preprincie autorzy opisują, jak odległości uzyskane z wycen osadzić w przestrzeni spełniającej warunek CAT(0). Test czterech punktów jest jedną z konsekwencji tego wyniku.</p>
          </Aside>
          <Takeaway title="Co rozstrzyga test"><p>Dla ulic wokół parku trzy bramy naraz nigdy nie ujawnią sprzeczności. Cztery dają niemożliwe 8 ≤ 4. Pozostałe mapy przeszły ten test. Nadal potrzebujemy dowodu, że istnieją wyceny, które je realizują.</p></Takeaway>
        </>
      ),
      sources: reference("tw. 4.3 i nierówność dla czterech punktów, § 4"),
    },
    {
      id: "plaska-przestrzen",
      title: "Kiedy cenę można zmierzyć linijką?",
      body: (
        <>
          <Lead><p>Na zwykłej kartce możemy zaznaczyć tysiąc punktów i od razu zmierzyć odległość każdej pary. Czy jedna wycena potrafi jednocześnie odtworzyć wszystkie te wyniki?</p></Lead>
          <p>Zacznijmy od prostokąta. Na płaszczyźnie suma kwadratów przekątnych równoległoboku równa się sumie kwadratów jego boków. To osobne prawo geometrii euklidesowej. Poprzedni test dopuszczał też nierówność ostrą.</p>
          <p>W prostokącie obie przekątne są równe, a każdy bok ma naprzeciwko drugi tej samej długości. Mamy więc <MathTex tex="2 AC^2 = 2 AB^2 + 2 BC^2" />. Podzielenie obu stron przez dwa daje <Lesson to="/lekcja/pp2025-sp-8-matematyka/pitagoras-skad-ten-wzor">twierdzenie Pitagorasa</Lesson>.</p>
          <Formula
            tex="AC^2 = AB^2 + BC^2"
            parts={[
              {
                tex: "AC^2",
                label: "kwadrat przekątnej",
                meaning: "Kwadrat bezpośredniej odległości (i docelowej ceny przewodu) między punktami A oraz C na płaskiej kartce.",
              },
              {
                tex: "AB^2 + BC^2",
                label: "suma kwadratów przyprostokątnych",
                meaning: "W kącie prostym przy B reguła równoległoboku upraszcza się do twierdzenia Pitagorasa. Dla AB = 3 i BC = 4 daje to 9 + 16 = 25, więc AC = 5.",
                lesson: { to: "/lekcja/pp2025-sp-8-matematyka/pitagoras-skad-ten-wzor", label: "Twierdzenie Pitagorasa" },
              },
            ]}
          />
          <p>W laboratorium poniżej kąt przy B jest prosty, a bok BC ma stałą długość 4. Przesuwaj suwak, aby zmieniać wysokość AB, i porównuj górny pasek (trasa przez B, czyli AB + BC) z dolnym paskiem (bezpośrednia odległość AC na płaskiej kartce).</p>
          <Lab title="Kąt prosty w B: droga przez B kontra bezpośredni przewód"><EuclideanWire /></Lab>
          <p>Przy AB = 3 i BC = 4 otrzymujemy AC = 5. Z samej nierówności trójkąta wynikało tylko, że AC nie przekracza 7. Liczba 5 pojawiła się dzięki założeniu, że mierzymy na płaszczyźnie i kąt w B jest prosty.</p>
          <p>Wpisaliśmy trzy liczby. Żeby uznać je za ceny, trzeba jeszcze wycenić wszystkie tensory na tych punktach, także te, których tu nie rysujemy. Żadna z lokalnych zmian nie może zwiększać ceny. Co więcej, gdy dodamy na kartce nowe punkty, wszystkie wcześniejsze ceny muszą się zachować.</p>
          <p>Istnienie takiej rodziny wycen jest głównym wynikiem omawianego preprintu. Autorzy przedstawiają konstrukcję dla dowolnej skończonej liczby wymiarów. Kartka jest jednym z przypadków. Konstrukcji tej nie wyprowadziliśmy z twierdzenia Pitagorasa.</p>
          <Aside title="Dlaczego w tej pracy pada słowo „przestrzeń Hilberta”?">
            <p>W codziennej geometrii to określenie brzmi tajemniczo, ale kryje się za nim bardzo prosta idea rozszerzania twierdzenia Pitagorasa. Na płaskiej kartce (2 wymiary) różnice współrzędnych 3 i 4 dają kwadrat odległości <MathTex tex="3^2 + 4^2 = 25" />, czyli długość 5. W zwykłej przestrzeni (3 wymiary) po dopisaniu różnicy 12 dostajemy <MathTex tex="3^2 + 4^2 + 12^2 = 169" />, czyli długość 13. W czwartym wymiarze dodajemy czwarty kwadrat, i tak dalej.</p>
            <p>Przykładem <strong>przestrzeni Hilberta</strong> jest już zwykła płaszczyzna. Istnieją też przykłady nieskończenie wymiarowe. Punktem może być cały ciąg liczb, o ile suma ich kwadratów jest skończona. Długość takiego ciągu liczymy jak przed chwilą, biorąc pierwiastek z tej sumy. W twierdzeniu 1.1 autorzy dopuszczają także takie przestrzenie. Do opisania pojedynczego tensora wybierają skończenie wiele miejsc.</p>
          </Aside>
          <Takeaway title="Dwie różne części rozumowania"><p>Twierdzenie Pitagorasa daje odległość 5. Twierdzenie autorów preprintu pozwala dobrać wycenę, w której ta odległość jest ceną wspólnego bitu. Do drugiego wniosku sam rachunek 3² + 4² nie wystarcza.</p></Takeaway>
        </>
      ),
      sources: reference("tw. 1.1, 1.2 oraz 6.1"),
    },
    {
      id: "jeden-czy-trzy",
      title: "Czy trzy zgodne odczyty oznaczają jeden wspólny bit?",
      body: (
        <>
          <Lead><p>W obserwatorium każda para tabel uzgadniała coś innego. W przepisie na szybkie mnożenie wszystkie trzy tabele mogą odwoływać się do tego samego numeru. Jak odróżnić te dwie sytuacje, skoro rysujemy wciąż te same trzy punkty?</p></Lead>
          <p>Zostawmy punkty A, B i C na płaszczyźnie, w odległościach 3, 4 i 5. W pierwszym układzie wszyscy odczytują wynik jednego rzutu monetą. Zapis 000 albo 111 wymienia po jednej cyfrze z każdego miejsca.</p>
          <p>W drugim układzie każda para ma własną monetę. Nazwijmy ich wyniki i, j, k, odpowiednio dla AB, BC i AC. Teraz zapis 010 wymienia wyniki <strong>trzech rzutów</strong>. Każde miejsce widzi dwa z nich. A odczytuje (i, k) = (0, 0), B odczytuje (i, j) = (0, 1), a C odczytuje (j, k) = (1, 0).</p>
          <p>W pierwszym układzie mamy dwa stany, w drugim osiem. Nawet jeżeli trzy oddzielne monety raz pokażą to samo, przy następnej próbie ich wyniki mogą się rozejść.</p>
          <Lab title="Ten sam trójkąt 3–4–5, dwa zupełnie różne powiązania"><TriangleLabels /></Lab>
          <p>Trzy niezależne bity dla trzech par kosztują razem 3 + 4 + 5 = 12. Do jednego bitu wspólnego dla wszystkich ta suma nie pasuje. Spróbujmy ustalić jego cenę z tego, co już umiemy.</p>
          <p><strong>Co najmniej 5.</strong> Zsumujmy dwie warstwy wspólnego bitu w B z wagami 1 i 1. Zapis 000 pozostawi na końcach 00, a 111 pozostawi 11. Otrzymaliśmy przewód A–C wart 5. Operacja lokalna nie zwiększyła ceny, więc przed nią mieliśmy co najmniej 5.</p>
          <p><strong>Co najwyżej 7.</strong> Zacznijmy od przewodów A–B i B–C za 3 i 4. Jak w pierwszym kroku tego rozdziału usuńmy w B pary niezgodne. Tym razem zachowajmy w B wspólną cyfrę. Para 00 daje 0, para 11 daje 1. W całym układzie zostają dokładnie 000 i 111. Wystarczyły nam zasoby warte 7.</p>
          <p>Te dwie konstrukcje dają przedział od 5 do 7. Dokładna wartość <strong>6</strong>, którą pokazuje rysunek, korzysta z twierdzenia autorów preprintu dla ich wyceny na płaszczyźnie. Następny krok wyjaśni geometryczną część tego wyniku.</p>
          <Takeaway title="Ten sam rysunek, inne zadania"><p>Na płaszczyźnie dla boków 3, 4 i 5 trzy niezależne bity dla trzech par kosztują 12. Jeden bit wspólny dla całej trójki kosztuje 6. Zobaczmy, skąd bierze się połowa obwodu.</p></Takeaway>
        </>
      ),
      questions: <>
        <Check
          question="W układzie z trzema osobnymi parami każda para (AB, BC i AC) rzuciła własną monetą. Przypadkiem we wszystkich trzech rzutach wypadł orzeł. Czy to obniża cenę układu z 12 do 6?"
          options={["Tak, bo teraz wszystkie pary mają taki sam wynik.", "Nie, cena nadal wynosi 12."]}
          correct={1}
          explanation="Wycena dotyczy całej struktury dopuszczalnych stanów (tensora), a nie jednego losowania. W układzie trzech osobnych par nadal istnieje 8 równoprawnych kombinacji wyników, więc jego cena pozostaje równa 12."
        />
      </>,
      sources: reference("rys. 1 na s. 2, tw. 5.3"),
    },
    {
      id: "cien-trojkata",
      title: "Co można wyczytać z cienia trójkąta?",
      body: (
        <>
          <Lead><p>Obwód pozwala wycenić wspólny bit trzech punktów na kartce. Gdy cztery punkty tworzą piramidę, który obwód mielibyśmy zmierzyć? Potrzebujemy wielkości, która ma sens także w przestrzeni.</p></Lead>
          <p>Autorzy preprintu wiążą cenę bitu z uśrednioną szerokością figury, przeliczoną tak, by dla odcinka dawała jego długość. Szerokość w jednym kierunku zmierzymy, rzutując figurę na prostą. Sprawdźmy na płaszczyźnie, skąd przy takim pomiarze bierze się połowa obwodu.</p>
          <p>Wyobraź sobie lampę świecącą pionowo z góry na nasz trójkąt 3–4–5 oraz poziomą linijkę na dole. Cały trójkąt rzuca na linijkę jeden ciągły <Term definition="Rzut prostopadły na prostą. Z każdego punktu prowadzimy pionowy promień w dół do linijki i zaznaczamy odcinek między skrajnym lewym a skrajnym prawym trafieniem.">cień</Term> – od najbardziej wysuniętego w lewo do najbardziej wysuniętego w prawo wierzchołka.</p>
          <p>A teraz spójrz osobno na cienie trzech boków: <MathTex tex="c(AB)" />, <MathTex tex="c(BC)" /> oraz <MathTex tex="c(CA)" /> (oznaczamy tak długości ich cieni na linijce). Jakkolwiek obrócisz trójkąt, jeden wierzchołek zawsze ląduje najbardziej na lewo, drugi najbardziej na prawo, a trzeci gdzieś pomiędzy nimi (albo dokładnie nad jednym ze skrajnych).</p>
          <p>Przyjrzyjmy się najpierw szczególnemu ustawieniu, w którym bok długości 5 leży dokładnie poziomo. Przyjmijmy jego lewy koniec za zero. Cały cień ma długość 5. Dwa krótsze boki dają odcinki długości 1,8 i 3,2, które razem pokrywają te same 5 jednostek. Suma długości cieni trzech boków wynosi 10.</p>
          <p>Po obrocie mogą się zmienić skrajne wierzchołki. Zawsze jednak jeden bok łączy skrajne punkty cienia, a pozostałe dwa pokonują tę samą odległość z przystankiem po drodze. Nawet kiedy jeden z boków rzuca cień długości zero, pozostałe dwa pokrywają cały odcinek.</p>
          <Lab title="Każdy bok rzuca swój cień – sprawdź przy dowolnym obrocie"><Shadow /></Lab>
          <p>Po obrocie o pół obrotu szerokości zaczynają się powtarzać. Wystarczy więc wziąć średnią ze wszystkich kierunków od 0° do 180°. Rysunek przybliża ją, mierząc co jeden stopień. Nawet jednostkowy odcinek ma średni cień krótszy niż 1, bo przy ukośnym ustawieniu jego rzut się skraca.</p>
          <p>Podzielmy każdą średnią przez średni cień odcinka jednostkowego. Odcinek długości 3 przy każdym ustawieniu daje cień trzy razy dłuższy niż równoległy odcinek długości 1, więc po podzieleniu odzyskujemy 3. Tak przeliczoną średnią nazywamy <strong>znormalizowaną średnią szerokością</strong> W.</p>
          <p>Ponieważ przy każdym kącie suma cieni trzech boków jest równa podwojonemu cieniowi trójkąta, ta sama równość przetrwa uśrednianie i dzielenie przez stałą skalę. Po przeliczeniu cienie boków stają się ich prawdziwymi długościami <MathTex tex="a, b, c" />, więc dostajemy <MathTex tex="2 \cdot W = a + b + c" />:</p>
          <Formula
            tex="W = \frac{a + b + c}{2}"
            parts={[
              {
                tex: "W",
                label: "znormalizowana średnia szerokość",
                meaning: "Średnia szerokość cienia trójkąta ze wszystkich kierunków, podzielona przez średni cień odcinka o długości 1. Dla trójkąta 3–4–5 wynosi dokładnie 6.",
              },
              {
                tex: "a + b + c",
                label: "obwód trójkąta",
                meaning: "Suma prawdziwych długości trzech boków (3 + 4 + 5 = 12), które odzyskujemy po uśrednieniu i przeskalowaniu cieni poszczególnych boków.",
              },
              {
                tex: "\\frac{1}{2}",
                label: "dzielenie przez dwa",
                meaning: "Przy każdym kącie obrotu jeden bok pokrywa całą szerokość cienia, a dwa pozostałe razem pokrywają ją po raz drugi – dlatego suma cieni boków liczy cały cień podwójnie.",
              },
            ]}
          />
          <p>Dla trójkąta 3–4–5 dostaliśmy W = 6. Uzasadniliśmy czynnik ½ dla szerokości. To, że tak obliczone W jest zarazem ceną wspólnego bitu w konstrukcji autorów, przyjmujemy z ich twierdzenia o tensorach.</p>
          <Aside title="Skąd w podpisie laboratorium bierze się średni cień około 3,82?">
            <p>Na płaszczyźnie średni cień odcinka o długości 1 po wszystkich kątach obrotu wynosi dokładnie <MathTex tex="\frac{2}{\pi}" hint="Średnia wartość |cos θ| po wszystkich kątach obrotu odcinka długości 1." />, czyli około 0,637. Dla boków o łącznej długości 12 suma ich średnich cieni to <MathTex tex="12 \cdot \frac{2}{\pi} = \frac{24}{\pi}" />.</p>
            <p>Połowa tej sumy daje nieprzeskalowany średni cień trójkąta: <MathTex tex="\frac{12}{\pi} \approx 3{,}82" />. Gdy podzielimy ten wynik przez średni cień odcinka jednostkowego <MathTex tex="\frac{2}{\pi}" />, czynnik <MathTex tex="\pi" /> skraca się i dostajemy dokładnie <MathTex tex="\frac{12/\pi}{2/\pi} = 6" />.</p>
          </Aside>
          <Takeaway title="Co wyjaśnił cień"><p>Geometria pozwala obliczyć, że po przeskalowaniu średnia szerokość trójkąta wynosi 6. Związek tej liczby z ceną bitu jest osobnym twierdzeniem o tensorach. Nie da się go dowieść samym obracaniem figury.</p></Takeaway>
        </>
      ),
      sources: reference("definicja W w § 1, tw. 5.3 i przypadek wielokąta na s. 27"),
    },
    {
      id: "czwarty-punkt",
      title: "Kiedy czwarty punkt niczego nie zmienia?",
      body: (
        <>
          <Lead><p>Do trzech punktów, w których zapisujemy ten sam bit, dochodzi czwarty. Intuicja podpowiada, że kolejna kopia powinna coś kosztować. Zobaczmy, co z tej intuicji zostaje, gdy zaczniemy mierzyć cienie.</p></Lead>
          <p>Jeśli D leży w trójkącie, każda prosta przechodząca przez D przecina jego brzeg. W szczególności promień, który wyznacza cień D na linijce, przechodzi też przez brzeg. Cień D musi więc należeć do cienia trójkąta. Dotyczy to każdego kierunku.</p>
          <p>W laboratorium poniżej górny suwak przesuwa punkt D z wnętrza trójkąta, przez bok AC, aż do czwartego rogu prostokąta 3 × 4. Drugi suwak obraca kierunek światła (kąt rzutu), a paski porównują szerokość cienia samego trójkąta ABC oraz całej czwórki z punktem D.</p>
          <Lab title="Przesuń czwarty punkt D i sprawdź obrys gumki oraz cień"><Hull /></Lab>
          <p>Dopóki D pozostaje <strong>wewnątrz trójkąta lub dokładnie na boku AC</strong>, napięta gumka nadal mierzy 12, a punkt D w żadnym kierunku nie wystaje poza cień trójkąta ABC. W naszej wycenie wspólny bit nadal kosztuje 6.</p>
          <p>Sytuacja zmienia się w chwili, gdy D wychodzi poza bok AC. Gumka rozpina się teraz w czworokąt ABCD, przy wybranych kierunkach światła (np. 53°) punkt D staje się nowym skrajnym punktem i wydłuża cień, a cena wspólnego bitu rośnie – aż do wartości 7 dla pełnego prostokąta o obwodzie 14.</p>
          <p>Obszar otoczony napiętą gumką wraz z brzegiem nazywamy <Term definition="Najmniejszy zbiór zawierający wszystkie wybrane punkty oraz cały odcinek między dowolnymi dwoma swoimi punktami – dokładnie obszar opasany napiętą gumką.">otoczką wypukłą</Term>. Dla dowolnej skończonej grupy miejsc w płaskiej przestrzeni cena wspólnego bitu jest równa znormalizowanej średniej szerokości <MathTex tex="W" /> ich otoczki wypukłej. Na płaskiej kartce to zawsze połowa obwodu otoczki, a w trzech i więcej wymiarach wracamy do średniej z rzutów na prostą.</p>
          <p>W większej liczbie wymiarów zmienia się średni cień odcinka jednostkowego. Dlatego zawsze porównujemy rzuty figury i odcinka w tej samej przestrzeni.</p>
          <p>Gdy D jest w czwartym rogu, bit wspólny dla czwórki kosztuje 7. Zgoda samych A, B i C wciąż kosztuje 6. Co się zmieniło? Dla większego zbioru punktów dobieramy nową skalę i nowy punkt widma. Ich połączenie musi zachować wszystkie dotychczasowe ceny. W obrębie jednej mapy nadal obowiązuje jedna skala.</p>
          <Aside title="A co, jeśli wspólna etykieta ma 4 albo 8 możliwych wartości zamiast 2?">
            <p>Dwie niezależne monety dają 4 możliwe etykiety (2 bity), więc wspólna informacja o czterech stanach kosztuje dwa razy więcej niż jeden bit. Przy 8 stanach (3 bity) mnożymy cenę przez 3.</p>
            <p>Dla dowolnej liczby <MathTex tex="q" /> możliwych wartości ogólny wzór to <MathTex tex="W(S) \cdot \log_2 q" /> – właśnie po to w Rozdziale 2 zamieniliśmy mnożenie na dodawanie za pomocą logarytmu.</p>
          </Aside>
          <Aside title="Jak punkt widma pilnuje spójności po dodaniu czwartego punktu?">
            <p>Dla ustalonej grupy miejsc <MathTex tex="S" /> punkt widma <MathTex tex="F" /> zawsze przypisuje wspólnemu bitowi całej grupy wartość 2, więc <MathTex tex="\log_2 F = 1" />. Na naszej mapie chcemy jednak widzieć cenę 6 dla trójkąta i 7 dla prostokąta. Dlatego cenę dowolnego niezerowego tensora <MathTex tex="T" /> liczymy ze wzoru z geometryczną skalą całej grupy:</p>
            <Formula
              tex="\operatorname{cena}(T) = W(S) \cdot \log_2 F(T)"
              parts={[
                {
                  tex: "\\operatorname{cena}(T)",
                  label: "końcowa cena tensora",
                  meaning: "Cena konkretnego układu powiązań T na wybranej mapie – musi pozostać taka sama, nawet gdy obok dopiszemy nowe miejsca.",
                },
                {
                  tex: "W(S)",
                  label: "skala całej grupy S",
                  meaning: "Znormalizowana średnia szerokość otoczki wypukłej całej rozważanej grupy miejsc S (6 dla trójkąta 3–4–5, a 7 dla prostokąta 3 × 4).",
                },
                {
                  tex: "\\log_2 F(T)",
                  label: "efektywna liczba bitów",
                  meaning: "Liczba efektywnych bitów zmierzona przez punkt widma F dla tensora T. Dla wspólnego bitu całej grupy S wynosi dokładnie 1.",
                },
              ]}
            />
            <p>Gdy dokładamy czwarty róg prostokąta, skala grupy <MathTex tex="W(S)" /> rośnie z 6 do 7. Aby bit dzielony tylko przez pierwszą trójkę A, B, C nadal kosztował dokładnie 6, punkt widma dla czwórki musi odpowiednio obniżyć jego ocenę <MathTex tex="\log_2 F" /> do <MathTex tex="\frac{6}{7}" />.</p>
          </Aside>
          <Takeaway title="Liczy się obrys"><p>Na płaszczyźnie nowy punkt zmienia cenę wspólnego bitu dopiero wtedy, gdy wypycha napiętą gumkę na zewnątrz. Mierzymy zależność między miejscami. Koszt wysłania wiadomości do nowej osoby to inne pytanie.</p></Takeaway>
        </>
      ),
      questions: <>
        <Check
          question="W czterech rogach prostokąta 3 × 4 oraz w samym jego środku umieszczamy wspólną etykietę o czterech możliwych kolorach. Ile wynosi cena tego układu?"
          options={["7", "14", "28"]}
          correct={1}
          explanation="Punkt w środku leży wewnątrz otoczki wypukłej prostokąta i nie zwiększa jej obwodu (nadal 14). Jeden wspólny bit kosztuje połowę obwodu, czyli 7. Cztery kolory to 2 bity (log₂ 4 = 2), więc łączna cena wynosi 2 × 7 = 14."
        />
      </>,
      sources: reference("tw. 1.1 oraz tw. 5.3"),
    },
    {
      id: "granice-geometrii",
      title: "Czy odkryliśmy coś o fizycznej przestrzeni?",
      body: (
        <>
          <Lead><p>Zaczęliśmy od tabel zer i jedynek. Teraz potrafimy za ich pomocą mówić o odległościach i cieniach. Jak daleko wolno nam pójść z myślą, że przestrzeń może wyłaniać się z informacji?</p></Lead>
          <p>W rozumowaniu matematycznym znamy oba końce tej drogi. Z lokalnego łączenia tabel wyprowadziliśmy nierówność trójkąta. W przeciwnym kierunku autorzy preprintu zaczynają od wybranej przestrzeni euklidesowej i konstruują wyceny, które odtwarzają jej odległości.</p>
          <p>To ostatnie słowo jest ważne. Wybraliśmy przestrzeń, więc nie możemy z tego wywnioskować, ile wymiarów ma Wszechświat. Do teorii fizycznej potrzebowalibyśmy jeszcze odpowiedzi, co mierzy przyrząd, jak to powiązać z ceną bitu i jaki pomiar mógłby naszą teorię obalić.</p>
          <h2>Co widać dopiero po wielu błyskach?</h2>
          <p>W doświadczeniu z dwiema szczelinami detektor rejestruje pojedyncze trafienia światła. Każde ma konkretne miejsce. Po zebraniu wielu trafień na ekranie widać naprzemienne pasma, w których trafień jest dużo i mało. Taki układ jest śladem interferencji, czyli zjawiska znanego z nakładania się fal.</p>
          <p>W pojedynczym punkcie na ekranie nie zobaczymy prążka. Podobnie z jednego odczytu jasności gwiazdy nie dowiemy się, jak zmieniłby się sygnał po wymianie filtra. To podobieństwo sposobu patrzenia. W doświadczeniu prążki mierzymy na fizycznym ekranie. W naszej konstrukcji to my przypisujemy punktom matematyczne odległości. Nie wynika z niej, jak porusza się foton.</p>
          <Lab title="Sprawdź, jakiego uzasadnienia wymaga każde z trzech pytań"><MapLimits /></Lab>
          <h2>Co jeszcze ukrywa trójkąt?</h2>
          <p>Na kartce trzy odległości równe 2 dają trójkąt równoboczny. Można je też uzyskać na trzech drogach długości 1, które spotykają się na jednym skrzyżowaniu. Wystarczy przejść do środka i z powrotem inną drogą.</p>
          <p>Same trzy odległości nie powiedzą nam, która z tych przestrzeni posłużyła do pomiaru. Na trójnogu istnieje jednak punkt oddalony od każdego końca o 1. Na płaszczyźnie dla takiego trójkąta go nie ma. Czy ta różnica może zmienić wycenę jednego bitu wspólnego dla całej trójki? To pytanie wróci przy poszukiwaniu granicy liczby mnożeń.</p>
          <Takeaway title="Od gwiazd do macierzy"><p>Widmo i wynik łączy wybór gwiazdy. Opis filtra i wynik łączy wybór filtra. Widmo i opis filtra muszą wskazać to samo pasmo. Zobaczymy teraz, co te trzy pary mówią o liczbie potrzebnych mnożeń.</p></Takeaway>
        </>
      ),
      questions: <>
        <Check
          question="Który wniosek jest dokładną treścią wyniku matematycznego z tego rozdziału?"
          options={[
            "Można tak dobrać spójne wyceny tensorów, aby ceny przewodów odtwarzały zwykłe odległości euklidesowe.",
            "Każdy możliwy punkt widma daje dokładnie tę samą mapę odległości.",
            "Fizyczna odległość w kosmosie jest ceną przesyłu bitów.",
          ]}
          correct={0}
          explanation="Twierdzenie mówi o istnieniu spójnych wycen odtwarzających geometrię euklidesową. Różne punkty widma mogą przypisywać różne ceny, a przejście do fizyki wymagałoby osobnego modelu i testów doświadczalnych."
        />
      </>,
      sources: [
        ...reference("zakres tw. 1.1 i 1.2"),
        { label: "Harvard · interferencja pojedynczych fotonów", url: "https://sciencedemonstrations.fas.harvard.edu/presentations/single-photon-interference" },
      ],
    },
  ],
};
