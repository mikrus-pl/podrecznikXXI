---
title: 'Prędkość, droga i czas w codziennych podróżach'
requirements: ["kl4-6.2.12"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, co w praktyce oznaczają jednostki prędkości km/h oraz m/s,
  - obliczysz drogę, prędkość lub czas podróży na podstawie dwóch pozostałych wielkości,
  - zadbasz o zgodność jednostek, zamieniając minuty na ułamki godziny (np. 15 min, 30 min, 45 min),
  - przeliczysz proste prędkości między m/s a km/h.
keywords: [prędkość, droga, czas, km/h, m/s, zamiana jednostek, ruch jednostajny]
---

## Co naprawdę znaczy 15 km/h i 10 m/s?

W sobotnie przedpołudnie Pola wybrała się z rodziną na wycieczkę rowerową. Jej licznik na kierownicy pokazuje równiutkie **15 km/h**. Kilka minut później obok ścieżki śmignął pociąg pospieszny jadący **120 km/h**, a na szkolnym boisku Bartek podczas biegu sprinterskiego pędził prawie **6 m/s**.

Zanim pojawi się jakikolwiek wzór, przeczytaj te skróty głośno po polsku:
- **$15\text{ km/h}$** (piętnastu kilometrów na godzinę) znaczy dosłownie: **w każdą 1 godzinę rower pokonuje 15 kilometrów**.
- **$6\text{ m/s}$** (sześciu metrów na sekundę) znaczy dosłownie: **w każdą 1 sekundę biegacz pokonuje 6 metrów**.

Jeśli to jedno zdanie masz w głowie, cała reszta robi się banalnie prosta! Skoro rower Poli w 1 godzinę pokonuje $15\text{ km}$, to:
- w $2$ godziny przejedzie $2 \cdot 15 = 30\text{ km}$,
- w $3$ godziny przejedzie $3 \cdot 15 = 45\text{ km}$,
- w pół godziny ($0{,}5\text{ h}$) przejedzie połowę z $15\text{ km}$, czyli $7{,}5\text{ km}$!

```callout
kind: definicja
title: Prędkość, droga i czas – trzy oznaczenia
text: |-
  W matematyce i fizyce używamy trzech krótkich symboli z języka łacińskiego i angielskiego:
  - **$v$** – **prędkość** (ile drogi przypada na jedną jednostkę czasu, np. w $\text{km/h}$ lub $\text{m/s}$),
  - **$s$** – **droga** (długość przebytej trasy, np. w $\text{km}$ lub $\text{m}$),
  - **$t$** – **czas** podróży (np. w $\text{h}$ lub $\text{s}$).
```

### Ile to właściwie jest? Prędkości wokół nas

| kto lub co się porusza | typowa prędkość | jak daleko w 1 jednostkę czasu |
|---|---|---|
| szybki spacer pieszego | $5\text{ km/h}$ | $5\text{ km}$ w godzinę |
| wycieczka rowerowa | $15\text{ km/h}$ | $15\text{ km}$ w godzinę |
| samochód w mieście (limit) | $50\text{ km/h}$ | $50\text{ km}$ w godzinę |
| pociąg pospieszny | $120\text{ km/h}$ | $120\text{ km}$ w godzinę |
| świetny sprinter szkolny | $7\text{ m/s}$ | $7\text{ m}$ w sekundę |
| gepard w pełnym biegu | $30\text{ m/s}$ | $30\text{ m}$ w sekundę ($108\text{ km/h}$!) |

## Trzy pytania każdego podróżnika

Znasz już z poprzedniej lekcji korzystanie ze wzorów z literami. W podróżach pojawiają się dokładnie trzy pytania – każde z nich wynika ze zwykłego rozsądku:

```scene
model: matematyka/tor-predkosci
title: Trójkąt s = v · t na torze
caption: Wybierz szukaną wielkość (albo kliknij literę w trójkącie), a pozostałe dwie ustaw suwakami. Tor to droga pocięta na odcinki – po jednym na każdą godzinę jazdy.
height: 460
params: { tryb: trojkat, ikona: "🚆" }
controls:
  - id: szukane
    label: Szukam
    type: choice
    value: s
    options:
      - { value: s, label: drogi s }
      - { value: v, label: prędkości v }
      - { value: t, label: czasu t }
  - { id: v, label: Prędkość v, type: slider, min: 0, max: 120, step: 1, value: 90, unit: km/h }
  - { id: t, label: Czas t, type: slider, min: 0, max: 5, step: 0.25, value: 3, unit: h }
  - { id: s, label: Droga s, type: slider, min: 0, max: 360, step: 1, value: 270, unit: km }
steps:
  - title: Jeden odcinek = jedna godzina
    text: 'Pociąg jedzie $90\text{ km/h}$: w każdą godzinę przybywa jeden odcinek długości $90\text{ km}$.'
    focus: odcinek
    state: { szukane: s, v: 90, t: 3, ikona: "🚆" }
  - title: Droga s = v · t
    text: 'Trzy godziny to trzy takie odcinki: $s = 90 \cdot 3 = 270\text{ km}$.'
    focus: wzor
    state: { szukane: s, v: 90, t: 3, ikona: "🚆" }
  - title: 'Prędkość v = s : t'
    text: 'Droga $240\text{ km}$ w $2$ godziny: tniemy tor na $2$ równe odcinki. Jeden odcinek to $240 : 2 = 120\text{ km}$, więc $v = 120\text{ km/h}$.'
    focus: odcinek
    state: { szukane: v, s: 240, t: 2, ikona: "🚆" }
  - title: 'Czas t = s : v'
    text: 'Do dziadków jest $180\text{ km}$, a samochód jedzie $60\text{ km/h}$. Ile odcinków po $60\text{ km}$ mieści się w $180\text{ km}$? Trzy, więc $t = 3\text{ h}$.'
    focus: trojkat
    state: { szukane: t, s: 180, v: 60, ikona: "🚗" }
  - title: Ćwierć odcinka
    text: 'Pola jedzie $16\text{ km/h}$ przez kwadrans, czyli $\frac{1}{4}\text{ h} = 0{,}25\text{ h}$. Na torze jest tylko ćwierć odcinka: $16 \cdot 0{,}25 = 4\text{ km}$.'
    focus: tor
    state: { szukane: s, v: 16, t: 0.25, ikona: "🚲" }
  - title: Twoja kolej
    text: 'Ustaw prędkość $50\text{ km/h}$ i czas $2\text{ h}$. Zanim spojrzysz na wynik, powiedz, ile odcinków pojawi się na torze i jaka wyjdzie droga.'
    state: { szukane: s, v: 0, t: 2, ikona: "🚗" }
parts:
  - id: tor
    name: Tor – droga s
    text: 'Cała długość toru to droga $s$, którą pojazd przejechał.'
  - id: odcinek
    name: Odcinek „1 h”
    text: 'Droga przejechana w **jedną** godzinę. Jego długość to właśnie prędkość $v$ w $\text{km/h}$.'
  - id: pojazd
    name: Pojazd
    text: 'Jedzie ze stałą prędkością – każdy odcinek „1 h” jest tak samo długi.'
  - id: trojkat
    name: Trójkąt zależności
    text: 'Zakryj szukaną literę: $s$ nad kreską to $v \cdot t$, $v$ pod kreską obok $t$ to $s : t$, a $t$ to $s : v$.'
  - id: wzor
    name: Wzór i wynik
    text: 'Najpierw wzór, potem liczby, na końcu wynik z jednostką.'
```

1. **Jak daleko zajadę? (Droga $s$)**
   Jedziesz pociągiem ze stałą prędkością $90\text{ km/h}$ przez $3\text{ godziny}$. W każdą godzinę przybywa $90\text{ km}$, więc łącznie pokonasz $90 \cdot 3 = 270\text{ km}$.

   $$
   s = v \cdot t
   $$

2. **Jak szybko jedzie pociąg? (Prędkość $v$)**
   Pociąg przejechał $240\text{ km}$ w $2\text{ godziny}$. Ile kilometrów przypadło na **jedną** godzinę? Dzielimy całą drogę przez czas: $240 : 2 = 120\text{ km/h}$.

   $$
   v = s : t \quad \left(\text{czyli } v = \frac{s}{t}\right)
   $$

3. **Jak długo potrwa podróż? (Czas $t$)**
   Do dziadków jest $180\text{ km}$, a samochód jedzie równym tempem $60\text{ km/h}$. Ile „godzinnych porcji po $60\text{ km}$” mieści się w $180\text{ km}$? Dzielimy drogę przez prędkość: $180 : 60 = 3\text{ h}$.

   $$
   t = s : v \quad \left(\text{czyli } t = \frac{s}{v}\right)
   $$

```numberline
title: Kiedy rowerzysta dotrze do celu?
task: 'Rowerzysta jedzie ze stałą prędkością 12 km/h. Po ilu godzinach pokona trasę o długości 30 km? Zaznacz ten czas (w godzinach) na osi.'
min: 0
max: 5
subdivisions: 2
target: 2.5
tolerance: 0.05
```

## Najważniejsza zasada w trasie: pilnuj zgodności jednostek!

Co się stanie, gdy prędkość podana jest w **km/h**, a czas w **minutach**? Na przykład: Pola jedzie rowerem **$16\text{ km/h}$** przez **$15\text{ minut}$**. Czy przejedzie $16 \cdot 15 = 240\text{ km}$?! Oczywiście, że nie – w kwadrans na rowerze nikt nie przejedzie pół Polski!

Zanim pomnożysz albo podzielisz, **jednostki muszą do siebie pasować**:
- przy **km/h** droga musi być w **kilometrach ($\text{km}$)**, a czas w **godzinach ($\text{h}$)**,
- przy **m/s** droga musi być w **metrach ($\text{m}$)**, a czas w **sekundach ($\text{s}$)**.

```callout
kind: uwaga
title: 30 minut to 0,5 godziny – NIE 0,3 godziny!
text: |-
  Godzina ma **$60$ minut**, a nie $100$! Dlatego najpopularniejsze odcinki czasu zamieniamy na ułamki godziny tak:
  - **$30\text{ min}$** (pół godziny) – to $\frac{30}{60}\text{ h}$, po skróceniu $\frac{1}{2}\text{ h}$, czyli **$0{,}5\text{ h}$**,
  - **$15\text{ min}$** (ćwierć godziny) – to $\frac{15}{60}\text{ h}$, po skróceniu $\frac{1}{4}\text{ h}$, czyli **$0{,}25\text{ h}$**,
  - **$45\text{ min}$** (trzy kwadranse) – to $\frac{45}{60}\text{ h}$, po skróceniu $\frac{3}{4}\text{ h}$, czyli **$0{,}75\text{ h}$**,
  - **$20\text{ min}$** – to $\frac{20}{60}\text{ h}$, po skróceniu **$\frac{1}{3}\text{ h}$**,
  - **$1\text{ h } 30\text{ min}$** – to $1\frac{1}{2}\text{ h}$, czyli **$1{,}5\text{ h}$**.
```

Sprawdźmy teraz trasę Poli z początku akapitu: prędkość wynosi $16\text{ km/h}$, a czas jazdy to $15\text{ minut}$.

```derivation
title: 'Przykład – Trasa Poli z zamianą minut na godziny'
intro: 'Najpierw dopasowujemy jednostkę czasu do prędkości podanej w $\text{km/h}$, a dopiero potem liczymy drogę.'
steps:
  - label: 'Krok 1 – Zamiana minut na ułamek godziny'
    eq: 't = 15\text{ min}'
    op: 'Zapisujemy $15$ minut jako część $60$-minutowej godziny'
    why: 'Skoro prędkość mamy w $\text{km/h}$, czas również musi być wyrażony w godzinach.'
  - eq: 't = \frac{15}{60}\text{ h}'
    op: 'Skracamy ułamek przez $15$'
    why: 'W godzinie mieszczą się dokładnie cztery kwadranse ($60 : 15 = 4$).'
  - eq: 't = \frac{1}{4}\text{ h}'
    op: 'Podstawiamy prędkość i czas do wzoru $s = v \cdot t$'
    why: 'Jednostki już do siebie pasują ($\text{km/h}$ i $\text{h}$), więc możemy pomnożyć.'
  - label: 'Krok 2 – Obliczenie drogi'
    eq: 's = 16 \cdot \frac{1}{4}'
    op: 'Obliczamy ćwierć z $16$ (dzielimy $16$ przez $4$)'
    why: 'W całą godzinę rower pokonuje $16\text{ km}$, więc w ćwierć godziny pokona cztery razy mniej.'
  - eq: 's = 4\text{ km}'
result: 'W kwadrans Pola przejedzie **$4\text{ km}$** – ten wynik ma pełny sens!'
```

## Jak porównać m/s z km/h?

Igor biegnie na zawodach z prędkością **$5\text{ m/s}$**, a Pola jedzie obok na rowerze z prędkością **$18\text{ km/h}$**. Kto porusza się szybciej? Przeliczmy prędkość Igora na kilometry na godzinę krok po kroku – bez zgadywania!

```scene
model: matematyka/tor-predkosci
title: 5 m/s – ile to w godzinę?
caption: Wybieraj kolejne okresy czasu. Oś czasu i oś drogi rozciągają się razem, a poprzedni odcinek kurczy się do jednej z 60 kratek.
height: 440
params: { tryb: jednostki, v: 5 }
controls:
  - id: skala
    label: Okres czasu
    type: choice
    value: 0
    options:
      - { value: 0, label: 1 s }
      - { value: 1, label: 1 min }
      - { value: 2, label: 1 h }
      - { value: 3, label: km/h }
steps:
  - title: W 1 sekundę 5 metrów
    text: 'Igor biegnie $5\text{ m/s}$: przez **jedną sekundę** pokonuje $5\text{ m}$. Cały tor to na razie właśnie ten jeden odcinek.'
    focus: odcinek
    state: { skala: 0 }
  - title: W 1 minutę 300 metrów
    text: 'Minuta to $60$ takich sekund. Sekundowy odcinek staje się jedną z $60$ kratek: $60 \cdot 5 = 300\text{ m}$.'
    focus: os-drogi
    state: { skala: 1 }
  - title: W 1 godzinę 18 000 metrów
    text: 'Godzina to $60$ minut. Cała minuta kurczy się do jednej z $60$ kratek: $60 \cdot 300 = 18\,000\text{ m}$.'
    focus: lancuch
    state: { skala: 2 }
  - title: Metry na kilometry
    text: '$18\,000\text{ m} = 18\text{ km}$, bo $1\text{ km} = 1000\text{ m}$. Zatem $5\text{ m/s} = 18\text{ km/h}$.'
    focus: wynik
    state: { skala: 3 }
parts:
  - id: os-czasu
    name: Oś czasu
    text: 'Ile czasu minęło: $1$ sekunda, $1$ minuta albo $1$ godzina.'
  - id: os-drogi
    name: Oś drogi
    text: 'Ile metrów biegacz pokonał w tym czasie.'
  - id: odcinek
    name: Pierwszy odcinek
    text: 'Droga z pierwszej sekundy (albo pierwszej minuty). Przy każdym rozciągnięciu osi kurczy się do jednej z $60$ kratek.'
  - id: pojazd
    name: Biegacz
    text: 'Biegnie cały czas tak samo szybko – w każdą sekundę dokłada $5\text{ m}$.'
  - id: lancuch
    name: Łańcuch rachunków
    text: 'Każdy krok to mnożenie przez $60$: sekundy → minuty → godziny.'
  - id: wynik
    name: Wynik
    text: 'Ta sama prędkość zapisana w dwóch jednostkach: $5\text{ m/s} = 18\text{ km/h}$.'
```

```derivation
title: 'Zamiana 5 m/s na km/h krok po kroku'
intro: 'Prędkość $5\text{ m/s}$ oznacza, że w każdą $1$ sekundę Igor przebiega $5\text{ m}$. Sprawdźmy, ile przebiegnie w całą godzinę.'
steps:
  - label: 'Krok 1 – Droga w 1 sekundę'
    eq: 's_{1\text{ s}} = 5\text{ m}'
    op: 'Mnożymy przez $60$, aby policzyć drogę w $1$ minutę'
    why: 'Jedna minuta to $60$ sekund, więc przez minutę Igor pokona $60$ razy większy odcinek.'
  - label: 'Krok 2 – Droga w 1 minutę (60 sekund)'
    eq: '5\text{ m} \cdot 60 = 300\text{ m}'
    op: 'Mnożymy przez $60$, aby policzyć drogę w $1$ godzinę'
    why: 'Jedna godzina ma $60$ minut (czyli $3600$ sekund), więc drogę z jednej minuty bierzemy $60$ razy.'
  - label: 'Krok 3 – Droga w 1 godzinę (60 minut)'
    eq: '300\text{ m} \cdot 60 = 18\,000\text{ m}'
    op: 'Zamieniamy metry na kilometry (dzielimy przez $1000$)'
    why: 'Ponieważ $1\text{ km} = 1000\text{ m}$, dzielenie przez $1000$ daje drogę w kilometrach.'
  - label: 'Krok 4 – Prędkość w km/h'
    eq: '18\,000\text{ m} : 1000 = 18\text{ km}'
result: 'W jedną godzinę Igor przebiegłby $18\text{ km}$, czyli **$5\text{ m/s} = 18\text{ km/h}$**. Igor i Pola poruszają się dokładnie z tą samą prędkością!'
```

```callout
kind: ciekawostka
title: Skąd się bierze słynny przelicznik 3,6?
text: |-
  Wiesz już, że godzina ma $3600$ sekund, a kilometr ma $1000$ metrów. Jeśli poruszasz się z prędkością **$1\text{ m/s}$**, to w godzinę pokonasz $3600\text{ m} = 3{,}6\text{ km}$.

  Dlatego zawsze:
  - **$1\text{ m/s} = 3{,}6\text{ km/h}$** (np. $10\text{ m/s} = 36\text{ km/h}$, $20\text{ m/s} = 72\text{ km/h}$, $30\text{ m/s} = 108\text{ km/h}$).
```

```scene
model: matematyka/tor-predkosci
title: Wyścig – m/s kontra km/h
caption: Ustaw prędkości i włącz start. Kreski na torze dzielą drogę na odcinki z kolejnych sekund – im dłuższy odcinek, tym większa prędkość.
height: 440
params: { tryb: porownaj, czas: 10 }
controls:
  - { id: v1, label: Prędkość 1, type: slider, min: 1, max: 30, step: 0.5, value: 5, unit: m/s }
  - { id: v2, label: Prędkość 2, type: slider, min: 5, max: 120, step: 1, value: 18, unit: km/h }
  - { id: jedz, label: Start wyścigu, type: toggle, value: true }
steps:
  - title: Igor i Pola
    text: 'Igor biegnie $5\text{ m/s}$, Pola jedzie $18\text{ km/h}$. Po $10$ sekundach oboje mają za sobą po $50\text{ m}$ – idą łeb w łeb.'
    focus: werdykt
    state: { v1: 5, v2: 18, jedz: true, nazwa1: Igor, ikona1: "🏃", nazwa2: Pola, ikona2: "🚲" }
  - title: Droga z jednej sekundy
    text: 'Każdy odcinek na torze to droga z **jednej** sekundy. U obojga ma tę samą długość: $5\text{ m}$.'
    focus: sekunda
    state: { v1: 5, v2: 18, jedz: true, nazwa1: Igor, ikona1: "🏃", nazwa2: Pola, ikona2: "🚲" }
  - title: Gepard i pociąg
    text: 'Gepard biegnie $30\text{ m/s} = 108\text{ km/h}$, pociąg jedzie $120\text{ km/h}$. Odcinki pociągu są dłuższe – pociąg jest szybszy o $12\text{ km/h}$.'
    focus: pas-2
    state: { v1: 30, v2: 120, jedz: true, nazwa1: Gepard, ikona1: "🐆", nazwa2: Pociąg, ikona2: "🚆" }
  - title: Twoja kolej
    text: 'Igor przyspieszył do $10\text{ m/s}$. Przesuń suwak prędkości Poli tak, żeby jechała dokładnie tak samo szybko. Ile to $\text{km/h}$?'
    state: { v1: 10, v2: 30, jedz: true, nazwa1: Igor, ikona1: "🏃", nazwa2: Pola, ikona2: "🚲" }
parts:
  - id: pas-1
    name: Pierwszy tor (m/s)
    text: 'Prędkość podana w metrach na sekundę – tyle metrów w każdą sekundę.'
  - id: pas-2
    name: Drugi tor (km/h)
    text: 'Prędkość podana w kilometrach na godzinę. Żeby porównać, scena przelicza ją na metry na sekundę: dzielimy przez $3{,}6$.'
  - id: sekunda
    name: Odcinek jednej sekundy
    text: 'Droga pokonana w pierwszej sekundzie. Prędkość to właśnie droga w jednej jednostce czasu.'
  - id: werdykt
    name: Kto szybszy?
    text: 'Porównujemy prędkości w tej samej jednostce: $1\text{ m/s} = 3{,}6\text{ km/h}$.'
```

## Poćwicz w praktyce

```match
title: Połącz sytuację podróżną z poprawnym wynikiem
pairs:
  - { left: 'Droga przy $60\text{ km/h}$ przez $2{,}5\text{ h}$', right: '$150\text{ km}$' }
  - { left: 'Prędkość: $100\text{ m}$ w $20\text{ s}$', right: '$5\text{ m/s}$' }
  - { left: 'Czas na $210\text{ km}$ z prędkością $70\text{ km/h}$', right: '$3\text{ h}$' }
  - { left: 'Droga przy $16\text{ km/h}$ przez $15\text{ min}$', right: '$4\text{ km}$' }
  - { left: 'Prędkość $10\text{ m/s}$ wyrażona w $\text{km/h}$', right: '$36\text{ km/h}$' }
  - { left: 'Czas na $45\text{ km}$ z prędkością $90\text{ km/h}$', right: '$30\text{ min}$ ($0{,}5\text{ h}$)' }
```

```reveal
title: Zadanie 1 – podróż pociągiem
prompt: 'Pociąg pokonał trasę o długości 270 km w czasie 3 godzin ze stałą prędkością. a) Z jaką prędkością (w km/h) jechał ten pociąg? b) Ile kilometrów przejedzie z tą samą prędkością w ciągu 45 minut?'
hint: 'W punkcie a) podziel drogę przez czas. W punkcie b) zamień 45 minut na $\frac{3}{4}$ godziny.'
steps:
  - label: 'Podpunkt a) – Prędkość pociągu'
    eq: 'v = s : t'
    op: 'Podstawiamy drogę $270\text{ km}$ i czas $3\text{ h}$'
    why: 'Jednostki pasują do $\text{km/h}$, więc możemy od razu podzielić drogę przez czas.'
  - eq: 'v = 270 : 3'
    op: 'Wykonujemy dzielenie'
    why: 'Sprawdzamy, ile kilometrów pociąg pokonuje w każdą jedną godzinę.'
  - eq: 'v = 90\text{ km/h}'
  - label: 'Podpunkt b) – Zamiana 45 minut na godziny'
    eq: 't = 45\text{ min}'
    op: 'Zapisujemy minuty jako ułamek godziny i skracamy przez $15$'
    why: 'Godzina ma $60$ minut, a $45$ minut to dokładnie trzy kwadranse ($\frac{45}{60} = \frac{3}{4}$).'
  - eq: 't = \frac{3}{4}\text{ h}'
    op: 'Obliczamy najpierw drogę w jeden kwadrans ($\frac{1}{4}\text{ h}$)'
    why: 'Dzielenie $90\text{ km}$ przez $4$ pozwala łatwo policzyć drogę w kwadrans, a potem pomnożyć ją przez $3$.'
  - label: 'Podpunkt b) – Obliczenie drogi w 45 minut'
    eq: '90\text{ km} : 4 = 22{,}5\text{ km}'
    op: 'Mnożymy wynik przez $3$, bo mamy trzy kwadranse'
    why: 'Skoro w ćwierć godziny pociąg przejeżdża $22{,}5\text{ km}$, to w trzy kwadranse przejedzie $3$ razy dalej.'
  - eq: 's = 3 \cdot 22{,}5\text{ km} = 67{,}5\text{ km}'
    note: 'Można też policzyć od razu z ułamkiem dziesiętnym: $90 \cdot 0{,}75 = 67{,}5\text{ km}$.'
result: '**Odpowiedź:** a) Prędkość pociągu wynosi **$90\text{ km/h}$**. b) W ciągu $45$ minut pociąg przejedzie **$67{,}5\text{ km}$**.'
```

```reveal
title: 'Zadanie 2 – kto szybciej: biegacz czy hulajnoga?'
prompt: 'Podczas testu na boisku Bartek przebiegł 100 m w 20 sekund. Obok po ścieżce jechała hulajnoga elektryczna z prędkością 20 km/h. Kto poruszał się szybciej – Bartek czy hulajnoga?'
hint: 'Oblicz prędkość Bartka w m/s, a potem przelicz ją na km/h (pamiętając, ile metrów pokonałby w 3600 sekund!).'
steps:
  - label: 'Krok 1 – Prędkość Bartka w m/s'
    eq: 'v = 100\text{ m} : 20\text{ s}'
    op: 'Dzielimy drogę przez czas'
    why: 'Obliczamy, ile metrów Bartek przebiega w jedną sekundę.'
  - eq: 'v = 5\text{ m/s}'
    op: 'Mnożymy przez $60$, żeby wyznaczyć drogę w $1$ minutę'
    why: 'Przeliczamy prędkość Bartka na $\text{km/h}$, aby móc ją uczciwie porównać z hulajnogą ($20\text{ km/h}$).'
  - label: 'Krok 2 – Zamiana prędkości Bartka na km/h'
    eq: '5\text{ m} \cdot 60 = 300\text{ m}'
    note: 'Tyle metrów Bartek pokonałby w $1$ minutę.'
    op: 'Mnożymy przez $60$, żeby wyznaczyć drogę w $1$ godzinę'
    why: 'Godzina składa się z $60$ minut.'
  - eq: '300\text{ m} \cdot 60 = 18\,000\text{ m}'
    op: 'Zamieniamy metry na kilometry (dzielimy przez $1000$)'
    why: 'Skoro $1\text{ km} = 1000\text{ m}$, dzielenie przez $1000$ daje wynik w kilometrach na godzinę.'
  - eq: 'v = 18\text{ km/h}'
    op: 'Porównujemy prędkość hulajnogi i Bartka'
    why: 'Obie prędkości mamy już w tej samej jednostce ($\text{km/h}$): $20\text{ km/h}$ i $18\text{ km/h}$.'
  - label: 'Krok 3 – Porównanie'
    eq: '20\text{ km/h} - 18\text{ km/h} = 2\text{ km/h}'
result: '**Odpowiedź:** Hulajnoga poruszała się szybciej – o **$2\text{ km/h}$**.'
```

```reveal
title: Zadanie 3 – planowanie wycieczki rowerowej Poli
prompt: 'Pola wyrusza na 45-kilometrową wycieczkę rowerową dokładnie o godzinie 9:15. Jedzie stałą prędkością 15 km/h, a po drodze robi jedną 30-minutową przerwę na lody i odpoczynek. O której godzinie dotrze do celu?'
hint: 'Najpierw policz czas samej jazdy ($t = s : v$), dodaj 30 minut przerwy, a potem dodaj łączny czas do godziny 9:15.'
steps:
  - label: 'Krok 1 – Czas samej jazdy'
    eq: 't = s : v'
    op: 'Podstawiamy długość trasy $45\text{ km}$ i prędkość $15\text{ km/h}$'
    why: 'Jednostki się zgadzają, więc dzielenie drogi przez prędkość od razu da czas w godzinach.'
  - eq: 't = 45 : 15'
    op: 'Wykonujemy dzielenie'
    why: 'Sprawdzamy, ile odcinków po $15\text{ km}$ mieści się w trasie $45\text{ km}$.'
  - eq: 't = 3\text{ h}'
    op: 'Dodajemy $30$ minut przerwy na odpoczynek'
    why: 'Przerwa wydłuża czas całej wyprawy, choć rower wtedy stoi w miejscu.'
  - label: 'Krok 2 – Łączny czas wyprawy'
    eq: '3\text{ h} + 30\text{ min} = 3\text{ h } 30\text{ min}'
    op: 'Dodajemy łączny czas do godziny startu ($9{:}15$)'
    why: 'Najpierw przesuwamy godzinę o $3\text{ h}$ (z $9{:}15$ na $12{:}15$), a potem dokładamy jeszcze $30\text{ min}$.'
  - label: 'Krok 3 – Godzina przyjazdu'
    eq: '9{:}15 + 3\text{ h } 30\text{ min} = 12{:}45'
result: '**Odpowiedź:** Pola dotrze do celu o godzinie **12:45**.'
```

## Sprawdź się

```quiz
title: Prędkość, droga i czas
questions:
  - question: 'Autobus jedzie ze stałą prędkością $80\text{ km/h}$ przez $1\text{ h } 30\text{ min}$. Jaką drogę pokona?'
    options:
      - text: '$120\text{ km}$'
        correct: true
      - text: '$104\text{ km}$'
        feedback: 'Uważaj! $1\text{ h } 30\text{ min}$ to $1{,}5\text{ h}$, a nie $1{,}3\text{ h}$! Policz $80 \cdot 1{,}5$.'
      - text: '$80\text{ km}$'
      - text: '$160\text{ km}$'
    explanation: |
      W pierwszą godzinę autobus pokona $80\text{ km}$, a w kolejne pół godziny połowę z tego:

      $$
      80 : 2 = 40\text{ km}
      $$

      Dodajemy oba odcinki:

      $$
      80\text{ km} + 40\text{ km} = 120\text{ km}
      $$
  - question: 'Rowerzysta pokonał trasę $36\text{ km}$ w czasie $2\text{ godzin}$. Jaka była jego prędkość?'
    options:
      - text: '$18\text{ km/h}$'
        correct: true
      - text: '$72\text{ km/h}$'
        feedback: 'Prędkość obliczamy przez dzielenie drogi przez czas ($36 : 2$), nie mnożenie!'
      - text: '$34\text{ km/h}$'
      - text: '$12\text{ km/h}$'
    explanation: |
      Prędkość obliczamy, dzieląc drogę przez czas:

      $$
      v = s : t
      $$

      $$
      v = 36 : 2 = 18\text{ km/h}
      $$
  - question: 'Dźwięk w powietrzu biegnie z prędkością około $340\text{ m/s}$. Jak daleko dotrze grzmot burzy w ciągu $5\text{ sekund}$?'
    options:
      - text: '$1700\text{ m}$ ($1{,}7\text{ km}$)'
        correct: true
      - text: '$68\text{ m}$'
        feedback: 'Skoro w jedną sekundę dźwięk pokonuje $340\text{ m}$, to w $5$ sekund pokona pięć razy większą drogę!'
      - text: '$345\text{ m}$'
      - text: '$1500\text{ m}$'
    explanation: |
      Jednostki się zgadzają ($\text{m/s}$ i $\text{s}$), więc mnożymy prędkość przez czas:

      $$
      s = 340 \cdot 5 = 1700\text{ m}
      $$

      Po zamianie na kilometry ($1\text{ km} = 1000\text{ m}$):

      $$
      1700\text{ m} = 1{,}7\text{ km}
      $$
  - question: 'Samochód jedzie z prędkością $60\text{ km/h}$. Ile minut zajmie mu przejechanie $20\text{ km}$?'
    options:
      - text: '$20\text{ minut}$'
        correct: true
      - text: '$3\text{ minuty}$'
        feedback: 'Czas to $20 : 60 = \frac{1}{3}$ godziny, a jedna trzecia z $60$ minut to $20$ minut!'
      - text: '$30\text{ minut}$'
      - text: '$15\text{ minut}$'
    explanation: |
      Przy prędkości $60\text{ km/h}$ samochód pokonuje $1\text{ km}$ w każdą minutę! Można też policzyć ze wzoru:

      $$
      t = \frac{20}{60}\text{ h} = \frac{1}{3}\text{ h}
      $$

      Jedna trzecia z $60$ minut to:

      $$
      60 : 3 = 20\text{ minut}
      $$
  - question: 'Wiatr podczas wichury wieje z prędkością $20\text{ m/s}$. Ile to kilometrów na godzinę?'
    options:
      - text: '$72\text{ km/h}$'
        correct: true
      - text: '$20\text{ km/h}$'
        feedback: 'Metry na sekundę i kilometry na godzinę to różne jednostki – w godzinie jest aż $3600$ sekund!'
      - text: '$36\text{ km/h}$'
        feedback: '$36\text{ km/h}$ odpowiada prędkości $10\text{ m/s}$, a tutaj mamy dwa razy szybciej.'
      - text: '$120\text{ km/h}$'
    explanation: |
      Korzystamy z przelicznika $1\text{ m/s} = 3{,}6\text{ km/h}$:

      $$
      20 \cdot 3{,}6 = 72\text{ km/h}
      $$

      Można też policzyć krok po kroku w godzinie ($3600\text{ s}$):

      $$
      20\text{ m} \cdot 3600 = 72\,000\text{ m}
      $$

      $$
      72\,000\text{ m} : 1000 = 72\text{ km}
      $$
```

## Podsumowanie

- **Prędkość** informuje, jaką drogę pokonujesz w jednej jednostce czasu: `km/h` to kilometry w 1 godzinę, a `m/s` to metry w 1 sekundę.
- Trzy powiązane wzory ruchu ze stałą prędkością: **$s = v \cdot t$** (droga), **$v = s : t$** (prędkość) oraz **$t = s : v$** (czas).
- Zawsze dbaj o **zgodność jednostek**: dla `km/h` zamieniaj minuty na ułamki godziny ($15\text{ min} = \frac{1}{4}\text{ h}$, $30\text{ min} = 0{,}5\text{ h}$, $45\text{ min} = 0{,}75\text{ h}$).
- Przeliczanie między `m/s` a `km/h` wynika z $1\text{ h} = 3600\text{ s}$ i $1\text{ km} = 1000\text{ m}$, skąd **$1\text{ m/s} = 3{,}6\text{ km/h}$** (np. $5\text{ m/s} = 18\text{ km/h}$, $10\text{ m/s} = 36\text{ km/h}$).
