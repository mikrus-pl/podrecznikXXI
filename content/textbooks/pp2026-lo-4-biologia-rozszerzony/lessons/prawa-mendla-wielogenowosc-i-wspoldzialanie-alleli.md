---
title: Prawa Mendla, krzyżówki testowe i współdziałanie alleli oraz genów
requirements: ["XIV.1.1", "XIV.1.2"]
minutes: 55
status: recenzja
goals:
  - 'zapiszesz i przeanalizujesz krzyżówki jednogenowe, dwugenowe oraz testowe, obliczając prawdopodobieństwa genotypów i fenotypów,'
  - 'rozróżnisz dominację pełną, dominację niepełną, kodominację oraz dziedziczenie z udziałem alleli wielokrotnych,'
  - 'wyjaśnisz zasady dziedziczenia wielogenowego oraz współdziałania dwóch lub większej liczby genów,'
  - 'zastosujesz rachunek prawdopodobieństwa do szybkiego rozwiązywania krzyżówek wielogenowych bez rysowania rozbudowanych tabel.'
keywords: [prawa Mendla, krzyżówka testowa, dominacja pełna, dominacja niepełna, kodominacja, allele wielokrotne, grupy krwi AB0, dziedziczenie dwugenowe, dziedziczenie wielogenowe, epistaza, geny komplementarne, plejotropia]
---

## Od bezpiecznej transfuzji krwi po hodowlę roślin i cechy rodzinne

Przed każdą transfuzją szpital sprawdza grupę krwi w układach AB0 i Rh, a hodowcy zbóż przez lata krzyżują odmiany, aby uzyskać wyższe plony. W codziennym życiu widzimy też, że dwoje rodziców o brązowych oczach może mieć dziecko o oczach niebieskich, a wzrost ludzi przyjmuje ciągły zakres wartości.

Wszystkie te zjawiska wynikają ze ścisłych reguł rozdzielania alleli w mejozie oraz ze sposobów, w jakie allele i różne geny współdziałają ze sobą. Opanowanie praw Mendla i rachunku prawdopodobieństwa otwiera drogę do mapowania genów, analizy rodowodów medycznych oraz genetyki populacji.

```recap
title: Zanim zaczniesz – odśwież podstawy krzyżówek, mejozy i układu Rh
prompt: Rozwiń karty, aby przypomnieć sobie podstawowe pojęcia genetyczne, rozdział chromosomów w mejozie oraz podstawy grup krwi.
tabs:
  - label: Allel, genotyp i fenotyp
    text: 'Różne wersje tego samego genu to **allele**. Zestaw alleli osobnika to **genotyp** (homozygota $AA$ lub $aa$, heterozygota $Aa$), a zespół obserwowalnych cech to **fenotyp**.'
    link: /lekcja/pp2025-sp-8-biologia/mendel-i-krzyzowki
    linkLabel: 'Wróć do podstaw o krzyżówkach Mendla'
  - label: Mejoza i rozdział chromosomów
    text: 'W anafazie I mejozy chromosomy homologiczne rozchodzą się losowo do biegunów komórki. Dzięki temu każda gameta dostaje po jednym chromosomie z każdej pary.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/mejoza-crossing-over-i-zmiennosc-genetyczna
    linkLabel: 'Wróć do lekcji o mejozie'
  - label: Podstawy grup krwi AB0
    text: 'O grupie krwi AB0 decydują antygeny A i B obecne na błonie krwinek czerwonych. Krew grupy 0 nie ma ani antygenu A, ani antygenu B.'
    link: /lekcja/pp2025-sp-8-biologia/dziedziczenie-grup-krwi
    linkLabel: 'Wróć do podstaw o grupach krwi'
  - label: Czynnik Rh i konflikt serologiczny
    text: 'Obecność białkowego antygenu D na erytrocytach daje grupę $\text{Rh}+$, a jego brak oznacza $\text{Rh}-$. Niezgodność Rh między matką a płodem może wywołać konflikt serologiczny.'
    link: /lekcja/pp2026-lo-3-biologia-rozszerzony/szczepienia-konflikt-serologiczny-alergie-i-autoagresja
    linkLabel: 'Wróć do lekcji o konflikcie serologicznym'
```

## I i II prawo Mendla oraz krzyżówka testowa

Zanim zapiszesz pierwszą krzyżówkę, precyzyjnie odróżnij cztery podstawowe pojęcia genetyki:

- **Allel** to jedna z wariantowych wersji tego samego genu leżąca w tym samym miejscu chromosomu (locus), a nie osobny gen.
- **Genotyp** to zapis alleli w DNA danego organizmu (nie widać go bezpośrednio gołym okiem), natomiast **fenotyp** to obserwowalna cecha powstała ze współdziałania genotypu i środowiska.
- **Homozygota** to osobnik mający dwa identyczne allele danego genu ($AA$ lub $aa$), natomiast **heterozygota** ma dwa różne allele tego genu ($Aa$). Oba określenia odnoszą się do konkretnego genu, a nie do płci ani całego genomu.

Gregor Mendel sformułował dwa prawa opisujące losy genów podczas powstawania gamet. Dziś wiemy, że oba prawa mają bezpośrednie podłoże w przebiegu mejozy.

- **I prawo Mendla (prawo czystości gamet):** podczas mejozy para alleli danego genu rozdziela się tak, że każda gameta otrzymuje wyłącznie jeden allel z pary. Gamety są więc „czyste” pod względem każdej cechy.
- **II prawo Mendla (prawo niezależnej segregacji cech):** allele dwóch lub większej liczby genów leżących na **różnych parach chromosomów homologicznych** trafiają do gamet niezależnie od siebie.

W praktyce laboratoryjnej i hodowlanej często znamy fenotyp dominujący osobnika, ale nie znamy jego genotypu (może to być homozygota $AA$ albo heterozygota $Aa$). Aby ustalić ten genotyp, wykonujemy **krzyżówkę testową**.

```callout
kind: definicja
title: Krzyżówka testowa
text: '**Krzyżówka testowa** polega na skrzyżowaniu osobnika o fenotypie dominującym i nieznanym genotypie ($AA$ lub $Aa$) z **homozygotą recesywną ($aa$)**. Jeśli całe potomstwo ma cechę dominującą, badany osobnik był homozygotą $AA$. Jeśli w potomstwie pojawia się cecha recesywna (w stosunku $1:1$), badany osobnik był heterozygotą $Aa$.'
```

```scene
model: biologia/krzyzowka-mendla
title: Szachownica Punnetta – krzyżówka heterozygot i krzyżówka testowa
caption: 'Model krzyżówki jednogenowej dla barwy nasion grochu (allel A – żółte, allel a – zielone). Przełączaj genotypy rodziców, aby porównać krzyżówkę heterozygot (Aa × Aa) z krzyżówką testową (AA × aa oraz Aa × aa).'
height: 480
start: steps
params: { tryb: gen, ojciec: Aa, matka: Aa, pokaz: 3 }
steps:
  - title: Krzyżówka dwóch heterozygot (Aa × Aa)
    text: 'Każdy z rodziców wytwarza po dwa rodzaje gamet (A i a) z równym prawdopodobieństwem. W potomstwie otrzymujemy stosunek genotypów $1\ AA : 2\ Aa : 1\ aa$ oraz stosunek fenotypów $3 : 1$.'
    state: { tryb: gen, ojciec: Aa, matka: Aa, pokaz: 3 }
    focus: licznik
  - title: Krzyżówka testowa homozygoty dominującej (AA × aa)
    text: 'Homozygota dominująca ($AA$) daje wyłącznie gamety $A$, a homozygota recesywna ($aa$) wyłącznie gamety $a$. Wszystkie osobniki potomne są heterozygotami $Aa$ o fenotypie dominującym ($100\%$ żółtych).'
    state: { tryb: gen, ojciec: AA, matka: aa, pokaz: 3 }
    focus: szachownica
  - title: Krzyżówka testowa heterozygoty (Aa × aa)
    text: 'Heterozygota ($Aa$) przekazuje allel $a$ połowie swoich gamet. W połączeniu z gametami $a$ drugiego rodzica połowa potomstwa ma cechę recesywną – stosunek fenotypowy wynosi $1 : 1$.'
    state: { tryb: gen, ojciec: Aa, matka: aa, pokaz: 3 }
    focus: licznik
parts:
  - id: rodzice
    name: Genotypy rodziców
    text: 'Pary alleli osobników pokolenia rodzicielskiego (P), które rozdzielą się podczas mejozy.'
  - id: gamety
    name: Gamety
    text: 'Komórki rozrodcze zawierające po jednym allelu z pary zgodnie z I prawem Mendla.'
  - id: szachownica
    name: Szachownica Punnetta
    text: 'Zestawienie wszystkich jednakowo prawdopodobnych połączeń gamet obojga rodziców.'
  - id: licznik
    name: Rozkład genotypów i fenotypów
    text: 'Procentowy i liczbowy bilans genotypów oraz fenotypów wyliczony z pól szachownicy.'
controls:
  - id: ojciec
    label: Rodzic 1 (góra)
    type: choice
    value: Aa
    options:
      - { value: AA, label: 'AA (żółte)' }
      - { value: Aa, label: 'Aa (żółte)' }
      - { value: aa, label: 'aa (zielone)' }
  - id: matka
    label: Rodzic 2 (lewa strona)
    type: choice
    value: Aa
    options:
      - { value: AA, label: 'AA (żółte)' }
      - { value: Aa, label: 'Aa (żółte)' }
      - { value: aa, label: 'aa (zielone)' }
  - id: pokaz
    label: Etap rozwiązania
    type: choice
    value: 3
    options:
      - { value: 0, label: 'Sami rodzice' }
      - { value: 1, label: 'Gamety' }
      - { value: 2, label: 'Szachownica' }
      - { value: 3, label: 'Pełny wynik' }
```

## Współdziałanie alleli tego samego genu

Relacja między dwoma allelami w tym samym miejscu chromosomu (locus) nie zawsze polega na całkowitym zagłuszeniu jednego allelu przez drugi. Wyróżniamy trzy podstawowe typy współdziałania alleli:

1. **Dominacja pełna:** u heterozygoty ($Aa$) allel dominujący całkowicie maskuje efekt allelu recesywnego, więc fenotyp heterozygoty $Aa$ jest identyczny z homozygotą $AA$ (np. barwa nasion grochu lub czynnik Rh: $DD$ i $Dd$ dają grupę $\text{Rh}+$).
2. **Dominacja niepełna:** allel dominujący nie maskuje w pełni allelu recesywnego, więc heterozygota ma **cechę pośrednią** (nie widać w niej obu cech osobno). U dziwaczka (*Mirabilis jalapa*) $CC$ daje kwiaty czerwone, $cc$ białe, a $Cc$ różowe, co daje w $F_2$ stosunek fenotypów $1 : 2 : 1$.
3. **Kodominacja (współdominowanie):** oba allele heterozygoty są równorzędne i niezależnie ujawniają swoje produkty białkowe, a nie tworzą cechy pośredniej. W **grupie krwi AB** ($I^A I^B$) na powierzchni erytrocytów występują równocześnie antygeny A oraz antygeny B.

Układ grup krwi AB0 ilustruje także **allele wielokrotne** – czyli występowanie w populacji więcej niż dwóch wariantów tego samego genu ($I^A$, $I^B$, $i$). Nie oznacza to jednak, że jeden człowiek nosi trzy allele naraz: każda diploidalna komórka somatyczna ma zawsze tylko dwa allele z tej puli.

| Fenotyp (grupa krwi) | Możliwe genotypy | Antygeny na erytrocytach | Przeciwciała w osoczu |
| --- | --- | --- | --- |
| Grupa A | $I^A I^A$ lub $I^A i$ | antygen A | anty-B |
| Grupa B | $I^B I^B$ lub $I^B i$ | antygen B | anty-A |
| Grupa AB | $I^A I^B$ | antygeny A oraz B | brak anty-A i anty-B |
| Grupa 0 | $ii$ | brak antygenów A i B | anty-A oraz anty-B |

```callout
kind: uwaga
title: Precyzja w opisie układu AB0
text: 'W układzie grup krwi AB0 występują jednocześnie **trzy zjawiska**. Cały zestaw trzech alleli ($I^A$, $I^B$, $i$) to **allele wielokrotne**, a relacja między $I^A$ i $I^B$ u heterozygoty $I^A I^B$ to **kodominacja**. Z kolei relacje $I^A$ wobec $i$ oraz $I^B$ wobec $i$ to **dominacja pełna**.'
```

```scene
model: biologia/grupy-krwi
title: Antygeny na krwinkach jako skutek ekspresji alleli AB0 i Rh
caption: 'Krwinka czerwona dawcy i osocze biorcy. Zwróć uwagę na grupę AB (kodominacja: oba antygeny A i B na tej samej błonie) oraz grupę 0 (homozygota recesywna ii bez antygenów A i B). Przetocz krwinki i sprawdź zgodność.'
height: 490
start: steps
params: { widok: ab0, dawca: 'AB+', biorca: 'A+', przetocz: false, wynik: true }
steps:
  - title: Kodominacja w grupie AB
    text: 'Dawca o grupie AB (genotyp $I^A I^B$) ma na krwinkach jednocześnie trójkątne antygeny A i kwadratowe antygeny B. Oba allele uległy pełnej, niezależnej ekspresji.'
    state: { widok: ab0, dawca: 'AB+', biorca: 'A+', przetocz: false, wynik: true }
    focus: krwinka-dawcy
  - title: Skutek przetoczenia niezgodnego antygenu
    text: 'Biorca grupy A ma w osoczu przeciwciała anty-B. Po przetoczeniu krwinek AB przeciwciała anty-B rozpoznają antygen B i sklejają (aglutynują) krwinki dawcy.'
    state: { widok: ab0, dawca: 'AB+', biorca: 'A+', przetocz: true, wynik: true }
    focus: wynik
  - title: Homozygota recesywna 0 Rh− jako dawca
    text: 'Osoba z grupą 0 Rh− ma genotyp $ii dd$, więc jej krwinki nie niosą antygenów A, B ani D. Przeciwciała osocza biorcy nie mają się z czym związać.'
    state: { widok: ab0, dawca: '0-', biorca: 'A+', przetocz: true, wynik: true }
    focus: zgodni-biorcy
parts:
  - id: krwinka-dawcy
    name: Krwinka czerwona dawcy
    text: 'Erytrocyt z białkowo-cukrowymi antygenami powierzchniowymi kodowanymi przez allele AB0 i Rh.'
  - id: osocze-biorcy
    name: Osocze biorcy
    text: 'Płynna część krwi zawierająca przeciwciała skierowane przeciwko nieobecnym u biorcy antygenom A lub B.'
  - id: wynik
    name: Wynik próby zgodności
    text: 'Informacja, czy doszło do aglutynacji krwinek albo uczulenia na czynnik Rh.'
  - id: zgodni-biorcy
    name: Lista zgodnych biorców
    text: 'Zestaw grup krwi, które mogą bezpiecznie przyjąć koncentrat krwinek czerwonych tego dawcy.'
controls:
  - id: dawca
    label: Grupa krwi dawcy
    type: choice
    value: 'AB+'
    options:
      - { value: '0-', label: '0 Rh−' }
      - { value: '0+', label: '0 Rh+' }
      - { value: 'A-', label: 'A Rh−' }
      - { value: 'A+', label: 'A Rh+' }
      - { value: 'B-', label: 'B Rh−' }
      - { value: 'B+', label: 'B Rh+' }
      - { value: 'AB-', label: 'AB Rh−' }
      - { value: 'AB+', label: 'AB Rh+' }
  - id: biorca
    label: Grupa krwi biorcy
    type: choice
    value: 'A+'
    options:
      - { value: '0-', label: '0 Rh−' }
      - { value: '0+', label: '0 Rh+' }
      - { value: 'A-', label: 'A Rh−' }
      - { value: 'A+', label: 'A Rh+' }
      - { value: 'B-', label: 'B Rh−' }
      - { value: 'B+', label: 'B Rh+' }
      - { value: 'AB-', label: 'AB Rh−' }
      - { value: 'AB+', label: 'AB Rh+' }
  - id: przetocz
    label: Przetocz krwinki
    type: toggle
    value: false
```

## Współdziałanie dwóch i wielu genów (dziedziczenie dwugenowe i wielogenowe)

Wiele cech organizmów zależy nie od jednego, lecz od **dwóch lub większej liczby niezależnych genów**. Kiedy w krzyżówce dwugenowej krzyżujemy dwie podwójne heterozygoty ($AaBb \times AaBb$), klasyczny stosunek fenotypowy wynosi $9 : 3 : 3 : 1$. Jednak gdy produkty obu genów uczestniczą w tym samym szlaku biochemicznym, stosunek fenotypów ulega charakterystycznej modyfikacji.

Oto trzy najważniejsze formy dziedziczenia wielogenowego:

- **Geny komplementarne (komplementacja):** dwa różne geny dopełniają się tak, że cecha wymaga jednocześnie co najmniej jednego allelu dominującego w obu genach ($A\_B\_$), a nie tylko obecności jednego z nich. Brak allelu dominującego w którymkolwiek genie zatrzymuje syntezę fioletowego barwnika u groszku pachnącego i zmienia stosunek $9:3:3:1$ w **$9 : 7$**.
- **Epistaza:** allel jednego genu maskuje fenotypowe ujawnienie się innego genu – jest to więc oddziaływanie między dwoma różnymi genami, a nie dominacja alleli tego samego genu. U myszy gen $C/c$ decyduje o wytwarzaniu barwnika, a $A/a$ o jego rozkładzie; homozygota $cc$ jest biała niezależnie od $A/a$, co daje w $F_2$ stosunek **$9 : 3 : 4$**.
- **Dziedziczenie poligeniczne (kumulatywne):** wiele genów o niewielkim, sumującym się działaniu wspólnie kształtuje jedną cechę ilościową, taką jak wzrost, masa ciała czy odcień skóry człowieka. Im więcej alleli wzmacniających cechę posiada osobnik, tym silniejsze jest jej natężenie.

Dla porządku odróżnij dziedziczenie poligeniczne od **plejotropii**. W dziedziczeniu poligenicznym **wiele genów wpływa na jedną cechę**. W **plejotropii** zachodzi zależność odwrotna: **jeden gen wpływa jednocześnie na wiele pozornie niezwiązanych cech** (na przykład mutacja jednego genu kanału chlorkowego w mukowiscydozie zaburza równocześnie pracę płuc, trzustki i gruczołów potowych).

## Rachunek prawdopodobieństwa w krzyżówkach dwugenowych

Gdy w zadaniu występują dwa niezależne geny, nie musisz rysować szachownicy z 16 polami. Skoro geny dziedziczą się niezależnie, rozbij zadanie na **dwie osobne krzyżówki jednogenowe** i pomnóż otrzymane prawdopodobieństwa!

$$
P(X \text{ i } Y) = P(X) \cdot P(Y)
$$

Zobacz, jak ten sposób błyskawicznie rozwiązuje zadania egzaminacyjne z grup krwi oraz cech sprzężonych z dziedziczeniem dwugenowym.

```derivation
title: 'Obliczanie prawdopodobieństwa w krzyżówce dwugenowej (AB0 + Rh)'
intro: 'Matka ma grupę krwi A Rh+ (genotyp $I^A i Dd$), a ojciec grupę krwi B Rh+ (genotyp $I^B i Dd$). Geny układu AB0 i czynnika Rh leżą na różnych chromosomach. Oblicz prawdopodobieństwo urodzenia dziecka z grupą krwi $0\ \text{Rh}-$ oraz dziecka z grupą krwi $\text{AB Rh}+$.'
parts:
  - label: 'a) Krzyżówka niezależna dla układu AB0'
    task: 'I^A i \times I^B i'
    idea: 'Rozdzielamy allele do gamet: matka daje $I^A$ i $i$, ojciec daje $I^B$ i $i$.'
    steps:
      - eq: '\text{Potomstwo AB0: } I^A I^B \text{ (AB)},\; I^A i \text{ (A)},\; I^B i \text{ (B)},\; ii \text{ (0)}'
        op: 'Odczytaj prawdopodobieństwa poszczególnych grup krwi'
        why: 'Każde z czterech pól szachownicy ma równe prawdopodobieństwo równe $\frac{1}{4}$.'
      - eq: 'P(\text{grupa 0}) = \frac{1}{4}, \qquad P(\text{grupa AB}) = \frac{1}{4}'
        note: 'Obie szukane grupy krwi występują z takim samym prawdopodobieństwem $25\%$.'
    final: 'P(0) = \frac{1}{4}, \quad P(\text{AB}) = \frac{1}{4}'
  - label: 'b) Krzyżówka niezależna dla czynnika Rh'
    task: 'Dd \times Dd'
    idea: 'Allel $D$ ($\text{Rh}+$) dominuje całkowicie nad allelem $d$ ($\text{Rh}-$).'
    steps:
      - eq: '\text{Potomstwo Rh: } 1\ DD : 2\ Dd : 1\ dd'
        op: 'Zlicz genotypy dające $\text{Rh}+$ i $\text{Rh}-$'
        why: 'Fenotyp $\text{Rh}+$ dają genotypy $DD$ i $Dd$ (3 z 4), a $\text{Rh}-$ tylko $dd$ (1 z 4).'
      - eq: 'P(\text{Rh}-) = \frac{1}{4}, \qquad P(\text{Rh}+) = \frac{3}{4}'
        note: 'Stosunek fenotypowy wynosi $3 : 1$.'
    final: 'P(\text{Rh}-) = \frac{1}{4}, \quad P(\text{Rh}+) = \frac{3}{4}'
  - label: 'c) Mnożenie prawdopodobieństw zdarzeń niezależnych'
    task: 'P(0\ \text{Rh}-) \quad \text{oraz} \quad P(\text{AB Rh}+)'
    idea: 'Ponieważ geny leżą na różnych parach chromosomów, mnożymy wyniki z obu niezależnych krzyżówek.'
    steps:
      - eq: 'P(0\ \text{Rh}-) = P(0) \cdot P(\text{Rh}-) = \frac{1}{4} \cdot \frac{1}{4} = \frac{1}{16} = 6{,}25\%'
        op: 'Oblicz prawdopodobieństwo dla grupy $\text{AB Rh}+$'
        why: 'Stosujemy tę samą regułę iloczynu prawdopodobieństw.'
      - eq: 'P(\text{AB Rh}+) = P(\text{AB}) \cdot P(\text{Rh}+) = \frac{1}{4} \cdot \frac{3}{4} = \frac{3}{16} = 18{,}75\%'
        note: 'Bez rysowania 16-polowej tabeli mamy oba dokładne wyniki w kilka sekund.'
    final: 'P(0\ \text{Rh}-) = 6{,}25\%, \quad P(\text{AB Rh}+) = 18{,}75\%'
result: 'Metoda mnożenia prawdopodobieństw działa dla dowolnej liczby niezależnych genów – również przy trzech lub czterech parach alleli.'
```

```reveal
title: 'Zadanie maturalne: rozróżnienie dziedziczenia na podstawie stosunku w pokoleniu potomnym'
prompt: 'Skrzyżowano dwie rośliny heterozygotyczne pod względem dwóch niezależnych genów barwy kwiatów ($AaBb \times AaBb$). W pokoleniu potomnym otrzymano 92 rośliny o kwiatach fioletowych i 68 roślin o kwiatach białych. Określ przybliżony stosunek fenotypowy i wyjaśnij, jaki typ współdziałania genów zaszedł w tym doświadczeniu.'
hint: 'Podziel obie liczby przez sumę (160) i pomnóż przez 16, aby zobaczyć, jak układają się ułamki z szesnastu kombinacji $AaBb \times AaBb$.'
answer: 'Łączna liczba roślin wynosi $92 + 68 = 160$. Liczba roślin fioletowych stanowi $\frac{92}{160} \approx \frac{9}{16}$, a białych $\frac{68}{160} \approx \frac{7}{16}$, co odpowiada stosunkowi fenotypowemu **$9 : 7$**. Jest to przykład **współdziałania genów komplementarnych** – fioletowy barwnik powstaje wyłącznie wtedy, gdy roślina ma co najmniej po jednym allelu dominującym każdego z dwóch genów ($A\_B\_$).'
```

```scene
model: biologia/cztery-pola
title: Skąd bierze się szansa dwa na cztery?
experiment: Wskaż pola z jednym małym a. Czy można dostać je od każdego z rodziców?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    type: choice
    label: Szukamy
    value: 0
    options:
      - label: AA
        value: 0
      - label: Aa
        value: 1
      - label: aa
        value: 2
steps:
  - title: Dwa duże A
    text: W krzyżówce Aa × Aa każdy rodzic przekazuje A albo a z równą szansą. Tylko jedno pole łączy dwa A.
    state:
      wartosc: 0
  - title: Dwie drogi
    text: Możesz dostać A od pierwszego rodzica i a od drugiego lub odwrotnie. Obie drogi dają heterozygotę.
    state:
      wartosc: 1
  - title: Dwa małe a
    text: Jedno pole daje aa. Cztery równe pola opisują szanse dla każdego potomka, a nie obowiązkowy skład grupy czworga dzieci.
    state:
      wartosc: 2
```

## Sprawdź się

```quiz
title: Prawa Mendla i współdziałanie alleli oraz genów
questions:
  - question: 'W celu ustalenia genotypu czarnego królika (barwa czarna $B$ dominuje całkowicie nad białą $b$) wykonano krzyżówkę testową z białą samicą ($bb$). W miocie urodziło się 4 czarne i 3 białe króliki. Jaki był genotyp badanego samca?'
    options:
      - text: 'Był heterozygotą ($Bb$), ponieważ przekazał części potomstwa allel recesywny $b$.'
        correct: true
      - text: 'Był homozygotą dominującą ($BB$), ponieważ przeważały czarne króliki.'
        feedback: 'Homozygota dominująca $BB$ skrzyżowana z $bb$ daje wyłącznie potomstwo heterozygotyczne $Bb$ o fenotypie dominującym (zero białych osobników).'
      - text: 'Był homozygotą recesywną ($bb$), co wynika z obecności białego potomstwa.'
        feedback: 'Homozygota $bb$ miałaby białą sierść, a badany samiec był czarny.'
    explanation: 'Pojawienie się choćby jednego potomka o cesze recesywnej ($bb$) w krzyżówce testowej dowodzi, że badany rodzic o fenotypie dominującym musi posiadać allel recesywny, czyli jest heterozygotą ($Bb$).'
  - question: 'Który przykład najlepiej ilustruje kodominację?'
    options:
      - text: 'Obecność zarówno antygenów A, jak i antygenów B na erytrocytach osoby o genotypie $I^A I^B$.'
        correct: true
      - text: 'Różowy kolor kwiatów u heterozygoty dziwaczka powstałej ze skrzyżowania rośliny czerwonej i białej.'
        feedback: 'Różowy kolor pośredni to przykład dominacji niepełnej, a nie kodominacji.'
      - text: 'Ciągłe zróżnicowanie wzrostu u ludzi wynikające z działania wielu genów.'
        feedback: 'Wpływ wielu genów na jedną cechę ilościową to dziedziczenie poligeniczne.'
    explanation: 'W kodominacji oba allele heterozygoty ulegają pełnej i niezależnej ekspresji w fenotypie, bez tworzenia cechy pośredniej.'
  - question: 'Skrzyżowano dwa osobniki o genotypach $AaBb \times aabb$ (geny leżą na różnych parach chromosomów, dominacja pełna). Jakie jest prawdopodobieństwo uzyskania potomka o genotypie $Aabb$?'
    options:
      - text: '$25\%$ ($\frac{1}{4}$)'
        correct: true
      - text: '$50\%$ ($\frac{1}{2}$)'
        feedback: 'Z osobna $P(Aa) = \frac{1}{2}$ i $P(bb) = \frac{1}{2}$, ale dla zdarzeń niezależnych prawdopodobieństwa trzeba pomnożyć, nie dodać.'
      - text: '$6{,}25\%$ ($\frac{1}{16}$)'
        feedback: 'W krzyżówce $Aa \times aa$ szansa na $Aa$ to $\frac{1}{2}$, a w $Bb \times bb$ szansa na $bb$ to też $\frac{1}{2}$; ich iloczyn daje $\frac{1}{4}$.'
    explanation: 'Rozbijamy krzyżówkę na dwa niezależne geny: z $Aa \times aa$ mamy $P(Aa) = \frac{1}{2}$, a z $Bb \times bb$ mamy $P(bb) = \frac{1}{2}$. Iloczyn wynosi $\frac{1}{2} \cdot \frac{1}{2} = \frac{1}{4} = 25\%$.'
  - question: 'Czym różni się dziedziczenie wielogenowe (poligeniczne) od plejotropii?'
    options:
      - text: 'W dziedziczeniu poligenicznym wiele genów kształtuje jedną cechę, a w plejotropii jeden gen wpływa na wiele różnych cech.'
        correct: true
      - text: 'W dziedziczeniu poligenicznym uczestniczy wiele alleli jednego genu, a w plejotropii tylko dwa allele.'
        feedback: 'Wiele alleli jednego genu w populacji to allele wielokrotne, a nie dziedziczenie poligeniczne.'
      - text: 'Plejotropia dotyczy wyłącznie roślin, a dziedziczenie poligeniczne wyłącznie zwierząt.'
        feedback: 'Oba zjawiska występują powszechnie zarówno u roślin, jak i u zwierząt.'
    explanation: 'Poligenia to zależność „wiele genów → jedna cecha ilościowa” (np. wzrost), natomiast plejotropia to zależność „jeden gen → wiele cech fenotypowych” (np. wielonarządowe objawy jednej mutacji).'
```

## Podsumowanie

- **Prawa Mendla i krzyżówka testowa:** I prawo opisuje rozdział alleli do gamet, II prawo dotyczy niezależnej segregacji genów z różnych chromosomów, a krzyżówka testowa z homozygotą recesywną ($aa$) pozwala wykryć heterozygotę ($Aa$).
- **Współdziałanie alleli:** wyróżniamy dominację pełną ($Aa$ jak $AA$), dominację niepełną (cecha pośrednia, stosunek $1:2:1$), kodominację (niezależne ujawnienie obu alleli, np. $I^A I^B$) oraz allele wielokrotne (np. $I^A, I^B, i$).
- **Współdziałanie różnych genów:** geny komplementarne (stosunek $9:7$), epistaza (np. $9:3:4$) oraz dziedziczenie poligeniczne (wiele genów sumuje efekt dla cechy ilościowej) modyfikują klasyczne proporcje mendlowskie.
- **Rachunek prawdopodobieństwa:** prawdopodobieństwo złożonego genotypu lub fenotypu dla niezależnych genów obliczamy jako iloczyn prawdopodobieństw dla każdego genu osobno.
