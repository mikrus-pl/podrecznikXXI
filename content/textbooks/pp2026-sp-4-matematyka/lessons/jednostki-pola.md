---
title: 'Centymetr kwadratowy i metr kwadratowy'
requirements: ["kl4-6.2.4"]
minutes: 45
status: szkic
goals:
  - poznasz podstawowe jednostki pola (mm², cm², dm², m²) i dopasujesz je do przedmiotów z codziennego życia,
  - zrozumiesz, dlaczego 1 m² to aż 10 000 cm², a 1 cm² to 100 mm²,
  - przeliczysz proste jednostki pola w pamięci i na rysunku.
keywords: [jednostki pola, centymetr kwadratowy, metr kwadratowy, decymetr kwadratowy, milimetr kwadratowy]
---

## Dlaczego „30 kratek” nie wystarczy?

Lena chce kupić matę na biurko i dzwoni do taty, który jest w sklepie. Gdyby powiedziała: „Tato, moje biurko ma pole równe 200 płytek”, tata od razu zapytałby: „Ale jakich płytek? Małych kratek z zeszytu czy wielkich kafli podłogowych?”.

Dlatego na całym świecie umówiono się na **wspólne kwadraty jednostkowe**. Ich boki mają znane już długości: $1\text{ mm}$, $1\text{ cm}$, $1\text{ dm}$ albo $1\text{ m}$. Mała dwójka w prawym górnym rogu (na przykład $\text{cm}^2$) przypomina, że mierzymy **kwadratem** – mamy dwa wymiary: długość i szerokość!

## Poznaj cztery jednostki pola

| jednostka | nazwa | jak wygląda ten kwadrat? | co w tym rozmiarze spotkasz na co dzień? |
|---|---|---|---|
| $1\text{ mm}^2$ | milimetr kwadratowy | kwadrat o boku $1\text{ mm}$ | łepek małej szpilki, ziarenko maku |
| $1\text{ cm}^2$ | centymetr kwadratowy | kwadrat o boku $1\text{ cm}$ | paznokieć kciuka, mały guzik, klawisz na pilocie |
| $1\text{ dm}^2$ | decymetr kwadratowy | kwadrat o boku $1\text{ dm} = 10\text{ cm}$ | podstawka pod kubek, otwarta dłoń |
| $1\text{ m}^2$ | metr kwadratowy | kwadrat o boku $1\text{ m} = 100\text{ cm}$ | blat stołu, mały dywanik, miejsce dla $4$ stojących osób |

```callout
kind: ciekawostka
title: Centymetr kwadratowy w Twoim zeszycie
text: 'Jedna kratka w typowym zeszycie do matematyki ma bok równy pół centymetra ($0{,}5\text{ cm}$). Dlatego **jedna kratka to NIE jest $1\text{ cm}^2$**! Aby otrzymać kwadrat o boku $1\text{ cm}$, musisz połączyć **2 kratki w prawo i 2 kratki w dół**, czyli razem **4 kratki zeszytu = $1\text{ cm}^2$**.'
```

A czym mierzy się bardzo duże powierzchnie, na przykład pola uprawne, lasy albo całe miasta? Do tego służą jeszcze większe kwadraty:

- **ar** ($1\text{ a}$) – kwadrat o boku $10\text{ m}$ (wielkość niedużego ogródka),
- **hektar** ($1\text{ ha}$) – kwadrat o boku $100\text{ m}$ (trochę więcej niż pełnowymiarowe boisko piłkarskie),
- **kilometr kwadratowy** ($1\text{ km}^2$) – kwadrat o boku $1\text{ km}$ (powierzchnia dzielnic, jezior i krajów).

## Wielka zagadka: ile cm² mieści się w 1 m²?

Tu kryje się najczęstsza pułapka w całej geometrii! Wiele osób myśli: „Skoro $1\text{ m} = 100\text{ cm}$, to pewnie $1\text{ m}^2 = 100\text{ cm}^2$”. Sprawdźmy na wyobraźni, czy to prawda!

```scene
model: matematyka/metr-kwadratowy
title: Ile cm² mieści się w 1 m²?
caption: Dokładaj paski po 100 cm², zajrzyj pod lupę i przełącz kratkę na decymetry.
height: 460
controls:
  - { id: paski, label: Ułożone paski, type: slider, min: 0, max: 100, value: 0 }
  - id: jednostka
    label: Kratka
    type: choice
    options: [{ value: cm, label: 1 cm² }, { value: dm, label: 1 dm² }]
  - { id: lupa, label: Lupa, type: toggle }
steps:
  - title: Metr na metr
    text: 'To kwadrat o boku $1\text{ m}$, czyli $100\text{ cm}$ szerokości i $100\text{ cm}$ wysokości. Cienkie linie dzielą go na kratki $1\text{ cm}^2$.'
    state: { paski: 0, jednostka: cm, lupa: false, decymetr: false, mm: false }
  - title: Pod lupą
    text: 'Lupa powiększa róg kwadratu. Każdy kwadracik ma bok $1\text{ cm}$, czyli pole $1\text{ cm}^2$.'
    state: { paski: 0, jednostka: cm, lupa: true, decymetr: false, mm: false }
  - title: Pierwszy pasek
    text: 'Wzdłuż dolnego boku układamy pierwszy pasek. Mieści się w nim **100** kwadracików, czyli $100\text{ cm}^2$.'
    state: { paski: 1, jednostka: cm, lupa: true, decymetr: false, mm: false }
  - title: Dziesięć pasków
    text: 'Dziesięć pasków to $10 \cdot 100 = 1000\text{ cm}^2$. Fioletowy kwadrat $10\text{ cm} \times 10\text{ cm}$ to $1\text{ dm}^2 = 100\text{ cm}^2$.'
    state: { paski: 10, jednostka: cm, lupa: false, decymetr: true, mm: false }
  - title: Aż do górnej krawędzi
    text: 'Wysokość też ma $100\text{ cm}$, więc zmieści się **100 pasków**. Patrz, jak rośnie licznik.'
    state: { paski: 100, jednostka: cm, lupa: false, decymetr: false, mm: false }
  - title: Dziesięć tysięcy
    text: '$100$ pasków po $100$ kwadracików: $100 \cdot 100 = 10\,000$. Zatem $1\text{ m}^2 = 10\,000\text{ cm}^2$.'
    focus: licznik
    state: { paski: 100, jednostka: cm, lupa: false, decymetr: false, mm: false }
  - title: Kratka decymetrowa
    text: 'Zmieniamy kratkę na $1\text{ dm}^2$. W metrze mieści się $10 \cdot 10 = 100$ takich kratek: $1\text{ m}^2 = 100\text{ dm}^2$.'
    state: { paski: 100, jednostka: dm, lupa: false, decymetr: false, mm: false }
  - title: Jeszcze mniejsze kratki
    text: 'W lupie kwadracik $1\text{ cm}^2$ dzielimy na milimetry: $10 \cdot 10 = 100$, więc $1\text{ cm}^2 = 100\text{ mm}^2$.'
    state: { paski: 2, jednostka: cm, lupa: true, decymetr: false, mm: true }
parts:
  - id: kwadrat-metr
    name: Metr kwadratowy
    text: 'Kwadrat o boku $1\text{ m}$. Jego pole to $1\text{ m}^2$.'
  - id: bok
    name: Bok 1 m
    text: '$1\text{ m} = 10\text{ dm}$, czyli $100\text{ cm}$ – tyle kratek mieści się wzdłuż każdego boku.'
  - id: pasek
    name: Pasek 1 cm × 100 cm
    text: 'Jeden rząd kwadracików wzdłuż boku: **100** kratek, czyli $100\text{ cm}^2$.'
  - id: decymetr
    name: Decymetr kwadratowy
    text: 'Kwadrat $10\text{ cm} \times 10\text{ cm}$: $10 \cdot 10 = 100\text{ cm}^2$.'
  - id: licznik
    name: Licznik
    text: 'Paski razy 100 – tyle centymetrów kwadratowych już ułożono.'
  - id: lupa
    name: Lupa
    text: 'Powiększony róg: pojedynczy kwadracik ma bok $1\text{ cm}$ i pole $1\text{ cm}^2$.'
```

```steps
title: Wypełniamy kwadrat 1 m × 1 m centymetrami kwadratowymi
steps:
  - icon: 📏
    text: 'Narysuj na podłodze duży kwadrat o boku $1\text{ m}$, czyli $100\text{ cm}$ szerokości i $100\text{ cm}$ wysokości.'
  - icon: ➡️
    text: 'Wzdłuż dolnej krawędzi ułóż pierwszy pasek małych kwadracików $1\text{ cm}^2$. Zmieści się ich dokładnie **$100$**.'
  - icon: ⬆️
    text: 'Ile takich pasków ułożysz jeden nad drugim aż do górnej krawędzi? Skoro wysokość też wynosi $100\text{ cm}$, zmieści się **$100$ pasków**!'
  - icon: 🧮
    text: 'Liczymy wszystkie kwadraciki: $100$ pasków po $100$ kwadracików daje $100 \cdot 100 = 10\,000$.'
  - title: Odkrycie
    text: 'W jednym metrze kwadratowym mieści się aż **$10\,000$ centymetrów kwadratowych**! Zapisujemy: $1\text{ m}^2 = 10\,000\text{ cm}^2$.'
done: Teraz to widzę!
```

```callout
kind: uwaga
title: Nie daj się nabrać na setkę!
text: 'Przy jednostkach **długości** zamiana metrów na centymetry mnoży przez $100$, bo idziemy tylko w jednym kierunku. Przy jednostkach **pola** zamieniamy oba wymiary (długość i szerokość), więc mnożymy przez $100 \cdot 100 = 10\,000$!'
```

Dokładnie ta sama zasada działa dla pozostałych sąsiednich jednostek pola – wystarczy zamienić oba boki kwadratu i je przez siebie pomnożyć:

```derivation
title: 'Skąd biorą się przeliczniki jednostek pola?'
intro: 'W każdym kwadracie jednostkowym zamieniamy oba boki na mniejszą jednostkę i mnożymy długość przez szerokość.'
steps:
  - label: 'Centymetr kwadratowy na milimetry kwadratowe'
    eq: '1\text{ cm}^2 = 1\text{ cm} \cdot 1\text{ cm}'
    op: 'Zamieniamy $1\text{ cm}$ na $10\text{ mm}$ na obu bokach'
    why: 'Wzdłuż każdego boku mieści się $10$ milimetrów, czyli $10$ rzędów po $10$ kwadracików.'
  - eq: '10\text{ mm} \cdot 10\text{ mm}'
    op: 'Mnożymy $10 \cdot 10$'
    why: 'Otrzymujemy łączną liczbę kwadracików o boku $1\text{ mm}$.'
  - eq: '100\text{ mm}^2'
  - label: 'Decymetr kwadratowy na centymetry kwadratowe'
    eq: '1\text{ dm}^2 = 1\text{ dm} \cdot 1\text{ dm}'
    op: 'Zamieniamy $1\text{ dm}$ na $10\text{ cm}$'
    why: 'Każdy bok ma długość $10\text{ cm}$.'
  - eq: '10\text{ cm} \cdot 10\text{ cm}'
    op: 'Mnożymy $10 \cdot 10$'
    why: 'W kwadracie mieści się $10$ rzędów po $10$ kwadracików $1\text{ cm}^2$.'
  - eq: '100\text{ cm}^2'
  - label: 'Metr kwadratowy na decymetry kwadratowe'
    eq: '1\text{ m}^2 = 1\text{ m} \cdot 1\text{ m}'
    op: 'Zamieniamy $1\text{ m}$ na $10\text{ dm}$'
    why: 'Jeden metr to dokładnie $10$ decymetrów.'
  - eq: '10\text{ dm} \cdot 10\text{ dm}'
    op: 'Mnożymy $10 \cdot 10$'
    why: 'Liczymy wszystkie kwadraty $1\text{ dm}^2$ mieszczące się w $1\text{ m}^2$.'
  - eq: '100\text{ dm}^2'
  - label: 'Metr kwadratowy na centymetry kwadratowe'
    eq: '1\text{ m}^2 = 1\text{ m} \cdot 1\text{ m}'
    op: 'Zamieniamy $1\text{ m}$ na $100\text{ cm}$'
    why: 'Wzdłuż każdego boku mieści się aż $100$ centymetrów.'
  - eq: '100\text{ cm} \cdot 100\text{ cm}'
    op: 'Mnożymy $100 \cdot 100$'
    why: 'Sto pasków po $100$ kwadracików daje dziesięć tysięcy.'
  - eq: '10\,000\text{ cm}^2'
result: 'Mamy $1\text{ cm}^2 = 100\text{ mm}^2$, $1\text{ dm}^2 = 100\text{ cm}^2$, $1\text{ m}^2 = 100\text{ dm}^2$ oraz $1\text{ m}^2 = 10\,000\text{ cm}^2$.'
```

```callout
kind: zapamietaj
title: Skok między sąsiednimi jednostkami pola
text: 'Każdy krok w dół na schodkach $\text{m}^2$ → $\text{dm}^2$ → $\text{cm}^2$ → $\text{mm}^2$ mnoży liczbę przez **$100$** (dwa zera!). Dwa kroki naraz ($\text{m}^2$ → $\text{cm}^2$) mnożą przez $100 \cdot 100 = \mathbf{10\,000}$ (cztery zera!).'
```

## Dobierz jednostkę i porównaj

```match
title: Jaka jednostka pola pasuje najlepiej?
pairs:
  - { left: 'powierzchnia podłogi w klasie', right: 'm²' }
  - { left: 'pole znaczka pocztowego', right: 'cm²' }
  - { left: 'pole okładki zeszytu', right: 'dm² (lub cm²)' }
  - { left: 'powierzchnia kropeczki z długopisu', right: 'mm²' }
  - { left: 'powierzchnia całej Polski', right: 'km²' }
```

```order
title: Od najmniejszego pola do największego
task: Ułóż podane pola od najmniejszego do największego. W razie potrzeby zamień jednostki na centymetry kwadratowe!
items:
  - '$50\text{ mm}^2$'
  - '$1\text{ cm}^2$'
  - '$85\text{ cm}^2$'
  - '$1\text{ dm}^2$'
  - '$1\text{ m}^2$'
```

## Poćwicz przeliczanie

```reveal
title: Zadanie 1 – zamiana jednostek
prompt: 'Zamień na wskazane jednostki: a) $4\text{ cm}^2$ na $\text{mm}^2$, b) $3\text{ m}^2$ na $\text{cm}^2$, c) $500\text{ cm}^2$ na $\text{dm}^2$, d) $20\,000\text{ cm}^2$ na $\text{m}^2$.'
hint: 'Pamiętaj: $1\text{ cm}^2 = 100\text{ mm}^2$, $1\text{ dm}^2 = 100\text{ cm}^2$ oraz $1\text{ m}^2 = 10\,000\text{ cm}^2$.'
steps:
  - label: 'Podpunkt a) – zamiana $\text{cm}^2$ na $\text{mm}^2$'
    eq: '4\text{ cm}^2'
    op: 'Mnożymy przez $100$'
    why: 'Przechodzimy na mniejszą sąsiednią jednostkę pola, a $1\text{ cm}^2 = 100\text{ mm}^2$.'
  - eq: '4 \cdot 100\text{ mm}^2'
    op: 'Obliczamy iloczyn'
    why: 'Dopisujemy dwa zera za czwórką.'
  - eq: '400\text{ mm}^2'
  - label: 'Podpunkt b) – zamiana $\text{m}^2$ na $\text{cm}^2$'
    eq: '3\text{ m}^2'
    op: 'Mnożymy przez $10\,000$'
    why: 'Między $\text{m}^2$ a $\text{cm}^2$ są dwa skoki po $100$, czyli $1\text{ m}^2 = 10\,000\text{ cm}^2$.'
  - eq: '3 \cdot 10\,000\text{ cm}^2'
    op: 'Obliczamy iloczyn'
    why: 'Dopisujemy cztery zera za trójką.'
  - eq: '30\,000\text{ cm}^2'
  - label: 'Podpunkt c) – zamiana $\text{cm}^2$ na $\text{dm}^2$'
    eq: '500\text{ cm}^2'
    op: 'Dzielimy przez $100$'
    why: 'Przechodzimy na większą jednostkę pola, a każde $100\text{ cm}^2$ daje $1\text{ dm}^2$.'
  - eq: '(500 : 100)\text{ dm}^2'
    op: 'Wykonujemy dzielenie'
    why: 'Skreślamy dwa zera na końcu liczby $500$.'
  - eq: '5\text{ dm}^2'
  - label: 'Podpunkt d) – zamiana $\text{cm}^2$ na $\text{m}^2$'
    eq: '20\,000\text{ cm}^2'
    op: 'Dzielimy przez $10\,000$'
    why: 'Jedno pole $1\text{ m}^2$ zawiera $10\,000\text{ cm}^2$, więc sprawdzamy, ile pełnych dziesiątek tysięcy mieści się w $20\,000$.'
  - eq: '(20\,000 : 10\,000)\text{ m}^2'
    op: 'Wykonujemy dzielenie'
    why: 'Skreślamy cztery zera na końcu.'
  - eq: '2\text{ m}^2'
result: 'Wyniki: a) **$400\text{ mm}^2$**, b) **$30\,000\text{ cm}^2$**, c) **$5\text{ dm}^2$**, d) **$2\text{ m}^2$**.'
```

```reveal
title: Zadanie 2 – rysunek w zeszycie w kratkę
prompt: 'Filip narysował w zeszycie prostokąt złożony z 36 kratek. Ile centymetrów kwadratowych wynosi pole tego prostokąta?'
hint: 'Przypomnij sobie, ile kratek w zeszycie składa się na jeden centymetr kwadratowy ($1\text{ cm}^2$).'
steps:
  - label: 'Krok 1 – Ile kratek tworzy $1\text{ cm}^2$?'
    text: 'Kwadrat o boku $1\text{ cm}$ ma $2$ kratki szerokości i $2$ kratki wysokości.'
    eq: '2 \cdot 2 = 4\text{ kratki}'
    op: 'Dzielimy wszystkie $36$ kratek na paczki po $4$ kratki'
    why: 'Każde $4$ kratki zeszytu mają razem pole dokładnie $1\text{ cm}^2$.'
  - label: 'Krok 2 – Pole prostokąta w centymetrach kwadratowych'
    eq: '36 : 4'
    op: 'Wykonujemy dzielenie'
    why: 'Sprawdzamy, ile pełnych centymetrów kwadratowych mieści się w $36$ kratkach.'
  - eq: '9\text{ cm}^2'
result: 'Pole prostokąta narysowanego przez Filipa wynosi **$9\text{ cm}^2$**.'
```

## Sprawdź się

```quiz
title: Sprawdź jednostki pola
questions:
  - question: 'Ile wynosi pole kwadratu o boku $1\text{ cm}$?'
    options:
      - text: '$1\text{ cm}^2$'
        correct: true
      - text: '$4\text{ cm}^2$'
        feedback: '$4\text{ cm}$ to obwód tego kwadratu, a nie jego pole!'
      - text: '$1\text{ cm}$'
        feedback: Centymetr to jednostka długości, a pole mierzymy w centymetrach kwadratowych.
      - text: '$10\text{ cm}^2$'
  - question: 'Ile centymetrów kwadratowych mieści się w $1\text{ m}^2$?'
    options:
      - text: '$10\,000\text{ cm}^2$'
        correct: true
      - text: '$100\text{ cm}^2$'
        feedback: 'Uwaga! $100\text{ cm}^2$ to zaledwie jeden pasek wzdłuż dolnego boku – czyli $1\text{ dm}^2$. W metrze kwadratowym mieści się $100$ takich pasków!'
      - text: '$1000\text{ cm}^2$'
      - text: '$400\text{ cm}^2$'
    explanation: 'Kwadrat $1\text{ m} \times 1\text{ m}$ ma $100\text{ cm}$ szerokości i $100\text{ cm}$ wysokości, więc mieści $100 \cdot 100 = 10\,000$ kwadratów $1\text{ cm}^2$.'
  - question: Które z podanych pól jest równe $7\text{ dm}^2$?
    options:
      - text: '$700\text{ cm}^2$'
        correct: true
      - text: '$70\text{ cm}^2$'
        feedback: '$1\text{ dm}^2 = 100\text{ cm}^2$, więc mnożymy przez $100$, a nie przez $10$.'
      - text: '$7000\text{ cm}^2$'
      - text: '$700\text{ m}^2$'
  - question: 'Które oszacowanie pola podłogi w typowym pokoju ucznia ma sens?'
    options:
      - text: '$12\text{ m}^2$'
        correct: true
      - text: '$12\text{ cm}^2$'
        feedback: '$12\text{ cm}^2$ to wielkość małej naklejki, a nie pokoju!'
      - text: '$12\text{ km}^2$'
        feedback: '$12\text{ km}^2$ to powierzchnia małego miasteczka!'
      - text: '$12\text{ dm}^2$'
        feedback: '$12\text{ dm}^2$ to mniej więcej dwie kartki z bloku.'
```

## Podsumowanie

- **Centymetr kwadratowy ($1\text{ cm}^2$)** to pole kwadratu o boku $1\text{ cm}$ (w zeszycie to $4$ kratki), a **metr kwadratowy ($1\text{ m}^2$)** to pole kwadratu o boku $1\text{ m}$.
- Przy zamianie jednostek pola mnożymy oba wymiary, dlatego:
  $1\text{ cm}^2 = 100\text{ mm}^2$, $1\text{ dm}^2 = 100\text{ cm}^2$, $1\text{ m}^2 = 100\text{ dm}^2$ oraz **$1\text{ m}^2 = 10\,000\text{ cm}^2$**.
- Dobieraj jednostkę do rozmiaru obiektu: małe elementy mierzymy w $\text{mm}^2$ i $\text{cm}^2$, pokoje i działki w $\text{m}^2$, a miasta i kraje w $\text{km}^2$.
