---
title: 'Twierdzenie Talesa i twierdzenie odwrotne: proporcje odcinków między prostymi równoległymi'
requirements: ["IV.1"]
minutes: 45
status: szkic
goals:
  - zastosujesz twierdzenie Talesa do wyznaczania długości odcinków na ramionach kąta, w układzie klepsydry oraz w trapezach,
  - odróżnisz proporcje dla odcinków wyciętych na ramionach kąta od proporcji dla odcinków na prostych równoległych i unikniesz najczęstszego błędu maturalnego,
  - wyprowadzisz proporcję twierdzenia Talesa z podobieństwa trójkątów,
  - zastosujesz twierdzenie odwrotne do twierdzenia Talesa, aby udowodnić równoległość prostych bez mierzenia kątów.
keywords: [twierdzenie Talesa, twierdzenie odwrotne do twierdzenia Talesa, proporcje odcinków, proste równoległe, podobieństwo trójkątów, trapez, linia środkowa trójkąta]
---

## Jak zmierzyć wysokość piramidy, nie wspinając się na jej szczyt?

Około sześciuset lat przed naszą erą grecki uczony Tales z Miletu stanął przed problemem, którego nie dało się rozwiązać zwykłą liną mierniczą: jak wyznaczyć wysokość Wielkiej Piramidy w Gizie, skoro nie można spuścić pionu przez lite kamienne bloki aż do środka jej podstawy?

Tales wbił pionowo w piasek kij o znanej wysokości $2\text{ m}$ i zmierzył w tym samym momencie długość cienia kija oraz długość cienia piramidy (liczoną od środka jej kwadratowej podstawy). Załóżmy, że cień kija miał długość $3\text{ m}$, a cień piramidy miał długość $210\text{ m}$. Ponieważ Słońce znajduje się ogromnie daleko od Ziemi, padające promienie słoneczne można traktować jako **proste równoległe**. Dzięki tej równoległości stosunek wysokości piramidy $H$ do wysokości kija jest dokładnie równy stosunkowi długości ich cieni:

$$
\frac{H}{2} = \frac{210}{3}
$$

Po obliczeniu ilorazu po prawej stronie otrzymujemy $\frac{H}{2} = 70$, czyli $H = 140\text{ m}$ – bez wspinaczki i bez wbijania choćby jednego gwoździa w piramidę!

Znasz już z poziomu podstawowego **trójkąty podobne**, które pozwalają porównywać stosunki długości całych boków dwóch trójkątów. **Twierdzenie Talesa** idzie krok dalej: pokazuje, że proste równoległe zachowują proporcje również między **samymi kawałkami ramion kąta**, które nie są bokami żadnego trójkąta. Jeszcze potężniejsze w dowodach okazuje się **twierdzenie odwrotne do twierdzenia Talesa** – pozwala ono bez kątomierza udowodnić, że dwie proste są równoległe, wyłącznie na podstawie równości stosunków odpowiednich odcinków.

```recap
title: Zanim zaczniesz – przypomnij sobie podobieństwo i proporcje
prompt: Wybierz kartę, aby odświeżyć pojęcia z poziomu podstawowego, z których wyrasta twierdzenie Talesa.
tabs:
  - label: Trójkąty podobne i kąty przy prostych równoległych
    text: 'Dwa trójkąty mające równe odpowiednie kąty są podobne (cecha KKK), a stosunki długości ich odpowiadających sobie boków są równe. Gdy dwie proste równoległe przetniemy trzecią prostą (sieczną), kąty odpowiadające są równe oraz kąty naprzemianległe wewnętrzne są równe.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-iv-1
    linkLabel: Wróć do trójkątów podobnych
  - label: Rozwiązywanie równań proporcjonalnych
    text: 'Równanie postaci $\frac{a}{b} = \frac{c}{d}$ (dla $b \neq 0$ oraz $d \neq 0$) rozwiązujemy przez pomnożenie obu stron przez wspólny mianownik $bd$, otrzymując równość $ad = bc$. W zadaniach geometrycznych pamiętamy dodatkowo, że każda długość odcinka musi być dodatnia.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/rownania-wymierne-i-dziedzina
    linkLabel: Wróć do równań wymiernych
  - label: Twierdzenie proste a twierdzenie odwrotne
    text: 'Jeśli twierdzenie ma postać „jeżeli $p$, to $q$” ($p \implies q$), to twierdzenie odwrotne zamienia założenie z tezą: „jeżeli $q$, to $p$” ($q \implies p$). Twierdzenie odwrotne nie zawsze jest prawdziwe samo z siebie – wymaga osobnego sprawdzenia i precyzyjnych założeń.'
    link: /lekcja/pp2027-lo-4-matematyka-podstawowy/jak-pisac-uzasadnienia-i-dowody
    linkLabel: Wróć do uzasadnień i dowodów
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Twierdzenie Talesa wyprowadzimy wprost z podobieństwa dwóch trójkątów powstających przy przecięciu ramion kąta prostymi równoległymi. Następnie odwrócimy kierunek rozumowania i zobaczymy, kiedy sama równość proporcji wystarcza do udowodnienia równoległości, a kiedy zawodzi.'
```

## Twierdzenie Talesa: dwie bezpieczne proporcje i jedna słynna pułapka

Zanim zapiszemy wzory z literami, sprawdźmy konkretny przykład liczbowy. Rozważ kąt o wierzchołku $O$, którego ramiona przecięto dwiema prostymi równoległymi $k$ i $l$ ($k \parallel l$). Na pierwszym ramieniu leżą kolejno punkty $O$, $A$, $B$, a na drugim ramieniu punkty $O$, $A'$, $B'$ (punkty $A$ i $A'$ leżą na prostej $k$, a punkty $B$ i $B'$ na prostej $l$).

```text
  Uklad katowy (ramiona kata):             Uklad "klepsydry" (punkt O miedzy prostymi):

            O                                         B'-----------B     prosta l
           / \                                          \         /
          /   \                                           \     /
    k:   A-----A'   (k || l)                                 O
        /       \                                          /   \
       /         \                                       /       \
  l:  B-----------B'                                   A-----------A'    prosta k (k || l)
```

```scene
model: matematyka/tales-ramiona-kata
title: Proste równoległe tną ramiona kąta
caption: 'Przeciągnij punkt $A$ po ramieniu (albo użyj suwaka) – prosta $k$ jedzie równolegle do $l$. Niebieskie są kawałki ramion przy wierzchołku $O$, fioletowe – dolne kawałki. Wybierz pod rysunkiem, które stosunki porównać.'
height: 440
params: { tryb: kat, ob: 10, obp: 15, bbp: 20, oa: 4, pokaz: ramiona }
controls:
  - { id: oa, label: 'Długość OA', type: slider, min: 0.5, max: 9.5, step: 0.5, value: 4 }
  - id: pokaz
    label: Porównaj
    type: choice
    value: ramiona
    options: [{ value: ramiona, label: odcinki na ramionach }, { value: rownolegle, label: odcinki równoległe }, { value: trojkaty, label: trójkąty podobne }]
steps:
  - title: Dwie proste równoległe, cztery kawałki ramion
    text: 'Proste $k \parallel l$ wycinają na ramionach odcinki $4$ i $6$ (ramię $OB$) oraz $6$ i $9$ (ramię $OB''$). Na prostych równoległych leżą odcinki $8$ i $20$.'
    focus: ramiona
    state: { oa: 4, pokaz: ramiona }
  - title: Ten sam stosunek na obu ramionach
    text: '$OA : AB = 4 : 6 = \frac{2}{3}$ i $OA'' : A''B'' = 6 : 9 = \frac{2}{3}$. Liczone od wierzchołka do całego ramienia też wychodzi to samo: $\frac{2}{5}$.'
    focus: proporcje
    state: { oa: 4, pokaz: ramiona }
  - title: Przesuń prostą k
    text: 'Dla $OA = 7$ kawałki są inne ($7$ i $3$ oraz $10{,}5$ i $4{,}5$), ale oba stosunki znów są równe: $\frac{7}{3}$. Dopóki $k \parallel l$, ramiona dzielą się w tej samej proporcji.'
    state: { oa: 7, pokaz: ramiona }
  - title: Odcinki równoległe – tylko z całym ramieniem
    text: '$AA'' : BB'' = 8 : 20 = \frac{2}{5}$ – tyle samo co $OA : OB$, a NIE $OA : AB = \frac{2}{3}$. Odcinek $AB$ nie jest bokiem żadnego z trójkątów, w których leżą $AA''$ i $BB''$.'
    focus: proporcje
    state: { oa: 4, pokaz: rownolegle }
  - title: Skąd to wiadomo – trójkąty podobne
    text: 'Trójkąty $OAA''$ i $OBB''$ mają wspólny kąt przy $O$ i równe kąty odpowiadające przy prostych równoległych – są podobne w skali $OA : OB = \frac{2}{5}$. Każdy bok małego trójkąta to $\frac{2}{5}$ boku dużego.'
    focus: trojkaty
    state: { oa: 4, pokaz: trojkaty }
parts:
  - id: ramiona
    name: Ramiona kąta
    text: 'Kawałki od wierzchołka $O$ (niebieskie) i dolne kawałki (fioletowe) z długościami.'
  - id: rownolegle
    name: Proste k i l
    text: 'Proste równoległe i odcinki $AA''$, $BB''$ wycięte na nich przez ramiona.'
  - id: trojkaty
    name: Trójkąty OAA′ i OBB′
    text: 'Widoczne po wybraniu „trójkąty podobne”. Mały trójkąt to pomniejszony duży.'
  - id: proporcje
    name: Stosunki
    text: 'Stosunki liczone z długości na rysunku – równe świecą na zielono, pułapka na różowo.'
```

Przyjmijmy w układzie kątowym następujące długości odcinków:
- na pierwszym ramieniu: $\lvert OA \rvert = 4$ oraz $\lvert AB \rvert = 6$, skąd długość całego ramienia $\lvert OB \rvert$ wynosi $10$;
- na drugim ramieniu: $\lvert OA' \rvert = 6$ oraz $\lvert A'B' \rvert = 9$, skąd długość całego ramienia $\lvert OB' \rvert$ wynosi $15$;
- na prostych równoległych: $\lvert AA' \rvert = 8$ oraz $\lvert BB' \rvert = 20$.

Porównaj uważnie trzy różne pary stosunków długości:
1. **Odcinki na samych ramionach (górny do dolnego):** iloraz $\frac{\lvert OA \rvert}{\lvert AB \rvert}$ wynosi $\frac{4}{6}$, co po skróceniu daje $\frac{2}{3}$. Iloraz $\frac{\lvert OA' \rvert}{\lvert A'B' \rvert}$ wynosi $\frac{6}{9}$, co po skróceniu także daje $\frac{2}{3}$. Oba stosunki są równe!
2. **Odcinki liczone od wierzchołka $O$ (krótsze ramię do całego ramienia):** iloraz $\frac{\lvert OA \rvert}{\lvert OB \rvert}$ wynosi $\frac{4}{10}$, czyli $\frac{2}{5}$. Iloraz $\frac{\lvert OA' \rvert}{\lvert OB' \rvert}$ wynosi $\frac{6}{15}$, czyli także $\frac{2}{5}$. Oba stosunki są równe!
3. **Odcinki na prostych równoległych:** iloraz $\frac{\lvert AA' \rvert}{\lvert BB' \rvert}$ wynosi $\frac{8}{20}$, czyli po skróceniu $\frac{2}{5}$. Ten stosunek jest równy stosunkowi całych ramion $\frac{\lvert OA \rvert}{\lvert OB \rvert}$ ($\frac{2}{5}$), ale **NIE jest równy** stosunkowi $\frac{\lvert OA \rvert}{\lvert AB \rvert}$ ($\frac{2}{3}$)!

```callout
kind: definicja
title: Twierdzenie Talesa i wniosek dla odcinków równoległych
text: |
  Jeżeli ramiona kąta o wierzchołku $O$ przetniemy dwiema różnymi prostymi równoległymi $k$ i $l$ (w punktach $A, B$ na jednym ramieniu oraz $A', B'$ na drugim ramieniu, w tej samej kolejności od wierzchołka $O$, przy czym $A, A' \in k$ oraz $B, B' \in l$), to odcinki wycięte na jednym ramieniu są proporcjonalne do odpowiednich odcinków wyciętych na drugim ramieniu:

  $$
  \frac{\lvert OA \rvert}{\lvert AB \rvert} = \frac{\lvert OA' \rvert}{\lvert A'B' \rvert}, \qquad \frac{\lvert OA \rvert}{\lvert OB \rvert} = \frac{\lvert OA' \rvert}{\lvert OB' \rvert}, \qquad \frac{\lvert OA \rvert}{\lvert OA' \rvert} = \frac{\lvert AB \rvert}{\lvert A'B' \rvert}
  $$

  Ponadto z podobieństwa trójkątów $\triangle OAA' \sim \triangle OBB'$ wynika zależność dla samych odcinków leżących na prostych równoległych:

  $$
  \frac{\lvert AA' \rvert}{\lvert BB' \rvert} = \frac{\lvert OA \rvert}{\lvert OB \rvert} = \frac{\lvert OA' \rvert}{\lvert OB' \rvert}
  $$

  Analogiczne proporcje (od punktu przecięcia $O$) zachodzą także w **układzie klepsydry**, gdy proste $k \parallel l$ leżą po przeciwnych stronach punktu $O$:

  $$
  \frac{\lvert OA \rvert}{\lvert OB \rvert} = \frac{\lvert OA' \rvert}{\lvert OB' \rvert} = \frac{\lvert AA' \rvert}{\lvert BB' \rvert}
  $$
```

```callout
kind: uwaga
title: Najczęstszy błąd maturalny z twierdzenia Talesa
text: |
  Gdy w zadaniu występują odcinki **równoległe** $\lvert AA' \rvert$ i $\lvert BB' \rvert$, NIGDY nie porównuj ich stosunku z ilorazem $\frac{\lvert OA \rvert}{\lvert AB \rvert}$! Odcinek $\lvert AB \rvert$ nie jest bokiem żadnego z dwóch podobnych trójkątów $\triangle OAA'$ i $\triangle OBB'$. Odcinki równoległe zestawiamy wyłącznie z odcinkami wychodzącymi bezpośrednio z wierzchołka $O$: $\lvert OA \rvert$ oraz całym bokiem $\lvert OB \rvert = \lvert OA \rvert + \lvert AB \rvert$.
```

Skąd jednak mamy pewność, że równość $\frac{\lvert OA \rvert}{\lvert AB \rvert} = \frac{\lvert OA' \rvert}{\lvert A'B' \rvert}$ zachodzi zawsze, a nie tylko w naszym przykładzie liczbowym? Udowodnijmy tę własność bezpośrednio z podobieństwa trójkątów.

```derivation
title: 'Dowód: Wyprowadzenie proporcji dolnych odcinków z podobieństwa trójkątów'
intro: |
  Zakładamy, że proste $AA'$ i $BB'$ są równoległe oraz punkt $A$ leży między $O$ i $B$, a punkt $A'$ leży między $O$ i $B'$. Udowodnimy, że $\frac{\lvert OA \rvert}{\lvert AB \rvert} = \frac{\lvert OA' \rvert}{\lvert A'B' \rvert}$.
steps:
  - label: Krok 1 – Wykazanie podobieństwa trójkątów
    text: |
      Trójkąty $\triangle OAA'$ oraz $\triangle OBB'$ mają wspólny kąt przy wierzchołku $O$. Ponieważ $AA' \parallel BB'$, kąty odpowiadające $\angle OAA'$ i $\angle OBB'$ są równe (podobnie $\angle OA'A = \angle OB'B$). Na mocy cechy KKK zachodzi podobieństwo $\triangle OAA' \sim \triangle OBB'$.
    eq: '\frac{\lvert OB \rvert}{\lvert OA \rvert} = \frac{\lvert OB'' \rvert}{\lvert OA'' \rvert}'
    op: 'Rozpisujemy całe boki $\lvert OB \rvert$ oraz $\lvert OB'' \rvert$ jako sumy dwóch krótszych odcinków'
    why: |
      Punkt $A$ leży na odcinku $OB$, więc $\lvert OB \rvert = \lvert OA \rvert + \lvert AB \rvert$. Analogicznie $\lvert OB' \rvert = \lvert OA' \rvert + \lvert A'B' \rvert$.
  - label: Krok 2 – Podstawienie sum odcinków
    eq: '\frac{\lvert OA \rvert + \lvert AB \rvert}{\lvert OA \rvert} = \frac{\lvert OA'' \rvert + \lvert A''B'' \rvert}{\lvert OA'' \rvert}'
    op: Rozbijamy każdy ułamek na sumę dwóch ułamków o wspólnym mianowniku
    why: |
      Ponieważ długości $\lvert OA \rvert$ i $\lvert OA' \rvert$ są dodatnie, możemy zapisać $\frac{\lvert OA \rvert}{\lvert OA \rvert} = 1$ oraz $\frac{\lvert OA' \rvert}{\lvert OA' \rvert} = 1$.
  - eq: '1 + \frac{\lvert AB \rvert}{\lvert OA \rvert} = 1 + \frac{\lvert A''B'' \rvert}{\lvert OA'' \rvert}'
    op: 'Odejmujemy liczbę $1$ od obu stron równości'
    why: 'Po odjęciu jedynki zostają wyłącznie stosunki odcinków leżących na ramionach kąta.'
  - eq: '\frac{\lvert AB \rvert}{\lvert OA \rvert} = \frac{\lvert A''B'' \rvert}{\lvert OA'' \rvert}'
    op: Bierzemy odwrotności obu stron równości
    why: 'Wszystkie występujące długości odcinków są dodatnie, więc równość ułamków jest równoważna równości ich odwrotności.'
  - eq: '\frac{\lvert OA \rvert}{\lvert AB \rvert} = \frac{\lvert OA'' \rvert}{\lvert A''B'' \rvert}'
    note: |
      Równość zachodzi dla dowolnych długości odcinków spełniających założenie równoległości $AA' \parallel BB'$.
result: |
  Udowodniliśmy, że z podobieństwa trójkątów $\triangle OAA' \sim \triangle OBB'$ wynika równość $\frac{\lvert OA \rvert}{\lvert AB \rvert} = \frac{\lvert OA' \rvert}{\lvert A'B' \rvert}$.
```

## Obliczanie długości odcinków: kąt, układ klepsydry i trapez

Zastosujmy twierdzenie Talesa w dwóch typowych sytuacjach zadaniowych: w trójkącie z prostą równoległą do podstawy oraz przy przekątnych trapezu.

```derivation
title: 'Przykład 1: Wyznaczanie niewiadomej na ramionach kąta oraz długości podstawy'
intro: 'W trójkącie $\triangle OBC$ odcinek $AD$ jest równoległy do boku $BC$ (przy czym $A \in OB$ oraz $D \in OC$). Dane są długości: $\lvert OA \rvert = x$, $\lvert AB \rvert = 6$, $\lvert OD \rvert = x + 2$, $\lvert DC \rvert = 9$ oraz $\lvert AD \rvert = 8$. Wyznaczymy liczbę $x$ oraz długość boku $\lvert BC \rvert$.'
steps:
  - label: Krok 1 – Ułożenie proporcji na ramionach kąta O
    text: 'Ponieważ $AD \parallel BC$, stosujemy twierdzenie Talesa dla odcinków na ramionach $OB$ i $OC$ (z warunkiem geometrycznym $x > 0$).'
    eq: '\frac{\lvert OA \rvert}{\lvert AB \rvert} = \frac{\lvert OD \rvert}{\lvert DC \rvert}'
    op: Podstawiamy długości odcinków z treści zadania
    why: 'Wszystkie cztery odcinki leżą na ramionach kąta, więc wolno porównać odcinek górny do dolnego.'
  - eq: '\frac{x}{6} = \frac{x + 2}{9}'
    op: 'Mnożymy obie strony równania przez $18$ (najmniejszą wspólną wielokrotność mianowników $6$ i $9$)'
    why: 'Pozbywamy się mianowników w jednym kroku: $\frac{18}{6} = 3$ oraz $\frac{18}{9} = 2$.'
  - eq: 3x = 2(x + 2)
    op: 'Wymnażamy nawias po prawej stronie równania'
    why: 'Zastosowanie rozdzielności mnożenia względem dodawania usuwa nawias przed przeniesieniem niewiadomej.'
  - eq: 3x = 2x + 4
    op: 'Odejmujemy $2x$ od obu stron równania'
    why: 'Po odjęciu $2x$ otrzymujemy od razu wartość niewiadomej $x$.'
  - eq: x = 4
    note: 'Liczba $x = 4$ jest dodatnia. Sprawdzamy proporcję: iloraz $\frac{4}{6}$ skraca się do $\frac{2}{3}$, a iloraz $\frac{4 + 2}{9}$ wynosi $\frac{6}{9}$, czyli także $\frac{2}{3}$.'
    op: 'Obliczamy pełną długość boku $\lvert OB \rvert$, zanim wyznaczymy odcinek równoległy $\lvert BC \rvert$'
    why: 'Odcinki $AD$ i $BC$ leżą na prostych równoległych, więc musimy użyć stosunku całych boków od wierzchołka $O$: $\frac{\lvert OA \rvert}{\lvert OB \rvert}$.'
  - label: Krok 2 – Wyznaczenie długości równoległego boku BC
    text: 'Cały bok $OB$ ma długość równą sumie $4 + 6$, czyli $\lvert OB \rvert = 10$.'
    eq: '\frac{\lvert AD \rvert}{\lvert BC \rvert} = \frac{\lvert OA \rvert}{\lvert OB \rvert}'
    op: 'Podstawiamy $\lvert AD \rvert = 8$, $\lvert OA \rvert = 4$ oraz $\lvert OB \rvert = 10$'
    why: 'Otrzymujemy proporcję z jedną niewiadomą $\lvert BC \rvert$.'
  - eq: '\frac{8}{\lvert BC \rvert} = \frac{4}{10}'
    op: 'Skracamy ułamek $\frac{4}{10}$ do $\frac{2}{5}$ i mnożymy obie strony przez $5\lvert BC \rvert$'
    why: 'Ponieważ $\lvert BC \rvert > 0$, po pomnożeniu otrzymujemy proste równanie $40 = 2\lvert BC \rvert$.'
  - eq: '\lvert BC \rvert = 20'
    note: 'Sprawdzenie: iloraz $\frac{8}{20}$ skraca się do $\frac{2}{5}$, czyli tyle samo co $\frac{4}{10}$.'
result: 'Niewiadoma wynosi $x = 4$, natomiast długość boku $\lvert BC \rvert$ jest równa $20$.'
```

```scene
model: matematyka/tales-ramiona-kata
title: Układ klepsydry w trapezie
caption: 'Przekątne trapezu przecinają się w punkcie $S$ między podstawami. Suwakiem zmienisz krótszą podstawę $CD$ – długość przekątnej $AC = 16$ zostaje ta sama.'
height: 440
params: { tryb: klepsydra, ab: 15, cd: 9, ac: 16, h: 8, katy: false, wynik: true }
controls:
  - { id: cd, label: 'Podstawa CD', type: slider, min: 3, max: 14, step: 1, value: 9 }
steps:
  - title: Gdzie S dzieli przekątną?
    text: 'Podstawy $AB = 15$ i $CD = 9$ są równoległe, przekątna $AC$ ma długość $16$. Na jakie kawałki dzieli ją punkt $S$?'
    focus: przekatne
    state: { cd: 9, katy: false, wynik: false }
  - title: Dwa trójkąty jak w klepsydrze
    text: 'Przy $S$ są kąty wierzchołkowe (równe), a przy $C$ i $A$ – kąty naprzemianległe przy prostych równoległych (też równe). Trójkąty $CSD$ i $ASB$ są więc podobne.'
    focus: trojkaty
    state: { cd: 9, katy: true, wynik: false }
  - title: Stosunek podstaw dzieli przekątną
    text: 'Z podobieństwa $CS : AS = CD : AB = 9 : 15 = \frac{3}{5}$. Przekątną $16$ dzielimy na $3 + 5 = 8$ części po $2$: $CS = 6$, $AS = 10$.'
    focus: proporcje
    state: { cd: 9, katy: true, wynik: true }
  - title: Twoja kolej
    text: 'Zmień suwakiem podstawę $CD$. Im krótsza górna podstawa, tym bliżej niej leży punkt $S$ – stosunek $CS : AS$ zawsze równa się $CD : AB$.'
    state: { cd: 5, katy: false, wynik: true }
parts:
  - id: podstawy
    name: Podstawy AB ∥ CD
    text: 'Dwie proste równoległe – po przeciwnych stronach punktu $S$.'
  - id: przekatne
    name: Przekątne
    text: 'Przekątna $AC$ z kawałkami $AS$ i $CS$; przerywana – druga przekątna $BD$.'
  - id: trojkaty
    name: Trójkąty CSD i ASB
    text: 'Trójkąty podobne – ich odpowiednie boki są w stosunku $CD : AB$.'
  - id: proporcje
    name: Stosunki
    text: 'Proporcja z podobieństwa i długości kawałków przekątnej.'
```

```derivation
title: 'Przykład 2: Przekątne trapezu – układ klepsydry'
intro: 'W trapezie $ABCD$ podstawy $AB$ i $CD$ są równoległe i mają długości $\lvert AB \rvert = 15\text{ cm}$ oraz $\lvert CD \rvert = 9\text{ cm}$. Przekątne $AC$ i $BD$ przecinają się w punkcie $S$, a cała przekątna $AC$ ma długość $16\text{ cm}$. Obliczymy długości odcinków $\lvert CS \rvert$ i $\lvert AS \rvert$.'
steps:
  - label: Krok 1 – Rozpoznanie układu klepsydry
    text: 'Proste $AC$ i $BD$ przecinają się w punkcie $S$ leżącym między równoległymi podstawami $AB \parallel CD$. Kąty przy $S$ są wierzchołkowe, a kąty $\angle SDC$ i $\angle SBA$ są naprzemianległe wewnętrzne, więc trójkąty $\triangle CSD$ i $\triangle ASB$ są podobne.'
    eq: '\frac{\lvert CS \rvert}{\lvert AS \rvert} = \frac{\lvert CD \rvert}{\lvert AB \rvert}'
    op: 'Wprowadzamy niewiadomą $x = \lvert CS \rvert$ ($0 < x < 16$) i wyrażamy $\lvert AS \rvert$ przez $x$'
    why: 'Ponieważ punkt $S$ leży na przekątnej $AC$ o długości $16\text{ cm}$, pozostała część przekątnej ma długość $\lvert AS \rvert = 16 - x$.'
  - label: Krok 2 – Rozwiązanie proporcji
    eq: '\frac{x}{16 - x} = \frac{9}{15}'
    op: 'Skracamy ułamek $\frac{9}{15}$ przez $3$'
    why: 'Mniejsze liczby w ułamku $\frac{3}{5}$ ułatwiają dalsze mnożenie.'
  - eq: '\frac{x}{16 - x} = \frac{3}{5}'
    op: 'Mnożymy obie strony przez $5(16 - x)$'
    why: 'Dla $0 < x < 16$ wyrażenie $16 - x$ jest dodatnie, więc mnożenie daje równoważne równanie liniowe.'
  - eq: 5x = 3(16 - x)
    op: 'Wymnażamy nawias po prawej stronie równania'
    why: 'Rozpisujemy iloczyn $3(16 - x)$ na różnicę $48 - 3x$.'
  - eq: 5x = 48 - 3x
    op: 'Dodajemy $3x$ do obu stron równania'
    why: 'Przenosimy niewiadomą na lewą stronę równania, aby uzyskać współczynnik $8$ przy $x$.'
  - eq: 8x = 48
    op: 'Dzielimy obie strony przez $8$ i obliczamy $\lvert AS \rvert = 16 - x$'
    why: 'Wyznaczamy długości obu części przekątnej $AC$.'
  - eq: 'x = 6 \qquad \text{oraz} \qquad \lvert AS \rvert = 16 - 6 = 10'
    note: 'Sprawdzenie: suma $6 + 10$ daje $16\text{ cm}$, a stosunek $\frac{6}{10}$ skraca się do $\frac{3}{5}$, dokładnie tyle co $\frac{9}{15}$.'
result: 'Punkt przecięcia przekątnych dzieli przekątną $AC$ na odcinki $\lvert CS \rvert = 6\text{ cm}$ oraz $\lvert AS \rvert = 10\text{ cm}$.'
```

## Twierdzenie odwrotne do twierdzenia Talesa – jak udowodnić równoległość bez kątomierza?

W dotychczasowych przykładach **wiedzieliśmy z treści zadania**, że dwie proste są równoległe, i na tej podstawie obliczaliśmy nieznane długości odcinków. W dowodach geometrycznych bardzo często pytanie jest dokładnie odwrotne: **znamy długości odcinków i chcemy udowodnić, że dwie proste są równoległe**. Do tego celu służy twierdzenie odwrotne do twierdzenia Talesa.

```callout
kind: definicja
title: Twierdzenie odwrotne do twierdzenia Talesa
text: |
  Jeżeli na jednym ramieniu kąta o wierzchołku $O$ leżą punkty $A$ i $B$ (przy czym $A$ leży między $O$ i $B$), na drugim ramieniu tego kąta leżą punkty $A'$ i $B'$ (przy czym $A'$ leży między $O$ i $B'$) oraz zachodzi równość stosunków na ramionach kąta:

  $$
  \frac{\lvert OA \rvert}{\lvert AB \rvert} = \frac{\lvert OA' \rvert}{\lvert A'B' \rvert} \qquad \text{lub równoważnie} \qquad \frac{\lvert OA \rvert}{\lvert OB \rvert} = \frac{\lvert OA' \rvert}{\lvert OB' \rvert}
  $$

  to proste $AA'$ i $BB'$ są **równoległe** ($AA' \parallel BB'$).
```

Zwróć szczególną uwagę na to, **które odcinki** występują w założeniu twierdzenia odwrotnego: są to wyłącznie odcinki leżące na **ramionach kąta**! Dlaczego w twierdzeniu odwrotnym **nie wolno** korzystać z proporcji odcinków poprzecznych $\frac{\lvert AA' \rvert}{\lvert BB' \rvert}$?

```scene
model: matematyka/tales-ramiona-kata
title: Twierdzenie odwrotne i jego pułapka
caption: 'Trójkąt $OBB''$ ma boki $OB = 12$, $OB'' = 10$, $BB'' = 8$, a $A$ jest środkiem $OB$. Przeciągaj punkt $A''$ po ramieniu $OB''$: prosta $AA''$ świeci na zielono tylko wtedy, gdy jest równoległa do $BB''$.'
height: 440
params: { tryb: odwrotne, ob: 12, obp: 10, bbp: 8, oa: 6, oap: 5, kontr: false }
controls:
  - { id: oap, label: 'Długość OA′', type: slider, min: 0.5, max: 9.5, step: 0.5, value: 5 }
  - { id: kontr, label: 'Cyrkiel z A (promień 4)', type: toggle, value: false }
steps:
  - title: Równe stosunki na ramionach
    text: '$OA : OB = 6 : 12 = \frac{1}{2}$ i $OA'' : OB'' = 5 : 10 = \frac{1}{2}$. Stosunki na obu ramionach są równe – z twierdzenia odwrotnego $AA'' \parallel BB''$.'
    focus: proporcje
    state: { oap: 5, kontr: false }
  - title: Inny punkt A′
    text: 'Dla $OA'' = 4$ stosunek na drugim ramieniu to $\frac{2}{5}$, a nie $\frac{1}{2}$ – prosta $AA''$ odchyla się od kierunku $BB''$.'
    focus: prosta-aa
    state: { oap: 4, kontr: false }
  - title: Pułapka – odcinek poprzeczny
    text: 'Cyrkiel z $A$ o promieniu $4$ tnie ramię $OB''$ w dwóch punktach. Dla $OA'' = 4$ odcinek $AA''$ też ma długość $4$, więc $AA'' : BB'' = \frac{1}{2} = OA : OB$ – a mimo to proste nie są równoległe.'
    focus: cyrkiel
    state: { oap: 4, kontr: true }
  - title: Tylko drugi punkt daje równoległość
    text: 'Dla $OA'' = 5$ odcinek $AA''$ także ma długość $4$, ale teraz zgadzają się też stosunki na ramionach. Wniosek: twierdzenie odwrotne wymaga porównania odcinków na **obu ramionach**.'
    focus: proporcje
    state: { oap: 5, kontr: true }
parts:
  - id: ramiona
    name: Ramiona kąta i odcinek BB′
    text: 'Kawałki od wierzchołka $O$ (niebieskie) i dolne kawałki (fioletowe).'
  - id: prosta-aa
    name: Prosta AA′
    text: 'Zielona, gdy jest równoległa do $BB''$; różowa, gdy nie jest.'
  - id: cyrkiel
    name: Okrąg o środku A
    text: 'Promień $4 = \frac{1}{2} \cdot BB''$. Oba punkty przecięcia z ramieniem dają ten sam stosunek $AA'' : BB''$.'
  - id: proporcje
    name: Stosunki i wniosek
    text: 'Porównanie stosunków na ramionach i odpowiedź, czy $AA'' \parallel BB''$.'
```

Sprawdźmy to na konkretnym kontrprzykładzie. Ustal trójkąt $\triangle OBB'$ o bokach $\lvert OB \rvert = 12$, $\lvert OB' \rvert = 10$ oraz podstawie $\lvert BB' \rvert = 8$ (spełniają one nierówność trójkąta, bo $8 + 10 > 12$). Z twierdzenia cosinusów dla kąta $\angle BOB'$ mamy $\cos\angle BOB' = \frac{12^2 + 10^2 - 8^2}{2 \cdot 12 \cdot 10} = \frac{180}{240} = \frac{3}{4}$. Na boku $OB$ wybierz środek $A$, czyli $\lvert OA \rvert = 6$, skąd iloraz $\frac{\lvert OA \rvert}{\lvert OB \rvert}$ wynosi $\frac{6}{12} = \frac{1}{2}$. Wyobraź sobie teraz, że wbijasz igłę cyrkla w punkt $A$ i zakreślasz okrąg o promieniu $4$ (tak aby stosunek $\frac{\lvert AA' \rvert}{\lvert BB' \rvert}$ wynosił $\frac{4}{8}$, czyli również $\frac{1}{2}$). Taki okrąg przecina ramię $OB'$ w **dwóch różnych punktach** leżących między $O$ i $B'$: w punkcie $A'_1$ ($\lvert OA'_1 \rvert = 5$, bo $6^2 + 5^2 - 2 \cdot 6 \cdot 5 \cdot \frac{3}{4} = 16 = 4^2$) oraz w punkcie $A'_2$ ($\lvert OA'_2 \rvert = 4$, bo $6^2 + 4^2 - 2 \cdot 6 \cdot 4 \cdot \frac{3}{4} = 16 = 4^2$). Tylko pierwszy z tych punktów ($A'_1$) tworzy prostą $AA'_1$ równoległą do $BB'$; dla drugiego punktu ($A'_2$) iloraz $\frac{\lvert OA'_2 \rvert}{\lvert OB' \rvert}$ wynosi $\frac{4}{10} = \frac{2}{5} \neq \frac{1}{2}$, więc prosta $AA'_2$ **nie jest równoległa** do $BB'$, mimo że oba stosunki $\frac{\lvert OA \rvert}{\lvert OB \rvert}$ i $\frac{\lvert AA'_2 \rvert}{\lvert BB' \rvert}$ są równe $\frac{1}{2}$!

```callout
kind: uwaga
title: Pułapka w twierdzeniu odwrotnym do twierdzenia Talesa
text: |
  Sama równość $\frac{\lvert OA \rvert}{\lvert OB \rvert} = \frac{\lvert AA' \rvert}{\lvert BB' \rvert}$ **NIE gwarantuje**, że prosta $AA'$ jest równoległa do prostej $BB'$! Aby zastosować twierdzenie odwrotne do twierdzenia Talesa, musisz zawsze porównać proporcję odcinków leżących na **obu ramionach kąta** (w tej samej kolejności od wierzchołka $O$).
```

Zobaczmy, jak elegancko twierdzenie odwrotne pozwala udowodnić słynną własność odcinka łączącego środki dwóch boków trójkąta (tzw. linii środkowej trójkąta).

```scene
model: matematyka/tales-ramiona-kata
title: Odcinek łączący środki dwóch boków
caption: 'Przeciągaj wierzchołki $P$, $Q$, $R$. Kreski na bokach oznaczają równe połówki. Długości liczone z rysunku (zaokrąglone do części dziesiątych).'
height: 440
markers: false
params: { tryb: srodki, figura: trojkat }
controls:
  - id: figura
    label: Figura
    type: choice
    value: trojkat
    options: [{ value: trojkat, label: trójkąt }, { value: czworokat, label: czworokąt }]
steps:
  - title: Środki dwóch boków
    text: '$M$ jest środkiem $PQ$, $N$ – środkiem $PR$. Na obu ramionach kąta $P$ stosunek wynosi $\frac{1}{2}$, więc z twierdzenia odwrotnego $MN \parallel QR$.'
    focus: odcinek-srodkow
    state: { figura: trojkat }
  - title: Połowa trzeciego boku
    text: 'Skoro $MN \parallel QR$, trójkąt $PMN$ jest pomniejszonym trójkątem $PQR$ w skali $\frac{1}{2}$ – stąd $|MN| = \frac{1}{2}|QR|$.'
    focus: proporcje
    state: { figura: trojkat }
  - title: Twoja kolej
    text: 'Przeciągaj wierzchołki – trójkąt ostrokątny, rozwartokątny, bardzo wąski. Równoległość i stosunek $\frac{1}{2}$ zostają. Potem przełącz na czworokąt: co tworzą środki jego czterech boków?'
    state: { figura: trojkat }
parts:
  - id: figura
    name: Trójkąt PQR
    text: 'Dowolny trójkąt – wierzchołki można przeciągać.'
  - id: srodki
    name: Środki M i N
    text: 'Środki boków $PQ$ i $PR$.'
  - id: odcinek-srodkow
    name: Odcinek MN
    text: 'Równoległy do $QR$ i dwa razy od niego krótszy.'
  - id: proporcje
    name: Pomiary
    text: 'Długości $|MN|$ i $|QR|$ oraz ich stosunek.'
```

```derivation
title: 'Przykład 3 (dowód): Odcinek łączący środki dwóch boków trójkąta'
intro: 'W dowolnym trójkącie $\triangle PQR$ punkt $M$ jest środkiem boku $PQ$, a punkt $N$ jest środkiem boku $PR$. Udowodnimy, że odcinek $MN$ jest równoległy do boku $QR$ oraz że $\lvert MN \rvert = \frac{1}{2}\lvert QR \rvert$.'
steps:
  - label: Krok 1 – Zapisanie proporcji na pierwszym ramieniu kąta QPR
    text: 'Punkt $M$ jest środkiem boku $PQ$, więc dzieli bok $PQ$ na dwie równe części i leży między wierzchołkami $P$ i $Q$.'
    eq: '\frac{\lvert PM \rvert}{\lvert PQ \rvert} = \frac{1}{2}'
    op: 'Zapisujemy analogiczny stosunek na drugim ramieniu $PR$ kąta $\angle QPR$'
    why: 'Chcemy porównać stosunki odcinków na obu ramionach tego samego kąta o wierzchołku $P$.'
  - label: Krok 2 – Zapisanie proporcji na drugim ramieniu kąta QPR
    text: 'Punkt $N$ jest środkiem boku $PR$, więc leży między $P$ i $R$ oraz $\lvert PN \rvert = \frac{1}{2}\lvert PR \rvert$.'
    eq: '\frac{\lvert PN \rvert}{\lvert PR \rvert} = \frac{1}{2}'
    op: Zestawiamy oba stosunki i stosujemy twierdzenie odwrotne do twierdzenia Talesa
    why: 'Oba stosunki na ramionach kąta o wierzchołku $P$ są równe $\frac{1}{2}$, a punkty $M$ i $N$ leżą odpowiednio wewnątrz boków $PQ$ i $PR$.'
  - label: Krok 3 – Wniosek o równoległości
    eq: '\frac{\lvert PM \rvert}{\lvert PQ \rvert} = \frac{\lvert PN \rvert}{\lvert PR \rvert} \implies MN \parallel QR'
    op: 'Korzystamy z udowodnionej równoległości $MN \parallel QR$, aby wyznaczyć długość $\lvert MN \rvert$'
    why: 'Dopiero teraz, gdy wiemy już, że $MN \parallel QR$, wolno nam zastosować podobieństwo trójkątów $\triangle PMN \sim \triangle PQR$ do odcinków równoległych.'
  - label: Krok 4 – Wyznaczenie długości odcinka MN
    eq: '\frac{\lvert MN \rvert}{\lvert QR \rvert} = \frac{\lvert PM \rvert}{\lvert PQ \rvert} = \frac{1}{2}'
    op: 'Mnożymy obie strony równości przez $\lvert QR \rvert$'
    why: 'Wyrażamy długość odcinka $MN$ wprost przez długość trzeciego boku trójkąta.'
  - eq: '\lvert MN \rvert = \frac{1}{2}\lvert QR \rvert'
    note: 'Zauważ kolejność wnioskowania: najpierw twierdzenie odwrotne dało równoległość, a dopiero potem podobieństwo dało długość odcinka równoległego.'
result: 'W każdym trójkącie odcinek łączący środki dwóch boków jest równoległy do trzeciego boku i równy połowie jego długości.'
```

```match
title: 'Oceń poprawność każdego wniosku (przy wierzchołku O, punkty A między O i B, A'' między O i B'')'
pairs:
  - left: 'Wiemy, że $AA'' \parallel BB''$, więc $\frac{\lvert OA \rvert}{\lvert AB \rvert} = \frac{\lvert OA'' \rvert}{\lvert A''B'' \rvert}$.'
    right: 'Poprawny wniosek – twierdzenie Talesa dla odcinków na ramionach'
  - left: 'Wiemy, że $AA'' \parallel BB''$, więc $\frac{\lvert OA \rvert}{\lvert OB \rvert} = \frac{\lvert AA'' \rvert}{\lvert BB'' \rvert}$.'
    right: 'Poprawny wniosek – podobieństwo trójkątów dla odcinków równoległych'
  - left: 'Wiemy, że $AA'' \parallel BB''$, więc $\frac{\lvert OA \rvert}{\lvert AB \rvert} = \frac{\lvert AA'' \rvert}{\lvert BB'' \rvert}$.'
    right: 'Błąd – odcinków równoległych nie wolno zestawiać z dolnym kawałkiem $\lvert AB \rvert$'
  - left: 'Wiemy, że $\frac{\lvert OA \rvert}{\lvert OB \rvert} = \frac{\lvert AA'' \rvert}{\lvert BB'' \rvert}$, więc $AA'' \parallel BB''$.'
    right: 'Błąd – twierdzenie odwrotne wymaga równości stosunków na obu ramionach kąta'
```

## Zadania do samodzielnego rozwiązania

```reveal
title: 'Zadanie 1: Wyznaczanie odcinków na ramieniu i na prostej równoległej'
prompt: |
  Ramiona kąta o wierzchołku $O$ przecięto dwiema prostymi równoległymi $k$ i $l$ w punktach $A, B$ (na pierwszym ramieniu, przy czym $A$ leży między $O$ i $B$) oraz $A', B'$ (na drugim ramieniu, przy czym $A, A' \in k$, $B, B' \in l$, a $A'$ leży między $O$ i $B'$). Wiadomo, że $\lvert OA \rvert = 6\text{ cm}$, $\lvert AB \rvert = 9\text{ cm}$, $\lvert OB' \rvert = 20\text{ cm}$ oraz $\lvert BB' \rvert = 25\text{ cm}$. Oblicz długości odcinków $\lvert OA' \rvert$, $\lvert A'B' \rvert$ oraz $\lvert AA' \rvert$.
hint: |
  Oblicz najpierw całą długość odcinka $\lvert OB \rvert = \lvert OA \rvert + \lvert AB \rvert$. Dzięki stosunkowi $\frac{\lvert OA \rvert}{\lvert OB \rvert}$ wyznaczysz zarówno $\lvert OA' \rvert$, jak i odcinek równoległy $\lvert AA' \rvert$.
steps:
  - label: Krok 1 – Obliczenie długości pełnego ramienia OB i skali
    text: 'Ponieważ punkt $A$ leży między $O$ i $B$, długość całego odcinka $OB$ jest sumą długości $\lvert OA \rvert$ i $\lvert AB \rvert$.'
    eq: '\lvert OB \rvert = 6 + 9 = 15\text{ cm}'
    op: 'Obliczamy stosunek odcinka $\lvert OA \rvert$ do całego odcinka $\lvert OB \rvert$'
    why: |
      Znamy długość całego drugiego ramienia $\lvert OB' \rvert = 20\text{ cm}$, więc stosunek od wierzchołka $O$ pozwoli od razu wyznaczyć $\lvert OA' \rvert$.
  - eq: '\frac{\lvert OA \rvert}{\lvert OB \rvert} = \frac{6}{15} = \frac{2}{5}'
    op: |
      Zapisujemy proporcję z twierdzenia Talesa dla odcinka $\lvert OA' \rvert$
    why: |
      Proste $AA'$ i $BB'$ są równoległe, więc stosunek $\frac{\lvert OA' \rvert}{\lvert OB' \rvert}$ jest równy $\frac{\lvert OA \rvert}{\lvert OB \rvert}$.
  - label: Krok 2 – Wyznaczenie odcinków na drugim ramieniu
    eq: '\frac{\lvert OA'' \rvert}{20} = \frac{2}{5}'
    op: 'Mnożymy obie strony równości przez $20$'
    why: |
      Wyznaczamy długość $\lvert OA' \rvert$, a następnie odejmujemy ją od $\lvert OB' \rvert$, aby otrzymać $\lvert A'B' \rvert$.
  - eq: '\lvert OA'' \rvert = 8\text{ cm} \qquad \text{oraz} \qquad \lvert A''B'' \rvert = 20 - 8 = 12\text{ cm}'
    note: |
      Szybka kontrola na dolnych odcinkach: iloraz $\frac{6}{9}$ oraz iloraz $\frac{8}{12}$ skracają się do $\frac{2}{3}$.
    op: |
      Zapisujemy proporcję dla odcinków równoległych $\lvert AA' \rvert$ i $\lvert BB' \rvert$
    why: 'Odcinki równoległe porównujemy ze stosunkiem pełnych boków od wierzchołka $O$, czyli $\frac{\lvert OA \rvert}{\lvert OB \rvert} = \frac{2}{5}$.'
  - label: 'Krok 3 – Wyznaczenie długości odcinka równoległego AA'''
    eq: '\frac{\lvert AA'' \rvert}{25} = \frac{2}{5}'
    op: 'Mnożymy obie strony równości przez $25$'
    why: |
      Wyznaczamy szukany odcinek $\lvert AA' \rvert$.
  - eq: '\lvert AA'' \rvert = 10\text{ cm}'
    note: 'Sprawdzenie: $\frac{10}{25} = \frac{2}{5}$.'
result: |
  Szukane długości wynoszą: $\lvert OA' \rvert = 8\text{ cm}$, $\lvert A'B' \rvert = 12\text{ cm}$ oraz $\lvert AA' \rvert = 10\text{ cm}$.
```

```reveal
title: 'Zadanie 2: Przedłużenia ramion trapezu'
prompt: 'W trapezie $ABCD$ o podstawach $\lvert AB \rvert = 18\text{ cm}$ i $\lvert CD \rvert = 12\text{ cm}$ ramię $AD$ ma długość $5\text{ cm}$. Przedłużenia ramion $AD$ i $BC$ przecinają się w punkcie $P$. Oblicz długość odcinka $PD$.'
hint: 'Narysuj trójkąt $\triangle PAB$, w którym podstawa $CD$ jest równoległa do podstawy $AB$. Oznacz $\lvert PD \rvert = x$, wtedy cały bok $\lvert PA \rvert = x + 5$. Pamiętaj, że $CD$ i $AB$ są odcinkami równoległymi!'
steps:
  - label: Krok 1 – Ustawienie proporcji w trójkącie PAB
    text: 'Punkt $P$ jest wierzchołkiem kąta, którego ramiona zawierają boki $DA$ i $CB$. Ponieważ podstawy trapezu spełniają warunek $DC \parallel AB$, trójkąt $\triangle PDC$ jest podobny do trójkąta $\triangle PAB$. Oznaczamy $\lvert PD \rvert = x$ ($x > 0$), skąd $\lvert PA \rvert = x + 5$.'
    eq: '\frac{\lvert PD \rvert}{\lvert PA \rvert} = \frac{\lvert DC \rvert}{\lvert AB \rvert}'
    op: 'Podstawiamy dane długości oraz wyrażenie $x + 5$ za cały bok $\lvert PA \rvert$'
    why: 'Odcinki $DC$ i $AB$ leżą na prostych równoległych, więc w mianowniku po lewej stronie musi stać całe ramię $\lvert PA \rvert$, a nie samo ramię trapezu $\lvert AD \rvert$.'
  - label: Krok 2 – Rozwiązanie równania
    eq: '\frac{x}{x + 5} = \frac{12}{18}'
    op: 'Skracamy ułamek $\frac{12}{18}$ przez $6$'
    why: 'Ułamek $\frac{2}{3}$ daje mniejsze liczby w dalszym rachunku.'
  - eq: '\frac{x}{x + 5} = \frac{2}{3}'
    op: 'Mnożymy obie strony równości przez $3(x + 5)$'
    why: 'Ponieważ $x > 0$, mianownik $x + 5$ jest dodatni i nie ma ryzyka mnożenia przez zero.'
  - eq: 3x = 2(x + 5)
    op: 'Wymnażamy nawias po prawej stronie równania'
    why: 'Rozpisujemy iloczyn $2(x + 5)$ na sumę $2x + 10$.'
  - eq: 3x = 2x + 10
    op: 'Odejmujemy $2x$ od obu stron równania'
    why: 'Po odjęciu $2x$ bezpośrednio wyznaczamy szukaną długość $x$.'
  - eq: x = 10
    note: 'Sprawdzenie: dla $\lvert PD \rvert = 10\text{ cm}$ cały bok $\lvert PA \rvert = 15\text{ cm}$, a iloraz $\frac{10}{15}$ skraca się do $\frac{2}{3}$, dokładnie tyle co $\frac{12}{18}$.'
result: 'Odcinek $PD$ ma długość $10\text{ cm}$.'
```

```reveal
title: 'Zadanie 3: Sprawdzenie równoległości z twierdzenia odwrotnego'
prompt: 'Na boku $AC$ trójkąta $\triangle ABC$ zaznaczono punkt $K$ tak, że $\lvert AK \rvert = 6\text{ cm}$ i $\lvert KC \rvert = 10\text{ cm}$. Na boku $BC$ zaznaczono punkt $L$ tak, że $\lvert BL \rvert = 9\text{ cm}$ i $\lvert BC \rvert = 24\text{ cm}$. Rozstrzygnij, czy prosta $KL$ jest równoległa do boku $AB$, i uzasadnij odpowiedź.'
hint: 'Wspólnym wierzchołkiem ramion $CA$ i $CB$ jest wierzchołek $C$! Oblicz najpierw długość odcinka $\lvert CL \rvert$ od wierzchołka $C$, a następnie porównaj stosunki na obu ramionach.'
steps:
  - label: Krok 1 – Ustalenie wierzchołka kąta i brakującej długości
    text: 'Prosta $KL$ przecina boki $CA$ oraz $CB$, które tworzą ramiona kąta o wierzchołku $C$. Na boku $CB$ znamy pełną długość $\lvert BC \rvert = 24\text{ cm}$ oraz dolny fragment $\lvert BL \rvert = 9\text{ cm}$.'
    eq: '\lvert CL \rvert = \lvert BC \rvert - \lvert BL \rvert = 24 - 9 = 15\text{ cm}'
    op: 'Obliczamy stosunek odcinków na ramieniu $CA$, zaczynając od wierzchołka $C$'
    why: 'Odcinek przy wierzchołku $C$ to $\lvert CK \rvert = 10\text{ cm}$, a odcinek przy boku $AB$ to $\lvert KA \rvert = 6\text{ cm}$.'
  - label: Krok 2 – Porównanie stosunków na obu ramionach kąta C
    eq: '\frac{\lvert CK \rvert}{\lvert KA \rvert} = \frac{10}{6} = \frac{5}{3}'
    op: 'Obliczamy odpowiedni stosunek odcinków na drugim ramieniu $CB$, także od wierzchołka $C$'
    why: 'W obu ilorazach w liczniku musi stać odcinek przylegający do wierzchołka $C$, a w mianowniku odcinek przylegający do boku $AB$.'
  - eq: '\frac{\lvert CL \rvert}{\lvert LB \rvert} = \frac{15}{9} = \frac{5}{3}'
    op: Porównujemy oba otrzymane stosunki i powołujemy się na twierdzenie odwrotne
    why: 'Oba stosunki są równe $\frac{5}{3}$, punkt $K$ leży między $C$ i $A$, a punkt $L$ leży między $C$ i $B$ – spełnione są wszystkie założenia twierdzenia odwrotnego do twierdzenia Talesa.'
  - label: Krok 3 – Wniosek
    eq: '\frac{\lvert CK \rvert}{\lvert KA \rvert} = \frac{\lvert CL \rvert}{\lvert LB \rvert} \implies KL \parallel AB'
    note: 'Ten sam wynik otrzymamy dla całych boków: iloraz $\frac{\lvert CK \rvert}{\lvert CA \rvert}$ wynosi $\frac{10}{16}$ (czyli $\frac{5}{8}$), a iloraz $\frac{\lvert CL \rvert}{\lvert CB \rvert}$ wynosi $\frac{15}{24}$ (czyli także $\frac{5}{8}$).'
result: 'Tak – na mocy twierdzenia odwrotnego do twierdzenia Talesa prosta $KL$ jest równoległa do boku $AB$.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Ramiona kąta o wierzchołku $O$ przecięto prostymi równoległymi $AA'' \parallel BB''$ (punkt $A$ leży między $O$ i $B$). Dane są długości $\lvert OA \rvert = 3$, $\lvert AB \rvert = 6$ oraz $\lvert AA'' \rvert = 5$. Jaka jest długość odcinka $\lvert BB'' \rvert$?'
    options:
      - text: '$10$'
        feedback: 'Pułapka dolnego odcinka! Zastosowano błędną proporcję $\frac{3}{6} = \frac{5}{\lvert BB'' \rvert}$. Dla odcinków równoległych w mianowniku musi stać całe ramię $\lvert OB \rvert = 3 + 6 = 9$.'
      - text: '$8$'
        feedback: 'Długości odcinków równoległych nie powstają przez dodanie tej samej liczby ($5 + 3$), lecz przez zachowanie proporcji boków podobnych trójkątów.'
      - text: '$12$'
        feedback: 'Sprawdź długość całego ramienia: $\lvert OB \rvert$ wynosi $3 + 6$, czyli $9$, skąd skala podobieństwa wynosi $\frac{9}{3} = 3$.'
      - text: '$15$'
        correct: true
    explanation: |
      Wyznaczamy najpierw długość całego boku: $\lvert OB \rvert = 3 + 6$, czyli $\lvert OB \rvert = 9$. Z podobieństwa trójkątów $\triangle OAA' \sim \triangle OBB'$:

      $$
      \frac{\lvert AA' \rvert}{\lvert BB' \rvert} = \frac{\lvert OA \rvert}{\lvert OB \rvert}
      $$

      $$
      \frac{5}{\lvert BB' \rvert} = \frac{3}{9}
      $$

      Po skróceniu $\frac{3}{9}$ do $\frac{1}{3}$ otrzymujemy:

      $$
      \lvert BB' \rvert = 15
      $$
  - question: 'Na ramionach kąta o wierzchołku $O$ obrano punkty $A, B$ ($A$ między $O$ i $B$) oraz $A'', B''$ ($A''$ między $O$ i $B''$). Który zestaw danych **gwarantuje** na mocy twierdzenia odwrotnego do twierdzenia Talesa, że proste $AA''$ i $BB''$ są równoległe?'
    options:
      - text: '$\lvert OA \rvert = 4$, $\lvert AB \rvert = 6$, $\lvert OA'' \rvert = 6$, $\lvert A''B'' \rvert = 8$'
        feedback: 'Sprawdź stosunki: $\frac{4}{6} = \frac{2}{3}$, natomiast $\frac{6}{8} = \frac{3}{4}$. Stosunki są różne, więc proste nie są równoległe.'
      - text: '$\lvert OA \rvert = 4$, $\lvert AB \rvert = 6$, $\lvert OA'' \rvert = 6$, $\lvert A''B'' \rvert = 9$'
        correct: true
      - text: '$\lvert OA \rvert = 4$, $\lvert OB \rvert = 8$, $\lvert AA'' \rvert = 3$, $\lvert BB'' \rvert = 6$'
        feedback: 'Uwaga na pułapkę twierdzenia odwrotnego! Równość $\frac{\lvert OA \rvert}{\lvert OB \rvert} = \frac{\lvert AA'' \rvert}{\lvert BB'' \rvert}$ dotyczy odcinków poprzecznych i nie gwarantuje równoległości prostych $AA''$ i $BB''$.'
      - text: '$\lvert OA \rvert = 4$, $\lvert AB \rvert = 8$, $\lvert OA'' \rvert = 3$, $\lvert OB'' \rvert = 6$'
        feedback: 'Uważaj na oznaczenia: na pierwszym ramieniu podano dolny odcinek $\lvert AB \rvert = 8$ (więc całe $\lvert OB \rvert = 12$ i $\frac{\lvert OA \rvert}{\lvert OB \rvert} = \frac{1}{3}$), a na drugim ramieniu podano całe $\lvert OB'' \rvert = 6$ (więc $\frac{\lvert OA'' \rvert}{\lvert OB'' \rvert} = \frac{1}{2}$).'
    explanation: |
      Sprawdzamy stosunki odpowiednich odcinków na obu ramionach kąta o wierzchołku $O$ w zestawie drugim:

      $$
      \frac{\lvert OA \rvert}{\lvert AB \rvert} = \frac{4}{6} = \frac{2}{3}
      $$

      $$
      \frac{\lvert OA' \rvert}{\lvert A'B' \rvert} = \frac{6}{9} = \frac{2}{3}
      $$

      Oba stosunki są równe, a punkty leżą w odpowiedniej kolejności na ramionach kąta, więc $AA' \parallel BB'$.
  - question: 'Przekątne trapezu $ABCD$ o podstawach $\lvert AB \rvert = 20$ i $\lvert CD \rvert = 8$ przecinają się w punkcie $S$. Jeśli $\lvert CS \rvert = 6$, to długość całej przekątnej $\lvert AC \rvert$ wynosi:'
    options:
      - text: '$15$'
        feedback: 'Liczba $15$ to długość samego odcinka $\lvert AS \rvert$! Pytanie dotyczy długości całej przekątnej $\lvert AC \rvert = \lvert AS \rvert + \lvert CS \rvert$.'
      - text: '$18$'
        feedback: 'Sprawdź proporcję z układu klepsydry: iloraz $\frac{\lvert CS \rvert}{\lvert AS \rvert}$ jest równy ilorazowi podstaw $\frac{8}{20}$, czyli $\frac{2}{5}$.'
      - text: '$21$'
        correct: true
      - text: '$24$'
        feedback: 'Stosunek podstaw wynosi $\frac{8}{20}$, czyli $\frac{2}{5}$, więc $\lvert AS \rvert$ wynosi $15$, a suma $15 + 6$ daje $21$.'
    explanation: |
      W układzie klepsydry przy podstawach $CD \parallel AB$ zachodzi proporcja:

      $$
      \frac{\lvert CS \rvert}{\lvert AS \rvert} = \frac{\lvert CD \rvert}{\lvert AB \rvert}
      $$

      $$
      \frac{6}{\lvert AS \rvert} = \frac{8}{20}
      $$

      Po skróceniu $\frac{8}{20}$ do $\frac{2}{5}$ wyznaczamy $\lvert AS \rvert$:

      $$
      \lvert AS \rvert = 15
      $$

      Cała przekątna ma długość $\lvert AC \rvert = 15 + 6$, czyli $21$.
  - question: 'Ramiona kąta o wierzchołku $O$ przecięto prostymi równoległymi $AA'' \parallel BB''$ ($A$ leży między $O$ i $B$). Odcinki na ramionach mają długości $\lvert OA \rvert = x + 1$, $\lvert AB \rvert = 4$, $\lvert OA'' \rvert = x + 4$ oraz $\lvert A''B'' \rvert = 6$. Ile wynosi $x$?'
    options:
      - text: '$5$'
        correct: true
      - text: '$3$'
        feedback: 'Sprawdź dla $x = 3$: otrzymujemy stosunki $\frac{3 + 1}{4} = 1$ oraz $\frac{3 + 4}{6} = \frac{7}{6}$, które nie są równe.'
      - text: '$7$'
        feedback: 'Sprawdź dla $x = 7$: iloraz $\frac{7 + 1}{4}$ daje $2$, natomiast iloraz $\frac{7 + 4}{6}$ wynosi $\frac{11}{6}$, czyli mniej niż $2$.'
      - text: '$2$'
        feedback: 'Sprawdź dla $x = 2$: otrzymujemy stosunki $\frac{2 + 1}{4} = \frac{3}{4}$ oraz $\frac{2 + 4}{6} = 1$, które nie są równe. W równaniu $6(x + 1) = 4(x + 4)$ po wymnożeniu dostajemy $6x + 6 = 4x + 16$, skąd $2x = 10$, czyli $x = 5$.'
    explanation: |
      Z twierdzenia Talesa dla odcinków na ramionach kąta układamy równanie:

      $$
      \frac{x + 1}{4} = \frac{x + 4}{6}
      $$

      Mnożymy obie strony przez $12$:

      $$
      3(x + 1) = 2(x + 4)
      $$

      $$
      3x + 3 = 2x + 8
      $$

      Po odjęciu $2x$ oraz $3$ od obu stron otrzymujemy:

      $$
      x = 5
      $$
```

## Podsumowanie

- Twierdzenie Talesa głosi, że dwie proste równoległe przecinające ramiona kąta wycinają na tych ramionach odcinki proporcjonalne: $\frac{\lvert OA \rvert}{\lvert AB \rvert} = \frac{\lvert OA' \rvert}{\lvert A'B' \rvert}$ oraz $\frac{\lvert OA \rvert}{\lvert OB \rvert} = \frac{\lvert OA' \rvert}{\lvert OB' \rvert}$.
- Jeśli w proporcji występują odcinki leżące na samych prostych równoległych ($\lvert AA' \rvert$ i $\lvert BB' \rvert$), zawsze porównujemy je z pełnymi odcinkami liczonymi od wierzchołka kąta ($\lvert OA \rvert$ i $\lvert OB \rvert$), nigdy z dolnym fragmentem ramienia $\lvert AB \rvert$.
- W układzie klepsydry (na przykład dla przekątnych trapezu przecinających się w punkcie $S$) odpowiednie odcinki na tej samej prostej pozostają w takim samym stosunku jak równoległe podstawy.
- Twierdzenie odwrotne do twierdzenia Talesa pozwala udowodnić równoległość prostych $AA'$ i $BB'$ na podstawie równości stosunków odpowiednich odcinków na **obu ramionach kąta** (przy zachowaniu tej samej kolejności punktów od wierzchołka).
- Sama proporcja z udziałem odcinków poprzecznych ($\frac{\lvert OA \rvert}{\lvert OB \rvert} = \frac{\lvert AA' \rvert}{\lvert BB' \rvert}$) nie wystarcza do wykazania równoległości prostych.
