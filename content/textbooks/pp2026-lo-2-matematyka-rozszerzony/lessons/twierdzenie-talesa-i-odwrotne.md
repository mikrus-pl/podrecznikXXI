---
title: 'Twierdzenie Talesa i twierdzenie odwrotne: proporcje odcinków między prostymi równoległymi'
requirements: ["VIII.2"]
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

Około sześciuset lat przed naszą erą grecki uczony Tales z Miletu stanął przed trudnym zadaniem pomiarowym. Chciał wyznaczyć wysokość Wielkiej Piramidy w Gizie, mimo że nie dało się spuścić pionu przez lite bloki aż do środka jej podstawy.

Tales wbił pionowo w piasek kij o znanej wysokości $2\text{ m}$ i zmierzył w tym samym momencie cień kija oraz cień piramidy (liczony od środka kwadratowej podstawy). Załóżmy, że cień kija miał długość $3\text{ m}$, a cień piramidy $210\text{ m}$. Ponieważ Słońce jest bardzo daleko, promienie słoneczne traktujemy jak **proste równoległe**, więc stosunek wysokości piramidy $H$ do wysokości kija równa się stosunkowi ich cieni:

$$
\frac{H}{2} = \frac{210}{3}
$$

Po obliczeniu ilorazu po prawej stronie otrzymujemy $\frac{H}{2} = 70$, czyli $H = 140\text{ m}$ – bez wspinaczki i bez pomiaru wewnątrz budowli.

Ta sama zasada proporcji między prostymi równoległymi działa dziś w geodezji, architekturze, fotografii oraz w rzutowaniu perspektywicznym w grafice 3D. Znasz już **trójkąty podobne**, które pozwalają porównywać całe boki dwóch figur. **Twierdzenie Talesa** idzie krok dalej: pokazuje, że proste równoległe wycinają **odcinki proporcjonalne** (czyli mające równe stosunki długości) także z samych kawałków ramion kąta.

Jeszcze potężniejsze w dowodach geometrycznych jest **twierdzenie odwrotne do twierdzenia Talesa** (powstałe przez zamianę założenia z tezą). Pozwala ono udowodnić równoległość dwóch prostych bez mierzenia kątów – wyłącznie z równości stosunków odpowiednich odcinków.

```recap
title: Zanim zaczniesz – przypomnij sobie podobieństwo i proporcje
prompt: Wybierz kartę, aby odświeżyć pojęcia z poziomu podstawowego, z których wyrasta twierdzenie Talesa.
tabs:
  - label: Trójkąty podobne i kąty przy prostych równoległych
    text: 'Dwa trójkąty mające równe odpowiednie kąty są podobne (cecha KKK), a stosunki długości ich odpowiadających sobie boków są równe. Gdy dwie proste równoległe przetniemy trzecią prostą (sieczną), kąty odpowiadające są równe oraz kąty naprzemianległe wewnętrzne są równe.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-1
    linkLabel: Wróć do trójkątów podobnych
  - label: Rozwiązywanie równań proporcjonalnych
    text: 'Równanie postaci $\frac{a}{b} = \frac{c}{d}$ (dla $b \neq 0$ oraz $d \neq 0$) rozwiązujemy przez pomnożenie obu stron przez wspólny mianownik $bd$, otrzymując równość $ad = bc$. W zadaniach geometrycznych pamiętamy dodatkowo, że każda długość odcinka musi być dodatnia.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-wymierne-i-dziedzina
    linkLabel: Wróć do równań wymiernych
  - label: Twierdzenie proste a twierdzenie odwrotne
    text: 'Jeśli twierdzenie ma postać „jeżeli $p$, to $q$” ($p \implies q$), to twierdzenie odwrotne zamienia założenie z tezą: „jeżeli $q$, to $p$” ($q \implies p$). Twierdzenie odwrotne nie zawsze jest prawdziwe samo z siebie – wymaga osobnego sprawdzenia i precyzyjnych założeń.'
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/jak-pisac-uzasadnienia-i-dowody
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

Przyjmijmy w układzie kątowym następujące długości odcinków:
- na pierwszym ramieniu: $\lvert OA \rvert = 4$ oraz $\lvert AB \rvert = 6$, skąd długość całego ramienia $\lvert OB \rvert$ wynosi $10$;
- na drugim ramieniu: $\lvert OA' \rvert = 6$ oraz $\lvert A'B' \rvert = 9$, skąd długość całego ramienia $\lvert OB' \rvert$ wynosi $15$;
- na prostych równoległych: $\lvert AA' \rvert = 8$ oraz $\lvert BB' \rvert = 20$.

Porównaj uważnie trzy różne pary stosunków długości:
1. **Odcinki na samych ramionach (górny do dolnego):** iloraz $\frac{\lvert OA \rvert}{\lvert AB \rvert}$ wynosi $\frac{4}{6}$, co po skróceniu daje $\frac{2}{3}$. Iloraz $\frac{\lvert OA' \rvert}{\lvert A'B' \rvert}$ wynosi $\frac{6}{9}$, co po skróceniu także daje $\frac{2}{3}$. Oba stosunki są równe!
2. **Odcinki liczone od wierzchołka $O$ (krótsze ramię do całego ramienia):** iloraz $\frac{\lvert OA \rvert}{\lvert OB \rvert}$ wynosi $\frac{4}{10}$, czyli $\frac{2}{5}$. Iloraz $\frac{\lvert OA' \rvert}{\lvert OB' \rvert}$ wynosi $\frac{6}{15}$, czyli także $\frac{2}{5}$. Oba stosunki są równe!
3. **Odcinki na prostych równoległych:** iloraz $\frac{\lvert AA' \rvert}{\lvert BB' \rvert}$ wynosi $\frac{8}{20}$, czyli po skróceniu $\frac{2}{5}$. Ten stosunek jest równy stosunkowi całych ramion $\frac{\lvert OA \rvert}{\lvert OB \rvert}$ ($\frac{2}{5}$), ale **NIE jest równy** stosunkowi $\frac{\lvert OA \rvert}{\lvert AB \rvert}$ ($\frac{2}{3}$)!

Sprawdź teraz ten układ na interaktywnym rysunku i przesuwaj prostą $k$, obserwując, które stosunki pozostają równe.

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
title: 'Dowód: proporcja odcinków na ramionach kąta'
intro: 'Założenie: proste $AA''$ i $BB''$ są równoległe, punkt $A$ leży między $O$ i $B$, a punkt $A''$ leży między $O$ i $B''$.'
task: '\frac{\lvert OA \rvert}{\lvert AB \rvert} = \frac{\lvert OA'' \rvert}{\lvert A''B'' \rvert}'
idea: 'Proste równoległe tworzą z ramionami równe kąty, więc trójkąty $OAA''$ i $OBB''$ są podobne – a w trójkątach podobnych całe boki $OB$ i $OB''$ są „tyle samo razy” dłuższe od $OA$ i $OA''$. Cały bok to górny kawałek plus dolny kawałek; po rozbiciu ułamka i odjęciu jedynki zostaje stosunek samych kawałków ramion.'
steps:
  - eq: 'AA'' \parallel BB'''
    op: 'Wnioskujemy, że trójkąty $OAA''$ i $OBB''$ są podobne'
    why: 'Oba trójkąty mają wspólny kąt przy $O$. Prosta $OB$ przecina równoległe proste $AA''$ i $BB''$ pod tym samym kątem, więc kąty odpowiadające $\angle OAA''$ i $\angle OBB''$ są równe. Dwa równe kąty wystarczą (cecha KKK) – trójkąty mają ten sam kształt, różnią się tylko skalą.'
  - eq: '\triangle OAA'' \sim \triangle OBB'''
    op: 'Zapisujemy równość stosunków odpowiadających boków'
    why: 'W trójkątach podobnych każdy bok jednego jest tyle samo razy dłuższy od odpowiedniego boku drugiego: $OB$ jest tyle razy dłuższy od $OA$, ile $OB''$ od $OA''$.'
  - eq: '\frac{\lvert OB \rvert}{\lvert OA \rvert} = \frac{\lvert OB'' \rvert}{\lvert OA'' \rvert}'
    op: 'Rozpisujemy całe boki jako sumy dwóch odcinków'
    why: 'Punkt $A$ leży na odcinku $OB$, więc $\lvert OB \rvert = \lvert OA \rvert + \lvert AB \rvert$. Tak samo $\lvert OB'' \rvert = \lvert OA'' \rvert + \lvert A''B'' \rvert$.'
  - eq: '\frac{\lvert OA \rvert + \lvert AB \rvert}{\lvert OA \rvert} = \frac{\lvert OA'' \rvert + \lvert A''B'' \rvert}{\lvert OA'' \rvert}'
    op: 'Rozbijamy każdy ułamek na sumę dwóch ułamków'
    why: 'Sumę w liczniku dzielimy przez mianownik kawałkami: $\frac{p + q}{p} = \frac{p}{p} + \frac{q}{p} = 1 + \frac{q}{p}$. Długości $\lvert OA \rvert$ i $\lvert OA'' \rvert$ są dodatnie, więc $\frac{p}{p} = 1$.'
  - eq: '1 + \frac{\lvert AB \rvert}{\lvert OA \rvert} = 1 + \frac{\lvert A''B'' \rvert}{\lvert OA'' \rvert}'
    op: 'Odejmujemy $1$ od obu stron równości'
  - eq: '\frac{\lvert AB \rvert}{\lvert OA \rvert} = \frac{\lvert A''B'' \rvert}{\lvert OA'' \rvert}'
    op: 'Odwracamy oba ułamki'
    why: 'Jeśli dwie liczby dodatnie są równe, to ich odwrotności też są równe – jedynka podzielona przez tę samą liczbę daje ten sam wynik.'
final: '\frac{\lvert OA \rvert}{\lvert AB \rvert} = \frac{\lvert OA'' \rvert}{\lvert A''B'' \rvert}'
result: 'Udowodniliśmy, że z podobieństwa trójkątów $\triangle OAA'' \sim \triangle OBB''$ wynika równość $\frac{\lvert OA \rvert}{\lvert AB \rvert} = \frac{\lvert OA'' \rvert}{\lvert A''B'' \rvert}$ – dla dowolnych długości odcinków, o ile $AA'' \parallel BB''$.'
```

## Obliczanie długości odcinków: kąt, układ klepsydry i trapez

Zastosujmy twierdzenie Talesa w dwóch typowych sytuacjach zadaniowych: w trójkącie z prostą równoległą do podstawy oraz przy przekątnych trapezu.

```derivation
title: 'Przykład 1: Niewiadoma na ramionach kąta i długość podstawy'
intro: 'W trójkącie $\triangle OBC$ odcinek $AD$ jest równoległy do boku $BC$ (przy czym $A \in OB$ oraz $D \in OC$). Dane są długości: $\lvert OA \rvert = x$, $\lvert AB \rvert = 6$, $\lvert OD \rvert = x + 2$, $\lvert DC \rvert = 9$ oraz $\lvert AD \rvert = 8$. Wyznaczymy liczbę $x$ oraz długość boku $\lvert BC \rvert$.'
idea: 'Prosta równoległa do $BC$ „kroi” oba ramiona kąta $O$ w tych samych proporcjach (twierdzenie Talesa) – stąd równanie na $x$. Odcinki $AD$ i $BC$ nie leżą na ramionach, tylko na prostych równoległych, więc porównujemy je wyłącznie ze stosunkiem **całych** boków od wierzchołka $O$.'
parts:
  - label: 'a) liczba $x$'
    task: '\frac{\lvert OA \rvert}{\lvert AB \rvert} = \frac{\lvert OD \rvert}{\lvert DC \rvert}'
    idea: 'Wszystkie cztery odcinki leżą na ramionach kąta $O$, więc wolno porównać górny kawałek z dolnym na każdym ramieniu. Długość jest dodatnia, więc szukamy $x > 0$.'
    steps:
      - eq: '\frac{x}{6} = \frac{x + 2}{9}'
        op: 'Mnożymy obie strony przez $18$'
        why: '$18$ to najmniejsza wspólna wielokrotność mianowników: $18 : 6 = 3$ i $18 : 9 = 2$, więc oba ułamki znikają naraz. Mnożenie obu stron przez tę samą liczbę różną od zera zachowuje równość.'
      - eq: '3x = 2(x + 2)'
        op: 'Wymnażamy nawias po prawej stronie'
      - eq: '3x = 2x + 4'
        op: 'Odejmujemy $2x$ od obu stron'
    final: 'x = 4'
  - label: 'b) długość $\lvert BC \rvert$'
    task: '\frac{\lvert AD \rvert}{\lvert BC \rvert} = \frac{\lvert OA \rvert}{\lvert OB \rvert}'
    idea: 'Trójkąty $OAD$ i $OBC$ są podobne (wspólny kąt $O$, równe kąty odpowiadające przy prostych równoległych). Odcinek $AD$ ma się więc do $BC$ tak, jak cały bok $OA$ do całego boku $OB$ – a nie jak $OA$ do $AB$.'
    steps:
      - eq: '\lvert OB \rvert = \lvert OA \rvert + \lvert AB \rvert = 4 + 6 = 10'
        op: 'Podstawiamy $\lvert AD \rvert = 8$, $\lvert OA \rvert = 4$ oraz $\lvert OB \rvert = 10$'
      - eq: '\frac{8}{\lvert BC \rvert} = \frac{4}{10}'
        op: 'Skracamy $\frac{4}{10}$ przez $2$'
      - eq: '\frac{8}{\lvert BC \rvert} = \frac{2}{5}'
        op: 'Mnożymy obie strony przez $5\lvert BC \rvert$'
        why: 'Wolno, bo $\lvert BC \rvert > 0$. Oba mianowniki znikają: po lewej zostaje $8 \cdot 5$, po prawej $2\lvert BC \rvert$.'
      - eq: '40 = 2\lvert BC \rvert'
        op: 'Dzielimy obie strony przez $2$'
    final: '\lvert BC \rvert = 20'
result: 'Sprawdzenie: $\frac{4}{6} = \frac{2}{3}$ i $\frac{4 + 2}{9} = \frac{6}{9} = \frac{2}{3}$, a $\frac{8}{20} = \frac{2}{5} = \frac{4}{10}$ – obie proporcje się zgadzają.'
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
task: '\frac{\lvert CS \rvert}{\lvert AS \rvert} = \frac{\lvert CD \rvert}{\lvert AB \rvert}'
idea: 'Przekątne i podstawy tworzą „klepsydrę”: kąty przy $S$ są wierzchołkowe, a kąty $\angle SDC$ i $\angle SBA$ – naprzemianległe przy równoległych podstawach. Trójkąty $CSD$ i $ASB$ są więc podobne, a kawałki przekątnej mają się do siebie tak jak podstawy. Oznaczamy $x = \lvert CS \rvert$; reszta przekątnej to $\lvert AS \rvert = 16 - x$.'
steps:
  - eq: '\frac{x}{16 - x} = \frac{9}{15}'
    op: 'Skracamy $\frac{9}{15}$ przez $3$'
  - eq: '\frac{x}{16 - x} = \frac{3}{5}'
    op: 'Mnożymy obie strony przez $5(16 - x)$'
    why: 'Punkt $S$ leży wewnątrz przekątnej, więc $0 < x < 16$ i $16 - x > 0$ – nie mnożymy przez zero. Oba mianowniki znikają.'
  - eq: '5x = 3(16 - x)'
    op: 'Wymnażamy nawias po prawej stronie'
  - eq: '5x = 48 - 3x'
    op: 'Dodajemy $3x$ do obu stron'
    why: 'Po prawej $-3x + 3x = 0$, a po lewej $5x + 3x = 8x$ – niewiadoma zostaje tylko po jednej stronie.'
  - eq: '8x = 48'
    op: 'Dzielimy obie strony przez $8$'
  - eq: 'x = 6'
    op: 'Druga część przekątnej to $16 - x$'
final: '\lvert CS \rvert = 6\text{ cm}, \qquad \lvert AS \rvert = 16 - 6 = 10\text{ cm}'
result: 'Sprawdzenie: $6 + 10 = 16\text{ cm}$, a stosunek $\frac{6}{10}$ skraca się do $\frac{3}{5}$ – dokładnie tyle co $\frac{9}{15}$.'
```

## Twierdzenie odwrotne do twierdzenia Talesa – jak udowodnić równoległość bez kątomierza?

W dotychczasowych przykładach **wiedzieliśmy z treści zadania**, że dwie proste są równoległe, i na tej podstawie wyznaczaliśmy długości odcinków. W dowodach geometrycznych pytanie bywa dokładnie odwrotne: **znamy długości odcinków i chcemy udowodnić równoległość prostych**. Do tego służy twierdzenie odwrotne do twierdzenia Talesa.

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

Zwróć szczególną uwagę na to, **które odcinki** występują w założeniu twierdzenia odwrotnego: są to wyłącznie odcinki leżące na **ramionach kąta**! Dlaczego w twierdzeniu odwrotnym **nie wolno** korzystać z proporcji **odcinków poprzecznych** $\frac{\lvert AA' \rvert}{\lvert BB' \rvert}$ (czyli odcinków łączących oba ramiona, nieleżących na nich)?

Sprawdźmy to na konkretnym kontrprzykładzie. Ustal trójkąt $\triangle OBB'$ o bokach $\lvert OB \rvert = 12$, $\lvert OB' \rvert = 10$ oraz podstawie $\lvert BB' \rvert = 8$ (spełniają nierówność trójkąta, bo $8 + 10 > 12$). Na boku $OB$ wybierz środek $A$, czyli $\lvert OA \rvert = 6$, skąd iloraz $\frac{\lvert OA \rvert}{\lvert OB \rvert}$ wynosi $\frac{6}{12} = \frac{1}{2}$.

Wyobraź sobie teraz, że wbijasz igłę cyrkla w punkt $A$ i zakreślasz okrąg o promieniu $4$ (tak aby stosunek $\frac{\lvert AA' \rvert}{\lvert BB' \rvert}$ wynosił $\frac{4}{8} = \frac{1}{2}$). Taki okrąg przecina ramię $OB'$ aż w **dwóch różnych punktach** leżących między $O$ i $B'$: w punkcie $A'_1$ (w odległości $\lvert OA'_1 \rvert = 5$) oraz w punkcie $A'_2$ (w odległości $\lvert OA'_2 \rvert = 4$).

Tylko pierwszy z tych punktów ($A'_1$) tworzy prostą $AA'_1$ równoległą do $BB'$, bo na drugim ramieniu również daje stosunek $\frac{5}{10} = \frac{1}{2}$. Dla drugiego punktu ($A'_2$) iloraz $\frac{\lvert OA'_2 \rvert}{\lvert OB' \rvert}$ wynosi $\frac{4}{10} = \frac{2}{5} \neq \frac{1}{2}$. Prosta $AA'_2$ **nie jest więc równoległa** do $BB'$, mimo że $\frac{\lvert OA \rvert}{\lvert OB \rvert} = \frac{\lvert AA'_2 \rvert}{\lvert BB' \rvert} = \frac{1}{2}$!

```callout
kind: uwaga
title: Pułapka w twierdzeniu odwrotnym do twierdzenia Talesa
text: |
  Sama równość $\frac{\lvert OA \rvert}{\lvert OB \rvert} = \frac{\lvert AA' \rvert}{\lvert BB' \rvert}$ **NIE gwarantuje**, że prosta $AA'$ jest równoległa do prostej $BB'$! Aby zastosować twierdzenie odwrotne do twierdzenia Talesa, musisz zawsze porównać proporcję odcinków leżących na **obu ramionach kąta** (w tej samej kolejności od wierzchołka $O$).
```

Przetestuj tę pułapkę na rysunku z cyrklem i zobacz oba punkty przecięcia okręgu z ramieniem $OB'$.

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
intro: 'Założenie: w trójkącie $\triangle PQR$ punkt $M$ jest środkiem boku $PQ$, a punkt $N$ jest środkiem boku $PR$.'
task: 'MN \parallel QR \qquad \text{oraz} \qquad \lvert MN \rvert = \frac{1}{2}\lvert QR \rvert'
idea: 'Najpierw równoległość: środki dzielą oba ramiona kąta $P$ w tym samym stosunku $\frac{1}{2}$, więc działa twierdzenie odwrotne do twierdzenia Talesa. Dopiero gdy wiemy, że $MN \parallel QR$, wolno użyć podobieństwa trójkątów $PMN$ i $PQR$, żeby wyznaczyć długość $MN$.'
steps:
  - eq: '\lvert PM \rvert = \frac{1}{2}\lvert PQ \rvert, \qquad \lvert PN \rvert = \frac{1}{2}\lvert PR \rvert'
    note: 'Środek dzieli bok na dwie równe połowy i leży między jego końcami.'
    op: 'Dzielimy każdą równość przez długość całego boku'
  - eq: '\frac{\lvert PM \rvert}{\lvert PQ \rvert} = \frac{1}{2} = \frac{\lvert PN \rvert}{\lvert PR \rvert}'
    op: 'Stosujemy twierdzenie odwrotne do twierdzenia Talesa'
    why: 'Na obu ramionach kąta $P$ stosunek „odcinek od wierzchołka : cały bok” jest taki sam, a $M$ i $N$ leżą wewnątrz boków $PQ$ i $PR$. To dokładnie założenia twierdzenia odwrotnego.'
  - eq: 'MN \parallel QR'
    op: 'Trójkąty $PMN$ i $PQR$ są podobne – zapisujemy stosunek boków'
    why: 'Mają wspólny kąt przy $P$, a przy równoległych $MN$ i $QR$ kąty odpowiadające $\angle PMN$ i $\angle PQR$ są równe (cecha KKK). Tej równoległości nie było w założeniu – dało ją dopiero twierdzenie odwrotne.'
  - eq: '\frac{\lvert MN \rvert}{\lvert QR \rvert} = \frac{\lvert PM \rvert}{\lvert PQ \rvert} = \frac{1}{2}'
    op: 'Mnożymy obie strony przez $\lvert QR \rvert$'
final: 'MN \parallel QR, \qquad \lvert MN \rvert = \frac{1}{2}\lvert QR \rvert'
result: 'W każdym trójkącie odcinek łączący środki dwóch boków jest równoległy do trzeciego boku i równy połowie jego długości. Kolejność wnioskowania jest ważna: najpierw twierdzenie odwrotne dało równoległość, a dopiero potem podobieństwo dało długość.'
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
idea: 'Wszystko liczymy z jednego stosunku – od wierzchołka $O$: $\frac{\lvert OA \rvert}{\lvert OB \rvert}$. Proste równoległe kroją oba ramiona w tych samych proporcjach, więc na drugim ramieniu $\frac{\lvert OA'' \rvert}{\lvert OB'' \rvert}$ jest taki sam. Trójkąty $OAA''$ i $OBB''$ są podobne, więc w tym samym stosunku są też odcinki równoległe $AA''$ i $BB''$.'
parts:
  - label: 'Stosunek od wierzchołka'
    task: '\frac{\lvert OA \rvert}{\lvert OB \rvert}'
    steps:
      - eq: '\lvert OB \rvert = \lvert OA \rvert + \lvert AB \rvert = 6 + 9 = 15\text{ cm}'
        note: 'Punkt $A$ leży między $O$ i $B$, więc cały odcinek $OB$ składa się z $OA$ i $AB$.'
        op: 'Dzielimy $\lvert OA \rvert$ przez cały bok $\lvert OB \rvert$'
    final: '\frac{\lvert OA \rvert}{\lvert OB \rvert} = \frac{6}{15} = \frac{2}{5}'
  - label: 'a)'
    task: '\lvert OA'' \rvert'
    steps:
      - eq: '\frac{\lvert OA'' \rvert}{\lvert OB'' \rvert} = \frac{\lvert OA \rvert}{\lvert OB \rvert}'
        op: 'Podstawiamy $\lvert OB'' \rvert = 20\text{ cm}$ i stosunek $\frac{2}{5}$'
        why: 'Twierdzenie Talesa: proste $AA'' \parallel BB''$ dzielą oba ramiona w tych samych proporcjach – także gdy liczymy od wierzchołka $O$ do całego boku.'
      - eq: '\frac{\lvert OA'' \rvert}{20} = \frac{2}{5}'
        op: 'Mnożymy obie strony przez $20$'
    final: '\lvert OA'' \rvert = \frac{2}{5} \cdot 20 = 8\text{ cm}'
  - label: 'b)'
    task: '\lvert A''B'' \rvert'
    steps:
      - eq: '\lvert A''B'' \rvert = \lvert OB'' \rvert - \lvert OA'' \rvert'
        op: 'Podstawiamy $\lvert OB'' \rvert = 20\text{ cm}$ i wynik z a)'
        why: 'Punkt $A''$ leży między $O$ i $B''$, więc bok $OB''$ składa się z odcinków $OA''$ i $A''B''$.'
    final: '\lvert A''B'' \rvert = 20 - 8 = 12\text{ cm}'
  - label: 'c)'
    task: '\lvert AA'' \rvert'
    steps:
      - eq: '\frac{\lvert AA'' \rvert}{\lvert BB'' \rvert} = \frac{\lvert OA \rvert}{\lvert OB \rvert}'
        op: 'Podstawiamy $\lvert BB'' \rvert = 25\text{ cm}$ i stosunek $\frac{2}{5}$'
        why: 'Odcinki $AA''$ i $BB''$ leżą na prostych równoległych, nie na ramionach. To boki podobnych trójkątów $OAA''$ i $OBB''$, więc porównujemy je ze stosunkiem całych boków od $O$ – nie ze stosunkiem $\frac{\lvert OA \rvert}{\lvert AB \rvert}$.'
      - eq: '\frac{\lvert AA'' \rvert}{25} = \frac{2}{5}'
        op: 'Mnożymy obie strony przez $25$'
    final: '\lvert AA'' \rvert = \frac{2}{5} \cdot 25 = 10\text{ cm}'
result: 'Szybka kontrola: kawałki ramion $\frac{6}{9}$ i $\frac{8}{12}$ skracają się do tego samego $\frac{2}{3}$, a $\frac{10}{25} = \frac{2}{5}$.'
```

```reveal
title: 'Zadanie 2: Przedłużenia ramion trapezu'
prompt: 'W trapezie $ABCD$ o podstawach $\lvert AB \rvert = 18\text{ cm}$ i $\lvert CD \rvert = 12\text{ cm}$ ramię $AD$ ma długość $5\text{ cm}$. Przedłużenia ramion $AD$ i $BC$ przecinają się w punkcie $P$. Oblicz długość odcinka $PD$.'
hint: 'Narysuj trójkąt $\triangle PAB$, w którym podstawa $CD$ jest równoległa do podstawy $AB$. Oznacz $\lvert PD \rvert = x$, wtedy cały bok $\lvert PA \rvert = x + 5$. Pamiętaj, że $CD$ i $AB$ są odcinkami równoległymi!'
idea: 'Przedłużone ramiona trapezu tworzą trójkąt $PAB$, w którym krótsza podstawa $DC$ jest równoległa do $AB$ – trójkąty $PDC$ i $PAB$ są podobne. Odcinki $DC$ i $AB$ leżą na prostych równoległych, więc porównujemy je z **całymi** bokami od wierzchołka $P$: $\lvert PD \rvert = x$ i $\lvert PA \rvert = x + 5$.'
steps:
  - eq: '\frac{\lvert PD \rvert}{\lvert PA \rvert} = \frac{\lvert DC \rvert}{\lvert AB \rvert}'
    op: 'Podstawiamy $\lvert PD \rvert = x$, $\lvert PA \rvert = x + 5$ oraz długości podstaw'
    why: 'Punkt $D$ leży między $P$ i $A$, więc $\lvert PA \rvert = \lvert PD \rvert + \lvert DA \rvert = x + 5$. W mianowniku musi stać całe ramię $PA$, a nie samo ramię trapezu $AD$ – inaczej porównalibyśmy kawałek ramienia z odcinkami równoległymi.'
  - eq: '\frac{x}{x + 5} = \frac{12}{18}'
    op: 'Skracamy $\frac{12}{18}$ przez $6$'
  - eq: '\frac{x}{x + 5} = \frac{2}{3}'
    op: 'Mnożymy obie strony przez $3(x + 5)$'
    why: 'Długość $x$ jest dodatnia, więc $x + 5 > 0$ – nie mnożymy przez zero i równość się zachowuje. Oba mianowniki znikają.'
  - eq: '3x = 2(x + 5)'
    op: 'Wymnażamy nawias po prawej stronie'
  - eq: '3x = 2x + 10'
    op: 'Odejmujemy $2x$ od obu stron'
final: '\lvert PD \rvert = x = 10\text{ cm}'
result: 'Sprawdzenie: dla $\lvert PD \rvert = 10\text{ cm}$ cały bok $\lvert PA \rvert = 15\text{ cm}$, a iloraz $\frac{10}{15}$ skraca się do $\frac{2}{3}$ – dokładnie tyle co $\frac{12}{18}$.'
```

```reveal
title: 'Zadanie 3: Sprawdzenie równoległości z twierdzenia odwrotnego'
prompt: 'Na boku $AC$ trójkąta $\triangle ABC$ zaznaczono punkt $K$ tak, że $\lvert AK \rvert = 6\text{ cm}$ i $\lvert KC \rvert = 10\text{ cm}$. Na boku $BC$ zaznaczono punkt $L$ tak, że $\lvert BL \rvert = 9\text{ cm}$ i $\lvert BC \rvert = 24\text{ cm}$. Rozstrzygnij, czy prosta $KL$ jest równoległa do boku $AB$, i uzasadnij odpowiedź.'
hint: 'Wspólnym wierzchołkiem ramion $CA$ i $CB$ jest wierzchołek $C$! Oblicz najpierw długość odcinka $\lvert CL \rvert$ od wierzchołka $C$, a następnie porównaj stosunki na obu ramionach.'
idea: 'Twierdzenie odwrotne do twierdzenia Talesa: jeśli punkty dzielą oba ramiona kąta w tym samym stosunku, to prosta przez te punkty jest równoległa do trzeciego boku. Ramiona $CA$ i $CB$ mają wspólny wierzchołek $C$, więc oba stosunki liczymy tak samo: odcinek przy wierzchołku $C$ przez odcinek przy boku $AB$.'
parts:
  - label: 'Ramię $CA$'
    task: '\frac{\lvert CK \rvert}{\lvert KA \rvert}'
    steps:
      - eq: '\lvert CK \rvert = 10\text{ cm}, \qquad \lvert KA \rvert = 6\text{ cm}'
        op: 'Dzielimy odcinek przy wierzchołku $C$ przez odcinek przy boku $AB$'
        why: 'Na obu ramionach odcinki muszą stać w tej samej kolejności, licząc od $C$ – inaczej porównamy różne rzeczy.'
    final: '\frac{\lvert CK \rvert}{\lvert KA \rvert} = \frac{10}{6} = \frac{5}{3}'
  - label: 'Ramię $CB$'
    task: '\frac{\lvert CL \rvert}{\lvert LB \rvert}'
    steps:
      - eq: '\lvert CL \rvert = \lvert BC \rvert - \lvert BL \rvert = 24 - 9 = 15\text{ cm}'
        note: 'Punkt $L$ leży między $C$ i $B$, więc odcinek przy wierzchołku $C$ to cały bok bez odcinka $BL$.'
        op: 'Dzielimy $\lvert CL \rvert$ przez $\lvert LB \rvert = 9\text{ cm}$'
    final: '\frac{\lvert CL \rvert}{\lvert LB \rvert} = \frac{15}{9} = \frac{5}{3}'
  - label: 'Wniosek'
    task: 'KL \parallel AB\,?'
    steps:
      - eq: '\frac{\lvert CK \rvert}{\lvert KA \rvert} = \frac{5}{3} = \frac{\lvert CL \rvert}{\lvert LB \rvert}'
        op: 'Stosujemy twierdzenie odwrotne do twierdzenia Talesa'
        why: 'Stosunki na obu ramionach są równe, punkt $K$ leży między $C$ i $A$, a punkt $L$ między $C$ i $B$ – spełnione są wszystkie założenia twierdzenia odwrotnego.'
    final: 'KL \parallel AB'
result: 'Tak – na mocy twierdzenia odwrotnego do twierdzenia Talesa prosta $KL$ jest równoległa do boku $AB$. Ten sam wynik dają całe boki: $\frac{\lvert CK \rvert}{\lvert CA \rvert} = \frac{10}{16} = \frac{5}{8}$ oraz $\frac{\lvert CL \rvert}{\lvert CB \rvert} = \frac{15}{24} = \frac{5}{8}$.'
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
