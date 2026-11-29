---
title: 'Powtórka: czas i pieniądze'
requirements: []
minutes: 45
status: szkic
goals:
  - przypomnisz sobie wszystkie przeliczniki jednostek czasu i pieniędzy,
  - przećwiczysz obliczenia kalendarzowe, zegarowe oraz czytanie rozkładów jazdy,
  - połączysz umiejętność liczenia czasu i pieniędzy w zadaniach z życia codziennego.
keywords: [powtórka, czas, kalendarz, zegar, rozkład jazdy, złote i grosze, paragon, budżet]
---

## Mapa rozdziału

```steps
title: Co już potrafisz policzyć w rozdziale „Czas i pieniądze”?
steps:
  - icon: ✊
    text: '**Kalendarz i zegar**: kostki dłoni (31 i 30 dni), luty (28 lub 29 dni w roku przestępnym), zapis 24-godzinny, 1 h = 60 min = 3600 s.'
  - icon: 📅
    text: '**Obliczenia kalendarzowe**: skoki po 7 dni, przechodzenie przez koniec miesiąca, różnica między „za ile dni” a „od… do… włącznie” oraz odczytywanie wieków (2026 → XXI wiek).'
  - icon: 🦘
    text: '**Obliczenia zegarowe**: skok do pełnej godziny (np. $14:40 \to 15:00 \to 16:00 \to 16:15$), cofanie czasu i przechodzenie przez północ.'
  - icon: 🚌
    text: '**Rozkład jazdy i plan dnia**: odczytywanie kolumn dla dni roboczych i weekendów, sprawdzanie przypisów oraz zostawianie zapasu na przesiadkę.'
  - icon: 🪙
    text: '**Złote i grosze**: $1\text{ zł} = 100\text{ gr}$, pilnowanie zera po przecinku (`4,05 zł` a `4,50 zł`) i wydawanie reszty trikiem kasjera.'
  - icon: 🧾
    text: '**Paragon, ceny i budżet**: szacowanie w górę przy kasie, porównywanie cen jednostkowych (za 1 kg, 1 l, 1 szt.) oraz planowanie oszczędności.'
done: Czas na rozgrzewkę!
```

Najwięcej pułapek kryje się w rachunkach zegarowych, bo godzina ma 60, a nie 100 minut. Przypomnij sobie skoki na osi czasu.

```scene
model: matematyka/zegar-skoki
title: 'Przypomnij sobie w obrazie: skoki przez pełną godzinę'
caption: Suwak „Skoki” odsłania kolejne skoki, a zegar pokazuje, gdzie właśnie jesteśmy. Trójkąty pod osią (start i koniec) możesz przeciągać.
height: 440
params: { tryb: czas, od: '17:35', do: '19:20', wstecz: false, etap: 0 }
controls:
  - { id: etap, label: Skoki, type: slider, min: 0, max: 3, step: 1, value: 0 }
  - { id: wstecz, label: Cofaj od końca, type: toggle }
steps:
  - title: Spektakl na osi
    text: 'Spektakl zaczyna się o **17:35**, a kończy o **19:20**. Ile trwa? Nie odejmujemy „na skróty” – skaczemy po osi.'
    state: { od: '17:35', do: '19:20', wstecz: false, etap: 0 }
  - title: Do pełnej godziny
    text: 'Od 17:35 do 18:00 brakuje $60 - 35 = 25$ minut.'
    state: { od: '17:35', do: '19:20', wstecz: false, etap: 1 }
    focus: skok-do-pelnej
  - title: Godzina i ogonek
    text: 'Od 18:00 do 19:00 – **1 h**, od 19:00 do 19:20 – **20 min**. Razem $25 + 20 = 45$ minut i godzina: **1 h 45 min**, a nie „1 h 85 min”.'
    state: { od: '17:35', do: '19:20', wstecz: false, etap: 3 }
  - title: Cofamy czas
    text: 'Pociąg odjeżdża o **14:15**, dojście trwa 35 minut. Skaczemy wstecz: 15 minut do 14:00, potem jeszcze 20 minut. Wyjście najpóźniej o **13:40**.'
    state: { od: '13:40', do: '14:15', wstecz: true, etap: 3 }
parts:
  - id: start
    name: Start
    text: Początek wydarzenia. Przeciągnij trójkąt, żeby zmienić godzinę (co 5 minut).
  - id: koniec
    name: Koniec
    text: Koniec wydarzenia. Też możesz go przeciągać.
  - id: skok-do-pelnej
    name: Skok do pełnej godziny
    text: Tyle minut, ile brakuje do 60 – po nim zegar pokazuje pełną godzinę.
  - id: pelne-godziny
    name: Pełne godziny
    text: Całe godziny liczymy osobno – to najłatwiejszy skok.
  - id: ogonek
    name: Ogonek minut
    text: Minuty za ostatnią pełną godziną.
  - id: zegar
    name: Zegar
    text: Pokazuje, która jest godzina po kolejnych skokach.
  - id: wynik
    name: Suma skoków
    text: 'Godziny dodajemy osobno, minuty osobno. 60 minut zamieniamy na 1 h.'
```

## Słowniczek i przeliczniki

```flashcards
title: Najważniejsze pojęcia i przeliczniki
cards:
  - { front: 'rok przestępny', back: 'Rok mający 366 dni (luty ma 29 dni). Wypada co 4 lata – w latach podzielnych przez 4 (z wyjątkiem stuleci niepodzielnych przez 400).' }
  - { front: 'kwartał', back: '3 kolejne miesiące, czyli jedna czwarta roku. Rok ma 4 kwartały.' }
  - { front: 'kwadrans', back: '15 minut, czyli jedna czwarta godziny. Trzy kwadranse to 45 minut.' }
  - { front: '1 godzina w sekundach', back: '60 minut · 60 sekund = 3600 sekund.' }
  - { front: 'wiek z roku (np. 1410, 2000)', back: 'Gdy rok nie kończy się na 00, do liczby setek dodajemy 1 (1410 → XV wiek). Pełna setka kończy wiek (2000 → XX wiek).' }
  - { front: '1 zł w groszach', back: '1 zł = 100 gr. Zapis 7,08 zł oznacza 7 zł 8 gr = 708 gr.' }
  - { front: 'cena jednostkowa', back: 'Cena przeliczona na 1 kg, 1 litr albo 1 sztukę – pozwala uczciwie porównywać opakowania różnej wielkości.' }
  - { front: 'budżet', back: 'Plan przychodów, wydatków i oszczędności, w którym wydatki razem z oszczędnościami nie przekraczają przychodów.' }
```

## Rozgrzewka: połącz pary

```match
title: Czas i pieniądze – szybkie przeliczenia
pairs:
  - { left: '2 h 15 min', right: '135 min' }
  - { left: '3 min 20 s', right: '200 s' }
  - { left: 'za kwadrans dziewiąta wieczorem', right: '20:45' }
  - { left: '6 zł 4 gr', right: '6,04 zł' }
  - { left: '640 gr', right: '6,40 zł' }
  - { left: '250 g za 5,00 zł', right: '20,00 zł za 1 kg' }
```

## Zadania mieszane

```quiz
title: Powtórka – osiem pytań
questions:
  - question: 'Który z poniższych lat NIE jest rokiem przestępnym?'
    options:
      - text: '2026'
        correct: true
      - text: '2024'
        feedback: '2024 dzieli się bez reszty przez 4, więc był przestępny.'
      - text: '2028'
        feedback: '2028 dzieli się bez reszty przez 4.'
      - text: '2032'
        feedback: '2032 dzieli się bez reszty przez 4.'
    explanation: 'Rok 2026 nie dzieli się przez 4 bez reszty, więc ma 365 dni.'
  - question: 'Obóz sportowy trwał od 28 lipca do 4 sierpnia włącznie. Ile dni trwał obóz?'
    options:
      - text: '8 dni'
        correct: true
      - text: '7 dni'
        feedback: 'Lipiec ma 31 dni: 28, 29, 30, 31 lipca (4 dni) oraz 1, 2, 3, 4 sierpnia (4 dni).'
      - text: '9 dni'
      - text: '6 dni'
    explanation: 'W lipcu obóz trwał 4 dni ($31 - 28 + 1$), a w sierpniu 4 dni – razem 8 dni.'
  - question: 'Do którego wieku należą lata 1899 oraz 1900?'
    options:
      - text: 'oba należą do XIX wieku'
        correct: true
      - text: '1899 do XIX wieku, a 1900 już do XX wieku'
        feedback: 'Rok 1900 to ostatni rok dziewiętnastej setki – XX wiek zaczął się dopiero w 1901 roku!'
      - text: 'oba należą do XVIII wieku'
      - text: 'oba należą do XX wieku'
    explanation: 'XIX wiek obejmował lata od 1801 do 1900 włącznie.'
  - question: 'Spektakl w teatrze rozpoczął się o 17:35, a zakończył o 19:20. Ile czasu trwał?'
    options:
      - text: '1 h 45 min'
        correct: true
      - text: '1 h 55 min'
        feedback: 'Policz skokiem: $17:35 \to 18:00$ (25 min) + $18:00 \to 19:00$ (1 h) + $19:00 \to 19:20$ (20 min).'
      - text: '2 h 15 min'
      - text: '1 h 85 min'
        feedback: 'Godzina ma 60 minut – nie zapisujemy 85 minut.'
    explanation: '$25\text{ min} + 1\text{ h} + 20\text{ min} = 1\text{ h } 45\text{ min}$.'
  - question: 'Pociąg odjeżdża o 14:15. Dojście na dworzec z zapasem zajmuje 35 minut. O której najpóźniej trzeba wyjść z domu?'
    options:
      - text: '13:40'
        correct: true
      - text: '13:45'
        feedback: 'Od 13:45 do 14:15 jest tylko 30 minut.'
      - text: '13:30'
        feedback: 'Od 13:30 do 14:15 jest aż 45 minut.'
      - text: '14:50'
        feedback: 'Czas trzeba cofnąć przed odjazdem, a nie dodać!'
    explanation: 'Cofamy 15 minut do 14:00 i jeszcze 20 minut od pełnej godziny: $60 - 20 = 40 \to 13:40$.'
  - question: 'Jak zapisać kwotę „9 złotych 5 groszy” z użyciem przecinka?'
    options:
      - text: '9,05 zł'
        correct: true
      - text: '9,50 zł'
        feedback: '9,50 zł to 9 złotych i 50 groszy.'
      - text: '9,5 zł'
        feedback: '9,5 zł oznacza tyle samo co 9,50 zł.'
      - text: '90,5 zł'
  - question: 'Za zakupy na kwotę 23,65 zł płacisz banknotem 50 zł. Ile reszty otrzymasz?'
    options:
      - text: '26,35 zł'
        correct: true
      - text: '27,35 zł'
        feedback: 'Od 24,00 zł do 50,00 zł jest 26 zł, nie 27 zł!'
      - text: '26,45 zł'
        feedback: 'Od 65 gr do 100 gr brakuje 35 gr ($65 + 35 = 100$).'
      - text: '27,45 zł'
    explanation: 'Trik kasjera: $23{,}65 \to 24{,}00$ (+35 gr), $24{,}00 \to 50{,}00$ (+26 zł). Razem 26,35 zł.'
  - question: 'Zaznacz wszystkie zdania prawdziwe.'
    multiple: true
    options:
      - text: '1 godzina to dokładnie 3600 sekund.'
        correct: true
      - text: '4,5 zł to tyle samo co 4,50 zł.'
        correct: true
      - text: 'W roku zwykłym luty ma 29 dni.'
        feedback: 'W roku zwykłym luty ma 28 dni, a 29 dni ma tylko w roku przestępnym.'
      - text: '250 g jagód za 5,00 zł oznacza 20,00 zł za 1 kg.'
        correct: true
```

## Zadania z rozumowaniem

```reveal
title: Zadanie z rozumowaniem 1 – rodzinna wycieczka pociągiem
prompt: |
  Dwoje dorosłych i dwoje dzieci jedzie pociągiem na jednodniową wycieczkę. Bilet w jedną stronę dla dorosłego kosztuje 24,50 zł, a ulgowy dla dziecka – 15,40 zł. Pociąg do celu jedzie od 08:40 do 10:15, a powrotny odjeżdża o 16:50.

  1. Ile kosztują bilety całej rodziny w obie strony?
  2. Ile godzin i minut rodzina spędzi w odwiedzanym mieście między przyjazdem a odjazdem?
hint: 'W pierwszej części policz najpierw łączny koszt biletów w jedną stronę, a potem pomnóż przez 2. W drugiej części policz czas od 10:15 do 16:50.'
answer: |
  **1. Koszt biletów:**
  - Dwoje dorosłych w jedną stronę: $2 \cdot 24{,}50\text{ zł} = 49{,}00\text{ zł}$.
  - Dwoje dzieci w jedną stronę: $2 \cdot 15{,}40\text{ zł} = 30{,}80\text{ zł}$.
  - Cała rodzina w jedną stronę: $49{,}00 + 30{,}80 = 79{,}80\text{ zł}$.
  - W obie strony: $2 \cdot 79{,}80\text{ zł} = \mathbf{159{,}60\text{ zł}}$.

  **2. Czas spędzony w mieście:**
  Od 10:15 do 16:15 mija 6 godzin, a od 16:15 do 16:50 jeszcze 35 minut. Razem rodzina ma na zwiedzanie **6 godzin i 35 minut**.
```

```reveal
title: Zadanie z rozumowaniem 2 – luty w skarbonce
prompt: 'Każdego dnia lutego wrzucasz do skarbonki jedną monetę 2 zł i jedną monetę 50 gr. Ile pieniędzy uzbierasz przez cały luty w roku 2026, a ile w roku 2028? Wyjaśnij, skąd bierze się różnica.'
hint: 'Sprawdź najpierw, który z tych lat jest rokiem przestępnym! Codziennie odkładasz 2,50 zł.'
answer: |
  Codziennie odkładasz $2{,}50\text{ zł}$.
  - Rok **2026** jest zwykły, więc luty ma **28 dni**: $28 \cdot 2{,}50\text{ zł} = 28 \cdot 2\text{ zł} + 28 \cdot 0{,}50\text{ zł} = 56\text{ zł} + 14\text{ zł} = \mathbf{70{,}00\text{ zł}}$.
  - Rok **2028** dzieli się przez 4, więc jest **przestępny** i luty ma **29 dni**: $70{,}00\text{ zł} + 2{,}50\text{ zł} = \mathbf{72{,}50\text{ zł}}$.

  W 2028 roku uzbierasz o **2,50 zł więcej** dzięki dodatkowemu dniu 29 lutego!
```

## Podsumowanie

- **Kalendarz**: kostki dłoni (31/30 dni), luty (28 lub 29 dni w roku przestępnym), skoki po 7 dni i dokładna reguła wyznaczania wieku z roku.
- **Zegar**: 1 h = 60 min = 3600 s; czas trwania, dodawanie i cofanie czasu najlepiej liczyć metodą **skoku do pełnej godziny**.
- **Rozkład jazdy**: pilnujemy dnia tygodnia, przypisów w legendzie oraz zapasu czasu na dojście i przesiadkę.
- **Pieniądze**: 1 zł = 100 gr, zawsze dwie cyfry groszy po przecinku, a resztę łatwo wyliczyć metodą kasjera (dopełnianie w górę).
- **Mądre zakupy i budżet**: szacujemy rachunek w górę przy kasie, porównujemy ceny jednostkowe i najpierw odkładamy oszczędności do skarbonki.
