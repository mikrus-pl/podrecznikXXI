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

```derivation
title: 'Przykład – rolki za 240 zł po rabacie 15%'
idea: 'Rabat $15\%$ składamy z dwóch prostych klocków: $10\%$ to jedna dziesiąta ceny, a $5\%$ – połowa z tego. Na końcu odejmujemy rabat od ceny.'
steps:
  - eq: '10\%\text{ z } 240\text{ zł} = 240 : 10 = 24\text{ zł}'
    op: 'Połowa z tego to $5\%$'
  - eq: '5\%\text{ z } 240\text{ zł} = 24 : 2 = 12\text{ zł}'
    op: 'Składamy $15\% = 10\% + 5\%$'
  - eq: '15\%\text{ z } 240\text{ zł} = 24\text{ zł} + 12\text{ zł} = 36\text{ zł}'
    note: 'Kwota $36\text{ zł}$ to sama obniżka (rabat).'
    op: 'Odejmujemy rabat od ceny rolek'
final: '240\text{ zł} - 36\text{ zł} = 204\text{ zł}'
result: 'Kacper zapłaci przy kasie dokładnie **$204\text{ zł}$**!'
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

Zobaczmy oba przykłady krok po kroku:

```derivation
title: 'Obliczanie procentu przez zamianę na ułamek'
parts:
  - label: 'Przykład 1'
    task: '18\%\text{ z } 50\text{ kg}'
    idea: 'Procent to setna część całości, więc $18\% = \frac{18}{100}$. Mnożymy ten ułamek przez $50$.'
    steps:
      - eq: '18\%\text{ z } 50\text{ kg} = \frac{18}{100} \cdot 50'
        op: 'Skracamy $50$ i $100$ przez $50$'
        why: 'W setce mieszczą się dokładnie dwie pięćdziesiątki ($100 : 50 = 2$), więc zostaje proste dzielenie.'
      - eq: '\frac{18}{2} = 9\text{ kg}'
    final: '18\%\text{ z } 50\text{ kg} = 9\text{ kg}'
  - label: 'Przykład 2'
    task: '35\%\text{ z } 80\text{ zł}'
    idea: 'Tym razem zapisujemy procent jako ułamek dziesiętny: $35\% = \frac{35}{100} = 0{,}35$, i mnożymy.'
    steps:
      - eq: '35\%\text{ z } 80\text{ zł} = 0{,}35 \cdot 80'
        op: 'Mnożymy'
        why: 'Mnożymy bez przecinka: $35 \cdot 80 = 2800$. Liczba $0{,}35$ ma dwie cyfry po przecinku, więc wynik to $28{,}00 = 28$.'
    final: '35\%\text{ z } 80\text{ zł} = 28\text{ zł}'
result: 'Oba zapisy procentu – ułamek zwykły i dziesiętny – prowadzą do dokładnego wyniku. Sprawdzenie przykładu 2 metodą klocków: $10\%$ z $80\text{ zł}$ to $8\text{ zł}$, więc $30\%$ to $24\text{ zł}$, a $5\%$ to $4\text{ zł}$. Razem: $24 + 4 = 28\text{ zł}$ – zgadza się co do złotówki!'
```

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

Która oferta jest korzystniejsza? Porównajmy ceny końcowe w obu sklepach krok po kroku:

```derivation
title: 'Porównanie dwóch promocji na plecak za 160 zł'
parts:
  - label: 'Sklep A – rabat $30\text{ zł}$'
    final: '160\text{ zł} - 30\text{ zł} = 130\text{ zł}'
  - label: 'Sklep B – rabat $20\%$'
    idea: '$20\%$ to dwa klocki po $10\%$. Liczymy rabat i odejmujemy go od ceny.'
    steps:
      - eq: '10\%\text{ ze } 160\text{ zł} = 160 : 10 = 16\text{ zł}'
        op: 'Bierzemy dwa takie klocki'
      - eq: '20\%\text{ ze } 160\text{ zł} = 2 \cdot 16\text{ zł} = 32\text{ zł}'
        op: 'Odejmujemy rabat od ceny plecaka'
    final: '160\text{ zł} - 32\text{ zł} = 128\text{ zł}'
  - label: 'Porównanie'
    idea: 'Odejmujemy niższą cenę końcową od wyższej.'
    final: '130\text{ zł} - 128\text{ zł} = 2\text{ zł}'
result: 'Promocja procentowa w sklepie B pozwala zaoszczędzić o **$2\text{ zł}$ więcej** ($128\text{ zł}$ zamiast $130\text{ zł}$)!'
```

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
parts:
  - label: 'Ile wynosi obniżka?'
    idea: 'Rozkładamy $15\%$ na klocki $10\% + 5\%$; $5\%$ to połowa z $10\%$.'
    steps:
      - eq: '10\%\text{ ze } 180\text{ zł} = 180 : 10 = 18\text{ zł}'
        op: 'Połowa z tego to $5\%$'
      - eq: '5\%\text{ ze } 180\text{ zł} = 18 : 2 = 9\text{ zł}'
        op: 'Składamy $15\% = 10\% + 5\%$'
    final: '15\%\text{ ze } 180\text{ zł} = 18\text{ zł} + 9\text{ zł} = 27\text{ zł}'
  - label: 'Ile kosztują słuchawki po obniżce?'
    idea: 'Od starej ceny odejmujemy obniżkę.'
    final: '180\text{ zł} - 27\text{ zł} = 153\text{ zł}'
```

```reveal
title: Zadanie 2 – porównaj dwie promocje na grę planszową
prompt: 'Ulubiona gra planszowa Igora kosztuje 120 zł. Sklep „Kostka” daje kupon na 25 zł zniżki, a sklep „Plansza” obniża cenę o 20%. W którym sklepie gra wyjdzie taniej i o ile złotych?'
hint: 'Oblicz $20\%$ ze $120\text{ zł}$ (np. jako $2 \cdot 10\%$) i porównaj z kwotą $25\text{ zł}$.'
parts:
  - label: 'Sklep „Kostka” – kupon $25\text{ zł}$'
    final: '120\text{ zł} - 25\text{ zł} = 95\text{ zł}'
  - label: 'Sklep „Plansza” – rabat $20\%$'
    idea: '$20\%$ to dwa klocki po $10\%$. Liczymy rabat i odejmujemy go od ceny.'
    steps:
      - eq: '10\%\text{ ze } 120\text{ zł} = 120 : 10 = 12\text{ zł}'
        op: 'Bierzemy dwa takie klocki'
      - eq: '20\%\text{ ze } 120\text{ zł} = 2 \cdot 12\text{ zł} = 24\text{ zł}'
        op: 'Odejmujemy rabat od ceny gry'
    final: '120\text{ zł} - 24\text{ zł} = 96\text{ zł}'
  - label: 'Porównanie'
    idea: 'Odejmujemy niższą cenę od wyższej – tyle można zaoszczędzić.'
    final: '96\text{ zł} - 95\text{ zł} = 1\text{ zł}'
result: '**Odpowiedź:** W sklepie „Kostka” gra jest tańsza o **$1\text{ zł}$** ($95\text{ zł}$ zamiast $96\text{ zł}$).'
```

```reveal
title: Zadanie 3 – etykieta czekolady i oszczędności Leny
prompt: 'a) Tabliczka gorzkiej czekolady waży 200 g i zawiera 70% kakao. Ile gramów kakao jest w całej tabliczce, a ile gramów stanowią pozostałe składniki? b) Lena dostaje 80 zł miesięcznego kieszonkowego i postanowiła odkładać 25% tej kwoty. Ile zaoszczędzi przez 4 miesiące?'
hint: 'W punkcie a) policz $10\%$ z $200\text{ g}$, a potem pomnóż przez $7$. W punkcie b) pamiętaj, że $25\%$ to ćwierć.'
parts:
  - label: 'a) Ile gramów kakao jest w tabliczce?'
    idea: '$70\%$ to siedem klocków po $10\%$.'
    steps:
      - eq: '10\%\text{ z } 200\text{ g} = 200 : 10 = 20\text{ g}'
        op: 'Bierzemy siedem takich klocków'
    final: '70\%\text{ z } 200\text{ g} = 7 \cdot 20\text{ g} = 140\text{ g}'
  - label: 'a) Ile ważą pozostałe składniki?'
    idea: 'Wszystkie składniki razem ważą $200\text{ g}$, więc pozostałe składniki to tabliczka bez kakao.'
    final: '200\text{ g} - 140\text{ g} = 60\text{ g}'
  - label: 'b) Ile Lena zaoszczędzi przez $4$ miesiące?'
    idea: '$25\%$ to ćwierć, więc co miesiąc Lena odkłada $\frac{1}{4}$ kieszonkowego. Potem mnożymy przez $4$ miesiące.'
    steps:
      - eq: '25\%\text{ z } 80\text{ zł} = 80 : 4 = 20\text{ zł}'
        op: 'Mnożymy przez $4$ miesiące'
    final: '4 \cdot 20\text{ zł} = 80\text{ zł}'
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
    explanation: |
      Liczymy metodą klocków ($15\% = 10\% + 5\%$):

      $$
      10\%\text{ z } 400\text{ zł} = 40\text{ zł}
      $$

      $$
      5\%\text{ z } 400\text{ zł} = 20\text{ zł}
      $$

      Dodajemy oba klocki:

      $$
      40\text{ zł} + 20\text{ zł} = 60\text{ zł}
      $$
  - question: 'Piłka do koszykówki kosztuje $90\text{ zł}$, ale jest przeceniona o $10\%$. Ile zapłacisz za piłkę przy kasie?'
    options:
      - text: '$81\text{ zł}$'
        correct: true
      - text: '$9\text{ zł}$'
        feedback: '$9\text{ zł}$ to wysokość samej obniżki! Żeby poznać nową cenę, odejmij rabat od $90\text{ zł}$.'
      - text: '$80\text{ zł}$'
        feedback: 'Obniżka wynosi $10\%$ (jedna dziesiąta), nie $10\text{ zł}$!'
      - text: '$99\text{ zł}$'
    explanation: |
      Najpierw obliczamy rabat:

      $$
      10\%\text{ z } 90\text{ zł} = 9\text{ zł}
      $$

      Następnie odejmujemy rabat od starej ceny:

      $$
      90\text{ zł} - 9\text{ zł} = 81\text{ zł}
      $$
  - question: 'W butelce jest $500\text{ ml}$ napoju, z czego $40\%$ to sok pomarańczowy. Ile mililitrów soku pomarańczowego jest w tej butelce?'
    options:
      - text: '$200\text{ ml}$'
        correct: true
      - text: '$40\text{ ml}$'
        feedback: '$40\text{ ml}$ byłoby w $100\text{ ml}$ napoju, a tutaj mamy $500\text{ ml}$ – pięć razy więcej!'
      - text: '$250\text{ ml}$'
      - text: '$125\text{ ml}$'
    explanation: |
      Najpierw obliczamy klocek $10\%$:

      $$
      10\%\text{ z } 500\text{ ml} = 50\text{ ml}
      $$

      Czterdzieści procent to cztery takie klocki:

      $$
      4 \cdot 50\text{ ml} = 200\text{ ml}
      $$
  - question: 'Ile wynosi $12\%$ z $50\text{ km}$?'
    options:
      - text: '$6\text{ km}$'
        correct: true
      - text: '$12\text{ km}$'
        feedback: '$12\%$ ze $100\text{ km}$ to $12\text{ km}$, więc z $50\text{ km}$ będzie dokładnie dwa razy mniej!'
      - text: '$5{,}2\text{ km}$'
      - text: '$0{,}6\text{ km}$'
    explanation: |
      Rozkładamy $12\%$ na $10\%$ oraz dwa razy po $1\%$:

      $$
      10\%\text{ z } 50\text{ km} = 5\text{ km}
      $$

      $$
      1\%\text{ z } 50\text{ km} = 0{,}5\text{ km}
      $$

      Składamy wynik:

      $$
      5\text{ km} + 2 \cdot 0{,}5\text{ km} = 6\text{ km}
      $$

      Można też zapisać ułamkiem:

      $$
      \frac{12}{100} \cdot 50\text{ km} = 6\text{ km}
      $$
  - question: 'Plecak kosztował $200\text{ zł}$. Najpierw obniżono jego cenę o $25\%$, a potem podniesiono nową cenę o $10\text{ zł}$. Ile teraz kosztuje plecak?'
    options:
      - text: '$160\text{ zł}$'
        correct: true
      - text: '$185\text{ zł}$'
        feedback: 'Obniżka wynosi $25\%$ (ćwierć z $200\text{ zł} = 50\text{ zł}$), a nie $25\text{ zł}$!'
      - text: '$150\text{ zł}$'
        feedback: '$150\text{ zł}$ to cena po obniżce – pamiętaj jeszcze o doliczeniu $10\text{ zł}$.'
      - text: '$140\text{ zł}$'
    explanation: |
      Obliczamy obniżkę $25\%$ (ćwierć ceny):

      $$
      200\text{ zł} : 4 = 50\text{ zł}
      $$

      Cena po obniżce wynosi:

      $$
      200\text{ zł} - 50\text{ zł} = 150\text{ zł}
      $$

      Po doliczeniu podwyżki o $10\text{ zł}$:

      $$
      150\text{ zł} + 10\text{ zł} = 160\text{ zł}
      $$
```

## Podsumowanie

- **Metoda klocków** pozwala obliczać procenty w pamięci: rozkładaj szukany procent na proste kawałki, takie jak $10\%$, $5\%$, $1\%$, $25\%$ i $50\%$ (na przykład $15\% = 10\% + 5\%$).
- Uniwersalny sposób na każdy procent to zamiana go na ułamek (np. $35\%$ to $\frac{35}{100}$, czyli $0{,}35$) i pomnożenie przez daną wielkość.
- Gdy cena spada o rabat procentowy, najpierw oblicz **kwotę zniżki**, a potem **odejmij ją od starej ceny**.
- Porównując rabat kwotowy (np. −25 zł) z rabatem procentowym (np. −20%), zawsze przelicz procent na konkretne złotówki.
