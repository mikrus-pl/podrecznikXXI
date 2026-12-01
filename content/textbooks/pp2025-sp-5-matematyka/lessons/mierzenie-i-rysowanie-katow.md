---
title: "Mierzenie i rysowanie kątów kątomierzem"
requirements: ["kl4-6.VIII.1", "kl4-6.VIII.2", "kl4-6.VIII.3", "kl4-6.VIII.4"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, czym jest stopień i jakie miary mają kąty ostry, prosty, rozwarty, półpełny, wklęsły i pełny,
  - zmierzysz dowolny kąt kątomierzem, wybierając bez pomyłki właściwą skalę,
  - narysujesz kąt o podanej mierze w stopniach oraz obliczysz miarę kąta wklęsłego.
keywords: [kątomierz, stopień, skala wewnętrzna, skala zewnętrzna, kąt ostry, kąt rozwarty, kąt półpełny, kąt wklęsły, kąt pełny]
---

## Lampka na biurku i dwa kawałki nieba

Maja ustawia składaną lampkę na biurku tak, żeby światło padało prosto na zeszyt. Kacper próbuje ustawić swoją lampkę dokładnie tak samo, ale mówi: „Otwórz ją trochę szerzej niż na kąt prosty”. Tylko ile to znaczy „trochę szerzej”?

W klasie czwartej wystarczyło ocenić, czy kąt jest mniejszy, czy większy od kąta prostego. Teraz potrzebujesz dokładnej liczby – tak jak linijka podaje długość w centymetrach, tak **kątomierz** podaje wielkość kąta w **stopniach**.

## Czym jest jeden stopień?

Wyobraź sobie wskazówkę, która robi jeden pełny obrót dookoła tarczy zegara. Cały ten pełny obrót podzielono na **360 równych, cieniutkich części**. Jedna taka część ma miarę **jednego stopnia** i zapisujemy ją jako $1^\circ$.

```callout
kind: ciekawostka
title: Dlaczego akurat 360, a nie 100?
text: 'Podział pełnego koła na 360 stopni wymyślili starożytni Babilończycy ponad cztery tysiące lat temu. Rok ma w przybliżeniu 360 dni, ale jeszcze ważniejsze jest to, że **360 to liczba niezwykle wygodna w dzieleniu**: dzieli się bez reszty przez 2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 30, 45, 60 i 90! Dzięki temu połowa koła, ćwiartka czy jedna szósta koła mają ładne, całkowite miary w stopniach.'
```

Sprawdź, jak te równe podziały układają się w dobrze znane rodzaje kątów:

| rodzaj kąta | część pełnego obrotu | miara w stopniach | przykład z życia |
|---|---|---|---|
| **kąt ostry** | mniej niż ćwiartka obrotu | większa od $0^\circ$ i mniejsza od $90^\circ$ | lekko uchylone nożyczki, godzina 2:00 ($60^\circ$) |
| **kąt prosty** | dokładnie ćwiartka obrotu | dokładnie $90^\circ$ | róg zeszytu, godzina 3:00 |
| **kąt rozwarty** | między ćwiartką a połową obrotu | większa od $90^\circ$ i mniejsza od $180^\circ$ | otwarty ekran laptopa, godzina 4:00 ($120^\circ$) |
| **kąt półpełny** | dokładnie połowa obrotu | dokładnie $180^\circ$ | rozłożona na płasko książka, godzina 6:00 |
| **kąt wklęsły** | między połową a całym obrotem | większa od $180^\circ$ i mniejsza od $360^\circ$ | większy kąt na zewnątrz rogu stołu ($270^\circ$) |
| **kąt pełny** | cały obrót ramienia dookoła | dokładnie $360^\circ$ | pełny obrót wskazówki minutowej w godzinę |

```callout
kind: definicja
title: Stopień i miara kąta
text: '**Jeden stopień** ($1^\circ$) to $\frac{1}{360}$ kąta pełnego. Kąt półpełny ma $180^\circ$, a kąt prosty – dokładnie $90^\circ$. Wielkość kąta wyrażoną w stopniach nazywamy **miarą kąta**.'
```

Zauważ sprytną własność tarczy zegara: pełny obrót ma $360^\circ$, a na tarczy jest 12 równych godzinnych odstępów. Każdy pojedynczy odstęp między sąsiednimi liczbami na zegarze ma więc dokładnie:

$$
360^\circ : 12 = 30^\circ
$$

Dzięki temu od razu wiesz, że o godzinie 1:00 mniejszy kąt między wskazówkami ma $30^\circ$, o 2:00 ma $60^\circ$, o 3:00 ma $90^\circ$, o 4:00 ma $120^\circ$, a o 5:00 ma $150^\circ$!

## Jak przyłożyć kątomierz i nie wpaść w pułapkę dwóch skal?

Weź do ręki zwykły półokrągły kątomierz. Zobaczysz na nim dwa ważne miejsca: **środek kątomierza** (mały krzyżyk, kropka albo wycięcie na dole) oraz **linię zerową**, która przechodzi przez ten środek.

Na łuku kątomierza biegną **dwie skale**: zewnętrzna i wewnętrzna. Na jednej liczby rosną od zera z prawej strony do $180$ po lewej, a na drugiej odwrotnie – od zera z lewej strony do $180$ po prawej. I tu czyha najczęstszy błąd piątoklasistów: przy tej samej kresce stoją jednocześnie $60^\circ$ i $120^\circ$! Którą liczbę odczytać?

Zobacz to najpierw na modelu kątomierza.

```scene
model: matematyka/katomierz
title: Kątomierz z dwiema skalami
caption: Złap kropkę na końcu ramienia i obracaj. Podświetlona skala to ta, która przy nieruchomym ramieniu ma 0.
height: 440
params: { tryb: pomiar }
controls:
  - { id: kat, label: Miara kąta, type: slider, min: 0, max: 180, step: 1, value: 60, unit: "°" }
  - id: strona
    label: Nieruchome ramię
    type: choice
    value: prawo
    options:
      - { value: prawo, label: w prawo }
      - { value: lewo, label: w lewo }
  - { id: katomierz, label: Kątomierz, type: toggle, value: true }
steps:
  - title: Najpierw na oko
    text: 'Zanim przyłożysz kątomierz, porównaj kąt z kątem prostym (linia przerywana). Ten jest wyraźnie **mniejszy** – to kąt **ostry**, więc wynik musi wyjść poniżej $90^\circ$.'
    state: { kat: 60, strona: prawo, katomierz: false, skala: obie }
  - title: Przyłóż kątomierz
    text: Środek kątomierza leży dokładnie na **wierzchołku** kąta, a linia zerowa pokrywa się z nieruchomym ramieniem.
    state: { kat: 60, strona: prawo, katomierz: true, skala: obie }
  - title: Dwie liczby przy jednej kresce
    text: 'Drugie ramię przecina podziałkę tam, gdzie stoją **dwie** liczby – $60$ i $120$. Którą wybrać?'
    state: { kat: 60, strona: prawo, katomierz: true, skala: obie }
  - title: Szukaj zera
    text: 'Popatrz na nieruchome ramię. Jedna skala ma przy nim **0**, druga $180$. Czytaj z tej, która zaczyna od zera – jest podświetlona. Wynik to $60^\circ$ i zgadza się z oceną na oko.'
    state: { kat: 60, strona: prawo, katomierz: true, skala: wlasciwa }
  - title: Ten sam kąt w drugą stronę
    text: 'Teraz nieruchome ramię leży po lewej. Zero ma przy nim **druga** skala – i to ona się podświetliła. Miara kąta dalej wynosi $60^\circ$.'
    state: { kat: 60, strona: lewo, katomierz: true, skala: wlasciwa }
  - title: Kąt rozwarty
    text: 'Otwieramy kąt szerzej niż kąt prosty. Idziemy po podświetlonej skali – mijamy $90^\circ$, potem $130^\circ$ i stajemy na $135^\circ$. Druga skala pokazuje przy tej kresce $45^\circ$ – to pułapka, w którą łatwo wpaść.'
    state: { kat: 135, strona: prawo, katomierz: true, skala: wlasciwa }
  - title: Twoja kolej
    text: 'Ustaw kąt $38^\circ$, a potem $142^\circ$. Za każdym razem powiedz najpierw, czy kąt jest ostry, czy rozwarty. Na koniec przełóż nieruchome ramię na drugą stronę.'
    state: { kat: 90, strona: prawo, katomierz: true, skala: wlasciwa }
parts:
  - id: wierzcholek
    name: Wierzchołek kąta
    text: Tu przykładamy środek kątomierza.
  - id: ramie-nieruchome
    name: Ramię przy linii zerowej
    text: Na tym ramieniu leży linia zerowa kątomierza. Skala, która ma przy nim **0**, jest właściwa.
  - id: ramie-ruchome
    name: Drugie ramię
    text: Pokazuje kreskę, przy której odczytujemy miarę. Możesz je obracać.
  - id: skala-wlasciwa
    name: Właściwa skala
    text: Zaczyna się od zera przy nieruchomym ramieniu – z niej czytamy wynik.
  - id: skala-druga
    name: Druga skala
    text: Biegnie w przeciwną stronę. Przy tej samej kresce pokazuje dopełnienie do 180°.
  - id: odczyt
    name: Wynik
    text: Miara kąta i jego rodzaj. Sprawdź, czy rodzaj zgadza się z tym, co widać na oko.
```

```steps
title: Cztery kroki bezbłędnego pomiaru kątomierzem
steps:
  - icon: '👀'
    title: 1. Najpierw oceń kąt na oko!
    text: 'Zanim jeszcze dotkniesz kartki kątomierzem, sprawdź w myślach: czy ten kąt jest **ostry** (mniejszy niż $90^\circ$), czy **rozwarty** (większy niż $90^\circ$)? Ten jeden rzut oka uratuje Cię przed każdą pomyłką.'
  - icon: '🎯'
    title: 2. Ustaw środek kątomierza na wierzchołku
    text: 'Przyłóż punkt środkowy (krzyżyk) kątomierza dokładnie do **wierzchołka kąta**. Linia zerowa kątomierza musi idealnie pokryć się z jednym ramieniem kąta.'
  - icon: '0️⃣'
    title: 3. Wybierz skalę, która zaczyna się od zera
    text: 'Spójrz na przyłożone ramię: przy jego końcu stoją dwie liczby – $0$ i $180$. Zawsze czytaj z tej skali, na której to ramię wskazuje **$0$** (bo od zera zaczynasz liczyć otwarcie kąta!).'
  - icon: '✅'
    title: 4. Odczytaj wynik i zrób kontrolę rozsądku
    text: 'Przesuń wzrok po wybranej skali do drugiego ramienia i odczytaj liczbę. Jeśli w kroku 1 wyszedł kąt ostry, a na skali widać $60^\circ$ i $120^\circ$, prawidłowy wynik to bez wątpienia **$60^\circ$**!'
done: Teraz już nie pomylę skal!
```

```callout
kind: uwaga
title: Najczęstsza pułapka – 60° zamiast 120°
text: 'Jeśli kąt jest wyraźnie spiczasty (ostry), jego miara **nie może** wynosić $120^\circ$. Jeśli jest szeroko rozwarty, **nie może** mieć $60^\circ$. A gdyby ramiona kąta w zeszycie były za krótkie i nie sięgały podziałki kątomierza – po prostu delikatnie przedłuż je ołówkiem przy linijce. Pamiętasz: przedłużenie ramion nie zmienia miary kąta!'
```

## Jak zmierzyć kąt wklęsły?

Zwykły kątomierz jest półkolem i ma podziałkę tylko do $180^\circ$. Jak więc zmierzyć kąt wklęsły – na przykład duży kąt oznaczony łukiem na zewnątrz narożnika?

Są na to dwa bardzo proste sposoby. Najwygodniejszy korzysta z tego, że oba kąty dookoła jednego wierzchołka składają się na **kąt pełny $360^\circ$**:

```scene
model: matematyka/katomierz
title: Kąt wklęsły – reszta pełnego obrotu
caption: Fioletowy łuk to kąt wklęsły. Zmieniaj mniejszy kąt i sprawdzaj rachunek.
height: 440
params: { tryb: pomiar, wklesly: true }
controls:
  - { id: kat, label: Mniejszy kąt, type: slider, min: 1, max: 179, step: 1, value: 115, unit: "°" }
steps:
  - title: Mierzymy mniejszy kąt
    text: 'Kątomierz sięga tylko do $180^\circ$, więc mierzymy kąt „w środku”. Ma $115^\circ$.'
    state: { kat: 115, wklesly: false }
  - title: Reszta pełnego obrotu
    text: 'Oba kąty wokół wierzchołka dają razem $360^\circ$. Fioletowy łuk to kąt wklęsły – ma $360^\circ - 115^\circ = 245^\circ$.'
    state: { kat: 115, wklesly: true }
  - title: Pizza bez jednego kawałka
    text: 'Wycięty kawałek ma $50^\circ$. Reszta pizzy to kąt wklęsły $310^\circ$.'
    state: { kat: 50, wklesly: true }
parts:
  - id: ramie-ruchome
    name: Ramię kąta
    text: Obracaj nim, żeby zmienić mniejszy kąt.
  - id: odczyt
    name: Mniejszy kąt
    text: Ten kąt mierzymy kątomierzem. Kąt wklęsły dostajemy z odejmowania od 360°.
```

1. Zmierz kątomierzem **mniejszy** kąt (ten „w środku”), na przykład otrzymasz $115^\circ$.
2. Odejmij wynik od $360^\circ$:
   $$360^\circ - 115^\circ = 245^\circ$$
3. Gotowe! Szukany kąt wklęsły ma miarę $245^\circ$.

## Jak narysować kąt o zadanej mierze?

Wyobraź sobie, że masz narysować w zeszycie kąt $\angle ABC$ o mierze $135^\circ$. Zrób to dokładnie tak samo spokojnie, krok po kroku.

```steps
title: Rysujemy kąt rozwarty 135°
steps:
  - icon: '✏️'
    text: 'Narysuj przy linijce jedno ramię kąta – półprostą $BA$ i wyraźnie zaznacz jej początek $B$ (to będzie wierzchołek kąta).'
  - icon: '📐'
    text: 'Przyłóż środek kątomierza do punktu $B$, a linię zerową wyrównaj z półprostą $BA$. Sprawdź, z której strony leży zero przy tym ramieniu.'
  - icon: '📍'
    text: 'Idź wzrokiem po tej skali, która zaczyna się od **$0^\circ$** przy ramieniu $BA$: mijasz $90^\circ$, potem $130^\circ$ i zatrzymujesz się dokładnie w połowie między $130^\circ$ a $140^\circ$ – na kresce $135^\circ$. Postaw tam wyraźną kropkę i oznacz ją literą $C$.'
  - icon: '📏'
    text: 'Zdejmij kątomierz, połącz linijką punkt $B$ z punktem $C$ i narysuj łuk między ramionami z podpisem $135^\circ$. Sprawdź na oko: czy narysowany kąt jest rozwarty? Tak – wszystko się zgadza!'
done: Kąt narysowany idealnie!
```

## Porządkujemy kąty

```match
title: Połącz miarę kąta z jego nazwą
pairs:
  - { left: '38°', right: 'kąt ostry' }
  - { left: '90°', right: 'kąt prosty' }
  - { left: '142°', right: 'kąt rozwarty' }
  - { left: '180°', right: 'kąt półpełny' }
  - { left: '250°', right: 'kąt wklęsły' }
  - { left: '360°', right: 'kąt pełny' }
```

```order
title: Od najmniejszego do największego otwarcia
task: 'Ułóż poniższe kąty od najmniejszej do największej miary.'
items: ['kąt o mierze 25°', 'kąt prosty', 'kąt między wskazówkami o 4:00 (120°)', 'kąt półpełny', 'kąt wklęsły 210°', 'kąt pełny']
```

## Zadania do samodzielnego sprawdzenia

Zanim odsłonisz odpowiedź, spróbuj policzyć wszystko samodzielnie na kartce!

```reveal
title: Zadanie 1 – spór o odczyt z kątomierza
prompt: 'Kacper zmierzył kątomierzem wyraźnie rozwarty kąt na rysunku. Drugie ramię kąta przeszło przez kreskę podpisaną $45$ na jednej skali i $135$ na drugiej. Kacper zapisał w zeszycie $45^\circ$. Jaki błąd popełnił i ile naprawdę wynosi miara tego kąta?'
hint: 'Porównaj oba odczyty z kątem prostym ($90^\circ$). Który z nich pasuje do kąta rozwartego?'
answer: 'Kacper odczytał wynik ze **złej skali** – tej, na której przy przyłożonym ramieniu było $180^\circ$ zamiast $0^\circ$. Skoro kąt jest rozwarty (większy niż $90^\circ$ i mniejszy niż $180^\circ$), jego prawdziwa miara wynosi **$135^\circ$**.'
```

```reveal
title: Zadanie 2 – kąt wklęsły z wycinka koła
prompt: 'Z okrągłej pizzy wycięto jeden kawałek o kącie $50^\circ$. Jaką miarę ma kąt wklęsły utworzony przez pozostałą część pizzy?'
hint: 'Cała pizza to pełny obrót wokół środka, czyli $360^\circ$.'
answer: 'Cała pizza ma $360^\circ$, a wycięty kawałek zajmuje $50^\circ$. Pozostała część tworzy kąt wklęsły o mierze: $360^\circ - 50^\circ = 310^\circ$.'
```

```reveal
title: Zadanie 3 – zegarowe rachunki
prompt: 'Oblicz miarę mniejszego kąta między wskazówkami zegara o godzinie 5:00 oraz o godzinie 8:00. Podaj rodzaj każdego z tych kątów.'
hint: 'Każdy pojedynczy odstęp między sąsiednimi godzinami na tarczy ma $360^\circ : 12 = 30^\circ$. Policz najkrótszą liczbę odstępów między wskazówkami!'
answer: 'O **5:00** wskazówki dzieli 5 odstępów: $5 \cdot 30^\circ = 150^\circ$ (to **kąt rozwarty**). O **8:00** krótsza droga od 8 do 12 ma 4 odstępy (8–9–10–11–12): $4 \cdot 30^\circ = 120^\circ$ (to również **kąt rozwarty**).'
```

## Sprawdź się

```quiz
title: Mierzenie i rysowanie kątów
questions:
  - question: 'Jaką miarę ma kąt stanowiący dokładnie $\frac{1}{4}$ kąta pełnego?'
    options:
      - text: '$90^\circ$'
        correct: true
      - text: '$45^\circ$'
        feedback: '$45^\circ$ to połowa kąta prostego, czyli $\frac{1}{8}$ kąta pełnego.'
      - text: '$180^\circ$'
        feedback: '$180^\circ$ to połowa kąta pełnego, czyli kąt półpełny.'
      - text: '$100^\circ$'
    explanation: 'Kąt pełny ma $360^\circ$, więc jego ćwiartka wynosi $360^\circ : 4 = 90^\circ$ (kąt prosty).'
  - question: 'Przy pomiarze kąta ostrego kątomierzem drugie ramię wskazuje kreskę między $50$ i $60$ na jednej skali oraz między $120$ i $130$ na drugiej skali (dokładnie w połowie). Jaka jest miara tego kąta?'
    options:
      - text: '$55^\circ$'
        correct: true
      - text: '$125^\circ$'
        feedback: 'Kąt ma być ostry, czyli mniejszy od $90^\circ$! Odczyt $125^\circ$ pochodzi z przeciwnej skali.'
      - text: '$65^\circ$'
        feedback: 'Połowa między $50$ a $60$ to $55$, nie $65$.'
      - text: '$135^\circ$'
    explanation: 'Kąt ostry musi mieć mniej niż $90^\circ$, więc wybieramy skalę dającą $55^\circ$.'
  - question: 'Która z poniższych miar opisuje kąt wklęsły?'
    options:
      - text: '$225^\circ$'
        correct: true
      - text: '$179^\circ$'
        feedback: '$179^\circ$ jest mniejsze od $180^\circ$, więc to jeszcze kąt rozwarty.'
      - text: '$180^\circ$'
        feedback: '$180^\circ$ to dokładnie kąt półpełny.'
      - text: '$360^\circ$'
        feedback: '$360^\circ$ to kąt pełny.'
    explanation: 'Kąt wklęsły ma miarę większą od $180^\circ$ i mniejszą od $360^\circ$.'
  - question: 'Jaką miarę ma mniejszy kąt między wskazówkami zegara o godzinie 10:00?'
    options:
      - text: '$60^\circ$'
        correct: true
      - text: '$300^\circ$'
        feedback: '$300^\circ$ to ten większy (wklęsły) kąt z drugiej strony wskazówek.'
      - text: '$30^\circ$'
        feedback: 'Między 10 a 12 są dwa godzinne odstępy, nie jeden.'
      - text: '$120^\circ$'
    explanation: 'Od godziny 10 do 12 są 2 odstępy po $30^\circ$, czyli $2 \cdot 30^\circ = 60^\circ$.'
  - question: 'Zaznacz wszystkie poprawne zasady korzystania z kątomierza.'
    multiple: true
    options:
      - text: 'Środek kątomierza przykładamy dokładnie do wierzchołka kąta.'
        correct: true
      - text: 'Odczytujemy wynik ze skali, która zaczyna się od $0^\circ$ przy przyłożonym ramieniu.'
        correct: true
      - text: 'Przed odczytem warto ocenić na oko, czy kąt jest ostry, czy rozwarty.'
        correct: true
      - text: 'Zawsze należy korzystać wyłącznie ze skali zewnętrznej.'
        feedback: 'Wybór skali zależy od tego, w którą stronę skierowane jest przyłożone ramię!'
```

## Podsumowanie

- **Pełny obrót** ma $360^\circ$, **kąt półpełny** ma $180^\circ$, a **kąt prosty** ma $90^\circ$.
- **Kąt ostry** ma między $0^\circ$ a $90^\circ$, **rozwarty** między $90^\circ$ a $180^\circ$, a **wklęsły** między $180^\circ$ a $360^\circ$.
- Mierząc kątomierzem, ustaw środek na wierzchołku, wyrównaj linię zerową z jednym ramieniem i czytaj ze skali, która przy tym ramieniu ma **$0^\circ$** – a na koniec zawsze sprawdź na oko, czy wynik zgadza się z tym, czy kąt jest ostry, czy rozwarty!
- Kąt **wklęsły** obliczysz, mierząc mniejszy kąt obok niego i odejmując jego miarę od $360^\circ$.
