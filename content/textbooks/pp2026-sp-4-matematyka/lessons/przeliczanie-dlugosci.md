---
title: Przeliczamy jednostki długości
requirements: ["kl4-6.2.2"]
minutes: 45
status: szkic
goals:
  - przeliczysz długości z większej jednostki na mniejszą i z mniejszej na większą,
  - zapiszesz wyrażenia dwumianowane w jednej jednostce i odwrotnie,
  - porównasz i dodasz długości podane w różnych jednostkach.
keywords: [przeliczanie jednostek, zamiana jednostek, wyrażenia dwumianowane, milimetr, centymetr, decymetr, metr, kilometr]
---

## Kto skoczył dalej?

Na lekcji wychowania fizycznego klasa skakała w dal z miejsca. Nauczyciel zapisał dwa wyniki: Kacper skoczył **2 m 15 cm**, a Pola **208 cm**. Kacper spojrzał na tablicę i zawahał się: „Liczba 208 wygląda na dużą, czy Pola mnie pokonała?”

Żeby uczciwie porównać dwa wyniki, oba muszą być podane **w tej samej jednostce**. Metr to przecież $100\text{ cm}$, więc $2\text{ m}$ to $200\text{ cm}$. Gdy dodamy jeszcze $15\text{ cm}$, dostaniemy $215\text{ cm}$. Teraz wszystko widać jak na dłoni: $215\text{ cm} > 208\text{ cm}$, więc Kacper skoczył o $7\text{ cm}$ dalej!

## Banknot i monety – sekret przeliczania

Wiele osób myli się przy przeliczaniu jednostek: mnożyć czy dzielić? Jest na to bardzo prosty obrazek w głowie.

Wyobraź sobie, że wymieniasz jeden banknot **100 zł** na monety po **1 zł**. Pieniędzy masz dokładnie tyle samo, ale **mniejszych sztuk jest znacznie więcej** (aż 100 monet zamiast 1 banknotu). W drugą stronę: gdy 100 monet zamieniasz na banknoty, dostajesz **mniej** banknotów (tylko 1).

Z jednostkami długości jest identycznie!

```scene
model: matematyka/tablica-jednostek
title: Przeliczamy w tablicy jednostek
caption: Długość leży w tablicy i się nie zmienia. Kliknij nazwę innej jednostki – przecinek przeskoczy, a puste miejsca wypełnią zera.
height: 450
params: { uklad: dlugosc }
controls:
  - { id: miarka, label: Pasek-linijka, type: toggle, value: true }
steps:
  - title: Skok Kacpra
    text: '$2\text{ m }15\text{ cm}$: dwójka stoi w kolumnie m, piętnastka – w kolumnach dm i cm. Czytamy w centymetrach: **215 cm**.'
    state: { zakres: m-cm, wartosc: 215, w: cm, jednostka: cm, para: m-cm }
  - title: Skok Poli
    text: '**208 cm** to $2\text{ m }8\text{ cm}$ – w kolumnie dm jest zero. $208 < 215$, więc Kacper skoczył dalej.'
    state: { zakres: m-cm, wartosc: 208, w: cm, jednostka: cm, para: m-cm }
  - title: Na mniejszą – mnożymy
    text: '**4 m** czytane w centymetrach: przecinek przeskakuje o dwie kolumny w prawo, dochodzą dwa zera – $4 \cdot 100 = 400$ cm.'
    state: { zakres: m-mm, wartosc: 4, w: m, jednostka: cm, para: "" }
  - title: Na większą – dzielimy
    text: '**70 mm** czytane w centymetrach: przecinek przeskakuje o jedną kolumnę w lewo – $70 : 10 = 7$ cm.'
    state: { zakres: cm-mm, wartosc: 70, w: mm, jednostka: cm, para: "" }
  - title: Ukryte zero
    text: '$3\text{ m }5\text{ cm}$: piątka stoi w kolumnie cm, a w dm – zero. To **305 cm**, nie 35 cm.'
    state: { zakres: m-cm, wartosc: 305, w: cm, jednostka: cm, para: m-cm }
  - title: Kilometry i metry
    text: '$2\text{ km }70\text{ m}$: między km a m są dwie kolumny – setki metrów to zero. Razem **2070 m**.'
    state: { zakres: km-m, wartosc: 2070, w: m, jednostka: m, para: km-m }
parts:
  - id: tablica
    name: Tablica jednostek
    text: 'Każda kolumna jest 10 razy większa od kolumny po prawej: skok o jedną kolumnę to $\cdot 10$ albo $: 10$.'
  - id: przecinek
    name: Przecinek
    text: 'Na mniejszą jednostkę przecinek idzie w prawo (liczba rośnie), na większą – w lewo (liczba maleje).'
  - id: odczyt
    name: Odczyt
    text: 'Wyrażenie dwumianowane i ta sama długość w jednej jednostce.'
```

```steps
title: Kiedy mnożymy, a kiedy dzielimy?
steps:
  - icon: 🔽
    title: Z większej jednostki na mniejszą → MNOŻYMY
    text: 'Zamieniasz **metr** na drobniejsze **centymetry**. Centymetr jest $100$ razy mniejszy, więc zmieści się ich $100$ razy więcej. Przykład: dla $4\text{ m}$ liczymy $4 \cdot 100\text{ cm} = 400\text{ cm}$.'
  - icon: 🔼
    title: Z mniejszej jednostki na większą → DZIELIMY
    text: 'Pakujesz drobne **milimetry** w większe **centymetry** (po $10$ w każdym). Paczek będzie $10$ razy mniej, więc dzielimy przez $10$. Przykład: dla $70\text{ mm}$ liczymy $70 : 10 = 7$, czyli **$7\text{ cm}$**.'
  - icon: 🪜
    title: Drabinka przeliczników
    text: 'Zapamiętaj skoki między sąsiadami: $\text{km} \xrightarrow{\cdot 1000} \text{m} \xrightarrow{\cdot 10} \text{dm} \xrightarrow{\cdot 10} \text{cm} \xrightarrow{\cdot 10} \text{mm}$. W drugą stronę dzielimy przez te same liczby!'
  - icon: 🦘
    title: Skoki o kilka szczebli
    text: 'Z metrów od razu na centymetry to dwa skoki po 10, czyli razem $\cdot 100$ ($1\text{ m} = 100\text{ cm}$). Z metrów na milimetry to trzy skoki po 10, czyli $\cdot 1000$ ($1\text{ m} = 1000\text{ mm}$).'
done: Logiczne i proste!
```

```callout
kind: zapamietaj
title: Jedna prosta zasada
text: '**Mniejsza jednostka = większa liczba** (mnożymy). **Większa jednostka = mniejsza liczba** (dzielimy). Po każdym przeliczeniu spójrz na wynik i spytaj: czy to ma sens?'
```

## Wyrażenia dwumianowane i pułapka z zerem

Zapis taki jak **3 m 45 cm** albo **2 km 300 m** używa jednocześnie dwóch jednostek. Nazywamy go **wyrażeniem dwumianowanym**. Jak zamienić go na jedną jednostkę i jak wrócić z powrotem?

```derivation
title: 'Przykład 1 – zamiana na jedną jednostkę'
parts:
  - task: '3\text{ m } 45\text{ cm} = \ ?\text{ cm}'
    idea: 'Zamień metry na centymetry – $1\text{ m} = 100\text{ cm}$ – i dodaj pozostałe centymetry.'
    steps:
      - eq: '3\text{ m } 45\text{ cm} = 300\text{ cm} + 45\text{ cm}'
        op: 'Dodajemy centymetry'
    final: '3\text{ m } 45\text{ cm} = 345\text{ cm}'
  - task: '2\text{ km } 70\text{ m} = \ ?\text{ m}'
    idea: 'Zamień kilometry na metry – $1\text{ km} = 1000\text{ m}$ – i dodaj pozostałe metry.'
    steps:
      - eq: '2\text{ km } 70\text{ m} = 2000\text{ m} + 70\text{ m}'
        op: 'Dodajemy metry'
        why: 'Uważaj na rząd setek: w $70$ nie ma setek, więc zostaje tam zero – $2000 + 70 = 2070$, a nie $2700$.'
    final: '2\text{ km } 70\text{ m} = 2070\text{ m}'
```

```derivation
title: 'Przykład 2 – zamiana na dwie jednostki'
parts:
  - task: '428\text{ cm} = \ ?\text{ m } ?\text{ cm}'
    idea: 'Każde $100\text{ cm}$ to pełny metr. Oddziel pełne setki centymetrów od reszty.'
    steps:
      - eq: '428\text{ cm} = 400\text{ cm} + 28\text{ cm}'
        op: 'Zamieniamy $400\text{ cm}$ na $4\text{ m}$'
    final: '428\text{ cm} = 4\text{ m } 28\text{ cm}'
  - task: '3500\text{ m} = \ ?\text{ km } ?\text{ m}'
    idea: 'Każde $1000\text{ m}$ to pełny kilometr. Oddziel pełne tysiące metrów od reszty.'
    steps:
      - eq: '3500\text{ m} = 3000\text{ m} + 500\text{ m}'
        op: 'Zamieniamy $3000\text{ m}$ na $3\text{ km}$'
    final: '3500\text{ m} = 3\text{ km } 500\text{ m}'
  - task: '86\text{ mm} = \ ?\text{ cm } ?\text{ mm}'
    idea: 'Każde $10\text{ mm}$ to $1\text{ cm}$. Oddziel pełne dziesiątki milimetrów od reszty.'
    steps:
      - eq: '86\text{ mm} = 80\text{ mm} + 6\text{ mm}'
        op: 'Zamieniamy $80\text{ mm}$ na $8\text{ cm}$'
    final: '86\text{ mm} = 8\text{ cm } 6\text{ mm}'
```

```callout
kind: uwaga
title: Uważaj na ukryte zera!
text: |
  Ile centymetrów to **3 m 5 cm**? Nie $35\text{ cm}$! Ponieważ $3\text{ m} = 300\text{ cm}$, po dodaniu $5\text{ cm}$ dostajemy **$305\text{ cm}$**.

  Podobnie dla **4 km 20 m**: $4\text{ km} = 4000\text{ m}$, więc po dodaniu $20\text{ m}$ otrzymujemy **$4020\text{ m}$**, a nie $420\text{ m}$!
```

## Połówki i ćwiartki w jednostkach długości

Znasz już ułamki zwykłe, więc bez problemu poradzisz sobie z codziennymi określeniami takimi jak „pół metra” czy „ćwierć kilometra”.

| Zapis z ułamkiem | Jak policzyć? | Wynik |
|---|---|---|
| $\frac{1}{2}\text{ cm}$ | $10\text{ mm} : 2$ | **$5\text{ mm}$** |
| $\frac{1}{2}\text{ dm}$ | $10\text{ cm} : 2$ | **$5\text{ cm}$** |
| $\frac{1}{2}\text{ m}$ | $100\text{ cm} : 2$ | **$50\text{ cm}$** |
| $\frac{1}{4}\text{ m}$ | $100\text{ cm} : 4$ | **$25\text{ cm}$** |
| $\frac{3}{4}\text{ m}$ | $3 \cdot 25\text{ cm}$ | **$75\text{ cm}$** |
| $\frac{1}{2}\text{ km}$ | $1000\text{ m} : 2$ | **$500\text{ m}$** |
| $\frac{1}{4}\text{ km}$ | $1000\text{ m} : 4$ | **$250\text{ m}$** |

## Dodajemy i porównujemy długości

Gdy dodajesz albo odejmujesz długości w różnych jednostkach, **najpierw sprowadź je do wspólnej jednostki** – zwykle najwygodniej do mniejszej z nich.

```derivation
title: 'Przykład – dodajemy długości wstążek Leny'
task: '1\text{ m } 60\text{ cm} + 85\text{ cm}'
idea: 'Najpierw sprowadź obie długości do wspólnej jednostki – do centymetrów. Dopiero potem dodawaj.'
steps:
  - eq: '1\text{ m } 60\text{ cm} = 160\text{ cm}'
    op: 'Dodajemy oba kawałki'
  - eq: '160\text{ cm} + 85\text{ cm} = 245\text{ cm}'
    op: 'Wydzielamy $2$ pełne metry'
  - eq: '245\text{ cm} = 2\text{ m } 45\text{ cm}'
final: '1\text{ m } 60\text{ cm} + 85\text{ cm} = 2\text{ m } 45\text{ cm}'
```

## Twoja kolej

```match
title: Połącz równe długości
pairs:
  - { left: '3 m 5 cm', right: '305 cm' }
  - { left: '3 m 50 cm', right: '35 dm' }
  - { left: '35 cm', right: '350 mm' }
  - { left: '3 km 50 m', right: '3050 m' }
  - { left: '3500 m', right: '3 km 500 m' }
```

```order
title: Od najkrótszej do najdłuższej
task: Zamień w myślach wszystko na centymetry i ułóż długości od najkrótszej do najdłuższej.
items:
  - '95 cm'
  - '1 m 5 cm'
  - '12 dm'
  - '1500 mm'
  - '2 m'
```

```reveal
title: Zadanie 1 – zawody rowerowe
prompt: 'Trasa wyścigu rowerowego ma długość 3 km. Filip przejechał już 1 km 750 m. Ile metrów zostało mu jeszcze do mety?'
hint: Zamień obie długości na metry, a potem odejmij.
idea: 'Zamień obie długości na metry – odejmować można tylko długości w tej samej jednostce.'
steps:
  - eq: '3\text{ km} = 3000\text{ m}'
    op: 'Teraz przejechany odcinek'
  - eq: '1\text{ km } 750\text{ m} = 1750\text{ m}'
    op: 'Odejmujemy przejechany odcinek od całej trasy'
  - eq: '3000\text{ m} - 1750\text{ m} = 1250\text{ m}'
    op: 'Wydzielamy pełny kilometr'
final: '\text{do mety zostało } 1250\text{ m} = 1\text{ km } 250\text{ m}'
```

```reveal
title: Zadanie 2 – półka na książki
prompt: 'Na półce o szerokości 1 m stoją dwa pudełka z grami: jedno ma szerokość 32 cm, a drugie 2 dm 5 cm. Czy obok nich zmieści się jeszcze pudełko o szerokości 45 cm?'
hint: Zamień szerokość półki i wszystkich pudełek na centymetry.
idea: 'Zamień wszystkie szerokości na centymetry. Policz, ile miejsca zostało obok dwóch pudełek, i porównaj je z $45\text{ cm}$.'
steps:
  - eq: '1\text{ m} = 100\text{ cm} \quad \text{oraz} \quad 2\text{ dm } 5\text{ cm} = 25\text{ cm}'
    op: 'Dodajemy szerokości dwóch pudełek'
  - eq: '32\text{ cm} + 25\text{ cm} = 57\text{ cm}'
    op: 'Odejmujemy zajęte miejsce od szerokości półki'
  - eq: '100\text{ cm} - 57\text{ cm} = 43\text{ cm}'
    op: 'Porównujemy z szerokością trzeciego pudełka'
final: '43\text{ cm} < 45\text{ cm}'
result: 'Pudełko o szerokości $45\text{ cm}$ **nie zmieści się** – zabraknie $45\text{ cm} - 43\text{ cm} = 2\text{ cm}$!'
```

```reveal
title: Zadanie 3 – ułamki metra
prompt: 'Krawcowa ucięła z beli materiału najpierw $\frac{1}{2}\text{ m}$, a potem jeszcze $\frac{3}{4}\text{ m}$ wstążki. Ile centymetrów wstążki ucięła łącznie? Zapisz wynik także w metrach i centymetrach.'
hint: Ile centymetrów to pół metra, a ile trzy ćwierci metra?
idea: 'Zamień oba kawałki na centymetry, dodaj je, a na koniec wydziel pełny metr.'
steps:
  - eq: '\frac{1}{2}\text{ m} = 50\text{ cm}'
    op: 'Teraz trzy czwarte metra'
    why: 'Jedna czwarta metra to $100\text{ cm} : 4 = 25\text{ cm}$, więc trzy czwarte to $3 \cdot 25\text{ cm} = 75\text{ cm}$.'
  - eq: '\frac{3}{4}\text{ m} = 75\text{ cm}'
    op: 'Dodajemy oba kawałki'
  - eq: '50\text{ cm} + 75\text{ cm} = 125\text{ cm}'
    op: 'Wydzielamy pełny metr'
final: '\frac{1}{2}\text{ m} + \frac{3}{4}\text{ m} = 125\text{ cm} = 1\text{ m } 25\text{ cm}'
```

## Sprawdź się

```quiz
title: Przeliczanie jednostek długości
questions:
  - question: Ile milimetrów to 7 cm 4 mm?
    options:
      - text: '74 mm'
        correct: true
      - text: '704 mm'
        feedback: W jednym centymetrze jest 10 mm, a nie 100 mm.
      - text: '11 mm'
        feedback: Nie wolno dodawać centymetrów i milimetrów bez zamiany na wspólną jednostkę.
      - text: '740 mm'
    explanation: |
      Najpierw zamieniamy centymetry na milimetry ($1\text{ cm} = 10\text{ mm}$):

      $$
      7\text{ cm} = 70\text{ mm}
      $$

      Następnie dodajemy pozostałe milimetry:

      $$
      70\text{ mm} + 4\text{ mm} = 74\text{ mm}
      $$
  - question: Ile centymetrów ma odcinek o długości 5 m 8 cm?
    options:
      - text: '508 cm'
        correct: true
      - text: '58 cm'
        feedback: Pułapka z zerem! 5 m to 500 cm, a nie 50 cm.
      - text: '580 cm'
        feedback: 580 cm to 5 m 80 cm.
      - text: '5008 cm'
  - question: Która z tych długości jest największa?
    options:
      - text: '2 km 100 m'
        correct: true
      - text: '2050 m'
        feedback: 2050 m to 2 km 50 m.
      - text: '2000 m'
        feedback: 2000 m to równe 2 km.
      - text: '1 km 990 m'
    explanation: |
      Zamieniamy wyrażenia dwumianowane na metry:

      $$
      2\text{ km } 100\text{ m} = 2100\text{ m}
      $$

      $$
      1\text{ km } 990\text{ m} = 1990\text{ m}
      $$

      Po porównaniu wszystkich czterech wyników ($2100\text{ m}$, $2050\text{ m}$, $2000\text{ m}$ i $1990\text{ m}$) widać, że największa długość to **$2\text{ km } 100\text{ m}$**.
  - question: Ile metrów to $\frac{3}{4}$ kilometra?
    options:
      - text: '750 m'
        correct: true
      - text: '250 m'
        feedback: 250 m to jedna czwarta kilometra, a pytamy o trzy czwarte.
      - text: '340 m'
      - text: '500 m'
        feedback: 500 m to pół kilometra.
  - question: Zaznacz wszystkie poprawne równości.
    multiple: true
    options:
      - text: '40 dm = 4 m'
        correct: true
      - text: '600 mm = 60 cm'
        correct: true
      - text: '2 m 3 dm = 230 cm'
        correct: true
      - text: '3 km 40 m = 3400 m'
        feedback: 3 km 40 m to 3000 m + 40 m = 3040 m.
```

## Podsumowanie

- Zamieniając **większą jednostkę na mniejszą**, **mnożymy** (drobnych kawałków jest więcej). Zamieniając **mniejszą na większą**, **dzielimy** (większych paczek jest mniej).
- Wyrażenia dwumianowane rozbijamy na sumę i pilnujemy zer: $3\text{ m } 5\text{ cm} = 305\text{ cm}$, a $4\text{ km } 20\text{ m} = 4020\text{ m}$.
- Zanim porównasz, dodasz albo odejmiesz długości, zamień je na **tę samą jednostkę**.
- Przydatne ułamki w głowie: $\frac{1}{2}\text{ m} = 50\text{ cm}$, $\frac{1}{4}\text{ m} = 25\text{ cm}$, $\frac{1}{2}\text{ km} = 500\text{ m}$, $\frac{1}{4}\text{ km} = 250\text{ m}$.
