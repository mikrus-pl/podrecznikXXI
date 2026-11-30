---
title: "Mierzymy i rysujemy odcinki"
requirements: ["kl4-6.2.1"]
minutes: 45
status: szkic
goals:
  - zmierzysz długość odcinka linijką z dokładnością do milimetra,
  - wyjaśnisz, dlaczego pomiar zaczynamy od kreski 0, a nie od brzegu linijki,
  - narysujesz odcinek o zadanej długości i zamienisz jednostki długości (mm, cm, dm, m, km).
keywords: [długość odcinka, linijka, milimetr, centymetr, decymetr, metr, kilometr, łamana]
---

## Pułapka na początku linijki

Lena i Filip budują karmnik dla ptaków. Muszą przyciąć małą listewkę o długości dokładnie 6 cm. Filip przykłada sam brzeg plastikowej linijki do krawędzi drewna i zaznacza kreskę przy szóstce. Lena przygląda się uważnie i woła: „Stop! Przed zerem jest jeszcze kawałek plastiku!”.

Spójrz na swoją linijkę. Prawie każda linijka ma przed kreską **0** pusty margines o szerokości kilku milimetrów. Ten zapas chroni początek podziałki przed ścieraniem i wyszczerbieniem. Jeśli przyłożysz do odcinka sam brzeg linijki zamiast kreski **0**, wynik będzie fałszywy – odcinek wyjdzie za długi o szerokość tego marginesu!

```scene
model: matematyka/punkty-i-odcinki
title: Przykładamy linijkę
caption: Przesuwaj linijkę (suwakiem albo przeciągając ją). Różowy pasek to margines przed zerem.
height: 420
params: { tryb: linijka, dlugosc: 43 }
controls:
  - { id: przesun, label: Kreska przy punkcie A, type: slider, min: -5, max: 40, step: 1, value: -5, unit: mm }
  - { id: lupa, label: Lupa przy B, type: toggle, value: false }
steps:
  - title: Brzeg zamiast zera
    text: 'Przyłożyliśmy do punktu $A$ sam **brzeg** linijki. Przed zerem jest różowy margines – odczyt przy $B$ wychodzi o 5 mm za mały!'
    focus: margines
    state: { przesun: -5, lupa: false }
  - title: Zero przy A
    text: 'Przesuwamy linijkę tak, żeby kreska **0** stała dokładnie przy punkcie $A$.'
    focus: zero
    state: { przesun: 0, lupa: false }
  - title: Odczyt przy B
    text: 'Patrzymy na $B$ prosto z góry. Najpierw pełne centymetry: 4. Potem małe kreski: 3 milimetry. $|AB| = 4\text{ cm } 3\text{ mm}$.'
    focus: lupa
    state: { przesun: 0, lupa: true }
  - title: Inne przyłożenie
    text: 'A gdy $A$ stoi przy kresce 2? Odczyt przy $B$ to 6 cm 3 mm. Długość to **różnica**: $6\text{ cm } 3\text{ mm} - 2\text{ cm} = 4\text{ cm } 3\text{ mm}$.'
    state: { przesun: 20, lupa: true }
parts:
  - id: margines
    name: Margines przed zerem
    text: 'Pusty pasek plastiku przed kreską 0. Nie mierzymy od niego!'
  - id: zero
    name: Kreska 0
    text: 'Od niej zaczynamy – przykładamy ją do pierwszego końca odcinka.'
  - id: linijka
    name: Linijka
    text: 'Duże kreski z liczbami to centymetry, małe – milimetry. Dłuższa kreska w połowie to 5 mm.'
  - id: lupa
    name: Lupa
    text: 'Powiększona podziałka przy punkcie $B$ – tak patrzymy „prosto z góry”.'
```

```steps
title: Jak dokładnie zmierzyć odcinek linijką?
steps:
  - icon: 📏
    text: 'Przyłóż kreskę **0** (nie brzeg linijki!) dokładnie do jednego końca odcinka, na przykład punktu $A$.'
  - text: 'Wyrównaj krawędź linijki wzdłuż całego odcinka tak, żeby leżał tuż przy podziałce.'
  - icon: 👀
    text: 'Popatrz na drugi koniec odcinka (punkt $B$) **prosto z góry**. Patrzenie z boku potrafi zmylić oko o cały milimetr!'
  - text: 'Odczytaj najpierw pełne **centymetry** (duże kreski z liczbami), a potem dolicz małe kreski – **milimetry**. Między dwiema liczbami mieści się dokładnie 10 milimetrów.'
  - title: Wniosek
    text: 'Długość odcinka to **liczba równych odstępów** między jego końcami. Kreska przy piątym milimetrze jest lekko dłuższa od sąsiednich – dzięki niej od razu widać połówkę centymetra!'
done: Mierzę bez błędu!
```

```callout
kind: definicja
title: Jak zapisujemy długość odcinka?
text: 'Długość odcinka $AB$ zapisujemy w pionowych kreskach: $\lvert AB \rvert = 4\text{ cm } 3\text{ mm}$ (albo po prostu $43\text{ mm}$). Zapis $\lvert AB \rvert$ czytamy „długość odcinka $AB$”. Jeśli dwa odcinki mają taką samą długość, piszemy $\lvert AB \rvert = \lvert CD \rvert$.'
```

## A co, jeśli linijka jest złamana?

Wyobraź sobie, że ułamał się początek Twojej linijki i podziałka zaczyna się dopiero od **3 cm**. Czy taka linijka nadaje się już tylko do wyrzucenia? Wcale nie!

```scene
model: matematyka/punkty-i-odcinki
title: Złamana linijka
caption: Ta linijka zaczyna się dopiero od 3 cm. Przesuwaj ją i patrz, jak liczymy długość odcinka.
height: 420
params: { tryb: linijka, dlugosc: 60, zlamana: true }
controls:
  - { id: przesun, label: Kreska przy punkcie A, type: slider, min: 30, max: 40, step: 1, value: 30, unit: mm }
  - { id: lupa, label: Lupa przy B, type: toggle, value: false }
steps:
  - title: Początek przy 3
    text: 'Punkt $A$ stoi przy kresce **3**, a punkt $B$ przy kresce **9**.'
    state: { przesun: 30, lupa: false }
  - title: Liczymy skoki
    text: 'Między 3 a 9 jest 6 centymetrowych skoków: $9 - 3 = 6\text{ cm}$.'
    focus: linijka
    state: { przesun: 30, lupa: false }
  - title: Inne miejsce, ta sama długość
    text: 'Przesuwamy linijkę: $A$ przy 3 cm 5 mm, $B$ przy 9 cm 5 mm. Różnica znów wynosi **6 cm** – długość to odległość, a nie numer kreski.'
    state: { przesun: 35, lupa: true }
parts:
  - id: linijka
    name: Złamana linijka
    text: 'Podziałka zaczyna się od 3 cm. Nadal można nią mierzyć – odejmując odczyty.'
  - id: punkt-a
    name: Początek odcinka
    text: 'Odczyt przy $A$ odejmujemy od odczytu przy $B$.'
```

Przyłóż początek odcinka na przykład dokładnie do kreski **3**. Jeśli drugi koniec odcinka wypada przy kresce **9**, wystarczy policzyć, ile centymetrowych „skoków” dzieli 3 od 9:

$$
9 - 3 = 6\text{ cm}
$$

To świetny dowód na to, że długość odcinka nie jest „numerkiem na końcu”, lecz **odległością** między początkiem a końcem. Zaczynamy od zera tylko dla wygody – bo wtedy od razu odejmujemy zero i dostajemy wynik bez liczenia!

## Sprawdź oko na podziałce linijki

Na poniższej podziałce duże liczby to centymetry, a każda mała kreska oznacza **1 mm** (jedną dziesiątą centymetra). Przeciągnij punkt albo kliknij właściwą kreskę.

```numberline
title: Linijka – ćwiczenie 1
task: 'Odcinek zaczyna się dokładnie przy kresce 0 i ma długość 4 cm 3 mm. Zaznacz, przy której kresce znajduje się jego drugi koniec.'
min: 0
max: 6
subdivisions: 10
target: 4.3
tolerance: 0.01
```

Teraz zadanie ze złamaną linijką! Pomyśl chwilę, zanim klikniesz.

```numberline
title: Linijka – ćwiczenie 2 (złamana linijka)
task: 'Odcinek o długości 5 cm 5 mm przyłożono początkiem do kreski 3. Zaznacz, przy której kresce wypada jego drugi koniec.'
min: 0
max: 10
subdivisions: 10
target: 8.5
tolerance: 0.01
```

## Jak narysować odcinek o zadanej długości?

Rysowanie odcinka wymaga dobrze zatemperowanego ołówka i spokojnej ręki. Sprawdź prosty plan na narysowanie odcinka $CD$ o długości $5\text{ cm } 4\text{ mm}$.

```steps
title: Rysujemy odcinek CD o długości 5 cm 4 mm
steps:
  - icon: ✏️
    text: 'Postaw w zeszycie wyraźną małą kropkę i podpisz ją literą $C$.'
  - text: 'Przyłóż linijkę tak, aby kreska **0** znalazła się dokładnie przy punkcie $C$. Przytrzymaj linijkę mocno palcami drugiej ręki, żeby się nie przesunęła.'
  - text: 'Znajdź na podziałce liczbę **5**, a następnie odlicz jeszcze **4 małe kreski** w prawo (jedną kreskę przed połówką centymetra). Postaw tam kropkę $D$.'
  - text: 'Przeciągnij ołówkiem wzdłuż krawędzi linijki od punktu $C$ do punktu $D$ – bez wyjeżdżania za kropki.'
  - title: Gotowe!
    text: 'Podpisz drugi koniec literą $D$. Na wszelki wypadek sprawdź jeszcze raz, czy między $C$ i $D$ jest dokładnie $5\text{ cm } 4\text{ mm}$.'
done: Zrozumiane!
```

```callout
kind: wskazowka
title: Ukryta miarka w Twoim zeszycie
text: 'Standardowa kratka w zeszycie do matematyki ma bok długości dokładnie **5 mm** (pół centymetra). Dlatego **2 kratki to dokładnie 1 cm**! Odcinek o długości 4 cm zajmie więc równo 8 kratek wzdłuż linii zeszytu.'
```

## Rodzina jednostek długości

Nie wszystko mierzymy w centymetrach. Grubość monety wygodniej podać w milimetrach, długość korytarza w metrach, a trasę rowerową między miastami w kilometrach. Zobacz, jak te jednostki łączą się ze sobą i do czego można je porównać w codziennym życiu:

| jednostka | skrót | przelicznik | codzienny obraz |
|---|---|---|---|
| milimetr | mm | najmniejsza kreska na linijce | grubość paznokcia albo karty do gry |
| centymetr | cm | $1\text{ cm} = 10\text{ mm}$ | szerokość małego palca, 2 kratki w zeszycie |
| decymetr | dm | $1\text{ dm} = 10\text{ cm}$ ($100\text{ mm}$) | szerokość dłoni dorosłego, 20 kratek |
| metr | m | $1\text{ m} = 10\text{ dm}$ ($100\text{ cm}$, $1000\text{ mm}$) | duży krok albo wysokość klamki od podłogi |
| kilometr | km | $1\text{ km} = 1000\text{ m}$ | około 12–15 minut spokojnego marszu |

Zwróć uwagę na sprytny układ: od milimetra przez centymetr i decymetr do metra każda kolejna jednostka jest **10 razy większa** od poprzedniej! Jedynie kilometr przeskakuje od razu **1000 razy** wyżej niż metr (przedrostek *kilo-* oznacza właśnie „tysiąc”).

```order
title: Uporządkuj długości
task: 'Ułóż podane długości od najmniejszej do największej.'
items: ['8 mm', '3 cm', '45 mm', '2 dm', '1 m']
```

## Odcinki połączone w łamaną

Wyobraź sobie trasę spaceru na mapie albo rozkładaną miarkę stolarską. Kilka odcinków połączonych ze sobą końcami (koniec pierwszego jest początkiem drugiego, koniec drugiego – początkiem trzeciego) tworzy **łamaną**.

Jak obliczyć długość całej łamanej? Wystarczy dodać długości wszystkich jej odcinków – pamiętając, żeby wcześniej sprowadzić je do **tej samej jednostki**!

## Poćwicz obliczenia i zamiany

```reveal
title: Zadanie 1 – znów złamana linijka
prompt: 'Filip przyłożył patyczek do ułamanej linijki. Jeden koniec patyczka leży przy kresce 2 cm 5 mm, a drugi przy kresce 9 cm 8 mm. Jaką długość ma patyczek?'
hint: 'Zamień oba odczyty na milimetry albo odejmij osobno centymetry i milimetry.'
steps:
  - label: 'Krok 1 – Zamiana obu odczytów na milimetry'
    eq: '2\text{ cm } 5\text{ mm} = 25\text{ mm} \qquad \text{oraz} \qquad 9\text{ cm } 8\text{ mm} = 98\text{ mm}'
    op: 'Odejmujemy mniejszy odczyt od większego'
    why: 'Gdy oba odczyty są w tej samej jednostce (milimetrach), długość patyczka to różnica między jego końcem a początkiem.'
  - label: 'Krok 2 – Obliczenie różnicy'
    eq: '98\text{ mm} - 25\text{ mm} = 73\text{ mm}'
    op: 'Zamieniamy wynik na centymetry i milimetry'
    why: 'Każde $10\text{ mm}$ to $1\text{ cm}$, więc w $73\text{ mm}$ mieści się $7$ pełnych centymetrów i zostają $3\text{ mm}$.'
  - label: 'Krok 3 – Zapis w centymetrach i milimetrach'
    eq: '73\text{ mm} = 7\text{ cm } 3\text{ mm}'
result: 'Patyczek ma długość **$73\text{ mm}$**, czyli **$7\text{ cm } 3\text{ mm}$**.'
```

```reveal
title: Zadanie 2 – liczymy po kratkach
prompt: 'Lena narysowała w zeszycie w kratkę poziomy odcinek zajmujący dokładnie 11 kratek. Ile wynosi jego długość w milimetrach oraz w centymetrach i milimetrach?'
hint: 'Jedna kratka w zeszycie ma szerokość 5 mm.'
steps:
  - label: 'Krok 1 – Długość odcinka w milimetrach'
    text: 'Jedna kratka ma długość $5\text{ mm}$, więc mnożymy liczbę kratek przez $5\text{ mm}$:'
    eq: '11 \cdot 5\text{ mm} = 55\text{ mm}'
    op: 'Zamieniamy milimetry na centymetry i milimetry'
    why: 'Ponieważ $10\text{ mm} = 1\text{ cm}$, z $55\text{ mm}$ wydzielamy $50\text{ mm} = 5\text{ cm}$ i dopisujemy pozostałe $5\text{ mm}$.'
  - label: 'Krok 2 – Zapis w centymetrach i milimetrach'
    eq: '55\text{ mm} = 5\text{ cm } 5\text{ mm}'
result: 'Odcinek ma długość **$55\text{ mm}$**, czyli **$5\text{ cm } 5\text{ mm}$**.'
```

```reveal
title: Zadanie 3 – długość łamanej
prompt: 'Łamana składa się z trzech odcinków o długościach: $3\text{ cm } 5\text{ mm}$, $4\text{ cm}$ oraz $25\text{ mm}$. Oblicz całkowitą długość tej łamanej i wyraź ją w centymetrach oraz w decymetrach.'
hint: 'Najwygodniej zamienić wszystkie trzy długości na milimetry i je dodać.'
steps:
  - label: 'Krok 1 – Zamiana długości na milimetry'
    eq: '3\text{ cm } 5\text{ mm} = 35\text{ mm}, \qquad 4\text{ cm} = 40\text{ mm}'
    note: 'Trzeci odcinek ($25\text{ mm}$) jest już podany w milimetrach.'
    op: 'Dodajemy długości wszystkich trzech odcinków'
    why: 'Wszystkie odcinki są już w tej samej jednostce, więc możemy dodać je do siebie.'
  - label: 'Krok 2 – Suma długości odcinków'
    eq: '35\text{ mm} + 40\text{ mm} + 25\text{ mm} = 100\text{ mm}'
    op: 'Zamieniamy milimetry na centymetry'
    why: 'Skoro $10\text{ mm} = 1\text{ cm}$, dzielimy $100$ przez $10$ i otrzymujemy $10\text{ cm}$.'
  - label: 'Krok 3 – Zamiana na centymetry'
    eq: '100\text{ mm} = 10\text{ cm}'
    op: 'Zamieniamy centymetry na decymetry'
    why: 'Jeden decymetr to dokładnie $10$ centymetrów ($1\text{ dm} = 10\text{ cm}$).'
  - label: 'Krok 4 – Zamiana na decymetry'
    eq: '10\text{ cm} = 1\text{ dm}'
result: 'Całkowita długość łamanej wynosi **$10\text{ cm}$**, czyli dokładnie **$1\text{ dm}$**.'
```

## Sprawdź się

```quiz
title: Mierzenie i rysowanie odcinków
questions:
  - question: 'Dlaczego podczas mierzenia odcinka przykładamy jego początek do kreski 0, a nie do brzegu linijki?'
    options:
      - text: 'Bo przed kreską 0 znajduje się zwykle pusty margines, który zawyżyłby wynik.'
        correct: true
      - text: 'Bo brzeg linijki jest śliski.'
      - text: 'Bo odcinek musi zawsze zaczynać się przy zerze, inaczej nie da się go zmierzyć.'
        feedback: 'Można zmierzyć odcinek od innej kreski (np. od 2 cm), ale wtedy trzeba odjąć początek od końca. Kreska 0 daje wynik od razu.'
      - text: 'Bo kreska 0 oznacza 1 centymetr.'
  - question: 'Odcinek $AB$ zaczyna się przy kresce 4 cm, a kończy przy kresce 11 cm 5 mm. Ile wynosi jego długość?'
    options:
      - text: '7 cm 5 mm'
        correct: true
      - text: '11 cm 5 mm'
        feedback: 'To byłaby długość, gdyby odcinek zaczynał się od zera.'
      - text: '15 cm 5 mm'
        feedback: 'Żeby znaleźć długość, odejmujemy początek od końca, a nie dodajemy.'
      - text: '6 cm 5 mm'
    explanation: |
      Odejmujemy początek od końca (od $4\text{ cm}$ do $11\text{ cm}$ jest $7\text{ cm}$, a do tego jeszcze $5\text{ mm}$):

      $$
      11\text{ cm } 5\text{ mm} - 4\text{ cm} = 7\text{ cm } 5\text{ mm}
      $$
  - question: 'Ile milimetrów ma odcinek o długości 3 dm?'
    options:
      - text: '300 mm'
        correct: true
      - text: '30 mm'
        feedback: '30 mm to 3 cm, a nie 3 dm.'
      - text: '3000 mm'
        feedback: '3000 mm to aż 3 metry.'
      - text: '3 mm'
    explanation: |
      Najpierw przeliczamy $1\text{ dm}$ na milimetry:

      $$
      1\text{ dm} = 10\text{ cm}
      $$

      $$
      10\text{ cm} = 100\text{ mm}
      $$

      Teraz mnożymy przez $3$:

      $$
      3\text{ dm} = 3 \cdot 100\text{ mm}
      $$

      $$
      3 \cdot 100\text{ mm} = 300\text{ mm}
      $$
  - question: 'Który zapis poprawnie oznacza, że odcinek $KL$ ma długość 6 cm?'
    options:
      - text: '$\lvert KL \rvert = 6\text{ cm}$'
        correct: true
      - text: '$KL = 6\text{ mm}$'
        feedback: 'Sprawdź jednostkę: 6 mm to mniej niż 1 cm.'
      - text: '$K + L = 6\text{ cm}$'
        feedback: 'Nie dodajemy punktów.'
      - text: '$\lvert K \rvert = 6\text{ cm}$'
        feedback: 'Punkt nie ma długości – długość ma odcinek o dwóch końcach.'
  - question: 'Zaznacz wszystkie równości prawdziwe.'
    multiple: true
    options:
      - text: '$1\text{ cm} = 10\text{ mm}$'
        correct: true
      - text: '$2\text{ m} = 200\text{ cm}$'
        correct: true
      - text: '$4\text{ dm} = 40\text{ mm}$'
        feedback: '4 dm to 40 cm, czyli aż 400 mm.'
      - text: '$1\text{ km} = 100\text{ m}$'
        feedback: 'Kilometr to tysiąc metrów: 1 km = 1000 m.'
```

## Podsumowanie

- Podczas mierzenia linijką przykładamy koniec odcinka dokładnie do kreski **0** (nie do brzegu linijki!) i patrzymy na podziałkę prosto z góry.
- Jeśli linijka zaczyna się od innej liczby niż 0, długość odcinka obliczamy jako **różnicę** odczytów na obu końcach.
- Długość odcinka $AB$ zapisujemy $\lvert AB \rvert$. Jedna kratka w zeszycie to **5 mm**, a dwie kratki to **1 cm**.
- Pamiętaj przeliczniki: $1\text{ cm} = 10\text{ mm}$, $1\text{ dm} = 10\text{ cm}$, $1\text{ m} = 100\text{ cm}$, $1\text{ km} = 1000\text{ m}$.
- **Łamana** to kilka odcinków połączonych końcami – jej długość to suma długości wszystkich odcinków w tej samej jednostce.
