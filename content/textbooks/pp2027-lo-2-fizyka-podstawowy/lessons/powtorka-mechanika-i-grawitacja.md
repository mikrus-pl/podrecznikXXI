---
title: "Powtórka i sprawdzian: ruch, dynamika Newtona i grawitacja"
requirements: ["VII.2", "VII.3", "VIII.4", "VIII.6", "IX.2", "IX.3"]
minutes: 45
status: szkic
goals:
  - połączysz w jeden spójny system prawa kinematyki, dynamiki Newtona, zasady zachowania pędu i grawitacji,
  - utrwalisz pełny polsko-angielski słownik symboli i wzorów mechaniki oraz astrofizyki,
  - rozwiążesz wieloetapowe zadania problemowe z wykresów ruchu, hamowania, zderzeń, zakrętów i lotów orbitalnych,
  - unikniesz typowych pułapek pojęciowych dotyczących bezwładności, siły dośrodkowej i nieważkości na orbicie.
keywords: [kinematyka, dynamika Newtona, pęd, zasada zachowania pędu, siła dośrodkowa, prawo powszechnego ciążenia, prędkość orbitalna, symbole fizyczne]
---

## Jeden kod źródłowy dla rowerzysty, rakiety i Księżyca

Na pierwszy rzut oka mechanika i astronomia wyglądają jak trzy oddzielne szufladki: najpierw były wykresy drogi i prędkości jadącego pociągu, później zasady Newtona, zderzenia wózków i zakręty samochodowe, a w końcu planety, satelity i nieważkość na stacji kosmicznej. W rzeczywistości to **jeden spójny mechanizm przyrody**.

Jabłko spadające z drzewa, samochód hamujący przed przejściem, rakieta odpychająca spaliny i satelita krążący wokół Marsa podlegają temu samemu zestawowi prostych reguł. Zanim rozwiążesz zadania sprawdzianowe, zobacz cały ten system na jednej mapie.

## Wielka mapa związków: jak łączą się trzy działy?

Każde zadanie z mechaniki i grawitacji możesz rozwiązać, odpowiadając na trzy pytania w tej samej kolejności: **skąd bierze się siła?** → **jak siła zmienia ruch?** → **jaki tor i jakie wykresy z tego wynikają?**

```text
  [1] SKAD SILA? (Zrodlo oddzialywania)
      - Tarcie, naciag linki, silnik, opor powietrza
      - Albo grawitacja:  F_g = G * M * m / r^2
                             |
                             v
  [2] CO ROBI SILA WYPADKOWA? (Dynamika Newtona i ped)
      - Gdy F_w = 0  -->  v = const, p = m*v = const  (I zasada Newtona)
      - Gdy F_w != 0 -->  a = F_w / m  (II zasada Newtona)
      - Zderzenia / odrzut w ukladzie izolowanym:  p_przed = p_po  (III zasada)
      - Gdy F_w prostopadla do v --> rola sily dosrodkowej:  F_d = m * v^2 / r
                             |
                             v
  [3] JAK WYGLADA RUCH? (Kinematyka i orbity)
      - Ruch jednostajny:  v = const, droga s = v * t (prostokat pod v(t))
      - Ruch jednostajnie zmienny:  a = Delta_v / Delta_t,
        droga s = v_0*t + (1/2)*a*t^2  (trapez lub trojkat pod v(t))
      - Ruch po okregu / orbicie:  v = 2*pi*r / T,
        a gdy F_g = F_d  -->  v = sqrt(G * M / r)
```

### Głębokie „dlaczego?”: trzy spoiwa, które trzymają całą mechanikę razem

Dlaczego wzory w tej mapie pasują do siebie jak elementy jednej układanki?

1. **Dlaczego pole pod wykresem v(t) ZAWSZE daje drogę?** W ruchu ze stałą prędkością droga $s = v \cdot t$ to po prostu pole prostokąta o wysokości $v$ i podstawie $t$. Gdy prędkość rośnie lub maleje, można podzielić czas na tysiące cieniutkich pasków, w których prędkość prawie się nie zmienia – suma pól tych prostokątów tworzy dokładnie pole trójkąta lub trapezu pod wykresem $v(t)$!
2. **Dlaczego pęd jest zachowany nawet w zderzeniach niesprężystych?** Podczas zderzenia dwóch wózków energia kinetyczna częściowo zamienia się w ciepło i dźwięk, więc nie jest zachowana. Jednak zgodnie z **III zasadą Newtona** siły, jakimi wózki działają na siebie w każdej milisekundzie zderzenia, są równe co do wartości i przeciwnie skierowane ($\vec{F}_{12} = -\vec{F}_{21}$). Dlatego ile pędu traci jeden wózek, dokładnie tyle samo zyskuje drugi – całkowity wektor pędu $\vec{p} = m\vec{v}$ układu izolowanego nie zmienia się nigdy!
3. **Dlaczego masa satelity m znika ze wzoru na prędkość orbitalną?** Spójrz w poniższym wyprowadzeniu na moment, w którym przyrównujesz grawitację do siły dośrodkowej. Masa $m$ pojawia się po obu stronach równania z dwóch różnych powodów – po lewej jako **masa grawitacyjna** (jak mocno planeta przyciąga satelitę), a po prawej jako **masa bezwładna** (jak trudno zakrzywić tor satelity). Ponieważ w przyrodzie te dwie masy są sobie dokładnie równe, $m$ skraca się – zarówno ciężka stacja kosmiczna, jak i zgubiona przez astronautę śrubka krążą na tej samej wysokości z dokładnie taką samą prędkością!

```derivation
title: 'Jednym ciągiem myśli: od praw Newtona do satelity na orbicie'
intro: 'Wyprowadźmy wzór na prędkość orbitalną $v$ satelity o masie $m$, który krąży po okręgu w odległości $r = R + h$ od środka planety o masie $M$.'
steps:
  - label: 'Krok 1 – Źródło siły: prawo powszechnego ciążenia'
    text: 'Planeta o masie $M$ przyciąga satelitę o masie $m$ z odległości $r$ mierzonej od **środka planety**:'
    eq: 'F_g = G \frac{M m}{r^2}'
    op: 'Zapisujemy, że grawitacja pełni rolę siły dośrodkowej $F_d = \frac{m v^2}{r}$'
    why: 'Aby satelita leciał po okręgu o promieniu $r$ (*radius*, $\text{m}$) z prędkością $v$ (*velocity*, $\text{m/s}$), jego tor musi zakrzywiać siła dośrodkowa $F_d$ (*centripetal force*). Na orbicie tę rolę pełni wyłącznie siła grawitacji $F_g$ (*gravitational force*), gdzie $G$ (*gravitational constant*) to stała grawitacji.'
  - label: 'Krok 2 – Zrównanie sił'
    eq: 'G \frac{M m}{r^2} = \frac{m v^2}{r}'
    op: 'Dzielimy obie strony równania przez masę satelity $m$'
    why: 'Masa satelity $m$ (*mass*, $\text{kg}$) jest dodatnia i pojawia się po obu stronach – z lewej jako masa grawitacyjna, z prawej jako bezwładna – więc skraca się bez reszty.'
  - label: 'Krok 3 – Wyznaczenie kwadratu prędkości'
    eq: 'G \frac{M}{r^2} = \frac{v^2}{r}'
    op: 'Mnożymy obie strony przez promień orbity $r$'
    why: 'Pomnożenie przez dodatni promień $r$ usuwa mianownik przy $v^2$ i redukuje $r^2$ w mianowniku po lewej stronie do pierwszej potęgi $r$.'
  - eq: 'v^2 = \frac{G M}{r}'
    op: 'Wyciągamy pierwiastek kwadratowy z obu stron'
    why: 'Wartość prędkości liniowej $v$ jest nieujemna, dlatego bierzemy pierwiastek arytmetyczny.'
  - label: 'Krok 4 – Prędkość orbitalna'
    eq: 'v = \sqrt{\frac{G M}{r}}'
result: 'Wszystkie trzy działy zamknęły się w jednym wzorze: prędkość orbitalna nie zależy od masy satelity $m$, a im wyższa orbita (większe $r$), tym **wolniej** porusza się satelita!'
```

```callout
kind: zapamietaj
title: 'Trzy najczęstsze pułapki sprawdzianowe – nie daj się nabrać!'
text: |
  1. **Ruch jednostajny nie potrzebuje siły:** Jeśli samochód jedzie ze stałą prędkością, siła wypadkowa wynosi $F_w = 0$ (siła napędu jedynie równoważy tarcie i opór powietrza).
  2. **Siła dośrodkowa to rola, nie osobna siła:** Na zakręcie nie rysuj osobnej „siły odśrodkowej” – w układzie inercjalnym (związanym z drogą) do środka zakrętu działa rzeczywiste tarcie, napięcie linki albo grawitacja.
  3. **Na stacji ISS grawitacja NIE wynosi zero:** Na wysokości ok. $400\text{ km}$ przyspieszenie grawitacyjne stanowi wciąż ok. $89\%$ wartości na powierzchni Ziemi! Astronauci unoszą się w nieważkości dlatego, że razem ze stacją nieustannie **spadają swobodnie** wokół planety.
```

## Pełny słownik symboli i wzorów: polski + angielski

W całej fizyce symbole nie są przypadkowymi literami – niemal każdy pochodzi od angielskiego lub łacińskiego terminu. Ta tabela zbiera komplet pojęć do sprawdzianu:

| Wielkość fizyczna (PL) | Nazwa angielska (EN) | Symbol i źródło litery | Jednostka SI | Kluczowy wzór |
| :--- | :--- | :--- | :--- | :--- |
| Droga / położenie | *Distance / position* | $s$, $x$ (łac. *spatium*) | $\text{m}$ | $s = vt$ lub $s = v_0 t + \frac{1}{2}at^2$ |
| Czas | *Time* | $t$ (*time*) | $\text{s}$ | $\Delta t = t_2 - t_1$ |
| Prędkość / szybkość | *Velocity / Speed* | $v$ (*velocity*) | $\text{m/s}$ | $v = \frac{\Delta s}{\Delta t}$, $v = \frac{2\pi r}{T}$ |
| Przyspieszenie | *Acceleration* | $a$ (*acceleration*) | $\text{m/s}^2$ | $a = \frac{\Delta v}{\Delta t}$, $a = \frac{F_w}{m}$ |
| Przyspieszenie grawitacyjne | *Gravitational acceleration* | $g$ (*gravity*) | $\text{m/s}^2$ | $g = \frac{GM}{R^2}$ (Ziemia: $\approx 9{,}81\text{ m/s}^2$) |
| Okres obiegu | *Period* | $T$ (*time* jednego cyklu) | $\text{s}$ | $T = \frac{1}{f}$, $T = \frac{2\pi r}{v}$ |
| Częstotliwość | *Frequency* | $f$ (*frequency*) | $\text{Hz} = 1/\text{s}$ | $f = \frac{1}{T}$ |
| Promień toru / orbity | *Radius* | $r$, $R$ (*radius*) | $\text{m}$ | $r = R_{\text{planety}} + h$ |
| Masa | *Mass* | $m$, $M$ (*mass*) | $\text{kg}$ | Miara bezwładności i źródło grawitacji |
| Siła / siła wypadkowa | *Force / net force* | $F$, $F_w$ (*force*) | $\text{N} = \text{kg}\cdot\text{m/s}^2$ | $F_w = ma$ |
| Pęd | *Momentum* | $p$ (łac. *petere / impetus*) | $\text{kg}\cdot\text{m/s}$ | $\vec{p} = m\vec{v}$, $\vec{p}_{\text{przed}} = \vec{p}_{\text{po}}$ |
| Siła dośrodkowa | *Centripetal force* | $F_d$ (*centripetal force*) | $\text{N}$ | $F_d = \frac{mv^2}{r}$ |
| Stała grawitacji | *Gravitational constant* | $G$ (*gravitational constant*) | $\text{N}\cdot\text{m}^2/\text{kg}^2$ | $G \approx 6{,}67 \cdot 10^{-11}\text{ N}\cdot\text{m}^2/\text{kg}^2$ |
| Prędkość orbitalna | *Orbital velocity* | $v$, $v_{\text{I}}$ (*orbital velocity*) | $\text{m/s}$ | $v = \sqrt{\frac{GM}{r}}$ (Ziemia: $v_{\text{I}} \approx 7{,}9\text{ km/s}$) |

Przećwicz błyskawiczne skojarzenia symboli, angielskich nazw i wzorów przed przystąpieniem do zadań!

```flashcards
title: 'Fiszki polsko-angielskie: symbole i wzory mechaniki oraz grawitacji'
cards:
  - { front: 'Prędkość – *Velocity* ($v$)', back: 'Wektor opisujący szybkość i kierunek ruchu ($\text{m/s}$). Przeliczanie: $1\text{ m/s} = 3{,}6\text{ km/h}$. Na wykresie $v(t)$ pole pod linią równa się drodze!' }
  - { front: 'Przyspieszenie – *Acceleration* ($a$)', back: 'Szybkość zmiany prędkości w czasie: $a = \frac{\Delta v}{\Delta t}$ ($\text{m/s}^2$). W ruchu jednostajnym $a = 0$; przy hamowaniu ma zwrot przeciwny do prędkości.' }
  - { front: 'Okres i częstotliwość – *Period* ($T$) i *Frequency* ($f$)', back: '$T$ to czas jednego pełnego obiegu ($\text{s}$), a $f = \frac{1}{T}$ to liczba obiegów na sekundę ($\text{Hz}$). Prędkość liniowa na okręgu: $v = \frac{2\pi r}{T}$ (lub $v = 2\pi r f$).' }
  - { front: 'Siła wypadkowa – *Net force* ($F_w$)', back: 'Wektorowa suma wszystkich sił działających na ciało ($\text{N}$). II zasada Newtona: $F_w = m a$, czyli $a = \frac{F_w}{m}$.' }
  - { front: 'Bezwładność – *Inertia*', back: 'Własność materii sprawiająca, że ciało utrzymuje spoczynek lub ruch jednostajny prostoliniowy, gdy $F_w = 0$ (I zasada Newtona). Jej miarą jest masa $m$.' }
  - { front: 'Pęd – *Momentum* ($p$)', back: 'Symbol $p$ pochodzi z łac. *petere / impetus*. $\vec{p} = m\vec{v}$ ($\text{kg}\cdot\text{m/s}$). W układzie izolowanym suma pędów przed zderzeniem równa się sumie pędów po zderzeniu.' }
  - { front: 'Odrzut – *Recoil / Thrust*', back: 'Skutek III zasady Newtona i zasady zachowania pędu ($p_{\text{przed}} = 0$): wyrzucenie gazów lub przedmiotu w jedną stronę nadaje rakiecie lub astronaucie pęd w stronę przeciwną.' }
  - { front: 'Siła dośrodkowa – *Centripetal force* ($F_d$)', back: 'Siła prostopadła do prędkości, zakrzywiająca tor ku środkowi okręgu: $F_d = \frac{mv^2}{r}$. Funkcję tę pełni tarcie, naciąg linki lub grawitacja.' }
  - { front: 'Prawo powszechnego ciążenia – *Universal gravitation* ($F_g$)', back: 'Każde dwie masy przyciągają się siłą $F_g = G\frac{Mm}{r^2}$, gdzie $G \approx 6{,}67 \cdot 10^{-11}\text{ N}\cdot\text{m}^2/\text{kg}^2$, a $r$ to odległość między środkami mas.' }
  - { front: 'Prędkość orbitalna – *Orbital velocity* ($v$)', back: 'Wynika z warunku $F_g = F_d$: $v = \sqrt{\frac{GM}{r}}$. Nie zależy od masy satelity $m$! Im większy promień orbity $r$, tym mniejsza prędkość orbitalna.' }
```

## Cztery wieloetapowe zadania problemowe

Spróbuj rozwiązać każde z poniższych zadań samodzielnie na kartce, zanim odsłonisz podpowiedź lub pełny tok rozumowania. Każde łączy co najmniej dwa obszary wiedzy.

Poniższy wykres $v(t)$ ilustruje ruch samochodu z **Zadania 1**:

```text
  v [m/s]
   20 |==========+
      |          |\
   15 |          | \
      |  etap 1  |  \  etap 2 (hamowanie)
   10 | (stala v)|   \
      |          |    \
    5 |          |     \
      |          |      \
    0 +----------+-------+------> t [s]
      0          2       6
```

```reveal
title: 'Zadanie 1 (Kinematyka + II zasada Newtona): Wykres hamowania samochodu'
prompt: 'Samochód o masie $m = 1\,200\text{ kg}$ jedzie prostą drogą ze stałą prędkością $v_0 = 72\text{ km/h}$ przez $t_1 = 2\text{ s}$ (etap 1 – czas reakcji), a następnie hamuje ruchem jednostajnie opóźnionym aż do pełnego zatrzymania w czasie $t_2 = 4\text{ s}$ (etap 2, między $t = 2\text{ s}$ a $t = 6\text{ s}$). Oblicz: (a) prędkość początkową w $\text{m/s}$, (b) całkowitą drogę $s$ przebytą od $t = 0$ do zatrzymania metodą pola pod wykresem $v(t)$, (c) przyspieszenie podczas hamowania oraz wartość siły hamującej $F_h$.'
hint: 'Aby zamienić $\text{km/h}$ na $\text{m/s}$, podziel przez $3{,}6$. Pole pod wykresem $v(t)$ składa się z prostokąta o bokach $v_0$ i $t_1$ oraz trójkąta prostokątnego o przyprostokątnych $v_0$ i $t_2$. Siłę hamowania znajdziesz z II zasady Newtona $F_h = m \lvert a \rvert$.'
steps:
  - label: 'a) Przeliczenie prędkości początkowej na jednostki SI'
    eq: 'v_0 = 72\text{ km/h}'
    op: 'Dzielimy wartość prędkości w $\text{km/h}$ przez $3{,}6$'
    why: 'W układzie SI prędkość $v$ (*velocity*) wyrażamy w $\text{m/s}$. Ponieważ $1\text{ km} = 1\,000\text{ m}$ i $1\text{ h} = 3\,600\text{ s}$, zachodzi $1\text{ m/s} = 3{,}6\text{ km/h}$.'
  - eq: 'v_0 = \frac{72}{3{,}6}\text{ m/s}'
    op: 'Wykonujemy dzielenie'
    why: 'Otrzymujemy prędkość początkową w $\text{m/s}$, zgodną z czasem podanym w sekundach.'
  - eq: 'v_0 = 20\text{ m/s}'
    op: 'Obliczamy drogę w etapie 1 jako pole prostokąta pod wykresem $v(t)$'
    why: 'W czasie reakcji $t_1$ (*time*) samochód jedzie ze stałą prędkością $v_0$, więc wykres $v(t)$ tworzy prostokąt o bokach $v_0$ i $t_1$.'
  - label: 'b) Całkowita droga z pola pod wykresem $v(t)$'
    eq: 's_1 = v_0 \cdot t_1'
    op: 'Podstawiamy $v_0 = 20\text{ m/s}$ oraz $t_1 = 2\text{ s}$'
    why: 'Mnożenie jednostek $\frac{\text{m}}{\text{s}} \cdot \text{s}$ daje metry ($\text{m}$), czyli jednostkę drogi $s$ (od łac. *spatium*).'
  - eq: 's_1 = 20\text{ m/s} \cdot 2\text{ s}'
    op: 'Obliczamy pole prostokąta'
    why: 'Wyznaczamy odległość przejechaną w czasie samej reakcji kierowcy.'
  - eq: 's_1 = 40\text{ m}'
    op: 'Obliczamy drogę hamowania w etapie 2 jako pole trójkąta'
    why: 'Prędkość maleje liniowo od $v_0 = 20\text{ m/s}$ do $0$ w czasie $t_2 = 4\text{ s}$, więc figura pod wykresem to trójkąt prostokątny.'
  - eq: 's_2 = \frac{1}{2} \cdot v_0 \cdot t_2'
    op: 'Podstawiamy dane liczbowe z jednostkami'
    why: 'Pole trójkąta wynosi połowę iloczynu podstawy $t_2$ i wysokości $v_0$.'
  - eq: 's_2 = \frac{1}{2} \cdot 20\text{ m/s} \cdot 4\text{ s}'
    op: 'Wykonujemy mnożenie'
    why: 'Otrzymujemy drogę samego hamowania $s_2$.'
  - eq: 's_2 = 40\text{ m}'
    op: 'Sumujemy drogi z obu etapów'
    why: 'Całkowita droga zatrzymania $s$ to suma drogi pokonanej w czasie reakcji i drogi hamowania.'
  - eq: 's = s_1 + s_2'
    op: 'Podstawiamy $s_1 = 40\text{ m}$ oraz $s_2 = 40\text{ m}$'
    why: 'Łączymy oba pola pod wykresem $v(t)$.'
  - eq: 's = 40\text{ m} + 40\text{ m}'
    op: 'Dodajemy oba odcinki'
    why: 'Otrzymujemy całkowitą drogę zatrzymania pojazdu.'
  - eq: 's = 80\text{ m}'
    op: 'Wyznaczamy przyspieszenie podczas hamowania z definicji $a = \frac{v_k - v_0}{t_2}$'
    why: 'Przyspieszenie $a$ (*acceleration*, $\text{m/s}^2$) to iloraz zmiany prędkości $\Delta v = v_k - v_0$ i czasu hamowania $t_2$.'
  - label: 'c) Przyspieszenie i wartość siły hamującej'
    eq: 'a = \frac{v_k - v_0}{t_2}'
    op: 'Podstawiamy $v_k = 0\text{ m/s}$, $v_0 = 20\text{ m/s}$ oraz $t_2 = 4\text{ s}$'
    why: 'Na końcu hamowania samochód zatrzymuje się, więc prędkość końcowa $v_k$ wynosi zero.'
  - eq: 'a = \frac{0 - 20\text{ m/s}}{4\text{ s}}'
    op: 'Wykonujemy dzielenie'
    why: 'Znak minus pokaże, że wektor przyspieszenia ma zwrot przeciwny do zwrotu prędkości.'
  - eq: 'a = -5\text{ m/s}^2'
    note: 'Znak minus oznacza zwrot przeciwny do prędkości – wartość opóźnienia wynosi $5\text{ m/s}^2$.'
    op: 'Stosujemy II zasadę dynamiki Newtona $F_h = m \cdot \lvert a \rvert$'
    why: 'Wartość wypadkowej siły hamującej $F_h$ (*force*, $\text{N}$) równa się iloczynowi masy samochodu $m$ (*mass*, $\text{kg}$) i wartości opóźnienia $\lvert a \rvert$.'
  - eq: 'F_h = m \cdot \lvert a \rvert'
    op: 'Podstawiamy $m = 1\,200\text{ kg}$ oraz $\lvert a \rvert = 5\text{ m/s}^2$'
    why: 'Jednostka $\text{kg}\cdot\text{m/s}^2$ to dokładnie jeden niuton ($\text{N}$).'
  - eq: 'F_h = 1\,200\text{ kg} \cdot 5\text{ m/s}^2'
    op: 'Wykonujemy mnożenie'
    why: 'Wyznaczamy wartość wypadkowej siły hamującej w niutonach.'
  - eq: 'F_h = 6\,000\text{ N}'
    note: 'Po zamianie na kiloniutony odpowiada to $6{,}0\text{ kN}$ ($1\text{ kN} = 1\,000\text{ N}$).'
result: 'Prędkość początkowa wynosi **$20\text{ m/s}$**, całkowita droga zatrzymania to **$80\text{ m}$**, przyspieszenie podczas hamowania wynosi **$-5\text{ m/s}^2$** (opóźnienie $5\text{ m/s}^2$), a wartość siły hamującej to **$6\,000\text{ N}$** ($6{,}0\text{ kN}$).'
```

```reveal
title: 'Zadanie 2 (Zasada zachowania pędu): Zderzenie wózków i odrzut w kosmosie'
prompt: 'Rozwiąż dwie sytuacje z udziałem zasady zachowania pędu (pomijamy opory zewnętrzne): (a) Wózek A o masie $m_A = 2{,}0\text{ kg}$ jedzie w prawo z prędkością $v_A = 3{,}0\text{ m/s}$ i zderza się niesprężyście (wózki sczepiają się ze sobą) ze stojącym wózkiem B o masie $m_B = 1{,}0\text{ kg}$. Oblicz prędkość wspólną $v$ obu wózków po zderzeniu. (b) Astronauta w skafandrze (masa astronauty wraz ze skafandrem wynosi $M = 100\text{ kg}$) dryfuje nieruchomo w przestrzeni kosmicznej i rzuca przed siebie narzędzie o masie $m = 2{,}0\text{ kg}$, nadając mu prędkość $v_n = 5{,}0\text{ m/s}$ względem początkowego miejsca spoczynku. W którą stronę i z jaką prędkością $v_a$ odsunie się astronauta?'
hint: 'W obu częściach zapisz $p_{\text{przed}} = p_{\text{po}}$. W części (a) po zderzeniu porusza się jedna bryła o masie $m_A + m_B$. W części (b) przed rzutem całkowity pęd układu wynosi $0$, więc $m v_n + M v_a = 0$.'
steps:
  - label: 'a) Zderzenie niesprężyste – pęd przed zderzeniem'
    eq: 'p_{\text{przed}} = m_A v_A + m_B \cdot 0'
    op: 'Podstawiamy $m_A = 2{,}0\text{ kg}$ oraz $v_A = 3{,}0\text{ m/s}$'
    why: 'Pęd $p$ (ang. *momentum*, z łac. *petere*, jednostka $\text{kg}\cdot\text{m/s}$) stojącego wózka B wynosi zero, więc cały pęd układu niesie wózek A.'
  - eq: 'p_{\text{przed}} = 2{,}0\text{ kg} \cdot 3{,}0\text{ m/s}'
    op: 'Obliczamy wartość pędu przed zderzeniem'
    why: 'W układzie izolowanym ta wartość pozostanie taka sama po sczepieniu wózków.'
  - eq: 'p_{\text{przed}} = 6{,}0\text{ kg}\cdot\text{m/s}'
    op: 'Zapisujemy pęd całkowity po sczepieniu obu wózków'
    why: 'W zderzeniu niesprężystym oba wózki poruszają się razem ze wspólną prędkością $v$ jako jedna bryła o masie $m_A + m_B$.'
  - label: 'Pęd po zderzeniu i wyznaczenie wspólnej prędkości $v$'
    eq: 'p_{\text{po}} = (m_A + m_B) \cdot v'
    op: 'Podstawiamy $m_A = 2{,}0\text{ kg}$ oraz $m_B = 1{,}0\text{ kg}$'
    why: 'Łączna masa sczepionych wózków wynosi $3{,}0\text{ kg}$.'
  - eq: 'p_{\text{po}} = 3{,}0\text{ kg} \cdot v'
    op: 'Przyrównujemy pęd po zderzeniu do pędu przed zderzeniem ($p_{\text{po}} = p_{\text{przed}}$)'
    why: 'Zgodnie z zasadą zachowania pędu całkowity pęd układu izolowanego nie zmienia się nawet wtedy, gdy część energii zamienia się w ciepło.'
  - eq: '3{,}0\text{ kg} \cdot v = 6{,}0\text{ kg}\cdot\text{m/s}'
    op: 'Dzielimy obie strony równania przez $3{,}0\text{ kg}$'
    why: 'Kilogramy skracają się i po lewej stronie zostaje szukana prędkość $v$ w $\text{m/s}$.'
  - eq: 'v = \frac{6{,}0\text{ kg}\cdot\text{m/s}}{3{,}0\text{ kg}}'
    op: 'Wykonujemy dzielenie'
    why: 'Wyznaczamy wspólną prędkość wózków po zderzeniu.'
  - eq: 'v = 2{,}0\text{ m/s}'
    note: 'Znak jest dodatni, więc oba sczepione wózki jadą dalej w prawo.'
    op: 'Przechodzimy do części (b) i zapisujemy zasadę zachowania pędu dla odrzutu'
    why: 'Przed rzutem zarówno astronauta, jak i narzędzie spoczywają, więc całkowity pęd układu wynosi $p_{\text{przed}} = 0$.'
  - label: 'b) Zjawisko odrzutu w przestrzeni kosmicznej'
    eq: 'm v_n + M v_a = 0'
    op: 'Przenosimy $m v_n$ na prawą stronę i dzielimy przez masę astronauty $M$'
    why: 'Wyznaczamy prędkość odrzutu astronauty $v_a$ (*velocity*) za pomocą znanych mas $m$, $M$ i prędkości narzędzia $v_n$.'
  - eq: 'v_a = -\frac{m v_n}{M}'
    op: 'Podstawiamy $m = 2{,}0\text{ kg}$, $v_n = 5{,}0\text{ m/s}$ oraz $M = 100\text{ kg}$'
    why: 'Pamiętamy o zachowaniu znaku minus, który określa zwrot ruchu astronauty względem kierunku rzutu.'
  - eq: 'v_a = -\frac{2{,}0\text{ kg} \cdot 5{,}0\text{ m/s}}{100\text{ kg}}'
    op: 'Obliczamy licznik i dzielimy przez $100\text{ kg}$'
    why: 'Licznik daje $10\text{ kg}\cdot\text{m/s}$; po skróceniu kilogramów zostają $\text{m/s}$.'
  - eq: 'v_a = -0{,}10\text{ m/s}'
    note: 'Znak minus oznacza zwrot **przeciwny** do kierunku rzutu narzędzia ($0{,}10\text{ m/s}$ odpowiada $10\text{ cm/s}$).'
result: 'a) Po zderzeniu oba wózki poruszają się w prawo ze wspólną prędkością **$2{,}0\text{ m/s}$**. b) Astronauta odsunie się w stronę **przeciwną do rzutu** z prędkością **$0{,}10\text{ m/s}$** ($10\text{ cm/s}$).'
```

```reveal
title: 'Zadanie 3 (Ruch po okręgu + siła dośrodkowa): Zakręt na mokrej drodze'
prompt: 'Samochód o masie $m = 1\,500\text{ kg}$ wjeżdża w poziomy zakręt będący łukiem okręgu o promieniu $r = 50\text{ m}$ ze stałą szybkością $v_1 = 10\text{ m/s}$ ($36\text{ km/h}$). (a) Jakie rzeczywiste oddziaływanie pełni rolę siły dośrodkowej i jaka jest jej wartość $F_{d1}$? (b) Ile wyniosłaby wymagana siła dośrodkowa $F_{d2}$, gdyby samochód wjechał w ten sam zakręt z dwukrotnie większą prędkością ($v_2 = 20\text{ m/s}$, czyli $72\text{ km/h}$)? Czy pojazd bezpiecznie pokona zakręt, jeśli na mokrym asfalcie maksymalne tarcie statyczne opon wynosi $F_{T,\max} = 7\,500\text{ N}$?'
hint: 'Skorzystaj ze wzoru $F_d = \frac{mv^2}{r}$. Zwróć uwagę na kwadrat prędkości ($v^2$) – dwukrotny wzrost prędkości nie zwiększa potrzebnej siły dwa razy, lecz znacznie bardziej!'
steps:
  - label: 'a) Rola tarcia i siła dośrodkowa przy $10\text{ m/s}$'
    text: 'Na poziomym zakręcie funkcję siły dośrodkowej pełni **siła tarcia statycznego** opon o asfalt, skierowana prostopadle do toru ku środkowi łuku.'
    eq: 'F_{d1} = \frac{m v_1^2}{r}'
    op: 'Podstawiamy $m = 1\,500\text{ kg}$, $v_1 = 10\text{ m/s}$ oraz $r = 50\text{ m}$'
    why: 'Siła dośrodkowa $F_d$ (*centripetal force*, $\text{N}$) zależy od masy $m$ (*mass*), kwadratu prędkości $v$ (*velocity*) i promienia zakrętu $r$ (*radius*). Pamiętamy o podniesieniu prędkości wraz z jednostką do kwadratu.'
  - eq: 'F_{d1} = \frac{1\,500\text{ kg} \cdot (10\text{ m/s})^2}{50\text{ m}}'
    op: 'Obliczamy $10^2 = 100$ i upraszczamy jednostki'
    why: 'Iloczyn jednostek $\text{kg} \cdot \frac{\text{m}^2/\text{s}^2}{\text{m}}$ upraszcza się do $\text{kg}\cdot\text{m/s}^2$, czyli do niutonów ($\text{N}$).'
  - eq: 'F_{d1} = \frac{1\,500 \cdot 100}{50}\text{ N}'
    op: 'Dzielimy $100$ przez $50$ i mnożymy przez $1\,500$'
    why: 'Otrzymujemy siłę tarcia wymaganą przy prędkości $36\text{ km/h}$.'
  - eq: 'F_{d1} = 3\,000\text{ N}'
    note: 'W kiloniutonach jest to $3{,}0\text{ kN}$ – wyraźnie poniżej granicy przyczepności na mokrym asfalcie.'
    op: 'Obliczamy wymaganą siłę dośrodkową $F_{d2}$ dla podwojonej prędkości $v_2 = 20\text{ m/s}$'
    why: 'Ponieważ we wzorze stoi kwadrat prędkości ($F_d \propto v^2$), dwukrotny wzrost prędkości zwiększy wymaganą siłę aż $2^2 = 4\text{ razy}$.'
  - label: 'b) Podwojenie prędkości i warunek bezpieczeństwa'
    eq: 'F_{d2} = \frac{1\,500\text{ kg} \cdot (20\text{ m/s})^2}{50\text{ m}}'
    op: 'Obliczamy $20^2 = 400$ i porządkujemy ułamek'
    why: 'Kwadrat prędkości wzrósł z $100$ do $400$, czyli dokładnie czterokrotnie.'
  - eq: 'F_{d2} = \frac{1\,500 \cdot 400}{50}\text{ N}'
    op: 'Wykonujemy dzielenie i mnożenie'
    why: 'Iloraz $400 / 50$ daje $8$, a $1\,500 \cdot 8$ wynosi $12\,000$.'
  - eq: 'F_{d2} = 12\,000\text{ N}'
    note: 'Czyli $12\text{ kN}$ – dokładnie $4$ razy więcej niż przy $10\text{ m/s}$.'
    op: 'Porównujemy $F_{d2}$ z maksymalnym tarciem statycznym $F_{T,\max} = 7\,500\text{ N}$'
    why: 'Samochód utrzyma się na zakręcie tylko wtedy, gdy maksymalne tarcie opon pokryje wymaganą siłę dośrodkową ($F_{d2} \le F_{T,\max}$).'
  - eq: '12\,000\text{ N} > 7\,500\text{ N}'
    note: 'Wymagana siła przekracza granicę przyczepności – opony stracą przyczepność i samochód wpadnie w poślizg.'
result: 'a) Rolę siły dośrodkowej pełni **siła tarcia statycznego** opon o asfalt o wartości **$3\,000\text{ N}$** ($3{,}0\text{ kN}$). b) Przy $20\text{ m/s}$ potrzebna siła rośnie $4$-krotnie do **$12\,000\text{ N}$** ($12\text{ kN}$), co przekracza $F_{T,\max} = 7\,500\text{ N}$ – pojazd **nie pokona bezpiecznie zakrętu** i wpadnie w poślizg (zgodnie z bezwładnością pojedzie po znacznie szerszym łuku na zewnątrz zakrętu).'
```

```reveal
title: 'Zadanie 4 (Grawitacja + kosmonautyka): Łazik i sonda na Marsie'
prompt: 'Łazik kosmiczny o masie $m = 900\text{ kg}$ stoi na powierzchni Marsa. Przyjmij przybliżone dane Marsa: masa $M_M = 6{,}4 \cdot 10^{23}\text{ kg}$, promień $R_M = 3{,}4 \cdot 10^6\text{ m}$ ($3\,400\text{ km}$) oraz stałą grawitacji $G = 6{,}67 \cdot 10^{-11}\text{ N}\cdot\text{m}^2/\text{kg}^2$. (a) Oblicz przyspieszenie grawitacyjne $g_M$ na powierzchni Marsa oraz ciężar łazika $F_g$ i porównaj go z ciężarem tego samego łazika na Ziemi ($g_Z \approx 9{,}81\text{ m/s}^2$). (b) Oblicz prędkość orbitalną $v$ sondy krążącej po orbicie kołowej na wysokości $h = 600\text{ km}$ nad powierzchnią Marsa.'
hint: 'W (a) oblicz najpierw $g_M = \frac{G M_M}{R_M^2}$, a potem ciężar $F_g = m g_M$. W (b) nie zapomnij dodać wysokości orbity do promienia planety: $r = R_M + h$, zanim wstawisz $r$ do wzoru $v = \sqrt{\frac{G M_M}{r}}$!'
steps:
  - label: 'a) Iloczyn $G M_M$ i kwadrat promienia Marsa'
    eq: 'G M_M = 6{,}67 \cdot 10^{-11}\ \frac{\text{N}\cdot\text{m}^2}{\text{kg}^2} \cdot 6{,}4 \cdot 10^{23}\text{ kg}'
    op: 'Mnożymy liczby dziesiętne i dodajemy wykładniki potęg dziesiątki'
    why: 'Iloczyn $G M_M$ przyda się w obu podpunktach – $G$ (*gravitational constant*) i masa Marsa $M_M$ (*mass*) dają razem jednostkę $\text{m}^3/\text{s}^2$, bo $\text{N} = \text{kg}\cdot\text{m/s}^2$.'
  - eq: 'G M_M = 42{,}688 \cdot 10^{12}\ \frac{\text{m}^3}{\text{s}^2}'
    op: 'Obliczamy kwadrat promienia Marsa $R_M^2$'
    why: 'W prawie powszechnego ciążenia odległość od środka planety występuje w drugiej potędze: $(3{,}4 \cdot 10^6)^2 = 3{,}4^2 \cdot 10^{12}$.'
  - eq: 'R_M^2 = (3{,}4 \cdot 10^6\text{ m})^2'
    op: 'Podnosimy liczbę $3{,}4$ oraz potęgę $10^6$ do kwadratu'
    why: 'Otrzymujemy $3{,}4^2 = 11{,}56$ oraz $(10^6)^2 = 10^{12}$, co ułatwi skrócenie potęg dziesiątki.'
  - eq: 'R_M^2 = 11{,}56 \cdot 10^{12}\text{ m}^2'
    op: 'Podstawiamy oba wyniki do wzoru $g_M = \frac{G M_M}{R_M^2}$'
    why: 'Przyspieszenie grawitacyjne $g_M$ (*gravity*) na powierzchni planety zależy wyłącznie od jej masy i promienia.'
  - label: 'Przyspieszenie grawitacyjne na Marsie i ciężar łazika'
    eq: 'g_M = \frac{42{,}688 \cdot 10^{12}\text{ m}^3/\text{s}^2}{11{,}56 \cdot 10^{12}\text{ m}^2}'
    op: 'Skracamy $10^{12}$ i dzielimy $42{,}688$ przez $11{,}56$'
    why: 'Identyczne potęgi $10^{12}$ w liczniku i mianowniku znoszą się, a z jednostek zostaje $\text{m/s}^2$.'
  - eq: 'g_M \approx 3{,}69\text{ m/s}^2'
    note: 'W kolejnych rachunkach zachowujemy dokładniejszą wartość pośrednią $3{,}693\text{ m/s}^2$, aby uniknąć błędu zaokrąglenia.'
    op: 'Obliczamy ciężar łazika na Marsie ze wzoru $F_g = m \cdot g_M$'
    why: 'Ciężar (siła grawitacji) to iloczyn masy łazika $m = 900\text{ kg}$ i lokalnego przyspieszenia grawitacyjnego.'
  - eq: 'F_g \approx 900\text{ kg} \cdot 3{,}693\text{ m/s}^2'
    op: 'Wykonujemy mnożenie'
    why: 'Wyznaczamy ciężar łazika w niutonach na powierzchni Marsa.'
  - eq: 'F_g \approx 3\,320\text{ N}'
    note: 'Odpowiada to $3{,}32\text{ kN}$.'
    op: 'Dla porównania obliczamy ciężar tego samego łazika na Ziemi ($g_Z = 9{,}81\text{ m/s}^2$)'
    why: 'Masa łazika $m = 900\text{ kg}$ pozostaje niezmieniona, lecz na Ziemi przyciąganie jest silniejsze.'
  - eq: 'F_{g,Z} = 900\text{ kg} \cdot 9{,}81\text{ m/s}^2'
    op: 'Wykonujemy mnożenie'
    why: 'Porównanie obu ciężarów pokazuje różnicę sił działających na konstrukcję łazika.'
  - eq: 'F_{g,Z} \approx 8\,830\text{ N}'
    note: 'Czyli $8{,}83\text{ kN}$ – na Marsie łazik waży zaledwie około **$38\%$** swojego ziemskiego ciężaru, choć jego masa nadal wynosi $900\text{ kg}$.'
    op: 'Przechodzimy do części (b) i wyznaczamy promień orbity sondy od środka Marsa'
    why: 'Częsta pułapka: wysokość $h$ (*height*) mierzymy od powierzchni, a do wzoru na orbitę zawsze wstawiamy odległość od **środka** planety ($r = R_M + h$).'
  - label: 'b) Promień orbity i prędkość orbitalna sondy'
    eq: 'r = R_M + h'
    op: 'Podstawiamy $R_M = 3\,400\text{ km}$ i $h = 600\text{ km}$, a wynik zamieniamy na metry'
    why: 'Aby jednostki zgadzały się z iloczynem $G M_M$ w $\text{m}^3/\text{s}^2$, promień orbity $r$ (*radius*) musimy wyrazić w metrach.'
  - eq: 'r = 3\,400\text{ km} + 600\text{ km}'
    op: 'Dodajemy i przeliczamy kilometry na metry ($1\text{ km} = 10^3\text{ m}$)'
    why: 'Otrzymujemy $4\,000\text{ km}$, czyli $4{,}0 \cdot 10^6\text{ m}$.'
  - eq: 'r = 4{,}0 \cdot 10^6\text{ m}'
    op: 'Korzystamy ze wzoru na prędkość orbitalną $v = \sqrt{\frac{G M_M}{r}}$'
    why: 'Wzór wynika z przyrównania grawitacji do siły dośrodkowej ($G\frac{M_M m_s}{r^2} = \frac{m_s v^2}{r}$); masa sondy $m_s$ skraca się.'
  - eq: 'v = \sqrt{\frac{42{,}688 \cdot 10^{12}\text{ m}^3/\text{s}^2}{4{,}0 \cdot 10^6\text{ m}}}'
    op: 'Dzielimy liczby i odejmujemy wykładniki ($10^{12} / 10^6 = 10^6$)'
    why: 'Pod pierwiastkiem pojawia się parzysta potęga $10^6$, z której łatwo wyciągnąć pierwiastek ($\sqrt{10^6} = 10^3$).'
  - eq: 'v = \sqrt{10{,}672 \cdot 10^6\text{ m}^2/\text{s}^2}'
    op: 'Wyciągamy pierwiastek kwadratowy'
    why: 'Pierwiastek z $10{,}672$ wynosi ok. $3{,}27$, a z $10^6$ daje $10^3$, czyli wynik rzędu tysięcy $\text{m/s}$.'
  - eq: 'v \approx 3\,270\text{ m/s}'
    note: 'Po zamianie na kilometry na sekundę daje to około $3{,}27\text{ km/s}$.'
result: 'a) Na Marsie $g_M \approx 3{,}69\text{ m/s}^2$, więc łazik waży **$3{,}32\text{ kN}$** – około **$38\%$** ziemskiego ciężaru ($8{,}83\text{ kN}$). b) Sonda na wysokości $600\text{ km}$ nad Marsem porusza się z prędkością orbitalną około **$3\,270\text{ m/s}$** ($3{,}27\text{ km/s}$).'
```

## Sprawdź się

```quiz
title: 'Sprawdzian przekrojowy: ruch, dynamika Newtona i grawitacja'
questions:
  - question: 'Dwa pojazdy ruszają jednocześnie z tej samej linii startu. Pojazd A jedzie przez $t = 4\text{ s}$ ruchem jednostajnym ze stałą prędkością $v_A = 10\text{ m/s}$. Pojazd B startuje z miejsca ($v_0 = 0$) i przez $t = 4\text{ s}$ rozpędza się ze stałym przyspieszeniem $a_B = 5\text{ m/s}^2$. Jak mają się do siebie drogi przebyte przez oba pojazdy po $4\text{ s}$?'
    options:
      - text: 'Pojazd A przebył większą drogę, bo od pierwszej sekundy miał dużą prędkość.'
        feedback: 'Policz pole pod wykresem $v(t)$ dla pojazdu B – pod koniec $4$. sekundy jedzie już z prędkością $20\text{ m/s}$!'
      - text: 'Oba pojazdy przebyły dokładnie taką samą drogę równą $40\text{ m}$.'
        correct: true
      - text: 'Pojazd B przebył dwa razy większą drogę ($80\text{ m}$), bo jego prędkość końcowa jest dwa razy większa.'
        feedback: 'Droga w ruchu jednostajnie przyspieszonym od zera to pole trójkąta $\frac{1}{2} v_k t$, a nie prostokąta $v_k t$!'
      - text: 'Nie da się tego porównać bez znajomości mas obu pojazdów.'
        feedback: 'Kinematyka opisuje ruch na podstawie $v$, $a$ i $t$ – masa nie jest tu potrzebna.'
    explanation: |
      Dla pojazdu A pole prostokąta pod wykresem $v(t)$ daje drogę:

      $$
      s_A = 10\text{ m/s} \cdot 4\text{ s} = 40\text{ m}
      $$

      Pojazd B po $4\text{ s}$ rozpędzania osiąga prędkość końcową:

      $$
      v_k = 5\text{ m/s}^2 \cdot 4\text{ s} = 20\text{ m/s}
      $$

      Jego droga jest równa polu trójkąta pod wykresem $v(t)$:

      $$
      s_B = \frac{1}{2} \cdot 20\text{ m/s} \cdot 4\text{ s} = 40\text{ m}
      $$

      Ten sam wynik otrzymamy bezpośrednio ze wzoru $s_B = \frac{1}{2} a_B t^2$ po podstawieniu $a_B = 5\text{ m/s}^2$ i $t = 4\text{ s}$. Oba pojazdy przebyły więc dokładnie $40\text{ m}$.
  - question: 'Podczas zderzenia czołowego ciężka ciężarówka o masie $20\,000\text{ kg}$ uderza w lekki samochód osobowy o masie $1\,000\text{ kg}$. Które zdanie najdokładniej opisuje siły oddziaływania i przyspieszenia (opóźnienia) obu pojazdów w chwili zderzenia?'
    options:
      - text: 'Ciężarówka działa na samochód osobowy 20 razy większą siłą niż samochód na ciężarówkę.'
        feedback: 'To zaprzecza III zasadzie dynamiki Newtona! Siły wzajemnego oddziaływania zawsze mają jednakowe wartości.'
      - text: 'Wartości sił wzajemnego oddziaływania są dokładnie równe, ale samochód osobowy doznaje 20 razy większego przyspieszenia (opóźnienia), ponieważ ma 20 razy mniejszą masę.'
        correct: true
      - text: 'Oba pojazdy doznają takich samych przyspieszeń, ponieważ zderzenie trwa dla nich dokładnie tyle samo czasu.'
        feedback: 'Z II zasady Newtona $a = F / m$: przy tej samej sile $F$ mniejsza masa oznacza wielokrotnie większą zmianę prędkości!'
      - text: 'Samochód osobowy w ogóle nie działa żadną siłą na ciężarówkę, bo ma od niej mniejszy pęd.'
        feedback: 'Oddziaływanie jest zawsze obustronne – ciężarówka również nieznacznie zwalnia podczas zderzenia.'
    explanation: 'Z III zasady Newtona siły akcji i reakcji mają równe wartości ($F_1 = F_2$). Z II zasady Newtona $a = F / m$, więc dla $20$-krotnie mniejszej masy samochodu osobowego ta sama siła wywołuje $20$-krotnie większe przyspieszenie (gwałtowną zmianę prędkości).'
  - question: 'Wyobraź sobie ciężarek kręcący się po poziomym okręgu na sznurku nad gładkim stołem (widok z góry). W pewnej chwili sznurek pęka. Po jakim torze (w widoku z góry) poleci ciężarek natychmiast po pęknięciu sznurka?'
    options:
      - text: 'Prosto na zewnątrz od środka okręgu (wzdłuż promienia), wyrzucony przez siłę odśrodkową.'
        feedback: 'W układzie inercjalnym stołu nie istnieje żadna siła odpychająca od środka! Po pęknięciu sznurka siła wypadkowa w poziomie spada do zera.'
      - text: 'Będzie dalej skręcał po mniejszym okręgu z przyzwyczajenia do ruchu obrotowego.'
        feedback: 'Ruch po krzywej wymaga stałego działania siły dośrodkowej. Bez niej tor od razu staje się prostoliniowy.'
      - text: 'Po linii prostej stycznej do okręgu w punkcie pęknięcia sznurka, zgodnie z chwilowym wektorem prędkości.'
        correct: true
      - text: 'Zatrzyma się natychmiast w punkcie, w którym pękł sznurek.'
        feedback: 'Zgodnie z I zasadą Newtona ciało o niezerowej prędkości bez działającej siły wypadkowej nie zatrzymuje się, lecz zachowuje swoją prędkość.'
    explanation: 'W chwili pęknięcia sznurka znika siła dośrodkowa (pozioma siła wypadkowa staje się równa zero). Zgodnie z I zasadą dynamiki Newtona ciężarek leci dalej ruchem jednostajnym prostoliniowym w kierunku, jaki miał jego wektor prędkości w momencie zerwania – czyli po stycznej do okręgu.'
  - question: 'Dwa identyczne satelity A i B krążą po orbitach kołowych wokół Ziemi. Promień orbity satelity B jest dokładnie $4$ razy większy niż promień orbity satelity A ($r_B = 4 r_A$). Jak ma się siła grawitacji $F_B$ i prędkość orbitalna $v_B$ satelity B do wartości dla satelity A?'
    options:
      - text: '$F_B = \frac{1}{4} F_A$ oraz $v_B = \frac{1}{4} v_A$'
        feedback: 'Sprawdź potęgi $r$ w obu wzorach! W prawie ciążenia jest $r^2$, a w prędkości orbitalnej $\sqrt{r}$.'
      - text: '$F_B = \frac{1}{16} F_A$ oraz $v_B = \frac{1}{2} v_A$'
        correct: true
      - text: '$F_B = \frac{1}{16} F_A$ oraz $v_B = 2 v_A$'
        feedback: 'Siła spada $16$-krotnie poprawnie, ale im wyżej nad Ziemią (większe $r$), tym satelita porusza się wolniej, nie szybciej!'
      - text: '$F_B = \frac{1}{4} F_A$ oraz $v_B = \frac{1}{2} v_A$'
        feedback: 'Prędkość orbitalna faktycznie spada $2$-krotnie ($\sqrt{4} = 2$), ale siła grawitacji spełnia prawo odwrotnych kwadratów ($4^2 = 16$).'
    explanation: |
      Z prawa powszechnego ciążenia siła grawitacji spełnia zależność $F_g \propto \frac{1}{r^2}$, więc $4$-krotny wzrost odległości zmniejsza siłę $4^2 = 16$ razy:

      $$
      F_B = \frac{1}{16} F_A
      $$

      Z kolei prędkość orbitalna zależy od odwrotności pierwiastka z promienia ($v = \sqrt{\frac{GM}{r}}$), więc zmniejsza się $\sqrt{4} = 2$ razy:

      $$
      v_B = \frac{1}{2} v_A
      $$
```

## Podsumowanie

- **Kinematyka, dynamika i grawitacja to jeden spójny łańcuch:** oddziaływania (np. tarcie lub grawitacja $F_g = G\frac{Mm}{r^2}$) dają siłę wypadkową $F_w$, ta wyznacza przyspieszenie $a = \frac{F_w}{m}$ lub zakrzywienie toru $F_d = \frac{mv^2}{r}$, a stąd wynikają wykresy ruchu i prędkości orbitalne.
- **Pole pod wykresem $v(t)$ zawsze oznacza drogę**, a nachylenie prostej na tym wykresie to przyspieszenie $a = \frac{\Delta v}{\Delta t}$.
- **Zasada zachowania pędu** ($\vec{p} = m\vec{v}$) wynika z III zasady Newtona i pozwala obliczać prędkości po zderzeniach oraz odrzut rakiet niezależnie od strat energii mechanicznej na ciepło.
- **Siła dośrodkowa $F_d = \frac{mv^2}{r}$ rośnie z kwadratem prędkości**, dlatego podwojenie szybkości na zakręcie wymaga aż $4$ razy większej przyczepności opon.
- **Na orbicie kołowej grawitacja pełni rolę siły dośrodkowej**, co prowadzi do wzoru $v = \sqrt{\frac{GM}{r}}$ – prędkość satelity nie zależy od jego masy, a na wyższych orbitach jest coraz mniejsza.
