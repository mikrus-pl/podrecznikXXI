---
title: "Ostrosłupy prawidłowe: wysokość bryły kontra wysokość ściany bocznej"
requirements: ["kl7-8.3.12", "kl7-8.3.13"]
minutes: 45
status: szkic
goals:
  - 'rozpoznasz ostrosłup prawidłowy trójkątny (w tym czworościan foremny), czworokątny i sześciokątny,'
  - 'bezbłędnie wskażesz różnicę między wysokością ostrosłupa H a wysokością ściany bocznej hb,'
  - 'uzasadnisz, dlaczego w każdym ostrosłupie prawidłowym zawsze zachodzi nierówność H < hb < k.'
keywords: [ostrosłup prawidłowy, czworościan foremny, wysokość ostrosłupa, wysokość ściany bocznej, spodek wysokości, krawędź boczna]
---

## Maszt w środku namiotu czy zamek na płachcie?

Wyobraź sobie klasyczny namiot turystyczny w kształcie piramidy (ostrosłupa o kwadratowej podłodze). Aby namiot stał sztywno, w samym środku podłogi stawiasz **pionowy maszt**, który podpiera czubek od wewnątrz. Natomiast z przodu, po ukośnej trójkątnej płachcie, biegnie od samego czubka prosto w dół **zamek błyskawiczny**, który dzieli wejście dokładnie na dwie równe połowy.

Zastanów się przez chwilę: co jest dłuższe – pionowy maszt w środku namiotu czy zamek błyskawiczny wszyty w ukośną ścianę? Oczywiście zamek, bo biegnie po skosie! A jeszcze dłuższe od zamka są narożne szwy namiotu, które biegną z czubka aż do rogów kwadratowej podłogi.

Ten prosty obraz namiotu rozwiązuje **najważniejszy problem całego rozdziału o ostrosłupach**. Pionowy maszt to **wysokość ostrosłupa ($H$)**, zamek na ścianie to **wysokość ściany bocznej ($h_b$)**, a narożny szew to **krawędź boczna ($k$)**!

## Czym jest ostrosłup prawidłowy?

W klasie V poznajemy ogólne ostrosłupy – bryły z jedną podstawą i trójkątnymi ścianami bocznymi zbiegającymi się w jednym wierzchołku (czubku). W klasie VIII skupiamy się na najbardziej symetrycznych, „idealnych” ostrosłupach – czyli **ostrosłupach prawidłowych**.

```callout
kind: definicja
title: Ostrosłup prawidłowy i czworościan foremny
text: '**Ostrosłup prawidłowy** to ostrosłup, który spełnia dwa warunki naraz: (1) jego podstawą jest **wielokąt foremny** (trójkąt równoboczny, kwadrat, sześciokąt foremny itd.), (2) jego wysokość spada dokładnie na **środek podstawy** (czyli środek okręgu opisanego i wpisanego w tę podstawę). Dzięki temu wszystkie jego krawędzie boczne są równe, a wszystkie ściany boczne są przystającymi trójkątami równoramiennymi. Szczególnym ostrosłupem prawidłowym trójkątnym jest **czworościan foremny** – ma on wszystkie 6 krawędzi równe, a każda z jego 4 ścian jest identycznym trójkątem równobocznym!'
```

Sprawdź, gdzie leży **spodek wysokości** (czyli punkt $O$, w którym pionowy maszt dotyka podłogi) w trzech najważniejszych ostrosłupach prawidłowych:

| rodzaj ostrosłupa prawidłowego | podstawa | spodek wysokości $O$ | ścian bocznych | wszystkich ścian | krawędzi | wierzchołków |
|---|---|---|---:|---:|---:|---:|
| trójkątny ($n = 3$) | trójkąt równoboczny | punkt przecięcia wysokości podstawy | $3$ | $4$ | $6$ | $4$ |
| czworokątny ($n = 4$) | kwadrat | punkt przecięcia przekątnych kwadratu | $4$ | $5$ | $8$ | $5$ |
| sześciokątny ($n = 6$) | sześciokąt foremny | punkt przecięcia najdłuższych przekątnych | $6$ | $7$ | $12$ | $7$ |
| ogólny ($n$-kątny) | $n$-kąt foremny | środek wielokąta foremnego | $n$ | $n + 1$ | $2n$ | $n + 1$ |

```callout
kind: ciekawostka
title: Dlaczego czworościan foremny jest tak wyjątkowy?
text: 'Jeśli położysz **czworościan foremny** (na przykład czterostronną kostkę do gier planszowych) na dowolnej z jego czterech ścian, będzie wyglądał dokładnie tak samo! Każda jego ściana jest identycznym trójkątem równobocznym. Jest to najprostsza z pięciu słynnych brył platońskich (wielościanów foremnych).'
```

## Wysokość bryły H kontra wysokość ściany bocznej hb

To najważniejsze rozróżnienie w całym rozdziale. Przyjrzyj się schematowi ostrosłupa prawidłowego czworokątnego $ABCDS$ z wierzchołkiem $S$, środkiem podstawy $O$ i środkiem przedniej krawędzi $M$:

```text
                       S (wierzcholek / czubek)
                      /|\
                     / | \
                    /  |  \  k (krawedz boczna SA, SB, SC, SD)
                   /   |   \
                  /  H |    \ hb (wysokosc sciany bocznej SM)
                 /     |     \
                /      |      \
               D-------+-------C
              /        |        \
             /         O.........M
            /      (srodek)     (srodek boku AB)
           A---------------------+B

  SO = H  -> pionowo WEWNATRZ bryly (maszt namiotu), prostopadla do calej podstawy
  SM = hb -> ukosnie NA SCIANIE bocznej (zamek), prostopadla do krawedzi podstawy AB
  SA = k  -> narozna KRAWEDZ boczna (szew w rogu namiotu)
```

Spójrz na trzy kluczowe odcinki, które wybiegają z tego samego czubka $S$:
1. **Wysokość ostrosłupa ($H = |SO|$):** spada **pionowo przez wnętrze bryły** pod kątem prostym na środek podstawy $O$. To najkrótsza droga z czubka na podłogę!
2. **Wysokość ściany bocznej ($h_b = |SM|$):** leży **na powierzchni** trójkątnej ściany bocznej i spada pod kątem prostym dokładnie na środek krawędzi podstawy $M$.
3. **Krawędź boczna ($k = |SA|$):** łączy czubek $S$ z narożnikiem (wierzchołkiem) podstawy $A$.

### Dlaczego ZAWSZE zachodzi nierówność H < hb < k?

Nie trzeba wierzyć na słowo – spójrz na dwa trójkąty prostokątne ze schematu:
- W trójkącie prostokątnym $\triangle SOM$ (wewnątrz namiotu) kąt prosty jest przy środku podstawy $O$. Odcinek $H$ jest przyprostokątną, a odcinek $h_b$ jest **przeciwprostokątną**. Ponieważ przeciwprostokątna jest zawsze najdłuższym bokiem trójkąta prostokątnego, mamy z całkowitą pewnością **$h_b > H$**!
- W trójkącie prostokątnym $\triangle SMB$ (na przedniej ścianie namiotu) kąt prosty jest w punkcie $M$. Odcinek $h_b$ jest przyprostokątną, a krawędź boczna $k$ jest **przeciwprostokątną**. Stąd **$k > h_b$**!

Łącząc obie nierówności, otrzymujemy złote prawo kontroli wyników w każdym ostrosłupie prawidłowym:

```callout
kind: zapamietaj
title: Złota nierówność w ostrosłupie prawidłowym
text: 'W każdym ostrosłupie prawidłowym długości trzech głównych odcinków biegnących z wierzchołka zawsze układają się w kolejności: **$H < h_b < k$** (wysokość bryły jest najkrótsza, wysokość ściany bocznej jest średnia, a krawędź boczna jest najdłuższa). Jeśli w obliczeniach wyjdzie Ci $H > h_b$ albo $h_b > k$, natychmiast szukaj pomyłki w rachunkach!'
```

```callout
kind: uwaga
title: Gdzie używamy H, a gdzie hb?
text: 'Zapamiętaj na zawsze prosty podział ról: do obliczania **objętości ostrosłupa** ($V$) służy wyłącznie **wysokość bryły $H$** (pionowy maszt). Natomiast do obliczania **pola powierzchni bocznej** ($P_b$) służy wyłącznie **wysokość ściany bocznej $h_b$** (wysokość trójkąta na ścianie).'
```

## Poćwicz wskazywanie odcinków

```match
title: Połącz odcinek lub pojęcie z jego dokładnym opisem w ostrosłupie prawidłowym
pairs:
  - { left: 'Wysokość ostrosłupa (H)', right: 'Odcinek z wierzchołka prostopadły do całej podstawy (wewnątrz bryły)' }
  - { left: 'Wysokość ściany bocznej (hb)', right: 'Odcinek z wierzchołka prostopadły do krawędzi podstawy (na ścianie)' }
  - { left: 'Krawędź boczna (k)', right: 'Odcinek łączący czubek ostrosłupa z wierzchołkiem podstawy' }
  - { left: 'Spodek wysokości (O)', right: 'Środek podstawy, na który spada pionowa wysokość H' }
  - { left: 'Czworościan foremny', right: 'Ostrosłup prawidłowy trójkątny o 4 ścianach będących trójkątami równobocznymi' }
```

```order
task: 'Ułóż poniższe odcinki wybrane z jednego ostrosłupa prawidłowego czworokątnego w kolejności od NAJKRÓTSZEGO do NAJDŁUŻSZEGO (zakładając, że wysokość bryły jest wyraźnie mniejsza od połowy boku, ale zachowujemy ogólną zależność H, hb, k):'
items:
  - 'Wysokość ostrosłupa H (pionowo z wierzchołka na środek podstawy)'
  - 'Wysokość ściany bocznej hb (z wierzchołka na środek krawędzi podstawy)'
  - 'Krawędź boczna k (z wierzchołka do narożnika podstawy)'
```

```reveal
title: Zadanie 1 – detektyw błędnych pomiarów
prompt: 'Na lekcji techniki zmierzono tekturowy model ostrosłupa prawidłowego czworokątnego i zapisano wyniki w zeszycie: krawędź podstawy $a = 10\ \text{cm}$, wysokość ostrosłupa $H = 12\ \text{cm}$, wysokość ściany bocznej $h_b = 10\ \text{cm}$, krawędź boczna $k = 13\ \text{cm}$. Bez rysowania bryły wskaż, który z pomiarów na pewno zawiera błąd, i wyjaśnij dlaczego.'
hint: 'Sprawdź złotą nierówność $H < h_b < k$!'
answer: |
  Zapisane liczby dają $H = 12\ \text{cm}$ oraz $h_b = 10\ \text{cm}$, czyli $H > h_b$ – a to **niemożliwe**!

  W każdym ostrosłupie prawidłowym wysokość ściany bocznej $h_b$ jest przeciwprostokątną trójkąta prostokątnego utworzonego przez $H$ i połowę boku podstawy ($\frac{a}{2} = 5\ \text{cm}$), więc zawsze musi spełniać **$h_b > H$**. Prawdopodobnie pomylono oznaczenia $H$ i $h_b$ albo źle zmierzono wysokość ściany (dla $a = 10\ \text{cm}$ i $H = 12\ \text{cm}$ prawdziwa wysokość ściany bocznej wynosi $\sqrt{12^2 + 5^2} = 13\ \text{cm}$!).
```

```reveal
title: Zadanie 2 – krawędzie i wysokość ściany w czworościanie foremnym
prompt: 'Krawędź czworościanu foremnego ma długość $a = 6\ \text{cm}$. Oblicz: (a) sumę długości wszystkich krawędzi tej bryły, (b) wysokość ściany bocznej $h_b$.'
hint: 'Ile krawędzi ma ostrosłup trójkątny? Jaką figurą jest każda ściana czworościanu foremnego?'
answer: |
  - **(a)** Czworościan foremny ma $3$ krawędzie podstawy i $3$ krawędzie boczne, czyli razem **$6$ jednakowych krawędzi**. Ich suma wynosi $6 \cdot 6\ \text{cm} = \mathbf{36\ \text{cm}}$.
  - **(b)** Każda ściana boczna czworościanu foremnego to trójkąt równoboczny o boku $a = 6\ \text{cm}$, więc wysokość ściany bocznej to po prostu wysokość tego trójkąta równobocznego: $h_b = \frac{a\sqrt{3}}{2} = \frac{6\sqrt{3}}{2} = \mathbf{3\sqrt{3}\ \text{cm}}$.
```

## Sprawdź się

```quiz
title: 'Quiz: ostrosłupy prawidłowe i ich wysokości'
questions:
  - question: 'Która bryła NIE jest ostrosłupem prawidłowym?'
    options:
      - text: 'Ostrosłup, którego podstawą jest prostokąt o bokach 4 cm i 8 cm'
        correct: true
      - text: 'Czworościan foremny o krawędzi 5 cm'
        feedback: 'Czworościan foremny jest szczególnym ostrosłupem prawidłowym trójkątnym.'
      - text: 'Ostrosłup o podstawie kwadratu, którego wysokość spada na punkt przecięcia przekątnych podstawy'
        feedback: 'Kwadrat jest wielokątem foremnym, a wysokość spada na środek – to ostrosłup prawidłowy czworokątny!'
      - text: 'Ostrosłup o podstawie sześciokąta foremnego, którego wszystkie krawędzie boczne są równe'
        feedback: 'Równe krawędzie boczne oznaczają, że czubek leży dokładnie nad środkiem sześciokąta – to ostrosłup prawidłowy sześciokątny.'
    explanation: 'Prostokąt o bokach 4 cm i 8 cm nie jest wielokątem foremnym (ma nierówne boki), więc ostrosłup nie jest prawidłowy.'
  - question: 'Ile krawędzi, ścian i wierzchołków ma ostrosłup prawidłowy sześciokątny?'
    options:
      - text: '12 krawędzi, 7 ścian, 7 wierzchołków'
        correct: true
      - text: '18 krawędzi, 8 ścian, 12 wierzchołków'
        feedback: 'To liczby dla graniastosłupa sześciokątnego, a nie ostrosłupa!'
      - text: '12 krawędzi, 6 ścian, 7 wierzchołków'
        feedback: '6 to tylko liczba ścian bocznych – trzeba doliczyć 1 podstawę, czyli razem 7 ścian.'
      - text: '6 krawędzi, 7 ścian, 6 wierzchołków'
        feedback: '6 krawędzi ma sama podstawa; dochodzi jeszcze 6 krawędzi bocznych (razem 12) i czubek (razem 7 wierzchołków).'
    explanation: 'Dla podstawy o $n = 6$ bokach ostrosłup ma $2n = 12$ krawędzi, $n + 1 = 7$ ścian oraz $n + 1 = 7$ wierzchołków.'
  - question: 'Która relacja między wysokością bryły H, wysokością ściany bocznej hb i krawędzią boczną k jest ZAWSZE prawdziwa w ostrosłupie prawidłowym?'
    options:
      - text: '$H < h_b < k$'
        correct: true
      - text: '$h_b < H < k$'
        feedback: 'Wysokość bryły H spada najkrótszą, pionową drogą – jest zawsze krótsza od ukośnej wysokości ściany bocznej hb!'
      - text: '$H < k < h_b$'
        feedback: 'Na trójkątnej ścianie bocznej krawędź boczna k jest przeciwprostokątną, a hb przyprostokątną, więc k > hb.'
      - text: '$H = h_b$'
        feedback: 'Odcinki H i hb nigdy nie są równe w ostrosłupie prawidłowym, bo hb biegnie ukośnie z wierzchołka na brzeg podstawy.'
    explanation: 'Wysokość bryły $H$ jest krótsza od wysokości ściany bocznej $h_b$, a ta z kolei jest krótsza od krawędzi bocznej $k$: $H < h_b < k$.'
  - question: 'Prawda czy fałsz: Aby obliczyć pole powierzchni bocznej ostrosłupa prawidłowego, potrzebujemy wysokości bryły H.'
    options:
      - text: 'Fałsz – do pola ścian bocznych potrzebujemy wysokości ściany bocznej hb'
        correct: true
      - text: 'Prawda – wysokość H występuje we wzorze na pole każdego trójkąta bocznego'
        feedback: 'Wysokość H leży wewnątrz bryły, a nie na ścianie bocznej! Na ścianie bocznej wysokością trójkąta jest hb.'
    explanation: 'Każda ściana boczna jest trójkątem o podstawie $a$ i wysokości $h_b$, więc jej pole wynosi $\frac{a \cdot h_b}{2}$. Wysokość $H$ służy do obliczania objętości.'
  - question: 'Gdzie spada wysokość ostrosłupa prawidłowego czworokątnego?'
    options:
      - text: 'Na punkt przecięcia przekątnych kwadratowej podstawy'
        correct: true
      - text: 'Na środek jednej z krawędzi podstawy'
        feedback: 'Na środek krawędzi podstawy spada wysokość ŚCIANY BOCZNEJ (hb), a nie wysokość całej bryły (H).'
      - text: 'Na jeden z wierzchołków podstawy'
        feedback: 'Taki ostrosłup nie byłby prawidłowy – jedna z krawędzi bocznych stałaby pionowo i byłaby krótsza od pozostałych.'
      - text: 'Poza podstawę ostrosłupa'
        feedback: 'W ostrosłupie prawidłowym spodek wysokości zawsze leży dokładnie w środku podstawy.'
    explanation: 'Środkiem kwadratu jest punkt przecięcia jego przekątnych – dokładnie tam spada wysokość $H$ ostrosłupa prawidłowego czworokątnego.'
```

## Podsumowanie

- **Ostrosłup prawidłowy** ma w podstawie wielokąt foremny, a jego czubek leży dokładnie nad środkiem podstawy; wszystkie ściany boczne są przystającymi trójkątami równoramiennymi.
- **Czworościan foremny** to ostrosłup prawidłowy trójkątny, którego wszystkie $4$ ściany są identycznymi trójkątami równobocznymi (ma $6$ równych krawędzi).
- **Wysokość ostrosłupa ($H$)** biegnie pionowo wewnątrz bryły na środek podstawy (służy do objętości), a **wysokość ściany bocznej ($h_b$)** biegnie ukośnie na ścianie na środek boku podstawy (służy do pola powierzchni bocznej).
- W każdym ostrosłupie prawidłowym zawsze zachodzi kontrolna nierówność **$H < h_b < k$**.
- Ostrosłup o podstawie $n$-kąta ma **$n + 1$ ścian**, **$2n$ krawędzi** i **$n + 1$ wierzchołków**.
