---
title: "Suma kątów w trójkącie i trójkąt równoramienny"
requirements: ["kl4-6.4.8", "kl4-6.4.9"]
minutes: 45
status: szkic
goals:
  - sprawdzisz doświadczalnie i uzasadnisz, dlaczego suma miar kątów każdego trójkąta wynosi 180°,
  - obliczysz brakujący kąt w dowolnym trójkącie oraz kąty ostre w trójkącie prostokątnym,
  - wykorzystasz własności trójkąta równoramiennego i równobocznego do obliczania miar ich kątów.
keywords: [suma kątów w trójkącie, 180 stopni, trójkąt równoramienny, kąty przy podstawie, trójkąt równoboczny, trójkąt prostokątny]
---

## Zaskakująca sztuczka z papierowymi rogami

Lena wycięła z kolorowego papieru duży trójkąt prostokątny, a Filip – długi, bardzo chudy trójkąt rozwartokątny. Oboje zastanawiają się: który trójkąt ma większą sumę wszystkich trzech kątów? Duży Leny czy długi i szeroko rozwarty Filipa?

Odpowiedź zaskakuje każdego, kto widzi to doświadczenie pierwszy raz: **w obu trójkątach suma kątów jest identyczna**! Sprawdź to na własnej kartce – zajmie Ci to dosłownie minutę.

## Dlaczego kąty każdego trójkąta dają 180°?

Najpierw przekonaj się naocznie przez odrywanie rogów, a potem zobacz króciutki, elegancki dowód z użyciem kątów naprzemianległych!

```scene
model: matematyka/rogi-trojkata
title: Odrywamy rogi trójkąta
caption: Przeciągaj wierzchołki A, B i C. Suwak odrywa rogi i zsuwa je w jedno miejsce.
height: 450
params: { figura: trojkat }
controls:
  - id: ksztalt
    label: Trójkąt
    type: choice
    value: prostokatny
    options:
      - { value: prostokatny, label: prostokątny }
      - { value: rozwartokatny, label: rozwartokątny }
      - { value: ostrokatny, label: ostrokątny }
  - { id: oderwij, label: Oderwij rogi, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
  - id: pokaz
    label: Sposób
    type: choice
    value: rogi
    options:
      - { value: rogi, label: odrywanie rogów }
      - { value: rownolegla, label: prosta równoległa }
steps:
  - title: Trójkąt Leny
    text: Duży trójkąt prostokątny. Każdy róg ma swój kolor. Jak myślisz – ile wyjdzie, gdy dodasz trzy kąty?
    state: { ksztalt: prostokatny, oderwij: 0, pokaz: rogi, suma: false }
  - title: Odrywamy rogi
    text: 'Trzy rogi zsuwają się wierzchołkami w jeden punkt, bok przy boku. Ich zewnętrzne krawędzie tworzą **linię prostą** – kąt półpełny, czyli $180^\circ$.'
    state: { ksztalt: prostokatny, oderwij: 100, pokaz: rogi, suma: true }
  - title: Trójkąt Filipa
    text: Długi, chudy trójkąt rozwartokątny. Jeden kąt jest ogromny, dwa pozostałe malutkie. Czy suma będzie większa?
    state: { ksztalt: rozwartokatny, oderwij: 0, pokaz: rogi, suma: false }
  - title: Znowu linia prosta
    text: 'Rogi ułożyły się dokładnie tak samo – w kąt półpełny. Suma to znowu $180^\circ$.'
    state: { ksztalt: rozwartokatny, oderwij: 100, pokaz: rogi, suma: true }
  - title: Dowolny trójkąt
    text: Przeciągaj wierzchołki. Trzy liczby się zmieniają, a suma stoi w miejscu. Ale skąd pewność, że tak będzie w **każdym** trójkącie?
    state: { ksztalt: ostrokatny, oderwij: 0, pokaz: rogi, suma: true }
  - title: Prosta równoległa
    text: 'Przez wierzchołek $C$ prowadzimy prostą **równoległą** do boku $AB$.'
    state: { ksztalt: ostrokatny, oderwij: 0, pokaz: rownolegla, suma: true }
  - title: Kąty naprzemianległe
    text: 'Róg przy $A$ obraca się o pół obrotu wokół środka boku $AC$ i staje przy $C$ – to kąt naprzemianległy, więc pasuje dokładnie. Tak samo róg przy $B$. Trzy kąty stoją teraz wzdłuż jednej prostej: razem $180^\circ$. I tak będzie w każdym trójkącie.'
    state: { ksztalt: ostrokatny, oderwij: 100, pokaz: rownolegla, suma: true }
parts:
  - id: kat-alfa
    name: Kąt przy wierzchołku A
    text: Pierwszy z trzech kątów wewnętrznych trójkąta.
  - id: kat-beta
    name: Kąt przy wierzchołku B
    text: Drugi kąt wewnętrzny.
  - id: kat-gamma
    name: Kąt przy wierzchołku C
    text: Trzeci kąt wewnętrzny. Gdy dwa pozostałe rosną, ten maleje.
  - id: wierzcholki
    name: Wierzchołki
    text: Każdy z nich możesz złapać i przesunąć – trójkąt zmienia kształt, suma kątów nie.
  - id: polpelny
    name: Kąt półpełny
    text: Linia, przy której spotykają się oderwane rogi. Trzy rogi wypełniają dokładnie pół obrotu.
  - id: rownolegla
    name: Prosta równoległa do AB
    text: Pojawia się w drugim sposobie. Dzięki niej rogi A i B można przenieść do wierzchołka C jako kąty naprzemianległe.
```

```steps
title: Od eksperymentu z papierem do prawdziwego dowodu
steps:
  - icon: '✂️'
    title: 1. Wytnij dowolny trójkąt
    text: 'Wytnij z kartki zupełnie dowolny trójkąt – duży albo mały, ostrokątny albo rozwartokątny. Pokoloruj jego trzy narożniki trzema różnymi kolorami (np. czerwonym, niebieskim i zielonym).'
  - icon: '🧩'
    title: 2. Oderwij wszystkie trzy rogi
    text: 'Oderwij (albo odetnij nożyczkami) wszystkie trzy narożniki trójkąta tak, żeby zostały Ci trzy małe kolorowe kliny z wierzchołkami.'
  - icon: '📏'
    title: 3. Złóż rogi w jednym punkcie
    text: 'Połóż wszystkie trzy kolorowe wierzchołki w jednym punkcie na stole, bok przy boku (bez nakładania). Zobacz! Zewnętrzne krawędzie utworzyły **idealnie prostą linię**, czyli **kąt półpełny $180^\circ$**!'
  - icon: '💡'
    title: 4. Dlaczego to działa ZAWSZE (nawet dla biliona innych trójkątów)?
    text: 'Narysuj przez górny wierzchołek trójkąta prostą **równoległą** do dolnej podstawy. Spójrz na literę Z po lewej stronie: lewy dolny kąt $\alpha$ ma taką samą miarę jak jego kąt **naprzemianległy** u góry po lewej! Tak samo prawy dolny kąt $\beta$ przeskakuje jako naprzemianległy u góry po prawej.'
  - icon: '🎯'
    text: 'U góry przy prostej równoległej stoją obok siebie trzy kąty równe $\alpha$, $\gamma$ i $\beta$. Ponieważ leżą wzdłuż jednej linii prostej, tworzą dokładnie kąt półpełny: **$\alpha + \beta + \gamma = 180^\circ$**!'
done: Co za genialny dowód!
```

```callout
kind: zapamietaj
title: Suma kątów w każdym trójkącie
text: 'Suma miar kątów wewnętrznych w **każdym** trójkącie wynosi dokładnie **$180^\circ$**: $\alpha + \beta + \gamma = 180^\circ$. Wielkość ani kształt trójkąta w ogóle tego nie zmieniają!'
```

Z tego jednego faktu wynikają od razu dwa superprzydatne skróty:
- **W trójkącie prostokątnym** jeden kąt ma $90^\circ$, więc na dwa pozostałe kąty ostre zostaje $180^\circ - 90^\circ = 90^\circ$. Jeśli jeden kąt ostry ma np. $32^\circ$, to drugi ma po prostu $90^\circ - 32^\circ = 58^\circ$!
- **W trójkącie równobocznym** wszystkie trzy boki są równe, więc wszystkie trzy kąty są jednakowe. Każdy kąt trójkąta równobocznego ma zatem dokładnie:
  $$180^\circ : 3 = 60^\circ$$

## Kąty w trójkącie równoramiennym

Wyobraź sobie papierowy trójkąt równoramienny – dwa boki (ramiona) mają równą długość. Złóż ten trójkąt na pół tak, żeby oba równe ramiona dokładnie się na siebie nałożyły. Co zauważysz na dole? **Oba kąty przy podstawie również idealnie się pokrywają!**

```callout
kind: zapamietaj
title: Kąty w trójkącie równoramiennym
text: 'W każdym trójkącie równoramiennym **kąty leżące przy podstawie mają równe miary**. Działa to także w drugą stronę: jeśli w trójkącie dwa kąty są równe, to boki leżące naprzeciwko nich też są równe (trójkąt jest równoramienny).'
```

Przy obliczaniu kątów w trójkącie równoramiennym spotkasz dwa typowe przypadki – naucz się je pewnie odróżniać!

```scene
model: matematyka/rogi-trojkata
title: Trójkąt równoramienny – jeden kąt wystarczy
caption: Zmieniaj kąt między ramionami. Oba kąty przy podstawie zmieniają się razem i zawsze są równe.
height: 440
params: { figura: trojkat, ksztalt: rownoramienny }
controls:
  - { id: kat, label: Kąt między ramionami, type: slider, min: 10, max: 170, step: 1, value: 40, unit: "°" }
steps:
  - title: Przypadek A
    text: 'Znasz kąt między ramionami: $40^\circ$. Na dwa równe kąty przy podstawie zostaje $180^\circ - 40^\circ = 140^\circ$, czyli po $70^\circ$.'
    state: { kat: 40 }
  - title: Przypadek B
    text: 'Znasz kąt przy podstawie: $65^\circ$. Drugi jest taki sam, więc między ramionami zostaje $180^\circ - 130^\circ = 50^\circ$.'
    state: { kat: 50 }
  - title: Pułapka – dwa rozwiązania
    text: 'Jeden z kątów ma $70^\circ$. Jeśli leży między ramionami, pozostałe mają po $55^\circ$. Przesuń suwak na $40^\circ$ – wtedy $70^\circ$ mają kąty przy podstawie. Oba trójkąty pasują do zadania.'
    state: { kat: 70 }
  - title: Kąt rozwarty – jedno rozwiązanie
    text: 'Kąt $110^\circ$ może leżeć tylko między ramionami. Dwa takie kąty przy podstawie dałyby już $220^\circ$ – za dużo. Zostaje $35^\circ$ i $35^\circ$.'
    state: { kat: 110 }
  - title: Trójkąt równoboczny
    text: 'Ustaw $60^\circ$. Wszystkie trzy kąty są równe – to trójkąt równoboczny.'
    state: { kat: 60 }
parts:
  - id: kat-gamma
    name: Kąt między ramionami
    text: Leży naprzeciwko podstawy. Suwak zmienia właśnie ten kąt.
  - id: kat-alfa
    name: Kąt przy podstawie
    text: Jeden z dwóch równych kątów przy podstawie.
  - id: kat-beta
    name: Drugi kąt przy podstawie
    text: Ma zawsze tę samą miarę co pierwszy.
  - id: wierzcholki
    name: Ramiona
    text: Kreski w poprzek boków oznaczają, że oba ramiona mają tę samą długość.
```

```steps
title: Jak obliczyć kąty w trójkącie równoramiennym?
steps:
  - icon: '🔺'
    title: Przypadek A – znasz kąt między ramionami (na górze)
    text: 'Kąt między ramionami ma **$40^\circ$**. Najpierw odejmij go od $180^\circ$, żeby sprawdzić, ile zostaje na oba równe kąty przy podstawie: $180^\circ - 40^\circ = 140^\circ$.'
  - icon: '➗'
    text: 'Ponieważ kąty przy podstawie są równe, podziel wynik przez 2: $140^\circ : 2 = 70^\circ$. Kąty tego trójkąta to **$40^\circ, 70^\circ, 70^\circ$**.'
  - icon: '📐'
    title: Przypadek B – znasz kąt przy podstawie (na dole)
    text: 'Jeden kąt przy podstawie ma **$65^\circ$**. W takim razie drugi kąt przy podstawie ma dokładnie tyle samo – też **$65^\circ$**!'
  - icon: '➖'
    text: 'Dodaj oba znane kąty ($65^\circ + 65^\circ = 130^\circ$) i odejmij od $180^\circ$: $180^\circ - 130^\circ = 50^\circ$. Kąty tego trójkąta to **$65^\circ, 65^\circ, 50^\circ$**.'
done: Oba przypadki opanowane!
```

```callout
kind: uwaga
title: Sprytna pułapka – jedno czy dwa rozwiązania?
text: 'Gdy w zadaniu czytamy: „Jeden z kątów trójkąta równoramiennego ma **$70^\circ$**”, NIE wiadomo, czy to kąt przy podstawie, czy między ramionami! Musisz rozważyć **oba przypadki**: $70^\circ, 70^\circ, 40^\circ$ ALBO $70^\circ, 55^\circ, 55^\circ$. A jeśli podany kąt jest rozwarty lub prosty, np. **$110^\circ$**? Wtedy **musi** leżeć między ramionami (dwa kąty po $110^\circ$ dałyby już $220^\circ > 180^\circ$!), więc jest tylko jedno rozwiązanie: $110^\circ, 35^\circ, 35^\circ$!'
```

## Połącz trójkąt z brakującym kątem

```match
title: Znajdź miarę brakującego kąta w trójkącie
pairs:
  - { left: 'dwa kąty mają 50° i 60°', right: 'trzeci kąt ma 70°' }
  - { left: 'trójkąt prostokątny z kątem ostrym 35°', right: 'drugi kąt ostry ma 55°' }
  - { left: 'trójkąt równoboczny', right: 'każdy kąt ma 60°' }
  - { left: 'trójkąt równoramienny o kącie między ramionami 100°', right: 'kąt przy podstawie ma 40°' }
  - { left: 'trójkąt równoramienny o kącie przy podstawie 75°', right: 'kąt między ramionami ma 30°' }
```

## Zadania z kątami trójkątów

Rozwiąż najpierw na kartce, a potem odsłoń pełne uzasadnienie!

```reveal
title: Zadanie 1 – ekierka równoramienna
prompt: 'Jakie miary mają kąty ostre w trójkącie prostokątnym równoramiennym (takim jak duża symetryczna ekierka)?'
hint: 'Kąt prosty $90^\circ$ musi leżeć między równymi ramionami. Ile zostaje na dwa równe kąty ostre?'
answer: 'Dwa kąty proste nie zmieszczą się w trójkącie, więc kąt $90^\circ$ leży między ramionami. Na dwa równe kąty przy podstawie zostaje $180^\circ - 90^\circ = 90^\circ$. Każdy z nich ma $90^\circ : 2 = 45^\circ$. Kąty tej ekierki to **$90^\circ, 45^\circ, 45^\circ$**.'
```

```reveal
title: Zadanie 2 – dwa rozwiązania dla trójkąta równoramiennego
prompt: 'Jeden z kątów trójkąta równoramiennego ma miarę $50^\circ$. Podaj wszystkie możliwe zestawy miar kątów tego trójkąta.'
hint: 'Kąt $50^\circ$ jest ostry, więc może być zarówno kątem między ramionami, jak i kątem przy podstawie!'
answer: '**Możliwość 1 ($50^\circ$ leży między ramionami):** na dwa kąty przy podstawie zostaje $180^\circ - 50^\circ = 130^\circ$, więc każdy ma $130^\circ : 2 = 65^\circ$. Zestaw kątów: **$50^\circ, 65^\circ, 65^\circ$**. **Możliwość 2 ($50^\circ$ leży przy podstawie):** drugi przy podstawie też ma $50^\circ$, więc trzeci kąt ma $180^\circ - 2 \cdot 50^\circ = 80^\circ$. Zestaw kątów: **$50^\circ, 50^\circ, 80^\circ$**.'
```

```reveal
title: Zadanie 3 – kąt przyległy przy boku trójkąta
prompt: 'W trójkącie $ABC$ przedłużono podstawę $AB$ za punkt $B$. Kąt przyległy (zewnętrzny) przy wierzchołku $B$ ma $125^\circ$, a kąt przy wierzchołku $A$ wynosi $48^\circ$. Oblicz miarę kąta przy wierzchołku $C$.'
hint: 'Najpierw oblicz kąt wewnętrzny przy wierzchołku $B$, korzystając z kątów przyległych ($180^\circ$), a potem użyj sumy kątów trójkąta.'
answer: 'Kąt wewnętrzny przy wierzchołku $B$ jest przyległy do kąta $125^\circ$, więc ma $180^\circ - 125^\circ = 55^\circ$. Teraz liczymy trzeci kąt trójkąta: $180^\circ - (48^\circ + 55^\circ) = 180^\circ - 103^\circ = 77^\circ$. Kąt przy wierzchołku $C$ ma **$77^\circ$**. (Ciekawostka: zauważ, że $48^\circ + 77^\circ = 125^\circ$ – kąt zewnętrzny jest zawsze równy sumie dwóch pozostałych kątów wewnętrznych!)'
```

## Sprawdź się

```quiz
title: Suma kątów w trójkącie
questions:
  - question: 'Dwa kąty trójkąta mają miary $47^\circ$ i $68^\circ$. Jaką miarę ma trzeci kąt?'
    options:
      - text: '$65^\circ$'
        correct: true
      - text: '$115^\circ$'
        feedback: '$115^\circ$ to suma dwóch podanych kątów. Trzeba ją jeszcze odjąć od $180^\circ$!'
      - text: '$75^\circ$'
        feedback: 'Sprawdź rachunek: $47 + 68 = 115$, a $180 - 115 = 65$.'
      - text: '$55^\circ$'
    explanation: '$180^\circ - (47^\circ + 68^\circ) = 180^\circ - 115^\circ = 65^\circ$.'
  - question: 'Które z poniższych trójek mogą być miarami kątów jednego trójkąta?'
    options:
      - text: '$35^\circ, 65^\circ, 80^\circ$'
        correct: true
      - text: '$40^\circ, 50^\circ, 100^\circ$'
        feedback: 'Ich suma to $190^\circ$ – za dużo!'
      - text: '$90^\circ, 90^\circ, 10^\circ$'
        feedback: 'Suma wynosi $190^\circ$, poza tym trójkąt nie może mieć dwóch kątów prostych.'
      - text: '$60^\circ, 60^\circ, 50^\circ$'
        feedback: 'Suma wynosi $170^\circ$ – brakuje $10^\circ$.'
    explanation: 'Tylko $35^\circ + 65^\circ + 80^\circ = 180^\circ$.'
  - question: 'Jeden z kątów trójkąta równoramiennego ma $120^\circ$. Jaką miarę ma każdy z dwóch pozostałych kątów?'
    options:
      - text: '$30^\circ$'
        correct: true
      - text: '$60^\circ$'
        feedback: 'Gdyby pozostałe kąty miały po $60^\circ$, suma wyniosłaby $120^\circ + 60^\circ + 60^\circ = 240^\circ$.'
      - text: '$120^\circ$ i $60^\circ$'
      - text: 'Są dwa różne rozwiązania.'
        feedback: 'Kąt $120^\circ$ jest rozwarty, więc może wystąpić w trójkącie tylko raz (między ramionami).'
    explanation: 'Na dwa równe kąty przy podstawie zostaje $180^\circ - 120^\circ = 60^\circ$, czyli każdy ma $30^\circ$.'
  - question: 'Dwa kąty trójkąta mają po $60^\circ$. Jaki to trójkąt?'
    options:
      - text: 'równoboczny'
        correct: true
      - text: 'prostokątny'
        feedback: 'Trzeci kąt wynosi $180^\circ - 120^\circ = 60^\circ$, więc nie ma tu kąta prostego.'
      - text: 'rozwartokątny'
      - text: 'różnoboczny'
        feedback: 'Równe kąty oznaczają równe boki!'
    explanation: 'Trzeci kąt też musi mieć $60^\circ$. Skoro wszystkie trzy kąty są równe, wszystkie trzy boki są równe – to trójkąt równoboczny!'
  - question: 'Zaznacz wszystkie zdania prawdziwe.'
    multiple: true
    options:
      - text: 'W każdym trójkącie prostokątnym suma dwóch kątów ostrych wynosi $90^\circ$.'
        correct: true
      - text: 'Każdy kąt trójkąta równobocznego ma miarę $60^\circ$.'
        correct: true
      - text: 'Większy trójkąt ma większą sumę miar swoich kątów niż mały trójkąt.'
        feedback: 'Wielkość boków w ogóle nie zmienia sumy kątów – zawsze wynosi ona $180^\circ$!'
      - text: 'W trójkącie równoramiennym kąty przy podstawie są zawsze równe.'
        correct: true
```

## Podsumowanie

- Suma miar kątów w **każdym** trójkącie wynosi **$180^\circ$** – niezależnie od jego wielkości i kształtu.
- W **trójkącie prostokątnym** oba kąty ostre dają razem **$90^\circ$**.
- W **trójkącie równobocznym** wszystkie trzy kąty mają po **$60^\circ$**.
- W **trójkącie równoramiennym** kąty przy podstawie są równe – a gdy w zadaniu podano kąt ostry bez wskazania miejsca, pamiętaj o sprawdzeniu **obu możliwych przypadków**!
