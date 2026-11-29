---
title: "Powtórka i sprawdzian: prędkość, czas i skala"
requirements: ["kl4-6.2.8", "kl4-6.2.9", "kl4-6.2.10", "kl4-6.2.11", "kl4-6.2.12"]
minutes: 45
status: szkic
goals:
  - 'szybko powtórzysz najważniejsze zasady rozdziału 3: prędkość, czas zegarowy i kalendarzowy, skalę oraz wyrażenia dwumianowane,'
  - 'sprawdzisz swoje umiejętności w 7 zadaniach otwartych (18 pkt) oraz w 8-pytaniowym teście końcowym,'
  - 'zdiagnozujesz w tabeli samooceny, które zagadnienia masz opanowane perfekcyjnie, a co warto jeszcze utrwalić.'
keywords: [powtórka, sprawdzian, prędkość, droga, czas, km/h, m/s, zegar, kalendarz, skala, wyrażenia dwumianowane]
---

## Część I – Ekspresowa powtórka rozdziału 3

Zanim przejdziesz do sprawdzianu, poświęć $5$ minut na przypomnienie czterech filarów całego rozdziału i wykonaj krótką rozgrzewkę dopasowania!

```steps
title: Cztery filary rozdziału „Prędkość, droga, czas i skala”
steps:
  - icon: '🚀'
    title: '1. Droga, prędkość, czas i przelicznik 3,6'
    text: 'Prędkość to droga w jednej jednostce czasu ($s = v \cdot t$, $v = s : t$, $t = s : v$). Zawsze pilnuj zgodności jednostek! Przy zamianie: **$\text{m/s} \to \text{km/h}$ mnożysz przez $3{,}6$**, a **$\text{km/h} \to \text{m/s}$ dzielisz przez $3{,}6$**.'
  - icon: '🕒'
    title: '2. Zegar i kalendarz bez pułapek'
    text: 'Godzina ma **$60$ minut**, więc $1\ \text{h}\ 15\ \text{min} = 1{,}25\ \text{h}$ (NIE $1{,}15\ \text{h}$!), $1\ \text{h}\ 30\ \text{min} = 1{,}5\ \text{h}$, $20\ \text{min} = \frac{1}{3}\ \text{h}$. Przy spotkaniach z naprzeciwka prędkości zbliżania się dodają. Dzień tygodnia za $n$ dni wyznacza **reszta z dzielenia przez $7$**.'
  - icon: '🗺️'
    title: '3. Skala w obie strony (odcinanie zer)'
    text: 'Skala $1 : k$ znaczy: $1\ \text{cm}$ na mapie to $k\ \text{cm}$ w terenie. Zamieniając $\text{cm} \to \text{m}$ odcinasz **$2$ zera**, a $\text{cm} \to \text{km}$ odcinasz **$5$ zer**. Z mapy w teren **mnożysz**, a z terenu na mapę **dzielisz**.'
  - icon: '📏'
    title: '4. Wyrażenia dwumianowane i ułamki dziesiętne'
    text: 'Liczba miejsc po przecinku = liczba zer w przeliczniku! $1\ \text{m} = 100\ \text{cm} \to 4\ \text{m}\ 7\ \text{cm} = 4{,}07\ \text{m}$; $1\ \text{km} = 1000\ \text{m} \to 3\ \text{km}\ 45\ \text{m} = 3{,}045\ \text{km}$; $1\ \text{kg} = 1000\ \text{g} \to 2\ \text{kg}\ 60\ \text{g} = 2{,}06\ \text{kg}$.'
done: Powtórka zaliczona – pora na rozgrzewkę i sprawdzian!
```

```scene
model: matematyka/zegar-i-podroz
title: 'Przypomnij i sprawdź: minuty jako ułamek godziny'
caption: W krokach „Sprawdź” wynik jest zakryty – policz w zeszycie, potem przejdź dalej.
height: 440
params: { tryb: godzina }
controls:
  - { id: g, label: Pełne godziny, type: slider, min: 0, max: 3, step: 1, value: 1 }
  - { id: m, label: Minuty, type: slider, min: 0, max: 59, step: 1, value: 15 }
steps:
  - title: Przypomnij – kwadrans
    text: 'Kwadrans to ćwierć tarczy: $1\text{ h }15\text{ min} = 1{,}25\text{ h}$, a nie $1{,}15\text{ h}$ (to tylko $1\text{ h }9\text{ min}$).'
    state: { g: 1, m: 15, v: 0, pulapka: true, ukryj: false }
  - title: Sprawdź – 2 h 40 min
    text: 'Ile to godzin? Zapisz ułamkiem zwykłym, a potem spróbuj dziesiętnym.'
    state: { g: 2, m: 40, v: 0, pulapka: false, ukryj: true }
  - title: Odpowiedź
    text: '$40\text{ min} = \frac{40}{60} = \frac{2}{3}\text{ h}$, więc $2\text{ h }40\text{ min} = 2\frac{2}{3}\text{ h} = 2{,}(6)\text{ h}$ – ułamek okresowy.'
    focus: ulamek
    state: { g: 2, m: 40, v: 0, pulapka: false, ukryj: false }
  - title: Sprawdź – droga rowerzysty
    text: 'Rowerzysta jedzie $18\text{ km/h}$ przez $1\text{ h }20\text{ min}$. Ile kilometrów przejedzie?'
    state: { g: 1, m: 20, v: 18, pulapka: false, ukryj: true }
  - title: Odpowiedź
    text: '$20\text{ min} = \frac{1}{3}\text{ h}$, a jedna trzecia odcinka $18\text{ km}$ to $6\text{ km}$. Razem $18 + 6 = 24\text{ km}$.'
    focus: droga
    state: { g: 1, m: 20, v: 18, pulapka: false, ukryj: false }
parts:
  - id: pelne-godziny
    name: Pełne godziny
    text: 'Każda pełna tarcza to $1\text{ h} = 60\text{ min}$.'
  - id: minuty
    name: Minuty
    text: 'Wycinek tarczy: rozpoczęta godzina. Kwadrans to ćwierć tarczy, pół godziny – połowa.'
  - id: ulamek
    name: Ułamek godziny
    text: 'Minuty dzielimy przez $60$, bo godzina ma $60$ minut, a nie $100$.'
  - id: dziesietny
    name: Ułamek dziesiętny
    text: 'Ten sam czas w godzinach z przecinkiem. Przy $20$ i $40$ minutach wychodzi ułamek okresowy.'
  - id: pulapka
    name: Pułapka
    text: 'Minuty przepisane wprost po przecinku dają za mały wycinek: $1{,}15\text{ h} = 1\text{ h }9\text{ min}$.'
  - id: droga
    name: Droga
    text: 'Pełna godzina to odcinek $v$ km, a wycinek godziny – taki sam ułamek odcinka.'
```

```scene
model: matematyka/zegar-i-podroz
title: 'Przypomnij i sprawdź: skala mapy'
caption: Łańcuch zamiany skali i linijka. W krokach „Sprawdź” wynik jest zakryty.
height: 440
params: { tryb: mapa, kierunek: mapa, tlo: mapa }
controls:
  - id: k
    label: Skala
    type: choice
    value: 50000
    options: [{ value: 50000, label: '1 : 50 000' }, { value: 200000, label: '1 : 200 000' }, { value: 1000000, label: '1 : 1 000 000' }]
steps:
  - title: Przypomnij – odcinanie zer
    text: '$1 : 50\,000$: $1\text{ cm} \to 50\,000\text{ cm} = 500\text{ m} = 0{,}5\text{ km}$. Odcinek $4\text{ cm}$ to $4 \cdot 0{,}5 = 2\text{ km}$.'
    focus: zera
    state: { k: 50000, cm: 4, od: A, do: B, obiekt: '', ukryj: false }
  - title: 'Sprawdź – mapa 1 : 200 000'
    text: 'Na mapie w skali $1 : 200\,000$ odcinek ma $7\text{ cm}$. Ile kilometrów to w terenie?'
    state: { k: 200000, cm: 7, od: A, do: B, obiekt: '', ukryj: true }
  - title: Odpowiedź
    text: 'Przecinek o $5$ miejsc: $1\text{ cm} \to 2\text{ km}$, więc $7 \cdot 2 = 14\text{ km}$.'
    focus: wynik
    state: { k: 200000, cm: 7, od: A, do: B, obiekt: '', ukryj: false }
  - title: Sprawdź – mapa Polski
    text: 'Na mapie $1 : 1\,000\,000$ odcinek ma $3{,}5\text{ cm}$. Ile to kilometrów?'
    state: { k: 1000000, cm: 3.5, od: A, do: B, obiekt: '', ukryj: true }
  - title: Odpowiedź
    text: '$1\text{ cm} \to 10\text{ km}$, więc $3{,}5 \cdot 10 = 35\text{ km}$.'
    focus: wynik
    state: { k: 1000000, cm: 3.5, od: A, do: B, obiekt: '', ukryj: false }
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

```match
title: Rozgrzewka – połącz wielkość z jej dokładnym odpowiednikiem
pairs:
  - { left: '$20\ \text{m/s}$', right: '$72\ \text{km/h}$' }
  - { left: '$1\ \text{h}\ 45\ \text{min}$', right: '$1{,}75\ \text{h}$' }
  - { left: 'Skala $1 : 50\,000$', right: '$1\ \text{cm}$ na mapie to $500\ \text{m}$ ($0{,}5\ \text{km}$)' }
  - { left: 'Skala $1 : 1\,000\,000$', right: '$1\ \text{cm}$ na mapie to $10\ \text{km}$' }
  - { left: '$5\ \text{m}\ 4\ \text{cm}$', right: '$5{,}04\ \text{m}$' }
  - { left: '$2\ \text{km}\ 50\ \text{m}$', right: '$2{,}05\ \text{km}$' }
```

## Część II – Sprawdzian: 7 zadań otwartych (18 punktów)

Rozwiąż wszystkie siedem zadań w zeszycie z pełnymi obliczeniami, prostym rysunkiem pomocniczym (tam, gdzie pomaga) i odpowiedzią z jednostkami – dopiero potem odsłoń rozwiązania!

```reveal
title: Zadanie 1 (2 pkt) – zamiana km/h i m/s
prompt: 'Gepard w pogoni biegnie z prędkością $25\ \text{m/s}$, a motocykl jedzie szosą z prędkością $108\ \text{km/h}$. Który z nich porusza się szybciej i o ile kilometrów na godzinę?'
hint: 'Zamień prędkość geparda na $\text{km/h}$, mnożąc $25$ przez $3{,}6$.'
answer: |-
  - Prędkość geparda w $\text{km/h}$: $25 \cdot 3{,}6 = 75 + 15 = \mathbf{90\ \text{km/h}}$. **(1 pkt)**
  - Porównanie: **motocykl jest szybszy** od geparda o $108 - 90 = \mathbf{18\ \text{km/h}}$ (czyli o $5\ \text{m/s}$). **(1 pkt)**
```

```reveal
title: Zadanie 2 (3 pkt) – obliczanie drogi i prędkości z ułamkiem godziny
prompt: 'a) Rowerzysta jechał przez $1\ \text{h}\ 15\ \text{min}$ ze stałą prędkością $16\ \text{km/h}$. Jaką drogę pokonał? b) Pociąg przejechał trasę $180\ \text{km}$ w czasie $1\ \text{h}\ 30\ \text{min}$. Z jaką średnią prędkością jechał?'
hint: 'Pamiętaj o właściwej zamianie minut: $1\ \text{h}\ 15\ \text{min} = 1{,}25\ \text{h}$, a $1\ \text{h}\ 30\ \text{min} = 1{,}5\ \text{h}$.'
answer: |-
  - a) $t = 1\ \text{h}\ 15\ \text{min} = 1{,}25\ \text{h}$; droga: $s = 16 \cdot 1{,}25 = 16 + 4 = \mathbf{20\ \text{km}}$. **(1,5 pkt)**
  - b) $t = 1\ \text{h}\ 30\ \text{min} = 1{,}5\ \text{h}$; prędkość: $v = 180 : 1{,}5 = 1800 : 15 = \mathbf{120\ \text{km/h}}$. **(1,5 pkt)**
```

```reveal
title: Zadanie 3 (3 pkt) – podróż autobusem z postojem
prompt: 'Autobus wycieczkowy wyjechał o godzinie $7{:}40$. Przez $1\ \text{h}\ 30\ \text{min}$ jechał z prędkością $70\ \text{km/h}$, potem miał $25\ \text{min}$ postoju na parkingu, a ostatnie $45\ \text{km}$ trasy pokonał w czasie $45\ \text{min}$. a) Ile kilometrów liczyła cała trasa? b) O której godzinie autobus dotarł na miejsce?'
hint: 'Rozpisz trzy etapy: jazda I $\to$ postój $\to$ jazda II. Do godziny przyjazdu dodaj wszystkie trzy czasy!'
answer: |-
  - Etap 1 ($7{:}40 \to 9{:}10$): droga $1{,}5 \cdot 70 = 70 + 35 = 105\ \text{km}$. **(1 pkt)**
  - Postój ($9{:}10 \to 9{:}35$): $25\ \text{min}$, droga $0\ \text{km}$.
  - Etap 2 ($9{:}35 \to 10{:}20$): $45\ \text{min}$, droga $45\ \text{km}$.
  - a) Cała trasa: $105 + 45 = \mathbf{150\ \text{km}}$. **(1 pkt)**
  - b) Godzina przyjazdu: **$10{:}20$**. **(1 pkt)**
```

```reveal
title: Zadanie 4 (2 pkt) – spotkanie w drodze
prompt: 'Dwie miejscowości dzieli $42\ \text{km}$. O godzinie $14{:}00$ wyruszyli naprzeciw siebie dwaj rowerzyści: pierwszy jedzie $15\ \text{km/h}$, a drugi $13\ \text{km/h}$. O której godzinie się spotkają?'
hint: 'Policz prędkość zbliżania ($15 + 13$) i podziel przez nią całą odległość ($42\ \text{km}$).'
answer: |-
  - Prędkość zbliżania: $15 + 13 = 28\ \text{km/h}$. Czas do spotkania: $42 : 28 = \frac{3}{2} = 1{,}5\ \text{h} = 1\ \text{h}\ 30\ \text{min}$. **(1 pkt)**
  - Godzina spotkania: $14{:}00 + 1\ \text{h}\ 30\ \text{min} = \mathbf{15{:}30}$. *(Sprawdzenie: $1{,}5 \cdot 15 + 1{,}5 \cdot 13 = 22{,}5 + 19{,}5 = 42\ \text{km}$.)* **(1 pkt)**
```

```reveal
title: Zadanie 5 (2 pkt) – obliczenia kalendarzowe
prompt: 'Obóz harcerski zaczyna się w **piątek $24$ lipca** i kończy dokładnie $14$ dni później. a) Jakiego dnia sierpnia kończy się obóz? b) W jaki dzień tygodnia wypadnie $10$ sierpnia tego samego roku?'
hint: 'Lipiec ma $31$ dni! Policz, ile dni zostaje w lipcu ($31 - 24$), a potem dodaj brakujące dni w sierpniu.'
answer: |-
  - a) Od $24$ lipca do $31$ lipca mija $31 - 24 = 7$ dni. Pozostaje jeszcze $14 - 7 = 7$ dni sierpnia – obóz kończy się **$7$ sierpnia** (to również piątek, bo minęły dokładnie $2$ pełne tygodnie!). **(1 pkt)**
  - b) Od $7$ sierpnia (piątek) do $10$ sierpnia mijają $3$ dni: sobota, niedziela, **poniedziałek**. **(1 pkt)**
```

```reveal
title: Zadanie 6 (3 pkt) – skala na mapie i planie w obie strony
prompt: 'a) Na mapie w skali $1 : 250\,000$ odległość między dwoma miastami wynosi $8\ \text{cm}$. Ile kilometrów dzieli te miasta w rzeczywistości? b) Ściana sali gimnastycznej ma długość $24\ \text{m}$. Jaką długość w centymetrach będzie miała na planie w skali $1 : 200$?'
hint: 'Najpierw zapisz każdą skalę w postaci mianowanej: w podpunkcie a odetnij $5$ zer, w podpunkcie b odetnij $2$ zera!'
answer: |-
  - a) Skala $1 : 250\,000 \to 1\ \text{cm}$ na mapie to $250\,000\ \text{cm} = 2{,}5\ \text{km}$ w terenie. Odległość rzeczywista: $8 \cdot 2{,}5 = \mathbf{20\ \text{km}}$. **(1,5 pkt)**
  - b) Skala $1 : 200 \to 1\ \text{cm}$ na planie to $200\ \text{cm} = 2\ \text{m}$ w terenie. Długość na planie: $24 : 2 = \mathbf{12\ \text{cm}}$. **(1,5 pkt)**
```

```reveal
title: Zadanie 7 (3 pkt) – wyrażenia dwumianowane i ułamki dziesiętne
prompt: 'Zapisz w postaci ułamka dziesiętnego: a) $4\ \text{m}\ 7\ \text{cm} = \dots\ \text{m}$, b) $3\ \text{km}\ 45\ \text{m} = \dots\ \text{km}$, c) $2\ \text{kg}\ 60\ \text{g} = \dots\ \text{kg}$. Zapisz jako wyrażenie dwumianowane: d) $5{,}3\ \text{m} = \dots\ \text{m}\ \dots\ \text{cm}$, e) $1{,}05\ \text{km} = \dots\ \text{km}\ \dots\ \text{m}$, f) $2{,}5\ \text{h} = \dots\ \text{h}\ \dots\ \text{min}$.'
hint: 'Uważaj na liczbę miejsc po przecinku: metry–centymetry to $2$ miejsca, kilometry–metry i kilogramy–gramy to $3$ miejsca, a $0{,}5\ \text{h}$ to pół godziny!'
answer: |-
  *(Po $0{,}5\ \text{pkt}$ za każdy poprawny podpunkt:)*
  - a) **$4{,}07\ \text{m}$**, b) **$3{,}045\ \text{km}$**, c) **$2{,}06\ \text{kg}$** (czyli $2{,}060\ \text{kg}$),
  - d) **$5\ \text{m}\ 30\ \text{cm}$**, e) **$1\ \text{km}\ 50\ \text{m}$**, f) **$2\ \text{h}\ 30\ \text{min}$**.
```

## Część III – Test końcowy (8 pytań)

```quiz
title: Test sprawdzianowy – prędkość, czas i skala
questions:
  - question: 'Prędkość $54\ \text{km/h}$ po zamianie na metry na sekundę wynosi:'
    options:
      - text: '$15\ \text{m/s}$'
        correct: true
      - text: '$194{,}4\ \text{m/s}$'
        feedback: 'Zamiast dzielić przez $3{,}6$, pomnożono! Liczba w $\text{m/s}$ musi być mniejsza niż w $\text{km/h}$.'
      - text: '$18\ \text{m/s}$'
        feedback: '$18 \cdot 3{,}6 = 64{,}8\ \text{km/h}$. Sprawdź $540 : 36 = 15$.'
      - text: '$12\ \text{m/s}$'
        feedback: '$12 \cdot 3{,}6 = 43{,}2\ \text{km/h}$, za mało!'
    explanation: '$54 : 3{,}6 = 540 : 36 = 15\ \text{m/s}$.'
  - question: 'Sokół leci ze stałą prędkością $30\ \text{m/s}$. Ile kilometrów przeleci w ciągu $1$ godziny?'
    options:
      - text: '$108\ \text{km}$'
        correct: true
      - text: '$30\ \text{km}$'
        feedback: 'Sokół leci $30\ \text{m/s}$, a nie $30\ \text{km/h}$! Pomnóż $30$ przez $3{,}6$.'
      - text: '$90\ \text{km}$'
        feedback: '$90\ \text{km/h}$ to $25\ \text{m/s}$. Tutaj $30 \cdot 3{,}6 = 108\ \text{km/h}$.'
      - text: '$180\ \text{km}$'
        feedback: '$180\ \text{km/h}$ to aż $50\ \text{m/s}$.'
    explanation: '$30\ \text{m/s} = 30 \cdot 3{,}6 = 108\ \text{km/h}$, więc w $1\ \text{h}$ przeleci $108\ \text{km}$.'
  - question: 'Samochód jedzie $90\ \text{km/h}$. Jaką drogę pokona w czasie $20\ \text{minut}$?'
    options:
      - text: '$30\ \text{km}$'
        correct: true
      - text: '$18\ \text{km}$'
        feedback: 'Uwaga! $20\ \text{min}$ to $\frac{1}{3}$ godziny, a NIE $0{,}2$ godziny!'
      - text: '$45\ \text{km}$'
        feedback: '$45\ \text{km}$ to droga w $30\ \text{minut}$ (pół godziny).'
      - text: '$1800\ \text{km}$'
        feedback: 'Pomnożono $\text{km/h}$ przez minuty bez zamiany na godziny!'
    explanation: '$20\ \text{min} = \frac{1}{3}\ \text{h}$, więc $s = 90 \cdot \frac{1}{3} = 30\ \text{km}$.'
  - question: 'Koncert zaczął się o $18{:}50$ i zakończył o $21{:}15$. Jak długo trwał?'
    options:
      - text: '$2\ \text{h}\ 25\ \text{min}$'
        correct: true
      - text: '$2\ \text{h}\ 65\ \text{min}$'
        feedback: 'Skocz do pełnej godziny: od $18{:}50$ do $19{:}00$ jest $10\ \text{min}$, potem $2\ \text{h}$ do $21{:}00$ i $15\ \text{min}$ do $21{:}15$.'
      - text: '$3\ \text{h}\ 25\ \text{min}$'
        feedback: 'Od $19{:}00$ do $21{:}00$ mijają $2$ godziny, nie $3$!'
      - text: '$2\ \text{h}\ 35\ \text{min}$'
        feedback: 'Policz sumę minut: $10\ \text{min} + 15\ \text{min} = 25\ \text{min}$.'
    explanation: '$10\ \text{min}$ (do $19{:}00$) + $2\ \text{h}$ (do $21{:}00$) + $15\ \text{min}$ = $2\ \text{h}\ 25\ \text{min}$.'
  - question: 'Która z poniższych map przedstawia obszar w NAJBARDZIEJ SZCZEGÓŁOWY sposób (gdzie $1\ \text{cm}$ odpowiada najmniejszej odległości w terenie)?'
    options:
      - text: '$1 : 25\,000$'
        correct: true
      - text: '$1 : 50\,000$'
        feedback: 'Tu $1\ \text{cm}$ to $500\ \text{m}$, a w skali $1 : 25\,000$ to tylko $250\ \text{m}$ – czyli dwa razy większe powiększenie!'
      - text: '$1 : 100\,000$'
        feedback: 'Im większa liczba po dwukropku, tym silniejsze pomniejszenie i mniej szczegółów.'
      - text: '$1 : 1\,000\,000$'
        feedback: 'To mapa całej Polski ($1\ \text{cm} \to 10\ \text{km}$) – najmniej szczegółowa z całej czwórki.'
    explanation: 'Skala $1 : 25\,000$ zmniejsza teren najmniej razy (tylko $25\,000$ razy), więc pokazuje najwięcej szczegółów.'
  - question: 'Na planie ogrodu $4\ \text{cm}$ odpowiada $20\ \text{m}$ w rzeczywistości. Jaka to skala?'
    options:
      - text: '$1 : 500$'
        correct: true
      - text: '$1 : 5$'
        feedback: 'Zapomniano zamienić $5\ \text{m}$ na centymetry! $5\ \text{m} = 500\ \text{cm}$, więc skala to $1 : 500$.'
      - text: '$1 : 50$'
        feedback: '$1\ \text{cm} \to 5\ \text{m} = 500\ \text{cm}$, dopisujemy dwa zera, nie jedno!'
      - text: '$1 : 2000$'
        feedback: 'Nie podzielono przez $4\ \text{cm}$! $20\ \text{m} : 4 = 5\ \text{m} = 500\ \text{cm}$.'
    explanation: '$4\ \text{cm} \to 20\ \text{m}$, więc $1\ \text{cm} \to 5\ \text{m} = 500\ \text{cm}$. Skala wynosi $1 : 500$.'
  - question: 'Która równość jest PRAWDZIWA?'
    options:
      - text: '$6\ \text{km}\ 90\ \text{m} = 6{,}09\ \text{km}$'
        correct: true
      - text: '$6\ \text{km}\ 90\ \text{m} = 6{,}9\ \text{km}$'
        feedback: '$6{,}9\ \text{km}$ to $6\ \text{km}\ 900\ \text{m}$! Metry zajmują trzy miejsca po przecinku ($090$).'
      - text: '$4\ \text{m}\ 5\ \text{cm} = 4{,}5\ \text{m}$'
        feedback: '$4{,}5\ \text{m}$ to $4\ \text{m}\ 50\ \text{cm}$, a $4\ \text{m}\ 5\ \text{cm} = 4{,}05\ \text{m}$.'
      - text: '$2\ \text{h}\ 15\ \text{min} = 2{,}15\ \text{h}$'
        feedback: '$15\ \text{min}$ to ćwierć godziny, więc $2\ \text{h}\ 15\ \text{min} = 2{,}25\ \text{h}$!'
    explanation: '$90\ \text{m} = \frac{90}{1000}\ \text{km} = 0{,}090\ \text{km} = 0{,}09\ \text{km}$, więc $6\ \text{km}\ 90\ \text{m} = 6{,}09\ \text{km}$.'
  - question: 'Jeśli $10$ maja wypada w niedzielę, to w jaki dzień tygodnia wypadnie $1$ czerwca tego samego roku?'
    options:
      - text: 'W poniedziałek'
        correct: true
      - text: 'W niedzielę'
        feedback: 'Maj ma $31$ dni! Od $10$ maja do $31$ maja mija $21$ dni (więc $31$ maja to niedziela), a $1$ czerwca to poniedziałek!'
      - text: 'We wtorek'
        feedback: 'Policz uważnie: $31 - 10 = 21$ dni w maju $+ 1$ dzień w czerwcu = $22$ dni; $22 = 3 \cdot 7 + 1$, więc niedziela $+ 1$ dzień = poniedziałek.'
      - text: 'W sobotę'
        feedback: 'Maj ma $31$ dni, a nie $30$! Dlatego $1$ czerwca wypada dzień po niedzieli.'
    explanation: 'Maj ma $31$ dni. Od $10$ maja do $1$ czerwca mija $(31 - 10) + 1 = 22$ dni. $22 = 3 \cdot 7 + 1$, więc niedziela $+ 1$ dzień = poniedziałek.'
```

## Część IV – Samoocena i podsumowanie

Zsumuj punkty z **Części II** (maks. $18\ \text{pkt}$) oraz poprawne odpowiedzi z **Części III** (maks. $8\ \text{pkt}$):

| Łączny wynik (maks. $26\ \text{pkt}$) | Poziom opanowania | Wskazówka na dalszą drogę |
|---|---|---|
| $23$–$26\ \text{pkt}$ | **Znakomicie!** | Świetne wyczucie ruchu, czasu i skali – możesz ruszać do Rozdziału 4 (algebra)! |
| $18$–$22\ \text{pkt}$ | **Bardzo dobrze** | Sprawdź drobne potknięcia (np. zera po przecinku albo resztę przy dniach tygodnia) i przelicz te zadania jeszcze raz. |
| $12$–$17\ \text{pkt}$ | **Solidne podstawy** | Wróć do wybranych lekcji z rozdziału 3 zgodnie ze wskazówkami poniżej. |
| poniżej $12\ \text{pkt}$ | **Warto powtórzyć spokojnie** | Przerób jeszcze raz przykłady z lekcji o prędkości, czasie zegarowym i skali, rysując schematy w zeszycie. |

- Potknięcia w **Zadaniach 1–2** $\to$ wróć do lekcji *Prędkość, droga, czas oraz zamiana km/h na m/s*.
- Potknięcia w **Zadaniach 3–5** $\to$ powtórz lekcję *Podróże, postoje, zegar i kalendarz*.
- Potknięcia w **Zadaniach 6–7** $\to$ odśwież lekcję *Skala na mapach i planach w obie strony*.

## Podsumowanie

- Znasz już nie tylko rachunki w teorii, ale potrafisz zaplanować realną podróż z postojami, przeliczyć prędkość z $\text{km/h}$ na $\text{m/s}$, policzyć termin w kalendarzu i odczytać każdą mapę oraz plan w skali.
- Z takim zapasem praktycznych narzędzi dużo łatwiej będzie wejść w kolejny rozdział – **wyrażenia algebraiczne i równania**!
