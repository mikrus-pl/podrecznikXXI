---
title: 'Rozwiązywanie równań z nawiasami i ułamkami'
requirements: ["kl7-8.VI.2", "kl7-8.VI.3"]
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

```derivation
title: 'Przykład 1 – Równanie z nawiasami po obu stronach'
task: '3(2x - 4) - (x - 5) = 2(x + 1) + 3'
idea: 'Równanie jest jak waga w równowadze: wolno zrobić to samo z obiema stronami – dodać, odjąć, pomnożyć albo podzielić przez tę samą liczbę (różną od zera). Idziemy według planu: nawiasy, redukcja, $x$ na jedną stronę i liczby na drugą, dzielenie.'
steps:
  - eq: '3(2x - 4) - (x - 5) = 2(x + 1) + 3'
    op: 'Opuszczamy nawiasy po obu stronach'
    why: 'Liczba przed nawiasem mnoży **każdy** wyraz w środku: $3(2x - 4) = 6x - 12$. Minus przed nawiasem działa jak mnożenie przez $-1$, więc zmienia znak każdego wyrazu: $-(x - 5) = -x + 5$.'
  - eq: '6x - 12 - x + 5 = 2x + 2 + 3'
    op: 'Redukujemy wyrazy podobne po każdej stronie'
    why: 'Wyrazy z $x$ łączymy osobno, same liczby osobno – jak paczki z paczkami i odważniki z odważnikami: $6x - x = 5x$, $-12 + 5 = -7$, a po prawej $2 + 3 = 5$.'
  - eq: '5x - 7 = 2x + 5'
    op: 'Odejmujemy $2x$ od obu stron ($\mid -2x$)'
    why: 'Zdejmujemy z obu szalek po $2x$ – równowaga zostaje, a $x$ zostaje już tylko po lewej stronie: $5x - 2x = 3x$.'
  - eq: '3x - 7 = 5'
    op: 'Dodajemy $7$ do obu stron ($\mid +7$)'
    why: 'Po lewej $-7 + 7 = 0$, więc zostaje samo $3x$. W skrócie mówi się, że $-7$ „przeszło” na drugą stronę ze zmienionym znakiem – naprawdę dodaliśmy $7$ po obu stronach.'
  - eq: '3x = 12'
    op: 'Dzielimy obie strony przez $3$ ($\mid :3$)'
    why: 'Trzy jednakowe $x$ to razem $12$, więc jedno $x$ to trzy razy mniej.'
  - eq: 'x = 4'
  - label: 'Sprawdzenie'
    text: 'Wstawiamy $x = 4$ do równania wyjściowego – osobno lewą i prawą stronę:'
    eq: 'L = 3(2 \cdot 4 - 4) - (4 - 5) = 3 \cdot 4 - (-1)'
    op: 'Odejmujemy liczbę ujemną'
    why: 'Odjąć $-1$ to tyle samo, co dodać $1$: $-(-1) = +1$.'
  - eq: 'L = 12 + 1 = 13'
  - eq: 'P = 2(4 + 1) + 3 = 10 + 3 = 13'
    note: 'Mamy **$L = P = 13$** – zgadza się!'
final: 'x = 4'
result: 'Jedynym rozwiązaniem równania jest **$x = 4$**.'
```

## Sztuczka na ułamki: mnożenie przez NWW mianowników

Ułamki w równaniu potrafią spowolnić rachunki i zachęcić do pomyłek. Na szczęście możesz pozbyć się ich **wszystkich naraz w jednym ruchu**! Wystarczy pomnożyć obie strony równania przez **najmniejszą wspólną wielokrotność (NWW)** wszystkich mianowników.

```derivation
title: 'Przykład 2 – Równanie z ułamkami (mnożenie przez NWW)'
task: '\frac{x + 1}{2} - \frac{x - 3}{3} = 2'
idea: 'Ułamki znikną, gdy obie strony pomnożymy przez liczbę, która dzieli się przez każdy mianownik – najmniejsza taka to $\text{NWW}(2, 3) = 6$. Mnożymy **każdy** składnik po obu stronach, także samotne $2$ po prawej – inaczej waga straci równowagę.'
steps:
  - eq: '\frac{x + 1}{2} - \frac{x - 3}{3} = 2'
    op: 'Mnożymy obie strony przez $6$ ($\mid \cdot 6$)'
    why: 'Pomnożyć całą lewą stronę to pomnożyć każdy jej składnik – stąd $6$ przy obu ułamkach. Prawą stronę też mnożymy przez $6$, choć nie ma tam ułamka.'
  - eq: '6 \cdot \frac{x + 1}{2} - 6 \cdot \frac{x - 3}{3} = 6 \cdot 2'
    op: 'Skracamy: $\frac{6}{2} = 3$ oraz $\frac{6}{3} = 2$'
    why: '$6 \cdot \frac{x + 1}{2}$ to $6$ razy połowa licznika, czyli $3$ razy cały licznik. Licznik bierzemy w nawias, bo mnożymy go **całego** – przy $x - 3$ nawias chroni przed błędem ze znakiem minus.'
  - eq: '3(x + 1) - 2(x - 3) = 12'
    op: 'Opuszczamy nawiasy'
    why: '$3$ mnoży każdy wyraz pierwszego nawiasu, a $-2$ (razem z minusem) każdy wyraz drugiego: $-2 \cdot x = -2x$ i $-2 \cdot (-3) = +6$ – minus razy minus daje plus.'
  - eq: '3x + 3 - 2x + 6 = 12'
    op: 'Redukujemy wyrazy podobne: $3x - 2x = x$, $3 + 6 = 9$'
  - eq: 'x + 9 = 12'
    op: 'Odejmujemy $9$ od obu stron ($\mid -9$)'
    why: 'Zdejmujemy po $9$ z obu szalek – po lewej zostaje samo $x$.'
  - eq: 'x = 3'
  - label: 'Sprawdzenie'
    eq: 'L = \frac{3 + 1}{2} - \frac{3 - 3}{3} = \frac{4}{2} - \frac{0}{3} = 2 - 0 = 2'
    note: 'Prawa strona wynosi $P = 2$, więc **$L = P$** – świetnie!'
final: 'x = 3'
result: 'Rozwiązaniem równania jest **$x = 3$**.'
```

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

```derivation
title: 'Przykład 3 – Rozwiązywanie proporcji'
task: '\frac{x + 2}{3} = \frac{2x - 1}{5}'
idea: 'Proporcja to równanie z ułamkami, więc pozbywamy się mianowników tak jak wcześniej: mnożymy obie strony przez $\text{NWW}(3, 5) = 15$. Wychodzi dokładnie to samo, co mnożenie „na krzyż”.'
steps:
  - eq: '\frac{x + 2}{3} = \frac{2x - 1}{5}'
    op: 'Mnożymy obie strony przez $15$ ($\mid \cdot 15$)'
    why: 'Po lewej $15 : 3 = 5$, więc zostaje $5(x + 2)$; po prawej $15 : 5 = 3$, więc zostaje $3(2x - 1)$. Każdy licznik mnoży się przez mianownik z drugiej strony – stąd nazwa „na krzyż”. Całe liczniki bierzemy w nawiasy.'
  - eq: '5(x + 2) = 3(2x - 1)'
    op: 'Opuszczamy nawiasy'
    why: 'Liczba przed nawiasem mnoży każdy wyraz w środku: $5 \cdot x + 5 \cdot 2$ oraz $3 \cdot 2x - 3 \cdot 1$.'
  - eq: '5x + 10 = 6x - 3'
    op: 'Odejmujemy $5x$ od obu stron ($\mid -5x$)'
    why: 'Wyrazy z $x$ zbieramy po prawej stronie, bo tam jest ich więcej ($6x > 5x$) – zostanie dodatnie $x$, bez minusa.'
  - eq: '10 = x - 3'
    op: 'Dodajemy $3$ do obu stron ($\mid +3$)'
    why: 'Po prawej $-3 + 3 = 0$, więc zostaje samo $x$.'
  - eq: '13 = x'
    op: 'Zapisujemy w zwykłej kolejności'
  - eq: 'x = 13'
  - label: 'Sprawdzenie'
    eq: 'L = \frac{13 + 2}{3} = \frac{15}{3} = 5'
  - eq: 'P = \frac{2 \cdot 13 - 1}{5} = \frac{25}{5} = 5'
    note: 'Mamy **$L = P = 5$** – idealnie!'
final: 'x = 13'
result: 'Rozwiązaniem proporcji jest **$x = 13$**.'
```

### Redukujące się kwadraty niewiadomej

Na pierwszy rzut oka poniższe równanie wygląda na równanie drugiego stopnia, ale zobacz, co się stanie po wymnożeniu nawiasów:

```derivation
title: 'Przykład 4 – Równanie z redukującym się x²'
task: '(x + 3)(x - 1) = x^2 + 5'
idea: 'Wymnażamy nawiasy: każdy wyraz pierwszego nawiasu mnożymy przez każdy wyraz drugiego. Jeśli po obu stronach stanie to samo $x^2$, odejmujemy je od obu stron – zniknie i zostanie zwykłe równanie pierwszego stopnia.'
steps:
  - eq: '(x + 3)(x - 1) = x^2 + 5'
    op: 'Wymnażamy nawiasy po lewej stronie'
    why: 'Nawias $(x - 1)$ mnożymy najpierw przez $x$, potem przez $3$: $x \cdot x = x^2$, $x \cdot (-1) = -x$, $3 \cdot x = 3x$, $3 \cdot (-1) = -3$. Każdy z każdym – cztery iloczyny.'
  - eq: 'x^2 - x + 3x - 3 = x^2 + 5'
    op: 'Redukujemy wyrazy podobne: $-x + 3x = 2x$'
  - eq: 'x^2 + 2x - 3 = x^2 + 5'
    op: 'Odejmujemy $x^2$ od obu stron ($\mid -x^2$)'
    why: 'Po obu stronach stoi to samo $x^2$ – jak taki sam ciężarek na obu szalkach. Zdejmujemy go z obu, równowaga zostaje i zostaje równanie pierwszego stopnia.'
  - eq: '2x - 3 = 5'
    op: 'Dodajemy $3$ do obu stron ($\mid +3$)'
    why: 'Po lewej $-3 + 3 = 0$, więc zostaje samo $2x$.'
  - eq: '2x = 8'
    op: 'Dzielimy obie strony przez $2$ ($\mid :2$)'
  - eq: 'x = 4'
  - label: 'Sprawdzenie'
    eq: 'L = (4 + 3)(4 - 1) = 7 \cdot 3 = 21'
  - eq: 'P = 4^2 + 5 = 16 + 5 = 21'
    note: 'Mamy **$L = P = 21$** – zgadza się!'
final: 'x = 4'
result: 'Rozwiązaniem równania jest **$x = 4$**.'
```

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
idea: 'Najpierw opuszczamy nawiasy – drugi mnożymy przez $-2$, razem z minusem. Potem jak na wadze: dodajemy to samo do obu stron, a na końcu dzielimy obie strony przez liczbę stojącą przy $x$.'
steps:
  - eq: '4(x - 2) - 2(3x - 1) = -10'
    op: 'Opuszczamy oba nawiasy'
    why: 'Pierwszy nawias mnożymy przez $4$, a drugi przez $-2$: $-2 \cdot 3x = -6x$ i $(-2) \cdot (-1) = +2$ – minus razy minus daje plus.'
  - eq: '4x - 8 - 6x + 2 = -10'
    op: 'Redukujemy wyrazy podobne: $4x - 6x = -2x$, $-8 + 2 = -6$'
  - eq: '-2x - 6 = -10'
    op: 'Dodajemy $6$ do obu stron ($\mid +6$)'
    why: 'Po lewej $-6 + 6 = 0$ i zostaje sam wyraz z $x$; po prawej $-10 + 6 = -4$.'
  - eq: '-2x = -4'
    op: 'Dzielimy obie strony przez $-2$ ($\mid :(-2)$)'
    why: 'Dzielimy przez liczbę stojącą przy $x$ – razem z jej znakiem. Iloraz dwóch liczb ujemnych jest dodatni: $(-4) : (-2) = 2$.'
  - eq: 'x = 2'
  - label: 'Sprawdzenie'
    eq: 'L = 4(2 - 2) - 2(3 \cdot 2 - 1) = 4 \cdot 0 - 2 \cdot 5 = 0 - 10 = -10'
    note: 'Prawa strona to $P = -10$, więc **$L = P$**!'
final: 'x = 2'
result: 'Rozwiązaniem równania jest **$x = 2$**.'
```

```reveal
title: 'Zadanie 2 – równanie z ułamkami'
prompt: 'Rozwiąż równanie $\frac{x + 3}{4} - \frac{x - 2}{3} = 1$.'
hint: 'Pomnóż obie strony przez $\text{NWW}(4, 3) = 12$ i nie zapomnij pomnożyć jedynki po prawej stronie!'
idea: 'Pozbywamy się ułamków jednym ruchem: mnożymy obie strony przez $\text{NWW}(4, 3) = 12$ – liczbę, która dzieli się przez oba mianowniki. Dalej już zwykłe równanie: nawiasy, redukcja, waga.'
steps:
  - eq: '\frac{x + 3}{4} - \frac{x - 2}{3} = 1'
    op: 'Mnożymy obie strony przez $12$ ($\mid \cdot 12$)'
    why: 'Mnożymy **każdy** składnik – oba ułamki i jedynkę po prawej. Gdyby jedynka została bez zmian, strony przestałyby być równe.'
  - eq: '12 \cdot \frac{x + 3}{4} - 12 \cdot \frac{x - 2}{3} = 12 \cdot 1'
    op: 'Skracamy: $\frac{12}{4} = 3$ oraz $\frac{12}{3} = 4$'
    why: '$12 \cdot \frac{x + 3}{4}$ to $12$ razy ćwiartka licznika, czyli $3$ razy cały licznik. Liczniki bierzemy w nawiasy, bo mnożymy je całe.'
  - eq: '3(x + 3) - 4(x - 2) = 12'
    op: 'Opuszczamy nawiasy'
    why: 'Drugi nawias mnożymy przez $-4$, razem z minusem przed nim: $-4 \cdot x = -4x$ i $(-4) \cdot (-2) = +8$.'
  - eq: '3x + 9 - 4x + 8 = 12'
    op: 'Redukujemy wyrazy podobne: $3x - 4x = -x$, $9 + 8 = 17$'
  - eq: '-x + 17 = 12'
    op: 'Odejmujemy $17$ od obu stron ($\mid -17$)'
    why: 'Po lewej $17 - 17 = 0$ – zostaje sam wyraz z $x$; po prawej $12 - 17 = -5$.'
  - eq: '-x = -5'
    op: 'Mnożymy obie strony przez $-1$ ($\mid \cdot (-1)$)'
    why: '$-x$ to $(-1) \cdot x$. Mnożąc obie strony przez $-1$, zmieniamy znak po obu stronach naraz – równość zostaje, a po lewej mamy samo $x$.'
  - eq: 'x = 5'
  - label: 'Sprawdzenie'
    eq: 'L = \frac{5 + 3}{4} - \frac{5 - 2}{3} = \frac{8}{4} - \frac{3}{3} = 2 - 1 = 1'
    note: 'Prawa strona to $P = 1$, więc **$L = P$**!'
final: 'x = 5'
result: 'Rozwiązaniem równania jest **$x = 5$**.'
```

```reveal
title: 'Zadanie 3 – niespodzianka z redukcją x²'
prompt: 'Uprość i rozstrzygnij, ile rozwiązań ma równanie $(x + 4)(x - 2) = x(x + 2) - 8$.'
hint: 'Wymnóż oba nawiasy po lewej i nawias po prawej stronie, a potem odejmij $x^2$ od obu stron.'
idea: 'Wymnażamy nawiasy po obu stronach i porządkujemy. Gdy po odjęciu tych samych wyrazów od obu stron $x$ znika, patrzymy na to, co zostało: równość zawsze prawdziwa znaczy, że pasuje każda liczba; równość fałszywa – że nie pasuje żadna.'
steps:
  - eq: '(x + 4)(x - 2) = x(x + 2) - 8'
    op: 'Wymnażamy nawiasy po obu stronach'
    why: 'Po lewej każdy wyraz pierwszego nawiasu mnożymy przez każdy wyraz drugiego: $x^2 - 2x + 4x - 8$. Po prawej $x$ mnoży oba wyrazy nawiasu: $x \cdot x + x \cdot 2 = x^2 + 2x$.'
  - eq: 'x^2 - 2x + 4x - 8 = x^2 + 2x - 8'
    op: 'Redukujemy wyrazy podobne po lewej: $-2x + 4x = 2x$'
  - eq: 'x^2 + 2x - 8 = x^2 + 2x - 8'
    op: 'Odejmujemy $x^2$ od obu stron ($\mid -x^2$)'
    why: 'Obie strony są identyczne – na obu szalkach leży dokładnie to samo. Zdejmujemy z każdej po $x^2$, potem po $2x$.'
  - eq: '2x - 8 = 2x - 8'
    op: 'Odejmujemy $2x$ od obu stron ($\mid -2x$)'
  - eq: '-8 = -8'
    note: 'Po dodaniu $8$ do obu stron dostajemy $0 = 0$ – zdanie zawsze prawdziwe, bez względu na to, jakie było $x$!'
final: '\text{każda liczba } x \text{ jest rozwiązaniem}'
result: 'Otrzymaliśmy równość zawsze prawdziwą, więc jest to **równanie tożsamościowe** – ma **nieskończenie wiele rozwiązań** (spełnia je każda liczba).'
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
    explanation: |
      Opuszczamy nawias (pamiętając, że $-2 \cdot (-3) = +6$):

      $$
      5 - 2x + 6 = 7
      $$

      Redukujemy wyrazy podobne po lewej stronie:

      $$
      11 - 2x = 7
      $$

      Odejmujemy $11$ od obu stron i dzielimy przez $-2$:

      $$
      -2x = -4
      $$

      $$
      x = 2
      $$
  - question: 'Rozwiązaniem proporcji $\frac{x - 1}{2} = \frac{x + 5}{4}$ jest:'
    options:
      - text: '$x = 7$'
        correct: true
      - text: '$x = 3$'
        feedback: 'Sprawdź podstawiając $x = 3$: $L = \frac{2}{2} = 1$, a $P = \frac{8}{4} = 2$.'
      - text: '$x = -7$'
      - text: '$x = 6$'
    explanation: |
      Mnożymy obie strony przez $4$:

      $$
      2(x - 1) = x + 5
      $$

      Opuszczamy nawias:

      $$
      2x - 2 = x + 5
      $$

      Odejmujemy $x$ i dodajemy $2$ do obu stron:

      $$
      x = 7
      $$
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
    explanation: |
      Wymnażamy nawias po lewej stronie:

      $$
      x^2 + 5x = x^2 + 3x + 10
      $$

      Odejmujemy $x^2$ od obu stron:

      $$
      5x = 3x + 10
      $$

      Odejmujemy $3x$ i dzielimy obie strony przez $2$:

      $$
      2x = 10
      $$

      $$
      x = 5
      $$
```

## Podsumowanie

- W **metodzie równań równoważnych** wykonujesz to samo działanie na obu stronach równania (dodawanie, odejmowanie, mnożenie lub dzielenie przez liczbę różną od zera).
- Aby błyskawicznie pozbyć się ułamków, pomnóż **wszystkie składniki** obu stron równania przez **NWW mianowników** i pamiętaj o nawiasach wokół liczników.
- Równania z proporcjami lub z identycznym składnikiem $x^2$ po obu stronach dają się w prosty sposób sprowadzić do równań pierwszego stopnia.
- Każde równanie pierwszego stopnia kończy się jednym z trzech wyników: **równanie oznaczone** (jedno rozwiązanie), **tożsamościowe** (np. $0 = 0$, nieskończenie wiele rozwiązań) albo **sprzeczne** (np. $0 = 5$, brak rozwiązań).
