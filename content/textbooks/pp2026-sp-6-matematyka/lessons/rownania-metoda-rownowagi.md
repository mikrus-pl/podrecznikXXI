---
title: "Równanie jak waga: jak znaleźć ukrytą liczbę"
requirements: ["kl4-6.3.4", "kl4-6.3.5"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, czym jest równanie oraz jego rozwiązanie, korzystając z modelu wagi szalkowej,'
  - 'rozwiążesz proste równania pierwszego stopnia z niewiadomą po jednej stronie metodą równowagi,'
  - 'poradzisz sobie z równaniami zawierającymi ułamek, mnożenie w nawiasie oraz liczby ujemne,'
  - 'wykonasz obowiązkowe sprawdzenie rozwiązania przez porównanie lewej i prawej strony równania.'
keywords: [równanie, niewiadoma, rozwiązanie równania, metoda równowagi, operacje odwrotne, sprawdzenie]
---

## Tajemnica wagi szalkowej

Wyobraź sobie starą wagę szalkową z dwoma talerzami zawieszonymi na idealnie poziomym ramieniu. Na lewej szalce leżą **dwa identyczne zamknięte woreczki** (każdy o nieznanej masie $x\ \text{kg}$) oraz jeden podpisany odważnik **$7\ \text{kg}$**. Na prawej szalce stoi ciężki odważnik **$19\ \text{kg}$**. Wskazówka stoi dokładnie pośrodku – obie szalki ważą tyle samo!

Tę równowagę zapisujemy krótko jako **równanie**:

$$
2x + 7 = 19
$$

Jak sprawdzić, ile waży jeden woreczek, nie rozcinając go nożyczkami? To proste!
1. Zdejmij **$7\ \text{kg}$** z lewej szalki – żeby waga się nie przechyliła, natychmiast zdejmij **$7\ \text{kg}$** także z prawej! Zostają dwa woreczki po lewej i $19 - 7 = 12\ \text{kg}$ po prawej: $2x = 12$.
2. Skoro dwa jednakowe woreczki ważą razem $12\ \text{kg}$, to podziel zawartość obu szalek **na pół** (przez $2$)! Zostaje jeden woreczek po lewej i $12 : 2 = 6\ \text{kg}$ po prawej: $x = 6$.

Właśnie bez żadnego zgadywania udało się odkryć masę woreczka!

```callout
kind: definicja
title: 'Równanie, niewiadoma i rozwiązanie'
text: |-
  **Równanie** to zapis, w którym dwa wyrażenia połączono znakiem równości ($=$) i występuje w nim co najmniej jedna litera – nazywana **niewiadomą** (najczęściej $x$).

  **Rozwiązaniem (pierwiastkiem) równania** nazywamy taką liczbę, która po podstawieniu w miejsce niewiadomej sprawia, że lewa strona ($L$) jest równa prawej stronie ($P$).
```

## Złota zasada równowagi i operacje odwrotne

```scene
model: matematyka/waga-rownan
title: 'Waga: x + 7 = 15'
caption: 'Klikaj ruchy pod wagą. Spróbuj też zdjąć odważniki tylko z jednej strony i zobacz, co się stanie.'
height: 460
params: { tryb: rownanie, rownanie: 'x+7=15' }
controls:
  - id: rownanie
    label: Równanie
    type: choice
    options: [{ value: 'x+7=15', label: 'x + 7 = 15' }, { value: '2x+5=17', label: '2x + 5 = 17' }, { value: '3x=24', label: '3x = 24' }]
  - { id: zajrzyj, label: Zajrzyj do pudełek, type: toggle, value: false }
steps:
  - title: Równowaga
    text: 'Pudełko $x$ i $7$ odważników po lewej, $15$ po prawej. Belka stoi poziomo: $x + 7 = 15$.'
    focus: belka
    state: { rownanie: 'x+7=15', krok: 0, blad: false, zajrzyj: false }
  - title: Tylko z jednej strony?
    text: 'Zdejmujemy $7$ odważników tylko z lewej szalki. Prawa jest teraz cięższa – waga się przechyla, a w zapisie pojawia się $\neq$.'
    state: { rownanie: 'x+7=15', krok: 0, blad: true, zajrzyj: false }
  - title: Z obu szalek naraz
    text: 'Zdejmujemy po $7$ z **obu** stron ($\mid -7$). Równowaga zostaje, a po lewej stoi samo pudełko: $x = 8$.'
    state: { rownanie: 'x+7=15', krok: 1, blad: false, zajrzyj: false }
  - title: Sprawdzenie L = P
    text: 'Wracamy do początku i zaglądamy do pudełka: $8$ kostek. $L = 8 + 7 = 15 = P$ – rozwiązanie jest dobre.'
    state: { rownanie: 'x+7=15', krok: 0, blad: false, zajrzyj: true }
  - title: Twoja kolej – dwa pudełka
    text: 'Teraz $2x + 5 = 17$. Przyciskami pod wagą zdejmij najpierw luźne odważniki z obu szalek, a potem podziel obie szalki na pół.'
    state: { rownanie: '2x+5=17', krok: 0, blad: false, zajrzyj: false }
parts:
  - id: belka
    name: Belka i wskazówka
    text: 'Gdy obie szalki ważą tyle samo, belka jest pozioma, a wskazówka stoi pionowo – **równowaga**.'
  - id: lewa
    name: Lewa szalka
    text: 'Lewa strona równania.'
  - id: prawa
    name: Prawa szalka
    text: 'Prawa strona równania.'
  - id: pudelko
    name: Pudełko x
    text: 'Pudełko o nieznanej masie – to **niewiadoma** $x$. Wszystkie pudełka ważą tyle samo.'
  - id: odwaznik
    name: Odważnik
    text: 'Każda kostka to $1$ jednostka masy. Kostki stoją w wieżyczkach po $5$, żeby łatwo je policzyć.'
  - id: zapis
    name: Zapis równania
    text: 'Zmienia się razem z szalkami. Nad nim – poprzednie równanie i wykonany ruch.'
  - id: ruchy
    name: Ruchy
    text: 'Ten sam ruch na **obu** szalkach zachowuje równowagę. Ruch tylko z jednej strony przechyla wagę.'
```

Rozwiązywanie równania przypomina rozwijanie prezentu owiniętego w kilka warstw papieru: zdejmujemy kolejne działania w **odwrotnej kolejności**, aż niewiadoma $x$ zostanie całkiem sama po jednej stronie.

Aby szalki wagi pozostały w równowadze, stosujemy jedną żelazną regułę: **cokolwiek robisz z jedną stroną równania, zrób dokładnie to samo z drugą stroną!**

| Co stoi przy niewiadomej? | Działanie odwrotne (na obu stronach) | Przykład |
| :--- | :--- | :--- |
| dodawanie ($+ 7$) | odejmujemy $7$ (zapisujemy $\mid -7$) | $x + 7 = 15 \Rightarrow x = 8$ |
| odejmowanie ($- 5$) | dodajemy $5$ (zapisujemy $\mid +5$) | $x - 5 = 9 \Rightarrow x = 14$ |
| mnożenie ($4 \cdot x$) | dzielimy przez $4$ (zapisujemy $\mid :4$) | $4x = 28 \Rightarrow x = 7$ |
| dzielenie ($\frac{x}{3}$) | mnożymy przez $3$ (zapisujemy $\mid \cdot 3$) | $\frac{x}{3} = 6 \Rightarrow x = 18$ |

```callout
kind: zapamietaj
title: 'Pionowa kreska z boku – Twój dziennik ruchów'
text: |-
  Przy równaniu warto dopisywać po prawej stronie pionową kreskę i działanie, które wykonujemy na **obu** stronach naraz:
  - $\mid -7$ oznacza „odejmuję $7$ od lewej i od prawej strony”,
  - $\mid :2$ oznacza „dzielę lewą i prawą stronę przez $2$”.

  Dzięki temu zapis jest przejrzysty i niemal niemożliwy do pomylenia!
```

## Trzy najważniejsze typy równań krok po kroku

W klasie VI spotkasz trzy główne „fasony” równań z niewiadomą po jednej stronie. Prześledź uważnie każdy z nich!

```scene
model: matematyka/wyrazenie-z-literami
title: Zdejmujemy działania od końca
caption: 'Równanie to łańcuch działań ze znanym wynikiem. Przyciskiem w scenie zdejmujesz ostatnie działanie z obu stron – aż w pudełku zostanie sama liczba.'
height: 460
params: { tryb: rownanie, dzialania: '*2 +7 =19' }
controls:
  - id: dzialania
    label: Równanie
    type: choice
    options:
      - { value: '*2 +7 =19', label: 2x + 7 = 19 }
      - { value: ':4 -3 =2', label: 'x/4 − 3 = 2' }
      - { value: '-1 *3 =15', label: 3(x − 1) = 15 }
      - { value: '*5 +11 =-4', label: 5x + 11 = −4 }
steps:
  - title: Równanie jako łańcuch
    text: 'W $2x + 7 = 19$ liczbę z pudełka pomnożono przez $2$, a potem dodano $7$. Wyszło $19$. Co jest w pudełku?'
    focus: dzialania
    state: { dzialania: '*2 +7 =19', etap: 0 }
  - title: 'Najpierw ostatnie działanie: + 7'
    text: 'Ostatnie było dodanie $7$, więc zdejmujemy je pierwsze: odejmujemy $7$ od obu stron ($\mid -7$). Zostaje $2x = 12$.'
    focus: cofanie
    state: { dzialania: '*2 +7 =19', etap: 1 }
  - title: 'Potem mnożenie przez 2'
    text: 'Dwa razy $x$ daje $12$, więc dzielimy obie strony przez $2$ ($\mid :2$): $x = 6$.'
    focus: pudelko
    state: { dzialania: '*2 +7 =19', etap: 2 }
  - title: Sprawdzenie
    text: 'Wkładamy $6$ do pudełka i puszczamy łańcuch od początku: $L = 2 \cdot 6 + 7 = 19 = P$.'
    focus: sprawdzenie
    state: { dzialania: '*2 +7 =19', etap: 3 }
  - title: 'Typ 2: x/4 − 3 = 2'
    text: 'Tu najpierw dzielono przez $4$, a potem odjęto $3$. Cofamy od końca: $\mid +3$, potem $\mid \cdot 4$. Wychodzi $x = 20$.'
    focus: cofanie
    state: { dzialania: ':4 -3 =2', etap: 2 }
  - title: 'Typ 3: 3(x − 1) = 15'
    text: 'Nawias liczy się pierwszy, więc ostatnie jest mnożenie przez $3$. Zdejmujemy je najpierw ($\mid :3$): $x - 1 = 5$.'
    focus: cofanie
    state: { dzialania: '-1 *3 =15', etap: 1 }
  - title: Typ 3 do końca
    text: 'Dodajemy $1$ do obu stron: $x = 6$. Sprawdzenie: $L = 3 \cdot (6 - 1) = 3 \cdot 5 = 15 = P$.'
    focus: sprawdzenie
    state: { dzialania: '-1 *3 =15', etap: 3 }
  - title: Wynik ujemny
    text: 'W $5x + 11 = -4$ po odjęciu $11$ zostaje $5x = -15$, a po podzieleniu przez $5$: $x = -3$. Metoda działa tak samo.'
    state: { dzialania: '*5 +11 =-4', etap: 3 }
parts:
  - id: pudelko
    name: Pudełko x
    text: 'Szukana liczba – **niewiadoma**. Otwiera się dopiero wtedy, gdy zdejmiemy wszystkie działania.'
  - id: dzialania
    name: Łańcuch działań
    text: 'Co zrobiono z liczbą z pudełka, po kolei. Ostatnie działanie stoi najbliżej wyniku – i to je zdejmujemy pierwsze.'
  - id: wynik
    name: Prawa strona
    text: 'Znany wynik całego łańcucha – prawa strona równania.'
  - id: zapis
    name: Dziennik ruchów
    text: 'Kolejne równania. Pionowa kreska i działanie, np. $\mid -7$, mówią, co zrobiliśmy z **obiema** stronami.'
  - id: przyciski
    name: Ruch
    text: 'Zdejmuje ostatnie działanie z obu stron naraz. Na końcu – sprawdzenie $L = P$.'
```

### Typ 1: Mnożenie i dodawanie (lub odejmowanie) – np. 2x + 7 = 19

```derivation
title: 'Przykład 1 – Rozwiązujemy równanie 2x + 7 = 19'
task: '2x + 7 = 19'
idea: 'Równanie to waga w równowadze: wolno robić tylko to samo po obu stronach. Działania zdejmujemy od zewnątrz – najpierw liczbę stojącą osobno ($+7$), dopiero potem liczbę przy $x$.'
steps:
  - eq: '2x + 7 = 19'
    op: 'Odejmujemy $7$ od obu stron ($\mid -7$)'
    why: 'Zdejmujemy po $7$ z obu szalek – waga zostaje w równowadze, a po lewej zostaje samo $2x$. Odejmowanie rozbraja dodawanie.'
  - eq: '2x = 12'
    op: 'Dzielimy obie strony przez $2$ ($\mid :2$)'
    why: 'Dwa jednakowe $x$ ważą razem $12$, więc jedno $x$ waży połowę – dzielimy obie szalki na pół.'
  - eq: 'x = 6'
    op: 'Sprawdzamy w równaniu wyjściowym'
    why: 'Jeśli po wstawieniu $6$ za $x$ lewa strona da tyle co prawa, rozwiązanie jest pewne.'
  - label: 'Sprawdzenie'
    text: 'Podstawiamy $x = 6$ do lewej strony równania:'
    eq: 'L = 2 \cdot 6 + 7 = 12 + 7 = 19'
    note: 'Prawa strona wynosi $P = 19$, więc **$L = P$** – rozwiązanie jest w $100\%$ pewne!'
final: 'x = 6'
```

### Typ 2: Dzielenie (ułamek) i odejmowanie – np. x/4 − 3 = 2

Postępujemy dokładnie tą samą metodą „od zewnątrz do środka”:

```derivation
title: 'Przykład 2 – Rozwiązujemy równanie z ułamkiem'
task: '\frac{x}{4} - 3 = 2'
idea: 'Każde działanie rozbrajamy działaniem odwrotnym, wykonanym po obu stronach: najpierw odejmowanie $3$ (dodajemy $3$), potem dzielenie przez $4$ (mnożymy przez $4$).'
steps:
  - eq: '\frac{x}{4} - 3 = 2'
    op: 'Dodajemy $3$ do obu stron ($\mid +3$)'
    why: 'Dodanie $3$ kasuje odejmowanie $3$ po lewej stronie. Dokładamy po $3$ na obie szalki, więc równowaga zostaje.'
  - eq: '\frac{x}{4} = 5'
    op: 'Mnożymy obie strony przez $4$ ($\mid \cdot 4$)'
    why: '$\frac{x}{4}$ to ćwierć niewiadomej. Skoro ćwierć waży $5$, to całe $x$ – cztery takie ćwiartki – waży $4 \cdot 5$.'
  - eq: 'x = 20'
    op: 'Sprawdzamy w równaniu wyjściowym'
  - label: 'Sprawdzenie'
    eq: 'L = \frac{20}{4} - 3 = 5 - 3 = 2'
    note: 'Prawa strona wynosi $P = 2$, więc **$L = P$** – wszystko się zgadza!'
final: 'x = 20'
```

### Typ 3: Liczba przed nawiasem – np. 3(x − 1) = 15

Tu najpierw zdejmujemy zewnętrzną „warstwę”, czyli mnożenie całego nawiasu przez $3$!

```derivation
title: 'Przykład 3 – Rozwiązujemy równanie z nawiasem'
task: '3(x - 1) = 15'
idea: 'Liczba $3$ mnoży cały nawias. Najpierw dzielimy obie strony przez $3$ – nawias „uwalnia się” w całości – a potem zdejmujemy odejmowanie $1$.'
steps:
  - eq: '3(x - 1) = 15'
    op: 'Dzielimy obie strony przez $3$ ($\mid :3$)'
    why: 'Na lewej szalce leżą $3$ jednakowe paczki, w każdej $x - 1$. Skoro trzy paczki ważą $15$, jedna waży $15 : 3 = 5$.'
  - eq: 'x - 1 = 5'
    op: 'Dodajemy $1$ do obu stron ($\mid +1$)'
    why: 'Dodanie $1$ kasuje odejmowanie $1$ – po lewej zostaje samo $x$.'
  - eq: 'x = 6'
    op: 'Sprawdzamy w równaniu wyjściowym'
  - label: 'Sprawdzenie'
    eq: 'L = 3 \cdot (6 - 1) = 3 \cdot 5 = 15'
    note: 'Najpierw nawias, potem mnożenie. Prawa strona wynosi $P = 15$, więc **$L = P$**.'
final: 'x = 6'
```

```callout
kind: wskazowka
title: 'A co, jeśli prawą stronę trudno podzielić przez liczbę przed nawiasem?'
text: |-
  W równaniu $3(x - 1) = 15$ liczba $15$ pięknie dzieli się przez $3$. Ale gdybyśmy mieli np. $2(x + 3) = 11$, można skorzystać z rozdzielności mnożenia: pomnożyć każdy składnik w nawiasie przez $2$, otrzymując $2x + 6 = 11$, potem $2x = 5$ i $x = 2{,}5$. Oba sposoby prowadzą do tego samego wyniku!
```

### Typ dodatkowy: Równania z ułamkami dziesiętnymi i liczbami ujemnymi

Metoda równowagi działa dokładnie tak samo wtedy, gdy w równaniu pojawiają się ułamki lub liczby ujemne:

```derivation
title: 'Przykład 4 – Równanie z wynikiem ujemnym'
task: '5x + 11 = -4'
idea: 'Postępujemy jak zawsze: najpierw zdejmujemy $+11$, potem dzielimy przez $5$. Tym razem po prawej stronie pojawi się liczba ujemna – pilnujemy znaków.'
steps:
  - eq: '5x + 11 = -4'
    op: 'Odejmujemy $11$ od obu stron ($\mid -11$)'
    why: 'Po lewej zostaje samo $5x$. Po prawej od $-4$ cofamy się na osi o $11$ w lewo: $-4 - 11 = -15$.'
  - eq: '5x = -15'
    op: 'Dzielimy obie strony przez $5$ ($\mid :5$)'
    why: 'Iloraz liczby ujemnej i dodatniej jest ujemny: $-15 : 5 = -3$, bo $5 \cdot (-3) = -15$.'
  - eq: 'x = -3'
    op: 'Sprawdzamy w równaniu wyjściowym'
    why: 'Przy liczbach ujemnych łatwo zgubić minus – sprawdzenie to wyłapie.'
  - label: 'Sprawdzenie'
    eq: 'L = 5 \cdot (-3) + 11 = -15 + 11 = -4'
    note: 'Prawa strona wynosi $P = -4$, więc **$L = P$**!'
final: 'x = -3'
```

```callout
kind: uwaga
title: 'Dlaczego sprawdzenie to Twoja największa supermoc?'
text: |-
  W przeciwieństwie do wielu innych zadań, przy równaniach nie musisz się domyślać, czy wynik jest poprawny! Jeśli po wstawieniu otrzymanej liczby do wyjściowego równania lewa strona **nie równa się** prawej ($L \neq P$), od razu wiesz, że po drodze wkradł się błąd i możesz go poprawić, zanim oddasz kartkówkę.
```

## Poćwicz w praktyce

```order
task: 'Ułóż w poprawnej kolejności kroki rozwiązywania równania $\frac{x}{4} - 3 = 2$.'
items:
  - 'Zapisujemy równanie wyjściowe: $\frac{x}{4} - 3 = 2$.'
  - 'Dodajemy $3$ do obu stron, aby usunąć $-3$: otrzymujemy $\frac{x}{4} = 5$.'
  - 'Mnożymy obie strony przez $4$, aby usunąć dzielenie: otrzymujemy $x = 20$.'
  - 'Sprawdzamy wynik w pierwszym równaniu: $L = \frac{20}{4} - 3 = 5 - 3 = 2 = P$.'
```

```match
title: 'Połącz każde równanie z jego rozwiązaniem'
pairs:
  - { left: '$3x + 4 = 19$', right: '$x = 5$' }
  - { left: '$\frac{x}{3} + 5 = 11$', right: '$x = 18$' }
  - { left: '$4(x + 2) = 36$', right: '$x = 7$' }
  - { left: '$2x - 9 = 15$', right: '$x = 12$' }
  - { left: '$5x + 8 = -7$', right: '$x = -3$' }
  - { left: '$0{,}5x + 4 = 12$', right: '$x = 16$' }
```

```reveal
title: 'Zadanie 1 – trzy równania z wagą'
prompt: 'Rozwiąż równania metodą równowagi i wykonaj sprawdzenie: a) $4x - 7 = 25$, b) $\frac{x}{5} + 2 = 9$, c) $6(x - 3) = 42$.'
hint: 'Zawsze zaczynaj od zdjęcia działania najbardziej oddalonego od $x$: w podpunkcie a dodaj $7$, w b odejmij $2$, a w c podziel przez $6$.'
idea: 'Metoda równowagi: to samo działanie po obu stronach równania. Zdejmujemy działania od zewnątrz – najpierw to, co stoi najdalej od $x$ – a każde rozbrajamy działaniem odwrotnym.'
parts:
  - label: 'a)'
    task: '4x - 7 = 25'
    idea: 'Najpierw dodajemy $7$ (rozbrajamy odejmowanie), potem dzielimy przez $4$.'
    steps:
      - eq: '4x - 7 = 25'
        op: 'Dodajemy $7$ do obu stron ($\mid +7$)'
        why: 'Dodanie $7$ kasuje odejmowanie $7$ – po lewej zostaje samo $4x$, a po prawej $25 + 7 = 32$.'
      - eq: '4x = 32'
        op: 'Dzielimy obie strony przez $4$ ($\mid :4$)'
        why: 'Cztery jednakowe $x$ ważą $32$, więc jedno $x$ waży cztery razy mniej.'
      - eq: 'x = 8'
        note: 'Sprawdzenie: $L = 4 \cdot 8 - 7 = 25$, a $P = 25$, więc $L = P$.'
    final: 'x = 8'
  - label: 'b)'
    task: '\frac{x}{5} + 2 = 9'
    idea: 'Najpierw odejmujemy $2$, potem mnożymy przez $5$ – mnożenie rozbraja dzielenie.'
    steps:
      - eq: '\frac{x}{5} + 2 = 9'
        op: 'Odejmujemy $2$ od obu stron ($\mid -2$)'
        why: 'Odejmowanie rozbraja dodawanie: zdejmujemy po $2$ z obu szalek i po lewej zostaje sam ułamek $\frac{x}{5}$.'
      - eq: '\frac{x}{5} = 7'
        op: 'Mnożymy obie strony przez $5$ ($\mid \cdot 5$)'
        why: '$\frac{x}{5}$ to piąta część $x$. Skoro piąta część to $7$, całe $x$ jest pięć razy większe.'
      - eq: 'x = 35'
        note: 'Sprawdzenie: $L = \frac{35}{5} + 2 = 9$, a $P = 9$, więc $L = P$.'
    final: 'x = 35'
  - label: 'c)'
    task: '6(x - 3) = 42'
    idea: 'Liczba $6$ mnoży cały nawias, a $42$ dzieli się przez $6$ – najpierw dzielimy, potem dodajemy $3$.'
    steps:
      - eq: '6(x - 3) = 42'
        op: 'Dzielimy obie strony przez $6$ ($\mid :6$)'
        why: 'Sześć jednakowych paczek $(x - 3)$ waży $42$, więc jedna paczka waży $42 : 6 = 7$.'
      - eq: 'x - 3 = 7'
        op: 'Dodajemy $3$ do obu stron ($\mid +3$)'
        why: 'Dodanie $3$ kasuje odejmowanie $3$ – po lewej zostaje samo $x$.'
      - eq: 'x = 10'
        note: 'Sprawdzenie: $L = 6 \cdot (10 - 3) = 42$, a $P = 42$, więc $L = P$.'
    final: 'x = 10'
```

```reveal
title: 'Zadanie 2 – znajdź błąd detektywa'
prompt: 'Tomek rozwiązywał równanie $3x + 6 = 21$ w taki sposób: najpierw podzielił przez $3$ i zapisał $x + 6 = 7$, a potem odjął $6$ i otrzymał $x = 1$. Co poszło nie tak i jak powinno wyglądać poprawne rozwiązanie?'
hint: 'Wykonaj sprawdzenie dla $x = 1$ oraz pamiętaj, że przy dzieleniu lewej strony przez $3$ dzielimy KAŻDY składnik, nie tylko $3x$!'
parts:
  - label: 'Co poszło nie tak?'
    idea: 'Sprawdzamy wynik Tomka: wstawiamy $x = 1$ do równania wyjściowego. Jeśli $L \neq P$, gdzieś jest błąd.'
    steps:
      - eq: 'L = 3 \cdot 1 + 6 = 9'
        op: 'Porównujemy z prawą stroną $P = 21$'
        why: 'Dzieląc stronę równania przez $3$, trzeba podzielić **każdy** jej składnik – także $+6$. Tomek podzielił tylko $3x$, a o $+6$ zapomniał, więc równowaga się popsuła.'
    final: 'L = 9 \neq 21 = P'
  - label: 'Poprawne rozwiązanie'
    task: '3x + 6 = 21'
    idea: 'Najbezpieczniej najpierw zdjąć $+6$ z obu stron, a dopiero potem dzielić przez $3$.'
    steps:
      - eq: '3x + 6 = 21'
        op: 'Odejmujemy $6$ od obu stron ($\mid -6$)'
        why: 'Gdy $+6$ zniknie, po lewej zostaje sam iloczyn $3x$ – przy dzieleniu nie ma już czego pominąć.'
      - eq: '3x = 15'
        op: 'Dzielimy obie strony przez $3$ ($\mid :3$)'
        why: 'Trzy jednakowe $x$ ważą $15$, więc jedno $x$ waży trzy razy mniej.'
      - eq: 'x = 5'
        note: 'Sprawdzenie: $L = 3 \cdot 5 + 6 = 21$ oraz $P = 21$, więc $L = P$.'
    final: 'x = 5'
```

```reveal
title: 'Zadanie 3 – ułamki i liczby ujemne w równaniu'
prompt: 'Rozwiąż równania i sprawdź wyniki: a) $2x + 9 = 1$, b) $\frac{x}{2} - 1{,}5 = 3{,}5$.'
hint: 'W podpunkcie a po odjęciu $9$ po prawej stronie otrzymasz liczbę ujemną ($1 - 9 = -8$). W podpunkcie b po dodaniu $1{,}5$ dostaniesz ładną liczbę całkowitą!'
parts:
  - label: 'a)'
    task: '2x + 9 = 1'
    idea: 'Najpierw odejmujemy $9$, potem dzielimy przez $2$. Po prawej stronie wyjdzie liczba ujemna.'
    steps:
      - eq: '2x + 9 = 1'
        op: 'Odejmujemy $9$ od obu stron ($\mid -9$)'
        why: 'Po prawej $1 - 9$: od $1$ cofamy się na osi o $9$ w lewo i lądujemy na $-8$.'
      - eq: '2x = -8'
        op: 'Dzielimy obie strony przez $2$ ($\mid :2$)'
        why: 'Połowa z $-8$ to $-4$, bo $2 \cdot (-4) = -8$.'
      - eq: 'x = -4'
        note: 'Sprawdzenie: $L = 2 \cdot (-4) + 9 = 1$, a $P = 1$, więc $L = P$.'
    final: 'x = -4'
  - label: 'b)'
    task: '\frac{x}{2} - 1{,}5 = 3{,}5'
    idea: 'Najpierw dodajemy $1{,}5$, potem mnożymy przez $2$.'
    steps:
      - eq: '\frac{x}{2} - 1{,}5 = 3{,}5'
        op: 'Dodajemy $1{,}5$ do obu stron ($\mid +1{,}5$)'
        why: 'Dodanie $1{,}5$ kasuje odejmowanie $1{,}5$. Po prawej połówki składają się w całość: $3{,}5 + 1{,}5 = 5$.'
      - eq: '\frac{x}{2} = 5'
        op: 'Mnożymy obie strony przez $2$ ($\mid \cdot 2$)'
        why: 'Połowa $x$ to $5$, więc całe $x$ jest dwa razy większe.'
      - eq: 'x = 10'
        note: 'Sprawdzenie: $L = \frac{10}{2} - 1{,}5 = 3{,}5$, a $P = 3{,}5$, więc $L = P$.'
    final: 'x = 10'
```

## Sprawdź się

```quiz
title: 'Rozwiązywanie prostych równań'
questions:
  - question: 'Która liczba jest rozwiązaniem równania $5x - 8 = 27$?'
    options:
      - text: '$x = 7$'
        correct: true
      - text: '$x = 3{,}8$'
        feedback: 'Aby usunąć $-8$, trzeba dodać $8$ do obu stron ($27 + 8 = 35$), a nie odejmować!'
      - text: '$x = 35$'
        feedback: '$35$ to wartość $5x$ – na koniec trzeba jeszcze podzielić obie strony przez $5$.'
      - text: '$x = 6$'
        feedback: 'Sprawdź: $5 \cdot 6 - 8 = 22 \neq 27$.'
    explanation: |
      Dodajemy $8$ do obu stron równania:

      $$
      5x = 35
      $$

      Dzielimy obie strony przez $5$:

      $$
      x = 7
      $$

      Sprawdzenie: $5 \cdot 7 - 8 = 27$.
  - question: 'Jaki powinien być pierwszy krok podczas rozwiązywania równania $\frac{x}{6} - 4 = 3$?'
    options:
      - text: 'Dodanie $4$ do obu stron równania'
        correct: true
      - text: 'Odjęcie $4$ od obu stron równania'
        feedback: 'Odjęcie $4$ dałoby po lewej stronie $-8$ zamiast usunąć $-4$. Działaniem odwrotnym do odejmowania jest dodawanie!'
      - text: 'Podzielenie obu stron przez $6$'
        feedback: 'Niewiadoma $x$ już jest dzielona przez $6$ – żeby usunąć mianownik $6$, trzeba będzie później pomnożyć przez $6$.'
      - text: 'Pomnożenie samej prawej strony przez $6$'
        feedback: 'Nigdy nie zmieniamy tylko jednej strony równania – waga straciłaby równowagę!'
    explanation: |
      Najpierw usuwamy $-4$, dodając $4$ do obu stron:

      $$
      \frac{x}{6} = 7
      $$

      Dopiero potem mnożymy obie strony przez $6$:

      $$
      x = 42
      $$
  - question: 'Rozwiązaniem równania $4(x - 2) = 24$ jest:'
    options:
      - text: '$x = 8$'
        correct: true
      - text: '$x = 4$'
        feedback: 'Sprawdź: $4 \cdot (4 - 2) = 8 \neq 24$. Po podzieleniu przez $4$ mamy $x - 2 = 6$, więc dodajemy $2$.'
      - text: '$x = 6$'
        feedback: '$6$ to wartość wyrażenia $x - 2$, a nie samo $x$!'
      - text: '$x = 6{,}5$'
        feedback: 'Liczba $4$ mnoży cały nawias – najwygodniej od razu podzielić obie strony przez $4$: $x - 2 = 6$.'
    explanation: |
      Dzielimy obie strony równania przez $4$:

      $$
      x - 2 = 6
      $$

      Dodajemy $2$ do obu stron:

      $$
      x = 8
      $$

      Sprawdzenie: $4 \cdot (8 - 2) = 4 \cdot 6 = 24$.
  - question: 'Rozwiąż równanie $3x + 10 = -2$.'
    options:
      - text: '$x = -4$'
        correct: true
      - text: '$x = 4$'
        feedback: 'Sprawdź: $3 \cdot 4 + 10 = 22 \neq -2$.'
      - text: '$x = -\frac{8}{3}$'
        feedback: 'Od $-2$ odejmujemy $10$: $-2 - 10 = -12$, a nie $-8$!'
      - text: '$x = -12$'
        feedback: '$-12$ to wartość $3x$ – trzeba jeszcze podzielić obie strony przez $3$.'
    explanation: |
      Odejmujemy $10$ od obu stron równania:

      $$
      3x = -12
      $$

      Dzielimy obie strony przez $3$:

      $$
      x = -4
      $$

      Sprawdzenie: $3 \cdot (-4) + 10 = -12 + 10 = -2$.
  - question: 'Dla którego z poniższych równań liczba $x = 12$ JEST rozwiązaniem?'
    options:
      - text: '$\frac{x}{3} + 5 = 9$'
        correct: true
      - text: '$2x - 4 = 28$'
        feedback: 'Podstaw $x = 12$: $2 \cdot 12 - 4 = 20 \neq 28$.'
      - text: '$3(x - 7) = 18$'
        feedback: 'Podstaw $x = 12$: $3 \cdot (12 - 7) = 15 \neq 18$.'
      - text: '$\frac{x}{4} - 1 = 4$'
        feedback: 'Podstaw $x = 12$: $\frac{12}{4} - 1 = 2 \neq 4$.'
    explanation: |
      Podstawiamy $x = 12$ do lewej strony równania $\frac{x}{3} + 5 = 9$:

      $$
      L = \frac{12}{3} + 5 = 4 + 5
      $$

      Obliczamy sumę i porównujemy z prawą stroną ($P = 9$):

      $$
      L = 9 = P
      $$
```

## Podsumowanie

- **Równanie** działa jak waga szalkowa: obie strony pozostają równe, jeśli wykonujesz na nich dokładnie to samo działanie.
- Aby wyznaczyć niewiadomą $x$, zdejmujemy działania w odwrotnej kolejności (najpierw dodawanie/odejmowanie, potem mnożenie/dzielenie – chyba że liczba mnoży cały nawias jak w $3(x - 1) = 15$).
- Każde działanie ma swojego „przeciwnika”: dodawanie $\leftrightarrow$ odejmowanie oraz mnożenie $\leftrightarrow$ dzielenie.
- Zawsze wykonuj **sprawdzenie** ($L$ i $P$) w równaniu początkowym – daje ono $100\%$ pewności, że wynik jest bezbłędny!
