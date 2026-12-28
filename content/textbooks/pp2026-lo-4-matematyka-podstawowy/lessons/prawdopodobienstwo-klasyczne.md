---
title: "Prawdopodobieństwo klasyczne: kiedy szanse są naprawdę równe, zdarzenie przeciwne i drzewka"
requirements: ["XII.1"]
minutes: 45
status: szkic
goals:
  - zastosujesz klasyczną definicję prawdopodobieństwa wyłącznie wtedy, gdy zdarzenia elementarne w przestrzeni Ω są jednakowo prawdopodobne,
  - wyjaśnisz, dlaczego suma 7 na dwóch kostkach wypada sześć razy częściej niż suma 2,
  - wykorzystasz zdarzenie przeciwne P(A') = 1 − P(A) do błyskawicznego liczenia zadań ze zwrotem „co najmniej raz”,
  - policzysz prawdopodobieństwa złożonych doświadczeń za pomocą drzewka probabilistycznego oraz obalisz „błąd gracza”.
keywords: [prawdopodobieństwo klasyczne, przestrzeń zdarzeń elementarnych, definicja Laplace'a, zdarzenie przeciwne, drzewko probabilistyczne, błąd gracza]
---

## „Albo wygram w lotto, albo nie wygram – czyli mam 50% szans?”

Rachunek prawdopodobieństwa służy nie tylko do analizowania loterii i gier planszowych, ale też do obliczania składek ubezpieczeniowych, oceniania wyników testów medycznych i prognozowania ryzyka w nauce oraz na maturze. W tej lekcji nauczysz się, kiedy wolno dzielić liczbę wyników sprzyjających przez liczbę wszystkich wyników, jak przyspieszać obliczenia zdarzeniem przeciwnym oraz jak rozbrajać złudzenie zwane „błędem gracza”.

```recap
title: Zanim zaczniesz – trzy rzeczy, które przydadzą się przy liczeniu szans
prompt: W prawdopodobieństwie klasycznym zliczamy wyniki za pomocą reguły mnożenia, pracujemy z ułamkami i zapisujemy zbiory wyników symbolami. Otwórz wybraną zakładkę, jeśli chcesz odświeżyć podstawy.
tabs:
  - label: Reguła mnożenia i dodawania
    text: 'Gdy doświadczenie przebiega w kolejnych etapach (np. rzut dwiema kostkami lub trzema monetami), liczby możliwości z poszczególnych etapów mnożymy.'
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/regula-mnozenia-i-regula-dodawania
  - label: Ułamki i skracanie
    text: 'Prawdopodobieństwo zapisujemy najczęściej jako nieskracalny ułamek zwykły, ułamek dziesiętny albo procent (np. $\frac{3}{4} = 0{,}75 = 75\%$).'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc
  - label: Symbole zbiorów matematycznych
    text: 'Symbol $\emptyset$ oznacza zbiór pusty (brak wyników), a zapis $\lvert A \rvert$ to liczba elementów w zbiorze $A$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-znaki-i-wzory
```

Zacznijmy od słynnego żartu o matematyce. Ktoś kupuje jeden los na loterii i mówi: „Możliwe są tylko dwa wyniki – wygram główną nagrodę albo nie wygram. Skoro są dwie możliwości, to mam $50\%$ szans!”.

Intuicja natychmiast podpowiada, że coś tu nie gra – gdyby co drugi los wygrywał miliony, loteria zbankrutowałaby pierwszego dnia. Tę samą pułapkę spotkasz w grach planszowych z dwiema kostkami, takich jak *Osadnicy z Catanu* (gdzie surowce zależą od sumy oczek). Możliwych sum jest $11$ (od $2$ do $12$), a mimo to siódemki sypią się raz za razem, a na dwójkę czeka się całą wieczność. Dlaczego?

## Głębokie „dlaczego?”: jeden święty warunek definicji Laplace'a

Na początku XIX wieku (w 1812 roku) francuski matematyk i astronom Pierre-Simon Laplace zapisał **klasyczną definicję prawdopodobieństwa**:

$$
P(A) = \frac{\lvert A \rvert}{\lvert \Omega \rvert}
$$

Rozszyfrujmy oba symbole tego wzoru:

- **Zdarzenie elementarne** to pojedynczy, niepodzielny wynik doświadczenia losowego (np. wyrzucenie konkretnej pary oczek). Zbiór wszystkich możliwych wyników oznaczamy grecką literą $\Omega$ (*omega*) i nazywamy **przestrzenią zdarzeń elementarnych**, a $\lvert \Omega \rvert$ to liczba wszystkich jej elementów.
- **Zdarzenie sprzyjające** to podzbiór $A$ złożony z tych wyników, które spełniają warunek z zadania, a $\lvert A \rvert$ oznacza liczbę takich sprzyjających wyników.

Ten ułamek wygląda bardzo niewinnie, ale kryje **jeden absolutnie święty warunek**:

> **Wzór $P(A) = \frac{\lvert A \rvert}{\lvert \Omega \rvert}$ działa WYŁĄCZNIE wtedy, gdy wszystkie zdarzenia elementarne w $\Omega$ są jednakowo prawdopodobne!**

Sprawdź, co się dzieje, gdy ten warunek zostanie złamany:

1. **W losowaniu typu Lotto ($6$ z $49$)** podział na „wygram” i „nie wygram” nie składa się z dwóch równoprawnych kawałków. Wszystkich możliwych zestawów $6$ liczb spośród $49$ jest dokładnie $13\,983\,816$. Zdarzenie „wygram” to zaledwie **$1$ zestaw**, a zdarzenie „nie wygram” kryje aż **$13\,983\,815$ zestawów**. Zatem prawdziwa szansa na główną wygraną wynosi $\frac{1}{13\,983\,816}$, a nie $\frac{1}{2}$.
2. **W rzucie dwiema kostkami** (np. **czerwoną** i **niebieską**) jednakowo prawdopodobne nie są sumy od $2$ do $12$, lecz **uporządkowane pary wyników** $(a, b)$. Pierwsza liczba to wynik z czerwonej kostki, druga – z niebieskiej. Z reguły mnożenia takich par jest $6 \cdot 6 = 36$ ($\lvert \Omega \rvert = 36$), a każda ma tę samą szansę $\frac{1}{36}$.
   - **Suma $2$** powstaje tylko na **1** sposób: $(1, 1)$. Stąd $P(\text{suma } 2) = \frac{1}{36}$.
   - **Suma $7$** powstaje aż na **6** różnych sposobów: $(1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1)$. Stąd $P(\text{suma } 7) = \frac{6}{36}$, czyli po skróceniu $\frac{1}{6}$.

Dlatego suma $7$ wypada dokładnie **sześć razy częściej** niż suma $2$!

```scene
model: matematyka/drzewko-i-tabelka-losowania
title: 'Suma 7 kontra suma 2'
caption: 'Pierwsza kostka – wiersze (niebieskie liczby), druga – kolumny (fioletowe); w polach sumy oczek. Przełączaj zdarzenia i wykonuj serie rzutów przyciskami w scenie.'
height: 470
params: { widok: symulator }
controls:
  - id: zdarzenie
    label: Zdarzenie A
    type: choice
    value: suma-7
    options:
      - { value: suma-7, label: suma 7 }
      - { value: suma-2, label: suma 2 }
      - { value: co-najmniej-orzel, label: 'dwie monety: co najmniej orzeł' }
steps:
  - title: 36 równoprawnych par
    text: 'Jednakowo prawdopodobne są **pary** $(a, b)$, a nie sumy. Suma $7$ leży na całej przekątnej: $6$ pól z $36$, więc $P = \frac{1}{6}$.'
    state: { zdarzenie: suma-7, proby: 0 }
  - title: Suma 2 – jedno pole
    text: 'Sumę $2$ daje tylko para $(1, 1)$: $P = \frac{1}{36}$. Siódemka ma sześć razy więcej sprzyjających par.'
    state: { zdarzenie: suma-2, proby: 0 }
  - title: Tysiąc rzutów
    text: 'Po $1000$ rzutach częstość sumy $7$ leży blisko $\frac{1}{6} \approx 0{,}167$ – a nie blisko $\frac{1}{11}$, jak sugerowałoby „$11$ możliwych sum”.'
    state: { zdarzenie: suma-7, proby: 1000 }
  - title: Pułapka d’Alemberta
    text: 'Dwie monety dają $4$ równoprawne pary: $OO$, $OR$, $RO$, $RR$. Co najmniej jeden orzeł – $3$ z $4$, czyli $\frac{3}{4}$, a nie $\frac{2}{3}$.'
    state: { zdarzenie: co-najmniej-orzel, proby: 0 }
parts:
  - id: wyniki
    name: Przestrzeń Ω
    text: 'Wszystkie równoprawne wyniki – tu uporządkowane pary.'
  - id: zdarzenie
    name: Zdarzenie A
    text: 'Opis zdarzenia i liczba elementów $\lvert \Omega \rvert$.'
  - id: prawdopodobienstwo
    name: P(A)
    text: '$\frac{\lvert A \rvert}{\lvert \Omega \rvert}$ – liczba pól sprzyjających przez liczbę wszystkich pól.'
  - id: wykres
    name: Częstość
    text: 'Częstość po kolejnych próbach zbliża się do $P(A)$.'
  - id: losowanie
    name: Przyciski losowania
    text: 'Pojedynczy rzut albo serie rzutów.'
```

```callout
kind: ciekawostka
title: Nawet wybitny matematyk wpadł w pułapkę dwóch monet!
text: 'W XVIII wieku słynny francuski uczony Jean le Rond d''Alembert twierdził w *Wielkiej Encyklopedii*, że przy rzucie monetą (do pierwszego orła, najwyżej dwa razy) szansa na co najmniej jednego orła wynosi $\frac{2}{3}$. Wymienił trzy możliwe scenariusze: od razu orzeł ($\text{O}$), najpierw reszka a potem orzeł ($\text{R}, \text{O}$) oraz dwie reszki ($\text{R}, \text{R}$) – i uznał je za równoprawne! Zapomniał jednak, że pierwszy scenariusz ($\text{O}$) ma aż $\frac{1}{2}$ szansy, a dwa pozostałe po $\frac{1}{4}$. W poprawnej, równoprawnej przestrzeni czterech pełnych par $\Omega = \{(\text{O}, \text{O}), (\text{O}, \text{R}), (\text{R}, \text{O}), (\text{R}, \text{R})\}$ aż $3$ z $4$ wyników dają co najmniej jednego orła, więc prawdziwe prawdopodobieństwo wynosi $\frac{3}{4}$.'
```

## Najważniejsze własności prawdopodobieństwa

Ponieważ zdarzenie $A$ jest podzbiorem przestrzeni $\Omega$, liczba wyników sprzyjających zawsze spełnia nierówność $0 \le \lvert A \rvert \le \lvert \Omega \rvert$. Gdy podzielisz tę podwójną nierówność przez dodatnią liczbę $\lvert \Omega \rvert$, natychmiast otrzymujesz najważniejsze prawa prawdopodobieństwa:

```callout
kind: definicja
title: Własności prawdopodobieństwa klasycznego
text: |
  Dla dowolnego zdarzenia $A \subseteq \Omega$ zachodzi:
  - $0 \le P(A) \le 1$ – prawdopodobieństwo **nigdy** nie jest ujemne i **nigdy** nie przekracza $1$ (czyli $100\%$).
  - $P(\emptyset) = 0$ – prawdopodobieństwo **zdarzenia niemożliwego** (np. wyrzucenia $7$ oczek na jednej zwykłej kostce) wynosi $0$.
  - $P(\Omega) = 1$ – prawdopodobieństwo **zdarzenia pewnego** (np. wyrzucenia liczby oczek mniejszej od $10$ na jednej kostce) wynosi $1$.
  - $P(A') = 1 - P(A)$ – prawdopodobieństwo **zdarzenia przeciwnego** $A'$ (czyli sytuacji, że zdarzenie $A$ **nie zajdzie**).
```

```callout
kind: wskazowka
title: Twój osobisty wykrywacz błędów rachunkowych
text: 'Jeśli w jakimkolwiek zadaniu z prawdopodobieństwa wyjdzie Ci wynik $P(A) = \frac{7}{5}$ (czyli $1{,}4$) albo $P(A) = -0{,}2$, natychmiast zatrzymaj się! Taki wynik jest matematycznie niemożliwy – na pewno wkradł się błąd rachunkowy (np. coś policzono podwójnie, pomylono kolejność odejmowania w $1 - P(A)$ albo źle wyznaczono $\lvert \Omega \rvert$).'
```

## Supermoc zdarzenia przeciwnego: hasło „co najmniej raz”

Wyobraź sobie, że całe doświadczenie to tort o wielkości $1$ (czyli $100\%$). Zdarzenie $A$ wycina z niego pewien kawałek, a reszta tortu to dokładnie zdarzenie przeciwne $A'$ (czytamy: „A prim”), czyli wszystkie wyniki, w których $A$ **nie zaszło**. Ponieważ każdy wynik należy albo do $A$, albo do $A'$ (i nigdy do obu naraz):

$$
P(A) + P(A') = 1
$$

Po przeniesieniu $P(A')$ na prawą stronę otrzymujemy wzór pozwalający liczyć zdarzenie $A$ przez jego przeciwieństwo:

$$
P(A) = 1 - P(A')
$$

Kiedy ten prosty wzór oszczędza najwięcej pracy? Zawsze wtedy, gdy w treści zadania pojawia się sformułowanie **„co najmniej raz”**, **„przynajmniej jeden”** albo **„nie więcej niż…”**. Zobacz tabelę przeciwieństw:

| Zdarzenie $A$ (trudne do liczenia wprost) | Zdarzenie przeciwne $A'$ (często ma tylko 1 albo kilka wyników!) |
|---|---|
| W $4$ rzutach monetą **co najmniej raz** wypadnie orzeł | W $4$ rzutach monetą **ani razu** nie wypadnie orzeł (same reszki) |
| W $3$ rzutach kostką **co najmniej raz** wypadnie szóstka | W $3$ rzutach kostką **w żadnym rzucie** nie wypadnie szóstka |
| Wylosowano **co najmniej jedną** kulę czarną | Nie wylosowano **ani jednej** kuli czarnej (same kule w innych kolorach) |
| Suma oczek na dwóch kostkach jest **mniejsza od $11$** | Suma oczek na dwóch kostkach jest **większa lub równa $11$** ($11$ lub $12$) |

### Przykład 1: Trzy rzuty kostką i „co najmniej jedna szóstka”

**Treść:** Rzucamy trzykrotnie symetryczną sześcienną kostką do gry. Jakie jest prawdopodobieństwo zdarzenia $A$, że **co najmniej raz** wypadnie szóstka?

**Dlaczego NIE wolno po prostu dodać $\frac{1}{6} + \frac{1}{6} + \frac{1}{6} = \frac{3}{6}$?**

Gdyby takie dodawanie działało, przy sześciu rzutach dostalibyśmy $\frac{6}{6} = 1$, czyli pewność wyrzucenia szóstki – a przecież w sześciu rzutach szóstka może nie wypaść ani razu. Sumowanie $\frac{1}{6} + \frac{1}{6} + \frac{1}{6}$ liczy wielokrotnie te serie, w których szóstka wypadła dwa albo trzy razy.

**Poprawne rozwiązanie przez zdarzenie przeciwne $A'$:**

```derivation
title: 'Przykład 1 – „Co najmniej jedna szóstka” przez zdarzenie przeciwne'
intro: 'Rzucamy trzykrotnie symetryczną sześcienną kostką do gry. Szukamy prawdopodobieństwa zdarzenia $A$, że **co najmniej raz** wypadnie szóstka.'
task: 'P(A)'
idea: 'Prawdopodobieństwo klasyczne to liczba wyników sprzyjających podzielona przez liczbę wszystkich – gdy każdy wynik jest tak samo prawdopodobny. „Co najmniej raz” to trzy przypadki (jedna, dwie albo trzy szóstki), a jego przeciwieństwo – „ani razu” – tylko jeden. Liczymy więc $P(A'')$ i odejmujemy od $1$.'
steps:
  - text: 'Każdy z trzech rzutów daje $6$ wyników, a każdy wynik jednego rzutu łączy się z każdym wynikiem pozostałych – reguła mnożenia:'
    eq: '\lvert \Omega \rvert = 6 \cdot 6 \cdot 6 = 216'
    op: 'Liczymy wyniki bez szóstki: w każdym rzucie $1$, $2$, $3$, $4$ lub $5$'
    why: 'Przeciwieństwem „co najmniej raz wypadła szóstka” jest „ani razu nie wypadła szóstka”. Wtedy w każdym rzucie zostaje $5$ dozwolonych wyników i znów działa reguła mnożenia.'
  - eq: '\lvert A'' \rvert = 5 \cdot 5 \cdot 5 = 125'
    op: 'Dzielimy sprzyjające przez wszystkie'
    why: 'Wszystkie $216$ uporządkowanych trójek są jednakowo prawdopodobne, więc działa definicja klasyczna: $P = \frac{\text{sprzyjające}}{\text{wszystkie}}$.'
  - eq: 'P(A'') = \frac{125}{216}'
    op: 'Odejmujemy od $1$: $P(A) = 1 - P(A'')$'
    why: 'Każdy wynik należy albo do $A$, albo do $A''$ – nigdy do obu naraz – i żaden nie zostaje poza nimi. Razem to cała przestrzeń $\Omega$, której prawdopodobieństwo wynosi $1$.'
  - eq: 'P(A) = 1 - \frac{125}{216}'
    op: 'Zapisujemy $1 = \frac{216}{216}$ i odejmujemy liczniki'
    why: 'Liczniki można odjąć dopiero przy wspólnym mianowniku. Jedynka to całość podzielona na $216$ równych części.'
  - eq: 'P(A) = \frac{216 - 125}{216}'
final: 'P(A) = \frac{91}{216} \approx 0{,}421'
result: 'Prawdopodobieństwo wyrzucenia co najmniej jednej szóstki w trzech rzutach wynosi $\frac{91}{216}$ (ok. $42{,}1\%$). Zamiast rozpatrywać trzy osobne przypadki, wystarczyło jedno mnożenie!'
```

## Drzewka probabilistyczne – wizualna mapa szans

Gdy doświadczenie przebiega **etap po etapie**, a szanse poszczególnych wyników nie są równe albo zmieniają się w kolejnych krokach, najlepszym narzędziem jest **drzewko probabilistyczne** (schemat rozgałęzień z wpisanymi szansami na każdej gałęzi). Działają na nim dwie proste zasady:

- **Wzdłuż jednej gałęzi (etap 1 I etap 2):** prawdopodobieństwa **mnożysz**.
- **Pomiędzy różnymi gałęziami (scenariusz 1 ALBO scenariusz 2):** prawdopodobieństwa **zdarzeń rozłącznych** (takich, które nie mogą zajść jednocześnie) **dodajesz**.

### Przykład 2: Dwa losowania z pudełka ze zwracaniem

**Treść:** W nieprzezroczystym pudełku znajdują się **$3$ kule białe** i **$2$ kule czarne** (razem $5$ kul). Losujemy jedną kulę, zapisujemy jej kolor, **wrzucamy ją z powrotem** (to **losowanie ze zwracaniem** – skład pudełka pozostaje taki sam w drugim kroku) i losujemy drugi raz. Jakie jest prawdopodobieństwo, że wylosujemy kule **różnych kolorów**?

```scene
model: matematyka/drzewko-i-tabelka-losowania
title: Drzewko w tabelce – 25 par kul
caption: 'Te same dwa losowania ze zwracaniem co na drzewku poniżej. Wiersz – pierwsza kula, kolumna – druga; pól sprzyjających jest tyle, ile iloczyn liczników na gałęziach.'
height: 470
params: { widok: symulator, doswiadczenie: dwie-kule, czerwone: 0, zielone: 0, niebieskie: 0, biale: 3, czarne: 2, zwracanie: true }
controls:
  - id: zdarzenie
    label: Zdarzenie
    type: choice
    value: rozne-kolory
    options:
      - { value: rozne-kolory, label: różne kolory }
      - { value: dwie-biale, label: dwie białe }
      - { value: dwie-czarne, label: dwie czarne }
steps:
  - title: Różne kolory
    text: 'Biała, potem czarna: $3 \cdot 2 = 6$ pól; czarna, potem biała: kolejne $6$. Razem $12$ z $25$, czyli $\frac{12}{25}$ – tyle co suma dwóch gałęzi drzewka.'
    state: { zdarzenie: rozne-kolory, proby: 0 }
  - title: Dwie białe
    text: '$3 \cdot 3 = 9$ pól z $25$: $\frac{9}{25} = \frac{3}{5} \cdot \frac{3}{5}$ – wzdłuż gałęzi prawdopodobieństwa się mnożą.'
    state: { zdarzenie: dwie-biale, proby: 0 }
  - title: Kontrola sumą
    text: 'Dwie czarne to $4$ pola. $9 + 6 + 6 + 4 = 25$ – końcówki drzewka dają razem $1$.'
    state: { zdarzenie: dwie-czarne, proby: 0 }
  - title: Twoja kolej
    text: 'Wróć do różnych kolorów i wykonaj serię $1000$ losowań. Czy częstość zbliża się do $0{,}48$?'
    state: { zdarzenie: rozne-kolory, proby: 0 }
parts:
  - id: wyniki
    name: Tabelka par kul
    text: 'Każda para (pierwsza kula, druga kula) jest tak samo prawdopodobna – $\frac{1}{25}$.'
  - id: prawdopodobienstwo
    name: Prawdopodobieństwo
    text: 'Pola sprzyjające przez $25$.'
  - id: losowanie
    name: Losowanie
    text: 'Serie losowań ze zwracaniem.'
```

**Rozwiązanie z drzewkiem:** Ponieważ kulę wrzucamy z powrotem, w obu losowaniach szansa na kulę białą wynosi $\frac{3}{5}$, a na czarną $\frac{2}{5}$.

```text
                Start
              /       \
       3/5   /         \   2/5
            /           \
         Biala          Czarna
        /     \        /      \
   3/5 /   2/5 \  3/5 /    2/5 \
      B         C    B          C

  P(B,B) = 9/25   P(B,C) = 6/25   P(C,B) = 6/25   P(C,C) = 4/25
```

```derivation
title: 'Przykład 2 – Obliczenia z drzewka probabilistycznego'
intro: 'Najpierw sprawdzamy sumę wszystkich końcówek drzewa (test kontrolny), a następnie wyznaczamy prawdopodobieństwo wylosowania kul różnych kolorów.'
idea: 'Kulę wrzucamy z powrotem, więc w każdym losowaniu $P(\text{B}) = \frac{3}{5}$ i $P(\text{C}) = \frac{2}{5}$. Wzdłuż gałęzi drzewka prawdopodobieństwa mnożymy (oba etapy muszą zajść po kolei), a końcówki różnych gałęzi dodajemy (zachodzi jedna albo druga).'
parts:
  - label: 'a) test kontrolny'
    task: '\frac{9}{25} + \frac{6}{25} + \frac{6}{25} + \frac{4}{25}'
    idea: 'Każde doświadczenie kończy się w dokładnie jednej z czterech końcówek, więc ich prawdopodobieństwa muszą dać razem $1$ – to szybki test, czy drzewko jest dobrze opisane.'
    steps:
      - eq: '\frac{9 + 6 + 6 + 4}{25} = \frac{25}{25}'
    final: '\frac{9}{25} + \frac{6}{25} + \frac{6}{25} + \frac{4}{25} = 1'
  - label: 'b) kule różnych kolorów'
    task: 'P(\text{różne kolory})'
    idea: 'Różne kolory to dwie rozłączne ścieżki: $(\text{B}, \text{C})$ albo $(\text{C}, \text{B})$. Kolejność ma znaczenie – najpierw czarna, potem biała to osobna gałąź drzewka.'
    steps:
      - text: 'Wzdłuż gałęzi mnożymy: biała wypada w $\frac{3}{5}$ przypadków, a w $\frac{2}{5}$ z nich potem czarna – „część z części” to iloczyn.'
        eq: 'P(\text{B}, \text{C}) = \frac{3}{5} \cdot \frac{2}{5} = \frac{6}{25}'
        op: 'Druga sprzyjająca gałąź: najpierw czarna, potem biała'
      - eq: 'P(\text{C}, \text{B}) = \frac{2}{5} \cdot \frac{3}{5} = \frac{6}{25}'
        op: 'Dodajemy obie gałęzie'
        why: 'Ścieżki $(\text{B}, \text{C})$ i $(\text{C}, \text{B})$ nie mogą zajść jednocześnie, więc ich prawdopodobieństwa dodajemy – to reguła dodawania dla zdarzeń rozłącznych.'
      - eq: 'P(\text{różne kolory}) = \frac{6}{25} + \frac{6}{25}'
    final: 'P(\text{różne kolory}) = \frac{12}{25} = 0{,}48'
result: 'Prawdopodobieństwo wylosowania kul różnych kolorów wynosi $\frac{12}{25}$ (czyli $0{,}48$, $48\%$).'
```

## Obalenie „błędu gracza”: dlaczego moneta nie ma pamięci?

Wyobraź sobie, że rzucasz idealnie uczciwą monetą **5 razy pod rząd** i za każdym razem wypada orzeł:

$$
(\text{O}, \text{O}, \text{O}, \text{O}, \text{O})
$$

Za chwilę wykonasz **szósty rzut**. Jaka jest szansa, że teraz wreszcie wypadnie reszka?

Wiele osób odruchowo odpowiada: „Przecież to niemożliwe, żeby ciągle wypadały orły! Teraz szansa na reszkę musi być ogromna, bo statystyka musi się wyrównać!”. To słynne złudzenie psychologiczne nazywa się **błędem gracza** (ang. *gambler's fallacy*).

**Co się tu naprawdę dzieje?** Moneta to kawałek metalu – nie pamięta poprzednich rzutów. Kolejne rzuty to **zdarzenia niezależne**, co oznacza, że wynik wcześniejszego rzutu w żaden sposób nie wpływa na szanse kolejnego. Przed szóstym rzutem prawdopodobieństwo reszki wynosi więc **dokładnie $\frac{1}{2}$ (czyli $50\%$)** – ani o ułamek procenta więcej!

Skąd bierze się to silne złudzenie? Z pomylenia **dwóch zupełnie różnych momentów w czasie**:

- **Przed pierwszym rzutem** szansa na serię sześciu orłów z rzędu rzeczywiście jest maleńka: $\left(\frac{1}{2}\right)^6 = \frac{1}{64}$ (około $1{,}56\%$).
- **Gdy pięć orłów już wypadło**, przeszłość jest faktem. Ze wszystkich $64$ możliwych sześcioelementowych ciągów w grze zostały już tylko **dwa**: `OOOOOO` oraz `OOOOOR` – i oba mają dokładnie taką samą szansę $\frac{1}{2}$!

```callout
kind: ciekawostka
title: Noc w Monte Carlo (1913) – najdroższy błąd gracza w historii
text: '18 sierpnia 1913 roku w kasynie w Monte Carlo kulka na ruletce zatrzymała się na czarnym polu aż **26 razy z rzędu**. Po kilkunastu czarnych przy stole zebrał się tłum graczy przekonanych, że „teraz już na pewno musi wypaść czerwone”. Stawiali gigantyczne sumy na czerwone runda po rundzie i stracili miliony franków, bo koło ruletki nie ma pamięci – w każdym zakręceniu szansa na czarne i na czerwone jest dokładnie taka sama.'
```

## Poćwicz samodzielnie

```reveal
title: 'Zadanie 1 – Co najmniej jedna reszka w trzech rzutach monetą'
prompt: 'Rzucamy trzykrotnie symetryczną monetą. Oblicz prawdopodobieństwo zdarzenia $A$, że wypadnie **co najmniej jedna reszka**.'
hint: 'Zamiast wypisywać wszystkie ciągi z jedną, dwiema lub trzema reszkami, znajdź jedyny wynik, w którym reszka nie pojawia się ani razu.'
idea: '„Co najmniej jedna reszka” obejmuje wiele ciągów, a jego przeciwieństwo – „ani jednej reszki”, czyli same orły – tylko jeden. Liczymy $P(A'')$ z definicji klasycznej (sprzyjające przez wszystkie) i odejmujemy od $1$.'
steps:
  - text: 'W każdym z trzech rzutów możliwe są $2$ wyniki (orzeł lub reszka) – reguła mnożenia:'
    eq: '\lvert \Omega \rvert = 2 \cdot 2 \cdot 2 = 8'
    op: 'Zdarzenie przeciwne: same orły, $A'' = \{(\text{O}, \text{O}, \text{O})\}$'
    why: 'Brak reszki jest możliwy tylko w jeden sposób – trzy orły z rzędu – więc $\lvert A'' \rvert = 1$, a wszystkich wyników jest $8$.'
  - eq: 'P(A'') = \frac{1}{8}'
    op: 'Odejmujemy od $1$: $P(A) = 1 - P(A'')$'
    why: 'Zdarzenie i jego przeciwieństwo dzielą całą przestrzeń między siebie bez wspólnej części, więc ich prawdopodobieństwa dają razem $1$.'
  - eq: 'P(A) = 1 - \frac{1}{8} = \frac{8}{8} - \frac{1}{8}'
final: 'P(A) = \frac{7}{8} = 0{,}875'
result: 'Prawdopodobieństwo wyrzucenia co najmniej jednej reszki wynosi $\frac{7}{8}$ (czyli $0{,}875$).'
```

```reveal
title: 'Zadanie 2 – Loteria ze zwracaniem losu'
prompt: 'W pudełku znajduje się $10$ losów, z czego $3$ są wygrywające, a $7$ pustych. Losujemy jeden los, sprawdzamy go, **wrzucamy z powrotem** do pudełka i losujemy drugi raz. Jakie jest prawdopodobieństwo, że **co najmniej raz** trafimy los wygrywający?'
hint: 'Najwygodniej policzyć na drzewku gałąź zdarzenia przeciwnego: „w pierwszym losowaniu pusty I w drugim losowaniu pusty”, a potem odjąć od $1$.'
idea: 'Przeciwieństwem „co najmniej raz wygrana” jest „dwa razy pusty los”. Los wraca do pudełka, więc w obu losowaniach szanse są takie same, a wzdłuż jednej gałęzi drzewka mnożymy prawdopodobieństwa kolejnych etapów. Na końcu odejmujemy od $1$.'
steps:
  - text: 'Spośród $10$ losów $7$ jest pustych, a po zwróceniu losu skład pudełka się nie zmienia:'
    eq: 'P(\text{pusty}) = \frac{7}{10}'
    op: 'Pusty w pierwszym **i** w drugim losowaniu: mnożymy'
    why: 'Pusty los wypada w $\frac{7}{10}$ przypadków, a w $\frac{7}{10}$ z nich drugi los też jest pusty. „Część z części” to iloczyn.'
  - eq: 'P(A'') = \frac{7}{10} \cdot \frac{7}{10} = \frac{49}{100}'
    op: 'Odejmujemy od $1$: $P(A) = 1 - P(A'')$'
  - eq: 'P(A) = 1 - \frac{49}{100}'
final: 'P(A) = \frac{51}{100} = 0{,}51'
result: 'Prawdopodobieństwo trafienia co najmniej jednego losu wygrywającego wynosi $\frac{51}{100}$ (czyli $0{,}51$, $51\%$).'
```

```reveal
title: 'Zadanie 3 – Dwie kostki i suma mniejsza od 11'
prompt: 'Rzucamy dwiema symetrycznymi sześciennymi kostkami do gry. Oblicz prawdopodobieństwo, że suma wyrzuconych oczek jest **mniejsza od $11$**.'
hint: 'Liczb mniejszych od $11$ jest bardzo dużo, ale sum większych lub równych $11$ jest malutko – tylko $11$ oraz $12$! Policz najpierw zdarzenie przeciwne.'
idea: 'Sum mniejszych od $11$ jest dużo (od $2$ do $10$), a sum co najmniej $11$ – tylko dwie: $11$ i $12$. Liczymy więc zdarzenie przeciwne, dzielimy przez liczbę wszystkich par (definicja klasyczna) i odejmujemy od $1$.'
steps:
  - text: 'Każda uporządkowana para wyników $(a, b)$ na dwóch kostkach jest jednakowo prawdopodobna:'
    eq: '\lvert \Omega \rvert = 6 \cdot 6 = 36'
    op: 'Pary o sumie $11$: $(5, 6)$ i $(6, 5)$; o sumie $12$: $(6, 6)$'
    why: 'Kostki są rozróżnialne (pierwsza i druga), więc $(5, 6)$ i $(6, 5)$ to dwie różne pary – w tabelce $6 \times 6$ dwa różne pola. Para $(6, 6)$ jest tylko jedna.'
  - eq: '\lvert A'' \rvert = 2 + 1 = 3'
    op: 'Dzielimy sprzyjające przez wszystkie'
  - eq: 'P(A'') = \frac{3}{36} = \frac{1}{12}'
    op: 'Odejmujemy od $1$: $P(A) = 1 - P(A'')$'
  - eq: 'P(A) = 1 - \frac{1}{12}'
final: 'P(A) = \frac{11}{12}'
result: 'Prawdopodobieństwo otrzymania sumy oczek mniejszej od $11$ wynosi $\frac{11}{12}$.'
```

## Fiszki: najważniejsze intuicje probabilistyczne

```flashcards
title: Utrwal fundamenty prawdopodobieństwa
cards:
  - { front: 'Kiedy wolno użyć wzoru Laplace''a $P(A) = \frac{\lvert A \rvert}{\lvert \Omega \rvert}$?', back: 'Wyłącznie wtedy, gdy wszystkie zdarzenia elementarne w zbiorze $\Omega$ są **jednakowo prawdopodobne**.' }
  - { front: 'Jak brzmi zdarzenie przeciwne do „co najmniej raz wypadła szóstka”?', back: '„Ani razu nie wypadła szóstka” (zero szóstek w całej serii rzutów).' }
  - { front: 'Jak łączysz liczby na gałęziach drzewka probabilistycznego?', back: 'Wzdłuż jednej ścieżki (kolejne etapy – „i”) **mnożysz**; dla kilku różnych ścieżek (rozłączne scenariusze – „albo”) **dodajesz**.' }
  - { front: 'Co oznacza wynik $P(A) = 1{,}25$ w rozwiązaniu zadania?', back: 'Pewny błąd w obliczeniach! Prawdopodobieństwo każdego zdarzenia musi spełniać warunek $0 \le P(A) \le 1$.' }
  - { front: 'Na czym polega „błąd gracza”?', back: 'Na fałszywym przekonaniu, że seria takich samych wyników (np. pięć orłów z rzędu) zwiększa szansę na przeciwny wynik w następnym rzucie. Moneta i kostka nie mają pamięci!' }
```

## Sprawdź się

```quiz
title: Sprawdź, czy widzisz pułapki prawdopodobieństwa
questions:
  - question: 'Rzucamy dwiema symetrycznymi sześciennymi kostkami. Możliwych sum oczek jest $11$ (od $2$ do $12$). Dlaczego prawdopodobieństwo otrzymania sumy $7$ wynosi $\frac{1}{6}$, a nie $\frac{1}{11}$?'
    options:
      - text: 'Ponieważ sumy od $2$ do $12$ nie są jednakowo prawdopodobne – jednakowo prawdopodobne jest $36$ uporządkowanych par wyników, a sumę $7$ daje aż $6$ z nich.'
        correct: true
      - text: 'Ponieważ sumy parzyste zawsze wypadają rzadziej niż nieparzyste.'
        feedback: 'Sprawdź sumę $6$ ($5$ par) i sumę $3$ ($2$ pary) – parzystość nie decyduje o liczbie par. Kluczowa jest liczba uporządkowanych par $(a, b)$ dających daną sumę.'
      - text: 'Ponieważ liczba $7$ leży dokładnie w środku, więc wzór Laplace''a nakazuje podzielić $1$ przez liczbę ścianek jednej kostki.'
        feedback: 'To zbieg okoliczności, że $\frac{6}{36} = \frac{1}{6}$. Dla sumy $6$ mamy $5$ par i prawdopodobieństwo $\frac{5}{36}$, a dla sumy $2$ tylko $1$ parę i $\frac{1}{36}$.'
      - text: 'Ponieważ na jednej kostce można wyrzucić $7$ oczek.'
        feedback: 'Na zwykłej sześciennej kostce największy wynik to $6$, a suma $7$ pochodzi z dwóch kostek razem.'
    explanation: 'W modelu klasycznym dzielimy $\lvert A \rvert$ przez $\lvert \Omega \rvert$ tylko dla równoprawnych zdarzeń elementarnych – tutaj są nimi $36$ uporządkowanych par $(a, b)$.'
  - question: 'Jak brzmi zdarzenie przeciwne $A''$ do zdarzenia $A$: „w czterech rzutach kostką **co najmniej raz** wypadła szóstka”?'
    options:
      - text: '„W żadnym z czterech rzutów nie wypadła szóstka.”'
        correct: true
      - text: '„W czterech rzutach wypadły same szóstki.”'
        feedback: 'Same szóstki również należą do zdarzenia $A$ („co najmniej raz” obejmuje $1, 2, 3$ lub $4$ szóstki).'
      - text: '„W czterech rzutach szóstka wypadła dokładnie raz.”'
        feedback: 'Jedna szóstka spełnia warunek „co najmniej raz”, więc należy do $A$, a nie do $A''$.'
      - text: '„W czterech rzutach ani razu nie wypadła jedynka.”'
        feedback: 'Zdarzenie przeciwne musi zaprzeczać dokładnie warunkowi z $A$ (dotyczącemu szóstki), bez zmieniania badanej cyfry.'
    explanation: 'Zaprzeczeniem warunku „co najmniej jeden raz” jest zawsze „zero razy” (czyli „ani razu”).'
  - question: 'Rzucamy symetryczną monetą $5$ razy. Jakie jest prawdopodobieństwo, że **co najmniej raz** wypadnie orzeł?'
    options:
      - text: '$\frac{31}{32}$'
        correct: true
      - text: '$\frac{5}{32}$'
        feedback: 'To byłoby prawdopodobieństwo wyrzucenia dokładnie jednego orła, a nie co najmniej jednego.'
      - text: '$\frac{1}{32}$'
        feedback: '$\frac{1}{32}$ to prawdopodobieństwo zdarzenia przeciwnego (samych reszek). Trzeba je jeszcze odjąć od $1$!'
      - text: '$\frac{15}{16}$'
        feedback: '$\frac{15}{16}$ to wynik dla $4$ rzutów monetą ($2^4 = 16$). Dla $5$ rzutów mamy $2^5 = 32$ możliwości.'
    explanation: |
      Wszystkich równoprawnych wyników jest:

      $$
      \lvert \Omega \rvert = 2^5 = 32
      $$

      Jedyny wynik bez orła to pięć reszek (zdarzenie przeciwne $A'$), więc:

      $$
      P(A') = \frac{1}{32}
      $$

      Odejmujemy to prawdopodobieństwo od jedynki:

      $$
      P(A) = 1 - \frac{1}{32} = \frac{31}{32}
      $$
  - question: 'Uczciwą sześcienną kostką rzucono $4$ razy i za każdym razem wypadła szóstka. Jakie jest prawdopodobieństwo, że w **piątym rzucie** NIE wypadnie szóstka?'
    options:
      - text: 'Dokładnie $\frac{5}{6}$'
        correct: true
      - text: 'Większe niż $\frac{5}{6}$, bo po serii szóstek musi w końcu wypaść inna liczba.'
        feedback: 'To właśnie „błąd gracza”! Kostka nie pamięta wcześniejszych rzutów, więc w piątym rzucie nadal każda z $6$ ścianek ma identyczną szansę $\frac{1}{6}$.'
      - text: 'Mniejsze niż $\frac{5}{6}$, bo kostka ma dziś „szczęśliwą passę” szóstek.'
        feedback: 'Uczciwa kostka nie ma żadnej „passy” – każdy kolejny rzut jest całkowicie niezależny od poprzednich.'
      - text: '$1 - \left(\frac{1}{6}\right)^5$'
        feedback: 'To byłaby szansa, że w serii pięciu dopiero planowanych rzutów nie wypadnie pięć szóstek z rzędu. Tymczasem cztery pierwsze rzuty już się wydarzyły i pytamy wyłącznie o piąty rzut.'
    explanation: 'Kolejne rzuty symetryczną kostką są niezależne. W piątym rzucie $5$ wyników z $6$ nie jest szóstką, więc prawdopodobieństwo wynosi dokładnie $\frac{5}{6}$.'
```

## Podsumowanie

- **Definicja klasyczna** $P(A) = \frac{\lvert A \rvert}{\lvert \Omega \rvert}$ ma jeden nienaruszalny warunek: wszystkie zdarzenia elementarne w $\Omega$ muszą być **jednakowo prawdopodobne**.
- W zadaniach z dwiema kostkami lub monetami nie myl sumy albo opisu słownego z przestrzenią $\Omega$ – rozróżniaj elementy (np. czerwona i niebieska kostka daje $36$ równoprawnych par).
- Każde prawdopodobieństwo mieści się w przedziale $[0, 1]$ ($P(\emptyset) = 0$, $P(\Omega) = 1$).
- Gdy widzisz sformułowanie **„co najmniej raz”**, najpierw sprawdź, czy nie lepiej policzyć **prawdopodobieństwa zdarzenia przeciwnego** („ani razu”) i zastosować wzór $P(A) = 1 - P(A')$.
- W drzewkach probabilistycznych prawdopodobieństwa **wzdłuż gałęzi mnożysz**, a wyniki z różnych rozłącznych gałęzi **dodajesz**. Niezależne losowania nie mają pamięci – „błąd gracza” nie działa.
