---
title: 'Potęgi ułamków, nawiasy i bezpieczna kolejność działań'
requirements: ["kl4-6.II.8", "kl4-6.II.9", "kl4-6.V.5", "kl4-6.V.7"]
minutes: 45
status: szkic
goals:
  - 'obliczysz potęgi liczb naturalnych oraz rozpoznasz dwucyfrowe kwadraty i sześciany,'
  - 'bezbłędnie obliczysz potęgi ułamków zwykłych, liczb mieszanych i ułamków dziesiętnych, zwracając uwagę na nawiasy,'
  - 'zastosujesz hierarchię kolejności działań w wyrażeniach z nawiasami zagnieżdżonymi i kreską ułamkową,'
  - 'wykryjesz i poprawisz typowe błędy rachunkowe w gotowych rozwiązaniach.'
keywords: [potęga, podstawa, wykładnik, kwadrat, sześcian, potęgi ułamków, nawiasy zagnieżdżone, kolejność działań]
---

## Dlaczego jeden zapis nie może mieć dwóch wyników?

Wyobraź sobie, że dwie osoby liczą to samo wyrażenie:
$$
20 - 12 : 4 + 2 \cdot 3^2
$$
Pierwsza liczy po kolei od lewej do prawej i dostaje $36$. Druga stosuje zasady kolejności działań i dostaje $35$. Który wynik jest prawdziwy?

Zobacz, jak każda z tych osób **czyta** ten sam zapis – drzewko pokazuje, co z czym liczy się najpierw.

```scene
model: matematyka/kolejnosc-i-nawiasy-drzewko
title: Jeden zapis, dwa drzewka
caption: 'U góry zapis, pod nim drzewko: w górnym rzędzie liczby, niżej działania. Policzyć można tylko działanie, które ma nad sobą same liczby. Klikaj „Dalej” albo podświetlone działanie. Przerywane nawiasy dokłada po cichu błędny odczyt.'
height: 480
params: { wyrazenie: wstep, odczyt: zly, krok: 0 }
controls:
  - id: odczyt
    label: Odczyt
    type: choice
    options: [{ value: zly, label: po kolei od lewej }, { value: zasady, label: według zasad }]
  - { id: zgadnij, label: Twoja kolej, type: toggle, value: false }
steps:
  - title: Liczenie po kolei
    text: 'Kto liczy po kolei, ten po cichu dokłada nawiasy (przerywane): najpierw $20 - 12$, potem $: 4$, potem $+ 2$, a na końcu mnoży przez $3^2$.'
    focus: zapis
    state: { wyrazenie: wstep, odczyt: zly, krok: 0, zgadnij: false }
  - title: Wychodzi 36
    text: 'Po kolei: $8 : 4 = 2$, $2 + 2 = 4$, $4 \cdot 9 = 36$. Ale tych nawiasów w zapisie wcale nie było!'
    state: { wyrazenie: wstep, odczyt: zly, krok: 5, zgadnij: false }
  - title: Drzewko według zasad
    text: 'Według zasad $12 : 4$ i $2 \cdot 3^2$ to dwie osobne gałęzie. Na samym dole wisi ostatnie działanie – dodawanie.'
    focus: drzewko
    state: { wyrazenie: wstep, odczyt: zasady, krok: 0, zgadnij: false }
  - title: Najpierw potęga
    text: 'Potęga ma nad sobą same liczby i stoi wyżej niż mnożenie: $3^2 = 9$.'
    focus: nastepne
    state: { wyrazenie: wstep, odczyt: zasady, krok: 1, zgadnij: false }
  - title: Mnożenie i dzielenie
    text: '$12 : 4 = 3$ i $2 \cdot 9 = 18$. Zostaje $20 - 3 + 18$.'
    state: { wyrazenie: wstep, odczyt: zasady, krok: 3, zgadnij: false }
  - title: Od lewej do prawej
    text: '$20 - 3 = 17$, a $17 + 18 = 35$. Ten sam zapis musi dać każdemu ten sam wynik – dlatego obowiązują zasady.'
    focus: komunikat
    state: { wyrazenie: wstep, odczyt: zasady, krok: 5, zgadnij: false }
  - title: Twoja kolej
    text: 'Włączony tryb „Twoja kolej”: nic nie jest podświetlone. Klikaj działania, które da się teraz policzyć – w zapisie albo w drzewku.'
    state: { wyrazenie: wstep, odczyt: zasady, krok: 0, zgadnij: true }
parts:
  - id: zapis
    name: Zapis
    text: 'Wyrażenie tak, jak stoi w zeszycie. Podświetlone jest działanie, które liczymy teraz.'
  - id: drzewko
    name: Drzewko działań
    text: 'Każde działanie wisi pod liczbami, których potrzebuje. Im niżej, tym później je liczymy.'
  - id: lisc
    name: Liczby
    text: 'Górny rząd drzewka to liczby, które już mamy. Policzone działanie wskakuje tu jako nowa liczba.'
  - id: nastepne
    name: Następne działanie
    text: 'Ma nad sobą same liczby i jest pierwsze w kolejności działań. Kliknij je, żeby je policzyć.'
  - id: nawias
    name: Dołożony nawias
    text: 'Gałąź, którą błędny odczyt zamyka w nawiasie, choć w zapisie go nie ma.'
  - id: komunikat
    name: Co już policzono i dlaczego teraz to
    text: 'Pod drzewkiem: ostatni rachunek, następne działanie i powód.'
  - id: przyciski
    name: Wstecz i dalej
    text: 'Cofają albo liczą jedno działanie. Na końcu „Od nowa”.'
```

Matematyka ma swój **kodeks drogowy** – właśnie po to, by każdy człowiek i każdy komputer na świecie odczytywał ten sam zapis dokładnie tak samo. W tej lekcji opanujesz potęgi ułamków, nawiasy w nawiasach oraz zasady kolejności działań. Pamiętaj przy tym o jednej ważnej rzeczy: **błąd to wskazówka, nie porażka**! Dlatego w drugiej części lekcji pobawimy się w detektywów błędów – nic nie uczy tak dobrze jak złapanie pułapki na gorącym uczynku.

## Potęgi liczb naturalnych – kwadraty, sześciany i wyższe wykładniki

Potęgowanie to skrócony zapis wielokrotnego mnożenia tej samej liczby przez siebie:
$$
a^n = \underbrace{a \cdot a \cdot \ldots \cdot a}_{n\text{ czynników}}
$$
Liczbę $a$ nazywamy **podstawą potęgi**, a liczbę $n$ – **wykładnikiem** (mówi, ile razy podstawa występuje w iloczynie). Dodatkowo dla każdej liczby $a^1 = a$ (jeden czynnik).

W klasie VI warto błyskawicznie rozpoznawać wszystkie **dwucyfrowe kwadraty i sześciany** liczb naturalnych oraz pierwsze potęgi dwójki, trójki i dziesiątki:

| Rodzaj | Przykłady warte zapamiętania |
| :--- | :--- |
| **Dwucyfrowe kwadraty** | $4^2 = 16$, $5^2 = 25$, $6^2 = 36$, $7^2 = 49$, $8^2 = 64$, $9^2 = 81$ |
| **Dwucyfrowe sześciany** | $3^3 = 27$, $4^3 = 64$ |
| **Wyższe potęgi** | $2^4 = 16$, $2^5 = 32$, $3^4 = 81$, $10^3 = 1000$, $10^4 = 10\,000$ |

```callout
kind: ciekawostka
title: Wyjątkowa liczba 64
text: 'Liczba **$64$** jest jedyną dwucyfrową liczbą naturalną, która jest jednocześnie **kwadratem** ($8^2 = 64$) i **sześcianem** ($4^3 = 64$), a przy okazji szóstą potęgą dwójki ($2^6 = 64$)!'
```

## Potęgi ułamków zwykłych i dziesiętnych – uwaga na nawiasy!

Tu kryje się **najważniejsza pułapka całego rozdziału**. Spójrz uważnie na trzy bardzo podobnie wyglądające zapisy – a jak różne dają wyniki!

```scene
model: matematyka/kolejnosc-i-nawiasy-drzewko
title: Do czego przyczepiony jest wykładnik?
caption: 'Kilka podobnych zapisów obok siebie, każdy ze swoim drzewkiem. Kwadracik z liczbą to potęga – zobacz, pod czym wisi. „Dalej” liczy po jednym działaniu w każdym drzewku.'
height: 480
params: { wyrazenie: ulamek, krok: 0 }
controls:
  - id: wyrazenie
    label: Pułapka
    type: choice
    options:
      - { value: ulamek, label: 'ułamek do potęgi' }
      - { value: mieszana, label: 'liczba mieszana' }
      - { value: minus, label: 'minus i potęga' }
steps:
  - title: Trzy podobne zapisy
    text: 'Te same cyfry, trzy różne drzewka. W $\left(\frac{2}{3}\right)^2$ potęga wisi pod całym ułamkiem, w $\frac{2^2}{3}$ – tylko pod licznikiem, w $\frac{2}{3^2}$ – tylko pod mianownikiem.'
    focus: drzewko
    state: { wyrazenie: ulamek, krok: 0 }
  - title: Trzy różne wyniki
    text: '$\left(\frac{2}{3}\right)^2 = \frac{4}{9}$, $\frac{2^2}{3} = \frac{4}{3}$, $\frac{2}{3^2} = \frac{2}{9}$. Nawias mówi, czego dotyczy wykładnik.'
    state: { wyrazenie: ulamek, krok: 1 }
  - title: Liczba mieszana
    text: '$1\frac{1}{2}$ to jedna liczba ($\frac{3}{2}$). Po prawej błędne drzewko, które podnosi do kwadratu osobno $1$ i $\frac{1}{2}$.'
    state: { wyrazenie: mieszana, krok: 0 }
  - title: 2¼, a nie 1¼
    text: '$\left(1\frac{1}{2}\right)^2 = \frac{9}{4} = 2\frac{1}{4}$, a rozbicie daje $1 + \frac{1}{4} = 1\frac{1}{4}$ – za mało.'
    state: { wyrazenie: mieszana, krok: 3 }
  - title: Minus i potęga
    text: 'W $(-2)^2$ minus siedzi w liczbie pod potęgą. W $-2^2$ minus wisi pod potęgą – czeka na jej wynik.'
    state: { wyrazenie: minus, krok: 0 }
  - title: Najpierw potęgi
    text: '$(-2)^2 = 4$ i $(-2)^3 = -8$. W środku $2^2 = 4$, ale minus jeszcze czeka.'
    state: { wyrazenie: minus, krok: 1 }
  - title: Minus na końcu
    text: 'Dopiero teraz minus: $-2^2 = -4$. Nieparzysta liczba minusów w $(-2)^3$ dała minus.'
    focus: komunikat
    state: { wyrazenie: minus, krok: 2 }
parts:
  - id: zapis
    name: Zapisy
    text: 'Podobne z wyglądu wyrażenia – każde nad swoim drzewkiem.'
  - id: drzewko
    name: Drzewka
    text: 'Kwadracik z liczbą to potęga. Działa na to, co wisi nad nim – i na nic więcej.'
  - id: lisc
    name: Liczby
    text: 'Liczba w nawiasie, np. $(-2)$ albo $\left(\frac{2}{3}\right)$, wchodzi do potęgi w całości.'
  - id: komunikat
    name: Wyniki
    text: 'Po policzeniu: wniosek i wyniki wszystkich zapisów.'
```

```derivation
title: 'Jak nawias decyduje o potędze ułamka?'
intro: 'Porównaj trzy zapisy z tymi samymi liczbami – obecność i położenie wykładnika zmieniają wynik.'
idea: 'Kwadrat liczby to ta liczba razy ona sama. Wykładnik działa tylko na to, przy czym stoi: przy nawiasie – na cały ułamek, przy liczniku – tylko na licznik, przy mianowniku – tylko na mianownik.'
parts:
  - label: '1. Cały ułamek w nawiasie'
    task: '\left(\frac{2}{3}\right)^2'
    idea: 'Nawias obejmuje licznik i mianownik, więc wykładnik $2$ dotyczy obu liczb – mnożymy cały ułamek przez siebie.'
    steps:
      - eq: '\left(\frac{2}{3}\right)^2'
        op: 'Mnożymy cały ułamek przez siebie'
      - eq: '\frac{2}{3} \cdot \frac{2}{3}'
        op: 'Mnożymy liczniki i mianowniki'
        why: 'Tak mnoży się ułamki zwykłe: licznik razy licznik, mianownik razy mianownik.'
      - eq: '\frac{4}{9}'
        note: 'Podobnie dla trzeciej potęgi: $\left(\frac{2}{5}\right)^3 = \frac{2 \cdot 2 \cdot 2}{5 \cdot 5 \cdot 5} = \frac{8}{125}$.'
    final: '\left(\frac{2}{3}\right)^2 = \frac{4}{9}'
  - label: '2. Bez nawiasu, wykładnik przy liczniku'
    task: '\frac{2^2}{3}'
    idea: 'Bez nawiasu wykładnik stoi tylko przy liczbie $2$ w liczniku – mianownik $3$ zostaje bez zmian.'
    steps:
      - eq: '\frac{2^2}{3}'
        op: 'Podnosimy do kwadratu tylko licznik'
      - eq: '\frac{2 \cdot 2}{3}'
        op: 'Mnożymy i wyłączamy całości'
        why: 'Wychodzi $\frac{4}{3}$ – licznik jest większy od mianownika. W czterech trzecich mieści się jedna całość ($\frac{3}{3}$) i zostaje $\frac{1}{3}$.'
      - eq: '\frac{4}{3} = 1\frac{1}{3}'
        note: 'Podobnie: $\frac{2^3}{5} = \frac{8}{5} = 1\frac{3}{5}$.'
    final: '\frac{2^2}{3} = 1\frac{1}{3}'
  - label: '3. Bez nawiasu, wykładnik przy mianowniku'
    task: '\frac{2}{3^2}'
    idea: 'Wykładnik stoi przy trójce w mianowniku, więc licznik $2$ zostaje bez zmian.'
    steps:
      - eq: '\frac{2}{3^2}'
        op: 'Podnosimy do kwadratu tylko mianownik'
      - eq: '\frac{2}{3 \cdot 3}'
        op: 'Mnożymy w mianowniku'
      - eq: '\frac{2}{9}'
    final: '\frac{2}{3^2} = \frac{2}{9}'
result: 'Nawias zmienia wynik: $\left(\frac{2}{3}\right)^2 = \frac{4}{9}$, ale $\frac{2^2}{3} = 1\frac{1}{3}$ oraz $\frac{2}{3^2} = \frac{2}{9}$.'
```

```callout
kind: uwaga
title: Trzy pułapki potęgowania, na które już się nie nabierzesz
text: |
  1. **Nawias przy ułamku:** $\left(\frac{2}{3}\right)^2 = \frac{4}{9}$, ale $\frac{2^2}{3} = \frac{4}{3}$!
  2. **Liczby mieszane:** ZAWSZE najpierw zamień na **ułamek niewłaściwy** – nie wolno podnosić osobno całości i ułamka! Sprawdź na polu kwadratu o boku $1{,}5$: $1{,}5 \cdot 1{,}5 = 2{,}25 = 2\frac{1}{4}$, a nie $1\frac{1}{4}$!
  3. **Minus przy potędze:** nawias ma znaczenie także przy znaku minus – $(-2)^2 = 4$, ale $-2^2 = -4$ (minus czeka na wynik potęgi!), natomiast $(-2)^3 = -8$ (nieparzysta liczba minusów daje minus).
```

```derivation
title: 'Potęga liczby mieszanej oraz potęga ze znakiem minus'
intro: 'Zobacz krok po kroku, jak bezpiecznie policzyć $\left(1\frac{1}{2}\right)^2$, $(-2)^2$, $-2^2$ i $(-2)^3$.'
idea: 'Wykładnik mówi, ile razy mnożymy podstawę przez nią samą. Trzeba tylko wiedzieć, co jest podstawą: liczbę mieszaną najpierw zamieniamy na ułamek niewłaściwy, a minus należy do podstawy tylko wtedy, gdy stoi w nawiasie.'
parts:
  - label: 'a) Liczba mieszana do kwadratu'
    task: '\left(1\frac{1}{2}\right)^2'
    idea: 'Nie potęgujemy liczby mieszanej po kawałku. Zamieniamy ją na ułamek niewłaściwy: jedna całość to dwie połówki, a z jeszcze jedną połówką – trzy połówki.'
    steps:
      - eq: '\left(1\frac{1}{2}\right)^2'
        op: 'Zamieniamy $1\frac{1}{2}$ na $\frac{3}{2}$'
      - eq: '\left(\frac{3}{2}\right)^2'
        op: 'Podnosimy do kwadratu licznik i mianownik'
        why: 'Nawias obejmuje cały ułamek: $3^2 = 9$ w liczniku i $2^2 = 4$ w mianowniku.'
      - eq: '\frac{9}{4}'
        op: 'Wyłączamy całości'
        why: 'W dziewięciu czwartych mieszczą się dwie całości ($\frac{8}{4}$) i zostaje $\frac{1}{4}$.'
      - eq: '2\frac{1}{4}'
    final: '\left(1\frac{1}{2}\right)^2 = 2\frac{1}{4}'
  - label: 'b) Minus w nawiasie'
    task: '(-2)^2'
    idea: 'Minus stoi w nawiasie, więc podstawą jest liczba $-2$: mnożymy $(-2)$ przez $(-2)$.'
    steps:
      - eq: '(-2)^2'
        op: 'Rozpisujemy kwadrat jako mnożenie'
      - eq: '(-2) \cdot (-2)'
        op: 'Stosujemy regułę znaków'
        why: 'Iloczyn dwóch liczb ujemnych jest dodatni – takie same znaki dają plus.'
      - eq: '4'
    final: '(-2)^2 = 4'
  - label: 'c) Minus bez nawiasu'
    task: '-2^2'
    idea: 'Bez nawiasu wykładnik dotyczy tylko liczby $2$. Minus stoi z przodu i czeka na wynik potęgi – potęgowanie wykonujemy przed nim.'
    steps:
      - eq: '-2^2'
        op: 'Potęgujemy samą dwójkę, minus przepisujemy'
      - eq: '-(2 \cdot 2)'
        op: 'Mnożymy i dopisujemy minus'
      - eq: '-4'
    final: '-2^2 = -4'
  - label: 'd) Nieparzysta potęga liczby ujemnej'
    task: '(-2)^3'
    idea: 'Minus jest w nawiasie, więc mnożymy $(-2)$ przez siebie trzy razy. Każde mnożenie przez liczbę ujemną zmienia znak wyniku.'
    steps:
      - eq: '(-2)^3'
        op: 'Rozpisujemy jako mnożenie trzech czynników'
      - eq: '(-2) \cdot (-2) \cdot (-2)'
        op: 'Mnożymy pierwsze dwa czynniki'
        why: 'Dwa minusy dają plus: $(-2) \cdot (-2) = 4$.'
      - eq: '4 \cdot (-2)'
        op: 'Mnożymy przez ostatnią $(-2)$'
        why: 'Trzeci minus znowu zmienia znak – różne znaki dają wynik ujemny.'
      - eq: '-8'
    final: '(-2)^3 = -8'
result: 'Liczbę mieszaną zawsze zamieniamy na ułamek niewłaściwy, a przy znaku minus uważnie sprawdzamy, czy stoi w nawiasie.'
```

### Potęgi ułamków dziesiętnych – pilnuj miejsc po przecinku!

Przy potęgowaniu ułamka dziesiętnego po prostu mnożysz go przez siebie – a pamiętasz, że w mnożeniu **liczba cyfr po przecinku się sumuje**!

```derivation
title: 'Przykłady – potęgi ułamków dziesiętnych'
intro: 'W każdym przykładzie rozpisujemy potęgę jako mnożenie i pilnujemy liczby miejsc po przecinku.'
idea: 'Ułamki dziesiętne mnożymy jak liczby naturalne, a w wyniku oddzielamy tyle cyfr po przecinku, ile mają razem wszystkie czynniki. Skąd ta reguła: $0{,}3 = \frac{3}{10}$, a $\frac{3}{10} \cdot \frac{3}{10} = \frac{9}{100} = 0{,}09$.'
parts:
  - label: 'Kwadrat liczby $0{,}3$'
    task: '0{,}3^2'
    steps:
      - eq: '0{,}3^2 = 0{,}3 \cdot 0{,}3'
        op: 'Mnożymy $3 \cdot 3 = 9$ i oddzielamy $2$ miejsca po przecinku'
        why: 'Każdy czynnik ma $1$ cyfrę po przecinku, więc w wyniku są $1 + 1 = 2$ miejsca – stąd $0{,}09$, a nie $0{,}9$.'
    final: '0{,}3^2 = 0{,}09'
  - label: 'Sześcian liczby $0{,}2$'
    task: '0{,}2^3'
    steps:
      - eq: '0{,}2^3 = 0{,}2 \cdot 0{,}2 \cdot 0{,}2'
        op: 'Mnożymy $2 \cdot 2 \cdot 2 = 8$ i oddzielamy $3$ miejsca po przecinku'
        why: 'Trzy czynniki mają po jednej cyfrze po przecinku: razem $1 + 1 + 1 = 3$ miejsca.'
    final: '0{,}2^3 = 0{,}008'
  - label: 'Kwadrat liczby $1{,}1$'
    task: '1{,}1^2'
    steps:
      - eq: '1{,}1^2 = 1{,}1 \cdot 1{,}1'
        op: 'Mnożymy $11 \cdot 11 = 121$ i oddzielamy $2$ miejsca po przecinku'
    final: '1{,}1^2 = 1{,}21'
  - label: 'Kwadrat liczby $0{,}05$'
    task: '0{,}05^2'
    steps:
      - eq: '0{,}05^2 = 0{,}05 \cdot 0{,}05'
        op: 'Mnożymy $5 \cdot 5 = 25$ i oddzielamy $4$ miejsca po przecinku'
        why: 'Każdy czynnik ma po $2$ cyfry po przecinku, więc razem $2 + 2 = 4$ miejsca. Brakujące miejsca przed $25$ uzupełniamy zerami.'
    final: '0{,}05^2 = 0{,}0025'
result: 'Przy potęgowaniu ułamka dziesiętnego pomnóż cyfry bez przecinka, a potem policz łączną liczbę miejsc po przecinku.'
```

## Nawiasy w nawiasach i bezpieczna kolejność działań

Kiedy w jednym wyrażeniu trzeba użyć nawiasu wewnątrz innego nawiasu, dla przejrzystości stosujemy **nawiasy okrągłe `(...)`** w środku oraz **nawiasy kwadratowe `[...]`** na zewnątrz. Wyrażenie rozpakowujemy jak cebulę – zawsze od najbardziej wewnętrznego nawiasu!

```scene
model: matematyka/kolejnosc-i-nawiasy-drzewko
title: Cebula nawiasów
caption: 'Klikaj „Dalej” albo podświetlone działanie. Zapis u góry skraca się linijka po linijce, a policzone działanie wskakuje do rzędu liczb. Przełącznik „Ukryte nawiasy” pokazuje nawias, który tworzy długa kreska ułamkowa.'
height: 480
params: { wyrazenie: cebula, krok: 0 }
controls:
  - id: wyrazenie
    label: Wyrażenie
    type: choice
    options:
      - { value: cebula, label: '30 − [2 + 3 · (5 − 2)²]' }
      - { value: od-lewej, label: '24 : 6 · 2' }
      - { value: dodawanie, label: '15 − 7 + 3' }
      - { value: kreska, label: kreska ułamkowa }
  - id: odczyt
    label: Odczyt
    type: choice
    options: [{ value: zasady, label: według zasad }, { value: zly, label: błędny }]
  - { id: nawiasy, label: Ukryte nawiasy, type: toggle, value: false }
  - { id: zgadnij, label: Twoja kolej, type: toggle, value: false }
steps:
  - title: Najgłębszy nawias
    text: 'W $30 - \left[2 + 3 \cdot (5 - 2)^2\right]$ najgłębiej siedzi $(5 - 2)$. W drzewku to jedyne działanie, które ma nad sobą same liczby.'
    focus: nastepne
    state: { wyrazenie: cebula, krok: 0, odczyt: zasady, nawiasy: false, zgadnij: false }
  - title: Nawias okrągły znika
    text: '$5 - 2 = 3$. Nowa linijka: $30 - \left[2 + 3 \cdot 3^2\right]$ – resztę przepisujemy bez zmian.'
    state: { wyrazenie: cebula, krok: 1, odczyt: zasady, nawiasy: false, zgadnij: false }
  - title: Potęga w nawiasie kwadratowym
    text: 'W nawiasie kwadratowym najpierw potęga: $3^2 = 9$, potem mnożenie: $3 \cdot 9 = 27$.'
    state: { wyrazenie: cebula, krok: 3, odczyt: zasady, nawiasy: false, zgadnij: false }
  - title: Ostatnie odejmowanie
    text: '$2 + 27 = 29$, a na samym dole $30 - 29 = 1$. Drzewko zwinęło się w jedną liczbę.'
    focus: komunikat
    state: { wyrazenie: cebula, krok: 5, odczyt: zasady, nawiasy: false, zgadnij: false }
  - title: Dzielenie i mnożenie – od lewej
    text: 'W $24 : 6 \cdot 2$ pierwsze jest to, co stoi bardziej z lewej: $24 : 6 = 4$, potem $4 \cdot 2 = 8$. Przełącz „Odczyt” na błędny – zobaczysz drzewko $24 : 12$.'
    state: { wyrazenie: od-lewej, krok: 1, odczyt: zasady, nawiasy: false, zgadnij: false }
  - title: Kreska to ukryty nawias
    text: 'Długa kreska ułamkowa obejmuje cały licznik i cały mianownik jak nawiasy (przerywane). Najpierw licznik: $3 \cdot 4 = 12$.'
    focus: ukryty
    state: { wyrazenie: kreska, krok: 0, odczyt: zasady, nawiasy: true, zgadnij: false }
  - title: Licznik, mianownik, kreska
    text: '$2 + 12 = 14$, w mianowniku $3^2 = 9$ i $10 - 9 = 1$. Na koniec kreska: $\frac{14}{1} = 14$.'
    state: { wyrazenie: kreska, krok: 5, odczyt: zasady, nawiasy: true, zgadnij: false }
  - title: Twoja kolej
    text: 'Wybierz wyrażenie i klikaj działania w takiej kolejności, w jakiej liczysz je na kartce. Gdy coś musi poczekać, scena powie dlaczego.'
    state: { wyrazenie: cebula, krok: 0, odczyt: zasady, nawiasy: false, zgadnij: true }
parts:
  - id: zapis
    name: Linijka rachunku
    text: 'Po każdym działaniu przepisujemy całą linijkę, zmienia się tylko jedno miejsce.'
  - id: nastepne
    name: Następne działanie
    text: 'Ma nad sobą same liczby i jest pierwsze w kolejności działań.'
  - id: nawias
    name: Gałąź w nawiasie
    text: 'Wszystko, co stoi w nawiasie, to jedna gałąź drzewka. Najpierw zwijamy ją do jednej liczby.'
  - id: lisc
    name: Rząd liczb
    text: 'Liczby, które już mamy. Policzone działanie wskakuje tu jako nowa liczba.'
  - id: komunikat
    name: Powód
    text: 'Pod drzewkiem: ostatni rachunek, następne działanie i dlaczego właśnie ono.'
```

```steps
title: Cztery piętra bezpiecznej kolejności działań
steps:
  - icon: 🧅
    title: '1. Nawiasy – od samego środka na zewnątrz'
    text: 'Najpierw obliczamy wyrażenia w nawiasach okrągłych `(...)`, a potem w nawiasach kwadratowych `[...]`. Wewnątrz każdego nawiasu obowiązują kolejne piętra hierarchii!'
  - icon: 🚀
    title: '2. Potęgowanie'
    text: 'Gdy w danym miejscu nie ma już wewnętrznych nawiasów do policzenia, wykonujemy wszystkie potęgi.'
  - icon: ⚖️
    title: '3. Mnożenie i dzielenie – OD LEWEJ DO PRAWEJ'
    text: 'Mnożenie i dzielenie są **równorzędne**! Mnożenie NIE wygrywa z dzieleniem: w $24 : 6 \cdot 2$ najpierw liczymy $24 : 6 = 4$, a potem $4 \cdot 2 = 8$ (a nie $24 : 12 = 2$!).'
  - icon: ➕
    title: '4. Dodawanie i odejmowanie – OD LEWEJ DO PRAWEJ'
    text: 'Dodawanie i odejmowanie też są **równorzędne**! Dodawanie NIE wygrywa z odejmowaniem: w $15 - 7 + 3$ najpierw liczymy $15 - 7 = 8$, a potem $8 + 3 = 11$ (a nie $15 - 10 = 5$!).'
done: Masz kompletną mapę kolejności działań!
```

```callout
kind: wskazowka
title: Długa kreska ułamkowa to ukryty nawias!
text: |
  Gdy widzisz długą kreskę ułamkową, najpierw oblicz **cały licznik** i **cały mianownik** osobno, a na samym końcu podziel licznik przez mianownik. Dla wyrażenia:

  $$
  \frac{2 + 3 \cdot 4}{10 - 3^2}
  $$

  liczymy osobno licznik ($2 + 12 = 14$) oraz mianownik ($10 - 9 = 1$), a na końcu iloraz:

  $$
  \frac{14}{1} = 14
  $$
```

Prześledźmy razem wyrażenie z nawiasami zagnieżdżonymi krok po kroku – w każdej linijce przepisuj nieruszoną resztę, żeby niczego nie zgubić:

```derivation
title: 'Przykład 1 – nawiasy w nawiasach (metoda schodków)'
task: '30 - \left[2 + 3 \cdot (5 - 2)^2\right]'
idea: 'Kolejność działań: najpierw nawiasy – od najbardziej wewnętrznego – potem potęgi, potem mnożenie i dzielenie, na końcu dodawanie i odejmowanie. W środku każdego nawiasu obowiązuje ta sama kolejność.'
steps:
  - eq: '30 - \left[2 + 3 \cdot (5 - 2)^2\right]'
    op: 'Nawias okrągły: $5 - 2 = 3$'
    why: 'Nawias okrągły leży najgłębiej – w środku nawiasu kwadratowego – więc zaczynamy od niego.'
  - eq: '30 - \left[2 + 3 \cdot 3^2\right]'
    op: 'Potęga: $3^2 = 9$'
    why: 'W nawiasie kwadratowym potęgowanie ma pierwszeństwo przed mnożeniem i dodawaniem.'
  - eq: '30 - \left[2 + 3 \cdot 9\right]'
    op: 'Mnożenie: $3 \cdot 9 = 27$'
    why: 'Mnożenie wykonujemy przed dodawaniem.'
  - eq: '30 - \left[2 + 27\right]'
    op: 'Dodajemy w nawiasie: $2 + 27 = 29$'
    why: 'Gdy w nawiasie zostaje jedna liczba, nawias znika.'
  - eq: '30 - 29'
    op: 'Odejmujemy'
  - eq: '1'
final: '30 - \left[2 + 3 \cdot (5 - 2)^2\right] = 1'
```

A pamiętasz wyrażenie ze wstępu? Zobacz, jak czysto liczy się linijka po linijce:

```derivation
title: 'Przykład 2 – wyrażenie ze wstępu'
task: '20 - 12 : 4 + 2 \cdot 3^2'
idea: 'Nawiasów nie ma, więc najpierw potęga, potem mnożenie i dzielenie, a na końcu dodawanie i odejmowanie. Działania równorzędne wykonujemy od lewej do prawej.'
steps:
  - eq: '20 - 12 : 4 + 2 \cdot 3^2'
    op: 'Potęga: $3^2 = 9$'
    why: 'Bez nawiasów potęgowanie ma najwyższe pierwszeństwo.'
  - eq: '20 - 12 : 4 + 2 \cdot 9'
    op: 'Dzielenie i mnożenie: $12 : 4 = 3$ oraz $2 \cdot 9 = 18$'
    why: 'Mnożenie i dzielenie wykonujemy przed odejmowaniem i dodawaniem. Te dwa działania nie zależą od siebie, więc liczymy je w jednym kroku.'
  - eq: '20 - 3 + 18'
    op: 'Od lewej: $20 - 3 = 17$'
    why: 'Odejmowanie i dodawanie są równorzędne, więc idziemy od lewej do prawej.'
  - eq: '17 + 18'
    op: 'Dodajemy'
  - eq: '35'
final: '20 - 12 : 4 + 2 \cdot 3^2 = 35'
result: 'Poprawna wartość wyrażenia ze wstępu to **$35$**.'
```

```order
task: 'Ułóż we właściwej kolejności kroki obliczania wyrażenia $50 - \left[4 + (1{,}5 + 0{,}5)^3 \cdot 5\right]$:'
items:
  - 'Obliczenie wnętrza nawiasu okrągłego: $1{,}5 + 0{,}5 = 2$'
  - 'Potęgowanie wyniku z nawiasu okrągłego: $2^3 = 8$'
  - 'Mnożenie wewnątrz nawiasu kwadratowego: $8 \cdot 5 = 40$'
  - 'Dodawanie wewnątrz nawiasu kwadratowego: $4 + 40 = 44$'
  - 'Końcowe odejmowanie poza nawiasem: $50 - 44 = 6$'
```

## Detektyw błędów – znajdź błąd w rachunku!

Każde z poniższych rozwiązań zawiera co najmniej jeden bardzo częsty błąd szkolny. Zanim klikniesz odpowiedź, **znajdź dokładnie, w którym miejscu ktoś się pomylił**, i policz poprawny wynik na kartce!

```reveal
title: 'Sprawa nr 1 – zagubiony nawias przy ułamku'
prompt: |
  Ktoś obliczył wyrażenie $\left(\frac{3}{4}\right)^2 + \frac{3^2}{4}$ w taki sposób:
  *„Oba składniki to to samo, więc $\frac{9}{16} + \frac{9}{16} = \frac{18}{16} = 1\frac{1}{8}$”.*

  Wskaż błąd i podaj poprawny wynik.
hint: 'Porównaj oba składniki: czy drugi ułamek stoi w nawiasie?'
parts:
  - label: 'a) Gdzie jest błąd?'
    idea: 'W drugim składniku $\frac{3^2}{4}$ nie ma nawiasu, więc wykładnik $2$ dotyczy **wyłącznie licznika** – mianownik $4$ zostaje bez zmian. Składniki wcale nie są takie same.'
    final: '\frac{3^2}{4} = \frac{9}{4} \neq \frac{9}{16}'
  - label: 'b) Poprawny wynik'
    task: '\left(\frac{3}{4}\right)^2 + \frac{3^2}{4}'
    idea: 'Liczymy każdą potęgę osobno, a potem dodajemy ułamki przy wspólnym mianowniku $16$.'
    steps:
      - eq: '\left(\frac{3}{4}\right)^2 + \frac{3^2}{4}'
        op: 'Liczymy obie potęgi'
        why: 'W pierwszym składniku nawias obejmuje cały ułamek: $\frac{3 \cdot 3}{4 \cdot 4} = \frac{9}{16}$. W drugim potęgujemy tylko licznik: $\frac{3 \cdot 3}{4} = \frac{9}{4}$.'
      - eq: '\frac{9}{16} + \frac{9}{4}'
        op: 'Rozszerzamy $\frac{9}{4}$ przez $4$'
        why: 'Ułamki dodajemy przy tym samym mianowniku. Mnożymy licznik i mianownik przez $4$: $\frac{9 \cdot 4}{4 \cdot 4} = \frac{36}{16}$.'
      - eq: '\frac{9}{16} + \frac{36}{16}'
        op: 'Dodajemy liczniki'
      - eq: '\frac{45}{16}'
        op: 'Wyłączamy całości'
        why: 'W $\frac{45}{16}$ mieszczą się dwie całości, bo $2 \cdot 16 = 32$, i zostaje $45 - 32 = 13$ szesnastych.'
      - eq: '2\frac{13}{16}'
    final: '\left(\frac{3}{4}\right)^2 + \frac{3^2}{4} = 2\frac{13}{16}'
```

```reveal
title: 'Sprawa nr 2 – pułapka równorzędności działań'
prompt: |
  Ktoś obliczył wyrażenie $36 : 6 \cdot 3 - 4 + 2$ w taki sposób:
  *„Najpierw mnożenie $6 \cdot 3 = 18$, więc $36 : 18 = 2$. Potem dodawanie $4 + 2 = 6$, więc $2 - 6 = -4$”.*

  W tym krótkim rachunku kryją się aż **dwa błędy**! Znajdź oba i policz poprawnie.
hint: 'W jakiej kolejności wykonujemy mnożenie i dzielenie oraz dodawanie i odejmowanie?'
idea: '**Oba błędy mają to samo źródło** – przekonanie, że mnożenie wygrywa z dzieleniem, a dodawanie z odejmowaniem. Tymczasem w obu parach działania są równorzędne i liczymy je ściśle **od lewej do prawej**.'
parts:
  - label: 'Błąd 1'
    idea: 'Pierwsze od lewej jest dzielenie $36 : 6$, a nie mnożenie $6 \cdot 3$ – mnożenie nie ma pierwszeństwa przed dzieleniem.'
    final: '36 : 6 \cdot 3 = 6 \cdot 3 \neq 36 : 18'
  - label: 'Błąd 2'
    idea: 'Pierwsze od lewej jest odejmowanie $4$, a nie dodawanie $4 + 2$ – dodawanie nie ma pierwszeństwa przed odejmowaniem.'
    final: '18 - 4 + 2 = 14 + 2 \neq 18 - 6'
  - label: 'Poprawny rachunek'
    task: '36 : 6 \cdot 3 - 4 + 2'
    steps:
      - eq: '36 : 6 \cdot 3 - 4 + 2'
        op: 'Od lewej: $36 : 6 = 6$'
        why: 'Dzielenie i mnożenie są równorzędne, a dzielenie stoi bardziej na lewo.'
      - eq: '6 \cdot 3 - 4 + 2'
        op: 'Mnożymy: $6 \cdot 3 = 18$'
        why: 'Mnożenie wykonujemy przed odejmowaniem i dodawaniem.'
      - eq: '18 - 4 + 2'
        op: 'Od lewej: $18 - 4 = 14$'
        why: 'Odejmowanie i dodawanie są równorzędne – znowu idziemy od lewej.'
      - eq: '14 + 2'
        op: 'Dodajemy'
      - eq: '16'
    final: '36 : 6 \cdot 3 - 4 + 2 = 16'
```

```reveal
title: 'Sprawa nr 3 – liczba mieszana i ułamek dziesiętny do kwadratu'
prompt: |
  Ktoś obliczył wyrażenie $\left(1\frac{1}{2}\right)^2 - 0{,}3^2$ w taki sposób:
  *„$\left(1\frac{1}{2}\right)^2 = 1^2 + \left(\frac{1}{2}\right)^2 = 1\frac{1}{4} = 1{,}25$, a $0{,}3^2 = 0{,}9$, więc $1{,}25 - 0{,}9 = 0{,}35$”.*

  Znajdź dwa błędy i oblicz właściwy wynik.
hint: 'Zamień liczbę mieszaną na ułamek niewłaściwy i policz dokładnie liczbę miejsc po przecinku w $0{,}3 \cdot 0{,}3$.'
parts:
  - label: 'Błąd 1'
    idea: 'Liczby mieszanej nie wolno podnosić do kwadratu po kawałku. $\left(1\frac{1}{2}\right)^2$ to półtora razy półtora – półtora i jeszcze połowa z półtora, czyli więcej niż $2$. Trzeba ją zamienić na ułamek niewłaściwy $\frac{3}{2}$.'
    final: '\left(1\frac{1}{2}\right)^2 = \frac{9}{4} \neq 1\frac{1}{4}'
  - label: 'Błąd 2'
    idea: 'W $0{,}3 \cdot 0{,}3$ każdy czynnik ma jedną cyfrę po przecinku, więc wynik ma dwie.'
    final: '0{,}3^2 = 0{,}09 \neq 0{,}9'
  - label: 'Poprawny rachunek'
    task: '\left(1\frac{1}{2}\right)^2 - 0{,}3^2'
    steps:
      - eq: '\left(1\frac{1}{2}\right)^2 - 0{,}3^2'
        op: 'Zamieniamy $1\frac{1}{2}$ na ułamek niewłaściwy $\frac{3}{2}$'
        why: 'Jedna całość to dwie połówki, a z jeszcze jedną połówką – trzy połówki.'
      - eq: '\left(\frac{3}{2}\right)^2 - 0{,}3^2'
        op: 'Liczymy obie potęgi'
        why: 'Nawias obejmuje cały ułamek: $\frac{3 \cdot 3}{2 \cdot 2} = \frac{9}{4}$. A $0{,}3 \cdot 0{,}3 = 0{,}09$ – dwa miejsca po przecinku.'
      - eq: '\frac{9}{4} - 0{,}09'
        op: 'Zamieniamy $\frac{9}{4}$ na ułamek dziesiętny'
        why: '$\frac{9}{4} = 2\frac{1}{4}$, a ćwierć to $0{,}25$, więc $\frac{9}{4} = 2{,}25$. Wtedy oba składniki są zapisane tak samo.'
      - eq: '2{,}25 - 0{,}09'
        op: 'Odejmujemy $9$ setnych'
      - eq: '2{,}16'
    final: '\left(1\frac{1}{2}\right)^2 - 0{,}3^2 = 2{,}16'
```

```reveal
title: 'Sprawa nr 4 – zbyt wczesne dodawanie przed nawiasem'
prompt: |
  Ktoś obliczył wyrażenie $4 + 2 \cdot \left[10 - (3 + 1)^2\right]$ w taki sposób:
  *„$4 + 2 = 6$, w nawiasie $(3 + 1)^2 = 16$, potem $10 - 16 = -6$, więc $6 \cdot (-6) = -36$”.*

  Wskaż błąd i policz poprawnie.
hint: 'Czy wolno dodać $4 + 2$, skoro dwójka jest pomnożona przez cały nawias kwadratowy?'
parts:
  - label: 'a) Gdzie jest błąd?'
    idea: 'Dodano $4 + 2$, zanim pomnożono $2$ przez wartość nawiasu kwadratowego. Dwójka jest „sklejona” mnożeniem z nawiasem, a mnożenie ma pierwszeństwo przed dodawaniem: najpierw nawias, potem razy $2$, a dopiero na końcu $4 + \ldots$'
    final: '4 + 2 \cdot (-6) \neq 6 \cdot (-6)'
  - label: 'b) Poprawny rachunek'
    task: '4 + 2 \cdot \left[10 - (3 + 1)^2\right]'
    steps:
      - eq: '4 + 2 \cdot \left[10 - (3 + 1)^2\right]'
        op: 'Najgłębszy nawias: $3 + 1 = 4$'
        why: 'Nawias okrągły leży w środku nawiasu kwadratowego, więc liczymy go pierwszy.'
      - eq: '4 + 2 \cdot \left[10 - 4^2\right]'
        op: 'Potęga: $4^2 = 16$'
        why: 'W nawiasie potęgowanie wykonujemy przed odejmowaniem.'
      - eq: '4 + 2 \cdot \left[10 - 16\right]'
        op: 'Kończymy nawias: $10 - 16 = -6$'
        why: 'Odejmujemy więcej, niż mamy, więc wynik jest ujemny – na osi schodzimy $6$ poniżej zera.'
      - eq: '4 + 2 \cdot (-6)'
        op: 'Mnożenie przed dodawaniem: $2 \cdot (-6) = -12$'
        why: 'Różne znaki w mnożeniu dają wynik ujemny.'
      - eq: '4 + (-12)'
        op: 'Dodajemy'
        why: 'Znaki są różne: wygrywa liczba dalsza od zera, czyli $-12$, a wynik to różnica $12 - 4 = 8$ ze znakiem minus.'
      - eq: '-8'
    final: '4 + 2 \cdot \left[10 - (3 + 1)^2\right] = -8'
```

## Sprawdź się

```quiz
title: 'Sprawdź potęgi ułamków, nawiasy i kolejność działań'
questions:
  - question: 'Która z poniższych równości jest prawdziwa?'
    options:
      - text: '$\frac{2^3}{5} = 1\frac{3}{5}$'
        correct: true
      - text: '$\left(\frac{2}{5}\right)^2 = \frac{4}{5}$'
        feedback: 'Nawias obejmuje cały ułamek – mianownik też podnosimy do kwadratu: $\frac{4}{25}$.'
      - text: '$\left(1\frac{1}{3}\right)^2 = 1\frac{1}{9}$'
        feedback: 'Zamień liczbę mieszaną na ułamek niewłaściwy: $\left(\frac{4}{3}\right)^2 = \frac{16}{9} = 1\frac{7}{9}$.'
      - text: '$0{,}4^2 = 1{,}6$'
        feedback: '$0{,}4 \cdot 0{,}4$ ma dwa miejsca po przecinku, czyli $0{,}16$!'
    explanation: |
      W ułamku $\frac{2^3}{5}$ bez nawiasu do trzeciej potęgi podnosimy tylko licznik:

      $$
      \frac{2^3}{5} = \frac{8}{5}
      $$

      Po wyłączeniu całości otrzymujemy:

      $$
      \frac{8}{5} = 1\frac{3}{5}
      $$
  - question: 'Oblicz wartość wyrażenia $0{,}2^3 + 0{,}5^2$.'
    options:
      - text: '$0{,}258$'
        correct: true
      - text: '$0{,}33$'
        feedback: 'Sprawdź potęgę $0{,}2^3$: $0{,}2 \cdot 0{,}2 \cdot 0{,}2 = 0{,}008$ (trzy miejsca po przecinku, nie $0{,}08$!).'
      - text: '$1{,}6$'
        feedback: 'Potęgowanie to nie mnożenie przez wykładnik ($0{,}2 \cdot 3 + 0{,}5 \cdot 2$ byłoby błędem).'
      - text: '$0{,}033$'
        feedback: '$0{,}5^2 = 0{,}25$ (dwa miejsca po przecinku), a nie $0{,}025$.'
    explanation: |
      Najpierw obliczamy obie potęgi osobno:

      $$
      0{,}2^3 = 0{,}008
      $$

      $$
      0{,}5^2 = 0{,}25
      $$

      Teraz dodajemy oba wyniki:

      $$
      0{,}008 + 0{,}250 = 0{,}258
      $$
  - question: 'Oblicz wartość wyrażenia $18 : 3 \cdot 2 - 4 + 1$.'
    options:
      - text: '$9$'
        correct: true
      - text: '$0$'
        feedback: 'Nie wykonuj $3 \cdot 2$ przed dzieleniem – dzielenie i mnożenie liczymy od lewej do prawej!'
      - text: '$7$'
        feedback: 'W końcówce $12 - 4 + 1$ też liczymy od lewej do prawej: najpierw $12 - 4 = 8$, potem $8 + 1 = 9$.'
      - text: '$-2$'
        feedback: 'Sprawdź oba kroki „od lewej do prawej”: najpierw $18 : 3 = 6$, potem $6 \cdot 2 = 12$.'
    explanation: |
      Dzielenie i mnożenie wykonujemy od lewej do prawej:

      $$
      18 : 3 = 6
      $$

      $$
      6 \cdot 2 = 12
      $$

      Następnie odejmowanie i dodawanie również od lewej do prawej:

      $$
      12 - 4 = 8
      $$

      $$
      8 + 1 = 9
      $$
  - question: 'Oblicz wartość wyrażenia $40 - \left[3 \cdot (2 + 3)^2 - 50\right]$.'
    options:
      - text: '$15$'
        correct: true
      - text: '$65$'
        feedback: 'W nawiasie kwadratowym wychodzi $75 - 50 = 25$ (na plusie), więc $40 - 25 = 15$.'
      - text: '$25$'
        feedback: '$25$ to dopiero wartość nawiasu kwadratowego – na koniec trzeba odjąć ją od $40$!'
      - text: '$-135$'
        feedback: 'W nawiasie najpierw podnosimy $2 + 3 = 5$ do kwadratu ($25$), a nie $(3 \cdot 5)^2$!'
    explanation: |
      Najpierw obliczamy nawias okrągły i potęgę:

      $$
      (2 + 3)^2 = 5^2 = 25
      $$

      Następnie obliczamy wnętrze nawiasu kwadratowego:

      $$
      3 \cdot 25 - 50 = 75 - 50 = 25
      $$

      Na koniec odejmujemy wynik nawiasu od $40$:

      $$
      40 - 25 = 15
      $$
  - question: 'Która dwucyfrowa liczba naturalna jest jednocześnie kwadratem i sześcianem pewnej liczby naturalnej?'
    options:
      - text: '$64$'
        correct: true
      - text: '$36$'
        feedback: '$36 = 6^2$ jest kwadratem, ale nie jest sześcianem żadnej liczby naturalnej ($3^3 = 27$, $4^3 = 64$).'
      - text: '$27$'
        feedback: '$27 = 3^3$ jest sześcianem, ale nie jest kwadratem ($5^2 = 25$, $6^2 = 36$).'
      - text: '$81$'
        feedback: '$81 = 9^2$ oraz $3^4$, ale nie jest sześcianem ($4^3 = 64$, $5^3 = 125$).'
    explanation: |
      Liczba $64$ jest jednocześnie kwadratem i sześcianem:

      $$
      8^2 = 64
      $$

      $$
      4^3 = 64
      $$
```

## Podsumowanie

- **Nawias przy potędze ułamka decyduje o wszystkim**: $\left(\frac{2}{3}\right)^2 = \frac{4}{9}$, ale $\frac{2^2}{3} = \frac{4}{3}$, a $\frac{2}{3^2} = \frac{2}{9}$.
- **Liczbę mieszaną** przed potęgowaniem zawsze zamieniaj na **ułamek niewłaściwy** (np. $1\frac{1}{2} = \frac{3}{2}$, skąd $\left(\frac{3}{2}\right)^2 = \frac{9}{4}$).
- W **potęgach ułamków dziesiętnych** licz miejsca po przecinku: $0{,}3^2 = 0{,}09$, $0{,}2^3 = 0{,}008$.
- **Kolejność działań**: nawiasy od środka (`(...)`, potem `[...]`) → potęgi → mnożenie i dzielenie od lewej do prawej → dodawanie i odejmowanie od lewej do prawej.
- **Długa kreska ułamkowa** działa jak ukryty nawias wokół całego licznika i całego mianownika.
