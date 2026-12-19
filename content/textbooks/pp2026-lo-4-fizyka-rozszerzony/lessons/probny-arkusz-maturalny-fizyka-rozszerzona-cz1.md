---
title: 'Próbny arkusz maturalny z fizyki (cz. 1): mechanika, grawitacja, drgania i termodynamika'
requirements: ["I.9", "I.14", "II.7", "II.23", "III.4", "IV.4", "V.5", "VI.12", "VI.15"]
minutes: 90
status: recenzja
goals:
  - sprawdzisz w warunkach egzaminacyjnych opanowanie metodologii pomiarów, mechaniki punktu i bryły sztywnej, grawitacji, drgań harmonicznych oraz termodynamiki,
  - przećwiczysz wieloetapowe wyprowadzanie wzorów na literach, kontrolę jednostek układu SI i poprawne zaokrąglanie wyników z niepewnością,
  - ocenisz samodzielną pracę według jawnego schematu punktowania (30 punktów za 6 zadań arkuszowych) oraz sprawdzisz swoją intuicję w sześciopytaniowej dogrywce,
  - zidentyfikujesz konkretne działy wymagające ostatniej powtórki przed właściwym egzaminem maturalnym.
keywords:
  - próbny arkusz maturalny fizyka rozszerzona
  - niepewność pomiarowa i linearyzacja
  - zderzenie sprężyste i rzut poziomy
  - dynamika bryły sztywnej
  - orbity kołowe i energia satelity
  - drgania harmoniczne i bilans energii
  - cykl termodynamiczny i sprawność
---

## Zanim otworzysz arkusz: zasady pierwszej części próby generalnej

Ten autorski arkusz próbny obejmuje dwie części po **30 punktów** i **90 minut** pracy każda. Dodatkowe quizy służą do samooceny i nie wchodzą do wyniku arkusza. W pierwszej części mierzysz się z całą pierwszą połową programu liceum: warsztatem doświadczalnym, kinematyką i dynamiką, bryłą sztywną, grawitacją, drganiami harmonicznymi oraz termodynamiką.

Każde z sześciu zadań arkuszowych składa się z kilku powiązanych podpunktów – dokładnie tak, jak w arkuszach egzaminacyjnych. Najwięcej punktów daje tu dyscyplina: najpierw jawny zapis założeń modelu i wyprowadzenie wzoru na symbolach, potem kontrola jednostek SI, a dopiero na końcu podstawienie liczb z zachowaniem odpowiedniej liczby cyfr znaczących.

```callout
kind: wskazowka
title: 'Jak przeprowadzić tę część arkusza, aby wynik był wiarygodny'
text: 'Przygotuj kartki w kratkę, długopis, linijkę, kalkulator naukowy oraz **Wybrane wzory i stałe fizykochemiczne**. Nastaw minutnik na **90 minut** i rozwiązuj zadania 1–6 samodzielnie, bez rozwijania rozwiązań. Zapisuj pełne równania, kierunki wektorów i jednostki w każdym obliczeniu. Po zakończeniu czasu odsłoń rozwiązania, przyznaj sobie punkty ściśle według schematu punktowania (0–30 pkt), a na koniec zmierz się z krótkim, sześciopytaniowym testem intuicji maturalnej.'
```

| Numer zadania | Dział fizyki | Zakres umiejętności sprawdzanych w zadaniu | Punktacja |
|---|---|---|---|
| Zadanie 1 | Warsztat pomiarowy i drgania | Linearyzacja $T^2(l)$ dla wahadła matematycznego, wyznaczenie $g$ z nachylenia, niepewność względna i bezwzględna | $0\text{–}4\ \text{pkt}$ |
| Zadanie 2 | Pęd, zderzenia i kinematyka 2D | Zderzenie sprężyste i niesprężyste kul na krawędzi stołu, rzut poziomy, zasięg i strata energii | $0\text{–}5\ \text{pkt}$ |
| Zadanie 3 | Bryła sztywna i równia pochyła | Sprzężony układ walca na osi i klocka na równi z tarciem, przyspieszenie kątowe, naciąg nici, energia obrotu | $0\text{–}5\ \text{pkt}$ |
| Zadanie 4 | Grawitacja i astronomia | Zmiana promienia orbity kołowej satelity, III prawo Keplera, energia całkowita na orbicie i praca silników | $0\text{–}5\ \text{pkt}$ |
| Zadanie 5 | Drgania harmoniczne | Odczyt parametrów z danych wykresu $x(t)$, współczynnik sprężystości $k$, wartości maksymalne i bilans energii w chwili $t = \frac{T}{8}$ | $0\text{–}5\ \text{pkt}$ |
| Zadanie 6 | Termodynamika | Zamknięty trzyetapowy cykl gazu jednoatomowego na wykresie $p(V)$, temperatury, ciepło pobrane, praca użyteczna i sprawność | $0\text{–}6\ \text{pkt}$ |
| **Razem – arkusz** | **Działy mechaniki i termodynamiki** | **Pełna pierwsza połowa arkusza maturalnego** | **$30\ \text{pkt}$** |
| Dogrywka | Intuicja maturalna | Sześć krótkich pytań kontrolnych (po $1\ \text{pkt}$) sprawdzających typowe pułapki jakościowe | $6\ \text{pkt}$ |

```recap
title: 'Karta wybranych stałych i szybki skrót do zadań 1–5'
prompt: 'Zanim włączysz minutnik, możesz rzucić okiem na podstawowe stałe i cztery filary mechaniki potrzebne w pierwszej części arkusza.'
tabs:
  - label: 'Stałe i niepewność'
    text: 'W arkuszu przyjmujemy: $g = 9{,}81\ \text{m/s}^2$, $G = 6{,}67 \cdot 10^{-11}\ \text{N}\cdot\text{m}^2/\text{kg}^2$, $M_Z = 5{,}97 \cdot 10^{24}\ \text{kg}$, $R_Z = 6{,}37 \cdot 10^6\ \text{m}$, $R = 8{,}31\ \text{J/(mol}\cdot\text{K)}$. Gdy wielkość jest odwrotnie proporcjonalna do nachylenia prostej ($g = \frac{4\pi^2}{a}$), niepewności względne są sobie równe: $\frac{\Delta g}{g} = \frac{\Delta a}{a}$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/wykresy-dopasowanie-prostej-i-modele-fizyczne
    linkLabel: 'Otwórz lekcję o dopasowaniu prostej i niepewnościach'
  - label: 'Zderzenia i rzut poziomy'
    text: 'W izolowanym układzie całkowity pęd jest zachowany zawsze. Energia kinetyczna jest zachowana wyłącznie w zderzeniu doskonale sprężystym (dla nieruchomej drugiej kuli: $u_{1x} = \frac{m_1 - m_2}{m_1 + m_2}v_1$, $u_{2x} = \frac{2m_1}{m_1 + m_2}v_1$). W rzucie poziomym z wysokości $H$ czas lotu $t = \sqrt{\frac{2H}{g}}$ nie zależy od masy ani prędkości poziomej.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/zderzenia-sprezyste-i-niesprezyste
    linkLabel: 'Otwórz lekcję o zderzeniach sprężystych i niesprężystych'
  - label: 'Bryła sztywna'
    text: 'Dla jednorodnego walca obracającego się wokół osi symetrii moment bezwładności wynosi $I = \frac{1}{2}MR^2$. II zasada dynamiki dla obrotu ma postać $M_{\text{wyp}} = I\varepsilon$, a brak poślizgu nici wiąże przyspieszenie liniowe z kątowym wzorem $a = \varepsilon R$. Energia kinetyczna obrotu to $E_{k,\text{obr}} = \frac{1}{2}I\omega^2$.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/dynamika-ruchu-obrotowego-i-moment-bezwladnosci
    linkLabel: 'Otwórz lekcję o dynamice ruchu obrotowego'
  - label: 'Orbity i grawitacja'
    text: 'Na orbicie kołowej o promieniu $r$ siła grawitacji jest siłą dośrodkową: $\frac{GMm}{r^2} = \frac{mv^2}{r}$, skąd $v = \sqrt{\frac{GM}{r}}$ oraz $T^2 = \frac{4\pi^2}{GM}r^3$. Całkowita energia mechaniczna satelity na orbicie kołowej wynosi $E = E_k + E_p = \frac{GMm}{2r} - \frac{GMm}{r} = -\frac{GMm}{2r}$.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/orbity-prawa-keplera-i-predkosci-kosmiczne
    linkLabel: 'Otwórz lekcję o orbitach i prawach Keplera'
```

## Zadania arkuszowe 1–6 (30 pkt, czas pracy: 90 minut)

### Zadanie 1 (0–4 pkt) – Wyznaczanie przyspieszenia ziemskiego za pomocą wahadła matematycznego

Podczas zajęć laboratoryjnych badano zależność okresu drgań wahadła matematycznego od jego długości $l$ (mierzonej od punktu zawieszenia do środka małej, gęstej kulki metalowej). Dla każdej długości mierzono stoperem czas $t_{20}$ dokładnie $20$ pełnych drgań o małej amplitudzie kątowej ($\theta_{\max} \approx 6^\circ$). Wyniki zebrano w tabeli:

| Numer pomiaru | Długość wahadła $l\ [\text{m}]$ | Czas 20 drgań $t_{20}\ [\text{s}]$ | Okres $T\ [\text{s}]$ | Kwadrat okresu $T^2\ [\text{s}^2]$ |
|---|---|---|---|---|
| 1 | $0{,}250$ | $20{,}1$ | $1{,}005$ | $1{,}01$ |
| 2 | $0{,}450$ | $26{,}9$ | $1{,}345$ | $1{,}81$ |
| 3 | $0{,}650$ | $32{,}4$ | ? | ? |
| 4 | $0{,}850$ | $37{,}0$ | $1{,}850$ | $3{,}42$ |
| 5 | $1{,}000$ | $40{,}1$ | $2{,}005$ | $4{,}02$ |

Po naniesieniu punktów pomiarowych w układzie współrzędnych $(l,\; T^2)$ dopasowano prostą przechodzącą przez początek układu współrzędnych $(0{,}00\ \text{m};\; 0{,}00\ \text{s}^2)$ i punkt $(1{,}00\ \text{m};\; 4{,}02\ \text{s}^2)$. Na podstawie prostych granicznych (o najmniejszym i największym dopuszczalnym nachyleniu) oszacowano niepewność współczynnika kierunkowego prostej jako $\Delta a = 0{,}06\ \text{s}^2/\text{m}$.

```reveal
title: 'Zadanie 1 (0–4 pkt) – Rozwiązanie krok po kroku i schemat punktowania'
solutionFigure:
  model: fizyka/pomiar-g
  alt: 'Kwadrat okresu w funkcji długości. Trzeci pomiar daje 2,62 s². Nachylenie prostej to 4,02 s²/m.'
prompt: |
  **1.1 (1 pkt).** Przekształć wzór na okres wahadła matematycznego $T = 2\pi\sqrt{\frac{l}{g}}$ do postaci liniowej $T^2 = a \cdot l$, zapisz sens fizyczny współczynnika kierunkowego $a$ oraz wyjaśnij, dlaczego w doświadczeniu mierzono czas $20$ pełnych drgań zamiast czasu jednego drgania.

  **1.2 (2 pkt).** Uzupełnij brakujące wartości $T_3$ i $T_3^2$ w tabeli dla pomiaru nr 3 ($l_3 = 0{,}650\ \text{m}$), a następnie wyznacz przyspieszenie ziemskie $g$ ze współczynnika kierunkowego prostej dopasowanej $a = 4{,}02\ \text{s}^2/\text{m}$ wraz z kontrolą jednostek SI.

  **1.3 (1 pkt).** Korzystając z niepewności nachylenia $\Delta a = 0{,}06\ \text{s}^2/\text{m}$ i związku niepewności względnych $\frac{\Delta g}{g} = \frac{\Delta a}{a}$, oblicz niepewność bezwzględną $\Delta g$, zapisz wynik końcowy $g \pm \Delta g$ z poprawnym zaokrągleniem oraz sprawdź, czy jest on zgodny z wartością tablicową $g_{\text{tab}} = 9{,}81\ \text{m/s}^2$.
hint: 'Podnieś wzór na okres wahadła obustronnie do kwadratu. Pamiętaj o konwencji zaokrąglania niepewności: gdy pierwsza cyfra znacząca niepewności to $1$, pozostawiamy dwie cyfry znaczące i do tego samego miejsca po przecinku zaokrąglamy wartość zmierzoną.'
parts:
  - label: '1.1 Linearyzacja wzoru i cel pomiaru 20 drgań'
    task: 'T^2(l) = a \cdot l'
    idea: 'Zależność $T(l)$ jest pierwiastkowa (krzywa), więc trudno dopasować do niej prostą. Podniesienie obu stron do kwadratu zamienia ją w proporcjonalność prostą $T^2 \propto l$, której nachylenie od razu wyznacza przyspieszenie $g$.'
    steps:
      - eq: 'T = 2\pi\sqrt{\frac{l}{g}}'
        op: 'Podnosimy obie strony równania do kwadratu'
        why: 'Obie strony są dodatnie ($T > 0$, $l > 0$, $g > 0$), więc operacja jest równoważna i usuwa pierwiastek.'
      - eq: 'T^2 = \frac{4\pi^2}{g} \cdot l'
        op: 'Porównujemy z równaniem prostej $T^2 = a \cdot l$'
        why: 'Współczynnik stojący przy zmiennej $l$ to szukany współczynnik kierunkowy prostej.'
    final: 'a = \frac{4\pi^2}{g}\ \left[\frac{\text{s}^2}{\text{m}}\right]'
  - label: '1.2 Uzupełnienie tabeli i wyznaczenie przyspieszenia g'
    task: 'T_3,\; T_3^2,\; g'
    idea: 'Okres drgań to iloraz czasu całkowitego i liczby pełnych drgań. Przyspieszenie $g$ wyznaczamy najpierw na literach z równania $a = \frac{4\pi^2}{g}$, kontrolujemy wymiar wyniku i dopiero wtedy wstawiamy wartość nachylenia $a$.'
    steps:
      - eq: 'T_3 = \frac{t_{20}}{20} = \frac{32{,}4\ \text{s}}{20} = 1{,}620\ \text{s}'
        op: 'Obliczamy kwadrat okresu $T_3^2$'
        why: 'Zachowujemy trzy cyfry znaczące, tak jak w pozostałych wierszach kolumny $T^2$.'
      - eq: 'T_3^2 = (1{,}620\ \text{s})^2 = 2{,}6244\ \text{s}^2 \approx 2{,}62\ \text{s}^2'
        op: 'Wyznaczamy $g$ ze wzoru $a = \frac{4\pi^2}{g}$'
        why: 'Mnożymy przez $g$ i dzielimy przez $a > 0$, aby odizolować szukaną wielkość.'
      - eq: 'g = \frac{4\pi^2}{a}'
        op: 'Kontrolujemy jednostki SI i podstawiamy $a = 4{,}02\ \text{s}^2/\text{m}$'
        why: 'Jednostka: $\frac{1}{\text{s}^2/\text{m}} = \frac{\text{m}}{\text{s}^2}$ – poprawna jednostka przyspieszenia. Stała $4\pi^2 \approx 39{,}4784$.'
      - eq: 'g = \frac{4\pi^2}{4{,}02\ \text{s}^2/\text{m}} \approx \frac{39{,}4784}{4{,}02}\ \frac{\text{m}}{\text{s}^2}'
        op: 'Wykonujemy dzielenie'
        why: 'W wyniku pośrednim zachowujemy cztery cyfry znaczące, aby nie wprowadzać błędu zaokrąglenia przed obliczeniem niepewności.'
    final: 'g \approx 9{,}8205\ \frac{\text{m}}{\text{s}^2} \approx 9{,}82\ \frac{\text{m}}{\text{s}^2}'
  - label: '1.3 Niepewność pomiarowa i ocena zgodności wyniku'
    task: 'g \pm \Delta g'
    idea: 'Ponieważ $g$ jest odwrotnie proporcjonalne do $a$ (a czynnik $4\pi^2$ jest dokładną stałą matematyczną), niepewność względna $g$ jest równa niepewności względnej $a$.'
    steps:
      - eq: '\frac{\Delta g}{g} = \frac{\Delta a}{a} = \frac{0{,}06\ \text{s}^2/\text{m}}{4{,}02\ \text{s}^2/\text{m}} \approx 0{,}01493 \approx 1{,}5\%'
        op: 'Mnożymy obie strony przez $g \approx 9{,}8205\ \text{m/s}^2$'
        why: 'Otrzymujemy niepewność bezwzględną $\Delta g$ w jednostkach $\text{m/s}^2$.'
      - eq: '\Delta g = 9{,}8205\ \frac{\text{m}}{\text{s}^2} \cdot 0{,}01493 \approx 0{,}1466\ \frac{\text{m}}{\text{s}^2}'
        op: 'Zaokrąglamy niepewność w górę do dwóch cyfr znaczących i dopasowujemy wynik $g$'
        why: 'Pierwsza cyfra znacząca niepewności to $1$, więc zostawiamy dwie cyfry znaczące: $\Delta g = 0{,}15\ \text{m/s}^2$ (dwa miejsca po przecinku), a zatem $g = 9{,}82\ \text{m/s}^2$.'
    final: 'g = (9{,}82 \pm 0{,}15)\ \frac{\text{m}}{\text{s}^2}'
result: 'Dla pomiaru nr 3: $T_3 = 1{,}620\ \text{s}$ (czyli $1{,}62\ \text{s}$) oraz $T_3^2 = 2{,}62\ \text{s}^2$. Pomiar $20$ pełnych drgań zmniejsza $20$-krotnie wpływ niepewności czasu reakcji osoby obsługującej stoper ($\Delta T = \frac{\Delta t_{20}}{20}$). Wyznaczone przyspieszenie ziemskie wynosi $g = (9{,}82 \pm 0{,}15)\ \text{m/s}^2$, czyli przedział niepewności to $[9{,}67;\; 9{,}97]\ \text{m/s}^2$. Wartość tablicowa $9{,}81\ \text{m/s}^2$ mieści się wewnątrz tego przedziału, więc wynik jest zgodny z wartością tablicową w granicach niepewności pomiarowej.'
answer: |
  **Schemat punktowania (0–4 pkt):**
  - **1 pkt (1.1)** – poprawne wyprowadzenie $T^2 = \frac{4\pi^2}{g}l$ ze wskazaniem $a = \frac{4\pi^2}{g}$ oraz poprawne uzasadnienie pomiaru $20$ okresów (zmniejszenie niepewności pojedynczego okresu $20$-krotnie).
  - **1 pkt (1.2a)** – poprawne obliczenie $T_3 = 1{,}620\ \text{s}$ (akceptowane $1{,}62\ \text{s}$) i $T_3^2 = 2{,}62\ \text{s}^2$.
  - **1 pkt (1.2b)** – wyznaczenie $g \approx 9{,}82\ \text{m/s}^2$ ze współczynnika kierunkowego prostej z zachowaniem poprawnych jednostek SI.
  - **1 pkt (1.3)** – poprawne obliczenie niepewności $\Delta g \approx 0{,}15\ \text{m/s}^2$, spójny zapis $g = (9{,}82 \pm 0{,}15)\ \text{m/s}^2$ (akceptowane także $(9{,}8 \pm 0{,}2)\ \text{m/s}^2$ przy zaokrągleniu do 1 cyfry znaczącej) oraz trafna ocena zgodności z $9{,}81\ \text{m/s}^2$.
```

### Zadanie 2 (0–5 pkt) – Zderzenie kul na krawędzi stołu i rzut poziomy

Po idealnie gładkim, poziomym blacie stołu o wysokości $H = 1{,}25\ \text{m}$ nad podłogą ślizga się (bez toczenia) mała stalowa kula A o masie $m_1 = 0{,}20\ \text{kg}$ z prędkością $v_1 = 6{,}0\ \text{m/s}$ skierowaną prostopadle do krawędzi stołu. Tuż przy samej krawędzi blatu kula A zderza się centralnie ze spoczywającą tam kulą B o masie $m_2 = 0{,}40\ \text{kg}$. W obliczeniach przyjmij $g = 9{,}81\ \text{m/s}^2$ oraz pomiń opór powietrza i tarcie o blat.

Rozważono dwa warianty doświadczenia:
- **Wariant I:** zderzenie kul A i B jest doskonale sprężyste.
- **Wariant II:** przed doświadczeniem kulę B oklejono cienką, pomijalnie lekką warstwą plasteliny, dzięki czemu po zderzeniu obie kule zlepiają się i spadają razem jako jedna bryła (zderzenie doskonale niesprężyste).

```reveal
prediction:
  question: 'Kule opuszczają stół poziomo w obu wariantach. Czego nie trzeba obliczać, aby porównać zasięgi?'
  choices:
    - label: 'Wspólnego czasu spadania'
      correct: true
      feedback: 'Z tej samej wysokości i z zerową początkową prędkością pionową oba loty trwają tyle samo. W ilorazie $x_1/x_2=(v_1t)/(v_2t)$ czas się skraca.'
    - label: 'Prędkości poziomych po zderzeniu'
      correct: false
      feedback: 'Pozioma prędkość decyduje o zasięgu. Rozpisz ruch pionowy oddzielnie i sprawdź, który czynnik pozostaje ten sam.'
title: 'Zadanie 2 (0–5 pkt) – Rozwiązanie krok po kroku i schemat punktowania'
solutionFigure:
  model: fizyka/zasiegi-po-zderzeniu
  alt: 'Dwa rzuty z tej samej wysokości. Zmieniaj prędkość drugiego rzutu i odczytuj zasięgi.'
prompt: |
  **2.1 (2 pkt).** W wariancie I wyprowadź i oblicz składowe prędkości $u_{1x}$ kuli A oraz $u_{2x}$ kuli B tuż po zderzeniu (oś $Ox$ skieruj zgodnie z początkowym ruchem kuli A). Określ kierunek ruchu kuli A po zderzeniu.

  **2.2 (2 pkt).** Oblicz czas lotu $t$ kuli B po opuszczeniu stołu w wariancie I, jej zasięg poziomy $Z_{\text{I}}$ mierzony od krawędzi stołu oraz wartość prędkości końcowej $v_k$ tuż przed uderzeniem o podłogę.

  **2.3 (1 pkt).** Dla wariantu II wyznacz stosunek zasięgów $\frac{Z_{\text{II}}}{Z_{\text{I}}}$ oraz oblicz ilość energii mechanicznej $\Delta E$ zamienionej w ciepło i odkształcenia podczas zderzenia niesprężystego.
hint: 'W wariancie I zapisz jednocześnie zasadę zachowania pędu i energii kinetycznej, a następnie wykorzystaj wzór na różnicę kwadratów $v_1^2 - u_{1x}^2 = (v_1 - u_{1x})(v_1 + u_{1x})$. W podpunkcie 2.3 zauważ, że czas spadania $t$ z wysokości $H$ jest identyczny w obu wariantach!'
parts:
  - label: '2.1 Prędkości obu kul po zderzeniu doskonale sprężystym'
    task: 'u_{1x},\; u_{2x}'
    idea: 'Podczas krótkotrwałego zderzenia siły zewnętrzne w kierunku poziomym nie działają (pęd poziomy jest zachowany), a w zderzeniu doskonale sprężystym zachowana jest również łączna energia kinetyczna.'
    steps:
      - eq: '\begin{gathered} m_1 v_1 = m_1 u_{1x} + m_2 u_{2x} \\ \frac{1}{2}m_1 v_1^2 = \frac{1}{2}m_1 u_{1x}^2 + \frac{1}{2}m_2 u_{2x}^2 \end{gathered}'
        op: 'Przenosimy wyrazy z masą $m_1$ na lewą stronę i mnożymy drugie równanie przez $2$'
        why: 'Porządkujemy równania tak, aby po obu stronach móc rozłożyć różnicę kwadratów i podzielić równania stronami.'
      - eq: '\begin{gathered} m_1(v_1 - u_{1x}) = m_2 u_{2x} \\ m_1(v_1 - u_{1x})(v_1 + u_{1x}) = m_2 u_{2x}^2 \end{gathered}'
        op: 'Dzielimy drugie równanie stronami przez pierwsze'
        why: 'Kula B rusza z miejsca ($u_{2x} \neq 0$, a zatem także $v_1 - u_{1x} \neq 0$), więc dzielenie przez niezerowy iloczyn $m_2 u_{2x}$ jest w pełni uprawnione.'
      - eq: 'v_1 + u_{1x} = u_{2x}'
        op: 'Podstawiamy $u_{2x} = v_1 + u_{1x}$ do równania zachowania pędu'
        why: 'Eliminujemy niewiadomą $u_{2x}$, otrzymując równanie liniowe z jedną niewiadomą $u_{1x}$.'
      - eq: 'm_1 v_1 = m_1 u_{1x} + m_2(v_1 + u_{1x})'
        op: 'Grupujemy wyrazy z $u_{1x}$ i dzielimy przez $(m_1 + m_2)$'
        why: 'Otrzymujemy ogólny wzór na prędkość kuli A po zderzeniu sprężystym ze spoczywającą kulą B.'
      - eq: 'u_{1x} = \frac{m_1 - m_2}{m_1 + m_2}\,v_1'
        op: 'Sprawdzamy jednostki i podstawiamy dane: $m_1 = 0{,}20\ \text{kg}$, $m_2 = 0{,}40\ \text{kg}$, $v_1 = 6{,}0\ \text{m/s}$'
        why: 'Iloraz mas jest bezwymiarowy, więc jednostką $u_{1x}$ jest $\text{m/s}$. Ponieważ $m_1 < m_2$, wynik wyjdzie ujemny.'
      - eq: '\begin{gathered} u_{1x} = \frac{0{,}20 - 0{,}40}{0{,}20 + 0{,}40} \cdot 6{,}0\ \frac{\text{m}}{\text{s}} \\ = -\frac{1}{3} \cdot 6{,}0\ \frac{\text{m}}{\text{s}} = -2{,}0\ \frac{\text{m}}{\text{s}} \end{gathered}'
        op: 'Obliczamy $u_{2x}$ ze związku $u_{2x} = v_1 + u_{1x}$'
        why: 'Dodajemy algebraicznie z zachowaniem znaku minus.'
      - eq: 'u_{2x} = 6{,}0\ \frac{\text{m}}{\text{s}} + (-2{,}0\ \frac{\text{m}}{\text{s}})'
        op: 'Wykonujemy odejmowanie'
        why: 'Kula B odlatuje z krawędzi stołu w stronę dodatniej półosi $Ox$.'
    final: 'u_{1x} = -2{,}0\ \frac{\text{m}}{\text{s}},\qquad u_{2x} = +4{,}0\ \frac{\text{m}}{\text{s}}'
  - label: '2.2 Czas lotu, zasięg poziomy i prędkość końcowa kuli B'
    task: 't,\; Z_{\text{I}},\; v_k'
    idea: 'Po opuszczeniu stołu kula B wykonuje rzut poziomy: w pionie spada swobodnie z wysokości $H$, a w poziomie porusza się ruchem jednostajnym z prędkością $u_2 = 4{,}0\ \text{m/s}$.'
    steps:
      - eq: 'H = \frac{1}{2}gt^2 \implies t = \sqrt{\frac{2H}{g}}'
        op: 'Sprawdzamy jednostki i podstawiamy $H = 1{,}25\ \text{m}$, $g = 9{,}81\ \text{m/s}^2$'
        why: 'Jednostka: $\sqrt{\frac{\text{m}}{\text{m/s}^2}} = \sqrt{\text{s}^2} = \text{s}$.'
      - eq: 't = \sqrt{\frac{2 \cdot 1{,}25\ \text{m}}{9{,}81\ \text{m/s}^2}} = \sqrt{0{,}25484}\ \text{s} \approx 0{,}5048\ \text{s}'
        op: 'Obliczamy zasięg poziomy $Z_{\text{I}} = u_2 \cdot t$'
        why: 'W trakcie spadania brak sił poziomych (pomijamy opór powietrza), więc $v_x = u_2 = \text{const}$.'
      - eq: 'Z_{\text{I}} = 4{,}0\ \frac{\text{m}}{\text{s}} \cdot 0{,}5048\ \text{s} \approx 2{,}019\ \text{m} \approx 2{,}0\ \text{m}'
        op: 'Wyznaczamy wartość prędkości końcowej $v_k$ z zasady zachowania energii mechanicznej'
        why: 'Na poziomie podłogi energia potencjalna zamienia się w przyrost energii kinetycznej: $\frac{1}{2}m_2 v_k^2 = \frac{1}{2}m_2 u_2^2 + m_2 g H$ (masa $m_2$ się skraca).'
      - eq: 'v_k = \sqrt{u_2^2 + 2gH}'
        op: 'Podstawiamy dane liczbowe'
        why: 'Jednostka: $\sqrt{\text{m}^2/\text{s}^2 + (\text{m/s}^2)\cdot\text{m}} = \text{m/s}$.'
      - eq: '\begin{gathered} v_k = \sqrt{(4{,}0\ \text{m/s})^2 + 2 \cdot 9{,}81\ \text{m/s}^2 \cdot 1{,}25\ \text{m}} \\ = \sqrt{16{,}0 + 24{,}525}\ \frac{\text{m}}{\text{s}} = \sqrt{40{,}525}\ \frac{\text{m}}{\text{s}} \end{gathered}'
        op: 'Obliczamy pierwiastek i zaokrąglamy do dwóch cyfr znaczących'
        why: 'Dane w zadaniu ($m_1, m_2, v_1$) podano z dokładnością do dwóch cyfr znaczących.'
    final: 't \approx 0{,}50\ \text{s},\qquad Z_{\text{I}} \approx 2{,}0\ \text{m},\qquad v_k \approx 6{,}4\ \frac{\text{m}}{\text{s}}'
  - label: '2.3 Wariant II: stosunek zasięgów i strata energii mechanicznej'
    task: '\frac{Z_{\text{II}}}{Z_{\text{I}}},\; \Delta E'
    idea: 'W zderzeniu doskonale niesprężystym zachowany jest wyłącznie pęd. Czas lotu z tej samej wysokości $H$ nie zmienia się, więc stosunek zasięgów jest równy stosunkowi prędkości poziomych przy krawędzi.'
    steps:
      - eq: 'm_1 v_1 = (m_1 + m_2) u_{\text{II}}'
        op: 'Wyznaczamy wspólną prędkość $u_{\text{II}}$ zlepionych kul'
        why: 'Dzielimy obie strony przez całkowitą masę $m_1 + m_2$.'
      - eq: '\begin{gathered} u_{\text{II}} = \frac{m_1}{m_1 + m_2}\,v_1 \\ = \frac{0{,}20\ \text{kg}}{0{,}60\ \text{kg}} \cdot 6{,}0\ \frac{\text{m}}{\text{s}} = 2{,}0\ \frac{\text{m}}{\text{s}} \end{gathered}'
        op: 'Obliczamy stosunek zasięgów $\frac{Z_{\text{II}}}{Z_{\text{I}}}$'
        why: 'Ponieważ $Z = v_x \cdot t$ i czas lotu $t = \sqrt{\frac{2H}{g}}$ jest taki sam w obu wariantach, czynnik $t$ skraca się.'
      - eq: '\frac{Z_{\text{II}}}{Z_{\text{I}}} = \frac{u_{\text{II}} \cdot t}{u_2 \cdot t} = \frac{2{,}0\ \text{m/s}}{4{,}0\ \text{m/s}} = \frac{1}{2} = 0{,}50'
        op: 'Obliczamy ilość energii mechanicznej zamienionej w ciepło $\Delta E = E_{k,\text{przed}} - E_{k,\text{po}}$'
        why: 'W zderzeniu niesprężystym część energii kinetycznej rozprasza się jako ciepło i energia odkształceń plasteliny.'
      - eq: '\begin{gathered} \Delta E = \frac{1}{2}m_1 v_1^2 - \frac{1}{2}(m_1 + m_2)u_{\text{II}}^2 \\ = \frac{1}{2} \cdot 0{,}20 \cdot (6{,}0)^2\ \text{J} - \frac{1}{2} \cdot 0{,}60 \cdot (2{,}0)^2\ \text{J} \end{gathered}'
        op: 'Obliczamy oba składniki i odejmujemy'
        why: 'Przed zderzeniem układ miał $3{,}60\ \text{J}$, a po zlepieniu zostało $1{,}20\ \text{J}$ energii kinetycznej.'
      - eq: '\Delta E = 3{,}60\ \text{J} - 1{,}20\ \text{J}'
        op: 'Wykonujemy odejmowanie i zestawiamy oba wyznaczone wyniki'
        why: 'Dokładnie dwie trzecie początkowej energii kinetycznej zamieniło się w energię wewnętrzną.'
    final: '\frac{Z_{\text{II}}}{Z_{\text{I}}} = 0{,}50,\qquad \Delta E = 2{,}4\ \text{J}'
result: 'W wariancie I po zderzeniu lżejsza kula A odbija się i cofa po blacie w stronę przeciwną do ruchu początkowego z prędkością $2{,}0\ \text{m/s}$ ($u_{1x} = -2{,}0\ \text{m/s}$), natomiast kula B opuszcza stół z prędkością $u_{2x} = +4{,}0\ \text{m/s}$. Czas lotu wynosi $t \approx 0{,}50\ \text{s}$, zasięg $Z_{\text{I}} \approx 2{,}0\ \text{m}$, a prędkość końcowa $v_k \approx 6{,}4\ \text{m/s}$. W wariancie II zlepione kule dolatują dokładnie o połowę bliżej ($\frac{Z_{\text{II}}}{Z_{\text{I}}} = 0{,}50$), a podczas zderzenia rozprasza się $\Delta E = 2{,}4\ \text{J}$ energii.'
answer: |
  **Schemat punktowania (0–5 pkt):**
  - **1 pkt (2.1a)** – poprawne zapisanie układu równań zachowania pędu i energii kinetycznej w zderzeniu sprężystym.
  - **1 pkt (2.1b)** – poprawne wyznaczenie $u_{1x} = -2{,}0\ \text{m/s}$ (z wyraźnym wskazaniem cofnięcia się kuli A) oraz $u_{2x} = +4{,}0\ \text{m/s}$.
  - **1 pkt (2.2a)** – poprawne obliczenie czasu lotu $t \approx 0{,}50\ \text{s}$ i zasięgu $Z_{\text{I}} \approx 2{,}0\ \text{m}$.
  - **1 pkt (2.2b)** – poprawne obliczenie wartości prędkości końcowej $v_k \approx 6{,}4\ \text{m/s}$.
  - **1 pkt (2.3)** – poprawne wyznaczenie stosunku zasięgów $0{,}50$ (lub $\frac{1}{2}$) oraz straty energii $\Delta E = 2{,}4\ \text{J}$.
```

### Zadanie 3 (0–5 pkt) – Walec na osi połączony nicią z klockiem na równi pochyłej

Na szczycie równi pochyłej o kącie nachylenia $\alpha = 30^\circ$ zamocowano jednorodny walec o masie $M = 4{,}0\ \text{kg}$ i promieniu $R = 0{,}20\ \text{m}$, który może obracać się bez oporów wokół stałej poziomej osi przechodzącej przez jego środek symetrii (moment bezwładności walca wynosi $I = \frac{1}{2}MR^2$). Na walec nawinięto nieważką, nierozciągliwą nić, której prosty odcinek biegnie równolegle do powierzchni równi i jest przywiązany do klocka o masie $m = 2{,}0\ \text{kg}$. Współczynnik tarcia statycznego klocka o równię wynosi $\mu_s = 0{,}20$, a współczynnik tarcia kinetycznego $\mu_k = 0{,}15$. Układ puszczono swobodnie ze spoczynku. Przyjmij $g = 9{,}81\ \text{m/s}^2$, $\sin 30^\circ = 0{,}500$ oraz $\cos 30^\circ \approx 0{,}866$.

```reveal
title: 'Zadanie 3 (0–5 pkt) – Rozwiązanie krok po kroku i schemat punktowania'
solutionFigure:
  model: fizyka/walec-i-klocek
  alt: 'Na klocek działają ciężar, reakcja równi, naciąg i tarcie. Nić jest styczna do walca.'
prompt: |
  **3.1 (2 pkt).** Sprawdź, że klocek pokona tarcie statyczne i zsunie się w dół równi. Następnie zapisz równania II zasady dynamiki dla klocka i walca oraz wyprowadź ogólne wzory na przyspieszenie liniowe $a$ klocka i siłę naciągu nici $F_{\text{n}}$.

  **3.2 (2 pkt).** Oblicz wartość przyspieszenia liniowego $a$ klocka, przyspieszenia kątowego $\varepsilon$ walca oraz siły naciągu nici $F_{\text{n}}$.

  **3.3 (1 pkt).** Oblicz energię kinetyczną ruchu obrotowego walca $E_{k,\text{obr}}$ w chwili, gdy klocek zsunął się ze spoczynku na drodze $s = 1{,}5\ \text{m}$, oraz podaj stosunek energii kinetycznej walca do energii kinetycznej klocka $\frac{E_{k,\text{obr}}}{E_{k,\text{klocka}}}$.
hint: 'Z równania obrotu walca $\frac{1}{2}MR^2 \cdot \frac{a}{R} = F_{\text{n}} R$ promień $R$ skraca się całkowicie i dostajesz prosty związek $F_{\text{n}} = \frac{1}{2}Ma$. Zwróć uwagę na kontrolę warunku ruszenia $mg\sin\alpha > \mu_s mg\cos\alpha$!'
parts:
  - label: '3.1 Warunek ruszenia i wyprowadzenie wzorów ogólnych'
    task: 'a,\; F_{\text{n}}'
    idea: 'Najpierw sprawdzamy nierówność dla tarcia statycznego ($\tan\alpha > \mu_s$). Następnie sprzęgamy równanie ruchu postępowego klocka i równanie ruchu obrotowego walca poprzez więź geometryczną $a = \varepsilon R$ (nić nie ślizga się po walcu).'
    steps:
      - eq: '\tan 30^\circ \approx 0{,}577 > \mu_s = 0{,}20'
        op: 'Zapisujemy równania II zasady dynamiki dla klocka (oś w dół równi) i walca'
        why: 'W spoczynku ($\varepsilon = 0$, brak oporów na osi walca) naciąg nici wynosi zero ($F_{\text{n}} = 0$). Ponieważ składowa ciężaru $mg\sin\alpha \approx 9{,}81\ \text{N}$ przewyższa maksymalne tarcie statyczne $\mu_s mg\cos\alpha \approx 3{,}40\ \text{N}$, klocek rusza w dół równi i działa na niego tarcie kinetyczne $T_k = \mu_k N = \mu_k mg\cos\alpha$.'
      - eq: '\begin{gathered} m a = mg\sin\alpha - \mu_k mg\cos\alpha - F_{\text{n}} \\ I\varepsilon = F_{\text{n}} R \end{gathered}'
        op: 'Podstawiamy do drugiego równania $I = \frac{1}{2}MR^2$ oraz warunek braku poślizgu $\varepsilon = \frac{a}{R}$'
        why: 'Nić jest nierozciągliwa i odwija się z obwodu walca o promieniu $R$, więc przyspieszenie styczne obwodu walca jest równe przyspieszeniu klocka.'
      - eq: '\frac{1}{2}MR^2 \cdot \frac{a}{R} = F_{\text{n}} R'
        op: 'Dzielimy obie strony przez $R > 0$'
        why: 'Promień walca skraca się całkowicie, dając czysty związek między naciągiem nici a przyspieszeniem.'
      - eq: 'F_{\text{n}} = \frac{1}{2}Ma'
        op: 'Wstawiamy $F_{\text{n}} = \frac{1}{2}Ma$ do równania klocka'
        why: 'Otrzymujemy równanie z jedną niewiadomą $a$.'
      - eq: 'm a = mg(\sin\alpha - \mu_k\cos\alpha) - \frac{1}{2}Ma'
        op: 'Przenosimy wyraz $\frac{1}{2}Ma$ na lewą stronę i dzielimy przez $\left(m + \frac{M}{2}\right)$'
        why: 'Wielkość $\frac{M}{2}$ pełni rolę „efektywnej masy bezwładnej” rozkręcanego walca.'
    final: 'a = \frac{mg(\sin\alpha - \mu_k\cos\alpha)}{m + \frac{M}{2}},\qquad F_{\text{n}} = \frac{1}{2}Ma'
  - label: '3.2 Obliczenie przyspieszeń a, ε oraz naciągu nici'
    task: 'a,\; \varepsilon,\; F_{\text{n}}'
    idea: 'Kontrolujemy wymiar wyprowadzonych wzorów i wstawiamy wartości liczbowe. Pamiętamy o zachowaniu dodatkowych cyfr w wynikach pośrednich.'
    steps:
      - eq: '\begin{gathered} a = \frac{2{,}0\ \text{kg} \cdot 9{,}81\ \text{m/s}^2 \cdot (0{,}500 - 0{,}15 \cdot 0{,}866)}{2{,}0\ \text{kg} + \frac{4{,}0\ \text{kg}}{2}} \end{gathered}'
        op: 'Obliczamy wartość wyrażenia w nawiasie i mianowniku'
        why: 'Jednostka: $\frac{\text{kg}\cdot\text{m/s}^2}{\text{kg}} = \text{m/s}^2$ (poprawna). Iloczyn $0{,}15 \cdot 0{,}866 \approx 0{,}1299$, więc nawias wynosi $0{,}3701$.'
      - eq: '\begin{gathered} a = \frac{19{,}62 \cdot 0{,}3701}{4{,}0}\ \frac{\text{m}}{\text{s}^2} \\ = \frac{7{,}261}{4{,}0}\ \frac{\text{m}}{\text{s}^2} \approx 1{,}815\ \frac{\text{m}}{\text{s}^2} \end{gathered}'
        op: 'Obliczamy przyspieszenie kątowe walca ze związku $\varepsilon = \frac{a}{R}$'
        why: 'Jednostka: $\frac{\text{m/s}^2}{\text{m}} = \text{s}^{-2} = \text{rad/s}^2$.'
      - eq: '\varepsilon = \frac{1{,}815\ \text{m/s}^2}{0{,}20\ \text{m}} \approx 9{,}08\ \frac{\text{rad}}{\text{s}^2}'
        op: 'Obliczamy siłę naciągu nici ze wzoru $F_{\text{n}} = \frac{1}{2}Ma$'
        why: 'Jednostka: $\text{kg}\cdot\text{m/s}^2 = \text{N}$.'
      - eq: 'F_{\text{n}} = \frac{1}{2} \cdot 4{,}0\ \text{kg} \cdot 1{,}815\ \frac{\text{m}}{\text{s}^2} \approx 3{,}63\ \text{N}'
        op: 'Zaokrąglamy wyniki końcowe do dwóch cyfr znaczących'
        why: 'Dane $M, m, R, \mu_k$ podano z dokładnością do dwóch cyfr znaczących.'
    final: 'a \approx 1{,}8\ \frac{\text{m}}{\text{s}^2},\qquad \varepsilon \approx 9{,}1\ \frac{\text{rad}}{\text{s}^2},\qquad F_{\text{n}} \approx 3{,}6\ \text{N}'
  - label: '3.3 Energia kinetyczna obrotu walca i podział energii'
    task: 'E_{k,\text{obr}},\; \frac{E_{k,\text{obr}}}{E_{k,\text{klocka}}}'
    idea: 'Kwadrat prędkości po przebyciu drogi $s$ ze spoczynku wynosi $v^2 = 2as$. Wyrażamy energię obrotową walca bezpośrednio przez prędkość liniową nici $v = \omega R$.'
    steps:
      - eq: 'E_{k,\text{obr}} = \frac{1}{2}I\omega^2 = \frac{1}{2}\left(\frac{1}{2}MR^2\right)\left(\frac{v}{R}\right)^2 = \frac{1}{4}Mv^2'
        op: 'Podstawiamy $v^2 = 2as$ (ruch jednostajnie przyspieszony ze spoczynku)'
        why: 'Promień $R$ ponownie się skraca, a użycie $v^2 = 2as$ omija konieczność liczenia czasu ruchu.'
      - eq: '\begin{gathered} E_{k,\text{obr}} = \frac{1}{4}M \cdot 2as = \frac{1}{2}Mas \\ = \frac{1}{2} \cdot 4{,}0\ \text{kg} \cdot 1{,}815\ \frac{\text{m}}{\text{s}^2} \cdot 1{,}5\ \text{m} \end{gathered}'
        op: 'Wykonujemy mnożenie'
        why: 'Jednostka: $\text{kg}\cdot(\text{m/s}^2)\cdot\text{m} = \text{N}\cdot\text{m} = \text{J}$.'
      - eq: 'E_{k,\text{obr}} \approx 5{,}446\ \text{J} \approx 5{,}4\ \text{J}'
        op: 'Wyznaczamy stosunek energii kinetycznej walca do energii kinetycznej klocka'
        why: 'Dla klocka $E_{k,\text{klocka}} = \frac{1}{2}mv^2$, więc czynnik $v^2$ skraca się całkowicie.'
      - eq: '\frac{E_{k,\text{obr}}}{E_{k,\text{klocka}}} = \frac{\frac{1}{4}Mv^2}{\frac{1}{2}mv^2} = \frac{M}{2m} = \frac{4{,}0\ \text{kg}}{2 \cdot 2{,}0\ \text{kg}}'
        op: 'Skracamy ułamek'
        why: 'Dla danych mas $M = 2m$ energia kinetyczna dzieli się dokładnie po połowie.'
    final: 'E_{k,\text{obr}} \approx 5{,}4\ \text{J},\qquad \frac{E_{k,\text{obr}}}{E_{k,\text{klocka}}} = 1'
result: 'Klocek zsuwa się w dół równi z przyspieszeniem $a \approx 1{,}8\ \text{m/s}^2$, walec rozkręca się z przyspieszeniem kątowym $\varepsilon \approx 9{,}1\ \text{rad/s}^2$, a naciąg nici wynosi $F_{\text{n}} \approx 3{,}6\ \text{N}$. Po zsunięciu się klocka o $1{,}5\ \text{m}$ energia kinetyczna obrotu walca wynosi $E_{k,\text{obr}} \approx 5{,}4\ \text{J}$ i jest dokładnie równa energii kinetycznej klocka ($\frac{E_{k,\text{obr}}}{E_{k,\text{klocka}}} = 1$).'
answer: |
  **Schemat punktowania (0–5 pkt):**
  - **1 pkt (3.1a)** – weryfikacja warunku ruszenia ($\tan\alpha > \mu_s$) i poprawne zapisanie układu równań dynamiki dla klocka i walca ze związkiem $a = \varepsilon R$.
  - **1 pkt (3.1b)** – poprawne wyprowadzenie ogólnych wzorów na $a$ i $F_{\text{n}}$.
  - **1 pkt (3.2a)** – poprawne obliczenie przyspieszenia liniowego $a \approx 1{,}8\ \text{m/s}^2$ (akceptowane $1{,}82\ \text{m/s}^2$).
  - **1 pkt (3.2b)** – poprawne obliczenie $\varepsilon \approx 9{,}1\ \text{rad/s}^2$ i $F_{\text{n}} \approx 3{,}6\ \text{N}$.
  - **1 pkt (3.3)** – poprawne obliczenie $E_{k,\text{obr}} \approx 5{,}4\ \text{J}$ (akceptowane $5{,}45\ \text{J}$ lub $5{,}5\ \text{J}$) oraz wykazanie, że stosunek energii wynosi $1$.
```

### Zadanie 4 (0–5 pkt) – Zmiana wysokości orbity kołowej satelity

Satelita meteorologiczny o masie $m = 500\ \text{kg}$ krąży wokół Ziemi po orbicie kołowej na wysokości $h_1 = R_Z$ nad powierzchnią planety (promień pierwszej orbity mierzony od środka Ziemi wynosi $r_1 = 2R_Z$). Podczas manewru orbitalnego silniki korekcyjne przenoszą satelitę na wyższą orbitę kołową o promieniu $r_2 = 4R_Z$ (wysokość $h_2 = 3R_Z$). Pomiń ubytek masy paliwa oraz opór szczątkowej atmosfery. Przyjmij: masę Ziemi $M_Z = 5{,}97 \cdot 10^{24}\ \text{kg}$, promień Ziemi $R_Z = 6{,}37 \cdot 10^6\ \text{m}$ oraz stałą grawitacji $G = 6{,}67 \cdot 10^{-11}\ \text{N}\cdot\text{m}^2/\text{kg}^2$.

```reveal
title: 'Zadanie 4 (0–5 pkt) – Rozwiązanie krok po kroku i schemat punktowania'
solutionFigure:
  model: fizyka/dwie-orbity
  alt: 'Dwa promienie orbity mierzone od środka Ziemi. Na dalszej orbicie satelita jest wolniejszy.'
prompt: |
  **4.1 (2 pkt).** Wyprowadź wzory na prędkość orbitalną $v(r)$ i okres obiegu $T(r)$ satelity na orbicie kołowej o promieniu $r$, a następnie oblicz dokładne stosunki $\frac{v_2}{v_1}$ oraz $\frac{T_2}{T_1}$ po przejściu na wyższą orbitę.

  **4.2 (1 pkt).** Oblicz wartość prędkości orbitalnej $v_1$ na pierwszej orbicie (wyraź ją w $\text{km/s}$) oraz okres obiegu $T_1$ (wyraź go w godzinach).

  **4.3 (2 pkt).** Wyprowadź wzór na całkowitą energię mechaniczną satelity $E(r)$ na orbicie kołowej i oblicz minimalną pracę $W_{\text{siln}}$, jaką muszą wykonać silniki, aby przenieść satelitę z orbity o promieniu $r_1 = 2R_Z$ na orbitę o promieniu $r_2 = 4R_Z$ (wynik podaj w $\text{GJ}$). Wyjaśnij krótko, dlaczego silniki wykonują pracę dodatnią, mimo że prędkość satelity na wyższej orbicie maleje.
hint: 'W podpunkcie 4.1 wyznacz stosunki z proporcji na symbolach, zanim podstawisz jakiekolwiek stałe! W podpunkcie 4.3 pamiętaj o znaku minus w energii potencjalnej grawitacji $E_p(r) = -\frac{GM_Z m}{r}$.'
parts:
  - label: '4.1 Prędkość orbitalna, okres i ich stosunki'
    task: '\frac{v_2}{v_1},\; \frac{T_2}{T_1}'
    idea: 'Na orbicie kołowej jedyną siłą działającą na satelitę jest centralna siła grawitacji, która pełni rolę siły dośrodkowej. Z tej równości wyznaczamy $v(r)$ i $T(r)$, a potem tworzymy ilorazy, w których stałe $G$ i $M_Z$ się skracają.'
    steps:
      - eq: '\frac{GM_Z m}{r^2} = \frac{mv^2}{r}'
        op: 'Dzielimy obie strony przez $m > 0$, mnożymy przez $r > 0$ i pierwiastkujemy'
        why: 'Prędkość na orbicie kołowej nie zależy od masy satelity i maleje jak $\frac{1}{\sqrt{r}}$.'
      - eq: 'v(r) = \sqrt{\frac{GM_Z}{r}}'
        op: 'Wyznaczamy okres obiegu z definicji ruchu jednostajnego po okręgu $T = \frac{2\pi r}{v}$'
        why: 'Wstawiamy otrzymany wzór na $v(r)$ i włączamy $r$ pod pierwiastek jako $r^2$.'
      - eq: 'T(r) = \frac{2\pi r}{\sqrt{GM_Z / r}} = 2\pi\sqrt{\frac{r^3}{GM_Z}}'
        op: 'Obliczamy stosunek prędkości $\frac{v_2}{v_1}$ dla $r_1 = 2R_Z$ i $r_2 = 4R_Z$'
        why: 'Czynnik $\sqrt{GM_Z}$ skraca się całkowicie.'
      - eq: '\frac{v_2}{v_1} = \sqrt{\frac{r_1}{r_2}} = \sqrt{\frac{2R_Z}{4R_Z}} = \frac{\sqrt{2}}{2} \approx 0{,}707'
        op: 'Obliczamy stosunek okresów $\frac{T_2}{T_1}$ (III prawo Keplera)'
        why: 'Czynnik $\frac{2\pi}{\sqrt{GM_Z}}$ skraca się, zostaje stosunek promieni w potędze $\frac{3}{2}$.'
      - eq: '\frac{T_2}{T_1} = \sqrt{\left(\frac{r_2}{r_1}\right)^3} = \sqrt{2^3} = 2\sqrt{2}'
        op: 'Obliczamy przybliżenie dziesiętne $2\sqrt{2}$ i zestawiamy oba stosunki'
        why: 'Dwukrotne zwiększenie promienia orbity wydłuża okres prawie trzykrotnie.'
    final: '\frac{v_2}{v_1} = \frac{\sqrt{2}}{2} \approx 0{,}707,\qquad \frac{T_2}{T_1} = 2\sqrt{2} \approx 2{,}83'
  - label: '4.2 Prędkość v₁ i okres T₁ na pierwszej orbicie'
    task: 'v_1,\; T_1'
    idea: 'Obliczamy najpierw iloczyn $GM_Z$ i promień $r_1 = 2R_Z$ w metrach, kontrolujemy jednostki SI i przeliczamy wynik końcowy na $\text{km/s}$ oraz godziny.'
    steps:
      - eq: '\begin{gathered} GM_Z = 6{,}67 \cdot 10^{-11}\ \frac{\text{N}\cdot\text{m}^2}{\text{kg}^2} \cdot 5{,}97 \cdot 10^{24}\ \text{kg} \\ = 3{,}982 \cdot 10^{14}\ \frac{\text{m}^3}{\text{s}^2} \end{gathered}'
        op: 'Podstawiamy $GM_Z$ oraz $r_1 = 2 \cdot 6{,}37 \cdot 10^6\ \text{m} = 1{,}274 \cdot 10^7\ \text{m}$ do wzoru na $v_1$'
        why: 'Jednostka: $\sqrt{\frac{\text{m}^3/\text{s}^2}{\text{m}}} = \sqrt{\frac{\text{m}^2}{\text{s}^2}} = \frac{\text{m}}{\text{s}}$.'
      - eq: '\begin{gathered} v_1 = \sqrt{\frac{3{,}982 \cdot 10^{14}\ \text{m}^3/\text{s}^2}{1{,}274 \cdot 10^7\ \text{m}}} \\ = \sqrt{3{,}126 \cdot 10^7}\ \frac{\text{m}}{\text{s}} \approx 5590{,}7\ \frac{\text{m}}{\text{s}} \end{gathered}'
        op: 'Wyznaczamy okres $T_1 = \frac{2\pi r_1}{v_1}$'
        why: 'Wstawiamy wartość niezaokrągloną $v_1 \approx 5590{,}7\ \text{m/s}$, aby uniknąć kumulacji błędu.'
      - eq: 'T_1 = \frac{2\pi \cdot 1{,}274 \cdot 10^7\ \text{m}}{5590{,}7\ \text{m/s}} \approx 14\,318\ \text{s}'
        op: 'Przeliczamy $v_1$ na $\text{km/s}$ oraz $T_1$ na godziny (dzieląc przez $3600\ \text{s/h}$)'
        why: 'Dane tablicowe mają trzy cyfry znaczące, więc wyniki podajemy z trzema cyframi znaczącymi.'
    final: 'v_1 \approx 5{,}59\ \frac{\text{km}}{\text{s}},\qquad T_1 \approx 3{,}98\ \text{h}'
  - label: '4.3 Energia całkowita na orbicie i praca silników'
    task: 'E(r),\; W_{\text{siln}}'
    idea: 'Z twierdzenia o pracy i energii minimalna praca silników jest równa przyrostowi całkowitej energii mechanicznej satelity: $W_{\text{siln}} = E(r_2) - E(r_1)$.'
    steps:
      - eq: 'E(r) = E_k(r) + E_p(r) = \frac{1}{2}mv^2 - \frac{GM_Z m}{r}'
        op: 'Podstawiamy $v^2 = \frac{GM_Z}{r}$ do energii kinetycznej'
        why: 'Wyrażamy oba składniki przez wspólny ułamek $\frac{GM_Z m}{r}$.'
      - eq: 'E(r) = \frac{GM_Z m}{2r} - \frac{GM_Z m}{r} = -\frac{GM_Z m}{2r}'
        op: 'Zapisujemy pracę silników jako różnicę $W_{\text{siln}} = E(r_2) - E(r_1)$'
        why: 'Uważamy na podwójny znak minus przy odejmowaniu ujemnej energii $E(r_1)$.'
      - eq: '\begin{gathered} W_{\text{siln}} = -\frac{GM_Z m}{2r_2} - \left(-\frac{GM_Z m}{2r_1}\right) \\ = \frac{GM_Z m}{2}\left(\frac{1}{r_1} - \frac{1}{r_2}\right) \end{gathered}'
        op: 'Podstawiamy $r_1 = 2R_Z$ oraz $r_2 = 4R_Z$'
        why: 'Różnica $\frac{1}{2R_Z} - \frac{1}{4R_Z} = \frac{1}{4R_Z}$ upraszcza wzór do jednej zwartej postaci.'
      - eq: 'W_{\text{siln}} = \frac{GM_Z m}{8R_Z}'
        op: 'Kontrolujemy jednostki SI i wstawiamy wartości liczbowe'
        why: 'Jednostka: $\frac{(\text{m}^3/\text{s}^2)\cdot\text{kg}}{\text{m}} = \frac{\text{kg}\cdot\text{m}^2}{\text{s}^2} = \text{J}$.'
      - eq: '\begin{gathered} W_{\text{siln}} = \frac{3{,}982 \cdot 10^{14}\ \text{m}^3/\text{s}^2 \cdot 500\ \text{kg}}{8 \cdot 6{,}37 \cdot 10^6\ \text{m}} \\ \approx 3{,}907 \cdot 10^9\ \text{J} \end{gathered}'
        op: 'Zapisujemy wynik w gigadżulach ($1\ \text{GJ} = 10^9\ \text{J}$)'
        why: 'Zachowujemy trzy cyfry znaczące.'
    final: 'E(r) = -\frac{GM_Z m}{2r},\qquad W_{\text{siln}} \approx 3{,}91\ \text{GJ}'
result: 'Na wyższej orbicie prędkość satelity stanowi $\frac{\sqrt{2}}{2} \approx 0{,}707$ prędkości początkowej, a okres obiegu rośnie $2\sqrt{2} \approx 2{,}83$-krotnie. Na pierwszej orbicie $v_1 \approx 5{,}59\ \text{km/s}$ i $T_1 \approx 3{,}98\ \text{h}$. Minimalna praca silników wynosi $W_{\text{siln}} \approx 3{,}91\ \text{GJ}$. Praca ta jest dodatnia, ponieważ podczas oddalania od Ziemi przyrost energii potencjalnej ($\Delta E_p = +\frac{GM_Z m}{4R_Z}$) jest dokładnie dwukrotnie większy co do wartości bezwzględnej niż spadek energii kinetycznej ($\Delta E_k = -\frac{GM_Z m}{8R_Z}$), więc całkowita energia mechaniczna satelity rośnie.'
answer: |
  **Schemat punktowania (0–5 pkt):**
  - **1 pkt (4.1a)** – poprawne wyprowadzenie wzorów na $v(r)$ i $T(r)$ z równości siły grawitacji i siły dośrodkowej.
  - **1 pkt (4.1b)** – poprawne obliczenie obu stosunków: $\frac{v_2}{v_1} = \frac{\sqrt{2}}{2} \approx 0{,}707$ i $\frac{T_2}{T_1} = 2\sqrt{2} \approx 2{,}83$.
  - **1 pkt (4.2)** – poprawne obliczenie $v_1 \approx 5{,}59\ \text{km/s}$ i $T_1 \approx 3{,}98\ \text{h}$.
  - **1 pkt (4.3a)** – poprawne wyprowadzenie $E(r) = -\frac{GM_Z m}{2r}$ i obliczenie $W_{\text{siln}} \approx 3{,}91\ \text{GJ}$.
  - **1 pkt (4.3b)** – poprawne fizyczne wyjaśnienie dodatniej pracy silników (wzrost $E_p$ przewyższa dwukrotnie spadek $E_k$).
```

### Zadanie 5 (0–5 pkt) – Drgania harmoniczne ciężarka na sprężynie

Ciężarek o masie $m = 0{,}40\ \text{kg}$ zawieszony na lekkiej pionowej sprężynie wykonuje nietłumione drgania harmoniczne wokół położenia równowagi ($x = 0$). Cyfrowy czujnik odległości zarejestrował sinusoidalny wykres położenia $x(t)$, z którego odczytano pięć kolejnych punktów charakterystycznych w ciągu jednego pełnego okresu:

| Chwila czasu $t\ [\text{s}]$ | $0{,}00$ | $0{,}20$ | $0{,}40$ | $0{,}60$ | $0{,}80$ |
|---|---|---|---|---|---|
| Wychylenie $x\ [\text{cm}]$ | $+6{,}0$ (maksimum) | $0{,}0$ (ruch w dół) | $-6{,}0$ (minimum) | $0{,}0$ (ruch w górę) | $+6{,}0$ (maksimum) |

```reveal
title: 'Zadanie 5 (0–5 pkt) – Rozwiązanie krok po kroku i schemat punktowania'
solutionFigure:
  model: fizyka/okres-sprezyny
  alt: 'Wykres wychylenia od czasu, amplituda 6 cm, okres 0,80 s. Po 0,10 s wychylenie jest dodatnie i maleje.'
prompt: |
  **5.1 (1 pkt).** Odczytaj amplitudę $A$ oraz okres drgań $T$, oblicz częstość kołową $\omega$ i zapisz równanie ruchu $x(t)$ (w jednostkach SI).

  **5.2 (2 pkt).** Oblicz współczynnik sprężystości sprężyny $k$, maksymalną wartość prędkości $v_{\max}$ oraz maksymalną wartość przyspieszenia $a_{\max}$ ciężarka.

  **5.3 (2 pkt).** Oblicz całkowitą energię drgań $E$ (w $\text{mJ}$), a następnie wyznacz energię potencjalną drgań $E_p$, energię kinetyczną $E_k$ oraz składową prędkości $v_x$ ciężarka w chwili $t_1 = 0{,}10\ \text{s}$.
hint: 'Zwróć uwagę, że w $t = 0$ ciało startuje ze skrajnego wychylenia $+A$, więc najprostszy zapis równania to $x(t) = A\cos(\omega t)$. Chwila $t_1 = 0{,}10\ \text{s}$ to dokładnie jedna ósma okresu, czyli faza $\omega t_1 = \frac{\pi}{4}$!'
parts:
  - label: '5.1 Parametry ruchu i równanie x(t)'
    task: 'A,\; T,\; \omega,\; x(t)'
    idea: 'Okres $T$ to odstęp czasu między dwoma kolejnymi przejściami przez to samo położenie skrajne ($+6{,}0\ \text{cm}$). Ponieważ dla $t = 0$ wychylenie jest maksymalne dodatnie, dopasowujemy funkcję cosinus.'
    steps:
      - eq: 'A = 6{,}0\ \text{cm} = 0{,}060\ \text{m},\qquad T = 0{,}80\ \text{s}'
        op: 'Obliczamy częstość kołową $\omega = \frac{2\pi}{T}$'
        why: 'Częstość kołowa określa szybkość przyrostu fazy w radianach na sekundę.'
      - eq: '\omega = \frac{2\pi}{0{,}80\ \text{s}} = 2{,}5\pi\ \frac{\text{rad}}{\text{s}} \approx 7{,}85\ \frac{\text{rad}}{\text{s}}'
        op: 'Zapisujemy równanie $x(t) = A\cos(\omega t)$'
        why: 'Sprawdzenie: dla $t = 0$ daje $+0{,}060\ \text{m}$, dla $t = 0{,}20\ \text{s}$ daje $\cos(\frac{\pi}{2}) = 0$, a dla $t = 0{,}40\ \text{s}$ daje $\cos(\pi) = -1 \implies -0{,}060\ \text{m}$.'
    final: 'x(t) = 0{,}060\cos(2{,}5\pi t)\ [\text{m}]'
  - label: '5.2 Współczynnik sprężystości k oraz wartości maksymalne'
    task: 'k,\; v_{\max},\; a_{\max}'
    idea: 'Dla oscylatora na sprężynie pionowej stały ciężar jedynie przesuwa położenie równowagi, a okres i częstość kołowa nadal spełniają $\omega = \sqrt{\frac{k}{m}}$.'
    steps:
      - eq: '\omega^2 = \frac{k}{m} \implies k = m\omega^2'
        op: 'Sprawdzamy jednostki i podstawiamy $m = 0{,}40\ \text{kg}$ oraz $\omega = 2{,}5\pi\ \text{rad/s}$'
        why: 'Jednostka: $\text{kg}\cdot\text{s}^{-2} = \frac{\text{kg}\cdot\text{m/s}^2}{\text{m}} = \frac{\text{N}}{\text{m}}$. Kwadrat częstości wynosi $\omega^2 = 6{,}25\pi^2 \approx 61{,}685\ \text{s}^{-2}$.'
      - eq: 'k = 0{,}40\ \text{kg} \cdot 61{,}685\ \text{s}^{-2} \approx 24{,}67\ \frac{\text{N}}{\text{m}} \approx 25\ \frac{\text{N}}{\text{m}}'
        op: 'Obliczamy maksymalną prędkość $v_{\max} = \omega A$ oraz maksymalne przyspieszenie $a_{\max} = \omega^2 A$'
        why: 'Ciężarek osiąga $v_{\max}$ w położeniu równowagi ($x = 0$), a $a_{\max}$ w punktach zwrotu ($|x| = A$).'
      - eq: '\begin{gathered} v_{\max} = 7{,}854\ \text{s}^{-1} \cdot 0{,}060\ \text{m} \approx 0{,}471\ \frac{\text{m}}{\text{s}} \\ a_{\max} = 61{,}685\ \text{s}^{-2} \cdot 0{,}060\ \text{m} \approx 3{,}70\ \frac{\text{m}}{\text{s}^2} \end{gathered}'
        op: 'Zaokrąglamy do dwóch cyfr znaczących'
        why: 'Masa $m = 0{,}40\ \text{kg}$, amplituda $6{,}0\ \text{cm}$ i okres $0{,}80\ \text{s}$ mają dwie cyfry znaczące.'
    final: 'k \approx 25\ \frac{\text{N}}{\text{m}},\qquad v_{\max} \approx 0{,}47\ \frac{\text{m}}{\text{s}},\qquad a_{\max} \approx 3{,}7\ \frac{\text{m}}{\text{s}^2}'
  - label: '5.3 Energia całkowita oraz stan oscylatora w chwili t₁ = 0,10 s'
    task: 'E,\; E_p(t_1),\; E_k(t_1),\; v_x(t_1)'
    idea: 'W punkcie zwrotu cała energia drgań jest energią potencjalną $E = \frac{1}{2}kA^2$. W chwili $t_1 = 0{,}10\ \text{s}$ obliczamy fazę $\omega t_1$ i korzystamy z dokładnych wartości funkcji trygonometrycznych.'
    steps:
      - eq: '\begin{gathered} E = \frac{1}{2}kA^2 = \frac{1}{2} \cdot 24{,}67\ \frac{\text{N}}{\text{m}} \cdot (0{,}060\ \text{m})^2 \\ \approx 0{,}0444\ \text{J} = 44{,}4\ \text{mJ} \end{gathered}'
        op: 'Obliczamy fazę drgań w chwili $t_1 = 0{,}10\ \text{s}$'
        why: 'Zależność $x(t_1) = A\cos(\omega t_1)$ od razu wyznacza ułamek energii potencjalnej drgań (układu ciężarek–sprężyna–Ziemia względem położenia równowagi).'
      - eq: '\omega t_1 = 2{,}5\pi\ \frac{\text{rad}}{\text{s}} \cdot 0{,}10\ \text{s} = \frac{\pi}{4}\ \text{rad}'
        op: 'Wyznaczamy energię potencjalną $E_p(t_1)$ i kinetyczną $E_k(t_1)$'
        why: 'Ponieważ $\cos\frac{\pi}{4} = \frac{\sqrt{2}}{2}$, mamy $\cos^2\frac{\pi}{4} = \frac{1}{2}$, czyli w tej chwili energia dzieli się dokładnie po połowie.'
      - eq: '\begin{gathered} E_p(t_1) = \frac{1}{2}kA^2\cos^2\frac{\pi}{4} = \frac{1}{2}E \approx 22{,}2\ \text{mJ} \\ E_k(t_1) = E - E_p(t_1) = \frac{1}{2}E \approx 22{,}2\ \text{mJ} \end{gathered}'
        op: 'Obliczamy składową prędkości $v_x(t_1) = -v_{\max}\sin(\omega t_1)$'
        why: 'Znak minus wynika stąd, że dla $x(t) = A\cos(\omega t)$ w pierwszej ćwiartce okresu ($0 < t < 0{,}20\ \text{s}$) ciężarek porusza się od $+A$ w stronę $0$ (w kierunku ujemnym osi $Ox$).'
      - eq: 'v_x(t_1) = -0{,}471\ \frac{\text{m}}{\text{s}} \cdot \frac{\sqrt{2}}{2} \approx -0{,}333\ \frac{\text{m}}{\text{s}}'
        op: 'Zaokrąglamy do dwóch cyfr znaczących'
        why: 'Szybka kontrola: $\frac{1}{2}m v_x^2 = 0{,}20 \cdot (0{,}333)^2 \approx 0{,}0222\ \text{J} = 22{,}2\ \text{mJ}$ – pełna zgodność.'
    final: '\begin{gathered} E \approx 44\ \text{mJ},\qquad E_p(t_1) = E_k(t_1) \approx 22\ \text{mJ} \\ v_x(t_1) \approx -0{,}33\ \frac{\text{m}}{\text{s}} \end{gathered}'
result: 'Parametry drgań: $A = 0{,}060\ \text{m}$, $T = 0{,}80\ \text{s}$, $\omega = 2{,}5\pi\ \text{rad/s} \approx 7{,}85\ \text{rad/s}$, równanie $x(t) = 0{,}060\cos(2{,}5\pi t)\ [\text{m}]$. Współczynnik sprężystości $k \approx 25\ \text{N/m}$, $v_{\max} \approx 0{,}47\ \text{m/s}$, $a_{\max} \approx 3{,}7\ \text{m/s}^2$. Energia całkowita wynosi $E \approx 44\ \text{mJ}$, a w chwili $t_1 = 0{,}10\ \text{s}$ dzieli się dokładnie po połowie ($E_p = E_k \approx 22\ \text{mJ}$), przy prędkości $v_x \approx -0{,}33\ \text{m/s}$.'
answer: |
  **Schemat punktowania (0–5 pkt):**
  - **1 pkt (5.1)** – poprawne odczytanie $A = 0{,}060\ \text{m}$ i $T = 0{,}80\ \text{s}$, obliczenie $\omega \approx 7{,}85\ \text{rad/s}$ i zapis równania $x(t) = 0{,}060\cos(2{,}5\pi t)\ [\text{m}]$ (lub równoważnej postaci z sinusem i przesunięciem fazowym $+\frac{\pi}{2}$).
  - **1 pkt (5.2a)** – poprawne obliczenie współczynnika sprężystości $k \approx 25\ \text{N/m}$ (akceptowane $24{,}7\ \text{N/m}$).
  - **1 pkt (5.2b)** – poprawne obliczenie $v_{\max} \approx 0{,}47\ \text{m/s}$ i $a_{\max} \approx 3{,}7\ \text{m/s}^2$.
  - **1 pkt (5.3a)** – poprawne obliczenie energii całkowitej $E \approx 44\ \text{mJ}$ (akceptowane $44{,}4\ \text{mJ}$).
  - **1 pkt (5.3b)** – wykazanie równego podziału energii ($E_p = E_k \approx 22\ \text{mJ}$) i obliczenie prędkości $|v| \approx 0{,}33\ \text{m/s}$ (ze znakiem $-0{,}33\ \text{m/s}$ dla kierunku ku położeniu równowagi).
```

```recap
title: 'Przypomnienie przed Zadaniem 6: znaki w I zasadzie termodynamiki i sprawność cyklu'
prompt: 'Zanim przejdziesz do ostatniego zadania arkusza, sprawdź spójność polskiej szkolnej konwencji znaków w termodynamice i wzorów dla gazu jednoatomowego.'
tabs:
  - label: 'I zasada termodynamiki'
    text: 'Stosujemy konwencję $\Delta U = Q + W$, gdzie $W > 0$ oznacza pracę sił zewnętrznych wykonaną NAD gazem (sprężanie, $\Delta V < 0$), a podczas rozprężania ($\Delta V > 0$) praca sił zewnętrznych jest ujemna ($W = -p\Delta V < 0$), natomiast praca wykonana PRZEZ gaz wynosi $W_{\text{gazu}} = -W = +p\Delta V > 0$.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/pierwsza-zasada-termodynamiki-i-przemiany-gazowe
    linkLabel: 'Otwórz lekcję o I zasadzie termodynamiki'
  - label: 'Gaz jednoatomowy i cykle'
    text: 'Dla gazu doskonałego jednoatomowego energia wewnętrzna wynosi $U = \frac{3}{2}nRT = \frac{3}{2}pV$. W cyklu zamkniętym $\Delta U_{\text{cykl}} = 0$, praca użyteczna $W_{\text{uż}}$ jest równa polu figury na wykresie $p(V)$ (dodatnia dla obiegu zgodnego ze wskazówkami zegara), a sprawność silnika to $\eta = \frac{W_{\text{uż}}}{Q_{\text{pob}}} \le \eta_C = 1 - \frac{T_{\min}}{T_{\max}}$.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/cykle-termodynamiczne-silniki-pompy-i-druga-zasada
    linkLabel: 'Otwórz lekcję o cyklach termodynamicznych i sprawności'
  - label: 'Energia drgań (szybka weryfikacja)'
    text: 'Warto też pamiętać z zadania 5, że w ruchu harmonicznym $E_p = E_k = \frac{1}{2}E$ zachodzi przy wychyleniu $x = \pm\frac{A}{\sqrt{2}} \approx \pm 0{,}71\,A$, a nie w połowie amplitudy.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/energia-drgan-tlumienie-i-rezonans
    linkLabel: 'Otwórz lekcję o energii w ruchu harmonicznym'
```

### Zadanie 6 (0–6 pkt) – Zamknięty cykl termodynamiczny gazu jednoatomowego

Próbkę $n = 2{,}0\ \text{mol}$ jednoatomowego gazu doskonałego ($U = \frac{3}{2}nRT$, stała gazowa $R = 8{,}31\ \text{J/(mol}\cdot\text{K)}$) poddano zamkniętemu cyklowi przemian $1 \to 2 \to 3 \to 1$, który w układzie współrzędnych $(V,\; p)$ tworzy trójkąt prostokątny obiegany zgodnie ze wskazówkami zegara:

- **Stan 1:** $p_1 = 1{,}0 \cdot 10^5\ \text{Pa}$, $V_1 = 0{,}050\ \text{m}^3$.
- **Przemiana $1 \to 2$ (izochoryczne ogrzewanie):** ciśnienie rośnie przy stałej objętości do $p_2 = 2{,}0 \cdot 10^5\ \text{Pa}$ ($V_2 = 0{,}050\ \text{m}^3$).
- **Przemiana $2 \to 3$ (izobaryczne rozprężanie):** objętość rośnie przy stałym ciśnieniu $p_3 = 2{,}0 \cdot 10^5\ \text{Pa}$ do $V_3 = 0{,}100\ \text{m}^3$.
- **Przemiana $3 \to 1$ (przemiana liniowa na wykresie $p(V)$):** gaz powraca do stanu 1 wzdłuż odcinka prostej łączącego punkty $(V_3,\; p_3)$ oraz $(V_1,\; p_1)$.

```reveal
title: 'Zadanie 6 (0–6 pkt) – Rozwiązanie krok po kroku i schemat punktowania'
solutionFigure:
  model: fizyka/cykl-arkusz
  alt: 'Cykl zgodny ze wskazówkami zegara. Pole trójkąta odpowiada pracy gazu 2,5 kJ.'
prompt: |
  **6.1 (2 pkt).** Oblicz temperatury $T_1$, $T_2$ oraz $T_3$ gazu w trzech wierzchołkach cyklu.

  **6.2 (2 pkt).** Oblicz ciepło $Q_{12}$ oraz $Q_{23}$ pobrane przez gaz (korzystając z I zasady termodynamiki $\Delta U = Q + W$, gdzie $W$ jest pracą sił zewnętrznych nad gazem), wyznacz łączne ciepło pobrane $Q_{\text{pob}}$ oraz uzasadnij, dlaczego w przemianie $3 \to 1$ gaz w każdej jej chwili wyłącznie oddaje ciepło.

  **6.3 (2 pkt).** Oblicz pracę użyteczną $W_{\text{uż}}$ wykonaną przez gaz w jednym pełnym cyklu, wyznacz sprawność $\eta$ tego silnika cieplnego (w procentach) i porównaj ją ze sprawnością idealnego silnika Carnota $\eta_C$ pracującego między temperaturami skrajnymi $T_1$ i $T_3$.
hint: 'Zwróć uwagę na iloczyn $pV$ w każdym wierzchołku: $p_1 V_1 = 5{,}0\ \text{kJ}$, $p_2 V_2 = 10{,}0\ \text{kJ}$ oraz $p_3 V_3 = 20{,}0\ \text{kJ}$! Dla gazu jednoatomowego natychmiast dostajesz $\Delta U = \frac{3}{2}\Delta(pV)$ bez mnożenia przez $R$ i zaokrąglone temperatury!'
parts:
  - label: '6.1 Temperatury w wierzchołkach cyklu'
    task: 'T_1,\; T_2,\; T_3'
    idea: 'Z równania Clapeyrona $pV = nRT$ obliczamy temperaturę $T_1$, a temperatury $T_2$ i $T_3$ wyznaczamy najprościej z proporcji w przemianie izochorycznej ($T \propto p$) i izobarycznej ($T \propto V$).'
    steps:
      - eq: 'p_1 V_1 = nRT_1 \implies T_1 = \frac{p_1 V_1}{nR}'
        op: 'Kontrolujemy jednostki SI i wstawiamy dane dla stanu 1'
        why: 'Jednostka: $\frac{\text{Pa}\cdot\text{m}^3}{\text{mol}\cdot\text{J/(mol}\cdot\text{K)}} = \frac{\text{J}}{\text{J/K}} = \text{K}$.'
      - eq: '\begin{gathered} T_1 = \frac{1{,}0 \cdot 10^5\ \text{Pa} \cdot 0{,}050\ \text{m}^3}{2{,}0\ \text{mol} \cdot 8{,}31\ \text{J/(mol}\cdot\text{K)}} \\ = \frac{5000}{16{,}62}\ \text{K} \approx 300{,}8\ \text{K} \end{gathered}'
        op: 'Wyznaczamy $T_2$ (izochora: $p_2 = 2p_1$) oraz $T_3$ (izobara: $V_3 = 2V_2$)'
        why: 'Przy stałej liczbie moli temperatura jest wprost proporcjonalna do iloczynu $pV$: $p_2 V_2 = 2p_1 V_1$ oraz $p_3 V_3 = 4p_1 V_1$.'
      - eq: '\begin{gathered} T_2 = 2T_1 \approx 601{,}7\ \text{K} \\ T_3 = 2T_2 = 4T_1 \approx 1203{,}4\ \text{K} \end{gathered}'
        op: 'Zaokrąglamy temperatury do pełnych kelwinów (lub dwóch–trzech cyfr znaczących)'
        why: 'W dalszych krokach skorzystamy z dokładnych wartości $pV$, co eliminuje błędy zaokrągleń.'
    final: 'T_1 \approx 301\ \text{K},\qquad T_2 \approx 602\ \text{K},\qquad T_3 \approx 1203\ \text{K}'
  - label: '6.2 Ciepło pobrane w cyklu i uzasadnienie dla etapu 3 → 1'
    task: 'Q_{12},\; Q_{23},\; Q_{\text{pob}}'
    idea: 'Dla gazu jednoatomowego $\Delta U = \frac{3}{2}\Delta(pV)$. W izochorze $1 \to 2$ nie ma zmiany objętości ($W_{12} = 0$), a w izobarze $2 \to 3$ praca sił zewnętrznych wynosi $W_{23} = -p_2(V_3 - V_2)$.'
    steps:
      - eq: '\begin{gathered} p_1 V_1 = 5{,}0\ \text{kJ},\qquad p_2 V_2 = 10{,}0\ \text{kJ} \\ p_3 V_3 = 20{,}0\ \text{kJ} \end{gathered}'
        op: 'Obliczamy ciepło $Q_{12}$ w przemianie izochorycznej ($W_{12} = 0$)'
        why: 'Z I zasady $\Delta U_{12} = Q_{12} + 0$, więc całe dostarczone ciepło zwiększa energię wewnętrzną.'
      - eq: '\begin{gathered} Q_{12} = \Delta U_{12} = \frac{3}{2}(p_2 V_2 - p_1 V_1) \\ = \frac{3}{2}(10{,}0 - 5{,}0)\ \text{kJ} = +7{,}5\ \text{kJ} \end{gathered}'
        op: 'Obliczamy $\Delta U_{23}$ oraz pracę sił zewnętrznych $W_{23}$ w izobarze $2 \to 3$'
        why: 'Podczas rozprężania ($\Delta V > 0$) praca sił zewnętrznych nad gazem jest ujemna: $W_{23} = -p_2(V_3 - V_2)$.'
      - eq: '\begin{gathered} \Delta U_{23} = \frac{3}{2}(20{,}0 - 10{,}0)\ \text{kJ} = +15{,}0\ \text{kJ} \\ W_{23} = -2{,}0 \cdot 10^5\ \text{Pa} \cdot 0{,}050\ \text{m}^3 = -10{,}0\ \text{kJ} \end{gathered}'
        op: 'Wyznaczamy $Q_{23}$ z I zasady termodynamiki $\Delta U_{23} = Q_{23} + W_{23}$'
        why: 'Stąd $Q_{23} = \Delta U_{23} - W_{23}$ (równoważnie $\frac{5}{2}p_2\Delta V$).'
      - eq: 'Q_{23} = 15{,}0\ \text{kJ} - (-10{,}0\ \text{kJ}) = +25{,}0\ \text{kJ}'
        op: 'Sumujemy ciepło pobrane w etapach $1 \to 2$ i $2 \to 3$'
        why: 'W każdym nieskończenie małym fragmencie etapu $3 \to 1$ maleją jednocześnie $p$ i $V$, więc maleje iloczyn $pV$ (a zatem temperatura i energia wewnętrzna: $dU < 0$) i jednocześnie trwa sprężanie (praca sił zewnętrznych $dW > 0$), co gwarantuje $dQ = dU - dW < 0$ w każdej chwili etapu $3 \to 1$.'
      - eq: 'Q_{\text{pob}} = Q_{12} + Q_{23} = 7{,}5\ \text{kJ} + 25{,}0\ \text{kJ}'
        op: 'Wykonujemy dodawanie'
        why: 'Otrzymujemy całkowite ciepło pobrane z grzejnicy w jednym cyklu.'
    final: 'Q_{12} = 7{,}5\ \text{kJ},\qquad Q_{23} = 25{,}0\ \text{kJ},\qquad Q_{\text{pob}} = 32{,}5\ \text{kJ}'
  - label: '6.3 Praca użyteczna, sprawność cyklu i porównanie z Carnotem'
    task: 'W_{\text{uż}},\; \eta,\; \eta_C'
    idea: 'Praca użyteczna silnika jest równa polu trójkąta prostokątnego zamkniętego wykresem cyklu na płaszczyźnie $(V,\; p)$. Sprawność Carnota zależy wyłącznie od temperatur skrajnych $T_1$ i $T_3$ w kelwinach.'
    steps:
      - eq: 'W_{\text{uż}} = \frac{1}{2}(p_2 - p_1)(V_3 - V_1)'
        op: 'Kontrolujemy jednostki i podstawiamy dane liczbowe'
        why: 'Cykl biegnie zgodnie ze wskazówkami zegara, więc praca użyteczna wykonana przez gaz jest dodatnia. Jednostka: $\text{Pa}\cdot\text{m}^3 = \text{J}$.'
      - eq: '\begin{gathered} W_{\text{uż}} = \frac{1}{2}(2{,}0 - 1{,}0)\cdot 10^5\ \text{Pa} \cdot (0{,}100 - 0{,}050)\ \text{m}^3 \\ = 2{,}5 \cdot 10^3\ \text{J} = 2{,}5\ \text{kJ} \end{gathered}'
        op: 'Obliczamy sprawność silnika z definicji $\eta = \frac{W_{\text{uż}}}{Q_{\text{pob}}}$'
        why: 'Kontrola bilansu ciepła: w etapie $3 \to 1$ mamy $\Delta U_{31} = -22{,}5\ \text{kJ}$ i $W_{31} = +7{,}5\ \text{kJ}$, więc $Q_{31} = -30{,}0\ \text{kJ}$, a $Q_{\text{pob}} - |Q_{31}| = 32{,}5 - 30{,}0 = 2{,}5\ \text{kJ} = W_{\text{uż}}$.'
      - eq: '\eta = \frac{2{,}5\ \text{kJ}}{32{,}5\ \text{kJ}} = \frac{1}{13} \approx 0{,}0769 \approx 7{,}7\%'
        op: 'Obliczamy sprawność idealnego silnika Carnota między $T_{\min} = T_1$ i $T_{\max} = T_3$'
        why: 'Wykorzystujemy dokładny stosunek $\frac{T_1}{T_3} = \frac{1}{4}$ wyznaczony w podpunkcie 6.1.'
      - eq: '\eta_C = 1 - \frac{T_1}{T_3} = 1 - \frac{1}{4}'
        op: 'Obliczamy wartość procentową $\eta_C$ i porównujemy ją ze sprawnością $\eta$ cyklu'
        why: 'Ponieważ w przemianie $3 \to 1$ temperatura maleje monotonicznie od $T_3$ do $T_1$, to $T_1$ i $T_3$ są temperaturami skrajnymi całego cyklu; sprawność cyklu jest niemal dziesięciokrotnie mniejsza od granicy Carnota.'
    final: 'W_{\text{uż}} = 2{,}5\ \text{kJ},\qquad \eta \approx 7{,}7\% < \eta_C = 75\%'
result: 'Temperatury w wierzchołkach wynoszą $T_1 \approx 301\ \text{K}$, $T_2 \approx 602\ \text{K}$ i $T_3 \approx 1203\ \text{K}$. Gaz pobiera ciepło w przemianach $1 \to 2$ ($7{,}5\ \text{kJ}$) i $2 \to 3$ ($25{,}0\ \text{kJ}$), łącznie $Q_{\text{pob}} = 32{,}5\ \text{kJ}$, natomiast na całym odcinku $3 \to 1$ jednocześnie spada temperatura i trwa sprężanie, więc gaz wyłącznie oddaje ciepło ($30{,}0\ \text{kJ}$). Praca użyteczna wynosi $W_{\text{uż}} = 2{,}5\ \text{kJ}$, a sprawność $\eta \approx 7{,}7\%$ jest znacznie niższa od sprawności maksymalnej silnika Carnota $\eta_C = 75\%$, zgodnie z II zasadą termodynamiki.'
answer: |
  **Schemat punktowania (0–6 pkt):**
  - **1 pkt (6.1a)** – poprawne obliczenie $T_1 \approx 301\ \text{K}$ z równania Clapeyrona.
  - **1 pkt (6.1b)** – poprawne wyznaczenie $T_2 \approx 602\ \text{K}$ oraz $T_3 \approx 1203\ \text{K}$.
  - **1 pkt (6.2a)** – poprawne obliczenie $Q_{12} = 7{,}5\ \text{kJ}$ oraz $Q_{23} = 25{,}0\ \text{kJ}$ i ich sumy $Q_{\text{pob}} = 32{,}5\ \text{kJ}$.
  - **1 pkt (6.2b)** – poprawne uzasadnienie, że w przemianie $3 \to 1$ gaz oddaje ciepło (jednocześnie $\Delta U < 0$ i $W > 0 \implies Q < 0$).
  - **1 pkt (6.3a)** – poprawne obliczenie pracy użytecznej $W_{\text{uż}} = 2{,}5\ \text{kJ}$ z pola trójkąta (lub bilansu ciepła).
  - **1 pkt (6.3b)** – poprawne obliczenie sprawności $\eta \approx 7{,}7\%$ oraz porównanie ze sprawnością Carnota $\eta_C = 75\%$.
```

## Dogrywka: sześciopytaniowy test intuicji maturalnej (6 pkt)

Po sprawdzeniu zadań otwartych przetestuj refleks fizyczny w sześciu pytaniach sprawdzających klasyczne pułapki działów mechaniki, grawitacji, drgań i termodynamiki.

```quiz
title: 'Test intuicji maturalnej – część 1 (6 pytań)'
questions:
  - question: 'Klocek o ciężarze $20\ \text{N}$ spoczywa na chropowatej równi pochyłej nachylonej pod kątem $30^\circ$ ($\sin 30^\circ = 0{,}50$, $\cos 30^\circ \approx 0{,}866$). Współczynnik tarcia statycznego wynosi $\mu_s = 0{,}70$. Wartość siły tarcia działającej na klocek jest równa:'
    options:
      - text: '$12{,}1\ \text{N}$'
        feedback: 'To maksymalna możliwa siła tarcia statycznego $\mu_s mg\cos 30^\circ \approx 12{,}1\ \text{N}$, ale tarcie statyczne nie przekracza siły, którą musi zrównoważyć – inaczej klocek przyspieszałby w górę równi!'
      - text: '$10\ \text{N}$'
        correct: true
      - text: '$14\ \text{N}$'
        feedback: 'Wynik $0{,}70 \cdot 20\ \text{N} = 14\ \text{N}$ zawiera podwójny błąd: pomija czynnik $\cos 30^\circ$ w nacisku oraz bezkrytycznie stosuje granicę $\mu_s N$ dla spoczywającego klocka.'
      - text: '$0\ \text{N}$'
        feedback: 'Gdyby tarcie wynosiło zero, składowa ciężaru $mg\sin 30^\circ = 10\ \text{N}$ natychmiast zsunęłaby klocek w dół równi.'
    explanation: |
      Składowa ciężaru równoległa do równi wynosi $Q_x = mg\sin 30^\circ = 20\ \text{N} \cdot 0{,}50 = 10\ \text{N}$. Maksymalna siła tarcia statycznego to $T_{s,\max} = \mu_s mg\cos 30^\circ \approx 0{,}70 \cdot 20 \cdot 0{,}866 \approx 12{,}1\ \text{N}$. Ponieważ $Q_x \le T_{s,\max}$, klocek pozostaje w spoczynku, a siła tarcia statycznego równoważy dokładnie składową ściągającą: $T_s = 10\ \text{N}$.
  - question: 'Z tej samej wysokości równi pochyłej puszczono równocześnie ze spoczynku trzy jednorodne bryły toczące się bez poślizgu: pełną kulę ($I = \frac{2}{5}mr^2$), pełny walec ($I = \frac{1}{2}mr^2$) oraz cienkościenną obręcz ($I = mr^2$), o różnych masach i promieniach. Kolejność, w jakiej bryły dotrą do podnóża równi, to:'
    options:
      - text: 'zależy od masy – najcięższa bryła dotrze pierwsza'
        feedback: 'W równaniu zasady zachowania energii $mgh = \frac{1}{2}mv^2(1 + c)$ masa $m$ oraz promień $r$ skracają się całkowicie.'
      - text: 'wszystkie trzy bryły dotrą w tej samej chwili'
        feedback: 'Równoczesny finisz zachodzi przy zsuwaniu się bez tarcia i bez obrotu, natomiast przy toczeniu część energii potencjalnej trafia w energię ruchu obrotowego.'
      - text: 'najpierw obręcz, potem walec, na końcu kula'
        feedback: 'Odwrotnie – obręcz ma masę skupioną najdalej od osi ($c = 1$), więc „pochłania” najwięcej energii na obrót i toczy się najwolniej.'
      - text: 'najpierw kula, potem walec, na końcu obręcz'
        correct: true
    explanation: |
      Z zasady zachowania energii dla toczenia bez poślizgu ($v = \omega r$, $I = c\,mr^2$):

      $$
      mgh = \frac{1}{2}mv^2 + \frac{1}{2}(c\,mr^2)\frac{v^2}{r^2} \implies v = \sqrt{\frac{2gh}{1 + c}}
      $$

      Im mniejszy współczynnik kształtu $c$, tym większa prędkość liniowa środka masy (niezależnie od masy i promienia). Ponieważ $\frac{2}{5} < \frac{1}{2} < 1$, wygrywa pełna kula, drugi jest walec, a ostatnia obręcz.
  - question: 'Astronauci na pokładzie Międzynarodowej Stacji Kosmicznej (ISS) krążącej na wysokości ok. $400\ \text{km}$ nad Ziemią znajdują się w stanie nieważkości, ponieważ:'
    options:
      - text: 'zarówno stacja, jak i astronauci spadają swobodnie wokół Ziemi z takim samym przyspieszeniem dośrodkowym, więc siła nacisku na ściany stacji wynosi zero'
        correct: true
      - text: 'na wysokości $400\ \text{km}$ pole grawitacyjne Ziemi praktycznie zanika ($g \approx 0$)'
        feedback: 'Na wysokości $400\ \text{km}$ przyspieszenie grawitacyjne wynosi $g(h) = g_0\left(\frac{6370}{6770}\right)^2 \approx 8{,}7\ \text{m/s}^2$, czyli aż $89\%$ wartości na powierzchni Ziemi!'
      - text: 'grawitacja Ziemi jest dokładnie równoważona przez grawitację Księżyca i Słońca'
        feedback: 'Gdyby wypadkowa siła grawitacji wynosiła zero, stacja nie krążyłaby po orbicie wokół Ziemi, lecz odleciałaby po linii prostej.'
      - text: 'w próżni kosmicznej nie działa ciśnienie atmosferyczne dociskające ciała do podłogi'
        feedback: 'Wewnątrz kabiny ISS panuje normalne ciśnienie powietrza ok. $1013\ \text{hPa}$, a mimo to astronauci są w stanie nieważkości.'
    explanation: |
      Stan nieważkości oznacza zanik siły nacisku ($N = 0$), a nie brak grawitacji. Na orbicie ISS przyspieszenie grawitacyjne wynosi aż ok. $8{,}7\ \text{m/s}^2$ i nadaje zarówno stacji, jak i astronautom identyczne przyspieszenie dośrodkowe ku środkowi Ziemi – całość znajduje się w nieustannym spadku swobodnym.
  - question: 'Zegar z wahadłem matematycznym umieszczono w windzie, która rusza pionowo w górę ze stałym przyspieszeniem o wartości $a = 2{,}0\ \text{m/s}^2$. Podczas tego przyspieszania okres drgań wahadła:'
    options:
      - text: 'nie zmienia się, ponieważ zależy tylko od długości wahadła $l$'
        feedback: 'Okres zależy także od efektywnego przyspieszenia grawitacyjnego $g_{\text{ef}}$ w układzie odniesienia windy.'
      - text: 'rośnie, więc zegar zaczyna się późnić'
        feedback: 'Wzrost okresu nastąpiłby przy przyspieszaniu windy w dół ($g_{\text{ef}} = g - a$), a nie w górę.'
      - text: 'maleje, więc zegar zaczyna się spieszyć'
        correct: true
      - text: 'rośnie proporcjonalnie do kwadratu przyspieszenia $a$'
        feedback: 'W mianowniku pod pierwiastkiem pojawia się suma $g + a$, więc okres maleje, a nie rośnie.'
    explanation: |
      W nieinercjalnym układzie windy przyspieszającej w górę z przyspieszeniem $a$ działa dodatkowa siła bezwładności skierowana w dół, więc efektywne przyspieszenie wynosi $g_{\text{ef}} = g + a > g$. Ze wzoru $T = 2\pi\sqrt{\frac{l}{g + a}}$ okres drgań maleje, co oznacza, że wahadło wykonuje więcej wahnięć na minutę – zegar się spieszy.
  - question: 'Ciężarek na sprężynie wykonuje drgania harmoniczne o okresie $T = 1{,}2\ \text{s}$. Okres zmian energii kinetycznej $E_k(t)$ tego ciężarka wynosi:'
    options:
      - text: '$1{,}2\ \text{s}$'
        feedback: 'W ciągu jednego pełnego okresu $T$ ciężarek przechodzi przez położenie równowagi dwukrotnie (raz w jedną, raz w drugą stronę), więc $E_k$ osiąga maksimum dwa razy na okres.'
      - text: '$0{,}60\ \text{s}$'
        correct: true
      - text: '$0{,}30\ \text{s}$'
        feedback: 'Ćwierć okresu to odstęp między maksimum energii kinetycznej a jej najbliższym zerem, a nie pełny okres powtarzalności wykresu $E_k(t)$.'
      - text: '$2{,}4\ \text{s}$'
        feedback: 'Energia kinetyczna oscyluje dwa razy szybciej niż położenie, więc jej okres jest dwa razy krótszy, a nie dłuższy.'
    explanation: |
      Ponieważ energia kinetyczna zależy od kwadratu prędkości ($E_k = \frac{1}{2}m v_{\max}^2 \sin^2(\omega t) = \frac{1}{2}E(1 - \cos(2\omega t))$), jej częstość kołowa wynosi $2\omega$, a zatem okres zmian energii jest dokładnie równy połowie okresu drgań: $T_E = \frac{T}{2} = 0{,}60\ \text{s}$.
  - question: 'Porcja gazu doskonałego rozpręża się adiabatycznie (bez wymiany ciepła z otoczeniem, $Q = 0$). W trakcie tej przemiany:'
    options:
      - text: 'temperatura gazu pozostaje stała, ponieważ nie dostarczono ani nie odebrano ciepła'
        feedback: 'Brak wymiany ciepła ($Q = 0$) nie oznacza stałej temperatury – energia wewnętrzna zmienia się wskutek wykonywania pracy.'
      - text: 'energia wewnętrzna gazu rośnie, ponieważ rośnie jego objętość'
        feedback: 'Dla gazu doskonałego energia wewnętrzna zależy wyłącznie od temperatury $T$, a nie od objętości $V$.'
      - text: 'temperatura gazu rośnie, ponieważ gaz wykonuje dodatnią pracę nad otoczeniem'
        feedback: 'Wykonywanie pracy nad otoczeniem uszczupla zasób energii wewnętrznej gazu, zamiast go zwiększać.'
      - text: 'energia wewnętrzna i temperatura gazu maleją, ponieważ gaz wykonuje pracę kosztem własnej energii wewnętrznej'
        correct: true
    explanation: |
      W przemianie adiabatycznej $Q = 0$, więc z I zasady termodynamiki $\Delta U = W$. Podczas rozprężania gaz wykonuje dodatnią pracę nad otoczeniem, co w konwencji pracy sił zewnętrznych oznacza $W < 0$. Stąd $\Delta U < 0$, czyli energia wewnętrzna oraz temperatura gazu doskonałego maleją.
```

```callout
kind: podsumowanie
title: 'Skala samooceny i kolejny krok po części 1'
text: |
  Podlicz punkty za zadania arkuszowe 1–6 (maksymalnie **30 pkt**) i odnotuj wynik dogrywki (0–6 pkt):

  - **26–30 pkt (87%–100%):** poziom mistrzowski – pełna gotowość w mechanice, grawitacji, drganiach i termodynamice; przejdź bezpośrednio do [części 2 próbnego arkusza](/lekcja/pp2026-lo-4-fizyka-rozszerzony/probny-arkusz-maturalny-fizyka-rozszerzona-cz2).
  - **20–25 pkt (67%–83%):** solidny poziom egzaminacyjny – przeanalizuj 1–2 podpunkty, w których uciekły punkty (najczęściej znaki w termodynamice, zaokrąglanie niepewności lub warunek ruszenia przy tarciu).
  - **14–19 pkt (47%–63%):** dobre fundamenty, ale wymaga doszlifowania techniki – wróć na 30 minut do [Powtórki maturalnej cz. 1](/lekcja/pp2026-lo-4-fizyka-rozszerzony/powtorka-matura-rozszerzona-cz1-mechanika-termo) i przerób brakujące typy zadań.
  - **Poniżej 14 pkt:** zrób spokojny przegląd poszczególnych rozdziałów z kart przypomnienia powyżej, zanim przystąpisz do pełnej próby czasowej.
```
