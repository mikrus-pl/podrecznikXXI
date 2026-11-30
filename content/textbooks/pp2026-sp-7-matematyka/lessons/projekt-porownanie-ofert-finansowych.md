---
title: "Projekt: porównujemy oferty finansowe za pomocą arkusza"
requirements: ["kl7-8.p1.2", "kl7-8.1.2", "kl7-8.1.12"]
minutes: 45
status: szkic
goals:
  - 'zbierzesz i uporządkujesz rzeczywiste dane z ofert finansowych lub telekomunikacyjnych,'
  - 'zbudujesz w arkuszu kalkulacyjnym własną tabelę z formułami liczącymi łączny koszt lub realny zysk netto,'
  - 'wykryjesz ukryte koszty (opłaty aktywacyjne, obowiązkowe ubezpieczenia, płatne konta) schowane w „drobnym druku”,'
  - 'zaprezentujesz uzasadniony matematycznie wybór najkorzystniejszej oferty.'
keywords: [projekt, arkusz kalkulacyjny, porównanie ofert, formuła, ukryte koszty, raty, lokata, abonament]
---

## Reklama mówi jedno, arkusz kalkulacyjny pokazuje prawdę

Na billboardach i w internecie oferty finansowe zawsze wyglądają świetnie: **„Pół roku abonamentu za $0\ \text{zł}$!”**, **„Raty $0\%$!”**, **„Lokata aż $6\%$!”**. Dlaczego więc dwie osoby kupujące ten sam telefon albo zakładające lokatę na tę samą kwotę potrafią wyjść na tym zupełnie inaczej?

Bo w finansach liczy się **całkowity bilans** za cały okres umowy – razem z opłatą aktywacyjną, obowiązkowym ubezpieczeniem, opłatą za prowadzenie konta i podatkiem Belki. W tym projekcie pracujecie w małych zespołach ($2$–$4$ osoby) jako **niezależni doradcy finansowi**: zbieracie prawdziwe oferty z internetu lub ulotek, przeliczacie je w arkuszu kalkulacyjnym i wydajecie jasną rekomendację.

## Krok 1: Wybierzcie ścieżkę projektu

Każdy zespół wybiera **jedną** z czterech poniższych ścieżek i zbiera po **3 prawdziwe oferty** od różnych firm lub banków (można też użyć ofert ze stron porównywarek finansowych):

| ścieżka | co porównujecie? | kluczowe pytanie projektu |
|---|---|---|
| **A. Abonamenty lub pakiety na kartę** | $3$ oferty operatorów komórkowych na $12$ lub $24$ miesiące | Który pakiet ma najniższy łączny koszt przez $2$ lata (z aktywacją i okresem promocyjnym)? |
| **B. Zakup sprzętu na raty kontra gotówka** | Ten sam sprzęt (np. laptop za ok. $3000\ \text{zł}$) w $3$ opcjach: gotówka, raty $0\%$ i kredyt ratalny | Ile naprawdę dopłacamy przy ratach i czy w „ratach $0\%$” kryje się obowiązkowe ubezpieczenie? |
| **C. Lokaty i konta oszczędnościowe** | $3$ roczne lokaty dla kwoty np. $10\,000\ \text{zł}$ | Która lokata daje najwyższy realny zysk netto po podatku Belki i ewentualnej opłacie za konto? |
| **D. Konta młodzieżowe ($13$–$17$ lat)** | $3$ rachunki bankowe dla młodzieży przez $12$ miesięcy | Jakie opłaty pojawią się przy typowym korzystaniu (karta, bankomaty, przelewy, płatności za granicą)? |

## Krok 2: Zobaczcie wzorcową analizę trzech pułapek

Zanim otworzycie arkusz, przyjrzyjcie się trzem krótkim przykładom pokazującym, jak łatwo pomylić się bez przeliczenia całości.

```scene
model: matematyka/lokata-i-podatek
title: Pułapki 1 i 2 – policz całość, nie hasło
caption: 'Każda oferta to pasek wszystkich wpłat na wspólnej skali złotych: jasne klocki – miesiące lub raty, fioletowe – opłaty jednorazowe, różowe – dopłaty ukryte w racie. Niebieska linia to cena gotówką.'
height: 460
params: { tryb: kredyt }
controls:
  - id: przyklad
    label: Pułapka
    type: choice
    value: abonament
    options:
      - { value: abonament, label: '„pół roku za darmo”' }
      - { value: laptop, label: '„raty 0%”' }
  - { id: wiersze, label: Liczba ofert, type: slider, min: 1, max: 3, step: 1, value: 3 }
  - { id: zaplacone, label: Wpłacone miesiące, type: slider, min: 0, max: 24, step: 1, value: 24 }
steps:
  - title: 'Plan A: 24 × 35 zł'
    text: 'Plan A: przez $24$ miesiące po $35\ \text{zł}$. Każdy klocek to jeden miesiąc – razem $24 \cdot 35 = 840\ \text{zł}$.'
    focus: raty
    state: { przyklad: abonament, wiersze: 1, zaplacone: 24 }
  - title: 'Plan B: „pół roku gratis”'
    text: 'Plan B: aktywacja $49\ \text{zł}$ (fioletowy klocek), $6$ miesięcy po $0\ \text{zł}$ – na skali złotych nie zajmują miejsca – i $18$ miesięcy po $45\ \text{zł}$.'
    focus: oplaty
    state: { przyklad: abonament, wiersze: 2, zaplacone: 24 }
  - title: Który dłuższy?
    text: '$49 + 18 \cdot 45 = 859\ \text{zł}$ – o $19\ \text{zł}$ więcej niż Plan A, mimo hasła „pół roku gratis”.'
    focus: koszt
    state: { przyklad: abonament, wiersze: 2, zaplacone: 24 }
  - title: 'Laptop: „raty 0%”'
    text: 'Oferta 1: $12$ rat po $250\ \text{zł}$, ale do każdej doliczana jest obowiązkowa ochrona $18\ \text{zł}$ (różowe paski). Razem $3216\ \text{zł}$ – więcej niż $3000\ \text{zł}$ gotówką.'
    state: { przyklad: laptop, wiersze: 1, zaplacone: 24 }
  - title: Kredyt z prowizją
    text: 'Oferta 2: prowizja $150\ \text{zł}$ i $12$ rat po $260\ \text{zł}$, razem $3270\ \text{zł}$.'
    focus: oplaty
    state: { przyklad: laptop, wiersze: 2, zaplacone: 24 }
  - title: Gotówka z rabatem
    text: 'Oferta 3: $3000 \cdot 0{,}95 = 2850\ \text{zł}$. Klamry pokazują różnicę względem ceny gotówką: $+216$, $+270$ i $-150\ \text{zł}$.'
    focus: koszt
    state: { przyklad: laptop, wiersze: 3, zaplacone: 24 }
parts:
  - id: raty
    name: Raty i miesiące
    text: 'Jeden jasny klocek to jedna miesięczna wpłata.'
  - id: oplaty
    name: Opłaty i dopłaty
    text: 'Opłaty jednorazowe (aktywacja, prowizja) są fioletowe, dopłaty doliczane do każdej raty – różowe.'
  - id: cena-gotowka
    name: Cena gotówką
    text: 'Punkt odniesienia: ile kosztuje laptop przy płatności od razu.'
  - id: koszt
    name: Różnica
    text: 'Klamra pokazuje, o ile oferta jest droższa (albo tańsza) od ceny gotówką lub od drugiej oferty.'
  - id: rachunek
    name: Rachunek
    text: 'Łączny koszt każdej oferty w jednym działaniu – tak jak formuła w arkuszu.'
```

### Pułapka 1: „Pół roku za darmo!” w abonamencie

Porównajmy dwie $24$-miesięczne umowy na telefon:
- **Plan A:** aktywacja $0\ \text{zł}$, abonament $35\ \text{zł/mies.}$ przez wszystkie $24$ miesiące.
- **Plan B:** aktywacja $49\ \text{zł}$, pierwsze $6$ miesięcy za $0\ \text{zł}$, kolejne $18$ miesięcy po $45\ \text{zł}$.

```derivation
title: 'Łączny koszt obu abonamentów'
idea: 'Uczciwie porównać oferty to policzyć **wszystkie** opłaty za cały czas umowy ($24$ miesiące) – a nie patrzeć tylko na cenę miesięczną czy hasło „gratis”.'
parts:
  - label: 'a) Plan A – bez aktywacji'
    task: '24 \cdot 35\ \text{zł}'
    final: '24 \cdot 35\ \text{zł} = 840\ \text{zł}'
  - label: 'b) Plan B – aktywacja i $18$ płatnych miesięcy'
    task: '49 + 18 \cdot 45'
    steps:
      - eq: '49 + 18 \cdot 45'
        op: 'Najpierw mnożenie: $18 \cdot 45 = 810$'
        why: 'Mnożenie wykonujemy przed dodawaniem. Tu ma to sens: $18 \cdot 45$ to koszt samych płatnych miesięcy, a $49\ \text{zł}$ aktywacji płacimy tylko raz. Pierwsze $6$ miesięcy kosztuje $0\ \text{zł}$, więc ich nie doliczamy.'
      - eq: '49 + 810 = 859\ \text{zł}'
    final: '49 + 18 \cdot 45 = 859\ \text{zł}'
  - label: 'c) O ile droższy jest Plan B?'
    task: '859\ \text{zł} - 840\ \text{zł}'
    final: '859\ \text{zł} - 840\ \text{zł} = 19\ \text{zł}'
result: 'Mimo kuszącego hasła „pół roku gratis”, **Plan B jest droższy o $19\ \text{zł}$**!'
```

### Pułapka 2: „Raty 0%” z obowiązkową ochroną

Laptop kosztuje $3000\ \text{zł}$. Porównujemy trzy oferty na $12$ miesięcy:

| oferta | wpłata początkowa / prowizja | rata miesięczna | łączna kwota do zapłaty | całkowity koszt (względem $3000\ \text{zł}$) |
|---|---|---|---|---|
| **1. „Raty $0\%$” + ubezpieczenie $18\ \text{zł/mies.}$** | $0\ \text{zł}$ | $250 + 18 = 268\ \text{zł}$ | $12 \cdot 268 = 3216\ \text{zł}$ | $+216\ \text{zł}$ ($+7{,}2\%$) |
| **2. Kredyt z prowizją** | $150\ \text{zł}$ | $260\ \text{zł}$ | $150 + 12 \cdot 260 = 3270\ \text{zł}$ | $+270\ \text{zł}$ ($+9\%$) |
| **3. Gotówka z rabatem $5\%$** | $2850\ \text{zł}$ | $0\ \text{zł}$ | $2850\ \text{zł}$ | $-150\ \text{zł}$ (oszczędność!) |

### Pułapka 3: Wyższy procent na lokacie, mniejszy zysk na rękę

```scene
model: matematyka/lokata-i-podatek
title: Pułapka 3 – wyższy procent, mniej na rękę
caption: 'Dwie lokaty na wspólnej skali złotych: zielone – zysk na rękę, fioletowe – podatek od odsetek, różowe – opłata za konto. Suwak kwoty to test „co jeśli?”.'
height: 440
params: { tryb: lokata, kapital: 10000, stopa: 5.5, konto: 0, porownaj: '6;8' }
controls:
  - { id: kapital, label: Kwota lokaty, type: slider, min: 5000, max: 40000, step: 5000, value: 10000, unit: zł }
  - { id: etap, label: Krok, type: slider, min: 1, max: 4, step: 1, value: 4 }
steps:
  - title: Odsetki brutto
    text: 'Na $10\,000\ \text{zł}$ lokata A ($5{,}5\%$) daje $550\ \text{zł}$, lokata B ($6\%$) – $600\ \text{zł}$. Na razie B wygląda lepiej.'
    focus: lokata-b
    state: { kapital: 10000, etap: 1 }
  - title: Podatek od odsetek
    text: 'Obie tracą $19\%$ odsetek: A – $104{,}50\ \text{zł}$, B – $114\ \text{zł}$. Zostaje $445{,}50\ \text{zł}$ i $486\ \text{zł}$.'
    focus: lokata-a
    state: { kapital: 10000, etap: 2 }
  - title: Płatne konto
    text: 'Lokata B wymaga konta za $8\ \text{zł}$ miesięcznie: $12 \cdot 8 = 96\ \text{zł}$ zabiera część zysku. Zostaje $390\ \text{zł}$.'
    focus: lokata-b
    state: { kapital: 10000, etap: 3 }
  - title: Wynik
    text: 'Lokata A daje o $55{,}50\ \text{zł}$ więcej na rękę, choć ma niższe oprocentowanie.'
    focus: rachunek
    state: { kapital: 10000, etap: 4 }
  - title: Co jeśli kwota jest większa?
    text: 'Przy $30\,000\ \text{zł}$ stała opłata za konto waży mniej: A daje $1336{,}50\ \text{zł}$, B – $1458 - 96 = 1362\ \text{zł}$. Wynik zależy od kwoty – dlatego w arkuszu warto sprawdzić kilka wariantów.'
    state: { kapital: 30000, etap: 4 }
parts:
  - id: lokata-a
    name: Lokata A
    text: '$5{,}5\%$ w skali roku, darmowe konto.'
  - id: lokata-b
    name: Lokata B
    text: '$6\%$ w skali roku, ale konto kosztuje $8\ \text{zł}$ miesięcznie.'
  - id: rachunek
    name: Rachunek
    text: 'Zysk na rękę = odsetki $\cdot\ 0{,}81$ minus opłaty za konto – jak formuła `=B2*C2*0,81-D2*12`.'
```

Wpłacamy $10\,000\ \text{zł}$ na rok i porównujemy dwie oferty:
- **Lokata A:** $5{,}5\%$ w skali roku, darmowe konto ($0\ \text{zł}$).
- **Lokata B:** $6{,}0\%$ w skali roku, ale wymaga płatnego konta za $8\ \text{zł/mies.}$ ($96\ \text{zł/rok}$).

```derivation
title: 'Realny zysk z obu lokat'
idea: 'Odsetki to procent kapitału ($10\,000\ \text{zł}$ na rok): $5{,}5\% = 0{,}055$, $6\% = 0{,}06$. Od odsetek pobierany jest podatek Belki – $19\%$, więc na rękę zostaje $100\% - 19\% = 81\%$ odsetek, czyli mnożymy je przez $0{,}81$. Na koniec odejmujemy opłaty za konto.'
parts:
  - label: 'a) Lokata A – $5{,}5\%$, darmowe konto'
    task: '10\,000\ \text{zł} \cdot 0{,}055 \cdot 0{,}81'
    steps:
      - eq: '10\,000\ \text{zł} \cdot 0{,}055 = 550\ \text{zł}'
        op: 'Uwzględniamy podatek: mnożymy przez $0{,}81$'
        why: 'Podatek zabiera $19\%$ odsetek, więc zostaje $81\%$ z $550\ \text{zł}$. Mnożenie przez $0{,}81$ od razu daje to, co zostaje – bez osobnego liczenia podatku i odejmowania.'
      - eq: '550\ \text{zł} \cdot 0{,}81 = 445{,}50\ \text{zł}'
    final: '\text{zysk A} = 445{,}50\ \text{zł}'
  - label: 'b) Lokata B – $6\%$, konto za $8\ \text{zł/mies.}$'
    task: '10\,000\ \text{zł} \cdot 0{,}06 \cdot 0{,}81 - 12 \cdot 8\ \text{zł}'
    steps:
      - eq: '10\,000\ \text{zł} \cdot 0{,}06 = 600\ \text{zł}'
        op: 'Uwzględniamy podatek: mnożymy przez $0{,}81$'
        why: 'Tak samo jak w lokacie A: po podatku Belki zostaje $81\%$ odsetek.'
      - eq: '600\ \text{zł} \cdot 0{,}81 = 486\ \text{zł}'
        op: 'Odejmujemy roczną opłatę za konto: $12 \cdot 8\ \text{zł} = 96\ \text{zł}$'
        why: 'Płatne konto jest warunkiem tej lokaty – bez niego nie byłoby tych odsetek, więc jego koszt pomniejsza zysk.'
      - eq: '486\ \text{zł} - 96\ \text{zł} = 390\ \text{zł}'
    final: '\text{zysk B} = 390\ \text{zł}'
  - label: 'c) O ile więcej daje lokata A?'
    task: '445{,}50\ \text{zł} - 390\ \text{zł}'
    final: '445{,}50\ \text{zł} - 390\ \text{zł} = 55{,}50\ \text{zł}'
result: 'Wyższe oprocentowanie w reklamie dało ostatecznie aż o **$55{,}50\ \text{zł}$ mniej** na rękę!'
```

## Krok 3: Jak zbudować arkusz kalkulacyjny?

Otwórzcie dowolny arkusz kalkulacyjny (LibreOffice Calc, Arkusze Google lub Excel). Najważniejsza zasada: **nie wpisujcie gotowych wyników z ręki – niech liczą formuły!** Wtedy po zmianie kwoty lub czasu umowy cała tabela przeliczy się w ułamku sekundy.

```steps
title: 'Plan realizacji projektu w 5 etapach'
steps:
  - icon: 🔍
    title: 'Etap 1: Zbieranie danych i sprawdzenie „drobnego druku”'
    text: 'Zapiszcie dokładnie źródło każdej z $3$ ofert (nazwę firmy, datę sprawdzenia) oraz wszystkie opłaty: stałe, jednorazowe, promocyjne i warunki bezpłatności.'
  - icon: 📊
    title: 'Etap 2: Ujednolicenie okresu porównania'
    text: 'Wszystkie $3$ oferty sprowadźcie do **tego samego horyzontu czasu** (np. dokładnie $12$ albo $24$ miesiące) i tej samej kwoty bazowej.'
  - icon: 🧮
    title: 'Etap 3: Wpisanie formuł do arkusza'
    text: 'Przykładowa formuła łącznego kosztu abonamentu z kolumn B (aktywacja), C (miesięczna opłata), D (liczba płatnych miesięcy): `=B2+C2*D2`. Dla lokaty rocznej z kolumn B (kapitał), C (oprocentowanie), D (opłata miesięczna za konto): `=B2*C2*0,81-D2*12`.'
  - icon: 📈
    title: 'Etap 4: Wykres porównawczy i test „co jeśli?”'
    text: 'Dodajcie prosty wykres kolumnowy porównujący łączny koszt lub realny zysk wszystkich $3$ ofert. Sprawdźcie też, czy wybór zmieni się np. przy dwukrotnie większej kwocie lokaty.'
  - icon: 🎤
    title: 'Etap 5: Krótka prezentacja (3–4 minuty)'
    text: 'Przedstawcie klasie tabelę, wykres, jedną wykrytą pułapkę oraz jednoznaczną odpowiedź: **którą ofertę polecacie i dlaczego?**'
done: Macie gotowy raport finansowy oparty na twardych liczbach!
```

```callout
kind: wskazowka
title: Jak zapisać procenty w arkuszu kalkulacyjnym?
text: 'Jeśli w komórce `C2` wpiszesz `5,5%` (albo `0,055` i ustawisz format procentowy), arkusz sam potraktuje tę liczbę jako $0{,}055$. Wtedy formuła `=B2*C2` od razu obliczy $5{,}5\%$ kwoty z komórki `B2`! W polskich ustawieniach arkusza używaj **przecinka** jako separatora dziesiętnego (`0,81`).'
```

## Kryteria oceny projektu

Zanim oddacie arkusz i wyjdziecie na środek klasy, sprawdźcie swoją pracę według poniższej listy kontrolnej:

1. **Rzetelność danych:** Czy wszystkie $3$ oferty mają podane źródło, datę i komplet parametrów (w tym opłaty ukryte)?
2. **Poprawność formuł:** Czy wyniki w kolumnie końcowej są wyliczone przez formuły (a nie wpisane ręcznie jako liczby) i poprawnie uwzględniają procenty, raty lub podatek Belki?
3. **Uczciwe porównanie:** Czy wszystkie oferty są przeliczone dla tej samej kwoty i tego samego okresu czasu?
4. **Wnioski i prezentacja:** Czy rekomendacja wynika wprost z obliczeń i jasno wskazuje, w jakich warunkach oferta jest najlepsza?

```reveal
title: 'Minićwiczenie przed startem: sprawdź własną formułę'
prompt: 'W arkuszu kalkulacyjnym w komórce `A2` wpisano cenę roweru ($2400$), w `B2` liczbę rat ($12$), w `C2` wysokość jednej raty ($215$), a w `D2` jednorazową prowizję ($90$). Napisz dwie formuły: (1) na łączną kwotę do zapłaty w `E2` oraz (2) na całkowity koszt kredytu w procentach ceny roweru w `F2`.'
hint: 'Łączna kwota to prowizja plus iloczyn liczby rat i jednej raty. Procentowy koszt kredytu to różnica między `E2` a `A2`, podzielona przez `A2`.'
idea: 'Formuła w arkuszu to ten sam rachunek co na kartce, tylko zamiast liczb stoją adresy komórek. Arkusz trzyma się kolejności działań: najpierw nawiasy, potem mnożenie i dzielenie, na końcu dodawanie i odejmowanie.'
parts:
  - label: '(1) Łączna kwota – komórka `E2`'
    task: '12 \cdot 215 + 90'
    steps:
      - text: 'Wpisujemy formułę `=B2*C2+D2` i sprawdzamy jej wynik:'
        eq: '12 \cdot 215 + 90'
        op: 'Najpierw mnożenie: $12 \cdot 215 = 2580$'
        why: 'Mnożenie wykonuje się przed dodawaniem – w arkuszu tak samo jak w matematyce. I ma to sens: płacimy $12$ rat po $215\ \text{zł}$, a prowizję tylko raz.'
      - eq: '2580 + 90 = 2670\ \text{zł}'
    final: '\text{E2} = 2670\ \text{zł}'
  - label: '(2) Koszt kredytu w procentach – komórka `F2`'
    task: '\frac{2670 - 2400}{2400}'
    steps:
      - text: 'Wpisujemy formułę `=(E2-A2)/A2` i ustawiamy format procentowy:'
        eq: '\frac{2670 - 2400}{2400}'
        op: 'Najpierw licznik: $2670 - 2400 = 270$'
        why: 'Nawias w formule każe najpierw odjąć. $270\ \text{zł}$ to dopłata ponad cenę roweru – całkowity koszt kredytu w złotych.'
      - eq: '\frac{270}{2400}'
        op: 'Dzielimy $270$ przez $2400$'
        why: 'Pytamy, jaką częścią ceny roweru jest dopłata – więc dzielimy dopłatę przez cenę (część przez całość).'
      - eq: '270 : 2400 = 0{,}1125'
        op: 'Zamieniamy na procent'
        why: 'Format procentowy mnoży przez $100\%$: $0{,}1125$ całości to $11{,}25$ setnych, czyli $11{,}25\%$.'
      - eq: '0{,}1125 = 11{,}25\%'
    final: '\text{F2} = 11{,}25\%'
result: '**Odpowiedź:** (1) W `E2` wpisujemy `=B2*C2+D2` ($2670\ \text{zł}$). (2) W `F2` wpisujemy `=(E2-A2)/A2` z formatem procentowym ($11{,}25\%$).'
```

## Sprawdź się przed projektem

```quiz
title: Sprawdź, czy potrafisz ocenić oferty
questions:
  - question: 'Porównujesz dwa abonamenty na $12$ miesięcy. Plan X: $0\ \text{zł}$ aktywacji i $30\ \text{zł/mies.}$ Plan Y: $60\ \text{zł}$ aktywacji i $26\ \text{zł/mies.}$ Który jest tańszy przez cały rok i o ile?'
    options:
      - text: 'Plan X jest tańszy o $12\ \text{zł}$.'
        correct: true
      - text: 'Plan Y jest tańszy o $48\ \text{zł}$.'
        feedback: 'Tu pominięto opłatę aktywacyjną $60\ \text{zł}$! Plan X: $12 \cdot 30 = 360\ \text{zł}$. Plan Y: $60 + 12 \cdot 26 = 372\ \text{zł}$.'
      - text: 'Oba kosztują dokładnie tyle samo.'
        feedback: 'Policz uważnie: Plan X to $360\ \text{zł}$, a Plan Y to $60 + 312 = 372\ \text{zł}$. Różnica wynosi $12\ \text{zł}$.'
      - text: 'Plan Y jest tańszy o $12\ \text{zł}$.'
        feedback: 'Sprawdź jeszcze raz: $372\ \text{zł}$ jest większe niż $360\ \text{zł}$, więc tańszy jest Plan X.'
  - question: 'W arkuszu kalkulacyjnym w komórce `B2` wpisano kapitał rocznej lokaty, a w `C2` oprocentowanie (np. `5%`). Która formuła oblicza odsetki NETTO po podatku Belki ($19\%$)?'
    options:
      - text: '`=B2*C2*0,81`'
        correct: true
      - text: '`=B2*C2*0,19`'
        feedback: 'Ta formuła liczy sam podatek Belki, a nie zysk na rękę! Zysk netto to $100\% - 19\% = 81\%$ odsetek brutto.'
      - text: '`=B2*0,81`'
        feedback: 'Podatek Belki nigdy nie zmniejsza kapitału! Najpierw policz odsetki `B2*C2`, a dopiero je pomnóż przez `0,81`.'
      - text: '`=B2*C2-19`'
        feedback: 'Podatek to $19\%$ odsetek, a nie stałe $19\ \text{zł}$. Pomnóż odsetki przez `0,81`.'
  - question: 'Sprzęt wart $2000\ \text{zł}$ oferowany jest w „ratach $0\%$”: $10$ rat po $200\ \text{zł}$, ale z obowiązkowym pakietem ochrony za $15\ \text{zł}$ doliczanym do każdej raty. Jaki jest rzeczywisty całkowity koszt tego kredytu?'
    options:
      - text: '$150\ \text{zł}$'
        correct: true
      - text: '$0\ \text{zł}$, bo w reklamie napisano „raty $0\%$”.'
        feedback: 'Obowiązkowy pakiet ochrony zwiększa każdą ratę do $215\ \text{zł}$, więc łącznie płacisz $2150\ \text{zł}$ – o $150\ \text{zł}$ ponad cenę sprzętu.'
      - text: '$15\ \text{zł}$'
        feedback: 'Opłata $15\ \text{zł}$ jest pobierana co miesiąc przy każdej z $10$ rat, więc łącznie to $10 \cdot 15 = 150\ \text{zł}$.'
      - text: '$2150\ \text{zł}$'
        feedback: '$2150\ \text{zł}$ to suma wszystkich wpłat. Całkowity koszt kredytu to nadwyżka ponad cenę sprzętu: $2150 - 2000 = 150\ \text{zł}$.'
  - question: 'Dlaczego podczas porównywania ofert abonamentowych lub lokat w arkuszu kalkulacyjnym trzeba zawsze wybrać ten sam okres czasu (np. $12$ lub $24$ miesiące)?'
    options:
      - text: 'Aby uczciwie porównać łączny koszt lub zysk, wliczając opłaty jednorazowe i okresy promocyjne.'
        correct: true
      - text: 'Ponieważ arkusz kalkulacyjny nie potrafi mnożyć przez liczby inne niż $12$ i $24$.'
        feedback: 'Arkusz potrafi mnożyć przez dowolne liczby – wspólny czas jest potrzebny dla uczciwego porównania ofert.'
      - text: 'Ponieważ opłaty aktywacyjne nie zależą od firmy.'
        feedback: 'Opłaty aktywacyjne różnią się między firmami, a rozkładają się właśnie na cały czas trwania umowy.'
      - text: 'Tylko po to, żeby wykres miał jednakowe kolory.'
        feedback: 'Wspólny horyzont czasowy to wymóg matematyczny uczciwego porównania, a nie estetyka wykresu.'
```

## Podsumowanie

- **Nigdy nie oceniaj oferty po jednym haśle z reklamy** – zawsze licz łączny bilans w tym samym okresie czasu.
- **Arkusz kalkulacyjny z formułami** pozwala błyskawicznie porównać wiele ofert i sprawdzić, jak wynik zmienia się przy innych kwotach lub czasie umowy.
- Szukaj **ukrytych kosztów**: opłat aktywacyjnych, obowiązkowych ubezpieczeń, opłat za konto oraz podatku Belki.
- Dobra prezentacja projektu to nie tylko tabela, ale przede wszystkim **jasny wykres i konkretna rekomendacja** poparta obliczeniami.
