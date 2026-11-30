---
title: "Spotkanie z matematyką poza szkołą i sprytna praca z kalkulatorem naukowym"
requirements: ["VI.3", "S1.5"]
minutes: 45
status: szkic
goals:
  - unikniesz pięciu najczęstszych pułapek kalkulatora naukowego i prostego (kolejność działań, znak minus przy potędze, tryb DEG kontra RAD, nawiasy w wykładniku, notacja E),
  - sprawdzisz wiarygodność każdego wyniku z ekranu za pomocą szybkiego szacowania rzędu wielkości z głowy,
  - zaplanujesz wartościowe spotkanie z matematyką popularnonaukową (na żywo lub online) i będziesz aktywnie notować kluczowe idee zamiast przepisywać slajdy,
  - napiszesz dojrzałą notatkę refleksyjną opartą na trzech konkretnych pytaniach zamiast bezrefleksyjnego streszczenia z internetu.
keywords: [kalkulator naukowy, kolejność działań, tryb DEG i RAD, zapis naukowy, szacowanie wyników, matematyka popularnonaukowa, notatka refleksyjna, projekt]
---

## Dlaczego kalkulator wyświetla czasem „bzdury”, choć wcale się nie myli?

Wpisujesz na kalkulatorze naukowym `sin(30)` i zamiast znanego $0{,}5$ na ekranie wyskakuje `-0.9880316...`. Chwilę później wpisujesz `-2^2` i dostajesz `-4` zamiast `4`. Czy kalkulator zepsuł się tuż przed ważnym zadaniem?

Ani trochę! Kalkulator wykonał **dokładnie** te polecenia, które dostał – zgodnie ze ścisłymi zasadami składni i aktywnym trybem kątów. Problem nigdy nie leży w samym układzie scalonym, lecz w tym, że między człowiekiem a maszyną doszło do nieporozumienia.

Ta lekcja ma formę **dwuczęściowego projektu praktycznego**, który uczy dojrzałej kultury matematycznej:
- W **Części A** przetestujesz kalkulator (naukowy i prosty) na pięciu klasycznych pułapkach i nauczysz się w 3 sekundy weryfikować ekran „z głowy”.
- W **Części B** wyjdziesz z matematyką poza szkolną ławkę – dowiesz się, jak wybrać świetny wykład lub wydarzenie popularnonaukowe i jak zamienić je w mądrą notatkę refleksyjną.

## Część A: Kalkulator bez pułapek – 5 sytuacji krytycznych

```scene
model: matematyka/kolejnosc-dzialan
title: 'Przypomnij sobie w obrazie: co liczy kalkulator naukowy?'
caption: 'Każde działanie to pudełko – policzyć można tylko takie, w którym leżą same liczby. Suwak liczy kolejne działania; tak samo postępuje kalkulator naukowy.'
height: 420
params: { wyrazenie: podstawa }
controls:
  - { id: krok, label: Policzone działania, type: slider, min: 0, max: 3, step: 1, value: 0 }
  - { id: nawiasy, label: Pokaż ukryte nawiasy, type: toggle, value: false }
steps:
  - title: 2 + 3 · 4
    text: 'Mnożenie leży w osobnym pudełku wewnątrz dodawania – trzeba je policzyć najpierw.'
    state: { wyrazenie: podstawa, krok: 0, nawiasy: false }
  - title: Najpierw 3 · 4
    text: '$3 \cdot 4 = 12$, potem $2 + 12 = 14$. Kalkulator prosty liczy od lewej i pokazuje $20$.'
    state: { wyrazenie: podstawa, krok: 2, nawiasy: false }
  - title: (−2)² kontra −2²
    text: 'Po lewej w pudełku potęgi leży cały nawias $(-2)$, po prawej tylko dwójka – minus czeka na zewnątrz. Dlatego `-2^2` daje $-4$.'
    state: { wyrazenie: pulapka, krok: 0, nawiasy: false }
  - title: Kreska ułamkowa to ukryty nawias
    text: 'W $\frac{6 + 4}{2}$ kreska grupuje licznik jak nawias. Na kalkulatorze w jednej linii trzeba go dopisać: `(6 + 4) / 2`.'
    state: { wyrazenie: ulamek, krok: 0, nawiasy: true }
parts:
  - id: paczka
    name: Pudełko działania
    text: 'W środku leżą składniki – liczby albo mniejsze pudełka.'
  - id: nastepne
    name: Następne działanie
    text: 'Pudełko, w którym leżą już same liczby – to je liczymy teraz.'
  - id: minus
    name: Minus przed potęgą
    text: 'W zapisie $-2^2$ minus działa dopiero na wynik potęgi.'
  - id: kreska
    name: Kreska ułamkowa
    text: 'Grupuje licznik i mianownik – w zapisie liniowym zastępują ją nawiasy.'
```

### 1. Test 3-sekundowy na kolejność działań (kalkulator prosty kontra naukowy)

Wpisz na dowolnym kalkulatorze działanie `2 + 3 × 4 =` i spójrz na wynik:

- Jeśli ekran pokazał **`14`** – kalkulator zna szkolną kolejność działań (najpierw wykonał $3 \cdot 4 = 12$, potem dodał $2$). Tak działają kalkulatory naukowe, arkusze kalkulacyjne i języki programowania.
- Jeśli ekran pokazał **`20`** – masz przed sobą **kalkulator prosty**, który liczy bezmyślnie od lewej do prawej (`2 + 3 = 5`, następnie `5 × 4 = 20`)!

**Wniosek praktyczny:** Gdy korzystasz z kalkulatora prostego, **zawsze wykonuj mnożenie i dzielenie jako pierwsze** (albo zapisuj wyniki pośrednie na kartce, ewentualnie używaj klawiszy pamięci `M+`, `MR`).

### 2. Pułapka `-2^2` kontra `(-2)^2` – gdzie działa minus?

To najczęstszy błąd przy obliczaniu wartości funkcji kwadratowej i potęg liczb ujemnych! W matematyce oraz na każdym kalkulatorze naukowym **potęgowanie ma wyższy priorytet niż znak minus stojący z przodu**:

- Zapis `-2^2` maszyna odczytuje jako $-(2^2) = -4$ (najpierw podnosi $2$ do kwadratu, a dopiero potem dokleja minus).
- Zapis `(-2)^2` oznacza kwadrat całej liczby ujemnej: $(-2) \cdot (-2) = 4$.

Zapamiętaj prostą zasadę: **ilekroć podstawiasz liczbę ujemną do potęgi, bierz ją w nawias!**

### 3. Tryb stopni `DEG` kontra radianów `RAD` przy trygonometrii

Spójrz na górny pasek ekranu kalkulatora naukowego. Zobaczysz tam mały symbol: `DEG`, `RAD` albo `GRAD`.

- **`DEG` (*degrees* – stopnie):** kąt pełny ma $360^\circ$, kąt prosty $90^\circ$. Tego trybu używasz w zadaniach szkolnych ze stopniami! Wtedy `sin(30)` daje dokładnie `0.5`.
- **`RAD` (*radians* – radiany):** kąt pełny ma $2\pi \approx 6{,}283$ radiana (naturalna miara oparta na długości łuku okręgu jednostkowego – dzięki niej w analizie matematycznej i fizyce wszystkie wzory działają bez dodatkowych przeliczników). W tym trybie `sin(30)` oznacza sinus kąta $30$ radianów (czyli ok. $1719^\circ$!), co daje `-0.9880316...`.
- **`GRAD` (grady):** kąt prosty ma $100$ gradów (kąt pełny $400$) – w trybie `GRAD` `sin(30)` daje ok. `0.454`.

```callout
kind: wskazowka
title: Dwusekundowy test kontrolny przed każdym zadaniem z trygonometrii
text: 'Zanim policzysz cokolwiek z sinusem, cosinusem albo tangensem, wciśnij `sin(30) =`. Jeżeli ekran nie pokazuje dokładnie `0.5`, przełącz tryb (zwykle przycisk `DRG` lub `MODE`) na **`DEG`**!'
```

### 4. Nawiasy w ułamkach, potęgach ułamkowych i tajemnicza litera `E`

W kalkulatorze naukowym nie istnieje graficzna kreska ułamkowa (chyba że ma tryb zapisu naturalnego) – wszystko wpisujesz w jednej linii. Dlatego **nawiasy ratują wynik**:

| Co chcesz policzyć? | Błędny wpis (co naprawdę liczy kalkulator!) | Poprawny wpis i wynik |
|---|---|---|
| $\frac{412 + 588}{25}$ | `412 + 588 / 25` daje $412 + 23{,}52 = 435{,}52$ | `(412 + 588) / 25` $= 40$ |
| $8^{\frac{2}{3}} = (\sqrt[3]{8})^2$ | `8 ^ 2 / 3` daje $\frac{64}{3} \approx 21{,}33$ | `8 ^ (2 / 3)` $= 4$ |
| $\frac{100}{4 \cdot 5}$ | `100 / 4 × 5` daje $25 \cdot 5 = 125$ | `100 / (4 × 5)` $= 5$ |

A co oznacza tajemniczy napis **`1.5E-4`** albo **`3.2E6`** na ekranie?
Litera **`E`** (skrót od angielskiego *exponent* – wykładnik) to skrótowy zapis **notacji naukowej**, czyli **„razy $10$ do potęgi”**:

- `1.5E-4` oznacza $1{,}5 \cdot 10^{-4} = 0{,}00015$ (przesuwasz przecinek o $4$ miejsca w lewo),
- `3.2E6` (lub `3.2E+06`) oznacza $3{,}2 \cdot 10^6 = 3\,200\,000$ (przesuwasz przecinek o $6$ miejsc w prawo).

### 5. Zawsze szacuj rząd wielkości „z głowy”, zanim przepiszesz wynik!

Najgroźniejsze błędy z kalkulatora powstają przez zwykłą literówkę na klawiaturze (niedociśnięte zero, przypadkowy przecinek, pominięty nawias). Kalkulator nie krzyknie: „Hej, to nie ma sensu!” – bez mrugnięcia okiem wyświetli wynik sto razy za duży.

Wyrób sobie nawyk **szacowania z głowy** przed naciśnięciem `=`:
- Liczysz $49{,}2 \cdot 21{,}4$? W głowie zaokrąglasz: $50 \cdot 20 = 1\,000$. Poprawny wynik to $1\,052{,}88$. Jeśli na ekranie wyskoczy `105.288` albo `10528.8`, natychmiast widzisz literówkę!
- Uważaj też na **zbyt wczesne zaokrąglanie wyników pośrednich**: gdy w zadaniu wieloetapowym masz np. $\sqrt{3} \approx 1{,}73205$, nie skracaj go w pierwszym kroku do $1{,}7$, lecz trzymaj pełną dokładność w kalkulatorze (albo zapis symboliczny $\sqrt{3}$) i zaokrąglij dopiero końcowy wynik!

```callout
kind: ciekawostka
title: Sprytna sztuczka na kalkulatorze prostym
text: |
  Na zwykłym kalkulatorze prostym nie ma przycisku potęgi ani pierwiastka czwartego stopnia, ale jest pierwiastek kwadratowy $\sqrt{\phantom{x}}$. Dla każdej liczby nieujemnej $x \ge 0$ dwukrotne pierwiastkowanie daje:

  $$
  \sqrt{\sqrt{x}} = \left(x^{\frac{1}{2}}\right)^{\frac{1}{2}}
  $$

  Po pomnożeniu wykładników ($\frac{1}{2} \cdot \frac{1}{2} = \frac{1}{4}$) otrzymujemy:

  $$
  x^{\frac{1}{4}} = \sqrt[4]{x}
  $$

  Zatem dwukrotne naciśnięcie przycisku $\sqrt{\phantom{x}}$ oblicza **pierwiastek czwartego stopnia**! Sprawdź na liczbie $81$: pierwszy klik daje $9$, drugi klik daje $3$ – i faktycznie $3^4 = 81$.
```

## Część B: Spotkanie z matematyką poza szkolną ławką (projekt)

Matematyka w podręczniku i na klasówce to zaledwie mały wycinek tego, czym zajmują się współcześni matematycy. Poza szkołą matematyka napędza szyfrowanie przelewów bankowych, kompresję muzyki i wideo, prognozowanie pogody, nawigację GPS, a także fascynujące zagadki o nieskończoności, liczbach pierwszych i paradoksach prawdopodobieństwa.

Twoim zadaniem projektowym jest **wybrać jedno wartościowe wydarzenie lub wykład popularnonaukowy z matematyki**, wysłuchać go uważnie i przygotować krótką, ale dojrzałą **notatkę refleksyjną**.

```steps
title: 'Plan projektu: od wyboru wykładu do mądrej notatki refleksyjnej'
steps:
  - icon: 1️⃣
    title: 'Wybierz wiarygodne źródło (na żywo albo online)'
    text: 'Na żywo: wykład otwarty na wydziale matematyki najbliższej uczelni, Festiwal Nauki, Noc Naukowców, szkolny lub miejski Dzień Liczby Pi (14 marca). Online: wykłady i materiały miesięcznika **„Delta”** (Uniwersytet Warszawski), popularnonaukowe wykłady polskich uczelni albo wizualne wykłady (np. **3Blue1Brown**, **Numberphile**).'
  - icon: 2️⃣
    title: 'Słuchaj aktywnie – NIE rób stenogramu ze slajdów!'
    text: 'Nie próbuj przepisywać każdego wzoru z ekranu. Zamiast tego przygotuj kartkę z trzema hasłami: **„Moment zaskoczenia”** (jeden fakt lub paradoks, który przeczy intuicji), **„Znajomy most”** (pojęcie znane z lekcji, które pojawiło się w nowym kontekście) oraz **„Moje pytanie”** (co nadal budzi ciekawość).'
  - icon: 3️⃣
    title: 'Sprawdź jeden konkretny rachunek własnoręcznie na kalkulatorze'
    text: 'Jeśli prelegent podaje zaskakującą liczbę (np. szansę w paradoksie urodzin, tempo wzrostu wykładniczego albo liczbę kombinacji), przelicz choć jeden jej krok samodzielnie na kalkulatorze naukowym, żeby poczuć ją w palcach.'
  - icon: 4️⃣
    title: 'Napisz notatkę refleksyjną na 3 konkretne pytania'
    text: 'Zamiast streszczać biografię prelegenta albo kopiować definicje z internetu, napisz maksymalnie jedną stronę odpowiadającą konkretnie na trzy pytania z poniższego szablonu.'
done: Gotowy przepis na spotkanie z żywą matematyką!
```

### Szablon mądrej notatki refleksyjnej (nie streszczenia z Wikipedii!)

```text
========================================================================
METRYCZKA SPOTKANIA
Tytul wykladu / wydarzenia: ............................................
Prowadzacy / zrodlo:        ............................................
Data i forma (na zywo/online): .........................................
========================================================================

1. CO MNIE NAJBARDZIEJ ZASKOCZYLO I DLACZEGO?
   (Opisz wlasnymi slowami jedna idee, paradoks albo twierdzenie tak,
   jakby mialo to zaciekawic znajoma osobe przy kawie.)

2. GDZIE TEN TEMAT LACZY SIE ZE SZKOLNA MATEMATYKA?
   (Wskaz konkretne narzedzie z lekcji - np. zdarzenie przeciwne,
   regule mnozenia, logarytm, funkcje kwadratowa, dowod geometryczny -
   i wyjasnij, jak zostalo uzyte na wykladzie.)

3. JAKIE NOWE PYTANIE OTWORZYL TEN WYKLAD W MOJEJ GLOWIE?
   (Zapisz wlasne pytanie, hipoteze albo watek, ktory warto sprawdzic
   dalej - dobra matematyka zawsze rodzi kolejne pytania!)
========================================================================
```

### Wzór: jak wygląda dobra refleksja (przykład o paradoksie urodzin)?

Zobacz różnicę między pustym streszczeniem a prawdziwą refleksją:

- **Słabe streszczenie:** *„Wykład był o paradoksie urodzin. Prelegent pokazał dużo wzorów na tablicy i powiedział, że w klasie 23 osób często dwie osoby mają urodziny tego samego dnia. Wykład był bardzo ciekawy i wniósł sporo nowych informacji.”* (Brak treści matematycznej, brak własnej myśli!)
- **Dobra notatka refleksyjna (fragment):** *„Najbardziej zaskoczyło mnie, że już w grupie zaledwie **23 osób** prawdopodobieństwo, że co najmniej dwie osoby obchodzą urodziny tego samego dnia roku, przekracza $50\%$! Moja intuicja podpowiadała około $180$ osób (połowę roku), bo w pierwszym odruchu szuka się osoby z **własną** datą urodzin – tymczasem porównujemy **każdą parę osób między sobą** (w grupie $23$ osób jest aż $\frac{23 \cdot 22}{2} = 253$ pary!). Najfajniejsze było połączenie ze szkolną lekcją o zdarzeniu przeciwnym: zamiast liczyć wszystkie możliwe zbieżności dat, wystarczy policzyć szansę, że wszystkie $23$ osoby mają różne daty urodzin ($\frac{365}{365} \cdot \frac{364}{365} \cdot \ldots \cdot \frac{343}{365} \approx 0{,}4927$), i odjąć od $1$, co daje ok. $50{,}7\%$! Nowe pytanie, które zostało mi w głowie: ile osób potrzeba w sali, aby z ponad $50\%$ pewnością **trzy** osoby miały urodziny tego samego dnia?”*

## Poćwicz samodzielnie (warsztat z kalkulatorem)

```reveal
title: 'Zadanie 1: Diagnoza trzech wpisów na kalkulatorze naukowym'
prompt: 'Chcesz policzyć wartości trzech wyrażeń: (a) $(-5)^2$, (b) $8^{\frac{2}{3}}$, (c) $\sin 30^\circ$. Na kalkulatorze naukowym (ustawionym przypadkiem w trybie `RAD`) wpisano kolejno: `-5^2`, `8^2/3` oraz `sin(30)`. Przewidź, jakie błędne wyniki wyświetli ekran, i napisz, jak poprawić każdy z trzech wpisów.'
hint: 'Przypomnij sobie priorytet potęgowania nad znakiem minus, kolejność dzielenia w wykładniku oraz różnicę między stopniami (`DEG`) a radianami (`RAD`).'
idea: 'Kalkulator liczy dokładnie to, co wpisano, według kolejności działań: najpierw potęgowanie, potem mnożenie i dzielenie, na końcu dodawanie i odejmowanie – także minus stojący z przodu czeka na potęgę. Nawias mówi mu, co jest jedną całością. Funkcje trygonometryczne liczy w jednostce kąta ustawionej w trybie: `DEG` (stopnie) albo `RAD` (radiany).'
parts:
  - label: 'a) wpis `-5^2`'
    task: '(-5)^2'
    idea: 'Potęgowanie ma pierwszeństwo przed minusem stojącym z przodu, więc bez nawiasu do kwadratu idzie samo $5$, a minus dopisuje się dopiero do wyniku.'
    steps:
      - text: 'Wpis `-5^2` kalkulator liczy jako minus przed kwadratem piątki:'
        eq: '-5^2 = -(5^2) = -25'
        op: 'Poprawny wpis: liczba ujemna w nawiasie, `(-5)^2`'
        why: 'Nawias sprawia, że do kwadratu podnosimy całą liczbę $-5$, a minus razy minus daje plus.'
    final: '(-5)^2 = (-5) \cdot (-5) = 25'
  - label: 'b) wpis `8^2/3`'
    task: '8^{\frac{2}{3}}'
    idea: 'W zapisie w jednej linii kalkulator wykonuje potęgowanie przed dzieleniem, więc przez $3$ dzieli dopiero wynik $8^2$. Potęga o wykładniku $\frac{2}{3}$ to pierwiastek trzeciego stopnia podniesiony do kwadratu.'
    steps:
      - text: 'Wpis `8^2/3` maszyna odczytuje jako potęgę $8^2$ podzieloną przez $3$:'
        eq: '\frac{8^2}{3} = \frac{64}{3} \approx 21{,}333'
        op: 'Poprawny wpis: ułamek w wykładniku w nawiasie, `8^(2/3)`'
        why: 'Nawias wymusza, by cały ułamek $\frac{2}{3}$ był wykładnikiem. Mianownik wykładnika ($3$) to stopień pierwiastka, a licznik ($2$) – potęga.'
      - eq: '8^{\frac{2}{3}} = \left(\sqrt[3]{8}\right)^2'
        op: '$\sqrt[3]{8} = 2$, bo $2 \cdot 2 \cdot 2 = 8$'
    final: '8^{\frac{2}{3}} = 2^2 = 4'
  - label: 'c) wpis `sin(30)` w trybie `RAD`'
    task: '\sin 30^\circ'
    idea: 'W trybie `RAD` liczba $30$ oznacza $30$ radianów – prawie pięć pełnych obrotów (pełny obrót to $2\pi \approx 6{,}28$ radiana), a nie $30^\circ$.'
    steps:
      - text: 'W trybie `RAD` wpis `sin(30)` daje wynik dla $30$ radianów:'
        eq: '\sin(30\text{ rad}) \approx -0{,}988'
        op: 'Przełączamy kalkulator na tryb stopni (`DEG`) i wpisujemy `sin(30)`'
        why: 'W trybie `DEG` kalkulator traktuje $30$ jako stopnie – tak jak w zadaniu.'
    final: '\sin 30^\circ = 0{,}5'
result: 'Poprawne wpisy i wyniki: (a) `(-5)^2` daje $25$; (b) `8^(2/3)` daje $4$; (c) w trybie `DEG` wpis `sin(30)` daje $0{,}5$.'
```

```reveal
title: 'Zadanie 2: Notacja naukowa E i szacowanie rzędu wielkości'
prompt: |
  1. Na ekranie kalkulatora naukowego pojawił się wynik `2.5E-5`. Zapisz tę liczbę jako zwykły ułamek dziesiętny oraz nieskracalny ułamek zwykły.
  2. Oszacuj w głowie wartość wyrażenia $\frac{198 \cdot 51}{202}$ i bez użycia kalkulatora wskaż, który z trzech wyników z ekranu jest poprawny, a które dwa są ewidentnymi literówkami: `4.999`, `49.99`, `499.9`.
hint: 'W (1) pamiętaj, że `E-5` oznacza mnożenie przez $10^{-5}$. W (2) zamień $198$ i $202$ w pamięci na $200$, a $51$ na $50$.'
parts:
  - label: '1) wynik `2.5E-5`'
    task: '2{,}5 \cdot 10^{-5}'
    idea: 'Zapis `E-5` na ekranie to „razy $10^{-5}$”, czyli pięciokrotne dzielenie przez $10$. Ułamek dziesiętny zamieniamy na zwykły, odczytując, na którym miejscu po przecinku stoi ostatnia cyfra.'
    steps:
      - eq: '2{,}5 \cdot 10^{-5}'
        op: 'Przesuwamy przecinek o $5$ miejsc w lewo'
        why: 'Każde dzielenie przez $10$ przesuwa przecinek o jedno miejsce w lewo, a ujemny wykładnik $-5$ oznacza pięć takich dzieleń.'
      - eq: '0{,}000025'
        op: 'Zapisujemy jako ułamek zwykły o mianowniku $1\,000\,000$'
        why: 'Ostatnia cyfra stoi na szóstym miejscu po przecinku – na miejscu milionowych – więc liczba to $25$ milionowych.'
      - eq: '\frac{25}{1\,000\,000}'
        op: 'Skracamy przez $25$: $1\,000\,000 : 25 = 40\,000$'
        why: 'Licznik i mianownik dzielimy przez tę samą liczbę, więc wartość ułamka się nie zmienia. Po skróceniu w liczniku zostaje $1$ – ułamek jest nieskracalny.'
    final: '0{,}000025 = \frac{1}{40\,000}'
  - label: '2) szacowanie $\frac{198 \cdot 51}{202}$'
    task: '\frac{198 \cdot 51}{202}'
    idea: 'Szacując, zastępujemy liczby bliskimi okrągłymi: $198 \approx 200$, $202 \approx 200$ oraz $51 \approx 50$. Przybliżony wynik wystarczy, żeby zobaczyć rząd wielkości – czy to kilka, kilkadziesiąt, czy kilkaset.'
    steps:
      - eq: '\frac{198 \cdot 51}{202} \approx \frac{200 \cdot 50}{200}'
        op: 'Skracamy $200$ w liczniku i mianowniku'
        why: 'Mnożenie i dzielenie przez tę samą liczbę znoszą się nawzajem.'
        note: 'Dokładna wartość to $49{,}990099\ldots$. Wyniki `4.999` i `499.9` odbiegają dziesięciokrotnie, więc są ewidentnymi literówkami.'
    final: '\frac{200 \cdot 50}{200} = 50'
result: '1) `2.5E-5` to $0{,}000025 = \frac{1}{40\,000}$; 2) Poprawny wynik z ekranu to `49.99`.'
```

## Połącz ekran kalkulatora z diagnozą

```match
title: Dopasuj wpis lub wynik na kalkulatorze do jego znaczenia
pairs:
  - { left: 'Wpis `2 + 3 × 4 =` daje wynik `20`', right: 'Kalkulator prosty bez kolejności działań (liczy od lewej do prawej)' }
  - { left: 'Wpis `-3^2 =` daje wynik `-9`', right: 'Brak nawiasu – potęgowanie zadziałało przed znakiem minus' }
  - { left: 'Wpis `cos(60)` daje `-0.9524...` zamiast `0.5`', right: 'Kalkulator jest przełączony na radiany (`RAD`) zamiast stopni (`DEG`)' }
  - { left: 'Wynik na ekranie: `4.8E-3`', right: 'Zapis naukowy oznaczający $4{,}8 \cdot 10^{-3} = 0{,}0048$' }
  - { left: 'Wpis `16 ^ 1 / 2` daje `8` zamiast `4`', right: 'Brak nawiasów w wykładniku – kalkulator policzył $(16^1) / 2$' }
```

## Sprawdź się

```quiz
title: Sprawdź, czy potrafisz okiełznać kalkulator i napisać dobrą refleksję
questions:
  - question: 'Na kalkulatorze naukowym wpisano kolejno `-4^2` (bez nawiasów) oraz `(-4)^2` (z nawiasami). Jakie wyniki pojawią się na ekranie?'
    options:
      - text: 'Pierwszy wpis da `-16`, a drugi `16`.'
        correct: true
      - text: 'Oba wpisy dadzą `16`, bo kwadrat każdej liczby jest dodatni.'
        feedback: 'Kwadrat liczby $-4$ rzeczywiście wynosi $16$, ale zapis `-4^2` oznacza $-(4^2)$, czyli minus przed kwadratem czwórki! Bez nawiasu minus nie jest podnoszony do kwadratu.'
      - text: 'Oba wpisy dadzą `-16`.'
        feedback: 'Nawias w `(-4)^2` obejmuje minus, więc kalkulator oblicza $(-4) \cdot (-4) = 16$.'
      - text: 'Pierwszy wpis da `16`, a drugi `-16`.'
        feedback: 'Dokładnie odwrotnie! To nawiasy sprawiają, że podnosimy do potęgi liczbę ujemną $-4$.'
    explanation: |
      Potęgowanie wiąże silniej niż znak minus przed liczbą. Bez nawiasu kalkulator oblicza:

      $$
      -4^2 = -(4^2) = -16
      $$

      Z nawiasem podnosimy do kwadratu całą liczbę ujemną:

      $$
      (-4)^2 = (-4) \cdot (-4) = 16
      $$
  - question: 'Chcesz policzyć $\cos 60^\circ$ na kalkulatorze naukowym. Wpisujesz `cos(60)`, ale na ekranie pojawia się `-0.95241298...`. Jaka jest przyczyna?'
    options:
      - text: 'Kalkulator jest ustawiony w trybie radianów (`RAD`) zamiast stopni (`DEG`), więc obliczył cosinus kąta $60$ radianów.'
        correct: true
      - text: 'Dla kąta $60^\circ$ cosinus rzeczywiście jest ujemny.'
        feedback: 'Kąt $60^\circ$ jest kątem ostrym, więc wszystkie jego funkcje trygonometryczne są dodatnie ($\cos 60^\circ = 0{,}5$).'
      - text: 'Wpisano błędną kolejność działań – należało użyć podwójnych nawiasów.'
        feedback: 'Składnia `cos(60)` jest poprawna – zawiniła jednostka kąta ustawiona w kalkulatorze.'
      - text: 'Kalkulator naukowy nie potrafi obliczać cosinusa dla kątów całkowitych.'
        feedback: 'Kalkulator naukowy bez problemu oblicza cosinus dowolnego kąta – wystarczy przełączyć tryb z `RAD` na `DEG`.'
    explanation: 'Zawsze rób szybki test `sin(30) = 0.5` przed zadaniami z trygonometrii. Wynik `-0.9524...` to dokładna wartość $\cos(60\text{ rad})$.'
  - question: 'Na ekranie kalkulatora naukowego wyświetlił się wynik `4.8E-3`. Która z poniższych liczb jest mu równa?'
    options:
      - text: '$0{,}0048$'
        correct: true
      - text: '$4\,800$'
        feedback: '$4\,800$ to zapis `4.8E3` (z dodatnim wykładnikiem $+3$). Minus przy wykładniku przesuwa przecinek w lewo!'
      - text: '$0{,}00048$'
        feedback: 'Dla $10^{-3}$ przesuwamy przecinek dokładnie o $3$ miejsca w lewo – z $4{,}8$ otrzymujemy $0{,}0048$, nie $0{,}00048$!'
      - text: '$-14{,}4$'
        feedback: 'Litera `E` nie oznacza mnożenia przez $-3$, lecz mnożenie przez potęgę dziesiątki $10^{-3}$.'
    explanation: |
      Zapis `4.8E-3` to skrót notacji naukowej:

      $$
      4{,}8 \cdot 10^{-3} = \frac{4{,}8}{1\,000}
      $$

      Po przesunięciu przecinka o $3$ miejsca w lewo dostajemy:

      $$
      0{,}0048
      $$
  - question: 'Która z poniższych strategii najlepiej spełnia cel **notatki refleksyjnej** po spotkaniu lub wykładzie popularnonaukowym z matematyki?'
    options:
      - text: 'Wyjaśnienie własnymi słowami jednej zaskakującej idei z wykładu, połączenie jej z poznanym w szkole pojęciem oraz sformułowanie własnego pytania na przyszłość.'
        correct: true
      - text: 'Przepisanie definicji tematu z internetowej encyklopedii oraz życiorysu prelegenta.'
        feedback: 'Kopiowanie z encyklopedii nie pokazuje, co naprawdę zwróciło Twoją uwagę podczas wykładu ani jak to łączysz ze swoją wiedzą.'
      - text: 'Szybkie spisanie wszystkich wzorów ze slajdów bez komentarza.'
        feedback: 'Same wzory bez zrozumienia ich sensu i kontekstu nie budują intuicji matematycznej.'
      - text: 'Napisanie dwóch ogólnikowych zdań, że wykład był ciekawy i warto słuchać matematyków.'
        feedback: 'Dobra refleksja zawsze odnosi się do konkretnego przykładu, paradoksu albo narzędzia matematycznego z wysłuchanego spotkania.'
    explanation: 'Mądra notatka refleksyjna dokumentuje Twoje własne myślenie: zaskoczenie, most do znanej matematyki i nowe pytanie badawcze.'
```

## Podsumowanie

- **Kalkulator prosty a naukowy:** zawsze testuj nowy kalkulator wpisem `2 + 3 × 4 =` (`14` oznacza obsługę kolejności działań, `20` oznacza liczenie od lewej do prawej).
- **Trzy złote bezpieczniki kalkulatora naukowego:** ujemne podstawy potęg bierz w nawias (`(-2)^2`), przed trygonometrią sprawdź tryb `DEG` testem `sin(30) = 0.5`, a ułamki w wykładniku lub mianowniku otaczaj nawiasami (`8^(2/3)`).
- **Notacja `E` i szacowanie:** napis `1.5E-4` oznacza $1{,}5 \cdot 10^{-4} = 0{,}00015$; przed przepisaniem wyniku z ekranu zawsze oszacuj w głowie rząd wielkości, żeby natychmiast wyłapać literówkę.
- **Matematyka poza szkołą:** wykłady uczelniane, Festiwale Nauki, „Delta” czy dobre wykłady popularnonaukowe online pokazują, po co naprawdę powstały narzędzia ze szkoły.
- **Notatka refleksyjna zamiast kopiowania:** oprzyj ją na trzech filarach – co Cię zaskoczyło, gdzie widać most do szkolnej matematyki i jakie nowe pytanie otworzyło się w Twojej głowie.
