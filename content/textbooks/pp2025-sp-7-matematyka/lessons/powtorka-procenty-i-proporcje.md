---
title: "Powtórka: procenty, finanse i proporcjonalność"
requirements: ["kl7-8.V.2", "kl7-8.V.3", "kl7-8.V.4", "kl7-8.V.5", "kl7-8.VII.2", "kl7-8.VII.3"]
minutes: 45
status: szkic
goals:
  - 'uporządkujesz wszystkie typy zadań procentowych, finansowych i proporcjonalnych w jednej czytelnej ściągawce,'
  - 'rozbroisz pięć najczęstszych pułapek egzaminacyjnych przed sprawdzianem,'
  - 'połączysz wiedzę o procentach, zmianach cen, podatkach i podziale proporcjonalnym w zadaniach wieloetapowych.'
keywords: [powtórka, procenty, mnożnik zmiany, punkt procentowy, lokata, VAT, proporcjonalność prosta, podział proporcjonalny]
---

## Mapa całego rozdziału w jednym spojrzeniu

Zanim zasiądziesz do sprawdzianu, zbierzmy w jednym miejscu wszystkie narzędzia z Rozdziału 1. Każda metoda ma swój jasny cel i prostą zasadę działania:

| typ zadania | jak rozpoznać w treści? | niezawodny sposób | krótki przykład |
|---|---|---|---|
| **Jaki procent?** | „Jakim procentem liczby $B$ jest $A$?” | $\frac{A}{B} \cdot 100\%$ | $14$ z $40$: $\frac{14}{40} \cdot 100\% = 35\%$ |
| **Procent liczby** | „Ile wynosi $p\%$ liczby $B$?” | zamień $p\%$ na ułamek i pomnóż | $15\%$ z $240$: $0{,}15 \cdot 240 = 36$ |
| **Szukanie całości ($100\%$)** | „$p\%$ pewnej liczby to $A$” | znajdź $1\%$ i pomnóż przez $100$ albo podziel $A$ przez ułamek | $40\% \to 360$, więc $360 : 0{,}4 = 900$ |
| **Podwyżka / obniżka** | „Cena wzrosła / spadła o $p\%$” | pomnóż przez mnożnik zmiany ($1 + \frac{p}{100}$ lub $1 - \frac{p}{100}$) | $-20\%$ z $180$: $180 \cdot 0{,}8 = 144$ |
| **Cena PRZED zmianą** | „Po obniżce / podwyżce kosztuje $C$” | **podziel** nową cenę przez mnożnik zmiany | po $-20\%$ to $240$: $240 : 0{,}8 = 300$ |
| **Punkt procentowy a procent** | „Wzrosło / spadło z $a\%$ do $b\%$” | różnica $\lvert b - a \rvert$ to $\text{p.p.}$; $\frac{\lvert b - a \rvert}{a} \cdot 100\%$ to $\%$ | z $10\%$ do $8\%$: $-2\ \text{p.p.}$, czyli $-20\%$ |
| **Lokata roczna (Belka $19\%$)** | „Lokata na rok, $p\%$ w skali roku” | odsetki netto = $\text{kapitał} \cdot \frac{p}{100} \cdot 0{,}81$ | $5000\ \text{zł}$ na $6\%$: $300 \cdot 0{,}81 = 243\ \text{zł}$ |
| **VAT (netto $\leftrightarrow$ brutto)** | „Cena z VAT $23\% / 8\% / 5\%$” | netto $\to$ brutto: $\cdot 1{,}23$; brutto $\to$ netto: $: 1{,}23$ | brutto $369\ \text{zł}$ (VAT $23\%$): $369 : 1{,}23 = 300\ \text{zł}$ |
| **Proporcjonalność prosta** | „Czy wielkości są wprost proporcjonalne?” | sprawdź, czy $\frac{y}{x} = a$ jest stałe (i $y=0$ dla $x=0$) | $y = 6x$ TAK; $y = 3x + 10$ NIE |
| **Podział proporcjonalny** | „Podziel w stosunku $a : b : c$” | metoda jednej porcji: $ax + bx + cx = S$ | $450$ w $2 : 3$: $5x = 450$, więc $180$ i $270$ |

## Pięć najsłynniejszych pułapek rozdziału – sprawdź, czy w nie nie wpadasz!

```scene
model: matematyka/punkty-procentowe
title: Trzy pułapki – przypomnij i sprawdź
caption: 'W każdej parze kroków najpierw pytanie, potem rozwiązanie. Zanim przejdziesz dalej, policz w pamięci albo na kartce. Suwak „Krok rozwiązania” odsłania rachunek po kawałku.'
height: 460
params: { tryb: cofanie, znany: 80, wartosc: 240, nazwaCalosci: 'cena przed obniżką', nazwaZnana: 'po obniżce o 20%' }
controls:
  - { id: etap, label: Krok rozwiązania, type: slider, min: 0, max: 3, step: 1, value: 0 }
steps:
  - title: 'Przypomnij: cena sprzed obniżki'
    text: 'Po obniżce o $20\%$ buty kosztują $240\ \text{zł}$. Ile kosztowały przed obniżką? Policz, zanim przejdziesz dalej.'
    focus: znane
    state: { tryb: cofanie, etap: 0 }
  - title: Sprawdź
    text: '$240\ \text{zł}$ to $80\%$ starej ceny: $1\% = 3\ \text{zł}$, więc $100\% = 300\ \text{zł}$. Krócej: $240 : 0{,}8 = 300\ \text{zł}$ – dzielimy przez mnożnik.'
    focus: sprawdzenie
    state: { tryb: cofanie, etap: 3 }
  - title: 'Przypomnij: +20%, potem −20%'
    text: 'Cena $100\ \text{zł}$ rośnie o $20\%$, a potem spada o $20\%$. Czy wraca do $100\ \text{zł}$?'
    state: { tryb: zmiany, p: 20, kolejnosc: podwyzka, kolumny: 'start;po podwyżce;po obniżce', etap: 1 }
  - title: Sprawdź
    text: 'Nie: $100 \cdot 1{,}2 \cdot 0{,}8 = 96\ \text{zł}$. Obniżkę liczymy od $120\ \text{zł}$, a kolejne mnożniki się mnożą.'
    focus: roznica
    state: { tryb: zmiany, p: 20, kolejnosc: podwyzka, kolumny: 'start;po podwyżce;po obniżce', etap: 2 }
  - title: 'Przypomnij: punkty procentowe'
    text: 'Bezrobocie spadło z $8\%$ do $6\%$. O ile punktów procentowych, a o ile procent?'
    focus: przed
    state: { tryb: pp, przyklad: '8-6', etap: 0 }
  - title: Sprawdź
    text: 'Różnica $8 - 6 = 2$ punkty procentowe, a względnie $\frac{2}{8} = 25\%$ – bazą jest stara wartość.'
    focus: wzgledna
    state: { tryb: pp, przyklad: '8-6', etap: 2 }
parts:
  - id: calosc
    name: Stara cena = 100%
    text: 'Bazą przy obniżce jest cena przed zmianą.'
  - id: znane
    name: Cena po obniżce
    text: 'Po obniżce o $20\%$ zostaje $80\%$ starej ceny.'
  - id: jeden-procent
    name: Jeden procent
    text: 'Znaną kwotę dzielimy przez liczbę procentów, które stanowi.'
  - id: sprawdzenie
    name: Rachunek i sprawdzenie
    text: 'Cofając zmianę, dzielimy przez mnożnik – a potem sprawdzamy w przód.'
```

```callout
kind: uwaga
title: Pułapka 1 – Cofanie obniżki przez dodanie tego samego procentu
text: 'Jeśli po obniżce o $20\%$ coś kosztuje $240\ \text{zł}$, to NIE dodajemy $20\%$ do $240\ \text{zł}$! Dzielimy przez $0{,}8$: $240 : 0{,}8 = 300\ \text{zł}$. Dokładnie tak samo przy odliczaniu VAT $23\%$ z ceny brutto: **dzielimy przez $1{,}23$**, a nie odejmujemy $23\%$!'
```

```callout
kind: uwaga
title: Pułapka 2 – Dodawanie kolejnych procentów
text: 'Podwyżka o $20\%$ i obniżka o $20\%$ NIE wraca do $100\%$ ($1{,}2 \cdot 0{,}8 = 0{,}96$, spadek o $4\%$). Dwie obniżki po $10\%$ to NIE $20\%$, lecz $19\%$ ($0{,}9 \cdot 0{,}9 = 0{,}81$). Kolejne zmiany zawsze **mnożymy**!'
```

```callout
kind: uwaga
title: Pułapka 3 – Mylenie procentu z punktem procentowym
text: 'Spadek bezrobocia z $8\%$ do $6\%$ to spadek o **$2$ punkty procentowe**, ale o **$25\%$** (bo $\frac{2}{8} = 25\%$). Zawsze pilnuj, o co pyta zadanie: o $\text{p.p.}$ czy o $\%$!'
```

```scene
model: matematyka/lokata-i-podatek
title: Podatek od lokaty – przypomnij i sprawdź
caption: 'Najpierw pytanie, potem odpowiedź. Fioletowy kawałek to podatek od samych odsetek, zielony – to, co zostaje na rękę.'
height: 440
params: { tryb: lokata, kapital: 5000, stopa: 6 }
controls:
  - { id: etap, label: Krok, type: slider, min: 0, max: 4, step: 1, value: 1 }
steps:
  - title: 'Przypomnij: od czego jest podatek?'
    text: 'Lokata $5000\ \text{zł}$ na rok, $6\%$ w skali roku. Bank dopisuje $300\ \text{zł}$ odsetek. Od której kwoty liczymy podatek $19\%$: od $5000\ \text{zł}$ czy od $300\ \text{zł}$?'
    focus: odsetki
    state: { etap: 1 }
  - title: Sprawdź
    text: 'Tylko od odsetek: $0{,}19 \cdot 300 = 57\ \text{zł}$. Kapitał wraca w całości.'
    focus: podatek
    state: { etap: 2 }
  - title: 'Przypomnij: ile na rękę?'
    text: 'Ile wynoszą odsetki netto i ile wypłacimy po roku? Spróbuj jednym mnożeniem.'
    focus: kapital
    state: { etap: 2 }
  - title: Sprawdź
    text: '$300 \cdot 0{,}81 = 243\ \text{zł}$ na rękę, a po roku $5000 + 243 = 5243\ \text{zł}$.'
    focus: rachunek
    state: { etap: 4 }
parts:
  - id: kapital
    name: Kapitał
    text: 'Wpłacone pieniądze – wracają w całości, bez podatku.'
  - id: odsetki
    name: Odsetki brutto
    text: 'Procent kapitału dopisany przez bank, jeszcze przed podatkiem.'
  - id: podatek
    name: Podatek 19%
    text: 'Pobierany wyłącznie od odsetek.'
  - id: netto
    name: Odsetki netto
    text: '$81\%$ odsetek brutto.'
  - id: rachunek
    name: Rachunek
    text: 'Odsetki brutto, podatek, odsetki netto i kwota do wypłaty.'
```

```callout
kind: uwaga
title: Pułapka 4 – Podatek Belki od całego kapitału
text: 'Podatek $19\%$ na lokacie zabiera się **tylko od zarobionych odsetek**, nigdy od wpłaconej kwoty! Wpłacony kapitał wraca do Ciebie w całości.'
```

```callout
kind: uwaga
title: Pułapka 5 – Opłata stała niszczy proporcjonalność prostą
text: 'Jeśli w zadaniu jest abonament, opłata startowa albo kwadrat boku (pole kwadratu), wielkości **nie są wprost proporcjonalne**, nawet gdy obie rosną!'
```

## Rozgrzewka interaktywna

```flashcards
title: Fiszki powtórkowe przed sprawdzianem
cards:
  - { front: 'Jak obliczyć cenę netto, mając cenę brutto $B$ ze stawką VAT $8\%$?', back: 'Podzielić cenę brutto przez $1{,}08$: $\text{netto} = B : 1{,}08$.' }
  - { front: 'Dlaczego $+20\%$ i potem $-20\%$ daje tyle samo co $-20\%$ i potem $+20\%$?', back: 'Ponieważ mnożenie jest przemienne: $1{,}2 \cdot 0{,}8 = 0{,}8 \cdot 1{,}2 = 0{,}96$ (zawsze zostaje $96\%$).' }
  - { front: 'Jak szybko obliczyć odsetki netto na rocznej lokacie?', back: 'Pomnożyć odsetki brutto przez $0{,}81$ (bo $100\% - 19\% = 81\%$ zostaje po podatku Belki).' }
  - { front: 'Co sprawdza test ilorazu $\frac{y}{x}$ w tabeli danych?', back: 'Czy dwie wielkości są wprost proporcjonalne – iloraz musi być taki sam w każdej kolumnie.' }
  - { front: 'Jak dzielimy liczbę $S$ w stosunku $1 : 3 : 4$?', back: 'Układamy równanie $1x + 3x + 4x = S$, czyli $8x = S$, wyznaczamy $x$ i mnożymy przez $1$, $3$ oraz $4$.' }
```

```match
title: Połącz opis z gotowym działaniem
pairs:
  - { left: 'Cena po podwyżce $x$ o $12\%$', right: '$x \cdot 1{,}12$' }
  - { left: 'Cena przed obniżką o $15\%$, jeśli nowa cena to $C$', right: '$C : 0{,}85$' }
  - { left: 'Odsetki netto z rocznej lokaty $K$ na $5\%$', right: '$K \cdot 0{,}05 \cdot 0{,}81$' }
  - { left: 'Cena netto z ceny brutto $B$ przy VAT $23\%$', right: '$B : 1{,}23$' }
  - { left: 'Jedna porcja w podziale kwoty $S$ w stosunku $2 : 5$', right: '$S : 7$' }
```

```order
task: 'Oblicz w myślach lub na kartce i ułóż poniższe wartości od NAJMNIEJSZEJ do NAJWIĘKSZEJ.'
items:
  - '$15\%$ liczby $200$'
  - 'Cena $100\ \text{zł}$ po dwóch kolejnych obniżkach po $20\%$'
  - 'Odsetki netto z rocznej lokaty $2000\ \text{zł}$ na $5\%$ (po podatku Belki $19\%$)'
  - 'Większa część z podziału liczby $140$ w stosunku $2 : 5$'
  - 'Cena towaru sprzed obniżki o $20\%$, jeśli po obniżce kosztuje $100\ \text{zł}$'
```

## Zadania treningowe (poziom sprawdzianowy)

Rozwiąż najpierw na kartce, a potem porównaj swój tok myślenia z rozwiązaniem.

```reveal
title: 'Trening 1: Podwójna zmiana w drugą stronę'
prompt: 'Cena tabletu najpierw wzrosła o $10\%$, a po miesiącu została obniżona o $20\%$. Po obu zmianach tablet kosztuje $1056\ \text{zł}$. Ile kosztował na samym początku?'
hint: 'Oblicz łączny mnożnik obu zmian: $1{,}1 \cdot 0{,}8$. Następnie podziel $1056$ przez ten mnożnik.'
idea: 'Każda zmiana procentowa to mnożenie ceny: podwyżka o $10\%$ to razy $1{,}1$ ($100\% + 10\%$), obniżka o $20\%$ to razy $0{,}8$ ($100\% - 20\%$). Oznaczamy cenę początkową przez $x$, zapisujemy oba mnożenia i cofamy je dzieleniem.'
steps:
  - eq: 'x \cdot 1{,}1 \cdot 0{,}8 = 1056'
    op: 'Mnożymy mnożniki: $1{,}1 \cdot 0{,}8 = 0{,}88$'
    why: 'Kolejność mnożenia nie ma znaczenia, więc oba mnożniki możemy najpierw pomnożyć przez siebie. Obniżka liczy się od ceny już podniesionej – dlatego mnożymy, a procentów nie dodajemy. Wynik $0{,}88$ znaczy: cena końcowa to $88\%$ początkowej.'
  - eq: '0{,}88 \cdot x = 1056'
    op: 'Dzielimy obie strony przez $0{,}88$'
    why: 'Dzielenie cofa mnożenie. Jak na wadze: dzielimy obie strony przez tę samą liczbę, więc równość zostaje, a po lewej zostaje samo $x$.'
  - eq: 'x = 1056 : 0{,}88'
    op: 'Przesuwamy przecinek o $2$ miejsca w prawo w obu liczbach'
    why: 'To pomnożenie dzielnej i dzielnika przez $100$ – iloraz się nie zmienia, a dzielimy przez liczbę całkowitą $88$ zamiast przez $0{,}88$.'
  - eq: 'x = 105\,600 : 88 = 1200\ \text{zł}'
    note: 'Sprawdzenie w przód: po podwyżce $1200 \cdot 1{,}1 = 1320\ \text{zł}$, a po obniżce $1320 \cdot 0{,}8 = 1056\ \text{zł}$ – zgadza się!'
final: 'x = 1200\ \text{zł}'
result: '**Odpowiedź:** Na samym początku tablet kosztował **$1200\ \text{zł}$**.'
```

```reveal
title: 'Trening 2: Podział proporcjonalny i procent w jednym zadaniu'
prompt: 'Trzy klasy zebrały na kiermaszu łącznie $1800\ \text{zł}$, a ich zbiórki miały się do siebie jak $2 : 3 : 4$. Klasa z największą kwotą przeznaczyła $15\%$ swoich pieniędzy na zakup materiałów, a resztę wpłaciła na schronisko dla zwierząt. Ile złotych przekazała schronisku?'
hint: 'Najpierw podziel $1800\ \text{zł}$ metodą jednej porcji $x$, znajdź największą część ($4x$), a potem policz z niej $85\%$ (czyli $100\% - 15\%$).'
idea: 'Stosunek $2 : 3 : 4$ znaczy: pieniądze dzielimy na jednakowe porcje $x$ – pierwsza klasa ma $2$ porcje ($2x$), druga $3$ ($3x$), trzecia $4$ ($4x$). Liczymy jedną porcję, potem największą zbiórkę, a na końcu jej część dla schroniska.'
steps:
  - eq: '2x + 3x + 4x = 1800'
    op: 'Dodajemy porcje'
    why: 'To wyrazy podobne: $2$ porcje, $3$ porcje i $4$ porcje to razem $2 + 3 + 4 = 9$ jednakowych porcji.'
  - eq: '9x = 1800'
    op: 'Dzielimy obie strony przez $9$'
    why: 'Dziewięć porcji to $1800\ \text{zł}$, więc jedna porcja to dziewięć razy mniej. Dzielimy obie strony przez tę samą liczbę – równość zostaje.'
  - eq: 'x = 200\ \text{zł}'
    op: 'Mnożymy jedną porcję przez $4$'
    why: 'Najwięcej zebrała klasa, której przypadają $4$ porcje, czyli $4x$.'
  - eq: '4 \cdot 200\ \text{zł} = 800\ \text{zł}'
    op: 'Bierzemy $85\%$ tej kwoty'
    why: 'Na materiały poszło $15\%$, więc na schronisko została reszta: $100\% - 15\% = 85\%$. „$85\%$ z kwoty” to mnożenie kwoty przez $0{,}85$.'
  - eq: '0{,}85 \cdot 800\ \text{zł} = 680\ \text{zł}'
    note: 'Sprawdzenie: materiały kosztowały $0{,}15 \cdot 800 = 120\ \text{zł}$, a $680 + 120 = 800\ \text{zł}$.'
final: '0{,}85 \cdot 800\ \text{zł} = 680\ \text{zł}'
result: '**Odpowiedź:** Klasa przekazała schronisku **$680\ \text{zł}$**.'
```

## Quiz powtórkowy

```quiz
title: Quiz powtórkowy z Rozdziału 1
questions:
  - question: 'Wiadomo, że $45\%$ pewnej liczby wynosi $180$. Ile wynosi cała ta liczba?'
    options:
      - text: '$400$'
        correct: true
      - text: '$81$'
        feedback: '$81$ to $45\%$ z $180$, a my szukamy całej liczby ($100\%$)! Policz $180 : 0{,}45 = 400$.'
      - text: '$360$'
        feedback: '$45\%$ z $360$ to $162$. Znajdź $1\%$: $180 : 45 = 4$, więc $100\% = 400$.'
      - text: '$450$'
        feedback: 'Sprawdź: $0{,}45 \cdot 450 = 202{,}5 \neq 180$. Podziel $180 : 0{,}45 = 400$.'
  - question: 'Oprocentowanie lokaty wzrosło z $5\%$ do $6\%$. O ile procent wzrosło oprocentowanie?'
    options:
      - text: 'O $20\%$'
        correct: true
      - text: 'O $1\%$'
        feedback: 'Wzrost wynosi $1$ **punkt procentowy**, a pytanie dotyczy zmiany w **procentach**: $\frac{1}{5} \cdot 100\% = 20\%$.'
      - text: 'O $16{,}7\%$'
        feedback: 'Bazą porównania jest stara wartość ($5\%$), a nie nowa ($6\%$). Stąd $\frac{1}{5} = 20\%$.'
      - text: 'O $10\%$'
        feedback: 'Różnica wynosi $1\ \text{p.p.}$ względem bazy $5\%$: $\frac{1}{5} = 0{,}2 = 20\%$.'
  - question: 'Usługa kosztowała $540\ \text{zł}$ brutto przy stawce podatku VAT równej $8\%$. Ile wyniosła cena netto?'
    options:
      - text: '$500\ \text{zł}$'
        correct: true
      - text: '$496{,}80\ \text{zł}$'
        feedback: 'Nie odejmujemy $8\%$ od ceny brutto! Cena brutto to $108\%$ ceny netto, więc dzielimy: $540 : 1{,}08 = 500\ \text{zł}$.'
      - text: '$532\ \text{zł}$'
        feedback: 'VAT to $8\%$ ceny netto, a nie $8\ \text{zł}$. Oblicz $540 : 1{,}08 = 500\ \text{zł}$.'
      - text: '$480\ \text{zł}$'
        feedback: 'Sprawdź w przód: $480 \cdot 1{,}08 = 518{,}40\ \text{zł}$. Poprawny wynik to $540 : 1{,}08 = 500\ \text{zł}$.'
  - question: 'Kwotę $220\ \text{zł}$ podzielono w stosunku $3 : 8$. Ile wynosi mniejsza część?'
    options:
      - text: '$60\ \text{zł}$'
        correct: true
      - text: '$160\ \text{zł}$'
        feedback: '$160\ \text{zł}$ to większa część ($8x$). Pytanie dotyczy mniejszej części ($3x = 3 \cdot 20 = 60\ \text{zł}$).'
      - text: '$20\ \text{zł}$'
        feedback: '$20\ \text{zł}$ to jedna porcja $x$. Mniejsza część składa się z $3$ porcji: $3 \cdot 20 = 60\ \text{zł}$.'
      - text: '$82{,}50\ \text{zł}$'
        feedback: 'Wszystkich porcji jest $3 + 8 = 11$, więc $x = 220 : 11 = 20\ \text{zł}$, a mniejsza część to $3 \cdot 20 = 60\ \text{zł}$.'
  - question: 'Wpłacamy $6000\ \text{zł}$ na roczną lokatę z oprocentowaniem $4\%$ w skali roku. Ile wyniosą odsetki NETTO (po $19\%$ podatku Belki)?'
    options:
      - text: '$194{,}40\ \text{zł}$'
        correct: true
      - text: '$240\ \text{zł}$'
        feedback: '$240\ \text{zł}$ to odsetki brutto przed podatkiem. Po odjęciu $19\%$ podatku Belki zostaje $240 \cdot 0{,}81 = 194{,}40\ \text{zł}$.'
      - text: '$221\ \text{zł}$'
        feedback: 'Podatek Belki to $19\%$ z $240\ \text{zł}$, czyli $45{,}60\ \text{zł}$ (nie $19\ \text{zł}$!). Zostaje $240 - 45{,}60 = 194{,}40\ \text{zł}$.'
      - text: '$45{,}60\ \text{zł}$'
        feedback: '$45{,}60\ \text{zł}$ to sam podatek przekazany do urzędu skarbowego. Zysk na rękę to $240 - 45{,}60 = 194{,}40\ \text{zł}$.'
```

## Podsumowanie

- Zawsze zaczynaj zadanie procentowe od pytania: **co jest bazą ($100\%$)?** (w obniżkach – stara cena; w VAT – cena netto; w punktach procentowych – wartość początkowa).
- Kolejne podwyżki i obniżki licz **mnożnikami zmiany** – w przód mnożysz, a cofając się do ceny początkowej, **dzielisz**.
- W zadaniach z proporcjonalności prostej sprawdzaj **stały iloraz $\frac{y}{x}$**, a przy podziale proporcjonalnym stosuj **metodę jednej porcji $x$**.
- Po rozwiązaniu każdego zadania zrób szybki **test rozsądku**: czy wynik ma odpowiedni rząd wielkości i zgadza się przy sprawdzeniu w przód?
