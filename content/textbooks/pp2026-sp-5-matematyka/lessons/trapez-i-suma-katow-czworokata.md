---
title: "Trapez i suma kątów w czworokącie"
requirements: ["kl4-6.4.8", "kl4-6.4.11"]
minutes: 45
status: szkic
goals:
  - rozpoznasz trapez (dowolny, równoramienny i prostokątny), wskażesz jego podstawy i ramiona oraz obliczysz jego kąty,
  - uzasadnisz przez podział przekątną na dwa trójkąty, dlaczego suma kątów w każdym czworokącie wynosi 360°,
  - obliczysz brakujące kąty w dowolnym czworokącie i w różnych rodzajach trapezów.
keywords: [trapez, podstawy trapezu, ramiona trapezu, trapez równoramienny, trapez prostokątny, suma kątów w czworokącie, 360 stopni]
---

## Dach domu, doniczka i skrzynia gimnastyczna

Rozejrzyj się wokół siebie razem z Igorem i Mają: abażur lampy, skrzynia na lekcji WF-u, doniczka na parapecie, a nawet boczna ściana dachu domu – wszystkie te przedmioty mają w widoku z przodu kształt **trapezu**.

W równoległoboku równoległe były obie pary przeciwległych boków. W trapezie wystarczy już tylko **jedna** taka para!

## Co to jest trapez i jakie są jego rodzaje?

```callout
kind: definicja
title: Trapez – podstawy i ramiona
text: '**Trapez** to czworokąt, który ma **co najmniej jedną parę boków równoległych**. Te dwa równoległe boki nazywamy **podstawami trapezu**, a pozostałe dwa boki to **ramiona trapezu**.'
```

Zwróć uwagę na słowa **„co najmniej jedną”**! Skoro równoległobok ma *dwie* pary boków równoległych, to automatycznie ma też „co najmniej jedną” – dlatego **każdy równoległobok (a więc także prostokąt, romb i kwadrat) jest trapezem**!

Wśród trapezów wyróżniamy dwa szczególnie ważne rodzaje:
1. **Trapez równoramienny** – ma ramiona równej długości (wyobraź sobie symetryczną doniczkę albo dach). Jego kąty przy dolnej podstawie są równe, i tak samo kąty przy górnej podstawie są równe!
2. **Trapez prostokątny** – ma jedno ramię prostopadłe do podstaw. Ponieważ obie podstawy są równoległe, to prostopadłe ramię tworzy **dwa kąty proste ($90^\circ$ i $90^\circ$)** – jeden przy dolnej podstawie i jeden przy górnej!
3. **Trapez różnoboczny (dowolny)** – nie ma kątów prostych i jego ramiona mają różne długości.

## Kąty przy ramieniu trapezu zawsze dają 180°

Spójrz na dowolny trapez: jego dolna i górna podstawa są **równoległe**, a każde ramię to po prostu trzecia prosta, która je przecina! Z lekcji o prostych równoległych wiemy od razu, że dwa kąty leżące przy **tym samym ramieniu** trapezu dają zawsze razem **$180^\circ$**.

```scene
model: matematyka/rogi-trojkata
title: Kąty w trapezie
caption: Przeciągaj wierzchołki – podstawy zostają równoległe. Wybierz, którą parę kątów podświetlić.
height: 450
params: { figura: czworokat }
controls:
  - id: ksztalt
    label: Trapez
    type: choice
    value: trapez-prostokatny
    options:
      - { value: trapez-prostokatny, label: prostokątny }
      - { value: trapez-rownoramienny, label: równoramienny }
      - { value: trapez, label: różnoboczny }
  - id: para
    label: Podświetl kąty
    type: choice
    value: brak
    options:
      - { value: brak, label: wszystkie }
      - { value: ramie-prawe, label: przy prawym ramieniu }
      - { value: ramie-lewe, label: przy lewym ramieniu }
      - { value: podstawa, label: przy dolnej podstawie }
steps:
  - title: Trapez prostokątny
    text: Dwa wyróżnione, jaśniejsze boki to **podstawy** – są równoległe. Dwa pozostałe boki to **ramiona**. Lewe ramię jest prostopadłe do podstaw.
    state: { ksztalt: trapez-prostokatny, para: brak, oderwij: 0 }
  - title: Przy prostym ramieniu
    text: 'Przy lewym ramieniu stoją dwa kąty proste: $90^\circ + 90^\circ = 180^\circ$.'
    state: { ksztalt: trapez-prostokatny, para: ramie-lewe, oderwij: 0 }
  - title: Przy drugim ramieniu
    text: 'Przy prawym ramieniu kąt ostry ma $55^\circ$, a rozwarty nad nim $125^\circ$. Razem znowu $180^\circ$.'
    state: { ksztalt: trapez-prostokatny, para: ramie-prawe, oderwij: 0 }
  - title: Trapez równoramienny
    text: 'Ramiona są równej długości. Kąty przy **tym samym ramieniu** dalej dają $180^\circ$: $72^\circ + 108^\circ$.'
    state: { ksztalt: trapez-rownoramienny, para: ramie-prawe, oderwij: 0 }
  - title: Przy podstawie – inaczej!
    text: 'Kąty przy tej samej **podstawie** trapezu równoramiennego są **równe**: $72^\circ$ i $72^\circ$. To razem $144^\circ$, a nie $180^\circ$.'
    state: { ksztalt: trapez-rownoramienny, para: podstawa, oderwij: 0 }
  - title: Twoja kolej
    text: Przeciągaj wierzchołki trapezu różnobocznego. Podstawy zostają równoległe. Sprawdź oba ramiona – czy suma kiedykolwiek jest inna?
    state: { ksztalt: trapez, para: ramie-lewe, oderwij: 0 }
parts:
  - id: podstawy
    name: Podstawy
    text: Dwa boki równoległe. W trapezie wystarczy jedna taka para.
  - id: kat-alfa
    name: Kąt przy wierzchołku A
    text: Leży przy dolnej podstawie i przy lewym ramieniu.
  - id: kat-beta
    name: Kąt przy wierzchołku B
    text: Leży przy dolnej podstawie i przy prawym ramieniu.
  - id: kat-gamma
    name: Kąt przy wierzchołku C
    text: Leży przy górnej podstawie i przy prawym ramieniu – z kątem przy B daje 180°.
  - id: kat-delta
    name: Kąt przy wierzchołku D
    text: Leży przy górnej podstawie i przy lewym ramieniu – z kątem przy A daje 180°.
  - id: wierzcholki
    name: Wierzchołki
    text: Możesz je przeciągać. Podstawy pozostają równoległe.
```

```callout
kind: uwaga
title: Przy RAMIENIU, a nie przy podstawie!
text: 'W każdym trapezie do $180^\circ$ sumują się kąty leżące przy tym samym **ramieniu** (jeden przy dolnej podstawie, a drugi nad nim przy górnej podstawie). Natomiast kąty przy tej samej **podstawie** w trapezie równoramiennym są **równe** (na przykład oba po $65^\circ$, co daje $130^\circ$, a nie $180^\circ$)!'
```

Sprawdź to na liczbach:
- W **trapezie prostokątnym** przy prostym ramieniu stoją dwa kąty $90^\circ$ i $90^\circ$ ($90^\circ + 90^\circ = 180^\circ$). Jeśli przy drugim ramieniu kąt ostry ma $55^\circ$, to kąt rozwarty nad nim ma $180^\circ - 55^\circ = 125^\circ$.
- W **trapezie równoramiennym**, gdy jeden kąt przy dolnej podstawie ma $72^\circ$, to drugi przy dolnej podstawie też ma $72^\circ$, a oba kąty przy górnej podstawie mają po $180^\circ - 72^\circ = 108^\circ$. Z jednego kąta od razu znasz wszystkie cztery!

## Dlaczego suma kątów KAŻDEGO czworokąta to 360°?

W prostokącie cztery kąty proste dają oczywiście $4 \cdot 90^\circ = 360^\circ$. W trapezie dwie pary przy ramionach dają $180^\circ + 180^\circ = 360^\circ$. Ale czy to działa również w zupełnie krzywym czworokącie, który nie ma **żadnych** boków równoległych ani równych?

Okazuje się, że odpowiedź mieści się w jednym genialnym ruchu ołówkiem!

```scene
model: matematyka/rogi-trojkata
title: Jedna przekątna, dwa trójkąty
caption: Przeciągaj wierzchołki, a potem przetnij czworokąt przekątną.
height: 450
params: { figura: czworokat, ksztalt: dowolny }
controls:
  - { id: oderwij, label: Przetnij przekątną, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
steps:
  - title: Krzywy czworokąt
    text: Żadnych boków równoległych, żadnych kątów prostych. Cztery kąty w czterech kolorach – ile dadzą razem?
    state: { oderwij: 0, suma: false }
  - title: Jedna kreska
    text: 'Łączymy wierzchołki $A$ i $C$ przekątną.'
    state: { oderwij: 35, suma: false }
  - title: Dwa trójkąty
    text: 'Przekątna rozcina czworokąt na dwa trójkąty. Kąty przy $A$ i przy $C$ zostały przecięte na dwie części, ale nic nie zginęło – kąty obu trójkątów to razem cztery kąty czworokąta.'
    state: { oderwij: 100, suma: true }
  - title: Dwa razy po 180°
    text: 'W każdym trójkącie suma kątów to $180^\circ$. Razem $180^\circ + 180^\circ = 360^\circ$.'
    state: { oderwij: 100, suma: true }
  - title: Zawsze 360°
    text: Wracamy do całego czworokąta. Przeciągaj wierzchołki – cztery liczby się zmieniają, suma nie.
    state: { oderwij: 0, suma: true }
parts:
  - id: kat-alfa
    name: Kąt przy wierzchołku A
    text: Przekątna dzieli go na dwie części – po jednej dla każdego trójkąta.
  - id: kat-beta
    name: Kąt przy wierzchołku B
    text: Należy w całości do pierwszego trójkąta.
  - id: kat-gamma
    name: Kąt przy wierzchołku C
    text: Przekątna dzieli go na dwie części, tak jak kąt przy A.
  - id: kat-delta
    name: Kąt przy wierzchołku D
    text: Należy w całości do drugiego trójkąta.
  - id: przekatna
    name: Przekątna AC
    text: Odcinek łączący dwa przeciwległe wierzchołki. Tnie czworokąt na dwa trójkąty.
  - id: wierzcholki
    name: Wierzchołki
    text: Każdy możesz złapać i przesunąć.
```

```steps
title: Jedna przekątna i tajemnica 360° rozwiązana!
steps:
  - icon: '✏️'
    title: 1. Narysuj zupełnie dowolny czworokąt
    text: 'Narysuj na kartce jakikolwiek czworokąt $ABCD$ – może być całkiem krzywy, bez boków równoległych i bez kątów prostych.'
  - icon: '✂️'
    title: 2. Przetnij go jedną przekątną
    text: 'Połącz dwa przeciwległe wierzchołki (np. $A$ i $C$) jedną przekątną. Ta jedna kreska rozcina cały czworokąt na dokładnie **dwa trójkąty**: trójkąt $ABC$ i trójkąt $ACD$!'
  - icon: '🎨'
    title: 3. Zobacz kąty obu trójkątów
    text: 'Kąty przy wierzchołkach $A$ i $C$ zostały przecięte na dwie części, ale gdy złożysz razem wszystkie kąty pierwszego trójkąta i wszystkie kąty drugiego trójkąta, otrzymasz **dokładnie cztery kąty całego czworokąta**!'
  - icon: '🧮'
    title: 4. Dodaj dwie sumy po 180°
    text: 'Suma kątów pierwszego trójkąta to $180^\circ$. Suma kątów drugiego trójkąta to także $180^\circ$. Zatem suma wszystkich czterech kątów każdego czworokąta wynosi dokładnie **$180^\circ + 180^\circ = 360^\circ$** (czyli $2 \cdot 180^\circ = 360^\circ$)!'
done: Dwa trójkąty = 360°!
```

```callout
kind: zapamietaj
title: Suma kątów w każdym czworokącie
text: 'Suma miar kątów wewnętrznych **każdego** czworokąta (prostokąta, równoległoboku, trapezu i zupełnie dowolnego czworokąta!) wynosi dokładnie **$360^\circ$**: $\alpha + \beta + \gamma + \delta = 360^\circ$.'
```

```callout
kind: ciekawostka
title: A ile wynosi suma kątów pięciokąta?
text: 'Ta sama sztuczka z przekątnymi działa dla każdego wielokąta! Jeśli w pięciokącie poprowadzisz dwie przekątne z jednego wierzchołka, podzielisz go na **3 trójkąty**. Suma kątów pięciokąta wynosi więc $3 \cdot 180^\circ = 540^\circ$! A w sześciokącie powstaną 4 trójkąty, czyli $4 \cdot 180^\circ = 720^\circ$.'
```

## Dopasuj rodzaje trapezów i kąty

```match
title: Połącz figurę z jej dokładną cechą
pairs:
  - { left: 'trapez dowolny', right: 'ma co najmniej jedną parę boków równoległych' }
  - { left: 'trapez prostokątny', right: 'ma dwa kąty proste przy jednym ramieniu' }
  - { left: 'trapez równoramienny', right: 'ma równe ramiona i równe kąty przy każdej podstawie' }
  - { left: 'kąty przy tym samym ramieniu trapezu', right: 'dają razem zawsze 180°' }
  - { left: 'wszystkie cztery kąty dowolnego czworokąta', right: 'dają razem zawsze 360°' }
```

## Zadania z trapezami i czworokątami

Spróbuj rozwiązać każde zadanie najpierw samodzielnie!

```reveal
title: Zadanie 1 – kąty w trapezie prostokątnym
prompt: 'Kąt rozwarty w trapezie prostokątnym ma miarę $134^\circ$. Podaj miary wszystkich czterech kątów tego trapezu.'
hint: 'Dwa kąty przy prostopadłym ramieniu są proste ($90^\circ$), a czwarty kąt tworzy z kątem $134^\circ$ parę przy drugim ramieniu.'
steps:
  - label: 'Krok 1 – Kąty przy prostopadłym ramieniu'
    text: 'Ramię prostopadłe do podstaw tworzy dwa kąty proste:'
    eq: '90^\circ \text{ oraz } 90^\circ'
    op: 'Obliczamy kąt ostry przy drugim ramieniu'
    why: 'Dwa kąty przy tym samym ramieniu każdego trapezu dają razem $180^\circ$.'
  - label: 'Krok 2 – Kąt ostry przy drugim ramieniu'
    eq: '180^\circ - 134^\circ = 46^\circ'
    op: 'Sprawdzamy sumę wszystkich czterech kątów'
    why: 'Suma kątów każdego czworokąta musi wynosić dokładnie $360^\circ$.'
  - label: 'Krok 3 – Sprawdzenie'
    eq: '90^\circ + 90^\circ + 134^\circ + 46^\circ = 360^\circ'
result: '**Odpowiedź:** Cztery kąty tego trapezu mają miary **$90^\circ, 90^\circ, 134^\circ, 46^\circ$**.'
```

```reveal
title: Zadanie 2 – trapez równoramienny z jednym znanym kątem
prompt: 'W trapezie równoramiennym jeden z kątów przy krótszej podstawie ma $118^\circ$. Oblicz miary pozostałych trzech kątów tego trapezu.'
hint: 'W trapezie równoramiennym kąty przy tej samej podstawie są równe, a kąty przy tym samym ramieniu sumują się do $180^\circ$.'
steps:
  - label: 'Krok 1 – Drugi kąt przy krótszej podstawie'
    text: 'W trapezie równoramiennym kąty przy tej samej podstawie są równe:'
    eq: '118^\circ'
    op: 'Obliczamy kąty przy dłuższej podstawie (dopełnienie do $180^\circ$)'
    why: 'Kąt przy dłuższej podstawie tworzy parę przy tym samym ramieniu z kątem $118^\circ$, więc ich suma to $180^\circ$.'
  - label: 'Krok 2 – Każdy z dwóch równych kątów przy dłuższej podstawie'
    eq: '180^\circ - 118^\circ = 62^\circ'
    note: 'Oba kąty przy dłuższej podstawie są równe, więc każdy z nich ma $62^\circ$.'
result: '**Odpowiedź:** Wszystkie cztery kąty tego trapezu to **$118^\circ, 118^\circ, 62^\circ, 62^\circ$**.'
```

```reveal
title: Zadanie 3 – czwarty kąt krzywego czworokąta
prompt: 'W pewnym czworokącie bez boków równoległych trzy kąty mają miary $85^\circ$, $112^\circ$ i $68^\circ$. Jaką miarę ma czwarty kąt tego czworokąta?'
hint: 'Suma wszystkich czterech kątów każdego czworokąta to $360^\circ$.'
steps:
  - label: 'Krok 1 – Suma trzech znanych kątów'
    eq: '85^\circ + 112^\circ + 68^\circ = 265^\circ'
    op: 'Odejmujemy tę sumę od $360^\circ$'
    why: 'Wszystkie cztery kąty dowolnego czworokąta sumują się zawsze do $360^\circ$.'
  - label: 'Krok 2 – Miara czwartego kąta'
    eq: '360^\circ - 265^\circ = 95^\circ'
result: '**Odpowiedź:** Czwarty kąt ma miarę **$95^\circ$**.'
```

## Sprawdź się

```quiz
title: Trapez i suma kątów czworokąta
questions:
  - question: 'Ile wynosi suma miar wszystkich czterech kątów dowolnego czworokąta?'
    options:
      - text: '$360^\circ$'
        correct: true
      - text: '$180^\circ$'
        feedback: '$180^\circ$ to suma kątów trójkąta! Czworokąt dzieli się na dwa trójkąty.'
      - text: '$270^\circ$'
      - text: 'Zależy od tego, czy czworokąt ma boki równoległe.'
        feedback: 'Każdy czworokąt da się przeciąć jedną przekątną na dwa trójkąty, więc suma zawsze wynosi $360^\circ$.'
    explanation: 'Jedna przekątna dzieli każdy czworokąt na dwa trójkąty: $2 \cdot 180^\circ = 360^\circ$.'
  - question: 'W pewnym trapezie kąty przy jednym ramieniu mają $73^\circ$ i $\alpha$, a przy drugim ramieniu $115^\circ$ i $\beta$. Jakie są miary $\alpha$ i $\beta$?'
    options:
      - text: '$\alpha = 107^\circ$, $\beta = 65^\circ$'
        correct: true
      - text: '$\alpha = 73^\circ$, $\beta = 115^\circ$'
        feedback: 'Kąty przy tym samym ramieniu nie muszą być równe – ich suma zawsze wynosi $180^\circ$!'
      - text: '$\alpha = 115^\circ$, $\beta = 73^\circ$'
      - text: '$\alpha = 17^\circ$, $\beta = 65^\circ$'
    explanation: |
      Przy każdym ramieniu trapezu suma kątów wynosi $180^\circ$, więc liczymy kolejno:

      $$
      \alpha = 180^\circ - 73^\circ = 107^\circ
      $$

      $$
      \beta = 180^\circ - 115^\circ = 65^\circ
      $$
  - question: 'Czy istnieje czworokąt o kątach $100^\circ, 100^\circ, 100^\circ$ i $70^\circ$?'
    options:
      - text: 'Nie, ponieważ ich suma wynosi $370^\circ$, a musi wynosić $360^\circ$.'
        correct: true
      - text: 'Tak, bo żaden kąt nie przekracza $180^\circ$.'
        feedback: 'Policz sumę wszystkich czterech kątów: $100 + 100 + 100 + 70 = 370^\circ$!'
      - text: 'Tak, to będzie trapez równoramienny.'
      - text: 'Nie, ponieważ czworokąt może mieć tylko dwa kąty rozwarte.'
        feedback: 'Czworokąt może mieć trzy kąty rozwarte (np. $100^\circ, 100^\circ, 100^\circ, 60^\circ$), ale suma musi wynosić dokładnie $360^\circ$!'
    explanation: |
      Dodajemy cztery podane kąty:

      $$
      100^\circ + 100^\circ + 100^\circ + 70^\circ = 370^\circ
      $$

      Ponieważ $370^\circ \neq 360^\circ$, taki czworokąt nie istnieje.
  - question: 'Ile kątów prostych ma trapez prostokątny (niebędący prostokątem)?'
    options:
      - text: '2'
        correct: true
      - text: '1'
        feedback: 'Skoro ramię jest prostopadłe do jednej podstawy, a druga podstawa jest do niej równoległa, to ramię musi być prostopadłe do OBU podstaw!'
      - text: '3'
        feedback: 'Gdyby czworokąt miał 3 kąty proste ($270^\circ$), czwarty musiałby mieć $360^\circ - 270^\circ = 90^\circ$, czyli byłby prostokątem!'
      - text: '4'
    explanation: 'Prostopadłe ramię tworzy kąt prosty z obiema równoległymi podstawami, więc trapez prostokątny ma dokładnie dwa kąty proste (chyba że jest prostokątem – wtedy ma cztery).'
  - question: 'Zaznacz wszystkie zdania prawdziwe.'
    multiple: true
    options:
      - text: 'Każdy równoległobok jest trapezem.'
        correct: true
      - text: 'W trapezie równoramiennym kąty przy każdej z podstaw są równe.'
        correct: true
      - text: 'Jedna przekątna dzieli każdy czworokąt na dwa trójkąty.'
        correct: true
      - text: 'W każdym trapezie wszystkie kąty przy podstawie dają w sumie $180^\circ$.'
        feedback: 'Sumę $180^\circ$ mają kąty przy tym samym RAMIENIU, a nie przy podstawie!'
```

## Podsumowanie

- **Trapez** to czworokąt z co najmniej jedną parą boków równoległych (**podstaw**); pozostałe dwa boki to **ramiona**. Każdy równoległobok (prostokąt, romb, kwadrat) jest więc również trapezem.
- Kąty przy tym samym **ramieniu** każdego trapezu sumują się do **$180^\circ$**.
- **Trapez równoramienny** ma równe ramiona i równe kąty przy każdej podstawie, a **trapez prostokątny** ma dwa kąty proste przy prostopadłym ramieniu.
- Suma miar wszystkich czterech kątów **każdego czworokąta** wynosi **$360^\circ$**, ponieważ jedna przekątna dzieli go na dwa trójkąty ($2 \cdot 180^\circ = 360^\circ$).
