---
title: "Jak napisać przekonujący dowód matematyczny?"
requirements: ["kl7-8.5.2", "kl7-8.5.2.a", "kl7-8.5.2.b", "kl7-8.5.2.c", "kl7-8.5.3", "kl7-8.5.3.a", "kl7-8.5.3.b", "kl7-8.5.3.c", "kl7-8.5.3.d"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, dlaczego przykłady liczbowe nie wystarczają do dowodu, a jeden kontrprzykład obala fałszywe zdanie,'
  - 'napiszesz przejrzysty dowód algebraiczny podzielności lub własności liczb całkowitych,'
  - 'zbudujesz krótki dowód geometryczny z użyciem własności kątów i cech przystawania trójkątów,'
  - 'odróżnisz twierdzenie od twierdzenia odwrotnego oraz zastosujesz proste rozumowanie nie wprost.'
keywords: [dowód matematyczny, twierdzenie, założenie, teza, kontrprzykład, twierdzenie odwrotne, dowód nie wprost, podzielność]
---

## Czterdzieści trafień i jedna wpadka

Wyobraź sobie, że sprawdzasz ciekawy wzór: $n^2 + n + 41$. Podstawiasz kolejne liczby naturalne i patrzysz, czy wynik jest liczbą pierwszą:

- dla $n = 0$: $0 + 0 + 41 = 41$ – liczba pierwsza!
- dla $n = 1$: $1 + 1 + 41 = 43$ – liczba pierwsza!
- dla $n = 2$: $4 + 2 + 41 = 47$ – liczba pierwsza!
- dla $n = 3$: $9 + 3 + 41 = 53$ – liczba pierwsza!

Gdyby sprawdzać dalej, okaże się, że aż dla **czterdziestu kolejnych liczb** ($n = 0, 1, 2, \dots, 39$) wzór daje wyłącznie liczby pierwsze! Kuszące, prawda? Można by pomyśleć: „Skoro zadziałało 40 razy z rzędu, to na pewno działa zawsze!”.

A teraz podstawmy $n = 40$:

```derivation
title: 'Kontrprzykład dla wzoru n² + n + 41'
intro: 'Sprawdzamy, jaką liczbę otrzymamy po wstawieniu $n = 40$.'
task: '40^2 + 40 + 41'
idea: 'Żeby obalić przypuszczenie, wystarczy jeden przypadek, w którym wynik nie jest liczbą pierwszą. Liczba pierwsza ma dokładnie dwa dzielniki: $1$ i samą siebie – szukamy więc jakiegoś innego dzielnika.'
steps:
  - eq: '40^2 + 40 + 41 = 1600 + 40 + 41 = 1681'
    op: 'Rozkładamy na czynniki'
    why: 'Dzielnik widać, gdy wrócimy o krok: $40^2 + 40 = 40 \cdot (40 + 1) = 40 \cdot 41$ (rozdzielność mnożenia), a do tego dochodzi jeszcze jedno $41$. Czterdzieści razy $41$ i jeszcze raz $41$ to $41$ razy $41$.'
  - eq: '1681 = 41 \cdot 41'
final: '40^2 + 40 + 41 = 41 \cdot 41'
result: 'Liczba $1681$ dzieli się przez $41$, więc **nie jest liczbą pierwszą** – jeden kontrprzykład obala przypuszczenie, które działało $40$ razy z rzędu.'
```

Jedna jedyna liczba $n = 40$ natychmiast obaliła przypuszczenie, które działało aż 40 razy pod rząd.

Ta historia pokazuje dwie najważniejsze zasady dowodzenia w całej matematyce:
1. **Nawet sto albo milion przykładów nie dowodzi twierdzenia**, bo za rogiem może czekać przypadek, w którym własność się psuje.
2. **Jeden celny kontrprzykład wystarczy**, aby nieodwołalnie udowodnić, że ogólne zdanie jest fałszywe.

```callout
kind: definicja
title: Twierdzenie, dowód i kontrprzykład
text: |-
  - **Twierdzenie** to zdanie matematyczne, którego prawdziwość da się uzasadnić. Zwykle ma postać „Jeśli $A$ (**założenie**), to $B$ (**teza**)”.
  - **Dowód** to logiczny ciąg argumentów prowadzący od założenia (i znanych wcześniej faktów) do tezy – tak, aby działał dla **każdego** przypadku spełniającego założenie.
  - **Kontrprzykład** to jeden konkretny przypadek, który spełnia założenie zdania, ale nie spełnia tezy. Jeden kontrprzykład całkowicie obala zdanie ogólne.
```

```callout
kind: uwaga
title: Najczęstsza pułapka w zadaniach „Wykaż, że...” na egzaminie
text: |-
  Jeśli w treści zadania stoi polecenie „Wykaż, że dla każdej liczby całkowitej $n$...” albo „Uzasadnij, że suma trzech kolejnych liczb...”, to sprawdzenie tezy na przykładach $1+2+3=6$ oraz $4+5+6=15$ daje na egzaminie ósmoklasisty **0 punktów**. Przykłady pomagają zrozumieć zadanie na brudno, ale w dowodzie potrzebny jest zapis ogólny – z literą!
```

## Dowody algebraiczne: jedna litera załatwia nieskończenie wiele liczb

Skoro nie można sprawdzić nieskończenie wielu liczb po kolei, matematycy robią coś sprytniejszego: zamiast konkretnej liczby wpisują literę (np. $n$ albo $k$) oznaczającą **dowolną liczbę całkowitą**. Jeśli przekształcenia działają dla tej litery, to działają jednocześnie dla wszystkich liczb całkowitych naraz!

Zanim napiszesz pierwszy dowód, utrwal krótki słowniczek zapisów algebraicznych. Zakładamy w nim, że $n$ (lub $k$) jest dowolną liczbą całkowitą.

| Opis słowny | Zapis algebraiczny |
| :--- | :--- |
| dowolna liczba całkowita | $n$ |
| liczba parzysta (podzielna przez $2$) | $2n$ |
| liczba nieparzysta | $2n + 1$ (lub $2n - 1$) |
| wielokrotność liczby $5$ | $5n$ |
| liczba dająca resztę $2$ przy dzieleniu przez $3$ | $3n + 2$ |
| trzy kolejne liczby całkowite | $n,\ n + 1,\ n + 2$ |
| trzy kolejne liczby parzyste | $2n,\ 2n + 2,\ 2n + 4$ |
| dwie kolejne liczby nieparzyste | $2n + 1,\ 2n + 3$ |

### Przykład 1: Suma trzech kolejnych liczb całkowitych

**Zadanie:** Wykaż, że suma trzech kolejnych liczb całkowitych jest zawsze podzielna przez $3$.

```steps
title: Cztery kroki czystego dowodu algebraicznego
steps:
  - icon: '1️⃣'
    title: 'Zdefiniuj zmienną'
    text: 'Niech $n$ oznacza dowolną liczbę całkowitą. Wtedy trzy kolejne liczby całkowite można zapisać jako $n$, $n + 1$ oraz $n + 2$.'
  - icon: '2️⃣'
    title: 'Zapisz wyrażenie i uprość'
    text: 'Dodajemy wszystkie trzy liczby i redukujemy wyrazy podobne: $n + (n + 1) + (n + 2) = 3n + 3$.'
  - icon: '3️⃣'
    title: 'Wyłącz szukany dzielnik przed nawias'
    text: 'Chcemy wykazać podzielność przez $3$, więc wyłączamy $3$ przed nawias: $3n + 3 = 3(n + 1)$.'
  - icon: '4️⃣'
    title: 'Sformułuj wyraźny wniosek'
    text: 'Ponieważ $n$ jest liczbą całkowitą, liczba $n + 1$ też jest całkowita. Iloczyn $3(n + 1)$ jest więc wielokrotnością liczby $3$, czyli dzieli się przez $3$. Co należało wykazać.'
done: Mam gotowy schemat dowodu podzielności!
```

### Przykład 2: Kwadrat liczby nieparzystej

**Zadanie:** Wykaż, że kwadrat każdej liczby nieparzystej jest liczbą nieparzystą.

```derivation
title: 'Dowód – kwadrat dowolnej liczby nieparzystej'
intro: 'Założenie: liczba jest nieparzysta, czyli ma postać $2k + 1$, gdzie $k$ jest liczbą całkowitą.'
task: '(2k + 1)^2 \text{ jest liczbą nieparzystą}'
idea: 'Liczba nieparzysta to „dwa razy liczba całkowita i jeszcze jeden”. Plan: podnosimy $2k + 1$ do kwadratu, upraszczamy i doprowadzamy wynik do postaci $2 \cdot (\text{liczba całkowita}) + 1$.'
steps:
  - eq: '(2k + 1)^2 = (2k + 1)(2k + 1)'
    op: 'Mnożymy każdy wyraz pierwszego nawiasu przez każdy wyraz drugiego'
    why: 'To rozdzielność mnożenia użyta dwa razy: $(2k + 1)(2k + 1) = 2k \cdot (2k + 1) + 1 \cdot (2k + 1)$, a potem każdy z tych iloczynów jeszcze raz.'
  - eq: '(2k + 1)^2 = 4k^2 + 2k + 2k + 1'
    op: 'Redukujemy wyrazy podobne: $2k + 2k = 4k$'
  - eq: '(2k + 1)^2 = 4k^2 + 4k + 1'
    op: 'Wyłączamy $2$ przed nawias z dwóch pierwszych składników'
    why: 'Szukamy postaci „dwa razy coś plus jeden”. Oba składniki $4k^2$ i $4k$ dzielą się przez $2$: $4k^2 + 4k = 2 \cdot (2k^2 + 2k)$, a $1$ zostaje osobno.'
final: '(2k + 1)^2 = 2(2k^2 + 2k) + 1'
result: 'Ponieważ $k$ jest liczbą całkowitą, wyrażenie $2k^2 + 2k$ też jest liczbą całkowitą. Kwadrat liczby nieparzystej daje więc resztę $1$ przy dzieleniu przez $2$, czyli jest liczbą nieparzystą – co należało wykazać.'
```

```callout
kind: wskazowka
title: Checklista dowodu algebraicznego na egzamin
text: |-
  Zanim oddasz arkusz, sprawdź, czy Twój dowód ma cztery krótkie elementy:
  1. **Wprowadzenie litery** z dopiskiem „gdzie $n$ jest liczbą całkowitą”.
  2. **Poprawne rachunki** (szczególnie uważaj na minus przed nawiasem!).
  3. **Wyłączenie dzielnika przed nawias** (np. $4(\dots)$, $6(\dots)$ albo $2(\dots) + 1$).
  4. **Jednozdaniowy wniosek**, że liczba w nawiasie jest całkowita, więc całość spełnia tezę.
```

## Krótkie dowody geometryczne: kąty i przystawanie

Dowód geometryczny wcale nie musi być długim wypracowaniem. Najlepsze dowody zajmują zaledwie 4–5 linijek, ale przy każdym kroku podają krótką przyczynę w nawiasie – na przykład „kąty przyległe”, „kąty naprzemianległe wewnętrzne”, „suma kątów w trójkącie” albo „cecha przystawania BKB”.

```scene
model: matematyka/katy-przy-rownoleglych
title: 'Fakty, na które powołuje się dowód'
caption: 'Proste $a$ i $b$ przecina sieczna $c$. Obracaj ją za kropkę albo suwakiem, wybierz parę kątów i kliknij kąt. Przełącznik „Proste równoległe” odchyla prostą $b$ – sprawdź, który fakt potrzebuje założenia $a \parallel b$.'
height: 450
params: { skrzyzowania: 2 }
controls:
  - { id: kat, label: Kąt siecznej, type: slider, min: 35, max: 145, step: 1, value: 65, unit: '°' }
  - id: para
    label: Para kątów
    type: choice
    value: przylegle
    options:
      - { value: przylegle, label: przyległe }
      - { value: wierzcholkowe, label: wierzchołkowe }
      - { value: naprzemianlegle, label: naprzemianległe }
  - { id: rownolegle, label: Proste równoległe, type: toggle, value: true }
  - { id: wybrany, label: Wybrany kąt, type: slider, min: 1, max: 8, step: 1, value: 1 }
steps:
  - title: 'Fakt 1: kąty przyległe'
    text: 'W przykładzie 3 bok $AB$ przedłużono poza $B$. Kąt trójkąta przy $B$ i kąt zewnętrzny $CBD$ to **kąty przyległe** – razem dają $180^\circ$. W dowodzie wystarczy więc dopisek „(kąty przyległe)”.'
    state: { kat: 65, para: przylegle, wybrany: 1, rownolegle: true }
  - title: Dla każdego kąta, nie dla jednego
    text: 'Obróć sieczną: miary się zmieniają, a suma kątów przyległych zostaje $180^\circ$. Taki fakt działa w **każdym** przypadku – dlatego dowód się na niego powołuje, zamiast mierzyć kątomierzem.'
    state: { kat: 115, para: przylegle, wybrany: 1, rownolegle: true }
  - title: 'Fakt 2: kąty naprzemianległe'
    text: 'W przykładzie 4 prosta $a$ zawiera bok $AB$, prosta $b$ – bok $CD$, a sieczna $c$ to przekątna $AC$. Z założenia $AB \parallel CD$, więc kąty naprzemianległe wewnętrzne (litera Z) są równe: $\angle BAC = \angle DCA$.'
    state: { kat: 65, para: naprzemianlegle, wybrany: 3, rownolegle: true }
  - title: Bez założenia nie ma wniosku
    text: 'Gdyby $AB$ nie był równoległy do $CD$, czworokąt nie byłby równoległobokiem, a kąty Z miałyby różne miary. Krok 2 dowodu korzysta z założenia – dlatego przy każdym kroku piszemy, skąd bierze się równość.'
    state: { kat: 65, para: naprzemianlegle, wybrany: 3, rownolegle: false }
  - title: Co działa zawsze
    text: 'Przy prostych nierównoległych kąty przyległe nadal dają $180^\circ$ – ten fakt nie potrzebuje równoległości. Dlatego dowód z przykładu 3 działa w każdym trójkącie.'
    state: { kat: 65, para: przylegle, wybrany: 5, rownolegle: false }
  - title: Twoja kolej
    text: 'Włącz z powrotem proste równoległe, wybierz parę „naprzemianległe” i klikaj różne kąty między prostymi. Czy któryś ma partnera o innej mierze?'
    state: { kat: 100, para: naprzemianlegle, wybrany: 4, rownolegle: true }
parts:
  - id: prosta-a
    name: Prosta a
    text: 'W przykładzie 4 – prosta zawierająca bok $AB$.'
  - id: prosta-b
    name: Prosta b
    text: 'Prosta zawierająca bok $CD$. Gdy przełącznik „Proste równoległe” jest wyłączony, odchyla się i robi się różowa.'
  - id: sieczna
    name: Sieczna c
    text: 'Przecina obie proste – w przykładzie 4 to przekątna $AC$. Obracaj ją za kropkę na końcu.'
  - id: katy
    name: Kąty
    text: 'Po cztery przy każdym skrzyżowaniu. Kliknięty kąt staje się wybranym, a scena podświetla jego parę.'
  - id: litera
    name: Litera Z
    text: 'Kształt, który tworzą proste przy kątach naprzemianległych wewnętrznych.'
  - id: odczyt
    name: Porównanie miar
    text: 'Równe miary albo suma $180^\circ$ – zielony napis; różne miary – różowy napis i znak $\ne$.'
```

### Przykład 3: Kąt zewnętrzny trójkąta

**Zadanie:** W trójkącie $ABC$ przedłużono bok $AB$ poza wierzchołek $B$ do punktu $D$. Wykaż, że miara kąta zewnętrznego $\angle CBD$ jest równa sumie miar dwóch kątów wewnętrznych trójkąta nieprzyległych do niego.

```derivation
title: 'Dowód – miara kąta zewnętrznego trójkąta'
intro: 'Oznaczmy kąty wewnętrzne trójkąta $ABC$ jako $\alpha = \angle BAC$, $\beta = \angle ABC$ oraz $\gamma = \angle BCA$.'
task: '\angle CBD = \alpha + \gamma'
idea: 'Plan: kąt zewnętrzny $\angle CBD$ i sumę $\alpha + \gamma$ wyrażamy przez ten sam kąt $\beta$. Pomogą dwa znane fakty: kąty przyległe dają razem $180^\circ$ (kąt półpełny) i kąty w trójkącie też sumują się do $180^\circ$.'
steps:
  - text: 'Kąty $\beta$ i $\angle CBD$ mają wspólne ramię $BC$, a ich drugie ramiona $BA$ i $BD$ tworzą prostą – to kąty przyległe:'
    eq: '\angle CBD + \beta = 180^\circ'
    op: 'Odejmujemy $\beta$ od obu stron'
    why: 'Jak na wadze: odjęcie tego samego od obu stron zachowuje równość. Kąt zewnętrzny to to, czego kątowi $\beta$ brakuje do $180^\circ$.'
  - eq: '\angle CBD = 180^\circ - \beta'
    op: 'Teraz drugi fakt: suma kątów trójkąta $ABC$'
    why: 'Szukamy drugiego wyrażenia, w którym też wystąpi $180^\circ - \beta$ – tym razem obok kątów $\alpha$ i $\gamma$.'
  - eq: '\alpha + \beta + \gamma = 180^\circ'
    op: 'Odejmujemy $\beta$ od obu stron'
  - eq: '\alpha + \gamma = 180^\circ - \beta'
    op: 'Porównujemy z pierwszą równością'
    why: 'Kąt $\angle CBD$ i suma $\alpha + \gamma$ są równe tej samej wielkości $180^\circ - \beta$, więc są równe sobie – dwie wielkości równe trzeciej są równe między sobą.'
final: '\angle CBD = \alpha + \gamma'
result: 'Miara kąta zewnętrznego $\angle CBD$ jest równa sumie miar kątów $\alpha$ i $\gamma$, co należało wykazać.'
```

Zauważ, jak czysto to wygląda: zero zbędnych zdań, tylko niezbędne fakty ułożone w logiczny łańcuch!

### Przykład 4: Przekątna równoległoboku i cechy przystawania

**Zadanie:** Wykaż, że przekątna $AC$ dzieli dowolny równoległobok $ABCD$ na dwa przystające trójkąty $ABC$ i $CDA$.

**Dowód:**
W równoległoboku $ABCD$ przeciwległe boki są równoległe: $AB \parallel CD$ oraz $AD \parallel BC$. Rozważmy trójkąty $ABC$ i $CDA$:
1. Bok $AC$ jest **wspólny** dla obu trójkątów ($|AC| = |CA|$).
2. Proste $AB$ i $CD$ są równoległe, a prosta $AC$ je przecina, więc kąty naprzemianległe wewnętrzne są równe: $\angle BAC = \angle DCA$.
3. Proste $AD$ i $BC$ są równoległe, a prosta $AC$ je przecina, więc druga para kątów naprzemianległych wewnętrznych też jest równa: $\angle BCA = \angle DAC$.

Na mocy cechy przystawania **KBK** (kąt – bok – kąt) trójkąty $ABC$ i $CDA$ są przystające. (Przy okazji od razu widać, dlaczego w każdym równoległoboku przeciwległe boki mają równe długości: $|AB| = |CD|$ oraz $|BC| = |DA|$!).

## Twierdzenie odwrotne i dowód nie wprost

### Twierdzenie a twierdzenie odwrotne

Gdy w twierdzeniu „Jeśli $A$, to $B$” zamienimy założenie z tezą, otrzymujemy **twierdzenie odwrotne**: „Jeśli $B$, to $A$”.

Bardzo ważne ostrzeżenie: **prawdziwość twierdzenia wcale nie gwarantuje prawdziwości twierdzenia odwrotnego!** Pomyśl o codziennej sytuacji:
- Zdanie: *„Jeśli pada deszcz, to chodnik jest mokry”* – prawda.
- Zdanie odwrotne: *„Jeśli chodnik jest mokry, to pada deszcz”* – **fałsz**! Kontrprzykład: chwilę wcześniej przejechała polewaczka albo ktoś rozlał wiadro wody.

Porównaj kilka klasycznych par matematycznych:

| Twierdzenie | Twierdzenie odwrotne | Czy odwrotne jest prawdziwe? |
| :--- | :--- | :--- |
| Jeśli liczba dzieli się przez $6$, to dzieli się przez $3$. | Jeśli liczba dzieli się przez $3$, to dzieli się przez $6$. | **Nie** – kontrprzykład: $9$. |
| Jeśli czworokąt jest kwadratem, to jego przekątne są prostopadłe. | Jeśli przekątne czworokąta są prostopadłe, to jest on kwadratem. | **Nie** – kontrprzykład: romb o kącie $60^\circ$ lub deltoid. |
| Jeśli liczba jest parzysta, to jej kwadrat jest parzysty. | Jeśli kwadrat liczby całkowitej jest parzysty, to sama liczba jest parzysta. | **Tak** (wiemy już, że kwadrat nieparzystej jest nieparzysty!). |
| Jeśli trójkąt jest prostokątny o bokach $a, b, c$ ($c$ najdłuższy), to $a^2 + b^2 = c^2$. | Jeśli boki trójkąta spełniają $a^2 + b^2 = c^2$, to trójkąt jest prostokątny. | **Tak** – to słynne twierdzenie odwrotne do twierdzenia Pitagorasa! |

Ostatnią parę z tabeli zobacz na rysunku: najpierw dowód twierdzenia Pitagorasa z przesuwanych trójkątów, potem twierdzenie odwrotne.

```scene
model: matematyka/pitagoras-ukladanka
title: 'Twierdzenie Pitagorasa: dowód i twierdzenie odwrotne'
caption: 'Cztery jednakowe trójkąty prostokątne w kwadracie o boku $a + b$. Suwak „Przesuń trójkąty” zmienia ich układ, suwaki $a$ i $b$ – sam trójkąt. Na końcu test twierdzenia odwrotnego: trzy dane boki i porównanie kwadratów.'
height: 470
params: { tryb: ukladanka }
controls:
  - { id: przesun, label: Przesuń trójkąty, type: slider, min: 0, max: 100, step: 1, value: 0, unit: '%' }
  - { id: a, label: Bok a, type: slider, min: 1, max: 8, step: 1, value: 3 }
  - { id: b, label: Bok b, type: slider, min: 1, max: 8, step: 1, value: 4 }
steps:
  - title: Założenie i teza
    text: 'Twierdzenie: **jeśli** trójkąt jest prostokątny (założenie), **to** $a^2 + b^2 = c^2$ (teza). Dla boków $3$, $4$, $5$ się zgadza: $9 + 16 = 25$. Ale jeden przykład to jeszcze nie dowód.'
    state: { tryb: kwadraty, a: 3, b: 4, pokaz: 2 }
  - title: 'Dowód: cztery trójkąty w kwadracie'
    text: 'Układamy cztery takie same trójkąty prostokątne w kwadracie o boku $a + b$. Kąty ostre trójkąta dają razem $90^\circ$, więc puste pole w środku ma same kąty proste – to kwadrat o polu $c^2$.'
    state: { tryb: ukladanka, a: 3, b: 4, przesun: 0, pokaz: 1, katy: true }
  - title: Te same klocki, inny układ
    text: 'Przesuwamy trójkąty bez obracania. Duży kwadrat i cztery trójkąty się nie zmieniły, więc puste miejsce ma to samo pole – teraz to dwa kwadraty: $a^2$ i $b^2$. Zatem $c^2 = a^2 + b^2$.'
    state: { tryb: ukladanka, a: 3, b: 4, przesun: 100, pokaz: 2, katy: false }
  - title: Dowód działa dla każdego trójkąta
    text: 'Zmień $a$ i $b$ suwakami i przesuń trójkąty jeszcze raz. W rozumowaniu nie użyliśmy żadnej konkretnej liczby, tylko pól figur – dlatego działa ono dla **każdego** trójkąta prostokątnego.'
    state: { tryb: ukladanka, a: 2, b: 5, przesun: 100, pokaz: 2, katy: false }
  - title: Twierdzenie odwrotne
    text: 'Zamieniamy założenie z tezą: **jeśli** $a^2 + b^2 = c^2$, **to** trójkąt jest prostokątny. To osobne twierdzenie – i też prawdziwe. Boki $6$, $8$, $10$: $36 + 64 = 100$, więc kąt naprzeciwko boku $10$ jest prosty.'
    state: { tryb: odwrotne, a: 6, b: 8, c: 10, pokaz: 2 }
  - title: Gdy równości nie ma
    text: 'Boki $5$, $6$, $8$: $25 + 36 = 61$, a $8^2 = 64$. Równości nie ma, więc trójkąt **nie jest** prostokątny – kąt naprzeciwko najdłuższego boku jest trochę większy niż $90^\circ$.'
    state: { tryb: odwrotne, a: 5, b: 6, c: 8, pokaz: 2 }
parts:
  - id: duzy-kwadrat
    name: Duży kwadrat
    text: 'Kwadrat o boku $a + b$. Jego pole nie zmienia się przy przesuwaniu trójkątów.'
  - id: trojkaty
    name: Cztery trójkąty
    text: 'Jednakowe trójkąty prostokątne o przyprostokątnych $a$, $b$ i przeciwprostokątnej $c$.'
  - id: puste-c
    name: Puste pole c²
    text: 'W pierwszym układzie – kwadrat zbudowany na przeciwprostokątnej.'
  - id: puste-ab
    name: Puste pola a² i b²
    text: 'W drugim układzie – dwa kwadraty zbudowane na przyprostokątnych.'
  - id: rachunek
    name: Rachunek
    text: 'Puste pole w obu układach: pole dużego kwadratu minus pola czterech trójkątów.'
```

### Jednokrokowe rozumowanie nie wprost

Czasami najłatwiej udowodnić, że coś **musi** być prawdą, sprawdzając, do jakiego absurdu doprowadziłoby zaprzeczenie tej tezy. Tę metodę nazywamy **dowodem nie wprost** (rozumowaniem przez doprowadzenie do sprzeczności). Działa dokładnie jak sprawdzanie alibi przez detektywa!

**Przykład 5:** Uzasadnij, że trójkąt nie może mieć dwóch kątów rozwartych.

**Dowód nie wprost:**
1. **Załóżmy nie wprost**, że istnieje trójkąt, który ma dwa kąty rozwarte: $\alpha > 90^\circ$ oraz $\beta > 90^\circ$.
2. Wówczas już suma samych tych dwóch kątów spełnia nierówność $\alpha + \beta > 90^\circ + 90^\circ$, czyli $\alpha + \beta > 180^\circ$.
3. Ponieważ trzeci kąt trójkąta ma miarę dodatnią ($\gamma > 0^\circ$), suma wszystkich trzech kątów przekraczałaby $180^\circ$.
4. **Sprzeczność!** Wiemy, że suma miar kątów w każdym trójkącie wynosi dokładnie $180^\circ$.
5. **Wniosek:** Początkowe przypuszczenie było fałszywe – trójkąt może mieć co najwyżej jeden kąt rozwarty.

```callout
kind: ciekawostka
title: Najsłynniejszy dowód nie wprost starożytności
text: |-
  Już ponad 2300 lat temu greccy matematycy udowodnili metodą nie wprost, że liczby $\sqrt{2}$ nie da się zapisać w postaci ułamka zwykłego $\frac{p}{q}$, a Euklides udowodnił tą samą metodą, że liczb pierwszych jest nieskończenie wiele!
```

## Poćwicz dowodzenie i kontrprzykłady

```order
task: 'Ułóż w poprawnej kolejności etapy dowodu twierdzenia: „Suma pięciu kolejnych liczb całkowitych jest zawsze podzielna przez 5”.'
items:
  - 'Niech $n$ oznacza najmniejszą z pięciu kolejnych liczb całkowitych; pozostałe to $n+1$, $n+2$, $n+3$ oraz $n+4$.'
  - 'Zapisujemy sumę wszystkich pięciu liczb: $n + (n+1) + (n+2) + (n+3) + (n+4)$.'
  - 'Redukujemy wyrazy podobne i otrzymujemy $5n + 10$.'
  - 'Wyłączamy czynnik $5$ przed nawias: $5n + 10 = 5(n + 2)$.'
  - 'Ponieważ $n + 2$ jest liczbą całkowitą, iloczyn $5(n + 2)$ dzieli się przez $5$, co kończy dowód.'
```

```match
title: Dopasuj fałszywe twierdzenie do trafnego kontrprzykładu
pairs:
  - { left: 'Każda liczba pierwsza jest nieparzysta', right: 'Liczba $2$' }
  - { left: 'Każdy czworokąt o równych bokach ma kąty proste', right: 'Romb o kątach $60^\circ$ i $120^\circ$' }
  - { left: 'Kwadrat każdej liczby jest większy od tej liczby', right: 'Liczba $0{,}5$ (lub $1$)' }
  - { left: 'Jeśli liczba dzieli się przez $4$, to dzieli się przez $8$', right: 'Liczba $12$' }
  - { left: 'Suma dwóch liczb pierwszych jest zawsze parzysta', right: '$2 + 3 = 5$' }
```

```reveal
title: Zadanie 1 – Suma dwóch kolejnych liczb nieparzystych
prompt: 'Wykaż, że suma dwóch kolejnych liczb nieparzystych jest zawsze podzielna przez $4$.'
hint: 'Zapisz pierwszą liczbę nieparzystą jako $2n + 1$ (gdzie $n$ jest liczbą całkowitą). Jaka będzie następna liczba nieparzysta?'
idea: 'Plan: obie liczby zapisujemy literą, żeby dowód objął naraz wszystkie przypadki. Niech $n$ będzie dowolną liczbą całkowitą – liczba nieparzysta to $2n + 1$, a następna nieparzysta jest o $2$ większa: $2n + 3$. Dodajemy, upraszczamy i wyłączamy $4$ przed nawias, bo $4 \cdot (\text{liczba całkowita})$ dzieli się przez $4$.'
steps:
  - eq: '(2n + 1) + (2n + 3)'
    op: 'Opuszczamy nawiasy i dodajemy wyrazy podobne'
    why: 'Przed nawiasami stoi plus, więc nawiasy możemy opuścić. Osobno dodajemy wyrazy z $n$ ($2n + 2n = 4n$) i osobno liczby ($1 + 3 = 4$).'
  - eq: '4n + 4'
    op: 'Wyłączamy $4$ przed nawias'
    why: 'To rozdzielność mnożenia czytana od tyłu: $4 \cdot n + 4 \cdot 1 = 4(n + 1)$.'
final: '(2n + 1) + (2n + 3) = 4(n + 1)'
result: 'Ponieważ $n$ jest liczbą całkowitą, liczba $n + 1$ też jest całkowita. Iloczyn $4(n + 1)$ dzieli się więc przez $4$, co należało wykazać.'
```

```reveal
title: Zadanie 2 – Wysokość w trójkącie równoramiennym
prompt: 'W trójkącie równoramiennym $ABC$, w którym $\lvert AC \rvert = \lvert BC \rvert$, poprowadzono wysokość $CD$ na podstawę $AB$. Wykaż, że punkt $D$ dzieli podstawę $AB$ na dwie równe części.'
hint: 'Spójrz na dwa trójkąty prostokątne $ADC$ i $BDC$. Zastosuj w obu twierdzenie Pitagorasa!'
idea: 'Wysokość $CD$ jest prostopadła do $AB$, więc tnie trójkąt na dwa trójkąty prostokątne $ADC$ i $BDC$ z kątem prostym przy $D$. W każdym z nich przeciwprostokątną (naprzeciw kąta prostego) jest ramię, a przyprostokątnymi – wspólna wysokość $CD$ i kawałek podstawy. Plan: z twierdzenia Pitagorasa wyrażamy $\lvert AD \rvert^2$ i $\lvert BD \rvert^2$, a potem porównujemy je dzięki założeniu $\lvert AC \rvert = \lvert BC \rvert$.'
steps:
  - text: 'Trójkąt $ADC$ – kąt prosty przy $D$, przeciwprostokątna $AC$:'
    eq: '\lvert AD \rvert^2 + \lvert CD \rvert^2 = \lvert AC \rvert^2'
    op: 'Odejmujemy $\lvert CD \rvert^2$ od obu stron'
    why: 'Szukamy przyprostokątnej $AD$, więc od kwadratu przeciwprostokątnej odejmujemy kwadrat drugiej przyprostokątnej.'
  - eq: '\lvert AD \rvert^2 = \lvert AC \rvert^2 - \lvert CD \rvert^2'
    op: 'Tak samo w trójkącie $BDC$'
    why: 'Trójkąt $BDC$ też ma kąt prosty przy $D$ i tę samą przyprostokątną $CD$ – różni się tylko ramieniem $BC$ i odcinkiem $BD$.'
  - eq: '\lvert BD \rvert^2 + \lvert CD \rvert^2 = \lvert BC \rvert^2'
    op: 'Odejmujemy $\lvert CD \rvert^2$ od obu stron'
  - eq: '\lvert BD \rvert^2 = \lvert BC \rvert^2 - \lvert CD \rvert^2'
    op: 'Korzystamy z założenia $\lvert AC \rvert = \lvert BC \rvert$'
    why: 'Ramiona są równe, więc prawe strony wzorów na $\lvert AD \rvert^2$ i $\lvert BD \rvert^2$ są identyczne – a skoro prawe strony są równe, to lewe też.'
  - eq: '\lvert AD \rvert^2 = \lvert BD \rvert^2'
    op: 'Wyciągamy pierwiastek z obu stron'
    why: 'Długości są dodatnie, a dwie różne liczby dodatnie mają różne kwadraty – kwadrat o dłuższym boku ma większe pole. Skoro kwadraty są równe, równe są i odcinki.'
final: '\lvert AD \rvert = \lvert BD \rvert'
result: 'Odcinki $AD$ i $BD$ mają równą długość, więc punkt $D$ jest środkiem podstawy $AB$ – co należało wykazać.'
```

```reveal
title: Zadanie 3 – Proste rozumowanie nie wprost
prompt: 'Uzasadnij metodą nie wprost, że jeśli suma dwóch liczb naturalnych jest równa $15$, to co najmniej jedna z tych liczb jest większa od $7$.'
hint: 'Co oznacza zaprzeczenie zdania „co najmniej jedna z liczb jest większa od 7”?'
idea: 'Plan dowodu nie wprost: zakładamy, że teza jest fałszywa – żadna z liczb nie jest większa od $7$ – i pokazujemy, że wtedy ich suma nie mogłaby wynosić $15$. Sprzeczność z treścią zadania oznacza, że założenie było fałszywe.'
steps:
  - text: 'Zaprzeczenie zdania „co najmniej jedna liczba jest większa od $7$” brzmi: „obie liczby są mniejsze lub równe $7$”. Załóżmy to:'
    eq: 'a \le 7 \quad \text{oraz} \quad b \le 7'
    op: 'Dodajemy obie nierówności stronami'
    why: 'Jeśli każda z liczb wynosi co najwyżej $7$, to razem dają co najwyżej $7 + 7$ – jak dwa pudełka, z których każde mieści najwyżej $7$ kulek.'
  - eq: 'a + b \le 7 + 7'
    op: 'Dodajemy: $7 + 7 = 14$'
  - eq: 'a + b \le 14'
    note: 'To przeczy założeniu $a + b = 15$, ponieważ $14 < 15$.'
    op: 'Sprzeczność – odrzucamy założenie nie wprost'
final: 'a > 7 \ \text{lub} \ b > 7'
result: 'Przyjęte założenie doprowadziło do sprzeczności, więc jest fałszywe – co najmniej jedna z dwóch liczb musi być większa od $7$.'
```

## Sprawdź się

```quiz
title: Dowodzenie, kontrprzykłady i logika matematyczna
questions:
  - question: 'Uczeń postawił hipotezę: „Dla każdej liczby naturalnej $n \ge 1$ liczba $n^2 + 1$ jest liczbą pierwszą”. Która z poniższych wartości $n$ jest poprawnym kontrprzykładem obalającym tę hipotezę?'
    options:
      - text: '$n = 3$'
        correct: true
      - text: '$n = 1$'
        feedback: 'Dla $n = 1$ mamy $1^2 + 1 = 2$, a $2$ jest liczbą pierwszą – nie obala to hipotezy.'
      - text: '$n = 2$'
        feedback: 'Dla $n = 2$ mamy $2^2 + 1 = 5$, a $5$ jest liczbą pierwszą.'
      - text: '$n = 4$'
        feedback: 'Dla $n = 4$ mamy $4^2 + 1 = 17$, a $17$ jest liczbą pierwszą.'
    explanation: |
      Dla $n = 3$ podstawiamy do wzoru:

      $$
      3^2 + 1 = 10
      $$

      Liczbę $10$ możemy rozłożyć na czynniki:

      $$
      10 = 2 \cdot 5
      $$

      Liczba $10$ jest złożona, więc $n = 3$ obala hipotezę.
  - question: 'Trzy kolejne liczby parzyste zapisano jako $2n$, $2n + 2$ oraz $2n + 4$ (gdzie $n$ jest liczbą całkowitą). Z uproszczenia ich sumy wynika, że jest ona ZAWSZE podzielna przez:'
    options:
      - text: '$6$'
        correct: true
      - text: '$4$'
        feedback: 'Sprawdź dla $2 + 4 + 6 = 12$ (dzieli się przez $4$), ale dla $4 + 6 + 8 = 18$ już się nie dzieli przez $4$!'
      - text: '$8$'
        feedback: 'Suma $2 + 4 + 6 = 12$ nie dzieli się przez $8$.'
      - text: '$12$'
        feedback: 'Suma $0 + 2 + 4 = 6$ nie dzieli się przez $12$.'
    explanation: |
      Dodajemy trzy kolejne liczby parzyste i redukujemy wyrazy podobne:

      $$
      2n + (2n + 2) + (2n + 4) = 6n + 6
      $$

      Wyłączamy $6$ przed nawias:

      $$
      6n + 6 = 6(n + 1)
      $$

      Ponieważ $n + 1$ jest liczbą całkowitą, suma zawsze dzieli się przez $6$.
  - question: 'Dane jest prawdziwe twierdzenie: „Jeśli liczba całkowita ma cyfrę jedności równą $0$, to dzieli się przez $5$”. Które zdanie jest twierdzeniem ODWROTNYM i czy jest ono prawdziwe?'
    options:
      - text: '„Jeśli liczba całkowita dzieli się przez $5$, to jej cyfra jedności jest równa $0$” – zdanie FAŁSZYWE'
        correct: true
      - text: '„Jeśli liczba całkowita dzieli się przez $5$, to jej cyfra jedności jest równa $0$” – zdanie PRAWDZIWE'
        feedback: 'Pomyśl o liczbie $15$ albo $25$ – dzielą się przez $5$, ale nie kończą się zerem!'
      - text: '„Jeśli liczba całkowita nie kończy się cyfrą $0$, to nie dzieli się przez $5$” – zdanie FAŁSZYWE'
        feedback: 'To zdanie nie powstaje przez zamianę założenia z tezą, lecz przez zaprzeczenie obu części.'
      - text: '„Jeśli liczba całkowita nie dzieli się przez $5$, to nie kończy się cyfrą $0$” – zdanie PRAWDZIWE'
        feedback: 'To jest zdanie prawdziwe, ale nie jest twierdzeniem odwrotnym (ma zamienione i jednocześnie zaprzeczone części).'
    explanation: 'Twierdzenie odwrotne zamienia założenie z tezą. Jest fałszywe, bo np. liczba $15$ dzieli się przez $5$, a jej cyfra jedności to $5$.'
  - question: 'Chcemy udowodnić metodą nie wprost, że w grupie $13$ osób co najmniej dwie urodziły się w tym samym miesiącu. Od jakiego założenia należy zacząć?'
    options:
      - text: 'Załóżmy nie wprost, że każda z $13$ osób urodziła się w innym miesiącu.'
        correct: true
      - text: 'Załóżmy nie wprost, że wszystkie $13$ osób urodziło się w styczniu.'
        feedback: 'To jest tylko jeden szczególny przypadek spełniający tezę, a nie zaprzeczenie tezy.'
      - text: 'Załóżmy nie wprost, że rok ma $13$ miesięcy.'
        feedback: 'Nie zaprzeczamy znanym faktom z kalendarza – zaprzeczamy wyłącznie tezie twierdzenia!'
      - text: 'Załóżmy nie wprost, że dokładnie dwie osoby urodziły się w tym samym miesiącu.'
        feedback: 'To nadal spełnia tezę „co najmniej dwie”.'
    explanation: 'Zaprzeczeniem zdania „co najmniej dwie urodziły się w tym samym miesiącu” jest „wszystkie urodziły się w różnych miesiącach”. Ponieważ rok ma tylko $12$ miesięcy, dla $13$ osób od razu dostajemy sprzeczność!'
  - question: 'Uczeń miał wykazać, że dla każdej liczby całkowitej $n$ liczba $n(n + 1)$ jest parzysta. Napisał: „Dla $n = 1$ mamy $1 \cdot 2 = 2$, dla $n = 2$ mamy $2 \cdot 3 = 6$, dla $n = 3$ mamy $3 \cdot 4 = 12$. Wszystkie wyniki są parzyste, więc teza jest prawdziwa”. Jak ocenić taki zapis?'
    options:
      - text: 'To nie jest poprawny dowód – przykłady nie obejmują wszystkich liczb całkowitych; należy rozważyć przypadki (jedna z dwóch kolejnych liczb całkowitych jest parzysta).'
        correct: true
      - text: 'To poprawny dowód, bo sprawdzono aż trzy kolejne przypadki.'
        feedback: 'Nawet sprawdzenie tysiąca przypadków nie dowodzi twierdzenia o nieskończenie wielu liczbach.'
      - text: 'Wystarczy dopisać jeszcze przypadek dla liczby ujemnej, np. $n = -2$.'
        feedback: 'Cztery przykłady również nie zastąpią ogólnego rozumowania.'
      - text: 'Zdanie jest fałszywe, bo dla $n = 0$ dostajemy $0$, które nie jest parzyste.'
        feedback: 'Liczba $0 = 2 \cdot 0$ jak najbardziej jest parzysta!'
    explanation: 'W poprawnym dowodzie zauważamy, że wśród dwóch kolejnych liczb całkowitych $n$ i $n + 1$ dokładnie jedna jest parzysta, więc ich iloczyn zawsze ma czynnik $2$ i jest parzysty.'
```

## Podsumowanie

- **Przykłady liczbowe** pomagają zrozumieć zadanie, ale nie są dowodem. Do obalenia zdania ogólnego wystarcza natomiast **jeden kontrprzykład**.
- W **dowodzie algebraicznym** używamy zmiennej całkowitej (np. $n$ lub $k$), upraszczamy wyrażenie, wyłączamy szukany dzielnik przed nawias i dopisujemy wniosek końcowy.
- W **dowodzie geometrycznym** każdy krok podpieramy krótkim uzasadnieniem (własność kątów, cecha przystawania trójkątów BBB/BKB/KBK, twierdzenie Pitagorasa).
- **Twierdzenie odwrotne** powstaje przez zamianę założenia z tezą – zawsze osobno sprawdzaj, czy jest prawdziwe.
- W **rozumowaniu nie wprost** przyjmujemy zaprzeczenie tezy i pokazujemy, że prowadzi ono do sprzeczności ze znanym faktem lub założeniem.
