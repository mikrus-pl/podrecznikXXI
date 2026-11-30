---
title: 'Powtórka i sprawdzian klasy III: trygonometria, planimetria, granice, szeregi, okrąg i wektory'
requirements: ["I.3", "III.1", "III.2", "III.5", "III.6", "III.7", "IV.3", "IV.4", "IV.6", "IV.7", "IV.8"]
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

Podczas kartkówki z jednego działu od razu wiesz, czy masz szukać wzoru na kąt podwojony, czy równania okręgu. Na sprawdzianie rocznym i na maturze rozszerzonej zadania nie mają podpowiedzi w nagłówkach, a bardzo często jedno polecenie łączy dwa lub trzy działy naraz – na przykład okrąg z odległością punktu od prostej albo granicę ciągu ze zbieżnością szeregu geometrycznego.

Dlatego najważniejszą umiejętnością powtórkową jest **błyskawiczne odczytanie sygnału w treści zadania** i uruchomienie właściwej metody bez wpadania w najczęstsze pułapki. Poniższa mapa porządkuje wszystkie cztery bloki klasy trzeciej.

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
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/trygonometria-kata-rozwartego
    linkLabel: 'Wróć do trygonometrii kąta rozwartego'
  - label: 'Ciąg geometryczny'
    text: 'W ciągu geometrycznym zachodzi $a_{n+1} = a_n \cdot q$ oraz $a_n = a_1 \cdot q^{n - 1}$. Suma skończona $n$ pierwszych wyrazów (dla $q \neq 1$) wynosi $S_n = a_1 \cdot \frac{1 - q^n}{1 - q}$.'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/ciag-geometryczny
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
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-iv-4
    linkLabel: 'Przypomnij własności okręgu'
  - label: 'Proste równoległe i prostopadłe'
    text: 'W postaci kierunkowej proste $y = a_1 x + b_1$ i $y = a_2 x + b_2$ są równoległe dla $a_1 = a_2$ i prostopadłe dla $a_1 \cdot a_2 = -1$, przy czym postać kierunkowa nie obejmuje prostych pionowych $x = c$.'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/proste-rownolegle-i-prostopadle
    linkLabel: 'Przypomnij proste równoległe i prostopadłe'
  - label: 'Jak to się łączy z geometrią analityczną klasy trzeciej?'
    text: 'Równanie ogólne $Ax + By + C = 0$ opisuje już każdą prostą (łącznie z pionową) i daje bezpośredni wzór na odległość $d(S, l)$, dzięki któremu rozstrzygamy położenie prostej względem okręgu bez mozolnego rozwiązywania układów kwadratowych.'
```

## Blok 1: Trygonometria rozszerzona – radiany, wzory redukcyjne i równania

W równaniach trygonometrycznych celem pierwszych dwóch kroków jest zawsze **sprowadzenie wszystkich wyrazów do jednego argumentu i jednej funkcji trygonometrycznej**. Zobacz, jak łączą się w jednym zadaniu wzór redukcyjny, wzór na cosinus kąta podwojonego oraz pilnowanie dziedziny zmiennej pomocniczej $t = \cos x$.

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
steps:
  - label: 'Krok 1 – Użycie wzoru redukcyjnego'
    text: 'W drugim składniku mamy przesunięcie o $\frac{\pi}{2}$, więc funkcja sinus przechodzi na cosinus (dla $x \in \left(0, \frac{\pi}{2}\right)$ kąt $\frac{\pi}{2} - x$ leży w pierwszej ćwiartce, gdzie funkcja sinus przyjmuje wartości dodatnie, więc przed cosinusem stawiamy znak plus; tożsamość ta zachodzi dla każdego $x \in \mathbb{R}$).'
    eq: '\cos(2x) + \cos x = 0'
    op: 'Zastępujemy $\cos(2x)$ tożsamością $2\cos^2 x - 1$'
    why: 'Spośród trzech postaci wzoru na $\cos(2x)$ wybieramy dokładnie $2\cos^2 x - 1$, ponieważ drugi składnik równania zawiera wyłącznie $\cos x$.'
  - label: 'Krok 2 – Równanie z jedną funkcją cos x'
    eq: '2\cos^2 x + \cos x - 1 = 0'
    op: 'Wprowadzamy podstawienie $t = \cos x$ z koniecznym warunkiem $t \in [-1, 1]$'
    why: 'Zbiorem wartości funkcji cosinus jest przedział $[-1, 1]$, więc każdy pierwiastek równania kwadratowego spoza tego przedziału należałoby odrzucić.'
  - label: 'Krok 3 – Pomocnicze równanie kwadratowe względem t'
    eq: '2t^2 + t - 1 = 0'
    op: 'Obliczamy wyróżnik $\Delta = 1^2 - 4 \cdot 2 \cdot (-1) = 9$ i wyznaczamy pierwiastki $t_1, t_2$'
    why: 'Pierwiastek z wyróżnika wynosi $\sqrt{9} = 3$, więc dostajemy dwa wymierne rozwiązania: $\frac{-1 - 3}{4}$ oraz $\frac{-1 + 3}{4}$.'
  - label: 'Krok 4 – Rozwiązania dla zmiennej pomocniczej t'
    eq: 't_1 = -1 \quad \text{lub} \quad t_2 = \frac{1}{2}'
    note: 'Oba pierwiastki ($-1$ oraz $\frac{1}{2}$) należą do przedziału $[-1, 1]$, więc oba dają rozwiązania wyjściowego równania.'
    op: 'Wracamy do zmiennej $x$ i zapisujemy pełne serie rozwiązań dla obu równań elementarnych'
    why: 'Cosinus przyjmuje wartość $-1$ raz na okres (dla $\pi + 2k\pi$), a wartość $\frac{1}{2}$ dwa razy w okresie (w pierwszej i czwartej ćwiartce: $\frac{\pi}{3} + 2k\pi$ oraz $-\frac{\pi}{3} + 2k\pi$, gdzie $k \in \mathbb{Z}$).'
  - label: 'Krok 5 – Wszystkie rozwiązania w zbiorze liczb rzeczywistych'
    eq: 'x = \pi + 2k\pi \quad \text{lub} \quad x = \frac{\pi}{3} + 2k\pi \quad \text{lub} \quad x = -\frac{\pi}{3} + 2k\pi \quad (k \in \mathbb{Z})'
    op: 'Dobieramy kolejne liczby całkowite $k$, aby wyłowić rozwiązania leżące w przedziale $[0,\; 2\pi]$'
    why: 'Dla $k = 0$ z pierwszej i drugiej serii dostajemy $x = \pi$ oraz $x = \frac{\pi}{3}$; z trzeciej serii dla $k = 0$ dostajemy $-\frac{\pi}{3} \notin [0, 2\pi]$, ale dla $k = 1$ dostajemy $-\frac{\pi}{3} + 2\pi = \frac{5\pi}{3} \in [0, 2\pi]$.'
  - label: 'Krok 6 – Rozwiązania w przedziale od 0 do 2 pi'
    eq: 'x \in \left\{\frac{\pi}{3},\; \pi,\; \frac{5\pi}{3}\right\}'
result: 'Równanie ma nieskończenie wiele rozwiązań w zbiorze $\mathbb{R}$ opisanych trzema seriami powyżej, a w przedziale $[0,\; 2\pi]$ ma dokładnie trzy rozwiązania: $\frac{\pi}{3}$, $\pi$ oraz $\frac{5\pi}{3}$.'
```

## Blok 2: Planimetria – twierdzenia sinusów i cosinusów oraz czworokąt na okręgu

W zadaniach z czworokątem wpisanym w okrąg bardzo skutecznym krokiem jest poprowadzenie **przekątnej**, która rozcina czworokąt na dwa trójkąty wpisane w ten sam okrąg. Dzięki temu w jednym zadaniu łączymy własność przeciwległych kątów czworokąta wpisanego, twierdzenie cosinusów i twierdzenie sinusów!

```callout
kind: zapamietaj
title: 'Nie pomyl dwóch warunków dla czworokątów związanych z okręgiem!'
text: |
  - **Czworokąt wpisany w okrąg** (wierzchołki na okręgu): sumy miar przeciwległych **kątów** są równe $180^\circ$: $\alpha + \gamma = \beta + \delta = 180^\circ$.
  - **Czworokąt opisany na okręgu** (boki styczne do okręgu): sumy długości przeciwległych **boków** są równe: $a + c = b + d$.
  - **Twierdzenie odwrotne do twierdzenia Pitagorasa:** jeśli w trójkącie o bokach $a, b, c$ zachodzi $a^2 + b^2 = c^2$, to kąt naprzeciwko boku $c$ jest kątem prostym ($90^\circ$).
```

```derivation
title: 'Przykład przekrojowy 2: Czworokąt wpisany w okrąg, cosinusy i promień okręgu opisanego'
intro: 'Czworokąt $ABCD$ jest wpisany w okrąg. Wiadomo, że $\lvert AB \rvert = 3$, $\lvert BC \rvert = 5$, $\lvert AD \rvert = 5$ oraz $\sphericalangle ABC = 120^\circ$. Wyznacz długość przekątnej $AC$, promień $R$ okręgu opisanego na tym czworokącie oraz długość boku $CD$.'
steps:
  - label: 'Krok 1 – Obliczenie przekątnej AC z twierdzenia cosinusów w trójkącie ABC'
    text: 'Znamy dwa boki i kąt zawarty między nimi w trójkącie $\triangle ABC$, więc stosujemy twierdzenie cosinusów.'
    eq: '\lvert AC \rvert^2 = 3^2 + 5^2 - 2 \cdot 3 \cdot 5 \cdot \cos 120^\circ'
    op: 'Podstawiamy wartość $\cos 120^\circ = -\frac{1}{2}$ (pamiętając o znaku minus dla kąta rozwartego!)'
    why: 'Iloczyn $-30 \cdot \left(-\frac{1}{2}\right)$ daje $+15$, co zwiększa kwadrat boku naprzeciwko kąta rozwartego.'
  - label: 'Krok 2 – Kwadrat długości przekątnej AC'
    eq: '\lvert AC \rvert^2 = 9 + 25 + 15'
    op: 'Dodajemy trzy składniki po prawej stronie i wyciągamy pierwiastek (bo $\lvert AC \rvert > 0$)'
    why: 'Suma $9 + 25 + 15$ wynosi $49$, a długość odcinka musi być dodatnia, więc wybieramy $\sqrt{49} = 7$.'
  - label: 'Krok 3 – Długość przekątnej AC'
    eq: '\lvert AC \rvert = 7'
    op: 'Wyznaczamy promień $R$ okręgu opisanego z twierdzenia sinusów dla trójkąta $\triangle ABC$'
    why: 'Okrąg opisany na czworokącie $ABCD$ jest dokładnie tym samym okręgiem, który opisano na trójkącie $\triangle ABC$, więc $\frac{\lvert AC \rvert}{\sin 120^\circ} = 2R$, gdzie $\sin 120^\circ = \sin 60^\circ = \frac{\sqrt{3}}{2}$.'
  - label: 'Krok 4 – Obliczenie średnicy okręgu opisanego 2R'
    eq: '2R = \frac{7}{\frac{\sqrt{3}}{2}}'
    op: 'Zamieniamy dzielenie przez $\frac{\sqrt{3}}{2}$ na mnożenie przez $\frac{2}{\sqrt{3}}$, dzielimy obie strony przez $2$ i usuwamy niewymierność z mianownika'
    why: 'Otrzymujemy $R = \frac{7}{\sqrt{3}}$, a po pomnożeniu licznika i mianownika przez $\sqrt{3}$ dostajemy uporządkowaną postać $R = \frac{7\sqrt{3}}{3}$.'
  - label: 'Krok 5 – Promień okręgu opisanego i miara przeciwległego kąta ADC'
    eq: '\begin{aligned} R &= \frac{7\sqrt{3}}{3} \\ \sphericalangle ADC &= 180^\circ - 120^\circ = 60^\circ \end{aligned}'
    op: 'Oznaczamy $\lvert CD \rvert = x > 0$ i zapisujemy twierdzenie cosinusów dla trójkąta $\triangle ADC$'
    why: 'W trójkącie $\triangle ADC$ znamy przekątną $\lvert AC \rvert = 7$, bok $\lvert AD \rvert = 5$ oraz kąt $\sphericalangle ADC = 60^\circ$ ($\cos 60^\circ = \frac{1}{2}$).'
  - label: 'Krok 6 – Równanie kwadratowe na długość boku CD'
    eq: '7^2 = 5^2 + x^2 - 2 \cdot 5 \cdot x \cdot \frac{1}{2}'
    op: 'Upraszczamy $49 = 25 + x^2 - 5x$ i przenosimy $49$ na prawą stronę'
    why: 'Sprowadzamy równanie do postaci ogólnej trójmianu kwadratowego $x^2 - 5x - 24 = 0$.'
  - label: 'Krok 7 – Rozwiązanie równania kwadratowego i wybór dodatniego rozwiązania'
    eq: '(x - 8)(x + 3) = 0'
    note: 'Równanie ma pierwiastki $x = 8$ oraz $x = -3$. Odrzucamy wartość ujemną, ponieważ długość boku spełnia warunek $x > 0$.'
result: 'Przekątna ma długość $\lvert AC \rvert = 7$, promień okręgu opisanego wynosi $R = \frac{7\sqrt{3}}{3}$, a szukany bok ma długość $\lvert CD \rvert = 8$.'
```

## Blok 3: Ciągi rekurencyjne, granice ciągów i szereg geometryczny

Pamiętaj o złotej parze faktów dla granic ciągów: dla każdej stałej $a > 0$ zachodzi $\lim_{n \to \infty} \frac{1}{n} = 0$ oraz $\lim_{n \to \infty} \sqrt[n]{a} = 1$. Z kolei przy szeregu geometrycznym $\sum_{n=1}^{\infty} a_1 q^{n-1}$ **zawsze przed użyciem wzoru na sumę sprawdź nierówność $\lvert q \rvert < 1$** – dla $\lvert q \rvert \ge 1$ szereg (przy $a_1 \neq 0$) jest rozbieżny i wzór daje fałszywy wynik!

```derivation
title: 'Przykład przekrojowy 3: Granica ciągu wymiernego jako iloraz szeregu geometrycznego'
intro: 'Oblicz granicę $g = \lim_{n \to \infty} \frac{3n^2 - 4n + 1}{6n^2 + n - 5}$, a następnie zbadaj zbieżność i wyznacz sumę szeregu geometrycznego $\sum_{k=1}^{\infty} 12 \cdot g^{k - 1}$.'
steps:
  - label: 'Krok 1 – Rozpoznanie symbolu nieoznaczonego w granicy'
    text: 'Zarówno licznik, jak i mianownik dążą do $+\infty$, mamy więc symbol nieoznaczony $\left[\frac{\infty}{\infty}\right]$. Najwyższą potęgą zmiennej $n$ w mianowniku jest $n^2$.'
    eq: 'g = \lim_{n \to \infty} \frac{3n^2 - 4n + 1}{6n^2 + n - 5}'
    op: 'Dzielimy każdy wyraz licznika i każdy wyraz mianownika przez $n^2$'
    why: 'Ponieważ $n \ge 1$, liczba $n^2$ jest zawsze dodatnia; dzielenie przez $n^2$ zamieni składniki z niższymi potęgami $n$ na ułamki dążące do zera.'
  - label: 'Krok 2 – Postać po podzieleniu przez n^2'
    eq: 'g = \lim_{n \to \infty} \frac{3 - \frac{4}{n} + \frac{1}{n^2}}{6 + \frac{1}{n} - \frac{5}{n^2}}'
    op: 'Stosujemy twierdzenia o granicy sumy, różnicy i ilorazu ciągów zbieżnych'
    why: 'Skoro $\lim_{n \to \infty} \frac{1}{n} = 0$, to również $\frac{4}{n}$, $\frac{1}{n^2}$ oraz $\frac{5}{n^2}$ dążą do $0$, a mianownik dąży do $6 \neq 0$.'
  - label: 'Krok 3 – Wyznaczenie granicy g'
    eq: 'g = \frac{3 - 0 + 0}{6 + 0 - 0}'
    op: 'Upraszczamy ułamek $\frac{3}{6}$ do postaci nieskracalnej i sprawdzamy warunek zbieżności szeregu geometrycznego o ilorazie $q = g$'
    why: 'Otrzymujemy $g = \frac{1}{2}$. Wzór na sumę szeregu geometrycznego $S = \frac{a_1}{1 - q}$ obowiązuje wyłącznie po wykazaniu warunku $\lvert q \rvert < 1$.'
  - label: 'Krok 4 – Sprawdzenie zbieżności i podstawienie do wzoru na sumę'
    text: 'Ponieważ $\lvert q \rvert = \frac{1}{2} < 1$, szereg jest **zbieżny**. Pierwszy wyraz (dla $k = 1$) wynosi $a_1 = 12 \cdot \left(\frac{1}{2}\right)^0 = 12$.'
    eq: 'S = \frac{12}{1 - \frac{1}{2}}'
    op: 'Obliczamy $1 - \frac{1}{2} = \frac{1}{2}$ w mianowniku i zamieniamy dzielenie na mnożenie przez $2$'
    why: 'Podzielenie liczby $12$ przez $\frac{1}{2}$ daje $12 \cdot 2 = 24$.'
  - label: 'Krok 5 – Suma szeregu geometrycznego'
    eq: 'S = 24'
result: 'Granica ciągu wynosi $g = \frac{1}{2}$, badany szereg geometryczny jest zbieżny, a jego dokładna suma jest równa $24$.'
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

Na koniec przeglądu połączmy równanie ogólne prostej, odległość punktu od prostej, równanie kanoniczne okręgu oraz wektor promienia w jednym eleganckim zadaniu!

```derivation
title: 'Przykład przekrojowy 4: Położenie prostej i okręgu oraz punkt styczności'
intro: 'Dany jest okrąg o równaniu $(x - 2)^2 + (y + 1)^2 = 25$ oraz prosta $l$ o równaniu ogólnym $3x + 4y - 27 = 0$. Ustal wzajemne położenie prostej $l$ i tego okręgu, a jeśli mają punkty wspólne – wyznacz ich współrzędne.'
steps:
  - label: 'Krok 1 – Odczytanie środka i promienia okręgu'
    text: 'Z postaci kanonicznej $(x - a)^2 + (y - b)^2 = r^2$ (pamiętając, że $y + 1 = y - (-1)$ oraz $r = \sqrt{25}$) odczytujemy parametry okręgu.'
    eq: 'S(2, -1), \qquad r = 5'
    op: 'Obliczamy odległość środka $S(2, -1)$ od prostej $l: 3x + 4y - 27 = 0$'
    why: 'Porównanie odległości $d(S, l)$ z promieniem $r$ natychmiast rozstrzyga, czy prosta jest rozłączna ($d > r$), styczna ($d = r$), czy sieczna ($d < r$).'
  - label: 'Krok 2 – Podstawienie do wzoru na odległość punktu od prostej'
    eq: 'd(S, l) = \frac{\lvert 3 \cdot 2 + 4 \cdot (-1) - 27 \rvert}{\sqrt{3^2 + 4^2}}'
    op: 'Upraszczamy licznik $\lvert 6 - 4 - 27 \rvert = \lvert -25 \rvert = 25$ oraz mianownik $\sqrt{9 + 16} = 5$'
    why: 'Wartość bezwzględna w liczniku gwarantuje, że odległość wyjdzie nieujemna.'
  - label: 'Krok 3 – Porównanie odległości d(S, l) z promieniem r'
    eq: 'd(S, l) = 5'
    note: 'Ponieważ odległość $d(S, l) = 5$ jest dokładnie równa promieniowi $r = 5$, prosta $l$ jest **styczna** do okręgu i ma z nim dokładnie jeden punkt wspólny $P$.'
    op: 'Wyznaczamy prostą $k$ przechodzącą przez środek $S(2, -1)$ i prostopadłą do stycznej $l$'
    why: 'Promień poprowadzony do punktu styczności jest zawsze prostopadły do stycznej! Dla prostej $3x + 4y - 27 = 0$ każda prosta prostopadła ma postać $4x - 3y + C = 0$ (zamieniamy współczynniki $A, B$ miejscami i zmieniamy jeden znak).'
  - label: 'Krok 4 – Warunek przejścia prostej prostopadłej k przez środek S(2, -1)'
    eq: '4 \cdot 2 - 3 \cdot (-1) + C = 0'
    op: 'Obliczamy $8 + 3 = 11$ i przenosimy $11$ na prawą stronę równania'
    why: 'Wyznaczamy stałą $C = -11$, co daje pełne równanie prostej prostopadłej $k: 4x - 3y - 11 = 0$.'
  - label: 'Krok 5 – Układ równań prostych l oraz k'
    eq: '\begin{cases} 3x + 4y = 27 \\ 4x - 3y = 11 \end{cases}'
    op: 'Mnożymy pierwsze równanie przez $3$, drugie równanie przez $4$ i dodajemy je stronami'
    why: 'Składniki $+12y$ oraz $-12y$ redukują się do zera, dając równanie $25x = 125$, z którego otrzymujemy $x = 5$, a po podstawieniu $x = 5$ do pierwszego równania dostajemy $15 + 4y = 27$, czyli $y = 3$.'
  - label: 'Krok 6 – Współrzędne punktu styczności P'
    eq: 'P(5, 3)'
result: 'Prosta $l$ jest **styczna** do okręgu w punkcie $P(5, 3)$. (Szybka kontrola wektorowa: wektor promienia $\overrightarrow{SP} = [5 - 2,\; 3 - (-1)] = [3, 4]$ ma długość $\sqrt{3^2 + 4^2} = 5 = r$, czyli punkt $P$ istotnie leży na okręgu!)'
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
steps:
  - label: 'Krok 1 – Obliczenie początkowych wyrazów ciągu z rekurencji'
    text: 'Każdy kolejny wyraz otrzymujemy, mnożąc wyraz poprzedni przez $\frac{1}{3}$.'
    eq: '\begin{aligned} a_2 &= \frac{1}{3} \cdot 9 = 3 \\ a_3 &= \frac{1}{3} \cdot 3 = 1 \\ a_4 &= \frac{1}{3} \cdot 1 = \frac{1}{3} \end{aligned}'
    op: 'Badamy monotoniczność ciągu $(a_n)$, obliczając różnicę $a_{n+1} - a_n$'
    why: 'Znak różnicy $a_{n+1} - a_n$ dla dowolnego $n \ge 1$ jednoznacznie rozstrzyga, czy ciąg jest rosnący, malejący, czy stały.'
  - label: 'Krok 2 – Różnica dwóch kolejnych wyrazów ciągu'
    eq: 'a_{n+1} - a_n = \frac{1}{3} a_n - a_n'
    op: 'Redukujemy wyrazy podobne po prawej stronie i badamy znak otrzymanego wyrażenia'
    why: 'Ponieważ pierwszy wyraz $a_1 = 9$ jest dodatni, a każdy kolejny powstaje przez mnożenie przez dodatnią liczbę $\frac{1}{3}$, wszystkie wyrazy ciągu spełniają $a_n > 0$.'
  - label: 'Krok 3 – Uproszczona różnica wyrazów'
    eq: 'a_{n+1} - a_n = -\frac{2}{3} a_n'
    note: 'Ponieważ $a_n > 0$, zachodzi $-\frac{2}{3} a_n < 0$ dla każdego $n \ge 1$ – ciąg $(a_n)$ jest **ściśle malejący**.'
    op: 'Sprawdzamy warunek zbieżności szeregu geometrycznego o pierwszym wyrazie $a_1 = 9$ i ilorazie $q = \frac{1}{3}$'
    why: 'Ponieważ $\left\lvert \frac{1}{3} \right\rvert < 1$, nieskończony szereg $\sum_{n=1}^{\infty} a_n$ jest zbieżny i wolno zastosować wzór $S = \frac{a_1}{1 - q}$.'
  - label: 'Krok 4 – Podstawienie do wzoru na sumę szeregu geometrycznego'
    eq: 'S = \frac{9}{1 - \frac{1}{3}}'
    op: 'Upraszczamy mianownik $1 - \frac{1}{3} = \frac{2}{3}$ i mnożymy $9$ przez odwrotność $\frac{3}{2}$'
    why: 'Dzielenie przez ułamek zwykły zastępujemy mnożeniem przez jego odwrotność.'
  - label: 'Krok 5 – Suma szeregu'
    eq: 'S = \frac{27}{2}'
    note: 'W zapisie dziesiętnym suma wynosi $S = 13{,}5$.'
result: 'Początkowe wyrazy to $a_2 = 3$, $a_3 = 1$, $a_4 = \frac{1}{3}$; ciąg $(a_n)$ jest ściśle malejący, a szereg $\sum_{n=1}^{\infty} a_n$ jest zbieżny i ma sumę równą $13{,}5$.'
answer: |
  **Schemat punktowania (3 pkt):**
  - **1 pkt** – poprawne obliczenie wyrazów $a_2 = 3$, $a_3 = 1$, $a_4 = \frac{1}{3}$;
  - **1 pkt** – uzasadnienie, że ciąg jest malejący (np. przez wykazanie $a_{n+1} - a_n = -\frac{2}{3} a_n < 0$ z powołaniem się na $a_n > 0$);
  - **1 pkt** – jawne sprawdzenie warunku zbieżności $\lvert q \rvert = \frac{1}{3} < 1$ oraz poprawne obliczenie sumy $S = \frac{27}{2} = 13{,}5$.
```

```reveal
title: 'Zadanie otwarte 2 (3 pkt): Wzajemne położenie dwóch okręgów i równoległość wektorów'
prompt: 'Dane są dwa okręgi $o_1: (x + 1)^2 + (y - 2)^2 = 16$ oraz $o_2: (x - 7)^2 + (y + 4)^2 = 36$. Wyznacz współrzędne wektora $\overrightarrow{S_1 S_2}$ łączącego środki obu okręgów, oblicz jego długość i ustal wzajemne położenie okręgów $o_1$ oraz $o_2$. Następnie sprawdź, czy wektor $\vec{v} = [-4, 3]$ jest równoległy do wektora $\overrightarrow{S_1 S_2}$.'
hint: 'Odczytaj ostrożnie znaki współrzędnych środków $S_1, S_2$ i spierwiastkuj prawe strony równań, aby otrzymać promienie $r_1, r_2$. Następnie porównaj $\lvert \overrightarrow{S_1 S_2} \rvert$ z sumą $r_1 + r_2$ oraz różnicą $\lvert r_1 - r_2 \rvert$.'
steps:
  - label: 'Krok 1 – Środki i promienie obu okręgów'
    text: 'Z równań kanonicznych $(x - a)^2 + (y - b)^2 = r^2$ odczytujemy środki $S_1, S_2$ oraz promienie $r_1 = \sqrt{16} = 4$ i $r_2 = \sqrt{36} = 6$.'
    eq: 'S_1(-1, 2),\; r_1 = 4 \qquad \text{oraz} \qquad S_2(7, -4),\; r_2 = 6'
    op: 'Wyznaczamy współrzędne wektora $\overrightarrow{S_1 S_2}$ (koniec minus początek)'
    why: 'Długość wektora $\overrightarrow{S_1 S_2}$ jest jednocześnie odległością między środkami obu okręgów.'
  - label: 'Krok 2 – Podstawienie współrzędnych do wzoru na wektor S_1 S_2'
    eq: '\overrightarrow{S_1 S_2} = [7 - (-1),\; -4 - 2]'
    op: 'Obliczamy obie różnice we współrzędnych wektora $\overrightarrow{S_1 S_2}$'
    why: 'Zapis $7 - (-1)$ daje $7 + 1 = 8$, a różnica $-4 - 2$ wynosi $-6$.'
  - label: 'Krok 3 – Współrzędne wektora S_1 S_2'
    eq: '\overrightarrow{S_1 S_2} = [8, -6]'
    op: 'Obliczamy długość wektora $\overrightarrow{S_1 S_2}$'
    why: 'Stosujemy wzór $\lvert \vec{u} \rvert = \sqrt{u_x^2 + u_y^2}$ dla trójkąta o przyprostokątnych $8$ i $6$.'
  - label: 'Krok 4 – Odległość między środkami okręgów'
    eq: '\lvert \overrightarrow{S_1 S_2} \rvert = \sqrt{8^2 + (-6)^2}'
    note: 'Pod pierwiastkiem dostajemy $64 + 36 = 100$, więc odległość między środkami wynosi $\lvert \overrightarrow{S_1 S_2} \rvert = 10$.'
    op: 'Porównujemy odległość $10$ z sumą promieni $r_1 + r_2$'
    why: 'Suma promieni wynosi $4 + 6 = 10$, czyli dokładnie tyle samo co odległość między środkami okręgów.'
  - label: 'Krok 5 – Wniosek o położeniu okręgów i test równoległości wektorów'
    eq: '\lvert \overrightarrow{S_1 S_2} \rvert = r_1 + r_2'
    note: 'Ponieważ obie strony są równe $10$, okręgi $o_1$ oraz $o_2$ są **styczne zewnętrznie** (mają dokładnie jeden punkt wspólny).'
    op: 'Sprawdzamy, czy istnieje liczba $k \neq 0$ spełniająca warunek $\vec{v} = k \cdot \overrightarrow{S_1 S_2}$'
    why: 'Rozpisujemy warunek $[-4, 3] = [8k, -6k]$ na obie współrzędne i sprawdzamy zgodność wartości $k$.'
  - label: 'Krok 6 – Układ równań z warunku równoległości'
    eq: '\begin{aligned} 8k &= -4 \\ -6k &= 3 \end{aligned}'
    op: 'Dzielimy pierwsze równanie przez $8$, a drugie równanie przez $-6$'
    why: 'Oba równania dają dokładnie tę samą wartość skalara $k$.'
  - label: 'Krok 7 – Wspólna wartość współczynnika proporcjonalności k'
    eq: 'k = -\frac{1}{2}'
result: 'Wektor $\overrightarrow{S_1 S_2}$ ma współrzędne $[8, -6]$ i długość $10$, okręgi $o_1$ oraz $o_2$ są **styczne zewnętrznie**, a wektor $\vec{v} = [-4, 3]$ **jest równoległy** do wektora $\overrightarrow{S_1 S_2}$ (zachodzi $\vec{v} = -\frac{1}{2}\overrightarrow{S_1 S_2}$, więc wektory mają przeciwne zwroty).'
answer: |
  **Schemat punktowania (3 pkt):**
  - **1 pkt** – poprawne odczytanie środków $S_1(-1, 2)$, $S_2(7, -4)$ i promieni $r_1 = 4$, $r_2 = 6$ oraz wyznaczenie $\overrightarrow{S_1 S_2} = [8, -6]$;
  - **1 pkt** – obliczenie długości $\lvert \overrightarrow{S_1 S_2} \rvert = 10$ i poprawne rozstrzygnięcie, że okręgi są styczne zewnętrznie (bo $10 = 4 + 6$);
  - **1 pkt** – poprawne sprawdzenie warunku równoległości $\vec{v} = -\frac{1}{2}\overrightarrow{S_1 S_2}$ i jednoznaczny wniosek.
```

```reveal
title: 'Zadanie otwarte 3 (3 pkt): Równanie trygonometryczne z kątem podwojonym (bez gubienia pierwiastków!)'
prompt: 'Rozwiąż w przedziale $x \in [0,\; 2\pi]$ równanie $\sin(2x) - \sqrt{3}\cos x = 0$, a następnie zamień najmniejsze dodatnie rozwiązanie tego równania z radianów na stopnie.'
hint: 'Zastąp $\sin(2x)$ wzorem $2\sin x \cos x$ i **wyłącz $\cos x$ przed nawias** – nigdy nie dziel równania przez $\cos x$, bo straciłoby ono rozwiązania spełniające $\cos x = 0$!'
steps:
  - label: 'Krok 1 – Rozpisanie sinusa kąta podwojonego'
    text: 'Zastępujemy $\sin(2x)$ iloczynem $2\sin x \cos x$, aby w obu składnikach pojawił się wspólny czynnik $\cos x$.'
    eq: '2\sin x \cos x - \sqrt{3}\cos x = 0'
    op: 'Wyłączamy wspólny czynnik $\cos x$ przed nawias'
    why: 'Rozkład lewej strony na iloczyn gwarantuje, że nie zgubimy żadnego rozwiązania (w przeciwieństwie do nieuprawnionego dzielenia przez $\cos x$).'
  - label: 'Krok 2 – Postać iloczynowa równania'
    eq: '\cos x \left(2\sin x - \sqrt{3}\right) = 0'
    op: 'Przyrównujemy osobno każdy z dwóch czynników do zera'
    why: 'Iloczyn dwóch liczb rzeczywistych wynosi zero wtedy i tylko wtedy, gdy co najmniej jeden z tych czynników jest równy zero.'
  - label: 'Krok 3 – Rozbicie na dwa równania elementarne'
    eq: '\cos x = 0 \quad \text{lub} \quad \sin x = \frac{\sqrt{3}}{2}'
    op: 'Zapisujemy wszystkie rozwiązania każdego równania elementarnego w przedziale $[0,\; 2\pi]$'
    why: 'Funkcja cosinus zeruje się w przedziale $[0, 2\pi]$ dla $\frac{\pi}{2}$ oraz $\frac{3\pi}{2}$; funkcja sinus przyjmuje wartość $\frac{\sqrt{3}}{2}$ w pierwszej i drugiej ćwiartce, czyli dla $\frac{\pi}{3}$ oraz $\pi - \frac{\pi}{3} = \frac{2\pi}{3}$.'
  - label: 'Krok 4 – Pełny zbiór rozwiązań w przedziale od 0 do 2 pi'
    eq: 'x \in \left\{\frac{\pi}{3},\; \frac{\pi}{2},\; \frac{2\pi}{3},\; \frac{3\pi}{2}\right\}'
    op: 'Zamieniamy najmniejsze dodatnie rozwiązanie $x = \frac{\pi}{3}\ \text{rad}$ na stopnie (z relacji $\pi\ \text{rad} = 180^\circ$)'
    why: 'Mnożymy miarę w radianach przez $\frac{180^\circ}{\pi}$, aby wyrazić kąt w stopniach.'
  - label: 'Krok 5 – Zamiana radianów na stopnie'
    eq: '\frac{\pi}{3} \cdot \frac{180^\circ}{\pi} = 60^\circ'
result: 'Równanie ma w przedziale $[0,\; 2\pi]$ dokładnie cztery rozwiązania: $x \in \left\{\frac{\pi}{3},\; \frac{\pi}{2},\; \frac{2\pi}{3},\; \frac{3\pi}{2}\right\}$. Najmniejsze dodatnie rozwiązanie to $\frac{\pi}{3}\ \text{rad} = 60^\circ$.'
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

- **Trygonometria rozszerzona:** zamiana miar opiera się na relacji $\pi\ \text{rad} = 180^\circ$; w równaniach trygonometrycznych sprowadzaj wyrazy do jednej funkcji za pomocą wzorów redukcyjnych i kąta podwojonego, rozkładaj lewą stronę na czynniki zamiast dzielić przez funkcję zmiennej $x$ oraz zawsze zapisuj wszystkie serie rozwiązań z okresem.
- **Planimetria zaawansowana:** w dowolnym trójkącie twierdzenie cosinusów wiąże trzy boki i kąt (z ujemnym cosinusem dla kąta rozwartego), a twierdzenie sinusów łączy boki z promieniem okręgu opisanego $2R$; w czworokącie wpisanym sumy przeciwległych kątów wynoszą $180^\circ$, a w opisanym równe są sumy przeciwległych boków.
- **Ciągi, granice i szeregi:** dla rekurencji wyznaczaj początkowe wyrazy krok po kroku i badaj monotoniczność znakiem różnicy $a_{n+1} - a_n$; granice ilorazów wielomianów wyznaczaj przez dzielenie przez najwyższą potęgę $n$, pamiętając o $\frac{1}{n} \to 0$ oraz $\sqrt[n]{a} \to 1$, a wzór na sumę szeregu geometrycznego $S = \frac{a_1}{1 - q}$ stosuj wyłącznie po sprawdzeniu $\lvert q \rvert < 1$.
- **Prosta ogólna, okrąg i wektory:** porównanie odległości $d(S, l)$ z promieniem $r$ rozstrzyga położenie prostej i okręgu, odległość środków $\lvert S_1 S_2 \rvert$ względem $r_1 \pm r_2$ rozstrzyga położenie dwóch okręgów, a rachunek wektorowy ($\overrightarrow{AB} = [x_B - x_A, y_B - y_A]$, $\lvert \vec{u} \rvert = \sqrt{u_x^2 + u_y^2}$, $\vec{v} = k\vec{u}$) błyskawicznie rozwiązuje zadania o przesunięciach i równoległości.
- **Strategia egzaminacyjna:** zawsze zaczynaj od krótkiej kontroli założeń (dziedzina, znak kąta, warunek zbieżności $\lvert q \rvert < 1$, promień $r = \sqrt{r^2}$) – to one najczęściej decydują o pełnej punktacji.
