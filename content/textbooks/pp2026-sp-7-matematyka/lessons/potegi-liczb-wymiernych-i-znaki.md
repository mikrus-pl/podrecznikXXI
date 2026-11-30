---
title: "Potęgi liczb wymiernych, znaki i tajemnica wykładnika zero"
requirements: ["kl7-8.1.3", "kl7-8.5.3.c"]
minutes: 45
status: szkic
goals:
  - 'zrozumiesz sens potęgowania liczb całkowitych, ułamków zwykłych, liczb mieszanych i ułamków dziesiętnych,'
  - 'odróżnisz bezbłędnie zapis $(-2)^2$ od $-2^2$ i ustalisz znak potęgi liczby ujemnej przed jej obliczeniem,'
  - 'wyjaśnisz na drabinie dzielenia, dlaczego $a^0 = 1$ dla każdej liczby $a \neq 0$,'
  - 'unikniesz najczęstszych błędów przy potęgowaniu ułamków i liczb mieszanych.'
keywords: [potęga, podstawa potęgi, wykładnik, wykładnik zerowy, potęgowanie ułamków, znak potęgi]
---

## Ile warstw ma kartka złożona dziesięć razy?

Weź w myślach zwykłą kartkę papieru z zeszytu (jej grubość to zaledwie ok. $0{,}1\ \text{mm}$). Złóż ją na pół – masz $2$ warstwy. Złóż drugi raz – masz $4$ warstwy. Trzeci raz – $8$ warstw. Za każdym złożeniem liczba warstw podwaja się. Ile warstw powstanie po $10$ złożeniach?

```scene
model: matematyka/prawa-dzialan-na-potegach
title: Potęga to rząd jednakowych czynników
caption: 'Suwak zmienia wykładnik – tyle klocków-czynników stoi w rzędzie. Możesz też zmienić podstawę.'
height: 420
params: { tryb: potega, a: "2", n: 1 }
controls:
  - { id: n, label: Wykładnik, type: slider, min: 1, max: 10, step: 1, value: 1 }
  - id: a
    label: Podstawa
    type: choice
    options: [{ value: "2", label: "2" }, { value: "3", label: "3" }, { value: "2/3", label: "2/3" }]
steps:
  - title: Jedno złożenie
    text: 'Po jednym złożeniu kartka ma $2$ warstwy – jeden czynnik $2$, czyli $2^1 = 2$.'
    focus: czynniki
    state: { a: "2", n: 1 }
  - title: Trzy złożenia
    text: 'Każde złożenie dokłada **jeden czynnik** $2$: $2 \cdot 2 \cdot 2 = 2^3 = 8$ warstw.'
    focus: czynniki
    state: { a: "2", n: 3 }
  - title: Dziesięć złożeń
    text: 'Dziesięć dwójek w jednym rzędzie: $2^{10} = 1024$ warstwy. Wykładnik mówi, **ile** jednakowych czynników mnożymy.'
    focus: wynik
    state: { a: "2", n: 10 }
  - title: To nie jest mnożenie przez wykładnik
    text: '$2^5$ to pięć dwójek pomnożonych przez siebie, czyli $32$ – a nie $2 \cdot 5 = 10$.'
    state: { a: "2", n: 5 }
  - title: Ułamek jako czynnik
    text: 'Czynnikiem może być ułamek: $\left(\frac{2}{3}\right)^2 = \frac{2}{3} \cdot \frac{2}{3} = \frac{4}{9}$ – licznik razy licznik, mianownik razy mianownik.'
    focus: czynniki
    state: { a: "2/3", n: 2 }
  - title: Trzy ułamki
    text: '$\left(\frac{2}{3}\right)^3$ to trzy czynniki $\frac{2}{3}$: w liczniku $2 \cdot 2 \cdot 2 = 8$, w mianowniku $3 \cdot 3 \cdot 3 = 27$.'
    focus: wynik
    state: { a: "2/3", n: 3 }
parts:
  - id: zapis
    name: Zapis potęgi
    text: 'Na dole **podstawa** (jaki czynnik), u góry **wykładnik** (ile czynników).'
  - id: czynniki
    name: Czynniki
    text: 'Każdy klocek to jeden czynnik równy podstawie. Klocków jest tyle, ile wynosi wykładnik.'
  - id: wynik
    name: Rachunek
    text: 'Iloczyn wszystkich czynników – wartość potęgi.'
```

Trzeba pomnożyć dwójkę przez samą siebie $10$ razy:

$$
\underbrace{2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2}_{10\ \text{czynników}} = 2^{10} = 1024
$$

Kartka miałaby już ponad $10\ \text{cm}$ grubości – tyle co gruba encyklopedia! Aby nie pisać tasiemców z mnożeniem tej samej liczby, matematycy wymyślili krótki zapis zwany **potęgą**.

```callout
kind: definicja
title: Podstawa i wykładnik potęgi
text: 'W zapisie $a^n$ (czytamy: „$a$ do potęgi $n$”): duża liczba $a$ na dole to **podstawa potęgi** – mówi, **jaką liczbę** mnożymy; mała liczba $n$ na górze to **wykładnik** – dla liczb naturalnych $n \ge 1$ mówi, **ile jednakowych czynników** mnożymy przez siebie. Uwaga: $2^5 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32$, a NIE $2 \cdot 5 = 10$!'
```

## Potęgowanie ułamków i liczb mieszanych

Potęgować można nie tylko liczby całkowite, ale każdą liczbę wymierną – ułamki zwykłe, liczby mieszane i ułamki dziesiętne. Wystarczy pamiętać o trzech prostych zasadach:

1. **Ułamek zwykły w nawiasie:** mnożymy licznik przez licznik, a mianownik przez mianownik. **Uwaga na brak nawiasu!** Jeśli zapis wygląda tak: $\frac{2^2}{3}$, wykładnik stoi tylko nad dwójką w liczniku, więc $\frac{2^2}{3} = \frac{4}{3} \neq \frac{4}{9}$!
2. **Liczba mieszana – najpierw zamień na ułamek niewłaściwy!** Częsta pokusa to policzenie osobno całości i osobno ułamka, np. $\left(1\frac{1}{2}\right)^2 \stackrel{?}{=} 1\frac{1}{4}$. To błąd! Przecież $1\frac{1}{2} = 1{,}5$, a $1{,}5 \cdot 1{,}5 = 2{,}25$, czyli $2\frac{1}{4}$.
3. **Ułamek dziesiętny – pilnuj liczby miejsc po przecinku!** Przy kwadracie liczba cyfr po przecinku się podwaja, a przy sześcianie potraja.

```derivation
title: 'Przykłady – potęgowanie ułamków zwykłych, liczb mieszanych i dziesiętnych'
idea: 'Potęga to mnożenie liczby przez samą siebie – wykładnik mówi, ile jest jednakowych czynników. Ułamek zwykły w nawiasie potęgujemy w liczniku i w mianowniku, liczbę mieszaną najpierw zamieniamy na ułamek niewłaściwy, a w ułamku dziesiętnym pilnujemy liczby cyfr po przecinku.'
parts:
  - label: 'a) kwadrat ułamka zwykłego'
    task: '\left(\frac{2}{3}\right)^2'
    steps:
      - eq: '\left(\frac{2}{3}\right)^2 = \frac{2}{3} \cdot \frac{2}{3}'
        op: 'Mnożymy licznik przez licznik, mianownik przez mianownik'
        why: 'Nawias obejmuje cały ułamek, więc do kwadratu idzie i licznik, i mianownik.'
      - eq: '\frac{2 \cdot 2}{3 \cdot 3} = \frac{4}{9}'
    final: '\left(\frac{2}{3}\right)^2 = \frac{4}{9}'
  - label: 'b) sześcian ułamka zwykłego'
    task: '\left(\frac{2}{3}\right)^3'
    steps:
      - eq: '\left(\frac{2}{3}\right)^3 = \frac{2}{3} \cdot \frac{2}{3} \cdot \frac{2}{3}'
        op: 'Mnożymy trzy liczniki i trzy mianowniki'
        why: 'Wykładnik $3$ to trzy jednakowe czynniki: na górze $2 \cdot 2 \cdot 2 = 2^3 = 8$, na dole $3 \cdot 3 \cdot 3 = 3^3 = 27$.'
      - eq: '\frac{2 \cdot 2 \cdot 2}{3 \cdot 3 \cdot 3} = \frac{8}{27}'
    final: '\left(\frac{2}{3}\right)^3 = \frac{8}{27}'
  - label: 'c) liczba mieszana'
    task: '\left(1\frac{1}{2}\right)^2'
    steps:
      - eq: '1\frac{1}{2} = \frac{2}{2} + \frac{1}{2} = \frac{3}{2}'
        op: 'Podnosimy do kwadratu licznik i mianownik'
        why: 'Liczba mieszana to suma całości i ułamka, a do kwadratu podnosimy **całą** liczbę – dlatego najpierw robimy z niej jeden ułamek. Potęgowanie osobno $1$ i $\frac{1}{2}$ dałoby zły wynik.'
      - eq: '\left(\frac{3}{2}\right)^2 = \frac{3 \cdot 3}{2 \cdot 2} = \frac{9}{4}'
        op: 'Wyłączamy całości'
        why: 'Cztery czwarte to jedna całość. W dziewięciu czwartych mieszczą się $2$ całości ($\frac{8}{4}$) i zostaje $\frac{1}{4}$.'
      - eq: '\frac{9}{4} = 2\frac{1}{4}'
    final: '\left(1\frac{1}{2}\right)^2 = 2\frac{1}{4}'
  - label: 'd) kwadrat ułamka dziesiętnego'
    task: '(0{,}3)^2'
    steps:
      - eq: '(0{,}3)^2 = 0{,}3 \cdot 0{,}3'
        op: 'Mnożymy $3 \cdot 3 = 9$ i odliczamy $1 + 1 = 2$ cyfry po przecinku'
        why: '$0{,}3$ to trzy dziesiąte, a dziesiąta część dziesiątej części to setna: $\frac{3}{10} \cdot \frac{3}{10} = \frac{9}{100}$. Dlatego dwie cyfry po przecinku – $0{,}09$, a nie $0{,}9$.'
      - eq: '0{,}3 \cdot 0{,}3 = 0{,}09'
    final: '(0{,}3)^2 = 0{,}09'
  - label: 'e) sześcian ułamka dziesiętnego'
    task: '(0{,}2)^3'
    steps:
      - eq: '(0{,}2)^3 = 0{,}2 \cdot 0{,}2 \cdot 0{,}2'
        op: 'Mnożymy $2 \cdot 2 \cdot 2 = 8$ i odliczamy $3$ cyfry po przecinku'
        why: 'Każdy czynnik to dziesiąte części, więc trzy czynniki dają tysięczne: $\frac{2}{10} \cdot \frac{2}{10} \cdot \frac{2}{10} = \frac{8}{1000}$.'
      - eq: '0{,}2 \cdot 0{,}2 \cdot 0{,}2 = 0{,}008'
    final: '(0{,}2)^3 = 0{,}008'
result: 'Pamiętaj o nawiasie przy ułamku zwykłym, zamianie liczby mieszanej na ułamek niewłaściwy i liczeniu miejsc po przecinku!'
```

## Największa pułapka potęg: (−2)² kontra −2²

Te dwa napisy wyglądają prawie tak samo, ale mają **przeciwne znaki**! Dlaczego?

```scene
model: matematyka/prawa-dzialan-na-potegach
title: Minusy w parach
caption: 'Przełącznik „Nawias” decyduje, czy minus należy do czynnika. Suwak zmienia liczbę czynników.'
height: 420
params: { tryb: potega, a: "-2", n: 2, nawias: true, pary: true }
controls:
  - { id: n, label: Wykładnik, type: slider, min: 1, max: 6, step: 1, value: 2 }
  - { id: nawias, label: 'Nawias: (−2)', type: toggle, value: true }
  - { id: pary, label: Pokaż pary minusów, type: toggle, value: true }
steps:
  - title: Cały nawias do kwadratu
    text: 'W $(-2)^2$ czynnikiem jest **cała liczba** $-2$: $(-2) \cdot (-2)$. Dwa minusy tworzą parę, a para daje plus: $+4$.'
    focus: pary
    state: { n: 2, nawias: true, pary: true }
  - title: Bez nawiasu
    text: 'W $-2^2$ wykładnik widzi **tylko dwójkę**: czynniki to $2 \cdot 2 = 4$, a minus czeka z przodu. Wynik: $-4$.'
    focus: minus
    state: { n: 2, nawias: false }
  - title: Jeden czynnik
    text: '$(-2)^1 = -2$ – jeden minus nie ma pary, więc wynik jest ujemny.'
    state: { n: 1, nawias: true, pary: true }
  - title: Trzy czynniki
    text: '$(-2)^3$: jedna para minusów daje plus, a trzeci minus zostaje sam – wynik $-8$.'
    focus: pary
    state: { n: 3, nawias: true, pary: true }
  - title: Cztery czynniki
    text: '$(-2)^4$: dwie pary, żaden minus nie zostaje sam – wynik $+16$.'
    focus: pary
    state: { n: 4, nawias: true, pary: true }
  - title: Parzysty czy nieparzysty?
    text: 'Przesuwaj suwak: przy wykładniku **parzystym** każdy minus ma parę (wynik dodatni), przy **nieparzystym** jeden zostaje sam (wynik ujemny).'
    state: { n: 5, nawias: true, pary: true }
parts:
  - id: zapis
    name: Zapis potęgi
    text: 'Na dole **podstawa** (jaki czynnik), u góry **wykładnik** (ile czynników).'
  - id: czynniki
    name: Czynniki
    text: 'Każdy klocek to jeden czynnik równy podstawie.'
  - id: kreska
    name: Kreska ułamkowa
    text: 'Przy wykładniku ujemnym czynniki stoją pod kreską: dzielimy przez nie.'
  - id: pary
    name: Pary minusów
    text: 'Dwa czynniki ujemne dają plus. Minus bez pary zostaje.'
  - id: minus
    name: Minus przed potęgą
    text: 'Gdy nie ma nawiasu, wykładnik nie widzi minusa – minus działa dopiero na wynik potęgi.'
  - id: wynik
    name: Rachunek
    text: 'Iloczyn wszystkich czynników – wartość potęgi.'
```

Zasada jest absolutnie żelazna: **wykładnik działa wyłącznie na to, co stoi bezpośrednio przed nim.**

W zapisie **$(-2)^2$** bezpośrednio przed wykładnikiem $2$ stoi **cały nawias**. Do kwadratu podnosimy całą liczbę ujemną razem z minusem:

$$
(-2)^2 = (-2) \cdot (-2) = +4
$$

W zapisie **$-2^2$** bezpośrednio przed wykładnikiem $2$ stoi **tylko sama cyfra $2$**! Minus czeka z przodu tak jak w zapisie $-(2^2)$:

$$
-2^2 = -(2 \cdot 2) = -4
$$

### Jaki znak ma potęga liczby ujemnej w nawiasie?

Spójrz na kolejne potęgi liczby $-2$:

```derivation
title: 'Kolejne potęgi liczby −2 – jak łączą się minusy?'
idea: 'Potęga to iloczyn jednakowych czynników – tu każdy czynnik to $-2$. Przy mnożeniu dwa minusy dają plus (mnożenie przez liczbę ujemną zmienia znak, a drugie takie mnożenie zmienia go z powrotem), więc minusy łączymy w pary. Wykładnik mówi, ile jest minusów: czy każdy znajdzie parę?'
parts:
  - label: 'a) wykładnik $1$ (nieparzysty)'
    task: '(-2)^1'
    idea: 'Jeden czynnik, jeden minus – nie ma pary, więc wynik jest **ujemny**.'
    final: '(-2)^1 = -2'
  - label: 'b) wykładnik $2$ (parzysty)'
    task: '(-2)^2'
    steps:
      - eq: '(-2)^2 = (-2) \cdot (-2)'
        op: 'Mnożymy dwa czynniki ujemne'
        why: 'Jedna para minusów daje plus.'
      - eq: '(-2) \cdot (-2) = +4'
        note: 'Wynik jest **dodatni**.'
    final: '(-2)^2 = 4'
  - label: 'c) wykładnik $3$ (nieparzysty)'
    task: '(-2)^3'
    steps:
      - eq: '(-2)^3 = (-2) \cdot (-2) \cdot (-2)'
        op: 'Pierwszą parę zastępujemy przez $+4$'
        why: 'Dwa minusy tworzą parę i dają plus, a trzeci minus zostaje sam.'
      - eq: '(+4) \cdot (-2) = -8'
        note: 'Wynik jest **ujemny**.'
    final: '(-2)^3 = -8'
  - label: 'd) wykładnik $4$ (parzysty)'
    task: '(-2)^4'
    steps:
      - eq: '(-2)^4 = (-2) \cdot (-2) \cdot (-2) \cdot (-2)'
        op: 'Łączymy minusy w dwie pary po $+4$'
        why: 'Cztery minusy to dwie pary – żaden minus nie zostaje bez pary.'
      - eq: '(+4) \cdot (+4) = +16'
        note: 'Wynik jest **dodatni**.'
    final: '(-2)^4 = 16'
result: 'Przy parzystym wykładniku wszystkie minusy łączą się w pary (wynik dodatni), a przy nieparzystym jeden minus zawsze zostaje sam (wynik ujemny)!'
```

```callout
kind: zapamietaj
title: Znak potęgi liczby ujemnej
text: 'Jeśli liczba ujemna stoi **w nawiasie**: dla wykładnika **parzystego** ($2, 4, 6, \dots$) wszystkie minusy łączą się w pary i wynik jest **dodatni** (np. $(-1)^{100} = 1$). Dla wykładnika **nieparzystego** ($1, 3, 5, \dots$) jeden minus zostaje bez pary i wynik jest **ujemny** (np. $(-1)^{99} = -1$). Jeśli nawiasu **nie ma** (np. $-3^4$), minus z przodu ZAWSZE zostaje i wynik jest ujemny ($-81$)!'
```

## Tajemnica wykładnika zero: dlaczego a⁰ = 1?

Gdy ktoś pierwszy raz słyszy, że $7^0 = 1$ oraz $1000^0 = 1$, często myśli: *„Jak to?! Zero siódemek pomnożonych przez siebie powinno chyba dać zero!”*

Zamiast uczyć się tego na pamięć, zejdźmy po **drabinie potęg** dwójki i trójki – jeden szczebel w dół to zawsze **dzielenie przez podstawę**:

```scene
model: matematyka/drabina-poteg
title: Drabina potęg – w dół do zera
caption: 'Suwak przesuwa po szczeblach. Każdy szczebel w dół to dzielenie przez podstawę.'
height: 480
params: { a: 2, kmin: 0, kmax: 4, k: 4 }
controls:
  - { id: k, label: Wykładnik, type: slider, min: 0, max: 4, step: 1, value: 4 }
  - id: a
    label: Podstawa
    type: choice
    options: [{ value: 2, label: "2" }, { value: 3, label: "3" }]
steps:
  - title: Na górze drabiny
    text: '$2^4 = 16$ – szesnaście klocków.'
    focus: klocki
    state: { a: 2, k: 4 }
  - title: Szczebel w dół
    text: 'Zejście o szczebel to dzielenie przez $2$: $16 : 2 = 8$, czyli $2^3$.'
    focus: w-dol
    state: { a: 2, k: 3 }
  - title: Aż do wykładnika 1
    text: 'Dalej $8 : 2 = 4$ i $4 : 2 = 2$. Na szczeblu $2^1$ stoi sama dwójka.'
    focus: szczebel
    state: { a: 2, k: 1 }
  - title: Szczebel zerowy
    text: 'Jeszcze jeden krok w dół: $2 : 2 = 1$. Dlatego $2^0 = 1$.'
    focus: jedynka
    state: { a: 2, k: 0 }
  - title: Drabina trójki
    text: 'Ta sama drabina dla trójki: $3^4 = 81$, a każdy krok w dół to dzielenie przez $3$.'
    focus: klocki
    state: { a: 3, k: 4 }
  - title: Znowu jedynka
    text: 'Z $3^1 = 3$ schodzimy na szczebel zerowy: $3 : 3 = 1$. Liczba różna od zera podzielona przez siebie daje $1$, więc $a^0 = 1$.'
    focus: jedynka
    state: { a: 3, k: 0 }
parts:
  - id: szczebel
    name: Tu jesteś
    text: 'Szczebel o numerze $k$ to potęga o wykładniku $k$. Numer szczebla to wykładnik.'
  - id: w-dol
    name: Szczebel w dół
    text: 'Krok w dół to dzielenie przez podstawę.'
  - id: w-gore
    name: Szczebel w górę
    text: 'Krok w górę to mnożenie przez podstawę.'
  - id: jedynka
    name: Szczebel zerowy
    text: 'Tu stoi $a^0 = 1$ – wynik dzielenia $a : a$. Nad nim są liczby większe od $1$, pod nim ułamki.'
  - id: klocki
    name: Klocki
    text: 'Wartość potęgi. Klocek ma zawsze ten sam rozmiar, więc widać, ile razy liczba rośnie albo maleje.'
```

| wykładnik | potęga dwójki | ruch o szczebel w dół | potęga trójki | ruch o szczebel w dół |
|---|---|---|---|---|
| $4$ | $2^4 = 16$ | start | $3^4 = 81$ | start |
| $3$ | $2^3 = 8$ | $16 : 2 = 8$ | $3^3 = 27$ | $81 : 3 = 27$ |
| $2$ | $2^2 = 4$ | $8 : 2 = 4$ | $3^2 = 9$ | $27 : 3 = 9$ |
| $1$ | $2^1 = 2$ | $4 : 2 = 2$ | $3^1 = 3$ | $9 : 3 = 3$ |
| **$0$** | **$2^0 = 1$** | **$2 : 2 = 1$** | **$3^0 = 1$** | **$3 : 3 = 1$** |

Teraz to widać jak na dłoni! Jeśli $a^1 = a$, to żeby zejść o jeden szczebel niżej (do $a^0$), dzielimy przez $a$. A każda liczba różna od zera podzielona przez samą siebie daje dokładnie **$1$**!

Dlatego dla każdej liczby **$a \neq 0$** przyjmujemy:

$$
a^0 = 1
$$

Sprawdź uważnie przykłady z nawiasem i bez nawiasu:
- $7^0 = 1$, $\left(\frac{3}{4}\right)^0 = 1$, $(-5)^0 = 1$,
- ale **$-5^0$** oznacza $-(5^0)$, czyli **$-1$** (brak nawiasu – wykładnik $0$ działa tylko na piątkę!).

```callout
kind: ciekawostka
title: A dlaczego zastrzegamy a ≠ 0? Co z 0⁰?
text: 'Na drabinie dzielenia dla podstawy $a = 0$ trzeba by przy zejściu z $0^1 = 0$ do $0^0$ wykonać działanie $0 : 0$ – a przez zero dzielić nie wolno! Ponadto $0^n = 0$ dla $n > 0$ sugerowałoby wynik $0$, a reguła $a^0 = 1$ sugerowałaby wynik $1$. Dlatego w arytmetyce szkolnej wyrażenie $0^0$ pozostawia się jako nieokreślone.'
```

## Poćwicz znaki i ułamki

```flashcards
title: Fiszki na najczęstsze pułapki potęg
cards:
  - { front: 'Ile wynosi $(-3)^2$, a ile $-3^2$?', back: '$(-3)^2 = (-3) \cdot (-3) = 9$, natomiast $-3^2 = -(3 \cdot 3) = -9$.' }
  - { front: 'Ile wynosi $\left(1\frac{1}{2}\right)^2$?', back: 'Zamieniamy na ułamek niewłaściwy: $\left(\frac{3}{2}\right)^2 = \frac{9}{4} = 2\frac{1}{4}$ (a nie $1\frac{1}{4}$!).' }
  - { front: 'Ile wynosi $(0{,}4)^2$, a ile $(0{,}1)^3$?', back: '$(0{,}4)^2 = 0{,}16$ (dwa miejsca po przecinku), a $(0{,}1)^3 = 0{,}001$ (trzy miejsca po przecinku).' }
  - { front: 'Ile wynosi $(-1)^{2026}$, a ile $(-1)^{2027}$?', back: '$2026$ jest parzyste, więc $(-1)^{2026} = 1$. $2027$ jest nieparzyste, więc $(-1)^{2027} = -1$.' }
  - { front: 'Ile wynosi $(-8)^0$, a ile $-8^0$?', back: '$(-8)^0 = 1$ (cała liczba w nawiasie do zerowej potęgi), ale $-8^0 = -(8^0) = -1$.' }
```

```reveal
title: 'Zadanie 1: Liczba mieszana i ujemna potęga nieparzysta'
prompt: 'Oblicz wartość wyrażenia $\left(-1\frac{1}{3}\right)^2 - (-2)^3$.'
hint: 'Zamień $-1\frac{1}{3}$ na ułamek niewłaściwy $-\frac{4}{3}$, podnieś do kwadratu (wynik będzie dodatni!), a potem pamiętaj o odejmowaniu liczby ujemnej $(-2)^3 = -8$.'
idea: 'Najpierw potęgi, potem odejmowanie (kolejność działań). Liczbę mieszaną przed potęgowaniem zamieniamy na ułamek niewłaściwy. Znak potęgi liczby ujemnej zależy od wykładnika: parzysty – minusy łączą się w pary i wynik jest dodatni, nieparzysty – jeden minus zostaje i wynik jest ujemny.'
steps:
  - eq: '\left(-1\frac{1}{3}\right)^2 - (-2)^3'
    op: 'Zamieniamy liczbę mieszaną na ułamek niewłaściwy'
    why: '$1\frac{1}{3} = \frac{3}{3} + \frac{1}{3} = \frac{4}{3}$. Do kwadratu podnosimy całą liczbę, więc najpierw robimy z niej jeden ułamek.'
  - eq: '\left(-\frac{4}{3}\right)^2 - (-2)^3'
    op: 'Kwadrat: $\left(-\frac{4}{3}\right)^2 = \frac{16}{9}$'
    why: 'Wykładnik $2$ jest parzysty – dwa minusy tworzą parę, więc wynik jest dodatni. Do kwadratu idzie licznik i mianownik: $\frac{4^2}{3^2} = \frac{16}{9}$.'
  - eq: '\frac{16}{9} - (-2)^3'
    op: 'Sześcian: $(-2)^3 = -8$'
    why: 'Wykładnik $3$ jest nieparzysty – jeden minus zostaje bez pary, więc wynik jest ujemny.'
  - eq: '\frac{16}{9} - (-8)'
    op: 'Wyłączamy całości: $\frac{16}{9} = 1\frac{7}{9}$'
    why: 'Dziewięć dziewiątych to jedna całość. W $\frac{16}{9}$ mieści się jedna całość i zostaje $\frac{7}{9}$.'
  - eq: '1\frac{7}{9} - (-8)'
    op: 'Odejmowanie liczby ujemnej zamieniamy na dodawanie'
    why: 'Odjąć liczbę to dodać liczbę do niej przeciwną. Liczbą przeciwną do $-8$ jest $8$, więc $-(-8) = +8$.'
  - eq: '1\frac{7}{9} + 8'
    op: 'Dodajemy całości: $1 + 8 = 9$, ułamek $\frac{7}{9}$ przepisujemy'
  - eq: '1\frac{7}{9} + 8 = 9\frac{7}{9}'
final: '\left(-1\frac{1}{3}\right)^2 - (-2)^3 = 9\frac{7}{9}'
result: 'Wartość wyrażenia wynosi **$9\frac{7}{9}$**.'
```

```reveal
title: 'Zadanie 2: Zestaw wszystkich pułapek znakowych'
prompt: 'Oblicz wartość wyrażenia $-3^2 + (-3)^2 - 7^0 + (-1)^{25}$.'
hint: 'Policz każdą potęgę z osobna, sprawdzając uważnie nawiasy: $-3^2$, $(-3)^2$, $7^0$ oraz $(-1)^{25}$.'
idea: 'Najpierw potęgi, potem dodawanie i odejmowanie. Każdą potęgę liczymy osobno i patrzymy, co obejmuje wykładnik: tylko liczbę czy cały nawias razem z minusem.'
steps:
  - eq: '-3^2 + (-3)^2 - 7^0 + (-1)^{25}'
    op: 'Pierwsza potęga: $-3^2 = -9$'
    why: 'Bez nawiasu wykładnik dotyczy tylko liczby $3$, a minus stoi przed całą potęgą: $-3^2 = -(3 \cdot 3) = -9$.'
  - eq: '-9 + (-3)^2 - 7^0 + (-1)^{25}'
    op: 'Druga potęga: $(-3)^2 = 9$'
    why: 'Tu nawias obejmuje minus, więc mnożymy $(-3) \cdot (-3)$ – para minusów daje plus.'
  - eq: '-9 + 9 - 7^0 + (-1)^{25}'
    op: 'Trzecia potęga: $7^0 = 1$'
    why: 'Każda liczba różna od zera w potędze zerowej daje $1$. Widać to z dzielenia: $7^2 : 7^2 = 7^{2-2} = 7^0$, a liczba podzielona przez samą siebie daje $1$.'
  - eq: '-9 + 9 - 1 + (-1)^{25}'
    op: 'Czwarta potęga: $(-1)^{25} = -1$'
    why: 'Wykładnik $25$ jest nieparzysty: $24$ minusy łączą się w pary, a jeden zostaje sam – wynik jest ujemny.'
  - eq: '-9 + 9 - 1 + (-1)'
    op: 'Dodajemy: $-9 + 9 = 0$, a dodać $-1$ to odjąć $1$'
    why: 'Liczby przeciwne, $-9$ i $9$, znoszą się do zera.'
  - eq: '0 - 1 - 1 = -2'
final: '-3^2 + (-3)^2 - 7^0 + (-1)^{25} = -2'
result: 'Wartość całego wyrażenia wynosi **$-2$**.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Ile wynosi wartość wyrażenia $-4^2$?'
    options:
      - text: '$-16$'
        correct: true
      - text: '$16$'
        feedback: 'Brakuje nawiasu wokół $-4$! Wykładnik $2$ dotyczy tylko samej czwórki, a minus stoi przed wynikiem: $-(4 \cdot 4) = -16$.'
      - text: '$-8$'
        feedback: 'Potęga $4^2$ oznacza $4 \cdot 4 = 16$, a nie $4 \cdot 2 = 8$. Z minusem z przodu daje $-16$.'
      - text: '$8$'
        feedback: 'Ani znak, ani mnożenie nie pasują: $4^2 = 16$, a minus bez nawiasu zostaje z przodu, dając $-16$.'
    explanation: 'Ponieważ nie ma nawiasu, wykładnik $2$ działa wyłącznie na czwórkę: $-4^2 = -(4 \cdot 4) = -16$.'
  - question: 'Ile wynosi $\left(1\frac{1}{2}\right)^2$?'
    options:
      - text: '$2\frac{1}{4}$'
        correct: true
      - text: '$1\frac{1}{4}$'
        feedback: 'Nie wolno osobno podnosić do kwadratu jedynki i ułamka $\frac{1}{2}$! Najpierw zamień liczbę mieszaną na $\frac{3}{2}$.'
      - text: '$3$'
        feedback: 'To wynik mnożenia $1\frac{1}{2} \cdot 2$, a potęga druga to mnożenie liczby przez samą siebie: $\frac{3}{2} \cdot \frac{3}{2} = \frac{9}{4}$.'
      - text: '$1\frac{1}{2}$'
        feedback: 'Liczba większa od $1$ podniesiona do kwadratu rośnie: $\left(\frac{3}{2}\right)^2 = \frac{9}{4}$, czyli $2\frac{1}{4}$.'
    explanation: |
      Zamieniamy liczbę mieszaną na ułamek niewłaściwy:

      $$
      \left(1\frac{1}{2}\right)^2 = \left(\frac{3}{2}\right)^2
      $$

      Podnosimy do kwadratu licznik i mianownik, a potem wyłączamy całości:

      $$
      \frac{9}{4} = 2\frac{1}{4}
      $$
  - question: 'Ile wynosi $(0{,}2)^3$?'
    options:
      - text: '$0{,}008$'
        correct: true
      - text: '$0{,}8$'
        feedback: 'Policz miejsca po przecinku: $0{,}2 \cdot 0{,}2 \cdot 0{,}2$ ma razem $3$ cyfry po przecinku, czyli $0{,}008$.'
      - text: '$0{,}08$'
        feedback: 'Tu są tylko dwie cyfry po przecinku. Mnożymy trzy ułamki z jedną cyfrą po przecinku, więc wynik ma trzy cyfry: $0{,}008$.'
      - text: '$0{,}6$'
        feedback: '$0{,}6$ to wynik mnożenia $0{,}2 \cdot 3$, a tu mamy trzecią potęgę: $0{,}2 \cdot 0{,}2 \cdot 0{,}2 = 0{,}008$.'
    explanation: |
      Rozpisujemy sześcian na trzy czynniki:

      $$
      (0{,}2)^3 = 0{,}2 \cdot 0{,}2 \cdot 0{,}2
      $$

      Ponieważ $2^3 = 8$ i mamy łącznie trzy cyfry po przecinku, otrzymujemy:

      $$
      0{,}008
      $$
  - question: 'Ile wynosi suma $(-5)^0 + (-1)^{15}$?'
    options:
      - text: '$0$'
        correct: true
      - text: '$2$'
        feedback: 'Sprawdź drugi składnik: wykładnik $15$ jest nieparzysty, więc $(-1)^{15} = -1$. Zatem $1 + (-1) = 0$.'
      - text: '$-2$'
        feedback: 'W pierwszym składniku minus jest W NAWIASIE, więc $(-5)^0 = +1$. Zatem $1 + (-1) = 0$.'
      - text: '$-1$'
        feedback: 'Każda liczba różna od zera do potęgi $0$ daje $1$ (nie $0$!). Zatem $1 + (-1) = 0$.'
    explanation: |
      Obliczamy oba składniki: $(-5)^0 = 1$ oraz $(-1)^{15} = -1$ (nieparzysty wykładnik):

      $$
      (-5)^0 + (-1)^{15} = 1 + (-1)
      $$

      Dodajemy dwie liczby przeciwne:

      $$
      1 + (-1) = 0
      $$
  - question: 'Która z poniższych liczb jest UJEMNA?'
    options:
      - text: '$-2^4$'
        correct: true
      - text: '$(-3)^4$'
        feedback: 'Nawias z parzystym wykładnikiem $4$ daje liczbę dodatnią ($+81$).'
      - text: '$(-2)^6$'
        feedback: 'Wykładnik $6$ jest parzysty, a minus stoi w nawiasie, więc wynik to $+64$.'
      - text: '$(-5)^0$'
        feedback: 'Każda liczba różna od zera (w nawiasie) podniesiona do potęgi $0$ daje $+1$.'
    explanation: 'Tylko $-2^4$ nie ma nawiasu, więc minus zostaje z przodu: $-2^4 = -(2^4) = -16$. Pozostałe trzy liczby są dodatnie.'
```

## Podsumowanie

- **Potęga $a^n$** to skrócony zapis mnożenia $n$ jednakowych czynników równych $a$ – nigdy nie myl $a^n$ z $a \cdot n$.
- Przed potęgowaniem **liczby mieszanej** zawsze zamień ją na ułamek niewłaściwy, a przy **ułamku dziesiętnym** pilnuj liczby cyfr po przecinku.
- **Wykładnik działa tylko na to, co stoi bezpośrednio przed nim** – dlatego $(-2)^2 = 4$, ale $-2^2 = -4$.
- Potęga liczby ujemnej w nawiasie jest **dodatnia** dla wykładnika parzystego i **ujemna** dla nieparzystego.
- Z drabiny dzielenia przez podstawę wynika w naturalny sposób, że **$a^0 = 1$** dla każdego $a \neq 0$.
