---
title: "Logarytm iloczynu, ilorazu i potęgi: jak logarytm zamienia mnożenie w dodawanie?"
requirements: ["I.1", "I.9"]
minutes: 45
status: szkic
goals:
  - wyprowadzisz prawa działań na logarytmach (iloczynu, ilorazu i potęgi) bezpośrednio z praw potęgowania,
  - obliczysz wartości wyrażeń logarytmicznych, łącząc logarytmy o tej samej podstawie naturalnej a > 1 lub rozkładając liczby na czynniki,
  - rozpoznasz i ominiesz najczęstsze pułapki rachunkowe (logarytm sumy, różne podstawy, ujemne argumenty),
  - wyjaśnisz działanie skal logarytmicznych (decybele, pH, trzęsienia ziemi) za pomocą praw działań na logarytmach.
keywords: [prawa działań na logarytmach, logarytm iloczynu, logarytm ilorazu, logarytm potęgi, prawa potęgowania, skala decybelowa, skala pH, magnituda]
---

## Sekretna broń astronomów i konstruktorów rakiet

Zanim na biurkach pojawiły się kalkulatory elektroniczne, astronomowie (jak Johannes Kepler), nawigatorzy na oceanach oraz inżynierowie misji Apollo musieli codziennie mnożyć i dzielić liczby o ośmiu albo dziesięciu cyfrach. Jedna pomyłka w mnożeniu pisemnym mogła kosztować błędny kurs statku lub nietrafioną orbitę.

Z pomocą przyszedł **logarytm** – zapis, który odpowiada na pytanie o wykładnik potęgi (na przykład $\log_{10} 1000 = 3$, ponieważ $10^3 = 1000$). Okazało się, że dzięki logarytmom można dokonać niezwykłej zamiany trudnych działań na dużo prostsze:

- **trudne mnożenie** zamieniają w zwykłe **dodawanie** (wynik mnożenia nazywa się **iloczynem**),
- **dzielenie** zamieniają w **odejmowanie** (wynik dzielenia nazywa się **ilorazem**),
- **potęgowanie i pierwiastkowanie** zamieniają w zwykłe **mnożenie**!

Dopiero na podstawie tej własności powstały dwa narzędzia rachunkowe, których ludzie używali przez ponad 350 lat:

- **tablice logarytmiczne** – grube, drukowane księgi z wcześniej wyliczonymi i zapisanymi logarytmami tysięcy liczb; żeby pomnożyć dwie wielkie liczby, wystarczyło odczytać z książki dwa logarytmy, dodać je do siebie i z tej samej książki odczytać liczbę odpowiadającą sumie,
- **suwak logarytmiczny** – mechaniczna linijka z ruchomą środkową częścią i podziałką opartą na logarytmach; mnożyło się na niej liczby przez fizyczne dokładanie do siebie długości dwóch odcinków.

Ta sama zasada rządzi dzisiaj w **akustyce** (nauce o dźwięku), chemii i **sejsmologii** (nauce o trzęsieniach ziemi). Kiedy obok jednego głośnika włączy się drugi identyczny, moc dźwięku docierająca do ucha (**natężenie dźwięku**) mnoży się przez $2$. Mimo to głośność mierzona w **decybelach** ($\text{dB}$, jednostce poziomu dźwięku) wcale się nie podwaja – zamiast tego **dodaje się** zawsze tyle samo, około $+3\text{ dB}$. Zobaczmy, skąd się to bierze!

```recap
title: Zanim zaczniesz – trzy rzeczy, na których opiera się ta lekcja
tabs:
  - label: Czym jest logarytm?
    text: |
      Zapis $\log_a x$ to pytanie: „do jakiej potęgi trzeba podnieść podstawę $a$, aby otrzymać liczbę $x$?”. Na przykład $\log_2 8 = 3$, ponieważ $2^3 = 8$.
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/logarytm
  - label: Prawa działań na potęgach
    text: |
      Przy mnożeniu potęg o tej samej podstawie wykładniki się dodaje ($a^m \cdot a^n = a^{m+n}$), przy dzieleniu odejmuje ($\frac{a^m}{a^n} = a^{m-n}$), a przy potęgowaniu potęgi mnoży ($(a^m)^r = a^{m \cdot r}$).
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/potegi-i-pierwiastki
  - label: Co znaczą znaki we wzorze?
    text: |
      Symbol $\iff$ oznacza równoważność („wtedy i tylko wtedy, gdy”). Zapis $a > 0$ i $a \neq 1$ mówi, że podstawa logarytmu musi być dodatnia i różna od jedynki, a $x > 0$ – że liczba logarytmowana musi być dodatnia.
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-znaki-i-wzory
```

## Lustrzane odbicie praw potęgowania

Wiesz już, że jedno zdanie wyjaśnia sens logarytmu: **logarytm to szukany wykładnik potęgi.**

Dlaczego wymagamy, aby **podstawa logarytmu** spełniała warunki $a > 0$ i $a \neq 1$? Bo dla $a = 1$ każda potęga $1^m$ daje zawsze $1$, więc pytanie „jaki wykładnik da $8$?” nie ma odpowiedzi, a dla ujemnego $a$ nie wszystkie potęgi ułamkowe istnieją w liczbach rzeczywistych. Z kolei **liczby logarytmowane** (argumenty) muszą być ściśle dodatnie ($x > 0$, $y > 0$), ponieważ dodatnia podstawa $a$ podniesiona do dowolnej potęgi rzeczywistej daje zawsze wynik dodatni.

Dla dozwolonej podstawy $a > 0$, $a \neq 1$ (w zadaniach często naturalnej $a > 1$) oraz liczb $x > 0$, $y > 0$ oznaczmy oba szukane wykładniki literami $m$ i $n$:

$$
\log_a x = m \iff a^m = x
$$

$$
\log_a y = n \iff a^n = y
$$

Teraz nie wkuwaj żadnych wzorów – sprawdź, co dzieje się z wykładnikami $m$ i $n$, gdy na liczbach $x$ i $y$ wykonujesz mnożenie, dzielenie albo potęgowanie!

```scene
model: matematyka/prawa-dzialan-na-potegach
title: Logarytm liczy klocki
caption: 'Potęga to rząd jednakowych czynników, a logarytm o podstawie 2 mówi, ile dwójek jest w rzędzie. Suwak „Etap” prowadzi od rozpisania do wyniku.'
height: 440
params: { tryb: dzialanie, wyr: "2^3 * 2^4", etap: 0 }
controls:
  - { id: etap, label: 'Etap (rozpisz, sklej, skróć, wynik)', type: slider, min: 0, max: 3, step: 1, value: 0 }
steps:
  - title: Ile dwójek?
    text: '$8 = 2^3$ – trzy dwójki, więc $\log_2 8 = 3$. $16 = 2^4$ – cztery dwójki, więc $\log_2 16 = 4$.'
    focus: licznik
    state: { tryb: dzialanie, wyr: "2^3 * 2^4", etap: 0 }
  - title: Mnożenie skleja rzędy
    text: '$8 \cdot 16$ to jeden rząd $3 + 4 = 7$ dwójek. Liczby się mnożą, a liczba dwójek – czyli logarytm – się **dodaje**.'
    focus: licznik
    state: { tryb: dzialanie, wyr: "2^3 * 2^4", etap: 1 }
  - title: Logarytm iloczynu
    text: '$8 \cdot 16 = 2^7 = 128$, więc $\log_2(8 \cdot 16) = 7 = \log_2 8 + \log_2 16$.'
    focus: wynik
    state: { tryb: dzialanie, wyr: "2^3 * 2^4", etap: 3 }
  - title: Dzielenie skraca pary
    text: 'W $\frac{64}{4} = \frac{2^6}{2^2}$ każda dwójka pod kreską skraca się z jedną nad kreską. Ubywa dwóch klocków: logarytmy się **odejmują**.'
    focus: pary
    state: { tryb: dzialanie, wyr: "2^6 / 2^2", etap: 2 }
  - title: Logarytm ilorazu
    text: 'Zostają $6 - 2 = 4$ dwójki: $\log_2 \frac{64}{4} = \log_2 16 = 4 = \log_2 64 - \log_2 4$.'
    focus: wynik
    state: { tryb: dzialanie, wyr: "2^6 / 2^2", etap: 3 }
  - title: Potęga to kilka jednakowych paczek
    text: '$8^2 = (2^3)^2$ – dwie paczki po trzy dwójki, razem $2 \cdot 3 = 6$. Dlatego $\log_2(8^2) = 2 \cdot \log_2 8$.'
    focus: prostokat
    state: { tryb: potega-potegi, a: 2, m: 3, n: 2, etap: 2 }
parts:
  - id: zapis
    name: Zapis działania
    text: 'Działanie na potęgach o tej samej podstawie $2$.'
  - id: licznik
    name: Rząd dwójek
    text: 'Każdy klocek to jeden czynnik $2$. Liczba klocków to wykładnik – czyli logarytm o podstawie $2$.'
  - id: pary
    name: Pary do skrócenia
    text: 'Dwójka nad kreską i pod kreską daje $2 : 2 = 1$ – przy dzieleniu wykładniki się odejmują.'
  - id: prostokat
    name: Paczki
    text: 'Kilka jednakowych paczek po $m$ klocków: wykładniki się mnożą.'
  - id: wynik
    name: Wynik
    text: 'Wykładnik wyniku – suma, różnica albo iloczyn wykładników.'
```

```derivation
title: 'Trzy prawa działań na logarytmach z praw potęgowania'
intro: 'Przyjmujemy $a > 0$, $a \neq 1$, $x > 0$, $y > 0$ oraz $x = a^m$, $y = a^n$, czyli $m = \log_a x$ i $n = \log_a y$.'
idea: 'Logarytm to wykładnik: $\log_a x = m$ znaczy dokładnie tyle, co $a^m = x$. Zapisujemy więc $x$ i $y$ jako potęgi liczby $a$, wykonujemy działanie według praw potęgowania i odczytujemy wykładnik wyniku – to jest logarytm wyniku.'
parts:
  - label: 'Prawo 1 – logarytm iloczynu'
    task: '\log_a(x \cdot y)'
    steps:
      - eq: 'x \cdot y = a^m \cdot a^n'
        op: 'Mnożąc potęgi o tej samej podstawie, dodajemy wykładniki'
        why: '$a^m$ to $m$ czynników $a$, a $a^n$ to $n$ czynników $a$. W iloczynie stoi ich razem $m + n$ – jak przy sklejaniu dwóch rzędów klocków.'
      - eq: 'x \cdot y = a^{m + n}'
        op: 'Czytamy z definicji logarytmu'
        why: 'Logarytm to wykładnik, do którego trzeba podnieść $a$, żeby dostać daną liczbę. Tu $a^{m + n} = x \cdot y$, więc tym wykładnikiem jest $m + n$.'
      - eq: '\log_a(x \cdot y) = m + n'
        op: 'Wracamy do oznaczeń: $m = \log_a x$, $n = \log_a y$'
    final: '\log_a(x \cdot y) = \log_a x + \log_a y'
  - label: 'Prawo 2 – logarytm ilorazu'
    task: '\log_a \frac{x}{y}'
    steps:
      - eq: '\frac{x}{y} = \frac{a^m}{a^n}'
        op: 'Dzieląc potęgi o tej samej podstawie, odejmujemy wykładniki'
        why: 'Każdy czynnik $a$ pod kreską skraca się z jednym czynnikiem $a$ nad kreską, bo $a : a = 1$. Z $m$ czynników zostaje $m - n$.'
      - eq: '\frac{x}{y} = a^{m - n}'
        op: 'Czytamy z definicji logarytmu'
        why: 'Wykładnik, który z $a$ robi $\frac{x}{y}$, to $m - n$ – to właśnie $\log_a \frac{x}{y}$.'
      - eq: '\log_a \frac{x}{y} = m - n'
        op: 'Wracamy do oznaczeń: $m = \log_a x$, $n = \log_a y$'
    final: '\log_a \frac{x}{y} = \log_a x - \log_a y'
  - label: 'Prawo 3 – logarytm potęgi'
    task: '\log_a(x^r)'
    steps:
      - eq: 'x^r = (a^m)^r'
        op: 'Potęgując potęgę, mnożymy wykładniki'
        why: 'Dla naturalnego $r$: $(a^m)^r$ to $r$ jednakowych paczek po $m$ czynników $a$ – razem $r \cdot m$ czynników. Ta sama reguła obowiązuje dla każdego wykładnika rzeczywistego.'
      - eq: 'x^r = a^{r \cdot m}'
        op: 'Czytamy z definicji logarytmu'
        why: 'Wykładnik, który z $a$ robi $x^r$, to $r \cdot m$.'
      - eq: '\log_a(x^r) = r \cdot m'
        op: 'Wracamy do oznaczenia $m = \log_a x$'
    final: '\log_a(x^r) = r \cdot \log_a x'
result: 'Wzory na logarytmy nie spadły z nieba – mówią dokładnie to samo co prawa potęgowania, tylko zapisane od strony wykładników. Znając prawa potęgowania, zawsze można odtworzyć prawa logarytmów!'
```

Spójrz na oba światy ustawione naprzeciwko siebie jak w lustrze:

```text
  SWIAT POTEG (wykladniki)          SWIAT LOGARYTMOW (dla a > 0, a != 1, x, y > 0)
  ------------------------          ------------------------------------------------
  a^m * a^n = a^(m + n)    <====>   log_a(x * y) = log_a x + log_a y   (mnozenie -> dodawanie)
  a^m / a^n = a^(m - n)    <====>   log_a(x / y) = log_a x - log_a y   (dzielenie -> odejmowanie)
  (a^m)^r   = a^(r * m)    <====>   log_a(x^r)   = r * log_a x         (potegowanie -> mnozenie)
```

```callout
kind: definicja
title: Prawa działań na logarytmach
text: |
  Dla każdej podstawy $a > 0$, $a \neq 1$ (w szczególności dla każdej podstawy naturalnej $a \ge 2$), dla dowolnych liczb dodatnich $x > 0$, $y > 0$ oraz dla dowolnej liczby rzeczywistej $r \in \mathbb{R}$:
  - **Logarytm iloczynu:** $\log_a(x \cdot y) = \log_a x + \log_a y$
  - **Logarytm ilorazu:** $\log_a \frac{x}{y} = \log_a x - \log_a y$
  - **Logarytm potęgi:** $\log_a(x^r) = r \cdot \log_a x$

  **Ważne:** każdy z tych trzech wzorów działa w **obie strony** – możesz zarówno rozbijać jeden duży logarytm na mniejsze, jak i zwijać sumę lub różnicę logarytmów o tej samej podstawie w jeden logarytm!
```

## Dwie najgroźniejsze pułapki rachunkowe

Zanim policzysz pierwsze przykłady, zobacz dwa błędy, na których na sprawdzianach i maturze najczęściej traci się punkty.

### Pułapka 1: Logarytm sumy to NIE suma logarytmów!

Bardzo kusi, żeby napisać $\log_a(x + y) = \log_a x + \log_a y$. **To jest fałsz!** Sprawdź na jednym konkretnym podstawieniu $a = 2$, $x = 4$, $y = 4$:

```derivation
title: 'Kontrprzykład: logarytm sumy'
idea: 'Żeby obalić wzór, wystarczy jeden przykład, w którym obie strony dają różne liczby. Liczymy każdą stronę osobno, z definicji logarytmu (logarytm to wykładnik).'
parts:
  - label: 'Lewa strona'
    task: '\log_2(4 + 4)'
    steps:
      - eq: '\log_2(4 + 4)'
        op: 'Najpierw dodajemy w nawiasie: $4 + 4 = 8$'
        why: 'Logarytm działa na cały argument – tak jak pierwiastek na całą liczbę pod kreską. Najpierw liczymy, co jest w środku.'
      - eq: '\log_2 8'
        op: 'Szukamy wykładnika: $2^3 = 8$'
    final: '\log_2(4 + 4) = 3'
  - label: 'Prawa strona'
    task: '\log_2 4 + \log_2 4'
    steps:
      - eq: '\log_2 4 + \log_2 4'
        op: 'Każdy logarytm osobno: $2^2 = 4$'
      - eq: '2 + 2'
    final: '\log_2 4 + \log_2 4 = 4'
result: 'Trójka nie jest równa czwórce ($3 \neq 4$). Dodawanie logarytmów odpowiada **mnożeniu** ich argumentów ($\log_2 4 + \log_2 4 = \log_2 16$, czyli $4$), a dla $\log_a(x + y)$ w ogóle nie istnieje prosty wzór rozbijający.'
```

Podobnie nie wolno mylić dwóch różnych zapisów: **ilorazu dwóch logarytmów** (gdy najpierw liczymy dwa osobne logarytmy, a potem dzielimy jeden wynik przez drugi) z **logarytmem ilorazu** (gdy najpierw dzielimy liczby w środku, a dopiero potem liczymy jeden logarytm). Dla $x = 8$, $y = 2$ oraz podstawy $2$:

- iloraz dwóch logarytmów daje:

$$
\frac{\log_2 8}{\log_2 2} = \frac{3}{1}
$$

czyli wynik $3$,

- natomiast logarytm ilorazu daje:

$$
\log_2 \frac{8}{2} = \log_2 4
$$

czyli wynik $2$. Ponieważ $3 \neq 2$, tych dwóch wyrażeń nigdy nie wolno utożsamiać.

### Pułapka 2: Różne podstawy i ujemne argumenty

Wszystkie trzy wzory działają **wyłącznie wtedy, gdy spełnione są dwa warunki**:

1. **Podstawy wszystkich łączonych logarytmów muszą być identyczne!** Nie wolno łączyć $\log_2 5 + \log_3 4$ ani w $\log_5 20$, ani w $\log_6 20$. Dlaczego? Bo w świecie potęg również nie dodajesz wykładników przy różnych podstawach – wyrażenia $2^m \cdot 3^n$ nie da się zapisać jako jednej potęgi!
2. **Liczby logarytmowane muszą być ściśle dodatnie ($x > 0$, $y > 0$).** Uważaj szczególnie na wzór z potęgą przy parzystym wykładniku: w wyrażeniu $\log_2((-4)^2)$ nie wolno bezmyślnie wyrzucić dwójki przed logarytm jako $2\log_2(-4)$, ponieważ $\log_2(-4)$ nie istnieje! Najpierw podnosisz liczbę do kwadratu: $(-4)^2 = 16$, a dopiero potem obliczasz $\log_2 16 = 4$ (ogólniej: dla każdego $x \neq 0$ zachodzi $\log_a(x^2) = 2\log_a\lvert x \rvert$).

```callout
kind: uwaga
title: Złota lista zakazów przy logarytmach
text: |
  Tych równości **NIGDY** nie zapisuj:
  - $\log_a(x + y) \neq \log_a x + \log_a y$
  - $\log_a(x - y) \neq \log_a x - \log_a y$
  - $\frac{\log_a x}{\log_a y} \neq \log_a \frac{x}{y}$
  - $\log_2 x + \log_3 y$ – różne podstawy, nie łącz w jeden logarytm!
```

## Przykłady obliczeniowe krok po kroku

### Przykład 1: Zwijanie sumy w jeden logarytm

```derivation
title: 'Przykład 1 – zwijanie sumy'
intro: 'Ani $4$, ani $9$ nie jest całkowitą potęgą liczby $6$, więc osobno obu logarytmów w pamięci nie policzysz. Wykorzystaj wspólną podstawę $6$.'
task: '\log_6 4 + \log_6 9'
idea: 'Suma logarytmów o tej samej podstawie to logarytm iloczynu – bo przy mnożeniu potęg wykładniki się dodają. Zwijamy sumę w jeden logarytm i sprawdzamy, czy iloczyn jest potęgą szóstki.'
steps:
  - eq: '\log_6 4 + \log_6 9'
    op: 'Zwijamy sumę: $\log_a x + \log_a y = \log_a(x \cdot y)$'
    why: 'Oba logarytmy mają podstawę $6$. Każdy z nich to wykładnik potęgi szóstki, a dodanie wykładników odpowiada pomnożeniu samych liczb.'
  - eq: '\log_6(4 \cdot 9)'
    op: 'Mnożymy: $4 \cdot 9 = 36$'
  - eq: '\log_6 36'
    op: 'Szukamy wykładnika: $6^2 = 36$'
    why: '$\log_6 36$ pyta, do jakiej potęgi trzeba podnieść $6$, żeby dostać $36$.'
final: '\log_6 4 + \log_6 9 = 2'
```

### Przykład 2: Wciąganie liczby stojącej przed logarytmem

```derivation
title: 'Przykład 2 – liczba przed logarytmem'
intro: 'Nie można od razu użyć wzoru na różnicę logarytmów, bo przed pierwszym logarytmem stoi współczynnik $2$.'
task: '2\log_3 6 - \log_3 4'
idea: 'Wzór na różnicę logarytmów działa tylko dla logarytmów bez liczby z przodu. Liczbę $2$ wciągamy więc najpierw do wykładnika argumentu, a potem różnicę zwijamy w logarytm ilorazu.'
steps:
  - eq: '2\log_3 6 - \log_3 4'
    op: 'Wciągamy $2$ do wykładnika: $r\log_a x = \log_a(x^r)$'
    why: '$2\log_3 6 = \log_3 6 + \log_3 6$, a z prawa iloczynu to $\log_3(6 \cdot 6) = \log_3(6^2)$. Liczba przed logarytmem mówi, ile razy argument występuje jako czynnik.'
  - eq: '\log_3(6^2) - \log_3 4'
    op: 'Liczymy $6^2 = 36$'
  - eq: '\log_3 36 - \log_3 4'
    op: 'Zwijamy różnicę: $\log_a x - \log_a y = \log_a \frac{x}{y}$'
    why: 'Ta sama podstawa $3$ i oba logarytmy bez współczynnika. Odjęcie wykładników odpowiada podzieleniu liczb.'
  - eq: '\log_3 \frac{36}{4}'
    op: 'Dzielimy: $\frac{36}{4} = 9$'
  - eq: '\log_3 9'
    op: 'Szukamy wykładnika: $3^2 = 9$'
final: '2\log_3 6 - \log_3 4 = 2'
```

### Przykład 3: Pierwiastki i potęgi ułamkowe

```derivation
title: 'Przykład 3 – pierwiastek pod logarytmem'
intro: 'Zapisujemy argument jako iloczyn potęg o podstawie $2$, wykorzystując wzory na logarytm iloczynu i logarytm potęgi.'
task: '\log_2\left(8\sqrt[3]{4}\right)'
idea: 'Wszystko zapisujemy jako potęgi dwójki – wtedy logarytm o podstawie $2$ po prostu odczytuje wykładnik. Pierwiastek trzeciego stopnia to potęga o wykładniku ułamkowym.'
steps:
  - eq: '\log_2\left(8\sqrt[3]{4}\right)'
    op: 'Rozbijamy logarytm iloczynu na sumę'
    why: 'Prawo iloczynu czytane od lewej strony: logarytm iloczynu to suma logarytmów czynników. Każdą część przekształcimy osobno.'
  - eq: '\log_2 8 + \log_2 \sqrt[3]{4}'
    op: 'Zapisujemy $8 = 2^3$ oraz $\sqrt[3]{4} = \sqrt[3]{2^2} = 2^{\frac{2}{3}}$'
    why: '$\sqrt[3]{4}$ to liczba, która wzięta trzy razy jako czynnik daje $4$. Taka jest $2^{\frac{2}{3}}$, bo przy potęgowaniu potęgi wykładniki się mnożą: $\left(2^{\frac{2}{3}}\right)^3 = 2^{\frac{2}{3} \cdot 3} = 2^2 = 4$.'
  - eq: '\log_2(2^3) + \log_2\left(2^{\frac{2}{3}}\right)'
    op: 'Wyprowadzamy wykładniki przed logarytmy'
    why: 'Prawo potęgi: $\log_a(x^r) = r \cdot \log_a x$.'
  - eq: '3 \cdot \log_2 2 + \frac{2}{3} \cdot \log_2 2'
    op: 'Wstawiamy $\log_2 2 = 1$'
    why: '$2^1 = 2$ – żeby dostać podstawę, wystarczy wziąć ją raz.'
  - eq: '3 + \frac{2}{3}'
    op: 'Zapisujemy $3 = \frac{9}{3}$ i dodajemy liczniki'
final: '\log_2\left(8\sqrt[3]{4}\right) = \frac{11}{3}'
result: 'Warto zapamiętać przydatny skrót: dla każdej dozwolonej podstawy $\log_a(a^r) = r$.'
```

### Przykład 4: Jak policzyć logarytmy z tablicy tylko dwóch wartości?

Wiadomo, że $\log_{10} 2 \approx 0{,}301$ oraz $\log_{10} 3 \approx 0{,}477$. Oblicz bez kalkulatora przybliżone wartości $\log_{10} 18$ oraz $\log_{10} 5$.

```derivation
title: 'Przykład 4a – logarytm z 18'
intro: 'Rozkładamy liczbę $18$ na czynniki pierwsze: $18 = 2 \cdot 9$, czyli $18 = 2 \cdot 3^2$.'
task: '\log_{10} 18'
idea: 'Znamy tylko $\log_{10} 2$ i $\log_{10} 3$, więc liczbę $18$ budujemy z dwójek i trójek. Prawa logarytmów zamienią mnożenie i potęgę na dodawanie i mnożenie znanych logarytmów.'
steps:
  - eq: '\log_{10} 18'
    op: 'Zapisujemy $18 = 2 \cdot 3^2$'
  - eq: '\log_{10}(2 \cdot 3^2)'
    op: 'Rozbijamy logarytm iloczynu na sumę'
    why: 'Prawo iloczynu: $\log_{10}(x \cdot y) = \log_{10} x + \log_{10} y$ – mnożeniu liczb odpowiada dodawanie wykładników.'
  - eq: '\log_{10} 2 + \log_{10}(3^2)'
    op: 'Wyprowadzamy wykładnik $2$ przed logarytm'
    why: 'Prawo potęgi: $3^2 = 3 \cdot 3$, więc $\log_{10}(3^2) = \log_{10} 3 + \log_{10} 3 = 2\log_{10} 3$.'
  - eq: '\log_{10} 2 + 2\log_{10} 3'
    op: 'Wstawiamy $\log_{10} 2 \approx 0{,}301$ i $\log_{10} 3 \approx 0{,}477$'
    why: 'Wartości z tablicy są zaokrąglone, więc od tego miejsca piszemy $\approx$ zamiast $=$.'
  - eq: '\approx 0{,}301 + 2 \cdot 0{,}477'
    op: 'Najpierw mnożenie: $2 \cdot 0{,}477 = 0{,}954$'
  - eq: '\approx 0{,}301 + 0{,}954'
final: '\log_{10} 18 \approx 1{,}255'
```

A skąd wziąć $\log_{10} 5$, skoro piątki nie ma w danych? Używamy sprytnego zapisu: $5 = \frac{10}{2}$, korzystając z tego, że $\log_{10} 10 = 1$!

```derivation
title: 'Przykład 4b – logarytm z 5'
task: '\log_{10} 5'
idea: 'Piątki nie ma w danych, ale $5 = \frac{10}{2}$, a $\log_{10} 10 = 1$ znamy dokładnie. Prawo ilorazu zamieni dzielenie na odejmowanie.'
steps:
  - eq: '\log_{10} 5'
    op: 'Zapisujemy $5 = \frac{10}{2}$'
    why: 'Szukamy zapisu piątki za pomocą liczb, których logarytmy znamy: $10$ (bo $10^1 = 10$) i $2$ (z danych zadania).'
  - eq: '\log_{10} \frac{10}{2}'
    op: 'Rozbijamy logarytm ilorazu na różnicę'
    why: 'Prawo ilorazu: dzieleniu liczb odpowiada odejmowanie wykładników.'
  - eq: '\log_{10} 10 - \log_{10} 2'
    op: 'Wstawiamy $\log_{10} 10 = 1$ i $\log_{10} 2 \approx 0{,}301$'
  - eq: '\approx 1 - 0{,}301'
final: '\log_{10} 5 \approx 0{,}699'
```

## Gdzie te prawa działają w przyrodzie i technice?

```scene
model: matematyka/skala-logarytmiczna
title: Mnożenie natężenia to krok po skali
caption: 'Na skali logarytmicznej każda działka to ×10. Przesuwaj liczbę b: pomnożenie natężenia o tyle samo razy to zawsze ten sam krok w prawo.'
height: 440
params: { skala: logarytmiczna, b: true, w: 6 }
controls:
  - { id: w, label: 'Położenie b (log b)', type: slider, min: 0, max: 12, step: 0.1, value: 6 }
steps:
  - title: Rozmowa
    text: 'Natężenie rozmowy to $10^6$ (w jednostkach progu słyszalności): $\log 10^6 = 6$, czyli $L = 10 \cdot 6 = 60\text{ dB}$.'
    focus: liczba-b
    state: { skala: logarytmiczna, b: true, w: 6 }
  - title: Sto razy głośniej
    text: '$100 = 10^2$, więc stukrotne natężenie to dwie działki w prawo: $\log(100 \cdot 10^6) = 2 + 6 = 8$. W decybelach $+20\text{ dB}$ – tyle co ruchliwa ulica.'
    focus: liczba-b
    state: { skala: logarytmiczna, b: true, w: 8 }
  - title: Dwa głośniki
    text: 'Podwojenie natężenia to krok o $\log 2 \approx 0{,}3$ działki, czyli około $+3\text{ dB}$ – bez względu na to, od jakiego dźwięku zaczynasz.'
    focus: liczba-b
    state: { skala: logarytmiczna, b: true, w: 6.3 }
  - title: Równe kroki zamiast mnożenia
    text: 'Od szeptu ($10^2$) do odrzutowca ($10^{12}$) jest $10$ działek: natężenie rośnie $10^{10}$ razy, a poziom – o $100\text{ dB}$.'
    focus: dzialka
    state: { skala: logarytmiczna, b: false }
parts:
  - id: os
    name: Oś logarytmiczna
    text: 'Położenie liczby na tej osi to jej logarytm dziesiętny.'
  - id: dzialka
    name: Działka ×10
    text: 'Każda działka mnoży natężenie przez $10$, czyli dodaje $10\text{ dB}$.'
  - id: liczba-b
    name: Liczba b
    text: 'Przesuwaj ją suwakiem: pod osią jej logarytm.'
  - id: szept
    name: Szept
    text: 'Natężenie $10^2$ – poziom $20\text{ dB}$.'
  - id: odrzutowiec
    name: Odrzutowiec
    text: 'Natężenie $10^{12}$ – poziom $120\text{ dB}$.'
```

Prawa działań na logarytmach wyjaśniają zachowanie trzech słynnych skal naukowych:

- **Decybele (akustyka, nauka o dźwięku):** poziom głośności dźwięku wyraża wzór $L = 10\log_{10}\frac{I}{I_0}$, gdzie $I$ oznacza natężenie dźwięku (ilość energii fali dźwiękowej padającej w sekundzie na metr kwadratowy), a $I_0$ to stały próg słyszalności ludzkiego ucha. Zobaczmy, co się stanie, gdy natężenie dźwięku $I$ wzrośnie **$100$ razy** (nowe natężenie to $100I$):

```derivation
title: 'Decybele – sto razy większe natężenie'
intro: 'Dane: poziom natężenia dźwięku $L = 10\log_{10}\frac{I}{I_0}$, nowe natężenie $100I$. Szukane: nowy poziom $L_{\text{nowe}}$.'
task: 'L_{\text{nowe}} = 10\log_{10}\frac{100I}{I_0}'
idea: 'Poziom w decybelach to $10$ razy logarytm stosunku natężeń. Stukrotny wzrost natężenia to pomnożenie argumentu przez $100$ – a prawo iloczynu zamienia to mnożenie na dodanie stałej liczby $\log_{10} 100 = 2$.'
steps:
  - eq: 'L_{\text{nowe}} = 10\log_{10}\frac{100I}{I_0}'
    op: 'Rozbijamy logarytm iloczynu $100 \cdot \frac{I}{I_0}$ na sumę'
    why: 'Ułamek $\frac{100I}{I_0}$ to $100 \cdot \frac{I}{I_0}$. Prawo iloczynu oddziela stały czynnik $100$ od dawnego stosunku natężeń.'
  - eq: 'L_{\text{nowe}} = 10\left(\log_{10} 100 + \log_{10}\frac{I}{I_0}\right)'
    op: 'Mnożymy nawias przez $10$'
    why: 'Rozdzielność mnożenia: $10$ mnoży oba składniki sumy.'
  - eq: 'L_{\text{nowe}} = 10\log_{10} 100 + 10\log_{10}\frac{I}{I_0}'
    op: 'Wstawiamy $\log_{10} 100 = 2$'
    why: '$10^2 = 100$, więc szukany wykładnik to $2$.'
  - eq: 'L_{\text{nowe}} = 10 \cdot 2 + 10\log_{10}\frac{I}{I_0}'
    op: 'Drugi składnik to dawny poziom $L$'
    why: '$10\log_{10}\frac{I}{I_0}$ to dokładnie wzór na poziom przed zmianą. Zostaje dodatek $10 \cdot 2 = 20\text{ dB}$ – taki sam bez względu na to, od jakiego dźwięku zaczynamy.'
final: 'L_{\text{nowe}} = L + 20\text{ dB}'
result: 'Stukrotny wzrost natężenia dźwięku zawsze **dodaje** dokładnie $20\text{ dB}$, a podwojenie natężenia (dwa identyczne głośniki) dodaje $10\log_{10} 2 \approx 3\text{ dB}$.'
```

- **Skala pH (chemia):** kwasowość roztworu opisuje wzór $\text{pH} = -\log_{10} c$, gdzie $c$ oznacza **stężenie molowe** jonów wodorowych (czyli liczbę moli tych jonów w jednym litrze roztworu; im jest ich więcej, tym roztwór jest bardziej kwaśny). Sprawdźmy, co dzieje się po **$10$-krotnym rozcieńczeniu** roztworu kwasu (nowe stężenie to $\frac{c}{10}$):

```derivation
title: 'Skala pH – rozcieńczenie dziesięć razy'
intro: 'Dane: $\text{pH} = -\log_{10} c$, nowe stężenie jonów wodorowych $\frac{c}{10}$. Szukane: nowe $\text{pH}$.'
task: '\text{pH}_{\text{nowe}} = -\log_{10}\frac{c}{10}'
idea: '$\text{pH}$ to logarytm stężenia ze znakiem minus. Rozcieńczenie dziesięć razy to podzielenie stężenia przez $10$ – prawo ilorazu zamienia je na odjęcie $\log_{10} 10 = 1$, a minus przed logarytmem zmienia to odjęcie w dodanie.'
steps:
  - eq: '\text{pH}_{\text{nowe}} = -\log_{10}\frac{c}{10}'
    op: 'Rozbijamy logarytm ilorazu na różnicę – w nawiasie'
    why: 'Prawo ilorazu: $\log_{10}\frac{c}{10} = \log_{10} c - \log_{10} 10$. Całą różnicę bierzemy w nawias, bo minus stoi przed całym logarytmem.'
  - eq: '\text{pH}_{\text{nowe}} = -\left(\log_{10} c - \log_{10} 10\right)'
    op: 'Opuszczamy nawias poprzedzony minusem'
    why: 'Minus przed nawiasem zmienia znak każdego składnika w środku: odjęte $\log_{10} 10$ staje się dodanym.'
  - eq: '\text{pH}_{\text{nowe}} = -\log_{10} c + \log_{10} 10'
    op: 'Wstawiamy $\log_{10} 10 = 1$'
  - eq: '\text{pH}_{\text{nowe}} = -\log_{10} c + 1'
    op: 'Pierwszy składnik to dawne $\text{pH}$'
    why: '$-\log_{10} c$ to dokładnie wzór na $\text{pH}$ przed rozcieńczeniem.'
final: '\text{pH}_{\text{nowe}} = \text{pH} + 1'
result: 'Każde dziesięciokrotne rozcieńczenie roztworu kwasu podnosi wartość $\text{pH}$ dokładnie o $1$.'
```

- **Trzęsienia ziemi (magnituda):** **magnituda** to liczba na skali sejsmicznej mierząca siłę trzęsienia ziemi. Jej wzrost o $1$ stopień oznacza $10$-krotny wzrost **amplitudy** (maksymalnego wychylenia) drgań gruntu. Zatem różnica o $3$ stopnie (np. między wstrząsem o magnitudzie $4$ a trzęsieniem o magnitudzie $7$) oznacza amplitudę większą aż $10^3 = 1000$ razy!

## Sprawdź się bez podglądania

Spróbuj rozwiązać każde z czterech zadań na kartce, zanim odkryjesz pełne rozwiązanie.

```reveal
title: 'Zadanie 1 – Zwijanie z ułamkiem'
prompt: |
  Oblicz wartość wyrażenia:

  $$
  \log_2 12 + \log_2 \frac{4}{3}
  $$
hint: 'Oba logarytmy mają podstawę $2$. Zastosuj wzór na logarytm iloczynu i skróć ułamek.'
idea: 'Oba logarytmy mają podstawę $2$, więc sumę zwijamy w logarytm iloczynu. Ułamek $\frac{4}{3}$ skróci się z $12$ i zostanie potęga dwójki.'
steps:
  - eq: '\log_2 12 + \log_2 \frac{4}{3}'
    op: 'Zwijamy sumę w logarytm iloczynu'
    why: 'Dodawanie wykładników potęg dwójki odpowiada mnożeniu samych liczb: $\log_2 x + \log_2 y = \log_2(x \cdot y)$.'
  - eq: '\log_2 \left(12 \cdot \frac{4}{3}\right)'
    op: 'Skracamy $12$ z mianownikiem $3$: $12 : 3 = 4$'
  - eq: '\log_2 (4 \cdot 4)'
    op: 'Mnożymy: $4 \cdot 4 = 16$'
  - eq: '\log_2 16'
    op: 'Szukamy wykładnika: $2^4 = 16$'
final: '\log_2 12 + \log_2 \frac{4}{3} = 4'
```

```reveal
title: 'Zadanie 2 – Wciąganie współczynnika przed logarytmem'
prompt: |
  Oblicz wartość wyrażenia:

  $$
  3\log_4 2 + \log_4 8
  $$
hint: 'Możesz najpierw wciągnąć trójkę do wykładnika ($3\log_4 2 = \log_4(2^3)$) i zwinąć sumę, albo policzyć oba logarytmy z osobna.'
parts:
  - label: 'Sposób 1 – z praw działań na logarytmach'
    task: '3\log_4 2 + \log_4 8'
    idea: 'Wciągamy $3$ do wykładnika, żeby przed żadnym logarytmem nie stała liczba, i zwijamy sumę w logarytm iloczynu.'
    steps:
      - eq: '3\log_4 2 + \log_4 8'
        op: 'Wciągamy $3$ do wykładnika: $3\log_4 2 = \log_4(2^3)$'
        why: '$3\log_4 2 = \log_4 2 + \log_4 2 + \log_4 2$, a z prawa iloczynu to $\log_4(2 \cdot 2 \cdot 2)$. Dopiero bez liczby z przodu można użyć wzoru na sumę.'
      - eq: '\log_4(2^3) + \log_4 8'
        op: 'Liczymy $2^3 = 8$'
      - eq: '\log_4 8 + \log_4 8'
        op: 'Zwijamy sumę w logarytm iloczynu'
        why: 'Wspólna podstawa $4$: dodanie wykładników odpowiada pomnożeniu liczb.'
      - eq: '\log_4(8 \cdot 8)'
        op: 'Mnożymy: $8 \cdot 8 = 64$'
      - eq: '\log_4 64'
        op: 'Szukamy wykładnika: $4^3 = 64$'
    final: '3\log_4 2 + \log_4 8 = 3'
  - label: 'Sposób 2 – bezpośrednio z definicji'
    task: '3\log_4 2 + \log_4 8'
    idea: 'Każdy logarytm liczymy osobno, szukając wykładnika potęgi czwórki. $2$ to pierwiastek z $4$, czyli $4^{\frac{1}{2}}$, a $8 = 2^3 = \left(4^{\frac{1}{2}}\right)^3 = 4^{\frac{3}{2}}$.'
    steps:
      - text: 'Z definicji: $\log_4 2 = \frac{1}{2}$ (bo $4^{\frac{1}{2}} = 2$) oraz $\log_4 8 = \frac{3}{2}$ (bo $4^{\frac{3}{2}} = 8$).'
        eq: '3 \cdot \frac{1}{2} + \frac{3}{2}'
        op: 'Mnożymy: $3 \cdot \frac{1}{2} = \frac{3}{2}$, potem dodajemy liczniki'
      - eq: '\frac{3}{2} + \frac{3}{2} = \frac{6}{2}'
        op: 'Skracamy ułamek'
    final: '3\log_4 2 + \log_4 8 = 3'
result: 'Oba sposoby prowadzą do tego samego wyniku: $3\log_4 2 + \log_4 8 = 3$.'
```

```reveal
title: 'Zadanie 3 – Różnica logarytmów ze współczynnikiem'
prompt: |
  Oblicz wartość wyrażenia:

  $$
  2\log_5 10 - \log_5 4
  $$
hint: 'Wciągnij liczbę $2$ do wykładnika liczby $10$, a następnie zamień różnicę logarytmów na logarytm ilorazu.'
idea: 'Najpierw wciągamy $2$ do wykładnika – wzór na różnicę działa tylko dla logarytmów bez liczby z przodu. Potem różnicę zwijamy w logarytm ilorazu.'
steps:
  - eq: '2\log_5 10 - \log_5 4'
    op: 'Wciągamy $2$ do wykładnika: $r\log_a x = \log_a(x^r)$'
    why: '$2\log_5 10 = \log_5 10 + \log_5 10 = \log_5(10 \cdot 10)$ – z prawa iloczynu.'
  - eq: '\log_5(10^2) - \log_5 4'
    op: 'Liczymy $10^2 = 100$'
  - eq: '\log_5 100 - \log_5 4'
    op: 'Zwijamy różnicę: $\log_a x - \log_a y = \log_a \frac{x}{y}$'
    why: 'Ta sama podstawa $5$; odjęcie wykładników odpowiada podzieleniu liczb.'
  - eq: '\log_5 \frac{100}{4}'
    op: 'Dzielimy: $\frac{100}{4} = 25$'
  - eq: '\log_5 25'
    op: 'Szukamy wykładnika: $5^2 = 25$'
final: '2\log_5 10 - \log_5 4 = 2'
```

```reveal
title: 'Zadanie 4 – Trzy logarytmy w jednym wyrażeniu'
prompt: |
  Oblicz wartość wyrażenia:

  $$
  \log_3 54 - \log_3 2 + \log_3 \frac{1}{9}
  $$
hint: 'Wszystkie logarytmy mają podstawę $3$. Wykonuj działania po kolei od lewej do prawej: najpierw dzielenie, potem mnożenie (albo policz ostatni logarytm od razu!).'
idea: 'Wszystkie logarytmy mają podstawę $3$. Działamy od lewej: różnicę zwijamy w logarytm ilorazu, potem sumę – w logarytm iloczynu. Na końcu argument powinien być potęgą trójki.'
steps:
  - eq: '\log_3 54 - \log_3 2 + \log_3 \frac{1}{9}'
    op: 'Zwijamy dwa pierwsze logarytmy w logarytm ilorazu'
    why: 'Dodawanie i odejmowanie wykonujemy po kolei od lewej. Odjęcie wykładników odpowiada podzieleniu liczb.'
  - eq: '\log_3 \frac{54}{2} + \log_3 \frac{1}{9}'
    op: 'Dzielimy: $\frac{54}{2} = 27$'
  - eq: '\log_3 27 + \log_3 \frac{1}{9}'
    op: 'Zwijamy sumę w logarytm iloczynu'
    why: 'Dodanie wykładników odpowiada pomnożeniu liczb. (Można też policzyć osobno: $\log_3 27 = 3$, bo $3^3 = 27$, oraz $\log_3 \frac{1}{9} = -2$, bo $3^{-2} = \frac{1}{9}$.)'
  - eq: '\log_3\left(27 \cdot \frac{1}{9}\right)'
    op: 'Mnożenie przez $\frac{1}{9}$ to dzielenie przez $9$: $27 : 9 = 3$'
  - eq: '\log_3 3'
    op: 'Szukamy wykładnika: $3^1 = 3$'
final: '\log_3 54 - \log_3 2 + \log_3 \frac{1}{9} = 1'
result: 'Sprawdzenie drugim sposobem: $3 + (-2) = 1$.'
```

```match
title: 'Dopasuj wyrażenie logarytmiczne do jego wartości'
pairs:
  - { left: '$\log_6 2 + \log_6 3$', right: '$1$' }
  - { left: '$\log_2 40 - \log_2 5$', right: '$3$' }
  - { left: '$2\log_3 9$', right: '$4$' }
  - { left: '$\log_5 \sqrt{5}$', right: '$\frac{1}{2}$' }
  - { left: '$\log_{10} 25 + \log_{10} 4$', right: '$2$' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Dlaczego dla podstawy naturalnej $a > 1$ oraz liczb $x > 0$, $y > 0$ prawdziwa jest równość $\log_a(x \cdot y) = \log_a x + \log_a y$?'
    options:
      - text: 'Bo każdy operator matematyczny można rozdzielić na iloczyn dwóch liczb.'
        feedback: 'To nieprawda – na przykład dla pierwiastka zachodzi $\sqrt{x \cdot y} = \sqrt{x} \cdot \sqrt{y}$ (mnożenie zostaje mnożeniem), a logarytm zamienia mnożenie na dodawanie właśnie dlatego, że wyjmuje wykładnik potęgi.'
      - text: 'Bo logarytm jest wykładnikiem potęgi, a przy mnożeniu potęg o tej samej podstawie wykładniki dodajemy ($a^m \cdot a^n = a^{m+n}$).'
        correct: true
      - text: 'Bo iloczyn dwóch liczb jest zawsze równy ich sumie.'
        feedback: 'Iloczyn $x \cdot y$ zazwyczaj różni się od sumy $x + y$ (np. $4 \cdot 8 = 32$, a $4 + 8 = 12$); to dopiero ich **wykładniki** przy podstawie $a$ się dodają!'
      - text: 'Bo podstawa $a$ jest liczbą naturalną większą od $1$.'
        feedback: 'Wzór działa dla każdej dozwolonej podstawy ($a > 0, a \neq 1$), a jego prawdziwość wynika bezpośrednio z prawa mnożenia potęg.'
    explanation: 'Jeśli $x = a^m$ i $y = a^n$, to $x \cdot y = a^{m+n}$. Wykładnikiem iloczynu jest więc $m + n = \log_a x + \log_a y$.'
  - question: 'Ile wynosi wartość wyrażenia $2\log_2 6 - \log_2 9$?'
    options:
      - text: '$1$'
        feedback: 'Pamiętaj, że najpierw wciągamy $2$ do wykładnika szóstki: $6^2 = 36$, a nie $2 \cdot 6 = 12$!'
      - text: '$3$'
        feedback: 'Sprawdź dzielenie: $\frac{36}{9} = 4$, a $\log_2 4 = 2$ (bo $2^2 = 4$, nie $2^3$).'
      - text: '$4$'
        feedback: 'Czwórka to wynik dzielenia $\frac{36}{9} = 4$, ale musimy jeszcze policzyć $\log_2 4 = 2$!'
      - text: '$2$'
        correct: true
    explanation: |
      Najpierw wciągamy czynnik $2$ do wykładnika liczby $6$:

      $$
      2\log_2 6 - \log_2 9 = \log_2(6^2) - \log_2 9
      $$

      Po podniesieniu $6$ do kwadratu otrzymujemy różnicę logarytmów o tej samej podstawie $2$:

      $$
      \log_2 36 - \log_2 9 = \log_2 \frac{36}{9}
      $$

      Po podzieleniu argumentów mamy $\log_2 4$, a ponieważ $2^2 = 4$, wynik wynosi:

      $$
      \log_2 4 = 2
      $$
  - question: 'Która z poniższych równości jest **FAŁSZYWA**?'
    options:
      - text: '$\log_2(4 \cdot 4) = \log_2 4 + \log_2 4$'
        feedback: 'Ta równość jest prawdziwa – to prawo logarytmu iloczynu (obie strony wynoszą $4$).'
      - text: '$\log_2(4^3) = 3\log_2 4$'
        feedback: 'Ta równość jest prawdziwa – to prawo logarytmu potęgi (obie strony wynoszą $6$).'
      - text: '$\log_2(4 + 4) = \log_2 4 + \log_2 4$'
        correct: true
      - text: '$\log_2 \frac{8}{2} = \log_2 8 - \log_2 2$'
        feedback: 'Ta równość jest prawdziwa – to prawo logarytmu ilorazu (obie strony wynoszą $2$).'
    explanation: 'Logarytm sumy nie jest sumą logarytmów! Lewa strona wynosi $\log_2 8 = 3$, natomiast prawa strona wynosi $2 + 2 = 4$.'
  - question: 'Poziom natężenia dźwięku w decybelach wyraża wzór $L = 10\log_{10}\frac{I}{I_0}$. O ile decybeli wzrośnie poziom głośności, jeśli natężenie dźwięku $I$ zwiększy się $1000$ razy?'
    options:
      - text: 'o $30\text{ dB}$'
        correct: true
      - text: 'o $10\text{ dB}$'
        feedback: 'Wzrost o $10\text{ dB}$ odpowiada $10$-krotnemu wzrostowi natężenia ($10\log_{10} 10 = 10$). Tu natężenie wzrosło $1000 = 10^3$ razy!'
      - text: 'o $100\text{ dB}$'
        feedback: 'Policz najpierw wykładnik: $\log_{10} 1000 = 3$, a następnie pomnóż przez $10$: $10 \cdot 3 = 30\text{ dB}$.'
      - text: 'o $1000\text{ dB}$'
        feedback: 'Skala decybelowa jest logarytmiczna, nie liniowa – mnożenie natężenia przez $1000$ zamienia się w dodanie $10\log_{10} 1000 = 30\text{ dB}$.'
    explanation: |
      Podstawiamy $1000I$ w miejsce $I$ i stosujemy prawo logarytmu iloczynu:

      $$
      L_{\text{nowe}} = 10\log_{10}\frac{1000I}{I_0}
      $$

      Rozbijamy logarytm na sumę:

      $$
      L_{\text{nowe}} = 10\log_{10} 1000 + 10\log_{10}\frac{I}{I_0}
      $$

      Ponieważ $\log_{10} 1000 = 3$ oraz $10\log_{10}\frac{I}{I_0} = L$, otrzymujemy:

      $$
      L_{\text{nowe}} = L + 30\text{ dB}
      $$
```

## Podsumowanie

- Prawa działań na logarytmach to **lustrzane odbicie praw potęgowania**: ponieważ logarytm jest wykładnikiem, mnożenie argumentów przechodzi w dodawanie logarytmów, dzielenie w odejmowanie, a potęgowanie w mnożenie wykładnika przez logarytm.
- Trzy wzory do stosowania w **obie strony** (dla $a > 0, a \neq 1$ oraz $x > 0, y > 0$): $\log_a(x \cdot y) = \log_a x + \log_a y$, $\log_a \frac{x}{y} = \log_a x - \log_a y$ oraz $\log_a(x^r) = r\log_a x$.
- Zanim połączysz logarytmy ze współczynnikami (np. $2\log_3 6 - \log_3 4$), **najpierw wciągnij współczynnik do wykładnika** ($\log_3 6^2$).
- Pilnuj dwóch żelaznych ograniczeń: **logarytm sumy to nie suma logarytmów** ($\log_a(x + y) \neq \log_a x + \log_a y$), a wzory działają **wyłącznie dla tej samej podstawy** i **dodatnich liczb logarytmowanych**.
- Dzięki tym własnościom wielokrotne mnożenie wielkości fizycznych (natężenia dźwięku, stężenia jonów $\text{H}^+$, amplitudy drgań sejsmicznych) przekłada się na przejrzyste, równomierne kroki dodawania na skalach decybeli, pH i magnitudy.
