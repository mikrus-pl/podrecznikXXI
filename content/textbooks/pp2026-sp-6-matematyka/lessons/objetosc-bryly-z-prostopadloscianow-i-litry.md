---
title: 'Objętość brył złożonych i przeliczanie litrów'
requirements: ["kl4-6.4.22", "kl4-6.2.5", "kl4-6.2.6"]
minutes: 45
status: szkic
goals:
  - 'obliczysz objętość prostopadłościanu i sześcianu, rozumiejąc ją jako liczbę sześcianików jednostkowych,'
  - 'wyznaczysz objętość bryły złożonej (litera L, schodki, kostka z wyciętym tunelem) przez podział lub odejmowanie,'
  - 'wyjaśnisz, dlaczego $1\ \text{dm}^3 = 1000\ \text{cm}^3$, i bezbłędnie przeliczysz $\text{cm}^3, \text{dm}^3, \text{m}^3, \text{ml}, \text{l}$,'
  - 'rozwiążesz praktyczne zadania z napełnianiem akwarium, zbiorników i basenów wodą.'
keywords: [objętość, prostopadłościan, bryła złożona, litr, mililitr, decymetr sześcienny, metr sześcienny]
---

## Ile klocków mieści pudełko i ile wody zmieści akwarium?

```scene
model: matematyka/kostki-objetosci
title: Kosteczki w pudełku 5 cm × 4 cm × 3 cm
caption: Zmieniaj wymiary pudełka i układaj warstwy suwakiem. Żółta kosteczka ma objętość 1 cm³.
height: 450
params: { tryb: warstwy }
controls:
  - { id: a, label: Długość, type: slider, min: 1, max: 10, step: 1, value: 5, unit: cm }
  - { id: b, label: Szerokość, type: slider, min: 1, max: 8, step: 1, value: 4, unit: cm }
  - { id: c, label: Wysokość, type: slider, min: 1, max: 8, step: 1, value: 3, unit: cm }
  - { id: warstwy, label: Warstwy, type: slider, min: 0, max: 8, step: 1, value: 0 }
steps:
  - title: Puste pudełko
    text: 'Pudełko ma długość $5\ \text{cm}$, szerokość $4\ \text{cm}$ i wysokość $3\ \text{cm}$. Wypełnimy je kosteczkami o krawędzi $1\ \text{cm}$.'
    state: { a: 5, b: 4, c: 3, warstwy: 0, czesc: '' }
  - title: Jeden rządek
    text: 'Wzdłuż długości $5\ \text{cm}$ mieści się rządek $5$ kosteczek.'
    state: { a: 5, b: 4, c: 3, warstwy: 0, czesc: rzad }
  - title: Jedna warstwa
    text: 'Szerokość $4\ \text{cm}$ – na dnie mieszczą się $4$ takie rządki (albo, patrząc z boku, $5$ rzędów po $4$): $5 \cdot 4 = 20$ kosteczek w warstwie.'
    state: { a: 5, b: 4, c: 3, warstwy: 1, czesc: '' }
  - title: Trzy warstwy
    text: 'Wysokość $3\ \text{cm}$ – kładziemy $3$ warstwy jedna na drugiej: $20 \cdot 3 = 60$ kosteczek, czyli $V = 5 \cdot 4 \cdot 3 = 60\ \text{cm}^3$.'
    state: { a: 5, b: 4, c: 3, warstwy: 3, czesc: '' }
  - title: Twoja kolej
    text: Zmień wymiary pudełka. Zanim ułożysz warstwy, policz w myślach, ile kosteczek zmieści się w jednej warstwie i w całym pudełku.
    state: { a: 5, b: 4, c: 3, warstwy: 0, czesc: '' }
parts:
  - id: kostki
    name: Kosteczki 1 cm³
    text: Sześcianiki o krawędzi $1\ \text{cm}$. Objętość pudełka to liczba kosteczek, które się w nim mieszczą.
  - id: warstwa
    name: Warstwa
    text: 'Jedna warstwa na dnie: długość razy szerokość, czyli pole podstawy.'
  - id: pudelko
    name: Pudełko
    text: 'Liczba warstw to wysokość. Objętość = kosteczki w warstwie razy liczba warstw = $a \cdot b \cdot c$.'
```

Wyobraź sobie pudełko o długości $5\ \text{cm}$, szerokości $4\ \text{cm}$ i wysokości $3\ \text{cm}$ oraz mnóstwo drewnianych kosteczek o krawędzi $1\ \text{cm}$. Na samym dnie ułożysz jedną równą warstwę: $5$ rzędów po $4$ kosteczki, czyli $20$ kosteczek. Ponieważ pudełko ma wysokość $3\ \text{cm}$, położysz dokładnie $3$ takie warstwy jedna na drugiej:
$$
5 \cdot 4 \cdot 3 = 60\ \text{kosteczek po } 1\ \text{cm}^3
$$

Właśnie tym jest **objętość bryły** – mówi, ile miejsca bryła zajmuje w przestrzeni (albo ile płynu zmieści się w jej wnętrzu).

```callout
kind: definicja
title: Objętość prostopadłościanu i sześcianu
text: |-
  - Objętość **prostopadłościanu** o krawędziach $a$, $b$, $c$ (wyrażonych w tej samej jednostce):

    $$
    V = a \cdot b \cdot c
    $$

    (można o tym myśleć jako: **pole podstawy razy wysokość**, czyli liczba klocków w jednej warstwie razy liczba warstw).
  - Objętość **sześcianu** o krawędzi $a$:

    $$
    V = a \cdot a \cdot a = a^3
    $$
```

## Bryły złożone – litera L, schodki i kostka z wyciętym tunelem

W prawdziwym świecie budowle, meble i klocki rzadko są jednym prostym prostopadłościanem – często są sklejone w kształt litery L, schodków albo mają wycięty otwór. Dokładnie tak samo jak przy polach figur płaskich masz dwie niezawodne strategie:

1. **Podział na prostopadłościany** – kroisz bryłę w myślach na osobne prostopadłościany, liczysz objętość każdego i **dodajesz**.
2. **Dopełnianie i odejmowanie** – najpierw liczysz objętość pełnego, dużego prostopadłościanu, a potem **odejmujesz** objętość wyciętej pustej części!

Obie strategie zobaczysz na bryle z przykładu 1, ułożonej z kostek $1\ \text{cm}^3$.

```scene
model: matematyka/kostki-objetosci
title: Bryła w kształcie litery L – dwa sposoby
caption: Wybierz sposób i rozsuń części bryły. Każda kostka to 1 cm³.
height: 450
params: { tryb: schodki, stopien: 4 }
controls:
  - id: metoda
    label: Sposób
    type: choice
    value: podzial
    options:
      - { value: podzial, label: tnij i dodaj }
      - { value: dopelnienie, label: uzupełnij i odejmij }
  - { id: rozsun, label: Rozsuń części, type: slider, min: 0, max: 100, step: 5, value: 0, unit: "%" }
steps:
  - title: Litera L z kostek
    text: 'Bryła ma szerokość $10\ \text{cm}$, głębokość $4\ \text{cm}$ i wysokość $6\ \text{cm}$. Z prawej górnej części wycięto prostopadłościan – została dolna płyta i lewa „wieża” o szerokości $4\ \text{cm}$.'
    state: { metoda: podzial, rozsun: 0 }
  - title: 'Sposób A: tnij i dodaj'
    text: 'Rozcinamy bryłę poziomo. Dolna płyta ma $10 \cdot 4 \cdot 3 = 120\ \text{cm}^3$, górny klocek $4 \cdot 4 \cdot 3 = 48\ \text{cm}^3$.'
    state: { metoda: podzial, rozsun: 100 }
  - title: Razem
    text: 'Części wracają na miejsce: $120 + 48 = 168\ \text{cm}^3$.'
    state: { metoda: podzial, rozsun: 0 }
  - title: 'Sposób B: uzupełnij'
    text: 'Dokładamy różowe kostki tak, żeby powstał pełny blok $10 \cdot 4 \cdot 6 = 240\ \text{cm}^3$.'
    state: { metoda: dopelnienie, rozsun: 0 }
  - title: Odejmij wycięcie
    text: 'Wycięty fragment ma $6 \cdot 4 \cdot 3 = 72\ \text{cm}^3$. Odejmujemy go: $240 - 72 = 168\ \text{cm}^3$ – ten sam wynik co sposobem A.'
    state: { metoda: dopelnienie, rozsun: 100 }
parts:
  - id: plyta
    name: Dolna płyta
    text: 'Prostopadłościan $10\ \text{cm} \times 4\ \text{cm} \times 3\ \text{cm}$, czyli $120$ kostek.'
  - id: stopien
    name: Górny klocek
    text: 'Prostopadłościan $4\ \text{cm} \times 4\ \text{cm} \times 3\ \text{cm}$, czyli $48$ kostek.'
  - id: wneka
    name: Wycięty fragment
    text: 'Miejsce, którego brakuje do pełnego bloku: $6\ \text{cm} \times 4\ \text{cm} \times 3\ \text{cm}$, czyli $72$ kostki. Widać je w sposobie „uzupełnij i odejmij”.'
```

```derivation
title: 'Przykład 1 – Bryła w kształcie litery L (dwoma sposobami)'
intro: 'Bryła ma szerokość $10\ \text{cm}$, głębokość $4\ \text{cm}$ i wysokość $6\ \text{cm}$. Z prawej górnej części wycięto prostopadłościan $6\ \text{cm} \times 4\ \text{cm} \times 3\ \text{cm}$, więc lewa górna „wieża” ma szerokość $10 - 6 = 4\ \text{cm}$.'
steps:
  - label: 'Sposób A, Krok 1 – Dolna płyta (10 × 4 × 3)'
    eq: '10 \cdot 4 \cdot 3 = 120\ \text{cm}^3'
    op: 'Obliczamy objętość górnego klocka ($4 \times 4 \times 3$)'
    why: 'Rozcinamy bryłę poziomo na dwa osobne prostopadłościany.'
  - label: 'Sposób A, Krok 2 – Górny klocek (4 × 4 × 3)'
    eq: '4 \cdot 4 \cdot 3 = 48\ \text{cm}^3'
    op: 'Dodajemy objętości obu części'
    why: 'Części nie nakładają się na siebie, więc ich objętości sumujemy.'
  - label: 'Sposób A, Krok 3 – Suma obu części'
    eq: '120 + 48 = 168\ \text{cm}^3'
    op: 'Sprawdzamy wynik sposobem B (dopełnienie do dużego bloku)'
    why: 'Liczymy pełny prostopadłościan $10 \times 4 \times 6$, a potem odejmiemy wycięty róg.'
  - label: 'Sposób B, Krok 1 – Pełny prostopadłościan (10 × 4 × 6)'
    eq: '10 \cdot 4 \cdot 6 = 240\ \text{cm}^3'
    op: 'Obliczamy objętość wyciętego fragmentu ($6 \times 4 \times 3$)'
    why: 'Tę pustą część musimy odjąć od pełnego bloku.'
  - label: 'Sposób B, Krok 2 – Wycięty fragment (6 × 4 × 3)'
    eq: '6 \cdot 4 \cdot 3 = 72\ \text{cm}^3'
    op: 'Odejmujemy wycięcie od pełnego prostopadłościanu'
    why: 'Zostaje dokładnie sama bryła w kształcie litery L.'
  - label: 'Sposób B, Krok 3 – Wynik po odjęciu'
    eq: '240 - 72 = 168\ \text{cm}^3'
result: 'Oba sposoby dają dokładnie ten sam wynik: **$168\ \text{cm}^3$**!'
```

```derivation
title: 'Przykład 2 – Kostka z wyciętym tunelem na wylot'
intro: 'Z drewnianego sześcianu o krawędzi $6\ \text{cm}$ wydrążono przez środek na wylot kwadratowy tunel o przekroju $2\ \text{cm} \times 2\ \text{cm}$ (długość tunelu wynosi $6\ \text{cm}$). Obliczmy objętość pozostałego drewna.'
steps:
  - label: 'Krok 1 – Objętość pełnego sześcianu'
    eq: '6 \cdot 6 \cdot 6 = 216\ \text{cm}^3'
    op: 'Obliczamy objętość wydrążonego tunelu ($2 \times 2 \times 6$)'
    why: 'Tunel ma kształt prostopadłościanu przechodzącego przez całą długość kostki ($6\ \text{cm}$).'
  - label: 'Krok 2 – Objętość wyciętego tunelu'
    eq: '2 \cdot 2 \cdot 6 = 24\ \text{cm}^3'
    op: 'Odejmujemy objętość tunelu od objętości pełnego sześcianu'
    why: 'Z pełnej kostki usuwamy wydrążoną pustą przestrzeń.'
  - label: 'Krok 3 – Objętość pozostałego drewna'
    eq: '216 - 24 = 192\ \text{cm}^3'
result: 'Objętość drewna w tej bryle wynosi **$192\ \text{cm}^3$**.'
```

## Skok co 1000 i wielki most do litrów!

```scene
model: matematyka/kostki-objetosci
title: Ile kosteczek mieści litr?
caption: Układaj warstwy kosteczek w sześcianie o krawędzi 1 dm, a potem przelej do niego wodę z litrowego kartonu.
height: 460
params: { tryb: litr }
controls:
  - { id: warstwy, label: Warstwy, type: slider, min: 0, max: 10, step: 1, value: 0 }
  - { id: woda, label: Woda z kartonu, type: slider, min: 0, max: 1000, step: 50, value: 0, unit: ml }
steps:
  - title: Sześcian o krawędzi 1 dm
    text: 'Krawędź ma $1\ \text{dm} = 10\ \text{cm}$. Jego objętość to $1\ \text{dm}^3$. Ile kosteczek $1\ \text{cm}^3$ się w nim zmieści?'
    state: { warstwy: 0, woda: 0, czesc: '' }
  - title: Rządek – razy 10
    text: 'Wzdłuż krawędzi mieści się rządek $10$ kosteczek.'
    state: { warstwy: 0, woda: 0, czesc: rzad }
  - title: Warstwa – razy 10 razy 10
    text: '$10$ rządków po $10$ – w warstwie jest $10 \cdot 10 = 100$ kosteczek.'
    state: { warstwy: 1, woda: 0, czesc: '' }
  - title: Dziesięć warstw – razy 1000
    text: '$10$ warstw po $100$: $10 \cdot 10 \cdot 10 = 1000$ kosteczek. Trzy wymiary, więc mnożnik $1000$: $1\ \text{dm}^3 = 1000\ \text{cm}^3$.'
    state: { warstwy: 10, woda: 0, czesc: '' }
  - title: Wlewamy wodę
    text: 'Zamiast kosteczek wlewamy wodę z litrowego kartonu. $200\ \text{ml}$ wody zajmuje $200\ \text{cm}^3$ – każdy mililitr to jedna kosteczka.'
    state: { warstwy: 10, woda: 200, czesc: '' }
  - title: Pełny litr
    text: 'Cały karton wypełnia sześcian po brzegi: $1\ \text{l} = 1\ \text{dm}^3 = 1000\ \text{cm}^3 = 1000\ \text{ml}$.'
    state: { warstwy: 10, woda: 1000, czesc: '' }
parts:
  - id: kostki
    name: Kosteczki 1 cm³
    text: 'Jedna kosteczka to $1\ \text{cm}^3$, czyli $1\ \text{ml}$.'
  - id: szescian
    name: Sześcian 1 dm³
    text: 'Krawędź $10\ \text{cm}$. Mieści $1000$ kosteczek, czyli $1$ litr.'
  - id: karton
    name: Karton mleka
    text: 'Inny kształt ($10\ \text{cm} \times 5\ \text{cm} \times 20\ \text{cm}$), ta sama objętość: $1000\ \text{cm}^3 = 1\ \text{l}$.'
  - id: woda
    name: Woda
    text: Przelana woda zajmuje w sześcianie dokładnie tyle miejsca, ile kosteczek.
```

Pamiętasz, że przy długościach przechodzimy co $10$ ($1\ \text{dm} = 10\ \text{cm}$), a przy polach co $100$ ($1\ \text{dm}^2 = 10 \cdot 10 = 100\ \text{cm}^2$)? Przy objętości mamy już **trzy wymiary** (długość, szerokość, wysokość), więc mnożnik wynosi **$10 \cdot 10 \cdot 10 = 1000$**!

$$
1\ \text{dm}^3 = 10\ \text{cm} \cdot 10\ \text{cm} \cdot 10\ \text{cm} = 1000\ \text{cm}^3
$$
$$
1\ \text{m}^3 = 10\ \text{dm} \cdot 10\ \text{dm} \cdot 10\ \text{dm} = 1000\ \text{dm}^3
$$

A jak to się łączy z **litrami** i **mililitrami**, które znasz z butelek i kartonów? Przeliczenie zostało zaprojektowane tak sprytnie, że łatwiej się nie da:

| Jednostka objętości | Odpowiednik w pojemności | Ile mieści się kosteczek $1\ \text{cm}^3$? | Z czym skojarzyć? |
|---|---|---:|---|
| $1\ \text{cm}^3$ | **$1\ \text{ml}$** (mililitr) | $1$ | mała kostka cukru lub $20$ kropli wody |
| $1\ \text{dm}^3$ | **$1\ \text{l}$** (litr) | $1000$ | karton mleka lub sześcian $10\ \text{cm} \times 10\ \text{cm} \times 10\ \text{cm}$ |
| $1\ \text{m}^3$ | **$1000\ \text{l}$** | $1\,000\,000$ | ogromna skrzynia $1\ \text{m} \times 1\ \text{m} \times 1\ \text{m}$ (ok. $5$ pełnych wanien!) |

```callout
kind: zapamietaj
title: Złote przeliczniki objętości i pojemności
text: |-
  $$
  \text{cm}^3\ (\text{ml}) \xleftrightarrow{\cdot 1000} \text{dm}^3\ (\text{l}) \xleftrightarrow{\cdot 1000} \text{m}^3
  $$

  - **$1\ \text{dm}^3 = 1\ \text{l}$**, czyli **$1000\ \text{cm}^3$** ($1000\ \text{ml}$),
  - **$1\ \text{m}^3 = 1000\ \text{dm}^3$**, czyli **$1000\ \text{l}$**.

  **Wskazówka praktyczna:** gdy w zadaniu pytają o wynik w **litrach**, najlepiej od razu zamienić wszystkie krawędzie prostopadłościanu na **decymetry**! Wtedy $a \cdot b \cdot c$ od razu wychodzi w $\text{dm}^3$, czyli w litrach!
```

```callout
kind: ciekawostka
title: Dlaczego jedna tona wody to dokładnie 1 m³?
text: |-
  Jeden litr ($1\ \text{dm}^3$) czystej wody waży niemal dokładnie **$1\ \text{kg}$**. Skoro w metrze sześciennym mieści się $1000$ litrów wody, to kostka wody o wymiarach $1\ \text{m} \times 1\ \text{m} \times 1\ \text{m}$ waży dokładnie **$1000\ \text{kg}$, czyli $1$ tonę**! Dlatego basen ogrodowy o objętości $12\ \text{m}^3$ musi stać na bardzo twardym, równym podłożu – woda w nim waży aż $12$ ton!
```

## Poćwicz w praktyce

```match
title: Połącz równe sobie objętości i pojemności
pairs:
  - { left: '$1\ \text{dm}^3$', right: '$1\ \text{l}$' }
  - { left: '$1\ \text{cm}^3$', right: '$1\ \text{ml}$' }
  - { left: '$1\ \text{m}^3$', right: '$1000\ \text{l}$' }
  - { left: '$2{,}5\ \text{l}$', right: '$2500\ \text{cm}^3$' }
  - { left: '$400\ \text{dm}^3$', right: '$0{,}4\ \text{m}^3$' }
```

```order
task: 'Ułóż poniższe pojemności od najmniejszej do największej.'
items: ['250 ml', '0,5 dm³', '1,2 l', '2500 cm³', '0,01 m³']
```

```reveal
title: Zadanie 1 – ile litrów wody w akwarium?
prompt: 'Prostopadłościenne akwarium ma długość $50\ \text{cm}$, szerokość $30\ \text{cm}$ i wysokość $40\ \text{cm}$. Wlano do niego wodę tak, że jej lustro sięga $30\ \text{cm}$ nad dnem (zostawiono $10\ \text{cm}$ zapasu od góry). Ile litrów wody jest w akwarium?'
hint: 'Zamień wymiary samej wody na decymetry: długość $5\ \text{dm}$, szerokość $3\ \text{dm}$ i wysokość słupa wody $3\ \text{dm}$!'
steps:
  - label: 'Krok 1 – Zamiana wymiarów wody na decymetry'
    text: 'Wysokość całego szkła ($40\ \text{cm}$) nie wchodzi do wzoru – liczymy tylko wysokość słupa wody ($30\ \text{cm}$):'
    eq: '50\ \text{cm} = 5\ \text{dm}, \qquad 30\ \text{cm} = 3\ \text{dm}'
    op: 'Mnożymy trzy wymiary słupa wody w decymetrach'
    why: 'Gdy wszystkie krawędzie są w decymetrach, objętość wychodzi od razu w $\text{dm}^3$, czyli w litrach.'
  - label: 'Krok 2 – Objętość wody w dm³'
    eq: 'V = 5 \cdot 3 \cdot 3 = 45\ \text{dm}^3'
    op: 'Zamieniamy decymetry sześcienne na litry'
    why: 'Każdy $1\ \text{dm}^3$ to dokładnie $1$ litr.'
  - label: 'Krok 3 – Pojemność w litrach'
    eq: '45\ \text{dm}^3 = 45\ \text{l}'
result: 'W akwarium znajduje się dokładnie **$45$ litrów** wody.'
```

```reveal
title: Zadanie 2 – betonowe schodki przed wejściem
prompt: 'Betonowe schodki mają szerokość $10\ \text{dm}$ i składają się z trzech pełnych stopni o głębokości $3\ \text{dm}$ każdy. Pierwszy stopień wznosi się na wysokość $2\ \text{dm}$, drugi na $4\ \text{dm}$, a trzeci na $6\ \text{dm}$. Ile $\text{dm}^3$ (i ile $\text{m}^3$) betonu potrzeba na wykonanie tych schodków?'
hint: 'Podziel schodki pionowo na trzy stojące obok siebie prostopadłościany – każdy ma szerokość $10\ \text{dm}$ i głębokość $3\ \text{dm}$, a ich wysokości to $2\ \text{dm}$, $4\ \text{dm}$ i $6\ \text{dm}$.'
steps:
  - label: 'Krok 1 – Objętość 1. stopnia (wysokość 2 dm)'
    eq: '10 \cdot 3 \cdot 2 = 60\ \text{dm}^3'
    op: 'Obliczamy objętość 2. stopnia (wysokość $4\ \text{dm}$)'
    why: 'Każdy z trzech pionowych bloków ma tę samą szerokość $10\ \text{dm}$ i głębokość $3\ \text{dm}$.'
  - label: 'Krok 2 – Objętość 2. stopnia (wysokość 4 dm)'
    eq: '10 \cdot 3 \cdot 4 = 120\ \text{dm}^3'
    op: 'Obliczamy objętość 3. stopnia (wysokość $6\ \text{dm}$)'
    why: 'Trzeci blok wznosi się na pełną wysokość $6\ \text{dm}$.'
  - label: 'Krok 3 – Objętość 3. stopnia (wysokość 6 dm)'
    eq: '10 \cdot 3 \cdot 6 = 180\ \text{dm}^3'
    op: 'Dodajemy objętości wszystkich trzech bloków'
    why: 'Podzieliliśmy schodki na trzy nienakładające się prostopadłościany, więc sumujemy ich objętości.'
  - label: 'Krok 4 – Łączna objętość w dm³'
    eq: '60 + 120 + 180 = 360\ \text{dm}^3'
    op: 'Dzielimy przez $1000$, aby zamienić $\text{dm}^3$ na $\text{m}^3$'
    why: 'W jednym metrze sześciennym mieści się dokładnie $1000\ \text{dm}^3$.'
  - label: 'Krok 5 – Zamiana na metry sześcienne'
    eq: '360 : 1000 = 0{,}36\ \text{m}^3'
result: 'Na schodki potrzeba **$360\ \text{dm}^3$**, czyli **$0{,}36\ \text{m}^3$** betonu.'
```

```reveal
title: Zadanie 3 – napełnianie basenu ogrodowego
prompt: 'Prostokątny basen ogrodowy ma wymiary $4\ \text{m}$ na $2{,}5\ \text{m}$. Napełniamy go wodą do głębokości $1{,}2\ \text{m}$. Ile litrów wody wlejemy do basenu i ile godzin zajmie napełnianie, jeśli z węża ogrodowego leci $50$ litrów wody na minutę?'
hint: 'Najpierw policz objętość w $\text{m}^3$, potem pomnóż przez $1000$, aby dostać litry, a na końcu podziel przez $50\ \text{l/min}$.'
steps:
  - label: 'Krok 1 – Objętość wody w metrach sześciennych'
    eq: 'V = 4 \cdot 2{,}5 \cdot 1{,}2'
    op: 'Najpierw mnożymy $4 \cdot 2{,}5 = 10$, a potem mnożymy przez $1{,}2$'
    why: 'Połączenie $4 \cdot 2{,}5$ daje równą dziesiątkę, dzięki czemu bez trudu pomnożymy ułamek dziesiętny.'
  - eq: 'V = 10 \cdot 1{,}2 = 12\ \text{m}^3'
    op: 'Mnożymy wynik przez $1000$, aby przejść na litry'
    why: 'Jeden metr sześcienny wody to dokładnie $1000$ litrów.'
  - label: 'Krok 2 – Pojemność w litrach'
    eq: '12 \cdot 1000 = 12\,000\ \text{l}'
    op: 'Dzielimy liczbę litrów przez tempo nalewania ($50\ \text{l/min}$)'
    why: 'Sprawdzamy, ile minut zajmie wlanie całej wody z węża.'
  - label: 'Krok 3 – Czas napełniania w minutach'
    eq: '12\,000 : 50 = 240\ \text{min}'
    op: 'Dzielimy minuty przez $60$, aby zamienić czas na godziny'
    why: 'Jedna godzina ma dokładnie $60$ minut.'
  - label: 'Krok 4 – Zamiana na godziny'
    eq: '240 : 60 = 4\ \text{h}'
result: 'Do basenu wlejemy **$12\,000$ litrów** wody, a napełnianie potrwa dokładnie **$4$ godziny**.'
```

## Sprawdź się

```quiz
title: Objętość brył i przeliczanie litrów
questions:
  - question: 'Ile wynosi objętość prostopadłościanu o krawędziach $7\ \text{cm}$, $4\ \text{cm}$ i $5\ \text{cm}$?'
    options:
      - text: '$140\ \text{cm}^3$'
        correct: true
      - text: '$166\ \text{cm}^3$'
        feedback: '$166\ \text{cm}^2$ to pole powierzchni całkowitej tego prostopadłościanu, a nie objętość!'
      - text: '$16\ \text{cm}^3$'
        feedback: 'Krawędzie mnożymy przez siebie, a nie dodajemy.'
      - text: '$70\ \text{cm}^3$'
    explanation: |
      Mnożymy wszystkie trzy krawędzie (najwygodniej najpierw $4 \cdot 5 = 20$):

      $$
      V = 7 \cdot 4 \cdot 5
      $$

      $$
      V = 7 \cdot 20 = 140\ \text{cm}^3
      $$
  - question: 'Ile litrów wody mieści się w zbiorniku o objętości $2{,}4\ \text{m}^3$?'
    options:
      - text: '$2400\ \text{l}$'
        correct: true
      - text: '$240\ \text{l}$'
        feedback: 'Jeden metr sześcienny to aż $1000$ litrów (nie $100$!).'
      - text: '$24\ \text{l}$'
      - text: '$24\,000\ \text{l}$'
    explanation: 'Ponieważ $1\ \text{m}^3 = 1000\ \text{l}$, mamy $2{,}4 \cdot 1000 = 2400\ \text{l}$.'
  - question: 'Ile mililitrów mieści się w pojemności $3{,}5\ \text{dm}^3$?'
    options:
      - text: '$3500\ \text{ml}$'
        correct: true
      - text: '$350\ \text{ml}$'
        feedback: '$1\ \text{dm}^3 = 1\ \text{l} = 1000\ \text{ml}$, więc mnożymy przez $1000$!'
      - text: '$3{,}5\ \text{ml}$'
        feedback: '$3{,}5\ \text{dm}^3$ to $3{,}5$ litra, a nie $3{,}5$ mililitra!'
      - text: '$35\,000\ \text{ml}$'
    explanation: 'Skoro $1\ \text{dm}^3 = 1\ \text{l} = 1000\ \text{ml}$, to $3{,}5\ \text{dm}^3 = 3500\ \text{ml}$.'
  - question: 'Z prostopadłościanu o wymiarach $8\ \text{cm} \times 5\ \text{cm} \times 4\ \text{cm}$ wycięto w narożniku sześcian o krawędzi $2\ \text{cm}$. Jaka jest objętość pozostałej bryły?'
    options:
      - text: '$152\ \text{cm}^3$'
        correct: true
      - text: '$158\ \text{cm}^3$'
        feedback: 'Objętość sześcianu o krawędzi $2\ \text{cm}$ to $2 \cdot 2 \cdot 2 = 8\ \text{cm}^3$, a nie $2\ \text{cm}^3$!'
      - text: '$154\ \text{cm}^3$'
        feedback: 'Sprawdź potęgę: $2^3 = 8$, a nie $6$!'
      - text: '$168\ \text{cm}^3$'
        feedback: 'Kostkę wycięto, więc jej objętość odejmujemy.'
    explanation: |
      Najpierw obliczamy objętość całego prostopadłościanu:

      $$
      8 \cdot 5 \cdot 4 = 160\ \text{cm}^3
      $$

      Następnie obliczamy objętość wyciętej kostki:

      $$
      2^3 = 8\ \text{cm}^3
      $$

      Odejmujemy wyciętą część:

      $$
      160 - 8 = 152\ \text{cm}^3
      $$
  - question: 'Ile sześcianików o krawędzi $1\ \text{cm}$ zmieści się w pudełku o wymiarach $2\ \text{dm} \times 1\ \text{dm} \times 5\ \text{cm}$?'
    options:
      - text: '$1000$'
        correct: true
      - text: '$10$'
        feedback: 'Nie wolno mnożyć decymetrów przez centymetry! Zamień $2\ \text{dm} = 20\ \text{cm}$ i $1\ \text{dm} = 10\ \text{cm}$.'
      - text: '$100$'
        feedback: 'Sprawdź mnożenie: $20 \cdot 10 = 200$, a potem $200 \cdot 5 = 1000$.'
      - text: '$10\,000$'
    explanation: |
      Najpierw zamieniamy wszystkie krawędzie na centymetry:

      $$
      2\ \text{dm} = 20\ \text{cm}, \qquad 1\ \text{dm} = 10\ \text{cm}
      $$

      Następnie mnożymy trzy wymiary pudełka:

      $$
      V = 20 \cdot 10 \cdot 5 = 1000\ \text{cm}^3
      $$
```

## Podsumowanie

- **Objętość prostopadłościanu** obliczamy ze wzoru **$V = a \cdot b \cdot c$**, a **sześcianu** – ze wzoru **$V = a^3$**.
- Objętość **bryły złożonej** (litery L, schodków, kostki z tunelem) wyznaczamy przez **podział** na mniejsze prostopadłościany (dodawanie) albo **dopełnienie** do dużego prostopadłościanu (odejmowanie wycięcia).
- Jednostki objętości skaczą co **$1000$**: **$1\ \text{dm}^3 = 1\ \text{l}$** (czyli **$1000\ \text{cm}^3 = 1000\ \text{ml}$**) oraz **$1\ \text{m}^3 = 1000\ \text{dm}^3$** (czyli **$1000\ \text{l}$**).
- Gdy szukasz pojemności w litrach, najwygodniej zamienić wszystkie wymiary bryły od razu na **decymetry**.
