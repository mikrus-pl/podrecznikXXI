---
title: Dwie proste na płaszczyźnie. Kąty odpowiadające i naprzemianległe
requirements: ["kl7-8.VIII.2", "kl7-8.VIII.3"]
minutes: 45
status: szkic
goals:
  - opiszesz i narysujesz wzajemne położenie dwóch prostych – przecinających się, prostopadłych i równoległych,
  - wyjaśnisz, dlaczego przy prostych równoległych kąty odpowiadające i naprzemianległe są równe,
  - rozpoznasz po kątach, czy dwie proste są równoległe,
  - obliczysz kąty w figurach z prostymi równoległymi, uzasadniając każdy krok.
keywords: [proste przecinające się, proste prostopadłe, proste równoległe, sieczna, kąty odpowiadające, kąty naprzemianległe, trapez]
---

## Jak mogą leżeć dwie proste?

Narysuj na kartce dwie proste. Przedłuż je w myślach w obie strony bez końca. Możliwości są tylko dwie.

- Proste mają **jeden punkt wspólny** – **przecinają się**. Jeśli przecinają się pod kątem prostym, są **prostopadłe**: $a \perp b$.
- Proste **nie mają punktów wspólnych** – są **równoległe**: $a \parallel b$. Biegną w tym samym kierunku i wszędzie są od siebie tak samo daleko.

Więcej punktów wspólnych dwie różne proste mieć nie mogą: przez dwa punkty przechodzi tylko jedna prosta. Gdy więc „dwie” proste mają dwa punkty wspólne, to jest to ta sama prosta narysowana dwa razy. Mówimy wtedy, że proste się **pokrywają**, i też zaliczamy je do równoległych.

| położenie | punkty wspólne | zapis |
|---|---|---|
| przecinają się | jeden | – |
| przecinają się pod kątem prostym | jeden | $a \perp b$ |
| równoległe | żadnego (albo wszystkie, gdy się pokrywają) | $a \parallel b$ |

## Prostopadłe i równoległe na kratce

Na kartce w kratkę prostą prostopadłą i równoległą można narysować bez ekierki. Wystarczy policzyć kratki „schodka”, który prowadzi wzdłuż prostej.

```scene
model: matematyka/ekierka-i-linijka
title: Schodek na kratce
caption: 'Odcinek AB to schodek: kilka kratek w prawo i kilka w górę (albo w dół). Suwak „Obrót” obraca schodek o ćwierć obrotu wokół A.'
height: 440
params: { tryb: kratka }
controls:
  - { id: dx, label: Kratki w prawo, type: slider, min: 1, max: 5, step: 1, value: 3 }
  - { id: dy, label: Kratki w górę, type: slider, min: -3, max: 3, step: 1, value: 1 }
  - { id: obrot, label: Obrót, type: slider, min: 0, max: 90, step: 5, value: 0, unit: "°" }
  - { id: rownolegly, label: Ten sam schodek z punktu C, type: toggle, value: false }
steps:
  - title: Schodek AB
    text: 'Z punktu $A$ do $B$ idziemy $3$ kratki w prawo i $1$ w górę. Ten schodek wyznacza kierunek prostej $AB$.'
    state: { dx: 3, dy: 1, obrot: 0, rownolegly: false, pulapka: false, prostokat: true }
    focus: schodek
  - title: Prosta równoległa
    text: 'Z punktu $C$ robimy **ten sam** schodek: $3$ w prawo, $1$ w górę. Odcinek $CD$ ma ten sam kierunek co $AB$, więc $CD \parallel AB$.'
    state: { dx: 3, dy: 1, obrot: 0, rownolegly: true, pulapka: false, prostokat: true }
    focus: rownolegly
  - title: Obracamy o ćwierć obrotu
    text: 'Obracamy prostokąt ze schodkiem o $90^\circ$ wokół $A$. Krok „w prawo” staje się krokiem „w górę”, a krok „w górę” – krokiem „w lewo”.'
    state: { dx: 3, dy: 1, obrot: 90, rownolegly: false, pulapka: false, prostokat: true }
    focus: obrocony
  - title: Prosta prostopadła
    text: 'Nowy schodek to $1$ w lewo i $3$ w górę. Prowadzi wzdłuż prostej prostopadłej do $AB$: obróciliśmy go o kąt prosty.'
    state: { dx: 3, dy: 1, obrot: 90, rownolegly: false, pulapka: false, prostokat: false }
  - title: Pułapka
    text: 'Gdy tylko zamienimy liczby, a kierunków nie zmienimy – $1$ w prawo, $3$ w górę – powstanie kąt ostry, a nie prosty.'
    state: { dx: 3, dy: 1, obrot: 90, rownolegly: false, pulapka: true, prostokat: false }
    focus: pulapka
parts:
  - id: odcinek-ab
    name: Odcinek AB
    text: 'Leży na prostej, do której szukamy równoległej i prostopadłej.'
  - id: schodek
    name: Schodek
    text: 'Ile kratek w poziomie i ile w pionie trzeba przejść z $A$ do $B$.'
  - id: rownolegly
    name: Ten sam schodek
    text: 'Te same kroki z innego punktu dają odcinek równoległy.'
  - id: obrocony
    name: Obrócony schodek
    text: 'Schodek obrócony o $90^\circ$ wyznacza kierunek prostopadły.'
  - id: pulapka
    name: Pułapka
    text: 'Zamiana liczb bez zmiany kierunku jednego kroku nie daje kąta prostego.'
```

## Dwie proste i sieczna

Teraz dwie proste $a$ i $b$ przetnij trzecią prostą $c$. Prostą $c$ nazywamy **sieczną**. Powstają dwa skrzyżowania i osiem kątów. Pary tych kątów mają nazwy:

- **kąty odpowiadające** leżą na obu skrzyżowaniach w tym samym miejscu, np. oba w prawym górnym rogu (kształt litery F),
- **kąty naprzemianległe** leżą na różnych skrzyżowaniach, po przeciwnych stronach siecznej: oba między prostymi $a$ i $b$ (wewnętrzne, kształt litery Z) albo oba na zewnątrz (zewnętrzne).

Te nazwy znasz z klasy VI. Teraz najważniejsze pytanie: **dlaczego** przy prostych równoległych te kąty są równe?

```scene
model: matematyka/katy-przy-rownoleglych
title: Skrzyżowanie i jego kopia
caption: 'Obracaj sieczną c za kropkę. Wybierz parę kątów albo kliknij kąt. Przełącznik „a ∥ b” odchyla prostą b.'
height: 450
controls:
  - { id: kat, label: Kąt siecznej, type: slider, min: 35, max: 145, step: 1, value: 65, unit: "°" }
  - id: para
    label: Para kątów
    type: choice
    value: wszystkie
    options:
      - { value: wszystkie, label: wszystkie }
      - { value: odpowiadajace, label: odpowiadające }
      - { value: naprzemianlegle, label: naprzemianległe }
      - { value: wierzcholkowe, label: wierzchołkowe }
  - { id: rownolegle, label: a ∥ b, type: toggle, value: true }
steps:
  - title: Kopia skrzyżowania
    text: 'Prosta $b$ jest równoległa do $a$ – biegnie w tym samym kierunku. Przesuń w myślach górne skrzyżowanie wzdłuż siecznej, bez obracania. Prosta $a$ trafi na $b$, a każdy kąt – na kąt dolnego skrzyżowania.'
    state: { kat: 65, para: wszystkie, wybrany: 1, rownolegle: true }
  - title: Kąty odpowiadające
    text: 'Przesunięcie nie zmienia miar kątów. Dlatego kąty odpowiadające są równe: oba mają $65^\circ$.'
    state: { kat: 65, para: odpowiadajace, wybrany: 1, rownolegle: true }
    focus: litera
  - title: Kąty naprzemianległe
    text: 'Podświetlone kąty leżą między prostymi, po przeciwnych stronach siecznej (litera Z). Dolny jest wierzchołkowy do kąta, który odpowiada górnemu. Oba są więc równe górnemu kątowi.'
    state: { kat: 65, para: naprzemianlegle, wybrany: 4, rownolegle: true }
    focus: litera
  - title: Bez równoległości
    text: 'Gdy prosta $b$ się odchyla, dolne skrzyżowanie nie jest już kopią górnego. Kąty odpowiadające mają różne miary.'
    state: { kat: 65, para: odpowiadajace, wybrany: 1, rownolegle: false }
    focus: prosta-b
  - title: W drugą stronę
    text: 'Działa to także odwrotnie: jeśli kąty odpowiadające (albo naprzemianległe) są równe, to proste są równoległe. Tak sprawdzamy równoległość, mierząc kąty.'
    state: { kat: 65, para: odpowiadajace, wybrany: 1, rownolegle: true }
  - title: Jeden kąt – osiem kątów
    text: 'Przy prostych równoległych wystarczy znać jeden kąt. Klikaj znaki zapytania i za każdym razem powiedz, z jakiej własności wynika miara.'
    state: { kat: 65, para: wszystkie, zagadka: true, znany: 6, odkryj: 0, rownolegle: true }
parts:
  - id: prosta-a
    name: Prosta a
    text: 'Strzałka na prostej oznacza równoległość.'
  - id: prosta-b
    name: Prosta b
    text: 'Gdy przełącznik jest wyłączony, odchyla się i robi się różowa.'
  - id: sieczna
    name: Sieczna c
    text: 'Prosta, która przecina obie proste. Obracaj ją za kropkę.'
  - id: katy
    name: Osiem kątów
    text: 'Po cztery przy każdym skrzyżowaniu, numerowane od $1$ do $8$.'
  - id: litera
    name: Litera F albo Z
    text: 'Kąty odpowiadające tworzą z prostymi literę F, naprzemianległe wewnętrzne – literę Z.'
  - id: odczyt
    name: Porównanie miar
    text: 'Równe miary – zielony napis, różne – różowy i znak $\ne$.'
```

```callout
kind: zapamietaj
title: Proste równoległe przecięte sieczną
text: |-
  - Jeśli $a \parallel b$, to kąty odpowiadające są równe i kąty naprzemianległe są równe.
  - Jeśli kąty odpowiadające (albo naprzemianległe) są równe, to $a \parallel b$.
  - Dwa kąty leżące między prostymi równoległymi po tej samej stronie siecznej dają razem $180^\circ$.
```

Ostatnia własność wynika z dwóch poprzednich. Kąt wewnętrzny przy prostej $b$ jest równy kątowi naprzemianległemu przy prostej $a$, a ten jest przyległy do drugiego kąta wewnętrznego przy $a$. Razem dają więc $180^\circ$. Tak jest np. w trapezie: kąty przy tym samym ramieniu sumują się do $180^\circ$.

## Obliczenia z uzasadnieniem

W zadaniach geometrycznych przy każdym kroku podajemy powód – nazwę własności, z której korzystamy.

Klasyczne zadanie: łamana robi „zakręt” między dwiema prostymi równoległymi. Znamy kąty, które jej odcinki tworzą z prostymi. Ile wynosi kąt w zakręcie?

```scene
model: matematyka/zakret-miedzy-rownoleglymi
title: Kąt w zakręcie
caption: 'Proste a i b są równoległe. Przeciągnij punkt P – miary zmieniają się razem z rysunkiem.'
height: 420
controls:
  - { id: etap, label: Etap, type: slider, min: 0, max: 4, step: 1, value: 0 }
steps:
  - title: Co wiemy
    text: 'Odcinek $AP$ tworzy z prostą $a$ kąt $35^\circ$, a odcinek $BP$ z prostą $b$ – kąt $50^\circ$. Szukamy kąta przy $P$.'
    state: { etap: 0, alfa: 35, beta: 50 }
  - title: Trzecia prosta równoległa
    text: 'Przez $P$ prowadzimy prostą równoległą do $a$ i $b$. Dzieli ona kąt przy $P$ na dwie części.'
    state: { etap: 1, alfa: 35, beta: 50 }
    focus: pomocnicza
  - title: Górna część
    text: 'Górna część i kąt przy $A$ to kąty naprzemianległe przy prostych równoległych (litera Z). Górna część ma więc $35^\circ$.'
    state: { etap: 2, alfa: 35, beta: 50 }
    focus: kat-p
  - title: Dolna część
    text: 'Tak samo dolna część i kąt przy $B$: kąty naprzemianległe, więc dolna część ma $50^\circ$.'
    state: { etap: 3, alfa: 35, beta: 50 }
    focus: kat-p
  - title: Cały kąt
    text: 'Kąt przy $P$ to suma obu części: $35^\circ + 50^\circ = 85^\circ$. Przeciągnij $P$ – zależność zostaje ta sama.'
    state: { etap: 4, alfa: 35, beta: 50 }
parts:
  - id: prosta-a
    name: Prosta a
    text: 'Górna z prostych równoległych.'
  - id: prosta-b
    name: Prosta b
    text: 'Dolna z prostych równoległych.'
  - id: lamana
    name: Łamana A–P–B
    text: 'Zakręt między prostymi. Punkt $P$ można przeciągać.'
  - id: pomocnicza
    name: Prosta pomocnicza
    text: 'Prosta przez $P$ równoległa do $a$ i $b$. Dzięki niej powstają dwie pary kątów naprzemianległych.'
  - id: kat-alfa
    name: Kąt przy A
    text: 'Kąt między prostą $a$ a odcinkiem $AP$.'
  - id: kat-beta
    name: Kąt przy B
    text: 'Kąt między prostą $b$ a odcinkiem $BP$.'
  - id: kat-p
    name: Kąt przy P
    text: 'Szukany kąt. Prosta pomocnicza dzieli go na dwie części.'
  - id: rachunek
    name: Rachunek
    text: 'Wniosek z bieżącego etapu.'
```

Dodatkowa prosta, której nie było w treści zadania, często otwiera drogę do rozwiązania. Tutaj zamieniła jedno trudne pytanie na dwa łatwe – o kąty naprzemianległe.

```derivation
title: Przykład – kąty trapezu
task: 'AB \parallel CD,\quad \angle A = 70^\circ,\quad \angle B = 55^\circ'
idea: 'Ramiona trapezu to sieczne prostych równoległych $AB$ i $CD$. Kąty przy jednym ramieniu leżą między prostymi równoległymi po tej samej stronie siecznej, więc dają razem $180^\circ$.'
steps:
  - eq: '\angle D = 180^\circ - 70^\circ = 110^\circ'
    op: 'Tak samo przy ramieniu $BC$'
  - eq: '\angle C = 180^\circ - 55^\circ = 125^\circ'
final: '\angle C = 125^\circ,\ \angle D = 110^\circ'
result: 'Sprawdzenie: $70^\circ + 55^\circ + 125^\circ + 110^\circ = 360^\circ$ – tyle wynosi suma kątów czworokąta.'
```

## Ćwiczenia

```reveal
title: Zadanie 1 – czy proste są równoległe?
prompt: |
  Proste $a$ i $b$ przecina sieczna $c$. Czy $a \parallel b$, jeśli:  
  a) kąty odpowiadające mają $72^\circ$ i $72^\circ$,  
  b) kąty naprzemianległe wewnętrzne mają $48^\circ$ i $46^\circ$,  
  c) dwa kąty wewnętrzne po tej samej stronie siecznej mają $97^\circ$ i $83^\circ$?
hint: 'Równoległość rozpoznajemy po równych kątach odpowiadających albo naprzemianległych – albo po sumie $180^\circ$ kątów wewnętrznych po jednej stronie.'
parts:
  - label: 'a)'
    task: '72^\circ = 72^\circ'
    steps:
      - eq: '\text{kąty odpowiadające równe} \Rightarrow a \parallel b'
    final: '\text{tak, } a \parallel b'
  - label: 'b)'
    task: '48^\circ \ne 46^\circ'
    idea: 'Przy prostych równoległych kąty naprzemianległe byłyby równe. Nie są, więc proste nie są równoległe – przetną się po stronie, gdzie się zbliżają.'
    steps:
      - eq: '48^\circ \ne 46^\circ'
    final: '\text{nie, proste się przecinają}'
  - label: 'c)'
    task: '97^\circ + 83^\circ'
    steps:
      - eq: '97^\circ + 83^\circ = 180^\circ'
    final: '\text{tak, } a \parallel b'
```

```reveal
title: Zadanie 2 – jeden kąt i siedem do obliczenia
prompt: 'Proste $a$ i $b$ są równoległe, a sieczna $c$ tworzy z prostą $a$ kąt $1$ o mierze $3x + 12^\circ$. Kąt odpowiadający do niego przy prostej $b$ ma miarę $5x - 20^\circ$. Oblicz $x$ i miary wszystkich ośmiu kątów.'
hint: 'Kąty odpowiadające przy prostych równoległych są równe – z tego ułóż równanie.'
idea: 'Przyrównujemy oba wyrażenia, bo kąty odpowiadające są równe. Potem korzystamy z kątów przyległych i wierzchołkowych.'
steps:
  - eq: '3x + 12^\circ = 5x - 20^\circ'
    op: 'Porządkujemy'
  - eq: '32^\circ = 2x,\quad x = 16^\circ'
    op: 'Obliczamy kąt $1$'
  - eq: '3 \cdot 16^\circ + 12^\circ = 60^\circ'
    op: 'Kąt przyległy'
  - eq: '180^\circ - 60^\circ = 120^\circ'
final: '\text{cztery kąty po } 60^\circ \text{ i cztery po } 120^\circ'
```

## Sprawdź się

```quiz
title: Proste równoległe i kąty
questions:
  - question: 'Ile punktów wspólnych mogą mieć dwie różne proste leżące na płaszczyźnie?'
    options:
      - text: 'jeden albo żadnego'
        correct: true
      - text: 'jeden, dwa albo żadnego'
        feedback: 'Przez dwa punkty przechodzi tylko jedna prosta. Dwie proste o dwóch punktach wspólnych to ta sama prosta.'
      - text: 'zawsze jeden'
        feedback: 'Proste równoległe nie mają punktów wspólnych.'
      - text: 'zawsze żadnego'
        feedback: 'Proste, które się przecinają, mają jeden punkt wspólny.'
  - question: 'Odcinek $AB$ to schodek „$4$ kratki w prawo, $1$ w górę”. Który schodek wyznacza kierunek prostopadły do $AB$?'
    options:
      - text: '$1$ w lewo, $4$ w górę'
        correct: true
      - text: '$1$ w prawo, $4$ w górę'
        feedback: 'Zamiana liczb bez zmiany kierunku jednego kroku daje kąt ostry, nie prosty.'
      - text: '$4$ w prawo, $1$ w górę'
        feedback: 'To ten sam schodek – wyznacza kierunek równoległy.'
      - text: '$4$ w lewo, $1$ w dół'
        feedback: 'To ten sam kierunek, tylko w przeciwną stronę – prosta równoległa.'
  - question: 'Proste $a$ i $b$ są równoległe. Jeden z kątów przy prostej $a$ ma $38^\circ$. Ile wynosi kąt do niego odpowiadający przy prostej $b$?'
    options:
      - text: '$38^\circ$'
        correct: true
      - text: '$142^\circ$'
        feedback: 'Tyle ma kąt przyległy. Kąty odpowiadające przy prostych równoległych są równe.'
      - text: '$52^\circ$'
        feedback: 'To dopełnienie do $90^\circ$. Kąty odpowiadające przy prostych równoległych są równe.'
      - text: 'nie da się obliczyć'
        feedback: 'Da się – proste są równoległe, więc dolne skrzyżowanie jest kopią górnego.'
  - question: 'Dlaczego przy prostych równoległych kąty odpowiadające są równe?'
    options:
      - text: 'Bo jedno skrzyżowanie powstaje z drugiego przez przesunięcie wzdłuż siecznej, a przesunięcie nie zmienia kątów.'
        correct: true
      - text: 'Bo leżą naprzeciwko siebie.'
        feedback: 'Naprzeciwko siebie leżą kąty wierzchołkowe – przy jednym skrzyżowaniu.'
      - text: 'Bo razem dają $180^\circ$.'
        feedback: 'Sumę $180^\circ$ dają kąty przyległe.'
      - text: 'Bo tak wychodzi z pomiaru kątomierzem.'
        feedback: 'Pomiar sprawdza jeden rysunek. Uzasadnienie musi działać zawsze.'
  - question: 'W trapezie $ABCD$ ($AB \parallel CD$) kąt przy wierzchołku $A$ ma $64^\circ$. Ile ma kąt przy wierzchołku $D$?'
    options:
      - text: '$116^\circ$'
        correct: true
      - text: '$64^\circ$'
        feedback: 'Kąty $A$ i $D$ leżą przy tym samym ramieniu, między prostymi równoległymi – dają razem $180^\circ$.'
      - text: '$26^\circ$'
        feedback: 'To dopełnienie do $90^\circ$, a tu potrzebne jest dopełnienie do $180^\circ$.'
      - text: '$296^\circ$'
        feedback: 'To dopełnienie do $360^\circ$. Kąty przy jednym ramieniu trapezu dają razem $180^\circ$.'
    explanation: '$180^\circ - 64^\circ = 116^\circ$.'
```

## Podsumowanie

- Dwie różne proste na płaszczyźnie albo przecinają się w jednym punkcie (szczególny przypadek: proste prostopadłe), albo są równoległe i nie mają punktów wspólnych.
- Na kratce ten sam schodek daje prostą równoległą, a schodek obrócony o ćwierć obrotu – prostopadłą.
- Przy prostych równoległych przeciętych sieczną kąty odpowiadające i naprzemianległe są równe, bo jedno skrzyżowanie jest przesuniętą kopią drugiego.
- Równe kąty odpowiadające albo naprzemianległe świadczą, że proste są równoległe.
- W obliczeniach przy każdym kroku podajemy nazwę własności, z której korzystamy.
