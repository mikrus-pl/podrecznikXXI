---
title: 'Obliczenia zegarowe: godziny, minuty, sekundy'
requirements: ["kl4-6.2.9"]
minutes: 45
status: szkic
goals:
  - obliczysz czas trwania wydarzenia metodą „skoku do pełnej godziny”,
  - wyznaczysz godzinę zakończenia lub rozpoczęcia wydarzenia, także przez północ,
  - zamienisz godziny na minuty oraz minuty na sekundy (i odwrotnie),
  - porównasz czasy zapisane w różnych jednostkach.
keywords: [obliczenia zegarowe, czas trwania, skok do pełnej godziny, godziny, minuty, sekundy, północ]
---

## Dlaczego w czasie nie działa zwykłe odejmowanie?

Filip i Hania idą do kina. Film zaczyna się o **14:40**, a napisy końcowe pojawiają się o **16:15**. Filip próbuje policzyć długość filmu w głowie jak zwykłe liczby: „1615 minus 1440 to 175… czy film trwał godzinę i 75 minut?!”.

Oczywiście nie! Godzina nie ma 100 minut, tylko **60 minut**. Dlatego w obliczeniach zegarowych nie możemy traktować godziny i minut jak zwykłych liczb dziesiętnych. Na szczęście istnieje bardzo prosty sposób, dzięki któremu prawie nigdy się nie pomylisz.

## Sztuczka „skoku do pełnej godziny”

Wyobraź sobie oś czasu z zaznaczonymi pełnymi godzinami: **14:00**, **15:00**, **16:00**, **17:00**. Zamiast męczyć się z pożyczaniem minut, po prostu **doskakujesz do najbliższej pełnej godziny**, potem liczysz pełne godziny, a na końcu dodajesz brakujące minuty!

```scene
model: matematyka/zegar-skoki
title: Skoki do pełnej godziny
caption: Suwak „Skoki” odsłania kolejne skoki, a zegar pokazuje, gdzie właśnie jesteśmy. Trójkąty pod osią (start i koniec) możesz przeciągać.
height: 440
params: { tryb: czas, przyklad: film, etap: 3 }
controls:
  - id: przyklad
    label: Przykład
    type: choice
    value: film
    options: [{ value: film, label: film }, { value: trening, label: trening }, { value: mecz, label: mecz }, { value: nocny, label: nocny pociąg }]
  - { id: etap, label: Skoki, type: slider, min: 0, max: 3, step: 1, value: 3 }
steps:
  - title: Start i koniec
    text: 'Film zaczyna się o **14:40**, a kończy o **16:15**. Na osi zaznaczone są pełne godziny.'
    state: { przyklad: film, etap: 0 }
  - title: Skok do pełnej godziny
    text: 'Od 14:40 do 15:00 brakuje $60 - 40 = 20$ minut. Długa wskazówka dochodzi do dwunastki.'
    focus: skok-do-pelnej
    state: { przyklad: film, etap: 1 }
  - title: Pełne godziny
    text: 'Od 15:00 do 16:00 mija dokładnie **1 godzina** – długa wskazówka robi całe okrążenie.'
    focus: pelne-godziny
    state: { przyklad: film, etap: 2 }
  - title: Ogonek minut
    text: 'Od 16:00 do 16:15 – jeszcze **15 minut**. Razem: $1\text{ h} + (20 + 15)\text{ min} = 1\text{ h } 35\text{ min}$.'
    focus: wynik
    state: { przyklad: film, etap: 3 }
  - title: Do przodu
    text: 'Trening od 16:35 trwa 1 h 45 min. Skoki: 25 min do 17:00, 1 h do 18:00 i 20 min – koniec o **18:20**.'
    state: { przyklad: trening, etap: 3 }
  - title: Do tyłu
    text: 'Mecz o 18:10, dojście 35 minut. Cofamy się: 10 minut do 18:00, potem jeszcze 25 minut – wyjście o **17:35**.'
    state: { przyklad: mecz, etap: 2 }
  - title: Przez północ
    text: 'Pociąg rusza o 22:45 i jedzie 3 h 30 min. Po 24:00 zegar zaczyna od 0:00 – przyjazd o **2:15** w nocy.'
    state: { przyklad: nocny, etap: 3 }
parts:
  - id: start
    name: Start
    text: Początek wydarzenia. Przeciągnij trójkąt, żeby zmienić godzinę (co 5 minut).
  - id: koniec
    name: Koniec
    text: Koniec wydarzenia. Też możesz go przeciągać.
  - id: skok-do-pelnej
    name: Skok do pełnej godziny
    text: 'Najpierw doskakujemy do najbliższej pełnej godziny: tyle minut, ile brakuje do 60.'
  - id: pelne-godziny
    name: Pełne godziny
    text: Potem liczymy całe godziny – to najłatwiejsza część.
  - id: ogonek
    name: Ogonek minut
    text: Na końcu minuty za ostatnią pełną godziną.
  - id: zegar
    name: Zegar
    text: Pokazuje godzinę po kolejnych skokach – przy skoku o pełną godzinę długa wskazówka robi całe okrążenie.
  - id: wynik
    name: Suma skoków
    text: 'Godziny dodajemy osobno, minuty osobno. Gdy minut jest 60 lub więcej, zamieniamy 60 min na 1 h.'
```

```steps
title: 'Ile trwa film od 14:40 do 16:15?'
steps:
  - icon: 🦘
    text: '**Krok 1 (skok do pełnej godziny):** Od **14:40** do **15:00** brakuje $60 - 40 = \mathbf{20\text{ minut}}$.'
  - icon: ⏰
    text: '**Krok 2 (pełne godziny):** Od **15:00** do **16:00** mija dokładnie **1 godzina**.'
  - icon: 🏁
    text: '**Krok 3 (ogonek za pełną godziną):** Od **16:00** do **16:15** mija **15 minut**.'
  - title: Sumujemy skoki!
    text: 'Dodajemy osobno godziny i osobno minuty: $1\text{ h} + (20\text{ min} + 15\text{ min}) = \mathbf{1\text{ h } 35\text{ min}}$. Film trwał 1 godzinę i 35 minut!'
```

```callout
kind: uwaga
title: Co zrobić, gdy suma minut przekroczy 60?
text: 'Jeśli po zsumowaniu skoków wyjdzie na przykład **1 h 75 min**, rozbij $75\text{ min}$ na $60\text{ min} + 15\text{ min}$ (czyli $1\text{ h } 15\text{ min}$). Po dołożeniu tej dodatkowej godziny otrzymujesz **$2\text{ h } 15\text{ min}$**.'
```

## Dodawanie czasu i cofanie się w czasie

Tą samą metodą skoków łatwo sprawdzisz, **o której godzinie coś się skończy** albo **o której trzeba wyjść z domu**, żeby zdążyć na czas.

**Przykład 1 (do przodu):** Trening piłki nożnej u trenera Piotra zaczyna się o **16:35** i trwa **1 godzinę i 45 minut**. O której godzinie się skończy?

```derivation
title: 'Przykład 1 – Dodawanie czasu metodą skoków (16:35 + 1 h 45 min)'
intro: 'Najpierw dodajemy pełną godzinę, a potem rozbijamy $45$ minut na dwa wygodne skoki przez godzinę $18:00$.'
steps:
  - label: 'Krok 1 – Dodajemy pełną godzinę'
    eq: '16{:}35 \xrightarrow{+1\text{ h}} 17{:}35'
    op: 'Doskakujemy od $17{:}35$ do najbliższej pełnej godziny ($18{:}00$)'
    why: 'Łatwiej przejść przez okrągłą godzinę $18{:}00$, niż dodawać $45$ minut bezpośrednio do $35$.'
  - label: 'Krok 2 – Skok do pełnej godziny 18:00'
    eq: '17{:}35 \xrightarrow{+25\text{ min}} 18{:}00'
    note: 'Do pełnej godziny brakowało $60 - 35 = 25$ minut.'
    op: 'Sprawdzamy, ile minut z $45$ jeszcze zostało'
    why: 'Z zaplanowanych $45\text{ min}$ zużyliśmy już $25\text{ min}$, więc resztę doliczymy po $18{:}00$.'
  - label: 'Krok 3 – Obliczamy pozostałe minuty'
    eq: '45\text{ min} - 25\text{ min} = 20\text{ min}'
    op: 'Przesuwamy zegar od $18{:}00$ o pozostałe $20$ minut'
    why: 'Dodawanie minut do pełnej godziny od razu daje końcowy czas.'
  - label: 'Krok 4 – Końcowy skok po pełnej godzinie'
    eq: '18{:}00 \xrightarrow{+20\text{ min}} 18{:}20'
result: 'Trening skończy się dokładnie o **18:20**.'
```

**Przykład 2 (do tyłu):** Mecz rozpoczyna się o **18:10**, a dojście na boisko zajmuje **35 minut**. O której najpóźniej trzeba wyjść z domu?

```steps
title: 'Cofamy czas od 18:10 o 35 minut'
steps:
  - icon: ⏪
    text: 'Cofamy się od **18:10** do pełnej godziny **18:00** – zużyliśmy **10 minut**.'
  - icon: ➖
    text: 'Z 35 minut zostało jeszcze do cofnięcia $35 - 10 = \mathbf{25\text{ minut}}$.'
  - title: Cofamy z pełnej godziny
    text: 'Od pełnej godziny 18:00 (czyli 17 godzin i 60 minut) cofamy 25 minut: $60 - 25 = 35$. Trzeba wyjść najpóźniej o **17:35**!'
```

Sprawdź w drugą stronę: od 17:35 do 18:00 jest 25 minut, i jeszcze 10 minut do 18:10 – razem dokładnie 35 minut!

## Co się dzieje, gdy przechodzimy przez północ?

Nocny pociąg rusza o **22:45** i jedzie **3 godziny i 30 minut**. O której dotrze na miejsce?

Gdy mijamy **24:00**, zegar zeruje się na **0:00** i zaczyna się nowy dzień! Znowu ratuje nas skok do pełnej godziny – tym razem z przystankiem o północy:

```derivation
title: 'Przykład – Podróż przez północ (22:45 + 3 h 30 min)'
intro: 'Najpierw sprawdzamy, ile czasu upływa do północy ($24{:}00$), a resztę podróży liczymy już od $0{:}00$.'
steps:
  - label: 'Krok 1 – Skok do pełnej godziny 23:00'
    eq: '22{:}45 \xrightarrow{+15\text{ min}} 23{:}00'
    op: 'Dodajemy pełną godzinę do północy ($24{:}00$)'
    why: 'Północ to granica nowego dnia – łatwo od niej zacząć liczenie od zera.'
  - label: 'Krok 2 – Dojście do północy'
    eq: '23{:}00 \xrightarrow{+1\text{ h}} 24{:}00'
    note: 'Razem do północy minęło $1\text{ h } 15\text{ min}$.'
    op: 'Odejmujemy ten czas od całej długości podróży ($3\text{ h } 30\text{ min}$)'
    why: 'Chcemy sprawdzić, ile czasu pociąg będzie jechał już po północy (od $0{:}00$).'
  - label: 'Krok 3 – Ile czasu zostało na nowy dzień?'
    eq: '3\text{ h } 30\text{ min} - 1\text{ h } 15\text{ min} = 2\text{ h } 15\text{ min}'
    op: 'Doliczamy ten czas od $0{:}00$'
    why: 'Od północy ($0{:}00$) dodanie $2\text{ h } 15\text{ min}$ od razu daje godzinę przyjazdu.'
  - label: 'Krok 4 – Godzina przyjazdu w nowym dniu'
    eq: '0{:}00 \xrightarrow{+2\text{ h } 15\text{ min}} 2{:}15'
result: 'Pociąg dotrze na miejsce o **2:15** w nocy!'
```

## Zamiana i porównywanie jednostek czasu

Na zawodach biegowych stoper czasem pokazuje wynik w samych sekundach (np. **105 s**), a czasem w minutach i sekundach (np. **1 min 48 s**). Żeby bezbłędnie porównać takie czasy albo zamienić większe liczby minut i sekund, sprowadzamy je do **tej samej jednostki** i szukamy pełnych „sześćdziesiątek”:

```derivation
title: 'Przykłady – Zamiana minut i sekund krok po kroku'
intro: 'Pamiętaj, że $1\text{ h} = 60\text{ min}$ oraz $1\text{ min} = 60\text{ s}$.'
steps:
  - label: 'Przykład 1 – Porównanie 105 s oraz 1 min 48 s'
    text: 'Zamieniamy $1\text{ min } 48\text{ s}$ na sekundy:'
    eq: '1\text{ min } 48\text{ s} = 60\text{ s} + 48\text{ s}'
    op: 'Dodajemy sekundy i porównujemy ze $105\text{ s}$'
    why: 'W tej samej jednostce (sekundach) od razu widać, który bieg był szybszy.'
  - eq: '60\text{ s} + 48\text{ s} = 108\text{ s}'
    note: 'Ponieważ $105\text{ s} < 108\text{ s}$, osoba z wynikiem **$105\text{ s}$** pobiegła o $3$ sekundy szybciej!'
    op: 'Teraz zamieńmy $150\text{ min}$ na godziny i minuty'
    why: 'Szukamy największej wielokrotności liczby $60$ mieszczącej się w $150$ ($2 \cdot 60 = 120$).'
  - label: 'Przykład 2 – Zamiana 150 min na godziny i minuty'
    eq: '150\text{ min} = 120\text{ min} + 30\text{ min}'
    op: 'Zamieniamy $120\text{ min}$ na pełne godziny ($2\text{ h}$)'
    why: 'Dwie godziny to dokładnie $2 \cdot 60 = 120$ minut.'
  - eq: '150\text{ min} = 2\text{ h } 30\text{ min}'
    op: 'Tak samo zamieńmy $200\text{ s}$ na minuty i sekundy'
    why: 'W liczbie $200$ mieszczą się trzy pełne sześćdziesiątki ($3 \cdot 60 = 180$).'
  - label: 'Przykład 3 – Zamiana 200 s na minuty i sekundy'
    eq: '200\text{ s} = 180\text{ s} + 20\text{ s}'
    op: 'Zamieniamy $180\text{ s}$ na $3$ pełne minuty'
    why: 'Trzy minuty to $3 \cdot 60 = 180$ sekund, a pozostałe $20\text{ s}$ dopisujemy osobno.'
  - eq: '200\text{ s} = 3\text{ min } 20\text{ s}'
result: 'Mamy $1\text{ min } 48\text{ s} = \mathbf{108\text{ s}}$, $150\text{ min} = \mathbf{2\text{ h } 30\text{ min}}$ oraz $200\text{ s} = \mathbf{3\text{ min } 20\text{ s}}$.'
```

```callout
kind: zapamietaj
title: Wielokrotności liczby 60, które warto znać na pamięć
text: '$1 \cdot 60 = 60$ · $2 \cdot 60 = 120$ · $3 \cdot 60 = 180$ · $4 \cdot 60 = 240$ · $5 \cdot 60 = 300$. Dzięki nim w sekundę zamienisz minuty na godziny i sekundy na minuty!'
```

## Twoja kolej

Wyobraź sobie tarczę jednej godziny rozprostowaną w oś minut od **0** do **60**. Zaznacz właściwy punkt!

```numberline
title: Oś minut jednej godziny
task: 'Zaznacz na osi, ile minut oznacza 3 kwadranse.'
min: 0
max: 60
subdivisions: 1
target: 45
tolerance: 0.5
```

```match
title: Połącz równe odcinki czasu
pairs:
  - { left: '1 h 20 min', right: '80 min' }
  - { left: '100 min', right: '1 h 40 min' }
  - { left: '2 min 15 s', right: '135 s' }
  - { left: 'półtorej godziny', right: '90 min' }
  - { left: '3 min 10 s', right: '190 s' }
```

```order
title: Kto dobiegł najszybciej?
task: 'Ułóż czasy biegu na 600 metrów od najkrótszego (zwycięzcy) do najdłuższego.'
items:
  - '95 s'
  - '1 min 40 s'
  - '2 min 5 s'
  - '130 s'
  - '2 min 15 s'
```

```reveal
title: Zadanie 1 – skok do pełnej godziny
prompt: 'Warsztaty plastyczne zaczęły się o 10:25, a zakończyły o 12:10. Ile czasu trwały?'
hint: 'Zrób skoki: 10:25 → 11:00 → 12:00 → 12:10.'
steps:
  - label: 'Krok 1 – Skok do pełnej godziny 11:00'
    eq: '10{:}25 \xrightarrow{+35\text{ min}} 11{:}00'
    note: 'Bo $60 - 25 = 35$ minut.'
    op: 'Liczymy pełne godziny od $11{:}00$ do $12{:}00$'
    why: 'Między pełnymi godzinami liczy się najłatwiej.'
  - label: 'Krok 2 – Pełna godzina'
    eq: '11{:}00 \xrightarrow{+1\text{ h}} 12{:}00'
    op: 'Doliczamy ogonek minut od $12{:}00$ do $12{:}10$'
    why: 'Zostało jeszcze $10$ minut za pełną godziną.'
  - label: 'Krok 3 – Ogonek minut'
    eq: '12{:}00 \xrightarrow{+10\text{ min}} 12{:}10'
    op: 'Dodajemy osobno godziny i osobno minuty'
    why: 'Suma wszystkich trzech skoków daje całkowity czas trwania warsztatów.'
  - label: 'Krok 4 – Suma skoków'
    eq: '1\text{ h} + 35\text{ min} + 10\text{ min} = 1\text{ h } 45\text{ min}'
result: 'Warsztaty plastyczne trwały **$1\text{ h } 45\text{ min}$**.'
```

```reveal
title: Zadanie 2 – pieczenie ciasta
prompt: 'Hania włożyła ciasto do piekarnika o 15:45. Ciasto musi się piec przez 50 minut. O której godzinie trzeba je wyjąć?'
hint: 'Najpierw doskocz od 15:45 do 16:00 (to 15 minut). Ile minut zostanie do dopieczenia?'
steps:
  - label: 'Krok 1 – Skok do pełnej godziny 16:00'
    eq: '15{:}45 \xrightarrow{+15\text{ min}} 16{:}00'
    note: 'Do pełnej godziny brakowało $60 - 45 = 15$ minut.'
    op: 'Obliczamy, ile minut z $50$ jeszcze zostało'
    why: 'Pierwsze $15$ minut pieczenia już upłynęło przed godziną $16{:}00$.'
  - label: 'Krok 2 – Pozostały czas pieczenia'
    eq: '50\text{ min} - 15\text{ min} = 35\text{ min}'
    op: 'Dodajemy pozostałe $35$ minut do godziny $16{:}00$'
    why: 'Po pełnej godzinie $16{:}00$ od razu odczytujemy końcową godzinę.'
  - label: 'Krok 3 – Godzina wyjęcia ciasta'
    eq: '16{:}00 \xrightarrow{+35\text{ min}} 16{:}35'
result: 'Ciasto trzeba wyjąć z piekarnika o **16:35**.'
```

```reveal
title: Zadanie 3 – nocna podróż
prompt: 'Autobus wyruszył w podróż o 23:20 i dojechał na miejsce o 1:05 w nocy. Ile trwała podróż?'
hint: 'Zrób przystanek o północy (24:00, czyli 0:00).'
steps:
  - label: 'Krok 1 – Czas do północy (24:00)'
    eq: '23{:}20 \xrightarrow{+40\text{ min}} 24{:}00'
    note: 'Bo $60 - 20 = 40$ minut.'
    op: 'Liczymy czas od północy ($0{:}00$) do przyjazdu ($1{:}05$)'
    why: 'Po północy zegar startuje od $0{:}00$, więc od razu widać, ile czasu minęło w nowym dniu.'
  - label: 'Krok 2 – Czas po północy'
    eq: '0{:}00 \xrightarrow{+1\text{ h } 5\text{ min}} 1{:}05'
    op: 'Sumujemy oba etapy podróży'
    why: 'Dodajemy osobno godziny ($1\text{ h}$) i osobno minuty ($40\text{ min} + 5\text{ min}$).'
  - label: 'Krok 3 – Łączny czas podróży'
    eq: '40\text{ min} + 1\text{ h } 5\text{ min} = 1\text{ h } 45\text{ min}'
result: 'Nocna podróż autobusem trwała **$1\text{ h } 45\text{ min}$**.'
```

## Sprawdź się

```quiz
title: Obliczenia zegarowe
questions:
  - question: 'Koncert rozpoczął się o 17:50 i zakończył o 19:25. Ile trwał?'
    options:
      - text: '1 h 35 min'
        correct: true
      - text: '1 h 75 min'
        feedback: '75 minut to więcej niż godzina! Sprawdź skok: 17:50 → 18:00 (10 min) + 1 h + 25 min.'
      - text: '2 h 35 min'
        feedback: 'Od 18:00 do 19:00 jest tylko 1 pełna godzina.'
      - text: '1 h 25 min'
        feedback: 'Brakuje jeszcze 10 minut od 17:50 do 18:00.'
    explanation: |
      Liczymy skokami przez pełne godziny: od $17{:}50$ do $18{:}00$ mija $10\text{ min}$, od $18{:}00$ do $19{:}00$ mija $1\text{ h}$, a od $19{:}00$ do $19{:}25$ jeszcze $25\text{ min}$.

      $$
      1\text{ h} + 10\text{ min} + 25\text{ min} = 1\text{ h } 35\text{ min}
      $$
  - question: 'Lekcja zaczęła się o 11:35 i trwała 45 minut. O której godzinie zadzwonił dzwonek na przerwę?'
    options:
      - text: '12:20'
        correct: true
      - text: '11:80'
        feedback: 'Zegar nie pokazuje 80 minut – zamień 60 minut na pełną godzinę!'
      - text: '12:15'
        feedback: 'Od 11:35 do 12:00 mija 25 min, więc zostaje $45 - 25 = 20$ min.'
      - text: '12:10'
  - question: 'Filip musi być na dworcu o 9:15. Dojazd trwa 40 minut. O której godzinie najpóźniej musi wyjść?'
    options:
      - text: '8:35'
        correct: true
      - text: '8:25'
        feedback: 'Od 9:15 do 9:00 cofamy 15 min, zostaje jeszcze 25 min: $60 - 25 = 35$.'
      - text: '8:45'
        feedback: 'Z 8:45 do 9:15 jest tylko 30 minut.'
      - text: '9:55'
        feedback: 'Czas trzeba cofnąć, a nie dodać!'
    explanation: |
      Najpierw cofamy się od $9{:}15$ do pełnej godziny $9{:}00$ (zużywamy $15\text{ min}$). Z $40\text{ min}$ zostaje jeszcze:

      $$
      40\text{ min} - 15\text{ min} = 25\text{ min}
      $$

      Cofamy $25\text{ min}$ z pełnej godziny $9{:}00$ ($60 - 25 = 35$):

      $$
      9{:}00 \xrightarrow{-25\text{ min}} 8{:}35
      $$
  - question: 'Ile to jest 215 sekund?'
    options:
      - text: '3 min 35 s'
        correct: true
      - text: '2 min 15 s'
        feedback: 'Minuta ma 60 sekund, nie 100! $2\text{ min } 15\text{ s}$ to tylko 135 sekund.'
      - text: '3 min 25 s'
        feedback: '$3 \cdot 60 = 180$, a $215 - 180 = 35$.'
      - text: '4 min 15 s'
        feedback: '4 minuty to już 240 sekund.'
  - question: 'Film trwał 2 h 10 min, a serial miał trzy odcinki po 45 minut. Co trwało dłużej i o ile?'
    options:
      - text: 'trzy odcinki serialu – o 5 minut dłużej'
        correct: true
      - text: 'film – o 5 minut dłużej'
        feedback: 'Sprawdź w minutach: film to $120 + 10 = 130$ min, a serial to $3 \cdot 45 = 135$ min.'
      - text: 'trwały dokładnie tyle samo'
      - text: 'trzy odcinki serialu – o 15 minut dłużej'
    explanation: |
      Zamieniamy oba czasy na minuty. Film trwał:

      $$
      2 \cdot 60\text{ min} + 10\text{ min} = 130\text{ min}
      $$

      Trzy odcinki serialu trwały:

      $$
      3 \cdot 45\text{ min} = 135\text{ min}
      $$

      Porównujemy oba czasy:

      $$
      135\text{ min} - 130\text{ min} = 5\text{ min}
      $$

      Serial trwał o $5$ minut dłużej niż film.
```

## Podsumowanie

- Czas trwania najprościej liczyć metodą **skoku do pełnej godziny** (np. 14:40 → 15:00 → 16:00 → 16:15).
- Przy dodawaniu i cofaniu czasu zawsze pamiętamy, że pełna godzina to **60 minut**, a po **24:00** zaczyna się **0:00** nowego dnia.
- Przed porównaniem dwóch odcinków czasu zamieniamy je na **tę samą jednostkę**, korzystając z wielokrotności liczby 60 (60, 120, 180, 240, 300).
