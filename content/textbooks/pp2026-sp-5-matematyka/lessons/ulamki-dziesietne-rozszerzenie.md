---
title: 'Tysięczne, oś liczbowa i wyrażenia dwumianowane'
requirements: ["kl4-6.1.21", "kl4-6.1.26", "kl4-6.2.10"]
minutes: 45
status: szkic
goals:
  - odczytasz i zapiszesz ułamki dziesiętne z częściami tysięcznymi,
  - zaznaczysz i porównasz ułamki dziesiętne na osi liczbowej,
  - porównasz ułamki o różnej liczbie cyfr po przecinku,
  - zamienisz wyrażenia dwumianowane z kilometrami, kilogramami i milimetrami na ułamki dziesiętne i odwrotnie.
keywords: [części tysięczne, oś liczbowa, porównywanie ułamków dziesiętnych, wyrażenia dwumianowane, kilometry i metry, kilogramy i gramy]
---

## Waga kuchenna i zegarek sportowy

Maja i Kacper pieką domowe bajgle. Na ekranie elektronicznej wagi kuchennej ustawionej na kilogramy pojawia się napis **$0{,}075\text{ kg}$** – tyle waży mała miseczka z ziarnem sezamu. Chwilę później tata sprawdza na zegarku sportowym długość porannego biegu: **$4{,}205\text{ km}$**.

Z klasy czwartej znasz już **części dziesiąte** (pierwsze miejsce po przecinku) i **części setne** (drugie miejsce po przecinku). Ale w obu tych zapisach po przecinku stoją aż **trzy cyfry**! Co oznacza ta trzecia pozycja?

## Lupa dziesięciokrotna – witamy części tysięczne!

System dziesiętny działa jak niezwykła lupa, która za każdym razem dzieli kawałek na **10 równych części**:

- Całość ($1$) dzielimy na 10 części – dostajemy **część dziesiątą**: $\frac{1}{10} = 0{,}1$.
- Jedną dziesiątą dzielimy na 10 części – dostajemy **część setną**: $\frac{1}{100} = 0{,}01$.
- Jedną setną dzielimy jeszcze raz na 10 części – dostajemy **część tysięczną**: $\frac{1}{1000} = 0{,}001$!

Wyobraź sobie metr krawiecki o długości $1\text{ m}$. Dziesiąta część metra to decymetr ($0{,}1\text{ m}$), setna część metra to centymetr ($0{,}01\text{ m}$), a tysięczna część metra to **milimetr** ($0{,}001\text{ m}$)! A gdybyśmy podzielili jedną tysięczną na kolejne 10 części, otrzymalibyśmy **część dziesięciotysięczną** ($\frac{1}{10\,000} = 0{,}0001$).

```callout
kind: definicja
title: Części tysięczne i tabela rzędów
text: 'Trzecia cyfra po przecinku oznacza **części tysięczne** ($\frac{1}{1000}$). Aby przeczytać ułamek dziesiętny, najpierw czytamy liczbę przed przecinkiem (całości), potem liczbę za przecinkiem, a na końcu dodajemy nazwę **ostatniego rzędu** – dla trzech cyfr po przecinku są to **tysięczne**.'
```

Zobacz, jak w tabeli rzędów mieszczą się liczby $4{,}205$ oraz $0{,}075$:

| liczba | jedności | , | dziesiąte ($\frac{1}{10}$) | setne ($\frac{1}{100}$) | tysięczne ($\frac{1}{1000}$) | jak czytamy? |
|---|---|---|---|---|---|---|
| $4{,}205$ | 4 | , | 2 | 0 | 5 | cztery całe i dwieście pięć tysięcznych |
| $0{,}075$ | 0 | , | 0 | 7 | 5 | siedemdziesiąt pięć tysięcznych |
| $3{,}008$ | 3 | , | 0 | 0 | 8 | trzy całe i osiem tysięcznych |
| $0{,}400$ | 0 | , | 4 | 0 | 0 | czterysta tysięcznych, czyli po prostu $0{,}4$ |

Zwróć uwagę na ostatni wiersz! Dopisywanie lub skreślanie **zer na samym końcu po przecinku** nadal nie zmienia wartości liczby:

$$
0{,}4 = 0{,}40 = 0{,}400
$$

Bo $\frac{4}{10} = \frac{40}{100} = \frac{400}{1000}$. Natomiast zera stojącego **w środku** liczby (jak w $4{,}205$ albo $3{,}008$) nigdy nie wolno usuwać, bo ono trzyma kolejne cyfry na ich właściwym miejscu!

## Oś liczbowa z trzema przybliżeniami

Na osi liczbowej większa liczba zawsze leży **bardziej na prawo**. Jak jednak znaleźć dokładny adres liczby z częściami tysięcznymi, na przykład **$0{,}375$**?

```scene
model: matematyka/lupa-tysiecznych
title: 'Potrójna lupa – gdzie leży 0,375?'
caption: Przeciągnij zielony punkt na dowolnej osi albo przesuń suwak. Każda lupa bierze jeden odcinek i dzieli go na 10 równych części.
height: 470
params: { t: 375, poziom: 3 }
controls:
  - { id: t, label: 'Liczba 0,… (w tysięcznych)', type: slider, min: 0, max: 999, step: 1, value: 375 }
  - id: poziom
    label: Osie
    type: choice
    value: 3
    options: [{ value: 1, label: dziesiąte }, { value: 2, label: '+ setne' }, { value: 3, label: '+ tysięczne' }]
steps:
  - title: Jedność na 10 części
    text: 'Odcinek od $0$ do $1$ dzielimy na 10 równych części – każda to **jedna dziesiąta**. Liczba $0{,}375$ leży między $0{,}3$ a $0{,}4$.'
    focus: os-dziesiatych
    state: { t: 375, poziom: 1 }
  - title: Pierwsza lupa – setne
    text: 'Lupa rozciąga odcinek od $0{,}3$ do $0{,}4$ na całą szerokość i znów dzieli go na 10 części. To **setne**: $0{,}375$ leży między $0{,}37$ a $0{,}38$.'
    focus: os-setnych
    state: { t: 375, poziom: 2 }
  - title: Druga lupa – tysięczne
    text: 'Odcinek od $0{,}370$ do $0{,}380$ dzielimy jeszcze raz na 10. Każda działka to **jedna tysięczna**, a $0{,}375$ to piąta kreska – dokładnie w połowie.'
    focus: os-tysiecznych
    state: { t: 375, poziom: 3 }
  - title: Miseczka z sezamem – 0,075 kg
    text: 'Liczba $0{,}075$ ma $0$ dziesiątych – leży w pierwszej działce górnej osi. Dopiero lupy pokazują jej $7$ setnych i $5$ tysięcznych.'
    state: { t: 75, poziom: 3 }
  - title: 0,4 = 0,40 = 0,400
    text: 'Pod osiami czytasz: $4$ dziesiąte, $40$ setnych, $400$ tysięcznych. To wciąż **ten sam punkt** – zera dopisane na końcu niczego nie przesuwają.'
    state: { t: 400, poziom: 3 }
  - title: Twoja kolej
    text: 'Przeciągnij punkt i znajdź $0{,}625$. Najpierw dziesiąte na górnej osi, potem setne, na końcu tysięczne na dolnej.'
    state: { t: 600, poziom: 3 }
parts:
  - id: os-dziesiatych
    name: Oś z dziesiątymi
    text: 'Jedność podzielona na 10 równych części. Jedna działka to $0{,}1$.'
  - id: lupa
    name: Lupa
    text: 'Bierze jedną działkę i rozciąga ją na całą szerokość następnej osi. Każde powiększenie dzieli działkę znowu na 10.'
  - id: os-setnych
    name: Oś z setnymi
    text: 'Jedna dziesiąta podzielona na 10 części. Jedna działka to $0{,}01$.'
  - id: os-tysiecznych
    name: Oś z tysięcznymi
    text: 'Jedna setna podzielona na 10 części. Jedna działka to $0{,}001$ – jak milimetr w metrze.'
  - id: punkt
    name: Punkt
    text: 'Ta sama liczba na wszystkich osiach. Możesz go przeciągać na każdej z nich.'
  - id: odczyt
    name: Rozkład na rzędy
    text: 'Liczba rozpisana na dziesiąte, setne i tysięczne, np. $0{,}375$ = 3 dziesiąte + 7 setnych + 5 tysięcznych.'
```

```steps
title: 'Potrójna lupa na osi – szukamy liczby 0,375'
steps:
  - icon: 🔍
    text: '**Krok 1 (dziesiąte)**: dzielimy odcinek od $0$ do $1$ na 10 równych części. Nasza liczba $0{,}375$ zaczyna się od $0{,}3\ldots$, więc leży między **$0{,}3$ a $0{,}4$**.'
  - icon: 🔎
    text: '**Krok 2 (setne)**: bierzemy lupę i powiększamy odcinek od $0{,}3$ do $0{,}4$ (czyli od $0{,}30$ do $0{,}40$) na 10 części. Liczba $0{,}375$ ma $7$ setnych, więc siedzi między **$0{,}37$ a $0{,}38$**.'
  - icon: 🎯
    text: '**Krok 3 (tysięczne)**: powiększamy odcinek od $0{,}370$ do $0{,}380$ na 10 części. Piąta kreska w środku to dokładnie **$0{,}375$** – leży w samej połowie między $0{,}37$ a $0{,}38$!'
  - icon: 💡
    text: '**Ciekawy skrót**: gdyby podzielić odcinek od $0$ do $1$ na **8 równych części**, to każda działka wynosiłaby dokładnie $\frac{1}{8} = \mathbf{0{,}125}$! Wtedy trzy takie działki to od razu $0{,}375$, a pięć działek to $0{,}625$!'
done: Rozumiem!
```

Sprawdź to od razu na interaktywnych osiach liczbowych!

```numberline
title: 'Oś z dziesiątymi – zaznacz 2,4'
task: 'Każda mała działka między kolejnymi liczbami całkowitymi ma długość $0{,}1$. Zaznacz na osi liczbę $2{,}4$.'
min: 1
max: 3
subdivisions: 10
target: 2.4
tolerance: 0.01
```

A teraz oś podzielona na **8 równych działek** między $0$ a $1$. Ponieważ $1 : 8 = 0{,}125$, kolejne kreski oznaczają: $0$, $0{,}125$, $0{,}25$, $0{,}375$, $0{,}5$, $0{,}625$, $0{,}75$, $0{,}875$ oraz $1$!

```numberline
title: 'Oś z tysięcznymi – zaznacz 0,625'
task: 'Jedna działka na tej osi wynosi $\frac{1}{8} = 0{,}125$. Policz, która to kreska, i zaznacz na osi liczbę $0{,}625$!'
min: 0
max: 1
subdivisions: 8
target: 0.625
tolerance: 0.005
```

## Porównywanie ułamków – dlaczego 0,4 wygrywa z 0,399?

Kacper porównywał dwie liczby: **$0{,}4$** i **$0{,}399$**. Na pierwszy rzut oka $399$ wygląda na dużo większe niż $4$. To jedna z najbardziej zdradliwych pułapek w całej matematyce!

```scene
model: matematyka/lupa-tysiecznych
title: 'Która liczba leży dalej na prawo?'
caption: Zielony punkt to pierwsza liczba, fioletowy znacznik – druga. Przeciągnij zielony punkt albo zmień suwaki i patrz, kiedy zmienia się znak.
height: 470
params: { t: 399, b: 400, poziom: 3 }
controls:
  - { id: t, label: 'Zielona: 0,… (w tysięcznych)', type: slider, min: 0, max: 999, step: 1, value: 399 }
  - { id: b, label: 'Fioletowa: 0,… (w tysięcznych)', type: slider, min: 0, max: 999, step: 1, value: 400 }
steps:
  - title: 0,399 czy 0,4?
    text: 'Na górnej osi oba znaczniki prawie się pokrywają. Ale $0{,}399$ leży tuż **przed** kreską $0{,}4$ – w działce od $0{,}3$ do $0{,}4$.'
    state: { t: 399, b: 400 }
  - title: Lupa rozstrzyga
    text: 'Na dolnej osi $0{,}4 = 0{,}400$ stoi na samym końcu, a $0{,}399$ o jedną kreskę wcześniej. Brakuje mu jednej tysięcznej: $0{,}399 < 0{,}4$.'
    state: { t: 399, b: 400 }
  - title: 0,125 czy 0,2?
    text: '$125$ wygląda na więcej niż $2$, ale wyrównaj zerami: $0{,}2 = 0{,}200$. Na górnej osi $0{,}125$ leży między $0{,}1$ a $0{,}2$, więc $0{,}125 < 0{,}2$.'
    state: { t: 125, b: 200 }
  - title: Najpierw dziesiąte
    text: 'W $0{,}089$ jest $0$ dziesiątych, w $0{,}45$ – aż $4$. Już górna oś rozstrzyga: $0{,}089 < 0{,}45$.'
    state: { t: 89, b: 450 }
  - title: Twoja kolej
    text: 'Fioletowy znacznik to $0{,}405$. Przeciągnij zielony punkt tak, żeby leżał między $0{,}4$ a $0{,}405$.'
    state: { t: 300, b: 405 }
parts:
  - id: punkt
    name: Pierwsza liczba
    text: Zielony punkt. Przeciągnij go na dowolnej osi.
  - id: porownanie
    name: Druga liczba
    text: 'Fioletowy znacznik. Gdy nie mieści się na powiększonej osi, strzałka pokazuje, w którą stronę leży.'
  - id: os-dziesiatych
    name: Oś z dziesiątymi
    text: Porównanie zaczynamy od dziesiątych – tak jak od pierwszej cyfry po przecinku.
  - id: os-tysiecznych
    name: Oś z tysięcznymi
    text: Najdokładniejsza lupa. Tu widać różnicę nawet jednej tysięcznej.
  - id: odczyt
    name: Wyrównanie zerami
    text: 'Obie liczby zapisane z trzema cyframi po przecinku – teraz porównujesz zwykłe liczby tysięcznych.'
```

Żeby nigdy nie dać się nabrać, zastosuj **zasadę wyrównywania zerami**:
1. Najpierw porównaj **całości** (część przed przecinkiem). Kto ma więcej całości, od razu wygrywa ($2{,}01 > 1{,}999$).
2. Jeśli całości są równe, **dopisz zera na końcu**, żeby obie liczby miały tyle samo cyfr po przecinku!
3. Porównaj liczby stojące po przecinku:

$$
0{,}4 = 0{,}400 \qquad \text{oraz} \qquad 0{,}399
$$

Teraz wszystko widać jak na dłoni: $400$ tysięcznych to więcej niż $399$ tysięcznych, więc **$0{,}4 > 0{,}399$**! Można też sprawdzać cyfra po cyfrze od lewej – już w rzędzie części dziesiątych $4 > 3$ rozstrzyga pojedynek.

```order
title: 'Od najmniejszej do największej'
task: 'Dopisz w myślach zera do trzech miejsc po przecinku i ułóż liczby rosnąco.'
items:
  - '0,089'
  - '0,4'
  - '0,405'
  - '0,45'
  - '0,451'
```

## Wyrażenia dwumianowane z tysięcznymi

W życiu codziennym rzadko mówimy „dwa kilometry i czterdzieści pięć metrów” w rachunkach – wolimy zapisać to jedną liczbą w kilometrach. Kluczowe pytanie brzmi zawsze: **ile mniejszych jednostek mieści się w jednej większej?**

| jednostki | przelicznik | ile miejsc po przecinku? | przykład poprawny | częsta pułapka! |
|---|---|---|---|---|
| $\text{cm}$ i $\text{mm}$ | $1\text{ cm} = 10\text{ mm}$ | **1 miejsce** | $6\text{ cm } 3\text{ mm} = 6{,}3\text{ cm}$ | |
| $\text{zł}$ i $\text{gr}$ | $1\text{ zł} = 100\text{ gr}$ | **2 miejsca** | $5\text{ zł } 8\text{ gr} = 5{,}08\text{ zł}$ | NIE $5{,}8\text{ zł}$! |
| $\text{m}$ i $\text{cm}$ | $1\text{ m} = 100\text{ cm}$ | **2 miejsca** | $2\text{ m } 4\text{ cm} = 2{,}04\text{ m}$ | NIE $2{,}4\text{ m}$! |
| $\text{kg}$ i $\text{dag}$ | $1\text{ kg} = 100\text{ dag}$ | **2 miejsca** | $3\text{ kg } 7\text{ dag} = 3{,}07\text{ kg}$ | NIE $3{,}7\text{ kg}$! |
| $\text{km}$ i $\text{m}$ | $1\text{ km} = 1000\text{ m}$ | **3 miejsca** | $2\text{ km } 45\text{ m} = 2{,}045\text{ km}$ | NIE $2{,}45\text{ km}$! |
| $\text{kg}$ i $\text{g}$ | $1\text{ kg} = 1000\text{ g}$ | **3 miejsca** | $1\text{ kg } 8\text{ g} = 1{,}008\text{ kg}$ | NIE $1{,}8\text{ kg}$ ani $1{,}08\text{ kg}$! |
| $\text{t}$ i $\text{kg}$ | $1\text{ t} = 1000\text{ kg}$ | **3 miejsca** | $4\text{ t } 60\text{ kg} = 4{,}060\text{ t} = 4{,}06\text{ t}$ | NIE $4{,}6\text{ t}$! |

```callout
kind: uwaga
title: Liczba zer w przeliczniku = liczba „szufladek” po przecinku!
text: 'Skoro $1\text{ km} = 1000\text{ m}$ (trzy zera!), to metry mają po przecinku **trzy szufladki**: $\_,\_ \_ \_\text{ km}$. Wpisujesz liczbę metrów od końca, a puste szufladki z przodu wypełniasz zerami! Dlatego $2\text{ km } 45\text{ m} = \mathbf{2{,}045\text{ km}}$, a $2\text{ km } 450\text{ m} = 2{,}450\text{ km} = \mathbf{2{,}45\text{ km}}$.'
```

To samo działa w drugą stronę! Gdy zamieniasz ułamek dziesiętny na wyrażenie dwumianowane (albo odwrotnie), najpierw uzupełnij „szufladki” zerami do liczby zer w przeliczniku.

```derivation
title: 'Przykłady – Zamiana wyrażeń dwumianowanych w obie strony'
intro: 'Zobacz krok po kroku, jak działają trzy „szufladki” przy zamianie kilometrów i metrów oraz kilogramów i gramów.'
steps:
  - label: 'Przykład 1 – Zapis w kilometrach ($1\text{ km} = 1000\text{ m}$)'
    eq: '2\text{ km } 450\text{ m}'
    op: 'Wpisujemy $450\text{ m}$ do trzech szufladek po przecinku'
    why: 'W kilometrze jest $1000$ metrów (trzy zera), więc metry zajmują dokładnie trzy miejsca po przecinku.'
  - eq: '2{,}450\text{ km}'
    op: 'Skreślamy końcowe zero po przecinku'
    why: 'Zera na samym końcu po przecinku nie zmieniają wartości liczby.'
  - eq: '2{,}45\text{ km}'
  - label: 'Przykład 2 – Zamiana kilogramów na kilogramy i gramy ($1\text{ kg} = 1000\text{ g}$)'
    eq: '3{,}2\text{ kg}'
    op: 'Dopisujemy zera, aby mieć trzy miejsca po przecinku'
    why: 'Kilogram ma $1000$ gramów, więc potrzebujemy trzech cyfr po przecinku, żeby odczytać liczbę gramów.'
  - eq: '3{,}200\text{ kg}'
    op: 'Odczytujemy całości jako kilogramy, a trzy cyfry po przecinku jako gramy'
    why: 'Dzięki dopisaniu zer od razu widać, że to $200\text{ g}$, a nie $2\text{ g}$!'
  - eq: '3\text{ kg } 200\text{ g}'
result: 'Pamiętaj: zawsze wyrównaj liczbę miejsc po przecinku do liczby zer w przeliczniku ($3{,}2\text{ kg} = 3\text{ kg } 200\text{ g}$, a NIE $3\text{ kg } 2\text{ g}$!).'
```

## Twoja kolej

```match
title: 'Połącz wyrażenie dwumianowane z równym ułamkiem dziesiętnym'
pairs:
  - { left: '$4\text{ km } 7\text{ m}$', right: '$4{,}007\text{ km}$' }
  - { left: '$4\text{ km } 70\text{ m}$', right: '$4{,}07\text{ km}$' }
  - { left: '$4\text{ km } 700\text{ m}$', right: '$4{,}7\text{ km}$' }
  - { left: '$2\text{ kg } 35\text{ g}$', right: '$2{,}035\text{ kg}$' }
  - { left: '$2\text{ kg } 35\text{ dag}$', right: '$2{,}35\text{ kg}$' }
```

```reveal
title: 'Zadanie 1 – zapisywanie i czytanie tysięcznych'
prompt: 'Zapisz za pomocą cyfr następujące liczby: a) zero całych i dwanaście tysięcznych, b) siedem całych i trzy tysięczne, c) dwadzieścia całych i czterysta pięć tysięcznych.'
hint: 'Dla tysięcznych zawsze przygotuj trzy szufladki po przecinku i wpisuj liczbę od prawej strony.'
answer: |
  - a) **$0{,}012$** – liczba $12$ zajmuje dwie ostatnie szufladki, więc pierwsza cyfra po przecinku to $0$.
  - b) **$7{,}003$** – trójka trafia do ostatniej szufladki, a dwa puste miejsca przed nią wypełniamy zerami.
  - c) **$20{,}405$** – cztery setki, zero dziesiątek i pięć jedności zajmują wszystkie trzy szufladki po przecinku.
```

```reveal
title: 'Zadanie 2 – liczba dokładnie pośrodku'
prompt: 'Podaj dwie różne liczby, które leżą na osi liczbowej między $1{,}42$ a $1{,}43$. Która liczba leży dokładnie w połowie między nimi?'
hint: 'Dopisz zera na trzecim miejscu po przecinku: $1{,}42 = 1{,}420$ oraz $1{,}43 = 1{,}430$.'
steps:
  - label: 'Krok 1 – Dopisujemy zera do tysięcznych'
    text: 'Zapisujemy oba końce przedziału z trzema cyframi po przecinku:'
    eq: '1{,}42 = 1{,}420 \qquad \text{oraz} \qquad 1{,}43 = 1{,}430'
    op: 'Wypisujemy przykładowe liczby między $1{,}420$ a $1{,}430$'
    why: 'Między $420$ a $430$ tysięcznymi mieści się dziewięć kolejnych tysięcznych (a przy większej liczbie cyfr – nieskończenie wiele!).'
  - label: 'Krok 2 – Przykładowe liczby pomiędzy nimi'
    eq: '1{,}420 < 1{,}421 < 1{,}425 < 1{,}429 < 1{,}430'
    op: 'Wskazujemy liczbę leżącą dokładnie w połowie'
    why: 'W połowie między $420$ a $430$ leży liczba $425$, czyli piąta kreska na osi tysięcznych.'
  - label: 'Krok 3 – Środek odcinka'
    eq: '1{,}425'
result: 'Między $1{,}42$ a $1{,}43$ leżą np. **$1{,}421$** i **$1{,}427$**, a dokładnie w połowie stoi liczba **$1{,}425$**.'
```

```reveal
title: 'Zadanie 3 – zamiana w obie strony'
prompt: 'Zamień: a) $5\text{ t } 80\text{ kg}$ na tony, b) $3\text{ m } 9\text{ mm}$ na metry, c) $1{,}6\text{ kg}$ na kilogramy i gramy, d) $0{,}05\text{ km}$ na metry.'
hint: 'Pamiętaj o trzech miejscach po przecinku dla ton, kilometrów, kilogramów (z gramami) oraz metrów (z milimetrami).'
steps:
  - label: 'Podpunkt a) – Tony i kilogramy ($1\text{ t} = 1000\text{ kg}$)'
    eq: '5\text{ t } 80\text{ kg}'
    op: 'Wpisujemy $80$ do trzech szufladek po przecinku (z zerem z przodu)'
    why: 'Tona ma $1000$ kilogramów, więc rezerwujemy trzy miejsca po przecinku.'
  - eq: '5{,}080\text{ t}'
    op: 'Skreślamy końcowe zero po przecinku'
    why: 'Końcowe zero nie zmienia wartości ułamka dziesiętnego.'
  - eq: '5{,}08\text{ t}'
  - label: 'Podpunkt b) – Metry i milimetry ($1\text{ m} = 1000\text{ mm}$)'
    eq: '3\text{ m } 9\text{ mm}'
    op: 'Wpisujemy $9$ na trzecie miejsce po przecinku i uzupełniamy zerami'
    why: 'Metr ma $1000$ milimetrów, więc potrzebujemy dwóch zer przed dziewiątką.'
  - eq: '3{,}009\text{ m}'
  - label: 'Podpunkt c) – Kilogramy na kilogramy i gramy ($1\text{ kg} = 1000\text{ g}$)'
    eq: '1{,}6\text{ kg}'
    op: 'Dopisujemy zera do trzech miejsc po przecinku'
    why: 'Dzięki trzem szufladkom od razu odczytujemy liczbę gramów.'
  - eq: '1{,}600\text{ kg}'
    op: 'Odczytujemy całości i gramy'
    why: 'Mamy $1$ cały kilogram i $600$ tysięcznych kilograma, czyli $600\text{ g}$.'
  - eq: '1\text{ kg } 600\text{ g}'
  - label: 'Podpunkt d) – Kilometry na metry ($1\text{ km} = 1000\text{ m}$)'
    eq: '0{,}05\text{ km}'
    op: 'Dopisujemy zero na trzecim miejscu po przecinku'
    why: 'Trzy miejsca po przecinku w kilometrach pokazują wprost liczbę metrów.'
  - eq: '0{,}050\text{ km}'
    op: 'Odczytujemy liczbę metrów'
    why: 'Pięćdziesiąt tysięcznych kilometra to dokładnie $50\text{ m}$.'
  - eq: '50\text{ m}'
result: 'Wyniki: a) **$5{,}08\text{ t}$**, b) **$3{,}009\text{ m}$**, c) **$1\text{ kg } 600\text{ g}$**, d) **$50\text{ m}$**.'
```

## Sprawdź się

```quiz
title: 'Tysięczne, oś i jednostki – pięć pytań'
questions:
  - question: 'Jaką liczbą jest zapis „sześć całych i czterdzieści pięć tysięcznych”?'
    options:
      - text: '$6{,}045$'
        correct: true
      - text: '$6{,}45$'
        feedback: '$6{,}45$ to sześć całych i czterdzieści pięć setnych (czyli czterysta pięćdziesiąt tysięcznych).'
      - text: '$6{,}405$'
        feedback: '$6{,}405$ to sześć całych i czterysta pięć tysięcznych.'
      - text: '$6{,}0045$'
    explanation: 'Tysięczne zajmują trzy miejsca po przecinku: $6\frac{45}{1000} = 6{,}045$.'
  - question: 'Która z poniższych liczb jest **największa**?'
    options:
      - text: '$0{,}5$'
        correct: true
      - text: '$0{,}499$'
        feedback: 'Dopisz zera: $0{,}5 = 0{,}500$, a $500$ tysięcznych to więcej niż $499$ tysięcznych!'
      - text: '$0{,}099$'
      - text: '$0{,}485$'
    explanation: |
      Wyrównujemy wszystkie liczby do trzech miejsc po przecinku:

      $$
      0{,}5 = 0{,}500
      $$

      Porównujemy liczbę tysięcznych:

      $$
      0{,}500 > 0{,}499 > 0{,}485 > 0{,}099
      $$
  - question: 'Ile kilometrów to $3\text{ km } 60\text{ m}$?'
    options:
      - text: '$3{,}06\text{ km}$'
        correct: true
      - text: '$3{,}6\text{ km}$'
        feedback: '$3{,}6\text{ km} = 3{,}600\text{ km} = 3\text{ km } 600\text{ m}$!'
      - text: '$3{,}006\text{ km}$'
        feedback: '$3{,}006\text{ km}$ to $3\text{ km } 6\text{ m}$.'
      - text: '$30{,}6\text{ km}$'
    explanation: |
      Ponieważ $1\text{ km} = 1000\text{ m}$, metry wpisujemy w trzy szufladki po przecinku:

      $$
      3\text{ km } 60\text{ m} = 3{,}060\text{ km}
      $$

      Po skreśleniu końcowego zera otrzymujemy:

      $$
      3{,}060\text{ km} = 3{,}06\text{ km}
      $$
  - question: 'Ile gramów waży paczka o masie $0{,}4\text{ kg}$?'
    options:
      - text: '$400\text{ g}$'
        correct: true
      - text: '$4\text{ g}$'
        feedback: '$4\text{ g}$ to tylko $0{,}004\text{ kg}$!'
      - text: '$40\text{ g}$'
        feedback: '$40\text{ g}$ to $0{,}04\text{ kg}$.'
      - text: '$4000\text{ g}$'
    explanation: |
      Dopisujemy zera, aby uzyskać trzy miejsca po przecinku ($1\text{ kg} = 1000\text{ g}$):

      $$
      0{,}4\text{ kg} = 0{,}400\text{ kg}
      $$

      Odczytujemy liczbę gramów:

      $$
      0{,}400\text{ kg} = 400\text{ g}
      $$
  - question: 'Zaznacz wszystkie zdania **prawdziwe**.'
    multiple: true
    options:
      - text: '$1{,}2 = 1{,}200$'
        correct: true
      - text: '$0{,}375$ leży dokładnie w połowie między $0{,}37$ a $0{,}38$'
        correct: true
      - text: '$2\text{ kg } 5\text{ g} = 2{,}005\text{ kg}$'
        correct: true
      - text: '$0{,}08 > 0{,}1$'
        feedback: 'Po wyrównaniu zerami: $0{,}08 < 0{,}10$.'
      - text: '$5\text{ m } 2\text{ cm} = 5{,}002\text{ m}$'
        feedback: 'W metrze jest $100\text{ cm}$ (dwa miejsca po przecinku), więc $5\text{ m } 2\text{ cm} = 5{,}02\text{ m}$ ($5{,}002\text{ m}$ to $5\text{ m } 2\text{ mm}$).'
```

## Podsumowanie

- Trzecie miejsce po przecinku to **części tysięczne** ($\frac{1}{1000} = 0{,}001$).
- Zera na samym końcu po przecinku nie zmieniają wartości liczby ($0{,}4 = 0{,}40 = 0{,}400$), ale zer stojących w środku nie wolno usuwać.
- Aby bezbłędnie porównać ułamki dziesiętne, porównaj najpierw całości, a potem wyrównaj liczbę cyfr po przecinku dopisując zera.
- Przy zamianie wyrażeń dwumianowanych dla jednostek z przelicznikiem $1000$ ($\text{km}$ i $\text{m}$, $\text{kg}$ i $\text{g}$, $\text{t}$ i $\text{kg}$, $\text{m}$ i $\text{mm}$) rezerwujemy **trzy miejsca po przecinku**.
