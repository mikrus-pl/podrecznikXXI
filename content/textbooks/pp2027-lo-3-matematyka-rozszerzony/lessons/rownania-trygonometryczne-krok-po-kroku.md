---
title: 'Równania trygonometryczne: jak zapisać nieskończenie wiele rozwiązań bez gubienia serii?'
requirements: ["III.6", "III.7"]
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

Wyobraź sobie wagonik diabelskiego młyna, który kręci się ruchem jednostajnym wokół osi położonej na wysokości $0$. Wyobraź sobie także, że promień koła tego młyna wynosi $1$, a pozycję wagonika mierzymy kątem obrotu $x$ w radianach od poziomu osi w prawo. Wówczas położenie pionowe wagonika względem poziomu osi (dodatnie powyżej osi, ujemne poniżej osi) jest równe dokładnie $\sin x$.

Zadaj sobie proste pytanie: **dla jakich kątów obrotu $x$ wagonik znajduje się na połowie maksymalnej wysokości nad osią**, czyli spełnia równanie $\sin x = \frac{1}{2}$?

W trakcie jednego pełnego obrotu od $0$ do $2\pi$ wagonik osiąga tę wysokość **dwa razy**:
- pierwszy raz podczas wznoszenia się w pierwszej ćwiartce, dla kąta $x = \frac{\pi}{6}$ (czyli $30^\circ$),
- drugi raz podczas opadania w drugiej ćwiartce, dla kąta $x = \pi - \frac{\pi}{6}$, czyli $x = \frac{5\pi}{6}$ (czyli $150^\circ$).

Koło jednak nie zatrzymuje się po jednym obrocie. Po dodaniu każdego kolejnego pełnego obrotu $2\pi$ (albo po cofnięciu się o $2\pi$ w przeciwną stronę) wagonik znów przechodzi dokładnie przez oba te punkty. Dlatego w zbiorze liczb rzeczywistych równanie $\sin x = \frac{1}{2}$ nie ma jednego ani dwóch rozwiązań – ma **dwie nieskończone serie rozwiązań**:

$$
x = \frac{\pi}{6} + 2k\pi \qquad \text{lub} \qquad x = \frac{5\pi}{6} + 2k\pi, \qquad k \in \mathbb{Z}
$$

To właśnie odróżnia równania trygonometryczne od równań liniowych czy kwadratowych. Równanie wielomianowe stopnia drugiego ma co najwyżej dwa pierwiastki, natomiast funkcje $\sin x$, $\cos x$ i $\operatorname{tg} x$ są **okresowe**, więc raz znalezione rozwiązanie powtarza się co pełny okres w nieskończoność. Główną trudnością w zadaniach maturalnych nie jest samo wyznaczenie jednego kąta z tabeli, lecz takie uporządkowanie rachunków, aby **nie zgubić żadnej serii rozwiązań** i nie dopuścić wartości spoza dziedziny.

```recap
title: Zanim zaczniesz – przypomnij sobie wartości funkcji i rozkład na czynniki
prompt: Wybierz kartę, aby odświeżyć podstawowe fakty potrzebne do rozwiązywania równań trygonometrycznych.
tabs:
  - label: Wartości dla kątów ostrych
    text: 'Wartości dla kątów $\frac{\pi}{6}$ ($30^\circ$), $\frac{\pi}{4}$ ($45^\circ$) i $\frac{\pi}{3}$ ($60^\circ$) są punktem wyjścia w każdym równaniu: $\sin\frac{\pi}{6} = \frac{1}{2}$, $\sin\frac{\pi}{4} = \frac{\sqrt{2}}{2}$, $\sin\frac{\pi}{3} = \frac{\sqrt{3}}{2}$, a dla cosinusa kolejność tych wartości jest odwrotna. Ponadto $\operatorname{tg}\frac{\pi}{6} = \frac{\sqrt{3}}{3}$, $\operatorname{tg}\frac{\pi}{4} = 1$ oraz $\operatorname{tg}\frac{\pi}{3} = \sqrt{3}$.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: Wróć do trygonometrii kąta ostrego
  - label: Kąty rozwarte i jedynka trygonometryczna
    text: 'Dla każdego kąta zachodzi jedynka trygonometryczna $\sin^2 x + \cos^2 x = 1$. Ponadto dla kątów z drugiej ćwiartki sinus pozostaje dodatni ($\sin(\pi - x) = \sin x$), natomiast cosinus zmienia znak ($\cos(\pi - x) = -\cos x$).'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/trygonometria-kata-rozwartego
    linkLabel: Wróć do trygonometrii kąta rozwartego
  - label: Równanie w postaci iloczynowej
    text: 'Iloczyn dwóch wyrażeń jest równy zero wtedy i tylko wtedy, gdy co najmniej jedno z tych wyrażeń jest równe zero: $A \cdot B = 0 \iff A = 0 \text{ lub } B = 0$. Wyłączanie wspólnego czynnika przed nawias chroni przed zgubieniem rozwiązań.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/rownania-wielomianowe-w-postaci-iloczynowej
    linkLabel: Wróć do równań w postaci iloczynowej
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Każde trudniejsze równanie trygonometryczne będziemy sprowadzać do jednego lub kilku prostych równań elementarnych typu $\sin u = a$, $\cos u = a$ albo $\operatorname{tg} u = a$. Rozkład na czynniki rozbije równanie na osobne gałęzie, a znajomość wartości dla kątów ostrych i symetrii ćwiartek pozwoli zapisać wszystkie serie rozwiązań.'
```

## Elementarne równania trygonometryczne: sinus, cosinus i tangens

Każde z trzech równań elementarnych – $\sin x = a$, $\cos x = a$ oraz $\operatorname{tg} x = a$ – ma własną geometrię na okręgu jednostkowym i na wykresie funkcji. Zrozumienie tej geometrii sprawia, że nie musisz uczyć się wzorów na pamięć.

Sprawdź najpierw **zbiór wartości** każdej funkcji:
- Funkcje $\sin x$ i $\cos x$ przyjmują wyłącznie wartości z przedziału domkniętego $[-1;\, 1]$. Dlatego równanie $\sin x = \frac{3}{2}$ oraz równanie $\cos x = -1{,}2$ są **sprzeczne** – nie mają żadnych rozwiązań rzeczywistych.
- Funkcja $\operatorname{tg} x$ przyjmuje **każdą** wartość rzeczywistą ($a \in \mathbb{R}$), ale ma ograniczoną dziedzinę: tangens nie istnieje dla kątów, dla których $\cos x = 0$, czyli dla $x = \frac{\pi}{2} + k\pi$ ($k \in \mathbb{Z}$).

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

Teraz spójrz, ile serii rozwiązań powstaje w jednym okresie głównym dla każdej funkcji:

1. **Równanie $\sin x = a$ dla $a \in (-1;\, 1)$:** prosta pozioma $y = a$ przecina okrąg jednostkowy w dwóch punktach symetrycznych względem osi pionowej $OY$. Jeśli jeden kąt wynosi $x_0$, to drugi kąt leży po drugiej stronie osi $OY$ i wynosi $\pi - x_0$. Ponieważ okres podstawowy sinusa wynosi $2\pi$, do obu kątów dodajemy wielokrotności $2k\pi$.
2. **Równanie $\cos x = a$ dla $a \in (-1;\, 1)$:** prosta pionowa $x = a$ przecina okrąg jednostkowy w dwóch punktach symetrycznych względem osi poziomej $OX$. Jeśli jeden kąt wynosi $x_0$, to drugi kąt jest jego odbiciem w dół i wynosi $-x_0$. Okres podstawowy cosinusa również wynosi $2\pi$, więc dodajemy $2k\pi$.
3. **Równanie $\operatorname{tg} x = a$ dla dowolnego $a \in \mathbb{R}$:** funkcja tangens jest ściśle rosnąca w każdym przedziale między sąsiednimi asymptotami pionowymi, a jej okres podstawowy wynosi $\pi$. Dlatego w jednym okresie istnieje dokładnie **jedno** rozwiązanie $x_0$, więc wystarczy **jedna** seria postaci $x = x_0 + k\pi$.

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

Co zrobić, gdy wewnątrz sinusa lub cosinusa zamiast samej litery $x$ znajduje się całe wyrażenie, na przykład $2x - \frac{\pi}{6}$? Najczęstszy błąd polega na wyznaczeniu jednego kąta, wyliczeniu $x$, a dopiero na samym końcu dopisaniu $+ 2k\pi$. Sprawdź na prostym przykładzie, dlaczego taka kolejność niszczy połowę rozwiązań!

Rozważ równanie $\sin(2x) = 0$. Gdyby zapisać najpierw $2x = 0$, skąd $x = 0$, i dopiero potem dopisać okres sinusa $2k\pi$, otrzymalibyśmy $x = 2k\pi$ (czyli $0,\, 2\pi,\, 4\pi,\dots$). Tymczasem dla $x = \frac{\pi}{2}$ lewa strona daje $\sin\left(2 \cdot \frac{\pi}{2}\right) = \sin\pi = 0$, a dla $x = \pi$ daje $\sin(2\pi) = 0$! Okres funkcji $\sin(2x)$ skurczył się dwukrotnie, z $2\pi$ do $\pi$.

Aby nigdy nie zgubić okresu przy argumencie złożonym, stosuj **żelazną kolejność dwóch kroków**:
1. Traktuj cały argument w nawiasie (na przykład $u = 2x - \frac{\pi}{6}$) jak jedną zmienną i **natychmiast zapisz wszystkie serie z $+ 2k\pi$** (lub $+ k\pi$ dla tangensa).
2. **Dopiero później** przekształć każde równanie na $x$ – dzieląc przy tym również człon z $k\pi$ przez współczynnik stojący przy $x$!

Zobacz, jak ten schemat działa w pełnym przykładzie z wyławianiem rozwiązań z konkretnego przedziału.

```derivation
title: 'Przykład 1: Równanie z argumentem złożonym i wybór rozwiązań z przedziału [0; 2π]'
intro: 'Rozwiążemy równanie $\sin\left(2x - \frac{\pi}{6}\right) = \frac{1}{2}$ w zbiorze $\mathbb{R}$, a następnie wypiszemy wszystkie rozwiązania tego równania należące do przedziału $[0;\, 2\pi]$.'
steps:
  - label: Krok 1 – Zapisanie obu serii dla całego argumentu w nawiasie
    text: 'W jednym pełnym okresie $[0;\, 2\pi)$ wartość $\frac{1}{2}$ funkcja sinus przyjmuje dla kąta $x_0 = \frac{\pi}{6}$ oraz dla kąta $\pi - \frac{\pi}{6}$, czyli $\frac{5\pi}{6}$. Przyrównujemy cały argument $2x - \frac{\pi}{6}$ do obu serii jednocześnie.'
    eq: '2x - \frac{\pi}{6} = \frac{\pi}{6} + 2k\pi \qquad \text{lub} \qquad 2x - \frac{\pi}{6} = \frac{5\pi}{6} + 2k\pi \qquad (k \in \mathbb{Z})'
    op: 'Dodajemy $\frac{\pi}{6}$ do obu stron w obu równaniach'
    why: 'Chcemy odizolować wyraz $2x$ po lewej stronie każdego równania, zanim podzielimy przez $2$.'
  - label: Krok 2 – Przeniesienie wyrazu wolnego
    eq: '2x = \frac{2\pi}{6} + 2k\pi \qquad \text{lub} \qquad 2x = \frac{6\pi}{6} + 2k\pi \qquad (k \in \mathbb{Z})'
    op: 'Skracamy ułamki $\frac{2\pi}{6}$ do $\frac{\pi}{3}$ oraz $\frac{6\pi}{6}$ do $\pi$'
    why: 'Uproszczenie ułamków zmniejsza ryzyko pomyłki przy dzieleniu przez $2$.'
  - eq: '2x = \frac{\pi}{3} + 2k\pi \qquad \text{lub} \qquad 2x = \pi + 2k\pi \qquad (k \in \mathbb{Z})'
    op: 'Dzielimy obie strony każdego równania przez $2$ – łącznie z wyrazem $2k\pi$'
    why: 'Współczynnik $2$ przy zmiennej $x$ skraca okres obu serii z $2\pi$ do $\pi$. Pominięcie dzielenia $2k\pi$ przez $2$ spowodowałoby zgubienie połowy rozwiązań.'
  - label: Krok 3 – Ogólny zbiór rozwiązań w zbiorze liczb rzeczywistych
    eq: 'x = \frac{\pi}{6} + k\pi \qquad \text{lub} \qquad x = \frac{\pi}{2} + k\pi \qquad (k \in \mathbb{Z})'
    op: 'Sprawdzamy po kolei całkowite wartości parametru $k$ dla pierwszej serii, szukając liczb w przedziale $[0;\, 2\pi]$'
    why: 'Dla $k = -1$ pierwsza seria daje $-\frac{5\pi}{6} < 0$, a dla $k = 2$ daje $\frac{13\pi}{6} > 2\pi$. Sprawdzamy więc $k = 0$ oraz $k = 1$.'
  - label: Krok 4 – Wyłowienie rozwiązań z pierwszej serii dla przedziału [0; 2π]
    eq: 'k = 0 \implies x = \frac{\pi}{6}, \qquad k = 1 \implies x = \frac{\pi}{6} + \pi = \frac{7\pi}{6}'
    op: 'Wykonujemy analogiczną kontrolę parametru $k$ dla drugiej serii $x = \frac{\pi}{2} + k\pi$'
    why: 'Dla $k = -1$ druga seria daje $-\frac{\pi}{2} < 0$, a dla $k = 2$ daje $\frac{5\pi}{2} > 2\pi$. Ponownie pasują dokładnie wartości $k = 0$ i $k = 1$.'
  - label: Krok 5 – Wyłowienie rozwiązań z drugiej serii dla przedziału [0; 2π]
    eq: 'k = 0 \implies x = \frac{\pi}{2}, \qquad k = 1 \implies x = \frac{\pi}{2} + \pi = \frac{3\pi}{2}'
    note: 'Szybkie sprawdzenie dla $x = \frac{7\pi}{6}$: argument $2 \cdot \frac{7\pi}{6} - \frac{\pi}{6}$ wynosi $\frac{13\pi}{6}$ (czyli $2\pi + \frac{\pi}{6}$), a sinus tego kąta jest równy $\frac{1}{2}$. Wszystkie cztery liczby spełniają równanie.'
result: 'W zbiorze $\mathbb{R}$ rozwiązaniami są serie $x = \frac{\pi}{6} + k\pi$ oraz $x = \frac{\pi}{2} + k\pi$ ($k \in \mathbb{Z}$). W przedziale $[0;\, 2\pi]$ równanie ma dokładnie cztery rozwiązania: $x \in \left\{\frac{\pi}{6},\, \frac{\pi}{2},\, \frac{7\pi}{6},\, \frac{3\pi}{2}\right\}$.'
```

## Rozkład na czynniki, wzór na kąt podwojony i metoda podstawiania

W zadaniach na poziomie rozszerzonym równanie rzadko zaczyna się od gotowej postaci $\sin x = a$. Zazwyczaj w jednym równaniu pojawiają się jednocześnie różne funkcje (na przykład $\sin(2x)$ i $\cos x$) albo różne potęgi funkcji (na przykład $\cos(2x)$ i $\sin x$). Naszym celem jest zawsze sprowadzenie równania do jednej z dwóch bezpiecznych sytuacji:
- **postać iloczynowa** $A(x) \cdot B(x) = 0$, która rozbija się na prostsze równania $A(x) = 0$ lub $B(x) = 0$;
- **jedna funkcja tego samego argumentu** (na przykład samo $\sin x$), po czym wprowadzamy zmienną pomocniczą $t = \sin x$ z obowiązkowym warunkiem $t \in [-1;\, 1]$.

```recap
title: Przypomnij sobie równania kwadratowe i dziedzinę przed przekształceniami złożonymi
prompt: Wybierz kartę, aby odświeżyć narzędzia algebraiczne używane w trudniejszych równaniach trygonometrycznych.
tabs:
  - label: Równanie kwadratowe i wyróżnik delta
    text: 'Równanie kwadratowe $at^2 + bt + c = 0$ ($a \neq 0$) rozwiązujemy, obliczając $\Delta = b^2 - 4ac$. Dla $\Delta > 0$ pierwiastki wynoszą $t_1 = \frac{-b - \sqrt{\Delta}}{2a}$ oraz $t_2 = \frac{-b + \sqrt{\Delta}}{2a}$.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Wróć do równań kwadratowych
  - label: Dziedzina równania z mianownikiem
    text: 'Jeśli w równaniu pojawia się ułamek (na przykład $\operatorname{tg} x = \frac{\sin x}{\cos x}$), przed wykonaniem jakichkolwiek mnożeń wyznaczamy dziedzinę równania: każdy mianownik musi być różny od zera.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/rownania-wymierne-i-dziedzina
    linkLabel: Wróć do równań wymiernych i dziedziny
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Gdy podstawisz $t = \sin x$ lub $t = \cos x$, otrzymasz zwykłe równanie kwadratowe. Pamiętaj jednak o dodatkowym sicie: każdą wartość $t$ leżącą poza przedziałem $[-1;\, 1]$ musisz odrzucić przed powrotem do niewiadomej $x$. Z kolei przy tangensie każdą wyliczoną serię sprawdzasz pod kątem dziedziny $\cos x \neq 0$.'
```

Zanim przejdziemy do przykładu, zwróć uwagę na najgroźniejszą pułapkę w równaniach trygonometrycznych: **zakaz dzielenia obu stron przez funkcję zawierającą niewiadomą $x$**. Spójrz na równanie $\sin(2x) = \cos x$. Po zastosowaniu wzoru $\sin(2x) = 2\sin x \cos x$ dostajemy $2\sin x \cos x = \cos x$. Jeśli podzielisz obie strony przez $\cos x$, otrzymasz wyłącznie $2\sin x = 1$ i **bezpowrotnie stracisz całą nieskończoną serię rozwiązań spełniających $\cos x = 0$** (na przykład dla $x = \frac{\pi}{2}$ lewa strona wynosi $\sin\pi = 0$, a prawa strona wynosi $\cos\frac{\pi}{2} = 0$!). Zamiast dzielić, **zawsze przenoś wszystko na jedną stronę i wyłączaj wspólny czynnik przed nawias**.

```derivation
title: 'Przykład 2: Wzór na sinus kąta podwojonego i rozkład na czynniki'
intro: 'Rozwiążemy równanie $\sin(2x) = \cos x$ w zbiorze liczb rzeczywistych.'
steps:
  - label: Krok 1 – Ujednolicenie argumentów wzorem na kąt podwojony
    text: 'Po lewej stronie występuje argument $2x$, a po prawej argument $x$. Zastępujemy $\sin(2x)$ iloczynem $2\sin x \cos x$.'
    eq: '2\sin x \cos x = \cos x'
    op: 'Przenosimy wyraz $\cos x$ na lewą stronę równania'
    why: 'Nie wolno dzielić obu stron przez $\cos x$, ponieważ dla $x = \frac{\pi}{2} + k\pi$ wyrażenie $\cos x$ jest równe zero. Przeniesienie na jedną stronę pozwala zastosować rozkład na czynniki.'
  - label: Krok 2 – Wyłączenie wspólnego czynnika przed nawias
    eq: '2\sin x \cos x - \cos x = 0'
    op: 'Wyłączamy wspólny czynnik $\cos x$ przed nawias'
    why: 'Otrzymujemy postać iloczynową $A \cdot B = 0$, dzięki której rozbijamy równanie na dwa niezależne równania elementarne.'
  - eq: '\cos x \cdot (2\sin x - 1) = 0'
    op: 'Przyrównujemy każdy czynnik iloczynu z osobna do zera'
    why: 'Iloczyn jest równy zero wtedy i tylko wtedy, gdy pierwszy czynnik wynosi zero lub drugi czynnik wynosi zero.'
  - label: Krok 3 – Rozbicie na dwa równania elementarne
    eq: '\cos x = 0 \qquad \text{lub} \qquad 2\sin x - 1 = 0'
    op: 'W drugim równaniu wyznaczamy $\sin x$, przenosząc $-1$ i dzieląc przez $2$'
    why: 'Oba równania przyjmują już czystą postać elementarną.'
  - eq: '\cos x = 0 \qquad \text{lub} \qquad \sin x = \frac{1}{2}'
    op: 'Zapisujemy wszystkie serie rozwiązań dla obu równań elementarnych'
    why: 'Z pierwszego równania dostajemy jedną serię co $\pi$, a z drugiego dwie serie co $2\pi$ (w pierwszej i drugiej ćwiartce).'
  - label: Krok 4 – Zapisanie pełnego zbioru rozwiązań
    eq: 'x = \frac{\pi}{2} + k\pi \qquad \text{lub} \qquad x = \frac{\pi}{6} + 2k\pi \qquad \text{lub} \qquad x = \frac{5\pi}{6} + 2k\pi \qquad (k \in \mathbb{Z})'
    note: 'Sprawdzenie w wyjściowym równaniu dla przedstawiciela każdej serii: $\sin\pi = 0 = \cos\frac{\pi}{2}$; $\sin\frac{\pi}{3} = \frac{\sqrt{3}}{2} = \cos\frac{\pi}{6}$; $\sin\frac{5\pi}{3} = -\frac{\sqrt{3}}{2} = \cos\frac{5\pi}{6}$.'
result: 'Równanie $\sin(2x) = \cos x$ ma trzy serie rozwiązań: $x = \frac{\pi}{2} + k\pi$, $x = \frac{\pi}{6} + 2k\pi$ oraz $x = \frac{5\pi}{6} + 2k\pi$ ($k \in \mathbb{Z}$).'
```

Sprawdź teraz drugą potężną technikę: **sprowadzenie równania do jednej funkcji i podstawienie zmiennej pomocniczej $t$**. Przypomnij sobie, że wzór na cosinus kąta podwojonego ma aż trzy równoważne postacie:

$$
\cos(2x) = \cos^2 x - \sin^2 x = 2\cos^2 x - 1 = 1 - 2\sin^2 x
$$

Wybieraj zawsze tę postać, która zgadza się z drugą funkcją obecną w równaniu! Jeśli obok $\cos(2x)$ stoi $\sin x$, wybierz $1 - 2\sin^2 x$; jeśli stoi $\cos x$, wybierz $2\cos^2 x - 1$.

```derivation
title: 'Przykład 3: Cosinus kąta podwojonego i metoda podstawiania z ograniczeniem'
intro: 'Rozwiążemy równanie $\cos(2x) - 3\sin x + 1 = 0$ w zbiorze liczb rzeczywistych.'
steps:
  - label: Krok 1 – Wybór właściwej postaci wzoru na cos(2x)
    text: 'Obok wyrazu $\cos(2x)$ w równaniu występuje wyłącznie funkcja $\sin x$. Zastępujemy $\cos(2x)$ wyrażeniem $1 - 2\sin^2 x$, aby pozbyć się argumentu $2x$ i otrzymać równanie z jedną funkcją.'
    eq: '1 - 2\sin^2 x - 3\sin x + 1 = 0'
    op: 'Redukujemy wyrazy wolne ($1 + 1 = 2$) i porządkujemy wyrazy według potęg sinusa'
    why: 'Zapisujemy trójmian w standardowej kolejności od najwyższej potęgi funkcji $\sin x$.'
  - eq: '-2\sin^2 x - 3\sin x + 2 = 0'
    op: 'Mnożymy obie strony równania przez $-1$'
    why: 'Dodatni współczynnik przy $\sin^2 x$ ułatwia dalsze obliczanie wyróżnika i pierwiastków.'
  - eq: '2\sin^2 x + 3\sin x - 2 = 0'
    op: 'Wprowadzamy zmienną pomocniczą $t = \sin x$ z obowiązkowym warunkiem $t \in [-1;\, 1]$'
    why: 'Zbiór wartości funkcji sinus to $[-1;\, 1]$, więc każdą wartość $t$ spoza tego przedziału odrzucimy.'
  - label: Krok 2 – Rozwiązanie równania kwadratowego ze zmienną pomocniczą t
    eq: '2t^2 + 3t - 2 = 0 \qquad \bigl(t \in [-1;\, 1]\bigr)'
    op: 'Obliczamy wyróżnik $\Delta$ dla współczynników $a = 2$, $b = 3$, $c = -2$'
    why: 'Wyróżnik pozwoli wyznaczyć wszystkie pierwiastki równania pomocniczego.'
  - eq: '\Delta = 3^2 - 4 \cdot 2 \cdot (-2)'
    op: 'Obliczamy potęgę $3^2 = 9$ oraz iloczyn $-4 \cdot 2 \cdot (-2) = +16$'
    why: 'Iloczyn dwóch liczb ujemnych daje dodawanie.'
  - eq: '\Delta = 9 + 16'
    op: 'Dodajemy $9 + 16$'
    why: 'Otrzymujemy dodatni wyróżnik $\Delta = 25$, którego pierwiastek wynosi $\sqrt{\Delta} = 5$.'
  - eq: '\Delta = 25'
    op: 'Wyznaczamy oba pierwiastki pomocnicze $t_1$ oraz $t_2$ ze wzorów na pierwiastki równania kwadratowego'
    why: 'Mianownik we wzorze na pierwiastki wynosi $2a = 4$.'
  - eq: 't_1 = \frac{-3 - 5}{4} = -2 \qquad \text{oraz} \qquad t_2 = \frac{-3 + 5}{4} = \frac{1}{2}'
    note: 'Wartość $t_1 = -2$ odrzucamy, ponieważ liczba $-2$ nie należy do przedziału $[-1;\, 1]$ (równanie $\sin x = -2$ nie ma rozwiązań rzeczywistych). Akceptujemy wyłącznie $t_2 = \frac{1}{2}$.'
    op: 'Wracamy do niewiadomej $x$, podstawiając zaakceptowaną wartość $t_2 = \frac{1}{2}$ do równości $\sin x = t$'
    why: 'Odpowiedzią do zadania są zawsze wartości kąta $x$, a nie zmiennej pomocniczej $t$.'
  - label: Krok 3 – Powrót do niewiadomej x
    eq: '\sin x = \frac{1}{2}'
    op: 'Zapisujemy obie serie rozwiązań równania elementarnego dla sinusa'
    why: 'W jednym okresie $[0;\, 2\pi)$ wartość $\frac{1}{2}$ funkcja sinus przyjmuje dla kątów $\frac{\pi}{6}$ oraz $\pi - \frac{\pi}{6} = \frac{5\pi}{6}$, a wszystkie pozostałe rozwiązania powstają przez dodanie $2k\pi$.'
  - eq: 'x = \frac{\pi}{6} + 2k\pi \qquad \text{lub} \qquad x = \frac{5\pi}{6} + 2k\pi \qquad (k \in \mathbb{Z})'
    note: 'Sprawdzenie dla $x = \frac{\pi}{6}$: $\cos\frac{\pi}{3} - 3\sin\frac{\pi}{6} + 1 = \frac{1}{2} - \frac{3}{2} + 1 = 0$. Dla $x = \frac{5\pi}{6}$ rachunek daje $\cos\frac{5\pi}{3} - 3\sin\frac{5\pi}{6} + 1 = \frac{1}{2} - \frac{3}{2} + 1 = 0$.'
result: 'Równanie $\cos(2x) - 3\sin x + 1 = 0$ ma dwie serie rozwiązań: $x = \frac{\pi}{6} + 2k\pi$ oraz $x = \frac{5\pi}{6} + 2k\pi$ ($k \in \mathbb{Z}$).'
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
title: 'Zadanie 1: Argument złożony w cosinusie i wybór rozwiązań z przedziału'
prompt: 'Rozwiąż równanie $\cos\left(2x + \frac{\pi}{3}\right) = -\frac{1}{2}$ w zbiorze liczb rzeczywistych, a następnie wyznacz wszystkie jego rozwiązania należące do przedziału $[0;\, \pi]$.'
hint: 'Pamiętaj, że cosinus jest ujemny w drugiej i trzeciej ćwiartce: $\cos\frac{2\pi}{3} = -\frac{1}{2}$ oraz $\cos\left(-\frac{2\pi}{3}\right) = -\frac{1}{2}$. Zapisz najpierw obie serie z $+ 2k\pi$ dla całego argumentu $2x + \frac{\pi}{3}$, a dopiero potem wyznacz $x$.'
steps:
  - label: Krok 1 – Zapisanie obu serii dla całego argumentu w nawiasie
    text: 'Ponieważ $\cos\frac{\pi}{3} = \frac{1}{2}$, dla wartości ujemnej $-\frac{1}{2}$ pierwszym rozwiązaniem bazowym jest $x_0 = \pi - \frac{\pi}{3} = \frac{2\pi}{3}$, a drugim $-x_0 = -\frac{2\pi}{3}$.'
    eq: '2x + \frac{\pi}{3} = \frac{2\pi}{3} + 2k\pi \qquad \text{lub} \qquad 2x + \frac{\pi}{3} = -\frac{2\pi}{3} + 2k\pi \qquad (k \in \mathbb{Z})'
    op: 'Odejmujemy $\frac{\pi}{3}$ od obu stron w obu równaniach'
    why: 'Oddzielamy wyraz $2x$ po lewej stronie każdego z dwóch równań.'
  - label: Krok 2 – Wyznaczenie wyrazu 2x
    eq: '2x = \frac{\pi}{3} + 2k\pi \qquad \text{lub} \qquad 2x = -\pi + 2k\pi \qquad (k \in \mathbb{Z})'
    op: 'Dzielimy obie strony obu równań przez $2$ (łącznie z wyrazem $2k\pi$)'
    why: 'Wyznaczamy niewiadomą $x$ z zachowaniem właściwego, dwukrotnie krótszego okresu $\pi$.'
  - label: Krok 3 – Ogólne serie rozwiązań w zbiorze ℝ
    eq: 'x = \frac{\pi}{6} + k\pi \qquad \text{lub} \qquad x = -\frac{\pi}{2} + k\pi \qquad (k \in \mathbb{Z})'
    op: 'Podstawiamy kolejne liczby całkowite $k$ do pierwszej serii, aby wybrać rozwiązania z przedziału $[0;\, \pi]$'
    why: 'Dla $k = -1$ pierwsza seria daje $-\frac{5\pi}{6} < 0$, a dla $k = 1$ daje $\frac{7\pi}{6} > \pi$, więc pasuje tylko $k = 0$.'
  - label: Krok 4 – Wybór rozwiązań z przedziału [0; π]
    eq: 'k = 0 \implies x = \frac{\pi}{6} \qquad \text{oraz z drugiej serii dla } k = 1 \implies x = -\frac{\pi}{2} + \pi = \frac{\pi}{2}'
    note: 'W drugiej serii dla $k = 0$ dostajemy $-\frac{\pi}{2} < 0$, dla $k = 1$ dostajemy $\frac{\pi}{2} \in [0;\, \pi]$, a dla $k = 2$ dostajemy $\frac{3\pi}{2} > \pi$. Sprawdzenie obu liczb: $\cos\left(\frac{\pi}{3} + \frac{\pi}{3}\right) = \cos\frac{2\pi}{3} = -\frac{1}{2}$ oraz $\cos\left(\pi + \frac{\pi}{3}\right) = \cos\frac{4\pi}{3} = -\frac{1}{2}$.'
result: 'W zbiorze $\mathbb{R}$ rozwiązaniami są serie $x = \frac{\pi}{6} + k\pi$ oraz $x = -\frac{\pi}{2} + k\pi$ ($k \in \mathbb{Z}$). W przedziale $[0;\, \pi]$ równanie ma dokładnie dwa rozwiązania: $x = \frac{\pi}{6}$ oraz $x = \frac{\pi}{2}$.'
```

```reveal
title: 'Zadanie 2: Równanie z tangensem – kontrola dziedziny i rozkład na czynniki'
prompt: 'Rozwiąż równanie $\operatorname{tg} x = 2\sin x$ w zbiorze liczb rzeczywistych.'
hint: 'Zacznij od wyznaczenia dziedziny funkcji tangens ($\cos x \neq 0$). Następnie zastąp $\operatorname{tg} x$ ilorazem $\frac{\sin x}{\cos x}$, pomnóż obie strony przez niezerowy mianownik $\cos x$, przenieś wszystko na lewą stronę i wyłącz wspólny czynnik $\sin x$ przed nawias.'
steps:
  - label: Krok 1 – Wyznaczenie dziedziny równania
    text: 'Funkcja $\operatorname{tg} x = \frac{\sin x}{\cos x}$ jest określona wyłącznie wtedy, gdy mianownik $\cos x$ jest różny od zera.'
    eq: '\cos x \neq 0 \iff x \neq \frac{\pi}{2} + k\pi \qquad (k \in \mathbb{Z})'
    op: 'Zastępujemy $\operatorname{tg} x$ ilorazem $\frac{\sin x}{\cos x}$'
    why: 'Sprowadzamy całe równanie do funkcji $\sin x$ oraz $\cos x$.'
  - label: Krok 2 – Pozbycie się mianownika i przeniesienie wyrazów na jedną stronę
    eq: '\frac{\sin x}{\cos x} = 2\sin x'
    op: 'Mnożymy obie strony równania przez $\cos x$'
    why: 'W wyznaczonej dziedzinie $\cos x \neq 0$, więc pomnożenie obu stron przez $\cos x$ jest przekształceniem równoważnym.'
  - eq: '\sin x = 2\sin x \cos x'
    op: 'Przenosimy $2\sin x \cos x$ na lewą stronę i wyłączamy $\sin x$ przed nawias'
    why: 'Nie dzielimy przez $\sin x$, ponieważ wartość $\sin x = 0$ może dostarczać pełnoprawnych rozwiązań równania.'
  - label: Krok 3 – Postać iloczynowa i rozbicie na dwa równania
    eq: '\sin x \cdot (1 - 2\cos x) = 0'
    op: 'Przyrównujemy oba czynniki osobno do zera'
    why: 'Iloczyn zeruje się wtedy i tylko wtedy, gdy $\sin x = 0$ lub $1 - 2\cos x = 0$.'
  - eq: '\sin x = 0 \qquad \text{lub} \qquad 1 - 2\cos x = 0'
    op: 'Wyznaczamy $\cos x$ z drugiego równania'
    why: 'Przenosimy $2\cos x$ na drugą stronę i dzielimy przez $2$, otrzymując równanie elementarne.'
  - eq: '\sin x = 0 \qquad \text{lub} \qquad \cos x = \frac{1}{2}'
    op: 'Zapisujemy wszystkie serie rozwiązań i weryfikujemy je z dziedziną $\cos x \neq 0$'
    why: 'Gdy $\sin x = 0$, to z jedynki trygonometrycznej $\cos x = \pm 1 \neq 0$. Gdy $\cos x = \frac{1}{2}$, warunek $\cos x \neq 0$ jest wprost spełniony. Wszystkie serie należą więc do dziedziny.'
  - label: Krok 4 – Pełny zbiór rozwiązań
    eq: 'x = k\pi \qquad \text{lub} \qquad x = \frac{\pi}{3} + 2k\pi \qquad \text{lub} \qquad x = -\frac{\pi}{3} + 2k\pi \qquad (k \in \mathbb{Z})'
    note: 'Sprawdzenie dla $x = \frac{\pi}{3}$: lewa strona wynosi $\operatorname{tg}\frac{\pi}{3} = \sqrt{3}$, a prawa strona wynosi $2\sin\frac{\pi}{3} = 2 \cdot \frac{\sqrt{3}}{2} = \sqrt{3}$. Dla $x = 0$ obie strony są równe $0$.'
result: 'Rozwiązaniami równania $\operatorname{tg} x = 2\sin x$ są serie $x = k\pi$, $x = \frac{\pi}{3} + 2k\pi$ oraz $x = -\frac{\pi}{3} + 2k\pi$ ($k \in \mathbb{Z}$).'
```

```reveal
title: 'Zadanie 3: Zastosowanie wzorów na sinus sumy i różnicy kątów'
prompt: 'Rozwiąż równanie $\sin\left(x + \frac{\pi}{6}\right) + \sin\left(x - \frac{\pi}{6}\right) = -\frac{3}{2}$ w zbiorze liczb rzeczywistych.'
hint: 'Rozpisz oba składniki po lewej stronie ze wzorów na sinus sumy i sinus różnicy kątów: $\sin(\alpha \pm \beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta$. Zauważ, które wyrazy zredukują się do zera.'
steps:
  - label: Krok 1 – Rozpisanie obu składników ze wzorów na sumę i różnicę kątów
    text: 'Stosujemy wzory $\sin\left(x + \frac{\pi}{6}\right) = \sin x \cos\frac{\pi}{6} + \cos x \sin\frac{\pi}{6}$ oraz $\sin\left(x - \frac{\pi}{6}\right) = \sin x \cos\frac{\pi}{6} - \cos x \sin\frac{\pi}{6}$.'
    eq: '\sin x \cos\frac{\pi}{6} + \cos x \sin\frac{\pi}{6} + \sin x \cos\frac{\pi}{6} - \cos x \sin\frac{\pi}{6} = -\frac{3}{2}'
    op: 'Redukujemy przeciwne składniki $+\cos x \sin\frac{\pi}{6}$ oraz $-\cos x \sin\frac{\pi}{6}$'
    why: 'Składniki z cosinusem znoszą się całkowicie, a składniki z sinusem dodają się do siebie.'
  - label: Krok 2 – Podstawienie dokładnej wartości cos(π/6)
    eq: '2\sin x \cos\frac{\pi}{6} = -\frac{3}{2}'
    op: 'Podstawiamy $\cos\frac{\pi}{6} = \frac{\sqrt{3}}{2}$'
    why: 'Upraszczamy współczynnik liczbowy stojący przy funkcji $\sin x$.'
  - eq: '2\sin x \cdot \frac{\sqrt{3}}{2} = -\frac{3}{2}'
    op: 'Skracamy dwójki po lewej stronie i dzielimy obie strony równania przez $\sqrt{3}$'
    why: 'Chcemy otrzymać elementarne równanie postaci $\sin x = a$.'
  - label: Krok 3 – Usunięcie niewymierności z mianownika
    eq: '\sin x = -\frac{3}{2\sqrt{3}}'
    op: 'Mnożymy licznik i mianownik prawej strony przez $\sqrt{3}$'
    why: 'Pozbywamy się pierwiastka z mianownika: $\sqrt{3} \cdot \sqrt{3} = 3$, więc mianownik wynosi $2 \cdot 3 = 6$.'
  - eq: '\sin x = -\frac{3\sqrt{3}}{6}'
    op: 'Skracamy ułamek przez $3$'
    why: 'Po skróceniu trójki otrzymujemy standardową wartość tablicową $-\frac{\sqrt{3}}{2}$.'
  - eq: '\sin x = -\frac{\sqrt{3}}{2}'
    op: 'Zapisujemy obie serie rozwiązań równania elementarnego'
    why: 'Ponieważ $\sin\frac{\pi}{3} = \frac{\sqrt{3}}{2}$, wybieramy $x_0 = -\frac{\pi}{3}$; drugą serię wyznacza kąt $\pi - \left(-\frac{\pi}{3}\right) = \frac{4\pi}{3}$.'
  - label: Krok 4 – Zapisanie obu serii rozwiązań
    eq: 'x = -\frac{\pi}{3} + 2k\pi \qquad \text{lub} \qquad x = \frac{4\pi}{3} + 2k\pi \qquad (k \in \mathbb{Z})'
    note: 'Sprawdzenie dla $x = -\frac{\pi}{3}$: $\sin\left(-\frac{\pi}{6}\right) + \sin\left(-\frac{\pi}{2}\right) = -\frac{1}{2} + (-1) = -\frac{3}{2}$. Dla $x = \frac{4\pi}{3}$: $\sin\frac{3\pi}{2} + \sin\frac{7\pi}{6} = -1 + \left(-\frac{1}{2}\right) = -\frac{3}{2}$.'
result: 'Równanie ma dwie serie rozwiązań: $x = -\frac{\pi}{3} + 2k\pi$ oraz $x = \frac{4\pi}{3} + 2k\pi$ ($k \in \mathbb{Z}$).'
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
- W równaniu elementarnym dla sinusa ($\sin x = a$, $a \in (-1;\, 1)$) zapisujemy dwie serie $x_0 + 2k\pi$ oraz $\pi - x_0 + 2k\pi$; dla cosinusa dwie serie $x_0 + 2k\pi$ oraz $-x_0 + 2k\pi$; dla tangensa jedną serię $x_0 + k\pi$ z zastrzeżeniem dziedziny $x \neq \frac{\pi}{2} + k\pi$.
- Gdy argument funkcji jest złożony (np. $2x - \frac{\pi}{6}$), najpierw zapisujemy serie z $+ 2k\pi$ (lub $+ k\pi$) dla **całego wyrażenia w nawiasie**, a dopiero potem wyznaczamy $x$, dzieląc również człon z $k\pi$.
- Nigdy nie dziel obu stron równania przez $\sin x$ ani $\cos x$ – przenoś wszystkie wyrazy na jedną stronę i wyłączaj wspólny czynnik przed nawias, aby nie stracić nieskończonych serii rozwiązań.
- W metodzie podstawiania ($t = \sin x$ lub $t = \cos x$) zawsze nakładaj warunek $t \in [-1;\, 1]$ i odrzucaj pierwiastki pomocnicze spoza tego przedziału przed powrotem do zmiennej $x$.
