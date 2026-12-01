---
title: 'Powtórka: dziedziczność, zmienność i ewolucja'
requirements: ["V.1", "V.6", "V.7", "V.9", "V.10", "VI.1", "VI.2", "VIII.2"]
minutes: 45
status: szkic
goals:
  - 'połączysz w jedną spójną całość wiedzę o DNA, mutacjach, prawach Mendla, chorobach genetycznych i ewolucji,'
  - 'utrwalisz definicje wszystkich kluczowych pojęć rozdziału za pomocą fiszek i dopasowań,'
  - 'przećwiczysz zapisywanie i analizę krzyżówek jednogenowych, dziedziczenia płci oraz nosicielstwa chorób,'
  - 'sprawdzisz swoją gotowość do sprawdzianu na przekrojowym teście i liście kontrolnej.'
keywords: [powtórka, DNA, mutacja, zmienność środowiskowa, pierwsze prawo Mendla, krzyżówka jednogenowa, dziedziczenie płci, hemofilia, mukowiscydoza, ewolucja, dobór naturalny, dobór sztuczny, wymieranie gatunków]
---

## Mapa całego rozdziału – od jednej cząsteczki do całej planety

Na pierwszy rzut oka genetyka i ewolucja mogą wyglądać jak dwa osobne tematy. W rzeczywistości to **jedna wielka opowieść**: zaczyna się od cieniutkiej nici DNA w pojedynczej komórce, a kończy na milionach gatunków zasiedlających lasy, pustynie i oceany!

Przejdź tę ścieżkę w sześciu krokach i sprawdź, jak wszystko łączy się ze sobą:

```steps
title: Cały rozdział w sześciu połączonych krokach
steps:
  - icon: 🧬
    title: 1. DNA – wspólny język życia
    text: 'Każda komórka bakterii, grzyba, rośliny i zwierzęcia zawiera **DNA** – instrukcję budowy białek i działania organizmu zapisaną czteroliterowym kodem.'
  - icon: ⚡
    title: 2. Mutacje kontra środowisko
    text: '**Mutacja** to trwała zmiana w DNA (neutralna, szkodliwa lub korzystna) – źródło **zmienności genetycznej** przekazywanej z gametami. **Zmienność środowiskowa** (np. opalenizna, wielkość liści w cieniu) nie zmienia DNA i nie przechodzi na potomstwo.'
  - icon: 🌱
    title: 3. Mendel, allele i krzyżówki
    text: 'Chromosomy występują parami; gen ma warianty – **allele** (dominujący $A$ i recesywny $a$). Zgodnie z **I prawem Mendla** do gamety trafia tylko jeden allel z pary. Krzyżówka $Aa \times Aa$ daje stosunek genotypów $1:2:1$ i fenotypów $3:1$.'
  - icon: 🩺
    title: 4. Płeć, choroby dziedziczne i poradnictwo
    text: 'Chromosomy płci ($XX$ kobieta, $XY$ mężczyzna) losują się przy każdej ciąży z szansą **$50\%$ na $50\%$** (decyduje plemnik). Mutacje mogą wywoływać **mukowiscydozę** (autosomalna recesywna) lub **hemofilię** (recesywna na chromosomie X). **Poradnictwo genetyczne** wspiera rodziny wiedzą.'
  - icon: 🐦
    title: 5. Ewolucja i dobór naturalny
    text: '**Darwin i Wallace** wyjaśnili, że w zróżnicowanej genetycznie populacji częściej przeżywają i wydają potomstwo osobniki lepiej przystosowane do środowiska. Dowody: **skamieniałości, narządy homologiczne, biogeografia i DNA**.'
  - icon: 🌍
    title: 6. Dobór sztuczny i tempo wymierania
    text: 'Człowiek prowadzi **dobór sztuczny** (rasy psów, odmiany kapusty, zboża), ale przez utratę siedlisk, zmianę klimatu, eksploatację, zanieczyszczenia i gatunki inwazyjne przyspieszył **wymieranie gatunków 100–1000 razy**.'
done: Mapa rozdziału opanowana!
```

### Szybka tabela skojarzeń: co łatwo pomylić?

| często mylona para | pojęcie A | pojęcie B |
|---|---|---|
| **genotyp / fenotyp** | **genotyp** – zapis alleli w DNA ($AA$, $Aa$, $aa$) | **fenotyp** – widoczna cecha (np. żółte nasiona, kolor oczu) |
| **homozygota / heterozygota** | **homozygota** – dwa takie same allele ($AA$ albo $aa$) | **heterozygota** – dwa różne allele ($Aa$) |
| **zmienność genetyczna / środowiskowa** | **genetyczna** – zapisana w DNA, dziedziczna (np. albinizm) | **środowiskowa** – efekt otoczenia, niedziedziczna (np. opalenizna) |
| **mukowiscydoza / hemofilia** | **mukowiscydoza** – autosom, gęsty śluz, chorują po równo obie płcie | **hemofilia** – chromosom X, krzepnięcie krwi, znacznie częściej chłopcy |
| **dobór naturalny / sztuczny** | **naturalny** – wybiera środowisko (przetrwanie w naturze) | **sztuczny** – wybiera człowiek (cechy użytkowe lub ozdobne) |

```scene
model: biologia/dna-i-mutacje
title: 'Przypomnij i sprawdź: od litery w DNA do cechy'
caption: 'Model uproszczony: 12 szczebli DNA z milionów, w nim jeden krótki „gen”. W tym modelu każda zmiana litery w genie zmienia białko – w rzeczywistości nie każda.'
height: 460
start: steps
params: { widok: 3, mutacja: brak, przyklad: barwnik }
steps:
  - title: 'Przypomnij: DNA → białko → cecha'
    text: 'Dwie nici, pary liter $A$–$T$ i $G$–$C$, a zaznaczony odcinek to **gen** – przepis na białko. Białko wytwarza barwnik, więc zając jest brązowy.'
    state: { widok: 3, przyklad: barwnik, mutacja: brak }
  - title: 'Pytanie 1'
    text: 'Przy kopiowaniu DNA zmieni się jedna litera **poza genem**. Co stanie się z białkiem i z barwą sierści? Odpowiedz, zanim przejdziesz dalej.'
    focus: gen
    state: { widok: 3, przyklad: barwnik, mutacja: brak }
  - title: 'Sprawdź: nic się nie zmienia'
    text: 'Przepis na białko jest nietknięty, więc białko i cecha zostają takie same. To **mutacja neutralna** – takich jest najwięcej.'
    state: { widok: 3, przyklad: barwnik, mutacja: poza }
  - title: 'Pytanie 2'
    text: 'A jeśli litera zmieni się **w genie** barwnika? I kiedy taka zmiana może przejść na potomstwo?'
    focus: gen
    state: { widok: 3, przyklad: barwnik, mutacja: brak }
  - title: 'Sprawdź: inne białko, inna cecha'
    text: 'Zmienione białko nie wytwarza barwnika – zając jest biały (albinizm). Na potomstwo mutacja przechodzi tylko wtedy, gdy zaszła w **komórkach rozrodczych**.'
    state: { widok: 3, przyklad: barwnik, mutacja: gen }
parts:
  - id: chromosom
    name: Chromosom
    text: 'Długa nić DNA ciasno nawinięta na białka. Ramka i przerywane linie pokazują, który kawałek oglądasz w powiększeniu.'
  - id: nici
    name: Dwie nici
    text: 'DNA ma **dwie nici** biegnące obok siebie jak boki drabiny. W komórce ta drabina jest jeszcze skręcona w podwójną helisę – tu ją rozprostowano.'
  - id: pary-zasad
    name: Pary liter
    text: 'Szczeble drabiny. Każdy tworzą dwie cegiełki: **A zawsze z T**, a **G zawsze z C**. Kolejność liter wzdłuż nici to zapis informacji genetycznej.'
  - id: gen
    name: Gen
    text: 'Odcinek DNA, który jest przepisem na jedno białko. Prawdziwy gen ma zwykle tysiące liter, a nie siedem.'
  - id: mutacja
    name: Mutacja
    text: 'Trwała zmiana w zapisie DNA – tutaj zamiana jednej litery. Druga litera ze szczebla zmienia się razem z nią, bo pary muszą do siebie pasować.'
  - id: bialko
    name: Białko
    text: 'Łańcuch zbudowany według przepisu z genu. O tym, jak białko działa, decyduje jego kształt.'
  - id: cecha
    name: Cecha
    text: 'To, co widać albo da się zmierzyć w organizmie: wynik pracy białek (a często także wpływu środowiska).'
controls:
  - id: mutacja
    label: Zmieniona litera
    type: choice
    value: brak
    options: [{ value: brak, label: brak }, { value: poza, label: poza genem }, { value: gen, label: w genie }]
  - id: przyklad
    label: Przykład
    type: choice
    value: barwnik
    options: [{ value: barwnik, label: barwnik sierści }, { value: sol, label: roślina i sól }]
```

## Fiszki – sprawdź pojęcia bez zaglądania do notatek

```flashcards
title: Dwanaście najważniejszych pojęć rozdziału
cards:
  - { front: 'DNA', back: 'Kwas deoksyrybonukleinowy – uniwersalny nośnik informacji genetycznej we wszystkich komórkach bakterii, grzybów, roślin i zwierząt.' }
  - { front: 'mutacja', back: 'Nagła, trwała zmiana w zapisie DNA; może być neutralna, szkodliwa albo korzystna. Dziedziczy się tylko, gdy dotyczy gamet.' }
  - { front: 'zmienność środowiskowa', back: 'Różnice w wyglądzie lub funkcjonowaniu wywołane przez czynniki otoczenia (światło, woda, wiatr, trening). Nie zmienia DNA i nie jest dziedziczona.' }
  - { front: 'gen i allel', back: 'Gen to odcinek DNA kodujący cechę; allel to konkretna wersja tego genu (dominująca $A$ lub recesywna $a$).' }
  - { front: 'genotyp i fenotyp', back: 'Genotyp to zestaw alleli ($AA$, $Aa$, $aa$); fenotyp to widoczne cechy organizmu (wynik genotypu i środowiska).' }
  - { front: 'homozygota i heterozygota', back: 'Homozygota: dwa jednakowe allele ($AA$ dominująca lub $aa$ recesywna). Heterozygota: dwa różne allele ($Aa$).' }
  - { front: 'pierwsze prawo Mendla', back: 'Prawo czystości gamet: podczas powstawania gamet para alleli rozdziela się tak, że do każdej gamety trafia tylko jeden allel.' }
  - { front: 'dziedziczenie płci (XX i XY)', back: 'Każda komórka jajowa niesie $X$, a plemniki po połowie $X$ i $Y$ – szansa na dziewczynkę ($XX$) i chłopca ($XY$) wynosi zawsze $50\%$ do $50\%$.' }
  - { front: 'nosiciel choroby dziedzicznej', back: 'Zdrowa heterozygota ($Aa$ w mukowiscydozie lub $X^H X^h$ w hemofilii), która sama nie choruje, ale może przekazać zmutowany allel dziecku.' }
  - { front: 'narządy homologiczne', back: 'Narządy o wspólnym planie budowy odziedziczonym po wspólnym przodku, ale różnych funkcjach (np. ręka człowieka, skrzydło nietoperza, płetwa wieloryba).' }
  - { front: 'dobór naturalny', back: 'Mechanizm ewolucji: osobniki z dziedzicznymi cechami lepiej dopasowanymi do środowiska częściej przeżywają i przekazują geny potomstwu.' }
  - { front: 'dobór sztuczny', back: 'Celowy dobór osobników do rozmnażania prowadzony przez człowieka (np. rasy psów, odmiany kapusty, wysokoplenne zboża).' }
```

## Połącz i uporządkuj

```match
title: Szybka rozgrzewka pojęciowa
task: Połącz każdy opis lub przykład po lewej z właściwym pojęciem po prawej.
pairs:
  - { left: 'Badania 28 tysięcy roślin grochu i odkrycie praw dziedziczenia', right: 'Gregor Mendel' }
  - { left: 'Niezależne odkrycie teorii ewolucji drogą doboru naturalnego', right: 'Karol Darwin i Alfred Russel Wallace' }
  - { left: 'Opalenizna, mięśnie po treningu, szersze liście w cieniu', right: 'zmienność środowiskowa' }
  - { left: 'Skamieniałość Archaeopteryx, podobieństwo DNA, zięby Galapagos', right: 'dowody ewolucji' }
  - { left: 'Wywiad rodzinny, badanie DNA i ocena ryzyka choroby dziedzicznej', right: 'poradnictwo genetyczne' }
  - { left: 'Utrata siedlisk, zmiana klimatu, zanieczyszczenia i gatunki inwazyjne', right: 'przyczyny szybkiego wymierania gatunków' }
```

```order
title: Od pojedynczej mutacji do przystosowania gatunku
task: Ułóż kroki w logicznej kolejności przyczynowo-skutkowej.
items:
  - 'Podczas kopiowania DNA w komórkach rozrodczych zachodzi przypadkowa mutacja.'
  - 'Mutacja tworzy nowy allel, zwiększając zmienność genetyczną w populacji.'
  - 'Zmienia się środowisko – nowa cecha przypadkowo ułatwia przetrwanie i zdobywanie pokarmu.'
  - 'Osobniki z nowym allelem częściej przeżywają i mają więcej potomstwa (dobór naturalny).'
  - 'Po wielu pokoleniach korzystna cecha utrwala się w całej populacji.'
```

```scene
model: biologia/dobor-naturalny
title: 'Przypomnij i sprawdź: dobór naturalny w populacji ślimaków'
caption: 'Każde ustawienie zaczyna od tej samej populacji 80 ślimaków. Liczby są umowne, kierunek zmian – zgodny z biologią.'
height: 500
start: steps
params: { podloze: ciemne, drozd: false, rzeka: false, pokolenie: 0, odtwarzaj: false }
steps:
  - title: 'Przypomnij: zmienność jest od początku'
    text: 'Na ciemnym podłożu żyje 80 ślimaków. Ich muszle mają różne odcienie – to **zmienność genetyczna**, która bierze się z mutacji i mieszania genów rodziców. Słupki pokazują, ile ślimaków ma muszlę o danej barwie.'
    state: { podloze: ciemne, drozd: false, rzeka: false, pokolenie: 0, odtwarzaj: false }
  - title: 'Pytanie'
    text: 'Przylatuje drozd, który poluje wzrokiem. Które muszle wypatrzy najłatwiej? Jak będzie wyglądać populacja po 30 pokoleniach? Odpowiedz, zanim przejdziesz dalej.'
    focus: drozd
    state: { podloze: ciemne, drozd: true, rzeka: false, pokolenie: 0, odtwarzaj: false }
  - title: 'Sprawdź: mijają pokolenia'
    text: 'Drozd częściej zjada jasne ślimaki, bo odcinają się od tła. Potomstwo zostawiają głównie ciemne – i przekazują mu swoje allele. Jasnozielona kreska (średnia barwa) przesuwa się w stronę ciemnych muszli.'
    state: { podloze: ciemne, drozd: true, rzeka: false, odtwarzaj: true }
  - title: 'Wniosek'
    text: 'Żaden ślimak nie pociemniał za życia ani niczego nie „chciał”. Zmieniło się tylko to, które warianty przeżyły i miały potomstwo. Zmień podłoże na jasne i sprawdź, czy dobór pójdzie w drugą stronę.'
    state: { podloze: ciemne, drozd: true, rzeka: false, pokolenie: 30, odtwarzaj: false }
parts:
  - id: podloze
    name: Podłoże
    text: Tło, na którym żyją ślimaki. Od jego barwy zależy, które muszle są dobrze ukryte, a które rzucają się w oczy.
  - id: slimaki
    name: Ślimaki
    text: Każdy ślimak ma muszlę o barwie wyznaczonej przez geny odziedziczone po rodzicach. Za życia barwa się nie zmienia.
  - id: drozd
    name: Drozd
    text: Poluje wzrokiem i rozbija muszle o kamień. To od niego zależy, które warianty barwy przeżyją.
  - id: ofiary
    name: Rozbite muszle
    text: Ślimaki zjedzone w tym pokoleniu – zwykle te, których muszla najbardziej odcina się od tła.
  - id: histogram
    name: Rozkład barw
    text: 'Słupki pokazują, ile ślimaków ma muszlę o danej barwie: od jasnej (po lewej) do ciemnej (po prawej). Jasnozielona kreska to średnia barwa.'
controls:
  - id: podloze
    label: Podłoże
    type: choice
    value: ciemne
    options: [{ value: jasne, label: jasne }, { value: ciemne, label: ciemne }]
  - { id: drozd, label: Drozd poluje, type: toggle, value: false }
  - { id: pokolenie, label: Pokolenie, type: slider, min: 0, max: 30, step: 1, value: 0 }
  - { id: odtwarzaj, label: Odtwarzaj, type: toggle, value: false }
```

## Warsztat krzyżówek przed sprawdzianem

```scene
model: biologia/krzyzowka-mendla
title: 'Przypomnij i sprawdź: dwie krzyżówki na rozgrzewkę'
caption: 'W grochu allel $A$ (nasiona żółte) jest żółty, $a$ (zielone) – zielony. W hemofilii $X^H$ jest błękitny, $X^h$ różowy, $Y$ fioletowy. Wynik to prawdopodobieństwo dla każdego potomka.'
height: 480
start: steps
params: { tryb: gen, ojciec: Aa, matka: AA, pokaz: 1 }
steps:
  - title: 'Pytanie 1: groch'
    text: 'Krzyżujemy heterozygotę $Aa$ z homozygotą dominującą $AA$. Gamety już widać. Czy w potomstwie może się pojawić zielone nasiono? Jaki będzie stosunek genotypów?'
    state: { tryb: gen, ojciec: Aa, matka: AA, pokaz: 1 }
  - title: 'Sprawdź'
    text: 'Każde nasiono dostaje allel $A$ od rodzica $AA$, więc wszystkie są żółte. Genotypy: $1\ AA : 1\ Aa$ – połowa potomstwa niesie ukryty allel $a$.'
    state: { tryb: gen, ojciec: Aa, matka: AA, pokaz: 3 }
  - title: 'Pytanie 2: hemofilia'
    text: 'Mama jest zdrową nosicielką ($X^H X^h$), tata jest zdrowy ($X^H Y$). Czy ich córka może zachorować? A syn?'
    state: { tryb: hemo, ojciec: HY, matka: Hh, pokaz: 1 }
  - title: 'Sprawdź'
    text: 'Córki dostają od taty prawidłowy $X^H$ – wszystkie są zdrowe, połowa jako nosicielki. Syn dostaje od taty $Y$, więc o jego zdrowiu decyduje chromosom $X$ od mamy: prawdopodobieństwo hemofilii to $50\%$.'
    state: { tryb: hemo, ojciec: HY, matka: Hh, pokaz: 3 }
parts:
  - id: rodzice
    name: Rodzice
    text: 'Rodzic, którego gamety stoją u góry, i rodzic, którego gamety stoją z lewej. Zapis pokazuje allele albo chromosomy z komórek ciała.'
  - id: gamety
    name: Gamety
    text: 'Komórki rozrodcze. Do każdej gamety trafia **tylko jeden** chromosom lub allel z pary – to pierwsze prawo Mendla.'
  - id: szachownica
    name: Szachownica Punnetta
    text: 'Każde pole to jedno możliwe połączenie dwóch gamet. Cztery pola są jednakowo prawdopodobne – każde to $25\%$.'
  - id: licznik
    name: Wynik krzyżówki
    text: 'Prawdopodobieństwa policzone z czterech pól. Dotyczą każdego potomka osobno.'
controls:
  - { id: pokaz, label: Etap, type: slider, min: 0, max: 3, step: 1, value: 1 }
```

Weź kartkę i ołówek – spróbuj najpierw zapisać każdą krzyżówkę samodzielnie, a dopiero potem kliknij **Pokaż rozwiązanie**.

```reveal
title: Trening 1 – sierść królików (krzyżówka jednogenowa)
prompt: 'U pewnej rasy królików allel ciemnej sierści ($C$) dominuje nad allelem białej sierści ($c$). Skrzyżowano samicę o białej sierści z samcem heterozygotycznym o ciemnej sierści. Podaj pokolenie P, gamety, szachownicę Punnetta oraz procentowy udział fenotypów potomstwa.'
hint: 'Biała sierść to cecha recesywna, więc samica musi mieć genotyp $cc$. Heterozygotyczny samiec ma genotyp $Cc$.'
answer: |
  **Oznaczenia:** $C$ – sierść ciemna, $c$ – sierść biała.
  **Pokolenie P:** $cc \times Cc$.
  **Gamety:** samica tylko $c$ ($c$, $c$); samiec $C$ oraz $c$.

  | gamety | $C$ | $c$ |
  |---|---|---|
  | **$c$** | $Cc$ (ciemna) | $cc$ (biała) |
  | **$c$** | $Cc$ (ciemna) | $cc$ (biała) |

  **Wynik:**
  - Genotypy: $50\%\ Cc$, $50\%\ cc$ (stosunek $1:1$).
  - Fenotypy: **$50\%$ sierść ciemna**, **$50\%$ sierść biała**.
```

```reveal
title: Trening 2 – nosiciele mukowiscydozy
prompt: 'Dwoje zdrowych rodziców dowiedziało się w poradni genetycznej, że oboje są nosicielami mutacji wywołującej mukowiscydozę ($Aa$). Oblicz za pomocą szachownicy Punnetta prawdopodobieństwo, że ich dziecko: a) będzie zdrowe i nie będzie nosicielem, b) będzie zdrowym nosicielem, c) zachoruje na mukowiscydozę.'
hint: 'To klasyczna krzyżówka dwóch heterozygot: $Aa \times Aa$.'
answer: |
  **Oznaczenia:** $A$ – prawidłowy allel, $a$ – allel z mutacją (mukowiscydoza).
  **Pokolenie P:** $Aa \times Aa$.

  | gamety | $A$ | $a$ |
  |---|---|---|
  | **$A$** | $AA$ (zdrowe, brak mutacji) | $Aa$ (zdrowy nosiciel) |
  | **$a$** | $Aa$ (zdrowy nosiciel) | $aa$ (mukowiscydoza) |

  **Odpowiedzi:**
  - a) zdrowe, nie jest nosicielem ($AA$): **$25\%$**,
  - b) zdrowy nosiciel ($Aa$): **$50\%$**,
  - c) chore na mukowiscydozę ($aa$): **$25\%$**.
  Łącznie szansa na urodzenie zdrowego dziecka ($AA$ lub $Aa$) wynosi $75\%$.
```

```reveal
title: Trening 3 – ojciec z hemofilią i zdrowa matka niebędąca nosicielką
prompt: 'Mężczyzna chorujący na hemofilię ($X^h Y$) oraz zdrowa kobieta niebędąca nosicielką ($X^H X^H$) planują dziecko. Rozpisz krzyżówkę i sprawdź, czy którykolwiek z ich synów odziedziczy hemofilię po tacie, oraz jakie genotypy będą miały ich córki.'
hint: 'Pamiętaj: syn dostaje od taty chromosom $Y$, a od mamy chromosom $X$!'
answer: |
  **Pokolenie P:** $X^H X^H \times X^h Y$.

  | gamety | plemnik $X^h$ | plemnik $Y$ |
  |---|---|---|
  | **komórka jajowa $X^H$** | $X^H X^h$ (zdrowa córka, nosicielka) | $X^H Y$ (zdrowy syn) |
  | **komórka jajowa $X^H$** | $X^H X^h$ (zdrowa córka, nosicielka) | $X^H Y$ (zdrowy syn) |

  **Wnioski:**
  - **Żaden syn ($0\%$)** nie odziedziczy hemofilii po tacie, ponieważ od ojca dostaje chromosom $Y$, a od mamy zdrowy chromosom $X^H$.
  - **Wszystkie córki ($100\%$)** będą zdrowe, ale każda będzie **nosicielką ($X^H X^h$)**, ponieważ otrzyma od taty chromosom $X^h$.
```

## Test powtórkowy

```quiz
title: Osiem pytań przekrojowych z całego rozdziału
questions:
  - question: W komórkach których grup organizmów DNA pełni funkcję nośnika informacji genetycznej?
    options:
      - text: 'We wszystkich: u bakterii, grzybów, roślin i zwierząt.'
        correct: true
      - text: Tylko u organizmów mających jądro komórkowe (bez bakterii).
        feedback: Bakterie nie mają jądra z otoczką, ale mają DNA w cytoplazmie (w nukleoidzie).
      - text: Wyłącznie u kręgowców, w tym u człowieka.
        feedback: DNA jest wspólnym językiem całego świata ożywionego.
    explanation: Uniwersalność kodu DNA to fundament biologii i silny dowód wspólnego pochodzenia życia.
  - question: Które z poniższych zjawisk jest przykładem **zmienności środowiskowej**?
    options:
      - text: Krótsze i grubsze liście babki zwyczajnej na słonecznej ścieżce niż w wilgotnym cieniu.
        correct: true
      - text: Urodzenie się białego jelenia albinosa w stadzie brązowych jeleni.
        feedback: Albinizm wynika z mutacji w genie barwnika – to zmienność genetyczna.
      - text: Dziedziczna skłonność do mukowiscydozy zapisana w chromosomie 7.
        feedback: Choroby dziedziczne wynikają z mutacji DNA, czyli ze zmienności genetycznej.
    explanation: Zmienność środowiskowa zależy od warunków siedliska (światła, wody, gleby, wiatru) i nie zmienia DNA.
  - question: 'Dwie rośliny grochu o żółtych nasionach wydały potomstwo: 302 rośliny o nasionach żółtych i 98 o nasionach zielonych. Jakie genotypy miały rośliny rodzicielskie?'
    options:
      - text: Obie były heterozygotami ($Aa \times Aa$).
        correct: true
      - text: Jedna była homozygotą dominującą ($AA$), a druga recesywną ($aa$).
        feedback: Z krzyżówki $AA \times aa$ wychodzi $100\%$ roślin żółtonasiennych ($Aa$).
      - text: Obie były homozygotami recesywnymi ($aa \times aa$).
        feedback: Z krzyżówki $aa \times aa$ wszystkie nasiona byłyby zielone.
    explanation: Proporcja $302:98$ odpowiada stosunkowi $3:1$, charakterystycznemu dla krzyżówki dwóch heterozygot $Aa \times Aa$.
  - question: Co decyduje o płci biologicznej dziecka u człowieka w momencie zapłodnienia?
    options:
      - text: To, czy komórkę jajową (niosącą X) zapłodni plemnik z chromosomem X, czy z chromosomem Y.
        correct: true
      - text: To, czy komórka jajowa niesie chromosom X, czy chromosom Y.
        feedback: Komórka jajowa kobiety ($XX$) zawsze niesie wyłącznie chromosom $X$.
      - text: Płeć poprzedniego dziecka w rodzinie.
        feedback: Każde zapłodnienie jest niezależnym losowaniem z prawdopodobieństwem 50% do 50%.
    explanation: Kobieta wytwarza wyłącznie gamety $X$, a mężczyzna po połowie $X$ i $Y$.
  - question: Dlaczego w mukowiscydozie choroba występuje u dziewczynek i chłopców równie często, a w hemofilii znacznie częściej u chłopców?
    options:
      - text: Gen mukowiscydozy leży na autosomie, natomiast gen hemofilii na chromosomie płci X.
        correct: true
      - text: Mukowiscydoza jest wywołana przez bakterie, a hemofilia przez mutację DNA.
        feedback: Obie choroby są chorobami dziedzicznymi wywołanymi mutacjami w DNA.
      - text: Dziewczynki nie mają w ogóle genu czynnika krzepnięcia krwi.
        feedback: Dziewczynki mają aż dwie kopie chromosomu X, więc druga prawidłowa kopia zwykle chroni je przed objawami hemofilii.
    explanation: Położenie genu na chromosomie X sprawia, że u chłopców ($X^h Y$) pojedyncza kopia recesywna od razu wywołuje chorobę.
  - question: Które z wymienionych przykładów są **dowodami ewolucji**? Zaznacz wszystkie poprawne odpowiedzi.
    multiple: true
    options:
      - { text: 'wspólny plan kości w skrzydle nietoperza, płetwie walenia i dłoni człowieka', correct: true }
      - { text: 'skamieniałości form pośrednich, takich jak Archaeopteryx', correct: true }
      - { text: 'wysokie podobieństwo sekwencji DNA u blisko spokrewnionych gatunków', correct: true }
      - { text: 'opalenizna skóry uzyskana na plaży w lipcu', feedback: 'Opalenizna to nietrwała zmienność środowiskowa – nie jest dowodem ewolucji.' }
    explanation: Anatomia porównawcza, paleontologia, biogeografia i biologia molekularna niezależnie potwierdzają ewolucję.
  - question: Które zdanie **prawidłowo** tłumaczy działanie doboru naturalnego?
    options:
      - text: W populacji z dziedziczną zmiennością osobniki lepiej przystosowane do aktualnego środowiska częściej przeżywają i przekazują swoje allele potomstwu.
        correct: true
      - text: Organizm odczuwa potrzebę zmiany, więc sam wywołuje w swoim DNA korzystną mutację.
        feedback: Mutacje są przypadkowe – organizm nie potrafi ich zaplanować ani „chcieć”.
      - text: Dobór naturalny prowadzi do wyhodowania przez rolników większych owoców i łagodniejszych ras psów.
        feedback: Celowa selekcja prowadzona przez człowieka to dobór sztuczny, a nie naturalny.
    explanation: Dobór naturalny nie ma planu ani intencji – działa poprzez nierówne przeżywanie i rozród w danym środowisku.
  - question: Jakie są główne skutki obecnego, 100–1000 razy szybszego wymierania gatunków?
    options:
      - text: Osłabienie zapylania upraw, zachwianie sieci pokarmowych, mniejsza odporność na zmianę klimatu i utrata potencjalnych źródeł leków.
        correct: true
      - text: Wyłącznie zniknięcie kilku egzotycznych zwierząt bez żadnego wpływu na ludzi.
        feedback: Ludzkość zależy od usług ekosystemowych – zapylania, czystej wody, żyznej gleby i stabilnego klimatu.
      - text: Natychmiastowe pojawienie się dwa razy większej liczby nowych gatunków w ciągu roku.
        feedback: Powstawanie nowych gatunków w ewolucji trwa zwykle dziesiątki tysięcy lub miliony lat, więc przyroda nie nadąża za obecnym wymieraniem.
    explanation: Ochrona różnorodności biologicznej to także ochrona podstaw życia, żywności i zdrowia ludzi.
```

## Lista kontrolna przed sprawdzianem

```callout
kind: wskazowka
title: Sprawdź, co już umiesz bez zaglądania do podręcznika
text: |
  Przeczytaj każdy punkt i oceń uczciwie, czy potrafisz go wytłumaczyć własnymi słowami:

  1. Wyjaśniam rolę DNA w komórkach bakterii, grzybów, roślin i zwierząt.
  2. Podaję przykłady mutacji neutralnych, szkodliwych i korzystnych oraz wiem, kiedy mutacja jest dziedziczona.
  3. Odróżniam zmienność genetyczną (mutacyjną) od środowiskowej i oceniam wartość przystosowawczą cech roślin.
  4. Tłumaczę wszystkie 8 pojęć Mendla: chromosom, gen, allel dominujący i recesywny, genotyp, fenotyp, homozygota, heterozygota.
  5. Rozwiązuję krzyżówki jednogenowe ($AA \times aa$, $Aa \times Aa$, $Aa \times aa$) oraz krzyżówkę dziedziczenia płci ($XX \times XY$).
  6. Wyjaśniam przyczyny i dziedziczenie mukowiscydozy oraz hemofilii, a także rolę poradnictwa genetycznego.
  7. Podaję cztery typy dowodów ewolucji i tłumaczę mechanizm doboru naturalnego bez błędu „chcenia”.
  8. Porównuję dobór naturalny ze sztucznym oraz wymieniam przyczyny i skutki szybkiego wymierania gatunków.

  Jeśli przy którymś punkcie pojawia się zawahanie – wróć na pięć minut do odpowiedniej lekcji, zanim otworzysz sprawdzian!
```

## Podsumowanie

- **DNA** jest wspólnym językiem wszystkich żywych komórek, a **mutacje** wprowadzają do niego nowe dziedziczne warianty (w odróżnieniu od niedziedzicznej **zmienności środowiskowej**).
- **Pierwsze prawo Mendla** i **szachownica Punnetta** pozwalają przewidywać prawdopodobieństwo genotypów i fenotypów w krzyżówkach jednogenowych oraz w **dziedziczeniu płci ($XX \times XY$)**.
- **Mukowiscydoza** i **hemofilia** pokazują związek mutacji DNA z chorobami dziedzicznymi, a **poradnictwo genetyczne** daje rodzinom wiedzę i wsparcie.
- **Ewolucja drogą doboru naturalnego** (Darwin i Wallace), potwierdzona przez skamieniałości, narządy homologiczne, biogeografię i DNA, tłumaczy różnorodność życia na Ziemi.
- **Dobór sztuczny** tworzy rasy i odmiany użytkowe, natomiast utrata siedlisk, zmiana klimatu, zanieczyszczenia, eksploatacja i gatunki inwazyjne napędzają dziś gwałtowne **wymieranie gatunków**, od których sami zależymy.
