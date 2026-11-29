---
title: "Przekształcanie wzorów z geometrii, fizyki i chemii"
requirements: ["kl7-8.2.8"]
minutes: 45
status: szkic
goals:
  - 'wyznaczysz dowolną wskazaną literę ze wzorów z mnożeniem, np. $s = v \cdot t$, $F = m \cdot a$, $U = I \cdot R$,'
  - 'wyznaczysz wielkość stojącą w mianowniku ułamka, np. objętość $V$ ze wzoru $d = \frac{m}{V}$ lub czas $t$ ze wzoru $v = \frac{s}{t}$,'
  - 'przekształcisz wielokrokowe wzory geometryczne z ułamkami i nawiasami, w tym $P = \frac{a \cdot h}{2}$ oraz $P = \frac{(a + b)h}{2}$,'
  - 'zweryfikujesz poprawność przekształconego wzoru prostym testem liczbowym.'
keywords: [przekształcanie wzorów, wyznaczanie niewiadomej, działanie odwrotne, wzór na prędkość, wzór na gęstość, pole trapezu, mianownik]
---

## Jeden wzór zamiast czterech na pamięć

Na lekcjach fizyki, chemii i geometrii poznajesz dziesiątki wzorów: na drogę ($s = v \cdot t$), na gęstość ($d = \frac{m}{V}$), na siłę ($F = m \cdot a$), na napięcie prądu ($U = I \cdot R$), na pole trójkąta ($P = \frac{a \cdot h}{2}$) czy pole trapezu ($P = \frac{(a + b)h}{2}$).

Gdy w zadaniu z fizyki masz podaną gęstość $d$ i masę $m$, a trzeba obliczyć objętość $V$, nie musisz uczyć się na pamięć trzech oddzielnych wzorów na $d$, $m$ i $V$! Wystarczy znać **jeden** wzór i umieć wyznaczyć z niego dowolną literę.

```scene
model: matematyka/kafelek-algebry-nawiasy
title: Wzór na wadze szalkowej
caption: 'Lewa i prawa strona wzoru leżą na szalkach. Ruch wykonany po obu stronach zostawia wagę w równowadze, ruch tylko po jednej stronie ją przechyla. „Test liczbowy” wstawia przykładowe liczby i liczy obie strony.'
height: 460
params: { przyklad: droga, etap: 0, test: false }
controls:
  - id: przyklad
    label: Wzór
    type: choice
    options:
      - { value: droga, label: 's = v · t' }
      - { value: sila, label: 'F = m · a' }
      - { value: ohm, label: 'U = I · R' }
  - { id: test, label: Test liczbowy, type: toggle, value: false }
steps:
  - title: Wzór w równowadze
    text: 'Na lewej szalce $s$, na prawej $v \cdot t$ – obie strony są równe. Szukamy czasu $t$.'
    state: { przyklad: droga, etap: 0, test: false, blad: false }
  - title: Ruch tylko z jednej strony
    text: 'Dzielenie samej lewej strony przez $v$ przechyla wagę: test liczbowy pokazuje $4 \neq 20$. Tak nie wolno.'
    state: { przyklad: droga, etap: 0, test: true, blad: true }
  - title: Ten sam ruch po obu stronach
    text: 'Dzielimy **obie** strony przez $v$. Po prawej $v$ się skraca i zostaje samo $t$: $\frac{s}{v} = t$.'
    state: { przyklad: droga, etap: 1, test: false, blad: false }
  - title: Gotowy wzór
    text: 'Zamieniamy strony: $t = \frac{s}{v}$. Test: $v = 5$, $t = 4$ daje $s = 20$, a $\frac{20}{5} = 4$ – zgadza się.'
    state: { przyklad: droga, etap: 2, test: true, blad: false }
  - title: Siła
    text: 'Tak samo $F = m \cdot a$: dzielimy obie strony przez $m$, więc $a = \frac{F}{m}$.'
    state: { przyklad: sila, etap: 2, test: false, blad: false }
  - title: Prawo Ohma
    text: 'Z $U = I \cdot R$ dzielimy przez $I$: $R = \frac{U}{I}$. Wybierz wzór i przejdź ruchy przyciskami.'
    state: { przyklad: ohm, etap: 2, test: false, blad: false }
parts:
  - id: lewa
    name: Lewa strona
    text: 'Lewa strona wzoru. Szukana litera ma kolor akcentu.'
  - id: prawa
    name: Prawa strona
    text: 'Prawa strona wzoru.'
  - id: belka
    name: Belka
    text: 'Stoi poziomo, dopóki obie strony są równe.'
  - id: zapis
    name: Zapis
    text: 'Bieżący wzór; nad nim ostatni ruch przed skróceniem.'
  - id: ruchy
    name: Ruchy
    text: 'Ten sam ruch po obu stronach albo – na próbę – tylko po lewej.'
```

Jak to działa? Wyobraź sobie **wagę szalkową** w idealnej równowadze. Lewa i prawa strona równości ważą dokładnie tyle samo. Jeśli dodasz, odejmiesz, pomnożysz albo podzielisz **obie strony równości przez dokładnie to samo** (byle nie dzielić przez zero!), waga nadal pozostanie w idealnej równowadze!

```callout
kind: definicja
title: Co to znaczy „wyznaczyć literę ze wzoru”?
text: 'Wyznaczyć wskazaną wielkość (literę) ze wzoru to tak przekształcić równość za pomocą działań obustronnych, aby ta litera została **zupełnie sama** po jednej stronie znaku równości (w liczniku, bez żadnych liczb, minusów ani innych liter przy niej), a po drugiej stronie nie występowała już nigdzie.'
```

## Przypadek 1: Proste wzory z mnożeniem (s = v · t, F = m · a, U = I · R)

Kiedy szukana litera jest pomnożona przez inną literę, po prostu **cofamy mnożenie za pomocą dzielenia** (zakładamy, że wszystkie wielkości fizyczne i geometryczne są dodatnie, więc nie dzielimy przez zero):

- Ze wzoru na drogę $s = v \cdot t$ chcemy wyznaczyć **czas $t$**. Przy $t$ przeszkadza mnożenie przez $v$ – dzielimy obie strony przez $v$:
  $$s = v \cdot t \quad \Big| : v \qquad \implies \qquad t = \frac{s}{v}$$
- Ze wzoru na siłę $F = m \cdot a$ wyznaczamy **przyspieszenie $a$** – dzielimy obie strony przez $m$:
  $$F = m \cdot a \quad \Big| : m \qquad \implies \qquad a = \frac{F}{m}$$
- Ze wzoru $U = I \cdot R$ (prawo Ohma) wyznaczamy **opór $R$** – dzielimy obie strony przez $I$:
  $$U = I \cdot R \quad \Big| : I \qquad \implies \qquad R = \frac{U}{I}$$

## Przypadek 2: Gdy szukana litera siedzi w MIANOWNIKU! (d = m / V)

To najważniejsza umiejętność tej lekcji! Ze wzoru na gęstość:
$$
d = \frac{m}{V}
$$
chcemy wyznaczyć objętość **$V$**.

```scene
model: matematyka/kafelek-algebry-nawiasy
title: Litera w mianowniku
caption: 'Szukana litera ma kolor akcentu. Ruch po obu stronach zostawia wagę w równowadze; „Test liczbowy” wstawia przykładowe liczby.'
height: 460
params: { przyklad: gestosc, etap: 0, test: false }
controls:
  - id: przyklad
    label: Wzór
    type: choice
    options:
      - { value: gestosc, label: 'd = m / V' }
      - { value: stezenie, label: 'stężenie procentowe' }
  - { id: test, label: Test liczbowy, type: toggle, value: false }
steps:
  - title: V w mianowniku
    text: 'Szukana objętość $V$ siedzi pod kreską ułamkową. Ma zostać sama i w liczniku.'
    state: { przyklad: gestosc, etap: 0, pulapka: false, test: false }
  - title: Kuszący ruch
    text: 'Dzielimy przez $m$? Równość zostaje prawdziwa, ale wychodzi $\frac{d}{m} = \frac{1}{V}$ – $V$ dalej w mianowniku.'
    state: { przyklad: gestosc, etap: 0, pulapka: true, test: false }
  - title: Złoty ruch
    text: 'Mnożymy obie strony przez mianownik $V$. Po prawej $V$ się skraca: $d \cdot V = m$.'
    state: { przyklad: gestosc, etap: 1, pulapka: false, test: false }
  - title: Samo V
    text: 'Dzielimy przez $d$: $V = \frac{m}{d}$. Test: $m = 10$, $V = 2$ daje $d = 5$, a $\frac{10}{5} = 2$.'
    state: { przyklad: gestosc, etap: 2, pulapka: false, test: true }
  - title: Stężenie procentowe
    text: 'Masa roztworu $m_r$ też jest w mianowniku – najpierw mnożymy obie strony przez $m_r$.'
    state: { przyklad: stezenie, etap: 1, pulapka: false, test: false }
  - title: Masa roztworu
    text: 'Dzielimy przez $c_p$: $m_r = \frac{m_s \cdot 100\%}{c_p}$. Test: $20\ \text{g}$ substancji w $200\ \text{g}$ roztworu to $10\%$.'
    state: { przyklad: stezenie, etap: 2, pulapka: false, test: true }
parts:
  - id: lewa
    name: Lewa strona
    text: 'Lewa strona wzoru.'
  - id: prawa
    name: Prawa strona
    text: 'Prawa strona wzoru.'
  - id: test
    name: Test liczbowy
    text: 'Te same liczby wstawione po obu stronach – wyniki muszą być równe.'
  - id: zapis
    name: Zapis
    text: 'Bieżący wzór; nad nim ostatni ruch przed skróceniem.'
  - id: ruchy
    name: Ruchy
    text: 'Ten sam ruch po obu stronach albo – na próbę – tylko po lewej.'
```

Wielu uczniów próbuje od razu podzielić przez $m$, ale uwaga: to zostawia $V$ w mianowniku ($\frac{d}{m} = \frac{1}{V}$), a nam potrzebne jest samo $V$, a nie jego odwrotność!

**Złoty ruch ratunkowy:** jeśli szukana litera siedzi w mianowniku, **NAJPIERW pomnóż obie strony równości przez ten mianownik**, żeby wyciągnąć ją na górę!

```steps
title: Jak wyciągnąć literę z mianownika? Przykład ze wzorem na gęstość
steps:
  - icon: '1️⃣'
    title: 'Wzór wyjściowy: $d = \frac{m}{V}$, szukamy $V$'
    text: 'Widzimy, że szukana objętość $V$ jest uwięziona w mianowniku po prawej stronie.'
  - icon: '2️⃣'
    title: 'Krok 1 – pomnóż obie strony przez mianownik $V$'
    text: 'Po lewej dostajemy $d \cdot V$, a po prawej $V$ w liczniku i mianowniku skraca się, zostawiając samo $m$: **$d \cdot V = m$**.'
  - icon: '3️⃣'
    title: 'Krok 2 – podziel obie strony przez $d$'
    text: 'Teraz przy $V$ stoi już tylko zwykłe mnożenie przez $d$. Dzielimy obie strony przez $d$: **$V = \frac{m}{d}$**!'
done: Litera wyciągnięta z mianownika w dwóch ruchach!
```

Dokładnie tak samo wyznaczamy masę roztworu $m_r$ z chemicznego wzoru na stężenie procentowe $c_p = \frac{m_s}{m_r} \cdot 100\%$:
1. Mnożymy obie strony przez $m_r$: $c_p \cdot m_r = m_s \cdot 100\%$.
2. Dzielimy obie strony przez $c_p$: $m_r = \frac{m_s \cdot 100\%}{c_p}$.

## Przypadek 3: Wzory geometryczne z ułamkami i nawiasami

Gdy wokół szukanej litery jest więcej niż jedno działanie, „obieramy wzór jak cebulę” – od najbardziej zewnętrznych działań (mianownika i mnożenia poza nawiasem) do samego środka!

```scene
model: matematyka/kafelek-algebry-nawiasy
title: Obieranie wzoru jak cebuli
caption: 'Każdy ruch cofa jedno działanie – od najbardziej zewnętrznego. Szukana litera ma kolor akcentu; „Test liczbowy” wstawia przykładowe liczby i liczy obie strony.'
height: 460
params: { przyklad: trojkat-pole, etap: 0, test: false }
controls:
  - id: przyklad
    label: Wzór
    type: choice
    options:
      - { value: trojkat-pole, label: 'P = a · h / 2' }
      - { value: trapez, label: 'P = (a + b) · h / 2' }
      - { value: obwod, label: 'L = 2a + 2b' }
  - { id: test, label: Test liczbowy, type: toggle, value: false }
steps:
  - title: Pole trójkąta
    text: '$P = \frac{a \cdot h}{2}$, szukamy $h$. Najbardziej zewnętrzne działanie to dzielenie przez $2$.'
    state: { przyklad: trojkat-pole, etap: 0, test: false }
  - title: Pozbywamy się ułamka
    text: 'Mnożymy obie strony przez $2$: $2P = a \cdot h$.'
    state: { przyklad: trojkat-pole, etap: 1, test: false }
  - title: Wysokość
    text: 'Dzielimy przez $a$ i zamieniamy strony: $h = \frac{2P}{a}$.'
    state: { przyklad: trojkat-pole, etap: 3, test: true }
  - title: Trapez – cały nawias
    text: 'Po pomnożeniu przez $2$ dzielimy przez $h$. Zostaje cały nawias: $\frac{2P}{h} = a + b$.'
    state: { przyklad: trapez, etap: 2, test: false }
  - title: Podstawa a
    text: 'Odejmujemy $b$ od obu stron: $a = \frac{2P}{h} - b$. Test: $a = 5$, $b = 3$, $h = 4$ daje $P = 16$ – i wraca piątka.'
    state: { przyklad: trapez, etap: 4, test: true }
  - title: Obwód prostokąta
    text: 'W $L = 2a + 2b$ najpierw $-2b$, potem $:2$. Dwójka dzieli **cały** licznik: $a = \frac{L - 2b}{2}$.'
    state: { przyklad: obwod, etap: 3, test: true }
parts:
  - id: lewa
    name: Lewa strona
    text: 'Lewa strona wzoru.'
  - id: prawa
    name: Prawa strona
    text: 'Prawa strona wzoru.'
  - id: belka
    name: Belka
    text: 'Stoi poziomo, dopóki obie strony są równe.'
  - id: zapis
    name: Zapis
    text: 'Bieżący wzór; nad nim ostatni ruch przed skróceniem.'
  - id: ruchy
    name: Ruchy
    text: 'Ten sam ruch po obu stronach albo – na próbę – tylko po lewej.'
```

### Pole trójkąta: P = (a · h) / 2 – wyznacz wysokość h

1. Najpierw pozbywamy się ułamka – mnożymy obie strony przez $2$:
   $$2P = a \cdot h$$
2. Teraz dzielimy obie strony przez $a$:
   $$h = \frac{2P}{a}$$

### Pole trapezu: P = (a + b) · h / 2 – wyznacz wysokość h oraz podstawę a

Zobacz, jak w trzech czystych krokach docieramy aż do litery $a$ ukrytej w środku nawiasu:
1. Pozbywamy się mianownika (mnożymy obie strony przez $2$):
   $$2P = (a + b)h$$
   *(Gdybyśmy szukali wysokości **$h$**, już w tym miejscu podzielilibyśmy przez cały nawias $(a + b)$ i otrzymali $h = \frac{2P}{a + b}$!)*
2. Aby uwolnić nawias $(a + b)$, dzielimy obie strony przez $h$:
   $$\frac{2P}{h} = a + b$$
3. Teraz odejmujemy $b$ od obu stron i mamy wyznaczone $a$:
   $$a = \frac{2P}{h} - b$$

```callout
kind: wskazowka
title: Dwusekundowy test liczbowy – niezawodny wykrywacz błędów!
text: 'Jak sprawdzić, czy nowy wzór jest bezbłędny? Wstaw dowolne proste liczby do wzoru początkowego i zobacz, czy nowy wzór odda właściwą liczbę! Dla trapezu weźmy $a = 5$, $b = 3$, $h = 4$: pole wynosi $P = \frac{(5 + 3) \cdot 4}{2} = 16$. Teraz sprawdzamy nasz nowy wzór na $a$: $a = \frac{2 \cdot 16}{4} - 3 = 8 - 3 = 5$. Wróciła dokładnie piątka!'
```

| Wzór początkowy | Szukana litera | Przekształcenie krok po kroku | Gotowy wzór |
| :--- | :---: | :--- | :---: |
| $s = v \cdot t$ | $v$ | dzielimy przez $t$ | $v = \frac{s}{t}$ |
| $d = \frac{m}{V}$ | $m$ | mnożymy przez $V$ | $m = d \cdot V$ |
| $d = \frac{m}{V}$ | $V$ | mnożymy przez $V$, potem dzielimy przez $d$ | $V = \frac{m}{d}$ |
| $L = 2a + 2b$ | $a$ | odejmujemy $2b$, potem dzielimy przez $2$ | $a = \frac{L - 2b}{2}$ |
| $P = \frac{(a + b)h}{2}$ | $h$ | mnożymy przez $2$, dzielimy przez $(a + b)$ | $h = \frac{2P}{a + b}$ |

```callout
kind: uwaga
title: Nie skracaj składników sumy w ułamku!
text: 'W wyniku $a = \frac{L - 2b}{2}$ dwójka w mianowniku dzieli **cały licznik** ($L$ oraz $-2b$). Nie wolno skrócić jej tylko z $-2b$ i napisać $L - b$! Jeśli chcesz rozbić ułamek na dwa kawałki, podziel przez $2$ oba wyrazy osobno: $a = \frac{L}{2} - b$.'
```

## Ćwiczenia praktyczne

```order
task: 'Ułóż w poprawnej kolejności kroki wyznaczania podstawy $b$ ze wzoru na pole trapezu $P = \frac{(a + b)h}{2}$.'
items:
  - 'Wzór początkowy: $P = \frac{(a + b)h}{2}$'
  - 'Mnożymy obie strony przez $2$: $2P = (a + b)h$'
  - 'Dzielimy obie strony przez $h$: $\frac{2P}{h} = a + b$'
  - 'Odejmujemy $a$ od obu stron: $b = \frac{2P}{h} - a$'
```

```match
title: Połącz wzór i wskazaną wielkość z poprawnie wyznaczoną literą
pairs:
  - { left: '$F = m \cdot a$, wyznacz $m$', right: '$m = \frac{F}{a}$' }
  - { left: '$U = I \cdot R$, wyznacz $I$', right: '$I = \frac{U}{R}$' }
  - { left: '$v = \frac{s}{t}$, wyznacz $t$', right: '$t = \frac{s}{v}$' }
  - { left: '$P = \frac{e \cdot f}{2}$, wyznacz $e$', right: '$e = \frac{2P}{f}$' }
  - { left: '$y = 3x + 5$, wyznacz $x$', right: '$x = \frac{y - 5}{3}$' }
```

```reveal
title: 'Zadanie 1 – fizyka, geometria i chemia w praktyce'
prompt: 'Wyznacz wskazaną wielkość z każdego wzoru (wszystkie zmienne są dodatnie): a) $P = \frac{W}{t}$ (wzór na moc) – wyznacz czas $t$, b) $V = a \cdot b \cdot c$ (objętość prostopadłościanu) – wyznacz $c$, c) $Ob = 2a + b$ (obwód trójkąta równoramiennego) – wyznacz ramię $a$.'
hint: 'W a) szukane $t$ jest w mianowniku – zacznij od pomnożenia obu stron przez $t$! W c) najpierw odejmij $b$, a dopiero na końcu podziel przez $2$.'
answer: 'a) Mnożymy przez $t$: $P \cdot t = W$, dzielimy przez $P$: $\mathbf{t = \frac{W}{P}}$. b) Dzielimy obie strony przez $a \cdot b$: $\mathbf{c = \frac{V}{ab}}$. c) Odejmujemy $b$: $Ob - b = 2a$, dzielimy przez $2$: $\mathbf{a = \frac{Ob - b}{2}}$.'
```

```reveal
title: Zadanie 2 – wzór i natychmiastowe obliczenie
prompt: 'Trapez ma pole $P = 36\ \text{cm}^2$, wysokość $h = 6\ \text{cm}$ oraz jedną z podstaw równą $b = 5\ \text{cm}$. Wyznacz ze wzoru $P = \frac{(a + b)h}{2}$ drugą podstawę $a$, a następnie oblicz jej długość.'
hint: 'Skorzystaj ze wzoru $a = \frac{2P}{h} - b$ i podstaw dane z zadania!'
answer: 'Przekształcamy: $2P = (a + b)h \implies \frac{2P}{h} = a + b \implies \mathbf{a = \frac{2P}{h} - b}$. Podstawiamy liczby: $a = \frac{2 \cdot 36}{6} - 5 = \frac{72}{6} - 5 = 12 - 5 = \mathbf{7\ \text{cm}}$. Sprawdzenie: $P = \frac{(7 + 5) \cdot 6}{2} = \frac{12 \cdot 6}{2} = 36\ \text{cm}^2$.'
```

## Sprawdź się

```quiz
title: Sprawdź umiejętność przekształcania wzorów
questions:
  - question: 'Ze wzoru na gęstość $d = \frac{m}{V}$ wyznacz objętość $V$. Który wynik jest poprawny?'
    options:
      - text: '$V = \frac{m}{d}$'
        correct: true
      - text: '$V = d \cdot m$'
        feedback: 'Sprawdź testem liczbowym! Jeśli $m = 10$ i $V = 2$, to $d = 5$. Wzór $d \cdot m$ daje $50$, a nie $2$! Najpierw pomnóż przez $V$, potem podziel przez $d$.'
      - text: '$V = \frac{d}{m}$'
        feedback: 'To jest odwrotność objętości ($\frac{1}{V}$), a nie samo $V$! Sprawdź testem: $\frac{5}{10} = 0{,}5 \neq 2$.'
      - text: '$V = m - d$'
        feedback: 'W wyjściowym wzorze było dzielenie, więc cofamy je mnożeniem i dzieleniem, a nie odejmowaniem!'
  - question: 'Ze wzoru na pole trójkąta $P = \frac{a \cdot h}{2}$ wyznacz długość podstawy $a$.'
    options:
      - text: '$a = \frac{2P}{h}$'
        correct: true
      - text: '$a = \frac{P}{2h}$'
        feedback: 'Aby pozbyć się dwójki w mianowniku, **mnożymy** obie strony przez $2$ ($2P = a \cdot h$), a nie dzielimy!'
      - text: '$a = 2P \cdot h$'
        feedback: 'Po pomnożeniu przez $2$ mamy $2P = a \cdot h$ – teraz musimy **podzielić** przez $h$, a nie mnożyć.'
      - text: '$a = 2P - h$'
        feedback: 'Między $a$ i $h$ jest mnożenie, więc cofamy je dzieleniem, a nie odejmowaniem.'
  - question: 'Ze wzoru $v = v_0 + a \cdot t$ (prędkość w ruchu przyspieszonym) wyznacz przyspieszenie $a$.'
    options:
      - text: '$a = \frac{v - v_0}{t}$'
        correct: true
      - text: '$a = \frac{v}{t} - v_0$'
        feedback: 'Dzielenie przez $t$ obejmuje **całą** lewą stronę po odjęciu $v_0$: najpierw $v - v_0 = a \cdot t$, potem dzielimy całą różnicę przez $t$!'
      - text: '$a = \frac{v + v_0}{t}$'
        feedback: 'Przenosząc dodawane $v_0$ na drugą stronę, odejmujemy je od $v$: $v - v_0 = a \cdot t$.'
      - text: '$a = (v - v_0) \cdot t$'
        feedback: 'Przy $a$ stoi mnożenie przez $t$, więc dzielimy przez $t$, a nie mnożymy!'
  - question: 'Ze wzoru na pole trapezu $P = \frac{(a + b)h}{2}$ wyznacz wysokość $h$.'
    options:
      - text: '$h = \frac{2P}{a + b}$'
        correct: true
      - text: '$h = \frac{2P}{a} + b$'
        feedback: 'Wysokość $h$ jest pomnożona przez **całą sumę** $(a + b)$, więc dzielimy $2P$ przez całe $(a + b)$ w jednym mianowniku!'
      - text: '$h = \frac{P}{2(a + b)}$'
        feedback: 'Dwójkę z mianownika usuwamy przez **mnożenie** obu stron przez $2$, więc $2$ trafia do licznika: $2P$.'
      - text: '$h = 2P - a - b$'
        feedback: 'Między nawiasem $(a + b)$ a $h$ jest mnożenie – cofamy je dzieleniem!'
  - question: 'Ze wzoru $L = 2a + 2b$ wyznacz bok $b$. Który z poniższych wzorów jest POPRAWNY?'
    options:
      - text: '$b = \frac{L - 2a}{2}$'
        correct: true
      - text: '$b = L - a$'
        feedback: 'Dwójka w mianowniku dzieli także $L$! Poprawny rozbity zapis to $b = \frac{L}{2} - a$, a nie $L - a$.'
      - text: '$b = \frac{L + 2a}{2}$'
        feedback: 'Aby usunąć $+2a$ z prawej strony, musimy odjąć $2a$ od obu stron ($L - 2a = 2b$).'
      - text: '$b = 2L - 2a$'
        feedback: 'Zamiast mnożyć $L$ przez $2$, należy na końcu podzielić obie strony przez $2$!'
```

## Podsumowanie

- **Zasada wagi szalkowej:** to samo działanie wykonane jednocześnie po obu stronach równości zachowuje równość (nie wolno jedynie dzielić przez zero).
- **Działania cofamy od zewnątrz do środka** operacją odwrotną: dodawanie odejmowaniem, mnożenie dzieleniem.
- **Litera w mianowniku ($d = \frac{m}{V}$, $v = \frac{s}{t}$):** zawsze zaczynamy od pomnożenia obu stron przez ten mianownik, aby przenieść szukaną literę do licznika!
- **Wzory z ułamkami ($P = \frac{(a+b)h}{2}$):** najpierw mnożymy obie strony przez mianownik ($2P = (a + b)h$), a potem stopniowo uwalniamy szukaną wielkość.
- Każdy przekształcony wzór można w sekundę sprawdzić **testem na małych liczbach**.
