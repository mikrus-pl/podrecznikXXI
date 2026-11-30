---
title: "Powtórka: wyrażenia algebraiczne i przekształcanie wzorów"
requirements: ["kl7-8.2.1", "kl7-8.2.2", "kl7-8.2.3", "kl7-8.2.4", "kl7-8.2.5", "kl7-8.2.6", "kl7-8.2.7", "kl7-8.2.8"]
minutes: 45
status: szkic
goals:
  - 'utrwalisz wszystkie umiejętności rozdziału 4: budowanie wyrażeń, obliczanie wartości, redukcję, działania na nawiasach, wyłączanie i przekształcanie wzorów,'
  - 'przypomnisz sobie wszystkie najczęstsze pułapki znakowe i sposoby szybkiego sprawdzania wyników,'
  - 'rozwiążesz przekrojowy zestaw ćwiczeń przygotowujący do sprawdzianu z rozdziału 4.'
keywords: [powtórka, wyrażenia algebraiczne, jednomiany, redukcja, opuszczanie nawiasów, wyłączanie przed nawias, mnożenie dwumianów, przekształcanie wzorów]
---

## Mapa rozdziału 4

Przejdź przez sześć kroków podsumowujących cały dział o wyrażeniach algebraicznych – sprawdź, czy każdy z nich jest w pełni opanowany.

```steps
title: Sześć filarów rozdziału 4
steps:
  - icon: '🏷️'
    title: 'Wyrażenia jednej i dwóch zmiennych oraz wartości liczbowe'
    text: 'Litery to „pudełka” na liczby (np. $18u + 26n$). Podstawiając **liczbę ujemną**, ZAWSZE wpisujemy ją w nawiasie – zwłaszcza przy potęgach ($x^2$ dla $x = -3$ to $(-3)^2 = 9$).'
  - icon: '🍎'
    title: 'Jednomiany i wyrazy podobne'
    text: 'Jednomian porządkujemy: najpierw jedna liczba (współczynnik), potem litery alfabetycznie z potęgami ($-6x^2 y$). Redukujemy **tylko** wyrazy o identycznej części literowej ($2x + 3x = 5x$, ale $2x + 3x^2$ zostaje bez zmian!).'
  - icon: '➖'
    title: 'Opuszczanie nawiasów (plus i minus)'
    text: 'Plus przed nawiasem nic nie zmienia. Minus przed nawiasem zmienia znak **każdego** wyrazu w środku na przeciwny: $-(a - b + c) = -a + b - c$.'
  - icon: '↔️'
    title: 'Rozdzielność w dwie strony: mnożenie i wyłączanie'
    text: 'Mnożąc jednomian przez sumę, mnożymy przez każdy wyraz ($3x(2x - 5) = 6x^2 - 15x$). Wyłączając przed nawias, bierzemy NWD liczb i wspólne litery ($9y^2 - 3y = 3y(3y - 1)$) i sprawdzamy wynik przez wymnożenie z powrotem!'
  - icon: '🧩'
    title: 'Mnożenie dwóch dwumianów'
    text: 'Pole prostokąta w czterech kawałkach: $(a + b)(c + d) = ac + ad + bc + bd$. Kwadrat dwumianu rozpisujemy: $(x + 3)^2 = (x + 3)(x + 3) = x^2 + 6x + 9$. Przed minusem używamy nawiasu ochronnego!'
  - icon: '⚖️'
    title: 'Przekształcanie wzorów'
    text: 'Wykonujemy te same działania po obu stronach równości. Gdy szukana litera siedzi w mianowniku ($d = \frac{m}{V}$), najpierw mnożymy obie strony przez ten mianownik ($V = \frac{m}{d}$).'
done: Cały rozdział 4 uporządkowany!
```

```scene
model: matematyka/kafelek-algebry-nawiasy
title: 'Powtórka z kafelkami: przypomnij i sprawdź'
caption: 'Kwadrat to $x^2$, pasek to $x$, kwadracik to $1$; niebieski kafelek jest dodatni, różowy – ujemny. W każdej parze kroków najpierw pytanie, potem odpowiedź. Przyciski pod rysunkiem pozwalają sprawdzić się wcześniej.'
height: 460
params: { przyklad: wartosc-kwadrat, etap: 0, x: -2 }
controls:
  - id: przyklad
    label: Zadanie
    type: choice
    options:
      - { value: wartosc-kwadrat, label: 'wartość x² − 3x + 5' }
      - { value: dwa-nawiasy, label: 'dwa nawiasy z minusem' }
      - { value: kwadrat-dwumianu, label: '(x + 3)²' }
      - { value: obwod, label: 'L = 2a + 2b, wyznacz a' }
  - { id: x, label: 'Liczba x', type: slider, min: -3, max: 3, step: 1, value: -2 }
steps:
  - title: 'Przypomnij: wartość wyrażenia'
    text: 'Ile wynosi $x^2 - 3x + 5$ dla $x = -2$? Policz w zeszycie, pamiętając o nawiasie, potem przejdź dalej.'
    state: { przyklad: wartosc-kwadrat, x: -2, etap: 0 }
  - title: 'Sprawdź: 15'
    text: '$(-2)^2 = 4$ dodatnie jedynki, $-3 \cdot (-2) = 6$ dodatnich, do tego $5$. Razem $15$.'
    state: { przyklad: wartosc-kwadrat, x: -2, etap: 3 }
  - title: 'Przypomnij: minus przed nawiasem'
    text: 'Które kafelki zmienią kolor po opuszczeniu nawiasów? Jaki będzie wynik po redukcji?'
    state: { przyklad: dwa-nawiasy, etap: 0 }
  - title: 'Sprawdź: x² + 3x + 2'
    text: 'Oba nawiasy mają przed sobą minus, więc kolor zmienia **każdy** kafelek. Po redukcji: $x^2 + 3x + 2$.'
    state: { przyklad: dwa-nawiasy, etap: 4 }
  - title: 'Przypomnij: kwadrat dwumianu'
    text: 'Ile pól powstanie w kwadracie o boku $x + 3$? Co wyjdzie po redukcji?'
    state: { przyklad: kwadrat-dwumianu, etap: 0 }
  - title: 'Sprawdź: x² + 6x + 9'
    text: 'Cztery pola: $x^2$, dwa razy $3x$ i $9$. Zatem $(x + 3)^2 = x^2 + 6x + 9$.'
    state: { przyklad: kwadrat-dwumianu, etap: 3 }
  - title: 'Przypomnij: przekształcanie wzoru'
    text: 'Wyznacz $a$ ze wzoru $L = 2a + 2b$. Wykonuj ruchy przyciskami – zawsze po obu stronach.'
    state: { przyklad: obwod, etap: 0 }
  - title: 'Sprawdź: a = (L − 2b) : 2'
    text: 'Najpierw $-2b$, potem $:2$ i zamiana stron: $a = \frac{L - 2b}{2}$.'
    state: { przyklad: obwod, etap: 3 }
parts:
  - id: zapis
    name: Zapis
    text: 'Zadanie w bieżącym etapie.'
  - id: kafelki
    name: Kafelki
    text: 'Kliknij kafelek – podświetlą się wszystkie takie same.'
  - id: ruchy
    name: Przyciski
    text: 'Następny etap albo krok wstecz – można sprawdzić się samodzielnie.'
```

## Fiszki – sprawdź definicje i pułapki

```flashcards
title: Najważniejsze zasady i pułapki rozdziału 4
cards:
  - front: 'Wartość $x^2 - 2x$ dla $x = -3$'
    back: 'Stawiamy nawiasy wokół $-3$: $(-3)^2 - 2 \cdot (-3) = 9 + 6 = 15$ (nie $-9 + 6 = -3$!).'
  - front: 'Dlaczego $2x + 3x^2$ nie da się zredukować?'
    back: 'Bo $x$ i $x^2$ mają różne wykładniki – nie są wyrazami podobnymi (jak pojedyncze jabłka i skrzynki z jabłkami).'
  - front: 'Różnica między $3x + 3x$ a $3x \cdot 3x$'
    back: 'Przy dodawaniu potęga się nie zmienia: $3x + 3x = 6x$. Przy mnożeniu rośnie: $3x \cdot 3x = 9x^2$.'
  - front: 'Jak opuścić nawias w $-(4x - 7y + 2)$?'
    back: 'Zmieniamy znak każdego wyrazu (także pierwszego!): $-4x + 7y - 2$.'
  - front: 'Wyłącz największy czynnik z $6a^2 - 3a$'
    back: '$3a(2a - 1)$ – pamiętaj o $-1$ w nawiasie, gdy wyłączasz cały drugi wyraz!'
  - front: 'Dlaczego $(x - 4)^2 \neq x^2 - 16$?'
    back: 'Bo $(x - 4)^2 = (x - 4)(x - 4) = x^2 - 4x - 4x + 16 = x^2 - 8x + 16$ (cztery prostokąty i plus przy $16$!).'
  - front: 'Jak chronić znaki w $10 - (x + 1)(x - 3)$?'
    back: 'Stosujemy nawias ochronny: $10 - (x^2 - 2x - 3) = 10 - x^2 + 2x + 3 = -x^2 + 2x + 13$.'
  - front: 'Pierwszy krok wyznaczania $t$ ze wzoru $v = \frac{s}{t}$'
    back: 'Mnożymy obie strony przez mianownik $t$ ($v \cdot t = s$), a dopiero potem dzielimy przez $v$ ($t = \frac{s}{v}$).'
```

## Rozgrzewka: połącz w pary

```match
title: Połącz wyrażenie lub wzór z poprawnym przekształceniem
pairs:
  - { left: 'Wartość $a^2 - 3a$ dla $a = -2$', right: '$10$' }
  - { left: '$(-2x) \cdot 5y \cdot (-x)$', right: '$10x^2 y$' }
  - { left: '$(4x - 3) - (2x - 8)$', right: '$2x + 5$' }
  - { left: '$8a^2 - 4a$', right: '$4a(2a - 1)$' }
  - { left: '$(x - 3)(x + 5)$', right: '$x^2 + 2x - 15$' }
  - { left: '$P = \frac{a \cdot h}{2}$, wyznacz $h$', right: '$h = \frac{2P}{a}$' }
```

## Zestaw zadań powtórkowych

Rozwiąż zadania samodzielnie w zeszycie, a następnie odsłoń odpowiedzi i sprawdź każdy krok.

```reveal
title: Zadanie 1 – budowanie wyrażenia i podstawianie liczb ujemnych
prompt: 'a) Kilogram jabłek kosztuje $4\ \text{zł}$, a kilogram gruszek $7\ \text{zł}$. Zapisz wyrażenie opisujące łączny koszt zakupu $a\ \text{kg}$ jabłek i $b\ \text{kg}$ gruszek. b) Oblicz wartość liczbową wyrażenia $2x^2 - 3xy + y$ dla $x = -2$ i $y = 3$.'
hint: 'W b) każde $-2$ wpisuj w nawiasie i najpierw wykonaj potęgowanie!'
idea: 'Wyrażenie algebraiczne to przepis na rachunek: litera zastępuje liczbę, której jeszcze nie znamy. Żeby obliczyć wartość, wstawiamy liczby w miejsce liter – liczbę ujemną w nawiasie – i liczymy w zwykłej kolejności: potęgi, mnożenie, dodawanie i odejmowanie.'
parts:
  - label: 'a) koszt zakupu'
    idea: 'Kilogram jabłek kosztuje $4\ \text{zł}$, więc $a$ kilogramów to $a$ razy po $4\ \text{zł}$, czyli $4a$. Tak samo $b$ kilogramów gruszek kosztuje $7b$. Łączny koszt (w złotych) to suma.'
    final: '4a + 7b'
  - label: 'b) wartość dla $x = -2$ i $y = 3$'
    task: '2x^2 - 3xy + y'
    steps:
      - eq: '2 \cdot (-2)^2 - 3 \cdot (-2) \cdot 3 + 3'
        op: 'Najpierw potęga: $(-2)^2 = 4$'
        why: 'Do kwadratu podnosimy całe $x$ – razem z minusem – dlatego $-2$ stoi w nawiasie: $(-2) \cdot (-2) = 4$. Bez nawiasu wyszłoby $-4$.'
      - eq: '2 \cdot 4 - 3 \cdot (-2) \cdot 3 + 3'
        op: 'Mnożenia: $2 \cdot 4 = 8$ oraz $3 \cdot (-2) \cdot 3 = -18$'
        why: 'Mnożenie wykonujemy przed dodawaniem i odejmowaniem. Jeden czynnik ujemny daje iloczyn ujemny.'
      - eq: '8 - (-18) + 3'
        op: 'Odejmowanie liczby ujemnej zamieniamy na dodawanie'
        why: 'Odjąć liczbę to dodać liczbę do niej przeciwną: $-(-18) = +18$.'
      - eq: '8 + 18 + 3 = 29'
    final: '2x^2 - 3xy + y = 29'
```

```reveal
title: 'Zadanie 2 – porządkowanie, redukcja i odejmowanie sum'
prompt: 'a) Uporządkuj jednomian $(-3a) \cdot 2b \cdot (-a^2)$. b) Opuść nawiasy i zredukuj wyrazy podobne: $(4x^2 - 3x + 5) - (6x^2 - 3x - 2)$.'
hint: 'W a) sprawdź znak iloczynu dwóch liczb ujemnych i dodaj wykładniki przy $a$. W b) zmień znaki wszystkich trzech wyrazów drugiego nawiasu.'
idea: 'Porządkujemy według praw działań: czynniki iloczynu wolno przestawiać i grupować, a dodawać i odejmować można tylko wyrazy podobne – z tymi samymi literami w tych samych potęgach.'
parts:
  - label: 'a)'
    task: '(-3a) \cdot 2b \cdot (-a^2)'
    steps:
      - eq: '(-3a) \cdot 2b \cdot (-a^2)'
        op: 'Grupujemy liczby na początku, a litery w kolejności alfabetycznej'
        why: 'Mnożenie jest przemienne i łączne – kolejność i grupowanie czynników nie zmieniają wyniku. Minus przy $a^2$ to czynnik $-1$.'
      - eq: '(-3) \cdot 2 \cdot (-1) \cdot a \cdot a^2 \cdot b'
        op: 'Mnożymy liczby: $(-3) \cdot 2 \cdot (-1) = 6$'
        why: 'Dwa minusy w iloczynie łączą się w parę i dają plus.'
      - eq: '6 \cdot a \cdot a^2 \cdot b'
        op: 'Łączymy potęgi: $a \cdot a^2 = a^3$'
        why: '$a \cdot a^2$ to $a \cdot a \cdot a$ – trzy czynniki $a$. Wykładniki dodajemy: $1 + 2 = 3$.'
      - eq: '6a^3 b'
    final: '(-3a) \cdot 2b \cdot (-a^2) = 6a^3 b'
  - label: 'b)'
    task: '(4x^2 - 3x + 5) - (6x^2 - 3x - 2)'
    steps:
      - eq: '(4x^2 - 3x + 5) - (6x^2 - 3x - 2)'
        op: 'Opuszczamy nawiasy, zmieniając znaki wszystkich wyrazów drugiego'
        why: 'Odejmujemy **całą** drugą sumę, więc odejmujemy każdy jej wyraz: $+6x^2$ staje się $-6x^2$, $-3x$ – $+3x$, a $-2$ – $+2$.'
      - eq: '4x^2 - 3x + 5 - 6x^2 + 3x + 2'
        op: 'Redukujemy: $4x^2 - 6x^2 = -2x^2$, $-3x + 3x = 0$, $5 + 2 = 7$'
      - eq: '-2x^2 + 7'
    final: '(4x^2 - 3x + 5) - (6x^2 - 3x - 2) = -2x^2 + 7'
```

```reveal
title: Zadanie 3 – wyłączanie przed nawias i mnożenie dwumianów
prompt: 'a) Wyłącz możliwie największy wspólny czynnik przed nawias: $18x^2 - 12x$ oraz $5a^2 + 5a$. b) Wykonaj działania i uprość: $3x(x - 4) - (x - 2)(3x + 1)$.'
hint: 'W b) wynik mnożenia dwóch dwumianów trzymaj najpierw w nawiasie ochronnym, zanim opuścisz minus!'
idea: 'Wyłączanie przed nawias to mnożenie „od tyłu”: szukamy czynnika, który siedzi w każdym wyrazie, i zapisujemy sumę jako ten czynnik razy nawias. Mnożąc nawiasy, mnożymy każdy wyraz przez każdy (rozdzielność mnożenia).'
parts:
  - label: 'a) pierwsze wyrażenie'
    task: '18x^2 - 12x'
    idea: 'Największy wspólny dzielnik liczb to $\text{NWD}(18, 12) = 6$, a wspólna litera to $x$ – wyłączamy $6x$.'
    steps:
      - eq: '18x^2 - 12x = 6x \cdot 3x - 6x \cdot 2'
        op: 'Wyłączamy $6x$ przed nawias'
        why: 'Rozdzielność mnożenia działa w obie strony: $6x(3x - 2) = 6x \cdot 3x - 6x \cdot 2$. W nawiasie zostaje to, przez co trzeba pomnożyć $6x$, żeby wróciły oba wyrazy.'
      - eq: '6x(3x - 2)'
    final: '18x^2 - 12x = 6x(3x - 2)'
  - label: 'a) drugie wyrażenie'
    task: '5a^2 + 5a'
    steps:
      - eq: '5a^2 + 5a = 5a \cdot a + 5a \cdot 1'
        op: 'Wyłączamy $5a$ przed nawias'
        why: 'Drugi wyraz to cały wspólny czynnik $5a$, czyli $5a \cdot 1$. Dlatego w nawiasie koniecznie zostaje $+1$ – bez niego po wymnożeniu nie wróciłoby $5a$.'
      - eq: '5a(a + 1)'
    final: '5a^2 + 5a = 5a(a + 1)'
  - label: 'b)'
    task: '3x(x - 4) - (x - 2)(3x + 1)'
    steps:
      - eq: '3x(x - 4) - (x - 2)(3x + 1)'
        op: 'Mnożymy $3x$ przez nawias'
        why: '$3x$ mnoży każdy wyraz nawiasu: $3x \cdot x = 3x^2$ i $3x \cdot (-4) = -12x$.'
      - eq: '3x^2 - 12x - (x - 2)(3x + 1)'
        op: 'Mnożymy dwumiany, a wynik zostawiamy w nawiasie ochronnym'
        why: 'Każdy wyraz pierwszego nawiasu mnożymy przez każdy wyraz drugiego: $x \cdot 3x + x \cdot 1 - 2 \cdot 3x - 2 \cdot 1$. Minus stoi przed **całym** iloczynem, więc wynik trzymamy w nawiasie – inaczej łatwo o błąd znaku.'
      - eq: '3x^2 - 12x - (3x^2 + x - 6x - 2)'
        op: 'Redukujemy w nawiasie: $x - 6x = -5x$'
      - eq: '3x^2 - 12x - (3x^2 - 5x - 2)'
        op: 'Opuszczamy nawias, zmieniając wszystkie znaki w środku'
        why: 'Odejmujemy całą sumę, więc odejmujemy każdy jej wyraz: $+3x^2$ staje się $-3x^2$, $-5x$ – $+5x$, a $-2$ – $+2$.'
      - eq: '3x^2 - 12x - 3x^2 + 5x + 2'
        op: 'Redukujemy: $3x^2 - 3x^2 = 0$, $-12x + 5x = -7x$'
      - eq: '-7x + 2'
    final: '3x(x - 4) - (x - 2)(3x + 1) = -7x + 2'
```

```reveal
title: Zadanie 4 – przekształcanie wzorów z fizyki i geometrii
prompt: 'Wyznacz wskazaną literę (przy dodatnich wartościach zmiennych): a) $U = I \cdot R$ – wyznacz $I$, b) $d = \frac{m}{V}$ – wyznacz $V$, c) $P = \frac{(a + b)h}{2}$ – wyznacz $b$.'
hint: 'W b) najpierw pomnóż obie strony przez $V$. W c) pomnóż przez $2$, podziel przez $h$, a na końcu odejmij $a$.'
idea: 'Wzór przekształcamy jak równanie na wadze – to samo działanie po obu stronach. Działania przy szukanej literze cofamy w odwrotnej kolejności: mnożenie dzieleniem, dzielenie mnożeniem, dodawanie odejmowaniem.'
parts:
  - label: 'a) $I$'
    task: 'U = I \cdot R'
    steps:
      - eq: 'U = I \cdot R'
        op: 'Dzielimy obie strony przez $R$ ($\mid :R$)'
        why: 'Po prawej $I \cdot R : R = I$ – dzielenie cofa mnożenie.'
      - eq: '\frac{U}{R} = I'
        op: 'Zamieniamy strony'
      - eq: 'I = \frac{U}{R}'
    final: 'I = \frac{U}{R}'
  - label: 'b) $V$'
    task: 'd = \frac{m}{V}'
    steps:
      - eq: 'd = \frac{m}{V}'
        op: 'Mnożymy obie strony przez $V$ ($\mid \cdot V$)'
        why: 'Szukane $V$ stoi w mianowniku. Po prawej $\frac{m}{V} \cdot V = m$ – mnożenie cofa dzielenie – a $V$ pojawia się po lewej, już nie w mianowniku.'
      - eq: 'd \cdot V = m'
        op: 'Dzielimy obie strony przez $d$ ($\mid :d$)'
        why: 'Przy $V$ zostało mnożenie przez $d$ – cofamy je dzieleniem.'
      - eq: 'V = \frac{m}{d}'
    final: 'V = \frac{m}{d}'
  - label: 'c) $b$'
    task: 'P = \frac{(a + b)h}{2}'
    steps:
      - eq: 'P = \frac{(a + b)h}{2}'
        op: 'Mnożymy obie strony przez $2$ ($\mid \cdot 2$)'
        why: 'Dzielenie przez $2$ wykonuje się na końcu, więc cofamy je pierwsze: mnożenie przez $2$ znosi dzielenie przez $2$.'
      - eq: '2P = (a + b)h'
        op: 'Dzielimy obie strony przez $h$ ($\mid :h$)'
        why: 'Cała suma $a + b$ jest mnożona przez $h$ – dzielenie przez $h$ ją uwalnia.'
      - eq: '\frac{2P}{h} = a + b'
        op: 'Odejmujemy $a$ od obu stron ($\mid -a$)'
        why: 'Przy $b$ zostało dodawanie $a$ – cofamy je odejmowaniem.'
      - eq: '\frac{2P}{h} - a = b'
        op: 'Zamieniamy strony'
      - eq: 'b = \frac{2P}{h} - a'
    final: 'b = \frac{2P}{h} - a'
```

## Sprawdź się przed sprawdzianem

```quiz
title: Mini-test powtórkowy z rozdziału 4
questions:
  - question: 'Ile wynosi wartość wyrażenia $-x^2 + 4x$ dla $x = -3$?'
    options:
      - text: '$-21$'
        correct: true
      - text: '$-3$'
        feedback: 'Uwaga na minus stojący PRZED $x^2$! Najpierw potęgujemy $x = -3$: $(-3)^2 = 9$, a potem dopisujemy minus z przodu: $-9$. Dalej: $-9 + 4 \cdot (-3) = -9 - 12 = -21$!'
      - text: '$3$'
        feedback: 'Oba wyrazy są ujemne: $-(-3)^2 = -9$ oraz $4 \cdot (-3) = -12$.'
      - text: '$21$'
        feedback: 'Sprawdź znaki obu składników – wynik jest ujemny!'
  - question: 'Jaką postać po uproszczeniu ma wyrażenie $(3a - 5b) - (a - 8b)$?'
    options:
      - text: '$2a + 3b$'
        correct: true
      - text: '$2a - 13b$'
        feedback: 'Minus przed nawiasem zmienia $-8b$ na $+8b$, więc $-5b + 8b = +3b$!'
      - text: '$4a + 3b$'
        feedback: 'Odejmujemy $a$ od $3a$: $3a - a = 2a$.'
      - text: '$2a - 3b$'
        feedback: 'Sprawdź rachunek: $-5 + 8 = +3$.'
  - question: 'Jak wygląda wyrażenie $12x^2 - 6x$ po wyłączeniu największego wspólnego czynnika przed nawias?'
    options:
      - text: '$6x(2x - 1)$'
        correct: true
      - text: '$6x(2x)$'
        feedback: 'Sprawdź przez wymnożenie: $6x \cdot 2x = 12x^2$, zniknęło $-6x$! W nawiasie musi zostać $-1$.'
      - text: '$6(2x^2 - x)$'
        feedback: 'Można wyłączyć także wspólną literę $x$ – największy czynnik to $6x$!'
      - text: '$6x(2x - 6)$'
        feedback: 'Sprawdź przez wymnożenie: $6x \cdot (-6) = -36x$, a nie $-6x$!'
  - question: 'Ile wynosi wynik mnożenia $(2x - 1)(x - 4)$?'
    options:
      - text: '$2x^2 - 9x + 4$'
        correct: true
      - text: '$2x^2 - 9x - 4$'
        feedback: 'Dwa minusy w iloczynie dają plus: $(-1) \cdot (-4) = +4$!'
      - text: '$2x^2 - 7x + 4$'
        feedback: 'Środkowe wyrazy mają ten sam znak: $2x \cdot (-4) = -8x$ oraz $(-1) \cdot x = -x$, razem $-9x$.'
      - text: '$2x^2 + 4$'
        feedback: 'Nie gub dwóch środkowych prostokątów: $-8x - x = -9x$!'
  - question: 'Ze wzoru $s = \frac{a \cdot t^2}{2}$ wyznacz przyspieszenie $a$.'
    options:
      - text: '$a = \frac{2s}{t^2}$'
        correct: true
      - text: '$a = \frac{s}{2t^2}$'
        feedback: 'Aby usunąć dwójkę z mianownika, mnożymy obie strony przez $2$ ($2s = a \cdot t^2$), a potem dzielimy przez $t^2$!'
      - text: '$a = 2s \cdot t^2$'
        feedback: 'Przy $a$ stoi mnożenie przez $t^2$, więc dzielimy przez $t^2$, a nie mnożymy.'
      - text: '$a = 2s - t^2$'
        feedback: 'Mnożenie cofamy dzieleniem, a nie odejmowaniem!'
```

## Podsumowanie

- Znasz już cały warsztat algebry klasy VII: od budowania wyrażeń dwóch zmiennych, przez redukcję i nawiasy, aż po mnożenie dwumianów i przekształcanie wzorów.
- Pamiętaj o trzech nawykach, które chronią przed większością błędów na sprawdzianie:
  1. **Nawiasy** przy podstawianiu liczb ujemnych, odejmowaniu sum i przed minusem przy iloczynie nawiasów.
  2. **Wymnażanie z powrotem** po każdym wyłączeniu czynnika przed nawias.
  3. **Test liczbowy** po każdym przekształceniu wzoru i skomplikowanym uproszczeniu!
