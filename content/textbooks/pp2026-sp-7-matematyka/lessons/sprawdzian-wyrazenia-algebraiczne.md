---
title: "Sprawdzian: wyrażenia algebraiczne"
requirements: ["kl7-8.2.1", "kl7-8.2.2", "kl7-8.2.3", "kl7-8.2.4", "kl7-8.2.5", "kl7-8.2.6", "kl7-8.2.7", "kl7-8.2.8"]
minutes: 45
status: szkic
goals:
  - 'sprawdzisz pełne opanowanie wszystkich zagadnień rozdziału 4 – od wyrażeń dwóch zmiennych po przekształcanie wzorów,'
  - 'rozwiążesz 9 zadań otwartych w zeszycie oraz 9-pytaniowy test przekrojowy,'
  - 'ocenisz swoje przygotowanie według punktacji (do 30 punktów) i wskażesz tematy do ewentualnej powtórki.'
keywords: [sprawdzian, wyrażenia algebraiczne, jednomiany, redukcja, nawiasy, wyłączanie przed nawias, mnożenie dwumianów, przekształcanie wzorów, samoocena]
---

## Jak pracować ze sprawdzianem?

Przed Tobą pełny sprawdzian z rozdziału 4 (**Wyrażenia algebraiczne i przekształcanie wzorów**). Aby uczciwie sprawdzić swoje umiejętności:

1. Przygotuj zeszyt i długopis (kalkulator nie jest potrzebny – wszystkie rachunki są całkowitoliczbowe!).
2. Najpierw rozwiąż w zeszycie wszystkie **9 zadań otwartych** z Części I (maks. **21 punktów**), a dopiero na końcu odsłoń wzorcowe rozwiązania i policz punkty.
3. Następnie wykonaj **9-pytaniowy test** w Części II (maks. **9 punktów**).
4. Zsumuj wynik (maks. **30 punktów**) i sprawdź rekomendacje w Części III.

```callout
kind: wskazowka
title: Pamiętaj o szybkiej samokontroli!
text: 'Zanim odsłonisz rozwiązania, przejrzyj swoje rachunki w poszukiwaniu trzech najczęstszych pułapek: nawiasów przy liczbach ujemnych, zmiany wszystkich znaków po minusie przed nawiasem oraz sprawdzenia wyłączania przed nawias przez wymnożenie z powrotem.'
```

## Część I – Dziewięć zadań otwartych (21 punktów)

```reveal
title: 'Zadanie 1 (2 pkt) – wyrażenie dwóch zmiennych w sytuacji z życia'
prompt: 'W sklepie sportowym piłka kosztuje $p$ złotych, a skakanka $s$ złotych. a) Zapisz wyrażenie opisujące łączny koszt zakupu $4$ piłek i $3$ skakanek. b) Zapisz wyrażenie opisujące resztę z banknotu $200\ \text{zł}$ po takim zakupie (po opuszczeniu nawiasu). c) Oblicz tę resztę dla $p = 35\ \text{zł}$ i $s = 12\ \text{zł}$.'
hint: 'Odejmując cały koszt zakupu od $200\ \text{zł}$, najpierw zapisz koszt zakupu w nawiasie.'
idea: 'Wyrażenie algebraiczne to przepis na rachunek, w którym litery zastępują liczby: $p$ – cenę piłki, $s$ – cenę skakanki. Działania zapisujemy tak, jak liczylibyśmy z prawdziwymi cenami.'
parts:
  - label: 'a) Koszt zakupu'
    idea: '$4$ piłki po $p$ złotych kosztują $4 \cdot p$, czyli $4p$; $3$ skakanki po $s$ złotych – $3s$. Cały zakup to suma obu kwot.'
    final: '4p + 3s'
  - label: 'b) Reszta z $200\ \text{zł}$'
    steps:
      - eq: '200 - (4p + 3s)'
        op: 'Opuszczamy nawias poprzedzony minusem'
        why: 'Od $200\ \text{zł}$ odejmujemy cały zakup – i piłki, i skakanki. Odjąć sumę to odjąć po kolei każdy jej składnik, dlatego minus przed nawiasem zmienia znak każdego wyrazu w środku.'
    final: '200 - (4p + 3s) = 200 - 4p - 3s'
  - label: 'c) Reszta dla $p = 35$, $s = 12$'
    steps:
      - eq: '200 - 4 \cdot 35 - 3 \cdot 12'
        op: 'Najpierw mnożenia'
        why: 'W miejsce liter wstawiamy ceny. Kolejność działań: mnożenie przed odejmowaniem – $4 \cdot 35 = 140$ i $3 \cdot 12 = 36$.'
      - eq: '200 - 140 - 36 = 24\ \text{zł}'
    final: '\text{reszta} = 24\ \text{zł}'
result: 'a) **$4p + 3s$**, b) **$200 - 4p - 3s$**, c) reszta wynosi **$24\ \text{zł}$**.'
answer: '**Punktacja (2 pkt):** $0{,}5$ pkt za wyrażenie w a); $0{,}5$ pkt za wyrażenie w b); $1$ pkt za obliczenie reszty w c).'
```

```reveal
title: 'Zadanie 2 (2 pkt) – wartość liczbowa wyrażenia dla liczb ujemnych'
prompt: 'Oblicz wartość liczbową wyrażenia $3x^2 - 2xy - y^2$ dla $x = -2$ oraz $y = -3$.'
hint: 'Każdą wstawianą liczbę ujemną zapisz w nawiasie! Najpierw wykonaj potęgowanie, a potem mnożenie.'
idea: 'Wartość wyrażenia to zwykły rachunek: w miejsce $x$ wpisujemy $-2$, w miejsce $y$ wpisujemy $-3$. Liczby ujemne bierzemy w nawiasy, bo potęga i mnożenie mają działać na całą liczbę razem z minusem. Kolejność: potęgi, mnożenia, na końcu odejmowanie.'
steps:
  - eq: '3 \cdot (-2)^2 - 2 \cdot (-2) \cdot (-3) - (-3)^2'
    op: 'Najpierw potęgi'
    why: 'Kwadrat to liczba razy ona sama: $(-2)^2 = (-2) \cdot (-2) = 4$ i $(-3)^2 = 9$ – minus razy minus daje plus. Minus stojący przed $(-3)^2$ zostaje: odejmujemy wynik potęgi, czyli $9$.'
  - eq: '3 \cdot 4 - 2 \cdot (-2) \cdot (-3) - 9'
    op: 'Mnożenie w środku'
    why: '$(-2) \cdot (-3) = 6$ – dwa minusy dają plus – więc $2 \cdot (-2) \cdot (-3) = 12$. Przed tym iloczynem stoi minus, więc odejmujemy $12$.'
  - eq: '3 \cdot 4 - 12 - 9'
    op: 'Mnożymy $3 \cdot 4$ i odejmujemy od lewej do prawej'
    why: 'Mnożenie przed odejmowaniem: $3 \cdot 4 = 12$. Potem odejmujemy po kolei: $12 - 12 = 0$ i $0 - 9 = -9$.'
  - eq: '12 - 12 - 9 = -9'
final: '\text{wartość wyrażenia} = -9'
answer: '**Punktacja (2 pkt):** $1$ pkt za podstawienie liczb ujemnych w nawiasach; $1$ pkt za wynik $-9$.'
```

```reveal
title: 'Zadanie 3 (2 pkt) – porządkowanie jednomianu i redukcja'
prompt: 'a) Zapisz jednomian $(-4x) \cdot 2y \cdot (-x^2)$ w postaci uporządkowanej. b) Zredukuj wyrazy podobne w sumie $5a^2 - 3ab + 2b - 4a^2 + 7ba - 2b$.'
hint: 'W b) pamiętaj, że $7ba = 7ab$ – to wyraz podobny do $-3ab$!'
parts:
  - label: 'a) Jednomian uporządkowany'
    task: '(-4x) \cdot 2y \cdot (-x^2)'
    idea: 'Jednomian to iloczyn liczby i liter. Czynniki iloczynu wolno przestawiać, więc zbieramy osobno liczby i osobno litery. $-x^2$ to $(-1) \cdot x^2$.'
    steps:
      - eq: '(-4x) \cdot 2y \cdot (-x^2) = (-4) \cdot 2 \cdot (-1) \cdot x \cdot x^2 \cdot y'
        op: 'Mnożymy liczby i łączymy potęgi $x$'
        why: 'Liczby: $(-4) \cdot 2 \cdot (-1) = 8$ – dwa minusy dają plus. Litery: $x \cdot x^2 = x \cdot x \cdot x = x^3$. Na początku piszemy liczbę, potem litery w kolejności alfabetycznej.'
    final: '(-4x) \cdot 2y \cdot (-x^2) = 8x^3 y'
  - label: 'b) Redukcja wyrazów podobnych'
    task: '5a^2 - 3ab + 2b - 4a^2 + 7ba - 2b'
    idea: 'Wyrazy podobne mają te same litery w tych samych potęgach – różnią się tylko liczbą z przodu. Tylko takie wolno łączyć, jak jabłka z jabłkami. Uwaga: $7ba = 7ab$, bo w iloczynie kolejność liter nie ma znaczenia.'
    steps:
      - eq: '(5a^2 - 4a^2) + (-3ab + 7ab) + (2b - 2b)'
        op: 'Dodajemy liczby przed literami w każdej grupie'
        why: '$5 - 4 = 1$, więc zostaje $1 \cdot a^2 = a^2$; $-3 + 7 = 4$, więc $4ab$; $2b - 2b = 0$ – wyrazy z samym $b$ znikają.'
    final: '5a^2 - 3ab + 2b - 4a^2 + 7ba - 2b = a^2 + 4ab'
result: 'a) **$8x^3 y$**, b) **$a^2 + 4ab$**.'
answer: '**Punktacja (2 pkt):** $1$ pkt za a); $1$ pkt za b).'
```

```reveal
title: 'Zadanie 4 (2 pkt) – odejmowanie sum algebraicznych'
prompt: 'Opuść nawiasy i zredukuj wyrazy podobne: $(6x - 4y + 5) - (2x - 9y + 8) - (-x + 5y)$.'
hint: 'Przed drugim i trzecim nawiasem stoi minus – w obu tych nawiasach zmień znak każdego wyrazu!'
idea: 'Odjąć sumę to odjąć każdy jej składnik. Dlatego minus przed nawiasem zmienia znak każdego wyrazu w środku, a nawias bez minusa przepisujemy bez zmian. Potem łączymy wyrazy podobne: iksy z iksami, igreki z igrekami, liczby z liczbami.'
steps:
  - eq: '(6x - 4y + 5) - (2x - 9y + 8) - (-x + 5y)'
    op: 'Opuszczamy nawiasy'
    why: 'Pierwszy nawias przepisujemy bez zmian. W drugim i trzecim zmieniamy znak każdego wyrazu: $-(2x - 9y + 8) = -2x + 9y - 8$ oraz $-(-x + 5y) = +x - 5y$.'
  - eq: '6x - 4y + 5 - 2x + 9y - 8 + x - 5y'
    op: 'Grupujemy wyrazy podobne'
    why: 'Składniki sumy wolno przestawiać – każdy wyraz przenosimy do swojej grupy **razem ze znakiem**, który stoi przed nim.'
  - eq: '(6x - 2x + x) + (-4y + 9y - 5y) + (5 - 8)'
    op: 'Redukujemy wyrazy podobne'
    why: 'Liczymy same liczby przed literami: $6 - 2 + 1 = 5$ i $-4 + 9 - 5 = 0$ – wyrazy z $y$ znikają; z liczb $5 - 8 = -3$.'
  - eq: '5x - 3'
final: '(6x - 4y + 5) - (2x - 9y + 8) - (-x + 5y) = 5x - 3'
answer: '**Punktacja (2 pkt):** $1$ pkt za opuszczenie nawiasów ze zmianą znaków w drugim i trzecim; $1$ pkt za redukcję do $5x - 3$.'
```

```reveal
title: 'Zadanie 5 (2 pkt) – mnożenie jednomianu przez sumę i redukcja'
prompt: 'Wykonaj mnożenie i zapisz wyrażenie w najprostszej postaci: $-2a(3a - 4) + 3a(2a - 5)$.'
hint: 'W pierwszym nawiasie mnożysz przez ujemny jednomian $-2a$, więc $(-2a) \cdot (-4) = +8a$!'
idea: 'Jednomian przed nawiasem mnożymy przez każdy wyraz w nawiasie – tak jak $3 \cdot 12 = 3 \cdot 10 + 3 \cdot 2$. Przy $-2a$ minus trafia do każdego iloczynu, więc pilnujemy znaków.'
steps:
  - eq: '-2a(3a - 4) + 3a(2a - 5)'
    op: 'Wymnażamy oba nawiasy'
    why: 'Pierwszy: $(-2a) \cdot 3a = -6a^2$ i $(-2a) \cdot (-4) = +8a$ – minus razy minus daje plus. Drugi: $3a \cdot 2a = 6a^2$ i $3a \cdot (-5) = -15a$. Przy tym $a \cdot a = a^2$.'
  - eq: '-6a^2 + 8a + 6a^2 - 15a'
    op: 'Grupujemy wyrazy podobne'
    why: 'Składniki sumy wolno przestawiać – każdy wyraz przenosimy razem ze swoim znakiem obok wyrazu tego samego rodzaju.'
  - eq: '(-6a^2 + 6a^2) + (8a - 15a)'
    op: 'Redukujemy'
    why: '$-6a^2$ i $+6a^2$ to wyrazy przeciwne – razem dają $0$. Z wyrazów z $a$: $8 - 15 = -7$.'
  - eq: '-7a'
final: '-2a(3a - 4) + 3a(2a - 5) = -7a'
answer: '**Punktacja (2 pkt):** $1$ pkt za poprawne wymnożenie obu nawiasów; $1$ pkt za wynik $-7a$.'
```

```reveal
title: 'Zadanie 6 (2 pkt) – wyłączanie największego czynnika przed nawias'
prompt: 'Wyłącz możliwie największy jednomian przed nawias: a) $16x^2 - 24x$, b) $7a^2 b + 7ab$.'
hint: 'W a) znajdź $\text{NWD}(16, 24)$ i wspólne litery. W b) pamiętaj o jedynce w nawiasie, gdy wyłączasz cały drugi wyraz!'
idea: 'Wyłączanie przed nawias to mnożenie nawiasu czytane od końca: skoro $8x(2x - 3) = 16x^2 - 24x$, to $16x^2 - 24x = 8x(2x - 3)$. Szukamy wspólnego czynnika: największej liczby, przez którą dzielą się współczynniki (NWD), i liter obecnych w każdym wyrazie. W nawiasie zostaje to, co daje dzielenie każdego wyrazu przez ten czynnik.'
parts:
  - label: 'a)'
    task: '16x^2 - 24x'
    idea: '$\text{NWD}(16, 24) = 8$, a $x$ występuje w obu wyrazach – wspólny czynnik to $8x$. Każdy wyraz zapisujemy jako $8x$ razy coś: $16x^2 : 8x = 2x$ i $24x : 8x = 3$.'
    steps:
      - eq: '16x^2 - 24x = 8x \cdot 2x - 8x \cdot 3'
        op: 'Zapisujemy $8x$ przed nawiasem'
        why: 'Oba wyrazy mają ten sam czynnik $8x$, a rozdzielność mnożenia działa w obie strony: $8x \cdot 2x - 8x \cdot 3 = 8x(2x - 3)$.'
    final: '16x^2 - 24x = 8x(2x - 3)'
  - label: 'b)'
    task: '7a^2 b + 7ab'
    idea: 'Cały drugi wyraz $7ab$ jest wspólnym czynnikiem. Zapisujemy go jako $7ab \cdot 1$ – w nawiasie musi zostać jedynka, inaczej ten wyraz by zniknął.'
    steps:
      - eq: '7a^2 b + 7ab = 7ab \cdot a + 7ab \cdot 1'
        op: 'Zapisujemy $7ab$ przed nawiasem'
        why: 'Sprawdzenie w pamięci – wymnażamy z powrotem: $7ab \cdot a = 7a^2 b$ i $7ab \cdot 1 = 7ab$.'
    final: '7a^2 b + 7ab = 7ab(a + 1)'
result: 'a) **$8x(2x - 3)$**, b) **$7ab(a + 1)$**.'
answer: '**Punktacja (2 pkt):** $1$ pkt za a); $1$ pkt za b).'
```

```reveal
title: 'Zadanie 7 (3 pkt) – mnożenie dwumianów, kwadrat dwumianu i nawias ochronny'
prompt: 'Wykonaj działania i uprość wyrażenie: $(2x - 3)(x + 5) - (x - 4)^2$.'
hint: 'Zapisz $(x - 4)^2 = (x - 4)(x - 4)$ i trzymaj wynik tego mnożenia w nawiasie ochronnym, zanim opuścisz minus!'
idea: 'Dwumian razy dwumian: każdy wyraz pierwszego nawiasu mnożymy przez każdy wyraz drugiego – cztery iloczyny. Kwadrat to liczba razy ona sama, więc $(x - 4)^2 = (x - 4)(x - 4)$. Wynik tego mnożenia trzymamy w nawiasie, bo minus przed nim odejmuje całą sumę.'
steps:
  - eq: '(2x - 3)(x + 5) - (x - 4)^2'
    op: 'Zapisujemy kwadrat jako iloczyn'
    why: 'Kwadrat to dwa jednakowe czynniki. $(x - 4)^2$ to nie $x^2 - 16$ – trzeba pomnożyć cały nawias przez cały nawias.'
  - eq: '(2x - 3)(x + 5) - (x - 4)(x - 4)'
    op: 'Mnożymy pierwszy iloczyn – każdy wyraz przez każdy'
    why: '$2x \cdot x = 2x^2$, $2x \cdot 5 = 10x$, $(-3) \cdot x = -3x$, $(-3) \cdot 5 = -15$.'
  - eq: '2x^2 + 10x - 3x - 15 - (x - 4)(x - 4)'
    op: 'Mnożymy drugi iloczyn – wynik w nawiasie ochronnym'
    why: '$x \cdot x = x^2$, $x \cdot (-4) = -4x$, $(-4) \cdot x = -4x$, $(-4) \cdot (-4) = +16$. Nawias zostaje, bo minus przed nim ma działać na wszystkie cztery wyrazy.'
  - eq: '2x^2 + 10x - 3x - 15 - (x^2 - 4x - 4x + 16)'
    op: 'Redukujemy wyrazy z $x$ w obu częściach'
    why: 'Łączymy tylko iksy z iksami: $10x - 3x = 7x$ oraz $-4x - 4x = -8x$.'
  - eq: '2x^2 + 7x - 15 - (x^2 - 8x + 16)'
    op: 'Opuszczamy nawias poprzedzony minusem'
    why: 'Odejmujemy całą sumę, więc zmieniamy znak każdego wyrazu w nawiasie: $-x^2 + 8x - 16$.'
  - eq: '2x^2 + 7x - 15 - x^2 + 8x - 16'
    op: 'Redukujemy wyrazy podobne'
    why: 'Kwadraty z kwadratami ($2x^2 - x^2 = x^2$), iksy z iksami ($7x + 8x = 15x$), liczby z liczbami ($-15 - 16 = -31$).'
  - eq: 'x^2 + 15x - 31'
final: '(2x - 3)(x + 5) - (x - 4)^2 = x^2 + 15x - 31'
answer: '**Punktacja (3 pkt):** $1$ pkt za iloczyn $(2x - 3)(x + 5) = 2x^2 + 7x - 15$; $1$ pkt za kwadrat $(x - 4)^2 = x^2 - 8x + 16$; $1$ pkt za odjęcie z nawiasem ochronnym i wynik.'
```

```reveal
title: 'Zadanie 8 (3 pkt) – przekształcanie wzorów fizycznych i geometrycznych'
prompt: 'Wyznacz wskazaną literę z każdego wzoru (przy założeniu dodatnich wartości zmiennych): a) $F = m \cdot a$ – wyznacz $m$, b) $v = \frac{s}{t}$ – wyznacz $t$, c) $P = \frac{(a + b)h}{2}$ – wyznacz $a$.'
hint: 'W b) najpierw pomnóż obie strony przez $t$. W c) pomnóż przez $2$, podziel przez $h$ i odejmij $b$.'
idea: 'Wzór to równanie z literami, więc przekształcamy go jak równanie na wadze: to samo działanie po obu stronach. Szukaną literę „uwalniamy”, cofając działania, które na nią działają: mnożenie cofa dzielenie, dzielenie cofa mnożenie, odejmowanie cofa dodawanie.'
parts:
  - label: 'a) $m$ ze wzoru $F = m \cdot a$'
    steps:
      - eq: 'F = m \cdot a'
        op: 'Dzielimy obie strony przez $a$'
        why: '$m$ jest pomnożone przez $a$, a dzielenie przez $a$ cofa to mnożenie. Robimy to po obu stronach, więc równość zostaje.'
    final: 'm = \frac{F}{a}'
  - label: 'b) $t$ ze wzoru $v = \frac{s}{t}$'
    steps:
      - eq: 'v = \frac{s}{t}'
        op: 'Mnożymy obie strony przez $t$'
        why: '$t$ stoi w mianowniku, czyli $s$ jest dzielone przez $t$. Mnożenie przez $t$ cofa to dzielenie: po prawej zostaje samo $s$, a $t$ pojawia się po lewej.'
      - eq: 'v \cdot t = s'
        op: 'Dzielimy obie strony przez $v$'
        why: 'Teraz $t$ jest pomnożone przez $v$ – dzielenie przez $v$ zostawia samo $t$.'
    final: 't = \frac{s}{v}'
  - label: 'c) $a$ ze wzoru $P = \frac{(a + b)h}{2}$'
    idea: 'Działania cofamy od ostatniego: we wzorze najpierw dodajemy $a + b$, potem mnożymy przez $h$, na końcu dzielimy przez $2$. Zdejmujemy je w odwrotnej kolejności – jak przy rozpakowywaniu paczki: najpierw to, co owinięto na końcu.'
    steps:
      - eq: 'P = \frac{(a + b)h}{2}'
        op: 'Mnożymy obie strony przez $2$'
        why: 'Dzielenie przez $2$ było ostatnim działaniem, więc cofamy je pierwsze – ułamek znika.'
      - eq: '2P = (a + b)h'
        op: 'Dzielimy obie strony przez $h$'
        why: 'Nawias $(a + b)$ jest pomnożony przez $h$ – dzielenie przez $h$ to cofa.'
      - eq: '\frac{2P}{h} = a + b'
        op: 'Odejmujemy $b$ od obu stron'
        why: 'Do $a$ dodano $b$ – odjęcie $b$ cofa dodawanie i zostaje samo $a$.'
    final: 'a = \frac{2P}{h} - b'
result: 'a) **$m = \frac{F}{a}$**, b) **$t = \frac{s}{v}$**, c) **$a = \frac{2P}{h} - b$**.'
answer: '**Punktacja (3 pkt):** po $1$ pkt za każdy poprawnie przekształcony wzór.'
```

```reveal
title: 'Zadanie 9 (3 pkt) – zadanie przekrojowe z geometrią'
prompt: 'Prostokątny plakat ma boki długości $(x + 4)\ \text{cm}$ oraz $(2x - 1)\ \text{cm}$ (gdzie $x > 1$). a) Zapisz i uprość wyrażenie opisujące **obwód** plakatu. b) Zapisz i uprość wyrażenie opisujące **pole** plakatu. c) Oblicz obwód i pole tego plakatu dla $x = 10$.'
hint: 'Obwód to $2 \cdot (\text{pierwszy bok}) + 2 \cdot (\text{drugi bok})$, a pole to iloczyn obu boków.'
parts:
  - label: 'a) Obwód'
    idea: 'Prostokąt ma dwa boki długości $x + 4$ i dwa boki długości $2x - 1$. Każdy bok bierzemy w nawias, bo przez $2$ mnożymy cały bok, a nie tylko jego część.'
    steps:
      - eq: '\text{Obw} = 2(x + 4) + 2(2x - 1)'
        op: 'Opuszczamy nawiasy'
        why: 'Mnożymy $2$ przez każdy wyraz w nawiasie: $2 \cdot x + 2 \cdot 4$ oraz $2 \cdot 2x - 2 \cdot 1$.'
      - eq: '\text{Obw} = 2x + 8 + 4x - 2'
        op: 'Redukujemy wyrazy podobne'
        why: 'Iksy z iksami ($2x + 4x = 6x$), liczby z liczbami ($8 - 2 = 6$).'
    final: '\text{Obw} = (6x + 6)\ \text{cm}'
  - label: 'b) Pole'
    idea: 'Pole prostokąta to iloczyn sąsiednich boków. Dwumian razy dwumian: każdy wyraz pierwszego nawiasu mnożymy przez każdy wyraz drugiego.'
    steps:
      - eq: 'P = (x + 4)(2x - 1)'
        op: 'Wymnażamy nawiasy'
        why: '$x \cdot 2x = 2x^2$, $x \cdot (-1) = -x$, $4 \cdot 2x = 8x$, $4 \cdot (-1) = -4$.'
      - eq: 'P = 2x^2 - x + 8x - 4'
        op: 'Redukujemy wyrazy z $x$: $-x + 8x = 7x$'
        why: '$-x$ to $-1x$: zabieramy jeden iks i dokładamy osiem – zostaje $7x$.'
    final: 'P = (2x^2 + 7x - 4)\ \text{cm}^2'
  - label: 'c) Obwód dla $x = 10$'
    idea: 'Wstawiamy $x = 10$ do uproszczonego wzoru – mnożenie przed dodawaniem.'
    final: '\text{Obw} = 6 \cdot 10 + 6 = 66\ \text{cm}'
  - label: 'c) Pole dla $x = 10$'
    steps:
      - eq: 'P = 2 \cdot 10^2 + 7 \cdot 10 - 4'
        op: 'Najpierw potęga, potem mnożenia'
        why: 'Potęga działa tylko na $10$: $10^2 = 100$, więc $2 \cdot 10^2 = 2 \cdot 100 = 200$, a nie $20^2$.'
    final: 'P = 200 + 70 - 4 = 266\ \text{cm}^2'
result: 'a) Obwód: **$(6x + 6)\ \text{cm}$**. b) Pole: **$(2x^2 + 7x - 4)\ \text{cm}^2$**. c) Dla $x = 10$: obwód **$66\ \text{cm}$**, pole **$266\ \text{cm}^2$**. Sprawdzenie na bokach: $x + 4 = 14\ \text{cm}$, $2x - 1 = 19\ \text{cm}$, a $14 \cdot 19 = 266$ – zgadza się.'
answer: '**Punktacja (3 pkt):** $1$ pkt za obwód $(6x + 6)\ \text{cm}$; $1$ pkt za pole $(2x^2 + 7x - 4)\ \text{cm}^2$; $1$ pkt za obie wartości dla $x = 10$.'
```

## Część II – Test przekrojowy (9 punktów)

```quiz
title: Test końcowy – rozdział 4 (Wyrażenia algebraiczne i wzory)
questions:
  - question: 'Ile wynosi wartość wyrażenia $2x^2 - 5x$ dla $x = -2$?'
    options:
      - text: '$18$'
        correct: true
      - text: '$2$'
        feedback: 'Pamiętaj o nawiasie wokół $-2$: $2 \cdot (-2)^2 = 8$ oraz $-5 \cdot (-2) = +10$, więc razem $8 + 10 = 18$!'
      - text: '$-2$'
        feedback: 'Oba wyrazy po podstawieniu są dodatnie: $+8$ oraz $+10$, razem $18$.'
      - text: '$-18$'
        feedback: 'Sprawdź znaki: $(-2)^2 = +4$ oraz $-5 \cdot (-2) = +10$.'
  - question: 'Jaką postać uporządkowaną ma jednomian $3a \cdot (-2b) \cdot 4a$?'
    options:
      - text: '$-24a^2 b$'
        correct: true
      - text: '$-24ab$'
        feedback: 'Litera $a$ występuje dwa razy w mnożeniu: $a \cdot a = a^2$!'
      - text: '$5a^2 b$'
        feedback: 'Liczby mnożymy ($3 \cdot (-2) \cdot 4 = -24$), a nie dodajemy!'
      - text: '$24a^2 b$'
        feedback: 'W iloczynie występuje jeden czynnik ujemny ($-2$), więc wynik jest ujemny!'
  - question: 'Które z poniższych wyrażeń jest równe $3x^2 - 2x + 5x - x^2$?'
    options:
      - text: '$2x^2 + 3x$'
        correct: true
      - text: '$5x^3$'
        feedback: 'Nie mieszaj $x^2$ z $x$ i nie zmieniaj wykładników przy dodawaniu!'
      - text: '$2x^2 + 7x$'
        feedback: 'Przed $2x$ stoi minus: $-2x + 5x = +3x$, a nie $+7x$.'
      - text: '$3x^2 + 3x$'
        feedback: 'Pamiętaj o odjęciu ostatniego $x^2$: $3x^2 - 1x^2 = 2x^2$.'
  - question: 'Jaki jest wynik działania $(4a - 7) - (a - 10)$?'
    options:
      - text: '$3a + 3$'
        correct: true
      - text: '$3a - 17$'
        feedback: 'Minus przed nawiasem zmienia $-10$ na $+10$, więc $-7 + 10 = +3$!'
      - text: '$5a + 3$'
        feedback: 'Odejmujemy $a$ od $4a$: $4a - a = 3a$.'
      - text: '$3a - 3$'
        feedback: 'Sprawdź: $-7 + 10 = +3$.'
  - question: 'Ile wynosi wynik mnożenia $-3x(x^2 - 2x + 1)$?'
    options:
      - text: '$-3x^3 + 6x^2 - 3x$'
        correct: true
      - text: '$-3x^3 - 6x^2 + 3x$'
        feedback: 'Ujemny czynnik $-3x$ zmienia znak KAŻDEGO wyrazu w nawiasie: $(-3x)\cdot(-2x) = +6x^2$ oraz $(-3x)\cdot 1 = -3x$!'
      - text: '$-3x^2 + 6x - 3$'
        feedback: 'Mnożąc przez $x$, zwiększamy potęgę $x$ w każdym wyrazie o $1$: $x \cdot x^2 = x^3$, $x \cdot x = x^2$, $x \cdot 1 = x$.'
      - text: '$-3x^3 + 6x^2 - 1$'
        feedback: 'Trzeci wyraz w nawiasie ($+1$) także trzeba pomnożyć przez $-3x$, co daje $-3x$!'
  - question: 'Który zapis jest poprawnym wynikiem wyłączenia największego wspólnego czynnika z sumy $15y^2 - 5y$?'
    options:
      - text: '$5y(3y - 1)$'
        correct: true
      - text: '$5y(3y)$'
        feedback: 'Po wymnożeniu $5y \cdot 3y = 15y^2$ – brakuje $-5y$! W nawiasie musi zostać $-1$.'
      - text: '$5(3y^2 - y)$'
        feedback: 'Można wyłączyć także wspólne $y$ – największy czynnik to $5y$.'
      - text: '$5y(3y - 5)$'
        feedback: 'Sprawdź przez wymnożenie: $5y \cdot (-5) = -25y \neq -5y$!'
  - question: 'Jaką postać po wymnożeniu i redukcji ma wyrażenie $(x - 6)(x + 2)$?'
    options:
      - text: '$x^2 - 4x - 12$'
        correct: true
      - text: '$x^2 + 4x - 12$'
        feedback: 'Sprawdź środkowe wyrazy: $+2x - 6x = -4x$ (minus przeważa)!'
      - text: '$x^2 - 12$'
        feedback: 'Zgubiono dwa środkowe prostokąty: $+2x$ i $-6x$!'
      - text: '$x^2 - 8x - 12$'
        feedback: 'Sprawdź znaki wyrazów środkowych: $x \cdot 2 = +2x$ oraz $(-6) \cdot x = -6x$, więc $2x - 6x = -4x$.'
  - question: 'Które wyrażenie jest równe $(2x - 3)^2$?'
    options:
      - text: '$4x^2 - 12x + 9$'
        correct: true
      - text: '$4x^2 - 9$'
        feedback: 'Rozpisz na dwa nawiasy: $(2x - 3)(2x - 3)$ daje $4x^2 - 6x - 6x + 9$, czyli $4x^2 - 12x + 9$!'
      - text: '$4x^2 - 6x + 9$'
        feedback: 'Środkowy iloczyn $-6x$ pojawia się dwa razy: $-6x - 6x = -12x$.'
      - text: '$4x^2 - 12x - 9$'
        feedback: 'Ostatni iloczyn to $(-3) \cdot (-3) = +9$ (dwa minusy dają plus)!'
  - question: 'Ze wzoru $R = \frac{U}{I}$ wyznacz natężenie prądu $I$.'
    options:
      - text: '$I = \frac{U}{R}$'
        correct: true
      - text: '$I = R \cdot U$'
        feedback: 'Szukane $I$ jest w mianowniku! Pomnóż obie strony przez $I$ ($R \cdot I = U$), a potem podziel przez $R$: $I = \frac{U}{R}$!'
      - text: '$I = \frac{R}{U}$'
        feedback: 'Sprawdź testem liczbowym: jeśli $U = 12, I = 3$, to $R = 4$. Wzór $\frac{R}{U}$ dałby $\frac{4}{12} = \frac{1}{3}$, a nie $3$!'
      - text: '$I = U - R$'
        feedback: 'Dzielenie we wzorze cofamy mnożeniem i dzieleniem, a nie odejmowaniem.'
```

## Część III – Samoocena i plan działania

Zsumuj punkty z Części I (maks. $21\ \text{pkt}$) oraz Części II (maks. $9\ \text{pkt}$ – po $1\ \text{pkt}$ za poprawną odpowiedź). Łącznie możesz zdobyć **$30\ \text{punktów}$**.

| Twój wynik | Poziom opanowania | Rekomendacja |
| :--- | :--- | :--- |
| **$26$–$30\ \text{pkt}$** | **Znakomicie!** | Algebra z rozdziału 4 opanowana bez zarzutu – masz świetną bazę przed kolejnym rozdziałem o równaniach! |
| **$20$–$25\ \text{pkt}$** | **Dobrze** | Bardzo solidny wynik! Przeanalizuj dokładnie tylko te 1–2 zadania, w których umknął znak lub czynnik. |
| **$14$–$19\ \text{pkt}$** | **Wymaga utrwalenia** | Wróć do wybranych lekcji według poniższej checklisty i przećwicz spokojnie po kilka przykładów. |
| **Poniżej $14\ \text{pkt}$** | **Czas na powtórkę** | Przejdź jeszcze raz fiszki i zadania z lekcji *Powtórka: wyrażenia algebraiczne i przekształcanie wzorów* – umiejętności z tego działu będą kluczowe w rozdziale o równaniach! |

```steps
title: Checklista – dokąd wrócić po ewentualnym błędzie?
steps:
  - icon: '1️⃣'
    title: 'Błąd w Zadaniu 1 lub 2 (budowanie wyrażeń i ujemne wartości)'
    text: 'Wróć do lekcji **Wyrażenia algebraiczne jednej i dwóch zmiennych oraz ich wartości** – utrwal nawiasy przy podstawianiu liczb ujemnych.'
  - icon: '2️⃣'
    title: 'Błąd w Zadaniu 3 lub 4 (redukcja i minus przed nawiasem)'
    text: 'Wróć do lekcji **Jednomiany i redukcja wyrazów podobnych** oraz **Dodawanie i odejmowanie sum algebraicznych**.'
  - icon: '3️⃣'
    title: 'Błąd w Zadaniu 5 lub 6 (mnożenie przez nawias i wyłączanie)'
    text: 'Wróć do lekcji **Mnożenie jednomianu przez sumę i wyłączanie przed nawias** – pamiętaj o sprawdzaniu przez wymnożenie!'
  - icon: '4️⃣'
    title: 'Błąd w Zadaniu 7 lub 9 (mnożenie dwumianów i nawias ochronny)'
    text: 'Wróć do lekcji **Mnożenie dwóch dwumianów: pole prostokąta w czterech kawałkach** – wypróbuj metodę tabelki $2 \times 2$.'
  - icon: '5️⃣'
    title: 'Błąd w Zadaniu 8 (przekształcanie wzorów)'
    text: 'Wróć do lekcji **Przekształcanie wzorów z geometrii, fizyki i chemii** – utrwal wyciąganie litery z mianownika i test liczbowy.'
done: Samoocena zakończona!
```
