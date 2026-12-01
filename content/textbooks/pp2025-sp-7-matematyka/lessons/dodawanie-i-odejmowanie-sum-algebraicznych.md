---
title: "Dodawanie i odejmowanie sum algebraicznych: uwaga na minus przed nawiasem"
requirements: ["kl7-8.IV.2"]
minutes: 45
status: szkic
goals:
  - 'intuicyjnie wyjaśnisz, dlaczego odjęcie sumy w nawiasie zmienia znak każdego wyrazu w środku,'
  - 'poprawnie opuścisz nawiasy poprzedzone znakiem plus lub minus,'
  - 'dodasz i odejmiesz sumy algebraiczne złożone z kilku jednomianów o współczynnikach całkowitych,'
  - 'zapiszesz i uprościsz wyrażenia opisujące różnicę wielkości lub brakujący bok figury.'
keywords: [suma algebraiczna, opuszczanie nawiasów, minus przed nawiasem, dodawanie sum, odejmowanie sum, redukcja]
---

## Zagadka z kuponem rabatowym

Masz w portfelu $50\ \text{zł}$. Kupujesz grę planszową, której cena z metki wynosi $a$ złotych, ale używasz kuponu rabatowego na $b$ złotych. Za cały pakiet płacisz więc $(a - b)$ złotych. Ile pieniędzy zostanie w Twoim portfelu?

Możemy to zapisać jako:
$$
50 - (a - b)
$$

Teraz wyobraź sobie tę transakcję w dwóch krokach:
1. Najpierw płacisz pełną cenę z metki – z portfela znika $a$ złotych (masz $50 - a$).
2. Zaraz potem kasjerka realizuje Twój kupon rabatowy i **oddaje** Ci $b$ złotych z powrotem (do portfela wraca $+b$)!

Zatem w portfelu zostaje dokładnie:
$$
50 - (a - b) = 50 - a + b
$$

Sprawdźmy na konkretnych liczbach! Niech gra kosztuje $a = 30\ \text{zł}$, a rabat wynosi $b = 10\ \text{zł}$. Cena po rabacie to $30 - 10 = 20\ \text{zł}$, więc z $50\ \text{zł}$ zostaje $50 - 20 = 30\ \text{zł}$. Policzmy według naszego zapisu po opuszczeniu nawiasu:
$$
50 - 30 + 10 = 30\ \text{zł}
$$
Zgadza się co do złotówki! Gdybyśmy po opuszczeniu nawiasu nie zmienili minusa przed $b$ na plus, wyszłoby $50 - 30 - 10 = 10\ \text{zł}$ – zamiast dostać rabat, zapłacilibyśmy o $10\ \text{zł}$ więcej!

## Dwie proste zasady opuszczania nawiasów

```scene
model: matematyka/kafelek-algebry-nawiasy
title: Plus i minus przed nawiasem
caption: 'Pasek to $x$, kwadracik to $1$. Niebieski kafelek jest dodatni, różowy z przerywaną ramką – ujemny. Minus przed nawiasem odwraca kolor każdego kafelka w środku.'
height: 440
params: { przyklad: minus-nawias, etap: 0 }
controls:
  - id: przyklad
    label: Przykład
    type: choice
    options:
      - { value: plus-nawias, label: '+(3x − 5)' }
      - { value: minus-nawias, label: '−(3x − 5)' }
steps:
  - title: Plus przed nawiasem
    text: 'W nawiasie trzy dodatnie paski i pięć ujemnych kwadracików: $+(3x - 5)$.'
    state: { przyklad: plus-nawias, etap: 0 }
  - title: Nic się nie zmienia
    text: 'Plus zostawia paczkę bez zmian: nawias znika, kolory zostają. $+(3x - 5) = 3x - 5$.'
    state: { przyklad: plus-nawias, etap: 1 }
  - title: Minus przed nawiasem
    text: 'Ta sama paczka, ale z minusem: $-(3x - 5)$. Minus zabiera **całą** paczkę.'
    state: { przyklad: minus-nawias, etap: 0 }
  - title: Każdy kafelek zmienia kolor
    text: 'Paski stają się ujemne, kwadraciki dodatnie – także pierwszy wyraz, przed którym nie było znaku: $-(3x - 5) = -3x + 5$.'
    state: { przyklad: minus-nawias, etap: 1 }
parts:
  - id: nawias
    name: Znak przed nawiasem
    text: 'Plus niczego nie zmienia. Minus odwraca znak każdego wyrazu w nawiasie.'
  - id: kafelki
    name: Kafelki
    text: 'Kolor kafelka to znak wyrazu.'
  - id: zapis
    name: Zapis
    text: 'Wyrażenie z nawiasem, a po etapie „opuść nawiasy” – bez nawiasu.'
  - id: ruchy
    name: Przyciski
    text: 'Opuszczenie nawiasu albo krok wstecz.'
```

Ta intuicja daje nam dwie żelazne reguły dodawania i odejmowania sum algebraicznych:

```callout
kind: zapamietaj
title: Jak bezpiecznie opuścić nawias?
text: |-
  **1. Plus przed nawiasem (lub brak znaku na początku wyrażenia):** opuszczamy nawias, **nie zmieniając żadnego znaku** w środku:

  $$
  +(a - b + c) = +a - b + c
  $$

  **2. Minus przed nawiasem:** opuszczamy nawias wraz z minusem przed nim, **zmieniając znak KAŻDEGO wyrazu wewnątrz na przeciwny** (plus na minus, minus na plus):

  $$
  -(a - b + c) = -a + b - c
  $$
```

Zwróć szczególną uwagę na **pierwszy wyraz wewnątrz nawiasu**, jeśli nie ma przed nim zapisanego znaku – na przykład w zapisie $-(3x - 5)$. Przed $3x$ kryje się niewidzialny plus ($+3x$). Gdy więc zmieniamy znaki każdego wyrazu w środku, dostajemy:
$$
-(3x - 5) = -3x + 5
$$

## Dodawanie i odejmowanie sum – cztery przykłady krok po kroku

Po opuszczeniu nawiasów zostaje nam już tylko znajoma z poprzedniej lekcji **redukcja wyrazów podobnych**!

```scene
model: matematyka/kafelek-algebry-nawiasy
title: Nawiasy, rodziny, wynik
caption: 'Kwadrat $x^2$, pasek $x$, kwadracik $1$; różowy kafelek jest ujemny. Etapy: opuszczamy nawiasy, zbieramy te same kafelki, pary przeciwne znikają.'
height: 460
params: { przyklad: dwa-nawiasy, etap: 0 }
controls:
  - id: przyklad
    label: Przykład
    type: choice
    options:
      - { value: dwa-nawiasy, label: '−(x² − 4x + 3) − (−2x² + x − 5)' }
      - { value: trojkat, label: '(7x + 5) − (2x + 1) − (3x − 2)' }
steps:
  - title: Dwa nawiasy z minusami
    text: 'Przed każdym nawiasem stoi minus: $-(x^2 - 4x + 3) - (-2x^2 + x - 5)$.'
    state: { przyklad: dwa-nawiasy, etap: 0 }
  - title: Odwracamy kolory
    text: 'W obu nawiasach każdy kafelek zmienia kolor: $-x^2 + 4x - 3 + 2x^2 - x + 5$.'
    state: { przyklad: dwa-nawiasy, etap: 1 }
  - title: Rodziny
    text: 'Zbieramy te same kafelki: $(-x^2 + 2x^2) + (4x - x) + (-3 + 5)$.'
    state: { przyklad: dwa-nawiasy, etap: 2 }
  - title: Pary dają zero
    text: 'Dodatni i ujemny kafelek tego samego kształtu znikają razem.'
    state: { przyklad: dwa-nawiasy, etap: 3 }
  - title: Wynik
    text: 'Zostaje $x^2 + 3x + 2$.'
    state: { przyklad: dwa-nawiasy, etap: 4 }
  - title: Brakujący bok trójkąta
    text: 'Od obwodu $7x + 5$ odejmujemy oba znane boki – każdy w nawiasie, bo odejmujemy **cały** bok.'
    state: { przyklad: trojkat, etap: 0 }
  - title: Trzeci bok
    text: 'Dwa minusy odwracają kolory w dwóch nawiasach. Po redukcji trzeci bok ma długość $2x + 6$.'
    state: { przyklad: trojkat, etap: 4 }
parts:
  - id: nawias
    name: Minus przed nawiasem
    text: 'Odwraca kolor (znak) każdego kafelka w swoim nawiasie.'
  - id: kafelki
    name: Kafelki
    text: 'Kliknij kafelek – podświetlą się wszystkie wyrazy podobne.'
  - id: zapis
    name: Zapis
    text: 'Wyrażenie w bieżącym etapie.'
  - id: ruchy
    name: Przyciski
    text: 'Następny etap albo krok wstecz.'
```

```derivation
title: 'Przykład 1 – Dodawanie sum algebraicznych'
task: '(3x - 5y + 2) + (-x + 4y - 7)'
idea: 'Plus przed nawiasem niczego nie zmienia – dodajemy po prostu wszystkie wyrazy z nawiasu. Po opuszczeniu nawiasów redukujemy wyrazy podobne: osobno $x$, osobno $y$, osobno liczby.'
steps:
  - eq: '(3x - 5y + 2) + (-x + 4y - 7)'
    op: 'Opuszczamy oba nawiasy bez zmiany znaków'
    why: 'Dodać całą sumę to dodać po kolei każdy jej wyraz – z jego własnym znakiem. Przed pierwszym nawiasem stoi niewidzialny plus, a przed drugim wyraźny plus.'
  - eq: '3x - 5y + 2 - x + 4y - 7'
    op: 'Grupujemy wyrazy podobne rodzinami'
    why: 'Składniki sumy wolno przestawiać, byle każdy zabrał ze sobą swój znak – na przykład $-x$ idzie do rodziny $x$ razem z minusem.'
  - eq: '(3x - x) + (-5y + 4y) + (2 - 7)'
    op: 'Redukujemy współczynniki w każdej rodzinie'
    why: 'Przy $-x$ stoi niewidzialne $-1$, więc $3 - 1 = 2$. Dalej $-5 + 4 = -1$, czyli $-y$, oraz $2 - 7 = -5$.'
final: '(3x - 5y + 2) + (-x + 4y - 7) = 2x - y - 5'
```

```derivation
title: 'Przykład 2 – Odejmowanie sum algebraicznych'
task: '(4a - 3b + 1) - (2a - 5b + 6)'
idea: 'Minus przed nawiasem oznacza, że odejmujemy całą sumę – każdy jej wyraz. Dlatego po opuszczeniu nawiasu każdy wyraz z niego zmienia znak (jak przy kuponie: odjęcie rabatu to oddanie pieniędzy). Potem redukujemy wyrazy podobne.'
steps:
  - eq: '(4a - 3b + 1) - (2a - 5b + 6)'
    op: 'Pierwszy nawias opuszczamy bez zmian, a w drugim zmieniamy wszystkie trzy znaki'
    why: 'Odejmujemy $2a$, odejmujemy $6$ – i odejmujemy $-5b$, a odjąć $-5b$ to dodać $5b$. Stąd $+2a \to -2a$, $-5b \to +5b$ oraz $+6 \to -6$.'
  - eq: '4a - 3b + 1 - 2a + 5b - 6'
    op: 'Grupujemy wyrazy podobne'
    why: 'Zbieramy osobno rodzinę $a$, rodzinę $b$ i same liczby – każdy wyraz razem ze swoim znakiem.'
  - eq: '(4a - 2a) + (-3b + 5b) + (1 - 6)'
    op: 'Redukujemy współczynniki: $4 - 2 = 2$, $-3 + 5 = 2$, $1 - 6 = -5$'
final: '(4a - 3b + 1) - (2a - 5b + 6) = 2a + 2b - 5'
```

```derivation
title: 'Przykład 3 – Dwa nawiasy z minusami'
task: '-(x^2 - 4x + 3) - (-2x^2 + x - 5)'
idea: 'Gdy oba nawiasy poprzedza minus, zmieniamy znak każdego wyrazu w każdym z nich. Uwaga na pierwszy wyraz w nawiasie bez znaku – stoi przed nim niewidzialny plus.'
steps:
  - eq: '-(x^2 - 4x + 3) - (-2x^2 + x - 5)'
    op: 'Zmieniamy znak każdego wyrazu w obu nawiasach'
    why: 'Przed $x^2$ w pierwszym nawiasie stoi niewidzialny plus, więc zmienia się w $-x^2$. W drugim nawiasie odejmujemy liczby ujemne: $-(-2x^2) = +2x^2$ i $-(-5) = +5$ – odjęcie liczby ujemnej to dodanie.'
  - eq: '-x^2 + 4x - 3 + 2x^2 - x + 5'
    op: 'Zbieramy wyrazy podobne rodzinami'
    why: 'Osobno kwadraty $x^2$, osobno wyrazy z $x$, osobno same liczby – każdy wyraz ze swoim znakiem.'
  - eq: '(-x^2 + 2x^2) + (4x - x) + (-3 + 5)'
    op: 'Redukujemy współczynniki w każdej grupie'
    why: 'Przy $-x^2$ i $-x$ stoją niewidzialne $-1$: $-1 + 2 = 1$, $4 - 1 = 3$, a $-3 + 5 = 2$.'
final: '-(x^2 - 4x + 3) - (-2x^2 + x - 5) = x^2 + 3x + 2'
```

```derivation
title: 'Przykład 4 – Zastosowanie w geometrii: brakujący bok trójkąta'
intro: 'Obwód trójkąta wynosi $7x + 5$, a dwa jego boki mają długości $2x + 1$ oraz $3x - 2$.'
task: '(7x + 5) - (2x + 1) - (3x - 2)'
idea: 'Obwód to suma trzech boków, więc trzeci bok to obwód bez dwóch znanych boków. Każdy odejmowany bok bierzemy w nawias, bo odejmujemy go w całości.'
steps:
  - eq: '(7x + 5) - (2x + 1) - (3x - 2)'
    op: 'Opuszczamy nawiasy, zmieniając znaki w obu odejmowanych sumach'
    why: 'Odejmujemy całe boki: $-(2x + 1) = -2x - 1$, a $-(3x - 2) = -3x + 2$ – odjęcie $-2$ to dodanie $2$.'
  - eq: '7x + 5 - 2x - 1 - 3x + 2'
    op: 'Grupujemy wyrazy z $x$ oraz liczby'
    why: 'Każdy wyraz zabiera ze sobą swój znak.'
  - eq: '(7x - 2x - 3x) + (5 - 1 + 2)'
    op: 'Obliczamy sumy w obu grupach: $7 - 2 - 3 = 2$, $5 - 1 + 2 = 6$'
final: '(7x + 5) - (2x + 1) - (3x - 2) = 2x + 6'
result: 'Trzeci bok trójkąta ma długość **$2x + 6$**.'
```

```callout
kind: wskazowka
title: 'Błyskawiczny test, który wyłapie każdy błąd znakowy!'
text: |-
  Jeśli nie masz pewności, czy poprawnie opuściło się nawiasy, wstaw w myślach prostą liczbę, np. $x = 1$ albo $x = 2$, do wyrażenia początkowego i do końcowego! Sprawdźmy nasz przykład 3 dla $x = 2$:

  **Wyrażenie początkowe:**

  $$
  -(2^2 - 4 \cdot 2 + 3) - (-2 \cdot 2^2 + 2 - 5) = -(-1) - (-11)
  $$

  $$
  1 + 11 = 12
  $$

  **Wyrażenie końcowe:**

  $$
  2^2 + 3 \cdot 2 + 2 = 4 + 6 + 2
  $$

  $$
  4 + 6 + 2 = 12
  $$

  Wyniki są identyczne ($12 = 12$), więc znaki zostały zmienione bezbłędnie!
```

```callout
kind: uwaga
title: Najczęstsza pułapka przy odejmowaniu w zadaniach tekstowych!
text: |-
  Gdy w zadaniu mamy polecenie: „od sumy $5x - 1$ odejmij sumę $2x - 4$”, **koniecznie zapisz odejmowaną sumę w nawiasie**:

  $$
  (5x - 1) - (2x - 4) = 5x - 1 - 2x + 4
  $$

  Po redukcji wyrazów podobnych otrzymujemy:

  $$
  5x - 1 - 2x + 4 = 3x + 3
  $$

  Zapis bez nawiasu ($5x - 1 - 2x - 4$) daje błędny wynik $3x - 5$, bo odjęto tylko $2x$, a nie całą sumę!
```

## Ćwiczenia praktyczne

```match
title: Połącz wyrażenie z wynikiem po opuszczeniu nawiasów i redukcji
pairs:
  - { left: '$(5x + 2) - (3x + 7)$', right: '$2x - 5$' }
  - { left: '$(5x + 2) - (3x - 7)$', right: '$2x + 9$' }
  - { left: '$-(4a - 3b) + (2a - 3b)$', right: '$-2a$' }
  - { left: '$(x^2 - 2x) - (x^2 - 5x)$', right: '$3x$' }
  - { left: '$10 - (4 - 3y)$', right: '$3y + 6$' }
```

```reveal
title: Zadanie 1 – opuść nawiasy i zredukuj wyrazy podobne
prompt: 'Uprość wyrażenia: a) $(5x - 3) - (2x - 7)$, b) $-(3a - 4b) + (a - 6b)$, c) $(2x^2 - 3x + 4) - (5x^2 - 3x - 1)$.'
hint: 'W każdym nawiasie poprzedzonym minusem zmień znak KAŻDEGO wyrazu (w c) w drugim nawiasie są trzy wyrazy!).'
idea: 'Plus przed nawiasem – przepisujemy wyrazy bez zmian. Minus przed nawiasem – odejmujemy całą sumę, więc każdy wyraz w nawiasie zmienia znak. Potem redukujemy wyrazy podobne.'
parts:
  - label: 'a)'
    task: '(5x - 3) - (2x - 7)'
    steps:
      - eq: '(5x - 3) - (2x - 7)'
        op: 'Opuszczamy nawiasy, zmieniając oba znaki w drugim nawiasie'
        why: 'Minus przed nawiasem odejmuje całą sumę: odejmujemy $2x$ i odejmujemy $-7$, a odjęcie $-7$ to dodanie $7$.'
      - eq: '5x - 3 - 2x + 7'
        op: 'Redukujemy wyrazy podobne ($5x - 2x$ oraz $-3 + 7$)'
    final: '(5x - 3) - (2x - 7) = 3x + 4'
  - label: 'b)'
    task: '-(3a - 4b) + (a - 6b)'
    steps:
      - eq: '-(3a - 4b) + (a - 6b)'
        op: 'Zmieniamy znaki w pierwszym nawiasie, a drugi przepisujemy bez zmian'
        why: 'Przed pierwszym nawiasem stoi minus (a $3a$ ma niewidzialny plus, więc zmienia się w $-3a$). Przed drugim stoi plus, który niczego nie zmienia.'
      - eq: '-3a + 4b + a - 6b'
        op: 'Redukujemy rodzinę $a$ oraz rodzinę $b$'
        why: 'Przy samym $a$ stoi niewidzialna jedynka: $-3a + 1a = -2a$, a $4b - 6b = -2b$.'
    final: '-(3a - 4b) + (a - 6b) = -2a - 2b'
  - label: 'c)'
    task: '(2x^2 - 3x + 4) - (5x^2 - 3x - 1)'
    steps:
      - eq: '(2x^2 - 3x + 4) - (5x^2 - 3x - 1)'
        op: 'Opuszczamy nawiasy, zmieniając wszystkie trzy znaki w drugim nawiasie'
        why: 'Minus odejmuje całą sumę, więc odwraca każdy wyraz: $+5x^2 \to -5x^2$, $-3x \to +3x$ i $-1 \to +1$.'
      - eq: '2x^2 - 3x + 4 - 5x^2 + 3x + 1'
        op: 'Redukujemy wyrazy podobne ($x^2$, $x$ i liczby)'
        why: 'Wyrazy $-3x$ i $+3x$ są przeciwne, więc znoszą się do zera. Dalej $2x^2 - 5x^2 = -3x^2$, a $4 + 1 = 5$.'
    final: '(2x^2 - 3x + 4) - (5x^2 - 3x - 1) = -3x^2 + 5'
```

```reveal
title: Zadanie 2 – różnica dwóch sum i zadanie z obwodem
prompt: 'a) Od sumy $6a - 2b + 5$ odejmij sumę $2a - 7b + 9$. b) Obwód czworokąta wynosi $12x + 4$, a trzy jego boki mają długości: $3x + 2$, $4x - 1$ oraz $2x + 5$. Zapisz i uprość wyrażenie opisujące długość czwartego boku.'
hint: 'Pamiętaj o nawiasach wokół każdej odejmowanej sumy! W b) możesz najpierw dodać trzy znane boki, a potem odjąć tę sumę od obwodu.'
parts:
  - label: 'a)'
    task: '(6a - 2b + 5) - (2a - 7b + 9)'
    idea: 'Odejmujemy całą sumę, więc zapisujemy ją w nawiasie – a po opuszczeniu nawiasu zmieniamy znak każdego jej wyrazu.'
    steps:
      - eq: '(6a - 2b + 5) - (2a - 7b + 9)'
        op: 'Opuszczamy nawiasy, zmieniając znaki w drugiej sumie'
        why: 'Bez nawiasu odjęlibyśmy tylko $2a$. Minus przed nawiasem odejmuje każdy wyraz: $-2a$, $-(-7b) = +7b$ i $-9$.'
      - eq: '6a - 2b + 5 - 2a + 7b - 9'
        op: 'Redukujemy wyrazy podobne: $6a - 2a = 4a$, $-2b + 7b = 5b$, $5 - 9 = -4$'
    final: '(6a - 2b + 5) - (2a - 7b + 9) = 4a + 5b - 4'
  - label: 'b) Czwarty bok czworokąta'
    idea: 'Obwód to suma czterech boków, więc czwarty bok to obwód bez trzech znanych boków. Najpierw dodajemy trzy boki, a potem tę sumę – w nawiasie – odejmujemy od obwodu.'
    steps:
      - text: 'Suma trzech znanych boków:'
        eq: '(3x + 2) + (4x - 1) + (2x + 5)'
        op: 'Opuszczamy nawiasy z plusami i dodajemy wyrazy podobne'
        why: 'Plus przed nawiasem niczego nie zmienia. Wyrazy z $x$ dają $3x + 4x + 2x = 9x$, a liczby dają $2 - 1 + 5 = 6$.'
      - eq: '9x + 6'
        op: 'Odejmujemy sumę trzech boków (w nawiasie!) od całego obwodu $12x + 4$'
        why: 'Czwarty bok to to, co zostaje z obwodu po odjęciu trzech pozostałych boków. Odejmujemy je wszystkie naraz, więc całą sumę bierzemy w nawias.'
      - eq: '(12x + 4) - (9x + 6)'
        op: 'Opuszczamy nawiasy, zmieniając znaki w drugim nawiasie'
        why: 'Minus odejmuje całą sumę – zarówno $9x$, jak i $6$.'
      - eq: '12x + 4 - 9x - 6'
        op: 'Redukujemy wyrazy podobne: $12x - 9x = 3x$, $4 - 6 = -2$'
    final: '(12x + 4) - (9x + 6) = 3x - 2'
result: 'Czwarty bok czworokąta ma długość **$3x - 2$**.'
```

## Sprawdź się

```quiz
title: Sprawdź opuszczanie nawiasów i odejmowanie sum
questions:
  - question: 'Jak wygląda wyrażenie $-(2x - 5y + 3)$ po poprawnym opuszczeniu nawiasu?'
    options:
      - text: '$-2x + 5y - 3$'
        correct: true
      - text: '$-2x - 5y + 3$'
        feedback: 'Minus przed nawiasem zmienia znak KAŻDEGO wyrazu w środku, a nie tylko pierwszego! Zatem $-5y$ zmienia się na $+5y$, a $+3$ na $-3$.'
      - text: '$2x + 5y - 3$'
        feedback: 'Przed pierwszym wyrazem $2x$ w nawiasie stoi niewidzialny plus, więc po zmianie znaku dostajemy $-2x$!'
      - text: '$-2x + 5y + 3$'
        feedback: 'Pamiętaj także o ostatnim wyrazie $+3$ – on również zmienia znak na $-3$!'
  - question: 'Ile wynosi wynik uproszczenia wyrażenia $(7a - 4) - (3a - 9)$?'
    options:
      - text: '$4a + 5$'
        correct: true
      - text: '$4a - 13$'
        feedback: 'Uwaga na drugi wyraz w drugim nawiasie: $-(-9)$ daje $+9$, więc $-4 + 9 = +5$ (a nie $-13$)!'
      - text: '$10a + 5$'
        feedback: 'Odejmujemy $3a$ od $7a$, co daje $4a$, a nie $10a$.'
      - text: '$4a - 5$'
        feedback: 'Sprawdź rachunek na liczbach: $-4 + 9 = +5$, ponieważ $9$ jest większe od $4$.'
    explanation: |
      Opuszczamy nawiasy, pamiętając o zmianie obu znaków w drugim nawiasie:

      $$
      (7a - 4) - (3a - 9) = 7a - 4 - 3a + 9
      $$

      Redukujemy wyrazy podobne ($7a - 3a = 4a$ oraz $-4 + 9 = 5$):

      $$
      7a - 4 - 3a + 9 = 4a + 5
      $$
  - question: 'Które wyrażenie powstaje po uproszczeniu $3x - (x - 4) + (2x - 1)$?'
    options:
      - text: '$4x + 3$'
        correct: true
      - text: '$4x - 5$'
        feedback: 'W pierwszym nawiasie przed $(-4)$ stoi minus, więc $-(-4) = +4$! Zatem $+4 - 1 = +3$.'
      - text: '$2x + 3$'
        feedback: 'Sprawdź wyrazy z $x$: najpierw $3x - x = 2x$, a potem $2x + 2x = 4x$.'
      - text: '$4x + 5$'
        feedback: 'Przed drugim nawiasem stoi PLUS, więc $-1$ nie zmienia znaku: $+4 - 1 = +3$.'
    explanation: |
      Zmieniamy znaki w pierwszym nawiasie, a drugi opuszczamy bez zmian:

      $$
      3x - (x - 4) + (2x - 1) = 3x - x + 4 + 2x - 1
      $$

      Łączymy wyrazy z $x$ ($3x - x + 2x = 4x$) i liczby ($4 - 1 = 3$):

      $$
      3x - x + 4 + 2x - 1 = 4x + 3
      $$
  - question: 'O ile wyrażenie $5x + 1$ jest większe od wyrażenia $2x - 6$?'
    options:
      - text: '$3x + 7$'
        correct: true
      - text: '$3x - 5$'
        feedback: 'Odejmujemy drugą sumę **w nawiasie**: $(5x + 1) - (2x - 6)$. Po zmianie znaków mamy $5x + 1 - 2x + 6$, czyli $3x + 7$!'
      - text: '$7x - 5$'
        feedback: 'Pytanie „o ile większe” oznacza odejmowanie, a nie dodawanie.'
      - text: '$3x - 7$'
        feedback: 'Odjęcie $-6$ daje $+6$, więc $1 + 6 = +7$.'
    explanation: |
      Aby sprawdzić, o ile pierwsza suma jest większa od drugiej, odejmujemy drugą w nawiasie:

      $$
      (5x + 1) - (2x - 6) = 5x + 1 - 2x + 6
      $$

      Redukujemy wyrazy podobne ($5x - 2x = 3x$ i $1 + 6 = 7$):

      $$
      5x + 1 - 2x + 6 = 3x + 7
      $$
  - question: 'Jaką postać ma suma $(x^2 - 4x + 2) - (-x^2 + 4x - 2)$ po redukcji?'
    options:
      - text: '$2x^2 - 8x + 4$'
        correct: true
      - text: '$0$'
        feedback: 'To jest odejmowanie wyrażeń przeciwnych, a nie ich dodawanie! Po zmianie znaków w drugim nawiasie oba wyrażenia się sumują, dając $2x^2 - 8x + 4$.'
      - text: '$2x^2 + 4$'
        feedback: 'W drugim nawiasie $+4x$ po zmianie znaku daje $-4x$, więc $-4x - 4x = -8x$ (nie znoszą się!).'
      - text: '$2x^2 - 8x$'
        feedback: 'W drugim nawiasie $-2$ po zmianie znaku daje $+2$, więc $+2 + 2 = +4$.'
    explanation: |
      Opuszczamy drugi nawias ze zmianą wszystkich trzech znaków:

      $$
      (x^2 - 4x + 2) - (-x^2 + 4x - 2) = x^2 - 4x + 2 + x^2 - 4x + 2
      $$

      Łączymy wyrazy podobne w każdej rodzinie:

      $$
      x^2 - 4x + 2 + x^2 - 4x + 2 = 2x^2 - 8x + 4
      $$
```

## Podsumowanie

- **Plus przed nawiasem** pozwala opuścić nawias bez zmiany żadnego znaku wewnątrz.
- **Minus przed nawiasem** zmusza do zmiany znaku **każdego** wyrazu w nawiasie na przeciwny (również pierwszego, przed którym często nie pisze się znaku plus!).
- Intuicyjnie: odjęcie pakietu $(a - b)$ oznacza odjęcie $a$ i oddanie z powrotem $b$, czyli $-a + b$.
- Odejmując całą sumę algebraiczną w zadaniu słownym lub geometrycznym, **zawsze otaczamy ją nawiasem**.
- Wynik można w sekundę sprawdzić, wstawiając małą liczbę (np. $x = 1$ lub $x = 2$) do początkowego i końcowego zapisu.
