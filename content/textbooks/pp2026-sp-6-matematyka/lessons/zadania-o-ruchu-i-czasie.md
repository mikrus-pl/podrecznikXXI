---
title: "Podróże, postoje, zegar i kalendarz"
requirements: ["kl4-6.2.8", "kl4-6.2.9", "kl4-6.2.12", "kl4-6.6.1.a"]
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

Bo **zegar NIE działa w systemie dziesiętnym**! Złotówka ma $100$ groszy, metr ma $100$ centymetrów, ale **godzina ma $60$ minut**! Dlatego kwadrans ($15\ \text{min}$) to ćwierć godziny ($\frac{1}{4} = 0{,}25$), a nie $0{,}15$:
$$1\ \text{h}\ 15\ \text{min} = 1{,}25\ \text{h}, \quad \text{więc} \quad 1{,}25 \cdot 80 = 100\ \text{km}!$$

```callout
kind: uwaga
title: Najważniejsza pułapka zegarowa klasy VI!
text: |-
  Nigdy nie przepisuj minut wprost po przecinku jako części godziny!
  - **$1\ \text{h}\ 15\ \text{min} = 1{,}25\ \text{h}$** (a NIE $1{,}15\ \text{h}$!)
  - **$1\ \text{h}\ 30\ \text{min} = 1{,}5\ \text{h}$** (a NIE $1{,}30\ \text{h}$!)
  - **$1\ \text{h}\ 45\ \text{min} = 1{,}75\ \text{h}$** (a NIE $1{,}45\ \text{h}$!)

  Aby zamienić minuty na godziny, zawsze **dzielisz liczbę minut przez $60$**. Aby zamienić ułamek godziny na minuty, **mnożysz przez $60$** (np. $0{,}4\ \text{h} = 0{,}4 \cdot 60\ \text{min} = 24\ \text{min}$).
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

Ile trwa podróż pociągiem, który odjeżdża o **$13{:}45$** i przyjeżdża na stację końcową o **$16{:}20$**? Najbezpieczniej skakać po osi czasu do pełnych godzin:
- od $13{:}45$ do $14{:}00$ $\to$ **$15\ \text{min}$**,
- od $14{:}00$ do $16{:}00$ $\to$ **$2\ \text{h}$**,
- od $16{:}00$ do $16{:}20$ $\to$ **$20\ \text{min}$**.
Łącznie: $2\ \text{h} + 15\ \text{min} + 20\ \text{min} = \mathbf{2\ \text{h}\ 35\ \text{min}}$!

## Podróże z postojem, zmianą prędkości i spotkania – siła prostego rysunku

Kiedy w zadaniu pojawia się przerwa na lody, zmiana tempa albo dwie osoby jadące naprzeciw siebie, nie trzymaj wszystkiego w głowie! Zrób w zeszycie **prosty schemat odcinkowy** – dwie kreski i strzałki potrafią zamienić trudne zadanie w banalne.

### Przykład 1: Wycieczka rowerowa z postojem i zmianą prędkości

Ola wyruszyła rowerem o **$9{:}00$**. Najpierw jechała $1\ \text{h}\ 30\ \text{min}$ z prędkością $16\ \text{km/h}$, potem odpoczywała przez $20\ \text{min}$, a ostatni etap jechała przez $40\ \text{min}$ z prędkością $15\ \text{km/h}$. O której godzinie dojechała do celu i jaką całą trasę przejechała?

Rozpiszmy to na prosty ciąg etapów (jak na osi czasu):
1. **Etap 1 ($9{:}00 \to 10{:}30$):** czas $1{,}5\ \text{h}$, droga $1{,}5 \cdot 16 = \mathbf{24\ \text{km}}$.
2. **Postój ($10{:}30 \to 10{:}50$):** czas $20\ \text{min}$, droga **$0\ \text{km}$** (podczas postoju czas płynie, ale nie przybywa kilometrów!).
3. **Etap 2 ($10{:}50 \to 11{:}30$):** czas $40\ \text{min} = \frac{40}{60}\ \text{h} = \frac{2}{3}\ \text{h}$, droga $\frac{2}{3} \cdot 15 = \mathbf{10\ \text{km}}$.

**Odpowiedź:** Ola dotarła do celu o **$11{:}30$** (cała wyprawa trwała $2\ \text{h}\ 30\ \text{min}$) i przejechała $24 + 10 = \mathbf{34\ \text{km}}$.

### Przykład 2: Spotkanie w drodze

Między dwoma schroniskami A i B jest **$36\ \text{km}$**. O godzinie **$10{:}00$** wyruszają naprzeciw siebie dwaj rowerzyści: Leon z A z prędkością $14\ \text{km/h}$ i Kaja z B z prędkością $10\ \text{km/h}$. O której godzinie i w jakiej odległości od A się spotkają?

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
    text: 'Czas do spotkania: $t = 36 : 24 = \frac{3}{2} = 1{,}5\ \text{h} = \mathbf{1\ \text{h}\ 30\ \text{min}}$. Spotkają się więc o $10{:}00 + 1\ \text{h}\ 30\ \text{min} = \mathbf{11{:}30}$!'
  - icon: '📍'
    title: 'Krok 4: Oblicz miejsce spotkania i sprawdź sumę dróg!'
    text: 'Leon przejedzie od A: $1{,}5 \cdot 14 = \mathbf{21\ \text{km}}$. *Sprawdzenie:* Kaja przejedzie od B: $1{,}5 \cdot 10 = 15\ \text{km}$, a $21 + 15 = 36\ \text{km}$ – wynik pewny na $100\%$!'
done: Rysunek i prędkość zbliżania działają jak zegarek!
```

## Obliczenia kalendarzowe – miesiące, tygodnie i lata przestępne

W zadaniach z życia często planujesz terminy wyjazdów, zwrotu książki albo urodzin. Przypomnij sobie trzy pewne zasady kalendarza:

1. **Ile dni mają miesiące?** (możesz liczyć na kostkach zaciśniętych pięści):
   - **$31$ dni:** styczeń, marzec, maj, lipiec, sierpień, październik, grudzień (zauważ, że lipiec i sierpień – oba miesiące wakacji – mają po $31$ dni z rzędu!).
   - **$30$ dni:** kwiecień, czerwiec, wrzesień, listopad.
   - **Luty:** $28$ dni w roku zwykłym ($365$ dni), a **$29$ dni w roku przestępnym** ($366$ dni). Rokiem przestępnym jest rok podzielny przez $4$ (np. $2024$, $2028$, $2032$), z wyjątkiem pełnych stuleci niepodzielnych przez $400$ (np. $1900$ nie był przestępny, ale $2000$ już tak).

2. **Dzień tygodnia za $n$ dni – dzielenie z resztą przez $7$!**
   Ponieważ tydzień ma $7$ dni, za $7$, $14$, $21$ czy $28$ dni będzie **dokładnie ten sam dzień tygodnia**! Liczy się tylko **reszta z dzielenia przez $7$**.
   - *Przykład:* $1$ czerwca to poniedziałek. W jaki dzień tygodnia wypadnie $25$ czerwca?
   - Od $1$ do $25$ czerwca mijają $25 - 1 = 24$ dni.
   - Dzielimy przez $7$: $24 = 3 \cdot 7 + \mathbf{3}$ (reszta $3$).
   - Przesuwamy się od poniedziałku o $3$ dni: wtorek ($1$), środa ($2$), **czwartek ($3$)**!

3. **Liczba dni na przełomie miesięcy:**
   Ile dni upływa od $22$ maja do $10$ czerwca? Maj ma $31$ dni, więc w maju zostaje $31 - 22 = 9$ dni, plus $10$ dni czerwca = **$19$ dni**!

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
answer: |-
  - **Etap 1:** $8{:}20 \xrightarrow{+1\text{ h }15\text{ min}} 9{:}35$; droga: $1{,}25 \cdot 80 = \mathbf{100\ \text{km}}$.
  - **Postój:** $9{:}35 \xrightarrow{+15\text{ min}} 9{:}50$; droga: $0\ \text{km}$.
  - **Etap 2:** $9{:}50 \xrightarrow{+1\text{ h }30\text{ min}} \mathbf{11{:}20}$; droga: $1{,}5 \cdot 100 = \mathbf{150\ \text{km}}$.

  **Odpowiedź:** a) Pociąg dotarł do celu o **$11{:}20$**. b) Cała trasa liczyła $100 + 150 = \mathbf{250\ \text{km}}$.
```

```reveal
title: Zadanie 2 – spotkanie dwóch piechurów
prompt: 'Z dwóch końców trasy spacerowej o długości $18\ \text{km}$ wyruszyli jednocześnie o $13{:}30$ dwaj znajomi: Bartek idzie z prędkością $5\ \text{km/h}$, a Nina z prędkością $4\ \text{km/h}$. O której godzinie się spotkają i ile kilometrów przejdzie do tego momentu każde z nich?'
hint: 'Narysuj odcinek $18\ \text{km}$ ze strzałkami naprzeciw siebie. O ile kilometrów zbliżają się do siebie w każdą $1\ \text{h}$?'
answer: |-
  - Prędkość zbliżania: $5 + 4 = 9\ \text{km/h}$.
  - Czas do spotkania: $18 : 9 = \mathbf{2\ \text{h}}$.
  - Godzina spotkania: $13{:}30 + 2\ \text{h} = \mathbf{15{:}30}$.
  - Droga Bartka: $2 \cdot 5 = \mathbf{10\ \text{km}}$. Droga Niny: $2 \cdot 4 = \mathbf{8\ \text{km}}$ ($10 + 8 = 18\ \text{km}$ – zgadza się!).
```

```reveal
title: Zadanie 3 – termin zwrotu książki do biblioteki
prompt: 'Kaja wypożyczyła książkę w **wtorek $18$ marca** na dokładnie **$30$ dni**. a) Jakiego dnia kwietnia musi oddać książkę? b) Jaki to będzie dzień tygodnia?'
hint: 'Marzec ma $31$ dni! Policz najpierw, ile dni upłynie od $18$ marca do końca marca ($31 - 18$), a resztę z $30$ dni odlicz w kwietniu. Dla dnia tygodnia podziel $30$ przez $7$ z resztą.'
answer: |-
  - a) Od $18$ marca do $31$ marca mija $31 - 18 = 13$ dni. Pozostaje $30 - 13 = \mathbf{17}$ dni w kwietniu. Książkę trzeba oddać **$17$ kwietnia**.
  - b) Dzielimy $30$ przez $7$: $30 = 4 \cdot 7 + \mathbf{2}$ (reszta $2$). Przesuwamy się od wtorku o $2$ dni: środa ($1$), **czwartek ($2$)**.

  **Odpowiedź:** Książkę trzeba zwrócić w **czwartek $17$ kwietnia**.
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
    explanation: '$1\ \text{h}\ 15\ \text{min} = 1{,}25\ \text{h}$, więc $s = 64 \cdot 1{,}25 = 64 + 16 = 80\ \text{km}$.'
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
    explanation: '$16{:}40 + 1\ \text{h} = 17{:}40$, plus $20\ \text{min}$ to $18{:}00$, plus pozostałe $15\ \text{min}$ daje $18{:}15$.'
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
    explanation: 'Prędkość zbliżania to $80 + 60 = 140\ \text{km/h}$. Czas: $210 : 140 = 1{,}5\ \text{h} = 1\ \text{h}\ 30\ \text{min}$. $11{:}00 + 1\ \text{h}\ 30\ \text{min} = 12{:}30$.'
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
    explanation: '$0{,}2\ \text{h} = 0{,}2 \cdot 60\ \text{min} = 12\ \text{min}$, więc $2{,}2\ \text{h} = 2\ \text{h}\ 12\ \text{min}$.'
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
    explanation: 'Mija $23 - 1 = 22$ dni. $22 = 3 \cdot 7 + 1$, więc piątek $+ 1$ dzień = sobota.'
```

## Podsumowanie

- **Godzina ma $60$ minut**, dlatego $1\ \text{h}\ 15\ \text{min} = 1{,}25\ \text{h}$, $1\ \text{h}\ 30\ \text{min} = 1{,}5\ \text{h}$, $1\ \text{h}\ 45\ \text{min} = 1{,}75\ \text{h}$, a przy $20\ \text{min}$ lub $40\ \text{min}$ najwygodniej używać ułamków zwykłych $\frac{1}{3}\ \text{h}$ i $\frac{2}{3}\ \text{h}$.
- W zadaniach z **postojami, zmianą prędkości i spotkaniami** najpierw narysuj prosty schemat odcinkowy – przy spotkaniu z przeciwnych kierunków prędkości zbliżania się **dodają**.
- Czas między godzinami licz bezpiecznie **skokami do pełnej godziny**.
- Dzień tygodnia za $n$ dni wyznaczasz dzięki **reszcie z dzielenia przez $7$**, a przy liczeniu dat między miesiącami pamiętaj o dokładnej liczbie dni każdego miesiąca i o latach przestępnych.
