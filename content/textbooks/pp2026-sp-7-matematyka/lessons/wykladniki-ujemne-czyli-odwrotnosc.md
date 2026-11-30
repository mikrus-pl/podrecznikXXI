---
title: "Wykładniki ujemne: co właściwie znaczy potęga z minusem?"
requirements: ["kl7-8.1.4", "kl7-8.5.3.c"]
minutes: 45
status: szkic
goals:
  - 'zrozumiesz na drabinie dzielenia, co naprawdę oznacza potęga o wykładniku ujemnym (np. $2^{-3}$),'
  - 'zapamiętasz raz na zawsze, że minus w wykładniku odwraca podstawę, a nie zmienia znaku wyniku na ujemny,'
  - 'zamienisz potęgi liczb całkowitych, ułamków zwykłych i dziesiętnych o wykładniku ujemnym na wykładnik dodatni,'
  - 'odróżnisz działanie minusa w wykładniku od działania minusa w podstawie potęgi.'
keywords: [wykładnik ujemny, odwrotność liczby, potęga, ułamek, drabina potęg]
---

## Jak pomnożyć dwójkę „minus trzy razy”?

Wiemy już, że $2^3 = 2 \cdot 2 \cdot 2 = 8$, bo mnożymy trzy dwójki. Ale co niby ma znaczyć zapis **$2^{-3}$**? Przecież nie da się napisać na kartce „minus trzech dwójek”! Pierwszy, bardzo naturalny odruch wielu osób to zgadywanie: *„Może to jest $-8$? Albo $-6$?”*

**Oba strzały są pudłem!** Żeby zobaczyć prawdziwą wartość $2^{-3}$, nie zgadujmy – po prostu **zejdźmy po drabinie potęg poniżej zera**, tak samo jak zrobiliśmy to przy $2^0 = 1$.

## Przedłużamy drabinę potęg w dół

Pamiętasz regułę z poprzedniej lekcji? Na drabinie potęg dwójki **każdy krok o jeden szczebel w dół to dzielenie przez $2$**. Zobacz, co dzieje się, gdy nie zatrzymamy się na zerze i zejdziemy jeszcze trzy szczeble niżej:

```scene
model: matematyka/drabina-poteg
title: Drabina potęg dwójki poniżej zera
caption: 'Schodź suwakiem w dół. Pod szczeblem zerowym klocek dzieli się na coraz mniejsze części.'
height: 500
params: { a: 2, kmin: -3, kmax: 3, k: 3 }
controls:
  - { id: k, label: Wykładnik, type: slider, min: -3, max: 3, step: 1, value: 3 }
steps:
  - title: Start
    text: '$2^3 = 8$ – osiem klocków.'
    focus: klocki
    state: { k: 3 }
  - title: Do zera
    text: 'Dzielimy przez $2$ szczebel po szczeblu: $4$, $2$, aż do $2^0 = 1$ – jednego klocka.'
    focus: jedynka
    state: { k: 0 }
  - title: Pierwszy szczebel pod zerem
    text: 'Dzielimy dalej: $1 : 2 = \frac{1}{2}$. Na szczeblu $-1$ stoi **pół klocka**: $2^{-1} = \frac{1}{2}$.'
    focus: klocki
    state: { k: -1 }
  - title: Ćwierć klocka
    text: '$\frac{1}{2} : 2 = \frac{1}{4}$, więc $2^{-2} = \frac{1}{4} = \frac{1}{2^2}$.'
    focus: w-dol
    state: { k: -2 }
  - title: Jedna ósma
    text: '$2^{-3} = \frac{1}{8} = \frac{1}{2^3}$ – coraz mniej, ale **wciąż więcej niż zero**. Minus w wykładniku nie robi z liczby liczby ujemnej.'
    focus: klocki
    state: { k: -3 }
parts:
  - id: szczebel
    name: Tu jesteś
    text: 'Szczebel o numerze $k$ to potęga o wykładniku $k$. Numer szczebla to wykładnik.'
  - id: w-dol
    name: Szczebel w dół
    text: 'Krok w dół to dzielenie przez podstawę.'
  - id: w-gore
    name: Szczebel w górę
    text: 'Krok w górę to mnożenie przez podstawę.'
  - id: jedynka
    name: Szczebel zerowy
    text: 'Tu stoi $a^0 = 1$ – wynik dzielenia $a : a$. Nad nim są liczby większe od $1$, pod nim ułamki.'
  - id: klocki
    name: Klocki
    text: 'Wartość potęgi. Klocek ma zawsze ten sam rozmiar, więc widać, ile razy liczba rośnie albo maleje.'
```

| wykładnik | potęga dwójki | dzielenie przez $2$ | wynik jako ułamek |
|---|---|---|---|
| $3$ | $2^3$ | start | $8$ |
| $2$ | $2^2$ | $8 : 2$ | $4$ |
| $1$ | $2^1$ | $4 : 2$ | $2$ |
| $0$ | $2^0$ | $2 : 2$ | $1$ |
| **$-1$** | **$2^{-1}$** | **$1 : 2$** | **$\frac{1}{2}$** |
| **$-2$** | **$2^{-2}$** | **$\frac{1}{2} : 2$** | **$\frac{1}{4} = \frac{1}{2^2}$** |
| **$-3$** | **$2^{-3}$** | **$\frac{1}{4} : 2$** | **$\frac{1}{8} = \frac{1}{2^3}$** |

Spójrz na ostatnią kolumnę! Czy pojawiła się tam choć jedna liczba ujemna? **ANI JEDNA!** Liczby stają się coraz mniejszymi ułamkami dodatnimi ($\frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \dots$), ale nigdy nie spadają poniżej zera!

Dokładnie tak samo działa drabina dla dziesiątki:

```derivation
title: 'Drabina potęg dziesiątki poniżej zera'
steps:
  - eq: '10^2 = 100'
    op: 'Dzielimy przez $10$ (jeden szczebel w dół)'
    why: 'Zmniejszenie wykładnika o $1$ zawsze oznacza podzielenie wartości przez podstawę $10$.'
  - eq: '10^1 = 10'
    op: 'Dzielimy przez $10$'
    why: 'Schodzimy na szczebel zerowy.'
  - eq: '10^0 = 1'
    op: 'Dzielimy przez $10$ (pierwszy szczebel pod zerem)'
    why: 'Dzielenie $1 : 10$ daje ułamek $\frac{1}{10}$, czyli $0{,}1$.'
  - eq: '10^{-1} = \frac{1}{10}'
    note: 'W zapisie dziesiętnym: $0{,}1$.'
    op: 'Dzielimy przez $10$'
    why: 'Dziesięć razy mniejsza liczba to jedna setna.'
  - eq: '10^{-2} = \frac{1}{100}'
    note: 'W zapisie dziesiętnym: $0{,}01$.'
    op: 'Dzielimy przez $10$'
    why: 'Kolejny krok w dół daje jedną tysięczną.'
  - eq: '10^{-3} = \frac{1}{1000}'
    note: 'W zapisie dziesiętnym: $0{,}001$.'
result: 'Każde zmniejszenie wykładnika o $1$ przesuwa przecinek o jedno miejsce w lewo – liczby maleją, ale zawsze pozostają dodatnie.'
```

```callout
kind: definicja
title: Złota reguła wykładnika ujemnego
text: |-
  **Minus w wykładniku NIE robi z liczby liczby ujemnej – on ODWRACA podstawę!** Dla każdej liczby $a \neq 0$ i liczby naturalnej $n$:

  $$
  a^{-n} = \frac{1}{a^n} = \left(\frac{1}{a}\right)^n
  $$

  W szczególności $a^{-1} = \frac{1}{a}$ (odwrotność liczby $a$).
```

## Wykładnik ujemny dla ułamków – błyskawiczny „fikołek”

Skoro minus w wykładniku zamienia podstawę na jej **odwrotność**, to co dzieje się, gdy w podstawie stoi już ułamek zwykły, np. $\left(\frac{2}{3}\right)^{-2}$?

Odwrotnością ułamka $\frac{2}{3}$ jest po prostu ułamek do góry nogami, czyli $\frac{3}{2}$! A gdy odwrócimy ułamek, **minus w wykładniku znika** (spełnił już swoje zadanie!):

```derivation
title: 'Przykład – odwracanie ułamka przy ujemnym wykładniku'
steps:
  - eq: '\left(\frac{2}{3}\right)^{-2}'
    op: 'Odwracamy ułamek i kasujemy minus w wykładniku'
    why: 'Odwrotnością $\frac{2}{3}$ jest $\frac{3}{2}$, a minus w wykładniku wykonał już swoją pracę.'
  - eq: '\left(\frac{3}{2}\right)^2'
    op: 'Podnosimy licznik i mianownik do kwadratu'
    why: 'Obliczamy $3^2 = 9$ oraz $2^2 = 4$.'
  - eq: '\frac{9}{4}'
    op: 'Wyłączamy całości z ułamka niewłaściwego'
    why: 'W dziewiątce mieszczą się dwie czwórki ($2 \cdot 4 = 8$) i zostaje $1$ reszty.'
  - eq: '2\frac{1}{4}'
result: 'Wartość potęgi $\left(\frac{2}{3}\right)^{-2}$ wynosi **$\frac{9}{4}$**, czyli **$2\frac{1}{4}$**.'
```

Dla każdych liczb $a \neq 0$ i $b \neq 0$:

$$
\left(\frac{a}{b}\right)^{-n} = \left(\frac{b}{a}\right)^n
$$

```scene
model: matematyka/prawa-dzialan-na-potegach
title: Wykładnik ujemny – czynniki pod kreską
caption: 'Przełącznik „Odwróć podstawę” robi fikołek: czynniki spod kreski wskakują nad nią jako odwrotności.'
height: 440
params: { tryb: potega, a: "2", n: -3, odwroc: false }
controls:
  - { id: n, label: Wykładnik, type: slider, min: -4, max: 4, step: 1, value: -3 }
  - id: a
    label: Podstawa
    type: choice
    options: [{ value: "2", label: "2" }, { value: "1/4", label: "1/4" }, { value: "4/3", label: "4/3" }]
  - { id: odwroc, label: Odwróć podstawę, type: toggle, value: false }
steps:
  - title: Czynniki pod kreską
    text: '$2^{-3}$ to trzy dwójki, ale **pod kreską ułamkową**: $\frac{1}{2 \cdot 2 \cdot 2} = \frac{1}{8}$.'
    focus: kreska
    state: { a: "2", n: -3, odwroc: false }
  - title: Fikołek podstawy
    text: 'To samo inaczej: każdą dwójkę zamieniamy na jej odwrotność $\frac{1}{2}$ i mnożymy nad kreską: $\frac{1}{2} \cdot \frac{1}{2} \cdot \frac{1}{2} = \frac{1}{8}$.'
    focus: czynniki
    state: { a: "2", n: -3, odwroc: true }
  - title: Z ułamka liczba całkowita
    text: 'W $\left(\frac{1}{4}\right)^{-3}$ fikołek zamienia $\frac{1}{4}$ w $4$: $4 \cdot 4 \cdot 4 = 64$.'
    focus: wynik
    state: { a: "1/4", n: -3, odwroc: true }
  - title: Dowolny ułamek
    text: '$\left(\frac{4}{3}\right)^{-2}$: odwracamy na $\frac{3}{4}$, minus w wykładniku znika: $\frac{3}{4} \cdot \frac{3}{4} = \frac{9}{16}$.'
    focus: czynniki
    state: { a: "4/3", n: -2, odwroc: true }
parts:
  - id: zapis
    name: Zapis potęgi
    text: 'Na dole **podstawa** (jaki czynnik), u góry **wykładnik** (ile czynników).'
  - id: czynniki
    name: Czynniki
    text: 'Każdy klocek to jeden czynnik równy podstawie.'
  - id: kreska
    name: Kreska ułamkowa
    text: 'Przy wykładniku ujemnym czynniki stoją pod kreską: dzielimy przez nie.'
  - id: pary
    name: Pary minusów
    text: 'Dwa czynniki ujemne dają plus. Minus bez pary zostaje.'
  - id: minus
    name: Minus przed potęgą
    text: 'Gdy nie ma nawiasu, wykładnik nie widzi minusa – minus działa dopiero na wynik potęgi.'
  - id: wynik
    name: Rachunek
    text: 'Iloczyn wszystkich czynników – wartość potęgi.'
```

Zobacz, jak szybko liczy się dzięki temu pozornie trudne przykłady:

```derivation
title: 'Trzy przykłady – ułamek zwykły, dziesiętny i liczba mieszana'
steps:
  - label: 'Przykład 1 – Ułamek $\frac{1}{4}$ do potęgi $-3$'
    eq: '\left(\frac{1}{4}\right)^{-3}'
    op: 'Odwracamy ułamek na $\frac{4}{1} = 4$ i kasujemy minus w wykładniku'
    why: 'Odwrotnością ułamka o liczniku $1$ jest liczba całkowita.'
  - eq: '4^3'
    op: 'Obliczamy trzecią potęgę czwórki ($4 \cdot 4 \cdot 4$)'
    why: 'Z małego ułamka przy ujemnym wykładniku powstaje duża liczba całkowita.'
  - eq: '64'
    op: 'Przechodzimy do przykładu z ułamkiem dziesiętnym'
    why: 'Ułamek dziesiętny najlepiej zamienić najpierw na ułamek zwykły.'
  - label: 'Przykład 2 – Ułamek dziesiętny $(0{,}5)^{-2}$'
    eq: '(0{,}5)^{-2}'
    op: 'Zamieniamy $0{,}5$ na ułamek zwykły $\frac{1}{2}$'
    why: 'Ułamek zwykły łatwo odwrócić do góry nogami.'
  - eq: '\left(\frac{1}{2}\right)^{-2}'
    op: 'Odwracamy $\frac{1}{2}$ na $2$ i usuwamy minus z wykładnika'
    why: 'Odwrotnością połowy jest $2$.'
  - eq: '2^2'
    op: 'Obliczamy kwadrat dwójki'
    why: 'Mnożymy $2 \cdot 2 = 4$.'
  - eq: '4'
    op: 'Przechodzimy do przykładu z liczbą mieszaną'
    why: 'Liczbę mieszaną zawsze najpierw zamieniamy na ułamek niewłaściwy.'
  - label: 'Przykład 3 – Liczba mieszana $\left(1\frac{1}{2}\right)^{-2}$'
    eq: '\left(1\frac{1}{2}\right)^{-2}'
    op: 'Zamieniamy $1\frac{1}{2}$ na ułamek niewłaściwy $\frac{3}{2}$'
    why: 'Nie wolno odwracać osobno całości i części ułamkowej.'
  - eq: '\left(\frac{3}{2}\right)^{-2}'
    op: 'Odwracamy ułamek na $\frac{2}{3}$ i kasujemy minus w wykładniku'
    why: 'Minus w wykładniku zamienia podstawę na jej odwrotność.'
  - eq: '\left(\frac{2}{3}\right)^2'
    op: 'Podnosimy licznik i mianownik do kwadratu'
    why: 'Liczymy $2^2 = 4$ oraz $3^2 = 9$.'
  - eq: '\frac{4}{9}'
result: 'Otrzymaliśmy kolejno: **$64$**, **$4$** oraz **$\frac{4}{9}$**.'
```

```steps
title: 'Uniwersalny przepis na każdą potęgę z ujemnym wykładnikiem'
steps:
  - icon: 🔄
    title: 'Krok 1: Zapisz podstawę jako ułamek zwykły'
    text: 'Liczbę całkowitą $5$ widzisz jako $\frac{5}{1}$, ułamek dziesiętny $0{,}2$ jako $\frac{1}{5}$, a liczbę mieszaną $1\frac{1}{3}$ jako $\frac{4}{3}$.'
  - icon: 🤸
    title: 'Krok 2: Zrób „fikołek” podstawy i skasuj minus w wykładniku'
    text: 'Odwracasz ułamek do góry nogami, a wykładnik staje się dodatni: $\left(\frac{4}{3}\right)^{-2} = \left(\frac{3}{4}\right)^2$.'
  - icon: ✨
    title: 'Krok 3: Policz zwykłą potęgę o dodatnim wykładniku'
    text: '$\left(\frac{3}{4}\right)^2 = \frac{9}{16}$. Gotowe – zero pomyłek!'
done: Odwracasz ułamek, znika minus w wykładniku i liczysz jak zwykle!
```

## Dwa minusy o zupełnie różnych rolach!

Co zrobić, gdy minus pojawi się jednocześnie **w podstawie** i **w wykładniku**, na przykład $(-2)^{-3}$ albo $(-2)^{-2}$? Pamiętaj, że te dwa minusy wykonują **zupełnie inną pracę** – nigdy się nawzajem „nie znoszą”!

- **Minus w wykładniku** $\to$ odwraca podstawę (robi fikołek).
- **Minus w podstawie** $\to$ pilnuje znaku liczby (znika tylko przy parzystym wykładniku, jeśli stoi w nawiasie!).

```scene
model: matematyka/prawa-dzialan-na-potegach
title: Minus w wykładniku i minus w podstawie
caption: 'Ten sam model na liczbie −4: wykładnik ujemny odwraca podstawę, a minusy podstawy łączą się w pary.'
height: 440
params: { tryb: potega, a: "-4", n: -2, nawias: true, odwroc: true, pary: true }
controls:
  - { id: n, label: Wykładnik, type: slider, min: -4, max: -1, step: 1, value: -2 }
  - { id: nawias, label: 'Nawias: (−4)', type: toggle, value: true }
  - { id: odwroc, label: Odwróć podstawę, type: toggle, value: true }
  - { id: pary, label: Pokaż pary minusów, type: toggle, value: true }
steps:
  - title: Dwa minusy, dwie prace
    text: 'W $(-4)^{-2}$ minus w **wykładniku** sprowadza czynniki pod kreskę, a minus w **podstawie** zostaje w każdym czynniku: $\frac{1}{(-4) \cdot (-4)}$.'
    focus: kreska
    state: { n: -2, nawias: true, odwroc: false, pary: false }
  - title: Fikołek
    text: 'Odwracamy podstawę: $-4 \to -\frac{1}{4}$. Minus z wykładnika znika, minus podstawy zostaje.'
    focus: czynniki
    state: { n: -2, nawias: true, odwroc: true, pary: false }
  - title: Para minusów
    text: 'Dwa czynniki ujemne tworzą parę: $\left(-\frac{1}{4}\right)^2 = +\frac{1}{16}$.'
    focus: pary
    state: { n: -2, nawias: true, odwroc: true, pary: true }
  - title: Wykładnik nieparzysty
    text: '$(-4)^{-3} = \left(-\frac{1}{4}\right)^3$: jedna para i jeden minus bez pary, więc wynik $-\frac{1}{64}$ jest ujemny.'
    focus: pary
    state: { n: -3, nawias: true, odwroc: true, pary: true }
  - title: Bez nawiasu
    text: 'W $-4^{-2}$ wykładnik odwraca **tylko czwórkę**, a minus czeka z przodu: $-\left(\frac{1}{4}\right)^2 = -\frac{1}{16}$.'
    focus: minus
    state: { n: -2, nawias: false, odwroc: true }
parts:
  - id: zapis
    name: Zapis potęgi
    text: 'Na dole **podstawa** (jaki czynnik), u góry **wykładnik** (ile czynników).'
  - id: czynniki
    name: Czynniki
    text: 'Każdy klocek to jeden czynnik równy podstawie.'
  - id: kreska
    name: Kreska ułamkowa
    text: 'Przy wykładniku ujemnym czynniki stoją pod kreską: dzielimy przez nie.'
  - id: pary
    name: Pary minusów
    text: 'Dwa czynniki ujemne dają plus. Minus bez pary zostaje.'
  - id: minus
    name: Minus przed potęgą
    text: 'Gdy nie ma nawiasu, wykładnik nie widzi minusa – minus działa dopiero na wynik potęgi.'
  - id: wynik
    name: Rachunek
    text: 'Iloczyn wszystkich czynników – wartość potęgi.'
```

Porównaj uważnie cztery podobne zapisy w tabeli:

| zapis | co robi minus w wykładniku? | co dzieje się ze znakiem? | wynik |
|---|---|---|---|
| $2^{-3}$ | odwraca $2 \to \frac{1}{2}$ | brak minusa w podstawie | $\left(\frac{1}{2}\right)^3 = \frac{1}{8}$ |
| $(-2)^{-3}$ | odwraca $-2 \to -\frac{1}{2}$ | wykładnik $3$ nieparzysty $\to$ minus zostaje | $\left(-\frac{1}{2}\right)^3 = -\frac{1}{8}$ |
| $(-2)^{-2}$ | odwraca $-2 \to -\frac{1}{2}$ | wykładnik $2$ parzysty (w nawiasie!) $\to$ plus! | $\left(-\frac{1}{2}\right)^2 = +\frac{1}{4}$ |
| $-2^{-2}$ | odwraca tylko $2 \to \frac{1}{2}$ | brak nawiasu $\to$ minus czeka z przodu! | $-\left(\frac{1}{2}\right)^2 = -\frac{1}{4}$ |

```callout
kind: uwaga
title: Nie skracaj minusa z podstawy z minusem z wykładnika!
text: 'Błąd, na który trzeba szczególnie uważać: $(-2)^{-3}$ to **NIE jest** $2^3 = 8$! Minus w podstawie mówi, że liczba leży po lewej stronie zera, a minus w wykładniku mówi, że mamy wziąć odwrotność. Liczymy kolejno: odwracamy $-\frac{1}{2}$ i podnosimy do trzeciej potęgi: $-\frac{1}{8}$.'
```

## Poćwicz odwracanie potęg

```match
title: Połącz potęgę o ujemnym wykładniku z jej wartością
pairs:
  - { left: '$5^{-2}$', right: '$\frac{1}{25}$' }
  - { left: '$\left(\frac{2}{3}\right)^{-2}$', right: '$\frac{9}{4}$' }
  - { left: '$\left(\frac{1}{3}\right)^{-3}$', right: '$27$' }
  - { left: '$(-2)^{-3}$', right: '$-\frac{1}{8}$' }
  - { left: '$(0{,}5)^{-2}$', right: '$4$' }
```

```reveal
title: 'Zadanie 1: Różnica dwóch potęg z ujemnym wykładnikiem'
prompt: 'Oblicz wartość wyrażenia $\left(\frac{2}{5}\right)^{-2} - 4^{-1}$.'
hint: 'W pierwszym składniku odwróć ułamek i podnieś do kwadratu. W drugim zamień $4^{-1}$ na $\frac{1}{4}$.'
steps:
  - label: 'Start'
    eq: '\left(\frac{2}{5}\right)^{-2} - 4^{-1}'
    op: 'Odwracamy obie podstawy i zmieniamy wykładniki na dodatnie'
    why: 'Odwrotnością $\frac{2}{5}$ jest $\frac{5}{2}$, a odwrotnością $4$ jest $\frac{1}{4}$.'
  - eq: '\left(\frac{5}{2}\right)^2 - \frac{1}{4}'
    op: 'Obliczamy kwadrat ułamka $\frac{5}{2}$'
    why: 'Podnosimy do kwadratu licznik ($5^2 = 25$) i mianownik ($2^2 = 4$).'
  - eq: '\frac{25}{4} - \frac{1}{4}'
    op: 'Odejmujemy liczniki ułamków o wspólnym mianowniku $4$'
    why: 'Oba ułamki mają już mianownik $4$, więc liczymy $25 - 1 = 24$.'
  - eq: '\frac{24}{4}'
    op: 'Dzielimy $24$ przez $4$'
    why: 'Ułamek skraca się dokładnie do liczby całkowitej.'
  - eq: '6'
result: 'Wartość wyrażenia wynosi **$6$**.'
```

```reveal
title: 'Zadanie 2: Ujemne podstawy i ułamek dziesiętny'
prompt: 'Oblicz wartość wyrażenia $(-2)^{-2} + (-2)^{-3} + (0{,}5)^{-1}$.'
hint: 'Policz każdy składnik osobno: sprawdź znak dla wykładnika parzystego i nieparzystego oraz zamień $0{,}5$ na $\frac{1}{2}$.'
steps:
  - label: 'Start'
    eq: '(-2)^{-2} + (-2)^{-3} + (0{,}5)^{-1}'
    op: 'Zamieniamy $0{,}5$ na $\frac{1}{2}$ i odwracamy każdą z trzech podstaw'
    why: 'Minus w wykładniku odwraca podstawę ($-2 \to -\frac{1}{2}$ oraz $\frac{1}{2} \to 2$), a minus podstawy zostaje w nawiasie.'
  - eq: '\left(-\frac{1}{2}\right)^2 + \left(-\frac{1}{2}\right)^3 + 2^1'
    op: 'Obliczamy każdą potęgę, uważając na znaki'
    why: 'Parzysta potęga daje wynik dodatni ($\frac{1}{4}$), nieparzysta zachowuje minus ($-\frac{1}{8}$), a $2^1 = 2$.'
  - eq: '\frac{1}{4} - \frac{1}{8} + 2'
    op: 'Sprowadzamy $\frac{1}{4}$ do wspólnego mianownika $8$'
    why: 'Rozszerzamy ułamek $\frac{1}{4}$ przez $2$, otrzymując $\frac{2}{8}$.'
  - eq: '\frac{2}{8} - \frac{1}{8} + 2'
    op: 'Odejmujemy ułamki ($\frac{2}{8} - \frac{1}{8} = \frac{1}{8}$) i dodajemy $2$'
    why: 'Zostaje $\frac{1}{8} + 2$, co zapisujemy jako liczbę mieszaną.'
  - eq: '2\frac{1}{8}'
result: 'Wartość wyrażenia wynosi **$2\frac{1}{8}$**.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Ile wynosi wartość potęgi $3^{-2}$?'
    options:
      - text: '$\frac{1}{9}$'
        correct: true
      - text: '$-9$'
        feedback: 'Minus w wykładniku NIE zmienia znaku na ujemny! On odwraca podstawę: $3^{-2} = \frac{1}{3^2} = \frac{1}{9}$.'
      - text: '$-6$'
        feedback: 'Nie mnożymy $3 \cdot (-2)$! Wykładnik ujemny odwraca liczbę: $3^{-2} = \frac{1}{3^2} = \frac{1}{9}$.'
      - text: '$\frac{1}{6}$'
        feedback: 'W mianowniku stoi $3^2 = 3 \cdot 3 = 9$, a nie $3 \cdot 2 = 6$. Poprawny wynik to $\frac{1}{9}$.'
  - question: 'Ile wynosi $\left(\frac{2}{3}\right)^{-2}$?'
    options:
      - text: '$\frac{9}{4}$'
        correct: true
      - text: '$-\frac{4}{9}$'
        feedback: 'Minus w wykładniku odwraca ułamek ($\frac{2}{3} \to \frac{3}{2}$), a nie stawia minusa przed wynikiem! $\left(\frac{3}{2}\right)^2 = \frac{9}{4}$.'
      - text: '$\frac{4}{9}$'
        feedback: 'To byłaby wartość $\left(\frac{2}{3}\right)^2$ z dodatnim wykładnikiem. Z minusem w wykładniku najpierw odwracamy ułamek: $\left(\frac{3}{2}\right)^2 = \frac{9}{4}$.'
      - text: '$\frac{3}{2}$'
        feedback: 'Ułamek odwrócono, ale zapomniano podnieść go do drugiej potęgi! $\left(\frac{3}{2}\right)^2 = \frac{9}{4}$.'
  - question: 'Ile wynosi $\left(\frac{1}{5}\right)^{-3}$?'
    options:
      - text: '$125$'
        correct: true
      - text: '$\frac{1}{125}$'
        feedback: 'Odwrotnością ułamka $\frac{1}{5}$ jest liczba całkowita $5$! Zatem $\left(\frac{1}{5}\right)^{-3} = 5^3 = 125$.'
      - text: '$-125$'
        feedback: 'Podstawa $\frac{1}{5}$ jest dodatnia, więc potęga też jest dodatnia! Minus w wykładniku tylko odwraca ułamek.'
      - text: '$15$'
        feedback: 'Po odwróceniu ułamka liczymy $5^3 = 5 \cdot 5 \cdot 5 = 125$, a nie $5 \cdot 3 = 15$.'
  - question: 'Ile wynosi $(-2)^{-3}$?'
    options:
      - text: '$-\frac{1}{8}$'
        correct: true
      - text: '$8$'
        feedback: 'Minus z podstawy i minus z wykładnika nie kasują się nawzajem! Odwracamy podstawę do $-\frac{1}{2}$ i podnosimy do trzeciej potęgi: $-\frac{1}{8}$.'
      - text: '$\frac{1}{8}$'
        feedback: 'Wykładnik $-3$ jest nieparzysty, więc ujemna podstawa zachowuje znak minus: $\left(-\frac{1}{2}\right)^3 = -\frac{1}{8}$.'
      - text: '$-8$'
        feedback: 'Nie zapominaj o działaniu minusa w wykładniku – odwraca on dwójkę na $\frac{1}{2}$, dając $-\frac{1}{8}$.'
  - question: 'Która z poniższych liczb jest NAJWIĘKSZA?'
    options:
      - text: '$\left(\frac{1}{2}\right)^{-2}$'
        correct: true
      - text: '$2^{-3}$'
        feedback: '$2^{-3} = \frac{1}{8}$, natomiast $\left(\frac{1}{2}\right)^{-2} = 2^2 = 4$.'
      - text: '$3^{-2}$'
        feedback: '$3^{-2} = \frac{1}{9}$, a odwrócenie ułamka $\frac{1}{2}$ w $\left(\frac{1}{2}\right)^{-2}$ daje aż $4$.'
      - text: '$10^{-1}$'
        feedback: '$10^{-1} = 0{,}1$, podczas gdy $\left(\frac{1}{2}\right)^{-2} = 2^2 = 4$.'
```

## Podsumowanie

- **Wykładnik ujemny nie zmienia znaku liczby na ujemny – odwraca podstawę:** $a^{-n} = \frac{1}{a^n}$ (dla $a \neq 0$).
- Dla ułamka zwykłego minus w wykładniku robi prosty „fikołek”: $\left(\frac{a}{b}\right)^{-n} = \left(\frac{b}{a}\right)^n$.
- Ułamki dziesiętne (np. $0{,}5 = \frac{1}{2}$) oraz liczby mieszane (np. $1\frac{1}{2} = \frac{3}{2}$) zamieniaj najpierw na ułamki zwykłe, a dopiero potem odwracaj.
- Minus w podstawie i minus w wykładniku wykonują dwie różne prace i **nigdy się nawzajem nie kasują**: $(-2)^{-3} = -\frac{1}{8}$, $(-2)^{-2} = \frac{1}{4}$, $-2^{-2} = -\frac{1}{4}$.
