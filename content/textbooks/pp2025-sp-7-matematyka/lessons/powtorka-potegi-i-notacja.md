---
title: "Powtórka: potęgi i notacja wykładnicza"
requirements: ["kl7-8.I.1", "kl7-8.I.2", "kl7-8.I.3", "kl7-8.I.4", "kl7-8.I.5"]
minutes: 45
status: szkic
goals:
  - 'utrwalisz w jednej przejrzystej tabeli wszystkie prawa działań na potęgach o wykładnikach naturalnych, zerowych i ujemnych,'
  - 'rozpoznasz i ominiesz sześć najsłynniejszych pułapek potęgowych przed sprawdzianem,'
  - 'poćwiczysz upraszczanie ułamków, porównywanie potęg oraz obliczenia w notacji wykładniczej.'
keywords: [powtórka, prawa działań na potęgach, wykładnik ujemny, wykładnik zerowy, notacja wykładnicza, pułapki]
---

## Wielka ściągawka wszystkich praw potęg

Zanim zmierzysz się ze sprawdzianem z Rozdziału 2, spójrz na kompletną mapę wszystkich reguł. Zakładamy w niej, że podstawy w mianownikach oraz przy wykładnikach $0$ i ujemnych są różne od zera ($a \neq 0$, $b \neq 0$), a wykładniki $m, n$ są dowolnymi liczbami całkowitymi:

| nazwa reguły | wzór | przykład z dodatnimi wykładnikami | przykład z ujemnymi wykładnikami |
|---|---|---|---|
| **Wykładnik $1$ i $0$** | $a^1 = a$, $a^0 = 1$ | $7^0 = 1$, $(-5)^0 = 1$ | uwaga: $-5^0 = -1$ (brak nawiasu!) |
| **Wykładnik ujemny** | $a^{-n} = \frac{1}{a^n}$ | $2^{-3} = \frac{1}{8}$ | $\left(\frac{2}{3}\right)^{-2} = \left(\frac{3}{2}\right)^2 = \frac{9}{4}$ |
| **Mnożenie (ta sama podstawa)** | $a^m \cdot a^n = a^{m + n}$ | $2^3 \cdot 2^4 = 2^7$ | $5^4 \cdot 5^{-6} = 5^{-2} = \frac{1}{25}$ |
| **Dzielenie (ta sama podstawa)** | $\frac{a^m}{a^n} = a^{m - n}$ | $\frac{3^7}{3^2} = 3^5$ | $\frac{2^3}{2^{-2}} = 2^{3 - (-2)} = 2^5$ |
| **Potęga potęgi** | $(a^m)^n = a^{m \cdot n}$ | $(2^3)^4 = 2^{12}$ | $(3^{-2})^{-3} = 3^6$ |
| **Ten sam wykładnik (iloczyn)** | $a^n \cdot b^n = (a \cdot b)^n$ | $2^5 \cdot 5^5 = 10^5$ | $(0{,}25)^{-2} \cdot 4^{-2} = 1^{-2} = 1$ |
| **Ten sam wykładnik (iloraz)** | $\frac{a^n}{b^n} = \left(\frac{a}{b}\right)^n$ | $\frac{18^4}{6^4} = 3^4 = 81$ | $\frac{10^{-3}}{5^{-3}} = 2^{-3} = \frac{1}{8}$ |
| **Notacja wykładnicza** | $a \cdot 10^k$, $1 \le a < 10$ | $480\,000 = 4{,}8 \cdot 10^5$ | $0{,}00032 = 3{,}2 \cdot 10^{-4}$ |

## Sześć najsłynniejszych pułapek Rozdziału 2

Poniższe błędy pojawiają się na sprawdzianach najczęściej – przyjrzyj się im uważnie, żeby nigdy w nie nie wpaść!

```callout
kind: uwaga
title: 'Pułapka 1 – Dodawanie potęg: 2³ + 2³ to NIE jest 2⁶!'
text: |
  Prawa dodawania wykładników działają **tylko przy mnożeniu**, nigdy przy dodawaniu! Gdy dodajesz dwie identyczne potęgi, liczysz sztuki:

  $$
  2^3 + 2^3 = 2 \cdot 2^3
  $$

  Teraz mnożymy potęgi dwójki ($2 = 2^1$), więc dodajemy wykładniki:

  $$
  2^1 \cdot 2^3 = 2^4 = 16
  $$

  Sprawdź na liczbach: $8 + 8 = 16$, podczas gdy $2^6 = 64$! Analogicznie $3^4 + 3^4 + 3^4$ to trzy sztuki $3^4$, czyli $3 \cdot 3^4 = 3^5$.
```

```callout
kind: uwaga
title: Pułapka 2 – Znak bez nawiasu kontra w nawiasie
text: 'Z nawiasem: $(-3)^2$ oznacza $(-3) \cdot (-3) = +9$, ale bez nawiasu: **$-3^2$** oznacza $-(3 \cdot 3) = -9$. Podobnie $(-2)^{-2} = +\frac{1}{4}$, ale **$-2^{-2} = -\frac{1}{4}$**. Zawsze sprawdź, czy minus siedzi wewnątrz nawiasu!'
```

```callout
kind: uwaga
title: Pułapka 3 – Minus w wykładniku NIE robi liczby ujemnej!
text: '$2^{-3} = \frac{1}{8}$ (liczba dodatnia!), a nie $-8$ i nie $-6$. Minus w wykładniku wyłącznie **odwraca podstawę**.'
```

```callout
kind: uwaga
title: Pułapka 4 – Odejmowanie ujemnego wykładnika w mianowniku
text: |
  Gdy dzielisz przez potęgę z ujemnym wykładnikiem, zawsze zapisz minus w nawiasie:

  $$
  \frac{2^3}{2^{-2}} = 2^{3 - (-2)}
  $$

  Dwa minusy obok siebie zamieniają się w plus:

  $$
  2^{3 + 2} = 2^5
  $$

  Wynik to $2^5$, a NIE $2^1$!
```

```callout
kind: uwaga
title: Pułapka 5 – Mylenie (2³)⁴ z 2³ · 2⁴
text: 'W iloczynie $2^3 \cdot 2^4$ wykładniki **dodajemy** ($2^7$), a w potędze potęgi $(2^3)^4$ wykładniki **mnożymy** ($2^{12}$). I uwaga na podstawy: $2^3 \cdot 2^4$ to $2^7$, a nie $4^7$!'
```

```scene
model: matematyka/prawa-dzialan-na-potegach
title: 'Powtórka: notacja wykładnicza'
caption: 'Przesuń przecinek tak, żeby przed nim stała jedna cyfra od 1 do 9. Wykładnik zmieni się sam.'
height: 440
params: { tryb: notacja, obiekt: "47mln", skok: 0 }
steps:
  - title: 'Sprawdź: duża liczba'
    text: 'Zapisz $47\,000\,000$ w notacji wykładniczej. Przesuwaj przecinek, aż warunek się spełni.'
    focus: przecinek
    state: { obiekt: "47mln", skok: 0 }
  - title: Odpowiedź
    text: 'Siedem skoków w lewo: $47\,000\,000 = 4{,}7 \cdot 10^7$.'
    focus: zapis
    state: { obiekt: "47mln", skok: 7 }
  - title: 'Sprawdź: mała liczba'
    text: 'A jak zapisać $0{,}00058$? Tym razem przecinek pójdzie w drugą stronę.'
    focus: przecinek
    state: { obiekt: "058e-3", skok: 0 }
  - title: Odpowiedź
    text: 'Cztery skoki w prawo, wykładnik ujemny: $0{,}00058 = 5{,}8 \cdot 10^{-4}$.'
    focus: zapis
    state: { obiekt: "058e-3", skok: -4 }
  - title: 'Sprawdź: popraw zapis'
    text: 'Popraw $32 \cdot 10^5$ na notację wykładniczą. W którą stronę przecinek i co z wykładnikiem?'
    focus: liczba
    state: { obiekt: "32e5", skok: 0 }
  - title: Odpowiedź
    text: '$32 \to 3{,}2$ (jeden skok w lewo), więc wykładnik rośnie o $1$: $3{,}2 \cdot 10^6$.'
    focus: waga
    state: { obiekt: "32e5", skok: 1 }
parts:
  - id: liczba
    name: Cyfry
    text: 'Cyfry stoją w miejscu – skacze tylko przecinek. Przygaszone zera nic nie zmieniają.'
  - id: przecinek
    name: Przecinek
    text: 'Przeciągnij go po cyfrach albo użyj przycisków pod nimi.'
  - id: skoki
    name: Skoki przecinka
    text: 'Ile miejsc przeskoczył przecinek – o tyle zmienia się wykładnik.'
  - id: waga
    name: Waga
    text: 'Liczba z przodu maleje tyle razy, ile razy rośnie potęga dziesiątki (i odwrotnie), więc wartość się nie zmienia.'
  - id: zapis
    name: Zapis
    text: 'Ta sama liczba przed i po przesunięciu przecinka.'
  - id: warunek
    name: Warunek notacji
    text: 'W notacji wykładniczej liczba z przodu spełnia $1 \le a < 10$.'
```

```callout
kind: uwaga
title: Pułapka 6 – „Niedokończona” notacja wykładnicza
text: 'Liczba $32 \cdot 10^5$ NIE jest jeszcze w notacji wykładniczej, bo $32 \ge 10$ – trzeba poprawić ją na $3{,}2 \cdot 10^6$. Podobnie $0{,}5 \cdot 10^{-3} = 5 \cdot 10^{-4}$.'
```

## Rozgrzewka interaktywna

```scene
model: matematyka/prawa-dzialan-na-potegach
title: 'Powtórka na klockach: przypomnij i sprawdź'
caption: 'Kroki na przemian przypominają regułę i dają zadanie. Najpierw policz samodzielnie, potem przejdź dalej.'
height: 440
params: { tryb: dzialanie, wyr: "3^2 * 3^4", etap: 3 }
controls:
  - { id: etap, label: 'Etap (rozpisz, sklej, skróć, wynik)', type: slider, min: 0, max: 3, step: 1, value: 3 }
steps:
  - title: 'Przypomnij: mnożenie'
    text: 'Mnożenie potęg o tej samej podstawie skleja rzędy: $3^2 \cdot 3^4 = 3^{2+4} = 3^6$.'
    focus: wynik
    state: { tryb: dzialanie, wyr: "3^2 * 3^4", etap: 3 }
  - title: 'Sprawdź: dzielenie przez potęgę ujemną'
    text: 'Ile piątek stanie nad kreską w $\frac{5^3}{5^{-1}}$? Policz klocki i zapisz wynik jako potęgę piątki.'
    focus: licznik
    state: { tryb: dzialanie, wyr: "5^3 / 5^-1", etap: 0 }
  - title: Odpowiedź
    text: 'Dzielenie przez $5^{-1}$ to mnożenie przez $5$: $5^{3 - (-1)} = 5^4 = 625$.'
    focus: wynik
    state: { tryb: dzialanie, wyr: "5^3 / 5^-1", etap: 3 }
  - title: 'Sprawdź: dodawanie'
    text: 'Czy $3^2 + 3^2 + 3^2$ to $3^6$? Policz wartości składników.'
    focus: skladniki
    state: { tryb: suma, wyr: "3^2 + 3^2 + 3^2", zlicz: false, sklej: false }
  - title: Odpowiedź
    text: 'Nie: $9 + 9 + 9 = 27$. Trzy sztuki $3^2$ to $3 \cdot 3^2 = 3^3$.'
    focus: sztuki
    state: { tryb: suma, wyr: "3^2 + 3^2 + 3^2", zlicz: true, sklej: false }
  - title: 'Sprawdź: potęga potęgi'
    text: 'Ile trójek jest w $(3^2)^3$, a ile w $3^2 \cdot 3^3$? Policz klocki w paczkach i w rzędzie pod nimi.'
    focus: kopie
    state: { tryb: potega-potegi, a: 3, m: 2, n: 3, etap: 1, porownaj: true }
  - title: Odpowiedź
    text: '$(3^2)^3 = 3^{2 \cdot 3} = 3^6$ – sześć trójek. A $3^2 \cdot 3^3 = 3^5$ – tylko pięć.'
    focus: wynik
    state: { tryb: potega-potegi, a: 3, m: 2, n: 3, etap: 2, porownaj: true }
parts:
  - id: zapis
    name: Zapis działania
    text: 'Działanie na potęgach o tej samej podstawie.'
  - id: licznik
    name: Nad kreską
    text: 'Czynniki, przez które **mnożymy**. Mnożenie potęg dokłada nowe klocki do tego rzędu.'
  - id: mianownik
    name: Pod kreską
    text: 'Czynniki, przez które **dzielimy** – z mianownika albo z wykładnika ujemnego.'
  - id: pary
    name: Pary do skrócenia
    text: 'Ten sam czynnik nad i pod kreską daje $a : a = 1$ – para znika. Dlatego przy dzieleniu wykładniki się odejmują.'
  - id: wynik
    name: Rachunek
    text: 'Wykładnik wyniku: dodane wykładniki iloczynu, odjęte wykładniki mianownika.'
```

```flashcards
title: Fiszki powtórkowe z Rozdziału 2
cards:
  - { front: 'Ile wynosi $2^5 + 2^5$ zapisane jako jedna potęga dwójki?', back: '$2 \cdot 2^5 = 2^1 \cdot 2^5 = 2^6$ (a nie $2^{10}$!).' }
  - { front: 'Jak zamienić ułamek $\left(\frac{3}{4}\right)^{-2}$ na zwykły ułamek bez ujemnego wykładnika?', back: 'Odwracamy ułamek i kasujemy minus w wykładniku: $\left(\frac{4}{3}\right)^2 = \frac{16}{9}$.' }
  - { front: 'Ile wynosi $\frac{5^2}{5^{-3}}$?', back: '$5^{2 - (-3)} = 5^{2 + 3} = 5^5$.' }
  - { front: 'Jak porównać $2^{40}$ oraz $3^{30}$ bez kalkulatora?', back: 'Sprowadzamy do wspólnego wykładnika $10$: $2^{40} = (2^4)^{10} = 16^{10}$, $3^{30} = (3^3)^{10} = 27^{10}$, więc $3^{30} > 2^{40}$.' }
  - { front: 'Jak poprawić $0{,}25 \cdot 10^{-4}$ na poprawną notację wykładniczą?', back: 'Powiększamy $0{,}25 \to 2{,}5$ ($1$ miejsce), więc zmniejszamy wykładnik o $1$: $2{,}5 \cdot 10^{-5}$.' }
```

```match
title: Połącz wyrażenie z jego poprawnym uproszczeniem
pairs:
  - { left: '$2^4 + 2^4$', right: '$2^5$' }
  - { left: '$2^4 \cdot 2^4$', right: '$2^8$' }
  - { left: '$(2^4)^4$', right: '$2^{16}$' }
  - { left: '$\frac{2^4}{2^{-4}}$', right: '$2^8$' }
  - { left: '$8^4$', right: '$2^{12}$' }
```

```order
task: 'Oblicz wartości i ułóż liczby od NAJMNIEJSZEJ do NAJWIĘKSZEJ.'
items:
  - '$-2^3$'
  - '$(-2)^{-3}$'
  - '$3 \cdot 10^{-2}$'
  - '$2^{-3}$'
  - '$(-5)^0$'
  - '$\left(\frac{1}{2}\right)^{-2}$'
```

## Zadania treningowe (poziom sprawdzianowy)

```reveal
title: 'Trening 1: Wyrażenie łączące ułamek potęgowy, zero i wykładnik ujemny'
prompt: 'Oblicz wartość wyrażenia $\frac{8^3 \cdot 4^{-2}}{2^4} + (-3)^0 - \left(\frac{2}{3}\right)^{-1}$.'
hint: 'W ułamku zamień $8$ i $4$ na potęgi dwójki. Osobno policz $(-3)^0$ oraz odwróć $\frac{2}{3}$.'
idea: 'Wyrażenie ma trzy składniki – liczymy je osobno, a na końcu dodajemy i odejmujemy. W ułamku sprowadzamy wszystko do jednej podstawy $2$, bo tylko potęgi o tej samej podstawie łączymy, dodając albo odejmując wykładniki.'
parts:
  - label: 'a) ułamek'
    task: '\frac{8^3 \cdot 4^{-2}}{2^4}'
    steps:
      - text: 'Wiemy, że $8 = 2^3$ oraz $4 = 2^2$.'
        eq: '\frac{8^3 \cdot 4^{-2}}{2^4} = \frac{(2^3)^3 \cdot (2^2)^{-2}}{2^4}'
        op: 'Potęga potęgi: mnożymy wykładniki ($3 \cdot 3 = 9$ i $2 \cdot (-2) = -4$)'
        why: '$(2^3)^3$ to trzy czynniki $2^3$, a każdy z nich to trzy dwójki – razem $3 \cdot 3 = 9$ dwójek. Tak samo $(2^2)^{-2} = 2^{2 \cdot (-2)} = 2^{-4}$.'
      - eq: '\frac{2^9 \cdot 2^{-4}}{2^4}'
        op: 'W liczniku dodajemy wykładniki: $9 + (-4) = 5$'
        why: 'Mnożąc potęgi o tej samej podstawie, liczymy, ile jest razem jednakowych czynników – dlatego wykładniki dodajemy. Ujemny wykładnik oznacza dzielenie: $2^{-4}$ „zabiera” cztery dwójki.'
      - eq: '\frac{2^5}{2^4}'
        op: 'Dzielimy: odejmujemy wykładniki, $5 - 4 = 1$'
        why: 'Pięć dwójek w liczniku i cztery w mianowniku – cztery pary się skracają i zostaje jedna dwójka.'
      - eq: '2^1 = 2'
    final: '\frac{8^3 \cdot 4^{-2}}{2^4} = 2'
  - label: 'b) potęga zerowa'
    task: '(-3)^0'
    idea: 'Każda liczba różna od zera w potędze $0$ daje $1$. Widać to z dzielenia: $a^2 : a^2 = a^{2-2} = a^0$, a liczba podzielona przez siebie daje $1$.'
    final: '(-3)^0 = 1'
  - label: 'c) wykładnik $-1$'
    task: '\left(\frac{2}{3}\right)^{-1}'
    idea: 'Wykładnik $-1$ oznacza odwrotność: $a^{-1} = \frac{1}{a}$. Odwrotność ułamka to ten sam ułamek „do góry nogami”.'
    final: '\left(\frac{2}{3}\right)^{-1} = \frac{3}{2}'
  - label: 'd) całe wyrażenie'
    task: '2 + 1 - \frac{3}{2}'
    steps:
      - eq: '2 + 1 - \frac{3}{2}'
        op: 'Zapisujemy $\frac{3}{2}$ jako $1\frac{1}{2}$'
        why: 'Trzy połówki to jedna całość i jeszcze połowa – liczbę mieszaną łatwo odjąć od całości.'
      - eq: '2 + 1 - 1\frac{1}{2} = 3 - 1\frac{1}{2} = 1\frac{1}{2}'
    final: '\frac{8^3 \cdot 4^{-2}}{2^4} + (-3)^0 - \left(\frac{2}{3}\right)^{-1} = 1\frac{1}{2}'
result: 'Wartość całego wyrażenia wynosi **$1\frac{1}{2}$** (czyli **$1{,}5$**).'
```

```reveal
title: 'Trening 2: Mnożenie w notacji wykładniczej z poprawką wyniku'
prompt: 'Oblicz iloczyn $(2{,}5 \cdot 10^{-4}) \cdot (4 \cdot 10^9)$ i zapisz wynik w poprawnej notacji wykładniczej.'
hint: 'Pomnóż osobno $2{,}5 \cdot 4$ oraz osobno $10^{-4} \cdot 10^9$. Pamiętaj, że wynik z przodu musi być ostro mniejszy od $10$!'
idea: 'Czynniki iloczynu wolno przestawiać, więc mnożymy osobno liczby z przodu i osobno potęgi dziesiątki. Na koniec sprawdzamy zapis: w notacji wykładniczej liczba z przodu jest co najmniej $1$ i mniejsza od $10$.'
steps:
  - eq: '(2{,}5 \cdot 10^{-4}) \cdot (4 \cdot 10^9)'
    op: 'Grupujemy liczby z przodu i potęgi dziesiątki'
    why: 'Kolejność i grupowanie czynników w iloczynie nie zmieniają wyniku – tak jak $2 \cdot 3 \cdot 5 = 2 \cdot 5 \cdot 3$.'
  - eq: '(2{,}5 \cdot 4) \cdot (10^{-4} \cdot 10^9)'
    op: 'Mnożymy $2{,}5 \cdot 4 = 10$, a wykładniki dodajemy: $-4 + 9 = 5$'
    why: 'Mnożąc potęgi o tej samej podstawie, liczymy, ile razy łącznie mnożymy przez $10$. Ujemny wykładnik to dzielenie: cztery razy dzielimy przez $10$, dziewięć razy mnożymy – zostaje pięć mnożeń.'
  - eq: '10 \cdot 10^5'
    op: 'Poprawiamy zapis: $10 = 10^1$, więc wykładnik rośnie o $1$'
    why: 'Liczba z przodu musi spełniać warunek $1 \le a < 10$, a $10$ jest za duże. Zapisujemy $10 \cdot 10^5 = 10^1 \cdot 10^5 = 1 \cdot 10^6$.'
  - eq: '1 \cdot 10^6'
    note: 'W zwykłym zapisie to dokładnie jeden milion ($1\,000\,000$).'
final: '(2{,}5 \cdot 10^{-4}) \cdot (4 \cdot 10^9) = 1 \cdot 10^6'
result: 'Iloczyn w poprawnej notacji wykładniczej wynosi **$1 \cdot 10^6$**.'
```

## Quiz powtórkowy

```quiz
title: Quiz powtórkowy z Rozdziału 2
questions:
  - question: 'Ile wynosi suma $2^5 + 2^5$ zapisana w postaci jednej potęgi dwójki?'
    options:
      - text: '$2^6$'
        correct: true
      - text: '$2^{10}$'
        feedback: 'To byłby wynik mnożenia $2^5 \cdot 2^5$. W dodawaniu liczymy sztuki: dwie jednakowe potęgi to $2 \cdot 2^5$, czyli $2^6$.'
      - text: '$4^5$'
        feedback: 'Sprawdź na liczbach: $2^5 + 2^5$ to $32 + 32 = 64$ (czyli $2^6$), podczas gdy $4^5 = 1024$.'
      - text: '$4^{10}$'
        feedback: 'Dodajemy dwie liczby po $32$: $32 + 32 = 64$, czyli $2^6$.'
    explanation: |
      Dwie identyczne potęgi $2^5$ zapisujemy jako mnożenie przez $2$:

      $$
      2^5 + 2^5 = 2 \cdot 2^5
      $$

      Ponieważ $2 = 2^1$, dodajemy wykładniki:

      $$
      2^1 \cdot 2^5 = 2^6
      $$
  - question: 'Ile wynosi wartość wyrażenia $(-2)^4 - 2^4$?'
    options:
      - text: '$0$'
        correct: true
      - text: '$32$'
        feedback: 'Pierwszy składnik to $(-2)^4 = 16$, a potem odejmujemy $2^4 = 16$, więc $16 - 16 = 0$.'
      - text: '$-32$'
        feedback: 'W pierwszym składniku minus jest W NAWIASIE przy parzystym wykładniku, więc $(-2)^4 = +16$. Odejmujemy $16$ i dostajemy $0$.'
      - text: '$16$'
        feedback: 'Oba składniki mają wartość $16$, a między nimi stoi odejmowanie: $16 - 16 = 0$.'
    explanation: |
      Obliczamy osobno obie potęgi ($-2$ w nawiasie do potęgi parzystej daje $+16$, a $2^4 = 16$):

      $$
      (-2)^4 - 2^4 = 16 - 16
      $$

      Odejmujemy:

      $$
      16 - 16 = 0
      $$
  - question: 'Ile wynosi $\left(\frac{3}{4}\right)^{-2}$?'
    options:
      - text: '$\frac{16}{9}$'
        correct: true
      - text: '$-\frac{9}{16}$'
        feedback: 'Wykładnik ujemny odwraca ułamek, a nie robi go ujemnym! $\left(\frac{4}{3}\right)^2 = \frac{16}{9}$.'
      - text: '$\frac{9}{16}$'
        feedback: 'Zapomniano odwrócić ułamek przed podniesieniem do kwadratu: najpierw zamieniamy na $\left(\frac{4}{3}\right)^2$, co daje $\frac{16}{9}$.'
      - text: '$\frac{4}{3}$'
        feedback: 'Po odwróceniu ułamka trzeba jeszcze podnieść go do drugiej potęgi: $\left(\frac{4}{3}\right)^2 = \frac{16}{9}$.'
    explanation: |
      Minus w wykładniku odwraca ułamek i znika:

      $$
      \left(\frac{3}{4}\right)^{-2} = \left(\frac{4}{3}\right)^2
      $$

      Podnosimy licznik i mianownik do kwadratu:

      $$
      \left(\frac{4}{3}\right)^2 = \frac{16}{9}
      $$
  - question: 'Ile wynosi iloraz $\frac{10^{-2}}{10^{-5}}$?'
    options:
      - text: '$1000$'
        correct: true
      - text: '$0{,}001$'
        feedback: 'Policz odejmowanie w wykładniku: $-2 - (-5)$ daje $-2 + 5 = 3$, więc wynik to $10^3 = 1000$.'
      - text: '$10^{-7}$'
        feedback: 'Przy dzieleniu wykładniki odejmujemy, a nie dodajemy: $-2 - (-5) = +3$, czyli $1000$.'
      - text: '$100$'
        feedback: 'Różnica między $-2$ a $-5$ wynosi $3$, więc $10^3 = 1000$.'
    explanation: |
      Odejmujemy wykładnik mianownika od wykładnika licznika (z nawiasem wokół minusa):

      $$
      \frac{10^{-2}}{10^{-5}} = 10^{-2 - (-5)}
      $$

      Dwa minusy dają plus ($-2 + 5 = 3$):

      $$
      10^3 = 1000
      $$
  - question: 'Która z poniższych liczb jest NAJWIĘKSZA?'
    options:
      - text: '$3^{30}$'
        correct: true
      - text: '$2^{40}$'
        feedback: 'Po sprowadzeniu do wykładnika $10$ mamy $2^{40} = 16^{10}$, podczas gdy $3^{30} = 27^{10}$.'
      - text: '$5^{20}$'
        feedback: 'Ze wspólnym wykładnikiem $10$ mamy $5^{20} = 25^{10}$, a $3^{30} = 27^{10}$ jest większe!'
      - text: '$20^{10}$'
        feedback: 'Porównaj podstawy przy wykładniku $10$: $20 < 25 < 27$, więc największa jest liczba $27^{10} = 3^{30}$.'
    explanation: |
      Sprowadzamy wszystkie liczby do wspólnego wykładnika $10$:

      $$
      2^{40} = (2^4)^{10} = 16^{10}
      $$

      $$
      5^{20} = (5^2)^{10} = 25^{10}
      $$

      $$
      3^{30} = (3^3)^{10} = 27^{10}
      $$

      Porównujemy podstawy ($16 < 20 < 25 < 27$), więc największa jest liczba $3^{30}$.
```

## Podsumowanie

- Wszystkie prawa potęgowe mają prosty sens z rozpisania czynników i z drabiny dzielenia – jeśli kiedykolwiek zawahasz się nad wzorem, **przetestuj go w głowie na małych liczbach** (np. na dwójkach)!
- Pamiętaj o żelaznych rozróżnieniach: $(-a)^2$ kontra $-a^2$, wykładnik ujemny to **odwrotność**, a przy dzieleniu przez ujemny wykładnik **dwa minusy dają plus**.
- W notacji wykładniczej pilnuj zawsze warunku **$1 \le a < 10$** i pamiętaj, że przy porównywaniu najpierw decyduje wykładnik $k$.
