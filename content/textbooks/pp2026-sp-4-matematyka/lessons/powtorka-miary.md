---
title: 'Powtórka: długość i masa'
requirements: []
minutes: 45
status: szkic
goals:
  - przypomnisz sobie przedrostki oraz przeliczanie jednostek długości i masy,
  - utrwalisz obliczanie długości w skali pomniejszającej i powiększającej,
  - 'przećwiczysz zadania z życia codziennego: plany, przepisy i opłacalność zakupów.'
keywords: [powtórka, jednostki długości, jednostki masy, przedrostki, skala, plan, zakupy]
---

## Mapa rozdziału

```steps
title: Co już umiesz z rozdziału „Długość i masa”?
steps:
  - icon: 🔤
    text: '**Przedrostki**: **kilo** = $1000$, **deka** = $10$, **decy** = $\frac{1}{10}$, **centy** = $\frac{1}{100}$, **mili** = $\frac{1}{1000}$.'
  - icon: 📏
    text: '**Długość**: $1\text{ km} = 1000\text{ m}$, $1\text{ m} = 10\text{ dm}$, $1\text{ m} = 100\text{ cm}$, $1\text{ m} = 1000\text{ mm}$, $1\text{ dm} = 10\text{ cm}$, $1\text{ cm} = 10\text{ mm}$.'
  - icon: 🔄
    text: '**Przeliczanie**: z większej jednostki na mniejszą **mnożymy**, z mniejszej na większą **dzielimy**. Pilnujemy zer w wyrażeniach dwumianowanych ($3\text{ m } 5\text{ cm} = 305\text{ cm}$).'
  - icon: 🗺️
    text: '**Skala i plan**: zawsze **rysunek : rzeczywistość**. Skala $1 : 100$ pomniejsza 100 razy, a $2 : 1$ powiększa 2 razy.'
  - icon: ⚖️
    text: '**Masa i zakupy**: $1\text{ t} = 1000\text{ kg}$, $1\text{ kg} = 100\text{ dag}$, $1\text{ kg} = 1000\text{ g}$, $1\text{ dag} = 10\text{ g}$. Ceny porównujemy dla takiej samej masy!'
done: Czas na rozgrzewkę!
```

Wszystkie przeliczenia z tego rozdziału działają tak samo: wielkość leży w tablicy jednostek, a przesuwa się tylko przecinek. Przypomnij to sobie na przykładach z tej powtórki.

```scene
model: matematyka/tablica-jednostek
title: 'Przypomnij sobie w obrazie: tablica jednostek'
caption: Cyfry stoją w miejscu – to ciągle ta sama długość albo masa. Kliknij nazwę innej jednostki, a przecinek przeskoczy, puste miejsca wypełnią zera.
height: 450
params: { uklad: dlugosc }
controls:
  - { id: miarka, label: Pasek-linijka, type: toggle, value: true }
steps:
  - title: Na mniejszą – mnożymy
    text: '**3 dm** w milimetrach: przecinek skacze o dwie kolumny w prawo, dochodzą dwa zera. $3\text{ dm} = 30\text{ cm} = 300\text{ mm}$.'
    state: { uklad: dlugosc, zakres: dm-mm, wartosc: 3, w: dm, jednostka: mm, para: "" }
  - title: Zero w środku
    text: '$4\text{ m }6\text{ cm}$: szóstka stoi w kolumnie cm, a w kolumnie dm jest zero. To **406 cm**, nie 46 cm.'
    state: { uklad: dlugosc, zakres: m-cm, wartosc: 406, w: cm, jednostka: cm, para: m-cm }
  - title: Kilometry i metry
    text: '$2\text{ km }80\text{ m}$: między km a m są jeszcze kolumny setek i dziesiątek metrów. Setki metrów to zero – razem **2080 m**.'
    state: { uklad: dlugosc, zakres: km-m, wartosc: 2080, w: m, jednostka: m, para: km-m }
  - title: 'Pułapka w masie: dekagramy'
    text: '$3\text{ kg }4\text{ dag}$ w gramach: trójka stoi w kolumnie kg, czwórka – w kolumnie dag, czyli to 40 g, a nie 4 g. Razem **3040 g**.'
    state: { uklad: masa, zakres: kg-g, wartosc: 3040, w: g, jednostka: g, para: "" }
parts:
  - id: tablica
    name: Tablica jednostek
    text: 'Każda kolumna jest 10 razy większa od kolumny po prawej: skok o jedną kolumnę to $\cdot 10$ albo $: 10$.'
  - id: jednostka
    name: Jednostka odczytu
    text: Kliknij nazwę jednostki nad kolumną, żeby odczytać tę samą wielkość w innej jednostce.
  - id: przecinek
    name: Przecinek
    text: 'Na mniejszą jednostkę przecinek idzie w prawo (liczba rośnie), na większą – w lewo (liczba maleje).'
  - id: odczyt
    name: Odczyt
    text: 'Wyrażenie dwumianowane i ta sama wielkość w jednej jednostce.'
  - id: miarka
    name: Pasek-linijka
    text: Pokazuje wielkość jako całe jednostki i kawałek następnej podzielony na 10 części.
```

## Słowniczek

```flashcards
title: Najważniejsze pojęcia i przeliczniki
cards:
  - { front: 'przedrostek kilo', back: 'Oznacza 1000 razy więcej: 1 km = 1000 m, 1 kg = 1000 g.' }
  - { front: 'przedrostek deka', back: 'Oznacza 10 razy więcej: 1 dag = 10 g.' }
  - { front: 'przedrostek centy', back: 'Oznacza jedną setną część: 1 m = 100 cm.' }
  - { front: 'przedrostek mili', back: 'Oznacza jedną tysięczną część: 1 m = 1000 mm, 1 cm = 10 mm.' }
  - { front: '1 kg w dekagramach i gramach', back: '1 kg = 100 dag = 1000 g. Pół kilo to 50 dag (500 g), a ćwierć kilo to 25 dag (250 g).' }
  - { front: 'skala 1 : 100', back: 'Skala pomniejszająca 100 razy: 1 cm na planie to 100 cm = 1 m w rzeczywistości.' }
  - { front: 'skala 5 : 1', back: 'Skala powiększająca 5 razy: 5 cm na rysunku to 1 cm w rzeczywistości.' }
  - { front: 'masa netto', back: 'Masa samego produktu w środku, bez wagi słoika czy pudełka.' }
```

## Rozgrzewka: łączymy i porządkujemy

```match
title: Połącz zapisy o tej samej wartości
pairs:
  - { left: '4 m 6 cm', right: '406 cm' }
  - { left: '1/4 km', right: '250 m' }
  - { left: '2 kg 5 dag', right: '2050 g' }
  - { left: '1 cm w skali 1 : 50', right: '50 cm w rzeczywistości' }
  - { left: '4 t 30 kg', right: '4030 kg' }
```

```order
title: Od najmniejszej do największej masy
task: Ułóż podane masy w kolejności rosnącej.
items:
  - '95 g'
  - '12 dag'
  - '1/4 kg'
  - '750 g'
  - '1 kg 5 dag'
```

## Zadania mieszane

```quiz
title: Powtórka – osiem pytań
questions:
  - question: Ile milimetrów ma odcinek długości 3 dm?
    options:
      - text: '300 mm'
        correct: true
      - text: '30 mm'
        feedback: 30 to liczba centymetrów, a w każdym centymetrze jest jeszcze 10 mm.
      - text: '3000 mm'
        feedback: 3000 mm to aż 3 metry.
      - text: '3000 cm'
    explanation: |
      Najpierw zamieniamy decymetry na centymetry ($1\text{ dm} = 10\text{ cm}$):

      $$
      3\text{ dm} = 30\text{ cm}
      $$

      Następnie zamieniamy centymetry na milimetry ($1\text{ cm} = 10\text{ mm}$):

      $$
      30\text{ cm} = 300\text{ mm}
      $$
  - question: Który zapis jest równy 2 km 80 m?
    options:
      - text: '2080 m'
        correct: true
      - text: '280 m'
        feedback: 2 km to 2000 m, więc pamiętaj o zerze na miejscu setek!
      - text: '2800 m'
        feedback: 2800 m to 2 km 800 m.
      - text: '20 080 m'
  - question: 'Na planie boiska w skali 1 : 100 długość boiska wynosi 24 cm. Ile metrów ma boisko w rzeczywistości?'
    options:
      - text: '24 m'
        correct: true
      - text: '240 m'
        feedback: '$24\text{ cm} \cdot 100 = 2400\text{ cm}$, a $2400\text{ cm} = 24\text{ m}$.'
      - text: '2400 m'
      - text: '12 m'
  - question: 'Model ślimaka o długości 3 cm narysowano w skali 4 : 1. Jaką długość ma ślimak na rysunku?'
    options:
      - text: '12 cm'
        correct: true
      - text: '7 cm'
        feedback: 'Skala 4 : 1 powiększa 4 razy – mnożymy przez 4.'
      - text: '30 mm'
      - text: '12 mm'
  - question: Ile gramów to 3 kg 4 dag?
    options:
      - text: '3040 g'
        correct: true
      - text: '340 g'
        feedback: 3 kg to 3000 g!
      - text: '3400 g'
        feedback: 3400 g to 3 kg 40 dag.
      - text: '3004 g'
        feedback: 4 dag to 40 g, a nie 4 g.
    explanation: |
      Zamieniamy obie części osobno na gramy:

      $$
      3\text{ kg} = 3000\text{ g}
      $$

      $$
      4\text{ dag} = 40\text{ g}
      $$

      Dodajemy oba wyniki:

      $$
      3000\text{ g} + 40\text{ g} = 3040\text{ g}
      $$
  - question: Kilogram czereśni kosztuje 28 zł. Ile zapłacisz za 25 dag czereśni?
    options:
      - text: '7 zł'
        correct: true
      - text: '14 zł'
        feedback: 14 zł to cena za 50 dag (pół kilograma).
      - text: '4 zł'
      - text: '21 zł'
    explanation: |
      Sprawdzamy, jaką częścią kilograma jest $25\text{ dag}$ ($1\text{ kg} = 100\text{ dag}$):

      $$
      25\text{ dag} = \frac{1}{4}\text{ kg}
      $$

      Dzielimy cenę całego kilograma przez $4$:

      $$
      28\text{ zł} : 4 = 7\text{ zł}
      $$
  - question: Pusta ciężarówka waży 3 t 500 kg. Załadowano na nią 2500 kg cegieł. Ile ton waży teraz ciężarówka z ładunkiem?
    options:
      - text: '6 t'
        correct: true
      - text: '5 t'
        feedback: '$3500\text{ kg} + 2500\text{ kg} = 6000\text{ kg}$.'
      - text: '60 t'
      - text: '5 t 500 kg'
  - question: Zaznacz wszystkie zdania prawdziwe.
    multiple: true
    options:
      - text: 'W skali 1 : 50 odcinek długości 2 cm oznacza 1 m w rzeczywistości.'
        correct: true
      - text: '1/2 kg to tyle samo co 50 dag.'
        correct: true
      - text: 'Na mapie w skali 1 : 100 000 jeden centymetr odpowiada 1 km w terenie.'
        correct: true
      - text: 'Skala 1 : 10 powiększa obraz 10 razy.'
        feedback: 'Skala 1 : 10 pomniejsza 10 razy. Powiększa skala 10 : 1.'
```

## Zadania z rozumowaniem

```reveal
title: Zadanie z rozumowaniem 1 – czyja skala pomniejsza bardziej?
prompt: 'Dawid twierdzi, że plan pokoju w skali 1 : 50 będzie mniejszy niż plan tego samego pokoju w skali 1 : 100, „bo liczba 50 jest mniejsza niż 100”. Wyjaśnij spokojnie, gdzie Dawid popełnił błąd.'
hint: 'Policz, jak długa będzie ściana o długości 400 cm w obu skalach.'
intro: 'Liczba po dwukropku mówi, **ile razy zmniejszamy** rzeczywiste wymiary. Sprawdźmy to na ścianie o długości $400\text{ cm}$.'
steps:
  - label: 'Krok 1 – Długość ściany w skali $1 : 50$'
    text: 'W skali $1 : 50$ dzielimy rzeczywisty wymiar przez $50$.'
    eq: '400\text{ cm} : 50 = 8\text{ cm}'
    op: 'Obliczamy długość tej samej ściany w skali $1 : 100$'
    why: 'Porównanie dwóch konkretnych odcinków od razu pokaże, na którym planie rysunek jest większy.'
  - label: 'Krok 2 – Długość ściany w skali $1 : 100$'
    text: 'W skali $1 : 100$ dzielimy ten sam wymiar aż przez $100$.'
    eq: '400\text{ cm} : 100 = 4\text{ cm}'
    op: 'Porównujemy oba odcinki na planie'
    why: 'Im większa liczba po dwukropku, przez tym większą liczbę dzielimy – więc odcinek na kartce wychodzi krótszy.'
  - label: 'Krok 3 – Porównanie wyników'
    eq: '8\text{ cm} > 4\text{ cm}'
result: 'Dawid pomylił kierunek działania skali: **skala $1 : 100$ pomniejsza bardziej** (dzieli przez $100$), więc **plan w skali $1 : 50$ jest większy**.'
```

```reveal
title: Zadanie z rozumowaniem 2 – porównanie promocji
prompt: 'W sklepie sprzedają migdały w dwóch opakowaniach: torebka 250 g kosztuje 11 zł, a puszka 500 g kosztuje 23 zł. Które opakowanie bardziej się opłaca i ile zaoszczędzisz, kupując 1 kg migdałów w korzystniejszej opcji?'
hint: 'Policz, ile zapłacisz za 1 kg w pierwszym i w drugim wariancie.'
intro: 'Aby uczciwie porównać ceny, sprawdzamy koszt dokładnie **$1\text{ kg}$ ($1000\text{ g}$)** migdałów w obu wariantach.'
steps:
  - label: 'Krok 1 – Koszt $1\text{ kg}$ w torebkach po $250\text{ g}$'
    text: 'W $1000\text{ g}$ mieszczą się $4$ torebki po $250\text{ g}$ ($1000 : 250 = 4$).'
    eq: '4 \cdot 11\text{ zł} = 44\text{ zł}'
    op: 'Obliczamy koszt $1\text{ kg}$ w puszkach po $500\text{ g}$'
    why: 'Chcemy porównać obie oferty dla dokładnie takiej samej masy.'
  - label: 'Krok 2 – Koszt $1\text{ kg}$ w puszkach po $500\text{ g}$'
    text: 'W $1000\text{ g}$ mieszczą się $2$ puszki po $500\text{ g}$ ($1000 : 500 = 2$).'
    eq: '2 \cdot 23\text{ zł} = 46\text{ zł}'
    op: 'Porównujemy oba wydatki i obliczamy różnicę'
    why: 'Odejmowanie pokaże dokładnie, ile złotych zostanie w portfelu.'
  - label: 'Krok 3 – Oszczędność na $1\text{ kg}$'
    eq: '46\text{ zł} - 44\text{ zł} = 2\text{ zł}'
result: 'Bardziej opłaca się kupić **mniejsze torebki po $250\text{ g}$** – na jednym kilogramie zaoszczędzisz **$2\text{ zł}$**!'
```

## Podsumowanie

- Przedrostki **kilo** ($1000$), **deka** ($10$), **decy** ($\frac{1}{10}$), **centy** ($\frac{1}{100}$) i **mili** ($\frac{1}{1000}$) działają jak klucz do wszystkich jednostek miar.
- Przy zamianie jednostek pamiętaj: mniejsza jednostka to większa liczba (**mnożymy**), większa jednostka to mniejsza liczba (**dzielimy**).
- W skali pierwsza liczba zawsze oznacza wymiar **na rysunku**, a druga – **w rzeczywistości**.
- W codziennych zakupach sprawdzaj **masę netto** i porównuj ceny dla tej samej masy, np. za `1 kg`.
- Przed każdym pomiarem i obliczeniem oszacuj wynik – to najlepsza ochrona przed pomyłką!
