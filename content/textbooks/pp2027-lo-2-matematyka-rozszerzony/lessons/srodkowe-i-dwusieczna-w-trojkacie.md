---
title: 'Twierdzenie o środkowych i twierdzenie o dwusiecznej kąta wewnętrznego w trójkącie'
requirements: ["IV.2"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz geometryczną intuicję środka ciężkości trójkąta oraz udowodnisz, że środkowe trójkąta przecinają się w jednym punkcie i dzielą się w stosunku dwa do jednego,
  - zastosujesz własność podziału środkowych oraz podziału pola trójkąta przez środkowe do obliczania długości odcinków i pól figur,
  - udowodnisz twierdzenie o dwusiecznej kąta wewnętrznego w trójkącie za pomocą prostej równoległej i twierdzenia Talesa,
  - wyznaczysz długości odcinków, na jakie dwusieczna kąta wewnętrznego dzieli przeciwległy bok trójkąta, w zadaniach obliczeniowych i dowodowych.
keywords:
  - środkowa trójkąta
  - środek ciężkości
  - twierdzenie o środkowych
  - dwusieczna kąta wewnętrznego
  - twierdzenie o dwusiecznej
  - proporcje odcinków
  - podobieństwo trójkątów
---

## Jak wyważyć trójkątną płytę na czubku ołówka?

Wyobraź sobie, że wycinasz z jednakowo grubego kartonu dowolny trójkąt $ABC$ i chcesz utrzymać kartonową płytkę idealnie poziomo na jednym punkcie podparcia – na przykład na czubku pionowego ołówka. Gdzie dokładnie musisz przyłożyć czubek ołówka, aby trójkąt nie przechylił się na żadną ze stron?

Zacznijmy od prostszego pytania: wzdłuż jakiej prostej linii trzeba oprzeć kartonowy trójkąt na krawędzi linijki, aby lewa i prawa część miały tę samą masę? Skoro karton ma jednakową grubość, dwie części trójkąta mają równą masę wtedy, gdy mają **równe pola**. Połącz wierzchołek $C$ ze środkiem $F$ przeciwległego boku $AB$. Odcinek $CF$ dzieli trójkąt $ABC$ na dwa mniejsze trójkąty: $\triangle AFC$ oraz $\triangle BFC$.

Sprawdź pola obu tych trójkątów: podstawy $AF$ i $BF$ mają równą długość (bo punkt $F$ jest środkiem boku $AB$), a wysokość $h_C$ opuszczona z wierzchołka $C$ na prostą $AB$ jest dokładnie ta sama dla obu trójkątów. Stąd ich pola są równe:

$$
P_{\triangle AFC} = \frac{1}{2} \lvert AF \rvert \cdot h_C
$$

$$
P_{\triangle BFC} = \frac{1}{2} \lvert BF \rvert \cdot h_C
$$

Punkt równowagi całego trójkąta musi więc leżeć na odcinku $CF$. Dokładnie to samo rozumowanie dla boków $BC$ i $AC$ pokazuje, że punkt równowagi musi leżeć jednocześnie na wszystkich trzech odcinkach łączących wierzchołki ze środkami przeciwległych boków. Skoro fizyczna płyta ma jeden środek masy, wszystkie trzy takie odcinki muszą przecinać się w jednym wspólnym punkcie!

```scene
model: matematyka/srodkowe-i-dwusieczna-trojkata
title: Trójkątna płytka i jej środek ciężkości
caption: 'Przeciągaj wierzchołki $A$, $B$, $C$ – pola i długości liczą się na nowo (w umownych jednostkach). Suwak prowadzi od jednej środkowej do dowodu podziału $2 : 1$.'
height: 440
params: { tryb: srodkowe, trojkat: dowolny, etap: 1 }
controls:
  - { id: etap, label: 'Etap: 1 środkowa → 3 → 2 : 1 → pola → dowód', type: slider, min: 1, max: 5, step: 1, value: 1 }
steps:
  - title: Jedna środkowa, dwie równe połowy
    text: 'Środkowa $CF$ dzieli trójkąt na dwa trójkąty o równych podstawach $AF = FB$ i tej samej wysokości z wierzchołka $C$ – ich pola są równe. Przeciągnij wierzchołek i sprawdź.'
    focus: pola
    state: { etap: 1 }
  - title: Trzy środkowe, jeden punkt
    text: 'Każda środkowa dzieli płytkę na pół, więc punkt podparcia leży na każdej z nich. Wszystkie trzy przecinają się w jednym punkcie $S$ – środku ciężkości.'
    focus: srodek-ciezkosci
    state: { etap: 2 }
  - title: 'Podział 2 : 1'
    text: 'Kropki dzielą każdą środkową na trzy równe kawałki. Punkt $S$ leży zawsze na drugiej kropce od wierzchołka: dwa kawałki od wierzchołka, jeden od boku.'
    focus: podzial
    state: { etap: 3 }
  - title: 'Dlaczego akurat 2 : 1?'
    text: 'Odcinek $ED$ łączy środki boków, więc $ED \parallel AB$ i $|ED| = \frac{1}{2}|AB|$. Trójkąty $SAB$ i $SDE$ są podobne (kąty naprzemianległe) w skali $2$ – stąd $|SA| = 2|SD|$.'
    focus: dowod
    state: { etap: 5 }
parts:
  - id: trojkat
    name: Trójkąt ABC
    text: 'Płytka o jednakowej grubości – wierzchołki można przeciągać.'
  - id: srodkowe
    name: Środkowe
    text: 'Odcinki od wierzchołka do środka przeciwległego boku. Kreski oznaczają równe połówki boków.'
  - id: srodek-ciezkosci
    name: Środek ciężkości S
    text: 'Wspólny punkt trzech środkowych.'
  - id: podzial
    name: 'Podział 2 : 1'
    text: 'Każda środkowa pocięta na trzy równe części.'
  - id: pola
    name: Pola
    text: 'Pola trójkątów, na które dzielą płytkę środkowe.'
  - id: dowod
    name: ED ∥ AB
    text: 'Odcinek łączący środki boków i dwa trójkąty podobne w skali $2$.'
  - id: obliczenia
    name: Obliczenia
    text: 'Długości i pola liczone z bieżącego rysunku.'
```

A teraz zmieńmy eksperyment. Wyobraź sobie trójkątny plac $ABC$, którego dwa boki przy narożniku $C$ mają długości $\lvert AC \rvert = 60\ \text{m}$ oraz $\lvert BC \rvert = 90\ \text{m}$, a naprzeciwległy bok ma długość $\lvert AB \rvert = 100\ \text{m}$. Z narożnika $C$ wytyczasz prostą ścieżkę $CD$, która dzieli kąt $\sphericalangle ACB$ dokładnie na pół. Czy ścieżka $CD$ trafi w środek boku $AB$ (czyli po $50\ \text{m}$ od obu narożników)? Nie! Ponieważ bok $BC$ jest dłuższy niż bok $AC$, ścieżka trafia bliżej narożnika $A$ niż narożnika $B$: wyznacza odcinki $\lvert AD \rvert = 40\ \text{m}$ oraz $\lvert BD \rvert = 60\ \text{m}$. Zwróć uwagę na ich stosunek: $40 : 60 = 2 : 3$ – dokładnie taki sam jak stosunek sąsiednich boków $60 : 90 = 2 : 3$. W tej lekcji udowodnimy obie te zadziwiające własności dla każdego trójkąta.

```recap
title: 'Zanim zaczniesz – przypomnij sobie narzędzia z planimetrii'
prompt: 'Dzisiejsze dowody opierają się na podobieństwie trójkątów, rachunku kątów i twierdzeniu Talesa. Otwórz wybraną kartę, jeśli chcesz odświeżyć podstawy.'
tabs:
  - label: 'Trójkąty podobne (cecha KK)'
    text: 'Dwa trójkąty są podobne, gdy mają dwie pary równych kątów (cecha **kąt–kąt**). W trójkątach podobnych stosunki długości odpowiednich boków leżących naprzeciwko równych kątów są sobie równe.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-iv-1
    linkLabel: 'Otwórz lekcję o trójkątach podobnych'
  - label: 'Jak budować dowód geometryczny?'
    text: 'Gdy chcesz udowodnić proporcję lub równość iloczynów odcinków, szukaj równych kątów przy prostych równoległych (kąty odpowiadające i naprzemianległe wewnętrzne), aby wskazać parę trójkątów podobnych.'
    link: /lekcja/pp2027-lo-4-matematyka-podstawowy/jak-pisac-uzasadnienia-i-dowody
    linkLabel: 'Otwórz lekcję o uzasadnianiu i dowodach'
  - label: 'Jak to się łączy z dzisiejszym tematem?'
    text: 'Na poziomie podstawowym podobieństwo trójkątów służyło głównie do obliczania brakującego boku z gotowej figury. Dzisiaj użyjesz podobieństwa oraz twierdzenia Talesa jako narzędzia dowodowego: samodzielnie wyprowadzisz dwie klasyczne proporcje dla środkowych i dla dwusiecznej kąta wewnętrznego.'
```

## Środkowe w trójkącie – skąd bierze się stosunek dwa do jednego?

Zanim przejdziemy do dowodu, ustalmy precyzyjne nazewnictwo oraz konkretny przykład liczbowy.

```callout
kind: definicja
title: 'Środkowa trójkąta i twierdzenie o środkowych'
text: |
  **Środkową trójkąta** nazywamy odcinek łączący wierzchołek trójkąta ze środkiem przeciwległego boku. Każdy trójkąt ma dokładnie trzy środkowe.

  **Twierdzenie o środkowych w trójkącie:** Wszystkie trzy środkowe dowolnego trójkąta przecinają się w jednym punkcie $S$, nazywanym **środkiem ciężkości trójkąta**. Punkt $S$ dzieli każdą środkową w stosunku $2 : 1$, licząc od wierzchołka trójkąta.
```

Co dokładnie oznacza podział w stosunku $2 : 1$ licząc od wierzchołka? Sprawdźmy to na konkretnej liczbie. Załóżmy, że w trójkącie $ABC$ środkowa $AD$ (łącząca wierzchołek $A$ ze środkiem $D$ boku $BC$) ma długość $\lvert AD \rvert = 12\ \text{cm}$. Podział w stosunku $2 : 1$ oznacza, że środek ciężkości $S$ dzieli odcinek $AD$ na $2 + 1 = 3$ równe części, z których każda ma długość $12 : 3 = 4\ \text{cm}$.

- Odcinek $AS$ (od wierzchołka $A$ do środka ciężkości $S$) obejmuje **dwie** części, więc ma długość $\lvert AS \rvert = \frac{2}{3} \lvert AD \rvert$, czyli dokładnie $8\ \text{cm}$.
- Odcinek $SD$ (od środka ciężkości $S$ do środka boku $D$) obejmuje **jedną** część, więc ma długość $\lvert SD \rvert = \frac{1}{3} \lvert AD \rvert$, czyli dokładnie $4\ \text{cm}$.

Sprawdzenie zgadza się bez zastrzeżeń: suma długości wynosi $8\ \text{cm} + 4\ \text{cm} = 12\ \text{cm}$, a odcinek $AS$ jest dokładnie dwa razy dłuższy od odcinka $SD$. Dlaczego jednak taka zależność działa w **każdym** trójkącie – nawet bardzo wąskim lub rozwartokątnym? Kluczem do dowodu jest odcinek $ED$ łączący środki dwóch boków trójkąta.

```text
               C
              / \
             /   \
            E-----D     (E: srodek AC, D: srodek BC, ED || AB)
           / \   / \
          /   \ /   \
         /     S     \  (S: punkt przeciecia srodkowych AD i BE)
        /    /   \    \
       /   /       \   \
      A-----------------B
```

Przyjrzyj się rysunkowi powyżej. Wykorzystamy odcinek $ED$, twierdzenie odwrotne do twierdzenia Talesa oraz podobieństwo trójkątów $\triangle SAB$ i $\triangle SDE$, aby udowodnić twierdzenie krok po kroku.

```derivation
title: 'Dowód twierdzenia o środkowych w trójkącie'
intro: 'W dowolnym trójkącie $ABC$ oznaczamy przez $D$ środek boku $BC$, przez $E$ środek boku $AC$, a przez $S$ punkt przecięcia środkowych $AD$ i $BE$.'
steps:
  - label: 'Krok 1 – Położenie punktów E i D na bokach kąta przy wierzchołku C'
    text: 'Ponieważ punkt $E$ jest środkiem boku $AC$, a punkt $D$ jest środkiem boku $BC$, oba odcinki $CE$ i $CD$ stanowią dokładnie połowę odpowiednich boków trójkąta $ABC$.'
    eq: '\frac{\lvert CE \rvert}{\lvert CA \rvert} = \frac{\lvert CD \rvert}{\lvert CB \rvert} = \frac{1}{2}'
    op: 'Stosujemy twierdzenie odwrotne do twierdzenia Talesa w kącie $\sphericalangle ACB$'
    why: 'Punkty $E$ i $D$ leżą na ramionach kąta $\sphericalangle ACB$ i wyznaczają proporcjonalne odcinki od wierzchołka $C$, więc prosta $ED$ musi być równoległa do prostej $AB$.'
  - label: 'Krok 2 – Równoległość oraz długość odcinka ED'
    text: 'Z równoległości prostych $ED \parallel AB$ wynika podobieństwo trójkątów $\triangle CED \sim \triangle CAB$ w skali $\frac{1}{2}$ (mają wspólny kąt przy wierzchołku $C$ oraz równe kąty odpowiadające przy wierzchołkach $E$ i $A$).'
    eq: 'ED \parallel AB \quad \text{oraz} \quad \frac{\lvert AB \rvert}{\lvert ED \rvert} = 2'
    op: 'Wskazujemy równe kąty naprzemianległe wewnętrzne w trójkątach $\triangle SAB$ i $\triangle SDE$'
    why: 'Odcinki $AD$ i $BE$ przecinają parę prostych równoległych $AB$ i $ED$, dzięki czemu dostajemy dwie pary równych kątów naprzemianległych wewnętrznych: $\lvert \sphericalangle SAB \rvert = \lvert \sphericalangle SDE \rvert$ oraz $\lvert \sphericalangle SBA \rvert = \lvert \sphericalangle SED \rvert$.'
  - label: 'Krok 3 – Podobieństwo trójkątów SAB i SDE'
    text: 'Na mocy cechy podobieństwa kąt–kąt (KK) trójkąt $\triangle SAB$ jest podobny do trójkąta $\triangle SDE$ (wierzchołkowi $S$ odpowiada $S$, wierzchołkowi $A$ odpowiada $D$, a wierzchołkowi $B$ odpowiada $E$).'
    eq: '\triangle SAB \sim \triangle SDE'
    op: 'Zapisujemy równość stosunków odpowiednich boków w trójkątach podobnych'
    why: 'W trójkątach podobnych stosunek boków leżących naprzeciwko równych kątów jest stały – bokowi $SA$ odpowiada bok $SD$, bokowi $SB$ odpowiada bok $SE$, a bokowi $AB$ odpowiada bok $ED$.'
  - label: 'Krok 4 – Proporcja długości części środkowych'
    eq: '\frac{\lvert SA \rvert}{\lvert SD \rvert} = \frac{\lvert SB \rvert}{\lvert SE \rvert} = \frac{\lvert AB \rvert}{\lvert ED \rvert}'
    op: 'Podstawiamy stosunek $\frac{\lvert AB \rvert}{\lvert ED \rvert} = 2$ wyznaczony w kroku 2'
    why: 'Zastąpienie ilorazu $\frac{\lvert AB \rvert}{\lvert ED \rvert}$ liczbą $2$ daje bezpośredni stosunek podziału obu środkowych.'
  - label: 'Krok 5 – Stosunek podziału obu środkowych'
    eq: '\frac{\lvert SA \rvert}{\lvert SD \rvert} = \frac{\lvert SB \rvert}{\lvert SE \rvert} = \frac{2}{1}'
result: 'Środkowe $AD$ i $BE$ dzielą się w punkcie przecięcia $S$ w stosunku $2 : 1$, licząc od wierzchołków $A$ i $B$. Powtarzając dokładnie to samo rozumowanie dla środkowych $AD$ i $CF$, otrzymujemy, że trzecia środkowa $CF$ przecina odcinek $AD$ w jedynym punkcie dzielącym ten odcinek w stosunku $2 : 1$ od wierzchołka $A$ – czyli dokładnie w punkcie $S$. Wszystkie trzy środkowe spotykają się więc w jednym punkcie $S$.'
```

Zauważ, jak elegancka jest końcówka tego dowodu: nie trzeba konstruować niczego dodatkowego dla trzeciej środkowej $CF$. Na odcinku $AD$ istnieje tylko **jeden** punkt dzielący ten odcinek w stosunku $2 : 1$ od wierzchołka $A$, więc środkowa $CF$ musi trafić dokładnie w punkt $S$.

## Podział pola trójkąta przez środkowe i przykład obliczeniowy

Z twierdzenia o środkowych wynika jeszcze jedna niezwykle użyteczna własność pól, która w zadaniach pozwala błyskawicznie przeskoczyć od małego fragmentu figury do pola całego trójkąta.

```callout
kind: zapamietaj
title: 'Sześć małych trójkątów o równych polach'
text: |
  Trzy środkowe $AD$, $BE$ i $CF$ dzielą dowolny trójkąt $ABC$ na **sześć** mniejszych trójkątów (spotykających się w środku ciężkości $S$), które mają **dokładnie równe pola** – każdy z nich ma pole równe $\frac{1}{6} P_{\triangle ABC}$.

  Skąd bierze się ten fakt? Środkowa $AD$ dzieli cały trójkąt $ABC$ na dwa trójkąty $\triangle ABD$ i $\triangle ACD$ o polach po $\frac{1}{2} P_{\triangle ABC}$. W trójkącie $\triangle ABD$ odcinek $BS$ dzieli bok $AD$ w stosunku $\lvert AS \rvert : \lvert SD \rvert = 2 : 1$, więc oba podtrójkąty (mające tę samą wysokość z wierzchołka $B$) dzielą pole $\triangle ABD$ w stosunku $2 : 1$: trójkąt $\triangle SBD$ otrzymuje $\frac{1}{3} \cdot \frac{1}{2} P_{\triangle ABC} = \frac{1}{6} P_{\triangle ABC}$, a trójkąt $\triangle SAB$ otrzymuje $\frac{2}{3} \cdot \frac{1}{2} P_{\triangle ABC} = \frac{1}{3} P_{\triangle ABC}$. Odcinek $SF$ łączy wierzchołek $S$ ze środkiem $F$ boku $AB$, więc dzieli trójkąt $\triangle SAB$ po równo na dwa trójkąty po $\frac{1}{6} P_{\triangle ABC}$. Analogicznie rozkładają się pozostałe trzy trójkąty.
```

Zobaczmy, jak twierdzenie o środkowych i podział pola współpracują w zadaniu typowym dla poziomu rozszerzonego.

```scene
model: matematyka/srodkowe-i-dwusieczna-trojkata
title: Sześć trójkątów o równych polach
caption: 'Trójkąt z przykładu 1: środkowe $AD = 9$ cm i $BE = 12$ cm przecinają się pod kątem prostym. Suwakiem przełączasz widok: podział $2 : 1$ albo sześć małych trójkątów. Wierzchołki można przeciągać – wtedy kąt przestaje być prosty, ale równe pola zostają.'
height: 440
params: { tryb: srodkowe, trojkat: prostopadle, etap: 3 }
controls:
  - { id: etap, label: 'Widok: 3 – podział 2 : 1, 4 – sześć pól', type: slider, min: 3, max: 4, step: 1, value: 3 }
steps:
  - title: Kawałki środkowych przy wierzchołkach
    text: '$S$ odcina od wierzchołków po dwie trzecie środkowych: $|AS| = \frac{2}{3} \cdot 9 = 6$ cm, a $|BS| = \frac{2}{3} \cdot 12 = 8$ cm. Trójkąt $ASB$ jest prostokątny, więc $|AB| = 10$ cm.'
    focus: podzial
    state: { etap: 3 }
  - title: Sześć równych kawałków
    text: 'Trzy środkowe tną trójkąt na sześć trójkątów o tym samym polu. Trójkąt $ASB$ to dwa z nich, czyli $\frac{1}{3}$ całości – stąd pole $ABC$ to $3 \cdot 24 = 72$ cm².'
    focus: pola
    state: { etap: 4 }
  - title: Twoja kolej
    text: 'Przeciągnij dowolny wierzchołek. Pola małych trójkątów zmieniają się, ale zawsze wszystkie sześć jest równych.'
    state: { etap: 4 }
parts:
  - id: trojkat
    name: Trójkąt ABC
    text: 'Trójkąt, w którym środkowe z $A$ i $B$ są prostopadłe.'
  - id: srodkowe
    name: Środkowe
    text: 'Trzy środkowe przecinające się w $S$.'
  - id: srodek-ciezkosci
    name: Środek ciężkości S
    text: 'Dzieli każdą środkową w stosunku $2 : 1$ od wierzchołka.'
  - id: podzial
    name: 'Podział 2 : 1'
    text: 'Dwa kawałki od wierzchołka, jeden od boku.'
  - id: pola
    name: Sześć pól
    text: 'Każdy mały trójkąt ma pole $\frac{1}{6}$ pola trójkąta $ABC$.'
  - id: obliczenia
    name: Obliczenia
    text: 'Długości i pola liczone z rysunku.'
```

```derivation
title: 'Przykład 1: Środkowe przecinające się pod kątem prostym'
intro: 'W trójkącie $ABC$ środkowe $AD$ i $BE$ przecinają się w punkcie $S$ pod kątem prostym. Długości tych środkowych wynoszą $\lvert AD \rvert = 9\ \text{cm}$ oraz $\lvert BE \rvert = 12\ \text{cm}$. Oblicz długość boku $AB$ oraz pole trójkąta $ABC$.'
steps:
  - label: 'Krok 1 – Długości odcinków AS i BS od wierzchołków do środka ciężkości'
    text: 'Punkt $S$ dzieli każdą środkową w stosunku $2 : 1$ od wierzchołka, więc odcinki $AS$ i $BS$ stanowią po $\frac{2}{3}$ długości swoich środkowych.'
    eq: '\lvert AS \rvert = \frac{2}{3} \cdot 9\ \text{cm} = 6\ \text{cm}'
    op: 'Analogicznie obliczamy długość odcinka $BS$ ze środkowej $BE$'
    why: 'Odcinki $AS$ i $BS$ są przyprostokątnymi trójkąta prostokątnego $\triangle ASB$, z którego wyznaczymy przeciwprostokątną $AB$.'
  - label: 'Krok 2 – Długość drugiej przyprostokątnej trójkąta ASB'
    eq: '\lvert BS \rvert = \frac{2}{3} \cdot 12\ \text{cm} = 8\ \text{cm}'
    op: 'Stosujemy twierdzenie Pitagorasa w trójkącie prostokątnym $\triangle ASB$'
    why: 'Z treści zadania środkowe $AD$ i $BE$ są prostopadłe, więc kąt $\sphericalangle ASB$ ma miarę $90^\circ$, a bok $AB$ leży naprzeciwko kąta prostego.'
  - label: 'Krok 3 – Wyznaczenie kwadratu długości boku AB'
    eq: '\lvert AB \rvert^2 = 6^2 + 8^2'
    op: 'Obliczamy sumę kwadratów po prawej stronie równania'
    why: 'Suma kwadratów $36 + 64$ wynosi dokładnie $100$, co jest pełnym kwadratem liczby $10$.'
  - eq: '\lvert AB \rvert^2 = 100'
    op: 'Wyciągamy pierwiastek dodatni z obu stron równania'
    why: 'Długość boku trójkąta jest zawsze liczbą dodatnią.'
  - label: 'Krok 4 – Obliczenie długości boku AB'
    eq: '\lvert AB \rvert = \sqrt{100}\ \text{cm} = 10\ \text{cm}'
    note: 'Wybieramy wyłącznie pierwiastek dodatni, ponieważ długość boku $AB$ jest liczbą dodatnią.'
    op: 'Obliczamy pole trójkąta prostokątnego $\triangle ASB$'
    why: 'Znamy obie przyprostokątne trójkąta $\triangle ASB$, a pole trójkąta $\triangle ASB$ stanowi dokładnie jedną trzecią pola całego trójkąta $ABC$.'
  - label: 'Krok 5 – Pole trójkąta ASB'
    eq: 'P_{\triangle ASB} = \frac{1}{2} \cdot 6 \cdot 8\ \text{cm}^2 = 24\ \text{cm}^2'
    op: 'Mnożymy pole trójkąta $\triangle ASB$ przez $3$'
    why: 'Trójkąt $\triangle ASB$ składa się z dwóch spośród sześciu małych trójkątów o równych polach, czyli jego pole wynosi $\frac{2}{6} = \frac{1}{3}$ pola trójkąta $ABC$.'
  - label: 'Krok 6 – Pole całego trójkąta ABC'
    eq: 'P_{\triangle ABC} = 3 \cdot 24\ \text{cm}^2 = 72\ \text{cm}^2'
result: 'Bok $AB$ ma długość $10\ \text{cm}$, a pole trójkąta $ABC$ wynosi $72\ \text{cm}^2$.'
```

Zwróć uwagę na niezależne sprawdzenie wyniku dla pola: w trójkącie $\triangle ABD$ odcinek $BS$ jest wysokością opuszczoną na bok $AD$ (ponieważ $BE \perp AD$), więc pole $\triangle ABD$ wynosi $\frac{1}{2} \cdot 9 \cdot 8$, czyli $36\ \text{cm}^2$. Ponieważ środkowa $AD$ dzieli pole trójkąta $ABC$ na dwie równe połowy, otrzymujemy $P_{\triangle ABC} = 72\ \text{cm}^2$. Dwie różne drogi dają dokładnie ten sam wynik!

## Twierdzenie o dwusiecznej kąta wewnętrznego w trójkącie

Środkowa pomaga wtedy, gdy w zadaniu mamy środek boku. Często jednak warunek w zadaniu nie dotyczy równego podziału boku, lecz równego podziału **kąta** – pojawia się **dwusieczna kąta wewnętrznego**. Bez specjalnego twierdzenia musielibyśmy znać miarę tego kąta w stopniach i sięgać po trygonometrię. Twierdzenie o dwusiecznej usuwa to ograniczenie: zamienia warunek równości kątów bezpośrednio na czystą proporcję długości boków.

```scene
model: matematyka/srodkowe-i-dwusieczna-trojkata
title: Gdzie dwusieczna trafia w bok?
caption: 'Plac $ABC$ ze wstępu: $AB = 100$ m. Suwakami zmieniasz boki przy narożniku $C$. Zielone łuki to dwa równe kąty, kółko $M$ – środek boku $AB$.'
height: 440
params: { tryb: dwusieczna, ac: 60, bc: 90, ab: 100, jedn: m, srodek: true, dowod: 0 }
controls:
  - { id: ac, label: 'Bok AC', type: slider, min: 30, max: 120, step: 5, value: 60 }
  - { id: bc, label: 'Bok BC', type: slider, min: 30, max: 120, step: 5, value: 90 }
  - { id: dowod, label: 'Dowód: krok', type: slider, min: 0, max: 3, step: 1, value: 0 }
steps:
  - title: Ścieżka nie trafia w środek
    text: 'Dwusieczna kąta $C$ trafia w bok $AB$ w punkcie $D$: $AD = 40$ m, $BD = 60$ m – o $10$ m od środka $M$, bliżej krótszego boku $AC$.'
    focus: odcinki
    state: { ac: 60, bc: 90, dowod: 0, srodek: true }
  - title: Stosunek kawałków = stosunek boków
    text: '$40 : 60 = 2 : 3$ i $60 : 90 = 2 : 3$. Dłuższy kawałek przylega do dłuższego boku. Zmień suwakami $AC$ i $BC$ – proporcja $AD : BD = AC : BC$ zostaje.'
    focus: obliczenia
    state: { ac: 60, bc: 90, dowod: 0, srodek: true }
  - title: 'Dowód, krok 1: prosta równoległa'
    text: 'Przez $B$ prowadzimy prostą równoległą do $CD$. Przecina przedłużenie boku $AC$ w punkcie $E$.'
    focus: dowod
    state: { ac: 60, bc: 90, dowod: 1, srodek: false }
  - title: 'Krok 2: trójkąt równoramienny'
    text: 'Kąt przy $E$ jest odpowiadający, a kąt przy $B$ – naprzemianległy do połówki kąta $C$. Oba mają miarę $\alpha$, więc trójkąt $CBE$ jest równoramienny: $|CE| = |BC| = 90$ m.'
    focus: dowod
    state: { ac: 60, bc: 90, dowod: 2, srodek: false }
  - title: 'Krok 3: Tales w kącie A'
    text: 'Proste $CD \parallel BE$ tną ramiona kąta $A$, więc $AD : DB = AC : CE = AC : BC$.'
    focus: obliczenia
    state: { ac: 60, bc: 90, dowod: 3, srodek: false }
parts:
  - id: trojkat
    name: Boki przy wierzchołku C
    text: 'Boki $AC$ i $BC$, między którymi leży dzielony kąt.'
  - id: dwusieczna
    name: Dwusieczna CD
    text: 'Dzieli kąt $C$ na dwa równe kąty.'
  - id: katy
    name: Dwa równe kąty
    text: 'Połówki kąta $ACB$.'
  - id: odcinki
    name: Odcinki AD i BD
    text: 'Kawałki boku $AB$ – w tym samym stosunku co boki $AC$ i $BC$.'
  - id: srodek
    name: Środek M boku AB
    text: 'Środek boku – dla porównania z punktem $D$.'
  - id: dowod
    name: Konstrukcja z dowodu
    text: 'Prosta przez $B$ równoległa do $CD$ i trójkąt równoramienny $CBE$.'
  - id: obliczenia
    name: Proporcja
    text: 'Stosunek kawałków boku $AB$ i długości liczone z boków trójkąta.'
```

```callout
kind: definicja
title: 'Twierdzenie o dwusiecznej kąta wewnętrznego w trójkącie'
text: |
  Dwusieczna kąta wewnętrznego w trójkącie dzieli przeciwległy bok na dwa odcinki, których stosunek długości jest równy stosunkowi długości pozostałych dwóch boków trójkąta.

  Jeśli w trójkącie $ABC$ dwusieczna kąta $\sphericalangle ACB$ przecina bok $AB$ w punkcie $D$, to zachodzi proporcja:

  $$
  \frac{\lvert AD \rvert}{\lvert BD \rvert} = \frac{\lvert AC \rvert}{\lvert BC \rvert}
  $$
```

```callout
kind: uwaga
title: 'Pilnuj zasady sąsiedztwa w proporcji!'
text: |
  Najczęstsza pomyłka przy stosowaniu twierdzenia o dwusiecznej polega na odwróceniu jednego z ułamków. Jak nigdy się nie pomylić? Trzymaj się zasady wspólnego wierzchołka:
  - odcinek $AD$ oraz bok $AC$ spotykają się w wierzchołku $A$ – oba wpisuj **w licznikach**,
  - odcinek $BD$ oraz bok $BC$ spotykają się w wierzchołku $B$ – oba wpisuj **w mianownikach**.

  Intuicyjny test kontrolny: dłuższy odcinek na boku $AB$ zawsze przylega do dłuższego z boków $AC$ i $BC$.
```

Dlaczego ta proporcja jest prawdziwa w każdym trójkącie? W dowodzie zastosujemy piękny, klasyczny pomysł konstrukcyjny: **dorysujemy przez wierzchołek $B$ prostą równoległą do dwusiecznej $CD$**, aż przetnie przedłużenie boku $AC$ w nowym punkcie $E$. Po co taki zabieg? Ponieważ prosta równoległa pozwala natychmiast uruchomić twierdzenie Talesa!

```text
                       E
                      /|
                     / |
                    /  |
                   C   |   (BE || CD)
                  /|\  |
                 / | \ |
                /  |  \|
               A---D---B
```

Prześledź na rysunku powyżej, jak równoległość $CD \parallel BE$ przerzuca równe kąty przy wierzchołku $C$ na kąty trójkąta $\triangle CBE$, zamieniając trójkąt $\triangle CBE$ w trójkąt równoramienny.

```derivation
title: 'Dowód twierdzenia o dwusiecznej kąta wewnętrznego'
intro: 'W trójkącie $ABC$ odcinek $CD$ jest dwusieczną kąta $\sphericalangle ACB$ ($D \in AB$). Przez wierzchołek $B$ prowadzimy prostą równoległą do $CD$, która przecina przedłużenie boku $AC$ poza punkt $C$ w punkcie $E$.'
steps:
  - label: 'Krok 1 – Oznaczenie równych kątów przy wierzchołku C'
    text: 'Ponieważ odcinek $CD$ jest dwusieczną kąta $\sphericalangle ACB$, dzieli ten kąt na dwie równe części o mierze $\alpha$.'
    eq: '\lvert \sphericalangle ACD \rvert = \lvert \sphericalangle BCD \rvert = \alpha'
    op: 'Przenosimy kąt $\sphericalangle ACD$ wzdłuż poprzecznej $AE$ przy prostych równoległych $CD \parallel BE$'
    why: 'Prosta $AE$ przecina proste równoległe $CD$ i $BE$, więc kąty odpowiadające $\sphericalangle ACD$ oraz $\sphericalangle CEB$ mają równe miary.'
  - label: 'Krok 2 – Miara kąta CEB'
    eq: '\lvert \sphericalangle CEB \rvert = \alpha'
    op: 'Przenosimy kąt $\sphericalangle BCD$ wzdłuż poprzecznej $BC$ przy tych samych prostych równoległych'
    why: 'Odcinek $BC$ jest drugą poprzeczną przecinającą proste równoległe $CD$ i $BE$, więc kąty naprzemianległe wewnętrzne $\sphericalangle BCD$ oraz $\sphericalangle CBE$ są równe.'
  - label: 'Krok 3 – Miara kąta CBE'
    eq: '\lvert \sphericalangle CBE \rvert = \alpha'
    op: 'Wyciągamy wniosek o bokach trójkąta $\triangle CBE$'
    why: 'W trójkącie $\triangle CBE$ oba kąty przy boku $BE$ mają tę samą miarę $\alpha$, więc trójkąt $\triangle CBE$ jest równoramienny, a boki $CE$ i $BC$ leżące naprzeciwko tych kątów mają równe długości.'
  - label: 'Krok 4 – Równość ramion trójkąta pomocniczego CBE'
    eq: '\lvert CE \rvert = \lvert BC \rvert'
    op: 'Stosujemy twierdzenie Talesa w kącie $\sphericalangle BAE$ dla prostych równoległych $CD \parallel BE$'
    why: 'Ramiona kąta $\sphericalangle BAE$ (półproste $AE$ i $AB$) zostały przecięte dwiema prostymi równoległymi $CD$ i $BE$, więc stosunki odpowiednich odcinków na obu ramionach są równe.'
  - label: 'Krok 5 – Proporcja z twierdzenia Talesa'
    eq: '\frac{\lvert AD \rvert}{\lvert BD \rvert} = \frac{\lvert AC \rvert}{\lvert CE \rvert}'
    op: 'Podstawiamy $\lvert CE \rvert = \lvert BC \rvert$ z kroku 4'
    why: 'Eliminujemy pomocniczy punkt $E$ spoza trójkąta $ABC$ i wyrażamy proporcję wyłącznie za pomocą boków oraz odcinków należących do trójkąta $ABC$.'
  - label: 'Krok 6 – Teza twierdzenia o dwusiecznej'
    eq: '\frac{\lvert AD \rvert}{\lvert BD \rvert} = \frac{\lvert AC \rvert}{\lvert BC \rvert}'
result: 'Twierdzenie o dwusiecznej kąta wewnętrznego zostało udowodnione dla dowolnego trójkąta $ABC$.'
```

## Jak stosować twierdzenie o dwusiecznej w obliczeniach?

Zobaczmy teraz na konkretnym przykładzie, jak zapisać niewiadomą na dzielonym boku oraz jak błyskawicznie wyznaczyć stosunek pól trójkątów wyznaczonych przez dwusieczną.

```derivation
title: 'Przykład 2: Długości odcinków i stosunek pól wyznaczonych przez dwusieczną'
intro: 'W trójkącie $ABC$ boki mają długości $\lvert AC \rvert = 10\ \text{cm}$, $\lvert BC \rvert = 15\ \text{cm}$ oraz $\lvert AB \rvert = 20\ \text{cm}$. Dwusieczna kąta $\sphericalangle ACB$ przecina bok $AB$ w punkcie $D$. Oblicz długości odcinków $AD$ i $BD$ oraz stosunek pól $\frac{P_{\triangle ACD}}{P_{\triangle BCD}}$.'
steps:
  - label: 'Krok 1 – Zapisanie proporcji z twierdzenia o dwusiecznej'
    text: 'Oznaczamy szukaną długość odcinka $AD$ przez $x$ (gdzie $0 < x < 20$). Ponieważ cały bok $AB$ ma długość $20\ \text{cm}$, drugi odcinek ma długość $\lvert BD \rvert = 20 - x$.'
    eq: '\frac{x}{20 - x} = \frac{10}{15}'
    op: 'Skracamy ułamek po prawej stronie przez $5$'
    why: 'Mniejsze liczby w proporcji upraszczają dalsze rachunki i zmniejszają ryzyko błędu.'
  - label: 'Krok 2 – Uproszczona proporcja'
    eq: '\frac{x}{20 - x} = \frac{2}{3}'
    op: 'Mnożymy równanie na krzyż (obie strony przez $3(20 - x)$)'
    why: 'Dla $x \in (0, 20)$ mianownik $20 - x$ jest liczbą dodatnią, więc mnożenie na krzyż jest przejściem równoważnym i usuwa ułamki.'
  - label: 'Krok 3 – Równanie liniowe z niewiadomą x'
    eq: '3x = 2(20 - x)'
    op: 'Opuszczamy nawias po prawej stronie równania'
    why: 'Wymnażamy iloczyn $2(20 - x)$ przed przeniesieniem wyrazu z niewiadomą $x$.'
  - eq: '3x = 40 - 2x'
    op: 'Przenosimy wyraz $-2x$ na lewą stronę równania'
    why: 'Grupujemy wszystkie składniki zawierające niewiadomą $x$ po lewej stronie.'
  - label: 'Krok 4 – Wyznaczenie niewiadomej x'
    eq: '5x = 40'
    op: 'Dzielimy obie strony równania przez $5$'
    why: 'Otrzymujemy długość odcinka $AD$, a następnie przez odejmowanie długość odcinka $BD$.'
  - label: 'Krok 5 – Długości obu odcinków na boku AB'
    eq: '\lvert AD \rvert = 8\ \text{cm} \quad \text{oraz} \quad \lvert BD \rvert = 12\ \text{cm}'
    op: 'Wyznaczamy stosunek pól trójkątów $\triangle ACD$ i $\triangle BCD$'
    why: 'Oba trójkąty mają tę samą wysokość $h_C$ opuszczoną z wierzchołka $C$ na prostą $AB$, więc stosunek ich pól jest równy stosunkowi długości podstaw $AD$ i $BD$.'
  - label: 'Krok 6 – Zapisanie stosunku pól z użyciem wspólnej wysokości'
    eq: '\frac{P_{\triangle ACD}}{P_{\triangle BCD}} = \frac{\frac{1}{2} \lvert AD \rvert \cdot h_C}{\frac{1}{2} \lvert BD \rvert \cdot h_C}'
    op: 'Skracamy $\frac{1}{2}$ oraz dodatnią wysokość $h_C$, podstawiamy $\lvert AD \rvert = 8\ \text{cm}$ i $\lvert BD \rvert = 12\ \text{cm}$ oraz skracamy ułamek przez $4$'
    why: 'Wspólna wysokość $h_C$ jest dodatnia, więc znika z licznika i mianownika, a ułamek $\frac{8}{12}$ upraszcza się dokładnie do $\frac{2}{3}$.'
  - label: 'Krok 7 – Ostateczny stosunek pól obu trójkątów'
    eq: '\frac{P_{\triangle ACD}}{P_{\triangle BCD}} = \frac{2}{3}'
result: 'Dwusieczna dzieli bok $AB$ na odcinki $\lvert AD \rvert = 8\ \text{cm}$ oraz $\lvert BD \rvert = 12\ \text{cm}$, a stosunek pól $\frac{P_{\triangle ACD}}{P_{\triangle BCD}}$ wynosi $\frac{2}{3}$ (dokładnie tyle samo, ile stosunek sąsiednich boków $AC$ i $BC$).'
```

Aby nigdy nie pomylić własności środkowej z własnością dwusiecznej, uporządkuj cztery kluczowe fakty w krótkim ćwiczeniu dopasowywania.

```match
title: 'Środkowa czy dwusieczna? Dopasuj pojęcie do własności'
task: 'Połącz każdy obiekt geometryczny z lewej kolumny z jego dokładną własnością po prawej.'
pairs:
  - left: 'Środkowa $CD$ w trójkącie $ABC$'
    right: 'Dzieli bok $AB$ na dwa równe odcinki oraz dzieli pole trójkąta $ABC$ na dwie równe połowy.'
  - left: 'Środek ciężkości $S$ trójkąta $ABC$'
    right: 'Dzieli każdą środkową w stosunku $2 : 1$, licząc od wierzchołka trójkąta.'
  - left: 'Dwusieczna $CD$ kąta $\sphericalangle ACB$'
    right: 'Dzieli bok $AB$ na odcinki spełniające proporcję $\frac{\lvert AD \rvert}{\lvert BD \rvert} = \frac{\lvert AC \rvert}{\lvert BC \rvert}$.'
  - left: 'Wszystkie trzy środkowe trójkąta $ABC$ razem'
    right: 'Dzielą cały trójkąt na sześć mniejszych trójkątów o równych polach.'
```

## Zadania do samodzielnego rozwiązania

Rozwiąż poniższe trzy zadania na kartce, zanim otworzysz pełne przekształcenia krok po kroku. Jeśli utkniesz, skorzystaj najpierw z podpowiedzi.

```reveal
title: 'Zadanie 1: Środkowa do przeciwprostokątnej i środek ciężkości'
prompt: 'W trójkącie prostokątnym $ABC$ o kącie prostym przy wierzchołku $C$ przyprostokątne mają długości $\lvert AC \rvert = 6\ \text{cm}$ oraz $\lvert BC \rvert = 8\ \text{cm}$. Oblicz długość środkowej $CD$ poprowadzonej do przeciwprostokątnej $AB$ oraz odległość środka ciężkości $S$ tego trójkąta od wierzchołka $C$.'
hint: 'Wyznacz długość przeciwprostokątnej $AB$ z twierdzenia Pitagorasa, a następnie przypomnij sobie, gdzie leży środek okręgu opisanego na trójkącie prostokątnym.'
steps:
  - label: 'Krok 1 – Obliczenie długości przeciwprostokątnej AB'
    text: 'W trójkącie prostokątnym $ABC$ stosujemy twierdzenie Pitagorasa dla przyprostokątnych $AC$ i $BC$.'
    eq: '\lvert AB \rvert^2 = 6^2 + 8^2'
    op: 'Obliczamy sumę $36 + 64 = 100$ i wyciągamy pierwiastek dodatni'
    why: 'Długość boku trójkąta jest zawsze liczbą dodatnią.'
  - label: 'Krok 2 – Długość przeciwprostokątnej AB'
    eq: '\lvert AB \rvert = 10\ \text{cm}'
    op: 'Wyznaczamy długość środkowej $CD$ poprowadzonej do przeciwprostokątnej'
    why: 'W każdym trójkącie prostokątnym środek $D$ przeciwprostokątnej $AB$ jest środkiem okręgu opisanego na tym trójkącie, więc odcinki $DA$, $DB$ i $DC$ są promieniami tego okręgu – wszystkie mają długość równą połowie przeciwprostokątnej.'
  - label: 'Krok 3 – Długość środkowej CD'
    eq: '\lvert CD \rvert = \frac{1}{2} \cdot 10\ \text{cm} = 5\ \text{cm}'
    op: 'Stosujemy twierdzenie o środkowych do odcinka $CD$'
    why: 'Środek ciężkości $S$ dzieli środkową $CD$ w stosunku $2 : 1$ od wierzchołka $C$, więc odcinek $CS$ stanowi dokładnie $\frac{2}{3}$ długości środkowej $CD$.'
  - label: 'Krok 4 – Odległość środka ciężkości S od wierzchołka C'
    eq: '\lvert CS \rvert = \frac{2}{3} \cdot 5\ \text{cm} = \frac{10}{3}\ \text{cm}'
result: 'Środkowa $CD$ ma długość $5\ \text{cm}$, a odległość środka ciężkości $S$ od wierzchołka $C$ wynosi $\frac{10}{3}\ \text{cm}$ (czyli $3\frac{1}{3}\ \text{cm}$).'
```

```reveal
title: 'Zadanie 2: Długość dwusiecznej w trójkącie prostokątnym'
prompt: 'W trójkącie prostokątnym $ABC$ o kącie prostym przy wierzchołku $A$ przyprostokątne mają długości $\lvert AB \rvert = 12\ \text{cm}$ oraz $\lvert AC \rvert = 5\ \text{cm}$. Dwusieczna kąta ostrego $\sphericalangle ABC$ przecina bok $AC$ w punkcie $D$. Oblicz długość odcinka $AD$ oraz długość dwusiecznej $BD$.'
hint: 'Najpierw oblicz przeciwprostokątną $BC$, następnie wyznacz $\lvert AD \rvert$ z twierdzenia o dwusiecznej, a na końcu zauważ, że trójkąt $\triangle BAD$ jest prostokątny!'
steps:
  - label: 'Krok 1 – Długość przeciwprostokątnej BC'
    text: 'Aby zastosować twierdzenie o dwusiecznej kąta $\sphericalangle ABC$, potrzebujemy obu boków tworzących ten kąt: $AB$ oraz $BC$.'
    eq: '\lvert BC \rvert = \sqrt{12^2 + 5^2}\ \text{cm} = 13\ \text{cm}'
    op: 'Zapisujemy twierdzenie o dwusiecznej dla kąta $\sphericalangle ABC$'
    why: 'Dwusieczna $BD$ dzieli przeciwległy bok $AC$ (długości $5\ \text{cm}$) na odcinki $AD$ i $CD$ proporcjonalne do przyległych boków $AB$ i $BC$. Oznaczamy $\lvert AD \rvert = x$ (dla $0 < x < 5$), wtedy $\lvert CD \rvert = 5 - x$.'
  - label: 'Krok 2 – Proporcja z twierdzenia o dwusiecznej'
    eq: '\frac{x}{5 - x} = \frac{12}{13}'
    op: 'Mnożymy obie strony przez $13(5 - x)$'
    why: 'Ponieważ $5 - x > 0$, mnożenie na krzyż usuwa ułamki w sposób równoważny.'
  - label: 'Krok 3 – Przekształcenie do równania liniowego'
    eq: '13x = 60 - 12x'
    op: 'Dodajemy $12x$ do obu stron równania'
    why: 'Przenosimy wszystkie wyrazy zawierające niewiadomą $x$ na lewą stronę.'
  - eq: '25x = 60'
    op: 'Dzielimy obie strony przez $25$ i skracamy ułamek przez $5$'
    why: 'Wyznaczamy szukaną długość odcinka $AD$.'
  - label: 'Krok 4 – Długość odcinka AD'
    eq: '\lvert AD \rvert = \frac{60}{25}\ \text{cm} = \frac{12}{5}\ \text{cm}'
    op: 'Stosujemy twierdzenie Pitagorasa w trójkącie prostokątnym $\triangle BAD$'
    why: 'Punkt $D$ leży na przyprostokątnej $AC$, więc kąt $\sphericalangle BAD$ jest kątem prostym, a dwusieczna $BD$ jest przeciwprostokątną trójkąta $\triangle BAD$.'
  - label: 'Krok 5 – Obliczenie kwadratu długości dwusiecznej BD'
    eq: '\lvert BD \rvert^2 = 12^2 + \left(\frac{12}{5}\right)^2'
    op: 'Wyłączamy wspólny czynnik $12^2$ przed nawias'
    why: 'Wyłączenie kwadratu $12^2$ przed nawias pozwala uniknąć mnożenia dużych liczb i natychmiast uprości pierwiastek.'
  - label: 'Krok 6 – Uproszczenie wyrażenia pod pierwiastkiem'
    eq: '\lvert BD \rvert^2 = 12^2 \cdot \left(1 + \frac{1}{25}\right) = 12^2 \cdot \frac{26}{25}'
    op: 'Wyciągamy pierwiastek dodatni z obu stron'
    why: 'Z iloczynu pod pierwiastkiem wyłączamy $\sqrt{12^2} = 12$ oraz $\sqrt{25} = 5$, pozostawiając niewymierny czynnik $\sqrt{26}$.'
  - label: 'Krok 7 – Długość dwusiecznej BD'
    eq: '\lvert BD \rvert = \frac{12\sqrt{26}}{5}\ \text{cm}'
result: 'Odcinek $AD$ ma długość $\frac{12}{5}\ \text{cm}$ (czyli $2{,}4\ \text{cm}$), a dwusieczna $BD$ ma długość $\frac{12\sqrt{26}}{5}\ \text{cm}$.'
```

```reveal
title: 'Zadanie 3: Odległość między spodkiem dwusiecznej a środkiem boku'
prompt: 'W trójkącie $ABC$ boki mają długości $\lvert AC \rvert = 8\ \text{cm}$, $\lvert BC \rvert = 12\ \text{cm}$ oraz $\lvert AB \rvert = 15\ \text{cm}$. Punkt $M$ jest środkiem boku $AB$, a punkt $D$ jest punktem przecięcia dwusiecznej kąta $\sphericalangle ACB$ z bokiem $AB$. Oblicz długość odcinka $MD$.'
hint: 'Wyznacz osobno odległość punktu $M$ od wierzchołka $A$ oraz odległość punktu $D$ od wierzchołka $A$, a potem odejmij mniejszą liczbę od większej.'
steps:
  - label: 'Krok 1 – Położenie środka M na boku AB'
    text: 'Punkt $M$ dzieli bok $AB$ o długości $15\ \text{cm}$ dokładnie na dwie równe części.'
    eq: '\lvert AM \rvert = \frac{15}{2}\ \text{cm} = 7{,}5\ \text{cm}'
    op: 'Stosujemy twierdzenie o dwusiecznej kąta $\sphericalangle ACB$'
    why: 'Oznaczamy $\lvert AD \rvert = x$ (gdzie $0 < x < 15$) oraz $\lvert BD \rvert = 15 - x$, aby wyznaczyć dokładne położenie punktu $D$ na boku $AB$.'
  - label: 'Krok 2 – Proporcja z twierdzenia o dwusiecznej'
    eq: '\frac{x}{15 - x} = \frac{8}{12}'
    op: 'Skracamy ułamek $\frac{8}{12}$ przez $4$ do postaci $\frac{2}{3}$ i mnożymy na krzyż'
    why: 'Po skróceniu ułamka otrzymujemy bardzo proste równanie liniowe, a mianownik $15 - x$ jest dodatni.'
  - label: 'Krok 3 – Rozwiązanie równania liniowego'
    eq: '3x = 2(15 - x)'
    op: 'Wymnażamy nawias po prawej stronie równania'
    why: 'Rozpisujemy iloczyn $2(15 - x)$ na różnicę $30 - 2x$.'
  - eq: '3x = 30 - 2x'
    op: 'Dodajemy $2x$ do obu stron równania'
    why: 'Grupujemy wyrazy z niewiadomą $x$ po lewej stronie równania.'
  - eq: '5x = 30'
    op: 'Dzielimy obie strony równania przez $5$'
    why: 'Wyznaczamy odległość punktu $D$ od wierzchołka $A$.'
  - label: 'Krok 4 – Odległość punktu D od wierzchołka A'
    eq: '\lvert AD \rvert = 6\ \text{cm}'
    op: 'Porównujemy odległości punktów $D$ i $M$ od wierzchołka $A$'
    why: 'Oba punkty $D$ i $M$ leżą na odcinku $AB$, a ponieważ $6\ \text{cm} < 7{,}5\ \text{cm}$, punkt $D$ leży bliżej wierzchołka $A$ niż punkt $M$. Długość odcinka $MD$ jest więc różnicą $\lvert AM \rvert - \lvert AD \rvert$.'
  - label: 'Krok 5 – Obliczenie długości odcinka MD'
    eq: '\lvert MD \rvert = 7{,}5\ \text{cm} - 6\ \text{cm} = 1{,}5\ \text{cm}'
result: 'Odległość między środkiem boku $M$ a punktem przecięcia dwusiecznej $D$ wynosi $1{,}5\ \text{cm}$.'
```

## Sprawdź się

```quiz
title: 'Sprawdź rozumienie twierdzenia o środkowych i dwusiecznej'
questions:
  - question: 'Punkt $S$ jest środkiem ciężkości trójkąta $ABC$, a środkowa $AD$ ma długość $18\ \text{cm}$. Jaką długość ma odcinek $SD$ łączący środek ciężkości $S$ ze środkiem $D$ boku $BC$?'
    options:
      - text: '$12\ \text{cm}$'
        feedback: 'Długość $12\ \text{cm}$ ma odcinek $AS$ (od wierzchołka $A$ do punktu $S$), czyli dwie części z trzech. Pytanie dotyczy krótszego odcinka $SD$ przy boku $BC$.'
      - text: '$6\ \text{cm}$'
        correct: true
      - text: '$9\ \text{cm}$'
        feedback: 'Środek ciężkości nie dzieli środkowej na połowy, lecz w stosunku $2 : 1$ od wierzchołka (czyli na trzy równe części).'
      - text: '$4{,}5\ \text{cm}$'
        feedback: 'Aby wyznaczyć jedną część podziału $2 : 1$, dzielimy długość środkowej przez $2 + 1 = 3$, a nie przez $4$.'
    explanation: |
      Środek ciężkości $S$ dzieli środkową $AD$ w stosunku $\lvert AS \rvert : \lvert SD \rvert = 2 : 1$, więc odcinek $SD$ stanowi jedną trzecią całej środkowej:

      $$
      \lvert SD \rvert = \frac{1}{3} \cdot 18\ \text{cm}
      $$

      $$
      \lvert SD \rvert = 6\ \text{cm}
      $$
  - question: 'W trójkącie $ABC$ boki mają długości $\lvert AC \rvert = 9\ \text{cm}$ oraz $\lvert BC \rvert = 12\ \text{cm}$. Dwusieczna kąta $\sphericalangle ACB$ przecina bok $AB$ w punkcie $D$, przy czym $\lvert AD \rvert = 6\ \text{cm}$. Jaka jest długość odcinka $BD$?'
    options:
      - text: '$4{,}5\ \text{cm}$'
        feedback: 'Bok $BC$ ($12\ \text{cm}$) jest dłuższy od boku $AC$ ($9\ \text{cm}$), więc przyległy do niego odcinek $BD$ musi być dłuższy od odcinka $AD$ ($6\ \text{cm}$). Odwrócono proporcję.'
      - text: '$6\ \text{cm}$'
        feedback: 'Odcinki $AD$ i $BD$ byłyby równe tylko wtedy, gdyby boki $AC$ i $BC$ miały jednakową długość.'
      - text: '$9\ \text{cm}$'
        feedback: 'Sprawdź proporcję $\frac{6}{\lvert BD \rvert} = \frac{9}{12}$: iloraz $\frac{6}{9} = \frac{2}{3}$ nie jest równy $\frac{9}{12} = \frac{3}{4}$.'
      - text: '$8\ \text{cm}$'
        correct: true
    explanation: |
      Z twierdzenia o dwusiecznej kąta $\sphericalangle ACB$ zapisujemy proporcję (odcinek $AD$ przy boku $AC$, odcinek $BD$ przy boku $BC$):

      $$
      \frac{6}{\lvert BD \rvert} = \frac{9}{12}
      $$

      $$
      \frac{6}{\lvert BD \rvert} = \frac{3}{4}
      $$

      $$
      3 \lvert BD \rvert = 24
      $$

      $$
      \lvert BD \rvert = 8\ \text{cm}
      $$
  - question: 'Pole trójkąta $ABC$ wynosi $42\ \text{cm}^2$, a punkt $S$ jest punktem przecięcia wszystkich trzech środkowych tego trójkąta. Jakie jest pole trójkąta $\triangle ABS$?'
    options:
      - text: '$14\ \text{cm}^2$'
        correct: true
      - text: '$7\ \text{cm}^2$'
        feedback: 'Wartość $7\ \text{cm}^2$ (czyli $\frac{1}{6}$ całości) to pole jednego z sześciu najmniejszych trójkątów (np. połowy trójkąta $\triangle ABS$ odciętej przez środkową z wierzchołka $C$). Trójkąt $\triangle ABS$ obejmuje dwa takie małe trójkąty.'
      - text: '$21\ \text{cm}^2$'
        feedback: 'Wartość $21\ \text{cm}^2$ to połowa pola całego trójkąta $ABC$ (np. pole trójkąta $\triangle ABD$), a punkt $S$ leży bliżej boku $AB$ niż wierzchołek $C$.'
      - text: '$28\ \text{cm}^2$'
        feedback: 'Wartość $28\ \text{cm}^2$ stanowi aż $\frac{2}{3}$ całego pola – to suma pól dwóch trójkątów: $\triangle ABS$ oraz $\triangle BCS$.'
    explanation: |
      Trzy środkowe dzielą trójkąt $ABC$ na sześć mniejszych trójkątów o równych polach po $\frac{1}{6} P_{\triangle ABC}$. Trójkąt $\triangle ABS$ składa się z dwóch takich części, więc jego pole wynosi jedną trzecią pola całego trójkąta:

      $$
      P_{\triangle ABS} = \frac{1}{3} \cdot 42\ \text{cm}^2
      $$

      $$
      P_{\triangle ABS} = 14\ \text{cm}^2
      $$
  - question: 'Kiedy w trójkącie $ABC$ dwusieczna kąta $\sphericalangle ACB$ pokrywa się ze środkową poprowadzoną z wierzchołka $C$?'
    options:
      - text: 'W każdym trójkącie prostokątnym o kącie prostym przy wierzchołku $C$.'
        feedback: 'W trójkącie prostokątnym o przyprostokątnych $3$ i $4$ dwusieczna dzieli przeciwprostokątną w stosunku $3 : 4$, a środkowa w stosunku $1 : 1$ – to dwa różne odcinki.'
      - text: 'W każdym trójkącie ostrokątnym.'
        feedback: 'Dla trójkąta ostrokątnego o bokach $4, 5, 6$ boki przy wierzchołku mają różne długości, więc dwusieczna nie trafia w środek przeciwległego boku.'
      - text: 'Dokładnie wtedy, gdy boki przy wierzchołku $C$ mają równe długości, czyli $\lvert AC \rvert = \lvert BC \rvert$.'
        correct: true
      - text: 'Nigdy – w żadnym trójkącie dwusieczna nie może być jednocześnie środkową.'
        feedback: 'W trójkącie równoramiennym o podstawie $AB$ stosunek ramion wynosi $1$, więc dwusieczna dzieli podstawę w stosunku $1 : 1$, czyli trafia dokładnie w jej środek.'
    explanation: |
      Dwusieczna $CD$ pokrywa się ze środkową dokładnie wtedy, gdy dzieli bok $AB$ na dwie równe części, czyli gdy $\frac{\lvert AD \rvert}{\lvert BD \rvert} = 1$. Z twierdzenia o dwusiecznej ten warunek jest równoważny równości:

      $$
      \frac{\lvert AC \rvert}{\lvert BC \rvert} = 1
      $$

      $$
      \lvert AC \rvert = \lvert BC \rvert
      $$
```

## Podsumowanie

- **Środkowe i środek ciężkości:** trzy środkowe każdego trójkąta przecinają się w jednym punkcie $S$, który dzieli każdą środkową w stosunku $2 : 1$, licząc od wierzchołka (odcinek przy wierzchołku stanowi $\frac{2}{3}$, a odcinek przy boku $\frac{1}{3}$ długości środkowej).
- **Podział pola przez środkowe:** jedna środkowa dzieli pole trójkąta na dwie równe połowy, a wszystkie trzy środkowe dzielą cały trójkąt na sześć mniejszych trójkątów o równych polach (po $\frac{1}{6} P_{\triangle ABC}$), co daje także podział na trzy trójkąty $\triangle ABS$, $\triangle BCS$, $\triangle CAS$ o polach po $\frac{1}{3} P_{\triangle ABC}$.
- **Twierdzenie o dwusiecznej kąta wewnętrznego:** dwusieczna $CD$ kąta $\sphericalangle ACB$ dzieli bok $AB$ proporcjonalnie do sąsiednich boków trójkąta: $\frac{\lvert AD \rvert}{\lvert BD \rvert} = \frac{\lvert AC \rvert}{\lvert BC \rvert}$.
- **Zasada sąsiedztwa:** zawsze paruj odcinek na dzielonym boku z przylegającym do niego bokiem trójkąta (wspólny wierzchołek), aby uniknąć odwrócenia ułamka.
- **Wspólna idea dowodowa:** zarówno twierdzenie o środkowych, jak i twierdzenie o dwusiecznej wynikają z połączenia prostych równoległych, równości kątów naprzemianległych lub odpowiadających oraz twierdzenia Talesa i podobieństwa trójkątów.
