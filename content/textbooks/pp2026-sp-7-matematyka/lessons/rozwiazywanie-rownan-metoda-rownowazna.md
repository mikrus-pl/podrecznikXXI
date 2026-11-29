---
title: 'Rozwiązywanie równań z nawiasami i ułamkami'
requirements: ["kl7-8.2.11"]
minutes: 45
status: szkic
goals:
  - 'rozwiążesz równanie pierwszego stopnia z niewiadomą po obu stronach i z nawiasami metodą równań równoważnych,'
  - 'pozbędziesz się ułamków z równania w jednym kroku przez obustronne pomnożenie przez NWW mianowników,'
  - 'rozwiążesz proste równania sprowadzalne do równań pierwszego stopnia (proporcje oraz równania, w których redukuje się x²),'
  - 'rozpoznasz i zinterpretujesz równanie oznaczone, tożsamościowe oraz sprzeczne.'
keywords: [metoda równań równoważnych, równanie pierwszego stopnia, NWW mianowników, proporcja, równanie oznaczone, równanie tożsamościowe, równanie sprzeczne]
---

## Zasada wagi, czyli jak nie zgubić równowagi

```scene
model: matematyka/rownanie-krok-po-kroku
title: 'Waga: 3x + 4 = x + 10'
caption: 'Każdy ruch wykonuj na obu szalkach naraz – wtedy waga zostaje w równowadze. Mała kostka to 1 kg.'
height: 460
params: { tryb: waga, rownanie: '3x+4=x+10' }
controls:
  - { id: zajrzyj, label: Zajrzyj do paczek, type: toggle, value: false }
steps:
  - title: Waga w równowadze
    text: 'Po lewej $3$ paczki i $4\ \text{kg}$, po prawej $1$ paczka i $10\ \text{kg}$. Waga stoi prosto: $3x + 4 = x + 10$.'
    state: { krok: 0, zajrzyj: false }
  - title: Po jednej paczce z obu stron
    text: 'Zdejmujemy po jednej paczce z każdej szalki. Zostaje $2x + 4 = 10$ – równowaga jest dalej.'
    state: { krok: 1, zajrzyj: false }
  - title: Po 4 kg z obu stron
    text: 'Zdejmujemy po $4\ \text{kg}$: $2x = 6$. Kreski dzielą obie szalki na dwie równe części.'
    state: { krok: 2, zajrzyj: false }
  - title: Połowa z każdej szalki
    text: 'Zostawiamy po połowie z obu stron: $x = 3$. Jedna paczka waży $3\ \text{kg}$.'
    state: { krok: 3, zajrzyj: false }
  - title: Zajrzyj do paczek
    text: 'W każdej paczce są $3$ kostki po $1\ \text{kg}$. Lewa szalka: $3 \cdot 3 + 4 = 13$, prawa: $3 + 10 = 13$.'
    state: { krok: 0, zajrzyj: true }
parts:
  - id: belka
    name: Belka i wskazówka
    text: 'Gdy obie szalki ważą tyle samo, belka jest pozioma, a wskazówka stoi pionowo.'
  - id: lewa
    name: Lewa szalka
    text: 'Lewa strona równania.'
  - id: prawa
    name: Prawa szalka
    text: 'Prawa strona równania – tu też leży paczka $x$.'
  - id: pudelko
    name: Paczka x
    text: 'Paczka o nieznanej masie – to **niewiadoma** $x$. Wszystkie paczki ważą tyle samo.'
  - id: odwaznik
    name: Odważnik
    text: 'Każda kostka to $1\ \text{kg}$, w wieżyczkach po $5$.'
  - id: zapis
    name: Zapis równania
    text: 'Zmienia się razem z szalkami. Nad nim – poprzednie równanie i wykonany ruch.'
  - id: ruchy
    name: Ruchy
    text: 'Ten sam ruch na obu szalkach zachowuje równowagę.'
```

Wyobraź sobie starą wagę szalkową, która stoi idealnie prosto. Na lewej szalce leżą $3$ jednakowe tajemnicze paczki ($3x$) i odważnik $4\ \text{kg}$, a na prawej – $1$ taka sama paczka ($x$) i odważnik $10\ \text{kg}$.

Jak ustalić wagę jednej paczki bez zgadywania? Wystarczy zdejmować z obu szalek **dokładnie to samo**! Zdejmujesz po jednej paczce z każdej strony – zostają $2$ paczki i $4\ \text{kg}$ przeciwko $10\ \text{kg}$. Zdejmujesz po $4\ \text{kg}$ – zostają $2$ paczki przeciwko $6\ \text{kg}$. Dzielisz zawartość obu szalek na pół i od razu widzisz: jedna paczka waży $3\ \text{kg}$!

Na tym polega **metoda równań równoważnych**: do obu stron równania wolno dodać lub odjąć tę samą liczbę bądź wyrażenie, a także pomnożyć lub podzielić obie strony przez tę samą liczbę **różną od zera**. Rozwiązanie równania nie zmienia się przy tym ani o włos!

## Równania z niewiadomą po obu stronach i z nawiasami

Gdy w równaniu pojawiają się nawiasy i niewiadoma stoi po obu stronach znaku równości, najbezpieczniej działać według stałego planu.

```steps
title: 'Plan rozwiązywania równania z nawiasami'
steps:
  - icon: '1️⃣'
    title: 'Opuść nawiasy'
    text: 'Pomnóż liczby przed nawiasami przez każdy składnik w środku. Uważaj na **minus przed nawiasem** – zmienia znak każdego wyrazu w nawiasie!'
  - icon: '2️⃣'
    title: 'Zredukuj wyrazy podobne po każdej stronie'
    text: 'Uporządkuj osobno lewą stronę i osobno prawą stronę – połącz wyrazy z $x$ oraz same liczby.'
  - icon: '3️⃣'
    title: 'Zgrupuj niewiadome po jednej, a liczby po drugiej stronie'
    text: 'Dodaj lub odejmij obustronnie odpowiednie wyrazy (w skrócie: wyraz przeniesiony na drugą stronę zmienia znak na przeciwny).'
  - icon: '4️⃣'
    title: 'Podziel przez liczbę stojącą przy x'
    text: 'Gdy otrzymasz np. $3x = 12$, podziel obie strony przez $3$, aby wyznaczyć $x = 4$. Na koniec sprawdź wynik w równaniu wyjściowym!'
done: 'Ten schemat działa zawsze!'
```

```scene
model: matematyka/rownanie-krok-po-kroku
title: 'Równanie etapami'
caption: 'Każdy wiersz powstaje z poprzedniego – klikaj „dalej” i patrz, skąd biorą się wyrazy. Niebieskie: wyrazy z x, fioletowe: same liczby.'
height: 470
params: { tryb: etapy, rownanie: nawiasy }
controls:
  - id: rownanie
    label: Przykład
    type: choice
    options:
      - { value: nawiasy, label: 'z nawiasami' }
      - { value: ulamki, label: 'z ułamkami' }
      - { value: proporcja, label: 'proporcja' }
      - { value: kwadraty, label: 'z x², które się redukuje' }
steps:
  - title: Równanie z nawiasami
    text: 'Niewiadoma stoi po obu stronach, są trzy nawiasy. Idziemy według planu.'
    state: { rownanie: nawiasy, etap: 0 }
  - title: Opuszczamy nawiasy
    text: 'Łuki: liczba przed nawiasem mnoży **każdy** wyraz w środku. Minus przed nawiasem zmienia oba znaki: $-(x - 5) = -x + 5$.'
    state: { rownanie: nawiasy, etap: 1 }
  - title: Redukujemy wyrazy podobne
    text: 'Po lewej $6x - x = 5x$ oraz $-12 + 5 = -7$, po prawej $2 + 3 = 5$.'
    state: { rownanie: nawiasy, etap: 2 }
  - title: Przenosimy
    text: 'Odejmujemy obustronnie $2x$ i dodajemy obustronnie $7$. Wyraz, który przechodzi na drugą stronę, zmienia znak.'
    state: { rownanie: nawiasy, etap: 3 }
  - title: Porządkujemy
    text: '$5x - 2x = 3x$ oraz $5 + 7 = 12$, czyli $3x = 12$.'
    state: { rownanie: nawiasy, etap: 4 }
  - title: Dzielimy
    text: 'Dzielimy obie strony przez $3$: $x = 4$.'
    state: { rownanie: nawiasy, etap: 5 }
  - title: Sprawdzenie
    text: 'Wstawiamy $4$ do równania wyjściowego: $L = 13$ i $P = 13$. Rozwiązanie jest dobre.'
    state: { rownanie: nawiasy, etap: 6 }
  - title: Ułamki znikają w jednym ruchu
    text: 'Przykład z ułamkami: **każdy** wyraz – także samotne $2$ po prawej – mnożymy przez $\text{NWW}(2, 3) = 6$. Kolejne etapy odsłonisz przyciskiem „dalej”.'
    state: { rownanie: ulamki, etap: 1 }
parts:
  - id: etap
    name: Etap
    text: 'Co robimy w tym kroku planu.'
  - id: zapis
    name: Zapis jak w zeszycie
    text: 'Znaki $=$ stoją jeden pod drugim. Po prawej, za kreską, zapis działania wykonanego na obu stronach.'
  - id: ruchy
    name: Dalej i wstecz
    text: 'Przejdź do następnego wiersza albo wróć do poprzedniego.'
```

Zobaczmy go w akcji na przykładzie:

$$
3(2x - 4) - (x - 5) = 2(x + 1) + 3
$$

1. Opuszczamy nawiasy (pamiętamy, że $-(x - 5) = -x + 5$):
   $$6x - 12 - x + 5 = 2x + 2 + 3$$
2. Redukujemy wyrazy podobne po obu stronach:
   $$5x - 7 = 2x + 5$$
3. Odejmujemy obustronnie $2x$ i dodajemy obustronnie $7$:
   $$5x - 2x = 5 + 7$$
   $$3x = 12 \quad \Big| :3$$
   $$x = 4$$
4. Szybkie sprawdzenie: $L = 3(8 - 4) - (4 - 5) = 12 - (-1) = 13$; $P = 2(4 + 1) + 3 = 10 + 3 = 13$. Zgadza się!

## Sztuczka na ułamki: mnożenie przez NWW mianowników

Ułamki w równaniu potrafią spowolnić rachunki i zachęcić do pomyłek. Na szczęście możesz pozbyć się ich **wszystkich naraz w jednym ruchu**! Wystarczy pomnożyć obie strony równania przez **najmniejszą wspólną wielokrotność (NWW)** wszystkich mianowników.

Rozwiążmy równanie:

$$
\frac{x + 1}{2} - \frac{x - 3}{3} = 2
$$

Mianowniki to $2$ i $3$, a ich $\text{NWW}(2, 3) = 6$. Mnożymy **każdy** składnik po lewej i prawej stronie przez $6$:

$$
6 \cdot \frac{x + 1}{2} - 6 \cdot \frac{x - 3}{3} = 6 \cdot 2
$$

Po skróceniu ułamków pamiętamy o wzięciu całych liczników w nawiasy!

$$
3(x + 1) - 2(x - 3) = 12
$$
$$
3x + 3 - 2x + 6 = 12
$$
$$
x + 9 = 12
$$
$$
x = 3
$$

Sprawdzenie: $L = \frac{3 + 1}{2} - \frac{3 - 3}{3} = 2 - 0 = 2 = P$. Świetnie!

```callout
kind: uwaga
title: 'Dwa częste błędy przy pozbywaniu się mianowników'
text: |-
  1. **Zapominanie o liczbie bez ułamka:** w równaniu $\frac{x+1}{2} - \frac{x-3}{3} = 2$ liczbę $2$ też trzeba pomnożyć przez $6$ (daje $12$, nie $2$!).
  2. **Brak nawiasu wokół licznika po minusie:** w wyrażeniu $-2(x - 3)$ mnożysz przez $-2$ cały licznik, więc otrzymujesz $-2x + 6$, a nie $-2x - 6$.
```

## Równania sprowadzalne do pierwszego stopnia

Czasami równanie na pierwszy rzut oka wygląda groźniej – ma postać **proporcji** albo zawiera potęgę **$x^2$** – ale po prostym przekształceniu zamienia się w zwykłe równanie pierwszego stopnia!

### Proporcja (równość dwóch ułamków)

$$
\frac{x + 2}{3} = \frac{2x - 1}{5}
$$

Mnożymy obustronnie przez $\text{NWW}(3, 5) = 15$ (co daje dokładnie mnożenie „na krzyż”):

$$
5(x + 2) = 3(2x - 1)
$$
$$
5x + 10 = 6x - 3
$$
$$
10 + 3 = 6x - 5x
$$
$$
x = 13
$$

Sprawdzenie: $L = \frac{13 + 2}{3} = \frac{15}{3} = 5$, $P = \frac{26 - 1}{5} = \frac{25}{5} = 5$. Idealnie!

### Redukujące się kwadraty niewiadomej

Spójrz na równanie:

$$
(x + 3)(x - 1) = x^2 + 5
$$

Wydaje się, że to równanie drugiego stopnia. Wymnóżmy jednak dwa nawiasy po lewej stronie:

$$
x^2 - x + 3x - 3 = x^2 + 5
$$
$$
x^2 + 2x - 3 = x^2 + 5 \quad \Big| -x^2
$$

Po obu stronach stoi dokładnie to samo $x^2$, więc po odjęciu $x^2$ znika bez śladu! Zostaje proste równanie pierwszego stopnia:

$$
2x - 3 = 5 \implies 2x = 8 \implies x = 4
$$

Sprawdzenie: $L = (4 + 3)(4 - 1) = 7 \cdot 3 = 21$, $P = 4^2 + 5 = 16 + 5 = 21$. Zgadza się!

## Trzy możliwe finały każdego równania

Rozwiązując równanie pierwszego stopnia, możesz trafić na jeden z trzech finałów. Nie zdziw się, jeśli litera $x$ nagle całkowicie zniknie – to wcale nie oznacza błędu!

```scene
model: matematyka/rownanie-krok-po-kroku
title: 'Gdy x znika'
caption: 'Dwa równania z tabeli poniżej. Po redukcji x znika – liczy się, czy zostaje zdanie prawdziwe, czy fałszywe.'
height: 460
params: { tryb: etapy, rownanie: tozsamosc }
controls:
  - id: rownanie
    label: Równanie
    type: choice
    options:
      - { value: tozsamosc, label: '2(x + 3) = 2x + 6' }
      - { value: sprzeczne, label: '2(x + 3) = 2x + 11' }
steps:
  - title: Obie strony takie same
    text: 'Po opuszczeniu nawiasu: $2x + 6 = 2x + 6$. Lewa i prawa strona to to samo wyrażenie.'
    state: { rownanie: tozsamosc, etap: 1 }
  - title: Zostaje 0 = 0
    text: 'Odejmujemy $2x$, potem $6$. Litera zniknęła, a $0 = 0$ to zdanie zawsze prawdziwe.'
    state: { rownanie: tozsamosc, etap: 3 }
  - title: Na wadze
    text: 'Dwie paczki i $6\ \text{kg}$ po obu stronach. Ile by ważyła paczka, waga stoi równo.'
    state: { tryb: waga, rownanie: tozsamosc, krok: 0 }
  - title: Każda liczba pasuje
    text: 'Sprawdzamy dowolne liczby – zawsze $L = P$. To **równanie tożsamościowe**.'
    state: { rownanie: tozsamosc, etap: 4 }
  - title: Teraz 2x + 11
    text: 'Po opuszczeniu nawiasu i odjęciu $2x$ zostaje $6 = 11$ – zdanie fałszywe.'
    state: { rownanie: sprzeczne, etap: 2 }
  - title: Żadna liczba nie pasuje
    text: 'Dla każdej liczby prawa strona jest o $5$ większa. To **równanie sprzeczne** – nie ma rozwiązań.'
    state: { rownanie: sprzeczne, etap: 4 }
  - title: Waga nie wyrówna się nigdy
    text: 'Zdejmujemy po dwie paczki: $6\ \text{kg}$ przeciw $11\ \text{kg}$. Masa paczek nie ma już znaczenia – prawa szalka zawsze przeważa.'
    state: { tryb: waga, rownanie: sprzeczne, krok: 1 }
parts:
  - id: etap
    name: Etap
    text: 'Co robimy w tym kroku.'
  - id: zapis
    name: Zapis
    text: 'Skreślone wyrazy $2x$ znikają z obu stron naraz.'
  - id: ruchy
    name: Dalej i wstecz
    text: 'Przejdź do następnego wiersza albo wróć do poprzedniego.'
```

```callout
kind: definicja
title: 'Równanie oznaczone, tożsamościowe i sprzeczne'
text: |-
  - **Równanie oznaczone** ma **dokładnie jedno** rozwiązanie (np. $3x = 12 \implies x = 4$).
  - **Równanie tożsamościowe** ma **nieskończenie wiele** rozwiązań – spełnia je **każda liczba** (po redukcji dostajemy równość zawsze prawdziwą, np. $0 = 0$ lub $5 = 5$).
  - **Równanie sprzeczne** **nie ma żadnego** rozwiązania – żadna liczba go nie spełnia (po redukcji dostajemy równość fałszywą, np. $0 = 5$ lub $-2 = 3$).
```

| typ równania | przykład | po uproszczeniu | liczba rozwiązań |
|---|---|---|---|
| **oznaczone** | $3x - 2 = 10$ | $x = 4$ | dokładnie jedno ($x = 4$) |
| **tożsamościowe** | $2(x + 3) = 2x + 6$ | $0 = 0$ (prawda!) | nieskończenie wiele (każda liczba) |
| **sprzeczne** | $2(x + 3) = 2x + 11$ | $0 = 5$ (fałsz!) | brak rozwiązań ($0$) |

Pomyśl o równaniu sprzecznym na wadze: po lewej masz dwie paczki i $6\ \text{kg}$, a po prawej dwie takie same paczki i $11\ \text{kg}$. Ile musiałaby ważyć paczka, żeby waga się wyrównała? Żadna waga paczki nie sprawi, że $6\ \text{kg}$ zrównoważy $11\ \text{kg}$!

## Poćwicz w praktyce

```order
task: 'Ułóż w poprawnej kolejności kroki rozwiązywania równania z ułamkami i nawiasami.'
items:
  - 'Pomnóż obie strony równania przez NWW wszystkich mianowników.'
  - 'Opuść nawiasy, pamiętając o znakach przed nimi.'
  - 'Zredukuj wyrazy podobne osobno po lewej i po prawej stronie.'
  - 'Przenieś wyrazy z niewiadomą na jedną stronę, a liczby na drugą.'
  - 'Podziel obie strony przez współczynnik przy niewiadomej i sprawdź wynik.'
```

```match
title: 'Połącz każde równanie z jego opisem lub rozwiązaniem'
pairs:
  - { left: '$4(x - 1) = 4x - 4$', right: 'równanie tożsamościowe (nieskończenie wiele rozwiązań)' }
  - { left: '$3x + 7 = 3x - 2$', right: 'równanie sprzeczne (brak rozwiązań)' }
  - { left: '$\frac{x}{4} = \frac{3}{2}$', right: 'równanie oznaczone: $x = 6$' }
  - { left: '$5x - 1 = 2x + 8$', right: 'równanie oznaczone: $x = 3$' }
```

```reveal
title: 'Zadanie 1 – równanie z dwoma nawiasami i minusem'
prompt: 'Rozwiąż równanie $4(x - 2) - 2(3x - 1) = -10$ i sprawdź wynik.'
hint: 'Uważaj na drugi nawias: mnożysz go przez $-2$, więc $-2 \cdot (-1) = +2$.'
answer: |-
  Opuszczamy nawiasy:
  $$4x - 8 - 6x + 2 = -10$$

  Redukujemy wyrazy podobne po lewej stronie:
  $$-2x - 6 = -10 \quad \Big| +6$$
  $$-2x = -4 \quad \Big| :(-2)$$
  $$x = 2$$

  Sprawdzenie: $L = 4(2 - 2) - 2(6 - 1) = 0 - 10 = -10 = P$. Rozwiązanie to **$x = 2$**.
```

```reveal
title: 'Zadanie 2 – równanie z ułamkami'
prompt: 'Rozwiąż równanie $\frac{x + 3}{4} - \frac{x - 2}{3} = 1$.'
hint: 'Pomnóż obie strony przez $\text{NWW}(4, 3) = 12$ i nie zapomnij pomnożyć jedynki po prawej stronie!'
answer: |-
  Mnożymy obie strony przez $12$:
  $$3(x + 3) - 4(x - 2) = 12$$

  Opuszczamy nawiasy:
  $$3x + 9 - 4x + 8 = 12$$
  $$-x + 17 = 12 \quad \Big| -17$$
  $$-x = -5 \quad \Big| \cdot (-1)$$
  $$x = 5$$

  Sprawdzenie: $L = \frac{5 + 3}{4} - \frac{5 - 2}{3} = \frac{8}{4} - \frac{3}{3} = 2 - 1 = 1 = P$. Rozwiązanie to **$x = 5$**.
```

```reveal
title: 'Zadanie 3 – niespodzianka z redukcją x²'
prompt: 'Uprość i rozstrzygnij, ile rozwiązań ma równanie $(x + 4)(x - 2) = x(x + 2) - 8$.'
hint: 'Wymnóż oba nawiasy po lewej i nawias po prawej stronie, a potem odejmij $x^2$ od obu stron.'
answer: |-
  Wymnażamy nawiasy:
  $$x^2 - 2x + 4x - 8 = x^2 + 2x - 8$$
  $$x^2 + 2x - 8 = x^2 + 2x - 8$$

  Odejmujemy $x^2$ i $2x$ od obu stron:
  $$-8 = -8 \quad (\text{lub } 0 = 0)$$

  Otrzymaliśmy równość zawsze prawdziwą! Jest to **równanie tożsamościowe** – ma **nieskończenie wiele rozwiązań** (spełnia je każda liczba).
```

## Sprawdź się

```quiz
title: 'Rozwiązywanie równań metodą równoważną'
questions:
  - question: 'Przez jaką najmniejszą liczbę naturalną warto pomnożyć obie strony równania $\frac{x - 1}{4} + \frac{x}{6} = \frac{5}{3}$, aby pozbyć się wszystkich ułamków?'
    options:
      - text: '$12$'
        correct: true
      - text: '$24$'
        feedback: '$24$ też skróci mianowniki, ale nie jest najmniejszą wspólną wielokrotnością liczb $4$, $6$ i $3$.'
      - text: '$6$'
        feedback: 'Liczba $6$ nie dzieli się bez reszty przez $4$, więc pierwszy ułamek nie zniknie.'
      - text: '$72$'
    explanation: 'Najmniejsza wspólna wielokrotność liczb $4$, $6$ i $3$ wynosi $\text{NWW}(4, 6, 3) = 12$.'
  - question: 'Jakie jest rozwiązanie równania $5 - 2(x - 3) = 7$?'
    options:
      - text: '$x = 2$'
        correct: true
      - text: '$x = -4$'
        feedback: 'Uważaj na znak: $-2 \cdot (-3) = +6$, a nie $-6$.'
      - text: '$x = 1$'
        feedback: 'Po opuszczeniu nawiasu dostajemy $5 - 2x + 6 = 7$, czyli $11 - 2x = 7$.'
      - text: '$x = 9$'
    explanation: 'Mamy $5 - 2x + 6 = 7 \implies 11 - 2x = 7 \implies -2x = -4 \implies x = 2$.'
  - question: 'Rozwiązaniem proporcji $\frac{x - 1}{2} = \frac{x + 5}{4}$ jest:'
    options:
      - text: '$x = 7$'
        correct: true
      - text: '$x = 3$'
        feedback: 'Sprawdź podstawiając $x = 3$: $L = \frac{2}{2} = 1$, a $P = \frac{8}{4} = 2$.'
      - text: '$x = -7$'
      - text: '$x = 6$'
    explanation: 'Mnożąc przez $4$ (lub na krzyż): $2(x - 1) = x + 5 \implies 2x - 2 = x + 5 \implies x = 7$.'
  - question: 'Po przekształceniu równania $3(x + 2) - x = 2(x - 1)$ otrzymano zapis $6 = -2$. Co to oznacza?'
    options:
      - text: 'Równanie jest sprzeczne – nie ma żadnego rozwiązania.'
        correct: true
      - text: 'Równanie jest tożsamościowe – spełnia je każda liczba.'
        feedback: 'Równość $6 = -2$ jest fałszywa, a nie prawdziwa!'
      - text: 'Rozwiązaniem równania jest $x = 0$.'
        feedback: 'Sprawdź $x = 0$ w wyjściowym równaniu: $L = 6$, $P = -2$, więc $0$ go nie spełnia.'
      - text: 'Rozwiązaniem równania jest $x = -3$.'
    explanation: 'Gdy niewiadoma znika i zostaje zdanie fałszywe ($6 = -2$), równanie jest sprzeczne – nie istnieje żadna liczba, która je spełnia.'
  - question: 'Rozwiąż równanie $x(x + 5) = x^2 + 3x + 10$.'
    options:
      - text: '$x = 5$'
        correct: true
      - text: '$x = 2$'
        feedback: 'Po redukcji $x^2$ dostajemy $5x = 3x + 10$, czyli $2x = 10$.'
      - text: '$x = -5$'
      - text: 'Równanie nie ma rozwiązań'
    explanation: 'Po rozwinięciu: $x^2 + 5x = x^2 + 3x + 10$. Odejmujemy $x^2$: $5x = 3x + 10 \implies 2x = 10 \implies x = 5$.'
```

## Podsumowanie

- W **metodzie równań równoważnych** wykonujesz to samo działanie na obu stronach równania (dodawanie, odejmowanie, mnożenie lub dzielenie przez liczbę różną od zera).
- Aby błyskawicznie pozbyć się ułamków, pomnóż **wszystkie składniki** obu stron równania przez **NWW mianowników** i pamiętaj o nawiasach wokół liczników.
- Równania z proporcjami lub z identycznym składnikiem $x^2$ po obu stronach dają się w prosty sposób sprowadzić do równań pierwszego stopnia.
- Każde równanie pierwszego stopnia kończy się jednym z trzech wyników: **równanie oznaczone** (jedno rozwiązanie), **tożsamościowe** (np. $0 = 0$, nieskończenie wiele rozwiązań) albo **sprzeczne** (np. $0 = 5$, brak rozwiązań).
