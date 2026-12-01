---
title: "Powtórka przed egzaminem: liczby, procenty, potęgi i pierwiastki"
requirements: ["kl7-8.V.2", "kl7-8.V.3", "kl7-8.V.4", "kl7-8.V.5", "kl7-8.VII.3", "kl7-8.I.2", "kl7-8.I.3", "kl7-8.I.4", "kl7-8.I.5", "kl7-8.II.4", "kl7-8.II.5"]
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
task: '1000\text{ zł} \cdot 0{,}8 \cdot 1{,}2'
idea: 'Obniżka o $20\%$ zostawia $80\%$ ceny, czyli mnoży cenę przez $0{,}8$. Podwyżka o $20\%$ daje $120\%$ ceny, czyli mnożenie przez $1{,}2$. Każdą zmianę liczymy od ceny, która obowiązuje w danej chwili.'
steps:
  - eq: '1000\text{ zł} \cdot 0{,}8 = 800\text{ zł}'
    op: 'Podnosimy nową cenę o $20\%$: mnożymy przez $1{,}2$'
    why: 'Wiosenna podwyżka liczy się od ceny po obniżce, $800\text{ zł}$, a nie od początkowych $1000\text{ zł}$. $20\%$ z $800\text{ zł}$ to tylko $160\text{ zł}$ – mniej niż $200\text{ zł}$, które zabrała obniżka.'
  - eq: '800\text{ zł} \cdot 1{,}2 = 960\text{ zł}'
final: '1000\text{ zł} \cdot 0{,}8 \cdot 1{,}2 = 960\text{ zł}'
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
parts:
  - label: 'a) Cena przed obniżką'
    task: '0{,}8x = 144'
    idea: 'Oznaczamy cenę wyjściową przez $x$. Obniżka o $20\%$ zostawia $80\%$ ceny, czyli $0{,}8x$ – i to jest $144\text{ zł}$. Nie liczymy $20\%$ ze $144\text{ zł}$: obniżkę liczono od ceny wyjściowej, a nie od nowej.'
    steps:
      - eq: '0{,}8x = 144'
        op: 'Dzielimy obie strony przez $0{,}8$'
        why: '$0{,}8$ razy $x$ daje $144$, więc $x$ to $144$ podzielone przez $0{,}8$. Dzielenie obu stron przez tę samą liczbę zachowuje równość.'
      - eq: 'x = \frac{144}{0{,}8}'
        op: 'Mnożymy licznik i mianownik przez $10$'
        why: 'Ułamek się nie zmienia, a znika przecinek – dzielimy przez liczbę naturalną $8$.'
      - eq: 'x = \frac{1440}{8} = 180\text{ zł}'
    final: 'x = 180\text{ zł}'
  - label: 'b) Podwyżka do ceny wyjściowej'
    task: '\frac{180 - 144}{144} \cdot 100\%'
    idea: 'Podwyżka liczy się od obecnej ceny, $144\text{ zł}$ – to ona jest całością ($100\%$) i trafia do mianownika. Sprawdzamy, jakim procentem $144\text{ zł}$ jest brakująca różnica cen.'
    steps:
      - eq: '180\text{ zł} - 144\text{ zł} = 36\text{ zł}'
        op: 'Liczymy, jaką częścią $144\text{ zł}$ jest $36\text{ zł}$'
        why: '„Jakim procentem liczby $b$ jest liczba $a$” to ułamek $\frac{a}{b}$ zamieniony na procenty, czyli pomnożony przez $100\%$.'
      - eq: '\frac{36}{144} \cdot 100\%'
        op: 'Skracamy ułamek przez $36$'
        why: '$4 \cdot 36 = 144$, więc po podzieleniu licznika i mianownika przez $36$ zostaje $\frac{1}{4}$.'
      - eq: '\frac{1}{4} \cdot 100\% = 25\%'
    final: '\text{podwyżka o } 25\%'
result: 'Przed obniżką bluza kosztowała **$180\text{ zł}$**. Aby wrócić do tej ceny, nową cenę trzeba podnieść o **$25\%$**.'
```

```reveal
title: Zadanie 2 (E8) – Roczna lokata i podatek VAT
prompt: 'a) Pani Marta wpłaciła $8000\text{ zł}$ na roczną lokatę oprocentowaną $5\%$ w skali roku. Od naliczonych odsetek bank potrącił $19\%$ podatku. Jaką kwotę pani Marta odebrała po roku? b) Cena netto roweru wynosi $1500\text{ zł}$, a stawka podatku VAT to $23\%$. Oblicz cenę brutto tego roweru.'
hint: 'W podpunkcie a) najpierw policz $5\%$ z $8000\text{ zł}$, a potem odejmij $19\%$ od samych odsetek. W b) dodaj $23\%$ do ceny netto.'
idea: 'Procent to setne części: $5\% = 0{,}05$, $19\% = 0{,}19$, $23\% = 0{,}23$. Procent z kwoty to ta kwota pomnożona przez odpowiedni ułamek dziesiętny.'
parts:
  - label: 'a) Kwota z lokaty po roku'
    task: '8000\text{ zł} + \text{odsetki} - \text{podatek}'
    idea: 'Oprocentowanie $5\%$ w skali roku znaczy, że po roku bank dopisuje $5\%$ wpłaconej kwoty – to odsetki. Podatek $19\%$ liczy się tylko od odsetek (od zysku), a wpłacone pieniądze wracają w całości.'
    steps:
      - eq: '0{,}05 \cdot 8000\text{ zł} = 400\text{ zł}'
        op: 'Liczymy $19\%$ podatku od odsetek'
        why: 'Podatek od zysku bank potrąca wyłącznie z odsetek, więc $19\%$ liczymy od $400\text{ zł}$, a nie od $8000\text{ zł}$.'
      - eq: '0{,}19 \cdot 400\text{ zł} = 76\text{ zł}'
        op: 'Odejmujemy podatek od odsetek'
      - eq: '400\text{ zł} - 76\text{ zł} = 324\text{ zł}'
        op: 'Dodajemy zysk po podatku do wpłaconej kwoty'
        why: 'Po roku pani Marta odbiera całą wpłatę i dopisany zysk.'
    final: '8000\text{ zł} + 324\text{ zł} = 8324\text{ zł}'
  - label: 'b) Cena brutto roweru'
    task: '1500\text{ zł} \cdot 1{,}23'
    idea: 'Cena brutto to cena netto ($100\%$) i doliczony podatek VAT ($23\%$) – razem $123\%$ ceny netto, czyli mnożenie przez $1{,}23$. W pamięci łatwiej osobno: cena netto plus $23\%$ z niej.'
    steps:
      - eq: '1500\text{ zł} \cdot 1{,}23'
        op: 'Rozbijamy: $1500\text{ zł}$ i $23\%$ z $1500\text{ zł}$, czyli $345\text{ zł}$'
        why: 'Mnożenie jest rozdzielne względem dodawania: $1500 \cdot 1{,}23 = 1500 \cdot 1 + 1500 \cdot 0{,}23$. A $1\%$ z $1500$ to $15$, więc $23\%$ to $23 \cdot 15 = 345$.'
      - eq: '1500\text{ zł} + 345\text{ zł} = 1845\text{ zł}'
    final: '1500\text{ zł} \cdot 1{,}23 = 1845\text{ zł}'
result: 'Pani Marta odebrała **$8324\text{ zł}$**, a cena brutto roweru wynosi **$1845\text{ zł}$**.'
```

```reveal
title: Zadanie 3 (E8) – Podział proporcjonalny zysku
prompt: 'Trzej wspólnicy podzielili zysk firmy w wysokości $4200\text{ zł}$ proporcjonalnie do włożonego czasu pracy w stosunku $2 : 3 : 5$. Ile złotych otrzymał każdy ze wspólników?'
hint: 'Zapisz części jako $2x$, $3x$ oraz $5x$ i przyrównaj ich sumę do $4200$.'
idea: 'Stosunek $2 : 3 : 5$ znaczy, że zysk dzielimy na jednakowe porcje $x$: pierwszy wspólnik dostaje $2$ porcje, drugi $3$, trzeci $5$. Wszystkie porcje razem dają cały zysk – stąd równanie.'
steps:
  - eq: '2x + 3x + 5x = 4200'
    op: 'Dodajemy wyrazy podobne'
    why: 'Wszystkich porcji jest $2 + 3 + 5 = 10$.'
  - eq: '10x = 4200'
    op: 'Dzielimy obie strony przez $10$'
    why: 'Dziesięć jednakowych porcji to razem $4200\text{ zł}$, więc jedna porcja jest dziesięć razy mniejsza.'
  - eq: 'x = 420\text{ zł}'
    op: 'Mnożymy porcję przez liczbę porcji każdego wspólnika'
    why: 'Każdy dostaje tyle porcji po $420\text{ zł}$, ile wskazuje jego liczba w stosunku $2 : 3 : 5$.'
  - eq: '2 \cdot 420 = 840, \quad 3 \cdot 420 = 1260, \quad 5 \cdot 420 = 2100'
  - label: 'Sprawdzenie'
    eq: '840 + 1260 + 2100 = 4200'
    note: 'Suma udziałów zgadza się co do złotówki!'
final: '840\text{ zł}, \quad 1260\text{ zł}, \quad 2100\text{ zł}'
result: 'Wspólnicy otrzymali kolejno **$840\text{ zł}$**, **$1260\text{ zł}$** oraz **$2100\text{ zł}$**.'
```

```reveal
title: Zadanie 4 (E8) – Potęgi i notacja wykładnicza
prompt: 'a) Oblicz wartość wyrażenia $\frac{8^4 \cdot 4^{-2}}{2^5}$. b) Zapisz w notacji wykładniczej wynik mnożenia $(3 \cdot 10^5) \cdot (4 \cdot 10^{-8})$.'
hint: 'W podpunkcie a) zamień $8 = 2^3$ i $4 = 2^2$, aby mieć wszędzie podstawę $2$. W b) pamiętaj, że $12$ nie spełnia warunku $1 \le a < 10$!'
parts:
  - label: 'a) Wartość wyrażenia'
    task: '\frac{8^4 \cdot 4^{-2}}{2^5}'
    idea: 'Prawa działań na potęgach działają tylko dla potęg o tej samej podstawie. Zapisujemy więc $8 = 2^3$ i $4 = 2^2$; potem przy mnożeniu potęg dodajemy wykładniki, a przy dzieleniu – odejmujemy.'
    steps:
      - eq: '\frac{8^4 \cdot 4^{-2}}{2^5}'
        op: 'Zamieniamy $8 = 2^3$ i $4 = 2^2$'
      - eq: '\frac{(2^3)^4 \cdot (2^2)^{-2}}{2^5}'
        op: 'Potęga potęgi – mnożymy wykładniki'
        why: '$(2^3)^4$ to $2^3 \cdot 2^3 \cdot 2^3 \cdot 2^3$, czyli razem $3 \cdot 4 = 12$ dwójek: $2^{12}$. Tak samo $(2^2)^{-2} = 2^{2 \cdot (-2)} = 2^{-4}$.'
      - eq: '\frac{2^{12} \cdot 2^{-4}}{2^5}'
        op: 'Mnożymy potęgi w liczniku – dodajemy wykładniki: $12 + (-4) = 8$'
        why: '$2^{-4} = \frac{1}{2^4}$, więc mnożenie przez $2^{-4}$ to dzielenie przez cztery dwójki. Z dwunastu dwójek zostaje osiem.'
      - eq: '\frac{2^8}{2^5}'
        op: 'Dzielimy potęgi – odejmujemy wykładniki: $8 - 5 = 3$'
        why: 'Pięć dwójek z mianownika skraca się z pięcioma z ośmiu dwójek w liczniku – zostają trzy.'
      - eq: '2^3 = 8'
    final: '\frac{8^4 \cdot 4^{-2}}{2^5} = 8'
  - label: 'b) Notacja wykładnicza'
    task: '(3 \cdot 10^5) \cdot (4 \cdot 10^{-8})'
    idea: 'Notacja wykładnicza to zapis $a \cdot 10^k$, gdzie $1 \le a < 10$. Mnożymy osobno liczby i osobno potęgi dziesiątki, a na koniec poprawiamy $a$, jeśli wyszło poza ten przedział.'
    steps:
      - eq: '(3 \cdot 10^5) \cdot (4 \cdot 10^{-8})'
        op: 'Grupujemy liczby z liczbami, potęgi z potęgami'
        why: 'Mnożenie jest przemienne i łączne – czynniki wolno przestawiać i grupować dowolnie.'
      - eq: '(3 \cdot 4) \cdot (10^5 \cdot 10^{-8})'
        op: 'Mnożymy potęgi dziesiątki – dodajemy wykładniki'
        why: 'Przy mnożeniu potęg o tej samej podstawie liczymy, ile razy razem występuje ta podstawa – wykładniki się dodają.'
      - eq: '(3 \cdot 4) \cdot 10^{5 + (-8)}'
        op: 'Liczymy: $3 \cdot 4 = 12$ oraz $5 + (-8) = -3$'
      - eq: '12 \cdot 10^{-3}'
        op: 'Zapisujemy $12 = 1{,}2 \cdot 10^1$'
        why: 'Liczba $12$ nie spełnia warunku $1 \le a < 10$. Przesunięcie przecinka o jedno miejsce w lewo zmniejsza ją $10$ razy, więc mnożymy przez $10^1$, żeby wartość się nie zmieniła.'
      - eq: '1{,}2 \cdot 10^1 \cdot 10^{-3}'
        op: 'Łączymy potęgi dziesiątki: $1 + (-3) = -2$'
      - eq: '1{,}2 \cdot 10^{-2}'
    final: '(3 \cdot 10^5) \cdot (4 \cdot 10^{-8}) = 1{,}2 \cdot 10^{-2}'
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
