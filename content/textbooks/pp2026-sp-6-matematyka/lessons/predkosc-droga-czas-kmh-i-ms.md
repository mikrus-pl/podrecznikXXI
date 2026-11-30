---
title: "Prędkość, droga, czas oraz zamiana km/h na m/s"
requirements: ["kl4-6.2.12", "kl4-6.2.2", "kl4-6.2.9"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz intuicyjnie, co oznacza prędkość (jaką drogę ciało pokonuje w każdej jednej jednostce czasu),'
  - 'obliczysz drogę, prędkość i czas bez ślepego uczenia się wzorów na pamięć,'
  - 'wyprowadzisz krok po kroku przelicznik 1 m/s = 3,6 km/h i przeliczysz prędkości w obie strony,'
  - 'zadbasz o zgodność jednostek drogi, czasu i prędkości przed każdym obliczeniem.'
keywords: [prędkość, droga, czas, km/h, m/s, 'przelicznik 3,6', ruch jednostajny]
---

## Co jest szybsze: samochód jadący 108 km/h czy wiatr wiejący 30 m/s?

Jedziesz z rodzicami drogą ekspresową – prędkościomierz pokazuje **$108\ \text{km/h}$**. W radiu prezenter pogody ostrzega, że nad morzem wieje huraganowy wiatr o prędkości **$30\ \text{m/s}$**. Co porusza się szybciej: samochód czy podmuch wiatru?

Na pierwszy rzut oka liczba $108$ wydaje się dużo większa niż $30$. Ale jedna wartość jest w kilometrach na godzinę, a druga w metrach na sekundę! Za chwilę przekonasz się z zaskoczeniem, że **$30\ \text{m/s}$ i $108\ \text{km/h}$ to dokładnie ta sama prędkość**!

## Co naprawdę znaczy prędkość? Bez ślepego trójkącika!

Zamiast wkuwać na pamięć tajemnicze „trójkąciki ze wzorami” i potem zastanawiać się, co było na górze, a co na dole, zrozum jedno proste zdanie:

```callout
kind: definicja
title: Intuicja prędkości
text: |-
  **Prędkość ($v$)** mówi po prostu, **jaką drogę ($s$) pokonuje obiekt w każdej JEDNEJ jednostce czasu ($t$)**.

  - Rowerzysta jadący **$18\ \text{km/h}$** przejeżdża **$18\ \text{km}$ w każdą $1$ godzinę**.
  - Sprinter biegnący **$9\ \text{m/s}$** przebiega **$9\ \text{m}$ w każdą $1$ sekundę**.
```

Gdy widzisz prędkość właśnie w ten sposób, wszystkie trzy obliczenia stają się oczywiste:

```scene
model: matematyka/tor-predkosci
title: Droga z odcinków „1 h”
caption: Tor to droga pocięta na odcinki – po jednym na każdą godzinę jazdy. Wybierz szukaną wielkość (albo kliknij literę w trójkącie), a pozostałe dwie ustaw suwakami.
height: 460
params: { tryb: trojkat, ikona: "🚲" }
controls:
  - id: szukane
    label: Szukam
    type: choice
    value: s
    options:
      - { value: s, label: drogi s }
      - { value: v, label: prędkości v }
      - { value: t, label: czasu t }
  - { id: v, label: Prędkość v, type: slider, min: 0, max: 120, step: 1, value: 18, unit: km/h }
  - { id: t, label: Czas t, type: slider, min: 0, max: 5, step: 0.25, value: 1, unit: h }
  - { id: s, label: Droga s, type: slider, min: 0, max: 360, step: 1, value: 18, unit: km }
steps:
  - title: 18 km w każdą godzinę
    text: 'Rowerzysta jedzie $18\text{ km/h}$: w każdą godzinę przybywa jeden odcinek długości $18\text{ km}$.'
    focus: odcinek
    state: { szukane: s, v: 18, t: 1, ikona: "🚲" }
  - title: Droga – mnożysz
    text: 'Przez $2{,}5\text{ h}$ to dwa całe odcinki i połowa trzeciego: $s = 18 \cdot 2{,}5 = 45\text{ km}$.'
    focus: wzor
    state: { szukane: s, v: 18, t: 2.5, ikona: "🚲" }
  - title: Prędkość – dzielisz drogę przez czas
    text: 'Pociąg: $240\text{ km}$ w $3\text{ h}$. Tniemy tor na $3$ równe odcinki – każdy ma $240 : 3 = 80\text{ km}$, więc $v = 80\text{ km/h}$.'
    focus: odcinek
    state: { szukane: v, s: 240, t: 3, ikona: "🚆" }
  - title: Czas – ile odcinków się zmieści?
    text: '$27\text{ km}$ rowerem z prędkością $18\text{ km/h}$: mieści się jeden odcinek $18\text{ km}$ i pół drugiego, więc $t = 27 : 18 = 1{,}5\text{ h} = 1\text{ h }30\text{ min}$.'
    focus: trojkat
    state: { szukane: t, s: 27, v: 18, ikona: "🚲" }
  - title: Twoja kolej
    text: 'Ustaw prędkość $60\text{ km/h}$ i czas $1{,}75\text{ h}$. Zanim spojrzysz na wynik, powiedz, ile odcinków pojawi się na torze i jaka wyjdzie droga.'
    state: { szukane: s, v: 0, t: 1.75, ikona: "🚗" }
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
    text: 'Zakryj szukaną literę: $s$ nad kreską to $v \cdot t$, $v$ obok $t$ pod kreską to $s : t$, a $t$ to $s : v$.'
  - id: wzor
    name: Wzór i wynik
    text: 'Najpierw wzór, potem liczby, na końcu wynik z jednostką.'
```

```derivation
title: 'Przykład 1 – Szukasz drogi (s)'
intro: 'Znasz prędkość $v$ i czas $t$. Rowerzysta jedzie $18\ \text{km/h}$ przez $2{,}5\ \text{h}$. Skoro w każdą godzinę robi $18\ \text{km}$, po prostu mnożymy prędkość przez czas:'
steps:
  - label: 'Krok 1 – Zapisanie zależności'
    eq: 's = v \cdot t'
    op: 'Podstawiamy prędkość $v = 18\ \text{km/h}$ i czas $t = 2{,}5\ \text{h}$'
    why: 'Jednostki do siebie pasują ($\text{km/h}$ oraz $\text{h}$), więc możemy od razu wstawić liczby do wzoru.'
  - label: 'Krok 2 – Podstawienie danych'
    eq: 's = 18 \cdot 2{,}5'
    op: 'Rozbijamy $2{,}5\ \text{h}$ na $2\ \text{h}$ i pół godziny ($0{,}5\ \text{h}$)'
    why: 'W $2$ godziny rowerzysta przejeżdża $36\ \text{km}$, a w dodatkowe pół godziny jeszcze $9\ \text{km}$ – tak najłatwiej policzyć w pamięci.'
  - label: 'Krok 3 – Obliczenie wyniku'
    eq: 's = 36 + 9 = 45\ \text{km}'
result: 'Rowerzysta pokona drogę **$45\ \text{km}$**.'
```

```derivation
title: 'Przykład 2 – Szukasz prędkości (v)'
intro: 'Znasz drogę $s$ i czas $t$. Pociąg przejechał $240\ \text{km}$ w czasie $3\ \text{h}$. Aby sprawdzić, ile kilometrów przypadało na każdą jedną godzinę, dzielimy drogę przez czas:'
steps:
  - label: 'Krok 1 – Zapisanie zależności'
    eq: 'v = \frac{s}{t}'
    op: 'Podstawiamy drogę $s = 240\ \text{km}$ i czas $t = 3\ \text{h}$'
    why: 'Droga jest w kilometrach, a czas w godzinach, więc wynik od razu wyjdzie w $\text{km/h}$.'
  - label: 'Krok 2 – Podstawienie danych'
    eq: 'v = \frac{240\ \text{km}}{3\ \text{h}}'
    op: 'Dzielimy $240$ przez $3$'
    why: 'Rozdzielamy całą trasę po równo na $3$ jednakowe godziny jazdy.'
  - label: 'Krok 3 – Obliczenie wyniku'
    eq: 'v = 80\ \text{km/h}'
result: 'Pociąg jechał ze średnią prędkością **$80\ \text{km/h}$**.'
```

```derivation
title: 'Przykład 3 – Szukasz czasu (t)'
intro: 'Znasz drogę $s$ i prędkość $v$. Masz do przejechania $27\ \text{km}$ rowerem z prędkością $18\ \text{km/h}$. Sprawdzamy, ile godzinnych „porcji” po $18\ \text{km}$ zmieści się w $27\ \text{km}$:'
steps:
  - label: 'Krok 1 – Zapisanie zależności'
    eq: 't = \frac{s}{v}'
    op: 'Podstawiamy drogę $s = 27\ \text{km}$ i prędkość $v = 18\ \text{km/h}$'
    why: 'Dzielenie drogi przez prędkość mówi, ile pełnych godzin i ułamków godziny potrwa przejazd.'
  - label: 'Krok 2 – Podstawienie danych'
    eq: 't = \frac{27\ \text{km}}{18\ \text{km/h}}'
    op: 'Skracamy ułamek $\frac{27}{18}$ przez $9$'
    why: 'Obie liczby dzielą się przez $9$, więc szybko dostaniemy prosty ułamek.'
  - label: 'Krok 3 – Wynik w godzinach'
    eq: 't = \frac{3}{2}\ \text{h} = 1{,}5\ \text{h}'
    op: 'Zamieniamy pół godziny ($0{,}5\ \text{h}$) na minuty'
    why: 'Godzina ma $60$ minut, więc połowa godziny to dokładnie $30$ minut.'
  - label: 'Krok 4 – Zapis w godzinach i minutach'
    eq: 't = 1\ \text{h}\ 30\ \text{min}'
result: 'Przejazd zajmie **$1\ \text{h}\ 30\ \text{min}$**.'
```

```callout
kind: uwaga
title: Najpierw ZAWSZE sprawdź zgodność jednostek!
text: |-
  Nigdy nie mnożysz kilometrów na godzinę przez minuty ani metrów na sekundę przez kilometry!
  - Gdy prędkość jest w **$\text{km/h}$**, droga musi być w **$\text{km}$**, a czas w **$\text{h}$** (np. $30\ \text{min} = 0{,}5\ \text{h}$, $15\ \text{min} = 0{,}25\ \text{h}$, $45\ \text{min} = 0{,}75\ \text{h}$, $20\ \text{min} = \frac{1}{3}\ \text{h}$).
  - Gdy prędkość jest w **$\text{m/s}$**, droga musi być w **$\text{m}$**, a czas w **$\text{s}$** (np. $2\ \text{min} = 120\ \text{s}$).
```

## Skąd się bierze przelicznik 1 m/s = 3,6 km/h?

Liczba **$3{,}6$** nie spadła z nieba! Wyprowadzisz ją w czterech oczywistych krokach i od dziś już nigdy nie pomylisz, czy trzeba mnożyć, czy dzielić.

```scene
model: matematyka/tor-predkosci
title: Skąd 3,6? Piechur idzie 1 m/s
caption: Wybieraj kolejne okresy czasu. Oś czasu i oś drogi rozciągają się razem, a poprzedni odcinek kurczy się do jednej z 60 kratek.
height: 440
params: { tryb: jednostki, v: 1 }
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
  - title: 1 metr w 1 sekundę
    text: 'Piechur idzie $1\text{ m/s}$: w każdą sekundę pokonuje $1\text{ m}$. Na torze jest na razie jeden taki odcinek.'
    focus: odcinek
    state: { skala: 0, v: 1 }
  - title: 60 metrów w minutę
    text: 'Minuta to $60$ sekund. Odcinek sekundy staje się jedną z $60$ kratek: $60 \cdot 1\text{ m} = 60\text{ m}$.'
    focus: os-drogi
    state: { skala: 1, v: 1 }
  - title: 3600 metrów w godzinę
    text: 'Godzina to $60$ minut, czyli $3600$ sekund: $60 \cdot 60\text{ m} = 3600\text{ m}$.'
    focus: lancuch
    state: { skala: 2, v: 1 }
  - title: '1 m/s = 3,6 km/h'
    text: '$3600\text{ m} = 3{,}6\text{ km}$, bo $1\text{ km} = 1000\text{ m}$. Zatem $1\text{ m/s} = 3{,}6\text{ km/h}$.'
    focus: wynik
    state: { skala: 3, v: 1 }
  - title: 30 m/s – wiatr z prognozy
    text: 'Każdy metr na sekundę to $3{,}6\text{ km/h}$, więc $30\text{ m/s} = 30 \cdot 3{,}6 = 108\text{ km/h}$ – tyle samo co samochód z początku lekcji.'
    focus: wynik
    state: { skala: 3, v: 30 }
parts:
  - id: os-czasu
    name: Oś czasu
    text: 'Ile czasu minęło: $1$ sekunda, $1$ minuta albo $1$ godzina.'
  - id: os-drogi
    name: Oś drogi
    text: 'Ile metrów piechur pokonał w tym czasie.'
  - id: odcinek
    name: Pierwszy odcinek
    text: 'Droga z pierwszej sekundy (albo pierwszej minuty). Przy każdym rozciągnięciu osi kurczy się do jednej z $60$ kratek.'
  - id: pojazd
    name: Piechur
    text: 'Idzie cały czas tak samo szybko – w każdą sekundę dokłada tyle samo metrów.'
  - id: lancuch
    name: Łańcuch rachunków
    text: 'Każdy krok to mnożenie przez $60$: sekundy → minuty → godziny.'
  - id: wynik
    name: Wynik
    text: 'Ta sama prędkość zapisana w dwóch jednostkach.'
```

```steps
title: Wyprowadzenie przelicznika 1 m/s = 3,6 km/h
steps:
  - icon: '🚶'
    title: 'Krok 1: Startujemy od 1 m/s'
    text: 'Wyobraź sobie spokojnego piechura, który pokonuje dokładnie **$1\ \text{m}$ w każdą $1\ \text{sekundę}$**.'
  - icon: '⏱️'
    title: 'Krok 2: Ile przejdzie w 1 minutę?'
    text: 'Minuta ma $60\ \text{sekund}$, więc w ciągu minuty piechur przejdzie $60 \cdot 1\ \text{m} = \mathbf{60\ \text{m}}$.'
  - icon: '🕐'
    title: 'Krok 3: Ile przejdzie w 1 godzinę?'
    text: 'Godzina ma $60\ \text{minut}$, czyli $60 \cdot 60 = 3600\ \text{sekund}$. W godzinę piechur przejdzie $3600 \cdot 1\ \text{m} = \mathbf{3600\ \text{m}}$.'
  - icon: '🗺️'
    title: 'Krok 4: Zamiana metrów na kilometry'
    text: 'Ponieważ $1\ \text{km} = 1000\ \text{m}$, dzielimy $3600\ \text{m}$ przez $1000$: $3600\ \text{m} = \mathbf{3{,}6\ \text{km}}$. A więc **$1\ \text{m/s} = 3{,}6\ \text{km/h}$**!'
done: Przelicznik 3,6 nie ma już żadnych tajemnic!
```

```callout
kind: zapamietaj
title: Jak nigdy nie pomylić kierunku zamiany?
text: |-
  Pomyśl zdroworozsądkowo: w zapisie $\text{km/h}$ liczba jest zawsze **$3{,}6$ razy WIĘKSZA** niż w $\text{m/s}$!
  - **$\text{m/s} \to \text{km/h}$**: **MNOŻYSZ przez $3{,}6$** (liczba rośnie!), np. dla $30\ \text{m/s}$ liczymy $30 \cdot 3{,}6 = \mathbf{108\ \text{km/h}}$.
  - **$\text{km/h} \to \text{m/s}$**: **DZIELISZ przez $3{,}6$** (liczba maleje!), np. dla $72\ \text{km/h}$ liczymy $72 : 3{,}6$, czyli $720 : 36 = \mathbf{20\ \text{m/s}}$.
```

### Złote pary prędkości ze świata wokół nas

Warto kojarzyć sześć „okrągłych” par – pojawiają się niemal w każdym zadaniu i pozwalają błyskawicznie szacować inne prędkości:

```scene
model: matematyka/tor-predkosci
title: Wyścig – m/s kontra km/h
caption: Ustaw prędkości i włącz start. Kreski na torze dzielą drogę na odcinki z kolejnych sekund – im dłuższy odcinek, tym większa prędkość.
height: 440
params: { tryb: porownaj, czas: 10 }
controls:
  - { id: v1, label: Prędkość 1, type: slider, min: 1, max: 40, step: 0.5, value: 30, unit: m/s }
  - { id: v2, label: Prędkość 2, type: slider, min: 5, max: 150, step: 1, value: 108, unit: km/h }
  - { id: jedz, label: Start wyścigu, type: toggle, value: true }
steps:
  - title: Wiatr i samochód
    text: 'Wiatr wieje $30\text{ m/s}$, samochód jedzie $108\text{ km/h}$. Po $10$ sekundach oba mają za sobą po $300\text{ m}$ – to ta sama prędkość.'
    focus: werdykt
    state: { v1: 30, v2: 108, jedz: true, nazwa1: Wiatr, ikona1: "💨", nazwa2: Samochód, ikona2: "🚗" }
  - title: Droga z jednej sekundy
    text: 'Każdy odcinek toru to droga z **jednej** sekundy. Samochód w sekundę przejeżdża $108 : 3{,}6 = 30\text{ m}$ – tyle, ile wiatr.'
    focus: sekunda
    state: { v1: 30, v2: 108, jedz: true, nazwa1: Wiatr, ikona1: "💨", nazwa2: Samochód, ikona2: "🚗" }
  - title: Rowerzysta 5 m/s
    text: 'Pierwsza złota para: $5\text{ m/s} = 18\text{ km/h}$. Rowerzysta i hulajnoga jadąca $18\text{ km/h}$ idą łeb w łeb.'
    focus: werdykt
    state: { v1: 5, v2: 18, jedz: true, nazwa1: Rowerzysta, ikona1: "🚲", nazwa2: Hulajnoga, ikona2: "🛴" }
  - title: Twoja kolej
    text: 'Sprinter biegnie $10\text{ m/s}$. Przesuń drugi suwak tak, żeby samochód jechał dokładnie tak samo szybko. Ile to $\text{km/h}$?'
    state: { v1: 10, v2: 30, jedz: true, nazwa1: Sprinter, ikona1: "🏃", nazwa2: Samochód, ikona2: "🚗" }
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
    text: 'Porównujemy po zamianie na tę samą jednostkę: $1\text{ m/s} = 3{,}6\text{ km/h}$.'
```

| Obiekt | Prędkość w $\text{m/s}$ | Prędkość w $\text{km/h}$ |
|---|---:|---:|
| Szybki marsz / spokojny rowerzysta | $5\ \text{m/s}$ | $18\ \text{km/h}$ |
| Sprinter na $100\ \text{m}$ (rekord świata to ponad $10\ \text{m/s}$) | $10\ \text{m/s}$ | $36\ \text{km/h}$ |
| Samochód w mieście | $15\ \text{m/s}$ | $54\ \text{km/h}$ |
| Samochód poza miastem | $20\ \text{m/s}$ | $72\ \text{km/h}$ |
| Pociąg regionalny / sokół w locie poziomym | $25\ \text{m/s}$ | $90\ \text{km/h}$ |
| Gepard w sprincie / wiatr huraganowy / auto na ekspresówce | $30\ \text{m/s}$ | $108\ \text{km/h}$ |

```callout
kind: ciekawostka
title: Jak w 2 sekundy ocenić w głowie prędkość z m/s na km/h?
text: 'Jeśli meteorolog mówi o podmuchach wiatru $25\ \text{m/s}$, rozbij mnożenie przez $3{,}6$ na wygodne kawałki: $25 \cdot 3 = 75$ i $25 \cdot 0{,}6 = 15$, razem $75 + 15 = 90\ \text{km/h}$! Możesz też zapamiętać, że każda „piątka” w $\text{m/s}$ to dokładnie $18\ \text{km/h}$ ($5 \to 18$, $10 \to 36$, $15 \to 54$, $20 \to 72$, $25 \to 90$, $30 \to 108$).'
```

## Poćwicz w praktyce

```match
title: Połącz tę samą prędkość zapisaną w m/s oraz w km/h
pairs:
  - { left: '$5\ \text{m/s}$', right: '$18\ \text{km/h}$' }
  - { left: '$10\ \text{m/s}$', right: '$36\ \text{km/h}$' }
  - { left: '$15\ \text{m/s}$', right: '$54\ \text{km/h}$' }
  - { left: '$20\ \text{m/s}$', right: '$72\ \text{km/h}$' }
  - { left: '$25\ \text{m/s}$', right: '$90\ \text{km/h}$' }
  - { left: '$50\ \text{m/s}$', right: '$180\ \text{km/h}$' }
```

```order
task: 'Ułóż poniższe obiekty od NAJWOLNIEJSZEGO do NAJSZYBSZEGO (najpierw sprowadź prędkości do jednej jednostki!).'
items:
  - 'Pieszy na spacerze: 1,5 m/s (5,4 km/h)'
  - 'Rowerzysta: 18 km/h (5 m/s)'
  - 'Hulajnoga z górki: 8 m/s (28,8 km/h)'
  - 'Skuter w mieście: 45 km/h (12,5 m/s)'
  - 'Samochód na autostradzie: 35 m/s (126 km/h)'
```

```reveal
title: Zadanie 1 – bieg na 100 metrów
prompt: 'Podczas zawodów szkolnych Filip przebiegł dystans $100\ \text{m}$ w czasie $12{,}5\ \text{s}$. Oblicz jego średnią prędkość: a) w metrach na sekundę ($\text{m/s}$), b) w kilometrach na godzinę ($\text{km/h}$).'
hint: 'Najpierw podziel drogę ($100\ \text{m}$) przez czas ($12{,}5\ \text{s}$), a potem wynik pomnóż przez $3{,}6$.'
steps:
  - label: 'Podpunkt a – Podstawienie danych do wzoru na prędkość'
    eq: 'v = \frac{100\ \text{m}}{12{,}5\ \text{s}}'
    op: 'Rozszerzamy ułamek przez $10$, aby pozbyć się przecinka w mianowniku'
    why: 'Dzielenie liczb całkowitych ($1000 : 125$) jest dużo łatwiejsze niż dzielenie przez ułamek dziesiętny.'
  - label: 'Podpunkt a – Dzielenie bez przecinka'
    eq: 'v = \frac{1000}{125}\ \text{m/s}'
    op: 'Dzielimy $1000$ przez $125$'
    why: 'W $1000$ mieści się dokładnie $8$ razy po $125$ (bo $8 \cdot 100 = 800$ i $8 \cdot 25 = 200$).'
  - label: 'Podpunkt a – Prędkość w m/s'
    eq: 'v = 8\ \text{m/s}'
    note: 'Sprawdzenie: $8 \cdot 12 = 96$ oraz $8 \cdot 0{,}5 = 4$, razem $96 + 4 = 100\ \text{m}$ – idealnie!'
  - label: 'Podpunkt b – Zamiana na km/h'
    text: 'Aby zamienić $\text{m/s}$ na $\text{km/h}$, mnożymy prędkość przez $3{,}6$:'
    eq: 'v = 8 \cdot 3{,}6\ \text{km/h}'
    op: 'Rozbijamy mnożenie na $8 \cdot 3$ oraz $8 \cdot 0{,}6$'
    why: 'Licząc w dwóch małych kawałkach ($24$ oraz $4{,}8$), łatwo policzysz wynik w głowie.'
  - label: 'Podpunkt b – Prędkość w km/h'
    eq: 'v = 24 + 4{,}8 = 28{,}8\ \text{km/h}'
result: 'Średnia prędkość Filipa wynosi: a) **$8\ \text{m/s}$**, b) **$28{,}8\ \text{km/h}$**.'
```

```reveal
title: Zadanie 2 – pociąg i niepełna godzina
prompt: 'Pociąg pospieszny jedzie ze stałą prędkością $120\ \text{km/h}$. Jaką drogę przejedzie w czasie: a) $45\ \text{minut}$, b) $20\ \text{minut}$, c) $2\ \text{godzin}\ 15\ \text{minut}$?'
hint: 'Zamień minuty na ułamki godziny: $45\ \text{min} = \frac{3}{4}\ \text{h}$, $20\ \text{min} = \frac{1}{3}\ \text{h}$, $15\ \text{min} = \frac{1}{4}\ \text{h}$.'
steps:
  - label: 'Podpunkt a – Zamiana 45 minut na ułamek godziny'
    text: 'Ponieważ prędkość jest w $\text{km/h}$, najpierw zamieniamy czas na godziny:'
    eq: '45\ \text{min} = \frac{45}{60}\ \text{h} = \frac{3}{4}\ \text{h}'
    op: 'Mnożymy prędkość $120\ \text{km/h}$ przez $\frac{3}{4}\ \text{h}$'
    why: 'Szukamy drogi, więc mnożymy prędkość przez czas w zgodnych jednostkach.'
  - label: 'Podpunkt a – Obliczenie drogi'
    eq: 's = 120 \cdot \frac{3}{4}'
    op: 'Skracamy $120$ z mianownikiem $4$ ($120 : 4 = 30$) i mnożymy przez $3$'
    why: 'Skrócenie przed mnożeniem daje proste liczby w pamięci.'
  - label: 'Podpunkt a – Wynik'
    eq: 's = 30 \cdot 3 = 90\ \text{km}'
  - label: 'Podpunkt b – Zamiana 20 minut na ułamek godziny'
    eq: '20\ \text{min} = \frac{20}{60}\ \text{h} = \frac{1}{3}\ \text{h}'
    op: 'Mnożymy prędkość $120\ \text{km/h}$ przez $\frac{1}{3}\ \text{h}$'
    why: 'Jedna trzecia godziny oznacza jedną trzecią drogi pokonywanej w całą godzinę.'
  - label: 'Podpunkt b – Wynik'
    eq: 's = 120 \cdot \frac{1}{3} = 40\ \text{km}'
  - label: 'Podpunkt c – Rozbicie 2 h 15 min na dwie części'
    text: 'Zapisujemy $15\ \text{min} = \frac{1}{4}\ \text{h}$ i liczymy oddzielnie drogę w $2$ godziny oraz w $15$ minut:'
    eq: 's_1 = 120 \cdot 2 = 240\ \text{km}'
    op: 'Obliczamy jeszcze drogę w dodatkowe $15\ \text{min}$ ($\frac{1}{4}\ \text{h}$)'
    why: 'Podział czasu na pełne godziny i ułamek godziny pozwala liczyć bez pisemnego mnożenia.'
  - label: 'Podpunkt c – Droga w 15 minut'
    eq: 's_2 = 120 \cdot \frac{1}{4} = 30\ \text{km}'
    op: 'Dodajemy oba odcinki trasy'
    why: 'Łączna droga to suma drogi z dwóch pełnych godzin i z kwadransa.'
  - label: 'Podpunkt c – Wynik'
    eq: 's = 240 + 30 = 270\ \text{km}'
result: 'Pociąg przejedzie: a) **$90\ \text{km}$**, b) **$40\ \text{km}$**, c) **$270\ \text{km}$**.'
```

```reveal
title: Zadanie 3 – droga hamowania a metry na sekundę
prompt: 'Samochód jedzie przez obszar zabudowany z prędkością $54\ \text{km/h}$. Ile metrów pokona w ciągu $2\ \text{sekund}$, zanim kierowca zareaguje na przeszkodę? A ile metrów w ciągu $2\ \text{sekund}$ pokona samochód jadący za szybko – z prędkością $90\ \text{km/h}$?'
hint: 'Zamień obie prędkości na $\text{m/s}$ (podziel przez $3{,}6$), a następnie pomnóż przez $2\ \text{s}$.'
steps:
  - label: 'Samochód 54 km/h – zamiana prędkości na m/s'
    text: 'Czas reakcji jest podany w sekundach, więc dzielimy prędkość przez $3{,}6$:'
    eq: 'v_1 = 54 : 3{,}6'
    op: 'Przesuwamy przecinek o jedno miejsce w prawo w obu liczbach'
    why: 'Zamiast dzielić przez $3{,}6$, wygodniej wykonać dzielenie liczb całkowitych $540 : 36$.'
  - label: 'Samochód 54 km/h – prędkość w m/s'
    eq: 'v_1 = 540 : 36 = 15\ \text{m/s}'
    op: 'Mnożymy prędkość przez czas reakcji ($2\ \text{s}$)'
    why: 'W każdą sekundę auto przejeżdża $15\ \text{m}$, więc w $2$ sekundy pokona dwa razy tyle.'
  - label: 'Samochód 54 km/h – droga w 2 sekundy'
    eq: 's_1 = 15 \cdot 2 = 30\ \text{m}'
  - label: 'Samochód 90 km/h – zamiana prędkości na m/s'
    eq: 'v_2 = 90 : 3{,}6'
    op: 'Mnożymy obie liczby przez $10$, aby usunąć przecinek'
    why: 'Otrzymujemy proste dzielenie $900 : 36$.'
  - label: 'Samochód 90 km/h – prędkość w m/s'
    eq: 'v_2 = 900 : 36 = 25\ \text{m/s}'
    op: 'Mnożymy prędkość przez czas reakcji ($2\ \text{s}$)'
    why: 'Sprawdzamy, jaki dystans pokona zbyt szybko jadące auto, zanim kierowca w ogóle naciśnie hamulec.'
  - label: 'Samochód 90 km/h – droga w 2 sekundy'
    eq: 's_2 = 25 \cdot 2 = 50\ \text{m}'
result: 'W ciągu $2$ sekund samochód jadący $54\ \text{km/h}$ pokona **$30\ \text{m}$**, a jadący $90\ \text{km/h}$ aż **$50\ \text{m}$** – to połowa długości boiska piłkarskiego, zanim jeszcze kierowca naciśnie hamulec!'
```

## Sprawdź się

```quiz
title: Prędkość, droga, czas i przelicznik 3,6
questions:
  - question: 'Rowerzysta pokonał trasę $42\ \text{km}$ w czasie $2\ \text{godzin}$. Z jaką średnią prędkością jechał?'
    options:
      - text: '$21\ \text{km/h}$'
        correct: true
      - text: '$84\ \text{km/h}$'
        feedback: 'Zamiast podzielić drogę przez czas, pomnożono! $84\ \text{km/h}$ to prędkość samochodu na szosie, nie roweru.'
      - text: '$40\ \text{km/h}$'
        feedback: 'Prędkość to droga w $1\ \text{h}$: dzielimy $42 : 2 = 21\ \text{km/h}$.'
      - text: '$24\ \text{km/h}$'
        feedback: 'Sprawdź dzielenie $42 : 2$: połowa z $40$ to $20$, połowa z $2$ to $1$, razem $21$.'
    explanation: |
      Prędkość obliczamy, dzieląc drogę przez czas:

      $$
      v = \frac{s}{t}
      $$

      Podstawiamy dane z zadania:

      $$
      v = \frac{42\ \text{km}}{2\ \text{h}} = 21\ \text{km/h}
      $$
  - question: 'Ile kilometrów przejedzie samochód w czasie $30\ \text{minut}$, jeśli jedzie ze stałą prędkością $86\ \text{km/h}$?'
    options:
      - text: '$43\ \text{km}$'
        correct: true
      - text: '$2580\ \text{km}$'
        feedback: 'Pomnożono $\text{km/h}$ przez minuty! Najpierw zamień $30\ \text{min}$ na $0{,}5\ \text{h}$ (pół godziny).'
      - text: '$172\ \text{km}$'
        feedback: '$172\ \text{km}$ to droga w $2\ \text{godziny}$, a tu mamy tylko pół godziny!'
      - text: '$56\ \text{km}$'
        feedback: 'W pół godziny samochód przejedzie dokładnie połowę z $86\ \text{km}$, czyli $43\ \text{km}$.'
    explanation: |
      Najpierw zamieniamy minuty na godziny:

      $$
      30\ \text{min} = 0{,}5\ \text{h}
      $$

      Następnie mnożymy prędkość przez czas:

      $$
      s = 86 \cdot 0{,}5 = 43\ \text{km}
      $$
  - question: 'Prędkość $15\ \text{m/s}$ po zamianie na $\text{km/h}$ wynosi:'
    options:
      - text: '$54\ \text{km/h}$'
        correct: true
      - text: '$4{,}17\ \text{km/h}$'
        feedback: 'Zamiast mnożyć przez $3{,}6$, podzielono! Liczba w $\text{km/h}$ jest zawsze większa niż w $\text{m/s}$.'
      - text: '$45\ \text{km/h}$'
        feedback: 'Mnożymy przez $3{,}6$, nie przez $3$! $15 \cdot 3 = 45$, a $15 \cdot 0{,}6 = 9$; razem $54\ \text{km/h}$.'
      - text: '$60\ \text{km/h}$'
        feedback: 'Sprawdź rachunek: $15 \cdot 3{,}6 = 54\ \text{km/h}$.'
    explanation: |
      Zamieniając $\text{m/s}$ na $\text{km/h}$, mnożymy przez $3{,}6$:

      $$
      15 \cdot 3{,}6 = 15 \cdot 3 + 15 \cdot 0{,}6
      $$

      Dodajemy obie części:

      $$
      45 + 9 = 54\ \text{km/h}
      $$
  - question: 'Samochód jedzie z prędkością $72\ \text{km/h}$. Ile metrów przejeżdża w każdą sekundę?'
    options:
      - text: '$20\ \text{m/s}$'
        correct: true
      - text: '$259{,}2\ \text{m/s}$'
        feedback: 'Zamiast dzielić przez $3{,}6$, pomnożono! $259\ \text{m/s}$ to prędkość samolotu odrzutowego.'
      - text: '$18\ \text{m/s}$'
        feedback: '$18\ \text{m/s} = 64{,}8\ \text{km/h}$. Tutaj dzielimy $720 : 36 = 20\ \text{m/s}$.'
      - text: '$2\ \text{m/s}$'
        feedback: 'Zgubiono zero przy dzieleniu $720 : 36 = 20$!'
    explanation: |
      Zamieniając $\text{km/h}$ na $\text{m/s}$, dzielimy przez $3{,}6$:

      $$
      72 : 3{,}6
      $$

      Przesuwamy przecinek o jedno miejsce w prawo w obu liczbach:

      $$
      720 : 36 = 20\ \text{m/s}
      $$
  - question: 'Pieszy idzie z prędkością $6\ \text{km/h}$. Ile czasu zajmie mu przejście szlaku o długości $15\ \text{km}$?'
    options:
      - text: '$2\ \text{h}\ 30\ \text{min}$'
        correct: true
      - text: '$2\ \text{h}\ 50\ \text{min}$'
        feedback: 'Uwaga na pułapkę! $15 : 6 = 2{,}5\ \text{h}$, a pół godziny ($0{,}5\ \text{h}$) to $30\ \text{minut}$, nie $50\ \text{minut}$!'
      - text: '$90\ \text{h}$'
        feedback: 'Zamiast podzielić drogę przez prędkość, pomnożono $15 \cdot 6$.'
      - text: '$3\ \text{h}$'
        feedback: 'W $3\ \text{h}$ pieszy przeszedłby $18\ \text{km}$, a szlak ma $15\ \text{km}$.'
    explanation: |
      Dzielimy drogę przez prędkość:

      $$
      t = 15 : 6 = 2{,}5\ \text{h}
      $$

      Ponieważ $0{,}5\ \text{h}$ to pół godziny ($30\ \text{min}$), zapisujemy wynik w godzinach i minutach:

      $$
      2{,}5\ \text{h} = 2\ \text{h}\ 30\ \text{min}
      $$
```

## Podsumowanie

- **Prędkość** to droga pokonana w jednej jednostce czasu – dlatego bez wkuwania wiesz, że **$s = v \cdot t$**, **$v = s : t$** oraz **$t = s : v$**.
- Zanim zaczniesz liczyć, **dopasuj jednostki**: $\text{km/h}$ łączy się z $\text{km}$ i $\text{h}$, a $\text{m/s}$ z $\text{m}$ i $\text{s}$.
- Ponieważ $1\ \text{h} = 3600\ \text{s}$ i $1\ \text{km} = 1000\ \text{m}$, otrzymujemy przelicznik **$1\ \text{m/s} = 3{,}6\ \text{km/h}$**.
- Zamieniając **$\text{m/s} \to \text{km/h}$**, **mnożysz przez $3{,}6$**; zamieniając **$\text{km/h} \to \text{m/s}$**, **dzielisz przez $3{,}6$**.
