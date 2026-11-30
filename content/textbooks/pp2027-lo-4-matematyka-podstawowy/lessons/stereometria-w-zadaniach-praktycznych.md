---
title: "Stereometria w architekturze, opakowaniach i inżynierii: zadania wieloetapowe"
requirements: ["IV.12", "IV.13", "VI.2"]
minutes: 45
status: szkic
goals:
  - przełożysz opis realnego obiektu (dach, puszka, silos, tort, doniczka) na model matematyczny z brył lub ich złożeń,
  - bezbłędnie przeliczysz jednostki powierzchni, objętości i pojemności (m³, dm³, litry, cm³, tony),
  - rozstrzygniesz, które ściany bryły złożonej wliczać do zużycia materiału, a które leżą wewnątrz i są puste,
  - odróżnisz prawdziwe skalowanie brył podobnych (k³) od sytuacji, w której rośnie tylko część wymiarów (np. sama średnica przy stałej wysokości).
keywords: [modelowanie matematyczne, bryły złożone, przeliczanie jednostek, litr i metr sześcienny, optymalizacja opakowań, dach czterospadowy, silos, zapas materiału]
---

## Kiedy jeden błąd w stereometrii kosztuje tysiące złotych?

Cieśla zamawiający dachówkę na czterospadowy dach, projektant aluminiowych puszek, rolnik wybierający silos na zbiory pszenicy i cukiernik przygotowujący większy tort weselny rozwiązują **dokładnie te same zadania**, które pojawiają się na maturze ze stereometrii. Różnica polega na tym, że w prawdziwym życiu pomylenie promienia ze średnicą albo zgubienie zera przy zamianie $\text{m}^3$ na litry oznacza zamówienie ciężarówki materiału za mało – albo za dużo!

W tej lekcji połączymy całą wiedzę z poprzednich tematów (kąty w 3D, pola, objętości, bryły obrotowe i prawa skali) i rozwiążemy **cztery pełne studia przypadków** z architektury, projektowania opakowań, inżynierii i codziennego życia.

## Złoty niezbędnik inżyniera: przeliczanie jednostek bez pomyłek

Najwięcej punktów w zadaniach praktycznych nie ucieka wcale na trygonometrii, lecz na zamianie jednostek! Zauważ, że wszystkie przeliczniki wynikają wprost z prawa skali $k$, $k^2$ i $k^3$:

| Wielkość | Przelicznik | Skąd to się bierze (na chłopski rozum)? |
|---|---|---|
| **1 litr** | $1\text{ l} = 1\text{ dm}^3 = 1000\text{ cm}^3$ | Kostka $10\text{ cm} \times 10\text{ cm} \times 10\text{ cm}$ ($1\text{ dm}$ krawędzi) mieści dokładnie karton mleka ($1\text{ l}$). |
| **1 metr sześcienny** | $1\text{ m}^3 = 1000\text{ dm}^3 = 1000\text{ l}$ | $1\text{ m} = 10\text{ dm}$, więc w sześcianie $1\text{ m} \times 1\text{ m} \times 1\text{ m}$ mieści się $10^3 = 1000$ litrowych kostek! |
| **1 mililitr** | $1\text{ ml} = 1\text{ cm}^3 = 0{,}001\text{ l}$ | Tysięczna część litra to mała kosteczka o boku $1\text{ cm}$. |
| **1 metr kwadratowy** | $1\text{ m}^2 = 10\,000\text{ cm}^2$ | $1\text{ m} = 100\text{ cm}$, więc kwadrat $1\text{ m} \times 1\text{ m}$ ma $100^2 = 10\,000$ kwadracików $1\text{ cm}^2$ (NIE $100$!). |
| **Masa i gęstość** | $m = \rho \cdot V$, $1\text{ t} = 1000\text{ kg}$ | Jeśli $1\text{ m}^3$ pszenicy waży $780\text{ kg}$, to $V\text{ m}^3$ waży $780 \cdot V\text{ kg} = 0{,}78 \cdot V\text{ ton}$. |

```steps
title: Pięć kroków rozwiązywania każdego zadania praktycznego ze stereometrii
steps:
  - icon: 🏗️
    title: Przetłumacz opis na bryły (i ustal, czego NIE liczyć!)
    text: 'Zdecyduj, czy chodzi o ostrosłup, walec, stożek czy ich złożenie. W zadaniach o zużyciu materiału zawsze pytaj: **czy malujemy dno, sufit albo ściankę wewnętrzną?** (Dach nie potrzebuje dachówki na suficie, a silos nie ma blaszanej przegrody między walcem a lejem!)'
  - icon: 📏
    title: Sprowadź wszystkie wymiary do jednej jednostki
    text: 'Zanim cokolwiek podstawisz do wzoru, zamień wszystkie długości na tę samą jednostkę (np. wszystko na metry albo wszystko na centymetry).'
  - icon: 📐
    title: Wyciągnij płaskie przekroje i policz brakujące wymiary
    text: 'Użyj trygonometrii i twierdzenia Pitagorasa, zostawiając pierwiastki i $\pi$ w postaci dokładnej tak długo, jak to możliwe.'
  - icon: 🧮
    title: Oblicz pola, objętości, zapas procentowy i liczbę opakowań
    text: 'Zapas $+10\%$ oznacza mnożenie przez $1{,}1$. Gdy liczysz liczbę paczek dachówki, puszek farby albo worków ziemi, **zawsze zaokrąglaj w górę** do pełnej sztuki – sklep nie sprzeda $0{,}08$ paczki!'
  - icon: 🧐
    title: Zrób test zdrowego rozsądku
    text: 'Czy wysokość dachu $3{,}5\text{ m}$ brzmi realnie? Czy w dużym silosie zmieści się około $200$ ton zboża, a nie $0{,}2$ tony albo $200\,000$ ton? Ten 5-sekundowy test natychmiast wyłapuje pomyłki w zerach.'
done: Gotowe narzędzia w dłoni – wchodzimy do czterech prawdziwych pracowni!
```

## Studium przypadku 1 (Architektura): Dach czterospadowy i zakup dachówki

**Problem:** Budynek na planie kwadratu o boku $a = 12\text{ m}$ ma dach czterospadowy w kształcie ostrosłupa prawidłowego czworokątnego. Połacie (ściany boczne) dachu są nachylone do płaszczyzny sufitu pod kątem $\beta = 30^\circ$.
a) Oblicz wysokość dachu $H$ oraz długość krokwi środkowej (wysokości ściany bocznej $h_b$).
b) Oblicz powierzchnię dachu, a następnie ustal, ile pełnych paczek dachówki trzeba zamówić, jeśli na docinki należy doliczyć **$10\%$ zapasu**, a jedna paczka wystarcza na $2{,}5\text{ m}^2$. Przyjmij $\sqrt{3} \approx 1{,}73$.

```scene
model: matematyka/przekroje-graniastoslupa-i-ostroslupa
title: Dach czterospadowy jako ostrosłup
caption: 'Budynek $12\ \text{m} \times 12\ \text{m}$, połacie nachylone do sufitu pod kątem $30^\circ$. Suwak „Rozłóż dach” kładzie połacie na płasko – widać, ile powierzchni kryje dachówka.'
height: 480
params: { n: 4, a: 12, dane: kat-sciany, krawedz: b, jedn: m }
controls:
  - { id: alfa, label: Nachylenie połaci, type: slider, min: 15, max: 45, step: 15, value: 30, unit: '°' }
  - { id: rozloz, label: Rozłóż dach, type: slider, min: 0, max: 100, step: 10, value: 0 }
  - { id: obrot, label: Obrót bryły, type: slider, min: -180, max: 180, step: 5, value: 50, unit: '°' }
steps:
  - title: Kąt połaci to kąt ściany bocznej
    text: 'Kąt $30^\circ$ leży w trójkącie $SOM$: przy środku krawędzi okapu, między krokwią środkową $h_b$ a odcinkiem $r = \frac{a}{2} = 6\ \text{m}$.'
    state: { alfa: 30, trojkat: 1, licz: brak, rozloz: 0, obrot: 50 }
  - title: Wysokość dachu i krokiew
    text: '$H = 6 \operatorname{tg} 30^\circ = 2\sqrt{3} \approx 3{,}46\ \text{m}$ i $h_b = \frac{6}{\cos 30^\circ} = 4\sqrt{3}\ \text{m}$. Scena liczy z dokładnym $\sqrt{3}$, dlatego pokazuje $6{,}93$, a z $\sqrt{3} \approx 1{,}73$ wychodzi $6{,}92$.'
    state: { alfa: 30, trojkat: 1, licz: brak, rozloz: 0, obrot: 50 }
  - title: Dachówka tylko na połaciach
    text: 'Rozkładamy dach: cztery trójkąty to $P_b$, kwadrat w środku to sufit $P_p$ – jego nie kryjemy. $P_b = 2 \cdot 12 \cdot 4\sqrt{3} = 96\sqrt{3} \approx 166\ \text{m}^2$.'
    state: { alfa: 30, trojkat: 0, licz: pole, etap: 2, rozloz: 100, obrot: 50 }
  - title: Twoja kolej
    text: 'Ustaw nachylenie $45^\circ$. Ile metrów kwadratowych dachówki przybyło? Pamiętaj potem o zapasie $10\%$ i zaokrągleniu paczek w górę.'
    state: { alfa: 45, trojkat: 0, licz: pole, etap: 2, rozloz: 100, obrot: 50 }
parts:
  - id: trojkat
    name: Przekrój przez środek dachu
    text: 'Trójkąt $SOM$: wysokość dachu $H$, połowa szerokości budynku $r$ i krokiew środkowa $h_b$.'
  - id: kat
    name: Nachylenie połaci
    text: 'Kąt dwuścienny między połacią a sufitem – przy środku krawędzi okapu.'
  - id: sciany-boczne
    name: Połacie
    text: 'Cztery trójkątne ściany boczne – tylko je kryjemy dachówką.'
  - id: podstawa
    name: Sufit
    text: 'Podstawa ostrosłupa – nie wchodzi do powierzchni dachu.'
  - id: wysokosc-sciany
    name: Krokiew środkowa
    text: 'Wysokość ściany bocznej $h_b$ – potrzebna do pola połaci.'
  - id: obliczenia
    name: Rachunek
    text: 'Pole podstawy i pole boczne dla ustawionego nachylenia.'
```

**Rozwiązanie krok po kroku:**

1. **Przekrój pionowy przez środek dachu:**
   Kąt $\beta = 30^\circ$ to kąt dwuścienny między ścianą boczną a podstawą! Wyciągamy więc trójkąt prostokątny z przyprostokątnymi $r = \frac{a}{2} = 6\text{ m}$ i $H$ oraz przeciwprostokątną $h_b$:

$$
\operatorname{tg} 30^\circ = \frac{H}{r} \implies \frac{\sqrt{3}}{3} = \frac{H}{6} \implies H = 2\sqrt{3}\text{ m} \approx 3{,}46\text{ m}
$$

$$
\cos 30^\circ = \frac{r}{h_b} \implies \frac{\sqrt{3}}{2} = \frac{6}{h_b} \implies h_b = \frac{12}{\sqrt{3}} = 4\sqrt{3}\text{ m} \approx 6{,}92\text{ m} \quad (\text{dla } \sqrt{3} \approx 1{,}73)
$$

   Kontrola z Pitagorasa: $6^2 + (2\sqrt{3})^2 = 36 + 12 = 48 = (4\sqrt{3})^2$. Zgadza się!

2. **Powierzchnia dachu (tylko pole boczne $P_b$ – sufitu nie kryjemy dachówką!):**

$$
P_b = 4 \cdot \frac{1}{2} \cdot a \cdot h_b = 2 \cdot 12 \cdot 4\sqrt{3} = 96\sqrt{3}\text{ m}^2
$$

   Podstawiamy przybliżenie $\sqrt{3} \approx 1{,}73$:

$$
P_b \approx 96 \cdot 1{,}73 = 166{,}08\text{ m}^2
$$

3. **Doliczenie $10\%$ zapasu na docinki i liczba paczek:**

$$
P_{\text{zakup}} = 1{,}1 \cdot 166{,}08 = 182{,}688\text{ m}^2
$$

$$
\text{liczba paczek} = \frac{182{,}688}{2{,}5} = 73{,}0752
$$

   Ponieważ $73$ paczki starczyłyby na $73 \cdot 2{,}5 = 182{,}5\text{ m}^2$ (czyli odrobinę za mało!), należy zamówić **$74$ paczki** dachówki.

## Studium przypadku 2 (Projektowanie opakowań): Która puszka zużywa najmniej blachy?

**Problem:** Producent napojów chce wprowadzić walcową puszkę o dokładnie tej samej pojemności $V = 128\pi\text{ cm}^3$ (około $402\text{ ml}$). Projektanci przedstawili trzy warianty:
- **Wariant A (wysoka i bardzo wąska):** $r_A = 2\text{ cm}$, $H_A = 32\text{ cm}$,
- **Wariant B (proporcjonalna – przekrój osiowy to kwadrat $H = 2r$):** $r_B = 4\text{ cm}$, $H_B = 8\text{ cm}$,
- **Wariant C (szeroka i płaska jak puszka tuńczyka):** $r_C = 8\text{ cm}$, $H_C = 2\text{ cm}$.

```scene
model: matematyka/przekroj-osiowy-i-rozwiniecie
title: Puszki o tej samej pojemności
caption: 'Każda puszka mieści $128\pi\ \text{cm}^3$: gdy zmieniasz promień, wysokość dopasowuje się sama ($H = \frac{128}{r^2}$). Wszystkie puszki są w tej samej skali; wykres pokazuje zużycie blachy.'
height: 480
params: { bryla: walec, objetosc: 128, rmin: 2, rmax: 8, licz: puszka, wykres: true, jedn: cm }
controls:
  - { id: r, label: Promień r, type: slider, min: 2, max: 8, step: 1, value: 2, unit: cm }
steps:
  - title: 'Wariant A: wysoka i wąska'
    text: '$r = 2$, $H = 32$. Denka są małe ($8\pi$), ale ścianka boczna ogromna ($128\pi$): razem $136\pi\ \text{cm}^2$.'
    state: { r: 2 }
  - title: 'Wariant B: H = 2r'
    text: '$r = 4$, $H = 8$ – przekrój osiowy jest kwadratem. Denka $32\pi$ i ścianka $64\pi$: razem tylko $96\pi\ \text{cm}^2$, najmniej ze wszystkich.'
    state: { r: 4 }
  - title: 'Wariant C: szeroka i płaska'
    text: '$r = 8$, $H = 2$. Teraz to denka zabierają najwięcej ($128\pi$): razem $160\pi\ \text{cm}^2$.'
    state: { r: 8 }
  - title: Twoja kolej
    text: 'Przesuwaj suwak i patrz na kropkę na wykresie. Przy którym $r$ jest najniżej – i jaki jest wtedy stosunek $H$ do $r$?'
    state: { r: 3 }
parts:
  - id: podstawa
    name: Denka
    text: 'Dwa koła: $2\pi r^2$ – rosną z kwadratem promienia.'
  - id: powierzchnia-boczna
    name: Ścianka boczna
    text: 'Prostokąt $2\pi r \times H$; przy stałej objętości $2\pi r H = \frac{256\pi}{r}$ – maleje, gdy puszka się poszerza.'
  - id: wykres
    name: Wykres zużycia blachy
    text: 'Pole całkowite $P_c(r) = 2\pi r^2 + \frac{256\pi}{r}$ – najmniejsze dla $r = 4$, czyli $H = 2r$.'
  - id: obliczenia
    name: Rachunek
    text: 'Pola denek, ścianki i całej puszki dla ustawionego promienia.'
```

Sprawdź, czy wszystkie trzy mieszczą tyle samo napoju, i porównaj zużycie blachy (pole całkowite $P_c = 2\pi r^2 + 2\pi r H$).

**Rozwiązanie i analiza inżynierska:**

| Wariant puszki | Wymiary ($r$, $H$) | Objętość $V = \pi r^2 H$ | Pole denek ($2\pi r^2$) | Pole ścianki bocznej ($2\pi r H$) | Całkowite zużycie blachy $P_c$ |
|---|---|---|---|---|---|
| **A (smukła)** | $r = 2\text{ cm}$, $H = 32\text{ cm}$ | $128\pi\text{ cm}^3$ | $8\pi\text{ cm}^2$ | $128\pi\text{ cm}^2$ | **$136\pi\text{ cm}^2$** |
| **B ($H = 2r$)** | $r = 4\text{ cm}$, $H = 8\text{ cm}$ | $128\pi\text{ cm}^3$ | $32\pi\text{ cm}^2$ | $64\pi\text{ cm}^2$ | **$96\pi\text{ cm}^2$ (minimum!)** |
| **C (płaska)** | $r = 8\text{ cm}$, $H = 2\text{ cm}$ | $128\pi\text{ cm}^3$ | $128\pi\text{ cm}^2$ | $32\pi\text{ cm}^2$ | **$160\pi\text{ cm}^2$** |

Porównaj oszczędności dla wariantu B (w skali milionów puszek to gigantyczne pieniądze i tony zaoszczędzonego aluminium!):
- Względem puszki smukłej A: $\frac{136\pi - 96\pi}{136\pi} = \frac{40}{136} = \frac{5}{17} \approx 29{,}4\%$ mniej blachy!
- Względem puszki płaskiej C: $\frac{160\pi - 96\pi}{160\pi} = \frac{64}{160} = 40\%$ mniej blachy!

```callout
kind: ciekawostka
title: Dlaczego wariant H = 2r wygrywa – i czemu puszka w sklepie jest jednak trochę wyższa?
text: 'Gdy puszka jest zbyt wąska, marnujesz ogrom blachy na wysoką ściankę boczną ($128\pi$). Gdy jest zbyt płaska, marnujesz ogrom blachy na dwa wielkie denka ($128\pi$). Matematyczne minimum zużycia materiału przy jednakowej grubości ścianek wypada dokładnie dla **$H = 2r$** – wtedy pole ściany bocznej ($2\pi r H = 4\pi r^2$) stanowi dokładnie dwukrotność pola obu denek ($2\pi r^2$), dając idealny kompromis (walec „najbardziej zbliżony do kuli”). A dlaczego prawdziwa puszka napoju jest nieco smuklejsza? Z dwóch powodów inżynierskich: górne wieczko z zawleczką musi być zrobione z **grubszego** (i droższego) aluminium, żeby wytrzymać ciśnienie gazu, więc opłaca się je lekko zwęzić, a poza tym smuklejszą puszkę wygodniej utrzymać w dłoni!'
```

## Studium przypadku 3 (Inżynieria rolnicza): Silos zbożowy – metry sześcienne, litry i tony

**Problem:** Metalowy silos na pszenicę ma kształt bryły złożonej z walca o średnicy $d = 6\text{ m}$ i wysokości $H_1 = 8\text{ m}$ oraz dolnego stożkowego leja wysypowego o tej samej średnicy i wysokości $H_2 = 4\text{ m}$. Góra silosu jest przykryta płaskim okrągłym dachem.
a) Oblicz pojemność silosu w metrach sześciennych i w litrach (przyjmij $\pi \approx 3{,}14$).
b) Ile ton pszenicy zmieści się w pełnym silosie, jeśli $1\text{ m}^3$ pszenicy waży $780\text{ kg}$?
c) Ile metrów kwadratowych blachy potrzeba na zewnętrzną powłokę silosu (płaski dach + ściana walca + lej stożkowy)?

```text
          +------ 6 m ------+   <- płaski dach: koło o promieniu r = 3 m
          |                 |
          |      WALEC      | H1 = 8 m
          |     (r = 3 m)   |
          |                 |
          + - - - - - - - - +   <- UWAGA: ten krążek jest PUSTY w środku!
           \  LEJ STOŻKOWY /       (ziarno musi swobodnie spływać w dół!)
         l  \  (H2 = 4 m) /  l = sqrt(3^2 + 4^2) = 5 m
             '.         .'
               '.     .'
                 '. .'
                   v
```

```scene
model: matematyka/przekroj-osiowy-i-rozwiniecie
title: Silos – walec na stożkowym leju
caption: 'Model w prawdziwych proporcjach: walec o promieniu $3\ \text{m}$ i wysokości $H_1$ na leju o wysokości $4\ \text{m}$. Różowa przerywana linia to krążek styku – w silosie go nie ma.'
height: 480
params: { bryla: silos, r: 3, H2: 4, pi: 3.14, jedn: m, licz: silos }
controls:
  - { id: H1, label: Wysokość walca H₁, type: slider, min: 4, max: 12, step: 1, value: 8, unit: m }
  - { id: pochyl, label: Patrz z góry, type: slider, min: 5, max: 60, step: 5, value: 22, unit: '°' }
steps:
  - title: Bryła złożona
    text: 'Silos to walec ($r = 3\ \text{m}$, $H_1 = 8\ \text{m}$) i stożkowy lej ($H_2 = 4\ \text{m}$) o tej samej średnicy $6\ \text{m}$.'
    state: { H1: 8, pochyl: 22 }
  - title: Pusty krążek styku
    text: 'Między walcem a lejem nie ma blachy – ziarno musi spływać w dół. Ten krążek nie wchodzi ani do objętości dwa razy, ani do blachy.'
    focus: styk
    state: { H1: 8, pochyl: 35 }
  - title: Objętość i blacha
    text: '$V = 72\pi + 12\pi = 84\pi \approx 263{,}76\ \text{m}^3$, a blacha: dach $9\pi$, ściana walca $48\pi$ i lej $15\pi$ (tworząca $l = 5\ \text{m}$) – razem $72\pi \approx 226{,}08\ \text{m}^2$.'
    state: { H1: 8, pochyl: 22 }
  - title: Twoja kolej
    text: 'Ustaw $H_1 = 10\ \text{m}$. O ile metrów sześciennych wzrosła pojemność i ile to ton pszenicy przy $780\ \text{kg}$ na $1\ \text{m}^3$?'
    state: { H1: 10, pochyl: 22 }
parts:
  - id: powierzchnia-boczna
    name: Ściana walca
    text: 'Prostokąt po rozwinięciu: $2\pi r H_1$.'
  - id: lej
    name: Lej stożkowy
    text: 'Pole boczne stożka $\pi r l$, objętość $\frac{1}{3}\pi r^2 H_2$.'
  - id: dach
    name: Płaski dach
    text: 'Koło o promieniu $r$: $\pi r^2$.'
  - id: styk
    name: Krążek styku
    text: 'Wspólna podstawa walca i leja – leży w środku bryły, więc nie liczymy jej do powierzchni zewnętrznej.'
  - id: obliczenia
    name: Rachunek
    text: 'Z przybliżeniem $\pi \approx 3{,}14$, jak w zadaniu.'
```

**Rozwiązanie krok po kroku:**

1. **Promień podstawy:** średnica wynosi $d = 6\text{ m}$, więc promień to **$r = 3\text{ m}$**.

2. **Objętość silosu (walec + stożek):**

$$
V_1 = \pi r^2 H_1 = \pi \cdot 3^2 \cdot 8 = 72\pi\text{ m}^3
$$

$$
V_2 = \frac{1}{3} \pi r^2 H_2 = \frac{1}{3} \pi \cdot 3^2 \cdot 4 = 12\pi\text{ m}^3
$$

$$
V = V_1 + V_2 = 72\pi + 12\pi = 84\pi\text{ m}^3
$$

   Dla $\pi \approx 3{,}14$:

$$
V \approx 84 \cdot 3{,}14 = 263{,}76\text{ m}^3
$$

   Zamiana na litry ($1\text{ m}^3 = 1000\text{ l}$):

$$
V \approx 263{,}76 \cdot 1000 = 263\,760\text{ l}
$$

3. **Masa pszenicy w tonach:** $780\text{ kg} = 0{,}78\text{ t}$ na każdy metr sześcienny, więc:

$$
m \approx 263{,}76 \cdot 0{,}78 = 205{,}7328\text{ t} \approx 205{,}7\text{ tony}
$$

4. **Powierzchnia zewnętrznej blachy (uwaga: wewnętrznego koła styku NIE liczymy!):**
   Najpierw obliczamy tworzącą leja stożkowego (trójka pitagorejska $3, 4, 5$):

$$
l = \sqrt{r^2 + H_2^2} = \sqrt{3^2 + 4^2} = \sqrt{25} = 5\text{ m}
$$

   Sumujemy trzy zewnętrzne części:

$$
P_{\text{dach}} = \pi r^2 = 9\pi\text{ m}^2, \qquad P_{b,\text{walca}} = 2\pi r H_1 = 48\pi\text{ m}^2, \qquad P_{b,\text{stożka}} = \pi r l = 15\pi\text{ m}^2
$$

$$
P = (9 + 48 + 15)\pi = 72\pi\text{ m}^2 \approx 72 \cdot 3{,}14 = 226{,}08\text{ m}^2
$$

## Studium przypadku 4 (Skalowanie w praktyce): Większy tort – pułapka podobieństwa!

**Problem:** Cukiernia piecze klasyczny tort walcowy o średnicy $20\text{ cm}$ i wysokości $8\text{ cm}$, zużywając na niego $600\text{ g}$ kremu oraz $200\text{ g}$ polewy. Klient zamawia większy tort o **średnicy większej o $50\%$** (czyli $30\text{ cm}$). Ile potrzeba kremu i polewy?

**Uwaga – to klasyczna pułapka modelowania!** Nie wolno odruchowo podstawić $k^3$ bez zadania jednego kluczowego pytania: *czy wysokość tortu też rośnie o $50\%$, czy zostaje taka sama?*

- **Sytuacja A: Tort rośnie proporcjonalnie we wszystkich kierunkach (bryły podobne w skali $k = 1{,}5$):**
  Wysokość rośnie z $8\text{ cm}$ do $12\text{ cm}$. Wtedy działają wprost prawa skali $k^2$ i $k^3$:
  - objętość (krem w środku) rośnie $k^3 = 1{,}5^3 = 3{,}375$ razy:
    $$
    \text{krem} = 600\text{ g} \cdot 3{,}375 = 2025\text{ g} = 2{,}025\text{ kg}
    $$
  - powierzchnia (polewa na zewnątrz) rośnie $k^2 = 1{,}5^2 = 2{,}25$ razy:
    $$
    \text{polewa} = 200\text{ g} \cdot 2{,}25 = 450\text{ g}
    $$

- **Sytuacja B: Wysokość tortu pozostaje bez zmian ($H = 8\text{ cm}$), rośnie TYLKO średnica o $50\%$!**
  Teraz oba torty **NIE są bryłami podobnymi** (nowy jest wyraźnie bardziej płaski!). Spójrzmy wprost na wzór na objętość walca $V = \pi r^2 H$:
  - promień $r$ rośnie $1{,}5$ razy (wchodzi w kwadracie: $1{,}5^2 = 2{,}25$),
  - wysokość $H$ się nie zmienia (mnożnik $1$),
  - więc objętość i ilość kremu rosną tylko **$2{,}25$ razy** (a nie $3{,}375$!):
    $$
    \text{krem} = 600\text{ g} \cdot 2{,}25 = 1350\text{ g} = 1{,}35\text{ kg}
    $$
  - uwaga na polewę w sytuacji B: pole górnego koła ($\pi r^2$) rośnie $2{,}25$ razy, ale pole ścianki bocznej ($2\pi r H$) przy stałym $H$ rośnie tylko $1{,}5$ razy! Nie wolno więc mnożyć polewy ani przez $2{,}25$, ani przez $1{,}5$ – tutaj całkowite pole zewnętrzne (góra + bok) wzrasta z $\pi\cdot 10^2 + 2\pi\cdot 10\cdot 8 = 260\pi\text{ cm}^2$ do $\pi\cdot 15^2 + 2\pi\cdot 15\cdot 8 = 465\pi\text{ cm}^2$, czyli ok. $1{,}79$ razy (potrzeba ok. $358\text{ g}$ polewy zamiast $450\text{ g}$).

```callout
kind: zapamietaj
title: Zawsze sprawdzaj, czy skalujesz WSZYSTKIE wymiary!
text: 'Prawo $V_2 = k^3 V_1$ obowiązuje wyłącznie dla **brył podobnych** (gdy długość, szerokość i wysokość rosną w tej samej skali $k$ – np. dwie podobne doniczki albo dwie kule). Jeśli zmieniasz tylko średnicę tortu lub garnka przy stałej wysokości, objętość rośnie wyłącznie jak pole podstawy, czyli **$k^2$ razy**!'
```

## Zadania do samodzielnego sprawdzenia

```reveal
title: 'Zadanie 1: Tkanina na namiot o nachyleniu ścian 45°'
prompt: 'Namiot ma kształt ostrosłupa prawidłowego czworokątnego o krawędzi podstawy $a = 4\text{ m}$. Ściana boczna jest nachylona do podłoża pod kątem $\beta = 45^\circ$. Ile metrów kwadratowych tkaniny trzeba kupić na uszycie czterech ścian bocznych (bez podłogi), jeśli doliczamy $10\%$ na szwy i docinki? Przyjmij $\sqrt{2} \approx 1{,}41$.'
hint: 'Wyznacz $r = \frac{a}{2} = 2\text{ m}$. W trójkącie prostokątnym $(r, H, h_b)$ o kącie $45^\circ$ obie przyprostokątne są równe ($H = r$), a przeciwprostokątna wynosi $h_b = r\sqrt{2}$.'
answer: |
  Połowa krawędzi podstawy wynosi $r = \frac{4}{2} = 2\text{ m}$.

  Ponieważ kąt nachylenia ściany bocznej to $\beta = 45^\circ$, w trójkącie prostokątnym $(r, H, h_b)$ mamy $H = r = 2\text{ m}$ oraz:
  $h_b = r\sqrt{2} = 2\sqrt{2}\text{ m}$.

  Pole czterech ścian bocznych (bez podłogi):
  $P_b = 4 \cdot \frac{1}{2} \cdot 4 \cdot 2\sqrt{2} = 16\sqrt{2}\text{ m}^2 \approx 16 \cdot 1{,}41 = 22{,}56\text{ m}^2$.

  Z doliczeniem $10\%$ zapasu:
  $P_{\text{zakup}} = 1{,}1 \cdot 22{,}56 = 24{,}816\text{ m}^2 \approx 24{,}8\text{ m}^2$.
```

```reveal
title: 'Zadanie 2: Podobne doniczki i zakup worków z ziemią'
prompt: 'Mała doniczka mieści $2\text{ l}$ ziemi. Większa doniczka z tej samej serii jest bryłą podobną do małej, ale ma średnicę o $50\%$ większą (i proporcjonalnie większą wysokość). Ile $5\text{-litrowych}$ worków ziemi trzeba kupić, aby wypełnić $4$ takie duże doniczki?'
hint: 'Doniczki są podobne w skali $k = 1{,}5$, więc pojemność jednej dużej doniczki rośnie $1{,}5^3$ razy. Potem pomnóż przez $4$ i zaokrąglij liczbę worków w górę!'
answer: |
  Skala podobieństwa doniczek wynosi $k = 1{,}5$, więc pojemność rośnie:
  $k^3 = 1{,}5^3 = 3{,}375\text{ razy}$.

  Jedna duża doniczka mieści:
  $2\text{ l} \cdot 3{,}375 = 6{,}75\text{ l}$ ziemi.

  Cztery duże doniczki wymagają łącznie:
  $4 \cdot 6{,}75\text{ l} = 27\text{ l}$ ziemi.

  Liczba $5\text{-litrowych}$ worków: $\frac{27}{5} = 5{,}4$, więc trzeba kupić **$6$ worków** ziemi.
```

## Ćwiczenie aktywne: Dobierz właściwy model matematyczny

```match
title: Od problemu inżynierskiego do wzoru
task: 'Połącz praktyczne pytanie z właściwym sposobem jego zamodelowania.'
pairs:
  - { left: 'Ile dachówki (z $10\%$ zapasu) potrzeba na dach ostrosłupowy?', right: '$1{,}1 \cdot P_b$ ostrosłupa (bez podstawy!)' }
  - { left: 'Ile blachy potrzeba na zewnętrzną powłokę silosu (walec + stożek + płaski dach)?', right: '$P_{\text{dachu}} + P_{b,\text{walca}} + P_{b,\text{stożka}}$ (bez krążka w środku)' }
  - { left: 'Jak przeliczyć objętość zbiornika z $\text{m}^3$ na litry?', right: 'Pomnożyć wynik w $\text{m}^3$ przez $1000$' }
  - { left: 'Ile razy więcej ciasta trzeba na tort o $50\%$ szerszy, ale o tej samej wysokości?', right: '$1{,}5^2 = 2{,}25$ razy (bryły nie są podobne)' }
  - { left: 'Ile razy więcej ziemi mieści podobna doniczka o $50\%$ większej średnicy i wysokości?', right: '$1{,}5^3 = 3{,}375$ razy (bryły podobne)' }
```

## Sprawdź się

```quiz
title: Quiz – stereometria w praktyce
questions:
  - question: 'Zbiornik na deszczówkę ma objętość $2{,}4\text{ m}^3$. Ile litrów wody zmieści się w tym zbiorniku?'
    options:
      - text: '$2400\text{ l}$'
        correct: true
      - text: '$240\text{ l}$'
        feedback: 'Pamiętaj, że $1\text{ m}^3 = 1000\text{ dm}^3 = 1000\text{ l}$, więc mnożymy przez $1000$, a nie przez $100$!'
      - text: '$24\,000\text{ l}$'
        feedback: 'O jedno zero za dużo: $2{,}4 \cdot 1000 = 2400\text{ l}$.'
    explanation: 'Jeden metr sześcienny to dokładnie $1000$ litrów, dlatego $2{,}4\text{ m}^3 = 2{,}4 \cdot 1000\text{ l} = 2400\text{ l}$.'
  - question: 'Silos składa się z walca przykrytego od góry płaskim dachem oraz dolnego leja stożkowego. Obliczając powierzchnię farby potrzebnej do pomalowania silosu z zewnątrz, której części NIE uwzględniamy?'
    options:
      - text: 'Wspólnego koła leżącego na styku walca i stożka wewnątrz silosu'
        correct: true
      - text: 'Powierzchni bocznej stożkowego leja'
        feedback: 'Lej stożkowy jest widoczny z zewnątrz i wymaga malowania, więc jego pole boczne $\pi r l$ wliczamy.'
      - text: 'Płaskiego okrągłego dachu na górze silosu'
        feedback: 'Dach jest częścią zewnętrznej powłoki silosu, więc jego pole $\pi r^2$ wliczamy.'
    explanation: 'W bryle złożonej ściany sklejone ze sobą leżą wewnątrz bryły (a w silosie to miejsce jest wręcz otwarte, aby ziarno spływało do leja), więc nigdy nie dodajemy ich do pola zewnętrznego.'
  - question: 'Dla ustalonej objętości walcowej puszki o jednakowej grubości blachy (denka i ściana boczna z tej samej blachy), przy jakiej proporcji wysokości $H$ do promienia $r$ zużycie blachy jest najmniejsze?'
    options:
      - text: 'Gdy $H = 2r$ (przekrój osiowy puszki jest kwadratem)'
        correct: true
      - text: 'Gdy puszka jest maksymalnie wysoka i wąska ($H \gg r$)'
        feedback: 'Bardzo wysoka i cienka puszka ma wprawdzie małe denka, ale ogromną powierzchnię ścianki bocznej, przez co marnuje mnóstwo blachy.'
      - text: 'Gdy puszka jest maksymalnie szeroka i płaska ($r \gg H$)'
        feedback: 'Bardzo płaska puszka ma dwa gigantyczne denka i również zużywa znacznie więcej blachy niż proporcjonalna.'
    explanation: 'Optymalny kompromis między polem obu denek ($2\pi r^2$) a polem ścianki bocznej ($2\pi r H$) wypada dokładnie wtedy, gdy wysokość jest równa średnicy: $H = 2r$.'
  - question: 'Cukiernik zwiększył **wyłącznie średnicę** tortownicy o $50\%$, pozostawiając wysokość tortu bez zmian. Ile razy więcej kremu potrzebuje do przełożenia takiego tortu?'
    options:
      - text: '$2{,}25$ razy więcej'
        correct: true
      - text: '$3{,}375$ razy więcej'
        feedback: 'Wynik $1{,}5^3 = 3{,}375$ byłby poprawny tylko wtedy, gdyby wysokość tortu również wzrosła o $50\%$ (bryły podobne).'
      - text: '$1{,}5$ razy więcej'
        feedback: 'W objętości walca $V = \pi r^2 H$ promień występuje w **kwadracie**, więc zwiększenie średnicy $1{,}5$ razy zwiększa pole koła i objętość $1{,}5^2 = 2{,}25$ razy.'
    explanation: 'Przy stałej wysokości $H$ objętość walca jest proporcjonalna do $r^2$. Wzrost promienia o $50\%$ ($r_2 = 1{,}5 r$) zwiększa więc objętość $1{,}5^2 = 2{,}25$ razy.'
```

## Podsumowanie

- **Najpierw model i jednostki:** zamień wszystkie wymiary na jedną jednostkę i pamiętaj przeliczniki $1\text{ l} = 1\text{ dm}^3$, $1\text{ m}^3 = 1000\text{ l}$ oraz $1\text{ m}^2 = 10\,000\text{ cm}^2$.
- **W bryłach złożonych i dachach myśl o prawdziwym obiekcie:** na dach nie kładzie się dachówki od spodu (liczysz samo $P_b$), a w silosie nie ma przegrody między walcem a stożkiem.
- **Zapas i zakupy w sklepie:** zapas $p\%$ mnoży wynik przez $\left(1 + \frac{p}{100}\right)$, a liczbę paczek, puszek lub worków zawsze zaokrąglasz **w górę** do pełnej liczby.
- **Optymalizacja opakowań:** przy stałej objętości walec o przekroju osiowym będącym kwadratem ($H = 2r$) zużywa najmniej materiału na powierzchnię całkowitą.
- **Pułapka skalowania:** zanim użyjesz $k^3$, sprawdź, czy zmieniły się **wszystkie trzy wymiary** (bryły podobne), czy na przykład tylko średnica przy stałej wysokości (wtedy objętość rośnie jak $k^2$!).
