---
title: 'Obliczanie procentu danej wielkości'
requirements: ["kl4-6.1.34", "kl4-6.2.13"]
minutes: 45
status: szkic
goals:
  - obliczysz w pamięci 10%, 5%, 1%, 25% i 50% z dowolnej kwoty lub miary,
  - zbudujesz trudniejsze procenty (np. 15%, 30%, 75%, 12%) z prostych „klocków procentowych”,
  - obliczysz procent danej liczby przez zamianę procentu na ułamek i mnożenie,
  - policzysz rabat, nową cenę po obniżce i porównasz opłacalność promocji w sklepie.
keywords: [procent liczby, rabat, obniżka, promocja, metoda klocków, ułamek liczby, budżet]
---

## Wyprzedaż w sklepie sportowym

Kacper od dawna odkładał na nowe rolki, które kosztują **240 zł**. W sobotę przed wejściem do sklepu zobaczył tablicę: **„Wszystkie rolki −15%”**.

Ile dokładnie wynosi zniżka i ile Kacper zapłaci przy kasie? Może się wydawać, że $15\%$ to niewygodna liczba, bo $100$ nie dzieli się bez reszty przez $15$. A jednak da się to policzyć w głowie w kilka sekund – i to bez żadnych skomplikowanych wzorów!

## Metoda klocków: jak zbudować 15% z 10% i 5%?

Sekret szybkiego liczenia procentów polega na rozłożeniu trudniejszego procentu na proste **klocki**, które potrafisz policzyć w ułamku sekundy: $10\%$, $5\%$, $1\%$, $25\%$ albo $50\%$.

Zobacz, jak Kacper składa $15\%$ z dwóch kawałków: **$10\% + 5\%$**!

```scene
model: matematyka/klocki-rabatu
title: Cena z klocków po 10%
caption: Ustaw cenę i procent. Wybrane klocki świecą od prawego końca paska, a przełącznik odcina je jako rabat.
height: 440
controls:
  - { id: cena, label: Cena, type: slider, min: 10, max: 400, step: 10, value: 240, unit: zł }
  - { id: p, label: Procent, type: slider, min: 0, max: 100, step: 1, value: 15, unit: "%" }
  - { id: rabat, label: Odetnij rabat, type: toggle, value: false }
steps:
  - title: Cena to 10 klocków
    text: 'Rolki kosztują $240\text{ zł}$ – to cały pasek, czyli $100\%$. Tniemy go na $10$ równych klocków: każdy to $10\%$, czyli $240 : 10 = 24\text{ zł}$.'
    focus: pasek
    state: { cena: 240, p: 0, rabat: false }
  - title: 10% to jeden klocek
    text: 'Bierzemy jeden klocek: $10\%\text{ z } 240\text{ zł} = 24\text{ zł}$.'
    focus: klocek-10
    state: { cena: 240, p: 10, rabat: false }
  - title: 5% to pół klocka
    text: 'Pod paskiem ten sam klocek w powiększeniu. Jego połowa to $5\%$: $24 : 2 = 12\text{ zł}$. Razem $15\% = 24 + 12 = 36\text{ zł}$.'
    focus: lupa
    state: { cena: 240, p: 15, rabat: false }
  - title: Odcinamy rabat
    text: 'Odcięte klocki ($36\text{ zł}$) to rabat. Na pasku zostaje $240 - 36 = 204\text{ zł}$, czyli $85\%$ ceny.'
    focus: zostaje
    state: { cena: 240, p: 15, rabat: true }
  - title: 35% z 80 zł
    text: 'Klocek ma teraz $8\text{ zł}$. Trzy klocki i połówka: $35\% = 3 \cdot 10\% + 5\%$, więc $3 \cdot 8 + 4 = 28\text{ zł}$.'
    focus: rachunek
    state: { cena: 80, p: 35, rabat: false }
  - title: 1% to cienki pasek
    text: '$12\%$ z $200\text{ zł}$: jeden klocek ($20\text{ zł}$) i dwa cienkie paski po $1\%$ ($2\text{ zł}$). Razem $20 + 2 \cdot 2 = 24\text{ zł}$.'
    focus: klocek-1
    state: { cena: 200, p: 12, rabat: false }
parts:
  - id: pasek
    name: Cena = 100%
    text: 'Cały pasek to cała cena, czyli $100\%$. Jest pocięty na $10$ równych klocków po $10\%$.'
  - id: klocek-10
    name: Klocki 10%
    text: 'Jeden klocek to $10\%$, czyli jedna dziesiąta ceny: dzielimy cenę przez $10$.'
  - id: klocek-5
    name: Klocek 5%
    text: '$5\%$ to połowa klocka $10\%$: wartość klocka dzielimy przez $2$.'
  - id: klocek-1
    name: Klocki 1%
    text: '$1\%$ to dziesiąta część klocka $10\%$, czyli cena podzielona przez $100$.'
  - id: lupa
    name: Klocek w powiększeniu
    text: 'Jeden klocek $10\%$ pocięty na pół (dwa razy po $5\%$) i na dziesięć cienkich pasków (po $1\%$).'
  - id: rachunek
    name: Rachunek
    text: 'Procent rozłożony na klocki i ten sam rozkład w złotówkach. Kolory klocków i liczb się zgadzają.'
  - id: rabat
    name: Rabat
    text: 'Odcięte klocki to **rabat** – kwota, o którą spada cena.'
  - id: zostaje
    name: Cena po obniżce
    text: 'To, co zostało na pasku, płacisz przy kasie: cena minus rabat.'
```

```steps
title: Ile kosztują rolki za 240 zł po rabacie 15%?
steps:
  - icon: '🧱'
    title: 'Klocek 1: oblicz 10%'
    text: 'Dziesięć procent to jedna dziesiąta całości, więc dzielimy przez $10$: $10\%\text{ z } 240\text{ zł} = 240 : 10 = 24\text{ zł}$.'
  - icon: '✂️'
    title: 'Klocek 2: z 10% zrób 5%'
    text: 'Skoro $5\%$ to dokładnie **połowa** z $10\%$, dzielimy wynik na pół: $5\%\text{ z } 240\text{ zł} = 24 : 2 = 12\text{ zł}$.'
  - icon: '➕'
    title: 'Złóż 15% z obu klocków'
    text: 'Dodajemy oba kawałki: $15\%\text{ z } 240\text{ zł} = 24\text{ zł} + 12\text{ zł} = 36\text{ zł}$. Tyle wynosi sam **rabat** (obniżka).'
  - icon: '💳'
    title: 'Oblicz cenę po obniżce'
    text: 'Odejmujemy rabat od starej ceny: $240\text{ zł} - 36\text{ zł} = 204\text{ zł}$. Kacper zapłaci przy kasie dokładnie **204 zł**!'
done: Rabat policzony w pamięci!
```

Sprawdź, jak łatwo metodą klocków policzyć niemal każdy procent spotykany na co dzień:

| jaki procent liczysz | jak go złożyć z prostych klocków | przykład: z liczby $200$ |
|---|---|---|
| $20\%$ | $2 \cdot 10\%$ (albo podziel przez $5$) | $2 \cdot 20 = 40$ |
| $30\%$ | $3 \cdot 10\%$ | $3 \cdot 20 = 60$ |
| $15\%$ | $10\% + 5\%$ | $20 + 10 = 30$ |
| $75\%$ | $50\% + 25\%$ (albo $100\% - 25\%$) | $100 + 50 = 150$ |
| $12\%$ | $10\% + 2 \cdot 1\%$ | $20 + 2 \cdot 2 = 24$ |
| $90\%$ | $100\% - 10\%$ | $200 - 20 = 180$ |

```callout
kind: wskazowka
title: Pięć klocków, które otwierają każde zadanie z procentami
text: |-
  Z dowolnej liczby policzysz od ręki:
  - **$50\%$** – podziel przez $2$,
  - **$25\%$** – podziel przez $4$ (lub dwa razy przez $2$),
  - **$10\%$** – podziel przez $10$ (przesuń przecinek o $1$ miejsce w lewo),
  - **$5\%$** – weź połowę z $10\%$,
  - **$1\%$** – podziel przez $100$ (przesuń przecinek o $2$ miejsca w lewo).
```

## Drugi sposób: zamiana procentu na ułamek i mnożenie

A co zrobić, gdy procent jest nietypowy – na przykład **18% z 50 kg** albo **35% z 80 zł**? Wtedy zawsze działa uniwersalna metoda z lekcji o ułamku danej liczby: **zamień procent na ułamek zwykły lub dziesiętny i pomnóż przez daną wielkość!**

Zobaczmy oba przykłady:

1. **Oblicz $18\%$ z $50\text{ kg}$:**
   $$18\%\text{ z } 50\text{ kg} = \frac{18}{100} \cdot 50 = \frac{18}{2} = 9\text{ kg}$$
   (Po skróceniu $50$ i $100$ przez $50$ rachunek staje się banalny!)

2. **Oblicz $35\%$ z $80\text{ zł}$:**
   Możesz zapisać $35\% = 0{,}35$ i pomnożyć:
   $$0{,}35 \cdot 80 = 28\text{ zł}$$
   Sprawdźmy metodą klocków, czy wynik jest taki sam: $10\%$ z $80\text{ zł}$ to $8\text{ zł}$, więc $30\%$ to $24\text{ zł}$, a $5\%$ to $4\text{ zł}$. Razem: $24 + 4 = 28\text{ zł}$. Zgadza się co do złotówki!

```callout
kind: zapamietaj
title: Procent liczby to ułamek tej liczby
text: 'Aby obliczyć $p\%$ danej liczby, można zamienić procent na ułamek $\frac{p}{100}$ (lub ułamek dziesiętny) i pomnożyć przez tę liczbę. Gdy liczby są okrągłe, często jeszcze szybciej działa metoda klocków ($10\%$, $5\%$, $1\%$, $25\%$, $50\%$).'
```

## Rabaty, promocje i budżet – nie daj się złapać w pułapkę!

W sklepach często widzisz napisy typu **„Rabat 20%”**, **„−30% na drugą rzecz”** albo **„Obniżka o 25%”**. Tu kryje się najczęstsza pomyłka, na którą warto uważać.

```scene
model: matematyka/klocki-rabatu
title: Rabat – odetnij klocki, zostaje cena po obniżce
caption: Włącz „Odetnij rabat” i obserwuj, ile zostaje na pasku. Rabat to odcięte klocki, cena po obniżce – to, co zostało.
height: 440
controls:
  - { id: cena, label: Cena, type: slider, min: 10, max: 400, step: 10, value: 150, unit: zł }
  - { id: p, label: Procent, type: slider, min: 0, max: 100, step: 1, value: 20, unit: "%" }
  - { id: rabat, label: Odetnij rabat, type: toggle, value: true }
steps:
  - title: Bluza za 150 zł, rabat 20%
    text: 'Klocek to $15\text{ zł}$, dwa klocki to $30\text{ zł}$ – tyle wynosi **rabat**.'
    focus: rabat
    state: { cena: 150, p: 20, rabat: true }
  - title: Płacisz to, co zostało
    text: 'Na pasku zostało $8$ klocków: $150 - 30 = 120\text{ zł}$, czyli $80\%$ ceny, a nie $20\%$!'
    focus: zostaje
    state: { cena: 150, p: 20, rabat: true }
  - title: Plecak Leny
    text: 'Plecak za $160\text{ zł}$, rabat $20\%$: dwa klocki po $16\text{ zł}$ to $32\text{ zł}$. Zostaje $128\text{ zł}$ – taniej niż $130\text{ zł}$ po rabacie $-30\text{ zł}$.'
    focus: rachunek
    state: { cena: 160, p: 20, rabat: true }
  - title: Twoja kolej
    text: 'Kurtka kosztuje $300\text{ zł}$, rabat wynosi $35\%$. Policz w pamięci obniżkę i nową cenę, a potem ustaw suwak procentu i sprawdź.'
    state: { cena: 300, p: 0, rabat: true }
parts:
  - id: pasek
    name: Cena = 100%
    text: 'Cały pasek to cała cena, czyli $100\%$. Jest pocięty na $10$ równych klocków po $10\%$.'
  - id: klocek-10
    name: Klocki 10%
    text: 'Jeden klocek to $10\%$, czyli jedna dziesiąta ceny: dzielimy cenę przez $10$.'
  - id: klocek-5
    name: Klocek 5%
    text: '$5\%$ to połowa klocka $10\%$: wartość klocka dzielimy przez $2$.'
  - id: klocek-1
    name: Klocki 1%
    text: '$1\%$ to dziesiąta część klocka $10\%$, czyli cena podzielona przez $100$.'
  - id: lupa
    name: Klocek w powiększeniu
    text: 'Jeden klocek $10\%$ pocięty na pół (dwa razy po $5\%$) i na dziesięć cienkich pasków (po $1\%$).'
  - id: rachunek
    name: Rachunek
    text: 'Procent rozłożony na klocki i ten sam rozkład w złotówkach. Kolory klocków i liczb się zgadzają.'
  - id: rabat
    name: Rabat
    text: 'Odcięte klocki to **rabat** – kwota, o którą spada cena.'
  - id: zostaje
    name: Cena po obniżce
    text: 'To, co zostało na pasku, płacisz przy kasie: cena minus rabat.'
```

```callout
kind: uwaga
title: Rabat 20% NIE znaczy, że płacisz 20% ceny!
text: |-
  Jeśli bluza kosztuje $150\text{ zł}$, a rabat wynosi $20\%$, to:
  - **$20\%$ ze $150\text{ zł} = 30\text{ zł}$** – to jest kwota, o którą cena **spada**,
  - nowa cena po rabacie to $150 - 30 = 120\text{ zł}$ (czyli płacisz $100\% - 20\% = 80\%$ pierwotnej ceny!).

  Zawsze czytaj uważnie pytanie: czy chodzi o samą **wysokość obniżki**, czy o **cenę po obniżce**?
```

### Która promocja bardziej się opłaca?

Lena chce kupić plecak turystyczny w cenie **160 zł**. W dwóch sklepach internetowych trafiła na różne promocje:
- **Sklep A:** rabat kwotowy **−30 zł**.
- **Sklep B:** rabat procentowy **−20%**.

Która oferta jest korzystniejsza? Policzmy rabat w sklepie B metodą klocków:
- $10\%$ ze $160\text{ zł}$ to $16\text{ zł}$,
- więc $20\%$ ze $160\text{ zł}$ to $2 \cdot 16 = 32\text{ zł}$.

W sklepie B rabat wynosi **$32\text{ zł}$** (cena końcowa: $160 - 32 = 128\text{ zł}$), a w sklepie A tylko **$30\text{ zł}$** (cena końcowa: $130\text{ zł}$). Promocja procentowa w sklepie B pozwala zaoszczędzić o **2 zł więcej**!

## Poćwicz w praktyce

```match
title: Połącz obliczenie z poprawnym wynikiem
pairs:
  - { left: '$10\%$ z $350\text{ zł}$', right: '$35\text{ zł}$' }
  - { left: '$25\%$ z $80\text{ km}$', right: '$20\text{ km}$' }
  - { left: '$15\%$ z $200\text{ zł}$', right: '$30\text{ zł}$' }
  - { left: '$5\%$ ze $120\text{ g}$', right: '$6\text{ g}$' }
  - { left: '$30\%$ z $60\text{ min}$', right: '$18\text{ min}$' }
  - { left: '$1\%$ z $450\text{ zł}$', right: '$4{,}50\text{ zł}$' }
```

```reveal
title: Zadanie 1 – słuchawki na wyprzedaży
prompt: 'Słuchawki bezprzewodowe kosztowały 180 zł. W weekendowej promocji przeceniono je o 15%. Ile złotych wynosi obniżka, a ile kosztują słuchawki po obniżce?'
hint: 'Rozbij 15% na 10% + 5%. Ile to 10% ze 180 zł? A ile wynosi połowa tego wyniku?'
answer: |-
  Liczymy rabat metodą klocków:
  - $10\%$ ze $180\text{ zł} = 18\text{ zł}$,
  - $5\%$ ze $180\text{ zł} = 18 : 2 = 9\text{ zł}$,
  - $15\%$ ze $180\text{ zł} = 18 + 9 = 27\text{ zł}$ (tyle wynosi obniżka).

  Cena po obniżce: $180 - 27 = 153\text{ zł}$.
```

```reveal
title: Zadanie 2 – porównaj dwie promocje na grę planszową
prompt: 'Ulubiona gra planszowa Igora kosztuje 120 zł. Sklep „Kostka” daje kupon na 25 zł zniżki, a sklep „Plansza” obniża cenę o 20%. W którym sklepie gra wyjdzie taniej i o ile złotych?'
hint: 'Oblicz $20\%$ ze $120\text{ zł}$ (np. jako $2 \cdot 10\%$) i porównaj z kwotą $25\text{ zł}$.'
answer: |-
  - Sklep „Kostka”: rabat wynosi $25\text{ zł}$, więc cena gry to $120 - 25 = 95\text{ zł}$.
  - Sklep „Plansza”: $10\%$ ze $120\text{ zł} = 12\text{ zł}$, więc $20\%$ to $2 \cdot 12 = 24\text{ zł}$. Cena gry to $120 - 24 = 96\text{ zł}$.

  W sklepie „Kostka” gra jest tańsza o **$1\text{ zł}$**.
```

```reveal
title: Zadanie 3 – etykieta czekolady i oszczędności Leny
prompt: 'a) Tabliczka gorzkiej czekolady waży 200 g i zawiera 70% kakao. Ile gramów kakao jest w całej tabliczce, a ile gramów stanowią pozostałe składniki? b) Lena dostaje 80 zł miesięcznego kieszonkowego i postanowiła odkładać 25% tej kwoty. Ile zaoszczędzi przez 4 miesiące?'
hint: 'W punkcie a) policz $10\%$ z $200\text{ g}$, a potem pomnóż przez $7$. W punkcie b) pamiętaj, że $25\%$ to ćwierć.'
answer: |-
  - a) $10\%$ z $200\text{ g} = 20\text{ g}$, więc $70\% = 7 \cdot 20 = 140\text{ g}$ kakao. Pozostałe składniki ważą $200 - 140 = 60\text{ g}$ (czyli $30\%$ tabliczki).
  - b) Co miesiąc Lena odkłada $25\%$ z $80\text{ zł} = 80 : 4 = 20\text{ zł}$. Przez $4$ miesiące uzbiera $4 \cdot 20 = 80\text{ zł}$.
```

## Sprawdź się

```quiz
title: Obliczanie procentu danej wielkości
questions:
  - question: 'Ile wynosi $15\%$ z $400\text{ zł}$?'
    options:
      - text: '$60\text{ zł}$'
        correct: true
      - text: '$40\text{ zł}$'
        feedback: '$40\text{ zł}$ to $10\%$ z $400\text{ zł}$. Trzeba jeszcze dodać $5\%$, czyli połowę z $40\text{ zł}$!'
      - text: '$15\text{ zł}$'
      - text: '$600\text{ zł}$'
    explanation: '$10\%$ z $400\text{ zł}$ to $40\text{ zł}$, a $5\%$ to $20\text{ zł}$. Razem $15\% = 40 + 20 = 60\text{ zł}$.'
  - question: 'Piłka do koszykówki kosztuje $90\text{ zł}$, ale jest przeceniona o $10\%$. Ile zapłacisz za piłkę przy kasie?'
    options:
      - text: '$81\text{ zł}$'
        correct: true
      - text: '$9\text{ zł}$'
        feedback: '$9\text{ zł}$ to wysokość samej obniżki! Żeby poznać nową cenę, odejmij rabat od $90\text{ zł}$.'
      - text: '$80\text{ zł}$'
        feedback: 'Obniżka wynosi $10\%$ (jedna dziesiąta), nie $10\text{ zł}$!'
      - text: '$99\text{ zł}$'
    explanation: 'Rabat wynosi $10\%$ z $90\text{ zł} = 9\text{ zł}$, więc po obniżce piłka kosztuje $90 - 9 = 81\text{ zł}$.'
  - question: 'W butelce jest $500\text{ ml}$ napoju, z czego $40\%$ to sok pomarańczowy. Ile mililitrów soku pomarańczowego jest w tej butelce?'
    options:
      - text: '$200\text{ ml}$'
        correct: true
      - text: '$40\text{ ml}$'
        feedback: '$40\text{ ml}$ byłoby w $100\text{ ml}$ napoju, a tutaj mamy $500\text{ ml}$ – pięć razy więcej!'
      - text: '$250\text{ ml}$'
      - text: '$125\text{ ml}$'
    explanation: '$10\%$ z $500\text{ ml} = 50\text{ ml}$, więc $40\% = 4 \cdot 50 = 200\text{ ml}$.'
  - question: 'Ile wynosi $12\%$ z $50\text{ km}$?'
    options:
      - text: '$6\text{ km}$'
        correct: true
      - text: '$12\text{ km}$'
        feedback: '$12\%$ ze $100\text{ km}$ to $12\text{ km}$, więc z $50\text{ km}$ będzie dokładnie dwa razy mniej!'
      - text: '$5{,}2\text{ km}$'
      - text: '$0{,}6\text{ km}$'
    explanation: '$10\%$ z $50\text{ km} = 5\text{ km}$, a $1\%$ to $0{,}5\text{ km}$. Zatem $12\% = 5 + 2 \cdot 0{,}5 = 6\text{ km}$ (albo $\frac{12}{100} \cdot 50 = 6\text{ km}$).'
  - question: 'Plecak kosztował $200\text{ zł}$. Najpierw obniżono jego cenę o $25\%$, a potem podniesiono nową cenę o $10\text{ zł}$. Ile teraz kosztuje plecak?'
    options:
      - text: '$160\text{ zł}$'
        correct: true
      - text: '$185\text{ zł}$'
        feedback: 'Obniżka wynosi $25\%$ (ćwierć z $200\text{ zł} = 50\text{ zł}$), a nie $25\text{ zł}$!'
      - text: '$150\text{ zł}$'
        feedback: '$150\text{ zł}$ to cena po obniżce – pamiętaj jeszcze o doliczeniu $10\text{ zł}$.'
      - text: '$140\text{ zł}$'
    explanation: '$25\%$ z $200\text{ zł} = 50\text{ zł}$. Po obniżce plecak kosztuje $200 - 50 = 150\text{ zł}$, a po podwyżce o $10\text{ zł}$ kosztuje $160\text{ zł}$.'
```

## Podsumowanie

- **Metoda klocków** pozwala obliczać procenty w pamięci: rozkładaj szukany procent na proste kawałki, takie jak $10\%$, $5\%$, $1\%$, $25\%$ i $50\%$ (na przykład $15\% = 10\% + 5\%$).
- Uniwersalny sposób na każdy procent to zamiana go na ułamek (np. $35\% = \frac{35}{100} = 0{,}35$) i pomnożenie przez daną wielkość.
- Gdy cena spada o rabat procentowy, najpierw oblicz **kwotę zniżki**, a potem **odejmij ją od starej ceny**.
- Porównując rabat kwotowy (np. −25 zł) z rabatem procentowym (np. −20%), zawsze przelicz procent na konkretne złotówki.
