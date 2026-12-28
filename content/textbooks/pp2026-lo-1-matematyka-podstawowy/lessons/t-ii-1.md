---
title: "Wyrażenia algebraiczne i wyłączanie jednomianu poza nawias"
requirements: ["II.3"]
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

To właśnie **wyrażenie algebraiczne** – zapis łączący liczby, litery (czyli **zmienne**, zastępujące dowolną wybraną liczbę) oraz znaki działań. Z takich wyrażeń korzystają arkusze kalkulacyjne, wzory w fizyce i programy komputerowe. Kiedy w miejsce zmiennej wstawisz konkretną liczbę (np. $n = 3$), otrzymujesz **wartość liczbową wyrażenia**: $35 \cdot 3 + 14 = 119\ \text{zł}$. W tej lekcji opanujesz bezbłędne podstawianie liczb ujemnych, sprawdzanie rozwiązań bez rozwiązywania równań oraz wyłączanie wspólnego czynnika przed nawias – umiejętność kluczową dla równań kwadratowych.

```recap
title: Zanim zaczniesz – trzy rzeczy, na których opiera się ta lekcja
tabs:
  - label: Kolejność działań i ukryte mnożenie
    text: |
      Zapis $3x$ oznacza $3 \cdot x$, a $2xy$ oznacza $2 \cdot x \cdot y$. Najpierw obliczamy potęgi, potem mnożenia i dzielenia, a na końcu dodawanie i odejmowanie.
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc
  - label: Potęgi liczb ujemnych
    text: |
      W zapisie $(-3)^2$ do kwadratu idzie minus razem z trójką, co daje $9$. W zapisie $-3^2$ potęgujemy tylko trójkę i dopisujemy minus, co daje $-9$.
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki
  - label: Zmienne i symbole we wzorach
    text: |
      Zmienna (np. $x$, $y$, $n$) reprezentuje liczbę, którą możemy podstawić. Klamra łącząca dwa równania oznacza, że oba warunki muszą być spełnione jednocześnie.
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-znaki-i-wzory
```

## Pułapka numer jeden: podstawianie liczby ujemnej

Wstawianie liczb dodatnich do wyrażenia zazwyczaj idzie gładko. Schody zaczynają się wtedy, gdy zmienna jest **ujemna**, np. $x = -3$. Zobacz, jak jedna para nawiasów zmienia cały wynik!

```derivation
title: 'Przykład – $x^2$ a $-x^2$ dla $x = -3$'
idea: 'Liczbę ujemną wstawiamy zawsze w nawias. Potem pilnujemy, na co działa wykładnik: w $x^2$ do kwadratu idzie całe $x$, razem z minusem, a w $-x^2$ minus stoi przed potęgą i czeka na jej wynik.'
parts:
  - label: 'a)'
    task: 'x^2 \ \text{dla} \ x = -3'
    steps:
      - eq: 'x^2 = (-3)^2'
        op: 'Mnożymy $-3$ przez samą siebie'
        why: 'Minus siedzi w nawiasie, więc idzie do kwadratu razem z trójką. Minus razy minus daje plus.'
      - eq: 'x^2 = (-3) \cdot (-3)'
    final: 'x^2 = 9'
  - label: 'b)'
    task: '-x^2 \ \text{dla} \ x = -3'
    steps:
      - eq: '-x^2 = -\left((-3)^2\right)'
        op: 'Najpierw potęga, minus na końcu'
        why: 'W zapisie $-x^2$ wykładnik działa tylko na $x$. Minus przed potęgą to mnożenie przez $-1$, a potęga wiąże mocniej niż mnożenie – więc minus zmienia znak dopiero gotowego kwadratu.'
      - eq: '-x^2 = -(9)'
    final: '-x^2 = -9'
result: 'Dla $x = -3$ mamy $x^2 = 9$, natomiast $-x^2 = -9$. Jedna para nawiasów zmienia znak wyniku.'
```

```derivation
title: 'Przykład – wartość wyrażenia dla liczby ujemnej'
task: '2x^2 - 5x + 1 \ \text{dla} \ x = -3'
idea: 'Wstawiamy $-3$ w miejsce każdego $x$ – zawsze w nawiasie – i liczymy w zwykłej kolejności: potęgi, potem mnożenia, na końcu dodawanie i odejmowanie.'
steps:
  - eq: '2x^2 - 5x + 1'
    op: 'Podstawiamy $x = -3$ w nawiasach'
    why: '$2x^2$ znaczy $2 \cdot x^2$, a $5x$ znaczy $5 \cdot x$ – między liczbą a literą stoi ukryte mnożenie. Nawias pilnuje, żeby minus był częścią liczby i poszedł do kwadratu razem z trójką.'
  - eq: '2 \cdot (-3)^2 - 5 \cdot (-3) + 1'
    op: 'Najpierw potęga: $(-3)^2 = 9$'
    why: 'Potęga to skrót mnożenia przez siebie, więc wiąże najmocniej – liczymy ją przed mnożeniem przez $2$.'
  - eq: '2 \cdot 9 - 5 \cdot (-3) + 1'
    op: 'Mnożenia: $2 \cdot 9 = 18$ i $5 \cdot (-3) = -15$'
    why: 'Plus razy minus daje minus. Wynik $-15$ zostawiamy w nawiasie, bo przed nim stoi jeszcze znak odejmowania.'
  - eq: '18 - (-15) + 1'
    op: 'Odjąć $-15$ to dodać $15$'
    why: 'Odejmowanie liczby to dodawanie liczby przeciwnej, a przeciwną do $-15$ jest $15$. Gdyby pominąć nawias wokół $-3$, łatwo byłoby błędnie policzyć $18 - 15 + 1 = 4$.'
  - eq: '18 + 15 + 1'
final: '2 \cdot (-3)^2 - 5 \cdot (-3) + 1 = 34'
```

```callout
kind: zapamietaj
title: Żelazna zasada podstawiania
text: 'Gdy podstawiasz **liczbę ujemną** (albo ułamek) w miejsce litery, **zawsze bierz ją w nawias**! Na przykład w wyrażeniu $a^2 - 3a$ dla $a = -2$ zapisz najpierw $(-2)^2 - 3 \cdot (-2)$, co daje $4 + 6$, czyli $10$. Ten jeden nawyk eliminuje większość błędów rachunkowych w całej szkole średniej.'
```

## Sprawdzanie rozwiązań bez rozwiązywania równania

Przypomnijmy krótko trzy pojęcia, które za chwilę pojawią się w przykładach:
- **Równanie** to zapis ze znakiem równości ($=$), dla którego szukamy liczb zamieniających obie strony w tę samą wartość.
- **Nierówność** to zapis ze znakiem $<, >, \le$ lub $\ge$, określający warunek bycia mniejszym albo większym.
- **Układ równań** to dwa (lub więcej) równania spięte klamrą – rozwiązaniem jest **para liczb** $(x, y)$, która spełnia wszystkie równania jednocześnie.

W zadaniach z liceum (i na maturze!) często nie musisz w ogóle rozwiązywać skomplikowanego równania, nierówności ani układu. Zamiast tego pada pytanie: *„Sprawdź, czy liczba $x = -2$ jest rozwiązaniem równania”* albo *„Sprawdź, czy para $(3, -1)$ spełnia układ równań”*.

Jak to zrobić błyskawicznie? Policz osobno **lewą stronę ($L$)** i **prawą stronę ($P$)**, podstawiając podane liczby, a potem porównaj wyniki.

### Przykład 1: Sprawdzanie w równaniu i nierówności

```derivation
title: 'Przykład 1a – czy $x = -2$ spełnia równanie?'
task: 'x^3 + 5x = -18 \ \text{dla} \ x = -2'
idea: 'Liczba jest rozwiązaniem równania, gdy po wstawieniu jej za $x$ obie strony mają tę samą wartość: $L = P$. Liczymy osobno lewą stronę i porównujemy ją z prawą.'
steps:
  - eq: 'L = (-2)^3 + 5 \cdot (-2)'
    op: 'Trzecia potęga i iloczyn: $(-2)^3 = -8$, $5 \cdot (-2) = -10$'
    why: '$(-2)^3 = (-2) \cdot (-2) \cdot (-2)$: dwa minusy dają plus, trzeci znowu zmienia znak na minus. Dlatego nieparzysta potęga liczby ujemnej jest ujemna.'
  - eq: 'L = -8 + (-10)'
    op: 'Dodajemy dwie liczby ujemne'
    why: 'Dwa długi się sumują: $8$ długu i jeszcze $10$ długu to razem $18$ długu.'
  - eq: 'L = -18'
    op: 'Porównujemy z prawą stroną $P = -18$'
final: 'L = P = -18'
result: '**Tak**, liczba $x = -2$ jest rozwiązaniem równania $x^3 + 5x = -18$.'
```

```derivation
title: 'Przykład 1b – czy $x = -2$ spełnia nierówność?'
task: '4 - 3x < 9 \ \text{dla} \ x = -2'
idea: 'Wstawiamy $-2$ za $x$, liczymy lewą stronę i sprawdzamy, czy wychodzi nierówność prawdziwa – czy lewa strona naprawdę jest mniejsza od $9$.'
steps:
  - eq: 'L = 4 - 3 \cdot (-2)'
    op: 'Mnożenie przed odejmowaniem: odjąć $3 \cdot (-2)$ to dodać $6$'
    why: '$3 \cdot (-2) = -6$, a odjęcie liczby ujemnej to dodanie liczby przeciwnej: $4 - (-6) = 4 + 6$.'
  - eq: 'L = 4 + 6 = 10'
    op: 'Porównujemy z prawą stroną $P = 9$'
    why: 'Nierówność $4 - 3x < 9$ żąda, żeby lewa strona była **mniejsza** od $9$. Tymczasem $10$ jest większe.'
final: 'L = 10 > 9 = P'
result: '**Nie**, liczba $x = -2$ nie spełnia nierówności $4 - 3x < 9$ – lewa strona wynosi $10$, a to nie jest mniej niż $9$.'
```

### Przykład 2: Sprawdzanie pary liczb w układzie równań
Aby para liczb $(x, y)$ była rozwiązaniem układu dwóch równań, musi spełniać **oba równania jednocześnie**. Jeśli zawiedzie choćby w jednym – para **nie jest** rozwiązaniem układu!

```derivation
title: 'Przykład 2 – Sprawdzanie pary (2, −3) w układzie równań'
intro: |
  Sprawdźmy, czy para $(x, y) = (2, -3)$ spełnia układ:

  $$
  \begin{cases}
  3x + y = 3 \\
  x - 2y = 5
  \end{cases}
  $$
idea: 'Para spełnia układ, gdy spełnia **oba** równania naraz. Wstawiamy $x = 2$ i $y = -3$ (w nawiasie) do każdego równania osobno i porównujemy lewą stronę z prawą.'
parts:
  - label: 'Pierwsze równanie'
    task: '3x + y = 3'
    steps:
      - eq: 'L_1 = 3 \cdot 2 + (-3)'
        op: 'Mnożenie, potem dodawanie'
        why: 'Dodać liczbę ujemną to odjąć liczbę przeciwną: $6 + (-3) = 6 - 3$.'
      - eq: 'L_1 = 6 - 3 = 3'
        op: 'Porównujemy z $P_1 = 3$'
    final: 'L_1 = P_1 = 3'
  - label: 'Drugie równanie'
    task: 'x - 2y = 5'
    steps:
      - eq: 'L_2 = 2 - 2 \cdot (-3)'
        op: 'Mnożenie przed odejmowaniem: $2 \cdot (-3) = -6$'
        why: 'Odejmujemy $-6$, a odjąć liczbę ujemną to dodać przeciwną: $2 - (-6) = 2 + 6$.'
      - eq: 'L_2 = 2 + 6 = 8'
        op: 'Porównujemy z $P_2 = 5$'
    final: 'L_2 = 8 \neq 5 = P_2'
result: 'Para $(2, -3)$ **nie jest** rozwiązaniem tego układu, mimo że spełnia pierwsze równanie – jedno równanie nie wystarcza.'
```

## Wyłączanie jednomianu poza nawias – czyli mnożenie „do tyłu”

Zanim zaczniemy, ustalmy trzy nazwy, które porządkują całą algebrę:
- **Jednomian** to pojedyncza liczba, pojedyncza litera albo ich **iloczyn** (wynik mnożenia), na przykład $7$, $x$, $-3x^2$ czy $5ab$. Jednomian nie zawiera dodawania ani odejmowania między wyrazami – wyrażenie $3x + 2$ nie jest jednomianem, lecz sumą dwóch jednomianów.
- **Współczynnik liczbowy** to liczba stojąca na początku jednomianu (np. w $6x^3$ współczynnikiem jest $6$, a **wykładnikiem** potęgi jest $3$).
- **Prawo rozdzielności mnożenia względem dodawania** mówi, że mnożenie liczby przez sumę w nawiasie daje ten sam wynik co pomnożenie każdego składnika osobno: $a(b + c) = ab + ac$.

Zobaczmy to na przykładzie. Kiedy mnożysz jednomian $3x^2$ przez wyrażenie w nawiasie $(2x - 3)$, mnożysz go przez każdy składnik (wyraz sumy) po kolei:

$$
3x^2(2x - 3) = 3x^2 \cdot 2x - 3x^2 \cdot 3
$$

Po wykonaniu obu iloczynów otrzymujemy:

$$
3x^2(2x - 3) = 6x^3 - 9x^2
$$

**Wyłączanie jednomianu poza nawias** to dokładnie ta sama operacja, tylko wykonana w odwrotną stronę. Widzisz sumę $6x^3 - 9x^2$ i szukasz największego wspólnego **czynnika** (wyrażenia, przez które dzielą się oba składniki), aby zapisać sumę jako iloczyn: $3x^2(2x - 3)$.

W tym procesie korzystamy z **NWD** (**największego wspólnego dzielnika**) – czyli największej liczby całkowitej dodatniej, przez którą bez reszty dzielą się wszystkie dane współczynniki (np. dla $6$ i $9$ jest to $3$). Po co nam ta umiejętność? Już za dwie lekcje wyłączanie przed nawias pozwoli rozwiązywać niepełne równania kwadratowe (np. $6x^3 - 9x^2 = 0$) w 5 sekund oraz skracać **ułamki algebraiczne** (ułamki zawierające litery w liczniku lub mianowniku).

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

Spójrzmy jeszcze na wzorcowe przykłady z wieloma zmiennymi i trzema składnikami:

```derivation
title: 'Przykład – wyłączanie jednomianu: dwie zmienne, trzy składniki'
idea: 'Wspólny czynnik to NWD współczynników razy każda litera, która stoi we **wszystkich** wyrazach – w najniższej potędze, w jakiej się pojawia. Dzielimy przez niego każdy wyraz, wyłączamy go przed nawias, a na koniec sprawdzamy przez wymnożenie.'
parts:
  - label: 'a) dwie zmienne'
    task: '10a^2b - 15ab^2'
    steps:
      - eq: '10a^2b - 15ab^2'
        op: 'Każdy wyraz dzielimy przez wspólny czynnik $5ab$'
        why: '$\text{NWD}(10, 15) = 5$. Litera $a$ stoi w obu wyrazach, najniżej jako $a$ (w $15ab^2$), litera $b$ – najniżej jako $b$ (w $10a^2b$). Przy dzieleniu potęg odejmujemy wykładniki: $\frac{10a^2b}{5ab} = 2a$, $\frac{15ab^2}{5ab} = 3b$.'
      - eq: '10a^2b - 15ab^2 = 5ab \cdot 2a - 5ab \cdot 3b'
        op: 'Wyłączamy $5ab$ przed nawias'
        why: 'Rozdzielność mnożenia czytana od prawej do lewej: wspólny czynnik obu iloczynów wychodzi przed nawias, a reszty zostają w środku – jak wspólny bok dwóch sklejonych prostokątów.'
    final: '10a^2b - 15ab^2 = 5ab(2a - 3b)'
  - label: 'b) trzy składniki'
    task: '8x^4 - 4x^3 + 12x^2'
    steps:
      - eq: '8x^4 - 4x^3 + 12x^2'
        op: 'Każdy wyraz dzielimy przez wspólny czynnik $4x^2$'
        why: '$\text{NWD}(8, 4, 12) = 4$, a najniższa potęga $x$ to $x^2$ – każdy wyraz ma co najmniej dwa czynniki $x$. Odejmujemy wykładniki: $\frac{8x^4}{4x^2} = 2x^2$, $\frac{4x^3}{4x^2} = x$, $\frac{12x^2}{4x^2} = 3$.'
      - eq: '8x^4 - 4x^3 + 12x^2 = 4x^2 \cdot 2x^2 - 4x^2 \cdot x + 4x^2 \cdot 3'
        op: 'Wyłączamy $4x^2$ przed nawias'
        note: 'Sprawdzenie przez wymnożenie: $4x^2 \cdot 2x^2 = 8x^4$, $4x^2 \cdot (-x) = -4x^3$ oraz $4x^2 \cdot 3 = 12x^2$.'
    final: '8x^4 - 4x^3 + 12x^2 = 4x^2(2x^2 - x + 3)'
result: 'Schemat jest zawsze ten sam: NWD współczynników razy wspólne zmienne w najniższej potędze, a potem sprawdzenie przez wymnożenie.'
```

Czasem wygodnie jest wyłączyć również **znak minus**, na przykład:

$$
-5x - 10 = -5(x + 2)
$$

Pamiętaj wtedy, że przy wyłączaniu minusa przed nawias znaki wszystkich wyrazów w środku się odwracają!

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
idea: 'Wstawiamy obie liczby ujemne w nawiasach i liczymy w zwykłej kolejności: potęgi → mnożenia → dodawanie i odejmowanie od lewej.'
steps:
  - eq: '3x^2 - 2xy + y^2'
    op: 'Wstawiamy $x = -2$ oraz $y = -5$ w nawiasach'
    why: '$2xy$ to iloczyn $2 \cdot x \cdot y$ – między literami stoi ukryte mnożenie. Nawiasy pilnują, żeby minus był częścią liczby, także przy potęgowaniu.'
  - eq: '3 \cdot (-2)^2 - 2 \cdot (-2) \cdot (-5) + (-5)^2'
    op: 'Najpierw potęgi: $(-2)^2 = 4$ i $(-5)^2 = 25$'
    why: 'Potęga wiąże najmocniej. Minus w nawiasie idzie do kwadratu, a minus razy minus daje plus – kwadrat liczby ujemnej jest dodatni.'
  - eq: '3 \cdot 4 - 2 \cdot (-2) \cdot (-5) + 25'
    op: 'Mnożenia: $3 \cdot 4 = 12$ i $2 \cdot (-2) \cdot (-5) = 20$'
    why: 'W środkowym iloczynie są dwa minusy: $(-2) \cdot (-5) = 10$, a razy $2$ daje $20$. Znak odejmowania przed tym wyrazem zostaje – odejmujemy $20$.'
  - eq: '12 - 20 + 25'
    op: 'Po kolei od lewej: $12 - 20 = -8$'
    why: 'Odejmowanie i dodawanie wykonujemy w kolejności zapisu. Od $12$ odjąć $20$ to zejść o $8$ poniżej zera.'
  - eq: '-8 + 25'
final: '3 \cdot (-2)^2 - 2 \cdot (-2) \cdot (-5) + (-5)^2 = 17'
```

```reveal
title: 'Zadanie 2: Sprawdzanie pary liczb w układzie równań'
prompt: |
  Sprawdź (bez rozwiązywania układu), czy para liczb $(x, y) = (-1, 4)$ spełnia układ równań:

  $$
  \begin{cases}
  2x + y = 2 \\
  5x + 2y = 3
  \end{cases}
  $$
hint: 'Podstaw $x = -1$ oraz $y = 4$ osobno do pierwszego i osobno do drugiego równania.'
idea: 'Para spełnia układ tylko wtedy, gdy spełnia **jednocześnie** oba równania. Wstawiamy $x = -1$ i $y = 4$ osobno do każdego równania i porównujemy lewą stronę z prawą.'
parts:
  - label: 'Pierwsze równanie'
    task: '2x + y = 2'
    steps:
      - eq: 'L_1 = 2 \cdot (-1) + 4'
        op: 'Mnożenie przed dodawaniem: $2 \cdot (-1) = -2$'
        why: 'Liczba dodatnia razy ujemna daje ujemną. Potem $-2 + 4$: od dwóch poniżej zera idziemy cztery w górę.'
      - eq: 'L_1 = -2 + 4 = 2'
        op: 'Porównujemy z $P_1 = 2$'
    final: 'L_1 = P_1 = 2'
  - label: 'Drugie równanie'
    task: '5x + 2y = 3'
    steps:
      - eq: 'L_2 = 5 \cdot (-1) + 2 \cdot 4'
        op: 'Mnożenia: $5 \cdot (-1) = -5$ i $2 \cdot 4 = 8$'
      - eq: 'L_2 = -5 + 8 = 3'
        op: 'Porównujemy z $P_2 = 3$'
    final: 'L_2 = P_2 = 3'
result: 'Ponieważ oba równania są prawdziwe jednocześnie, para $(-1, 4)$ **jest rozwiązaniem** tego układu.'
```

```reveal
title: 'Zadanie 3: Wyłączanie jednomianu i sprawdzenie'
prompt: 'Wyłącz możliwie największy wspólny jednomian poza nawias z wyrażenia $18a^3b^2 - 12a^2b^3 + 6a^2b^2$.'
hint: 'Znajdź NWD liczb $18, 12, 6$ oraz najniższą potęgę $a$ i najniższą potęgę $b$ występującą we wszystkich trzech wyrazach.'
idea: 'Wspólny jednomian to NWD współczynników razy każda litera w najniższej potędze, w jakiej stoi we wszystkich wyrazach. Dzielimy przez niego każdy wyraz, wyłączamy go przed nawias i sprawdzamy przez wymnożenie.'
steps:
  - eq: '18a^3b^2 - 12a^2b^3 + 6a^2b^2'
    op: 'Każdy wyraz dzielimy przez wspólny czynnik $6a^2b^2$'
    why: '$\text{NWD}(18, 12, 6) = 6$. Najniższa potęga $a$ to $a^2$, a najniższa potęga $b$ to $b^2$ – tyle czynników $a$ i $b$ ma każdy wyraz. Przy dzieleniu potęg odejmujemy wykładniki: $\frac{18a^3b^2}{6a^2b^2} = 3a$, $\frac{12a^2b^3}{6a^2b^2} = 2b$, $\frac{6a^2b^2}{6a^2b^2} = 1$.'
  - eq: '6a^2b^2 \cdot 3a - 6a^2b^2 \cdot 2b + 6a^2b^2 \cdot 1'
    op: 'Wyłączamy $6a^2b^2$ przed nawias'
    why: 'Rozdzielność czytana od prawej do lewej. Trzeci wyraz to cały wyłączany czynnik, więc w nawiasie zostaje $1$, a nie zero – bo $6a^2b^2 = 6a^2b^2 \cdot 1$.'
final: '18a^3b^2 - 12a^2b^3 + 6a^2b^2 = 6a^2b^2(3a - 2b + 1)'
result: 'Sprawdzenie przez wymnożenie: $6a^2b^2 \cdot 3a = 18a^3b^2$, $6a^2b^2 \cdot (-2b) = -12a^2b^3$ i $6a^2b^2 \cdot 1 = 6a^2b^2$ – wracają wszystkie trzy wyrazy z początku.'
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
        feedback: 'Uwaga na pierwszy wyraz: dla $x = -3$ mamy $-x^2 = -9$, a nie $+9$. Drugi wyraz to $4 \cdot (-3) = -12$, więc suma wynosi $-21$.'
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
        feedback: 'Pierwsze równanie działa ($3 + 2 = 5$), ale w drugim lewa strona daje $2 \cdot 3 - 2 = 4$, a nie $1$.'
      - text: '$(1, 4)$'
        feedback: 'Pierwsze równanie działa ($1 + 4 = 5$), ale w drugim lewa strona daje $2 \cdot 1 - 4 = -2$, a nie $1$.'
      - text: '$(0, 5)$'
        feedback: 'W drugim równaniu lewa strona wynosi $2 \cdot 0 - 5 = -5$, więc nie równa się $1$.'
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
        feedback: 'Uwaga na znaki: iloczyn $-3 \cdot (-4)$ wynosi $+12$, więc lewa strona to $2 + 12 = 14$.'
```

## Podsumowanie

- Obliczając wartość liczbową wyrażenia dla liczby ujemnej, **zawsze wstawiaj ją w nawias** – odróżniaj $(-3)^2 = 9$ od $-(-3)^2 = -9$.
- Aby sprawdzić, czy liczba (lub para liczb) jest rozwiązaniem równania, nierówności albo układu, wystarczy policzyć osobno lewą i prawą stronę – bez rozwiązywania równania. W układzie muszą być spełnione **wszystkie** równania jednocześnie.
- Wyłączanie jednomianu poza nawias to odwrotność mnożenia nawiasu: wybieramy **NWD współczynników** oraz **najniższe potęgi wspólnych zmiennych**.
- Gdy cały składnik jest równy wyłączonemu czynnikowi, w nawiasie zawsze zostaje **$1$** (lub $-1$).
- Każde wyłączenie poza nawias sprawdzaj w 2 sekundy przez wymnożenie w pamięci.
