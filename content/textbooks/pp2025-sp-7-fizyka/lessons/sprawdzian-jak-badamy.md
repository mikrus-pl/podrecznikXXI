---
title: "Sprawdzian: jak badamy świat"
requirements: ["I.1", "I.2", "I.3", "I.4", "I.5", "I.8"]
minutes: 45
status: szkic
goals:
  - 'sprawdzisz umiejętność formułowania pytań badawczych, hipotez i planowania uczciwych doświadczeń,'
  - 'przećwiczysz wyznaczanie zakresu, działki elementarnej, średniej i niepewności pomiaru,'
  - 'ocenisz i poprawisz tabele, wykresy oraz notatki z doświadczeń,'
  - 'obliczysz zmianę wielkości fizycznej oraz tempo jej zmiany i wyciągniesz wnioski z danych.'
keywords: [sprawdzian, dociekanie naukowe, hipoteza, działka elementarna, niepewność, tabela, wykres, tempo zmiany]
---

## Czas sprawdzić swoje umiejętności badawcze

Ten sprawdzian podsumowuje cały dział „Dociekanie naukowe – jak badamy świat?”. Nie ma tu pytań o wkuwanie definicji słowo w słowo. Zamiast tego działasz jak prawdziwa osoba prowadząca badanie: planujesz doświadczenie, oceniasz przyrząd, porządkujesz tabelę, liczysz zmianę i tempo zmiany oraz wyłapujesz pułapki na cudzych wykresach.

Przygotuj kartkę w kratkę, ołówek i kalkulator. Najpierw rozwiąż każde zadanie samodzielnie, a dopiero potem odsłoń odpowiedź!

## Część 1: Zadania otwarte z rozwiązaniami

```reveal
title: Zadanie 1 – uczciwe doświadczenie z cukrem
prompt: |
  Maja chciała sprawdzić, czy w cieplejszej wodzie kostka cukru rozpuszcza się szybciej niż w zimnej. Zrobiła tak: wrzuciła małą kostkę cukru do 100 ml gorącej wody i mieszała łyżeczką, a dużą kostkę wrzuciła do 250 ml zimnej wody i nie mieszała. Pierwsza kostka rozpuściła się w 12 s, a druga w 140 s.

  1. Wskaż **trzy błędy** w planie doświadczenia Mai.
  2. Zapisz poprawnie: **pytanie badawcze**, **hipotezę**, **zmienną niezależną**, **zmienną zależną** i **cztery warunki stałe**.
hint: 'Zastanów się, co oprócz temperatury wody było inne w obu szklankach.'
answer: |
  1. **Trzy błędy planu:** Maja zmieniła aż cztery rzeczy naraz zamiast jednej – różniły się nie tylko temperatura wody, lecz także **wielkość kostki cukru**, **objętość wody** (100 ml vs 250 ml) oraz **mieszanie łyżeczką**.
  2. **Poprawny plan badania:**
     - **Pytanie badawcze:** Czy czas rozpuszczania kostki cukru zależy od temperatury wody?
     - **Hipoteza:** W cieplejszej wodzie kostka cukru rozpuszcza się krócej (szybciej) niż w zimnej.
     - **Zmienna niezależna:** temperatura wody (np. 20 °C i 60 °C).
     - **Zmienna zależna:** czas całkowitego rozpuszczenia się kostki cukru (mierzony stoperem).
     - **Warunki stałe:** dwie jednakowe kostki cukru, taka sama ilość wody (np. po 200 ml), dwa jednakowe naczynia, brak mieszania w obu naczyniach (albo jednakowe mieszanie).
```

```reveal
title: Zadanie 2 – termometr, paralaksa i niepewność
figure:
  model: fizyka/termometr
  alt: 'Skala termometru od −10°C do 50°C. Powiększenie pokazuje pięć równych odstępów między 20°C a 30°C.'
prompt: |
  **Część A.** Przyjrzyj się termometrowi zaokiennemu na rysunku. Obok powiększono fragment skali.
  - Podaj zakres i działkę elementarną tego termometru.
  - Czy można nim zmierzyć temperaturę wrzącej wody ($100\ \text{°C}$)? Dlaczego?
  - Jak ustawić oczy podczas odczytu, żeby uniknąć błędu paralaksy?

  **Część B.** Zespół zmierzył stoperem czas zjazdu wózka z pochylni 4 razy: `2,4 s`; `2,6 s`; `2,3 s`; `2,7 s`. Oblicz średni czas zjazdu, oszacuj niepewność jako połowę rozrzutu i zapisz wynik z niepewnością.
hint: 'Działkę elementarną dostaniesz, dzieląc różnicę $30\ \text{°C} - 20\ \text{°C}$ przez liczbę odstępów (5). W części B najpierw policz średnią z 4 wyników, a potem połowę różnicy między największym a najmniejszym.'
intro: 'Dane: termometr ze skalą od $-10\ \text{°C}$ do $50\ \text{°C}$, między kreskami $20\ \text{°C}$ i $30\ \text{°C}$ jest $5$ odstępów; cztery czasy zjazdu wózka: $2{,}4\ \text{s}$; $2{,}6\ \text{s}$; $2{,}3\ \text{s}$; $2{,}7\ \text{s}$. Szukane: zakres i działka termometru oraz wynik pomiaru czasu z niepewnością.'
parts:
  - label: 'A) Zakres i działka elementarna'
    task: '\text{działka} = \frac{\text{różnica dwóch liczb na skali}}{\text{liczba odstępów między nimi}}'
    idea: '**Zakres** odczytujemy wprost ze skali: od $-10\ \text{°C}$ do $50\ \text{°C}$. **Działka** to wartość jednego odstępu między sąsiednimi kreskami – przedział od $20\ \text{°C}$ do $30\ \text{°C}$ dzielimy na tyle równych części, ile jest w nim odstępów.'
    steps:
      - eq: '30\ \text{°C} - 20\ \text{°C} = 10\ \text{°C}'
        op: 'Dzielimy przedział przez liczbę odstępów, czyli przez $5$'
        why: 'Odstępy są jednakowe, więc każdy dostaje taką samą część z $10\ \text{°C}$. Dzielimy przez $5$ samą liczbę – $5$ to liczba odstępów, a nie stopnie – więc wynik zostaje w stopniach.'
      - eq: '\text{działka} = \frac{10\ \text{°C}}{5}'
    final: '\text{działka} = 2\ \text{°C}'
  - label: 'B) Średni czas zjazdu'
    task: 't = \frac{\text{suma wyników}}{\text{liczba pomiarów}}'
    steps:
      - eq: '2{,}4\ \text{s} + 2{,}6\ \text{s} + 2{,}3\ \text{s} + 2{,}7\ \text{s} = 10{,}0\ \text{s}'
        op: 'Dzielimy sumę przez liczbę pomiarów, czyli przez $4$'
        why: 'Stoper raz włączamy za wcześnie, a raz za późno, więc wyniki są trochę za duże albo trochę za małe. W średniej te pomyłki w górę i w dół częściowo się znoszą – dlatego najlepiej przybliża ona prawdziwy czas zjazdu.'
      - eq: 't = \frac{10{,}0\ \text{s}}{4}'
    final: 't = 2{,}5\ \text{s}'
  - label: 'B) Niepewność i zapis wyniku'
    task: '\text{niepewność} = \frac{\text{rozrzut}}{2}'
    idea: '**Rozrzut** to odległość od najmniejszego do największego wyniku. Średnia leży mniej więcej w jego środku, więc może się mylić o około połowę rozrzutu – w górę albo w dół.'
    steps:
      - text: 'Największy wynik to $2{,}7\ \text{s}$, a najmniejszy $2{,}3\ \text{s}$:'
        eq: '\text{rozrzut} = 2{,}7\ \text{s} - 2{,}3\ \text{s} = 0{,}4\ \text{s}'
        op: 'Dzielimy rozrzut przez $2$'
        why: 'Niepewność odmierzamy od średniej w obie strony – tyle samo w górę i tyle samo w dół. Dwie takie połówki składają się na cały rozrzut.'
      - eq: '\text{niepewność} = 0{,}4\ \text{s} : 2 = 0{,}2\ \text{s}'
        op: 'Zapisujemy średnią i niepewność razem z jednostką'
        why: 'Średnią i niepewność piszemy w nawiasie ze znakiem $\pm$, a wspólną jednostkę – raz, na końcu. Taki zapis mówi: prawdziwy czas leży najpewniej między $2{,}3\ \text{s}$ a $2{,}7\ \text{s}$.'
    final: 't = (2{,}5 \pm 0{,}2)\ \text{s}'
result: '**Część A:** zakres od $-10\ \text{°C}$ do $50\ \text{°C}$, działka elementarna $2\ \text{°C}$. Wrzącej wody nie wolno mierzyć tym termometrem, bo $100\ \text{°C}$ znacznie przekracza jego zakres ($50\ \text{°C}$) – termometr może pęknąć! Żeby uniknąć paralaksy, patrzymy dokładnie **na wprost** (prostopadle do skali, z oczami na wysokości końca słupka cieczy). **Część B:** $t = (2{,}5 \pm 0{,}2)\ \text{s}$.'
```

```reveal
title: Zadanie 3 – napraw tabelę i wybierz osie wykresu
prompt: |
  Kuba badał rozciąganie gumki pod wpływem zawieszanych mas i zanotował:

  | nr | wydłużenie | masa |
  |---|---|---|
  | 1 | 5,9 cm | 150 g |
  | 2 | 2,1 cm | 50 g |
  | 3 | 8,0 cm | 0,2 kg |
  | 4 | 4,0 cm | 100 g |

  1. Wymień **cztery błędy** w tej tabeli i opisz, jak powinna wyglądać po poprawieniu.
  2. Co powinno trafić na **oś poziomą**, a co na **oś pionową** wykresu?
  3. Dlaczego przez te 4 punkty prowadzimy prostą linię trendu, a nie łamaną?
hint: 'Sprawdź kolejność kolumn, kolejność wierszy, jednostki w nagłówkach oraz zapis `0,2 kg`!'
answer: |
  1. **Cztery błędy tabeli:**
     - Brak jednostek w nagłówkach oraz powtarzanie `cm`, `g`, `kg` w kratkach.
     - Zmienna niezależna (masa) stoi dopiero w ostatniej kolumnie zamiast w pierwszej.
     - Pomieszane jednostki w jednej kolumnie (`0,2 kg` obok gramów – trzeba zamienić na `200 g`).
     - Brak kolejności rosnącej masy (powinno być: `50`, `100`, `150`, `200`).
     Poprawne nagłówki: `masa m [g]` | `wydłużenie x [cm]`, a w komórkach same liczby uporządkowane rosnąco według masy: `(50; 2,1)`, `(100; 4,0)`, `(150; 5,9)`, `(200; 8,0)`.
  2. **Oś pozioma:** `masa m [g]` (zmienna niezależna). **Oś pionowa:** `wydłużenie x [cm]` (zmienna zależna).
  3. Ponieważ pomiary mają drobną niepewność (np. `2,1` i `5,9` zamiast idealnych `2,0` i `6,0`), łamana pokazałaby sztuczny zygzak, podczas gdy **prosta trendu** oddaje rzeczywistą, równomierną zależność wydłużenia od masy.
```

```reveal
title: Zadanie 4 – deszczówka, zmiana i tempo zmiany
prompt: |
  Podczas letniej burzy mierzono wysokość poziomu wody w ogrodowej beczce co 10 minut:

  | czas $t$ [min] | 0 | 10 | 20 | 30 | 40 | 50 |
  |---|---|---|---|---|---|---|
  | poziom wody $h$ [cm] | 12 | 18 | 28 | 38 | 38 | 41 |

  1. O ile centymetrów podniósł się poziom wody w ciągu całych 50 minut ($\Delta h$)?
  2. Co działo się z deszczem między 30. a 40. minutą i jak wyglądałby ten odcinek na wykresie?
  3. Oblicz tempo przybywania wody (w cm/min) w przedziale 10–30 min oraz w przedziale 40–50 min. Kiedy deszcz był mocniejszy?
hint: 'Pamiętaj, że tempo zmiany to $\dfrac{\Delta h}{\Delta t}$. Zwróć uwagę, że przedział 10–30 min trwa 20 minut, a 40–50 min tylko 10 minut!'
intro: 'Dane: poziom wody w beczce z tabeli, odczyty co $10\ \text{min}$. Szukane: zmiana poziomu w ciągu $50$ minut, co działo się między $30.$ a $40.$ minutą oraz tempo przybywania wody w dwóch przedziałach.'
idea: 'Zmiana poziomu to odczyt końcowy minus początkowy. Tempo mówi, ile centymetrów wody przybywało **w ciągu jednej minuty** – zmianę dzielimy więc przez czas, w którym nastąpiła.'
parts:
  - label: '1. Zmiana poziomu w ciągu $50$ minut'
    task: '\Delta h = h_{\text{końcowe}} - h_{\text{początkowe}}'
    steps:
      - text: 'Na początku woda sięgała $12\ \text{cm}$, a po $50$ minutach – $41\ \text{cm}$:'
        eq: '\Delta h = 41\ \text{cm} - 12\ \text{cm}'
        op: 'Odejmujemy poziom początkowy od końcowego'
        why: 'Warstwa $12\ \text{cm}$ była w beczce już przed burzą. Wszystko ponad nią to deszczówka, która napłynęła w ciągu tych $50$ minut.'
    final: '\Delta h = 29\ \text{cm}'
  - label: '2. Co działo się między $30.$ a $40.$ minutą?'
    task: '\Delta h = h_{\text{końcowe}} - h_{\text{początkowe}}'
    steps:
      - eq: '\Delta h = 38\ \text{cm} - 38\ \text{cm}'
        op: 'Odejmujemy'
        why: 'Poziom wody się nie zmienił, więc przez te $10$ minut do beczki nic nie napłynęło – deszcz przestał padać. Tempo wynosi $0\ \text{cm/min}$, a na wykresie poziom stoi w miejscu, choć czas płynie – ten odcinek jest **poziomy**.'
    final: '\Delta h = 0\ \text{cm}'
  - label: '3a) Tempo od $10.$ do $30.$ minuty'
    task: '\text{tempo} = \frac{\Delta h_1}{\Delta t_1}'
    steps:
      - eq: '\Delta h_1 = 38\ \text{cm} - 18\ \text{cm} = 20\ \text{cm}'
        note: 'Czas trwania tego przedziału to $\Delta t_1 = 30\ \text{min} - 10\ \text{min} = 20\ \text{min}$.'
        op: 'Dzielimy zmianę poziomu przez czas'
        why: 'Przyrost $20\ \text{cm}$ rozkładamy po równo na $20$ minut – tak, jakby co minutę przybywało tyle samo wody. Centymetry dzielone przez minuty dają $\text{cm/min}$ – centymetry **na** minutę.'
      - eq: '\text{tempo} = \frac{20\ \text{cm}}{20\ \text{min}}'
    final: '\text{tempo} = 1{,}0\ \text{cm/min}'
  - label: '3b) Tempo od $40.$ do $50.$ minuty'
    task: '\text{tempo} = \frac{\Delta h_2}{\Delta t_2}'
    steps:
      - eq: '\Delta h_2 = 41\ \text{cm} - 38\ \text{cm} = 3\ \text{cm}'
        note: 'Czas trwania tego przedziału to $\Delta t_2 = 50\ \text{min} - 40\ \text{min} = 10\ \text{min}$.'
        op: 'Dzielimy zmianę poziomu przez czas'
        why: 'Ten przedział trwa tylko $10\ \text{min}$ – dwa razy krócej niż poprzedni. Dlatego nie porównujemy samych przyrostów, tylko przyrost na jedną minutę.'
      - eq: '\text{tempo} = \frac{3\ \text{cm}}{10\ \text{min}}'
    final: '\text{tempo} = 0{,}3\ \text{cm/min}'
result: '**1.** Poziom wody podniósł się o $\Delta h = 29\ \text{cm}$. **2.** Między 30. a 40. minutą deszcz przestał padać (odcinek poziomy na wykresie). **3.** Deszcz był znacznie mocniejszy między **10. a 30. minutą** ($1{,}0\ \text{cm/min}$ wobec $0{,}3\ \text{cm/min}$ – ponad trzy razy większe tempo przybywania wody!).'
```

```reveal
title: Zadanie 5 – oceń notatkę i reklamę
prompt: |
  Oceń dwie krótkie sytuacje i napisz, co w nich poprawić:
  - **Sytuacja A:** W notatce z badania pytania „Czy węższa szklanka spowalnia stygnięcie wody?” Tymek zapisał tylko tabelę i wniosek: *„Po 15 minutach woda miała 64 °C i 56 °C”*.
  - **Sytuacja B:** W reklamie porównano czas świecenia dwóch latarek: „Błysk” działa 8,0 h, a „SuperBłysk” 8,5 h. Na wykresie słupkowym oś pionową zaczęto od 7,8 h, przez co słupek „SuperBłysku” jest ponad trzy razy wyższy.
hint: 'W sytuacji A sprawdź, czy wniosek odpowiada na pytanie i czego brakuje w pełnej notatce. W sytuacji B policz wysokości obu słupków ponad poziomem 7,8 h.'
answer: |
  - **Sytuacja A:** Tymek przepisał wyniki zamiast napisać **wniosek**, który odpowiada na pytanie badawcze. Ponadto w pełnej notatce brakuje hipotezy, spisu przyrządów, opisu przebiegu (warunków stałych) oraz źródeł niedokładności. Poprawny wniosek: *„Tak – w węższej szklance woda stygnie wolniej, ponieważ po 15 minutach była o 8 °C cieplejsza (64 °C wobec 56 °C w szerszym naczyniu)”*.
  - **Sytuacja B:** To manipulacja **uciętą osią pionową**. Ponad poziomem 7,8 h pierwszy słupek ma wysokość $0{,}2\ \text{h}$, a drugi $0{,}7\ \text{h}$ (3,5 razy więcej!), choć faktyczny czas pracy jest dłuższy tylko o 0,5 h (ok. 6%). Poprawny wykres słupkowy powinien zaczynać oś pionową od **0 h**.
```

## Część 2: Pojęcia i kolejność etapów

```match
title: Połącz pojęcie badawcze z jego znaczeniem
pairs:
  - { left: 'zmienna niezależna', right: 'wielkość, którą celowo zmieniamy w doświadczeniu (trafia na oś poziomą)' }
  - { left: 'działka elementarna', right: 'wartość najmniejszego odstępu między sąsiednimi kreskami podziałki' }
  - { left: 'błąd paralaksy', right: 'pomyłka odczytu wynikająca z patrzenia na podziałkę pod kątem' }
  - { left: 'niepewność pomiaru', right: 'oszacowanie, o ile wynik może odbiegać od prawdziwej wartości (np. połowa rozrzutu)' }
  - { left: 'interpolacja', right: 'odczytanie z wykresu wartości pośredniej, leżącej między punktami pomiarowymi' }
  - { left: 'tempo zmiany', right: 'iloraz zmiany wielkości fizycznej i czasu, w którym ta zmiana zaszła' }
```

```order
task: Ułóż w poprawnej kolejności etapy pełnego badania – od obserwacji do dyskusji.
items:
  - 'uważna obserwacja zjawiska i sformułowanie pytania badawczego'
  - 'postawienie sprawdzalnej hipotezy przed rozpoczęciem pomiarów'
  - 'zaplanowanie zmiennych, warunków stałych, przyrządów i pustej tabeli'
  - 'przeprowadzenie serii pomiarów i obliczenie średnich oraz niepewności'
  - 'narysowanie wykresu z równą skalą, podpisami osi i gładką linią trendu'
  - 'wyznaczenie zmiany i tempa zmiany oraz sformułowanie wniosku popartego liczbami'
  - 'przedyskutowanie wyników i źródeł niedokładności z innymi zespołami'
```

## Sprawdź się

Rozwiąż 9 pytań testowych obejmujących cały dział.

```quiz
title: Test końcowy – jak badamy świat
questions:
  - question: '1. Która para to poprawnie zapisane pytanie badawcze oraz sprawdzalna hipoteza?'
    options:
      - text: 'Pytanie: Czy powierzchnia czaszy spadochronu wpływa na czas opadania? Hipoteza: Większa czasza spadochronu wydłuża czas opadania.'
        correct: true
      - text: 'Pytanie: Czy spadochrony są fajne? Hipoteza: Spadochron opadł w 3,2 s.'
        feedback: Pierwsze zdanie pyta o opinię, a drugie to wynik pomiaru, nie hipoteza.
      - text: 'Pytanie: Jaki kolor ma spadochron? Hipoteza: Na pewno będzie czerwony.'
        feedback: To nie sprawdza zależności fizycznej między wielkościami.
  - question: '2. Zosia bada, czy nawiew z wentylatora przyspiesza schnięcie mokrej chusteczki. Co jest w tym doświadczeniu zmienną zależną?'
    options:
      - text: 'czas schnięcia chusteczki (lub ubytek masy wody w określonym czasie)'
        correct: true
      - text: 'włączony lub wyłączony wentylator'
        feedback: To jest zmienna niezależna – to Zosia celowo zmienia.
      - text: 'rodzaj chusteczki i ilość wody, którą ją zwilżono'
        feedback: To są warunki stałe – muszą być jednakowe w obu próbach.
  - question: '3. Na menzurce między kreskami 50 ml i 100 ml znajduje się 10 równych odstępów. Ile wynosi działka elementarna i jak poprawnie odczytać poziom wody?'
    options:
      - text: '5 ml; patrząc na wprost przy dolnym brzegu wklęsłego menisku'
        correct: true
      - text: '10 ml; patrząc z góry przy górnym brzegu menisku'
        feedback: 'Sprawdź dzielenie: (100 − 50) : 10 = 5 ml. Patrzenie z góry wywołuje błąd paralaksy!'
      - text: '5 ml; patrząc pod lekkim kątem od dołu'
        feedback: Patrzenie pod kątem wywołuje błąd paralaksy – oczy muszą być na wysokości powierzchni cieczy.
    explanation: |
      Różnica między kreskami wynosi $100\ \text{ml} - 50\ \text{ml} = 50\ \text{ml}$. Dzielimy ją przez $10$ równych odstępów:

      $$
      \frac{50\ \text{ml}}{10} = 5\ \text{ml}
      $$

      Poziom wody odczytujemy na wprost, przy dolnym brzegu wklęsłego menisku.
  - question: '4. Cztery pomiary czasu staczania się puszki dały wyniki: 5,0 s; 5,4 s; 5,1 s; 5,3 s. Jakie są średnia oraz niepewność oszacowana jako połowa rozrzutu?'
    options:
      - text: 'średnia 5,2 s; niepewność 0,2 s'
        correct: true
      - text: 'średnia 5,2 s; niepewność 0,4 s'
        feedback: 0,4 s to cały rozrzut (5,4 − 5,0), a niepewność szacujemy jako jego połowę.
      - text: 'średnia 5,3 s; niepewność 0,1 s'
    explanation: |
      Najpierw sumujemy cztery wyniki ($5{,}0 + 5{,}4 + 5{,}1 + 5{,}3 = 20{,}8\ \text{s}$) i dzielimy przez $4$:

      $$
      \frac{20{,}8\ \text{s}}{4} = 5{,}2\ \text{s}
      $$

      Następnie wyznaczamy rozrzut ($5{,}4\ \text{s} - 5{,}0\ \text{s} = 0{,}4\ \text{s}$) i bierzemy jego połowę:

      $$
      \frac{0{,}4\ \text{s}}{2} = 0{,}2\ \text{s}
      $$
  - question: '5. W tabeli zmierzono okres wahadła T [s] dla kilku długości nici l [cm]. Które zdanie o budowaniu tabeli i wykresu jest prawdziwe?'
    options:
      - text: 'Jednostki [cm] i [s] wpisujemy w nagłówkach; długość l trafia na oś poziomą, a okres T na pionową.'
        correct: true
      - text: 'Jednostki wpisujemy w każdej kratce tabeli, a okres T trafia na oś poziomą.'
        feedback: Jednostki piszemy raz w nagłówku, a zmienną niezależną (długość) odkładamy na osi poziomej.
      - text: 'Wartości długości wpisujemy w losowej kolejności, a oś poziomą skalujemy nierówno.'
  - question: '6. Dlaczego na wykresie z doświadczenia fizycznego zwykle rysujemy gładką linię trendu zamiast łamanej łączącej każdy punkt z kolejnym?'
    options:
      - text: 'ponieważ każdy pomiar ma niepewność, a gładka linia pokazuje ogólną, płynną zależność fizyczną'
        correct: true
      - text: 'ponieważ punkty pomiarowe nie służą do rysowania wykresu'
        feedback: Punkty pomiarowe wyznaczają przebieg linii – bez nich nie wiedzielibyśmy, gdzie ją poprowadzić.
      - text: 'ponieważ każdy wykres w fizyce musi być linią prostą'
        feedback: Zależność może być też gładką krzywą (jak stygnięcie herbaty lub okres wahadła)!
  - question: '7. Podczas ogrzewania wody w czajniku jej temperatura wzrosła z 14 °C do 26 °C w ciągu 6 minut. Jakie było średnie tempo ogrzewania?'
    options:
      - text: '2 °C/min'
        correct: true
      - text: '12 °C/min'
        feedback: 12 °C to całkowita zmiana w 6 minut – podziel ją jeszcze przez 6 min.
      - text: '0,5 °C/min'
        feedback: Podziel zmianę temperatury (12 °C) przez czas (6 min), nie na odwrót.
    explanation: |
      Najpierw obliczamy zmianę temperatury:

      $$
      \Delta T = 26\ \text{°C} - 14\ \text{°C} = 12\ \text{°C}
      $$

      Następnie dzielimy tę zmianę przez czas ogrzewania:

      $$
      \frac{12\ \text{°C}}{6\ \text{min}} = 2\ \text{°C/min}
      $$
  - question: '8. Wykres drogi od czasu dla rowerzystki składa się z trzech prostych odcinków: najpierw łagodnie w górę, potem poziomo, a na końcu bardzo stromo w górę. Co się działo?'
    options:
      - text: 'Najpierw jechała wolno, potem zrobiła postój, a na końcu jechała najszybciej.'
        correct: true
      - text: 'Najpierw jechała pod górkę, potem po płaskim, a na końcu pod stromą górę.'
        feedback: Uwaga – wykres drogi od czasu nie jest rysunkiem kształtu terenu! Stromizna mówi o prędkości, a poziom o postoju.
      - text: 'Przez cały czas jechała ze stałą prędkością.'
  - question: '9. Zaznacz wszystkie cechy rzetelnej notatki z doświadczenia i krytycznej analizy danych z innych źródeł.'
    multiple: true
    options:
      - text: 'wniosek odpowiada na pytanie badawcze i jest poparty liczbami'
        correct: true
      - text: 'w notatce podano konkretne źródła niedokładności pomiarów'
        correct: true
      - text: 'przy cudzym wykresie sprawdzamy źródło danych i czy oś pionowa nie jest sztucznie ucięta'
        correct: true
      - text: 'jeśli wyniki przeczą hipotezie, dopasowujemy hipotezę po pomiarach'
        feedback: Hipotezy zapisanej przed doświadczeniem nie zmieniamy po fakcie – we wniosku uczciwie zapisujemy, że się nie potwierdziła.
```

## Podsumowanie

Po rozdziałach 1 i 2 potrafisz:

- stawiać **pytania badawcze** i **sprawdzalne hipotezy** na podstawie obserwacji,
- planować **uczciwe doświadczenia** (jedna zmienna niezależna, zmienna zależna, warunki stałe),
- poprawnie odczytywać przyrządy (**zakres**, **działka elementarna**, brak **błędu paralaksy**), liczyć **średnią** i szacować **niepewność**,
- porządkować dane w **tabelach** i rysować **wykresy** z równą skalą oraz gładką linią trendu,
- wyznaczać **zmianę** ($\Delta$) i **tempo zmiany** oraz krytycznie oceniać **dane z innych źródeł**,
- pisać rzetelną **notatkę z doświadczenia**, bronić **wniosków** liczbami i prowadzić kulturalną **dyskusję wyników**.
