---
title: "Średnia arytmetyczna i rozsądne decyzje finansowe"
requirements: ["kl4-6.5.3", "kl4-6.5.4", "kl4-6.5.1"]
minutes: 45
status: szkic
goals:
  - zrozumiesz średnią arytmetyczną obrazowo – jako wyrównywanie słupków do jednego poziomu i punkt równowagi,
  - obliczysz średnią arytmetyczną danych z tabeli, wykresu liniowego lub tekstu (oraz wyznaczysz brakującą liczbę ze znanej średniej),
  - porównasz wydatki i ocenisz opłacalność różnych ofert (np. karnetu i biletów jednorazowych), zauważając też sytuacje, gdy średnia potrafi zmylić.
keywords: [średnia arytmetyczna, wyrównywanie słupków, wykres liniowy, wydatki, budżet, opłacalność, wartość odstająca]
---

## Wyrównywanie wież z klocków

```scene
model: matematyka/wyrownywanie-wiez
title: Wyrównywanie wież z klocków
caption: Przesuwaj suwak wyrównywania – klocki przechodzą z wyższych wież na niższe. Przełączniki dodają bardzo wysoką wieżę i ustawiają wieże po kolei.
height: 460
params: { zestaw: wieze }
controls:
  - { id: postep, label: Wyrównywanie, type: slider, min: 0, max: 100, step: 5, value: 0, unit: "%" }
  - { id: odstajaca, label: Jedna bardzo wysoka wieża, type: toggle, value: false }
  - { id: srodkowa, label: Ustaw po kolei (środkowa), type: toggle, value: false }
steps:
  - title: Cztery wieże
    text: 'Antek ma $2$ klocki, Maja $5$, Kacper $3$, a Oliwia $6$. Wieże są różnej wysokości.'
    focus: wieze
    state: { postep: 0, odstajaca: false, srodkowa: false }
  - title: Przenosimy klocki
    text: 'Zdejmujemy klocki z najwyższych wież (Oliwii i Mai) i kładziemy na najniższe (Antka i Kacpra).'
    focus: klocek
    state: { postep: 50, odstajaca: false, srodkowa: false }
  - title: Równy poziom
    text: 'Wszystkie wieże mają teraz po $4$ klocki. Ten wspólny poziom to **średnia arytmetyczna**.'
    focus: poziom
    state: { postep: 100, odstajaca: false, srodkowa: false }
  - title: Suma się nie zmienia
    text: 'Klocków jest wciąż $2 + 5 + 3 + 6 = 16$. Rozdzielone po równo na $4$ wieże dają $16 : 4 = 4$.'
    focus: suma
    state: { postep: 100, odstajaca: false, srodkowa: false }
  - title: Jedna bardzo wysoka wieża
    text: 'Gdyby Oliwia miała aż $14$ klocków, suma wynosiłaby $24$, a średnia $24 : 4 = 6$ – więcej niż mają trzy z czterech wież!'
    focus: odstajaca
    state: { postep: 100, odstajaca: true, srodkowa: false }
  - title: Środkowa wartość
    text: 'Ustawmy wieże po kolei: $2, 3, 5, 14$. W środku stoją wieże $3$ i $5$ – wysoka wieża Oliwii prawie ich nie rusza, a średnią podniosła do $6$.'
    focus: srodkowa
    state: { postep: 0, odstajaca: true, srodkowa: true }
parts:
  - id: wieze
    name: Wieże
    text: 'Każda wieża to jedna liczba z zestawu – tyle klocków, ile wynosi ta liczba.'
  - id: klocek
    name: Przenoszony klocek
    text: 'Klocki wędrują z wyższych wież na niższe. Żadnego nie dokładamy i żadnego nie wyrzucamy.'
  - id: poziom
    name: Poziom średniej
    text: 'Wysokość, na której wszystkie wieże się zrównały. To **średnia arytmetyczna**: suma podzielona przez liczbę wież.'
  - id: suma
    name: Suma
    text: 'Łączna liczba klocków. Przenoszenie jej nie zmienia – dlatego średnią liczymy jako sumę podzieloną przez liczbę wież.'
  - id: odstajaca
    name: Wartość odstająca
    text: 'Jedna wieża dużo wyższa od pozostałych. Jej klocki rozchodzą się po wszystkich wieżach i mocno podnoszą średnią.'
  - id: srodkowa
    name: Środkowa wartość
    text: 'Po ustawieniu wież od najniższej do najwyższej – wieża (albo dwie wieże) w samym środku. Jedna bardzo wysoka wieża prawie jej nie zmienia.'
```

Antek, Maja, Kacper i Oliwia zbudowali cztery wieże z jednakowych klocków. Wieża Antka ma **$2$** klocki, Mai **$5$**, Kacpra **$3$**, a Oliwii **$6$** klocków. Przyjaciele chcą, aby wszystkie cztery wieże były **idealnie równej wysokości**, ale nie wolno dokładać ani wyrzucać żadnego klocka!

Co robią? Zdejmują klocki z najwyższych wież (Oliwii i Mai) i przekładają je na najniższe (Antka i Kacpra). Kiedy wszystkie cztery wieże zrównają się na jednym poziomie, każda ma dokładnie **$4$ klocki**!

Zauważ, co wydarzyło się w liczbach: wszystkich klocków razem było $2 + 5 + 3 + 6 = 16$, a dzieliliśmy je sprawiedliwie na $4$ równe wieże, więc każda dostała $16 : 4 = \mathbf{4}$ klocki. Właśnie tę wyrównaną wysokość nazywamy **średnią arytmetyczną**!

```callout
kind: definicja
title: Średnia arytmetyczna
text: '**Średnia arytmetyczna** kilku liczb to ich suma podzielona przez liczbę tych składników. Obrazowo mówi ona, ile przypadłoby na każdy słupek (każdy dzień, każdą osobę), gdybyśmy całą sumę rozdzielili **równo po tyle samo**.'
```

## Punkt równowagi na osi liczbowej

Średnia arytmetyczna ma jeszcze jedno piękne znaczenie: na osi liczbowej jest **punktem równowagi** (jak podpora huśtawki!). Zawsze leży pomiędzy najmniejszą a największą z danych liczb, a łączna odległość liczb mniejszych od średniej jest dokładnie równa łącznej odległości liczb większych od średniej.

Przekonaj się o tym na przykładzie temperatur zmierzonych w południe przez 4 wiosenne dni: **$14^\circ\text{C}$, $16^\circ\text{C}$, $19^\circ\text{C}$, $23^\circ\text{C}$**.

```numberline
title: Znajdź średnią jako punkt równowagi
task: 'Oblicz średnią arytmetyczną temperatur 14 °C, 16 °C, 19 °C i 23 °C, a następnie zaznacz wynik na osi liczbowej.'
min: 12
max: 24
subdivisions: 1
target: 18
tolerance: 0.01
```

Sprawdźmy równowagę wokół **$18^\circ\text{C}$**:

```derivation
title: 'Średnia temperatur i sprawdzenie punktu równowagi'
steps:
  - label: 'Krok 1 – Suma czterech temperatur'
    eq: '14 + 16 + 19 + 23 = 72'
    op: 'Dzielimy sumę przez $4$ dni'
    why: 'Średnia arytmetyczna to suma wszystkich pomiarów podzielona przez ich liczbę.'
  - label: 'Krok 2 – Średnia temperatura'
    eq: '72 : 4 = 18^\circ\text{C}'
    op: 'Sprawdzamy łączną odległość liczb mniejszych od $18$'
    why: 'Zobaczymy, ile stopni „brakuje” po lewej stronie huśtawki.'
  - label: 'Sprawdzenie – Lewe ramię huśtawki ($14$ i $16$)'
    eq: '(18 - 14) + (18 - 16) = 4 + 2'
    op: 'Dodajemy obie odległości'
    why: 'Sprawdzamy łączne odchylenie w lewo od $18$.'
  - eq: '6'
  - label: 'Sprawdzenie – Prawe ramię huśtawki ($19$ i $23$)'
    eq: '(19 - 18) + (23 - 18) = 1 + 5'
    op: 'Dodajemy obie odległości'
    why: 'Sprawdzamy łączne odchylenie w prawo od $18$.'
  - eq: '6'
result: 'Dokładnie **$6$** w lewo i **$6$** w prawo – huśtawka stoi idealnie poziomo wokół **$18^\circ\text{C}$**!'
```

## Średnia w budżecie i mądre decyzje finansowe

Średnia arytmetyczna to świetne narzędzie do planowania kieszonkowego i porównywania ofert w sklepach, na basenie czy w komunikacji miejskiej.

### 1. Ile naprawdę wydaję w szkolnym sklepiku?

Antek spisał w tabeli swoje wydatki w sklepiku szkolnym przez jeden tydzień:

| Dzień | Poniedziałek | Wtorek | Środa | Czwartek | Piątek |
|---|---|---|---|---|---|
| Wydatek | $6{,}00\text{ zł}$ | $4{,}50\text{ zł}$ | $5{,}00\text{ zł}$ | $7{,}50\text{ zł}$ | $7{,}00\text{ zł}$ |

Obliczmy łączny i średni dzienny wydatek Antka w ciągu $5$ dni:

```derivation
title: 'Średni dzienny wydatek Antka w sklepiku'
steps:
  - label: 'Krok 1 – Suma wydatków z 5 dni'
    eq: '6{,}00 + 4{,}50 + 5{,}00 + 7{,}50 + 7{,}00'
    op: 'Łączymy w pary liczby z połówkami i pełne złotówki'
    why: 'Para $4{,}50 + 7{,}50$ daje równe $12\text{ zł}$, dzięki czemu liczy się bez trudu w pamięci!'
  - eq: '(4{,}50 + 7{,}50) + (6 + 5 + 7)'
    op: 'Obliczamy obie sumy w nawiasach'
    why: 'Zastępujemy każdy nawias prostszą liczbą.'
  - eq: '12 + 18'
    op: 'Dodajemy oba wyniki'
    why: 'Dostajemy łączny tygodniowy wydatek Antka.'
  - eq: '30{,}00\text{ zł}'
    op: 'Dzielimy sumę przez $5$ dni szkolnych'
    why: 'Średni dzienny wydatek to łączna kwota podzielona równo na $5$ dni.'
  - label: 'Krok 2 – Średni dzienny wydatek'
    eq: '30{,}00\text{ zł} : 5 = 6{,}00\text{ zł}'
result: 'Średni dzienny wydatek Antka wynosi **$6{,}00\text{ zł}$**.'
```

Dzięki temu Antek od razu widzi, że w czterotygodniowym miesiącu (20 dni szkolnych) wyda przy takim tempie około $20 \cdot 6 = 120\text{ zł}$! Jeśli chce odłożyć pieniądze na nową grę, łatwiej zaplanować np. średnio $4\text{ zł}$ dziennie i brać kanapkę z domu.

### 2. Karnet czy bilety jednorazowe? Sprawdzamy opłacalność!

Kacper uwielbia pływać. Pojedynczy bilet ulgowy na basen kosztuje **$14\text{ zł}$**, a karnet miesięczny bez limitu wejść kosztuje **$96\text{ zł}$**. Co bardziej się opłaca?

```steps
title: Kiedy karnet naprawdę się opłaca?
steps:
  - icon: 🏊
    title: 'Wariant A: 6 wizyt w miesiącu'
    text: 'Pojedyncze bilety kosztują $6 \cdot 14\text{ zł} = \mathbf{84\text{ zł}}$. To o $12\text{ zł}$ taniej niż karnet ($96\text{ zł}$)! Gdyby Kacper kupił karnet, jedno wejście kosztowałoby go średnio aż $96 : 6 = 16\text{ zł}$.'
  - icon: 🎫
    title: 'Wariant B: 8 wizyt w miesiącu'
    text: 'Pojedyncze bilety kosztują $8 \cdot 14\text{ zł} = \mathbf{112\text{ zł}}$. Teraz karnet za $96\text{ zł}$ daje **$16\text{ zł}$ oszczędności**, a średni koszt jednego wejścia spada do $96 : 8 = \mathbf{12\text{ zł}}$!'
  - icon: 💡
    title: 'Wniosek: znajdź próg opłacalności!'
    text: 'Sprawdźmy jeszcze $7$ wizyt: $7 \cdot 14 = 98\text{ zł} > 96\text{ zł}$. Zatem karnet zaczyna się opłacać **od 7 wejść w miesiącu**. Jeśli planujesz chodzić rzadziej, wybierz bilety jednorazowe!'
done: Rozumiem, jak liczyć opłacalność!
```

## Uwaga! Kiedy średnia potrafi zmylić?

```scene
model: matematyka/wyrownywanie-wiez
title: Wydatki Oliwii – jeden klocek to 5 zł
caption: Włącz piątkowy prezent i wyrównaj wieże. Porównaj poziom średniej z tym, ile Oliwia wydawała w zwykły dzień.
height: 460
params: { zestaw: oliwia }
controls:
  - { id: postep, label: Wyrównywanie, type: slider, min: 0, max: 100, step: 5, value: 0, unit: "%" }
  - { id: odstajaca, label: Jedna bardzo wysoka wieża, type: toggle, value: false }
  - { id: srodkowa, label: Ustaw po kolei (środkowa), type: toggle, value: false }
steps:
  - title: Zwykłe dni
    text: 'Gdyby w piątek też była tylko bułka, każdy dzień miałby jeden klocek po $5\text{ zł}$. Średnia: $5\text{ zł}$.'
    focus: wieze
    state: { postep: 0, odstajaca: false, srodkowa: false }
  - title: Piątek z prezentem
    text: 'W piątek Oliwia wydała $80\text{ zł}$ – to aż $16$ klocków po $5\text{ zł}$. Jedna wieża wystrzeliła w górę.'
    focus: odstajaca
    state: { postep: 0, odstajaca: true, srodkowa: false }
  - title: Wyrównujemy
    text: 'Różowe klocki z piątku rozchodzą się po całym tygodniu. Każdy dzień dostaje po $4$ klocki: $100 : 5 = 20\text{ zł}$.'
    focus: poziom
    state: { postep: 100, odstajaca: true, srodkowa: false }
  - title: A typowy dzień?
    text: 'Po ustawieniu dni po kolei w środku stoi wieża z jednym klockiem – $5\text{ zł}$. Średnia $20\text{ zł}$ nie opisuje typowego dnia Oliwii.'
    focus: srodkowa
    state: { postep: 0, odstajaca: true, srodkowa: true }
parts:
  - id: wieze
    name: Wieże
    text: 'Każda wieża to jedna liczba z zestawu – tyle klocków, ile wynosi ta liczba.'
  - id: klocek
    name: Przenoszony klocek
    text: 'Klocki wędrują z wyższych wież na niższe. Żadnego nie dokładamy i żadnego nie wyrzucamy.'
  - id: poziom
    name: Poziom średniej
    text: 'Wysokość, na której wszystkie wieże się zrównały. To **średnia arytmetyczna**: suma podzielona przez liczbę wież.'
  - id: suma
    name: Suma
    text: 'Łączna liczba klocków. Przenoszenie jej nie zmienia – dlatego średnią liczymy jako sumę podzieloną przez liczbę wież.'
  - id: odstajaca
    name: Wartość odstająca
    text: 'Jedna wieża dużo wyższa od pozostałych. Jej klocki rozchodzą się po wszystkich wieżach i mocno podnoszą średnią.'
  - id: srodkowa
    name: Środkowa wartość
    text: 'Po ustawieniu wież od najniższej do najwyższej – wieża (albo dwie wieże) w samym środku. Jedna bardzo wysoka wieża prawie jej nie zmienia.'
```

Oliwia przez cztery pierwsze dni tygodnia kupowała w piekarni tylko bułkę z serem za **$5\text{ zł}$**. W piątek poszła dodatkowo do sklepu i kupiła tacie prezent urodzinowy za **$80\text{ zł}$**.

Policzmy jej średni dzienny wydatek za te pięć dni:

```derivation
title: 'Średni dzienny wydatek Oliwii (z prezentem w piątek)'
steps:
  - label: 'Krok 1 – Zapisujemy sumę wydatków podzieloną przez 5 dni'
    eq: '(5 + 5 + 5 + 5 + 80) : 5'
    op: 'Obliczamy sumę w nawiasie'
    why: 'Cztery dni po $5\text{ zł}$ dają $20\text{ zł}$, a razem z piątkowym prezentem ($80\text{ zł}$) suma to $100\text{ zł}$.'
  - label: 'Krok 2 – Dzielimy łączną kwotę przez 5 dni'
    eq: '100\text{ zł} : 5'
    op: 'Wykonujemy dzielenie'
    why: 'Rozdzielamy całe $100\text{ zł}$ po równo na pięć dni tygodnia.'
  - eq: '20\text{ zł}'
result: 'Średni dzienny wydatek wynosi **$20\text{ zł}$**, choć przez $4$ z $5$ dni Oliwia wydała tylko po $5\text{ zł}$!'
```

Zatrzymaj się na chwilę! Gdyby ktoś usłyszał tylko zdanie „Oliwia wydaje średnio $20\text{ zł}$ dziennie”, mógłby pomyśleć, że codziennie kupuje sobie coś drogiego. A w rzeczywistości przez $4$ z $5$ dni wydała tylko po $5\text{ zł}$!

```callout
kind: uwaga
title: Pułapka jednej skrajnej liczby (wartości odstającej)
text: 'Jedna bardzo duża (albo bardzo mała) liczba potrafi mocno „pociągnąć” średnią w górę lub w dół. Dlatego kiedy czytasz w gazecie albo w reklamie o „średniej cenie” czy „średnich zarobkach”, zawsze pytaj: **czy wśród danych nie było jednej wyjątkowej wartości?**'
```

## Twoja kolej

```match
title: Połącz zestaw liczb z jego średnią arytmetyczną
pairs:
  - { left: '4, 6, 8', right: '6' }
  - { left: '10, 12, 14, 16', right: '13' }
  - { left: '5, 5, 4, 4, 4, 5', right: '4,5' }
  - { left: '2, 2, 2, 14', right: '5' }
  - { left: '1,5; 2,5; 3,5', right: '2,5' }
```

```reveal
title: Zadanie 1 – jakiej oceny brakuje Kacprowi?
prompt: 'Kacper ma cztery oceny z matematyki: $4$, $5$, $4$ i $3$. Jaką ocenę musi dostać z piątego sprawdzianu, aby jego średnia wyniosła dokładnie $4{,}2$?'
hint: 'Pomyśl odwrotnie: skoro średnia z $5$ ocen ma wynosić $4{,}2$, to jaka musi być **suma** wszystkich pięciu ocen? Pomnóż $5 \cdot 4{,}2$!'
steps:
  - label: 'Krok 1 – Wymagana suma pięciu ocen'
    eq: '5 \cdot 4{,}2 = 21'
    op: 'Obliczamy sumę czterech ocen, które Kacper już ma'
    why: 'Skoro średnia $5$ ocen ma wynosić $4{,}2$, ich łączna suma musi być równa $21$. Teraz sprawdzamy, ile punktów Kacper już zebrał.'
  - label: 'Krok 2 – Suma dotychczasowych ocen'
    eq: '4 + 5 + 4 + 3 = 16'
    op: 'Odejmujemy obecną sumę od wymaganej sumy $21$'
    why: 'Różnica wskaże dokładnie brakującą piątą ocenę.'
  - label: 'Krok 3 – Brakująca piąta ocena'
    eq: '21 - 16 = 5'
result: '**Odpowiedź:** Kacper musi dostać z piątego sprawdzianu **piątkę ($5$)**!'
```

```reveal
title: Zadanie 2 – autobus do szkoły (opłacalność biletu)
prompt: 'Lena dojeżdża autobusem do szkoły i wraca nim do domu przez $20$ dni w miesiącu (to razem $40$ przejazdów). Bilet jednorazowy ulgowy kosztuje $2{,}20\text{ zł}$, a szkolny bilet miesięczny kosztuje $56\text{ zł}$. (a) Ile złotych zaoszczędzi Lena, wybierając bilet miesięczny? (b) Jaki jest średni koszt jednego przejazdu Leny przy bilecie miesięcznym?'
hint: 'Najpierw oblicz koszt $40$ biletów po $2{,}20\text{ zł}$, a potem podziel cenę biletu miesięcznego ($56\text{ zł}$) przez $40$ przejazdów.'
steps:
  - label: 'Podpunkt a) – Koszt 40 biletów jednorazowych'
    eq: '40 \cdot 2{,}20\text{ zł} = 88\text{ zł}'
    op: 'Odejmujemy cenę biletu miesięcznego ($56\text{ zł}$)'
    why: 'Sprawdzamy, ile pieniędzy zostanie w kieszeni Leny dzięki biletowi miesięcznemu.'
  - label: 'Podpunkt a) – Miesięczna oszczędność'
    eq: '88\text{ zł} - 56\text{ zł} = 32\text{ zł}'
  - label: 'Podpunkt b) – Średni koszt jednego przejazdu'
    eq: '56\text{ zł} : 40'
    op: 'Dzielimy obie liczby przez $10$ (przesuwamy przecinek)'
    why: 'Zamiast dzielić przez $40$, łatwiej najpierw podzielić przez $10$, a potem przez $4$.'
  - eq: '5{,}60\text{ zł} : 4'
    op: 'Wykonujemy dzielenie przez $4$'
    why: 'Obliczamy dokładny średni koszt jednego kursu.'
  - eq: '1{,}40\text{ zł}'
    note: 'To aż o $80\text{ gr}$ taniej na każdym kursie niż przy biletach jednorazowych!'
result: '**Odpowiedź:** a) Lena zaoszczędzi **$32\text{ zł}$** miesięcznie. b) Średni koszt jednego przejazdu wyniesie **$1{,}40\text{ zł}$**.'
```

```reveal
title: Zadanie 3 – dane z wykresu liniowego temperatur
prompt: 'Z wykresu liniowego temperatur w południe Maja odczytała wartości dla siedmiu dni tygodnia: Pon $12^\circ\text{C}$, Wt $15^\circ\text{C}$, Śr $18^\circ\text{C}$, Czw $17^\circ\text{C}$, Pt $14^\circ\text{C}$, Sob $16^\circ\text{C}$, Ndz $20^\circ\text{C}$. (a) Oblicz średnią temperaturę w tym tygodniu. (b) Między którymi dwoma kolejnymi dniami odcinek wykresu liniowego piął się w górę najbardziej stromo (nastąpił największy jednodniowy wzrost)?'
hint: 'Pogrupuj temperatury w wygodne pary dające pełne dziesiątki ($12 + 18$ oraz $14 + 16$), a potem podziel sumę przez $7$.'
steps:
  - label: 'Podpunkt a) – Suma siedmiu temperatur'
    eq: '12 + 15 + 18 + 17 + 14 + 16 + 20'
    op: 'Łączymy temperatury w wygodne pary'
    why: 'Pary $12 + 18 = 30$ oraz $14 + 16 = 30$ dają pełne dziesiątki i ułatwiają dodawanie.'
  - eq: '(12 + 18) + (14 + 16) + (15 + 17) + 20'
    op: 'Obliczamy sumy w nawiasach'
    why: 'Zastępujemy każdą parę jej sumą.'
  - eq: '30 + 30 + 32 + 20'
    op: 'Dodajemy wszystkie cztery składniki'
    why: 'Otrzymamy sumę temperatur z całego tygodnia.'
  - eq: '112^\circ\text{C}'
    op: 'Dzielimy sumę przez $7$ dni tygodnia'
    why: 'Średnia tygodniowa to suma siedmiu odczytów podzielona przez $7$.'
  - label: 'Podpunkt a) – Średnia temperatura'
    eq: '112^\circ\text{C} : 7 = 16^\circ\text{C}'
  - label: 'Podpunkt b) – Jednodniowe wzrosty temperatur'
    text: 'Porównujemy kolejne dni, w których temperatura rosła:'
    eq: '20^\circ\text{C} - 16^\circ\text{C} = 4^\circ\text{C}'
    note: 'Pozostałe wzrosty były mniejsze: Pon→Wt $+3^\circ\text{C}$, Wt→Śr $+3^\circ\text{C}$, Pt→Sob $+2^\circ\text{C}$.'
result: '**Odpowiedź:** a) Średnia temperatura w tym tygodniu wynosi **$16^\circ\text{C}$**. b) Największy wzrost ($+4^\circ\text{C}$) nastąpił między **sobotą a niedzielą**.'
```

## Sprawdź się

```quiz
title: Pięć pytań o średnią arytmetyczną i budżet
questions:
  - question: 'Ile wynosi średnia arytmetyczna liczb $8$, $12$, $14$ i $18$?'
    options:
      - text: '13'
        correct: true
      - text: '14'
        feedback: 'Dodaj dokładnie: $8 + 12 + 14 + 18 = 52$, a potem podziel przez $4$.'
      - text: '52'
        feedback: '$52$ to dopiero suma czterech liczb – pamiętaj podzielić przez $4$!'
      - text: '12'
        feedback: 'Sprawdź dzielenie: $52 : 4 = 13$.'
    explanation: |
      Najpierw dodajemy wszystkie cztery liczby:

      $$
      8 + 12 + 14 + 18 = 52
      $$

      Następnie dzielimy sumę przez $4$:

      $$
      52 : 4 = 13
      $$
  - question: 'Średnia arytmetyczna trzech liczb wynosi $15$. Dwie z tych liczb to $10$ i $17$. Jaka jest trzecia liczba?'
    options:
      - text: '18'
        correct: true
      - text: '12'
        feedback: 'Sprawdź: $(10 + 17 + 12) : 3 = 39 : 3 = 13$, za mało!'
      - text: '15'
        feedback: 'Sprawdź: $(10 + 17 + 15) : 3 = 42 : 3 = 14$, wciąż za mało!'
      - text: '27'
        feedback: '$27$ to suma dwóch pierwszych liczb ($10 + 17$). Odejmij ją od łącznej sumy $3 \cdot 15 = 45$!'
    explanation: |
      Suma wszystkich trzech liczb musi wynosić:

      $$
      3 \cdot 15 = 45
      $$

      Suma dwóch znanych liczb to:

      $$
      10 + 17 = 27
      $$

      Brakująca trzecia liczba wynosi więc:

      $$
      45 - 27 = 18
      $$
  - question: 'W czterech kolejnych miesiącach rodzina wydała na bilety do kina kolejno: $45\text{ zł}$, $52\text{ zł}$, $48\text{ zł}$ i $55\text{ zł}$. Jaki był średni miesięczny wydatek na kino?'
    options:
      - text: '$50\text{ zł}$'
        correct: true
      - text: '$52\text{ zł}$'
        feedback: 'Policz sumę parami: $(45 + 55) + (52 + 48) = 100 + 100 = 200\text{ zł}$, i podziel przez $4$.'
      - text: '$48\text{ zł}$'
        feedback: 'Średnia z $200\text{ zł}$ w czterech miesiącach to $200 : 4 = 50\text{ zł}$.'
      - text: '$200\text{ zł}$'
        feedback: '$200\text{ zł}$ to łączny wydatek przez cztery miesiące, a pytamy o średni wydatek miesięczny.'
    explanation: |
      Łączymy kwoty w pary po $100\text{ zł}$:

      $$
      (45 + 55) + (52 + 48) = 200\text{ zł}
      $$

      Dzielimy łączny wydatek przez $4$ miesiące:

      $$
      200\text{ zł} : 4 = 50\text{ zł}
      $$
  - question: 'Bilet jednorazowy na lodowisko kosztuje $15\text{ zł}$, a karnet na cały miesiąc kosztuje $130\text{ zł}$. Planujesz pójść na lodowisko dokładnie $8$ razy. Które rozwiązanie jest tańsze i o ile?'
    options:
      - text: 'bilety jednorazowe – tańsze o $10\text{ zł}$'
        correct: true
      - text: 'karnet miesięczny – tańszy o $10\text{ zł}$'
        feedback: 'Policz dokładnie $8 \cdot 15\text{ zł}$: to $120\text{ zł}$, czyli mniej niż $130\text{ zł}$!'
      - text: 'oba rozwiązania kosztują tyle samo'
        feedback: '$8 \cdot 15 = 120\text{ zł}$, a karnet kosztuje $130\text{ zł}$.'
      - text: 'bilety jednorazowe – tańsze o $20\text{ zł}$'
        feedback: 'Różnica między $130\text{ zł}$ a $120\text{ zł}$ wynosi $10\text{ zł}$.'
    explanation: |
      Obliczamy koszt ośmiu biletów jednorazowych:

      $$
      8 \cdot 15\text{ zł} = 120\text{ zł}
      $$

      Porównujemy z ceną karnetu ($130\text{ zł}$):

      $$
      130\text{ zł} - 120\text{ zł} = 10\text{ zł}
      $$

      Bilety jednorazowe są tańsze o $10\text{ zł}$. Karnet opłacałby się dopiero od $9$ wejść ($9 \cdot 15\text{ zł} = 135\text{ zł}$).
  - question: 'Zaznacz WSZYSTKIE prawdziwe zdania o średniej arytmetycznej.'
    multiple: true
    options:
      - text: 'Średnia arytmetyczna leży zawsze między najmniejszą a największą liczbą w zestawie (gdy liczby nie są jednakowe).'
        correct: true
      - text: 'Jedna wyjątkowo duża liczba może mocno zawyżyć średnią.'
        correct: true
      - text: 'Jeśli każdą liczbę w zestawie zwiększymy o 5, to średnia też wzrośnie o 5.'
        correct: true
      - text: 'Średnia arytmetyczna musi być jedną z liczb występujących w zestawie.'
        feedback: 'Nie musi! Na przykład średnia liczb $2$ i $4$ to $3$, choć trójki nie ma w zestawie.'
    explanation: 'Podniesienie wszystkich wież o 5 klocków podnosi ich wyrównany poziom dokładnie o 5, a punkt równowagi nigdy nie wykracza poza skrajne wartości.'
```

## Podsumowanie

- **Średnia arytmetyczna** to suma wszystkich danych podzielona przez ich liczbę – obrazowo to wysokość słupków wyrównanych do jednego poziomu i punkt równowagi na osi.
- Gdy znamy średnią i liczbę danych, łatwo wyznaczyć ich **łączną sumę** (średnia razy liczba danych), co pozwala obliczyć brakującą wartość.
- Średnie wydatki i **próg opłacalności** pomagają mądrze wybierać między karnetem a biletami jednorazowymi oraz planować budżet.
- Uważaj na **wartości odstające** – jedna bardzo duża lub bardzo mała liczba może sprawić, że sama średnia nie oddaje typowego dnia.
