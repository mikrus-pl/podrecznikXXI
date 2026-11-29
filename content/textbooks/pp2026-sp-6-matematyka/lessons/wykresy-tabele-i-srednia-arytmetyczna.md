---
title: 'Wykresy liniowe, diagramy i średnia arytmetyczna'
requirements: ["kl4-6.5.1", "kl4-6.5.3", "kl4-6.5.4"]
minutes: 45
status: szkic
goals:
  - 'odczytasz i zinterpretujesz dane z tabel, diagramów oraz wykresów wykonanych linią ciągłą,'
  - 'obliczysz średnią arytmetyczną danych i zrozumiesz jej sens jako „wyrównanie do równego poziomu”,'
  - 'wyznaczysz brakującą wartość, gdy znana jest średnia arytmetyczna (zadanie odwrotne ze średnią),'
  - 'ocenisz opłacalność ofert i abonamentów na podstawie średnich miesięcznych wydatków.'
keywords: [wykres liniowy, diagram, tabela danych, średnia arytmetyczna, wydatki, opłacalność]
---

## Gdy liczby zaczynają opowiadać historię

Sprawdzasz rano w telefonie prognozę pogody: zamiast długiej listy cyfr widzisz jedną płynną linię, która rano opada, w południe stromo pnie się w górę, a wieczorem łagodnie spada. Wieczorem z kolei w domu oglądacie rachunki za prąd z ostatnich miesięcy, żeby ocenić, czy nowy plan taryfowy rzeczywiście się opłaca.

Dwa potężne narzędzia sprawiają, że gąszcz liczb staje się przejrzysty w kilka sekund: **wykresy** (pokazują kształt zmian na pierwszy rzut oka) oraz **średnia arytmetyczna** (streszcza cały zbiór wyników jedną liczbą).

## Wykresy wykonane linią ciągłą – kiedy ich używamy i jak je czytać?

Do przedstawiania osobnych kategorii (na przykład liczby uczniów w kolejnych klasach albo sprzedaży różnych smaków lodów) najlepiej pasuje **diagram słupkowy**. Ale gdy śledzisz wielkość, która **zmienia się w sposób ciągły w czasie** – na przykład temperaturę powietrza w ciągu doby, stan wody w rzece czy tętno podczas biegu – punkty pomiarowe łączymy w **wykres liniowy**.

Spójrz na tabelę pomiarów temperatury z jednego wiosennego dnia (pomiary co $3$ godziny):

| Godzina | 0:00 | 3:00 | 6:00 | 9:00 | 12:00 | 15:00 | 18:00 | 21:00 | 24:00 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Temperatura (°C) | $8$ | $6$ | $5$ | $10$ | $15$ | $18$ | $14$ | $11$ | $9$ |

Jak czytać wykres liniowy utworzony z tych punktów?
- **Najniższy i najwyższy punkt:** najchłodniej było o $6{:}00$ ($5\ ^\circ\text{C}$), a najcieplej o $15{:}00$ ($18\ ^\circ\text{C}$). Dobowa różnica temperatur (amplituda) wynosiła $18 - 5 = 13\ ^\circ\text{C}$.
- **Kierunek linii:** między $0{:}00$ a $6{:}00$ linia biegnie **w dół** (ochładza się), między $6{:}00$ a $15{:}00$ biegnie **w górę** (ociepla się), a po $15{:}00$ znów **w dół**. Gdyby linia była **pozioma**, oznaczałoby to stałą temperaturę bez zmian!
- **Nachylenie (stromość) linii:** między $6{:}00$ a $9{:}00$ oraz między $9{:}00$ a $12{:}00$ temperatura rosła o $5\ ^\circ\text{C}$ w $3$ godziny (bardzo stromo w górę), a między $15{:}00$ a $18{:}00$ spadła o $4\ ^\circ\text{C}$ w $3$ godziny (najgwałtowniejszy spadek tego dnia).
- **Odczyt między pomiarami:** ponieważ temperatura zmienia się ciągle, możemy oszacować ją także między godzinami pomiaru – na przykład o $10{:}30$ (w połowie między $9{:}00$ a $12{:}00$) odcinek wykresu przechodzi na wysokości około $12{,}5\ ^\circ\text{C}$.

```scene
model: matematyka/uczciwa-os
title: Uczciwa i ucięta oś
caption: 'Suwak przesuwa początek osi pionowej. Porównaj, ile razy liczby są naprawdę większe, a ile razy wyższe wyglądają słupki.'
height: 450
params: { dane: wydatki, start: 0, porownaj: '4,1' }
controls:
  - { id: start, label: Oś zaczyna się od, type: slider, min: 0, max: 30, step: 5, value: 0, unit: zł }
steps:
  - title: Oś od zera
    text: 'Wydatki z pięciu miesięcy. W maju $50$ zł, w lutym $20$ zł: $50 : 20 = 2{,}5$, a słupek maja jest dokładnie $2{,}5$ raza wyższy.'
    focus: porownanie
    state: { start: 0, wybor: '', porownaj: '4,1' }
  - title: Ucinamy oś
    text: 'Oś zaczyna się od $15$ zł. Słupek maja ma teraz wysokość $35$, a lutego tylko $5$ – wygląda na $7$ razy wyższy!'
    focus: porownanie
    state: { start: 15, wybor: '', porownaj: '4,1' }
  - title: Jeszcze wyżej
    text: 'Od $30$ zł luty i kwiecień w ogóle znikają z wykresu, a małe różnice wyglądają jak przepaść.'
    focus: os
    state: { start: 30, wybor: '', porownaj: '4,0' }
  - title: Najpierw oś, potem wnioski
    text: 'Wróćmy do zera. Zanim porównasz słupki albo punkty wykresu, sprawdź jednostki i to, od jakiej liczby zaczyna się oś.'
    state: { start: 0, wybor: '', porownaj: '4,1' }
parts:
  - id: os
    name: Oś pionowa
    text: 'Podziałka co $5$ zł. Uczciwy wykres zaczyna się od $0$; ucięta oś ma zygzak i inny pierwszy numer.'
  - id: slupek
    name: Słupki
    text: 'Wysokość słupka odpowiada kwocie. Kliknij słupek, żeby odczytać wartość.'
  - id: porownanie
    name: Porównanie
    text: 'Ile razy więcej naprawdę, a ile razy wyższy słupek na rysunku. Przy osi od zera te liczby są równe.'
```

```callout
kind: uwaga
title: Sprawdź podziałkę na osiach, zanim wyciągniesz wniosek!
text: |-
  Czytając jakikolwiek wykres (zwłaszcza w reklamach i gazetach), **zawsze spójrz na oś pionową**: jakie są jednostki i **czy oś zaczyna się od zera**! Jeśli wykres cen zaczyna się dopiero od $90\ \text{zł}$, to różnica zaledwie $2\ \text{zł}$ między ofertami wygląda optycznie jak przepaść!
```

## Średnia arytmetyczna – sprawiedliwe wyrównanie wież z klocków

Wyobraź sobie trzy wieże ułożone z klocków: pierwsza ma $3$ klocki, druga $5$ klocków, a trzecia $7$ klocków. Jeśli przełożysz klocki z najwyższej wieży na najniższą tak, aby wszystkie trzy wieże miały **identyczną wysokość**, to każda z nich będzie miała dokładnie **$5$ klocków**!

Dlaczego? Bo razem mamy $3 + 5 + 7 = 15$ klocków, a dzieląc je po równo na $3$ wieże, dostajemy $15 : 3 = 5$. Właśnie tym jest **średnia arytmetyczna**!

Na scenie to samo wyrównywanie na czterech wieżach i na wydatkach z tygodnia – przesuń suwak i patrz, jak wędrują klocki.

```scene
model: matematyka/wyrownywanie-wiez
title: Średnia – wyrównujemy wieże
caption: 'Suwak przenosi klocki z wyższych wież na niższe, aż wszystkie staną na jednym poziomie. Przełącznik dodaje jedną bardzo wysoką wieżę.'
height: 460
params: { zestaw: wieze }
controls:
  - id: zestaw
    label: Dane
    type: choice
    options: [{ value: wieze, label: cztery wieże }, { value: oliwia, label: 'wydatki: 1 klocek = 5 zł' }]
  - { id: postep, label: Wyrównywanie, type: slider, min: 0, max: 100, step: 5, value: 0, unit: "%" }
  - { id: odstajaca, label: Jedna bardzo wysoka wieża, type: toggle, value: false }
steps:
  - title: Cztery wieże
    text: 'Wieże mają $2$, $5$, $3$ i $6$ klocków. Na pierwszy rzut oka trudno powiedzieć, ile to „przeciętnie”.'
    focus: wieze
    state: { zestaw: wieze, postep: 0, odstajaca: false }
  - title: Przenosimy klocki
    text: 'Zdejmujemy klocki z najwyższych wież i kładziemy na najniższe.'
    focus: klocek
    state: { zestaw: wieze, postep: 50, odstajaca: false }
  - title: Równy poziom
    text: 'Każda wieża ma teraz $4$ klocki: $(2 + 5 + 3 + 6) : 4 = 16 : 4 = 4$. To **średnia arytmetyczna**.'
    focus: poziom
    state: { zestaw: wieze, postep: 100, odstajaca: false }
  - title: Kontrola
    text: 'Suma się nie zmieniła, a poziom $4$ leży między najniższą wieżą ($2$) a najwyższą ($6$) – tak jest zawsze.'
    focus: suma
    state: { zestaw: wieze, postep: 100, odstajaca: false }
  - title: Wydatki z tygodnia
    text: 'Teraz jeden klocek to $5$ zł. Przez pięć dni ktoś wydaje po $5$ zł – średnia to oczywiście $5$ zł.'
    focus: wieze
    state: { zestaw: oliwia, postep: 0, odstajaca: false }
  - title: Jedna skrajna liczba
    text: 'W piątek wydatek wynosi aż $80$ zł. Po wyrównaniu każdy dzień ma po $20$ zł: $(4 \cdot 5 + 80) : 5 = 100 : 5 = 20$ – choć w cztery dni wydano tylko po $5$ zł.'
    focus: poziom
    state: { zestaw: oliwia, postep: 100, odstajaca: true }
parts:
  - id: wieze
    name: Wieże
    text: 'Każda wieża to jedna liczba z zestawu – tyle klocków, ile wynosi ta liczba.'
  - id: klocek
    name: Przenoszony klocek
    text: 'Klocki wędrują z wyższych wież na niższe. Żadnego nie dokładamy i żadnego nie wyrzucamy.'
  - id: poziom
    name: Poziom średniej
    text: 'Wysokość, na której wszystkie wieże się zrównały: suma podzielona przez liczbę wież – **średnia arytmetyczna**.'
  - id: suma
    name: Suma
    text: 'Łączna liczba klocków. Przenoszenie jej nie zmienia.'
  - id: odstajaca
    name: Wartość odstająca
    text: 'Jedna wieża dużo wyższa od pozostałych. Jej klocki rozchodzą się po wszystkich wieżach i mocno podnoszą średnią.'
```

```callout
kind: definicja
title: Średnia arytmetyczna
text: |-
  **Średnia arytmetyczna** kilku liczb to iloraz **sumy wszystkich tych liczb** przez **liczbę tych liczb**:

  $$\text{średnia} = \frac{\text{suma wszystkich danych}}{\text{liczba danych}}$$

  Ważna własność kontrolna: średnia arytmetyczna **zawsze** leży pomiędzy najmniejszą a największą wartością z zestawu danych!
```

**Przykład 1 (wydatki w sklepiku i zadanie odwrotne):**
Zosia przez cztery dni wydała w szkolnym sklepiku kolejno: $6\ \text{zł}$, $8\ \text{zł}$, $5\ \text{zł}$ oraz $9\ \text{zł}$.
- Jej średni dzienny wydatek wynosi:
  $$\frac{6 + 8 + 5 + 9}{4} = \frac{28}{4} = 7\ \text{zł}$$
- A co, jeśli Zosia chce, aby po **pięciu** dniach jej średni wydatek wynosił dokładnie $6\ \text{zł}$? Ile maksymalnie może wydać piątego dnia?
  * Aby średnia z $5$ dni wynosiła $6\ \text{zł}$, łączna suma z $5$ dni musi być równa $5 \cdot 6 = 30\ \text{zł}$.
  * Przez pierwsze cztery dni wydała już $28\ \text{zł}$, więc piątego dnia może wydać tylko $30 - 28 = 2\ \text{zł}$!

```callout
kind: ciekawostka
title: Uwaga na pułapkę jednej skrajnej liczby!
text: |-
  Wyobraź sobie, że cztery osoby w sali mają w portfelu po $20\ \text{zł}$. Średnia to oczywiście $20\ \text{zł}$. Nagle do sali wchodzi piąta osoba, która ma przy sobie $1000\ \text{zł}$. Nowa średnia skacze błyskawicznie do $(4 \cdot 20 + 1000) : 5 = 1080 : 5 = 216\ \text{zł}$ – mimo że niemal każdy nadal ma w kieszeni tylko $20\ \text{zł}$! Jedna bardzo duża (lub bardzo mała) wartość potrafi mocno przesunąć średnią.
```

## Opłacalność na podstawie średnich wydatków – moduł finansowy

W życiu codziennym rachunki za prąd, wodę, telefon czy przejazdy zmieniają się z miesiąca na miesiąc. Zanim podpiszesz umowę na stały abonament, porównaj go ze swoją **średnią miesięczną**!

**Przykład 2 – rachunki za prąd i wybór taryfy:**
Rodzina zapisała rachunki za energię elektryczną z czterech miesięcy:
- styczeń: $240\ \text{zł}$,
- luty: $210\ \text{zł}$,
- marzec: $195\ \text{zł}$,
- kwiecień: $175\ \text{zł}$.

Sprawdźmy średni wydatek oraz dwie propozycje:
1. Łączny koszt za $4$ miesiące: $240 + 210 + 195 + 175 = 820\ \text{zł}$.
2. **Średni miesięczny rachunek:** $820 : 4 = 205\ \text{zł}$.
3. **Oferta A (stały abonament $215\ \text{zł}$ miesięcznie):** jest o $10\ \text{zł}$ miesięcznie droższa niż obecna średnia ($205\ \text{zł}$). W skali roku ($12$ miesięcy) oznaczałoby to stratę $12 \cdot 10 = 120\ \text{zł}$ – **nie opłaca się**!
4. **Plan B (wymiana żarówek na LED i wyłączanie urządzeń z trybu czuwania – spadek rachunków średnio o $10\%$):** $10\%$ z $205\ \text{zł}$ to $20{,}50\ \text{zł}$, więc średni rachunek spadłby do $184{,}50\ \text{zł}$ miesięcznie, dając **$246\ \text{zł}$ oszczędności w skali roku**!

## Poćwicz w praktyce

```match
title: Połącz wygląd fragmentu wykresu liniowego z jego znaczeniem
pairs:
  - { left: 'Linia biegnie stromo w górę', right: 'Wartość szybko rośnie w krótkim czasie' }
  - { left: 'Linia biegnie łagodnie w dół', right: 'Wartość powoli spada' }
  - { left: 'Odcinek idealnie poziomy', right: 'Wartość nie zmienia się (pozostaje stała)' }
  - { left: 'Najwyżej położony punkt wykresu', right: 'Wartość maksymalna w badanym okresie' }
```

```reveal
title: Zadanie 1 – bilet miesięczny czy bilety jednorazowe?
prompt: 'Filip dojeżdża na treningi autobusem. Bilet jednorazowy kosztuje $4\ \text{zł}$, a bilet miesięczny $72\ \text{zł}$. W ostatnich czterech miesiącach Filip kupił kolejno: we wrześniu $18$ biletów, w październiku $22$ bilety, w listopadzie $20$ biletów, a w grudniu $16$ biletów. Oblicz jego średni miesięczny wydatek na bilety jednorazowe i oceń, czy warto przejść na bilet miesięczny.'
hint: 'Policz średnią liczbę biletów w miesiącu, pomnóż ją przez $4\ \text{zł}$ i porównaj z ceną $72\ \text{zł}$.'
answer: |-
  - Łączna liczba biletów w $4$ miesiącach: $18 + 22 + 20 + 16 = 76$ biletów.
  - Średnia liczba biletów miesięcznie: $76 : 4 = 19$ biletów.
  - Średni miesięczny wydatek na bilety jednorazowe: $19 \cdot 4\ \text{zł} = 76\ \text{zł}$.

  Ponieważ bilet miesięczny kosztuje $72\ \text{zł}$, jest tańszy średnio o **$4\ \text{zł}$ miesięcznie** (w ciągu $4$ miesięcy daje to $16\ \text{zł}$ oszczędności, a dodatkowo pozwala jeździć bez limitu!). **Opłaca się kupić bilet miesięczny.**
```

```reveal
title: Zadanie 2 – średnia z czterech pomiarów temperatury
prompt: 'Korzystając z tabeli temperatur z początku lekcji, wybierz cztery pomiary co $6$ godzin (o $6{:}00$, $12{:}00$, $18{:}00$ i $24{:}00$: kolejno $5\ ^\circ\text{C}$, $15\ ^\circ\text{C}$, $14\ ^\circ\text{C}$ oraz $9\ ^\circ\text{C}$) i oblicz średnią arytmetyczną tych czterech temperatur.'
hint: 'Dodaj wszystkie cztery liczby i podziel sumę przez $4$.'
answer: |-
  $$\frac{5 + 15 + 14 + 9}{4} = \frac{43}{4} = 10{,}75\ ^\circ\text{C}$$

  Szybka kontrola: $10{,}75\ ^\circ\text{C}$ leży bezpiecznie między minimum ($5\ ^\circ\text{C}$) a maksimum ($15\ ^\circ\text{C}$)!
```

```reveal
title: Zadanie 3 – brakująca ocena ze sprawdzianu
prompt: 'Antek zdobył dotąd cztery oceny z matematyki: $4$, $5$, $4$ i $3$. Jaką ocenę musi zdobyć z piątego sprawdzianu, aby jego średnia ze wszystkich pięciu ocen wynosiła co najmniej $4{,}2$?'
hint: 'Najpierw policz, jaka musi być łączna suma pięciu ocen, aby po podzieleniu przez $5$ wyszło $4{,}2$.'
answer: |-
  - Wymagana suma $5$ ocen: $5 \cdot 4{,}2 = 21$.
  - Suma dotychczasowych $4$ ocen: $4 + 5 + 4 + 3 = 16$.
  - Brakująca piąta ocena: $21 - 16 = 5$.

  Sprawdzenie: $(4 + 5 + 4 + 3 + 5) : 5 = 21 : 5 = 4{,}2$. Antek musi dostać co najmniej **$5$** (piątkę lub szóstkę).
```

## Sprawdź się

```quiz
title: Wykresy liniowe i średnia arytmetyczna
questions:
  - question: 'Ile wynosi średnia arytmetyczna liczb $12$, $18$, $15$ i $23$?'
    options:
      - text: '$17$'
        correct: true
      - text: '$16$'
        feedback: 'Sprawdź sumę: $12 + 18 + 15 + 23 = 30 + 38 = 68$. Podziel $68$ przez $4$!'
      - text: '$68$'
        feedback: '$68$ to sama suma czterech liczb – pamiętaj o podzieleniu przez $4$!'
      - text: '$18$'
    explanation: 'Dodajemy liczby: $12 + 18 + 15 + 23 = 68$, a następnie dzielimy przez liczbę danych: $68 : 4 = 17$.'
  - question: 'Na wykresie liniowym temperatury między godziną $12{:}00$ a $15{:}00$ linia biegnie idealnie poziomo na wysokości $20\ ^\circ\text{C}$. Co oznacza ten odcinek?'
    options:
      - text: 'Przez te trzy godziny temperatura nie zmieniała się i stale wynosiła $20\ ^\circ\text{C}$'
        correct: true
      - text: 'W tym czasie nie wykonywano żadnych pomiarów'
        feedback: 'Poziomy odcinek oznacza stałą wartość na całej długości przedziału.'
      - text: 'Temperatura wzrosła o $20\ ^\circ\text{C}$'
      - text: 'Temperatura spadła do $0\ ^\circ\text{C}$'
    explanation: 'Pozioma linia na wykresie oznacza brak zmian – wartość przez cały czas wynosi $20\ ^\circ\text{C}$.'
  - question: 'Średnia masa pięciu paczek wynosi $4\ \text{kg}$. Ile ważą razem wszystkie pięć paczek?'
    options:
      - text: '$20\ \text{kg}$'
        correct: true
      - text: '$0{,}8\ \text{kg}$'
        feedback: 'Aby odzyskać sumę z podanej średniej, **mnożymy** średnią przez liczbę elementów ($5 \cdot 4$), a nie dzielimy!'
      - text: '$9\ \text{kg}$'
      - text: 'Nie da się tego ustalić bez znajomości masy każdej paczki z osobna'
        feedback: 'Skoro $\frac{\text{suma}}{5} = 4$, to suma jest jednoznacznie wyznaczona: $5 \cdot 4 = 20\ \text{kg}$!'
    explanation: 'Z definicji średniej: suma mas to średnia razy liczba paczek, czyli $4 \cdot 5 = 20\ \text{kg}$.'
  - question: 'Przez trzy kolejne miesiące rachunki rodziny za wodę wynosiły $84\ \text{zł}$, $96\ \text{zł}$ oraz $90\ \text{zł}$. Jaki był średni miesięczny wydatek na wodę?'
    options:
      - text: '$90\ \text{zł}$'
        correct: true
      - text: '$92\ \text{zł}$'
        feedback: 'Dodaj dokładnie: $84 + 96 = 180$, $180 + 90 = 270$, a potem podziel $270 : 3$!'
      - text: '$88\ \text{zł}$'
      - text: '$270\ \text{zł}$'
        feedback: '$270\ \text{zł}$ to łączny wydatek z trzech miesięcy, nie średnia miesięczna.'
    explanation: 'Suma rachunków to $84 + 96 + 90 = 270\ \text{zł}$. Średni wydatek wynosi $270 : 3 = 90\ \text{zł}$.'
  - question: 'Nawet bez wykonywania obliczeń od razu wiadomo, że średnia arytmetyczna liczb $8$, $12$, $15$ i $19$ MUSI leżeć w zakresie:'
    options:
      - text: 'od $8$ do $19$'
        correct: true
      - text: 'od $0$ do $8$'
        feedback: 'Średnia nigdy nie może być mniejsza od najmniejszej z liczb w zestawie!'
      - text: 'powyżej $19$'
        feedback: 'Średnia nigdy nie może przekroczyć największej z liczb w zestawie!'
      - text: 'od $12$ do $15$'
        feedback: 'To byłoby zbyt wąskie założenie dla dowolnego zestawu (choć tu akurat średnia wynosi $13{,}5$, ogólną regułą jest zakres od minimum do maksimum).'
    explanation: 'Średnia arytmetyczna dowolnego zbioru liczb zawsze znajduje się pomiędzy wartością najmniejszą ($8$) a największą ($19$).'
```

## Podsumowanie

- **Wykres liniowy** (z linią ciągłą) najlepiej przedstawia zmiany w czasie: wznoszenie oznacza wzrost, opadanie – spadek, a linia pozioma – stałą wartość.
- **Średnia arytmetyczna** to suma wszystkich wyników podzielona przez ich liczbę; intuicyjnie wyrównuje wszystkie wartości do jednego wspólnego poziomu.
- Zawsze sprawdzaj, czy obliczona średnia mieści się pomiędzy najmniejszą a największą daną – to najszybszy test wykrywający błędy!
- Średnie wydatki pozwalają uczciwie porównywać abonamenty, taryfy i promocje w skali miesiąca lub roku.
