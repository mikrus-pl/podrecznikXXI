---
title: "Mnożenie i dzielenie potęg o tej samej podstawie"
requirements: ["kl7-8.1.5", "kl7-8.1.5.a"]
minutes: 45
status: szkic
goals:
  - 'zrozumiesz przez rozpisanie czynników, dlaczego przy mnożeniu potęg o tej samej podstawie dodajemy wykładniki, a przy dzieleniu je odejmujemy,'
  - 'zastosujesz oba prawa także dla wykładników ujemnych – bez błędów przy odejmowaniu liczby ujemnej,'
  - 'unikniesz dwóch najczęstszych pułapek: mnożenia podstaw oraz stosowania reguł potęg do dodawania.'
keywords: [mnożenie potęg, dzielenie potęg, ta sama podstawa, wykładnik ujemny, prawa działań na potęgach]
---

## Zliczanie czynników zamiast wielkiego mnożenia

Wyobraź sobie, że trzeba policzyć $2^3 \cdot 2^4$. Oczywiście można policzyć osobno $8 \cdot 16 = 128$, ale co zrobić, gdy na kartce stoi $2^{15} \cdot 2^{20}$? Nikt nie chce mnożyć trzydziestu pięciu dwójek w słupku!

```scene
model: matematyka/prawa-dzialan-na-potegach
title: Sklejanie i skracanie rzędów
caption: 'Suwak „Etap” prowadzi od rozpisania potęg do wyniku. Klocki nad kreską mnożymy, pod kreską – dzielimy.'
height: 440
params: { tryb: dzialanie, wyr: "2^3 * 2^4", etap: 0 }
controls:
  - { id: etap, label: 'Etap (rozpisz, sklej, skróć, wynik)', type: slider, min: 0, max: 3, step: 1, value: 0 }
  - id: wyr
    label: Działanie
    type: choice
    options: [{ value: "2^3 * 2^4", label: "2³ · 2⁴" }, { value: "2^6 / 2^2", label: "2⁶ : 2²" }, { value: "2^2 / 2^5", label: "2² : 2⁵" }, { value: "7 * 7^4", label: "7 · 7⁴" }]
steps:
  - title: Rozpisz na czynniki
    text: 'Każda potęga to rząd czynników: $2^3$ – trzy dwójki, $2^4$ – cztery dwójki.'
    focus: licznik
    state: { wyr: "2^3 * 2^4", etap: 0 }
  - title: Sklej rzędy
    text: 'Mnożenie stawia oba rzędy obok siebie: jeden rząd $3 + 4$ dwójek. Podstawa się nie zmienia – to wciąż dwójki, nie czwórki.'
    focus: licznik
    state: { wyr: "2^3 * 2^4", etap: 1 }
  - title: Wynik mnożenia
    text: '$2^3 \cdot 2^4 = 2^{3+4} = 2^7 = 128$. Sprawdź: $8 \cdot 16 = 128$.'
    focus: wynik
    state: { wyr: "2^3 * 2^4", etap: 3 }
  - title: Dzielenie – licznik i mianownik
    text: 'W $\frac{2^6}{2^2}$ sześć dwójek stoi nad kreską, a dwie – pod kreską.'
    focus: mianownik
    state: { wyr: "2^6 / 2^2", etap: 0 }
  - title: Skracanie par
    text: 'Dwójka nad kreską i dwójka pod nią to $2 : 2 = 1$ – skracamy dwie takie pary.'
    focus: pary
    state: { wyr: "2^6 / 2^2", etap: 2 }
  - title: Wynik dzielenia
    text: 'Zostały $6 - 2 = 4$ dwójki: $\frac{2^6}{2^2} = 2^4 = 16$.'
    focus: wynik
    state: { wyr: "2^6 / 2^2", etap: 3 }
  - title: Więcej na dole
    text: 'W $\frac{2^2}{2^5}$ skracamy dwie pary, ale pod kreską czeka więcej dwójek.'
    focus: pary
    state: { wyr: "2^2 / 2^5", etap: 2 }
  - title: Reszta zostaje pod kreską
    text: 'Trzy dwójki zostają w mianowniku: $\frac{1}{2^3} = 2^{-3}$ – tyle samo, co ze wzoru $2^{2-5}$.'
    focus: wynik
    state: { wyr: "2^2 / 2^5", etap: 3 }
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

Wystarczy rozpisać pierwszy przykład na pojedyncze dwójki i policzyć, ile ich w sumie stoi w jednym rządku:

$$
\begin{aligned}
&2^3 \cdot 2^4 \\
&= (\underbrace{2 \cdot 2 \cdot 2}_{3\ \text{dwójki}}) \cdot (\underbrace{2 \cdot 2 \cdot 2 \cdot 2}_{4\ \text{dwójki}}) \\
&= \underbrace{2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2}_{3 + 4 = 7\ \text{dwójek}} \\
&= 2^7
\end{aligned}
$$

Sprawdźmy na liczbach: $8 \cdot 16 = 128$, a $2^7 = 128$! Wszystko się zgadza – i teraz od razu widzisz, że $2^{15} \cdot 2^{20} = 2^{35}$!

Zauważ jedną arcyważną rzecz: **podstawa potęgi ($2$) w ogóle się nie zmienia!** Bardzo częsty błąd w pośpiechu to napisanie $2^3 \cdot 2^4 = 4^7$. Sprawdź, jak bardzo byłoby to źle: $2^7 = 128$, podczas gdy $4^7 = 16\,384$!

## Skracanie czynników, czyli dzielenie potęg

Teraz zróbmy dokładnie to samo dla dzielenia: ile wynosi $\frac{2^6}{2^2}$? Rozpisujemy licznik i mianownik na pojedyncze dwójki i skracamy pary:

```derivation
title: 'Dzielenie potęg przez skracanie czynników'
task: '\frac{2^6}{2^2}'
idea: 'Potęga to skrót mnożenia: $2^6$ to sześć dwójek pomnożonych przez siebie, a $2^2$ – dwie. Rozpisujemy licznik i mianownik na pojedyncze dwójki i skracamy je parami, tak jak skraca się zwykły ułamek.'
steps:
  - eq: '\frac{2^6}{2^2} = \frac{2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 \cdot 2}{2 \cdot 2}'
    op: 'Skracamy dwójki parami'
    why: 'Skracanie to dzielenie licznika i mianownika przez tę samą liczbę – wartość ułamka się nie zmienia. Każda dwójka nad kreską ma swoją parę pod kreską, a $2 : 2 = 1$.'
  - eq: '\frac{\cancel{2} \cdot \cancel{2} \cdot 2 \cdot 2 \cdot 2 \cdot 2}{\cancel{2} \cdot \cancel{2}} = 2 \cdot 2 \cdot 2 \cdot 2'
    op: 'Zapisujemy cztery dwójki jako potęgę'
    why: 'Z sześciu dwójek w liczniku dwie się skróciły, więc zostały $6 - 2 = 4$. Stąd reguła: przy dzieleniu odejmujemy wykładniki.'
final: '\frac{2^6}{2^2} = 2^4'
result: 'Przy dzieleniu potęg o tej samej podstawie odejmujemy wykładniki: $\frac{2^6}{2^2} = 2^{6 - 2} = 2^4$.'
```

A gdybyśmy w liczniku mieli mniej dwójek niż w mianowniku, np. $\frac{2^2}{2^5}$? Po skróceniu zostają trzy dwójki **w mianowniku**: $\frac{1}{2^3} = 2^{-3}$. Ze wzoru na odejmowanie wykładników dostajemy dokładnie to samo: $2^{2 - 5} = 2^{-3}$!

```callout
kind: definicja
title: Dwa podstawowe prawa dla tej samej podstawy
text: 'Dla każdej liczby $a \neq 0$ oraz dowolnych liczb całkowitych $m$ i $n$ (dodatnich, zera lub ujemnych!): **mnożenie** to $a^m \cdot a^n = a^{m + n}$ (dodajemy wykładniki, podstawę przepisujemy bez zmian), a **dzielenie** to $\frac{a^m}{a^n} = a^{m - n}$ (czyli $a^m : a^n = a^{m - n}$ – odejmujemy wykładnik mianownika od wykładnika licznika).'
```

Pamiętaj też o **niewidzialnej jedynce** nad samotną liczbą: zapis $7 \cdot 7^4$ oznacza $7^1 \cdot 7^4$, więc po dodaniu wykładników dostajemy $7^{1 + 4} = 7^5$ (a nie $7^4$!).

## Prawa te działają również dla wykładników ujemnych!

To właśnie piękno matematyki: wykładnik ujemny z poprzedniej lekcji zdefiniowano tak, żeby **wszystkie prawa działań na potęgach działały identycznie również z minusami!**

```scene
model: matematyka/prawa-dzialan-na-potegach
title: Wykładniki ujemne w mnożeniu i dzieleniu
caption: 'Potęga z wykładnikiem ujemnym to klocki pod kreską. Dzielenie przez nią przerzuca klocki nad kreskę.'
height: 440
params: { tryb: dzialanie, wyr: "5^4 * 5^-6", etap: 0 }
controls:
  - { id: etap, label: 'Etap (rozpisz, sklej, skróć, wynik)', type: slider, min: 0, max: 3, step: 1, value: 0 }
  - id: wyr
    label: Działanie
    type: choice
    options: [{ value: "5^4 * 5^-6", label: "5⁴ · 5⁻⁶" }, { value: "2^3 / 2^-2", label: "2³ : 2⁻²" }, { value: "3^-4 / 3^-7", label: "3⁻⁴ : 3⁻⁷" }]
steps:
  - title: Wykładnik ujemny to dzielenie
    text: '$5^4$ to cztery piątki nad kreską, a $5^{-6} = \frac{1}{5^6}$ – sześć piątek **pod kreską**.'
    focus: mianownik
    state: { wyr: "5^4 * 5^-6", etap: 0 }
  - title: Skracanie
    text: 'Cztery pary piątek skracają się: $5 : 5 = 1$.'
    focus: pary
    state: { wyr: "5^4 * 5^-6", etap: 2 }
  - title: Co zostało?
    text: 'Pod kreską zostały dwie piątki: $5^{4 + (-6)} = 5^{-2} = \frac{1}{25}$.'
    focus: wynik
    state: { wyr: "5^4 * 5^-6", etap: 3 }
  - title: Dzielenie przez potęgę ujemną
    text: 'Dzielenie przez $2^{-2} = \frac{1}{4}$ to mnożenie przez $4$, więc dwie dwójki z mianownika lądują **nad** kreską.'
    focus: licznik
    state: { wyr: "2^3 / 2^-2", etap: 0 }
  - title: Odjąć minus to dodać
    text: 'Razem pięć dwójek: $2^{3 - (-2)} = 2^{3 + 2} = 2^5 = 32$.'
    focus: wynik
    state: { wyr: "2^3 / 2^-2", etap: 3 }
  - title: Dwa wykładniki ujemne
    text: 'W $\frac{3^{-4}}{3^{-7}}$ cztery trójki są pod kreską, a siedem – po odwróceniu – nad kreską.'
    state: { wyr: "3^-4 / 3^-7", etap: 0 }
  - title: Wynik
    text: 'Skracamy cztery pary, zostają trzy trójki: $3^{-4 - (-7)} = 3^{-4 + 7} = 3^3 = 27$.'
    focus: wynik
    state: { wyr: "3^-4 / 3^-7", etap: 3 }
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

Sprawdźmy najpierw mnożenie z ujemnym wykładnikiem:

```derivation
title: 'Przykład 1 – Mnożenie potęg z ujemnym wykładnikiem'
task: '5^4 \cdot 5^{-6}'
idea: 'Mnożąc potęgi o tej samej podstawie, dodajemy wykładniki ($a^m \cdot a^n = a^{m + n}$) – bo liczymy, ile razy podstawa stoi w iloczynie. Na końcu wykładnik ujemny zamieniamy na odwrotność.'
steps:
  - eq: '5^4 \cdot 5^{-6}'
    op: 'Przepisujemy podstawę $5$ i dodajemy wykładniki'
    why: 'Reguła działa także dla wykładnika ujemnego: $5^{-6} = \frac{1}{5^6}$, więc mnożymy przez ułamek z sześcioma piątkami w mianowniku – cztery z nich skrócą się z $5^4$.'
  - eq: '5^{4 + (-6)} = 5^{4 - 6} = 5^{-2}'
    op: 'Zamieniamy potęgę o wykładniku ujemnym na odwrotność'
    why: 'Minus w wykładniku oznacza, że potęga stoi w mianowniku: $a^{-n} = \frac{1}{a^n}$. Tu w mianowniku zostają dwie piątki – te, które nie miały pary w $5^4$.'
  - eq: '5^{-2} = \frac{1}{5^2} = \frac{1}{25}'
    note: 'Sprawdzenie bez wzoru: $5^4 \cdot \frac{1}{5^6} = \frac{5^4}{5^6}$, a po skróceniu czterech piątek zostaje $\frac{1}{5^2} = \frac{1}{25}$. Idealnie!'
final: '5^4 \cdot 5^{-6} = 5^{-2} = \frac{1}{25}'
```

### Uwaga na odejmowanie minusa przy dzieleniu!

Oto miejsce, w którym najłatwiej o drobną pomyłkę ze znakiem. Zgodnie ze wzorem odejmujemy dolny wykładnik od górnego – a **odjęcie liczby ujemnej to dodanie liczby dodatniej**!

```derivation
title: 'Przykład 2 – Dzielenie przez potęgę o ujemnym wykładniku'
idea: 'Przy dzieleniu potęg o tej samej podstawie odejmujemy wykładniki: $\frac{a^m}{a^n} = a^{m - n}$ – bo skracamy wspólne czynniki. Tutaj odejmujemy liczbę ujemną, więc wykładnik mianownika bierzemy w nawias. Wynik sprawdzamy drugim sposobem – bez wzoru.'
parts:
  - label: 'Wzorem na dzielenie potęg'
    task: '\frac{2^3}{2^{-2}}'
    steps:
      - eq: '\frac{2^3}{2^{-2}}'
        op: 'Odejmujemy wykładnik mianownika – z nawiasem'
        why: 'Wzór każe odjąć cały wykładnik mianownika, czyli $-2$. Nawias $(-2)$ pilnuje, żeby nie zgubić jego minusa.'
      - eq: '2^{3 - (-2)}'
        op: 'Zamieniamy dwa minusy obok siebie na plus'
        why: 'Odjąć liczbę ujemną to dodać liczbę przeciwną: skreślenie długu $2\text{ zł}$ powiększa stan konta o $2\text{ zł}$. Stąd $3 - (-2) = 3 + 2$.'
      - eq: '2^{3 + 2} = 2^5 = 32'
    final: '\frac{2^3}{2^{-2}} = 2^5 = 32'
  - label: 'Sprawdzenie bez wzoru'
    task: '\frac{2^3}{2^{-2}}'
    steps:
      - eq: '\frac{2^3}{2^{-2}}'
        op: 'Liczymy osobno licznik i mianownik'
        why: '$2^3 = 2 \cdot 2 \cdot 2 = 8$, a wykładnik $-2$ oznacza odwrotność kwadratu: $2^{-2} = \frac{1}{2^2} = \frac{1}{4}$.'
      - eq: '\frac{8}{\frac{1}{4}} = 8 : \frac{1}{4}'
        op: 'Zamieniamy dzielenie przez $\frac{1}{4}$ na mnożenie przez $4$'
        why: 'Dzielenie przez ułamek to mnożenie przez jego odwrotność. Pytamy, ile ćwiartek mieści się w $8$ całościach – w każdej całości są $4$ ćwiartki.'
      - eq: '8 \cdot 4 = 32'
    final: '\frac{2^3}{2^{-2}} = 32'
result: 'Oba sposoby dają ten sam wynik ($32 = 2^5$) – wzór na dzielenie potęg działa także z ujemnym wykładnikiem w mianowniku.'
```

Zobacz jeszcze jeden przykład, gdzie oba wykładniki są ujemne:

```derivation
title: 'Przykład 3 – Dwa ujemne wykładniki w ułamku'
task: '\frac{3^{-4}}{3^{-7}}'
idea: 'Odejmujemy wykładniki: od górnego ($-4$) odejmujemy dolny ($-7$), zapisany w nawiasie. Odjęcie liczby ujemnej zamieni się w dodawanie.'
steps:
  - eq: '\frac{3^{-4}}{3^{-7}}'
    op: 'Odejmujemy dolny wykładnik od górnego'
    why: 'Z prawa $\frac{a^m}{a^n} = a^{m - n}$: odejmujemy cały wykładnik mianownika, razem z minusem – dlatego w nawiasie.'
  - eq: '3^{-4 - (-7)}'
    op: 'Zamieniamy dwa minusy obok siebie na plus'
    why: 'Odjąć $-7$ to dodać $7$ – tak jak skreślenie długu $7\text{ zł}$ zwiększa stan konta o $7\text{ zł}$.'
  - eq: '3^{-4 + 7} = 3^3 = 27'
final: '\frac{3^{-4}}{3^{-7}} = 3^3 = 27'
```

```steps
title: 'Bezpieczny schemat dzielenia potęg z minusami'
steps:
  - icon: 🔎
    title: 'Krok 1: Upewnij się, że podstawy są identyczne'
    text: 'Wzory działają tylko dla tej samej podstawy (np. obie potęgi to potęgi liczby $3$).'
  - icon: 📝
    title: 'Krok 2: Zapisz odejmowanie w nawiasie, gdy na dole jest minus'
    text: 'Zamiast zgadywać znak w pamięci, napisz jawnie: $3^{-4 - (-7)}$.'
  - icon: ➕
    title: 'Krok 3: Zamień dwa minusy obok siebie na plus'
    text: 'Dwa minusy obok siebie dają plus: $-4 - (-7)$ zamienia się w $-4 + 7 = 3$, więc wynik to $3^3 = 27$.'
done: Ten jeden nawias przy minusie ratuje przed niemal każdym błędem!
```

## Czego NIE WOLNO robić z tymi wzorami?

```scene
model: matematyka/prawa-dzialan-na-potegach
title: Dodawanie potęg to nie sklejanie
caption: 'Przy dodawaniu każda potęga zostaje osobnym rzędem. Przełączniki pokazują błędne sklejenie i liczenie sztuk.'
height: 440
params: { tryb: suma, wyr: "2^3 + 2^4", sklej: false, zlicz: false }
controls:
  - id: wyr
    label: Suma
    type: choice
    options: [{ value: "2^3 + 2^4", label: "2³ + 2⁴" }, { value: "2^3 + 2^3", label: "2³ + 2³" }, { value: "3^5 + 3^5 + 3^5", label: "3⁵ + 3⁵ + 3⁵" }]
  - { id: sklej, label: Sklej rzędy (błąd), type: toggle, value: false }
  - { id: zlicz, label: Policz jednakowe sztuki, type: toggle, value: false }
steps:
  - title: Dodajemy wartości
    text: 'Przy dodawaniu rzędy **nie** sklejają się w jeden: $2^3 + 2^4 = 8 + 16 = 24$.'
    focus: skladniki
    state: { wyr: "2^3 + 2^4", sklej: false, zlicz: false }
  - title: Pokusa sklejenia
    text: 'Sklejenie rzędów dałoby $2^7 = 128$ – zupełnie inną liczbę. Przy dodawaniu wykładników nie dodajemy.'
    focus: sklejone
    state: { wyr: "2^3 + 2^4", sklej: true, zlicz: false }
  - title: Dwie jednakowe potęgi
    text: '$2^3 + 2^3 = 8 + 8 = 16$. Tu oba składniki są takie same.'
    focus: skladniki
    state: { wyr: "2^3 + 2^3", sklej: false, zlicz: false }
  - title: Policz sztuki
    text: 'Dwie sztuki $2^3$ to $2 \cdot 2^3$, a ta dwójka z przodu to jeszcze jeden czynnik: $2^1 \cdot 2^3 = 2^4$.'
    focus: sztuki
    state: { wyr: "2^3 + 2^3", zlicz: true, sklej: false }
  - title: Trzy sztuki trójki
    text: '$3^5 + 3^5 + 3^5 = 3 \cdot 3^5 = 3^6$ – działa, bo sztuk jest tyle, ile wynosi podstawa.'
    focus: wynik
    state: { wyr: "3^5 + 3^5 + 3^5", zlicz: true, sklej: false }
parts:
  - id: zapis
    name: Suma potęg
    text: 'Dodawanie potęg o tej samej podstawie.'
  - id: skladniki
    name: Składniki
    text: 'Każda potęga to osobny rząd czynników. Przy dodawaniu liczymy wartość każdego rzędu i dodajemy wartości.'
  - id: sklejone
    name: Błędne sklejenie
    text: 'Sklejenie rzędów to mnożenie, a nie dodawanie – daje inną liczbę.'
  - id: sztuki
    name: Liczba sztuk
    text: 'Kilka jednakowych potęg to iloczyn: liczba sztuk razy potęga.'
  - id: wynik
    name: Rachunek
    text: 'Wartość sumy.'
```

Te dwa prawa dotyczą **wyłącznie mnożenia i dzielenia**! Przy dodawaniu i odejmowaniu potęg **nie wolno** dodawać ani odejmować wykładników:

| błąd (NIE WOLNO!) | sprawdzenie na małych liczbach | jak zrobić poprawnie? |
|---|---|---|
| $2^3 \cdot 2^4 \stackrel{?}{=} 4^7$ | $8 \cdot 16 = 128$, ale $4^7 = 16\,384$ | podstawę przepisujemy: $2^3 \cdot 2^4 = 2^7$ (czyli $128$) |
| $\frac{4^6}{4^2} \stackrel{?}{=} 4^3$ | $4096 : 16 = 256$ (czyli $4^4$), ale $4^3 = 64$ | wykładniki odejmujemy (nie dzielimy!): $4^{6 - 2} = 4^4$ |
| $2^3 + 2^4 \stackrel{?}{=} 2^7$ | $8 + 16 = 24$, ale $2^7 = 128$ | po prostu policz wartości i dodaj: $8 + 16 = 24$ |

```callout
kind: wskazowka
title: Sprytny wyjątek przy dodawaniu IDENTYCZNYCH potęg!
text: |-
  Co prawda $2^3 + 2^4$ nie da się zapisać jako jednej potęgi dwójki, ale sumę **dwóch identycznych potęg dwójki** już tak – wystarczy policzyć sztuki!

  $$
  2^3 + 2^3 = 2 \cdot 2^3
  $$

  $$
  2^1 \cdot 2^3 = 2^4 \quad (8 + 8 = 16)
  $$

  A suma trzech identycznych potęg trójki? Mamy trzy sztuki $3^5$:

  $$
  3^5 + 3^5 + 3^5 = 3 \cdot 3^5
  $$

  $$
  3^1 \cdot 3^5 = 3^6
  $$
```

## Poćwicz mnożenie i dzielenie potęg

```match
title: Połącz wyrażenie z jego prostszą postacią
pairs:
  - { left: '$2^3 \cdot 2^5$', right: '$2^8$' }
  - { left: '$\frac{2^3}{2^{-5}}$', right: '$2^8$' }
  - { left: '$2^3 \cdot 2^{-5}$', right: '$2^{-2}$' }
  - { left: '$\frac{2^8}{2^2}$', right: '$2^6$' }
  - { left: '$2 \cdot 2^5$', right: '$2^6$' }
```

```reveal
title: 'Zadanie 1: Ułamek z wykładnikiem ujemnym w liczniku'
prompt: 'Zapisz wyrażenie $\frac{3^5 \cdot 3^{-2}}{3^5}$ w postaci jednej potęgi liczby $3$, a następnie oblicz jego wartość.'
hint: 'Najpierw uprość licznik przez dodanie wykładników ($5 + (-2)$), a potem odejmij wykładnik mianownika (albo zauważ, że $3^5$ skraca się od razu z $3^5$!).'
idea: 'Najpierw licznik: mnożąc potęgi trójki, dodajemy wykładniki. Potem dzielenie: odejmujemy wykładnik mianownika. Na końcu wykładnik ujemny zamieniamy na odwrotność.'
steps:
  - eq: '\frac{3^5 \cdot 3^{-2}}{3^5}'
    op: 'Upraszczamy licznik: $5 + (-2) = 3$'
    why: 'W liczniku mnożymy potęgi o tej samej podstawie, więc dodajemy wykładniki. Dodać $-2$ to tyle, co odjąć $2$.'
  - eq: '\frac{3^3}{3^5}'
    op: 'Odejmujemy wykładnik mianownika od wykładnika licznika'
    why: 'Trzy trójki z licznika skracają się z trzema trójkami z mianownika, a w mianowniku zostają jeszcze dwie. Wzór mówi to samo: $3 - 5 = -2$.'
  - eq: '3^{3 - 5} = 3^{-2}'
    op: 'Zamieniamy potęgę o wykładniku ujemnym na odwrotność'
    why: 'Minus w wykładniku oznacza, że potęga stoi w mianowniku: $3^{-2} = \frac{1}{3^2}$ – to te dwie trójki, które zostały pod kreską.'
  - eq: '3^{-2} = \frac{1}{3^2} = \frac{1}{9}'
    note: 'Szybszy sposób: w ułamku początkowym skracamy od razu $3^5$ z $3^5$ i zostaje $3^{-2} = \frac{1}{9}$!'
final: '\frac{3^5 \cdot 3^{-2}}{3^5} = 3^{-2} = \frac{1}{9}'
```

```reveal
title: 'Zadanie 2: Ułamek z dwoma wykładnikami ujemnymi'
prompt: 'Zapisz w postaci jednej potęgi piątki i oblicz: $\frac{5^{-2} \cdot 5^6}{5^{-1} \cdot 5^3}$.'
hint: 'Osobno dodaj wykładniki w liczniku i osobno w mianowniku, a na końcu odejmij wynik z dołu od wyniku z góry.'
idea: 'Najpierw osobno licznik i osobno mianownik: w każdym mnożymy potęgi piątki, więc dodajemy wykładniki. Potem dzielimy – odejmujemy wykładnik mianownika od wykładnika licznika.'
steps:
  - eq: '\frac{5^{-2} \cdot 5^6}{5^{-1} \cdot 5^3}'
    op: 'Dodajemy wykładniki osobno w liczniku i w mianowniku'
    why: 'Kreska ułamkowa działa jak nawias: licznik i mianownik liczymy osobno, a w każdym z nich mnożymy potęgi o tej samej podstawie $5$.'
  - eq: '\frac{5^{-2 + 6}}{5^{-1 + 3}} = \frac{5^4}{5^2}'
    op: 'Odejmujemy wykładnik mianownika od wykładnika licznika'
    why: 'Cztery piątki nad kreską i dwie pod nią: dwie pary się skracają, zostają dwie piątki – czyli $4 - 2 = 2$.'
  - eq: '5^{4 - 2} = 5^2 = 25'
final: '\frac{5^{-2} \cdot 5^6}{5^{-1} \cdot 5^3} = 5^2 = 25'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Ile wynosi iloczyn $2^3 \cdot 2^5$ zapisany w postaci jednej potęgi?'
    options:
      - text: '$2^8$'
        correct: true
      - text: '$4^8$'
        feedback: 'Nie mnożymy podstaw! Podstawa zostaje równa $2$, a wykładniki dodajemy: $2^{3 + 5} = 2^8$.'
      - text: '$2^{15}$'
        feedback: 'Przy mnożeniu potęg o tej samej podstawie wykładniki **dodajemy** ($3 + 5 = 8$), a nie mnożymy!'
      - text: '$4^{15}$'
        feedback: 'Ani podstaw nie mnożymy, ani wykładników nie mnożymy – podstawę przepisujemy, a wykładniki dodajemy: $2^8$.'
  - question: 'Ile wynosi iloraz $\frac{7^4}{7^{-2}}$?'
    options:
      - text: '$7^6$'
        correct: true
      - text: '$7^2$'
        feedback: 'Uwaga na odejmowanie liczby ujemnej! Zapis $4 - (-2)$ zamienia się w $4 + 2 = 6$, a nie $4 - 2 = 2$.'
      - text: '$7^{-2}$'
        feedback: 'Nie dzielimy wykładników ($4 : (-2)$)! Odejmujemy dolny wykładnik od górnego: $4 - (-2) = 6$.'
      - text: '$7^{-6}$'
        feedback: 'Zapisz dokładnie znak: $4 - (-2)$ daje $4 + 2 = 6$, więc wynik to $7^6$.'
    explanation: |
      Odejmujemy dolny wykładnik ($-2$) od górnego ($4$):

      $$
      \frac{7^4}{7^{-2}} = 7^{4 - (-2)}
      $$

      Dwa minusy dają plus ($4 + 2 = 6$):

      $$
      7^{4 + 2} = 7^6
      $$
  - question: 'Ile wynosi wartość wyrażenia $5^3 \cdot 5^{-5}$?'
    options:
      - text: '$\frac{1}{25}$'
        correct: true
      - text: '$25$'
        feedback: 'Dodaj wykładniki ze znakami: $3 + (-5) = -2$. Potęga $5^{-2}$ to odwrotność $5^2$, czyli $\frac{1}{25}$.'
      - text: '$-25$'
        feedback: 'Wykładnik wychodzi $-2$, ale minus w wykładniku odwraca liczbę zamiast zmieniać jej znak: $5^{-2} = \frac{1}{25}$.'
      - text: '$\frac{1}{125}$'
        feedback: 'Sprawdź dodawanie wykładników: $3 + (-5) = -2$, więc $5^{-2} = \frac{1}{25}$ (nie $\frac{1}{125}$).'
    explanation: |
      Dodajemy wykładniki przy podstawie $5$:

      $$
      5^3 \cdot 5^{-5} = 5^{3 + (-5)}
      $$

      Otrzymujemy $5^{-2}$, czyli odwrotność kwadratu piątki:

      $$
      5^{-2} = \frac{1}{25}
      $$
  - question: 'Dla $a \neq 0$ wyrażenie $a \cdot a^6 : a^2$ jest równe:'
    options:
      - text: '$a^5$'
        correct: true
      - text: '$a^4$'
        feedback: 'Pamiętaj o niewidzialnej jedynce przy pierwszym czynniku: $a = a^1$! Mamy więc $a^{1 + 6 - 2} = a^5$.'
      - text: '$a^3$'
        feedback: 'W dzieleniu odejmujemy wykładnik ($7 - 2 = 5$), a nie dzielimy przez $2$!'
      - text: '$a^9$'
        feedback: 'Przy dzieleniu przez $a^2$ wykładnik $2$ odejmujemy, a nie dodajemy: $1 + 6 - 2 = 5$.'
    explanation: |
      Zapisujemy niewidzialną jedynkę przy pierwszym czynniku ($a = a^1$) i mnożymy:

      $$
      a^1 \cdot a^6 = a^7
      $$

      Następnie dzielimy przez $a^2$, odejmując wykładniki:

      $$
      a^7 : a^2 = a^5
      $$
  - question: 'Która z poniższych równości jest PRAWDZIWA?'
    options:
      - text: '$2^4 + 2^4 = 2^5$'
        correct: true
      - text: '$3^2 + 3^2 = 3^4$'
        feedback: 'Sprawdź na liczbach: $3^2$ to $9$, więc $9 + 9 = 18$, podczas gdy $3^4 = 81$. Przy dodawaniu nie dodajemy wykładników!'
      - text: '$5^3 \cdot 5^2 = 25^5$'
        feedback: 'Przy mnożeniu potęg o tej samej podstawie podstawę przepisujemy: $5^3 \cdot 5^2 = 5^5$ (nie $25^5$).'
      - text: '$\frac{4^6}{4^2} = 4^3$'
        feedback: 'Przy dzieleniu odejmujemy wykładniki ($6 - 2 = 4$), nie dzielimy ich ($6 : 2 = 3$). Poprawnie to $4^4$.'
    explanation: |
      Dwie identyczne sztuki $2^4$ zapisujemy jako iloczyn przez $2$:

      $$
      2^4 + 2^4 = 2 \cdot 2^4
      $$

      Dodajemy wykładniki ($2 = 2^1$):

      $$
      2^1 \cdot 2^4 = 2^5
      $$
```

## Podsumowanie

- **Mnożenie potęg o tej samej podstawie:** podstawę przepisujemy, a wykładniki **dodajemy** ($a^m \cdot a^n = a^{m + n}$).
- **Dzielenie potęg o tej samej podstawie:** podstawę przepisujemy, a wykładniki **odejmujemy** ($\frac{a^m}{a^n} = a^{m - n}$).
- Obie reguły działają identycznie dla wykładników ujemnych – pilnuj tylko nawiasu przy odejmowaniu minusa (np. $\frac{2^3}{2^{-2}} = 2^{3 - (-2)}$, czyli $2^5$).
- Samotna liczba $a$ ma ukryty wykładnik $1$: $a = a^1$.
- Reguły te **nie działają przy dodawaniu i odejmowaniu** potęg (wyjątkiem jest zliczanie identycznych składników, np. dwie sztuki $2^4$ dają $2 \cdot 2^4 = 2^5$).
