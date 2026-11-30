---
title: "Pole powierzchni ostrosłupów prawidłowych"
requirements: ["kl7-8.3.14", "kl7-8.3.13"]
minutes: 45
status: szkic
goals:
  - 'zrozumiesz i zastosujesz wzór P_c = P_p + P_b na podstawie siatki ostrosłupa,'
  - 'obliczysz pole powierzchni ostrosłupa prawidłowego czworokątnego i trójkątnego po wcześniejszym wyznaczeniu hb z twierdzenia Pitagorasa,'
  - 'wyprowadzisz i zastosujesz szybki wzór na pole powierzchni czworościanu foremnego oraz rozwiążesz zadania praktyczne (np. pole dachu).'
keywords: [pole powierzchni ostrosłupa, pole boczne ostrosłupa, siatka ostrosłupa, wysokość ściany bocznej, czworościan foremny, pole dachu]
---

## Otwarty kwiat – siatka ostrosłupa

Wyobraź sobie, że musisz pokryć blachodachówką czterospadowy dach zabytkowej wieży albo wyciąć z brystolu ozdobną piramidkę na prezent. Ile materiału potrzeba? Podobnie jak w graniastosłupach, rozcinamy ostrosłup wzdłuż krawędzi bocznych i rozkładamy ściany płasko na stole.

```scene
model: matematyka/przekroje-graniastoslupa-i-ostroslupa
title: Rozetnij i rozłóż – siatka ostrosłupa
caption: 'Suwak rozkłada ściany boczne na płasko, a widok przechodzi do widoku z góry. Podstawa jest błękitna, ściany boczne fioletowe.'
height: 460
params: { a: 6, H: 5, pokaz: '', litery: false }
controls:
  - { id: rozloz, label: Rozłóż siatkę, type: slider, min: 0, max: 100, step: 5, value: 0, unit: '%' }
  - id: n
    label: Podstawa
    type: choice
    value: '4'
    options:
      - { value: '3', label: trójkąt }
      - { value: '4', label: kwadrat }
      - { value: '6', label: sześciokąt }
  - { id: obrot, label: Obrót bryły, type: slider, min: -180, max: 180, step: 5, value: 30, unit: '°' }
steps:
  - title: Ostrosłup przed rozcięciem
    text: 'Ostrosłup prawidłowy czworokątny. Rozetniemy go wzdłuż **krawędzi bocznych** – tych, które schodzą się w wierzchołku.'
    state: { n: '4', rozloz: 0, obrot: 30, pokaz: '' }
  - title: Ściany się odchylają
    text: 'Każda ściana boczna obraca się wokół swojej krawędzi podstawy – jak płatek kwiatu.'
    state: { n: '4', rozloz: 55, obrot: 30, pokaz: '' }
  - title: Otwarty kwiat
    text: 'Na płasko: **jedna** podstawa w środku i przy każdym jej boku jeden trójkąt równoramienny.'
    state: { n: '4', rozloz: 100, obrot: 0, pokaz: '' }
  - title: Która wysokość leży na siatce?
    text: 'Wysokością trójkąta jest fioletowe $h_b$ – wysokość **ściany bocznej**. Wysokości bryły $H$ na siatce w ogóle nie ma, bo biegła wewnątrz.'
    state: { n: '4', rozloz: 100, obrot: 0, pokaz: 'hb' }
  - title: Inna podstawa, ten sam pomysł
    text: 'Trójkąt w podstawie daje 3 płatki, sześciokąt – 6. Zawsze $n$ jednakowych trójkątów o podstawie $a$ i wysokości $h_b$.'
    state: { n: '6', rozloz: 100, obrot: 0, pokaz: 'hb' }
parts:
  - id: podstawa
    name: Podstawa
    text: 'Wielokąt foremny. Ostrosłup ma tylko **jedną** podstawę – jej pole to $P_p$.'
  - id: sciany-boczne
    name: Ściany boczne
    text: 'Przystające trójkąty równoramienne o podstawie $a$ i wysokości $h_b$. Jest ich tyle, ile boków ma podstawa.'
  - id: wysokosc-sciany
    name: Wysokość ściany bocznej
    text: 'Odcinek $SM$ – leży **na ścianie bocznej** i spada pod kątem prostym na środek $M$ krawędzi podstawy. To z nią liczymy pole boczne.'
```

Co powstaje? **Gwiazda przypominająca otwarty kwiat!** W samym środku leży **jedna** podstawa (wielokąt foremny), a do każdego jej boku przyklejony jest jeden **trójkąt równoramienny** – ściana boczna o podstawie $a$ i wysokości $h_b$.

```text
                    /\
                   /  \
                  / hb \
                 /  |   \
            /\  +--------+  /\
           /  \/|        |\/  \
          /   / |   Pp   | \   \
          \   \ |  a x a | /   /
           \  /\|        |/\  /
            \/  +--------+  \/
                 \  |   /
                  \ hb /
                   \  /
                    \/
```

## Uniwersalny wzór na pole powierzchni ostrosłupa

Ponieważ ostrosłup ma **tylko jedną podstawę** (w przeciwieństwie do graniastosłupa, który ma dwie!), a wszystkie $n$ ścian bocznych ostrosłupa prawidłowego to przystające trójkąty o podstawie $a$ i wysokości $h_b$, dostajemy przejrzysty wzór:

```callout
kind: definicja
title: Pole powierzchni ostrosłupa prawidłowego
text: 'Pole powierzchni całkowitej ostrosłupa prawidłowego to suma pola jego **jednej podstawy** i pola powierzchni bocznej: **$P_c = P_p + P_b$**, gdzie **$P_b = n \cdot \frac{a \cdot h_b}{2}$** ($n$ to liczba boków podstawy, $a$ to krawędź podstawy, a $h_b$ to wysokość ściany bocznej).'
```

```callout
kind: uwaga
title: Najczęstsza pułapka! Nigdy nie wstawiaj H ani k do wzoru na Pb!
text: 'Do obliczenia pola trójkątnej ściany bocznej potrzebna jest wyłącznie **wysokość ściany bocznej $h_b$**! Jeśli zadanie podaje wysokość bryły $H$ albo krawędź boczną $k$, musisz **najpierw wyznaczyć $h_b$ z twierdzenia Pitagorasa** (z Trójkąta 1 lub Trójkąta 3), a dopiero potem policzyć pole ścian bocznych!'
```

Zobacz porównanie wzorów dla najczęściej spotykanych ostrosłupów prawidłowych o krawędzi podstawy $a$:

| ostrosłup prawidłowy | pole podstawy $P_p$ | pole boczne $P_b$ | uwaga szczególna |
|---|---|---|---|
| trójkątny ($n = 3$) | $\dfrac{a^2\sqrt{3}}{4}$ | $3 \cdot \dfrac{a \cdot h_b}{2}$ | $h_b$ liczymy na ścianie: $\sqrt{k^2 - (\frac{a}{2})^2}$ |
| czworościan foremny | $\dfrac{a^2\sqrt{3}}{4}$ | $3 \cdot \dfrac{a^2\sqrt{3}}{4}$ | wszystkie $4$ ściany identyczne → **$P_c = a^2\sqrt{3}$**! |
| czworokątny ($n = 4$) | $a^2$ | $4 \cdot \dfrac{a \cdot h_b}{2} = 2a h_b$ | $h_b = \sqrt{H^2 + (\frac{a}{2})^2} = \sqrt{k^2 - (\frac{a}{2})^2}$ |
| sześciokątny ($n = 6$) | $6 \cdot \dfrac{a^2\sqrt{3}}{4} = \dfrac{3a^2\sqrt{3}}{2}$ | $6 \cdot \dfrac{a \cdot h_b}{2} = 3a h_b$ | $6$ identycznych trójkątów bocznych |

## Cztery wzorcowe przykłady krok po kroku

```scene
model: matematyka/przekroje-graniastoslupa-i-ostroslupa
title: 'Od H do hb, od hb do pola'
caption: 'Liczby z Przykładu 1: $a = 12\ \text{cm}$, $H = 8\ \text{cm}$. Obróć bryłę (przeciągnij ją albo użyj suwaka) i rozłóż ją na siatkę.'
height: 480
params: { a: 12, H: 8, jedn: cm, pokaz: 'H,hb', licz: pole }
controls:
  - { id: rozloz, label: Rozłóż siatkę, type: slider, min: 0, max: 100, step: 5, value: 0, unit: '%' }
  - { id: obrot, label: Obrót bryły, type: slider, min: -180, max: 180, step: 5, value: 30, unit: '°' }
steps:
  - title: Do pola potrzebne jest hb
    text: 'Znamy $H$, ale ściana boczna ma wysokość $h_b$. Trójkąt 1: przyprostokątne $H = 8$ i $\frac{a}{2} = 6$.'
    state: { rozloz: 0, obrot: 60, trojkat: 1, pokaz: 'H,hb' }
  - title: Rozkładamy siatkę
    text: 'Jeden kwadrat i cztery trójkąty o podstawie $12$ i wysokości $h_b = 10$.'
    state: { rozloz: 100, obrot: 0, trojkat: 0, pokaz: 'hb', licz: brak }
  - title: Pole podstawy
    text: 'Błękitny kwadrat o boku $a$.'
    state: { rozloz: 100, obrot: 0, trojkat: 0, pokaz: 'hb', licz: pole, etap: 1 }
  - title: Pole boczne
    text: 'Cztery fioletowe trójkąty, każdy o polu $\frac{12 \cdot 10}{2} = 60$.'
    state: { rozloz: 100, obrot: 0, trojkat: 0, pokaz: 'hb', licz: pole, etap: 2 }
  - title: Pole całkowite
    text: 'Dodajemy **jedną** podstawę i cztery ściany boczne.'
    state: { rozloz: 100, obrot: 0, trojkat: 0, pokaz: 'hb', licz: pole, etap: 3 }
  - title: Złóż z powrotem
    text: 'Siatka zamyka się w ostrosłup. Pole powierzchni się nie zmienia – to ta sama kartka.'
    state: { rozloz: 0, obrot: 30, trojkat: 0, pokaz: 'H,hb', licz: pole, etap: 3 }
parts:
  - id: podstawa
    name: Podstawa
    text: 'Wielokąt foremny. Ostrosłup ma tylko **jedną** podstawę – jej pole to $P_p$.'
  - id: sciany-boczne
    name: Ściany boczne
    text: 'Przystające trójkąty równoramienne o podstawie $a$ i wysokości $h_b$. Jest ich tyle, ile boków ma podstawa.'
  - id: wysokosc-sciany
    name: Wysokość ściany bocznej
    text: 'Odcinek $SM$ – leży **na ścianie bocznej** i spada pod kątem prostym na środek $M$ krawędzi podstawy. To z nią liczymy pole boczne.'
  - id: wysokosc
    name: Wysokość ostrosłupa H
    text: 'Odcinek $SO$ – biegnie **wewnątrz** bryły, prostopadle do podstawy, i spada na jej środek $O$. To z nią liczymy objętość.'
  - id: obliczenia
    name: Rachunek
    text: 'Liczby policzone z wymiarów tej bryły. Długości z pierwiastkiem są zapisane dokładnie i w przybliżeniu.'
```

```derivation
title: 'Przykład 1 – ostrosłup prawidłowy czworokątny (dane a i H)'
intro: 'Obliczamy pole powierzchni całkowitej ostrosłupa prawidłowego czworokątnego o krawędzi podstawy $a = 12\ \text{cm}$ i wysokości bryły $H = 8\ \text{cm}$.'
steps:
  - label: 'Krok 1 – Wysokość ściany bocznej $h_b$ (z Trójkąta 1)'
    text: 'Połowa krawędzi podstawy to $\frac{a}{2} = 6\ \text{cm}$, a wysokość bryły to $H = 8\ \text{cm}$. Z twierdzenia Pitagorasa:'
    eq: 'h_b^2 = 8^2 + 6^2'
    op: 'Obliczamy kwadraty przyprostokątnych i dodajemy'
    why: 'W Trójkącie 1 wysokość ściany bocznej $h_b$ jest przeciwprostokątną, więc dodajemy $64 + 36$.'
  - eq: 'h_b^2 = 64 + 36 = 100'
    op: 'Wyciągamy pierwiastek kwadratowy'
    why: 'Ponieważ $10^2 = 100$, wysokość każdej trójkątnej ściany bocznej wynosi $10\ \text{cm}$.'
  - eq: 'h_b = 10\ \text{cm}'
    op: 'Liczymy pole kwadratowej podstawy ($P_p$) i pole czterech trójkątów bocznych ($P_b$)'
    why: 'Mamy już wszystkie wymiary potrzebne do pola podstawy i pola bocznego.'
  - label: 'Krok 2 – Pole podstawy i pole powierzchni bocznej'
    eq: '\begin{aligned} P_p &= 12^2 = 144\ \text{cm}^2 \\ P_b &= 4 \cdot \frac{12 \cdot 10}{2} = 240\ \text{cm}^2 \end{aligned}'
    op: 'Dodajemy pole jednej podstawy i pole boczne'
    why: 'Ostrosłup ma tylko jedną podstawę: $P_c = P_p + P_b$.'
  - label: 'Krok 3 – Pole powierzchni całkowitej'
    eq: 'P_c = 144 + 240 = 384\ \text{cm}^2'
result: 'Pole powierzchni całkowitej tego ostrosłupa wynosi **$384\ \text{cm}^2$**.'
```

```derivation
title: 'Przykład 2 – ostrosłup prawidłowy czworokątny (dane a i k)'
intro: 'Obliczamy pole powierzchni całkowitej ostrosłupa prawidłowego czworokątnego o krawędzi podstawy $a = 10\ \text{cm}$ i krawędzi bocznej $k = 13\ \text{cm}$.'
steps:
  - label: 'Krok 1 – Wysokość ściany bocznej $h_b$ (Trójkąt 3 – na ścianie bocznej)'
    text: 'Połowa krawędzi podstawy wynosi $\frac{a}{2} = 5\ \text{cm}$, a krawędź boczna $k = 13\ \text{cm}$ jest przeciwprostokątną.'
    eq: 'h_b^2 = 13^2 - 5^2'
    op: 'Obliczamy oba kwadraty i odejmujemy'
    why: 'Szukamy przyprostokątnej $h_b$, więc od kwadratu krawędzi bocznej ($169$) odejmujemy kwadrat połowy boku ($25$).'
  - eq: 'h_b^2 = 169 - 25 = 144'
    op: 'Wyciągamy pierwiastek kwadratowy'
    why: 'Ponieważ $12^2 = 144$, wysokość ściany bocznej wynosi $12\ \text{cm}$.'
  - eq: 'h_b = 12\ \text{cm}'
    op: 'Obliczamy pole podstawy i pole czterech ścian bocznych'
    why: 'Podstawa jest kwadratem o boku $10\ \text{cm}$, a każda ściana boczna trójkątem o podstawie $10\ \text{cm}$ i wysokości $12\ \text{cm}$.'
  - label: 'Krok 2 – Pole podstawy i pole boczne'
    eq: '\begin{aligned} P_p &= 10^2 = 100\ \text{cm}^2 \\ P_b &= 4 \cdot \frac{10 \cdot 12}{2} = 240\ \text{cm}^2 \end{aligned}'
    op: 'Sumujemy pole podstawy i pole boczne'
    why: 'Otrzymujemy pole powierzchni całkowitej bryły.'
  - label: 'Krok 3 – Pole całkowite'
    eq: 'P_c = 100 + 240 = 340\ \text{cm}^2'
result: 'Pole powierzchni całkowitej ostrosłupa wynosi **$340\ \text{cm}^2$**.'
```

```derivation
title: 'Przykład 3 – ostrosłup prawidłowy trójkątny'
intro: 'Obliczamy pole powierzchni całkowitej ostrosłupa prawidłowego trójkątnego o krawędzi podstawy $a = 6\ \text{cm}$ i krawędzi bocznej $k = 5\ \text{cm}$.'
steps:
  - label: 'Krok 1 – Pole podstawy (trójkąt równoboczny o boku $6\ \text{cm}$)'
    eq: 'P_p = \frac{6^2\sqrt{3}}{4}'
    op: 'Obliczamy $6^2 = 36$ i dzielimy przez $4$'
    why: 'Upraszczamy ułamek, aby uzyskać najprostszą postać pola podstawy.'
  - eq: 'P_p = \frac{36\sqrt{3}}{4} = 9\sqrt{3}\ \text{cm}^2'
    op: 'Wyznaczamy wysokość ściany bocznej $h_b$ z twierdzenia Pitagorasa'
    why: 'Ściana boczna to trójkąt równoramienny o podstawie $6\ \text{cm}$ i ramionach $5\ \text{cm}$ – jej wysokość dzieli podstawę na połowy po $3\ \text{cm}$.'
  - label: 'Krok 2 – Wysokość ściany bocznej $h_b$'
    eq: 'h_b^2 = 5^2 - 3^2'
    op: 'Obliczamy kwadraty i odejmujemy'
    why: 'Odejmujemy $25 - 9 = 16$.'
  - eq: 'h_b^2 = 25 - 9 = 16'
    op: 'Wyciągamy pierwiastek kwadratowy'
    why: 'Wysokość ściany bocznej jest dodatnia, więc $h_b = 4\ \text{cm}$.'
  - eq: 'h_b = 4\ \text{cm}'
    op: 'Obliczamy pole trzech trójkątów bocznych'
    why: 'Podstawa jest trójkątem, więc ostrosłup ma dokładnie $3$ przystające ściany boczne.'
  - label: 'Krok 3 – Pole boczne'
    eq: 'P_b = 3 \cdot \frac{6 \cdot 4}{2}'
    op: 'Obliczamy pole jednej ściany ($\frac{24}{2} = 12$) i mnożymy przez $3$'
    why: 'Wszystkie trzy ściany boczne są przystające.'
  - eq: 'P_b = 3 \cdot 12 = 36\ \text{cm}^2'
    op: 'Dodajemy pole podstawy i pole boczne'
    why: 'Zostawiamy dokładny wynik jako sumę liczby z pierwiastkiem i liczby całkowitej.'
  - label: 'Krok 4 – Pole całkowite'
    eq: 'P_c = (9\sqrt{3} + 36)\ \text{cm}^2'
result: 'Pole powierzchni całkowitej ostrosłupa wynosi **$(9\sqrt{3} + 36)\ \text{cm}^2$**.'
```

```derivation
title: 'Przykład 4 – czworościan foremny (ekspresowy rachunek!)'
intro: 'Obliczamy pole powierzchni całkowitej czworościanu foremnego o krawędzi $a = 8\ \text{cm}$.'
steps:
  - label: 'Krok 1 – Uproszczenie wzoru dla $4$ identycznych ścian'
    text: 'Wszystkie cztery ściany czworościanu foremnego są trójkątami równobocznymi o boku $a$.'
    eq: 'P_c = 4 \cdot \frac{a^2\sqrt{3}}{4}'
    op: 'Skracamy czwórkę przed ułamkiem z czwórką w mianowniku'
    why: 'Dzięki skróceniu dostajemy krótki, bardzo wygodny wzór na pole czworościanu foremnego.'
  - eq: 'P_c = a^2\sqrt{3}'
    op: 'Podstawiamy długość krawędzi $a = 8\ \text{cm}$'
    why: 'Wystarczy podnieść $8$ do kwadratu i dopisać $\sqrt{3}$.'
  - label: 'Krok 2 – Obliczenie pola dla $a = 8\ \text{cm}$'
    eq: 'P_c = 8^2\sqrt{3} = 64\sqrt{3}\ \text{cm}^2'
    note: 'Szybkie sprawdzenie: jedna ściana ma pole $\frac{64\sqrt{3}}{4} = 16\sqrt{3}\ \text{cm}^2$, a cztery ściany dają $4 \cdot 16\sqrt{3} = 64\sqrt{3}\ \text{cm}^2$.'
result: 'Pole powierzchni całkowitej czworościanu foremnego wynosi **$64\sqrt{3}\ \text{cm}^2$**.'
```

## Przećwicz schemat i zadania

```steps
title: Cztery kroki do pewnego pola powierzchni ostrosłupa
steps:
  - icon: '1'
    title: 'Sprawdź, czy znasz wysokość ściany bocznej hb'
    text: 'Jeśli w treści jest tylko $H$ lub $k$, wyznacz najpierw $h_b$ z twierdzenia Pitagorasa (pamiętaj o połowie boku $\frac{a}{2}$!).'
  - icon: '2'
    title: 'Oblicz pole jednej podstawy (Pp)'
    text: 'Dla kwadratu $a^2$, dla trójkąta równobocznego $\frac{a^2\sqrt{3}}{4}$, dla sześciokąta foremnego $6 \cdot \frac{a^2\sqrt{3}}{4}$.'
  - icon: '3'
    title: 'Oblicz pole powierzchni bocznej (Pb)'
    text: 'Policz pole jednego trójkąta bocznego ($\frac{a \cdot h_b}{2}$) i pomnóż przez liczbę ścian bocznych $n$.'
  - icon: '4'
    title: 'Dodaj Pp + Pb (lub zostaw samo Pb, jeśli liczysz dach!)'
    text: 'Uważnie sprawdź w treści zadania, czy bryła jest pełna, czy pytają tylko o poszycie dachu albo namiotu bez podłogi.'
done: 'Gdy pilnujesz hb zamiast H, żadne zadanie na pole ostrosłupa nie ma tajemnic!'
```

```match
title: Połącz opis ostrosłupa z jego polem powierzchni
pairs:
  - { left: 'Czworościan foremny o krawędzi 4 cm (Pc)', right: '$16\sqrt{3}\ \text{cm}^2$' }
  - { left: 'Ostrosłup praw. czworokątny: a = 4 cm, hb = 5 cm (Pb)', right: '$40\ \text{cm}^2$' }
  - { left: 'Ostrosłup praw. czworokątny: a = 4 cm, hb = 5 cm (Pc)', right: '$56\ \text{cm}^2$' }
  - { left: 'Ostrosłup praw. trójkątny: a = 4 cm, hb = 5 cm (Pb)', right: '$30\ \text{cm}^2$' }
  - { left: 'Ostrosłup praw. sześciokątny: a = 4 cm, hb = 5 cm (Pb)', right: '$60\ \text{cm}^2$' }
```

```reveal
title: Zadanie 1 – blachodachówka na dach altany
prompt: 'Dach ogrodowej altany ma kształt powierzchni bocznej ostrosłupa prawidłowego czworokątnego o boku podstawy $a = 6\ \text{m}$ i wysokości dachu (bryły) $H = 4\ \text{m}$. Ile metrów kwadratowych blachodachówki potrzeba na pokrycie tego dachu (bez uwzględniania odpadów)?'
hint: 'Dach to tylko $4$ trójkątne ściany boczne (bez podłogi!). Najpierw wyznacz wysokość trójkątnej połaci dachu $h_b$ z Pitagorasa.'
steps:
  - label: 'Krok 1 – Połowa boku podstawy'
    eq: '\frac{a}{2} = \frac{6\ \text{m}}{2} = 3\ \text{m}'
    op: 'Obliczamy wysokość trójkątnej połaci dachu $h_b$ z twierdzenia Pitagorasa'
    why: 'W Trójkącie 1 przyprostokątne to wysokość dachu $H = 4\ \text{m}$ oraz połowa boku $3\ \text{m}$, a przeciwprostokątna to $h_b$.'
  - label: 'Krok 2 – Wysokość trójkątnej połaci $h_b$'
    eq: 'h_b^2 = 4^2 + 3^2'
    op: 'Obliczamy kwadraty i dodajemy ($16 + 9 = 25$)'
    why: 'Szukamy przeciwprostokątnej $h_b$.'
  - eq: 'h_b^2 = 16 + 9 = 25'
    op: 'Wyciągamy pierwiastek kwadratowy'
    why: 'Ponieważ $5^2 = 25$, każda połać ma wysokość $5\ \text{m}$.'
  - eq: 'h_b = 5\ \text{m}'
    op: 'Liczymy pole jednej trójkątnej połaci dachu'
    why: 'Podstawa trójkąta ma $6\ \text{m}$, a jego wysokość $5\ \text{m}$.'
  - label: 'Krok 3 – Pole jednej połaci i całego dachu ($4$ połacie)'
    eq: 'P_{\text{połaci}} = \frac{6 \cdot 5}{2} = 15\ \text{m}^2'
    op: 'Mnożymy przez $4$ (dach nie ma podłogi, liczymy tylko $P_b$)'
    why: 'Dach składa się z czterech identycznych trójkątnych połaci.'
  - eq: 'P_b = 4 \cdot 15 = 60\ \text{m}^2'
result: 'Na pokrycie dachu altany potrzeba **$60\ \text{m}^2$** blachodachówki.'
```

```reveal
title: Zadanie 2 – zadanie odwrotne (od pola całkowitego do wysokości bryły)
prompt: 'Pole powierzchni całkowitej ostrosłupa prawidłowego czworokątnego wynosi $96\ \text{cm}^2$, a krawędź jego podstawy ma długość $a = 6\ \text{cm}$. Oblicz wysokość ściany bocznej $h_b$ oraz wysokość ostrosłupa $H$.'
hint: 'Odejmij pole kwadratowej podstawy od pola całkowitego, podziel przez $4$, aby dostać pole jednej ściany bocznej, a na końcu użyj Trójkąta 1.'
steps:
  - label: 'Krok 1 – Pole kwadratowej podstawy i pole boczne'
    eq: '\begin{aligned} P_p &= 6^2 = 36\ \text{cm}^2 \\ P_b &= 96 - 36 = 60\ \text{cm}^2 \end{aligned}'
    op: 'Dzielimy pole boczne przez $4$'
    why: 'Ostrosłup prawidłowy czworokątny ma $4$ jednakowe ściany boczne.'
  - label: 'Krok 2 – Pole jednej ściany bocznej'
    eq: 'P_{\text{ściany}} = 60 : 4 = 15\ \text{cm}^2'
    op: 'Zapisujemy równanie ze wzoru na pole trójkąta ($\frac{a \cdot h_b}{2} = 15$)'
    why: 'Znamy podstawę trójkąta ($a = 6\ \text{cm}$) i jego pole ($15\ \text{cm}^2$), więc wyznaczymy $h_b$.'
  - label: 'Krok 3 – Wyznaczenie wysokości ściany bocznej $h_b$'
    eq: '\frac{6 \cdot h_b}{2} = 15'
    op: 'Skracamy $\frac{6}{2} = 3$'
    why: 'Otrzymujemy proste równanie $3h_b = 15$.'
  - eq: '3h_b = 15'
    op: 'Dzielimy obie strony przez $3$'
    why: 'Wyznaczamy długość $h_b$.'
  - eq: 'h_b = 5\ \text{cm}'
    op: 'Wyznaczamy wysokość bryły $H$ z Trójkąta 1 ($\frac{a}{2} = 3\ \text{cm}$, $h_b = 5\ \text{cm}$)'
    why: 'W Trójkącie 1 przeciwprostokątną jest $h_b = 5\ \text{cm}$, więc od jej kwadratu odejmujemy kwadrat połowy boku ($3\ \text{cm}$).'
  - label: 'Krok 4 – Wyznaczenie wysokości bryły $H$'
    eq: 'H^2 = 5^2 - 3^2'
    op: 'Obliczamy kwadraty i odejmujemy'
    why: 'Wyznaczamy $25 - 9 = 16$.'
  - eq: 'H^2 = 25 - 9 = 16'
    op: 'Wyciągamy pierwiastek kwadratowy'
    why: 'Ponieważ $4^2 = 16$, wysokość ostrosłupa wynosi $4\ \text{cm}$ (zgadza się: $H < h_b$).'
  - eq: 'H = 4\ \text{cm}'
result: 'Wysokość ściany bocznej wynosi **$h_b = 5\ \text{cm}$**, a wysokość całego ostrosłupa **$H = 4\ \text{cm}$**.'
```

## Sprawdź się

```quiz
title: 'Quiz: pole powierzchni ostrosłupów prawidłowych'
questions:
  - question: 'Ostrosłup prawidłowy czworokątny ma krawędź podstawy 8 cm i wysokość ściany bocznej 10 cm. Jakie jest jego pole powierzchni całkowitej?'
    options:
      - text: '$224\ \text{cm}^2$'
        correct: true
      - text: '$160\ \text{cm}^2$'
        feedback: 'To tylko pole powierzchni bocznej ($4 \cdot \frac{8 \cdot 10}{2} = 160$) – trzeba dodać pole kwadratowej podstawy!'
      - text: '$288\ \text{cm}^2$'
        feedback: 'Dodano dwie podstawy ($2 \cdot 64 + 160$), a ostrosłup ma tylko JEDNĄ podstawę!'
      - text: '$384\ \text{cm}^2$'
        feedback: 'Zapomniano o podzieleniu przez 2 we wzorze na pole trójkąta bocznego.'
    explanation: |
      Pole jednej kwadratowej podstawy:

      $$
      P_p = 8^2 = 64\ \text{cm}^2
      $$

      Pole czterech trójkątów bocznych:

      $$
      P_b = 4 \cdot \frac{8 \cdot 10}{2} = 160\ \text{cm}^2
      $$

      Razem pole całkowite wynosi:

      $$
      P_c = 64 + 160 = 224\ \text{cm}^2
      $$
  - question: 'Ile wynosi pole powierzchni całkowitej czworościanu foremnego o krawędzi 6 cm?'
    options:
      - text: '$36\sqrt{3}\ \text{cm}^2$'
        correct: true
      - text: '$9\sqrt{3}\ \text{cm}^2$'
        feedback: '$9\sqrt{3}\ \text{cm}^2$ to pole tylko JEDNEJ ściany czworościanu – trzeba pomnożyć przez 4.'
      - text: '$27\sqrt{3}\ \text{cm}^2$'
        feedback: '$27\sqrt{3}\ \text{cm}^2$ to pole boczne (3 ściany), bez podstawy.'
      - text: '$144\sqrt{3}\ \text{cm}^2$'
        feedback: 'Sprawdź wzór: jedna ściana ma $\frac{a^2\sqrt{3}}{4}$, więc 4 ściany dają po prostu $a^2\sqrt{3} = 36\sqrt{3}\ \text{cm}^2$.'
    explanation: |
      Czworościan foremny ma $4$ ściany będące trójkątami równobocznymi, więc:

      $$
      P_c = 4 \cdot \frac{a^2\sqrt{3}}{4} = a^2\sqrt{3}
      $$

      Dla $a = 6\ \text{cm}$ otrzymujemy:

      $$
      P_c = 6^2\sqrt{3} = 36\sqrt{3}\ \text{cm}^2
      $$
  - question: 'Ostrosłup prawidłowy czworokątny ma krawędź podstawy 10 cm i wysokość bryły H = 12 cm. Jakie jest jego pole powierzchni bocznej?'
    options:
      - text: '$260\ \text{cm}^2$'
        correct: true
      - text: '$240\ \text{cm}^2$'
        feedback: 'Użyto wysokości bryły H = 12 cm zamiast wysokości ściany bocznej hb! Najpierw policz $h_b = \sqrt{12^2 + 5^2} = 13\ \text{cm}$.'
      - text: '$360\ \text{cm}^2$'
        feedback: '$360\ \text{cm}^2$ to pole CAŁKOWITE ($100 + 260$), a pytanie dotyczy tylko pola bocznego.'
      - text: '$65\ \text{cm}^2$'
        feedback: '$65\ \text{cm}^2$ to pole tylko jednej z czterech ścian bocznych.'
    explanation: |
      Najpierw z Trójkąta 1 ($\frac{a}{2} = 5\ \text{cm}$, $H = 12\ \text{cm}$) wyznaczamy $h_b$:

      $$
      h_b^2 = 12^2 + 5^2
      $$

      $$
      h_b^2 = 144 + 25 = 169
      $$

      $$
      h_b = 13\ \text{cm}
      $$

      Teraz obliczamy pole powierzchni bocznej ($4$ trójkąty):

      $$
      P_b = 4 \cdot \frac{10 \cdot 13}{2} = 260\ \text{cm}^2
      $$
  - question: 'Ostrosłup prawidłowy trójkątny ma krawędź podstawy 8 cm i wysokość ściany bocznej 7 cm. Jego pole powierzchni całkowitej wynosi:'
    options:
      - text: '$(16\sqrt{3} + 84)\ \text{cm}^2$'
        correct: true
      - text: '$(32\sqrt{3} + 84)\ \text{cm}^2$'
        feedback: 'Ostrosłup ma jedną podstawę ($P_p = \frac{64\sqrt{3}}{4} = 16\sqrt{3}\ \text{cm}^2$), nie dwie!'
      - text: '$100\sqrt{3}\ \text{cm}^2$'
        feedback: 'Nie wolno łączyć $16\sqrt{3} + 84$ w jedną liczbę z pierwiastkiem!'
      - text: '$(16\sqrt{3} + 168)\ \text{cm}^2$'
        feedback: 'We wzorze na pole trójkąta bocznego dzielimy przez 2: $3 \cdot \frac{8 \cdot 7}{2} = 84\ \text{cm}^2$.'
    explanation: |
      Pole podstawy (trójkąt równoboczny o boku $8\ \text{cm}$):

      $$
      P_p = \frac{8^2\sqrt{3}}{4} = 16\sqrt{3}\ \text{cm}^2
      $$

      Pole trzech ścian bocznych:

      $$
      P_b = 3 \cdot \frac{8 \cdot 7}{2} = 84\ \text{cm}^2
      $$

      Razem pole całkowite wynosi $(16\sqrt{3} + 84)\ \text{cm}^2$.
  - question: 'Krawędź podstawy ostrosłupa prawidłowego sześciokątnego wynosi 5 cm, a wysokość ściany bocznej 8 cm. Ile wynosi pole powierzchni bocznej tej bryły?'
    options:
      - text: '$120\ \text{cm}^2$'
        correct: true
      - text: '$240\ \text{cm}^2$'
        feedback: 'Ściany boczne są trójkątami, a nie prostokątami – pamiętaj o dzieleniu przez 2!'
      - text: '$80\ \text{cm}^2$'
        feedback: 'Ostrosłup sześciokątny ma 6 ścian bocznych, a nie 4.'
      - text: '$20\ \text{cm}^2$'
        feedback: '$20\ \text{cm}^2$ to pole tylko jednej ze sześciu ścian bocznych.'
    explanation: |
      Jedna ściana boczna jest trójkątem o polu:

      $$
      P_{\text{ściany}} = \frac{5 \cdot 8}{2} = 20\ \text{cm}^2
      $$

      Sześć takich ścian daje razem:

      $$
      P_b = 6 \cdot 20 = 120\ \text{cm}^2
      $$
```

## Podsumowanie

- Pole powierzchni całkowitej ostrosłupa wynosi **$P_c = P_p + P_b$** – pamiętaj, że ostrosłup ma **tylko jedną podstawę**!
- Pole boczne ostrosłupa prawidłowego to suma pól $n$ jednakowych trójkątów równoramiennych: **$P_b = n \cdot \frac{a \cdot h_b}{2}$**.
- Zanim policzysz pole boczne, upewnij się, że masz **wysokość ściany bocznej $h_b$** – jeśli dane są $H$ lub $k$, najpierw wyznacz $h_b$ z twierdzenia Pitagorasa.
- **Czworościan foremny** ma 4 identyczne trójkąty równoboczne, więc jego pole całkowite wyraża się krótkim wzorem **$P_c = a^2\sqrt{3}$**.
- Przy zadaniach o dachach i namiotach bez podłogi liczymy wyłącznie **pole boczne $P_b$**.
