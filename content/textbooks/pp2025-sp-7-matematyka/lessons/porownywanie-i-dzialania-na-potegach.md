---
title: "Warsztat: łączenie praw działań na potęgach i notacji"
requirements: ["kl7-8.I.2", "kl7-8.I.3", "kl7-8.I.4", "kl7-8.I.5"]
minutes: 45
status: szkic
goals:
  - 'uprościsz wielokrokowe ułamki z potęgami o różnych podstawach i wykładnikach ujemnych,'
  - 'porównasz ogromne potęgi bez kalkulatora przez sprowadzenie do wspólnej podstawy lub wspólnego wykładnika,'
  - 'pomnożysz i podzielisz liczby w notacji wykładniczej oraz zinterpretujesz wynik w zadaniach z fizyki i biologii.'
keywords: [upraszczanie potęg, wspólna podstawa, wspólny wykładnik, porównywanie potęg, działania w notacji wykładniczej]
---

## Czas połączyć wszystkie narzędzia w jednym warsztacie

Znasz już wszystkie pojedyncze prawa działań na potęgach oraz notację wykładniczą. Teraz pora na prawdziwy **warsztat matematyczny** – zobaczysz, jak trzy eleganckie strategie pozwalają w kilkanaście sekund rozbroić zadania, przed którymi wysiada nawet zwykły kalkulator (który przy $2^{30}$ lub $3^{20}$ pokazuje nieczytelne przybliżenia!).

## Umiejętność 1: Ułamki z potęgami krok po kroku

Spójrz na taki ułamek:

$$
\frac{4^5 \cdot 8^{-2}}{2^3}
$$

Nie licz $4^5 = 1024$! Zamiast tego zastosuj spokojny **plan 4 kroków**, który działa na każdy podobny ułamek:

```scene
model: matematyka/prawa-dzialan-na-potegach
title: Plan 4 kroków na klockach
caption: 'Czwórki i ósemki rozbijamy na dwójki, sklejamy rzędy i skracamy pary nad i pod kreską.'
height: 440
params: { tryb: dzialanie, wyr: "4^5 * 8^-2 / 2^3", a: 2, etap: 0, rozbij: false }
controls:
  - { id: etap, label: 'Etap (rozpisz, sklej, skróć, wynik)', type: slider, min: 0, max: 3, step: 1, value: 0 }
  - { id: rozbij, label: Rozbij na najmniejszą podstawę, type: toggle, value: false }
  - id: wyr
    label: Ułamek
    type: choice
    options: [{ value: "4^5 * 8^-2 / 2^3", label: "rodzina dwójki" }, { value: "9^4 * 27^-1 / 3^3", label: "rodzina trójki" }]
steps:
  - title: Trzy różne potęgi
    text: 'Pięć czwórek nad kreską. Dwie ósemki stoją **pod** kreską, bo mają wykładnik ujemny. W mianowniku są jeszcze trzy dwójki.'
    focus: mianownik
    state: { wyr: "4^5 * 8^-2 / 2^3", etap: 0, rozbij: false }
  - title: 'Krok 1: wspólna podstawa'
    text: 'Czwórka to $2^2$, ósemka to $2^3$. Po rozbiciu: $10$ dwójek nad kreską, $6 + 3$ pod nią.'
    focus: licznik
    state: { wyr: "4^5 * 8^-2 / 2^3", etap: 0, rozbij: true }
  - title: 'Kroki 2 i 3: sklejamy'
    text: 'Rzędy się sklejają – wykładniki dodajemy: nad kreską $10$, pod kreską $9$.'
    state: { wyr: "4^5 * 8^-2 / 2^3", etap: 1, rozbij: true }
  - title: 'Krok 4: skracamy'
    text: 'Dziewięć par dwójek skraca się do jedynek.'
    focus: pary
    state: { wyr: "4^5 * 8^-2 / 2^3", etap: 2, rozbij: true }
  - title: Została jedna dwójka
    text: '$2^{10 + (-6) - 3} = 2^1 = 2$.'
    focus: wynik
    state: { wyr: "4^5 * 8^-2 / 2^3", etap: 3, rozbij: true }
  - title: Rodzina trójki
    text: 'Ten sam plan dla $\frac{9^4 \cdot 27^{-1}}{3^3}$: dziewiątka to $3^2$, a $27$ to $3^3$.'
    focus: licznik
    state: { wyr: "9^4 * 27^-1 / 3^3", etap: 0, rozbij: true }
  - title: Wynik
    text: 'Osiem trójek nad kreską, sześć pod nią: $3^{8 + (-3) - 3} = 3^2 = 9$.'
    focus: wynik
    state: { wyr: "9^4 * 27^-1 / 3^3", etap: 3, rozbij: true }
parts:
  - id: zapis
    name: Zapis działania
    text: 'Działanie na potęgach o tej samej podstawie.'
  - id: licznik
    name: Nad kreską
    text: 'Czynniki, przez które **mnożymy**. Mnożenie potęg dokłada nowe klocki do tego rzędu.'
  - id: mianownik
    name: Pod kreską
    text: 'Czynniki, przez które **dzielimy** – z mianownika albo z wykładnika ujemnego.'
  - id: pary
    name: Pary do skrócenia
    text: 'Ten sam czynnik nad i pod kreską daje $a : a = 1$ – para znika. Dlatego przy dzieleniu wykładniki się odejmują.'
  - id: wynik
    name: Rachunek
    text: 'Wykładnik wyniku: dodane wykładniki iloczynu, odjęte wykładniki mianownika.'
```

```steps
title: 'Plan 4 kroków dla ułamka z potęgami'
steps:
  - icon: 🔎
    title: 'Krok 1: Sprowadź wszystkie liczby do jednej wspólnej podstawy'
    text: 'Widzimy rodzinę dwójki: $4 = 2^2$ oraz $8 = 2^3$. Podstawiamy w nawiasach: $\frac{(2^2)^5 \cdot (2^3)^{-2}}{2^3}$.'
  - icon: ✖️
    title: 'Krok 2: Zastosuj regułę potęgi potęgi (pomnóż wykładniki)'
    text: '$(2^2)^5 = 2^{10}$ oraz $(2^3)^{-2} = 2^{-6}$. Ułamek wygląda teraz przejrzyście: $\frac{2^{10} \cdot 2^{-6}}{2^3}$.'
  - icon: ➕
    title: 'Krok 3: Uprość licznik (i ewentualnie mianownik) przez dodanie wykładników'
    text: 'W liczniku mamy $2^{10 + (-6)} = 2^4$. Zostaje: $\frac{2^4}{2^3}$.'
  - icon: ➗
    title: 'Krok 4: Podziel licznik przez mianownik (odejmij wykładniki) i policz wynik'
    text: 'Odejmujemy wykładniki ($4 - 3 = 1$), więc $\frac{2^4}{2^3} = 2^1$, czyli dokładnie $2$. Z całego groźnego ułamka została zwykła dwójka!'
done: Bez mnożenia wielkich liczb i bez ani jednego ułamka piętrowego!
```

Zobaczmy jeszcze jeden przykład z rodziną trójki:

```derivation
title: 'Przykład – ułamek z rodziną trójki'
task: '\frac{9^4 \cdot 27^{-1}}{3^3}'
idea: 'Plan 4 kroków: $9 = 3 \cdot 3 = 3^2$ i $27 = 3 \cdot 3 \cdot 3 = 3^3$, więc wszystko zapisujemy potęgami trójki. Potem mnożymy wykładniki w nawiasach, dodajemy je w liczniku i odejmujemy przy dzieleniu.'
steps:
  - eq: '\frac{9^4 \cdot 27^{-1}}{3^3} = \frac{(3^2)^4 \cdot (3^3)^{-1}}{3^3}'
    op: 'Mnożymy wykładniki w nawiasach'
    why: 'Potęga potęgi: $(3^2)^4$ to cztery paczki po dwie trójki, czyli $2 \cdot 4 = 8$ trójek. Tak samo $(3^3)^{-1} = 3^{3 \cdot (-1)} = 3^{-3}$.'
  - eq: '\frac{3^8 \cdot 3^{-3}}{3^3}'
    op: 'Dodajemy wykładniki w liczniku: $8 + (-3) = 5$'
    why: 'W liczniku mnożymy potęgi o tej samej podstawie, więc wykładniki dodajemy. Dodać $-3$ to tyle, co odjąć $3$.'
  - eq: '\frac{3^5}{3^3}'
    op: 'Odejmujemy wykładnik mianownika od wykładnika licznika'
    why: 'Trzy trójki z mianownika skracają się z trzema trójkami z licznika – zostają $5 - 3 = 2$ trójki.'
  - eq: '3^{5 - 3} = 3^2 = 9'
final: '\frac{9^4 \cdot 27^{-1}}{3^3} = 9'
```

## Umiejętność 2: Porównywanie gigantycznych potęg bez kalkulatora

Która liczba jest większa: **$2^{30}$** czy **$3^{20}$**? Obie mają po około dziesięć cyfr! Żeby je porównać w pięć sekund, mamy dwie główne strategie:

### Strategia A: Sprowadź do wspólnej podstawy

```derivation
title: 'Przykład – porównanie przez wspólną podstawę'
idea: '$4$ i $8$ to potęgi dwójki: $4 = 2^2$, $8 = 2^3$. Zapisujemy obie liczby jako potęgi dwójki – wtedy wystarczy porównać wykładniki, czyli policzyć, ile dwójek mnożymy.'
parts:
  - label: 'Pierwsza liczba'
    task: '4^{15}'
    steps:
      - eq: '4^{15} = (2^2)^{15}'
        op: 'Mnożymy wykładniki: $2 \cdot 15 = 30$'
        why: 'Potęga potęgi: $15$ paczek po dwie dwójki to $30$ dwójek pomnożonych przez siebie.'
    final: '4^{15} = 2^{30}'
  - label: 'Druga liczba'
    task: '8^{11}'
    steps:
      - eq: '8^{11} = (2^3)^{11}'
        op: 'Mnożymy wykładniki: $3 \cdot 11 = 33$'
        why: 'Potęga potęgi: $11$ paczek po trzy dwójki to $33$ dwójki pomnożone przez siebie.'
    final: '8^{11} = 2^{33}'
result: 'Obie liczby to potęgi dwójki: $2^{30} < 2^{33}$, bo w drugiej mnożymy przez $2$ jeszcze trzy razy więcej – a każde mnożenie przez $2$ (podstawę większą od $1$) powiększa liczbę. Zatem **$4^{15} < 8^{11}$**.'
```

### Strategia B: Sprowadź do wspólnego wykładnika!

Wróćmy do zagadki **$2^{30}$ kontra $3^{20}$**. Liczb $2$ i $3$ NIE da się zapisać jako potęg jednej liczby naturalnej. Ale spójrz na ich wykładniki: **$30$ i $20$** mają wspólny dzielnik **$10$**! Wykorzystajmy regułę potęgi potęgi **w odwrotną stronę**:

```derivation
title: 'Przykład – porównanie przez wspólny wykładnik'
idea: 'Liczb $2$ i $3$ nie zapiszemy jako potęg jednej podstawy, ale wykładniki $30 = 3 \cdot 10$ i $20 = 2 \cdot 10$ dzielą się przez $10$. Regułą potęgi potęgi czytaną w drugą stronę układamy obie liczby w $10$ jednakowych paczek – i porównujemy same paczki.'
parts:
  - label: 'Pierwsza liczba'
    task: '2^{30}'
    steps:
      - eq: '2^{30} = (2^3)^{10}'
        op: 'Liczymy jedną paczkę: $2^3 = 8$'
        why: '$30 = 3 \cdot 10$, więc $30$ dwójek układamy w $10$ paczek po $3$ dwójki. Jedna paczka to $2^3$.'
    final: '2^{30} = 8^{10}'
  - label: 'Druga liczba'
    task: '3^{20}'
    steps:
      - eq: '3^{20} = (3^2)^{10}'
        op: 'Liczymy jedną paczkę: $3^2 = 9$'
        why: '$20 = 2 \cdot 10$, więc $20$ trójek układamy w $10$ paczek po $2$ trójki. Jedna paczka to $3^2$.'
    final: '3^{20} = 9^{10}'
result: 'Obie liczby to $10$ paczek pomnożonych przez siebie: $8^{10} < 9^{10}$, bo każda paczka po lewej ($8$) jest mniejsza od paczki po prawej ($9$). Zatem **$2^{30} < 3^{20}$** – bez ani jednego użycia kalkulatora!'
```

```scene
model: matematyka/prawa-dzialan-na-potegach
title: Wspólny wykładnik – porównaj paczki
caption: 'Wszystkie czynniki pakujemy w tyle samo jednakowych paczek. Wtedy wystarczy porównać jedną paczkę z każdej strony.'
height: 440
params: { tryb: porownanie, a: 2, m: 5, b: 5, p: 2, n: 10, etap: 0 }
controls:
  - { id: etap, label: 'Etap (czynniki, paczki, porównanie)', type: slider, min: 0, max: 2, step: 1, value: 0 }
steps:
  - title: Kto wygra?
    text: '$2^{50}$ to pięćdziesiąt dwójek, $5^{20}$ – tylko dwadzieścia piątek. Więcej czynników, ale mniejszych.'
    focus: lewa
    state: { a: 2, m: 5, b: 5, p: 2, n: 10, etap: 0 }
  - title: Dziesięć paczek
    text: 'Pakujemy w $10$ jednakowych paczek: $2^{50} = (2^5)^{10} = 32^{10}$, a $5^{20} = (5^2)^{10} = 25^{10}$.'
    focus: paczki
    state: { a: 2, m: 5, b: 5, p: 2, n: 10, etap: 1 }
  - title: Porównaj paczki
    text: 'W każdej paczce $32 > 25$, a paczek jest tyle samo – więc $2^{50} > 5^{20}$.'
    focus: wynik
    state: { a: 2, m: 5, b: 5, p: 2, n: 10, etap: 2 }
  - title: Inna para
    text: '$2^{20} = (2^2)^{10} = 4^{10}$, a $3^{10}$ ma już wykładnik $10$. Paczka $4$ jest większa od $3$, więc $2^{20} > 3^{10}$.'
    focus: wynik
    state: { a: 2, m: 2, b: 3, p: 1, n: 10, etap: 2 }
parts:
  - id: zapis
    name: Porównywane potęgi
    text: 'Dwie potęgi o różnych podstawach i różnych wykładnikach.'
  - id: lewa
    name: Czynniki lewej potęgi
    text: 'Wszystkie czynniki pierwszej potęgi, ułożone w rzędy.'
  - id: prawa
    name: Czynniki prawej potęgi
    text: 'Wszystkie czynniki drugiej potęgi.'
  - id: paczki
    name: Paczki
    text: 'Jeden rząd to jedna paczka. Po obu stronach paczek jest tyle samo – to wspólny wykładnik.'
  - id: wynik
    name: Wniosek
    text: 'Przy tym samym wykładniku większa jest potęga o większej podstawie.'
```

Sprawdźmy ten trik na kolejnej parze: **$5^{20}$ kontra $2^{50}$**.

```derivation
title: 'Przykład – druga para, ten sam sposób'
idea: 'Wykładniki $20$ i $50$ znów dzielą się przez $10$. Układamy obie liczby w $10$ jednakowych paczek i porównujemy paczki.'
parts:
  - label: 'Pierwsza liczba'
    task: '5^{20}'
    steps:
      - eq: '5^{20} = (5^2)^{10}'
        op: 'Liczymy jedną paczkę: $5^2 = 25$'
        why: '$20 = 2 \cdot 10$, więc $20$ piątek układamy w $10$ paczek po dwie piątki.'
    final: '5^{20} = 25^{10}'
  - label: 'Druga liczba'
    task: '2^{50}'
    steps:
      - eq: '2^{50} = (2^5)^{10}'
        op: 'Liczymy jedną paczkę: $2^5 = 32$'
        why: '$50 = 5 \cdot 10$, więc $50$ dwójek układamy w $10$ paczek po pięć dwójek.'
    final: '2^{50} = 32^{10}'
result: 'Ponieważ $32 > 25$, mamy $32^{10} > 25^{10}$ – każda z dziesięciu paczek po prawej jest większa. Czyli **$2^{50} > 5^{20}$**!'
```

```callout
kind: wskazowka
title: Kiedy wspólna podstawa, a kiedy wspólny wykładnik?
text: 'Jeśli podstawy należą do jednej rodziny (np. $4$ i $8$, albo $9$ i $27$) – sprowadzaj do **wspólnej podstawy**. Jeśli podstawy są z różnych rodzin (np. $2$ i $3$, albo $2$ i $5$), poszukaj wspólnego dzielnika wykładników (najczęściej $10$, $15$ lub $20$) i sprowadź do **wspólnego wykładnika**!'
```

## Umiejętność 3: Mnożenie i dzielenie w notacji wykładniczej

Jak pomnożyć albo podzielić dwie liczby w notacji wykładniczej? Rozbij rachunek na dwa łatwe kawałki: **osobno liczby z przodu, osobno potęgi dziesiątki**, a na końcu popraw zapis, jeśli czynnik z przodu wyskoczył poza przedział $1 \le a < 10$!

### Przykład 1: Mnożenie

```derivation
title: 'Mnożenie w notacji wykładniczej z poprawką wyniku'
task: '(4 \cdot 10^5) \cdot (3 \cdot 10^4)'
idea: 'Osobno mnożymy liczby z przodu, osobno potęgi dziesiątki – wolno, bo w iloczynie kolejność i grupowanie czynników nie zmieniają wyniku. Na końcu poprawiamy zapis, jeśli liczba z przodu wyjdzie poza przedział $1 \le a < 10$.'
steps:
  - eq: '(4 \cdot 10^5) \cdot (3 \cdot 10^4) = (4 \cdot 3) \cdot (10^5 \cdot 10^4)'
    op: 'Mnożymy $4 \cdot 3 = 12$ i dodajemy wykładniki dziesiątki'
    why: 'Przy mnożeniu potęg o tej samej podstawie dodajemy wykładniki: pięć dziesiątek i jeszcze cztery to razem $5 + 4 = 9$ dziesiątek.'
  - eq: '12 \cdot 10^9'
    op: 'Zamieniamy $12$ na $1{,}2 \cdot 10$'
    why: 'W notacji wykładniczej liczba z przodu musi spełniać $1 \le a < 10$, a $12$ jest za duże. Ale $12 = 1{,}2 \cdot 10$ – tę jedną dziesiątkę dołączymy do potęgi.'
  - eq: '1{,}2 \cdot 10 \cdot 10^9'
    op: 'Dołączamy dziesiątkę do potęgi'
    why: '$10 = 10^1$, więc $10^1 \cdot 10^9 = 10^{1 + 9} = 10^{10}$ – wykładnik rośnie o $1$.'
  - eq: '1{,}2 \cdot 10^{10}'
final: '(4 \cdot 10^5) \cdot (3 \cdot 10^4) = 1{,}2 \cdot 10^{10}'
```

```scene
model: matematyka/prawa-dzialan-na-potegach
title: Poprawianie wyniku w notacji wykładniczej
caption: 'Po mnożeniu albo dzieleniu czynnik z przodu bywa za duży lub za mały. Przesuń przecinek i patrz na wykładnik.'
height: 440
params: { tryb: notacja, obiekt: "12e9", skok: 0 }
controls:
  - id: obiekt
    label: Wynik
    type: choice
    options: [{ value: "12e9", label: "12 · 10⁹" }, { value: "05e3", label: "0,5 · 10³" }]
steps:
  - title: Za duży czynnik
    text: 'Z $(4 \cdot 3) \cdot (10^5 \cdot 10^4)$ wyszło $12 \cdot 10^9$ – przed przecinkiem stoją dwie cyfry.'
    focus: warunek
    state: { obiekt: "12e9", skok: 0 }
  - title: Jeden skok w lewo
    text: '$12 \to 1{,}2$ – czynnik zmalał $10$ razy, więc wykładnik rośnie o $1$: $1{,}2 \cdot 10^{10}$.'
    focus: waga
    state: { obiekt: "12e9", skok: 1 }
  - title: Za mały czynnik
    text: 'Czas lotu światła wyszedł $0{,}5 \cdot 10^3$ – czynnik z przodu jest mniejszy od $1$.'
    focus: warunek
    state: { obiekt: "05e3", skok: 0 }
  - title: Jeden skok w prawo
    text: '$0{,}5 \to 5$ – czynnik urósł $10$ razy, więc wykładnik maleje o $1$: $5 \cdot 10^2 = 500\ \text{s}$.'
    focus: zapis
    state: { obiekt: "05e3", skok: -1 }
parts:
  - id: liczba
    name: Cyfry
    text: 'Cyfry stoją w miejscu – skacze tylko przecinek. Przygaszone zera nic nie zmieniają.'
  - id: przecinek
    name: Przecinek
    text: 'Przeciągnij go po cyfrach albo użyj przycisków pod nimi.'
  - id: skoki
    name: Skoki przecinka
    text: 'Ile miejsc przeskoczył przecinek – o tyle zmienia się wykładnik.'
  - id: waga
    name: Waga
    text: 'Liczba z przodu maleje tyle razy, ile razy rośnie potęga dziesiątki (i odwrotnie), więc wartość się nie zmienia.'
  - id: zapis
    name: Zapis
    text: 'Ta sama liczba przed i po przesunięciu przecinka.'
  - id: warunek
    name: Warunek notacji
    text: 'W notacji wykładniczej liczba z przodu spełnia $1 \le a < 10$.'
```

Zauważ ostatni krok! Wynik $12 \cdot 10^9$ nie był jeszcze w notacji wykładniczej, więc zmniejszyliśmy $12 \to 1{,}2$ i zwiększyliśmy wykładnik $9 \to 10$.

### Przykład 2: Jak długo leci światło ze Słońca na Ziemię?

Odległość Ziemi od Słońca wynosi około $1{,}5 \cdot 10^8\ \text{km}$, a światło biegnie z prędkością $3 \cdot 10^5\ \text{km/s}$. Dzielimy drogę przez prędkość:

```derivation
title: 'Czas lotu światła ze Słońca na Ziemię'
task: 't = \frac{s}{v}'
idea: 'Czas to droga podzielona przez prędkość. Osobno dzielimy liczby z przodu, osobno potęgi dziesiątki (odejmując wykładniki), a na końcu poprawiamy zapis.'
steps:
  - eq: 't = \frac{1{,}5 \cdot 10^8\ \text{km}}{3 \cdot 10^5\ \text{km/s}}'
    op: 'Skracamy kilometry – zostają sekundy'
    why: 'Prędkość $3 \cdot 10^5\ \text{km/s}$ mówi, ile kilometrów światło przebywa w każdej sekundzie. Dzieląc całą drogę przez tę liczbę, dowiadujemy się, ile takich sekund potrzeba.'
  - eq: 't = \frac{1{,}5 \cdot 10^8}{3 \cdot 10^5}\ \text{s}'
    op: 'Rozdzielamy na dwa ułamki'
    why: 'Ułamek, w którym licznik i mianownik są iloczynami, można rozdzielić na dwa ułamki – tak jak $\frac{6 \cdot 10}{2 \cdot 5} = \frac{6}{2} \cdot \frac{10}{5}$.'
  - eq: 't = \frac{1{,}5}{3} \cdot \frac{10^8}{10^5}\ \text{s}'
    op: 'Dzielimy $1{,}5 : 3 = 0{,}5$ i odejmujemy wykładniki dziesiątki'
    why: 'Przy dzieleniu potęg o tej samej podstawie odejmujemy wykładniki: z ośmiu dziesiątek pięć się skraca, zostają $8 - 5 = 3$.'
  - eq: 't = 0{,}5 \cdot 10^3\ \text{s}'
    op: 'Przesuwamy przecinek: $0{,}5 \to 5$, wykładnik $3 \to 2$'
    why: 'Liczba z przodu musi spełniać $1 \le a < 10$, a $0{,}5$ jest mniejsze od $1$. Powiększamy ją $10$ razy, a potęgę dziesiątki $10$ razy zmniejszamy – iloczyn się nie zmienia.'
  - eq: 't = 5 \cdot 10^2\ \text{s} = 500\ \text{s}'
final: 't = 500\ \text{s}'
result: 'Światło leci około **$500\ \text{s}$**, czyli **$8$ minut i $20$ sekund** – patrząc w stronę Słońca (oczywiście nigdy bezpośrednio!), widzimy je takim, jakie było ponad $8$ minut temu!'
```

### Przykład 3: Ile wirusów zmieści się na szerokości ludzkiego włosa?

Grubość włosa to ok. $8 \cdot 10^{-5}\ \text{m}$, a średnica wirusa grypy to ok. $1 \cdot 10^{-7}\ \text{m}$. Dzielimy (uwaga na odejmowanie ujemnego wykładnika!):

```derivation
title: 'Ile wirusów mieści się na szerokości włosa?'
task: '\frac{8 \cdot 10^{-5}\ \text{m}}{1 \cdot 10^{-7}\ \text{m}}'
idea: 'Pytamy, ile razy średnica wirusa mieści się w grubości włosa – to dzielenie. Metry się skracają, więc wynik to sama liczba. Osobno dzielimy liczby z przodu, osobno potęgi dziesiątki.'
steps:
  - eq: '\frac{8 \cdot 10^{-5}}{1 \cdot 10^{-7}} = \frac{8}{1} \cdot \frac{10^{-5}}{10^{-7}}'
    op: 'Odejmujemy wykładniki dziesiątki – z nawiasem'
    why: 'Przy dzieleniu potęg o tej samej podstawie odejmujemy wykładnik mianownika – cały, razem z minusem, dlatego w nawiasie.'
  - eq: '8 \cdot 10^{-5 - (-7)}'
    op: 'Zamieniamy dwa minusy obok siebie na plus'
    why: 'Odjęcie liczby ujemnej to dodanie liczby do niej przeciwnej: $-(-7) = +7$.'
  - eq: '8 \cdot 10^{-5 + 7} = 8 \cdot 10^2'
    op: 'Zapisujemy wynik jako zwykłą liczbę'
    why: 'Wykładnik $2$ oznacza mnożenie przez $10 \cdot 10 = 100$.'
  - eq: '8 \cdot 10^2 = 800'
final: '\frac{8 \cdot 10^{-5}\ \text{m}}{1 \cdot 10^{-7}\ \text{m}} = 800'
result: 'Na grubości jednego cienkiego włosa zmieści się obok siebie aż **$800$ wirusów**!'
```

## Trening warsztatowy

```reveal
title: 'Zadanie 1: Ułamek z rodziną piątki'
prompt: 'Sprowadź wszystkie potęgi do podstawy $5$ i oblicz wartość ułamka $\frac{25^3 \cdot 5^{-4}}{125}$.'
hint: 'Zamień $25$ na $5^2$ oraz $125$ na $5^3$. Potem zastosuj plan 4 kroków.'
idea: 'Plan 4 kroków: $25 = 5^2$ i $125 = 5^3$, więc wszystko zapisujemy potęgami piątki. Potem mnożymy wykładniki w nawiasie, dodajemy je w liczniku i odejmujemy przy dzieleniu.'
steps:
  - eq: '\frac{25^3 \cdot 5^{-4}}{125} = \frac{(5^2)^3 \cdot 5^{-4}}{5^3}'
    op: 'Mnożymy wykładniki w nawiasie: $(5^2)^3 = 5^6$'
    why: 'Potęga potęgi: trzy paczki po dwie piątki to $2 \cdot 3 = 6$ piątek.'
  - eq: '\frac{5^6 \cdot 5^{-4}}{5^3}'
    op: 'Dodajemy wykładniki w liczniku: $6 + (-4) = 2$'
    why: 'W liczniku mnożymy potęgi o tej samej podstawie, więc wykładniki dodajemy. Dodać $-4$ to tyle, co odjąć $4$.'
  - eq: '\frac{5^2}{5^3}'
    op: 'Odejmujemy wykładniki: $2 - 3 = -1$'
    why: 'Dwie piątki z licznika skracają się z dwiema z mianownika – w mianowniku zostaje jedna piątka, czyli $\frac{1}{5}$.'
  - eq: '5^{2 - 3} = 5^{-1} = \frac{1}{5}'
    note: 'W postaci dziesiętnej $\frac{1}{5} = 0{,}2$.'
final: '\frac{25^3 \cdot 5^{-4}}{125} = \frac{1}{5} = 0{,}2'
```

```reveal
title: 'Zadanie 2: Pojedynek gigantów'
prompt: 'Która liczba jest większa: $3^{40}$ czy $4^{30}$? Uzasadnij bez użycia kalkulatora.'
hint: 'Podstawy $3$ i $4$ pochodzą z różnych rodzin, ale wykładniki $40$ i $30$ dzielą się przez $10$. Sprowadź obie liczby do wspólnego wykładnika $10$!'
idea: '$3$ i $4$ nie są potęgami jednej liczby, ale wykładniki $40$ i $30$ dzielą się przez $10$. Układamy obie liczby w $10$ jednakowych paczek i porównujemy paczki.'
parts:
  - label: 'Pierwsza liczba'
    task: '3^{40}'
    steps:
      - eq: '3^{40} = (3^4)^{10}'
        op: 'Liczymy jedną paczkę: $3^4 = 81$'
        why: '$40 = 4 \cdot 10$, więc $40$ trójek układamy w $10$ paczek po cztery trójki.'
    final: '3^{40} = 81^{10}'
  - label: 'Druga liczba'
    task: '4^{30}'
    steps:
      - eq: '4^{30} = (4^3)^{10}'
        op: 'Liczymy jedną paczkę: $4^3 = 64$'
        why: '$30 = 3 \cdot 10$, więc $30$ czwórek układamy w $10$ paczek po trzy czwórki.'
    final: '4^{30} = 64^{10}'
result: 'Obie liczby to $10$ paczek pomnożonych przez siebie, a paczka $81$ jest większa od $64$: $81^{10} > 64^{10}$. Większa jest liczba **$3^{40}$**, ponieważ $3^{40} > 4^{30}$.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Ile wynosi wartość ułamka $\frac{4^4 \cdot 2^{-3}}{8^2}$?'
    options:
      - text: '$\frac{1}{2}$'
        correct: true
      - text: '$2$'
        feedback: 'Sprawdź wykładniki po zamianie na podstawę $2$: w liczniku wychodzi $2^5$, a w mianowniku $2^6$, więc wykładnik wyniku to $5 - 6 = -1$.'
      - text: '$4$'
        feedback: 'Policz uważnie wykładniki dwójki: $4^4$ to $2^8$, w liczniku zostaje $2^5$, a w mianowniku $8^2$ to $2^6$.'
      - text: '$\frac{1}{4}$'
        feedback: 'Różnica wykładników to $5 - 6 = -1$, więc wynik to $2^{-1} = \frac{1}{2}$ (nie $\frac{1}{4}$).'
    explanation: |
      Zamieniamy $4 = 2^2$ oraz $8 = 2^3$ i mnożymy wykładniki:

      $$
      \frac{(2^2)^4 \cdot 2^{-3}}{(2^3)^2} = \frac{2^8 \cdot 2^{-3}}{2^6}
      $$

      Dodajemy wykładniki w liczniku ($8 + (-3) = 5$), a potem odejmujemy wykładnik mianownika:

      $$
      \frac{2^5}{2^6} = 2^{5 - 6}
      $$

      Otrzymujemy:

      $$
      2^{-1} = \frac{1}{2}
      $$
  - question: 'Która z liczb $2^{30}$ czy $3^{20}$ jest większa?'
    options:
      - text: '$3^{20}$ jest większa, bo $3^{20} = 9^{10}$ oraz $2^{30} = 8^{10}$.'
        correct: true
      - text: '$2^{30}$ jest większa, bo ma większy wykładnik ($30 > 20$).'
        feedback: 'Gdy podstawy są różne, sam większy wykładnik nie wystarcza! Sprowadzamy do wspólnego wykładnika $10$: $2^{30} = 8^{10}$, a $3^{20} = 9^{10}$.'
      - text: 'Obie liczby są równe, bo $2 \cdot 30 = 3 \cdot 20 = 60$.'
        feedback: 'Potęga to nie mnożenie podstawy przez wykładnik! Mamy $8^{10} < 9^{10}$, więc $3^{20} > 2^{30}$.'
      - text: 'Nie da się tego rozstrzygnąć bez kalkulatora.'
        feedback: 'Sprowadzenie do wspólnego wykładnika $10$ rozstrzyga to w pięć sekund bez kalkulatora: $8^{10} < 9^{10}$!'
    explanation: |
      Sprowadzamy obie potęgi do wspólnego wykładnika $10$:

      $$
      2^{30} = (2^3)^{10} = 8^{10}
      $$

      $$
      3^{20} = (3^2)^{10} = 9^{10}
      $$

      Ponieważ $9 > 8$, mamy $3^{20} > 2^{30}$.
  - question: 'Zapisz wynik mnożenia $(5 \cdot 10^4) \cdot (6 \cdot 10^3)$ w poprawnej notacji wykładniczej.'
    options:
      - text: '$3 \cdot 10^8$'
        correct: true
      - text: '$30 \cdot 10^7$'
        feedback: 'Rachunek jest poprawny, ale $30$ jest za duże jak na notację wykładniczą! Poprawiamy $30 \cdot 10^7 = 3 \cdot 10^8$.'
      - text: '$3 \cdot 10^7$'
        feedback: 'Gdy zamieniamy $30$ na $3$, wykładnik musi wzrosnąć z $7$ na $8$: $30 \cdot 10^7 = 3 \cdot 10^8$.'
      - text: '$3 \cdot 10^{13}$'
        feedback: 'Przy mnożeniu $10^4 \cdot 10^3$ wykładniki **dodajemy** ($4 + 3 = 7$), a nie mnożymy! Potem poprawiamy $30 \cdot 10^7$ na $3 \cdot 10^8$.'
    explanation: |
      Mnożymy osobno liczby z przodu i osobno potęgi dziesiątki:

      $$
      (5 \cdot 6) \cdot (10^4 \cdot 10^3) = 30 \cdot 10^7
      $$

      Poprawiamy czynnik z przodu ($30 \to 3$), zwiększając wykładnik o $1$:

      $$
      30 \cdot 10^7 = 3 \cdot 10^8
      $$
  - question: 'Ile wynosi wynik dzielenia $\frac{6 \cdot 10^{-3}}{2 \cdot 10^{-6}}$?'
    options:
      - text: '$3 \cdot 10^3$'
        correct: true
      - text: '$3 \cdot 10^{-9}$'
        feedback: 'Przy dzieleniu odejmujemy wykładnik z dołu: $-3 - (-6)$ daje $-3 + 6 = 3$! Wynik to $3 \cdot 10^3 = 3000$.'
      - text: '$3 \cdot 10^{-3}$'
        feedback: 'Uwaga na odejmowanie minusa: $-3 - (-6)$ daje $-3 + 6 = 3$, a nie $-3$!'
      - text: '$3 \cdot 10^{0{,}5}$'
        feedback: 'Wykładników przy dzieleniu nie dzielimy – odejmujemy je: $-3 - (-6) = 3$.'
    explanation: |
      Dzielimy osobno liczby z przodu i potęgi dziesiątki:

      $$
      \frac{6 \cdot 10^{-3}}{2 \cdot 10^{-6}} = 3 \cdot 10^{-3 - (-6)}
      $$

      Zamieniamy odejmowanie minusa na dodawanie ($-3 + 6 = 3$):

      $$
      3 \cdot 10^3
      $$
  - question: 'Ile wynosi wartość ułamka $\frac{9^3}{27^2}$?'
    options:
      - text: '$1$'
        correct: true
      - text: '$3$'
        feedback: 'Zamień obie liczby na potęgi trójki: w liczniku $(3^2)^3 = 3^6$, a w mianowniku $(3^3)^2 = 3^6$. Zatem $\frac{3^6}{3^6} = 1$.'
      - text: '$\frac{1}{3}$'
        feedback: 'Sprawdź wykładniki po zamianie: $2 \cdot 3 = 6$ i $3 \cdot 2 = 6$, więc licznik i mianownik są identyczne ($3^6 : 3^6 = 1$).'
      - text: '$9$'
        feedback: 'W liczniku i w mianowniku kryje się ta sama liczba $729 = 3^6$, więc iloraz wynosi dokładnie $1$.'
    explanation: |
      Zamieniamy $9 = 3^2$ oraz $27 = 3^3$:

      $$
      \frac{9^3}{27^2} = \frac{(3^2)^3}{(3^3)^2}
      $$

      Mnożymy wykładniki w liczniku i mianowniku:

      $$
      \frac{3^6}{3^6} = 1
      $$
```

## Podsumowanie

- Złożone ułamki z potęgami rozbrajaj **planem 4 kroków**: wspólna podstawa $\to$ potęga potęgi $\to$ uproszczenie licznika i mianownika $\to$ odejmowanie wykładników.
- Wielkie potęgi porównuj przez sprowadzenie do **wspólnej podstawy** (gdy należą do tej samej rodziny) albo do **wspólnego wykładnika** (np. $2^{30} = 8^{10}$ oraz $3^{20} = 9^{10}$, więc $2^{30} < 3^{20}$).
- W działaniach na **notacji wykładniczej** licz osobno czynniki $a$ i osobno potęgi $10$, a na samym końcu pilnuj, by wynik spełniał warunek $1 \le a < 10$.
