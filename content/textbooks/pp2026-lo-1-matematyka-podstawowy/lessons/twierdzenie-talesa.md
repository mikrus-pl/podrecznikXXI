---
title: Twierdzenie Talesa
requirements: ["VIII.7"]
minutes: 45
status: szkic
goals:
  - sformułujesz twierdzenie Talesa i wskażesz, które odcinki tworzą proporcję,
  - obliczysz długość odcinka na ramieniu kąta przeciętego dwiema prostymi równoległymi,
  - zastosujesz proporcję dla odcinków leżących na prostych równoległych i unikniesz typowego błędu,
  - rozwiążesz zadanie w układzie „klepsydry” i w sytuacji praktycznej.
keywords: [twierdzenie Talesa, proste równoległe, ramiona kąta, proporcja, podobieństwo trójkątów, klepsydra, podział odcinka]
---

## Dwie drogi i dwie równoległe ulice

Z ronda $O$ wychodzą dwie proste drogi. Przecinają je dwie równoległe ulice: bliższa w punktach $A$ i $A'$, dalsza w punktach $B$ i $B'$. Na pierwszej drodze od ronda do bliższej ulicy jest $300\ \text{m}$, a od bliższej ulicy do dalszej – $500\ \text{m}$. Na drugiej drodze od ronda do bliższej ulicy jest $450\ \text{m}$.

Ile metrów dzieli obie ulice wzdłuż drugiej drogi? Nie trzeba tam iść z taśmą mierniczą. Wystarczy jedna **proporcja** (równość dwóch ilorazów) – i to jest sedno **twierdzenia Talesa**, nazwanego od starożytnego greckiego matematyka Talesa z Miletu (VI w. p.n.e.). Ta sama zasada służy w geodezji, budownictwie i grafice komputerowej do wyznaczania niedostępnych odległości, dzielenia odcinków na równe części oraz obliczania części przekątnych w trapezach.

```recap
title: Zanim zaczniesz – trzy podstawy przydatne w tej lekcji
tabs:
  - label: Trójkąty podobne (cecha KK)
    text: |
      Dwa trójkąty o dwóch parach równych kątów są podobne – wszystkie ich odpowiadające boki zmieniają się w tej samej skali. Z tego właśnie wynika twierdzenie Talesa.
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-1
  - label: Kąty przy prostych równoległych i w trapezie
    text: |
      Prosta przecinająca dwie proste równoległe tworzy równe kąty odpowiadające oraz równe kąty naprzemianległe. Przy przecięciu dwóch prostych równe są kąty wierzchołkowe.
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/katy-i-przekatne-czworokatow
  - label: Ułamki i mnożenie na krzyż
    text: |
      Proporcję $\frac{a}{b} = \frac{c}{d}$ rozwiązujemy przez mnożenie na krzyż ($a \cdot d = b \cdot c$) lub pomnożenie obu stron przez mianownik.
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc
```

## Proste równoległe tną ramiona kąta

Ustalmy najpierw precyzyjne nazwy i oznaczenia. Drogi wychodzące z ronda to **ramiona kąta** (dwie półproste wychodzące z jednego punktu zwanego **wierzchołkiem** $O$). Ulice to dwie **proste równoległe** $k$ i $l$ (proste na płaszczyźnie, które nigdy się nie przecinają – piszemy $k \parallel l$).

Na pierwszym ramieniu leżą punkty $O$, $A$, $B$, a na drugim odpowiadające im punkty $O$, $A'$, $B'$ (apostrof w $A'$, czytany „A prim”, oznacza po prostu bliźniaczy punkt na drugim ramieniu, a nie żadne działanie). Zapis $|OA|$ oznacza długość odcinka $OA$. Mówimy, że odcinki są **proporcjonalne**, gdy stosunek ich długości na jednym ramieniu jest równy stosunkowi odpowiadających odcinków na drugim ramieniu.

```callout
kind: definicja
title: Twierdzenie Talesa
text: |
  Jeżeli ramiona kąta o wierzchołku $O$ przetniemy dwiema prostymi równoległymi – pierwszą w punktach $A$ i $A'$, drugą w punktach $B$ i $B'$ – to odcinki wyznaczone przez te proste na jednym ramieniu są proporcjonalne do odpowiednich odcinków na drugim ramieniu:

  $$
  \frac{|OA|}{|AB|} = \frac{|OA'|}{|A'B'|}, \qquad \frac{|OA|}{|OB|} = \frac{|OA'|}{|OB'|}
  $$
```

Sprawdź tę zależność w interaktywnej scenie, przesuwając prostą $k$ równolegle do $l$.

```scene
model: matematyka/tales-ramiona-kata
title: Ramiona kąta i dwie proste równoległe
caption: 'Przeciągnij punkt $A$ po ramieniu albo użyj suwaka – prosta $k$ przesuwa się równolegle do $l$. Niebieskie są odcinki od wierzchołka $O$, fioletowe – odcinki między prostymi.'
height: 440
params: { tryb: kat, ob: 8, obp: 12, bbp: 10, oa: 2, pokaz: ramiona }
controls:
  - { id: oa, label: 'Długość OA', type: slider, min: 0.5, max: 7.5, step: 0.5, value: 2 }
  - id: pokaz
    label: Porównaj
    type: choice
    value: ramiona
    options: [{ value: ramiona, label: odcinki na ramionach }, { value: rownolegle, label: odcinki na prostych k i l }, { value: trojkaty, label: trójkąty podobne }]
steps:
  - title: Cztery odcinki na ramionach
    text: 'Na pierwszym ramieniu: $OA = 2$ i $AB = 6$. Na drugim: $OA'' = 3$ i $A''B'' = 9$. Stosunki są równe: $2 : 6 = 3 : 9 = \frac{1}{3}$.'
    focus: ramiona
    state: { oa: 2, pokaz: ramiona }
  - title: Przesuwamy prostą k
    text: 'Dla $OA = 6$ odcinki są inne: $6$ i $2$ oraz $9$ i $3$. Stosunki znów są równe: $6 : 2 = 9 : 3 = 3$. Dopóki $k \parallel l$, oba ramiona dzielą się w tej samej proporcji.'
    focus: proporcje
    state: { oa: 6, pokaz: ramiona }
  - title: Od wierzchołka do całego ramienia
    text: 'Działa też stosunek do całego ramienia: $OA : OB = 6 : 8 = \frac{3}{4}$ i $OA'' : OB'' = 9 : 12 = \frac{3}{4}$.'
    focus: proporcje
    state: { oa: 6, pokaz: ramiona }
  - title: Odcinki na prostych równoległych
    text: 'Dla $OA = 4$: $AA'' : BB'' = 5 : 10 = \frac{1}{2}$. To tyle samo co $OA : OB = 4 : 8$, ale **nie** tyle co $OA : AB = 4 : 4 = 1$.'
    focus: rownolegle
    state: { oa: 4, pokaz: rownolegle }
  - title: Skąd to wiadomo
    text: 'Trójkąty $OAA''$ i $OBB''$ mają wspólny kąt przy $O$ i równe kąty odpowiadające przy prostych $k$ i $l$. Są podobne – mały trójkąt to pomniejszony duży.'
    focus: trojkaty
    state: { oa: 4, pokaz: trojkaty }
  - title: Twoja kolej
    text: 'Ustaw $OA = 5$. Ile wynosi $AB$? Przewidź $OA''$ z proporcji, a potem sprawdź na rysunku.'
    state: { oa: 2, pokaz: ramiona }
parts:
  - id: ramiona
    name: Ramiona kąta
    text: 'Odcinki od wierzchołka $O$ (niebieskie) i odcinki między prostymi (fioletowe) z długościami.'
  - id: rownolegle
    name: Proste k i l
    text: 'Dwie proste równoległe i odcinki $AA''$, $BB''$, które wycinają na nich ramiona.'
  - id: trojkaty
    name: Trójkąty OAA′ i OBB′
    text: 'Widoczne po wybraniu „trójkąty podobne”. Mały trójkąt to pomniejszony duży.'
  - id: proporcje
    name: Stosunki
    text: 'Stosunki policzone z długości na rysunku. Równe są wyróżnione.'
```

### Dlaczego to prawda

Kluczem są **kąty odpowiadające** – kąty leżące w tym samym położeniu względem dwóch prostych równoległych przeciętych trzecią prostą (ramieniem kąta). Przy prostych równoległych kąty odpowiadające są zawsze równe, a to natychmiast uruchamia podobieństwo trójkątów z cechy **KK** (dwa równe kąty):

```steps
title: Z podobieństwa do proporcji Talesa
steps:
  - text: 'Trójkąty $OAA''$ i $OBB''$ są podobne (cecha KK): mają wspólny kąt przy $O$, a kąty przy $A$ i $B$ są równe jako kąty odpowiadające przy $k \parallel l$.'
  - text: 'Oznacz skalę przez $s$. Wtedy $|OA| = s \cdot |OB|$ oraz $|OA''| = s \cdot |OB''|$. To jest druga proporcja z twierdzenia: $\frac{|OA|}{|OB|} = \frac{|OA''|}{|OB''|} = s$.'
  - text: 'Odcinek między prostymi to reszta ramienia: $|AB| = |OB| - |OA| = (1 - s)|OB|$. Tak samo $|A''B''| = (1 - s)|OB''|$.'
  - text: 'Dzielimy: $\frac{|OA|}{|AB|} = \frac{s \cdot |OB|}{(1 - s) \cdot |OB|} = \frac{s}{1 - s}$. Na drugim ramieniu wychodzi ten sam iloraz $\frac{s}{1 - s}$.'
  - title: Wniosek
    text: 'Obie proporcje twierdzenia Talesa wynikają z jednego podobieństwa trójkątów.'
done: Rozumiem
```

Wracamy do ronda. Mamy $|OA| = 300$, $|AB| = 500$ i $|OA'| = 450$, a szukamy $|A'B'|$.

```derivation
title: Przykład 1 – odległość wzdłuż drugiej drogi
task: '\frac{|OA|}{|AB|} = \frac{|OA''|}{|A''B''|}'
idea: 'Ulice są równoległe, więc stosujemy twierdzenie Talesa: stosunek odcinka od ronda do bliższej ulicy do odcinka między ulicami jest taki sam na obu drogach. Oznaczamy szukaną długość przez $x$.'
steps:
  - eq: '\frac{300}{500} = \frac{450}{x}'
    op: 'Mnożymy na krzyż'
    why: 'Proporcja $\frac{a}{b} = \frac{c}{d}$ jest równoważna równości $ad = bc$, gdy $b \neq 0$ i $d \neq 0$.'
  - eq: '300x = 500 \cdot 450'
    op: 'Dzielimy przez $300$'
  - eq: 'x = 750'
final: '|A''B''| = 750\ \text{m}'
result: 'Wzdłuż drugiej drogi ulice dzieli $750\ \text{m}$. Sprawdzenie: $300 : 500 = 0{,}6$ i $450 : 750 = 0{,}6$.'
```

## Odcinki na prostych równoległych – uwaga na pułapkę

Czasem szukamy długości odcinka leżącego **na** prostej równoległej, np. $|AA'|$. Wtedy twierdzenie Talesa o ramionach nie wystarcza – korzystamy z podobieństwa trójkątów $OAA'$ i $OBB'$. Ich odpowiednie boki to $OA$ i $OB$, a nie $OA$ i $AB$.

$$
\frac{|AA'|}{|BB'|} = \frac{|OA|}{|OB|}
$$

```callout
kind: uwaga
title: Najczęstszy błąd
text: 'Proporcja $\frac{|AA''|}{|BB''|} = \frac{|OA|}{|AB|}$ jest **fałszywa**. Odcinek $AB$ nie jest bokiem żadnego z trójkątów, w których leżą $AA''$ i $BB''$. Gdy w proporcji występuje odcinek na prostej równoległej, ramię liczymy zawsze od wierzchołka $O$.'
```

```derivation
title: Przykład 2 – odcinek na prostej równoległej
intro: 'Ramiona kąta o wierzchołku $O$ przecięto prostymi równoległymi. $|OA| = 4$, $|AB| = 6$, $|BB''| = 15$. Oblicz $|AA''|$.'
task: '\frac{|AA''|}{|BB''|} = \frac{|OA|}{|OB|}'
idea: 'Odcinki $AA''$ i $BB''$ są bokami trójkątów podobnych $OAA''$ i $OBB''$, więc porównujemy je z całymi ramionami: $|OB| = 4 + 6 = 10$.'
steps:
  - eq: '\frac{|AA''|}{15} = \frac{4}{10}'
    op: 'Mnożymy obie strony przez $15$'
  - eq: '|AA''| = \frac{4 \cdot 15}{10} = 6'
final: '|AA''| = 6'
result: 'Błędna proporcja z $|AB| = 6$ dałaby $\frac{4}{6} \cdot 15 = 10$ – to nie jest poprawny wynik.'
```

## Układ klepsydry

Proste równoległe mogą leżeć także po **przeciwnych** stronach punktu $O$, w którym przecinają się dwie inne proste. Taki układ widać w **trapezie**: jego równoległe podstawy $AB$ i $CD$ leżą po przeciwnych stronach punktu $S$, w którym przecinają się przekątne. Powstają dwa trójkąty stykające się wierzchołkiem jak dwie połówki klepsydry.

Dlaczego te dwa trójkąty są zawsze podobne (cecha KK)? Kąty przy punkcie $S$ są **kątami wierzchołkowymi** (leżą naprzeciw siebie przy przecięciu dwóch prostych), więc są równe. Kąty przy podstawach są **kątami naprzemianległymi** (leżą po przeciwnych stronach przekątnej między prostymi równoległymi), więc też są równe!

```callout
kind: zapamietaj
title: Twierdzenie Talesa w klepsydrze
text: 'Dwie proste przecinają się w punkcie $O$, a dwie proste równoległe leżą po przeciwnych stronach $O$. Wtedy odcinki od $O$ na jednej prostej są proporcjonalne do odpowiednich odcinków od $O$ na drugiej prostej – tak samo jak na ramionach kąta.'
```

Zobacz, jak ten układ działa dla przekątnych trapezu w interaktywnej scenie.

```scene
model: matematyka/tales-ramiona-kata
title: Przekątne trapezu – układ klepsydry
caption: 'Podstawy AB i CD są równoległe. Suwak zmienia długość podstawy CD.'
height: 440
params: { tryb: klepsydra, ab: 12, cd: 8, ac: 15, h: 7, katy: false, wynik: false }
controls:
  - { id: cd, label: 'Podstawa CD', type: slider, min: 3, max: 11, step: 1, value: 8 }
steps:
  - title: Gdzie S dzieli przekątną?
    text: 'Podstawy mają długości $12$ i $8$, przekątna $AC$ ma długość $15$. Na jakie części dzieli ją punkt $S$?'
    focus: przekatne
    state: { cd: 8, katy: false, wynik: false }
  - title: Dwa trójkąty podobne
    text: 'Przy $S$ są kąty wierzchołkowe, a przy podstawach – kąty naprzemianległe. Trójkąty $CSD$ i $ASB$ są podobne.'
    focus: trojkaty
    state: { cd: 8, katy: true, wynik: false }
  - title: Proporcja jak u Talesa
    text: '$CS : AS = CD : AB = 8 : 12 = 2 : 3$. Przekątną $15$ dzielimy na $2 + 3 = 5$ części po $3$: $CS = 6$, $AS = 9$.'
    focus: proporcje
    state: { cd: 8, katy: true, wynik: true }
  - title: Twoja kolej
    text: 'Zmieniaj podstawę $CD$. Gdy długości podstaw są coraz bliższe, punkt $S$ zbliża się do środka przekątnej. Dlaczego?'
    state: { cd: 8, katy: false, wynik: true }
parts:
  - id: podstawy
    name: Podstawy AB i CD
    text: 'Dwie proste równoległe po przeciwnych stronach punktu $S$.'
  - id: przekatne
    name: Przekątne
    text: 'Przekątna $AC$ z częściami $AS$ i $CS$.'
  - id: trojkaty
    name: Trójkąty CSD i ASB
    text: 'Trójkąty podobne – ich odpowiednie boki są w stosunku $CD : AB$.'
  - id: proporcje
    name: Stosunki
    text: 'Proporcja z podobieństwa i długości części przekątnej.'
```

## Zastosowanie: podział odcinka na równe części

Jak podzielić odcinek $AB$ na trzy równe części, jeśli linijka nie ma podziałki? Pomaga twierdzenie Talesa i pomocnicza **półprosta** (linia zaczynająca się w punkcie $A$ i biegnąca prosto bez końca w jedną stronę).

```steps
title: Podział odcinka na trzy równe części
steps:
  - text: 'Z punktu $A$ poprowadź dowolną półprostą, inną niż $AB$.'
  - text: 'Cyrklem odłóż na niej trzy równe odcinki: $AP_1$, $P_1P_2$, $P_2P_3$.'
  - text: 'Połącz punkt $P_3$ z punktem $B$.'
  - text: 'Przez $P_1$ i $P_2$ poprowadź proste równoległe do $P_3B$. Przetną odcinek $AB$ w punktach $Q_1$ i $Q_2$.'
  - title: Dlaczego to działa
    text: 'Półprosta i odcinek $AB$ to ramiona kąta o wierzchołku $A$, przecięte prostymi równoległymi. Z twierdzenia Talesa odcinki na $AB$ są w tym samym stosunku co równe odcinki na półprostej – więc też są równe.'
done: Rozumiem
```

## Ćwiczenia

```reveal
title: Zadanie 1 – ramiona kąta
prompt: 'Ramiona kąta o wierzchołku $O$ przecięto prostymi równoległymi: pierwsza przechodzi przez $A$ i $A''$, druga przez $B$ i $B''$. a) $|OA| = 6$, $|AB| = 4$, $|OA''| = 9$. Oblicz $|A''B''|$. b) $|OA| = 5$, $|OB| = 8$, $|BB''| = 12$. Oblicz $|AA''|$.'
hint: 'W b) szukany odcinek leży na prostej równoległej – ramiona liczysz od wierzchołka.'
parts:
  - label: 'a)'
    task: '\frac{|OA|}{|AB|} = \frac{|OA''|}{|A''B''|}'
    steps:
      - eq: '\frac{6}{4} = \frac{9}{x}'
        op: 'Mnożymy na krzyż'
      - eq: '6x = 36'
        op: 'Dzielimy przez $6$'
      - eq: 'x = 6'
    final: '|A''B''| = 6'
  - label: 'b)'
    task: '\frac{|AA''|}{|BB''|} = \frac{|OA|}{|OB|}'
    idea: 'Trójkąty $OAA''$ i $OBB''$ są podobne, więc dzielimy przez całe ramię $OB$.'
    steps:
      - eq: '\frac{x}{12} = \frac{5}{8}'
        op: 'Mnożymy obie strony przez $12$'
      - eq: 'x = \frac{5 \cdot 12}{8} = 7{,}5'
    final: '|AA''| = 7{,}5'
```

```reveal
title: Zadanie 2 – pochylnia z podporą
prompt: 'Pochylnia zaczyna się na ziemi w punkcie $O$. W odległości $2{,}4\ \text{m}$ od $O$ (mierząc po ziemi) stoi pionowa podpora wysokości $1\ \text{m}$, a odcinek pochylni od $O$ do szczytu podpory ma $2{,}6\ \text{m}$. Pochylnia kończy się nad punktem odległym od $O$ o $6\ \text{m}$. a) Na jakiej wysokości jest koniec pochylni? b) Jak długi jest odcinek pochylni od podpory do końca?'
hint: 'Pionowe odcinki są do siebie równoległe. Ziemia i pochylnia to ramiona kąta o wierzchołku $O$.'
parts:
  - label: 'a) Wysokość końca'
    task: '\frac{h}{1} = \frac{6}{2{,}4}'
    idea: 'Wysokości leżą na prostych równoległych, więc porównujemy je z całymi odcinkami na ziemi liczonymi od $O$.'
    steps:
      - eq: 'h = \frac{6}{2{,}4} = 2{,}5'
    final: 'h = 2{,}5\ \text{m}'
  - label: 'b) Reszta pochylni'
    task: '\frac{2{,}4}{3{,}6} = \frac{2{,}6}{x}'
    idea: 'Na ziemi od podpory do końca jest $6 - 2{,}4 = 3{,}6\ \text{m}$. Stosujemy twierdzenie Talesa dla odcinków na ramionach.'
    steps:
      - eq: '2{,}4x = 3{,}6 \cdot 2{,}6'
        op: 'Dzielimy przez $2{,}4$'
      - eq: 'x = \frac{9{,}36}{2{,}4} = 3{,}9'
    final: 'x = 3{,}9\ \text{m}'
result: 'Sprawdzenie: cała pochylnia ma $2{,}6 + 3{,}9 = 6{,}5\ \text{m}$, a $6{,}5 : 2{,}6 = 6 : 2{,}4 = 2{,}5$ – ten sam stosunek co wysokości.'
```

```reveal
title: Zadanie 3 – przekątne trapezu
prompt: 'W trapezie $ABCD$ podstawy mają długości $|AB| = 10$ i $|CD| = 4$. Przekątne przecinają się w punkcie $S$, a przekątna $AC$ ma długość $21$. Oblicz $|CS|$ i $|AS|$.'
hint: 'Przekątna dzieli się w takim stosunku, w jakim są podstawy.'
idea: 'Układ klepsydry: $\frac{|CS|}{|AS|} = \frac{|CD|}{|AB|} = \frac{4}{10} = \frac{2}{5}$. Przekątną dzielimy na $2 + 5 = 7$ równych części.'
steps:
  - eq: '21 : 7 = 3'
    op: 'Część przy krótszej podstawie to $2$ takie kawałki, przy dłuższej – $5$'
  - eq: '|CS| = 2 \cdot 3 = 6, \quad |AS| = 5 \cdot 3 = 15'
final: '|CS| = 6, \quad |AS| = 15'
```

## Sprawdź się

```quiz
title: Twierdzenie Talesa
questions:
  - question: 'Ramiona kąta o wierzchołku $O$ przecięto prostymi równoległymi $AA''$ i $BB''$ (punkty $A$, $B$ na jednym ramieniu). Która proporcja jest **fałszywa**?'
    options:
      - text: '$\frac{|AA''|}{|BB''|} = \frac{|OA|}{|AB|}$'
        correct: true
        feedback: 'Odcinki na prostych równoległych porównujemy z całymi ramionami: $\frac{|AA''|}{|BB''|} = \frac{|OA|}{|OB|}$.'
      - text: '$\frac{|OA|}{|AB|} = \frac{|OA''|}{|A''B''|}$'
        feedback: 'To jest twierdzenie Talesa – proporcja prawdziwa.'
      - text: '$\frac{|OA|}{|OB|} = \frac{|OA''|}{|OB''|}$'
        feedback: 'To też jest prawdziwa postać twierdzenia Talesa.'
  - question: '$|OA| = 4$, $|AB| = 2$, $|OA''| = 6$. Ile wynosi $|A''B''|$?'
    options:
      - text: '$3$'
        correct: true
        feedback: '$\frac{4}{2} = \frac{6}{x}$, więc $x = 3$.'
      - text: '$4$'
        feedback: 'Sprawdź: $4 : 2 = 2$, a $6 : 4 = 1{,}5$ – stosunki nie są równe.'
      - text: '$12$'
        feedback: 'Odwrócona proporcja. Stosunek $OA'' : A''B''$ musi być taki sam jak $OA : AB = 2$.'
  - question: '$|OA| = 3$, $|OB| = 9$, $|BB''| = 6$. Ile wynosi $|AA''|$?'
    options:
      - text: '$2$'
        correct: true
        feedback: '$\frac{|AA''|}{6} = \frac{3}{9}$, więc $|AA''| = 2$.'
      - text: '$3$'
        feedback: 'To wynik błędnej proporcji z odcinkiem $AB = 6$: $\frac{3}{6} \cdot 6 = 3$.'
      - text: '$18$'
        feedback: '$AA''$ leży bliżej wierzchołka, więc jest krótszy od $BB''$.'
  - question: 'W trapezie podstawy mają długości $12$ i $4$. Przekątne przecinają się w $S$, a krótszy odcinek przekątnej $AC$ ma długość $3$. Ile wynosi cała przekątna $AC$?'
    options:
      - text: '$12$'
        correct: true
        feedback: 'Części przekątnej są w stosunku $4 : 12 = 1 : 3$, więc dłuższa część ma $9$, a całość $3 + 9 = 12$.'
      - text: '$9$'
        feedback: '$9$ to tylko dłuższa część przekątnej.'
      - text: '$6$'
        feedback: 'Części nie są równe – stosunek podstaw to $1 : 3$.'
  - question: 'Kiedy można zastosować twierdzenie Talesa do dwóch prostych przecinających ramiona kąta?'
    options:
      - text: 'gdy te proste są równoległe'
        correct: true
        feedback: 'Równoległość daje równe kąty odpowiadające, a z nich – podobieństwo trójkątów.'
      - text: 'gdy te proste są prostopadłe do jednego ramienia'
        feedback: 'Wystarczy, że są równoległe – prostopadłość nie jest potrzebna. Jeśli obie są prostopadłe do tego samego ramienia, to są równoległe.'
      - text: 'zawsze'
        feedback: 'Bez równoległości stosunki na ramionach są zwykle różne – sprawdź w scenie.'
```

## Podsumowanie

- Twierdzenie Talesa: proste równoległe przecinające ramiona kąta wyznaczają na ramionach odcinki proporcjonalne, np. $\frac{|OA|}{|AB|} = \frac{|OA'|}{|A'B'|}$.
- Twierdzenie wynika z podobieństwa trójkątów $OAA'$ i $OBB'$.
- Odcinki leżące na prostych równoległych porównujemy z całymi ramionami: $\frac{|AA'|}{|BB'|} = \frac{|OA|}{|OB|}$ – nigdy z $|AB|$.
- Te same proporcje działają w układzie klepsydry, np. dla przekątnych trapezu.
- Twierdzenie Talesa pozwala obliczać odległości bez mierzenia i dzielić odcinek na równe części.
