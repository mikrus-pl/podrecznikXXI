---
title: 'Cechy podzielności przez 2, 3, 4, 5, 9 i 10'
requirements: ["kl4-6.1.3"]
minutes: 45
status: szkic
goals:
  - sprawdzisz bez dzielenia pisemnego, czy liczba dzieli się przez 2, 3, 4, 5, 9 i 10,
  - zrozumiesz, dlaczego przy dzieleniu przez 2, 5 i 10 wystarczy jedna ostatnia cyfra, a przy 4 – dwie ostatnie cyfry,
  - wyjaśnisz na konkretach, dlaczego suma cyfr naprawdę rozstrzyga o podzielności przez 3 i 9,
  - dopasujesz brakującą cyfrę w liczbie tak, aby spełniała wybrany warunek podzielności.
keywords: [cechy podzielności, liczba parzysta, suma cyfr, podzielność przez 2, podzielność przez 3, podzielność przez 4, podzielność przez 5, podzielność przez 9, podzielność przez 10]
---

## Rentgen dużych liczb

Bartek i Lena dostali w szkolnym wolontariacie karton z **47 358 naklejkami**. Mają je podzielić równo między zespoły: czy da się je spakować bez żadnej reszty w paczki po **2**, po **3**, po **4**, po **5**, po **9** albo po **10** sztuk?

Można by wykonać sześć długich dzieleń pisemnych. Ale matematycy mają „rentgen liczb” – **cechy podzielności**, które w dwie sekundy dają odpowiedź bez żadnego dzielenia w słupku! A co najciekawsze: za każdą z nich stoi proste i piękne wyjaśnienie.

## Grupa pierwsza: ostatnia cyfra (przez 2, 5 i 10)

```scene
model: matematyka/skrzynie-99
title: Pełne dziesiątki i ostatnia cyfra
caption: Strzałki ▲▼ przy cyfrach zmieniają liczbę. Wybierz dzielnik i patrz tylko na końcówkę.
height: 470
params: { liczba: 47358, cecha: '10' }
controls:
  - id: cecha
    label: Dzielimy przez
    type: choice
    options: [{ value: '2', label: '2' }, { value: '5', label: '5' }, { value: '10', label: '10' }]
    value: '10'
steps:
  - title: Pełne dziesiątki
    text: '$47\,358$ to $4735$ pełnych dziesiątek i $8$ jedności. Każda dziesiątka rozdzieli się po równo – na $2$, na $5$ i na $10$.'
    focus: pelne
    state: { liczba: 47358, cecha: '10' }
  - title: Decyduje końcówka
    text: 'Resztę może zostawić tylko ostatnia cyfra. $8$ to nie $0$, więc $47\,358$ **nie** dzieli się przez $10$.'
    focus: koncowka
    state: { liczba: 47358, cecha: '10' }
  - title: Przez 5
    text: '$8$ to ani $0$, ani $5$: jedna piątka i $3$ monety zostają. $47\,358$ nie dzieli się przez $5$.'
    focus: stol
    state: { liczba: 47358, cecha: '5' }
  - title: Przez 2
    text: '$8$ monet to $4$ pary – nic nie zostaje. $47\,358$ jest **parzysta**, dzieli się przez $2$.'
    focus: reszta
    state: { liczba: 47358, cecha: '2' }
  - title: Twoja kolej
    text: 'Strzałką przy ostatniej cyfrze zmień $385$ na $380$, a potem na $381$. Przez co dzieli się każda z nich?'
    state: { liczba: 385, cecha: '5' }
parts:
  - id: liczba
    name: Liczba
    text: Strzałki nad i pod cyfrą zmieniają tylko tę jedną cyfrę. Kreska oddziela końcówkę.
  - id: pelne
    name: Pełne dziesiątki
    text: '$10 = 2 \cdot 5$, więc każda pełna dziesiątka zawsze dzieli się przez $2$, $5$ i $10$.'
  - id: koncowka
    name: Ostatnia cyfra
    text: Tylko ona może zostawić resztę.
  - id: stol
    name: Monety z końcówki
    text: Końcówka jako monety w grupach. Różowe monety to reszta.
  - id: reszta
    name: Werdykt
    text: Dzielenie samej końcówki mówi, czy cała liczba się dzieli.
```

Rozbijmy dowolną dużą liczbę na **pełne dziesiątki** i **jedności**, na przykład:

$$
47\,358 = 4735 \cdot 10 + 8
$$

Zauważ jedną kluczową rzecz: liczba **$10$** dzieli się bez reszty przez **$2$** ($10 = 2 \cdot 5$), przez **$5$** ($10 = 5 \cdot 2$) oraz przez **$10$** ($10 = 10 \cdot 1$). Oznacza to, że wszystkie pełne dziesiątki ($4735 \cdot 10$) **zawsze** rozdadzą się po równo! O tym, czy zostanie reszta, decyduje wyłącznie **ostatnia cyfra** (cyfra jedności):

- **Podzielność przez 10**: ostatnia cyfra to **$0$** (np. $740$, $15\,000$).
- **Podzielność przez 5**: ostatnia cyfra to **$0$ lub $5$** (np. $385$, $740$).
- **Podzielność przez 2** (liczby **parzyste**): ostatnia cyfra to **$0, 2, 4, 6$ lub $8$** (np. $47\,358$, $102$). Liczby zakończone na $1, 3, 5, 7, 9$ to liczby **nieparzyste**.

Dla naszej liczby $47\,358$ odpowiedź z pierwszej grupy mamy błyskawicznie: kończy się na $8$, więc dzieli się przez **$2$**, ale NIE dzieli się przez **$5$** ani przez **$10$**.

## Grupa druga: dwie ostatnie cyfry (przez 4)

A czy przy dzieleniu przez **$4$** wystarczy spojrzeć na ostatnią cyfrę? Sprawdź liczbę **$14$**! Kończy się na $4$, a jednak $14 : 4 = 3\text{ r. }2$ – nie dzieli się! Dlaczego? Bo $10$ **nie** dzieli się przez $4$ ($10 : 4 = 2\text{ r. }2$), więc dziesiątki zostawiają resztę!

```scene
model: matematyka/skrzynie-99
title: Pełne setki i dwie ostatnie cyfry
caption: Przy dzieleniu przez 4 kreska stoi przed dwiema ostatnimi cyframi. Zmieniaj cyfry strzałkami ▲▼.
height: 470
params: { liczba: 14, cecha: '4' }
controls:
  - id: cecha
    label: Dzielimy przez
    type: choice
    options: [{ value: '4', label: '4 (dwie cyfry)' }, { value: '2', label: '2 (jedna cyfra)' }]
    value: '4'
steps:
  - title: Pułapka z 14
    text: '$14$ kończy się na $4$, a jednak $14 : 4 = 3$ r. $2$. Sama ostatnia cyfra nie wystarcza – dziesiątki zostawiają resztę.'
    focus: reszta
    state: { liczba: 14, cecha: '4' }
  - title: Setka dzieli się przez 4
    text: '$100 = 4 \cdot 25$. W $47\,358$ jest $473$ pełnych setek – one zawsze rozdzielą się na $4$.'
    focus: pelne
    state: { liczba: 47358, cecha: '4' }
  - title: Końcówka 58
    text: 'Zostaje końcówka $58$: $14$ czwórek i $2$ monety reszty. $47\,358$ nie dzieli się przez $4$.'
    focus: stol
    state: { liczba: 47358, cecha: '4' }
  - title: Końcówka 36
    text: 'W $9136$ końcówka to $36 = 9 \cdot 4$. Wszystkie monety układają się w czwórki – $9136$ dzieli się przez $4$.'
    state: { liczba: 9136, cecha: '4' }
  - title: Dwa zera
    text: 'W $5700$ końcówka to $00$: nie zostaje nic. Każda liczba z dwoma zerami na końcu dzieli się przez $4$.'
    focus: koncowka
    state: { liczba: 5700, cecha: '4' }
parts:
  - id: liczba
    name: Liczba
    text: Kreska oddziela dwie ostatnie cyfry.
  - id: pelne
    name: Pełne setki
    text: '$100 = 4 \cdot 25$, więc pełne setki zawsze dzielą się przez $4$.'
  - id: koncowka
    name: Dwie ostatnie cyfry
    text: Liczba dwucyfrowa z końca – tylko ją sprawdzamy.
  - id: stol
    name: Końcówka w czwórkach
    text: Monety z końcówki ułożone po $4$. Różowe to reszta.
  - id: reszta
    name: Werdykt
    text: Reszta z końcówki to reszta całej liczby z dzielenia przez $4$.
```

Co innego **setka**! Liczba **$100$** dzieli się przez $4$ bez reszty:

$$
100 = 4 \cdot 25
$$

Rozbijmy więc liczbę na **pełne setki** i **dwie ostatnie cyfry**:

$$
47\,358 = 473 \cdot 100 + 58
$$

Wszystkie pełne setki ($473 \cdot 100$) zawsze dzielą się przez $4$! Wystarczy zatem sprawdzić wyłącznie liczbę dwucyfrową utworzoną przez **dwie ostatnie cyfry**:
- w $47\,358$ końcówka to **$58$**; sprawdzamy $58 : 4 = 14\text{ r. }2$ – więc $47\,358$ **nie dzieli się** przez $4$,
- w $9136$ końcówka to **$36$**; $36 : 4 = 9$ – więc $9136$ **dzieli się** przez $4$,
- w $5700$ końcówka to **$00$** (czyli $0$, a $0 : 4 = 0$) – więc każda liczba kończąca się na dwa zera **dzieli się** przez $4$!

```callout
kind: definicja
title: Cecha podzielności przez 4
text: 'Liczba naturalna dzieli się przez $4$ wtedy i tylko wtedy, gdy liczba utworzona z jej **dwóch ostatnich cyfr** dzieli się przez $4$ (w tym także końcówki `00`, `04`, `08`).'
```

## Grupa trzecia: tajemnica sumy cyfr (przez 9 i przez 3)

Być może słyszało się już w szkole zasadę: „aby sprawdzić podzielność przez $9$ lub przez $3$, dodaj wszystkie cyfry liczby”. Na pierwszy rzut oka brzmi to jak magiczna sztuczka! Dlaczego dodawanie cyfr z różnych rzędów (setek, dziesiątek i jedności!) miałoby dawać odpowiedź?

Wyobraź sobie **342 złote monety**, które trzeba podzielić równo między **9 piratów**. Monety są zapakowane dokładnie tak, jak mówi system dziesiątkowy: **3 skrzynie po 100 monet**, **4 worki po 10 monet** i **2 luźne monety**.

```scene
model: matematyka/skrzynie-99
title: Skrzynie 99 + 1
caption: Kliknij skrzynie albo przesuń suwak „Etap”. Strzałki ▲▼ zmieniają cyfry – na stole zawsze zostaje suma cyfr.
height: 470
params: { liczba: 342, cecha: '9', etap: 0 }
controls:
  - id: cecha
    label: Dzielimy przez
    type: choice
    options: [{ value: '9', label: '9 piratów' }, { value: '3', label: '3 piratów' }]
    value: '9'
  - { id: etap, label: Etap, type: slider, min: 0, max: 2, step: 1, value: 0 }
steps:
  - title: Spakowane monety
    text: '$342$ monety: $3$ skrzynie po $100$, $4$ worki po $10$ i $2$ luźne monety.'
    focus: skrzynie
    state: { liczba: 342, cecha: '9', etap: 0 }
  - title: 99 + 1 i 9 + 1
    text: 'Każdą skrzynię rozbijamy na $99 + 1$, każdy worek na $9 + 1$. $99$ i $9$ od razu rozdajemy równo dziewięciu piratom.'
    focus: rozklad
    state: { liczba: 342, cecha: '9', etap: 1 }
  - title: Co zostało na stole?
    text: 'Z każdej skrzyni i z każdego worka zostaje po $1$ monecie, do tego $2$ luźne. Na stole leży $3 + 4 + 2 = 9$ – **suma cyfr**.'
    focus: stol
    state: { liczba: 342, cecha: '9', etap: 1 }
  - title: Rozdajemy resztę
    text: '$9$ monet to jedna pełna dziewiątka, nic nie zostaje. Więc $342$ dzieli się przez $9$.'
    focus: reszta
    state: { liczba: 342, cecha: '9', etap: 2 }
  - title: Trzech piratów
    text: '$99 = 3 \cdot 33$ i $9 = 3 \cdot 3$ dzielą się też przez $3$. Znów decyduje suma cyfr: $9$ monet to trzy trójki.'
    state: { liczba: 342, cecha: '3', etap: 2 }
  - title: Naklejki Bartka i Leny
    text: 'W $47\,358$ większe rzędy to większe skrzynie ($1000 = 999 + 1$). Na stole: $4 + 7 + 3 + 5 + 8 = 27$ – trzy dziewiątki.'
    state: { liczba: 47358, cecha: '9', etap: 2 }
  - title: Przez 3, ale nie przez 9
    text: 'Dla $51$ na stole leży $5 + 1 = 6$ monet: dwie trójki, ale ani jednej pełnej dziewiątki. Przełącz piratów i sprawdź.'
    state: { liczba: 51, cecha: '9', etap: 2 }
parts:
  - id: liczba
    name: Liczba
    text: Kolory cyfr to rzędy – te same co kolory skrzyń i worków.
  - id: skrzynie
    name: Skrzynie i worki
    text: Setki to skrzynie po $100$, dziesiątki – worki po $10$. Kliknij, żeby przejść do następnego etapu.
  - id: rozklad
    name: 99 + 1
    text: 'Każdy pełny rząd to „dziewiątki” i jedna moneta: $10 = 9 + 1$, $100 = 99 + 1$, $1000 = 999 + 1$.'
  - id: stol
    name: Stół
    text: Monety, których nie dało się rozdać od razu – zawsze tyle, ile wynosi suma cyfr.
  - id: reszta
    name: Werdykt
    text: Reszta ze stołu to reszta całej liczby z dzielenia przez $9$ (albo przez $3$).
```

```steps
title: Dlaczego suma cyfr naprawdę działa dla 9 i 3?
steps:
  - icon: 💰
    text: 'Otwieramy **skrzynie po 100 monet**: każdą setkę rozbijamy jako **$100 = 99 + 1$**. Z każdej skrzyni $99$ monet od razu rozdajemy równo między $9$ piratów (po $11$ monet), a ze skrzyni zostaje dokładnie **$1$ moneta**! Z $3$ skrzyń zostają **$3$ monety**.'
  - icon: 🎒
    text: 'Otwieramy **worki po 10 monet**: każdą dziesiątkę rozbijamy jako **$10 = 9 + 1$**. Z każdego worka $9$ monet rozdajemy równo (po $1$ monecie), a z worka zostaje dokładnie **$1$ moneta**! Z $4$ worków zostają **$4$ monety**.'
  - icon: 🪙
    text: 'Dokładamy **$2$ luźne monety** jedności. Ile nierozdanych monet leży teraz na stole? Dokładnie **$3 + 4 + 2 = 9$** – czyli **suma cyfr** liczby $342$!'
  - icon: ✨
    text: 'Skoro pozostałe $9$ monet dzieli się równo przez $9$, cała liczba $342$ dzieli się przez $9$! I tak samo działa to dla tysięcy ($1000 = 999 + 1$) i jeszcze większych rzędów!'
done: Magia wyjaśniona!
```

Zapiszmy ten sam piękny pomysł krok po kroku:

```derivation
title: 'Dlaczego suma cyfr decyduje o podzielności przez 9 i przez 3?'
intro: 'Rozpiszmy liczbę $342$ tak, aby oddzielić części podzielne przez $9$ i $3$ od pojedynczych monet.'
steps:
  - label: 'Krok 1 – Rozkład liczby na setki, dziesiątki i jedności'
    eq: '342 = 3 \cdot 100 + 4 \cdot 10 + 2'
    op: 'Rozbijamy $100$ na $99 + 1$ oraz $10$ na $9 + 1$'
    why: 'Liczby $99$ i $9$ dzielą się bez reszty zarówno przez $9$, jak i przez $3$, więc łatwo oddzielimy część, która od razu rozda się po równo.'
  - label: 'Krok 2 – Wyodrębnienie dziewiątek i pojedynczych monet'
    eq: '342 = 3 \cdot (99 + 1) + 4 \cdot (9 + 1) + 2'
    op: 'Zbieramy osobno części z dziewiątkami i osobno pozostałe jedynki'
    why: 'Z każdej z $3$ skrzyń zostaje po $1$ monecie ($3$), z każdego z $4$ worków po $1$ monecie ($4$), a do tego dochodzą $2$ luźne monety.'
  - label: 'Krok 3 – Część podzielna i suma cyfr'
    eq: '342 = \underbrace{(3 \cdot 99 + 4 \cdot 9)}_{\text{dzieli się przez } 9 \text{ i przez } 3} + \underbrace{(3 + 4 + 2)}_{\text{suma cyfr}}'
    op: 'Obliczamy sumę cyfr w drugim nawiasie'
    why: 'Pierwsza część zawsze dzieli się przez $9$ i przez $3$, więc o podzielności całej liczby decyduje wyłącznie suma jej cyfr.'
  - label: 'Krok 4 – Sprawdzenie sumy cyfr'
    eq: '3 + 4 + 2 = 9'
result: 'Suma cyfr wynosi $9$, a $9$ dzieli się przez $9$ i przez $3$, więc cała liczba **$342$** dzieli się przez $9$ oraz przez $3$.'
```

A dlaczego ta sama suma cyfr działa również dla **dzielenia przez 3**? Ponieważ $9, 99, 999, 9999, \dots$ dzielą się bez reszty nie tylko przez $9$, lecz także przez **$3$** (np. $9 = 3 \cdot 3$, $99 = 3 \cdot 33$)! Zatem cała pierwsza część sumy zawsze rozda się równo na $3$ części, a o wszystkim znów decyduje sama **suma cyfr**!

Sprawdźmy teraz liczbę naklejek Bartka i Leny – **$47\,358$**:

$$
\text{suma cyfr: } 4 + 7 + 3 + 5 + 8 = 27
$$
- Czy $27$ dzieli się przez $9$? **Tak** ($27 : 9 = 3$)! Więc $47\,358$ dzieli się przez $9$.
- Czy $27$ dzieli się przez $3$? **Tak** ($27 : 3 = 9$)! Więc $47\,358$ dzieli się przez $3$.

```callout
kind: uwaga
title: Relacja między podzielnością przez 9 i przez 3
text: |
  Każda liczba podzielna przez **$9$** dzieli się automatycznie przez **$3$** (bo $9 = 3 \cdot 3$).
  **W drugą stronę to nie działa!** Na przykład liczba $12$ albo $51$ dzieli się przez $3$, ale **nie** dzieli się przez $9$.
```

```callout
kind: wskazowka
title: Bonus – jak błyskawicznie rozpoznać podzielność przez 6?
text: 'Liczba dzieli się przez **$6$** wtedy i tylko wtedy, gdy dzieli się jednocześnie przez **$2$** (jest parzysta) oraz przez **$3$** (suma jej cyfr dzieli się przez $3$). Na przykład $47\,358$ jest parzysta i ma sumę cyfr $27$, więc dzieli się także przez $6$!'
```

## Ściągawka wszystkich sześciu cech

| Dzielnik | Na co patrzysz? | Warunek podzielności | Przykłady (TAK / NIE) |
| :---: | :--- | :--- | :--- |
| **$2$** | ostatnia cyfra | cyfra parzysta: $0, 2, 4, 6, 8$ | $734$ (TAK), $735$ (NIE) |
| **$5$** | ostatnia cyfra | $0$ lub $5$ | $815$ (TAK), $814$ (NIE) |
| **$10$** | ostatnia cyfra | $0$ | $290$ (TAK), $295$ (NIE) |
| **$4$** | dwie ostatnie cyfry | tworzą liczbę podzielną przez $4$ | $1328$ (TAK, bo $28 : 4 = 7$), $1318$ (NIE) |
| **$3$** | suma wszystkich cyfr | suma cyfr dzieli się przez $3$ | $513$ (TAK, suma $9$), $514$ (NIE, suma $10$) |
| **$9$** | suma wszystkich cyfr | suma cyfr dzieli się przez $9$ | $648$ (TAK, suma $18$), $642$ (NIE, suma $12$) |

## Poćwicz w praktyce

```match
title: Połącz liczbę z cechą, którą spełnia (wybierz najdokładniejszy opis)
pairs:
  - { left: '3420', right: 'Dzieli się przez 2, 3, 4, 5, 9 i 10 naraz' }
  - { left: '513', right: 'Dzieli się przez 3 i 9, ale jest nieparzysta' }
  - { left: '716', right: 'Dzieli się przez 2 i 4, ale nie przez 3' }
  - { left: '425', right: 'Dzieli się przez 5, ale nie przez 2 ani 10' }
  - { left: '219', right: 'Dzieli się przez 3, ale nie dzieli się przez 9' }
  - { left: '130', right: 'Dzieli się przez 2, 5 i 10, ale nie przez 4' }
```

```reveal
title: Zadanie 1 – pełny rentgen liczby 54 720
prompt: 'Sprawdź bez dzielenia pisemnego, przez które z liczb $2, 3, 4, 5, 9, 10$ dzieli się liczba $54\,720$.'
hint: 'Sprawdź ostatnią cyfrę, dwie ostatnie cyfry oraz sumę wszystkich pięciu cyfr.'
steps:
  - label: 'Krok 1 – Podzielność przez $2$, $5$ i $10$ (ostatnia cyfra)'
    text: 'Sprawdzamy ostatnią cyfrę liczby $54\,720$ – jest nią **$0$**.'
    eq: '54\,720 = 5472 \cdot 10 + 0'
    note: 'Zero na końcu oznacza podzielność przez **$2$**, przez **$5$** oraz przez **$10$**.'
  - label: 'Krok 2 – Podzielność przez $4$ (dwie ostatnie cyfry)'
    text: 'Dwie ostatnie cyfry tworzą liczbę **$20$**. Sprawdzamy, czy dzieli się przez $4$:'
    eq: '20 : 4 = 5'
    note: 'Dzielenie daje wynik bez reszty, więc $54\,720$ dzieli się przez **$4$**.'
  - label: 'Krok 3 – Podzielność przez $3$ i przez $9$ (suma cyfr)'
    text: 'Obliczamy sumę wszystkich pięciu cyfr:'
    eq: '5 + 4 + 7 + 2 + 0 = 18'
    op: 'Sprawdzamy podzielność sumy cyfr przez $3$ oraz przez $9$'
    why: 'O podzielności całej liczby przez $3$ i przez $9$ decyduje dokładnie suma jej cyfr.'
  - eq: '18 : 3 = 6 \quad \text{oraz} \quad 18 : 9 = 2'
result: 'Liczba **$54\,720$** dzieli się przez **wszystkie sześć** liczb: $2, 3, 4, 5, 9$ i $10$!'
```

```reveal
title: Zadanie 2 – zagadki z brakującą cyfrą
prompt: |
  W czterocyfrowej liczbie $47\square 2$ zakryto cyfrę dziesiątek. Jakie cyfry można wpisać w puste miejsce $\square$, aby liczba była podzielna:
  a) przez $3$,
  b) przez $4$,
  c) jednocześnie przez $3$ i przez $4$?
hint: 'W a) policz najpierw sumę znanych cyfr $4 + 7 + 2 = 13$. W b) wypisz dwucyfrowe końcówki $\square 2$, które dzielą się przez $4$.'
steps:
  - label: 'Podpunkt a) – Suma cyfr dla podzielności przez $3$'
    eq: '4 + 7 + \square + 2 = 13 + \square'
    op: 'Szukamy wielokrotności liczby $3$ od $13$ do $22$'
    why: 'W puste miejsce możemy wpisać cyfrę od $0$ do $9$, więc suma $13 + \square$ mieści się między $13$ a $22$.'
  - eq: '13 + \square = 15,\; 18 \text{ lub } 21'
    op: 'Odejmujemy $13$, aby wyznaczyć pasujące cyfry'
    why: 'Sprawdzamy, ile brakuje od $13$ do każdej pasującej wielokrotności trójki ($15 - 13 = 2$, $18 - 13 = 5$, $21 - 13 = 8$).'
  - eq: '\square = 2,\; 5 \text{ lub } 8'
    note: 'Otrzymujemy liczby: $4722$, $4752$ oraz $4782$.'
  - label: 'Podpunkt b) – Dwie ostatnie cyfry dla podzielności przez $4$'
    text: 'Spośród dwucyfrowych końcówek $02, 12, 22, 32, 42, 52, 62, 72, 82, 92$ wybieramy te, które dzielą się przez $4$:'
    eq: '12,\; 32,\; 52,\; 72,\; 92'
    op: 'Odczytujemy cyfry dziesiątek z pasujących końcówek'
    why: 'Tylko te pięć liczb dzieli się przez $4$ bez reszty.'
  - eq: '\square = 1,\; 3,\; 5,\; 7 \text{ lub } 9'
  - label: 'Podpunkt c) – Podzielność jednocześnie przez $3$ i przez $4$'
    text: 'Szukamy cyfry wspólnej dla obu list ($2, 5, 8$ oraz $1, 3, 5, 7, 9$):'
    eq: '\square = 5'
result: 'a) **$2, 5$ lub $8$**, b) **$1, 3, 5, 7$ lub $9$**, c) jedyną wspólną cyfrą jest **$5$** (liczba **$4752$**).'
```

```reveal
title: Zadanie 3 – reszta z dzielenia bez dzielenia!
prompt: 'Czy wiesz, że za pomocą sumy cyfr można też wyznaczyć **resztę** z dzielenia przez $9$? Użyj pomysłu ze skrzyniami ($100 = 99 + 1$) i workami ($10 = 9 + 1$), aby bez dzielenia pisemnego podać resztę z dzielenia liczby $524$ przez $9$.'
hint: 'Dodaj cyfry liczby $524$ i podziel tę małą sumę przez $9$.'
steps:
  - label: 'Krok 1 – Rozkładamy $524$ na setki, dziesiątki i jedności'
    eq: '524 = 5 \cdot 100 + 2 \cdot 10 + 4'
    op: 'Zapisujemy $100 = 99 + 1$ oraz $10 = 9 + 1$'
    why: 'Chcemy oddzielić pełne dziewiątki od pojedynczych monet, które mogą zostawić resztę.'
  - eq: '524 = 5 \cdot (99 + 1) + 2 \cdot (9 + 1) + 4'
    op: 'Zbieramy osobno część podzielną przez $9$ i osobno sumę cyfr'
    why: 'Pierwsza część ($5 \cdot 99 + 2 \cdot 9$) rozda się równo bez żadnej reszty.'
  - eq: '524 = (5 \cdot 99 + 2 \cdot 9) + (5 + 2 + 4)'
    op: 'Obliczamy sumę cyfr z drugiego nawiasu'
    why: 'Tyle monet zostaje na stole do dalszego podziału między $9$ osób.'
  - label: 'Krok 2 – Dzielimy sumę cyfr przez $9$'
    eq: '5 + 2 + 4 = 11'
    op: 'Z $11$ monet rozdajemy jeszcze jedną pełną dziewiątkę'
    why: 'W liczbie $11$ mieści się jedna dziewiątka i zostaje mała reszta.'
  - eq: '11 = 1 \cdot 9 + 2'
    note: 'Sprawdzenie całej liczby: $58 \cdot 9 = 522$, a $522 + 2 = 524$.'
result: 'Reszta z dzielenia liczby $524$ przez $9$ wynosi **$2$**.'
```

## Sprawdź się

```quiz
title: Cechy podzielności
questions:
  - question: 'Która z poniższych liczb dzieli się przez 4?'
    options:
      - text: '7536'
        correct: true
      - text: '4814'
        feedback: 'Ostatnia cyfra 4 nie wystarcza! Sprawdzamy dwie ostatnie cyfry: $14$ nie dzieli się przez $4$.'
      - text: '9250'
        feedback: 'Dwie ostatnie cyfry to $50$, a $50 : 4 = 12\text{ r. }2$.'
      - text: '3122'
        feedback: 'Dwie ostatnie cyfry to $22$, a $22$ nie dzieli się przez $4$.'
    explanation: 'W liczbie $7536$ dwie ostatnie cyfry tworzą $36$, a $36 : 4 = 9$ bez reszty.'
  - question: 'Dlaczego przy sprawdzaniu podzielności przez 9 działa suma cyfr liczby?'
    options:
      - text: 'Ponieważ 10 = 9 + 1, 100 = 99 + 1, 1000 = 999 + 1, więc z każdej potęgi dziesiątki po podziale przez 9 zostaje reszta 1.'
        correct: true
      - text: 'Ponieważ każda cyfra w zapisie dziesiątkowym ma taką samą wartość.'
        feedback: 'Cyfry w różnych rzędach mają różne wartości (setki, dziesiątki, jedności), ale każda setka, dziesiątka czy tysiąc po zabraniu wielokrotności 9 zostawia po 1!'
      - text: 'Ponieważ wszystkie liczby kończące się na 9 dzielą się przez 9.'
        feedback: 'Sprawdź liczbę 19 – kończy się na 9, a nie dzieli się przez 9!'
      - text: 'Ponieważ 9 jest największą cyfrą, więc każda wielokrotność ma parzystą sumę cyfr.'
    explanation: 'Z każdego $10$ zostaje $1$ (bo $10 = 9 + 1$), z każdego $100$ też zostaje $1$ (bo $100 = 99 + 1$). Suma wszystkich pozostałych jedynek jest równa sumie cyfr liczby!'
  - question: 'Która z liczb dzieli się przez 3, ale NIE dzieli się przez 9?'
    options:
      - text: '417'
        correct: true
      - text: '531'
        feedback: 'Suma cyfr $5 + 3 + 1 = 9$, więc $531$ dzieli się również przez $9$.'
      - text: '605'
        feedback: 'Suma cyfr $6 + 0 + 5 = 11$ nie dzieli się ani przez $3$, ani przez $9$.'
      - text: '828'
        feedback: 'Suma cyfr $8 + 2 + 8 = 18$ dzieli się także przez $9$.'
    explanation: 'W liczbie $417$ suma cyfr to $4 + 1 + 7 = 12$. Liczba $12$ dzieli się przez $3$, ale nie przez $9$.'
  - question: 'Jaką cyfrę trzeba wpisać zamiast gwiazdki w liczbie $3\ast 5$, aby była ona podzielna przez 9?'
    options:
      - text: '1'
        correct: true
      - text: '4'
        feedback: 'Dla $4$ suma cyfr wynosi $3 + 4 + 5 = 12$, co dzieli się przez $3$, ale nie przez $9$.'
      - text: '7'
        feedback: 'Dla $7$ suma cyfr wynosi $3 + 7 + 5 = 15$, co nie dzieli się przez $9$.'
      - text: '9'
        feedback: 'Dla $9$ suma cyfr wynosi $3 + 9 + 5 = 17$, co nie dzieli się przez $9$.'
    explanation: 'Suma znanych cyfr to $3 + 5 = 8$. Najbliższa wielokrotność $9$ to $9$, więc brakuje cyfry $1$ (liczba $315$).'
  - question: 'Zaznacz WSZYSTKIE liczby, które dzielą się jednocześnie przez 2, przez 3 i przez 5.'
    multiple: true
    options:
      - text: '120'
        correct: true
      - text: '450'
        correct: true
      - text: '315'
        feedback: '$315$ dzieli się przez $3$ i $5$, ale jest nieparzysta (nie dzieli się przez $2$).'
      - text: '260'
        feedback: '$260$ dzieli się przez $2$ i $5$, ale suma cyfr $2 + 6 + 0 = 8$ nie dzieli się przez $3$.'
    explanation: 'Liczba podzielna przez $2$ i $5$ musi kończyć się na $0$, a podzielna przez $3$ musi mieć sumę cyfr podzielną przez $3$. Oba warunki spełniają $120$ (suma $3$) i $450$ (suma $9$).'
```

## Podsumowanie

- **Przez 2, 5 i 10** decyduje **ostatnia cyfra** (bo $10$ dzieli się przez $2$, $5$ i $10$): odpowiednio cyfra parzysta, $0$ lub $5$, samo $0$.
- **Przez 4** decydują **dwie ostatnie cyfry** (bo $100 = 4 \cdot 25$ dzieli się przez $4$, ale samo $10$ nie).
- **Przez 3 i 9** decyduje **suma wszystkich cyfr** liczby – ponieważ $10 = 9 + 1$, $100 = 99 + 1$, $1000 = 999 + 1$, a $9, 99, 999, \dots$ dzielą się zarówno przez $9$, jak i przez $3$.
- Każda liczba podzielna przez $9$ dzieli się przez $3$, a każda podzielna przez $10$ dzieli się przez $2$ i przez $5$ (ale w drugą stronę to nie zawsze działa!).
