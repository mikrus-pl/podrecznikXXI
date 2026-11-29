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

1. **Szukasz drogi ($s$)** – znasz prędkość $v$ i czas $t$:
   Rowerzysta jedzie $18\ \text{km/h}$ przez $2{,}5\ \text{h}$. Skoro w każdą godzinę robi $18\ \text{km}$, to w $2$ godziny zrobi $36\ \text{km}$, a w dodatkowe pół godziny jeszcze $9\ \text{km}$ – po prostu **mnożysz**:
   $$s = v \cdot t = 18 \cdot 2{,}5 = 45\ \text{km}$$

2. **Szukasz prędkości ($v$)** – znasz drogę $s$ i czas $t$:
   Pociąg przejechał $240\ \text{km}$ w czasie $3\ \text{h}$. Ile kilometrów przypadało na każdą **jedną** godzinę? **Dzielisz drogę przez czas**:
   $$v = \frac{s}{t} = \frac{240\ \text{km}}{3\ \text{h}} = 80\ \text{km/h}$$

3. **Szukasz czasu ($t$)** – znasz drogę $s$ i prędkość $v$:
   Masz do przejechania $27\ \text{km}$ rowerem z prędkością $18\ \text{km/h}$. Ile godzinnych „porcji” po $18\ \text{km}$ zmieści się w $27\ \text{km}$? **Dzielisz drogę przez prędkość**:
   $$t = \frac{s}{v} = \frac{27\ \text{km}}{18\ \text{km/h}} = 1{,}5\ \text{h} = 1\ \text{h}\ 30\ \text{min}$$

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
  - **$\text{m/s} \to \text{km/h}$**: **MNOŻYSZ przez $3{,}6$** (liczba rośnie!), np. $30\ \text{m/s} = 30 \cdot 3{,}6 = \mathbf{108\ \text{km/h}}$.
  - **$\text{km/h} \to \text{m/s}$**: **DZIELISZ przez $3{,}6$** (liczba maleje!), np. $72\ \text{km/h} = 72 : 3{,}6 = 720 : 36 = \mathbf{20\ \text{m/s}}$.
```

### Złote pary prędkości ze świata wokół nas

Warto kojarzyć sześć „okrągłych” par – pojawiają się niemal w każdym zadaniu i pozwalają błyskawicznie szacować inne prędkości:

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
answer: |-
  - a) Prędkość w $\text{m/s}$:
    $$v = \frac{100\ \text{m}}{12{,}5\ \text{s}} = \frac{1000}{125} = \mathbf{8\ \text{m/s}}$$
    *(Sprawdzenie: $8 \cdot 12{,}5 = 8 \cdot 12 + 8 \cdot 0{,}5 = 96 + 4 = 100\ \text{m}$ – idealnie!)*
  - b) Zamiana na $\text{km/h}$:
    $$8 \cdot 3{,}6 = 24 + 4{,}8 = \mathbf{28{,}8\ \text{km/h}}$$
```

```reveal
title: Zadanie 2 – pociąg i niepełna godzina
prompt: 'Pociąg pospieszny jedzie ze stałą prędkością $120\ \text{km/h}$. Jaką drogę przejedzie w czasie: a) $45\ \text{minut}$, b) $20\ \text{minut}$, c) $2\ \text{godzin}\ 15\ \text{minut}$?'
hint: 'Zamień minuty na ułamki godziny: $45\ \text{min} = \frac{3}{4}\ \text{h}$, $20\ \text{min} = \frac{1}{3}\ \text{h}$, $15\ \text{min} = \frac{1}{4}\ \text{h}$.'
answer: |-
  - a) $45\ \text{min} = \frac{3}{4}\ \text{h}$: $s = 120 \cdot \frac{3}{4} = 30 \cdot 3 = \mathbf{90\ \text{km}}$.
  - b) $20\ \text{min} = \frac{1}{3}\ \text{h}$: $s = 120 \cdot \frac{1}{3} = \mathbf{40\ \text{km}}$.
  - c) $2\ \text{h}\ 15\ \text{min} = 2{,}25\ \text{h}$: w $2\ \text{h}$ pociąg przejedzie $240\ \text{km}$, a w $15\ \text{min}$ ($\frac{1}{4}\ \text{h}$) jeszcze $30\ \text{km}$ – razem $240 + 30 = \mathbf{270\ \text{km}}$.
```

```reveal
title: Zadanie 3 – droga hamowania a metry na sekundę
prompt: 'Samochód jedzie przez obszar zabudowany z prędkością $54\ \text{km/h}$. Ile metrów pokona w ciągu $2\ \text{sekund}$, zanim kierowca zareaguje na przeszkodę? A ile metrów w ciągu $2\ \text{sekund}$ pokona samochód jadący za szybko – z prędkością $90\ \text{km/h}$?'
hint: 'Zamień obie prędkości na $\text{m/s}$ (podziel przez $3{,}6$), a następnie pomnóż przez $2\ \text{s}$.'
answer: |-
  - Przy $54\ \text{km/h}$: $v = 54 : 3{,}6 = 540 : 36 = 15\ \text{m/s}$. W ciągu $2\ \text{s}$ auto przejeżdża $2 \cdot 15 = \mathbf{30\ \text{m}}$!
  - Przy $90\ \text{km/h}$: $v = 90 : 3{,}6 = 900 : 36 = 25\ \text{m/s}$. W ciągu $2\ \text{s}$ auto przejeżdża aż $2 \cdot 25 = \mathbf{50\ \text{m}}$ (to połowa długości boiska piłkarskiego, zanim jeszcze kierowca naciśnie hamulec!).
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
    explanation: '$v = s : t = 42\ \text{km} : 2\ \text{h} = 21\ \text{km/h}$.'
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
    explanation: 'Pół godziny to $0{,}5\ \text{h}$, więc $s = 86 \cdot 0{,}5 = 43\ \text{km}$.'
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
    explanation: '$15\ \text{m/s} = 15 \cdot 3{,}6\ \text{km/h} = 54\ \text{km/h}$.'
  - question: 'Samochód jedzie z prędkością $72\ \text{km/h}$. Ile metrów przejeżdża w każdą sekundę?'
    options:
      - text: '$20\ \text{m/s}$'
        correct: true
      - text: '$259{,}2\ \text{m/s}$'
        feedback: 'Zamiast dzielić przez $3{,}6$, pomnożono! $259\ \text{m/s}$ to prędkość samolotu odrzutowego.'
      - text: '$18\ \text{m/s}$'
        feedback: '$18\ \text{m/s} = 64{,}8\ \text{km/h}$. Tutaj $72 : 3{,}6 = 720 : 36 = 20\ \text{m/s}$.'
      - text: '$2\ \text{m/s}$'
        feedback: 'Zgubiono zero przy dzieleniu $720 : 36 = 20$!'
    explanation: '$72 : 3{,}6 = 720 : 36 = 20\ \text{m/s}$.'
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
    explanation: '$t = 15 : 6 = 2{,}5\ \text{h} = 2\ \text{h}\ 30\ \text{min}$.'
```

## Podsumowanie

- **Prędkość** to droga pokonana w jednej jednostce czasu – dlatego bez wkuwania wiesz, że **$s = v \cdot t$**, **$v = s : t$** oraz **$t = s : v$**.
- Zanim zaczniesz liczyć, **dopasuj jednostki**: $\text{km/h}$ łączy się z $\text{km}$ i $\text{h}$, a $\text{m/s}$ z $\text{m}$ i $\text{s}$.
- Ponieważ $1\ \text{h} = 3600\ \text{s}$ i $1\ \text{km} = 1000\ \text{m}$, otrzymujemy przelicznik **$1\ \text{m/s} = 3{,}6\ \text{km/h}$**.
- Zamieniając **$\text{m/s} \to \text{km/h}$**, **mnożysz przez $3{,}6$**; zamieniając **$\text{km/h} \to \text{m/s}$**, **dzielisz przez $3{,}6$**.
