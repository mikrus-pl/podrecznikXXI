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
3. **Dlaczego masa satelity m znika ze wzoru na prędkość orbitalną?** Spójrz w poniższym przewodniku na moment, w którym przyrównujesz grawitację do siły dośrodkowej. Masa $m$ pojawia się po obu stronach równania z dwóch różnych powodów – po lewej jako **masa grawitacyjna** (jak mocno planeta przyciąga satelitę), a po prawej jako **masa bezwładna** (jak trudno zakrzywić tor satelity). Ponieważ w przyrodzie te dwie masy są sobie dokładnie równe, $m$ skraca się – zarówno ciężka stacja kosmiczna, jak i zgubiona przez astronautę śrubka krążą na tej samej wysokości z dokładnie taką samą prędkością!

```steps
title: 'Jednym ciągiem myśli: od praw Newtona do satelity na orbicie'
steps:
  - icon: '🌍'
    title: 'Krok 1: Źródło siły – prawo powszechnego ciążenia'
    text: 'Planeta o masie $M$ przyciąga satelitę o masie $m$ krążącego w odległości $r$ od **środka planety** ($r = R + h$) siłą $F_g = G\frac{Mm}{r^2}$.'
  - icon: '🔄'
    title: 'Krok 2: Rola tej siły – siła dośrodkowa'
    text: 'Aby satelita leciał po okręgu o promieniu $r$ z prędkością $v$, jego tor musi być nieustannie zakrzywiany ku środkowi planety siłą $F_d = \frac{mv^2}{r}$.'
  - icon: '⚖️'
    title: 'Krok 3: Zrównanie i skrócenie masy satelity'
    text: 'Grawitacja pełni funkcję siły dośrodkowej, więc $G\frac{Mm}{r^2} = \frac{mv^2}{r}$. Dzielimy obie strony przez $m$ i mnożymy przez $r$: otrzymujemy $v^2 = \frac{GM}{r}$.'
  - icon: '🛰️'
    title: 'Krok 4: Wynik – prędkość orbitalna'
    text: 'Po spierwiastkowaniu dostajemy $v = \sqrt{\frac{GM}{r}}$. Im wyższa orbita (większe $r$), tym **wolniej** porusza się satelita!'
done: 'Wszystkie trzy działy zamknęły się w jednym wzorze!'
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
| Przyspieszenie | *Acceleration* | $a$ (*acceleration*) | $\text{m/s}^2$ | $a = \frac{\Delta v}{\Delta t} = \frac{F_w}{m}$ |
| Przyspieszenie grawitacyjne | *Gravitational acceleration* | $g$ (*gravity*) | $\text{m/s}^2$ | $g = \frac{GM}{R^2}$ (Ziemia: $\approx 9{,}81\text{ m/s}^2$) |
| Okres obiegu | *Period* | $T$ (*time* jednego cyklu) | $\text{s}$ | $T = \frac{1}{f} = \frac{2\pi r}{v}$ |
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
  - { front: 'Okres i częstotliwość – *Period* ($T$) i *Frequency* ($f$)', back: '$T$ to czas jednego pełnego obiegu ($\text{s}$), a $f = \frac{1}{T}$ to liczba obiegów na sekundę ($\text{Hz}$). Prędkość liniowa na okręgu: $v = \frac{2\pi r}{T} = 2\pi r f$.' }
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
answer: |
  **a) Przeliczenie prędkości na jednostki SI:**
  $v_0 = 72\text{ km/h} = \frac{72}{3{,}6}\text{ m/s} = 20\text{ m/s}$.

  **b) Całkowita droga z pola pod wykresem $v(t)$:**
  - Etap 1 (prostokąt, ruch jednostajny): $s_1 = v_0 \cdot t_1 = 20\text{ m/s} \cdot 2\text{ s} = 40\text{ m}$.
  - Etap 2 (trójkąt, hamowanie do $v = 0$): $s_2 = \frac{1}{2} \cdot v_0 \cdot t_2 = \frac{1}{2} \cdot 20\text{ m/s} \cdot 4\text{ s} = 40\text{ m}$.
  - Całkowita droga zatrzymania: $s = s_1 + s_2 = 40\text{ m} + 40\text{ m} = 80\text{ m}$.

  **c) Przyspieszenie i siła hamująca:**
  - Przyspieszenie podczas hamowania: $a = \frac{v_k - v_0}{t_2} = \frac{0 - 20\text{ m/s}}{4\text{ s}} = -5\text{ m/s}^2$ (znak minus oznacza zwrot przeciwny do prędkości; opóźnienie wynosi $5\text{ m/s}^2$).
  - Wartość wypadkowej siły hamującej: $F_h = m \cdot \lvert a \rvert = 1\,200\text{ kg} \cdot 5\text{ m/s}^2 = 6\,000\text{ N} = 6{,}0\text{ kN}$.
```

```reveal
title: 'Zadanie 2 (Zasada zachowania pędu): Zderzenie wózków i odrzut w kosmosie'
prompt: 'Rozwiąż dwie sytuacje z udziałem zasady zachowania pędu (pomijamy opory zewnętrzne): (a) Wózek A o masie $m_A = 2{,}0\text{ kg}$ jedzie w prawo z prędkością $v_A = 3{,}0\text{ m/s}$ i zderza się niesprężyście (wózki sczepiają się ze sobą) ze stojącym wózkiem B o masie $m_B = 1{,}0\text{ kg}$. Oblicz prędkość wspólną $v$ obu wózków po zderzeniu. (b) Astronauta w skafandrze (masa astronauty wraz ze skafandrem wynosi $M = 100\text{ kg}$) dryfuje nieruchomo w przestrzeni kosmicznej i rzuca przed siebie narzędzie o masie $m = 2{,}0\text{ kg}$, nadając mu prędkość $v_n = 5{,}0\text{ m/s}$ względem początkowego miejsca spoczynku. W którą stronę i z jaką prędkością $v_a$ odsunie się astronauta?'
hint: 'W obu częściach zapisz $p_{\text{przed}} = p_{\text{po}}$. W części (a) po zderzeniu porusza się jedna bryła o masie $m_A + m_B$. W części (b) przed rzutem całkowity pęd układu wynosi $0$, więc $m v_n + M v_a = 0$.'
answer: |
  **a) Zderzenie niesprężyste wózków:**
  - Pęd całkowity przed zderzeniem: $p_{\text{przed}} = m_A v_A + m_B \cdot 0 = 2{,}0\text{ kg} \cdot 3{,}0\text{ m/s} = 6{,}0\text{ kg}\cdot\text{m/s}$.
  - Pęd całkowity po zderzeniu: $p_{\text{po}} = (m_A + m_B) v = (2{,}0 + 1{,}0)\text{ kg} \cdot v = 3{,}0\text{ kg} \cdot v$.
  - Z zasady zachowania pędu: $3{,}0 \cdot v = 6{,}0 \implies v = \frac{6{,}0}{3{,}0}\text{ m/s} = 2{,}0\text{ m/s}$ (w prawo).

  **b) Zjawisko odrzutu w przestrzeni kosmicznej:**
  - Przed rzutem oba ciała spoczywają: $p_{\text{przed}} = 0$.
  - Po rzucie: $m v_n + M v_a = 0 \implies v_a = -\frac{m v_n}{M} = -\frac{2{,}0\text{ kg} \cdot 5{,}0\text{ m/s}}{100\text{ kg}} = -\frac{10}{100}\text{ m/s} = -0{,}10\text{ m/s}$.
  - Znak minus oznacza zwrot **przeciwny** do kierunku rzutu narzędzia. Astronauta zacznie oddalać się w tył z prędkością $0{,}10\text{ m/s}$ ($10\text{ cm/s}$).
```

```reveal
title: 'Zadanie 3 (Ruch po okręgu + siła dośrodkowa): Zakręt na mokrej drodze'
prompt: 'Samochód o masie $m = 1\,500\text{ kg}$ wjeżdża w poziomy zakręt będący łukiem okręgu o promieniu $r = 50\text{ m}$ ze stałą szybkością $v_1 = 10\text{ m/s}$ ($36\text{ km/h}$). (a) Jakie rzeczywiste oddziaływanie pełni rolę siły dośrodkowej i jaka jest jej wartość $F_{d1}$? (b) Ile wyniosłaby wymagana siła dośrodkowa $F_{d2}$, gdyby samochód wjechał w ten sam zakręt z dwukrotnie większą prędkością ($v_2 = 20\text{ m/s}$, czyli $72\text{ km/h}$)? Czy pojazd bezpiecznie pokona zakręt, jeśli na mokrym asfalcie maksymalne tarcie statyczne opon wynosi $F_{T,\max} = 7\,500\text{ N}$?'
hint: 'Skorzystaj ze wzoru $F_d = \frac{mv^2}{r}$. Zwróć uwagę na kwadrat prędkości ($v^2$) – dwukrotny wzrost prędkości nie zwiększa potrzebnej siły dwa razy, lecz znacznie bardziej!'
answer: |
  **a) Rola tarcia i siła dośrodkowa przy $10\text{ m/s}$:**
  Funkcję siły dośrodkowej na poziomym zakręcie pełni **siła tarcia statycznego** opon o asfalt, skierowana prostopadle do toru ku środkowi łuku.
  $F_{d1} = \frac{m v_1^2}{r} = \frac{1\,500\text{ kg} \cdot (10\text{ m/s})^2}{50\text{ m}} = \frac{1\,500 \cdot 100}{50}\text{ N} = 3\,000\text{ N} = 3{,}0\text{ kN}$.

  **b) Podwojenie prędkości i warunek bezpieczeństwa:**
  Ponieważ $F_d \propto v^2$, dwukrotny wzrost prędkości zwiększa wymaganą siłę dośrodkową aż **$4$-krotnie** ($2^2 = 4$):
  $F_{d2} = \frac{1\,500\text{ kg} \cdot (20\text{ m/s})^2}{50\text{ m}} = \frac{1\,500 \cdot 400}{50}\text{ N} = 12\,000\text{ N} = 12\text{ kN}$.
  Ponieważ wymagane $12\,000\text{ N}$ przekracza maksymalne tarcie $F_{T,\max} = 7\,500\text{ N}$, opony stracą przyczepność i samochód wpadnie w poślizg (zgodnie z bezwładnością pojedzie po znacznie szerszym łuku na zewnątrz zakrętu).
```

```reveal
title: 'Zadanie 4 (Grawitacja + kosmonautyka): Łazik i sonda na Marsie'
prompt: 'Łazik kosmiczny o masie $m = 900\text{ kg}$ stoi na powierzchni Marsa. Przyjmij przybliżone dane Marsa: masa $M_M = 6{,}4 \cdot 10^{23}\text{ kg}$, promień $R_M = 3{,}4 \cdot 10^6\text{ m}$ ($3\,400\text{ km}$) oraz stałą grawitacji $G = 6{,}67 \cdot 10^{-11}\text{ N}\cdot\text{m}^2/\text{kg}^2$. (a) Oblicz przyspieszenie grawitacyjne $g_M$ na powierzchni Marsa oraz ciężar łazika $F_g$ i porównaj go z ciężarem tego samego łazika na Ziemi ($g_Z \approx 9{,}81\text{ m/s}^2$). (b) Oblicz prędkość orbitalną $v$ sondy krążącej po orbicie kołowej na wysokości $h = 600\text{ km}$ nad powierzchnią Marsa.'
hint: 'W (a) oblicz najpierw $g_M = \frac{G M_M}{R_M^2}$, a potem ciężar $F_g = m g_M$. W (b) nie zapomnij dodać wysokości orbity do promienia planety: $r = R_M + h$, zanim wstawisz $r$ do wzoru $v = \sqrt{\frac{G M_M}{r}}$!'
answer: |
  **a) Przyspieszenie grawitacyjne i ciężar łazika na Marsie:**
  Najpierw iloczyn $G M_M$: $6{,}67 \cdot 10^{-11} \cdot 6{,}4 \cdot 10^{23} = 42{,}688 \cdot 10^{12}\text{ m}^3/\text{s}^2$.
  Kwadrat promienia Marsa: $R_M^2 = (3{,}4 \cdot 10^6\text{ m})^2 = 11{,}56 \cdot 10^{12}\text{ m}^2$.
  Przyspieszenie grawitacyjne na Marsie: $g_M = \frac{G M_M}{R_M^2} = \frac{42{,}688 \cdot 10^{12}}{11{,}56 \cdot 10^{12}}\text{ m/s}^2 \approx 3{,}69\text{ m/s}^2$.
  Ciężar łazika na Marsie: $F_g = m \cdot g_M \approx 900\text{ kg} \cdot 3{,}693\text{ m/s}^2 \approx 3\,320\text{ N} = 3{,}32\text{ kN}$.
  Dla porównania na Ziemi ten sam łazik waży $F_{g,Z} = 900\text{ kg} \cdot 9{,}81\text{ m/s}^2 \approx 8\,830\text{ N}$ ($8{,}83\text{ kN}$). Na Marsie łazik waży zaledwie około **$38\%$** swojego ziemskiego ciężaru, choć jego masa nadal wynosi $900\text{ kg}$.

  **b) Prędkość orbitalna sondy na wysokości $h = 600\text{ km}$:**
  Promień orbity mierzony od środka Marsa: $r = R_M + h = 3\,400\text{ km} + 600\text{ km} = 4\,000\text{ km} = 4{,}0 \cdot 10^6\text{ m}$.
  Z warunku $G\frac{M_M m_s}{r^2} = \frac{m_s v^2}{r}$ mamy $v = \sqrt{\frac{G M_M}{r}}$:
  $v = \sqrt{\frac{42{,}688 \cdot 10^{12}\text{ m}^3/\text{s}^2}{4{,}0 \cdot 10^6\text{ m}}} = \sqrt{10{,}672 \cdot 10^6\text{ m}^2/\text{s}^2} \approx 3\,270\text{ m/s} \approx 3{,}27\text{ km/s}$.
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
    explanation: 'Dla pojazdu A pole prostokąta pod wykresem $v(t)$ wynosi $s_A = 10\text{ m/s} \cdot 4\text{ s} = 40\text{ m}$. Pojazd B osiąga $v_k = a_B t = 20\text{ m/s}$, więc pole trójkąta wynosi $s_B = \frac{1}{2} \cdot 20\text{ m/s} \cdot 4\text{ s} = 40\text{ m}$ (lub $s_B = \frac{1}{2} a_B t^2 = \frac{1}{2} \cdot 5 \cdot 16 = 40\text{ m}$).'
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
    explanation: 'Z prawa powszechnego ciążenia $F_g \propto \frac{1}{r^2}$, więc $4$-krotny wzrost odległości zmniejsza siłę $4^2 = 16$ razy. Z kolei $v = \sqrt{\frac{GM}{r}} \propto \frac{1}{\sqrt{r}}$, więc prędkość orbitalna zmniejsza się $\sqrt{4} = 2$ razy ($v_B = \frac{1}{2} v_A$).'
```

## Podsumowanie

- **Kinematyka, dynamika i grawitacja to jeden spójny łańcuch:** oddziaływania (np. tarcie lub grawitacja $F_g = G\frac{Mm}{r^2}$) dają siłę wypadkową $F_w$, ta wyznacza przyspieszenie $a = \frac{F_w}{m}$ lub zakrzywienie toru $F_d = \frac{mv^2}{r}$, a stąd wynikają wykresy ruchu i prędkości orbitalne.
- **Pole pod wykresem $v(t)$ zawsze oznacza drogę**, a nachylenie prostej na tym wykresie to przyspieszenie $a = \frac{\Delta v}{\Delta t}$.
- **Zasada zachowania pędu** ($\vec{p} = m\vec{v}$) wynika z III zasady Newtona i pozwala obliczać prędkości po zderzeniach oraz odrzut rakiet niezależnie od strat energii mechanicznej na ciepło.
- **Siła dośrodkowa $F_d = \frac{mv^2}{r}$ rośnie z kwadratem prędkości**, dlatego podwojenie szybkości na zakręcie wymaga aż $4$ razy większej przyczepności opon.
- **Na orbicie kołowej grawitacja pełni rolę siły dośrodkowej**, co prowadzi do wzoru $v = \sqrt{\frac{GM}{r}}$ – prędkość satelity nie zależy od jego masy, a na wyższych orbitach jest coraz mniejsza.
