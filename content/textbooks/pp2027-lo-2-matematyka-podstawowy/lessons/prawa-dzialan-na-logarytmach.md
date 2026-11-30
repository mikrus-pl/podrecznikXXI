---
title: "Logarytm iloczynu, ilorazu i potęgi: jak logarytm zamienia mnożenie w dodawanie?"
requirements: ["I.4"]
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

Zanim na biurkach pojawiły się kalkulatory elektroniczne, astronomowie (jak Johannes Kepler), nawigatorzy na oceanach oraz inżynierowie misji Apollo musieli codziennie mnożyć i dzielić liczby o ośmiu albo dziesięciu cyfrach. Jedna pomyłka w mnożeniu pisemnym mogła kosztować rozbity statek lub nietrafioną orbitę.

Przez ponad 350 lat ludzkość radziła sobie z tym dzięki **tablicom logarytmicznym i suwakom logarytmicznym**. Dlaczego logarytmy zrewolucjonizowały naukę? Ponieważ dokonują niezwykłej zamiany:

- **trudne mnożenie** zamieniają w zwykłe **dodawanie**,
- **dzielenie** zamieniają w **odejmowanie**,
- **potęgowanie i pierwiastkowanie** zamieniają w zwykłe **mnożenie**!

Ta sama zasada rządzi dzisiaj w akustyce, chemii i sejsmologii. Kiedy obok jednego głośnika włączysz drugi identyczny (czyli **mnożysz** natężenie dźwięku przez $2$), głośność w decybelach wcale się nie podwaja – tylko **dodaje się** zawsze tyle samo (około $+3\text{ dB}$). Zobaczmy, skąd bierze się ta magia!

## Lustrzane odbicie praw potęgowania

Z wcześniejszej lekcji o logarytmach pamiętasz jedno zdanie, które wyjaśnia wszystko: **logarytm to szukany wykładnik potęgi.**

Dla podstawy naturalnej $a > 1$ (a ogólniej dla każdej dozwolonej podstawy $a > 0$, $a \neq 1$) oraz liczb dodatnich $x > 0$, $y > 0$ oznaczmy oba wykładniki literami $m$ i $n$:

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
title: 'Wyprowadzenie trzech praw działań na logarytmach z praw potęgowania'
intro: 'Przyjmujemy $a > 0$, $a \neq 1$, $x > 0$, $y > 0$ oraz $x = a^m$, $y = a^n$, czyli $m = \log_a x$ i $n = \log_a y$.'
steps:
  - label: 'Prawo 1 – Logarytm iloczynu'
    text: 'Mnożymy liczby $x$ i $y$, zapisując je jako potęgi o podstawie $a$:'
    eq: 'x \cdot y = a^m \cdot a^n'
    op: 'Dodajemy wykładniki przy mnożeniu potęg o tej samej podstawie'
    why: 'Z prawa potęgowania $a^m \cdot a^n = a^{m + n}$ mnożenie potęg o wspólnej podstawie $a$ sprowadza się do dodania ich wykładników.'
  - eq: 'x \cdot y = a^{m + n}'
    op: 'Zapisujemy wykładnik za pomocą definicji logarytmu'
    why: 'Równość $a^{m + n} = x \cdot y$ oznacza z definicji, że wykładnik $m + n$ jest logarytmem przy podstawie $a$ z liczby $x \cdot y$.'
  - eq: '\log_a(x \cdot y) = m + n'
    op: 'Podstawiamy $m = \log_a x$ oraz $n = \log_a y$'
    why: 'Wracamy do pierwotnych oznaczeń, aby otrzymać gotowy wzór wyrażony wyłącznie przez $x$ i $y$.'
  - eq: '\log_a(x \cdot y) = \log_a x + \log_a y'
  - label: 'Prawo 2 – Logarytm ilorazu'
    text: 'Dzielimy liczbę $x$ przez $y$, zapisując obie jako potęgi o podstawie $a$:'
    eq: '\frac{x}{y} = \frac{a^m}{a^n}'
    op: 'Odejmujemy wykładniki przy dzieleniu potęg o tej samej podstawie'
    why: 'Z prawa potęgowania $\frac{a^m}{a^n} = a^{m - n}$ iloraz potęg o tej samej podstawie daje potęgę o wykładniku równym różnicy wykładników.'
  - eq: '\frac{x}{y} = a^{m - n}'
    op: 'Korzystamy z definicji logarytmu i podstawiamy $m = \log_a x$, $n = \log_a y$'
    why: 'Skoro podstawa $a$ podniesiona do wykładnika $m - n$ daje $\frac{x}{y}$, to ten wykładnik jest równy $\log_a \frac{x}{y}$.'
  - eq: '\log_a \frac{x}{y} = \log_a x - \log_a y'
  - label: 'Prawo 3 – Logarytm potęgi'
    text: 'Podnosimy liczbę $x$ do dowolnej potęgi rzeczywistej $r$:'
    eq: 'x^r = (a^m)^r'
    op: 'Mnożymy wykładniki przy potęgowaniu potęgi'
    why: 'Z prawa potęgowania $(a^m)^r = a^{m \cdot r} = a^{r \cdot m}$ potęgowanie potęgi sprowadza się do pomnożenia wykładników.'
  - eq: 'x^r = a^{r \cdot m}'
    op: 'Korzystamy z definicji logarytmu i podstawiamy $m = \log_a x$'
    why: 'Wykładnikiem, do którego trzeba podnieść $a$, aby dostać $x^r$, jest iloczyn $r \cdot m$.'
  - eq: '\log_a(x^r) = r \cdot \log_a x'
result: 'Wzory na logarytmy nie spadły z nieba – mówią dokładnie to samo co znane z podstawówki prawa potęgowania, tylko zapisane od strony wykładników. Kto pamięta prawa potęgowania, ten zawsze odtworzy prawa logarytmów!'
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
title: 'Kontrprzykład: dlaczego log₂(4 + 4) ≠ log₂ 4 + log₂ 4'
steps:
  - label: 'Lewa strona'
    eq: '\log_2(4 + 4)'
    op: 'Dodajemy liczby wewnątrz nawiasu'
    why: 'Najpierw obliczamy sumę $4 + 4 = 8$, która stanowi argument logarytmu.'
  - eq: '\log_2 8'
    op: 'Wyznaczamy wartość z definicji logarytmu'
    why: 'Ponieważ $2^3 = 8$, szukany wykładnik wynosi $3$.'
  - eq: '3'
  - label: 'Prawa strona'
    eq: '\log_2 4 + \log_2 4'
    op: 'Obliczamy każdy logarytm osobno'
    why: 'Ponieważ $2^2 = 4$, każdy ze składników ma wartość $2$.'
  - eq: '2 + 2'
    op: 'Dodajemy otrzymane wykładniki'
    why: 'Suma dwóch dwójek wynosi $4$.'
  - eq: '4'
result: 'Trójka nie jest równa czwórce ($3 \neq 4$). Dodawanie logarytmów odpowiada **mnożeniu** ich argumentów ($\log_2 4 + \log_2 4 = \log_2 16$, czyli $4$), a dla $\log_a(x + y)$ w ogóle nie istnieje prosty wzór rozbijający.'
```

Podobnie nie wolno mylić ilorazu dwóch logarytmów z logarytmem ilorazu. Dla $x = 8$, $y = 2$ oraz podstawy $2$:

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
title: 'Przykład 1 – Obliczenie log₆ 4 + log₆ 9'
intro: 'Ani $4$, ani $9$ nie jest całkowitą potęgą liczby $6$, więc osobno obu logarytmów w pamięci nie policzysz. Wykorzystaj wspólną podstawę $6$.'
steps:
  - eq: '\log_6 4 + \log_6 9'
    op: 'Łączymy sumę logarytmów wzorem $\log_a x + \log_a y = \log_a(x \cdot y)$'
    why: 'Oba logarytmy mają tę samą podstawę $6$, więc prawo logarytmu iloczynu pozwala zamienić dodawanie logarytmów na mnożenie argumentów.'
  - eq: '\log_6(4 \cdot 9)'
    op: 'Wykonujemy mnożenie w argumencie'
    why: 'Upraszczamy iloczyn $4 \cdot 9$, aby sprawdzić, czy jest potęgą podstawy $6$.'
  - eq: '\log_6 36'
    op: 'Obliczamy logarytm z definicji'
    why: 'Szukamy wykładnika $k$, dla którego $6^k = 36$. Ponieważ $6^2 = 36$, wykładnik wynosi $2$.'
  - eq: '2'
result: 'Wartość wyrażenia wynosi $\log_6 4 + \log_6 9 = 2$.'
```

### Przykład 2: Wciąganie liczby stojącej przed logarytmem

```derivation
title: 'Przykład 2 – Obliczenie 2 log₃ 6 − log₃ 4'
intro: 'Nie można od razu użyć wzoru na różnicę logarytmów, bo przed pierwszym logarytmem stoi współczynnik $2$.'
steps:
  - eq: '2\log_3 6 - \log_3 4'
    op: 'Wciągamy czynnik $2$ do wykładnika: $r\log_a x = \log_a(x^r)$'
    why: 'Wzór na różnicę logarytmów wymaga współczynników równych $1$ przed oboma logarytmami, więc najpierw przenosimy $2$ do potęgi argumentu.'
  - eq: '\log_3(6^2) - \log_3 4'
    op: 'Obliczamy potęgę $6^2$'
    why: 'Podniesienie $6$ do kwadratu daje $36$, co ułatwi kolejne dzielenie.'
  - eq: '\log_3 36 - \log_3 4'
    op: 'Łączymy różnicę wzorem na logarytm ilorazu'
    why: 'Oba logarytmy mają tę samą podstawę $3$ i współczynniki $1$, więc odejmowanie logarytmów przechodzi w dzielenie argumentów.'
  - eq: '\log_3 \frac{36}{4}'
    op: 'Dzielimy argumenty w ułamku'
    why: 'Skrócenie ułamka $\frac{36}{4}$ daje liczbę $9$, która jest całkowitą potęgą trójki.'
  - eq: '\log_3 9'
    op: 'Obliczamy logarytm z definicji'
    why: 'Ponieważ $3^2 = 9$, szukany wykładnik wynosi $2$.'
  - eq: '2'
result: 'Wartość wyrażenia wynosi $2\log_3 6 - \log_3 4 = 2$.'
```

### Przykład 3: Pierwiastki i potęgi ułamkowe

```derivation
title: 'Przykład 3 – Obliczenie log₂(8 ∛4)'
intro: 'Zapisujemy argument jako iloczyn potęg o podstawie $2$, wykorzystując wzory na logarytm iloczynu i logarytm potęgi.'
steps:
  - eq: '\log_2\left(8\sqrt[3]{4}\right)'
    op: 'Rozbijamy logarytm iloczynu na sumę logarytmów'
    why: 'Oddzielenie czynnika $8$ od pierwiastka $\sqrt[3]{4}$ pozwala przekształcić każdą część osobno.'
  - eq: '\log_2 8 + \log_2 \sqrt[3]{4}'
    op: 'Zapisujemy $8$ i $\sqrt[3]{4}$ jako potęgi liczby $2$'
    why: 'Mamy $8 = 2^3$ oraz $4 = 2^2$, więc pierwiastek trzeciego stopnia $\sqrt[3]{2^2}$ zapisujemy jako potęgę o wykładniku ułamkowym $2^{\frac{2}{3}}$.'
  - eq: '\log_2(2^3) + \log_2\left(2^{\frac{2}{3}}\right)'
    op: 'Wyciągamy wykładniki przed logarytmy'
    why: 'Ze wzoru $\log_a(x^r) = r \cdot \log_a x$ wykładniki $3$ i $\frac{2}{3}$ przechodzą jako czynniki przed znak logarytmu.'
  - eq: '3 \cdot \log_2 2 + \frac{2}{3} \cdot \log_2 2'
    op: 'Podstawiamy $\log_2 2 = 1$'
    why: 'Dla każdej dozwolonej podstawy zachodzi $\log_a a = 1$, ponieważ $a^1 = a$.'
  - eq: '3 + \frac{2}{3}'
    op: 'Dodajemy liczbę całkowitą i ułamek'
    why: 'Zapisujemy $3$ jako $\frac{9}{3}$ i dodajemy liczniki: $9 + 2 = 11$.'
  - eq: '\frac{11}{3}'
result: 'Wartość wyrażenia wynosi $\log_2\left(8\sqrt[3]{4}\right) = \frac{11}{3}$. Warto zapamiętać przydatny skrót: dla każdej dozwolonej podstawy $\log_a(a^r) = r$.'
```

### Przykład 4: Jak policzyć logarytmy z tablicy tylko dwóch wartości?

Wiadomo, że $\log_{10} 2 \approx 0{,}301$ oraz $\log_{10} 3 \approx 0{,}477$. Oblicz bez kalkulatora przybliżone wartości $\log_{10} 18$ oraz $\log_{10} 5$.

```derivation
title: 'Przykład 4a – Przybliżenie log₁₀ 18 z rozkładu na czynniki'
intro: 'Rozkładamy liczbę $18$ na czynniki pierwsze: $18 = 2 \cdot 9$, czyli $18 = 2 \cdot 3^2$.'
steps:
  - eq: '\log_{10} 18'
    op: 'Zastępujemy $18$ iloczynem $2 \cdot 3^2$'
    why: 'W zadaniu znamy wyłącznie logarytmy z $2$ i $3$, dlatego musimy wyrazić $18$ przez te dwie liczby.'
  - eq: '\log_{10}(2 \cdot 3^2)'
    op: 'Rozbijamy logarytm iloczynu na sumę logarytmów'
    why: 'Wzór $\log_{10}(x \cdot y) = \log_{10} x + \log_{10} y$ oddziela czynnik $2$ od potęgi $3^2$.'
  - eq: '\log_{10} 2 + \log_{10}(3^2)'
    op: 'Wyciągamy wykładnik $2$ przed drugi logarytm'
    why: 'Z prawa logarytmu potęgi $\log_{10}(3^2)$ jest równe $2\log_{10} 3$.'
  - eq: '\log_{10} 2 + 2\log_{10} 3'
    op: 'Podstawiamy przybliżenia $\log_{10} 2 \approx 0{,}301$ i $\log_{10} 3 \approx 0{,}477$'
    why: 'W miejsce znanych logarytmów wstawiamy wartości z tablicy; od tego miejsca równość staje się przybliżeniem.'
  - eq: '\approx 0{,}301 + 2 \cdot 0{,}477'
    op: 'Mnożymy $2 \cdot 0{,}477$'
    why: 'Zgodnie z kolejnością działań najpierw wykonujemy mnożenie, otrzymując $0{,}954$.'
  - eq: '0{,}301 + 0{,}954'
    op: 'Dodajemy oba składniki'
    why: 'Obliczamy końcową sumę przybliżeń.'
  - eq: '1{,}255'
result: 'Przybliżona wartość wynosi $\log_{10} 18 \approx 1{,}255$.'
```

A skąd wziąć $\log_{10} 5$, skoro piątki nie ma w danych? Używamy sprytnego zapisu: $5 = \frac{10}{2}$, korzystając z tego, że $\log_{10} 10 = 1$!

```derivation
title: 'Przykład 4b – Przybliżenie log₁₀ 5 przez iloraz 10/2'
steps:
  - eq: '\log_{10} 5'
    op: 'Zapisujemy liczbę $5$ jako iloraz $\frac{10}{2}$'
    why: 'Logarytm dziesiętny z $10$ znamy dokładnie ($\log_{10} 10 = 1$), a $\log_{10} 2$ mamy w danych zadania.'
  - eq: '\log_{10} \frac{10}{2}'
    op: 'Rozbijamy logarytm ilorazu na różnicę logarytmów'
    why: 'Dzielenie argumentów zamienia się w odejmowanie logarytmów o tej samej podstawie $10$.'
  - eq: '\log_{10} 10 - \log_{10} 2'
    op: 'Podstawiamy $\log_{10} 10 = 1$ oraz $\log_{10} 2 \approx 0{,}301$'
    why: 'Zastępujemy oba logarytmy ich wartościami liczbowymi.'
  - eq: '\approx 1 - 0{,}301'
    op: 'Wykonujemy odejmowanie'
    why: 'Obliczamy końcową różnicę.'
  - eq: '0{,}699'
result: 'Przybliżona wartość wynosi $\log_{10} 5 \approx 0{,}699$.'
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

- **Decybele (akustyka):** poziom natężenia dźwięku wyraża wzór $L = 10\log_{10}\frac{I}{I_0}$. Zobaczmy, co się stanie, gdy natężenie dźwięku $I$ wzrośnie **$100$ razy** (nowe natężenie to $100I$):

```derivation
title: 'Decybele – wpływ 100-krotnego wzrostu natężenia dźwięku'
steps:
  - eq: 'L_{\text{nowe}} = 10\log_{10}\frac{100I}{I_0}'
    op: 'Rozbijamy logarytm iloczynu $100 \cdot \frac{I}{I_0}$ na sumę logarytmów'
    why: 'Ułamek $\frac{100I}{I_0}$ można zapisać jako iloczyn $100 \cdot \frac{I}{I_0}$, dzięki czemu oddzielimy stały czynnik $100$ od początkowego stosunku $\frac{I}{I_0}$.'
  - eq: 'L_{\text{nowe}} = 10\left(\log_{10} 100 + \log_{10}\frac{I}{I_0}\right)'
    op: 'Opuszczamy nawias i wstawiamy $\log_{10} 100 = 2$'
    why: 'Mnożymy oba składniki w nawiasie przez $10$ i korzystamy z tego, że $10^2 = 100$.'
  - eq: 'L_{\text{nowe}} = 10 \cdot 2 + 10\log_{10}\frac{I}{I_0}'
    op: 'Rozpoznajemy pierwotny poziom $L = 10\log_{10}\frac{I}{I_0}$'
    why: 'Drugi składnik to dokładnie początkowy poziom natężenia dźwięku $L$, a $10 \cdot 2$ wynosi $20$.'
  - eq: 'L_{\text{nowe}} = L + 20\text{ dB}'
result: 'Stukrotny wzrost natężenia dźwięku zawsze **dodaje** dokładnie $20\text{ dB}$, a podwojenie natężenia (dwa identyczne głośniki) dodaje $10\log_{10} 2 \approx 3\text{ dB}$.'
```

- **Skala pH (chemia):** kwasowość roztworu opisuje wzór $\text{pH} = -\log_{10} c$, gdzie $c$ oznacza stężenie molowe jonów wodorowych. Sprawdźmy, co dzieje się po **$10$-krotnym rozcieńczeniu** roztworu kwasu (nowe stężenie to $\frac{c}{10}$):

```derivation
title: 'Skala pH – wpływ 10-krotnego rozcieńczenia roztworu kwasu'
steps:
  - eq: '\text{pH}_{\text{nowe}} = -\log_{10}\frac{c}{10}'
    op: 'Rozbijamy logarytm ilorazu na różnicę logarytmów'
    why: 'Pamiętamy o nawiasie za znakiem minus, aby poprawnie zmienić znaki obu składników.'
  - eq: '\text{pH}_{\text{nowe}} = -\left(\log_{10} c - \log_{10} 10\right)'
    op: 'Opuszczamy nawias i podstawiamy $\log_{10} 10 = 1$'
    why: 'Minus przed nawiasem zamienia $-\log_{10} 10$ na $+\log_{10} 10$, czyli $+1$.'
  - eq: '\text{pH}_{\text{nowe}} = -\log_{10} c + 1'
    op: 'Zastępujemy $-\log_{10} c$ pierwotną wartością $\text{pH}$'
    why: 'Pierwszy składnik jest dokładnie równy początkowemu $\text{pH}$ roztworu.'
  - eq: '\text{pH}_{\text{nowe}} = \text{pH} + 1'
result: 'Każde dziesięciokrotne rozcieńczenie roztworu kwasu podnosi wartość $\text{pH}$ dokładnie o $1$.'
```

- **Trzęsienia ziemi (magnituda):** w skali sejsmicznej wzrost magnitudy o $1$ stopień oznacza $10$-krotny wzrost amplitudy drgań gruntu. Zatem różnica o $3$ stopnie (np. między wstrząsem o magnitudzie $4$ a trzęsieniem o magnitudzie $7$) oznacza amplitudę większą aż $10^3 = 1000$ razy!

## Poćwicz samodzielnie

Spróbuj rozwiązać każde z czterech zadań na kartce, zanim odkryjesz pełne rozwiązanie.

```reveal
title: 'Zadanie 1 – Zwijanie z ułamkiem'
prompt: |
  Oblicz wartość wyrażenia:

  $$
  \log_2 12 + \log_2 \frac{4}{3}
  $$
hint: 'Oba logarytmy mają podstawę $2$. Zastosuj wzór na logarytm iloczynu i skróć ułamek.'
steps:
  - eq: '\log_2 12 + \log_2 \frac{4}{3}'
    op: 'Łączymy sumę logarytmów w logarytm iloczynu'
    why: 'Oba logarytmy mają tę samą podstawę $2$, więc dodawanie logarytmów zamieniamy na mnożenie ich argumentów.'
  - eq: '\log_2 \left(12 \cdot \frac{4}{3}\right)'
    op: 'Skracamy $12$ przez $3$ wewnątrz nawiasu'
    why: 'Dzielenie $12$ przez $3$ daje $4$, dzięki czemu pozbywamy się ułamka.'
  - eq: '\log_2 (4 \cdot 4)'
    op: 'Mnożymy czynniki w argumencie'
    why: 'Otrzymujemy liczbę $16$, która jest potęgą podstawy $2$.'
  - eq: '\log_2 16'
    op: 'Wyznaczamy wartość z definicji logarytmu'
    why: 'Ponieważ $2^4 = 16$, szukany wykładnik wynosi $4$.'
  - eq: '4'
result: 'Wartość wyrażenia wynosi $\log_2 12 + \log_2 \frac{4}{3} = 4$.'
```

```reveal
title: 'Zadanie 2 – Wciąganie współczynnika przed logarytmem'
prompt: |
  Oblicz wartość wyrażenia:

  $$
  3\log_4 2 + \log_4 8
  $$
hint: 'Możesz najpierw wciągnąć trójkę do wykładnika ($3\log_4 2 = \log_4(2^3)$) i zwinąć sumę, albo policzyć oba logarytmy z osobna.'
steps:
  - label: 'Sposób 1 – Z praw działań na logarytmach'
    eq: '3\log_4 2 + \log_4 8'
    op: 'Wciągamy czynnik $3$ do wykładnika pierwszego argumentu'
    why: 'Aby połączyć logarytmy wzorem na iloczyn, oba muszą mieć współczynnik $1$ przed znakiem logarytmu.'
  - eq: '\log_4(2^3) + \log_4 8'
    op: 'Obliczamy potęgę $2^3 = 8$'
    why: 'Upraszczamy argument pierwszego logarytmu.'
  - eq: '\log_4 8 + \log_4 8'
    op: 'Łączymy sumę w logarytm iloczynu'
    why: 'Wspólna podstawa $4$ pozwala pomnożyć argumenty: $8 \cdot 8$.'
  - eq: '\log_4(8 \cdot 8)'
    op: 'Wykonujemy mnożenie $8 \cdot 8$'
    why: 'Liczba $64$ jest całkowitą potęgą czwórki ($4^3 = 64$).'
  - eq: '\log_4 64'
    op: 'Wyznaczamy wykładnik z definicji logarytmu'
    why: 'Ponieważ $4^3 = 64$, wartością logarytmu jest $3$.'
  - eq: '3'
  - label: 'Sposób 2 – Bezpośrednio z definicji logarytmu'
    text: 'Wyznaczamy osobno oba logarytmy: $\log_4 2 = \frac{1}{2}$ (bo $4^{\frac{1}{2}} = 2$) oraz $\log_4 8 = \frac{3}{2}$ (bo $4^{\frac{3}{2}} = 8$).'
    eq: '3 \cdot \frac{1}{2} + \frac{3}{2}'
    op: 'Mnożymy i dodajemy ułamki o wspólnym mianowniku $2$'
    why: 'Oba składniki mają ten sam mianownik, więc dodajemy liczniki: $3 + 3 = 6$.'
  - eq: '\frac{6}{2}'
    op: 'Skracamy ułamek'
    why: 'Iloraz $6$ przez $2$ daje wynik $3$.'
  - eq: '3'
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
steps:
  - label: 'Krok 1 – Wciągnięcie współczynnika do wykładnika'
    eq: '2\log_5 10 - \log_5 4'
    op: 'Stosujemy wzór $r\log_a x = \log_a(x^r)$ dla pierwszego składnika'
    why: 'Bez usunięcia współczynnika $2$ sprzed logarytmu nie możemy zastosować wzoru na różnicę logarytmów.'
  - eq: '\log_5(10^2) - \log_5 4'
    op: 'Obliczamy potęgę $10^2$'
    why: 'Kwadrat liczby $10$ wynosi $100$.'
  - label: 'Krok 2 – Zamiana różnicy na logarytm ilorazu'
    eq: '\log_5 100 - \log_5 4'
    op: 'Łączymy różnicę wzorem $\log_a x - \log_a y = \log_a \frac{x}{y}$'
    why: 'Oba logarytmy mają podstawę $5$, więc odejmowanie logarytmów zamienia się w dzielenie ich argumentów.'
  - eq: '\log_5 \frac{100}{4}'
    op: 'Dzielimy $100$ przez $4$'
    why: 'Otrzymujemy liczbę $25$, czyli kwadrat podstawy $5$.'
  - eq: '\log_5 25'
    op: 'Obliczamy wartość z definicji logarytmu'
    why: 'Ponieważ $5^2 = 25$, szukany wykładnik to $2$.'
  - eq: '2'
result: 'Wartość wyrażenia wynosi $2\log_5 10 - \log_5 4 = 2$.'
```

```reveal
title: 'Zadanie 4 – Trzy logarytmy w jednym wyrażeniu'
prompt: |
  Oblicz wartość wyrażenia:

  $$
  \log_3 54 - \log_3 2 + \log_3 \frac{1}{9}
  $$
hint: 'Wszystkie logarytmy mają podstawę $3$. Wykonuj działania po kolei od lewej do prawej: najpierw dzielenie, potem mnożenie (albo policz ostatni logarytm od razu!).'
steps:
  - label: 'Krok 1 – Połączenie dwóch pierwszych logarytmów'
    eq: '\log_3 54 - \log_3 2 + \log_3 \frac{1}{9}'
    op: 'Zamieniamy różnicę dwóch pierwszych logarytmów na logarytm ilorazu'
    why: 'Wszystkie składniki mają podstawę $3$; zaczynamy od lewej strony, dzieląc $54$ przez $2$.'
  - eq: '\log_3 \frac{54}{2} + \log_3 \frac{1}{9}'
    op: 'Wykonujemy dzielenie $\frac{54}{2}$'
    why: 'Otrzymujemy liczbę $27$, która łatwo skróci się z mianownikiem $9$.'
  - label: 'Krok 2 – Połączenie z trzecim logarytmem'
    eq: '\log_3 27 + \log_3 \frac{1}{9}'
    op: 'Łączymy sumę logarytmów w logarytm iloczynu'
    why: 'Możemy pomnożyć argumenty $27 \cdot \frac{1}{9}$ (albo policzyć każdy składnik osobno: $\log_3 27 = 3$ i $\log_3 \frac{1}{9} = -2$).'
  - eq: '\log_3\left(27 \cdot \frac{1}{9}\right)'
    op: 'Skracamy iloczyn w nawiasie'
    why: 'Dzielenie $27$ przez $9$ daje dokładnie $3$.'
  - eq: '\log_3 3'
    op: 'Korzystamy z własności $\log_a a = 1$'
    why: 'Ponieważ $3^1 = 3$, logarytm o podstawie $3$ z liczby $3$ wynosi $1$.'
  - eq: '1'
result: 'Wartość wyrażenia wynosi $1$. (Sprawdzenie z definicji: $3 + (-2) = 1$.)'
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
