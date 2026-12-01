---
title: 'Rozkład liczby na czynniki pierwsze'
requirements: ["kl4-6.II.14"]
minutes: 45
status: szkic
goals:
  - rozłożysz liczbę złożoną na czynniki pierwsze za pomocą drzewka rozkładu oraz pionowej kreski,
  - zapiszesz wynik rozkładu w skróconej postaci z potęgami,
  - wykorzystasz szybkie skróty (cechy podzielności i parę 2 · 5 dla zer na końcu),
  - odczytasz dzielniki liczby bezpośrednio z jej rozkładu na czynniki pierwsze.
keywords: [rozkład na czynniki pierwsze, czynnik pierwszy, drzewko rozkładu, pionowa kreska, potęga, jednoznaczność rozkładu]
---

## Kod DNA każdej liczby

Wyobraź sobie, że każda liczba złożona jest budowlą z klocków, a **liczby pierwsze** ($2, 3, 5, 7, 11, \dots$) to pojedyncze, niepodzielne klocki, których nie da się już rozłożyć na mniejsze. Spróbujmy rozebrać liczbę **60** na takie klocki na trzy zupełnie różne sposoby!

```scene
model: matematyka/drzewko-czynnikow
title: Drzewko liczby 60
caption: Kliknij liczbę w przerywanym kółku, żeby ją rozłożyć. Wybierz inną drogę pierwszego podziału i porównaj liście.
height: 460
params: { liczba: 60, pierwszy: 6, rozwin: 0, widok: drzewko }
controls:
  - id: pierwszy
    label: Pierwszy podział
    type: choice
    options: [{ value: 6, label: '6 · 10' }, { value: 4, label: '4 · 15' }, { value: 3, label: '3 · 20' }]
  - { id: rozwin, label: Rozłożone liczby, type: slider, min: 0, max: 4, step: 1, value: 0 }
steps:
  - title: Liczba złożona
    text: 'Przerywane kółko to liczba złożona – da się ją rozłożyć na dwa mniejsze czynniki. Zaczynamy od $60$.'
    focus: zlozona
    state: { liczba: 60, pierwszy: 6, rozwin: 0 }
  - title: Droga Stasia
    text: 'Staś zaczyna od pary $60 = 6 \cdot 10$. Obie gałęzie wciąż są złożone.'
    focus: galaz
    state: { liczba: 60, pierwszy: 6, rozwin: 1 }
  - title: Same liście
    text: '$6 = 2 \cdot 3$ i $10 = 2 \cdot 5$. Na końcach zostały same liczby pierwsze – liście drzewka.'
    focus: lisc
    state: { liczba: 60, pierwszy: 6, rozwin: 3 }
  - title: Droga Poli
    text: 'Pola zaczyna od $4 \cdot 15$. Drzewko wygląda inaczej, ale liście są te same: $2, 2, 3, 5$.'
    focus: iloczyn
    state: { liczba: 60, pierwszy: 4, rozwin: 3 }
  - title: Droga Zosi
    text: 'Zosia dzieli najpierw przez $3$: $60 = 3 \cdot 20$, potem $20 = 2 \cdot 10$, $10 = 2 \cdot 5$. Znów $2^2 \cdot 3 \cdot 5$.'
    focus: iloczyn
    state: { liczba: 60, pierwszy: 3, rozwin: 3 }
  - title: Drzewko liczby 72
    text: '$72 = 8 \cdot 9$. Gałąź $8$ daje trzy dwójki, gałąź $9$ – dwie trójki: $72 = 2^3 \cdot 3^2$.'
    state: { liczba: 72, pierwszy: 8, rozwin: 4 }
parts:
  - id: korzen
    name: Liczba na górze
    text: Liczba, którą rozkładamy. Od niej rośnie całe drzewko.
  - id: galaz
    name: Gałąź
    text: 'Dwie kreski w dół to jeden podział: liczba = lewy czynnik · prawy czynnik.'
  - id: zlozona
    name: Liczba złożona
    text: Przerywane kółko. Da się ją rozłożyć dalej – kliknij ją.
  - id: lisc
    name: Liść
    text: 'Liczba pierwsza w pełnym kółku. Nie rozgałęzia się już dalej.'
  - id: iloczyn
    name: Zapis rozkładu
    text: Iloczyn wszystkich liści, na końcu krótko – z potęgami.
```

- **Staś** zaczyna od najwygodniejszej pary $60 = 6 \cdot 10$. Rozkłada dalej: $6 = 2 \cdot 3$ oraz $10 = 2 \cdot 5$. Dostaje zestaw klocków: **$2 \cdot 2 \cdot 3 \cdot 5$**.
- **Pola** zaczyna inaczej: $60 = 4 \cdot 15$. Dalej $4 = 2 \cdot 2$ oraz $15 = 3 \cdot 5$. Dostaje: **$2 \cdot 2 \cdot 3 \cdot 5$**!
- **Zosia** dzieli najpierw przez trzy: $60 = 3 \cdot 20$, potem rozbija $20 = 2 \cdot 10$ oraz $10 = 2 \cdot 5$. Po uporządkowaniu znów ma: **$2 \cdot 2 \cdot 3 \cdot 5$**!

Czy to przypadek? Wcale nie! To jedno z najważniejszych praw w całej matematyce:

```callout
kind: definicja
title: Rozkład na czynniki pierwsze (i jego jednoznaczność)
text: |
  **Rozłożyć liczbę na czynniki pierwsze** to znaczy zapisać ją jako iloczyn wyłącznie **liczb pierwszych**.

  Każda liczba złożona ma **dokładnie jeden** rozkład na czynniki pierwsze (nie licząc kolejności mnożenia czynników). To jak odcisk palca albo kod DNA liczby!
```

Właśnie dlatego na poprzedniej lekcji wykluczyliśmy jedynkę z liczb pierwszych – dzięki temu kod liczby $60$ to zawsze dokładnie dwie dwójki, jedna trójka i jedna piątka:

$$
60 = 2 \cdot 2 \cdot 3 \cdot 5 = 2^2 \cdot 3 \cdot 5
$$

## Metoda 1: Drzewko rozkładu

Gdy dobrze znasz tabliczkę mnożenia, najszybszą metodą w pamięci albo na brudnopisie jest **drzewko rozkładu**. Rozbijasz liczbę na dowolne dwa czynniki większe od $1$, a każdą liczbę złożoną rozgałęziasz dalej, aż na wszystkich końcach gałązek zostaną wyłącznie **liczby pierwsze** (zakreślasz je jak liście!).

Zobacz, jak rozgałęzia się liczba **72**:

```derivation
title: Przykład – drzewko rozkładu
task: '\text{Rozłóż na czynniki pierwsze: } 72'
idea: 'Zacznij od iloczynu z tabliczki mnożenia: $72 = 8 \cdot 9$. Każdą liczbę złożoną rozbijaj dalej, aż na końcach gałązek zostaną same liczby pierwsze.'
steps:
  - eq: '72 = 8 \cdot 9'
    op: 'Rozbijamy $8 = 2 \cdot 4$ i $9 = 3 \cdot 3$'
    why: 'Ani $8$, ani $9$ nie jest liczbą pierwszą, więc obie gałązki rosną dalej.'
  - eq: '72 = (2 \cdot 4) \cdot (3 \cdot 3)'
    op: 'Rozbijamy jeszcze $4 = 2 \cdot 2$'
  - eq: '72 = 2 \cdot 2 \cdot 2 \cdot 3 \cdot 3'
    op: 'Trzy dwójki to $2^3$, dwie trójki to $3^2$'
final: '72 = 2^3 \cdot 3^2'
```

Drzewko jest świetne dla liczb, których czynniki od razu widzisz (jak $72 = 8 \cdot 9$ albo $45 = 5 \cdot 9$). A co, gdy trafisz na większą albo mniej oczywistą liczbę, taką jak $180$ czy $252$? Wtedy niezawodna jest **pionowa kreska**!

## Metoda 2: Pionowa kreska

```scene
model: matematyka/drzewko-czynnikow
title: Pionowa kreska
caption: Kliknij słupek, żeby wykonać następne dzielenie. Po lewej ilorazy, po prawej tylko liczby pierwsze.
height: 460
params: { liczba: 180, widok: oba, krok: 99, rozwin: 99 }
controls:
  - id: liczba
    label: Liczba
    type: choice
    options: [{ value: 180, label: '180' }, { value: 84, label: '84' }, { value: 360, label: '360' }, { value: 700, label: '700' }]
  - id: widok
    label: Widok
    type: choice
    options: [{ value: kreska, label: kreska }, { value: oba, label: kreska i drzewko }]
    value: oba
  - { id: krok, label: Wykonane dzielenia, type: slider, min: 0, max: 6, step: 1, value: 6 }
steps:
  - title: Start
    text: '$180$ zapisujemy po lewej stronie kreski. Jest parzysta, więc spróbujemy podzielić przez $2$.'
    focus: kreska
    state: { liczba: 180, widok: kreska, krok: 0 }
  - title: Przez 2
    text: '$180 : 2 = 90$. Po prawej wpisujemy $2$, pod spodem po lewej – iloraz $90$.'
    state: { liczba: 180, widok: kreska, krok: 1 }
  - title: Jeszcze raz przez 2
    text: '$90$ jest parzysta: $90 : 2 = 45$.'
    state: { liczba: 180, widok: kreska, krok: 2 }
  - title: Przez 3
    text: '$45$ jest nieparzysta, ale suma cyfr $4 + 5 = 9$ dzieli się przez $3$: $45 : 3 = 15$.'
    state: { liczba: 180, widok: kreska, krok: 3 }
  - title: Aż do jedynki
    text: '$15 : 3 = 5$, a $5 : 5 = 1$. Gdy po lewej stoi $1$, koniec. Czynniki czytamy z prawej kolumny.'
    state: { liczba: 180, widok: kreska, krok: 5 }
  - title: Kreska i drzewko
    text: 'Drzewko, w którym zawsze odcinamy najmniejszą liczbę pierwszą, daje te same liście co kreska: $180 = 2^2 \cdot 3^2 \cdot 5$.'
    state: { liczba: 180, widok: oba, krok: 6, rozwin: 99 }
  - title: Twoja kolej – 84
    text: 'Wybierz $84$ i klikaj słupek. Czy wyjdzie $2 \cdot 2 \cdot 3 \cdot 7$, tak jak w tabeli?'
    state: { liczba: 84, widok: kreska, krok: 0 }
parts:
  - id: kreska
    name: Pionowa kreska
    text: 'Lewa strona: liczba i kolejne ilorazy. Prawa strona: wyłącznie liczby pierwsze, przez które dzielimy.'
  - id: korzen
    name: Liczba na górze drzewka
    text: Ta sama liczba co na górze kreski.
  - id: lisc
    name: Liść drzewka
    text: Liczba pierwsza – każdy liść odpowiada jednej liczbie z prawej strony kreski.
  - id: iloczyn
    name: Zapis rozkładu
    text: Iloczyn liści – ten sam co iloczyn prawej kolumny kreski.
```

Rysujesz pionową kreskę: po jej **lewej** stronie wpisujesz dzieloną liczbę i kolejne ilorazy, a po **prawej** – wyłącznie **czynniki pierwsze**, przez które dzielisz. Korzystaj z cech podzielności z poprzedniej lekcji: najpierw próbuj $2$, potem $3$, potem $5$, $7$, $11\dots$

```steps
title: Rozkład liczby 180 za pomocą pionowej kreski
steps:
  - icon: 1️⃣
    text: 'Zapisujemy $180$ po lewej stronie kreski. Jest parzysta, więc dzielimy przez **$2$** (wpisujemy $2$ po prawej). $180 : 2 = 90$ – wpisujemy $90$ pod $180$.'
  - icon: 2️⃣
    text: 'Liczba $90$ wciąż jest parzysta – znów dzielimy przez **$2$**. $90 : 2 = 45$ – wpisujemy $45$ po lewej.'
  - icon: 3️⃣
    text: 'Liczba $45$ nie jest parzysta. Sprawdzamy sumę cyfr: $4 + 5 = 9$, dzieli się przez **$3$**! $45 : 3 = 15$ – wpisujemy $3$ po prawej i $15$ po lewej.'
  - icon: 4️⃣
    text: 'Liczba $15$ też dzieli się przez **$3$**: $15 : 3 = 5$ – wpisujemy $3$ po prawej i $5$ po lewej.'
  - icon: 🏁
    text: 'Liczba $5$ jest już liczbą pierwszą! Dzielimy przez **$5$**: $5 : 5 = 1$. Gdy po lewej pojawi się **$1$**, kończymy rozkład!'
done: '$180 = 2 \cdot 2 \cdot 3 \cdot 3 \cdot 5 = 2^2 \cdot 3^2 \cdot 5$'
```

Zobacz, jak przejrzyście wyglądają gotowe zapisy z pionową kreską dla **$180$** oraz **$84$**:

| Liczba ($180$) | Czynnik pierwszy | | Liczba ($84$) | Czynnik pierwszy |
| :---: | :---: | :---: | :---: | :---: |
| $180$ | $2$ | | $84$ | $2$ |
| $90$ | $2$ | | $42$ | $2$ |
| $45$ | $3$ | | $21$ | $3$ |
| $15$ | $3$ | | $7$ | $7$ |
| $5$ | $5$ | | $1$ | |
| $1$ | | | | |

Odczytujemy iloczyn wszystkich liczb z prawej kolumny:
- $180 = 2 \cdot 2 \cdot 3 \cdot 3 \cdot 5 = 2^2 \cdot 3^2 \cdot 5$,
- $84 = 2 \cdot 2 \cdot 3 \cdot 7 = 2^2 \cdot 3 \cdot 7$.

```callout
kind: uwaga
title: Najczęstszy błąd przy pionowej kresce!
text: |
  Po prawej stronie pionowej kreski wolno wpisywać **WYŁĄCZNIE liczby pierwsze** ($2, 3, 5, 7, 11, 13, \dots$)!
  Jeśli ktoś podzieli $84$ przez $4$ i wpisze $4$ po prawej, dostanie $4 \cdot 3 \cdot 7$ – a to NIE jest rozkład na czynniki pierwsze, bo $4$ jest liczbą złożoną ($4 = 2 \cdot 2$).

  **Zawsze sprawdź wynik**: wymnóż wszystkie czynniki z powrotem i upewnij się, że dostajesz liczbę startową oraz że każdy czynnik jest liczbą pierwszą!
```

## Sprytny skrót z zerami i zaglądanie do dzielników

Gdy rozkładasz liczbę zakończoną zerem, nie musisz jej od razu męczyć dzieleniem przez $2$ i $5$ po kolei! Pamiętaj, że:
- **$10 = 2 \cdot 5$** (jedno zero na końcu to zawsze para $2 \cdot 5$),
- **$100 = 2^2 \cdot 5^2$** (dwa zera to dwie dwójki i dwie piątki).

Zobacz, jak błyskawicznie rozłożysz **$360$** oraz **$700$**:

```derivation
title: Skrót z zerami
parts:
  - label: 'a)'
    task: '360'
    idea: 'Odetnij zero: $360 = 36 \cdot 10$. Zero na końcu to zawsze para $2 \cdot 5$, a $36 = 4 \cdot 9$ rozkładamy osobno.'
    steps:
      - eq: '360 = 36 \cdot 10'
        op: 'Rozkładamy $36 = 2^2 \cdot 3^2$ i $10 = 2 \cdot 5$'
      - eq: '360 = (2^2 \cdot 3^2) \cdot (2 \cdot 5)'
        op: 'Łączymy dwójki'
        why: 'Dwie dwójki i jeszcze jedna dwójka to razem trzy dwójki, czyli $2^3$.'
    final: '360 = 2^3 \cdot 3^2 \cdot 5'
  - label: 'b)'
    task: '700'
    idea: 'Dwa zera na końcu to $100 = 2^2 \cdot 5^2$, a $7$ jest już liczbą pierwszą.'
    steps:
      - eq: '700 = 7 \cdot 100'
        op: 'Zamieniamy $100$ na $2^2 \cdot 5^2$ i ustawiamy czynniki od najmniejszego'
    final: '700 = 2^2 \cdot 5^2 \cdot 7'
```

Co jeszcze daje rozkład na czynniki pierwsze? Pozwala błyskawicznie odpowiadać na pytania o podzielność bez żadnego dzielenia! Spójrz na rozkład liczby $180$:

$$
180 = 2 \cdot 2 \cdot 3 \cdot 3 \cdot 5
$$

- Czy $180$ dzieli się przez **$15$**? Ponieważ $15 = 3 \cdot 5$, sprawdzamy, czy w pudełku z klockami $180$ mamy trójkę i piątkę. **Mamy!** Więc $180$ dzieli się przez $15$ (a wynik to pozostałe klocki: $2 \cdot 2 \cdot 3 = 12$!).
- Czy $180$ dzieli się przez **$8$**? Liczba $8 = 2 \cdot 2 \cdot 2$ potrzebuje **trzech** dwójek, a $180$ ma tylko **dwie** dwójki. **Nie dzieli się!**

```callout
kind: wskazowka
title: Klocki pierwsze zdradzają wszystkie dzielniki!
text: 'Aby liczba $A$ dzieliła się przez liczbę $B$, każdy czynnik pierwszy liczby $B$ musi się zmieścić (w co najmniej takiej samej liczbie sztuk!) w rozkładzie liczby $A$. Ta prosta obserwacja otworzy nam drzwi do NWD i NWW na następnej lekcji!'
```

## Poćwicz w praktyce

```match
title: Połącz liczbę z jej rozkładem na czynniki pierwsze
pairs:
  - { left: '24', right: '$2^3 \cdot 3$' }
  - { left: '36', right: '$2^2 \cdot 3^2$' }
  - { left: '45', right: '$3^2 \cdot 5$' }
  - { left: '50', right: '$2 \cdot 5^2$' }
  - { left: '72', right: '$2^3 \cdot 3^2$' }
  - { left: '100', right: '$2^2 \cdot 5^2$' }
```

```order
title: Rozkład liczby 90 przy pionowej kresce (od najmniejszych czynników)
task: 'Ułóż kolejne kroki dzielenia liczby 90 przez czynniki pierwsze w kolejności rosnącej.'
items:
  - '90 : 2 = 45'
  - '45 : 3 = 15'
  - '15 : 3 = 5'
  - '5 : 5 = 1'
```

```reveal
title: Zadanie 1 – rozkład trzech liczb
prompt: 'Rozłóż na czynniki pierwsze (drzewkiem albo z pionową kreską) i zapisz z potęgami: a) $96$, b) $140$, c) $225$.'
hint: 'Dla $140$ pamiętaj o zerze na końcu ($14 \cdot 10$). Dla $225$ sprawdź podzielność przez $5$ oraz przez $3$.'
parts:
  - label: 'a)'
    task: '96'
    idea: 'Liczba $96$ jest parzysta, więc wyciągamy dwójki, dopóki zostaje liczba parzysta.'
    steps:
      - eq: '96 = 2 \cdot 48 = 2 \cdot 2 \cdot 24 = 2 \cdot 2 \cdot 2 \cdot 12'
        op: 'Rozbijamy $12 = 2 \cdot 6$, a potem $6 = 2 \cdot 3$'
      - eq: '96 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 \cdot 3'
        op: 'Pięć dwójek to $2^5$'
    final: '96 = 2^5 \cdot 3'
  - label: 'b)'
    task: '140'
    idea: 'Odetnij zero: $140 = 14 \cdot 10$. Obie mniejsze liczby od razu rozpadają się na liczby pierwsze.'
    steps:
      - eq: '140 = 14 \cdot 10'
        op: 'Rozkładamy $14 = 2 \cdot 7$ i $10 = 2 \cdot 5$'
      - eq: '140 = (2 \cdot 7) \cdot (2 \cdot 5)'
        op: 'Ustawiamy czynniki od najmniejszego, dwie dwójki to $2^2$'
        why: 'Przy mnożeniu kolejność czynników nie zmienia wyniku, więc możemy je ustawić od najmniejszego.'
    final: '140 = 2^2 \cdot 5 \cdot 7'
  - label: 'c)'
    task: '225'
    idea: 'Suma cyfr $2 + 2 + 5 = 9$ dzieli się przez $3$, więc przy pionowej kresce dzielimy najpierw przez $3$, a potem przez $5$.'
    steps:
      - eq: '225 : 3 = 75'
        op: 'Znów dzielimy przez $3$'
        why: 'Suma cyfr $7 + 5 = 12$ też dzieli się przez $3$.'
      - eq: '75 : 3 = 25'
        op: 'Zostało $25 = 5 \cdot 5$ – zbieramy wszystkie czynniki'
      - eq: '225 = 3 \cdot 3 \cdot 5 \cdot 5'
        op: 'Dwie trójki to $3^2$, dwie piątki to $5^2$'
    final: '225 = 3^2 \cdot 5^2'
```

```reveal
title: Zadanie 2 – wykryj błędy w rozkładach
prompt: |
  Antek zapisał trzy „rozkłady na czynniki pierwsze”, ale w każdym z nich coś jest nie tak. Popraw każdy zapis:
  a) $48 = 2 \cdot 4 \cdot 6$
  b) $54 = 2 \cdot 3 \cdot 9$
  c) $63 = 1 \cdot 3 \cdot 3 \cdot 7$
hint: 'Sprawdź, czy wszystkie czynniki po prawej stronie są naprawdę liczbami pierwszymi!'
parts:
  - label: 'a)'
    task: '48 = 2 \cdot 4 \cdot 6'
    idea: 'Liczby $4$ i $6$ nie są pierwsze, a w rozkładzie mogą zostać tylko liczby pierwsze. Rozbijamy $4 = 2 \cdot 2$ i $6 = 2 \cdot 3$.'
    steps:
      - eq: '48 = 2 \cdot (2 \cdot 2) \cdot (2 \cdot 3)'
        op: 'Są cztery dwójki i jedna trójka'
    final: '48 = 2^4 \cdot 3'
  - label: 'b)'
    task: '54 = 2 \cdot 3 \cdot 9'
    idea: 'Liczba $9$ nie jest pierwsza, bo $9 = 3 \cdot 3$ – rozbijamy ją dalej.'
    steps:
      - eq: '54 = 2 \cdot 3 \cdot 3 \cdot 3'
        op: 'Trzy trójki to $3^3$'
    final: '54 = 2 \cdot 3^3'
  - label: 'c)'
    task: '63 = 1 \cdot 3 \cdot 3 \cdot 7'
    idea: 'Jedynka nie jest liczbą pierwszą, więc nigdy nie wpisujemy jej do rozkładu. Usuwamy ją, reszta czynników jest dobra.'
    steps:
      - eq: '63 = 3 \cdot 3 \cdot 7'
        op: 'Dwie trójki to $3^2$'
    final: '63 = 3^2 \cdot 7'
```

```reveal
title: Zadanie 3 – podzielność prosto z kodu DNA!
prompt: 'Liczba $A$ ma rozkład na czynniki pierwsze $A = 2 \cdot 2 \cdot 3 \cdot 5 \cdot 7$. Bez obliczania samej liczby $A$ odpowiedz, czy $A$ dzieli się przez: a) $14$, b) $20$, c) $9$, d) $35$?'
hint: 'Rozłóż każdy pytany dzielnik na czynniki pierwsze i sprawdź, czy wszystkie jego klocki znajdują się w rozkładzie liczby $A$.'
parts:
  - label: 'a) Czy $A$ dzieli się przez $14$?'
    idea: 'Rozłóż $14$ na czynniki pierwsze i sprawdź, czy każdy z nich jest w rozkładzie $A = 2 \cdot 2 \cdot 3 \cdot 5 \cdot 7$.'
    steps:
      - eq: '14 = 2 \cdot 7'
        note: 'W rozkładzie $A$ jest dwójka i jest siódemka.'
    final: '\text{tak, } A \text{ dzieli się przez } 14'
  - label: 'b) Czy $A$ dzieli się przez $20$?'
    steps:
      - eq: '20 = 2 \cdot 2 \cdot 5'
        note: 'W rozkładzie $A$ są dwie dwójki i piątka.'
    final: '\text{tak, } A \text{ dzieli się przez } 20'
  - label: 'c) Czy $A$ dzieli się przez $9$?'
    steps:
      - eq: '9 = 3 \cdot 3'
        note: 'Potrzebne są dwie trójki, a w rozkładzie $A$ jest tylko **jedna**.'
    final: '\text{nie, } A \text{ nie dzieli się przez } 9'
  - label: 'd) Czy $A$ dzieli się przez $35$?'
    steps:
      - eq: '35 = 5 \cdot 7'
        note: 'W rozkładzie $A$ jest piątka i jest siódemka.'
    final: '\text{tak, } A \text{ dzieli się przez } 35'
```

## Sprawdź się

```quiz
title: Rozkład liczby na czynniki pierwsze
questions:
  - question: 'Który zapis jest poprawnym rozkładem liczby 40 na czynniki pierwsze?'
    options:
      - text: '$2 \cdot 2 \cdot 2 \cdot 5$'
        correct: true
      - text: '$4 \cdot 2 \cdot 5$'
        feedback: 'Liczba $4$ jest złożona – trzeba ją jeszcze rozbić na $2 \cdot 2$!'
      - text: '$2 \cdot 2 \cdot 10$'
        feedback: 'Liczba $10$ jest złożona ($10 = 2 \cdot 5$).'
      - text: '$1 \cdot 2 \cdot 2 \cdot 2 \cdot 5$'
        feedback: 'Jedynka nie jest liczbą pierwszą, więc nie wpisujemy jej do rozkładu.'
    explanation: |
      Rozkładamy $40$ aż do samych liczb pierwszych:

      $$
      40 = 8 \cdot 5
      $$

      $$
      40 = 2 \cdot 2 \cdot 2 \cdot 5 = 2^3 \cdot 5
      $$

      Wszystkie czynniki ($2$ i $5$) są liczbami pierwszymi.
  - question: 'Jaką liczbę ukryto w rozkładzie $2^2 \cdot 3 \cdot 7$?'
    options:
      - text: '84'
        correct: true
      - text: '42'
        feedback: 'Pamiętaj, że $2^2 = 4$, a nie $2$: liczymy $4 \cdot 3 \cdot 7$.'
      - text: '63'
        feedback: '$63 = 3^2 \cdot 7$.'
      - text: '126'
        feedback: '$126 = 2 \cdot 3^2 \cdot 7$.'
    explanation: |
      Najpierw obliczamy potęgę $2^2 = 4$:

      $$
      2^2 \cdot 3 \cdot 7 = 4 \cdot 3 \cdot 7
      $$

      Mnożymy kolejno od lewej:

      $$
      4 \cdot 3 = 12
      $$

      $$
      12 \cdot 7 = 84
      $$
  - question: 'Który rozkład na czynniki pierwsze odpowiada liczbie 120?'
    options:
      - text: '$2^3 \cdot 3 \cdot 5$'
        correct: true
      - text: '$2^2 \cdot 3 \cdot 5$'
        feedback: '$2^2 \cdot 3 \cdot 5 = 4 \cdot 15 = 60$, brakuje jeszcze jednej dwójki.'
      - text: '$2^2 \cdot 3^2 \cdot 5$'
        feedback: '$4 \cdot 9 \cdot 5 = 180$.'
      - text: '$2 \cdot 3 \cdot 4 \cdot 5$'
        feedback: 'Iloczyn daje $120$, ale $4$ nie jest liczbą pierwszą!'
    explanation: |
      Korzystamy ze skrótu z zerem ($10 = 2 \cdot 5$):

      $$
      120 = 12 \cdot 10
      $$

      Rozkładamy oba czynniki:

      $$
      120 = (2^2 \cdot 3) \cdot (2 \cdot 5)
      $$

      Łączymy dwójki razem:

      $$
      120 = 2^3 \cdot 3 \cdot 5
      $$
  - question: 'Wiadomo, że $N = 2^3 \cdot 3 \cdot 5^2$. Która z poniższych liczb NIE jest dzielnikiem liczby $N$?'
    options:
      - text: '9'
        correct: true
      - text: '8'
        feedback: '$8 = 2^3$ mieści się w rozkładzie $N$, więc $8$ dzieli $N$.'
      - text: '15'
        feedback: '$15 = 3 \cdot 5$ mieści się w rozkładzie $N$, więc $15$ dzieli $N$.'
      - text: '25'
        feedback: '$25 = 5^2$ mieści się w rozkładzie $N$, więc $25$ dzieli $N$.'
    explanation: 'Liczba $9 = 3^2$ wymaga dwóch trójek, a w rozkładzie $N$ występuje tylko jedna trójka.'
  - question: 'Ile różnych liczb pierwszych występuje w rozkładzie liczby 300?'
    options:
      - text: '3'
        correct: true
      - text: '5'
        feedback: 'Wszystkich czynników razem jest pięć ($2, 2, 3, 5, 5$), ale pytanie dotyczy **różnych** liczb pierwszych!'
      - text: '2'
        feedback: 'Oprócz $2$ i $5$ (z setki) mamy też czynnik $3$!'
      - text: '4'
    explanation: |
      Odcinamy dwa zera ($100 = 2^2 \cdot 5^2$):

      $$
      300 = 3 \cdot 100
      $$

      $$
      300 = 2^2 \cdot 3 \cdot 5^2
      $$

      Występują dokładnie trzy różne liczby pierwsze: $2$, $3$ i $5$.
```

## Podsumowanie

- **Rozkład na czynniki pierwsze** to zapisanie liczby jako iloczynu wyłącznie **liczb pierwszych** (bez jedynki!).
- Każda liczba złożona ma **jeden niepowtarzalny** rozkład na czynniki pierwsze (niezależnie od tego, od jakiego dzielenia zaczniesz).
- Możesz używać **drzewka rozkładu** (wygodne w pamięci) albo **pionowej kreski** (niezawodne przy dużych liczbach) – wynik warto skrócić zapisem potęgowym (np. $72 = 2^3 \cdot 3^2$).
- Jedno zero na końcu liczby daje od razu parę **$2 \cdot 5$**, a dwa zera dają **$2^2 \cdot 5^2$**.
- Z rozkładu na czynniki pierwsze łatwo sprawdzisz podzielność przez dowolną liczbę bez wykonywania dzielenia.
