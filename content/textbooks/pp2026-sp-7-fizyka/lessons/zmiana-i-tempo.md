---
title: "Wykres mówi: o ile i jak szybko?"
requirements: ["1.4"]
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

- Temperatura na dworze wzrosła z $12\ \text{°C}$ do $20\ \text{°C}$:
  $$\Delta T = 20\ \text{°C} - 12\ \text{°C} = +8\ \text{°C}$$
  (wzrosła o $8\ \text{°C}$).
- Temperatura herbaty między 0. a 4. minutą spadła z $90\ \text{°C}$ do $82\ \text{°C}$:
  $$\Delta T = 82\ \text{°C} - 90\ \text{°C} = -8\ \text{°C}$$
  (znak minus informuje, że temperatura **zmalała** o $8\ \text{°C}$).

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

- **Od 0. do 4. minuty:** temperatura spadła o $8\ \text{°C}$ w czasie $\Delta t = 4\ \text{min}$.
  $$\text{tempo stygnięcia} = \frac{8\ \text{°C}}{4\ \text{min}} = 2{,}0\ \text{°C/min}$$
- **Od 16. do 20. minuty:** temperatura spadła z $63\ \text{°C}$ do $58\ \text{°C}$, czyli tylko o $5\ \text{°C}$ w czasie $\Delta t = 4\ \text{min}$.
  $$\text{tempo stygnięcia} = \frac{5\ \text{°C}}{4\ \text{min}} = 1{,}25\ \text{°C/min}$$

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
prompt: 'O godzinie 18:00 pokrywa śnieżna na trawniku miała grubość 6 cm. O godzinie 22:00 zmierzono linijką 18 cm. Oblicz zmianę grubości śniegu $\Delta h$ oraz średnie tempo przybywania śniegu w cm/h.'
hint: 'Najpierw policz różnicę grubości ($\Delta h$) oraz ile godzin minęło od 18:00 do 22:00 ($\Delta t$). Potem podziel $\Delta h$ przez $\Delta t$.'
answer: 'Zmiana grubości śniegu: $\Delta h = 18\ \text{cm} - 6\ \text{cm} = 12\ \text{cm}$. Czas opadu: $\Delta t = 22\ \text{h} - 18\ \text{h} = 4\ \text{h}$. Średnie tempo przybywania śniegu: $\dfrac{12\ \text{cm}}{4\ \text{h}} = 3\ \text{cm/h}$. Średnio co godzinę przybywało 3 cm śniegu.'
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
hint: 'Zamień minuty na godziny (15 min = 0,25 h; 10 min = 1/6 h) albo sprawdź, ile kilometrów przejechałby rower w ciągu 60 minut, gdyby utrzymywał to tempo.'
answer: |
  1. Między **30. a 40. minutą** droga nie zmieniła się ($\Delta s = 8\ \text{km} - 8\ \text{km} = 0\ \text{km}$). Rower stał na postoju, a na wykresie ten odcinek jest idealnie **poziomy**.
  2. Porównajmy tempo zmiany drogi (prędkość):
     - Od 0 do 15 min: $4\ \text{km}$ w $15\ \text{min}$ (czyli w ćwierć godziny) $\Rightarrow 4 \cdot 4 = 16\ \text{km/h}$.
     - Od 40 do 50 min: $\Delta s = 11\ \text{km} - 8\ \text{km} = 3\ \text{km}$ w $\Delta t = 10\ \text{min}$ (czyli w $\frac{1}{6}$ godziny) $\Rightarrow 3 \cdot 6 = 18\ \text{km/h}$.
     Choć na ostatnim odcinku przebyta droga była krótsza (3 km zamiast 4 km), to trwała wyraźnie krócej – dlatego **najszybszy był odcinek od 40. do 50. minuty** (i byłby najbardziej stromy na wykresie)!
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
  - question: 'Poziom wody w beczce podniósł się o 24 cm w ciągu 6 godzin. Ile wynosiło średnie tempo podnoszenia się wody?'
    options:
      - text: '4 cm/h'
        correct: true
      - text: '144 cm/h'
        feedback: Dzielimy zmianę przez czas, a nie mnożymy.
      - text: '0,25 cm/h'
        feedback: Odwrotnie! Podziel centymetry przez godziny, nie godziny przez centymetry.
    explanation: '$\dfrac{\Delta h}{\Delta t} = \dfrac{24\ \text{cm}}{6\ \text{h}} = 4\ \text{cm/h}$.'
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
