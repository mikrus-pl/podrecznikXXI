---
title: 'Dzielniki i wielokrotności liczb'
requirements: ["kl4-6.II.12"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, czym jest dzielnik i czym jest wielokrotność liczby naturalnej,
  - znajdziesz wszystkie dzielniki danej liczby metodą par, bez pominięcia ani jednego,
  - wypiszesz kolejne wielokrotności danej liczby i sprawdzisz, czy jedna liczba jest wielokrotnością drugiej,
  - odróżnisz bez wahania dzielniki od wielokrotności w zadaniach praktycznych.
keywords: [dzielnik, wielokrotność, podzielność bez reszty, metoda par, zbiór dzielników, liczba kwadratowa]
---

## Babeczki w równych rzędach – skąd się biorą dzielniki?

Hania upiekła **24 babeczki** na klasowy kiermasz i chce ustawić je na prostokątnej tacy w równych rzędach, tak aby żaden rząd nie był krótszy i żadna babeczka nie została luzem. Jakie prostokąty może ułożyć?

```scene
model: matematyka/prostokaty-dzielnikow
title: Babeczki w równych rzędach
caption: Przesuń suwak „Rzędy” albo kliknij „następny prostokąt”. Pełny prostokąt to para dzielników; kafelki luzem oznaczają resztę.
height: 440
params: { widok: prostokaty, n: 24, rzedy: 1 }
controls:
  - { id: n, label: Liczba babeczek, type: slider, min: 1, max: 60, step: 1, value: 24 }
  - { id: rzedy, label: Rzędy, type: slider, min: 1, max: 30, step: 1, value: 1 }
steps:
  - title: Jeden długi rząd
    text: 'Wszystkie $24$ babeczki w **jednym rzędzie**: $1 \cdot 24 = 24$. Pasuje, więc $1$ i $24$ to pierwsza para dzielników.'
    focus: prostokat
    state: { n: 24, rzedy: 1 }
  - title: Dwa rzędy
    text: '$2$ rzędy po $12$: $2 \cdot 12 = 24$. Odkrywamy drugą parę – zobacz łuki pod spodem.'
    focus: pary
    state: { n: 24, rzedy: 2 }
  - title: Trzy i cztery rzędy
    text: '$4$ rzędy po $6$ też domykają prostokąt. Wcześniej pasowały $3$ rzędy po $8$ – cofnij suwak i sprawdź.'
    state: { n: 24, rzedy: 4 }
  - title: Pięć rzędów się nie domyka
    text: '$24 : 5 = 4$ r. $4$. Cztery babeczki zostają luzem, a w ostatniej kolumnie brakuje miejsca – $5$ nie jest dzielnikiem $24$.'
    focus: reszta
    state: { n: 24, rzedy: 5 }
  - title: Dalej tylko obroty
    text: '$6$ rzędów po $4$ to ten sam prostokąt co $4 \cdot 6$, tylko obrócony. Wszystkie pary są już odkryte: $1, 2, 3, 4, 6, 8, 12, 24$.'
    focus: pary
    state: { n: 24, rzedy: 6 }
  - title: Kwadrat ma parę sam ze sobą
    text: 'Dla $36$ kafelków $6$ rzędów po $6$ daje kwadrat. Dzielnik $6$ tworzy parę sam ze sobą, więc $36$ ma nieparzystą liczbę dzielników.'
    focus: pary
    state: { n: 36, rzedy: 6 }
  - title: Twoja kolej
    text: 'Ustaw $48$ babeczek i klikaj „następny prostokąt”. Ile par znajdziesz, zanim prostokąty zaczną się tylko obracać?'
    state: { n: 48, rzedy: 1 }
parts:
  - id: prostokat
    name: Pełny prostokąt
    text: 'Równe rzędy bez dziur. Liczba rzędów i liczba kolumn to para dzielników.'
  - id: rzedy
    name: Liczba rzędów
    text: Pierwsza liczba z pary. Zmieniasz ją suwakiem.
  - id: kolumny
    name: Liczba kolumn
    text: 'Tyle babeczek mieści się w jednym rzędzie: wynik dzielenia bez reszty.'
  - id: reszta
    name: Kafelki luzem
    text: 'Reszta z dzielenia. Gdy są, prostokąt się nie domyka i liczba rzędów **nie jest** dzielnikiem.'
  - id: pary
    name: Dzielniki w parach
    text: 'Łuk łączy dwie liczby, które razem dają $n$. „?” oznacza parę jeszcze nieodkrytą.'
  - id: nastepny
    name: Następny prostokąt
    text: Przeskakuje do najbliższej liczby rzędów, która daje pełny prostokąt.
```

Sprawdźmy po kolei różne liczby rzędów:
- **1 rząd** po **24** babeczki ($1 \cdot 24 = 24$) – pasuje!
- **2 rzędy** po **12** babeczek ($2 \cdot 12 = 24$) – pasuje!
- **3 rzędy** po **8** babeczek ($3 \cdot 8 = 24$) – pasuje!
- **4 rzędy** po **6** babeczek ($4 \cdot 6 = 24$) – pasuje!
- **5 rzędów**? Dzielimy $24 : 5 = 4\text{ reszty }4$ – zostają 4 babeczki, więc prostokąt się nie domknie!
- **6 rzędów** po **4**, **8 rzędów** po **3**, **12 rzędów** po **2**, **24 rzędy** po **1** – to te same prostokąty obrócone o ćwierć obrotu!

Liczby, na które da się podzielić $24$ **bez reszty**, to:

$$
1, \ 2, \ 3, \ 4, \ 6, \ 8, \ 12, \ 24
$$

Każdą z nich nazywamy **dzielnikiem** liczby $24$. Zbiór wszystkich dzielników liczby $24$ zapisujemy krótko:

$$
D_{24} = \{1, 2, 3, 4, 6, 8, 12, 24\}
$$

```callout
kind: definicja
title: Dzielnik liczby naturalnej
text: |
  Liczba naturalna $d$ (różna od $0$) jest **dzielnikiem** liczby naturalnej $a$, jeśli liczba $a$ dzieli się przez $d$ **bez reszty** (czyli istnieje taka liczba naturalna $k$, że $a = d \cdot k$).

  **Ważne własności:**
  - Najmniejszym dzielnikiem każdej liczby naturalnej większej od zera jest **$1$**.
  - Największym dzielnikiem liczby $a$ (dla $a > 0$) jest **sama liczba $a$**.
  - **Zero nie jest dzielnikiem żadnej liczby**, ponieważ nie wolno dzielić przez $0$!
```

## Sekret szukania wszystkich dzielników – metoda par

Jak znaleźć wszystkie dzielniki większej liczby, na przykład **48** albo **36**, i mieć stuprocentową pewność, że żaden nie umknął?

Zauważ, że każdy dzielnik ma swoją **parę**, z którą w mnożeniu daje naszą liczbę! Kiedy układasz $24$ babeczki w $3$ rzędach, automatycznie dostajesz $8$ kolumn – razem od razu wyławiasz **dwa** dzielniki: $3$ i $8$.

```steps
title: Wszystkie dzielniki liczby 48 metodą par
steps:
  - icon: 1️⃣
    text: 'Zaczynamy od $1$: czy $48$ dzieli się przez $1$? Zawsze tak! Pierwsza para to **$1$ i $48$**, bo $1 \cdot 48 = 48$.'
  - icon: 2️⃣
    text: 'Sprawdzamy $2$: $48 : 2 = 24$. Mamy drugą parę: **$2$ i $24$**.'
  - icon: 3️⃣
    text: 'Sprawdzamy $3$: $48 : 3 = 16$. Trzecia para: **$3$ i $16$**.'
  - icon: 4️⃣
    text: 'Sprawdzamy $4$: $48 : 4 = 12$. Czwarta para: **$4$ i $12$**.'
  - icon: 5️⃣
    text: 'Sprawdzamy $5$: $48 : 5 = 9\text{ r. }3$ – nie dzieli bez reszty, idziemy dalej.'
  - icon: 6️⃣
    text: 'Sprawdzamy $6$: $48 : 6 = 8$. Piąta para: **$6$ i $8$**.'
  - icon: 🛑
    text: 'Sprawdzamy $7$: $48 : 7 = 6\text{ r. }6$ – nie dzieli. Następna liczba to **$8$**, a ósemka już stoi po prawej stronie! **Stop!** Żadnego nowego dzielnika już nie znajdziemy.'
done: '$D_{48} = \{1, 2, 3, 4, 6, 8, 12, 16, 24, 48\}$'
```

Dlaczego możemy zatrzymać się w chwili, gdy lewa liczba dogania prawą? Ponieważ większe dzielniki mają swoje pary wśród liczb **mniejszych**, a te mniejsze zostały już wszystkie sprawdzone!

Sprawdźmy jeszcze ciekawy przypadek: liczbę **36**.
- $1 \cdot 36 = 36$
- $2 \cdot 18 = 36$
- $3 \cdot 12 = 36$
- $4 \cdot 9 = 36$
- $5$ – nie dzieli $36$
- $6 \cdot 6 = 36$ – obie liczby w parze są równe! Stop!

Zatem $D_{36} = \{1, 2, 3, 4, 6, 9, 12, 18, 36\}$.

```callout
kind: ciekawostka
title: Dlaczego 36 ma nieparzystą liczbę dzielników?
text: |
  Większość liczb ma **parzystą** liczbę dzielników, bo dzielniki łączą się w pary (np. $24$ ma $8$ dzielników, $48$ ma $10$ dzielników). Wyjątkiem są **kwadraty liczb naturalnych** (takie jak $9 = 3^2$, $16 = 4^2$, $25 = 5^2$, $36 = 6^2$): jeden dzielnik tworzy parę sam ze sobą, więc wypisujemy go tylko raz i łączna liczba dzielników jest **nieparzysta**!
```

## Paczki po 6 sztuk – czym są wielokrotności?

Teraz odwróćmy sytuację. W piekarni bułki są pakowane wyłącznie w zgrzewki po **6 sztuk**. Jeśli kupujesz całe zgrzewki, ile bułek możesz przynieść do domu?

```scene
model: matematyka/prostokaty-dzielnikow
title: Skoki co 6
caption: Żabka skacze od zera i ląduje na wielokrotnościach. Ustaw drugą żabkę (suwak „Skok drugiej żabki”) i szukaj wspólnych lądowań.
height: 420
params: { widok: skoki, a: 6, b: 0, zakres: 36 }
controls:
  - { id: a, label: Skok pierwszej żabki, type: slider, min: 1, max: 12, step: 1, value: 6 }
  - { id: b, label: Skok drugiej żabki (0 – brak), type: slider, min: 0, max: 12, step: 1, value: 0 }
  - { id: zakres, label: Koniec osi, type: slider, min: 12, max: 60, step: 1, value: 36 }
steps:
  - title: Jedna zgrzewka, dwie, trzy…
    text: 'Każdy skok to jedna zgrzewka po $6$ bułek. Żabka ląduje na $6, 12, 18, 24, 30, 36$ – to wielokrotności liczby $6$.'
    focus: skoki-a
    state: { a: 6, b: 0, zakres: 36 }
  - title: Bez końca
    text: 'Wydłuż oś do $60$: żabka skacze dalej i dalej. Wielokrotności nigdy się nie kończą.'
    state: { a: 6, b: 0, zakres: 60 }
  - title: Czwarte lądowanie
    text: '$24$ to czwarte lądowanie: $4 \cdot 6 = 24$. Dlatego $24$ jest wielokrotnością $6$, a $6$ – dzielnikiem $24$.'
    focus: skoki-a
    state: { a: 6, b: 0, zakres: 24 }
  - title: Dwie żabki
    text: 'Żabki skaczą co $3$ i co $4$. Razem lądują na $12$ i $24$ – to **wspólne wielokrotności** liczb $3$ i $4$.'
    focus: wspolne
    state: { a: 3, b: 4, zakres: 24 }
  - title: Twoja kolej
    text: 'Ustaw skoki co $7$. Sprawdź cztery pierwsze lądowania z dopasowanki: $7, 14, 21, 28$.'
    state: { a: 7, b: 0, zakres: 28 }
parts:
  - id: skoki-a
    name: Skoki pierwszej żabki
    text: 'Każde lądowanie to kolejna wielokrotność: $1 \cdot a$, $2 \cdot a$, $3 \cdot a$…'
  - id: skoki-b
    name: Skoki drugiej żabki
    text: Druga żabka skacze pod osią. Ustaw jej skok suwakiem.
  - id: wspolne
    name: Wspólne lądowania
    text: Liczby, na których lądują obie żabki – wielokrotności obu liczb naraz.
```

- $1$ zgrzewka: $1 \cdot 6 = 6$
- $2$ zgrzewki: $2 \cdot 6 = 12$
- $3$ zgrzewki: $3 \cdot 6 = 18$
- $4$ zgrzewki: $4 \cdot 6 = 24$
- $5$ zgrzewek: $5 \cdot 6 = 30$
- i tak dalej, bez końca!

Liczby $6, 12, 18, 24, 30, 36, \dots$ to **dodatnie wielokrotności** liczby $6$. Na osi liczbowej wyglądają jak równe skoki żabki co $6$ jednostek w prawo, startującej z zera!

```callout
kind: definicja
title: Wielokrotność liczby naturalnej
text: |
  **Wielokrotnością** liczby naturalnej $a$ jest każda liczba, którą można otrzymać, mnożąc $a$ przez liczbę naturalną:

  $$
  0 \cdot a, \quad 1 \cdot a, \quad 2 \cdot a, \quad 3 \cdot a, \quad 4 \cdot a, \ \dots
  $$

  Liczba $0$ jest wielokrotnością każdej liczby naturalnej (bo $0 = 0 \cdot a$). W zadaniach szkolnych bardzo często pytamy jednak o **dodatnie wielokrotności** (odpowiadające co najmniej jednej paczce), dlatego zawsze warto uważnie czytać polecenie!
```

Zauważ piękne lustrzane odbicie między dzielnikiem a wielokrotnością:

> Ponieważ $6 \cdot 4 = 24$, mówimy jednocześnie:
> - **$6$ jest dzielnikiem $24$** (bo $24$ dzieli się przez $6$ bez reszty),
> - **$24$ jest wielokrotnością $6$** (bo $24$ to czterokrotność szóstki).

## Dzielnik czy wielokrotność? Nie pomyl ich!

Te dwa słowa brzmią jak para, ale działają w przeciwnych kierunkach! Porównaj je dla liczby **$12$**:

| Cecha | Dzielniki liczby $12$ | Dodatnie wielokrotności liczby $12$ |
| :--- | :--- | :--- |
| Przykłady | $1, 2, 3, 4, 6, 12$ | $12, 24, 36, 48, 60, \dots$ |
| Ile ich jest? | **skończenie wiele** (dokładnie $6$) | **nieskończenie wiele** |
| Rozmiar względem $12$ | mniejsze lub równe $12$ | większe lub równe $12$ |
| Najmniejszy element | zawsze **$1$** | sama liczba **$12$** (lub $0$, jeśli liczymy z zerem) |
| Największy element | sama liczba **$12$** | **nie istnieje!** |

```callout
kind: wskazowka
title: Prosty sposób na zapamiętanie
text: |
  - **Dzielnik dzieli** liczbę na równe kawałki – kawałki nie mogą być większe od całości!
  - **Wielokrotność** oznacza „wzięte **wiele razy**” – więc liczba rośnie (lub zostaje taka sama, gdy weźmiesz ją raz) i ciągnie się w nieskończoność!
```

## Poćwicz w praktyce

```match
title: Połącz opis z właściwą liczbą lub zbiorem
pairs:
  - { left: 'Wszystkie dzielniki liczby 15', right: '$1, 3, 5, 15$' }
  - { left: 'Cztery pierwsze dodatnie wielokrotności liczby 7', right: '$7, 14, 21, 28$' }
  - { left: 'Największy dzielnik liczby 32 mniejszy od 32', right: '16' }
  - { left: 'Liczba, która ma dokładnie 3 dzielniki', right: '9' }
  - { left: 'Wielokrotność liczby 11 leżąca między 50 a 60', right: '55' }
  - { left: 'Dzielnik każdej liczby naturalnej większej od zera', right: '1' }
```

```order
title: Ustaw wszystkie dzielniki liczby 30 od najmniejszego do największego
task: 'Ułóż wszystkie dzielniki liczby 30 w kolejności rosnącej.'
items:
  - '1'
  - '2'
  - '3'
  - '5'
  - '6'
  - '10'
  - '15'
  - '30'
```

```reveal
title: Zadanie 1 – wszystkie dzielniki metodą par
prompt: 'Znajdź metodą par wszystkie dzielniki liczb: a) $40$, b) $49$. Ile dzielników ma każda z nich?'
hint: 'Wypisuj iloczyny od $1 \cdot \dots$ w górę, aż lewa liczba dogoni prawą.'
answer: |
  a) Dla $40$:
  - $1 \cdot 40 = 40$
  - $2 \cdot 20 = 40$
  - $3$ – nie dzieli
  - $4 \cdot 10 = 40$
  - $5 \cdot 8 = 40$
  - $6, 7$ – nie dzielą, a $8$ już jest po prawej (stop!).

  $D_{40} = \{1, 2, 4, 5, 8, 10, 20, 40\}$ – razem **$8$ dzielników**.

  b) Dla $49$:
  - $1 \cdot 49 = 49$
  - $2, 3, 4, 5, 6$ – nie dzielą
  - $7 \cdot 7 = 49$ (stop!).

  $D_{49} = \{1, 7, 49\}$ – razem **$3$ dzielniki** (liczba nieparzysta, bo $49 = 7^2$!).
```

```reveal
title: Zadanie 2 – wielokrotności na przedziale
prompt: 'Wypisz wszystkie wielokrotności liczby $8$, które są większe od $30$ i mniejsze od $75$.'
hint: 'Zacznij od pierwszej wielokrotności ósemki powyżej 30 (czyli $4 \cdot 8 = 32$) i dodawaj po 8.'
answer: |
  Szukamy kolejnych iloczynów $8 \cdot k$ między $30$ a $75$:
  - $4 \cdot 8 = 32$
  - $5 \cdot 8 = 40$
  - $6 \cdot 8 = 48$
  - $7 \cdot 8 = 56$
  - $8 \cdot 8 = 64$
  - $9 \cdot 8 = 72$
  - ($10 \cdot 8 = 80$ – to już za dużo!)

  Szukane liczby to: **$32, 40, 48, 56, 64, 72$**.
```

```reveal
title: Zadanie 3 – kafelki w łazience
prompt: 'Kacper ma $36$ kwadratowych naklejek i chce ułożyć z nich jeden prostokąt o szerokości co najmniej $2$ naklejek i wysokości co najmniej $2$ naklejek. Ile różnych kształtów prostokątów (nie licząc obrotu o $90^\circ$) może ułożyć?'
hint: 'Wypisz pary dzielników liczby 36 i odrzuć parę z jedynką.'
answer: |
  Wszystkie pary dzielników liczby $36$:
  - $1 \times 36$ (odrzucamy, bo bok ma szerokość $1$),
  - **$2 \times 18$**,
  - **$3 \times 12$**,
  - **$4 \times 9$**,
  - **$6 \times 6$** (kwadrat też jest prostokątem!).

  Kacper może ułożyć **4 różne kształty** prostokątów: $2 \times 18$, $3 \times 12$, $4 \times 9$ oraz $6 \times 6$.
```

## Sprawdź się

```quiz
title: Dzielniki i wielokrotności
questions:
  - question: 'Która z poniższych liczb NIE jest dzielnikiem liczby 42?'
    options:
      - text: '8'
        correct: true
      - text: '6'
        feedback: '$42 : 6 = 7$ bez reszty, więc $6$ jest dzielnikiem $42$.'
      - text: '14'
        feedback: '$42 : 14 = 3$ bez reszty, więc $14$ jest dzielnikiem $42$.'
      - text: '21'
        feedback: '$42 : 21 = 2$ bez reszty, więc $21$ jest dzielnikiem $42$.'
    explanation: '$42 : 8 = 5\text{ r. }2$, więc $8$ nie dzieli $42$ bez reszty.'
  - question: 'Ile wszystkich dzielników ma liczba 28?'
    options:
      - text: '6'
        correct: true
      - text: '4'
        feedback: 'Pamiętaj również o $1$ i o samej liczbie $28$!'
      - text: '5'
      - text: '8'
    explanation: 'Pary dzielników liczby $28$ to: $1 \cdot 28$, $2 \cdot 14$, $4 \cdot 7$. Razem jest ich $6$: $1, 2, 4, 7, 14, 28$.'
  - question: 'Które zdanie jest PRAWDZIWE?'
    options:
      - text: 'Liczba 9 jest dzielnikiem liczby 45, a 45 jest wielokrotnością liczby 9.'
        correct: true
      - text: 'Liczba 45 jest dzielnikiem liczby 9.'
        feedback: 'Dzielnik nie może być większy od dzielonej dodatniej liczby! To 9 dzieli 45.'
      - text: 'Liczba 9 jest wielokrotnością liczby 45.'
        feedback: 'Dodatnie wielokrotności 45 to $45, 90, 135, \dots$ – wszystkie są co najmniej równe 45.'
      - text: 'Zero jest dzielnikiem liczby 45.'
        feedback: 'Przez zero nie wolno dzielić, więc zero nigdy nie jest dzielnikiem.'
    explanation: 'Ponieważ $45 = 5 \cdot 9$, liczba $9$ dzieli $45$ (jest dzielnikiem), a $45$ to pięciokrotność $9$ (jest wielokrotnością).'
  - question: 'Która z poniższych liczb jest jednocześnie dzielnikiem 36 i wielokrotnością 6?'
    options:
      - text: '18'
        correct: true
      - text: '9'
        feedback: '$9$ dzieli $36$, ale nie jest wielokrotnością $6$.'
      - text: '24'
        feedback: '$24$ jest wielokrotnością $6$, ale $36$ nie dzieli się przez $24$ bez reszty.'
      - text: '72'
        feedback: '$72$ jest wielokrotnością $36$, a nie jego dzielnikiem!'
    explanation: 'Sprawdzamy: $18 = 3 \cdot 6$ (wielokrotność 6) oraz $36 : 18 = 2$ (dzielnik 36). Zresztą pasują też $6$, $12$ i $36$.'
  - question: 'Zaznacz WSZYSTKIE liczby, które są wielokrotnościami liczby 15.'
    multiple: true
    options:
      - text: '15'
        correct: true
      - text: '45'
        correct: true
      - text: '90'
        correct: true
      - text: '5'
        feedback: 'Uwaga! $5$ jest dzielnikiem $15$, a nie wielokrotnością $15$.'
      - text: '35'
        feedback: '$35 : 15 = 2\text{ r. }5$ – nie jest wielokrotnością 15.'
    explanation: 'Wielokrotności 15 to $15 = 1 \cdot 15$, $45 = 3 \cdot 15$, $90 = 6 \cdot 15$.'
```

## Podsumowanie

- **Dzielnik** liczby $a$ to liczba naturalna (różna od $0$), która dzieli $a$ bez reszty. Każda liczba dodatnia ma skończenie wiele dzielników (najmniejszy to $1$, największy to sama ta liczba).
- Najpewniejszy sposób na wypisanie wszystkich dzielników to **metoda par**: wypisujemy pary iloczynów od $1$ w górę, aż lewa liczba dogoni prawą.
- **Wielokrotność** liczby $a$ powstaje przez pomnożenie $a$ przez $0, 1, 2, 3, \dots$ Każda liczba dodatnia ma nieskończenie wiele wielokrotności.
- Jeśli $a \cdot b = c$, to $a$ i $b$ są **dzielnikami** liczby $c$, a $c$ jest **wielokrotnością** zarówno $a$, jak i $b$.
