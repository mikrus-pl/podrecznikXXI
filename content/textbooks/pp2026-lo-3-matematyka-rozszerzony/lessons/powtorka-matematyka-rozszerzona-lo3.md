---
title: 'Powtórka i sprawdzian klasy III: trygonometria, planimetria, granice, szeregi, okrąg i wektory'
requirements: ["VI.1", "VI.2", "VII.1", "VII.4", "VII.5", "VII.6", "VII.7", "VIII.1", "IX.1", "IX.2", "IX.3", "IX.4"]
minutes: 45
status: szkic
goals:
  - 'połączysz w jeden uporządkowany warsztat główne metody klasy trzeciej: trygonometrię w radianach i równania trygonometryczne, twierdzenia sinusów i cosinusów, czworokąty na okręgu, ciągi rekurencyjne, granice, szereg geometryczny, równanie ogólne prostej, równanie okręgu oraz wektory,'
  - rozpoznasz po sygnałach w treści zadania, po które narzędzie sięgnąć w pierwszym kroku i jakich klasycznych pułapek unikać podczas obliczeń,
  - rozwiążesz zadania przekrojowe łączące kilka działów naraz oraz sprawdzisz swój zapis otwarty ze schematem punktowania,
  - zweryfikujesz gotowość z całego materiału klasy trzeciej w wielotematycznym teście diagnostycznym.
keywords:
  - powtórka klasy III
  - sprawdzian
  - równania trygonometryczne
  - radiany
  - twierdzenie sinusów i cosinusów
  - czworokąt wpisany i opisany
  - ciąg rekurencyjny
  - granica ciągu
  - szereg geometryczny
  - odległość punktu od prostej
  - równanie okręgu
  - wektory na płaszczyźnie
---

## Mapa narzędzi klasy trzeciej – jak rozpoznać właściwą metodę na sprawdzianie?

W realnych problemach technicznych – od geodezji i grafiki komputerowej po analizę fal czy procesów zbieżnych – zagadnienia nigdy nie mają nagłówka podpowiadającego gotowy wzór. Podobnie jest na sprawdzianie rocznym i na maturze rozszerzonej. Jedno polecenie często łączy dwa lub trzy działy naraz, na przykład okrąg z odległością punktu od prostej albo granicę ciągu z szeregiem geometrycznym.

Dlatego najważniejszą umiejętnością powtórkową jest **błyskawiczne odczytanie sygnału w treści zadania** i dobranie właściwej metody bez wpadania w najczęstsze pułapki. Poniższa mapa porządkuje wszystkie cztery bloki klasy trzeciej i ułatwia szybki wybór pierwszego kroku.

| Blok tematyczny | Sygnał w treści zadania | Główne narzędzie | Typowa pułapka |
|---|---|---|---|
| **Trygonometria rozszerzona** | Kąty w radianach, funkcje dowolnego kąta, $\sin 2x$, $\cos 2x$, równanie w przedziale | Zamiana $\pi\ \text{rad} = 180^\circ$, wzory redukcyjne, kąt podwojony, okresowość | Zgubienie drugiej serii rozwiązań albo dzielenie równania przez $\cos x$ lub $\sin x$ bez sprawdzenia zera |
| **Planimetria z trygonometrią** | Dowolny trójkąt (boki i kąty), promień $R$, czworokąt wpisany lub opisany na okręgu | Twierdzenie sinusów, twierdzenie cosinusów, odwrotne do Pitagorasa, $\alpha + \gamma = 180^\circ$, $a + c = b + d$ | Zły znak cosinusa dla kąta rozwartego lub pomylenie warunku wpisania z warunkiem opisania |
| **Ciągi, granice i szeregi** | Zapis $a_{n+1}$ przez $a_n$, monotoniczność, $\lim_{n \to \infty}$, znak sumy $\sum_{n=1}^{\infty}$ | Różnica $a_{n+1} - a_n$, dzielenie przez najwyższą potęgę $n$, granice $\frac{1}{n} \to 0$ i $\sqrt[n]{a} \to 1$ ($a > 0$), suma $\frac{a_1}{1 - q}$ | Stosowanie wzoru $S = \frac{a_1}{1 - q}$ bez kontroli warunku zbieżności $\lvert q \rvert < 1$ |
| **Geometria analityczna i wektory** | Prosta $Ax + By + C = 0$, odległość $d(P, l)$, okrąg, styczność, wektory i równoległość | Wzór na $d(P, l)$, równanie $(x - a)^2 + (y - b)^2 = r^2$, porównanie $d$ z $r$, $\vec{v} = k\vec{u}$ | Pomylenie $r^2$ z promieniem $r$, brak modułu w $d(P, l)$ lub odejmowanie współrzędnych w złej kolejności (początek minus koniec zamiast koniec minus początek) |

```recap
title: 'Przypomnienie 1: Fundamenty trygonometrii i ciągów z poziomu podstawowego'
prompt: 'Zanim przejdziesz do przykładów przekrojowych, możesz szybko odświeżyć podstawy kątów rozwartych i ciągów geometrycznych.'
tabs:
  - label: 'Trygonometria kąta rozwartego'
    text: 'Dla kąta rozwartego $\alpha \in (90^\circ, 180^\circ)$ wartość $\sin \alpha$ jest dodatnia, natomiast $\cos \alpha$ i $\operatorname{tg} \alpha$ są ujemne (np. $\sin 120^\circ = \frac{\sqrt{3}}{2}$, ale $\cos 120^\circ = -\frac{1}{2}$).'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/trygonometria-kata-rozwartego
    linkLabel: 'Wróć do trygonometrii kąta rozwartego'
  - label: 'Ciąg geometryczny'
    text: 'W ciągu geometrycznym zachodzi $a_{n+1} = a_n \cdot q$ oraz $a_n = a_1 \cdot q^{n - 1}$. Suma skończona $n$ pierwszych wyrazów (dla $q \neq 1$) wynosi $S_n = a_1 \cdot \frac{1 - q^n}{1 - q}$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/ciag-geometryczny
    linkLabel: 'Wróć do ciągu geometrycznego'
  - label: 'Jak to się łączy z dzisiejszą powtórką?'
    text: 'W klasie trzeciej rozszerzonej kąty przeszły do miary łukowej (radianów) i pełnych równań trygonometrycznych z nieskończoną liczbą rozwiązań, a ze skończonej sumy ciągu geometrycznego wyprowadziliśmy granicę i sumę zbieżnego szeregu nieskończonego.'
```

```recap
title: 'Przypomnienie 2: Fundamenty okręgu i prostych z poziomu podstawowego'
prompt: 'Drugi zestaw kart przypomina własności stycznych do okręgu oraz równoległości i prostopadłości prostych.'
tabs:
  - label: 'Okrąg i styczna'
    text: 'Prosta styczna do okręgu ma z nim dokładnie jeden punkt wspólny i jest zawsze prostopadła do promienia poprowadzonego do punktu styczności.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-4
    linkLabel: 'Przypomnij własności okręgu'
  - label: 'Proste równoległe i prostopadłe'
    text: 'W postaci kierunkowej proste $y = a_1 x + b_1$ i $y = a_2 x + b_2$ są równoległe dla $a_1 = a_2$ i prostopadłe dla $a_1 \cdot a_2 = -1$, przy czym postać kierunkowa nie obejmuje prostych pionowych $x = c$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/proste-rownolegle-i-prostopadle
    linkLabel: 'Przypomnij proste równoległe i prostopadłe'
  - label: 'Jak to się łączy z geometrią analityczną klasy trzeciej?'
    text: 'Równanie ogólne $Ax + By + C = 0$ opisuje już każdą prostą (łącznie z pionową) i daje bezpośredni wzór na odległość $d(S, l)$, dzięki któremu rozstrzygamy położenie prostej względem okręgu bez mozolnego rozwiązywania układów kwadratowych.'
```

## Blok 1: Trygonometria rozszerzona – radiany, wzory redukcyjne i równania

W równaniach trygonometrycznych celem pierwszych dwóch kroków jest zawsze **sprowadzenie wszystkich wyrazów do jednego argumentu i jednej funkcji**. Wzory redukcyjne zamieniają funkcje kątów przesuniętych (np. $\frac{\pi}{2} - x$) na prostsze funkcje samego $x$, a wzory na kąt podwojony sprowadzają $2x$ do $x$.

Gdy wprowadzasz zmienną pomocniczą $t = \cos x$ (lub $t = \sin x$), pamiętaj o jej **dziedzinie** $t \in [-1;\, 1]$ – sinus i cosinus są współrzędnymi punktu na okręgu o promieniu $1$, więc nie przekraczają tej granicy. Sprawdź w poniższej scenie, jak prosta pionowa $x = c$ na okręgu jednostkowym wyznacza wszystkie serie rozwiązań równania $\cos x = c$.

```scene
model: matematyka/okrag-jednostkowy-i-sinusoida
title: 'Przypomnij i sprawdź: cos x = ½ i cos x = −1'
caption: 'Cosinus to pierwsza współrzędna punktu na okręgu, więc równanie $\cos x = c$ to prosta pionowa $x = c$. Pod okręgiem (na szerokim ekranie obok) wykres cosinusa od $-2\pi$ do $4\pi$ – tam ta sama liczba $c$ jest prostą poziomą. Suwak $k$ przesuwa wyróżnione rozwiązania o pełne obroty.'
height: 520
params: { tryb: rownanie, funkcja: cos }
controls:
  - { id: c, label: 'Prawa strona c', type: slider, min: -1.5, max: 1.5, step: 0.05, value: 0.5 }
  - { id: k, label: 'Liczba k', type: slider, min: -1, max: 1, step: 1, value: 0 }
steps:
  - title: 'Przypomnij: prosta x = ½'
    text: 'Prosta pionowa $x = \frac{1}{2}$ przecina okrąg w dwóch punktach symetrycznych względem osi $OX$: dla kątów $\frac{\pi}{3}$ i $-\frac{\pi}{3}$.'
    focus: prosta
    state: { c: 0.5, pokaz: 2, k: 0 }
  - title: 'Serie i przedział [0, 2π]'
    text: 'Dla $k = 0$ druga seria daje $-\frac{\pi}{3}$ – poza przedziałem $[0,\; 2\pi]$. Dla $k = 1$: $-\frac{\pi}{3} + 2\pi = \frac{5\pi}{3}$ leży w przedziale, a $\frac{\pi}{3} + 2\pi = \frac{7\pi}{3}$ – już nie.'
    state: { c: 0.5, pokaz: 3, k: 1 }
  - title: 'Sprawdź: cos x = −1'
    text: 'Ile punktów wspólnych z okręgiem ma prosta $x = -1$ i ile rozwiązań ma równanie $\cos x = -1$ w przedziale $[0,\; 2\pi]$? Odpowiedz, zanim przejdziesz dalej.'
    state: { c: 0.5, pokaz: 3, k: 1 }
  - title: 'Odpowiedź: jedna seria'
    text: 'Prosta $x = -1$ dotyka okręgu tylko w skrajnym lewym punkcie – oba punkty zlały się w jeden. Zostaje jedna seria $x = \pi + 2k\pi$, a w $[0,\; 2\pi]$ jedno rozwiązanie $\pi$. Razem z poprzednimi: $\frac{\pi}{3}$, $\pi$, $\frac{5\pi}{3}$.'
    focus: okrag
    state: { c: -1, pokaz: 3, k: 0 }
  - title: 'Sprawdź: a gdyby t = 3/2?'
    text: 'Gdyby równanie pomocnicze dało $t = \cos x = \frac{3}{2}$, ile rozwiązań miałoby równanie $\cos x = \frac{3}{2}$?'
    state: { c: -1, pokaz: 3, k: 0 }
  - title: 'Odpowiedź: żadnego'
    text: 'Prosta $x = \frac{3}{2}$ leży na prawo od okręgu i nie ma z nim punktów wspólnych. Dlatego przy podstawieniu $t = \cos x$ od razu zapisujemy warunek $t \in [-1,\; 1]$.'
    state: { c: 1.5, pokaz: 3, k: 0 }
parts:
  - id: okrag
    name: Okrąg jednostkowy
    text: 'Dwa punkty przecięcia to dwie serie; punkt styczności – jedna; prosta obok okręgu – brak rozwiązań.'
  - id: prosta
    name: Prosta x = c
    text: 'Punkty okręgu o pierwszej współrzędnej $c$ – kąty, których cosinus wynosi $c$.'
  - id: seria-1
    name: Pierwsza seria
    text: 'Kąt $x_0$ i jego pełne obroty: $x_0 + 2k\pi$.'
  - id: seria-2
    name: Druga seria
    text: 'Odbicie w osi $OX$: $-x_0 + 2k\pi$.'
  - id: wykres
    name: Wykres cosinusa
    text: 'Każde przecięcie fali z prostą $y = c$ to jedno rozwiązanie.'
  - id: okres
    name: Okres 2π
    text: 'Odstęp między sąsiednimi rozwiązaniami tej samej serii.'
```

```derivation
title: 'Przykład przekrojowy 1: Równanie trygonometryczne w mierze łukowej'
intro: 'Rozwiąż w zbiorze liczb rzeczywistych równanie $\cos(2x) + \sin\left(\frac{\pi}{2} - x\right) = 0$, a następnie wypisz wszystkie rozwiązania należące do przedziału $x \in [0,\; 2\pi]$.'
idea: 'Wzór redukcyjny zamienia $\sin\left(\frac{\pi}{2} - x\right)$ na $\cos x$, a wzór $\cos(2x) = 2\cos^2 x - 1$ – kąt podwojony na pojedynczy. Zostaje równanie kwadratowe z $t = \cos x$. Ale $t$ to pierwsza współrzędna punktu na okręgu, więc $t \in [-1;\, 1]$. Każde dopuszczalne $t$ daje osobny przypadek ze swoimi seriami ($k \in \mathbb{Z}$).'
parts:
  - label: 'Równanie kwadratowe z $t = \cos x$'
    task: '\cos(2x) + \sin\left(\frac{\pi}{2} - x\right) = 0'
    steps:
      - eq: '\cos(2x) + \sin\left(\frac{\pi}{2} - x\right) = 0'
        op: 'Zamieniamy $\sin\left(\frac{\pi}{2} - x\right)$ na $\cos x$'
        why: 'Kąty $x$ i $\frac{\pi}{2} - x$ dopełniają się do kąta prostego, a w trójkącie prostokątnym sinus jednego kąta ostrego to cosinus drugiego. Ta tożsamość zachodzi dla każdego $x \in \mathbb{R}$.'
      - eq: '\cos(2x) + \cos x = 0'
        op: 'Zamieniamy $\cos(2x)$ na $2\cos^2 x - 1$'
        why: 'Z trzech postaci wzoru na $\cos(2x)$ wybieramy tę z samym cosinusem, bo tylko on występuje w reszcie równania.'
      - eq: '2\cos^2 x + \cos x - 1 = 0'
        op: 'Podstawiamy $t = \cos x$, gdzie $t \in [-1;\, 1]$'
        why: 'Cosinus to współrzędna punktu na okręgu o promieniu $1$, więc przyjmuje wartości tylko z $[-1;\, 1]$ – pierwiastek spoza tego przedziału trzeba by odrzucić.'
      - eq: '2t^2 + t - 1 = 0'
        op: 'Liczymy wyróżnik dla $a = 2$, $b = 1$, $c = -1$'
      - eq: '\Delta = 1^2 - 4 \cdot 2 \cdot (-1) = 9, \quad \sqrt{\Delta} = 3'
        op: 'Wstawiamy do wzoru $t = \frac{-b \pm \sqrt{\Delta}}{2a}$: $t_1 = \frac{-1 - 3}{4}$, $t_2 = \frac{-1 + 3}{4}$'
        why: 'Oba pierwiastki leżą w $[-1;\, 1]$, więc oba dają rozwiązania wyjściowego równania.'
    final: 't_1 = -1 \qquad \text{lub} \qquad t_2 = \frac{1}{2}'
  - label: 'Przypadek $\cos x = -1$'
    task: '\cos x = -1'
    steps:
      - eq: '\cos x = -1'
        op: 'Szukamy punktów okręgu o pierwszej współrzędnej $-1$'
        why: 'Prosta pionowa $x = -1$ tylko dotyka okręgu – w jego skrajnym lewym punkcie, dla kąta $\pi$. Jeden punkt daje jedną serię, co pełny obrót.'
    final: 'x = \pi + 2k\pi'
  - label: 'Przypadek $\cos x = \frac{1}{2}$'
    task: '\cos x = \frac{1}{2}'
    steps:
      - eq: '\cos x = \frac{1}{2}'
        op: 'Odczytujemy dwa kąty symetryczne względem osi $OX$ i dodajemy pełne obroty'
        why: 'Prosta pionowa $x = \frac{1}{2}$ tnie okrąg w dwóch punktach: kąt $\frac{\pi}{3}$ (bo $\cos\frac{\pi}{3} = \frac{1}{2}$) i jego odbicie $-\frac{\pi}{3}$.'
    final: 'x = \frac{\pi}{3} + 2k\pi \qquad \text{lub} \qquad x = -\frac{\pi}{3} + 2k\pi'
  - label: 'Rozwiązania z przedziału $[0,\; 2\pi]$'
    task: '0 \le x \le 2\pi'
    idea: 'W każdej serii kolejne rozwiązania są co $2\pi$. Podstawiamy po kolei całkowite $k$ i zatrzymujemy się, gdy wynik wychodzi poza przedział.'
    steps:
      - eq: 'x = \pi + 2k\pi, \qquad x = \frac{\pi}{3} + 2k\pi'
        op: 'W obu seriach pasuje tylko $k = 0$'
        why: 'Dla $k = -1$ wyniki są ujemne, a dla $k = 1$ przekraczają $2\pi$.'
      - eq: 'k = 0 \implies x = \pi \quad \text{oraz} \quad x = \frac{\pi}{3}'
        op: 'Teraz trzecia seria'
      - eq: 'x = -\frac{\pi}{3} + 2k\pi'
        op: 'Tu pasuje dopiero $k = 1$'
        why: 'Dla $k = 0$ wychodzi $-\frac{\pi}{3} < 0$. Dodanie pełnego obrotu daje ten sam punkt okręgu opisany kątem dodatnim.'
      - eq: 'k = 1 \implies x = -\frac{\pi}{3} + 2\pi = \frac{5\pi}{3}'
    final: 'x \in \left\{\frac{\pi}{3},\; \pi,\; \frac{5\pi}{3}\right\}'
result: 'Równanie ma w zbiorze $\mathbb{R}$ trzy serie rozwiązań: $x = \pi + 2k\pi$, $x = \frac{\pi}{3} + 2k\pi$ oraz $x = -\frac{\pi}{3} + 2k\pi$ ($k \in \mathbb{Z}$), a w przedziale $[0,\; 2\pi]$ – dokładnie trzy rozwiązania.'
```

## Blok 2: Planimetria – twierdzenia sinusów i cosinusów oraz czworokąt na okręgu

W dowolnym trójkącie **twierdzenie cosinusów** wiąże długości wszystkich trzech boków z jednym kątem, natomiast **twierdzenie sinusów** łączy długość każdego boku z sinusem kąta naprzeciwko i średnicą okręgu opisanego ($2R$). W zadaniach z czworokątem wpisanym w okrąg bardzo skutecznym krokiem jest poprowadzenie **przekątnej**, która rozcina figurę na dwa trójkąty wpisane w ten sam okrąg. Dzięki temu w jednym zadaniu łączymy własność przeciwległych kątów z oboma twierdzeniami.

```callout
kind: zapamietaj
title: 'Nie pomyl dwóch warunków dla czworokątów związanych z okręgiem!'
text: |
  - **Czworokąt wpisany w okrąg** (wierzchołki na okręgu): sumy miar przeciwległych **kątów** są równe $180^\circ$: $\alpha + \gamma = \beta + \delta = 180^\circ$.
  - **Czworokąt opisany na okręgu** (boki styczne do okręgu): sumy długości przeciwległych **boków** są równe: $a + c = b + d$.
  - **Twierdzenie odwrotne do twierdzenia Pitagorasa:** jeśli w trójkącie o bokach $a, b, c$ zachodzi $a^2 + b^2 = c^2$, to kąt naprzeciwko boku $c$ jest kątem prostym ($90^\circ$).
```

```derivation
title: 'Przykład przekrojowy 2: Czworokąt wpisany w okrąg'
intro: 'Czworokąt $ABCD$ jest wpisany w okrąg. Wiadomo, że $\lvert AB \rvert = 3$, $\lvert BC \rvert = 5$, $\lvert AD \rvert = 5$ oraz $\sphericalangle ABC = 120^\circ$. Wyznacz długość przekątnej $AC$, promień $R$ okręgu opisanego na tym czworokącie oraz długość boku $CD$.'
idea: 'Przekątna $AC$ dzieli czworokąt na dwa trójkąty wpisane w ten sam okrąg. W $\triangle ABC$ znamy dwa boki i kąt między nimi – twierdzenie cosinusów daje $AC$, a twierdzenie sinusów promień. W czworokącie wpisanym w okrąg przeciwległe kąty sumują się do $180^\circ$, więc w $\triangle ADC$ znamy kąt przy $D$ i znowu działa twierdzenie cosinusów.'
parts:
  - label: 'Przekątna $AC$'
    task: '\lvert AC \rvert^2 = \lvert AB \rvert^2 + \lvert BC \rvert^2 - 2 \cdot \lvert AB \rvert \cdot \lvert BC \rvert \cdot \cos 120^\circ'
    steps:
      - eq: '\lvert AC \rvert^2 = 3^2 + 5^2 - 2 \cdot 3 \cdot 5 \cdot \left(-\frac{1}{2}\right)'
        op: 'Liczymy: $9 + 25 + 15$'
        why: 'Podstawiliśmy $\cos 120^\circ = -\frac{1}{2}$. Minus razy minus daje plus: $-30 \cdot \left(-\frac{1}{2}\right) = +15$ – bok naprzeciw kąta rozwartego jest dłuższy niż w trójkącie prostokątnym.'
      - eq: '\lvert AC \rvert^2 = 49'
        op: 'Pierwiastkujemy'
        why: 'Długość jest dodatnia, a $7 \cdot 7 = 49$.'
    final: '\lvert AC \rvert = 7'
  - label: 'Promień $R$'
    task: '\frac{\lvert AC \rvert}{\sin 120^\circ} = 2R'
    steps:
      - eq: '2R = \frac{7}{\frac{\sqrt{3}}{2}}'
        op: 'Mnożymy przez odwrotność $\frac{2}{\sqrt{3}}$'
        why: 'Okrąg opisany na czworokącie przechodzi przez $A$, $B$ i $C$, więc jest też okręgiem opisanym na $\triangle ABC$ – działa twierdzenie sinusów. Podstawiliśmy $\sin 120^\circ = \sin 60^\circ = \frac{\sqrt{3}}{2}$.'
      - eq: '2R = \frac{14}{\sqrt{3}}'
        op: 'Dzielimy obie strony przez $2$'
      - eq: 'R = \frac{7}{\sqrt{3}}'
        op: 'Mnożymy licznik i mianownik przez $\sqrt{3}$'
        why: 'To mnożenie przez $1$, a $\sqrt{3} \cdot \sqrt{3} = 3$ usuwa pierwiastek z mianownika.'
    final: 'R = \frac{7\sqrt{3}}{3}'
  - label: 'Bok $CD$'
    task: '\lvert AC \rvert^2 = \lvert AD \rvert^2 + \lvert CD \rvert^2 - 2 \cdot \lvert AD \rvert \cdot \lvert CD \rvert \cdot \cos\sphericalangle ADC'
    steps:
      - text: 'W czworokącie wpisanym w okrąg przeciwległe kąty sumują się do $180^\circ$, więc $\sphericalangle ADC = 180^\circ - 120^\circ = 60^\circ$. Oznaczamy $\lvert CD \rvert = x > 0$:'
        eq: '7^2 = 5^2 + x^2 - 2 \cdot 5 \cdot x \cdot \frac{1}{2}'
        op: 'Liczymy: $7^2 = 49$, $5^2 = 25$, $2 \cdot 5 \cdot \frac{1}{2} = 5$'
        why: 'Kąty $\sphericalangle ABC$ i $\sphericalangle ADC$ są wpisane w okrąg i oparte na łukach, które razem dają cały okrąg. Każdy jest połową swojego kąta środkowego, a te dwa kąty środkowe sumują się do $360^\circ$. Podstawiliśmy $\cos 60^\circ = \frac{1}{2}$.'
      - eq: '49 = 25 + x^2 - 5x'
        op: 'Odejmujemy $49$ od obu stron i porządkujemy'
      - eq: 'x^2 - 5x - 24 = 0'
        op: 'Rozkładamy na czynniki'
        why: 'Szukamy dwóch liczb o sumie $-5$ i iloczynie $-24$: to $-8$ i $3$.'
      - eq: '(x - 8)(x + 3) = 0'
        op: 'Wybieramy pierwiastek dodatni'
        why: 'Iloczyn jest zerem dla $x = 8$ albo $x = -3$, ale długość boku musi być dodatnia, więc $-3$ odrzucamy.'
    final: '\lvert CD \rvert = 8'
```

## Blok 3: Ciągi rekurencyjne, granice ciągów i szereg geometryczny

**Ciąg rekurencyjny** to ciąg określony przepisem wiążącym kolejny wyraz $a_{n+1}$ z poprzednim wyrazem $a_n$, a jego **monotoniczność** (czy stale rośnie, czy maleje) sprawdzamy znakiem różnicy $a_{n+1} - a_n$. W obliczeniach granic pamiętaj złotą parę faktów: dla każdej stałej $a > 0$ zachodzi $\lim_{n \to \infty} \frac{1}{n} = 0$ oraz $\lim_{n \to \infty} \sqrt[n]{a} = 1$.

**Szereg geometryczny** $\sum_{n=1}^{\infty} a_1 q^{n-1}$ to nieskończona suma wyrazów ciągu geometrycznego. Zanim użyjesz wzoru na jego sumę $S = \frac{a_1}{1 - q}$, **zawsze sprawdź warunek zbieżności $\lvert q \rvert < 1$** – dla $\lvert q \rvert \ge 1$ i $a_1 \neq 0$ szereg jest rozbieżny i wzór daje fałszywy wynik.

```derivation
title: 'Przykład przekrojowy 3: Granica ciągu jako iloraz szeregu geometrycznego'
intro: 'Oblicz granicę $g = \lim_{n \to \infty} \frac{3n^2 - 4n + 1}{6n^2 + n - 5}$, a następnie zbadaj zbieżność i wyznacz sumę szeregu geometrycznego $\sum_{k=1}^{\infty} 12 \cdot g^{k - 1}$.'
idea: 'Gdy licznik i mianownik rosną bez końca, o granicy decydują najwyższe potęgi $n$ – reszta jest przy nich coraz mniej ważna. Dzielimy więc wszystko przez $n^2$. Potem $g$ staje się ilorazem szeregu, a wzór $S = \frac{a_1}{1 - q}$ wolno zastosować dopiero po sprawdzeniu $\lvert q \rvert < 1$.'
parts:
  - label: 'Granica $g$'
    task: 'g = \lim_{n \to \infty} \frac{3n^2 - 4n + 1}{6n^2 + n - 5}'
    steps:
      - eq: 'g = \lim_{n \to \infty} \frac{3n^2 - 4n + 1}{6n^2 + n - 5}'
        op: 'Dzielimy każdy wyraz licznika i mianownika przez $n^2$'
        why: 'Licznik i mianownik dążą do $+\infty$ – to symbol nieoznaczony $\left[\frac{\infty}{\infty}\right]$. Podzielenie licznika i mianownika przez tę samą liczbę $n^2 > 0$ nie zmienia ułamka, a składniki z niższymi potęgami zamienia na ułamki dążące do zera.'
      - eq: 'g = \lim_{n \to \infty} \frac{3 - \frac{4}{n} + \frac{1}{n^2}}{6 + \frac{1}{n} - \frac{5}{n^2}}'
        op: 'Przechodzimy do granicy w każdym składniku'
        why: '$\frac{1}{n} \to 0$, więc także $\frac{4}{n}$, $\frac{1}{n^2}$ i $\frac{5}{n^2}$ dążą do $0$. Granica sumy to suma granic, a granica ilorazu to iloraz granic, bo mianownik dąży do $6 \neq 0$.'
      - eq: 'g = \frac{3 - 0 + 0}{6 + 0 - 0} = \frac{3}{6}'
    final: 'g = \frac{1}{2}'
  - label: 'Suma szeregu'
    task: '\sum_{k=1}^{\infty} 12 \cdot \left(\frac{1}{2}\right)^{k - 1}'
    steps:
      - eq: 'a_1 = 12 \cdot \left(\frac{1}{2}\right)^0 = 12, \qquad q = \frac{1}{2}'
        op: 'Sprawdzamy $\lvert q \rvert < 1$ i podstawiamy do wzoru $S = \frac{a_1}{1 - q}$'
        why: 'Dla $k = 1$ wykładnik $k - 1 = 0$, a potęga zerowa daje $1$. Ponieważ $\left\lvert \frac{1}{2} \right\rvert < 1$, szereg jest zbieżny i wzór wolno stosować.'
      - eq: 'S = \frac{12}{1 - \frac{1}{2}} = \frac{12}{\frac{1}{2}}'
        op: 'Dzielenie przez $\frac{1}{2}$ to mnożenie przez $2$'
    final: 'S = 24'
```

```scene
model: matematyka/szereg-geometryczny-kwadrat
title: 'Przypomnij i sprawdź: kiedy wolno użyć S = a₁/(1 − q)?'
caption: 'Sumy częściowe szeregu o pierwszym wyrazie a₁ = 12. Pytanie pada w jednym kroku, odpowiedź – w następnym. Policz, zanim przejdziesz dalej.'
height: 470
params: { tryb: szereg, a1: 12, ile: 12, ymin: -6, ymax: 30 }
controls:
  - { id: q, label: 'Iloraz q', type: slider, min: -1.2, max: 1.2, step: 0.05, value: 0.5 }
steps:
  - title: Przypomnij – warunek i wzór
    text: 'Dla $a_1 = 12$ i $q = \frac{1}{2}$ sumy częściowe rosną do linii $S = \frac{12}{1 - \frac{1}{2}} = 24$. Wzór wolno zastosować, bo $\lvert q \rvert < 1$.'
    focus: sumy
    state: { q: 0.5 }
  - title: 'Sprawdź: q = −1/2'
    text: 'Ten sam pierwszy wyraz, ale iloraz $q = -\frac{1}{2}$. Czy szereg jest zbieżny, a jeśli tak – ile wynosi jego suma? Policz, zanim przejdziesz dalej.'
    state: { q: 0.5 }
  - title: 'Odpowiedź: 8'
    text: '$\lvert -\frac{1}{2} \rvert < 1$, więc $S = \frac{12}{1 + \frac{1}{2}} = 8$. Sumy skaczą raz nad, raz pod linią $S$ i zbliżają się do niej z obu stron.'
    focus: skladniki
    state: { q: -0.5 }
  - title: 'Sprawdź: q = 3/2'
    text: 'A dla $q = \frac{3}{2}$? Najpierw warunek, potem ewentualny wzór.'
    state: { q: -0.5 }
  - title: 'Odpowiedź: rozbieżny'
    text: '$\lvert q \rvert = \frac{3}{2} \ge 1$ – szereg jest rozbieżny, sumy uciekają poza rysunek. Wzór dałby $\frac{12}{1 - \frac{3}{2}} = -24$, czyli bzdurę.'
    focus: przedzial
    state: { q: 1.5 }
  - title: Twoja kolej
    text: 'Przesuwaj suwak $q$ i przy każdym położeniu najpierw sprawdź warunek na osi ilorazu, a dopiero potem odczytaj sumę.'
    state: { q: 0.25 }
parts:
  - id: sumy
    name: Sumy częściowe
    text: 'Punkty $S_1, S_2, \dots$ – suma pierwszych $n$ składników.'
  - id: skladniki
    name: Składniki
    text: 'Strzałki od $S_{n-1}$ do $S_n$; przy ujemnym $q$ zmieniają kierunek.'
  - id: granica
    name: Suma szeregu
    text: 'Linia $S = \frac{a_1}{1 - q}$ – tylko dla $\lvert q \rvert < 1$.'
  - id: przedzial
    name: Oś ilorazu
    text: 'Przedział zbieżności $(-1;\; 1)$; trójkąt pokazuje bieżące $q$.'
```

## Blok 4: Geometria analityczna – prosta ogólna, okrąg i wektory

**Postać ogólna prostej** $Ax + By + C = 0$ opisuje każdą prostą (łącznie z pionową) i daje natychmiastowy wzór na odległość punktu od prostej. **Postać kanoniczna okręgu** $(x - a)^2 + (y - b)^2 = r^2$ od razu odsłania środek $S(a, b)$ i promień $r$, a **wektor** $\overrightarrow{AB} = [x_B - x_A,\; y_B - y_A]$ zapisuje dokładne przesunięcie od punktu $A$ do punktu $B$. Połączmy wszystkie te narzędzia w jednym zadaniu.

```derivation
title: 'Przykład przekrojowy 4: Prosta styczna do okręgu i punkt styczności'
intro: 'Dany jest okrąg o równaniu $(x - 2)^2 + (y + 1)^2 = 25$ oraz prosta $l$ o równaniu ogólnym $3x + 4y - 27 = 0$. Ustal wzajemne położenie prostej $l$ i tego okręgu, a jeśli mają punkty wspólne – wyznacz ich współrzędne.'
idea: 'Położenie prostej względem okręgu rozstrzyga odległość środka od prostej porównana z promieniem. Gdy prosta jest styczna, promień poprowadzony do punktu styczności jest do niej prostopadły – punkt $P$ leży więc na prostej prostopadłej do $l$, przechodzącej przez środek $S$.'
parts:
  - label: 'Położenie prostej $l$'
    task: 'd(S, l) = \frac{\lvert 3 x_S + 4 y_S - 27 \rvert}{\sqrt{3^2 + 4^2}}'
    steps:
      - text: 'Z postaci kanonicznej (bo $y + 1 = y - (-1)$ oraz $r = \sqrt{25}$): $S(2, -1)$, $r = 5$.'
        eq: 'd(S, l) = \frac{\lvert 3 \cdot 2 + 4 \cdot (-1) - 27 \rvert}{\sqrt{3^2 + 4^2}}'
        op: 'Licznik: $\lvert 6 - 4 - 27 \rvert = \lvert -25 \rvert = 25$; mianownik: $\sqrt{9 + 16} = 5$'
        why: 'Wartość bezwzględna pilnuje, żeby odległość nie wyszła ujemna.'
      - eq: 'd(S, l) = \frac{25}{5} = 5'
        op: 'Porównujemy z promieniem $r = 5$'
        why: 'Prosta odległa od środka dokładnie o promień dotyka okręgu w jednym punkcie: gdyby była bliżej, przecięłaby go, gdyby dalej – minęłaby.'
    final: 'd(S, l) = r, \quad \text{prosta } l \text{ jest styczna}'
  - label: 'Prosta $k$ przez $S$, prostopadła do $l$'
    task: '4x - 3y + C = 0'
    idea: 'Prosta prostopadła do $3x + 4y - 27 = 0$ ma współczynniki zamienione miejscami i jeden znak zmieniony, bo $3 \cdot 4 + 4 \cdot (-3) = 0$.'
    steps:
      - eq: '4 \cdot 2 - 3 \cdot (-1) + C = 0'
        op: 'Liczymy $8 + 3 = 11$'
        why: 'Podstawiliśmy $S(2, -1)$ – prosta $k$ zawiera promień $SP$, więc przechodzi przez środek.'
      - eq: '11 + C = 0'
        op: 'Odejmujemy $11$ od obu stron'
      - eq: 'C = -11'
    final: '4x - 3y - 11 = 0'
  - label: 'Punkt styczności $P$'
    task: '\begin{cases} 3x + 4y = 27 \\ 4x - 3y = 11 \end{cases}'
    steps:
      - eq: '\begin{cases} 3x + 4y = 27 \\ 4x - 3y = 11 \end{cases}'
        op: 'Mnożymy pierwsze równanie przez $3$, a drugie przez $4$'
        why: 'Punkt $P$ leży na obu prostych, więc spełnia oba równania. Mnożymy tak, żeby przy $y$ stały liczby przeciwne; pomnożenie obu stron równania przez liczbę różną od zera nie zmienia jego rozwiązań.'
      - eq: '\begin{cases} 9x + 12y = 81 \\ 16x - 12y = 44 \end{cases}'
        op: 'Dodajemy równania stronami'
        why: 'Równe dodane do równych dają równe, a $12y$ i $-12y$ się znoszą.'
      - eq: '25x = 125'
        op: 'Dzielimy obie strony przez $25$'
      - eq: 'x = 5'
        op: 'Podstawiamy do $3x + 4y = 27$'
      - eq: '15 + 4y = 27'
        op: 'Odejmujemy $15$ od obu stron'
      - eq: '4y = 12'
        op: 'Dzielimy obie strony przez $4$'
      - eq: 'y = 3'
    final: 'P(5, 3)'
result: 'Prosta $l$ jest **styczna** do okręgu w punkcie $P(5, 3)$. Szybka kontrola wektorowa: wektor promienia $\overrightarrow{SP} = [5 - 2,\; 3 - (-1)] = [3, 4]$ ma długość $\sqrt{3^2 + 4^2} = 5 = r$, czyli punkt $P$ istotnie leży na okręgu.'
```

```scene
model: matematyka/prosta-i-okrag-stycznosc
title: 'Przypomnij i sprawdź: d(S, l) kontra r'
caption: 'Okrąg (x − 2)² + (y + 1)² = 25 i proste 3x + 4y + C = 0. Pytanie pada w jednym kroku, odpowiedź – w następnym; suwak C przesuwa prostą.'
height: 480
params: { tryb: okrag, a: 2, b: -1, A: 3, B: 4, xmin: -6, xmax: 10, ymin: -8, ymax: 6 }
controls:
  - { id: C, label: 'Wyraz wolny C', type: slider, min: -35, max: 35, step: 1, value: -27 }
  - { id: r, label: 'Promień r', type: slider, min: 1, max: 7, step: 1, value: 5 }
steps:
  - title: Przypomnij – styczna
    text: 'Dla $l: 3x + 4y - 27 = 0$ odległość $d(S, l) = \frac{\lvert 6 - 4 - 27 \rvert}{5} = 5 = r$ – prosta jest styczna w punkcie $(5, 3)$, jak w przykładzie 4.'
    focus: punkty-wspolne
    state: { C: -27, r: 5 }
  - title: 'Sprawdź: 3x + 4y − 17 = 0'
    text: 'Przesuwamy prostą: ile punktów wspólnych z okręgiem ma prosta $3x + 4y - 17 = 0$? Policz $d$ i porównaj z $r$, zanim przejdziesz dalej.'
    state: { C: -27, r: 5 }
  - title: 'Odpowiedź: dwa punkty'
    text: '$d = \frac{\lvert 6 - 4 - 17 \rvert}{5} = 3 < 5$ – prosta jest sieczną.'
    focus: porownanie
    state: { C: -17, r: 5 }
  - title: 'Sprawdź: druga styczna'
    text: 'Istnieje druga prosta postaci $3x + 4y + C = 0$ styczna do tego okręgu. Wyznacz $C$ z warunku $\lvert 2 + C \rvert = 25$.'
    state: { C: -17, r: 5 }
  - title: 'Odpowiedź: C = 23'
    text: '$2 + C = -25$ daje $C = -27$ (to już znamy), a $2 + C = 25$ daje $C = 23$. Punkt styczności $(-1, -5)$ leży po drugiej stronie środka.'
    state: { C: 23, r: 5 }
  - title: Twoja kolej
    text: 'Zmieniaj promień i przesuwaj prostą. Przy $r = 3$: dla jakich $C$ prosta jest rozłączna z okręgiem?'
    state: { C: -27, r: 3 }
parts:
  - id: okrag
    name: Okrąg
    text: 'Środek $S = (2, -1)$, promień $r$.'
  - id: srodek
    name: Środek S
    text: 'Od niego mierzymy odległość do prostej.'
  - id: prosta
    name: Prosta l
    text: 'Postać ogólna $3x + 4y + C = 0$.'
  - id: odleglosc
    name: Odległość d(S, l)
    text: '$\frac{\lvert 3 \cdot 2 + 4 \cdot (-1) + C \rvert}{5}$.'
  - id: promien
    name: Promień r
    text: 'Rysowany obok $d$, w tę samą stronę.'
  - id: punkty-wspolne
    name: Punkty wspólne
    text: 'Dwa, jeden albo żaden – zależnie od porównania $d$ z $r$.'
  - id: porownanie
    name: Oś porównania
    text: 'Gdzie leży $d$ względem $r$: sieczna, styczna, rozłączna.'
```

```match
title: 'Szybkie rozpoznawanie kryteriów klasy trzeciej'
task: 'Połącz każdy problem z warunkiem matematycznym, który go jednoznacznie rozstrzyga.'
pairs:
  - left: 'Prosta $l$ jest styczna do okręgu o środku $S$ i promieniu $r$'
    right: '$d(S, l) = r$'
  - left: 'Dwa okręgi o środkach $S_1, S_2$ i promieniach $r_1, r_2$ są styczne zewnętrznie'
    right: '$\lvert S_1 S_2 \rvert = r_1 + r_2$'
  - left: 'Niezerowy szereg geometryczny o ilorazie $q$ jest zbieżny'
    right: '$\lvert q \rvert < 1$'
  - left: 'Niezerowe wektory $\vec{u}$ i $\vec{v}$ są równoległe'
    right: 'Istnieje liczba $k \neq 0$ taka, że $\vec{v} = k \cdot \vec{u}$'
```

## Zadania do samodzielnego rozwiązania

Rozwiąż poniższe trzy zadania w trybie sprawdzianu otwartego (ok. 15 minut łącznie), a potem porównaj swój zapis krok po kroku ze schematem punktowania.

```reveal
title: 'Zadanie otwarte 1 (3 pkt): Ciąg rekurencyjny, monotoniczność i szereg geometryczny'
prompt: 'Ciąg $(a_n)$ jest określony rekurencyjnie dla $n \ge 1$ warunkami $a_1 = 9$ oraz $a_{n+1} = \frac{1}{3} a_n$. Oblicz wyrazy $a_2$, $a_3$ i $a_4$, wykaż monotoniczność ciągu $(a_n)$, a następnie rozstrzygnij zbieżność szeregu $\sum_{n=1}^{\infty} a_n$ i oblicz jego sumę.'
hint: 'Zapis rekurencyjny $a_{n+1} = \frac{1}{3} a_n$ definiuje ciąg geometryczny o ilorazie $q = \frac{1}{3}$. Do badania monotoniczności oblicz różnicę $a_{n+1} - a_n$ i określ jej znak dla każdego $n \ge 1$.'
idea: 'Reguła $a_{n+1} = \frac{1}{3} a_n$ mówi: każdy wyraz to poprzedni razy $\frac{1}{3}$ – to ciąg geometryczny o ilorazie $q = \frac{1}{3}$. Monotoniczność rozstrzyga znak różnicy $a_{n+1} - a_n$, a sumę – wzór $S = \frac{a_1}{1 - q}$ po sprawdzeniu, że $\lvert q \rvert < 1$.'
parts:
  - label: 'Wyrazy $a_2$, $a_3$, $a_4$'
    task: 'a_{n+1} = \frac{1}{3} a_n'
    steps:
      - eq: 'a_2 = \frac{1}{3} \cdot 9 = 3'
        op: 'Następny wyraz liczymy z poprzedniego'
        why: 'W rekurencji każdy wyraz powstaje z wyrazu tuż przed nim, a nie od razu z $a_1$.'
      - eq: 'a_3 = \frac{1}{3} \cdot 3 = 1'
        op: 'I jeszcze raz'
      - eq: 'a_4 = \frac{1}{3} \cdot 1'
    final: 'a_2 = 3, \quad a_3 = 1, \quad a_4 = \frac{1}{3}'
  - label: 'Monotoniczność'
    task: 'a_{n+1} - a_n'
    steps:
      - eq: 'a_{n+1} - a_n = \frac{1}{3} a_n - a_n'
        op: 'Redukujemy wyrazy podobne: $\frac{1}{3} - 1 = -\frac{2}{3}$'
        why: 'Za $a_{n+1}$ wstawiliśmy regułę $\frac{1}{3} a_n$. Ciąg jest malejący, gdy każdy następny wyraz jest mniejszy od poprzedniego, czyli gdy ta różnica jest ujemna dla każdego $n$.'
      - eq: 'a_{n+1} - a_n = -\frac{2}{3} a_n'
        op: 'Badamy znak'
        why: '$a_1 = 9 > 0$, a mnożenie liczby dodatniej przez dodatnie $\frac{1}{3}$ daje liczbę dodatnią – więc wszystkie wyrazy są dodatnie. Liczba ujemna $-\frac{2}{3}$ razy dodatnie $a_n$ daje wynik ujemny.'
    final: 'a_{n+1} - a_n < 0, \quad \text{ciąg ściśle malejący}'
  - label: 'Suma szeregu'
    task: 'S = \frac{a_1}{1 - q}'
    steps:
      - eq: 'S = \frac{9}{1 - \frac{1}{3}}'
        op: 'Liczymy mianownik: $1 - \frac{1}{3} = \frac{2}{3}$'
        why: 'Podstawiliśmy $a_1 = 9$, $q = \frac{1}{3}$. Ponieważ $\left\lvert \frac{1}{3} \right\rvert < 1$, szereg jest zbieżny i wzór wolno stosować.'
      - eq: 'S = \frac{9}{\frac{2}{3}}'
        op: 'Mnożymy przez odwrotność $\frac{3}{2}$'
        why: 'Dzielenie przez ułamek to mnożenie przez jego odwrotność.'
      - eq: 'S = 9 \cdot \frac{3}{2}'
    final: 'S = \frac{27}{2} = 13{,}5'
answer: |
  **Schemat punktowania (3 pkt):**
  - **1 pkt** – poprawne obliczenie wyrazów $a_2 = 3$, $a_3 = 1$, $a_4 = \frac{1}{3}$;
  - **1 pkt** – uzasadnienie, że ciąg jest malejący (np. przez wykazanie $a_{n+1} - a_n = -\frac{2}{3} a_n < 0$ z powołaniem się na $a_n > 0$);
  - **1 pkt** – jawne sprawdzenie warunku zbieżności $\lvert q \rvert = \frac{1}{3} < 1$ oraz poprawne obliczenie sumy $S = \frac{27}{2} = 13{,}5$.
```

```reveal
title: 'Zadanie otwarte 2 (3 pkt): Dwa okręgi i równoległość wektorów'
prompt: 'Dane są dwa okręgi $o_1: (x + 1)^2 + (y - 2)^2 = 16$ oraz $o_2: (x - 7)^2 + (y + 4)^2 = 36$. Wyznacz współrzędne wektora $\overrightarrow{S_1 S_2}$ łączącego środki obu okręgów, oblicz jego długość i ustal wzajemne położenie okręgów $o_1$ oraz $o_2$. Następnie sprawdź, czy wektor $\vec{v} = [-4, 3]$ jest równoległy do wektora $\overrightarrow{S_1 S_2}$.'
hint: 'Odczytaj ostrożnie znaki współrzędnych środków $S_1, S_2$ i spierwiastkuj prawe strony równań, aby otrzymać promienie $r_1, r_2$. Następnie porównaj $\lvert \overrightarrow{S_1 S_2} \rvert$ z sumą $r_1 + r_2$ oraz różnicą $\lvert r_1 - r_2 \rvert$.'
idea: 'Długość wektora łączącego środki to odległość środków – porównujemy ją z sumą i różnicą promieni. Dwa wektory są równoległe, gdy jeden jest drugim pomnożonym przez liczbę $k \neq 0$: obie współrzędne muszą dać to samo $k$.'
parts:
  - label: 'Wektor $\overrightarrow{S_1 S_2}$ i jego długość'
    task: '\overrightarrow{S_1 S_2} = [x_{S_2} - x_{S_1},\; y_{S_2} - y_{S_1}]'
    steps:
      - text: 'Z równań kanonicznych: $S_1(-1, 2)$, $r_1 = \sqrt{16} = 4$ oraz $S_2(7, -4)$, $r_2 = \sqrt{36} = 6$.'
        eq: '\overrightarrow{S_1 S_2} = [7 - (-1),\; -4 - 2] = [8, -6]'
        op: 'Liczymy długość wektora'
        why: 'Współrzędne wektora to „koniec minus początek” – o ile trzeba się przesunąć w poziomie i w pionie. $7 - (-1) = 7 + 1$, bo odjęcie liczby ujemnej to dodanie.'
      - eq: '\lvert \overrightarrow{S_1 S_2} \rvert = \sqrt{8^2 + (-6)^2} = \sqrt{64 + 36} = \sqrt{100}'
        op: 'Pierwiastkujemy'
        why: 'Przesunięcia w poziomie i w pionie to przyprostokątne, a długość wektora – przeciwprostokątna (twierdzenie Pitagorasa).'
    final: '\lvert \overrightarrow{S_1 S_2} \rvert = 10'
  - label: 'Położenie okręgów'
    task: 'r_1 + r_2 = 4 + 6'
    steps:
      - eq: 'r_1 + r_2 = 4 + 6 = 10 = \lvert \overrightarrow{S_1 S_2} \rvert'
        op: 'Odległość środków równa się sumie promieni'
        why: 'Idąc od $S_1$ do $S_2$, po $4$ jednostkach dochodzimy do brzegu pierwszego okręgu i zostaje dokładnie $6$ – promień drugiego. Okręgi tylko się dotykają z zewnątrz, mają jeden punkt wspólny.'
    final: '\text{okręgi styczne zewnętrznie}'
  - label: 'Równoległość wektora $\vec{v} = [-4, 3]$'
    task: '\vec{v} = k \cdot \overrightarrow{S_1 S_2}'
    steps:
      - eq: '[-4, 3] = [8k, -6k]'
        op: 'Porównujemy współrzędne'
        why: 'Mnożenie wektora przez $k$ mnoży każdą jego współrzędną. Wektory są równe, gdy mają równe obie współrzędne.'
      - eq: '\begin{aligned} 8k &= -4 \\ -6k &= 3 \end{aligned}'
        op: 'Dzielimy pierwsze równanie przez $8$, a drugie przez $-6$'
        why: 'Równoległość wymaga, by jedna liczba $k$ przeskalowała obie współrzędne naraz – oba równania muszą dać to samo $k$.'
    final: 'k = -\frac{1}{2}'
result: 'Oba równania dają $k = -\frac{1}{2}$, więc $\vec{v} = -\frac{1}{2}\overrightarrow{S_1 S_2}$: wektor $\vec{v}$ **jest równoległy** do $\overrightarrow{S_1 S_2}$, ale ma przeciwny zwrot (bo $k < 0$).'
answer: |
  **Schemat punktowania (3 pkt):**
  - **1 pkt** – poprawne odczytanie środków $S_1(-1, 2)$, $S_2(7, -4)$ i promieni $r_1 = 4$, $r_2 = 6$ oraz wyznaczenie $\overrightarrow{S_1 S_2} = [8, -6]$;
  - **1 pkt** – obliczenie długości $\lvert \overrightarrow{S_1 S_2} \rvert = 10$ i poprawne rozstrzygnięcie, że okręgi są styczne zewnętrznie (bo $10 = 4 + 6$);
  - **1 pkt** – poprawne sprawdzenie warunku równoległości $\vec{v} = -\frac{1}{2}\overrightarrow{S_1 S_2}$ i jednoznaczny wniosek.
```

```reveal
title: 'Zadanie otwarte 3 (3 pkt): Równanie z kątem podwojonym bez gubienia rozwiązań'
prompt: 'Rozwiąż w przedziale $x \in [0,\; 2\pi]$ równanie $\sin(2x) - \sqrt{3}\cos x = 0$, a następnie zamień najmniejsze dodatnie rozwiązanie tego równania z radianów na stopnie.'
hint: 'Zastąp $\sin(2x)$ wzorem $2\sin x \cos x$ i **wyłącz $\cos x$ przed nawias** – nigdy nie dziel równania przez $\cos x$, bo straciłoby ono rozwiązania spełniające $\cos x = 0$!'
idea: 'Wzór $\sin(2x) = 2\sin x \cos x$ daje w obu składnikach wspólny czynnik $\cos x$. Wyłączamy go przed nawias – nie dzielimy przez $\cos x$, bo zgubilibyśmy rozwiązania z $\cos x = 0$. Iloczyn jest zerem, gdy któryś czynnik jest zerem: to dwa przypadki.'
parts:
  - label: 'Postać iloczynowa'
    task: '\sin(2x) - \sqrt{3}\cos x = 0'
    steps:
      - eq: '\sin(2x) - \sqrt{3}\cos x = 0'
        op: 'Zamieniamy $\sin(2x)$ na $2\sin x \cos x$'
        why: 'Wzór na sinus kąta podwojonego jest tożsamością, więc podmiana nie zmienia zbioru rozwiązań.'
      - eq: '2\sin x \cos x - \sqrt{3}\cos x = 0'
        op: 'Wyłączamy $\cos x$ przed nawias'
        why: 'To rozdzielność mnożenia czytana od tyłu. Dzielenie przez $\cos x$ byłoby błędem: tam, gdzie $\cos x = 0$, dzielilibyśmy przez zero i stracilibyśmy te rozwiązania.'
      - eq: '\cos x \left(2\sin x - \sqrt{3}\right) = 0'
        op: 'Każdy czynnik przyrównujemy do zera; w drugim dodajemy $\sqrt{3}$ i dzielimy przez $2$'
        why: 'Iloczyn dwóch liczb jest zerem wtedy i tylko wtedy, gdy co najmniej jedna z nich jest zerem.'
    final: '\cos x = 0 \qquad \text{lub} \qquad \sin x = \frac{\sqrt{3}}{2}'
  - label: 'Przypadek $\cos x = 0$'
    task: '\cos x = 0, \quad x \in [0,\; 2\pi]'
    steps:
      - eq: '\cos x = 0'
        op: 'Szukamy punktów okręgu leżących na osi $OY$'
        why: 'Cosinus to pierwsza współrzędna punktu na okręgu. Oś $OY$ tnie okrąg na górze i na dole – w jednym obrocie to kąty $\frac{\pi}{2}$ i $\frac{3\pi}{2}$.'
    final: 'x = \frac{\pi}{2} \qquad \text{lub} \qquad x = \frac{3\pi}{2}'
  - label: 'Przypadek $\sin x = \frac{\sqrt{3}}{2}$'
    task: '\sin x = \frac{\sqrt{3}}{2}, \quad x \in [0,\; 2\pi]'
    steps:
      - eq: '\sin x = \frac{\sqrt{3}}{2}'
        op: 'Odczytujemy dwa kąty symetryczne względem osi $OY$'
        why: 'Prosta $y = \frac{\sqrt{3}}{2}$ tnie okrąg w dwóch punktach: kąt $\frac{\pi}{3}$ (bo $\sin\frac{\pi}{3} = \frac{\sqrt{3}}{2}$) i jego odbicie $\pi - \frac{\pi}{3} = \frac{2\pi}{3}$.'
    final: 'x = \frac{\pi}{3} \qquad \text{lub} \qquad x = \frac{2\pi}{3}'
  - label: 'Najmniejsze rozwiązanie w stopniach'
    task: '\frac{\pi}{3} \cdot \frac{180^\circ}{\pi}'
    steps:
      - eq: '\frac{\pi}{3} \cdot \frac{180^\circ}{\pi}'
        op: 'Skracamy $\pi$ i dzielimy $180^\circ$ przez $3$'
        why: 'Najmniejsze z czterech rozwiązań to $\frac{\pi}{3}$. Kąt półpełny to $180^\circ$, czyli $\pi$ radianów, więc ułamek $\frac{180^\circ}{\pi}$ jest równy $1$ i zmienia tylko jednostkę.'
    final: '\frac{\pi}{3}\ \text{rad} = 60^\circ'
result: 'W przedziale $[0,\; 2\pi]$ równanie ma dokładnie cztery rozwiązania: $x \in \left\{\frac{\pi}{3},\; \frac{\pi}{2},\; \frac{2\pi}{3},\; \frac{3\pi}{2}\right\}$. Najmniejsze dodatnie to $\frac{\pi}{3}\ \text{rad} = 60^\circ$.'
answer: |
  **Schemat punktowania (3 pkt):**
  - **1 pkt** – zastosowanie wzoru $\sin(2x) = 2\sin x \cos x$ i wyłączenie $\cos x$ przed nawias (bez gubienia przypadku $\cos x = 0$);
  - **1 pkt** – poprawne wyznaczenie wszystkich czterech rozwiązań w przedziale $[0,\; 2\pi]$: $\frac{\pi}{3}$, $\frac{\pi}{2}$, $\frac{2\pi}{3}$ oraz $\frac{3\pi}{2}$;
  - **1 pkt** – poprawna zamiana najmniejszego rozwiązania $\frac{\pi}{3}\ \text{rad}$ na $60^\circ$.
```

## Sprawdź się

```quiz
title: 'Sprawdzian diagnostyczny klasy trzeciej (część testowa)'
questions:
  - question: 'Ile wynosi dokładna wartość wyrażenia $\sin\frac{5\pi}{6} + \cos\frac{2\pi}{3}$?'
    options:
      - text: '$1$'
        feedback: 'Kąt $\frac{2\pi}{3}$ ($120^\circ$) leży w drugiej ćwiartce, więc jego cosinus jest ujemny ($-\frac{1}{2}$), a nie dodatni!'
      - text: '$\sqrt{3}$'
        feedback: 'Sprawdź wartości z tabeli dla kątów odniesienia: dla $\frac{5\pi}{6}$ kątem odniesienia jest $\frac{\pi}{6}$ ($30^\circ$), a dla $\frac{2\pi}{3}$ kątem odniesienia jest $\frac{\pi}{3}$ ($60^\circ$).'
      - text: '$-\frac{1}{2}$'
        feedback: 'Wartość $-\frac{1}{2}$ to sam drugi składnik $\cos\frac{2\pi}{3}$ – nie dodano wartości $\sin\frac{5\pi}{6} = \frac{1}{2}$.'
      - text: '$0$'
        correct: true
    explanation: |
      Zamieniamy oba kąty za pomocą wzorów redukcyjnych (pamiętając o znakach w drugiej ćwiartce: sinus dodatni, cosinus ujemny):

      $$
      \sin\frac{5\pi}{6} = \sin\left(\pi - \frac{\pi}{6}\right)
      $$

      $$
      \sin\frac{5\pi}{6} = \sin\frac{\pi}{6}
      $$

      $$
      \sin\frac{\pi}{6} = \frac{1}{2}
      $$

      Analogicznie wyznaczamy wartość drugiego składnika:

      $$
      \cos\frac{2\pi}{3} = \cos\left(\pi - \frac{\pi}{3}\right)
      $$

      $$
      \cos\frac{2\pi}{3} = -\cos\frac{\pi}{3}
      $$

      $$
      -\cos\frac{\pi}{3} = -\frac{1}{2}
      $$

      Dodajemy otrzymane wartości:

      $$
      \frac{1}{2} + \left(-\frac{1}{2}\right) = 0
      $$
  - question: 'Boki pewnego trójkąta mają długości $8\ \text{cm}$, $15\ \text{cm}$ oraz $17\ \text{cm}$, a w czworokącie opisanym na okręgu trzy kolejne boki mają długości $5\ \text{cm}$, $7\ \text{cm}$ oraz $9\ \text{cm}$. Które zdanie jest prawdziwe?'
    options:
      - text: 'Trójkąt jest ostrokątny, a czwarty bok czworokąta ma długość $7\ \text{cm}$.'
        feedback: 'Sprawdź sumę kwadratów dwóch krótszych boków trójkąta: $8^2 + 15^2 = 64 + 225 = 289$, co jest dokładnie równe $17^2$!'
      - text: 'Trójkąt jest prostokątny, a czwarty bok czworokąta ma długość $7\ \text{cm}$.'
        correct: true
      - text: 'Trójkąt jest prostokątny, a czwarty bok czworokąta ma długość $11\ \text{cm}$.'
        feedback: 'W czworokącie opisanym na okręgu równe są sumy **przeciwległych** boków: boki $5\ \text{cm}$ i $9\ \text{cm}$ leżą naprzeciwko siebie, więc $5 + 9 = 7 + d$, a nie $7 + 9 = 5 + d$.'
      - text: 'Trójkąt jest rozwartokątny, a czwarty bok czworokąta ma długość $3\ \text{cm}$.'
        feedback: 'Sprawdź oba warunki ponownie: $8^2 + 15^2 = 17^2$ oznacza kąt prosty, a z równości $5 + 9 = 7 + d$ dostajemy $d = 7\ \text{cm}$.'
    explanation: |
      Sprawdzamy najpierw twierdzenie odwrotne do twierdzenia Pitagorasa dla boków $8$, $15$ i $17$:

      $$
      8^2 + 15^2 = 64 + 225
      $$

      $$
      64 + 225 = 289
      $$

      $$
      17^2 = 289
      $$

      Ponieważ $8^2 + 15^2 = 17^2$, trójkąt jest **prostokątny**. Następnie dla kolejnych boków $5, 7, 9, d$ czworokąta opisanego na okręgu zapisujemy równość sum boków przeciwległych:

      $$
      5 + 9 = 7 + d
      $$

      $$
      d = 7\ \text{cm}
      $$
  - question: 'Ile wynosi granica ciągu $\lim_{n \to \infty} \left(\sqrt[n]{5} + \frac{6n - 1}{2n + 3}\right)$?'
    options:
      - text: '$4$'
        correct: true
      - text: '$3$'
        feedback: 'Dla każdej stałej dodatniej $a > 0$ granica $\lim_{n \to \infty} \sqrt[n]{a}$ wynosi $1$, a nie $0$!'
      - text: '$8$'
        feedback: 'Pierwiastek $n$-tego stopnia z liczby $5$ maleje przy rosnącym $n$ i dąży do $1$, a nie do $5$.'
      - text: '$\frac{5}{2}$'
        feedback: 'Wyznacz osobno obie granice: $\sqrt[n]{5} \to 1$ oraz $\frac{6n - 1}{2n + 3} \to \frac{6}{2} = 3$, a następnie je dodaj.'
    explanation: |
      Korzystamy z podstawowej granicy $\lim_{n \to \infty} \sqrt[n]{a} = 1$ (dla $a = 5 > 0$) oraz z podzielenia licznika i mianownika ułamka przez $n$:

      $$
      \lim_{n \to \infty} \sqrt[n]{5} = 1
      $$

      $$
      \lim_{n \to \infty} \frac{6n - 1}{2n + 3} = \lim_{n \to \infty} \frac{6 - \frac{1}{n}}{2 + \frac{3}{n}}
      $$

      Ponieważ ułamki $\frac{1}{n}$ oraz $\frac{3}{n}$ dążą do $0$, druga granica wynosi:

      $$
      \frac{6 - 0}{2 + 0} = 3
      $$

      Z twierdzenia o granicy sumy ciągów zbieżnych otrzymujemy:

      $$
      1 + 3 = 4
      $$
  - question: 'Ile wynosi odległość punktu $P(1, -2)$ od prostej $l$ o równaniu ogólnym $5x - 12y - 3 = 0$?'
    options:
      - text: '$\frac{26}{17}$'
        feedback: 'W mianowniku wzoru na odległość punktu od prostej stoi pierwiastek z sumy kwadratów $\sqrt{A^2 + B^2} = \sqrt{5^2 + (-12)^2} = 13$, a nie suma $\lvert A \rvert + \lvert B \rvert = 17$.'
      - text: '$\frac{22}{13}$'
        feedback: 'Sprawdź znak iloczynu w liczniku: $-12 \cdot (-2) = +24$, więc $5 + 24 - 3 = 26$, a nie $22$.'
      - text: '$2$'
        correct: true
      - text: '$26$'
        feedback: 'Liczba $26$ to sam licznik wzoru na odległość – zapomniano podzielić go przez mianownik $\sqrt{5^2 + (-12)^2}$, czyli przez $13$.'
    explanation: |
      Podstawiamy współrzędne punktu $P(1, -2)$ oraz współczynniki prostej $A = 5$, $B = -12$, $C = -3$ do wzoru na odległość punktu od prostej:

      $$
      d(P, l) = \frac{\lvert 5 \cdot 1 - 12 \cdot (-2) - 3 \rvert}{\sqrt{5^2 + (-12)^2}}
      $$

      $$
      d(P, l) = \frac{\lvert 5 + 24 - 3 \rvert}{\sqrt{25 + 144}}
      $$

      $$
      d(P, l) = \frac{26}{13}
      $$

      $$
      d(P, l) = 2
      $$
```

## Podsumowanie

- **Trygonometria rozszerzona:** zamiana miar opiera się na relacji $\pi\ \text{rad} = 180^\circ$. W równaniach sprowadzaj wyrazy do jednej funkcji, rozkładaj na czynniki zamiast dzielić przez funkcję niewiadomej $x$ i zapisuj wszystkie serie z okresem.
- **Planimetria zaawansowana:** twierdzenie cosinusów wiąże boki i kąt (cosinus kąta rozwartego jest ujemny), a twierdzenie sinusów łączy boki ze średnicą $2R$. W czworokącie wpisanym przeciwległe kąty dają $180^\circ$, a w opisanym równe są sumy przeciwległych boków.
- **Ciągi, granice i szeregi:** monotoniczność rekurencji badaj znakiem $a_{n+1} - a_n$, a granice ilorazów wielomianów dziel przez najwyższą potęgę $n$ ($\frac{1}{n} \to 0$, $\sqrt[n]{a} \to 1$). Wzór $S = \frac{a_1}{1 - q}$ stosuj wyłącznie dla $\lvert q \rvert < 1$.
- **Prosta ogólna, okrąg i wektory:** odległość $d(S, l)$ wobec $r$ rozstrzyga położenie prostej i okręgu, a $\lvert S_1 S_2 \rvert$ wobec $r_1 \pm r_2$ – dwóch okręgów. Wektory ($\overrightarrow{AB} = [x_B - x_A, y_B - y_A]$, $\vec{v} = k\vec{u}$) upraszczają przesunięcia i równoległość.
- **Strategia egzaminacyjna:** zawsze zaczynaj od krótkiej kontroli założeń (dziedzina, znak kąta, warunek zbieżności $\lvert q \rvert < 1$, promień $r = \sqrt{r^2}$). To one najczęściej decydują o pełnej punktacji.
