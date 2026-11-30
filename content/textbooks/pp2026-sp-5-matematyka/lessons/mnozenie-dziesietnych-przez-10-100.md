---
title: 'Mnożenie i dzielenie przez 10, 100 i 1000'
requirements: ["kl4-6.1.28.a", "kl4-6.1.28.b"]
minutes: 45
status: szkic
goals:
  - pomnożysz i podzielisz dowolny ułamek dziesiętny przez 10, 100 i 1000 w pamięci,
  - wyjaśnisz, dlaczego przesuwanie przecinka działa w układzie dziesiętnym,
  - dopiszesz brakujące zera, gdy podczas przesuwania przecinka kończą się cyfry,
  - wykorzystasz mnożenie i dzielenie przez 10, 100 i 1000 do błyskawicznej zamiany jednostek długości i masy.
keywords: [mnożenie przez 10 100 1000, dzielenie przez 10 100 1000, przesuwanie przecinka, dopisywanie zer, zamiana jednostek]
---

## Szkolny kiermasz babeczek

Lena i Antek przygotowują stoisko na szkolny kiermasz charytatywny. Jedna duża babeczka kosztuje **$3{,}45\text{ zł}$**. Zanim otworzą stoisko, chcą szybko policzyć:
- ile zarobią, jeśli sprzedadzą **$10$** babeczek,
- ile zarobią, jeśli sprzedadzą aż **$100$** babeczek!

Z kolei na dekorację kupili rolkę kolorowej wstążki o długości **$12{,}5\text{ m}$** i muszą ją pociąć na **$10$** równych girland. Czy do takich rachunków trzeba budować długie słupki pisemne? W żadnym razie! W układzie dziesiętnym mnożenie i dzielenie przez $10$, $100$ i $1000$ trwa ułamek sekundy.

## Dlaczego przecinek „wędruje”?

Na pierwszy rzut oka wygląda to jak magiczna sztuczka: przesuwasz przecinek i gotowe! Ale w matematyce nie ma magii – jest genialny mechanizm **układu dziesiętnego**.

W naszej tabeli rzędów każda kolumna na lewo jest dokładnie **$10$ razy większa** od sąsiedniej kolumny po prawej:
- dziesięć tysięcznych daje $1$ setną,
- dziesięć setnych daje $1$ dziesiątą,
- dziesięć dziesiątych daje $1$ jedność,
- dziesięć jedności daje $1$ dziesiątkę!

```scene
model: matematyka/pas-rzedow
title: Przecinek stoi, cyfry jadą
caption: Wybierz liczbę i działanie. Pas z cyframi przesuwa się po kolumnach rzędów, a przecinek zostaje na miejscu. Niebieskie zera trzeba dopisać, przekreślone – są zbędne.
height: 440
params: { tryb: przesun, liczba: 3.45, ruch: 0 }
controls:
  - id: liczba
    label: Liczba
    type: choice
    value: 3.45
    options:
      - { value: 3.45, label: '3,45' }
      - { value: 2.78, label: '2,78' }
      - { value: 3.4, label: '3,4' }
      - { value: 0.05, label: '0,05' }
      - { value: 12.5, label: '12,5' }
      - { value: 4.7, label: '4,7' }
      - { value: 48, label: '48' }
      - { value: 6, label: '6' }
  - id: ruch
    label: Działanie
    type: choice
    value: 0
    options:
      - { value: 0, label: start }
      - { value: 1, label: '· 10' }
      - { value: 2, label: '· 100' }
      - { value: 3, label: '· 1000' }
      - { value: -1, label: ': 10' }
      - { value: -2, label: ': 100' }
      - { value: -3, label: ': 1000' }
steps:
  - title: Cena babeczki w tabeli
    text: '$3{,}45$ to $3$ jedności, $4$ dziesiąte i $5$ setnych. Każda cyfra stoi w swojej kolumnie, a przecinek – między jednościami a dziesiątymi.'
    focus: kolumny
    state: { liczba: 3.45, ruch: 0 }
  - title: · 10 – wszystko w lewo
    text: 'Każda część staje się 10 razy większa, więc każda cyfra przeskakuje o **jedną kolumnę w lewo**: $3{,}45 \cdot 10 = 34{,}5$. Przecinek nie drgnął.'
    focus: pas
    state: { liczba: 3.45, ruch: 1 }
  - title: · 100 – dwie kolumny
    text: 'Przy $\cdot 100$ cyfry jadą o **dwie kolumny w lewo**: $3{,}45 \cdot 100 = 345$ – tyle zarobią za 100 babeczek.'
    state: { liczba: 3.45, ruch: 2 }
  - title: ': 10 – w prawo'
    text: 'Dzielenie to ruch w drugą stronę – cyfry jadą **w prawo**: $3{,}45 : 10 = 0{,}345$. Puste jedności wypełnia zero.'
    focus: zera
    state: { liczba: 3.45, ruch: -1 }
  - title: Brakuje cyfr – 3,4 · 1000
    text: 'Cyfry jadą o trzy kolumny w lewo, a w dziesiątkach i jednościach robi się pusto. Wypełniamy je zerami: $3{,}4 \cdot 1000 = 3400$.'
    focus: zera
    state: { liczba: 3.4, ruch: 3 }
  - title: Zera z przodu – 0,05 · 1000
    text: 'Po przesunięciu przed piątką stoją dwa zera – są zbędne, skreślamy je. Puste jedności wypełnia zero: $0{,}05 \cdot 1000 = 50$.'
    state: { liczba: 0.05, ruch: 3 }
  - title: '4,7 : 100'
    text: 'Cyfry jadą o dwie kolumny w prawo. Przed nimi brakuje cyfr, więc dopisujemy zera: $4{,}7 : 100 = 0{,}047$.'
    focus: zera
    state: { liczba: 4.7, ruch: -2 }
  - title: Twoja kolej
    text: 'Wybierz liczbę $6$ i działanie $: 1000$. Ile zer trzeba dopisać? Sprawdź też wstążkę Leny i Antka: $12{,}5 : 10$.'
    state: { liczba: 6, ruch: 0 }
parts:
  - id: kolumny
    name: Kolumny rzędów
    text: 'Nad każdą kolumną jej wartość: $1000$, $100$, $10$, $1$, $0{,}1$… Kolumna na lewo jest 10 razy większa.'
  - id: przecinek
    name: Przecinek
    text: Stoi zawsze między jednościami a dziesiątymi. To cyfry zmieniają kolumny, nie przecinek.
  - id: liczba
    name: Liczba na starcie
    text: Liczba przed działaniem – dla porównania.
  - id: pas
    name: Pas z cyframi
    text: 'Przy $\cdot 10$ jedzie o jedną kolumnę w lewo, przy $: 10$ – o jedną w prawo. Liczba zer w $10$, $100$, $1000$ mówi, o ile kolumn.'
  - id: zera
    name: Dopisane zera
    text: 'Puste miejsca między cyframi a przecinkiem wypełniamy zerami – inaczej cyfry wróciłyby na złe miejsca.'
  - id: zapis
    name: Zapis rachunku
    text: Działanie i wynik oraz to, o ile kolumn i w którą stronę przesunęły się cyfry.
```

Co się więc dzieje, gdy mnożymy cenę jednej babeczki **$3{,}45$** przez **$10$**? Każda jej część staje się $10$ razy większa:
- $3$ jedności zamieniają się w $3$ dziesiątki ($30$),
- $4$ dziesiąte zamieniają się w $4$ jedności ($4$),
- $5$ setnych zamienia się w $5$ dziesiątych ($0{,}5$).

Razem dostajemy **$34{,}5$**! Tak naprawdę to **wszystkie cyfry przeskoczyły o jedną kolumnę w lewo** – a z perspektywy przecinka wygląda to dokładnie tak, jakby przecinek przesunął się o **1 miejsce w prawo**!

| działanie | setki | dziesiątki | jedności | , | dziesiąte | setne | wynik |
|---|---|---|---|---|---|---|---|
| liczba startowa | | | 3 | , | 4 | 5 | $3{,}45$ |
| $\cdot 10$ (cyfry o 1 w lewo) | | 3 | 4 | , | 5 | | $34{,}5$ |
| $\cdot 100$ (cyfry o 2 w lewo) | 3 | 4 | 5 | , | | | $345$ |
| $: 10$ (cyfry o 1 w prawo) | | | 0 | , | 3 | 45* | $0{,}345$ |

*(w ostatnim wierszu cyfra 4 trafia na setne, a cyfra 5 na tysięczne, więc $3{,}45 : 10 = 0{,}345$)*.

## Mnożenie przez 10, 100 i 1000 – w prawo!

Kiedy mnożysz ułamek dziesiętny przez $10$, $100$ lub $1000$, liczba musi się **powiększyć** (10 razy, 100 razy lub 1000 razy). Dlatego przesuwasz przecinek w **prawo** o tyle miejsc, ile zer ma liczba $10$, $100$ lub $1000$:

- przez **$10$** (1 zero) $\implies$ o **1 miejsce w prawo**: $2{,}78 \cdot 10 = 27{,}8$
- przez **$100$** (2 zera) $\implies$ o **2 miejsca w prawo**: $2{,}78 \cdot 100 = 278$
- przez **$1000$** (3 zera) $\implies$ o **3 miejsca w prawo**: $2{,}78 \cdot 1000 = 2780$

A co zrobić, gdy po przecinku **brakuje cyfr**? Pamiętasz, że na końcu ułamka dziesiętnego możesz dopisać dowolnie wiele zer!

```derivation
title: Przykład 1 – Gdy kończą się cyfry (3,4 · 1000)
intro: 'Mnożymy $3{,}4$ przez $1000$, więc przecinek musi przesunąć się o **$3$ miejsca w prawo**.'
steps:
  - label: 'Krok 1 – Dopisujemy zera pomocnicze na końcu'
    text: 'Po przecinku stoi tylko jedna cyfra ($4$), więc dopisujemy dwa zera – wartość liczby się nie zmienia.'
    eq: '3{,}4 = 3{,}400'
    op: 'Przesuwamy przecinek o $3$ miejsca w prawo'
    why: 'Liczba $1000$ ma $3$ zera, więc każda cyfra wędruje o trzy kolumny w lewo i liczba rośnie $1000$ razy.'
  - label: 'Krok 2 – Mnożymy przez $1000$'
    eq: '3{,}400 \cdot 1000 = 3400'
result: 'Otrzymujemy wynik **$3400$**.'
```

```derivation
title: Przykład 2 – Zera z przodu po mnożeniu (0,05 · 1000)
intro: 'Sprawdź jeszcze przykład, w którym na początku liczby stoją zera.'
steps:
  - label: 'Krok 1 – Dopisujemy jedno zero na końcu'
    text: 'Mamy tylko $2$ cyfry po przecinku, a potrzebujemy $3$ miejsc na przesunięcie.'
    eq: '0{,}05 = 0{,}050'
    op: 'Przesuwamy przecinek o $3$ miejsca w prawo'
    why: 'Mnożenie przez $1000$ przesuwa przecinek w prawo o tyle miejsc, ile zer ma $1000$.'
  - label: 'Krok 2 – Wykonujemy przesunięcie'
    eq: '0{,}050 \cdot 1000 = 0050'
    op: 'Skreślamy zbędne zera stojące z przodu'
    why: 'Zera przed pierwszą niezerową cyfrą liczby naturalnej nie zmieniają jej wartości.'
  - label: 'Krok 3 – Czysty zapis wyniku'
    eq: '0050 = 50'
result: 'Wynik mnożenia to **$50$**.'
```

## Dzielenie przez 10, 100 i 1000 – w lewo!

Dzielenie to działanie odwrotne do mnożenia – liczba staje się **mniejsza** (10, 100 lub 1000 razy). Każda cyfra spada do mniejszej kolumny w prawo, czyli **przecinek wędruje w lewo** o tyle miejsc, ile zer ma dzielnik!

- $12{,}5 : 10 = \mathbf{1{,}25}$ (każda girlanda Leny i Antka ma $1{,}25\text{ m}$!)
- $12{,}5 : 100 = \mathbf{0{,}125}$
- $48 : 10 = \mathbf{4{,}8}$ (pamiętaj o niewidzialnym przecinku na końcu liczby naturalnej: $48 = 48{,}0$!)

Co zrobić, gdy przy przesuwaniu w lewo **zabraknie cyfr z przodu**? Dopisz zera **przed** liczbą!

```derivation
title: 'Przykład 3 – Brakuje cyfr z przodu (4,7 : 100)'
intro: 'Dzielimy $4{,}7$ przez $100$, więc przecinek musi powędrować o **$2$ miejsca w lewo**.'
steps:
  - label: 'Krok 1 – Dopisujemy zapasowe zera z przodu'
    text: 'Przed czwórką nie ma żadnych cyfr, więc w myśli dopisujemy dwa zera przed liczbą.'
    eq: '4{,}7 = 004{,}7'
    op: 'Przesuwamy przecinek o $2$ miejsca w lewo'
    why: 'Dzielimy przez $100$ (dwa zera), więc wynik musi być $100$ razy mniejszy.'
  - label: 'Krok 2 – Wynik dzielenia'
    eq: '004{,}7 : 100 = 0{,}047'
    op: 'Sprawdzamy wynik mnożeniem przez $100$'
    why: 'Przesunięcie przecinka z powrotem o $2$ miejsca w prawo powinno dać liczbę wyjściową.'
  - label: 'Krok 3 – Szybkie sprawdzenie'
    eq: '0{,}047 \cdot 100 = 4{,}7'
result: 'Wynik dzielenia to **$0{,}047$**. Dokładnie tak samo dla liczby naturalnej $6$: zapisujemy ją jako $0006{,}0$ i po przesunięciu przecinka o $3$ miejsca w lewo dostajemy $6 : 1000 = \mathbf{0{,}006}$.'
```

```callout
kind: zapamietaj
title: 'Prosty kompas: prawo czy lewo?'
text: 'Nie wkuwaj kierunku na pamięć – użyj zdrowego rozsądku! Gdy **mnożysz** przez $10$, $100$ lub $1000$, wynik musi być **WIĘKSZY** (przecinek idzie w **prawo**). Gdy **dzielisz** przez $10$, $100$ lub $1000$, wynik musi być **MNIEJSZY** (przecinek idzie w **lewo**).'
```

```callout
kind: uwaga
title: Najczęstszy błąd – mnożenie przez 10 to NIE „dopisz zero”!
text: 'W liczbach naturalnych $7 \cdot 10 = 70$, więc łatwo z przyzwyczajenia dopisać zero na końcu ułamka i napisać $0{,}7 \cdot 10 = 0{,}70$. To błąd! Przecież $0{,}70$ to **tyle samo** co $0{,}7$, nic się nie powiększyło! W ułamkach dziesiętnych **przesuwamy przecinek**: $0{,}7 \cdot 10 = \mathbf{7}$.'
```

## Supermoc – błyskawiczna zamiana jednostek!

Teraz zamiana jednostek długości i masy staje się dziecinnie prosta, bo wszystkie metryczne przeliczniki to $10$, $100$ albo $1000$!

Zawsze zadaj jedno pytanie: **czy po zamianie sama liczba ma być większa, czy mniejsza?**
- Zamieniasz na **mniejszą jednostkę** (np. $\text{km} \to \text{m}$, $\text{kg} \to \text{g}$) $\implies$ mniejszych kawałków wyjdzie **więcej**, więc **mnożysz**!
  - $0{,}06\text{ t} = \mathbf{60\text{ kg}}$ (mnożymy przez $1000$)
  - $1{,}8\text{ cm} = \mathbf{18\text{ mm}}$ (mnożymy przez $10$)
- Zamieniasz na **większą jednostkę** (np. $\text{cm} \to \text{m}$, $\text{g} \to \text{kg}$) $\implies$ większych kawałków będzie **mniej**, więc **dzielisz**!
  - $45\text{ cm} = \mathbf{0{,}45\text{ m}}$ (dzielimy przez $100$)
  - $7\text{ mm} = \mathbf{0{,}7\text{ cm}}$ (dzielimy przez $10$)

```derivation
title: Przykłady – Zamiana jednostek krok po kroku
intro: 'Zobacz w dwóch kierunkach, jak przelicznik $1000$ zamienia kilometry na metry oraz gramy na kilogramy.'
steps:
  - label: 'Przykład A – Zamieniamy $2{,}35\text{ km}$ na metry'
    text: 'Jeden kilometr to $1000\text{ m}$ (mniejsza jednostka, więc mnożymy przez $1000$).'
    eq: '2{,}35\text{ km} = 2{,}35 \cdot 1000\text{ m}'
    op: 'Przesuwamy przecinek o $3$ miejsca w prawo (dopisujemy jedno zero)'
    why: 'Liczba $1000$ ma $3$ zera, a w $2{,}35$ po przecinku są tylko $2$ cyfry.'
  - eq: '2{,}35 \cdot 1000\text{ m} = 2350\text{ m}'
  - label: 'Przykład B – Zamieniamy $380\text{ g}$ na kilogramy'
    text: 'Jeden kilogram to $1000\text{ g}$ (większa jednostka, więc dzielimy przez $1000$).'
    eq: '380\text{ g} = 380 : 1000\text{ kg}'
    op: 'Przesuwamy przecinek o $3$ miejsca w lewo'
    why: 'Dzielenie przez $1000$ zmniejsza liczbę tysiąc razy.'
  - eq: '380 : 1000\text{ kg} = 0{,}380\text{ kg}'
    op: 'Skreślamy zbędne zero na końcu ułamka dziesiętnego'
    why: 'Zero na samym końcu po przecinku nie zmienia wartości liczby.'
  - eq: '0{,}380\text{ kg} = 0{,}38\text{ kg}'
result: 'Otrzymujemy **$2{,}35\text{ km} = 2350\text{ m}$** oraz **$380\text{ g} = 0{,}38\text{ kg}$**.'
```

## Twoja kolej

```match
title: 'Połącz działanie z poprawnym wynikiem'
pairs:
  - { left: '$0{,}45 \cdot 100$', right: '$45$' }
  - { left: '$0{,}45 \cdot 1000$', right: '$450$' }
  - { left: '$4{,}5 : 10$', right: '$0{,}45$' }
  - { left: '$4{,}5 : 100$', right: '$0{,}045$' }
  - { left: '$4{,}5 : 1000$', right: '$0{,}0045$' }
```

```order
title: 'Ułóż wyniki od najmniejszego do największego'
task: 'Oblicz w pamięci każde wyrażenie i ułóż je rosnąco.'
items:
  - '35 : 1000'
  - '3,5 : 10'
  - '0,035 · 100'
  - '0,35 · 100'
  - '3,5 · 100'
```

```reveal
title: 'Zadanie 1 – trening przesuwania przecinka'
prompt: 'Oblicz w pamięci: a) $6{,}2 \cdot 100$, b) $0{,}009 \cdot 1000$, c) $18{,}4 : 100$, d) $7 : 1000$.'
hint: 'Najpierw zdecyduj: czy wynik ma być większy (w prawo), czy mniejszy (w lewo), a potem policz zera.'
steps:
  - label: 'Podpunkt a) – Dopisujemy zero na końcu'
    eq: '6{,}2 = 6{,}20'
    op: 'Przesuwamy przecinek o $2$ miejsca w prawo'
    why: 'Mnożymy przez $100$ (dwa zera), więc wynik rośnie sto razy.'
  - eq: '6{,}20 \cdot 100 = 620'
  - label: 'Podpunkt b) – Przesuwamy przecinek o $3$ miejsca w prawo'
    text: 'W liczbie $0{,}009$ po przecinku stoją dokładnie $3$ cyfry, a zbędne zera z przodu skreślamy.'
    eq: '0{,}009 \cdot 1000 = 9'
  - label: 'Podpunkt c) – Przesuwamy przecinek o $2$ miejsca w lewo'
    text: 'Dzielimy przez $100$, więc przecinek wędruje przed jedynkę i dopisujemy zero całości.'
    eq: '18{,}4 : 100 = 0{,}184'
  - label: 'Podpunkt d) – Dopisujemy zera z przodu liczby $7$'
    eq: '7 = 0007{,}0'
    op: 'Przesuwamy przecinek o $3$ miejsca w lewo'
    why: 'Dzielenie przez $1000$ zmniejsza liczbę tysiąc razy (trzy miejsca w lewo).'
  - eq: '0007{,}0 : 1000 = 0{,}007'
result: 'Wyniki: a) **$620$**, b) **$9$**, c) **$0{,}184$**, d) **$0{,}007$**.'
```

```reveal
title: 'Zadanie 2 – jaka liczba ukryła się w kwadraciku?'
prompt: 'Wpisz brakujące działanie ($\cdot 10$, $\cdot 100$, $\cdot 1000$, $: 10$, $: 100$ albo $: 1000$): a) $0{,}24 \;\square\; = 240$, b) $53{,}6 \;\square\; = 0{,}536$, c) $8{,}1 \;\square\; = 81$, d) $9 \;\square\; = 0{,}009$.'
hint: 'Policz, o ile miejsc i w którą stronę przesunął się przecinek!'
steps:
  - label: 'Podpunkt a) – Liczba wzrosła (przecinek poszedł o $3$ miejsca w prawo)'
    eq: '0{,}24 \cdot 1000 = 240'
  - label: 'Podpunkt b) – Liczba zmalała (przecinek poszedł o $2$ miejsca w lewo)'
    eq: '53{,}6 : 100 = 0{,}536'
  - label: 'Podpunkt c) – Liczba wzrosła (przecinek poszedł o $1$ miejsce w prawo)'
    eq: '8{,}1 \cdot 10 = 81'
  - label: 'Podpunkt d) – Z liczby $9{,}0$ powstało $0{,}009$ (o $3$ miejsca w lewo)'
    eq: '9 : 1000 = 0{,}009'
result: 'Brakujące działania to: a) **$\cdot 1000$**, b) **$: 100$**, c) **$\cdot 10$**, d) **$: 1000$**.'
```

```reveal
title: 'Zadanie 3 – kiermasz i zamiana jednostek'
prompt: 'Na kiermaszu Lena i Antek rozdzielili $7{,}5\text{ kg}$ domowych ciastek do $100$ jednakowych torebek. Ile kilogramów waży jedna torebka? A ile to jest gramów?'
hint: 'Podziel $7{,}5\text{ kg}$ przez $100$, a potem zamień kilogramy na gramy, mnożąc przez $1000$!'
steps:
  - label: 'Krok 1 – Masa jednej torebki w kilogramach'
    text: 'Dzielimy $7{,}5\text{ kg}$ równo na $100$ torebek (przecinek o $2$ miejsca w lewo).'
    eq: '7{,}5\text{ kg} : 100 = 0{,}075\text{ kg}'
    op: 'Zamieniamy kilogramy na gramy (mnożymy przez $1000$)'
    why: 'Jeden kilogram to $1000$ gramów, więc przy zamianie na mniejszą jednostkę przesuwamy przecinek o $3$ miejsca w prawo.'
  - label: 'Krok 2 – Masa jednej torebki w gramach'
    eq: '0{,}075 \cdot 1000\text{ g} = 75\text{ g}'
    note: 'Można też od razu zamienić $7{,}5\text{ kg} = 7500\text{ g}$ i podzielić $7500 : 100 = 75\text{ g}$!'
result: 'Jedna torebka waży **$0{,}075\text{ kg}$**, czyli **$75\text{ g}$**.'
```

## Sprawdź się

```quiz
title: 'Mnożenie i dzielenie przez 10, 100 i 1000 – pięć pytań'
questions:
  - question: 'Ile to jest $0{,}8 \cdot 10$?'
    options:
      - text: '$8$'
        correct: true
      - text: '$0{,}80$'
        feedback: 'Uwaga na pułapkę! $0{,}80$ to dokładnie tyle samo co $0{,}8$. Mnożąc przez $10$, przesuwamy przecinek o 1 miejsce w prawo.'
      - text: '$80$'
        feedback: '$80$ to wynik mnożenia $0{,}8 \cdot 100$.'
      - text: '$0{,}08$'
        feedback: '$0{,}08$ to wynik dzielenia $0{,}8 : 10$.'
    explanation: 'Dziesięć razy po osiem dziesiątych to osiem całych: $0{,}8 \cdot 10 = 8$.'
  - question: 'Ile wynosi wynik działania $2{,}6 \cdot 1000$?'
    options:
      - text: '$2600$'
        correct: true
      - text: '$260$'
        feedback: 'Przesunięto przecinek tylko o 2 miejsca zamiast o 3.'
      - text: '$26\,000$'
        feedback: 'Przesunięcie o 1 miejsce daje $26$, więc zostają jeszcze tylko 2 zera do dopisania!'
      - text: '$0{,}0026$'
    explanation: |
      Dopisujemy dwa zera pomocnicze na końcu:

      $$
      2{,}6 = 2{,}600
      $$

      Przesuwamy przecinek o $3$ miejsca w prawo:

      $$
      2{,}600 \cdot 1000 = 2600
      $$
  - question: 'Ile wynosi wynik działania $5{,}3 : 100$?'
    options:
      - text: '$0{,}053$'
        correct: true
      - text: '$0{,}53$'
        feedback: '$0{,}53$ to wynik dzielenia przez $10$, a my dzielimy przez $100$ (2 miejsca w lewo).'
      - text: '$530$'
        feedback: 'Dzielenie zmniejsza liczbę – nie zwiększa!'
      - text: '$0{,}0053$'
    explanation: |
      Dopisujemy zera pomocnicze z przodu:

      $$
      5{,}3 = 005{,}3
      $$

      Przesuwamy przecinek o $2$ miejsca w lewo:

      $$
      005{,}3 : 100 = 0{,}053
      $$
  - question: 'Ile metrów ma trasa o długości $0{,}45\text{ km}$?'
    options:
      - text: '$450\text{ m}$'
        correct: true
      - text: '$45\text{ m}$'
        feedback: '$1\text{ km} = 1000\text{ m}$, więc mnożymy przez $1000$, a nie przez $100$!'
      - text: '$4500\text{ m}$'
      - text: '$0{,}00045\text{ m}$'
    explanation: |
      Ponieważ $1\text{ km} = 1000\text{ m}$, mnożymy przez $1000$:

      $$
      0{,}45\text{ km} = 0{,}45 \cdot 1000\text{ m}
      $$

      Przesuwamy przecinek o $3$ miejsca w prawo (dopisując zero na końcu):

      $$
      0{,}45 \cdot 1000\text{ m} = 450\text{ m}
      $$
  - question: 'Zaznacz wszystkie równości **prawdziwe**.'
    multiple: true
    options:
      - text: '$3{,}07 \cdot 100 = 307$'
        correct: true
      - text: '$14 : 100 = 0{,}14$'
        correct: true
      - text: '$0{,}05\text{ t} = 50\text{ kg}$'
        correct: true
      - text: '$4{,}2 \cdot 10 = 4{,}20$'
        feedback: '$4{,}2 \cdot 10 = 42$, natomiast $4{,}20 = 4{,}2$.'
      - text: '$60\text{ cm} = 6\text{ m}$'
        feedback: '$1\text{ m} = 100\text{ cm}$, więc dzielimy przez $100$: $60 : 100 = 0{,}6\text{ m}$.'
```

## Podsumowanie

- Mnożąc ułamek dziesiętny przez $10$, $100$ lub $1000$, przesuwamy przecinek o $1$, $2$ lub $3$ miejsca **w prawo** (wynik staje się większy). Brakujące cyfry na końcu uzupełniamy zerami.
- Dzieląc ułamek dziesiętny przez $10$, $100$ lub $1000$, przesuwamy przecinek o $1$, $2$ lub $3$ miejsca **w lewo** (wynik staje się mniejszy). Brakujące cyfry na początku uzupełniamy zerami.
- Przesuwanie przecinka to efekt działania układu dziesiętnego, w którym każdy sąsiedni rząd jest 10 razy większy lub mniejszy.
- Te zasady pozwalają błyskawicznie zamieniać jednostki długości i masy ($\text{km}$, $\text{m}$, $\text{cm}$, $\text{mm}$, $\text{t}$, $\text{kg}$, $\text{dag}$, $\text{g}$).
