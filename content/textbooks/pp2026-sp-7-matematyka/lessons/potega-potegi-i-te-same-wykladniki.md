---
title: "Potęga potęgi oraz iloczyn i iloraz potęg o tym samym wykładniku"
requirements: ["kl7-8.1.5.b", "kl7-8.1.5.c"]
minutes: 45
status: szkic
goals:
  - 'wyprowadzisz z rozpisania czynników regułę potęgi potęgi $(a^m)^n = a^{m \cdot n}$ i odróżnisz ją od mnożenia $a^m \cdot a^n$,'
  - 'zastosujesz reguły dla iloczynu i ilorazu potęg o tym samym wykładniku w obu kierunkach, aby błyskawicznie upraszczać rachunki,'
  - 'opanujesz sztuczkę sprowadzania liczb ($4, 8, 9, 16, 25, 27$) do wspólnej podstawy.'
keywords: [potęga potęgi, ten sam wykładnik, iloczyn potęg, iloraz potęg, wspólna podstawa]
---

## Ile to jest 2⁵ · 5⁵ bez kalkulatora?

Spójrz na takie działanie: **$2^5 \cdot 5^5$**. Podstawy są różne ($2$ i $5$), więc reguła z poprzedniej lekcji tutaj nie pasuje. Czy trzeba liczyć $32 \cdot 3125$ w słupku? Wcale nie! Wystarczy połączyć dwójki i piątki w pary:

```derivation
title: 'Dwójki i piątki w pary'
task: '2^5 \cdot 5^5'
idea: 'Potęga to skrót mnożenia: $2^5$ to pięć dwójek, a $5^5$ – pięć piątek. Każdą dwójkę łączymy w parę z jedną piątką, bo $2 \cdot 5 = 10$, a mnożenie przez $10$ jest najłatwiejsze.'
steps:
  - eq: '2^5 \cdot 5^5 = (2 \cdot 2 \cdot 2 \cdot 2 \cdot 2) \cdot (5 \cdot 5 \cdot 5 \cdot 5 \cdot 5)'
    op: 'Łączymy każdą dwójkę z jedną piątką w parę'
    why: 'W iloczynie wolno zmieniać kolejność czynników i dowolnie je grupować – wynik się nie zmienia. Dwójek i piątek jest tyle samo, po pięć, więc żadna nie zostanie bez pary.'
  - eq: '(2 \cdot 5) \cdot (2 \cdot 5) \cdot (2 \cdot 5) \cdot (2 \cdot 5) \cdot (2 \cdot 5)'
    op: 'Każda para to $2 \cdot 5 = 10$'
  - eq: '10 \cdot 10 \cdot 10 \cdot 10 \cdot 10 = 10^5'
    op: 'Zapisujemy jako zwykłą liczbę'
    why: 'Każde mnożenie przez $10$ dopisuje jedno zero, więc pięć dziesiątek to jedynka i pięć zer.'
final: '2^5 \cdot 5^5 = 10^5 = 100\,000'
```

Zajęło to trzy sekundy! W tej lekcji poznasz **trzy potężne reguły**, które zamykają cały zestaw praw działań na potęgach i zamieniają długie rachunki w eleganckie, jednolinijkowe przekształcenia.

## Reguła 1: Potęga potęgi (aᵐ)ⁿ

Co oznacza zapis **$(2^3)^4$**? Zewnętrzny wykładnik $4$ mówi, żeby pomnożyć wnętrze nawiasu ($2^3$) przez siebie cztery razy:

```scene
model: matematyka/prawa-dzialan-na-potegach
title: Paczki czynników – potęga potęgi
caption: 'Paczka to potęga w nawiasie. Zewnętrzny wykładnik mówi, ile jednakowych paczek mnożymy.'
height: 440
params: { tryb: potega-potegi, a: 2, m: 3, n: 4, etap: 0, porownaj: false }
controls:
  - { id: etap, label: 'Etap (paczka, kopie, prostokąt)', type: slider, min: 0, max: 2, step: 1, value: 0 }
  - { id: n, label: Wykładnik zewnętrzny, type: slider, min: 1, max: 5, step: 1, value: 4 }
  - { id: porownaj, label: 'Porównaj z 2³ · 2ⁿ', type: toggle, value: false }
steps:
  - title: Jedna paczka
    text: 'W nawiasie leży paczka $2^3$ – trzy dwójki.'
    focus: paczka
    state: { m: 3, n: 4, etap: 0, porownaj: false }
  - title: Cztery kopie
    text: 'Zewnętrzny wykładnik $4$ każe pomnożyć **cztery jednakowe paczki**: $2^3 \cdot 2^3 \cdot 2^3 \cdot 2^3$.'
    focus: kopie
    state: { m: 3, n: 4, etap: 1, porownaj: false }
  - title: Prostokąt czynników
    text: 'Cztery rzędy po trzy dwójki to prostokąt: razem $3 \cdot 4 = 12$ dwójek, czyli $(2^3)^4 = 2^{12}$.'
    focus: prostokat
    state: { m: 3, n: 4, etap: 2, porownaj: false }
  - title: Mnożenie to co innego
    text: 'W $2^3 \cdot 2^4$ rzędy tylko się sklejają: $3 + 4 = 7$ dwójek. W potędze potęgi wykładniki się **mnoży**: $12$ dwójek.'
    focus: porownanie
    state: { m: 3, n: 4, etap: 2, porownaj: true }
  - title: Paczka pod kreską
    text: '$3^{-2}$ to dwie trójki pod kreską. Trzy takie paczki to sześć trójek pod kreską: $(3^{-2})^3 = 3^{(-2) \cdot 3} = 3^{-6}$.'
    focus: kopie
    state: { a: 3, m: -2, n: 3, etap: 2, porownaj: false }
parts:
  - id: zapis
    name: Potęga potęgi
    text: 'Potęga w nawiasie podniesiona do kolejnej potęgi.'
  - id: paczka
    name: Paczka
    text: 'Wnętrze nawiasu – jedna potęga, czyli jeden rząd czynników.'
  - id: kopie
    name: Kopie paczki
    text: 'Zewnętrzny wykładnik mówi, ile jednakowych paczek mnożymy.'
  - id: prostokat
    name: Prostokąt czynników
    text: 'Rzędy po $m$ czynników ułożone $n$ razy: razem $m \cdot n$ czynników.'
  - id: porownanie
    name: Iloczyn dla porównania
    text: 'Mnożenie dwóch potęg skleja rzędy – wykładniki się dodają, a nie mnożą.'
  - id: wynik
    name: Rachunek
    text: 'Wykładnik wyniku to iloczyn wykładników.'
```

```derivation
title: 'Wyprowadzenie reguły potęgi potęgi'
task: '(2^3)^4'
idea: 'Potęga to skrót mnożenia, więc $(2^3)^4$ to cztery jednakowe paczki $2^3$ pomnożone przez siebie. Mnożąc potęgi o tej samej podstawie, dodajemy wykładniki – a dodawanie tej samej liczby kilka razy to mnożenie.'
steps:
  - eq: '(2^3)^4 = 2^3 \cdot 2^3 \cdot 2^3 \cdot 2^3'
    op: 'Dodajemy wykładniki'
    why: 'Mnożymy potęgi o tej samej podstawie $2$, więc liczymy wszystkie dwójki razem – w każdej z czterech paczek są trzy.'
  - eq: '2^{3 + 3 + 3 + 3}'
    op: 'Zamieniamy dodawanie na mnożenie'
    why: 'Cztery razy dodana trójka to $3 \cdot 4$ – mnożenie jest skrótem dodawania jednakowych składników.'
  - eq: '2^{3 \cdot 4} = 2^{12}'
final: '(2^3)^4 = 2^{3 \cdot 4} = 2^{12}'
result: 'W potędze potęgi wykładniki się mnoży: **$(2^3)^4 = 2^{12}$**!'
```

Reguła działa także dla wykładników ujemnych i zera:

```derivation
title: 'Potęga potęgi z wykładnikami ujemnymi'
idea: 'Reguła $(a^m)^n = a^{m \cdot n}$ działa także dla wykładników ujemnych. Mnożąc wykładniki, pilnujemy znaków: minus razy plus daje minus, a minus razy minus – plus.'
parts:
  - label: 'Przykład 1'
    task: '(3^{-2})^3'
    steps:
      - eq: '(3^{-2})^3 = 3^{(-2) \cdot 3}'
        op: 'Mnożymy wykładniki: $(-2) \cdot 3 = -6$'
        why: 'Mnożenie to skrót dodawania: $(-2) \cdot 3 = (-2) + (-2) + (-2) = -6$ – trzy długi po $2$ to dług $6$.'
      - eq: '3^{-6}'
        op: 'Zamieniamy wykładnik ujemny na odwrotność'
        why: 'Minus w wykładniku oznacza, że potęga stoi w mianowniku: $a^{-n} = \frac{1}{a^n}$.'
    final: '(3^{-2})^3 = 3^{-6} = \frac{1}{3^6}'
  - label: 'Przykład 2'
    task: '(2^{-3})^{-2}'
    steps:
      - eq: '(2^{-3})^{-2} = 2^{(-3) \cdot (-2)}'
        op: 'Mnożymy dwa wykładniki ujemne'
        why: 'Iloczyn dwóch liczb ujemnych jest dodatni: $(-3) \cdot (-2) = 6$. Zgadza się to z sensem: $2^{-3} = \frac{1}{8}$, a wykładnik $-2$ odwraca ten ułamek i podnosi do kwadratu – wychodzi $8^2 = 64$.'
    final: '(2^{-3})^{-2} = 2^6 = 64'
result: 'Przy wykładnikach ujemnych pamiętaj po prostu o znakach podczas mnożenia wykładników!'
```

```callout
kind: uwaga
title: Nie myl dodawania z mnożeniem wykładników!
text: 'Porównaj dwa podobne zapisy: gdy **mnożysz dwie potęgi** tej samej liczby ($2^3 \cdot 2^4$), wykładniki **dodajesz** ($2^{3 + 4} = 2^7$). Gdy masz **potęgę potęgi** z nawiasem ($(2^3)^4$), wykładniki **mnożysz** ($2^{3 \cdot 4} = 2^{12}$). Jedna liczba to $128$, druga to aż $4096$!'
```

## Reguły 2 i 3: Ten sam wykładnik w mnożeniu i dzieleniu

Gdy wykładniki są **takie same**, możemy wpakować obie podstawy pod jeden wspólny nawias (albo odwrotnie – rozbić jeden nawias na dwa czynniki):

```scene
model: matematyka/prawa-dzialan-na-potegach
title: Ten sam wykładnik – czynniki w parach
caption: 'Dwa rzędy po tyle samo czynników łączą się w pary. Suwak „Etap” prowadzi od rzędów do jednej potęgi.'
height: 440
params: { tryb: ten-sam-wykladnik, a: "2", b: "5", n: 5, dzialanie: "·", etap: 0 }
controls:
  - { id: etap, label: 'Etap (rzędy, pary, połączone)', type: slider, min: 0, max: 2, step: 1, value: 0 }
  - { id: n, label: Wykładnik, type: slider, min: 1, max: 6, step: 1, value: 5 }
steps:
  - title: Dwa rzędy
    text: '$2^5 \cdot 5^5$: pięć dwójek i pięć piątek. Podstawy są różne, ale wykładnik ten sam.'
    focus: gorny
    state: { a: "2", b: "5", n: 5, dzialanie: "·", etap: 0 }
  - title: Pary
    text: 'Łączymy je w pary – każda para to $2 \cdot 5$. Par jest tyle, ile wynosi wykładnik.'
    focus: pary
    state: { a: "2", b: "5", n: 5, dzialanie: "·", etap: 1 }
  - title: Jedna potęga
    text: 'Każda para to $10$, a par jest pięć: $(2 \cdot 5)^5 = 10^5 = 100\,000$.'
    focus: wynik
    state: { a: "2", b: "5", n: 5, dzialanie: "·", etap: 2 }
  - title: W drugą stronę
    text: '$(2x)^3$ to trzy pary $2 \cdot x$. Rozdzielone dają trzy dwójki i trzy iksy: $2^3 \cdot x^3 = 8x^3$ – potęga dotyczy też dwójki.'
    focus: wynik
    state: { a: "2", b: "x", n: 3, dzialanie: "·", etap: 2 }
  - title: Iloraz
    text: '$\frac{18^4}{6^4}$: cztery osiemnastki nad kreską, cztery szóstki pod nią.'
    focus: dolny
    state: { a: "18", b: "6", n: 4, dzialanie: ":", etap: 0 }
  - title: Najpierw dzielimy podstawy
    text: 'Każda para to $18 : 6 = 3$, a par są cztery: $\left(\frac{18}{6}\right)^4 = 3^4 = 81$.'
    focus: wynik
    state: { a: "18", b: "6", n: 4, dzialanie: ":", etap: 2 }
parts:
  - id: zapis
    name: Zapis
    text: 'Dwie potęgi o różnych podstawach i tym samym wykładniku.'
  - id: gorny
    name: Pierwszy rząd
    text: 'Czynniki pierwszej potęgi.'
  - id: dolny
    name: Drugi rząd
    text: 'Czynniki drugiej potęgi – tyle samo, bo wykładnik jest ten sam.'
  - id: pary
    name: Pary
    text: 'Każdy czynnik z góry dostaje parę z dołu. Para to iloczyn (albo iloraz) podstaw.'
  - id: wynik
    name: Rachunek
    text: 'Wykładnik zostaje ten sam, a podstawą jest iloczyn (iloraz) podstaw.'
```

### Iloczyn potęg o tym samym wykładniku

$$
(a \cdot b)^n = a^n \cdot b^n
$$

oraz w drugą stronę:

$$
a^n \cdot b^n = (a \cdot b)^n
$$

```derivation
title: 'Przykłady – sprytne liczenie z iloczynem potęg'
idea: 'Reguła $a^n \cdot b^n = (a \cdot b)^n$: $n$ czynników $a$ i $n$ czynników $b$ łączymy w $n$ par $(a \cdot b)$ – tak jak dwójki z piątkami. Działa w obie strony.'
parts:
  - label: 'Przykład 1'
    task: '2^5 \cdot 5^5'
    steps:
      - eq: '2^5 \cdot 5^5 = (2 \cdot 5)^5'
        op: 'Mnożymy podstawy: $2 \cdot 5 = 10$'
        why: 'Pięć dwójek i pięć piątek łączymy w pięć par $(2 \cdot 5)$. Wykładnik $5$ mówi, ile jest par, więc się nie zmienia.'
    final: '2^5 \cdot 5^5 = 10^5 = 100\,000'
  - label: 'Przykład 2'
    task: '(0{,}25)^4 \cdot 4^4'
    steps:
      - eq: '(0{,}25)^4 \cdot 4^4 = (0{,}25 \cdot 4)^4'
        op: 'Mnożymy podstawy: $0{,}25 \cdot 4 = 1$'
        why: 'Cztery ćwiartki dają całość, a jedynka pomnożona przez siebie dowolnie wiele razy to nadal $1$.'
    final: '(0{,}25)^4 \cdot 4^4 = 1^4 = 1'
  - label: 'Przykład 3 – w drugą stronę'
    task: '(2x)^3'
    steps:
      - eq: '(2x)^3 = 2^3 \cdot x^3'
        op: 'Obliczamy $2^3 = 8$'
        why: 'Potęga z nawiasu dotyczy **obu** czynników – także dwójki: $(2x)^3 = 2x \cdot 2x \cdot 2x$, czyli trzy dwójki i trzy iksy.'
    final: '(2x)^3 = 8x^3'
result: 'Wspólny wykładnik pozwala błyskawicznie połączyć podstawy albo rozdzielić potęgę na każdy czynnik.'
```

### Iloraz potęg o tym samym wykładniku (dla b ≠ 0)

$$
\left(\frac{a}{b}\right)^n = \frac{a^n}{b^n}
$$

oraz w drugą stronę:

$$
\frac{a^n}{b^n} = \left(\frac{a}{b}\right)^n
$$

```derivation
title: 'Przykłady – sprytne liczenie z ilorazem potęg'
idea: 'Reguła $\frac{a^n}{b^n} = \left(\frac{a}{b}\right)^n$: zamiast liczyć dwie wielkie potęgi, najpierw dzielimy podstawy, a potem podnosimy do potęgi tylko raz.'
parts:
  - label: 'Przykład 1'
    task: '\frac{18^4}{6^4}'
    steps:
      - eq: '\frac{18^4}{6^4} = \left(\frac{18}{6}\right)^4'
        op: 'Dzielimy podstawy: $18 : 6 = 3$'
        why: 'W liczniku są cztery osiemnastki, w mianowniku cztery szóstki – układamy je w cztery ułamki $\frac{18}{6}$, a każdy z nich jest równy $3$.'
    final: '\frac{18^4}{6^4} = 3^4 = 81'
  - label: 'Przykład 2'
    task: '\frac{15^3}{5^3}'
    steps:
      - eq: '\frac{15^3}{5^3} = \left(\frac{15}{5}\right)^3'
        op: 'Dzielimy podstawy: $15 : 5 = 3$'
        why: 'Trzy piętnastki nad kreską i trzy piątki pod nią układamy w trzy ułamki $\frac{15}{5}$, a każdy z nich jest równy $3$.'
    final: '\frac{15^3}{5^3} = 3^3 = 27'
result: 'Przy tym samym wykładniku dzielimy najpierw podstawy, a dopiero potem podnosimy do potęgi!'
```

```callout
kind: definicja
title: Trzy nowe prawa działań na potęgach
text: 'Dla $a \neq 0$, $b \neq 0$ oraz dowolnych liczb całkowitych $m, n$: potęga potęgi to $(a^m)^n = a^{m \cdot n}$; iloczyn potęg o tym samym wykładniku to $(a \cdot b)^n = a^n \cdot b^n$; iloraz potęg o tym samym wykładniku to $\left(\frac{a}{b}\right)^n = \frac{a^n}{b^n}$.'
```

## Sztuczka mistrzów: sprowadzanie do wspólnej podstawy

Co zrobić, gdy trzeba pomnożyć **$4^3 \cdot 8^2$**? Na pierwszy rzut oka ani podstawy nie są takie same ($4 \neq 8$), ani wykładniki nie są takie same ($3 \neq 2$).

```scene
model: matematyka/prawa-dzialan-na-potegach
title: Rozbij czwórki i ósemki na dwójki
caption: 'Przełącznik „Rozbij” zamienia każdą czwórkę na dwie dwójki, a ósemkę na trzy. Potem zwykłe sklejanie.'
height: 420
params: { tryb: dzialanie, wyr: "4^3 * 8^2", a: 2, etap: 0, rozbij: false }
controls:
  - { id: etap, label: 'Etap (rozpisz, sklej, skróć, wynik)', type: slider, min: 0, max: 3, step: 1, value: 0 }
  - { id: rozbij, label: Rozbij na dwójki, type: toggle, value: false }
steps:
  - title: Różne podstawy
    text: '$4^3$ to trzy czwórki, $8^2$ – dwie ósemki. Ani podstawy, ani wykładniki nie są takie same.'
    focus: licznik
    state: { etap: 0, rozbij: false }
  - title: Rozbij na dwójki
    text: 'Każda czwórka to $2 \cdot 2$, a każda ósemka to $2 \cdot 2 \cdot 2$: $(2^2)^3 \cdot (2^3)^2$.'
    focus: licznik
    state: { etap: 0, rozbij: true }
  - title: Same dwójki
    text: 'Teraz to iloczyn potęg dwójki: $2^6 \cdot 2^6$ – rzędy się sklejają.'
    focus: licznik
    state: { etap: 1, rozbij: true }
  - title: Wynik
    text: '$2^{6+6} = 2^{12} = 4096$. Sprawdź: $64 \cdot 64 = 4096$.'
    focus: wynik
    state: { etap: 3, rozbij: true }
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

Ale $4$ i $8$ pochodzą z **tej samej rodziny potęg dwójki**! Przecież $4 = 2^2$ oraz $8 = 2^3$. Podstawmy je w nawiasy i użyjmy reguły potęgi potęgi:

```derivation
title: 'Sprowadzanie do wspólnej podstawy'
task: '4^3 \cdot 8^2'
idea: '$4$ i $8$ to potęgi dwójki: $4 = 2^2$, $8 = 2^3$. Wstawiamy je w nawiasy, mnożymy wykładniki (potęga potęgi), a potem je dodajemy (mnożenie potęg o tej samej podstawie).'
steps:
  - eq: '4^3 \cdot 8^2 = (2^2)^3 \cdot (2^3)^2'
    op: 'Mnożymy wykładniki w obu nawiasach'
    why: 'Potęga potęgi: trzy paczki po dwie dwójki to $2 \cdot 3 = 6$ dwójek, a dwie paczki po trzy dwójki – też $3 \cdot 2 = 6$.'
  - eq: '2^6 \cdot 2^6'
    op: 'Dodajemy wykładniki: $6 + 6 = 12$'
    why: 'Teraz mnożymy dwie potęgi o tej samej podstawie, więc liczymy wszystkie dwójki razem: sześć i jeszcze sześć.'
  - eq: '2^{6 + 6} = 2^{12}'
    note: 'Sprawdzenie na liczbach: $4^3 = 64$, $8^2 = 64$, $64 \cdot 64 = 4096$, a $2^{12} = 4096$!'
final: '4^3 \cdot 8^2 = 2^{12} = 4096'
```

Oto krótka „rodzina ukrytych potęg”, którą warto rozpoznawać od pierwszego rzutu oka:

| rodzina dwójki | rodzina trójki | rodzina piątki | rodzina dziesiątki |
|---|---|---|---|
| $4 = 2^2$ | $9 = 3^2$ | $25 = 5^2$ | $100 = 10^2$ |
| $8 = 2^3$ | $27 = 3^3$ | $125 = 5^3$ | $1000 = 10^3$ |
| $16 = 2^4$ | $81 = 3^4$ | $625 = 5^4$ | $0{,}01 = 10^{-2}$ |
| $32 = 2^5$ | $243 = 3^5$ | $\frac{1}{25} = 5^{-2}$ | $0{,}001 = 10^{-3}$ |

```steps
title: 'Jak zamienić 8⁴ lub 25⁻³ na potęgę mniejszej podstawy?'
steps:
  - icon: 🔍
    title: 'Krok 1: Rozpoznaj rodzinę podstawy'
    text: 'Widzisz $8$ $\to$ to jest $2^3$. Widzisz $25$ $\to$ to jest $5^2$.'
  - icon: 📦
    title: 'Krok 2: Wstaw w nawias w miejsce starej podstawy'
    text: '$8^4 = (2^3)^4$ oraz $25^{-3} = (5^2)^{-3}$.'
  - icon: ✖️
    title: 'Krok 3: Pomnóż wykładniki'
    text: 'Dla $(2^3)^4$ mnożymy $3 \cdot 4 = 12$ i dostajemy $2^{12}$. Dla $(5^2)^{-3}$ mnożymy $2 \cdot (-3) = -6$ i dostajemy $5^{-6}$.'
done: Teraz możesz łatwo mnożyć i dzielić pozornie zupełnie różne potęgi!
```

## Poćwicz trzy nowe reguły

```match
title: Połącz wyrażenie z jego równą postacią
pairs:
  - { left: '$(3^2)^5$', right: '$3^{10}$' }
  - { left: '$2^4 \cdot 5^4$', right: '$10^4$' }
  - { left: '$\frac{24^3}{8^3}$', right: '$3^3$' }
  - { left: '$8^4$', right: '$2^{12}$' }
  - { left: '$27^{-2}$', right: '$3^{-6}$' }
```

```reveal
title: 'Zadanie 1: Sprytne skracanie bez wielkich liczb'
prompt: 'Oblicz wartość wyrażenia $\frac{12^4}{4^4} \cdot \left(\frac{1}{3}\right)^4$, nie obliczając żadnej czwartej potęgi na piechotę!'
hint: 'Wszystkie trzy potęgi mają ten sam wykładnik $4$. Wpakuj najpierw ułamek, a potem cały iloczyn pod jeden wspólny nawias do potęgi $4$.'
idea: 'Wszystkie trzy potęgi mają ten sam wykładnik $4$, więc łączymy podstawy: najpierw w ułamku $\frac{12^4}{4^4}$, potem w iloczynie z $\left(\frac{1}{3}\right)^4$. Czwartych potęg nie liczymy wcale.'
steps:
  - eq: '\frac{12^4}{4^4} \cdot \left(\frac{1}{3}\right)^4 = \left(\frac{12}{4}\right)^4 \cdot \left(\frac{1}{3}\right)^4'
    op: 'Dzielimy podstawy: $12 : 4 = 3$'
    why: 'Przy tym samym wykładniku wolno najpierw podzielić podstawy: $\frac{a^n}{b^n} = \left(\frac{a}{b}\right)^n$ – cztery dwunastki nad kreską i cztery czwórki pod nią to cztery ułamki $\frac{12}{4}$.'
  - eq: '3^4 \cdot \left(\frac{1}{3}\right)^4'
    op: 'Wstawiamy obie podstawy pod jeden nawias do potęgi $4$'
    why: 'Reguła $a^n \cdot b^n = (a \cdot b)^n$: cztery trójki i cztery trzecie łączymy w cztery pary $3 \cdot \frac{1}{3}$.'
  - eq: '\left(3 \cdot \frac{1}{3}\right)^4'
    op: 'Mnożymy podstawy: $3 \cdot \frac{1}{3} = 1$'
    why: '$3$ i $\frac{1}{3}$ to odwrotności – liczba pomnożona przez swoją odwrotność daje $1$ (trzy trzecie to cała jedność).'
  - eq: '1^4 = 1 \cdot 1 \cdot 1 \cdot 1 = 1'
final: '\frac{12^4}{4^4} \cdot \left(\frac{1}{3}\right)^4 = 1'
```

```reveal
title: 'Zadanie 2: Sprowadzanie do wspólnej podstawy'
prompt: 'Zapisz licznik i mianownik jako potęgi liczby $2$, a następnie oblicz $\frac{16^3}{8^4}$.'
hint: 'Zamień $16$ na $2^4$, a $8$ na $2^3$, zastosuj regułę potęgi potęgi i odejmij wykładniki.'
idea: '$16 = 2^4$ i $8 = 2^3$, więc licznik i mianownik zapisujemy potęgami dwójki. Potem mnożymy wykładniki (potęga potęgi) i odejmujemy je przy dzieleniu.'
steps:
  - eq: '\frac{16^3}{8^4} = \frac{(2^4)^3}{(2^3)^4}'
    op: 'Mnożymy wykładniki w liczniku i w mianowniku'
    why: 'Potęga potęgi: trzy paczki po cztery dwójki to $4 \cdot 3 = 12$ dwójek, a cztery paczki po trzy dwójki – też $3 \cdot 4 = 12$.'
  - eq: '\frac{2^{12}}{2^{12}}'
    op: 'Odejmujemy wykładniki: $12 - 12 = 0$'
    why: 'Licznik i mianownik to ta sama liczba, a liczba podzielona przez siebie daje $1$. Dlatego $2^0 = 1$ – wzór i zdrowy rozsądek mówią to samo.'
  - eq: '2^{12 - 12} = 2^0 = 1'
final: '\frac{16^3}{8^4} = 2^0 = 1'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Wyrażenie $(5^3)^4$ zapisane w postaci jednej potęgi piątki to:'
    options:
      - text: '$5^{12}$'
        correct: true
      - text: '$5^7$'
        feedback: 'Dodajemy wykładniki przy $5^3 \cdot 5^4$. Tutaj mamy potęgę potęgi $(5^3)^4$, więc wykładniki mnożymy: $3 \cdot 4 = 12$.'
      - text: '$5^{81}$'
        feedback: 'W nawiasie stoi $(5^3)^4$, a nie $5^{(3^4)}$! Mnożymy wykładniki: $3 \cdot 4 = 12$.'
      - text: '$20^3$'
        feedback: 'Podstawy nie mnożymy przez wykładnik zewnętrzny! Podstawa zostaje równa $5$, a wykładnik to $3 \cdot 4 = 12$.'
    explanation: 'W potędze potęgi podstawa zostaje bez zmian, a wykładniki mnożymy: $(5^3)^4 = 5^{3 \cdot 4} = 5^{12}$.'
  - question: 'Ile wynosi wartość iloczynu $2^6 \cdot 5^6$?'
    options:
      - text: '$1\,000\,000$'
        correct: true
      - text: '$10^{12}$'
        feedback: 'Gdy łączymy podstawy pod wspólny wykładnik, wykładnik zostaje TEN SAM: $(2 \cdot 5)^6 = 10^6$, czyli $1\,000\,000$ (nie dodajemy $6 + 6$!).'
      - text: '$7^6$'
        feedback: 'Podstawy pod wspólnym wykładnikiem **mnożymy** ($2 \cdot 5 = 10$), a nie dodajemy! Wynik to $10^6 = 1\,000\,000$.'
      - text: '$100\,000$'
        feedback: 'Policz zera: $10^6$ ma sześć zer, czyli jest równe $1\,000\,000$ (jeden milion).'
    explanation: |
      Łączymy podstawy pod wspólnym wykładnikiem $6$:

      $$
      2^6 \cdot 5^6 = (2 \cdot 5)^6
      $$

      Obliczamy potęgę dziesiątki:

      $$
      10^6 = 1\,000\,000
      $$
  - question: 'Ile wynosi wartość ilorazu $\frac{20^3}{5^3}$?'
    options:
      - text: '$64$'
        correct: true
      - text: '$4$'
        feedback: 'Po podzieleniu podstaw ($\frac{20}{5} = 4$) wykładnik $3$ nadal zostaje! Wynik to $4^3 = 64$.'
      - text: '$15^3$'
        feedback: 'Podstawy dzielimy ($\frac{20}{5} = 4$), a nie odejmujemy! Otrzymujemy $4^3 = 64$.'
      - text: '$12$'
        feedback: 'Pamiętaj, że $4^3 = 4 \cdot 4 \cdot 4 = 64$, a nie $4 \cdot 3 = 12$.'
    explanation: |
      Zapisujemy iloraz pod wspólnym wykładnikiem $3$:

      $$
      \frac{20^3}{5^3} = \left(\frac{20}{5}\right)^3
      $$

      Dzielimy podstawy i podnosimy do sześcianu:

      $$
      4^3 = 64
      $$
  - question: 'Która potęga dwójki jest równa liczbie $8^5$?'
    options:
      - text: '$2^{15}$'
        correct: true
      - text: '$2^8$'
        feedback: 'Zamień $8$ na $2^3$, a potem pomnóż wykładniki ($3 \cdot 5 = 15$, a nie $3 + 5$!).'
      - text: '$2^{40}$'
        feedback: 'Ósemka to $2^3$, a nie $2^8$. Zatem $(2^3)^5 = 2^{15}$.'
      - text: '$2^{10}$'
        feedback: 'Sprawdź potęgę dwójki dającą $8$: $2^3 = 8$, więc $(2^3)^5 = 2^{15}$.'
    explanation: |
      Zamieniamy $8$ na potęgę dwójki ($8 = 2^3$):

      $$
      8^5 = (2^3)^5
      $$

      Stosujemy regułę potęgi potęgi i mnożymy wykładniki ($3 \cdot 5 = 15$):

      $$
      (2^3)^5 = 2^{15}
      $$
  - question: 'Ile wynosi wartość wyrażenia $(2^{-2})^{-3}$?'
    options:
      - text: '$64$'
        correct: true
      - text: '$\frac{1}{64}$'
        feedback: 'Pomnóż wykładniki ze znakami: $(-2) \cdot (-3) = +6$! Dwa minusy w mnożeniu dają plus, więc $2^6 = 64$.'
      - text: '$-64$'
        feedback: 'Podstawa jest dodatnia ($2$), a iloczyn wykładników to $(-2) \cdot (-3) = +6$, więc wynik to $+64$.'
      - text: '$\frac{1}{32}$'
        feedback: 'Tutaj wykładniki się mnożą, a nie dodają: $(-2) \cdot (-3) = 6$, stąd $2^6 = 64$.'
    explanation: |
      Mnożymy wykładniki ze znakami ($-2$ razy $-3$ daje $+6$):

      $$
      (2^{-2})^{-3} = 2^{(-2) \cdot (-3)}
      $$

      Obliczamy szóstą potęgę dwójki:

      $$
      2^6 = 64
      $$
```

## Podsumowanie

- **Potęga potęgi:** $(a^m)^n = a^{m \cdot n}$ – wykładniki **mnożymy** (w odróżnieniu od $a^m \cdot a^n = a^{m + n}$, gdzie je dodajemy!).
- **Ten sam wykładnik w mnożeniu:** $a^n \cdot b^n = (a \cdot b)^n$ – łączymy podstawy pod jeden nawias, a wykładnik zostaje ten sam!
- **Ten sam wykładnik w dzieleniu:** $\frac{a^n}{b^n} = \left(\frac{a}{b}\right)^n$ – najpierw dzielimy podstawy, a dopiero potem podnosimy do potęgi.
- Gdy podstawy należą do tej samej rodziny (np. $4, 8, 16$ albo $9, 27$), zamień je na potęgi najmniejszej podstawy ($2$ lub $3$) i użyj reguły potęgi potęgi.
