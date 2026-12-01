---
title: "Dwa rzuty i losowanie kul: tabelka możliwości w akcji"
requirements: ["kl7-8.XII.1", "kl7-8.XII.2"]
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

```scene
model: matematyka/drzewko-i-tabelka-losowania
title: Dwa rzuty monetą – tabelka 2 × 2
caption: 'Wiersz to pierwszy rzut, kolumna – drugi. Pola sprzyjające zdarzeniu A są podświetlone, dopełnienie – fioletowe. Rzucaj pojedynczo albo seriami i porównaj częstość z prawdopodobieństwem.'
height: 470
params: { widok: symulator, doswiadczenie: dwie-monety, zdarzenie: dwa-orly, dopelnienie: false, proby: 0 }
controls:
  - id: zdarzenie
    label: Zdarzenie A
    type: choice
    options: [{ value: dwa-orly, label: dwa orły }, { value: orzel-i-reszka, label: orzeł i reszka }, { value: co-najmniej-orzel, label: 'co najmniej jeden orzeł' }]
  - { id: dopelnienie, label: Pokaż dopełnienie, type: toggle, value: false }
steps:
  - title: Cztery pary
    text: 'Pierwszy rzut (wiersz) i drugi rzut (kolumna) dają $2 \cdot 2 = 4$ równie prawdopodobne pary. (O, R) i (R, O) to **dwa różne** pola.'
    state: { zdarzenie: dwa-orly, dopelnienie: false, proby: 0 }
  - title: Dwa orły
    text: 'Tylko jedno pole z czterech: $P = \frac{1}{4}$.'
    state: { zdarzenie: dwa-orly, dopelnienie: false, proby: 0 }
  - title: Orzeł i reszka
    text: 'Aż dwa pola – (O, R) i (R, O). $P = \frac{2}{4} = \frac{1}{2}$, a nie $\frac{1}{3}$!'
    state: { zdarzenie: orzel-i-reszka, dopelnienie: false, proby: 0 }
  - title: Sprawdź doświadczeniem
    text: 'Po 1000 podwójnych rzutach „orzeł i reszka” wypadło mniej więcej w co drugiej próbie – wykres stoi przy $0{,}5$, a nie przy $0{,}33$.'
    state: { zdarzenie: orzel-i-reszka, dopelnienie: false, proby: 1000 }
  - title: Co najmniej jeden orzeł
    text: 'Trzy pola. Szybciej przez dopełnienie: fioletowe pole (R, R) to „dwie reszki”, więc $P = 1 - \frac{1}{4} = \frac{3}{4}$.'
    state: { zdarzenie: co-najmniej-orzel, dopelnienie: true, proby: 0 }
parts:
  - id: zdarzenie
    name: Zdarzenie A
    text: 'O co pytamy i ile jest wszystkich par.'
  - id: wyniki
    name: Tabelka par
    text: 'Wiersze – pierwszy rzut, kolumny – drugi. Każde pole to jedna uporządkowana para.'
  - id: ostatni
    name: Ostatni podwójny rzut
    text: 'Pierwsza moneta ma niebieską obwódkę, druga – fioletową, jak nagłówki tabelki.'
  - id: czestosc
    name: Częstość
    text: 'W ilu próbach zaszło A, przez liczbę prób.'
  - id: prawdopodobienstwo
    name: Prawdopodobieństwo
    text: 'Pola sprzyjające przez 4 pola. Z dopełnieniem: $1 - P(A^\prime)$.'
  - id: wykres
    name: Wykres częstości
    text: 'Częstość po kolejnych próbach i przerywana linia $P(A)$.'
  - id: losowanie
    name: Losowanie
    text: 'Jeden podwójny rzut albo seria; „↺” – od nowa.'
```

W pierwszym rzucie są $2$ możliwości ($O$ lub $R$), w drugim też $2$ możliwości. Z reguły mnożenia mamy $2 \cdot 2 = 4$ **równie prawdopodobne** pary wyników:

| 1. rzut \ 2. rzut | O (orzeł) | R (reszka) |
|---|---|---|
| **O (orzeł)** | $(O, O)$ | $(O, R)$ |
| **R (reszka)** | $(R, O)$ | $(R, R)$ |

```derivation
title: 'Przykład – prawdopodobieństwa w dwóch rzutach monetą'
intro: 'Wszystkich równie prawdopodobnych par w tabelce $2 \times 2$ jest $n = 4$. Liczymy szanse trzech zdarzeń.'
idea: 'Każdy rzut ma $2$ wyniki, więc z reguły mnożenia par jest $2 \cdot 2 = 4$: $(O, O)$, $(O, R)$, $(R, O)$, $(R, R)$. Kolejność się liczy – $(O, R)$ i $(R, O)$ to dwie różne pary. Prawdopodobieństwo to liczba par sprzyjających przez $4$.'
parts:
  - label: 'a) dwa orły'
    task: 'P(\text{dwa orły})'
    idea: 'Sprzyja tylko jedna para: $(O, O)$ – to $1$ z $4$, czyli $25\%$.'
    final: 'P(\text{dwa orły}) = \frac{1}{4}'
  - label: 'b) jeden orzeł i jedna reszka'
    task: 'P(\text{orzeł i reszka})'
    steps:
      - text: 'Pasują dwie różne pary: $(O, R)$ i $(R, O)$ – w dowolnej kolejności.'
        eq: 'P(\text{orzeł i reszka}) = \frac{2}{4}'
        note: 'W procentach to $50\%$.'
        op: 'Skracamy przez $2$'
    final: 'P(\text{orzeł i reszka}) = \frac{1}{2}'
  - label: 'c) co najmniej jeden orzeł'
    task: 'P(\text{co najmniej jeden orzeł})'
    idea: '„Co najmniej jeden orzeł” nie zachodzi tylko wtedy, gdy wypadną dwie reszki $(R, R)$. To zdarzenie przeciwne ma jedną parę – łatwiej odjąć jego szansę od $1$, niż zliczać trzy pary sprzyjające.'
    steps:
      - eq: 'P(\text{co najmniej jeden orzeł}) = 1 - P(\text{dwie reszki})'
        op: 'Wstawiamy $P(\text{dwie reszki}) = \frac{1}{4}$'
      - eq: 'P(\text{co najmniej jeden orzeł}) = 1 - \frac{1}{4}'
        note: 'W procentach to $75\%$. Bezpośrednio: pary $(O, O)$, $(O, R)$, $(R, O)$ – to $3$ z $4$.'
    final: 'P(\text{co najmniej jeden orzeł}) = \frac{3}{4}'
```

```callout
kind: uwaga
title: Słynna pułapka trzech możliwości
text: 'Ktoś mógłby powiedzieć: „W dwóch rzutach monetą mogą wypaść: dwa orły, dwie reszki albo orzeł i reszka – są trzy opcje, więc każda ma szansę $\frac{1}{3}$”. To **błąd**! Te trzy opcje nie są równie prawdopodobne. Zdarzenie „orzeł i reszka” może zajść na **dwa sposoby** – $(O, R)$ oraz $(R, O)$ – więc jest dwa razy bardziej prawdopodobne niż dwa orły!'
```

## Dwukrotny rzut kostką: pełna tabelka 6 × 6

Rzucamy dwa razy symetryczną sześcienną kostką (lub dwiema rozróżnialnymi kostkami – np. czerwoną i niebieską). Z reguły mnożenia otrzymujemy $6 \cdot 6 = 36$ równie prawdopodobnych par wyników $(a, b)$.

```scene
model: matematyka/drzewko-i-tabelka-losowania
title: Dwie kostki – tabelka 6 × 6
caption: 'Wiersz to wynik 1. kostki, kolumna – 2. kostki, w polu suma oczek (przy zdarzeniach o iloczynie – iloczyn). Pola sprzyjające A są podświetlone. Zmiana zdarzenia nie zmienia rzutów – ta sama seria, inne pytanie.'
height: 470
params: { widok: symulator, doswiadczenie: dwie-kostki, zdarzenie: suma-7, dopelnienie: false, proby: 0 }
controls:
  - id: zdarzenie
    label: Zdarzenie A
    type: choice
    options: [{ value: suma-7, label: 'suma 7' }, { value: suma-2, label: 'suma 2' }, { value: suma-wieksza-9, label: 'suma > 9' }, { value: dublet, label: dublet }, { value: obie-parzyste, label: 'obie parzyste' }, { value: iloczyn-parzysty, label: 'iloczyn parzysty' }]
  - { id: dopelnienie, label: Pokaż dopełnienie, type: toggle, value: false }
steps:
  - title: Trzydzieści sześć par
    text: 'Wiersze to 1. kostka, kolumny – 2. kostka, w polach sumy oczek. Pól jest $6 \cdot 6 = 36$ i każde jest tak samo prawdopodobne.'
    state: { zdarzenie: suma-7, dopelnienie: false, proby: 0 }
  - title: Suma 7 – najdłuższa przekątna
    text: 'Siódemki leżą na całej przekątnej: 6 pól z 36, więc $P = \frac{6}{36} = \frac{1}{6}$.'
    state: { zdarzenie: suma-7, dopelnienie: false, proby: 0 }
  - title: Suma 2 – sam róg
    text: 'Tylko pole (1, 1): $P = \frac{1}{36}$. Siódemka jest sześć razy bardziej prawdopodobna.'
    state: { zdarzenie: suma-2, dopelnienie: false, proby: 0 }
  - title: Sprawdź w 1000 rzutach
    text: 'Częstość sumy 7 po 1000 rzutach jest blisko $\frac{1}{6} \approx 0{,}167$. Przełącz zdarzenie na „suma 2” – te same rzuty, a częstość spada w pobliże $\frac{1}{36} \approx 0{,}028$.'
    state: { zdarzenie: suma-7, dopelnienie: false, proby: 1000 }
  - title: Suma większa od 9
    text: 'Prawy dolny róg: trzy dziesiątki, dwie jedenastki i jedna dwunastka – 6 pól, $P = \frac{6}{36} = \frac{1}{6}$.'
    state: { zdarzenie: suma-wieksza-9, dopelnienie: false, proby: 0 }
  - title: Obie parzyste
    text: 'W polach są teraz iloczyny. Parzysta na 1. kostce (3 wiersze) i parzysta na 2. (3 kolumny): $3 \cdot 3 = 9$ pól, $P = \frac{9}{36} = \frac{1}{4}$.'
    state: { zdarzenie: obie-parzyste, dopelnienie: false, proby: 0 }
  - title: Iloczyn parzysty – przez dopełnienie
    text: 'Iloczyn jest nieparzysty tylko wtedy, gdy obie liczby są nieparzyste – to 9 fioletowych pól. $P = 1 - \frac{9}{36} = 1 - \frac{1}{4} = \frac{3}{4}$.'
    state: { zdarzenie: iloczyn-parzysty, dopelnienie: true, proby: 0 }
parts:
  - id: zdarzenie
    name: Zdarzenie A
    text: 'O jaką sumę albo iloczyn pytamy.'
  - id: wyniki
    name: Tabelka 6 × 6
    text: 'Każde pole to jedna para (wynik 1. kostki, wynik 2. kostki). Biała obwódka – ostatni rzut.'
  - id: ostatni
    name: Ostatni rzut
    text: 'Pierwsza kostka ma niebieską obwódkę (jak numery wierszy), druga – fioletową (jak numery kolumn).'
  - id: czestosc
    name: Częstość
    text: 'W ilu rzutach zaszło A, przez liczbę rzutów.'
  - id: prawdopodobienstwo
    name: Prawdopodobieństwo
    text: 'Podświetlone pola przez 36, po skróceniu. Z dopełnieniem: 1 minus fioletowe pola.'
  - id: wykres
    name: Wykres częstości
    text: 'Częstość po kolejnych rzutach i przerywana linia $P(A)$. Przy małym $P(A)$ oś pionowa jest rozciągnięta.'
  - id: losowanie
    name: Losowanie
    text: 'Jeden rzut dwiema kostkami albo seria; „↺” – nowe losowanie.'
```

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

```derivation
title: 'Odczyt z tabelki 6 × 6 – sumy oczek i dublet'
intro: 'Wszystkich pól w tabelce jest $n = 36$. Zliczamy pola sprzyjające czterem ważnym zdarzeniom.'
idea: 'Każde pole tabelki to jedna para (wynik 1. kostki, wynik 2. kostki) i każde jest tak samo prawdopodobne. Prawdopodobieństwo to liczba pól sprzyjających podzielona przez $36$.'
parts:
  - label: 'a) suma równa $7$'
    task: 'P(\text{suma } 7)'
    steps:
      - text: 'Siódemki leżą na całej ukośnej przekątnej: $(1,6)$, $(2,5)$, $(3,4)$, $(4,3)$, $(5,2)$, $(6,1)$ – to $6$ pól.'
        eq: 'P(\text{suma } 7) = \frac{6}{36}'
        op: 'Skracamy przez $6$'
    final: 'P(\text{suma } 7) = \frac{1}{6}'
  - label: 'b) suma równa $2$'
    task: 'P(\text{suma } 2)'
    idea: 'Sumę $2$ daje tylko para $(1, 1)$ – sam lewy górny róg tabelki.'
    final: 'P(\text{suma } 2) = \frac{1}{36}'
  - label: 'c) suma większa od $9$'
    task: 'P(\text{suma} > 9)'
    steps:
      - text: 'Prawy dolny róg tabelki: trzy dziesiątki, dwie jedenastki i jedna dwunastka.'
        eq: 'm = 3 + 2 + 1 = 6'
        op: 'Dzielimy przez liczbę wszystkich pól'
      - eq: 'P(\text{suma} > 9) = \frac{6}{36}'
        op: 'Skracamy przez $6$'
    final: 'P(\text{suma} > 9) = \frac{1}{6}'
  - label: 'd) dublet'
    task: 'P(\text{dublet})'
    steps:
      - text: 'Dublet to tyle samo oczek na obu kostkach – główna przekątna: $(1,1)$, $(2,2)$, $(3,3)$, $(4,4)$, $(5,5)$, $(6,6)$, czyli $6$ pól.'
        eq: 'P(\text{dublet}) = \frac{6}{36}'
        op: 'Skracamy przez $6$'
    final: 'P(\text{dublet}) = \frac{1}{6}'
result: 'Siódemka ($\frac{6}{36}$) jest aż **sześć razy bardziej prawdopodobna** niż dwójka ($\frac{1}{36}$) – leży na najdłuższej przekątnej tabelki, a dwójka tylko w jednym rogu.'
```

### Obie parzyste a iloczyn parzysty – potęga reguły mnożenia i dopełnienia

Nie zawsze musisz zliczać pola w tabelce palcem! Czasem **reguła mnożenia** liczy za Ciebie w dwie sekundy:

```derivation
title: 'Reguła mnożenia i zdarzenie dopełniające dla dwóch kostek'
intro: 'Obliczamy prawdopodobieństwo, że (1) na obu kostkach wypadnie liczba parzysta oraz (2) iloczyn oczek będzie liczbą parzystą.'
parts:
  - label: '1. obie liczby parzyste'
    task: 'P(\text{obie parzyste})'
    idea: 'Nie trzeba zliczać pól palcem. Na każdej kostce parzyste są $3$ wyniki: $2$, $4$, $6$. Każdy z nich na pierwszej kostce łączy się z każdym z $3$ na drugiej – to reguła mnożenia: $3$ wiersze razy $3$ kolumny tabelki.'
    steps:
      - eq: 'm = 3 \cdot 3 = 9'
        op: 'Dzielimy przez wszystkie $36$ par'
      - eq: 'P(\text{obie parzyste}) = \frac{9}{36}'
        note: 'W procentach to $25\%$.'
        op: 'Skracamy przez $9$'
    final: 'P(\text{obie parzyste}) = \frac{1}{4}'
  - label: '2. iloczyn parzysty'
    task: 'P(\text{iloczyn parzysty})'
    idea: 'Liczba parzysta ma w sobie czynnik $2$, więc wystarczy jedna parzysta liczba oczek, żeby cały iloczyn był parzysty. Iloczyn jest **nieparzysty** tylko wtedy, gdy **obie** liczby są nieparzyste. Liczymy więc ten jeden przypadek przeciwny i odejmujemy jego szansę od $1$.'
    steps:
      - text: 'Obie liczby nieparzyste ($1$, $3$, $5$ na każdej kostce) – z reguły mnożenia $3 \cdot 3 = 9$ par:'
        eq: 'P(\text{iloczyn nieparzysty}) = \frac{9}{36} = \frac{1}{4}'
        op: 'Odejmujemy od $1$'
        why: 'Iloczyn jest albo parzysty, albo nieparzysty – razem te dwa zdarzenia dają pewność, czyli $1$. Stąd $P(A) = 1 - P(A^\prime)$.'
      - eq: 'P(\text{iloczyn parzysty}) = 1 - \frac{1}{4}'
        note: 'W procentach to $75\%$.'
    final: 'P(\text{iloczyn parzysty}) = \frac{3}{4}'
```

```callout
kind: wskazowka
title: Kiedy na kostkach użyć zdarzenia dopełniającego?
text: 'Zawsze wtedy, gdy słyszysz słowa **„co najmniej jedna”**, **„różne wyniki”** albo **„iloczyn parzysty”**! Policz liczbę wyników przeciwnych (np. brak szóstki, takie same wyniki, obie nieparzyste) za pomocą reguły mnożenia i odejmij prawdopodobieństwo od $1$.'
```

## Losowanie dwóch kul: ze zwracaniem kontra bez zwracania

W nieprzezroczystym worku znajduje się **5 kul**: **3 czerwone** ($C_1, C_2, C_3$) oraz **2 niebieskie** ($N_1, N_2$). Losujemy kolejno **dwie kule**.

To, czy pierwszą wylosowaną kulę wrzucimy z powrotem do worka przed drugim losowaniem, całkowicie zmienia sytuację! Ponumerujmy kule i spójrzmy na oba warianty w tabelce i za pomocą reguły mnożenia.

```scene
model: matematyka/drzewko-i-tabelka-losowania
title: Dwie kule – ze zwracaniem i bez
caption: 'Wiersz to pierwsza kula, kolumna – druga (C – czerwona, N – niebieska). Bez zwracania przekątna jest przekreślona: tej samej kuli nie wylosujemy dwa razy. Pola sprzyjające A są podświetlone.'
height: 470
params: { widok: symulator, doswiadczenie: dwie-kule, czerwone: 3, zielone: 0, niebieskie: 2, zwracanie: true, zdarzenie: dwie-czerwone, proby: 0 }
controls:
  - { id: zwracanie, label: Ze zwracaniem, type: toggle, value: true }
  - id: zdarzenie
    label: Zdarzenie A
    type: choice
    options: [{ value: dwie-czerwone, label: dwie czerwone }, { value: dwie-niebieskie, label: dwie niebieskie }, { value: rozne-kolory, label: różne kolory }]
steps:
  - title: Ponumerowane kule
    text: 'Kule C1, C2, C3 i N1, N2 są różne, choć mają tylko dwa kolory. Ze zwracaniem każda z 5 kul może wypaść i za pierwszym, i za drugim razem: $5 \cdot 5 = 25$ par.'
    state: { zwracanie: true, zdarzenie: dwie-czerwone, proby: 0 }
  - title: Dwie czerwone ze zwracaniem
    text: '$3 \cdot 3 = 9$ pól z 25: $P = \frac{9}{25}$. Na przekątnej leży nawet (C1, C1) – ta sama kula dwa razy.'
    state: { zwracanie: true, zdarzenie: dwie-czerwone, proby: 0 }
  - title: Bez zwracania
    text: 'Pierwsza kula zostaje na stole, więc cała przekątna odpada. Zostaje $5 \cdot 4 = 20$ par.'
    state: { zwracanie: false, zdarzenie: dwie-czerwone, proby: 0 }
  - title: Dwie czerwone bez zwracania
    text: 'Pierwsza czerwona na 3 sposoby, druga – na 2: $3 \cdot 2 = 6$ pól z 20. $P = \frac{6}{20} = \frac{3}{10}$ – mniej niż $\frac{9}{25}$.'
    state: { zwracanie: false, zdarzenie: dwie-czerwone, proby: 0 }
  - title: Różne kolory
    text: 'Czerwona i potem niebieska albo niebieska i potem czerwona: $6 + 6 = 12$ pól z 20, czyli $\frac{3}{5}$. Włącz zwracanie – wtedy jest $\frac{12}{25}$.'
    state: { zwracanie: false, zdarzenie: rozne-kolory, proby: 0 }
  - title: Sprawdź losowaniem
    text: 'Po 1000 losowaniach bez zwracania kule różnych kolorów wypadły w około 60% prób – zgodnie z $\frac{3}{5}$.'
    state: { zwracanie: false, zdarzenie: rozne-kolory, proby: 1000 }
parts:
  - id: zdarzenie
    name: Zdarzenie A
    text: 'O jakie kolory pytamy i ile jest wszystkich par.'
  - id: wyniki
    name: Tabelka par kul
    text: 'Każde pole to para (pierwsza kula, druga kula). Przekreślone pola są niemożliwe bez zwracania.'
  - id: ostatni
    name: Ostatnie losowanie
    text: 'Dwie kule z ostatniej próby i ich nazwy.'
  - id: czestosc
    name: Częstość
    text: 'W ilu próbach zaszło A, przez liczbę prób.'
  - id: prawdopodobienstwo
    name: Prawdopodobieństwo
    text: 'Podświetlone pola przez wszystkie możliwe pary: 25 ze zwracaniem, 20 bez zwracania.'
  - id: wykres
    name: Wykres częstości
    text: 'Częstość po kolejnych próbach i przerywana linia $P(A)$.'
  - id: losowanie
    name: Losowanie
    text: 'Jedna próba (dwie kule) albo seria; „↺” – nowe losowanie.'
```

### Wariant 1: Losowanie ZE ZWRACANIEM
Wyjmujemy pierwszą kulę ($5$ możliwości), zapisujemy jej kolor, **wrzucamy ją z powrotem** i wyjmujemy drugą kulę (znowu $5$ możliwości). Możliwy jest nawet wynik $(C_1, C_1)$ – ta sama kula dwa razy.

```derivation
title: 'Wariant 1 – losowanie dwóch kul ze zwracaniem'
intro: 'W worku są $3$ kule czerwone i $2$ niebieskie (razem $5$ kul). Za każdym razem zwracamy pierwszą kulę przed drugim losowaniem.'
idea: 'Pierwsza kula wraca do worka, więc w obu losowaniach wybieramy spośród $5$ kul. Z reguły mnożenia wszystkich par jest $n = 5 \cdot 5 = 25$ – każda kula z pierwszego losowania łączy się z każdą z drugiego. Pary sprzyjające liczymy tak samo.'
parts:
  - label: 'a) dwie kule czerwone'
    task: 'P(\text{dwie czerwone})'
    steps:
      - text: 'W obu losowaniach czerwonych kul jest $3$, bo pierwsza wraca do worka:'
        eq: 'm = 3 \cdot 3 = 9'
        op: 'Dzielimy przez $25$ par'
    final: 'P(\text{dwie czerwone}) = \frac{9}{25} = 0{,}36'
  - label: 'b) dwie kule niebieskie'
    task: 'P(\text{dwie niebieskie})'
    steps:
      - text: 'W obu losowaniach niebieskich kul jest $2$:'
        eq: 'm = 2 \cdot 2 = 4'
        op: 'Dzielimy przez $25$ par'
    final: 'P(\text{dwie niebieskie}) = \frac{4}{25} = 0{,}16'
  - label: 'c) kule różnych kolorów'
    task: 'P(\text{różne kolory})'
    idea: 'Kolejność się liczy: (czerwona, niebieska) to inna para niż (niebieska, czerwona). Liczymy obie kolejności i dodajemy – te pary się nie powtarzają.'
    steps:
      - eq: 'm = 3 \cdot 2 + 2 \cdot 3 = 6 + 6 = 12'
        op: 'Dzielimy przez $25$ par'
    final: 'P(\text{różne kolory}) = \frac{12}{25} = 0{,}48'
result: 'Kontrola: $\frac{9}{25} + \frac{4}{25} + \frac{12}{25} = \frac{25}{25} = 1$, czyli $36\% + 16\% + 48\% = 100\%$ – te trzy zdarzenia obejmują wszystkie możliwe pary.'
```

### Wariant 2: Losowanie BEZ ZWRACANIA
Wyjmujemy pierwszą kulę ($5$ możliwości), **odkładamy ją na stół** i wyjmujemy drugą spośród **$4$ pozostałych** kul. W tabelce $5 \times 5$ **wykreślamy całą przekątną** $(C_1, C_1), \dots, (N_2, N_2)$, bo nie da się wylosować tej samej kuli dwa razy!

```derivation
title: 'Wariant 2 – losowanie dwóch kul bez zwracania'
intro: 'Ta sama zawartość worka ($3$ czerwone i $2$ niebieskie), ale pierwsza kula nie wraca do worka.'
idea: 'Pierwsza kula zostaje na stole, więc w drugim losowaniu wybieramy już tylko spośród $4$ kul. Wszystkich par jest $n = 5 \cdot 4 = 20$ – w tabelce $5 \times 5$ odpada cała przekątna, bo tej samej kuli nie wylosujemy dwa razy.'
parts:
  - label: 'a) dwie kule czerwone'
    task: 'P(\text{dwie czerwone})'
    steps:
      - text: 'Pierwszą czerwoną wybieramy na $3$ sposoby, drugą – już tylko spośród $2$ pozostałych czerwonych:'
        eq: 'm = 3 \cdot 2 = 6'
        op: 'Dzielimy przez $20$ par i skracamy'
        note: 'W procentach to $30\%$.'
    final: 'P(\text{dwie czerwone}) = \frac{6}{20} = \frac{3}{10}'
  - label: 'b) dwie kule niebieskie'
    task: 'P(\text{dwie niebieskie})'
    steps:
      - text: 'Po wyjęciu pierwszej niebieskiej zostaje w worku już tylko jedna niebieska:'
        eq: 'm = 2 \cdot 1 = 2'
        op: 'Dzielimy przez $20$ par i skracamy'
        note: 'W procentach to $10\%$.'
    final: 'P(\text{dwie niebieskie}) = \frac{2}{20} = \frac{1}{10}'
  - label: 'c) kule różnych kolorów'
    task: 'P(\text{różne kolory})'
    idea: 'Znów liczymy obie kolejności. Tym razem wyjęcie kuli jednego koloru nie zmniejsza liczby kul drugiego koloru – maleje tylko liczba kul tego samego koloru.'
    steps:
      - eq: 'm = 3 \cdot 2 + 2 \cdot 3 = 6 + 6 = 12'
        op: 'Dzielimy przez $20$ par i skracamy'
        note: 'W procentach to $60\%$.'
    final: 'P(\text{różne kolory}) = \frac{12}{20} = \frac{3}{5}'
result: 'Kontrola: $\frac{3}{10} + \frac{1}{10} + \frac{6}{10} = 1$, czyli $30\% + 10\% + 60\% = 100\%$.'
```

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
idea: 'Wszystkich uporządkowanych par $(a, b)$ jest $6 \cdot 6 = 36$. Odrzucamy dublety, w których $a = b$. Pozostałe pary łączą się w „lustrzane” dwójki, np. $(5, 2)$ i $(2, 5)$ – w jednej $a > b$, w drugiej $a < b$. Dlatego dokładnie połowa pozostałych par spełnia $a > b$.'
steps:
  - text: 'Dubletów jest $6$: $(1,1)$, $(2,2)$, $(3,3)$, $(4,4)$, $(5,5)$, $(6,6)$.'
    eq: '36 - 6 = 30'
    op: 'Dzielimy na pół'
    why: 'Każdą parę z $a > b$ można odwrócić w parę z $a < b$ i na odwrót – obu rodzajów jest więc tyle samo.'
  - eq: 'm = 30 : 2 = 15'
    note: 'Dla pewności: dla $a = 2, 3, 4, 5, 6$ jest kolejno $1, 2, 3, 4, 5$ mniejszych wyników $b$, razem $1 + 2 + 3 + 4 + 5 = 15$ par.'
    op: 'Dzielimy przez wszystkie $36$ par'
  - eq: 'P(a > b) = \frac{15}{36}'
    op: 'Skracamy przez $3$'
final: 'P(a > b) = \frac{5}{12}'
```

```reveal
title: Zadanie 2 – 4 białe i 2 czarne kule bez zwracania
prompt: 'W pudełku leżą **4 kule białe** i **2 kule czarne**. Losujemy kolejno dwie kule **bez zwracania**. Oblicz prawdopodobieństwo, że wylosujemy: (a) dwie kule białe, (b) co najmniej jedną kulę czarną.'
hint: 'Wszystkich kul jest 6, więc bez zwracania mamy $6 \cdot 5 = 30$ par. W podpunkcie (b) zauważ, że „co najmniej jedna czarna” to dokładne dopełnienie zdarzenia „obie białe”!'
idea: 'W pudełku jest $4 + 2 = 6$ kul, a pierwsza nie wraca, więc w drugim losowaniu zostaje $5$ kul. Z reguły mnożenia wszystkich par jest $n = 6 \cdot 5 = 30$.'
parts:
  - label: '(a) dwie kule białe'
    task: 'P(\text{dwie białe})'
    steps:
      - text: 'Pierwszą białą wybieramy na $4$ sposoby, drugą – spośród $3$ pozostałych białych:'
        eq: 'm = 4 \cdot 3 = 12'
        op: 'Dzielimy przez $30$ par'
      - eq: 'P(\text{dwie białe}) = \frac{12}{30}'
        note: 'W procentach to $40\%$.'
        op: 'Skracamy przez $6$'
    final: 'P(\text{dwie białe}) = \frac{2}{5}'
  - label: '(b) co najmniej jedna kula czarna'
    task: 'P(\text{co najmniej jedna czarna})'
    idea: '„Co najmniej jedna czarna” zachodzi zawsze wtedy, gdy **nie** wylosujemy dwóch białych – to zdarzenie dopełniające do podpunktu (a). Odejmujemy więc $\frac{2}{5}$ od $1$.'
    steps:
      - eq: 'P(\text{co najmniej jedna czarna}) = 1 - \frac{2}{5}'
        op: 'Zapisujemy $1 = \frac{5}{5}$'
        why: 'Całość to pięć piątych – zabieramy z nich dwie.'
      - eq: 'P(\text{co najmniej jedna czarna}) = \frac{5}{5} - \frac{2}{5}'
        note: 'W procentach to $60\%$. Kontrola bezpośrednia: biała i czarna ($4 \cdot 2 = 8$), czarna i biała ($2 \cdot 4 = 8$), dwie czarne ($2 \cdot 1 = 2$) – razem $18$ par z $30$, czyli $\frac{18}{30} = \frac{3}{5}$.'
    final: 'P(\text{co najmniej jedna czarna}) = \frac{3}{5}'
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
    explanation: |
      Wszystkich wyników jest $2 \cdot 6 = 12$, a sprzyjają $3$ wyniki: $(R, 2)$, $(R, 4)$ i $(R, 6)$:

      $$
      P = \frac{3}{12}
      $$

      Po skróceniu przez $3$:

      $$
      P = \frac{1}{4}
      $$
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
    explanation: |
      Sumę $\le 4$ dają pary: $(1,1)$ (suma $2$), $(1,2)$ i $(2,1)$ (suma $3$) oraz $(1,3)$, $(2,2)$ i $(3,1)$ (suma $4$). Łącznie to $6$ par z $36$:

      $$
      P = \frac{6}{36}
      $$

      Po skróceniu przez $6$:

      $$
      P = \frac{1}{6}
      $$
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
    explanation: |
      Zdarzeniem dopełniającym do „co najmniej jedna reszka” są „dwa orły” o szansie $\frac{1}{4}$:

      $$
      P = 1 - \frac{1}{4}
      $$

      $$
      P = \frac{3}{4}
      $$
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
    explanation: |
      Wszystkich par bez zwracania jest $5 \cdot 4 = 20$, a par z dwiema zielonymi $3 \cdot 2 = 6$:

      $$
      P = \frac{6}{20}
      $$

      Po skróceniu przez $2$:

      $$
      P = \frac{3}{10}
      $$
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
    explanation: |
      Wszystkich par ze zwracaniem jest $5 \cdot 5 = 25$. Różne kolory dają układy (żółta, zielona): $2 \cdot 3 = 6$ oraz (zielona, żółta): $3 \cdot 2 = 6$, czyli razem:

      $$
      m = 6 + 6 = 12
      $$

      Stąd szukane prawdopodobieństwo:

      $$
      P = \frac{12}{25}
      $$
```

## Podsumowanie

- W doświadczeniu dwuetapowym o wynikach równie prawdopodobnych liczymy **uporządkowane pary** – dlatego $(O, R)$ i $(R, O)$ albo $(2, 5)$ i $(5, 2)$ to **dwa różne wyniki**!
- Przy dwukrotnym rzucie kostką tabelka $6 \times 6$ daje $36$ par i natychmiast pokazuje, dlaczego suma $7$ ($P = \frac{6}{36} = \frac{1}{6}$) wypada sześć razy częściej niż suma $2$ lub $12$ ($P = \frac{1}{36}$).
- Przy pytaniach o „iloczyn parzysty” lub „co najmniej jeden...” najkrótsza droga wiedzie przez **zdarzenie dopełniające** $1 - P(A')$.
- W losowaniu **ze zwracaniem** ($n \cdot n$ par) szanse w drugim kroku pozostają takie same; w losowaniu **bez zwracania** ($n \cdot (n - 1)$ par) nie można wylosować tej samej kuli dwa razy, co obniża szanse na ten sam kolor i podnosi szanse na kolory różne.
