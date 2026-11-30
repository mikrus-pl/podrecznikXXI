---
title: "Sprawdzian: pierwiastki"
requirements: ["kl7-8.1.7", "kl7-8.1.8", "kl7-8.1.9"]
minutes: 45
status: szkic
goals:
  - 'sprawdzisz pełne opanowanie umiejętności z rozdziału 3: obliczanie, szacowanie, porównywanie i upraszczanie pierwiastków,'
  - 'rozwiążesz 8 przekrojowych zadań egzaminacyjnych w zeszycie oraz test wielokrotnego wyboru,'
  - 'ocenisz swój wynik na podstawie jasnej punktacji i zaplanujesz ewentualną powtórkę.'
keywords: [sprawdzian, pierwiastki, pierwiastek kwadratowy, pierwiastek sześcienny, szacowanie, wyłączanie czynnika, samoocena]
---

## Jak pracować ze sprawdzianem?

Przed Tobą pełny sprawdzian podsumowujący rozdział 3 (**Pierwiastki – jak cofnąć potęgowanie**). Aby wynik był jak najbardziej wiarygodny:

1. Przygotuj czystą kartkę lub zeszyt i długopis. Z kalkulatora skorzystaj **wyłącznie w Zadaniu 8**!
2. Najpierw rozwiąż samodzielnie **wszystkie 8 zadań otwartych** z Części I – dopiero po zakończeniu odsłaniaj odpowiedzi i przyznawaj sobie punkty (łącznie do zdobycia **20 punktów**).
3. Następnie rozwiąż **8-pytaniowy test** w Części II.
4. Na końcu skorzystaj z tabeli samooceny, aby sprawdzić, które zagadnienia masz już w małym palcu, a co warto jeszcze poćwiczyć.

```callout
kind: wskazowka
title: Zasady przyznawania punktów w Części I
text: 'Za każdy w pełni poprawny podpunkt z pełnym tokiem rozumowania przyznaj sobie ułamek punktów przypisanych do zadania (np. w zadaniu za $2\ \text{pkt}$ z czterema podpunktami każdy podpunkt to $0{,}5\ \text{pkt}$). Jeśli wynik jest błędny wyłącznie z powodu drobnej pomyłki rachunkowej w ostatnim kroku, a metoda jest wzorowa – przyznaj połowę punktów za ten podpunkt.'
```

## Część I – Osiem zadań otwartych (20 punktów)

```reveal
title: 'Zadanie 1 (2 pkt) – dokładne pierwiastki ułamków i liczb ujemnych'
prompt: 'Oblicz bez użycia kalkulatora: a) $\sqrt{2\frac{7}{9}}$, b) $\sqrt{0{,}0169}$, c) $\sqrt[3]{-0{,}125}$, d) $\sqrt[3]{-1\frac{61}{64}}$.'
hint: 'Liczby mieszane zamień najpierw na ułamki niewłaściwe. Sprawdź wynik, podnosząc go z powrotem do kwadratu lub sześcianu.'
steps:
  - label: 'a) Zamiana na ułamek niewłaściwy ($0{,}5\ \text{pkt}$)'
    eq: '\sqrt{2\frac{7}{9}} = \sqrt{\frac{25}{9}}'
    op: 'Wyciągamy pierwiastek osobno z licznika i mianownika'
    why: 'Mamy $\sqrt{25} = 5$ oraz $\sqrt{9} = 3$, a następnie wyłączamy całości.'
  - eq: '\frac{5}{3} = 1\frac{2}{3}'
    op: 'Przechodzimy do podpunktu b) – ułamek dziesiętny'
    why: 'Szukamy liczby, której kwadrat ma cztery cyfry po przecinku i daje $0{,}0169$.'
  - label: 'b) Pierwiastek z ułamka dziesiętnego ($0{,}5\ \text{pkt}$)'
    eq: '\sqrt{0{,}0169} = 0{,}13'
    note: 'Sprawdzenie: $0{,}13^2 = 0{,}0169$.'
    op: 'Przechodzimy do podpunktu c) – pierwiastek sześcienny z liczby ujemnej'
    why: 'Pierwiastek sześcienny z liczby ujemnej istnieje i jest ujemny.'
  - label: 'c) Pierwiastek sześcienny ($0{,}5\ \text{pkt}$)'
    eq: '\sqrt[3]{-0{,}125} = -0{,}5'
    note: 'Sprawdzenie: $(-0{,}5)^3 = -0{,}125$.'
    op: 'Przechodzimy do podpunktu d) – zamieniamy liczbę mieszaną na ułamek niewłaściwy'
    why: 'Zawsze przed wyciągnięciem pierwiastka z liczby mieszanej zamieniamy ją na ułamek niewłaściwy.'
  - label: 'd) Zamiana i pierwiastek sześcienny ($0{,}5\ \text{pkt}$)'
    eq: '\sqrt[3]{-1\frac{61}{64}} = \sqrt[3]{-\frac{125}{64}}'
    op: 'Wyciągamy pierwiastek sześcienny z licznika i mianownika'
    why: 'Mamy $5^3 = 125$ oraz $4^3 = 64$, a znak minus zostaje przed ułamkiem.'
  - eq: '-\frac{5}{4} = -1\frac{1}{4}'
result: 'a) **$1\frac{2}{3}$**, b) **$0{,}13$**, c) **$-0{,}5$**, d) **$-1\frac{1}{4}$**.'
```

```reveal
title: 'Zadanie 2 (2 pkt) – szacowanie bez kalkulatora'
prompt: 'Znajdź dwie kolejne liczby całkowite, między którymi leży każda z liczb: a) $\sqrt{150}$, b) $\sqrt[3]{90}$, c) $14 - \sqrt{30}$.'
hint: 'Dla a) użyj kwadratów ($12^2$ i $13^2$), dla b) sześcianów ($4^3$ i $5^3$), a dla c) zacznij od oszacowania $\sqrt{30}$.'
steps:
  - label: 'a) Dwa sąsiednie kwadraty ($0{,}5\ \text{pkt}$)'
    eq: '144 < 150 < 169'
    op: 'Wyciągamy pierwiastek kwadratowy z wszystkich trzech liczb'
    why: 'Ponieważ $12^2 = 144$ i $13^2 = 169$, pierwiastek ze $150$ leży między $12$ a $13$.'
  - eq: '12 < \sqrt{150} < 13'
    op: 'W podpunkcie b) szukamy dwóch sąsiednich sześcianów'
    why: 'Dla pierwiastka sześciennego z $90$ porównujemy liczbę $90$ z $4^3 = 64$ oraz $5^3 = 125$.'
  - label: 'b) Dwa sąsiednie sześciany ($0{,}5\ \text{pkt}$)'
    eq: '64 < 90 < 125'
    op: 'Wyciągamy pierwiastek sześcienny'
    why: 'Otrzymujemy od razu dwie kolejne liczby całkowite: $4$ i $5$.'
  - eq: '4 < \sqrt[3]{90} < 5'
    op: 'W podpunkcie c) najpierw szacujemy samo $\sqrt{30}$'
    why: 'Liczba $30$ leży między kwadratami $5^2 = 25$ oraz $6^2 = 36$.'
  - label: 'c) Oszacowanie pierwiastka z 30 ($1\ \text{pkt}$)'
    eq: '25 < 30 < 36'
    op: 'Wyciągamy pierwiastek kwadratowy'
    why: 'Dostajemy informację, że $\sqrt{30}$ to „pięć z kawałkiem”.'
  - eq: '5 < \sqrt{30} < 6'
    op: 'Odejmujemy tę liczbę od $14$'
    why: 'Gdy od $14$ odejmujemy trochę więcej niż $5$, ale mniej niż $6$, wynik mieści się między $14 - 6 = 8$ a $14 - 5 = 9$.'
  - eq: '8 < 14 - \sqrt{30} < 9'
result: 'a) między **$12$ a $13$**, b) między **$4$ a $5$**, c) między **$8$ a $9$**.'
```

```reveal
title: 'Zadanie 3 (2 pkt) – porównywanie liczb z pierwiastkami'
prompt: 'Porównaj podane pary liczb bez użycia kalkulatora (wstaw znak $<$, $>$ lub $=$ i zapisz uzasadnienie): a) $3\sqrt{7}$ oraz $4\sqrt{4}$, b) $2\sqrt[3]{7}$ oraz $3\sqrt[3]{2}$.'
hint: 'Włącz czynniki stojące przed pierwiastkami z powrotem pod znak pierwiastka.'
steps:
  - label: 'a) Włączamy czynnik pod pierwiastek kwadratowy ($1\ \text{pkt}$)'
    eq: '3\sqrt{7} = \sqrt{9 \cdot 7}'
    op: 'Mnożymy liczby pod pierwiastkiem ($9 \cdot 7 = 63$)'
    why: 'Liczba $3$ wchodząc pod $\sqrt{\phantom{x}}$ podnosi się do kwadratu ($3^2 = 9$).'
  - eq: '3\sqrt{7} = \sqrt{63}'
    op: 'Zapisujemy drugą liczbę ($4\sqrt{4}$) jako jeden pierwiastek'
    why: 'Mamy $\sqrt{4} = 2$, więc $4\sqrt{4} = 4 \cdot 2 = 8$, a $8 = \sqrt{64}$.'
  - eq: '4\sqrt{4} = 8 = \sqrt{64}'
    op: 'Porównujemy liczby pod pierwiastkami ($63 < 64$)'
    why: 'Dla większej liczby pod pierwiastkiem wartość pierwiastka jest większa.'
  - eq: '3\sqrt{7} < 4\sqrt{4}'
    op: 'Przechodzimy do podpunktu b) – włączamy czynniki pod pierwiastek sześcienny'
    why: 'Wchodząc pod $\sqrt[3]{\phantom{x}}$, czynnik podnosi się do trzeciej potęgi: $2^3 = 8$ oraz $3^3 = 27$.'
  - label: 'b) Porównanie pierwiastków sześciennych ($1\ \text{pkt}$)'
    eq: '2\sqrt[3]{7} = \sqrt[3]{8 \cdot 7}'
    op: 'Obliczamy $8 \cdot 7 = 56$ oraz przekształcamy drugą liczbę'
    why: 'Drugą liczbę przekształcamy tak samo: $3\sqrt[3]{2} = \sqrt[3]{27 \cdot 2}$.'
  - eq: '2\sqrt[3]{7} = \sqrt[3]{56}, \quad 3\sqrt[3]{2} = \sqrt[3]{54}'
    op: 'Porównujemy liczby pod pierwiastkiem sześciennym ($56 > 54$)'
    why: 'Skoro $56 > 54$, to pierwsza liczba jest większa.'
  - eq: '2\sqrt[3]{7} > 3\sqrt[3]{2}'
result: 'a) **$3\sqrt{7} < 4\sqrt{4}$**, b) **$2\sqrt[3]{7} > 3\sqrt[3]{2}$**.'
```

```reveal
title: 'Zadanie 4 (3 pkt) – mnożenie i dzielenie pierwiastków'
prompt: 'Oblicz bez kalkulatora: a) $\sqrt{12} \cdot \sqrt{27}$, b) $\frac{\sqrt{147}}{\sqrt{3}}$, c) $\frac{\sqrt[3]{-162}}{\sqrt[3]{6}}$.'
hint: 'Połącz pierwiastki tego samego stopnia pod jednym wspólnym znakiem.'
steps:
  - label: 'a) Iloczyn pierwiastków kwadratowych ($1\ \text{pkt}$)'
    eq: '\sqrt{12} \cdot \sqrt{27} = \sqrt{12 \cdot 27}'
    op: 'Mnożymy pod pierwiastkiem ($12 \cdot 27 = 324$) i wyciągamy pierwiastek'
    why: 'Mamy $18^2 = 324$, więc pierwiastek daje dokładną liczbę naturalną.'
  - eq: '\sqrt{324} = 18'
    op: 'W podpunkcie b) łączymy iloraz pod jednym pierwiastkiem'
    why: 'Dzielenie pierwiastków tego samego stopnia to pierwiastek z ilorazu.'
  - label: 'b) Iloraz pierwiastków kwadratowych ($1\ \text{pkt}$)'
    eq: '\frac{\sqrt{147}}{\sqrt{3}} = \sqrt{\frac{147}{3}}'
    op: 'Dzielimy $147 : 3 = 49$ i wyciągamy pierwiastek'
    why: 'Po podzieleniu dostajemy znany kwadrat liczby $7$.'
  - eq: '\sqrt{49} = 7'
    op: 'W podpunkcie c) łączymy iloraz pod pierwiastkiem sześciennym'
    why: 'Oba pierwiastki mają stopień $3$, więc wolno je połączyć pod jednym znakiem.'
  - label: 'c) Iloraz pierwiastków sześciennych ($1\ \text{pkt}$)'
    eq: '\frac{\sqrt[3]{-162}}{\sqrt[3]{6}} = \sqrt[3]{\frac{-162}{6}}'
    op: 'Dzielimy $-162 : 6 = -27$ i wyciągamy pierwiastek sześcienny'
    why: 'Ponieważ $(-3)^3 = -27$, otrzymujemy dokładną liczbę całkowitą.'
  - eq: '\sqrt[3]{-27} = -3'
result: 'a) **$18$**, b) **$7$**, c) **$-3$**.'
```

```reveal
title: 'Zadanie 5 (2 pkt) – uzasadnienie przez kontrprzykład'
prompt: 'Oceń, czy poniższe zdanie jest prawdziwe, czy fałszywe: „Dla dowolnych liczb dodatnich $a$ i $b$ zachodzi równość $\sqrt{a + b} = \sqrt{a} + \sqrt{b}$”. Swoją odpowiedź uzasadnij.'
hint: 'Sprawdź równość na parze znanych kwadratów, na przykład $a = 9, b = 16$ albo $a = 36, b = 64$.'
intro: 'Przyjmijmy kontrprzykład $a = 36$ oraz $b = 64$ (poprawna jest też każda inna para liczb dodatnich, np. $a = 9, b = 16$ lub $a = 1, b = 1$):'
steps:
  - label: 'Krok 1 – Obliczenie lewej strony ($1\ \text{pkt}$ za kontrprzykład)'
    eq: 'L = \sqrt{36 + 64} = \sqrt{100}'
    op: 'Wyciągamy pierwiastek ze $100$'
    why: 'Najpierw dodajemy liczby pod pierwiastkiem, a potem liczymy pierwiastek z sumy.'
  - eq: 'L = 10'
    op: 'Obliczamy osobno prawą stronę dla tych samych liczb'
    why: 'Po prawej stronie najpierw wyciągamy pierwiastki, a dopiero potem dodajemy.'
  - label: 'Krok 2 – Obliczenie prawej strony'
    eq: 'P = \sqrt{36} + \sqrt{64} = 6 + 8'
    op: 'Dodajemy $6 + 8$'
    why: 'Porównujemy prawą stronę z lewą stroną ($L = 10$).'
  - eq: 'P = 14'
    op: 'Porównujemy $L$ i $P$ ($1\ \text{pkt}$ za ocenę zdania)'
    why: 'Jeden kontrprzykład w zupełności wystarcza, aby obalić twierdzenie mówiące „dla dowolnych liczb”.'
  - label: 'Krok 3 – Porównanie'
    eq: '10 \neq 14'
result: 'Zdanie jest **fałszywe** ($1\ \text{pkt}$ za ocenę, $1\ \text{pkt}$ za poprawny kontrprzykład).'
```

```reveal
title: 'Zadanie 6 (3 pkt) – wyłączanie czynnika i dodawanie pierwiastków'
prompt: 'Zapisz wyrażenia w najprostszej postaci: a) $\sqrt{75} + \sqrt{48} - \sqrt{27}$, b) $\sqrt[3]{40} + \sqrt[3]{135}$.'
hint: 'W a) szukaj kwadratów dających resztę $3$, a w b) sześcianów dających resztę $5$.'
steps:
  - label: 'a) Rozkład pod pierwiastkiem kwadratowym ($1{,}5\ \text{pkt}$)'
    eq: '\sqrt{75} + \sqrt{48} - \sqrt{27}'
    op: 'Zapisujemy każdą liczbę jako iloczyn kwadratu i liczby $3$'
    why: 'Mamy $75 = 25 \cdot 3$, $48 = 16 \cdot 3$ oraz $27 = 9 \cdot 3$ – dzięki temu pod każdym pierwiastkiem zostanie ta sama trójka.'
  - eq: '\sqrt{25 \cdot 3} + \sqrt{16 \cdot 3} - \sqrt{9 \cdot 3}'
    op: 'Wyłączamy czynniki przed znak pierwiastka'
    why: 'Wyciągamy $\sqrt{25} = 5$, $\sqrt{16} = 4$ oraz $\sqrt{9} = 3$.'
  - eq: '5\sqrt{3} + 4\sqrt{3} - 3\sqrt{3}'
    op: 'Redukujemy wyrazy podobne ($5 + 4 - 3 = 6$)'
    why: 'Dodajemy i odejmujemy liczby stojące przed wspólnym pierwiastkiem $\sqrt{3}$.'
  - eq: '6\sqrt{3}'
    op: 'Przechodzimy do podpunktu b) – szukamy sześcianów dzielących $40$ i $135$'
    why: 'Największe sześciany to $8 = 2^3$ (bo $40 = 8 \cdot 5$) oraz $27 = 3^3$ (bo $135 = 27 \cdot 5$).'
  - label: 'b) Rozkład pod pierwiastkiem sześciennym ($1{,}5\ \text{pkt}$)'
    eq: '\sqrt[3]{40} + \sqrt[3]{135}'
    op: 'Zapisujemy iloczyny z sześcianami $8$ i $27$'
    why: 'Po wyłączeniu czynników pod oboma pierwiastkami zostanie to samo $\sqrt[3]{5}$.'
  - eq: '\sqrt[3]{8 \cdot 5} + \sqrt[3]{27 \cdot 5}'
    op: 'Wyłączamy czynniki przed znak pierwiastka sześciennego'
    why: 'Mamy $\sqrt[3]{8} = 2$ oraz $\sqrt[3]{27} = 3$.'
  - eq: '2\sqrt[3]{5} + 3\sqrt[3]{5}'
    op: 'Dodajemy współczynniki ($2 + 3 = 5$)'
    why: 'Łączymy jednakowe pierwiastki $\sqrt[3]{5}$.'
  - eq: '5\sqrt[3]{5}'
result: 'a) **$6\sqrt{3}$**, b) **$5\sqrt[3]{5}$**.'
```

```reveal
title: 'Zadanie 7 (3 pkt) – łączenie potęg, nawiasów i pierwiastków'
prompt: 'Oblicz wartość wyrażenia krok po kroku: $\left(\frac{1}{2}\right)^{-3} + \sqrt[3]{-64} \cdot (3 - \sqrt{25}) - (-2)^2$.'
hint: 'Najpierw policz wnętrze nawiasu $(3 - \sqrt{25})$, zamień potęgę z ujemnym wykładnikiem i wyznacz pierwiastek sześcienny.'
steps:
  - label: 'Krok 1 – Wyrażenie wyjściowe'
    eq: '\left(\frac{1}{2}\right)^{-3} + \sqrt[3]{-64} \cdot (3 - \sqrt{25}) - (-2)^2'
    op: 'Obliczamy potęgi i pierwiastki ($1{,}5\ \text{pkt}$)'
    why: 'Mamy $\left(\frac{1}{2}\right)^{-3} = 2^3 = 8$, $\sqrt[3]{-64} = -4$, $\sqrt{25} = 5$ oraz $(-2)^2 = 4$.'
  - label: 'Krok 2 – Podstawienie obliczonych wartości ($1{,}5\ \text{pkt}$)'
    eq: '8 + (-4) \cdot (3 - 5) - 4'
    op: 'Obliczamy wnętrze nawiasu ($3 - 5 = -2$)'
    why: 'Zgodnie z kolejnością działań najpierw wykonujemy odejmowanie w nawiasie.'
  - eq: '8 + (-4) \cdot (-2) - 4'
    op: 'Wykonujemy mnożenie ($1\ \text{pkt}$)'
    why: 'Iloczyn dwóch liczb ujemnych jest dodatni: $(-4) \cdot (-2) = +8$.'
  - label: 'Krok 3 – Po wykonaniu mnożenia ($1\ \text{pkt}$)'
    eq: '8 + 8 - 4'
    op: 'Dodajemy i odejmujemy od lewej do prawej ($0{,}5\ \text{pkt}$)'
    why: 'Najpierw $8 + 8 = 16$, a potem $16 - 4 = 12$.'
  - label: 'Krok 4 – Końcowy wynik ($0{,}5\ \text{pkt}$)'
    eq: '12'
result: 'Wartość całego wyrażenia wynosi **$12$**.'
```

```reveal
title: 'Zadanie 8 (3 pkt) – zadanie praktyczne (tu użyj kalkulatora!)'
prompt: 'W ogrodzie znajduje się kwadratowa rabata kwiatowa o polu $30\ \text{m}^2$, a obok niej stoi sześcienna donica o objętości $0{,}216\ \text{m}^3$. a) Oblicz długość krawędzi donicy w centymetrach. b) Oblicz z pomocą kalkulatora obwód kwadratowej rabaty z dokładnością do $0{,}01\ \text{m}$ oraz podaj, ile pełnych jednometrowych obrzeży ogrodowych trzeba kupić, aby ją otoczyć.'
hint: 'Pamiętaj, że $1\ \text{m} = 100\ \text{cm}$. W podpunkcie b) najpierw pomnóż dokładniejszy wynik z kalkulatora przez $4$, a dopiero na końcu zaokrąglij!'
steps:
  - label: 'a) Długość krawędzi donicy w metrach ($1\ \text{pkt}$)'
    eq: 'a = \sqrt[3]{0{,}216\ \text{m}^3} = 0{,}6\ \text{m}'
    op: 'Przeliczamy metry na centymetry ($\cdot 100$)'
    why: 'W treści pytano o długość krawędzi w centymetrach, a $1\ \text{m} = 100\ \text{cm}$.'
  - eq: 'a = 0{,}6 \cdot 100\ \text{cm} = 60\ \text{cm}'
    op: 'Przechodzimy do podpunktu b) – wyznaczamy bok kwadratowej rabaty'
    why: 'Bok kwadratu o polu $30\ \text{m}^2$ wynosi $\sqrt{30}\ \text{m}$ – do obliczeń pośrednich zostawiamy więcej cyfr po przecinku.'
  - label: 'b) Bok i obwód rabaty ($1\ \text{pkt}$)'
    eq: 'b = \sqrt{30} \approx 5{,}4772\ \text{m}'
    op: 'Mnożymy bok przez $4$ i zaokrąglamy do $0{,}01\ \text{m}$'
    why: 'Zaokrąglenie dopiero na końcu chroni przed narastaniem błędu.'
  - eq: '\text{Obw} = 4 \cdot 5{,}4772\ \text{m} \approx 21{,}91\ \text{m}'
    op: 'Dobieramy liczbę pełnych jednometrowych obrzeży ($1\ \text{pkt}$)'
    why: '$21$ obrzeży dałoby tylko $21\ \text{m}$ – zabrakłoby ponad $90\ \text{cm}$, więc trzeba zaokrąglić w górę.'
  - label: 'Liczba obrzeży do kupienia ($1\ \text{pkt}$)'
    eq: '21\ \text{m} < 21{,}91\ \text{m} < 22\ \text{m}'
result: 'a) Krawędź donicy ma **$60\ \text{cm}$**. b) Obwód rabaty to około **$21{,}91\ \text{m}$**, więc trzeba kupić **22 jednometrowe obrzeża**.'
```

## Część II – Test przekrojowy (8 punktów)

```quiz
title: Test końcowy – rozdział 3 (Pierwiastki)
questions:
  - question: 'Ile wynosi wartość wyrażenia $\sqrt{1\frac{13}{36}}$?'
    options:
      - text: '$1\frac{1}{6}$'
        correct: true
      - text: '$1\frac{13}{6}$'
        feedback: 'Zamień liczbę mieszaną na ułamek niewłaściwy: $1\frac{13}{36} = \frac{49}{36}$, a potem policz $\sqrt{\frac{49}{36}} = \frac{7}{6}$, czyli $1\frac{1}{6}$!'
      - text: '$\frac{7}{36}$'
        feedback: 'Pierwiastek wyciągamy także z mianownika: $\sqrt{36} = 6$.'
      - text: '$1\frac{1}{3}$'
        feedback: 'Sprawdź kwadrat: $\left(\frac{7}{6}\right)^2 = \frac{49}{36} = 1\frac{13}{36}$.'
  - question: 'Która z poniższych równości jest PRAWDZIWA?'
    options:
      - text: '$\sqrt[3]{-0{,}001} = -0{,}1$'
        correct: true
      - text: '$\sqrt{0{,}9} = 0{,}3$'
        feedback: 'Sprawdź: $0{,}3^2 = 0{,}09$, a nie $0{,}9$!'
      - text: '$\sqrt{-25} = -5$'
        feedback: 'Pierwiastek kwadratowy z liczby ujemnej nie istnieje w zbiorze liczb rzeczywistych.'
      - text: '$\sqrt[3]{0{,}08} = 0{,}2$'
        feedback: 'Sprawdź: $0{,}2^3 = 0{,}008$ (trzy miejsca po przecinku), a nie $0{,}08$!'
  - question: 'Która liczba całkowita leży NAJBLIŻEJ wartości wyrażenia $\sqrt{62}$?'
    options:
      - text: '$8$'
        correct: true
      - text: '$7$'
        feedback: '$62$ leży bardzo blisko $64 = 8^2$ (różnica $2$) i daleko od $49 = 7^2$ (różnica $13$), więc $\sqrt{62}$ jest tuż poniżej $8$!'
      - text: '$6$'
        feedback: '$6^2 = 36$, to zdecydowanie za mało.'
      - text: '$31$'
        feedback: 'Pierwiastek kwadratowy to nie dzielenie przez $2$!'
  - question: 'Między jakimi kolejnymi liczbami całkowitymi leży liczba $11 - \sqrt{28}$?'
    options:
      - text: 'Między $5$ a $6$'
        correct: true
      - text: 'Między $6$ a $7$'
        feedback: 'Ponieważ $5 < \sqrt{28} < 6$, odejmując od $11$ „pięć z kawałkiem”, dostajemy „pięć z kawałkiem” – mniej niż $11 - 5 = 6$!'
      - text: 'Między $4$ a $5$'
        feedback: 'Odejmujemy mniej niż $6$, więc wynik jest większy od $11 - 6 = 5$.'
      - text: 'Między $16$ a $17$'
        feedback: 'W wyrażeniu jest odejmowanie, nie dodawanie!'
  - question: 'Ile wynosi wartość iloczynu $\sqrt[3]{4} \cdot \sqrt[3]{-16}$?'
    options:
      - text: '$-4$'
        correct: true
      - text: '$-8$'
        feedback: 'Łączymy pod pierwiastkiem **sześciennym**: $\sqrt[3]{-64} = -4$, bo $(-4)^3 = -64$ (nie $-8$, bo to byłby pierwiastek kwadratowy z $+64$)!'
      - text: '$4$'
        feedback: 'Iloczyn liczby dodatniej i ujemnej jest ujemny, więc pod pierwiastkiem sześciennym stoi $-64$.'
      - text: '$-64$'
        feedback: 'Pamiętaj o wyciągnięciu pierwiastka sześciennego z $-64$!'
  - question: 'Jak wygląda liczba $-5\sqrt{2}$ po włączeniu czynnika pod znak pierwiastka?'
    options:
      - text: '$-\sqrt{50}$'
        correct: true
      - text: '$\sqrt{-50}$'
        feedback: 'Minus zawsze zostaje na zewnątrz pierwiastka kwadratowego!'
      - text: '$-\sqrt{10}$'
        feedback: 'Wchodząc pod $\sqrt{\phantom{x}}$, piątka podnosi się do kwadratu: $5^2 \cdot 2 = 25 \cdot 2 = 50$.'
      - text: '$\sqrt{50}$'
        feedback: 'Zgubiony znak minus – liczba wyjściowa była ujemna!'
  - question: 'Ile wynosi wartość wyrażenia $\sqrt{80} - \sqrt{20}$?'
    options:
      - text: '$2\sqrt{5}$'
        correct: true
      - text: '$\sqrt{60}$'
        feedback: 'Nie odejmujemy liczb pod pierwiastkami! Wyłącz czynniki: $\sqrt{80} = 4\sqrt{5}$ i $\sqrt{20} = 2\sqrt{5}$, więc $4\sqrt{5} - 2\sqrt{5} = 2\sqrt{5}$.'
      - text: '$6\sqrt{5}$'
        feedback: 'W wyrażeniu jest odejmowanie, a nie dodawanie: $4\sqrt{5} - 2\sqrt{5} = 2\sqrt{5}$.'
      - text: '$2$'
        feedback: 'Nie gub $\sqrt{5}$ – od czterech pierwiastków z pięciu odejmujemy dwa pierwiastki z pięciu.'
  - question: 'Ile wynosi wartość wyrażenia $\sqrt{6^2 + 8^2} - 3^{-1} \cdot 12$?'
    options:
      - text: '$6$'
        correct: true
      - text: '$10$'
        feedback: 'Najpierw dodaj pod pierwiastkiem: $\sqrt{36 + 64} = \sqrt{100}$, czyli $10$ (nie $6 + 8 = 14$!). Następnie odejmij $\frac{1}{3} \cdot 12 = 4$, co daje $10 - 4 = 6$.'
      - text: '$14$'
        feedback: 'Pamiętaj o odjęciu drugiego składnika: $3^{-1} \cdot 12 = 4$, oraz o dodaniu pod pierwiastkiem.'
      - text: '$-26$'
        feedback: 'Wykładnik $-1$ oznacza odwrotność ($\frac{1}{3}$), a nie mnożenie przez $-3$!'
```

## Część III – Samoocena i plan działania

Zsumuj punkty z Części I (maks. $20\ \text{pkt}$) oraz Części II (maks. $8\ \text{pkt}$ – po $1\ \text{pkt}$ za każdą dobrą odpowiedź). Łącznie można zdobyć **$28\ \text{punktów}$**.

| Twój wynik | Poziom opanowania | Co warto zrobić dalej? |
| :--- | :--- | :--- |
| **$25$–$28\ \text{pkt}$** | **Świetnie!** | Rozdział 3 opanowany wzorowo – śmiało ruszaj do rozdziału 4 (wyrażenia algebraiczne). |
| **$19$–$24\ \text{pkt}$** | **Dobrze** | Solidne podstawy! Sprawdź tylko te 1–2 zadania, w których pojawiły się błędy, i zanotuj, na jakiej pułapce się zatrzymały. |
| **$13$–$18\ \text{pkt}$** | **Warto utrwalić** | Wróć do konkretnych lekcji wskazanych niżej i rozwiąż ponownie po dwa przykłady z każdej słabszej strefy. |
| **Poniżej $13\ \text{pkt}$** | **Potrzebna spokojna powtórka** | Przejdź jeszcze raz fiszki i zadania z lekcji *Powtórka: pierwiastki kwadratowe i sześcienne*, krok po kroku, bez pośpiechu. |

```steps
title: 'Szybka checklista – gdzie zajrzeć, jeśli któreś zadanie sprawiło trudność?'
steps:
  - icon: '1️⃣'
    title: 'Błąd w Zadaniu 1 (ułamki, liczby mieszane, minusy)'
    text: 'Wróć do lekcji **Pierwiastek kwadratowy i sześcienny** – przećwicz zamianę liczb mieszanych na ułamki niewłaściwe i liczenie cyfr po przecinku.'
  - icon: '2️⃣'
    title: 'Błąd w Zadaniu 2 lub 8 (szacowanie i zaokrąglanie)'
    text: 'Wróć do lekcji **Szacowanie wartości pierwiastków i przybliżenia na kalkulatorze** – utrwal metodę „kanapki” między sąsiednimi kwadratami i sześcianami.'
  - icon: '3️⃣'
    title: 'Błąd w Zadaniu 4 lub 5 (mnożenie, dzielenie, kontrprzykład)'
    text: 'Wróć do lekcji **Mnożenie i dzielenie pierwiastków oraz wielka pułapka dodawania** – zapamiętaj granicę między mnożeniem a dodawaniem pod pierwiastkiem.'
  - icon: '4️⃣'
    title: 'Błąd w Zadaniu 3 lub 6 (wyłączanie i włączanie czynnika)'
    text: 'Wróć do lekcji **Wyłączanie liczby przed znak pierwiastka i włączanie pod pierwiastek** – potrenuj rozkład na pary i trójki czynników pierwszych.'
  - icon: '5️⃣'
    title: 'Błąd w Zadaniu 7 (kolejność działań i potęgi)'
    text: 'Wróć do lekcji **Warsztat: łączenie nawiasów, ułamków, potęg i pierwiastków** – zapisuj obliczenia spokojnie linijka pod linijką.'
done: Samoocena gotowa!
```
