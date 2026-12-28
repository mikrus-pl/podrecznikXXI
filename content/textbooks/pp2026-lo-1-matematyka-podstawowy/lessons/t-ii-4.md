---
title: "Wzory skróconego mnożenia"
requirements: ["II.1"]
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

Wyobraź sobie kwadratowy taras o boku $a = 3\ \text{m}$. Jego pole to $3^2 = 9\ \text{m}^2$. Powiększasz go, dokładając z dwóch prostopadłych stron pasy o szerokości $b = 2\ \text{m}$. Nowy taras nadal jest kwadratem, a jego bok ma długość $a + b$, czyli $3 + 2 = 5\ \text{m}$.

Ile wynosi pole nowego tarasu? Dokładnie $5^2 = 25\ \text{m}^2$. Tymczasem suma samych kwadratów $a^2 + b^2$ daje $3^2 + 2^2 = 9 + 4 = 13\ \text{m}^2$. Skąd bierze się brakujące $12\ \text{m}^2$? Odpowiedź na tę zagadkę prowadzi do **wzorów skróconego mnożenia** – narzędzia, które w architekturze, fizyce i codziennej algebrze pozwala błyskawicznie liczyć w pamięci, upraszczać pierwiastki i rozkładać wyrażenia na czynniki.

```recap
title: Zanim zaczniesz – trzy podstawy przydatne w tej lekcji
tabs:
  - label: Potęgowanie iloczynu i pierwiastki
    text: |
      Podnosząc iloczyn do kwadratu, potęgujemy każdy czynnik: $(3x)^2 = 9x^2$. Pierwiastek podniesiony do kwadratu wraca do liczby pod pierwiastkiem: $(\sqrt{5})^2 = 5$.
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki
  - label: Wyłączanie czynnika przed nawias
    text: |
      Rozkład wyrażenia na czynniki często zaczyna się od wyłączenia wspólnego czynnika przed nawias (np. $2x^2 - 18 = 2(x^2 - 9)$).
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-1
  - label: Mnożenie nawiasów i kolejność działań
    text: |
      Wzory skróconego mnożenia są skrótem od zwykłego mnożenia nawiasu przez nawias według prawa rozdzielności: każdy składnik pierwszego nawiasu mnożymy przez każdy składnik drugiego.
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc
```

Przetnij w myślach duży kwadrat o boku $a + b$ wzdłuż starych krawędzi tarasu. Rozpadnie się nie na dwa, lecz na **cztery** kawałki:
1. stary kwadrat w lewym górnym rogu o polu $a^2$ ($3 \cdot 3 = 9$),
2. mały nowy kwadrat w prawym dolnym rogu o polu $b^2$ ($2 \cdot 2 = 4$),
3. prawy pasek – prostokąt o bokach $a$ i $b$, czyli polu $ab$ ($3 \cdot 2 = 6$),
4. dolny pasek – drugi identyczny prostokąt o bokach $a$ i $b$, czyli polu $ab$ ($3 \cdot 2 = 6$).

Razem te cztery części dają dokładnie $9 + 6 + 6 + 4 = 25\ \text{m}^2$. Właśnie z dwóch brakujących pasków bierze się środkowy wyraz **$+2ab$**! Zobacz ten podział na interaktywnym rysunku.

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

```callout
kind: uwaga
title: Najczęstszy błąd w całym liceum – rozbrojony raz na zawsze
text: 'Zapamiętaj obrazek czterech kawałków tarasu: **$(a + b)^2 \neq a^2 + b^2$** (dla $a, b \neq 0$). Gdy podnosisz sumę lub różnicę do kwadratu, ZAWSZE pojawia się podwojony iloczyn $2ab$! Sprawdź choćby dla $a = 1$ i $b = 1$: kwadrat sumy wynosi $(1 + 1)^2 = 4$, podczas gdy suma kwadratów to $1^2 + 1^2 = 2$.'
```

## Trzy wzory, które trzeba znać jak tabliczkę mnożenia

Wszystkie trzy wzory wynikają ze zwykłego mnożenia nawiasu przez nawias – powtarzają się jednak tak często, że zamiast mnożyć „każdy z każdym”, korzystamy ze skrótu. Zwróć uwagę na precyzję nazw: **suma** to wynik dodawania, **różnica** to wynik odejmowania, a **iloczyn** to wynik mnożenia. **Kwadrat różnicy** $(a - b)^2$ i **różnica kwadratów** $a^2 - b^2$ to zupełnie inne wyrażenia!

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
task: '(a - b)(a + b) = a^2 - b^2'
idea: 'Wymnażamy nawiasy „każdy wyraz z każdym” i patrzymy, co zostanie. Dwa środkowe iloczyny różnią się tylko znakiem, więc się zniosą.'
steps:
  - eq: '(a - b)(a + b)'
    op: 'Mnożymy każdy wyraz pierwszego nawiasu przez każdy wyraz drugiego'
    why: 'Rozdzielność mnożenia: $(a - b)(a + b) = a(a + b) - b(a + b)$, a każdy z tych iloczynów rozdzielamy jeszcze raz. Każdy wyraz z pierwszego nawiasu spotyka się z każdym z drugiego – razem cztery iloczyny.'
  - eq: '(a - b)(a + b) = a^2 + ab - ba - b^2'
    op: 'Wyrazy $+ab$ i $-ba$ się znoszą'
    why: 'Mnożenie jest przemienne, więc $ba = ab$. Dodać $ab$ i odjąć tyle samo to krok naprzód i krok wstecz – razem zero.'
final: '(a - b)(a + b) = a^2 - b^2'
result: 'Wzór zachodzi dla dowolnych liczb rzeczywistych $a$ i $b$ – w wyprowadzeniu korzystaliśmy tylko z praw działań, a nie z konkretnych wartości.'
```

Zwróć też uwagę, że w kwadracie różnicy znak minus stoi **tylko przed $2ab$**, natomiast przy $b^2$ ZAWSZE jest **plus**, ponieważ $(-b)^2 = +b^2$.

### Uwaga na współczynniki przy literach!
Kiedy w miejsce $a$ lub $b$ wstawiasz cały **jednomian** (pojedynczy iloczyn liczby i litery, np. $3x$), podnoś do kwadratu **i liczbę, i literę**:

```derivation
title: 'Przykład – kwadrat różnicy ze współczynnikiem przy zmiennej'
task: '(3x - 5)^2'
idea: 'Wzór $(a - b)^2 = a^2 - 2ab + b^2$ działa dla dowolnych $a$ i $b$ – także wtedy, gdy $a$ jest całym jednomianem. Tutaj $a = 3x$ i $b = 5$; jednomian $3x$ wstawiamy w nawias.'
steps:
  - eq: '(3x - 5)^2'
    op: 'Podstawiamy do wzoru $a = 3x$, $b = 5$'
    why: '$(3x - 5)^2$ to $(3x - 5)(3x - 5)$: kwadrat pierwszego wyrazu, kwadrat drugiego i dwa jednakowe iloczyny „mieszane” $3x \cdot 5$ ze znakiem minus – stąd $-2ab$. Nawias wokół $3x$ pilnuje, by do kwadratu poszła i trójka, i $x$.'
  - eq: '(3x)^2 - 2 \cdot 3x \cdot 5 + 5^2'
    op: 'Liczymy: $(3x)^2 = 9x^2$, $2 \cdot 3x \cdot 5 = 30x$, $5^2 = 25$'
    why: 'Kwadrat iloczynu to iloczyn kwadratów: $(3x)^2 = 3x \cdot 3x = 3 \cdot 3 \cdot x \cdot x = 9x^2$. W środkowym wyrazie mnożymy same liczby: $2 \cdot 3 \cdot 5 = 30$.'
final: '(3x - 5)^2 = 9x^2 - 30x + 25'
result: 'Częsta pomyłka to napisanie $3x^2$ zamiast $9x^2$ – nawias wokół $(3x)^2$ chroni przed tym błędem.'
```

## Cztery supermoce wzorów skróconego mnożenia

Wzory skróconego mnożenia działają w **obie strony**. Czytanie od lewej do prawej to **rozwijanie** – zamiana nawiasów na sumę (np. $(x + 3)^2 = x^2 + 6x + 9$). Czytanie od prawej do lewej to **zwijanie** albo **rozkład na czynniki** – zapisanie sumy jako iloczynu, czyli w **postaci iloczynowej** (np. $x^2 - 16 = (x - 4)(x + 4)$). Zobaczmy cztery konkretne zastosowania.

### 1. Szybkie rachunki w pamięci (bez kalkulatora!)

```derivation
title: 'Przykład – kwadraty liczb bliskich $100$ w pamięci'
idea: 'Liczbę bliską $100$ zapisujemy jako $100$ minus albo plus mała liczba i rozwijamy ze wzoru skróconego mnożenia. Kwadrat setki i iloczyny z setką liczy się w pamięci – bez mnożenia pisemnego.'
parts:
  - label: 'a)'
    task: '99^2'
    steps:
      - eq: '99^2 = (100 - 1)^2'
        op: 'Kwadrat różnicy: $(a - b)^2 = a^2 - 2ab + b^2$'
        why: 'Wzór to skrót mnożenia $(100 - 1)(100 - 1)$: setka razy setka, dwa razy „setka razy jeden” ze znakiem minus i jeden razy jeden. Tutaj $a = 100$, $b = 1$.'
      - eq: '99^2 = 100^2 - 2 \cdot 100 \cdot 1 + 1^2'
        op: 'Każdy składnik osobno'
      - eq: '99^2 = 10\,000 - 200 + 1'
    final: '99^2 = 9\,801'
  - label: 'b)'
    task: '102^2'
    steps:
      - eq: '102^2 = (100 + 2)^2'
        op: 'Kwadrat sumy: $(a + b)^2 = a^2 + 2ab + b^2$'
        why: 'Tym razem $a = 100$, $b = 2$, a środkowy wyraz jest z plusem, bo oba składniki są dodatnie.'
      - eq: '102^2 = 100^2 + 2 \cdot 100 \cdot 2 + 2^2'
        op: 'Każdy składnik osobno'
      - eq: '102^2 = 10\,000 + 400 + 4'
    final: '102^2 = 10\,404'
```

```derivation
title: 'Przykład – iloczyn ze wzoru na różnicę kwadratów'
task: '47 \cdot 53'
idea: 'Obie liczby leżą o $3$ od okrągłej pięćdziesiątki – jedna poniżej, druga powyżej. Taki iloczyn ma postać $(a - b)(a + b)$, a ta zamienia się w różnicę dwóch łatwych kwadratów.'
steps:
  - eq: '47 \cdot 53 = (50 - 3)(50 + 3)'
    op: 'Zwijamy ze wzoru $(a - b)(a + b) = a^2 - b^2$'
    why: 'Przy wymnażaniu iloczyny mieszane $-3 \cdot 50$ i $+3 \cdot 50$ się znoszą – zostaje tylko $50^2$ i $-3^2$.'
  - eq: '47 \cdot 53 = 50^2 - 3^2'
    op: 'Kwadraty: $50^2 = 2\,500$, $3^2 = 9$'
  - eq: '47 \cdot 53 = 2\,500 - 9'
final: '47 \cdot 53 = 2\,491'
```

### 2. Błyskawiczna praca z pierwiastkami
Wzory skróconego mnożenia świetnie „rozpuszczają” pierwiastki, bo $(\sqrt{a})^2 = a$:

```derivation
title: 'Przykład – wzory skróconego mnożenia z pierwiastkami'
idea: 'Wzory działają dla dowolnych liczb, także niewymiernych. Przyda się reguła $(\sqrt{a})^2 = a$ – pierwiastek z $a$ to przecież liczba, która podniesiona do kwadratu daje $a$.'
parts:
  - label: 'a) kwadrat sumy'
    task: '(\sqrt{3} + \sqrt{2})^2'
    steps:
      - eq: '(\sqrt{3} + \sqrt{2})^2'
        op: 'Wzór $(a + b)^2 = a^2 + 2ab + b^2$ dla $a = \sqrt{3}$, $b = \sqrt{2}$'
        why: 'Kwadrat sumy to nie suma kwadratów – trzeba pamiętać o podwojonym iloczynie $2ab$, który bierze się z dwóch iloczynów „mieszanych”.'
      - eq: '(\sqrt{3})^2 + 2\sqrt{3}\cdot\sqrt{2} + (\sqrt{2})^2'
        op: 'Kwadraty pierwiastków i iloczyn $\sqrt{3} \cdot \sqrt{2} = \sqrt{6}$'
        why: '$(\sqrt{3})^2 = 3$ i $(\sqrt{2})^2 = 2$ – z definicji pierwiastka. Iloczyn pierwiastków to pierwiastek iloczynu, bo $(\sqrt{3} \cdot \sqrt{2})^2 = 3 \cdot 2 = 6$.'
      - eq: '3 + 2\sqrt{6} + 2'
        op: 'Dodajemy liczby wymierne: $3 + 2 = 5$'
        why: '$2\sqrt{6}$ to inny rodzaj składnika (jak wyraz z $x$) – nie łączymy go z liczbami całkowitymi.'
    final: '(\sqrt{3} + \sqrt{2})^2 = 5 + 2\sqrt{6}'
  - label: 'b) iloczyn sumy i różnicy'
    task: '(\sqrt{7} - 2)(\sqrt{7} + 2)'
    steps:
      - eq: '(\sqrt{7} - 2)(\sqrt{7} + 2)'
        op: 'Wzór $(a - b)(a + b) = a^2 - b^2$'
        why: 'Iloczyny mieszane $+2\sqrt{7}$ i $-2\sqrt{7}$ się znoszą, więc pierwiastek zostaje tylko w kwadracie – a tam znika.'
      - eq: '(\sqrt{7})^2 - 2^2'
        op: 'Kwadraty: $(\sqrt{7})^2 = 7$, $2^2 = 4$'
      - eq: '7 - 4'
    final: '(\sqrt{7} - 2)(\sqrt{7} + 2) = 3'
result: 'W przykładzie b) z iloczynu dwóch liczb niewymiernych otrzymaliśmy liczbę całkowitą $3$.'
```

Tę drugą sztuczkę wykorzystujemy do **usuwania niewymierności z mianownika** ułamka – czyli pozbycia się pierwiastka (liczby **niewymiernej**, której nie da się zapisać jako ułamek zwykły) z mianownika bez zmiany wartości całego ułamka. Jeśli w mianowniku stoi $\sqrt{3} - 1$, mnożymy licznik i mianownik przez **wyrażenie sprzężone** $\sqrt{3} + 1$ (wyrażenie o tych samych dwóch składnikach, ale z przeciwnym znakiem między nimi):

```derivation
title: 'Przykład – usuwanie niewymierności z mianownika'
task: '\frac{4}{\sqrt{3} - 1}'
idea: 'Mnożymy licznik i mianownik przez wyrażenie sprzężone $\sqrt{3} + 1$ – ten sam pierwiastek, przeciwny znak. W mianowniku powstaje $(a - b)(a + b) = a^2 - b^2$, a kwadrat pierwiastka jest liczbą całkowitą.'
steps:
  - eq: '\frac{4}{\sqrt{3} - 1}'
    op: 'Mnożymy licznik i mianownik przez $\sqrt{3} + 1$'
    why: 'Pomnożenie licznika i mianownika przez tę samą liczbę różną od zera to mnożenie ułamka przez $1$ – wartość się nie zmienia (jak $\frac{1}{2} = \frac{2}{4}$).'
  - eq: '\frac{4(\sqrt{3} + 1)}{(\sqrt{3} - 1)(\sqrt{3} + 1)}'
    op: 'W mianowniku wzór $(a - b)(a + b) = a^2 - b^2$'
    why: 'Iloczyny mieszane $+\sqrt{3}$ i $-\sqrt{3}$ się znoszą, a $(\sqrt{3})^2 - 1^2 = 3 - 1$ – pierwiastek znika z mianownika.'
  - eq: '\frac{4(\sqrt{3} + 1)}{3 - 1}'
    op: 'W mianowniku $3 - 1 = 2$'
  - eq: '\frac{4(\sqrt{3} + 1)}{2}'
    op: 'Skracamy $4$ z $2$'
    why: 'Licznik to iloczyn $4 \cdot (\sqrt{3} + 1)$, więc wolno podzielić przez $2$ jeden jego czynnik – czwórkę. Dlatego nie wymnażaliśmy nawiasu wcześniej: skracać można czynniki, a nie pojedyncze składniki sumy.'
  - eq: '2(\sqrt{3} + 1)'
    op: 'Wymnażamy nawias'
    why: 'Rozdzielność: dwójka mnoży każdy składnik w nawiasie.'
final: '\frac{4}{\sqrt{3} - 1} = 2\sqrt{3} + 2'
```

### 3. Rozkład na czynniki (wzory „od tyłu”)
To najważniejsze zastosowanie wzorów w równaniach i funkcjach. Szukasz wtedy w wyrażeniu kwadratów, aby zapisać sumę w **postaci iloczynowej** (jako iloczyn nawiasów lub kwadrat jednego nawiasu):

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
text: 'W zbiorze liczb rzeczywistych wyrażenia $x^2 + 9$ (sumy kwadratów z plusem!) **nie da się** rozłożyć na **czynniki liniowe** (czyli na iloczyn dwóch nawiasów, w których $x$ stoi tylko w pierwszej potędze). Wzór z nawiasami $(a - b)(a + b)$ działa wyłącznie dla **różnicy** kwadratów $a^2 - b^2$.'
```

### 4. Łączenie wyłączania przed nawias ze wzorem
Czasem na pierwszy rzut oka nie widać czystych kwadratów, np. w wyrażeniu $2x^2 - 18$. Wystarczy jednak najpierw wyłączyć wspólny czynnik:

```derivation
title: 'Przykład – rozkład wyrażenia na czynniki'
task: '2x^2 - 18'
idea: 'Najpierw sprawdzamy, czy coś da się wyłączyć przed nawias – często dopiero wtedy w środku widać wzór skróconego mnożenia. Tu po wyłączeniu $2$ zostaje różnica kwadratów.'
steps:
  - eq: '2x^2 - 18'
    op: 'Wyłączamy wspólny czynnik $2$'
    why: '$2x^2$ i $18$ nie są kwadratami liczb całkowitych, ale oba dzielą się przez $2$: $18 = 2 \cdot 9$. Rozdzielność czytana od prawej: $2 \cdot x^2 - 2 \cdot 9 = 2(x^2 - 9)$.'
  - eq: '2(x^2 - 9)'
    op: 'Zapisujemy $9 = 3^2$'
  - eq: '2(x^2 - 3^2)'
    op: 'Różnica kwadratów: $a^2 - b^2 = (a - b)(a + b)$'
    why: 'To wzór z wyprowadzenia czytany od prawej do lewej: wymnożenie $(x - 3)(x + 3)$ daje $x^2 - 9$, bo iloczyny mieszane się znoszą.'
final: '2x^2 - 18 = 2(x - 3)(x + 3)'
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
parts:
  - label: 'a)'
    task: '98^2'
    idea: '$98$ leży tuż obok $100$: zapisujemy $98 = 100 - 2$ i rozwijamy ze wzoru na kwadrat różnicy.'
    steps:
      - eq: '98^2 = (100 - 2)^2'
        op: 'Kwadrat różnicy: $(a - b)^2 = a^2 - 2ab + b^2$'
        why: 'Wzór to skrót mnożenia $(100 - 2)(100 - 2)$: setka razy setka, dwa razy „setka razy dwa” ze znakiem minus i dwa razy dwa.'
      - eq: '98^2 = 100^2 - 2 \cdot 100 \cdot 2 + 2^2'
        op: 'Każdy składnik osobno: $10\,000$, $400$ i $4$'
      - eq: '98^2 = 10\,000 - 400 + 4'
    final: '98^2 = 9\,604'
  - label: 'b)'
    task: '35^2 - 25^2'
    idea: 'Różnicę kwadratów zamieniamy na iloczyn: $a^2 - b^2 = (a - b)(a + b)$. Zamiast dwóch potęgowań – jedno proste mnożenie.'
    steps:
      - eq: '35^2 - 25^2'
        op: 'Wzór na różnicę kwadratów'
        why: 'Wymnożenie $(35 - 25)(35 + 25)$ daje $35^2 - 25^2$, bo iloczyny mieszane $\pm 35 \cdot 25$ się znoszą – więc wolno iść w drugą stronę.'
      - eq: '(35 - 25)(35 + 25)'
        op: 'Nawiasy: $35 - 25 = 10$ i $35 + 25 = 60$'
      - eq: '10 \cdot 60'
    final: '35^2 - 25^2 = 600'
result: 'W podpunkcie b) wzór na różnicę kwadratów pozwolił całkowicie uniknąć potęgowania.'
```

```reveal
title: 'Zadanie 2: Uproszczenie wyrażenia z pierwiastkami'
prompt: 'Oblicz wartość wyrażenia $(2\sqrt{3} - 1)^2 + (2 + \sqrt{3})(2 - \sqrt{3})$.'
hint: 'Pierwszy człon rozwiń ze wzoru na kwadrat różnicy (pamiętaj, że $(2\sqrt{3})^2 = 4 \cdot 3 = 12$), a drugi ze wzoru na różnicę kwadratów.'
idea: 'Każdy człon liczymy osobno, jego własnym wzorem, a na końcu dodajemy wyniki.'
parts:
  - label: 'Pierwszy człon'
    task: '(2\sqrt{3} - 1)^2'
    steps:
      - eq: '(2\sqrt{3} - 1)^2'
        op: 'Kwadrat różnicy dla $a = 2\sqrt{3}$, $b = 1$'
        why: 'Cały iloczyn $2\sqrt{3}$ bierzemy w nawias, żeby do kwadratu poszła i dwójka, i pierwiastek.'
      - eq: '(2\sqrt{3})^2 - 2 \cdot 2\sqrt{3} \cdot 1 + 1^2'
        op: 'Liczymy: $(2\sqrt{3})^2 = 12$ i $2 \cdot 2\sqrt{3} \cdot 1 = 4\sqrt{3}$'
        why: 'Kwadrat iloczynu to iloczyn kwadratów: $(2\sqrt{3})^2 = 2^2 \cdot (\sqrt{3})^2 = 4 \cdot 3 = 12$. W środkowym wyrazie mnożymy liczby przed pierwiastkiem: $2 \cdot 2 \cdot 1 = 4$.'
      - eq: '12 - 4\sqrt{3} + 1'
        op: 'Dodajemy liczby wymierne: $12 + 1 = 13$'
    final: '(2\sqrt{3} - 1)^2 = 13 - 4\sqrt{3}'
  - label: 'Drugi człon'
    task: '(2 + \sqrt{3})(2 - \sqrt{3})'
    steps:
      - eq: '(2 + \sqrt{3})(2 - \sqrt{3})'
        op: 'Wzór $(a + b)(a - b) = a^2 - b^2$'
        why: 'To iloczyn sumy i różnicy tych samych liczb: iloczyny mieszane $-2\sqrt{3}$ i $+2\sqrt{3}$ się znoszą.'
      - eq: '2^2 - (\sqrt{3})^2'
        op: 'Kwadraty: $2^2 = 4$ i $(\sqrt{3})^2 = 3$'
      - eq: '4 - 3'
    final: '(2 + \sqrt{3})(2 - \sqrt{3}) = 1'
  - label: 'Suma'
    task: '(2\sqrt{3} - 1)^2 + (2 + \sqrt{3})(2 - \sqrt{3})'
    steps:
      - eq: '(13 - 4\sqrt{3}) + 1'
        op: 'Dodajemy liczby wymierne: $13 + 1 = 14$'
        why: '$-4\sqrt{3}$ zostaje osobno – to liczba niewymierna, nie połączymy jej z liczbami całkowitymi.'
    final: '(2\sqrt{3} - 1)^2 + (2 + \sqrt{3})(2 - \sqrt{3}) = 14 - 4\sqrt{3}'
```

```reveal
title: 'Zadanie 3: Rozkład na czynniki w dwóch krokach'
prompt: 'Rozłóż wyrażenie $3x^2 - 75$ na czynniki, a następnie zwiń wyrażenie $x^2 - 14x + 49$ do kwadratu różnicy.'
hint: 'W pierwszym wyrażeniu najpierw wyłącz przed nawias liczbę $3$. W drugim sprawdź, czy $49 = 7^2$ oraz $14x = 2 \cdot x \cdot 7$.'
parts:
  - label: 'a) rozkład na czynniki'
    task: '3x^2 - 75'
    idea: 'Najpierw wyłączamy wspólny czynnik $3$ – w nawiasie zostaje różnica kwadratów, którą rozkładamy wzorem.'
    steps:
      - eq: '3x^2 - 75'
        op: 'Wyłączamy $3$ przed nawias'
        why: '$75 = 3 \cdot 25$, więc oba wyrazy dzielą się przez $3$. Rozdzielność czytana od prawej: $3 \cdot x^2 - 3 \cdot 25 = 3(x^2 - 25)$.'
      - eq: '3(x^2 - 25)'
        op: 'Zapisujemy $25 = 5^2$'
      - eq: '3(x^2 - 5^2)'
        op: 'Różnica kwadratów: $a^2 - b^2 = (a - b)(a + b)$'
        why: 'Wymnożenie $(x - 5)(x + 5)$ daje $x^2 + 5x - 5x - 25$ – iloczyny mieszane się znoszą, więc wzór działa też od prawej do lewej.'
    final: '3x^2 - 75 = 3(x - 5)(x + 5)'
  - label: 'b) zwijanie do kwadratu różnicy'
    task: 'x^2 - 14x + 49'
    idea: 'Szukamy wzoru $a^2 - 2ab + b^2 = (a - b)^2$: dwa wyrazy muszą być kwadratami, a trzeci – podwojonym iloczynem ich podstaw.'
    steps:
      - eq: 'x^2 - 14x + 49'
        op: 'Rozpoznajemy $a = x$ i $b = 7$'
        why: '$x^2$ to kwadrat $x$, a $49 = 7^2$. Sprawdzamy środkowy wyraz: $2 \cdot x \cdot 7 = 14x$ – zgadza się, więc to naprawdę kwadrat różnicy.'
      - eq: 'x^2 - 2 \cdot x \cdot 7 + 7^2'
        op: 'Zwijamy do $(a - b)^2$'
        why: 'Przy podwojonym iloczynie stoi minus, więc w nawiasie też jest minus. Gdyby stał plus, zwinęlibyśmy do $(x + 7)^2$.'
    final: 'x^2 - 14x + 49 = (x - 7)^2'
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
