---
title: 'Równania trygonometryczne: jak zapisać nieskończenie wiele rozwiązań bez gubienia serii?'
requirements: ["VII.5", "VII.6"]
minutes: 45
status: szkic
goals:
  - zapiszesz pełne zbiory rozwiązań elementarnych równań z sinusem, cosinusem i tangensem w mierze łukowej bez gubienia drugiej serii,
  - rozwiążesz równania trygonometryczne z argumentem złożonym i wyłowisz wszystkie rozwiązania należące do zadanego przedziału,
  - przekształcisz równania złożone z wykorzystaniem rozkładu na czynniki, jedynki trygonometrycznej oraz wzorów na kąt podwojony, sumę i różnicę kątów,
  - skontrolujesz dziedzinę równania z tangensem oraz ograniczenie zbioru wartości przy metodzie podstawiania, aby uniknąć rozwiązań fałszywych i utraconych.
keywords: [równania trygonometryczne, serie rozwiązań, okresowość funkcji trygonometrycznych, równanie elementarne, wzór na kąt podwojony, dziedzina tangensa, metoda podstawiania]
---

## Dlaczego równanie trygonometryczne ma nieskończenie wiele rozwiązań?

W elektrotechnice, akustyce i astronomii nieustannie pytamy, **w jakich chwilach zjawisko cykliczne osiąga zadaną wartość** – na przykład kiedy napięcie prądu przemiennego sięga połowy maksimum albo kiedy satelita mija wybrany punkt orbity. Wyobraź sobie wagonik diabelskiego młyna o promieniu $1$, kręcący się jednostajnie wokół osi na wysokości $0$. Pozycję wagonika opisujemy kątem obrotu $x$ (w radianach), więc jego wysokość względem osi wynosi dokładnie $\sin x$.

Zadaj sobie proste pytanie: **dla jakich kątów obrotu $x$ wagonik znajduje się na połowie maksymalnej wysokości nad osią**, czyli spełnia równanie $\sin x = \frac{1}{2}$? W trakcie jednego pełnego obrotu od $0$ do $2\pi$ wagonik osiąga tę wysokość **dwa razy**:

- pierwszy raz podczas wznoszenia w pierwszej ćwiartce, dla kąta $x = \frac{\pi}{6}$ (czyli $30^\circ$),
- drugi raz podczas opadania w drugiej ćwiartce, dla kąta $x = \pi - \frac{\pi}{6} = \frac{5\pi}{6}$ (czyli $150^\circ$).

Koło jednak kręci się dalej. Po dodaniu (lub odjęciu) każdego pełnego obrotu $2\pi$ wagonik wraca dokładnie do obu tych miejsc. Zamiast dwóch pojedynczych liczb równanie $\sin x = \frac{1}{2}$ ma więc **dwie nieskończone serie rozwiązań** (czyli całe rodziny liczb zapisane jednym wzorem z całkowitym parametrem $k \in \mathbb{Z}$):

$$
x = \frac{\pi}{6} + 2k\pi \qquad \text{lub} \qquad x = \frac{5\pi}{6} + 2k\pi, \qquad k \in \mathbb{Z}
$$

To właśnie odróżnia równania trygonometryczne od równań kwadratowych. Funkcje $\sin x$, $\cos x$ i $\operatorname{tg} x$ cechuje **okresowość** – ich wartości powtarzają się dokładnie tak samo co stały odstęp zwany okresem ($2\pi$ dla sinusa i cosinusa, $\pi$ dla tangensa). Opanowanie równań trygonometrycznych daje pełną kontrolę nad wszystkimi seriami rozwiązań bez gubienia żadnej z nich i bez wpuszczania wartości spoza dziedziny.

Zobacz tę zależność w interaktywnej scenie na okręgu jednostkowym i na wykresie sinusa naraz.

```scene
model: matematyka/okrag-jednostkowy-i-sinusoida
title: 'sin x = ½: dwa punkty na okręgu, nieskończenie wiele na wykresie'
caption: 'Okrąg jednostkowy z prostą y = ½ i wykres sinusa w przedziale od −2π do 4π (pod okręgiem, a na szerokim ekranie obok). Suwak k przesuwa wyróżnione rozwiązania o pełne obroty.'
height: 520
params: { tryb: rownanie, funkcja: sin, c: 0.5 }
controls:
  - { id: k, label: Liczba k, type: slider, min: -1, max: 1, step: 1, value: 0 }
steps:
  - title: Połowa wysokości – pierwszy raz
    text: 'Wysokość wagonika to $\sin x$. Prosta $y = \frac{1}{2}$ zbiera wszystkie punkty na tej wysokości. Podczas wznoszenia wagonik mija ją dla $x = \frac{\pi}{6}$.'
    state: { pokaz: 1, k: 0 }
  - title: Drugi raz – przy opadaniu
    text: 'Prosta pozioma przecina okrąg w dwóch punktach symetrycznych względem osi $OY$. Drugi kąt to $\pi - \frac{\pi}{6} = \frac{5\pi}{6}$.'
    focus: seria-2
    state: { pokaz: 2, k: 0 }
  - title: Koło kręci się dalej
    text: 'Na wykresie widać kolejne obroty: ta sama prosta przecina falę co $2\pi$ w dwóch miejscach. Zielone punkty to pierwsza seria, różowe – druga.'
    state: { pokaz: 3, k: 0 }
  - title: Następny obrót
    text: 'Dla $k = 1$ dostajemy $\frac{\pi}{6} + 2\pi = \frac{13\pi}{6}$ oraz $\frac{5\pi}{6} + 2\pi = \frac{17\pi}{6}$. Na okręgu to wciąż te same dwa punkty.'
    state: { pokaz: 3, k: 1 }
  - title: Obrót wstecz
    text: 'Dla $k = -1$: $\frac{\pi}{6} - 2\pi = -\frac{11\pi}{6}$ oraz $\frac{5\pi}{6} - 2\pi = -\frac{7\pi}{6}$. Litera $k$ przebiega wszystkie liczby całkowite, dlatego rozwiązań jest nieskończenie wiele – ale serie są tylko dwie.'
    state: { pokaz: 3, k: -1 }
parts:
  - id: prosta
    name: Prosta y = ½
    text: 'Punkty o drugiej współrzędnej $\frac{1}{2}$. Przecięcia z okręgiem to kąty, których sinus wynosi $\frac{1}{2}$.'
  - id: seria-1
    name: 'Seria x = π/6 + 2kπ'
    text: 'Punkt w I ćwiartce i wszystkie jego pełne obroty.'
  - id: seria-2
    name: 'Seria x = 5π/6 + 2kπ'
    text: 'Punkt w II ćwiartce – odbicie pierwszego w osi $OY$. To tę serię najłatwiej zgubić.'
  - id: okres
    name: Dopisek + 2kπ
    text: 'Pełny obrót nie zmienia punktu na okręgu, więc nie zmienia wartości sinusa.'
  - id: wykres
    name: Wykres sinusa
    text: 'Każde przecięcie fali z prostą $y = \frac{1}{2}$ to jedno rozwiązanie.'
  - id: okrag
    name: Okrąg jednostkowy
    text: 'W jednym obrocie każdą wysokość z przedziału $(-1, 1)$ punkt osiąga dokładnie dwa razy.'
```

```recap
title: Zanim zaczniesz – przypomnij sobie wartości funkcji i rozkład na czynniki
prompt: Wybierz kartę, aby odświeżyć podstawowe fakty potrzebne do rozwiązywania równań trygonometrycznych.
tabs:
  - label: Wartości dla kątów ostrych
    text: 'Wartości dla kątów $\frac{\pi}{6}$ ($30^\circ$), $\frac{\pi}{4}$ ($45^\circ$) i $\frac{\pi}{3}$ ($60^\circ$) są punktem wyjścia w każdym równaniu: $\sin\frac{\pi}{6} = \frac{1}{2}$, $\sin\frac{\pi}{4} = \frac{\sqrt{2}}{2}$, $\sin\frac{\pi}{3} = \frac{\sqrt{3}}{2}$, a dla cosinusa kolejność tych wartości jest odwrotna. Ponadto $\operatorname{tg}\frac{\pi}{6} = \frac{\sqrt{3}}{3}$, $\operatorname{tg}\frac{\pi}{4} = 1$ oraz $\operatorname{tg}\frac{\pi}{3} = \sqrt{3}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: Wróć do trygonometrii kąta ostrego
  - label: Kąty rozwarte i jedynka trygonometryczna
    text: 'Dla każdego kąta zachodzi jedynka trygonometryczna $\sin^2 x + \cos^2 x = 1$. Ponadto dla kątów z drugiej ćwiartki sinus pozostaje dodatni ($\sin(\pi - x) = \sin x$), natomiast cosinus zmienia znak ($\cos(\pi - x) = -\cos x$).'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/trygonometria-kata-rozwartego
    linkLabel: Wróć do trygonometrii kąta rozwartego
  - label: Równanie w postaci iloczynowej
    text: 'Iloczyn dwóch wyrażeń jest równy zero wtedy i tylko wtedy, gdy co najmniej jedno z tych wyrażeń jest równe zero: $A \cdot B = 0 \iff A = 0 \text{ lub } B = 0$. Wyłączanie wspólnego czynnika przed nawias chroni przed zgubieniem rozwiązań.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-wielomianowe-w-postaci-iloczynowej
    linkLabel: Wróć do równań w postaci iloczynowej
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Każde trudniejsze równanie trygonometryczne będziemy sprowadzać do jednego lub kilku prostych równań elementarnych typu $\sin u = a$, $\cos u = a$ albo $\operatorname{tg} u = a$. Rozkład na czynniki rozbije równanie na osobne gałęzie, a znajomość wartości dla kątów ostrych i symetrii ćwiartek pozwoli zapisać wszystkie serie rozwiązań.'
```

## Elementarne równania trygonometryczne: sinus, cosinus i tangens

**Równanie elementarne** to najprostsza postać równania z jedną funkcją trygonometryczną i stałą po prawej stronie: $\sin x = a$, $\cos x = a$ lub $\operatorname{tg} x = a$. Każde z nich ma czytelną geometrię na okręgu jednostkowym, dzięki której nie musisz uczyć się wzorów na pamięć.

Sprawdź najpierw **zbiór wartości** (czyli wszystkie możliwe wyniki funkcji) oraz **dziedzinę** (czyli zbiór dozwolonych argumentów $x$, bez dzielenia przez zero):

- Funkcje $\sin x$ i $\cos x$ przyjmują wyłącznie wartości z przedziału $[-1;\, 1]$. Dlatego równania $\sin x = \frac{3}{2}$ oraz $\cos x = -1{,}2$ są **sprzeczne** – nie mają żadnych rozwiązań rzeczywistych.
- Funkcja $\operatorname{tg} x = \frac{\sin x}{\cos x}$ przyjmuje **każdą** wartość rzeczywistą ($a \in \mathbb{R}$), ale ma ograniczoną dziedzinę: nie istnieje tam, gdzie $\cos x = 0$, czyli dla $x = \frac{\pi}{2} + k\pi$ ($k \in \mathbb{Z}$).

Teraz zobacz, ile serii rozwiązań powstaje w jednym okresie dla każdej z trzech funkcji:

1. **Równanie $\sin x = a$ dla $a \in (-1;\, 1)$:** prosta pozioma $y = a$ przecina okrąg jednostkowy w dwóch punktach symetrycznych względem osi pionowej $OY$. Jeśli jeden kąt wynosi $x_0$, to drugi wynosi $\pi - x_0$, a okres sinusa to $2\pi$.
2. **Równanie $\cos x = a$ dla $a \in (-1;\, 1)$:** prosta pionowa $x = a$ przecina okrąg jednostkowy w dwóch punktach symetrycznych względem osi poziomej $OX$. Jeśli jeden kąt wynosi $x_0$, to drugi wynosi $-x_0$, a okres cosinusa to $2\pi$.
3. **Równanie $\operatorname{tg} x = a$ dla dowolnego $a \in \mathbb{R}$:** między sąsiednimi **asymptotami pionowymi** (pionowymi prostymi, do których wykres zbliża się bez końca, lecz ich nie przecina) tangens stale rośnie z okresem $\pi$. Wystarczy więc **jedna** seria $x = x_0 + k\pi$.

Sprawdź teraz w interaktywnej scenie, jak zmiana liczby $a$ zmienia liczbę punktów przecięcia prostej z okręgiem – od dwóch serii, przez jedną serię w punkcie styczności, aż po brak rozwiązań.

```scene
model: matematyka/okrag-jednostkowy-i-sinusoida
title: Równania elementarne sin x = a i cos x = a
caption: 'Sinus to współrzędna y (prosta pozioma), cosinus to współrzędna x (prosta pionowa). Suwak a ma krok 0,05, więc poza krokami przewodnika kąty są podane w przybliżeniu.'
height: 520
params: { tryb: rownanie }
controls:
  - id: funkcja
    label: Funkcja
    type: choice
    value: sin
    options: [{ value: sin, label: sin x = a }, { value: cos, label: cos x = a }]
  - { id: c, label: Liczba a, type: slider, min: -1.5, max: 1.5, step: 0.05, value: -0.7071 }
  - { id: k, label: Liczba k, type: slider, min: -1, max: 1, step: 1, value: 0 }
steps:
  - title: Sinus – prosta pozioma
    text: 'Równanie $\sin x = -\frac{\sqrt{2}}{2}$: prosta $y = a$ przecina okrąg w dwóch punktach symetrycznych względem osi $OY$. Pierwszy kąt to $x_0 = -\frac{\pi}{4}$, drugi to $\pi - x_0 = \frac{5\pi}{4}$.'
    state: { funkcja: sin, c: -0.7071, pokaz: 3, k: 0 }
  - title: Ten sam punkt, inny zapis
    text: 'Dla $k = 1$ pierwsza seria daje $-\frac{\pi}{4} + 2\pi = \frac{7\pi}{4}$. Zapisy $-\frac{\pi}{4} + 2k\pi$ i $\frac{7\pi}{4} + 2k\pi$ opisują ten sam zbiór – na okręgu to jeden punkt w IV ćwiartce.'
    state: { funkcja: sin, c: -0.7071, pokaz: 3, k: 1 }
  - title: Cosinus – prosta pionowa
    text: 'Równanie $\cos x = \frac{\sqrt{2}}{2}$: prosta $x = a$ przecina okrąg w punktach symetrycznych względem osi $OX$. Jeśli jeden kąt to $x_0 = \frac{\pi}{4}$, drugi to $-x_0$.'
    state: { funkcja: cos, c: 0.7071, pokaz: 3, k: 0 }
  - title: Liczba spoza przedziału
    text: 'Równanie $\sin x = \frac{3}{2}$: prosta leży ponad okręgiem i nie ma z nim punktów wspólnych. Zbiór wartości sinusa to $[-1, 1]$, więc równanie jest sprzeczne.'
    state: { funkcja: sin, c: 1.5, pokaz: 3, k: 0 }
  - title: Prosta styczna – jedna seria
    text: 'Dla $\sin x = 1$ oba punkty zlewają się w jeden, na samej górze okręgu. Zostaje jedna seria: $x = \frac{\pi}{2} + 2k\pi$.'
    state: { funkcja: sin, c: 1, pokaz: 3, k: 0 }
  - title: Dwie serie w jednym zapisie
    text: 'Dla $\sin x = 0$ punkty przecięcia to $0$ i $\pi$ – leżą naprzeciwko siebie, więc obie serie $2k\pi$ oraz $\pi + 2k\pi$ można zapisać razem jako $x = k\pi$.'
    state: { funkcja: sin, c: 0, pokaz: 3, k: 0 }
parts:
  - id: prosta
    name: Prosta
    text: 'Dla sinusa pozioma $y = a$, dla cosinusa pionowa $x = a$. Na wykresie zawsze pozioma $y = a$.'
  - id: seria-1
    name: Pierwsza seria
    text: 'Kąt $x_0$ i jego pełne obroty: $x_0 + 2k\pi$.'
  - id: seria-2
    name: Druga seria
    text: 'Dla sinusa $\pi - x_0 + 2k\pi$ (odbicie w osi $OY$), dla cosinusa $-x_0 + 2k\pi$ (odbicie w osi $OX$).'
  - id: okres
    name: Okres 2π
    text: 'Odstęp między sąsiednimi rozwiązaniami tej samej serii.'
  - id: wykres
    name: Wykres
    text: 'Przecięcia fali z prostą $y = a$ – ile ich jest w wybranym przedziale, tyle rozwiązań.'
  - id: okrag
    name: Okrąg jednostkowy
    text: 'Dwa punkty przecięcia to dwie serie; punkt styczności – jedna; prosta poza okręgiem – brak rozwiązań.'
```

```callout
kind: definicja
title: Rozwiązania równań elementarnych (dla k ∈ ℤ)
text: |
  Niech $x_0$ będzie jednym znanym rozwiązaniem odpowiedniego równania elementarnego. Wtedy wszystkie rozwiązania rzeczywiste mają postać:

  - **Dla sinusa** ($\sin x = a$, gdy $a \in [-1;\, 1]$):

  $$
  x = x_0 + 2k\pi \qquad \text{lub} \qquad x = \pi - x_0 + 2k\pi
  $$

  - **Dla cosinusa** ($\cos x = a$, gdy $a \in [-1;\, 1]$):

  $$
  x = x_0 + 2k\pi \qquad \text{lub} \qquad x = -x_0 + 2k\pi
  $$

  - **Dla tangensa** ($\operatorname{tg} x = a$, dla każdego $a \in \mathbb{R}$, przy warunku dziedziny $x \neq \frac{\pi}{2} + m\pi$, gdzie $m \in \mathbb{Z}$):

  $$
  x = x_0 + k\pi
  $$

  Warto również znać **przypadki szczególne**, w których dwie serie łączą się w jedną z krótszym zapisem:
  - $\sin x = 0 \iff x = k\pi$,
  - $\sin x = 1 \iff x = \frac{\pi}{2} + 2k\pi$, oraz $\sin x = -1 \iff x = -\frac{\pi}{2} + 2k\pi$,
  - $\cos x = 0 \iff x = \frac{\pi}{2} + k\pi$,
  - $\cos x = 1 \iff x = 2k\pi$, oraz $\cos x = -1 \iff x = \pi + 2k\pi$.
```

Sprawdź na konkretnym przykładzie z liczbą ujemną, jak wygodnie działają powyższe wzory. Rozważ równanie $\sin x = -\frac{\sqrt{2}}{2}$. Ponieważ sinus jest funkcją nieparzystą ($\sin(-x) = -\sin x$) i $\sin\frac{\pi}{4} = \frac{\sqrt{2}}{2}$, jako pierwsze rozwiązanie wygodnie wybrać $x_0 = -\frac{\pi}{4}$. Druga seria powstaje ze wzoru $\pi - x_0$:

$$
\pi - \left(-\frac{\pi}{4}\right) = \pi + \frac{\pi}{4} = \frac{5\pi}{4}
$$

Otrzymujemy dwie serie: $x = -\frac{\pi}{4} + 2k\pi$ oraz $x = \frac{5\pi}{4} + 2k\pi$ ($k \in \mathbb{Z}$). Zauważ, że zapis $x = \frac{7\pi}{4} + 2k\pi$ opisuje **dokładnie ten sam zbiór liczb** co $x = -\frac{\pi}{4} + 2k\pi$, ponieważ $\frac{7\pi}{4} = -\frac{\pi}{4} + 2\pi$ – oba kąty wskazują ten sam punkt w czwartej ćwiartce okręgu jednostkowego!

```callout
kind: uwaga
title: Nie zapominaj o dopisku k ∈ ℤ i sprawdź znak przy wartościach ujemnych
text: |
  1. Przy każdym zapisie serii rozwiązań zawsze dopisuj warunek $k \in \mathbb{Z}$. Bez tej informacji litera $k$ mogłaby oznaczać dowolną liczbę rzeczywistą, co całkowicie zmieniałoby zbiór rozwiązań.
  2. Dla równania $\cos x = -\frac{1}{2}$ **nie** wolno wybrać $x_0 = -\frac{\pi}{3}$, ponieważ cosinus jest funkcją parzystą i $\cos\left(-\frac{\pi}{3}\right) = +\frac{1}{2}$! Ujemną wartość cosinus przyjmuje w drugiej i trzeciej ćwiartce, więc $x_0 = \pi - \frac{\pi}{3} = \frac{2\pi}{3}$, skąd $x = \frac{2\pi}{3} + 2k\pi$ lub $x = -\frac{2\pi}{3} + 2k\pi$ ($k \in \mathbb{Z}$).
```

```match
title: Dopasuj równanie elementarne do jego zbioru rozwiązań (k ∈ ℤ)
pairs:
  - left: '$\sin x = 0$'
    right: '$x = k\pi$'
  - left: '$\cos x = 0$'
    right: '$x = \frac{\pi}{2} + k\pi$'
  - left: '$\cos x = -1$'
    right: '$x = \pi + 2k\pi$'
  - left: '$\operatorname{tg} x = 1$'
    right: '$x = \frac{\pi}{4} + k\pi$'
  - left: '$\sin x = \frac{3}{2}$'
    right: 'brak rozwiązań rzeczywistych (zbiór rozwiązań to $\emptyset$)'
```

## Argument złożony i wyławianie rozwiązań z zadanego przedziału

Z **argumentem złożonym** mamy do czynienia wtedy, gdy wewnątrz sinusa lub cosinusa zamiast samej litery $x$ stoi całe wyrażenie, na przykład $2x - \frac{\pi}{6}$. Najczęstszy błąd polega na wyliczeniu jednego kąta $x$, a dopiero potem dopisaniu $+ 2k\pi$. Sprawdź na prostym przykładzie, dlaczego taka kolejność gubi połowę rozwiązań.

Rozważ równanie $\sin(2x) = 0$. Gdyby zapisać najpierw $2x = 0$, skąd $x = 0$, i dopiero potem dopisać okres sinusa $2k\pi$, otrzymalibyśmy $x = 2k\pi$ (czyli $0,\, 2\pi,\, 4\pi,\dots$). Tymczasem dla $x = \frac{\pi}{2}$ lewa strona daje $\sin\left(2 \cdot \frac{\pi}{2}\right) = \sin\pi = 0$, a dla $x = \pi$ daje $\sin(2\pi) = 0$! Okres funkcji $\sin(2x)$ skurczył się dwukrotnie, z $2\pi$ do $\pi$.

Aby nigdy nie zgubić okresu przy argumencie złożonym, stosuj **żelazną kolejność dwóch kroków**:
1. Traktuj cały argument w nawiasie (na przykład $u = 2x - \frac{\pi}{6}$) jak jedną zmienną i **natychmiast zapisz wszystkie serie z $+ 2k\pi$** (lub $+ k\pi$ dla tangensa).
2. **Dopiero później** przekształć każde równanie na $x$ – dzieląc przy tym również człon z $k\pi$ przez współczynnik stojący przy $x$!

Zobacz, jak ten schemat działa w pełnym przykładzie z wyławianiem rozwiązań z konkretnego przedziału.

```derivation
title: 'Przykład 1: Argument złożony i rozwiązania z przedziału'
intro: 'Rozwiążemy równanie $\sin\left(2x - \frac{\pi}{6}\right) = \frac{1}{2}$ w zbiorze $\mathbb{R}$, a następnie wypiszemy wszystkie rozwiązania tego równania należące do przedziału $[0;\, 2\pi]$.'
idea: 'Cały nawias traktujemy jak jeden kąt $u = 2x - \frac{\pi}{6}$ i rozwiązujemy proste równanie $\sin u = \frac{1}{2}$. Prosta $y = \frac{1}{2}$ tnie okrąg jednostkowy w dwóch punktach symetrycznych względem osi $OY$: kąt $\frac{\pi}{6}$ i kąt $\pi - \frac{\pi}{6} = \frac{5\pi}{6}$. Każdy pełny obrót ($+2k\pi$, $k \in \mathbb{Z}$) wraca do tych samych punktów – stąd dwie serie. Dopiero z każdej z nich wyznaczamy $x$.'
parts:
  - label: 'Pierwsza seria: $u = \frac{\pi}{6} + 2k\pi$'
    task: '2x - \frac{\pi}{6} = \frac{\pi}{6} + 2k\pi'
    steps:
      - eq: '2x - \frac{\pi}{6} = \frac{\pi}{6} + 2k\pi'
        op: 'Dodajemy $\frac{\pi}{6}$ do obu stron'
        why: 'Jak na wadze: to samo dodane do obu stron zachowuje równość, a po lewej zostaje samo $2x$.'
      - eq: '2x = \frac{2\pi}{6} + 2k\pi'
        op: 'Skracamy $\frac{2\pi}{6} = \frac{\pi}{3}$'
      - eq: '2x = \frac{\pi}{3} + 2k\pi'
        op: 'Dzielimy obie strony przez $2$ – każdy składnik, także $2k\pi$'
        why: 'Dzielimy całą prawą stronę, więc każdy jej składnik: z $2k\pi$ robi się $k\pi$. Kąt $2x$ obiega okrąg dwa razy szybciej niż $x$ – gdy $2x$ zrobi pełny obrót, $x$ zrobi pół. Zostawienie $2k\pi$ zgubiłoby połowę rozwiązań.'
    final: 'x = \frac{\pi}{6} + k\pi'
  - label: 'Druga seria: $u = \frac{5\pi}{6} + 2k\pi$'
    task: '2x - \frac{\pi}{6} = \frac{5\pi}{6} + 2k\pi'
    steps:
      - eq: '2x - \frac{\pi}{6} = \frac{5\pi}{6} + 2k\pi'
        op: 'Dodajemy $\frac{\pi}{6}$ do obu stron'
      - eq: '2x = \frac{6\pi}{6} + 2k\pi = \pi + 2k\pi'
        op: 'Dzielimy obie strony przez $2$'
        why: 'Tak jak w pierwszej serii dzielimy każdy składnik: $\pi : 2 = \frac{\pi}{2}$ i $2k\pi : 2 = k\pi$.'
    final: 'x = \frac{\pi}{2} + k\pi'
  - label: 'Rozwiązania z przedziału $[0;\, 2\pi]$'
    task: '0 \le x \le 2\pi'
    idea: 'W każdej serii kolejne rozwiązania są oddalone o $\pi$. Podstawiamy po kolei całkowite $k$ i zatrzymujemy się, gdy wynik wychodzi poza przedział.'
    steps:
      - eq: 'x = \frac{\pi}{6} + k\pi'
        op: 'Pasują $k = 0$ i $k = 1$'
        why: 'Dla $k = -1$ wychodzi $-\frac{5\pi}{6} < 0$, a dla $k = 2$ już $\frac{13\pi}{6} > 2\pi$.'
      - eq: 'k = 0 \implies x = \frac{\pi}{6}, \qquad k = 1 \implies x = \frac{\pi}{6} + \pi = \frac{7\pi}{6}'
        op: 'Teraz druga seria'
      - eq: 'x = \frac{\pi}{2} + k\pi'
        op: 'Znowu pasują $k = 0$ i $k = 1$'
        why: 'Dla $k = -1$ wychodzi $-\frac{\pi}{2} < 0$, a dla $k = 2$ już $\frac{5\pi}{2} > 2\pi$.'
      - eq: 'k = 0 \implies x = \frac{\pi}{2}, \qquad k = 1 \implies x = \frac{\pi}{2} + \pi = \frac{3\pi}{2}'
    final: 'x \in \left\{\frac{\pi}{6},\, \frac{\pi}{2},\, \frac{7\pi}{6},\, \frac{3\pi}{2}\right\}'
result: 'Sprawdzenie dla $x = \frac{7\pi}{6}$: argument $2 \cdot \frac{7\pi}{6} - \frac{\pi}{6} = \frac{13\pi}{6} = 2\pi + \frac{\pi}{6}$ to pełny obrót i jeszcze $\frac{\pi}{6}$, więc sinus wynosi $\frac{1}{2}$. Na odcinku długości $2\pi$ są aż cztery rozwiązania, bo $\sin(2x)$ powtarza się dwa razy częściej niż $\sin x$.'
```

## Rozkład na czynniki, wzór na kąt podwojony i metoda podstawiania

W zadaniach rozszerzonych równanie rzadko ma od razu postać $\sin x = a$. Często łączą się w nim różne funkcje (np. $\sin(2x)$ i $\cos x$) albo różne potęgi (np. $\cos(2x)$ i $\sin x$). Pomagają tu **wzory na kąt podwojony**, które zamieniają funkcje kąta $2x$ na funkcje pojedynczego kąta $x$.

Celem przekształceń jest sprowadzenie równania do jednej z dwóch bezpiecznych sytuacji:

- **postać iloczynowa** $A(x) \cdot B(x) = 0$, która rozbija się na prostsze równania $A(x) = 0$ lub $B(x) = 0$;
- **jedna funkcja tego samego argumentu** (np. samo $\sin x$), gdzie stosujemy **metodę podstawiania** – zastępujemy $\sin x$ jedną literą $t$ (z warunkiem $t \in [-1;\, 1]$), aby rozwiązać zwykłe równanie kwadratowe.

```recap
title: Przypomnij sobie równania kwadratowe i dziedzinę przed przekształceniami złożonymi
prompt: Wybierz kartę, aby odświeżyć narzędzia algebraiczne używane w trudniejszych równaniach trygonometrycznych.
tabs:
  - label: Równanie kwadratowe i wyróżnik delta
    text: 'Równanie kwadratowe $at^2 + bt + c = 0$ ($a \neq 0$) rozwiązujemy, obliczając $\Delta = b^2 - 4ac$. Dla $\Delta > 0$ pierwiastki wynoszą $t_1 = \frac{-b - \sqrt{\Delta}}{2a}$ oraz $t_2 = \frac{-b + \sqrt{\Delta}}{2a}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Wróć do równań kwadratowych
  - label: Dziedzina równania z mianownikiem
    text: 'Jeśli w równaniu pojawia się ułamek (na przykład $\operatorname{tg} x = \frac{\sin x}{\cos x}$), przed wykonaniem jakichkolwiek mnożeń wyznaczamy dziedzinę równania: każdy mianownik musi być różny od zera.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-wymierne-i-dziedzina
    linkLabel: Wróć do równań wymiernych i dziedziny
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Gdy podstawisz $t = \sin x$ lub $t = \cos x$, otrzymasz zwykłe równanie kwadratowe. Pamiętaj jednak o dodatkowym sicie: każdą wartość $t$ leżącą poza przedziałem $[-1;\, 1]$ musisz odrzucić przed powrotem do niewiadomej $x$. Z kolei przy tangensie każdą wyliczoną serię sprawdzasz pod kątem dziedziny $\cos x \neq 0$.'
```

Zanim przejdziemy do przykładu, poznaj najgroźniejszą pułapkę w równaniach trygonometrycznych: **zakaz dzielenia obu stron przez funkcję z niewiadomą $x$**. Spójrz na równanie $\sin(2x) = \cos x$. Po zamianie $\sin(2x) = 2\sin x \cos x$ dostajemy $2\sin x \cos x = \cos x$.

Jeśli podzielisz obie strony przez $\cos x$, zostanie tylko $2\sin x = 1$ i **stracisz całą serię rozwiązań dla $\cos x = 0$** (np. dla $x = \frac{\pi}{2}$ obie strony dają $0$). Zamiast dzielić, zawsze przenoś wszystko na jedną stronę i wyłączaj wspólny czynnik przed nawias.

```derivation
title: 'Przykład 2: Sinus kąta podwojonego i rozkład na czynniki'
intro: 'Rozwiążemy równanie $\sin(2x) = \cos x$ w zbiorze liczb rzeczywistych.'
idea: 'Po lewej jest kąt $2x$, po prawej $x$ – wzór $\sin(2x) = 2\sin x \cos x$ sprowadza oba do jednego kąta. Potem wszystko przenosimy na jedną stronę i wyłączamy wspólny czynnik: iloczyn jest zerem tylko wtedy, gdy któryś czynnik jest zerem. Każdy czynnik to osobny przypadek.'
parts:
  - label: 'Sprowadzenie do iloczynu'
    task: '\sin(2x) = \cos x'
    steps:
      - eq: '\sin(2x) = \cos x'
        op: 'Zamieniamy $\sin(2x)$ na $2\sin x \cos x$'
        why: 'Wzór na sinus kąta podwojonego to tożsamość – zachodzi dla każdego $x$, więc podmiana nie zmienia zbioru rozwiązań.'
      - eq: '2\sin x \cos x = \cos x'
        op: 'Odejmujemy $\cos x$ od obu stron'
        why: 'Kusi podzielenie przez $\cos x$, ale nie wolno: dla $x = \frac{\pi}{2} + k\pi$ cosinus jest zerem, a przez zero się nie dzieli – zgubilibyśmy te rozwiązania. Odejmowanie tego samego od obu stron jest zawsze dozwolone.'
      - eq: '2\sin x \cos x - \cos x = 0'
        op: 'Wyłączamy $\cos x$ przed nawias'
        why: 'To rozdzielność mnożenia czytana od tyłu: $\cos x \cdot (2\sin x - 1) = 2\sin x \cos x - \cos x$. W drugim składniku zostaje $1$, bo $\cos x = \cos x \cdot 1$.'
      - eq: '\cos x \cdot (2\sin x - 1) = 0'
        op: 'Każdy czynnik przyrównujemy do zera'
        why: 'Iloczyn dwóch liczb jest zerem wtedy i tylko wtedy, gdy co najmniej jedna z nich jest zerem.'
      - eq: '\cos x = 0 \qquad \text{lub} \qquad 2\sin x - 1 = 0'
        op: 'W drugim równaniu dodajemy $1$ do obu stron i dzielimy przez $2$'
    final: '\cos x = 0 \qquad \text{lub} \qquad \sin x = \frac{1}{2}'
  - label: 'Przypadek $\cos x = 0$'
    task: '\cos x = 0'
    steps:
      - eq: '\cos x = 0'
        op: 'Szukamy punktów okręgu leżących na osi $OY$'
        why: 'Cosinus to pierwsza współrzędna punktu na okręgu jednostkowym. Oś $OY$ tnie okrąg na górze i na dole – w kątach $\frac{\pi}{2}$ i $\frac{3\pi}{2}$. Dzieli je dokładnie pół obrotu, więc obie serie łączą się w jedną, co $\pi$.'
    final: 'x = \frac{\pi}{2} + k\pi'
  - label: 'Przypadek $\sin x = \frac{1}{2}$'
    task: '\sin x = \frac{1}{2}'
    steps:
      - eq: '\sin x = \frac{1}{2}'
        op: 'Odczytujemy dwa kąty z jednego obrotu i dodajemy pełne obroty'
        why: 'Prosta $y = \frac{1}{2}$ tnie okrąg w dwóch punktach symetrycznych względem osi $OY$: kąt $\frac{\pi}{6}$ i kąt $\pi - \frac{\pi}{6} = \frac{5\pi}{6}$. Pełny obrót ($2k\pi$) wraca do tego samego punktu, więc każdy z nich daje serię.'
    final: 'x = \frac{\pi}{6} + 2k\pi \qquad \text{lub} \qquad x = \frac{5\pi}{6} + 2k\pi'
result: 'Równanie ma trzy serie rozwiązań: $x = \frac{\pi}{2} + k\pi$, $x = \frac{\pi}{6} + 2k\pi$ oraz $x = \frac{5\pi}{6} + 2k\pi$ ($k \in \mathbb{Z}$). Sprawdzenie w wyjściowym równaniu dla przedstawiciela każdej serii: $\sin\pi = 0 = \cos\frac{\pi}{2}$; $\sin\frac{\pi}{3} = \frac{\sqrt{3}}{2} = \cos\frac{\pi}{6}$; $\sin\frac{5\pi}{3} = -\frac{\sqrt{3}}{2} = \cos\frac{5\pi}{6}$.'
```

Sprawdź teraz drugą potężną technikę: **sprowadzenie równania do jednej funkcji i podstawienie zmiennej pomocniczej $t$**. Przypomnij sobie, że wzór na cosinus kąta podwojonego ma aż trzy równoważne postacie:

$$
\cos(2x) = \cos^2 x - \sin^2 x = 2\cos^2 x - 1 = 1 - 2\sin^2 x
$$

Wybieraj zawsze tę postać, która zgadza się z drugą funkcją obecną w równaniu! Jeśli obok $\cos(2x)$ stoi $\sin x$, wybierz $1 - 2\sin^2 x$; jeśli stoi $\cos x$, wybierz $2\cos^2 x - 1$.

```derivation
title: 'Przykład 3: Cosinus kąta podwojonego i podstawienie'
intro: 'Rozwiążemy równanie $\cos(2x) - 3\sin x + 1 = 0$ w zbiorze liczb rzeczywistych.'
idea: 'Obok $\cos(2x)$ stoi tylko $\sin x$, więc wybieramy postać $\cos(2x) = 1 - 2\sin^2 x$ – w równaniu zostaje jedna funkcja. Wtedy $\sin x$ traktujemy jak zwykłą niewiadomą $t$ i rozwiązujemy równanie kwadratowe. Ale $t = \sin x$ to współrzędna punktu na okręgu o promieniu $1$, więc musi leżeć w $[-1;\, 1]$ – każde $t$ spoza tego przedziału odrzucamy.'
parts:
  - label: 'Jedna funkcja zamiast dwóch'
    task: '\cos(2x) - 3\sin x + 1 = 0'
    steps:
      - eq: '\cos(2x) - 3\sin x + 1 = 0'
        op: 'Zamieniamy $\cos(2x)$ na $1 - 2\sin^2 x$'
        why: 'Wzór na cosinus kąta podwojonego to tożsamość, prawdziwa dla każdego $x$ – podmiana nie zmienia zbioru rozwiązań. Z trzech postaci tego wzoru wybieramy tę z samym sinusem, bo tylko on występuje w reszcie równania.'
      - eq: '1 - 2\sin^2 x - 3\sin x + 1 = 0'
        op: 'Dodajemy $1 + 1 = 2$ i porządkujemy według potęg $\sin x$'
      - eq: '-2\sin^2 x - 3\sin x + 2 = 0'
        op: 'Mnożymy obie strony przez $-1$'
        why: 'Mnożenie obu stron przez liczbę różną od zera zachowuje równość, a zero po prawej zostaje zerem. Zmieniają się tylko znaki wszystkich składników – za to przy kwadracie stoi dodatnie $2$, co ułatwia rachunki.'
    final: '2\sin^2 x + 3\sin x - 2 = 0'
  - label: 'Równanie kwadratowe z $t = \sin x$'
    task: '2t^2 + 3t - 2 = 0, \quad t \in [-1;\, 1]'
    steps:
      - eq: '2t^2 + 3t - 2 = 0'
        op: 'Liczymy wyróżnik dla $a = 2$, $b = 3$, $c = -2$'
        why: 'Po podstawieniu $t = \sin x$ (czyli $t^2 = \sin^2 x$) mamy zwykłe równanie kwadratowe. Wyróżnik $\Delta = b^2 - 4ac$ mówi, ile ma ono pierwiastków.'
      - eq: '\Delta = 3^2 - 4 \cdot 2 \cdot (-2) = 9 + 16'
        op: 'Dodajemy'
        why: 'Odejmujemy liczbę ujemną: $-4 \cdot 2 \cdot (-2) = +16$, bo minus razy minus daje plus.'
      - eq: '\Delta = 25, \quad \sqrt{\Delta} = 5'
        op: 'Wstawiamy do wzoru $t = \frac{-b \pm \sqrt{\Delta}}{2a}$: $t_1 = \frac{-3 - 5}{4}$, $t_2 = \frac{-3 + 5}{4}$'
        why: '$\Delta > 0$, więc pierwiastki są dwa. Mianownik to $2a = 2 \cdot 2 = 4$.'
    final: 't_1 = -2 \qquad \text{lub} \qquad t_2 = \frac{1}{2}'
  - label: 'Przypadek $t_1 = -2$'
    task: '\sin x = -2'
    steps:
      - eq: '\sin x = -2'
        op: 'Porównujemy z zakresem sinusa'
        why: 'Sinus to druga współrzędna punktu na okręgu o promieniu $1$, więc zawsze $-1 \le \sin x \le 1$. Prosta $y = -2$ leży pod okręgiem i nie ma z nim punktów wspólnych.'
    final: '\text{brak rozwiązań}'
  - label: 'Przypadek $t_2 = \frac{1}{2}$'
    task: '\sin x = \frac{1}{2}'
    steps:
      - eq: '\sin x = \frac{1}{2}'
        op: 'Wracamy do $x$: dwa kąty z jednego obrotu i pełne obroty'
        why: 'Odpowiedzią są kąty $x$, a nie liczba $t$. Prosta $y = \frac{1}{2}$ tnie okrąg w dwóch punktach symetrycznych względem osi $OY$: $\frac{\pi}{6}$ i $\pi - \frac{\pi}{6} = \frac{5\pi}{6}$. Każdy pełny obrót $2k\pi$ wraca do tych punktów.'
    final: 'x = \frac{\pi}{6} + 2k\pi \qquad \text{lub} \qquad x = \frac{5\pi}{6} + 2k\pi'
result: 'Równanie ma dwie serie rozwiązań: $x = \frac{\pi}{6} + 2k\pi$ oraz $x = \frac{5\pi}{6} + 2k\pi$ ($k \in \mathbb{Z}$). Sprawdzenie dla $x = \frac{\pi}{6}$: $\cos\frac{\pi}{3} - 3\sin\frac{\pi}{6} + 1 = \frac{1}{2} - \frac{3}{2} + 1 = 0$. Dla $x = \frac{5\pi}{6}$: $\cos\frac{5\pi}{3} - 3\sin\frac{5\pi}{6} + 1 = \frac{1}{2} - \frac{3}{2} + 1 = 0$.'
```

```callout
kind: wskazowka
title: Cztery kroki strategii dla dowolnego równania trygonometrycznego
text: |
  1. **Dziedzina:** jeśli w równaniu występuje $\operatorname{tg} x$ lub ułamek z funkcją trygonometryczną w mianowniku, zapisz najpierw warunek niezerowania mianownika (dla $\operatorname{tg} x$ zawsze $\cos x \neq 0$, czyli $x \neq \frac{\pi}{2} + k\pi$).
  2. **Ujednolicenie argumentów i funkcji:** użyj wzorów redukcyjnych, jedynki trygonometrycznej lub wzorów na kąt podwojony, sumę i różnicę kątów.
  3. **Rozkład lub podstawienie:** przenieś wszystko na jedną stronę i wyłącz wspólny czynnik przed nawias (NIGDY nie dziel przez $\sin x$ ani $\cos x$!) albo zastosuj podstawienie $t$ z odpowiednim ograniczeniem zbioru wartości.
  4. **Serie i przedział:** zapisz pełne serie z $k \in \mathbb{Z}$ przed dzieleniem argumentu, sprawdź zgodność z dziedziną, a jeśli zadanie podaje przedział, systematycznie sprawdź kolejne całkowite wartości $k$.
```

## Zadania do samodzielnego rozwiązania

```reveal
title: 'Zadanie 1: Argument złożony w cosinusie i rozwiązania z przedziału'
prompt: 'Rozwiąż równanie $\cos\left(2x + \frac{\pi}{3}\right) = -\frac{1}{2}$ w zbiorze liczb rzeczywistych, a następnie wyznacz wszystkie jego rozwiązania należące do przedziału $[0;\, \pi]$.'
hint: 'Pamiętaj, że cosinus jest ujemny w drugiej i trzeciej ćwiartce: $\cos\frac{2\pi}{3} = -\frac{1}{2}$ oraz $\cos\left(-\frac{2\pi}{3}\right) = -\frac{1}{2}$. Zapisz najpierw obie serie z $+ 2k\pi$ dla całego argumentu $2x + \frac{\pi}{3}$, a dopiero potem wyznacz $x$.'
idea: 'Cały nawias traktujemy jak jeden kąt $u = 2x + \frac{\pi}{3}$. Cosinus to pierwsza współrzędna punktu na okręgu, więc prosta pionowa $x = -\frac{1}{2}$ tnie okrąg w dwóch punktach symetrycznych względem osi $OX$. Ponieważ $\cos\frac{\pi}{3} = \frac{1}{2}$, a w II ćwiartce cosinus jest ujemny, pierwszy kąt to $\pi - \frac{\pi}{3} = \frac{2\pi}{3}$, a drugi – jego odbicie $-\frac{2\pi}{3}$. Po dodaniu pełnych obrotów $2k\pi$ ($k \in \mathbb{Z}$) z każdej serii wyznaczamy $x$.'
parts:
  - label: 'Pierwsza seria: $u = \frac{2\pi}{3} + 2k\pi$'
    task: '2x + \frac{\pi}{3} = \frac{2\pi}{3} + 2k\pi'
    steps:
      - eq: '2x + \frac{\pi}{3} = \frac{2\pi}{3} + 2k\pi'
        op: 'Odejmujemy $\frac{\pi}{3}$ od obu stron'
        why: 'Zabieramy to samo z obu stron – równość zostaje, a po lewej zostaje samo $2x$.'
      - eq: '2x = \frac{\pi}{3} + 2k\pi'
        op: 'Dzielimy obie strony przez $2$ – każdy składnik, także $2k\pi$'
        why: 'Kąt $2x$ obiega okrąg dwa razy szybciej niż $x$: gdy $2x$ zrobi pełny obrót, $x$ zrobi pół. Dlatego odstęp między rozwiązaniami skraca się z $2\pi$ do $\pi$.'
    final: 'x = \frac{\pi}{6} + k\pi'
  - label: 'Druga seria: $u = -\frac{2\pi}{3} + 2k\pi$'
    task: '2x + \frac{\pi}{3} = -\frac{2\pi}{3} + 2k\pi'
    steps:
      - eq: '2x + \frac{\pi}{3} = -\frac{2\pi}{3} + 2k\pi'
        op: 'Odejmujemy $\frac{\pi}{3}$ od obu stron'
        why: 'Po prawej: $-\frac{2\pi}{3} - \frac{\pi}{3} = -\frac{3\pi}{3} = -\pi$.'
      - eq: '2x = -\pi + 2k\pi'
        op: 'Dzielimy obie strony przez $2$'
    final: 'x = -\frac{\pi}{2} + k\pi'
  - label: 'Rozwiązania z przedziału $[0;\, \pi]$'
    task: '0 \le x \le \pi'
    idea: 'W każdej serii kolejne rozwiązania są oddalone o $\pi$. Podstawiamy po kolei całkowite $k$ i zatrzymujemy się, gdy wynik wychodzi poza przedział.'
    steps:
      - eq: 'x = \frac{\pi}{6} + k\pi'
        op: 'Pasuje tylko $k = 0$'
        why: 'Dla $k = -1$ wychodzi $-\frac{5\pi}{6} < 0$, a dla $k = 1$ już $\frac{7\pi}{6} > \pi$.'
      - eq: 'k = 0 \implies x = \frac{\pi}{6}'
        op: 'Teraz druga seria'
      - eq: 'x = -\frac{\pi}{2} + k\pi'
        op: 'Pasuje tylko $k = 1$'
        why: 'Dla $k = 0$ wychodzi $-\frac{\pi}{2} < 0$, a dla $k = 2$ już $\frac{3\pi}{2} > \pi$.'
      - eq: 'k = 1 \implies x = -\frac{\pi}{2} + \pi = \frac{\pi}{2}'
    final: 'x \in \left\{\frac{\pi}{6},\, \frac{\pi}{2}\right\}'
result: 'Sprawdzenie obu liczb: $\cos\left(\frac{\pi}{3} + \frac{\pi}{3}\right) = \cos\frac{2\pi}{3} = -\frac{1}{2}$ oraz $\cos\left(\pi + \frac{\pi}{3}\right) = \cos\frac{4\pi}{3} = -\frac{1}{2}$.'
```

```reveal
title: 'Zadanie 2: Równanie z tangensem – dziedzina i rozkład na czynniki'
prompt: 'Rozwiąż równanie $\operatorname{tg} x = 2\sin x$ w zbiorze liczb rzeczywistych.'
hint: 'Zacznij od wyznaczenia dziedziny funkcji tangens ($\cos x \neq 0$). Następnie zastąp $\operatorname{tg} x$ ilorazem $\frac{\sin x}{\cos x}$, pomnóż obie strony przez niezerowy mianownik $\cos x$, przenieś wszystko na lewą stronę i wyłącz wspólny czynnik $\sin x$ przed nawias.'
idea: 'Tangens to iloraz $\frac{\sin x}{\cos x}$, więc istnieje tylko dla $\cos x \neq 0$ – to dziedzina równania. Mnożymy przez $\cos x$, przenosimy wszystko na jedną stronę i wyłączamy wspólny czynnik $\sin x$. Iloczyn jest zerem, gdy któryś czynnik jest zerem – każdy daje osobny przypadek. W każdym sprawdzamy, czy rozwiązania leżą w dziedzinie.'
parts:
  - label: 'Dziedzina i postać iloczynowa'
    task: '\operatorname{tg} x = 2\sin x'
    steps:
      - label: 'Dziedzina'
        eq: '\cos x \neq 0 \iff x \neq \frac{\pi}{2} + k\pi \qquad (k \in \mathbb{Z})'
        op: 'Zapisujemy $\operatorname{tg} x$ jako $\frac{\sin x}{\cos x}$'
        why: 'Przez zero nie dzielimy, więc cosinus w mianowniku nie może być zerem. Cosinus zeruje się na górze i na dole okręgu – w $\frac{\pi}{2}$ i co pół obrotu dalej.'
      - label: 'Równanie'
        eq: '\frac{\sin x}{\cos x} = 2\sin x'
        op: 'Mnożymy obie strony przez $\cos x$'
        why: 'W dziedzinie $\cos x \neq 0$, a mnożenie obu stron przez liczbę różną od zera nie dodaje ani nie gubi rozwiązań.'
      - eq: '\sin x = 2\sin x \cos x'
        op: 'Odejmujemy $2\sin x \cos x$ od obu stron'
        why: 'Nie dzielimy przez $\sin x$: tam, gdzie $\sin x = 0$, dzielilibyśmy przez zero i zgubilibyśmy rozwiązania. Odjęcie tego samego od obu stron jest zawsze dozwolone.'
      - eq: '\sin x - 2\sin x \cos x = 0'
        op: 'Wyłączamy $\sin x$ przed nawias'
        why: 'Rozdzielność mnożenia czytana od tyłu: $\sin x \cdot (1 - 2\cos x) = \sin x - 2\sin x \cos x$. W pierwszym składniku zostaje $1$, bo $\sin x = \sin x \cdot 1$.'
      - eq: '\sin x \cdot (1 - 2\cos x) = 0'
        op: 'Każdy czynnik przyrównujemy do zera'
        why: 'Iloczyn jest zerem wtedy i tylko wtedy, gdy co najmniej jeden czynnik jest zerem.'
      - eq: '\sin x = 0 \qquad \text{lub} \qquad 1 - 2\cos x = 0'
        op: 'W drugim równaniu dodajemy $2\cos x$ do obu stron i dzielimy przez $2$'
    final: '\sin x = 0 \qquad \text{lub} \qquad \cos x = \frac{1}{2}'
  - label: 'Przypadek $\sin x = 0$'
    task: '\sin x = 0'
    steps:
      - eq: '\sin x = 0'
        op: 'Szukamy punktów okręgu na osi $OX$ i sprawdzamy dziedzinę'
        why: 'Sinus to druga współrzędna, więc $\sin x = 0$ na osi $OX$: w kątach $0$ i $\pi$, czyli co pół obrotu. Tam $\cos x = 1$ albo $\cos x = -1$ – nie zero, więc te rozwiązania leżą w dziedzinie.'
    final: 'x = k\pi'
  - label: 'Przypadek $\cos x = \frac{1}{2}$'
    task: '\cos x = \frac{1}{2}'
    steps:
      - eq: '\cos x = \frac{1}{2}'
        op: 'Odczytujemy dwa kąty symetryczne względem osi $OX$ i dodajemy pełne obroty'
        why: 'Prosta pionowa $x = \frac{1}{2}$ tnie okrąg w dwóch punktach: kąt $\frac{\pi}{3}$ (bo $\cos\frac{\pi}{3} = \frac{1}{2}$) i jego odbicie $-\frac{\pi}{3}$. Tu $\cos x = \frac{1}{2} \neq 0$, więc dziedzina jest spełniona.'
    final: 'x = \frac{\pi}{3} + 2k\pi \qquad \text{lub} \qquad x = -\frac{\pi}{3} + 2k\pi'
result: 'Rozwiązaniami są serie $x = k\pi$, $x = \frac{\pi}{3} + 2k\pi$ oraz $x = -\frac{\pi}{3} + 2k\pi$ ($k \in \mathbb{Z}$). Sprawdzenie dla $x = \frac{\pi}{3}$: lewa strona $\operatorname{tg}\frac{\pi}{3} = \sqrt{3}$, prawa $2\sin\frac{\pi}{3} = 2 \cdot \frac{\sqrt{3}}{2} = \sqrt{3}$. Dla $x = 0$ obie strony są równe $0$.'
```

```reveal
title: 'Zadanie 3: Sinus sumy i różnicy kątów'
prompt: 'Rozwiąż równanie $\sin\left(x + \frac{\pi}{6}\right) + \sin\left(x - \frac{\pi}{6}\right) = -\frac{3}{2}$ w zbiorze liczb rzeczywistych.'
hint: 'Rozpisz oba składniki po lewej stronie ze wzorów na sinus sumy i sinus różnicy kątów: $\sin(\alpha \pm \beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta$. Zauważ, które wyrazy zredukują się do zera.'
idea: 'Wzory $\sin(\alpha \pm \beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta$ rozkładają oba składniki na sinus i cosinus samego $x$. Wyrazy z $\cos x$ różnią się tylko znakiem i się zniosą – zostanie proste równanie $\sin x = a$. Prosta $y = a$ tnie okrąg w dwóch punktach, więc wyjdą dwie serie.'
parts:
  - label: 'Sprowadzenie do $\sin x = a$'
    task: '\sin\left(x + \frac{\pi}{6}\right) + \sin\left(x - \frac{\pi}{6}\right) = -\frac{3}{2}'
    steps:
      - eq: '\sin x \cos\frac{\pi}{6} + \cos x \sin\frac{\pi}{6} + \sin x \cos\frac{\pi}{6} - \cos x \sin\frac{\pi}{6} = -\frac{3}{2}'
        op: 'Redukujemy $+\cos x \sin\frac{\pi}{6}$ i $-\cos x \sin\frac{\pi}{6}$'
        why: 'Wzory na sinus sumy i różnicy to tożsamości, więc rozpisanie nie zmienia równania. Składniki z $\cos x$ to ta sama liczba raz z plusem, raz z minusem – razem dają $0$. Dwa jednakowe składniki z $\sin x$ dają ten składnik podwojony.'
      - eq: '2\sin x \cos\frac{\pi}{6} = -\frac{3}{2}'
        op: 'Podstawiamy $\cos\frac{\pi}{6} = \frac{\sqrt{3}}{2}$'
        why: '$\frac{\pi}{6}$ to $30^\circ$, a $\cos 30^\circ = \frac{\sqrt{3}}{2}$ – wartość z tabeli, wzięta z połowy trójkąta równobocznego.'
      - eq: '2\sin x \cdot \frac{\sqrt{3}}{2} = -\frac{3}{2}'
        op: 'Skracamy $2$ po lewej stronie'
      - eq: '\sqrt{3}\sin x = -\frac{3}{2}'
        op: 'Dzielimy obie strony przez $\sqrt{3}$'
        why: 'Dzielenie obu stron przez tę samą liczbę różną od zera zachowuje równość – po lewej zostaje samo $\sin x$.'
      - eq: '\sin x = -\frac{3}{2\sqrt{3}}'
        op: 'Mnożymy licznik i mianownik przez $\sqrt{3}$'
        why: 'To mnożenie przez $1$, więc wartość się nie zmienia. A $\sqrt{3} \cdot \sqrt{3} = 3$ usuwa pierwiastek z mianownika: $2 \cdot 3 = 6$.'
      - eq: '\sin x = -\frac{3\sqrt{3}}{6}'
        op: 'Skracamy przez $3$'
    final: '\sin x = -\frac{\sqrt{3}}{2}'
  - label: 'Dwie serie rozwiązań'
    task: '\sin x = -\frac{\sqrt{3}}{2}'
    steps:
      - eq: '\sin x = -\frac{\sqrt{3}}{2}'
        op: 'Odczytujemy dwa kąty z jednego obrotu'
        why: 'Prosta $y = -\frac{\sqrt{3}}{2}$ tnie okrąg w dwóch punktach symetrycznych względem osi $OY$. Ponieważ $\sin\frac{\pi}{3} = \frac{\sqrt{3}}{2}$, a kąt przeciwny ma sinus przeciwnego znaku, pierwszy kąt to $x_0 = -\frac{\pi}{3}$. Drugi to jego odbicie względem osi $OY$: $\pi - x_0$.'
      - eq: 'x_0 = -\frac{\pi}{3}, \qquad \pi - x_0 = \pi + \frac{\pi}{3} = \frac{4\pi}{3}'
        op: 'Dodajemy pełne obroty $2k\pi$'
        why: 'Pełny obrót wraca do tego samego punktu okręgu, więc nie zmienia sinusa.'
    final: 'x = -\frac{\pi}{3} + 2k\pi \qquad \text{lub} \qquad x = \frac{4\pi}{3} + 2k\pi \qquad (k \in \mathbb{Z})'
result: 'Sprawdzenie dla $x = -\frac{\pi}{3}$: $\sin\left(-\frac{\pi}{6}\right) + \sin\left(-\frac{\pi}{2}\right) = -\frac{1}{2} + (-1) = -\frac{3}{2}$. Dla $x = \frac{4\pi}{3}$: $\sin\frac{3\pi}{2} + \sin\frac{7\pi}{6} = -1 + \left(-\frac{1}{2}\right) = -\frac{3}{2}$.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Który zapis przedstawia WSZYSTKIE rozwiązania równania $\cos x = -\frac{1}{2}$ w zbiorze liczb rzeczywistych (dla $k \in \mathbb{Z}$)?'
    options:
      - text: '$x = -\frac{\pi}{3} + 2k\pi$ lub $x = \frac{\pi}{3} + 2k\pi$'
        feedback: 'Cosinus jest funkcją parzystą, więc dla obu kątów $-\frac{\pi}{3}$ oraz $\frac{\pi}{3}$ przyjmuje wartość dodatnią $+\frac{1}{2}$, a nie $-\frac{1}{2}$.'
      - text: '$x = \frac{2\pi}{3} + 2k\pi$ lub $x = -\frac{2\pi}{3} + 2k\pi$'
        correct: true
      - text: '$x = \frac{2\pi}{3} + k\pi$'
        feedback: 'Okres podstawowy cosinusa to $2\pi$, a nie $\pi$. Dla $k = 1$ ten wzór daje $\frac{5\pi}{3}$, gdzie $\cos\frac{5\pi}{3} = +\frac{1}{2} \neq -\frac{1}{2}$.'
      - text: '$x = \frac{2\pi}{3} + 2k\pi$ lub $x = \frac{\pi}{3} + 2k\pi$'
        feedback: 'Zastosowano regułę $\pi - x_0$ właściwą dla sinusa zamiast reguły $-x_0$ dla cosinusa. Dla $x = \frac{\pi}{3}$ mamy $\cos\frac{\pi}{3} = +\frac{1}{2}$.'
    explanation: |
      Cosinus przyjmuje wartość ujemną w drugiej i trzeciej ćwiartce. Ponieważ $\cos\frac{\pi}{3} = \frac{1}{2}$, pierwszym rozwiązaniem bazowym jest kąt $x_0 = \pi - \frac{\pi}{3}$, czyli $\frac{2\pi}{3}$. Z symetrii wykresu cosinusa względem osi $OY$ otrzymujemy dwie serie:

      $$
      x = \frac{2\pi}{3} + 2k\pi \qquad \text{lub} \qquad x = -\frac{2\pi}{3} + 2k\pi \qquad (k \in \mathbb{Z})
      $$
  - question: 'Ile rozwiązań w przedziale domkniętym $[0;\, 2\pi]$ ma równanie $\sin(2x) = 0$?'
    options:
      - text: '$2$'
        feedback: 'Dwa rozwiązania miałoby równanie $\sin x = 0$ w przedziale półotwartym $[0;\, 2\pi)$ (czyli $0$ oraz $\pi$), natomiast w przedziale domkniętym $[0;\, 2\pi]$ ma ono trzy rozwiązania ($0$, $\pi$ i $2\pi$). Tutaj argument $2x$ dodatkowo zagęszcza miejsca zerowe dwukrotnie.'
      - text: '$3$'
        feedback: 'Tyle rozwiązań w przedziale $[0;\, 2\pi]$ ma równanie $\sin x = 0$ ($0,\, \pi,\, 2\pi$). Sprawdź dodatkowo $x = \frac{\pi}{2}$ oraz $x = \frac{3\pi}{2}$ w równaniu $\sin(2x) = 0$.'
      - text: '$4$'
        feedback: 'Uwaga na końce przedziału domkniętego $[0;\, 2\pi]$! Zarówno $x = 0$, jak i $x = 2\pi$ spełniają równanie $\sin(2x) = 0$.'
      - text: '$5$'
        correct: true
    explanation: |
      Rozwiązujemy równanie najpierw dla całego argumentu $2x$:

      $$
      2x = k\pi \qquad (k \in \mathbb{Z})
      $$

      Dzielimy obie strony przez $2$:

      $$
      x = \frac{k\pi}{2} \qquad (k \in \mathbb{Z})
      $$

      W przedziale domkniętym $[0;\, 2\pi]$ mieszczą się wartości dla $k \in \{0,\, 1,\, 2,\, 3,\, 4\}$, czyli pięć rozwiązań: $0$, $\frac{\pi}{2}$, $\pi$, $\frac{3\pi}{2}$ oraz $2\pi$.
  - question: 'Podczas rozwiązywania równania $\sin(2x) = \sin x$ zapisano $2\sin x \cos x = \sin x$, a następnie podzielono obie strony przez $\sin x$, otrzymując $\cos x = \frac{1}{2}$. Jaki błąd popełniono?'
    options:
      - text: 'Zgubiono nieskończoną serię rozwiązań $x = k\pi$ ($k \in \mathbb{Z}$), dla których $\sin x = 0$.'
        correct: true
      - text: 'Wprowadzono rozwiązania fałszywe spoza dziedziny równania.'
        feedback: 'Dziedziną obu stron jest cały zbiór $\mathbb{R}$, a dzielenie przez wyrażenie mogące przyjmować wartość $0$ prowadzi do utraty rozwiązań, nie do powstania fałszywych.'
      - text: 'Zastosowano błędny wzór na $\sin(2x)$, ponieważ $\sin(2x) = 2\sin x$.'
        feedback: 'Wzór $\sin(2x) = 2\sin x \cos x$ był zapisany poprawnie; błąd nastąpił w kolejnym kroku przy dzieleniu przez $\sin x$.'
      - text: 'Nie popełniono błędu, ponieważ równanie $\cos x = \frac{1}{2}$ daje już wszystkie rozwiązania.'
        feedback: 'Sprawdź liczbę $x = 0$: lewa strona daje $\sin 0 = 0$, a prawa strona również daje $\sin 0 = 0$, mimo że $\cos 0 = 1 \neq \frac{1}{2}$.'
    explanation: |
      Zamiast dzielić przez $\sin x$, należy przenieść wszystkie wyrazy na lewą stronę i wyłączyć $\sin x$ przed nawias:

      $$
      2\sin x \cos x - \sin x = 0
      $$

      $$
      \sin x \cdot (2\cos x - 1) = 0
      $$

      Z pierwszego czynnika otrzymujemy serię $x = k\pi$ ($k \in \mathbb{Z}$), która znika przy bezwarunkowym dzieleniu przez $\sin x$.
  - question: 'Rozwiązując równanie $2\cos^2 x + 5\cos x - 3 = 0$, wprowadzono podstawienie $t = \cos x$ i otrzymano pierwiastki $t_1 = -3$ oraz $t_2 = \frac{1}{2}$. Jakie są wszystkie rozwiązania wyjściowego równania w zbiorze $\mathbb{R}$ ($k \in \mathbb{Z}$)?'
    options:
      - text: 'Wyłącznie $x = \frac{\pi}{3} + 2k\pi$.'
        feedback: 'Zgubiono drugą serię rozwiązań równania $\cos x = \frac{1}{2}$! W czwartej ćwiartce $\cos\left(-\frac{\pi}{3}\right)$ również wynosi $\frac{1}{2}$.'
      - text: '$x = \frac{\pi}{6} + 2k\pi$ lub $x = -\frac{\pi}{6} + 2k\pi$.'
        feedback: 'Dla kąta $\frac{\pi}{6}$ wartość cosinusa wynosi $\frac{\sqrt{3}}{2}$, a nie $\frac{1}{2}$. Wartość $\frac{1}{2}$ cosinus przyjmuje dla $\frac{\pi}{3}$.'
      - text: '$x = \frac{\pi}{3} + 2k\pi$ lub $x = -\frac{\pi}{3} + 2k\pi$.'
        correct: true
      - text: '$x = \frac{\pi}{3} + 2k\pi$, $x = -\frac{\pi}{3} + 2k\pi$ oraz rozwiązania równania $\cos x = -3$.'
        feedback: 'Zbiór wartości funkcji cosinus to przedział $[-1;\, 1]$, więc równanie $\cos x = -3$ nie ma żadnych rozwiązań rzeczywistych.'
    explanation: |
      Ponieważ dla każdego $x \in \mathbb{R}$ zachodzi $-1 \le \cos x \le 1$, odrzucamy wartość $t_1 = -3$. Zostaje równanie elementarne:

      $$
      \cos x = \frac{1}{2}
      $$

      Jego wszystkimi rozwiązaniami są dwie serie:

      $$
      x = \frac{\pi}{3} + 2k\pi \qquad \text{lub} \qquad x = -\frac{\pi}{3} + 2k\pi \qquad (k \in \mathbb{Z})
      $$
```

## Podsumowanie

- Okresowość funkcji trygonometrycznych sprawia, że równania trygonometryczne w zbiorze $\mathbb{R}$ mają nieskończenie wiele rozwiązań zapisywanych w postaci **serii z parametrem $k \in \mathbb{Z}$**.
- W równaniu $\sin x = a$ ($a \in (-1;\, 1)$) zapisujemy dwie serie: $x_0 + 2k\pi$ i $\pi - x_0 + 2k\pi$, a dla cosinusa: $x_0 + 2k\pi$ i $-x_0 + 2k\pi$. Dla tangensa wystarczy jedna seria $x_0 + k\pi$ z dziedziną $x \neq \frac{\pi}{2} + k\pi$.
- Gdy argument funkcji jest złożony (np. $2x - \frac{\pi}{6}$), najpierw zapisujemy serie z $+ 2k\pi$ (lub $+ k\pi$) dla **całego wyrażenia w nawiasie**, a dopiero potem wyznaczamy $x$, dzieląc również człon z $k\pi$.
- Nigdy nie dziel obu stron równania przez $\sin x$ ani $\cos x$ – przenoś wszystkie wyrazy na jedną stronę i wyłączaj wspólny czynnik przed nawias, aby nie stracić nieskończonych serii rozwiązań.
- W metodzie podstawiania ($t = \sin x$ lub $t = \cos x$) zawsze nakładaj warunek $t \in [-1;\, 1]$ i odrzucaj pierwiastki pomocnicze spoza tego przedziału przed powrotem do zmiennej $x$.
