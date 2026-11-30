---
title: Pół godziny, ćwierć kilograma – ułamek danej wielkości
requirements: ["kl4-6.1.31"]
minutes: 45
status: szkic
goals:
  - obliczysz ułamek danej liczby i danej wielkości (czasu, masy, długości, pieniędzy),
  - przeliczysz codzienne określenia takie jak pół godziny, trzy kwadranse czy ćwierć kilograma,
  - rozwiążesz zadania tekstowe z obliczaniem części danej całości.
keywords: [ułamek liczby, ułamek wielkości, pół godziny, kwadrans, ćwierć kilograma]
---

## Ułamki w codziennym języku

Słyszysz je codziennie, nawet jeśli nikt nie wypowiada słowa „matematyka”:
- „Zaczynamy za **pół godziny**!”
- „Poproszę **ćwierć kilograma** twarogu.”
- „Lekcja trwa **trzy czwarte godziny**.”
- „Mamy już za sobą **dwie piąte** trasy.”

Ile to dokładnie minut, gramów albo metrów? Żeby to policzyć, wcale nie potrzebujesz skomplikowanych wzorów – wystarczą dwa proste kroki!

```scene
model: matematyka/paski-ulamkow
title: Trzy czwarte z 60 minut
caption: Pasek to cała godzina, kropki pod nim – jej 60 minut. Przełączaj etapy albo zmieniaj ułamek.
height: 460
params: { tryb: czesc, ile: 60, jednostka: min, nazwa: 1 godzina }
controls:
  - id: etap
    label: Etap
    type: choice
    options: [{ value: 0, label: całość }, { value: 1, label: dzielimy }, { value: 2, label: jedna część }, { value: 3, label: licznik }]
  - { id: n, label: Licznik, type: slider, min: 0, max: 6, value: 3 }
  - id: d
    label: Mianownik
    type: choice
    options: [{ value: 2, label: "2" }, { value: 3, label: "3" }, { value: 4, label: "4" }, { value: 5, label: "5" }, { value: 6, label: "6" }]
steps:
  - title: Całość – 60 minut
    text: 'Pasek to **1 godzina**. Pod nim ta sama długość wypełniona **60** kropkami – po jednej na minutę.'
    state: { etap: 0, n: 3, d: 4 }
    focus: elementy
  - title: Dzielimy na 4
    text: 'Tniemy pasek na **4** równe części. Minuty układają się w 4 równe grupy.'
    state: { etap: 1, n: 3, d: 4 }
  - title: Jedna czwarta
    text: 'W każdej grupie jest $60 : 4 = 15$ minut. $\frac{1}{4}$ godziny to **15 minut** – jeden kwadrans.'
    state: { etap: 2, n: 3, d: 4 }
    focus: jedna-czesc
  - title: Trzy czwarte
    text: 'Bierzemy **3** takie grupy: $3 \cdot 15 = 45$ minut.'
    state: { etap: 3, n: 3, d: 4 }
    focus: zapis
  - title: Twoja kolej
    text: 'Ile minut to $\frac{2}{3}$ godziny? Ustaw mianownik 3 i licznik 2.'
    state: { etap: 3, n: 1, d: 4 }
parts:
  - id: calosc
    name: Pasek – całość
    text: 'Cała wielkość, z której liczymy ułamek. Mianownik mówi, na ile równych części ją dzielimy.'
  - id: elementy
    name: Minuty
    text: 'Tyle samo długości co pasek, ale policzone w minutach.'
  - id: jedna-czesc
    name: Jedna część
    text: 'Dzielimy całość przez **mianownik** – tyle wynosi jedna część.'
  - id: zapis
    name: Rachunek
    text: 'Jedną część mnożymy przez **licznik**.'
```

```steps
title: Ile minut to trzy czwarte godziny?
steps:
  - icon: ⏱️
    text: 'Najpierw zamieniamy godzinę na mniejsze jednostki: **1 godzina = 60 minut**. To nasza całość.'
  - text: 'Chcemy obliczyć $\frac{3}{4}$ z 60 minut. Zaczynamy od **jednej** czwartej: dzielimy całość na 4 równe części!'
  - text: '$\frac{1}{4}$ godziny to $60\text{ min} : 4 = 15\text{ min}$ (czyli jeden kwadrans).'
  - text: 'Potrzebujemy **trzech** takich części, więc mnożymy wynik przez licznik ($3$): $3 \cdot 15\text{ min} = 45\text{ min}$.'
  - title: Wynik
    text: '$\frac{3}{4}$ godziny to dokładnie **45 minut** – tyle trwa jedna lekcja w szkole!'
done: Rozumiem!
```

Zobacz to na tarczy zegara! Zegar ma kształt koła – gdy podzielisz go na 4 równe części, każda ćwiartka to dokładnie 15 minut.

```fraction
title: Zegar jako koło – trzy czwarte godziny
task: 'Całe koło to 1 godzina (60 minut). Zamaluj $\frac{3}{4}$ godziny. Ile minut razem zamalujesz?'
denominator: 4
shape: circle
lockDenominator: true
target:
  numerator: 3
  denominator: 4
```

```callout
kind: zapamietaj
title: Dwa kroki do ułamka dowolnej wielkości
text: |
  Aby obliczyć ułamek danej liczby lub wielkości:
  1. **Podziel** całość przez **mianownik** – dowiesz się, ile wynosi **jedna** część.
  2. **Pomnóż** otrzymany wynik przez **licznik** – dostaniesz tyle części, ile potrzebujesz.
  Przykład: $\frac{3}{5}$ z $30\text{ zł}$ to najpierw $30 : 5 = 6\text{ zł}$ (tyle to $\frac{1}{5}$), a potem $3 \cdot 6 = 18\text{ zł}$.
```

```callout
kind: ciekawostka
title: Skąd się wzięły kwadrans i ćwiartka?
text: 'Słowo **kwadrans** pochodzi z języka łacińskiego (*quadrans*) i oznacza dokładnie **czwartą część** – dlatego 1 kwadrans to $\frac{1}{4}$ godziny, czyli 15 minut. Z kolei **ćwierć** to dawna polska nazwa jednej czwartej, używana do dziś przy zakupach: ćwierć kilograma sera to $1000\text{ g} : 4 = 250\text{ g}$!'
```

## Codzienne jednostki w ułamkach

Zanim obliczysz ułamek wielkości, często warto zamienić większą jednostkę na mniejszą (np. kilogram na gramy, metr na centymetry). Spójrz na ściągawkę, która przyda się nie tylko na matematyce, ale też w kuchni i w sklepie:

| wielkość (całość) | $\frac{1}{2}$ (połowa) | $\frac{1}{4}$ (ćwierć) | $\frac{3}{4}$ | $\frac{1}{5}$ |
|---|---|---|---|---|
| $1\text{ godzina} = 60\text{ min}$ | $30\text{ min}$ | $15\text{ min}$ | $45\text{ min}$ | $12\text{ min}$ |
| $1\text{ doba} = 24\text{ godz.}$ | $12\text{ godz.}$ | $6\text{ godz.}$ | $18\text{ godz.}$ | – |
| $1\text{ kg} = 1000\text{ g}$ | $500\text{ g}$ | $250\text{ g}$ | $750\text{ g}$ | $200\text{ g}$ |
| $1\text{ m} = 100\text{ cm}$ | $50\text{ cm}$ | $25\text{ cm}$ | $75\text{ cm}$ | $20\text{ cm}$ |
| $1\text{ km} = 1000\text{ m}$ | $500\text{ m}$ | $250\text{ m}$ | $750\text{ m}$ | $200\text{ m}$ |
| $1\text{ zł} = 100\text{ gr}$ | $50\text{ gr}$ | $25\text{ gr}$ | $75\text{ gr}$ | $20\text{ gr}$ |

Sprawdź swoją pamięć w dopasowywaniu par!

```match
title: Połącz ułamek wielkości z jej wartością
pairs:
  - { left: '$\frac{1}{2}$ godziny', right: '30 minut' }
  - { left: '$\frac{1}{4}$ kilograma', right: '250 gramów' }
  - { left: '$\frac{3}{4}$ metra', right: '75 centymetrów' }
  - { left: '$\frac{1}{2}$ kilometra', right: '500 metrów' }
  - { left: '$\frac{1}{4}$ doby', right: '6 godzin' }
```

## Ułamek grupy i liczby

Ta sama metoda działa dla dowolnej liczby: pieniędzy, uczniów w klasie, stron w książce czy kilometrów trasy!

```scene
model: matematyka/paski-ulamkow
title: Ułamek kwoty i ułamek klasy
caption: Kropki to złotówki albo uczniowie. Przełączaj etapy – najpierw dzielimy przez mianownik, potem mnożymy przez licznik.
height: 460
params: { tryb: czesc, ile: 40, n: 2, d: 5, jednostka: zł, nazwa: kieszonkowe }
controls:
  - id: etap
    label: Etap
    type: choice
    options: [{ value: 0, label: całość }, { value: 1, label: dzielimy }, { value: 2, label: jedna część }, { value: 3, label: licznik }]
steps:
  - title: Kieszonkowe Igora
    text: 'Igor ma **40 zł** – 40 kropek, po jednej na złotówkę. Odkłada $\frac{2}{5}$.'
    state: { ile: 40, n: 2, d: 5, jednostka: zł, nazwa: kieszonkowe, etap: 0 }
  - title: Jedna piąta
    text: 'Dzielimy na **5** równych grup: $40 : 5 = 8$ zł w każdej.'
    state: { ile: 40, n: 2, d: 5, jednostka: zł, nazwa: kieszonkowe, etap: 2 }
    focus: jedna-czesc
  - title: Dwie piąte
    text: 'Dwie grupy to $2 \cdot 8 = 16$ zł. Niezamalowane 3 grupy – $24$ zł – zostają Igorowi.'
    state: { ile: 40, n: 2, d: 5, jednostka: zł, nazwa: kieszonkowe, etap: 3 }
    focus: zapis
  - title: Klasa na kółku
    text: 'W klasie jest **24** uczniów, $\frac{5}{8}$ chodzi na kółko. Jedna ósma to $24 : 8 = 3$, pięć ósmych to $5 \cdot 3 = 15$ osób.'
    state: { ile: 24, n: 5, d: 8, jednostka: "", nazwa: klasa, etap: 3 }
parts:
  - id: calosc
    name: Całość
    text: 'Cała kwota albo cała klasa.'
  - id: elementy
    name: Pojedyncze sztuki
    text: 'Złotówki albo uczniowie – ułożeni na tej samej długości co pasek.'
  - id: jedna-czesc
    name: Jedna część
    text: 'Całość podzielona przez mianownik.'
  - id: zapis
    name: Rachunek
    text: 'Najpierw dzielimy przez mianownik, potem mnożymy przez licznik.'
```

```derivation
title: 'Przykład 1 – kieszonkowe Igora'
intro: 'Igor ma $40\text{ zł}$ kieszonkowego i odłożył $\frac{2}{5}$ tej kwoty do skarbonki. Ile złotych odłożył?'
task: '\frac{2}{5}\text{ z } 40\text{ zł}'
idea: 'Podziel $40\text{ zł}$ na $5$ równych części – tyle, ile mówi mianownik – a potem weź $2$ takie części, bo tyle mówi licznik.'
steps:
  - eq: '40\text{ zł} : 5 = 8\text{ zł}'
    op: 'Bierzemy $2$ takie części'
  - eq: '2 \cdot 8\text{ zł} = 16\text{ zł}'
    note: 'Zostało mu jeszcze $40\text{ zł} - 16\text{ zł} = 24\text{ zł}$ (czyli $\frac{3}{5}$ kieszonkowego).'
final: '\frac{2}{5}\text{ z } 40\text{ zł} = 16\text{ zł}'
result: 'Igor odłożył do skarbonki **$16\text{ zł}$**.'
```

```derivation
title: 'Przykład 2 – klasa na kółku sportowym'
intro: 'W klasie jest $24$ uczniów, z czego $\frac{5}{8}$ chodzi na kółko sportowe. Ile to osób?'
task: '\frac{5}{8}\text{ z } 24'
idea: 'Podziel $24$ uczniów na $8$ równych grup (mianownik), a potem weź $5$ takich grup (licznik).'
steps:
  - eq: '24 : 8 = 3'
    op: 'Bierzemy $5$ grup po $3$ osoby'
  - eq: '5 \cdot 3 = 15'
final: '\frac{5}{8}\text{ z } 24 = 15'
result: 'Na kółko sportowe chodzi **$15$ osób**.'
```

```callout
kind: wskazowka
title: Liczba mieszana wielkości też jest prosta!
text: 'Ile minut to $1\frac{1}{4}$ godziny? Rozdziel na całość i ułamek: $1\text{ godz.} = 60\text{ min}$, a $\frac{1}{4}\text{ godz.} = 15\text{ min}$. Razem $60 + 15 = 75\text{ minut}$! Podobnie $2\frac{1}{2}\text{ kg}$ to $2000\text{ g}$ i jeszcze $500\text{ g}$, czyli razem $2500\text{ g}$.'
```

## Sprawdź się

```quiz
title: Ułamek danej wielkości
questions:
  - question: 'Ile gramów waży $\frac{3}{4}$ kilograma truskawek?'
    options:
      - text: '750 g'
        correct: true
      - text: '250 g'
        feedback: '250 g to $\frac{1}{4}$ kg. Musisz jeszcze pomnożyć przez licznik 3!'
      - text: '340 g'
      - text: '500 g'
        feedback: '500 g to połowa kilograma ($\frac{1}{2}$ kg).'
    explanation: |
      Zamieniamy $1\text{ kg}$ na $1000\text{ g}$ i obliczamy jedną czwartą:

      $$
      1000\text{ g} : 4 = 250\text{ g}
      $$

      Mnożymy wynik przez licznik ($3$):

      $$
      3 \cdot 250\text{ g} = 750\text{ g}
      $$
  - question: 'Ile minut to $\frac{2}{3}$ godziny?'
    options:
      - text: '40 minut'
        correct: true
      - text: '20 minut'
        feedback: '20 minut to $\frac{1}{3}$ godziny – potrzebujemy dwóch trzecich.'
      - text: '45 minut'
        feedback: '45 minut to $\frac{3}{4}$ godziny.'
      - text: '30 minut'
    explanation: |
      Najpierw obliczamy jedną trzecią godziny ($60\text{ min}$):

      $$
      60\text{ min} : 3 = 20\text{ min}
      $$

      Potrzebujemy dwóch trzecich, więc mnożymy przez $2$:

      $$
      2 \cdot 20\text{ min} = 40\text{ min}
      $$
  - question: 'Lena ma książkę liczącą 72 strony. Przeczytała już $\frac{3}{8}$ książki. Ile stron przeczytała?'
    options:
      - text: '27 stron'
        correct: true
      - text: '9 stron'
        feedback: '9 stron to dopiero $\frac{1}{8}$ książki! Pomnóż przez 3.'
      - text: '24 strony'
      - text: '45 stron'
        feedback: '45 stron zostało jeszcze Lenie do przeczytania ($\frac{5}{8}$).'
    explanation: |
      Najpierw obliczamy jedną ósmą książki:

      $$
      72 : 8 = 9\text{ stron}
      $$

      Lena przeczytała trzy takie części:

      $$
      3 \cdot 9 = 27\text{ stron}
      $$
  - question: 'Ile minut trwa film o długości $1\frac{1}{2}$ godziny?'
    options:
      - text: '90 minut'
        correct: true
      - text: '120 minut'
        feedback: 120 minut to 2 pełne godziny.
      - text: '75 minut'
        feedback: '75 minut to $1\frac{1}{4}$ godziny.'
      - text: '150 minut'
        feedback: Godzina ma 60 minut, a nie 100!
    explanation: |
      Rozdzielamy czas na pełną godzinę i połowę godziny:

      $$
      1\text{ godz.} = 60\text{ min}, \qquad \frac{1}{2}\text{ godz.} = 30\text{ min}
      $$

      Dodajemy obie części:

      $$
      60\text{ min} + 30\text{ min} = 90\text{ min}
      $$
  - question: 'Bartek miał 45 zł. Wydał $\frac{2}{9}$ tej kwoty na bilet do kina. Ile pieniędzy mu ZOSTANIE po zakupie biletu?'
    options:
      - text: '35 zł'
        correct: true
      - text: '10 zł'
        feedback: 10 zł kosztował bilet! Przeczytaj uważnie pytanie – pytamy, ile zostało.
      - text: '5 zł'
        feedback: '5 zł to $\frac{1}{9}$ z 45 zł.'
      - text: '40 zł'
    explanation: |
      Najpierw obliczamy jedną dziewiątą kwoty:

      $$
      45\text{ zł} : 9 = 5\text{ zł}
      $$

      Bilet kosztował dwie takie części ($\frac{2}{9}$):

      $$
      2 \cdot 5\text{ zł} = 10\text{ zł}
      $$

      Bartkowi zostanie więc:

      $$
      45\text{ zł} - 10\text{ zł} = 35\text{ zł}
      $$
```

```reveal
title: Zadanie 1 – zakupy i czas
prompt: |
  Oblicz:  
  a) $\frac{2}{5}$ kilograma (w gramach),  
  b) $\frac{5}{6}$ godziny (w minutach),  
  c) $\frac{3}{10}$ metra (w centymetrach),  
  d) $\frac{5}{12}$ doby (w godzinach).
hint: 'Zamień najpierw każdą całość na mniejszą jednostkę: 1000 g, 60 min, 100 cm, 24 godz.'
parts:
  - label: 'a)'
    task: '\frac{2}{5}\text{ z } 1000\text{ g}'
    idea: '$1\text{ kg} = 1000\text{ g}$. Podziel $1000\text{ g}$ na $5$ równych części i weź $2$ z nich.'
    steps:
      - eq: '1000\text{ g} : 5 = 200\text{ g}'
        op: 'Bierzemy $2$ części'
      - eq: '2 \cdot 200\text{ g} = 400\text{ g}'
    final: '\frac{2}{5}\text{ kg} = 400\text{ g}'
  - label: 'b)'
    task: '\frac{5}{6}\text{ z } 60\text{ min}'
    idea: 'Godzina to $60\text{ min}$. Podziel je na $6$ równych części i weź $5$ z nich.'
    steps:
      - eq: '60\text{ min} : 6 = 10\text{ min}'
        op: 'Bierzemy $5$ części'
      - eq: '5 \cdot 10\text{ min} = 50\text{ min}'
    final: '\frac{5}{6}\text{ godz.} = 50\text{ min}'
  - label: 'c)'
    task: '\frac{3}{10}\text{ z } 100\text{ cm}'
    idea: '$1\text{ m} = 100\text{ cm}$. Podziel $100\text{ cm}$ na $10$ równych części i weź $3$ z nich.'
    steps:
      - eq: '100\text{ cm} : 10 = 10\text{ cm}'
        op: 'Bierzemy $3$ części'
      - eq: '3 \cdot 10\text{ cm} = 30\text{ cm}'
    final: '\frac{3}{10}\text{ m} = 30\text{ cm}'
  - label: 'd)'
    task: '\frac{5}{12}\text{ z } 24\text{ godz.}'
    idea: 'Doba ma $24\text{ godz.}$ Podziel je na $12$ równych części i weź $5$ z nich.'
    steps:
      - eq: '24\text{ godz.} : 12 = 2\text{ godz.}'
        op: 'Bierzemy $5$ części'
      - eq: '5 \cdot 2\text{ godz.} = 10\text{ godz.}'
    final: '\frac{5}{12}\text{ doby} = 10\text{ godz.}'
```

```reveal
title: Zadanie 2 – oszczędności Hani
prompt: 'Hania zbiera na rolki, które kosztują $180$ zł. Uzbierała już $\frac{4}{9}$ tej kwoty. Ile złotych ma w skarbonce, a ile jeszcze jej brakuje?'
hint: 'Oblicz $\frac{1}{9}$ ze 180 zł, potem pomnóż przez 4, a brakującą kwotę znajdź przez odejmowanie.'
parts:
  - label: 'a) Ile Hania ma w skarbonce?'
    task: '\frac{4}{9}\text{ z } 180\text{ zł}'
    idea: 'Podziel cenę rolek na $9$ równych części i weź $4$ z nich.'
    steps:
      - eq: '180\text{ zł} : 9 = 20\text{ zł}'
        op: 'Bierzemy $4$ części'
    final: '4 \cdot 20\text{ zł} = 80\text{ zł}'
  - label: 'b) Ile jej brakuje?'
    idea: 'Od ceny rolek odejmij to, co Hania już uzbierała.'
    final: '180\text{ zł} - 80\text{ zł} = 100\text{ zł}'
result: 'Zauważ: brakuje dokładnie $\frac{5}{9}$ ceny rolek, bo $5 \cdot 20\text{ zł} = 100\text{ zł}$.'
```

```reveal
title: Zadanie 3 – w drugą stronę (wyzwanie!)
prompt: 'Na wycieczce pieszej klasa przeszła już $3$ km i przewodnik powiedział: „Świetnie, to dokładnie $\frac{1}{5}$ całej naszej trasy!”. Jak długa jest cała trasa?'
hint: 'Skoro JEDNA z pięciu równych części ma 3 km, ile razem mają wszystkie 5 części?'
answer: 'Cała trasa składa się z **5** równych części po $3$ km każda. Zatem cała trasa ma długość $5 \cdot 3 = \mathbf{15\text{ km}}$.'
```

## Podsumowanie

- Aby obliczyć **ułamek danej wielkości**, najpierw **dzielimy** całość przez mianownik (znajdujemy jedną część), a potem **mnożymy** wynik przez licznik.
- Przy jednostkach często najpierw zamieniamy całość na mniejsze jednostki ($1\text{ godz.} = 60\text{ min}$, $1\text{ kg} = 1000\text{ g}$, $1\text{ m} = 100\text{ cm}$, $1\text{ km} = 1000\text{ m}$).
- Warto znać z pamięci najczęstsze ułamki z życia: $\frac{1}{2}$ godz. = $30$ min, $\frac{1}{4}$ godz. = $15$ min, $\frac{3}{4}$ godz. = $45$ min, $\frac{1}{4}$ kg = $250$ g, $\frac{3}{4}$ kg = $750$ g.
