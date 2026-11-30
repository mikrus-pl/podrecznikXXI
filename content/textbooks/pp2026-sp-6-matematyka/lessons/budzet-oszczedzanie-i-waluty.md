---
title: "Budżet, oszczędzanie, wymiana walut i paragony"
requirements: ["kl4-6.2.13", "kl4-6.5.1"]
minutes: 45
status: szkic
goals:
  - 'ułożysz prosty budżet (przychody, wydatki, oszczędności) i policzysz, ile czasu zajmie uzbieranie na cel,'
  - 'odczytasz tabelę kursów walut w kantorze bez mylenia kolumn KUPNO i SPRZEDAŻ,'
  - 'przeliczysz kwoty w euro (EUR), dolarach (USD) i koronach czeskich (CZK) w obie strony,'
  - 'sprawdzisz poprawność paragonu z masą towaru, ceną jednostkową, rabatem i resztą.'
keywords: [budżet, przychód, wydatek, oszczędzanie, kantor, kurs kupna, kurs sprzedaży, waluta, paragon]
---

## Skarbonka, wakacyjny wyjazd i paragon ze sklepu

Kuba marzy o nowej deskorolce za **$320\ \text{zł}$** i zastanawia się, jak szybko uzbiera brakującą kwotę z kieszonkowego. W wakacje jego rodzina jedzie na kilka dni do Czech i w kantorze widzi na tablicy przy koronie czeskiej i euro aż **dwie różne liczby**: *Kupno* i *Sprzedaż*. A po drodze kupuje jabłka i ser na wagę, dostając długi paragon z ułamkami kilogramów.

Wszystkie te sytuacje łączą jedno: **świadome zarządzanie pieniędzmi**. Pokażemy krok po kroku, jak czytać liczby na paragonie, w budżecie i na tablicy kantoru, żeby nigdy nie dać się zaskoczyć.

## Budżet i oszczędzanie na cel

```callout
kind: definicja
title: Z czego składa się budżet?
text: |-
  **Budżet** to uporządkowany plan finansowy na dany okres (np. miesiąc), który zestawia:
  - **przychody** – wszystkie pieniądze, które otrzymujesz (kieszonkowe, prezent, sprzedaż nieużywanej gry),
  - **wydatki** – pieniądze, które wydajesz (bilet, przekąski, prezenty, drobne zakupy),
  - **oszczędności (nadwyżkę)** – różnicę między przychodami a wydatkami, którą odkładasz na większy cel lub na nieprzewidziane sytuacje.
```

Zobacz, jak Kuba zaplanował swój miesięczny budżet w tabeli:

| Kategoria | Pozycja | Kwota |
|---|---|---:|
| **Przychody** | Kieszonkowe | $120{,}00\ \text{zł}$ |
| | Pomoc dziadkom w ogrodzie | $40{,}00\ \text{zł}$ |
| **Razem przychody** | | **$160{,}00\ \text{zł}$** |
| **Wydatki** | Bilet do kina | $28{,}00\ \text{zł}$ |
| | Przekąski ze znajomymi | $32{,}00\ \text{zł}$ |
| | Prezent urodzinowy dla kolegi | $25{,}00\ \text{zł}$ |
| | Drobne wydatki (rezerwa) | $15{,}00\ \text{zł}$ |
| **Razem wydatki** | | **$100{,}00\ \text{zł}$** |
| **Oszczędności** | Przychody minus wydatki ($160 - 100$) | **$60{,}00\ \text{zł}$** |

```scene
model: matematyka/budzet-i-waluty
title: Skarbonka Kuby
caption: Po lewej jeden miesiąc Kuby, po prawej skarbonka do kreski celu. Przesuwaj miesiące – co miesiąc do skarbonki trafia odłożona kwota.
height: 440
params: { tryb: cel, cel: 320, start: 80, przychod: 160 }
controls:
  - { id: miesiac, label: Miesiące, type: slider, min: 0, max: 8, step: 1, value: 0 }
  - { id: wydatki, label: Wydatki w miesiącu, type: slider, min: 40, max: 160, step: 10, value: 100, unit: zł }
steps:
  - title: Przychody Kuby
    text: 'Kieszonkowe $120\text{ zł}$ i pomoc dziadkom $40\text{ zł}$: razem $160\text{ zł}$ – to cały słupek miesiąca.'
    focus: przychod
    state: { miesiac: 0, wydatki: 100 }
  - title: Wydatki i oszczędności
    text: 'Kino, przekąski, prezent i rezerwa to $100\text{ zł}$ wydatków. Zostaje $160 - 100 = 60\text{ zł}$ – tyle Kuba odkłada co miesiąc.'
    focus: odlozone
    state: { miesiac: 0, wydatki: 100 }
  - title: Ile brakuje do celu?
    text: 'W skarbonce jest już $80\text{ zł}$, deskorolka kosztuje $320\text{ zł}$. Pusta część słoika to brakująca kwota: $320 - 80 = 240\text{ zł}$.'
    focus: brakuje
    state: { miesiac: 0, wydatki: 100 }
  - title: Miesiąc po miesiącu
    text: 'Co miesiąc dochodzi klocek $60\text{ zł}$. Po dwóch miesiącach: $80 + 2 \cdot 60 = 200\text{ zł}$ – brakuje jeszcze $120\text{ zł}$.'
    focus: skarbonka
    state: { miesiac: 2, wydatki: 100 }
  - title: Cel po 4 miesiącach
    text: 'Cztery klocki po $60\text{ zł}$ wypełniają słoik do kreski: $240 : 60 = 4$ miesiące.'
    focus: rachunek
    state: { miesiac: 4, wydatki: 100 }
  - title: Twoja kolej
    text: 'Zachcianki podnoszą wydatki do $120\text{ zł}$ miesięcznie. Przesuwaj suwak miesięcy: kiedy teraz Kuba uzbiera na deskorolkę?'
    state: { miesiac: 0, wydatki: 120 }
parts:
  - id: przychod
    name: Przychody
    text: 'Wszystkie pieniądze, które wpływają w miesiącu – cały słupek.'
  - id: wydatki
    name: Wydatki
    text: 'Pieniądze wydane w miesiącu – górna część słupka.'
  - id: odlozone
    name: Oszczędności
    text: 'Przychody minus wydatki. Ta część co miesiąc trafia do skarbonki.'
  - id: skarbonka
    name: Skarbonka
    text: 'Na dnie to, co już było, nad tym po jednym klocku na każdy miesiąc oszczędzania.'
  - id: brakuje
    name: Brakująca kwota
    text: 'Pusta część słoika: cel minus to, co już jest w skarbonce.'
  - id: cel
    name: Cel
    text: 'Cena deskorolki. Gdy klocki sięgną kreski, cel jest osiągnięty.'
  - id: rachunek
    name: Rachunek
    text: 'Liczba miesięcy = brakująca kwota : miesięczne oszczędności (w górę, gdy zostaje reszta).'
```

```derivation
title: 'Przykład – kiedy Kuba uzbiera na deskorolkę?'
intro: 'Kuba ma już w skarbonce $80\ \text{zł}$, a wymarzona deskorolka kosztuje $320\ \text{zł}$. Z miesięcznego budżetu ($160\ \text{zł}$ przychodów i $100\ \text{zł}$ wydatków) odkłada nadwyżkę.'
idea: 'Nadwyżka to przychody minus wydatki – tyle Kuba odkłada co miesiąc. Potem liczymy, ile brakuje do ceny, i sprawdzamy, ile miesięcznych porcji mieści się w brakującej kwocie.'
steps:
  - eq: '160\ \text{zł} - 100\ \text{zł} = 60\ \text{zł}'
    op: 'Teraz brakująca kwota'
    why: '$80\ \text{zł}$ Kuba już ma, więc uzbierać musi tylko resztę ceny.'
  - eq: '320\ \text{zł} - 80\ \text{zł} = 240\ \text{zł}'
    op: 'Dzielimy brakującą kwotę przez miesięczne oszczędności'
    why: 'Dzielenie mówi, ile razy $60\ \text{zł}$ mieści się w $240\ \text{zł}$ – czyli ile miesięcy odkładania potrzeba.'
  - eq: '240 : 60 = 4'
final: '240 : 60 = 4\ \text{miesiące}'
result: 'Kuba uzbiera na deskorolkę dokładnie za **$4$ miesiące**.'
```

```callout
kind: wskazowka
title: 'Złota zasada oszczędzania: odłóż NAJPIERW, wydawaj RESZTĘ'
text: 'Jeśli na początku miesiąca od razu odłożysz zaplanowane $60\ \text{zł}$ do skarbonki, a w portfelu zostawisz $100\ \text{zł}$ na bieżące wydatki, zrealizujesz cel bez stresu. Gdy czekasz, „aż coś zostanie na koniec miesiąca”, drobne zachcianki bardzo często zjadają całą kwotę!'
```

## Kantor walutowy – najważniejsza zasada: KUPNO czy SPRZEDAŻ?

Gdy wyjeżdżasz za granicę, potrzebujesz obcej waluty – na przykład **euro ($\text{EUR}$)**, **dolarów amerykańskich ($\text{USD}$)** albo **koron czeskich ($\text{CZK}$)**. W kantorze widzisz tablicę podobną do tej:

| Waluta | Symbol | Kurs KUPNA (kantor kupuje od Ciebie) | Kurs SPRZEDAŻY (kantor sprzedaje Tobie) |
|---|---|---:|---:|
| $1$ euro | $\text{EUR}$ | $4{,}20\ \text{zł}$ | $4{,}30\ \text{zł}$ |
| $1$ dolar amerykański | $\text{USD}$ | $3{,}90\ \text{zł}$ | $4{,}00\ \text{zł}$ |
| $1$ korona czeska | $\text{CZK}$ | $0{,}16\ \text{zł}$ | $0{,}18\ \text{zł}$ |

Dlaczego przy każdej walucie stoją dwie różne ceny? **Kantor to sklep, w którym towarem są obce pieniądze!** Nazwy kolumn są ZAWSZE napisane **z punktu widzenia kantoru**, a nie klienta!

```scene
model: matematyka/budzet-i-waluty
title: Kantor – kupno czy sprzedaż?
caption: U góry tablica kursów, pod nią podwójna oś – na górze waluta, na dole złote. Porcja waluty i jej cena powtarzają się aż do całej kwoty.
height: 440
params: { tryb: kantor }
controls:
  - id: waluta
    label: Waluta
    type: choice
    value: EUR
    options: [{ value: EUR, label: euro }, { value: USD, label: dolar }, { value: CZK, label: korona }]
  - id: kierunek
    label: Sytuacja
    type: choice
    value: wyjazd
    options: [{ value: wyjazd, label: kupuję walutę }, { value: powrot, label: oddaję walutę }, { value: spread, label: tam i z powrotem }]
  - id: znam
    label: Znam
    type: choice
    value: waluta
    options: [{ value: waluta, label: ilość waluty }, { value: zlote, label: kwotę w złotych }]
  - { id: ilosc, label: Ile, type: slider, min: 5, max: 1000, step: 5, value: 50 }
steps:
  - title: Tablica w kantorze
    text: 'Przy każdej walucie dwie liczby. Nazwy kolumn mówią, co robi **kantor**: KUPNO – kantor kupuje od Ciebie, SPRZEDAŻ – kantor sprzedaje Tobie.'
    focus: tablica
    state: { waluta: EUR, kierunek: wyjazd, znam: waluta, ilosc: 50 }
  - title: Przed wyjazdem – SPRZEDAŻ
    text: 'Chcesz dostać euro, więc kantor Ci je **sprzedaje**: obowiązuje kurs sprzedaży $4{,}30\text{ zł}$ – ten wyższy.'
    focus: sprzedaz
    state: { waluta: EUR, kierunek: wyjazd, znam: waluta, ilosc: 50 }
  - title: Porcja po porcji
    text: '$10\text{ EUR}$ kosztuje $10 \cdot 4{,}30 = 43\text{ zł}$. W $50\text{ EUR}$ mieści się $5$ takich porcji: $50 \cdot 4{,}30 = 215\text{ zł}$.'
    focus: porcja
    state: { waluta: EUR, kierunek: wyjazd, znam: waluta, ilosc: 50 }
  - title: Po powrocie – KUPNO
    text: 'Oddajesz $15\text{ EUR}$, więc kantor je **kupuje** po niższym kursie $4{,}20\text{ zł}$: $15 \cdot 4{,}20 = 63\text{ zł}$.'
    focus: kupno
    state: { waluta: EUR, kierunek: powrot, znam: waluta, ilosc: 15 }
  - title: Znasz złote – dzielisz
    text: 'Masz $90\text{ zł}$ na korony po $0{,}18\text{ zł}$. Ile razy $18\text{ zł}$ (cena $100\text{ CZK}$) mieści się w $90\text{ zł}$? Pięć razy: $90 : 0{,}18 = 500\text{ CZK}$.'
    focus: rachunek
    state: { waluta: CZK, kierunek: wyjazd, znam: zlote, ilosc: 90 }
  - title: Tam i z powrotem
    text: 'Kupujesz $100\text{ EUR}$ za $430\text{ zł}$ i od razu je oddajesz: dostajesz tylko $420\text{ zł}$. Różnica $10\text{ zł}$ (spread) to zarobek kantoru.'
    focus: spread
    state: { waluta: EUR, kierunek: spread, znam: waluta, ilosc: 100 }
parts:
  - id: tablica
    name: Tablica kursów
    text: 'Dwie ceny każdej waluty. Nazwy kolumn mówią, co robi **kantor**, a nie klient.'
  - id: kupno
    name: Kurs kupna
    text: 'Po tyle kantor **kupuje** walutę od Ciebie – gdy oddajesz ją po powrocie. To niższa liczba.'
  - id: sprzedaz
    name: Kurs sprzedaży
    text: 'Po tyle kantor **sprzedaje** Ci walutę – gdy kupujesz ją przed wyjazdem. To wyższa liczba.'
  - id: os-waluty
    name: Oś waluty
    text: 'Ile obcej waluty: euro, dolarów albo koron.'
  - id: os-zlotych
    name: Oś złotych
    text: 'Ile to złotych. Ta sama kreska na obu osiach to ta sama kwota pieniędzy.'
  - id: porcja
    name: Porcja
    text: 'Wygodna porcja waluty i jej cena w złotych. Cała kwota to kilka takich porcji.'
  - id: rachunek
    name: Rachunek
    text: 'Znasz walutę – **mnożysz** przez kurs. Znasz złote – **dzielisz** przez kurs.'
  - id: kierunek
    name: Kto komu sprzedaje
    text: 'Strzałki pokazują, w którą stronę płyną złote, a w którą obca waluta.'
  - id: spread
    name: Spread
    text: 'Różnica między ceną sprzedaży i kupna tej samej kwoty waluty – zarobek kantoru.'
```

```steps
title: Jak bezbłędnie wybrać kolumnę w kantorze?
steps:
  - icon: '✈️'
    title: 'Jedziesz za granicę i chcesz dostać obcą walutę za złotówki'
    text: 'Kantor **SPRZEDAJE** Ci walutę. Patrzysz zawsze na kolumnę **SPRZEDAŻ** (tę z wyższą ceną!).'
  - icon: '🏠'
    title: 'Wracasz z wyjazdu i oddajesz niewykorzystaną walutę za złotówki'
    text: 'Kantor **KUPUJE** walutę od Ciebie. Patrzysz zawsze na kolumnę **KUPNO** (tę z niższą ceną!).'
  - icon: '✖️'
    title: 'Znasz liczbę euro/dolarów/koron i szukasz kwoty w złotówkach?'
    text: '**Mnożysz** przez odpowiedni kurs! Np. kupujesz w kantorze $50\ \text{EUR}$ (kurs sprzedaży $4{,}30\ \text{zł}$): płacisz $50 \cdot 4{,}30 = \mathbf{215\ \text{zł}}$. Po powrocie oddajesz $15\ \text{EUR}$ (kurs kupna $4{,}20\ \text{zł}$): dostajesz $15 \cdot 4{,}20 = \mathbf{63\ \text{zł}}$.'
  - icon: '➗'
    title: 'Masz konkretną kwotę w złotówkach i pytasz, ile waluty kupisz?'
    text: '**Dzielisz** złotówki przez kurs **sprzedaży**! Np. za $90\ \text{zł}$ kupisz korony czeskie po $0{,}18\ \text{zł}$ – zobacz dokładny rachunek poniżej.'
done: Tablica w kantorze jest już w pełni zrozumiała!
```

```derivation
title: 'Przykład – ile koron kupisz za złotówki?'
intro: 'Mamy $90\ \text{zł}$ i chcemy dostać korony czeskie ($\text{CZK}$). Kantor sprzedaje nam walutę, więc wybieramy kurs sprzedaży $0{,}18\ \text{zł}$.'
task: '90 : 0{,}18'
idea: 'Kurs $0{,}18\ \text{zł}$ to cena jednej korony. Znamy złote, więc dzielimy je przez cenę jednej korony – tak sprawdzamy, ile koron mieści się w $90\ \text{zł}$.'
steps:
  - eq: '90 : 0{,}18'
    op: 'Mnożymy dzielną i dzielnik przez $100$'
    why: 'Iloraz się nie zmienia, gdy obie liczby pomnożymy przez to samo – tak jak $6 : 2 = 60 : 20$. Mnożenie przez $100$ przesuwa przecinek o $2$ miejsca w prawo i dzielimy już przez liczbę całkowitą $18$.'
  - eq: '9000 : 18 = 500'
final: '90 : 0{,}18 = 500\ \text{CZK}'
result: 'Za $90\ \text{zł}$ kupisz w kantorze dokładnie **$500\ \text{CZK}$**.'
```

```callout
kind: uwaga
title: Uważaj na jednostki przy koronach czeskich i spread!
text: |-
  W niektórych kantorach cena korony czeskiej podawana jest za **$100\ \text{CZK}$** (np. kupno $16\ \text{zł}$, sprzedaż $18\ \text{zł}$), a nie za $1\ \text{CZK}$ – zawsze sprawdzaj pierwszą kolumnę!

  Różnica między kursem sprzedaży a kursem kupna (tzw. **spread**) to zarobek kantoru. Jeśli kupisz $100\ \text{EUR}$ za $430\ \text{zł}$ i minutę później sprzedasz je z powrotem temu samemu kantorowi, dostaniesz tylko $420\ \text{zł}$ – stracisz $10\ \text{zł}$!
```

## Jak czytać i sprawdzać paragon?

Paragon ze sklepu to nie przypadkowy ciąg cyfr, lecz dokładna tabela mnożenia i dodawania. Zobacz fragment paragonu ze sklepu spożywczego:

| Towar | Ilość / masa | Cena jedn. | Wartość |
|---|---:|---:|---:|
| Jabłka Gala | $1{,}50\ \text{kg}$ | $4{,}60\ \text{zł/kg}$ | $6{,}90\ \text{zł}$ |
| Ser żółty (na wagę) | $0{,}25\ \text{kg}$ | $36{,}00\ \text{zł/kg}$ | $9{,}00\ \text{zł}$ |
| Bułka grahamka | $4\ \text{szt.}$ | $1{,}40\ \text{zł/szt.}$ | $5{,}60\ \text{zł}$ |
| Sok jabłkowy $1\ \text{l}$ | $2\ \text{szt.}$ | $5{,}50\ \text{zł/szt.}$ | $11{,}00\ \text{zł}$ |
| *Rabat na sok ($-20\%$)* | | | $-2{,}20\ \text{zł}$ |
| **SUMA PLN** | | | **$30{,}30\ \text{zł}$** |
| Gotówka | | | $50{,}00\ \text{zł}$ |
| **RESZTA** | | | **$19{,}70\ \text{zł}$** |

Sprawdźmy po kolei każdą pozycję jak prawdziwi detektywi:

```derivation
title: 'Sprawdzamy paragon pozycja po pozycji'
intro: 'Kontrolujemy kolejno wartość każdego towaru, rabat na sok, końcową sumę oraz resztę z banknotu $50{,}00\ \text{zł}$.'
idea: 'Wartość pozycji to ilość razy cena za kilogram albo za sztukę. Każdą pozycję liczymy osobno i porównujemy z paragonem, a na końcu sprawdzamy sumę i resztę.'
parts:
  - label: 'Jabłka: $1{,}5\ \text{kg}$ po $4{,}60\ \text{zł/kg}$'
    task: '1{,}5 \cdot 4{,}60\ \text{zł}'
    idea: '$1{,}5\ \text{kg}$ to kilogram i jeszcze pół kilograma. Kilogram kosztuje $4{,}60\ \text{zł}$, a pół kilograma – połowę tego, $2{,}30\ \text{zł}$.'
    steps:
      - eq: '4{,}60\ \text{zł} + 2{,}30\ \text{zł} = 6{,}90\ \text{zł}'
    final: '1{,}5 \cdot 4{,}60\ \text{zł} = 6{,}90\ \text{zł}'
  - label: 'Ser żółty: $0{,}25\ \text{kg}$ po $36{,}00\ \text{zł/kg}$'
    task: '0{,}25 \cdot 36{,}00\ \text{zł}'
    idea: '$0{,}25\ \text{kg}$ to $250\ \text{g}$, czyli ćwierć kilograma. Ćwierć kilograma kosztuje ćwierć ceny kilograma – dzielimy przez $4$.'
    steps:
      - eq: '36{,}00\ \text{zł} : 4 = 9{,}00\ \text{zł}'
    final: '0{,}25 \cdot 36{,}00\ \text{zł} = 9{,}00\ \text{zł}'
  - label: 'Bułki: $4$ sztuki po $1{,}40\ \text{zł}$'
    task: '4 \cdot 1{,}40\ \text{zł}'
    final: '4 \cdot 1{,}40\ \text{zł} = 5{,}60\ \text{zł}'
  - label: 'Sok: $2$ sztuki po $5{,}50\ \text{zł}$ i rabat $20\%$'
    idea: 'Rabat liczy się od wartości soków bez promocji, więc najpierw ją obliczamy. $10\%$ kwoty to jej dziesiąta część, a $20\%$ – dwa razy tyle.'
    steps:
      - eq: '2 \cdot 5{,}50\ \text{zł} = 11{,}00\ \text{zł}'
        op: 'Liczymy $10\%$ tej kwoty'
        why: '$10\% = \frac{10}{100} = \frac{1}{10}$, więc dzielimy przez $10$ – przecinek przesuwa się o jedno miejsce w lewo.'
      - eq: '11{,}00\ \text{zł} : 10 = 1{,}10\ \text{zł}'
        op: 'Podwajamy, bo $20\%$ to dwa razy $10\%$'
      - eq: '2 \cdot 1{,}10\ \text{zł} = 2{,}20\ \text{zł}'
    final: '\text{rabat} = 2{,}20\ \text{zł}'
  - label: 'Suma i reszta'
    idea: 'Dodajemy wartości wszystkich towarów i odejmujemy rabat – to suma do zapłaty. Reszta to różnica między banknotem a sumą.'
    steps:
      - eq: '6{,}90 + 9{,}00 + 5{,}60 + 11{,}00 = 32{,}50\ \text{zł}'
        op: 'Odejmujemy rabat'
      - eq: '32{,}50\ \text{zł} - 2{,}20\ \text{zł} = 30{,}30\ \text{zł}'
        op: 'Liczymy resztę z banknotu $50{,}00\ \text{zł}$'
        why: 'Jak kasjer: od $30{,}30\ \text{zł}$ doliczamy $0{,}70\ \text{zł}$ do pełnych $31\ \text{zł}$, a potem $19\ \text{zł}$ do $50\ \text{zł}$. Razem $19{,}70\ \text{zł}$.'
      - eq: '50{,}00\ \text{zł} - 30{,}30\ \text{zł} = 19{,}70\ \text{zł}'
    final: '\text{suma } 30{,}30\ \text{zł},\quad \text{reszta } 19{,}70\ \text{zł}'
result: 'Wszystkie pozycje, rabat, suma **$30{,}30\ \text{zł}$** i reszta **$19{,}70\ \text{zł}$** na paragonie zgadzają się co do grosza!'
```

```callout
kind: ciekawostka
title: Dlaczego warto brać paragon przy kasie?
text: 'Po pierwsze – łatwo wyłapiesz pomyłkę (np. gdy kasjer przez przypadek nabije $4$ sztuki zamiast $1$ albo nie naliczy się promocja z półki). Po drugie – paragon jest dowodem zakupu potrzebnym do reklamacji, gdyby buty się rozkleiły albo sprzęt przestał działać!'
```

## Poćwicz w praktyce

```flashcards
title: Słowniczek finansowy – sprawdź, czy znasz każde pojęcie!
cards:
  - { front: 'Przychód', back: 'Wszystkie pieniądze, które wpływają do budżetu (np. kieszonkowe, wynagrodzenie, prezent).' }
  - { front: 'Wydatek', back: 'Pieniądze wydawane na towary i usługi (potrzeby lub zachcianki).' }
  - { front: 'Nadwyżka (oszczędność)', back: 'Kwota, która zostaje po odjęciu wydatków od przychodów.' }
  - { front: 'Kurs sprzedaży w kantorze', back: 'Cena, po której kantor SPRZEDAJE obcą walutę klientowi (wyższa liczba na tablicy).' }
  - { front: 'Kurs kupna w kantorze', back: 'Cena, po której kantor KUPUJE obcą walutę od klienta wracającego z wyjazdu (niższa liczba na tablicy).' }
  - { front: 'Masa $0{,}25\ \text{kg}$ na paragonie', back: 'Ćwierć kilograma, czyli $250\ \text{g}$ (albo $25\ \text{dag}$).' }
```

```reveal
title: Zadanie 1 – plan oszczędzania Zosi
prompt: 'Zosia chce kupić słuchawki za $260\ \text{zł}$. Ma już $50\ \text{zł}$ oszczędności. Co miesiąc dostaje $90\ \text{zł}$ kieszonkowego i wydaje $30\ \text{zł}$ na drobne przyjemności. Po ilu miesiącach będzie mogła kupić słuchawki i ile pieniędzy zostanie jej w portfelu po zakupie?'
hint: 'Oblicz, ile Zosia odkłada w jednym miesiącu ($90 - 30$) i ile złotych jeszcze jej brakuje ($260 - 50$).'
parts:
  - label: 'a) Po ilu miesiącach Zosia kupi słuchawki?'
    idea: '$50\ \text{zł}$ Zosia już ma, więc uzbierać musi tylko resztę ceny. Co miesiąc odkłada kieszonkowe minus wydatki – sprawdzamy kolejne miesiące, aż odłożona kwota sięgnie brakującej.'
    steps:
      - eq: '260\ \text{zł} - 50\ \text{zł} = 210\ \text{zł}'
        op: 'Teraz miesięczne oszczędności'
      - eq: '90\ \text{zł} - 30\ \text{zł} = 60\ \text{zł}'
        op: 'Sprawdzamy, ile Zosia odłoży przez $3$ miesiące'
        why: 'Co miesiąc przybywa tyle samo, więc oszczędności z kilku miesięcy liczymy mnożeniem: liczba miesięcy razy $60\ \text{zł}$.'
      - eq: '3 \cdot 60\ \text{zł} = 180\ \text{zł}'
        note: 'To jeszcze za mało – do $210\ \text{zł}$ brakuje $30\ \text{zł}$, więc potrzebny jest kolejny miesiąc.'
        op: 'Sprawdzamy $4$ miesiące'
      - eq: '4 \cdot 60\ \text{zł} = 240\ \text{zł}'
        note: '$240\ \text{zł}$ to więcej niż brakujące $210\ \text{zł}$ – wystarczy.'
    final: '\text{po } 4\text{ pełnych miesiącach}'
  - label: 'b) Ile zostanie Zosi po zakupie?'
    idea: 'Po $4$ miesiącach Zosia ma to, co miała na początku, i to, co odłożyła. Od tej kwoty odejmujemy cenę słuchawek.'
    steps:
      - eq: '50\ \text{zł} + 240\ \text{zł} = 290\ \text{zł}'
        op: 'Odejmujemy cenę słuchawek'
    final: '290\ \text{zł} - 260\ \text{zł} = 30\ \text{zł}'
```

```reveal
title: Zadanie 2 – wakacje w Pradze i powrót z USA
prompt: 'Korzystając z tabeli kursów z lekcji ($\text{CZK}$: kupno $0{,}16\ \text{zł}$, sprzedaż $0{,}18\ \text{zł}$; $\text{USD}$: kupno $3{,}90\ \text{zł}$, sprzedaż $4{,}00\ \text{zł}$), oblicz: a) Ile złotych zapłacisz w kantorze za $600\ \text{CZK}$ przed wycieczką do Pragi? b) Wujek wrócił z USA i oddał w kantorze $40\ \text{USD}$. Ile złotych otrzymał?'
hint: 'Pamiętaj: przed wyjazdem kantor SPRZEDAJE walutę (wyższy kurs), po powrocie kantor KUPUJE walutę (niższy kurs)!'
idea: 'Kurs to cena jednej korony albo jednego dolara w złotych. Znamy kwotę w walucie, więc **mnożymy** ją przez kurs. Kolumnę wybieramy według tego, co robi kantor.'
parts:
  - label: 'a) Ile zapłacisz za $600\ \text{CZK}$?'
    task: '600 \cdot 0{,}18\ \text{zł}'
    idea: 'Przed wyjazdem kantor **sprzedaje** Ci korony, więc liczy po wyższym kursie sprzedaży $0{,}18\ \text{zł}$.'
    steps:
      - eq: '600 \cdot 0{,}18\ \text{zł} = 6 \cdot 100 \cdot 0{,}18\ \text{zł}'
        op: 'Najpierw $100 \cdot 0{,}18 = 18$'
        why: 'Kolejność mnożenia nie ma znaczenia, więc zaczynamy od łatwej pary. Mnożenie przez $100$ przesuwa przecinek o $2$ miejsca w prawo: z $0{,}18$ robi się $18$.'
      - eq: '6 \cdot 18\ \text{zł} = 108\ \text{zł}'
    final: '600 \cdot 0{,}18\ \text{zł} = 108\ \text{zł}'
  - label: 'b) Ile złotych dostał wujek za $40\ \text{USD}$?'
    task: '40 \cdot 3{,}90\ \text{zł}'
    idea: 'Po powrocie kantor **kupuje** dolary od wujka, więc płaci po niższym kursie kupna $3{,}90\ \text{zł}$.'
    steps:
      - eq: '40 \cdot 3{,}90\ \text{zł} = 4 \cdot 10 \cdot 3{,}90\ \text{zł}'
        op: 'Najpierw $10 \cdot 3{,}90 = 39$'
        why: 'Mnożenie przez $10$ przesuwa przecinek o jedno miejsce w prawo: z $3{,}90$ robi się $39$.'
      - eq: '4 \cdot 39\ \text{zł} = 156\ \text{zł}'
    final: '40 \cdot 3{,}90\ \text{zł} = 156\ \text{zł}'
```

```reveal
title: Zadanie 3 – wykryj błąd na paragonie!
prompt: 'Mama kupiła: $0{,}8\ \text{kg}$ pomidorów po $8{,}50\ \text{zł/kg}$, $1{,}5\ \text{kg}$ bananów po $6{,}40\ \text{zł/kg}$ oraz $3$ jogurty po $2{,}80\ \text{zł/szt.}$ Na paragonie wydrukowano sumę **$27{,}60\ \text{zł}$**. Sprawdź, czy paragon jest poprawny, czy wkradł się na niego błąd!'
hint: 'Policz osobno koszt pomidorów, bananów i jogurtów, a potem dodaj wszystkie trzy kwoty.'
idea: 'Wartość każdej pozycji to ilość razy cena za kilogram albo za sztukę. Dodajemy wartości trzech pozycji i porównujemy wynik z sumą na paragonie.'
steps:
  - eq: '0{,}8 \cdot 8{,}50\ \text{zł} = 6{,}80\ \text{zł}'
    note: 'W pamięci: $8 \cdot 8{,}5 = 68$, a $0{,}8$ to $8 : 10$, więc wynik dzielimy przez $10$ – przecinek przesuwa się o jedno miejsce w lewo.'
    op: 'Teraz banany'
    why: '$1{,}5\ \text{kg}$ to kilogram i pół kilograma: $6{,}40\ \text{zł}$ za kilogram i połowa tego, $3{,}20\ \text{zł}$, za pół.'
  - eq: '1{,}5 \cdot 6{,}40\ \text{zł} = 6{,}40\ \text{zł} + 3{,}20\ \text{zł} = 9{,}60\ \text{zł}'
    op: 'Teraz jogurty'
  - eq: '3 \cdot 2{,}80\ \text{zł} = 8{,}40\ \text{zł}'
    op: 'Dodajemy wartości trzech pozycji'
  - eq: '6{,}80 + 9{,}60 + 8{,}40 = 24{,}80\ \text{zł}'
    note: 'Tyle powinna pokazać kasa, a na paragonie wydrukowano $27{,}60\ \text{zł}$.'
    op: 'Liczymy różnicę'
final: '27{,}60\ \text{zł} - 24{,}80\ \text{zł} = 2{,}80\ \text{zł}'
result: 'Na paragonie jest błąd o **$2{,}80\ \text{zł}$** (wygląda na to, że kasjer przypadkiem nabił **cztery** jogurty zamiast trzech!). Warto od razu podejść do kasy i wyjaśnić pomyłkę.'
```

## Sprawdź się

```quiz
title: Budżet, waluty i paragony
questions:
  - question: 'Wyjeżdżasz na wycieczkę do Niemiec i chcesz w kantorze wymienić złotówki na $30\ \text{EUR}$. Tablica pokazuje: $\text{EUR}$ – kupno $4{,}20\ \text{zł}$, sprzedaż $4{,}35\ \text{zł}$. Ile złotych zapłacisz?'
    options:
      - text: '$130{,}50\ \text{zł}$'
        correct: true
      - text: '$126{,}00\ \text{zł}$'
        feedback: 'Użyto kursu KUPNA! Gdy to Ty chcesz dostać euro, kantor je SPRZEDAJE, więc obowiązuje wyższy kurs $4{,}35\ \text{zł}$.'
      - text: '$129{,}00\ \text{zł}$'
        feedback: 'Sprawdź mnożenie: $30 \cdot 4{,}35$ to tyle samo co $3 \cdot 43{,}5$, czyli $130{,}50\ \text{zł}$.'
      - text: '$135{,}00\ \text{zł}$'
        feedback: '$30 \cdot 4{,}50 = 135\ \text{zł}$, a tutaj kurs wynosi $4{,}35\ \text{zł}$.'
    explanation: 'Kantor sprzedaje euro po $4{,}35\ \text{zł}$, więc za $30\ \text{EUR}$ zapłacisz $30 \cdot 4{,}35 = 130{,}50\ \text{zł}$.'
  - question: 'Ile dolarów amerykańskich ($\text{USD}$) kupisz w kantorze za $240\ \text{zł}$, jeśli kurs kupna wynosi $3{,}85\ \text{zł}$, a kurs sprzedaży $4{,}00\ \text{zł}$?'
    options:
      - text: '$60\ \text{USD}$'
        correct: true
      - text: '$960\ \text{USD}$'
        feedback: 'Zamiast dzielić, pomnożono! Dolar jest droższy od złotówki, więc za $240\ \text{zł}$ dostaniesz mniej niż $240\ \text{USD}$.'
      - text: '$62\ \text{USD}$'
        feedback: 'Podzielono przez kurs kupna, a przy zakupie waluty obowiązuje kurs sprzedaży ($4{,}00\ \text{zł}$).'
      - text: '$40\ \text{USD}$'
        feedback: 'Sprawdź dzielenie $240 : 4 = 60$.'
    explanation: 'Dzielimy kwotę w złotówkach przez kurs sprzedaży kantoru: $240 : 4{,}00 = 60\ \text{USD}$.'
  - question: 'Na paragonie widnieje pozycja: „Winogrona $0{,}4\ \text{kg} \times 14{,}50\ \text{zł/kg}$”. Ile kosztowały winogrona?'
    options:
      - text: '$5{,}80\ \text{zł}$'
        correct: true
      - text: '$58{,}00\ \text{zł}$'
        feedback: 'Uwaga na przecinek! Kupiono mniej niż pół kilograma ($0{,}4\ \text{kg}$), więc zapłacisz mniej niż $7{,}25\ \text{zł}$.'
      - text: '$6{,}80\ \text{zł}$'
        feedback: 'Policz uważnie: $4 \cdot 14{,}50 = 58$, a po przesunięciu przecinka $0{,}4 \cdot 14{,}50 = 5{,}80\ \text{zł}$.'
      - text: '$7{,}25\ \text{zł}$'
        feedback: '$7{,}25\ \text{zł}$ to cena za pół kilograma ($0{,}5\ \text{kg}$), a tutaj jest $0{,}4\ \text{kg}$.'
    explanation: '$0{,}4 \cdot 14{,}50 = 5{,}80\ \text{zł}$ (szacowanie: nieco mniej niż połowa z $14{,}50\ \text{zł}$).'
  - question: 'Miesięczne przychody Antka wynoszą $150\ \text{zł}$, a jego wydatki to $115\ \text{zł}$. Ile miesięcy zajmie mu uzbieranie $140\ \text{zł}$ na nową piłkę (zaczynając od zera)?'
    options:
      - text: '$4$ miesiące'
        correct: true
      - text: '$3$ miesiące'
        feedback: 'W $3$ miesiące Antek odłoży $3 \cdot 35 = 105\ \text{zł}$ – wciąż zabraknie mu $35\ \text{zł}$.'
      - text: '$5$ miesięcy'
        feedback: 'Sprawdź dokładne dzielenie: $150 - 115 = 35\ \text{zł}$ miesięcznie, a $140 : 35 = 4$.'
      - text: '$1$ miesiąc'
        feedback: 'Antek nie odkłada całych $150\ \text{zł}$, bo $115\ \text{zł}$ wydaje!'
    explanation: |
      Najpierw obliczamy miesięczne oszczędności Antka:

      $$
      150\ \text{zł} - 115\ \text{zł} = 35\ \text{zł}
      $$

      Następnie dzielimy cenę piłki przez miesięczne oszczędności:

      $$
      140 : 35 = 4
      $$

      Antek uzbiera na piłkę w $4$ miesiące.
  - question: 'Kupujesz w sklepie zakupy za $34{,}65\ \text{zł}$ i płacisz banknotem $50\ \text{zł}$. Jaką resztę należy otrzymać?'
    options:
      - text: '$15{,}35\ \text{zł}$'
        correct: true
      - text: '$16{,}35\ \text{zł}$'
        feedback: 'Dodaj na próbę: $34{,}65 + 16{,}35 = 51{,}00\ \text{zł}$ – o złotówkę za dużo!'
      - text: '$15{,}45\ \text{zł}$'
        feedback: 'Do pełnej złotówki brakuje $100 - 65 = 35\ \text{gr}$, nie $45\ \text{gr}$!'
      - text: '$14{,}35\ \text{zł}$'
        feedback: 'Sprawdź: $34{,}65 + 0{,}35 = 35{,}00$, a $50 - 35 = 15\ \text{zł}$. Razem $15{,}35\ \text{zł}$.'
    explanation: |
      Dopełniamy najpierw do pełnej złotówki ($35{,}00\ \text{zł}$), a potem do $50{,}00\ \text{zł}$:

      $$
      34{,}65\ \text{zł} + 0{,}35\ \text{zł} = 35{,}00\ \text{zł}
      $$

      $$
      50{,}00\ \text{zł} - 35{,}00\ \text{zł} = 15{,}00\ \text{zł}
      $$

      Łączna reszta wynosi $0{,}35\ \text{zł} + 15{,}00\ \text{zł} = 15{,}35\ \text{zł}$.
```

## Podsumowanie

- **Budżet** porządkuje przychody i wydatki, a ich różnica to **oszczędności**. Najłatwiej oszczędzać, odkładając ustaloną kwotę na samym początku miesiąca.
- W **kantorze** nazwy kolumn odnoszą się zawsze do kantoru: gdy kupujesz walutę przed wyjazdem, płacisz **kurs sprzedaży** (wyższy); gdy oddajesz walutę po powrocie, dostajesz **kurs kupna** (niższy).
- Przeliczając obcą walutę na złotówki – **mnożysz** przez kurs; szukając, ile obcej waluty dostaniesz za określoną sumę złotówek – **dzielisz** przez kurs sprzedaży.
- Na **paragonie** sprawdzaj masę w kilogramach (np. $0{,}25\ \text{kg} = 250\ \text{g}$), mnożenie przez cenę jednostkową, naliczone rabaty oraz wydaną resztę.
