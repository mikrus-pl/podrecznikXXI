---
title: 'Projekt: plan naszej klasy w skali'
requirements: ["kl4-6.2.1", "kl4-6.2.11", "kl4-6.2.14", "kl4-6.p1.3"]
minutes: 90
status: szkic
goals:
  - oszacujesz i zmierzysz wymiary prawdziwego pomieszczenia oraz sprzętów,
  - dobierzesz odpowiednią skalę i przeliczysz wymiary na milimetry i centymetry z dokładnością do 1 mm,
  - wspólnie z grupą wykonasz czytelny plan klasy na kartce w kratkę albo w prostym narzędziu cyfrowym.
keywords: [projekt, plan klasy, skala, pomiar, szacowanie, dokładność do 1 mm, praca w grupie, narzędzia cyfrowe]
---

## Po co nam plan, zanim przestawimy ławki?

Klasa IVb dostała od rady rodziców miękki dywan i pufy do **kącika czytelniczego**. Antek, Nina, Igor i Klara chcą sprawdzić, w którym rogu sali kącik zmieści się najlepiej, tak aby nikt nie potykał się o krzesła i żeby drzwi otwierały się swobodnie.

Zamiast przesuwać ciężkie ławki na ślepo, czwórka przyjaciół postanowiła najpierw **zmierzyć salę i zrobić jej plan w skali**. Teraz pora na taki sam projekt w Waszej klasie – albo w pokoju w domu!

Zanim zmierzycie klasę, przypomnijcie sobie, jak działa skala – na planie pokoju Hani, który jest dokładnie dwa razy krótszy od sali IVb (4 m zamiast 8 m).

```scene
model: matematyka/skala-planu
title: 'Przypomnij sobie w obrazie: skala 1 : 50 i 1 : 100'
caption: Zmień skalę i patrz, jak ten sam pokój maleje na kartce. Kliknij ścianę, łóżko albo biurko, żeby przyłożyć linijkę.
height: 450
params: { skala: 50, mierz: dlugosc, kierunek: rzecz }
controls:
  - id: skala
    label: Skala
    type: choice
    value: 50
    options: [{ value: 50, label: '1 : 50' }, { value: 100, label: '1 : 100' }, { value: 200, label: '1 : 200' }]
  - id: mierz
    label: Mierzymy
    type: choice
    value: dlugosc
    options: [{ value: dlugosc, label: długość }, { value: szerokosc, label: szerokość }, { value: lozko, label: łóżko }, { value: biurko, label: biurko }]
  - id: kierunek
    label: Liczymy
    type: choice
    value: rzecz
    options: [{ value: rzecz, label: naprawdę → na plan }, { value: plan, label: z planu → naprawdę }]
steps:
  - title: 'Skala 1 : 50'
    text: 'Ściana pokoju ma **400 cm**. W skali 1 : 50 dzielimy przez 50: $400 : 50 = 8$ cm na planie. Sala IVb jest dwa razy dłuższa (800 cm), więc na jej planie wyjdzie $16$ cm.'
    state: { skala: 50, mierz: dlugosc, kierunek: rzecz }
  - title: 'Skala 1 : 100 – dwa razy mniej'
    text: 'Ta sama ściana w skali 1 : 100: $400 : 100 = 4$ cm. Druga liczba skali jest dwa razy większa, więc rysunek jest dwa razy mniejszy – sala IVb miałaby tylko 8 cm.'
    state: { skala: 100, mierz: dlugosc, kierunek: rzecz }
  - title: Dokładność do 1 mm
    text: 'Biurko ma **120 cm**, czyli 1200 mm. W skali 1 : 50: $1200 : 50 = 24$ mm, czyli 2,4 cm – tyle samo co ławka 120 cm w tabeli klasy IVb.'
    state: { skala: 50, mierz: biurko, kierunek: rzecz }
    focus: biurko
  - title: Z planu do pokoju
    text: 'Teraz odwrotnie: łóżko na planie 1 : 50 ma 4 cm. Mnożymy: $4 \cdot 50 = 200$ cm = 2 m. Tak samo Klara sprawdza szerokość przejścia na swoim planie.'
    state: { skala: 50, mierz: lozko, kierunek: plan }
    focus: lozko
parts:
  - id: pokoj
    name: Plan pokoju
    text: 'Ściany pokoju 4 m × 3 m narysowane w skali. Kliknij ścianę, żeby przyłożyć do niej linijkę.'
  - id: lozko
    name: Łóżko
    text: Łóżko ma naprawdę 2 m długości.
  - id: biurko
    name: Biurko
    text: Biurko ma naprawdę 120 cm długości.
  - id: linijka
    name: Linijka
    text: Mierzy wybrany element na planie – jedna kratka to 1 cm.
  - id: legenda
    name: Przeliczenie
    text: 'Z planu do rzeczywistości mnożymy przez drugą liczbę skali, z rzeczywistości na plan – dzielimy.'
```

## Pięć etapów projektu grupowego

Podzielcie się w grupie (3–4 osoby) rolami:
- **Mierniczy** – trzyma miarkę i pilnuje, by taśma była napięta prosto wzdłuż ściany.
- **Zapisujący** – wpisuje najpierw szacunek, a obok dokładny pomiar do tabeli.
- **Obliczeniowiec** – przelicza wymiary na wybraną skalę (i sprawdza wynik z kolegą albo w prostym narzędziu cyfrowym).
- **Kreślarz** – rysuje plan z dokładnością do **1 mm** i dba o legendę.

```steps
title: Jak stworzyć świetny plan klasy?
steps:
  - icon: 👀
    title: 'Etap 1: Najpierw oszacuj!'
    text: 'Zanim rozwiniecie miarkę, każdy zapisuje swój szacunek: ile metrów ma długość i szerokość klasy? Ile centymetrów ma ławka? Porównanie szacunku z pomiarem świetnie ćwiczy „oko matematyka”.'
  - icon: 📏
    title: 'Etap 2: Zmierz salę i meble'
    text: 'Zmierzcie miarką budowlaną lub krawiecką ściany, szerokość drzwi, tablicę, biurko, ławki, szafy oraz planowany dywan. Wyniki zapiszcie od razu w centymetrach, np. $800\text{ cm}$ i $600\text{ cm}$.'
  - icon: 🧮
    title: 'Etap 3: Wybierz skalę i przelicz wymiary'
    text: 'Sprawdźcie, co zmieści się na kartce A4 ($21\text{ cm}$ na $29\text{ cm}$). Dla klasy o długości $800\text{ cm}$ idealna jest skala **1 : 50** (ściana ma wtedy $16\text{ cm}$ – jest duża i wyraźna!) albo **1 : 100** ($8\text{ cm}$).'
  - icon: ✏️
    title: 'Etap 4: Narysuj plan (kartka albo aplikacja)'
    text: 'Narysujcie prostokąt sali, zaznaczcie okna, tablicę i łuk otwierania drzwi. Odcinki odmierzajcie linijką z dokładnością do **1 mm**. Meble możecie też wyciąć z kolorowego papieru w tej samej skali i przesuwać po planie!'
  - icon: 🎤
    title: 'Etap 5: Zaprezentuj i uzasadnij pomysł'
    text: 'Pokażcie gotowy plan pozostałym grupom. Opowiedzcie, dlaczego wybraliście taką skalę, gdzie stanął kącik czytelniczy i ile centymetrów przejścia zostało między ławkami.'
done: Możemy zaczynać pomiary!
```

```callout
kind: wskazowka
title: Kratki w zeszycie to Twój sprzymierzeniec
text: 'Standardowa kratka w zeszycie ma bok **5 mm**. W skali **1 : 50** jedna kratka ($5\text{ mm}$) daje w rzeczywistości $5\text{ mm} \cdot 50 = 250\text{ mm}$, czyli dokładnie **$25\text{ cm}$**, a dwie kratki ($1\text{ cm}$) to **$50\text{ cm}$** (pół metra)!'
```

## Przykładowe pomiary klasy IVb (skala 1 : 50)

Zobacz, jak grupa Antka i Niny przeliczyła pomiary na skalę **1 : 50**. Gdy wynik w centymetrach nie dzielił się równo, zamieniali najpierw centymetry na **milimetry**, a dopiero potem dzielili przez 50! Zauważ, jak czysto wszystko wyszło:

| Element klasy | Szacunek | Pomiar rzeczywisty | Zamiana na mm | Wymiar na planie (1 : 50) |
|---|---|---|---|---|
| Długość sali | 7 m | 8 m (800 cm) | 8000 mm | **160 mm** (16 cm) |
| Szerokość sali | 5 m | 6 m (600 cm) | 6000 mm | **120 mm** (12 cm) |
| Tablica szkolna | 3 m | 300 cm | 3000 mm | **60 mm** (6 cm) |
| Szerokość drzwi | 1 m | 90 cm | 900 mm | **18 mm** (1 cm 8 mm) |
| Biurko nauczyciela | 150 cm × 70 cm | 140 cm × 70 cm | 1400 mm × 700 mm | **28 mm × 14 mm** |
| Ławka dwuosobowa | 120 cm × 60 cm | 120 cm × 50 cm | 1200 mm × 500 mm | **24 mm × 10 mm** |
| Szafa z pomocami | 100 cm × 50 cm | 100 cm × 50 cm | 1000 mm × 500 mm | **20 mm × 10 mm** |
| Dywan do kącika | 2 m × 2 m | 200 cm × 150 cm | 2000 mm × 1500 mm | **40 mm × 30 mm** |

```callout
kind: uwaga
title: Nie zapomnij o przejściach i otwieraniu drzwi!
text: 'Na planie łatwo upchnąć meble ścianka przy ściance. Pamiętaj jednak, że między rzędami ławek powinno zostać co najmniej **60–80 cm** przejścia, a przed drzwiami musi być wolny kwadrat o boku równym szerokości skrzydła drzwi (np. 90 cm), żeby dało się je otworzyć!'
```

## Wersja cyfrowa – sprawdź i narysuj na ekranie

Projekt możecie wykonać tradycyjnie na kartce w kratkę, ale możecie też sięgnąć po **proste narzędzia cyfrowe**:
- **Przelicznik jednostek lub arkusz kalkulacyjny** – wpisujesz wymiary w centymetrach, a narzędzie błyskawicznie przelicza je na milimetry w wybranej skali. Pamiętaj tylko, aby co najmniej dwa wyniki sprawdzić samodzielnie w pamięci i upewnić się, że nie ma literówki!
- **Aplikacja z siatką geometryczną (np. GeoGebra albo prosty edytor planów pomieszczeń)** – pozwala ustawić siatkę co 1 cm lub 5 mm, narysować prostokąty o dokładnych bokach i przesuwać meble jednym ruchem myszki bez użycia gumki.

## Modelowe obliczenia – sprawdź, czy dasz radę

```reveal
title: Zadanie projektowe 1 – czy zmieści się regał?
prompt: 'W klasie IVb wzdłuż tylnej ściany (600 cm) stoją dwie szafy (każda o szerokości 100 cm) oraz dywan do kącika czytelniczego (szerokość 200 cm). Grupa chce dostawić tam jeszcze regał na książki o szerokości 150 cm. Ile centymetrów wolnego miejsca zostanie przy tej ścianie i ile milimetrów zajmie ten wolny fragment na planie w skali 1 : 50?'
hint: 'Zsumuj szerokości wszystkich mebli, odejmij od 600 cm, a resztę zamień na milimetry i podziel przez 50.'
steps:
  - label: 'Krok 1 – Łączna szerokość mebli i dywanu'
    text: 'Dodajemy szerokości dwóch szaf, dywanu i nowego regału.'
    eq: '100\text{ cm} + 100\text{ cm} + 200\text{ cm} + 150\text{ cm} = 550\text{ cm}'
    op: 'Odejmujemy tę sumę od całej długości ściany ($600\text{ cm}$)'
    why: 'Sprawdzamy, ile wolnego miejsca zostanie przy tylnej ścianie.'
  - label: 'Krok 2 – Wolne miejsce w rzeczywistości'
    eq: '600\text{ cm} - 550\text{ cm} = 50\text{ cm}'
    op: 'Zamieniamy wynik na milimetry (mnożymy przez $10$)'
    why: 'W zadaniu pytamy o długość na planie w milimetrach, a w milimetrach łatwo podzielimy liczbę przez $50$.'
  - label: 'Krok 3 – Zamiana na milimetry'
    eq: '50\text{ cm} = 500\text{ mm}'
    op: 'Dzielimy przez $50$, ponieważ plan rysujemy w skali $1 : 50$'
    why: 'Skala $1 : 50$ pomniejsza każdy wymiar rzeczywisty dokładnie $50$ razy.'
  - label: 'Krok 4 – Szerokość wolnego miejsca na planie'
    eq: '500\text{ mm} : 50 = 10\text{ mm}'
    note: '$10\text{ mm}$ to dokładnie $1\text{ cm}$ (dwie kratki w zeszycie).'
result: 'Przy ścianie zostanie **$50\text{ cm}$** wolnego miejsca, a na planie w skali $1 : 50$ zajmie ono **$10\text{ mm}$ ($1\text{ cm}$)**.'
```

```reveal
title: 'Zadanie projektowe 2 – skala 1 : 100 zamiast 1 : 50'
prompt: 'Igor zaproponował, żeby narysować tę samą klasę (800 cm na 600 cm) w skali 1 : 100. Jakie wymiary na takim planie miałaby ławka dwuosobowa (120 cm na 50 cm)? Dlaczego grupa uznała, że skala 1 : 50 będzie wygodniejsza do rysowania?'
hint: 'Zamień wymiary ławki na milimetry i podziel przez 100.'
steps:
  - label: 'Krok 1 – Wymiary ławki w milimetrach'
    text: 'Zamieniamy centymetry na milimetry ($1\text{ cm} = 10\text{ mm}$), aby wynik od razu wyszedł w pełnych milimetrach.'
    eq: '120\text{ cm} = 1200\text{ mm} \quad \text{oraz} \quad 50\text{ cm} = 500\text{ mm}'
    op: 'Dzielimy długość ławki przez $100$ (skala $1 : 100$)'
    why: 'Skala $1 : 100$ pomniejsza każdy wymiar ławki dokładnie $100$ razy.'
  - label: 'Krok 2 – Długość ławki na planie $1 : 100$'
    eq: '1200\text{ mm} : 100 = 12\text{ mm}'
    op: 'Obliczamy szerokość ławki w tej samej skali'
    why: 'Do narysowania prostokąta potrzebujemy obu jego wymiarów.'
  - label: 'Krok 3 – Szerokość ławki na planie $1 : 100$'
    eq: '500\text{ mm} : 100 = 5\text{ mm}'
    note: '$5\text{ mm}$ to zaledwie jedna kratka szerokości – taki prostokąt trudno wyciąć i czytelnie podpisać.'
result: 'W skali $1 : 100$ ławka miałaby zaledwie **$12\text{ mm}$ na $5\text{ mm}$**. Skala **$1 : 50$** (ławka $24\text{ mm}$ na $10\text{ mm}$) okazała się dwa razy większa i dużo wygodniejsza do dokładnego rysowania.'
```

```reveal
title: Zadanie projektowe 3 – sprawdzamy szerokość przejścia
prompt: 'Na gotowym planie klasy w skali 1 : 50 Klara zmierzyła linijką odstęp między dwoma rzędami ławek. Wyszło jej dokładnie 1 cm i 4 mm. Ile centymetrów ma to przejście w prawdziwej sali? Czy zmieści się nim bezpiecznie uczeń z plecakiem (potrzeba co najmniej 60 cm)?'
hint: 'Zamień 1 cm 4 mm na milimetry i pomnóż przez 50.'
steps:
  - label: 'Krok 1 – Zamiana pomiaru z planu na milimetry'
    text: 'Zamieniamy wyrażenie dwumianowane na jedną jednostkę ($1\text{ cm} = 10\text{ mm}$).'
    eq: '1\text{ cm }4\text{ mm} = 14\text{ mm}'
    op: 'Mnożymy przez $50$, aby przejść z planu do prawdziwej sali'
    why: 'Skala $1 : 50$ oznacza, że w rzeczywistości wszystko jest $50$ razy większe niż na rysunku.'
  - label: 'Krok 2 – Szerokość przejścia w milimetrach'
    eq: '14\text{ mm} \cdot 50 = 700\text{ mm}'
    op: 'Zamieniamy milimetry na centymetry (dzielimy przez $10$)'
    why: 'Pytanie prosi o wynik w centymetrach, co pozwoli od razu porównać go z wymaganymi $60\text{ cm}$.'
  - label: 'Krok 3 – Szerokość przejścia w centymetrach'
    eq: '700\text{ mm} = 70\text{ cm}'
    note: 'Ponieważ $70\text{ cm} > 60\text{ cm}$, uczeń z plecakiem przejdzie bez problemu.'
result: 'Przejście ma w rzeczywistości **$70\text{ cm}$** – jest wygodne i bezpieczne!'
```

## Sprawdź się przed prezentacją planu

```quiz
title: Kontrola projektanta
questions:
  - question: Która skala da na kartce A4 większy i dokładniejszy plan sali o długości 8 m?
    options:
      - text: '1 : 50'
        correct: true
      - text: '1 : 100'
        feedback: 'W skali 1 : 100 sala ma długość 8 cm, a w skali 1 : 50 aż 16 cm – łatwiej narysować szczegóły.'
      - text: '1 : 200'
        feedback: 'W skali 1 : 200 cała klasa miałaby zaledwie 4 cm długości!'
      - text: '1 : 10'
        feedback: 'W skali 1 : 10 sala miałaby 80 cm długości – nie zmieściłaby się na kartce A4.'
  - question: 'Na planie w skali 1 : 50 szafka ma długość 18 mm. Ile centymetrów ma prawdziwa szafka?'
    options:
      - text: '90 cm'
        correct: true
      - text: '900 cm'
        feedback: '$18\text{ mm} \cdot 50 = 900\text{ mm}$, a $900\text{ mm}$ to $90\text{ cm}$, nie $900\text{ cm}$.'
      - text: '36 cm'
      - text: '9 cm'
    explanation: |
      Mnożymy wymiar z planu przez $50$:

      $$
      18\text{ mm} \cdot 50 = 900\text{ mm}
      $$

      Zamieniamy milimetry na centymetry ($10\text{ mm} = 1\text{ cm}$):

      $$
      900\text{ mm} = 90\text{ cm}
      $$
  - question: 'Jedna kratka w zeszycie ma 5 mm. Ile centymetrów w rzeczywistości oznacza 1 kratka na planie w skali 1 : 50?'
    options:
      - text: '25 cm'
        correct: true
      - text: '50 cm'
        feedback: 50 cm to dwie kratki (1 cm).
      - text: '5 cm'
      - text: '250 cm'
        feedback: 250 mm to 25 cm, a nie 250 cm.
  - question: Co MUSI znaleźć się na dobrze przygotowanym planie klasy? Zaznacz wszystkie właściwe elementy.
    multiple: true
    options:
      - text: 'Zapisana skala planu (np. 1 : 50).'
        correct: true
      - text: Podpisy lub legenda oznaczająca meble, drzwi i okna.
        correct: true
      - text: Wymiary narysowane w tej samej skali dla wszystkich elementów.
        correct: true
      - text: Wyłącznie wymiary oszacowane „na oko”, bez żadnego mierzenia.
        feedback: Szacowanie pomaga na początku, ale prawdziwy plan opiera się na dokładnych pomiarach.
```

## Podsumowanie

- Przed zmierzeniem sali i mebli warto **oszacować** ich wymiary, a potem porównać szacunek z prawdziwym wynikiem.
- Dobrą skalę dobieramy tak, aby plan zmieścił się na kartce i jednocześnie pozwalał wyraźnie narysować meble (dla sali szkolnej świetnie sprawdza się **1 : 50**).
- Zamiana wymiarów rzeczywistych na milimetry pozwala dokładnie przeliczać i rysować odcinki z dokładnością do **1 mm**.
- Przelicznik jednostek albo prosta aplikacja z siatką ułatwiają sprawdzanie wyników i testowanie różnych ustawień mebli.
