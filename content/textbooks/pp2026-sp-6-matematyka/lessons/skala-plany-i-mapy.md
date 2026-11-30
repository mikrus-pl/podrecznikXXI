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

```scene
model: matematyka/zegar-i-podroz
title: 'Szlak 12 cm na mapie 1 : 50 000'
caption: Linijka mierzy szlak na mapie, a obok łańcuch zamiany skali – przecinek wędruje w lewo, a zera po przecinku odcinamy.
height: 440
params: { tryb: mapa, kierunek: mapa, k: 50000, cm: 12, od: schronisko, do: szczyt, obiekt: szlak, tlo: mapa }
controls:
  - id: k
    label: Skala
    type: choice
    value: 50000
    options: [{ value: 25000, label: '1 : 25 000' }, { value: 50000, label: '1 : 50 000' }, { value: 100000, label: '1 : 100 000' }, { value: 1000000, label: '1 : 1 000 000' }]
steps:
  - title: 1 cm to 50 000 cm
    text: 'Skala $1 : 50\,000$ znaczy: $1\text{ cm}$ na mapie to $50\,000\text{ cm}$ w terenie.'
    focus: skala
    state: { k: 50000, cm: 12, od: schronisko, do: szczyt, obiekt: szlak }
  - title: Odcinamy zera
    text: '$1\text{ m} = 100\text{ cm}$, więc przecinek idzie o $2$ miejsca w lewo: $50\,000\text{ cm} = 500\text{ m}$. Na kilometry – o $5$ miejsc: $0{,}5\text{ km}$.'
    focus: zera
    state: { k: 50000, cm: 12, od: schronisko, do: szczyt, obiekt: szlak }
  - title: Szlak ma 6 km
    text: 'Linijka pokazuje $12\text{ cm}$. Każdy centymetr to $0{,}5\text{ km}$, więc szlak ma $12 \cdot 0{,}5 = 6\text{ km}$ – porządna wędrówka.'
    focus: wynik
    state: { k: 50000, cm: 12, od: schronisko, do: szczyt, obiekt: szlak }
  - title: Mapa Polski
    text: 'W atlasie ($1 : 1\,000\,000$) przecinek przesuwamy o $5$ miejsc: $1\text{ cm} \to 10\text{ km}$. Odcinek $7\text{ cm}$ to $70\text{ km}$.'
    focus: zera
    state: { k: 1000000, cm: 7, od: Kraków, do: Katowice, obiekt: '' }
parts:
  - id: odcinek
    name: Odcinek na rysunku
    text: 'Ta sama odległość: na rysunku krótka, w terenie (albo w pokoju) – $k$ razy dłuższa.'
  - id: linijka
    name: Linijka
    text: 'Mierzy długość na mapie lub planie w centymetrach (i milimetrach).'
  - id: skala
    name: 'Skala 1 : k'
    text: '$1\text{ cm}$ na rysunku odpowiada $k\text{ cm}$ w rzeczywistości.'
  - id: zera
    name: Odcinanie zer
    text: 'Na metry przecinek idzie o $2$ miejsca w lewo ($1\text{ m} = 100\text{ cm}$), na kilometry – o $5$ miejsc ($1\text{ km} = 100\,000\text{ cm}$). Zera po przecinku odpadają.'
  - id: wynik
    name: Wynik
    text: 'Z rysunku w teren **mnożymy**, z terenu na rysunek **dzielimy**.'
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

```scene
model: matematyka/zegar-i-podroz
title: Skala w obie strony
caption: Z mapy w teren mnożymy, z terenu na mapę dzielimy, a skalę znajdziemy, licząc, ile terenu przypada na 1 cm rysunku.
height: 440
params: { tryb: mapa }
controls:
  - id: kierunek
    label: Liczymy
    type: choice
    value: mapa
    options: [{ value: mapa, label: z mapy w teren }, { value: teren, label: z terenu na mapę }, { value: skala, label: szukam skali }]
steps:
  - title: 'Z mapy w teren – mnożysz'
    text: 'Szlak $12\text{ cm}$ na mapie $1 : 50\,000$: $1\text{ cm} \to 0{,}5\text{ km}$, więc $12 \cdot 0{,}5 = 6\text{ km}$.'
    focus: wynik
    state: { kierunek: mapa, k: 50000, cm: 12, teren: 6000, od: schronisko, do: szczyt, obiekt: szlak, tlo: mapa, ukryj: false }
  - title: 'Z terenu na plan – dzielisz'
    text: 'Ściana $4{,}5\text{ m}$ w skali $1 : 50$: $1\text{ cm} \to 50\text{ cm}$. Ile razy $50\text{ cm}$ mieści się w $450\text{ cm}$? $450 : 50 = 9\text{ cm}$.'
    focus: linijka
    state: { kierunek: teren, k: 50, cm: 9, teren: 4.5, od: '', do: '', obiekt: ściana, tlo: plan, ukryj: false }
  - title: Mapa Polski – też dzielisz
    text: 'Kraków–Katowice: $70\text{ km}$ w skali $1 : 1\,000\,000$, gdzie $1\text{ cm} \to 10\text{ km}$. Na mapie: $70 : 10 = 7\text{ cm}$.'
    focus: wynik
    state: { kierunek: teren, k: 1000000, cm: 7, teren: 70000, od: Kraków, do: Katowice, obiekt: '', tlo: mapa, ukryj: false }
  - title: Jaka to skala?
    text: 'Alejka ma $25\text{ m}$, a na planie $5\text{ cm}$. Najpierw policz, ile metrów przypada na $1\text{ cm}$ planu.'
    focus: odcinek
    state: { kierunek: skala, k: 500, cm: 5, teren: 25, od: '', do: '', obiekt: alejka, tlo: plan, ukryj: true }
  - title: 'Skala 1 : 500'
    text: '$25\text{ m} : 5 = 5\text{ m}$ na $1\text{ cm}$. Zamieniamy na centymetry (dopisujemy $2$ zera): $5\text{ m} = 500\text{ cm}$. Skala to $1 : 500$.'
    focus: skala
    state: { kierunek: skala, k: 500, cm: 5, teren: 25, od: '', do: '', obiekt: alejka, tlo: plan, ukryj: false }
parts:
  - id: odcinek
    name: Odcinek na rysunku
    text: 'Ta sama odległość: na rysunku krótka, w terenie (albo w pokoju) – $k$ razy dłuższa.'
  - id: linijka
    name: Linijka
    text: 'Mierzy długość na mapie lub planie w centymetrach (i milimetrach).'
  - id: skala
    name: 'Skala 1 : k'
    text: '$1\text{ cm}$ na rysunku odpowiada $k\text{ cm}$ w rzeczywistości.'
  - id: zera
    name: Odcinanie zer
    text: 'Na metry przecinek idzie o $2$ miejsca w lewo ($1\text{ m} = 100\text{ cm}$), na kilometry – o $5$ miejsc ($1\text{ km} = 100\,000\text{ cm}$). Zera po przecinku odpadają.'
  - id: wynik
    name: Wynik
    text: 'Z rysunku w teren **mnożymy**, z terenu na rysunek **dzielimy**.'
```

```derivation
title: 'Przykład 1 – Z mapy w rzeczywistość (MNOŻYSZ!)'
intro: 'Wróćmy do szlaku o długości $12\ \text{cm}$ na mapie górskiej w skali $1 : 50\,000$:'
steps:
  - label: 'Krok 1 – Tłumaczymy skalę na metry'
    text: 'Odcinek $1\ \text{cm}$ na mapie to $50\,000\ \text{cm}$ w terenie – odcinamy $2$ zera:'
    eq: '50\,000\ \text{cm} = 500\ \text{m}'
    op: 'Zamieniamy metry na kilometry (dzielimy przez $1000$)'
    why: 'Długie szlaki górskie wygodniej podawać w kilometrach.'
  - label: 'Krok 2 – Skala mianowana w kilometrach'
    eq: '500\ \text{m} = 0{,}5\ \text{km}'
    note: 'Wiemy już, że $1\ \text{cm}$ na mapie odpowiada $0{,}5\ \text{km}$ w terenie.'
    op: 'Mnożymy przez długość szlaku na mapie ($12\ \text{cm}$)'
    why: 'Przechodząc z mapy w rzeczywistość, zawsze mnożymy liczbę centymetrów przez wartość $1\ \text{cm}$.'
  - label: 'Krok 3 – Rzeczywista długość szlaku'
    eq: '12 \cdot 0{,}5\ \text{km} = 6\ \text{km}'
result: 'Szlak w rzeczywistości ma długość **$6\ \text{km}$**.'
```

```derivation
title: 'Przykład 2 – Z rzeczywistości na plan lub mapę (DZIELISZ!)'
intro: 'Ściana pokoju ma $4{,}5\ \text{m}$ i chcemy narysować ją w skali $1 : 50$:'
steps:
  - label: 'Krok 1 – Tłumaczymy skalę 1 : 50 na metry'
    text: 'Odcinek $1\ \text{cm}$ na planie odpowiada $50\ \text{cm}$ w pokoju:'
    eq: '50\ \text{cm} = 0{,}5\ \text{m}'
    op: 'Sprawdzamy, ile razy $0{,}5\ \text{m}$ mieści się w $4{,}5\ \text{m}$'
    why: 'Przechodząc z rzeczywistości na plan, dzielimy prawdziwy wymiar przez wartość $1\ \text{cm}$.'
  - label: 'Krok 2 – Długość ściany na planie'
    eq: '4{,}5 : 0{,}5 = 9\ \text{cm}'
    note: 'Tak samo działa mapa Polski $1 : 1\,000\,000$ ($1\ \text{cm} \to 10\ \text{km}$): odległość $70\ \text{km}$ między Krakowem a Katowicami ma na mapie $70 : 10 = 7\ \text{cm}$.'
result: 'Ściana o długości $4{,}5\ \text{m}$ powinna mieć na planie dokładnie **$9\ \text{cm}$**.'
```

```derivation
title: 'Przykład 3 – Jak znaleźć nieznaną skalę?'
intro: 'Alejka w parku ma $25\ \text{m}$, a na planie zmierzyliśmy ją linijką i ma $5\ \text{cm}$. W jakiej skali wykonano ten plan?'
steps:
  - label: 'Krok 1 – Zapisujemy parę z treści zadania'
    eq: '5\ \text{cm} \to 25\ \text{m}'
    op: 'Dzielimy przez $5$, aby sprawdzić, ile metrów odpowiada $1\ \text{cm}$'
    why: 'W skali zmniejszającej pierwsza liczba to zawsze $1$, więc szukamy wymiaru dla $1\ \text{cm}$.'
  - label: 'Krok 2 – Ile metrów przypada na 1 cm?'
    eq: '25\ \text{m} : 5 = 5\ \text{m}'
    op: 'Zamieniamy metry na centymetry (dopisujemy $2$ zera)'
    why: 'W zapisie skali liczbowej po obu stronach dwukropka muszą stać te same jednostki (centymetry).'
  - label: 'Krok 3 – Zamiana na centymetry'
    eq: '5\ \text{m} = 500\ \text{cm}'
result: 'Skoro $1\ \text{cm}$ na planie to $500\ \text{cm}$ w terenie, skala wynosi **$1 : 500$**.'
```

## Wyrażenia dwumianowane i ułamki dziesiętne – uwaga na zera!

W praktyce wymiary rzadko są równymi metrami – częściej słyszysz „$3\ \text{m}\ 5\ \text{cm}$” albo „$2\ \text{km}\ 80\ \text{m}$”. Taki zapis z **dwiema jednostkami** nazywamy **wyrażeniem dwumianowanym**. Aby wygodnie mnożyć lub dzielić przy skali, zamieniamy je na **ułamek dziesiętny** (z jedną jednostką) – i potrafimy wrócić w drugą stronę!

```scene
model: matematyka/tablica-jednostek
title: Zera w wyrażeniach dwumianowanych
caption: Cyfry stoją w swoich kolumnach – to ciągle ta sama długość albo masa. Przecinek staje tuż za kolumną wybranej jednostki, puste miejsca wypełniają zera.
height: 450
params: { uklad: dlugosc }
controls:
  - { id: miarka, label: Pasek-linijka, type: toggle, value: true }
steps:
  - title: '3 m 45 cm = 3,45 m'
    text: 'Trójka w kolumnie metrów, czwórka w decymetrach, piątka w centymetrach. Przecinek za metrami: $3{,}45\text{ m}$.'
    state: { uklad: dlugosc, zakres: m-cm, wartosc: 345, w: cm, jednostka: m, para: m-cm }
  - title: '3 m 5 cm = 3,05 m'
    text: 'Pięć centymetrów to piątka w kolumnie **cm**, a w kolumnie dm stoi zero: $3{,}05\text{ m}$, nie $3{,}5\text{ m}$.'
    focus: przecinek
    state: { uklad: dlugosc, zakres: m-cm, wartosc: 305, w: cm, jednostka: m, para: m-cm }
  - title: '3,5 m = 3 m 50 cm'
    text: 'Piątka tuż za przecinkiem stoi w kolumnie **dm**, czyli to $50\text{ cm}$: $3{,}5\text{ m} = 3{,}50\text{ m} = 3\text{ m }50\text{ cm}$.'
    focus: odczyt
    state: { uklad: dlugosc, zakres: m-cm, wartosc: 350, w: cm, jednostka: m, para: m-cm }
  - title: '2 km 80 m = 2,08 km'
    text: 'Między km a m są trzy miejsca: setki, dziesiątki i jedności metrów. $80\text{ m}$ to zero setek i osiem dziesiątek: $2{,}080\text{ km} = 2{,}08\text{ km}$.'
    focus: przecinek
    state: { uklad: dlugosc, zakres: km-m, wartosc: 2080, w: m, jednostka: km, para: km-m }
  - title: '5 kg 70 g = 5,07 kg'
    text: 'W masie też trzy miejsca, bo $1\text{ kg} = 1000\text{ g}$: $70\text{ g} = 0{,}070\text{ kg}$, więc $5{,}07\text{ kg}$.'
    focus: odczyt
    state: { uklad: masa, zakres: kg-g, wartosc: 5070, w: g, jednostka: kg, para: kg-g }
parts:
  - id: tablica
    name: Tablica jednostek
    text: 'Każda kolumna jest $10$ razy większa od kolumny po prawej.'
  - id: jednostka
    name: Jednostka odczytu
    text: 'Kliknij nazwę jednostki nad kolumną, żeby odczytać tę samą wielkość w innej jednostce.'
  - id: przecinek
    name: Przecinek
    text: 'Stoi tuż za kolumną jednostki, w której czytamy. Puste kolumny przed nim wypełniają zera.'
  - id: odczyt
    name: Odczyt
    text: 'Wyrażenie dwumianowane i ta sama wielkość w jednej jednostce.'
  - id: miarka
    name: Pasek-linijka
    text: 'Pokazuje wielkość jako całe jednostki i kawałek następnej podzielony na $10$ części.'
```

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
| $4\ \text{m}\ 80\ \text{cm}$ | $4{,}8\ \text{m}$ | $80\ \text{cm} = \frac{80}{100}\ \text{m}$ (czyli $0{,}80\ \text{m} = 0{,}8\ \text{m}$) |
| $1\ \text{km}\ 25\ \text{m}$ | $1{,}025\ \text{km}$ | $25\ \text{m} = \frac{25}{1000}\ \text{km} = 0{,}025\ \text{km}$ |
| $5\ \text{kg}\ 70\ \text{g}$ | $5{,}07\ \text{kg}$ | $70\ \text{g} = \frac{70}{1000}\ \text{kg}$ (czyli $0{,}070\ \text{kg} = 0{,}07\ \text{kg}$) |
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
steps:
  - label: 'Podpunkt a – Przeliczenie skali na metry'
    text: 'Ze skali $1 : 25\,000$ odcinamy $2$ zera, aby przejść z centymetrów na metry:'
    eq: '25\,000\ \text{cm} = 250\ \text{m}'
    op: 'Zamieniamy metry na kilometry (dzielimy przez $1000$)'
    why: 'W treści pytają o kilometry, a później mamy prędkość w $\text{km/h}$.'
  - label: 'Podpunkt a – Skala mianowana w kilometrach'
    eq: '250\ \text{m} = 0{,}25\ \text{km}'
    op: 'Mnożymy przez długość trasy na mapie ($14\ \text{cm}$)'
    why: 'Każdy $1\ \text{cm}$ na mapie to $0{,}25\ \text{km}$ (ćwierć kilometra), więc $14\ \text{cm}$ daje $14 \cdot 0{,}25\ \text{km}$ (czyli $14 : 4$).'
  - label: 'Podpunkt a – Rzeczywista długość szlaku'
    eq: '14 \cdot 0{,}25\ \text{km} = 3{,}5\ \text{km}'
    note: 'To dokładnie $3\ \text{km}\ 500\ \text{m}$.'
  - label: 'Podpunkt b – Obliczenie czasu marszu'
    text: 'Dzielimy długość trasy przez prędkość piechura ($3{,}5\ \text{km/h}$):'
    eq: 't = 3{,}5\ \text{km} : 3{,}5\ \text{km/h} = 1\ \text{h}'
result: 'a) Trasa ma w rzeczywistości **$3{,}5\ \text{km}$** ($3\ \text{km}\ 500\ \text{m}$). b) Jej przejście zajmie dokładnie **$1$ godzinę**.'
```

```reveal
title: 'Zadanie 2 – boisko szkolne na planie 1 : 500'
prompt: 'Prostokątne boisko szkolne ma wymiary $45\ \text{m}$ na $22\ \text{m}\ 50\ \text{cm}$. Jakie wymiary w centymetrach (i milimetrach) będzie miało to boisko na planie wykonanym w skali $1 : 500$?'
hint: 'Zamień najpierw skalę: $1 : 500$ oznacza, że $1\ \text{cm}$ na planie to $5\ \text{m}$ w terenie. Zapisz szerokość boiska jako $22{,}5\ \text{m}$ i podziel oba wymiary przez $5$.'
steps:
  - label: 'Krok 1 – Tłumaczymy skalę 1 : 500 na metry'
    text: 'Odcinamy $2$ zera, aby zamienić centymetry na metry:'
    eq: '500\ \text{cm} = 5\ \text{m}'
    note: 'Każdy $1\ \text{cm}$ na planie odpowiada $5\ \text{m}$ boiska.'
    op: 'Dzielimy długość boiska ($45\ \text{m}$) przez $5\ \text{m}$'
    why: 'Z rzeczywistości na plan zawsze dzielimy przez liczbę metrów przypadającą na $1\ \text{cm}$.'
  - label: 'Krok 2 – Długość boiska na planie'
    eq: '45 : 5 = 9\ \text{cm}'
    note: 'W milimetrach: $9\ \text{cm} = 90\ \text{mm}$.'
    op: 'Zapisujemy szerokość $22\ \text{m}\ 50\ \text{cm}$ jako $22{,}5\ \text{m}$ i dzielimy przez $5$'
    why: 'W jednej jednostce (metrach) podzielimy szerokość w ten sam prosty sposób.'
  - label: 'Krok 3 – Szerokość boiska na planie'
    eq: '22{,}5 : 5 = 4{,}5\ \text{cm}'
    note: 'W milimetrach: $4{,}5\ \text{cm} = 45\ \text{mm}$.'
result: '**Odpowiedź:** Boisko na planie będzie prostokątem o wymiarach **$9\ \text{cm} \times 4{,}5\ \text{cm}$** (czyli **$90\ \text{mm} \times 45\ \text{mm}$**).'
```

```reveal
title: Zadanie 3 – w jakiej skali narysowano mapę?
prompt: 'Odległość w linii prostej między Warszawą a Łodzią wynosi około $120\ \text{km}$. Na pewnej mapie ten odcinek ma długość dokładnie $6\ \text{cm}$. W jakiej skali wykonano tę mapę?'
hint: 'Oblicz najpierw, ile kilometrów przypada na $1\ \text{cm}$ mapy ($120 : 6$), a potem zamień kilometry na centymetry, dopisując $5$ zer!'
steps:
  - label: 'Krok 1 – Zapisanie zależności dla 6 cm'
    eq: '6\ \text{cm} \to 120\ \text{km}'
    op: 'Dzielimy obie strony przez $6$'
    why: 'Aby zapisać skalę $1 : k$, musimy wiedzieć, jaka odległość w terenie odpowiada dokładnie $1\ \text{cm}$ na mapie.'
  - label: 'Krok 2 – Odległość odpowiadająca 1 cm na mapie'
    eq: '120\ \text{km} : 6 = 20\ \text{km}'
    op: 'Zamieniamy $20\ \text{km}$ na centymetry (dopisujemy $5$ zer)'
    why: 'Skoro $1\ \text{km} = 100\,000\ \text{cm}$, mnożenie przez $100\,000$ dopisuje $5$ zer i daje wspólne jednostki po obu stronach skali.'
  - label: 'Krok 3 – Zamiana na centymetry'
    eq: '20\ \text{km} = 2\,000\,000\ \text{cm}'
result: '**Odpowiedź:** Mapę wykonano w skali **$1 : 2\,000\,000$**.'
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
    explanation: |
      Najpierw odcinamy $2$ zera, zamieniając centymetry na metry:

      $$
      500\,000\ \text{cm} = 5000\ \text{m}
      $$

      Następnie odcinamy $3$ zera, zamieniając metry na kilometry:

      $$
      5000\ \text{m} = 5\ \text{km}
      $$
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
    explanation: |
      W skali $1 : 100$ odcinek $1\ \text{cm}$ odpowiada $1\ \text{m}$, więc:

      $$
      4{,}8\ \text{cm} \to 4{,}8\ \text{m}
      $$

      Dopisujemy zero na drugim miejscu po przecinku ($1\ \text{m} = 100\ \text{cm}$):

      $$
      4{,}80\ \text{m} = 4\ \text{m}\ 80\ \text{cm}
      $$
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
    explanation: |
      Odcinamy $5$ zer ze skali $1 : 1\,500\,000$:

      $$
      1\,500\,000\ \text{cm} = 15\ \text{km}
      $$

      Dzielimy odległość w terenie przez $15\ \text{km}$:

      $$
      45 : 15 = 3\ \text{cm}
      $$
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
    explanation: |
      Ponieważ $1\ \text{km} = 1000\ \text{m}$, metry zajmują trzy miejsca po przecinku:

      $$
      40\ \text{m} = \frac{40}{1000}\ \text{km}
      $$

      Po zamianie na ułamek dziesiętny i odrzuceniu końcowego zera:

      $$
      0{,}040\ \text{km} = 0{,}04\ \text{km}
      $$

      Dodajemy pełne kilometry:

      $$
      3\ \text{km} + 0{,}04\ \text{km} = 3{,}04\ \text{km}
      $$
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
    explanation: |
      W skali powiększającej $5 : 1$ prawdziwa biedronka jest $5$ razy mniejsza niż na rysunku. Zamieniamy najpierw centymetry na milimetry:

      $$
      3{,}5\ \text{cm} = 35\ \text{mm}
      $$

      Dzielimy długość z rysunku przez $5$:

      $$
      35\ \text{mm} : 5 = 7\ \text{mm}
      $$
```

## Podsumowanie

- **Skala $1 : k$** oznacza, że $1\ \text{cm}$ na mapie odpowiada $k\ \text{cm}$ w rzeczywistości. Aby zamienić $\text{cm}$ na $\text{m}$, **odcinasz $2$ zera**; aby zamienić $\text{cm}$ na $\text{km}$, **odcinasz $5$ zer**.
- Zawsze najpierw przetłumacz skalę na zdanie typu „$1\ \text{cm}$ to $0{,}5\ \text{km}$” – potem z mapy w teren **mnożysz**, a z terenu na mapę **dzielisz**.
- Przy zamianie **wyrażeń dwumianowanych na ułamki dziesiętne** liczba miejsc po przecinku równa się liczbie zer w przeliczniku ($1\ \text{m} = 100\ \text{cm} \to 2$ miejsca; $1\ \text{km} = 1000\ \text{m} \to 3$ miejsca; $1\ \text{kg} = 1000\ \text{g} \to 3$ miejsca).
- Zawsze sprawdzaj wynik zdrowym rozsądkiem: $2{,}05\ \text{m}$ to $2\ \text{m}\ 5\ \text{cm}$, a $2{,}5\ \text{m}$ to $2\ \text{m}\ 50\ \text{cm}$!
