---
title: 'Pole prostokąta i kwadratu'
requirements: ["kl4-6.4.14"]
minutes: 45
status: szkic
goals:
  - wyprowadzisz i zrozumiesz wzory na pole prostokąta oraz pole kwadratu,
  - obliczysz pole prostokąta i kwadratu, pamiętając o uzgodnieniu jednostek długości boków,
  - wyznaczysz brakujący bok prostokąta lub kwadratu, gdy znasz jego pole.
keywords: [pole prostokąta, pole kwadratu, wzór na pole, bok prostokąta, uzgadnianie jednostek]
---

## Szybkie liczenie kawałków szarlotki

Hania i Antek upiekli prostokątną blachę szarlotki i pokroili ją na jednakowe kwadratowe porcje. Wzdłuż dłuższego boku zmieściło się $6$ kawałków, a wzdłuż krótszego – $4$ kawałki.

Czy musisz liczyć porcje pojedynczo: jeden, dwa, trzy, cztery… aż do końca? W żadnym wypadku! Masz **$4$ równe rzędy po $6$ kawałków** w każdym rzędzie. Wystarczy jedno mnożenie:

$$
6 \cdot 4 = 24\text{ kawałki}
$$

Dokładnie tak samo działa obliczanie pola każdego prostokąta!

```scene
model: matematyka/kratki-pola
title: Prostokąt liczony rzędami
caption: Ustaw boki, a potem dokładaj rzędy kwadratów 1 cm².
height: 440
params: { tryb: prostokat, jedn: cm, amax: 8, bmax: 7 }
controls:
  - { id: a, label: Długość a, type: slider, min: 1, max: 8, value: 6, unit: cm }
  - { id: b, label: Szerokość b, type: slider, min: 1, max: 7, value: 4, unit: cm }
  - { id: rzedy, label: Ułożone rzędy, type: slider, min: 0, max: 7, value: 0 }
  - { id: wzor, label: Pokaż wzór, type: toggle }
steps:
  - title: Pusty prostokąt
    text: 'Prostokąt ma długość $6\text{ cm}$ i szerokość $4\text{ cm}$. Ile kwadratów $1\text{ cm}^2$ zmieści się w środku?'
    state: { a: 6, b: 4, rzedy: 0, wzor: false }
  - title: Jeden rząd
    text: 'Wzdłuż dłuższego boku kładziemy pierwszy rząd. Mieści się w nim **6** kwadratów.'
    focus: rzad
    state: { a: 6, b: 4, rzedy: 1, wzor: false }
  - title: Rząd nad rzędem
    text: 'Kładziemy kolejne rzędy, jeden nad drugim: $6 + 6 + 6 + 6$. Wszystkie rzędy są jednakowe!'
    state: { a: 6, b: 4, rzedy: 4, wzor: false }
  - title: Zamiast dodawania – mnożenie
    text: '**4** rzędy po **6** kwadratów to $6 \cdot 4 = 24$. Pole prostokąta wynosi $24\text{ cm}^2$.'
    focus: wzor
    state: { a: 6, b: 4, rzedy: 4, wzor: false }
  - title: Dowolny prostokąt
    text: 'Dla boków $a$ i $b$: $b$ rzędów po $a$ kwadratów, czyli $P = a \cdot b$. Zmień suwakami boki i sprawdź.'
    state: { a: 8, b: 3, rzedy: 3, wzor: true }
  - title: Kwadrat
    text: 'Gdy oba boki są równe, prostokąt jest kwadratem: $P = a \cdot a$. Kwadrat o boku $7\text{ cm}$ ma pole $7 \cdot 7 = 49\text{ cm}^2$.'
    state: { a: 7, b: 7, rzedy: 7, wzor: true }
parts:
  - id: rzad
    name: Jeden rząd
    text: 'W rzędzie leży tyle kwadratów $1\text{ cm}^2$, ile centymetrów ma bok $a$.'
  - id: bok-a
    name: Bok a
    text: 'Długość prostokąta – mówi, ile kwadratów mieści się w **jednym rzędzie**.'
  - id: bok-b
    name: Bok b
    text: 'Szerokość prostokąta – mówi, **ile jest rzędów**.'
  - id: wzor
    name: Rachunek
    text: '$b$ rzędów po $a$ kwadratów: $P = a \cdot b$. Wynik w $\text{cm}^2$, bo liczymy kwadraty o boku $1\text{ cm}$.'
```

```steps
title: Skąd się bierze wzór na pole prostokąta?
steps:
  - icon: 📐
    text: 'Mamy prostokąt o długości $6\text{ cm}$ i szerokości $4\text{ cm}$.'
  - icon: 🟩
    text: 'W jednym rzędzie wzdłuż dłuższego boku zmieści się **$6$ kwadratów** o polu $1\text{ cm}^2$.'
  - icon: 📚
    text: 'Takich rzędów ułożymy dokładnie **$4$**, jeden nad drugim.'
  - icon: ✖️
    text: 'Liczba wszystkich kwadratów to $6 \cdot 4 = 24$, więc pole prostokąta wynosi **$24\text{ cm}^2$**.'
  - title: Ogólna zasada
    text: 'Dla dowolnego prostokąta o bokach $a$ i $b$ (wyrażonych w **tej samej jednostce**) pole wynosi: $P = a \cdot b$.'
done: Proste jak tabliczka mnożenia!
```

```callout
kind: zapamietaj
title: Wzory na pole prostokąta i kwadratu
text: |
  **Pole prostokąta** o bokach $a$ i $b$: $P = a \cdot b$.  
  **Pole kwadratu** o boku $a$: $P = a \cdot a$ (można też zapisać $P = a^2$).  
  Kwadrat to przecież szczególny prostokąt, w którym oba boki są równe!
```

## Dlaczego wynik ma dwójkę nad jednostką?

Gdy mnożysz $6\text{ cm} \cdot 4\text{ cm}$, nie otrzymujesz $24\text{ cm}$ (to byłaby długość sznurka!), tylko **$24\text{ cm}^2$** – dwadzieścia cztery kwadraty o boku $1\text{ cm}$. Zawsze sprawdzaj na końcu obliczeń, czy dopisana jednostka ma małą dwójkę w wykładniku: $\text{mm}^2$, $\text{cm}^2$, $\text{dm}^2$ lub $\text{m}^2$.

## Najważniejsza pułapka: różne jednostki boków!

Wyobraź sobie prostokątną zakładkę do książki o długości $2\text{ dm}$ i szerokości $5\text{ cm}$. Ktoś policzył w pośpiechu: „$2 \cdot 5 = 10$”. Tylko $10$ czego?! Kwadrat o boku $1\text{ dm}$ na $1\text{ cm}$ w ogóle nie jest kwadratem!

```derivation
title: 'Przykład – pole zakładki o bokach $2\text{ dm}$ i $5\text{ cm}$'
intro: 'Zanim pomnożysz długości boków, zawsze sprowadź je do tej samej jednostki.'
steps:
  - label: 'Krok 1 – Zamiana decymetrów na centymetry'
    text: 'Zamieniamy większą jednostkę na mniejszą, bo $1\text{ dm} = 10\text{ cm}$.'
    eq: '2\text{ dm} = 20\text{ cm}'
    op: 'Mnożymy oba boki wyrażone w centymetrach'
    why: 'Teraz oba wymiary mają tę samą jednostkę ($20\text{ cm}$ i $5\text{ cm}$), więc możemy bezpiecznie zastosować wzór $P = a \cdot b$.'
  - label: 'Krok 2 – Pole prostokąta ($P = a \cdot b$)'
    eq: '20\text{ cm} \cdot 5\text{ cm} = 100\text{ cm}^2'
    note: 'Ponieważ $100\text{ cm}^2 = 1\text{ dm}^2$, wynik można też zapisać jako $1\text{ dm}^2$.'
result: 'Pole zakładki wynosi **$100\text{ cm}^2$** (czyli $1\text{ dm}^2$).'
```

```callout
kind: uwaga
title: Najpierw ta sama jednostka, potem mnożenie!
text: 'Nigdy nie mnóż metrów przez centymetry ani decymetrów przez milimetry. Zamień najpierw większą jednostkę na mniejszą, aby oba boki były podane w **jednej, wspólnej jednostce**.'
```

## Zagadka w drugą stronę: znam pole, szukam boku

A co zrobić, gdy znasz pole figury i chcesz odgadnąć długość boku?

- **Prostokąt:** Ma pole $35\text{ m}^2$, a jeden jego bok ma długość $5\text{ m}$. Jaka jest długość drugiego boku?
  Pytamy: „$5$ razy ile daje $35$?”. Używamy działania odwrotnego, czyli dzielenia:

  $$
  35 : 5 = 7\text{ m}
  $$

  Sprawdzenie: $5\text{ m} \cdot 7\text{ m} = 35\text{ m}^2$. Zgadza się!

- **Kwadrat:** Ma pole $49\text{ cm}^2$. Jakiej długości jest jego bok?
  Szukamy liczby, która pomnożona przez samą siebie daje $49$. Z tabliczki mnożenia wiemy, że $7 \cdot 7 = 49$, więc bok kwadratu wynosi **$7\text{ cm}$**.

```callout
kind: wskazowka
title: Nie dziel pola kwadratu przez 4!
text: 'Gdy znasz pole kwadratu (np. $36\text{ cm}^2$), **NIE dziel go przez $4$**! Dzielenie przez $4$ służy do szukania boku z **obwodu**. Z pola szukamy liczby, której kwadrat daje $36$: $6 \cdot 6 = 36$, więc bok ma $6\text{ cm}$ (a nie $9\text{ cm}$!).'
```

## Poćwicz obliczenia

```match
title: Połącz figurę z jej polem
pairs:
  - { left: 'prostokąt 8 cm × 3 cm', right: '24 cm²' }
  - { left: 'kwadrat o boku 9 cm', right: '81 cm²' }
  - { left: 'prostokąt 1 dm × 4 cm', right: '40 cm²' }
  - { left: 'kwadrat o boku 10 m', right: '100 m²' }
  - { left: 'prostokąt 12 m × 5 m', right: '60 m²' }
```

```reveal
title: Zadanie 1 – dywan w pokoju Antka
prompt: 'Pokój Antka ma kształt prostokąta o wymiarach 4 m na 3 m. Antek chce położyć w nim dywan o wymiarach 2 m na 3 m. Jakie pole podłogi zostanie nieprzykryte dywanem?'
hint: Oblicz osobno pole całego pokoju i pole dywanu, a następnie odejmij mniejsze pole od większego.
steps:
  - label: 'Krok 1 – Pole całego pokoju'
    eq: '4\text{ m} \cdot 3\text{ m} = 12\text{ m}^2'
    op: 'Obliczamy pole dywanu'
    why: 'Żeby sprawdzić, ile podłogi pozostanie odkryte, musimy znać powierzchnię zajętą przez dywan.'
  - label: 'Krok 2 – Pole dywanu'
    eq: '2\text{ m} \cdot 3\text{ m} = 6\text{ m}^2'
    op: 'Odejmujemy pole dywanu od pola pokoju'
    why: 'Różnica obu pól da powierzchnię podłogi nieprzykrytej dywanem.'
  - label: 'Krok 3 – Pole nieprzykrytej podłogi'
    eq: '12\text{ m}^2 - 6\text{ m}^2 = 6\text{ m}^2'
result: 'Nieprzykryta część podłogi ma pole **$6\text{ m}^2$** – dokładnie połowa pokoju!'
```

```reveal
title: Zadanie 2 – pułapka z jednostkami
prompt: 'Oblicz pole prostokątnej deseczki o długości 3 dm i szerokości 8 cm. Podaj wynik w centymetrach kwadratowych.'
hint: 'Zanim pomnożysz, zamień decymetry na centymetry ($1\text{ dm} = 10\text{ cm}$).'
steps:
  - label: 'Krok 1 – Zamiana długości na centymetry'
    text: 'Sprowadzamy oba wymiary do tej samej jednostki ($1\text{ dm} = 10\text{ cm}$).'
    eq: '3\text{ dm} = 30\text{ cm}'
    op: 'Obliczamy pole ze wzoru $P = a \cdot b$'
    why: 'Gdy oba boki są podane w centymetrach, ich iloczyn daje pole w centymetrach kwadratowych.'
  - label: 'Krok 2 – Pole prostokątnej deseczki ($P$)'
    eq: '30\text{ cm} \cdot 8\text{ cm} = 240\text{ cm}^2'
result: 'Pole prostokątnej deseczki wynosi **$240\text{ cm}^2$**.'
```

```reveal
title: Zadanie 3 – szukamy brakującego boku
prompt: |
  a) Prostokątny ogródek ma pole 54 m², a jego szerokość wynosi 6 m. Jaka jest jego długość?  
  b) Kwadratowa płytka ma pole 64 cm². Jakiej długości jest bok tej płytki?
hint: W podpunkcie a podziel pole przez znany bok. W podpunkcie b przypomnij sobie, jaka liczba pomnożona przez samą siebie daje 64.
steps:
  - label: 'Podpunkt a) – Długość prostokątnego ogródka'
    text: 'Dzielimy pole prostokąta przez jego znaną szerokość.'
    eq: '54 : 6 = 9\text{ m}'
    note: 'Sprawdzenie: $6\text{ m} \cdot 9\text{ m} = 54\text{ m}^2$.'
    op: 'Przechodzimy do podpunktu b) z kwadratową płytką'
    why: 'Dla kwadratu szukamy liczby, która pomnożona przez samą siebie daje jego pole.'
  - label: 'Podpunkt b) – Bok kwadratowej płytki'
    text: 'Szukamy w tabliczce mnożenia liczby, której kwadrat wynosi $64$.'
    eq: '8 \cdot 8 = 64'
result: 'a) Długość ogródka wynosi **$9\text{ m}$**. b) Bok kwadratowej płytki ma długość **$8\text{ cm}$**.'
```

## Sprawdź się

```quiz
title: Pole prostokąta i kwadratu – pięć pytań
questions:
  - question: 'Ile wynosi pole prostokąta o bokach $7\text{ cm}$ i $9\text{ cm}$?'
    options:
      - text: '$63\text{ cm}^2$'
        correct: true
      - text: '$32\text{ cm}^2$'
        feedback: '$32\text{ cm}$ to obwód tego prostokąta ($7+9+7+9$), a nie jego pole!'
      - text: '$16\text{ cm}^2$'
        feedback: 'Boki prostokąta mnożymy, a nie dodajemy.'
      - text: '$63\text{ cm}$'
        feedback: Brakuje dwójki w jednostce – pole mierzymy w centymetrach kwadratowych.
  - question: 'Kwadrat ma bok długości $5\text{ m}$. Ile wynosi jego pole?'
    options:
      - text: '$25\text{ m}^2$'
        correct: true
      - text: '$20\text{ m}^2$'
        feedback: '$4 \cdot 5 = 20\text{ m}$ to obwód kwadratu. Pole to $a \cdot a$.'
      - text: '$10\text{ m}^2$'
      - text: '$50\text{ m}^2$'
  - question: 'Prostokątna wstążka ma długość $1\text{ m}$ i szerokość $4\text{ cm}$. Jakie jest jej pole?'
    options:
      - text: '$400\text{ cm}^2$'
        correct: true
      - text: '$4\text{ cm}^2$'
        feedback: 'Nie wolno mnożyć $1\text{ m} \cdot 4\text{ cm}$! Najpierw zamień $1\text{ m} = 100\text{ cm}$.'
      - text: '$40\text{ cm}^2$'
      - text: '$4\text{ m}^2$'
    explanation: |
      Najpierw zamieniamy metry na centymetry:

      $$
      1\text{ m} = 100\text{ cm}
      $$

      Teraz obliczamy pole wstążki:

      $$
      100\text{ cm} \cdot 4\text{ cm} = 400\text{ cm}^2
      $$
  - question: 'Pole prostokąta wynosi $48\text{ cm}^2$, a jeden z jego boków ma $6\text{ cm}$. Ile wynosi drugi bok?'
    options:
      - text: '$8\text{ cm}$'
        correct: true
      - text: '$42\text{ cm}$'
        feedback: Szukamy czynnika iloczynu – trzeba podzielić, a nie odjąć.
      - text: '$18\text{ cm}$'
      - text: '$6\text{ cm}$'
  - question: 'Kwadrat ma pole równe $100\text{ cm}^2$. Jaki jest bok tego kwadratu?'
    options:
      - text: '$10\text{ cm}$'
        correct: true
      - text: '$25\text{ cm}$'
        feedback: 'Uwaga! $25 \cdot 25 = 625$, a nie $100$. Podzielenie przez $4$ działa dla obwodu, nie dla pola!'
      - text: '$50\text{ cm}$'
      - text: '$20\text{ cm}$'
    explanation: 'Ponieważ $10 \cdot 10 = 100$, bok kwadratu ma długość $10\text{ cm}$ (czyli $1\text{ dm}$).'
```

## Podsumowanie

- Pole prostokąta obliczamy wzorem **$P = a \cdot b$**, ponieważ w prostokącie układają się równe rzędy kwadratów jednostkowych.
- Pole kwadratu o boku $a$ wynosi **$P = a \cdot a$** (czyli $a^2$).
- Zanim pomnożysz boki, **zawsze zamień je na tę samą jednostkę**.
- Gdy znasz pole i jeden bok prostokąta, drugi bok znajdziesz przez **dzielenie**; dla kwadratu szukasz liczby, która pomnożona przez samą siebie daje podane pole.
