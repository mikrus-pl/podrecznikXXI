---
title: "Projekt interdyscyplinarny: modelowanie rzeczywistego problemu z użyciem funkcji, ciągów i geometrii"
requirements: ["S1.3", "VI.2", "VI.3"]
minutes: 45
status: szkic
goals:
  - 'przejdziesz przez pełny cykl modelowania matematycznego: od realnego zjawiska przez założenia i wzory aż po krytyczną weryfikację wyniku,'
  - dobierzesz właściwe narzędzia matematyczne klasy III (funkcję wykładniczą, hiperbolę, ciągi lub geometrię analityczną) do problemu z geografii, biologii albo ekonomii,
  - wykonasz obliczenia, tabele porównawcze i wykresy za pomocą narzędzia cyfrowego (arkusza kalkulacyjnego lub aplikacji GeoGebra),
  - wskażesz realne ograniczenia swojego modelu i zaproponujesz sposób jego ulepszenia.
keywords: [modelowanie matematyczne, projekt interdyscyplinarny, optymalizacja, funkcja wykładnicza, odwrotna proporcjonalność, ciągi liczbowe, geometria analityczna, weryfikacja modelu]
---

## „Wszystkie modele są błędne, ale niektóre są użyteczne” – o czym naprawdę jest ten projekt?

Te słynne słowa wypowiedział brytyjski statystyk George Box. Na pierwszy rzut oka brzmią przewrotnie, ale kryją w sobie głęboką prawdę o tym, jak matematyka opisuje świat. Pomyśl o schemacie linii metra w dużym mieście: nie zaznaczono na nim ani krzywych ulic, ani wysokości budynków, ani realnych odległości w metrach. Jest więc „błędny” jako mapa geograficzna – a mimo to właśnie dzięki celowemu uproszczeniu pozwala w trzy sekundy zaplanować najlepszą przesiadkę!

**Model matematyczny** działa dokładnie tak samo. Prawdziwy świat jest zbyt złożony, żeby zapisać go jednym wzorem bez żadnych założeń. Dobry badacz wybiera więc najważniejsze wielkości, tłumaczy zjawisko na język funkcji, ciągów lub współrzędnych, przeprowadza obliczenia – a na samym końcu zadaje kluczowe pytanie: **gdzie mój model działa świetnie, a w którym miejscu przestaje pasować do rzeczywistości?**

## Cykl modelowania matematycznego: pięć kroków badacza

W tym projekcie pracujecie w zespole (2–4 osoby) nad jednym wybranym zagadnieniem łączącym matematykę z inną dziedziną wiedzy. Zanim wybierzecie temat, poznajcie pełną pętlę modelowania – zauważcie, że kończy się ona strzałką powrotną, bo dobry model zawsze można ulepszyć!

```text
  ========================================================================
                     CYKL MODELOWANIA MATEMATYCZNEGO
  ========================================================================

       +-----------------------------------------------------------+
       | 1. ZJAWISKO REALNE                                        |
       |    Konkretny problem z geografii, biologii lub ekonomii   |
       +-----------------------------------------------------------+
                                     |
                                     v
       +-----------------------------------------------------------+
       | 2. ZALOZENIA I ZMIENNE                                    |
       |    Co uwzgledniamy, a co swiadomie pomijamy? Jednostki!   |
       +-----------------------------------------------------------+
                                     |
                                     v
       +-----------------------------------------------------------+
       | 3. MODEL MATEMATYCZNY                                     |
       |    Dobor funkcji, ciagu lub ukladu wspolrzednych          |
       +-----------------------------------------------------------+
                                     |
                                     v
       +-----------------------------------------------------------+
       | 4. OBLICZENIA I WIZUALIZACJA (narzedzie cyfrowe)          |
       |    Arkusz kalkulacyjny / GeoGebra -> liczby i wykresy     |
       +-----------------------------------------------------------+
                                     |
                                     v
       +-----------------------------------------------------------+
       | 5. KRYTYCZNA WERYFIKACJA                                  |
       |    Czy wynik ma sens w zyciu? Jakie sa granice modelu?    |
       +-----------------------------------------------------------+
             |                                               ^
             +------> (opcjonalnie: popraw zalozenia!) ------+
```

```steps
title: Plan pracy zespołu projektowego (45 minut + prezentacja efektów)
steps:
  - icon: 🎯
    title: 'Etap 1: Wybór ścieżki i podział ról (5 min)'
    text: 'Wybierzcie jedno z trzech studiów przypadków poniżej (albo zaproponujcie własny problem o podobnej skali). Podzielcie role: osoba odpowiedzialna za wzory, osoba od arkusza lub wykresu w GeoGebrze, osoba od analizy ograniczeń i wniosków.'
  - icon: 📝
    title: 'Etap 2: Jawna lista założeń i dziedziny (8 min)'
    text: 'Zapiszcie dokładnie, co oznaczają zmienne, w jakich jednostkach je mierzycie i jaką mają **realistyczną dziedzinę** (np. czas $t \ge 0$, prędkość $v > 0$, liczba lat naturalna $n \in \mathbb{N}_+$).'
  - icon: 💻
    title: 'Etap 3: Modelowanie i obliczenia cyfrowe (17 min)'
    text: 'Zbudujcie tabelę obliczeń i wykres (w arkuszu kalkulacyjnym, GeoGebrze lub Desmosie). Sprawdźcie co najmniej dwa scenariusze – na przykład wariant podstawowy i wariant z ulepszeniem.'
  - icon: 🔍
    title: 'Etap 4: Test granic rzeczywistości (10 min)'
    text: 'Wstawcie do swojego modelu skrajne wartości (np. bardzo długi czas, silny wiatr, nagły wzrost kosztów) i sprawdźcie, kiedy wzór zaczyna dawać absurdalne wyniki!'
  - icon: 🎤
    title: 'Etap 5: Krótki raport i rekomendacja (5 min)'
    text: 'Sformułujcie konkretną decyzję wynikającą z obliczeń (np. „wybieramy trasę ze stacją pośrednią” albo „inwestycja opłaca się po 7 latach, pod warunkiem…”).'
done: Plan gotowy – wybierzcie teraz swoją ścieżkę badawczą!
```

```callout
kind: zapamietaj
title: Co musi zawierać końcowy raport zespołu?
text: 'Każdy solidny raport z modelowania składa się z czterech filarów: **1)** jasnego spisu założeń i jednostek, **2)** dokładnych wzorów wraz z wykresami lub mapą współrzędnych, **3)** konkretnej odpowiedzi liczbowej na pytanie badawcze oraz **4)** co najmniej dwóch **realnych ograniczeń modelu** wraz z pomysłem, jak go ulepszyć.'
```

## Trzy studia przypadków do wyboru przez zespół

### Ścieżka A (Geografia i logistyka): Trasa drona kurierskiego i optymalizacja zasięgu

**Problem realny:** Firma medyczna chce dostarczać próbki laboratoryjne dronem z bazy $B = (0, 0)$ do trzech przychodni zapisanych na płaskiej siatce mapy (gdzie $1\text{ jednostka} = 1\text{ km}$): $P_1 = (3, 4)$, $P_2 = (9, 4)$ oraz $P_3 = (6, 0)$. Bateria drona pozwala przelecieć maksymalnie **$20\text{ km}$ na jednym ładowaniu**.

**Narzędzia matematyczne:**
- odległość dwóch punktów $\lvert XY \rvert = \sqrt{(x_Y - x_X)^2 + (y_Y - y_X)^2}$,
- środek odcinka i równanie prostej wyznaczającej korytarz lotu (oraz warunek prostopadłości do wyznaczenia najkrótszej drogi z bazy do korytarza),
- funkcja odwrotnej proporcjonalności $t(v) = \frac{s}{v}$ opisująca czas lotu na trasie długości $s$ przy średniej prędkości $v$.

**Zadania dla zespołu:**
1. Obliczcie łączną długość zamkniętej pętli $B \to P_1 \to P_2 \to P_3 \to B$. Sprawdźmy pierwszy rachunek:
   $$
   \lvert BP_1 \rvert = \sqrt{3^2 + 4^2} = 5\text{ km}, \quad \lvert P_1 P_2 \rvert = 6\text{ km}, \quad \lvert P_2 P_3 \rvert = \sqrt{(-3)^2 + (-4)^2} = 5\text{ km}, \quad \lvert P_3 B \rvert = 6\text{ km}
   $$
   Łącznie to **$22\text{ km}$** – dron nie wróci do bazy na jednej baterii ($22 > 20$)!
2. Zbadajcie dwa rozwiązania inżynierskie w GeoGebrze:
   - **Wariant 1 (dwa osobne kursy z bazy):** kurs $B \to P_1 \to P_3 \to B$ ($5 + 5 + 6 = 16\text{ km}$) oraz kurs $B \to P_2 \to B$ ($2\sqrt{9^2 + 4^2} = 2\sqrt{97} \approx 19{,}7\text{ km}$). Oceńcie ryzyko zapasu zaledwie $0{,}3\text{ km}$!
   - **Wariant 2 (stacja ładowania w środku odcinka $P_1 P_2$):** w punkcie $S = (6, 4)$ dron wymienia baterię – pierwszy etap $B \to P_1 \to S$ ma $8\text{ km}$, a drugi etap $S \to P_2 \to P_3 \to B$ ma $14\text{ km}$.
   - **Dodatkowa analiza korytarzy lotu (prosta i prostopadłość):** wyznaczcie równanie prostej wyznaczającej korytarz $P_1 P_2$ ($y = 4$) oraz korytarz powrotny $P_1 P_3$ ($y = -\frac{4}{3}x + 8$), a następnie wyznaczcie najkrótsze drogi dolotu z bazy $B(0, 0)$ z warunku prostopadłości: do $P_1 P_2$ prowadzi prosta pionowa $x = 0$ (odcinek $4\text{ km}$), a do $P_1 P_3$ prosta $y = \frac{3}{4}x$, która przecina korytarz w punkcie $(3{,}84;\ 2{,}88)$ w odległości $\sqrt{3{,}84^2 + 2{,}88^2} = 4{,}8\text{ km}$ od bazy!
3. Zbudujcie wykres funkcji $t(v) = \frac{22}{v}$ dla prędkości $v \in [20; 80]\text{ km/h}$ i przedyskutujcie **ograniczenia modelu** (wiatr czołowy, ciężar paczki, omijanie budynków i stref lotniczych, czas wymiany baterii na stacji $S$, większe zużycie energii przy dużych prędkościach).

### Ścieżka B (Biologia i media społecznościowe): Wzrost wykładniczy a sufit rzeczywistości

Przypomnij sobie w obrazie, jak rośnie ciąg geometryczny – i w którym miejscu zderza się z rzeczywistością.

```scene
model: matematyka/wykladnicza-hiperbola-i-ciagi
title: 'Przypomnij sobie w obrazie: podwajanie i sufit'
caption: 'Słupki to liczba osób znających wiadomość po kolejnych godzinach (model N = 5 · 2ⁿ), różowa linia – wszyscy uczniowie szkoły. Kliknij słupek albo przesuń suwak godzin.'
height: 440
params: { tryb: ciagi, rodzaj: geometryczny, a1: 5, q: 2, ile: 8, od: 0, litera: N, prog: 600, progOpis: '600 uczniów w szkole' }
controls:
  - { id: n, label: 'Godzina', type: slider, min: 0, max: 7, step: 1, value: 0 }
steps:
  - title: Ciąg geometryczny z życia
    text: 'Na starcie wiadomość zna $5$ osób, a co godzinę ich liczba się podwaja: $5, 10, 20, 40, \dots$ – to ciąg geometryczny o ilorazie $q = 2$.'
    state: { n: 0 }
  - title: Po 6 godzinach – jeszcze się mieści
    text: '$N_6 = 5 \cdot 2^6 = 320$ – ponad połowa szkoły, ale wciąż poniżej różowej linii.'
    focus: wyraz
    state: { n: 6 }
  - title: Po 7 godzinach – model przebija sufit
    text: '$N_7 = 5 \cdot 2^7 = 640 > 600$. Wzór „twierdzi”, że wiadomość zna więcej osób, niż jest uczniów. To właśnie granica modelu, którą badacie w projekcie.'
    focus: prog
    state: { n: 7 }
parts:
  - id: wyrazy
    name: Liczba poinformowanych osób
    text: 'Model wykładniczy: każdy słupek to poprzedni razy $2$.'
  - id: prog
    name: Sufit – 600 uczniów
    text: 'Prawdziwa granica: więcej osób w szkole nie ma, więc wzrost musi zwolnić.'
  - id: wyraz
    name: Wybrana godzina
    text: 'Kliknij słupek – u góry rachunek $N_n = 5 \cdot 2^n$.'
```

**Problem realny:** W szkole liczącej $600$ uczniów pojawia się ważna wiadomość (albo w laboratorium na szalce Petriego rozwijają się bakterie). Na starcie ($t = 0$) informację zna $N_0 = 5$ osób, a w idealnych warunkach co godzinę liczba poinformowanych osób **podwaja się**.

**Narzędzia matematyczne:**
- funkcja wykładnicza $N(t) = 5 \cdot 2^t$,
- ciąg geometryczny $a_n = 5 \cdot 2^n$ dla pełnych godzin $n = 0, 1, 2, \dots$

**Zadania dla zespołu:**
1. W arkuszu kalkulacyjnym policzcie wartości $N(t)$ dla $t = 0, 1, 2, \dots, 10$ i narysujcie wykres. Wyznaczcie, między którymi godzinami model przewiduje przekroczenie liczby $600$ uczniów szkoły ($N(6) = 5 \cdot 64 = 320$, a $N(7) = 5 \cdot 128 = 640$ – następuje to w trakcie 7. godziny!).
2. **Test granic modelu:** obliczcie w arkuszu, co ten sam wzór przewiduje po jednej dobie ($t = 24$):
   $$
   N(24) = 5 \cdot 2^{24} = 5 \cdot 16\,777\,216 = 83\,886\,080
   $$
   Model „twierdzi”, że po $24$ godzinach szkolną wiadomość zna ponad $83\text{ miliony}$ osób – ponad dwukrotnie więcej niż cała ludność Polski!
3. Wyjaśnijcie **dlaczego** model wykładniczy świetnie działa na początku, ale zawodzi później: gdy większość osób już zna wiadomość (albo gdy bakteriom kończy się pożywka i przestrzeń), tempo przyrostu musi zwolnić i wykres spłaszcza się przy „suficie” populacji (tzw. krzywa w kształcie litery S). Zaproponujcie poprawkę w arkuszu: mnożenie godzinowego przyrostu przez ułamek pozostałych niepoinformowanych osób, czyli schemat $N_{t+1} = N_t + N_t\left(1 - \frac{N_t}{600}\right)$, i porównajcie oba wykresy!

### Ścieżka C (Ekonomia i energetyka): Kiedy naprawdę zwrócą się panele fotowoltaiczne?

**Problem realny:** Rodzina rozważa zakup instalacji fotowoltaicznej o koszcie początkowym $K_0 = 24\,000\text{ zł}$. W pierwszym roku instalacja zmniejsza rachunki za prąd o $a_1 = 3\,200\text{ zł}$. Kiedy inwestycja się zwróci i co bardziej opłaca się w horyzoncie $15$ lat?

**Narzędzia matematyczne:**
- model prosty: funkcja liniowa łącznych oszczędności $O(n) = 3\,200 \cdot n$ oraz hiperbola czasu zwrotu $T(x) = \frac{24\,000}{x}$ w zależności od rocznej oszczędności $x$,
- model z ciągiem geometrycznym: suma $n$ wyrazów ciągu geometrycznego $S_n = a_1 \cdot \frac{q^n - 1}{q - 1}$ dla $q \neq 1$ (np. gdy ceny prądu rosną o $5\%$ rocznie, czyli $q = 1{,}05$, albo gdy panele tracą $1\%$ sprawności rocznie, czyli $q = 0{,}99$).

**Zadania dla zespołu:**
1. W modelu prostym obliczcie czas zwrotu: $n = \frac{24\,000}{3\,200} = 7{,}5\text{ roku}$. Narysujcie krzywą $T(x) = \frac{24\,000}{x}$ dla $x \in [2\,000; 5\,000]\text{ zł}$ i sprawdźcie, jak bardzo skraca się czas zwrotu przy wyższych cenach energii.
2. W arkuszu kalkulacyjnym zbudujcie tabelę dla modelu z $5\%$ rocznym wzrostem cen prądu ($q = 1{,}05$):
   $$
   S_6 = 3\,200 \cdot \frac{1{,}05^6 - 1}{0{,}05} \approx 21\,766\text{ zł}, \qquad S_7 = 3\,200 \cdot \frac{1{,}05^7 - 1}{0{,}05} \approx 26\,054\text{ zł}
   $$
   Przy drożejącym prądzie inwestycja zwraca się już w trakcie **7. roku**!
3. Uwzględnijcie **realistyczne ograniczenia**: koszt wymiany falownika po $10$–$12$ latach (np. $4\,500\text{ zł}$), zmienność pogody między latami, spadek sprawności paneli oraz porównanie z alternatywą – wpłatą $24\,000\text{ zł}$ na lokatę oprocentowaną na $5\%$ w skali roku z procentem składanym i $19\%$ podatkiem Belki od odsetek!

## Narzędzia cyfrowe i kryteria samooceny projektu

| Zadanie w projekcie | Polecane narzędzie cyfrowe | Na co zwrócić uwagę? |
| :--- | :--- | :--- |
| Obliczanie ciągów, sum $S_n$, bilansu kosztów po $n$ latach | Arkusz kalkulacyjny (Calc, Excel, Arkusze Google) | Używaj formuł odwołujących się do komórek parametrów, zamiast wpisywać liczby „na sztywno” |
| Rysowanie tras na płaszczyźnie, prostych, symetralnych i kątów | GeoGebra (Geometria / Kalkulator graficzny) | Podpisz osie i jednostki (np. $1\text{ jednostka} = 1\text{ km}$) |
| Porównywanie wykresów funkcji $a^x$, $\frac{a}{x}$ i liniowych | Desmos lub GeoGebra | Ogranicz wykres do sensownej dziedziny problemu (np. $t \ge 0$, $v > 0$) |

## Rozgrzewka modelowania: kolejność działań i mini-zadania

```order
task: Ułóż etapy cyklu modelowania matematycznego we właściwej kolejności
items:
  - Zdefiniowanie realnego problemu i celu badania
  - Przyjęcie jawnych założeń, wybór zmiennych i jednostek
  - Dobór i zapisanie wzoru matematycznego (funkcji, ciągu lub układu współrzędnych)
  - Wykonanie obliczeń i wykresów z użyciem narzędzia cyfrowego
  - Krytyczna weryfikacja wyników i wskazanie ograniczeń modelu
```

```reveal
title: 'Mini-zadanie 1: Bilans fotowoltaiki z uwzględnieniem wymiany falownika'
prompt: 'Instalacja fotowoltaiczna kosztuje $21\,000\text{ zł}$ i w modelu uproszczonym przynosi stałą oszczędność $3\,000\text{ zł}$ rocznie. a) Po ilu latach inwestycja zwróci się w modelu prostym? b) Po $10$ latach trzeba wymienić falownik za $4\,500\text{ zł}$. Oblicz całkowity bilans finansowy (zysk netto) po $12$ latach eksploatacji.'
hint: 'W podpunkcie a) rozwiąż równanie $3\,000 \cdot n = 21\,000$. W podpunkcie b) policz łączne oszczędności po $12$ latach i odejmij wszystkie poniesione koszty (zakup instalacji oraz nowy falownik).'
answer: 'a) Z równania $3\,000 \cdot n = 21\,000$ otrzymujemy $n = \frac{21\,000}{3\,000} = 7\text{ lat}$. b) Łączne oszczędności po $12$ latach: $12 \cdot 3\,000 = 36\,000\text{ zł}$. Łączne koszty: $21\,000 + 4\,500 = 25\,500\text{ zł}$. Zysk netto po $12$ latach wynosi $36\,000 - 25\,500 = 10\,500\text{ zł}$. (Uwaga krytyczna: model nie uwzględnia inflacji ani wartości pieniądza w czasie!)'
```

```reveal
title: 'Mini-zadanie 2: Granica stosowalności modelu wykładniczego w stawie'
prompt: 'Powierzchnia małego stawu może pomieścić maksymalnie $10\,000$ roślin rzęsy wodnej. Na początku ($t = 0$) w stawie jest $100$ roślin, a ich liczba podwaja się każdego dnia zgodnie ze wzorem $N(t) = 100 \cdot 2^t$. a) W trakcie którego dnia staw zostanie całkowicie zapełniony? b) Jaką liczbę podaje wzór dla $t = 10$ dni i jaki wniosek płynie stąd dla oceny tego modelu?'
hint: 'Oblicz kolejne potęgi dwójki: $2^6 = 64$, $2^7 = 128$, $2^{10} = 1\,024$ i pomnóż je przez $100$. Porównaj wynik z pojemnością stawu $10\,000$.'
answer: 'a) Dla $t = 6$ dni mamy $N(6) = 100 \cdot 64 = 6\,400 < 10\,000$, a dla $t = 7$ dni już $N(7) = 100 \cdot 128 = 12\,800 > 10\,000$. Staw zapełni się więc w trakcie **7. dnia**. b) Dla $t = 10$ wzór daje $N(10) = 100 \cdot 1\,024 = 102\,400$ roślin – ponad dziesięciokrotnie więcej niż fizyczna pojemność stawu! Wniosek: model wykładniczy dobrze opisuje wyłącznie pierwsze $6$ dni wzrostu; potem ograniczenie przestrzeni całkowicie go unieważnia.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Dlaczego w modelowaniu matematycznym celowo pomijamy część szczegółów rzeczywistości?'
    options:
      - text: 'Aby otrzymać model, który da się policzyć, zrozumieć i wykorzystać do prognozowania – pamiętając jednocześnie o jego granicach stosowalności.'
        correct: true
      - text: 'Ponieważ matematyka nie potrafi opisywać zjawisk przyrodniczych ani ekonomicznych.'
        feedback: 'Matematyka świetnie opisuje przyrodę i ekonomię – kluczem jest dobór odpowiedniego poziomu uproszczenia i świadomość poczynionych założeń.'
      - text: 'Aby wykres zawsze wyszedł w kształcie linii prostej.'
        feedback: 'Wiele zjawisk wymaga funkcji nieliniowych – na przykład wykładniczej albo hiperboli. Upraszczamy model, by zachować najważniejsze zależności, a nie po to, by wszystko było liniowe.'
    explanation: 'Każdy model jest uproszczeniem. Uproszczenie jest siłą modelu, o ile jawnie zapisujemy założenia i sprawdzamy, gdzie przestają one działać.'
  - question: 'Samochód dostawczy pokonuje codziennie tę samą trasę o długości $s = 120\text{ km}$. Który typ funkcji najlepiej opisuje zależność czasu przejazdu $t$ od średniej prędkości $v$?'
    options:
      - text: 'Odwrotna proporcjonalność: $t(v) = \frac{120}{v}$ (dla $v > 0$).'
        correct: true
      - text: 'Funkcja wykładnicza: $t(v) = 120 \cdot 2^v$.'
        feedback: 'Przy wzroście prędkości czas przejazdu maleje, a ich iloczyn pozostaje stały: $v \cdot t = 120$. To definicja odwrotnej proporcjonalności, nie funkcji wykładniczej.'
      - text: 'Funkcja liniowa rosnąca: $t(v) = 120v$.'
        feedback: 'Gdy jedziesz szybciej, czas podróży spada, a nie rośnie! Skoro $s = v \cdot t$, to $t = \frac{120}{v}$.'
    explanation: 'Stała droga $s = v \cdot t = 120$ oznacza stały iloczyn zmiennych – czyli odwrotną proporcjonalność $t(v) = \frac{120}{v}$ dla $v > 0$.'
  - question: 'Dlaczego model wykładniczy wzrostu populacji (np. $N(t) = N_0 \cdot 2^t$) zawodzi w długim horyzoncie czasowym w zamkniętym środowisku?'
    options:
      - text: 'Ponieważ zakłada nieograniczone podwajanie, podczas gdy w naturze zawsze wyczerpują się zasoby (przestrzeń, pokarm, podatni odbiorcy).'
        correct: true
      - text: 'Ponieważ funkcja wykładnicza od pewnego momentu zaczyna przyjmować wartości ujemne.'
        feedback: 'Dla $N_0 > 0$ i $a > 0$ funkcja wykładnicza jest zawsze dodatnia – jej problemem w długim czasie jest wzrost do absurdalnie wielkich wartości, a nie spadek poniżej zera.'
      - text: 'Ponieważ ciąg geometryczny można liczyć tylko dla $n \le 10$.'
        feedback: 'Wzór matematycznie działa dla dowolnie dużego $n$ – to ograniczenia fizycznego świata sprawiają, że przestaje on odpowiadać rzeczywistości.'
    explanation: 'Model wykładniczy opisuje wzrost bez oporów środowiska. Gdy kończą się zasoby, rzeczywisty wzrost hamuje i przestaje być wykładniczy.'
  - question: 'Zespół obliczył z modelu drona, że na trasę potrzeba $19{,}9\text{ km}$ lotu, a katalogowy zasięg baterii w bezwietrzny dzień wynosi $20\text{ km}$. Jaki wniosek jest najbardziej dojrzały inżyniersko?'
    options:
      - text: 'Zapas $0{,}1\text{ km}$ jest zbyt mały wobec uproszczeń modelu (wiatr, wznoszenie, temperatura baterii) – należy zmienić trasę lub dodać ładowanie.'
        correct: true
      - text: 'Skoro $19{,}9 < 20$, model gwarantuje w stu procentach bezpieczny powrót drona w każdych warunkach.'
        feedback: 'Katalogowe $20\text{ km}$ dotyczy warunków idealnych. Realny wiatr czołowy albo cięższa paczka mogą skrócić zasięg o kilka kilometrów!'
      - text: 'Model matematyczny jest bezużyteczny, więc nie warto było niczego liczyć.'
        feedback: 'Wręcz przeciwnie! Właśnie dzięki obliczeniom zespół wykrył przed lotem, że trasa jest niebezpiecznie blisko granicy baterii i wymaga modyfikacji.'
    explanation: 'Krytyczna interpretacja wyniku zawsze zestawia margines bezpieczeństwa z pominiętymi czynnikami rzeczywistymi.'
```

## Podsumowanie

- **Modelowanie matematyczne** przebiega cyklicznie: realne zjawisko → założenia i zmienne → model matematyczny → obliczenia cyfrowe → krytyczna weryfikacja granic modelu.
- Różne zjawiska wymagają różnych narzędzi klasy III: **geometria analityczna** opisuje mapy i trasy, **funkcja wykładnicza** i **ciąg geometryczny** opisują procesy mnożenia i procentu składanego, a **odwrotna proporcjonalność** opisuje zależności ze stałym iloczynem (np. droga = prędkość × czas).
- **Narzędzia cyfrowe** (arkusz kalkulacyjny, GeoGebra, Desmos) pozwalają błyskawicznie testować różne scenariusze i oglądać wpływ zmiany jednego parametru na cały wynik.
- Równie ważna jak poprawne obliczenie jest **krytyczna ocena modelu**: sprawdzenie dziedziny, marginesu bezpieczeństwa oraz wskazanie czynników, których wzór nie uwzględnił.
