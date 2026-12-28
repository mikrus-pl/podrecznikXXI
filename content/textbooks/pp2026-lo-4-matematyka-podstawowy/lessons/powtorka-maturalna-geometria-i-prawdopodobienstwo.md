---
title: "Powtórka maturalna cz. 2: trygonometria, geometria analityczna, stereometria i prawdopodobieństwo"
requirements: ["VII.1", "VIII.9", "IX.2", "X.3", "X.4", "X.6", "XII.1"]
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

Wiele osób obawia się zadań ze stereometrii albo z geometrii analitycznej, ponieważ na pierwszy rzut oka widać w nich mniej gotowych wzorów niż w algebrze. Tymczasem te same narzędzia – kąty, proste w układzie współrzędnych, skalowanie brył i rachunek szans – napędzają nawigację, architekturę i analizę danych, a na maturze dają zaskakująco przewidywalne punkty.

Większość sukcesu zależy tu od **jednej trafnej decyzji na starcie**: właściwego znaku funkcji trygonometrycznej, wyboru właściwego trójkąta w bryle, właściwej potęgi skali albo użycia zdarzenia przeciwnego. Ta lekcja zbiera całą geometryczno-probabilistyczną połowę egzaminu w pięć jasnych filarów i odblokowuje pewne rozwiązywanie zadań przed próbnym arkuszem.

```recap
title: Zanim zaczniesz – lekcje źródłowe z klas III i IV
prompt: Jeśli chcesz odświeżyć szczegółowe wyprowadzenia z trygonometrii, prostych, skalowania brył albo prawdopodobieństwa, otwórz wybraną kartę.
tabs:
  - label: Trygonometria kąta rozwartego
    text: 'W II ćwiartce układu współrzędnych ($90^\circ < \alpha < 180^\circ$) mamy $x < 0$ i $y > 0$, więc sinus jest dodatni, a cosinus i tangens są ujemne.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/trygonometria-kata-rozwartego
  - label: Proste równoległe i prostopadłe
    text: 'Proste ukośne są prostopadłe wtedy i tylko wtedy, gdy $a_1 \cdot a_2 = -1$. Prosta pionowa $x = c$ jest prostopadła do poziomej $y = d$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/proste-rownolegle-i-prostopadle
  - label: Skala podobieństwa k, k² i k³
    text: 'W bryłach podobnych o skali $k$ długości rosną $k$ razy, pola powierzchni $k^2$ razy, a objętości i masy aż $k^3$ razy.'
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/skalowanie-obwodow-pol-i-objetosci
  - label: Prawdopodobieństwo klasyczne
    text: 'Gdy wyniki w $\Omega$ są równoprawne, stosujemy $P(A) = \frac{\lvert A \rvert}{\lvert \Omega \rvert}$, a przy zwrocie „co najmniej raz” korzystamy z dopełnienia $P(A) = 1 - P(A'')$.'
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/prawdopodobienstwo-klasyczne
```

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

Dla kąta rozwartego ($90^\circ < \alpha < 180^\circ$) ramię końcowe wpada do **II ćwiartki**: punkt $P$ leży **nad osią $OX$** ($y > 0$), ale już **na lewo od osi $OY$** ($x < 0$). Ponieważ promień $r$ jest zawsze dodatni, znaki wszystkich funkcji wynikają wprost ze znaków współrzędnych:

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

**Dlaczego prosta pionowa nie ma współczynnika kierunkowego $a$?** **Współczynnik kierunkowy** $a = \frac{\Delta y}{\Delta x}$ mierzy nachylenie prostej – czyli o ile zmienia się wysokość $y$, gdy przesuniemy się o $1$ w prawo. Na prostej pionowej (np. $x = 5$) wszystkie punkty mają tę samą współrzędną $x = 5$, więc zmiana pozioma wynosi $\Delta x = 0$.

Ponieważ nie wolno dzielić przez zero, prosta pionowa **nie daje się zapisać jako $y = ax + b$** – ma po prostu równanie $x = c$. Każda prosta do niej prostopadła jest pozioma i ma równanie $y = d$ (z $a = 0$, więc tu też nie stosujemy wzoru $a_2 = -\frac{1}{a_1}$).

### 3. Wybór właściwego trójkąta prostokątnego w ostrosłupie i stożku

Najdroższy błąd w stereometrii polega na pomyleniu dwóch kątów w ostrosłupie prawidłowym czworokątnym (o podstawie kwadratu o boku $a$): kąta nachylenia **krawędzi bocznej** do podstawy z kątem nachylenia **ściany bocznej** do podstawy.

Kąt między dwiema płaszczyznami (**kąt dwuścienny**) mierzymy między dwoma odcinkami **prostopadłymi do ich wspólnej krawędzi podstawy**. W ścianie bocznej jest to jej wysokość $h_b$, a w podstawie – odcinek od środka tej krawędzi do środka kwadratu, czyli $\frac{a}{2}$. Z kolei w stożku trójkąt prostokątny tworzą promień podstawy $r$, wysokość $H$ oraz **tworząca** $l$ (odcinek łączący wierzchołek stożka z punktem na okręgu podstawy).

Spójrz na przekrój i tabelę porównawczą – widać w nich dokładnie, który odcinek leży w podstawie:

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

Przetestuj wybór właściwego trójkąta na interaktywnym modelu:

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

### 4. Skala podobieństwa k, k² i k³

Gdy powiększasz bryłę proporcjonalnie w **skali podobieństwa** $k$ (np. $k = 3$), rozciągasz ją $k$ razy wzdłuż szerokości, głębokości i wysokości. Każdy wymiar dokłada jeden czynnik $k$:

- **Długość** (krawędź, obwód, promień) jest jednowymiarowa, więc mnoży się przez **$k$** ($3$ razy).
- **Pole** (podstawy, ściany, powierzchni całkowitej) jest dwuwymiarowe, więc mnoży się przez **$k^2$** ($9$ razy).
- **Objętość** (pojemność i masa bryły z tego samego materiału) jest trójwymiarowa, więc mnoży się przez **$k^3$** ($27$ razy).

Sprawdź to na sześcianie i przekroju ostrosłupa:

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

### 5. Potęga zdarzenia przeciwnego w prawdopodobieństwie

**Zdarzenie przeciwne** $A'$ to zbiór wszystkich wyników doświadczenia, w których zdarzenie $A$ **nie zachodzi**. Ponieważ zdarzenia $A$ i $A'$ wykluczają się i razem obejmują wszystkie możliwe wyniki, ich prawdopodobieństwa zawsze sumują się do $1$.

```callout
kind: zapamietaj
title: Słowo-klucz „co najmniej raz” = włącz zdarzenie przeciwne!
text: 'Dla każdego zdarzenia $A$ i jego zdarzenia przeciwnego $A''$ zachodzi $P(A) + P(A'') = 1$, czyli $P(A) = 1 - P(A'')$. Gdy w zadaniu widzisz zwroty **„co najmniej raz”**, **„przynajmniej jeden”** albo sytuację, w której przeciwieństwo ma zaledwie jeden prosty przypadek (np. „wypadły różne liczby oczek” $\to$ przeciwieństwo: „wypadły takie same oczka”), znacznie szybciej i bezpieczniej policzyć $P(A'')$ i odjąć je od $1$.'
```

Przetestuj tę sztuczkę na tabelce dwóch rzutów kostką:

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

## Trening maturalny: 5 przekrojowych zadań z pełnymi omówieniami

Rozwiąż każde zadanie najpierw na kartce. Zadbaj o rysunek pomocniczy i wyraźne zapisanie każdego etapu rozumowania.

```reveal
title: 'Zadanie 1: Trygonometria kąta rozwartego'
prompt: 'Kąt $\alpha$ jest rozwarty ($90^\circ < \alpha < 180^\circ$) i spełnia warunek $\sin\alpha = \frac{5}{13}$. Oblicz dokładne wartości $\cos\alpha$ oraz $\operatorname{tg}\alpha$.'
hint: 'Użyj jedynki trygonometrycznej $\sin^2\alpha + \cos^2\alpha = 1$, wybierz ujemny znak dla cosinusa w II ćwiartce, a następnie oblicz $\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$.'
idea: 'Na okręgu o promieniu $1$ i środku w początku układu kąt $\alpha$ wyznacza punkt $(\cos\alpha, \sin\alpha)$; twierdzenie Pitagorasa dla tego punktu daje jedynkę trygonometryczną $\sin^2\alpha + \cos^2\alpha = 1$. Kąt rozwarty leży w II ćwiartce, gdzie pierwsza współrzędna jest ujemna – więc cosinus, a za nim tangens, są ujemne.'
parts:
  - label: 'a) $\cos\alpha$'
    task: '\sin^2\alpha + \cos^2\alpha = 1'
    steps:
      - eq: '\sin^2\alpha + \cos^2\alpha = 1'
        op: 'Podstawiamy $\sin\alpha = \frac{5}{13}$'
      - eq: '\left(\frac{5}{13}\right)^2 + \cos^2\alpha = 1'
        op: 'Podnosimy ułamek do kwadratu: $\frac{5^2}{13^2} = \frac{25}{169}$'
        why: 'Kwadrat ułamka to ułamek razy ten sam ułamek: licznik razy licznik i mianownik razy mianownik.'
      - eq: '\frac{25}{169} + \cos^2\alpha = 1'
        op: 'Odejmujemy $\frac{25}{169}$ od obu stron'
        why: 'Jak na wadze – zdejmujemy to samo z obu stron. Jedynkę zapisujemy jako $\frac{169}{169}$, żeby odjąć ułamki o wspólnym mianowniku.'
      - eq: '\cos^2\alpha = 1 - \frac{25}{169} = \frac{144}{169}'
        op: 'Wyciągamy pierwiastek i wybieramy znak minus'
        why: 'Równanie $\cos^2\alpha = \frac{144}{169}$ spełniają dwie liczby: $\frac{12}{13}$ i $-\frac{12}{13}$. Kąt rozwarty leży w II ćwiartce, gdzie współrzędna $x < 0$ – a ta współrzędna to właśnie cosinus.'
    final: '\cos\alpha = -\sqrt{\frac{144}{169}} = -\frac{12}{13}'
  - label: 'b) $\operatorname{tg}\alpha$'
    task: '\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}'
    idea: 'Tangens to iloraz sinusa przez cosinus. Sinus jest dodatni, cosinus ujemny – więc tangens wyjdzie ujemny.'
    steps:
      - eq: '\operatorname{tg}\alpha = \frac{\frac{5}{13}}{-\frac{12}{13}}'
        op: 'Dzielenie przez ułamek zamieniamy na mnożenie przez jego odwrotność'
        why: 'Dzielenie przez liczbę to mnożenie przez jej odwrotność – tak jak dzielenie przez $2$ to mnożenie przez $\frac{1}{2}$. Odwrotnością $-\frac{12}{13}$ jest $-\frac{13}{12}$.'
      - eq: '\operatorname{tg}\alpha = \frac{5}{13} \cdot \left(-\frac{13}{12}\right)'
        op: 'Skracamy $13$ z $13$'
    final: '\operatorname{tg}\alpha = -\frac{5}{12}'
result: '$\cos\alpha = -\frac{12}{13}$ oraz $\operatorname{tg}\alpha = -\frac{5}{12}$.'
```

```reveal
title: 'Zadanie 2: Prosta prostopadła i sprawdzenie przynależności punktu'
prompt: 'Wyznacz równanie prostej $k$ prostopadłej do prostej $l\colon y = -\frac{2}{3}x + 5$ i przechodzącej przez punkt $P = (4, -1)$. Następnie sprawdź rachunkowo, czy punkt $Q = (8, 5)$ należy do prostej $k$.'
hint: 'Wyznacz współczynnik $a_k$ z warunku $a_l \cdot a_k = -1$, wstaw współrzędne punktu $P$, aby wyliczyć $b$, a na końcu podstaw $x = 8$ do gotowego wzoru prostej $k$.'
idea: 'W równaniu $y = ax + b$ współczynnik $a$ mówi, o ile zmieni się $y$, gdy $x$ wzrośnie o $1$ (nachylenie), a $b$ – gdzie prosta przecina oś $OY$. Proste prostopadłe, z których żadna nie jest pionowa, mają współczynniki o iloczynie $-1$: obrót o $90^\circ$ zamienia kierunek „$3$ w prawo, $2$ w dół” na „$2$ w prawo, $3$ w górę”.'
parts:
  - label: 'a) współczynnik kierunkowy $a_k$'
    task: 'a_l \cdot a_k = -1'
    steps:
      - text: 'Dla prostej $l$ mamy $a_l = -\frac{2}{3}$:'
        eq: '-\frac{2}{3} \cdot a_k = -1'
        op: 'Mnożymy obie strony przez $-\frac{3}{2}$'
        why: 'Liczby $-\frac{2}{3}$ i $-\frac{3}{2}$ są wzajemnie odwrotne – ich iloczyn to $1$, więc po lewej zostaje samo $a_k$. Po prawej $-1 \cdot \left(-\frac{3}{2}\right) = \frac{3}{2}$.'
    final: 'a_k = \frac{3}{2}'
  - label: 'b) równanie prostej $k$'
    task: 'y = \frac{3}{2}x + b'
    idea: 'Punkt $P = (4, -1)$ leży na prostej $k$, więc jego współrzędne spełniają jej równanie. Wstawiamy $x = 4$ i $y = -1$ – zostaje równanie z jedną niewiadomą $b$.'
    steps:
      - eq: '-1 = \frac{3}{2} \cdot 4 + b'
        op: 'Liczymy $\frac{3}{2} \cdot 4 = 6$'
      - eq: '-1 = 6 + b'
        op: 'Odejmujemy $6$ od obu stron'
        why: 'Zdejmujemy z obu stron to samo, żeby po prawej zostało samo $b$: $-1 - 6 = -7$.'
      - eq: 'b = -7'
    final: 'k\colon y = \frac{3}{2}x - 7'
  - label: 'c) czy $Q = (8, 5)$ leży na prostej $k$'
    task: 'Q = (8, 5)'
    idea: 'Punkt leży na prostej wtedy i tylko wtedy, gdy jego współrzędne spełniają jej równanie: wstawiamy $x = 8$ i porównujemy otrzymane $y$ z drugą współrzędną punktu.'
    steps:
      - eq: 'y = \frac{3}{2} \cdot 8 - 7 = 12 - 7'
        note: 'Uwaga uzupełniająca: gdyby prosta $l$ była pionowa (np. $l\colon x = 4$), to prosta prostopadła przechodząca przez $P = (4, -1)$ byłaby pozioma i miałaby równanie $y = -1$.'
    final: 'y = 5 = y_Q,\ \text{więc } Q \in k'
result: 'Równanie prostej to $k\colon y = \frac{3}{2}x - 7$; ponieważ otrzymano $y = 5$, punkt $Q = (8, 5)$ należy do prostej $k$.'
```

```reveal
title: 'Zadanie 3: Ostrosłup prawidłowy czworokątny – wybór trójkąta prostokątnego'
prompt: 'W ostrosłupie prawidłowym czworokątnym krawędź podstawy ma długość $a = 12\text{ cm}$, a ściana boczna jest nachylona do płaszczyzny podstawy pod kątem $60^\circ$. Oblicz objętość $V$ oraz pole powierzchni całkowitej $P_c$ tego ostrosłupa.'
hint: 'Uwaga na wybór trójkąta! Kąt dotyczy **ściany bocznej** (nie krawędzi bocznej), więc poziomą przyprostokątną jest połowa boku podstawy $\frac{a}{2} = 6\text{ cm}$, a przeciwprostokątną wysokość ściany bocznej $h_b$.'
idea: 'Kąt nachylenia **ściany** bocznej leży w trójkącie prostokątnym o przyprostokątnych $\frac{a}{2} = 6\text{ cm}$ (od środka podstawy do środka krawędzi) i $H$ oraz przeciwprostokątnej $h_b$. Z tangensa dostajemy $H$ – do objętości, z cosinusa $h_b$ – do pola bocznego.'
parts:
  - label: 'a) wysokość ostrosłupa $H$'
    task: '\operatorname{tg} 60^\circ = \frac{H}{6}'
    idea: 'Tangens to przyprostokątna naprzeciw kąta ($H$) podzielona przez przyprostokątną przy kącie ($6\text{ cm}$).'
    steps:
      - eq: '\operatorname{tg} 60^\circ = \frac{H}{6}'
        op: 'Podstawiamy $\operatorname{tg} 60^\circ = \sqrt{3}$'
      - eq: '\sqrt{3} = \frac{H}{6}'
        op: 'Mnożymy obie strony przez $6$'
        why: '$H$ jest dzielone przez $6$; mnożenie obu stron przez $6$ cofa to dzielenie i zachowuje równość.'
    final: 'H = 6\sqrt{3}\text{ cm}'
  - label: 'b) wysokość ściany bocznej $h_b$'
    task: '\cos 60^\circ = \frac{6}{h_b}'
    idea: 'Cosinus to przyprostokątna przy kącie ($6\text{ cm}$) podzielona przez przeciwprostokątną ($h_b$).'
    steps:
      - eq: '\cos 60^\circ = \frac{6}{h_b}'
        op: 'Podstawiamy $\cos 60^\circ = \frac{1}{2}$'
      - eq: '\frac{1}{2} = \frac{6}{h_b}'
        op: 'Mnożymy na krzyż: $1 \cdot h_b = 2 \cdot 6$'
        why: 'Równość mówi, że $6\text{ cm}$ to połowa $h_b$ – więc całe $h_b$ jest dwa razy dłuższe.'
    final: 'h_b = 12\text{ cm}'
  - label: 'c) objętość $V$'
    task: 'V = \frac{1}{3} P_p \cdot H'
    idea: 'Objętość ostrosłupa to jedna trzecia objętości graniastosłupa o tej samej podstawie i wysokości. Podstawa to kwadrat o boku $12\text{ cm}$.'
    steps:
      - eq: 'P_p = a^2 = 12^2 = 144\text{ cm}^2'
        op: 'Wstawiamy $P_p = 144\text{ cm}^2$ i $H = 6\sqrt{3}\text{ cm}$'
      - eq: 'V = \frac{1}{3} \cdot 144 \cdot 6\sqrt{3}'
        op: 'Najpierw $\frac{1}{3} \cdot 144 = 48$'
        why: 'Mnożenie przez $\frac{1}{3}$ to dzielenie przez $3$, a w iloczynie dzielimy ten czynnik, który dzieli się bez reszty.'
      - eq: 'V = 48 \cdot 6\sqrt{3}'
    final: 'V = 288\sqrt{3}\text{ cm}^3'
  - label: 'd) pole powierzchni całkowitej $P_c$'
    task: 'P_c = P_p + P_b'
    idea: 'Ostrosłup ma jedną podstawę i tu $4$ jednakowe trójkątne ściany o podstawie $a = 12\text{ cm}$ i wysokości $h_b = 12\text{ cm}$.'
    steps:
      - eq: 'P_b = 4 \cdot \frac{1}{2} \cdot 12 \cdot 12 = 288\text{ cm}^2'
        op: 'Dodajemy pole podstawy $144\text{ cm}^2$'
      - eq: 'P_c = 144\text{ cm}^2 + 288\text{ cm}^2'
    final: 'P_c = 432\text{ cm}^2'
result: 'Objętość wynosi $V = 288\sqrt{3}\text{ cm}^3$, a pole powierzchni całkowitej $P_c = 432\text{ cm}^2$. Szybkie sprawdzenie z twierdzenia Pitagorasa: $6^2 + (6\sqrt{3})^2 = 36 + 108 = 144$, czyli dokładnie $12^2$.'
```

```reveal
title: 'Zadanie 4: Bryły podobne i prawa skali k, k², k³'
prompt: 'Dwa stożki są podobne. Pole powierzchni całkowitej większego stożka jest równe $360\text{ cm}^2$, a mniejszego wynosi $40\text{ cm}^2$. Objętość mniejszego stożka jest równa $50\text{ cm}^3$. Oblicz skalę podobieństwa $k$ większego stożka do mniejszego oraz objętość większego stożka.'
hint: 'Stosunek pól powierzchni brył podobnych to $k^2$, a stosunek ich objętości to $k^3$. Najpierw wyciągnij pierwiastek ze stosunku pól, żeby znaleźć $k$!'
idea: 'W bryłach podobnych w skali $k$ każde pole rośnie $k^2$ razy (pole to długość razy długość), a każda objętość $k^3$ razy (długość razy długość razy długość). Ze stosunku pól odzyskujemy $k$, a z niego mnożnik objętości.'
parts:
  - label: 'a) skala podobieństwa $k$'
    task: 'k^2 = \frac{P_2}{P_1}'
    steps:
      - eq: 'k^2 = \frac{360}{40} = 9'
        op: 'Wyciągamy pierwiastek kwadratowy ($k > 0$)'
        why: 'Skala to stosunek długości, więc jest dodatnia: $3 \cdot 3 = 9$.'
    final: 'k = \sqrt{9} = 3'
  - label: 'b) objętość większego stożka'
    task: 'V_2 = k^3 \cdot V_1'
    idea: 'Nie trzeba znać promienia ani wysokości żadnego ze stożków – prawa skali działają dla wszystkich brył podobnych.'
    steps:
      - eq: '\frac{V_2}{V_1} = k^3 = 3^3 = 27'
        op: 'Mnożymy objętość mniejszego stożka $V_1 = 50\text{ cm}^3$ przez $27$'
        why: 'Każdy z trzech wymiarów rośnie $3$ razy, więc objętość rośnie $3 \cdot 3 \cdot 3 = 27$ razy.'
    final: 'V_2 = 27 \cdot 50\text{ cm}^3 = 1\,350\text{ cm}^3'
result: 'Skala podobieństwa wynosi $k = 3$, a objętość większego stożka to $1\,350\text{ cm}^3$.'
```

```reveal
title: 'Zadanie 5: Prawdopodobieństwo klasyczne i zdarzenie przeciwne'
prompt: 'Rzucamy dwukrotnie symetryczną sześcienną kostką do gry. Oblicz prawdopodobieństwo zdarzenia $A$ polegającego na tym, że **co najmniej raz** wypadnie szóstka.'
hint: 'Słowa „co najmniej raz” to sygnał dla zdarzenia przeciwnego $A''$: ani razu nie wypadnie szóstka (w obu rzutach wypadnie wynik od $1$ do $5$).'
idea: 'Prawdopodobieństwo klasyczne to wyniki sprzyjające podzielone przez wszystkie – gdy wszystkie są jednakowo prawdopodobne. „Co najmniej raz” to sygnał do zdarzenia przeciwnego: „ani razu szóstki” łatwo policzyć, a potem odjąć jego prawdopodobieństwo od $1$.'
steps:
  - text: 'Każdy wynik to uporządkowana para $(a, b)$, gdzie $a, b \in \{1, 2, 3, 4, 5, 6\}$:'
    eq: '\lvert \Omega \rvert = 6 \cdot 6 = 36'
    op: 'Zdarzenie przeciwne $A''$: w każdym rzucie jeden z $5$ wyników od $1$ do $5$'
    why: 'Licząc wprost, łatwo dwa razy policzyć parę $(6, 6)$ – raz jako „szóstka w pierwszym rzucie”, raz jako „szóstka w drugim” – i dostać $6 + 6 = 12$ zamiast $11$. Zdarzenie przeciwne tego błędu nie ma.'
  - eq: '\lvert A'' \rvert = 5 \cdot 5 = 25'
    op: 'Dzielimy sprzyjające przez wszystkie'
  - eq: 'P(A'') = \frac{25}{36}'
    op: 'Odejmujemy od $1$'
    why: 'Zdarzenia $A$ i $A''$ są rozłączne i razem wypełniają całą przestrzeń $\Omega$, więc $P(A) + P(A'') = 1$.'
  - eq: 'P(A) = 1 - \frac{25}{36} = \frac{36 - 25}{36}'
final: 'P(A) = \frac{11}{36}'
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
