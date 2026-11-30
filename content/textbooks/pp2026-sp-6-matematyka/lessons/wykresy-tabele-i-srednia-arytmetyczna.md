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

  $$
  \text{średnia} = \frac{\text{suma wszystkich danych}}{\text{liczba danych}}
  $$

  Ważna własność kontrolna: średnia arytmetyczna **zawsze** leży pomiędzy najmniejszą a największą wartością z zestawu danych!
```

```derivation
title: 'Przykład 1 – Wydatki w sklepiku i zadanie odwrotne'
intro: 'Zosia przez cztery dni wydała w szkolnym sklepiku kolejno: $6\text{ zł}$, $8\text{ zł}$, $5\text{ zł}$ oraz $9\text{ zł}$. Obliczmy jej średni dzienny wydatek oraz maksymalny wydatek piątego dnia, jeśli średnia z $5$ dni ma wynieść dokładnie $6\text{ zł}$.'
idea: 'Średnia to suma podzielona przez liczbę danych – jak wyrównanie wież z klocków do jednej wysokości. Zadanie odwrotne idzie w drugą stronę: średnia razy liczba dni daje sumę, jaką wolno wydać.'
parts:
  - label: 'a) Średni wydatek z czterech dni'
    task: '\frac{6 + 8 + 5 + 9}{4}'
    steps:
      - eq: '\frac{6 + 8 + 5 + 9}{4} = \frac{28}{4}'
        op: 'Dzielimy sumę przez liczbę dni ($4$)'
        why: 'Równo rozdzielamy $28\text{ zł}$ na $4$ dni – tyle Zosia wydawałaby dziennie, gdyby każdego dnia wydawała tyle samo.'
      - eq: '\frac{28}{4} = 7\text{ zł}'
    final: '\text{średnia} = 7\text{ zł}'
  - label: 'b) Ile najwyżej piątego dnia? (zadanie odwrotne)'
    idea: 'Średnia $6\text{ zł}$ z $5$ dni oznacza, że razem można wydać tyle, co przy wydawaniu po $6\text{ zł}$ każdego dnia. Od tej sumy odejmujemy to, co Zosia już wydała.'
    steps:
      - eq: '5 \cdot 6\text{ zł} = 30\text{ zł}'
        op: 'Odejmujemy kwotę wydaną przez pierwsze cztery dni ($28\text{ zł}$)'
        why: 'Z $30\text{ zł}$ na pięć dni cztery dni zużyły już $28\text{ zł}$ – reszta zostaje na piąty dzień.'
      - eq: '30\text{ zł} - 28\text{ zł} = 2\text{ zł}'
    final: '\text{piątego dnia najwyżej } 2\text{ zł}'
```

```callout
kind: ciekawostka
title: Uwaga na pułapkę jednej skrajnej liczby!
text: |-
  Wyobraź sobie, że cztery osoby w sali mają w portfelu po $20\ \text{zł}$. Średnia to oczywiście $20\ \text{zł}$. Nagle do sali wchodzi piąta osoba, która ma przy sobie $1000\ \text{zł}$. Łącznie wszyscy mają:

  $$
  4 \cdot 20\text{ zł} + 1000\text{ zł} = 1080\text{ zł}
  $$

  Nowa średnia skacze błyskawicznie do:

  $$
  1080\text{ zł} : 5 = 216\text{ zł}
  $$

  Mimo to niemal każdy nadal ma w kieszeni tylko $20\ \text{zł}$! Jedna bardzo duża (lub bardzo mała) wartość potrafi mocno przesunąć średnią.
```

## Opłacalność na podstawie średnich wydatków – moduł finansowy

W życiu codziennym rachunki za prąd, wodę, telefon czy przejazdy zmieniają się z miesiąca na miesiąc. Zanim podpiszesz umowę na stały abonament, porównaj go ze swoją **średnią miesięczną**!

Rodzina zapisała rachunki za energię elektryczną z czterech miesięcy:
- styczeń: $240\ \text{zł}$,
- luty: $210\ \text{zł}$,
- marzec: $195\ \text{zł}$,
- kwiecień: $175\ \text{zł}$.

```derivation
title: 'Przykład 2 – Rachunki za prąd i wybór taryfy'
intro: 'Obliczmy średni miesięczny rachunek oraz porównajmy go z dwiema propozycjami: stałym abonamentem $215\text{ zł}$ (Oferta A) i oszczędzaniem energii o $10\%$ (Plan B).'
idea: 'Średni rachunek (suma podzielona przez liczbę miesięcy) mówi, ile rodzina płaci zwykle w miesiącu. Z nim porównujemy obie propozycje – najpierw w jednym miesiącu, potem w skali roku ($12$ miesięcy).'
parts:
  - label: 'a) Średni miesięczny rachunek'
    steps:
      - eq: '240 + 210 + 195 + 175 = 820\text{ zł}'
        op: 'Dzielimy sumę przez $4$ miesiące'
        why: 'Rozdzielamy całą kwotę równo na $4$ miesiące – jakby każdy rachunek był taki sam.'
      - eq: '820\text{ zł} : 4 = 205\text{ zł}'
    final: '\text{średni rachunek} = 205\text{ zł}'
  - label: 'b) Oferta A: stały abonament $215\text{ zł}$'
    idea: 'Abonament porównujemy ze średnim rachunkiem: różnica to miesięczna nadpłata.'
    steps:
      - eq: '215\text{ zł} - 205\text{ zł} = 10\text{ zł}'
        op: 'Mnożymy przez $12$ miesięcy'
        why: 'Abonament jest droższy o $10\text{ zł}$ w każdym miesiącu, więc w ciągu roku ta nadpłata powtarza się $12$ razy.'
      - eq: '12 \cdot 10\text{ zł} = 120\text{ zł}'
        note: 'Oferta A oznacza $120\text{ zł}$ straty rocznie – **nie opłaca się**!'
    final: '\text{strata} = 120\text{ zł rocznie}'
  - label: 'c) Plan B: rachunki niższe o $10\%$'
    idea: 'Żarówki LED i wyłączanie trybu czuwania obniżają rachunki o $10\%$. Dziesięć procent to jedna dziesiąta całości, więc średni rachunek dzielimy przez $10$.'
    steps:
      - eq: '205\text{ zł} : 10 = 20{,}50\text{ zł}'
        note: 'Tyle rodzina oszczędza co miesiąc. Nowy średni rachunek: $205\text{ zł} - 20{,}50\text{ zł} = 184{,}50\text{ zł}$.'
        op: 'Liczymy oszczędność w skali roku'
        why: 'Miesięczna oszczędność powtarza się $12$ razy: $12 \cdot 20 = 240$ i $12 \cdot 0{,}50 = 6$, razem $246$.'
      - eq: '12 \cdot 20{,}50\text{ zł} = 246\text{ zł}'
    final: '\text{oszczędność} = 246\text{ zł rocznie}'
result: 'Stały abonament $215\text{ zł}$ jest droższy od średniego rachunku, więc **nie opłaca się** ($120\text{ zł}$ straty rocznie). Plan B daje aż **$246\text{ zł}$ oszczędności rocznie**!'
```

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
idea: 'Średnia liczba biletów to suma podzielona przez liczbę miesięcy. Pomnożona przez cenę biletu daje średni miesięczny wydatek – ten porównujemy z ceną biletu miesięcznego.'
steps:
  - eq: '18 + 22 + 20 + 16 = 76'
    op: 'Dzielimy sumę przez $4$ miesiące'
    why: 'Średnia to wyrównanie: tyle biletów kupowałby Filip co miesiąc, gdyby w każdym miesiącu kupował tyle samo.'
  - eq: '76 : 4 = 19'
    op: 'Mnożymy przez cenę jednego biletu ($4\text{ zł}$)'
    why: 'Każdy z $19$ biletów kosztuje $4\text{ zł}$ – tak dostajemy średni miesięczny wydatek.'
  - eq: '19 \cdot 4\text{ zł} = 76\text{ zł}'
    op: 'Porównujemy z ceną biletu miesięcznego ($72\text{ zł}$)'
  - eq: '76\text{ zł} - 72\text{ zł} = 4\text{ zł}'
    note: 'W ciągu $4$ miesięcy daje to $16\text{ zł}$ oszczędności, a bilet miesięczny pozwala dodatkowo jeździć bez limitu!'
final: '76\text{ zł} > 72\text{ zł}'
result: 'Średni wydatek na bilety jednorazowe wynosi **$76\text{ zł}$** miesięcznie, więc **opłaca się kupić bilet miesięczny** ($72\text{ zł}$ – oszczędność $4\text{ zł}$ co miesiąc).'
```

```reveal
title: Zadanie 2 – średnia z czterech pomiarów temperatury
prompt: 'Korzystając z tabeli temperatur z początku lekcji, wybierz cztery pomiary co $6$ godzin (o $6{:}00$, $12{:}00$, $18{:}00$ i $24{:}00$: kolejno $5\ ^\circ\text{C}$, $15\ ^\circ\text{C}$, $14\ ^\circ\text{C}$ oraz $9\ ^\circ\text{C}$) i oblicz średnią arytmetyczną tych czterech temperatur.'
hint: 'Dodaj wszystkie cztery liczby i podziel sumę przez $4$.'
idea: 'Średnia arytmetyczna to suma wszystkich danych podzielona przez ich liczbę – tu przez $4$ pomiary.'
steps:
  - eq: '\frac{5 + 15 + 14 + 9}{4}'
    op: 'Dodajemy cztery temperatury w liczniku'
    why: 'Kolejność dodawania nie zmienia sumy, więc łączymy wygodne pary: $5 + 15 = 20$ i $14 + 9 = 23$, razem $43$.'
  - eq: '\frac{5 + 15 + 14 + 9}{4} = \frac{43}{4}'
    op: 'Dzielimy $43$ przez $4$'
    why: 'Rozbijamy $43$ na $40 + 3$: $40 : 4 = 10$, a $3 : 4 = \frac{3}{4} = 0{,}75$. Razem $10{,}75$.'
  - eq: '\frac{43}{4} = 10{,}75\ ^\circ\text{C}'
    note: 'Szybka kontrola: $10{,}75\ ^\circ\text{C}$ leży bezpiecznie między minimum ($5\ ^\circ\text{C}$) a maksimum ($15\ ^\circ\text{C}$)!'
final: '\text{średnia} = 10{,}75\ ^\circ\text{C}'
```

```reveal
title: Zadanie 3 – brakująca ocena ze sprawdzianu
prompt: 'Antek zdobył dotąd cztery oceny z matematyki: $4$, $5$, $4$ i $3$. Jaką ocenę musi zdobyć z piątego sprawdzianu, aby jego średnia ze wszystkich pięciu ocen wynosiła co najmniej $4{,}2$?'
hint: 'Najpierw policz, jaka musi być łączna suma pięciu ocen, aby po podzieleniu przez $5$ wyszło $4{,}2$.'
idea: 'Średnia $4{,}2$ z $5$ ocen oznacza, że suma ocen musi być taka, jak suma pięciu ocen po $4{,}2$ – to wzór na średnią odczytany od końca. Od tej sumy odejmujemy sumę ocen, które Antek już ma.'
steps:
  - text: 'Suma pięciu ocen potrzebna do średniej $4{,}2$:'
    eq: '5 \cdot 4{,}2 = 21'
    op: 'Odejmujemy sumę dotychczasowych ocen: $4 + 5 + 4 + 3 = 16$'
    why: 'Cztery oceny dały już razem $16$ – piąta ocena musi dołożyć resztę, aż do $21$.'
  - eq: '21 - 16 = 5'
    note: 'Sprawdzenie: suma pięciu ocen wynosi $16 + 5 = 21$, a średnia $21 : 5 = 4{,}2$.'
final: '\text{piąta ocena} = 5'
result: 'Antek musi zdobyć co najmniej **$5$** (piątkę lub szóstkę).'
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
        feedback: 'Sprawdź sumę: $12 + 18 = 30$ oraz $15 + 23 = 38$, razem $68$. Teraz podziel $68$ przez $4$!'
      - text: '$68$'
        feedback: '$68$ to sama suma czterech liczb – pamiętaj o podzieleniu przez $4$!'
      - text: '$18$'
    explanation: |
      Najpierw dodajemy wszystkie cztery liczby:

      $$
      12 + 18 + 15 + 23 = 68
      $$

      Następnie dzielimy sumę przez liczbę danych ($4$):

      $$
      68 : 4 = 17
      $$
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
    explanation: |
      Obliczamy sumę wszystkich trzech rachunków:

      $$
      84\text{ zł} + 96\text{ zł} + 90\text{ zł} = 270\text{ zł}
      $$

      Dzielimy łączną kwotę przez $3$ miesiące:

      $$
      270\text{ zł} : 3 = 90\text{ zł}
      $$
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
