---
title: Ułamek danej liczby i potęgi ułamków
requirements: ["kl4-6.1.29", "kl4-6.1.31"]
minutes: 45
status: szkic
goals:
  - obliczysz ułamek danej liczby za pomocą mnożenia i wykorzystasz to w zadaniach z pieniędzmi, czasem i masą,
  - podniesiesz ułamek zwykły i liczbę mieszaną do potęgi o wykładniku naturalnym, pamiętając o roli nawiasu,
  - wyjaśnisz intuicyjnie, dlaczego kwadrat ułamka właściwego jest mniejszy niż sam ten ułamek.
keywords: [ułamek danej liczby, potęga ułamka, kwadrat ułamka, sześcian ułamka, nawias w potędze]
---

## Ile to 3/5 ze 120 zł?

Igor oszczędzał przez kilka miesięcy kieszonkowe i uzbierał **$120\text{ zł}$**. Postanowił przeznaczyć **$\frac{3}{5}$** swoich oszczędności na porządne lampki i dzwonek do roweru. Ile złotych wyda?

Z klasy IV pamiętasz sposób w dwóch krokach: najpierw dzielimy na $5$ równych części, a potem bierzemy $3$ takie części. Zobacz teraz, jak łączy się to z mnożeniem ułamków!

```scene
model: matematyka/siatka-mnozenia-ulamkow
title: Ułamek liczby na siatce
caption: Ten sam prostokąt co przy mnożeniu ułamków, tylko zamiast kratek leżą w nim monety. Suwak „Etap” prowadzi od całości do wyniku.
height: 460
params: { tryb: liczby }
controls:
  - { id: a, label: Licznik, type: slider, min: 0, max: 6, value: 3 }
  - { id: b, label: Mianownik, type: slider, min: 1, max: 6, value: 5 }
  - { id: n, label: Ile elementów, type: slider, min: 6, max: 120, step: 6, value: 120 }
  - { id: etap, label: Etap, type: slider, min: 0, max: 3, value: 3 }
steps:
  - title: Całość
    text: 'Oszczędności Igora to **120 zł** – tu 120 monet po złotówce. To jest całość.'
    state: { a: 3, b: 5, n: 120, jednostka: zł, etap: 0 }
  - title: Piąta część
    text: 'Dzielimy całość na **5** równych pasków. W każdym jest $120 : 5 = 24$ monety – tyle wynosi $\frac{1}{5}$ ze 120 zł.'
    state: { a: 3, b: 5, n: 120, jednostka: zł, etap: 1 }
  - title: Trzy piąte
    text: 'Bierzemy **3** takie paski: $3 \cdot 24 = 72$ zł.'
    state: { a: 3, b: 5, n: 120, jednostka: zł, etap: 2 }
  - title: Jedno mnożenie
    text: 'Dzielenie przez 5 i mnożenie przez 3 to razem mnożenie przez $\frac{3}{5}$: $\frac{3}{5} \cdot 120 = 72$ zł.'
    state: { a: 3, b: 5, n: 120, jednostka: zł, etap: 3 }
    focus: zapis
  - title: Dwie trzecie godziny
    text: 'Godzina to 60 minut. Trzy paski po $20$ minut, bierzemy dwa: $\frac{2}{3} \cdot 60 = 40$ minut.'
    state: { a: 2, b: 3, n: 60, jednostka: min, etap: 3 }
parts:
  - id: calosc
    name: Całość
    text: 'Prostokąt to cała liczba. Pionowe paski dzielą ją na równe części – tyle, ile wynosi mianownik.'
  - id: elementy
    name: Elementy
    text: 'Każda moneta (albo minuta) to jeden element. Zamalowane są te, które bierzemy.'
  - id: czesc
    name: Jedna część
    text: 'Tyle elementów jest w jednym pasku: całość podzielona przez mianownik.'
  - id: zapis
    name: Zapis
    text: '„Ułamek z liczby” to mnożenie: licznik razy liczba, podzielone przez mianownik.'
```

```steps
title: Dwie drogi do ułamka danej liczby
steps:
  - icon: 🪙
    title: Sposób 1 – podział na części
    text: 'Dzielimy $120\text{ zł}$ na $5$ równych części: $120 : 5 = 24\text{ zł}$. Tyle wynosi $\frac{1}{5}$ oszczędności Igora.'
  - text: 'Potrzebujemy $3$ takich części: $3 \cdot 24\text{ zł} = 72\text{ zł}$.'
  - icon: ⚡
    title: Sposób 2 – jedno mnożenie!
    text: |
      Zauważ, że dzielenie przez $5$ i mnożenie przez $3$ to dokładnie to samo, co pomnożenie przez $\frac{3}{5}$:

      $$
      \frac{3}{5} \cdot 120 = \frac{3 \cdot 120}{5}
      $$

      Po skróceniu $120$ i $5$ przez $5$ dostajemy wynik:

      $$
      3 \cdot 24 = 72\text{ zł}
      $$
  - icon: 🚀
    title: Dlaczego mnożenie jest takie mocne?
    text: |
      Działa błyskawicznie także dla jednostek i ułamków! Na przykład $\frac{2}{3}$ godziny to:

      $$
      \frac{2}{3} \cdot 60\text{ min} = 40\text{ min}
      $$

      A $\frac{3}{4}$ z $\frac{8}{9}$ litra soku to:

      $$
      \frac{3}{4} \cdot \frac{8}{9} = \frac{2}{3}\text{ l}
      $$
done: Super proste!
```

```callout
kind: zapamietaj
title: Ułamek danej liczby = mnożenie!
text: 'Aby obliczyć **ułamek danej liczby**, po prostu **mnożymy** ten ułamek przez daną liczbę! Gdy widzisz pytanie „ile wynosi $\frac{3}{5}$ **z** $120$?”, słowo **„z”** zastąp znakiem mnożenia: $\frac{3}{5} \cdot 120$.'
```

## Zagadka chustki Niny – dlaczego (1/2)² jest mniejsze od 1/2?

Przejdźmy teraz do **potęg ułamków**. Z liczb naturalnych znasz potęgi jako wielokrotne mnożenie tej samej liczby przez siebie: $3^2 = 3 \cdot 3 = 9$, $2^3 = 2 \cdot 2 \cdot 2 = 8$. Tam podnoszenie do kwadratu lub sześcianu powiększało liczbę.

A co stanie się z ułamkiem właściwym, na przykład $\frac{1}{2}$?

Wyobraź sobie kwadratową chustkę Niny o boku **$1\text{ m}$** (jej pole wynosi $1\text{ m}^2$). Nina złożyła chustkę raz na pół w pionie, a potem drugi raz na pół w poziomie. Powstał mniejszy kwadrat o boku **$\frac{1}{2}\text{ m}$**. Jakie jest jego pole?

```scene
model: matematyka/siatka-mnozenia-ulamkow
title: Chustka składana na pół
caption: Suwak „Wykładnik” dokłada kolejne mnożenie przez podstawę – na zmianę cięcie pionowe i poziome. Przerywane ramki to poprzednie potęgi.
height: 460
params: { tryb: potega }
controls:
  - { id: a, label: Licznik podstawy, type: slider, min: 1, max: 4, value: 1 }
  - { id: b, label: Mianownik podstawy, type: slider, min: 2, max: 4, value: 2 }
  - { id: k, label: Wykładnik, type: slider, min: 1, max: 4, value: 2 }
steps:
  - title: Jedno złożenie
    text: 'Chustka to kwadrat o polu $1\text{ m}^2$. Składamy ją na pół w pionie: zostaje $\frac{1}{2}$ chustki.'
    state: { a: 1, b: 2, k: 1 }
  - title: Połowa połowy
    text: 'Drugie złożenie, w poziomie: połowa z połowy. Zostaje jedna z 4 ćwiartek: $\left(\frac{1}{2}\right)^2 = \frac{1}{4}$ – mniej niż $\frac{1}{2}$!'
    state: { a: 1, b: 2, k: 2 }
    focus: potega
  - title: Trzecie złożenie
    text: 'Jeszcze raz na pół: $\left(\frac{1}{2}\right)^3 = \frac{1}{8}$. Przerywane ramki to $\frac{1}{2}$ i $\frac{1}{4}$ – każda kolejna potęga jest połową poprzedniej.'
    state: { a: 1, b: 2, k: 3 }
  - title: I czwarte
    text: '$\left(\frac{1}{2}\right)^4 = \frac{1}{16}$. Im wyższa potęga ułamka właściwego, tym mniejszy wynik.'
    state: { a: 1, b: 2, k: 4 }
  - title: Dwie trzecie do kwadratu
    text: 'Teraz podstawa $\frac{2}{3}$: bierzemy 2 z 3 pionowych pasków, a potem 2 z 3 poziomych. Wychodzi $\frac{2 \cdot 2}{3 \cdot 3} = \frac{4}{9}$, czyli mniej niż $\frac{2}{3}$.'
    state: { a: 2, b: 3, k: 2 }
  - title: Ułamek większy od 1
    text: 'Dla $\frac{3}{2}$ jest odwrotnie: prostokąt wychodzi poza kwadrat 1 × 1 i rośnie. $\left(\frac{3}{2}\right)^2 = \frac{9}{4} = 2\frac{1}{4}$ – więcej niż $1\frac{1}{2}$.'
    state: { a: 3, b: 2, k: 2 }
parts:
  - id: calosc
    name: Kwadrat 1 × 1
    text: 'Cała chustka – jedna całość. Grube linie oddzielają całe kwadraty, gdy wynik jest większy od 1.'
  - id: potega
    name: Wynik potęgowania
    text: 'Zamalowany prostokąt to $\left(\frac{a}{b}\right)^k$: tyle razy bierzemy część z części, ile wynosi wykładnik.'
  - id: poprzednia
    name: Poprzednie potęgi
    text: 'Przerywane ramki pokazują niższe potęgi. Przy ułamku właściwym każda następna mieści się w poprzedniej.'
```

$$
\left(\frac{1}{2}\right)^2 = \frac{1}{2} \cdot \frac{1}{2} = \frac{1}{4}\text{ m}^2
$$

Zatrzymaj się na chwilę i spójrz na ten wynik: **$\frac{1}{4}$ jest MNIEJSZE niż $\frac{1}{2}$!**

Zobacz to w laboratorium! Po złożeniu chustki na pół w obu kierunkach cały kwadrat rozpadł się na **4 równe ćwiartki**, a kwadrat o boku $\frac{1}{2}\text{ m}$ to tylko **jedna** z nich!

```fraction
title: Laboratorium – połowa połowy to ćwiartka!
task: 'Kwadrat $1\text{ m} \times 1\text{ m}$ podzielił się na 4 równe części. Zamaluj pole kwadratu o boku $\frac{1}{2}\text{ m}$, czyli wynik potęgowania $\left(\frac{1}{2}\right)^2$.'
denominator: 4
shape: bar
lockDenominator: true
target:
  numerator: 1
  denominator: 4
```

Dlaczego kwadrat (i każda wyższa potęga) ułamka właściwego jest **mniejszy** niż sam ten ułamek? Ponieważ mnożenie przez liczbę mniejszą od $1$ oznacza branie **części** tej liczby!

- $\left(\frac{1}{2}\right)^2 = \frac{1}{2} \cdot \frac{1}{2} = \frac{1}{4}$ – połowa połowy to ćwiartka ($\frac{1}{4} < \frac{1}{2}$).
- $\left(\frac{1}{2}\right)^3 = \frac{1}{2} \cdot \frac{1}{2} \cdot \frac{1}{2} = \frac{1}{8}$ – połowa ćwiartki to ósma część ($\frac{1}{8} < \frac{1}{4} < \frac{1}{2}$).

Im wyższa potęga ułamka właściwego, tym wynik robi się **mniejszy** i zbliża do zera! Odwrotnie jest dla ułamków większych od $1$: tam kolejne potęgi rosną, na przykład $\left(\frac{3}{2}\right)^2 = \frac{9}{4}$, czyli $2\frac{1}{4}$ – to więcej niż $1\frac{1}{2}$.

## Rola nawiasu i potęgowanie liczb mieszanych

Sprawdź krok po kroku, jak sprawnie potęgować każdy ułamek oraz dlaczego mały nawias robi ogromną różnicę!

```steps
title: Trzy zasady potęgowania ułamków
steps:
  - icon: ⬆️
    title: 1. Potęgujemy i licznik, i mianownik
    text: |
      Gdy w nawiasie stoi cały ułamek, wykładnik dotyczy zarówno licznika, jak i mianownika:

      $$
      \left(\frac{2}{3}\right)^2 = \frac{2^2}{3^2} = \frac{4}{9}
      $$

      Podobnie dla sześcianu:

      $$
      \left(\frac{2}{3}\right)^3 = \frac{2^3}{3^3} = \frac{8}{27}
      $$
  - icon: 🔍
    title: 2. Uwaga na brak nawiasu!
    text: |
      Gdy nie ma nawiasu, wykładnik dotyczy tylko tej jednej liczby, przy której stoi (licznika albo mianownika). Porównaj dwa zapisy:

      $$
      \left(\frac{2}{3}\right)^2 = \frac{4}{9}
      $$

      $$
      \frac{2^2}{3} = \frac{4}{3}
      $$

      Podobnie w zapisie $\frac{2}{3^2}$ podnosimy do kwadratu tylko mianownik: $\frac{2}{3^2} = \frac{2}{9}$.
  - icon: 🔄
    title: 3. Liczby mieszane najpierw zamieniamy!
    text: 'Zanim podniesiesz liczbę mieszaną (np. $1\frac{1}{2}$) do potęgi, zawsze zamień ją najpierw na **ułamek niewłaściwy**, a dopiero potem potęguj licznik i mianownik.'
done: Zapamiętane!
```

```derivation
title: 'Przykłady – Potęgowanie z nawiasem, bez nawiasu i z liczbą mieszaną'
intro: 'Prześledź krok po kroku trzy typowe przykłady, w których łatwo o pomyłkę z nawiasem albo liczbą mieszaną.'
steps:
  - label: 'Przykład 1 – Cały ułamek w nawiasie'
    eq: '\left(\frac{2}{3}\right)^2'
    op: 'Zapisujemy potęgę jako mnożenie ułamka przez siebie'
    why: 'Wykładnik $2$ za nawiasem oznacza, że mnożymy przez siebie cały ułamek $\frac{2}{3}$.'
  - eq: '\frac{2}{3} \cdot \frac{2}{3}'
    op: 'Mnożymy licznik przez licznik i mianownik przez mianownik'
    why: 'W ten sposób otrzymujemy $\frac{2^2}{3^2}$.'
  - eq: '\frac{4}{9}'
  - label: 'Przykład 2 – Bez nawiasu'
    eq: '\frac{2^2}{3}'
    op: 'Podnosimy do kwadratu tylko licznik $2$'
    why: 'Brak nawiasu sprawia, że potęga dotyczy wyłącznie dwójki w liczniku, a mianownik $3$ zostaje bez zmian.'
  - eq: '\frac{4}{3}'
    op: 'Wyłączamy całości z ułamka niewłaściwego'
    why: 'W liczbie $4$ mieści się jedna trójka i zostaje reszta $1$.'
  - eq: '1\frac{1}{3}'
  - label: 'Przykład 3 – Liczba mieszana do kwadratu'
    eq: '\left(1\frac{1}{2}\right)^2'
    op: 'Zamieniamy liczbę mieszaną na ułamek niewłaściwy'
    why: 'Liczby mieszanej nie potęgujemy po kawałku – musimy zapisać ją jako jeden ułamek ($1\frac{1}{2} = \frac{3}{2}$).'
  - eq: '\left(\frac{3}{2}\right)^2'
    op: 'Podnosimy do kwadratu licznik i mianownik'
    why: 'Liczymy $3^2 = 9$ w liczniku oraz $2^2 = 4$ w mianowniku.'
  - eq: '\frac{9}{4}'
    op: 'Wyłączamy całości'
    why: 'W $9$ mieszczą się dwie czwórki ($2 \cdot 4 = 8$) i zostaje $\frac{1}{4}$.'
  - eq: '2\frac{1}{4}'
result: 'Wyniki to odpowiednio: **$\frac{4}{9}$**, **$1\frac{1}{3}$** oraz **$2\frac{1}{4}$**.'
```

```callout
kind: uwaga
title: Pułapka z liczbą mieszaną w potędze!
text: |
  Liczby mieszanej **nie wolno** potęgować po kawałku! $\left(1\frac{1}{2}\right)^2$ to **NIE** $1^2$ i $\left(\frac{1}{2}\right)^2$ (czyli $1\frac{1}{4}$).

  Potęgowanie to mnożenie całej liczby przez samą siebie, więc najpierw zamieniamy na ułamek niewłaściwy:

  $$
  \left(1\frac{1}{2}\right)^2 = \frac{3}{2} \cdot \frac{3}{2}
  $$

  $$
  \frac{9}{4} = 2\frac{1}{4}
  $$
```

## Połącz w pary

```match
title: Połącz zapis potęgowy z jego wynikiem
pairs:
  - { left: '$\left(\frac{3}{4}\right)^2$', right: '$\frac{9}{16}$' }
  - { left: '$\left(\frac{2}{5}\right)^3$', right: '$\frac{8}{125}$' }
  - { left: '$\frac{3^2}{4}$', right: '$2\frac{1}{4}$' }
  - { left: '$\left(1\frac{1}{3}\right)^2$', right: '$1\frac{7}{9}$' }
  - { left: '$\left(\frac{1}{2}\right)^4$', right: '$\frac{1}{16}$' }
```

## Sprawdź się

```quiz
title: Ułamek liczby i potęgi ułamków
questions:
  - question: 'Ile wynosi $\frac{4}{7}$ z liczby $56$?'
    options:
      - text: '$32$'
        correct: true
      - text: '$28$'
        feedback: '$56 : 7 = 8$, a $4 \cdot 8 = 32$.'
      - text: '$98$'
        feedback: 'Ułamek właściwy z $56$ musi być mniejszy od $56$! Tu pomnożono przez odwrotność.'
      - text: '$14$'
    explanation: |
      Mnożymy ułamek przez liczbę i skracamy $56$ z $7$ przez $7$ ($56 : 7 = 8$):

      $$
      \frac{4}{7} \cdot 56 = 4 \cdot 8
      $$

      Obliczamy wynik:

      $$
      4 \cdot 8 = 32
      $$
  - question: 'Ile minut stanowi $\frac{5}{6}$ godziny?'
    options:
      - text: '$50\text{ minut}$'
        correct: true
      - text: '$45\text{ minut}$'
        feedback: '$45\text{ minut}$ to $\frac{3}{4}$ godziny. Policz $\frac{5}{6} \cdot 60$.'
      - text: '$55\text{ minut}$'
      - text: '$10\text{ minut}$'
        feedback: '$10\text{ minut}$ to $\frac{1}{6}$ godziny, a my szukamy $\frac{5}{6}$ godziny!'
    explanation: |
      Godzina ma $60\text{ minut}$. Skracamy $60$ z $6$ przez $6$:

      $$
      \frac{5}{6} \cdot 60\text{ min} = 5 \cdot 10\text{ min}
      $$

      $$
      5 \cdot 10\text{ min} = 50\text{ min}
      $$
  - question: 'Ile wynosi $\left(\frac{3}{5}\right)^2$?'
    options:
      - text: '$\frac{9}{25}$'
        correct: true
      - text: '$\frac{6}{10}$'
        feedback: 'Potęgowanie do kwadratu to mnożenie liczby przez samą siebie ($3 \cdot 3$ i $5 \cdot 5$), a nie mnożenie przez $2$!'
      - text: '$\frac{9}{5}$'
        feedback: 'W zapisie jest nawias, więc do kwadratu podnosimy zarówno licznik, jak i mianownik!'
      - text: '$\frac{3}{25}$'
    explanation: |
      Nawias obejmuje cały ułamek, więc mnożymy go przez samego siebie:

      $$
      \left(\frac{3}{5}\right)^2 = \frac{3}{5} \cdot \frac{3}{5}
      $$

      $$
      \frac{3 \cdot 3}{5 \cdot 5} = \frac{9}{25}
      $$
  - question: 'Porównaj dwa zapisy: $\left(\frac{2}{5}\right)^2$ oraz $\frac{2^2}{5}$. Które zdanie jest prawdziwe?'
    options:
      - text: '$\left(\frac{2}{5}\right)^2 = \frac{4}{25}$, natomiast $\frac{2^2}{5} = \frac{4}{5}$.'
        correct: true
      - text: 'Oba zapisy są równe $\frac{4}{25}$.'
        feedback: 'Brak nawiasu w $\frac{2^2}{5}$ sprawia, że do kwadratu podnosimy tylko licznik $2$!'
      - text: 'Oba zapisy są równe $\frac{4}{5}$.'
      - text: '$\left(\frac{2}{5}\right)^2 = \frac{4}{5}$, natomiast $\frac{2^2}{5} = \frac{4}{25}$.'
    explanation: |
      Nawias obejmuje cały ułamek, więc potęgujemy licznik i mianownik:

      $$
      \left(\frac{2}{5}\right)^2 = \frac{2^2}{5^2} = \frac{4}{25}
      $$

      Bez nawiasu kwadrat dotyczy wyłącznie dwójki w liczniku:

      $$
      \frac{2^2}{5} = \frac{4}{5}
      $$
  - question: 'Który zapis poprawnie porządkuje potęgi ułamka $\frac{2}{3}$ od najmniejszej do największej?'
    options:
      - text: '$\left(\frac{2}{3}\right)^3 < \left(\frac{2}{3}\right)^2 < \frac{2}{3}$'
        correct: true
      - text: '$\frac{2}{3} < \left(\frac{2}{3}\right)^2 < \left(\frac{2}{3}\right)^3$'
        feedback: 'Sprawdź wartości! $\frac{2}{3} = \frac{18}{27}$, $\left(\frac{2}{3}\right)^2 = \frac{4}{9} = \frac{12}{27}$, a $\left(\frac{2}{3}\right)^3 = \frac{8}{27}$.'
      - text: '$\left(\frac{2}{3}\right)^2 < \left(\frac{2}{3}\right)^3 < \frac{2}{3}$'
      - text: 'Wszystkie trzy liczby są równe.'
    explanation: |
      Sprowadzamy wszystkie trzy liczby do wspólnego mianownika $27$:

      $$
      \left(\frac{2}{3}\right)^3 = \frac{8}{27}
      $$

      $$
      \left(\frac{2}{3}\right)^2 = \frac{4}{9} = \frac{12}{27}
      $$

      $$
      \frac{2}{3} = \frac{18}{27}
      $$

      Ponieważ $\frac{2}{3} < 1$, kolejne potęgi są coraz mniejsze: $\frac{8}{27} < \frac{12}{27} < \frac{18}{27}$.
```

```reveal
title: Zadanie 1 – ułamki wielkości z codziennego życia
prompt: |-
  Oblicz:  
  a) $\frac{3}{8}$ z $64\text{ zł}$  
  b) $\frac{5}{12}$ godziny (podaj wynik w minutach)  
  c) $\frac{2}{5}$ kilograma (podaj wynik w gramach)  
  d) $\frac{3}{4}$ z $1\frac{1}{3}\text{ m}$
hint: 'Pamiętaj o zamianie jednostek: $1\text{ godz.} = 60\text{ min}$, $1\text{ kg} = 1000\text{ g}$.'
steps:
  - label: 'Podpunkt a) – $\frac{3}{8}$ z $64\text{ zł}$'
    eq: '\frac{3}{8} \cdot 64\text{ zł}'
    op: 'Skracamy $64$ i $8$ przez $8$'
    why: 'Ponieważ $64 : 8 = 8$, mianownik zamienia się w $1$ i zostaje proste mnożenie.'
  - eq: '3 \cdot 8\text{ zł}'
    op: 'Mnożymy $3 \cdot 8$'
    why: 'Obliczamy wartość trzech ósmych z całej kwoty.'
  - eq: '24\text{ zł}'
  - label: 'Podpunkt b) – $\frac{5}{12}$ godziny'
    text: 'Zamieniamy $1$ godzinę na $60\text{ min}$:'
    eq: '\frac{5}{12} \cdot 60\text{ min}'
    op: 'Skracamy $60$ i $12$ przez $12$'
    why: 'W $60$ mieści się dokładnie pięć dwunastek ($60 : 12 = 5$).'
  - eq: '5 \cdot 5\text{ min}'
    op: 'Mnożymy $5 \cdot 5$'
    why: 'Wyznaczamy wynik w minutach.'
  - eq: '25\text{ min}'
  - label: 'Podpunkt c) – $\frac{2}{5}$ kilograma'
    text: 'Zamieniamy $1\text{ kg}$ na $1000\text{ g}$:'
    eq: '\frac{2}{5} \cdot 1000\text{ g}'
    op: 'Skracamy $1000$ i $5$ przez $5$'
    why: 'Jedna piąta kilograma to $1000 : 5 = 200\text{ g}$.'
  - eq: '2 \cdot 200\text{ g}'
    op: 'Mnożymy $2 \cdot 200$'
    why: 'Bierzemy dwie piąte kilograma.'
  - eq: '400\text{ g}'
  - label: 'Podpunkt d) – $\frac{3}{4}$ z $1\frac{1}{3}\text{ m}$'
    eq: '\frac{3}{4} \cdot 1\frac{1}{3}\text{ m}'
    op: 'Zamieniamy liczbę mieszaną na ułamek niewłaściwy'
    why: 'Przed mnożeniem zapisujemy $1\frac{1}{3}$ jako $\frac{4}{3}$.'
  - eq: '\frac{3}{4} \cdot \frac{4}{3}\text{ m}'
    op: 'Skracamy na krzyż przez $3$ oraz przez $4$'
    why: 'Mnożymy dwie liczby odwrotne, więc ich iloczyn wynosi dokładnie $1$.'
  - eq: '1\text{ m}'
result: 'Wyniki: a) **$24\text{ zł}$**, b) **$25\text{ min}$**, c) **$400\text{ g}$**, d) **$1\text{ m}$**.'
```

```reveal
title: Zadanie 2 – potęgi z nawiasem i bez nawiasu
prompt: |-
  Oblicz i zapisz w najprostszej postaci:  
  a) $\left(\frac{5}{6}\right)^2$  
  b) $\left(\frac{1}{3}\right)^3$  
  c) $\left(2\frac{1}{2}\right)^2$  
  d) $\frac{4^2}{5} - \left(\frac{2}{5}\right)^2$
hint: 'W podpunkcie c) zamień liczbę mieszaną na ułamek niewłaściwy. W podpunkcie d) zwróć uwagę, gdzie stoi nawias!'
steps:
  - label: 'Podpunkt a)'
    eq: '\left(\frac{5}{6}\right)^2'
    op: 'Podnosimy do kwadratu licznik i mianownik'
    why: 'Nawias obejmuje cały ułamek, więc liczymy $5^2$ w liczniku i $6^2$ w mianowniku.'
  - eq: '\frac{5^2}{6^2}'
    op: 'Obliczamy potęgi ($5 \cdot 5 = 25$, $6 \cdot 6 = 36$)'
    why: 'Otrzymujemy ułamek nieskracalny.'
  - eq: '\frac{25}{36}'
  - label: 'Podpunkt b)'
    eq: '\left(\frac{1}{3}\right)^3'
    op: 'Podnosimy do trzeciej potęgi licznik i mianownik'
    why: 'Wykładnik $3$ dotyczy całego ułamka w nawiasie.'
  - eq: '\frac{1^3}{3^3}'
    op: 'Obliczamy $1 \cdot 1 \cdot 1 = 1$ oraz $3 \cdot 3 \cdot 3 = 27$'
    why: 'Wyznaczamy końcowy ułamek.'
  - eq: '\frac{1}{27}'
  - label: 'Podpunkt c)'
    eq: '\left(2\frac{1}{2}\right)^2'
    op: 'Zamieniamy liczbę mieszaną na ułamek niewłaściwy'
    why: 'Ponieważ $2\frac{1}{2} = \frac{2 \cdot 2 + 1}{2} = \frac{5}{2}$, możemy teraz bezpiecznie potęgować cały ułamek.'
  - eq: '\left(\frac{5}{2}\right)^2'
    op: 'Podnosimy licznik i mianownik do kwadratu'
    why: 'Liczymy $5^2 = 25$ oraz $2^2 = 4$.'
  - eq: '\frac{25}{4}'
    op: 'Wyłączamy całości'
    why: 'W $25$ mieści się $6$ czwórek ($6 \cdot 4 = 24$) i zostaje reszta $1$.'
  - eq: '6\frac{1}{4}'
  - label: 'Podpunkt d)'
    eq: '\frac{4^2}{5} - \left(\frac{2}{5}\right)^2'
    op: 'Obliczamy obie potęgi, pilnując roli nawiasu'
    why: 'W pierwszym ułamku bez nawiasu potęgujemy tylko licznik ($4^2 = 16$), a w drugim z nawiasem i licznik, i mianownik ($\frac{2^2}{5^2} = \frac{4}{25}$).'
  - eq: '\frac{16}{5} - \frac{4}{25}'
    op: 'Rozszerzamy pierwszy ułamek do wspólnego mianownika $25$'
    why: 'Mnożymy licznik i mianownik ułamka $\frac{16}{5}$ przez $5$, aby móc odjąć liczniki.'
  - eq: '\frac{80}{25} - \frac{4}{25}'
    op: 'Odejmujemy liczniki ($80 - 4 = 76$)'
    why: 'Mianowniki są już takie same.'
  - eq: '\frac{76}{25}'
    op: 'Wyłączamy całości'
    why: 'W $76$ mieszczą się $3$ razy po $25$ ($3 \cdot 25 = 75$) i zostaje $\frac{1}{25}$.'
  - eq: '3\frac{1}{25}'
result: 'Wyniki: a) **$\frac{25}{36}$**, b) **$\frac{1}{27}$**, c) **$6\frac{1}{4}$**, d) **$3\frac{1}{25}$**.'
```

```reveal
title: Zadanie 3 – zakupy Stasia
prompt: 'Staś miał $180\text{ zł}$ oszczędności. Wydał $\frac{2}{9}$ tej kwoty na książkę i $\frac{1}{4}$ pierwotnej kwoty na grę planszową. Ile złotych mu zostało?'
hint: 'Oblicz osobno cenę książki i cenę gry, a potem odejmij ich sumę od $180\text{ zł}$ (albo policz, jaka część oszczędności mu została!).'
steps:
  - label: 'Krok 1 – Cena książki ($\frac{2}{9}$ ze $180\text{ zł}$)'
    eq: '\frac{2}{9} \cdot 180\text{ zł}'
    op: 'Skracamy $180$ i $9$ przez $9$ ($180 : 9 = 20$) i mnożymy przez $2$'
    why: 'Jedna dziewiąta oszczędności to $20\text{ zł}$, więc dwie dziewiąte to $2 \cdot 20\text{ zł}$.'
  - eq: '40\text{ zł}'
  - label: 'Krok 2 – Cena gry planszowej ($\frac{1}{4}$ ze $180\text{ zł}$)'
    eq: '\frac{1}{4} \cdot 180\text{ zł}'
    op: 'Dzielimy $180$ przez $4$'
    why: 'Gra kosztowała czwartą część pierwotnej kwoty.'
  - eq: '45\text{ zł}'
  - label: 'Krok 3 – Łączne wydatki Stasia'
    eq: '40\text{ zł} + 45\text{ zł} = 85\text{ zł}'
    op: 'Odejmujemy łączne wydatki od początkowych oszczędności'
    why: 'Różnica powie nam, ile pieniędzy zostało Stasiowi po zakupach.'
  - label: 'Krok 4 – Kwota, która została'
    eq: '180\text{ zł} - 85\text{ zł} = 95\text{ zł}'
result: 'Stasiowi zostało **$95\text{ zł}$**.'
```

## Podsumowanie

- **Ułamek danej liczby** obliczamy przez **mnożenie**: ułamek $\cdot$ liczba.
- Podnosząc ułamek w nawiasie do potęgi, potęgujemy i licznik, i mianownik: $\left(\frac{a}{b}\right)^n = \frac{a^n}{b^n}$.
- **Nawias ma kluczowe znaczenie**: $\left(\frac{2}{3}\right)^2 = \frac{4}{9}$, ale $\frac{2^2}{3} = \frac{4}{3}$.
- Kwadrat (i wyższe potęgi) ułamka właściwego jest **mniejszy** niż sam ułamek, np. $\left(\frac{1}{2}\right)^2 = \frac{1}{4} < \frac{1}{2}$, ponieważ mnożymy go przez liczbę mniejszą od $1$.
- Przed potęgowaniem **liczby mieszanej** zawsze zamieniamy ją na ułamek niewłaściwy.
