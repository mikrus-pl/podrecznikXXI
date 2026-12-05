---
title: 'Wzory skróconego mnożenia wyższych stopni: (a ± b)³, a³ ± b³ oraz aⁿ − bⁿ bez zgadywania znaków'
requirements: ["II.5"]
minutes: 45
status: recenzja
goals:
  - wyprowadzisz wzory na sześcian sumy $(a + b)^3$ i sześcian różnicy $(a - b)^3$ oraz wyjaśnisz naprzemienność znaków,
  - zastosujesz wzory na różnicę i sumę sześcianów $a^3 \pm b^3$ do rozkładu wyrażeń na czynniki i uzasadnisz, dlaczego niepełny kwadrat nie rozkłada się dalej w liczbach rzeczywistych,
  - usuniesz niewymierność z mianownika zawierającego sumę lub różnicę pierwiastków trzeciego stopnia,
  - zastosujesz uogólniony wzór na $a^n - b^n$ do rozkładu wielomianów oraz do prostych dowodów podzielności.
keywords: [wzory skróconego mnożenia, sześcian sumy, sześcian różnicy, różnica sześcianów, suma sześcianów, niepełny kwadrat, usuwanie niewymierności, rozkład na czynniki]
---

## Dlaczego sześcian sumy (a + b)³ to znacznie więcej niż a³ + b³?

W klasie podstawowej wielokrotnie pojawia się pokusa, by napisać $(a + b)^2 = a^2 + b^2$ – i geometryczny rysunek kwadratu natychmiast pokazuje, że brakuje dwóch prostokątów $2ab$. W trzech wymiarach strata przy błędzie $(a + b)^3 = a^3 + b^3$ jest jeszcze bardziej drastyczna: dla $a = 3$ oraz $b = 2$ duży sześcian o krawędzi $3 + 2 = 5$ ma objętość $5^3 = 125$, podczas gdy dwa osobne sześciany $3^3 + 2^3 = 27 + 8$ dają zaledwie $35$ – aż $90$ jednostek objętości znika!

Na poziomie rozszerzonym spotykasz wyrażenia trzeciego, czwartego i piątego stopnia w równaniach wielomianowych, w usuwaniu niewymierności z pierwiastkami sześciennymi i w dowodach podzielności. Zamiast uczyć się długich wzorów na pamięć i zgadywać znaki plus albo minus, zobaczysz w tej lekcji ich dokładną budowę – zarówno przestrzenną, jak i algebraiczną.

```recap
title: Zanim zaczniesz – odśwież wzory drugiego stopnia i mnożenie sum
prompt: Rozwiń odpowiednią kartę, jeśli chcesz szybko sprawdzić wzory kwadratowe, wyłączanie przed nawias lub mnożenie wielomianów.
tabs:
  - label: Wzory drugiego stopnia
    text: 'Dla dowolnych liczb rzeczywistych $a$ i $b$ zachodzą trzy podstawowe tożsamości: $(a + b)^2 = a^2 + 2ab + b^2$, $(a - b)^2 = a^2 - 2ab + b^2$ oraz różnica kwadratów $a^2 - b^2 = (a - b)(a + b)$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Otwórz lekcję o wzorach skróconego mnożenia
  - label: Wyłączanie wspólnego czynnika
    text: 'Jeśli wszystkie składniki sumy dzielą się przez ten sam czynnik, wyłączamy go przed nawias, np. $a^3 - a^2b = a^2(a - b)$. Jest to pierwsza czynność przy każdym rozkładzie wyrażenia na czynniki.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-1
    linkLabel: Otwórz lekcję o wyłączaniu czynnika przed nawias
  - label: Mnożenie sum algebraicznych
    text: 'Mnożąc dwie sumy algebraiczne (wielomiany), mnożymy **każdy** wyraz pierwszego nawiasu przez **każdy** wyraz drugiego nawiasu, pilnując znaków, a na końcu redukujemy wyrazy podobne.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/dzialania-na-wielomianach
    linkLabel: Otwórz lekcję o działaniach na wielomianach
```

## Skąd w (a + b)³ biorą się współczynniki 1, 3, 3, 1? Model przestrzenny

Rozsuń sześcian o krawędzi $a + b$ w poniższym modelu 3D. Zobaczysz dokładnie **osiem klocków**: jeden duży sześcian $a^3$, trzy płaskie płyty o wymiarach $a \times a \times b$, trzy podłużne belki o wymiarach $a \times b \times b$ oraz jeden mały sześcian narożny $b^3$. Liczby klocków każdego rodzaju ($1, 3, 3, 1$) to dokładnie współczynniki we wzorze na sześcian sumy.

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
    text: 'Ustaw $a = 4$ i $b = 1$ – krawędź znów wynosi $5$, ale cięcie jest inne. Policz płyty $3a^2b$ i belki $3ab^2$, a potem sprawdź, czy osiem klocków daje razem $125$.'
    state: { a: 3, b: 2, etap: 1 }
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

## Wyprowadzenie wzorów na (a + b)³ oraz (a − b)³ bez zgadywania znaków

Model 3D wyjaśnia sens geometryczny dla dodatnich długości $a, b > 0$. Rachunek algebraiczny pokazuje, że oba wzory obowiązują dla **wszystkich** liczb rzeczywistych $a, b \in \mathbb{R}$ – również ujemnych i równych zeru. Zwróć uwagę, jak wzór na $(a - b)^3$ powstaje w jednej linii ze wzoru na $(a + b)^3$ przez zastąpienie litery $b$ liczbą $(-b)$.

```derivation
title: 'Wyprowadzenie sześcianu sumy i sześcianu różnicy'
intro: 'Najpierw wymnażamy $(a + b)^3 = (a + b)(a + b)^2$, a potem podstawiamy $(-b)$ w miejsce $b$, aby bez żadnego zgadywania otrzymać znaki w $(a - b)^3$.'
parts:
  - label: 'a) Sześcian sumy'
    task: '(a + b)^3'
    idea: 'Rozpisujemy trzecią potęgę jako iloczyn $(a + b)(a + b)^2$, rozwijamy znany kwadrat sumy $(a + b)^2$, wymnażamy nawiasy wyraz po wyrazie i redukujemy wyrazy podobne.'
    steps:
      - eq: '(a + b)^3 = (a + b)(a + b)^2'
        op: 'Rozwijamy drugi czynnik ze wzoru $(a + b)^2 = a^2 + 2ab + b^2$'
        why: 'Z definicji potęgi $(a + b)^3 = (a + b)^1 \cdot (a + b)^2$. Zastąpienie $(a + b)^2$ rozwiniętym trójmianem sprowadza rachunek do zwykłego mnożenia sum.'
      - eq: '(a + b)(a^2 + 2ab + b^2)'
        op: 'Mnożymy najpierw składnik $a$, a potem składnik $b$ przez każdy wyraz drugiego nawiasu'
        why: 'Stosujemy rozdzielność mnożenia względem dodawania: $a(a^2 + 2ab + b^2) + b(a^2 + 2ab + b^2)$ daje sześć iloczynów.'
      - eq: '\begin{gathered}a^3 + 2a^2b + ab^2 \\ + a^2b + 2ab^2 + b^3\end{gathered}'
        op: 'Łączymy wyrazy podobne: $2a^2b + a^2b = 3a^2b$ oraz $ab^2 + 2ab^2 = 3ab^2$'
        why: 'Jednomiany o tych samych potęgach zmiennych dodajemy, sumując ich współczynniki liczbowe.'
    final: '(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3'
  - label: 'b) Sześcian różnicy'
    task: '(a - b)^3'
    idea: 'Zapisujemy różnicę $a - b$ jako sumę $a + (-b)$ i podstawiamy wyrażenie $(-b)$ w miejsce $b$ do udowodnionego przed chwilą wzoru na sześcian sumy.'
    steps:
      - eq: '(a - b)^3 = (a + (-b))^3'
        op: 'Stosujemy wzór na sześcian sumy z drugim składnikiem równym $(-b)$'
        why: 'Wzór na sześcian sumy działa dla dowolnych liczb rzeczywistych, więc wolno wstawić $(-b)$ w każde miejsce, gdzie stało $b$.'
      - eq: 'a^3 + 3a^2(-b) + 3a(-b)^2 + (-b)^3'
        op: 'Obliczamy kolejne potęgi czynnika $(-b)$'
        why: 'Nieparzyste potęgi zachowują minus: $(-b)^1 = -b$ oraz $(-b)^3 = -b^3$. Parzysta potęga znosi minus: $(-b)^2 = +b^2$. Stąd biorą się dokładnie naprzemienne znaki $+, -, +, -$!'
    final: '(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3'
result: 'W każdym składniku rozwinięcia $(a \pm b)^3$ suma wykładników przy $a$ i $b$ wynosi zawsze $3$ ($a^3, a^2b^1, a^1b^2, b^3$), a w $(a - b)^3$ minus stoi dokładnie przy nieparzystych potęgach $b$ (czyli przy $b^1$ oraz $b^3$).'
```

## Różnica i suma sześcianów oraz zagadka „niepełnego kwadratu”

Wzory na $(a \pm b)^3$ służą głównie do **rozwijania** potęgi dwumianu. Kiedy natomiast chcesz **rozłożyć na czynniki** wyrażenie $a^3 - b^3$ albo $a^3 + b^3$, używasz dwóch kolejnych tożsamości.

Najpierw zobacz pierwszą z nich na klockach.

```scene
model: matematyka/szescian-sumy-klocki
title: Różnica sześcianów jako jedna płyta
caption: 'Z kostki $a \times a \times a$ wyjmujemy narożnik $b \times b \times b$. Reszta rozpada się na trzy bloki, a każdy ma jedną krawędź równą $a - b$. Model obracasz, przeciągając go.'
height: 460
params: { tryb: roznica, a: 5, b: 3, etap: 0 }
controls:
  - id: etap
    label: Etap
    type: choice
    value: 0
    options: [{ value: 0, label: 'kostka a³' }, { value: 1, label: 'bez b³' }, { value: 2, label: 'płyta' }]
  - { id: a, label: 'a', type: slider, min: 2, max: 5, step: 1, value: 5 }
  - { id: b, label: 'b (mniejsze od a)', type: slider, min: 1, max: 4, step: 1, value: 3 }
steps:
  - title: Kostka i narożnik
    text: 'Kostka o krawędzi $a = 5$ ma objętość $125$. W jej narożniku siedzi mała kostka $b^3 = 3^3 = 27$.'
    focus: szescian-b
    state: { a: 5, b: 3, etap: 0 }
  - title: Wyjmujemy b³
    text: 'Zostaje $125 - 27 = 98$, czyli $a^3 - b^3$. Reszta rozpada się na trzy bloki i każdy ma jedną krawędź $a - b = 2$.'
    state: { a: 5, b: 3, etap: 1 }
  - title: Trzy bloki
    text: 'Objętości bloków to $2 \cdot 5 \cdot 5 = 50$, $2 \cdot 5 \cdot 3 = 30$ oraz $2 \cdot 3 \cdot 3 = 18$. Razem $50 + 30 + 18 = 98$.'
    state: { a: 5, b: 3, etap: 1 }
  - title: Jedna płyta
    text: 'Obracamy bloki tak, by krawędź $a - b$ stała pionowo, i ustawiamy je obok siebie. Powstaje płyta grubości $2$ o podstawie $25 + 15 + 9 = 49$. Zatem $5^3 - 3^3 = 2 \cdot 49$, czyli $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$.'
    state: { a: 5, b: 3, etap: 2 }
  - title: Jeden prostokąt ab
    text: 'W podstawie płyty leży **jeden** prostokąt $ab$, a nie dwa. Dlatego w drugim nawiasie stoi niepełny kwadrat $a^2 + ab + b^2$ – tak jak w rozkładzie $x^3 - 27 = (x - 3)(x^2 + 3x + 9)$.'
    focus: blok-ab
    state: { a: 5, b: 3, etap: 2 }
  - title: Twoja kolej
    text: 'Ustaw $a = 4$ i $b = 1$. Odczytaj grubość płyty i pole jej podstawy, a potem sprawdź, czy ich iloczyn to $4^3 - 1^3 = 63$.'
    state: { a: 5, b: 3, etap: 2 }
parts:
  - id: szescian-b
    name: Narożnik b³
    text: 'Mała kostka, którą odejmujemy.'
  - id: blok-a2
    name: Blok (a − b)·a²
    text: 'Wymiary $(a - b) \times a \times a$.'
  - id: blok-ab
    name: Blok (a − b)·ab
    text: 'Wymiary $(a - b) \times a \times b$ – jedyny prostokąt $ab$ w podstawie płyty.'
  - id: blok-b2
    name: Blok (a − b)·b²
    text: 'Wymiary $(a - b) \times b \times b$.'
```

```callout
kind: definicja
title: Różnica sześcianów i suma sześcianów
text: |
  Dla dowolnych liczb rzeczywistych $a, b \in \mathbb{R}$ zachodzą wzory:

  $$
  a^3 - b^3 = (a - b)(a^2 + ab + b^2)
  $$

  $$
  a^3 + b^3 = (a + b)(a^2 - ab + b^2)
  $$

  Zwróć uwagę na **regułę znaków**: pierwszy, krótki nawias powtarza znak z lewej strony ($-$ dla różnicy, $+$ dla sumy). W drugim nawiasie środkowy wyraz $ab$ ma znak **przeciwny** ($+$ dla różnicy, $-$ dla sumy), a przed $b^2$ stoi zawsze $+$.
```

Sprawdźmy te dwa wzory bez żadnych skrótów przez bezpośrednie wymnożenie prawych stron – zobaczysz wtedy natychmiast, **dlaczego** w drugim nawiasie przy $ab$ nie ma dwójki!

```derivation
title: 'Sprawdzenie wzorów na różnicę i sumę sześcianów przez wymnożenie'
parts:
  - label: 'a) Różnica sześcianów'
    task: '(a - b)(a^2 + ab + b^2)'
    idea: 'Wymnażamy najpierw składnik $a$, a potem składnik $(-b)$ przez wszystkie trzy wyrazy drugiego nawiasu i obserwujemy, jak wyrazy pośrednie znoszą się parami.'
    steps:
      - eq: '(a - b)(a^2 + ab + b^2)'
        op: 'Wymnażamy $a(a^2 + ab + b^2) - b(a^2 + ab + b^2)$'
        why: 'Pamiętamy, że minus przed $b$ zmienia znak każdego z trzech iloczynów w drugiej grupie.'
      - eq: '\begin{gathered}a^3 + a^2b + ab^2 \\ - a^2b - ab^2 - b^3\end{gathered}'
        op: 'Redukujemy pary wyrazów przeciwnych: $+a^2b - a^2b = 0$ oraz $+ab^2 - ab^2 = 0$'
        why: 'Gdyby w drugim nawiasie stało $+2ab$ zamiast $+ab$, dostalibyśmy $+2a^2b - a^2b = +a^2b$ i wyraz pośredni NIE zniknąłby! Brak dwójki przy $ab$ sprawia, że wszystkie wyrazy pośrednie dokładnie się redukują.'
    final: '(a - b)(a^2 + ab + b^2) = a^3 - b^3'
  - label: 'b) Suma sześcianów'
    task: '(a + b)(a^2 - ab + b^2)'
    idea: 'Możemy wymnożyć nawiasy albo wstawić $(-b)$ w miejsce $b$ do wzoru z podpunktu a). Poniżej wykonujemy pełne wymnożenie, aby zobaczyć redukcję wyrazów przeciwnych.'
    steps:
      - eq: '(a + b)(a^2 - ab + b^2)'
        op: 'Wymnażamy $a(a^2 - ab + b^2) + b(a^2 - ab + b^2)$'
        why: 'Każdy z dwóch wyrazów pierwszego nawiasu mnożymy przez każdy z trzech wyrazów drugiego nawiasu.'
      - eq: '\begin{gathered}a^3 - a^2b + ab^2 \\ + a^2b - ab^2 + b^3\end{gathered}'
        op: 'Redukujemy pary wyrazów przeciwnych: $-a^2b + a^2b = 0$ oraz $+ab^2 - ab^2 = 0$'
        why: 'Zostają wyłącznie dwa sześciany $a^3$ oraz $+b^3$.'
    final: '(a + b)(a^2 - ab + b^2) = a^3 + b^3'
result: 'Wyrażenia $a^2 + ab + b^2$ oraz $a^2 - ab + b^2$ nazywamy niepełnym kwadratem sumy oraz niepełnym kwadratem różnicy – właśnie dlatego, że przy wyrazie $ab$ stoi współczynnik $1$, a nie $2$.'
```

```callout
kind: uwaga
title: Dlaczego niepełny kwadrat a² ± ab + b² nie rozkłada się dalej w liczbach rzeczywistych?
text: |
  Uczniowie często próbują dalej rozkładać drugi nawias, na przykład $x^2 + 3x + 9$ z rozkładu $x^3 - 27 = (x - 3)(x^2 + 3x + 9)$. Zobaczmy raz na zawsze, dlaczego dla $b \neq 0$ jest to niemożliwe w zbiorze liczb rzeczywistych – wystarczy uzupełnić początek do pełnego kwadratu (tą samą metodą zwijania do sumy kwadratów, którą znasz z dowodzenia nierówności):

  $$
  a^2 \pm ab + b^2 = \left(a \pm \frac{1}{2}b\right)^2 + \frac{3}{4}b^2
  $$

  Jeśli $b \neq 0$, to pierwszy składnik spełnia $\left(a \pm \frac{1}{2}b\right)^2 \ge 0$, a drugi składnik $\frac{3}{4}b^2 > 0$ jest ściśle dodatni! Cała suma jest więc **zawsze ściśle dodatnia** (wyróżnik względem zmiennej $a$ wynosi $\Delta = (\pm b)^2 - 4 \cdot 1 \cdot b^2 = b^2 - 4b^2 = -3b^2 < 0$). W przypadku wyrażeń z jedną zmienną (takich jak $x^2 + 3x + 9$, gdzie $b = 3 \neq 0$) niepełny kwadrat nie ma żadnych miejsc zerowych rzeczywistych i **nigdy** nie rozkłada się dalej nad $\mathbb{R}$. Natomiast dla pary liczb rzeczywistych $a, b$ niebędących jednocześnie zerami wyrażenie $a^2 \pm ab + b^2$ nigdy nie wynosi $0$ (bo gdy $b \neq 0$, to $\frac{3}{4}b^2 > 0$, a gdy $b = 0$ i $a \neq 0$, to $a^2 > 0$) – ta własność przyda się za chwilę w mianownikach!
```

## Zastosowanie w ułamkach: usuwanie niewymierności z pierwiastkiem sześciennym

W klasie podstawowej usuwasz pierwiastek kwadratowy z mianownika, wykorzystując wzór na różnicę kwadratów $(a - b)(a + b) = a^2 - b^2$. Teraz w identyczny sposób wykorzystamy różnicę i sumę sześcianów do pozbycia się pierwiastków trzeciego stopnia!

```recap
title: Potrzebujesz odświeżyć usuwanie niewymierności dla pierwiastków kwadratowych?
prompt: Zobacz, jak działała ta sama metoda w drugim stopniu – w trzecim stopniu zmieniamy tylko „brakujący nawias” na niepełny kwadrat.
tabs:
  - label: Usuwanie pierwiastka kwadratowego
    text: 'Gdy w mianowniku stoi $\sqrt{5} - \sqrt{2}$, mnożymy licznik i mianownik przez sprzężenie $\sqrt{5} + \sqrt{2}$ (różne od zera). W mianowniku dostajemy $(\sqrt{5} - \sqrt{2})(\sqrt{5} + \sqrt{2}) = (\sqrt{5})^2 - (\sqrt{2})^2 = 5 - 2 = 3$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Otwórz lekcję o wzorach skróconego mnożenia
  - label: Własności pierwiastka sześciennego
    text: 'Dla dowolnej liczby rzeczywistej $x$ zachodzi $(\sqrt[3]{x})^3 = x$, a dla iloczynu pierwiastków tego samego stopnia zachodzi $\sqrt[3]{x} \cdot \sqrt[3]{y} = \sqrt[3]{x \cdot y}$ oraz $(\sqrt[3]{x})^2 = \sqrt[3]{x^2}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/potegi-i-pierwiastki
    linkLabel: Otwórz lekcję o potęgach i pierwiastkach
```

Zobacz, dlaczego przy mianowniku $\sqrt[3]{5} - \sqrt[3]{2}$ pomnożenie przez $\sqrt[3]{5} + \sqrt[3]{2}$ **nie zadziała**: dałoby to $(\sqrt[3]{5})^2 - (\sqrt[3]{2})^2 = \sqrt[3]{25} - \sqrt[3]{4}$, czyli pierwiastki wciąż zostałyby w mianowniku! Aby zlikwidować pierwiastki trzeciego stopnia, musimy podnieść oba składniki do **trzeciej potęgi**, czyli domnożyć mianownik do pełnego wzoru $(a - b)(a^2 + ab + b^2) = a^3 - b^3$.

```derivation
title: 'Przykład 1: Usuwanie niewymierności z mianownika z pierwiastkami trzeciego stopnia'
intro: 'Usuń niewymierność z mianownika ułamka $\frac{6}{\sqrt[3]{5} - \sqrt[3]{2}}$.'
task: '\frac{6}{\sqrt[3]{5} - \sqrt[3]{2}}'
idea: 'Traktujemy mianownik jako czynnik $(a - b)$ dla $a = \sqrt[3]{5}$ oraz $b = \sqrt[3]{2}$. Aby w mianowniku otrzymać $a^3 - b^3 = 5 - 2$, rozszerzamy ułamek przez niepełny kwadrat $a^2 + ab + b^2$.'
steps:
  - eq: '\frac{6}{\sqrt[3]{5} - \sqrt[3]{2}}'
    op: 'Rozszerzamy ułamek przez niepełny kwadrat $(\sqrt[3]{5})^2 + \sqrt[3]{5}\cdot\sqrt[3]{2} + (\sqrt[3]{2})^2 = \sqrt[3]{25} + \sqrt[3]{10} + \sqrt[3]{4}$'
    why: 'Rozszerzenie ułamka wymaga, aby czynnik rozszerzający był różny od zera. Każdy z trzech składników $\sqrt[3]{25}$, $\sqrt[3]{10}$ oraz $\sqrt[3]{4}$ jest ściśle dodatni, więc ich suma jest dodatnia (niezerowa) – rozszerzenie ułamka jest w pełni legalne.'
  - eq: '\frac{6}{\sqrt[3]{5} - \sqrt[3]{2}} \cdot \frac{\sqrt[3]{25} + \sqrt[3]{10} + \sqrt[3]{4}}{\sqrt[3]{25} + \sqrt[3]{10} + \sqrt[3]{4}}'
    op: 'Wymnażamy liczniki i mianowniki, stosując w mianowniku wzór $(a - b)(a^2 + ab + b^2) = a^3 - b^3$'
    why: 'Ponieważ $\sqrt[3]{25} = (\sqrt[3]{5})^2$, $\sqrt[3]{10} = \sqrt[3]{5}\cdot\sqrt[3]{2}$ oraz $\sqrt[3]{4} = (\sqrt[3]{2})^2$, iloczyn w mianowniku tworzy dokładny wzór na różnicę sześcianów $(\sqrt[3]{5})^3 - (\sqrt[3]{2})^3$.'
  - eq: '\frac{6\left(\sqrt[3]{25} + \sqrt[3]{10} + \sqrt[3]{4}\right)}{(\sqrt[3]{5})^3 - (\sqrt[3]{2})^3}'
    op: 'Obliczamy sześciany pierwiastków w mianowniku: $(\sqrt[3]{5})^3 = 5$ oraz $(\sqrt[3]{2})^3 = 2$'
    why: 'Podniesienie pierwiastka trzeciego stopnia do potęgi trzeciej odtwarza liczbę podpierwiastkową.'
  - eq: '\frac{6\left(\sqrt[3]{25} + \sqrt[3]{10} + \sqrt[3]{4}\right)}{5 - 2}'
    op: 'Odejmujemy liczby w mianowniku ($5 - 2 = 3$)'
    why: 'W mianowniku zostaje sama liczba całkowita $3$ – pierwiastki zostały całkowicie usunięte.'
  - eq: '\frac{6\left(\sqrt[3]{25} + \sqrt[3]{10} + \sqrt[3]{4}\right)}{3}'
    op: 'Skracamy ułamek przez $3$'
    why: 'Czynnik $6$ stoi przed całym nawiasem w liczniku, więc wolno podzielić $6$ przez $3$, otrzymując $2$.'
final: '\frac{6}{\sqrt[3]{5} - \sqrt[3]{2}} = 2\left(\sqrt[3]{25} + \sqrt[3]{10} + \sqrt[3]{4}\right)'
result: 'Mianownik stał się liczbą całkowitą $3$, a po skróceniu ułamek uprościł się do $2(\sqrt[3]{25} + \sqrt[3]{10} + \sqrt[3]{4})$.'
```

## Uogólnienie na dowolny stopień: wzór na aⁿ − bⁿ i efekt teleskopowy

Spójrz na serię wzorów rozkładających różnicę dwóch potęg tego samego stopnia:

- Dla $n = 2$: $a^2 - b^2 = (a - b)(a + b)$
- Dla $n = 3$: $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$
- Dla $n = 4$: $a^4 - b^4 = (a - b)(a^3 + a^2b + ab^2 + b^3)$
- Dla $n = 5$: $a^5 - b^5 = (a - b)(a^4 + a^3b + a^2b^2 + ab^3 + b^4)$

Wzór układa się w zupełnie regularny rytm! Dla każdej liczby naturalnej $n \ge 2$ zachodzi ogólna tożsamość:

```callout
kind: definicja
title: Uogólniony wzór na różnicę n-tych potęg
text: |
  Dla dowolnych liczb rzeczywistych $a, b \in \mathbb{R}$ oraz dowolnej liczby naturalnej $n \ge 2$:

  $$
  a^n - b^n = (a - b)\left(a^{n-1} + a^{n-2}b + a^{n-3}b^2 + \dots + ab^{n-2} + b^{n-1}\right)
  $$

  W drugim nawiasie jest dokładnie $n$ składników (wszystkie ze znakiem $+$): potęga liczby $a$ spada kolejno o $1$ od $n - 1$ do $0$, a potęga liczby $b$ rośnie kolejno o $1$ od $0$ do $n - 1$, tak że suma wykładników w każdym składniku wynosi zawsze $n - 1$.
```

Dlaczego ten wzór działa dla **każdego** $n$? Ponieważ podczas wymnażania zachodzi **efekt teleskopowy** (składania jak składana luneta):
- Mnożenie drugiego nawiasu przez $a$ daje sumę $a^n + a^{n-1}b + a^{n-2}b^2 + \dots + ab^{n-1}$.
- Mnożenie drugiego nawiasu przez $(-b)$ daje sumę $-a^{n-1}b - a^{n-2}b^2 - \dots - ab^{n-1} - b^n$.
- Wszystkie wyrazy pośrednie (od $a^{n-1}b$ aż po $ab^{n-1}$) występują dokładnie dwa razy z przeciwnymi znakami i znoszą się parami! Zostaje wyłącznie pierwszy wyraz pierwszego wiersza ($a^n$) oraz ostatni wyraz drugiego wiersza ($-b^n$).

Zobacz teraz dwa klasyczne zastosowania wzoru na $a^n - b^n$: rozkład wielomianów wyższego stopnia oraz błyskawiczny dowód podzielności.

```recap
title: Kiedy wielomian kwadratowy nie rozkłada się już dalej?
prompt: W poniższych rozkładach oceniamy, czy czynniki drugiego stopnia mają miejsca zerowe rzeczywiste. Rozwiń kartę, jeśli chcesz to przypomnieć.
tabs:
  - label: Wyróżnik Δ < 0 i czynniki nierozkładalne
    text: 'Trójmian kwadratowy $Ax^2 + Bx + C$ ($A \neq 0$) rozkłada się na czynniki liniowe nad $\mathbb{R}$ wtedy i tylko wtedy, gdy $\Delta = B^2 - 4AC \ge 0$. Gdy $\Delta < 0$ (na przykład dla $x^2 + 4$, gdzie $\Delta = -16 < 0$), trójmian nie ma miejsc zerowych i nie rozkłada się dalej nad $\mathbb{R}$.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/funkcja-kwadratowa-trzy-postacie-paraboli
    linkLabel: Otwórz lekcję o postaciach funkcji kwadratowej
  - label: Postać iloczynowa wielomianu
    text: 'Rozkładając wielomian nad $\mathbb{R}$, wyciągamy najpierw wspólny czynnik lub stosujemy wzory skróconego mnożenia, aż zostaną wyłącznie czynniki liniowe oraz czynniki kwadratowe o ujemnym wyróżniku $\Delta < 0$.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-wielomianowe-w-postaci-iloczynowej
    linkLabel: Otwórz lekcję o postaci iloczynowej wielomianów
```

```derivation
title: 'Przykład 2: Rozkład wielomianów i dowód podzielności ze wzoru na $a^n - b^n$'
parts:
  - label: 'a) Rozkład $x^4 - 16$ na czynniki nierozkładalne nad $\mathbb{R}$'
    task: 'x^4 - 16'
    idea: 'Dla potęgi parzystej $n = 4$ najlepiej najpierw zastosować różnicę kwadratów $(x^2)^2 - 4^2$, bo od razu dostajemy czynniki drugiego stopnia (zamiast trzeciego stopnia $x^3 + 2x^2 + 4x + 8$, który i tak trzeba by jeszcze grupować).'
    steps:
      - eq: 'x^4 - 16 = (x^2)^2 - 4^2'
        op: 'Stosujemy wzór na różnicę kwadratów $A^2 - B^2 = (A - B)(A + B)$ dla $A = x^2$ i $B = 4$'
        why: 'Zapisanie $x^4 = (x^2)^2$ i $16 = 4^2$ pozwala błyskawicznie obniżyć stopień z $4$ do $2$.'
      - eq: '(x^2 - 4)(x^2 + 4)'
        op: 'Rozkładamy pierwszy czynnik $x^2 - 4 = x^2 - 2^2$ jeszcze raz ze wzoru na różnicę kwadratów'
        why: 'Czynnik $x^2 - 4$ jest znów różnicą kwadratów, więc daje $(x - 2)(x + 2)$. Natomiast drugi czynnik $x^2 + 4$ jest zawsze większy lub równy $4 > 0$, więc nie ma miejsc zerowych i nie rozkłada się dalej nad $\mathbb{R}$.'
    final: 'x^4 - 16 = (x - 2)(x + 2)(x^2 + 4)'
  - label: 'b) Rozkład $x^5 - 1$'
    task: 'x^5 - 1'
    idea: 'Wykładnik $5$ jest liczbą pierwszą nieparzystą, więc sięgamy bezpośrednio po wzór na $a^5 - b^5$ dla $a = x$ oraz $b = 1$.'
    steps:
      - eq: 'x^5 - 1 = x^5 - 1^5'
        op: 'Stosujemy wzór na $a^5 - b^5$ dla $a = x$ oraz $b = 1$'
        why: 'W drugim nawiasie wypisujemy pięć składników: potęga $x$ maleje od $4$ do $0$, a potęgi jedynki wszystkie są równe $1$.'
      - eq: '(x - 1)(x^4 + x^3 \cdot 1 + x^2 \cdot 1^2 + x \cdot 1^3 + 1^4)'
        op: 'Upraszczamy potęgi liczby $1$'
        why: 'Każda potęga $1^k$ wynosi $1$, więc dostajemy czytelną postać iloczynową.'
    final: 'x^5 - 1 = (x - 1)(x^4 + x^3 + x^2 + x + 1)'
  - label: 'c) Dowód podzielności $7^n - 2^n$ przez $5$ dla każdej liczby naturalnej $n \ge 1$'
    task: '5 \mid (7^n - 2^n) \quad (n \in \mathbb{N}_+)'
    idea: 'Dla $n = 1$ sprawdzamy wprost, a dla $n \ge 2$ rozkładamy $7^n - 2^n$ wzorem na $a^n - b^n$ i wyciągamy przed nawias czynnik $7 - 2 = 5$.'
    steps:
      - label: 'Sprawdzenie $n = 1$ i punkt wyjścia dla $n \ge 2$'
        text: 'Dla $n = 1$ obliczamy bezpośrednio: $7^1 - 2^1 = 7 - 2 = 5 = 5 \cdot 1$, więc podzielność przez $5$ zachodzi. Dla $n \ge 2$ przekształcamy wyrażenie $7^n - 2^n$:'
        eq: '7^n - 2^n \quad (n \ge 2)'
        op: 'Stosujemy uogólniony wzór na $a^n - b^n$ dla $a = 7$ i $b = 2$'
        why: 'Wzór na różnicę $n$-tych potęg obowiązuje dla każdej liczby naturalnej $n \ge 2$ (dlatego przypadek $n = 1$ sprawdziliśmy osobno na początku).'
      - eq: '\begin{gathered}7^n - 2^n = (7 - 2)\bigl(7^{n-1} + 7^{n-2}\cdot 2 \\ + \dots + 2^{n-1}\bigr)\end{gathered}'
        op: 'Obliczamy pierwszy nawias $7 - 2 = 5$ i sprawdzamy, czy drugi nawias jest liczbą całkowitą'
        why: 'Aby wykazać podzielność iloczynu $5 \cdot K$ przez $5$, trzeba wyraźnie uzasadnić, że czynnik $K$ jest liczbą całkowitą! Ponieważ dla $n \ge 2$ wszystkie wykładniki od $0$ do $n - 1$ są całkowite nieujemne, $K$ jest sumą iloczynów naturalnych potęg liczb całkowitych $7$ i $2$, więc na pewno $K \in \mathbb{Z}$.'
      - eq: '\begin{gathered}7^n - 2^n = 5 \cdot K, \\ K = 7^{n-1} + 7^{n-2}\cdot 2 + \dots + 2^{n-1} \in \mathbb{Z}\end{gathered}'
        op: 'Łączymy oba przypadki ($n = 1$ oraz $n \ge 2$) w jeden wniosek końcowy'
        why: 'Zarówno dla $n = 1$ ($7^1 - 2^1 = 5 \cdot 1$), jak i dla każdego $n \ge 2$ ($7^n - 2^n = 5K$ przy $K \in \mathbb{Z}$) wyrażenie zapisuje się jako iloczyn liczby $5$ i liczby całkowitej, więc jest podzielne przez $5$.'
    final: '7^n - 2^n = 5K \quad (K \in \mathbb{Z},\; n \ge 1)'
result: 'Wzór na $a^n - b^n$ pozwala zarówno rozkładać wielomiany typu $x^5 - 1$, jak i w trzech linijkach dowodzić, że wyrażenie $a^n - b^n$ dla liczb całkowitych $a, b$ jest zawsze podzielne przez różnicę $(a - b)$.'
```

```callout
kind: wskazowka
title: A czy istnieje wzór na sumę potęg aⁿ + bⁿ?
text: 'Dla **nieparzystych** wykładników $n$ (jak $n = 3, 5, 7$) istnieje odpowiednik z naprzemiennymi znakami, bo $b^n = -(-b)^n$, na przykład $a^5 + b^5 = (a + b)(a^4 - a^3b + a^2b^2 - ab^3 + b^4)$. Natomiast dla **parzystych** wykładników $n = 2m$ (takich jak $a^2 + b^2$ czy $a^4 + b^4$) nie ma rozkładu na czynniki liniowe nad $\mathbb{R}$, ponieważ suma parzystych potęg $(a^m)^2 + (b^m)^2$ (gdy choć jedna z liczb $a, b$ jest różna od zera) jest zawsze ściśle dodatnia.'
```

## Zadania do samodzielnej próby

Rozwiąż poniższe trzy zadania samodzielnie, zapisując każdy krok rozkładu lub rozszerzania ułamka, a potem sprawdź pełne uzasadnienia.

```reveal
title: 'Zadanie 1: Rozwinięcie sześcianu różnicy z podwójnym współczynnikiem'
prompt: 'Rozwiń wyrażenie $(2x - 3)^3$ i uporządkuj wielomian malejąco według potęg zmiennej $x$.'
hint: 'Zastosuj wzór $(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$ dla $a = 2x$ oraz $b = 3$. Uważaj: przy potęgowaniu $a = 2x$ podnosisz do potęgi zarówno liczbę $2$, jak i zmienną $x$!'
idea: 'Podstawiamy $a = 2x$ oraz $b = 3$ (z nawiasami wokół $2x$!) do wzoru na sześcian różnicy, a następnie osobno obliczamy potęgi i mnożymy współczynniki.'
steps:
  - eq: '(2x - 3)^3'
    op: 'Podstawiamy $a = 2x$ i $b = 3$ do wzoru $a^3 - 3a^2b + 3ab^2 - b^3$'
    why: 'Zapisanie $(2x)$ w nawiasach chroni przed najczęstszym błędem – zapomnieniem o podniesieniu dwójki do trzeciej albo drugiej potęgi. Minusy wynikają już z samego wzoru na sześcian różnicy, więc za $b$ wstawiamy dodatnie $3$.'
  - eq: '(2x)^3 - 3 \cdot (2x)^2 \cdot 3 + 3 \cdot (2x) \cdot 3^2 - 3^3'
    op: 'Obliczamy najpierw wszystkie potęgi zgodnie z kolejnością działań'
    why: 'Mamy $(2x)^3 = 2^3 x^3 = 8x^3$, $(2x)^2 = 4x^2$, $3^2 = 9$ oraz $3^3 = 27$.'
  - eq: '8x^3 - 3 \cdot 4x^2 \cdot 3 + 3 \cdot 2x \cdot 9 - 27'
    op: 'Wymnażamy współczynniki liczbowe w środkowych wyrazach'
    why: 'W drugim składniku $-3 \cdot 4 \cdot 3 = -36$, a w trzecim składniku $+3 \cdot 2 \cdot 9 = +54$.'
final: '(2x - 3)^3 = 8x^3 - 36x^2 + 54x - 27'
result: 'Szybka kontrola dla $x = 2$: wyjściowo $(2 \cdot 2 - 3)^3 = 1^3 = 1$, a po rozwinięciu $8 \cdot 8 - 36 \cdot 4 + 54 \cdot 2 - 27 = 64 - 144 + 108 - 27 = 1$. Obie strony są równe.'
```

```reveal
title: 'Zadanie 2: Rozkład wyrażeń trzeciego i czwartego stopnia na czynniki'
prompt: 'Rozłóż na czynniki możliwie najniższego stopnia (nad zbiorem liczb rzeczywistych) dwa wyrażenia: a) $8x^3 + 27$, b) $x^4 - 81$.'
hint: 'W podpunkcie a) zapisz $8x^3 = (2x)^3$ oraz $27 = 3^3$ i użyj wzoru na sumę sześcianów. W podpunkcie b) zapisz $x^4 - 81 = (x^2)^2 - 9^2$ i użyj różnicy kwadratów dwa razy.'
parts:
  - label: 'a)'
    task: '8x^3 + 27'
    idea: 'Rozpoznajemy sumę sześcianów $(2x)^3 + 3^3$ i stosujemy wzór $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$.'
    steps:
      - eq: '8x^3 + 27 = (2x)^3 + 3^3'
        op: 'Stosujemy wzór na sumę sześcianów dla $a = 2x$ oraz $b = 3$'
        why: 'Pierwszy nawias powtarza znak plus ($2x + 3$), a w drugim nawiasie przed iloczynem $ab$ stoi minus i brak dwójki.'
      - eq: '(2x + 3)\left((2x)^2 - (2x)\cdot 3 + 3^2\right)'
        op: 'Upraszczamy wyrazy w drugim nawiasie i sprawdzamy, czy niepełny kwadrat ma pierwiastki rzeczywiste'
        why: 'Mamy $(2x)^2 = 4x^2$, $-2x \cdot 3 = -6x$ i $3^2 = 9$. Wyróżnik trójmianu $4x^2 - 6x + 9$ wynosi $\Delta = (-6)^2 - 4 \cdot 4 \cdot 9 = 36 - 144 = -108 < 0$, więc ten czynnik nie rozkłada się dalej nad $\mathbb{R}$.'
    final: '8x^3 + 27 = (2x + 3)(4x^2 - 6x + 9)'
  - label: 'b)'
    task: 'x^4 - 81'
    idea: 'Zapisujemy $x^4 - 81$ jako różnicę kwadratów $(x^2)^2 - 9^2$, a potem rozkładamy jeszcze raz powstałą różnicę kwadratów $x^2 - 9$.'
    steps:
      - eq: 'x^4 - 81 = (x^2)^2 - 9^2'
        op: 'Stosujemy wzór na różnicę kwadratów'
        why: 'Otrzymujemy iloczyn $(x^2 - 9)(x^2 + 9)$.'
      - eq: '(x^2 - 9)(x^2 + 9)'
        op: 'Rozkładamy $x^2 - 9 = x^2 - 3^2$ ze wzoru na różnicę kwadratów; sprawdzamy czynnik $x^2 + 9$'
        why: 'Pierwszy czynnik daje $(x - 3)(x + 3)$. Drugi czynnik spełnia $x^2 + 9 \ge 9 > 0$ dla każdego $x \in \mathbb{R}$, więc nie ma miejsc zerowych i pozostaje nierozkładalny nad $\mathbb{R}$.'
    final: 'x^4 - 81 = (x - 3)(x + 3)(x^2 + 9)'
result: 'Pamiętaj, aby po rozkładzie zawsze sprawdzić czynniki kwadratowe: $x^2 - 9$ rozkłada się dalej, natomiast $x^2 + 9$ oraz niepełny kwadrat $4x^2 - 6x + 9$ nie mają pierwiastków rzeczywistych.'
```

```reveal
title: 'Zadanie 3: Usuwanie niewymierności z sumą pierwiastków sześciennych'
prompt: 'Usuń niewymierność z mianownika ułamka $\frac{10}{\sqrt[3]{7} + \sqrt[3]{3}}$ i zapisz wynik w najprostszej postaci.'
hint: 'W mianowniku stoi suma $a + b$ dla $a = \sqrt[3]{7}$ i $b = \sqrt[3]{3}$. Aby dostać $a^3 + b^3 = 7 + 3 = 10$, rozszerz ułamek przez niepełny kwadrat różnicy $a^2 - ab + b^2$.'
idea: 'Rozszerzamy ułamek przez niepełny kwadrat różnicy $(\sqrt[3]{7})^2 - \sqrt[3]{7}\cdot\sqrt[3]{3} + (\sqrt[3]{3})^2$, korzystamy ze wzoru na sumę sześcianów w mianowniku i skracamy czynnik $10$.'
steps:
  - eq: '\frac{10}{\sqrt[3]{7} + \sqrt[3]{3}}'
    op: 'Rozszerzamy ułamek przez niepełny kwadrat $(\sqrt[3]{7})^2 - \sqrt[3]{7}\cdot\sqrt[3]{3} + (\sqrt[3]{3})^2 = \sqrt[3]{49} - \sqrt[3]{21} + \sqrt[3]{9}$'
    why: 'Z udowodnionej wcześniej własności $a^2 - ab + b^2 = \left(a - \frac{1}{2}b\right)^2 + \frac{3}{4}b^2 > 0$ (bo $b = \sqrt[3]{3} \neq 0$) wiemy z całkowitą pewnością, że czynnik rozszerzający jest ściśle dodatni, a więc niezerowy.'
  - eq: '\frac{10}{\sqrt[3]{7} + \sqrt[3]{3}} \cdot \frac{\sqrt[3]{49} - \sqrt[3]{21} + \sqrt[3]{9}}{\sqrt[3]{49} - \sqrt[3]{21} + \sqrt[3]{9}}'
    op: 'Wymnażamy liczniki i mianowniki, stosując w mianowniku wzór $(a + b)(a^2 - ab + b^2) = a^3 + b^3$'
    why: 'Ponieważ $\sqrt[3]{49} = (\sqrt[3]{7})^2$, $\sqrt[3]{21} = \sqrt[3]{7}\cdot\sqrt[3]{3}$ oraz $\sqrt[3]{9} = (\sqrt[3]{3})^2$, mianownik zwija się dokładnie do sumy sześcianów $(\sqrt[3]{7})^3 + (\sqrt[3]{3})^3$.'
  - eq: '\frac{10\left(\sqrt[3]{49} - \sqrt[3]{21} + \sqrt[3]{9}\right)}{(\sqrt[3]{7})^3 + (\sqrt[3]{3})^3}'
    op: 'Obliczamy sześciany w mianowniku: $7 + 3 = 10$'
    why: 'Trzecia potęga znosi pierwiastek trzeciego stopnia, więc mianownik zamienia się w sumę liczb całkowitych $7 + 3 = 10$.'
  - eq: '\frac{10\left(\sqrt[3]{49} - \sqrt[3]{21} + \sqrt[3]{9}\right)}{10}'
    op: 'Skracamy czynnik $10$ w liczniku i mianowniku'
    why: 'Dzielenie przez niezerową liczbę $10$ usuwa mianownik całkowicie.'
final: '\frac{10}{\sqrt[3]{7} + \sqrt[3]{3}} = \sqrt[3]{49} - \sqrt[3]{21} + \sqrt[3]{9}'
result: 'Po usunięciu niewymierności ułamek upraszcza się dokładnie do $\sqrt[3]{49} - \sqrt[3]{21} + \sqrt[3]{9}$.'
```

## Sprawdź się

```quiz
title: Sprawdź, czy pewnie stosujesz wzory wyższych stopni
questions:
  - question: 'Które z poniższych rozwinięć jest poprawne dla wyrażenia $(x - 2)^3$?'
    options:
      - text: '$x^3 - 8$'
        feedback: 'Brakuje sześciu klocków (płyt i belek): wyrazów $-3x^2 \cdot 2$ oraz $+3x \cdot 2^2$.'
      - text: '$x^3 - 6x^2 - 12x - 8$'
        feedback: 'Sprawdź znak przed $12x$: pochodzi on z wyrazu $+3x(-2)^2$, a kwadrat liczby $(-2)$ jest dodatni ($+4$), więc znak jest dodatni!'
      - text: '$x^3 - 2x^2 + 4x - 8$'
        feedback: 'We wzorze na sześcian różnicy występują współczynniki $3$ przy obu środkowych wyrazach: $1, -3, +3, -1$.'
      - text: '$x^3 - 6x^2 + 12x - 8$'
        correct: true
    explanation: 'Ze wzoru $(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$ dla $a = x, b = 2$ dostajemy $x^3 - 3x^2 \cdot 2 + 3x \cdot 4 - 8 = x^3 - 6x^2 + 12x - 8$.'
  - question: 'Jaki jest poprawny rozkład wyrażenia $x^3 - 64$ na czynniki nad zbiorem liczb rzeczywistych?'
    options:
      - text: '$(x - 4)(x^2 + 8x + 16)$'
        feedback: 'W drugim nawiasie stoi niepełny kwadrat – bez dwójki przy iloczynie $4x$! Wyrażenie $(x - 4)(x^2 + 8x + 16)$ po wymnożeniu daje $x^3 + 4x^2 - 16x - 64$ – zostają dodatkowe wyrazy $+4x^2$ i $-16x$.'
      - text: '$(x - 4)(x^2 + 4x + 16)$'
        correct: true
      - text: '$(x - 4)(x^2 - 4x + 16)$'
        feedback: 'W różnicy sześcianów pierwszy nawias ma minus, a środkowy wyraz w drugim nawiasie musi mieć znak przeciwny, czyli plus.'
      - text: '$(x - 4)^3$'
        feedback: 'Sześcian różnicy $(x - 4)^3$ jest równy $x^3 - 12x^2 + 48x - 64$, a nie $x^3 - 64$.'
    explanation: 'Ponieważ $64 = 4^3$, stosujemy wzór $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ dla $a = x$ i $b = 4$, otrzymując $(x - 4)(x^2 + 4x + 16)$.'
  - question: 'Przez jakie wyrażenie należy rozszerzyć ułamek $\frac{1}{\sqrt[3]{4} - 1}$, aby usunąć niewymierność z mianownika?'
    options:
      - text: '$\sqrt[3]{16} + \sqrt[3]{4} + 1$'
        correct: true
      - text: '$\sqrt[3]{4} + 1$'
        feedback: 'Iloczyn $(\sqrt[3]{4} - 1)(\sqrt[3]{4} + 1)$ daje $\sqrt[3]{16} - 1$, czyli pierwiastek sześcienny nadal zostaje w mianowniku.'
      - text: '$\sqrt[3]{16} - \sqrt[3]{4} + 1$'
        feedback: 'Znak przed środkowym wyrazem musi być przeciwny do znaku w $(\sqrt[3]{4} - 1)$, czyli dodatni.'
      - text: '$\sqrt[3]{16} + 2\sqrt[3]{4} + 1$'
        feedback: 'W niepełnym kwadracie nie ma dwójki przed środkowym iloczynem – z dwójką wyrazy pośrednie się nie zniosą.'
    explanation: 'Dla $a = \sqrt[3]{4}$ i $b = 1$ niepełny kwadrat sumy to $a^2 + ab + b^2 = (\sqrt[3]{4})^2 + \sqrt[3]{4}\cdot 1 + 1^2 = \sqrt[3]{16} + \sqrt[3]{4} + 1$, co daje w mianowniku $4 - 1 = 3$.'
  - question: 'Ile wyrazów znajduje się w drugim nawiasie rozkładu $a^6 - b^6 = (a - b)(\dots)$ ze wzoru uogólnionego na $a^n - b^n$?'
    options:
      - text: '$5$ wyrazów'
        feedback: 'Wykładniki przy $a$ przebiegają od $5$ aż do $0$ włącznie – policz liczby $5, 4, 3, 2, 1, 0$.'
      - text: '$7$ wyrazów'
        feedback: 'Siedem wyrazów miałoby rozwinięcie $(a + b)^6$, natomiast w drugim nawiasie $a^n - b^n$ jest dokładnie $n$ wyrazów.'
      - text: '$6$ wyrazów: $a^5 + a^4b + a^3b^2 + a^2b^3 + ab^4 + b^5$'
        correct: true
      - text: '$3$ wyrazy'
        feedback: 'Dla każdego $n \ge 2$ drugi nawias zawiera dokładnie $n$ składników, tutaj $n = 6$.'
    explanation: 'W uogólnionym wzorze na $a^n - b^n$ drugi nawias ma zawsze $n$ składników (dla $n = 6$: od $a^5b^0$ do $a^0b^5$).'
  - question: 'Przez którą z poniższych liczb na pewno dzieli się liczba $11^n - 4^n$ dla każdej liczby naturalnej $n \ge 1$?'
    options:
      - text: '$15$'
        feedback: 'Sprawdź dla $n = 1$: $11^1 - 4^1 = 7$, a liczba $7$ nie dzieli się przez $15$.'
      - text: '$4$'
        feedback: 'Dla $n = 1$ mamy $7$, które nie jest podzielne przez $4$.'
      - text: '$11$'
        feedback: 'Dla $n = 1$ mamy $7$, które nie jest podzielne przez $11$.'
      - text: '$7$'
        correct: true
    explanation: 'Ze wzoru $a^n - b^n = (a - b)(a^{n-1} + \dots + b^{n-1})$ dla $a = 11$ i $b = 4$ wyłączamy przed nawias czynnik $11 - 4 = 7$, a drugi nawias jest liczbą całkowitą.'
```

## Podsumowanie

```callout
kind: zapamietaj
title: Podsumowanie – wzory wyższych stopni bez zgadywania
text: |
  - **Sześciany dwumianu:** $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$ oraz $(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$ (w różnicy minus stoi przy nieparzystych potęgach $b$).
  - **Różnica i suma sześcianów:** $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ oraz $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$. Drugi nawias to **niepełny kwadrat** (bez dwójki przy $ab$) – nie rozkłada się dalej nad $\mathbb{R}$ i dla $(a, b) \neq (0, 0)$ jest zawsze ściśle dodatni.
  - **Usuwanie niewymierności sześciennych:** mianownik $\sqrt[3]{x} \mp \sqrt[3]{y} \neq 0$ rozszerzamy przez pasujący niepełny kwadrat $\sqrt[3]{x^2} \pm \sqrt[3]{xy} + \sqrt[3]{y^2}$ (zawsze ściśle dodatni dla niezerowego mianownika), co zamienia mianownik w $x \mp y$.
  - **Uogólnienie dla $n \ge 2$:** $a^n - b^n = (a - b)(a^{n-1} + a^{n-2}b + \dots + ab^{n-2} + b^{n-1})$ – działa dzięki teleskopowemu znoszeniu się wyrazów pośrednich i natychmiast dowodzi podzielności $a^n - b^n$ przez $(a - b)$ dla całkowitych $a, b$.
```
