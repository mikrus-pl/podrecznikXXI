---
title: 'Potęgi ułamków, nawiasy i bezpieczna kolejność działań'
requirements: ["kl4-6.1.15", "kl4-6.1.29", "kl4-6.1.36"]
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

1. **Cały ułamek w nawiasie**: wykładnik dotyczy i licznika, i mianownika!
   $$\left(\frac{2}{3}\right)^2 = \frac{2}{3} \cdot \frac{2}{3} = \frac{4}{9}, \qquad \left(\frac{2}{5}\right)^3 = \frac{2}{5} \cdot \frac{2}{5} \cdot \frac{2}{5} = \frac{8}{125}$$
2. **Brak nawiasu, wykładnik w liczniku**: potęgujesz TYLKO licznik!
   $$\frac{2^2}{3} = \frac{2 \cdot 2}{3} = \frac{4}{3} = 1\frac{1}{3}, \qquad \frac{2^3}{5} = \frac{8}{5} = 1\frac{3}{5}$$
3. **Brak nawiasu, wykładnik w mianowniku**: potęgujesz TYLKO mianownik!
   $$\frac{2}{3^2} = \frac{2}{3 \cdot 3} = \frac{2}{9}$$

```callout
kind: uwaga
title: Trzy pułapki potęgowania, na które już się nie nabierzesz
text: |
  1. **Nawias przy ułamku**: $\left(\frac{2}{3}\right)^2 = \frac{4}{9}$, ale $\frac{2^2}{3} = \frac{4}{3}$!
  2. **Liczby mieszane**: ZAWSZE najpierw zamień na **ułamek niewłaściwy**!
     $$\left(1\frac{1}{2}\right)^2 = \left(\frac{3}{2}\right)^2 = \frac{9}{4} = 2\frac{1}{4}$$
     Nie wolno podnosić osobno jedynki i połówki! Zobacz na polu kwadratu o boku $1{,}5$: $1{,}5 \cdot 1{,}5 = 2{,}25 = 2\frac{1}{4}$, a nie $1\frac{1}{4}$!
  3. **Minus przy potędze**: nawias ma znaczenie również przy znaku minus!
     - $(-2)^2 = (-2) \cdot (-2) = \mathbf{4}$, ale $-2^2 = -(2 \cdot 2) = \mathbf{-4}$,
     - $(-2)^3 = (-2) \cdot (-2) \cdot (-2) = \mathbf{-8}$ (nieparzysta liczba minusów daje minus).
```

### Potęgi ułamków dziesiętnych – pilnuj miejsc po przecinku!

Przy potęgowaniu ułamka dziesiętnego po prostu mnożysz go przez siebie – a pamiętasz, że w mnożeniu **liczba cyfr po przecinku się sumuje**!
- $0{,}3^2 = 0{,}3 \cdot 0{,}3 = \mathbf{0{,}09}$ ($1 + 1 = 2$ miejsca po przecinku – nie $0{,}9$!),
- $0{,}2^3 = 0{,}2 \cdot 0{,}2 \cdot 0{,}2 = \mathbf{0{,}008}$ ($1 + 1 + 1 = 3$ miejsca po przecinku!),
- $1{,}1^2 = 1{,}1 \cdot 1{,}1 = \mathbf{1{,}21}$,
- $0{,}05^2 = 0{,}05 \cdot 0{,}05 = \mathbf{0{,}0025}$ ($2 + 2 = 4$ miejsca po przecinku!).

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
    text: 'Mnożenie i dzielenie są **równorzędne**! Mnożenie NIE wygrywa z dzieleniem: $24 : 6 \cdot 2 = 4 \cdot 2 = 8$ (a nie $24 : 12 = 2$!).'
  - icon: ➕
    title: '4. Dodawanie i odejmowanie – OD LEWEJ DO PRAWEJ'
    text: 'Dodawanie i odejmowanie też są **równorzędne**! Dodawanie NIE wygrywa z odejmowaniem: $15 - 7 + 3 = 8 + 3 = 11$ (a nie $15 - 10 = 5$!).'
done: Masz kompletną mapę kolejności działań!
```

```callout
kind: wskazowka
title: Długa kreska ułamkowa to ukryty nawias!
text: |
  Gdy widzisz długą kreskę ułamkową, najpierw oblicz **cały licznik** i **cały mianownik** osobno, a na samym końcu podziel licznik przez mianownik:
  $$\frac{2 + 3 \cdot 4}{10 - 3^2} = \frac{2 + 12}{10 - 9} = \frac{14}{1} = 14$$
```

Prześledźmy razem wyrażenie z nawiasami zagnieżdżonymi krok po kroku – w każdej linijce przepisuj nieruszoną resztę, żeby niczego nie zgubić:
$$
30 - \left[2 + 3 \cdot \left(5 - 2\right)^2\right]
$$
1. Nawias okrągły ($5 - 2 = 3$): $\quad 30 - \left[2 + 3 \cdot 3^2\right]$
2. Potęga wewnątrz nawiasu kwadratowego ($3^2 = 9$): $\quad 30 - \left[2 + 3 \cdot 9\right]$
3. Mnożenie w nawiasie kwadratowym ($3 \cdot 9 = 27$): $\quad 30 - \left[2 + 27\right]$
4. Dodawanie w nawiasie kwadratowym ($2 + 27 = 29$): $\quad 30 - 29$
5. Ostatnie odejmowanie: $\quad \mathbf{1}$

A pamiętasz wyrażenie ze wstępu? Teraz liczy się błyskawicznie:
$$
20 - 12 : 4 + 2 \cdot 3^2 = 20 - 12 : 4 + 2 \cdot 9 = 20 - 3 + 18 = 17 + 18 = \mathbf{35}
$$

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
answer: |
  **Gdzie jest błąd?** W drugim składniku $\frac{3^2}{4}$ nie ma nawiasu, więc wykładnik $2$ dotyczy **wyłącznie licznika**, a mianownik $4$ pozostaje bez zmian!

  **Poprawne obliczenie:**
  $$\left(\frac{3}{4}\right)^2 + \frac{3^2}{4} = \frac{9}{16} + \frac{9}{4} = \frac{9}{16} + \frac{36}{16} = \frac{45}{16} = \mathbf{2\frac{13}{16}}$$
```

```reveal
title: 'Sprawa nr 2 – pułapka równorzędności działań'
prompt: |
  Ktoś obliczył wyrażenie $36 : 6 \cdot 3 - 4 + 2$ w taki sposób:
  *„Najpierw mnożenie $6 \cdot 3 = 18$, więc $36 : 18 = 2$. Potem dodawanie $4 + 2 = 6$, więc $2 - 6 = -4$”.*

  W tym krótkim rachunku kryją się aż **dwa błędy**! Znajdź oba i policz poprawnie.
hint: 'W jakiej kolejności wykonujemy mnożenie i dzielenie oraz dodawanie i odejmowanie?'
answer: |
  **Oba błędy mają to samo źródło** – błędne przekonanie, że mnożenie wygrywa z dzieleniem, a dodawanie z odejmowaniem! Tymczasem oba te duety liczymy ściśle **od lewej do prawej**.

  **Poprawne obliczenie:**
  1. Dzielenie i mnożenie od lewej: $36 : 6 \cdot 3 = 6 \cdot 3 = 18$.
  2. Odejmowanie i dodawanie od lewej: $18 - 4 + 2 = 14 + 2 = \mathbf{16}$.
```

```reveal
title: 'Sprawa nr 3 – liczba mieszana i ułamek dziesiętny do kwadratu'
prompt: |
  Ktoś obliczył wyrażenie $\left(1\frac{1}{2}\right)^2 - 0{,}3^2$ w taki sposób:
  *„$\left(1\frac{1}{2}\right)^2 = 1^2 + \left(\frac{1}{2}\right)^2 = 1\frac{1}{4} = 1{,}25$, a $0{,}3^2 = 0{,}9$, więc $1{,}25 - 0{,}9 = 0{,}35$”.*

  Znajdź dwa błędy i oblicz właściwy wynik.
hint: 'Zamień liczbę mieszaną na ułamek niewłaściwy i policz dokładnie liczbę miejsc po przecinku w $0{,}3 \cdot 0{,}3$.'
answer: |
  **Dwa błędy:**
  1. Liczbę mieszaną trzeba zamienić na ułamek niewłaściwy: $\left(1\frac{1}{2}\right)^2 = \left(\frac{3}{2}\right)^2 = \frac{9}{4} = 2{,}25$ (nie podnosimy osobno jedynki i połówki!).
  2. $0{,}3^2 = 0{,}3 \cdot 0{,}3 = 0{,}09$ (dwa miejsca po przecinku, a nie $0{,}9$!).

  **Poprawne obliczenie:**
  $$2{,}25 - 0{,}09 = \mathbf{2{,}16}$$
```

```reveal
title: 'Sprawa nr 4 – zbyt wczesne dodawanie przed nawiasem'
prompt: |
  Ktoś obliczył wyrażenie $4 + 2 \cdot \left[10 - (3 + 1)^2\right]$ w taki sposób:
  *„$4 + 2 = 6$, w nawiasie $(3 + 1)^2 = 16$, potem $10 - 16 = -6$, więc $6 \cdot (-6) = -36$”.*

  Wskaż błąd i policz poprawnie.
hint: 'Czy wolno dodać $4 + 2$, skoro dwójka jest pomnożona przez cały nawias kwadratowy?'
answer: |
  **Gdzie jest błąd?** Dodano $4 + 2$ zanim pomnożono $2$ przez wartość nawiasu kwadratowego! Dwójka jest „sklejona” mnożeniem z nawiasem.

  **Poprawne obliczenie:**
  1. Nawias okrągły i potęga: $(3 + 1)^2 = 4^2 = 16$.
  2. Nawias kwadratowy: $10 - 16 = -6$.
  3. Mnożenie przed dodawaniem: $2 \cdot (-6) = -12$.
  4. Dodawanie na końcu: $4 + (-12) = \mathbf{-8}$.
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
        feedback: 'Nawias obejmuje cały ułamek – mianownik też podnosimy do kwadratu: 4/25.'
      - text: '$\left(1\frac{1}{3}\right)^2 = 1\frac{1}{9}$'
        feedback: 'Zamień liczbę mieszaną na ułamek niewłaściwy: (4/3)² = 16/9 = 1 7/9.'
      - text: '$0{,}4^2 = 1{,}6$'
        feedback: '0,4 · 0,4 ma dwa miejsca po przecinku, czyli 0,16!'
    explanation: 'W ułamku 2³/5 bez nawiasu do trzeciej potęgi podnosimy tylko licznik: 8/5 = 1 3/5.'
  - question: 'Oblicz wartość wyrażenia $0{,}2^3 + 0{,}5^2$.'
    options:
      - text: '$0{,}258$'
        correct: true
      - text: '$0{,}33$'
        feedback: 'Sprawdź potęgę 0,2³: 0,2 · 0,2 · 0,2 = 0,008 (trzy miejsca po przecinku, nie 0,08!).'
      - text: '$1{,}6$'
        feedback: 'Potęgowanie to nie mnożenie przez wykładnik (0,2 · 3 + 0,5 · 2 byłoby błędem).'
      - text: '$0{,}033$'
        feedback: '0,5² = 0,25 (dwa miejsca po przecinku), a nie 0,025.'
    explanation: '0,2³ = 0,008 oraz 0,5² = 0,25. Po dodaniu: 0,250 + 0,008 = 0,258.'
  - question: 'Oblicz wartość wyrażenia $18 : 3 \cdot 2 - 4 + 1$.'
    options:
      - text: '$9$'
        correct: true
      - text: '$0$'
        feedback: 'Nie wykonuj 3 · 2 przed dzieleniem – dzielenie i mnożenie liczymy od lewej do prawej!'
      - text: '$7$'
        feedback: 'W końcówce 12 - 4 + 1 też liczymy od lewej do prawej: 8 + 1 = 9, a nie 12 - 5 = 7.'
      - text: '$-2$'
        feedback: 'Sprawdź oba kroki „od lewej do prawej”: najpierw 18 : 3 = 6, potem 6 · 2 = 12.'
    explanation: 'Od lewej do prawej: 18 : 3 = 6, następnie 6 · 2 = 12, dalej 12 - 4 = 8 i na końcu 8 + 1 = 9.'
  - question: 'Oblicz wartość wyrażenia $40 - \left[3 \cdot (2 + 3)^2 - 50\right]$.'
    options:
      - text: '$15$'
        correct: true
      - text: '$65$'
        feedback: 'W nawiasie kwadratowym wychodzi 75 - 50 = 25 (na plusie), więc 40 - 25 = 15.'
      - text: '$25$'
        feedback: '25 to dopiero wartość nawiasu kwadratowego – na koniec trzeba odjąć ją od 40!'
      - text: '$-135$'
        feedback: 'W nawiasie najpierw podnosimy (2 + 3) = 5 do kwadratu (25), a nie (3 · 5)²!'
    explanation: 'Kolejno: (2 + 3)² = 5² = 25; w nawiasie kwadratowym 3 · 25 - 50 = 75 - 50 = 25; na koniec 40 - 25 = 15.'
  - question: 'Która dwucyfrowa liczba naturalna jest jednocześnie kwadratem i sześcianem pewnej liczby naturalnej?'
    options:
      - text: '$64$'
        correct: true
      - text: '$36$'
        feedback: '36 = 6² jest kwadratem, ale nie jest sześcianem żadnej liczby naturalnej (3³ = 27, 4³ = 64).'
      - text: '$27$'
        feedback: '27 = 3³ jest sześcianem, ale nie jest kwadratem (5² = 25, 6² = 36).'
      - text: '$81$'
        feedback: '81 = 9² oraz 3⁴, ale nie jest sześcianem (4³ = 64, 5³ = 125).'
    explanation: '64 = 8² (kwadrat liczby 8) oraz 64 = 4³ (sześcian liczby 4).'
```

## Podsumowanie

- **Nawias przy potędze ułamka decyduje o wszystkim**: $\left(\frac{2}{3}\right)^2 = \frac{4}{9}$, ale $\frac{2^2}{3} = \frac{4}{3}$, a $\frac{2}{3^2} = \frac{2}{9}$.
- **Liczbę mieszaną** przed potęgowaniem zawsze zamieniaj na **ułamek niewłaściwy** ($\left(1\frac{1}{2}\right)^2 = \left(\frac{3}{2}\right)^2 = \frac{9}{4}$).
- W **potęgach ułamków dziesiętnych** licz miejsca po przecinku: $0{,}3^2 = 0{,}09$, $0{,}2^3 = 0{,}008$.
- **Kolejność działań**: nawiasy od środka (`(...)`, potem `[...]`) → potęgi → mnożenie i dzielenie od lewej do prawej → dodawanie i odejmowanie od lewej do prawej.
- **Długa kreska ułamkowa** działa jak ukryty nawias wokół całego licznika i całego mianownika.
