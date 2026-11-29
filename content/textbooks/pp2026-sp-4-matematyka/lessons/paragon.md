---
title: 'Czytamy paragon i porównujemy ceny'
requirements: ["kl4-6.2.13", "kl4-6.5.1", "kl4-6.1.35"]
minutes: 45
status: szkic
goals:
  - odczytasz wszystkie informacje z paragonu sklepowego i sprawdzisz, czy rachunek się zgadza,
  - oszacujesz koszt zakupów w pamięci przed podejściem do kasy,
  - porównasz ceny produktów o różnych wagach i wielkościach opakowań,
  - rozpoznasz, kiedy promocja lub większe opakowanie naprawdę się opłaca.
keywords: [paragon, zakupy, rabat, szacowanie, porównywanie cen, cena jednostkowa, promocja]
---

## Piknikowe zakupy Stasia

Staś robi z tatą zakupy na klasowy piknik w osiedlowym sklepie „Pod Dębem”. Przy kasie dostają papierowy **paragon**. Tata uczy Stasia ważnego nawyku: „Zanim odejdziesz od kasy, rzuć okiem na paragon. Błędy zdarzają się nawet komputerom!”.

Chwilę wcześniej przy półce z sokami Staś zastanawiał się nad inną zagadką: mały kartonik soku kosztuje tylko **3,00 zł**, a duży litrowy karton aż **7,20 zł**. Który sok jest tak naprawdę tańszy? W tej lekcji nauczysz się sprawdzać rachunki, szacować koszty w kolejce i bezbłędnie porównywać ceny!

## Jak czytać paragon?

```scene
model: matematyka/paragon
title: Paragon ze sklepu „Pod Dębem”
caption: 'Kliknij wiersz paragonu – w ramce zobaczysz, jak powstała ta liczba.'
height: 460
params: { tryb: paragon }
controls:
  - id: wiersz
    label: Sprawdzam
    type: choice
    options: [{ value: '', label: '–' }, { value: ilosc, label: ilości }, { value: '1', label: kajzerki }, { value: '3', label: soki }, { value: razem, label: RAZEM }, { value: rabat, label: rabat }, { value: reszta, label: reszta }]
steps:
  - title: Trzy części paragonu
    text: 'U góry **pozycje** – co kupiono. Niżej **suma** z rabatem, na końcu **gotówka i reszta**. Każdą liczbę da się sprawdzić.'
    state: { wiersz: '' }
  - title: 'Krok 1: ilości'
    text: 'Niebieskie liczby to **ilości**: 1 chleb, 4 kajzerki, 2 kg jabłek, 2 soki, 1 ser. Zgadzają się z tym, co w torbie?'
    focus: ilosc
    state: { wiersz: ilosc }
  - title: 'Krok 2: wartość pozycji'
    text: 'Kajzerki: ilość · cena. W groszach łatwiej: $4 \cdot 85\text{ gr} = 340\text{ gr} = 3{,}40\text{ zł}$.'
    focus: pozycja
    state: { wiersz: '1' }
  - title: Soki
    text: '$2 \cdot 6{,}25\text{ zł} = 12{,}50\text{ zł}$ – tyle stoi w kolumnie wartości.'
    focus: pozycja
    state: { wiersz: '3' }
  - title: 'Krok 3: suma'
    text: 'RAZEM to suma wartości wszystkich pozycji: $5{,}60 + 3{,}40 + 9{,}00 + 12{,}50 + 8{,}90 = 39{,}40\text{ zł}$.'
    state: { wiersz: razem }
  - title: Rabat
    text: 'Rabat z karty klienta odejmujemy od sumy: $39{,}40 - 2{,}00 = 37{,}40\text{ zł}$ do zapłaty.'
    state: { wiersz: rabat }
  - title: 'Krok 4: reszta'
    text: 'Z 50,00 zł: od 37,40 do 38,00 to 60 gr, od 38,00 do 50,00 to 12 zł – reszta **12,60 zł**. Wszystko się zgadza!'
    state: { wiersz: reszta }
parts:
  - id: pozycja
    name: Pozycje
    text: 'Każdy wiersz: nazwa towaru, ilość × cena jednostkowa i **wartość** po prawej.'
  - id: ilosc
    name: Ilości
    text: 'Liczba sztuk, kilogramów albo opakowań. Sprawdź je z tym, co masz w torbie.'
  - id: suma
    name: RAZEM
    text: 'Suma wartości wszystkich pozycji.'
  - id: rabat
    name: Rabat i DO ZAPŁATY
    text: 'Rabat odejmujemy od sumy – wychodzi kwota do zapłaty.'
  - id: reszta
    name: Gotówka i reszta
    text: 'Reszta = gotówka − do zapłaty. Najłatwiej doliczać: do pełnego złotego, potem do 50 zł.'
  - id: objasnienie
    name: Ramka z rachunkiem
    text: 'Tu widać działanie, z którego wzięła się wybrana liczba.'
```



Zobacz, jak wygląda paragon ze sklepu „Pod Dębem”:

| Towar | Ilość i cena jednostkowa | Wartość |
|---|:---:|---:|
| Chleb wiejski | $1\text{ szt.} \cdot 5{,}60\text{ zł}$ | 5,60 zł |
| Bułka kajzerka | $4\text{ szt.} \cdot 0{,}85\text{ zł}$ | 3,40 zł |
| Jabłka (waga) | $2\text{ kg} \cdot 4{,}50\text{ zł}$ | 9,00 zł |
| Sok jabłkowy 1 l | $2\text{ szt.} \cdot 6{,}25\text{ zł}$ | 12,50 zł |
| Ser żółty | $1\text{ op.} \cdot 8{,}90\text{ zł}$ | 8,90 zł |
| **RAZEM** | | **39,40 zł** |
| **Rabat (karta klienta)** | | **−2,00 zł** |
| **DO ZAPŁATY** | | **37,40 zł** |
| **GOTÓWKA** | | **50,00 zł** |
| **RESZTA** | | **12,60 zł** |

```steps
title: Jak sprawdzić paragon w czterech krokach?
steps:
  - icon: 🔎
    text: '**Krok 1 (ilość towarów):** Sprawdź, czy liczba sztuk zgadza się z tym, co masz w torbie (np. 4 kajzerki, 2 soki).'
  - icon: ✖️
    text: '**Krok 2 (wartość pozycji):** Pomnóż ilość przez cenę za jedną sztukę lub kilogram, np. $4 \cdot 0{,}85\text{ zł} = 340\text{ gr} = \mathbf{3{,}40\text{ zł}}$, a $2 \cdot 6{,}25\text{ zł} = \mathbf{12{,}50\text{ zł}}$.'
  - icon: ➕
    text: '**Krok 3 (suma i rabat):** Dodaj wartości wszystkich pozycji: $5{,}60 + 3{,}40 = 9{,}00\text{ zł}$; $9{,}00 + 9{,}00 = 18{,}00\text{ zł}$; $18{,}00 + 12{,}50 = 30{,}50\text{ zł}$; $30{,}50 + 8{,}90 = \mathbf{39{,}40\text{ zł}}$. Po odjęciu rabatu $2{,}00\text{ zł}$ zostaje **37,40 zł**.'
  - icon: 💵
    text: '**Krok 4 (reszta):** Sprawdź resztę z 50,00 zł: od 37,40 do 38,00 to 60 gr, od 38,00 do 50,00 to 12 zł → **12,60 zł**. Wszystko się zgadza!'
```

## Szacowanie w kolejce – czy wystarczy mi pieniędzy?

Wyobraź sobie, że masz w portfelu **30 zł**, a w koszyku cztery rzeczy o cenach: **6,89 zł**, **4,95 zł**, **9,20 zł** i **7,85 zł**. Stoisz już w kolejce do kasy i nie chcesz dodawać groszy na głos. Co możesz zrobić?

```scene
model: matematyka/paragon
title: Szacowanie w kolejce
caption: 'Każda cena to pasek na podziałce złotych. Zaokrąglij ceny w górę i porównaj szacunek z dokładną sumą.'
height: 460
params: { tryb: szacowanie, ceny: '6,89;4,95;9,20;7,85', budzet: 30 }
controls:
  - { id: zaokraglij, label: Zaokrąglij w górę, type: toggle, value: false }
  - { id: suma, label: Pokaż sumy, type: toggle, value: false }
steps:
  - title: Cztery ceny, 30 zł w portfelu
    text: 'Złote paski to ceny z koszyka: 6,89 zł, 4,95 zł, 9,20 zł i 7,85 zł. Kreski podziałki stoją co 1 zł.'
    state: { zaokraglij: false, suma: false }
  - title: Zaokrąglamy w górę
    text: 'Każdą cenę dociągamy do **najbliższej kreski w prawo**: 6,89 → 7, 4,95 → 5, 9,20 → 10, 7,85 → 8. Szacunek nigdy nie jest mniejszy od ceny.'
    focus: zaokraglenie
    state: { zaokraglij: true, suma: false }
  - title: Dodajemy pełne złote
    text: 'W pamięci: $7 + 5 + 10 + 8 = 30\text{ zł}$. Przerywany pasek szacunku sięga dokładnie kreski 30 zł.'
    focus: szacunek
    state: { zaokraglij: true, suma: true }
  - title: Dokładna suma jest mniejsza
    text: 'Prawdziwa suma (złoty pasek) to **28,89 zł** – krótsza od szacunku. Skoro nawet zawyżony szacunek mieści się w 30 zł, pieniędzy na pewno wystarczy.'
    state: { zaokraglij: true, suma: true }
parts:
  - id: ceny
    name: Ceny
    text: 'Każda cena to pasek; podziałka co 1 zł.'
  - id: zaokraglenie
    name: Zaokrąglenie w górę
    text: 'Kawałek dołożony do pełnego złotego. Dzięki niemu szacunek jest zawsze większy albo równy cenie.'
  - id: szacunek
    name: Szacunek
    text: 'Suma zaokrąglonych cen – łatwa do policzenia w pamięci.'
  - id: dokladnie
    name: Dokładna suma
    text: 'Suma cen z groszami. Jest mniejsza od szacunku w górę.'
  - id: budzet
    name: Budżet
    text: 'Kreska pokazuje, ile masz w portfelu. Gdy szacunek jest przed kreską albo na niej – wystarczy.'
```

Zastosuj **szacowanie w górę**! Zaokrąglij każdą cenę w górę do pełnych złotych:
- $6{,}89\text{ zł} \to 7\text{ zł}$,
- $4{,}95\text{ zł} \to 5\text{ zł}$,
- $9{,}20\text{ zł} \to 10\text{ zł}$,
- $7{,}85\text{ zł} \to 8\text{ zł}$.

Dodajemy pełne złotówki w głowie: $7 + 5 + 10 + 8 = \mathbf{30\text{ zł}}$. Skoro nawet po **zawyżeniu** każdej z cen wyszło równo 30 zł, to prawdziwy rachunek na pewno jest niższy (dokładnie 28,89 zł) i Twoje 30 zł spokojnie wystarczy!

```callout
kind: wskazowka
title: Dlaczego przy kasie szacujemy w górę?
text: 'Jeśli sprawdzasz, czy wystarczy Ci gotówki, bezpieczniej jest **zaokrąglić każdą cenę w górę** (np. 9,20 zł do 10 zł). Wtedy masz pewność, że na kasie nie zabraknie Ci kilku złotych – najwyżej zostanie przyjemna reszta!'
```

## Które opakowanie jest naprawdę tańsze?

Wróćmy do zagadki Stasia z półki z sokami:
- mały kartonik (**250 ml**) kosztuje **3,00 zł**,
- duży karton (**1 litr = 1000 ml**) kosztuje **7,20 zł**.

```scene
model: matematyka/paragon
title: Ta sama ilość – uczciwe porównanie
caption: 'Przerywana ramka to miarka 1 l albo 1 kg. Ułóż w niej opakowania i porównaj, ile kosztuje cała miarka.'
height: 460
params: { tryb: opakowania, werdykt: true }
controls:
  - id: para
    label: Produkt
    type: choice
    options: [{ value: soki, label: soki }, { value: orzechy, label: orzechy }]
  - { id: uloz, label: Ułóż w miarce, type: toggle, value: false }
steps:
  - title: Dwa różne opakowania
    text: 'Mały kartonik ma **250 ml** i kosztuje 3,00 zł. Duży karton ma **1 l** i kosztuje 7,20 zł. Ceny 3,00 zł i 7,20 zł nie dają się uczciwie porównać.'
    state: { para: soki, uloz: false }
  - title: Wypełniamy litr
    text: 'Do miarki 1 litra wchodzą **4 małe kartoniki** ($4 \cdot 250\text{ ml} = 1000\text{ ml}$). Litr z kartoników kosztuje $4 \cdot 3{,}00 = 12{,}00\text{ zł}$.'
    focus: opakowanie-a
    state: { para: soki, uloz: true, werdykt: false }
  - title: Duży karton wygrywa
    text: 'Duży karton to od razu cały litr za **7,20 zł** – o 4,80 zł taniej niż litr z małych kartoników.'
    state: { para: soki, uloz: true, werdykt: true }
  - title: Orzechy – miarka 1 kg
    text: 'Paczka 200 g za 10 zł czy 250 g za 12 zł? Teraz miarka to **1 kg = 1000 g**.'
    state: { para: orzechy, uloz: false }
  - title: Cena za kilogram
    text: 'Do kilograma wchodzi 5 paczek po 200 g ($5 \cdot 10 = 50\text{ zł}$) albo 4 paczki po 250 g ($4 \cdot 12 = 48\text{ zł}$). Druga paczka jest tańsza o 2 zł na kilogramie.'
    state: { para: orzechy, uloz: true, werdykt: true }
parts:
  - id: opakowanie-a
    name: Mniejsze opakowanie
    text: 'Tyle opakowań, ile zmieści się w miarce. Ich ceny dodają się do ceny całej miarki.'
  - id: opakowanie-b
    name: Większe opakowanie
    text: 'To samo dla drugiego opakowania – na tej samej miarce.'
  - id: miarka
    name: Miarka 1 l / 1 kg
    text: 'Ta sama ilość dla obu produktów. Dopiero wtedy ceny można porównać.'
  - id: werdykt
    name: Wniosek
    text: 'Tańsze jest to opakowanie, z którego miarka kosztuje mniej.'
```

Nie wolno porównywać samej ceny 3,00 zł z 7,20 zł, bo te opakowania mają różną wielkość! Żeby porównanie było uczciwe, musimy sprowadzić oba produkty do **tej samej ilości** – na przykład do **1 litra**, **1 kilograma** albo **1 sztuki**:
- W 1 litrze mieszczą się **4 małe kartoniki** ($4 \cdot 250\text{ ml} = 1000\text{ ml}$).
- Gdyby Staś kupił 4 małe kartoniki, zapłaciłby $4 \cdot 3{,}00\text{ zł} = \mathbf{12{,}00\text{ zł}}$ za litr!
- Tymczasem duży karton 1 litra kosztuje tylko **7,20 zł** – aż o **4,80 zł taniej**!

Sprawdźmy jeszcze trudniejszy przypadek na przykładzie orzechów:

```steps
title: 'Co jest tańsze: 200 g orzechów za 10 zł czy 250 g za 12 zł?'
steps:
  - icon: ⚖️
    text: 'Obie paczki mają inną wagę, więc przeliczmy obie na **1 kilogram** ($1\text{ kg} = 1000\text{ g}$).'
  - text: '**Pierwsza paczka (200 g za 10 zł):** W 1000 g mieści się $1000 : 200 = \mathbf{5}$ takich paczek. Cena za 1 kg to $5 \cdot 10\text{ zł} = \mathbf{50\text{ zł}}$.'
  - text: '**Druga paczka (250 g za 12 zł):** W 1000 g mieści się $1000 : 250 = \mathbf{4}$ takie paczki. Cena za 1 kg to $4 \cdot 12\text{ zł} = \mathbf{48\text{ zł}}$.'
  - title: Wniosek
    text: 'Tańsza w przeliczeniu na kilogram jest **druga paczka (250 g za 12 zł)** – oszczędzasz 2 zł na każdym kilogramie!'
```

```callout
kind: ciekawostka
title: Mały druk, który ratuje portfel!
text: 'W każdym sklepie w Polsce na cenówce na półce – małym drukiem pod dużą ceną – musi być napisana **cena jednostkowa**, czyli cena za **1 kg**, **1 litr** albo **1 sztukę**. Zanim sięgniesz po „superpromocję”, zerknij na ten mały napis i porównaj ceny od razu!'
```

Pamiętaj też o jednej ważnej, życiowej zasadzie: duże opakowanie opłaca się **tylko wtedy, gdy naprawdę je zużyjesz**. Jeśli kupisz dwa razy większy jogurt w promocji, ale połowę wyrzucisz po terminie ważności, to nie zaoszczędzisz – tylko stracisz pieniądze i zmarnujesz jedzenie!

## Twoja kolej

```match
title: Połącz ofertę ze sklepu z ceną jednostkową
pairs:
  - { left: '5 zeszytów za 15,00 zł', right: '3,00 zł za 1 sztukę' }
  - { left: '250 g truskawek za 6,00 zł', right: '24,00 zł za 1 kg' }
  - { left: '6 butelek wody za 12,60 zł', right: '2,10 zł za 1 butelkę' }
  - { left: '500 g masła za 16,00 zł', right: '32,00 zł za 1 kg' }
  - { left: '4 bułki za 3,60 zł', right: '0,90 zł za 1 sztukę' }
```

```reveal
title: Zadanie 1 – znajdź błąd na paragonie!
prompt: 'Zuzia kupiła 3 zeszyty po 3,40 zł i piórnik za 18,50 zł. Na paragonie wydrukowała się suma RAZEM: 30,70 zł. Czy paragon jest poprawny? Jeśli nie, o ile pomyliła się kasa?'
hint: 'Policz najpierw koszt 3 zeszytów, a potem dodaj cenę piórnika.'
answer: 'Trzy zeszyty kosztują $3 \cdot 3{,}40\text{ zł} = 9\text{ zł} + 120\text{ gr} = 10{,}20\text{ zł}$. Razem z piórnikiem: $10{,}20 + 18{,}50 = \mathbf{28{,}70\text{ zł}}$. Paragon zawiera błąd – policzono o $30{,}70 - 28{,}70 = \mathbf{2{,}00\text{ zł}}$ za dużo!'
```

```reveal
title: Zadanie 2 – szybkie szacowanie w sklepie
prompt: 'Staś ma 40 zł i chce kupić zestaw klocków za 18,90 zł, flamastry za 11,80 zł oraz klej za 6,70 zł. Oszacuj w pamięci (bez dokładnego dodawania groszy), czy 40 zł wystarczy.'
hint: 'Zaokrąglij każdą cenę w górę do pełnych złotych i zsumuj.'
answer: 'Zaokrąglamy w górę: $19 + 12 + 7 = 38\text{ zł}$. Ponieważ nawet po zawyżeniu cen wychodzi mniej niż 40 zł, **pieniędzy na pewno wystarczy**! (Dokładny koszt to 37,40 zł, więc zostanie jeszcze 2,60 zł reszty).'
```

```reveal
title: Zadanie 3 – promocja „3 w cenie 2”
prompt: 'Jeden batonik zbożowy kosztuje 2,70 zł. W promocji „kup 3, zapłać za 2” ile tak naprawdę kosztuje jeden batonik?'
hint: 'Najpierw policz, ile zapłacisz za wszystkie 3 batoniki, a potem podziel tę kwotę przez 3 (najłatwiej w groszach!).'
answer: 'Za 3 batoniki płacisz jak za 2: $2 \cdot 2{,}70\text{ zł} = 5{,}40\text{ zł} = 540\text{ gr}$. Dzielimy przez 3 batoniki: $540\text{ gr} : 3 = 180\text{ gr} = \mathbf{1{,}80\text{ zł}}$ za jeden batonik. To o 90 gr taniej na sztuce!'
```

## Sprawdź się

```quiz
title: Paragon i porównywanie cen
questions:
  - question: 'Na paragonie ze sklepu „Pod Dębem” z lekcji ile kosztowały 2 kg jabłek?'
    options:
      - text: '9,00 zł'
        correct: true
      - text: '4,50 zł'
        feedback: '4,50 zł to cena za 1 kilogram, a kupiono 2 kilogramy.'
      - text: '12,50 zł'
        feedback: '12,50 zł kosztowały 2 kartony soku jabłkowego.'
      - text: '8,50 zł'
  - question: 'Na półce stoją dwie paczki ryżu: 500 g za 4,80 zł oraz 1 kg za 8,90 zł. Który ryż jest tańszy w przeliczeniu na 1 kg i o ile?'
    options:
      - text: 'paczka 1 kg – taniej o 70 gr na kilogramie'
        correct: true
      - text: 'paczka 500 g – taniej o 4,10 zł'
        feedback: '500 g to tylko pół kilograma! Za 1 kg w mniejszych paczkach zapłacisz $2 \cdot 4{,}80 = 9{,}60\text{ zł}$.'
      - text: 'paczka 1 kg – taniej o 1,70 zł na kilogramie'
        feedback: 'Sprawdź różnicę: $9{,}60 - 8{,}90 = 0{,}70\text{ zł}$, czyli 70 groszy.'
      - text: 'oba kosztują tyle samo za kilogram'
    explanation: 'Dwie paczki po 500 g to 1 kg i kosztują $2 \cdot 4{,}80 = 9{,}60\text{ zł}$. Paczka 1 kg za 8,90 zł jest tańsza o 0,70 zł (70 gr).'
  - question: 'Masz 25 zł. W koszyku są cztery produkty po: 5,99 zł, 6,49 zł, 4,89 zł i 5,79 zł. Które szacowanie daje pewność, że pieniędzy wystarczy?'
    options:
      - text: '6 + 7 + 5 + 6 = 24 zł – na pewno wystarczy'
        correct: true
      - text: '5 + 6 + 4 + 5 = 20 zł – na pewno wystarczy'
        feedback: 'Zaokrąglając w dół, zaniżasz wynik – czasem taki wynik mieści się w limicie, choć prawdziwa cena go przekracza!'
      - text: '6 + 6 + 5 + 6 = 23 zł – ale 6,49 zaokrąglono w dół'
        feedback: 'Dla pełnej pewności wszystkie ceny zaokrąglamy w górę (6,49 zł → 7 zł).'
      - text: 'nie wystarczy, bo to ponad 25 zł'
    explanation: 'Każdą cenę zaokrągliliśmy w górę (6 + 7 + 5 + 6 = 24 zł < 25 zł), więc rzeczywisty rachunek na pewno zmieści się w 25 zł.'
  - question: 'Paczka suszonych śliwek o wadze 200 g kosztuje 8,00 zł. Jaka cena za 1 kg powinna widnieć małym drukiem na etykiecie?'
    options:
      - text: '40,00 zł / kg'
        correct: true
      - text: '16,00 zł / kg'
        feedback: '200 g to jedna piąta kilograma (nie połowa), bo $1000 : 200 = 5$.'
      - text: '32,00 zł / kg'
        feedback: '4 paczki po 200 g to dopiero 800 g, a na 1 kg potrzeba 5 paczek.'
      - text: '80,00 zł / kg'
    explanation: 'W 1 kg mieści się 5 paczek po 200 g, więc $5 \cdot 8{,}00\text{ zł} = 40{,}00\text{ zł}$ za kilogram.'
  - question: 'Kiedy NIE opłaca się kupić większego opakowania z niższą ceną za kilogram?'
    options:
      - text: 'Gdy nie zdążysz go zjeść przed końcem terminu ważności i część się zepsuje.'
        correct: true
      - text: 'Gdy cena jednostkowa jest niższa niż w małym opakowaniu.'
      - text: 'Gdy produkt ma długi termin ważności i często go używasz.'
      - text: 'Gdy robisz zakupy na wspólną wycieczkę dla całej klasy.'
```

## Podsumowanie

- Sprawdzając **paragon**, kontrolujemy ilość sztuk, iloczyn `ilość · cena`, sumę, ewentualny rabat oraz wydaną resztę.
- Przed podejściem do kasy warto **oszacować sumę w górę** do pełnych złotych – daje to pewność, czy pieniędzy wystarczy.
- Uczciwe porównanie cen wymaga przeliczenia na **tę samą ilość** (np. 1 sztukę, 1 litr lub 1 kg) – pomaga w tym cena jednostkowa na etykiecie.
- Podczas rozsądnych zakupów warto sprawdzać promocje i kupować tylko tyle, ile naprawdę się zużyje.
