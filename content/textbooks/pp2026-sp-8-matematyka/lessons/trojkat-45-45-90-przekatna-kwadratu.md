---
title: "Trójkąt 45°–45°–90° i przekątna kwadratu"
requirements: ["kl7-8.3.5"]
minutes: 45
status: szkic
goals:
  - 'wyprowadzisz zależność między bokiem a przekątną kwadratu ($a, a, a\sqrt{2}$) z twierdzenia Pitagorasa,'
  - 'błyskawicznie obliczysz przekątną na podstawie boku oraz bok na podstawie przekątnej – również gdy przekątna jest liczbą całkowitą bez pierwiastka,'
  - 'rozpoznasz trójkąt 45°–45°–90° ukryty w innych figurach i obliczysz pole kwadratu z samej przekątnej.'
keywords: [trójkąt 45-45-90, trójkąt prostokątny równoramienny, przekątna kwadratu, usuwanie niewymierności, pole kwadratu]
---

## Kwadratowa serwetka złożona na pół

Weź do ręki kwadratową serwetkę albo kwadratową kartkę papieru i złóż ją dokładnie po przekątnej, narożnik do narożnika. Powstaje trójkąt, który na pewno świetnie znasz ze swojego piórnika – to jedna z dwóch szkolnych ekierek!

Przyjrzyj się jej bokom i kątom:
- Dwa boki przy kącie prostym to boki wyjściowego kwadratu, więc są **równe** (długości $a$ i $a$).
- Skoro trójkąt jest prostokątny i równoramienny, dwa pozostałe kąty są równe i razem dają $90^\circ$, czyli każdy ma dokładnie **$45^\circ$**.

Każdy **trójkąt o kątach $45^\circ, 45^\circ, 90^\circ$** jest po prostu **dokładnie połową kwadratu**!

## Skąd się bierze a, a, a√2?

```scene
model: matematyka/trojkaty-szczegolne
title: Kwadrat przecięty przekątną
caption: 'Ustaw bok kwadratu i przetnij go suwakiem. Liczby pod rysunkiem są liczone z twierdzenia Pitagorasa.'
height: 460
params: { tryb: kwadrat, dane: bok, max: 8 }
controls:
  - { id: a, label: Bok kwadratu a, type: slider, min: 2, max: 8, step: 1, value: 5, unit: cm }
  - { id: tnij, label: Przetnij, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
steps:
  - title: Kwadratowa serwetka
    text: 'Kwadrat o boku $a = 5\ \text{cm}$: cztery równe boki i cztery kąty proste.'
    state: { a: 5, tnij: 0, pokaz: 0 }
  - title: Cięcie po przekątnej
    text: 'Przekątna dzieli kwadrat na dwa jednakowe trójkąty. Każdy ma kąt prosty i dwa kąty po $45^\circ$, a jego przyprostokątne to boki kwadratu. Jak długa jest przekątna $d$?'
    state: { a: 5, tnij: 100, pokaz: 1 }
  - title: Przekątną liczy Pitagoras
    text: '$d^2 = 5^2 + 5^2 = 50$, więc $d = \sqrt{50} = \sqrt{25 \cdot 2} = 5\sqrt{2}$, czyli około $7{,}07\ \text{cm}$.'
    state: { a: 5, tnij: 100, pokaz: 2 }
  - title: Zawsze razy pierwiastek z dwóch
    text: 'Dla boku $4\ \text{cm}$ przekątna to $4\sqrt{2} \approx 5{,}66\ \text{cm}$. Podziel przybliżenie przez bok: $5{,}66 : 4 \approx 1{,}41$. Ten sam iloraz wychodzi dla każdego kwadratu.'
    state: { a: 4, tnij: 100, pokaz: 2 }
  - title: Twoja kolej
    text: 'Zmieniaj bok suwakiem. Przekątna za każdym razem ma postać $a\sqrt{2}$ – jest około $1{,}41$ razy dłuższa od boku.'
    state: { a: 6, tnij: 100, pokaz: 2 }
parts:
  - id: polowa
    name: Połowa kwadratu
    text: 'Trójkąt prostokątny równoramienny o kątach $45^\circ$, $45^\circ$, $90^\circ$.'
  - id: figura
    name: Druga połowa
    text: 'Taki sam trójkąt – razem tworzą kwadrat.'
  - id: ciecie
    name: Przekątna
    text: 'Linia cięcia kwadratu – przeciwprostokątna obu połówek.'
  - id: katy
    name: Kąty
    text: 'Kąt prosty i dwa kąty ostre, które razem dają $90^\circ$.'
  - id: boki
    name: Długości boków
    text: 'Dokładne, z pierwiastkiem, i przybliżone do dwóch miejsc po przecinku.'
  - id: rachunek
    name: Rachunek
    text: 'Twierdzenie Pitagorasa zapisane dla tej połówki.'
```

Policzmy długość przekątnej $d$ kwadratu o boku $a$ z twierdzenia Pitagorasa:

$$
d^2 = a^2 + a^2 = 2a^2
$$
$$
d = \sqrt{2a^2} = a\sqrt{2}
$$

Spójrz, jaki to prosty i uniwersalny wynik! Niezależnie od tego, czy kwadrat to mała płytka łazienkowa, czy wielki plac w centrum miasta, jego przekątna jest zawsze dokładnie **$\sqrt{2}$ razy** (czyli około $1{,}41$ razy) dłuższa od boku.

```callout
kind: definicja
title: Zależności w trójkącie 45°–45°–90° i w kwadracie
text: 'W trójkącie prostokątnym o kątach ostrych $45^\circ$ i $45^\circ$ przyprostokątne mają równe długości $a$ i $a$, a przeciwprostokątna ma długość **$a\sqrt{2}$**. Przekątna kwadratu o boku $a$ wynosi dokładnie **$d = a\sqrt{2}$**.'
```

### Z boku do przekątnej – mnożymy przez √2

Gdy znasz bok $a$ (czyli przyprostokątną trójkąta $45^\circ$–$45^\circ$–$90^\circ$), przekątną otrzymujesz w pamięci:
- $a = 5\ \text{cm} \implies d = 5\sqrt{2}\ \text{cm}$,
- $a = 12\ \text{cm} \implies d = 12\sqrt{2}\ \text{cm}$,
- $a = 3\sqrt{2}\ \text{cm} \implies d = 3\sqrt{2} \cdot \sqrt{2} = 3 \cdot 2 = 6\ \text{cm}$!

Zauważ ten ostatni przykład! Kiedy bok zawiera $\sqrt{2}$, pomnożenie przez kolejne $\sqrt{2}$ daje zwykłą liczbę $2$ – pierwiastek znika i przekątna jest czystą liczbą całkowitą!

## Droga powrotna: z przekątnej do boku

Często na sprawdzianie dostajesz zadanie w drugą stronę: znasz **przekątną kwadratu** (albo przeciwprostokątną trójkąta $45^\circ$–$45^\circ$–$90^\circ$) i masz znaleźć **bok $a$**. Zamiast mnożyć przez $\sqrt{2}$, trzeba **podzielić przez $\sqrt{2}$**!

```scene
model: matematyka/trojkaty-szczegolne
title: Z przekątnej do boku
caption: 'Teraz znana jest przekątna. Bok kwadratu jest od niej krótszy – dzielimy przez $\sqrt{2}$.'
height: 460
params: { tryb: kwadrat, dane: przekatna, max: 10 }
controls:
  - { id: d, label: Przekątna d, type: slider, min: 4, max: 14, step: 2, value: 6, unit: cm }
  - { id: tnij, label: Przetnij, type: slider, min: 0, max: 100, step: 1, value: 100, unit: "%" }
steps:
  - title: Znasz tylko przekątną
    text: 'Przekątna kwadratu ma $6\ \text{cm}$. Bok $a$ jest przyprostokątną, więc musi być **krótszy** od $6\ \text{cm}$. Ile dokładnie?'
    state: { d: 6, tnij: 100, pokaz: 1 }
  - title: Dzielimy przez pierwiastek z dwóch
    text: 'Skoro $a\sqrt{2} = 6$, to $a = \frac{6}{\sqrt{2}} = \frac{6\sqrt{2}}{2} = 3\sqrt{2}$, czyli około $4{,}24\ \text{cm}$.'
    state: { d: 6, tnij: 100, pokaz: 2 }
  - title: Kontrola sensu
    text: '$4{,}24 < 6$ – zgadza się, bok jest krótszy od przekątnej. Kto by pomnożył zamiast podzielić, dostałby $6\sqrt{2} \approx 8{,}5\ \text{cm}$: bok dłuższy od przekątnej, a to niemożliwe.'
    state: { d: 6, tnij: 100, pokaz: 2 }
  - title: Twoja kolej
    text: 'Przekątna $14\ \text{cm}$. Skrót: podziel liczbę na pół i dopisz $\sqrt{2}$. Jaki bok wychodzi?'
    state: { d: 14, tnij: 100, pokaz: 1 }
  - title: Sprawdzenie
    text: '$a = 7\sqrt{2} \approx 9{,}9\ \text{cm}$. Sprawdź suwakiem inne przekątne.'
    state: { d: 14, tnij: 100, pokaz: 2 }
parts:
  - id: polowa
    name: Połowa kwadratu
    text: 'Trójkąt prostokątny równoramienny o kątach $45^\circ$, $45^\circ$, $90^\circ$.'
  - id: figura
    name: Druga połowa
    text: 'Taki sam trójkąt – razem tworzą kwadrat.'
  - id: ciecie
    name: Przekątna
    text: 'Linia cięcia kwadratu – przeciwprostokątna obu połówek.'
  - id: katy
    name: Kąty
    text: 'Kąt prosty i dwa kąty ostre, które razem dają $90^\circ$.'
  - id: boki
    name: Długości boków
    text: 'Dokładne, z pierwiastkiem, i przybliżone do dwóch miejsc po przecinku.'
  - id: rachunek
    name: Rachunek
    text: 'Twierdzenie Pitagorasa zapisane dla tej połówki.'
```

```steps
title: Jak znaleźć bok a, gdy znasz przekątną d?
steps:
  - icon: '👀'
    title: 'Przypadek 1: w przekątnej WIDAĆ pierwiastek z 2 (np. d = 8√2)'
    text: 'Porównujesz $a\sqrt{2} = 8\sqrt{2}$. Po prostu skreślasz $\sqrt{2}$ z obu stron i od razu masz wynik: **$a = 8$**!'
  - icon: '🧮'
    title: 'Przypadek 2: przekątna jest „zwykłą” liczbą (np. d = 6)'
    text: 'Zapisujesz równanie $a\sqrt{2} = 6$, więc $a = \frac{6}{\sqrt{2}}$. Usuwamy niewymierność z mianownika, mnożąc licznik i mianownik przez $\sqrt{2}$: $a = \frac{6\sqrt{2}}{\sqrt{2} \cdot \sqrt{2}} = \frac{6\sqrt{2}}{2} = 3\sqrt{2}$.'
  - icon: '⚡'
    title: 'Szybki skrót na pamięć'
    text: 'Dzielenie przez $\sqrt{2}$ zawsze daje wynik: **podziel liczbę na pół i dopisz $\sqrt{2}$**! Sprawdź: dla $d = 10$ masz $a = 5\sqrt{2}$, dla $d = 14$ masz $a = 7\sqrt{2}$, dla $d = 7$ masz $a = 3{,}5\sqrt{2} = \frac{7\sqrt{2}}{2}$.'
  - icon: '✅'
    title: 'Błyskawiczne sprawdzenie'
    text: 'Pomnóż swój wynik z powrotem przez $\sqrt{2}$: $3\sqrt{2} \cdot \sqrt{2} = 3 \cdot 2 = 6$. Zgadza się co do joty!'
done: Oba kierunki opanowane!
```

```callout
kind: uwaga
title: Nie zamieniaj boku z przekątną!
text: 'Przekątna kwadratu jest zawsze **dłuższa** od boku (około $1{,}41$ razy). Jeśli przekątna ma $6\ \text{cm}$, to bok nie może mieć $6\sqrt{2}\ \text{cm} \approx 8{,}5\ \text{cm}$! Szybka kontrola „czy wynik jest mniejszy od przekątnej?” chroni przed najczęstszym błędem.'
```

## Pole kwadratu z przekątnej i ukryte kąty 45°

Ponieważ każdy kwadrat jest jednocześnie rombem o dwóch równych przekątnych $d$, jego pole możesz policzyć bezpośrednio z przekątnej – nawet bez wyznaczania boku!

$$
P = \frac{d \cdot d}{2} = \frac{d^2}{2}
$$

Sprawdźmy oba sposoby dla kwadratu o przekątnej $d = 6\ \text{cm}$:
- Z boku: $a = 3\sqrt{2}\ \text{cm} \implies P = (3\sqrt{2})^2 = 9 \cdot 2 = 18\ \text{cm}^2$.
- Z przekątnej: $P = \frac{6^2}{2} = \frac{36}{2} = 18\ \text{cm}^2$.

Oba dają dokładnie $18\ \text{cm}^2$!

### Przykład – trapez prostokątny z kątem 45°

Trapez prostokątny ma podstawy $a = 11\ \text{cm}$ i $b = 6\ \text{cm}$, a jego kąt ostry ma miarę $45^\circ$. Oblicz pole i obwód tego trapezu.

1. Opuszczamy wysokość $h$ z górnego wierzchołka na dłuższą podstawę. Odcina ona z prawej strony trójkąt prostokątny o kącie ostrym $45^\circ$ – czyli trójkąt $45^\circ$–$45^\circ$–$90^\circ$!
2. Dolna przyprostokątna tego trójkąta wynosi $11 - 6 = 5\ \text{cm}$.
3. Ponieważ obie przyprostokątne są równe, wysokość trapezu też wynosi **$h = 5\ \text{cm}$**, a skośne ramię (przeciwprostokątna) ma długość **$5\sqrt{2}\ \text{cm}$**.
4. Pole: $P = \frac{11 + 6}{2} \cdot 5 = \frac{85}{2} = 42{,}5\ \text{cm}^2$.
5. Obwód: $11 + 6 + 5 + 5\sqrt{2} = 22 + 5\sqrt{2}\ \text{cm}$.

### Przykład – wysokość na przeciwprostokątną

Trójkąt prostokątny równoramienny ma przeciwprostokątną długości $12\ \text{cm}$. Jaką długość ma wysokość opuszczona na tę przeciwprostokątną?

Pomyśl o całym kwadracie, którego ten trójkąt jest połową! Druga przekątna kwadratu przecina pierwszą w połowie pod kątem prostym. Dlatego szukana wysokość to dokładnie **połowa przekątnej**: $h = 12 : 2 = 6\ \text{cm}$! A pole tego trójkąta wynosi błyskawicznie $P = \frac{1}{2} \cdot 12 \cdot 6 = 36\ \text{cm}^2$.

## Poćwicz w praktyce

```match
title: Połącz bok lub pole kwadratu z jego przekątną
pairs:
  - { left: 'kwadrat o boku 7 cm', right: 'przekątna 7√2 cm' }
  - { left: 'kwadrat o przekątnej 10√2 cm', right: 'bok 10 cm' }
  - { left: 'kwadrat o przekątnej 14 cm', right: 'bok 7√2 cm' }
  - { left: 'kwadrat o boku 4√2 cm', right: 'przekątna 8 cm' }
  - { left: 'kwadrat o przekątnej 8 cm', right: 'pole 32 cm²' }
```

```reveal
title: Zadanie 1 – obwód i pole kwadratu z przekątnej
prompt: 'Przekątna kwadratu ma długość $12\ \text{cm}$. Oblicz długość boku, obwód oraz pole tego kwadratu.'
hint: 'Aby przejść od przekątnej $12\ \text{cm}$ do boku, podziel $12$ przez $\sqrt{2}$ (czyli podziel na pół i dopisz $\sqrt{2}$).'
answer: 'Bok kwadratu: $a = \frac{12}{\sqrt{2}} = \frac{12\sqrt{2}}{2} = 6\sqrt{2}\ \text{cm}$. Obwód: $Ob = 4 \cdot 6\sqrt{2} = 24\sqrt{2}\ \text{cm}$. Pole: $P = (6\sqrt{2})^2 = 36 \cdot 2 = 72\ \text{cm}^2$ (albo szybciej ze wzoru z przekątnej: $P = \frac{12^2}{2} = \frac{144}{2} = 72\ \text{cm}^2$).'
```

```reveal
title: Zadanie 2 – trapez równoramienny z kątem 45°
prompt: 'Trapez równoramienny ma krótszą podstawę długości $8\ \text{cm}$, wysokość $4\ \text{cm}$ oraz kąt ostry równy $45^\circ$. Oblicz długość dłuższej podstawy, długość ramienia oraz pole tego trapezu.'
hint: 'Opuść dwie wysokości z końców krótszej podstawy. Po lewej i po prawej stronie powstaną dwa trójkąty 45°–45°–90°!'
answer: 'W obu bocznych trójkątach $45^\circ$–$45^\circ$–$90^\circ$ jedna przyprostokątna to wysokość $4\ \text{cm}$, więc druga przyprostokątna (na dole) też ma $4\ \text{cm}$, a ramię ma długość **$4\sqrt{2}\ \text{cm}$**. Dłuższa podstawa to $8 + 4 + 4 = 16\ \text{cm}$. Pole trapezu: $P = \frac{16 + 8}{2} \cdot 4 = 12 \cdot 4 = 48\ \text{cm}^2$.'
```

```reveal
title: Zadanie 3 – przekątna kwadratu o znanym polu
prompt: 'Kwadrat ma pole równe $50\ \text{cm}^2$. Oblicz długość jego przekątnej.'
hint: 'Możesz najpierw wyznaczyć bok $a = \sqrt{50}$ i pomnożyć przez $\sqrt{2}$, albo użyć od razu wzoru $P = \frac{d^2}{2}$!'
answer: '**Sposób 1 (ze wzoru z przekątną):** $\frac{d^2}{2} = 50 \implies d^2 = 100 \implies d = 10\ \text{cm}$. **Sposób 2 (przez bok):** $a = \sqrt{50} = 5\sqrt{2}\ \text{cm}$, więc $d = a\sqrt{2} = 5\sqrt{2} \cdot \sqrt{2} = 5 \cdot 2 = 10\ \text{cm}$.'
```

## Sprawdź się

```quiz
title: Trójkąt 45°–45°–90° i kwadrat
questions:
  - question: 'Bok kwadratu ma długość $9\ \text{cm}$. Jaką długość ma przekątna tego kwadratu?'
    options:
      - text: '$9\sqrt{2}\ \text{cm}$'
        correct: true
      - text: '$18\ \text{cm}$'
        feedback: 'Przekątna kwadratu jest $\sqrt{2}$ razy dłuższa od boku, a nie $2$ razy dłuższa!'
      - text: '$9\sqrt{3}\ \text{cm}$'
        feedback: '$\sqrt{3}$ pojawia się w trójkącie $30^\circ$–$60^\circ$–$90^\circ$, a w połowie kwadratu jest $\sqrt{2}$.'
      - text: '$4{,}5\sqrt{2}\ \text{cm}$'
        feedback: 'Przekątna musi być dłuższa od boku $9\ \text{cm}$, a $4{,}5\sqrt{2} \approx 6{,}4\ \text{cm}$ jest krótsze!'
    explanation: 'Przekątna kwadratu o boku $a$ wynosi $a\sqrt{2}$, czyli dla $a = 9\ \text{cm}$ mamy $9\sqrt{2}\ \text{cm}$.'
  - question: 'Przeciwprostokątna trójkąta prostokątnego równoramiennego ma długość $10\ \text{cm}$. Jaką długość ma każda z jego przyprostokątnych?'
    options:
      - text: '$5\sqrt{2}\ \text{cm}$'
        correct: true
      - text: '$10\sqrt{2}\ \text{cm}$'
        feedback: 'Przyprostokątna musi być krótsza niż przeciwprostokątna ($10\ \text{cm}$), więc dzielimy przez $\sqrt{2}$, a nie mnożymy.'
      - text: '$5\ \text{cm}$'
        feedback: 'Sprawdź Pitagorasem: $5^2 + 5^2 = 50 \neq 100 = 10^2$.'
      - text: '$2\sqrt{5}\ \text{cm}$'
        feedback: 'Zauważ, że $(2\sqrt{5})^2 + (2\sqrt{5})^2 = 20 + 20 = 40 \neq 100$.'
    explanation: 'Dzielimy przeciwprostokątną przez $\sqrt{2}$: $a = \frac{10}{\sqrt{2}} = \frac{10\sqrt{2}}{2} = 5\sqrt{2}\ \text{cm}$.'
  - question: 'Przyprostokątna trójkąta o kątach $45^\circ, 45^\circ, 90^\circ$ ma długość $6\sqrt{2}\ \text{cm}$. Ile wynosi długość przeciwprostokątnej?'
    options:
      - text: '$12\ \text{cm}$'
        correct: true
      - text: '$6\ \text{cm}$'
        feedback: 'Przeciwprostokątna jest dłuższa od przyprostokątnej – mnożymy przez $\sqrt{2}$, nie dzielimy!'
      - text: '$12\sqrt{2}\ \text{cm}$'
        feedback: 'Pamiętaj, że $\sqrt{2} \cdot \sqrt{2} = 2$, więc pierwiastek znika!'
      - text: '$6\sqrt{4}\ \text{cm}$ – a to równe $24\ \text{cm}$'
        feedback: '$\sqrt{4} = 2$, więc $6 \cdot 2 = 12$, a nie $24$.'
    explanation: 'Mnożymy przyprostokątną przez $\sqrt{2}$: $c = 6\sqrt{2} \cdot \sqrt{2} = 6 \cdot 2 = 12\ \text{cm}$.'
  - question: 'Kwadrat ma przekątną o długości $10\ \text{cm}$. Jakie jest jego pole?'
    options:
      - text: '$50\ \text{cm}^2$'
        correct: true
      - text: '$100\ \text{cm}^2$'
        feedback: '$100\ \text{cm}^2$ to pole kwadratu o BOKU $10\ \text{cm}$, a tutaj $10\ \text{cm}$ ma przekątna!'
      - text: '$25\ \text{cm}^2$'
        feedback: 'Sprawdź wzór: $P = \frac{d^2}{2} = \frac{100}{2} = 50\ \text{cm}^2$.'
      - text: '$50\sqrt{2}\ \text{cm}^2$'
        feedback: 'Kwadrat boku $(5\sqrt{2})^2 = 25 \cdot 2 = 50$ nie zawiera już pierwiastka.'
    explanation: 'Ze wzoru na pole kwadratu z przekątnej: $P = \frac{d^2}{2} = \frac{10^2}{2} = 50\ \text{cm}^2$.'
  - question: 'Jeden z kątów ostrych trójkąta prostokątnego ma miarę $45^\circ$, a jedna z przyprostokątnych ma długość $8\ \text{cm}$. Jakie jest pole tego trójkąta?'
    options:
      - text: '$32\ \text{cm}^2$'
        correct: true
      - text: '$64\ \text{cm}^2$'
        feedback: '$64\ \text{cm}^2$ to pole całego kwadratu – trójkąt jest jego połową!'
      - text: '$32\sqrt{2}\ \text{cm}^2$'
        feedback: 'Do pola trójkąta prostokątnego mnożymy dwie przyprostokątne ($8$ i $8$), bez przekątnej!'
      - text: '$16\sqrt{2}\ \text{cm}^2$'
        feedback: 'Druga przyprostokątna ma także $8\ \text{cm}$, więc $P = \frac{1}{2} \cdot 8 \cdot 8 = 32\ \text{cm}^2$.'
    explanation: 'Skoro jeden kąt ostry ma $45^\circ$, drugi też ma $45^\circ$. Obie przyprostokątne wynoszą po $8\ \text{cm}$, stąd $P = \frac{1}{2} \cdot 8 \cdot 8 = 32\ \text{cm}^2$.'
```

## Podsumowanie

- **Trójkąt $45^\circ$–$45^\circ$–$90^\circ$** to trójkąt prostokątny równoramienny – dokładnie **połowa kwadratu**.
- Boki tego trójkąta mają zawsze długości w proporcji **$a$, $a$, $a\sqrt{2}$**.
- Przechodząc z boku kwadratu do przekątnej, **mnożysz przez $\sqrt{2}$** ($d = a\sqrt{2}$).
- Przechodząc z przekątnej do boku, **dzielisz przez $\sqrt{2}$** – gdy przekątna nie ma pierwiastka, po prostu **podziel ją przez $2$ i dopisz $\sqrt{2}$** ($a = \frac{d\sqrt{2}}{2}$).
- Pole kwadratu o znanej przekątnej obliczysz od razu ze wzoru **$P = \frac{d^2}{2}$**.
