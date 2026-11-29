---
title: "Dwa rzuty i losowanie kul: tabelka możliwości w akcji"
requirements: ["kl7-8.4.6", "kl7-8.1.11"]
minutes: 45
status: szkic
goals:
  - 'zapiszesz wszystkie wyniki dwukrotnego rzutu monetą i kostką w czytelnej tabelce możliwości i obliczysz prawdopodobieństwa różnych sum i iloczynów,'
  - 'zrozumiesz, dlaczego kolejność wyników w parze (np. (1, 6) i (6, 1)) ma kluczowe znaczenie przy liczeniu szans,'
  - 'odróżnisz losowanie dwóch kul ze zwracaniem od losowania bez zwracania i obliczysz prawdopodobieństwo obu wariantów za pomocą tabelki i reguły mnożenia.'
keywords: [dwukrotny rzut kostką, dwukrotny rzut monetą, tabelka możliwości, losowanie ze zwracaniem, losowanie bez zwracania, zdarzenie dopełniające]
---

## Dlaczego w grach planszowych siódemka wypada cały czas, a dwójka niemal nigdy?

Jeśli zdarzyło się grać w planszówki z dwiema kostkami (choćby w popularne gry handlowe czy ekonomiczne), na pewno widać jedną uderzającą rzecz: **suma 7 oczek** pojawia się co chwilę, natomiast na **sumę 2** (dwie jedynki) albo **sumę 12** (dwie szóstki) można czekać całymi kolejkami!

Przecież na każdej kostce jedynka, trójka i szóstka mają dokładnie takie same szanse. Skąd więc bierze się ta ogromna przewaga siódemki?

Odpowiedź kryje się w połączeniu dwóch narzędzi z poprzednich lekcji: **reguły mnożenia** i **tabelki par**. Zamiast zgadywać, policzymy wszystkie pary wyników krok po kroku!

## Dwukrotny rzut monetą: cztery wyniki, nie trzy!

Zacznijmy od najprostszego dwuetapowego doświadczenia: rzucamy **dwa razy** symetryczną monetą (albo naraz monetą złotówkową i dwuzłotową).

W pierwszym rzucie są $2$ możliwości ($O$ lub $R$), w drugim też $2$ możliwości. Z reguły mnożenia mamy $2 \cdot 2 = 4$ **równie prawdopodobne** pary wyników:

| 1. rzut \ 2. rzut | O (orzeł) | R (reszka) |
|---|---|---|
| **O (orzeł)** | $(O, O)$ | $(O, R)$ |
| **R (reszka)** | $(R, O)$ | $(R, R)$ |

Sprawdźmy prawdopodobieństwo najważniejszych zdarzeń:
- **Dwa orły:** tylko para $(O, O)$ → $P = \frac{1}{4} = 25\%$.
- **Jeden orzeł i jedna reszka (w dowolnej kolejności):** aż **dwie** pary – $(O, R)$ oraz $(R, O)$ → $P = \frac{2}{4} = \frac{1}{2} = 50\%$.
- **Co najmniej jeden orzeł:** trzy pary – $(O, O)$, $(O, R)$, $(R, O)$ → $P = \frac{3}{4} = 75\%$ (albo szybciej ze zdarzenia dopełniającego: $1 - P(\text{dwie reszki}) = 1 - \frac{1}{4} = \frac{3}{4}$!).

```callout
kind: uwaga
title: Słynna pułapka trzech możliwości
text: 'Ktoś mógłby powiedzieć: „W dwóch rzutach monetą mogą wypaść: dwa orły, dwie reszki albo orzeł i reszka – są trzy opcje, więc każda ma szansę $\frac{1}{3}$”. To **błąd**! Te trzy opcje nie są równie prawdopodobne. Zdarzenie „orzeł i reszka” może zajść na **dwa sposoby** – $(O, R)$ oraz $(R, O)$ – więc jest dwa razy bardziej prawdopodobne niż dwa orły!'
```

## Dwukrotny rzut kostką: pełna tabelka 6 × 6

Rzucamy dwa razy symetryczną sześcienną kostką (lub dwiema rozróżnialnymi kostkami – np. czerwoną i niebieską). Z reguły mnożenia otrzymujemy $6 \cdot 6 = 36$ równie prawdopodobnych par wyników $(a, b)$.

Wpiszmy do tabelki $6 \times 6$ **sumy oczek** $a + b$. Zwróć uwagę na ukośne pasy (przekątne), w których powtarzają się takie same liczby!

| 1. kostka \ 2. kostka | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| **1** | 2 | 3 | 4 | 5 | 6 | **7** |
| **2** | 3 | 4 | 5 | 6 | **7** | 8 |
| **3** | 4 | 5 | 6 | **7** | 8 | 9 |
| **4** | 5 | 6 | **7** | 8 | 9 | 10 |
| **5** | 6 | **7** | 8 | 9 | 10 | 11 |
| **6** | **7** | 8 | 9 | 10 | 11 | 12 |

Wszystko staje się krystalicznie jasne jak na dłoni!

- **Suma równa 7** leży na najdłuższej przekątnej – tworzą ją pary $(1,6)$, $(2,5)$, $(3,4)$, $(4,3)$, $(5,2)$, $(6,1)$. To aż **6 wyników z 36**:
  $$P(\text{suma } 7) = \frac{6}{36} = \frac{1}{6}$$
- **Suma równa 2** to wyłącznie róg tabelki $(1, 1)$ – tylko **1 wynik z 36**:
  $$P(\text{suma } 2) = \frac{1}{36}$$
  Siódemka jest aż **sześć razy bardziej prawdopodobna** niż dwójka!
- **Suma większa od 9** (czyli $10$, $11$ lub $12$): w prawym dolnym rogu tabelki widzimy trzy dziesiątki, dwie jedenastki i jedną dwunastkę – razem $3 + 2 + 1 = 6$ pól:
  $$P(\text{suma} > 9) = \frac{6}{36} = \frac{1}{6}$$
- **Dublet (ta sama liczba oczek na obu kostkach):** główna przekątna $(1,1), (2,2), (3,3), (4,4), (5,5), (6,6)$ → $6$ wyników:
  $$P(\text{dublet}) = \frac{6}{36} = \frac{1}{6}$$

### Obie parzyste a iloczyn parzysty – potęga reguły mnożenia i dopełnienia

Nie zawsze musisz zliczać pola w tabelce palcem! Czasem **reguła mnożenia** liczy za Ciebie w dwie sekundy:

1. **Na obu kostkach wypadnie liczba parzysta:**
   - na 1. kostce: $\{2, 4, 6\}$ → $3$ możliwości,
   - na 2. kostce: $\{2, 4, 6\}$ → $3$ możliwości,
   - sprzyjających par: $3 \cdot 3 = 9$, więc:
   $$P(\text{obie parzyste}) = \frac{9}{36} = \frac{1}{4} = 25\%$$

2. **Iloczyn oczek jest liczbą parzystą:**
   Zamiast liczyć trzy przypadki (parzysta $\cdot$ parzysta, parzysta $\cdot$ nieparzysta, nieparzysta $\cdot$ parzysta), użyj **zdarzenia dopełniającego**! Kiedy iloczyn dwóch liczb naturalnych jest **nieparzysty**? Wyłącznie wtedy, gdy **obie** liczby są nieparzyste!
   - obie nieparzyste ($\{1, 3, 5\}$ i $\{1, 3, 5\}$): $3 \cdot 3 = 9$ par, czyli $P(\text{iloczyn nieparzysty}) = \frac{9}{36} = \frac{1}{4}$.
   - zatem:
   $$P(\text{iloczyn parzysty}) = 1 - \frac{1}{4} = \frac{3}{4} = 75\%$$

```callout
kind: wskazowka
title: Kiedy na kostkach użyć zdarzenia dopełniającego?
text: 'Zawsze wtedy, gdy słyszysz słowa **„co najmniej jedna”**, **„różne wyniki”** albo **„iloczyn parzysty”**! Policz liczbę wyników przeciwnych (np. brak szóstki, takie same wyniki, obie nieparzyste) za pomocą reguły mnożenia i odejmij prawdopodobieństwo od $1$.'
```

## Losowanie dwóch kul: ze zwracaniem kontra bez zwracania

W nieprzezroczystym worku znajduje się **5 kul**: **3 czerwone** ($C_1, C_2, C_3$) oraz **2 niebieskie** ($N_1, N_2$). Losujemy kolejno **dwie kule**.

To, czy pierwszą wylosowaną kulę wrzucimy z powrotem do worka przed drugim losowaniem, całkowicie zmienia sytuację! Ponumerujmy kule i spójrzmy na oba warianty w tabelce i za pomocą reguły mnożenia.

### Wariant 1: Losowanie ZE ZWRACANIEM
Wyjmujemy pierwszą kulę ($5$ możliwości), zapisujemy jej kolor, **wrzucamy ją z powrotem** i wyjmujemy drugą kulę (znowu $5$ możliwości).
Wszystkich równie prawdopodobnych par jest $5 \cdot 5 = 25$. Możliwy jest nawet wynik $(C_1, C_1)$ – ta sama kula dwa razy.

- **Dwie czerwone:** $3 \cdot 3 = 9$ par → $P = \frac{9}{25} = 0{,}36 = 36\%$.
- **Dwie niebieskie:** $2 \cdot 2 = 4$ pary → $P = \frac{4}{25} = 0{,}16 = 16\%$.
- **Kule różnych kolorów** (czerwona i potem niebieska **albo** niebieska i potem czerwona): $3 \cdot 2 + 2 \cdot 3 = 6 + 6 = 12$ par → $P = \frac{12}{25} = 0{,}48 = 48\%$.

*(Kontrola: $36\% + 16\% + 48\% = 100\%$!)*

### Wariant 2: Losowanie BEZ ZWRACANIA
Wyjmujemy pierwszą kulę ($5$ możliwości), **odkładamy ją na stół** i wyjmujemy drugą spośród **$4$ pozostałych** kul.
Wszystkich równie prawdopodobnych par jest teraz $5 \cdot 4 = 20$. W tabelce $5 \times 5$ **wykreślamy całą przekątną** $(C_1, C_1), \dots, (N_2, N_2)$, bo nie da się wylosować tej samej kuli dwa razy!

- **Dwie czerwone:** pierwsza czerwona na $3$ sposoby, druga czerwona spośród $2$ pozostałych czerwonych → $3 \cdot 2 = 6$ par → $P = \frac{6}{20} = \frac{3}{10} = 30\%$.
- **Dwie niebieskie:** pierwsza niebieska na $2$ sposoby, druga niebieska na $1$ sposób → $2 \cdot 1 = 2$ pary → $P = \frac{2}{20} = \frac{1}{10} = 10\%$.
- **Kule różnych kolorów:** czerwona potem niebieska ($3 \cdot 2 = 6$) **albo** niebieska potem czerwona ($2 \cdot 3 = 6$) → $12$ par → $P = \frac{12}{20} = \frac{3}{5} = 60\%$.

*(Kontrola: $30\% + 10\% + 60\% = 100\%$!)*

Zobacz bezpośrednie porównanie obu wariantów dla 3 kul czerwonych i 2 niebieskich:

| Zdarzenie | Ze zwracaniem (25 par) | Bez zwracania (20 par) | Co się zmieniło? |
|---|---|---|---|
| Dwie czerwone | $\frac{9}{25} = 36\%$ | $\frac{6}{20} = 30\%$ | Szansa **spadła** – po wyjęciu 1. czerwonej zostało ich mniej |
| Dwie niebieskie | $\frac{4}{25} = 16\%$ | $\frac{2}{20} = 10\%$ | Szansa **spadła** – druga niebieska jest trudniejsza do trafienia |
| Różne kolory | $\frac{12}{25} = 48\%$ | $\frac{12}{20} = 60\%$ | Szansa **wzrosła** aż o 12 punktów procentowych! |

```callout
kind: zapamietaj
title: Złota reguła losowania bez zwracania
text: 'W losowaniu **ze zwracaniem** mnożysz przez liczbę wszystkich kul w obu krokach ($n \cdot n$). W losowaniu **bez zwracania** w drugim kroku jest o jedną kulę mniej ($n \cdot (n - 1)$), a przy losowaniu dwóch kul **tego samego koloru** liczba kul tego koloru też spada o $1$ (np. $3 \cdot 2$). Natomiast przy **różnych kolorach** pamiętaj o obu kolejnościach: `(kolor 1, kolor 2)` oraz `(kolor 2, kolor 1)`!'
```

```steps
title: Jak bezbłędnie rozwiązać zadanie o doświadczeniu dwuetapowym
steps:
  - icon: '🔢'
    title: 'Policz wszystkie pary (mianownik n)'
    text: 'Użyj reguły mnożenia: dla dwóch monet $2 \cdot 2 = 4$, dla dwóch kostek $6 \cdot 6 = 36$, dla dwóch kul ze zwracaniem $k \cdot k$, a bez zwracania $k \cdot (k - 1)$.'
  - icon: '🗺️'
    title: 'Zdecyduj: tabelka, reguła mnożenia czy dopełnienie?'
    text: 'Dla sum oczek na kostkach najlepiej działa tabelka $6 \times 6$. Dla iloczynów i kolorów kul błyskawicznie działa reguła mnożenia lub dopełnienie $1 - P(A^\prime)$.'
  - icon: '👀'
    title: 'Sprawdź kolejność wyników w parze'
    text: 'Pamiętaj, że $(2, 5)$ i $(5, 2)$ to dwa osobne wyniki! Jeśli nie zaznaczono, który wynik ma być pierwszy, zlicz oba ustawienia.'
  - icon: '✂️'
    title: 'Skróć ułamek i sprawdź przedział'
    text: 'Skróć ułamek $\frac{m}{n}$ do postaci nieskracalnej i upewnij się, że wynik mieści się między $0$ a $1$.'
done: 'Zadania z dwoma rzutami i dwoma kulami masz już rozpracowane!'
```

## Poćwicz z tabelką i kulami

```match
title: 'Dwukrotny rzut kostką – dopasuj zdarzenie do prawdopodobieństwa'
pairs:
  - { left: 'Suma oczek wynosi $7$', right: '$\frac{1}{6}$' }
  - { left: 'Suma oczek wynosi $12$', right: '$\frac{1}{36}$' }
  - { left: 'Obie liczby oczek są parzyste', right: '$\frac{1}{4}$' }
  - { left: 'Iloczyn oczek jest liczbą parzystą', right: '$\frac{3}{4}$' }
  - { left: 'Suma oczek wynosi $10$', right: '$\frac{1}{12}$' }
```

```reveal
title: Zadanie 1 – pierwsza kostka większa niż druga
prompt: 'Rzucamy dwa razy symetryczną sześcienną kostką. Jakie jest prawdopodobieństwo, że w **pierwszym** rzucie wypadnie **więcej** oczek niż w drugim?'
hint: 'Spośród 36 par dokładnie 6 to dublety (tyle samo oczek na obu kostkach). Pozostałe 30 par dzieli się idealnie na pół przez symetrię!'
answer: |
  Wszystkich par jest $36$. Zdarzają się trzy rozłączne sytuacje:
  - $a = b$ (dublety): $6$ par – $(1,1), (2,2), (3,3), (4,4), (5,5), (6,6)$.
  - Zostaje $36 - 6 = 30$ par, w których wyniki są różne. Ponieważ obie kostki są jednakowe, w dokładnie połowie z nich pierwszy wynik jest większy ($a > b$), a w połowie mniejszy ($a < b$).
  - Zatem zdarzeniu $a > b$ sprzyja $30 : 2 = 15$ par.

  *(Wypisanie dla pewności: dla $a=2$: $1$ para; dla $a=3$: $2$; dla $a=4$: $3$; dla $a=5$: $4$; dla $a=6$: $5$. Razem: $1 + 2 + 3 + 4 + 5 = 15$.)*

  Ostatecznie: $P(a > b) = \frac{15}{36} = \frac{5}{12}$.
```

```reveal
title: Zadanie 2 – 4 białe i 2 czarne kule bez zwracania
prompt: 'W pudełku leżą **4 kule białe** i **2 kule czarne**. Losujemy kolejno dwie kule **bez zwracania**. Oblicz prawdopodobieństwo, że wylosujemy: (a) dwie kule białe, (b) co najmniej jedną kulę czarną.'
hint: 'Wszystkich kul jest 6, więc bez zwracania mamy $6 \cdot 5 = 30$ par. W podpunkcie (b) zauważ, że „co najmniej jedna czarna” to dokładne dopełnienie zdarzenia „obie białe”!'
answer: |
  Wszystkich par bez zwracania: $n = 6 \cdot 5 = 30$.
  - **(a) Dwie kule białe:** pierwszą białą wybieramy na $4$ sposoby, drugą białą na $3$ sposoby → $4 \cdot 3 = 12$ par. Zatem $P(\text{dwie białe}) = \frac{12}{30} = \frac{2}{5} = 40\%$.
  - **(b) Co najmniej jedna kula czarna:** to zdarzenie dopełniające do „dwie białe”! Zatem $P(\text{co najmniej jedna czarna}) = 1 - \frac{2}{5} = \frac{3}{5} = 60\%$.
  *(Kontrola bezpośrednia: biała i czarna $4 \cdot 2 = 8$, czarna i biała $2 \cdot 4 = 8$, dwie czarne $2 \cdot 1 = 2$. Razem $8 + 8 + 2 = 18$ par, a $\frac{18}{30} = \frac{3}{5}$!)*
```

## Sprawdź się

```quiz
title: 'Sprawdź się: dwa rzuty i losowanie dwóch kul'
questions:
  - question: 'Rzucamy raz symetryczną monetą i raz symetryczną kostką sześcienną. Jakie jest prawdopodobieństwo, że wypadnie reszka i liczba oczek parzysta?'
    options:
      - text: '$\frac{1}{4}$'
        correct: true
      - text: '$\frac{1}{6}$'
        feedback: 'Wszystkich par jest $2 \cdot 6 = 12$, a par „reszka + parzysta” jest $1 \cdot 3 = 3$: $(R, 2), (R, 4), (R, 6)$.'
      - text: '$\frac{1}{2}$'
        feedback: 'To byłaby szansa samej reszki albo samej liczby parzystej, ale tu muszą zajść oba warunki naraz.'
      - text: '$\frac{1}{12}$'
        feedback: 'To byłaby szansa na reszkę i konkretną jedną liczbę (np. szóstkę). Parzystych jest 3!'
    explanation: 'Wszystkich wyników jest $2 \cdot 6 = 12$. Sprzyjają $3$ wyniki: $(R, 2)$, $(R, 4)$, $(R, 6)$. Zatem $P = \frac{3}{12} = \frac{1}{4}$.'
  - question: 'Rzucamy dwa razy symetryczną kostką sześcienną. Jakie jest prawdopodobieństwo, że suma oczek będzie mniejsza lub równa 4?'
    options:
      - text: '$\frac{1}{6}$'
        correct: true
      - text: '$\frac{1}{12}$'
        feedback: 'Suma równa dokładnie $4$ daje $3$ pary, ale pytanie obejmuje też sumę $2$ i sumę $3$!'
      - text: '$\frac{1}{9}$'
        feedback: 'Wypisz wszystkie pary: $(1,1)$, $(1,2)$, $(2,1)$, $(1,3)$, $(2,2)$, $(3,1)$ – razem $6$ par.'
      - text: '$\frac{5}{36}$'
        feedback: 'Sprawdź sumę $4$: są trzy pary $(1,3)$, $(2,2)$ i $(3,1)$, do tego $(1,2)$, $(2,1)$ i $(1,1)$ – razem $6$.'
    explanation: 'Sumę $\le 4$ dają pary: $(1,1)$ [suma 2], $(1,2),(2,1)$ [suma 3] oraz $(1,3),(2,2),(3,1)$ [suma 4]. Łącznie $6$ par z $36$, czyli $\frac{6}{36} = \frac{1}{6}$.'
  - question: 'Rzucamy dwa razy symetryczną monetą. Jakie jest prawdopodobieństwo, że wypadnie co najmniej jedna reszka?'
    options:
      - text: '$\frac{3}{4}$'
        correct: true
      - text: '$\frac{1}{2}$'
        feedback: '$\frac{1}{2}$ to szansa na dokładnie jedną reszkę. „Co najmniej jedna” obejmuje również dwie reszki!'
      - text: '$\frac{2}{3}$'
        feedback: 'Wszystkich równie prawdopodobnych wyników są $4$: $(O,O)$, $(O,R)$, $(R,O)$, $(R,R)$.'
      - text: '$\frac{1}{4}$'
        feedback: '$\frac{1}{4}$ to szansa na brak reszki (czyli dwa orły). Odejmij ją od $1$!'
    explanation: 'Zdarzeniem dopełniającym do „co najmniej jedna reszka” są „dwa orły” ($P = \frac{1}{4}$). Zatem $P = 1 - \frac{1}{4} = \frac{3}{4}$.'
  - question: 'W urnie są 2 kule żółte i 3 kule zielone. Losujemy kolejno dwie kule BEZ ZWRACANIA. Jakie jest prawdopodobieństwo wylosowania dwóch kul zielonych?'
    options:
      - text: '$\frac{3}{10}$'
        correct: true
      - text: '$\frac{9}{25}$'
        feedback: '$\frac{9}{25}$ byłoby odpowiedzią przy losowaniu ZE ZWRACANIEM ($3 \cdot 3$ z $5 \cdot 5$). Tu nie oddajemy pierwszej kuli!'
      - text: '$\frac{6}{25}$'
        feedback: 'W mianowniku przy losowaniu bez zwracania też jest o jedną kulę mniej w drugim losowaniu: $5 \cdot 4 = 20$.'
      - text: '$\frac{3}{5}$'
        feedback: 'To szansa wylosowania kuli zielonej tylko w pierwszym losowaniu.'
    explanation: 'Wszystkich par bez zwracania: $5 \cdot 4 = 20$. Dwie zielone: $3 \cdot 2 = 6$. Zatem $P = \frac{6}{20} = \frac{3}{10}$.'
  - question: 'W tej samej urnie (2 kule żółte i 3 kule zielone) losujemy kolejno dwie kule ZE ZWRACANIEM. Jakie jest prawdopodobieństwo wylosowania kul różnych kolorów?'
    options:
      - text: '$\frac{12}{25}$'
        correct: true
      - text: '$\frac{6}{25}$'
        feedback: 'To tylko kolejność (żółta, zielona). Dodaj jeszcze kolejność (zielona, żółta) – kolejne $6$ par!'
      - text: '$\frac{3}{5}$'
        feedback: '$\frac{3}{5} = \frac{12}{20}$ to wynik przy losowaniu BEZ zwracania. Tu zwracamy kulę, więc wszystkich par jest $25$.'
      - text: '$\frac{13}{25}$'
        feedback: '$\frac{13}{25}$ to prawdopodobieństwo wylosowania dwóch kul tego samego koloru ($\frac{4 + 9}{25}$).'
    explanation: 'Wszystkich par ze zwracaniem jest $5 \cdot 5 = 25$. Różne kolory dają układy (żółta, zielona): $2 \cdot 3 = 6$ oraz (zielona, żółta): $3 \cdot 2 = 6$. Razem $\frac{12}{25}$.'
```

## Podsumowanie

- W doświadczeniu dwuetapowym o wynikach równie prawdopodobnych liczymy **uporządkowane pary** – dlatego $(O, R)$ i $(R, O)$ albo $(2, 5)$ i $(5, 2)$ to **dwa różne wyniki**!
- Przy dwukrotnym rzucie kostką tabelka $6 \times 6$ daje $36$ par i natychmiast pokazuje, dlaczego suma $7$ ($P = \frac{6}{36} = \frac{1}{6}$) wypada sześć razy częściej niż suma $2$ lub $12$ ($P = \frac{1}{36}$).
- Przy pytaniach o „iloczyn parzysty” lub „co najmniej jeden...” najkrótsza droga wiedzie przez **zdarzenie dopełniające** $1 - P(A')$.
- W losowaniu **ze zwracaniem** ($n \cdot n$ par) szanse w drugim kroku pozostają takie same; w losowaniu **bez zwracania** ($n \cdot (n - 1)$ par) nie można wylosować tej samej kuli dwa razy, co obniża szanse na ten sam kolor i podnosi szanse na kolory różne.
