---
title: Kąty i przekątne w prostokątach, równoległobokach, rombach i trapezach
requirements: ["VIII.4"]
minutes: 45
status: szkic
goals:
  - uzasadnisz, dlaczego w równoległoboku kąty przy jednym boku dają razem $180^\circ$, a przekątne dzielą się na połowy,
  - wykorzystasz równe przekątne prostokąta i prostopadłe przekątne rombu do obliczania kątów i długości,
  - obliczysz kąty trapezu i trapezu równoramiennego, korzystając z równoległości podstaw,
  - połączysz kilka własności w jednym zadaniu – zwykle przez ukryty trójkąt równoramienny.
keywords: [równoległobok, prostokąt, romb, kwadrat, trapez, trapez równoramienny, przekątne, kąty przy boku, dwusieczna kąta]
---

## Ramka, która się przechyla

Konstrukcje dachów, zawiasy meblowe, podnośniki nożycowe i ramy maszyn działają na prawach geometrii **czworokątów** (figur płaskich o czterech bokach i czterech kątach, których suma wynosi zawsze $360^\circ$). Wyobraź sobie prostokątną ramkę z czterech listewek połączonych w rogach na zawiasach: gdy popchniesz górną listewkę w bok, ramka przechyli się, choć długości boków się nie zmienią.

Zrozumienie, jak zachowują się kąty i przekątne podczas takiego ruchu, odblokowuje szybkie obliczanie kątów, długości i budowanie prostych uzasadnień bez mierzenia wszystkiego kątomierzem.

```recap
title: Zanim zaczniesz – trzy przydatne narzędzia
prompt: W zadaniach z czworokątów będziemy układać proste równania na kąty i liczyć długości za pomocą pierwiastków. Otwórz wybraną kartę, jeśli chcesz odświeżyć te podstawy.
tabs:
  - label: Równania liniowe
    text: 'Gdy suma dwóch kątów wynosi $180^\circ$, a jeden jest o $40^\circ$ większy od drugiego, zapisujemy równanie $\beta + (\beta + 40^\circ) = 180^\circ$ i rozwiązujemy je jak na wadze.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Wróć do równań liniowych
  - label: Potęgi i pierwiastki
    text: 'W trójkącie prostokątnym długości boków łączy twierdzenie Pitagorasa ($a^2 + b^2 = c^2$), dlatego przy obliczaniu boku rombu z połówek przekątnych pojawia się pierwiastek kwadratowy.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki
    linkLabel: Wróć do potęg i pierwiastków
  - label: Symbole matematyczne
    text: 'W geometrii używamy krótkich oznaczeń: $\parallel$ oznacza **równoległość** (proste nigdy się nie przecinają), $\perp$ – **prostopadłość** (kąt $90^\circ$), $|AB|$ – długość odcinka $AB$, a $\sphericalangle ABC$ – kąt przy wierzchołku $B$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-znaki-i-wzory
    linkLabel: Otwórz słownik znaków matematycznych
```

Zanim przechylisz ramkę na rysunku, uporządkujmy pięć podstawowych nazw:

- **Równoległobok** to czworokąt, w którym obie pary przeciwległych boków są **równoległe** (biegną w tym samym kierunku, w stałej odległości i nigdy się nie przecinają).
- **Prostokąt** to równoległobok o wszystkich kątach prostych ($90^\circ$), a **romb** to równoległobok o wszystkich bokach równej długości. **Kwadrat** jest jednocześnie prostokątem i rombem.
- **Przekątna** czworokąta to odcinek łączący dwa przeciwległe wierzchołki (rogi nieleżące przy jednym boku). Proste **prostopadłe** ($\perp$) przecinają się pod kątem prostym ($90^\circ$).

Sprawdź na interaktywnym modelu, co zmienia się po przechyleniu ramki, a co zostaje takie samo:

```scene
model: matematyka/rogi-trojkata
title: Przechylana ramka
caption: 'Złap górny bok i przechyl ramkę albo użyj suwaka. Przełącznik pokazuje przekątne. Gdy boki są równe, ramka jest rombem.'
height: 440
params: { figura: ramka, a: 6, b: 4, pochyl: 90, przekatne: false }
controls:
  - { id: pochyl, label: 'Kąt przy wierzchołku A', type: slider, min: 30, max: 150, step: 1, value: 90, unit: '°' }
  - { id: b, label: 'Bok boczny', type: slider, min: 2, max: 6, step: 1, value: 4, unit: ' cm' }
  - { id: przekatne, label: Przekątne, type: toggle, value: false }
steps:
  - title: Prostokąt
    text: 'Ramka $6\ \text{cm} \times 4\ \text{cm}$. Wszystkie kąty są proste.'
    state: { a: 6, b: 4, pochyl: 90, przekatne: false }
  - title: Przechylamy
    text: 'Kąt przy $A$ zmalał do $60^\circ$, a kąt przy $B$ wzrósł do $120^\circ$. Razem nadal dają $180^\circ$. Kąty naprzeciw siebie są równe.'
    focus: kat-alfa
    state: { a: 6, b: 4, pochyl: 60, przekatne: false }
  - title: Przekątne równoległoboku
    text: 'Przekątne mają różne długości (ok. $8{,}7\ \text{cm}$ i $5{,}3\ \text{cm}$), ale przecinają się dokładnie w połowie każdej z nich – kreseczki oznaczają równe odcinki.'
    focus: przekatne
    state: { a: 6, b: 4, pochyl: 60, przekatne: true }
  - title: Przekątne prostokąta
    text: 'Wracamy do kąta prostego. Teraz przekątne są **równe** (po ok. $7{,}2\ \text{cm}$) i nadal dzielą się na połowy.'
    focus: przekatne
    state: { a: 6, b: 4, pochyl: 90, przekatne: true }
  - title: Romb
    text: 'Wszystkie boki po $5\ \text{cm}$. Przekątne dzielą się na połowy i przecinają się pod kątem prostym.'
    focus: nazwa
    state: { a: 5, b: 5, pochyl: 60, przekatne: true }
  - title: Twoja kolej
    text: 'Przechyl romb tak, żeby stał się kwadratem. Które własności przekątnych ma kwadrat?'
    state: { a: 5, b: 5, pochyl: 60, przekatne: true }
parts:
  - id: nazwa
    name: Nazwa figury
    text: 'Zmienia się razem z kątem i bokami: prostokąt, równoległobok, romb, kwadrat.'
  - id: boki
    name: Boki
    text: 'Przeciwległe boki są równe i równoległe – przechylanie tego nie zmienia.'
  - id: kat-alfa
    name: Kąt przy A
    text: 'Taki sam jak kąt przy $C$ – kąty przeciwległe są równe.'
  - id: kat-beta
    name: Kąt przy B
    text: 'Razem z kątem przy $A$ daje $180^\circ$ – to kąty przy jednym boku.'
  - id: przekatne
    name: Przekątne
    text: 'Zawsze dzielą się na połowy. W prostokącie są równe, w rombie – prostopadłe.'
```

## Dlaczego kąty przy jednym boku dają 180°

W równoległoboku $ABCD$ boki $AD$ i $BC$ są równoległe. Prosta $AB$ przecina obie proste $AD$ i $BC$ – prostą przecinającą dwie inne proste nazywamy ich **sieczną**. Ten jeden fakt wystarcza do wyliczenia kątów.

```steps
title: Kąty przy boku AB
steps:
  - text: 'Oznacz kąt przy $A$ przez $\alpha$, a kąt przy $B$ przez $\beta$.'
  - text: 'Przedłuż bok $AB$ poza punkt $B$. To przedłużenie i bok $BC$ tworzą **kąt zewnętrzny** przy $B$ (leżący na zewnątrz figury).'
  - text: 'Ten kąt zewnętrzny jest równy $\alpha$. Są to **kąty odpowiadające** – czyli kąty leżące po tej samej stronie siecznej i po tej samej stronie obu prostych równoległych $AD$ i $BC$ (takie kąty są zawsze równe).'
  - text: 'Kąt zewnętrzny i kąt $\beta$ leżą obok siebie na jednej prostej $AB$. Nazywamy je **kątami przyległymi** – razem tworzą kąt półpełny, czyli $180^\circ$.'
  - title: Wniosek
    text: 'Zatem $\alpha + \beta = 180^\circ$. Tak samo $\beta + \gamma = 180^\circ$ przy boku $BC$, więc $\gamma = \alpha$: kąty przeciwległe są równe.'
done: Jasne
```

## Dlaczego przekątne dzielą się na połowy

Niech przekątne $AC$ i $BD$ przecinają się w punkcie $S$. Spójrz na trójkąty $ABS$ i $CDS$ – leżą naprzeciw siebie. Zapis $|AB|$ oznacza długość odcinka $AB$, a $\sphericalangle SAB$ – miarę kąta o wierzchołku w punkcie $A$.

- $|AB| = |CD|$, bo przeciwległe boki równoległoboku są równe.
- $\sphericalangle SAB = \sphericalangle SCD$ – to **kąty naprzemianległe** (leżące po przeciwnych stronach siecznej, wewnątrz pasa między prostymi równoległymi $AB$ i $CD$; są zawsze równe).
- $\sphericalangle SBA = \sphericalangle SDC$ – kolejna para równych kątów naprzemianległych, tym razem przy przekątnej $BD$.

Trójkąty $ABS$ i $CDS$ mają równy bok i dwa równe kąty przy nim. Są więc **przystające** (mają identyczny kształt i wymiary) na mocy **cechy KBK** (kąt–bok–kąt). Odpowiednie boki są zatem równe: $|AS| = |CS|$ i $|BS| = |DS|$, czyli punkt $S$ jest środkiem obu przekątnych.

```callout
kind: zapamietaj
title: Równoległobok
text: |
  - Kąty przy jednym boku dają razem $180^\circ$.
  - Kąty przeciwległe są równe.
  - Przekątne dzielą się na połowy.
```

## Prostokąt i romb – szczególne równoległoboki

Prostokąt i romb są równoległobokami, więc mają wszystkie powyższe własności. Każdy ma też jedną własność więcej.

**Prostokąt: przekątne są równe.** Trójkąty $ABD$ i $BAC$ mają wspólny bok $AB$, kąty proste przy $A$ i $B$ oraz $|AD| = |BC|$. Są przystające na mocy **cechy BKB** (dwa równe boki i równy kąt między nimi), więc $|BD| = |AC|$.

Skoro przekątne są równe i dzielą się na połowy, to $|SA| = |SB| = |SC| = |SD|$. Punkt $S$ jest środkiem **okręgu opisanego** (przechodzącego przez wszystkie cztery wierzchołki prostokąta). Przekątne dzielą prostokąt na cztery **trójkąty równoramienne** (trójkąty o dwóch równych bokach – ramionach, w których kąty przy podstawie są zawsze równe).

**Romb: przekątne są prostopadłe i dzielą kąty na połowy.** Trójkąt $ABD$ jest równoramienny, bo $|AB| = |AD|$, a punkt $S$ jest środkiem jego podstawy $BD$. Odcinek łączący wierzchołek ze środkiem przeciwległego boku to **środkowa** – w trójkącie równoramiennym pokrywa się ona z **wysokością** (odcinkiem prostopadłym do podstawy) i **dwusieczną kąta** (odcinkiem dzielącym kąt na dwie równe części). Dlatego $AC \perp BD$, a przekątna $AC$ dzieli kąt przy $A$ na połowy.

```derivation
title: Przykład 1 – kąt między przekątnymi prostokąta
task: '\sphericalangle BSC = 50^\circ'
intro: 'Przekątne prostokąta $ABCD$ przecinają się w punkcie $S$ pod kątem $\sphericalangle BSC = 50^\circ$. Oblicz kąty, jakie przekątna $BD$ tworzy z bokami prostokąta.'
idea: 'Trójkąt $BSC$ jest równoramienny, bo $|SB| = |SC|$ (połowy równych przekątnych). Kąty przy jego podstawie są równe.'
steps:
  - eq: '\sphericalangle SBC = \sphericalangle SCB = \frac{180^\circ - 50^\circ}{2} = 65^\circ'
    op: 'Kąt przy $B$ jest prosty – odejmujemy'
    why: 'Przekątna $BD$ dzieli kąt prosty $ABC$ na dwie części: kąt z bokiem $BC$ i kąt z bokiem $AB$.'
  - eq: '\sphericalangle ABD = 90^\circ - 65^\circ = 25^\circ'
final: '\sphericalangle DBC = 65^\circ, \quad \sphericalangle ABD = 25^\circ'
```

```derivation
title: Przykład 2 – romb o kącie 70°
task: '\sphericalangle BAD = 70^\circ'
intro: 'W rombie $ABCD$ kąt przy wierzchołku $A$ ma $70^\circ$. Przekątne przecinają się w $S$. Oblicz kąty trójkąta $ABS$.'
idea: 'Przekątne rombu dzielą kąty na połowy i przecinają się pod kątem prostym.'
steps:
  - eq: '\sphericalangle SAB = \frac{70^\circ}{2} = 35^\circ'
    op: 'Kąt przy $B$ w rombie: $180^\circ - 70^\circ = 110^\circ$, też dzielimy na pół'
  - eq: '\sphericalangle SBA = \frac{110^\circ}{2} = 55^\circ'
    op: 'Kąt przy $S$ jest prosty – sprawdzamy sumę'
  - eq: '35^\circ + 55^\circ + 90^\circ = 180^\circ'
final: '\sphericalangle SAB = 35^\circ, \quad \sphericalangle SBA = 55^\circ, \quad \sphericalangle ASB = 90^\circ'
```

Prostopadłe przekątne pomagają też liczyć długości. Połowy przekątnych i bok rombu tworzą trójkąt prostokątny, więc działa **twierdzenie Pitagorasa** ($a^2 + b^2 = c^2$). Na przykład romb o przekątnych $6$ i $8$ (połowy to $3$ i $4$) ma bok $\sqrt{3^2 + 4^2} = 5$.

## Trapez

**Trapez** to czworokąt mający co najmniej jedną parę boków równoległych – te boki nazywamy **podstawami** ($AB$ i $CD$), a pozostałe dwa boki to **ramiona** ($AD$ i $BC$). Rozumowanie z kątami odpowiadającymi działa więc przy **ramionach**: kąty przy jednym ramieniu dają razem $180^\circ$.

W **trapezie równoramiennym** ($|AD| = |BC|$) istnieje **oś symetrii** – prosta, wzdłuż której można złożyć figurę jak kartkę, by obie połówki dokładnie się pokryły (tu jest prostopadła do podstaw i przechodzi przez ich środki). Symetria przenosi lewe ramię na prawe, więc kąty przy tej samej podstawie są równe, a przekątne $AC$ i $BD$ mają tę samą długość.

```scene
model: matematyka/rogi-trojkata
title: Kąty w trapezie
caption: 'Wybierz trapez i parę kątów. Wierzchołki można przeciągać – podstawy zostają równoległe.'
height: 440
params: { figura: czworokat, ksztalt: trapez, para: ramie-lewe, katy: { trapez: [72, 48], trapez-rownoramienny: [64, 64] } }
controls:
  - id: ksztalt
    label: Trapez
    type: choice
    value: trapez
    options: [{ value: trapez, label: dowolny }, { value: trapez-rownoramienny, label: równoramienny }]
  - id: para
    label: Para kątów
    type: choice
    value: ramie-lewe
    options: [{ value: ramie-lewe, label: przy lewym ramieniu }, { value: ramie-prawe, label: przy prawym ramieniu }, { value: podstawa, label: przy dolnej podstawie }]
steps:
  - title: Przy lewym ramieniu
    text: 'Kąty przy wierzchołkach $A$ i $D$: $72^\circ + 108^\circ = 180^\circ$. Ramię $AD$ jest sieczną prostych równoległych $AB$ i $CD$.'
    focus: kat-alfa
    state: { ksztalt: trapez, para: ramie-lewe }
  - title: Przy prawym ramieniu
    text: 'Tak samo przy ramieniu $BC$: $48^\circ + 132^\circ = 180^\circ$.'
    focus: kat-beta
    state: { ksztalt: trapez, para: ramie-prawe }
  - title: Przy podstawie – zwykle różne
    text: 'W dowolnym trapezie kąty przy jednej podstawie nie muszą być równe: $72^\circ \neq 48^\circ$.'
    focus: podstawy
    state: { ksztalt: trapez, para: podstawa }
  - title: Trapez równoramienny
    text: 'Tu kąty przy dolnej podstawie są równe: po $64^\circ$. Przy górnej – po $116^\circ$.'
    focus: podstawy
    state: { ksztalt: trapez-rownoramienny, para: podstawa }
  - title: Twoja kolej
    text: 'Przeciągnij wierzchołek $D$ trapezu równoramiennego. Czy kąty przy podstawie przestają być równe?'
    state: { ksztalt: trapez-rownoramienny, para: podstawa }
parts:
  - id: podstawy
    name: Podstawy
    text: 'Dwa boki równoległe. To dzięki nim kąty przy ramieniu dają $180^\circ$.'
  - id: kat-alfa
    name: Kąt przy A
    text: 'Razem z kątem przy $D$ daje $180^\circ$.'
  - id: kat-beta
    name: Kąt przy B
    text: 'Razem z kątem przy $C$ daje $180^\circ$.'
  - id: wierzcholki
    name: Wierzchołki
    text: 'Przeciągnij je – suma kątów przy ramieniu się nie zmienia.'
```

```derivation
title: Przykład 3 – przekątna jako dwusieczna
task: '\sphericalangle DAB = 64^\circ'
intro: 'W trapezie równoramiennym $ABCD$ ($AB \parallel CD$) kąt przy wierzchołku $A$ ma $64^\circ$, a przekątna $AC$ dzieli ten kąt na połowy. Wykaż, że ramię $AD$ jest tak długie jak krótsza podstawa $CD$.'
idea: 'Szukamy w trójkącie $ACD$ dwóch równych kątów – wtedy jest równoramienny.'
steps:
  - eq: '\sphericalangle CAB = \sphericalangle DAC = 32^\circ'
    op: 'Kąty naprzemianległe przy $AB \parallel CD$ i siecznej $AC$'
    why: 'Prosta $AC$ przecina dwie proste równoległe, więc kąt $CAB$ przy dolnej podstawie jest równy kątowi $DCA$ przy górnej.'
  - eq: '\sphericalangle DCA = \sphericalangle CAB = 32^\circ'
    op: 'W trójkącie $ACD$ kąty przy $A$ i $C$ są równe'
  - eq: '\sphericalangle DAC = \sphericalangle DCA'
final: '|AD| = |CD|'
result: 'Trójkąt $ACD$ ma dwa równe kąty, więc jest równoramienny: boki naprzeciw tych kątów są równe, czyli $|CD| = |AD|$. Ten sam rachunek działa dla każdego kąta przy podstawie, nie tylko $64^\circ$.'
```

### Która własność zachodzi zawsze?

| własność | równoległobok | prostokąt | romb | trapez równoramienny |
|---|---|---|---|---|
| kąty przy boku dają $180^\circ$ | tak | tak | tak | przy ramionach |
| kąty przeciwległe równe | tak | tak | tak | nie |
| przekątne dzielą się na połowy | tak | tak | tak | nie |
| przekątne równe | nie | tak | nie | tak |
| przekątne prostopadłe | nie | nie | tak | nie |
| przekątne dzielą kąty na połowy | nie | nie | tak | nie |

Kwadrat jest jednocześnie prostokątem i rombem, więc ma wszystkie te własności.

## Ćwiczenia

```reveal
title: Zadanie 1 – kąty równoległoboku
prompt: 'W równoległoboku jeden kąt jest o $40^\circ$ większy od drugiego. Oblicz kąty równoległoboku.'
hint: 'Dwa różne kąty równoległoboku leżą przy jednym boku.'
idea: 'Kąty przy jednym boku dają $180^\circ$. Oznacz mniejszy kąt przez $\beta$, a większy przez $\beta + 40^\circ$.'
steps:
  - eq: '\beta + (\beta + 40^\circ) = 180^\circ'
    op: 'Odejmujemy $40^\circ$ i dzielimy przez $2$'
  - eq: '\beta = 70^\circ'
    op: 'Większy kąt'
  - eq: '\beta + 40^\circ = 110^\circ'
final: '70^\circ,\ 110^\circ,\ 70^\circ,\ 110^\circ'
```

```reveal
title: Zadanie 2 – romb z krótką przekątną
prompt: 'W rombie krótsza przekątna jest równa bokowi. Oblicz kąty rombu.'
hint: 'Krótsza przekątna dzieli romb na dwa trójkąty. Jakie są ich boki?'
idea: 'Krótsza przekątna i dwa boki rombu tworzą trójkąt o trzech równych bokach – równoboczny.'
steps:
  - eq: '\text{trójkąt o bokach } a,\ a,\ a \ \Rightarrow \ \text{każdy kąt } 60^\circ'
    op: 'Kąt rombu przy drugim końcu boku'
    why: 'Kąt trójkąta równobocznego leżący naprzeciw przekątnej jest kątem rombu. Kąt przy sąsiednim wierzchołku dopełnia go do $180^\circ$.'
  - eq: '180^\circ - 60^\circ = 120^\circ'
final: '60^\circ,\ 120^\circ,\ 60^\circ,\ 120^\circ'
```

```reveal
title: Zadanie 3 – przekątne prostokąta
prompt: 'Przekątna prostokąta tworzy z dłuższym bokiem kąt $30^\circ$. Pod jakim kątem ostrym przecinają się przekątne?'
hint: 'Narysuj obie przekątne i trójkąt, którego podstawą jest dłuższy bok.'
idea: 'Trójkąt $ABS$ (podstawa – dłuższy bok $AB$) jest równoramienny, bo $|SA| = |SB|$. Kąty przy jego podstawie mają po $30^\circ$.'
steps:
  - eq: '\sphericalangle ASB = 180^\circ - 2 \cdot 30^\circ = 120^\circ'
    op: 'Kąt ostry między przekątnymi jest do niego przyległy'
  - eq: '180^\circ - 120^\circ = 60^\circ'
final: '\text{przekątne przecinają się pod kątem } 60^\circ'
```

```reveal
title: Zadanie 4 – kąty trapezu
prompt: 'W trapezie $ABCD$ podstawy to $AB$ i $CD$. Kąt przy wierzchołku $A$ ma $75^\circ$, a przy wierzchołku $B$ – $55^\circ$. Oblicz kąty przy wierzchołkach $C$ i $D$.'
parts:
  - label: 'Kąt przy D'
    task: '\sphericalangle D = 180^\circ - \sphericalangle A'
    idea: 'Kąty $A$ i $D$ leżą przy ramieniu $AD$.'
    steps:
      - eq: '180^\circ - 75^\circ = 105^\circ'
    final: '\sphericalangle D = 105^\circ'
  - label: 'Kąt przy C'
    task: '\sphericalangle C = 180^\circ - \sphericalangle B'
    idea: 'Kąty $B$ i $C$ leżą przy ramieniu $BC$.'
    steps:
      - eq: '180^\circ - 55^\circ = 125^\circ'
    final: '\sphericalangle C = 125^\circ'
result: 'Sprawdzenie: $75^\circ + 55^\circ + 125^\circ + 105^\circ = 360^\circ$.'
```

## Sprawdź się

```quiz
title: Kąty i przekątne czworokątów
questions:
  - question: 'Jeden kąt równoległoboku ma $65^\circ$. Jakie są pozostałe kąty?'
    options:
      - text: '$65^\circ$, $115^\circ$, $115^\circ$'
        correct: true
        feedback: 'Kąt przeciwległy jest równy, a kąty przy jednym boku dają $180^\circ$.'
      - text: '$65^\circ$, $25^\circ$, $25^\circ$'
        feedback: 'Kąty przy jednym boku dopełniają się do $180^\circ$, a nie do $90^\circ$.'
      - text: '$115^\circ$, $115^\circ$, $115^\circ$'
        feedback: 'Suma kątów czworokąta to $360^\circ$, a tu wyszłoby $410^\circ$.'
  - question: 'W którym czworokącie przekątne są zawsze prostopadłe?'
    options:
      - text: 'w rombie'
        correct: true
        feedback: 'Trójkąt $ABD$ jest równoramienny, a $AS$ jest w nim środkową, więc też wysokością.'
      - text: 'w prostokącie'
        feedback: 'Przekątne prostokąta są równe, ale prostopadłe tylko w kwadracie.'
      - text: 'w trapezie równoramiennym'
        feedback: 'Jego przekątne są równe, ale zwykle nie są prostopadłe.'
      - text: 'w każdym równoległoboku'
        feedback: 'Przechyl ramkę o różnych bokach – przekątne nie tworzą kąta prostego.'
  - question: 'Przekątne prostokąta $ABCD$ przecinają się w punkcie $S$, a $|AS| = 6$. Ile wynosi $|BD|$?'
    options:
      - text: '$12$'
        correct: true
        feedback: 'Przekątne są równe i dzielą się na połowy: $|BD| = |AC| = 2 \cdot 6$.'
      - text: '$6$'
        feedback: '$6$ to połowa przekątnej.'
      - text: 'nie da się obliczyć'
        feedback: 'W prostokącie przekątne są równe – to wystarcza.'
  - question: 'W rombie $ABCD$ kąt przy wierzchołku $A$ ma $60^\circ$. Jaki kąt tworzy przekątna $BD$ z bokiem $AB$?'
    options:
      - text: '$60^\circ$'
        correct: true
        feedback: 'Kąt przy $B$ ma $120^\circ$, a przekątna $BD$ dzieli go na połowy.'
      - text: '$30^\circ$'
        feedback: 'To kąt, jaki przekątna $AC$ tworzy z bokiem $AB$.'
      - text: '$90^\circ$'
        feedback: 'Kąt prosty tworzą ze sobą przekątne, a nie przekątna z bokiem.'
  - question: 'W trapezie równoramiennym kąt przy dłuższej podstawie ma $70^\circ$. Jakie są kąty trapezu?'
    options:
      - text: '$70^\circ$, $70^\circ$, $110^\circ$, $110^\circ$'
        correct: true
        feedback: 'Kąty przy tej samej podstawie są równe, a przy ramieniu dają $180^\circ$.'
      - text: '$70^\circ$, $110^\circ$, $70^\circ$, $110^\circ$ (naprzemiennie)'
        feedback: 'To układ równoległoboku. W trapezie równe są kąty przy tej samej podstawie.'
      - text: '$70^\circ$, $70^\circ$, $70^\circ$, $150^\circ$'
        feedback: 'Kąty przy ramieniu muszą dawać $180^\circ$.'
```

## Podsumowanie

- W równoległoboku kąty przy jednym boku dają $180^\circ$, kąty przeciwległe są równe, a przekątne dzielą się na połowy – wynika to z kątów przy prostych równoległych.
- Prostokąt ma równe przekątne, więc dzielą go one na cztery trójkąty równoramienne.
- Romb ma przekątne prostopadłe, które dzielą jego kąty na połowy.

- W trapezie kąty przy jednym ramieniu dają $180^\circ$; w trapezie równoramiennym kąty przy tej samej podstawie są równe, a przekątne mają tę samą długość.
- W zadaniach szukaj trójkąta równoramiennego – równe boki dają równe kąty i odwrotnie.
