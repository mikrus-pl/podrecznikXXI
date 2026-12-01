---
title: Kąty w trójkącie – obliczenia z uzasadnieniem
requirements: ["kl7-8.VIII.6"]
minutes: 45
status: szkic
goals:
  - uzasadnisz, dlaczego suma kątów wewnętrznych każdego trójkąta wynosi 180°,
  - obliczysz kąt zewnętrzny trójkąta i kąty trójkąta równoramiennego,
  - rozwiążesz zadania, w których trzeba połączyć kilka własności, i podasz powód każdego kroku.
keywords: [suma kątów trójkąta, kąt zewnętrzny, trójkąt równoramienny, kąty przy podstawie, dwusieczna, uzasadnienie]
---

## Pewność zamiast pomiaru

Z klasy V wiesz, że kąty trójkąta dają razem $180^\circ$. Sprawdzaliśmy to, odrywając rogi papierowego trójkąta. Taki pokaz sprawdza jednak tylko kilka trójkątów. Teraz zapiszemy **dowód**, który działa dla każdego trójkąta – wystarczą do niego kąty naprzemianległe z poprzedniej lekcji.

```scene
model: matematyka/rogi-trojkata
title: Prosta równoległa przez wierzchołek
caption: 'Przeciągaj wierzchołki trójkąta. Suwak przenosi kąty przy A i B do wierzchołka C.'
height: 450
params: { figura: trojkat, pokaz: rownolegla }
controls:
  - id: ksztalt
    label: Trójkąt
    type: choice
    value: ostrokatny
    options:
      - { value: ostrokatny, label: ostrokątny }
      - { value: prostokatny, label: prostokątny }
      - { value: rozwartokatny, label: rozwartokątny }
  - { id: oderwij, label: Przenieś kąty, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
steps:
  - title: Dowolny trójkąt
    text: 'Trójkąt $ABC$ i jego kąty $\alpha$, $\beta$, $\gamma$. Chcemy wykazać, że $\alpha + \beta + \gamma = 180^\circ$.'
    state: { ksztalt: ostrokatny, oderwij: 0, pokaz: rownolegla, suma: false }
  - title: Prosta równoległa
    text: 'Przez wierzchołek $C$ prowadzimy prostą równoległą do boku $AB$. Bok $AC$ jest sieczną tych dwóch prostych równoległych.'
    state: { ksztalt: ostrokatny, oderwij: 0, pokaz: rownolegla, suma: false }
    focus: rownolegla
  - title: Kąty naprzemianległe
    text: 'Kąt przy $A$ i kąt przy $C$ między bokiem $AC$ a nową prostą to kąty naprzemianległe – są równe. Tak samo kąt przy $B$ i kąt po drugiej stronie, przy boku $BC$.'
    state: { ksztalt: ostrokatny, oderwij: 100, pokaz: rownolegla, suma: false }
  - title: Kąt półpełny
    text: 'Przy $C$ leżą teraz obok siebie $\alpha$, $\gamma$ i $\beta$, a razem wypełniają kąt półpełny przy prostej. Dlatego $\alpha + \beta + \gamma = 180^\circ$.'
    state: { ksztalt: ostrokatny, oderwij: 100, pokaz: rownolegla, suma: true }
    focus: polpelny
  - title: Każdy trójkąt
    text: 'Zmień kształt albo przeciągnij wierzchołki. Rozumowanie nie zależy od rysunku, więc działa dla każdego trójkąta.'
    state: { ksztalt: rozwartokatny, oderwij: 100, pokaz: rownolegla, suma: true }
parts:
  - id: kat-alfa
    name: Kąt α
    text: 'Kąt przy wierzchołku $A$.'
  - id: kat-beta
    name: Kąt β
    text: 'Kąt przy wierzchołku $B$.'
  - id: kat-gamma
    name: Kąt γ
    text: 'Kąt przy wierzchołku $C$.'
  - id: rownolegla
    name: Prosta równoległa
    text: 'Prosta przez $C$ równoległa do $AB$. Proste $AC$ i $BC$ przecinają obie proste równoległe – są ich siecznymi.'
  - id: polpelny
    name: Kąt półpełny
    text: 'Trzy kąty obok siebie wzdłuż prostej – razem $180^\circ$.'
```

## Kąt zewnętrzny

Przedłuż bok trójkąta za wierzchołek. Między przedłużeniem a sąsiednim bokiem powstaje **kąt zewnętrzny** trójkąta. Jest przyległy do kąta wewnętrznego przy tym wierzchołku.

```steps
title: Ile ma kąt zewnętrzny?
steps:
  - text: 'Kąt zewnętrzny przy $C$ i kąt $\gamma$ są przyległe: razem $180^\circ$. Kąt zewnętrzny to więc $180^\circ - \gamma$.'
  - text: 'Z sumy kątów trójkąta: $\alpha + \beta = 180^\circ - \gamma$.'
  - title: Wniosek
    text: 'Kąt zewnętrzny przy $C$ jest równy sumie dwóch kątów wewnętrznych, które do niego **nie** przylegają: $\alpha + \beta$.'
  - text: 'Przykład: kąty $\alpha = 50^\circ$ i $\beta = 65^\circ$. Kąt zewnętrzny przy $C$ ma $50^\circ + 65^\circ = 115^\circ$, a $\gamma = 180^\circ - 115^\circ = 65^\circ$.'
done: Jasne
```

## Trójkąt równoramienny

Trójkąt równoramienny ma dwa równe boki – **ramiona**. Trzeci bok to **podstawa**. Kąty przy podstawie są równe. Dlatego jeden kąt wystarczy, żeby obliczyć dwa pozostałe.

```scene
model: matematyka/rogi-trojkata
title: Jeden kąt wystarczy
caption: 'Zmieniaj kąt między ramionami. Oba kąty przy podstawie zmieniają się razem i są równe.'
height: 420
params: { figura: trojkat, ksztalt: rownoramienny }
controls:
  - { id: kat, label: Kąt między ramionami, type: slider, min: 10, max: 170, step: 1, value: 40, unit: "°" }
steps:
  - title: Znany kąt między ramionami
    text: 'Kąt między ramionami: $40^\circ$. Na dwa równe kąty przy podstawie zostaje $140^\circ$, czyli po $70^\circ$.'
    state: { kat: 40 }
  - title: Znany kąt przy podstawie
    text: 'Kąty przy podstawie po $65^\circ$ to razem $130^\circ$. Między ramionami zostaje $50^\circ$.'
    state: { kat: 50 }
  - title: Kąt rozwarty
    text: 'Kąt rozwarty może leżeć tylko między ramionami. Dwa kąty rozwarte przy podstawie dałyby więcej niż $180^\circ$.'
    state: { kat: 120 }
parts:
  - id: kat-gamma
    name: Kąt między ramionami
    text: 'Leży naprzeciwko podstawy.'
  - id: kat-alfa
    name: Kąt przy podstawie
    text: 'Równy drugiemu kątowi przy podstawie.'
  - id: kat-beta
    name: Drugi kąt przy podstawie
    text: 'Ma tę samą miarę co pierwszy.'
```

```callout
kind: zapamietaj
title: Własności, z których korzystamy
text: |-
  - Suma kątów wewnętrznych trójkąta: $180^\circ$.
  - Kąt zewnętrzny trójkąta = suma dwóch kątów wewnętrznych do niego nieprzyległych.
  - W trójkącie równoramiennym kąty przy podstawie są równe. Gdy kąt między ramionami to $\gamma$, każdy kąt przy podstawie ma $\frac{180^\circ - \gamma}{2}$.
  - Odwrotnie: jeśli dwa kąty trójkąta są równe, to trójkąt jest równoramienny – równe są boki leżące naprzeciwko tych kątów.
```

## Zadania wieloetapowe

W trudniejszych zadaniach własności łączą się w łańcuch. Przy każdym kroku zapisz krótko, skąd wiesz, że jest prawdziwy.

```derivation
title: Przykład 1 – dwusieczna w trójkącie równoramiennym
intro: 'Trójkąt $ABC$ jest równoramienny: $AC = BC$, a kąt przy $C$ ma $36^\circ$. **Dwusieczna** kąta przy $A$ (półprosta, która dzieli ten kąt na dwa równe kąty) przecina bok $BC$ w punkcie $D$. Oblicz kąty trójkątów $ADC$ i $ABD$.'
idea: 'Najpierw kąty trójkąta $ABC$, potem połowa kąta przy $A$, a na końcu suma kątów w każdym z małych trójkątów.'
steps:
  - eq: '\angle A = \angle B = \frac{180^\circ - 36^\circ}{2} = 72^\circ'
    op: 'Dwusieczna dzieli kąt przy $A$ na pół'
    why: 'Ramiona $AC$ i $BC$ są równe, więc $AB$ jest podstawą, a kąty przy podstawie są równe.'
  - eq: '\angle CAD = \angle DAB = 36^\circ'
    op: 'Suma kątów w trójkącie $ADC$'
  - eq: '\angle ADC = 180^\circ - 36^\circ - 36^\circ = 108^\circ'
    op: 'Kąt $ADB$ jest przyległy do kąta $ADC$'
  - eq: '\angle ADB = 180^\circ - 108^\circ = 72^\circ'
final: 'ADC:\ 36^\circ,\ 36^\circ,\ 108^\circ \qquad ABD:\ 36^\circ,\ 72^\circ,\ 72^\circ'
result: 'Sprawdzenie dla $ABD$: $36^\circ + 72^\circ + 72^\circ = 180^\circ$. Oba małe trójkąty mają po dwa równe kąty, więc też są równoramienne: $AD = DC$ i $AB = AD$.'
```

```derivation
title: Przykład 2 – kąty opisane wyrażeniami
task: '\alpha = x,\quad \beta = 2x,\quad \gamma = x + 20^\circ'
idea: 'Suma trzech kątów to $180^\circ$ – z tego układamy równanie.'
steps:
  - eq: 'x + 2x + x + 20^\circ = 180^\circ'
    op: 'Redukujemy wyrazy podobne'
  - eq: '4x + 20^\circ = 180^\circ'
    op: 'Odejmujemy $20^\circ$ i dzielimy przez $4$'
  - eq: 'x = 40^\circ'
final: '\alpha = 40^\circ,\ \beta = 80^\circ,\ \gamma = 60^\circ'
```

## Ćwiczenia

```reveal
title: Zadanie 1 – oblicz kąty trójkąta
prompt: |
  Oblicz miary kątów trójkąta, jeśli:  
  a) kąty mają się do siebie jak $2 : 3 : 4$,  
  b) trójkąt jest równoramienny, a kąt zewnętrzny przy podstawie ma $110^\circ$,  
  c) trójkąt jest prostokątny i jeden z kątów ostrych jest $4$ razy większy od drugiego.
hint: 'W c) pamiętaj, że jeden kąt ma $90^\circ$, więc oba kąty ostre dają razem $90^\circ$.'
parts:
  - label: 'a)'
    task: '2k + 3k + 4k = 180^\circ'
    idea: 'Kąty to $2$, $3$ i $4$ jednakowe części – razem $9$ części.'
    steps:
      - eq: '9k = 180^\circ,\quad k = 20^\circ'
    final: '40^\circ,\ 60^\circ,\ 80^\circ'
  - label: 'b)'
    task: '\text{kąt zewnętrzny przy podstawie} = 110^\circ'
    idea: 'Kąt przy podstawie jest przyległy do kąta zewnętrznego. Drugi kąt przy podstawie jest mu równy.'
    steps:
      - eq: '180^\circ - 110^\circ = 70^\circ'
        op: 'Kąt między ramionami'
      - eq: '180^\circ - 2 \cdot 70^\circ = 40^\circ'
    final: '70^\circ,\ 70^\circ,\ 40^\circ'
  - label: 'c)'
    task: 'x + 4x = 90^\circ'
    steps:
      - eq: '5x = 90^\circ,\quad x = 18^\circ'
    final: '90^\circ,\ 18^\circ,\ 72^\circ'
```

```reveal
title: Zadanie 2 – boki trójkąta równoramiennego
prompt: |
  a) Obwód trójkąta równoramiennego wynosi $32\ \text{cm}$, a podstawa ma $10\ \text{cm}$. Jaką długość ma ramię?  
  b) Ramię trójkąta równoramiennego ma $12\ \text{cm}$, a obwód $34\ \text{cm}$. Jaką długość ma podstawa?
hint: 'Obwód to podstawa i dwa równe ramiona.'
parts:
  - label: 'a)'
    task: '10 + 2r = 32'
    steps:
      - eq: '2r = 22,\quad r = 11'
    final: 'r = 11\ \text{cm}'
  - label: 'b)'
    task: 'p + 2 \cdot 12 = 34'
    steps:
      - eq: 'p = 34 - 24 = 10'
    final: 'p = 10\ \text{cm}'
```

```reveal
title: Zadanie 3 – uzasadnij
prompt: 'W trójkącie $ABC$ kąt przy $A$ ma $50^\circ$, a kąt zewnętrzny przy $C$ ma $100^\circ$. Uzasadnij, że trójkąt $ABC$ jest równoramienny, i wskaż jego równe boki.'
hint: 'Kąt zewnętrzny przy $C$ to suma kątów przy $A$ i $B$.'
idea: 'Z kąta zewnętrznego obliczamy kąt przy $B$, a potem kąt przy $C$. Dwa równe kąty oznaczają trójkąt równoramienny.'
steps:
  - eq: '\angle B = 100^\circ - 50^\circ = 50^\circ'
    op: 'Kąt przy $C$ jest przyległy do kąta zewnętrznego'
    why: 'Kąt zewnętrzny przy $C$ równa się sumie kątów przy $A$ i $B$, które do niego nie przylegają.'
  - eq: '\angle C = 180^\circ - 100^\circ = 80^\circ'
final: '\angle A = \angle B = 50^\circ'
result: 'Kąty przy $A$ i $B$ są równe, więc trójkąt jest równoramienny. Równe są boki leżące naprzeciwko tych kątów: $BC = AC$. Podstawą jest $AB$.'
```

## Sprawdź się

```quiz
title: Kąty w trójkącie
questions:
  - question: 'Dwa kąty trójkąta mają $47^\circ$ i $68^\circ$. Ile ma trzeci kąt?'
    options:
      - text: '$65^\circ$'
        correct: true
      - text: '$115^\circ$'
        feedback: 'To suma dwóch znanych kątów – tyle ma kąt zewnętrzny przy trzecim wierzchołku.'
      - text: '$245^\circ$'
        feedback: 'Znane kąty odejmujemy od $180^\circ$, a nie od $360^\circ$.'
      - text: '$75^\circ$'
        feedback: 'Sprawdź: $47^\circ + 68^\circ + 75^\circ = 190^\circ$.'
    explanation: '$180^\circ - 47^\circ - 68^\circ = 65^\circ$.'
  - question: 'Kąt zewnętrzny trójkąta przy wierzchołku $C$ ma $130^\circ$, a kąt przy $A$ ma $45^\circ$. Ile ma kąt przy $B$?'
    options:
      - text: '$85^\circ$'
        correct: true
      - text: '$50^\circ$'
        feedback: 'Tyle ma kąt wewnętrzny przy $C$. Kąt zewnętrzny to suma kątów przy $A$ i $B$.'
      - text: '$5^\circ$'
        feedback: 'Od kąta wewnętrznego przy $C$ odjęto kąt przy $A$. Skorzystaj z kąta zewnętrznego: $45^\circ + \angle B = 130^\circ$.'
      - text: '$135^\circ$'
        feedback: 'To $180^\circ - 45^\circ$. Skorzystaj z kąta zewnętrznego: $45^\circ + \angle B = 130^\circ$.'
    explanation: '$130^\circ = 45^\circ + \angle B$, więc $\angle B = 85^\circ$.'
  - question: 'W trójkącie równoramiennym kąt między ramionami ma $100^\circ$. Ile ma każdy kąt przy podstawie?'
    options:
      - text: '$40^\circ$'
        correct: true
      - text: '$80^\circ$'
        feedback: 'Na oba kąty przy podstawie zostaje $80^\circ$ – trzeba to jeszcze podzielić na dwa.'
      - text: '$100^\circ$'
        feedback: 'Dwa kąty po $100^\circ$ przy podstawie to już $200^\circ$ – więcej niż suma kątów trójkąta.'
      - text: '$50^\circ$'
        feedback: 'Na pół podzielono kąt między ramionami. Na kąty przy podstawie zostaje $180^\circ - 100^\circ = 80^\circ$.'
    explanation: '$(180^\circ - 100^\circ) : 2 = 40^\circ$.'
  - question: 'Jeden z kątów trójkąta równoramiennego ma $70^\circ$. Jakie mogą być pozostałe kąty?'
    multiple: true
    options:
      - text: '$70^\circ$ i $40^\circ$'
        correct: true
      - text: '$55^\circ$ i $55^\circ$'
        correct: true
      - text: '$70^\circ$ i $70^\circ$'
        feedback: 'Trzy kąty po $70^\circ$ dają $210^\circ$.'
      - text: '$110^\circ$ i $0^\circ$'
        feedback: 'Kąt trójkąta nie może mieć $0^\circ$.'
    explanation: 'Jeśli $70^\circ$ ma kąt przy podstawie, drugi przy podstawie też ma $70^\circ$, a trzeci $40^\circ$. Jeśli $70^\circ$ ma kąt między ramionami, kąty przy podstawie mają po $55^\circ$.'
  - question: 'Dlaczego w dowodzie sumy kątów trójkąta prowadzimy prostą równoległą do boku przez przeciwległy wierzchołek?'
    options:
      - text: 'Bo wtedy kąty przy podstawie pojawiają się przy wierzchołku jako kąty naprzemianległe i razem z trzecim kątem tworzą kąt półpełny.'
        correct: true
      - text: 'Bo prosta równoległa dzieli trójkąt na dwa równe trójkąty.'
        feedback: 'Prosta przez wierzchołek, równoległa do boku, leży poza trójkątem – niczego nie dzieli.'
      - text: 'Bo tak łatwiej zmierzyć kąty kątomierzem.'
        feedback: 'Dowód nie korzysta z pomiaru – działa dla każdego trójkąta.'
      - text: 'Bo kąty wierzchołkowe są równe.'
        feedback: 'W tym dowodzie korzystamy z kątów naprzemianległych przy prostych równoległych.'
```

## Podsumowanie

- Suma kątów wewnętrznych trójkąta to $180^\circ$ – wynika to z kątów naprzemianległych przy prostej równoległej poprowadzonej przez wierzchołek.
- Kąt zewnętrzny trójkąta jest równy sumie dwóch kątów wewnętrznych, które do niego nie przylegają.
- W trójkącie równoramiennym kąty przy podstawie są równe; dwa równe kąty oznaczają trójkąt równoramienny.
- W zadaniach wieloetapowych łączymy te własności z kątami przyległymi i wierzchołkowymi, a przy każdym kroku podajemy powód.
