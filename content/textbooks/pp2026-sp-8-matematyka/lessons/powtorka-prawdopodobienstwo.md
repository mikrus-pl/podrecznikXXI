---
title: "Powtórka: reguła mnożenia i prawdopodobieństwo"
requirements: ["kl7-8.1.11", "kl7-8.4.6"]
minutes: 45
status: szkic
goals:
  - 'uporządkujesz najważniejsze wzory i narzędzia rozdziału: regułę mnożenia, wzór P(A) = m/n, dopełnienie oraz tabelkę 6 × 6,'
  - 'przećwiczysz zadania z liczbami dwucyfrowymi, rzutami kostką i monetą oraz losowaniem kul ze zwracaniem i bez zwracania,'
  - 'rozpoznasz i ominiesz pięć najczęstszych pułapek pojawiających się na sprawdzianach i egzaminie ósmoklasisty.'
keywords: [powtórka, reguła mnożenia, prawdopodobieństwo, tabelka możliwości, zdarzenie dopełniające, losowanie bez zwracania]
---

## Mapa całego rozdziału w jednej tabeli

Zanim zmierzysz się ze sprawdzianem, spójrz na wszystkie narzędzia tego rozdziału z lotu ptaka. Każde zadanie z kombinatoryki i prawdopodobieństwa w klasie VIII sprowadza się do jednego z pięciu schematów z poniższej tabeli!

| Narzędzie | Kiedy je stosować? | Kluczowy wzór lub zasada | Na co uważać? |
|---|---|---|---|
| **Reguła mnożenia** | Dwa kolejne wybory (zestawy, trasy, PIN-y, liczby dwucyfrowe) | $m \cdot n$ uporządkowanych par | W liczbach dwucyfrowych **zero** nie może stać na początku! |
| **Prawdopodobieństwo klasyczne** | Jedno doświadczenie o $n$ równie prawdopodobnych wynikach | $P(A) = \frac{m}{n}$, zawsze $0 \le P(A) \le 1$ | Licz pojedyncze kule/losy, nie samą liczbę kolorów! |
| **Zdarzenie dopełniające** | Pytania „nie zajdzie...”, „co najmniej jeden...”, „iloczyn parzysty” | $P(A') = 1 - P(A)$ | Najpierw policz zdarzenie przeciwne $A'$, a potem odejmij od $1$ |
| **Tabelka 2 × 2 lub 6 × 6** | Dwa rzuty monetą ($4$ pary) lub dwa rzuty kostką ($36$ par) | Sumy układają się po przekątnych; $(2,5) \neq (5,2)$ | Zawsze rozróżniaj 1. i 2. rzut! |
| **Dwie kule (ze zwracaniem / bez)** | Dwa losowania z tego samego pojemnika | Ze zwracaniem: $n \cdot n$; bez zwracania: $n \cdot (n - 1)$ | Przy różnych kolorach zliczaj **obie kolejności**! |

```scene
model: matematyka/drzewko-i-tabelka-losowania
title: 'Przypomnij i sprawdź: reguła mnożenia'
caption: 'Drzewko możliwości i tabelka par z lekcji o regule mnożenia. W kroku „sprawdź” wynik jest zakryty – policz w myślach, potem przejdź dalej.'
height: 470
params: { widok: drzewko, temat: obiad, m: 3, n: 4, etap: 3, ukryj: false }
controls:
  - id: widok
    label: Rysunek
    type: choice
    options: [{ value: drzewko, label: drzewko }, { value: tabelka, label: tabelka par }]
steps:
  - title: 'Przypomnij: drzewko obiadów'
    text: '3 zupy i do każdej 4 drugie dania: końcówek jest $3 \cdot 4 = 12$. Mnożymy, bo wybieramy zupę **i potem** danie.'
    state: { widok: drzewko, temat: obiad, m: 3, n: 4, etap: 3, ukryj: false }
  - title: 'Przypomnij: tabelka par'
    text: 'Wiersze to zupy, kolumny – drugie dania. Pól jest tyle samo co końcówek drzewka: $3 \cdot 4 = 12$.'
    state: { widok: tabelka, temat: obiad, m: 3, n: 4, etap: 3, ukryj: false }
  - title: 'Sprawdź: trasy przez B i obwodnice'
    text: 'Z A do B prowadzą 3 ścieżki, z B do C – 5 dróg, a 2 obwodnice prowadzą prosto z A do C. Ile jest wszystkich tras z A do C?'
    state: { widok: drzewko, temat: trasy, m: 3, n: 5, obwodnice: 2, etap: 3, ukryj: true }
  - title: Odpowiedź
    text: 'Przez B: $3 \cdot 5 = 15$ tras, **albo** obwodnicą: 2 trasy. Razem $15 + 2 = 17$. Etapy jednej trasy mnożymy, rozłączne warianty dodajemy.'
    state: { widok: drzewko, temat: trasy, m: 3, n: 5, obwodnice: 2, etap: 3, ukryj: false }
parts:
  - id: wzor
    name: Reguła mnożenia
    text: 'Pierwszy wybór razy drugi wybór. W kroku „sprawdź” wynik jest zakryty.'
  - id: korzen
    name: Punkt startowy
    text: 'Każda droga od startu do końcówki to jedna możliwość.'
  - id: etap1
    name: Pierwszy wybór
    text: 'Tyle gałęzi, ile możliwości w pierwszym etapie.'
  - id: etap2
    name: Drugi wybór
    text: 'Z końca każdej gałęzi tyle samo gałęzi drugiego etapu.'
  - id: licznik
    name: Numery końcówek
    text: 'Ostatni numer to liczba wszystkich możliwości.'
```

## Szybkie fiszki na rozgrzewkę

```flashcards
title: 'Fiszki powtórkowe – sprawdź swoją pamięć'
cards:
  - { front: 'Ile jest wszystkich liczb dwucyfrowych, a ile o różnych cyfrach?', back: 'Wszystkich: $9 \cdot 10 = 90$ (od $10$ do $99$). O różnych cyfrach: $9 \cdot 9 = 81$ (odpadają $11, 22, \dots, 99$).' }
  - { front: 'Czym się różni dwucyfrowy PIN od liczby dwucyfrowej?', back: 'W kodzie PIN na pierwszym miejscu może stać zero (np. `04`), więc PIN-ów jest $10 \cdot 10 = 100$ (albo $10 \cdot 9 = 90$ o różnych cyfrach).' }
  - { front: 'Jakie prawdopodobieństwo ma zdarzenie niemożliwe, a jakie pewne?', back: 'Niemożliwe: $P = 0$. Pewne: $P = 1$. Każde inne zdarzenie spełnia $0 < P(A) < 1$.' }
  - { front: 'Dlaczego przy dwóch rzutach kostką iloczyn oczek jest parzysty z szansą $\frac{3}{4}$?', back: 'Z dopełnienia: iloczyn jest nieparzysty tylko dla dwóch liczb nieparzystych ($3 \cdot 3 = 9$ par z $36$). Zatem $P = 1 - \frac{9}{36} = \frac{27}{36} = \frac{3}{4}$.' }
  - { front: 'W worku jest $n$ kul. Ile jest par przy losowaniu dwóch kul ze zwracaniem, a ile bez zwracania?', back: 'Ze zwracaniem: $n \cdot n$ par. Bez zwracania: $n \cdot (n - 1)$ par (przekątna w tabelce zostaje wykreślona).' }
  - { front: 'Po pięciu orłach z rzędu jaka jest szansa na orła w szóstym rzucie symetryczną monetą?', back: 'Nadal dokładnie $\frac{1}{2}$! Moneta nie pamięta wcześniejszych rzutów (błąd hazardzisty).' }
```

## Pięć najczęstszych pułapek przed sprawdzianem

```callout
kind: uwaga
title: Sprawdź, czy nie wpadasz w którąś z tych 5 pułapek!
text: |
  1. **Dodawanie zamiast mnożenia** – dla 5 koszulek i 4 par spodni mamy $5 \cdot 4 = 20$ strojów, a nie $5 + 4 = 9$.
  2. **Zero na początku liczby** – z cyfr $\{0, 3, 4, 8\}$ pierwszą cyfrę liczby dwucyfrowej wybieramy na **3** sposoby, nie na 4!
  3. **Mylenie par $(O, R)$ i $(R, O)$** – przy dwóch rzutach monetą szansa na orła i reszkę wynosi $\frac{2}{4} = \frac{1}{2}$, a nie $\frac{1}{3}$.
  4. **Zapominanie o zmniejszeniu liczby kul bez zwracania** – gdy losujesz dwie kule tego samego koloru bez zwracania, zmniejsza się zarówno mianownik ($n \cdot (n - 1)$), jak i licznik ($k \cdot (k - 1)$)!
  5. **Liczba $1$ jako „liczba pierwsza”** – na kostce sześciennej liczby pierwsze to wyłącznie **$2, 3, 5$** (trzy wyniki, czyli $\frac{1}{2}$). Jedynka NIE jest liczbą pierwszą!
```

```scene
model: matematyka/drzewko-i-tabelka-losowania
title: 'Przypomnij i sprawdź: tabelka 6 × 6 i dwie kule'
caption: 'W krokach „sprawdź” prawdopodobieństwo i pola sprzyjające są zakryte – policz w myślach, potem przejdź do odpowiedzi. Serią rzutów możesz sprawdzić wynik doświadczalnie.'
height: 470
params: { widok: symulator, zdarzenie: suma-7, czerwone: 3, zielone: 0, niebieskie: 2, zwracanie: true, dopelnienie: false, ukryj: false, proby: 0 }
controls:
  - id: zdarzenie
    label: Zdarzenie A
    type: choice
    options: [{ value: suma-7, label: 'suma 7' }, { value: suma-wieksza-9, label: 'suma > 9' }, { value: szostka-min-1, label: 'co najmniej jedna 6' }, { value: dwie-czerwone, label: 'dwie czerwone kule' }, { value: rozne-kolory, label: 'kule różnych kolorów' }]
  - { id: zwracanie, label: Ze zwracaniem, type: toggle, value: true }
  - { id: dopelnienie, label: Pokaż dopełnienie, type: toggle, value: false }
steps:
  - title: 'Przypomnij: suma 7'
    text: 'W tabelce $6 \times 6$ sumy układają się po przekątnych. Suma 7 to cała najdłuższa przekątna: $P = \frac{6}{36} = \frac{1}{6}$.'
    state: { zdarzenie: suma-7, ukryj: false, dopelnienie: false, proby: 0 }
  - title: 'Sprawdź: suma większa od 9'
    text: 'Ile pól tabelki ma sumę większą od 9? Policz, zanim przejdziesz dalej.'
    state: { zdarzenie: suma-wieksza-9, ukryj: true, dopelnienie: false, proby: 0 }
  - title: Odpowiedź
    text: 'Sumy 10, 11 i 12 w prawym dolnym rogu: $3 + 2 + 1 = 6$ pól, więc $P = \frac{6}{36} = \frac{1}{6}$.'
    state: { zdarzenie: suma-wieksza-9, ukryj: false, dopelnienie: false, proby: 0 }
  - title: 'Sprawdź: co najmniej jedna szóstka'
    text: 'Policz najkrócej – przez zdarzenie dopełniające. Ile par nie ma żadnej szóstki?'
    state: { zdarzenie: szostka-min-1, ukryj: true, dopelnienie: false, proby: 0 }
  - title: Odpowiedź
    text: 'Bez szóstki: $5 \cdot 5 = 25$ par (fioletowe). Zatem $P = 1 - \frac{25}{36} = \frac{11}{36}$.'
    state: { zdarzenie: szostka-min-1, ukryj: false, dopelnienie: true, proby: 0 }
  - title: 'Przypomnij: dwie kule ze zwracaniem'
    text: '3 kule czerwone i 2 niebieskie, kula wraca do worka: $5 \cdot 5 = 25$ par. Dwie czerwone to $3 \cdot 3 = 9$ pól, $P = \frac{9}{25}$.'
    state: { zdarzenie: dwie-czerwone, zwracanie: true, ukryj: false, dopelnienie: false, proby: 0 }
  - title: 'Sprawdź: bez zwracania'
    text: 'Teraz pierwszej kuli nie oddajemy. Ile jest wszystkich par i ile z nich to dwie czerwone?'
    state: { zdarzenie: dwie-czerwone, zwracanie: false, ukryj: true, dopelnienie: false, proby: 0 }
  - title: Odpowiedź
    text: 'Przekątna odpada: $5 \cdot 4 = 20$ par, a dwie czerwone to $3 \cdot 2 = 6$ par. $P = \frac{6}{20} = \frac{3}{10}$ – mniej niż ze zwracaniem.'
    state: { zdarzenie: dwie-czerwone, zwracanie: false, ukryj: false, dopelnienie: false, proby: 0 }
parts:
  - id: zdarzenie
    name: Zdarzenie A
    text: 'O co pytamy i ile jest wszystkich wyników.'
  - id: wyniki
    name: Tabelka wyników
    text: 'Wszystkie równie prawdopodobne pary. Podświetlone sprzyjają A, fioletowe – dopełnienie, przekreślone – niemożliwe.'
  - id: czestosc
    name: Częstość
    text: 'W ilu próbach zaszło A, przez liczbę prób.'
  - id: prawdopodobienstwo
    name: Prawdopodobieństwo
    text: 'Pola sprzyjające przez wszystkie możliwe pary, po skróceniu.'
  - id: wykres
    name: Wykres częstości
    text: 'Częstość po kolejnych próbach i przerywana linia $P(A)$.'
  - id: losowanie
    name: Losowanie
    text: 'Jedna próba albo seria; „↺” – nowe losowanie.'
```

## Trening przekrojowy – trzy bloki zadań

Rozwiąż każde zadanie na kartce, a potem porównaj z pełnym rozwiązaniem.

```reveal
title: Trening 1 – reguła mnożenia i liczby dwucyfrowe
prompt: |
  Oblicz:
  (a) Ile liczb dwucyfrowych można utworzyć z cyfr $\{0, 3, 4, 8\}$, jeśli cyfry **mogą się powtarzać**, a ile, jeśli **nie mogą się powtarzać**?
  (b) Ile wszystkich liczb dwucyfrowych (z cyfr od $0$ do $9$) jest **większych od $50$** i ma **nieparzystą** cyfrę jedności?
hint: 'W (b) sprawdź, od jakiej cyfry dziesiątek zaczynają się liczby większe od 50, skoro cyfra jedności musi być nieparzysta (najmniejsza taka liczba to 51!).'
steps:
  - label: 'Podpunkt (a) – Z powtarzaniem cyfr'
    text: 'Na początku liczby nie może stać zero, więc cyfrę dziesiątek wybieramy z $\{3, 4, 8\}$ ($3$ sposoby), a cyfrę jedności z całego zestawu $\{0, 3, 4, 8\}$ ($4$ sposoby):'
    eq: '3 \cdot 4 = 12'
    op: 'Przechodzimy do wariantu bez powtarzania cyfr'
    why: 'Gdy cyfry muszą być różne, wykorzystana cyfra dziesiątek nie może się powtórzyć na miejscu jedności.'
  - label: 'Podpunkt (a) – Bez powtarzania cyfr'
    text: 'Cyfrę dziesiątek wybieramy z $\{3, 4, 8\}$ ($3$ sposoby), a cyfrę jedności z pozostałych $3$ cyfr (tym razem łącznie z $0$):'
    eq: '3 \cdot 3 = 9'
    op: 'Przechodzimy do podpunktu (b) – ustalamy oba miejsca liczby'
    why: 'Sprawdzamy osobno, ile cyfr pasuje na miejsce jedności, a ile na miejsce dziesiątek.'
  - label: 'Podpunkt (b) – Liczby większe od $50$ z nieparzystą cyfrą jedności'
    text: 'Cyfra jedności należy do $\{1, 3, 5, 7, 9\}$ ($5$ sposobów). Każda liczba zaczynająca się od $5$ z nieparzystą cyfrą jedności ($51, 53, 55, 57, 59$) jest większa od $50$, więc cyfra dziesiątek należy do $\{5, 6, 7, 8, 9\}$ ($5$ sposobów):'
    eq: '5 \cdot 5 = 25'
result: '(a) Z powtarzaniem powstaje **$12$** liczb, a bez powtarzania **$9$** liczb. (b) Liczb większych od $50$ z nieparzystą cyfrą jedności jest **$25$**.'
```

```reveal
title: Trening 2 – dwukrotny rzut kostką (sumy i iloczyny)
prompt: |
  Rzucamy dwa razy symetryczną kostką sześcienną. Oblicz prawdopodobieństwo zdarzeń:
  (a) suma oczek jest równa $8$,
  (b) suma oczek jest mniejsza od $5$,
  (c) iloczyn oczek jest **większy od $24$**.
hint: 'W podpunkcie (c) uważaj na słowo „większy” – iloczyn $4 \cdot 6 = 24$ NIE jest większy od $24$!'
steps:
  - label: 'Krok 1 – Liczba wszystkich wyników'
    text: 'Przy dwóch rzutach kostką sześcienną wszystkie uporządkowane pary są równie prawdopodobne:'
    eq: 'n = 6 \cdot 6 = 36'
    op: 'Wypisujemy pary o sumie oczek równej $8$'
    why: 'W podpunkcie (a) zliczamy wszystkie pary z tabelki $6 \times 6$, które sumują się do $8$.'
  - label: 'Podpunkt (a) – Suma oczek równa $8$'
    text: 'Pasuje $5$ par: $(2, 6)$, $(3, 5)$, $(4, 4)$, $(5, 3)$, $(6, 2)$:'
    eq: 'P(A) = \frac{5}{36}'
    op: 'Zliczamy pary o sumie mniejszej od $5$ (czyli $2$, $3$ lub $4$)'
    why: 'Słowo „mniejsza” wyklucza sumę równą dokładnie $5$.'
  - label: 'Podpunkt (b) – Suma oczek mniejsza od $5$'
    text: 'Pasuje $6$ par: $(1, 1)$, $(1, 2)$, $(2, 1)$, $(1, 3)$, $(2, 2)$, $(3, 1)$:'
    eq: 'P(B) = \frac{6}{36}'
    op: 'Skracamy ułamek przez $6$'
    why: 'Wynik prawdopodobieństwa zawsze zapisujemy jako ułamek nieskracalny.'
  - eq: 'P(B) = \frac{1}{6}'
    op: 'Sprawdzamy pary o iloczynie ostro większym od $24$'
    why: 'Pary $(4, 6)$ i $(6, 4)$ dają iloczyn $24$, więc odpadają – pasują tylko pary złożone z piątek i szóstek.'
  - label: 'Podpunkt (c) – Iloczyn oczek większy od $24$'
    text: 'Pasują dokładnie $4$ pary: $(5, 5)$ (iloczyn $25$), $(5, 6)$ ($30$), $(6, 5)$ ($30$) oraz $(6, 6)$ ($36$):'
    eq: 'P(C) = \frac{4}{36}'
    op: 'Skracamy ułamek przez $4$'
    why: 'Otrzymujemy najprostszą postać ułamka zwykłego.'
  - eq: 'P(C) = \frac{1}{9}'
result: 'Szukane prawdopodobieństwa wynoszą: **(a) $\frac{5}{36}$**, **(b) $\frac{1}{6}$** oraz **(c) $\frac{1}{9}$**.'
```

```reveal
title: Trening 3 – losowanie dwóch kul (ze zwracaniem i bez zwracania)
prompt: |
  W pudełku leżą **2 kule zielone** i **4 kule żółte** (razem $6$ kul). Losujemy kolejno dwie kule. Oblicz prawdopodobieństwo wylosowania:
  (a) dwóch kul zielonych **ze zwracaniem**,
  (b) dwóch kul zielonych **bez zwracania**,
  (c) dwóch kul **różnych kolorów** w wariancie **bez zwracania**.
hint: 'W wariancie ze zwracaniem wszystkich par jest $6 \cdot 6 = 36$, a bez zwracania $6 \cdot 5 = 30$. W podpunkcie (c) pamiętaj o dwóch kolejnościach: zielona-żółta i żółta-zielona!'
steps:
  - label: 'Podpunkt (a) – Dwie zielone ze zwracaniem'
    text: 'Kula wraca do pudełka, więc wszystkich par jest $n = 6 \cdot 6 = 36$, a par z dwiema zielonymi $2 \cdot 2 = 4$:'
    eq: 'P(A) = \frac{4}{36}'
    op: 'Skracamy ułamek przez $4$'
    why: 'Zapisujemy wynik w postaci nieskracalnej.'
  - eq: 'P(A) = \frac{1}{9}'
    op: 'Przechodzimy do podpunktu (b) – bez zwracania'
    why: 'Bez zwracania po pierwszym losowaniu ubywa jedna kula – zmniejsza się zarówno liczba wszystkich kul, jak i liczba kul zielonych.'
  - label: 'Podpunkt (b) – Dwie zielone bez zwracania'
    text: 'Wszystkich par jest $n = 6 \cdot 5 = 30$, a par z dwiema zielonymi $2 \cdot 1 = 2$:'
    eq: 'P(B) = \frac{2}{30}'
    op: 'Skracamy ułamek przez $2$'
    why: 'Szansa jest wyraźnie mniejsza niż przy losowaniu ze zwracaniem ($\frac{1}{15} < \frac{1}{9}$).'
  - eq: 'P(B) = \frac{1}{15}'
    op: 'Przechodzimy do podpunktu (c) – różne kolory bez zwracania'
    why: 'Różne kolory mogą pojawić się w dwóch kolejnościach: najpierw zielona, potem żółta albo odwrotnie.'
  - label: 'Podpunkt (c) – Kule różnych kolorów bez zwracania'
    text: 'Wszystkich par jest nadal $n = 30$. Kolejność (zielona, żółta) daje $2 \cdot 4 = 8$ par, a (żółta, zielona) daje $4 \cdot 2 = 8$ par – razem $8 + 8 = 16$ par:'
    eq: 'P(C) = \frac{16}{30}'
    op: 'Skracamy ułamek przez $2$'
    why: 'Otrzymujemy ułamek nieskracalny.'
  - eq: 'P(C) = \frac{8}{15}'
result: 'Szukane prawdopodobieństwa wynoszą: **(a) $\frac{1}{9}$**, **(b) $\frac{1}{15}$** oraz **(c) $\frac{8}{15}$**.'
```

```match
title: 'Dopasuj zdarzenie do dokładnego prawdopodobieństwa'
pairs:
  - { left: 'Pudełko: 6 niebieskich, 4 czerwone, 5 żółtych kredek – losujemy 1 kredkę NIE żółtą', right: '$\frac{2}{3}$' }
  - { left: 'Losujemy jedną liczbę dwucyfrową (od 10 do 99) – podzielną przez 10', right: '$\frac{1}{10}$' }
  - { left: 'Dwa rzuty kostką – wypadną dwie takie same liczby oczek', right: '$\frac{1}{6}$' }
  - { left: 'Dwa rzuty monetą – wypadną dwa orły', right: '$\frac{1}{4}$' }
  - { left: 'Rzut jedną kostką – wypadnie liczba większa od 1', right: '$\frac{5}{6}$' }
```

## Sprawdź się przed sprawdzianem

```quiz
title: 'Quiz powtórkowy: cały rozdział 5'
questions:
  - question: 'W szafie wisi 5 koszulek i 4 pary spodni. Ile różnych kompletów „koszulka + spodnie” można ułożyć?'
    options:
      - text: '20'
        correct: true
      - text: '9'
        feedback: 'Tu łączymy jedną koszulkę i jedną parę spodni, więc mnożymy $5 \cdot 4$, a nie dodajemy!'
      - text: '16'
        feedback: 'Sprawdź mnożenie: $5 \cdot 4 = 20$.'
      - text: '25'
        feedback: 'Spodni jest 4 pary, nie 5.'
    explanation: 'Z reguły mnożenia: do każdej z 5 koszulek pasują 4 pary spodni, czyli $5 \cdot 4 = 20$ kompletów.'
  - question: 'Ile liczb dwucyfrowych o różnych cyfrach można ułożyć z cyfr {0, 2, 4, 6, 8}?'
    options:
      - text: '16'
        correct: true
      - text: '20'
        feedback: '20 to liczba dwucyfrowych liczb Z POWTARZANIEM cyfr ($4 \cdot 5$). Bez powtarzania na drugim miejscu zostają 4 cyfry.'
      - text: '25'
        feedback: 'Zero nie może stać na początku liczby, a cyfry nie mogą się powtarzać!'
      - text: '12'
        feedback: 'Na drugim miejscu zero wraca do wyboru, więc mamy 4 możliwości (nie 3): $4 \cdot 4 = 16$.'
    explanation: 'Cyfra dziesiątek: $\{2, 4, 6, 8\}$ (4 sposoby). Cyfra jedności: $3$ pozostałe cyfry niezerowe i $0$ (4 sposoby). Razem $4 \cdot 4 = 16$.'
  - question: 'Losujemy jedną liczbę ze zbioru wszystkich liczb dwucyfrowych (od 10 do 99). Jakie jest prawdopodobieństwo, że wylosowana liczba ma dwie JEDNAKOWE cyfry?'
    options:
      - text: '$\frac{1}{10}$'
        correct: true
      - text: '$\frac{1}{9}$'
        feedback: 'Wszystkich liczb dwucyfrowych jest $90$ (nie $81$), a tych o jednakowych cyfrach jest $9$: $11, 22, \dots, 99$.'
      - text: '$\frac{1}{11}$'
        feedback: 'Skróć ułamek $\frac{9}{90}$ przez $9$ – otrzymasz $\frac{1}{10}$.'
      - text: '$\frac{9}{100}$'
        feedback: 'Liczb dwucyfrowych od $10$ do $99$ jest $90$, nie $100$!'
    explanation: |
      Wszystkich liczb dwucyfrowych jest $n = 90$. Liczb o jednakowych cyfrach jest $9$ ($11, 22, 33, 44, 55, 66, 77, 88, 99$).

      Obliczamy prawdopodobieństwo i skracamy ułamek przez $9$:

      $$
      P = \frac{9}{90} = \frac{1}{10}
      $$
  - question: 'Rzucamy dwa razy symetryczną kostką sześcienną. Jakie jest prawdopodobieństwo, że iloczyn wyrzuconych oczek będzie liczbą NIEPARZYSTĄ?'
    options:
      - text: '$\frac{1}{4}$'
        correct: true
      - text: '$\frac{1}{2}$'
        feedback: 'Iloczyn jest nieparzysty tylko wtedy, gdy OBA wyniki są nieparzyste – aż w $\frac{3}{4}$ przypadków jest parzysty!'
      - text: '$\frac{3}{4}$'
        feedback: '$\frac{3}{4}$ to prawdopodobieństwo iloczynu PARZYSTEGO, a pytanie dotyczy iloczynu nieparzystego.'
      - text: '$\frac{1}{6}$'
        feedback: 'Na każdej kostce są 3 liczby nieparzyste ($1, 3, 5$), więc par z dwiema nieparzystymi jest $3 \cdot 3 = 9$ z $36$.'
    explanation: |
      Iloczyn jest nieparzysty wyłącznie wtedy, gdy na obu kostkach wypadną liczby nieparzyste ze zbioru $\{1, 3, 5\}$. Liczba takich par wynosi:

      $$
      m = 3 \cdot 3 = 9
      $$

      Wszystkich par jest $36$, więc prawdopodobieństwo wynosi:

      $$
      P = \frac{9}{36} = \frac{1}{4}
      $$
  - question: 'W urnie są 3 kule białe i 5 kul czarnych. Losujemy kolejno dwie kule BEZ ZWRACANIA. Jakie jest prawdopodobieństwo wylosowania dwóch kul czarnych?'
    options:
      - text: '$\frac{5}{14}$'
        correct: true
      - text: '$\frac{25}{64}$'
        feedback: 'To wynik przy losowaniu ZE ZWRACANIEM ($\frac{5 \cdot 5}{8 \cdot 8}$). Tu kuli nie oddajemy!'
      - text: '$\frac{5}{16}$'
        feedback: 'Sprawdź mianownik: wszystkich par bez zwracania jest $8 \cdot 7 = 56$, a sprzyjających $5 \cdot 4 = 20$. Skróć $\frac{20}{56}$ przez $4$!'
      - text: '$\frac{5}{8}$'
        feedback: 'To szansa na czarną kulę tylko w pierwszym losowaniu.'
    explanation: |
      Wszystkich kul jest $8$, więc przy losowaniu bez zwracania liczba wszystkich par wynosi:

      $$
      n = 8 \cdot 7 = 56
      $$

      Par złożonych z dwóch kul czarnych jest:

      $$
      m = 5 \cdot 4 = 20
      $$

      Obliczamy prawdopodobieństwo i skracamy ułamek przez $4$:

      $$
      P = \frac{20}{56} = \frac{5}{14}
      $$
  - question: 'W grze w zabieranie 1, 2 lub 3 kamyków (wygrywa biorący ostatni) na stole leży 21 kamyków. Ile kamyków powinien zabrać gracz rozpoczynający, aby zagwarantować sobie zwycięstwo?'
    options:
      - text: '1 kamyk'
        correct: true
      - text: '2 kamyki'
        feedback: 'Zostawisz 19, a wtedy przeciwnik weźmie 3 kamyki i zostawi Ci przegrywające 16!'
      - text: '3 kamyki'
        feedback: 'Zostawisz 18, a wtedy przeciwnik weźmie 2 kamyki i zepchnie Cię na 16!'
      - text: 'Dowolną liczbę, bo przy 21 kamykach wygrywa drugi gracz.'
        feedback: '21 nie dzieli się przez 4, więc pozycja startowa jest wygrywająca dla pierwszego gracza.'
    explanation: 'Pozycje przegrywające to wielokrotności 4 ($4, 8, 12, 16, 20, \dots$). Reszta z dzielenia $21$ przez $4$ wynosi $1$, więc pierwszy gracz bierze $1$ kamyk i oddaje przeciwnikowi przegrywające $20$.'
```

## Podsumowanie

- Przed użyciem wzoru zawsze określ **zbiór wszystkich wyników** ($n$) i sprawdź, czy wszystkie są **równie prawdopodobne**.
- W kombinatoryce rozróżniaj **PIN** (może zaczynać się od zera) od **liczby dwucyfrowej** (pierwsza cyfra nigdy nie jest zerem) oraz warunek **z powtarzaniem / bez powtarzania**.
- W zadaniach dwuetapowych używaj **tabelki możliwości**, **reguły mnożenia** oraz **zdarzenia dopełniającego** $P(A') = 1 - P(A)$.
- Zawsze skracaj ułamek wynikowy i rób szybki test: czy wynik leży w przedziale od $0$ do $1$? Jeśli tak – masz solidne przygotowanie do sprawdzianu!
