---
title: "Wykres mówi: o ile i jak szybko?"
requirements: ["I.1", "I.8"]
minutes: 45
status: szkic
goals:
  - 'odczytasz z wykresu wartości wielkości fizycznych, również między punktami pomiarowymi (interpolacja),'
  - 'obliczysz zmianę wielkości fizycznej (ΔT, Δs, Δh) w wybranym przedziale czasu,'
  - 'wyznaczysz tempo zmiany wielkości fizycznej wraz z jednostką (np. °C/min, cm/h, m/s),'
  - 'rozpoznasz na podstawie stromizny wykresu, kiedy wielkość zmienia się szybko, wolno albo wcale.'
keywords: [interpolacja, zmiana wielkości, tempo zmiany, stromizna wykresu, prędkość, delta]
---

## Dwa kubki – który stygnie szybciej?

Wyobraź sobie dwa kubki z gorącą herbatą na kuchennym stole.

- W kubku **A** temperatura spadła o **15 °C** w ciągu **5 minut**.
- W kubku **B** temperatura spadła o **20 °C**, ale zajęło to aż **10 minut**.

W którym kubku herbata stygła **szybciej**?

Na pierwszy rzut oka liczba 20 jest większa niż 15. Ale kubek B miał na to dwa razy więcej czasu! Gdy sprawdzisz, ile stopni ubywało średnio w **jedną minutę**, sytuacja odwraca się:

- w kubku A: $15\ \text{°C} : 5\ \text{min} = 3\ \text{°C}$ w każdą minutę,
- w kubku B: $20\ \text{°C} : 10\ \text{min} = 2\ \text{°C}$ w każdą minutę.

Szybciej stygł kubek A! Właśnie w taki sposób wykres odpowiada na dwa osobne pytania: **o ile** coś się zmieniło oraz **jak szybko** ta zmiana zachodziła.

## Odczyt między punktami – interpolacja

Skąd biorą się takie pomiary? Z doświadczenia z dwoma kubkami – kubek A to nasz otwarty kubek herbaty.

```scene
model: fizyka/stygniecie
title: Skąd są liczby w tabeli?
caption: 'Termometry mierzą temperaturę w obu kubkach, a tablica w tle rysuje wykres. Kubek A (niebieski) daje pomiary z tabeli poniżej.'
height: 460
controls:
  - { id: pokrywka, label: Pokrywka na kubku B, type: toggle, value: false }
  - { id: objetosc, label: Herbata w kubku B, type: slider, min: 100, max: 400, step: 50, value: 250, unit: ml }
steps:
  - title: Kubek A – nasze pomiary
    text: 'Otwarty kubek z **250 ml** herbaty o temperaturze **90 °C** stoi w pokoju, w którym jest 20 °C. Termometr pokazuje, jak temperatura spada.'
    focus: kubek-a
    state: { pokrywka: false, objetosc: 250 }
  - title: Wykres rośnie na tablicy
    text: 'Co 2 minuty przybywa punkt. Niebieska linia to kubek A: po 4 minutach około 82 °C, po 20 minutach około 58 °C.'
    focus: wykres
  - title: Drugi kubek – przykryty
    text: 'Kubek B przykrywamy pokrywką. Jego różowa linia opada **łagodniej** – ta herbata stygnie wolniej.'
    focus: pokrywka
    state: { pokrywka: true, objetosc: 250 }
  - title: Teraz Ty
    text: 'Zmieniaj ilość herbaty w kubku B i porównuj nachylenie obu linii. Za chwilę nauczysz się mierzyć to nachylenie liczbą.'
    state: { pokrywka: false, objetosc: 100 }
parts:
  - id: kubek-a
    name: Kubek A
    text: '250 ml herbaty, bez pokrywki. Z tego kubka pochodzą pomiary w tabeli lekcji.'
  - id: termometr
    name: Termometry
    text: 'Sondy termometrów elektronicznych w herbacie. Odczyt co 0,1 °C.'
  - id: wykres
    name: Wykres temperatury
    text: 'Czas na osi poziomej, temperatura na osi pionowej. Punkty to pomiary co 2 minuty.'
  - id: kubek-b
    name: Kubek B
    text: 'Tu zmieniamy jedną rzecz naraz – pokrywkę albo ilość herbaty.'
```

W pierwszym rozdziale mierzyliśmy temperaturę otwartego kubka herbaty co 4 minuty:

| czas $t$ [min] | 0 | 4 | 8 | 12 | 16 | 20 |
|---|---|---|---|---|---|---|
| temperatura $T$ [°C] | 90 | 82 | 75 | 69 | 63 | 58 |

Załóżmy, że ktoś pyta: **ile stopni miała herbata po 6 minutach?** W tabeli nie ma wiersza dla 6 minut. Nie trzeba jednak powtarzać całego doświadczenia!

```scene
model: fizyka/trojkat-przyrostow
title: Odczyt między pomiarami
caption: 'Przeciągnij znacznik t po osi czasu (albo użyj suwaka). Przerywane linie prowadzą od osi do krzywej i dalej do osi temperatury.'
height: 420
params: { dane: herbata, tryb: odczyt, t: 6 }
controls:
  - { id: t, label: Chwila odczytu t, type: slider, min: 0, max: 20, step: 1, value: 6, unit: min }
steps:
  - title: Pomiary i gładka krzywa
    text: 'Krzyżyki to pomiary z tabeli, co 4 minuty. Przez nie biegnie **gładka krzywa** stygnięcia.'
    focus: krzywa
    state: { t: 4 }
  - title: Chwila z tabeli
    text: 'Dla 4 minut odczyt to po prostu pomiar z tabeli: **82 °C**.'
    focus: odczyt
    state: { t: 4 }
  - title: 6 minut – między pomiarami
    text: 'Z 6 minut idziemy pionowo w górę do krzywej, a potem poziomo w lewo do osi. Wychodzi około **78,5 °C** – między 82 °C a 75 °C.'
    focus: odczyt
    state: { t: 6 }
  - title: Teraz Ty
    text: 'Przesuń znacznik na 10 minut i odczytaj temperaturę. Sprawdź, czy wynik leży między pomiarami z 8. i 12. minuty.'
    state: { t: 10 }
parts:
  - id: pomiary
    name: Pomiary
    text: 'Pomiary z tabeli: 0 min – 90 °C, 4 min – 82 °C, …, 20 min – 58 °C.'
  - id: krzywa
    name: Gładka krzywa
    text: 'Linia trendu przez pomiary. Z niej odczytujemy wartości także w chwilach, w których nikt nie patrzył na termometr.'
  - id: znacznik
    name: Znacznik czasu
    text: 'Przeciągnij go po osi czasu, żeby wybrać chwilę odczytu.'
  - id: odczyt
    name: Odczyt
    text: 'Pionowo w górę do krzywej, poziomo w lewo do osi temperatury – to jest **interpolacja**.'
  - id: tempo
    name: Wynik odczytu
    text: 'Wartość z tabeli (znak „=”) albo odczyt z krzywej między pomiarami (znak „≈”).'
```

Gdy punkty są już naniesione na wykres i połączone gładką krzywą, robisz trzy krótkie ruchy wzrokiem (lub ołówkiem od linijki):

1. Znajdujesz na osi poziomej wartość **6 min**.
2. Idziesz pionowo w górę, aż trafisz na gładką krzywą.
3. Z tego miejsca idziesz poziomo w lewo do osi pionowej i odczytujesz temperaturę: około **78,5 °C** (między 82 °C a 75 °C).

Takie odczytywanie wartości leżącej **między** zmierzonymi punktami nazywa się **interpolacją**.

```callout
kind: uwaga
title: Nie zgaduj zbyt daleko poza ostatnim pomiarem
text: 'Interpolacja między punktami pomiarowymi daje bardzo dobre oszacowanie, gdy zjawisko przebiega płynnie. Ostrożnie jednak z przedłużaniem krzywej daleko poza ostatni pomiar! Gdyby przedłużyć prostą stygnięcia na dwie godziny naprzód, wyszłoby, że herbata zamarznie w ciepłym pokoju – a w rzeczywistości zatrzyma się na temperaturze pokoju (20 °C).'
```

## Zmiana wielkości fizycznej – co znaczy trójkąt Δ?

W fizyce często pytamy: **o ile** wzrosła temperatura, **o ile** urosła pokrywa śnieżna, **o ile** przesunął się rower? Zamiast za każdym razem pisać długie słowa „zmiana temperatury”, używamy greckiej litery **$\Delta$** (czytamy: **delta**).

- $\Delta T$ oznacza **zmianę temperatury**,
- $\Delta t$ oznacza **upływ czasu** (zmianę czasu),
- $\Delta s$ oznacza **zmianę drogi** (przebyty odcinek),
- $\Delta h$ oznacza **zmianę wysokości** (np. poziomu wody lub śniegu).

Zmianę obliczamy jako różnicę wartości końcowej i początkowej:

$$
\Delta T = T_{\text{końcowe}} - T_{\text{początkowe}}
$$

Spójrz na dwa przykłady:

```derivation
title: 'Przykłady – wzrost i spadek temperatury'
idea: 'Zmiana mówi, ile stopni przybyło albo ubyło. Zawsze od wartości **końcowej** odejmujemy **początkową** – dzięki tej stałej kolejności już sam znak wyniku mówi, czy temperatura wzrosła, czy spadła.'
parts:
  - label: 'a) Na dworze: z $12\ \text{°C}$ do $20\ \text{°C}$'
    task: '\Delta T = T_{\text{końcowe}} - T_{\text{początkowe}}'
    steps:
      - eq: '\Delta T = 20\ \text{°C} - 12\ \text{°C}'
        op: 'Odejmujemy $12$ od $20$'
        why: 'Na końcu jest cieplej niż na początku: od większej liczby odejmujemy mniejszą, więc wynik wychodzi dodatni.'
    final: '\Delta T = +8\ \text{°C}'
  - label: 'b) Herbata: z $90\ \text{°C}$ do $82\ \text{°C}$'
    task: '\Delta T = T_{\text{końcowe}} - T_{\text{początkowe}}'
    steps:
      - text: 'Między $0.$ a $4.$ minutą temperatura końcowa to $82\ \text{°C}$, a początkowa $90\ \text{°C}$:'
        eq: '\Delta T = 82\ \text{°C} - 90\ \text{°C}'
        op: 'Odejmujemy większą liczbę ($90$) od mniejszej ($82$)'
        why: 'Kolejność zostaje ta sama: koniec minus początek. Herbata ma na końcu o $8$ stopni mniej, niż miała na początku – tej brakującej różnicy odpowiada wynik ujemny.'
    final: '\Delta T = -8\ \text{°C}'
result: 'W obu przykładach temperatura zmieniła się o $8\ \text{°C}$, a znak mówi, w którą stronę: plus – temperatura **wzrosła**, minus – **zmalała**. Dodatnie $\Delta T$ oznacza wzrost, a ujemne $\Delta T$ – spadek temperatury.'
```

```callout
kind: definicja
title: Zmiana wielkości fizycznej (Δ)
text: 'Zmiana wielkości fizycznej to różnica między jej wartością na końcu a wartością na początku wybranego przedziału. Znak plus oznacza wzrost, znak minus – spadek, a zero – brak zmiany.'
```

## Tempo zmiany – ile przypada na jedną jednostkę czasu?

Sama zmiana mówi „o ile”, ale nie mówi „jak szybko”. Aby poznać szybkość przebiegu zjawiska, dzielimy zmianę wielkości przez czas $\Delta t$, w którym ta zmiana zaszła. Tę wielkość nazywamy **tempem zmiany**:

$$
\text{tempo zmiany} = \frac{\text{zmiana wielkości}}{\text{czas trwania zmiany}}
$$

Zauważ, jak naturalna jest jednostka tempa zmiany – ma w sobie ukośnik „na”:

| badane zjawisko | wzór na tempo zmiany | przykładowa jednostka | co to znaczy po ludzku? |
|---|---|---|---|
| stygnięcie herbaty | $\dfrac{\Delta T}{\Delta t}$ | $\text{°C/min}$ | o ile stopni zmienia się temperatura w 1 minutę |
| opad śniegu lub deszczu | $\dfrac{\Delta h}{\Delta t}$ | $\text{cm/h}$ | o ile centymetrów przybywa śniegu lub wody w 1 godzinę |
| ruch roweru lub biegaczki | $\dfrac{\Delta s}{\Delta t}$ | $\text{m/s}$ lub $\text{km/h}$ | ile metrów lub kilometrów ubywa z trasy w 1 sekundę lub godzinę – czyli **prędkość**! |

Tak! Dobrze znana z codziennego życia **prędkość** to po prostu jeden z przykładów tempa zmiany – tempo przybywania przebytej drogi w czasie!

Sprawdźmy teraz tempo stygnięcia herbaty z naszej tabeli na dwóch różnych odcinkach czasu. Najpierw na wykresie:

```scene
model: fizyka/trojkat-przyrostow
title: Trójkąt przyrostów
caption: 'Przeciągnij znaczniki t₁ i t₂ po osi czasu. Żółty bok trójkąta to Δt, fioletowy to ΔT, a w ramce – tempo zmiany.'
height: 440
params: { dane: herbata, tryb: przyrost, t1: 0, t2: 4 }
controls:
  - { id: t1, label: Początek t₁, type: slider, min: 0, max: 20, step: 1, value: 0, unit: min }
  - { id: t2, label: Koniec t₂, type: slider, min: 0, max: 20, step: 1, value: 4, unit: min }
steps:
  - title: Dwa znaczniki
    text: 'Wybieramy początek **t₁ = 0 min** i koniec **t₂ = 4 min**. Z każdego znacznika idziemy w górę do krzywej.'
    focus: znacznik
    state: { t1: 0, t2: 4 }
  - title: Poziomy bok – Δt
    text: 'Poziomy bok trójkąta to **upływ czasu**: $\Delta t = 4\ \text{min} - 0\ \text{min} = 4\ \text{min}$.'
    focus: przyrost-czasu
    state: { t1: 0, t2: 4 }
  - title: Pionowy bok – ΔT
    text: 'Pionowy bok to **zmiana temperatury**: $\Delta T = 82\ \text{°C} - 90\ \text{°C} = -8\ \text{°C}$. Minus – bo temperatura spadła.'
    focus: przyrost-wartosci
    state: { t1: 0, t2: 4 }
  - title: Tempo = ΔT podzielone przez Δt
    text: 'Dzielimy: $-8\ \text{°C} : 4\ \text{min} = -2{,}0\ \text{°C/min}$. Herbata stygnie o **2 °C w każdą minutę**.'
    focus: tempo
    state: { t1: 0, t2: 4 }
  - title: Ten sam Δt, później
    text: 'Przesuwamy trójkąt na 16.–20. minutę. Δt dalej wynosi 4 min, ale pionowy bok jest krótszy: tylko −5 °C. Tempo: $1{,}25\ \text{°C/min}$ – stygnięcie zwalnia.'
    state: { t1: 16, t2: 20 }
  - title: Stromizna = tempo
    text: 'Na początku krzywa jest stroma, na końcu łagodna. **Im bardziej stromy bok trójkąta, tym szybsza zmiana.** Przesuń znaczniki i porównaj inne odcinki.'
    state: { t1: 4, t2: 12 }
parts:
  - id: krzywa
    name: Krzywa stygnięcia
    text: 'Gładka linia przez pomiary otwartego kubka.'
  - id: znacznik
    name: Znaczniki t₁ i t₂
    text: 'Początek i koniec wybranego przedziału czasu – przeciągnij je po osi.'
  - id: przyrost-czasu
    name: Δt – upływ czasu
    text: 'Poziomy bok trójkąta: $\Delta t = t_2 - t_1$.'
  - id: przyrost-wartosci
    name: ΔT – zmiana temperatury
    text: 'Pionowy bok trójkąta: temperatura na końcu minus temperatura na początku. Spadek daje wynik ujemny.'
  - id: tempo
    name: Tempo zmiany
    text: 'Zmiana podzielona przez czas: $\dfrac{\Delta T}{\Delta t}$, w °C/min.'
```

```derivation
title: 'Przykład – tempo stygnięcia herbaty na początku i na końcu'
intro: 'Dane (z tabeli): w $0.$ minucie $90\ \text{°C}$, w $4.$ minucie $82\ \text{°C}$, w $16.$ minucie $63\ \text{°C}$, w $20.$ minucie $58\ \text{°C}$. Szukane: tempo stygnięcia w pierwszych $4$ minutach i między $16.$ a $20.$ minutą.'
idea: 'Tempo stygnięcia mówi, o ile stopni herbata stygnie **w ciągu jednej minuty**. Spadek temperatury dzielimy więc przez liczbę minut, w których nastąpił – dopiero wtedy oba odcinki można uczciwie porównać.'
parts:
  - label: 'a) Od $0.$ do $4.$ minuty'
    task: '\text{tempo stygnięcia} = \frac{\text{spadek temperatury}}{\Delta t}'
    steps:
      - text: 'Temperatura spadła z $90\ \text{°C}$ do $82\ \text{°C}$ w czasie $\Delta t = 4\ \text{min}$:'
        eq: '\text{spadek} = 90\ \text{°C} - 82\ \text{°C} = 8\ \text{°C}'
        op: 'Dzielimy spadek temperatury przez czas'
        why: 'Gdyby herbata stygła równo, w każdej z $4$ minut traciłaby taką samą część z $8\ \text{°C}$. Dzielenie przez czas mówi właśnie, ile stopni przypada na jedną minutę.'
      - eq: '\text{tempo stygnięcia} = \frac{8\ \text{°C}}{4\ \text{min}}'
        op: 'Dzielimy $8$ przez $4$'
        why: 'Liczby dzielimy przez siebie i jednostki też: stopnie przez minuty dają $\text{°C/min}$, czyli stopnie **na** minutę.'
    final: '\text{tempo stygnięcia} = 2{,}0\ \text{°C/min}'
  - label: 'b) Od $16.$ do $20.$ minuty'
    task: '\text{tempo stygnięcia} = \frac{\text{spadek temperatury}}{\Delta t}'
    steps:
      - text: 'W $16.$ minucie herbata miała $63\ \text{°C}$, a w $20.$ minucie $58\ \text{°C}$:'
        eq: '\text{spadek} = 63\ \text{°C} - 58\ \text{°C} = 5\ \text{°C}'
        note: 'Upływ czasu na tym odcinku to również $\Delta t = 4\ \text{min}$.'
        op: 'Dzielimy spadek temperatury przez czas'
        why: 'Oba odcinki trwają po $4$ minuty, ale tempo i tak liczymy na jedną minutę – wtedy można porównać dowolne odcinki, także różnej długości.'
      - eq: '\text{tempo stygnięcia} = \frac{5\ \text{°C}}{4\ \text{min}}'
        op: 'Dzielimy $5$ przez $4$'
        why: '$5$ stopni na $4$ minuty to po $1$ stopniu na każdą minutę i jeszcze $1$ stopień do podziału na $4$ minuty, czyli po $0{,}25$ stopnia. Razem $1{,}25\ \text{°C}$ na minutę.'
    final: '\text{tempo stygnięcia} = 1{,}25\ \text{°C/min}'
result: 'W pierwszych $4$ minutach tempo stygnięcia wynosiło **$2{,}0\ \text{°C/min}$**, a w ostatnich $4$ minutach zmalało do **$1{,}25\ \text{°C/min}$**.'
```

Liczby potwierdzają to, co podpowiada doświadczenie: na początku gorąca herbata stygnie szybko ($2{,}0\ \text{°C/min}$), a potem coraz wolniej ($1{,}25\ \text{°C/min}$).

```steps
title: Jak obliczyć tempo zmiany z wykresu w 4 krokach?
steps:
  - icon: 1️⃣
    title: Wybierz dwa punkty na linii wykresu
    text: 'Wybierz początek i koniec interesującego Cię przedziału czasu – najlepiej w miejscach, gdzie linia przecina wyraźne linie kratki.'
  - icon: 2️⃣
    title: Oblicz zmianę na osi pionowej
    text: 'Odczytaj wartość końcową i początkową z osi pionowej, a następnie je odejmij (np. $\Delta T$, $\Delta s$, $\Delta h$).'
  - icon: 3️⃣
    title: Oblicz upływ czasu na osi poziomej
    text: 'Odejmij czas początkowy od końcowego, żeby uzyskać $\Delta t$.'
  - icon: 4️⃣
    title: Podziel i dopisz jednostkę
    text: 'Podziel zmianę wielkości przez upływ czasu i zapisz złożoną jednostkę z ukośnikiem (np. `°C/min`, `cm/h`, `m/s`).'
done: Potrafię policzyć tempo zmiany
```

## Kształt wykresu zdradza tempo od pierwszego spojrzenia

Nawet bez kalkulatora możesz porównać tempo zmiany w różnych chwilach – wystarczy spojrzeć na **stromiznę** (nachylenie) wykresu!

| wygląd fragmentu wykresu | co dzieje się z wielkością? | tempo zmiany |
|---|---|---|
| linia pnie się **stromo w górę** | wielkość szybko rośnie | duże, dodatnie |
| linia wznosi się **łagodnie w górę** | wielkość rośnie powoli | małe, dodatnie |
| linia biegnie **poziomo** | wielkość stoi w miejscu | równe **0** (brak zmiany) |
| linia opada **stromo w dół** | wielkość szybko maleje | duże (spadek) |
| linia zakrzywia się i robi się coraz bardziej płaska | zmiana wyraźnie **zwalnia** | maleje z czasem |

```callout
kind: zapamietaj
title: Stromizna = tempo
text: 'Im bardziej **stromy** jest wykres, tym **szybciej** zmienia się badana wielkość. Odcinek **poziomy** oznacza, że wielkość w tym czasie w ogóle się nie zmienia – tempo zmiany wynosi zero.'
```

## Poćwicz odczytywanie i obliczenia

```reveal
title: Zadanie 1 – zimowa śnieżyca
prompt: 'O godzinie 18:00 pokrywa śnieżna na trawniku miała grubość $6\ \text{cm}$. O godzinie 22:00 zmierzono linijką $18\ \text{cm}$. Oblicz zmianę grubości śniegu $\Delta h$ oraz średnie tempo przybywania śniegu w $\text{cm/h}$.'
hint: 'Najpierw policz różnicę grubości ($\Delta h$) oraz ile godzin minęło od 18:00 do 22:00 ($\Delta t$). Potem podziel $\Delta h$ przez $\Delta t$.'
intro: 'Dane: grubość śniegu o 18:00 – $6\ \text{cm}$, o 22:00 – $18\ \text{cm}$. Szukane: zmiana grubości $\Delta h$ i średnie tempo przybywania śniegu w $\text{cm/h}$.'
parts:
  - label: 'a) Zmiana grubości śniegu'
    task: '\Delta h = h_{\text{końcowe}} - h_{\text{początkowe}}'
    steps:
      - eq: '\Delta h = 18\ \text{cm} - 6\ \text{cm}'
        op: 'Odejmujemy grubość początkową od końcowej'
        why: 'Warstwa $6\ \text{cm}$ leżała na trawniku już przed 18:00. Wszystko ponad nią to świeży śnieg, który spadł w czasie opadu.'
    final: '\Delta h = 12\ \text{cm}'
  - label: 'b) Średnie tempo przybywania śniegu'
    task: '\text{tempo} = \frac{\Delta h}{\Delta t}'
    idea: 'Tempo mówi, ile centymetrów śniegu przybywało **w ciągu jednej godziny**. Cały przyrost $\Delta h = 12\ \text{cm}$ rozkładamy więc po równo na godziny opadu – najpierw trzeba je policzyć.'
    steps:
      - text: 'Od godziny 18:00 do 22:00 minęło:'
        eq: '\Delta t = 22\ \text{h} - 18\ \text{h} = 4\ \text{h}'
        op: 'Podstawiamy $\Delta h = 12\ \text{cm}$ i $\Delta t = 4\ \text{h}$'
        why: 'Czas liczymy w godzinach, bo pytanie dotyczy tempa w $\text{cm/h}$ – centymetrów **na** godzinę.'
      - eq: '\text{tempo} = \frac{12\ \text{cm}}{4\ \text{h}}'
        op: 'Dzielimy $12$ przez $4$'
        why: '$12\ \text{cm}$ rozłożone po równo na $4$ godziny to po $3\ \text{cm}$ na każdą godzinę. Jednostki też się dzielą: centymetry przez godziny dają $\text{cm/h}$.'
    final: '\text{tempo} = 3\ \text{cm/h}'
result: 'Grubość pokrywy śnieżnej wzrosła o **$\Delta h = 12\ \text{cm}$**, a średnie tempo przybywania śniegu wynosiło **$3\ \text{cm/h}$** (średnio co godzinę przybywało $3\ \text{cm}$ śniegu).'
```

```reveal
title: Zadanie 2 – wycieczka rowerowa z postojem
prompt: |
  Tabela pokazuje drogę przebytą przez rower od początku wycieczki:

  | czas $t$ [min] | 0 | 15 | 30 | 40 | 50 |
  |---|---|---|---|---|---|
  | droga $s$ [km] | 0 | 4 | 8 | 8 | 11 |

  1. W którym przedziale czasu rower stał w miejscu? Jak wygląda ten fragment na wykresie?
  2. Na którym odcinku rower jechał najszybciej: od 0 do 15 min, czy od 40 do 50 min? Sprawdź rachunkiem!
hint: 'Zamień minuty na godziny ($15\ \text{min} = \frac{1}{4}\ \text{h}$; $10\ \text{min} = \frac{1}{6}\ \text{h}$) albo sprawdź, ile kilometrów przejechałby rower w ciągu $60\ \text{min}$, gdyby utrzymywał to tempo.'
intro: 'Dane: droga od startu z tabeli. Szukane: kiedy rower stał oraz prędkości od $0.$ do $15.$ minuty i od $40.$ do $50.$ minuty.'
idea: 'Tabela podaje drogę liczoną **od startu**. Drogę z jednego odcinka dostajemy, odejmując odczyt z jego początku od odczytu z jego końca. Prędkość to tempo przybywania drogi: ile kilometrów rower przejechałby w ciągu jednej godziny.'
parts:
  - label: '1. Kiedy rower stał w miejscu?'
    task: '\Delta s = s_{\text{końcowe}} - s_{\text{początkowe}}'
    steps:
      - text: 'W $30.$ i w $40.$ minucie tabela pokazuje tę samą drogę:'
        eq: '\Delta s = 8\ \text{km} - 8\ \text{km}'
        op: 'Odejmujemy drogę początkową od końcowej'
        why: 'Przez te $10$ minut droga od startu ani trochę nie urosła, więc rower nie ruszył się z miejsca. Na wykresie droga stoi w miejscu, a czas płynie – linia biegnie poziomo.'
    final: '\Delta s = 0\ \text{km}'
  - label: '2a) Prędkość od $0.$ do $15.$ minuty'
    task: 'v_1 = \frac{\Delta s_1}{\Delta t_1}'
    steps:
      - eq: '\Delta s_1 = 4\ \text{km} - 0\ \text{km} = 4\ \text{km}'
        note: 'Upływ czasu to $\Delta t_1 = 15\ \text{min}$, czyli $\frac{1}{4}$ godziny.'
        op: 'Dzielimy drogę $4\ \text{km}$ przez czas $\frac{1}{4}\ \text{h}$'
        why: 'Godzina ma $60$ minut, a $15$ minut to jej czwarta część ($60 : 15 = 4$). Czas zapisujemy w godzinach, żeby prędkość wyszła w $\text{km/h}$.'
      - eq: 'v_1 = \frac{4\ \text{km}}{\frac{1}{4}\ \text{h}}'
        op: 'Mnożymy $4\ \text{km}$ przez $4$'
        why: 'W jednej godzinie mieszczą się cztery kwadranse po $15$ minut ($4 \cdot 15\ \text{min} = 60\ \text{min}$). Jadąc tak samo szybko przez całą godzinę, rower przejechałby $4$ razy więcej niż w jeden kwadrans.'
      - eq: 'v_1 = 4 \cdot 4\ \text{km/h}'
    final: 'v_1 = 16\ \text{km/h}'
  - label: '2b) Prędkość od $40.$ do $50.$ minuty'
    task: 'v_2 = \frac{\Delta s_2}{\Delta t_2}'
    steps:
      - text: 'W $50.$ minucie rower miał za sobą $11\ \text{km}$, a w $40.$ minucie – $8\ \text{km}$:'
        eq: '\Delta s_2 = 11\ \text{km} - 8\ \text{km} = 3\ \text{km}'
        note: 'Upływ czasu to $50\ \text{min} - 40\ \text{min} = 10\ \text{min}$, czyli $\frac{1}{6}$ godziny.'
        op: 'Dzielimy drogę $3\ \text{km}$ przez czas $\frac{1}{6}\ \text{h}$'
        why: 'Godzina ma $60$ minut, a $10$ minut to jej szósta część ($60 : 10 = 6$). Czas zapisujemy w godzinach, żeby prędkość wyszła w $\text{km/h}$ – tak samo jak $v_1$.'
      - eq: 'v_2 = \frac{3\ \text{km}}{\frac{1}{6}\ \text{h}}'
        op: 'Mnożymy $3\ \text{km}$ przez $6$'
        why: 'W jednej godzinie mieści się sześć dziesięciominutowych odcinków ($6 \cdot 10\ \text{min} = 60\ \text{min}$). Jadąc tak samo szybko przez całą godzinę, rower przejechałby $6$ razy więcej niż $3\ \text{km}$.'
      - eq: 'v_2 = 3 \cdot 6\ \text{km/h}'
    final: 'v_2 = 18\ \text{km/h}'
result: '1. Rower stał w miejscu między **30. a 40. minutą** (odcinek **poziomy** na wykresie). 2. Ponieważ $18\ \text{km/h} > 16\ \text{km/h}$, **najszybszy był odcinek od 40. do 50. minuty** – choć przebyta droga była krótsza ($3\ \text{km}$ zamiast $4\ \text{km}$), trwała wyraźnie krócej, więc na wykresie ta linia jest najbardziej stroma.'
```

Sprawdź odpowiedzi z zadania 2 na wykresie wycieczki.

```scene
model: fizyka/trojkat-przyrostow
title: Wycieczka rowerowa z postojem
caption: 'Wykres drogi od czasu z tabeli w zadaniu 2. Przeciągaj znaczniki t₁ i t₂ – w ramce zobaczysz przebytą drogę, czas i prędkość.'
height: 440
params: { dane: rower, tryb: przyrost, t1: 0, t2: 15 }
controls:
  - { id: t1, label: Początek t₁, type: slider, min: 0, max: 50, step: 1, value: 0, unit: min }
  - { id: t2, label: Koniec t₂, type: slider, min: 0, max: 50, step: 1, value: 15, unit: min }
steps:
  - title: Pierwsze 15 minut
    text: 'Rower przejechał $\Delta s = 4\ \text{km}$ w czasie $\Delta t = 15\ \text{min}$. W godzinę – 4 razy dłużej – przejechałby 16 km: **16 km/h**.'
    focus: tempo
    state: { t1: 0, t2: 15 }
  - title: Postój
    text: 'Między 30. a 40. minutą droga się nie zmienia: $\Delta s = 0$. Wykres jest **poziomy**, trójkąt spłaszcza się do kreski, prędkość wynosi 0.'
    state: { t1: 30, t2: 40 }
  - title: Ostatni odcinek
    text: '3 km w 10 minut – krócej niż 4 km, ale w krótszym czasie. W godzinę byłoby 6 razy więcej: **18 km/h**. Ten odcinek jest najbardziej stromy.'
    focus: przyrost-wartosci
    state: { t1: 40, t2: 50 }
  - title: Cała wycieczka
    text: 'Od startu do mety: 11 km w 50 minut. Średnie tempo jest mniejsze niż na każdym odcinku jazdy – bo wlicza się w nie postój.'
    state: { t1: 0, t2: 50 }
parts:
  - id: krzywa
    name: Wykres drogi
    text: 'Między pomiarami rower jedzie równo, więc wykres składa się z odcinków prostych.'
  - id: znacznik
    name: Znaczniki t₁ i t₂
    text: 'Początek i koniec przedziału czasu – przeciągnij je po osi.'
  - id: przyrost-czasu
    name: Δt – upływ czasu
    text: 'Poziomy bok trójkąta.'
  - id: przyrost-wartosci
    name: Δs – przebyta droga
    text: 'Pionowy bok trójkąta: droga na końcu minus droga na początku.'
  - id: tempo
    name: Prędkość
    text: 'Tempo zmiany drogi: $\dfrac{\Delta s}{\Delta t}$. W km/min albo – po pomnożeniu przez 60 – w km/h.'
```

```match
title: Połącz wygląd wykresu z jego znaczeniem
pairs:
  - { left: 'poziomy odcinek wykresu drogi od czasu', right: 'ciało stoi w miejscu (prędkość = 0)' }
  - { left: 'bardzo stroma linia opadająca w dół', right: 'badana wielkość gwałtownie maleje' }
  - { left: 'linia prosta wznosząca się pod stałym kątem', right: 'wielkość rośnie w stałym tempie' }
  - { left: 'krzywa opadająca coraz łagodniej', right: 'spadek wielkości stopniowo zwalnia' }
  - { left: 'odczytanie wartości między dwoma punktami pomiarowymi', right: 'interpolacja' }
```

## Sprawdź się

```quiz
title: Sprawdź się – zmiana i tempo zmiany
questions:
  - question: 'Temperatura w pokoju wzrosła z 17 °C do 22 °C. Ile wynosi zmiana temperatury ΔT?'
    options:
      - text: '5 °C'
        correct: true
      - text: '39 °C'
        feedback: Zmiana to różnica wartości końcowej i początkowej, a nie ich suma.
      - text: '17 °C'
    explanation: |
      Odejmujemy temperaturę początkową od końcowej:

      $$
      \Delta T = 22\ \text{°C} - 17\ \text{°C} = 5\ \text{°C}
      $$
  - question: 'Poziom wody w beczce podniósł się o 24 cm w ciągu 6 godzin. Ile wynosiło średnie tempo podnoszenia się wody?'
    options:
      - text: '4 cm/h'
        correct: true
      - text: '144 cm/h'
        feedback: Dzielimy zmianę przez czas, a nie mnożymy.
      - text: '0,25 cm/h'
        feedback: Odwrotnie! Podziel centymetry przez godziny, nie godziny przez centymetry.
    explanation: |
      Tempo zmiany obliczamy, dzieląc zmianę wysokości wody przez czas:

      $$
      \text{tempo} = \frac{\Delta h}{\Delta t}
      $$

      Podstawiamy dane z zadania ($\Delta h = 24\ \text{cm}$, $\Delta t = 6\ \text{h}$):

      $$
      \text{tempo} = \frac{24\ \text{cm}}{6\ \text{h}} = 4\ \text{cm/h}
      $$
  - question: Co oznacza poziomy odcinek na wykresie temperatury wody od czasu podgrzewania?
    options:
      - text: 'temperatura w tym czasie się nie zmienia (tempo zmiany wynosi 0 °C/min)'
        correct: true
      - text: 'temperatura rośnie w stałym tempie'
        feedback: Stały wzrost daje prostą nachyloną w górę, a nie poziomą.
      - text: 'temperatura spadła do zera'
        feedback: Poziomy odcinek może leżeć na dowolnej wysokości, np. przy wrzącej wodzie na 100 °C!
  - question: 'Na jednym wykresie narysowano stygnięcie dwóch kubków: linia kubka X opada dużo bardziej stromo niż linia kubka Y. Co z tego wynika?'
    options:
      - text: 'kubek X stygnie szybciej niż kubek Y'
        correct: true
      - text: 'kubek Y stygnie szybciej niż kubek X'
        feedback: Im bardziej stroma linia, tym większa zmiana w tym samym czasie – czyli szybsze stygnięcie.
      - text: 'oba kubki stygną w tym samym tempie'
  - question: 'W doświadczeniu zmierzono temperaturę w 2. minucie (84 °C) i w 6. minucie (76 °C). Jak nazywa się odczytanie z gładkiego wykresu przybliżonej temperatury dla 4. minuty?'
    options:
      - text: 'interpolacja'
        correct: true
      - text: 'błąd paralaksy'
        feedback: Błąd paralaksy powstaje przy patrzeniu na podziałkę przyrządu z ukosa.
      - text: 'działka elementarna'
        feedback: Działka elementarna to najmniejszy odstęp na podziałce przyrządu.
```

## Podsumowanie

- Z gładkiego wykresu można odczytywać wartości również **między** punktami pomiarowymi – to **interpolacja**.
- **Zmiana wielkości fizycznej** ($\Delta T$, $\Delta s$, $\Delta h$) to różnica między wartością końcową a początkową.
- **Tempo zmiany** mówi, o ile wielkość zmienia się w jednej jednostce czasu: dzielimy zmianę przez czas ($\dfrac{\Delta T}{\Delta t}$, $\dfrac{\Delta h}{\Delta t}$, $\dfrac{\Delta s}{\Delta t}$).
- **Prędkość** to szczególny przypadek tempa zmiany – tempo zmiany przebytej drogi w czasie.
- Kształt wykresu zdradza tempo bez liczenia: **bardziej stromo = szybciej**, **poziomo = brak zmiany**.
