---
title: "Mnożenie jednomianu przez sumę i wyłączanie przed nawias"
requirements: ["kl7-8.2.5", "kl7-8.2.6"]
minutes: 45
status: szkic
goals:
  - 'pomnożysz jednomian przez sumę algebraiczną (do trzech wyrazów), pilnując znaków i potęg,'
  - 'uprościsz wyrażenia łączące mnożenie jednomianów przez nawiasy z redukcją wyrazów podobnych,'
  - 'wyłączysz największy wspólny jednomian przed nawias z dwuwyrazowej sumy algebraicznej,'
  - 'sprawdzisz poprawność wyłączania przez szybkie wymnożenie wyniku z powrotem.'
keywords: [rozdzielność mnożenia, mnożenie jednomianu przez sumę, wyłączanie przed nawias, wspólny czynnik, NWD]
---

## Ten sam film w przód i w tył

Wyobraź sobie, że kupujesz $3$ identyczne pakiety szkolne. W każdym pakiecie znajdują się $2$ notatniki po $x$ złotych oraz piórnik za $5$ złotych. Możesz policzyć cały rachunek na dwa sposoby:
- najpierw cena jednego pakietu, potem razy trzy: $3(2x + 5)$,
- albo osobno wszystkie notatniki ($3 \cdot 2x = 6x$) i osobno wszystkie piórniki ($3 \cdot 5 = 15$): razem $6x + 15$.

```scene
model: matematyka/wylaczanie-przed-nawias
title: Dwa prostokąty o wspólnym boku
caption: 'Każdy iloczyn to prostokąt z kratek. Wspólny bok (po lewej) jest czynnikiem przed nawiasem, a drugie boki (u góry) – składnikami w nawiasie. Zmień suwaki: sklejenie działa zawsze.'
height: 440
params: { przyklad: liczby }
controls:
  - { id: etap, label: Etap, type: slider, min: 0, max: 4, step: 1, value: 0 }
  - { id: a, label: 'Wspólny bok a', type: slider, min: 1, max: 6, step: 1, value: 3 }
  - { id: b, label: 'Bok b', type: slider, min: 1, max: 6, step: 1, value: 2 }
  - { id: c, label: 'Bok c', type: slider, min: 1, max: 6, step: 1, value: 5 }
  - { id: litery, label: Podpisy literami, type: toggle, value: false }
steps:
  - title: Dwa rachunki
    text: 'Prostokąt $3 \times 2$ i prostokąt $3 \times 5$. Razem $3 \cdot 2 + 3 \cdot 5 = 6 + 15 = 21$ kratek.'
    focus: skladniki
    state: { przyklad: liczby, etap: 0, a: 3, b: 2, c: 5, litery: false }
  - title: Wspólny bok
    text: 'Oba prostokąty mają bok tej samej długości: $3$. To czynnik wspólny obu iloczynów.'
    focus: wspolny-czynnik
    state: { przyklad: liczby, etap: 2, a: 3, b: 2, c: 5, litery: false }
  - title: Sklejamy
    text: 'Dosuwamy prostokąty: jeden prostokąt o bokach $3$ i $2 + 5$. Stąd $3 \cdot (2 + 5) = 3 \cdot 7 = 21$ – tyle samo kratek.'
    state: { przyklad: liczby, etap: 4, a: 3, b: 2, c: 5, litery: false }
  - title: To samo literami
    text: 'Dla dowolnych długości: $a(b + c) = ab + ac$. Od lewej to mnożenie, od prawej – wyłączanie przed nawias.'
    focus: zapis
    state: { przyklad: liczby, etap: 4, a: 3, b: 2, c: 5, litery: true }
parts:
  - id: skladniki
    name: Dwa prostokąty
    text: 'Pole każdego prostokąta to iloczyn jego boków.'
  - id: wspolny-czynnik
    name: Wspólny bok
    text: 'Bok wspólny dla obu prostokątów – po sklejeniu staje przed nawiasem.'
  - id: nawias
    name: Drugie boki
    text: 'Po sklejeniu leżą obok siebie – ich suma to zawartość nawiasu.'
  - id: zapis
    name: Zapis
    text: 'Suma iloczynów, a po sklejeniu – iloczyn z nawiasem.'
```

Oczywiście oba sposoby dają dokładnie tę samą kwotę! Geometrycznie to pole prostokąta o wysokości $a$ podzielonego pionową kreską na dwa prostokąty o szerokościach $b$ i $c$:
$$
a(b + c) = ab + ac
$$

Ta znana zasada – **prawo rozdzielności mnożenia względem dodawania i odejmowania** – działa jak film, który można puścić w dwie strony:
- **w przód** (rozwijanie nawiasu): mnożymy jednomian przez sumę, np. $2x(3x - 5) = 6x^2 - 10x$,
- **w tył** (zwijanie w iloczyn): wyłączamy wspólny jednomian przed nawias, np. $6x^2 - 10x = 2x(3x - 5)$.

## Kierunek 1: Mnożenie jednomianu przez sumę algebraiczną

Aby pomnożyć jednomian przez sumę w nawiasie, mnożymy ten jednomian **przez każdy wyraz wewnątrz nawiasu z osobna** (wyobraź sobie strzałki biegnące od czynnika przed nawiasem do każdego wyrazu w środku), a na końcu porządkujemy otrzymane jednomiany.

```scene
model: matematyka/kafelek-algebry-nawiasy
title: Jednomian razy suma – prostokąt z kafelków
caption: 'Boki prostokąta to czynniki: kawałki boków leżą na krawędziach. Pasek razy pasek daje kwadrat $x^2$, pasek razy kwadracik – pasek $x$. Niebieski kafelek jest dodatni, różowy – ujemny; kolor pola to znak iloczynu. Kliknij pole, żeby zobaczyć jego rachunek.'
height: 460
params: { przyklad: jednomian-razy-suma, etap: 0 }
controls:
  - id: przyklad
    label: Przykład
    type: choice
    options:
      - { value: pakiety, label: '3(2x + 5)' }
      - { value: jednomian-razy-suma, label: '3x(2x − 5)' }
      - { value: w-przod, label: '2x(3x − 5)' }
      - { value: minus-jeden, label: '−(2x − 3)' }
steps:
  - title: Trzy pakiety
    text: 'Lewy bok to $3$ (trzy kwadraciki), górny to jeden pakiet $2x + 5$: dwa paski i pięć kwadracików.'
    state: { przyklad: pakiety, etap: 0 }
  - title: Każdy kawałek z każdym
    text: '$3 \cdot 2x = 6x$ i $3 \cdot 5 = 15$. Razem $3(2x + 5) = 6x + 15$ – oba sposoby liczenia dają to samo pole.'
    state: { przyklad: pakiety, etap: 2 }
  - title: 'Jednomian 3x przed nawiasem'
    text: 'Teraz $3x(2x - 5)$: lewy bok to trzy paski $x$, u góry dwa paski i pięć **ujemnych** kwadracików.'
    state: { przyklad: jednomian-razy-suma, etap: 0 }
  - title: Pola
    text: 'Pasek razy pasek to kwadrat $x^2$, pasek razy kwadracik to pasek $x$. Dodatni razy ujemny daje pole ujemne.'
    state: { przyklad: jednomian-razy-suma, etap: 1 }
  - title: Suma pól
    text: '$3x \cdot 2x = 6x^2$ oraz $3x \cdot (-5) = -15x$. Zatem $3x(2x - 5) = 6x^2 - 15x$.'
    state: { przyklad: jednomian-razy-suma, etap: 2 }
  - title: Minus przed nawiasem
    text: 'Zapis $-(2x - 3)$ to mnożenie przez $-1$: lewy bok to jeden ujemny kwadracik, więc **każde** pole zmienia znak – $-2x + 3$.'
    state: { przyklad: minus-jeden, etap: 2 }
parts:
  - id: boki
    name: Boki – czynniki
    text: 'Na lewej krawędzi jednomian, na górnej – wyrazy sumy z nawiasu.'
  - id: pola
    name: Pola
    text: 'Każdy kawałek lewego boku razy każdy kawałek górnego. Kliknij pole – zobaczysz jego iloczyn.'
  - id: zapis
    name: Zapis
    text: 'Iloczyn, rachunek „każdy z każdym” i suma pól.'
  - id: ruchy
    name: Przyciski
    text: 'Następny etap albo krok wstecz.'
```

Zobacz trzy kluczowe przykłady krok po kroku:

```derivation
title: 'Przykład 1 – Zwykłe mnożenie z minusem w środku'
task: '3x(2x - 5)'
idea: 'Prawo rozdzielności: czynnik przed nawiasem mnoży **każdy** wyraz w nawiasie – tak jak $3$ pakiety to $3$ razy notatniki i $3$ razy piórnik. Potem porządkujemy otrzymane jednomiany.'
steps:
  - eq: '3x(2x - 5)'
    op: 'Mnożymy $3x$ osobno przez $2x$ oraz przez $(-5)$'
    why: 'Z rozdzielności $a(b + c) = ab + ac$ każdy wyraz w nawiasie dostaje swoje mnożenie. Minus należy do piątki, więc mnożymy przez $-5$.'
  - eq: '3x \cdot 2x + 3x \cdot (-5)'
    op: 'Porządkujemy oba jednomiany'
    why: '$3x \cdot 2x = 3 \cdot 2 \cdot x \cdot x = 6x^2$ – mnożymy liczby, a $x \cdot x = x^2$. Dalej $3x \cdot (-5) = -15x$.'
final: '3x(2x - 5) = 6x^2 - 15x'
```

```derivation
title: 'Przykład 2 – Ujemny jednomian przed nawiasem (trzy wyrazy!)'
task: '-2a(a^2 - 3a + 4)'
idea: 'Mnożymy $-2a$ – razem z minusem – przez każdy z trzech wyrazów w nawiasie, a potem porządkujemy jednomiany. Minus z przodu odwróci znak każdego wyrazu.'
steps:
  - eq: '-2a(a^2 - 3a + 4)'
    op: 'Mnożymy $(-2a)$ przez każdy z trzech wyrazów w nawiasie'
    why: 'Rozdzielność działa dla dowolnej liczby wyrazów: czynnik przed nawiasem mnoży każdy z nich. Znak minus należy do czynnika $-2a$.'
  - eq: '(-2a) \cdot a^2 + (-2a) \cdot (-3a) + (-2a) \cdot 4'
    op: 'Porządkujemy wszystkie trzy jednomiany'
    why: '$a \cdot a^2 = a \cdot a \cdot a = a^3$. W $(-2a) \cdot (-3a)$ dwa minusy dają plus: $+6a^2$. A $(-2) \cdot 4 = -8$, czyli $-8a$.'
final: '-2a(a^2 - 3a + 4) = -2a^3 + 6a^2 - 8a'
result: 'Minus przed $2a$ odwrócił znak każdego wyrazu w nawiasie: plus, minus, plus zamieniły się w minus, plus, minus.'
```

```derivation
title: 'Przykład 3 – Dwa nawiasy obok siebie i redukcja'
task: '4(x - 3) - 2(3x - 5)'
idea: 'Każdy nawias wymnażamy przez liczbę, która stoi tuż przed nim – razem z jej znakiem, więc drugi nawias przez $-2$. Potem redukujemy wyrazy podobne.'
steps:
  - eq: '4(x - 3) - 2(3x - 5)'
    op: 'Pierwszy nawias mnożymy przez $4$, a drugi przez $(-2)$'
    why: 'Minus przed dwójką należy do tego czynnika – odejmujemy dwa razy cały nawias. Stąd $(-2) \cdot 3x = -6x$ oraz $(-2) \cdot (-5) = +10$, bo dwa minusy dają plus.'
  - eq: '4x - 12 - 6x + 10'
    op: 'Grupujemy wyrazy podobne ($x$ oraz liczby)'
    why: 'Łączymy wyrazy o tej samej części literowej – każdy razem ze swoim znakiem.'
  - eq: '(4x - 6x) + (-12 + 10)'
    op: 'Redukujemy współczynniki ($4 - 6 = -2$ oraz $-12 + 10 = -2$)'
final: '4(x - 3) - 2(3x - 5) = -2x - 2'
```

```callout
kind: ciekawostka
title: 'Teraz widać, dlaczego minus przed nawiasem zmienia znaki!'
text: |-
  Zapis $-(2x - 3)$ to po prostu skrócony zapis mnożenia przez $-1$:

  $$
  (-1) \cdot (2x - 3) = (-1) \cdot 2x + (-1) \cdot (-3)
  $$

  $$
  (-1) \cdot 2x + (-1) \cdot (-3) = -2x + 3
  $$

  Reguła opuszczania nawiasu z minusem jest więc szczególnym przypadkiem mnożenia jednomianu przez sumę!
```

## Kierunek 2: Wyłączanie wspólnego jednomianu przed nawias

Teraz puszczamy ten sam film od końca! Dostajemy sumę algebraiczną, na przykład:
$$
6x^2 - 10x
$$
i chcemy zapisać ją jako **iloczyn** wspólnego jednomianu oraz nawiasu.

```scene
model: matematyka/kafelek-algebry-nawiasy
title: Film od końca – wyłączanie przed nawias
caption: 'Z kafelków sumy układamy prostokąt i odczytujemy jego boki: lewy to wspólny czynnik, górny – zawartość nawiasu. Niebieski kafelek jest dodatni, różowy – ujemny. Długość paska jest umowna.'
height: 460
params: { przyklad: wylacz-2x, etap: 4 }
controls:
  - id: przyklad
    label: Przykład
    type: choice
    options:
      - { value: wylacz-2x, label: '6x² − 10x' }
      - { value: wylacz-jedynka, label: '9y² − 3y' }
      - { value: w-przod, label: '2x(3x − 5) – w przód' }
steps:
  - title: Suma z kafelków
    text: 'Suma $6x^2 - 10x$: sześć kwadratów i dziesięć ujemnych pasków.'
    state: { przyklad: wylacz-2x, etap: 0 }
  - title: Układamy prostokąt
    text: 'Kafelki składamy w prostokąt. Jego boki to czynniki iloczynu, którego szukamy.'
    state: { przyklad: wylacz-2x, etap: 1 }
  - title: Wspólny bok
    text: 'Lewy bok jest wspólny dla obu kawałków: $\text{NWD}(6, 10) = 2$ i jedno $x$, czyli $2x$.'
    state: { przyklad: wylacz-2x, etap: 2 }
  - title: Drugi bok
    text: 'Górny bok to nawias: $6x^2 : 2x = 3x$ i $-10x : 2x = -5$. Zatem $6x^2 - 10x = 2x(3x - 5)$.'
    state: { przyklad: wylacz-2x, etap: 3 }
  - title: Sprawdzenie
    text: 'Wymnażamy z powrotem: $2x \cdot 3x = 6x^2$ i $2x \cdot (-5) = -10x$ – wraca suma z początku.'
    state: { przyklad: wylacz-2x, etap: 4 }
  - title: Gdzie jest jedynka?
    text: 'W $9y^2 - 3y$ wspólny bok to $3y$. Ostatnia kolumna ma szerokość $1$ – w nawiasie zostaje $-1$: $3y(3y - 1)$.'
    state: { przyklad: wylacz-jedynka, etap: 3 }
parts:
  - id: pola
    name: Kafelki sumy
    text: 'Każdy wyraz sumy to grupa kafelków. Ułożone razem tworzą jeden prostokąt.'
  - id: boki
    name: Boki prostokąta
    text: 'Lewy bok – wspólny jednomian przed nawiasem. Górny – wyrazy w nawiasie.'
  - id: zapis
    name: Zapis
    text: 'Suma, a od etapu „wspólny bok” – iloczyn, który z niej powstaje.'
  - id: ruchy
    name: Przyciski
    text: 'Następny etap albo krok wstecz.'
```

```steps
title: Jak wyłączyć największy wspólny czynnik przed nawias?
steps:
  - icon: '🔢'
    title: 'Krok 1 – znajdź NWD współczynników liczbowych'
    text: 'W sumie $6x^2 - 10x$ liczby to $6$ i $10$. Największy wspólny dzielnik to $\text{NWD}(6, 10) = 2$. To będzie część liczbowa czynnika przed nawiasem.'
  - icon: '🔤'
    title: 'Krok 2 – znajdź wspólne litery (w najniższej występującej potędze)'
    text: 'W wyrazie $6x^2$ mamy $x \cdot x$, a w $-10x$ mamy jedno $x$. Wspólne dla obu wyrazów jest jedno $x$. Łącznie wyłączamy **$2x$**.'
  - icon: '📦'
    title: 'Krok 3 – podziel każdy wyraz przez wyłączony czynnik'
    text: 'Dzielimy w pamięci: $6x^2 : 2x = 3x$ oraz $(-10x) : 2x = -5$. Wpisujemy wyniki do nawiasu: **$2x(3x - 5)$**.'
  - icon: '✅'
    title: 'Krok 4 – ZAWSZE sprawdź przez wymnożenie z powrotem!'
    text: 'Mnożymy z powrotem: $2x \cdot 3x = 6x^2$ oraz $2x \cdot (-5) = -10x$. Otrzymujemy dokładnie $6x^2 - 10x$ – zero wątpliwości!'
done: Cztery kroki gwarantują bezbłędny wynik!
```

Zobacz jeszcze kilka ważnych przykładów wyłączania przed nawias:
- $12a + 18b = 6(2a + 3b)$ *(tu nie ma wspólnej litery, wyłączamy samo $\text{NWD}(12, 18) = 6$)*,
- $8ab + 12a^2 = 4a(2b + 3a)$ *(wspólna jest czwórka i litera $a$)*,
- $-5x^2 - 15x = -5x(x + 3)$ *(gdy oba wyrazy są ujemne, bardzo elegancko jest wyłączyć minus przed nawias!)*,
- $9y^2 - 3y = 3y(3y - 1)$.

```callout
kind: uwaga
title: Pułapka znikającej jedynki!
text: 'Spójrz na ostatni przykład: $9y^2 - 3y = 3y(3y - 1)$. Gdy wyłączamy przed nawias **cały** drugi wyraz ($3y$), na jego miejscu w nawiasie NIE znika wszystko do zera – zostaje **$1$** (ze znakiem minus, czyli $-1$), ponieważ $3y : 3y = 1$! Jeśli o tej jedynce zapomnisz, szybkie sprawdzenie przez wymnożenie natychmiast Cię uratuje: $3y(3y) = 9y^2 \neq 9y^2 - 3y$!'
```

## Ćwiczenia praktyczne

```match
title: Połącz zapis w postaci iloczynu z równoważną sumą algebraiczną
pairs:
  - { left: '$4x(2x - 3)$', right: '$8x^2 - 12x$' }
  - { left: '$-3a(a - 4)$', right: '$-3a^2 + 12a$' }
  - { left: '$5y(y + 1)$', right: '$5y^2 + 5y$' }
  - { left: '$6ab(2a - 3b)$', right: '$12a^2 b - 18ab^2$' }
  - { left: '$-2x(3x^2 - x + 5)$', right: '$-6x^3 + 2x^2 - 10x$' }
```

```reveal
title: Zadanie 1 – mnożenie jednomianu przez sumę i redukcja
prompt: 'Wykonaj mnożenie i zredukuj wyrazy podobne: a) $2x(3x^2 - x + 4)$, b) $-3a(2a - 5b)$, c) $5x(x - 2) - 3x(2x - 4)$.'
hint: 'W c) zwróć szczególną uwagę na iloczyn $(-3x) \cdot (-4)$, który daje $+12x$!'
idea: 'Jednomian przed nawiasem mnoży każdy wyraz w nawiasie (razem ze znakami). Każdy iloczyn porządkujemy: liczby mnożymy, a jednakowe litery łączymy w potęgi. Na końcu redukujemy wyrazy podobne.'
parts:
  - label: 'a)'
    task: '2x(3x^2 - x + 4)'
    steps:
      - eq: '2x(3x^2 - x + 4)'
        op: 'Mnożymy $2x$ przez każdy z trzech wyrazów w nawiasie'
        why: 'Rozdzielność: czynnik przed nawiasem mnoży każdy wyraz razem z jego znakiem – stąd $2x \cdot (-x)$.'
      - eq: '2x \cdot 3x^2 + 2x \cdot (-x) + 2x \cdot 4'
        op: 'Porządkujemy otrzymane jednomiany'
        why: '$x \cdot x^2 = x^3$ (trzy czynniki $x$), a $x \cdot x = x^2$. Liczby mnożymy osobno: $2 \cdot 3 = 6$, $2 \cdot (-1) = -2$, $2 \cdot 4 = 8$.'
    final: '2x(3x^2 - x + 4) = 6x^3 - 2x^2 + 8x'
  - label: 'b)'
    task: '-3a(2a - 5b)'
    steps:
      - eq: '-3a(2a - 5b)'
        op: 'Mnożymy $(-3a)$ przez $2a$ oraz przez $(-5b)$'
        why: 'Minus należy do czynnika przed nawiasem, a $-5b$ zabiera ze sobą swój minus.'
      - eq: '(-3a) \cdot 2a + (-3a) \cdot (-5b)'
        op: 'Porządkujemy oba jednomiany'
        why: '$(-3) \cdot 2 = -6$ i $a \cdot a = a^2$. W drugim iloczynie dwa minusy dają plus: $(-3) \cdot (-5) = 15$, a litery dają $ab$.'
    final: '-3a(2a - 5b) = -6a^2 + 15ab'
  - label: 'c)'
    task: '5x(x - 2) - 3x(2x - 4)'
    steps:
      - eq: '5x(x - 2) - 3x(2x - 4)'
        op: 'Pierwszy nawias mnożymy przez $5x$, a drugi przez $(-3x)$'
        why: 'Minus przed $3x$ należy do tego czynnika, więc mnożymy przez $-3x$.'
      - eq: '5x \cdot x + 5x \cdot (-2) + (-3x) \cdot 2x + (-3x) \cdot (-4)'
        op: 'Porządkujemy wszystkie cztery jednomiany'
        why: 'Uważamy na znak w $(-3x) \cdot (-4) = +12x$ – dwa minusy dają plus.'
      - eq: '5x^2 - 10x - 6x^2 + 12x'
        op: 'Grupujemy wyrazy z $x^2$ oraz wyrazy z $x$'
      - eq: '(5x^2 - 6x^2) + (-10x + 12x)'
        op: 'Redukujemy współczynniki ($5 - 6 = -1$ i $-10 + 12 = 2$)'
        why: 'Zamiast $-1x^2$ piszemy krótko $-x^2$.'
    final: '5x(x - 2) - 3x(2x - 4) = -x^2 + 2x'
```

```reveal
title: Zadanie 2 – wyłącz największy wspólny czynnik przed nawias
prompt: 'Wyłącz możliwie największy jednomian przed nawias (i sprawdź wynik przez wymnożenie!): a) $15x - 20$, b) $4a^2 + 4a$, c) $14x^2 y - 21xy$, d) $-8m^2 - 12m$.'
hint: 'W b) pamiętaj o jedynce w nawiasie! W c) wspólne są aż dwa czynniki literowe ($x$ i $y$) oraz liczba $7$.'
idea: 'Wyłączanie przed nawias to prawo rozdzielności czytane od końca: $ab + ac = a(b + c)$. Szukamy NWD współczynników i liter wspólnych dla wszystkich wyrazów, zapisujemy każdy wyraz jako iloczyn z tym jednomianem i wyłączamy go. Sprawdzamy, mnożąc z powrotem.'
parts:
  - label: 'a)'
    task: '15x - 20'
    steps:
      - eq: '15x - 20'
        op: 'Zapisujemy każdy wyraz jako iloczyn z czynnikiem $5$'
        why: '$\text{NWD}(15, 20) = 5$, a litery $x$ nie ma w drugim wyrazie – wspólna jest tylko piątka.'
      - eq: '5 \cdot 3x - 5 \cdot 4'
        op: 'Wyłączamy wspólne $5$ przed nawias'
        note: 'Sprawdzenie: $5 \cdot 3x = 15x$ oraz $5 \cdot (-4) = -20$.'
    final: '15x - 20 = 5(3x - 4)'
  - label: 'b)'
    task: '4a^2 + 4a'
    steps:
      - eq: '4a^2 + 4a'
        op: 'Zapisujemy każdy wyraz jako iloczyn z czynnikiem $4a$'
        why: 'Oba wyrazy mają współczynnik $4$ i literę $a$. Drugi wyraz to cały wyłączany jednomian: $4a = 4a \cdot 1$.'
      - eq: '4a \cdot a + 4a \cdot 1'
        op: 'Wyłączamy $4a$ przed nawias'
        why: 'Na miejscu wyłączonego w całości wyrazu zostaje w nawiasie $1$, a nie zero – bo $4a : 4a = 1$.'
        note: 'Sprawdzenie: $4a \cdot a = 4a^2$ oraz $4a \cdot 1 = 4a$.'
    final: '4a^2 + 4a = 4a(a + 1)'
  - label: 'c)'
    task: '14x^2 y - 21xy'
    steps:
      - eq: '14x^2 y - 21xy'
        op: 'Zapisujemy każdy wyraz jako iloczyn z czynnikiem $7xy$'
        why: '$\text{NWD}(14, 21) = 7$, a wspólne litery to $x$ (w najniższej potędze, czyli jedno $x$) i $y$. Dzielimy: $14x^2 y : 7xy = 2x$ oraz $21xy : 7xy = 3$.'
      - eq: '7xy \cdot 2x - 7xy \cdot 3'
        op: 'Wyłączamy $7xy$ przed nawias'
        note: 'Sprawdzenie: $7xy \cdot 2x = 14x^2 y$ oraz $7xy \cdot (-3) = -21xy$.'
    final: '14x^2 y - 21xy = 7xy(2x - 3)'
  - label: 'd)'
    task: '-8m^2 - 12m'
    steps:
      - eq: '-8m^2 - 12m'
        op: 'Zapisujemy każdy wyraz jako iloczyn z czynnikiem $-4m$'
        why: '$\text{NWD}(8, 12) = 4$ i wspólne $m$. Oba wyrazy są ujemne, więc wyłączamy też minus: $-8m^2 = (-4m) \cdot 2m$, a $-12m = (-4m) \cdot 3$.'
      - eq: '(-4m) \cdot 2m + (-4m) \cdot 3'
        op: 'Wyłączamy $-4m$ przed nawias'
        why: 'Wyłączenie minusa zostawia w nawiasie same plusy.'
        note: 'Poprawne jest też $4m(-2m - 3)$. Sprawdzenie: $(-4m) \cdot 2m = -8m^2$ oraz $(-4m) \cdot 3 = -12m$.'
    final: '-8m^2 - 12m = -4m(2m + 3)'
```

## Sprawdź się

```quiz
title: Sprawdź mnożenie przez nawias i wyłączanie przed nawias
questions:
  - question: 'Ile wynosi wynik mnożenia $-4x(2x - 3)$?'
    options:
      - text: '$-8x^2 + 12x$'
        correct: true
      - text: '$-8x^2 - 12x$'
        feedback: 'Uważaj na znaki przy drugim wyrazie: $(-4x) \cdot (-3) = +12x$ (dwa minusy dają plus)!'
      - text: '$-8x + 12x$'
        feedback: 'Mnożąc $x \cdot x$, dostajesz $x^2$, więc pierwszy wyraz to $-8x^2$!'
      - text: '$-6x^2 + 12x$'
        feedback: 'Współczynniki liczbowe mnożymy ($4 \cdot 2 = 8$), a nie dodajemy.'
    explanation: |
      Mnożymy $-4x$ przez oba wyrazy w nawiasie:

      $$
      (-4x) \cdot 2x + (-4x) \cdot (-3)
      $$

      Dwa minusy przy drugim iloczynie dają plus:

      $$
      -8x^2 + 12x
      $$
  - question: 'Jaką najprostszą postać ma wyrażenie $3(2x - 1) - 2(x - 4)$?'
    options:
      - text: '$4x + 5$'
        correct: true
      - text: '$4x - 11$'
        feedback: 'W drugim nawiasie mnożysz $(-2) \cdot (-4) = +8$, więc $-3 + 8 = +5$ (nie $-11$)!'
      - text: '$4x - 5$'
        feedback: 'Sprawdź wyrazy wolne: z pierwszego nawiasu mamy $-3$, a z drugiego $+8$, więc $-3 + 8 = +5$.'
      - text: '$8x + 5$'
        feedback: 'W drugim nawiasie przed $2$ stoi minus: $6x - 2x = 4x$.'
    explanation: |
      Wymnażamy oba nawiasy (drugi przez $-2$):

      $$
      3(2x - 1) - 2(x - 4) = 6x - 3 - 2x + 8
      $$

      Redukujemy wyrazy z $x$ ($6x - 2x = 4x$) i liczby ($-3 + 8 = 5$):

      $$
      4x + 5
      $$
  - question: 'Jak poprawnie wyłączyć największy wspólny czynnik w wyrażeniu $10x^2 - 5x$?'
    options:
      - text: '$5x(2x - 1)$'
        correct: true
      - text: '$5x(2x)$'
        feedback: 'Sprawdź przez wymnożenie: $5x \cdot 2x = 10x^2$ – zniknął cały wyraz $-5x$! W nawiasie musi zostać $-1$.'
      - text: '$5(2x^2 - x)$'
        feedback: 'Wyłączono samą piątkę, ale oba wyrazy mają jeszcze wspólny czynnik $x$ – można wyłączyć więcej: $5x$!'
      - text: '$5x(2x - 5)$'
        feedback: 'Sprawdź przez wymnożenie: $5x \cdot (-5) = -25x$, a nie $-5x$!'
    explanation: |
      Największy wspólny dzielnik $10$ i $5$ to $5$, a wspólną literą jest $x$, więc wyłączamy $5x$:

      $$
      10x^2 - 5x = 5x(2x - 1)
      $$

      W miejscu wyłączonego w całości wyrazu $-5x$ zostaje $-1$.
  - question: 'Który zapis jest równy sumie $12a^2 b + 18ab$?'
    options:
      - text: '$6ab(2a + 3)$'
        correct: true
      - text: '$6ab(2a + 3b)$'
        feedback: 'Sprawdź przez wymnożenie: $6ab \cdot 3b = 18ab^2$, a w wyjściowej sumie jest $18ab$ (bez kwadratu przy $b$)!'
      - text: '$6a(2ab + 3a)$'
        feedback: 'Sprawdź przez wymnożenie: $6a \cdot 3a = 18a^2$, a potrzebujemy $18ab$.'
      - text: '$3ab(4a + 6)$'
        feedback: 'W nawiasie $4a + 6$ nadal da się wyłączyć dwójkę – największym wspólnym czynnikiem jest $6ab$.'
    explanation: |
      Mamy $\text{NWD}(12, 18) = 6$ oraz wspólne litery $a$ i $b$, czyli czynnik $6ab$:

      $$
      12a^2 b + 18ab = 6ab(2a + 3)
      $$
  - question: 'Uprość wyrażenie $2a(a - 3) - a(2a - 5)$.'
    options:
      - text: '$-a$'
        correct: true
      - text: '$-11a$'
        feedback: 'Uwaga na znaki w drugim nawiasie: $(-a) \cdot (-5) = +5a$, więc $-6a + 5a = -a$!'
      - text: '$4a^2 - a$'
        feedback: 'Wyrazy z $a^2$ się znoszą: $2a^2 - 2a^2 = 0$!'
      - text: '$a$'
        feedback: 'Sprawdź współczynniki przy $a$: $2a \cdot (-3) = -6a$ oraz $(-a) \cdot (-5) = +5a$, zatem $-6a + 5a = -a$.'
    explanation: |
      Wymnażamy oba nawiasy (pamiętając, że $(-a) \cdot (-5) = +5a$):

      $$
      2a(a - 3) - a(2a - 5) = 2a^2 - 6a - 2a^2 + 5a
      $$

      Wyrazy $2a^2$ i $-2a^2$ się znoszą, a $-6a + 5a = -a$:

      $$
      -a
      $$
```

## Podsumowanie

- **Mnożenie jednomianu przez sumę:** mnożymy czynnik przed nawiasem przez **każdy** wyraz w nawiasie, uważając na znaki (szczególnie gdy przed nawiasem stoi minus!).
- **Wyłączanie wspólnego jednomianu przed nawias:** szukamy największego wspólnego dzielnika liczb (NWD) oraz wszystkich wspólnych liter w najmniejszej występującej potędze.
- Jeśli wyłączamy przed nawias cały wyraz sumy, w nawiasie zostaje na jego miejscu **$1$** (lub **$-1$**), np. $9y^2 - 3y = 3y(3y - 1)$.
- Najlepszy nawyk po każdym wyłączaniu przed nawias to **dwusekundowe sprawdzenie**: wymnóż wynik z powrotem w pamięci i upewnij się, że wraca wyjściowe wyrażenie!
