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

Cieśla zamawiający dachówkę na czterospadowy dach, projektant aluminiowych puszek, rolnik wybierający silos na pszenicę i cukiernik piekący tort weselny rozwiązują **te same zadania**, które pojawiają się na maturze. Różnica jest prosta: w praktyce pomylenie promienia ze średnicą albo zgubienie zera przy zamianie $\text{m}^3$ na litry oznacza zamówienie ciężarówki materiału za mało – albo za dużo!

W tej lekcji nauczysz się tworzyć **model matematyczny** (uproszczony opis realnego przedmiotu za pomocą znanych brył albo ich złożeń, tzw. **brył złożonych**). Odblokujesz bezbłędną zamianę jednostek oraz pewne rozwiązywanie wieloetapowych zadań praktycznych z dachami, opakowaniami, silosami i skalowaniem.

```recap
title: Zanim zaczniesz – cały zestaw narzędzi stereometrii
prompt: Zadania praktyczne łączą wszystkie cztery wcześniejsze lekcje ze stereometrii. Otwórz wybraną kartę, jeśli chcesz przypomnieć sobie wzory lub trójkąty w bryłach.
tabs:
  - label: Kąty w graniastosłupach i ostrosłupach
    text: 'Nachylenie połaci dachu to kąt dwuścienny między ścianą boczną a podstawą – leży w trójkącie prostokątnym $(r, H, h_b)$.'
    link: /lekcja/pp2027-lo-4-matematyka-podstawowy/katy-w-graniastoslupach-i-ostroslupach
  - label: Pola i objętości wielościanów
    text: 'Dla ostrosłupa prawidłowego $V = \frac{1}{3} P_p \cdot H$, a pole boczne to suma pól trójkątnych ścian $P_b = n \cdot \frac{1}{2} a h_b$.'
    link: /lekcja/pp2027-lo-4-matematyka-podstawowy/pola-i-objetosci-graniastoslupow-i-ostroslupow
  - label: Walec, stożek i kula
    text: 'Walec ma $V = \pi r^2 H$ i $P_b = 2\pi r H$, a stożek $V = \frac{1}{3}\pi r^2 H$ oraz $P_b = \pi r l$, gdzie $l = \sqrt{r^2 + H^2}$.'
    link: /lekcja/pp2027-lo-4-matematyka-podstawowy/walec-stozek-i-kula
  - label: Prawa skali k, k² i k³
    text: 'Skala objętości $k^3$ działa tylko wtedy, gdy proporcjonalnie zmieniają się wszystkie trzy wymiary (bryły są podobne).'
    link: /lekcja/pp2027-lo-4-matematyka-podstawowy/skalowanie-obwodow-pol-i-objetosci
```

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

**Problem:** Budynek na planie kwadratu o boku $a = 12\text{ m}$ ma dach czterospadowy w kształcie ostrosłupa prawidłowego czworokątnego. **Połacie** (cztery pochylone ściany boczne dachu) są nachylone do płaszczyzny sufitu pod kątem $\beta = 30^\circ$.

Wyznacz kolejno:
- **a)** wysokość dachu $H$ oraz długość **krokwi środkowej** (belki biegnącej środkiem połaci od brzegu do czubka – czyli wysokości ściany bocznej $h_b$),
- **b)** powierzchnię dachu oraz liczbę pełnych paczek dachówki (z **$10\%$ zapasu** na docinki, gdy jedna paczka wystarcza na $2{,}5\text{ m}^2$; przyjmij $\sqrt{3} \approx 1{,}73$).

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

```derivation
title: 'Studium przypadku 1 – Dach czterospadowy i zakup dachówki'
intro: 'Kąt $\beta = 30^\circ$ to kąt dwuścienny między ścianą boczną a podstawą. Z przekroju pionowego przez środek dachu wyciągamy trójkąt prostokątny o przyprostokątnych $r = \frac{a}{2} = 6\text{ m}$ i $H$ oraz przeciwprostokątnej $h_b$.'
idea: 'Wysokość i krokiew leżą w jednym trójkącie prostokątnym $(r, H, h_b)$: kąt $30^\circ$ jest przy $r = 6\text{ m}$, naprzeciw niego stoi $H$, a przeciwprostokątną jest krokiew $h_b$. Dachówkę kładziemy tylko na czterech połaciach (sufitu nie kryjemy), doliczamy $10\%$ zapasu i kupujemy pełne paczki.'
parts:
  - label: 'a) wysokość dachu $H$'
    task: '\operatorname{tg} 30^\circ = \frac{H}{r}'
    idea: 'Tangens to przyprostokątna naprzeciw kąta ($H$) podzielona przez przyprostokątną przy kącie ($r$).'
    steps:
      - eq: '\operatorname{tg} 30^\circ = \frac{H}{r}'
        op: 'Podstawiamy $\operatorname{tg} 30^\circ = \frac{\sqrt{3}}{3}$ oraz $r = 6\text{ m}$'
      - eq: '\frac{\sqrt{3}}{3} = \frac{H}{6}'
        op: 'Mnożymy obie strony przez $6$'
        why: 'Mnożenie przez $6$ cofa dzielenie przez $6$ po stronie $H$. Po lewej $6 : 3 = 2$, więc zostaje $2\sqrt{3}$.'
    final: 'H = 2\sqrt{3}\text{ m} \approx 3{,}46\text{ m}'
  - label: 'b) krokiew środkowa $h_b$'
    task: '\cos 30^\circ = \frac{r}{h_b}'
    idea: 'Cosinus to przyprostokątna przy kącie ($r$) podzielona przez przeciwprostokątną ($h_b$). Zostawiamy dokładne $\sqrt{3}$ – przybliżenie dopiero na końcu, żeby nie mnożyć błędów zaokrągleń.'
    steps:
      - eq: '\cos 30^\circ = \frac{r}{h_b}'
        op: 'Podstawiamy $\cos 30^\circ = \frac{\sqrt{3}}{2}$ oraz $r = 6\text{ m}$'
      - eq: '\frac{\sqrt{3}}{2} = \frac{6}{h_b}'
        op: 'Mnożymy na krzyż'
        why: 'Mnożenie na krzyż to pomnożenie obu stron przez oba mianowniki naraz ($2h_b$) – ułamki znikają, a równość zostaje.'
      - eq: 'h_b\sqrt{3} = 12'
        op: 'Dzielimy obie strony przez $\sqrt{3}$'
      - eq: 'h_b = \frac{12}{\sqrt{3}}'
        op: 'Usuwamy niewymierność z mianownika: rozszerzamy ułamek przez $\sqrt{3}$'
        why: 'Licznik i mianownik mnożymy przez to samo, więc wartość ułamka się nie zmienia, a w mianowniku $\sqrt{3} \cdot \sqrt{3} = 3$.'
      - eq: 'h_b = \frac{12\sqrt{3}}{3}'
        op: 'Skracamy: $12 : 3 = 4$'
    final: 'h_b = 4\sqrt{3}\text{ m} \approx 6{,}92\text{ m}'
  - label: 'c) powierzchnia dachu'
    task: 'P_b = 4 \cdot \frac{1}{2} a h_b'
    idea: 'Dach to cztery trójkątne połacie o podstawie $a = 12\text{ m}$ i wysokości $h_b = 4\sqrt{3}\text{ m}$. Sufitu (podstawy ostrosłupa) dachówką nie kryjemy.'
    steps:
      - eq: 'P_b = 2 \cdot 12 \cdot 4\sqrt{3} = 96\sqrt{3}\text{ m}^2'
        op: 'Podstawiamy przybliżenie $\sqrt{3} \approx 1{,}73$'
        why: 'Dopiero na tym etapie przechodzimy na liczbę dziesiętną – potrzebną do zamówienia materiału.'
    final: 'P_b \approx 96 \cdot 1{,}73 = 166{,}08\text{ m}^2'
  - label: 'd) liczba paczek dachówki'
    task: 'n = \frac{1{,}1 \cdot P_b}{2{,}5}'
    idea: 'Zapas $10\%$ to cała powierzchnia ($100\%$) i jeszcze $10\%$, czyli mnożenie przez $1{,}1$. Potem sprawdzamy, ile razy w tej powierzchni mieści się $2{,}5\text{ m}^2$ – tyle pokrywa jedna paczka.'
    steps:
      - eq: 'P_{\text{zakup}} = 1{,}1 \cdot 166{,}08\text{ m}^2 = 182{,}688\text{ m}^2'
        op: 'Dzielimy przez wydajność jednej paczki ($2{,}5\text{ m}^2$)'
      - eq: 'n = \frac{182{,}688}{2{,}5} = 73{,}0752'
        op: 'Zaokrąglamy w górę'
        why: '$73$ paczki starczyłyby na $73 \cdot 2{,}5 = 182{,}5\text{ m}^2$ – odrobinę za mało. Sklep nie sprzeda części paczki, więc liczbę paczek zawsze zaokrąglamy w górę.'
    final: '74\ \text{paczki dachówki}'
result: 'Wysokość dachu wynosi $H = 2\sqrt{3}\text{ m} \approx 3{,}46\text{ m}$, krokiew środkowa $h_b = 4\sqrt{3}\text{ m} \approx 6{,}92\text{ m}$, powierzchnia dachu to ok. $166{,}08\text{ m}^2$, a z $10\%$ zapasem należy zamówić **$74$ paczki** dachówki. Kontrola z twierdzenia Pitagorasa: $6^2 + (2\sqrt{3})^2 = 48$ oraz $(4\sqrt{3})^2 = 48$.'
```

## Studium przypadku 2 (Projektowanie opakowań): Która puszka zużywa najmniej blachy?

**Problem:** Producent napojów chce wprowadzić walcową puszkę o dokładnie tej samej pojemności $V = 128\pi\text{ cm}^3$ (około $402\text{ ml}$). Projektanci przedstawili trzy warianty:

- **Wariant A (wysoka i wąska):** $r_A = 2\text{ cm}$, $H_A = 32\text{ cm}$.
- **Wariant B (proporcjonalna – przekrój osiowy to kwadrat $H = 2r$):** $r_B = 4\text{ cm}$, $H_B = 8\text{ cm}$.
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

```derivation
title: 'Studium przypadku 2 – Procentowe oszczędności blachy w wariancie B'
intro: 'W skali milionów puszek oszczędność materiału przekłada się na tony aluminium. Porównujemy zużycie blachy w optymalnym wariancie B ($96\pi\text{ cm}^2$) z wariantami A oraz C.'
idea: 'Oszczędność w procentach to różnica zużycia podzielona przez zużycie puszki, z którą porównujemy – „o ile mniej” w stosunku do „ile było”. Czynnik $\pi$ stoi w liczniku i w mianowniku, więc się skraca i wynik jest dokładny.'
parts:
  - label: 'a) względem smukłej puszki A ($136\pi\text{ cm}^2$)'
    task: '\frac{136\pi - 96\pi}{136\pi}'
    steps:
      - eq: '\frac{136\pi - 96\pi}{136\pi} = \frac{40\pi}{136\pi}'
        op: 'Skracamy $\pi$'
        why: 'Dzielimy licznik i mianownik przez tę samą liczbę $\pi$ – wartość ułamka się nie zmienia.'
      - eq: '\frac{40\pi}{136\pi} = \frac{40}{136}'
        op: 'Dzielimy licznik i mianownik przez $8$'
      - eq: '\frac{40}{136} = \frac{5}{17}'
        op: 'Zamieniamy na procenty: $5 : 17 \approx 0{,}294$'
        why: 'Procent to setna część: $0{,}294 = \frac{29{,}4}{100}$.'
    final: '\frac{5}{17} \approx 29{,}4\%'
  - label: 'b) względem płaskiej puszki C ($160\pi\text{ cm}^2$)'
    task: '\frac{160\pi - 96\pi}{160\pi}'
    steps:
      - eq: '\frac{160\pi - 96\pi}{160\pi} = \frac{64\pi}{160\pi}'
        op: 'Skracamy $\pi$'
      - eq: '\frac{64\pi}{160\pi} = \frac{64}{160}'
        op: 'Dzielimy licznik i mianownik przez $32$'
      - eq: '\frac{64}{160} = \frac{2}{5}'
        op: 'Zamieniamy na procenty'
        why: 'Rozszerzamy ułamek do mianownika $100$: $\frac{2}{5} = \frac{40}{100}$, a setne części to procenty.'
    final: '\frac{2}{5} = 40\%'
result: 'Proporcjonalna puszka B ($H = 2r$) zużywa o ok. **$29{,}4\%$ mniej blachy** niż smukła puszka A oraz o **$40\%$ mniej** niż płaska puszka C.'
```

```callout
kind: ciekawostka
title: Dlaczego wariant H = 2r wygrywa – i czemu puszka w sklepie jest jednak trochę wyższa?
text: 'Gdy puszka jest zbyt wąska, marnujesz ogrom blachy na wysoką ściankę boczną ($128\pi$). Gdy jest zbyt płaska, marnujesz ogrom blachy na dwa wielkie denka ($128\pi$). Matematyczne minimum zużycia materiału przy jednakowej grubości ścianek wypada dokładnie dla **$H = 2r$** – wtedy pole ściany bocznej ($2\pi r H = 4\pi r^2$) stanowi dokładnie dwukrotność pola obu denek ($2\pi r^2$), dając idealny kompromis (walec „najbardziej zbliżony do kuli”). A dlaczego prawdziwa puszka napoju jest nieco smuklejsza? Z dwóch powodów inżynierskich: górne wieczko z zawleczką musi być zrobione z **grubszego** (i droższego) aluminium, żeby wytrzymać ciśnienie gazu, więc opłaca się je lekko zwęzić, a poza tym smuklejszą puszkę wygodniej utrzymać w dłoni!'
```

## Studium przypadku 3 (Inżynieria rolnicza): Silos zbożowy – metry sześcienne, litry i tony

**Problem:** Metalowy **silos** (wysoki zbiornik do przechowywania sypkich materiałów, np. zboża) jest bryłą złożoną z walca o średnicy $d = 6\text{ m}$ i wysokości $H_1 = 8\text{ m}$ oraz dolnego stożkowego **leja wysypowego** (stożka kierującego ziarno w dół) o tej samej średnicy i wysokości $H_2 = 4\text{ m}$. Góra silosu jest przykryta płaskim okrągłym dachem.

Wyznacz kolejno trzy wielkości:
- **a)** pojemność silosu w metrach sześciennych i w litrach (przyjmij $\pi \approx 3{,}14$),
- **b)** liczbę ton pszenicy w pełnym silosie, jeśli jej **gęstość** wynosi $780\text{ kg}$ na $1\text{ m}^3$,
- **c)** pole blachy potrzebnej na zewnętrzną powłokę silosu (płaski dach, ściana walca i lej stożkowy).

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

```derivation
title: 'Studium przypadku 3 – Pojemność, masa pszenicy i powierzchnia blachy na silos'
intro: 'Średnica silosu wynosi $d = 6\text{ m}$, więc promień podstawy to $r = 3\text{ m}$. Wyznaczamy kolejno objętość silosu, masę zboża oraz pole zewnętrznej blachy.'
idea: 'Silos to bryła złożona: walec na stożkowym leju o tym samym promieniu. Objętość całości to suma objętości części, a powłoka – tylko powierzchnie zewnętrzne: dach, ściana walca i ściana leja. Liczbę $\pi$ zostawiamy dokładną do końca i dopiero wtedy wstawiamy $3{,}14$.'
parts:
  - label: 'a) pojemność silosu'
    task: 'V = \pi r^2 H_1 + \frac{1}{3}\pi r^2 H_2'
    steps:
      - text: 'Część walcowa: $r = 3\text{ m}$, $H_1 = 8\text{ m}$.'
        eq: 'V_1 = \pi \cdot 3^2 \cdot 8 = 72\pi\text{ m}^3'
        op: 'Lej: stożek o tej samej podstawie i wysokości $H_2 = 4\text{ m}$'
        why: 'Objętość stożka to $\frac{1}{3}$ objętości walca o tej samej podstawie i wysokości – trzy takie leje wypełniłyby walec o wysokości $4\text{ m}$.'
      - eq: 'V_2 = \frac{1}{3} \pi \cdot 3^2 \cdot 4 = 12\pi\text{ m}^3'
        op: 'Dodajemy objętości obu części'
      - eq: 'V = 72\pi + 12\pi = 84\pi\text{ m}^3'
        op: 'Podstawiamy $\pi \approx 3{,}14$'
      - eq: 'V \approx 84 \cdot 3{,}14 = 263{,}76\text{ m}^3'
        op: 'Zamieniamy na litry: mnożymy przez $1000$'
        why: '$1\text{ m}^3$ to sześcian o krawędzi $10\text{ dm}$, więc mieści $10 \cdot 10 \cdot 10 = 1000\text{ dm}^3$, a $1\text{ dm}^3 = 1\text{ l}$.'
    final: 'V \approx 263{,}76 \cdot 1000\text{ l} = 263\,760\text{ l}'
  - label: 'b) masa pszenicy'
    task: 'm = 0{,}78 \cdot V'
    idea: '$1\text{ m}^3$ pszenicy waży $780\text{ kg}$, czyli $0{,}78\text{ t}$. Ile metrów sześciennych mieści silos, tyle razy po $0{,}78$ tony.'
    steps:
      - eq: 'm \approx 263{,}76 \cdot 0{,}78\text{ t} = 205{,}7328\text{ t}'
        op: 'Zaokrąglamy do dziesiątych części tony'
    final: 'm \approx 205{,}7\text{ t}'
  - label: 'c) blacha na zewnętrzną powłokę'
    task: 'P = \pi r^2 + 2\pi r H_1 + \pi r l'
    idea: 'Blacha pokrywa płaski dach (koło), ścianę walca (prostokąt $2\pi r \times H_1$) i ścianę leja (pole boczne stożka $\pi r l$). Krążka na styku walca i leja nie liczymy – tam nie ma blachy, żeby ziarno mogło swobodnie spływać.'
    steps:
      - eq: 'P_{\text{dach}} = \pi \cdot 3^2 = 9\pi\text{ m}^2'
        op: 'Ściana walca'
        why: 'Rozwinięta ściana walca to prostokąt: jeden bok to obwód podstawy $2\pi r$, drugi – wysokość $H_1$.'
      - eq: 'P_{b,\text{walca}} = 2\pi \cdot 3 \cdot 8 = 48\pi\text{ m}^2'
        op: 'Do ściany leja potrzebna jest tworząca $l$ – z twierdzenia Pitagorasa'
        why: 'Tworząca leja jest przeciwprostokątną trójkąta o przyprostokątnych $r = 3\text{ m}$ i $H_2 = 4\text{ m}$ (trójka pitagorejska $3, 4, 5$).'
      - eq: 'l = \sqrt{3^2 + 4^2} = \sqrt{25} = 5\text{ m}'
        op: 'Ściana leja: $r = 3\text{ m}$, $l = 5\text{ m}$'
      - eq: 'P_{b,\text{stożka}} = \pi \cdot 3 \cdot 5 = 15\pi\text{ m}^2'
        op: 'Sumujemy trzy powierzchnie'
        why: 'Wszystkie trzy pola są wielokrotnościami $\pi$, więc dodajemy same współczynniki – jak wyrazy podobne.'
      - eq: 'P = (9 + 48 + 15)\pi = 72\pi\text{ m}^2'
        op: 'Podstawiamy $\pi \approx 3{,}14$'
    final: 'P \approx 72 \cdot 3{,}14 = 226{,}08\text{ m}^2'
result: 'Silos ma pojemność ok. **$263{,}76\text{ m}^3$** ($263\,760\text{ l}$), mieści ok. **$205{,}7\text{ t}$** pszenicy, a na jego zewnętrzną powłokę potrzeba ok. **$226{,}08\text{ m}^2$** blachy.'
```

## Studium przypadku 4 (Skalowanie w praktyce): Większy tort – pułapka podobieństwa!

**Problem:** Cukiernia piecze klasyczny tort walcowy o średnicy $20\text{ cm}$ i wysokości $8\text{ cm}$, zużywając na niego $600\text{ g}$ kremu oraz $200\text{ g}$ polewy. Klient zamawia większy tort o **średnicy większej o $50\%$** (czyli $30\text{ cm}$). Ile potrzeba kremu i polewy?

**Uwaga – to klasyczna pułapka modelowania!** Nie wolno odruchowo podstawić $k^3$ bez zadania jednego kluczowego pytania: *czy wysokość tortu też rośnie o $50\%$, czy zostaje taka sama?*

```derivation
title: 'Sytuacja A – Tort rośnie proporcjonalnie we wszystkich kierunkach ($k = 1{,}5$)'
intro: 'Średnica rośnie z $20\text{ cm}$ do $30\text{ cm}$, a wysokość z $8\text{ cm}$ do $12\text{ cm}$. Oba torty są **bryłami podobnymi**, więc działają wprost prawa skali $k^2$ i $k^3$.'
idea: 'W bryłach podobnych w skali $k$ każda długość rośnie $k$ razy, każde pole $k^2$ razy (pole to długość razy długość), a każda objętość $k^3$ razy (długość razy długość razy długość). Krem wypełnia wnętrze – liczy się objętość; polewa pokrywa wierzch i boki – liczy się pole.'
parts:
  - label: 'a) krem – rośnie jak objętość'
    task: 'm_{\text{krem}} = 600\text{ g} \cdot k^3'
    steps:
      - eq: 'k^3 = 1{,}5^3 = 2{,}25 \cdot 1{,}5 = 3{,}375'
        op: 'Mnożymy $600\text{ g}$ kremu przez $3{,}375$'
        why: 'Ilość kremu jest proporcjonalna do objętości tortu: ile razy większa objętość, tyle razy więcej kremu.'
    final: 'm_{\text{krem}} = 600\text{ g} \cdot 3{,}375 = 2025\text{ g}'
  - label: 'b) polewa – rośnie jak pole'
    task: 'm_{\text{polewa}} = 200\text{ g} \cdot k^2'
    steps:
      - eq: 'k^2 = 1{,}5^2 = 2{,}25'
        op: 'Mnożymy $200\text{ g}$ polewy przez $2{,}25$'
        why: 'Polewa pokrywa zewnętrzną powierzchnię tortu, a pole powierzchni bryły podobnej rośnie $k^2$ razy.'
    final: 'm_{\text{polewa}} = 200\text{ g} \cdot 2{,}25 = 450\text{ g}'
result: 'Dla tortu podobnego w skali $k = 1{,}5$ potrzeba **$2{,}025\text{ kg}$ kremu** oraz **$450\text{ g}$ polewy**.'
```

```derivation
title: 'Sytuacja B – Rośnie TYLKO średnica o 50%, wysokość pozostaje bez zmian ($H = 8\text{ cm}$)'
intro: 'Nowy tort jest wyraźnie bardziej płaski ($r_2 = 15\text{ cm}$ zamiast $r_1 = 10\text{ cm}$, lecz nadal $H = 8\text{ cm}$), więc oba torty **NIE są bryłami podobnymi**. Sprawdzamy wzory na objętość i pole bezpośrednio.'
idea: 'Rośnie tylko promień, więc gotowe mnożniki $k^2$ i $k^3$ nie działają. Patrzymy na wzory i dla każdego czynnika osobno sprawdzamy, ile razy wzrósł.'
parts:
  - label: 'a) krem'
    task: 'V = \pi r^2 H'
    steps:
      - text: 'Promień rośnie $1{,}5$ razy i wchodzi do wzoru w kwadracie, a wysokość się nie zmienia (mnożnik $1$):'
        eq: '\frac{V_2}{V_1} = 1{,}5^2 \cdot 1 = 2{,}25'
        op: 'Mnożymy $600\text{ g}$ kremu przez $2{,}25$'
        why: 'Objętość rośnie tu tylko $2{,}25$ razy (jak pole podstawy), a nie $k^3 = 3{,}375$ razy – bo wysokość została ta sama.'
    final: 'm_{\text{krem}} = 600\text{ g} \cdot 2{,}25 = 1350\text{ g}'
  - label: 'b) polewa'
    task: 'P = \pi r^2 + 2\pi r H'
    idea: 'Polewa pokrywa górę (koło $\pi r^2$) i bok (prostokąt $2\pi r H$). Pole koła rośnie $2{,}25$ razy, ale pole boku przy stałym $H$ tylko $1{,}5$ razy – dlatego nie wolno mnożyć polewy ani przez $2{,}25$, ani przez $1{,}5$. Liczymy oba pola wprost.'
    steps:
      - text: 'Mniejszy tort: $r_1 = 10\text{ cm}$, $H = 8\text{ cm}$.'
        eq: 'P_1 = \pi \cdot 10^2 + 2\pi \cdot 10 \cdot 8 = 100\pi + 160\pi = 260\pi\text{ cm}^2'
        op: 'Większy tort: $r_2 = 15\text{ cm}$, $H = 8\text{ cm}$'
      - eq: 'P_2 = \pi \cdot 15^2 + 2\pi \cdot 15 \cdot 8 = 225\pi + 240\pi = 465\pi\text{ cm}^2'
        op: 'Dzielimy nowe pole przez stare'
        why: 'Polewy trzeba tyle razy więcej, ile razy większa jest powierzchnia do pokrycia; $\pi$ w ilorazie się skraca.'
      - eq: '\frac{P_2}{P_1} = \frac{465\pi}{260\pi} \approx 1{,}79'
        op: 'Mnożymy $200\text{ g}$ polewy przez $1{,}79$'
    final: 'm_{\text{polewa}} \approx 200\text{ g} \cdot 1{,}79 = 358\text{ g}'
result: 'Przy stałej wysokości potrzeba **$1{,}35\text{ kg}$ kremu** oraz ok. **$358\text{ g}$ polewy** (zamiast $2{,}025\text{ kg}$ kremu i $450\text{ g}$ polewy z sytuacji A!).'
```

```callout
kind: zapamietaj
title: Zawsze sprawdzaj, czy skalujesz WSZYSTKIE wymiary!
text: 'Prawo $V_2 = k^3 V_1$ obowiązuje wyłącznie dla **brył podobnych** (gdy długość, szerokość i wysokość rosną w tej samej skali $k$ – np. dwie podobne doniczki albo dwie kule). Jeśli zmieniasz tylko średnicę tortu lub garnka przy stałej wysokości, objętość rośnie wyłącznie jak pole podstawy, czyli **$k^2$ razy**!'
```

## Zadania do samodzielnego sprawdzenia

```reveal
title: 'Zadanie 1 – Tkanina na namiot o nachyleniu ścian 45°'
prompt: 'Namiot ma kształt ostrosłupa prawidłowego czworokątnego o krawędzi podstawy $a = 4\text{ m}$. Ściana boczna jest nachylona do podłoża pod kątem $\beta = 45^\circ$. Ile metrów kwadratowych tkaniny trzeba kupić na uszycie czterech ścian bocznych (bez podłogi), jeśli doliczamy $10\%$ na szwy i docinki? Przyjmij $\sqrt{2} \approx 1{,}41$.'
hint: 'Wyznacz $r = \frac{a}{2} = 2\text{ m}$. W trójkącie prostokątnym $(r, H, h_b)$ o kącie $45^\circ$ obie przyprostokątne są równe ($H = r$), a przeciwprostokątna wynosi $h_b = r\sqrt{2}$.'
idea: 'Tkanina pokrywa cztery trójkątne ściany, więc potrzebna jest wysokość ściany $h_b$. Leży ona w trójkącie prostokątnym $(r, H, h_b)$ z kątem $45^\circ$ przy $r$ – to połowa kwadratu, więc przeciwprostokątna jest $\sqrt{2}$ razy dłuższa od przyprostokątnej (jak przekątna kwadratu). Na końcu zapas $10\%$, czyli mnożenie przez $1{,}1$.'
steps:
  - text: 'Od środka podłogi do środka jej krawędzi jest pół boku kwadratu:'
    eq: 'r = \frac{4\text{ m}}{2} = 2\text{ m}'
    op: 'Przeciwprostokątna w trójkącie o kącie $45^\circ$: $h_b = r\sqrt{2}$'
    why: 'Gdy jeden kąt ostry ma $45^\circ$, drugi też ma $45^\circ$, więc przyprostokątne są równe ($H = r = 2\text{ m}$). Z twierdzenia Pitagorasa $h_b^2 = r^2 + r^2 = 2r^2$, stąd $h_b = r\sqrt{2}$.'
  - eq: 'h_b = 2\sqrt{2}\text{ m}'
    op: 'Pole czterech trójkątnych ścian (bez podłogi)'
    why: 'Każda ściana to trójkąt o podstawie $a = 4\text{ m}$ i wysokości $h_b$; pole trójkąta to połowa iloczynu podstawy i wysokości.'
  - eq: 'P_b = 4 \cdot \frac{1}{2} \cdot 4 \cdot 2\sqrt{2} = 16\sqrt{2}\text{ m}^2'
    op: 'Podstawiamy przybliżenie $\sqrt{2} \approx 1{,}41$'
  - eq: 'P_b \approx 16 \cdot 1{,}41 = 22{,}56\text{ m}^2'
    op: 'Doliczamy $10\%$ zapasu: mnożymy przez $1{,}1$'
    why: 'Zapas $10\%$ to cała powierzchnia ($100\%$) i jeszcze $10\%$ – razem $110\%$, czyli $1{,}1$ razy tyle.'
final: 'P_{\text{zakup}} = 1{,}1 \cdot 22{,}56\text{ m}^2 = 24{,}816\text{ m}^2'
result: 'Trzeba kupić około **$24{,}8\text{ m}^2$** (dokładniej $24{,}816\text{ m}^2$) tkaniny.'
```

```reveal
title: 'Zadanie 2 – Podobne doniczki i zakup worków z ziemią'
prompt: 'Mała doniczka mieści $2\text{ l}$ ziemi. Większa doniczka z tej samej serii jest bryłą podobną do małej, ale ma średnicę o $50\%$ większą (i proporcjonalnie większą wysokość). Ile $5\text{-litrowych}$ worków ziemi trzeba kupić, aby wypełnić $4$ takie duże doniczki?'
hint: 'Doniczki są podobne w skali $k = 1{,}5$, więc pojemność jednej dużej doniczki rośnie $1{,}5^3$ razy. Potem pomnóż przez $4$ i zaokrąglij liczbę worków w górę!'
idea: 'Doniczki są podobne w skali $k = 1{,}5$ (średnica o $50\%$ większa), więc pojemność – jak każda objętość – rośnie $k^3$ razy. Potem liczymy ziemię do czterech doniczek i dzielimy przez pojemność worka, zaokrąglając w górę.'
steps:
  - eq: 'k^3 = 1{,}5^3 = 3{,}375'
    op: 'Pojemność jednej dużej doniczki: mnożymy $2\text{ l}$ przez $3{,}375$'
    why: 'Objętość bryły podobnej rośnie $k^3$ razy, bo każdy z trzech wymiarów – długość, szerokość i wysokość – rośnie $k$ razy.'
  - eq: 'V_{\text{duża}} = 2\text{ l} \cdot 3{,}375 = 6{,}75\text{ l}'
    op: 'Mnożymy przez $4$ doniczki'
  - eq: 'V_{\text{razem}} = 4 \cdot 6{,}75\text{ l} = 27\text{ l}'
    op: 'Dzielimy przez pojemność jednego worka ($5\text{ l}$)'
  - eq: 'n = \frac{27}{5} = 5{,}4'
    op: 'Zaokrąglamy w górę'
    why: 'Pięć worków to $25\text{ l}$ – za mało. Worka nie kupimy w części, więc potrzebny jest szósty.'
final: '6\ \text{worków ziemi}'
result: 'Aby wypełnić cztery duże doniczki, trzeba kupić **$6$ worków** ziemi.'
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
        feedback: 'Pamiętaj, że jeden metr sześcienny to aż $1000\text{ l}$ (czyli $1000\text{ dm}^3$), więc mnożymy przez $1000$, a nie przez $100$!'
      - text: '$24\,000\text{ l}$'
        feedback: 'O jedno zero za dużo: $2{,}4 \cdot 1000 = 2400\text{ l}$.'
    explanation: |
      Jeden metr sześcienny to dokładnie $1000$ litrów, dlatego:

      $$
      2{,}4\text{ m}^3 = 2{,}4 \cdot 1000\text{ l} = 2400\text{ l}
      $$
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
        feedback: 'W objętości walca promień występuje w **kwadracie**, więc zwiększenie średnicy $1{,}5$ razy zwiększa pole koła i objętość $1{,}5^2 = 2{,}25$ razy.'
    explanation: |
      Przy stałej wysokości $H$ objętość walca ($V = \pi r^2 H$) jest proporcjonalna do $r^2$. Dla promienia większego o $50\%$ mamy $r_2 = 1{,}5 r$, więc:

      $$
      \frac{V_2}{V_1} = 1{,}5^2 = 2{,}25
      $$
```

## Podsumowanie

- **Najpierw model i jednostki:** zamień wszystkie wymiary na jedną jednostkę i pamiętaj przeliczniki $1\text{ l} = 1\text{ dm}^3$, $1\text{ m}^3 = 1000\text{ l}$ oraz $1\text{ m}^2 = 10\,000\text{ cm}^2$.
- **W bryłach złożonych i dachach myśl o prawdziwym obiekcie:** na dach nie kładzie się dachówki od spodu (liczysz samo $P_b$), a w silosie nie ma przegrody między walcem a stożkiem.
- **Zapas i zakupy w sklepie:** zapas $p\%$ mnoży wynik przez $\left(1 + \frac{p}{100}\right)$, a liczbę paczek, puszek lub worków zawsze zaokrąglasz **w górę** do pełnej liczby.
- **Optymalizacja opakowań:** przy stałej objętości walec o przekroju osiowym będącym kwadratem ($H = 2r$) zużywa najmniej materiału na powierzchnię całkowitą.
- **Pułapka skalowania:** zanim użyjesz $k^3$, sprawdź, czy zmieniły się **wszystkie trzy wymiary** (bryły podobne), czy na przykład tylko średnica przy stałej wysokości (wtedy objętość rośnie jak $k^2$!).
