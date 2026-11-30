---
title: "Powtórka przed egzaminem: liczby, procenty, potęgi i pierwiastki"
requirements: ["kl7-8.1.1", "kl7-8.1.2", "kl7-8.1.5", "kl7-8.1.6", "kl7-8.1.9", "kl7-8.1.10"]
minutes: 45
status: szkic
goals:
  - 'rozwiążesz wszystkie trzy typy zadań procentowych, w tym obliczanie ceny sprzed zmiany, lokat i podatku VAT,'
  - 'podzielisz dowolną wielkość proporcjonalnie na dwie lub trzy części w zadaniach praktycznych,'
  - 'sprawnie obliczysz potęgi o wykładnikach ujemnych i porównasz liczby w notacji wykładniczej,'
  - 'oszacujesz wartość pierwiastka i uprościsz wyrażenia przez wyłączanie czynnika przed znak pierwiastka.'
keywords: [procenty, podwyżka i obniżka, VAT, lokata, podział proporcjonalny, potęgi ujemne, notacja wykładnicza, pierwiastki]
---

## Pułapka promocji „−20%, a potem +20%”

Wyobraź sobie hulajnogę za $1000\text{ zł}$. Jesienią sklep obniżył jej cenę o **$20\%$**, a wiosną podniósł nową cenę o **$20\%$**. Czy hulajnoga znów kosztuje $1000\text{ zł}$?

```derivation
title: 'Przykład – Dlaczego obniżka o 20% i podwyżka o 20% nie wracają do tej samej ceny?'
intro: 'Sprawdźmy krok po kroku cenę hulajnogi kosztującej na początku $1000\text{ zł}$:'
steps:
  - label: 'Krok 1 – Cena po jesiennej obniżce o $20\%$'
    text: 'Po obniżce o $20\%$ zostaje $80\%$ ceny wyjściowej:'
    eq: '1000\text{ zł} \cdot 0{,}8 = 800\text{ zł}'
    op: 'Podnosimy nową cenę ($800\text{ zł}$) o $20\%$ (mnożymy przez $1{,}2$)'
    why: 'Wiosenna podwyżka liczy się już od nowej, niższej ceny $800\text{ zł}$, a nie od początkowego $1000\text{ zł}$.'
  - label: 'Krok 2 – Cena po wiosennej podwyżce o $20\%$'
    eq: '800\text{ zł} \cdot 1{,}2 = 960\text{ zł}'
result: 'Hulajnoga kosztuje **$960\text{ zł}$**, a nie $1000\text{ zł}$ – bo drugie $20\%$ liczono od mniejszej kwoty ($800\text{ zł}$).'
```

Cena **nie wróciła** do $1000\text{ zł}$, bo drugie $20\%$ liczono już od niższej kwoty ($800\text{ zł}$). Właśnie takie życiowe niuanse – razem z potęgami i pierwiastkami – pojawiają się na każdym egzaminie ósmoklasisty. To ponad jedna trzecia wszystkich punktów w arkuszu i świetna baza do pewnego wyniku!

## Pigułka 1: Procenty, finanse i podział proporcjonalny

W zadaniach egzaminacyjnych z procentami niemal zawsze wracają trzy schematy oraz szybkie **mnożniki zmiany**:

| Rodzaj zadania | Szybki schemat obliczeń | Przykład |
| :--- | :--- | :--- |
| **Podany procent z liczby** | Zamień procent na ułamek i pomnóż | $15\%$ z $200 = 0{,}15 \cdot 200 = 30$ |
| **Jakim procentem liczby $b$ jest $a$?** | $\frac{a}{b} \cdot 100\%$ | $18$ z $60$ to $\frac{18}{60} \cdot 100\% = 30\%$ |
| **Liczba na podstawie jej procentu** | Równanie $p\% \cdot x = a$ (lub proporcja) | Z $0{,}25x = 14$ mamy $x = 56$ |
| **Podwyżka o $p\%$ (np. VAT $23\%$)** | Pomnóż przez $1 + \frac{p}{100}$ | $+23\%$ daje $\text{cena} \cdot 1{,}23$ |
| **Obniżka o $p\%$ (rabat)** | Pomnóż przez $1 - \frac{p}{100}$ | $-15\%$ daje $\text{cena} \cdot 0{,}85$ |
| **Cena PRZED zmianą** | Podziel nową cenę przez mnożnik | Po $-20\%$ cena $120\text{ zł}$ daje $120 : 0{,}8 = 150\text{ zł}$ |

### Lokaty i podział proporcjonalny

- **Lokata roczna:** jeśli kwotę $K$ wpłacamy na rok przy oprocentowaniu $p\%$, to odsetki wynoszą $K \cdot \frac{p}{100}$. Jeśli w zadaniu jest mowa o podatku od zysków kapitałowych ($19\%$), to zabiera on $19\%$ **wyłącznie z samych odsetek**, więc na konto trafia $81\%$ wypracowanych odsetek.
- **Podział proporcjonalny:** gdy dzielimy kwotę lub masę w stosunku $a : b : c$, oznaczamy kolejne części jako $ax$, $bx$, $cx$, układamy równanie $ax + bx + cx = \text{całość}$ i wyznaczamy wartość jednej „porcji” $x$.

Zanim przeczytasz ramkę poniżej, przypomnij sobie te pułapki na słupkach.

```scene
model: matematyka/punkty-procentowe
title: 'Trzy pułapki procentowe – przypomnij i sprawdź'
caption: 'Słupki stoją na osi od zera, więc ich wysokości można porównywać. Niebieska klamra „100%” pokazuje, od której kwoty liczymy procent. W każdej parze kroków najpierw pytanie, potem odpowiedź; suwak „Krok rozwiązania” odsłania rachunek po kawałku.'
height: 460
params: { tryb: zmiany, start: 1000, zmiany: '-20;20', kolumny: 'cena wyjściowa;jesienią;wiosną' }
controls:
  - { id: etap, label: Krok rozwiązania, type: slider, min: 0, max: 3, step: 1, value: 1 }
steps:
  - title: 'Przypomnij: −20%, a potem +20%'
    text: 'Hulajnoga za $1000\ \text{zł}$ potaniała jesienią o $20\%$, a wiosną nową cenę podniesiono o $20\%$. Czy hulajnoga znów kosztuje $1000\ \text{zł}$? Odpowiedz, zanim przejdziesz dalej.'
    state: { tryb: zmiany, etap: 1 }
  - title: Sprawdź
    text: 'Nie: $800 \cdot 1{,}2 = 960\ \text{zł}$. Podwyżkę liczymy od $800\ \text{zł}$, a nie od $1000\ \text{zł}$ – bazą każdej zmiany jest poprzednia kwota.'
    state: { tryb: zmiany, etap: 2 }
  - title: 'Przypomnij: cena sprzed obniżki'
    text: 'Po obniżce o $20\%$ cena wynosi $160\ \text{zł}$. Ile wynosiła przed obniżką? Czy wystarczy dodać $20\%$ do $160\ \text{zł}$?'
    state: { tryb: cofanie, znany: 80, wartosc: 160, nazwaCalosci: 'cena przed obniżką', nazwaZnana: 'po obniżce o 20%', etap: 0, pulapka: false }
  - title: Sprawdź
    text: '$160\ \text{zł}$ to $80\%$ starej ceny: $1\% = 2\ \text{zł}$, więc $100\% = 200\ \text{zł}$ – krócej $160 : 0{,}8$. Dodanie $20\%$ do $160\ \text{zł}$ daje tylko $192\ \text{zł}$ (różowy pasek), bo te $20\%$ liczono od mniejszej kwoty.'
    state: { tryb: cofanie, znany: 80, wartosc: 160, nazwaCalosci: 'cena przed obniżką', nazwaZnana: 'po obniżce o 20%', etap: 3, pulapka: true }
  - title: 'Przypomnij: procent czy punkt procentowy?'
    text: 'Poparcie wzrosło z $20\%$ do $25\%$. O ile punktów procentowych, a o ile procent?'
    state: { tryb: pp, przyklad: '20-25', co: poparcie, etap: 0 }
  - title: Sprawdź
    text: 'Różnica $25 - 20 = 5$ **punktów procentowych**. Względnie to $5$ z $20$ kratek starego paska, czyli $\frac{5}{20} = 25\%$ – bazą jest stara wartość.'
    state: { tryb: pp, przyklad: '20-25', co: poparcie, etap: 2 }
parts:
  - id: poziom
    name: Cena na słupkach
    text: 'Każdy słupek to cena po kolejnej zmianie. Oś zaczyna się od zera.'
  - id: zmiana
    name: Zmiana ceny
    text: 'Dodany kawałek – w kolorze akcentu, odjęty – przerywany obrys.'
  - id: baza
    name: Baza 100%
    text: 'Kwota, od której liczymy procent tej zmiany – zawsze cena sprzed zmiany.'
  - id: mnoznik
    name: Mnożnik
    text: 'Obniżka o $20\%$ to mnożenie przez $0{,}8$, podwyżka o $20\%$ – przez $1{,}2$.'
  - id: roznica
    name: Różnica
    text: 'Po obniżce i podwyżce o ten sam procent nie wracamy do ceny wyjściowej.'
```

```callout
kind: uwaga
title: Dwie klasyczne pułapki procentowe na E8
text: |-
  1. **Szukanie ceny przed obniżką:** jeśli cena spadła o $20\%$ do $160\text{ zł}$, NIE dodawaj $20\%$ do $160\text{ zł}$! Nowa cena to $80\%$ starej, więc stara cena to $160 : 0{,}8 = 200\text{ zł}$.
  2. **Procenty a punkty procentowe:** wzrost poparcia z $20\%$ do $25\%$ to wzrost o **$5$ punktów procentowych**, ale aż o **$25\%$** wartości początkowej (bo $\frac{5}{20} = 25\%$).
```

## Pigułka 2: Potęgi, notacja wykładnicza i pierwiastki

```scene
model: matematyka/prawa-dzialan-na-potegach
title: 'Potęgi na klockach – przypomnij i sprawdź'
caption: 'Klocek to jeden czynnik: nad kreską mnożymy, pod kreską dzielimy. W krokach „Sprawdź” wynik jest zakryty – policz w zeszycie, potem przejdź dalej. Suwak „Etap” rozkłada działanie na potęgach krok po kroku, a przecinek w notacji wykładniczej przeciągniesz palcem albo przyciskami.'
height: 440
params: { tryb: potega, a: '3/4', n: -2, odwroc: false }
controls:
  - { id: etap, label: 'Etap (rozpisz, sklej, skróć, wynik)', type: slider, min: 0, max: 3, step: 1, value: 0 }
steps:
  - title: 'Przypomnij: minus w wykładniku'
    text: 'W $\left(\frac{3}{4}\right)^{-2}$ minus w wykładniku przenosi czynniki **pod kreskę ułamkową**: $1 : \left(\frac{3}{4} \cdot \frac{3}{4}\right)$.'
    state: { tryb: potega, a: '3/4', n: -2, odwroc: false }
  - title: 'Przypomnij: odwróć podstawę'
    text: 'Krócej: minus odwraca podstawę. $\left(\frac{3}{4}\right)^{-2} = \left(\frac{4}{3}\right)^2 = \frac{16}{9}$ – liczba dodatnia, a nie ujemna.'
    state: { tryb: potega, a: '3/4', n: -2, odwroc: true }
  - title: 'Sprawdź: wspólna podstawa'
    text: 'Oblicz $\frac{4^5 \cdot 8^{-2}}{2^3}$. Zamień $4$ i $8$ na potęgi dwójki i policz klocki nad kreską i pod kreską.'
    state: { tryb: dzialanie, wyr: '4^5 * 8^-2 / 2^3', etap: 0 }
  - title: Odpowiedź
    text: '$4^5 = 2^{10}$ i $8^{-2} = 2^{-6}$, więc wynik to $2^{10 - 6 - 3} = 2^1 = 2$.'
    state: { tryb: dzialanie, wyr: '4^5 * 8^-2 / 2^3', etap: 3 }
  - title: 'Sprawdź: bardzo mała liczba'
    text: 'Średnica czerwonej krwinki to $0{,}0000075\ \text{m}$. Zapisz ją w notacji wykładniczej. W którą stronę skoczy przecinek i ile razy?'
    state: { tryb: notacja, obiekt: krwinka, skok: 0 }
  - title: Odpowiedź
    text: 'Sześć skoków w prawo, więc wykładnik jest ujemny: $0{,}0000075 = 7{,}5 \cdot 10^{-6}\ \text{m}$.'
    state: { tryb: notacja, obiekt: krwinka, skok: -6 }
  - title: 'Sprawdź: popraw wynik mnożenia'
    text: '$(4 \cdot 10^5) \cdot (3 \cdot 10^4) = 12 \cdot 10^9$. Czy to już notacja wykładnicza? Jeśli nie – popraw zapis.'
    state: { tryb: notacja, obiekt: '12e9', skok: 0 }
  - title: Odpowiedź
    text: '$12$ nie spełnia warunku $1 \le a < 10$. Jeden skok przecinka w lewo, a wykładnik rośnie o $1$: $1{,}2 \cdot 10^{10}$.'
    state: { tryb: notacja, obiekt: '12e9', skok: 1 }
parts:
  - id: zapis
    name: Zapis
    text: 'Potęga, którą rozpisujemy na klocki.'
  - id: czynniki
    name: Klocki-czynniki
    text: 'Tyle klocków, ile wynosi wykładnik. Przy wykładniku ujemnym trafiają pod kreskę.'
  - id: kreska
    name: Kreska ułamkowa
    text: 'Minus w wykładniku oznacza dzielenie: $a^{-n} = \frac{1}{a^n}$.'
  - id: wynik
    name: Rachunek
    text: 'Iloczyn klocków i wynik – ułamek dodatni.'
```

Odśwież najważniejsze wzory za pomocą fiszek – klikaj kolejne karty i sprawdzaj, czy pamiętasz każdą regułę bez wahania.

```flashcards
title: Niezbędnik potęg i pierwiastków przed egzaminem
cards:
  - { front: 'Wykładnik ujemny: $a^{-n}$ oraz $\left(\frac{a}{b}\right)^{-n}$', back: 'Minus w wykładniku odwraca podstawę! $a^{-n} = \frac{1}{a^n}$ oraz $\left(\frac{a}{b}\right)^{-n} = \left(\frac{b}{a}\right)^n$. Przykład: $2^{-3} = \frac{1}{8}$, a $\left(\frac{2}{3}\right)^{-2} = \frac{9}{4}$.' }
  - { front: 'Mnożenie i dzielenie potęg o tej samej podstawie', back: '$a^m \cdot a^n = a^{m+n}$ oraz $\frac{a^m}{a^n} = a^{m-n}$. Uwaga na znaki: $\frac{2^5}{2^{-2}} = 2^{5 - (-2)} = 2^7$!' }
  - { front: 'Potęga potęgi oraz iloczyn potęg o tym samym wykładniku', back: '$(a^m)^n = a^{m \cdot n}$ oraz $a^n \cdot b^n = (a \cdot b)^n$. Przykład: $8^4 = (2^3)^4 = 2^{12}$.' }
  - { front: 'Notacja wykładnicza $a \cdot 10^k$', back: 'Liczba przed potęgą dziesiątki musi spełniać warunek $1 \le a < 10$! Przykład: $45\,000 = 4{,}5 \cdot 10^4$, a $0{,}00032 = 3{,}2 \cdot 10^{-4}$.' }
  - { front: 'Wyłączanie czynnika przed znak pierwiastka', back: 'Rozbij liczbę pod pierwiastkiem na iloczyn największego kwadratu i reszty: $\sqrt{72} = \sqrt{36 \cdot 2} = 6\sqrt{2}$. Podobnie dla sześcianów: $\sqrt[3]{54} = \sqrt[3]{27 \cdot 2} = 3\sqrt[3]{2}$.' }
  - { front: 'Szacowanie pierwiastka kwadratowego', back: 'Znajdź dwa sąsiednie kwadraty liczb całkowitych: ponieważ $49 < 55 < 64$, mamy $7 < \sqrt{55} < 8$. Liczba $55$ leży bliżej $49$, więc $\sqrt{55} < 7{,}5$.' }
```

```scene
model: matematyka/pierwiastek-kwadrat-i-szacowanie
title: 'Pierwiastki w obrazkach – przypomnij i sprawdź'
caption: 'Pierwiastek kwadratowy z liczby to bok kwadratu o takim polu. Najpierw pytanie, w następnym kroku odpowiedź. Suwak „Odsłoń” pokazuje rozwiązanie kawałek po kawałku.'
height: 440
params: { tryb: os, wyr: '20,2,3', pokaz: 0 }
controls:
  - { id: pokaz, label: Odsłoń, type: slider, min: 0, max: 4, step: 1, value: 0 }
steps:
  - title: 'Sprawdź: szacowanie'
    text: 'Między jakimi kolejnymi liczbami całkowitymi leży $3 + \sqrt{20}$? Najpierw znajdź kwadraty liczb całkowitych, między którymi leży $20$.'
    state: { tryb: os, wyr: '20,2,3', pokaz: 0 }
  - title: Odpowiedź
    text: '$16 < 20 < 25$, więc $4 < \sqrt{20} < 5$. Dodajemy $3$ do każdej części nierówności: $7 < 3 + \sqrt{20} < 8$.'
    state: { tryb: os, wyr: '20,2,3', pokaz: 4 }
  - title: 'Sprawdź: suma pod pierwiastkiem'
    text: 'Kwadraty o polach $9$ i $16$ mają boki $3$ i $4$. Czy kwadrat o polu $9 + 16$ ma bok $3 + 4 = 7$?'
    state: { tryb: suma, para: '9,16', pokaz: 0 }
  - title: Odpowiedź
    text: 'Nie! Te same kratki układają się w kwadrat o polu $25$ i boku $5$, a bok $7$ dałby pole $49$. Sumy pod pierwiastkiem nie rozbijamy.'
    state: { tryb: suma, para: '9,16', pokaz: 3 }
  - title: 'Przypomnij: iloczyn pod pierwiastkiem'
    text: 'Duży kwadrat ułożono z $9$ płytek o polu $4$, więc ma pole $4 \cdot 9 = 36$. W rzędzie leżą $3$ płytki o boku $2$. Czy bok to $\sqrt{4} \cdot \sqrt{9}$?'
    state: { tryb: iloczyn, para: '4,9', pokaz: 2 }
  - title: Sprawdź
    text: 'Tak: $\sqrt{4 \cdot 9} = \sqrt{4} \cdot \sqrt{9} = 2 \cdot 3 = 6$. Iloczyn pod pierwiastkiem wolno rozbijać – na tym opiera się wyłączanie czynnika, np. $\sqrt{45} = \sqrt{9 \cdot 5} = 3\sqrt{5}$.'
    state: { tryb: iloczyn, para: '4,9', pokaz: 3 }
parts:
  - id: zapis
    name: Pytanie i rachunek
    text: 'Co szacujemy i jak – zapisane liczbami.'
  - id: sasiedzi
    name: Sąsiednie kwadraty
    text: 'Kwadraty liczb całkowitych, między którymi leży liczba spod pierwiastka.'
  - id: os
    name: Oś liczbowa
    text: 'Nad osią stoją kwadraty liczb całkowitych: $1, 4, 9, 16, 25, \dots$'
  - id: punkt
    name: Pierwiastek na osi
    text: 'Pierwiastek leży między dwiema kolejnymi liczbami całkowitymi.'
  - id: wyrazenie
    name: Wyrażenie z pierwiastkiem
    text: 'Dodanie liczby przesuwa cały przedział o tyle samo.'
```

```callout
kind: uwaga
title: Zakazany „skrót” z dodawaniem pod pierwiastkiem!
text: |-
  Pierwiastek z sumy **NIE** jest równy sumie pierwiastków:

  $$
  \sqrt{9 + 16} = \sqrt{25} = 5
  $$

  podczas gdy osobne pierwiastki dają zupełnie inny wynik:

  $$
  \sqrt{9} + \sqrt{16} = 3 + 4 = 7
  $$

  Rozbijać pierwiastek można **wyłącznie przy mnożeniu i dzieleniu**: $\sqrt{a \cdot b} = \sqrt{a} \cdot \sqrt{b}$ oraz $\sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}}$ (dla liczb nieujemnych, $b > 0$).
```

## Trening w stylu egzaminu ósmoklasisty

Najpierw rozgrzewka – połącz równoważne zapisy, a potem zmierz się z czterema zadaniami otwartymi w stylu E8. Zanim klikniesz „Pokaż odpowiedź”, spróbuj zapisać własne obliczenia na kartce!

```match
title: Połącz wyrażenie z jego wartością lub równoważnym zapisem
pairs:
  - { left: '$2^{-3}$', right: '$\frac{1}{8}$' }
  - { left: '$\left(\frac{2}{3}\right)^{-2}$', right: '$\frac{9}{4}$' }
  - { left: '$0{,}00045$', right: '$4{,}5 \cdot 10^{-4}$' }
  - { left: '$\sqrt{72}$', right: '$6\sqrt{2}$' }
  - { left: '$\sqrt[3]{-64}$', right: '$-4$' }
  - { left: '$(-3)^0 + 4^{-1}$', right: '$1{,}25$' }
```

```reveal
title: Zadanie 1 (E8) – Cena przed obniżką i powrót do ceny wyjściowej
prompt: 'Bluza po obniżce o $20\%$ kosztuje $144\text{ zł}$. a) Ile kosztowała bluza przed obniżką? b) O ile procent należałoby podnieść nową cenę ($144\text{ zł}$), aby bluza wróciła do ceny wyjściowej?'
hint: 'Nowa cena stanowi $80\%$ ceny wyjściowej. W podpunkcie b) sprawdź, jakim procentem kwoty $144\text{ zł}$ jest różnica cen.'
steps:
  - label: 'Podpunkt a) – Równanie na cenę wyjściową'
    text: 'Oznaczmy cenę wyjściową przez $x$. Po obniżce o $20\%$ bluza kosztuje $80\%$ tej ceny:'
    eq: '0{,}8x = 144'
    op: 'Dzielimy obie strony przez $0{,}8$'
    why: 'Dzielenie przez współczynnik przy $x$ daje pełną cenę wyjściową ($100\%$).'
  - eq: 'x = \frac{144}{0{,}8}'
    op: 'Mnożymy licznik i mianownik przez $10$, aby usunąć przecinek'
    why: 'Dzielenie przez liczbę całkowitą $8$ jest szybsze i chroni przed pomyłką.'
  - eq: 'x = \frac{1440}{8} = 180\text{ zł}'
    op: 'Przechodzimy do podpunktu b) – liczymy brakującą kwotę'
    why: 'Aby policzyć procent podwyżki, musimy znać różnicę między ceną początkową a nową.'
  - label: 'Podpunkt b) – Różnica cen'
    eq: '180\text{ zł} - 144\text{ zł} = 36\text{ zł}'
    op: 'Sprawdzamy, jakim procentem obecnej ceny ($144\text{ zł}$) jest $36\text{ zł}$'
    why: 'Bazą podwyżki jest obecna cena ($144\text{ zł}$), więc to ona trafia do mianownika.'
  - label: 'Podpunkt b) – Procent wymaganej podwyżki'
    eq: '\frac{36}{144} \cdot 100\%'
    op: 'Skracamy ułamek $\frac{36}{144}$ przez $36$'
    why: 'Ponieważ $4 \cdot 36 = 144$, ułamek upraszcza się dokładnie do $\frac{1}{4}$.'
  - eq: '\frac{1}{4} \cdot 100\% = 25\%'
result: 'Przed obniżką bluza kosztowała **$180\text{ zł}$**. Aby wrócić do tej ceny, nową cenę trzeba podnieść o **$25\%$**.'
```

```reveal
title: Zadanie 2 (E8) – Roczna lokata i podatek VAT
prompt: 'a) Pani Marta wpłaciła $8000\text{ zł}$ na roczną lokatę oprocentowaną $5\%$ w skali roku. Od naliczonych odsetek bank potrącił $19\%$ podatku. Jaką kwotę pani Marta odebrała po roku? b) Cena netto roweru wynosi $1500\text{ zł}$, a stawka podatku VAT to $23\%$. Oblicz cenę brutto tego roweru.'
hint: 'W podpunkcie a) najpierw policz $5\%$ z $8000\text{ zł}$, a potem odejmij $19\%$ od samych odsetek. W b) dodaj $23\%$ do ceny netto.'
steps:
  - label: 'Podpunkt a) – Odsetki przed opodatkowaniem'
    text: 'Obliczamy $5\%$ z wpłaconej kwoty $8000\text{ zł}$:'
    eq: '0{,}05 \cdot 8000\text{ zł} = 400\text{ zł}'
    op: 'Obliczamy $19\%$ podatku od samych odsetek ($400\text{ zł}$)'
    why: 'Podatek od zysków kapitałowych bank potrąca wyłącznie z odsetek, nie z całej lokaty.'
  - label: 'Podpunkt a) – Podatek od odsetek'
    eq: '0{,}19 \cdot 400\text{ zł} = 76\text{ zł}'
    op: 'Odejmujemy podatek od naliczonych odsetek'
    why: 'Dowiadujemy się, jaki zysk faktycznie dopisze bank do konta.'
  - label: 'Podpunkt a) – Odsetki po opodatkowaniu'
    eq: '400\text{ zł} - 76\text{ zł} = 324\text{ zł}'
    op: 'Dodajemy odsetki po podatku do wpłaconego kapitału ($8000\text{ zł}$)'
    why: 'Po roku pani Marta odbiera całą wpłaconą kwotę powiększoną o zysk po podatku.'
  - label: 'Podpunkt a) – Łączna kwota do odbioru'
    eq: '8000\text{ zł} + 324\text{ zł} = 8324\text{ zł}'
    op: 'Przechodzimy do podpunktu b) – liczymy cenę brutto ($123\%$ ceny netto)'
    why: 'Podatek VAT $23\%$ zwiększa cenę netto, więc mnożymy ją przez $1{,}23$.'
  - label: 'Podpunkt b) – Cena brutto roweru'
    eq: '1500\text{ zł} \cdot 1{,}23'
    op: 'Rozbijamy na cenę netto ($1500\text{ zł}$) oraz $23\%$ z $1500\text{ zł}$ ($345\text{ zł}$)'
    why: 'Taki podział ułatwia szybkie i pewne obliczenie bez kalkulatora.'
  - eq: '1500\text{ zł} + 345\text{ zł} = 1845\text{ zł}'
result: 'Pani Marta odebrała **$8324\text{ zł}$**, a cena brutto roweru wynosi **$1845\text{ zł}$**.'
```

```reveal
title: Zadanie 3 (E8) – Podział proporcjonalny zysku
prompt: 'Trzej wspólnicy podzielili zysk firmy w wysokości $4200\text{ zł}$ proporcjonalnie do włożonego czasu pracy w stosunku $2 : 3 : 5$. Ile złotych otrzymał każdy ze wspólników?'
hint: 'Zapisz części jako $2x$, $3x$ oraz $5x$ i przyrównaj ich sumę do $4200$.'
steps:
  - label: 'Krok 1 – Ułożenie równania'
    text: 'Oznaczmy udziały wspólników jako $2x$, $3x$ oraz $5x$. Łącznie mają one dać cały zysk:'
    eq: '2x + 3x + 5x = 4200'
    op: 'Dodajemy wyrazy podobne po lewej stronie'
    why: 'Cały zysk dzielimy łącznie na $2 + 3 + 5 = 10$ jednakowych porcji $x$.'
  - eq: '10x = 4200'
    op: 'Dzielimy obie strony przez $10$'
    why: 'Wyznaczamy wartość jednej porcji $x$.'
  - label: 'Krok 2 – Wartość jednej porcji'
    eq: 'x = 420\text{ zł}'
    op: 'Obliczamy udziały kolejnych wspólników ($2x$, $3x$, $5x$)'
    why: 'Każdy wspólnik otrzymuje tyle porcji po $420\text{ zł}$, ile wskazuje stosunek $2 : 3 : 5$.'
  - label: 'Krok 3 – Kwoty dla wspólników i sprawdzenie'
    text: 'Pierwszy wspólnik: $2 \cdot 420 = 840\text{ zł}$, drugi: $3 \cdot 420 = 1260\text{ zł}$, trzeci: $5 \cdot 420 = 2100\text{ zł}$. Sprawdzamy sumę:'
    eq: '840 + 1260 + 2100 = 4200'
    note: 'Suma udziałów zgadza się co do złotówki!'
result: 'Wspólnicy otrzymali kolejno **$840\text{ zł}$**, **$1260\text{ zł}$** oraz **$2100\text{ zł}$**.'
```

```reveal
title: Zadanie 4 (E8) – Potęgi i notacja wykładnicza
prompt: 'a) Oblicz wartość wyrażenia $\frac{8^4 \cdot 4^{-2}}{2^5}$. b) Zapisz w notacji wykładniczej wynik mnożenia $(3 \cdot 10^5) \cdot (4 \cdot 10^{-8})$.'
hint: 'W podpunkcie a) zamień $8 = 2^3$ i $4 = 2^2$, aby mieć wszędzie podstawę $2$. W b) pamiętaj, że $12$ nie spełnia warunku $1 \le a < 10$!'
steps:
  - label: 'Podpunkt a) – Sprowadzenie do wspólnej podstawy $2$'
    text: 'Zapisujemy $8 = 2^3$ i mnożymy wykładniki:'
    eq: '8^4 = (2^3)^4 = 2^{12}'
    op: 'W taki sam sposób zamieniamy $4^{-2}$ na potęgę dwójki ($4 = 2^2$)'
    why: 'Aby korzystać z praw działań na potęgach, wszystkie czynniki muszą mieć tę samą podstawę $2$.'
  - eq: '4^{-2} = (2^2)^{-2} = 2^{-4}'
    op: 'Podstawiamy zamienione potęgi do ułamka'
    why: 'Gdy wszystkie czynniki mają podstawę $2$, możemy działać na samych wykładnikach.'
  - label: 'Podpunkt a) – Obliczenie ułamka'
    eq: '\frac{2^{12} \cdot 2^{-4}}{2^5}'
    op: 'Mnożymy potęgi w liczniku – dodajemy wykładniki ($12 + (-4) = 8$)'
    why: 'Przy mnożeniu potęg o tej samej podstawie dodajemy ich wykładniki.'
  - eq: '\frac{2^8}{2^5}'
    op: 'Dzielimy potęgi – odejmujemy wykładnik mianownika ($8 - 5 = 3$)'
    why: 'Kreska ułamkowa oznacza dzielenie, więc odejmujemy wykładniki.'
  - eq: '2^3 = 8'
    op: 'Przechodzimy do podpunktu b) – grupujemy czynniki'
    why: 'Mnożymy osobno liczby stojące przed potęgami dziesiątki oraz osobno same potęgi dziesiątki.'
  - label: 'Podpunkt b) – Iloczyn w notacji wykładniczej'
    eq: '(3 \cdot 4) \cdot 10^{5 + (-8)}'
    op: 'Obliczamy $3 \cdot 4 = 12$ oraz $5 + (-8) = -3$'
    why: 'Dostajemy postać pośrednią, którą trzeba jeszcze dopasować do definicji notacji wykładniczej.'
  - eq: '12 \cdot 10^{-3}'
    op: 'Zapisujemy $12$ jako $1{,}2 \cdot 10^1$'
    why: 'W notacji wykładniczej liczba przed potęgą dziesiątki musi spełniać warunek $1 \le a < 10$.'
  - eq: '1{,}2 \cdot 10^1 \cdot 10^{-3}'
    op: 'Łączymy potęgi dziesiątki ($1 + (-3) = -2$)'
    why: 'Dodanie wykładników przy podstawie $10$ daje końcowy zapis w notacji wykładniczej.'
  - eq: '1{,}2 \cdot 10^{-2}'
result: 'a) Wartość wyrażenia wynosi **$8$**. b) Wynik w notacji wykładniczej to **$1{,}2 \cdot 10^{-2}$**.'
```

## Sprawdź się

Rozwiąż poniższy minitest złożony z 6 zadań zamkniętych w stylu egzaminu ósmoklasisty. Razem z powyższymi czterema zadaniami daje to pełną dziesiątkę pytań egzaminacyjnych z tego działu!

```quiz
title: Powtórka E8 – liczby, procenty, potęgi i pierwiastki
questions:
  - question: 'Liczba $18$ stanowi $15\%$ pewnej liczby $x$. Ile wynosi liczba $x$?'
    options:
      - text: '$120$'
        correct: true
      - text: '$2{,}7$'
        feedback: 'To byłoby $15\%$ z liczby $18$, a w zadaniu szukamy całości, której $15\%$ wynosi $18$!'
      - text: '$105$'
        feedback: 'Ułóż równanie $0{,}15x = 18$ i podziel $18$ przez $0{,}15$.'
      - text: '$150$'
        feedback: 'Sprawdź: $15\%$ ze $150$ to $22{,}5$, a nie $18$.'
    explanation: |
      Zapisujemy treść zadania jako równanie:

      $$
      0{,}15x = 18
      $$

      Dzielimy obie strony przez $0{,}15$ i usuwamy przecinek:

      $$
      x = \frac{18}{0{,}15} = \frac{1800}{15}
      $$

      $$
      x = 120
      $$
  - question: 'Gra planszowa kosztowała $200\text{ zł}$. Jej cenę najpierw podniesiono o $10\%$, a po miesiącu nową cenę obniżono o $10\%$. Ile obecnie kosztuje ta gra?'
    options:
      - text: '$198\text{ zł}$'
        correct: true
      - text: '$200\text{ zł}$'
        feedback: 'Uwaga na pułapkę! Obniżka o $10\%$ dotyczyła już wyższej ceny ($220\text{ zł}$), więc zabrała aż $22\text{ zł}$.'
      - text: '$190\text{ zł}$'
        feedback: 'Policz krok po kroku: najpierw $200 \cdot 1{,}1$, a potem wynik pomnóż przez $0{,}9$.'
      - text: '$202\text{ zł}$'
        feedback: 'Po podwyżce i obniżce o ten sam procent cena końcowa jest zawsze niższa od początkowej!'
    explanation: |
      Najpierw obliczamy cenę po podwyżce o $10\%$:

      $$
      200\text{ zł} \cdot 1{,}1 = 220\text{ zł}
      $$

      Następnie obniżamy nową cenę o $10\%$:

      $$
      220\text{ zł} \cdot 0{,}9 = 198\text{ zł}
      $$
  - question: 'Która z poniższych liczb jest NAJWIĘKSZA?'
    options:
      - text: '$\left(\frac{1}{2}\right)^{-2}$'
        correct: true
      - text: '$(-2)^{-3}$'
        feedback: '$(-2)^{-3} = -\frac{1}{8}$ – to liczba ujemna!'
      - text: '$3^{-2}$'
        feedback: '$3^{-2} = \frac{1}{9}$, czyli mniej niż $1$.'
      - text: '$5^0$'
        feedback: '$5^0 = 1$, a pierwsza odpowiedź po odwróceniu ułamka daje więcej.'
    explanation: 'Minus w wykładniku odwraca ułamek: $\left(\frac{1}{2}\right)^{-2} = 2^2 = 4$, co jest większe od $-\frac{1}{8}$, $\frac{1}{9}$ oraz $1$.'
  - question: 'Średnica pewnego wirusa wynosi $0{,}00000012\text{ m}$. Jak zapisać tę wielkość w notacji wykładniczej?'
    options:
      - text: '$1{,}2 \cdot 10^{-7}\text{ m}$'
        correct: true
      - text: '$1{,}2 \cdot 10^{-6}\text{ m}$'
        feedback: 'Policz uważnie, o ile miejsc przesuwasz przecinek, aby z $0{,}00000012$ otrzymać $1{,}2$: jest sześć zer po przecinku plus cyfra $1$, czyli $7$ miejsc!'
      - text: '$12 \cdot 10^{-8}\text{ m}$'
        feedback: 'Wartość liczbowa jest taka sama, ale liczba $12$ nie spełnia warunku notacji wykładniczej ($1 \le a < 10$)!'
      - text: '$1{,}2 \cdot 10^{7}\text{ m}$'
        feedback: 'Dodatni wykładnik oznacza ogromną liczbę ($12\,000\,000\text{ m}$), a nie mikroskopijną!'
    explanation: 'Przesuwamy przecinek o $7$ miejsc w prawo, otrzymując $1{,}2 \cdot 10^{-7}\text{ m}$.'
  - question: 'Pomiędzy jakimi dwiema kolejnymi liczbami całkowitymi leży liczba $\sqrt{50} + 2$?'
    options:
      - text: 'Między $9$ a $10$'
        correct: true
      - text: 'Między $7$ a $8$'
        feedback: 'Między $7$ a $8$ leży samo $\sqrt{50}$, ale trzeba jeszcze dodać $2$!'
      - text: 'Między $8$ a $9$'
        feedback: 'Sprawdź kwadraty: $7^2 = 49 < 50 < 64 = 8^2$, więc $\sqrt{50} > 7$.'
      - text: 'Między $26$ a $27$'
        feedback: 'Pierwiastek kwadratowy z $50$ to NIE połowa liczby $50$!'
    explanation: |
      Porównujemy liczbę $50$ z sąsiednimi kwadratami liczb całkowitych:

      $$
      49 < 50 < 64
      $$

      Wyciągamy pierwiastki:

      $$
      7 < \sqrt{50} < 8
      $$

      Dodajemy $2$ do wszystkich części nierówności:

      $$
      9 < \sqrt{50} + 2 < 10
      $$
  - question: 'Wartość wyrażenia $\sqrt{50} - \sqrt{18} + \sqrt{8}$ jest równa:'
    options:
      - text: '$4\sqrt{2}$'
        correct: true
      - text: '$\sqrt{40}$'
        feedback: 'Nie wolno dodawać ani odejmować liczb stojących pod różnymi pierwiastkami!'
      - text: '$2\sqrt{2}$'
        feedback: 'Wyłącz czynniki jeszcze raz: $\sqrt{50} = 5\sqrt{2}$, $\sqrt{18} = 3\sqrt{2}$, $\sqrt{8} = 2\sqrt{2}$. Teraz policz $5 - 3 + 2$.'
      - text: '$10\sqrt{2}$'
        feedback: 'Zwróć uwagę na znak minus przed $\sqrt{18}$!'
    explanation: |
      Wyłączamy czynniki przed znak pierwiastka ($\sqrt{50} = 5\sqrt{2}$, $\sqrt{18} = 3\sqrt{2}$, $\sqrt{8} = 2\sqrt{2}$):

      $$
      5\sqrt{2} - 3\sqrt{2} + 2\sqrt{2}
      $$

      Łączymy wyrazy z tym samym pierwiastkiem $\sqrt{2}$:

      $$
      (5 - 3 + 2)\sqrt{2} = 4\sqrt{2}
      $$
```

## Podsumowanie

- **Procent zawsze dotyczy konkretnej całości:** kolejna zmiana procentowa liczy się od nowej kwoty, a ceny sprzed zmiany szukamy przez dzielenie (albo równanie).
- **W podziale proporcjonalnym** zapisuj części z literą $x$ (np. $2x,\ 3x,\ 5x$) – to błyskawiczny i bezbłędny schemat.
- **Minus w wykładniku** odwraca podstawę potęgi, ale sam z siebie nie robi z liczby dodatniej liczby ujemnej ($2^{-3} = \frac{1}{8} > 0$).
- **W notacji wykładniczej** $a \cdot 10^k$ zawsze pilnuj warunku $1 \le a < 10$.
- **Pierwiastki** upraszczamy, szukając pod pierwiastkiem największych kwadratów ($4, 9, 16, 25, 36, 49, \dots$) albo sześcianów ($8, 27, 64, 125, \dots$), a szacujemy przez porównanie z sąsiednimi kwadratami.
