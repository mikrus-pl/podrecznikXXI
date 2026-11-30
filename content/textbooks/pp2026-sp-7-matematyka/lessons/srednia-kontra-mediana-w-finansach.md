---
title: 'Średnia arytmetyczna kontra mediana: kiedy średnia myli?'
requirements: ["kl7-8.4.4", "kl7-8.4.5"]
minutes: 45
status: szkic
goals:
  - 'obliczysz średnią arytmetyczną oraz medianę dla nieparzystej i parzystej liczby danych,'
  - 'wyjaśnisz, dlaczego jedna wartość skrajna potrafi silnie zniekształcić średnią arytmetyczną, nie zmieniając mediany,'
  - 'dobierzesz właściwą miarę (średnią lub medianę) do opisu wynagrodzeń, cen mieszkań oraz domowego budżetu,'
  - 'krytycznie zinterpretujesz komunikaty oparte na „średnich” danych finansowych.'
keywords: [średnia arytmetyczna, mediana, wartość skrajna, wartość odstająca, wynagrodzenia, analiza danych finansowych]
---

## Ogłoszenie o pracę za „średnio 10 000 zł”

Przeglądasz ogłoszenia o pracę w małej, pięcioosobowej firmie. Wielki napis głosi: **„Średnie zarobki w naszym zespole to aż 10 000 zł miesięcznie!”**. Brzmi świetnie, prawda?

Zanim wyślesz zgłoszenie, spójrz na rzeczywistą listę wypłat wszystkich pięciu osób w tej firmie:

| stanowisko | pracownik 1 | pracownik 2 | pracownik 3 | pracownik 4 | prezes |
|---|---:|---:|---:|---:|---:|
| wynagrodzenie | $5000\ \text{zł}$ | $5000\ \text{zł}$ | $5000\ \text{zł}$ | $5000\ \text{zł}$ | $30\,000\ \text{zł}$ |

```scene
model: matematyka/srednia-i-mediana
title: Prezes i czworo pracowników – średnia ucieka, mediana stoi
caption: 'Każda kropka to jedna pensja. Zieloną kropkę – pensję prezesa – przeciągnij po osi albo ustaw suwakiem. Trójkąt pod osią to średnia, kreska – mediana.'
height: 460
params: { tryb: srednia, dane: firma, osDo: 80000, daleko: false, pokazSrednia: true }
controls:
  - { id: gosc, label: Pensja prezesa, type: slider, min: 0, max: 80000, step: 500, value: 30000, unit: zł }
  - { id: zGosciem, label: Prezes w zestawie, type: toggle, value: true }
  - { id: pokazMediane, label: Pokaż medianę, type: toggle, value: true }
steps:
  - title: Czworo pracowników
    text: 'Czworo pracowników zarabia po $5000\ \text{zł}$ – kropki stoją jedna na drugiej. Średnia: $5000\ \text{zł}$.'
    focus: goscie
    state: { zGosciem: false, gosc: 30000, pokazMediane: false }
  - title: Dochodzi prezes
    text: 'Prezes zarabia $30\,000\ \text{zł}$. Średnia skacze do $\frac{50\,000}{5} = 10\,000\ \text{zł}$ – a nikt poza prezesem nie zarabia nawet w pobliżu tej kwoty.'
    focus: srednia
    state: { zGosciem: true, gosc: 30000, pokazMediane: false }
  - title: Mediana – środek szeregu
    text: 'Pensje rosnąco: $5000, 5000, \mathbf{5000}, 5000, 30\,000$. Środkowa, trzecia liczba to mediana: $5000\ \text{zł}$ – typowa wypłata w tej firmie.'
    focus: szereg
    state: { zGosciem: true, gosc: 30000, pokazMediane: true }
  - title: Prezes daje sobie podwyżkę
    text: 'Przesuń pensję prezesa w prawo. Trójkąt średniej jedzie za nią – przy $40\,000\ \text{zł}$ średnia to już $12\,000\ \text{zł}$.'
    focus: odstajacy
    state: { zGosciem: true, gosc: 40000, pokazMediane: true }
  - title: Mediana ani drgnie
    text: 'Prezes podnosi sobie pensję aż do $80\,000\ \text{zł}$. Średnia skacze do $\frac{100\,000}{5} = 20\,000\ \text{zł}$, a kreska mediany stoi na $5000\ \text{zł}$: zmiana największej liczby nie zmienia środka szeregu.'
    focus: mediana
    state: { zGosciem: true, gosc: 80000, pokazMediane: true }
parts:
  - id: goscie
    name: Pensje pracowników
    text: 'Jedna kropka = jedna osoba. Równe pensje stoją jedna na drugiej.'
  - id: odstajacy
    name: Pensja prezesa
    text: 'Wartość skrajna. Przeciągnij ją i patrz, co robi średnia, a co mediana.'
  - id: srednia
    name: Średnia
    text: 'Suma wszystkich pensji podzielona przez liczbę osób. Jedna bardzo duża pensja mocno ją przesuwa.'
  - id: mediana
    name: Mediana
    text: 'Wartość środkowa szeregu uporządkowanego rosnąco.'
  - id: szereg
    name: Szereg uporządkowany
    text: 'Pensje ustawione rosnąco; wyróżniona liczba stoi w środku – to mediana.'
```

Policzmy **średnią arytmetyczną** tych pięciu wypłat:

```derivation
title: 'Obliczenie średniej arytmetycznej wypłat w pięcioosobowej firmie'
steps:
  - label: 'Krok 1 – Zapisanie ilorazu ze wzoru na średnią'
    eq: '\bar{x} = \frac{5000 + 5000 + 5000 + 5000 + 30\,000}{5}'
    op: 'Dodajemy wszystkie pięć wynagrodzeń w liczniku'
    why: 'Cztery pensje po $5000\ \text{zł}$ dają razem $20\,000\ \text{zł}$, a po dodaniu pensji prezesa ($30\,000\ \text{zł}$) mamy $50\,000\ \text{zł}$.'
  - eq: '\bar{x} = \frac{50\,000}{5}'
    op: 'Dzielimy łączną sumę wypłat przez $5$ osób'
    why: 'Rozdzielamy całą pulę wynagrodzeń równo na pięciu zatrudnionych.'
  - eq: '\bar{x} = 10\,000\ \text{zł}'
result: 'Średnia arytmetyczna wypłat wynosi dokładnie **$10\,000\ \text{zł}$**.'
```

Rachunek jest w $100\%$ poprawny – autor ogłoszenia w ogóle nie skłamał! A jednak **ani jedna osoba** w firmie nie zarabia nawet w okolicach $10\,000\ \text{zł}$: czworo z pięciu zatrudnionych dostaje dokładnie połowę tej kwoty! Jedna bardzo wysoka liczba (tzw. **wartość skrajna** albo **odstająca**) pociągnęła całą średnią drastycznie w górę.

Czy istnieje miara, która nie daje się tak łatwo oszukać jednej gigantycznej pensji? Tak – nazywa się **mediana**!

## Mediana – wartość dokładnie ze środka

```callout
kind: definicja
title: 'Czym jest mediana?'
text: |-
  **Mediana** (wartość środkowa) uporządkowanego rosnąco zestawu liczb to liczba, która dzieli ten zestaw na dwie równe połowy – co najmniej połowa danych jest od niej mniejsza lub równa, i co najmniej połowa jest od niej większa lub równa.
```

Obliczanie mediany jest proste, ale wymaga żelaznego przestrzegania **pierwszego kroku**: zawsze musisz ustawić liczby w kolejności!

```steps
title: 'Jak obliczyć medianę bez żadnego błędu?'
steps:
  - icon: '1️⃣'
    title: 'ZAWSZE uporządkuj dane rosnąco!'
    text: 'Wypisz wszystkie liczby od najmniejszej do największej (powtarzające się liczby wpisuj tyle razy, ile razy występują). Pominięcie sortowania to najczęstszy błąd!'
  - icon: '2️⃣'
    title: 'Policz, ile jest liczb (n)'
    text: 'Sprawdź, czy liczba danych $n$ jest **nieparzysta**, czy **parzysta**.'
  - icon: '3️⃣'
    title: 'Gdy n jest NIEPARZYSTE – bierz dokładnie środkową liczbę'
    text: 'W naszej pięcioosobowej firmie ($n = 5$): $5000,\ 5000,\ \mathbf{5000},\ 5000,\ 30\,000$. Środkowy (trzeci) wynik to **$5000\ \text{zł}$** – dokładnie typowa wypłata w tej firmie!'
  - icon: '4️⃣'
    title: 'Gdy n jest PARZYSTE – policz średnią dwóch środkowych liczb'
    text: 'Przy parzystej liczbie danych w środku stoją **dwie** liczby. Dodaj je i podziel przez $2$!'
done: 'Mediana obliczona perfekcyjnie!'
```

### Przykład z parzystą liczbą danych – ceny 6 mieszkań na osiedlu

Na pewnym osiedlu sprzedano w tym roku $6$ mieszkań. Ostatnia pozycja to wielki luksusowy apartament na ostatnim piętrze. Porównajmy medianę oraz średnią arytmetyczną cen (w tysiącach złotych):

```derivation
title: 'Przykład z parzystą liczbą danych – ceny 6 mieszkań na osiedlu'
steps:
  - label: 'Krok 1 – Uporządkowanie cen rosnąco ($n = 6$, liczba parzysta)'
    eq: '420, \quad 450, \quad \mathbf{460}, \quad \mathbf{480}, \quad 510, \quad 1200'
    op: 'Wskazujemy dwie środkowe liczby ($3.$ i $4.$ pozycję) i liczymy ich średnią'
    why: 'Gdy liczba danych jest parzysta, w środku stoją dwie wartości ($460$ i $480$), więc medianą jest ich średnia arytmetyczna.'
  - label: 'Krok 2 – Obliczenie mediany'
    eq: '\text{Mediana} = \frac{460 + 480}{2}'
    op: 'Dodajemy $460 + 480 = 940$ i dzielimy przez $2$'
    why: 'Połowa sumy dwóch środkowych cen daje dokładną medianę.'
  - eq: '\text{Mediana} = 470\ \text{tys. zł}'
    op: 'Dla porównania obliczamy średnią arytmetyczną wszystkich $6$ cen'
    why: 'Sprawdzimy, jak mocno na średnią wpływa jeden apartament za $1200\ \text{tys. zł}$.'
  - label: 'Krok 3 – Obliczenie średniej arytmetycznej'
    eq: '\bar{x} = \frac{420 + 450 + 460 + 480 + 510 + 1200}{6}'
    op: 'Dodajemy wszystkie sześć cen w liczniku'
    why: 'Łączna wartość sprzedanych mieszkań wynosi $3520\ \text{tys. zł}$.'
  - eq: '\bar{x} = \frac{3520}{6}'
    op: 'Dzielimy sumę przez $6$ i zaokrąglamy do części setnych'
    why: 'Otrzymujemy $586{,}666\ldots$, czyli po zaokrągleniu około $586{,}67$.'
  - eq: '\bar{x} \approx 586{,}67\ \text{tys. zł}'
result: 'Mediana cen wynosi **$470\ \text{tys. zł}$**, podczas gdy średnia arytmetyczna sięga aż **$586{,}67\ \text{tys. zł}$**.'
```

Spójrz na różnicę: aż pięć z sześciu mieszkań kosztowało mniej niż $510\ \text{tys. zł}$, a mimo to średnia sugeruje niemal $587\ \text{tys. zł}$! Mediana ($470\ \text{tys. zł}$) znacznie uczciwiej oddaje typową cenę mieszkania na tym osiedlu.

## Co się dzieje, gdy prezes daje sobie podwyżkę?

Wróćmy jeszcze raz do naszej pięcioosobowej firmy ($5000, 5000, 5000, 5000, 30\,000$). Załóżmy, że po dobrym roku **tylko prezes** podnosi sobie pensję – z $30\,000\ \text{zł}$ aż do **$80\,000\ \text{zł}$**, a czworo pracowników nadal zarabia po $5000\ \text{zł}$!

```derivation
title: 'Nowa średnia i nowa mediana po podwyżce prezesa'
intro: 'Czworo pracowników nadal zarabia po $5000\ \text{zł}$ (razem $20\,000\ \text{zł}$), a prezes zwiększa swoją pensję do $80\,000\ \text{zł}$.'
steps:
  - label: 'Nowa średnia arytmetyczna'
    eq: '\bar{x} = \frac{20\,000 + 80\,000}{5}'
    op: 'Dodajemy wypłaty pracowników i nową pensję prezesa'
    why: 'Łączna pula wypłat wzrosła do $100\,000\ \text{zł}$.'
  - eq: '\bar{x} = \frac{100\,000}{5}'
    op: 'Dzielimy sumę przez $5$ osób'
    why: 'Wyznaczamy nową średnią płacę w firmie.'
  - eq: '\bar{x} = 20\,000\ \text{zł}'
    note: 'W gazecie można by napisać: „Średnie płace w firmie podwoiły się!”.'
    op: 'Sprawdzamy nową medianę uporządkowanego szeregu wypłat'
    why: 'Porządkujemy pięć pensji rosnąco i odczytujemy trzecią, środkową liczbę.'
  - label: 'Nowa mediana'
    eq: '5000, \quad 5000, \quad \mathbf{5000}, \quad 5000, \quad 80\,000'
    op: 'Odczytujemy środkową (trzecią) wartość szeregu'
    why: 'Zmiana największej liczby w zestawie w żaden sposób nie przesuwa jego środka.'
  - eq: '\text{Mediana} = 5000\ \text{zł}'
result: 'Średnia skoczyła do **$20\,000\ \text{zł}$**, a mediana pozostała na poziomie **$5000\ \text{zł}$** – nie drgnęła nawet o złotówkę!'
```

To właśnie dlatego ekonomiści i GUS coraz częściej podają obok średniego wynagrodzenia także **medianę wynagrodzeń** – i dlatego w Polsce mediana zarobków jest zawsze wyraźnie niższa niż średnia krajowa!

## Kiedy lepsza jest średnia, a kiedy mediana?

Nie myśl jednak, że średnia arytmetyczna jest „zła” – obie miary odpowiadają na **inne pytania**!

| cecha / zastosowanie | średnia arytmetyczna | mediana |
|---|---|---|
| wrażliwość na wartości skrajne | **bardzo duża** (jedna liczba potrafi mocno zmienić wynik) | **odporna** (zmiana największej lub najmniejszej liczby nie zmienia mediany) |
| związek z łączną sumą | zna sumę wszystkich wyników ($\text{suma} = n \cdot \bar{x}$) | nie mówi, jaka jest łączna suma wszystkich wartości |
| kiedy warto jej użyć? | budżet i wydatki łączne (np. średni miesięczny rachunek za prąd w roku – żeby wiedzieć, ile łącznie zapłacisz), średnie zużycie paliwa | **zarobki**, **ceny mieszkań**, czasy dojazdu do szkoły (gdy raz był wypadek i korek), typowe wyniki w grupie z osobami skrajnymi |

```callout
kind: ciekawostka
title: 'Dlaczego przy rachunkach za prąd wolisz średnią?'
text: |-
  Jeśli zimą płacisz za ogrzewanie bardzo dużo (np. $900\ \text{zł}$ miesięcznie przez $3$ miesiące), a w pozostałych $9$ miesiącach po $200\ \text{zł}$, to **mediana** Twoich rachunków wynosi $200\ \text{zł}$. Gdyby jednak co miesiąc odkładać tylko medianę ($200\ \text{zł}$), zimą zabrakłoby pieniędzy! Do planowania rocznego budżetu potrzebujesz właśnie **średniej** ($375\ \text{zł}$ miesięcznie), bo średnia uwzględnia całą roczną sumę kosztów.
```

## Poćwicz w praktyce

```order
task: 'Ułóż w poprawnej kolejności etapy obliczania mediany dla parzystej liczby nieuporządkowanych wyników.'
items:
  - 'Wypisz wszystkie dane z zestawu (łącznie z powtarzającymi się wartościami).'
  - 'Uporządkuj wszystkie liczby rosnąco, od najmniejszej do największej.'
  - 'Wskaż dokładnie dwie liczby stojące w samym środku uporządkowanego ciągu.'
  - 'Oblicz średnią arytmetyczną tych dwóch środkowych liczb.'
```

```match
title: 'Wybierz miarę, która lepiej odpowiada na postawione pytanie'
pairs:
  - { left: 'Ile „typowo” zarabia pracownik w firmie, w której prezes zarabia 10 razy więcej niż reszta?', right: 'mediana' }
  - { left: 'Ile średnio odkładać co miesiąc, by opłacić wszystkie 12 bardzo zróżnicowanych rachunków za gaz w roku?', right: 'średnia arytmetyczna' }
  - { left: 'Jaka jest typowa cena mieszkania w dzielnicy, gdzie oprócz zwykłych bloków stoją dwa pałace?', right: 'mediana' }
  - { left: 'Ile średnio kilogramów waży jeden plecak, jeśli znamy łączną masę 25 plecaków w autokarze?', right: 'średnia arytmetyczna' }
```

```reveal
title: 'Zadanie 1 – kieszonkowe siedmiorga znajomych'
prompt: 'Siedmioro uczniów zadeklarowało swoje miesięczne kieszonkowe (w złotych): $50,\ 20,\ 40,\ 200,\ 30,\ 40,\ 40$. Oblicz średnią arytmetyczną oraz medianę. Która z tych liczb lepiej opisuje typowe kieszonkowe w tej grupie?'
hint: 'Przed wyznaczeniem mediany koniecznie posortuj wszystkie siedem liczb rosnąco!'
steps:
  - label: 'Krok 1 – Uporządkowanie danych rosnąco ($n = 7$, liczba nieparzysta)'
    eq: '20, \quad 30, \quad 40, \quad \mathbf{40}, \quad 40, \quad 50, \quad 200'
    op: 'Wskazujemy dokładnie środkową (czwartą) liczbę'
    why: 'Przed czwartą liczbą stoją trzy wartości i za nią również trzy – czwarta wartość to mediana.'
  - label: 'Krok 2 – Odczytanie mediany'
    eq: '\text{Mediana} = 40\ \text{zł}'
    op: 'Zapisujemy wzór na średnią arytmetyczną wszystkich $7$ kwot'
    why: 'Dodamy wszystkie siedem wartości i podzielimy sumę przez $7$.'
  - label: 'Krok 3 – Obliczenie średniej arytmetycznej'
    eq: '\bar{x} = \frac{20 + 30 + 40 + 40 + 40 + 50 + 200}{7}'
    op: 'Dodajemy wszystkie siedem liczb w liczniku'
    why: 'Pierwsze sześć kwot daje razem $220$, a po dodaniu $200$ otrzymujemy $420$.'
  - eq: '\bar{x} = \frac{420}{7}'
    op: 'Dzielimy sumę przez $7$'
    why: 'Ponieważ $42 : 7 = 6$, to $420 : 7 = 60$.'
  - eq: '\bar{x} = 60\ \text{zł}'
result: 'Mediana wynosi **$40\ \text{zł}$**, a średnia arytmetyczna **$60\ \text{zł}$**. Typowe kieszonkowe znacznie lepiej opisuje **mediana ($40\ \text{zł}$)** – sześć z siedmiu osób dostaje $50\ \text{zł}$ lub mniej, a średnią mocno zawyżyła jedna wartość skrajna ($200\ \text{zł}$).'
```

```reveal
title: 'Zadanie 2 – parzysta liczba danych (wydatki przez 6 dni)'
prompt: 'Tomek zapisywał przez $6$ dni swoje codzienne wydatki w sklepiku i piekarni (w złotych): $18,\ 25,\ 14,\ 22,\ 30,\ 17$. Oblicz medianę oraz średnią arytmetyczną tych wydatków.'
hint: 'Po uporządkowaniu rosnąco wybierz $3.$ i $4.$ liczbę i policz ich średnią.'
steps:
  - label: 'Krok 1 – Uporządkowanie wydatków rosnąco ($n = 6$, liczba parzysta)'
    eq: '14, \quad 17, \quad \mathbf{18}, \quad \mathbf{22}, \quad 25, \quad 30'
    op: 'Wybieramy dwie środkowe liczby ($18$ i $22$) i liczymy ich średnią'
    why: 'Przy parzystej liczbie danych medianą jest średnia arytmetyczna trzeciego i czwartego wyrazu.'
  - label: 'Krok 2 – Obliczenie mediany'
    eq: '\text{Mediana} = \frac{18 + 22}{2}'
    op: 'Dodajemy $18 + 22 = 40$ i dzielimy przez $2$'
    why: 'Wyznaczamy dokładny środek między $18$ a $22$.'
  - eq: '\text{Mediana} = 20\ \text{zł}'
    op: 'Przechodzimy do obliczenia średniej arytmetycznej z $6$ dni'
    why: 'Sumujemy wszystkie sześć wydatków i dzielimy sumę przez $6$.'
  - label: 'Krok 3 – Obliczenie średniej arytmetycznej'
    eq: '\bar{x} = \frac{14 + 17 + 18 + 22 + 25 + 30}{6}'
    op: 'Dodajemy wszystkie wydatki w liczniku'
    why: 'Wygodnie połączyć w pary: $18 + 22 = 40$, $14 + 30 = 44$ oraz $17 + 25 = 42$, razem $126$.'
  - eq: '\bar{x} = \frac{126}{6}'
    op: 'Dzielimy $126$ przez $6$'
    why: 'Rozdzielamy łączną sumę wydatków równo na $6$ dni.'
  - eq: '\bar{x} = 21\ \text{zł}'
result: 'Mediana wydatków wynosi **$20\ \text{zł}$**, a średnia arytmetyczna **$21\ \text{zł}$**. Gdy w danych **nie ma** wartości skrajnej, średnia i mediana są do siebie bardzo zbliżone!'
```

```reveal
title: 'Zadanie 3 – zagadkowy czwarty bilet'
prompt: 'Czworo znajomych kupiło bilety na koncert za $30\ \text{zł}$, $40\ \text{zł}$, $50\ \text{zł}$ oraz $x\ \text{zł}$. Średnia arytmetyczna cen wszystkich czterech biletów wyniosła $45\ \text{zł}$. Oblicz cenę czwartego biletu $x$, a następnie wyznacz medianę cen tych czterech biletów.'
hint: 'Skoro średnia czterech liczb wynosi $45$, to ich łączna suma musi wynosić $4 \cdot 45 = 180$.'
steps:
  - label: 'Krok 1 – Łączna suma cen $4$ biletów'
    text: 'Skoro średnia czterech cen wynosi $45\ \text{zł}$, mnożymy średnią przez liczbę biletów.'
    eq: '4 \cdot 45\ \text{zł} = 180\ \text{zł}'
    op: 'Odejmujemy od łącznej sumy ceny trzech znanych biletów'
    why: 'Zostanie dokładnie cena brakującego czwartego biletu $x$.'
  - label: 'Krok 2 – Cena czwartego biletu $x$'
    eq: 'x = 180 - (30 + 40 + 50)'
    op: 'Dodajemy ceny w nawiasie ($30 + 40 + 50 = 120$)'
    why: 'Pierwsze trzy bilety kosztowały łącznie $120\ \text{zł}$.'
  - eq: 'x = 180 - 120'
    op: 'Wykonujemy odejmowanie'
    why: 'Różnica wskazuje cenę czwartego biletu.'
  - eq: 'x = 60\ \text{zł}'
    op: 'Porządkujemy wszystkie cztery ceny rosnąco, aby wyznaczyć medianę'
    why: 'Do wyznaczenia mediany dane muszą być ustawione od najmniejszej do największej.'
  - label: 'Krok 3 – Wyznaczenie mediany ($n = 4$, liczba parzysta)'
    eq: '30, \quad \mathbf{40}, \quad \mathbf{50}, \quad 60'
    op: 'Obliczamy średnią dwóch środkowych cen ($40$ i $50$)'
    why: 'Przy parzystej liczbie danych medianą jest średnia drugiego i trzeciego wyrazu.'
  - eq: '\text{Mediana} = \frac{40 + 50}{2}'
    op: 'Dodajemy $40 + 50 = 90$ i dzielimy przez $2$'
    why: 'Wyznaczamy dokładny środek między $40$ a $50$.'
  - eq: '\text{Mediana} = 45\ \text{zł}'
result: 'Czwarty bilet kosztował **$60\ \text{zł}$**, a mediana cen wynosi **$45\ \text{zł}$**.'
```

## Sprawdź się

```quiz
title: 'Średnia arytmetyczna i mediana'
questions:
  - question: 'Ile wynosi mediana zestawu liczb: $12,\ 5,\ 19,\ 8,\ 11$?'
    options:
      - text: '$11$'
        correct: true
      - text: '$19$'
        feedback: 'Pamiętaj o pierwszym kroku! Najpierw uporządkuj liczby rosnąco: $5, 8, 11, 12, 19$ – dopiero wtedy bierz środkową!'
      - text: '$12$'
      - text: '$11{,}5$'
    explanation: 'Po uporządkowaniu rosnąco: $5, 8, \mathbf{11}, 12, 19$. Środkowa liczba to $11$.'
  - question: 'Ile wynosi mediana parzystego zestawu liczb: $2,\ 10,\ 4,\ 8,\ 6,\ 18$?'
    options:
      - text: '$7$'
        correct: true
      - text: '$6$'
        feedback: 'Po uporządkowaniu mamy $2, 4, \mathbf{6}, \mathbf{8}, 10, 18$ – mediana to średnia z $6$ i $8$!'
      - text: '$8$'
        feedback: '$8$ to średnia arytmetyczna całego zestawu ($\frac{48}{6} = 8$), a nie mediana!'
      - text: '$5$'
    explanation: |
      Porządkujemy zestaw rosnąco:

      $$
      2, \quad 4, \quad \mathbf{6}, \quad \mathbf{8}, \quad 10, \quad 18
      $$

      Mediana to średnia dwóch środkowych liczb:

      $$
      \frac{6 + 8}{2} = 7
      $$
  - question: 'W małej firmie $4$ osoby zarabiają po $4500\ \text{zł}$, a właściciel $22\,000\ \text{zł}$. Ile wynosi średnia, a ile mediana zarobków w tej firmie?'
    options:
      - text: 'Średnia: $8000\ \text{zł}$, mediana: $4500\ \text{zł}$'
        correct: true
      - text: 'Średnia: $4500\ \text{zł}$, mediana: $8000\ \text{zł}$'
        feedback: 'Odwrotnie! $4500\ \text{zł}$ stoi w środku listy ($4500, 4500, \mathbf{4500}, 4500, 22\,000$), więc to mediana, a średnia wynosi $\frac{40\,000}{5} = 8000\ \text{zł}$.'
      - text: 'Średnia: $13\,250\ \text{zł}$, mediana: $4500\ \text{zł}$'
        feedback: 'Nie dziel sumy $4500 + 22\,000$ przez $2$ – w firmie pracuje $5$ osób, a nie $2$!'
      - text: 'Średnia: $8000\ \text{zł}$, mediana: $13\,250\ \text{zł}$'
    explanation: |
      Najpierw obliczamy łączną sumę pięciu wypłat:

      $$
      4 \cdot 4500 + 22\,000 = 40\,000\ \text{zł}
      $$

      Dzielimy sumę przez $5$ osób, aby otrzymać średnią:

      $$
      40\,000 : 5 = 8000\ \text{zł}
      $$

      Po uporządkowaniu wypłat ($4500, 4500, \mathbf{4500}, 4500, 22\,000$) środkowa, trzecia wartość to mediana równa **$4500\ \text{zł}$**.
  - question: 'W pięcioelementowym uporządkowanym zestawie liczb $10,\ 12,\ 15,\ 18,\ 20$ największą liczbę $20$ zmieniono na $200$. Jak zmieniły się średnia i mediana?'
    options:
      - text: 'Średnia wyraźnie wzrosła, a mediana pozostała bez zmian ($15$).'
        correct: true
      - text: 'Obie wartości wzrosły.'
        feedback: 'Sprawdź środkową liczbę w zestawie $10, 12, \mathbf{15}, 18, 200$ – nadal jest to $15$!'
      - text: 'Mediana wzrosła, a średnia nie zmieniła się.'
      - text: 'Żadna z tych miar nie uległa zmianie.'
    explanation: |
      Po zmianie największej liczby otrzymujemy ciąg:

      $$
      10, \quad 12, \quad \mathbf{15}, \quad 18, \quad 200
      $$

      Mediana nadal stoi w środku i wynosi **$15$**. Nową średnią obliczamy z sumy wszystkich liczb:

      $$
      10 + 12 + 15 + 18 + 200 = 255
      $$

      $$
      255 : 5 = 51
      $$

      Średnia wzrosła więc z $15$ aż do **$51$**!
  - question: 'Jeśli mediana wynagrodzeń w pewnym powiecie wynosi $5400\ \text{zł}$, to który wniosek jest na pewno prawdziwy?'
    options:
      - text: 'Co najmniej połowa badanych zarabia $5400\ \text{zł}$ lub mniej (i co najmniej połowa $5400\ \text{zł}$ lub więcej).'
        correct: true
      - text: 'Dokładnie najwięcej osób zarabia równo $5400\ \text{zł}$.'
        feedback: 'Mediana nie musi być nawet równa niczyjej pensji (np. przy parzystej liczbie osób może być średnią dwóch środkowych wypłat).'
      - text: 'Średnie wynagrodzenie w powiecie na pewno wynosi $5400\ \text{zł}$.'
      - text: 'Nikt w powiecie nie zarabia więcej niż $10\,800\ \text{zł}$.'
    explanation: 'Mediana dzieli uporządkowane dane dokładnie na dwie połowy pod względem liczby obserwacji.'
```

## Podsumowanie

- **Średnia arytmetyczna** to suma wszystkich wyników podzielona przez ich liczbę – uwzględnia każdą wartość, więc jest **bardzo wrażliwa na wartości skrajne**.
- **Mediana** to wartość środkowa po **uporządkowaniu danych rosnąco**: dla nieparzystej liczby danych to dokładnie środkowy wyraz, a dla parzystej – średnia arytmetyczna dwóch środkowych wyrazów.
- W finansach (zarobki, ceny mieszkań) jedna skrajnie wysoka wartość potrafi mocno zawyżyć średnią – wtedy **mediana** lepiej oddaje „typową” sytuację.
- Średnia jest za to niezastąpiona tam, gdzie liczy się łączna suma (np. planowanie miesięcznej kwoty na opłacenie wszystkich rachunków w roku).
