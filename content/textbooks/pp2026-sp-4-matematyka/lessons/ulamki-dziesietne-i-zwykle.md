---
title: 'Ułamek dziesiętny i zwykły – dwa zapisy jednej liczby'
requirements: ["kl4-6.1.22", "kl4-6.1.23"]
minutes: 45
status: szkic
goals:
  - zamienisz ułamek o mianowniku 10 lub 100 na ułamek dziesiętny i odwrotnie,
  - zamienisz proste ułamki o mianownikach 2, 4, 5, 20, 25 i 50 na ułamki dziesiętne,
  - rozpoznasz najważniejsze pary równoważne, takie jak 1/2 = 0,5 oraz 1/4 = 0,25.
keywords: [ułamek zwykły, ułamek dziesiętny, zamiana ułamków, rozszerzanie, skracanie]
---

## Dwa różne ubrania dla tej samej liczby

Lena i Filip nalewali sok jabłkowy do identycznych dzbanków o pojemności 1 litra. Na dzbanku Leny podziałka była zapisana w ułamkach zwykłych: $\frac{1}{2}\text{ l}$, a na dzbanku Filipa w ułamkach dziesiętnych: $0{,}5\text{ l}$. Oboje nalali sok dokładnie do połowy.

Czy któreś z nich ma więcej soku? Oczywiście, że nie! Liczby $\frac{1}{2}$ i $0{,}5$ to **ta sama liczba**, tylko ubrana w dwa różne stroje: raz z kreską ułamkową, a raz z przecinkiem.

Najpierw zobacz oba „stroje” liczby na tabliczce ze 100 kostek.

```scene
model: matematyka/setka-dziesietna
title: Dwa zapisy na jednej tabliczce
caption: Zamaluj kawałek tabliczki – pod spodem pojawi się ułamek zwykły i ten sam ułamek z przecinkiem. Tryb pieniędzy zamienia całość na 1 zł.
height: 460
controls:
  - { id: dziesiate, label: Paski (dziesiąte), type: slider, min: 0, max: 10, value: 3 }
  - { id: setne, label: Kostki (setne), type: slider, min: 0, max: 9, value: 0 }
  - { id: calosci, label: Całości, type: slider, min: 0, max: 4, value: 0 }
  - { id: pieniadze, label: Pieniądze (1 zł = 100 gr), type: toggle }
steps:
  - title: Trzy dziesiąte
    text: '3 paski to $\frac{3}{10}$ tabliczki. Mianownik $10$ ma jedno zero – po przecinku jest jedna cyfra: **0,3**.'
    state: { dziesiate: 3, setne: 0, calosci: 0, pieniadze: false, zero: false }
  - title: Czterdzieści siedem setnych
    text: '4 paski i 7 kostek to 47 kostek ze 100: $\frac{47}{100}$. Mianownik $100$ ma dwa zera – po przecinku dwie cyfry: **0,47**.'
    state: { dziesiate: 4, setne: 7, calosci: 0, pieniadze: false, zero: false }
  - title: Zero pomocnicze
    text: '6 kostek to $\frac{6}{100}$. Pasków nie ma, więc na miejscu dziesiątych stoi zero: **0,06**.'
    state: { dziesiate: 0, setne: 6, calosci: 0, pieniadze: false, zero: false }
  - title: Połowa
    text: 'Połowa tabliczki to 5 pasków z 10: $\frac{1}{2} = \frac{5}{10} = 0{,}5$. Pod tabliczką widać też $\frac{50}{100}$.'
    state: { dziesiate: 5, setne: 0, calosci: 0, pieniadze: false, zero: false }
  - title: Ćwierć złotówki
    text: 'Teraz tabliczka to **1 zł**, a kostka to 1 grosz. Ćwierć złotówki to 25 gr: $\frac{1}{4} = \frac{25}{100} = 0{,}25$ zł.'
    state: { dziesiate: 2, setne: 5, calosci: 0, pieniadze: true }
  - title: Trzy czwarte
    text: 'Trzy takie kupki po 25 gr to 75 gr: $\frac{3}{4} = \frac{75}{100} = 0{,}75$ zł.'
    state: { dziesiate: 7, setne: 5, calosci: 0, pieniadze: true }
  - title: Więcej niż całość
    text: '$\frac{17}{10}$ to 17 pasków: 10 pasków tworzy **1 całość**, a 7 zostaje. Zatem $\frac{17}{10} = 1\frac{7}{10} = 1{,}7$.'
    state: { dziesiate: 7, setne: 0, calosci: 1, pieniadze: false, zero: false }
parts:
  - id: calosc
    name: Tabliczka – całość
    text: 'Cała tabliczka to 1 (albo 1 zł w trybie pieniędzy). Pasek to $\frac{1}{10}$, kostka to $\frac{1}{100}$.'
  - id: zapis
    name: Zapis dziesiętny
    text: 'Ile zer w mianowniku ($10$ albo $100$), tyle cyfr po przecinku.'
  - id: ulamek
    name: Ułamek zwykły
    text: 'Pełne paski liczymy w dziesiątych, a gdy są też pojedyncze kostki – w setnych. Obok widać ułamek rozszerzony do setnych.'
```

```steps
title: Jak zamienić ułamek o mianowniku 10 lub 100 na dziesiętny?
steps:
  - icon: 🔟
    text: 'Spójrz na mianownik. Jeśli pod kreską jest **$10$** (jedno zero), po przecinku będzie **jedna cyfra**: $\frac{3}{10} = 0{,}3$, a $2\frac{7}{10} = 2{,}7$.'
  - icon: 💯
    text: 'Jeśli pod kreską jest **$100$** (dwa zera), po przecinku będą **dwie cyfry**: $\frac{47}{100} = 0{,}47$, a $5\frac{19}{100} = 5{,}19$.'
  - icon: ⚠️
    text: 'Uwaga na jednocyfrowy licznik przy mianowniku $100$! Ułamek $\frac{6}{100}$ musi mieć **dwie** cyfry po przecinku, więc wpisujemy zero pomocnicze: $\frac{6}{100} = 0{,}06$.'
  - icon: 🔁
    text: 'W drugą stronę działa to identycznie: policz cyfry po przecinku. Jedna cyfra daje mianownik $10$ ($0{,}9 = \frac{9}{10}$), dwie cyfry dają mianownik $100$ ($1{,}04 = 1\frac{4}{100}$).'
done: Rozumiem!
```

```callout
kind: zapamietaj
title: Zera w mianowniku = cyfry po przecinku
text: 'Tyle, ile **zer** ma mianownik ($10$ ma jedno zero, $100$ ma dwa zera), tyle dokładnie **cyfr po przecinku** ma ułamek dziesiętny! Przykłady: $\frac{8}{10} = 0{,}8$, $\frac{8}{100} = 0{,}08$, $3\frac{5}{100} = 3{,}05$.'
```

## A gdy w mianowniku nie ma 10 ani 100?

Co zrobić z ułamkiem $\frac{1}{2}$, $\frac{3}{5}$ albo $\frac{1}{4}$? Przecież pod kreską nie ma ani 10, ani 100! Na szczęście umiesz już **rozszerzać ułamki** – mnożymy licznik i mianownik przez tę samą liczbę tak, żeby w mianowniku pojawiło się $10$ albo $100$.

Zobacz krok po kroku, jak działa rozszerzanie do mianownika $10$ i do mianownika $100$:

```derivation
title: Przykład 1 – rozszerzanie do mianownika 10
intro: 'Zamieńmy ułamek $\frac{3}{5}$ na ułamek dziesiętny.'
idea: 'Rozszerz ułamek tak, żeby w mianowniku było $10$: $5 \cdot 2 = 10$, więc licznik i mianownik mnożymy przez $2$. Wartość ułamka się nie zmienia.'
steps:
  - eq: '\frac{3}{5} = \frac{3 \cdot 2}{5 \cdot 2} = \frac{6}{10}'
    op: 'Zapisujemy z przecinkiem'
    why: 'Mianownik $10$ to dziesiąte części – po przecinku stoi jedna cyfra.'
  - eq: '\frac{6}{10} = 0{,}6'
final: '\frac{3}{5} = 0{,}6'
```

```derivation
title: Przykład 2 – rozszerzanie do mianownika 100
intro: 'Zamieńmy ułamek $\frac{9}{25}$ na ułamek dziesiętny.'
idea: 'Z $25$ nie zrobisz $10$, ale zrobisz $100$: $25 \cdot 4 = 100$. Rozszerz więc ułamek przez $4$.'
steps:
  - eq: '\frac{9}{25} = \frac{9 \cdot 4}{25 \cdot 4} = \frac{36}{100}'
    op: 'Zapisujemy z przecinkiem'
    why: 'Mianownik $100$ to setne części – po przecinku stoją dwie cyfry.'
  - eq: '\frac{36}{100} = 0{,}36'
final: '\frac{9}{25} = 0{,}36'
```

Zobacz ten sam sposób na innych często spotykanych mianownikach:

| ułamek zwykły | rozszerzamy przez | mianownik $10$ lub $100$ | ułamek dziesiętny |
|---|---|---|---|
| $\frac{1}{2}$ | $5$ | $\frac{5}{10}$ | $0{,}5$ |
| $\frac{3}{5}$ | $2$ | $\frac{6}{10}$ | $0{,}6$ |
| $\frac{1}{4}$ | $25$ | $\frac{25}{100}$ | $0{,}25$ |
| $\frac{3}{4}$ | $25$ | $\frac{75}{100}$ | $0{,}75$ |
| $\frac{7}{20}$ | $5$ | $\frac{35}{100}$ | $0{,}35$ |
| $\frac{9}{25}$ | $4$ | $\frac{36}{100}$ | $0{,}36$ |
| $\frac{13}{50}$ | $2$ | $\frac{26}{100}$ | $0{,}26$ |

Dlaczego właśnie $4 \cdot 25 = 100$? Pomyśl o złotówce: 100 groszy można podzielić na 4 równe kupki po **25 groszy**! Dlatego ćwierć złotówki to $0{,}25\text{ zł}$, połowa złotówki to $0{,}50\text{ zł}$ (czyli $0{,}5\text{ zł}$), a trzy czwarte złotówki to $0{,}75\text{ zł}$.

## Złota tabelka przyjaciół

Tę piątkę ułamków spotkasz w matematyce i w życiu codziennym setki razy. Warto znać je od ręki:

| ułamek zwykły | rozszerzenie do 10 lub 100 | ułamek dziesiętny | skojarzenie z pieniędzmi |
|---|---|---|---|
| $\frac{1}{2}$ | $\frac{5}{10}$ | $0{,}5$ | pół złotówki = 50 gr |
| $\frac{1}{4}$ | $\frac{25}{100}$ | $0{,}25$ | ćwierć złotówki = 25 gr |
| $\frac{3}{4}$ | $\frac{75}{100}$ | $0{,}75$ | trzy ćwierci = 75 gr |
| $\frac{1}{5}$ | $\frac{2}{10}$ | $0{,}2$ | piąta część = 20 gr |
| $\frac{1}{10}$ | $\frac{1}{10}$ | $0{,}1$ | dziesiąta część = 10 gr |

```callout
kind: wskazowka
title: Skracanie w drugą stronę
text: |
  Gdy zamieniasz ułamek dziesiętny na zwykły, najpierw wpisz mianownik $10$ albo $100$, a potem **skróć**, jeśli się da!

  - Dla $0{,}4$ zapisujemy $\frac{4}{10}$, a po skróceniu przez $2$ dostajemy $\frac{2}{5}$.
  - Dla $0{,}75$ zapisujemy $\frac{75}{100}$, a po skróceniu przez $25$ dostajemy $\frac{3}{4}$.
```

## Zobacz to na pasku!

Przekonaj się na pasku podzielonym na 10 części, że ułamek $\frac{3}{5}$ to dokładnie tyle samo, co $\frac{6}{10}$, czyli $0{,}6$.

```fraction
title: Rozszerzanie na pasku – zamień trzy piąte na dziesiąte
task: 'Zamaluj na pasku z 10 części tyle, aby otrzymać dokładnie $\frac{3}{5}$ (czyli $0{,}6$).'
denominator: 10
lockDenominator: true
shape: bar
target:
  numerator: 3
  denominator: 5
```

```callout
kind: uwaga
title: Nie każdy ułamek zwykły ma krótki zapis dziesiętny
text: 'Spróbuj rozszerzyć $\frac{1}{3}$ tak, żeby w mianowniku dostać $10$ albo $100$. Ani $10$, ani $100$ nie dzieli się przez $3$ bez reszty! Takie ułamki poznasz bliżej w starszych klasach – na razie zamieniamy te, których mianownik da się rozszerzyć do $10$ lub $100$.'
```

## Twoja kolej

```match
title: Połącz ułamek zwykły z jego zapisem dziesiętnym
pairs:
  - { left: '$\frac{1}{2}$', right: '$0{,}5$' }
  - { left: '$\frac{1}{4}$', right: '$0{,}25$' }
  - { left: '$\frac{3}{4}$', right: '$0{,}75$' }
  - { left: '$\frac{2}{5}$', right: '$0{,}4$' }
  - { left: '$\frac{3}{100}$', right: '$0{,}03$' }
```

```reveal
title: Zadanie 1 – liczby mieszane
prompt: 'Zapisz w postaci ułamków dziesiętnych: $1\frac{1}{2}$, $3\frac{1}{4}$, $2\frac{4}{5}$, $7\frac{9}{100}$.'
hint: 'Całości zostają bez zmian przed przecinkiem – zamieniaj tylko część ułamkową.'
parts:
  - task: '1\frac{1}{2}'
    idea: 'Całość $1$ zostaje przed przecinkiem. Część ułamkową rozszerz przez $5$ do dziesiątych – po przecinku będzie jedna cyfra.'
    steps:
      - eq: '1\frac{1}{2} = 1\frac{5}{10} = 1{,}5'
    final: '1\frac{1}{2} = 1{,}5'
  - task: '3\frac{1}{4}'
    idea: 'Całość $3$ zostaje. $4 \cdot 25 = 100$, więc część ułamkową rozszerz przez $25$ do setnych – po przecinku będą dwie cyfry.'
    steps:
      - eq: '3\frac{1}{4} = 3\frac{25}{100} = 3{,}25'
    final: '3\frac{1}{4} = 3{,}25'
  - task: '2\frac{4}{5}'
    idea: 'Całość $2$ zostaje, a $\frac{4}{5}$ rozszerz przez $2$ do dziesiątych.'
    steps:
      - eq: '2\frac{4}{5} = 2\frac{8}{10} = 2{,}8'
    final: '2\frac{4}{5} = 2{,}8'
  - task: '7\frac{9}{100}'
    idea: 'Mianownik to już $100$ – nie trzeba rozszerzać. Setne to dwie cyfry po przecinku, więc na miejscu części dziesiątych wpisujemy zero.'
    final: '7\frac{9}{100} = 7{,}09'
```

```reveal
title: Zadanie 2 – ułamki niewłaściwe
prompt: 'Jak zapisać ułamek $\frac{17}{10}$ oraz $\frac{125}{100}$ w postaci dziesiętnej?'
hint: 'Wyłącz najpierw całości z ułamka niewłaściwego!'
parts:
  - task: '\frac{17}{10}'
    idea: 'Wyłącz całości: w $17$ dziesiątych mieści się $1$ całość ($10$ dziesiątych) i zostaje $7$ dziesiątych.'
    steps:
      - eq: '\frac{17}{10} = 1\frac{7}{10} = 1{,}7'
    final: '\frac{17}{10} = 1{,}7'
  - task: '\frac{125}{100}'
    idea: 'W $125$ setnych mieści się $1$ całość ($100$ setnych) i zostaje $25$ setnych – to dwie cyfry po przecinku.'
    steps:
      - eq: '\frac{125}{100} = 1\frac{25}{100} = 1{,}25'
    final: '\frac{125}{100} = 1{,}25'
```

```reveal
title: Zadanie 3 – w drugą stronę ze skracaniem
prompt: 'Zamień na ułamki zwykłe nieskracalne (lub liczby mieszane): $0{,}8$, $0{,}35$, $2{,}25$.'
hint: 'Zapisz z mianownikiem 10 lub 100, a potem podziel licznik i mianownik przez wspólny dzielnik.'
parts:
  - task: '0{,}8'
    idea: 'Jedna cyfra po przecinku to dziesiąte, więc mianownik to $10$. Liczby $8$ i $10$ są parzyste – skróć przez $2$.'
    steps:
      - eq: '0{,}8 = \frac{8}{10} = \frac{8 : 2}{10 : 2} = \frac{4}{5}'
    final: '0{,}8 = \frac{4}{5}'
  - task: '0{,}35'
    idea: 'Dwie cyfry po przecinku to setne, więc mianownik to $100$. Liczby $35$ i $100$ dzielą się przez $5$.'
    steps:
      - eq: '0{,}35 = \frac{35}{100} = \frac{35 : 5}{100 : 5} = \frac{7}{20}'
    final: '0{,}35 = \frac{7}{20}'
  - task: '2{,}25'
    idea: 'Całości $2$ zostają bez zmian, a ułamek $\frac{25}{100}$ skracamy przez $25$.'
    steps:
      - eq: '2{,}25 = 2\frac{25}{100} = 2\frac{25 : 25}{100 : 25} = 2\frac{1}{4}'
    final: '2{,}25 = 2\frac{1}{4}'
```

## Sprawdź się

```quiz
title: Pięć pytań – dwa zapisy jednej liczby
questions:
  - question: 'Który ułamek dziesiętny jest równy $\frac{3}{4}$?'
    options:
      - text: '$0{,}75$'
        correct: true
      - text: '$0{,}34$'
        feedback: 'Nie przepisujemy po prostu cyfr licznika i mianownika po przecinku! Rozszerz $\frac{3}{4}$ przez 25 do $\frac{75}{100}$.'
      - text: '$3{,}4$'
        feedback: '$3{,}4$ to więcej niż 3 całości, a $\frac{3}{4}$ jest mniejsze od 1.'
      - text: '$0{,}25$'
        feedback: '$0{,}25$ to jedna czwarta ($\frac{1}{4}$).'
    explanation: |
      Rozszerzamy licznik i mianownik przez $25$, aby otrzymać mianownik $100$:

      $$
      \frac{3}{4} = \frac{3 \cdot 25}{4 \cdot 25}
      $$

      $$
      \frac{75}{100} = 0{,}75
      $$
  - question: 'Jak zapisać $4\frac{7}{100}$ w postaci dziesiętnej?'
    options:
      - text: '$4{,}07$'
        correct: true
      - text: '$4{,}7$'
        feedback: '$4{,}7$ to $4\frac{7}{10}$, czyli siedem dziesiątych.'
      - text: '$4{,}70$'
        feedback: '$4{,}70$ to $4\frac{70}{100}$.'
      - text: '$40{,}7$'
  - question: 'Który ułamek zwykły jest równy $0{,}2$?'
    options:
      - text: '$\frac{1}{5}$'
        correct: true
      - text: '$\frac{1}{2}$'
        feedback: '$\frac{1}{2}$ to $0{,}5$, czyli połowa.'
      - text: '$\frac{2}{100}$'
        feedback: '$\frac{2}{100}$ to $0{,}02$.'
      - text: '$\frac{1}{20}$'
    explanation: |
      Jedna cyfra po przecinku oznacza mianownik $10$:

      $$
      0{,}2 = \frac{2}{10}
      $$

      Skracamy licznik i mianownik przez $2$:

      $$
      \frac{2 : 2}{10 : 2} = \frac{1}{5}
      $$
  - question: 'Ile wynosi $\frac{11}{25}$ w zapisie dziesiętnym?'
    options:
      - text: '$0{,}44$'
        correct: true
      - text: '$0{,}11$'
        feedback: 'W mianowniku jest 25, a nie 100 – najpierw rozszerz ułamek przez 4.'
      - text: '$0{,}22$'
        feedback: 'Pomnożono przez 2 (to daje mianownik 50), a trzeba pomnożyć przez 4.'
      - text: '$1{,}125$'
    explanation: |
      Ponieważ $25 \cdot 4 = 100$, rozszerzamy ułamek przez $4$:

      $$
      \frac{11}{25} = \frac{11 \cdot 4}{25 \cdot 4}
      $$

      $$
      \frac{44}{100} = 0{,}44
      $$
  - question: 'Zaznacz wszystkie zapisy równe liczbie $1{,}5$.'
    multiple: true
    options:
      - text: '$1\frac{1}{2}$'
        correct: true
      - text: '$\frac{15}{10}$'
        correct: true
      - text: '$1\frac{50}{100}$'
        correct: true
      - text: '$1\frac{1}{5}$'
        feedback: 'Po rozszerzeniu części ułamkowej przez $2$ dostajemy $1\frac{2}{10}$, czyli $1{,}2$.'
      - text: '$1\frac{5}{100}$'
        feedback: '$1\frac{5}{100} = 1{,}05$.'
```

## Podsumowanie

- Ułamek dziesiętny i ułamek zwykły to dwa różne zapisy tej samej liczby.
- Mianownik $10$ oznacza **jedną** cyfrę po przecinku ($\frac{4}{10} = 0{,}4$), a mianownik $100$ oznacza **dwie** cyfry po przecinku ($\frac{4}{100} = 0{,}04$).
- Aby zamienić ułamek zwykły o mianowniku $2, 4, 5, 20, 25$ lub $50$ na dziesiętny, rozszerzamy go do mianownika $10$ lub $100$.
- Najważniejsze pary warto znać na pamięć: $\frac{1}{2} = 0{,}5$, $\frac{1}{4} = 0{,}25$, $\frac{3}{4} = 0{,}75$, $\frac{1}{5} = 0{,}2$.
