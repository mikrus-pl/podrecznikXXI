---
title: Skala i plan
requirements: ["kl4-6.2.11"]
minutes: 45
status: szkic
goals:
  - odczytasz, co oznacza skala pomniejszająca (np. 1:100) i powiększająca (np. 2:1),
  - obliczysz rzeczywistą długość przedmiotu na podstawie jego wymiaru na planie w skali,
  - obliczysz, jakiej długości odcinek narysować na planie, gdy znasz wymiar rzeczywisty.
keywords: [skala, plan, mapa, skala pomniejszająca, skala powiększająca, skala naturalna]
---

## Pokój na kartce i biedronka pod lupą

Hania chce urządzić na nowo swój pokój, który ma długość **4 m** i szerokość **3 m**. Oczywiście nie zmieści ścian na kartce z zeszytu! Musi narysować pokój dużo mniejszy, ale tak, żeby wszystko zachowało prawdziwe proporcje – biurko nie może być na rysunku większe od łóżka.

Tego samego dnia Bartek robi na przyrodę plakat o biedronce. Biedronka ma tylko **6 mm** długości – gdyby narysował ją w prawdziwych wymiarach, z tylnej ławki nikt nie zobaczyłby jej kropek. Bartek musi więc owada **powiększyć**.

I plan pokoju Hani, i rysunek biedronki Bartka potrzebują tej samej rzeczy: **skali**.

## Co oznaczają dwie liczby z dwukropkiem?

Skalę zapisujemy za pomocą dwóch liczb rozdzielonych dwukropkiem, na przykład **1 : 100** albo **5 : 1**. Kolejność liczb jest święta i nigdy się nie zmienia:

> **pierwsza liczba** dotyczy **rysunku (planu, mapy)** : **druga liczba** dotyczy **rzeczywistości**.

```steps
title: Trzy rodzaje skali – zobacz różnicę
steps:
  - icon: 🪞
    title: 'Skala 1 : 1 (naturalna)'
    text: '**1 cm na rysunku to 1 cm w rzeczywistości.** Rysunek ma dokładnie takie same wymiary jak prawdziwy przedmiot – tak powstaje na przykład odrysowana na kartce linijka albo dłoń.'
  - icon: 🏠
    title: 'Skala 1 : 100 (pomniejszająca)'
    text: '**1 cm na planie to 100 cm w rzeczywistości.** A przecież $100\text{ cm} = 1\text{ m}$! Rysunek jest **100 razy mniejszy** niż prawdziwy pokój. Każde $1\text{ m}$ pokoju rysujemy jako $1\text{ cm}$ na kartce.'
  - icon: 🐞
    title: 'Skala 2 : 1 albo 5 : 1 (powiększająca)'
    text: 'W skali **2 : 1** odcinek o długości **2 cm na rysunku to 1 cm w rzeczywistości**. Rysunek jest **2 razy większy** od oryginału! W skali **5 : 1** każdy wymiar na rysunku jest **5 razy większy** – biedronka długości $6\text{ mm}$ ma na plakacie $6\text{ mm} \cdot 5 = 30\text{ mm}$, czyli **$3\text{ cm}$**.'
done: Teraz już nie pomylę 1:2 z 2:1!
```

```callout
kind: definicja
title: Skala
text: '**Skala** mówi, ile razy wymiary na planie, rysunku lub mapie zostały pomniejszone albo powiększone w stosunku do rzeczywistości. Zapis $1 : 50$ oznacza pomniejszenie 50 razy, a zapis $3 : 1$ – powiększenie 3 razy.'
```

```callout
kind: uwaga
title: Nie myl kolejności liczb!
text: 'Skala **1 : 2** i skala **2 : 1** to dwie zupełnie różne rzeczy. W skali **1 : 2** rysunek jest 2 razy **mniejszy** od oryginału. W skali **2 : 1** rysunek jest 2 razy **większy** od oryginału.'
```

## Liczymy w dwie strony

Mając skalę, potrafimy odpowiedzieć na dwa pytania: „Jakie to jest w rzeczywistości?” oraz „Jakie to będzie na planie?”.

```scene
model: matematyka/skala-planu
title: Pokój Hani w skali
caption: Zmień skalę i patrz, jak ten sam pokój maleje na kartce. Kliknij ścianę, łóżko albo biurko, żeby przyłożyć linijkę.
height: 450
params: { skala: 100, mierz: dlugosc, kierunek: plan }
controls:
  - id: skala
    label: Skala
    type: choice
    value: 100
    options: [{ value: 50, label: '1 : 50' }, { value: 100, label: '1 : 100' }, { value: 200, label: '1 : 200' }]
  - id: mierz
    label: Mierzymy
    type: choice
    value: dlugosc
    options: [{ value: dlugosc, label: długość }, { value: szerokosc, label: szerokość }, { value: lozko, label: łóżko }, { value: biurko, label: biurko }]
  - id: kierunek
    label: Liczymy
    type: choice
    value: plan
    options: [{ value: plan, label: z planu → naprawdę }, { value: rzecz, label: naprawdę → na plan }]
steps:
  - title: Pokój na kartce
    text: 'Pokój Hani ma 4 m na 3 m. W skali **1 : 100** rysujemy go jako prostokąt **4 cm na 3 cm** – jedna kratka to 1 cm.'
    focus: pokoj
    state: { skala: 100, mierz: dlugosc, kierunek: plan }
  - title: 1 cm na planie = 1 m
    text: 'W skali 1 : 100 każdy centymetr na planie to 100 cm, czyli 1 m w pokoju. Linijka pokazuje 4 cm, więc ściana ma $4 \cdot 100 = 400$ cm = 4 m.'
    focus: legenda
    state: { skala: 100, mierz: dlugosc, kierunek: plan }
  - title: 'Skala 1 : 50 – większy rysunek'
    text: 'W skali **1 : 50** ten sam pokój jest dwa razy większy: $400 : 50 = 8$ cm na $300 : 50 = 6$ cm.'
    state: { skala: 50, mierz: szerokosc, kierunek: rzecz }
  - title: Łóżko na planie
    text: 'Łóżko ma 2 m, czyli 200 cm. W skali 1 : 50 dzielimy: $200 : 50 = 4$ cm na planie.'
    focus: lozko
    state: { skala: 50, mierz: lozko, kierunek: rzecz }
  - title: 'Skala 1 : 200 – jeszcze mniejszy'
    text: 'Im większa druga liczba skali, tym mniejszy rysunek. W skali 1 : 200 ściana 4 m to tylko $400 : 200 = 2$ cm.'
    state: { skala: 200, mierz: dlugosc, kierunek: rzecz }
  - title: Z planu do pokoju
    text: 'Na planie 1 : 100 biurko ma 1,2 cm. Prawdziwe biurko: $1{,}2 \cdot 100 = 120$ cm. Teraz Twoja kolej: zmieniaj skalę i mierz!'
    focus: biurko
    state: { skala: 100, mierz: biurko, kierunek: plan }
parts:
  - id: pokoj
    name: Plan pokoju
    text: 'Ściany pokoju 4 m × 3 m narysowane w skali. Kliknij ścianę, żeby przyłożyć do niej linijkę.'
  - id: lozko
    name: Łóżko
    text: Prawdziwe łóżko ma 2 m długości i 90 cm szerokości.
  - id: biurko
    name: Biurko
    text: Prawdziwe biurko ma 120 cm długości i 60 cm szerokości.
  - id: linijka
    name: Linijka
    text: 'Mierzy na planie, w centymetrach. Wynik mnożymy przez drugą liczbę skali – to długość naprawdę.'
  - id: legenda
    name: Co znaczy skala
    text: 'Skala 1 : 100 mówi: 1 cm na planie to 100 cm naprawdę. Pierwsza liczba – plan, druga – rzeczywistość.'
```

```steps
title: Jak obliczać długości w skali?
steps:
  - icon: 🗺️
    title: Z planu do rzeczywistości (skala pomniejszająca)
    text: 'Na planie mieszkania w skali **1 : 100** ściana ma długość **5 cm**. W rzeczywistości ściana jest $100$ razy dłuższa: $5\text{ cm} \cdot 100 = 500\text{ cm}$, czyli **$5\text{ m}$**.'
  - icon: ✏️
    title: Z rzeczywistości na plan (skala pomniejszająca)
    text: 'Łóżko Hani ma długość **2 m** ($200\text{ cm}$). Jak długie będzie na planie w skali **1 : 50**? Dzielimy wymiar rzeczywisty przez 50: $200\text{ cm} : 50 = \mathbf{4\text{ cm}}$.'
  - icon: 🔍
    title: Z rzeczywistości na rysunek (skala powiększająca)
    text: 'Mrówka ma długość **4 mm**. Rysujemy ją w skali **10 : 1** ($10$ razy większą): $4\text{ mm} \cdot 10 = 40\text{ mm}$, czyli **$4\text{ cm}$**.'
  - icon: 📐
    title: Z rysunku do rzeczywistości (skala powiększająca)
    text: 'Na ilustracji w skali **2 : 1** śrubka ma długość **6 cm**. Skoro rysunek jest 2 razy większy, to prawdziwa śrubka jest 2 razy krótsza: $6\text{ cm} : 2 = \mathbf{3\text{ cm}}$.'
done: Znam oba kierunki!
```

## Skala na mapach turystycznych

Na planach domów czy boisk spotkasz skale takie jak `1 : 50`, `1 : 100` albo `1 : 1000`. Na mapach miast i gór liczby są jeszcze większe, na przykład **1 : 100 000**.

```derivation
title: 'Przykład – Ile kilometrów to 1 cm na mapie w skali 1 : 100 000?'
intro: 'Zastosuj prosty dwustopniowy trik ze skreślaniem zer, aby szybko zamienić centymetry w terenie na kilometry.'
steps:
  - label: 'Krok 1 – Odczytujemy skalę w centymetrach'
    text: 'Skala $1 : 100\ 000$ mówi, że $1\text{ cm}$ na mapie to w terenie:'
    eq: '100\ 000\text{ cm}'
    op: 'Zamieniamy centymetry na metry (skreślamy $2$ zera)'
    why: 'Jeden metr ma $100\text{ cm}$, więc dzielenie przez $100$ ucina dwa zera na końcu liczby.'
  - label: 'Krok 2 – Wynik w metrach'
    eq: '1000\text{ m}'
    op: 'Zamieniamy metry na kilometry (skreślamy $3$ zera)'
    why: 'Jeden kilometr ma $1000\text{ m}$, więc dzielenie przez $1000$ ucina kolejne trzy zera.'
  - label: 'Krok 3 – Wynik w kilometrach'
    eq: '1\text{ km}'
result: 'Na mapie w skali **$1 : 100\ 000$** odcinek długości **$1\text{ cm}$** odpowiada dokładnie **$1\text{ km}$** w terenie.'
```

```callout
kind: wskazowka
title: Trik na zera przy mapach
text: 'Aby zamienić centymetry na metry, dzielimy przez 100 (ucinamy 2 zera). Aby zamienić centymetry od razu na kilometry, dzielimy przez $100\ 000$ (ucinamy 5 zer). Dlatego na mapie w skali **1 : 200 000** jeden centymetr odpowiada **2 km** w terenie!'
```

## Twoja kolej

```match
title: Połącz skalę z jej znaczeniem
pairs:
  - { left: '1 : 1', right: 'wymiary bez zmian (skala naturalna)' }
  - { left: '1 : 100', right: '1 cm na planie to 1 m w rzeczywistości' }
  - { left: '1 : 50', right: '1 cm na planie to 50 cm w rzeczywistości' }
  - { left: '2 : 1', right: 'rysunek jest 2 razy większy od oryginału' }
  - { left: '1 : 100 000', right: '1 cm na mapie to 1 km w terenie' }
```

```reveal
title: Zadanie 1 – pokój Hani
prompt: 'Pokój Hani ma wymiary 4 m na 3 m. Jakie wymiary będzie miał prostokąt przedstawiający ten pokój na planie w skali 1 : 100, a jakie w skali 1 : 50?'
hint: Najpierw zamień metry na centymetry ($4\text{ m} = 400\text{ cm}$, $3\text{ m} = 300\text{ cm}$), a potem podziel przez liczbę ze skali.
steps:
  - label: 'Krok 1 – Zamiana wymiarów pokoju na centymetry'
    text: 'Przed obliczeniami na planie zamieniamy metry na centymetry ($1\text{ m} = 100\text{ cm}$):'
    eq: '4\text{ m} = 400\text{ cm}'
    note: 'Tak samo szerokość: $3\text{ m} = 300\text{ cm}$.'
    op: 'Obliczamy wymiary w skali $1 : 100$ (dzielimy przez $100$)'
    why: 'Skala $1 : 100$ pomniejsza każdy wymiar $100$ razy.'
  - label: 'Krok 2 – Długość w skali 1 : 100'
    eq: '400\text{ cm} : 100 = 4\text{ cm}'
    op: 'Dzielimy szerokość przez $100$'
    why: 'Oba wymiary pokoju pomniejszamy w tej samej skali.'
  - label: 'Krok 3 – Szerokość w skali 1 : 100'
    eq: '300\text{ cm} : 100 = 3\text{ cm}'
  - label: 'Krok 4 – Długość w skali 1 : 50'
    text: 'W skali $1 : 50$ każdy wymiar dzielimy przez $50$:'
    eq: '400\text{ cm} : 50 = 8\text{ cm}'
    op: 'Dzielimy szerokość przez $50$'
    why: 'Dzięki temu otrzymujemy drugi bok prostokąta na większym planie.'
  - label: 'Krok 5 – Szerokość w skali 1 : 50'
    eq: '300\text{ cm} : 50 = 6\text{ cm}'
result: 'W skali **$1 : 100$** pokój będzie prostokątem **$4\text{ cm}$ na $3\text{ cm}$**, a w skali **$1 : 50$** – prostokątem **$8\text{ cm}$ na $6\text{ cm}$**.'
```

```reveal
title: Zadanie 2 – trasa na mapie
prompt: 'Na mapie turystycznej w skali 1 : 100 000 szlak od schroniska do punktu widokowego ma długość 7 cm. Ile kilometrów ma ten szlak w rzeczywistości?'
hint: Sprawdź, ilu kilometrom odpowiada 1 cm na tej mapie.
steps:
  - label: 'Krok 1 – Ile centymetrów w terenie to 1 cm na mapie?'
    eq: '100\ 000\text{ cm}'
    op: 'Zamieniamy centymetry na metry (dzielimy przez $100$)'
    why: 'Jeden metr ma $100\text{ cm}$, więc odcinamy dwa zera.'
  - label: 'Krok 2 – Zamiana na metry'
    eq: '1000\text{ m}'
    op: 'Zamieniamy metry na kilometry (dzielimy przez $1000$)'
    why: 'Jeden kilometr ma $1000\text{ m}$, więc odcinamy kolejne trzy zera.'
  - label: 'Krok 3 – Ile kilometrów odpowiada 1 cm na mapie?'
    eq: '1\text{ km}'
    op: 'Mnożymy przez długość szlaku na mapie ($7\text{ cm}$)'
    why: 'Skoro każdy $1\text{ cm}$ na mapie to $1\text{ km}$ w terenie, to $7\text{ cm}$ daje $7$ razy dłuższy odcinek.'
  - label: 'Krok 4 – Rzeczywista długość szlaku'
    eq: '7 \cdot 1\text{ km} = 7\text{ km}'
result: 'Szlak w rzeczywistości ma długość **$7\text{ km}$**.'
```

```reveal
title: Zadanie 3 – moneta pod lupą
prompt: 'Na rysunku w skali 3 : 1 średnica koła przedstawiającego guzik wynosi 6 cm. Jaką średnicę ma prawdziwy guzik?'
hint: 'Czy w skali 3 : 1 rysunek jest większy, czy mniejszy niż prawdziwy guzik?'
steps:
  - label: 'Krok 1 – Zmniejszamy wymiar z rysunku 3 razy'
    text: 'Skala $3 : 1$ powiększa $3$ razy, więc prawdziwy guzik jest $3$ razy mniejszy niż na rysunku:'
    eq: '6\text{ cm} : 3 = 2\text{ cm}'
    op: 'Możemy też zapisać wynik w milimetrach'
    why: 'Jeden centymetr to $10\text{ mm}$, więc średnicę guzika łatwo podać w milimetrach.'
  - label: 'Krok 2 – Zapis w milimetrach'
    eq: '2\text{ cm} = 20\text{ mm}'
result: 'Prawdziwy guzik ma średnicę **$2\text{ cm}$** (czyli **$20\text{ mm}$**).'
```

## Sprawdź się

```quiz
title: Skala i plan
questions:
  - question: 'Co oznacza skala 1 : 20?'
    options:
      - text: '1 cm na planie odpowiada 20 cm w rzeczywistości.'
        correct: true
      - text: '20 cm na planie odpowiada 1 cm w rzeczywistości.'
        feedback: Pierwsza liczba w skali zawsze dotyczy planu, a druga – rzeczywistości.
      - text: 'Rysunek jest 20 razy większy niż prawdziwy przedmiot.'
        feedback: 'Powiększenie 20 razy zapisalibyśmy jako 20 : 1.'
      - text: '1 cm na planie to 20 m w rzeczywistości.'
        feedback: W skali po obu stronach dwukropka obowiązują te same jednostki (cm do cm).
  - question: 'Odcinek długości 12 m narysowano na planie w skali 1 : 100. Jaką ma długość na planie?'
    options:
      - text: '12 cm'
        correct: true
      - text: '120 cm'
        feedback: '12 m to 1200 cm, a $1200 : 100 = 12$.'
      - text: '12 mm'
      - text: '1200 cm'
    explanation: 'W skali 1 : 100 każdy 1 m w rzeczywistości to 1 cm na planie, więc 12 m to 12 cm.'
  - question: 'Biedronkę o długości 5 mm narysowano w skali 4 : 1. Jaką długość ma na rysunku?'
    options:
      - text: '20 mm (czyli 2 cm)'
        correct: true
      - text: '9 mm'
        feedback: Skala mówi „ile razy większy”, a nie „o ile większy” – mnożymy, nie dodajemy.
      - text: '40 mm'
      - text: '5 mm'
  - question: 'Na planie w skali 1 : 50 długość klasy wynosi 16 cm. Ile metrów ma klasa w rzeczywistości?'
    options:
      - text: '8 m'
        correct: true
      - text: '80 m'
        feedback: '$16\text{ cm} \cdot 50 = 800\text{ cm}$, a $800\text{ cm}$ to $8\text{ m}$.'
      - text: '32 m'
      - text: '800 m'
    explanation: |
      W skali $1 : 50$ prawdziwa klasa jest $50$ razy dłuższa niż na planie:

      $$
      16\text{ cm} \cdot 50 = 800\text{ cm}
      $$

      Zamieniamy centymetry na metry (dzielimy przez $100$):

      $$
      800\text{ cm} = 8\text{ m}
      $$
  - question: Które z podanych skal są skalami powiększającymi?
    multiple: true
    options:
      - text: '2 : 1'
        correct: true
      - text: '10 : 1'
        correct: true
      - text: '1 : 5'
        feedback: 'Skala 1 : 5 zmniejsza 5 razy.'
      - text: '1 : 1'
        feedback: 'Skala 1 : 1 pozostawia wymiary bez zmian.'
```

## Podsumowanie

- Zapis skali ma zawsze stałą kolejność: **rysunek : rzeczywistość** (w tej samej jednostce).
- Skala **1 : 1** to skala naturalna, skale typu **1 : 50** czy **1 : 100** **pomniejszają**, a skale typu **2 : 1** czy **5 : 1** **powiększają**.
- Aby z wymiaru na planie w skali `1 : 100` otrzymać wymiar rzeczywisty, **mnożymy** przez 100. Aby przejść z rzeczywistości na plan, **dzielimy** przez 100.
- Przy mapach w skali `1 : 100 000` pamiętaj, że $100\ 000\text{ cm}$ to $1000\text{ m}$, czyli dokładnie **$1\text{ km}$**.
