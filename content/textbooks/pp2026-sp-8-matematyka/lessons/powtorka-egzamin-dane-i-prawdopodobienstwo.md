---
title: "Powtórka przed egzaminem: dane, wykresy i prawdopodobieństwo"
requirements: ["kl7-8.4.3", "kl7-8.4.4", "kl7-8.4.6", "kl7-8.1.11", "kl7-8.p1.5"]
minutes: 45
status: szkic
goals:
  - 'poprawnie zinterpretujesz wykresy zależności drogi od czasu oraz wykresy ekonomiczne (w tym inflację),'
  - 'obliczysz średnią arytmetyczną oraz medianę i ocenisz, która miara lepiej opisuje dany zbiór danych,'
  - 'zliczysz pary możliwości za pomocą reguły mnożenia i wyznaczysz prawdopodobieństwo zdarzeń losowych,'
  - 'przeanalizujesz interdyscyplinarne dane klimatyczno-energetyczne i wyciągniesz z nich wnioski liczbowe.'
keywords: [wykres drogi, inflacja, średnia arytmetyczna, mediana, reguła mnożenia, prawdopodobieństwo, dane energetyczne, ślad węglowy]
---

## Nagłówek, na który łapie się pół internetu

Wyobraź sobie nagłówek z portalu informacyjnego: *„Świetna wiadomość! Inflacja spadła z 12% do 6%, czyli zakupy w sklepach staniały o połowę!”*

Brzmi kusząco, ale matematycznie jest to **kompletny błąd**. Inflacja mierzy **tempo wzrostu cen**. Dopóki inflacja jest **dodatnia** ($6\% > 0\%$), ceny w sklepach nadal **rosną** – tylko wolniej niż rok wcześniej! Ceny spadają dopiero przy ujemnej inflacji (deflacji).

Właśnie takie krytyczne czytanie wykresów, tabel, statystyk i szans losowych to jeden z najpraktyczniejszych działów na egzaminie ósmoklasisty i w codziennym życiu.

## Pigułka 1: Wykresy drogi oraz wykresy ekonomiczne

### Wykres zależności drogi od czasu

```scene
model: fizyka/ruch-wykresy
title: 'Wykres drogi od czasu – przypomnij i sprawdź'
caption: 'Pojazd zostawia na drodze ślad co 1 s, a pod drogą rysują się wykresy drogi od czasu $s(t)$ i prędkości od czasu $v(t)$. Pojazd jest narysowany umownie. Przycisk w scenie uruchamia przejazd od nowa. W krokach z pytaniem rachunek jest ukryty.'
height: 470
params: { ruch: etapy, etapy: [[4, 2], [2, 0], [4, 5]], n1: rower, rachunek: brak }
controls:
  - id: rachunek
    label: Rachunek
    type: choice
    value: brak
    options: [{ value: brak, label: ukryty }, { value: sr, label: prędkość średnia }]
steps:
  - title: 'Przypomnij: trzy kształty wykresu'
    text: 'Rower jedzie $4\ \text{s}$ wolno, stoi $2\ \text{s}$, a potem jedzie $4\ \text{s}$ szybciej. Znajdź na wykresie $s(t)$ odcinek łagodny, poziomy i stromy. Który z nich to postój?'
    state: { etapy: [[4, 2], [2, 0], [4, 5]], rachunek: brak, graj: true }
  - title: Sprawdź
    text: 'Poziomy odcinek to **postój**: czas płynie, a droga stoi w miejscu (na wykresie $v(t)$ linia leży wtedy na osi czasu). Bardziej stromo – szybciej: $5\ \text{m/s}$ po postoju, $2\ \text{m/s}$ przed nim.'
    state: { etapy: [[4, 2], [2, 0], [4, 5]], rachunek: brak, graj: true }
  - title: 'Sprawdź: prędkość średnia z postojem'
    text: 'Ile wynosi prędkość średnia całego przejazdu? Pamiętaj: cała droga przez **cały** czas – razem z postojem.'
    state: { etapy: [[4, 2], [2, 0], [4, 5]], rachunek: brak, graj: true }
  - title: Odpowiedź
    text: 'Droga: $8 + 0 + 20 = 28\ \text{m}$, czas: $4 + 2 + 4 = 10\ \text{s}$, więc $v_{\text{śr}} = 28 : 10 = 2{,}8\ \text{m/s}$. Przerywana prosta na wykresie $s(t)$ łączy start z metą – jej nachylenie to prędkość średnia.'
    state: { etapy: [[4, 2], [2, 0], [4, 5]], rachunek: sr, graj: true }
  - title: 'Sprawdź: dwa równe odcinki drogi'
    text: 'Teraz $12\ \text{m}$ z prędkością $2\ \text{m/s}$, a potem $12\ \text{m}$ z prędkością $6\ \text{m/s}$. Czy prędkość średnia to $(2 + 6) : 2 = 4\ \text{m/s}$?'
    state: { etapy: [[6, 2], [2, 6]], rachunek: brak, graj: true }
  - title: Odpowiedź
    text: 'Nie. Wolna jazda trwa $6\ \text{s}$, szybka tylko $2\ \text{s}$. Cała droga $24\ \text{m}$ przez cały czas $8\ \text{s}$: $v_{\text{śr}} = 3\ \text{m/s}$. Wynik leży bliżej mniejszej prędkości, bo z nią pojazd jechał dłużej.'
    state: { etapy: [[6, 2], [2, 6]], rachunek: sr, graj: true }
  - title: Twoja kolej
    text: 'Przełącz rachunek na „ukryty” i uruchom przejazd jeszcze raz. Odczytaj z wykresu $s(t)$, jaką drogę pojazd przebył po $3\ \text{s}$, a jaką po $7\ \text{s}$.'
    state: { etapy: [[6, 2], [2, 6]], rachunek: sr, graj: false }
parts:
  - id: pojazd
    name: Rower
    text: 'Jedzie po prostej. Opis nad drogą podaje jego prędkość.'
  - id: slady
    name: Ślady
    text: 'Ślad w równych odstępach czasu. Gęsto – wolna jazda, rzadko – szybka, jeden na drugim – postój.'
  - id: wykres-s
    name: Wykres s(t)
    text: 'Droga od czasu: łagodny odcinek – wolna jazda, stromy – szybka, poziomy – postój.'
  - id: wykres-v
    name: Wykres v(t)
    text: 'Prędkość od czasu. W czasie postoju linia leży na osi czasu.'
  - id: rachunek
    name: Prędkość średnia
    text: 'Całą drogę dzielimy przez cały czas, razem z postojami.'
```

Kiedy patrzysz na wykres, na którym oś pozioma to **czas $t$**, a oś pionowa to **przebyta droga $s$**, trzy kształty mówią wszystko:
- **Odcinek rosnący łagodnie** – powolny ruch (mniejsza prędkość).
- **Odcinek rosnący stromo** – szybki ruch (większa prędkość, $v = \frac{\Delta s}{\Delta t}$).
- **Odcinek poziomy** – **postój**! Czas ucieka w prawo, ale odległość się nie zmienia.

```callout
kind: uwaga
title: Średnia prędkość całej trasy to NIE średnia prędkości odcinków!
text: |-
  Aby obliczyć prędkość średnią całej wycieczki, zawsze dziel **całą przebytą drogę** przez **cały czas podróży (łącznie z postojami!)**:

  $$
  v_{\text{śr}} = \frac{s_{\text{całk}}}{t_{\text{całk}}}
  $$
```

### Wykresy inflacji, cen i wynagrodzeń

- Gdy słupek lub krzywa inflacji rocznej jest **nad zerem** (np. $4\%$), ceny w tym roku wzrosły o $4\%$ w stosunku do roku poprzedniego.
- Gdy inflacja **maleje**, ale pozostaje dodatnia (np. z $11\%$ do $4\%$), oznacza to **wolniejszy wzrost cen**, a nie obniżkę cen!
- Aby porównać siłę nabywczą wynagrodzeń, zestawiamy procentowy wzrost pensji ze stopą inflacji: jeśli pensja wzrosła o $5\%$, a inflacja wyniosła $8\%$, to realnie można za nią kupić mniej niż rok wcześniej.

## Pigułka 2: Średnia arytmetyczna kontra mediana

```scene
model: matematyka/srednia-i-mediana
title: 'Średnia czy mediana? – przypomnij i sprawdź'
caption: 'Kropki to pensje w małej firmie, zielona – pensja właściciela (przeciągnij ją po osi albo użyj suwaka). Trójkąt pod osią to średnia, kreska – mediana. W krokach z pytaniem obie miary są ukryte.'
height: 460
params: { tryb: srednia, dane: firma }
controls:
  - { id: gosc, label: Pensja właściciela, type: slider, min: 0, max: 40000, step: 500, value: 30000, unit: zł }
  - { id: pokazSrednia, label: Pokaż średnią, type: toggle, value: false }
  - { id: pokazMediane, label: Pokaż medianę, type: toggle, value: false }
steps:
  - title: 'Przypomnij: dwie miary'
    text: 'Cztery osoby zarabiają po $5000\ \text{zł}$, a właściciel $30\,000\ \text{zł}$. Policz średnią i medianę, zanim przejdziesz dalej.'
    state: { zGosciem: true, gosc: 30000, pokazSrednia: false, pokazMediane: false }
  - title: Sprawdź
    text: 'Średnia: $50\,000 : 5 = 10\,000\ \text{zł}$ – nikt w firmie tyle nie zarabia. Mediana to środkowa liczba szeregu: $5000\ \text{zł}$. Typową pensję lepiej opisuje mediana.'
    state: { zGosciem: true, gosc: 30000, pokazSrednia: true, pokazMediane: true }
  - title: 'Sprawdź: kiedy miary się spotkają?'
    text: 'Przy jakiej pensji właściciela średnia byłaby równa medianie? Przesuń zieloną kropkę albo suwak.'
    state: { zGosciem: true, gosc: 30000, pokazSrednia: true, pokazMediane: true }
  - title: Odpowiedź
    text: 'Przy $5000\ \text{zł}$ – wtedy wszyscy zarabiają tyle samo i obie miary wynoszą $5000\ \text{zł}$. Im dalej odjeżdża wartość skrajna, tym dalej ucieka średnia, a mediana stoi w miejscu.'
    state: { zGosciem: true, gosc: 5000, pokazSrednia: true, pokazMediane: true }
  - title: 'Sprawdź: parzysta liczba danych'
    text: 'Bez właściciela zostają cztery pensje. Jak policzysz medianę, gdy danych jest parzyście wiele?'
    state: { zGosciem: false, pokazSrednia: false, pokazMediane: false }
  - title: Odpowiedź
    text: 'Bierzemy średnią dwóch środkowych liczb: $(5000 + 5000) : 2 = 5000\ \text{zł}$. Średnia też wynosi tu $5000\ \text{zł}$.'
    state: { zGosciem: false, pokazSrednia: true, pokazMediane: true }
parts:
  - id: goscie
    name: Pensje pracowników
    text: 'Jedna kropka = jedna osoba. Kropki o tej samej wartości stoją jedna na drugiej.'
  - id: odstajacy
    name: Pensja właściciela
    text: 'Wartość skrajna – przeciągnij ją po osi.'
  - id: srednia
    name: Średnia
    text: 'Suma podzielona przez liczbę danych – wrażliwa na wartości skrajne.'
  - id: mediana
    name: Mediana
    text: 'Środek szeregu uporządkowanego rosnąco – odporna na wartości skrajne.'
  - id: szereg
    name: Szereg uporządkowany
    text: 'Dane ustawione rosnąco. Wyróżniona liczba (albo dwie) to środek szeregu.'
```

```derivation
title: 'Przykład – pensje w pięcioosobowej firmie (średnia kontra mediana)'
intro: 'W małej firmie cztery osoby zarabiają po $5000\ \text{zł}$, a właściciel firmy $30\,000\ \text{zł}$. Porównujemy obie miary.'
idea: 'Średnia rozdziela wszystkie pieniądze po równo na każdą osobę, więc jedna bardzo duża pensja ją podnosi. Mediana to wartość stojąca pośrodku uporządkowanego szeregu – skrajne wyniki jej nie przesuwają.'
parts:
  - label: 'a) Średnia arytmetyczna'
    task: '\bar{x} = \frac{\text{suma pensji}}{\text{liczba osób}}'
    idea: 'Dodajemy pensje wszystkich pięciu osób i dzielimy przez $5$ – tyle dostałby każdy, gdyby podzielić pieniądze po równo.'
    steps:
      - eq: '\bar{x} = \frac{4 \cdot 5000 + 30\,000}{5}'
        op: 'Liczymy licznik: $20\,000 + 30\,000 = 50\,000$'
        why: 'Cztery jednakowe pensje to $4 \cdot 5000$ – mnożenie zastępuje dodawanie czterech takich samych liczb.'
      - eq: '\bar{x} = \frac{50\,000}{5} = 10\,000\ \text{zł}'
        note: 'Jedna bardzo wysoka liczba mocno „wyciągnęła” średnią w górę – nikt w firmie tyle nie zarabia!'
    final: '\bar{x} = 10\,000\ \text{zł}'
  - label: 'b) Mediana'
    idea: 'Porządkujemy pensje rosnąco. Danych jest $5$ – liczba nieparzysta – więc mediana to liczba dokładnie pośrodku: trzecia, bo przed nią i za nią stoją po dwie.'
    steps:
      - eq: '5000,\quad 5000,\quad \mathbf{5000},\quad 5000,\quad 30\,000'
        note: 'Pośrodku stoi dokładnie **$5000\ \text{zł}$** – mediana jest odporna na pojedyncze skrajne wyniki!'
    final: '\text{mediana} = 5000\ \text{zł}'
result: 'Średnia wynosi **$10\,000\ \text{zł}$**, natomiast mediana **$5000\ \text{zł}$** i znacznie lepiej oddaje typową pensję w firmie.'
```

```callout
kind: zapamietaj
title: Złota zasada liczenia mediany
text: |-
  Zanim wskażesz medianę, **ZAWSZE uporządkuj liczby od najmniejszej do największej!**
  - Dla **nieparzystej** liczby danych mediana to dokładnie środkowa liczba.
  - Dla **parzystej** liczby danych mediana to **średnia arytmetyczna dwóch środkowych liczb**.
```

## Pigułka 3: Reguła mnożenia i prawdopodobieństwo

```scene
model: matematyka/drzewko-i-tabelka-losowania
title: 'Reguła mnożenia i szanse – przypomnij i sprawdź'
caption: 'Tabelka par cyfr, tabelka $6 \times 6$ i losowanie kul. W krokach „Sprawdź” wynik i pola sprzyjające są zakryte – policz w myślach, potem przejdź dalej. Kliknij pole tabelki, żeby zobaczyć, dlaczego odpada; serią losowań sprawdzisz wynik doświadczalnie.'
height: 470
params: { widok: drzewko, temat: cyfry, warunek: liczba-rozne, ukryj: false }
controls:
  - { id: dopelnienie, label: Pokaż dopełnienie, type: toggle, value: false }
  - { id: czerwone, label: Kule czerwone, type: slider, min: 1, max: 9, step: 1, value: 3 }
steps:
  - title: 'Sprawdź: liczby dwucyfrowe o różnych cyfrach'
    text: 'Ile jest liczb dwucyfrowych o **różnych** cyfrach? Zacznij od cyfry dziesiątek – czy może nią być zero?'
    state: { widok: drzewko, temat: cyfry, warunek: liczba-rozne, ukryj: true }
  - title: Odpowiedź
    text: 'Dziesiątki: $9$ cyfr (bez zera). Jedności: też $9$ – zero już wolno, ale nie wolno powtórzyć cyfry dziesiątek. Razem $9 \cdot 9 = 81$ liczb.'
    state: { widok: drzewko, temat: cyfry, warunek: liczba-rozne, ukryj: false }
  - title: 'Sprawdź: iloczyn oczek parzysty'
    text: 'Rzucamy dwa razy kostką. Jakie jest prawdopodobieństwo, że **iloczyn** oczek będzie parzysty? Podpowiedź: łatwiej policzyć, kiedy jest nieparzysty.'
    state: { widok: symulator, zdarzenie: iloczyn-parzysty, ukryj: true, dopelnienie: false, proby: 0 }
  - title: Odpowiedź
    text: 'Iloczyn jest nieparzysty tylko wtedy, gdy obie liczby są nieparzyste: $3 \cdot 3 = 9$ par (fioletowe). Zatem $P = 1 - \frac{9}{36} = \frac{27}{36} = \frac{3}{4}$.'
    state: { widok: symulator, zdarzenie: iloczyn-parzysty, ukryj: false, dopelnienie: true, proby: 0 }
  - title: 'Sprawdź: losowanie kuli'
    text: 'W worku są $3$ kule czerwone i $5$ niebieskich. Jakie jest prawdopodobieństwo wylosowania kuli czerwonej?'
    state: { widok: symulator, zdarzenie: czerwona, czerwone: 3, zielone: 0, niebieskie: 5, ukryj: true, dopelnienie: false, proby: 0 }
  - title: Odpowiedź
    text: 'Wszystkich kul jest $3 + 5 = 8$, czerwonych – $3$, więc $P = \frac{3}{8}$.'
    state: { widok: symulator, zdarzenie: czerwona, czerwone: 3, zielone: 0, niebieskie: 5, ukryj: false, dopelnienie: false, proby: 0 }
  - title: Twoja kolej
    text: 'Wykonaj serię $100$ losowań i porównaj częstość z prawdopodobieństwem $\frac{3}{8}$. Potem zmień suwakiem liczbę kul czerwonych i sprawdź, jak zmienia się $P$.'
    state: { widok: symulator, zdarzenie: czerwona, czerwone: 3, zielone: 0, niebieskie: 5, ukryj: false, dopelnienie: false, proby: 0 }
parts:
  - id: wzor
    name: Reguła mnożenia
    text: 'Liczba możliwości na pierwszym miejscu razy liczba możliwości na drugim.'
  - id: cyfry-pierwsze
    name: Cyfra dziesiątek
    text: 'Wiersze tabelki. Zero na początku odpada – to byłaby liczba jednocyfrowa.'
  - id: cyfry-drugie
    name: Cyfra jedności
    text: 'Kolumny tabelki. Zero wolno, ale cyfra nie może się powtórzyć.'
  - id: pola
    name: Pola tabelki
    text: 'Każde pole to jedna liczba dwucyfrowa. Kliknij przekreślone pole – scena powie, dlaczego odpada.'
```

- **Reguła mnożenia:** jeśli pierwszy element pary wybieramy na $m$ sposobów, a drugi (niezależnie) na $n$ sposobów, to łącznie istnieje **$m \cdot n$** różnych par. Przy tworzeniu liczb dwucyfrowych pamiętaj, że **cyfra dziesiątek nie może być zerem**, a przy zapisie „o różnych cyfrach” liczba wyborów na drugim miejscu zmniejsza się o $1$.
- **Prawdopodobieństwo zdarzenia $A$:**

  $$
  P(A) = \frac{\text{liczba wyników sprzyjających zdarzeniu } A}{\text{liczba wszystkich możliwych wyników}}
  $$

  Ten wzór stosujemy, gdy wszystkie wyniki są jednakowo prawdopodobne. Zawsze zachodzi $0 \le P(A) \le 1$. Zdarzenie niemożliwe ma prawdopodobieństwo $0$, a zdarzenie pewne – równe $1$. Przy dwukrotnym rzucie kostką wszystkich par wyników jest zawsze $6 \cdot 6 = 36$.

## Zadanie interdyscyplinarne: energia słoneczna i ślad węglowy

Matematyka świetnie łączy się z fizyką, geografią i troską o klimat. Rodzina Kowalskich zamontowała na dachu instalację fotowoltaiczną i spisała produkcję energii elektrycznej (w kilowatogodzinach, $\text{kWh}$) w sześciu wybranych miesiącach roku:

| Miesiąc | Styczeń | Marzec | Maj | Lipiec | Wrzesień | Listopad |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Produkcja energii [kWh]** | $120$ | $360$ | $600$ | $720$ | $420$ | $180$ |

Przyjmijmy typowe dla Polski wskaźniki: każda $1\ \text{kWh}$ czystej energii z paneli słonecznych pozwala uniknąć emisji **$0{,}7\ \text{kg}$ dwutlenku węgla ($\text{CO}_2$)** z elektrowni konwencjonalnych oraz daje średnio **$1{,}10\ \text{zł}$** oszczędności na rachunku za prąd.

```reveal
title: Analiza interdyscyplinarna – fotowoltaika w liczbach
prompt: 'Na podstawie tabeli oblicz: a) średnią arytmetyczną oraz medianę miesięcznej produkcji prądu w podanych sześciu miesiącach; b) ile razy więcej energii wyprodukowano w lipcu niż w styczniu (i dlaczego tak się dzieje?); c) ile ton $\text{CO}_2$ udało się uniknąć łącznie w tych sześciu miesiącach; d) ile złotych zaoszczędziła rodzina w tych sześciu miesiącach.'
hint: 'Najpierw zsumuj wszystkie sześć liczb z tabeli, a do mediany koniecznie uporządkuj je od najmniejszej do największej! Pamiętaj, że $1\ \text{tona} = 1000\ \text{kg}$.'
idea: 'Każdy podpunkt to osobny rachunek na danych z tabeli. Łączna produkcja z sześciu miesięcy ($2400\ \text{kWh}$, liczymy ją przy średniej) przyda się też w punktach c) i d).'
parts:
  - label: 'a) Średnia arytmetyczna'
    task: '\bar{x} = \frac{120 + 360 + 600 + 720 + 420 + 180}{6}'
    idea: 'Średnia to suma wszystkich wyników podzielona przez ich liczbę – tyle wypadałoby na każdy miesiąc, gdyby produkcja rozłożyła się po równo.'
    steps:
      - eq: '120 + 360 + 600 + 720 + 420 + 180 = 2400\ \text{kWh}'
        op: 'Dzielimy sumę przez $6$ – tyle miesięcy jest w tabeli'
      - eq: '\bar{x} = \frac{2400}{6} = 400\ \text{kWh}'
    final: '\bar{x} = 400\ \text{kWh}'
  - label: 'a) Mediana'
    idea: 'Mediana to wartość środkowa uporządkowanego szeregu. Danych jest $6$ – liczba parzysta – więc pośrodku stoją dwie liczby, a mediana to ich średnia.'
    steps:
      - eq: '120,\ 180,\ \mathbf{360},\ \mathbf{420},\ 600,\ 720'
        op: 'Bierzemy średnią dwóch środkowych liczb'
        why: 'Przed $360$ stoją dwie liczby i za $420$ też dwie – środek szeregu wypada dokładnie między nimi.'
      - eq: '\text{mediana} = \frac{360 + 420}{2} = \frac{780}{2} = 390\ \text{kWh}'
    final: '\text{mediana} = 390\ \text{kWh}'
  - label: 'b) Lipiec a styczeń'
    task: '\frac{720}{120}'
    idea: '„Ile razy więcej” to pytanie o iloraz: produkcję z lipca dzielimy przez produkcję ze stycznia.'
    final: '\frac{720}{120} = 6'
  - label: 'c) Uniknięta emisja $\text{CO}_2$'
    task: '2400 \cdot 0{,}7\ \text{kg}'
    idea: 'Każda $1\ \text{kWh}$ z paneli to $0{,}7\ \text{kg}$ $\text{CO}_2$ mniej, więc łączną produkcję mnożymy przez $0{,}7\ \text{kg}$, a wynik zamieniamy na tony.'
    steps:
      - eq: '2400 \cdot 0{,}7\ \text{kg} = 1680\ \text{kg}'
        op: 'Zamieniamy na tony: dzielimy przez $1000$'
        why: '$1\ \text{t} = 1000\ \text{kg}$, więc ton jest $1000$ razy mniej niż kilogramów – przecinek przesuwamy o trzy miejsca w lewo.'
      - eq: '1680\ \text{kg} = 1{,}68\ \text{t CO}_2'
    final: '\text{uniknięta emisja} = 1{,}68\ \text{t CO}_2'
  - label: 'd) Oszczędność'
    task: '2400 \cdot 1{,}10\ \text{zł}'
    idea: 'Każda $1\ \text{kWh}$ to średnio $1{,}10\ \text{zł}$ mniej na rachunku, więc łączną produkcję mnożymy przez $1{,}10\ \text{zł}$. W pamięci: $2400 \cdot 1{,}1$ to $2400$ i jeszcze jedna dziesiąta z $2400$, czyli $240$.'
    final: '2400 \cdot 1{,}10\ \text{zł} = 2640\ \text{zł}'
result: '**a)** Średnia to **$400\ \text{kWh}$**, a mediana **$390\ \text{kWh}$**. **b)** W lipcu wyprodukowano **$6$ razy więcej** energii – w Polsce latem dzień trwa nawet 16–17 godzin, Słońce wznosi się znacznie wyżej nad horyzontem, a zachmurzenie bywa mniejsze niż zimą. **c)** Uniknięto emisji **$1{,}68\ \text{t CO}_2$**. **d)** Rodzina zaoszczędziła **$2640\ \text{zł}$**.'
```

```callout
kind: ciekawostka
title: Pomysł na szybki projekt domowy
text: |-
  Obejrzyj z dorosłymi ostatni rachunek za prąd w domu i sprawdź, ile $\text{kWh}$ zużywa gospodarstwo domowe w ciągu jednego miesiąca. Pomnóż tę liczbę przez $0{,}7\text{ kg}$, aby oszacować miesięczny ślad węglowy związany z elektrycznością, a potem sprawdź, ile $\text{CO}_2$ oszczędza choćby $10\%$ mniejsze zużycie energii!
```

## Trening w stylu egzaminu ósmoklasisty

```order
task: 'Ułóż poniższe zdarzenia losowe od NAJMNIEJ prawdopodobnego do NAJBARDZIEJ prawdopodobnego.'
items:
  - 'Wyrzucenie sumy oczek równej 13 w rzucie dwiema sześciennymi kostkami'
  - 'Wyrzucenie dwóch szóstek w rzucie dwiema sześciennymi kostkami'
  - 'Wyrzucenie szóstki w jednym rzucie kostką'
  - 'Wyrzucenie reszki w jednym rzucie symetryczną monetą'
  - 'Wyrzucenie liczby oczek mniejszej od 6 w jednym rzucie kostką'
  - 'Wyrzucenie liczby oczek mniejszej od 7 w jednym rzucie kostką'
```

```reveal
title: Zadanie 1 (E8) – Wycieczka rowerowa i prędkość średnia
prompt: 'Rowerzysta wyruszył o godzinie 10:00. Do 11:00 przejechał $20\ \text{km}$. Następnie od 11:00 do 11:30 odpoczywał na ławce, a od 11:30 do 12:30 pokonał ostatnie $25\ \text{km}$. Oblicz prędkość rowerzysty na pierwszym etapie oraz średnią prędkość całej wycieczki.'
hint: 'W średniej prędkości całej wycieczki uwzględnij pełny czas od 10:00 do 12:30 – razem z postojem!'
idea: 'Prędkość to droga podzielona przez czas, $v = \frac{s}{t}$ – ile kilometrów przypada na jedną godzinę. Prędkość średnia całej wycieczki to cała droga przez cały czas, razem z postojem.'
parts:
  - label: 'a) Prędkość na pierwszym etapie'
    task: 'v_1 = \frac{s_1}{t_1}'
    idea: 'Od 10:00 do 11:00 minęła $1\ \text{h}$, a rowerzysta przejechał $20\ \text{km}$.'
    final: 'v_1 = \frac{20\ \text{km}}{1\ \text{h}} = 20\ \text{km/h}'
  - label: 'b) Prędkość średnia całej wycieczki'
    task: 'v_{\text{śr}} = \frac{s_{\text{całk}}}{t_{\text{całk}}}'
    idea: 'Dzielimy całą drogę przez cały czas od 10:00 do 12:30 – z postojem, bo ten czas też minął w trasie. Od 10:00 do 12:30 to $2$ godziny i $30$ minut, a $30$ minut to pół godziny, więc $t_{\text{całk}} = 2{,}5\ \text{h}$.'
    steps:
      - eq: 'v_{\text{śr}} = \frac{(20 + 25)\ \text{km}}{2{,}5\ \text{h}}'
        op: 'Dodajemy drogi: $s_{\text{całk}} = 20 + 25 = 45\ \text{km}$'
      - eq: 'v_{\text{śr}} = \frac{45\ \text{km}}{2{,}5\ \text{h}}'
        op: 'Mnożymy licznik i mianownik przez $10$'
        why: 'Ułamek się nie zmienia, gdy licznik i mianownik pomnożymy przez tę samą liczbę, a znika przecinek. $\frac{450}{25}$ łatwo podzielić w pamięci: $25 \cdot 18 = 450$.'
      - eq: 'v_{\text{śr}} = \frac{450}{25} = 18\ \text{km/h}'
    final: 'v_{\text{śr}} = 18\ \text{km/h}'
result: 'Na pierwszym etapie rowerzysta jechał z prędkością **$20\ \text{km/h}$**, a średnia prędkość całej wycieczki wyniosła **$18\ \text{km/h}$**.'
```

```reveal
title: Zadanie 2 (E8) – Reguła mnożenia z zerem
prompt: 'Ile można utworzyć wszystkich liczb dwucyfrowych o RÓŻNYCH cyfrach, korzystając wyłącznie ze zbioru cyfr $\{0, 2, 5, 7, 9\}$?'
hint: 'Pamiętaj, że liczba dwucyfrowa nie może zaczynać się od cyfry $0$, ale zero może stać na miejscu jedności!'
idea: 'Reguła mnożenia: jeśli cyfrę dziesiątek wybieramy na $m$ sposobów, a do każdego takiego wyboru cyfrę jedności na $n$ sposobów, to liczb jest $m \cdot n$ – tyle, ile pól w tabelce o $m$ wierszach i $n$ kolumnach.'
parts:
  - label: 'a) Cyfra dziesiątek'
    idea: 'Cyfrą dziesiątek może być $2$, $5$, $7$ albo $9$. Zero odpada, bo liczba zaczynająca się od zera byłaby jednocyfrowa ($05 = 5$).'
    final: 'm = 4'
  - label: 'b) Cyfra jedności'
    idea: 'Cyfry mają być różne, więc jedną z pięciu cyfr zużyliśmy już na miejscu dziesiątek. Zero może stać na miejscu jedności, więc zostają $5 - 1 = 4$ cyfry – niezależnie od tego, którą cyfrę wybraliśmy na dziesiątki.'
    final: 'n = 4'
  - label: 'c) Wszystkie liczby'
    task: 'm \cdot n'
    idea: 'Każdą z $4$ cyfr dziesiątek łączymy z każdą z $4$ pasujących do niej cyfr jedności.'
    final: 'm \cdot n = 4 \cdot 4 = 16'
result: 'Można utworzyć dokładnie **$16$ takich liczb dwucyfrowych**.'
```

```reveal
title: Zadanie 3 (E8) – Losowanie i dokładanie kul
prompt: 'W pudełku znajduje się $6$ kul białych oraz $9$ kul czarnych. a) Jakie jest prawdopodobieństwo wylosowania kuli białej? b) Ile kul białych trzeba dołożyć do pudełka, aby prawdopodobieństwo wylosowania kuli białej wzrosło do $\frac{1}{2}$?'
hint: 'Aby szansa wylosowania kuli białej była równa dokładnie połowie, liczba kul białych musi zrównać się z liczbą kul czarnych!'
parts:
  - label: 'a) Prawdopodobieństwo kuli białej'
    task: 'P(\text{biała}) = \frac{\text{liczba kul białych}}{\text{liczba wszystkich kul}}'
    idea: 'Każda kula ma taką samą szansę, więc prawdopodobieństwo to ułamek: wyniki sprzyjające (kule białe) przez wszystkie wyniki (wszystkie kule). Wszystkich kul jest $6 + 9 = 15$.'
    steps:
      - eq: 'P(\text{biała}) = \frac{6}{15}'
        op: 'Skracamy ułamek przez $3$'
        why: 'Licznik i mianownik dzielimy przez ich wspólny dzielnik $3$ – ułamek się nie zmienia, a jest w najprostszej postaci.'
      - eq: 'P(\text{biała}) = \frac{2}{5}'
    final: 'P(\text{biała}) = \frac{2}{5}'
  - label: 'b) Ile kul dołożyć? Sposób 1 – bez równania'
    task: '9 - 6'
    idea: 'Kul czarnych wciąż jest $9$. Prawdopodobieństwo $\frac{1}{2}$ znaczy, że białe stanowią połowę wszystkich kul – czyli białych musi być tyle samo co czarnych, $9$. Dokładamy brakującą różnicę.'
    final: '9 - 6 = 3'
  - label: 'b) Ile kul dołożyć? Sposób 2 – z równaniem'
    task: '\frac{6 + x}{15 + x} = \frac{1}{2}'
    idea: 'Oznaczamy liczbę dołożonych kul białych przez $x$. Wtedy białych jest $6 + x$, a wszystkich $15 + x$ – zapisujemy prawdopodobieństwo i przyrównujemy je do $\frac{1}{2}$.'
    steps:
      - eq: '\frac{6 + x}{15 + x} = \frac{1}{2}'
        op: 'Mnożymy na krzyż'
        why: 'To skrót mnożenia obu stron przez oba mianowniki, $2(15 + x)$: po lewej skraca się $15 + x$, po prawej $2$. Wolno, bo $15 + x$ nie jest zerem.'
      - eq: '2(6 + x) = 15 + x'
        op: 'Wymnażamy nawias: $2 \cdot 6 = 12$, $2 \cdot x = 2x$'
      - eq: '12 + 2x = 15 + x'
        op: 'Odejmujemy $x$ od obu stron'
        why: 'Zbieramy niewiadome po jednej stronie: $2x - x = x$.'
      - eq: '12 + x = 15'
        op: 'Odejmujemy $12$ od obu stron'
      - eq: 'x = 3'
    final: 'x = 3'
result: '**a)** Prawdopodobieństwo wylosowania kuli białej wynosi **$\frac{2}{5}$**. **b)** Trzeba dołożyć **$3$ kule białe**.'
```

## Sprawdź się

```quiz
title: Powtórka E8 – wykresy, statystyka i prawdopodobieństwo
questions:
  - question: 'W 2023 roku roczna inflacja wyniosła $11\%$, a w 2024 roku obniżyła się do $4\%$. Który z poniższych wniosków jest PRAWDZIWY?'
    options:
      - text: 'W 2024 roku ceny nadal rosły, ale wolniej niż w 2023 roku.'
        correct: true
      - text: 'W 2024 roku ceny w sklepach spadły o $7\%$.'
        feedback: 'Spadła stopa inflacji (o $7$ punktów procentowych), ale przy dodatniej inflacji $4\%$ same ceny nadal poszły w górę!'
      - text: 'W 2024 roku ceny były takie same jak w 2023 roku.'
        feedback: 'Niezmienione ceny oznaczałyby inflację równą $0\%$.'
      - text: 'W 2024 roku ceny były niższe niż w 2022 roku.'
        feedback: 'Ceny rosły zarówno w 2023 roku ($+11\%$), jak i w 2024 roku ($+4\%$), więc są wyraźnie wyższe.'
    explanation: 'Dodatnia inflacja oznacza wzrost poziomu cen. Mniejsza, ale wciąż dodatnia inflacja oznacza jedynie wolniejsze tempo tego wzrostu.'
  - question: 'Uczeń otrzymał na kartkówkach następujące oceny: $5,\ 2,\ 4,\ 5,\ 3,\ 4$. Ile wynosi mediana tych ocen?'
    options:
      - text: '$4$'
        correct: true
      - text: '$4{,}5$'
        feedback: 'Uwaga! Liczba $4{,}5$ wychodzi wtedy, gdy zapomni się uporządkować oceny rosnąco przed wybraniem dwóch środkowych!'
      - text: '$3{,}5$'
        feedback: 'Uporządkuj najpierw oceny od najmniejszej: $2, 3, 4, 4, 5, 5$, i spójrz na dwie środkowe.'
      - text: '$3{,}83$'
        feedback: 'To jest przybliżona średnia arytmetyczna ($\frac{23}{6}$), a pytanie dotyczy mediany!'
    explanation: |
      Najpierw porządkujemy oceny rosnąco:

      $$
      2,\quad 3,\quad \mathbf{4,\quad 4},\quad 5,\quad 5
      $$

      Liczba ocen jest parzysta ($6$), więc mediana to średnia dwóch środkowych wartości:

      $$
      \text{mediana} = \frac{4 + 4}{2} = 4
      $$
  - question: 'Średnia arytmetyczna czterech liczb wynosi $12$. Po dopisaniu piątej liczby średnia wzrosła do $14$. Jaką liczbę dopisano?'
    options:
      - text: '$22$'
        correct: true
      - text: '$16$'
        feedback: 'Sprawdź: gdyby dopisać $16$, suma pięciu liczb wyniosłaby $48 + 16 = 64$, a średnia $64 : 5 = 12{,}8$, za mało!'
      - text: '$14$'
        feedback: 'Dopisanie liczby $14$ dałoby średnią $\frac{48 + 14}{5} = 12{,}4$.'
      - text: '$20$'
        feedback: 'Suma pięciu liczb musi wynosić $5 \cdot 14 = 70$, a suma pierwszych czterech to $4 \cdot 12 = 48$. Odejmij $70 - 48$!'
    explanation: |
      Obliczamy sumę pierwszych czterech liczb oraz sumę wszystkich pięciu liczb:

      $$
      4 \cdot 12 = 48, \qquad 5 \cdot 14 = 70
      $$

      Różnica tych sum daje dopisaną piątą liczbę:

      $$
      70 - 48 = 22
      $$
  - question: 'W lodziarni do wyboru jest $6$ smaków lodów i $4$ rodzaje posypek. Na ile różnych sposobów można zamówić deser złożony z jednej gałki lodów i jednej posypki?'
    options:
      - text: '$24$'
        correct: true
      - text: '$10$'
        feedback: 'Gdy wybieramy parę (smak ORAZ posypkę), liczby możliwości MNOŻYMY, a nie dodajemy!'
      - text: '$12$'
        feedback: 'Do każdego z $6$ smaków można dobrać każdą z $4$ posypek: $6 \cdot 4 = 24$.'
      - text: '$36$'
        feedback: 'Posypek jest $4$, a nie $6$, więc mamy $6 \cdot 4 = 24$ zestawy.'
    explanation: 'Z reguły mnożenia liczba zestawów wynosi $6 \cdot 4 = 24$.'
  - question: 'Rzucamy dwukrotnie sześcienną kostką do gry. Jakie jest prawdopodobieństwo, że suma wyrzuconych oczek jest równa $9$?'
    options:
      - text: '$\frac{1}{9}$'
        correct: true
      - text: '$\frac{1}{12}$'
        feedback: 'Policz wszystkie pary (pierwszy rzut, drugi rzut) dające $9$: $(3, 6)$, $(4, 5)$, $(5, 4)$ i $(6, 3)$ – są dokładnie $4$ takie pary!'
      - text: '$\frac{1}{6}$'
        feedback: 'Prawdopodobieństwo $\frac{6}{36} = \frac{1}{6}$ dotyczy sumy równej $7$, a dla $9$ sprzyjających par jest mniej.'
      - text: '$\frac{1}{18}$'
        feedback: 'Uwaga: pary $(3, 6)$ i $(6, 3)$ oraz $(4, 5)$ i $(5, 4)$ to cztery różne wyniki dwukrotnego rzutu!'
    explanation: |
      Wszystkich równoprawdopodobnych par wyników w dwóch rzutach kostką jest:

      $$
      6 \cdot 6 = 36
      $$

      Sumę $9$ dają dokładnie cztery pary: $(3, 6)$, $(4, 5)$, $(5, 4)$ oraz $(6, 3)$. Zatem prawdopodobieństwo wynosi:

      $$
      P = \frac{4}{36} = \frac{1}{9}
      $$
```

## Podsumowanie

- Na **wykresie drogi od czasu** poziomy odcinek oznacza postój, a prędkość średnią całej trasy liczymy jako całkowitą drogę przez całkowity czas (z postojami).
- **Spadek dodatniej inflacji** oznacza wolniejszy wzrost cen, a nie ich obniżkę.
- **Mediana** wymaga wcześniejszego uporządkowania danych i – w przeciwieństwie do średniej arytmetycznej – nie ulega zniekształceniu przez pojedynczą wartość odstającą.
- **Reguła mnożenia** ($m \cdot n$) pozwala szybko zliczać pary i tworzyć liczby dwucyfrowe bez żmudnego wypisywania.
- **Prawdopodobieństwo** to zawsze ułamek z przedziału od $0$ do $1$, a przy dwóch rzutach kostką tabelka $6 \times 6$ ma zawsze $36$ pól.
