---
title: "Wzory skróconego mnożenia"
requirements: ["II.4"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz geometrycznie, dlaczego (a + b)² nie równa się a² + b², i zapamiętasz trzy podstawowe wzory skróconego mnożenia,'
  - 'rozwiniesz kwadrat sumy, kwadrat różnicy oraz iloczyn sumy i różnicy – także z pierwiastkami i współczynnikami przy zmiennych,'
  - 'wykorzystasz wzory skróconego mnożenia do błyskawicznych obliczeń w pamięci oraz upraszczania wyrażeń z pierwiastkami,'
  - 'zastosujesz wzory w drugą stronę, rozkładając wyrażenia algebraiczne na czynniki.'
keywords: [wzory skróconego mnożenia, kwadrat sumy, kwadrat różnicy, różnica kwadratów, rozkład na czynniki, usuwanie niewymierności]
---

## Zagadka powiększonego tarasu – największy grzech liceum

Wyobraź sobie kwadratowy taras o boku $a = 3\ \text{m}$. Jego pole to $3^2 = 9\ \text{m}^2$. Postanawiasz go powiększyć i dokładasz z dwóch prostopadłych stron po $b = 2\ \text{m}$. Nowy taras nadal jest kwadratem, a jego bok ma długość $a + b$, czyli $3 + 2 = 5\ \text{m}$.

Ile wynosi pole nowego tarasu? Oczywiście $5^2 = 25\ \text{m}^2$.
A teraz policz sumę samych kwadratów $a^2 + b^2$: z $3^2 = 9\ \text{m}^2$ oraz $2^2 = 4\ \text{m}^2$ dostajemy zaledwie $9 + 4 = 13\ \text{m}^2$.

Chwila! **Gdzie zniknęło $12\ \text{m}^2$ tarasu?!**

```scene
model: matematyka/kwadrat-wzorow
title: Taras o boku a + b
caption: 'Każda kratka to 1 m². Suwakami zmieniasz a i b, przyciskiem „Dalej” powiększasz taras, a przełącznik pokazuje, co gubi błędny wzór.'
height: 460
params: { tryb: suma }
controls:
  - { id: a, label: 'Bok a', type: slider, min: 1, max: 8, step: 1, value: 3 }
  - { id: b, label: 'Dołożone b', type: slider, min: 1, max: 6, step: 1, value: 2 }
  - { id: etap, label: Etap, type: slider, min: 0, max: 1, step: 1, value: 1 }
  - { id: blad, label: 'Błąd (a + b)² = a² + b²', type: toggle, value: false }
steps:
  - title: Stary taras
    text: 'Kwadrat o boku $a = 3$ ma pole $a^2 = 3 \cdot 3 = 9$ – policz kratki. Przerywana linia to kontur nowego tarasu o boku $a + b = 5$.'
    state: { a: 3, b: 2, etap: 0, blad: false }
  - title: Cztery kawałki
    text: 'Po powiększeniu taras ma pole $5^2 = 25$. Cięcia wzdłuż starych krawędzi dzielą go na **cztery** części: $a^2$, $b^2$ i dwa paski.'
    state: { a: 3, b: 2, etap: 1, blad: false }
  - title: Dwa prostokąty ab
    text: 'Każdy pasek ma boki $a = 3$ i $b = 2$, więc pole $ab = 6$. Pasków są **dwa** – razem $2ab = 12$.'
    focus: prostokaty-ab
    state: { a: 3, b: 2, etap: 1, blad: false }
  - title: Gdzie znika 12 m²?
    text: 'Wzór $(a + b)^2 = a^2 + b^2$ liczy tylko dwa kwadraty: $9 + 4 = 13$. Oba paski $ab$ wypadają – w tarasie zostają dwie dziury o łącznym polu $12$.'
    state: { a: 3, b: 2, etap: 1, blad: true }
  - title: Inne liczby, ten sam obraz
    text: 'Dla $a = 5$, $b = 1$: $(5 + 1)^2 = 36 = 25 + 5 + 5 + 1$. Paski są wąskie, ale zawsze są dwa.'
    state: { a: 5, b: 1, etap: 1, blad: false }
  - title: Twoja kolej
    text: 'Ustaw $a = 1$ i $b = 1$. Ile wynosi $(1 + 1)^2$, a ile $1^2 + 1^2$? Włączaj i wyłączaj błąd, a potem sprawdź swoje liczby suwakami.'
    state: { a: 1, b: 1, etap: 1, blad: true }
parts:
  - id: kwadrat-a
    name: Kwadrat a²
    text: 'Stary taras: kwadrat o boku $a$, pole $a \cdot a = a^2$.'
  - id: prostokaty-ab
    name: Dwa prostokąty ab
    text: 'Paski o bokach $a$ i $b$. Są dwa, więc razem dają $2ab$ – środkowy wyraz wzoru.'
  - id: kwadrat-b
    name: Kwadrat b²
    text: 'Mały kwadrat w rogu o boku $b$, pole $b^2$.'
  - id: boki
    name: Boki
    text: 'Bok dużego kwadratu to $a + b$, dlatego jego pole to $(a + b)^2$.'
  - id: wzor
    name: Rachunek
    text: 'Pole liczone dwa razy: jako $(a + b)^2$ i jako suma czterech kawałków. Wynik zawsze ten sam.'
```

Narysuj w myślach ten duży kwadrat o boku $a + b$ i przetnij go wzdłuż starych krawędzi. Rozpadnie się nie na dwa, lecz na **cztery** kawałki:
1. stary kwadrat w lewym górnym rogu o polu $a^2$ ($3 \cdot 3 = 9$),
2. mały nowy kwadrat w prawym dolnym rogu o polu $b^2$ ($2 \cdot 2 = 4$),
3. prawy pasek – prostokąt o bokach $a$ i $b$, czyli polu $ab$ ($3 \cdot 2 = 6$),
4. dolny pasek – drugi identyczny prostokąt o bokach $a$ i $b$, czyli polu $ab$ ($3 \cdot 2 = 6$).

Razem te cztery części dają dokładnie $9 + 6 + 6 + 4 = 25\ \text{m}^2$. Właśnie stąd bierze się środkowy wyraz **$+2ab$**!

```callout
kind: uwaga
title: Najczęstszy błąd w całym liceum – rozbrojony raz na zawsze
text: 'Zapamiętaj obrazek czterech kawałków tarasu: **$(a + b)^2 \neq a^2 + b^2$** (dla $a, b \neq 0$). Gdy podnosisz sumę lub różnicę do kwadratu, ZAWSZE pojawia się podwojony iloczyn $2ab$! Sprawdź choćby dla $a = 1$ i $b = 1$: kwadrat sumy wynosi $(1 + 1)^2 = 4$, podczas gdy suma kwadratów to $1^2 + 1^2 = 2$.'
```

```callout
kind: wskazowka
title: Chcesz przypomnieć sobie potęgowanie iloczynu i działania na pierwiastkach?
text: 'We wzorach skróconego mnożenia często pojawia się $(3x)^2 = 9x^2$ oraz $(\sqrt{5})^2 = 5$. Jeśli chcesz na szybko odświeżyć te reguły, zajrzyj bez wstydu do lekcji [Potęgi, pierwiastki i łączenie wszystkiego w jednym wzorze](/lekcja/pp2027-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki).'
```

## Trzy wzory, które trzeba znać jak tabliczkę mnożenia

Wszystkie trzy wzory wynikają ze zwykłego mnożenia nawiasu przez nawias – po prostu powtarzają się tak często, że zamiast za każdym razem mnożyć „każdy z każdym”, korzystamy ze skrótu.

```callout
kind: definicja
title: Trzy podstawowe wzory skróconego mnożenia
text: |
  Dla dowolnych liczb rzeczywistych $a$ i $b$ zachodzą trzy kluczowe równości:

  **Kwadrat sumy:**

  $$
  (a + b)^2 = a^2 + 2ab + b^2
  $$

  **Kwadrat różnicy:**

  $$
  (a - b)^2 = a^2 - 2ab + b^2
  $$

  **Różnica kwadratów:**

  $$
  a^2 - b^2 = (a - b)(a + b)
  $$
```

```scene
model: matematyka/kwadrat-wzorow
title: Kwadrat różnicy i różnica kwadratów
caption: 'Każda kratka to jednostka pola. Wybierz wzór, ustaw a i b (b < a), a potem przechodź przez cięcia przyciskiem „Dalej”.'
height: 460
params: { tryb: roznica }
controls:
  - id: tryb
    label: Wzór
    type: choice
    value: roznica
    options:
      - { value: roznica, label: '(a − b)²' }
      - { value: roznica-kwadratow, label: 'a² − b²' }
  - { id: a, label: a, type: slider, min: 2, max: 8, step: 1, value: 5 }
  - { id: b, label: b, type: slider, min: 1, max: 6, step: 1, value: 2 }
  - { id: etap, label: Etap, type: slider, min: 0, max: 3, step: 1, value: 0 }
steps:
  - title: Z kwadratu a² zrobić (a − b)²
    text: 'Kwadrat o boku $a = 5$ ma pole $25$. Chcemy kwadrat o boku $a - b = 3$. Przerywane linie pokazują, gdzie ciąć.'
    state: { tryb: roznica, a: 5, b: 2, etap: 0 }
  - title: Pierwszy pasek
    text: 'Odcinamy prawy pasek o bokach $5$ i $2$: zabieramy $ab = 10$. Zostaje $25 - 10 = 15$.'
    state: { tryb: roznica, a: 5, b: 2, etap: 1 }
  - title: Drugi pasek – za dużo!
    text: 'Dolny pasek to też $ab = 10$, ale jego prawy róg (kwadrat $b^2$) odcięliśmy już z pierwszym paskiem. Rachunek $25 - 20 = 5$ odejmuje $b^2$ **dwa razy**, a naprawdę zostało $9$.'
    focus: kwadrat-b
    state: { tryb: roznica, a: 5, b: 2, etap: 2 }
  - title: Oddajemy b² raz
    text: '$5 + 4 = 9 = 3^2$. Stąd $(a - b)^2 = a^2 - 2ab + b^2$ – przy $b^2$ stoi **plus**.'
    state: { tryb: roznica, a: 5, b: 2, etap: 3 }
  - title: Teraz a² − b²
    text: 'Inny wzór: z kwadratu $5 \times 5$ wycinamy kwadrat $2 \times 2$ z rogu.'
    state: { tryb: roznica-kwadratow, a: 5, b: 2, etap: 0 }
  - title: Zostaje „L”
    text: 'Pole figury to $25 - 4 = 21$. Składa się z dwóch pasków: górnego $5 \times 3$ i dolnego $3 \times 2$.'
    state: { tryb: roznica-kwadratow, a: 5, b: 2, etap: 1 }
  - title: Pasek na bok
    text: 'Obracamy dolny pasek i dosuwamy go z prawej. Powstaje prostokąt o bokach $a + b = 7$ i $a - b = 3$: $(a - b)(a + b) = 21$.'
    state: { tryb: roznica-kwadratow, a: 5, b: 2, etap: 2 }
  - title: Twoja kolej
    text: 'Ustaw $a = 6$, $b = 4$ i policz w pamięci $(6 - 4)(6 + 4)$. Potem przejdź etapy i sprawdź, że wychodzi $36 - 16$.'
    state: { tryb: roznica-kwadratow, a: 6, b: 4, etap: 0 }
parts:
  - id: kwadrat-b
    name: Kwadrat b²
    text: 'W $(a - b)^2$ odcinamy go dwa razy (z każdym paskiem) i oddajemy raz. W $a^2 - b^2$ po prostu wycinamy go z rogu.'
  - id: boki
    name: Boki
    text: 'Długości boków odczytasz z suwaków: $a$, $b$, $a - b$, a po przestawieniu paska także $a + b$.'
  - id: wzor
    name: Rachunek
    text: 'Każde cięcie to jedno działanie na polach. Liczby biorą się z suwaków.'
  - id: przyciski
    name: Wstecz i Dalej
    text: 'Przechodzisz nimi przez kolejne cięcia – tak samo działa suwak „Etap”.'
```

Dlaczego działa trzeci wzór? Sprawdźmy to przez bezpośrednie wymnożenie nawiasów:

```derivation
title: 'Wyprowadzenie wzoru na różnicę kwadratów'
steps:
  - eq: '(a - b)(a + b)'
    op: 'Wymnażamy każdy wyraz pierwszego nawiasu przez każdy wyraz drugiego'
    why: 'Korzystamy z prawa rozdzielności mnożenia względem dodawania i odejmowania.'
  - eq: 'a^2 + ab - ba - b^2'
    op: 'Redukujemy wyrazy podobne $+ab$ oraz $-ba$'
    why: 'Mnożenie jest przemienne ($ba = ab$), więc wyrazy $+ab$ i $-ab$ mają przeciwne znaki i znoszą się dokładnie do zera.'
  - eq: 'a^2 - b^2'
result: 'Dla dowolnych liczb rzeczywistych $a$ i $b$ zachodzi $(a - b)(a + b) = a^2 - b^2$.'
```

Zwróć też uwagę, że w kwadracie różnicy znak minus stoi **tylko przed $2ab$**, natomiast przy $b^2$ ZAWSZE jest **plus**, ponieważ $(-b)^2 = +b^2$.

### Uwaga na współczynniki przy literach!
Kiedy w miejsce $a$ lub $b$ wstawiasz cały jednomian, np. $3x$, podnoś do kwadratu **i liczbę, i literę**:

```derivation
title: 'Przykład – Kwadrat różnicy ze współczynnikiem przy zmiennej'
steps:
  - eq: '(3x - 5)^2'
    op: 'Stosujemy wzór $(a - b)^2 = a^2 - 2ab + b^2$ dla $a = 3x$ i $b = 5$'
    why: 'Bierzemy cały jednomian $3x$ w nawias, aby do kwadratu podnieść zarówno liczbę $3$, jak i literę $x$.'
  - eq: '(3x)^2 - 2 \cdot 3x \cdot 5 + 5^2'
    op: 'Obliczamy potęgi i podwojony iloczyn'
    why: 'Podnosimy do kwadratu osobno liczbę i zmienną: $(3x)^2 = 9x^2$, a dalej $2 \cdot 3x \cdot 5 = 30x$ oraz $5^2 = 25$.'
  - eq: '9x^2 - 30x + 25'
result: 'Częsta pomyłka to napisanie $3x^2$ zamiast $9x^2$ – nawias wokół $(3x)^2$ chroni przed tym błędem.'
```

## Cztery supermoce wzorów skróconego mnożenia

Wzory skróconego mnożenia to nie sztuka dla sztuki. Działają w **obie strony** (od lewej do prawej: **rozwijanie**, od prawej do lewej: **zwijanie / rozkład na czynniki**) i dają cztery konkretne korzyści.

### 1. Szybkie rachunki w pamięci (bez kalkulatora!)

```derivation
title: 'Przykład – Obliczanie 99² oraz 102² w pamięci'
steps:
  - label: 'Obliczanie $99^2$'
    eq: '99^2 = (100 - 1)^2'
    op: 'Rozwijamy ze wzoru na kwadrat różnicy $(a - b)^2 = a^2 - 2ab + b^2$'
    why: 'Liczba $100$ podnosi się do kwadratu w ułamku sekundy, co eliminuje mnożenie pisemne.'
  - eq: '100^2 - 2 \cdot 100 \cdot 1 + 1^2'
    op: 'Obliczamy każdy składnik'
    why: 'Otrzymujemy okrągłe liczby łatwe do zsumowania w pamięci.'
  - eq: '10\,000 - 200 + 1 = 9\,801'
  - label: 'Analogicznie dla $102^2$'
    eq: '102^2 = (100 + 2)^2'
    op: 'Rozwijamy ze wzoru na kwadrat sumy $(a + b)^2 = a^2 + 2ab + b^2$'
    why: 'Zapisanie $102$ jako $100 + 2$ ponownie pozwala liczyć na okrągłych liczbach.'
  - eq: '10\,000 + 400 + 4 = 10\,404'
result: 'Otrzymujemy $99^2 = 9\,801$ oraz $102^2 = 10\,404$ – bez kalkulatora i bez mnożenia pisemnego.'
```

```derivation
title: 'Przykład – Iloczyn 47 · 53 ze wzoru na różnicę kwadratów'
intro: 'Obie liczby leżą w tej samej odległości $3$ od okrągłej pięćdziesiątki.'
steps:
  - eq: '47 \cdot 53 = (50 - 3)(50 + 3)'
    op: 'Zwijamy iloczyn ze wzoru $(a - b)(a + b) = a^2 - b^2$'
    why: 'Gdy czynniki są symetrycznie oddalone od okrągłej liczby $50$, iloczyn zamienia się w różnicę dwóch prostych kwadratów.'
  - eq: '50^2 - 3^2'
    op: 'Obliczamy kwadraty i odejmujemy'
    why: '$50^2 = 2\,500$ oraz $3^2 = 9$, co łatwo odjąć w pamięci.'
  - eq: '2\,500 - 9 = 2\,491'
result: 'Iloczyn $47 \cdot 53$ wynosi **$2\,491$**.'
```

### 2. Błyskawiczna praca z pierwiastkami
Wzory skróconego mnożenia świetnie „rozpuszczają” pierwiastki, bo $(\sqrt{a})^2 = a$:

```derivation
title: 'Przykład – Upraszczanie wyrażeń z pierwiastkami'
steps:
  - label: 'Kwadrat sumy z pierwiastkami'
    eq: '(\sqrt{3} + \sqrt{2})^2'
    op: 'Stosujemy wzór $(a + b)^2 = a^2 + 2ab + b^2$'
    why: 'Podnosimy oba pierwiastki do kwadratu i pamiętamy o podwojonym iloczynie $2\sqrt{3} \cdot \sqrt{2}$.'
  - eq: '(\sqrt{3})^2 + 2\sqrt{3}\cdot\sqrt{2} + (\sqrt{2})^2'
    op: 'Upraszczamy kwadraty pierwiastków i iloczyn $\sqrt{3} \cdot \sqrt{2} = \sqrt{6}$'
    why: 'Z definicji pierwiastka $(\sqrt{3})^2 = 3$ oraz $(\sqrt{2})^2 = 2$.'
  - eq: '3 + 2\sqrt{6} + 2'
    op: 'Redukujemy wyrazy wymierne $3 + 2$'
    why: 'Możemy dodać do siebie liczby całkowite; składnik $2\sqrt{6}$ pozostaje osobno.'
  - eq: '5 + 2\sqrt{6}'
  - label: 'Iloczyn sumy i różnicy z pierwiastkiem'
    eq: '(\sqrt{7} - 2)(\sqrt{7} + 2)'
    op: 'Stosujemy wzór $(a - b)(a + b) = a^2 - b^2$'
    why: 'W tym wzorze środkowe wyrazy z pierwiastkiem znoszą się całkowicie.'
  - eq: '(\sqrt{7})^2 - 2^2'
    op: 'Obliczamy kwadraty i odejmujemy'
    why: 'Kwadrat pierwiastka daje liczbę całkowitą: $(\sqrt{7})^2 = 7$.'
  - eq: '7 - 4 = 3'
result: 'W drugim przykładzie z iloczynu dwóch liczb niewymiernych otrzymaliśmy czystą liczbę całkowitą $3$.'
```

Tę drugą sztuczkę wykorzystujemy do **usuwania niewymierności z mianownika** ułamka. Jeśli w mianowniku stoi $\sqrt{3} - 1$, mnożymy licznik i mianownik przez wyrażenie sprzężone $\sqrt{3} + 1$:

```derivation
title: 'Przykład – Usuwanie niewymierności z mianownika'
steps:
  - eq: '\frac{4}{\sqrt{3} - 1}'
    op: 'Mnożymy licznik i mianownik przez wyrażenie sprzężone $\sqrt{3} + 1$'
    why: 'Pomnożenie licznika i mianownika przez tę samą niezerową liczbę nie zmienia wartości ułamka, a w mianowniku tworzy iloczyn $(a - b)(a + b)$.'
  - eq: '\frac{4(\sqrt{3} + 1)}{(\sqrt{3} - 1)(\sqrt{3} + 1)}'
    op: 'W mianowniku stosujemy wzór $(a - b)(a + b) = a^2 - b^2$'
    why: 'Pierwiastek w mianowniku podniesiony do kwadratu znika: $(\sqrt{3})^2 - 1^2 = 3 - 1$.'
  - eq: '\frac{4(\sqrt{3} + 1)}{3 - 1}'
    op: 'Obliczamy różnicę w mianowniku'
    why: 'Mianownik upraszcza się do liczby całkowitej $2$.'
  - eq: '\frac{4(\sqrt{3} + 1)}{2}'
    op: 'Skracamy czynnik $4$ w liczniku z mianownikiem $2$'
    why: 'Zamiast wcześniej wymnażać nawias w liczniku, zostawiliśmy czynnik $4$ przed nawiasem – dzięki temu od razu widzimy skracanie.'
  - eq: '2(\sqrt{3} + 1)'
    op: 'Wymnażamy nawias'
    why: 'Otrzymujemy najprostszą postać bez ułamka i bez nawiasów.'
  - eq: '2\sqrt{3} + 2'
result: 'Po usunięciu niewymierności z mianownika otrzymujemy $\frac{4}{\sqrt{3} - 1} = 2\sqrt{3} + 2$.'
```

### 3. Rozkład na czynniki (wzory „od tyłu”)
To najważniejsze zastosowanie wzorów w równaniach i funkcjach. Szukasz wtedy w wyrażeniu kwadratów:

| wyrażenie | jak rozpoznać wzór? | postać iloczynowa (po rozkładzie) |
|---|---|---|
| $x^2 - 16$ | różnica kwadratów: $x^2 - 4^2$ | $(x - 4)(x + 4)$ |
| $9x^2 - 1$ | różnica kwadratów: $(3x)^2 - 1^2$ | $(3x - 1)(3x + 1)$ |
| $4a^2 - 25b^2$ | różnica kwadratów: $(2a)^2 - (5b)^2$ | $(2a - 5b)(2a + 5b)$ |
| $x^2 + 6x + 9$ | kwadrat sumy: $x^2 + 2 \cdot x \cdot 3 + 3^2$ | $(x + 3)^2$ |
| $4x^2 - 12x + 9$ | kwadrat różnicy: $(2x)^2 - 2 \cdot 2x \cdot 3 + 3^2$ | $(2x - 3)^2$ |

```callout
kind: ciekawostka
title: Czy sumę kwadratów a² + b² też da się rozłożyć?
text: 'W zbiorze liczb rzeczywistych wyrażenia $x^2 + 9$ (sumy kwadratów z plusem!) **nie da się** rozłożyć na czynniki liniowe. Wzór z nawiasami $(a - b)(a + b)$ działa wyłącznie dla **różnicy** kwadratów $a^2 - b^2$.'
```

### 4. Łączenie wyłączania przed nawias ze wzorem
Czasem na pierwszy rzut oka nie widać czystych kwadratów, np. w wyrażeniu $2x^2 - 18$. Wystarczy jednak najpierw wyłączyć wspólny czynnik:

```derivation
title: 'Przykład – Rozkład wyrażenia 2x² − 18 na czynniki'
steps:
  - eq: '2x^2 - 18'
    op: 'Wyłączamy wspólny czynnik $2$ poza nawias'
    why: 'Liczby $2$ i $18$ nie są kwadratami liczb całkowitych, ale po wyłączeniu dwójki w nawiasie pojawia się czysta różnica kwadratów.'
  - eq: '2(x^2 - 9)'
    op: 'Rozkładamy $x^2 - 9 = x^2 - 3^2$ ze wzoru na różnicę kwadratów'
    why: 'Wzór $a^2 - b^2 = (a - b)(a + b)$ rozbija wyrażenie w nawiasie na dwa czynniki liniowe.'
  - eq: '2(x - 3)(x + 3)'
result: 'Zawsze sprawdzaj najpierw, czy da się coś wyłączyć przed nawias – często otwiera to drogę do wzoru skróconego mnożenia.'
```

## Ćwiczenia praktyczne

```match
title: Połącz wyrażenie z jego równoważną postacią
pairs:
  - { left: '$(x + 4)^2$', right: '$x^2 + 8x + 16$' }
  - { left: '$(2x - 3)^2$', right: '$4x^2 - 12x + 9$' }
  - { left: '$16x^2 - 9$', right: '$(4x - 3)(4x + 3)$' }
  - { left: '$x^2 - 10x + 25$', right: '$(x - 5)^2$' }
  - { left: '$(\sqrt{5} - 1)(\sqrt{5} + 1)$', right: '$4$' }
```

```reveal
title: 'Zadanie 1: Liczenie bez kalkulatora'
prompt: 'Oblicz w pamięci, korzystając ze wzorów skróconego mnożenia: a) $98^2$, b) $35^2 - 25^2$.'
hint: 'W a) zapisz $98 = 100 - 2$. W b) użyj wzoru na różnicę kwadratów $a^2 - b^2 = (a - b)(a + b)$!'
steps:
  - label: 'Podpunkt a – Obliczanie $98^2$'
    eq: '98^2 = (100 - 2)^2'
    op: 'Stosujemy wzór na kwadrat różnicy $(a - b)^2 = a^2 - 2ab + b^2$'
    why: 'Liczba $98$ leży tuż obok $100$, więc zamiana na $(100 - 2)^2$ pozwala wykonać całe obliczenie w pamięci.'
  - eq: '100^2 - 2 \cdot 100 \cdot 2 + 2^2'
    op: 'Obliczamy potęgi i iloczyn'
    why: 'Mamy $100^2 = 10\,000$, $2 \cdot 100 \cdot 2 = 400$ oraz $2^2 = 4$.'
  - eq: '10\,000 - 400 + 4 = 9\,604'
  - label: 'Podpunkt b – Obliczanie $35^2 - 25^2$'
    eq: '35^2 - 25^2'
    op: 'Stosujemy wzór na różnicę kwadratów $a^2 - b^2 = (a - b)(a + b)$'
    why: 'Zamiast podnosić dwie dwucyfrowe liczby do kwadratu, zamieniamy różnicę kwadratów na prosty iloczyn.'
  - eq: '(35 - 25)(35 + 25)'
    op: 'Obliczamy wartości w nawiasach i mnożymy'
    why: 'W obu nawiasach dostajemy okrągłe liczby: $10$ oraz $60$.'
  - eq: '10 \cdot 60 = 600'
result: 'Wyniki to: a) **$9\,604$**, b) **$600$**. W podpunkcie b) wzór na różnicę kwadratów pozwolił całkowicie uniknąć potęgowania.'
```

```reveal
title: 'Zadanie 2: Uproszczenie wyrażenia z pierwiastkami'
prompt: 'Oblicz wartość wyrażenia $(2\sqrt{3} - 1)^2 + (2 + \sqrt{3})(2 - \sqrt{3})$.'
hint: 'Pierwszy człon rozwiń ze wzoru na kwadrat różnicy (pamiętaj, że $(2\sqrt{3})^2 = 4 \cdot 3 = 12$), a drugi ze wzoru na różnicę kwadratów.'
steps:
  - label: 'Krok 1 – Rozwinięcie pierwszego członu'
    eq: '(2\sqrt{3} - 1)^2'
    op: 'Stosujemy wzór $(a - b)^2 = a^2 - 2ab + b^2$ dla $a = 2\sqrt{3}$ i $b = 1$'
    why: 'Cały iloczyn $2\sqrt{3}$ ujmujemy w nawias, aby do kwadratu podnieść i dwójkę, i pierwiastek.'
  - eq: '(2\sqrt{3})^2 - 2 \cdot 2\sqrt{3} \cdot 1 + 1^2'
    op: 'Obliczamy potęgi i iloczyn'
    why: 'Podnosimy do kwadratu osobno czynnik $2$ ($2^2 = 4$) i pierwiastek ($(\sqrt{3})^2 = 3$), więc $(2\sqrt{3})^2 = 12$.'
  - eq: '12 - 4\sqrt{3} + 1 = 13 - 4\sqrt{3}'
    op: 'Przechodzimy do drugiego członu wyrażenia'
    why: 'Licząc oba człony osobno, łatwiej uniknąć błędów ze znakami.'
  - label: 'Krok 2 – Obliczenie drugiego członu'
    eq: '(2 + \sqrt{3})(2 - \sqrt{3})'
    op: 'Stosujemy wzór $(a + b)(a - b) = a^2 - b^2$'
    why: 'Jest to iloczyn sumy i różnicy tych samych liczb, więc pierwiastki się znoszą.'
  - eq: '2^2 - (\sqrt{3})^2'
    op: 'Obliczamy różnicę kwadratów'
    why: 'Mamy $2^2 = 4$ oraz $(\sqrt{3})^2 = 3$.'
  - eq: '4 - 3 = 1'
    op: 'Dodajemy uproszczone wartości obu członów'
    why: 'W wyjściowym wyrażeniu między członami stoi znak dodawania.'
  - label: 'Krok 3 – Suma obu wyników'
    eq: '(13 - 4\sqrt{3}) + 1 = 14 - 4\sqrt{3}'
result: 'Wartość całego wyrażenia wynosi **$14 - 4\sqrt{3}$**.'
```

```reveal
title: 'Zadanie 3: Rozkład na czynniki w dwóch krokach'
prompt: 'Rozłóż wyrażenie $3x^2 - 75$ na czynniki, a następnie zwiń wyrażenie $x^2 - 14x + 49$ do kwadratu różnicy.'
hint: 'W pierwszym wyrażeniu najpierw wyłącz przed nawias liczbę $3$. W drugim sprawdź, czy $49 = 7^2$ oraz $14x = 2 \cdot x \cdot 7$.'
steps:
  - label: 'Część 1 – Rozkład wyrażenia $3x^2 - 75$'
    eq: '3x^2 - 75'
    op: 'Wyłączamy wspólny czynnik $3$ przed nawias'
    why: 'Po wyłączeniu trójki w nawiasie powstaje czysta różnica kwadratów $x^2 - 25$.'
  - eq: '3(x^2 - 25)'
    op: 'Stosujemy wzór na różnicę kwadratów dla $x^2 - 5^2$'
    why: 'Każdą różnicę kwadratów $a^2 - b^2$ rozkładamy jako $(a - b)(a + b)$.'
  - eq: '3(x - 5)(x + 5)'
  - label: 'Część 2 – Zwinięcie wyrażenia $x^2 - 14x + 49$'
    eq: 'x^2 - 14x + 49'
    op: 'Rozpoznajemy składniki wzoru $a^2 - 2ab + b^2$'
    why: 'Widzimy kwadrat $x^2$, kwadrat $49 = 7^2$ oraz środkowy wyraz $-14x = -2 \cdot x \cdot 7$.'
  - eq: 'x^2 - 2 \cdot x \cdot 7 + 7^2'
    op: 'Zwijamy do kwadratu różnicy $(a - b)^2$'
    why: 'Przy wyrazie $2ab$ stoi minus, więc w nawiasie również wpisujemy minus.'
  - eq: '(x - 7)^2'
result: 'Otrzymujemy **$3(x - 5)(x + 5)$** oraz **$(x - 7)^2$**.'
```

```flashcards
title: Fiszki ze wzorów skróconego mnożenia
cards:
  - { front: 'Jaki znak stoi przed $b^2$ we wzorze na $(a - b)^2$?', back: 'Zawsze **plus**: $(a - b)^2 = a^2 - 2ab + b^2$, ponieważ $(-b)^2 = +b^2$.' }
  - { front: 'Ile wynosi $(4x)^2$?', back: '$16x^2$ – do kwadratu podnosimy zarówno liczbę $4$, jak i literę $x$.' }
  - { front: 'Przez co pomnożyć licznik i mianownik ułamka $\frac{1}{\sqrt{5} + 2}$, aby usunąć niewymierność?', back: 'Przez $\sqrt{5} - 2$. W mianowniku dostaniemy $(\sqrt{5})^2 - 2^2$, czyli $5 - 4 = 1$.' }
  - { front: 'Jak zapisać $x^2 - 5$ jako iloczyn (z użyciem pierwiastka)?', back: '$(x - \sqrt{5})(x + \sqrt{5})$, bo $5 = (\sqrt{5})^2$.' }
```

## Sprawdź się

```quiz
title: Sprawdź się – wzory skróconego mnożenia
questions:
  - question: 'Które wyrażenie jest równe $(3x + 2)^2$?'
    options:
      - text: '$9x^2 + 12x + 4$'
        correct: true
      - text: '$9x^2 + 4$'
        feedback: 'Zaginęły dwa prostokąty ze środka! Brakuje podwojonego iloczynu $2 \cdot 3x \cdot 2 = 12x$.'
      - text: '$3x^2 + 12x + 4$'
        feedback: 'Pamiętaj, że do kwadratu podnosimy cały iloczyn: $3^2 = 9$, więc $(3x)^2 = 9x^2$, a nie $3x^2$.'
      - text: '$9x^2 + 6x + 4$'
        feedback: 'We wzorze jest **podwojony** iloczyn: $2 \cdot 3x \cdot 2 = 12x$, a nie pojedyncze $6x$.'
  - question: 'Ile wynosi $(\sqrt{6} - \sqrt{2})^2$?'
    options:
      - text: '$8 - 4\sqrt{3}$'
        correct: true
      - text: '$4$'
        feedback: 'Pamiętaj o środkowym wyrazie $-2\sqrt{12}$! Po zsumowaniu $6 + 2 = 8$ i uproszczeniu $2\sqrt{12} = 4\sqrt{3}$ dostajemy $8 - 4\sqrt{3}$.'
      - text: '$4 - 2\sqrt{12}$'
        feedback: 'Przed drugim kwadratem stoi plus, więc dodajemy $(\sqrt{6})^2 + (\sqrt{2})^2$, co daje $6 + 2 = 8$, a nie $4$.'
      - text: '$8 - 2\sqrt{3}$'
        feedback: 'Ponieważ $\sqrt{12} = 2\sqrt{3}$, to po pomnożeniu przez $2$ dostajemy $2\sqrt{12} = 4\sqrt{3}$.'
  - question: 'Który rozkład wyrażenia $25x^2 - 1$ na czynniki jest poprawny?'
    options:
      - text: '$(5x - 1)(5x + 1)$'
        correct: true
      - text: '$(5x - 1)^2$'
        feedback: '$(5x - 1)^2 = 25x^2 - 10x + 1$, a tutaj nie ma wyrazu $-10x$ i przy jedynce stoi minus.'
      - text: '$(25x - 1)(25x + 1)$'
        feedback: 'Pierwiastek z $25x^2$ to $5x$, ponieważ $(5x)^2 = 25x^2$.'
      - text: 'Nie da się tego rozłożyć.'
        feedback: 'To klasyczna różnica kwadratów: $(5x)^2 - 1^2$.'
  - question: 'Ile wynosi iloczyn $59 \cdot 61$ obliczony ze wzoru skróconego mnożenia?'
    options:
      - text: '$3\,599$'
        correct: true
      - text: '$3\,601$'
        feedback: 'Ze wzoru na różnicę kwadratów dostajemy $60^2 - 1^2$, czyli $3\,600 - 1 = 3\,599$ (z minusem, nie z plusem!).'
      - text: '$3\,598$'
        feedback: 'Kwadrat jedynki to $1$, więc od $3\,600$ odejmujemy $1$, a nie $2$.'
  - question: 'Jaką postać ma wyrażenie $x^2 - 8x + 16$ po zwinięciu ze wzoru?'
    options:
      - text: '$(x - 4)^2$'
        correct: true
      - text: '$(x - 8)^2$'
        feedback: 'Sprawdź: $(x - 8)^2 = x^2 - 16x + 64$. Liczba $b$ to połowa ósemki, czyli $4$ (i $4^2 = 16$).'
      - text: '$(x - 4)(x + 4)$'
        feedback: 'Taki iloczyn dałby $x^2 - 16$, bez środkowego wyrazu $-8x$ i z minusem przy $16$.'
```

## Podsumowanie

- Geometrycznie kwadrat o boku $a + b$ składa się z **czterech części**: dwóch kwadratów ($a^2$, $b^2$) i dwóch prostokątów ($ab$ oraz $ab$), dlatego $(a + b)^2 = a^2 + 2ab + b^2$ – nigdy samo $a^2 + b^2$!
- Trzy kluczowe wzory to: $(a + b)^2 = a^2 + 2ab + b^2$, $(a - b)^2 = a^2 - 2ab + b^2$ oraz $a^2 - b^2 = (a - b)(a + b)$.
- Gdy w miejscu $a$ lub $b$ stoi iloczyn (np. $3x$ lub $2\sqrt{3}$), do kwadratu podnosimy **cały nawias**.
- Wzory skróconego mnożenia działają w obie strony: służą zarówno do szybkich rachunków w pamięci i upraszczania pierwiastków, jak i do **rozkładu na czynniki** (często po wcześniejszym wyłączeniu wspólnego czynnika przed nawias).
