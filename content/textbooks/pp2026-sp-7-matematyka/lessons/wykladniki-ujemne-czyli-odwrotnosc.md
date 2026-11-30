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
idea: 'Każdy szczebel w dół zmniejsza wykładnik o $1$ i dzieli wartość przez $10$ – bo potęga o wykładniku mniejszym o $1$ ma w iloczynie o jedną dziesiątkę mniej. Schodzimy tak samo dalej, poniżej zera, i patrzymy, co wychodzi.'
steps:
  - eq: '10^2 = 100'
    op: 'Dzielimy przez $10$'
    why: '$10^2 = 10 \cdot 10$, a $10^1$ ma o jeden czynnik $10$ mniej. Zabrać jeden czynnik z iloczynu to podzielić przez niego.'
  - eq: '10^1 = 10'
    op: 'Dzielimy przez $10$'
    why: 'Na szczeblu zerowym wychodzi $10 : 10 = 1$. Dlatego $10^0 = 1$ – tak wynika z drabiny.'
  - eq: '10^0 = 1'
    op: 'Dzielimy przez $10$ – pierwszy szczebel pod zerem'
    why: 'Drabina działa dalej tak samo: kolejny szczebel to znowu dzielenie przez $10$. A $1 : 10$ to ułamek $\frac{1}{10}$ – liczba mała, ale dodatnia.'
  - eq: '10^{-1} = \frac{1}{10}'
    note: 'W zapisie dziesiętnym: $0{,}1$.'
    op: 'Dzielimy przez $10$'
    why: 'Podzielić $\frac{1}{10}$ przez $10$ to wziąć dziesiątą część jednej dziesiątej: kawałki są $10$ razy mniejsze, więc mianownik rośnie $10$ razy.'
  - eq: '10^{-2} = \frac{1}{100}'
    note: 'W zapisie dziesiętnym: $0{,}01$.'
    op: 'Dzielimy przez $10$'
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
task: '\left(\frac{2}{3}\right)^{-2}'
idea: 'Minus w wykładniku nie robi liczby ujemnej – on odwraca podstawę: $a^{-n} = \left(\frac{1}{a}\right)^n$. Odwrotność ułamka to ten sam ułamek „do góry nogami”. Po odwróceniu zostaje zwykła potęga z dodatnim wykładnikiem.'
steps:
  - eq: '\left(\frac{2}{3}\right)^{-2}'
    op: 'Odwracamy ułamek – wykładnik staje się dodatni'
    why: 'Odwrotnością $\frac{2}{3}$ jest $\frac{3}{2}$, bo $\frac{2}{3} \cdot \frac{3}{2} = 1$. Minus w wykładniku „zużył się” na to odwrócenie, więc dalej liczymy zwykły kwadrat.'
  - eq: '\left(\frac{3}{2}\right)^2'
    op: 'Podnosimy do kwadratu licznik i mianownik'
    why: 'Kwadrat to ułamek razy on sam: $\frac{3}{2} \cdot \frac{3}{2} = \frac{3 \cdot 3}{2 \cdot 2}$ – liczniki mnożymy przez siebie i mianowniki przez siebie.'
  - eq: '\frac{9}{4}'
    op: 'Wyłączamy całości'
    why: 'W $9$ mieszczą się dwie czwórki ($2 \cdot 4 = 8$) i zostaje $1$ – czyli $2$ całe i $\frac{1}{4}$.'
final: '\left(\frac{2}{3}\right)^{-2} = \frac{9}{4} = 2\frac{1}{4}'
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
idea: 'Zawsze ten sam plan: podstawę zapisujemy jako ułamek zwykły, odwracamy go (minus w wykładniku znika) i liczymy zwykłą potęgę.'
parts:
  - label: 'Przykład 1 – ułamek zwykły'
    steps:
      - eq: '\left(\frac{1}{4}\right)^{-3}'
        op: 'Odwracamy ułamek: $\frac{4}{1} = 4$'
        why: 'Odwrotnością ułamka z licznikiem $1$ jest liczba całkowita – jedna czwarta mieści się w jedności $4$ razy.'
      - eq: '4^3'
        op: 'Trzecia potęga: $4 \cdot 4 \cdot 4$'
        why: 'Z małego ułamka przy ujemnym wykładniku powstaje duża liczba – odwrócenie zamienia „mało” na „dużo”.'
    final: '\left(\frac{1}{4}\right)^{-3} = 64'
  - label: 'Przykład 2 – ułamek dziesiętny'
    steps:
      - eq: '(0{,}5)^{-2}'
        op: 'Zamieniamy $0{,}5$ na ułamek zwykły'
        why: 'Ułamka dziesiętnego nie odwrócimy „do góry nogami”, a zwykły – tak. $0{,}5$ to pięć dziesiątych, czyli połowa.'
      - eq: '\left(\frac{1}{2}\right)^{-2}'
        op: 'Odwracamy: $\frac{2}{1} = 2$'
        why: 'Odwrotność połowy to $2$, bo $\frac{1}{2} \cdot 2 = 1$. Minus w wykładniku znika.'
      - eq: '2^2'
    final: '(0{,}5)^{-2} = 4'
  - label: 'Przykład 3 – liczba mieszana'
    steps:
      - eq: '\left(1\frac{1}{2}\right)^{-2}'
        op: 'Zamieniamy na ułamek niewłaściwy: $1\frac{1}{2} = \frac{3}{2}$'
        why: 'Odwracamy całą liczbę, a nie jej kawałki: $1\frac{1}{2} = \frac{2}{2} + \frac{1}{2} = \frac{3}{2}$. Odwrócenie samej części ułamkowej dałoby zły wynik.'
      - eq: '\left(\frac{3}{2}\right)^{-2}'
        op: 'Odwracamy ułamek – wykładnik staje się dodatni'
        why: 'Odwrotność $\frac{3}{2}$ to $\frac{2}{3}$, bo $\frac{3}{2} \cdot \frac{2}{3} = 1$.'
      - eq: '\left(\frac{2}{3}\right)^2'
        op: 'Licznik i mianownik do kwadratu'
        why: '$\frac{2}{3} \cdot \frac{2}{3} = \frac{2 \cdot 2}{3 \cdot 3}$ – liczniki mnożymy przez siebie i mianowniki przez siebie.'
    final: '\left(1\frac{1}{2}\right)^{-2} = \frac{4}{9}'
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
idea: 'Minus w wykładniku odwraca podstawę: $a^{-n} = \left(\frac{1}{a}\right)^n$. Po odwróceniu zostaje zwykły kwadrat ułamka, a na końcu odejmowanie ułamków o wspólnym mianowniku.'
steps:
  - eq: '\left(\frac{2}{5}\right)^{-2} - 4^{-1}'
    op: 'Odwracamy obie podstawy – wykładniki stają się dodatnie'
    why: 'Odwrotność $\frac{2}{5}$ to $\frac{5}{2}$, a odwrotność $4$ to $\frac{1}{4}$. Przy wykładniku $-1$ zostaje sama odwrotność, bo $\left(\frac{1}{4}\right)^1 = \frac{1}{4}$.'
  - eq: '\left(\frac{5}{2}\right)^2 - \frac{1}{4}'
    op: 'Kwadrat ułamka: licznik i mianownik do kwadratu'
    why: '$\frac{5}{2} \cdot \frac{5}{2} = \frac{5 \cdot 5}{2 \cdot 2} = \frac{25}{4}$.'
  - eq: '\frac{25}{4} - \frac{1}{4}'
    op: 'Odejmujemy liczniki'
    why: 'Oba ułamki mają mianownik $4$, czyli liczą te same kawałki – ćwiartki. $25$ ćwiartek minus $1$ ćwiartka to $24$ ćwiartki.'
  - eq: '\frac{24}{4}'
    op: 'Dzielimy $24 : 4$'
final: '\left(\frac{2}{5}\right)^{-2} - 4^{-1} = 6'
```

```reveal
title: 'Zadanie 2: Ujemne podstawy i ułamek dziesiętny'
prompt: 'Oblicz wartość wyrażenia $(-2)^{-2} + (-2)^{-3} + (0{,}5)^{-1}$.'
hint: 'Policz każdy składnik osobno: sprawdź znak dla wykładnika parzystego i nieparzystego oraz zamień $0{,}5$ na $\frac{1}{2}$.'
idea: 'Minus w wykładniku odwraca podstawę, ale **nie zmienia jej znaku**: odwrotnością $-2$ jest $-\frac{1}{2}$. O znaku wyniku decyduje potem wykładnik: parzysta liczba minusów w iloczynie daje plus, nieparzysta – minus.'
steps:
  - eq: '(-2)^{-2} + (-2)^{-3} + (0{,}5)^{-1}'
    op: 'Odwracamy każdą podstawę'
    why: 'Odwrotność $-2$ to $-\frac{1}{2}$, bo $(-2) \cdot \left(-\frac{1}{2}\right) = 1$. A $0{,}5 = \frac{1}{2}$, więc jego odwrotność to $2$.'
  - eq: '\left(-\frac{1}{2}\right)^2 + \left(-\frac{1}{2}\right)^3 + 2^1'
    op: 'Liczymy potęgi, pilnując znaków'
    why: 'Kwadrat to dwa czynniki $-\frac{1}{2}$ – dwa minusy dają plus: $\frac{1}{4}$. Sześcian to trzy czynniki – para minusów daje plus, a trzeci minus zostaje: $-\frac{1}{8}$.'
  - eq: '\frac{1}{4} - \frac{1}{8} + 2'
    op: 'Rozszerzamy $\frac{1}{4}$ do ósemek'
    why: 'Odejmować wprost można tylko ułamki o tym samym mianowniku. Mnożymy licznik i mianownik przez $2$: $\frac{1}{4} = \frac{2}{8}$ – wartość się nie zmienia.'
  - eq: '\frac{2}{8} - \frac{1}{8} + 2'
    op: 'Odejmujemy ułamki'
  - eq: '\frac{1}{8} + 2'
    op: 'Zapisujemy jako liczbę mieszaną'
final: '(-2)^{-2} + (-2)^{-3} + (0{,}5)^{-1} = 2\frac{1}{8}'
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
