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

```scene
model: matematyka/graniastoslup-czy-ostroslup
title: Trzy ostrosłupy prawidłowe – policz ściany, krawędzie i wierzchołki
caption: 'Podstawa jest błękitna, ściany boczne fioletowe, krawędzie boczne limonkowe. Proporcje modelu są umowne (w czworościanie foremnym wszystkie krawędzie byłyby równe).'
height: 460
params: { rodzaj: ostroslup }
controls:
  - { id: n, label: Boki podstawy, type: slider, min: 3, max: 8, step: 1, value: 4 }
  - { id: rozloz, label: Rozłóż siatkę, type: slider, min: 0, max: 100, step: 5, value: 0, unit: '%' }
steps:
  - title: Ostrosłup prawidłowy czworokątny
    text: 'W podstawie leży **kwadrat** – wielokąt foremny. Wierzchołek stoi dokładnie nad środkiem podstawy, więc wszystkie krawędzie boczne są równe.'
    state: { n: 4, rozloz: 0, licz: brak }
  - title: Ściany
    text: 'Jedna podstawa i tyle trójkątnych ścian bocznych, ile boków ma podstawa: $1 + 4 = 5$, czyli $n + 1$.'
    state: { n: 4, rozloz: 0, licz: sciany }
  - title: Krawędzie
    text: 'Cztery krawędzie podstawy i cztery krawędzie boczne: $4 + 4 = 8$, czyli $2n$.'
    state: { n: 4, rozloz: 0, licz: krawedzie }
  - title: Wierzchołki
    text: 'Cztery narożniki podstawy i jeden wierzchołek na górze: $4 + 1 = 5$, czyli $n + 1$.'
    state: { n: 4, rozloz: 0, licz: wierzcholki }
  - title: Ostrosłup prawidłowy trójkątny
    text: 'Teraz w podstawie leży **trójkąt równoboczny**. Gdy dodatkowo wszystkie krawędzie są równe, bryła nazywa się **czworościan foremny**.'
    state: { n: 3, rozloz: 0, licz: brak }
  - title: Twoja kolej – sześciokątny
    text: 'Liczniki są schowane. Policz ze wzorów $n + 1$, $2n$ i $n + 1$, ile ścian, krawędzi i wierzchołków ma ten ostrosłup – i sprawdź w tabeli poniżej.'
    state: { n: 6, rozloz: 0, licz: brak, liczniki: false }
parts:
  - id: podstawy
    name: Podstawa
    text: 'Wielokąt foremny: trójkąt równoboczny, kwadrat, sześciokąt foremny… Ostrosłup ma tylko jedną podstawę.'
  - id: sciany-boczne
    name: Ściany boczne
    text: 'Przystające trójkąty równoramienne. Jest ich $n$ – tyle, ile boków ma podstawa.'
  - id: krawedzie
    name: Krawędzie
    text: 'Jasne to krawędzie podstawy, limonkowe – krawędzie boczne. Razem $2n$.'
  - id: wierzcholki
    name: Wierzchołki
    text: '$n$ narożników podstawy i jeden wierzchołek ostrosłupa – razem $n + 1$.'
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

```scene
model: matematyka/przekroje-graniastoslupa-i-ostroslupa
title: 'Maszt, zamek i szew: H, hb i k w jednym ostrosłupie'
caption: 'Przeciągnij bryłę w bok albo użyj suwaka, żeby ją obrócić. Przykład: krawędź podstawy $a = 6\ \text{cm}$, wysokość $H = 4\ \text{cm}$. Rysunek dopasowuje się do okna, liczby są policzone z wymiarów.'
height: 460
params: { jedn: cm, licz: odcinki, nierownosc: true, pokaz: 'H,hb,k,r' }
controls:
  - id: n
    label: Podstawa
    type: choice
    value: '4'
    options:
      - { value: '3', label: trójkąt }
      - { value: '4', label: kwadrat }
      - { value: '6', label: sześciokąt }
  - { id: a, label: Krawędź podstawy a, type: slider, min: 4, max: 12, step: 1, value: 6, unit: cm }
  - { id: H, label: Wysokość H, type: slider, min: 2, max: 10, step: 1, value: 4, unit: cm }
  - { id: obrot, label: Obrót bryły, type: slider, min: -180, max: 180, step: 5, value: 30, unit: '°' }
steps:
  - title: Maszt – wysokość ostrosłupa H
    text: 'Limonkowy odcinek $SO$ biegnie **przez wnętrze** bryły, pionowo, i spada na środek podstawy $O$. To najkrótsza droga z wierzchołka na podstawę.'
    state: { n: '4', a: 6, H: 4, obrot: 30, pokaz: 'H', licz: brak, trojkat: 0 }
  - title: Zamek – wysokość ściany bocznej
    text: 'Fioletowy odcinek $SM$ leży **na ścianie bocznej** i spada na środek $M$ krawędzi podstawy. Obróć bryłę: $h_b$ nigdy nie wchodzi do środka.'
    state: { n: '4', a: 6, H: 4, obrot: 30, pokaz: 'H,hb', licz: brak, trojkat: 0 }
  - title: Szew – krawędź boczna k
    text: 'Biały, pogrubiony odcinek $SA$ łączy wierzchołek z **narożnikiem** podstawy. Trzy różne odcinki wychodzą z tego samego punktu $S$.'
    state: { n: '4', a: 6, H: 4, obrot: 30, pokaz: 'H,hb,k', licz: brak, trojkat: 0 }
  - title: 'Dlaczego hb > H?'
    text: 'W trójkącie $SOM$ kąt prosty jest przy $O$. $H$ to przyprostokątna, a $h_b$ – **przeciwprostokątna**, czyli najdłuższy bok. Tutaj $h_b^2 = 4^2 + 3^2$.'
    state: { n: '4', a: 6, H: 4, obrot: 60, pokaz: 'H,hb', licz: brak, trojkat: 1 }
  - title: 'Dlaczego k > hb?'
    text: 'Na ścianie bocznej leży trójkąt $SMA$ z kątem prostym przy $M$ (po drugiej stronie jest taki sam trójkąt $SMB$). Teraz $h_b$ jest przyprostokątną, a $k$ – przeciwprostokątną.'
    state: { n: '4', a: 6, H: 4, obrot: 10, pokaz: 'hb,k', licz: brak, trojkat: 3 }
  - title: Złota nierówność
    text: 'Razem: $H < h_b < k$. Zmieniaj suwakami $a$ i $H$ oraz kształt podstawy – nierówność nie pęka nigdy.'
    state: { n: '4', a: 6, H: 4, obrot: 30, pokaz: 'H,hb,k,r', licz: odcinki, nierownosc: true, trojkat: 0 }
parts:
  - id: wysokosc
    name: Wysokość ostrosłupa H
    text: 'Odcinek $SO$ – biegnie **wewnątrz** bryły, prostopadle do podstawy, i spada na jej środek $O$. To z nią liczymy objętość.'
  - id: wysokosc-sciany
    name: Wysokość ściany bocznej
    text: 'Odcinek $SM$ – leży **na ścianie bocznej** i spada pod kątem prostym na środek $M$ krawędzi podstawy. To z nią liczymy pole boczne.'
  - id: krawedz-boczna
    name: Krawędź boczna k
    text: 'Odcinek $SA$ – łączy wierzchołek ostrosłupa z narożnikiem podstawy. Najdłuższy z trzech odcinków wychodzących z $S$.'
  - id: polowa-boku
    name: Odcinek OM
    text: 'Ze środka podstawy do środka boku. W kwadracie to **połowa boku** $\frac{a}{2}$ (promień okręgu wpisanego w podstawę).'
  - id: podstawa
    name: Podstawa
    text: 'Wielokąt foremny. Ostrosłup ma tylko **jedną** podstawę – jej pole to $P_p$.'
  - id: sciany-boczne
    name: Ściany boczne
    text: 'Przystające trójkąty równoramienne o podstawie $a$ i wysokości $h_b$. Jest ich tyle, ile boków ma podstawa.'
  - id: obliczenia
    name: Rachunek
    text: 'Liczby policzone z wymiarów tej bryły. Długości z pierwiastkiem są zapisane dokładnie i w przybliżeniu.'
```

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
steps:
  - label: 'Krok 1 – Sprawdzenie złotej nierówności $H < h_b < k$'
    text: 'Porównujemy zapisane w zeszycie wartości wysokości bryły ($H = 12\ \text{cm}$) i wysokości ściany bocznej ($h_b = 10\ \text{cm}$).'
    eq: 'H = 12\ \text{cm} > 10\ \text{cm} = h_b'
    note: 'To **niemożliwe** – w każdym ostrosłupie prawidłowym zawsze musi zachodzić $H < h_b$.'
    op: 'Obliczamy, ile naprawdę powinna wynosić $h_b$ dla $a = 10\ \text{cm}$ i $H = 12\ \text{cm}$'
    why: 'Wysokość ściany bocznej $h_b$ jest przeciwprostokątną trójkąta prostokątnego utworzonego przez $H$ oraz połowę boku podstawy $\frac{a}{2}$.'
  - label: 'Krok 2 – Połowa krawędzi podstawy'
    eq: '\frac{a}{2} = \frac{10\ \text{cm}}{2} = 5\ \text{cm}'
    op: 'Zapisujemy twierdzenie Pitagorasa dla trójkąta z odcinkami $H$, $\frac{a}{2}$ i $h_b$'
    why: 'Odcinki $H = 12\ \text{cm}$ i $\frac{a}{2} = 5\ \text{cm}$ są przyprostokątnymi, a $h_b$ jest przeciwprostokątną.'
  - label: 'Krok 3 – Wyznaczenie prawdziwej wysokości ściany bocznej'
    eq: 'h_b^2 = 12^2 + 5^2'
    op: 'Podnosimy obie przyprostokątne do kwadratu'
    why: 'Najpierw obliczamy $12^2 = 144$ i $5^2 = 25$, zanim je dodamy.'
  - eq: 'h_b^2 = 144 + 25'
    op: 'Dodajemy otrzymane kwadraty'
    why: 'Szukamy przeciwprostokątnej, więc sumujemy pola kwadratów na przyprostokątnych.'
  - eq: 'h_b^2 = 169'
    op: 'Wyciągamy pierwiastek kwadratowy'
    why: 'Długość odcinka jest dodatnia, a $13 \cdot 13 = 169$.'
  - eq: 'h_b = \sqrt{169} = 13\ \text{cm}'
result: 'Błąd dotyczy zapisu **$h_b = 10\ \text{cm}$** (prawdopodobnie pomylono oznaczenia $H$ i $h_b$ albo źle zmierzono ścianę). Dla $a = 10\ \text{cm}$ i $H = 12\ \text{cm}$ wysokość ściany bocznej wynosiłaby **$13\ \text{cm}$**, a krawędź boczna $k$ musiałaby być jeszcze dłuższa od $13\ \text{cm}$.'
```

```reveal
title: Zadanie 2 – krawędzie i wysokość ściany w czworościanie foremnym
prompt: 'Krawędź czworościanu foremnego ma długość $a = 6\ \text{cm}$. Oblicz: (a) sumę długości wszystkich krawędzi tej bryły, (b) wysokość ściany bocznej $h_b$.'
hint: 'Ile krawędzi ma ostrosłup trójkątny? Jaką figurą jest każda ściana czworościanu foremnego?'
steps:
  - label: 'Podpunkt (a) – Suma długości wszystkich krawędzi'
    text: 'Czworościan foremny ma $3$ krawędzie podstawy i $3$ krawędzie boczne – razem **$6$ jednakowych krawędzi** o długości $a = 6\ \text{cm}$.'
    eq: 'S = 6 \cdot 6\ \text{cm}'
    op: 'Wykonujemy mnożenie'
    why: 'Wszystkie $6$ krawędzi czworościanu foremnego ma dokładnie tę samą długość.'
  - eq: 'S = 36\ \text{cm}'
  - label: 'Podpunkt (b) – Wzór na wysokość ściany bocznej $h_b$'
    text: 'Każda ściana czworościanu foremnego to trójkąt równoboczny o boku $a = 6\ \text{cm}$, więc $h_b$ jest po prostu wysokością tego trójkąta.'
    eq: 'h_b = \frac{a\sqrt{3}}{2}'
    op: 'Podstawiamy $a = 6\ \text{cm}$ do wzoru'
    why: 'Wstawiamy znaną długość krawędzi, aby obliczyć wysokość ściany.'
  - eq: 'h_b = \frac{6\sqrt{3}}{2}'
    op: 'Skracamy ułamek przez $2$'
    why: 'Dzielimy $6$ przez $2$, aby uzyskać najprostszą postać wyniku.'
  - eq: 'h_b = 3\sqrt{3}\ \text{cm}'
result: '**(a)** Suma długości wszystkich krawędzi wynosi **$36\ \text{cm}$**. **(b)** Wysokość ściany bocznej wynosi **$3\sqrt{3}\ \text{cm}$**.'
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
