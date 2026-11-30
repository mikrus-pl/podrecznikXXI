---
title: "Podwyżki, obniżki, cena sprzed zmiany i punkty procentowe"
requirements: ["kl7-8.1.2", "kl7-8.1.1.c"]
minutes: 45
status: szkic
goals:
  - 'obliczysz nową wartość po podwyżce lub obniżce w jednym kroku za pomocą mnożnika zmiany,'
  - 'wyznaczysz cenę sprzed podwyżki lub obniżki bez wpadania w najczęstszą pułapkę szkolną,'
  - 'wyjaśnisz, dlaczego podwyżka o $20\%$ i obniżka o $20\%$ nie wracają do ceny wyjściowej,'
  - 'odróżnisz procent od punktu procentowego w wiadomościach o inflacji, stopach procentowych i sondażach.'
keywords: [podwyżka, obniżka, mnożnik zmiany, cena początkowa, punkt procentowy, zmiana względna]
---

## Zagadka z witryny sklepowej

Wyobraź sobie sklep ze sprzętem sportowym. W poniedziałek cena deskorolki wynosi $100\ \text{zł}$. We wtorek właściciel podnosi cenę o $20\%$, ale nikt jej nie kupuje. W środę wywiesza więc wielki plakat: **„WIELKA OBNIŻKA $-20\%$! WRACAMY DO STAREJ CENY!”**

```scene
model: matematyka/punkty-procentowe
title: Deskorolka – podwyżka i obniżka o 20%
caption: 'Słupki pokazują cenę w kolejne dni (oś od zera). Niebieska klamra „100%” to cena, od której liczymy daną zmianę. Kliknij słupek albo przesuń suwak „Pokaż dni”.'
height: 460
params: { tryb: zmiany, start: 100, kolumny: 'poniedziałek;wtorek;środa' }
controls:
  - { id: p, label: Procent zmiany, type: slider, min: 15, max: 50, step: 5, value: 20, unit: "%" }
  - id: kolejnosc
    label: Najpierw
    type: choice
    value: podwyzka
    options:
      - { value: podwyzka, label: podwyżka }
      - { value: obnizka, label: obniżka }
  - { id: etap, label: Pokaż dni, type: slider, min: 0, max: 2, step: 1, value: 2 }
steps:
  - title: 'Poniedziałek: 100 zł'
    text: 'Deskorolka kosztuje $100\ \text{zł}$ – to kwota wyjściowa, czyli $100\%$.'
    focus: poziom
    state: { p: 20, kolejnosc: podwyzka, etap: 0 }
  - title: 'Wtorek: +20%'
    text: '$20\%$ liczymy od $100\ \text{zł}$: to $20\ \text{zł}$. Nowa cena: $100 \cdot 1{,}2 = 120\ \text{zł}$.'
    focus: zmiana
    state: { p: 20, kolejnosc: podwyzka, etap: 1 }
  - title: 'Środa: −20%, ale od czego?'
    text: 'Obniżkę liczymy od **nowej** ceny – teraz $100\%$ to $120\ \text{zł}$. $20\%$ ze $120\ \text{zł}$ to $24\ \text{zł}$, a nie $20\ \text{zł}$.'
    focus: baza
    state: { p: 20, kolejnosc: podwyzka, etap: 2 }
  - title: Nie wracamy do 100 zł
    text: '$120 - 24 = 96\ \text{zł}$. Zostaje $96\%$ ceny z poniedziałku – brakuje $4\ \text{zł}$ do przerywanej linii startu.'
    focus: roznica
    state: { p: 20, kolejnosc: podwyzka, etap: 2 }
  - title: Mnożniki się mnożą
    text: 'W jednym rachunku: $100 \cdot 1{,}2 \cdot 0{,}8 = 100 \cdot 0{,}96 = 96\ \text{zł}$.'
    focus: mnoznik
    state: { p: 20, kolejnosc: podwyzka, etap: 2 }
  - title: Najpierw obniżka
    text: 'Odwrotna kolejność: $100 \cdot 0{,}8 \cdot 1{,}2 = 96\ \text{zł}$. Mnożenie jest przemienne, więc wynik ten sam. Zmień procent suwakiem i sprawdź, że nigdy nie wracamy do $100\ \text{zł}$.'
    state: { p: 20, kolejnosc: obnizka, etap: 2 }
  - title: Dwie obniżki po 10%
    text: '$100 \cdot 0{,}9 \cdot 0{,}9 = 81\ \text{zł}$: zostaje $81\%$, więc łączna obniżka to $19\%$, a nie $20\%$.'
    focus: mnoznik
    state: { zmiany: '-10;-10', etap: 2 }
parts:
  - id: poziom
    name: Cena w kolejne dni
    text: 'Każdy słupek to cena jednego dnia. Oś zaczyna się od zera, więc wysokości można uczciwie porównywać.'
  - id: zmiana
    name: Zmiana ceny
    text: 'Dodany kawałek (podwyżka) jest pełny, odjęty (obniżka) – przerywany. Pod osią kwota zmiany w złotych.'
  - id: baza
    name: Baza 100%
    text: 'Procent zawsze liczymy od ceny sprzed tej zmiany. W środę bazą jest już $120\ \text{zł}$.'
  - id: mnoznik
    name: Mnożniki zmiany
    text: 'Podwyżka o $20\%$ to mnożenie przez $1{,}2$, obniżka o $20\%$ – przez $0{,}8$. Kolejne mnożniki mnożymy.'
  - id: roznica
    name: Różnica względem startu
    text: 'Przerywana linia to cena z poniedziałku. Obrys na ostatnim słupku pokazuje, ile brakuje do niej.'
```

Czy na pewno wracamy do $100\ \text{zł}$? Policzmy spokojnie:

- Po wtorkowej podwyżce o $20\%$ deskorolka kosztuje $100 + 20 = 120\ \text{zł}$.
- W środę sklep odejmuje $20\%$, ale już **od nowej ceny $120\ \text{zł}$!** Ile to jest $20\%$ ze $120\ \text{zł}$? To $24\ \text{zł}$, a nie $20\ \text{zł}$!
- Zatem w środę cena wynosi $120 - 24 = 96\ \text{zł}$!

Dlaczego zniknęły $4\ \text{zł}$? Bo **procent zawsze liczymy od aktualnej bazy ($100\%$)**, a we wtorek i w środę ta baza była inna! To jedna z najważniejszych idei całej matematyki finansowej.

## Mnożnik zmiany: podwyżka i obniżka w jednym ruchu

Gdy coś drożeje lub tanieje, możesz oczywiście najpierw policzyć samą kwotę zmiany, a potem ją dodać lub odjąć. Ale znacznie szybciej – i bezpieczniej przy kilku zmianach naraz – działa **mnożnik zmiany**.

- **Podwyżka o $15\%$:** stara cena to $100\%$, dokładamy $15\%$, więc nowa cena stanowi $100\% + 15\% = 115\%$, czyli **$1{,}15$** starej ceny. Wystarczy pomnożyć przez **$1{,}15$**!
- **Obniżka o $20\%$:** stara cena to $100\%$, zabieramy $20\%$, więc zostaje $100\% - 20\% = 80\%$, czyli **$0{,}8$** starej ceny. Wystarczy pomnożyć przez **$0{,}8$**!

```derivation
title: 'Przykłady – nowa cena za pomocą mnożnika zmiany'
idea: 'Stara cena to $100\%$. Po podwyżce nowa cena to więcej niż $100\%$ starej, po obniżce – mniej. Ten procent zapisany ułamkiem dziesiętnym to mnożnik zmiany: wystarczy jedno mnożenie.'
parts:
  - label: 'Podwyżka o $15\%$ – kurtka za $200\ \text{zł}$'
    steps:
      - text: 'Nowa cena to cała stara cena i jeszcze $15\%$:'
        eq: '100\% + 15\% = 115\% = 1{,}15'
        op: 'Mnożymy starą cenę przez $1{,}15$'
        why: 'Wziąć $115\%$ liczby to pomnożyć ją przez $\frac{115}{100} = 1{,}15$.'
    final: '200\ \text{zł} \cdot 1{,}15 = 230\ \text{zł}'
  - label: 'Obniżka o $20\%$ – plecak za $180\ \text{zł}$'
    steps:
      - text: 'Po obniżce zostaje cała stara cena bez $20\%$:'
        eq: '100\% - 20\% = 80\% = 0{,}8'
        op: 'Mnożymy starą cenę przez $0{,}8$'
        why: 'Wziąć $80\%$ liczby to pomnożyć ją przez $\frac{80}{100} = 0{,}8$.'
    final: '180\ \text{zł} \cdot 0{,}8 = 144\ \text{zł}'
result: 'Kurtka po podwyżce kosztuje **$230\ \text{zł}$**, a plecak po obniżce **$144\ \text{zł}$** – każdy rachunek zamyka się w jednym mnożeniu!'
```

| opis zmiany | ile procent zostaje | mnożnik | przykład dla $100\ \text{zł}$ |
|---|---|---|---|
| podwyżka o $8\%$ | $108\%$ | $\cdot 1{,}08$ | $108\ \text{zł}$ |
| podwyżka o $25\%$ | $125\%$ | $\cdot 1{,}25$ | $125\ \text{zł}$ |
| podwyżka o $100\%$ | $200\%$ | $\cdot 2$ | $200\ \text{zł}$ (cena się podwaja!) |
| obniżka o $10\%$ | $90\%$ | $\cdot 0{,}9$ | $90\ \text{zł}$ |
| obniżka o $35\%$ | $65\%$ | $\cdot 0{,}65$ | $65\ \text{zł}$ |

Teraz spójrz, jak elegancko mnożniki rozwiązują zagadkę naszej deskorolki ($+20\%$, a potem $-20\%$):

$$
x \cdot 1{,}2 \cdot 0{,}8 = 0{,}96 \cdot x
$$

Niezależnie od ceny wyjściowej $x$, zostaje **$96\%$**, czyli cena spada o $4\%$! A co jeśli najpierw byłaby obniżka o $20\%$, a dopiero potem podwyżka o $20\%$? Mnożenie jest przemienne: $x \cdot 0{,}8 \cdot 1{,}2 = 0{,}96 \cdot x$ – wynik jest identyczny!

```callout
kind: zapamietaj
title: Kolejne procenty się mnożą, a nie dodają!
text: 'Dwie kolejne obniżki po $10\%$ to **nie jest** obniżka o $20\%$. Mnożniki się mnożą: $0{,}9 \cdot 0{,}9 = 0{,}81$, czyli zostaje $81\%$ ceny – łączna obniżka wynosi $19\%$. Podobnie dwie podwyżki po $10\%$ dają $1{,}1 \cdot 1{,}1 = 1{,}21$, czyli łączny wzrost o $21\%$!'
```

## Największa pułapka szkolna: cena PRZED zmianą

Oto zadanie, na którym potyka się mnóstwo dorosłych na wyprzedażach:

**Buty po obniżce o $20\%$ kosztują $240\ \text{zł}$. Ile kosztowały przed obniżką?**

```scene
model: matematyka/punkty-procentowe
title: Cena sprzed obniżki – 240 zł to 80%
caption: 'Górny pasek to stara cena (100%, 10 klocków po 10%), dolny – cena po obniżce w tej samej skali. Przełącznik pokazuje pułapkę „dodaj 20% do nowej ceny”.'
height: 460
params: { tryb: cofanie, znany: 80, wartosc: 240, nazwaCalosci: 'cena przed obniżką', nazwaZnana: 'po obniżce o 20%' }
controls:
  - { id: etap, label: Krok rozwiązania, type: slider, min: 0, max: 3, step: 1, value: 3 }
  - { id: pulapka, label: Pokaż pułapkę, type: toggle, value: false }
steps:
  - title: 240 zł to 80% starej ceny
    text: 'Obniżka zabrała $20\%$ **starej** ceny. Zostało $80\%$ – i to właśnie te $240\ \text{zł}$.'
    focus: znane
    state: { etap: 0, pulapka: false }
  - title: 'Pułapka: +20% od 240 zł'
    text: '$240 \cdot 1{,}2 = 288\ \text{zł}$ – ale te $20\%$ policzono od $240\ \text{zł}$, a nie od starej ceny. Różowy pasek nie sięga $100\%$, a próba $288 \cdot 0{,}8 = 230{,}40\ \text{zł}$ się nie zgadza.'
    focus: pulapka
    state: { etap: 0, pulapka: true }
  - title: Zejdź do 1%
    text: '$80\%$ to $240\ \text{zł}$, więc $1\% = 240 : 80 = 3\ \text{zł}$.'
    focus: jeden-procent
    state: { etap: 1, pulapka: false }
  - title: Cała stara cena
    text: '$100\% = 3 \cdot 100 = 300\ \text{zł}$. Krócej: dzielimy przez mnożnik zmiany, $240 : 0{,}8 = 300\ \text{zł}$.'
    focus: calosc
    state: { etap: 2, pulapka: false }
  - title: Sprawdź w przód
    text: '$300 \cdot 0{,}8 = 240\ \text{zł}$ – zgadza się.'
    focus: sprawdzenie
    state: { etap: 3, pulapka: false }
  - title: Rower po podwyżce o 15%
    text: 'Teraz nowa cena to $115\%$ starej, więc pasek jest dłuższy niż $100\%$. $1\% = 1380 : 115 = 12\ \text{zł}$, a $100\% = 1200\ \text{zł}$ (krócej: $1380 : 1{,}15$).'
    state: { znany: 115, wartosc: 1380, nazwaCalosci: 'cena przed podwyżką', nazwaZnana: 'po podwyżce o 15%', etap: 3, pulapka: false }
parts:
  - id: calosc
    name: Stara cena = 100%
    text: 'Cena przed zmianą to baza – $100\%$. Pasek wypełnia się, gdy ją policzymy.'
  - id: znane
    name: Nowa cena
    text: 'Cena po zmianie jako procent starej ceny: po obniżce o $20\%$ – $80\%$, po podwyżce o $15\%$ – $115\%$.'
  - id: jeden-procent
    name: Jeden procent
    text: 'Nową cenę dzielimy przez liczbę procentów, które stanowi.'
  - id: pulapka
    name: Pułapka
    text: 'Dodanie tego samego procentu do nowej ceny liczy go od złej bazy – wynik nie dochodzi do starej ceny.'
  - id: sprawdzenie
    name: Rachunek i sprawdzenie
    text: 'Aby cofnąć zmianę, dzielimy przez mnożnik zmiany, a potem sprawdzamy w przód.'
```

Pierwszy odruch podpowiada: *„Skoro było $-20\%$, to dodam $20\%$ do $240\ \text{zł}$!”* Sprawdźmy, co wtedy wyjdzie: $240 \cdot 1{,}2 = 288\ \text{zł}$. A teraz zróbmy próbę: jeśli buty kosztowały $288\ \text{zł}$ i staniały o $20\%$, to ich nowa cena to $288 \cdot 0{,}8 = 230{,}40\ \text{zł}$ – **nie zgadza się z $240\ \text{zł}$!**

Dlaczego ta droga zawiodła? Bo $20\%$ było liczone od **starej, nieznanej ceny ($100\%$)**, a nie od $240\ \text{zł}$! Kwota $240\ \text{zł}$ to już tylko **$80\%$** starej ceny.

```steps
title: 'Jak bezbłędnie cofnąć obniżkę lub podwyżkę?'
steps:
  - icon: 🏷️
    title: 'Krok 1: Nazwij starą cenę jako 100% (albo x)'
    text: 'Zawsze stara cena (ta PRZED zmianą) jest bazą $100\%$.'
  - icon: 🔄
    title: 'Krok 2: Zapisz mnożnik zmiany'
    text: 'Dla obniżki o $20\%$ nowa cena to $80\% = 0{,}8$ starej ceny. Zatem $0{,}8 \cdot x = 240\ \text{zł}$.'
  - icon: ➗
    title: 'Krok 3: Podziel przez mnożnik (cofnij mnożenie!)'
    text: 'Skoro mnożyliśmy przez $0{,}8$, żeby pójść do przodu, to żeby wrócić, dzielimy przez $0{,}8$: po przesunięciu przecinka liczymy $2400 : 8$, co daje $x = 300\ \text{zł}$.'
  - icon: ✅
    title: 'Krok 4: Sprawdź w przód'
    text: 'Obniżamy $300\ \text{zł}$ o $20\%$: $300 \cdot 0{,}8 = 240\ \text{zł}$. Idealnie!'
done: Aby cofnąć zmianę, DZIEL przez mnożnik zmiany!
```

Przetestujmy ten sam schemat na podwyżce:

```derivation
title: 'Przykład – cena roweru sprzed podwyżki'
intro: 'Rower po podwyżce o $15\%$ kosztuje $1380\ \text{zł}$. Ile kosztował przed podwyżką?'
task: '1{,}15 \cdot x = 1380'
idea: 'Stara cena $x$ to $100\%$, a po podwyżce o $15\%$ mamy $115\%$ starej ceny, czyli $1{,}15 \cdot x$. Podwyżkę cofamy działaniem odwrotnym: skoro cenę pomnożono przez $1{,}15$, dzielimy przez $1{,}15$.'
steps:
  - eq: '1{,}15 \cdot x = 1380'
    op: 'Dzielimy obie strony równania przez $1{,}15$'
    why: 'Jak na wadze: dzielimy obie szalki przez tę samą liczbę, więc równowaga zostaje. Dzielenie cofa mnożenie przez $1{,}15$ i po lewej zostaje samo $x$.'
  - eq: 'x = 1380 : 1{,}15'
    op: 'Przesuwamy przecinek o dwa miejsca w prawo w obu liczbach'
    why: 'Iloraz się nie zmienia, gdy obie liczby pomnożymy przez to samo – tak jak $6 : 2 = 60 : 20$. Mnożąc obie przez $100$, pozbywamy się przecinka w dzielniku ($1{,}15 \to 115$).'
  - eq: 'x = 138\,000 : 115 = 1200'
    note: 'Bo $115 \cdot 12 = 1380$, więc $115 \cdot 1200 = 138\,000$. Sprawdzenie w przód: $15\%$ z $1200\ \text{zł}$ to $180\ \text{zł}$, a $1200 + 180 = 1380\ \text{zł}$. Bez pudła!'
final: 'x = 1200\ \text{zł}'
result: 'Przed podwyżką rower kosztował dokładnie **$1200\ \text{zł}$**.'
```

## Procent kontra punkt procentowy

W wiadomościach gospodarczych często słyszysz zdania typu: *„Inflacja spadła z $10\%$ do $8\%$”* albo *„Oprocentowanie lokaty wzrosło z $4\%$ do $5\%$”*. Jak opisać taką zmianę, żeby nikogo nie wprowadzić w błąd?

```scene
model: matematyka/punkty-procentowe
title: Punkty procentowe kontra procenty
caption: 'Każda kratka to 1 punkt procentowy. Różnica kratek na osi to punkty procentowe, a ta sama różnica w porównaniu ze starą wartością – zmiana w procentach.'
height: 460
params: { tryb: pp }
controls:
  - id: przyklad
    label: Przykład
    type: choice
    value: '10-8'
    options:
      - { value: '10-8', label: inflacja }
      - { value: '4-5', label: lokata }
      - { value: '25-20', label: poparcie }
      - { value: '4-6', label: bezrobocie }
  - { id: etap, label: Krok, type: slider, min: 0, max: 2, step: 1, value: 2 }
  - { id: pulapka, label: Pokaż pułapkę, type: toggle, value: false }
steps:
  - title: 'Inflacja: z 10% do 8%'
    text: 'Przed: $10$ kratek, po: $8$ kratek. Każda kratka to $1$ punkt procentowy.'
    focus: przed
    state: { przyklad: '10-8', etap: 0, pulapka: false }
  - title: Różnica – punkty procentowe
    text: 'Odległość na osi procentów: $10 - 8 = 2$. To **2 punkty procentowe** ($2\ \text{p.p.}$) – zwykła różnica dwóch procentów.'
    focus: punkty
    state: { przyklad: '10-8', etap: 1, pulapka: false }
  - title: Zmiana względna – procenty
    text: 'Ubyły $2$ kratki z $10$, które były na początku: $\frac{2}{10} = 20\%$. Inflacja spadła **o 20%**, czyli **o 2 punkty procentowe**.'
    focus: wzgledna
    state: { przyklad: '10-8', etap: 2, pulapka: false }
  - title: 'Pułapka: „spadła o 2%”'
    text: 'Spadek o $2\%$ z poziomu $10\%$ dałby $10\% \cdot 0{,}98 = 9{,}8\%$ – różowa kreska stoi daleko od $8\%$.'
    focus: pulapka
    state: { przyklad: '10-8', etap: 2, pulapka: true }
  - title: 'Lokata: z 4% do 5%'
    text: 'Wzrost o $1\ \text{p.p.}$, ale względnie aż o $\frac{1}{4} = 25\%$ – bo starą wartością jest tylko $4\%$.'
    state: { przyklad: '4-5', etap: 2, pulapka: false }
  - title: Dwa nagłówki, jedna zmiana
    text: 'Bezrobocie z $4\%$ do $6\%$: „wzrost o $2$ punkty procentowe” albo „skok o $50\%$”, bo $\frac{2}{4} = 50\%$. Oba zdania są prawdziwe.'
    state: { przyklad: '4-6', etap: 2, pulapka: false }
parts:
  - id: przed
    name: Wartość przed
    text: 'Stara wartość procentowa – tyle kratek po $1$ punkcie procentowym.'
  - id: po
    name: Wartość po
    text: 'Nowa wartość na tej samej osi procentów. Kratki, które ubyły, są przerywane, te, które przybyły – pełne.'
  - id: punkty
    name: Punkty procentowe
    text: 'Zwykła różnica dwóch wartości procentowych – odległość na osi.'
  - id: wzgledna
    name: Zmiana w procentach
    text: 'Ta sama różnica porównana z całą starą wartością (stara wartość = $100\%$).'
```

Spójrz na spadek inflacji z $10\%$ do $8\%$. Liczba $8$ jest mniejsza od $10$ o $2$, ale powiedzenie „inflacja spadła o $2\%$” byłoby **błędem**! Gdyby coś spadło o $2\%$ z poziomu $10\%$, to wynosiłoby $10\% \cdot 0{,}98 = 9{,}8\%$, a nie $8\%$!

Dlatego w statystyce i finansach mamy dwie osobne miary zmiany wielkości wyrażonych już w procentach:

```callout
kind: definicja
title: Punkt procentowy (p.p.) a procent (%)
text: '**Punkt procentowy ($\text{p.p.}$)** to zwykła różnica (odejmowanie) dwóch wartości procentowych. Natomiast **zmiana w procentach** mówi, jaką częścią starej wartości jest ta różnica.'
```

Zobacz to na konkretnych przykładach w tabeli:

| sytuacja | różnica w punktach procentowych ($\text{p.p.}$) | zmiana względna w procentach ($\%$) |
|---|---|---|
| inflacja spadła z $10\%$ do $8\%$ | $10 - 8 = 2\ \text{p.p.}$ (spadek o $2\ \text{p.p.}$) | $\frac{2}{10} \cdot 100\% = 20\%$ (spadek o $20\%$) |
| oprocentowanie wzrosło z $4\%$ do $5\%$ | $5 - 4 = 1\ \text{p.p.}$ (wzrost o $1\ \text{p.p.}$) | $\frac{1}{4} \cdot 100\% = 25\%$ (wzrost o $25\%$) |
| poparcie spadło z $25\%$ do $20\%$ | $25 - 20 = 5\ \text{p.p.}$ (spadek o $5\ \text{p.p.}$) | $\frac{5}{25} \cdot 100\% = 20\%$ (spadek o $20\%$) |

```callout
kind: ciekawostka
title: Jak media i reklamy wykorzystują tę różnicę?
text: 'Jeśli bezrobocie wzrosło z $4\%$ do $6\%$, jedna gazeta napisze spokojnie: „Wzrost o $2$ punkty procentowe”. Druga może dać sensacyjny nagłówek: „Bezrobocie skoczyło aż o $50\%$!” – bo $\frac{2}{4} = 50\%$. Oba zdania są matematycznie prawdziwe, ale wywołują zupełnie inne emocje!'
```

## Trening na pułapki procentowe

```flashcards
title: Szybkie fiszki o mnożnikach i punktach procentowych
cards:
  - { front: 'Przez jaką liczbę mnożymy cenę przy obniżce o $35\%$?', back: 'Przez $0{,}65$, bo zostaje $100\% - 35\% = 65\%$ ceny.' }
  - { front: 'Jak znaleźć cenę sprzed podwyżki o $20\%$, znając nową cenę $C$?', back: 'Podzielić nową cenę przez $1{,}2$, bo $1{,}2 \cdot x = C$, więc $x = C : 1{,}2$.' }
  - { front: 'Oprocentowanie wzrosło z $2\%$ do $3\%$. Ile to punktów procentowych, a ile procent?', back: 'Wzrosło o $1$ punkt procentowy, ale o $50\%$ (bo $\frac{1}{2} = 50\%$).' }
  - { front: 'Towar najpierw staniał o $30\%$, a potem podrożał o $30\%$. Ile procent ceny początkowej stanowi nowa cena?', back: '$0{,}7 \cdot 1{,}3 = 0{,}91$, czyli $91\%$ – cena spadła ostatecznie o $9\%$.' }
```

```reveal
title: 'Zadanie 1: Słuchawki po promocji'
prompt: 'Słuchawki bezprzewodowe po obniżce o $25\%$ kosztują $195\ \text{zł}$. Jaka była ich cena przed promocją?'
hint: 'Skoro cena spadła o $25\%$, to $195\ \text{zł}$ stanowi $75\% = 0{,}75$ ceny początkowej. Podziel $195$ przez $0{,}75$ (czyli pomnóż przez $\frac{4}{3}$).'
idea: 'Obniżka o $25\%$ zostawia $75\%$ starej ceny, więc $195\ \text{zł}$ to $0{,}75 \cdot x$. Obniżkę cofamy działaniem odwrotnym – a dzielenie przez $0{,}75 = \frac{3}{4}$ to mnożenie przez odwrotność $\frac{4}{3}$.'
steps:
  - text: 'Oznaczamy starą cenę przez $x$. Po obniżce o $25\%$ zostaje $75\%$ starej ceny.'
    eq: '0{,}75 \cdot x = 195'
    op: 'Zamieniamy $0{,}75$ na ułamek zwykły $\frac{3}{4}$'
    why: '$0{,}75 = \frac{75}{100}$, a po skróceniu przez $25$ to $\frac{3}{4}$. Z ułamkiem zwykłym łatwiej cofnąć mnożenie.'
  - eq: '\frac{3}{4} \cdot x = 195'
    op: 'Mnożymy obie strony równania przez $\frac{4}{3}$'
    why: 'Mnożymy obie szalki przez to samo, więc równowaga zostaje. A $\frac{4}{3} \cdot \frac{3}{4} = 1$ – po lewej zostaje samo $x$.'
  - eq: 'x = 195 \cdot \frac{4}{3}'
    op: 'Dzielimy $195$ przez $3$ (otrzymujemy $65$) i mnożymy przez $4$'
    why: 'Pomnożyć przez $\frac{4}{3}$ to podzielić przez $3$ i pomnożyć przez $4$. Zaczynamy od dzielenia, bo $195 : 3 = 65$ wychodzi bez reszty.'
  - eq: 'x = 65 \cdot 4 = 260'
    note: 'Sprawdzenie: $25\%$ z $260\ \text{zł}$ to $65\ \text{zł}$, a $260 - 65 = 195\ \text{zł}$.'
final: 'x = 260\ \text{zł}'
result: 'Przed promocją słuchawki kosztowały **$260\ \text{zł}$**.'
```

```reveal
title: 'Zadanie 2: Dwie podwyżki z rzędu'
prompt: 'Cena biletu miesięcznego wzrosła najpierw o $10\%$, a po roku kolejno o $10\%$. O ile procent łącznie wzrosła cena biletu w porównaniu z ceną sprzed dwóch lat?'
hint: 'Użyj mnożników zmiany: każda podwyżka o $10\%$ mnoży cenę przez $1{,}1$.'
idea: 'Podwyżka o $10\%$ to mnożenie ceny przez $1{,}1$ – cała cena ($100\%$) i jeszcze $10\%$. Dwie podwyżki to dwa takie mnożenia: druga liczy się od ceny już podniesionej, więc procentów nie wolno po prostu dodać.'
steps:
  - eq: 'x \cdot 1{,}1 \cdot 1{,}1'
    op: 'Mnożymy mnożniki'
    why: 'Kolejność mnożenia nie ma znaczenia, więc oba mnożniki możemy pomnożyć najpierw przez siebie: $1{,}1 \cdot 1{,}1 = 1{,}21$.'
  - eq: 'x \cdot 1{,}1 \cdot 1{,}1 = 1{,}21 \cdot x'
    op: 'Zamieniamy mnożnik na procenty'
    why: '$1{,}21 \cdot x$ to $121\%$ ceny sprzed dwóch lat. Ponad całość, czyli ponad $100\%$, jest $21\%$ – to łączny wzrost.'
  - eq: '121\% - 100\% = 21\%'
final: '\text{wzrost o } 21\%'
result: 'Cena wzrosła łącznie o **$21\%$**, a nie o $20\%$ – druga podwyżka liczyła się od ceny już większej.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Przez jaką liczbę trzeba pomnożyć cenę towaru, aby od razu otrzymać cenę po obniżce o $35\%$?'
    options:
      - text: '$0{,}65$'
        correct: true
      - text: '$0{,}35$'
        feedback: 'Mnożenie przez $0{,}35$ daje samą kwotę rabatu, a nie cenę do zapłaty. Po odjęciu $35\%$ zostaje $100\% - 35\% = 65\%$, czyli $0{,}65$.'
      - text: '$1{,}35$'
        feedback: 'Mnożenie przez $1{,}35$ odpowiada podwyżce o $35\%$, a tu mamy obniżkę.'
      - text: '$0{,}75$'
        feedback: 'Sprawdź odejmowanie: $100\% - 35\% = 65\%$, czyli mnożnik to $0{,}65$.'
    explanation: 'Od $100\%$ odejmujemy $35\%$: zostaje $65\%$, a w postaci dziesiętnej to mnożnik $0{,}65$.'
  - question: 'Rower po podwyżce o $25\%$ kosztuje $1500\ \text{zł}$. Ile kosztował przed podwyżką?'
    options:
      - text: '$1200\ \text{zł}$'
        correct: true
      - text: '$1125\ \text{zł}$'
        feedback: 'Tu odjęto $25\%$ od nowej ceny ($1500 \cdot 0{,}75$). To pułapka! Nowa cena to $125\%$ starej ceny, więc dzielimy: $1500 : 1{,}25 = 1200\ \text{zł}$.'
      - text: '$1475\ \text{zł}$'
        feedback: 'Procentów nie odejmujemy jak złotówek! Zapisz równanie $1{,}25 \cdot x = 1500$.'
      - text: '$1250\ \text{zł}$'
        feedback: 'Sprawdź w przód: $1250 \cdot 1{,}25 = 1562{,}50\ \text{zł}$, czyli za dużo. Podziel $1500$ przez $1{,}25$.'
    explanation: |
      Nowa cena to $125\%$ starej ceny $x$, więc zapisujemy równanie:

      $$
      1{,}25 \cdot x = 1500
      $$

      Aby cofnąć podwyżkę, dzielimy przez mnożnik $1{,}25$:

      $$
      x = 1500 : 1{,}25 = 1200\ \text{zł}
      $$
  - question: 'Cena gry komputerowej najpierw wzrosła o $10\%$, a po tygodniu zmalała o $10\%$. Jak nowa cena ma się do początkowej?'
    options:
      - text: 'Jest niższa o $1\%$.'
        correct: true
      - text: 'Jest dokładnie taka sama jak na początku.'
        feedback: 'Sprawdź mnożnikami: $1{,}1 \cdot 0{,}9 = 0{,}99$, czyli zostaje $99\%$ ceny początkowej.'
      - text: 'Jest wyższa o $1\%$.'
        feedback: 'Druga zmiana ($-10\%$) była liczona od większej kwoty, więc odjęto więcej niż wcześniej dodano. Wynik: $1{,}1 \cdot 0{,}9 = 0{,}99$.'
      - text: 'Jest niższa o $2\%$.'
        feedback: 'Pomnóż dokładnie: $1{,}1 \cdot 0{,}9 = 0{,}99$, a $100\% - 99\% = 1\%$.'
    explanation: |
      Mnożymy przez siebie oba mnożniki zmiany ($+10\%$ to $1{,}1$, a $-10\%$ to $0{,}9$):

      $$
      1{,}1 \cdot 0{,}9 = 0{,}99
      $$

      Zostaje $99\%$ ceny początkowej, więc cena spadła o:

      $$
      100\% - 99\% = 1\%
      $$
  - question: 'Stopa bezrobocia w pewnym mieście spadła z $8\%$ do $6\%$. Które zdanie opisuje tę zmianę poprawnie?'
    options:
      - text: 'Spadła o $2$ punkty procentowe, czyli o $25\%$.'
        correct: true
      - text: 'Spadła o $2\%$, czyli o $25$ punktów procentowych.'
        feedback: 'Odwrotnie! Zwykła różnica ($8 - 6 = 2$) to punkty procentowe, a ułamek $\frac{2}{8} = 25\%$ to zmiana w procentach.'
      - text: 'Spadła o $2$ punkty procentowe, czyli o $20\%$.'
        feedback: 'Sprawdź bazę porównania: dzielimy różnicę $2$ przez starą wartość $8$, więc $\frac{2}{8} = \frac{1}{4}$, czyli $25\%$.'
      - text: 'Spadła o $2$ punkty procentowe, czyli o $33{,}3\%$.'
        feedback: 'Bazą jest stara wartość ($8\%$), nie nowa ($6\%$). Dlatego liczymy $\frac{2}{8} = 25\%$.'
    explanation: |
      Różnica w punktach procentowych to zwykłe odejmowanie:

      $$
      8 - 6 = 2\ \text{p.p.}
      $$

      Zmianę względną w procentach liczymy względem starej wartości ($8\%$):

      $$
      \frac{2}{8} \cdot 100\% = 25\%
      $$
  - question: 'Kurtka kosztowała $400\ \text{zł}$. Sklep najpierw obniżył jej cenę o $20\%$, a na koniec sezonu jeszcze o $10\%$ od nowej ceny. Ile kosztuje kurtka po obu obniżkach?'
    options:
      - text: '$288\ \text{zł}$'
        correct: true
      - text: '$280\ \text{zł}$'
        feedback: 'To byłoby po jednej obniżce o $30\%$. Tutaj druga obniżka działa na już obniżoną cenę: $400 \cdot 0{,}8 = 320\ \text{zł}$, a potem $320 \cdot 0{,}9 = 288\ \text{zł}$.'
      - text: '$300\ \text{zł}$'
        feedback: 'Policz krok po kroku: najpierw $400 \cdot 0{,}8 = 320\ \text{zł}$, a następnie $320 \cdot 0{,}9 = 288\ \text{zł}$.'
      - text: '$310\ \text{zł}$'
        feedback: 'Po pierwszej obniżce zostaje $320\ \text{zł}$, a $10\%$ z $320\ \text{zł}$ to $32\ \text{zł}$ (nie $10\ \text{zł}$!). Zatem $320 - 32 = 288\ \text{zł}$.'
    explanation: |
      Po pierwszej obniżce o $20\%$ mnożymy cenę przez $0{,}8$:

      $$
      400\ \text{zł} \cdot 0{,}8 = 320\ \text{zł}
      $$

      Po drugiej obniżce o $10\%$ mnożymy nową cenę przez $0{,}9$:

      $$
      320\ \text{zł} \cdot 0{,}9 = 288\ \text{zł}
      $$
```

## Podsumowanie

- **Mnożnik zmiany** pozwala policzyć cenę w jednym kroku: podwyżka o $p\%$ to mnożenie przez $1 + \frac{p}{100}$, a obniżka o $p\%$ to mnożenie przez $1 - \frac{p}{100}$.
- Aby wyznaczyć **cenę sprzed zmiany**, nie dodawaj ani nie odejmuj tego samego procentu od nowej ceny – **podziel nową cenę przez mnożnik zmiany**.
- Przy kilku zmianach z rzędu **mnożymy mnożniki**: $+20\%$ i $-20\%$ daje $1{,}2 \cdot 0{,}8 = 0{,}96$ (czyli spadek o $4\%$), niezależnie od kolejności zmian.
- **Punkt procentowy ($\text{p.p.}$)** to prosta różnica dwóch procentów (np. z $10\%$ do $8\%$ to $-2\ \text{p.p.}$), natomiast **zmiana w procentach** to stosunek tej różnicy do wartości początkowej ($\frac{2}{10} = 20\%$).
