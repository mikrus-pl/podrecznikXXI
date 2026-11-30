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
\log_a x = m \iff a^m = x \qquad \text{oraz} \qquad \log_a y = n \iff a^n = y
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

```steps
title: Trzy wzory logarytmiczne wyprowadzone w trzy linijki
steps:
  - icon: ✖️
    title: 'Logarytm iloczynu: mnożenie potęg dodaje wykładniki'
    text: 'Pomnóżmy $x$ przez $y$: $x \cdot y = a^m \cdot a^n = a^{m + n}$. Z definicji logarytmu wykładnik potęgi dla wyniku $x \cdot y$ wynosi dokładnie $m + n$. Ponieważ $m = \log_a x$ i $n = \log_a y$, otrzymujemy: $\log_a(x \cdot y) = \log_a x + \log_a y$.'
  - icon: ➗
    title: 'Logarytm ilorazu: dzielenie potęg odejmuje wykładniki'
    text: 'Podzielmy $x$ przez $y$: $\frac{x}{y} = \frac{a^m}{a^n} = a^{m - n}$. Wykładnik dla wyniku $\frac{x}{y}$ to dokładnie $m - n$, czyli: $\log_a \frac{x}{y} = \log_a x - \log_a y$.'
  - icon: ⬆️
    title: 'Logarytm potęgi: potęgowanie potęgi mnoży wykładniki'
    text: 'Podnieśmy $x$ do dowolnej potęgi rzeczywistej $r$: $x^r = (a^m)^r = a^{m \cdot r} = a^{r \cdot m}$. Wykładnikiem wyniku $x^r$ jest więc $r \cdot m$, czyli: $\log_a(x^r) = r \cdot \log_a x$.'
  - icon: 🪞
    title: 'Wniosek: to jedno i to samo prawo w lustrze!'
    text: 'Wzory na logarytmy nie spadły z nieba – mówią dokładnie to samo co znane z podstawówki prawa potęgowania, tylko zapisane od strony wykładników.'
done: Kto pamięta prawa potęgowania, ten zawsze odtworzy prawa logarytmów!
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

- Lewa strona: $\log_2(4 + 4) = \log_2 8 = 3$.
- Prawa strona: $\log_2 4 + \log_2 4 = 2 + 2 = 4$.

Trójka nie jest równa czwórce! Dodawanie logarytmów odpowiada **mnożeniu** ich argumentów ($\log_2 4 + \log_2 4 = \log_2(4 \cdot 4) = \log_2 16 = 4$), a dla $\log_a(x + y)$ w ogóle nie istnieje prosty wzór rozbijający.

Podobnie nie wolno mylić ilorazu dwóch logarytmów z logarytmem ilorazu:

$$
\frac{\log_2 8}{\log_2 2} = \frac{3}{1} = 3 \qquad \neq \qquad \log_2 \frac{8}{2} = \log_2 4 = 2
$$

### Pułapka 2: Różne podstawy i ujemne argumenty

Wszystkie trzy wzory działają **wyłącznie wtedy, gdy spełnione są dwa warunki**:

1. **Podstawy wszystkich łączonych logarytmów muszą być identyczne!** Nie wolno łączyć $\log_2 5 + \log_3 4$ ani w $\log_5 20$, ani w $\log_6 20$. Dlaczego? Bo w świecie potęg również nie dodajesz wykładników przy różnych podstawach – wyrażenia $2^m \cdot 3^n$ nie da się zapisać jako jednej potęgi!
2. **Liczby logarytmowane muszą być ściśle dodatnie ($x > 0$, $y > 0$).** Uważaj szczególnie na wzór z potęgą przy parzystym wykładniku: w wyrażeniu $\log_2((-4)^2)$ nie wolno bezmyślnie wyrzucić dwójki przed logarytm jako $2\log_2(-4)$, ponieważ $\log_2(-4)$ nie istnieje! Najpierw podnosisz do kwadratu: $\log_2((-4)^2) = \log_2 16 = 4$ (ogólniej: dla każdego $x \neq 0$ zachodzi $\log_a(x^2) = 2\log_a\lvert x \rvert$).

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

Oblicz $\log_6 4 + \log_6 9$.

Ani $4$, ani $9$ nie jest całkowitą potęgą liczby $6$, więc osobno obu logarytmów w pamięci nie policzysz. Ponieważ jednak mają **tę samą podstawę $6$**, używamy wzoru na logarytm iloczynu od prawej do lewej:

$$
\log_6 4 + \log_6 9 = \log_6(4 \cdot 9) = \log_6 36 = 2
$$

(Bo $6^2 = 36$.)

### Przykład 2: Wciąganie liczby stojącej przed logarytmem

Oblicz $2\log_3 6 - \log_3 4$.

Nie możesz od razu użyć wzoru na różnicę logarytmów, bo przed pierwszym logarytmem stoi czynnik $2$. Najpierw „wciągamy” dwójkę do wykładnika ($r\log_a x = \log_a(x^r)$), a dopiero potem dzielimy argumenty:

$$
\begin{aligned}
2\log_3 6 - \log_3 4 &= \log_3(6^2) - \log_3 4 \\
&= \log_3 36 - \log_3 4 \\
&= \log_3 \frac{36}{4} = \log_3 9 = 2
\end{aligned}
$$

### Przykład 3: Pierwiastki i potęgi ułamkowe

Oblicz $\log_2 \left(8\sqrt[3]{4}\right)$.

Rozbijamy logarytm iloczynu na sumę, a pierwiastek zapisujemy jako potęgę dwójki ($\sqrt[3]{4} = \sqrt[3]{2^2} = 2^{\frac{2}{3}}$):

$$
\begin{aligned}
\log_2 \left(8\sqrt[3]{4}\right) &= \log_2 8 + \log_2 \sqrt[3]{4} \\
&= \log_2(2^3) + \log_2\left(2^{\frac{2}{3}}\right) \\
&= 3 \cdot \log_2 2 + \frac{2}{3} \cdot \log_2 2 \\
&= 3 + \frac{2}{3} = \frac{11}{3}
\end{aligned}
$$

(Zauważ, że dla każdej dozwolonej podstawy $\log_a a = 1$, więc $\log_a(a^r) = r \cdot \log_a a = r$.)

### Przykład 4: Jak policzyć logarytmy z tablicy tylko dwóch wartości?

Wiadomo, że $\log_{10} 2 \approx 0{,}301$ oraz $\log_{10} 3 \approx 0{,}477$. Oblicz bez kalkulatora przybliżone wartości $\log_{10} 18$ oraz $\log_{10} 5$.

- Rozkładamy $18$ na czynniki pierwsze: $18 = 2 \cdot 9 = 2 \cdot 3^2$:

$$
\log_{10} 18 = \log_{10}(2 \cdot 3^2) = \log_{10} 2 + 2\log_{10} 3 \approx 0{,}301 + 2 \cdot 0{,}477 = 0{,}301 + 0{,}954 = 1{,}255
$$

- A skąd wziąć $\log_{10} 5$, skoro piątki nie ma w danych? Sprytny trik: $5 = \frac{10}{2}$, a $\log_{10} 10 = 1$!

$$
\log_{10} 5 = \log_{10} \frac{10}{2} = \log_{10} 10 - \log_{10} 2 \approx 1 - 0{,}301 = 0{,}699
$$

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

- **Decybele (akustyka):** poziom natężenia dźwięku wyraża wzór $L = 10\log_{10}\frac{I}{I_0}$. Gdy natężenie dźwięku $I$ wzrośnie **$100$ razy** (nowe natężenie to $100I$), z logarytmu iloczynu wynika:

$$
L_{\text{nowe}} = 10\log_{10}\frac{100I}{I_0} = 10\left(\log_{10} 100 + \log_{10}\frac{I}{I_0}\right) = 10 \cdot 2 + L = L + 20\text{ dB}
$$

  Stukrotny wzrost natężenia zawsze **dodaje** dokładnie $20\text{ dB}$, a podwojenie natężenia (dwa identyczne głośniki) dodaje $10\log_{10} 2 \approx 3\text{ dB}$.

- **Skala pH (chemia):** kwasowość roztworu opisuje wzór $\text{pH} = -\log_{10} c$, gdzie $c$ oznacza stężenie molowe jonów wodorowych. Gdy rozcieńczysz roztwór kwasu **$10$ razy** (czyli podzielisz $c$ przez $10$), z logarytmu ilorazu dostajesz:

$$
\text{pH}_{\text{nowe}} = -\log_{10}\frac{c}{10} = -\left(\log_{10} c - \log_{10} 10\right) = -\log_{10} c + 1 = \text{pH} + 1
$$

  Każde dziesięciokrotne rozcieńczenie podnosi wartość pH dokładnie o $1$.

- **Trzęsienia ziemi (magnituda):** w skali sejsmicznej wzrost magnitudy o $1$ stopień oznacza $10$-krotny wzrost amplitudy drgań gruntu. Zatem różnica o $3$ stopnie (np. między wstrząsem o magnitudzie $4$ a trzęsieniem o magnitudzie $7$) oznacza amplitudę większą aż $10^3 = 1000$ razy!

## Poćwicz samodzielnie

Spróbuj rozwiązać każde z czterech zadań na kartce, zanim odkryjesz pełne rozwiązanie.

```reveal
title: 'Zadanie 1: Zwijanie z ułamkiem'
prompt: 'Oblicz wartość wyrażenia $\log_2 12 + \log_2 \frac{4}{3}$.'
hint: 'Oba logarytmy mają podstawę $2$. Zastosuj wzór na logarytm iloczynu i skróć ułamek.'
answer: |
  Łączymy sumę logarytmów o podstawie $2$ w logarytm iloczynu:

  $\log_2 12 + \log_2 \frac{4}{3} = \log_2 \left(12 \cdot \frac{4}{3}\right) = \log_2 (4 \cdot 4) = \log_2 16 = 4$

  (ponieważ $2^4 = 16$).
```

```reveal
title: 'Zadanie 2: Wciąganie współczynnika przed logarytmem'
prompt: 'Oblicz wartość wyrażenia $3\log_4 2 + \log_4 8$.'
hint: 'Możesz najpierw wciągnąć trójkę do wykładnika ($3\log_4 2 = \log_4(2^3)$) i zwinąć sumę, albo policzyć oba logarytmy z osobna.'
answer: |
  **Sposób 1 (z praw działań na logarytmach):**
  $3\log_4 2 + \log_4 8 = \log_4(2^3) + \log_4 8 = \log_4 8 + \log_4 8 = \log_4(8 \cdot 8) = \log_4 64 = 3$, bo $4^3 = 64$.

  **Sposób 2 (bezpośrednio z definicji):**
  $\log_4 2 = \frac{1}{2}$ (bo $4^{\frac{1}{2}} = 2$) oraz $\log_4 8 = \frac{3}{2}$ (bo $4^{\frac{3}{2}} = (\sqrt{4})^3 = 8$).
  Stąd $3 \cdot \frac{1}{2} + \frac{3}{2} = \frac{6}{2} = 3$. Oba sposoby dają ten sam wynik!
```

```reveal
title: 'Zadanie 3: Różnica logarytmów ze współczynnikiem'
prompt: 'Oblicz wartość wyrażenia $2\log_5 10 - \log_5 4$.'
hint: 'Wciągnij liczbę $2$ do wykładnika liczby $10$, a następnie zamień różnicę logarytmów na logarytm ilorazu.'
answer: |
  1. Wciągamy współczynnik do wykładnika: $2\log_5 10 = \log_5(10^2) = \log_5 100$.
  2. Zwijamy różnicę w logarytm ilorazu: $\log_5 100 - \log_5 4 = \log_5 \frac{100}{4} = \log_5 25 = 2$, ponieważ $5^2 = 25$.
```

```reveal
title: 'Zadanie 4: Trzy logarytmy w jednym wyrażeniu'
prompt: 'Oblicz wartość wyrażenia $\log_3 54 - \log_3 2 + \log_3 \frac{1}{9}$.'
hint: 'Wszystkie logarytmy mają podstawę $3$. Wykonuj działania po kolei od lewej do prawej: najpierw dzielenie, potem mnożenie (albo policz ostatni logarytm od razu!).'
answer: |
  Łączymy najpierw dwa pierwsze logarytmy wzorem na iloraz:
  $\log_3 54 - \log_3 2 = \log_3 \frac{54}{2} = \log_3 27 = 3$.

  Teraz dodajemy trzeci składnik:
  - albo łącząc w iloczyn: $\log_3 27 + \log_3 \frac{1}{9} = \log_3\left(27 \cdot \frac{1}{9}\right) = \log_3 3 = 1$,
  - albo z definicji: $\log_3 \frac{1}{9} = -2$, więc $3 + (-2) = 1$.

  Odpowiedź: **$1$**.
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
    explanation: '$2\log_2 6 - \log_2 9 = \log_2(6^2) - \log_2 9 = \log_2 36 - \log_2 9 = \log_2 \frac{36}{9} = \log_2 4 = 2$.'
  - question: 'Która z poniższych równości jest **FAŁSZYWA**?'
    options:
      - text: '$\log_2(4 \cdot 4) = \log_2 4 + \log_2 4$'
        feedback: 'Ta równość jest prawdziwa – to prawo logarytmu iloczynu ($\log_2 16 = 4 = 2 + 2$).'
      - text: '$\log_2(4^3) = 3\log_2 4$'
        feedback: 'Ta równość jest prawdziwa – to prawo logarytmu potęgi ($\log_2 64 = 6 = 3 \cdot 2$).'
      - text: '$\log_2(4 + 4) = \log_2 4 + \log_2 4$'
        correct: true
      - text: '$\log_2 \frac{8}{2} = \log_2 8 - \log_2 2$'
        feedback: 'Ta równość jest prawdziwa – to prawo logarytmu ilorazu ($\log_2 4 = 2 = 3 - 1$).'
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
    explanation: '$10\log_{10}\frac{1000I}{I_0} = 10\log_{10} 1000 + 10\log_{10}\frac{I}{I_0} = 10 \cdot 3 + L = L + 30\text{ dB}$.'
```

## Podsumowanie

- Prawa działań na logarytmach to **lustrzane odbicie praw potęgowania**: ponieważ logarytm jest wykładnikiem, mnożenie argumentów przechodzi w dodawanie logarytmów, dzielenie w odejmowanie, a potęgowanie w mnożenie wykładnika przez logarytm.
- Trzy wzory do stosowania w **obie strony** (dla $a > 0, a \neq 1$ oraz $x > 0, y > 0$): $\log_a(x \cdot y) = \log_a x + \log_a y$, $\log_a \frac{x}{y} = \log_a x - \log_a y$ oraz $\log_a(x^r) = r\log_a x$.
- Zanim połączysz logarytmy ze współczynnikami (np. $2\log_3 6 - \log_3 4$), **najpierw wciągnij współczynnik do wykładnika** ($\log_3 6^2$).
- Pilnuj dwóch żelaznych ograniczeń: **logarytm sumy to nie suma logarytmów** ($\log_a(x + y) \neq \log_a x + \log_a y$), a wzory działają **wyłącznie dla tej samej podstawy** i **dodatnich liczb logarytmowanych**.
- Dzięki tym własnościom wielokrotne mnożenie wielkości fizycznych (natężenia dźwięku, stężenia jonów $\text{H}^+$, amplitudy drgań sejsmicznych) przekłada się na przejrzyste, równomierne kroki dodawania na skalach decybeli, pH i magnitudy.
