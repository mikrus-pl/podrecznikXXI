---
title: "Układ współrzędnych – adres każdego punktu"
requirements: ["kl7-8.X.2", "kl7-8.X.3"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz budowę układu współrzędnych (oś X, oś Y, początek układu, cztery ćwiartki),
  - bezbłędnie odczytasz i zaznaczysz punkty o współrzędnych całkowitych,
  - rozróżnisz położenie punktów $(a, b)$ i $(b, a)$ oraz punktów leżących na osiach,
  - określisz po samych znakach współrzędnych, w której ćwiartce leży punkt.
keywords: [układ współrzędnych, oś OX, oś OY, początek układu, współrzędne punktu, ćwiartki układu]
---

## Dwie osie zamiast jednej

Jedna oś liczbowa świetnie sprawdza się na prostej drodze: wystarczy podać numer słupka kilometrowego i wiadomo, gdzie stoi rowerzysta. Ale jak opisać położenie skarbu zakopanego na całej wyspie albo punktu na kartce w kratkę? Potrzebujesz **dwóch informacji**: jak daleko w bok oraz jak wysoko albo nisko.

Właśnie dlatego matematycy skrzyżowali dwie prostopadłe osie liczbowe w ich wspólnym zerze. Powstał **układ współrzędnych** – mapa, na której każdy pojedynczy punkt płaszczyzny ma swój unikalny, dwuliczbowy adres!

```callout
kind: definicja
title: Układ współrzędnych
text: '**Układ współrzędnych** tworzą dwie prostopadłe osie liczbowe przecinające się w punkcie $0$: pozioma **oś X** (strzałka w prawo) oraz pionowa **oś Y** (strzałka w górę). Punkt ich przecięcia $O = (0, 0)$ nazywamy **początkiem układu współrzędnych**.'
```

## Złota zasada: najpierw korytarz (x), potem winda (y)

```scene
model: matematyka/uklad-wspolrzednych
title: Korytarz x, potem winda y
caption: Przeciągnij punkt albo przesuń suwaki. Droga rysuje się zawsze w tej samej kolejności – najpierw poziomo, potem pionowo.
height: 460
controls:
  - { id: x, label: 'x (korytarz)', type: slider, min: -7, max: 7, step: 1, value: -4 }
  - { id: y, label: 'y (winda)', type: slider, min: -5, max: 6, step: 1, value: 2 }
  - id: tryb
    label: Pokaż
    type: choice
    options: [{ value: adres, label: adres punktu }, { value: zamiana, label: '(a, b) i (b, a)' }, { value: cwiartki, label: ćwiartki }]
steps:
  - title: Start w początku układu
    text: 'Każda droga zaczyna się w punkcie $O = (0, 0)$, na skrzyżowaniu osi.'
    focus: poczatek
    state: { x: 0, y: 0, tryb: adres }
  - title: Najpierw korytarz
    text: 'Punkt $P = (-4, 2)$. Pierwsza liczba, $x = -4$: idziemy **korytarzem 4 kratki w lewo**, wzdłuż osi X.'
    focus: korytarz
    state: { x: -4, y: 2, tryb: adres }
  - title: Potem winda
    text: 'Druga liczba, $y = 2$: wsiadamy do **windy i jedziemy 2 kratki w górę**. Tu stoi punkt $P$.'
    focus: winda
    state: { x: -4, y: 2, tryb: adres }
  - title: W prawo i w dół
    text: '$A = (3, -2)$: korytarzem $3$ w prawo, windą $2$ w dół.'
    state: { x: 3, y: -2, tryb: adres }
  - title: Zamień liczby miejscami
    text: '$A = (3, -2)$ i $B = (-2, 3)$ to te same liczby, ale w innej kolejności – i zupełnie inne miejsca!'
    focus: zamieniony
    state: { x: 3, y: -2, tryb: zamiana }
  - title: Cztery ćwiartki
    text: 'Osie dzielą kratę na ćwiartki I–IV. $P = (-4, 2)$: $x$ ujemne, $y$ dodatnie – to **II ćwiartka**.'
    focus: cwiartka
    state: { x: -4, y: 2, tryb: cwiartki }
  - title: Bez windy
    text: 'Punkt $(4, 0)$: idziemy korytarzem, ale windą nie jedziemy. Leży **na osi X** – w żadnej ćwiartce.'
    state: { x: 4, y: 0, tryb: cwiartki }
parts:
  - id: os-x
    name: Oś X
    text: 'Pozioma oś – „korytarz”. Na niej odczytujemy **pierwszą** współrzędną, $x$.'
  - id: os-y
    name: Oś Y
    text: 'Pionowa oś – „winda”. Wzdłuż niej odczytujemy **drugą** współrzędną, $y$.'
  - id: poczatek
    name: Początek układu O
    text: 'Punkt $O = (0, 0)$, w którym przecinają się osie. Stąd zaczyna się każda droga.'
  - id: korytarz
    name: Korytarz
    text: 'Pierwszy odcinek drogi: tyle kratek w prawo (dodatnie $x$) albo w lewo (ujemne $x$).'
  - id: winda
    name: Winda
    text: 'Drugi odcinek drogi: tyle kratek w górę (dodatnie $y$) albo w dół (ujemne $y$).'
  - id: punkt
    name: Punkt P
    text: 'Przeciągnij go – pod rysunkiem zobaczysz jego adres $(x, y)$.'
```

Adres każdego punktu zapisujemy w nawiasie w postaci pary liczb oddzielonych przecinkiem, na przykład $A = (3, -2)$. Pierwsza liczba to współrzędna **$x$**, a druga to współrzędna **$y$**.

Żeby nigdy nie pomylić kolejności, zapamiętaj obraz z budynku: **zanim pojedziesz windą, musisz najpierw do niej dojść korytarzem!**

- **Pierwsza liczba ($x$)** mówi, ile kroków idziesz po **poziomym korytarzu** (na osi X): dodatnia oznacza ruch w prawo, ujemna – ruch w lewo.
- **Druga liczba ($y$)** mówi, ile pięter jedziesz **pionową windą** (równolegle do osi Y): dodatnia oznacza jazdę w górę, ujemna – jazdę w dół.

Pomaga też alfabet: litera **x** stoi przed **y**, więc najpierw odczytujemy $x$, a potem $y$.

```steps
title: Jak zaznaczyć punkt P = (−4, 2)?
steps:
  - icon: 🏁
    text: 'Ustaw czubek ołówka w **początku układu** $O = (0, 0)$, czyli na skrzyżowaniu obu osi.'
  - icon: ⬅️
    text: 'Patrzysz na pierwszą współrzędną ($x = -4$): idziesz **korytarzem 4 jednostki w lewo** wzdłuż osi X.'
  - icon: ⬆️
    text: 'Patrzysz na drugą współrzędną ($y = 2$): wsiadasz do **windy i jedziesz 2 jednostki w górę**.'
  - icon: 📍
    text: 'Stawiasz w tym miejscu wyraźną kropkę i podpisujesz ją wielką literą **$P$**.'
done: Punkt P stoi dokładnie pod swoim adresem!
```

```callout
kind: uwaga
title: Kolejność współrzędnych ma znaczenie!
text: 'Punkt $A = (3, -2)$ i punkt $B = (-2, 3)$ to dwa zupełnie różne miejsca! Do punktu $A$ idziesz $3$ w prawo i $2$ w dół, a do punktu $B$ idziesz $2$ w lewo i $3$ w górę. Zawsze zaczynaj od osi poziomej ($x$).'
```

## Cztery ćwiartki i punkty na osiach

Dwie prostopadłe osie dzielą całą kartkę na **cztery ćwiartki**, jak cztery dzielnice miasta. Numerujemy je cyframi rzymskimi **I, II, III, IV**, zaczynając od prawej górnej części i idąc **przeciwnie do ruchu wskazówek zegara**.

Wystarczy spojrzeć na znaki współrzędnych, żeby od razu wiedzieć, w której ćwiartce mieszka punkt – nawet bez rysowania!

| Ćwiartka | Korytarz ($x$) | Winda ($y$) | Przykładowy punkt |
| --- | --- | --- | --- |
| **I ćwiartka** (prawa górna) | $+$ (w prawo) | $+$ (w górę) | $(3, 5)$ |
| **II ćwiartka** (lewa górna) | $-$ (w lewo) | $+$ (w górę) | $(-4, 2)$ |
| **III ćwiartka** (lewa dolna) | $-$ (w lewo) | $-$ (w dół) | $(-2, -3)$ |
| **IV ćwiartka** (prawa dolna) | $+$ (w prawo) | $-$ (w dół) | $(5, -1)$ |

A co się dzieje, gdy jedna ze współrzędnych jest równa **$0$**?

- Punkt **$(4, 0)$** lub **$(-3, 0)$**: idziesz korytarzem w bok, ale **nie wsiadasz do windy** ($y = 0$). Taki punkt leży bezpośrednio na **osi X**!
- Punkt **$(0, 5)$** lub **$(0, -2)$**: nie ruszasz się po korytarzu ($x = 0$), tylko jedziesz windą w górę lub w dół. Taki punkt leży bezpośrednio na **osi Y**!

Punkty leżące na samych osiach (w tym początek układu $(0, 0)$) stoją dokładnie na granicy dzielnic, więc nie należą do żadnej z czterech ćwiartek.

```callout
kind: ciekawostka
title: Mucha na suficie Kartezjusza
text: 'Układ współrzędnych nazywa się też **układem kartezjańskim** od nazwiska francuskiego matematyka Kartezjusza (René Descartes). Według słynnej anegdoty wpadł na ten pomysł, leżąc w łóżku i obserwując muchę chodzącą po suficie w kratkę – zdał sobie sprawę, że jej pozycję zawsze opiszą dwie odległości od sąsiednich ścian!'
```

Sprawdź, jak sprawnie rozpoznajesz ćwiartki i osie po samych współrzędnych.

```match
title: Gdzie mieszka ten punkt?
pairs:
  - { left: '$A = (4, 6)$', right: 'I ćwiartka' }
  - { left: '$B = (-5, 3)$', right: 'II ćwiartka' }
  - { left: '$C = (-2, -7)$', right: 'III ćwiartka' }
  - { left: '$D = (8, -1)$', right: 'IV ćwiartka' }
  - { left: '$E = (-6, 0)$', right: 'oś X' }
  - { left: '$F = (0, -4)$', right: 'oś Y' }
```

Ułóż teraz etapy odczytywania współrzędnych punktu $M$ zaznaczonego na kracie we właściwej kolejności.

```order
title: Jak odczytać adres punktu M?
task: 'Ułóż kroki odczytywania współrzędnych punktu M w prawidłowej kolejności.'
items:
  - 'Znajdź punkt M na kracie układu współrzędnych.'
  - 'Przesuń wzrok pionowo od punktu M do osi X i odczytaj pierwszą współrzędną (x).'
  - 'Przesuń wzrok poziomo od punktu M do osi Y i odczytaj drugą współrzędną (y).'
  - 'Zapisz adres w nawiasie w kolejności (x, y).'
```

## Poćwicz samodzielnie

```reveal
title: Zadanie 1 – podróż pionka po planszy
prompt: 'Pola postawiła pionek w punkcie S = (−2, 3). Następnie przesunęła go o 5 jednostek w prawo i o 4 jednostki w dół. Jakie są nowe współrzędne pionka i w której ćwiartce się znalazł?'
hint: 'Ruch w prawo dodaje się do współrzędnej x, a ruch w dół odejmuje się od współrzędnej y.'
answer: 'Zmieniamy pierwszą współrzędną (korytarz w prawo): $-2 + 5 = 3$. Zmieniamy drugą współrzędną (winda w dół): $3 - 4 = -1$. Pionek stanął w punkcie **$(3, -1)$**. Ponieważ $x > 0$ i $y < 0$, jest to **IV ćwiartka**.'
```

```reveal
title: Zadanie 2 – lustrzane odbicia
prompt: 'Punkt K ma współrzędne (3, 4). Jakie współrzędne ma punkt L, który jest jego lustrzanym odbiciem względem osi Y? A jakie ma punkt M – odbicie punktu K względem osi X?'
hint: 'Gdy odbijasz punkt względem pionowej osi Y, wysokość (y) się nie zmienia, a x przechodzi na drugą stronę zera!'
answer: 'Przy odbiciu względem **osi Y** punkt przeskakuje z prawej strony na lewą na tej samej wysokości: $x$ zmienia znak na przeciwny, a $y$ zostaje takie samo, więc **$L = (-3, 4)$**. Przy odbiciu względem **osi X** punkt przeskakuje z góry na dół w tej samej kolumnie: $x$ zostaje bez zmian, a $y$ zmienia znak na przeciwny, więc **$M = (3, -4)$**.'
```

```reveal
title: Zadanie 3 – zagadka z osiami
prompt: 'Staś narysował punkt, którego pierwsza współrzędna jest liczbą przeciwną do 7, a druga jest o 7 większa od pierwszej. Jakie współrzędne ma ten punkt i gdzie dokładnie leży?'
hint: 'Najpierw znajdź liczbę przeciwną do 7 (to będzie x), a potem dodaj do niej 7 (to będzie y).'
answer: 'Liczba przeciwna do $7$ to $-7$, więc $x = -7$. Druga współrzędna to $-7 + 7 = 0$, więc $y = 0$. Punkt ma współrzędne **$(-7, 0)$** i leży dokładnie na **osi X** (po lewej stronie zera).'
```

## Sprawdź się

```quiz
title: Układ współrzędnych
questions:
  - question: 'Jak dojść z początku układu (0, 0) do punktu A = (5, −3)?'
    options:
      - text: '5 jednostek w prawo, potem 3 jednostki w dół'
        correct: true
      - text: '5 jednostek w górę, potem 3 jednostki w lewo'
        feedback: 'Pamiętaj: najpierw korytarz (x w bok), potem winda (y w górę lub w dół).'
      - text: '3 jednostki w lewo, potem 5 jednostek w górę'
        feedback: 'Zamieniono kolejność współrzędnych – to byłby punkt (−3, 5).'
      - text: '5 jednostek w lewo, potem 3 jednostki w dół'
        feedback: 'Pierwsza współrzędna to +5 (w prawo), a nie −5.'
    explanation: 'Pierwsza liczba (+5) kieruje w prawo po osi X, a druga (−3) w dół wzdłuż osi Y.'
  - question: 'W której ćwiartce układu współrzędnych leży punkt P = (−4, −6)?'
    options:
      - text: 'w III ćwiartce'
        correct: true
      - text: 'w I ćwiartce'
        feedback: 'W I ćwiartce obie współrzędne są dodatnie.'
      - text: 'w II ćwiartce'
        feedback: 'W II ćwiartce y jest dodatnie (nad osią X).'
      - text: 'w IV ćwiartce'
        feedback: 'W IV ćwiartce x jest dodatnie (na prawo od osi Y).'
    explanation: 'Obie współrzędne są ujemne (w lewo i w dół), co odpowiada III ćwiartce.'
  - question: 'Który z podanych punktów leży na osi X?'
    options:
      - text: '(−5, 0)'
        correct: true
      - text: '(0, −5)'
        feedback: 'Tu x = 0, czyli zjeżdżamy windą po osi Y – ten punkt leży na osi Y.'
      - text: '(5, 5)'
        feedback: 'Żadna ze współrzędnych nie jest zerem, więc punkt leży w I ćwiartce.'
      - text: '(0, 3)'
        feedback: 'Punkt (0, 3) leży na osi Y.'
    explanation: 'Każdy punkt na osi X ma drugą współrzędną równą zero: (x, 0).'
  - question: 'Punkt M = (1, −2) przesunięto o 3 jednostki w lewo i 5 jednostek w górę. Jakie ma teraz współrzędne?'
    options:
      - text: '(−2, 3)'
        correct: true
      - text: '(4, 3)'
        feedback: 'Przesunięcie w lewo oznacza odjęcie 3 od pierwszej współrzędnej: 1 − 3 = −2.'
      - text: '(−2, −7)'
        feedback: 'Przesunięcie w górę oznacza dodanie 5 do drugiej współrzędnej: −2 + 5 = 3.'
      - text: '(3, −2)'
    explanation: 'Obliczamy osobno: x = 1 − 3 = −2 oraz y = −2 + 5 = 3, czyli (−2, 3).'
  - question: 'Zaznacz wszystkie zdania prawdziwe o układzie współrzędnych.'
    multiple: true
    options:
      - text: 'Początek układu ma współrzędne (0, 0).'
        correct: true
      - text: 'Osie X i Y przecinają się pod kątem prostym.'
        correct: true
      - text: 'Punkty (2, 5) i (5, 2) leżą w tym samym miejscu.'
        feedback: 'Kolejność współrzędnych ma znaczenie – to dwa różne punkty!'
      - text: 'Każdy punkt w II ćwiartce ma ujemną pierwszą współrzędną i dodatnią drugą.'
        correct: true
    explanation: 'Osie są prostopadłe i przecinają się w (0, 0), a II ćwiartka to lewa górna część płaszczyzny (x < 0, y > 0).'
```

## Podsumowanie

- **Układ współrzędnych** tworzą dwie prostopadłe osie: pozioma **oś X** i pionowa **oś Y**, przecinające się w **początku układu** $O = (0, 0)$.
- Współrzędne punktu zapisujemy zawsze w kolejności **$(x, y)$**: najpierw krok w bok po korytarzu ($x$), potem w górę lub w dół windą ($y$).
- Osie dzielą płaszczyznę na **cztery ćwiartki** (I, II, III, IV – przeciwnie do ruchu wskazówek zegara).
- Punkty o postaci **$(x, 0)$** leżą na **osi X**, a punkty o postaci **$(0, y)$** leżą na **osi Y**.
