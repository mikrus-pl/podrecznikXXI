---
title: "Skala na mapach i planach w obie strony"
requirements: ["kl4-6.2.11", "kl4-6.2.2", "kl4-6.2.10"]
minutes: 45
status: szkic
goals:
  - 'odczytasz sens skali liczbowej (1 : 100, 1 : 50 000, 1 : 1 000 000) i szybko przeliczysz ją na metry lub kilometry,'
  - 'obliczysz odległość rzeczywistą na podstawie odcinka na mapie oraz długość na planie na podstawie wymiaru rzeczywistego,'
  - 'wyznaczysz skalę planu lub mapy, znając długość na rysunku i odpowiadającą jej odległość w terenie,'
  - 'bezbłędnie zamienisz wyrażenia dwumianowane na ułamki dziesiętne i odwrotnie.'
keywords: [skala, mapa, plan, skala liczbowa, skala mianowana, odcinanie zer, wyrażenie dwumianowane, ułamek dziesiętny]
---

## Jak zmieścić całą Polskę na jednej kartce w atlasie?

Rozkładasz mapę górską w skali **$1 : 50\,000$**. Twój szlak ma na papierze dokładnie **$12\ \text{cm}$**. Czy to krótki spacerek przed obiadem, czy porządna wędrówka na kilka kilometrów? A w drugą stronę: chcesz narysować w zeszycie plan pokoju o ścianie długości **$4\ \text{m}\ 50\ \text{cm}$** – ile centymetrów powinna mieć ta ściana na kartce?

Obie zagadki rozwiązuje **skala**, a do bezbłędnych rachunków potrzebujesz jeszcze jednej superumiejętności: sprytnego **odcinania zer** oraz zamiany wyrażeń dwumianowanych na ułamki dziesiętne.

## Co oznacza skala? Sztuczka z odcinaniem zer

```callout
kind: definicja
title: Skala liczbowa i skala mianowana
text: |-
  Zapis **$1 : k$** (tzw. **skala zmniejszająca**) oznacza, że wszystkie wymiary zostały zmniejszone $k$ razy – czyli **$1\ \text{cm}$ na planie lub mapie odpowiada $k\ \text{cm}$ w rzeczywistości** (i tak samo $1\ \text{mm}$ odpowiada $k\ \text{mm}$).

  Gdy zamienimy $k\ \text{cm}$ na metry lub kilometry (np. „$1\ \text{cm}$ to $500\ \text{m}$”), dostajemy bardzo wygodną **skalę mianowaną**.
```

Jak błyskawicznie zamienić centymetry na metry i kilometry bez plątania się w zerach? Zapamiętaj dwie liczby:
- $1\ \text{m} = 100\ \text{cm}$ $\to$ zamieniając $\text{cm}$ na $\text{m}$, **odcinasz $2$ zera** (przesuwasz przecinek o $2$ miejsca w lewo)!
- $1\ \text{km} = 1000\ \text{m} = 100\,000\ \text{cm}$ $\to$ zamieniając $\text{cm}$ na $\text{km}$, **odcinasz $5$ zer** ($2$ na metry i jeszcze $3$ na kilometry – przesuwasz przecinek o $5$ miejsc w lewo)!

Zobacz, jak błyskawicznie działa to dla najpopularniejszych skal:

| Skala liczbowa | $1\ \text{cm}$ w rzeczywistości (w $\text{cm}$) | Odcinamy $2$ zera ($\text{m}$) | Odcinamy $5$ zer ($\text{km}$) | Gdzie ją spotkasz? |
|---|---:|---:|---:|---|
| $1 : 50$ | $50\ \text{cm}$ | $0{,}5\ \text{m}$ | – | dokładny plan pokoju i mebli |
| $1 : 100$ | $100\ \text{cm}$ | **$1\ \text{m}$** | – | plan mieszkania lub klasy |
| $1 : 1000$ | $1000\ \text{cm}$ | **$10\ \text{m}$** | – | plan boiska lub osiedla |
| $1 : 25\,000$ | $25\,000\ \text{cm}$ | **$250\ \text{m}$** | $0{,}25\ \text{km}$ | bardzo dokładna mapa turystyczna |
| $1 : 50\,000$ | $50\,000\ \text{cm}$ | **$500\ \text{m}$** | **$0{,}5\ \text{km}$** | klasyczna mapa górska i rowerowa |
| $1 : 100\,000$ | $100\,000\ \text{cm}$ | $1000\ \text{m}$ | **$1\ \text{km}$** | mapa okolic i powiatu |
| $1 : 1\,000\,000$ | $1\,000\,000\ \text{cm}$ | $10\,000\ \text{m}$ | **$10\ \text{km}$** | mapa całej Polski w atlasie |

```callout
kind: ciekawostka
title: 'A co oznacza skala 5 : 1 albo 10 : 1?'
text: 'Jeśli większa liczba stoi po **lewej** stronie dwukropka, mamy **skalę powiększającą**! W atlasie owadów rysunek mrówki w skali **$5 : 1$** oznacza, że mrówka na ilustracji jest **$5$ razy większa** niż w naturze ($5\ \text{cm}$ na rysunku odpowiada $1\ \text{cm}$ w rzeczywistości).'
```

## Skala w obie strony – zawsze w trzech krokach

Największy sekret bezbłędnego liczenia ze skalą jest prosty: **zanim cokolwiek pomnożysz albo podzielisz, najpierw przetłumacz skalę na jedno zdanie: „$1\ \text{cm}$ na rysunku to ... w rzeczywistości”!**

```steps
title: Dwa kierunki pracy ze skalą (plus wyznaczanie skali)
steps:
  - icon: '🗺️'
    title: 'Kierunek 1: Z mapy w rzeczywistość (MNOŻYSZ!)'
    text: 'Wróćmy do szlaku $12\ \text{cm}$ na mapie $1 : 50\,000$. Tłumaczymy skalę: odcinamy $2$ zera $\to 1\ \text{cm}$ to $500\ \text{m} = 0{,}5\ \text{km}$. Skoro $1\ \text{cm}$ to $0{,}5\ \text{km}$, to $12\ \text{cm}$ oznacza: $12 \cdot 0{,}5\ \text{km} = \mathbf{6\ \text{km}}$!'
  - icon: '📐'
    title: 'Kierunek 2: Z rzeczywistości na plan/mapę (DZIELISZ!)'
    text: 'Ściana pokoju ma $4{,}5\ \text{m}$. Rysujemy ją w skali $1 : 50$, czyli $1\ \text{cm}$ to $0{,}5\ \text{m}$. Ile razy $0{,}5\ \text{m}$ mieści się w $4{,}5\ \text{m}$? $4{,}5 : 0{,}5 = \mathbf{9\ \text{cm}}$! (Tak samo dla mapy Polski $1 : 1\,000\,000$, gdzie $1\ \text{cm} \to 10\ \text{km}$: odległość $70\ \text{km}$ między Krakowem a Katowicami ma na mapie $70 : 10 = \mathbf{7\ \text{cm}}$!).'
  - icon: '🔎'
    title: 'Kierunek 3: Jak znaleźć nieznaną skalę?'
    text: 'Na planie alejka o długości $25\ \text{m}$ ma $5\ \text{cm}$. Najpierw sprawdź, ile odpowiada **$1\ \text{cm}$**: $25\ \text{m} : 5 = 5\ \text{m}$. Teraz zamień $5\ \text{m}$ na **centymetry** (dopisujesz $2$ zera!): $5\ \text{m} = 500\ \text{cm}$. Skala wynosi **$1 : 500$**!'
done: Skala w obie strony przestaje być zagadką!
```

## Wyrażenia dwumianowane i ułamki dziesiętne – uwaga na zera!

W praktyce wymiary rzadko są równymi metrami – częściej słyszysz „$3\ \text{m}\ 5\ \text{cm}$” albo „$2\ \text{km}\ 80\ \text{m}$”. Taki zapis z **dwiema jednostkami** nazywamy **wyrażeniem dwumianowanym**. Aby wygodnie mnożyć lub dzielić przy skali, zamieniamy je na **ułamek dziesiętny** (z jedną jednostką) – i potrafimy wrócić w drugą stronę!

```callout
kind: zapamietaj
title: Liczba zer w przeliczniku = liczba cyfr po przecinku!
text: |-
  - **$1\ \text{m} = 100\ \text{cm}$** (dwa zera $\to$ **dwa miejsca** po przecinku dla centymetrów):
    $3\ \text{m}\ 45\ \text{cm} = 3{,}45\ \text{m}$, ale **$3\ \text{m}\ 5\ \text{cm} = 3{,}05\ \text{m}$** (bo $3{,}5\ \text{m} = 3{,}50\ \text{m} = 3\ \text{m}\ 50\ \text{cm}$!).
  - **$1\ \text{km} = 1000\ \text{m}$** (trzy zera $\to$ **trzy miejsca** po przecinku dla metrów):
    $2\ \text{km}\ 80\ \text{m} = 2{,}080\ \text{km} = \mathbf{2{,}08\ \text{km}}$ (a NIE $2{,}8\ \text{km}$, bo $2{,}8\ \text{km} = 2\ \text{km}\ 800\ \text{m}$!).
  - **$1\ \text{cm} = 10\ \text{mm}$** (jedno zero $\to$ **jedno miejsce** po przecinku): $6\ \text{cm}\ 4\ \text{mm} = 6{,}4\ \text{cm}$.
  - Tak samo dla **masy** ($1\ \text{kg} = 1000\ \text{g}$, $1\ \text{kg} = 100\ \text{dag}$, $1\ \text{t} = 1000\ \text{kg}$) oraz **pieniędzy** ($1\ \text{zł} = 100\ \text{gr}$)!
```

Sprawdź w tabeli, jak łatwo uniknąć pomyłki z zerami:

| Wyrażenie dwumianowane | Ułamek dziesiętny | Dlaczego dokładnie tak? |
|---|---|---|
| $4\ \text{m}\ 8\ \text{cm}$ | $4{,}08\ \text{m}$ | $8\ \text{cm} = \frac{8}{100}\ \text{m} = 0{,}08\ \text{m}$ |
| $4\ \text{m}\ 80\ \text{cm}$ | $4{,}8\ \text{m}$ | $80\ \text{cm} = \frac{80}{100}\ \text{m} = 0{,}80\ \text{m} = 0{,}8\ \text{m}$ |
| $1\ \text{km}\ 25\ \text{m}$ | $1{,}025\ \text{km}$ | $25\ \text{m} = \frac{25}{1000}\ \text{km} = 0{,}025\ \text{km}$ |
| $5\ \text{kg}\ 70\ \text{g}$ | $5{,}07\ \text{kg}$ | $70\ \text{g} = \frac{70}{1000}\ \text{kg} = 0{,}070\ \text{kg} = 0{,}07\ \text{kg}$ |
| $3\ \text{t}\ 400\ \text{kg}$ | $3{,}4\ \text{t}$ | $400\ \text{kg} = \frac{400}{1000}\ \text{t} = 0{,}4\ \text{t}$ |
| $9\ \text{zł}\ 5\ \text{gr}$ | $9{,}05\ \text{zł}$ | $5\ \text{gr} = \frac{5}{100}\ \text{zł} = 0{,}05\ \text{zł}$ |

## Poćwicz w praktyce

```match
title: Połącz skalę liczbową z odległością rzeczywistą odpowiadającą 1 cm na mapie
pairs:
  - { left: '$1 : 100$', right: '$1\ \text{m}$' }
  - { left: '$1 : 500$', right: '$5\ \text{m}$' }
  - { left: '$1 : 25\,000$', right: '$250\ \text{m}$' }
  - { left: '$1 : 50\,000$', right: '$500\ \text{m}$ ($0{,}5\ \text{km}$)' }
  - { left: '$1 : 200\,000$', right: '$2\ \text{km}$' }
  - { left: '$1 : 1\,000\,000$', right: '$10\ \text{km}$' }
```

```flashcards
title: Wyrażenia dwumianowane i ułamki dziesiętne – nie daj się złapać na zera!
cards:
  - { front: 'Zapisz w metrach: $6\ \text{m}\ 4\ \text{cm}$', back: '$6{,}04\ \text{m}$ (dwa miejsca po przecinku na centymetry!).' }
  - { front: 'Zapisz jako wyrażenie dwumianowane: $2{,}3\ \text{m}$', back: '$2\ \text{m}\ 30\ \text{cm}$ (bo $2{,}3 = 2{,}30\ \text{m}$, NIE $2\ \text{m}\ 3\ \text{cm}$!).' }
  - { front: 'Zapisz w kilometrach: $5\ \text{km}\ 60\ \text{m}$', back: '$5{,}06\ \text{km}$ (trzy miejsca: $5{,}060\ \text{km} = 5{,}06\ \text{km}$).' }
  - { front: 'Zapisz jako wyrażenie dwumianowane: $1{,}05\ \text{km}$', back: '$1\ \text{km}\ 50\ \text{m}$ (dopisz zero do trzech miejsc: $1{,}050\ \text{km}$!).' }
  - { front: 'Zapisz w kilogramach: $3\ \text{kg}\ 5\ \text{dag}$', back: '$3{,}05\ \text{kg}$ (bo $1\ \text{kg} = 100\ \text{dag}$).' }
  - { front: 'Zapisz w centymetrach: $8\ \text{cm}\ 7\ \text{mm}$', back: '$8{,}7\ \text{cm}$ (bo $1\ \text{cm} = 10\ \text{mm}$).' }
```

```reveal
title: 'Zadanie 1 – wycieczka z mapą 1 : 25 000'
prompt: 'Na mapie turystycznej w skali $1 : 25\,000$ trasa ze schroniska na szczyt ma długość $14\ \text{cm}$. a) Ile kilometrów ma ta trasa w rzeczywistości? b) Ile czasu zajmie jej przejście pieszo z prędkością $3{,}5\ \text{km/h}$?'
hint: 'Odetnij dwa zera ze skali ($1\ \text{cm} \to 250\ \text{m} = 0{,}25\ \text{km}$), pomnóż przez $14$, a potem podziel długość trasy przez $3{,}5\ \text{km/h}$!'
answer: |-
  - a) Skala $1 : 25\,000$ oznacza, że $1\ \text{cm}$ na mapie to $250\ \text{m} = 0{,}25\ \text{km}$ w terenie.
    Długość szlaku: $14 \cdot 0{,}25\ \text{km} = 14 : 4 = \mathbf{3{,}5\ \text{km}}$ (czyli $3\ \text{km}\ 500\ \text{m}$).
  - b) Czas marszu: $3{,}5\ \text{km} : 3{,}5\ \text{km/h} = \mathbf{1\ \text{godzina}}$!
```

```reveal
title: 'Zadanie 2 – boisko szkolne na planie 1 : 500'
prompt: 'Prostokątne boisko szkolne ma wymiary $45\ \text{m}$ na $22\ \text{m}\ 50\ \text{cm}$. Jakie wymiary w centymetrach (i milimetrach) będzie miało to boisko na planie wykonanym w skali $1 : 500$?'
hint: 'Zamień najpierw skalę: $1 : 500$ oznacza, że $1\ \text{cm}$ na planie to $5\ \text{m}$ w terenie. Zapisz szerokość boiska jako $22{,}5\ \text{m}$ i podziel oba wymiary przez $5$.'
answer: |-
  - Skala $1 : 500 \to 1\ \text{cm}$ na planie odpowiada $5\ \text{m}$ w rzeczywistości.
  - Długość na planie: $45 : 5 = \mathbf{9\ \text{cm}}$ ($90\ \text{mm}$).
  - Szerokość na planie ($22\ \text{m}\ 50\ \text{cm} = 22{,}5\ \text{m}$): $22{,}5 : 5 = \mathbf{4{,}5\ \text{cm}}$ ($45\ \text{mm}$).

  **Odpowiedź:** Boisko na planie będzie prostokątem o wymiarach **$9\ \text{cm} \times 4{,}5\ \text{cm}$**.
```

```reveal
title: Zadanie 3 – w jakiej skali narysowano mapę?
prompt: 'Odległość w linii prostej między Warszawą a Łodzią wynosi około $120\ \text{km}$. Na pewnej mapie ten odcinek ma długość dokładnie $6\ \text{cm}$. W jakiej skali wykonano tę mapę?'
hint: 'Oblicz najpierw, ile kilometrów przypada na $1\ \text{cm}$ mapy ($120 : 6$), a potem zamień kilometry na centymetry, dopisując $5$ zer!'
answer: |-
  - $6\ \text{cm}$ na mapie $\to 120\ \text{km}$ w rzeczywistości.
  - $1\ \text{cm}$ na mapie $\to 120 : 6 = 20\ \text{km}$ w rzeczywistości.
  - Zamiana na centymetry (dopisujemy $5$ zer): $20\ \text{km} = 2\,000\,000\ \text{cm}$.

  **Odpowiedź:** Mapę wykonano w skali **$1 : 2\,000\,000$**.
```

## Sprawdź się

```quiz
title: Skala, mapy i wyrażenia dwumianowane
questions:
  - question: 'Ile kilometrów w rzeczywistości odpowiada $1\ \text{cm}$ na mapie w skali $1 : 500\,000$?'
    options:
      - text: '$5\ \text{km}$'
        correct: true
      - text: '$50\ \text{km}$'
        feedback: 'Odcinamy aż $5$ zer (dwa na metry i trzy na kilometry): $500\,000\ \text{cm} = 5000\ \text{m} = 5\ \text{km}$!'
      - text: '$500\ \text{km}$'
        feedback: 'Odcięto tylko trzy zera zamiast pięciu! $500\,000\ \text{cm} = 5000\ \text{m} = 5\ \text{km}$.'
      - text: '$0{,}5\ \text{km}$'
        feedback: '$0{,}5\ \text{km}$ odpowiada skali $1 : 50\,000$ (o jedno zero mniej!).'
    explanation: 'Aby przejść z $\text{cm}$ na $\text{km}$, odcinamy $5$ zer: $500\,000\ \text{cm} = 5\ \text{km}$.'
  - question: 'Na planie mieszkania w skali $1 : 100$ długość pokoju wynosi $4{,}8\ \text{cm}$. Ile wynosi rzeczywista długość tego pokoju?'
    options:
      - text: '$4\ \text{m}\ 80\ \text{cm}$'
        correct: true
      - text: '$4\ \text{m}\ 8\ \text{cm}$'
        feedback: 'Pułapka dziesiętna! $4{,}8\ \text{m} = 4{,}80\ \text{m} = 4\ \text{m}\ 80\ \text{cm}$, a nie $4\ \text{m}\ 8\ \text{cm}$!'
      - text: '$48\ \text{m}$'
        feedback: 'W skali $1 : 100$ jeden centymetr to dokładnie $1\ \text{m}$, więc $4{,}8\ \text{cm}$ to $4{,}8\ \text{m}$.'
      - text: '$0{,}48\ \text{m}$'
        feedback: 'Pokój w rzeczywistości jest większy niż na planie!'
    explanation: 'W skali $1 : 100$ mamy $1\ \text{cm} \to 1\ \text{m}$, więc $4{,}8\ \text{cm} \to 4{,}8\ \text{m} = 4\ \text{m}\ 80\ \text{cm}$.'
  - question: 'Odległość między dwoma miastami wynosi $45\ \text{km}$. Jaką długość będzie miał ten odcinek na mapie w skali $1 : 1\,500\,000$?'
    options:
      - text: '$3\ \text{cm}$'
        correct: true
      - text: '$30\ \text{cm}$'
        feedback: 'W skali $1 : 1\,500\,000$ odcinamy $5$ zer: $1\ \text{cm}$ to $15\ \text{km}$. Teraz podziel $45 : 15$.'
      - text: '$0{,}3\ \text{cm}$'
        feedback: '$1\ \text{cm}$ to $15\ \text{km}$, więc $45\ \text{km}$ to $3$ razy więcej niż $1\ \text{cm}$, czyli $3\ \text{cm}$.'
      - text: '$6{,}75\ \text{cm}$'
        feedback: 'Zamiast dzielić $45$ przez $15$, pomnożono!'
    explanation: 'Skala $1 : 1\,500\,000$ oznacza $1\ \text{cm} \to 15\ \text{km}$. Na mapie: $45 : 15 = 3\ \text{cm}$.'
  - question: 'Który ułamek dziesiętny poprawnie zapisuje długość $3\ \text{km}\ 40\ \text{m}$ w kilometrach?'
    options:
      - text: '$3{,}04\ \text{km}$'
        correct: true
      - text: '$3{,}4\ \text{km}$'
        feedback: '$3{,}4\ \text{km} = 3{,}400\ \text{km} = 3\ \text{km}\ 400\ \text{m}$! Brakuje zera po przecinku.'
      - text: '$3{,}004\ \text{km}$'
        feedback: '$3{,}004\ \text{km}$ to $3\ \text{km}\ 4\ \text{m}$, a tutaj jest $40\ \text{m}$ ($040$).'
      - text: '$30{,}4\ \text{km}$'
        feedback: 'Mamy $3$ pełne kilometry, nie $30$!'
    explanation: '$1\ \text{km} = 1000\ \text{m}$, więc $40\ \text{m} = \frac{40}{1000}\ \text{km} = 0{,}040\ \text{km} = 0{,}04\ \text{km}$. Razem $3{,}04\ \text{km}$.'
  - question: 'Biedronka na ilustracji w książce przyrodniczej wykonanej w skali $5 : 1$ ma długość $3{,}5\ \text{cm}$. Jaka jest rzeczywista długość tej biedronki?'
    options:
      - text: '$7\ \text{mm}$ ($0{,}7\ \text{cm}$)'
        correct: true
      - text: '$17{,}5\ \text{cm}$'
        feedback: 'Biedronka nie ma $17{,}5\ \text{cm}$! Skala $5 : 1$ jest skalą POWIĘKSZAJĄCĄ – w rzeczywistości owad jest $5$ razy mniejszy.'
      - text: '$3{,}5\ \text{mm}$'
        feedback: 'Podziel $35\ \text{mm}$ przez $5$: $35 : 5 = 7\ \text{mm}$.'
      - text: '$1{,}75\ \text{cm}$'
        feedback: 'Skala $5 : 1$ oznacza pięciokrotne powiększenie, więc dzielimy $3{,}5\ \text{cm} : 5 = 0{,}7\ \text{cm} = 7\ \text{mm}$.'
    explanation: 'W skali powiększającej $5 : 1$ rzeczywisty wymiar jest $5$ razy mniejszy niż rysunek: $35\ \text{mm} : 5 = 7\ \text{mm}$.'
```

## Podsumowanie

- **Skala $1 : k$** oznacza, że $1\ \text{cm}$ na mapie odpowiada $k\ \text{cm}$ w rzeczywistości. Aby zamienić $\text{cm}$ na $\text{m}$, **odcinasz $2$ zera**; aby zamienić $\text{cm}$ na $\text{km}$, **odcinasz $5$ zer**.
- Zawsze najpierw przetłumacz skalę na zdanie typu „$1\ \text{cm}$ to $0{,}5\ \text{km}$” – potem z mapy w teren **mnożysz**, a z terenu na mapę **dzielisz**.
- Przy zamianie **wyrażeń dwumianowanych na ułamki dziesiętne** liczba miejsc po przecinku równa się liczbie zer w przeliczniku ($1\ \text{m} = 100\ \text{cm} \to 2$ miejsca; $1\ \text{km} = 1000\ \text{m} \to 3$ miejsca; $1\ \text{kg} = 1000\ \text{g} \to 3$ miejsca).
- Zawsze sprawdzaj wynik zdrowym rozsądkiem: $2{,}05\ \text{m}$ to $2\ \text{m}\ 5\ \text{cm}$, a $2{,}5\ \text{m}$ to $2\ \text{m}\ 50\ \text{cm}$!
