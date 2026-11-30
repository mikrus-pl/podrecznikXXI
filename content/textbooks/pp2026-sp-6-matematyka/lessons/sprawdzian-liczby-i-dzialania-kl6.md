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
idea: 'Kolejność działań: najpierw potęga i nawias, potem mnożenie, na końcu odejmowanie. Liczymy w ułamkach zwykłych ($0{,}5 = \frac{1}{2}$), bo $\frac{2}{3} = 0{,}(6)$ nie ma skończonego rozwinięcia dziesiętnego – wynik ma być dokładny.'
parts:
  - label: 'Potęga (1 pkt)'
    task: '\left(1\frac{1}{2}\right)^2'
    idea: '$1\frac{1}{2}$ to trzy połówki, czyli $\frac{3}{2}$. Liczby mieszanej nie podnosimy do kwadratu „po kawałku” – najpierw zamieniamy ją na ułamek niewłaściwy.'
    steps:
      - eq: '\left(1\frac{1}{2}\right)^2 = \left(\frac{3}{2}\right)^2'
        op: 'Podnosimy do kwadratu licznik i mianownik'
        why: 'Kwadrat ułamka to ułamek razy ten sam ułamek: $\frac{3}{2} \cdot \frac{3}{2}$ – mnożymy liczniki ($3 \cdot 3 = 9$) i mianowniki ($2 \cdot 2 = 4$).'
    final: '\left(1\frac{1}{2}\right)^2 = \frac{9}{4}'
  - label: 'Nawias i iloczyn (1 pkt)'
    task: '0{,}5 \cdot \left(\frac{2}{3} + 0{,}5\right) \cdot 3'
    idea: 'Najpierw nawias, potem mnożenie. Wszystkie liczby zapisujemy jako ułamki zwykłe.'
    steps:
      - eq: '\frac{2}{3} + 0{,}5 = \frac{2}{3} + \frac{1}{2}'
        op: 'Sprowadzamy do wspólnego mianownika $6$'
        why: 'Dodawać można tylko jednakowe części. $6$ to najmniejsza wspólna wielokrotność $3$ i $2$: rozszerzamy $\frac{2}{3}$ przez $2$, a $\frac{1}{2}$ przez $3$.'
      - eq: '\frac{4}{6} + \frac{3}{6} = \frac{7}{6}'
      - text: 'Wynik nawiasu wstawiamy do iloczynu ($0{,}5 = \frac{1}{2}$):'
        eq: '\frac{1}{2} \cdot \frac{7}{6} \cdot 3'
        op: 'Skracamy $3$ z mianownikiem $6$'
        why: 'Trzy razy szósta część to połowa: $\frac{7}{6} \cdot 3 = \frac{7}{2}$ – w mianowniku zamiast $6$ zostaje $2$.'
      - eq: '\frac{1}{2} \cdot \frac{7}{2} = \frac{7}{4}'
    final: '0{,}5 \cdot \left(\frac{2}{3} + 0{,}5\right) \cdot 3 = \frac{7}{4}'
  - label: 'Odejmowanie (1 pkt)'
    task: '\frac{9}{4} - \frac{7}{4}'
    idea: 'Oba ułamki mają już mianownik $4$ – odejmujemy liczniki, a wynik skracamy.'
    steps:
      - eq: '\frac{9}{4} - \frac{7}{4} = \frac{2}{4}'
        op: 'Skracamy przez $2$'
        why: 'Licznik i mianownik dzielimy przez tę samą liczbę – wartość się nie zmienia, a ułamek jest w najprostszej postaci.'
    final: '\frac{9}{4} - \frac{7}{4} = \frac{1}{2}'
result: 'Dokładna wartość całego wyrażenia wynosi **$\frac{1}{2}$** (lub **$0{,}5$**).'
```

```reveal
title: 'Zadanie 2 (3 pkt) – zimowa doba w schronisku'
prompt: |
  W górskim schronisku o godzinie **6:00** termometr wskazywał **$-7{,}5\ ^\circ\text{C}$**. Do południa temperatura wzrosła o **$9{,}2\ ^\circ\text{C}$**, a następnie do północy spadła do **$-4{,}8\ ^\circ\text{C}$**.
  - (a) Jaka temperatura była w południe?
  - (b) O ile stopni obniżyła się temperatura między południem a północą?
  - (c) O której godzinie było chłodniej: o 6:00 czy o północy, i o ile stopni?
hint: 'W (b) i (c) obliczasz różnicę temperatur, czyli odległość na osi liczbowej: większa minus mniejsza.'
idea: 'Termometr to pionowa oś liczbowa. Wzrost temperatury to dodawanie, a różnica temperatur – odległość na osi: od wyższej temperatury odejmujemy niższą.'
parts:
  - label: '(a) Temperatura w południe (1 pkt)'
    task: '-7{,}5 + 9{,}2'
    idea: 'Do temperatury z 6:00 dodajemy wzrost. Liczby mają różne znaki: wynik ma znak liczby dalszej od zera, a liczymy go jako różnicę odległości od zera.'
    steps:
      - eq: '-7{,}5 + 9{,}2'
        op: 'Liczymy $9{,}2 - 7{,}5$'
        why: 'Na termometrze: z $-7{,}5$ do zera temperatura rośnie o $7{,}5$ stopnia, a z całego wzrostu $9{,}2$ zostaje jeszcze $9{,}2 - 7{,}5$ stopnia ponad zero.'
    final: '-7{,}5 + 9{,}2 = 1{,}7\ ^\circ\text{C}'
  - label: '(b) Spadek od południa do północy (1 pkt)'
    task: '1{,}7 - (-4{,}8)'
    idea: 'Spadek to różnica: temperatura wyższa ($1{,}7$) minus niższa ($-4{,}8$).'
    steps:
      - eq: '1{,}7 - (-4{,}8)'
        op: 'Odejmowanie liczby ujemnej zamieniamy na dodawanie'
        why: 'Temperatura spada z $1{,}7$ do zera, a potem jeszcze o $4{,}8$ poniżej zera – oba odcinki na termometrze się dodają.'
      - eq: '1{,}7 + 4{,}8 = 6{,}5'
    final: '\text{spadek o } 6{,}5\ ^\circ\text{C}'
  - label: '(c) Kiedy było chłodniej i o ile? (1 pkt)'
    task: '-4{,}8 - (-7{,}5)'
    idea: 'Chłodniej jest przy niższej temperaturze: $-7{,}5 < -4{,}8$, bo $-7{,}5$ leży na osi niżej. Różnica to wyższa minus niższa.'
    steps:
      - eq: '-4{,}8 - (-7{,}5)'
        op: 'Odejmowanie liczby ujemnej zamieniamy na dodawanie'
        why: 'Odjęcie $-7{,}5$ to dodanie liczby przeciwnej, $+7{,}5$. Potem liczby mają różne znaki: od $7{,}5$ odejmujemy $4{,}8$, a wynik jest dodatni, bo $7{,}5$ leży dalej od zera.'
      - eq: '-4{,}8 + 7{,}5 = 2{,}7'
    final: '\text{chłodniej o } 6{:}00 \text{ – o } 2{,}7\ ^\circ\text{C}'
```

```reveal
title: 'Zadanie 3 (3 pkt) – detektyw błędów i szacowanie budżetu'
prompt: |
  (a) Ktoś obliczył wyrażenie $16 : 4 \cdot 2 - \frac{2^2}{5}$ następująco: *„$4 \cdot 2 = 8$, więc $16 : 8 = 2$; dalej $\frac{2^2}{5} = \frac{4}{25} = 0{,}16$; wynik to $2 - 0{,}16 = 1{,}84$”*. Wskaż **dwa błędy** w tym rachunku i podaj poprawny wynik.
  (b) Masz **$80\ \text{zł}$** i chcesz kupić **4 książki po $19{,}60\ \text{zł}$** każda. Wykaż za pomocą **szacowania** (bez dokładnego mnożenia z przecinkiem!), czy wystarczy Ci pieniędzy.
hint: 'W (a) sprawdź kolejność dzielenia i mnożenia oraz brak nawiasu przy potędze ułamka. W (b) zaokrąglij cenę książki w górę do pełnych dziesiątek złotych.'
parts:
  - label: '(a) Błąd 1 – kolejność dzielenia i mnożenia'
    task: '16 : 4 \cdot 2'
    idea: 'Dzielenie i mnożenie są równorzędne – liczymy je **od lewej do prawej**, a nie „najpierw mnożenie”.'
    steps:
      - eq: '16 : 4 \cdot 2 = 4 \cdot 2'
        op: 'Teraz mnożenie'
        why: 'Dzielenie stoi po lewej, więc idzie pierwsze: $16 : 4 = 4$. Zaczynając od mnożenia, dzielilibyśmy przez $8$ zamiast przez $4$.'
    final: '16 : 4 \cdot 2 = 8'
  - label: '(a) Błąd 2 – potęga bez nawiasu'
    task: '\frac{2^2}{5}'
    idea: 'W zapisie $\frac{2^2}{5}$ nie ma nawiasu, więc kwadrat dotyczy **tylko licznika** – mianownik $5$ zostaje bez zmian. Błędne $\frac{4}{25}$ to wynik dla $\left(\frac{2}{5}\right)^2$.'
    steps:
      - eq: '\frac{2^2}{5} = \frac{4}{5}'
        op: 'Zamieniamy na ułamek dziesiętny'
        why: 'Rozszerzamy przez $2$: $\frac{4}{5} = \frac{8}{10}$, a dziesiąte części łatwo zapisać po przecinku.'
    final: '\frac{2^2}{5} = 0{,}8'
  - label: '(a) Poprawny wynik (łącznie 2 pkt)'
    task: '16 : 4 \cdot 2 - \frac{2^2}{5}'
    idea: 'Odejmujemy poprawne wartości obu części.'
    steps:
      - eq: '8 - 0{,}8 = 7{,}2'
        note: 'Równoważnie w postaci liczby mieszanej: $7\frac{1}{5}$.'
    final: '16 : 4 \cdot 2 - \frac{2^2}{5} = 7{,}2'
  - label: '(b) Szacowanie budżetu (1 pkt)'
    idea: 'Szacujemy „z góry”: zaokrąglamy cenę w górę do wygodnej liczby. Jeśli nawet za zawyżoną cenę wystarczy pieniędzy, to za prawdziwą – tym bardziej.'
    steps:
      - text: 'Cena jednej książki: $19{,}60\text{ zł} < 20\text{ zł}$.'
        eq: '4 \cdot 20\text{ zł} = 80\text{ zł}'
        note: 'Każda książka kosztuje mniej niż $20\text{ zł}$, więc cztery książki kosztują **mniej niż $80\text{ zł}$**.'
    final: '4 \cdot 19{,}60\text{ zł} < 80\text{ zł}'
result: 'W (a) są dwa błędy: zła kolejność w $16 : 4 \cdot 2$ i podniesienie do kwadratu także mianownika, choć nie było nawiasu; poprawny wynik to **$7{,}2$**. W (b) kwoty **$80\text{ zł}$ na pewno wystarczy** i zostanie jeszcze reszta.'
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
