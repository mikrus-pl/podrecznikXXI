---
title: "Podróże, postoje, zegar i kalendarz"
requirements: ["kl4-6.XII.3", "kl4-6.XII.4", "kl4-6.XII.9", "kl4-6.XIV.2"]
minutes: 45
status: szkic
goals:
  - 'bezbłędnie zamienisz godziny i minuty na ułamki godziny (unikając błędu 1 h 15 min = 1,15 h),'
  - 'wykonasz obliczenia zegarowe (czas trwania, godzina startu i przyjazdu) metodą skoków do pełnej godziny,'
  - 'rozwiążesz zadania o podróżach z postojem, zmianą prędkości i spotkaniach, wspierając się prostym rysunkiem,'
  - 'obliczysz daty, liczbę dni między wydarzeniami oraz dni tygodnia z użyciem kalendarza i lat przestępnych.'
keywords: [obliczenia zegarowe, ułamek godziny, postój, spotkanie w drodze, schemat zadania, kalendarz, rok przestępny]
---

## Dlaczego 1 h 15 min to NIE jest 1,15 h?

Rodzina wyjeżdża w góry o $8{:}45$. Nawigacja pokazuje: „czas przejazdu **$1\ \text{h}\ 15\ \text{min}$** przy średniej prędkości $80\ \text{km/h}$”. Ktoś wpisuje w kalkulator $1{,}15 \cdot 80 = 92\ \text{km}$ i dziwi się, że na znakach drogowych widnieje dokładnie **$100\ \text{km}$**! Skąd ta różnica?

```scene
model: matematyka/zegar-i-podroz
title: Kwadrans to ćwierć tarczy
caption: Pełna tarcza to godzina, wycinek – rozpoczęta godzina. Ustaw godziny i minuty, a pod tarczami zobaczysz ten sam czas jako ułamek godziny.
height: 440
params: { tryb: godzina }
controls:
  - { id: g, label: Pełne godziny, type: slider, min: 0, max: 3, step: 1, value: 1 }
  - { id: m, label: Minuty, type: slider, min: 0, max: 59, step: 1, value: 15 }
  - { id: v, label: Prędkość, type: slider, min: 0, max: 120, step: 5, value: 0, unit: km/h }
  - { id: pulapka, label: Błędny odczyt, type: toggle, value: false }
steps:
  - title: Godzina – pełna tarcza
    text: 'Pełna tarcza to $1\text{ h} = 60\text{ min}$. Godzina **nie** ma $100$ minut.'
    focus: pelne-godziny
    state: { g: 1, m: 0, v: 0, pulapka: false }
  - title: Kwadrans – ćwierć tarczy
    text: '$15\text{ min}$ to ćwierć tarczy: $\frac{15}{60} = \frac{1}{4}\text{ h} = 0{,}25\text{ h}$, a nie $0{,}15\text{ h}$.'
    focus: ulamek
    state: { g: 0, m: 15, v: 0, pulapka: false }
  - title: '1 h 15 min = 1,25 h'
    text: 'Pełna tarcza i ćwiartka: $1\text{ h }15\text{ min} = 1{,}25\text{ h}$.'
    focus: dziesietny
    state: { g: 1, m: 15, v: 0, pulapka: false }
  - title: 'Co znaczy 1,15 h?'
    text: '$0{,}15\text{ h} = 0{,}15 \cdot 60\text{ min} = 9\text{ min}$. Zapis $1{,}15\text{ h}$ to tylko $1\text{ h }9\text{ min}$ – mniejszy wycinek.'
    focus: pulapka
    state: { g: 1, m: 15, v: 0, pulapka: true }
  - title: Droga z nawigacji
    text: 'Przy $80\text{ km/h}$ każda tarcza to odcinek $80\text{ km}$, a ćwiartka – $20\text{ km}$: $1{,}25 \cdot 80 = 100\text{ km}$. Z błędnym $1{,}15\text{ h}$ wychodzi $92\text{ km}$.'
    focus: droga
    state: { g: 1, m: 15, v: 80, pulapka: true }
  - title: 20 minut – jedna trzecia
    text: '$20\text{ min} = \frac{20}{60} = \frac{1}{3}\text{ h}$. Ułamek dziesiętny jest okresowy, $0{,}(3)$ – tu licz ułamkiem zwykłym.'
    focus: dziesietny
    state: { g: 0, m: 20, v: 0, pulapka: false }
  - title: Twoja kolej
    text: 'Ile minut to $0{,}4\text{ h}$? Przesuwaj suwak minut, aż pod tarczą pojawi się $0{,}4\text{ h}$.'
    state: { g: 0, m: 0, v: 0, pulapka: false }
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

Bo **zegar NIE działa w systemie dziesiętnym**! Złotówka ma $100$ groszy, metr ma $100$ centymetrów, ale **godzina ma $60$ minut**! Dlatego kwadrans ($15\ \text{min}$) to ćwierć godziny ($\frac{1}{4} = 0{,}25$), a nie $0{,}15$:

$$
1\ \text{h}\ 15\ \text{min} = 1{,}25\ \text{h}
$$

Stąd droga z nawigacji wynosi:

$$
1{,}25 \cdot 80 = 100\ \text{km}
$$

```callout
kind: uwaga
title: Najważniejsza pułapka zegarowa klasy VI!
text: |-
  Nigdy nie przepisuj minut wprost po przecinku jako części godziny!
  - **$1\ \text{h}\ 15\ \text{min} = 1{,}25\ \text{h}$** (a NIE $1{,}15\ \text{h}$!)
  - **$1\ \text{h}\ 30\ \text{min} = 1{,}5\ \text{h}$** (a NIE $1{,}30\ \text{h}$!)
  - **$1\ \text{h}\ 45\ \text{min} = 1{,}75\ \text{h}$** (a NIE $1{,}45\ \text{h}$!)

  Aby zamienić minuty na godziny, zawsze **dzielisz liczbę minut przez $60$**. Aby zamienić ułamek godziny na minuty, **mnożysz przez $60$** (np. dla $0{,}4\ \text{h}$ liczymy $0{,}4 \cdot 60\ \text{min} = 24\ \text{min}$).
```

### Tabela ekspresowej zamiany minut na ułamek godziny

| Minuty | Ułamek zwykły godziny | Ułamek dziesiętny godziny | Przykładowe użycie |
|---:|---:|---:|---|
| $6\ \text{min}$ | $\frac{1}{10}\ \text{h}$ | $0{,}1\ \text{h}$ | $1\ \text{h}\ 6\ \text{min} = 1{,}1\ \text{h}$ |
| $12\ \text{min}$ | $\frac{1}{5}\ \text{h}$ | $0{,}2\ \text{h}$ | $2\ \text{h}\ 12\ \text{min} = 2{,}2\ \text{h}$ |
| $15\ \text{min}$ | $\frac{1}{4}\ \text{h}$ | $0{,}25\ \text{h}$ | $1\ \text{h}\ 15\ \text{min} = 1{,}25\ \text{h}$ |
| $20\ \text{min}$ | $\frac{1}{3}\ \text{h}$ | $0{,}(3)\ \text{h}$ | tu licz ułamkiem zwykłym $\frac{1}{3}\ \text{h}$! |
| $30\ \text{min}$ | $\frac{1}{2}\ \text{h}$ | $0{,}5\ \text{h}$ | $3\ \text{h}\ 30\ \text{min} = 3{,}5\ \text{h}$ |
| $40\ \text{min}$ | $\frac{2}{3}\ \text{h}$ | $0{,}(6)\ \text{h}$ | tu licz ułamkiem zwykłym $\frac{2}{3}\ \text{h}$! |
| $45\ \text{min}$ | $\frac{3}{4}\ \text{h}$ | $0{,}75\ \text{h}$ | $1\ \text{h}\ 45\ \text{min} = 1{,}75\ \text{h}$ |

### Skoki do pełnej godziny – obliczenia zegarowe bez pomyłek

```scene
model: matematyka/zegar-skoki
title: 'Pociąg 13:45 → 16:20'
caption: Suwak „Skoki” odsłania kolejne skoki do pełnej godziny, a zegar pokazuje, gdzie właśnie jesteśmy.
height: 440
params: { tryb: czas, od: "13:45", do: "16:20", etap: 0 }
controls:
  - { id: etap, label: Skoki, type: slider, min: 0, max: 3, step: 1, value: 0 }
steps:
  - title: Odjazd i przyjazd
    text: 'Pociąg odjeżdża o **13:45**, a przyjeżdża o **16:20**. Na osi zaznaczone są pełne godziny.'
    state: { od: "13:45", do: "16:20", etap: 0 }
  - title: Skok do pełnej godziny
    text: 'Od 13:45 do 14:00 brakuje $60 - 45 = 15$ minut.'
    focus: skok-do-pelnej
    state: { od: "13:45", do: "16:20", etap: 1 }
  - title: Pełne godziny
    text: 'Od 14:00 do 16:00 mijają dokładnie **2 godziny**.'
    focus: pelne-godziny
    state: { od: "13:45", do: "16:20", etap: 2 }
  - title: Ogonek i suma
    text: 'Od 16:00 do 16:20 – jeszcze $20$ minut. Razem: $2\text{ h} + (15 + 20)\text{ min} = 2\text{ h }35\text{ min}$.'
    focus: wynik
    state: { od: "13:45", do: "16:20", etap: 3 }
parts:
  - id: start
    name: Odjazd
    text: 'Początek podróży. Trójkąt możesz przeciągać (co 5 minut).'
  - id: koniec
    name: Przyjazd
    text: 'Koniec podróży. Też możesz go przeciągać.'
  - id: skok-do-pelnej
    name: Skok do pełnej godziny
    text: 'Najpierw doskakujemy do najbliższej pełnej godziny: tyle minut, ile brakuje do $60$.'
  - id: pelne-godziny
    name: Pełne godziny
    text: 'Potem liczymy całe godziny – to najłatwiejsza część.'
  - id: ogonek
    name: Ogonek minut
    text: 'Na końcu minuty za ostatnią pełną godziną.'
  - id: zegar
    name: Zegar
    text: 'Pokazuje godzinę po kolejnych skokach.'
  - id: wynik
    name: Suma skoków
    text: 'Godziny dodajemy osobno, minuty osobno. Gdy minut jest $60$ lub więcej, zamieniamy $60\text{ min}$ na $1\text{ h}$.'
```

```derivation
title: 'Przykład – Czas podróży pociągiem'
intro: 'Ile trwa podróż pociągiem, który odjeżdża o $13{:}45$ i przyjeżdża na stację końcową o $16{:}20$?'
idea: 'Godzina ma $60$ minut, a nie $100$ – dlatego godzin nie odejmujemy jak zwykłych liczb. Najbezpieczniej skakać po osi czasu: do najbliższej pełnej godziny, potem pełnymi godzinami, a na końcu ogonek minut.'
steps:
  - eq: '13{:}45 \xrightarrow{+15\ \text{min}} 14{:}00'
    note: 'Do pełnej godziny brakuje $60 - 45 = 15$ minut.'
    op: 'Skaczemy pełnymi godzinami do $16{:}00$'
  - eq: '14{:}00 \xrightarrow{+2\ \text{h}} 16{:}00'
    op: 'Doliczamy ogonek minut do $16{:}20$'
  - eq: '16{:}00 \xrightarrow{+20\ \text{min}} 16{:}20'
    op: 'Dodajemy wszystkie skoki: osobno godziny, osobno minuty'
    why: 'Czas podróży to suma wszystkich skoków. Minuty dodajemy do minut: $15 + 20 = 35$ – to mniej niż $60$, więc nie tworzą nowej godziny.'
  - eq: '2\ \text{h} + 15\ \text{min} + 20\ \text{min} = 2\ \text{h}\ 35\ \text{min}'
final: '\text{czas podróży} = 2\ \text{h}\ 35\ \text{min}'
```

## Podróże z postojem, zmianą prędkości i spotkania – siła prostego rysunku

Kiedy w zadaniu pojawia się przerwa na lody, zmiana tempa albo dwie osoby jadące naprzeciw siebie, nie trzymaj wszystkiego w głowie! Zrób w zeszycie **prosty schemat odcinkowy** – dwie kreski i strzałki potrafią zamienić trudne zadanie w banalne.

### Przykład 1: Wycieczka rowerowa z postojem i zmianą prędkości

Ola wyruszyła rowerem o **$9{:}00$**. Najpierw jechała $1\ \text{h}\ 30\ \text{min}$ z prędkością $16\ \text{km/h}$, potem odpoczywała przez $20\ \text{min}$, a ostatni etap jechała przez $40\ \text{min}$ z prędkością $15\ \text{km/h}$. O której godzinie dojechała do celu i jaką całą trasę przejechała?

```scene
model: matematyka/zegar-i-podroz
title: Wycieczka Oli – czas i droga
caption: U góry pasek czasu, na dole pasek drogi. Jasny pas łączy każdy etap z jego drogą – postój zwęża się do punktu.
height: 440
params: { tryb: etapy, start: "9:00", plan: '90@16; 20@0; 40@15' }
controls:
  - { id: etap, label: Etapy, type: slider, min: 0, max: 3, step: 1, value: 0 }
steps:
  - title: Plan wycieczki
    text: 'Ola rusza o $9{:}00$: $1\text{ h }30\text{ min}$ jazdy, $20\text{ min}$ postoju i $40\text{ min}$ jazdy. Pasek czasu pokazuje, ile trwa każdy etap.'
    focus: os-czasu
    state: { etap: 0 }
  - title: 'Etap 1: 24 km'
    text: '$1\text{ h }30\text{ min} = 1{,}5\text{ h}$, więc $1{,}5 \cdot 16 = 24\text{ km}$. Na postój Ola staje o $10{:}30$.'
    focus: jazda
    state: { etap: 1 }
  - title: 'Postój: czas płynie, droga stoi'
    text: 'Przez $20\text{ min}$ zegar idzie do $10{:}50$, ale kilometrów nie przybywa – pas zwęża się do punktu.'
    focus: postoj
    state: { etap: 2 }
  - title: 'Etap 2: 10 km'
    text: '$40\text{ min} = \frac{2}{3}\text{ h}$, więc $\frac{2}{3} \cdot 15 = 10\text{ km}$. Koniec jazdy o $11{:}30$.'
    focus: rachunek
    state: { etap: 3 }
  - title: Razem
    text: 'Cała trasa: $24 + 10 = 34\text{ km}$. Wyprawa trwała od $9{:}00$ do $11{:}30$, czyli $2\text{ h }30\text{ min}$.'
    focus: przyjazd
    state: { etap: 3 }
parts:
  - id: os-czasu
    name: Pasek czasu
    text: 'Etapy podróży jeden za drugim, nad nimi godziny na zegarze.'
  - id: os-drogi
    name: Pasek drogi
    text: 'Kilometry przejechane w kolejnych etapach.'
  - id: jazda
    name: Etap jazdy
    text: 'Droga etapu = czas w godzinach · prędkość.'
  - id: postoj
    name: Postój
    text: 'Czas płynie, a droga się nie zmienia: $0\text{ km}$.'
  - id: rachunek
    name: Rachunek etapów
    text: 'Każdy etap osobno: najpierw minuty na godziny, potem mnożenie przez prędkość.'
  - id: przyjazd
    name: Przyjazd
    text: 'Suma dróg i godzina końca: start plus czas wszystkich etapów, także postoju.'
```

```derivation
title: 'Przykład 1 – Wycieczka rowerowa Oli krok po kroku'
idea: 'Rozpisujemy wyprawę na etapy i osobno pilnujemy dwóch rzeczy: zegara (doliczamy czas każdego etapu, także postoju) oraz kilometrów (droga etapu = czas w godzinach $\cdot$ prędkość, a na postoju $0\ \text{km}$).'
parts:
  - label: 'O której Ola dojechała do celu?'
    steps:
      - eq: '9{:}00 \xrightarrow{+1\ \text{h}\ 30\ \text{min}} 10{:}30'
        op: 'Doliczamy postój: $20\ \text{min}$'
        why: 'Podczas przerwy rower stoi w miejscu, ale zegar idzie dalej – postój wydłuża wyprawę.'
      - eq: '10{:}30 \xrightarrow{+20\ \text{min}} 10{:}50'
        op: 'Doliczamy ostatni etap: $40\ \text{min}$'
        why: 'Skaczemy przez pełną godzinę: $10\ \text{min}$ do $11{:}00$ i jeszcze $30\ \text{min}$.'
      - eq: '10{:}50 \xrightarrow{+40\ \text{min}} 11{:}30'
    final: '\text{przyjazd o } 11{:}30'
  - label: 'Droga w 1. etapie: $1\ \text{h}\ 30\ \text{min}$ z prędkością $16\ \text{km/h}$'
    idea: 'Prędkość $16\ \text{km/h}$ mówi, ile kilometrów Ola przejeżdża w $1$ godzinę – czas zapisujemy więc w godzinach. Pół godziny to $0{,}5\ \text{h}$.'
    steps:
      - eq: '1\ \text{h}\ 30\ \text{min} = 1{,}5\ \text{h}'
        op: 'Mnożymy czas przez prędkość'
        why: 'W godzinę Ola przejeżdża $16\ \text{km}$, a w pół godziny – połowę tego, $8\ \text{km}$. Razem $16 + 8 = 24$.'
      - eq: '1{,}5 \cdot 16 = 24\ \text{km}'
    final: 's_1 = 24\ \text{km}'
  - label: 'Droga w 2. etapie: $40\ \text{min}$ z prędkością $15\ \text{km/h}$'
    idea: '$40\ \text{min}$ to $40$ z $60$ minut godziny. Zapisujemy to ułamkiem zwykłym – ułamek dziesiętny wyszedłby okresowy i trzeba by go zaokrąglać.'
    steps:
      - eq: '40\ \text{min} = \frac{40}{60}\ \text{h}'
        op: 'Skracamy ułamek przez $20$'
        why: 'Licznik i mianownik dzielimy przez tę samą liczbę – wartość ułamka się nie zmienia.'
      - eq: '\frac{40}{60}\ \text{h} = \frac{2}{3}\ \text{h}'
        op: 'Mnożymy czas przez prędkość $15\ \text{km/h}$'
        why: 'Dwie trzecie z $15$: jedna trzecia to $15 : 3 = 5$, a dwie takie części to $10$.'
      - eq: '\frac{2}{3} \cdot 15 = 10\ \text{km}'
    final: 's_2 = 10\ \text{km}'
  - label: 'Cała trasa'
    idea: 'Postój dodał $0\ \text{km}$, więc cała trasa to suma dróg z obu etapów jazdy.'
    final: 's_1 + s_2 = 24\ \text{km} + 10\ \text{km} = 34\ \text{km}'
result: 'Ola dotarła do celu o **$11{:}30$** (cała wyprawa trwała $2\ \text{h}\ 30\ \text{min}$) i przejechała łącznie **$34\ \text{km}$**.'
```

### Przykład 2: Spotkanie w drodze

Między dwoma schroniskami A i B jest **$36\ \text{km}$**. O godzinie **$10{:}00$** wyruszają naprzeciw siebie dwaj rowerzyści: Leon z A z prędkością $14\ \text{km/h}$ i Kaja z B z prędkością $10\ \text{km/h}$. O której godzinie i w jakiej odległości od A się spotkają?

```scene
model: matematyka/zegar-i-podroz
title: Leon i Kaja jadą naprzeciw siebie
caption: Przesuwaj czas – Leon rusza z A, Kaja z B, kreski co godzinę. Przełącznik „Zbliżanie” tnie trasę na porcje po 14 + 10 km.
height: 440
params: { tryb: spotkanie, d: 36, v1: 14, v2: 10, start: "10:00", n1: Leon, n2: Kaja, a: A, b: B }
controls:
  - { id: t, label: Czas od startu, type: slider, min: 0, max: 1.5, step: 0.25, value: 0, unit: h }
  - { id: zblizanie, label: Zbliżanie, type: toggle, value: false }
steps:
  - title: Start o 10:00
    text: 'Leon wyrusza z A ($14\text{ km/h}$), Kaja z B ($10\text{ km/h}$). Między nimi $36\text{ km}$.'
    focus: trasa
    state: { t: 0, zblizanie: false }
  - title: Po godzinie
    text: 'Leon przejechał $14\text{ km}$, Kaja $10\text{ km}$. Dzieli ich już tylko $36 - 24 = 12\text{ km}$.'
    focus: odstep
    state: { t: 1, zblizanie: false }
  - title: 24 km mniej w każdą godzinę
    text: 'W każdą godzinę odstęp maleje o $14 + 10 = 24\text{ km}$. Pas pod trasą tnie $36\text{ km}$ na takie porcje: jedna cała i pół.'
    focus: zblizanie
    state: { t: 1, zblizanie: true }
  - title: Spotkanie o 11:30
    text: '$t = 36 : 24 = 1{,}5\text{ h} = 1\text{ h }30\text{ min}$. Spotykają się o $11{:}30$, $21\text{ km}$ od A.'
    focus: spotkanie
    state: { t: 1.5, zblizanie: true }
  - title: Sprawdzenie
    text: 'Leon: $1{,}5 \cdot 14 = 21\text{ km}$, Kaja: $1{,}5 \cdot 10 = 15\text{ km}$. Razem $21 + 15 = 36\text{ km}$ – cała trasa.'
    state: { t: 1.5, zblizanie: false }
parts:
  - id: trasa
    name: Trasa A–B
    text: 'Cała odległość między schroniskami: $36\text{ km}$.'
  - id: pierwszy
    name: Leon
    text: 'Jedzie z A w prawo, $14\text{ km}$ w każdą godzinę. Kreski co godzinę.'
  - id: drugi
    name: Kaja
    text: 'Jedzie z B w lewo, $10\text{ km}$ w każdą godzinę.'
  - id: odstep
    name: Odstęp
    text: 'Ile kilometrów jeszcze ich dzieli. Maleje z obu stron naraz.'
  - id: zblizanie
    name: Prędkość zbliżania
    text: 'Prędkości jadących naprzeciw siebie się **dodają**: $14 + 10 = 24\text{ km}$ mniej odstępu w każdą godzinę.'
  - id: spotkanie
    name: Spotkanie
    text: 'Miejsce, w którym obie drogi razem dają całą trasę.'
  - id: zegar
    name: Czas i godzina
    text: 'Ile czasu minęło od startu i która jest godzina.'
```

```steps
title: Jak rozwiązać zadanie o spotkaniu za pomocą prostego rysunku?
steps:
  - icon: '✏️'
    title: 'Krok 1: Narysuj odcinek i dwie strzałki naprzeciw siebie'
    text: 'Zaznacz punkty A i B, podpisz pod odcinkiem całą odległość $36\ \text{km}$, przy A narysuj strzałkę w prawo ($14\ \text{km/h}$), a przy B strzałkę w lewo ($10\ \text{km/h}$).'
  - icon: '🤝'
    title: 'Krok 2: O ile zbliżają się do siebie w KAŻDĄ 1 godzinę?'
    text: 'Leon pokonuje $14\ \text{km}$ z lewej strony, a Kaja $10\ \text{km}$ z prawej – razem zmniejszają dystans między sobą o **$14 + 10 = 24\ \text{km}$ w każdą godzinę**!'
  - icon: '⏰'
    title: 'Krok 3: Podziel całą odległość przez prędkość zbliżania'
    text: 'Dzielimy $36\ \text{km}$ przez $24\ \text{km/h}$ i otrzymujemy czas do spotkania: **$1{,}5\ \text{h}$**, czyli **$1\ \text{h}\ 30\ \text{min}$**. Spotkają się więc o **$11{:}30$** (pełne obliczenia poniżej).'
  - icon: '📍'
    title: 'Krok 4: Oblicz miejsce spotkania i sprawdź sumę dróg!'
    text: 'Mnożymy czas $1{,}5\ \text{h}$ przez prędkość Leona ($14\ \text{km/h}$), a potem sprawdzamy przez drogę Kai, czy razem pokonali pełne $36\ \text{km}$!'
done: Rysunek i prędkość zbliżania działają jak zegarek!
```

```derivation
title: 'Przykład 2 – Obliczenia dla spotkania Leona i Kai'
intro: 'Między schroniskami A i B jest $36\ \text{km}$. O $10{:}00$ ruszają naprzeciw siebie Leon ($14\ \text{km/h}$) z A oraz Kaja ($10\ \text{km/h}$) z B.'
idea: 'Rowerzyści jadą naprzeciw siebie, więc w każdą godzinę odstęp między nimi maleje o sumę ich prędkości – to prędkość zbliżania. Spotkają się, gdy odstęp spadnie do zera.'
parts:
  - label: 'a) O której się spotkają?'
    steps:
      - eq: '14\ \text{km/h} + 10\ \text{km/h} = 24\ \text{km/h}'
        op: 'Dzielimy całą odległość ($36\ \text{km}$) przez prędkość zbliżania'
        why: 'Odstęp maleje o $24\ \text{km}$ w każdą godzinę. Pytamy, ile razy $24\ \text{km}$ mieści się w $36\ \text{km}$ – tyle godzin minie do spotkania.'
      - eq: 't = \frac{36}{24}\ \text{h}'
        op: 'Skracamy ułamek przez $12$'
        why: 'Licznik i mianownik dzielimy przez tę samą liczbę ($36 = 3 \cdot 12$, $24 = 2 \cdot 12$) – wartość ułamka się nie zmienia.'
      - eq: 't = \frac{3}{2}\ \text{h} = 1{,}5\ \text{h}'
        op: 'Zamieniamy na godziny i minuty'
        why: 'Połowa godziny ($0{,}5\ \text{h}$) to $30\ \text{min}$.'
      - eq: 't = 1\ \text{h}\ 30\ \text{min}'
        op: 'Doliczamy ten czas do godziny startu $10{:}00$'
      - eq: '10{:}00 \xrightarrow{+1\ \text{h}\ 30\ \text{min}} 11{:}30'
    final: '\text{spotkanie o } 11{:}30'
  - label: 'b) Jak daleko od schroniska A?'
    idea: 'Leon wyruszył ze schroniska A, więc miejsce spotkania leży tak daleko od A, ile Leon przejechał w czasie $1{,}5\ \text{h}$: droga = czas $\cdot$ prędkość.'
    steps:
      - eq: '1{,}5 \cdot 14 = 21\ \text{km}'
        note: 'Sprawdzenie przez drogę Kai: $1{,}5 \cdot 10 = 15\ \text{km}$. Razem $21\ \text{km} + 15\ \text{km} = 36\ \text{km}$ – do spotkania oboje pokonali cały odcinek między schroniskami. Wynik pewny na $100\%$!'
    final: '\text{od schroniska A: } 21\ \text{km}'
result: 'Leon i Kaja spotkają się o **$11{:}30$**, w odległości **$21\ \text{km}$** od schroniska A.'
```

## Obliczenia kalendarzowe – miesiące, tygodnie i lata przestępne

```scene
model: matematyka/kolo-tygodnia
title: Dzień tygodnia za 24 dni
caption: Skaczemy po tarczy dni tygodnia. Pełne okrążenia (tygodnie) wracają do dnia startu – liczy się tylko reszta z dzielenia przez 7.
height: 440
params: { cykl: tydzien, start: 0, dni: 24, etap: 2 }
controls:
  - { id: dni, label: Liczba dni, type: slider, min: 0, max: 60, step: 1, value: 24 }
steps:
  - title: 1 czerwca – poniedziałek
    text: 'Startujemy w **poniedziałek 1 czerwca**. Do 25 czerwca mija $25 - 1 = 24$ dni.'
    focus: start
    state: { start: 0, dni: 24, etap: 0 }
  - title: Trzy pełne tygodnie
    text: '$24 = 3 \cdot 7 + 3$. Każde okrążenie o $7$ dni wraca do poniedziałku – pomijamy je.'
    focus: tygodnie
    state: { start: 0, dni: 24, etap: 1 }
  - title: Reszta – 3 dni
    text: 'Zostają $3$ dni: wtorek, środa, **czwartek**. 25 czerwca wypada w czwartek.'
    focus: reszta
    state: { start: 0, dni: 24, etap: 2 }
  - title: Twoja kolej
    text: 'Jaki dzień tygodnia będzie 30 czerwca? Policz, ile dni minie od 1 czerwca, i ustaw suwak.'
    state: { start: 0, dni: 0, etap: 2 }
parts:
  - id: start
    name: Dzień startu
    text: 'Od tego dnia liczymy. Kliknij inny dzień na tarczy, żeby go zmienić.'
  - id: tygodnie
    name: Pełne tygodnie
    text: 'Za $7$, $14$, $21$ czy $28$ dni wypada ten sam dzień tygodnia – pełne okrążenia pomijamy.'
  - id: reszta
    name: Reszta
    text: 'O tyle dni przesuwamy się od dnia startu.'
  - id: wynik
    name: Rozkład na tygodnie i resztę
    text: 'Liczba dni = pełne tygodnie $\cdot\ 7$ + reszta.'
```

W zadaniach z życia często planujesz terminy wyjazdów, zwrotu książki albo urodzin. Przypomnij sobie trzy pewne zasady kalendarza:

1. **Ile dni mają miesiące?** (możesz liczyć na kostkach zaciśniętych pięści):
   - **$31$ dni:** styczeń, marzec, maj, lipiec, sierpień, październik, grudzień (zauważ, że lipiec i sierpień – oba miesiące wakacji – mają po $31$ dni z rzędu!).
   - **$30$ dni:** kwiecień, czerwiec, wrzesień, listopad.
   - **Luty:** $28$ dni w roku zwykłym ($365$ dni), a **$29$ dni w roku przestępnym** ($366$ dni). Rokiem przestępnym jest rok podzielny przez $4$ (np. $2024$, $2028$, $2032$), z wyjątkiem pełnych stuleci niepodzielnych przez $400$ (np. $1900$ nie był przestępny, ale $2000$ już tak).

2. **Dzień tygodnia za $n$ dni – dzielenie z resztą przez $7$!**
   Ponieważ tydzień ma $7$ dni, za $7$, $14$, $21$ czy $28$ dni będzie **dokładnie ten sam dzień tygodnia**! Liczy się tylko **reszta z dzielenia przez $7$**.

```derivation
title: 'Przykład 3 – Dzień tygodnia za kilka tygodni'
intro: 'Wiadomo, że $1$ czerwca to poniedziałek. W jaki dzień tygodnia wypadnie $25$ czerwca?'
idea: 'Co $7$ dni wraca ten sam dzień tygodnia, więc pełne tygodnie możemy pominąć. O przesunięciu decyduje tylko reszta z dzielenia liczby dni przez $7$.'
steps:
  - eq: '25 - 1 = 24'
    op: 'Dzielimy $24$ dni przez $7$ z resztą'
    why: 'Od $1$ do $25$ czerwca mijają $24$ dni. Każde pełne $7$ dni wraca do poniedziałku, więc liczy się tylko to, co zostanie ponad pełne tygodnie.'
  - eq: '24 = 3 \cdot 7 + 3'
    note: 'Mijają $3$ pełne tygodnie (znów poniedziałek – $22$ czerwca) i zostaje reszta **$3$** dni. Przesuwamy się od poniedziałku o $3$ dni: wtorek ($1$), środa ($2$), **czwartek ($3$)**.'
final: '\text{25 czerwca to czwartek}'
```

3. **Liczba dni na przełomie miesięcy:**
   Najpierw oblicz, ile dni zostaje do końca pierwszego miesiąca, a potem dodaj dni z kolejnego miesiąca.

```derivation
title: 'Przykład 4 – Liczba dni na przełomie miesięcy'
intro: 'Ile dni upływa od $22$ maja do $10$ czerwca? Pamiętamy, że maj ma $31$ dni.'
idea: 'Najpierw liczymy dni pozostałe do końca maja, a potem doliczamy dni z czerwca.'
steps:
  - eq: '31 - 22 = 9'
    op: 'Dodajemy $10$ dni z czerwca'
    why: 'Od $22$ do $31$ maja mija $9$ dni. Po $31$ maja zaczyna się nowy miesiąc, a do $10$ czerwca dochodzi jeszcze $10$ dni.'
  - eq: '9 + 10 = 19'
final: '\text{upływa } 19 \text{ dni}'
```

```callout
kind: ciekawostka
title: Czy obóz od 5 do 12 lipca trwa 7, czy 8 dni?
text: 'Zawsze czytaj uważnie, o co pyta zadanie! Od $5$ do $12$ lipca mija **$7$ dób (nocy)** ($12 - 5 = 7$), ale jeśli liczymy wszystkie dni kalendarzowe **włącznie z dniem przyjazdu i wyjazdu** ($5, 6, 7, 8, 9, 10, 11, 12$), obóz obejmuje **$8$ dni** ($12 - 5 + 1 = 8$). Właśnie dlatego biura podróży piszą jasno: „$8$ dni / $7$ noclegów”!'
```

## Poćwicz w praktyce

```match
title: Połącz zapis zegarowy z właściwą liczbą godzin
pairs:
  - { left: '$1\ \text{h}\ 15\ \text{min}$', right: '$1{,}25\ \text{h}$' }
  - { left: '$1\ \text{h}\ 30\ \text{min}$', right: '$1{,}5\ \text{h}$' }
  - { left: '$1\ \text{h}\ 45\ \text{min}$', right: '$1{,}75\ \text{h}$' }
  - { left: '$2\ \text{h}\ 12\ \text{min}$', right: '$2{,}2\ \text{h}$' }
  - { left: '$40\ \text{min}$', right: '$\frac{2}{3}\ \text{h}$' }
  - { left: '$2\ \text{h}\ 6\ \text{min}$', right: '$2{,}1\ \text{h}$' }
```

```flashcards
title: Szybka kontrola zegara i kalendarza
cards:
  - { front: 'Ile minut to $0{,}25\ \text{h}$?', back: '$15\ \text{minut}$ (ćwierć z $60\ \text{min}$).' }
  - { front: 'Ile godzin i minut to $2{,}4\ \text{h}$?', back: '$2\ \text{h}\ 24\ \text{min}$ (bo $0{,}4 \cdot 60 = 24\ \text{min}$, nie $40\ \text{min}$!).' }
  - { front: 'Ile trwa film od $17{:}50$ do $19{:}35$?', back: '$1\ \text{h}\ 45\ \text{min}$ ($10\ \text{min}$ do $18{:}00$ + $1\ \text{h}$ + $35\ \text{min}$).' }
  - { front: 'Ile dni mają razem lipiec i sierpień?', back: '$62\ \text{dni}$ ($31 + 31$).' }
  - { front: 'Czy rok $2028$ jest przestępny?', back: 'Tak, bo $2028$ dzieli się przez $4$ ($28 : 4 = 7$); luty $2028$ ma $29$ dni.' }
  - { front: 'Dziś jest środa. Jaki dzień tygodnia będzie za $16$ dni?', back: 'Piątek ($16 = 2 \cdot 7 + 2$; środa $+ 2$ dni = piątek).' }
```

```reveal
title: Zadanie 1 – pociąg z postojem i zmianą prędkości
prompt: 'Pociąg wyjechał ze stacji A o godzinie $8{:}20$. Najpierw jechał przez $1\ \text{h}\ 15\ \text{min}$ z prędkością $80\ \text{km/h}$, potem zatrzymał się na stacji pośredniej na $15\ \text{min}$, a na koniec jechał przez $1\ \text{h}\ 30\ \text{min}$ z prędkością $100\ \text{km/h}$. a) O której godzinie dotarł do celu? b) Ile kilometrów liczyła cała trasa?'
hint: 'Zamień czasy jazdy na $1{,}25\ \text{h}$ i $1{,}5\ \text{h}$. Pamiętaj, aby do godziny przyjazdu doliczyć $15\ \text{min}$ postoju!'
idea: 'Osobno pilnujemy zegara i kilometrów: postój dokłada czas, ale nie dokłada drogi. Droga w etapie = czas w godzinach $\cdot$ prędkość.'
parts:
  - label: 'a) O której pociąg dotarł do celu?'
    steps:
      - eq: '8{:}20 \xrightarrow{+1\ \text{h}\ 15\ \text{min}} 9{:}35'
        op: 'Doliczamy postój: $15\ \text{min}$'
        why: 'Podczas postoju pociąg nie pokonuje kilometrów, ale czas na zegarze biegnie dalej.'
      - eq: '9{:}35 \xrightarrow{+15\ \text{min}} 9{:}50'
        op: 'Doliczamy drugi etap: $1\ \text{h}\ 30\ \text{min}$'
        why: 'Najpierw pełna godzina (do $10{:}50$), potem $10\ \text{min}$ do $11{:}00$ i pozostałe $20\ \text{min}$ do $11{:}20$.'
      - eq: '9{:}50 \xrightarrow{+1\ \text{h}\ 30\ \text{min}} 11{:}20'
    final: '\text{przyjazd o } 11{:}20'
  - label: 'b) Ile kilometrów liczyła cała trasa?'
    idea: 'Czasy jazdy zamieniamy na godziny: $15\ \text{min}$ to ćwierć godziny, więc $1\ \text{h}\ 15\ \text{min} = 1{,}25\ \text{h}$, a $1\ \text{h}\ 30\ \text{min} = 1{,}5\ \text{h}$. Postój dokłada $0\ \text{km}$, więc trasa to suma dróg z dwóch etapów jazdy.'
    steps:
      - eq: 's = 1{,}25 \cdot 80 + 1{,}5 \cdot 100'
        op: 'Liczymy drogę w każdym etapie'
        why: 'W godzinę pociąg pokonuje $80\ \text{km}$, a w ćwierć godziny – czwartą część tego, $20\ \text{km}$: razem $100\ \text{km}$. Podobnie $1{,}5 \cdot 100 = 100 + 50 = 150$.'
      - eq: 's = 100\ \text{km} + 150\ \text{km} = 250\ \text{km}'
    final: 's = 250\ \text{km}'
```

```reveal
title: Zadanie 2 – spotkanie dwóch piechurów
prompt: 'Z dwóch końców trasy spacerowej o długości $18\ \text{km}$ wyruszyli jednocześnie o $13{:}30$ dwaj znajomi: Bartek idzie z prędkością $5\ \text{km/h}$, a Nina z prędkością $4\ \text{km/h}$. O której godzinie się spotkają i ile kilometrów przejdzie do tego momentu każde z nich?'
hint: 'Narysuj odcinek $18\ \text{km}$ ze strzałkami naprzeciw siebie. O ile kilometrów zbliżają się do siebie w każdą $1\ \text{h}$?'
idea: 'Bartek i Nina idą naprzeciw siebie, więc w każdą godzinę dystans między nimi maleje o sumę ich prędkości – to prędkość zbliżania. Spotkają się, gdy dystans spadnie do zera.'
parts:
  - label: 'a) O której się spotkają?'
    steps:
      - eq: '5\ \text{km/h} + 4\ \text{km/h} = 9\ \text{km/h}'
        op: 'Dzielimy całą trasę ($18\ \text{km}$) przez prędkość zbliżania'
        why: 'Dystans maleje o $9\ \text{km}$ w każdą godzinę. Pytamy, ile razy $9\ \text{km}$ mieści się w $18\ \text{km}$ – tyle godzin minie do spotkania.'
      - eq: '18 : 9 = 2\ \text{h}'
        op: 'Dodajemy $2\ \text{h}$ do godziny startu ($13{:}30$)'
      - eq: '13{:}30 \xrightarrow{+2\ \text{h}} 15{:}30'
    final: '\text{spotkanie o } 15{:}30'
  - label: 'b) Ile kilometrów przejdzie Bartek?'
    idea: 'Do spotkania Bartek idzie $2\ \text{h}$ z prędkością $5\ \text{km/h}$: droga = czas $\cdot$ prędkość.'
    final: 's_B = 2 \cdot 5 = 10\ \text{km}'
  - label: 'c) Ile kilometrów przejdzie Nina?'
    idea: 'Nina idzie tyle samo czasu, $2\ \text{h}$, z prędkością $4\ \text{km/h}$.'
    steps:
      - eq: '2 \cdot 4 = 8\ \text{km}'
        note: 'Sprawdzenie: $10\ \text{km} + 8\ \text{km} = 18\ \text{km}$ – razem przeszli całą trasę, zgadza się!'
    final: 's_N = 8\ \text{km}'
```

```reveal
title: Zadanie 3 – termin zwrotu książki do biblioteki
prompt: 'Kaja wypożyczyła książkę we **wtorek $18$ marca** na dokładnie **$30$ dni**. a) Jakiego dnia kwietnia musi oddać książkę? b) Jaki to będzie dzień tygodnia?'
hint: 'Marzec ma $31$ dni! Policz najpierw, ile dni upłynie od $18$ marca do końca marca ($31 - 18$), a resztę z $30$ dni odlicz w kwietniu. Dla dnia tygodnia podziel $30$ przez $7$ z resztą.'
parts:
  - label: 'a) Jakiego dnia kwietnia?'
    idea: 'Marzec ma $31$ dni. Liczymy, ile z $30$ dni wypożyczenia przypada jeszcze na marzec, a resztę odliczamy w kwietniu.'
    steps:
      - eq: '31 - 18 = 13'
        op: 'Odejmujemy $13$ dni od całego terminu ($30$ dni)'
        why: 'Od $18$ do $31$ marca mija $13$ dni. Pozostałe dni liczymy w kwietniu od jego początku, więc wynik od razu wskazuje dzień miesiąca.'
      - eq: '30 - 13 = 17'
    final: '\text{zwrot: } 17 \text{ kwietnia}'
  - label: 'b) Jaki to dzień tygodnia?'
    idea: 'Co $7$ dni wraca ten sam dzień tygodnia, więc pełne tygodnie pomijamy – o przesunięciu od wtorku decyduje tylko reszta z dzielenia $30$ przez $7$.'
    steps:
      - eq: '30 = 4 \cdot 7 + 2'
        note: 'Reszta wynosi **$2$** dni. Przesuwamy się od wtorku o $2$ dni: środa ($1$), **czwartek ($2$)**.'
    final: '\text{17 kwietnia to czwartek}'
result: 'Książkę trzeba zwrócić w **czwartek $17$ kwietnia**.'
```

## Sprawdź się

```quiz
title: Podróże, zegar i kalendarz
questions:
  - question: 'Ile kilometrów przejedzie samochód w czasie $1\ \text{h}\ 15\ \text{min}$, jadąc ze stałą prędkością $64\ \text{km/h}$?'
    options:
      - text: '$80\ \text{km}$'
        correct: true
      - text: '$73{,}6\ \text{km}$'
        feedback: 'Pułapka zegarowa! Użyto $1{,}15\ \text{h}$ zamiast $1{,}25\ \text{h}$. Kwadrans to $\frac{1}{4} = 0{,}25\ \text{h}$!'
      - text: '$96\ \text{km}$'
        feedback: '$96\ \text{km}$ to droga w $1{,}5\ \text{h}$ ($1\ \text{h}\ 30\ \text{min}$), a tutaj jest $1\ \text{h}\ 15\ \text{min}$.'
      - text: '$79\ \text{km}$'
        feedback: 'W $15\ \text{min}$ (ćwierć godziny) samochód przejedzie $64 : 4 = 16\ \text{km}$, więc $64 + 16 = 80\ \text{km}$.'
    explanation: |
      Zamieniamy czas na godziny ($15\ \text{min}$ to ćwierć godziny):

      $$
      1\ \text{h}\ 15\ \text{min} = 1{,}25\ \text{h}
      $$

      Obliczamy przejechaną drogę ($64\ \text{km}$ w godzinę oraz $16\ \text{km}$ w kwadrans):

      $$
      s = 64 \cdot 1{,}25
      $$

      $$
      s = 64 + 16 = 80\ \text{km}
      $$
  - question: 'Trening rozpoczął się o $16{:}40$ i trwał $1\ \text{h}\ 35\ \text{min}$. O której godzinie się skończył?'
    options:
      - text: '$18{:}15$'
        correct: true
      - text: '$17{:}75$'
        feedback: 'Godzina ma tylko $60$ minut! $75\ \text{min} = 1\ \text{h}\ 15\ \text{min}$, więc wychodzi $18{:}15$.'
      - text: '$18{:}05$'
        feedback: 'Sprawdź skoki: $16{:}40 + 1\ \text{h} = 17{:}40$; do $18{:}00$ jest $20\ \text{min}$, zostaje jeszcze $15\ \text{min} \to 18{:}15$.'
      - text: '$18{:}25$'
        feedback: 'Od $17{:}40$ dodajemy $35\ \text{min}$: $20\ \text{min}$ daje $18{:}00$, i pozostaje $15\ \text{min}$ ($35 - 20 = 15$).'
    explanation: |
      Dodajemy czas skokami przez pełną godzinę:

      $$
      16{:}40 \xrightarrow{+1\ \text{h}} 17{:}40
      $$

      Z $35\ \text{min}$ najpierw doskakujemy $20\ \text{min}$ do $18{:}00$, a potem dodajemy pozostałe $15\ \text{min}$:

      $$
      17{:}40 \xrightarrow{+20\ \text{min}} 18{:}00
      $$

      $$
      18{:}00 \xrightarrow{+15\ \text{min}} 18{:}15
      $$
  - question: 'Dwa miasta dzieli $210\ \text{km}$. O godzinie $11{:}00$ wyruszają naprzeciw siebie dwa pociągi: pierwszy jedzie $80\ \text{km/h}$, a drugi $60\ \text{km/h}$. O której godzinie się miną?'
    options:
      - text: '$12{:}30$'
        correct: true
      - text: '$12{:}50$'
        feedback: 'Czas to $210 : 140 = 1{,}5\ \text{h}$, a $0{,}5\ \text{h}$ to $30\ \text{min}$ (nie $50\ \text{min}$!).'
      - text: '$13{:}00$'
        feedback: 'W $2\ \text{h}$ pociągi przejechałyby razem $2 \cdot 140 = 280\ \text{km}$ – za dużo!'
      - text: '$12{:}00$'
        feedback: 'W $1\ \text{h}$ zbliżą się tylko o $80 + 60 = 140\ \text{km}$, a muszą pokonać $210\ \text{km}$.'
    explanation: |
      Najpierw obliczamy prędkość zbliżania pociągów:

      $$
      80 + 60 = 140\ \text{km/h}
      $$

      Dzielimy odległość przez prędkość zbliżania:

      $$
      t = 210 : 140 = 1{,}5\ \text{h}
      $$

      Ponieważ $1{,}5\ \text{h}$ to $1\ \text{h}\ 30\ \text{min}$, doliczamy ten czas do godziny startu:

      $$
      11{:}00 \xrightarrow{+1\ \text{h}\ 30\ \text{min}} 12{:}30
      $$
  - question: 'Ile godzin i minut oznacza zapis $2{,}2\ \text{h}$?'
    options:
      - text: '$2\ \text{h}\ 12\ \text{min}$'
        correct: true
      - text: '$2\ \text{h}\ 20\ \text{min}$'
        feedback: 'Uwaga! Jedna dziesiąta godziny to $6\ \text{min}$, więc $0{,}2\ \text{h} = 0{,}2 \cdot 60\ \text{min} = 12\ \text{min}$!'
      - text: '$2\ \text{h}\ 2\ \text{min}$'
        feedback: 'Pomnóż część dziesiętną przez $60$: $0{,}2 \cdot 60 = 12\ \text{min}$.'
      - text: '$2\ \text{h}\ 30\ \text{min}$'
        feedback: '$2\ \text{h}\ 30\ \text{min}$ to $2{,}5\ \text{h}$.'
    explanation: |
      Część dziesiętną godziny mnożymy przez $60$:

      $$
      0{,}2 \cdot 60\ \text{min} = 12\ \text{min}
      $$

      Łączymy pełne godziny z minutami:

      $$
      2{,}2\ \text{h} = 2\ \text{h}\ 12\ \text{min}
      $$
  - question: 'Jeśli $1$ września wypada w piątek, to w jaki dzień tygodnia wypadnie $23$ września tego samego roku?'
    options:
      - text: 'W sobotę'
        correct: true
      - text: 'W niedzielę'
        feedback: 'Od $1$ do $23$ września mijają $23 - 1 = 22$ dni (nie $23$!). Ponieważ $22 = 3 \cdot 7 + 1$, przesuwamy się o $1$ dzień.'
      - text: 'W piątek'
        feedback: 'W piątek wypadnie $22$ września ($1 + 21 = 22$), więc $23$ września to sobota!'
      - text: 'W czwartek'
        feedback: 'Dodajemy $1$ dzień do piątku, nie odejmujemy.'
    explanation: |
      Liczymy, ile dni upływa od $1$ do $23$ września:

      $$
      23 - 1 = 22
      $$

      Dzielimy liczbę dni przez $7$ z resztą:

      $$
      22 = 3 \cdot 7 + 1
      $$

      Reszta wynosi $1$, więc przesuwamy się o jeden dzień za piątek – wypada **sobota**.
```

## Podsumowanie

- **Godzina ma $60$ minut**, dlatego $1\ \text{h}\ 15\ \text{min} = 1{,}25\ \text{h}$, $1\ \text{h}\ 30\ \text{min} = 1{,}5\ \text{h}$, $1\ \text{h}\ 45\ \text{min} = 1{,}75\ \text{h}$, a przy $20\ \text{min}$ lub $40\ \text{min}$ najwygodniej używać ułamków zwykłych $\frac{1}{3}\ \text{h}$ i $\frac{2}{3}\ \text{h}$.
- W zadaniach z **postojami, zmianą prędkości i spotkaniami** najpierw narysuj prosty schemat odcinkowy – przy spotkaniu z przeciwnych kierunków prędkości zbliżania się **dodają**.
- Czas między godzinami licz bezpiecznie **skokami do pełnej godziny**.
- Dzień tygodnia za $n$ dni wyznaczasz dzięki **reszcie z dzielenia przez $7$**, a przy liczeniu dat między miesiącami pamiętaj o dokładnej liczbie dni każdego miesiąca i o latach przestępnych.
