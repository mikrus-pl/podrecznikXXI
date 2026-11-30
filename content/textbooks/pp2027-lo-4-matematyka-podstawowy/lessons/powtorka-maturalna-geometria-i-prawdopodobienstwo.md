---
title: "Powtórka maturalna cz. 2: trygonometria, geometria analityczna, stereometria i prawdopodobieństwo"
requirements: ["I.12", "IV.3", "IV.9", "IV.12", "IV.13", "V.1", "VI.2"]
minutes: 45
status: szkic
goals:
  - bezbłędnie określisz znaki sinusa, cosinusa i tangensa w II ćwiartce układu współrzędnych,
  - wyznaczysz równanie prostej prostopadłej, w tym w przypadku szczególnym prostej pionowej x = c,
  - wskażesz właściwy trójkąt prostokątny w ostrosłupie prawidłowym i stożku oraz zastosujesz prawa skali k, k² i k³,
  - obliczysz prawdopodobieństwo metodą zdarzenia przeciwnego oraz rozwiążesz 5 przekrojowych zadań maturalnych.
keywords: [trygonometria kąta rozwartego, proste prostopadłe, prosta pionowa, ostrosłup prawidłowy, stożek, skala podobieństwa, zdarzenie przeciwne, prawdopodobieństwo klasyczne]
---

## Dlaczego geometria i prawdopodobieństwo dają najpewniejsze punkty na maturze?

Wiele osób boi się zadań ze stereometrii albo z geometrii analitycznej, ponieważ na pierwszy rzut oka widać w nich mniej gotowych wzorów do podstawienia niż w algebrze. Tymczasem druga połowa matury podstawowej jest zaskakująco przewidywalna. Większość punktów zdobywa się tu nie dzięki długim rachunkom, lecz dzięki **jednej trafnej decyzji na samym początku zadania**: jaki znak ma cosinus kąta rozwartego, który odcinek w podstawie ostrosłupa tworzy trójkąt prostokątny z wysokością, do której potęgi podnieść skalę podobieństwa oraz czy lepiej liczyć zdarzenie wprost, czy przez zdarzenie przeciwne.

Ta lekcja zbiera całą geometryczno-probabilistyczną połowę egzaminu w pięć czytelnych filarów, tłumaczy, **dlaczego** każda z tych zasad działa, i pozwala przećwiczyć je w pięciu przekrojowych zadaniach.

## Mapa strategiczna: cztery działy, jedna logika

Zobacz, z jakich bloków składa się ta część arkusza i na czym najczęściej potykają się zdający:

```text
+-------------------------------------------------------------------------+
|            CZESC GEOMETRYCZNO-PROBABILISTYCZNA MATURY                   |
+-------------------------------------------------------------------------+
| 1. TRYGONOMETRIA          -> katy ostre i rozwarte (II cwiartka:        |
|                              sin > 0, cos < 0, tg < 0)                  |
| 2. GEOMETRIA ANALITYCZNA  -> prosta y = ax + b, prostopadlosc a1*a2=-1, |
|                              przypadek pionowy x = c, odleglosc punktow |
| 3. STEREOMETRIA I SKALA   -> wyjecie wlasciwego trojkata prostokatnego  |
|                              z bryly 3D; prawa skali k, k^2, k^3        |
| 4. KOMBINATORYKA I SZANSE -> regula mnozenia, |Omega|, zdarzenie        |
|                              przeciwne P(A) = 1 - P(A')                 |
+-------------------------------------------------------------------------+
```

```steps
title: Cztery kroki, które porządkują każde zadanie z geometrii i brył
steps:
  - icon: 1
    title: 'Zrób duży, czytelny rysunek pomocniczy'
    text: 'Nawet koślawy rysunek ołówkiem ratuje przed błędem widzenia przestrzennego. Zaznacz kąt prosty łukiem z kropką (lub kwadracikiem), podpisz znane krawędzie i oznacz szukany odcinek wyraźną literą.'
  - icon: 2
    title: 'Wyjmij płaski trójkąt prostokątny z bryły 3D'
    text: 'W zadaniu ze stereometrii nie rozwiązujesz bryły w 3D naraz – wycinasz z niej jeden płaski trójkąt prostokątny i rysujesz go obok na płasko. Od tej chwili masz zwykłą planimetrię.'
  - icon: 3
    title: 'Sprawdź znaki i przypadek szczególny'
    text: 'Przy kącie rozwartym sprawdź, czy nie uciekł minus przy $\cos\alpha$ lub $\operatorname{tg}\alpha$. Przy prostych sprawdź, czy któraś nie jest pionowa ($x = c$).'
  - icon: 4
    title: 'Zweryfikuj jednostki, skalę i zakres wyniku'
    text: 'Prawdopodobieństwo musi spełniać $0 \le P(A) \le 1$. Przeciwprostokątna musi być dłuższa od obu przyprostokątnych. Skala objętości to sześcian skali długości ($k^3$).'
done: Dzięki tym czterem krokom nawet zadanie z rysunkiem przestrzennym staje się przejrzyste!
```

## Pięć kluczowych mechanizmów – i głębokie „dlaczego?”

### 1. Znaki funkcji trygonometrycznych w II ćwiartce (kąt rozwarty)

Gdy kąt $\alpha$ jest ostry ($0^\circ < \alpha < 90^\circ$), wszystkie funkcje trygonometryczne są dodatnie, bo powstają jako ilorazy długości boków trójkąta prostokątnego. Co jednak dzieje się, gdy kąt $\alpha$ przekracza $90^\circ$ i staje się **rozwarty** ($90^\circ < \alpha < 180^\circ$)?

**Głębokie dlaczego?** W układzie współrzędnych kąt $\alpha$ odmierzamy od dodatniej półosi $OX$ w stronę przeciwną do ruchu wskazówek zegara. Na jego końcowym ramieniu wybieramy punkt $P = (x, y)$ w odległości $r = \sqrt{x^2 + y^2} > 0$ od początku układu. Wtedy:

$$
\sin\alpha = \frac{y}{r}, \qquad \cos\alpha = \frac{x}{r}, \qquad \operatorname{tg}\alpha = \frac{y}{x} \quad (\text{dla } x \neq 0)
$$

Dla kąta rozwartego ($90^\circ < \alpha < 180^\circ$) ramię końcowe wpada do **II ćwiartki**: punkt $P$ wciąż leży **nad osią $OX$** (więc $y > 0$), ale znajduje się już **na lewo od osi $OY$** (więc $x < 0$). Promień $r$ jest zawsze dodatni. Stąd bez żadnego zgadywania wynikają wszystkie znaki w II ćwiartce:
- $\sin\alpha = \frac{y}{r} > 0$ (plus przez plus daje plus),
- $\cos\alpha = \frac{x}{r} < 0$ (minus przez plus daje minus),
- $\operatorname{tg}\alpha = \frac{y}{x} < 0$ (plus przez minus daje minus).

```callout
kind: uwaga
title: Najczęstsza pułapka z jedynką trygonometryczną
text: 'Kiedy z równości $\sin^2\alpha + \cos^2\alpha = 1$ dostajesz na przykład $\cos^2\alpha = \frac{144}{169}$, to algebraicznie istnieją **dwie** liczby o tym kwadracie: $+\frac{12}{13}$ oraz $-\frac{12}{13}$. Jeśli w treści zadania stoi „kąt $\alpha$ jest rozwarty”, musisz wybrać **ujemną** wartość $\cos\alpha = -\frac{12}{13}$.'
```

### 2. Prosta prostopadła a₁ · a₂ = −1 oraz przypadek prostej pionowej x = c

Dwie proste zapisane w postaci kierunkowej $y = a_1 x + b_1$ oraz $y = a_2 x + b_2$ (żadna z nich nie jest pionowa) są prostopadłe wtedy i tylko wtedy, gdy iloczyn ich współczynników kierunkowych wynosi $-1$:

$$
a_1 \cdot a_2 = -1 \quad \Longleftrightarrow \quad a_2 = -\frac{1}{a_1} \quad (\text{dla } a_1 \neq 0)
$$

Na chłopski rozum: aby uzyskać współczynnik prostej prostopadłej do prostej ukośnej, **odwracasz ułamek i zmieniasz jego znak** (na przykład z $-\frac{2}{3}$ robisz $+\frac{3}{2}$, a z $4 = \frac{4}{1}$ robisz $-\frac{1}{4}$).

**Skąd bierze się to odwrócenie i zmiana znaku?** Wyobraź sobie „schodek” na prostej o nachyleniu $a_1 = \frac{3}{2}$: idziesz $2$ jednostki w prawo i $3$ w górę. Gdy obrócisz ten trójkąt schodkowy o $90^\circ$ w prawo, pion zamienia się miejscami z poziomem: teraz idziesz $3$ jednostki w prawo i $2$ w **dół**. Nowe nachylenie to $\frac{-2}{3} = -\frac{2}{3}$ – ułamek odwrócił się do góry nogami i zmienił znak, dlatego iloczyn zawsze daje $-1$.

**Głębokie dlaczego prosta pionowa nie ma współczynnika kierunkowego $a$?** Współczynnik kierunkowy mierzy nachylenie: $a = \frac{\Delta y}{\Delta x}$ – o ile zmienia się wysokość $y$, gdy przesuniemy się o $1$ w prawo. Na prostej pionowej (na przykład $x = 5$) wszystkie punkty mają tę samą współrzędną $x = 5$, więc zmiana pozioma wynosi $\Delta x = 0$. Nie wolno dzielić przez zero! Dlatego prosta pionowa **nie daje się zapisać w postaci $y = ax + b$** – ma po prostu równanie $x = c$. Każda prosta do niej prostopadła jest pozioma i ma równanie $y = d$ (czyli $a = 0$, dla którego także nie dzielimy przez $a_1$ we wzorze $a_2 = -\frac{1}{a_1}$).

### 3. Wybór właściwego trójkąta prostokątnego w ostrosłupie i stożku

```scene
model: matematyka/przekroje-graniastoslupa-i-ostroslupa
title: 'Przypomnij i sprawdź: który trójkąt?'
caption: 'Ostrosłup prawidłowy czworokątny o krawędzi podstawy $a = 8$. W krokach „Sprawdź” szukana długość jest zakryta – policz ją, zanim przejdziesz dalej.'
height: 480
params: { n: 4, a: 8, jedn: '', krawedz: b }
controls:
  - { id: obrot, label: Obrót bryły, type: slider, min: -180, max: 180, step: 5, value: 50, unit: '°' }
steps:
  - title: 'Przypomnij: kąt ściany bocznej'
    text: 'Kąt ściany bocznej z podstawą leży w trójkącie $SOM$: przy $M$, między $h_b$ a połową boku $\frac{a}{2}$.'
    state: { dane: kat-sciany, alfa: 45, trojkat: 1, szukane: H, wynik: true, obrot: 50 }
  - title: 'Sprawdź: a = 8, ściana pod kątem 45°'
    text: 'Ile wynosi wysokość $H$ ostrosłupa? Wystarczy jedna funkcja trygonometryczna.'
    state: { dane: kat-sciany, alfa: 45, trojkat: 1, szukane: H, wynik: false, obrot: 50 }
  - title: Odpowiedź
    text: '$\operatorname{tg} 45^\circ = \frac{H}{4} = 1$, więc $H = 4$ – trójkąt $SOM$ jest równoramienny.'
    state: { dane: kat-sciany, alfa: 45, trojkat: 1, szukane: H, wynik: true, obrot: 50 }
  - title: 'Sprawdź: krawędź boczna pod kątem 45°'
    text: 'Teraz pod kątem $45^\circ$ jest nachylona **krawędź boczna**. Który odcinek leży w podstawie i ile wynosi $H$?'
    state: { dane: kat-krawedzi, alfa: 45, trojkat: 2, szukane: H, wynik: false, obrot: -40 }
  - title: Odpowiedź
    text: 'W trójkącie $SOA$ w podstawie leży połowa przekątnej $\frac{a\sqrt{2}}{2} = 4\sqrt{2}$, więc $H = 4\sqrt{2}$ – wyższy ostrosłup niż poprzednio.'
    state: { dane: kat-krawedzi, alfa: 45, trojkat: 2, szukane: H, wynik: true, obrot: -40 }
parts:
  - id: trojkat
    name: Trójkąt prostokątny
    text: 'Podświetlony w bryle i narysowany obok „na płasko”.'
  - id: kat
    name: Kąt nachylenia
    text: 'Przy $M$ – kąt ściany, przy $A$ – kąt krawędzi bocznej.'
  - id: wysokosc
    name: Wysokość H
    text: 'Pionowa przyprostokątna w obu trójkątach.'
  - id: obliczenia
    name: Rachunek
    text: 'Twierdzenie Pitagorasa; w krokach „Sprawdź” szukana długość jest zakryta.'
```

Najdroższy błąd w stereometrii polega na pomyleniu dwóch kątów w ostrosłupie prawidłowym czworokątnym (o podstawie kwadratu o boku $a$): kąta nachylenia **krawędzi bocznej** do podstawy z kątem nachylenia **ściany bocznej** do podstawy. Dlaczego przy kącie ściany bocznej pojawia się $\frac{a}{2}$ i wysokość ściany bocznej $h_b$? Bo kąt między dwiema płaszczyznami (kąt dwuścienny) mierzymy zawsze między dwoma odcinkami **prostopadłymi do wspólnej krawędzi podstawy** – w ścianie bocznej jest to jej wysokość $h_b$, a w podstawie odcinek od środka tej krawędzi do środka kwadratu, czyli $\frac{a}{2}$. Spójrz na przekrój i tabelę porównawczą – widać w nich dokładnie, który odcinek leży w podstawie:

```text
          S (wierzcholek)                  S (wierzcholek)
         /|\                              /|\
        / | \                            / | \
     k /  |H \ k                     hb /  |H \ hb
      /   |   \                        /   |   \
     /alfa|    \                      /beta|    \
    A-----+-----C                    M-----+-----N
      d/2   d/2                        a/2   a/2
  (przekroj wzdluz przekatnej       (przekroj prostopadly do
   podstawy: d/2 = a*sqrt(2)/2)      krawedzi podstawy: a/2)
```

| Obiekt i dany kąt | Pionowa przyprostokątna | Pozioma przyprostokątna (w podstawie) | Przeciwprostokątna |
|---|---|---|---|
| Ostrosłup prawidłowy czworokątny – kąt **krawędzi bocznej** z podstawą | wysokość bryły $H$ | połowa przekątnej podstawy $\frac{d}{2} = \frac{a\sqrt{2}}{2}$ | krawędź boczna $k$ |
| Ostrosłup prawidłowy czworokątny – kąt **ściany bocznej** z podstawą | wysokość bryły $H$ | połowa boku podstawy $\frac{a}{2}$ | wysokość ściany bocznej $h_b$ |
| Stożek – kąt **tworzącej** z podstawą | wysokość stożka $H$ | promień podstawy $r$ | tworząca stożka $l$ |

### 4. Skala podobieństwa k, k² i k³

```scene
model: matematyka/skalowanie-bryl-podobnych
title: 'Przypomnij i sprawdź: k, k², k³'
caption: 'Najpierw sześcian w skali $k = 3$, potem ostrosłup przecięty równolegle do podstawy. W krokach „Sprawdź” wyniki są zakryte.'
height: 440
params: { tryb: kostki }
controls:
  - { id: rozsun, label: Rozsuń / podnieś, type: slider, min: 0, max: 100, step: 10, value: 40 }
steps:
  - title: 'Przypomnij: skala 3'
    text: 'Krawędź $\times 3$, pole $\times 9$, objętość $\times 27$ – każdy wymiar dokłada jeden czynnik $k$.'
    state: { tryb: kostki, k: 3, pokaz: kostki, rozsun: 40, wynik: true }
  - title: 'Sprawdź: cięcie w połowie wysokości'
    text: 'Ostrosłup przecięto w połowie wysokości. Jaką część objętości ma odcięty wierzchołek, a jaką pole przekroju w stosunku do podstawy?'
    state: { tryb: przekroj, bryla: ostroslup, k: 0.5, rozsun: 40, wynik: false }
  - title: Odpowiedź
    text: 'Skala $k = \frac{1}{2}$: przekrój $\frac{1}{4}$ pola podstawy, wierzchołek $\frac{1}{8}$ objętości, reszta $\frac{7}{8}$.'
    state: { tryb: przekroj, bryla: ostroslup, k: 0.5, rozsun: 40, wynik: true }
  - title: 'Sprawdź: stożkowy kubek do połowy wysokości'
    text: 'Stożek czubkiem w dół napełniono do połowy wysokości. Czy to połowa pojemności?'
    state: { tryb: przekroj, bryla: kieliszek, k: 0.5, rozsun: 0, wynik: false }
  - title: Odpowiedź
    text: 'Napój tworzy stożek podobny w skali $\frac{1}{2}$, więc zajmuje tylko $\left(\frac{1}{2}\right)^3 = \frac{1}{8}$ pojemności.'
    state: { tryb: przekroj, bryla: kieliszek, k: 0.5, rozsun: 0, wynik: true }
parts:
  - id: powiekszenie
    name: Sześcian w skali k
    text: 'Dla $k = 3$: $27$ kostek i $54$ kwadraciki na ścianach.'
  - id: maly
    name: Odcięty wierzchołek
    text: 'Podobny do całego ostrosłupa w skali $k$.'
  - id: obliczenia
    name: Mnożniki
    text: 'Długość $\times k$, pole $\times k^2$, objętość $\times k^3$.'
```

**Głębokie dlaczego?** Jeśli powiększasz model samochodu albo stożka w skali $k = 3$, to rozciągasz go $3$ razy wzdłuż szerokości, $3$ razy wzdłuż głębokości i $3$ razy wzdłuż wysokości:
- każda **długość** (krawędź, obwód, przekątna, promień) jest jednowymiarowa, więc mnoży się przez **$k$** ($3$ razy),
- każde **pole** (pole podstawy, pole ściany, pole powierzchni całkowitej) jest dwuwymiarowe (długość $\times$ szerokość), więc mnoży się przez $k \cdot k = \mathbf{k^2}$ ($9$ razy),
- każda **objętość** (pojemność, masa bryły z tego samego materiału) jest trójwymiarowa (długość $\times$ szerokość $\times$ wysokość), więc mnoży się przez $k \cdot k \cdot k = \mathbf{k^3}$ ($27$ razy).

### 5. Potęga zdarzenia przeciwnego w prawdopodobieństwie

```scene
model: matematyka/drzewko-i-tabelka-losowania
title: 'Przypomnij i sprawdź: zdarzenie przeciwne'
caption: 'Tabelka $6 \times 6$ dwóch rzutów kostką. W kroku „Sprawdź” wynik jest zakryty – policz go w myślach przez zdarzenie przeciwne.'
height: 470
params: { widok: symulator, doswiadczenie: dwie-kostki }
controls:
  - { id: dopelnienie, label: Pokaż zdarzenie przeciwne, type: toggle, value: false }
steps:
  - title: 'Przypomnij: te same oczka'
    text: 'Dublety leżą na przekątnej tabelki: $6$ pól z $36$.'
    state: { zdarzenie: dublet, dopelnienie: false, ukryj: false, proby: 0 }
  - title: 'Sprawdź: różne liczby oczek'
    text: 'Jakie jest prawdopodobieństwo, że na kostkach wypadną **różne** liczby oczek? Nie licz pól jedno po drugim.'
    state: { zdarzenie: rozne-oczka, dopelnienie: false, ukryj: true, proby: 0 }
  - title: Odpowiedź
    text: 'Zdarzenie przeciwne to dublet ($6$ pól, fioletowe), więc $P = 1 - \frac{6}{36} = \frac{30}{36} = \frac{5}{6}$.'
    state: { zdarzenie: rozne-oczka, dopelnienie: true, ukryj: false, proby: 0 }
  - title: Twoja kolej
    text: 'Wykonaj serię $1000$ rzutów przyciskiem w scenie. Czy częstość różnych oczek zbliża się do $\frac{5}{6} \approx 0{,}83$?'
    state: { zdarzenie: rozne-oczka, dopelnienie: false, ukryj: false, proby: 0 }
parts:
  - id: wyniki
    name: Tabelka 6 × 6
    text: 'Wszystkie $36$ równoprawnych par.'
  - id: prawdopodobienstwo
    name: Prawdopodobieństwo
    text: 'Z dopełnieniem: $P(A) = 1 - P(A'')$.'
```

```callout
kind: zapamietaj
title: Słowo-klucz „co najmniej raz” = włącz zdarzenie przeciwne!
text: 'Dla każdego zdarzenia $A$ i jego zdarzenia przeciwnego $A''$ zachodzi $P(A) + P(A'') = 1$, czyli $P(A) = 1 - P(A'')$. Gdy w zadaniu widzisz zwroty **„co najmniej raz”**, **„przynajmniej jeden”** albo sytuację, w której przeciwieństwo ma zaledwie jeden prosty przypadek (np. „wypadły różne liczby oczek” $\to$ przeciwieństwo: „wypadły takie same oczka”), znacznie szybciej i bezpieczniej policzyć $P(A'')$ i odjąć je od $1$.'
```

## Trening maturalny: 5 przekrojowych zadań z pełnymi omówieniami

Rozwiąż każde zadanie najpierw na kartce. Zadbaj o rysunek pomocniczy i wyraźne zapisanie każdego etapu rozumowania.

```reveal
title: 'Zadanie 1: Trygonometria kąta rozwartego'
prompt: 'Kąt $\alpha$ jest rozwarty ($90^\circ < \alpha < 180^\circ$) i spełnia warunek $\sin\alpha = \frac{5}{13}$. Oblicz dokładne wartości $\cos\alpha$ oraz $\operatorname{tg}\alpha$.'
hint: 'Użyj jedynki trygonometrycznej $\sin^2\alpha + \cos^2\alpha = 1$, wybierz ujemny znak dla cosinusa w II ćwiartce, a następnie oblicz $\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$.'
steps:
  - label: 'Krok 1 – Wyznaczenie cos²α z jedynki trygonometrycznej'
    eq: '\sin^2\alpha + \cos^2\alpha = 1'
    op: 'Podstawiamy $\sin\alpha = \frac{5}{13}$'
    why: 'Jedynka trygonometryczna pozwala wyznaczyć dokładny cosinus bez przybliżania miary kąta.'
  - eq: '\left(\frac{5}{13}\right)^2 + \cos^2\alpha = 1'
    op: 'Podnosimy ułamek do kwadratu'
    why: 'Otrzymujemy $\frac{5^2}{13^2} = \frac{25}{169}$.'
  - eq: '\frac{25}{169} + \cos^2\alpha = 1'
    op: 'Odejmujemy $\frac{25}{169}$ od obu stron'
    why: 'Zapisujemy $1 = \frac{169}{169}$, aby odjąć ułamki o wspólnym mianowniku.'
  - eq: '\cos^2\alpha = 1 - \frac{25}{169} = \frac{144}{169}'
    op: 'Wyciągamy pierwiastek i wybieramy znak ujemny (II ćwiartka)'
    why: 'Kąt $\alpha$ jest rozwarty ($90^\circ < \alpha < 180^\circ$), czyli leży w II ćwiartce, gdzie współrzędna $x < 0$, więc $\cos\alpha < 0$.'
  - label: 'Krok 2 – Dobór znaku cosinusa'
    eq: '\cos\alpha = -\sqrt{\frac{144}{169}} = -\frac{12}{13}'
    op: 'Obliczamy tangens z ilorazu $\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$'
    why: 'Mamy już dokładne wartości obu funkcji.'
  - label: 'Krok 3 – Obliczenie tangensa'
    eq: '\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha} = \frac{\frac{5}{13}}{-\frac{12}{13}}'
    op: 'Zamieniamy dzielenie ułamków na mnożenie przez odwrotność i skracamy $13$'
    why: 'Mianowniki $13$ się skracają, a wynik jest ujemny zgodnie ze znakiem tangensa w II ćwiartce.'
  - eq: '\operatorname{tg}\alpha = \frac{5}{13} \cdot \left(-\frac{13}{12}\right) = -\frac{5}{12}'
result: '$\cos\alpha = -\frac{12}{13}$ oraz $\operatorname{tg}\alpha = -\frac{5}{12}$.'
```

```reveal
title: 'Zadanie 2: Prosta prostopadła i sprawdzenie przynależności punktu'
prompt: 'Wyznacz równanie prostej $k$ prostopadłej do prostej $l\colon y = -\frac{2}{3}x + 5$ i przechodzącej przez punkt $P = (4, -1)$. Następnie sprawdź rachunkowo, czy punkt $Q = (8, 5)$ należy do prostej $k$.'
hint: 'Wyznacz współczynnik $a_k$ z warunku $a_l \cdot a_k = -1$, wstaw współrzędne punktu $P$, aby wyliczyć $b$, a na końcu podstaw $x = 8$ do gotowego wzoru prostej $k$.'
steps:
  - label: 'Krok 1 – Współczynnik kierunkowy prostej prostopadłej'
    text: 'Dla prostej $l$ mamy $a_l = -\frac{2}{3}$. Zapisujemy warunek prostopadłości prostych ukośnych:'
    eq: 'a_l \cdot a_k = -1'
    op: 'Podstawiamy $a_l = -\frac{2}{3}$'
    why: 'Żadna z prostych nie jest pionowa ani pozioma, więc stosujemy warunek $a_l \cdot a_k = -1$.'
  - eq: '-\frac{2}{3} \cdot a_k = -1'
    op: 'Mnożymy obie strony przez $-\frac{3}{2}$'
    why: 'Odwracamy ułamek i zmieniamy znak, aby wyznaczyć $a_k$.'
  - eq: 'a_k = \frac{3}{2}'
    note: 'Równanie prostej $k$ ma więc postać $y = \frac{3}{2}x + b$.'
    op: 'Podstawiamy współrzędne punktu $P = (4, -1)$ do równania prostej $k$'
    why: 'Punkt $P$ leży na prostej $k$, więc po wstawieniu $x = 4$ i $y = -1$ równanie musi być spełnione.'
  - label: 'Krok 2 – Wyznaczenie wyrazu wolnego b'
    eq: '-1 = \frac{3}{2} \cdot 4 + b'
    op: 'Obliczamy iloczyn $\frac{3}{2} \cdot 4 = 6$'
    why: 'Skracamy $4$ z $2$ i mnożymy $3 \cdot 2$.'
  - eq: '-1 = 6 + b'
    op: 'Odejmujemy $6$ od obu stron'
    why: 'Izolujemy wyraz wolny $b$.'
  - eq: 'b = -7'
    note: 'Otrzymujemy równanie prostej $k\colon y = \frac{3}{2}x - 7$.'
    op: 'Sprawdzamy punkt $Q = (8, 5)$, wstawiając $x = 8$'
    why: 'Punkt należy do prostej wtedy i tylko wtedy, gdy obliczona wartość $y$ zgadza się z drugą współrzędną punktu.'
  - label: 'Krok 3 – Sprawdzenie przynależności punktu Q'
    eq: 'y = \frac{3}{2} \cdot 8 - 7 = 12 - 7 = 5'
    note: 'Uwaga uzupełniająca: gdyby prosta $l$ była pionowa (np. $l\colon x = 4$), to prosta prostopadła przechodząca przez $P = (4, -1)$ byłaby pozioma i miałaby równanie $y = -1$.'
result: 'Równanie prostej to $k\colon y = \frac{3}{2}x - 7$; ponieważ otrzymano $y = 5$, punkt $Q = (8, 5)$ należy do prostej $k$.'
```

```reveal
title: 'Zadanie 3: Ostrosłup prawidłowy czworokątny – wybór trójkąta prostokątnego'
prompt: 'W ostrosłupie prawidłowym czworokątnym krawędź podstawy ma długość $a = 12\text{ cm}$, a ściana boczna jest nachylona do płaszczyzny podstawy pod kątem $60^\circ$. Oblicz objętość $V$ oraz pole powierzchni całkowitej $P_c$ tego ostrosłupa.'
hint: 'Uwaga na wybór trójkąta! Kąt dotyczy **ściany bocznej** (nie krawędzi bocznej), więc poziomą przyprostokątną jest połowa boku podstawy $\frac{a}{2} = 6\text{ cm}$, a przeciwprostokątną wysokość ściany bocznej $h_b$.'
steps:
  - label: 'Krok 1 – Pole podstawy i wybór trójkąta prostokątnego'
    text: 'Podstawą jest kwadrat o boku $a = 12\text{ cm}$. Kąt $60^\circ$ między ścianą boczną a podstawą leży w trójkącie o przyprostokątnych $\frac{a}{2} = 6\text{ cm}$ oraz $H$ i przeciwprostokątnej $h_b$:'
    eq: 'P_p = a^2 = 12^2 = 144\text{ cm}^2'
    op: 'Wyznaczamy wysokość bryły $H$ z funkcji $\operatorname{tg} 60^\circ$'
    why: 'Tangens łączy znaną przyprostokątną w podstawie ($\frac{a}{2} = 6\text{ cm}$) z szukaną wysokością $H$.'
  - label: 'Krok 2 – Wysokość ostrosłupa H'
    eq: '\operatorname{tg} 60^\circ = \frac{H}{6}'
    op: 'Podstawiamy $\operatorname{tg} 60^\circ = \sqrt{3}$'
    why: 'Wstawiamy dokładną wartość tangensa kąta $60^\circ$.'
  - eq: '\sqrt{3} = \frac{H}{6}'
    op: 'Mnożymy obie strony przez $6$'
    why: 'Izolujemy wysokość $H$.'
  - eq: 'H = 6\sqrt{3}\text{ cm}'
    op: 'Wyznaczamy wysokość ściany bocznej $h_b$ z $\cos 60^\circ$'
    why: 'Do pola bocznego potrzebujemy przeciwprostokątnej $h_b$, a cosinus łączy ją z przyprostokątną $6\text{ cm}$.'
  - label: 'Krok 3 – Wysokość ściany bocznej hb'
    eq: '\cos 60^\circ = \frac{6}{h_b}'
    op: 'Podstawiamy $\cos 60^\circ = \frac{1}{2}$'
    why: 'Połowa wysokości $h_b$ wynosi $6\text{ cm}$, więc cała wysokość jest dwa razy większa.'
  - eq: '\frac{1}{2} = \frac{6}{h_b}'
    op: 'Mnożymy na krzyż'
    why: 'Wyznaczamy $h_b$.'
  - eq: 'h_b = 12\text{ cm}'
    note: 'Szybkie sprawdzenie z Pitagorasa: $6^2 + (6\sqrt{3})^2 = 36 + 108 = 144$, czyli dokładnie $12^2$.'
    op: 'Obliczamy objętość ostrosłupa $V = \frac{1}{3} P_p \cdot H$'
    why: 'Pamiętamy o czynniku $\frac{1}{3}$; skracamy $144$ z $3$ do $48$.'
  - label: 'Krok 4 – Objętość oraz pole powierzchni całkowitej'
    eq: 'V = \frac{1}{3} \cdot 144 \cdot 6\sqrt{3} = 48 \cdot 6\sqrt{3} = 288\sqrt{3}\text{ cm}^3'
    op: 'Obliczamy pole boczne ($4$ jednakowe trójkąty równoramienne)'
    why: 'Każda z $4$ ścian bocznych ma podstawę $a = 12\text{ cm}$ i wysokość $h_b = 12\text{ cm}$.'
  - eq: 'P_b = 4 \cdot \frac{1}{2} \cdot 12 \cdot 12 = 288\text{ cm}^2'
    op: 'Dodajemy pole podstawy i pole boczne ($P_c = P_p + P_b$)'
    why: 'Ostrosłup ma tylko jedną podstawę.'
  - eq: 'P_c = 144 + 288 = 432\text{ cm}^2'
result: 'Objętość wynosi $V = 288\sqrt{3}\text{ cm}^3$, a pole powierzchni całkowitej $P_c = 432\text{ cm}^2$.'
```

```reveal
title: 'Zadanie 4: Bryły podobne i prawa skali k, k², k³'
prompt: 'Dwa stożki są podobne. Pole powierzchni całkowitej większego stożka jest równe $360\text{ cm}^2$, a mniejszego wynosi $40\text{ cm}^2$. Objętość mniejszego stożka jest równa $50\text{ cm}^3$. Oblicz skalę podobieństwa $k$ większego stożka do mniejszego oraz objętość większego stożka.'
hint: 'Stosunek pól powierzchni brył podobnych to $k^2$, a stosunek ich objętości to $k^3$. Najpierw wyciągnij pierwiastek ze stosunku pól, żeby znaleźć $k$!'
steps:
  - label: 'Krok 1 – Skala podobieństwa k ze stosunku pól'
    text: 'Pola powierzchni brył podobnych zmieniają się jak kwadrat skali podobieństwa ($k^2$):'
    eq: 'k^2 = \frac{P_2}{P_1} = \frac{360}{40} = 9'
    op: 'Wyciągamy pierwiastek kwadratowy (bo $k > 0$)'
    why: 'Skala podobieństwa jest zawsze liczbą dodatnią.'
  - eq: 'k = \sqrt{9} = 3'
    op: 'Podnosimy skalę $k$ do trzeciej potęgi dla stosunku objętości'
    why: 'Objętość jest trójwymiarowa, więc dla brył podobnych stosunek objętości wynosi $k^3$.'
  - label: 'Krok 2 – Stosunek objętości i objętość większego stożka'
    eq: '\frac{V_2}{V_1} = k^3 = 3^3 = 27'
    op: 'Mnożymy objętość mniejszego stożka $V_1 = 50\text{ cm}^3$ przez $27$'
    why: 'Nie trzeba znać promienia ani wysokości żadnego ze stożków – prawa skali działają dla wszystkich brył podobnych.'
  - eq: 'V_2 = 27 \cdot 50 = 1\,350\text{ cm}^3'
result: 'Skala podobieństwa wynosi $k = 3$, a objętość większego stożka to $1\,350\text{ cm}^3$.'
```

```reveal
title: 'Zadanie 5: Prawdopodobieństwo klasyczne i zdarzenie przeciwne'
prompt: 'Rzucamy dwukrotnie symetryczną sześcienną kostką do gry. Oblicz prawdopodobieństwo zdarzenia $A$ polegającego na tym, że **co najmniej raz** wypadnie szóstka.'
hint: 'Słowa „co najmniej raz” to sygnał dla zdarzenia przeciwnego $A''$: ani razu nie wypadnie szóstka (w obu rzutach wypadnie wynik od $1$ do $5$).'
steps:
  - label: 'Krok 1 – Liczba wszystkich zdarzeń elementarnych'
    text: 'Każdy wynik to uporządkowana para $(a, b)$, gdzie $a, b \in \{1, 2, 3, 4, 5, 6\}$:'
    eq: '\lvert \Omega \rvert = 6 \cdot 6 = 36'
    op: 'Przechodzimy do zdarzenia przeciwnego $A''$: w żadnym rzucie nie wypadnie $6$'
    why: 'Metoda zdarzenia przeciwnego eliminuje najczęstszy błąd podwójnego zliczenia pary $(6, 6)$ przy liczeniu wprost ($6 + 6 = 12$ zamiast $11$).'
  - label: 'Krok 2 – Liczba i szansa wyników w zdarzeniu przeciwnym'
    text: 'W każdym z dwóch rzutów mamy $5$ dozwolonych wyników ($\{1, 2, 3, 4, 5\}$):'
    eq: '\lvert A'' \rvert = 5 \cdot 5 = 25'
    op: 'Obliczamy prawdopodobieństwo $P(A'')$'
    why: 'Dzielimy liczbę par bez szóstki przez wszystkie $36$ równoprawnych par.'
  - eq: 'P(A'') = \frac{25}{36}'
    op: 'Odejmujemy $P(A'')$ od $1$'
    why: 'Zdarzenia $A$ i $A''$ są rozłączne i dopełniają się do całej przestrzeni $\Omega$.'
  - label: 'Krok 3 – Prawdopodobieństwo zdarzenia A'
    eq: 'P(A) = 1 - \frac{25}{36} = \frac{11}{36}'
result: 'Szukane prawdopodobieństwo wynosi $P(A) = \frac{11}{36}$.'
```

## Fiszki: kluczowe wzory i ich prawdziwy sens

Obróć każdą fiszkę i sprawdź, czy oprócz samego wzoru potrafisz jednym zdaniem wyjaśnić, **dlaczego** on działa i kiedy go użyć.

```flashcards
title: Kluczowe wzory geometrii i prawdopodobieństwa – wzór oraz jego sens
cards:
  - { front: '$\sin^2\alpha + \cos^2\alpha = 1$ (jedynka trygonometryczna)', back: 'To twierdzenie Pitagorasa $x^2 + y^2 = r^2$ podzielone przez $r^2$. Pozwala wyznaczyć drugą funkcję z jednej znanej – pamiętaj o ujemnym znaku $\cos\alpha$ w II ćwiartce!' }
  - { front: '$a_1 \cdot a_2 = -1$ (warunek prostopadłości prostych ukośnych)', back: 'Prosta prostopadła ma nachylenie odwrotne i przeciwnego znaku ($a_2 = -\frac{1}{a_1}$ dla $a_1 \neq 0$). Wyjątek: prosta pionowa $x = c$ jest prostopadła do poziomej $y = d$.' }
  - { front: '$\lvert AB \rvert = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$', back: 'To także twierdzenie Pitagorasa w układzie współrzędnych: $\Delta x$ i $\Delta y$ to długości przyprostokątnych między punktami $A$ i $B$.' }
  - { front: '$V_{\text{ostrosłupa}} = \frac{1}{3} P_p \cdot H$ oraz $V_{\text{stożka}} = \frac{1}{3} \pi r^2 H$', back: 'Bryła ze szpicem (ostrosłup, stożek) mieści dokładnie $\frac{1}{3}$ objętości graniastosłupa lub walca o tej samej podstawie i wysokości.' }
  - { front: '$P_{\text{boczne stożka}} = \pi r l$', back: 'Po rozcięciu i rozłożeniu powierzchni bocznej stożka powstaje wycinek koła o promieniu $l$ i łuku $2\pi r$, stąd pole $\frac{1}{2} \cdot 2\pi r \cdot l = \pi r l$.' }
  - { front: 'Prawa skali: długość $\times k$, pole $\times k^2$, objętość $\times k^3$', back: 'Każdy wymiar (1D, 2D, 3D) dokłada jeden czynnik skali $k$. Powiększenie krawędzi $2$ razy zwiększa pole $4$ razy, a objętość aż $8$ razy.' }
  - { front: '$P(A) = 1 - P(A'')$ (zdarzenie przeciwne)', back: 'Albo zdarzenie zajdzie, albo nie zajdzie – suma szans to $100\% = 1$. Złote narzędzie przy słowach „co najmniej raz” i „przynajmniej jeden”.' }
```

## Sprawdź się

```quiz
title: Mini-test z geometrii, stereometrii i prawdopodobieństwa
questions:
  - question: 'Kąt $\alpha$ jest rozwarty ($90^\circ < \alpha < 180^\circ$) i $\cos\alpha = -\frac{3}{5}$. Ile wynosi $\sin\alpha$?'
    options:
      - text: '$-\frac{4}{5}$'
        feedback: 'W II ćwiartce cosinus jest ujemny, ale sinus jest zawsze **dodatni** (bo punkt na ramieniu kąta leży nad osią $OX$, więc $y > 0$).'
      - text: '$\frac{2}{5}$'
        feedback: 'Z jedynki trygonometrycznej dostajemy $\sin^2\alpha = 1 - \frac{9}{25} = \frac{16}{25}$, skąd $\sin\alpha = \frac{4}{5}$.'
      - text: '$\frac{4}{5}$'
        correct: true
      - text: '$\frac{16}{25}$'
        feedback: 'Liczba $\frac{16}{25}$ to $\sin^2\alpha$ – trzeba jeszcze wyciągnąć pierwiastek kwadratowy.'
    explanation: |
      Z jedynki trygonometrycznej $\sin^2\alpha + \cos^2\alpha = 1$ wyznaczamy $\sin^2\alpha$:

      $$
      \sin^2\alpha = 1 - \left(-\frac{3}{5}\right)^2 = 1 - \frac{9}{25}
      $$

      Po odjęciu ułamków otrzymujemy:

      $$
      \sin^2\alpha = \frac{16}{25}
      $$

      Dla kąta rozwartego (II ćwiartka) zachodzi $\sin\alpha > 0$, więc:

      $$
      \sin\alpha = \frac{4}{5}
      $$
  - question: 'Która z poniższych prostych jest prostopadła do prostej $x = 5$ i przechodzi przez punkt $P = (2, -3)$?'
    options:
      - text: '$x = 2$'
        feedback: 'Prosta $x = 2$ jest pionowa, więc jest **równoległa** (a nie prostopadła) do prostej $x = 5$.'
      - text: '$y = -3$'
        correct: true
      - text: '$y = -\frac{1}{5}x - 3$'
        feedback: 'Prosta $x = 5$ jest pionowa – nie ma współczynnika kierunkowego $a = 5$. Prostopadła do pionowej jest prosta pozioma $y = \text{stała}$.'
      - text: '$y = 2$'
        feedback: 'Prosta pozioma przechodząca przez $P = (2, -3)$ ma stałą współrzędną $y = -3$, a nie $2$.'
    explanation: 'Prosta $x = 5$ jest pionowa, więc prostopadła do niej musi być pozioma ($y = d$). Skoro przechodzi przez punkt $(2, -3)$, jej równanie to $y = -3$.'
  - question: 'Wszystkie krawędzie sześcianu zwiększono $2$ razy. Jak zmieniło się jego pole powierzchni całkowitej oraz objętość?'
    options:
      - text: 'Zarówno pole powierzchni, jak i objętość wzrosły $2$ razy.'
        feedback: 'Skala $k = 2$ dotyczy wyłącznie długości. Pole jest dwuwymiarowe ($k^2 = 4$), a objętość trójwymiarowa ($k^3 = 8$).'
      - text: 'Pole powierzchni wzrosło $4$ razy, a objętość $6$ razy.'
        feedback: 'Objętość mnoży się przez $k^3 = 2^3 = 8$, a nie przez $2 \cdot 3 = 6$.'
      - text: 'Pole powierzchni wzrosło $8$ razy, a objętość $16$ razy.'
        feedback: 'Dla skali $k = 2$ mamy $k^2 = 4$ dla pola i $k^3 = 8$ dla objętości.'
      - text: 'Pole powierzchni wzrosło $4$ razy, a objętość $8$ razy.'
        correct: true
    explanation: 'Przy skali podobieństwa $k = 2$ pole rośnie $k^2 = 4$ razy, a objętość $k^3 = 8$ razy.'
  - question: 'W pudełku są $3$ kule białe i $5$ kul czarnych. Losujemy kolejno $2$ kule **ze zwracaniem**. Jakie jest prawdopodobieństwo, że co najmniej jedna z wylosowanych kul będzie biała?'
    options:
      - text: '$\frac{25}{64}$'
        feedback: 'To prawdopodobieństwo zdarzenia **przeciwnego** $A''$ (obie kule czarne). Aby otrzymać $P(A)$, odejmij ten wynik od $1$: $1 - \frac{25}{64} = \frac{39}{64}$.'
      - text: '$\frac{39}{64}$'
        correct: true
      - text: '$\frac{9}{64}$'
        feedback: '$\frac{9}{64}$ to szansa, że **obie** kule będą białe, a pytamy o sytuację „co najmniej jedna biała” (czyli biało-biała, biało-czarna lub czarno-biała).'
      - text: '$\frac{3}{8}$'
        feedback: '$\frac{3}{8}$ to szansa wylosowania kuli białej w jednym losowaniu, a losujemy dwukrotnie.'
    explanation: |
      Wszystkich wyników losowania ze zwracaniem jest:

      $$
      \lvert \Omega \rvert = 8 \cdot 8 = 64
      $$

      Zdarzenie przeciwne $A'$ oznacza, że obie wylosowane kule są czarne:

      $$
      \lvert A' \rvert = 5 \cdot 5 = 25
      $$

      Stąd prawdopodobieństwo zdarzenia $A$ wynosi:

      $$
      P(A) = 1 - \frac{25}{64} = \frac{39}{64}
      $$
```

## Podsumowanie

- **W II ćwiartce ($90^\circ < \alpha < 180^\circ$)** sinus jest dodatni, natomiast cosinus i tangens są ujemne – wynika to wprost z położenia punktu $(x, y)$ na lewo od osi $OY$ i nad osią $OX$.
- **Prostopadłość prostych** sprawdzamy warunkiem $a_1 \cdot a_2 = -1$, pamiętając o parze szczególnej: prosta pionowa $x = c$ jest prostopadła do poziomej $y = d$.
- **W ostrosłupie prawidłowym czworokątnym** kąt krawędzi bocznej z podstawą tworzy trójkąt z połową przekątnej $\frac{a\sqrt{2}}{2}$, a kąt ściany bocznej z podstawą – z połową boku $\frac{a}{2}$.
- **Prawa skali podobieństwa** to $k$ dla długości, $k^2$ dla pól i $k^3$ dla objętości.
- **Zdarzenie przeciwne** $P(A) = 1 - P(A')$ oszczędza czas i eliminuje błędy podwójnego liczenia w zadaniach ze zwrotem „co najmniej raz”. Teraz czas na pełny próbny arkusz maturalny!
