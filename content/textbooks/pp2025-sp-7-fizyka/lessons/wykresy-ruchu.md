---
title: "Czytamy wykresy ruchu: prędkość, droga i przyspieszenie"
requirements: ["II.6", "II.9"]
minutes: 45
status: szkic
goals:
  - odczytasz z wykresu s(t) drogę i obliczysz prędkość w każdym odcinku ruchu,
  - odczytasz z wykresu v(t) prędkość i obliczysz drogę jako pole prostokąta pod wykresem,
  - narysujesz wykresy s(t) i v(t) na podstawie opisu ruchu,
  - wyznaczysz z wykresu v(t) zmianę prędkości i przyspieszenie.
keywords: [wykres drogi od czasu, wykres prędkości od czasu, s(t), v(t), trójkąt przyrostów, pole pod wykresem, zmiana prędkości, przyspieszenie, ruch odcinkami jednostajny]
---

```recap
title: Zanim zaczniesz – przypomnij sobie
prompt: Ta lekcja łączy dwie wcześniejsze. Jeśli coś wymaga odświeżenia, wybierz kartę.
tabs:
  - label: Trójkąt przyrostów
    text: 'Dwa punkty na wykresie wyznaczają trójkąt: poziomy bok to przyrost czasu $\Delta t$, pionowy – przyrost wielkości. Tempo zmiany to pionowy bok podzielony przez poziomy.'
    link: /lekcja/pp2025-sp-7-fizyka/zmiana-i-tempo
    linkLabel: Wróć do lekcji „Wykres mówi – o ile i jak szybko?”
  - label: Prędkość i przyspieszenie
    text: 'W ruchu jednostajnym $v = s : t$. Przyspieszenie mówi, o ile zmienia się prędkość w każdej sekundzie: $a = \Delta v : \Delta t$.'
    link: /lekcja/pp2025-sp-7-fizyka/t-3-6
    linkLabel: Wróć do lekcji o prędkości i przyspieszeniu
```

## Droga do szkoły na wykresie

Ola jedzie rowerem do szkoły. Aplikacja w telefonie zapisała jej przejazd i narysowała **wykres drogi od czasu**. Ola najpierw jechała, potem stała na światłach, a potem znowu jechała.

Z samego wykresu można odczytać, jak szybko jechała w każdym odcinku i jaką drogę przebyła. Trzeba tylko wiedzieć, gdzie patrzeć.

## Prędkość z wykresu drogi od czasu

```scene
model: fizyka/wykres-ruchu-odczyt
title: Droga Oli do szkoły – wykres s(t)
caption: 'Wybierz odcinek przyciskiem z numerem pod wykresem albo kliknij linię wykresu. Żółty bok trójkąta to czas, fioletowy – droga przebyta w tym czasie. Na wykresie przyjęto, że w każdym odcinku Ola jechała ze stałą prędkością.'
height: 440
params: { etapy: [[120, 5], [60, 0], [180, 4]], wykres: s, odczyt: odcinek }
steps:
  - title: Trzy odcinki
    text: 'Wykres składa się z trzech prostych odcinków. W każdym z nich droga przyrasta równomiernie albo wcale, czyli prędkość jest stała – to **ruch odcinkami jednostajny**.'
    state: { odcinek: -1 }
    focus: wykres-s
  - title: Odcinek 1 – trójkąt przyrostów
    text: 'Od 0 s do 120 s droga wzrosła od 0 m do 600 m. Poziomy bok trójkąta to czas: $\Delta t = 120\ \text{s}$. Pionowy bok to droga: $\Delta s = 600\ \text{m}$.'
    state: { odcinek: 0 }
    focus: trojkat
  - title: Prędkość w odcinku 1
    text: 'Prędkość to droga podzielona przez czas: $v = \Delta s : \Delta t = 600\ \text{m} : 120\ \text{s} = 5\ \text{m/s}$.'
    state: { odcinek: 0 }
    focus: rachunek
  - title: Odcinek 2 – postój
    text: 'Linia jest pozioma: przez 60 s droga się nie zmienia, $\Delta s = 0$. Ola stoi na światłach, jej prędkość wynosi $0$.'
    state: { odcinek: 1 }
    focus: trojkat
  - title: Odcinek 3 – wolniej
    text: '$\Delta s = 1320\ \text{m} - 600\ \text{m} = 720\ \text{m}$ w czasie $180\ \text{s}$, więc $v = 4\ \text{m/s}$. Ten odcinek jest mniej stromy niż pierwszy – Ola jechała wolniej.'
    state: { odcinek: 2 }
    focus: rachunek
parts:
  - id: wykres-s
    name: Wykres s(t)
    text: 'Droga od czasu. Na osi poziomej czas w sekundach, na pionowej droga w metrach.'
  - id: odcinek
    name: Odcinki ruchu
    text: 'Każdy prosty odcinek wykresu to ruch ze stałą prędkością. Przyciski z numerami pod wykresem wybierają odcinek.'
  - id: trojkat
    name: Trójkąt przyrostów
    text: 'Żółty bok – czas trwania odcinka $\Delta t$. Fioletowy bok – droga $\Delta s$ przebyta w tym czasie.'
  - id: rachunek
    name: Rachunek
    text: 'Prędkość w wybranym odcinku: $v = \Delta s : \Delta t$.'
```

```callout
kind: zapamietaj
title: Prędkość z wykresu s(t)
text: 'Dla każdego prostego odcinka wykresu odczytaj przyrost drogi $\Delta s$ i przyrost czasu $\Delta t$, a potem podziel: $v = \Delta s : \Delta t$. Im bardziej **stromy** odcinek, tym **większa** prędkość. Odcinek **poziomy** oznacza **postój**.'
```

## Droga z wykresu prędkości od czasu

Ten sam przejazd można narysować inaczej: jako **wykres prędkości od czasu** $v(t)$. Na takim wykresie każdy odcinek ruchu jednostajnego to **pozioma kreska**.

Jak z takiego wykresu odczytać drogę? Prędkość $5\ \text{m/s}$ mówi, że w **każdej** sekundzie Ola przejeżdża $5\ \text{m}$. W ciągu $120$ sekund przejedzie $120$ razy po $5\ \text{m}$, czyli $s = v \cdot t = 600\ \text{m}$. Na wykresie to **pole prostokąta**: wysokość to prędkość, szerokość to czas.

```scene
model: fizyka/wykres-ruchu-odczyt
title: Ten sam ruch na dwóch wykresach
caption: 'U góry wykres drogi od czasu s(t), na dole wykres prędkości od czasu v(t). Wybierz odcinek przyciskiem z numerem. Na v(t) limonkowy prostokąt ma pole równe drodze przebytej w tym odcinku. Pionowa kropkowana kreska na v(t) to skok prędkości – w zadaniach szkolnych pomijamy krótkie hamowanie i ruszanie.'
height: 500
params: { etapy: [[120, 5], [60, 0], [180, 4]], wykres: oba, odczyt: odcinek }
steps:
  - title: Dwa wykresy jednego ruchu
    text: 'U góry wykres drogi od czasu, na dole – prędkości od czasu. Na wykresie $v(t)$ widać trzy poziome kreski: 5 m/s, 0 m/s i 4 m/s.'
    state: { odcinek: -1 }
    focus: wykres-v
  - title: Pole prostokąta to droga
    text: 'Odcinek 1: prostokąt pod wykresem ma wysokość 5 m/s i szerokość 120 s. Jego pole to $5\ \text{m/s} \cdot 120\ \text{s} = 600\ \text{m}$ – dokładnie tyle przybyło na wykresie $s(t)$.'
    state: { odcinek: 0 }
    focus: pole
  - title: Postój – zero metrów
    text: 'Odcinek 2: kreska leży na osi czasu, prędkość wynosi 0. Prostokąta nie ma, więc droga w tym czasie to 0 m. Na wykresie $s(t)$ widać w tym miejscu poziomą linię.'
    state: { odcinek: 1 }
    focus: odcinek
  - title: Odcinek 3
    text: 'Prostokąt o wysokości 4 m/s i szerokości 180 s: $s = 4\ \text{m/s} \cdot 180\ \text{s} = 720\ \text{m}$.'
    state: { odcinek: 2 }
    focus: pole
  - title: Cała droga
    text: 'Dodajemy drogi z kolejnych odcinków: $600\ \text{m} + 0\ \text{m} + 720\ \text{m} = 1320\ \text{m}$. Tyle pokazuje koniec wykresu $s(t)$ – do szkoły Ola ma 1320 m.'
    state: { odcinek: 2 }
    focus: wykres-s
parts:
  - id: wykres-s
    name: Wykres s(t)
    text: 'Droga od czasu. Stromość odcinka mówi o prędkości.'
  - id: wykres-v
    name: Wykres v(t)
    text: 'Prędkość od czasu. W ruchu odcinkami jednostajnym – poziome kreski.'
  - id: odcinek
    name: Odcinki ruchu
    text: 'Ten sam odcinek jest zaznaczony na obu wykresach naraz.'
  - id: trojkat
    name: Trójkąt przyrostów
    text: 'Na wykresie s(t): czas $\Delta t$ i droga $\Delta s$ w wybranym odcinku.'
  - id: pole
    name: Pole pod wykresem v(t)
    text: 'Prostokąt o wysokości $v$ i szerokości $\Delta t$. Jego pole $v \cdot \Delta t$ to droga przebyta w tym odcinku.'
  - id: rachunek
    name: Rachunek
    text: 'Prędkość z wykresu s(t) i droga z wykresu v(t) dla wybranego odcinka.'
```

```callout
kind: zapamietaj
title: Droga z wykresu v(t)
text: 'Drogę przebytą w ruchu jednostajnym odczytasz z wykresu $v(t)$ jako **pole prostokąta** pod wykresem: $s = v \cdot \Delta t$. Gdy ruch ma kilka odcinków, dodaj drogi z każdego z nich.'
```

## Rysujemy wykresy z opisu ruchu

Działa to też w drugą stronę: z opisu ruchu można narysować oba wykresy.

```derivation
title: Przykład – Kuba jedzie do szkoły
intro: 'Kuba idzie na przystanek hulajnóg 2 min z prędkością $1{,}5\ \text{m/s}$, potem 1 min wypożycza hulajnogę, a potem jedzie nią 3 min z prędkością $4\ \text{m/s}$. Narysuj wykresy $s(t)$ i $v(t)$.'
idea: 'Najpierw zamień minuty na sekundy. Potem policz drogę w każdym odcinku i zapisz, jaką drogę Kuba przebył od startu do końca każdego odcinka. Te punkty połącz odcinkami prostymi – to wykres $s(t)$. Wykres $v(t)$ to poziome kreski na wysokości prędkości.'
steps:
  - eq: '\begin{gathered}2\ \text{min} = 120\ \text{s}, \quad 1\ \text{min} = 60\ \text{s},\\ 3\ \text{min} = 180\ \text{s}\end{gathered}'
    op: 'Droga w odcinku 1'
  - eq: 's_1 = 1{,}5\ \text{m/s} \cdot 120\ \text{s} = 180\ \text{m}'
    op: 'Odcinek 2 to postój'
    why: 'Gdy Kuba stoi, jego prędkość wynosi $0$, więc droga przez tę minutę się nie zwiększa.'
  - eq: 's_2 = 0\ \text{m}'
    op: 'Droga w odcinku 3'
  - eq: 's_3 = 4\ \text{m/s} \cdot 180\ \text{s} = 720\ \text{m}'
    op: 'Punkty wykresu s(t): czas i droga od startu'
    why: 'Na wykresie $s(t)$ zaznaczamy całą drogę przebytą od startu, a nie drogę z jednego odcinka. Dlatego na końcu każdego odcinka dodajemy jego drogę do poprzedniej.'
  - eq: '\begin{gathered}(0\ \text{s};\ 0\ \text{m}),\ (120\ \text{s};\ 180\ \text{m}),\\ (180\ \text{s};\ 180\ \text{m}),\ (360\ \text{s};\ 900\ \text{m})\end{gathered}'
final: 's_{\text{całk}} = 180\ \text{m} + 0\ \text{m} + 720\ \text{m} = 900\ \text{m}'
result: 'Wykres $s(t)$: łamana przez cztery punkty (wznosi się, potem jest pozioma, potem znowu się wznosi – bardziej stromo). Wykres $v(t)$: kreska na wysokości $1{,}5\ \text{m/s}$ od 0 do 120 s, na osi czasu od 120 s do 180 s i na wysokości $4\ \text{m/s}$ od 180 s do 360 s.'
```

Porównaj swój rysunek z wykresami w scenie poniżej. Kliknij odcinki, żeby sprawdzić liczby.

```scene
model: fizyka/wykres-ruchu-odczyt
title: Sprawdź swój rysunek – przejazd Kuby
caption: 'Wykresy narysowane z opisu ruchu Kuby. Wybierz odcinek przyciskiem z numerem pod wykresem.'
height: 500
start: explore
params: { etapy: [[120, 1.5], [60, 0], [180, 4]], wykres: oba, odczyt: odcinek, odcinek: -1 }
parts:
  - id: wykres-s
    name: Wykres s(t)
    text: 'Łamana przez punkty (0; 0), (120; 180), (180; 180) i (360; 900).'
  - id: wykres-v
    name: Wykres v(t)
    text: 'Trzy poziome kreski: 1,5 m/s, 0 i 4 m/s.'
  - id: odcinek
    name: Odcinki ruchu
    text: 'Wybierz odcinek, żeby zobaczyć przyrosty i pole prostokąta.'
```

## Zmiana prędkości i przyspieszenie z wykresu v(t)

Gdy prędkość zmienia się równomiernie, wykres $v(t)$ nie jest już poziomy, tylko **pochyły**. Z takiego wykresu odczytamy, o ile zmieniła się prędkość i jak szybko.

```scene
model: fizyka/wykres-ruchu-odczyt
title: Tramwaj rusza, jedzie i hamuje
caption: 'Wykres prędkości tramwaju od czasu. Przeciągnij znaczniki t₁ i t₂ pod osią czasu (albo wybierz znacznik i użyj strzałek na klawiaturze). Żółty bok trójkąta to czas Δt, fioletowy – zmiana prędkości Δv.'
height: 440
params: { etapy: [[6, 0, 12], [8, 12, 12], [4, 12, 0]], wykres: v, odczyt: punkty, t1: 0, t2: 6 }
steps:
  - title: Trzy części ruchu
    text: 'Tramwaj rusza z przystanku (wykres się wznosi), potem jedzie równo (wykres poziomy), a na końcu hamuje (wykres opada).'
    state: { odczyt: brak }
    focus: wykres-v
  - title: Ruszanie
    text: 'Znaczniki stoją na 0 s i 6 s. Prędkość wzrosła od 0 do 12 m/s: $\Delta v = 12\ \text{m/s}$ w czasie $\Delta t = 6\ \text{s}$. Przyspieszenie $a = \Delta v : \Delta t = 2\ \text{m/s}^2$ – co sekundę prędkość rośnie o 2 m/s.'
    state: { odczyt: punkty, t1: 0, t2: 6 }
    focus: trojkat
  - title: Mniejszy kawałek, ten sam wynik
    text: 'Znaczniki na 2 s i 4 s: $\Delta v = 8\ \text{m/s} - 4\ \text{m/s} = 4\ \text{m/s}$, $\Delta t = 2\ \text{s}$, czyli znowu $a = 2\ \text{m/s}^2$. Wykres jest prostą, więc w każdym kawałku tego odcinka wynik jest taki sam.'
    state: { odczyt: punkty, t1: 2, t2: 4 }
    focus: rachunek
  - title: Jazda równa
    text: 'Między 6 s a 14 s wykres jest poziomy. Prędkość się nie zmienia: $\Delta v = 0$, więc $a = 0$. To ruch jednostajny.'
    state: { odczyt: punkty, t1: 8, t2: 12 }
    focus: rachunek
  - title: Hamowanie
    text: 'Od 14 s do 18 s prędkość spada od 12 m/s do 0: $\Delta v = -12\ \text{m/s}$, $\Delta t = 4\ \text{s}$, $a = -3\ \text{m/s}^2$. Minus oznacza, że prędkość maleje – tramwaj ma **opóźnienie** $3\ \text{m/s}^2$.'
    state: { odczyt: punkty, t1: 14, t2: 18 }
    focus: trojkat
  - title: Twoja kolej
    text: 'Przeciągnij znaczniki w inne miejsca. Gdzie przyspieszenie jest dodatnie, gdzie równe zeru, a gdzie ujemne?'
    state: { odczyt: punkty, t1: 1, t2: 16 }
parts:
  - id: wykres-v
    name: Wykres v(t)
    text: 'Prędkość tramwaju od czasu. Pochyły odcinek – prędkość zmienia się równomiernie; poziomy – stała prędkość.'
  - id: znaczniki
    name: Znaczniki t₁ i t₂
    text: 'Wyznaczają przedział czasu. Przeciągnij je pod osią czasu.'
  - id: trojkat
    name: Trójkąt przyrostów
    text: 'Żółty bok – czas $\Delta t = t_2 - t_1$. Fioletowy bok – zmiana prędkości $\Delta v = v(t_2) - v(t_1)$.'
  - id: rachunek
    name: Rachunek
    text: 'Przyspieszenie $a = \Delta v : \Delta t$. Gdy prędkość maleje, $\Delta v$ i $a$ wychodzą ujemne.'
```

```callout
kind: zapamietaj
title: Przyspieszenie z wykresu v(t)
text: 'Odczytaj prędkość na początku i na końcu przedziału czasu. Zmiana prędkości to $\Delta v = v_{\text{końc}} - v_{\text{pocz}}$, a przyspieszenie $a = \Delta v : \Delta t$. Wykres się **wznosi** – ciało przyspiesza ($a > 0$). Wykres jest **poziomy** – $a = 0$. Wykres **opada** – ciało hamuje ($a < 0$, opóźnienie).'
```

## Twoja kolej

```scene
model: fizyka/wykres-ruchu-odczyt
title: Do zadania 1 – przejazd hulajnogą
caption: 'Wybierz odcinek przyciskiem z numerem. Scena pokazuje odczyty z wykresu, a wynik policz samodzielnie – w miejscu wyniku stoi znak zapytania.'
height: 440
start: explore
params: { etapy: [[100, 4], [50, 0], [150, 6]], wykres: s, odczyt: odcinek, odcinek: -1, wynik: false }
parts:
  - id: wykres-s
    name: Wykres s(t)
    text: 'Droga przejazdu hulajnogą od czasu.'
  - id: odcinek
    name: Odcinki ruchu
    text: 'Wybierz odcinek, żeby odczytać $\Delta s$ i $\Delta t$.'
```

```reveal
title: Zadanie 1 – odczytaj z wykresu
prompt: 'Na podstawie wykresu $s(t)$ powyżej: a) oblicz prędkość w odcinku 1, b) oblicz prędkość w odcinku 3, c) podaj całą drogę, d) oblicz prędkość średnią na całej trasie (zaokrąglij do dwóch cyfr znaczących).'
hint: 'W każdym odcinku podziel $\Delta s$ przez $\Delta t$. Prędkość średnia to cała droga podzielona przez cały czas – razem z postojem.'
parts:
  - label: 'a) odcinek 1'
    task: 'v_1 = \Delta s : \Delta t'
    steps:
      - eq: 'v_1 = 400\ \text{m} : 100\ \text{s} = 4\ \text{m/s}'
    final: 'v_1 = 4\ \text{m/s}'
  - label: 'b) odcinek 3'
    task: 'v_3 = \Delta s : \Delta t'
    steps:
      - eq: '\Delta s = 1300\ \text{m} - 400\ \text{m} = 900\ \text{m}'
        op: 'Dzielimy przez czas odcinka: $300\ \text{s} - 150\ \text{s} = 150\ \text{s}$'
      - eq: 'v_3 = 900\ \text{m} : 150\ \text{s} = 6\ \text{m/s}'
    final: 'v_3 = 6\ \text{m/s}'
  - label: 'c) cała droga'
    task: 's_{\text{całk}}'
    steps:
      - eq: 's_{\text{całk}} = 400\ \text{m} + 0\ \text{m} + 900\ \text{m} = 1300\ \text{m}'
    final: 's_{\text{całk}} = 1300\ \text{m}'
  - label: 'd) prędkość średnia'
    task: 'v_{\text{śr}} = s_{\text{całk}} : t_{\text{całk}}'
    idea: 'Postój też trwa, więc do całego czasu wliczamy wszystkie trzy odcinki – cały czas to koniec wykresu, $300\ \text{s}$.'
    steps:
      - eq: 'v_{\text{śr}} = 1300\ \text{m} : 300\ \text{s} = 4{,}33\ldots\ \text{m/s}'
        op: 'Zaokrąglamy do dwóch cyfr znaczących'
      - eq: 'v_{\text{śr}} \approx 4{,}3\ \text{m/s}'
    final: 'v_{\text{śr}} \approx 4{,}3\ \text{m/s}'
```

```reveal
title: Zadanie 2 – narysuj wykresy
prompt: 'Rowerzysta jedzie 10 s z prędkością $6\ \text{m/s}$, potem stoi 5 s, a potem jedzie 10 s z prędkością $3\ \text{m/s}$. Wypisz punkty wykresu $s(t)$ i opisz wykres $v(t)$. Jaką drogę przebył?'
hint: 'Policz drogę w każdym odcinku i dodawaj ją do drogi przebytej wcześniej.'
idea: 'Na końcu każdego odcinka zapisz czas od startu i całą drogę od startu. Te punkty połącz odcinkami prostymi.'
steps:
  - eq: 's_1 = 6\ \text{m/s} \cdot 10\ \text{s} = 60\ \text{m}'
    op: 'Postój: droga się nie zmienia'
  - eq: 's_2 = 0\ \text{m}'
    op: 'Trzeci odcinek'
  - eq: 's_3 = 3\ \text{m/s} \cdot 10\ \text{s} = 30\ \text{m}'
    op: 'Punkty wykresu s(t)'
  - eq: '\begin{gathered}(0\ \text{s};\ 0\ \text{m}),\ (10\ \text{s};\ 60\ \text{m}),\\ (15\ \text{s};\ 60\ \text{m}),\ (25\ \text{s};\ 90\ \text{m})\end{gathered}'
final: 's_{\text{całk}} = 60\ \text{m} + 0\ \text{m} + 30\ \text{m} = 90\ \text{m}'
result: 'Wykres $v(t)$: kreska na wysokości $6\ \text{m/s}$ od 0 do 10 s, na osi czasu od 10 s do 15 s i na wysokości $3\ \text{m/s}$ od 15 s do 25 s. Rowerzysta przebył **90 m**.'
```

```scene
model: fizyka/wykres-ruchu-odczyt
title: Do zadania 3 – samochód przyspiesza
caption: 'Wykres prędkości samochodu od czasu. Przeciągnij znaczniki t₁ i t₂. Scena pokazuje odczyty, a przyspieszenie policz samodzielnie.'
height: 420
start: explore
params: { etapy: [[5, 5, 20], [5, 20, 20]], wykres: v, odczyt: punkty, t1: 0, t2: 2, wynik: false }
parts:
  - id: wykres-v
    name: Wykres v(t)
    text: 'Prędkość samochodu od czasu.'
  - id: znaczniki
    name: Znaczniki t₁ i t₂
    text: 'Ustaw je na początku i na końcu pochyłego odcinka.'
```

```reveal
title: Zadanie 3 – przyspieszenie z wykresu
prompt: 'Z wykresu $v(t)$ powyżej odczytaj prędkość samochodu w chwili $0\ \text{s}$ i w chwili $5\ \text{s}$. Oblicz zmianę prędkości i przyspieszenie w pierwszych 5 sekundach. Jakie jest przyspieszenie od 5 s do 10 s?'
hint: 'Ustaw znaczniki na 0 s i 5 s. Odejmij prędkość początkową od końcowej.'
parts:
  - label: 'a) od 0 s do 5 s'
    task: 'a = \Delta v : \Delta t'
    steps:
      - eq: '\Delta v = 20\ \text{m/s} - 5\ \text{m/s} = 15\ \text{m/s}'
        op: 'Dzielimy przez czas $5\ \text{s}$'
      - eq: 'a = 15\ \text{m/s} : 5\ \text{s} = 3\ \text{m/s}^2'
    final: 'a = 3\ \text{m/s}^2'
  - label: 'b) od 5 s do 10 s'
    task: 'a = \Delta v : \Delta t'
    steps:
      - eq: '\Delta v = 20\ \text{m/s} - 20\ \text{m/s} = 0'
        op: 'Zero podzielone przez czas daje zero'
      - eq: 'a = 0 : 5\ \text{s} = 0'
    final: 'a = 0'
result: 'W pierwszych 5 sekundach prędkość rośnie o **3 m/s co sekundę** ($a = 3\ \text{m/s}^2$). Potem samochód jedzie ze stałą prędkością $20\ \text{m/s}$, więc $a = 0$.'
```

## Sprawdź się

```quiz
title: Wykresy ruchu
questions:
  - question: 'Na wykresie $s(t)$ widać poziomy odcinek. Co robi ciało w tym czasie?'
    options:
      - text: 'stoi w miejscu'
        correct: true
      - text: 'porusza się ze stałą prędkością'
        feedback: 'Pozioma kreska oznacza ruch jednostajny na wykresie $v(t)$. Na wykresie $s(t)$ oznacza, że droga nie przyrasta.'
      - text: 'przyspiesza'
        feedback: 'Gdy ciało przyspiesza, wykres $s(t)$ zakrzywia się i jest coraz bardziej stromy. Poziomy odcinek oznacza, że droga nie przyrasta.'
  - question: 'Z wykresu $s(t)$: w czasie od 20 s do 40 s droga wzrosła od 100 m do 300 m. Jaka była prędkość?'
    options:
      - text: '10 m/s'
        correct: true
      - text: '7,5 m/s'
        feedback: 'To 300 m podzielone przez 40 s. Dzielimy przyrost drogi przez przyrost czasu: 200 m : 20 s.'
      - text: '15 m/s'
        feedback: 'Weź przyrost drogi (300 m − 100 m) i przyrost czasu (40 s − 20 s).'
    explanation: '$\Delta s = 300\ \text{m} - 100\ \text{m} = 200\ \text{m}$, $\Delta t = 40\ \text{s} - 20\ \text{s} = 20\ \text{s}$, więc $v = 200\ \text{m} : 20\ \text{s} = 10\ \text{m/s}$.'
  - question: 'Na wykresie $v(t)$ pozioma kreska na wysokości 8 m/s trwa od 0 s do 15 s. Jaką drogę przebyło ciało?'
    options:
      - text: '120 m'
        correct: true
      - text: '23 m'
        feedback: 'Prędkości i czasu się nie dodaje. Droga to pole prostokąta: $8\ \text{m/s} \cdot 15\ \text{s}$.'
      - text: '8 m'
        feedback: '8 m to droga przebyta w jednej sekundzie. Ciało poruszało się przez 15 sekund.'
  - question: 'Wykres $v(t)$ wznosi się od 2 m/s w chwili 0 s do 10 m/s w chwili 4 s. Jakie jest przyspieszenie?'
    options:
      - text: '$2\ \text{m/s}^2$'
        correct: true
      - text: '$2{,}5\ \text{m/s}^2$'
        feedback: 'Tak wyszłoby z samej prędkości końcowej: 10 : 4. Dzielimy **zmianę** prędkości: $(10 - 2)\ \text{m/s} : 4\ \text{s}$.'
      - text: '$8\ \text{m/s}^2$'
        feedback: '8 m/s to zmiana prędkości. Trzeba ją jeszcze podzielić przez czas 4 s.'
  - question: 'Wykres $v(t)$ opada od 15 m/s do 0 w ciągu 5 s. Co z niego wynika?'
    options:
      - text: 'ciało hamuje, $a = -3\ \text{m/s}^2$ (opóźnienie $3\ \text{m/s}^2$)'
        correct: true
      - text: 'ciało przyspiesza, $a = 3\ \text{m/s}^2$'
        feedback: 'Prędkość maleje, więc ciało zwalnia. Zmiana prędkości jest ujemna.'
      - text: 'ciało się cofa'
        feedback: 'Wykres $v(t)$ jest nad osią czasu – ciało jedzie cały czas w tę samą stronę, tylko coraz wolniej.'
  - question: 'Dwa odcinki wykresu $s(t)$ są proste, ale drugi jest bardziej stromy. Co to znaczy?'
    options:
      - text: 'w drugim odcinku prędkość była większa'
        correct: true
      - text: 'w drugim odcinku ciało przyspieszało'
        feedback: 'Prosty odcinek wykresu $s(t)$ oznacza stałą prędkość. Większa stromość – większa, ale stała prędkość.'
      - text: 'w drugim odcinku ciało było dalej od startu'
        feedback: 'Stromość nie mówi, gdzie jest ciało, tylko jak szybko przybywa drogi.'
```

## Podsumowanie

- Z wykresu **$s(t)$** odczytujemy drogę. Prędkość w odcinku liczymy z trójkąta przyrostów: $v = \Delta s : \Delta t$. Bardziej stromy odcinek – większa prędkość, poziomy – postój.
- Z wykresu **$v(t)$** w ruchu odcinkami jednostajnym drogę liczymy jako **pole prostokąta**: $s = v \cdot \Delta t$. Drogi z odcinków dodajemy.
- Wykres $s(t)$ rysujemy z opisu ruchu: na końcu każdego odcinka zaznaczamy czas od startu i **całą** drogę od startu, a punkty łączymy odcinkami.
- Gdy prędkość zmienia się równomiernie, z wykresu **$v(t)$** odczytujemy **zmianę prędkości** $\Delta v$ i liczymy **przyspieszenie** $a = \Delta v : \Delta t$. Wykres opadający – hamowanie (opóźnienie).
