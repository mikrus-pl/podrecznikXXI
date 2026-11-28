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
    text: 'Zamieniasz **metr** na drobniejsze **centymetry**. Centymetr jest 100 razy mniejszy, więc zmieści się ich 100 razy więcej. Przykład: $4\text{ m} = 4 \cdot 100\text{ cm} = \mathbf{400\text{ cm}}$.'
  - icon: 🔼
    title: Z mniejszej jednostki na większą → DZIELIMY
    text: 'Pakujesz drobne **milimetry** w większe **centymetry** (po 10 w każdym). Paczek będzie 10 razy mniej, więc dzielimy przez 10. Przykład: $70\text{ mm} = 70 : 10\text{ cm} = \mathbf{7\text{ cm}}$.'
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

- **W jedną jednostkę:** rozbijamy i dodajemy.
  $$3\text{ m } 45\text{ cm} = 300\text{ cm} + 45\text{ cm} = 345\text{ cm}$$
  $$2\text{ km } 70\text{ m} = 2000\text{ m} + 70\text{ m} = 2070\text{ m}$$
- **Na dwie jednostki:** wyciągamy pełne większe jednostki (dzielenie z resztą albo rozkład na sumę!).
  $$428\text{ cm} = 400\text{ cm} + 28\text{ cm} = 4\text{ m } 28\text{ cm}$$
  $$3500\text{ m} = 3000\text{ m} + 500\text{ m} = 3\text{ km } 500\text{ m}$$
  $$86\text{ mm} = 80\text{ mm} + 6\text{ mm} = 8\text{ cm } 6\text{ mm}$$

```callout
kind: uwaga
title: Uważaj na ukryte zera!
text: 'Ile centymetrów to **3 m 5 cm**? Nie 35 cm! $3\text{ m}$ to $300\text{ cm}$, więc $3\text{ m } 5\text{ cm} = 300\text{ cm} + 5\text{ cm} = \mathbf{305\text{ cm}}$. Podobnie $4\text{ km } 20\text{ m} = 4000\text{ m} + 20\text{ m} = \mathbf{4020\text{ m}}$, a nie 420 m!'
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

Na przykład: Lena ma dwa kawałki wstążki – jeden ma długość `1 m 60 cm`, a drugi `85 cm`. Ile centymetrów wstążki ma razem?
1. Zamieniamy na centymetry: $1\text{ m } 60\text{ cm} = 160\text{ cm}$.
2. Dodajemy: $160\text{ cm} + 85\text{ cm} = 245\text{ cm}$.
3. Możemy zapisać też krócej: $245\text{ cm} = \mathbf{2\text{ m } 45\text{ cm}}$.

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
answer: 'Cała trasa to $3\text{ km} = 3000\text{ m}$. Filip przejechał $1\text{ km } 750\text{ m} = 1750\text{ m}$. Zostało mu $3000\text{ m} - 1750\text{ m} = \mathbf{1250\text{ m}}$, czyli **1 km 250 m**.'
```

```reveal
title: Zadanie 2 – półka na książki
prompt: 'Na półce o szerokości 1 m stoją dwa pudełka z grami: jedno ma szerokość 32 cm, a drugie 2 dm 5 cm. Czy obok nich zmieści się jeszcze pudełko o szerokości 45 cm?'
hint: Zamień szerokość półki i wszystkich pudełek na centymetry.
answer: 'Półka ma $1\text{ m} = 100\text{ cm}$. Dwa pudełka zajmują razem $32\text{ cm} + 25\text{ cm} = 57\text{ cm}$. Wolnego miejsca zostało $100\text{ cm} - 57\text{ cm} = 43\text{ cm}$. Pudełko o szerokości 45 cm **nie zmieści się** – zabraknie 2 cm!'
```

```reveal
title: Zadanie 3 – ułamki metra
prompt: 'Krawcowa ucięła z beli materiału najpierw $\frac{1}{2}\text{ m}$, a potem jeszcze $\frac{3}{4}\text{ m}$ wstążki. Ile centymetrów wstążki ucięła łącznie? Zapisz wynik także w metrach i centymetrach.'
hint: Ile centymetrów to pół metra, a ile trzy ćwierci metra?
answer: '$\frac{1}{2}\text{ m} = 50\text{ cm}$, a $\frac{3}{4}\text{ m} = 75\text{ cm}$. Łącznie krawcowa ucięła $50\text{ cm} + 75\text{ cm} = \mathbf{125\text{ cm}}$, czyli **1 m 25 cm**.'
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
    explanation: '$7\text{ cm} = 70\text{ mm}$, więc $70\text{ mm} + 4\text{ mm} = 74\text{ mm}$.'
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
    explanation: 'Po zamianie na metry mamy: 2100 m, 2050 m, 2000 m oraz 1990 m. Największa to 2100 m = 2 km 100 m.'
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
