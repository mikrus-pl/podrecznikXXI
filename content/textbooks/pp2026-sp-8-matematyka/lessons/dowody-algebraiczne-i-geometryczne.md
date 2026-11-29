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

$$40^2 + 40 + 41 = 1600 + 40 + 41 = 1681 = 41 \cdot 41$$

Liczba $1681$ dzieli się przez $41$, więc **nie jest liczbą pierwszą**! Jedna jedyna liczba $n = 40$ natychmiast obaliła przypuszczenie, które działało aż 40 razy pod rząd.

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

**Dowód:**
Niech $2k + 1$ będzie dowolną liczbą nieparzystą, gdzie $k$ jest liczbą całkowitą. Podnosimy tę liczbę do kwadratu, mnożąc dwa dwumiany:

$$(2k + 1)^2 = (2k + 1)(2k + 1) = 4k^2 + 2k + 2k + 1 = 4k^2 + 4k + 1$$

Aby pokazać, że otrzymana liczba jest nieparzysta, zapisujemy ją w postaci $2 \cdot (\text{liczba całkowita}) + 1$:

$$4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$$

Ponieważ $k$ jest liczbą całkowitą, wyrażenie $2k^2 + 2k$ również jest liczbą całkowitą. Oznacza to, że kwadrat liczby nieparzystej daje resztę $1$ przy dzieleniu przez $2$, czyli jest liczbą nieparzystą.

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

### Przykład 3: Kąt zewnętrzny trójkąta

**Zadanie:** W trójkącie $ABC$ przedłużono bok $AB$ poza wierzchołek $B$ do punktu $D$. Wykaż, że miara kąta zewnętrznego $\angle CBD$ jest równa sumie miar dwóch kątów wewnętrznych trójkąta nieprzyległych do niego.

**Dowód:**
Oznaczmy kąty wewnętrzne trójkąta $ABC$ jako $\alpha = \angle BAC$, $\beta = \angle ABC$ oraz $\gamma = \angle BCA$.
1. Kąty $\beta$ oraz $\angle CBD$ są kątami przyległymi, więc ich suma wynosi $180^\circ$:
   $$\angle CBD = 180^\circ - \beta$$
2. Suma miar kątów wewnętrznych w trójkącie $ABC$ jest równa $180^\circ$:
   $$\alpha + \beta + \gamma = 180^\circ \implies \alpha + \gamma = 180^\circ - \beta$$
3. Porównując obie równości, dostajemy bezpośrednio:
   $$\angle CBD = \alpha + \gamma$$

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

### Jednokrokowe rozumowanie nie wprost

Czasami najłatwiej udowodnić, że coś **musi** być prawdą, sprawdzając, do jakiego absurdu doprowadziłoby zaprzeczenie tej tezy. Tę metodę nazywamy **dowodem nie wprost** (rozumowaniem przez doprowadzenie do sprzeczności). Działa dokładnie jak sprawdzanie alibi przez detektywa!

**Przykład 5:** Uzasadnij, że trójkąt nie może mieć dwóch kątów rozwartych.

**Dowód nie wprost:**
1. **Załóżmy nie wprost**, że istnieje trójkąt, który ma dwa kąty rozwarte: $\alpha > 90^\circ$ oraz $\beta > 90^\circ$.
2. Wówczas już suma samych tych dwóch kątów spełnia nierówność $\alpha + \beta > 90^\circ + 90^\circ = 180^\circ$.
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
answer: |-
  Niech $n$ oznacza dowolną liczbę całkowitą. Dwie kolejne liczby nieparzyste mają postać $2n + 1$ oraz $2n + 3$.

  Obliczamy ich sumę:
  $$(2n + 1) + (2n + 3) = 4n + 4 = 4(n + 1)$$

  Ponieważ $n$ jest liczbą całkowitą, liczba $n + 1$ też jest całkowita. Zatem otrzymana suma jest iloczynem liczby $4$ i liczby całkowitej, czyli dzieli się przez $4$. Co należało wykazać.
```

```reveal
title: Zadanie 2 – Wysokość w trójkącie równoramiennym
prompt: 'W trójkącie równoramiennym $ABC$, w którym $\lvert AC \rvert = \lvert BC \rvert$, poprowadzono wysokość $CD$ na podstawę $AB$. Wykaż, że punkt $D$ dzieli podstawę $AB$ na dwie równe części.'
hint: 'Spójrz na dwa trójkąty prostokątne $ADC$ i $BDC$. Zastosuj w obu twierdzenie Pitagorasa!'
answer: |-
  Wysokość $CD$ jest prostopadła do podstawy $AB$, więc trójkąty $ADC$ oraz $BDC$ są prostokątne (kąt prosty przy wierzchołku $D$).

  Z twierdzenia Pitagorasa dla obu trójkątów mamy:
  $$\lvert AD \rvert^2 + \lvert CD \rvert^2 = \lvert AC \rvert^2 \implies \lvert AD \rvert^2 = \lvert AC \rvert^2 - \lvert CD \rvert^2$$
  $$\lvert BD \rvert^2 + \lvert CD \rvert^2 = \lvert BC \rvert^2 \implies \lvert BD \rvert^2 = \lvert BC \rvert^2 - \lvert CD \rvert^2$$

  Z założenia trójkąt jest równoramienny, więc $\lvert AC \rvert = \lvert BC \rvert$. Oznacza to, że prawe strony obu równości są identyczne, czyli $\lvert AD \rvert^2 = \lvert BD \rvert^2$. Ponieważ długości odcinków są dodatnie, stąd $\lvert AD \rvert = \lvert BD \rvert$. Punkt $D$ jest więc środkiem podstawy $AB$.
```

```reveal
title: Zadanie 3 – Proste rozumowanie nie wprost
prompt: 'Uzasadnij metodą nie wprost, że jeśli suma dwóch liczb naturalnych jest równa $15$, to co najmniej jedna z tych liczb jest większa od $7$.'
hint: 'Co oznacza zaprzeczenie zdania „co najmniej jedna z liczb jest większa od 7”?'
answer: |-
  **Załóżmy nie wprost**, że żadna z tych dwóch liczb nie jest większa od $7$ – czyli obie liczby są mniejsze lub równe $7$ ($a \le 7$ oraz $b \le 7$).

  Wówczas ich suma spełnia nierówność:
  $$a + b \le 7 + 7 = 14$$

  Otrzymujemy **sprzeczność** z założeniem, że suma obu liczb wynosi $15$ ($14 < 15$). Zatem przyjęte założenie było fałszywe – co najmniej jedna z tych dwóch liczb musi być większa od $7$.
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
    explanation: 'Dla $n = 3$ otrzymujemy $3^2 + 1 = 10 = 2 \cdot 5$. Liczba $10$ jest złożona, więc $n = 3$ obala hipotezę.'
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
    explanation: 'Suma wynosi $2n + (2n + 2) + (2n + 4) = 6n + 6 = 6(n + 1)$, więc zawsze dzieli się przez $6$.'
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
