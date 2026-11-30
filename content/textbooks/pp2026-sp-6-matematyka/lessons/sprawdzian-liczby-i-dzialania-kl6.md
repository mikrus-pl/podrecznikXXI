---
title: 'Sprawdzian: liczby wymierne i rachunki'
requirements: ["kl4-6.1.27", "kl4-6.1.28", "kl4-6.1.29", "kl4-6.1.32", "kl4-6.1.36", "kl4-6.1.37"]
minutes: 45
status: szkic
goals:
  - 'sprawdzisz umiejętność wykonywania rachunków łączących ułamki zwykłe, dziesiętne i liczby ujemne,'
  - 'zweryfikujesz poprawność obliczania potęg ułamków oraz stosowania kolejności działań z nawiasami,'
  - 'ocenisz swoją biegłość w dzieleniu ułamków dziesiętnych, szacowaniu wyników i rozwiązywaniu zadań z kontekstem,'
  - 'określisz za pomocą tabeli samooceny, które tematy masz opanowane, a które warto jeszcze powtórzyć.'
keywords: [sprawdzian, liczby wymierne, ułamki, potęgi ułamków, kolejność działań, liczby ujemne, szacowanie]
---

## Jak korzystać ze sprawdzianu

Ten sprawdzian pozwala spokojnie zweryfikować wszystkie umiejętności z Rozdziału 1. Pamiętaj: **błąd to wskazówka, nie porażka** – jeśli któreś zadanie sprawi trudność, tabela samooceny na końcu pokaże dokładnie, do której lekcji wrócić.

```callout
kind: wskazowka
title: Zasady pracy ze sprawdzianem
text: 'Przygotuj czystą kartkę, długopis i zegarek. Rozwiąż wszystkie zadania **samodzielnie**, bez kalkulatora, zanim sprawdzisz odpowiedzi. Na cały sprawdzian (8 pytań testowych i 3 zadania otwarte – łącznie **17 punktów**) przeznacz około 35–40 minut, a ostatnie 5 minut wykorzystaj na sprawdzenie obliczeń i znaków.'
```

## Część I – zadania zamknięte (8 punktów)

W pytaniach od 1 do 7 dokładnie jedna odpowiedź jest poprawna (po $1$ punkcie). W pytaniu 8 zaznacz **wszystkie** zdania prawdziwe ($1$ punkt za komplet poprawnych wyborów).

```quiz
title: 'Sprawdzian – część testowa (8 pytań)'
questions:
  - question: 'Z pętli o godzinie 7:30 jednocześnie wyruszyły dwa tramwaje: linia 4 kursuje co 10 minut, a linia 9 co 15 minut. O której godzinie oba tramwaje znów wyruszą z pętli dokładnie w tym samym momencie?'
    options:
      - text: 'o 8:00'
        correct: true
      - text: 'o 7:55'
        feedback: 'Dodanie 10 + 15 = 25 minut nie daje wspólnej wielokrotności – po 25 minutach żaden z nich nie ma odjazdu.'
      - text: 'o 7:35'
        feedback: '5 minut to NWD(10, 15), ale spotkanie musi nastąpić nie wcześniej niż po 15 minutach!'
      - text: 'o 9:00'
        feedback: '10 · 15 = 150 minut to wspólna wielokrotność, ale nie najmniejsza – spotkają się znacznie wcześniej.'
    explanation: |
      Szukamy najmniejszej wspólnej wielokrotności obu czasów:

      $$
      \text{NWW}(10, 15) = 30\text{ min}
      $$

      Dodajemy $30$ minut do godziny startu:

      $$
      7{:}30 + 30\text{ min} = 8{:}00
      $$
  - question: 'Ile wynosi dokładna wartość wyrażenia $0{,}6 \cdot \frac{5}{6} + \frac{1}{3}$?'
    options:
      - text: '$\frac{5}{6}$'
        correct: true
      - text: '$0{,}83$'
        feedback: '$0{,}83$ to tylko przybliżenie! Ponieważ pojawia się $\frac{1}{3}$, cały rachunek trzeba wykonać dokładnie w ułamkach zwykłych.'
      - text: '$\frac{7}{6}$'
        feedback: 'Sprawdź pierwszy iloczyn: $0{,}6$ to $\frac{3}{5}$, więc po pomnożeniu przez $\frac{5}{6}$ i skróceniu zostaje $\frac{1}{2}$, a $\frac{1}{2} + \frac{1}{3} = \frac{5}{6}$.'
      - text: '$\frac{2}{3}$'
        feedback: 'Sprowadź $\frac{1}{2}$ i $\frac{1}{3}$ do wspólnego mianownika $6$: $\frac{3}{6} + \frac{2}{6} = \frac{5}{6}$.'
    explanation: |
      Zamieniamy $0{,}6$ na ułamek zwykły:

      $$
      0{,}6 = \frac{3}{5}
      $$

      Najpierw wykonujemy mnożenie i skracamy piątki oraz trójkę z szóstką:

      $$
      \frac{3}{5} \cdot \frac{5}{6} = \frac{1}{2}
      $$

      Dodajemy ułamki, sprowadzając je do wspólnego mianownika $6$:

      $$
      \frac{1}{2} + \frac{1}{3} = \frac{3}{6} + \frac{2}{6}
      $$

      $$
      \frac{3}{6} + \frac{2}{6} = \frac{5}{6}
      $$
  - question: 'Oblicz iloraz $5{,}4 : 0{,}18$.'
    options:
      - text: '$30$'
        correct: true
      - text: '$3$'
        feedback: 'Przesuń przecinek o dwa miejsca w obu liczbach: $5{,}4$ zamienia się w $540$, a nie $54$!'
      - text: '$0{,}3$'
        feedback: 'Dzielenie przez mały ułamek $0{,}18$ daje wynik znacznie większy od $5{,}4$.'
      - text: '$300$'
        feedback: 'Sprawdź mnożeniem: $300 \cdot 0{,}18 = 54$, czyli dziesięć razy za dużo.'
    explanation: |
      Przesuwamy przecinek o $2$ miejsca w prawo w obu liczbach, aby dzielnik był liczbą naturalną:

      $$
      5{,}4 : 0{,}18 = 540 : 18
      $$

      Dzielimy liczby naturalne:

      $$
      540 : 18 = 30
      $$
  - question: 'Jaka jest odległość na osi liczbowej między liczbami $-3\frac{1}{2}$ oraz $-1\frac{1}{4}$?'
    options:
      - text: '$2\frac{1}{4}$'
        correct: true
      - text: '$4\frac{3}{4}$'
        feedback: 'Obie liczby leżą po tej samej (ujemnej) stronie zera, więc nie dodajemy ich odległości od zera!'
      - text: '$-2\frac{1}{4}$'
        feedback: 'Odległość na osi liczbowej nigdy nie jest ujemna!'
      - text: '$2\frac{3}{4}$'
        feedback: 'Sprawdź odejmowanie: $3{,}5 - 1{,}25 = 2{,}25$, czyli $2\frac{1}{4}$.'
    explanation: |
      Zapisujemy obie liczby w postaci dziesiętnej: większa to $-1\frac{1}{4} = -1{,}25$, a mniejsza to $-3\frac{1}{2} = -3{,}5$.

      Obliczamy odległość (większa minus mniejsza):

      $$
      -1{,}25 - (-3{,}5) = -1{,}25 + 3{,}5
      $$

      Wykonujemy odejmowanie i wracamy do ułamka zwykłego:

      $$
      3{,}5 - 1{,}25 = 2{,}25
      $$

      $$
      2{,}25 = 2\frac{1}{4}
      $$
  - question: 'Oblicz wartość wyrażenia $(-2{,}4) : 0{,}6 - (-5)$.'
    options:
      - text: '$1$'
        correct: true
      - text: '$-9$'
        feedback: 'Dwa minusy obok siebie zamieniają się w plus: zamiast odejmować $-5$, dodajemy $5$ do $-4$, co daje $1$.'
      - text: '$9$'
        feedback: 'W dzieleniu $(-2{,}4) : 0{,}6$ mamy różne znaki, więc wychodzi $-4$, a nie $+4$.'
      - text: '$-1$'
        feedback: 'W wyrażeniu $-4 + 5$ wygrywa liczba dodatnia ($5 > 4$), więc wynik to $+1$.'
    explanation: |
      Najpierw wykonujemy dzielenie, przesuwając przecinek o jedno miejsce w prawo:

      $$
      (-2{,}4) : 0{,}6 = (-24) : 6
      $$

      $$
      (-24) : 6 = -4
      $$

      Następnie odejmujemy $-5$ (dwa minusy dają plus):

      $$
      -4 - (-5) = -4 + 5
      $$

      $$
      -4 + 5 = 1
      $$
  - question: 'Oblicz wartość sumy $\left(\frac{3}{5}\right)^2 + 0{,}2^2$.'
    options:
      - text: '$0{,}4$'
        correct: true
      - text: '$0{,}76$'
        feedback: '$0{,}2^2$ to $0{,}2 \cdot 0{,}2$, czyli $0{,}04$ (dwa miejsca po przecinku, a nie $0{,}4$!).'
      - text: '$1{,}6$'
        feedback: 'Pamiętaj, że potęgowanie to mnożenie liczby przez siebie, nie przez $2$.'
      - text: '$1{,}84$'
        feedback: 'W $\left(\frac{3}{5}\right)^2$ podnosimy do kwadratu cały ułamek: wychodzi $\frac{9}{25}$ (czyli $0{,}36$), a nie $\frac{9}{5}$.'
    explanation: |
      Obliczamy pierwszą potęgę i zamieniamy ułamek na postać dziesiętną:

      $$
      \left(\frac{3}{5}\right)^2 = \frac{9}{25}
      $$

      $$
      \frac{9}{25} = 0{,}36
      $$

      Obliczamy drugą potęgę:

      $$
      0{,}2^2 = 0{,}04
      $$

      Dodajemy oba wyniki:

      $$
      0{,}36 + 0{,}04 = 0{,}4
      $$
  - question: 'Oblicz wartość wyrażenia $25 - \left[3 + 2 \cdot (7 - 4)^2\right]$.'
    options:
      - text: '$4$'
        correct: true
      - text: '$-20$'
        feedback: 'W nawiasie kwadratowym najpierw mnożymy $2 \cdot 9 = 18$, a nie $(3 + 2) \cdot 9 = 45$!'
      - text: '$21$'
        feedback: '$21$ to dopiero wartość nawiasu kwadratowego – na koniec trzeba policzyć $25 - 21$.'
      - text: '$10$'
        feedback: 'Sprawdź potęgę w nawiasie: $7 - 4 = 3$, a $3^2 = 9$ (nie $3 \cdot 2 = 6$).'
    explanation: |
      Zaczynamy od nawiasu okrągłego i potęgi:

      $$
      7 - 4 = 3
      $$

      $$
      3^2 = 9
      $$

      Teraz liczymy wnętrze nawiasu kwadratowego (najpierw mnożenie, potem dodawanie):

      $$
      2 \cdot 9 = 18
      $$

      $$
      3 + 18 = 21
      $$

      Na końcu odejmujemy od $25$:

      $$
      25 - 21 = 4
      $$
  - question: 'Zaznacz wszystkie zdania prawdziwe.'
    multiple: true
    options:
      - text: '$-\frac{2}{5} > -\frac{1}{2}$'
        correct: true
      - text: 'Zaokrąglenie liczby $0{,}1(6)$ do części setnych wynosi $0{,}17$.'
        correct: true
      - text: '$\frac{3^2}{4} = \frac{9}{16}$'
        feedback: 'Brak nawiasu oznacza, że potęgujemy tylko licznik: $\frac{3^2}{4} = \frac{9}{4}$, czyli $2\frac{1}{4}$.'
      - text: 'Iloczyn $48{,}7 \cdot 20{,}4$ jest mniejszy niż $500$.'
        feedback: 'Oszacuj czynniki: $50 \cdot 20 = 1000$ – wynik jest bliski $1000$, a nie poniżej $500$!'
    explanation: |
      Sprawdzamy oba prawdziwe zdania.

      Zamieniamy ułamki na postać dziesiętną:

      $$
      -\frac{2}{5} = -0{,}4, \qquad -\frac{1}{2} = -0{,}5
      $$

      Liczba $-0{,}4$ leży bliżej zera (bardziej na prawo) niż $-0{,}5$, więc $-\frac{2}{5} > -\frac{1}{2}$.

      Dla liczby okresowej $0{,}1(6) = 0{,}1666\ldots$ cyfra części tysięcznych to $6 \ge 5$, więc zaokrąglamy w górę do $0{,}17$.
```

## Część II – zadania otwarte (9 punktów)

Zapisz pełne obliczenia i odpowiedzi na kartce. Następnie odkryj rozwiązania wzorcowe i policz swoje punkty według krótkiego klucza.

```reveal
title: 'Zadanie 1 (3 pkt) – ułamki, potęgi i kolejność działań'
prompt: 'Oblicz krok po kroku dokładną wartość wyrażenia: $\left(1\frac{1}{2}\right)^2 - 0{,}5 \cdot \left(\frac{2}{3} + 0{,}5\right) \cdot 3$.'
hint: 'Zamień liczbę mieszaną na ułamek niewłaściwy, a w nawiasie zamień $0{,}5$ na $\frac{1}{2}$, bo obok stoi ułamek okresowy $\frac{2}{3}$.'
steps:
  - label: 'Krok 1 – Potęga liczby mieszanej (1 pkt)'
    eq: '\left(1\frac{1}{2}\right)^2'
    op: 'Zamieniamy liczbę mieszaną na ułamek niewłaściwy'
    why: 'Przed podniesieniem do potęgi liczbę mieszaną zawsze zamieniamy na ułamek niewłaściwy: $1\frac{1}{2} = \frac{3}{2}$.'
  - eq: '\left(\frac{3}{2}\right)^2'
    op: 'Podnosimy licznik i mianownik do kwadratu'
    why: 'Nawias obejmuje cały ułamek, więc liczymy $3^2 = 9$ w liczniku i $2^2 = 4$ w mianowniku.'
  - eq: '\frac{9}{4}'
  - label: 'Krok 2 – Dodawanie w nawiasie (część 2. punktu)'
    eq: '\frac{2}{3} + 0{,}5'
    op: 'Zamieniamy $0{,}5$ na ułamek zwykły $\frac{1}{2}$'
    why: 'Ułamek $\frac{2}{3}$ ma nieskończone rozwinięcie okresowe, więc aby wynik był dokładny, liczymy w ułamkach zwykłych.'
  - eq: '\frac{2}{3} + \frac{1}{2}'
    op: 'Sprowadzamy ułamki do wspólnego mianownika $6$'
    why: 'Najmniejsza wspólna wielokrotność $3$ i $2$ to $6$: rozszerzamy pierwszy ułamek przez $2$, a drugi przez $3$.'
  - eq: '\frac{4}{6} + \frac{3}{6}'
    op: 'Dodajemy liczniki'
    why: 'Przy wspólnym mianowniku dodajemy liczniki $4 + 3 = 7$, a mianownik $6$ przepisujemy.'
  - eq: '\frac{7}{6}'
    op: 'Wstawiamy wynik nawiasu do mnożenia (1 pkt za krok 2 i 3)'
    why: 'Zgodnie z kolejnością działań teraz obliczamy iloczyn $0{,}5 \cdot \frac{7}{6} \cdot 3$.'
  - label: 'Krok 3 – Obliczenie iloczynu'
    eq: '0{,}5 \cdot \frac{7}{6} \cdot 3'
    op: 'Zapisujemy $0{,}5$ jako $\frac{1}{2}$'
    why: 'Mnożenie samych ułamków zwykłych pozwoli nam łatwo skrócić czynniki.'
  - eq: '\frac{1}{2} \cdot \frac{7}{6} \cdot 3'
    op: 'Skracamy $3$ z mianownikiem $6$ przez $3$'
    why: 'W mianowniku zamiast $6$ zostaje $2$, a czynnik $3$ zamienia się w $1$.'
  - eq: '\frac{1}{2} \cdot \frac{7}{2}'
    op: 'Mnożymy liczniki i mianowniki'
    why: 'Liczymy $1 \cdot 7 = 7$ oraz $2 \cdot 2 = 4$.'
  - eq: '\frac{7}{4}'
    op: 'Odejmujemy otrzymany iloczyn od wartości potęgi z kroku 1'
    why: 'Oba ułamki mają już ten sam mianownik $4$, więc końcowe odejmowanie pójdzie błyskawicznie.'
  - label: 'Krok 4 – Końcowe odejmowanie (1 pkt)'
    eq: '\frac{9}{4} - \frac{7}{4}'
    op: 'Odejmujemy liczniki'
    why: 'Przy wspólnym mianowniku $4$ odejmujemy $9 - 7 = 2$.'
  - eq: '\frac{2}{4}'
    op: 'Skracamy ułamek przez $2$'
    why: 'Wynik końcowy podajemy w najprostszej postaci nieskracalnej.'
  - eq: '\frac{1}{2}'
result: 'Dokładna wartość wyrażenia wynosi **$\frac{1}{2}$** (lub **$0{,}5$**). Punktacja: $1\text{ pkt}$ za potęgę, $1\text{ pkt}$ za nawias i iloczyn, $1\text{ pkt}$ za końcowe odejmowanie.'
```

```reveal
title: 'Zadanie 2 (3 pkt) – zimowa doba w schronisku'
prompt: |
  W górskim schronisku o godzinie **6:00** termometr wskazywał **$-7{,}5\ ^\circ\text{C}$**. Do południa temperatura wzrosła o **$9{,}2\ ^\circ\text{C}$**, a następnie do północy spadła do **$-4{,}8\ ^\circ\text{C}$**.
  - (a) Jaka temperatura była w południe?
  - (b) O ile stopni obniżyła się temperatura między południem a północą?
  - (c) O której godzinie było chłodniej: o 6:00 czy o północy, i o ile stopni?
hint: 'W (b) i (c) obliczasz różnicę temperatur, czyli odległość na osi liczbowej: większa minus mniejsza.'
steps:
  - label: 'Podpunkt (a) – Temperatura w południe (1 pkt)'
    text: 'Do temperatury z 6:00 dodajemy wzrost temperatury.'
    eq: '-7{,}5 + 9{,}2'
    op: 'Odejmujemy mniejszą wartość bezwzględną od większej'
    why: 'Liczba dodatnia $9{,}2$ ma większą wartość bezwzględną niż $-7{,}5$, więc wynik jest dodatni ($9{,}2 - 7{,}5$).'
  - eq: '1{,}7\ ^\circ\text{C}'
  - label: 'Podpunkt (b) – Spadek między południem a północą (1 pkt)'
    text: 'Obliczamy różnicę między temperaturą wyższą ($1{,}7\ ^\circ\text{C}$) a niższą ($-4{,}8\ ^\circ\text{C}$).'
    eq: '1{,}7 - (-4{,}8)'
    op: 'Zamieniamy odjęcie liczby ujemnej na dodawanie'
    why: 'Dwa minusy obok siebie dają plus – temperatura przeszła od $+1{,}7$ do zera i jeszcze o $4{,}8$ poniżej zera.'
  - eq: '1{,}7 + 4{,}8'
    op: 'Dodajemy obie liczby'
    why: 'Otrzymujemy łączny spadek temperatury w stopniach Celsjusza.'
  - eq: '6{,}5\ ^\circ\text{C}'
  - label: 'Podpunkt (c) – Porównanie 6:00 i północy (1 pkt)'
    text: 'Ponieważ $-7{,}5 < -4{,}8$, chłodniej było o **6:00**. Obliczamy różnicę (większa minus mniejsza):'
    eq: '-4{,}8 - (-7{,}5)'
    op: 'Zamieniamy odjęcie liczby ujemnej na dodawanie'
    why: 'Odjęcie $-7{,}5$ to dodanie liczby przeciwnej $+7{,}5$.'
  - eq: '-4{,}8 + 7{,}5'
    op: 'Obliczamy $7{,}5 - 4{,}8$'
    why: 'Liczby mają różne znaki i wygrywa znak plus przy większej liczbie $7{,}5$.'
  - eq: '2{,}7\ ^\circ\text{C}'
result: '(a) W południe było **$1{,}7\ ^\circ\text{C}$** ($1\text{ pkt}$). (b) Temperatura obniżyła się o **$6{,}5\ ^\circ\text{C}$** ($1\text{ pkt}$). (c) Chłodniej było o **6:00** – o **$2{,}7\ ^\circ\text{C}$** ($1\text{ pkt}$).'
```

```reveal
title: 'Zadanie 3 (3 pkt) – detektyw błędów i szacowanie budżetu'
prompt: |
  (a) Ktoś obliczył wyrażenie $16 : 4 \cdot 2 - \frac{2^2}{5}$ następująco: *„$4 \cdot 2 = 8$, więc $16 : 8 = 2$; dalej $\frac{2^2}{5} = \frac{4}{25} = 0{,}16$; wynik to $2 - 0{,}16 = 1{,}84$”*. Wskaż **dwa błędy** w tym rachunku i podaj poprawny wynik.
  (b) Masz **$80\ \text{zł}$** i chcesz kupić **4 książki po $19{,}60\ \text{zł}$** każda. Wykaż za pomocą **szacowania** (bez dokładnego mnożenia z przecinkiem!), czy wystarczy Ci pieniędzy.
hint: 'W (a) sprawdź kolejność dzielenia i mnożenia oraz brak nawiasu przy potędze ułamka. W (b) zaokrąglij cenę książki w górę do pełnych dziesiątek złotych.'
steps:
  - label: 'Podpunkt (a) – Błąd 1: kolejność dzielenia i mnożenia'
    text: 'Dzielenie i mnożenie są równorzędne, więc $16 : 4 \cdot 2$ liczymy **od lewej do prawej**, a nie od mnożenia.'
    eq: '16 : 4 \cdot 2'
    op: 'Najpierw dzielimy $16 : 4$'
    why: 'Dzielenie stoi po lewej stronie, więc wykonujemy je jako pierwsze.'
  - eq: '4 \cdot 2'
    op: 'Następnie mnożymy wynik przez $2$'
    why: 'Zamiast błędnej dwójki dostajemy $8$.'
  - eq: '8'
  - label: 'Podpunkt (a) – Błąd 2: brak nawiasu przy potędze ułamka'
    text: 'W zapisie $\frac{2^2}{5}$ nie ma nawiasu, więc wykładnik $2$ dotyczy **wyłącznie licznika** (mianownik $5$ zostaje bez zmian!).'
    eq: '\frac{2^2}{5}'
    op: 'Obliczamy $2^2$ w liczniku'
    why: 'Podnosimy do kwadratu tylko dwójkę: $2 \cdot 2 = 4$.'
  - eq: '\frac{4}{5}'
    op: 'Zamieniamy ułamek na postać dziesiętną'
    why: 'Rozszerzamy ułamek przez $2$ do $\frac{8}{10}$, czyli $0{,}8$ (a nie błędne $0{,}16$).'
  - eq: '0{,}8'
    op: 'Odejmujemy obie poprawne wartości (łącznie 2 pkt za podpunkt a)'
    why: 'Łączymy oba etapy w jedno końcowe odejmowanie.'
  - label: 'Podpunkt (a) – Poprawny wynik'
    eq: '8 - 0{,}8 = 7{,}2'
    note: 'Równoważnie w postaci liczby mieszanej: $7\frac{1}{5}$.'
  - label: 'Podpunkt (b) – Szacowanie budżetu z góry (1 pkt)'
    text: 'Zaokrąglamy cenę jednej książki **w górę** do wygodnej liczby: $19{,}60\text{ zł} < 20\text{ zł}$.'
    eq: '4 \cdot 20\text{ zł} = 80\text{ zł}'
    note: 'Skoro każda książka kosztuje mniej niż $20\text{ zł}$, to łączny koszt czterech książek jest **mniejszy niż $80\text{ zł}$**.'
result: '(a) Dwa błędy: zła kolejność $16 : 4 \cdot 2$ oraz potęgowanie mianownika bez nawiasu; poprawny wynik to **$7{,}2$** ($2\text{ pkt}$). (b) Kwoty **$80\text{ zł}$ na pewno wystarczy** i zostanie jeszcze reszta ($1\text{ pkt}$).'
```

## Tabela samooceny – co już umiesz, a do czego warto wrócić?

Zsumuj punkty z części I (maks. $8$ pkt) i części II (maks. $9$ pkt) – łącznie możesz zdobyć **$17$ punktów**:
- **15–17 pkt**: znakomite opanowanie rachunków – śmiało ruszaj do Rozdziału 2 (Procenty i finanse)!
- **11–14 pkt**: bardzo solidne podstawy – przejrzyj z tabelki poniżej tylko te 1–2 tematy, w których pojawiły się drobne potknięcia.
- **poniżej 11 pkt**: świetna diagnoza przed klasówką! Wróć do wybranych lekcji i jeszcze raz przerób zadania typu „Detektyw błędów”.

| Jeśli pomyłka dotyczyła... | Wróć do lekcji |
| :--- | :--- |
| cech podzielności, reszt albo rozróżniania NWD i NWW | Podzielność, rozkład na czynniki, NWD i NWW w zadaniach |
| ułamków okresowych, zaokrąglania lub dzielenia przez przesuwanie przecinka | Ułamki zwykłe i dziesiętne w jednym rachunku |
| porównywania liczb ujemnych, podwójnego minusa albo odległości na osi | Liczby ujemne i wymierne: oś, znaki i odległość |
| nawiasów przy potęgach ułamków, liczb mieszanych lub kolejności działań | Potęgi ułamków, nawiasy i bezpieczna kolejność działań |
| oceny rzędu wielkości lub szacowania z góry i z dołu | Szacowanie wyników i mądre używanie kalkulatora |
