---
title: 'Sprawdzian: równania pierwszego stopnia'
requirements: ["kl7-8.VI.1", "kl7-8.VI.2", "kl7-8.VI.3", "kl7-8.VI.4"]
minutes: 45
status: szkic
goals:
  - 'samodzielnie sprawdzisz opanowanie sprawdzania i rozwiązywania równań pierwszego stopnia oraz równań do nich sprowadzalnych,'
  - 'rozwiążesz przekrojowe zadania tekstowe z jedną oraz z dwiema niewiadomymi,'
  - 'zidentyfikujesz ewentualne braki i wrócisz dokładnie do tej lekcji, którą warto powtórzyć.'
keywords: [sprawdzian, równania, zadania tekstowe, metoda równoważna, metoda podstawiania, ocena postępów]
---

## Zanim zaczniesz sprawdzian

```callout
kind: wskazowka
title: 'Jak pracować ze sprawdzianem?'
text: |-
  Przygotuj kartkę w kratkę i długopis. Zarezerwuj sobie **45 minut** spokojnej pracy bez podglądania notatek.
  - **Część 1** to 9 zadań zamkniętych sprawdzających najważniejsze pojęcia i szybkie rachunki.
  - **Część 2** to 4 zadania otwarte – zapisz pełne rozwiązania na kartce, a dopiero potem odsłoń wzorcową odpowiedź i porównaj każdy krok!
```

## Część 1 – zadania zamknięte

```quiz
title: 'Sprawdzian: równania pierwszego stopnia (zadania 1–9)'
questions:
  - question: 'Zadanie 1. Która z poniższych liczb całkowitych spełnia równanie $x^2 + 3x - 10 = 0$?'
    options:
      - text: '$-5$'
        correct: true
      - text: '$5$'
        feedback: 'Dla $x = 5$: $25 + 15 - 10 = 30 \neq 0$.'
      - text: '$-2$'
        feedback: 'Dla $x = -2$ mamy $(-2)^2 = 4$ oraz $3 \cdot (-2) = -6$, więc $4 - 6 - 10 = -12 \neq 0$.'
      - text: '$3$'
    explanation: |
      Podstawiamy $x = -5$ w nawiasie do lewej strony równania:

      $$
      L = (-5)^2 + 3 \cdot (-5) - 10
      $$

      $$
      L = 25 - 15 - 10 = 0
      $$

      Ponieważ $P = 0$, zachodzi $L = P$ (drugim rozwiązaniem jest $x = 2$).
  - question: 'Zadanie 2. Liczba $x = -2$ jest rozwiązaniem równania trzeciego stopnia:'
    options:
      - text: '$x^3 - 3x = -2$'
        correct: true
      - text: '$x^3 + 3x = -2$'
        feedback: 'Dla $x = -2$: $(-2)^3 = -8$ i $3 \cdot (-2) = -6$, więc $-8 - 6 = -14 \neq -2$.'
      - text: '$x^3 = 8$'
        feedback: '$(-2)^3 = -8$, a nie $8$.'
      - text: '$x^3 + 4 = -2$'
    explanation: |
      Podstawiamy $x = -2$ do lewej strony równania $x^3 - 3x = -2$:

      $$
      L = (-2)^3 - 3 \cdot (-2)
      $$

      $$
      L = -8 + 6 = -2
      $$

      Prawa strona wynosi $P = -2$, więc $L = P$.
  - question: 'Zadanie 3. Sprawdź, czy liczba $x = \frac{3}{4}$ jest rozwiązaniem równania $8x - 5 = 4x - 2$.'
    options:
      - text: 'Tak, ponieważ $L = 1$ oraz $P = 1$.'
        correct: true
      - text: 'Nie, ponieważ $L = 1$, a $P = 5$.'
        feedback: 'Sprawdź prawą stronę: $4 \cdot \frac{3}{4} - 2 = 3 - 2 = 1$.'
      - text: 'Nie, ponieważ $L = -1$, a $P = 1$.'
      - text: 'Tak, ponieważ $L = 3$ oraz $P = 3$.'
    explanation: |
      Obliczamy osobno lewą i prawą stronę dla $x = \frac{3}{4}$:

      $$
      L = 8 \cdot \frac{3}{4} - 5 = 6 - 5
      $$

      $$
      L = 1
      $$

      $$
      P = 4 \cdot \frac{3}{4} - 2 = 3 - 2
      $$

      $$
      P = 1
      $$

      Mamy $L = P = 1$, więc liczba $\frac{3}{4}$ spełnia równanie.
  - question: 'Zadanie 4. Rozwiązaniem równania $7 - 3(x + 2) = 2x - 9$ jest:'
    options:
      - text: '$x = 2$'
        correct: true
      - text: '$x = 4$'
        feedback: 'Uważaj na minus przed nawiasem: $-3(x + 2) = -3x - 6$.'
      - text: '$x = -2$'
      - text: '$x = 0$'
    explanation: |
      Opuszczamy nawias po lewej stronie:

      $$
      7 - 3x - 6 = 2x - 9
      $$

      Redukujemy wyrazy podobne:

      $$
      1 - 3x = 2x - 9
      $$

      Dodajemy $3x$ oraz $9$ do obu stron, a potem dzielimy przez $5$:

      $$
      10 = 5x
      $$

      $$
      x = 2
      $$
  - question: 'Zadanie 5. Rozwiązaniem równania $\frac{x - 2}{5} = \frac{x + 4}{8}$ jest:'
    options:
      - text: '$x = 12$'
        correct: true
      - text: '$x = 4$'
        feedback: 'Sprawdź $x = 4$: $L = \frac{2}{5}$, $P = \frac{8}{8} = 1$.'
      - text: '$x = -12$'
      - text: '$x = 6$'
    explanation: |
      Mnożymy obie strony przez $\text{NWW}(5, 8) = 40$ (czyli „na krzyż”):

      $$
      8(x - 2) = 5(x + 4)
      $$

      Opuszczamy nawiasy:

      $$
      8x - 16 = 5x + 20
      $$

      Odejmujemy $5x$, dodajemy $16$ i dzielimy przez $3$:

      $$
      3x = 36
      $$

      $$
      x = 12
      $$
  - question: 'Zadanie 6. Ile rozwiązań ma równanie $4(x - 1) - 2x = 2(x + 3)$?'
    options:
      - text: 'Brak rozwiązań (równanie sprzeczne).'
        correct: true
      - text: 'Nieskończenie wiele rozwiązań (równanie tożsamościowe).'
        feedback: 'Po uproszczeniu zostaje $-4 = 6$, a to zdanie fałszywe!'
      - text: 'Dokładnie jedno: $x = 5$.'
      - text: 'Dokładnie jedno: $x = 0$.'
    explanation: |
      Opuszczamy nawiasy po obu stronach:

      $$
      4x - 4 - 2x = 2x + 6
      $$

      Redukujemy wyrazy podobne po lewej stronie:

      $$
      2x - 4 = 2x + 6
      $$

      Odejmujemy $2x$ od obu stron:

      $$
      -4 = 6
      $$

      Otrzymaliśmy zdanie fałszywe (sprzeczność), więc równanie nie ma rozwiązań.
  - question: 'Zadanie 7. Jakie jest rozwiązanie równania $(x + 2)(x + 3) = x^2 + 21$?'
    options:
      - text: '$x = 3$'
        correct: true
      - text: '$x = 5$'
        feedback: 'Dla $x = 5$: $L = 7 \cdot 8 = 56$, a $P = 25 + 21 = 46$.'
      - text: '$x = 15$'
      - text: '$x = 4$'
    explanation: |
      Wymnażamy nawiasy po lewej stronie:

      $$
      x^2 + 5x + 6 = x^2 + 21
      $$

      Odejmujemy $x^2$ oraz $6$ od obu stron:

      $$
      5x = 15
      $$

      Dzielimy obie strony przez $5$:

      $$
      x = 3
      $$
  - question: 'Zadanie 8. Po podwyżce o $25\%$ bilet miesięczny kosztuje $150\ \text{zł}$. Ile kosztował przed podwyżką?'
    options:
      - text: '$120\ \text{zł}$'
        correct: true
      - text: '$112{,}50\ \text{zł}$'
        feedback: 'Uwaga! $25\%$ liczono ze starej ceny, a nie z nowej $150\ \text{zł}$! Równanie to $1{,}25x = 150$.'
      - text: '$125\ \text{zł}$'
      - text: '$130\ \text{zł}$'
    explanation: |
      Cena po podwyżce stanowi $125\%$ starej ceny $x$:

      $$
      1{,}25x = 150
      $$

      Dzielimy obie strony przez $1{,}25$:

      $$
      x = 150 : 1{,}25 = 120\ \text{zł}
      $$
  - question: 'Zadanie 9. Dwie liczby spełniają warunki $x + y = 35$ oraz $y = 4x - 5$. Większa z tych liczb wynosi:'
    options:
      - text: '$27$'
        correct: true
      - text: '$8$'
        feedback: '$8$ to mniejsza z tych dwóch liczb ($x = 8$). Pytanie dotyczy większej liczby $y$!'
      - text: '$28$'
      - text: '$25$'
    explanation: |
      Podstawiamy $y = 4x - 5$ do równania $x + y = 35$:

      $$
      x + 4x - 5 = 35
      $$

      Dodajemy wyrazy z $x$ i dodajemy $5$ do obu stron:

      $$
      5x = 40
      $$

      $$
      x = 8
      $$

      Wyznaczamy większą liczbę $y$:

      $$
      y = 4 \cdot 8 - 5 = 27
      $$
```

## Część 2 – zadania otwarte

```reveal
title: 'Zadanie 10 (3 pkt) – równanie z ułamkami'
prompt: 'Rozwiąż równanie $\frac{x + 5}{6} - \frac{x - 1}{4} = \frac{1}{2}$ i wykonaj sprawdzenie.'
hint: 'Pomnóż obie strony równania przez $\text{NWW}(6, 4, 2) = 12$.'
idea: 'Równanie jest jak waga: to samo działanie wykonane po obu stronach nie psuje równowagi. Mnożymy obie strony przez $12$ – najmniejszą liczbę, która dzieli się przez $6$, $4$ i $2$ – i ułamki znikają. Dalej zwykłe kroki: nawiasy, porządki, samo $x$.'
steps:
  - eq: '\frac{x + 5}{6} - \frac{x - 1}{4} = \frac{1}{2}'
    op: 'Mnożymy obie strony przez $12$'
    why: 'Mnożymy każdy wyraz: $12 \cdot \frac{x + 5}{6} = 2(x + 5)$, bo $12 : 6 = 2$; $12 \cdot \frac{x - 1}{4} = 3(x - 1)$; $12 \cdot \frac{1}{2} = 6$. Liczniki bierzemy w nawiasy – mnożymy cały licznik, a nie tylko $x$.'
  - eq: '2(x + 5) - 3(x - 1) = 6'
    op: 'Opuszczamy nawiasy'
    why: 'Liczbę przed nawiasem mnożymy przez każdy wyraz w środku. W drugim nawiasie mnożymy przez $-3$: $(-3) \cdot x = -3x$ oraz $(-3) \cdot (-1) = +3$ – minus razy minus daje plus.'
  - eq: '2x + 10 - 3x + 3 = 6'
    op: 'Redukujemy wyrazy podobne po lewej stronie'
    why: 'Łączyć wolno tylko wyrazy tego samego rodzaju: iksy z iksami ($2x - 3x = -x$) i liczby z liczbami ($10 + 3 = 13$).'
  - eq: '-x + 13 = 6'
    op: 'Odejmujemy $13$ od obu stron'
    why: 'Zdejmujemy po $13$ z obu szalek – równowaga zostaje, a po lewej zostaje sam wyraz z $x$.'
  - eq: '-x = -7'
    op: 'Mnożymy obie strony przez $-1$'
    why: '$-x$ to liczba przeciwna do $x$. Skoro liczbą przeciwną do $x$ jest $-7$, to $x = 7$ – mnożenie obu stron przez $-1$ zmienia oba znaki naraz.'
  - eq: 'x = 7'
    op: 'Sprawdzamy: wstawiamy $7$ do lewej strony'
    why: 'Przy tylu minusach łatwo o pomyłkę w znaku. Jeśli lewa strona da $\frac{1}{2}$, czyli prawą stronę, rozwiązanie jest dobre.'
  - label: 'Sprawdzenie'
    eq: 'L = \frac{7 + 5}{6} - \frac{7 - 1}{4} = \frac{12}{6} - \frac{6}{4}'
  - eq: 'L = 2 - 1{,}5 = 0{,}5'
    note: 'Ponieważ $0{,}5 = \frac{1}{2} = P$, mamy **$L = P$**.'
final: 'x = 7'
```

```reveal
title: 'Zadanie 11 (3 pkt) – zadanie z roztworem'
prompt: 'W dzbanku znajduje się $400\ \text{g}$ roztworu soli o stężeniu $5\%$. Ile gramów czystej wody trzeba odparować z tego roztworu, aby stężenie soli wzrosło do $8\%$?'
hint: 'Masa soli się nie zmienia ($5\% \cdot 400\ \text{g} = 20\ \text{g}$), a masa całego roztworu maleje do $(400 - x)\ \text{g}$.'
idea: 'Stężenie $5\%$ znaczy, że sól to $5\%$ masy całego roztworu. Przy odparowaniu ucieka tylko woda: soli jest tyle samo, a roztworu mniej. Liczymy masę soli i układamy równanie – ta sama sól ma stanowić $8\%$ mniejszego roztworu.'
steps:
  - eq: '0{,}05 \cdot 400\ \text{g} = 20\ \text{g}'
    op: 'Układamy równanie: $x$ – masa odparowanej wody w gramach'
    why: 'Po odparowaniu $x$ gramów wody roztwór waży $400 - x$ gramów. Sól – nadal $20\ \text{g}$ – ma stanowić $8\%$ tej masy, czyli $0{,}08 \cdot (400 - x)$.'
  - eq: '0{,}08(400 - x) = 20'
    op: 'Opuszczamy nawias'
    why: 'Mnożymy $0{,}08$ przez każdy wyraz w nawiasie: $0{,}08 \cdot 400 = 32$ oraz $0{,}08 \cdot x = 0{,}08x$ – z minusem, bo w nawiasie jest odejmowanie.'
  - eq: '32 - 0{,}08x = 20'
    op: 'Odejmujemy $32$ od obu stron'
    why: 'Jak na wadze: zabieramy to samo z obu stron, żeby po lewej został sam wyraz z $x$.'
  - eq: '-0{,}08x = -12'
    op: 'Dzielimy obie strony przez $-0{,}08$'
    why: 'Liczba ujemna podzielona przez ujemną daje dodatnią. Przez ułamek dziesiętny dzielimy, przesuwając przecinek o dwa miejsca w prawo w obu liczbach – obie rosną $100$ razy, więc iloraz się nie zmienia: $12 : 0{,}08 = 1200 : 8$.'
  - eq: 'x = \frac{1200}{8} = 150'
    op: 'Sprawdzamy stężenie po odparowaniu'
    why: 'Zostaje $400 - 150 = 250\ \text{g}$ roztworu, a w nim nadal $20\ \text{g}$ soli.'
  - label: 'Sprawdzenie'
    eq: '\frac{20}{250} = \frac{8}{100}'
    note: 'Czyli dokładnie **$8\%$** – zgadza się.'
final: 'x = 150\ \text{g}'
result: 'Trzeba odparować **$150\ \text{g}$** czystej wody.'
```

```reveal
title: 'Zadanie 12 (3 pkt) – wiek babci i wnuczki'
prompt: 'Babcia jest teraz $5$ razy starsza od swojej wnuczki Mai. Za $6$ lat babcia będzie już tylko $4$ razy starsza od Mai. Ile lat ma obecnie Maja, a ile babcia?'
hint: 'Zrób tabelkę: teraz Maja ma $x$, babcia $5x$; za $6$ lat odpowiednio $x + 6$ oraz $5x + 6$.'
idea: 'Oznaczamy obecny wiek Mai przez $x$ – babcia ma wtedy $5x$. Za $6$ lat **każda** z nich będzie starsza o $6$ lat: Maja $x + 6$, babcia $5x + 6$. Wtedy wiek babci ma być $4$ razy większy od wieku Mai – stąd równanie.'
steps:
  - eq: '5x + 6 = 4(x + 6)'
    op: 'Opuszczamy nawias'
    why: '$4(x + 6)$ to cztery razy cały wiek Mai za $6$ lat, więc mnożymy przez $4$ oba składniki: $4 \cdot x + 4 \cdot 6$. Częsty błąd to $4x + 6$ – pomnożenie samego $x$.'
  - eq: '5x + 6 = 4x + 24'
    op: 'Odejmujemy $4x$ od obu stron'
    why: 'Zabieramy z obu szalek po $4x$ – równowaga zostaje, a iksy są już tylko po lewej.'
  - eq: 'x + 6 = 24'
    op: 'Odejmujemy $6$ od obu stron'
    why: 'Ten sam ruch na wadze: zabieramy po $6$ z obu stron i zostaje samo $x$ – obecny wiek Mai.'
  - eq: 'x = 18'
    op: 'Wiek babci to $5x$'
    why: 'Babcia jest teraz $5$ razy starsza od Mai, więc jej wiek to $5 \cdot 18$.'
  - eq: '5 \cdot 18 = 90'
    note: 'Sprawdzenie: różnica wieku to $72$ lata; za $6$ lat Maja będzie miała $24$ lata, a babcia $96$ lat – i rzeczywiście $4 \cdot 24 = 96$.'
final: '\text{Maja } 18 \text{ lat, babcia } 90 \text{ lat}'
result: 'Maja ma teraz **$18$ lat**, a babcia **$90$ lat**.'
```

```reveal
title: 'Zadanie 13 (4 pkt) – dwa równania w praktyce'
prompt: 'Na szkolnym kiermaszu sprzedano $30$ paczek ciastek: małe paczki po $8\ \text{zł}$ i duże paczki po $14\ \text{zł}$. Łącznie zebrano $312\ \text{zł}$. Ile sprzedano małych, a ile dużych paczek? Zapisz dwa równania i rozwiąż je metodą podstawiania.'
hint: 'Oznacz liczbę małych paczek przez $x$, a dużych przez $y$: $x + y = 30$ oraz $8x + 14y = 312$.'
idea: 'Oznaczamy: $x$ – liczba małych paczek, $y$ – liczba dużych. Jedno równanie liczy paczki ($x + y = 30$), drugie złotówki: $x$ paczek po $8\ \text{zł}$ i $y$ paczek po $14\ \text{zł}$ to $312\ \text{zł}$. Metoda podstawiania: z prostszego równania wyrażamy $x$ przez $y$ i wstawiamy do drugiego – zostaje równanie z jedną niewiadomą.'
steps:
  - eq: 'x + y = 30, \quad 8x + 14y = 312'
    op: 'Wyznaczamy $x$: odejmujemy $y$ od obu stron pierwszego równania'
    why: 'W pierwszym równaniu przy $x$ nie stoi żadna liczba, więc wystarczy jedno odejmowanie. Zapis $x = 30 - y$ mówi: małych paczek jest tyle, ile zostaje z $30$ po odliczeniu dużych.'
  - eq: 'x = 30 - y'
    op: 'Wstawiamy $30 - y$ w miejsce $x$ w drugim równaniu'
    why: '$x$ i $30 - y$ to ta sama liczba, więc wolno jedno zastąpić drugim. $30 - y$ bierzemy w nawias, bo przez $8$ mnożymy całą tę liczbę. Zostaje jedna niewiadoma – $y$.'
  - eq: '8(30 - y) + 14y = 312'
    op: 'Opuszczamy nawias'
    why: 'Mnożymy $8$ przez każdy wyraz w nawiasie: $8 \cdot 30 = 240$ oraz $8 \cdot y = 8y$ – z minusem, bo w nawiasie jest odejmowanie.'
  - eq: '240 - 8y + 14y = 312'
    op: 'Redukujemy wyrazy z $y$'
    why: 'Zabieramy $8$ igreków i dokładamy $14$ – zostaje $6y$.'
  - eq: '240 + 6y = 312'
    op: 'Odejmujemy $240$ od obu stron'
    why: 'Zabieramy po $240$ z obu stron – po lewej zostaje sam wyraz z $y$.'
  - eq: '6y = 72'
    op: 'Dzielimy obie strony przez $6$'
    why: 'Sześć dużych paczek „po $y$” to $72$, więc jedno $y$ jest sześć razy mniejsze.'
  - eq: 'y = 12'
    op: 'Wracamy do $x = 30 - y$'
    why: 'Znamy już $y$, a wzór $x = 30 - y$ od razu daje liczbę małych paczek.'
  - eq: 'x = 30 - 12 = 18'
    note: 'Sprawdzenie: $18 + 12 = 30$ paczek oraz $18 \cdot 8 + 12 \cdot 14 = 144 + 168 = 312$ złotych.'
final: 'x = 18, \quad y = 12'
result: 'Sprzedano **$18$ małych** i **$12$ dużych** paczek ciastek.'
```

## Podsumowanie i samoocena

Policz punkty: w części 1 po $1$ punkcie za pytanie (maks. $9$ pkt), w części 2 maksymalnie $13$ pkt – łącznie **$22$ punkty**.

- **19–22 pkt:** Świetny wynik! Równania pierwszego stopnia i zadania tekstowe są w pełni opanowane.
- **14–18 pkt:** Bardzo dobra baza – przejrzyj dokładnie tylko te zadania, w których wkradł się drobny błąd znakowy lub rachunkowy.
- **Poniżej 14 pkt:** Wróć do konkretnej lekcji odpowiadającej błędom (np. sprawdzanie $L = P$, mnożenie przez NWW lub metoda podstawiania) i przerób jeszcze raz zadania z podpowiedzią.
