---
title: "Wyrażenia algebraiczne i wyłączanie jednomianu poza nawias"
requirements: ["II.1", "II.2"]
minutes: 45
status: szkic
goals:
  - 'obliczysz wartość liczbową wyrażenia algebraicznego dla dowolnych liczb – w szczególności bez błędów ze znakami przy podstawianiu liczb ujemnych,'
  - 'sprawdzisz, czy podana liczba spełnia równanie lub nierówność oraz czy para liczb (x, y) jest rozwiązaniem układu równań bez jego rozwiązywania,'
  - 'wyłączysz największy wspólny jednomian poza nawias jako odwrotność mnożenia nawiasu i błyskawicznie sprawdzisz poprawność swojego wyniku.'
keywords: [wyrażenie algebraiczne, wartość liczbowa wyrażenia, jednomian, wyłączanie przed nawias, rozwiązanie równania, układ równań]
---

## Przepis z pustym okienkiem zamiast liczby

Wyobraź sobie sklep internetowy z książkami: każdy egzemplarz kosztuje $35\ \text{zł}$, a dostawa kurierem zawsze $14\ \text{zł}$. Koszt zamówienia $n$ książek można zapisać jako zwięzły przepis:

$$
35n + 14
$$

To właśnie **wyrażenie algebraiczne** – połączenie liczb, liter (zmiennych) i znaków działań. Dopóki nie podasz, ile wynosi $n$, wyrażenie jest jak przepis kulinarny przed wybraniem liczby porcji. Kiedy jednak wstawisz konkretną liczbę (np. $n = 3$), otrzymujesz **wartość liczbową wyrażenia**: $35 \cdot 3 + 14 = 119\ \text{zł}$.

```callout
kind: wskazowka
title: Nie pamiętasz kolejności działań albo ukrytego znaku mnożenia?
text: 'Jeśli zastanawiasz się, dlaczego $3x$ to mnożenie, albo jak działają potęgi przy liczbach ujemnych, zajrzyj bez żadnego skrępowania do lekcji [Nawiasy, kolejność działań i ułamki bez paniki](/lekcja/pp2027-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc) oraz [Dziwne znaki i litery we wzorach: słownik języka matematyki](/lekcja/pp2027-lo-1-matematyka-podstawowy/podstawy-znaki-i-wzory).'
```

## Pułapka numer jeden: podstawianie liczby ujemnej

Wstawianie liczb dodatnich do wyrażenia zazwyczaj idzie gładko. Schody zaczynają się wtedy, gdy zmienna jest **ujemna**, np. $x = -3$. Zobacz, jak jedna para nawiasów zmienia cały wynik!

Obliczmy wartość trzech podobnych wyrażeń dla $x = -3$:
1. $x^2 = (-3)^2 = (-3) \cdot (-3) = \mathbf{9}$
2. $-x^2 = -\left((-3)^2\right) = -(9) = \mathbf{-9}$ (najpierw potęgowanie, dopiero potem minus stojący przed potęgą!)
3. $2x^2 - 5x + 1 = 2 \cdot (-3)^2 - 5 \cdot (-3) + 1 = 2 \cdot 9 - (-15) + 1 = 18 + 15 + 1 = \mathbf{34}$

Zauważ, co się stało w trzecim przykładzie przy wyrazie $-5x$: odejmowanie liczby ujemnej $-15$ zamieniło się w **dodawanie** $+15$. Gdyby pominąć nawias wokół $-3$, łatwo byłoby pomylić znaki i napisać $18 - 15 + 1 = 4$.

```callout
kind: zapamietaj
title: Żelazna zasada podstawiania
text: 'Gdy podstawiasz **liczbę ujemną** (albo ułamek) w miejsce litery, **zawsze bierz ją w nawias**! Na przykład w wyrażeniu $a^2 - 3a$ dla $a = -2$ pisz od razu $(-2)^2 - 3 \cdot (-2) = 4 + 6 = 10$. Ten jeden nawyk eliminuje większość błędów rachunkowych w całej szkole średniej.'
```

## Sprawdzanie rozwiązań bez rozwiązywania równania

W zadaniach z liceum (i na maturze!) często nie musisz w ogóle rozwiązywać skomplikowanego równania, nierówności ani układu równań. Zamiast tego pada pytanie: *„Sprawdź, czy liczba $x = -2$ jest rozwiązaniem równania”* albo *„Sprawdź, czy para $(3, -1)$ spełnia układ równań”*.

Jak to zrobić błyskawicznie? Policz osobno **lewą stronę ($L$)** i **prawą stronę ($P$)**, podstawiając podane liczby, a potem porównaj wyniki.

### Przykład 1: Sprawdzanie w równaniu i nierówności
Czy liczba $x = -2$ spełnia równanie $x^3 + 5x = -18$?
- $L = (-2)^3 + 5 \cdot (-2) = -8 + (-10) = -18$
- $P = -18$
Ponieważ $L = P$, odpowiedź brzmi: **tak, liczba $-2$ jest rozwiązaniem tego równania**.

A czy $x = -2$ spełnia nierówność $4 - 3x < 9$?
- $L = 4 - 3 \cdot (-2) = 4 + 6 = 10$
- $P = 9$
Czy $10 < 9$? **Nie!** Zatem $-2$ **nie spełnia** tej nierówności.

### Przykład 2: Sprawdzanie pary liczb w układzie równań
Aby para liczb $(x, y)$ była rozwiązaniem układu dwóch równań, musi spełniać **oba równania jednocześnie**. Jeśli zawiedzie choćby w jednym – para **nie jest** rozwiązaniem układu!

Sprawdźmy, czy para $(x, y) = (2, -3)$ spełnia układ:
$$
\begin{cases}
3x + y = 3 \\
x - 2y = 5
\end{cases}
$$
- Pierwsze równanie: $L_1 = 3 \cdot 2 + (-3) = 6 - 3 = 3 = P_1$. Zgadza się!
- Drugie równanie: $L_2 = 2 - 2 \cdot (-3) = 2 + 6 = 8 \neq 5 = P_2$. Nie zgadza się!

Wniosek: para $(2, -3)$ **nie jest** rozwiązaniem tego układu, mimo że spełnia pierwsze równanie.

## Wyłączanie jednomianu poza nawias – czyli mnożenie „do tyłu”

Pamiętasz prawo rozdzielności mnożenia względem dodawania? Kiedy mnożysz jednomian przez sumę w nawiasie, mnożysz go przez każdy składnik po kolei:

$$
3x^2(2x - 3) = 3x^2 \cdot 2x - 3x^2 \cdot 3 = 6x^3 - 9x^2
$$

**Wyłączanie jednomianu poza nawias** to dokładnie ta sama operacja, tylko wykonana **w odwrotną stronę**: widzisz sumę $6x^3 - 9x^2$ i pytasz: *„Co wspólnego siedzi w obu wyrazach, żeby dało się to wyciągnąć przed nawias?”* (czyli zapisać wyrażenie jako iloczyn!).

Po co nam ta umiejętność? Już za dwie lekcje zobaczysz, że dzięki wyłączaniu przed nawias rozwiązujesz równania kwadratowe (np. $6x^3 - 9x^2 = 0$) w 5 sekund i błyskawicznie skracasz ułamki algebraiczne.

```scene
model: matematyka/wylaczanie-przed-nawias
title: Wyłączanie przed nawias = sklejanie prostokątów
caption: 'Każdy składnik sumy to prostokąt. Wspólny bok (po lewej) wychodzi przed nawias, a drugie boki trafiają do nawiasu. Przy jednomianach rysunek jest tabelką – nie w skali.'
height: 460
controls:
  - id: przyklad
    label: Przykład
    type: choice
    value: liczby
    options:
      - { value: liczby, label: prostokąty w skali }
      - { value: 4x2+4x, label: '4x² + 4x' }
      - { value: 6x3-9x2, label: '6x³ − 9x²' }
      - { value: 10a2b-15ab2, label: '10a²b − 15ab²' }
      - { value: 8x4-4x3+12x2, label: '8x⁴ − 4x³ + 12x²' }
      - { value: -5x-10, label: '−5x − 10' }
  - { id: etap, label: Etap, type: slider, min: 0, max: 4, step: 1, value: 0 }
  - { id: a, label: 'Wspólny bok a', type: slider, min: 1, max: 6, step: 1, value: 4 }
  - { id: b, label: 'Bok b', type: slider, min: 1, max: 6, step: 1, value: 3 }
  - { id: c, label: 'Bok c', type: slider, min: 1, max: 6, step: 1, value: 5 }
  - { id: litery, label: Podpisy literami, type: toggle, value: false }
steps:
  - title: Dwa prostokąty
    text: 'Prostokąt $4 \times 3$ i prostokąt $4 \times 5$. Razem mają $4 \cdot 3 + 4 \cdot 5 = 12 + 20 = 32$ kratki.'
    focus: skladniki
    state: { przyklad: liczby, etap: 0, a: 4, b: 3, c: 5, litery: false }
  - title: Wspólny bok
    text: 'Oba prostokąty mają bok tej samej długości: $4$. To jest **wspólny czynnik** obu iloczynów.'
    focus: wspolny-czynnik
    state: { przyklad: liczby, etap: 2, a: 4, b: 3, c: 5, litery: false }
  - title: Sklejamy
    text: 'Dosuwamy prostokąty do siebie: powstaje jeden prostokąt o bokach $4$ i $3 + 5$. Stąd $4 \cdot 3 + 4 \cdot 5 = 4 \cdot (3 + 5) = 32$. Zmień suwaki – sklejenie działa zawsze.'
    state: { przyklad: liczby, etap: 4, a: 4, b: 3, c: 5, litery: false }
  - title: To samo literami
    text: 'Dla dowolnych długości: $ab + ac = a(b + c)$. Wyłączanie przed nawias to prawo rozdzielności czytane od prawej do lewej.'
    focus: zapis
    state: { przyklad: liczby, etap: 4, a: 4, b: 3, c: 5, litery: true }
  - title: 'Jednomiany: tabelka'
    text: 'Teraz $6x^3 - 9x^2$. Ujemnego pola nie narysujemy w skali, więc rysujemy **tabelkę** w tym samym układzie. Boki są nieznane – szukamy wspólnego.'
    focus: skladniki
    state: { przyklad: 6x3-9x2, etap: 0 }
  - title: Wspólny bok 3x²
    text: '$\text{NWD}(6, 9) = 3$, a z $x^3$ i $x^2$ zabieramy najniższą potęgę $x^2$. Wspólny bok to $3x^2$.'
    focus: wspolny-czynnik
    state: { przyklad: 6x3-9x2, etap: 2 }
  - title: Drugie boki
    text: 'Drugi bok = pole : wspólny bok. $\frac{6x^3}{3x^2} = 2x$ oraz $\frac{-9x^2}{3x^2} = -3$. Minus zostaje przy trójce.'
    focus: nawias
    state: { przyklad: 6x3-9x2, etap: 3 }
  - title: Sklejenie i sprawdzenie
    text: 'Jeden prostokąt: $6x^3 - 9x^2 = 3x^2(2x - 3)$. Sprawdzenie: $3x^2 \cdot 2x = 6x^3$ i $3x^2 \cdot (-3) = -9x^2$.'
    state: { przyklad: 6x3-9x2, etap: 4 }
parts:
  - id: zapis
    name: Zapis
    text: 'Suma u góry; od etapu „do nawiasu” – także iloczyn, który z niej powstaje.'
  - id: wspolny-czynnik
    name: Wspólny czynnik
    text: 'Bok wspólny dla wszystkich prostokątów. To on wychodzi przed nawias: NWD współczynników razy wspólne litery w najniższej potędze.'
  - id: skladniki
    name: Składniki sumy
    text: 'Każdy wyraz sumy to jeden prostokąt (jego „pole”). Różowa przerywana ramka – wyraz ze znakiem minus.'
  - id: nawias
    name: Drugie boki – nawias
    text: 'Drugi bok prostokąta = wyraz podzielony przez wspólny czynnik. Po sklejeniu ich suma to zawartość nawiasu.'
  - id: sprawdzenie
    name: Sprawdzenie
    text: 'Wymnażamy wspólny czynnik przez każdy wyraz nawiasu – musi wrócić dokładnie suma z początku.'
```

```steps
title: Wyłączanie jednomianu poza nawias w 4 prostych krokach
steps:
  - icon: 1️⃣
    title: Znajdź NWD współczynników liczbowych
    text: 'Spójrz na liczby stojące przed literami w $6x^3 - 9x^2$. Największy wspólny dzielnik liczb $6$ i $9$ to $3$. Zatem przed nawias wychodzi liczba $3$.'
  - icon: 2️⃣
    title: Wybierz wspólne litery w NAJNIŻSZEJ potędze
    text: 'W obu wyrazach występuje litera $x$: raz jako $x^3$, raz jako $x^2$. Z obu da się zabrać co najwyżej $x^2$ (z $x^2$ nie zabierzesz $x^3$!). Wspólny jednomian to więc $3x^2$.'
  - icon: 3️⃣
    title: Podziel każdy wyraz przez wyłączony jednomian
    text: 'Do nawiasu trafia to, co zostaje po podzieleniu: $\frac{6x^3}{3x^2} = 2x$ oraz $\frac{-9x^2}{3x^2} = -3$. Otrzymujemy $3x^2(2x - 3)$.'
  - icon: 4️⃣
    title: Zrób 2-sekundowe sprawdzenie przez wymnożenie!
    text: 'Wymnóż w pamięci: $3x^2 \cdot 2x = 6x^3$ oraz $3x^2 \cdot (-3) = -9x^2$. Odzyskany został dokładnie początkowy napis – masz $100\%$ pewności, że wynik jest poprawny.'
done: Ten sam schemat działa dla dwóch, trzech i większej liczby składników!
```

```callout
kind: uwaga
title: Nie gub jedynki w nawiasie!
text: 'Co zostanie, gdy z wyrażenia $4x^2 + 4x$ wyłączysz przed nawias cały jednomian $4x$? Pierwszy wyraz daje $\frac{4x^2}{4x} = x$, a drugi daje $\frac{4x}{4x} = \mathbf{1}$ (nie zero!). Dlatego poprawny zapis to $4x(x + 1)$. Sprawdź przez wymnożenie: gdyby w nawiasie zabrakło $+1$, wynik dałby samo $4x^2$ – zniknąłby drugi składnik!'
```

```scene
model: matematyka/wylaczanie-przed-nawias
title: Jedynka, trzy składniki i minus przed nawiasem
caption: Wybierz przykład i przesuwaj etap od 0 do 4. Tabelka nie jest w skali – liczy się układ boków.
height: 460
controls:
  - id: przyklad
    label: Przykład
    type: choice
    value: 4x2+4x
    options:
      - { value: liczby, label: prostokąty w skali }
      - { value: 4x2+4x, label: '4x² + 4x' }
      - { value: 6x3-9x2, label: '6x³ − 9x²' }
      - { value: 10a2b-15ab2, label: '10a²b − 15ab²' }
      - { value: 8x4-4x3+12x2, label: '8x⁴ − 4x³ + 12x²' }
      - { value: -5x-10, label: '−5x − 10' }
  - { id: etap, label: Etap, type: slider, min: 0, max: 4, step: 1, value: 0 }
steps:
  - title: Gdzie jest jedynka?
    text: 'Z $4x^2 + 4x$ wyłączamy $4x$. Drugi bok drugiego prostokąta to $\frac{4x}{4x} = 1$ – nie zero!'
    focus: nawias
    state: { przyklad: 4x2+4x, etap: 3 }
  - title: 4x(x + 1)
    text: 'Bez jedynki w nawiasie drugi prostokąt by zniknął. Sprawdzenie przez wymnożenie oddaje oba składniki.'
    state: { przyklad: 4x2+4x, etap: 4 }
  - title: Dwie litery
    text: 'W $10a^2b - 15ab^2$: $\text{NWD}(10, 15) = 5$, z liter $a$ i $b$ bierzemy najniższe potęgi. Wspólny bok to $5ab$.'
    focus: wspolny-czynnik
    state: { przyklad: 10a2b-15ab2, etap: 2 }
  - title: 5ab(2a − 3b)
    text: 'Drugie boki: $2a$ i $-3b$. Po sklejeniu: $10a^2b - 15ab^2 = 5ab(2a - 3b)$.'
    state: { przyklad: 10a2b-15ab2, etap: 4 }
  - title: Trzy składniki
    text: 'Trzy prostokąty, ten sam wspólny bok $4x^2$: $8x^4 - 4x^3 + 12x^2 = 4x^2(2x^2 - x + 3)$.'
    state: { przyklad: 8x4-4x3+12x2, etap: 4 }
  - title: Wyłączamy minus
    text: 'Z $-5x - 10$ wyłączamy $-5$. Dzielenie przez liczbę ujemną odwraca znaki: w nawiasie jest $x + 2$, czyli $-5(x + 2)$.'
    state: { przyklad: -5x-10, etap: 4 }
parts:
  - id: zapis
    name: Zapis
    text: 'Suma u góry; od etapu „do nawiasu” – także iloczyn, który z niej powstaje.'
  - id: wspolny-czynnik
    name: Wspólny czynnik
    text: 'Bok wspólny dla wszystkich prostokątów. To on wychodzi przed nawias: NWD współczynników razy wspólne litery w najniższej potędze.'
  - id: skladniki
    name: Składniki sumy
    text: 'Każdy wyraz sumy to jeden prostokąt (jego „pole”). Różowa przerywana ramka – wyraz ze znakiem minus.'
  - id: nawias
    name: Drugie boki – nawias
    text: 'Drugi bok prostokąta = wyraz podzielony przez wspólny czynnik. Po sklejeniu ich suma to zawartość nawiasu.'
  - id: sprawdzenie
    name: Sprawdzenie
    text: 'Wymnażamy wspólny czynnik przez każdy wyraz nawiasu – musi wrócić dokładnie suma z początku.'
```

Spójrzmy jeszcze na dwa wzorcowe przykłady z wieloma zmiennymi i trzema składnikami:
- $10a^2b - 15ab^2 = 5ab(2a - 3b)$ (NWD z $10$ i $15$ to $5$; z $a^2$ i $a$ najniższa potęga to $a$; z $b$ i $b^2$ najniższa to $b$).
- $8x^4 - 4x^3 + 12x^2 = 4x^2(2x^2 - x + 3)$ (sprawdzenie: $4x^2 \cdot 2x^2 = 8x^4$, $4x^2 \cdot (-x) = -4x^3$, $4x^2 \cdot 3 = 12x^2$).
- Czasem wygodnie jest wyłączyć również **znak minus**, np. $-5x - 10 = -5(x + 2)$. Pamiętaj wtedy, że przy wyłączaniu minusa przed nawias znaki wszystkich wyrazów w środku się odwracają!

## Ćwiczenia i fiszki

```match
title: Połącz wyrażenie z jego postacią po wyłączeniu największego wspólnego czynnika
pairs:
  - { left: '$6x^3 - 9x^2$', right: '$3x^2(2x - 3)$' }
  - { left: '$5x^2 + 5x$', right: '$5x(x + 1)$' }
  - { left: '$12a^2b - 8ab^2$', right: '$4ab(3a - 2b)$' }
  - { left: '$-4x^2 - 12x$', right: '$-4x(x + 3)$' }
  - { left: '$14y^3 - 7y^2 + 7y$', right: '$7y(2y^2 - y + 1)$' }
```

```reveal
title: 'Zadanie 1: Wartość liczbowa dla ujemnych danych'
prompt: 'Oblicz wartość wyrażenia $3x^2 - 2xy + y^2$ dla $x = -2$ oraz $y = -5$.'
hint: 'Wstaw każdą liczbę ujemną w osobnym nawiasie i pilnuj kolejności: najpierw potęgi, potem mnożenia, na końcu dodawanie i odejmowanie.'
answer: 'Podstawiamy w nawiasach: $3 \cdot (-2)^2 - 2 \cdot (-2) \cdot (-5) + (-5)^2$. Obliczamy potęgi i iloczyn: $(-2)^2 = 4$, $(-5)^2 = 25$, a $2 \cdot (-2) \cdot (-5) = 20$. Podstawiamy wyniki: $3 \cdot 4 - 20 + 25 = 12 - 20 + 25 = 17$. Wartość wyrażenia wynosi **$17$**.'
```

```reveal
title: 'Zadanie 2: Sprawdzanie pary liczb w układzie równań'
prompt: 'Sprawdź (bez rozwiązywania układu), czy para liczb $(x, y) = (-1, 4)$ spełnia układ równań: $\begin{cases} 2x + y = 2 \\ 5x + 2y = 3 \end{cases}$'
hint: 'Podstaw $x = -1$ oraz $y = 4$ osobno do pierwszego i osobno do drugiego równania.'
answer: 'Pierwsze równanie: $L_1 = 2 \cdot (-1) + 4 = -2 + 4 = 2$, a $P_1 = 2$ (zgadza się!). Drugie równanie: $L_2 = 5 \cdot (-1) + 2 \cdot 4 = -5 + 8 = 3$, a $P_2 = 3$ (też się zgadza!). Ponieważ oba równania są prawdziwe jednocześnie, para $(-1, 4)$ **jest rozwiązaniem** tego układu.'
```

```reveal
title: 'Zadanie 3: Wyłączanie jednomianu z ułamkiem w głowie i sprawdzenie'
prompt: 'Wyłącz możliwie największy wspólny jednomian poza nawias z wyrażenia $18a^3b^2 - 12a^2b^3 + 6a^2b^2$.'
hint: 'Znajdź NWD liczb $18, 12, 6$ oraz najniższą potęgę $a$ i najniższą potęgę $b$ występującą we wszystkich trzech wyrazach.'
answer: 'NWD liczb $18, 12, 6$ to $6$. Najniższa potęga litery $a$ to $a^2$, a litery $b$ to $b^2$. Wyłączamy więc $6a^2b^2$: $18a^3b^2 - 12a^2b^3 + 6a^2b^2 = 6a^2b^2(3a - 2b + 1)$. Nie zapomnij o $+1$ na końcu nawiasu! Szybkie wymnożenie potwierdza, że wszystkie trzy składniki wracają dokładnie na swoje miejsce.'
```

```flashcards
title: Szybka powtórka pułapek algebraicznych
cards:
  - { front: 'Ile wynosi $-x^2$ dla $x = -4$?', back: '$-16$, ponieważ najpierw liczymy $(-4)^2 = 16$, a potem dopisujemy minus stojący przed potęgą.' }
  - { front: 'Co trafia do nawiasu na miejscu wyrazu identycznego z wyłączonym jednomianem (np. $7x$ w $7x^2 + 7x$)?', back: 'Liczba $1$ (z odpowiednim znakiem), bo $\frac{7x}{7x} = 1$. Wynik: $7x(x + 1)$.' }
  - { front: 'Kiedy para $(x, y)$ jest rozwiązaniem układu dwóch równań?', back: 'Wtedy i tylko wtedy, gdy po podstawieniu zamienia **oba** równania w równości prawdziwe.' }
  - { front: 'Jaką potęgę wspólnej zmiennej wyłączamy poza nawias?', back: 'Zawsze **najniższą** potęgę występującą we wszystkich składnikach sumy.' }
```

## Sprawdź się

```quiz
title: Sprawdź się – wyrażenia algebraiczne i wyłączanie przed nawias
questions:
  - question: 'Ile wynosi wartość wyrażenia $-x^2 + 4x$ dla $x = -3$?'
    options:
      - text: '$-21$'
        correct: true
      - text: '$-3$'
        feedback: 'Uwaga na pierwszy wyraz: $-x^2$ dla $x = -3$ to $-((-3)^2) = -9$, a nie $+9$. Dalej $-9 + 4 \cdot (-3) = -9 - 12 = -21$.'
      - text: '$3$'
        feedback: 'Sprawdź oba znaki: $-(-3)^2 = -9$, a $4 \cdot (-3) = -12$. Razem $-9 - 12 = -21$.'
      - text: '$21$'
        feedback: 'Oba składniki są ujemne: $-9$ oraz $-12$, więc ich suma musi być ujemna.'
  - question: 'Który zapis jest poprawnym wyłączeniem największego wspólnego czynnika z wyrażenia $9x^3 - 3x^2$?'
    options:
      - text: '$3x^2(3x - 1)$'
        correct: true
      - text: '$3x^2(3x)$'
        feedback: 'Po wymnożeniu $3x^2 \cdot 3x = 9x^3$ zniknąłby drugi wyraz $-3x^2$! Brakuje $-1$ w nawiasie.'
      - text: '$3x(3x^2 - x)$'
        feedback: 'To poprawne przekształcenie, ale w nawiasie nadal siedzi wspólny czynnik $x$ – nie jest to największy wspólny jednomian.'
      - text: '$9x^2(x - 3)$'
        feedback: 'Wymnóż na próbę: $9x^2 \cdot (-3) = -27x^2$, a potrzebujemy $-3x^2$.'
  - question: 'Dla której pary liczb spełnione są oba równania układu $\begin{cases} x + y = 5 \\ 2x - y = 1 \end{cases}$?'
    options:
      - text: '$(2, 3)$'
        correct: true
      - text: '$(3, 2)$'
        feedback: 'Pierwsze równanie działa ($3 + 2 = 5$), ale w drugim $2 \cdot 3 - 2 = 4 \neq 1$.'
      - text: '$(1, 4)$'
        feedback: 'Pierwsze równanie działa ($1 + 4 = 5$), ale w drugim $2 \cdot 1 - 4 = -2 \neq 1$.'
      - text: '$(0, 5)$'
        feedback: 'W drugim równaniu $2 \cdot 0 - 5 = -5 \neq 1$.'
  - question: 'Co otrzymasz po wyłączeniu czynnika $-2a$ poza nawias z wyrażenia $-6a^2 + 4a$?'
    options:
      - text: '$-2a(3a - 2)$'
        correct: true
      - text: '$-2a(3a + 2)$'
        feedback: 'Wymnóż: $-2a \cdot (+2) = -4a$, a w zadaniu mamy $+4a$. Wyłączenie minusa zmienia znak na przeciwny!'
      - text: '$-2a(-3a + 2)$'
        feedback: 'Wymnóż: $-2a \cdot (-3a) = +6a^2$, a w zadaniu mamy $-6a^2$.'
  - question: 'Czy liczba $x = -4$ spełnia nierówność $2 - 3x > 15$?'
    options:
      - text: 'Nie, ponieważ lewa strona wynosi $14$, a $14 > 15$ jest fałszem.'
        correct: true
      - text: 'Tak, ponieważ lewa strona wynosi $14$, a $14 < 15$.'
        feedback: 'W nierówności stoi znak większości $>$, a nie mniejszości $<$!'
      - text: 'Nie, ponieważ lewa strona wynosi $-10$.'
        feedback: 'Uwaga na znaki: $2 - 3 \cdot (-4) = 2 - (-12) = 2 + 12 = 14$.'
```

## Podsumowanie

- Obliczając wartość liczbową wyrażenia dla liczby ujemnej, **zawsze wstawiaj ją w nawias** – odróżniaj $x^2 = (-3)^2 = 9$ od $-x^2 = -9$.
- Aby sprawdzić, czy liczba (lub para liczb) jest rozwiązaniem równania, nierówności albo układu, wystarczy policzyć osobno lewą i prawą stronę – bez rozwiązywania równania. W układzie muszą być spełnione **wszystkie** równania jednocześnie.
- Wyłączanie jednomianu poza nawias to odwrotność mnożenia nawiasu: wybieramy **NWD współczynników** oraz **najniższe potęgi wspólnych zmiennych**.
- Gdy cały składnik jest równy wyłączonemu czynnikowi, w nawiasie zawsze zostaje **$1$** (lub $-1$).
- Każde wyłączenie poza nawias sprawdzaj w 2 sekundy przez wymnożenie w pamięci.
