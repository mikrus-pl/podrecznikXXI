---
title: 'Wzory skróconego mnożenia stopnia trzeciego: (a ± b)³ oraz a³ ± b³ bez zgadywania znaków'
requirements: ["II.1"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz geometrycznie i algebraicznie, skąd biorą się wszystkie składniki wzorów na sześcian sumy oraz sześcian różnicy,'
  - 'wyprowadzisz wzory na różnicę sześcianów i sumę sześcianów oraz zapamiętasz ich znaki bez zgadywania,'
  - 'rozłożysz wielomiany trzeciego stopnia na czynniki oraz usuniesz niewymierność z mianownika zawierającego pierwiastek trzeciego stopnia,'
  - 'obliczysz wartości wyrażeń symetrycznych takich jak suma lub różnica sześcianów bez wyznaczania poszczególnych liczb.'
keywords: [wzory skróconego mnożenia, sześcian sumy, sześcian różnicy, różnica sześcianów, suma sześcianów, rozkład na czynniki, usuwanie niewymierności]
---

## Kostka z ośmiu kawałków, czyli co ginie w sześcianie

Wyobraź sobie drewniany sześcian o krawędzi długości $a = 3\ \text{cm}$. Objętość tej wyjściowej bryły wynosi $3^3\ \text{cm}^3$, czyli dokładnie $27\ \text{cm}^3$. Teraz wydłużasz każdą z trzech krawędzi wychodzących z jednego wierzchołka (długość, szerokość i wysokość) o dokładnie $b = 2\ \text{cm}$. Powstaje nowy, większy sześcian o krawędzi $a + b = 5\ \text{cm}$.

Objętość dużego sześcianu wynosi $5^3\ \text{cm}^3$, czyli $125\ \text{cm}^3$. Tymczasem gdyby zsumować objętości jedynie dwóch oddzielnych sześcianów o krawędziach $3\ \text{cm}$ oraz $2\ \text{cm}$, wynik wyniósłby zaledwie $27 + 8 = 35\ \text{cm}^3$. Różnica między prawdziwą objętością $125\ \text{cm}^3$ a sumą dwóch sześcianów $35\ \text{cm}^3$ to aż $90\ \text{cm}^3$. Skąd bierze się ta brakująca objętość?

```scene
model: matematyka/szescian-sumy-klocki
title: Sześcian sumy z ośmiu klocków
caption: 'Sześcian o krawędzi $a + b$ przecięty wzdłuż ścian kostki $a \times a \times a$. Kratka na ścianach to sześciany jednostkowe – objętość każdego klocka możesz policzyć. Model obracasz, przeciągając go.'
height: 460
params: { tryb: suma, a: 3, b: 2, etap: 0 }
controls:
  - { id: a, label: 'a', type: slider, min: 1, max: 5, step: 1, value: 3 }
  - { id: b, label: 'b', type: slider, min: 1, max: 4, step: 1, value: 2 }
  - id: etap
    label: Kostka
    type: choice
    value: 0
    options: [{ value: 0, label: złożona }, { value: 1, label: rozsunięta }]
steps:
  - title: Krawędź 3 + 2
    text: 'Duży sześcian ma krawędź $a + b = 3 + 2 = 5$, więc objętość $125$. Dwa osobne sześciany o krawędziach $3$ i $2$ to tylko $27 + 8 = 35$.'
    state: { a: 3, b: 2, etap: 0 }
  - title: Osiem klocków
    text: 'Trzy cięcia wzdłuż ścian kostki $3 \times 3 \times 3$ dzielą sześcian na osiem prostopadłościanów.'
    state: { a: 3, b: 2, etap: 1 }
  - title: Sześcian a³
    text: 'Kostka $a \times a \times a$: $a^3 = 27$.'
    focus: szescian-a
    state: { a: 3, b: 2, etap: 1 }
  - title: Trzy płyty a²b
    text: 'Trzy płyty $a \times a \times b$ przylegają do trzech ścian kostki: $3 \cdot a^2 b = 3 \cdot 18 = 54$.'
    focus: plyty
    state: { a: 3, b: 2, etap: 1 }
  - title: Trzy belki ab²
    text: 'Trzy belki $a \times b \times b$ leżą wzdłuż trzech krawędzi: $3 \cdot ab^2 = 3 \cdot 12 = 36$. Płyty i belki to brakujące $54 + 36 = 90$.'
    focus: belki
    state: { a: 3, b: 2, etap: 1 }
  - title: Mały sześcian b³
    text: 'W przeciwległym narożniku $b^3 = 8$. Razem $27 + 54 + 36 + 8 = 125 = 5^3$.'
    focus: szescian-b
    state: { a: 3, b: 2, etap: 1 }
  - title: Twoja kolej
    text: 'Zmień $a$ i $b$. Klocków jest zawsze osiem: jeden $a^3$, trzy $a^2 b$, trzy $ab^2$ i jeden $b^3$ – stąd współczynniki $1, 3, 3, 1$.'
    state: { a: 4, b: 1, etap: 1 }
parts:
  - id: szescian-a
    name: Sześcian a³
    text: 'Kostka $a \times a \times a$ – stary sześcian.'
  - id: plyty
    name: Trzy płyty a²b
    text: 'Każda ma wymiary $a \times a \times b$.'
  - id: belki
    name: Trzy belki ab²
    text: 'Każda ma wymiary $a \times b \times b$.'
  - id: szescian-b
    name: Sześcian b³
    text: 'Mała kostka $b \times b \times b$ w narożniku.'
```

Przetnijmy duży sześcian o krawędzi $a + b$ trzema płaszczyznami poprowadzonymi wzdłuż ścian wyjściowej kostki o krawędzi $a$. W przestrzeni trójwymiarowej trzy prostopadłe cięcia dzielą bryłę na **osiem prostopadłościanów**:

- **1 duży sześcian** o wymiarach $a \times a \times a$ i objętości $a^3$ (w naszym przykładzie $3^3 = 27\ \text{cm}^3$),
- **3 płaskie płyty** przylegające do trzech ścian dużego sześcianu, każda o wymiarach $a \times a \times b$ i objętości $a^2 b$ (razem $3 \cdot 9 \cdot 2 = 54\ \text{cm}^3$),
- **3 podłużne belki** wypełniające luki wzdłuż trzech krawędzi, każda o wymiarach $a \times b \times b$ i objętości $a b^2$ (razem $3 \cdot 3 \cdot 4 = 36\ \text{cm}^3$),
- **1 mały sześcian** w przeciwległym narożniku, o wymiarach $b \times b \times b$ i objętości $b^3$ (w naszym przykładzie $2^3 = 8\ \text{cm}^3$).

Zsumujmy objętości wszystkich ośmiu części: $27 + 54 + 36 + 8$ daje dokładnie $125\ \text{cm}^3$. Brakujące $90\ \text{cm}^3$ to właśnie suma trzech płyt ($54\ \text{cm}^3$) oraz trzech belek ($36\ \text{cm}^3$). Ten przestrzenny podział pokazuje natychmiast, dlaczego dla dowolnych liczb dodatnich $a$ i $b$ wyrażenie $(a + b)^3$ nigdy nie jest równe sumie $a^3 + b^3$ (w algebrze równość $(a + b)^3 = a^3 + b^3$ zachodzi wyłącznie wtedy, gdy $a = 0$, $b = 0$ albo $a = -b$).

Po co jednak matematycy wyodrębnili aż cztery osobne wzory trzeciego stopnia, skoro każde potęgowanie można rozpisać ręcznie? Wzory drugiego stopnia nie wystarczają w dwóch kluczowych sytuacjach: gdy chcemy rozłożyć wyrażenie trzeciego stopnia takie jak $8x^3 + 27$ na czynniki oraz gdy w mianowniku ułamka pojawia się pierwiastek trzeciego stopnia, na przykład $\sqrt[3]{5} - \sqrt[3]{2}$. Wzór na różnicę kwadratów $(a - b)(a + b)$ nie usuwa pierwiastka trzeciego stopnia, natomiast wzory trzeciego stopnia zamykają taki rachunek w kilku linijkach.

```recap
title: Zanim zaczniesz – przypomnij sobie fundamenty z poziomu podstawowego
prompt: Jeśli chcesz szybko odświeżyć wzory drugiego stopnia, potęgowanie iloczynu lub mnożenie wielomianów, otwórz wybraną kartę.
tabs:
  - label: Wzory drugiego stopnia
    text: 'Dla dowolnych liczb rzeczywistych $a$ i $b$ zachodzą równości: kwadrat sumy $(a + b)^2 = a^2 + 2ab + b^2$, kwadrat różnicy $(a - b)^2 = a^2 - 2ab + b^2$ oraz różnica kwadratów $a^2 - b^2 = (a - b)(a + b)$.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Wróć do wzorów skróconego mnożenia 2. stopnia
  - label: Potęgowanie iloczynu i pierwiastki
    text: 'Gdy podnosisz iloczyn do potęgi, wykładnik działa na każdy czynnik osobno: $(c \cdot x)^3 = c^3 \cdot x^3$. Dla pierwiastka trzeciego stopnia zachodzi $(\sqrt[3]{a})^3 = a$ dla każdej liczby rzeczywistej $a$, także ujemnej.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/potegi-i-pierwiastki
    linkLabel: Wróć do potęg i pierwiastków
  - label: Mnożenie wielomianów
    text: 'Iloczyn dwóch nawiasów obliczamy, mnożąc każdy składnik pierwszego nawiasu przez każdy składnik drugiego nawiasu, a następnie redukując wyrazy podobne (czyli jednomiany z tą samą częścią literową).'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/dzialania-na-wielomianach
    linkLabel: Wróć do działań na wielomianach
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Każdy z czterech dzisiejszych wzorów wyprowadzimy wyłącznie ze znanych reguł mnożenia nawiasów i wzoru na $(a + b)^2$. Potęgowanie iloczynu uchroni Cię przed najczęstszym błędem przy podstawianiu wyrażeń typu $a = 2x$, gdzie $(2x)^3$ wynosi $8x^3$, a nie $2x^3$.'
```

## Sześcian sumy i sześcian różnicy bez zgadywania znaków

Geometria kostki zadziałała dla dodatnich długości krawędzi, ale w algebrze litery $a$ i $b$ mogą oznaczać dowolne liczby rzeczywiste – także ujemne lub zero. Sprawdźmy algebraicznie, czy nasz wzór na $(a + b)^3$ zachodzi dla każdej pary liczb rzeczywistych $a$ i $b$.

```derivation
title: Wyprowadzenie wzoru na sześcian sumy
intro: 'Rozpiszemy wyrażenie $(a + b)^3$ jako iloczyn kwadratu sumy i samej sumy, korzystając wyłącznie ze znanych własności mnożenia.'
steps:
  - label: Krok 1 – Rozbicie potęgi trzeciej
    eq: '(a + b)^3 = (a + b)^2 \cdot (a + b)'
    op: 'Zastępujemy $(a + b)^2$ rozwinięciem $a^2 + 2ab + b^2$'
    why: 'Znamy już wzór na kwadrat sumy z poziomu podstawowego, więc zamiast mnożyć trzy nawiasy od zera, redukujemy rachunek do iloczynu trójmianu i dwumianu.'
  - label: Krok 2 – Podstawienie kwadratu sumy
    eq: '(a + b)^3 = (a^2 + 2ab + b^2)(a + b)'
    op: 'Mnożymy każdy wyraz pierwszego nawiasu przez $a$, a potem przez $b$'
    why: 'Rozdzielność mnożenia względem dodawania gwarantuje, że nie pominiemy żadnej z sześciu par czynników.'
  - label: Krok 3 – Wymnożenie nawiasów
    eq: '(a + b)^3 = a^3 + a^2 b + 2a^2 b + 2ab^2 + ab^2 + b^3'
    op: 'Łączymy wyrazy podobne: $a^2 b + 2a^2 b$ oraz $2ab^2 + ab^2$'
    why: 'Jednomiany o identycznej części literowej dodajemy, sumując ich współczynniki liczbowe.'
  - label: Krok 4 – Postać uporządkowana
    eq: '(a + b)^3 = a^3 + 3a^2 b + 3ab^2 + b^3'
result: 'Dla każdych liczb rzeczywistych $a$ i $b$ zachodzi równość $(a + b)^3 = a^3 + 3a^2 b + 3ab^2 + b^3$.'
```

A skąd biorą się znaki w **sześcianie różnicy** $(a - b)^3$? Nie musisz uczyć się osobnego układu minusów na pamięć. Wystarczy zapisać różnicę $a - b$ jako sumę $a + (-b)$ i podstawić liczbę $(-b)$ w miejsce $b$ do wyprowadzonego przed chwilą wzoru na sześcian sumy:

- pierwszy składnik $a^3$ nie zawiera liczby $(-b)$, więc zachowuje znak plus: $+a^3$,
- drugi składnik $3a^2(-b)$ zawiera **pierwszą** potęgę liczby $(-b)$ (wykładnik nieparzysty), więc daje znak minus: $-3a^2b$,
- trzeci składnik $3a(-b)^2$ zawiera **drugą** potęgę liczby $(-b)$ (wykładnik parzysty), a kwadrat liczby $(-b)$ równa się $+b^2$, więc daje znak plus: $+3ab^2$,
- czwarty składnik $(-b)^3$ zawiera **trzecią** potęgę liczby $(-b)$ (wykładnik nieparzysty), więc daje znak minus: $-b^3$.

Zwróć uwagę na strukturę obu wzorów: wykładniki przy literze $a$ maleją kolejno ($3, 2, 1, 0$), wykładniki przy literze $b$ rosną kolejno ($0, 1, 2, 3$), suma wykładników w każdym składniku wynosi zawsze $3$, a współczynniki liczbowe tworzą symetryczny ciąg $1, 3, 3, 1$.

```callout
kind: definicja
title: Sześcian sumy i sześcian różnicy
text: |
  Dla dowolnych liczb rzeczywistych $a$ i $b$ zachodzą tożsamości:

  $$
  (a + b)^3 = a^3 + 3a^2 b + 3ab^2 + b^3
  $$

  $$
  (a - b)^3 = a^3 - 3a^2 b + 3ab^2 - b^3
  $$

  W sześcianie różnicy znaki stojące przy kolejnych wyrazach występują naprzemiennie ($+, -, +, -$), ponieważ wynikają z parzystości wykładnika przy czynniku $(-b)$.
```

```callout
kind: uwaga
title: Najczęstsza pułapka – nawias przy potęgowaniu współczynnika
text: 'Gdy rozwijasz wyrażenie typu $(2x - 3)^3$, w roli litery $a$ występuje cały jednomian $2x$, a nie sama zmienna $x$. Dlatego zawsze wpisuj wyrażenie $2x$ w nawias: $(2x)^3$ daje $8x^3$ (a nie $2x^3$), natomiast $(2x)^2$ daje $4x^2$ (a nie $2x^2$).'
```

Prześledź dokładnie rozwinięcie konkretnego dwumianu ze współczynnikiem przy zmiennej $x$.

```derivation
title: Przykład 1 – Rozwinięcie wyrażenia (2x − 3)³ bez pomyłek znakowych
intro: 'Rozwiniemy sześcian różnicy $(2x - 3)^3$, podstawiając $a = 2x$ oraz $b = 3$ do wzoru $(a - b)^3 = a^3 - 3a^2 b + 3ab^2 - b^3$.'
steps:
  - label: Krok 1 – Podstawienie wyrażeń w nawiasach
    eq: '(2x - 3)^3 = (2x)^3 - 3 \cdot (2x)^2 \cdot 3 + 3 \cdot (2x) \cdot 3^2 - 3^3'
    op: 'Najpierw obliczamy wszystkie potęgi: $(2x)^3$, $(2x)^2$, $3^2$ oraz $3^3$'
    why: 'Zgodnie z kolejnością działań potęgowanie wykonujemy przed mnożeniem. Taka kolejność chroni przed błędnym pomnożeniem $3 \cdot 2x$ przed podniesieniem jednomianu $2x$ do kwadratu.'
  - label: Krok 2 – Obliczenie potęg
    eq: '(2x - 3)^3 = 8x^3 - 3 \cdot 4x^2 \cdot 3 + 3 \cdot 2x \cdot 9 - 27'
    op: 'Mnożymy współczynniki liczbowe w środkowych wyrazach'
    why: 'Łączymy czynniki liczbowe w każdym jednomianie ($3 \cdot 4 \cdot 3 = 36$ oraz $3 \cdot 2 \cdot 9 = 54$), aby otrzymać uporządkowany wielomian.'
  - label: Krok 3 – Uporządkowany wynik
    eq: '(2x - 3)^3 = 8x^3 - 36x^2 + 54x - 27'
    note: 'Szybki test kontrolny dla $x = 2$: lewa strona to $(2 \cdot 2 - 3)^3$, co daje $1^3$, czyli $1$. Prawa strona to $64 - 144 + 108 - 27$, co także daje $1$. Wyniki są zgodne.'
result: 'Po rozwinięciu otrzymujemy wielomian $8x^3 - 36x^2 + 54x - 27$.'
```

## Różnica sześcianów i suma sześcianów – rozkład na czynniki

Przypomnij sobie sytuację z wyrażeń drugiego stopnia: różnicę kwadratów $a^2 - b^2$ rozkładamy jako $(a - b)(a + b)$, ale **sumy kwadratów** $a^2 + b^2$ nie da się rozłożyć na czynniki stopnia pierwszego w zbiorze liczb rzeczywistych. Dlaczego? Ponieważ dla każdych niezerowych liczb rzeczywistych $a$ i $b$ suma $a^2 + b^2$ jest ściśle dodatnia i nigdy się nie zeruje.

W trzeciej potędze sytuacja zmienia się fundamentalnie, ponieważ wykładnik $3$ jest liczbą **nieparzystą**. Jeśli wstawisz $a = b$ do różnicy $a^3 - b^3$, otrzymasz $b^3 - b^3 = 0$. Natomiast jeśli wstawisz $a = -b$ do sumy $a^3 + b^3$, otrzymasz $(-b)^3 + b^3$, co daje $-b^3 + b^3$, czyli $0$! Skoro zarówno różnica $a^3 - b^3$, jak i suma $a^3 + b^3$ potrafią przyjąć wartość zero, to **obie** dają się rozłożyć na iloczyn dwumianu i trójmianu kwadratowego.

```scene
model: matematyka/szescian-sumy-klocki
title: Różnica sześcianów jako płyta
caption: 'Z kostki $a \times a \times a$ wyjmujemy narożnik $b \times b \times b$. Reszta rozpada się na trzy bloki, a każdy ma jeden wymiar równy $a - b$. Etap zmieniasz przyciskami pod sceną, model obracasz, przeciągając go.'
height: 460
params: { tryb: roznica, a: 5, b: 2, etap: 0 }
controls:
  - id: etap
    label: Etap
    type: choice
    value: 0
    options: [{ value: 0, label: 'kostka a³' }, { value: 1, label: 'bez b³' }, { value: 2, label: 'płyta' }]
  - { id: a, label: 'a', type: slider, min: 2, max: 5, step: 1, value: 5 }
  - { id: b, label: 'b (mniejsze od a)', type: slider, min: 1, max: 4, step: 1, value: 2 }
steps:
  - title: Kostka i narożnik
    text: 'Kostka o krawędzi $a = 5$ ma objętość $125$. W narożniku siedzi mała kostka $b^3 = 2^3 = 8$.'
    focus: szescian-b
    state: { a: 5, b: 2, etap: 0 }
  - title: Wyjmujemy b³
    text: 'Zostaje $125 - 8 = 117$ – i trzy bloki. Każdy ma jedną krawędź $a - b = 3$.'
    state: { a: 5, b: 2, etap: 1 }
  - title: Blok (a − b)·a²
    text: 'Największy blok: $3 \cdot 5 \cdot 5 = 75$.'
    focus: blok-a2
    state: { a: 5, b: 2, etap: 1 }
  - title: Bloki (a − b)·ab i (a − b)·b²
    text: 'Pozostałe dwa: $3 \cdot 5 \cdot 2 = 30$ oraz $3 \cdot 2 \cdot 2 = 12$. Razem $75 + 30 + 12 = 117$.'
    state: { a: 5, b: 2, etap: 1 }
  - title: Jedna płyta
    text: 'Obracamy bloki tak, by krawędź $a - b$ stała pionowo, i ustawiamy obok siebie. Powstaje płyta grubości $3$ o podstawie $25 + 10 + 4 = 39$: $5^3 - 2^3 = 3 \cdot 39 = 117$, czyli $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$.'
    state: { a: 5, b: 2, etap: 2 }
  - title: Bez dwójki przy ab
    text: 'W podstawie płyty jest jeden prostokąt $ab$, a nie dwa. Dlatego w nawiasie stoi $a^2 + ab + b^2$, a nie $a^2 + 2ab + b^2$. Zmień $a$ i $b$ i sprawdź.'
    focus: blok-ab
    state: { a: 4, b: 1, etap: 2 }
parts:
  - id: szescian-b
    name: Narożnik b³
    text: 'Mała kostka, którą odejmujemy.'
  - id: blok-a2
    name: Blok (a − b)·a²
    text: 'Wymiary $(a - b) \times a \times a$.'
  - id: blok-ab
    name: Blok (a − b)·ab
    text: 'Wymiary $(a - b) \times a \times b$.'
  - id: blok-b2
    name: Blok (a − b)·b²
    text: 'Wymiary $(a - b) \times b \times b$.'
```

Sprawdźmy ten mechanizm na konkretnych liczbach $a = 5$ oraz $b = 2$, zanim zapiszemy ogólny dowód:

- **Różnica sześcianów:** wyrażenie $5^3 - 2^3$ wynosi $125 - 8$, czyli $117$. Tymczasem iloczyn $(5 - 2)(5^2 + 5 \cdot 2 + 2^2)$ wynosi $3 \cdot (25 + 10 + 4)$, czyli $3 \cdot 39$, co także daje dokładnie $117$.
- **Suma sześcianów:** wyrażenie $5^3 + 2^3$ wynosi $125 + 8$, czyli $133$. Tymczasem iloczyn $(5 + 2)(5^2 - 5 \cdot 2 + 2^2)$ wynosi $7 \cdot (25 - 10 + 4)$, czyli $7 \cdot 19$, co także daje dokładnie $133$.

Zauważ dwie kluczowe cechy drugiego nawiasu: po pierwsze, przed iloczynem $ab$ **nie ma cyfry $2$** (jest sam wyraz $ab$, a nie $2ab$). Po drugie, znak przed $ab$ jest zawsze przeciwny do znaku w pierwszym nawiasie. Sprawdźmy w wyprowadzeniu, dlaczego dokładnie taki zestaw składników powoduje idealne wyzerowanie wszystkich wyrazów mieszanych.

```derivation
title: Wyprowadzenie wzoru na różnicę sześcianów i sumę sześcianów
intro: 'Wymnożymy prawą stronę wzoru na różnicę sześcianów, aby zobaczyć mechanizm wzajemnego skracania się wyrazów mieszanych.'
steps:
  - label: Krok 1 – Punkt wyjścia dla różnicy sześcianów
    eq: '(a - b)(a^2 + ab + b^2)'
    op: 'Mnożymy każdy wyraz drugiego nawiasu najpierw przez $a$, a następnie przez $(-b)$'
    why: 'Rozpisanie iloczynu na sześć jednomianów pokaże dokładnie, które składniki mają przeciwne znaki.'
  - label: Krok 2 – Rozpisanie sześciu iloczynów
    eq: 'a^3 + a^2 b + ab^2 - a^2 b - ab^2 - b^3'
    op: 'Redukujemy pary wyrazów przeciwnych: $+a^2 b - a^2 b$ oraz $+ab^2 - ab^2$'
    why: 'Brak czynnika $2$ przy wyrazie $ab$ sprawia, że współczynniki przy $a^2 b$ wynoszą $+1$ oraz $-1$, a przy $ab^2$ także $+1$ oraz $-1$. Gdyby w nawiasie stało $2ab$, wyrazy mieszane nie zniosłyby się całkowicie.'
  - label: Krok 3 – Różnica sześcianów
    eq: 'a^3 - b^3 = (a - b)(a^2 + ab + b^2)'
    op: 'Zastępujemy liczbę $b$ liczbą $(-b)$ po obu stronach otrzymanej tożsamości'
    why: 'Skoro tożsamość zachodzi dla dowolnych liczb rzeczywistych, podstawienie $(-b)$ w miejsce $b$ daje od razu wzór na sumę sześcianów bez powtarzania mnożenia.'
  - label: Krok 4 – Podstawienie liczby przeciwnej
    eq: 'a^3 - (-b)^3 = (a - (-b))(a^2 + a(-b) + (-b)^2)'
    op: 'Upraszczamy znaki przy potęgach liczby $(-b)$: $(-b)^3 = -b^3$ oraz $(-b)^2 = b^2$'
    why: 'Podwójny minus daje plus, natomiast pojedynczy minus przed $ab$ zmienia znak środkowego wyrazu w drugim nawiasie.'
  - label: Krok 5 – Suma sześcianów
    eq: 'a^3 + b^3 = (a + b)(a^2 - ab + b^2)'
result: 'Udowodniliśmy obie tożsamości: $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ oraz $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$.'
```

```callout
kind: definicja
title: Różnica sześcianów i suma sześcianów
text: |
  Dla dowolnych liczb rzeczywistych $a$ i $b$ zachodzą wzory rozkładu:

  $$
  a^3 - b^3 = (a - b)(a^2 + ab + b^2)
  $$

  $$
  a^3 + b^3 = (a + b)(a^2 - ab + b^2)
  $$

  Trójmiany $a^2 + ab + b^2$ oraz $a^2 - ab + b^2$ nazywamy **niepełnymi kwadratami** sumy i różnicy, ponieważ w środkowym wyrazie nie występuje współczynnik $2$.
```

```callout
kind: zapamietaj
title: 'Reguła znaków bez zgadywania: Taki sam – Przeciwny – Zawsze plus'
text: |
  Porównaj znaki we wzorach $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ oraz $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$:

  1. **Pierwszy nawias** otrzymuje **taki sam** znak, jaki stoi między sześcianami $a^3$ i $b^3$.
  2. **Środkowy wyraz drugiego nawiasu** ($ab$) otrzymuje znak **przeciwny** do znaku między sześcianami.
  3. **Ostatni wyraz** ($b^2$) ma **zawsze plus**.

  Ważna własność: dla $b \neq 0$ wyróżnik trójmianu $a^2 \pm ab + b^2$ (traktowanego jako funkcja zmiennej $a$) wynosi $\Delta = b^2 - 4b^2$, czyli $\Delta = -3b^2$, co jest zawsze liczbą ujemną ($\Delta < 0$). Oznacza to, że niepełnego kwadratu **nie da się już rozłożyć dalej** na czynniki liniowe w zbiorze liczb rzeczywistych!
```

## Zastosowania: rozkład wyrażeń i usuwanie niewymierności z pierwiastkiem trzeciego stopnia

Wzory na $a^3 - b^3$ oraz $a^3 + b^3$ pozwalają rozwiązać problem, przed którym wzory drugiego stopnia były bezradne: usuwanie pierwiastków trzeciego stopnia z mianownika ułamka. Jeśli w mianowniku widzisz różnicę $\sqrt[3]{5} - \sqrt[3]{2}$, to pomnożenie przez sumę $\sqrt[3]{5} + \sqrt[3]{2}$ nic nie da, ponieważ otrzymasz $\sqrt[3]{25} - \sqrt[3]{4}$ – pierwiastki nadal pozostaną w mianowniku!

Rozwiązanie daje wzór $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$. Traktujemy cały mianownik jako pierwszy nawias $(a - b)$, a następnie mnożymy licznik i mianownik przez brakujący drugi nawias $(a^2 + ab + b^2)$. Wtedy w mianowniku oba pierwiastki podnoszą się do trzeciej potęgi i znikają całkowicie.

```derivation
title: Przykład 2 – Usuwanie niewymierności trzeciego stopnia z mianownika
intro: 'Usuniemy niewymierność z mianownika ułamka $\frac{6}{\sqrt[3]{5} - \sqrt[3]{2}}$, dobierając czynnik ze wzoru na różnicę sześcianów.'
steps:
  - label: Krok 1 – Rozpoznanie wyrażenia $a - b$ w mianowniku
    text: 'Przyjmujemy $a = \sqrt[3]{5}$ oraz $b = \sqrt[3]{2}$. Brakującym czynnikiem z wzoru $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ jest niepełny kwadrat $a^2 + ab + b^2$.'
    eq: '\frac{6}{\sqrt[3]{5} - \sqrt[3]{2}}'
    op: 'Mnożymy licznik i mianownik ułamka przez wyrażenie $(\sqrt[3]{5})^2 + \sqrt[3]{5}\cdot\sqrt[3]{2} + (\sqrt[3]{2})^2$'
    why: 'Czynnik $(\sqrt[3]{5})^2 + \sqrt[3]{5}\cdot\sqrt[3]{2} + (\sqrt[3]{2})^2$ jest sumą trzech liczb dodatnich, więc jest różny od zera. Pomnożenie licznika i mianownika przez tę samą liczbę niezerową nie zmienia wartości ułamka.'
  - label: Krok 2 – Rozszerzenie ułamka
    eq: '\frac{6\left((\sqrt[3]{5})^2 + \sqrt[3]{5}\cdot\sqrt[3]{2} + (\sqrt[3]{2})^2\right)}{(\sqrt[3]{5} - \sqrt[3]{2})\left((\sqrt[3]{5})^2 + \sqrt[3]{5}\cdot\sqrt[3]{2} + (\sqrt[3]{2})^2\right)}'
    op: 'W mianowniku zwijamy iloczyn do postaci $a^3 - b^3$, a w liczniku zapisujemy iloczyny pod wspólnym pierwiastkiem trzeciego stopnia'
    why: 'Dzięki wzorowi $(a - b)(a^2 + ab + b^2) = a^3 - b^3$ w mianowniku uzyskujemy trzecie potęgi pierwiastków, które dają liczby całkowite.'
  - label: Krok 3 – Wykorzystanie wzoru na różnicę sześcianów
    eq: '\frac{6(\sqrt[3]{25} + \sqrt[3]{10} + \sqrt[3]{4})}{(\sqrt[3]{5})^3 - (\sqrt[3]{2})^3}'
    op: 'Obliczamy trzecie potęgi pierwiastków w mianowniku: $5 - 2 = 3$'
    why: 'Z definicji pierwiastka trzeciego stopnia mamy $(\sqrt[3]{5})^3 = 5$ oraz $(\sqrt[3]{2})^3 = 2$.'
  - label: Krok 4 – Obliczenie mianownika
    eq: '\frac{6(\sqrt[3]{25} + \sqrt[3]{10} + \sqrt[3]{4})}{3}'
    op: 'Skracamy czynnik liczbowy $6$ w liczniku z mianownikiem $3$'
    why: 'Liczba $6$ stoi jako czynnik przed całym nawiasem w liczniku, więc możemy podzielić licznik i mianownik przez $3$.'
  - label: Krok 5 – Postać bez niewymierności w mianowniku
    eq: '2(\sqrt[3]{25} + \sqrt[3]{10} + \sqrt[3]{4})'
result: 'Po usunięciu niewymierności z mianownika otrzymujemy wyrażenie $2(\sqrt[3]{25} + \sqrt[3]{10} + \sqrt[3]{4})$.'
```

Sprawdź swoją czujność na znaki oraz obecność czynnika $2$ w poniższym dopasowaniu par.

```match
title: Dopasuj wyrażenie do jego poprawnej postaci
task: 'Połącz każde wyrażenie z lewej kolumny z równoważnym zapisem po prawej stronie. Zwróć uwagę na znaki i współczynniki.'
pairs:
  - left: '$(x + 2)^3$'
    right: '$x^3 + 6x^2 + 12x + 8$'
  - left: '$x^3 + 8$'
    right: '$(x + 2)(x^2 - 2x + 4)$'
  - left: '$x^3 - 8$'
    right: '$(x - 2)(x^2 + 2x + 4)$'
  - left: '$(x - 2)^3$'
    right: '$x^3 - 6x^2 + 12x - 8$'
```

## Zadania do samodzielnego rozwiązania

```reveal
title: Zadanie 1 – Różnica dwóch sześcianów dwumianów
prompt: 'Rozwiń i doprowadź do najprostszej postaci wyrażenie $(x + 2)^3 - (x - 2)^3$.'
hint: 'Rozwiń osobno oba nawiasy, a cały wynik drugiego rozwinięcia umieść w nawiasie ze względu na znak minus stojący pomiędzy wyrażeniami.'
steps:
  - label: Krok 1 – Zapisanie wyrażenia wyjściowego
    eq: '(x + 2)^3 - (x - 2)^3'
    op: 'Stosujemy wzory na sześcian sumy i sześcian różnicy dla $a = x$ oraz $b = 2$'
    why: 'Rozwinięcie każdego sześcianu osobno z zachowaniem nawiasu po znaku minus chroni przed błędem zmiany znaków w drugim wielomianie.'
  - label: Krok 2 – Rozwinięcie obu sześcianów
    eq: '(x^3 + 3 \cdot x^2 \cdot 2 + 3 \cdot x \cdot 2^2 + 2^3) - (x^3 - 3 \cdot x^2 \cdot 2 + 3 \cdot x \cdot 2^2 - 2^3)'
    op: 'Obliczamy potęgi i mnożymy współczynniki liczbowe w obu nawiasach'
    why: 'Uproszczenie współczynników przed zdjęciem nawiasu czyni redukcję wyrazów podobnych przejrzystą.'
  - label: Krok 3 – Uproszczenie zawartości nawiasów
    eq: '(x^3 + 6x^2 + 12x + 8) - (x^3 - 6x^2 + 12x - 8)'
    op: 'Opuszczamy nawiasy, zmieniając znak każdego wyrazu w drugim nawiasie'
    why: 'Znak minus przed drugim nawiasem oznacza mnożenie całego drugiego wielomianu przez $(-1)$.'
  - label: Krok 4 – Zdjęcie nawiasów
    eq: 'x^3 + 6x^2 + 12x + 8 - x^3 + 6x^2 - 12x + 8'
    op: 'Redukujemy wyrazy podobne: $x^3 - x^3$, $6x^2 + 6x^2$, $12x - 12x$ oraz $8 + 8$'
    why: 'Wyrazy z nieparzystymi potęgami zmiennej $x$ mają przeciwne znaki i znoszą się wzajemnie, a wyrazy z parzystymi potęgami podwajają się.'
  - label: Krok 5 – Postać końcowa
    eq: '12x^2 + 16'
result: 'Po uproszczeniu wyrażenie $(x + 2)^3 - (x - 2)^3$ przyjmuje postać $12x^2 + 16$.'
```

```reveal
title: Zadanie 2 – Rozkład wielomianu na czynniki możliwie najniższych stopni
prompt: 'Rozłóż wielomian $W(x) = 16x^4 - 54x$ na czynniki możliwie najniższych stopni w zbiorze liczb rzeczywistych.'
hint: 'Zanim użyjesz wzoru na różnicę sześcianów, wyłącz przed nawias największy wspólny czynnik obu jednomianów.'
steps:
  - label: Krok 1 – Wyjściowa postać wielomianu
    eq: 'W(x) = 16x^4 - 54x'
    op: 'Wyłączamy przed nawias wspólny czynnik $2x$'
    why: 'Liczby $16$ i $54$ dzielą się przez $2$, a oba składniki zawierają zmienną $x$. Po wyłączeniu $2x$ w nawiasie pojawią się dokładne sześciany $8x^3$ oraz $27$.'
  - label: Krok 2 – Wyłączenie wspólnego czynnika
    eq: 'W(x) = 2x(8x^3 - 27)'
    op: 'Zapisujemy wyrazy w nawiasie w postaci trzecich potęg: $8x^3 = (2x)^3$ oraz $27 = 3^3$'
    why: 'Jawne zapisanie podstaw $a = 2x$ oraz $b = 3$ zapobiega pomyłkom przy budowaniu niepełnego kwadratu.'
  - label: Krok 3 – Rozpoznanie różnicy sześcianów
    eq: 'W(x) = 2x\left((2x)^3 - 3^3\right)'
    op: 'Stosujemy wzór $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ dla $a = 2x$ oraz $b = 3$'
    why: 'Rozkładamy wyrażenie trzeciego stopnia na iloczyn czynnika liniowego i kwadratowego.'
  - label: Krok 4 – Zastosowanie wzoru na różnicę sześcianów
    eq: 'W(x) = 2x(2x - 3)\left((2x)^2 + 2x \cdot 3 + 3^2\right)'
    op: 'Obliczamy potęgi i iloczyn wewnątrz trzeciego nawiasu'
    why: 'Zapisujemy czynnik kwadratowy w uporządkowanej postaci ogólnej, aby móc zbadać jego wyróżnik.'
  - label: Krok 5 – Postać rozłożona
    eq: 'W(x) = 2x(2x - 3)(4x^2 + 6x + 9)'
    note: 'Wyróżnik trójmianu $4x^2 + 6x + 9$ wynosi $\Delta = 36 - 144$, czyli $\Delta = -108$. Ponieważ $\Delta < 0$, tego czynnika kwadratowego nie można już rozłożyć nad $\mathbb{R}$.'
result: 'Pełny rozkład nad zbiorem liczb rzeczywistych ma postać $W(x) = 2x(2x - 3)(4x^2 + 6x + 9)$.'
```

```reveal
title: Zadanie 3 – Suma sześcianów z zadanej sumy i iloczynu
prompt: 'Liczby rzeczywiste $x$ i $y$ spełniają warunki $x + y = 5$ oraz $xy = 4$. Oblicz wartość wyrażenia $x^3 + y^3$, nie wyznaczając wartości liczb $x$ i $y$.'
hint: 'Zapisz wzór na sześcian sumy $(x + y)^3$ i wyłącz wspólny czynnik $3xy$ ze środkowych wyrazów.'
steps:
  - label: 'Krok 1 – Punkt wyjścia: sześcian sumy'
    eq: '(x + y)^3 = x^3 + 3x^2 y + 3xy^2 + y^3'
    op: 'Grupujemy wyrazy skrajne $x^3 + y^3$, a ze środkowych wyłączamy wspólny czynnik $3xy$'
    why: 'Chcemy wyrazić szukaną sumę $x^3 + y^3$ wyłącznie za pomocą danych w zadaniu wyrażeń $(x + y)$ oraz $xy$.'
  - label: Krok 2 – Wyłączenie czynnika $3xy$
    eq: '(x + y)^3 = x^3 + y^3 + 3xy(x + y)'
    op: 'Odejmujemy wyrażenie $3xy(x + y)$ od obu stron równości'
    why: 'Izolujemy szukaną sumę $x^3 + y^3$ po jednej stronie równania.'
  - label: Krok 3 – Wyznaczenie wzoru na $x^3 + y^3$
    eq: 'x^3 + y^3 = (x + y)^3 - 3xy(x + y)'
    op: 'Podstawiamy dane z treści zadania: $x + y = 5$ oraz $xy = 4$'
    why: 'Wszystkie wielkości po prawej stronie są już znane, więc możemy przejść bezpośrednio do obliczenia liczbowego.'
  - label: Krok 4 – Podstawienie danych liczbowych
    eq: 'x^3 + y^3 = 5^3 - 3 \cdot 4 \cdot 5'
    op: 'Obliczamy potęgę $5^3 = 125$ oraz iloczyn $3 \cdot 4 \cdot 5 = 60$'
    why: 'Wykonujemy działania arytmetyczne zgodnie z kolejnością działań.'
  - label: Krok 5 – Wartość końcowa
    eq: 'x^3 + y^3 = 65'
result: 'Wartość wyrażenia $x^3 + y^3$ wynosi $65$.'
```

## Sprawdź się

```quiz
title: Sprawdź, czy opanujesz wzory trzeciego stopnia bez zgadywania znaków
questions:
  - question: 'Który wielomian jest poprawnym rozwinięciem wyrażenia $(2a - 1)^3$?'
    options:
      - text: '$8a^3 - 6a^2 + 6a - 1$'
        feedback: 'W drugim składniku mamy $-3 \cdot (2a)^2 \cdot 1$, gdzie $(2a)^2 = 4a^2$, a więc współczynnik przy $a^2$ wynosi $-3 \cdot 4 = -12$.'
      - text: '$2a^3 - 12a^2 + 6a - 1$'
        feedback: 'Pamiętaj o potęgowaniu współczynnika liczbowego: $(2a)^3$ wynosi $2^3 \cdot a^3$, czyli $8a^3$.'
      - text: '$8a^3 - 12a^2 + 6a - 1$'
        correct: true
      - text: '$8a^3 - 12a^2 - 6a - 1$'
        feedback: 'W sześcianie różnicy znaki występują naprzemiennie ($+, -, +, -$), ponieważ w trzecim składniku mamy $(-1)^2 = +1$.'
    explanation: |
      Podstawiamy $2a$ oraz $1$ do wzoru na sześcian różnicy:

      $$
      (2a - 1)^3 = (2a)^3 - 3 \cdot (2a)^2 \cdot 1 + 3 \cdot (2a) \cdot 1^2 - 1^3
      $$

      Po obliczeniu potęg i wymnożeniu współczynników dostajemy:

      $$
      (2a - 1)^3 = 8a^3 - 12a^2 + 6a - 1
      $$
  - question: 'Który iloczyn jest poprawnym rozkładem wielomianu $27x^3 + 8$ na czynniki?'
    options:
      - text: '$(3x + 2)(9x^2 + 6x + 4)$'
        feedback: 'W sumie sześcianów znak przy środkowym wyrazie drugiego nawiasu musi być przeciwny do znaku w pierwszym nawiasie.'
      - text: '$(3x + 2)(9x^2 - 6x + 4)$'
        correct: true
      - text: '$(3x + 2)(9x^2 - 12x + 4)$'
        feedback: 'W drugim nawiasie stoi niepełny kwadrat (iloczyn $ab$ bez mnożenia przez $2$), więc środkowy wyraz to $-3x \cdot 2 = -6x$, a nie $-12x$.'
      - text: '$(3x + 2)^3$'
        feedback: 'Wyrażenie $(3x + 2)^3$ zawiera po rozwinięciu dodatkowe składniki $54x^2 + 36x$, których nie ma w wielomianie $27x^3 + 8$.'
    explanation: |
      Zapisujemy oba składniki jako sześciany: $27x^3 = (3x)^3$ oraz $8 = 2^3$. Następnie stosujemy wzór $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$:

      $$
      (3x)^3 + 2^3 = (3x + 2)\left((3x)^2 - 3x \cdot 2 + 2^2\right)
      $$

      Po uproszczeniu drugiego nawiasu otrzymujemy:

      $$
      27x^3 + 8 = (3x + 2)(9x^2 - 6x + 4)
      $$
  - question: 'Przez jakie wyrażenie należy pomnożyć licznik i mianownik ułamka $\frac{1}{\sqrt[3]{3} + 1}$, aby usunąć niewymierność z mianownika?'
    options:
      - text: '$\sqrt[3]{3} - 1$'
        feedback: 'Iloczyn $(\sqrt[3]{3} + 1)(\sqrt[3]{3} - 1)$ daje $\sqrt[3]{9} - 1$, więc pierwiastek trzeciego stopnia nadal zostaje w mianowniku.'
      - text: '$\sqrt[3]{9} + \sqrt[3]{3} + 1$'
        feedback: 'Dla sumy $(\sqrt[3]{3} + 1)$ w pierwszym nawiasie drugi nawias wymaga znaku minus przed wyrazem mieszanym, aby wyrazy pośrednie się zniosły.'
      - text: '$\sqrt[3]{9} - 2\sqrt[3]{3} + 1$'
        feedback: 'W drugim nawiasie wzoru na sumę sześcianów nie ma współczynnika $2$ przed wyrazem $ab$.'
      - text: '$\sqrt[3]{9} - \sqrt[3]{3} + 1$'
        correct: true
    explanation: |
      W mianowniku mamy sumę $a + b$ dla $a = \sqrt[3]{3}$ oraz $b = 1$. Aby uzyskać sumę sześcianów $a^3 + b^3$, mnożymy przez niepełny kwadrat różnicy $a^2 - ab + b^2$:

      $$
      a^2 - ab + b^2 = (\sqrt[3]{3})^2 - \sqrt[3]{3} \cdot 1 + 1^2
      $$

      Po uproszczeniu otrzymujemy czynnik $\sqrt[3]{9} - \sqrt[3]{3} + 1$, a nowy mianownik przyjmuje wartość całkowitą:

      $$
      (\sqrt[3]{3})^3 + 1^3 = 4
      $$
  - question: 'Wiadomo, że liczby rzeczywiste $x$ i $y$ spełniają warunki $x - y = 4$ oraz $xy = 3$. Ile wynosi wartość wyrażenia $x^3 - y^3$?'
    options:
      - text: '$100$'
        correct: true
      - text: '$64$'
        feedback: 'Liczba $64$ to wartość $(x - y)^3$. Pamiętaj, że $x^3 - y^3$ różni się od $(x - y)^3$ o składnik $+3xy(x - y)$.'
      - text: '$28$'
        feedback: 'Sprawdź znak przy przenoszeniu wyrazu $-3xy(x - y)$ na drugą stronę równania: we wzorze na $x^3 - y^3$ dodajemy $3xy(x - y)$, a nie odejmujemy.'
      - text: '$76$'
        feedback: 'Czynnik $3xy(x - y)$ wynosi $3 \cdot 3 \cdot 4 = 36$, a nie $12$.'
    explanation: |
      Korzystamy ze wzoru na sześcian różnicy $(x - y)^3 = x^3 - y^3 - 3xy(x - y)$, z którego wyznaczamy różnicę sześcianów:

      $$
      x^3 - y^3 = (x - y)^3 + 3xy(x - y)
      $$

      Podstawiamy dane $x - y = 4$ oraz $xy = 3$:

      $$
      x^3 - y^3 = 4^3 + 3 \cdot 3 \cdot 4
      $$

      Obliczamy sumę $64 + 36$, co daje wynik:

      $$
      x^3 - y^3 = 100
      $$
```

## Podsumowanie

- **Sześcian sumy i sześcian różnicy** mają postać $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$ oraz $(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$. Znaki w drugim wzorze wynikają z podstawienia $(-b)$ w miejsce $b$ i parzystości wykładników.
- **Podstawiając złożony jednomian** (np. $a = 2x$), zawsze zapisuj ten jednomian w nawiasie, aby potęga zadziałała zarówno na współczynnik liczbowy, jak i na zmienną.
- **Różnica i suma sześcianów** rozkładają się nad $\mathbb{R}$ według wzorów $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ oraz $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$. Reguła znaków to **taki sam – przeciwny – zawsze plus**.
- **Niepełny kwadrat** $a^2 \pm ab + b^2$ nie zawiera współczynnika $2$ przy iloczynie $ab$ i dla $b \neq 0$ nie rozkłada się dalej na czynniki liniowe w zbiorze liczb rzeczywistych.
- **Tożsamości trzeciego stopnia w praktyce** pozwalają usuwać pierwiastki trzeciego stopnia z mianownika ułamka oraz wyznaczać wartości wyrażeń $x^3 \pm y^3$ wyłącznie na podstawie sumy/różnicy i iloczynu liczb $x$ i $y$.
