---
title: 'Dziedziczenie płci, choroby genetyczne i poradnictwo'
requirements: ["V.3", "V.7", "V.10"]
minutes: 45
status: szkic
goals:
  - 'zapiszesz krzyżówkę wyjaśniającą mechanizm dziedziczenia płci u człowieka (XX i XY),'
  - 'wyjaśnisz, dlaczego przy każdej ciąży prawdopodobieństwo urodzenia dziewczynki i chłopca wynosi 50%,'
  - 'opiszesz związek mutacji z występowaniem mukowiscydozy i hemofilii,'
  - 'wyjaśnisz, na czym polega poradnictwo genetyczne i komu pomaga w podejmowaniu świadomych decyzji zdrowotnych.'
keywords: [chromosomy płci, chromosom X, chromosom Y, dziedziczenie płci, choroba dziedziczna, mukowiscydoza, hemofilia, nosiciel, poradnictwo genetyczne]
---

## Czy czwarte dziecko „musi” być dziewczynką?

Wyobraź sobie rodzinę, w której urodziło się już trzech chłopców. Rodzice spodziewają się czwartego dziecka i znajomi żartują: „Teraz to już na pewno będzie dziewczynka, bo limit chłopców wyczerpany!”.

Czy przyroda naprawdę prowadzi taki rachunek? Rzuć monetą trzy razy – załóżmy, że trzy razy z rzędu wypadnie orzeł. Jakie są szanse na reszkę w czwartym rzucie? Nadal dokładnie **50 na 50**, bo moneta nie pamięta poprzednich rzutów.

W ludzkich komórkach działa podobny mechanizm losowania – tylko zamiast monety rozdzielają się dwa wyjątkowe chromosomy. Zaraz zobaczysz, jak pierwsze prawo Mendla tłumaczy dziedziczenie płci, a także w jaki sposób drobne mutacje wywołują choroby dziedziczne i jak współczesna medycyna wspiera rodziny dzięki poradnictwu genetycznemu.

## Chromosomy płci X i Y

Każda komórka ciała człowieka ma **46 chromosomów**, ułożonych w **23 pary**. Pierwsze 22 pary wyglądają tak samo u kobiet i u mężczyzn – nazywamy je **autosomami** i są w nich zapisane geny niezwiązane z płcią (np. kolor oczu, grupa krwi, enzymy trawienne).

Ostatnia, **23. para**, to **chromosomy płci**:

- u kobiet parę tę tworzą dwa jednakowe, duże chromosomy **$XX$**,
- u mężczyzn parę tę tworzą jeden duży chromosom **$X$** oraz znacznie mniejszy chromosom **$Y$** (zestaw **$XY$**).

```scene
model: biologia/chromosomy-z-czastek
title: 'Dwudziesta trzecia para: XX albo XY'
caption: 'Rysunek z cząstek światła – do oglądania; możesz go złapać i obrócić. Chromosomy wyglądają tak tylko tuż przed podziałem komórki. Prążki są umowne: przypominają, że na chromosomie leży wiele genów, jeden za drugim.'
height: 420
steps:
  - title: Para XX
    text: 'Dwa jednakowe, duże chromosomy **X**. Każdy został już skopiowany przed podziałem komórki, dlatego ma dwie jednakowe połówki złączone w jednym miejscu. Stąd kształt podobny do litery X – podobnie wygląda wtedy każdy z 46 chromosomów.'
    state: { ksztalt: chromosomy-xx }
  - title: Para XY
    text: 'Po lewej ten sam chromosom **X**, po prawej **Y** – około trzy razy krótszy. Na dużym X leży kilkaset genów, na małym Y tylko kilkadziesiąt. Nazwy nie pochodzą od kształtu: „X” oznaczało kiedyś niewiadomą, a „Y” to po prostu następna litera alfabetu.'
    state: { ksztalt: chromosomy-xy }
```

```callout
kind: definicja
title: Chromosomy płci u człowieka
text: 'Dwudziesta trzecia para chromosomów decydująca o płci biologicznej człowieka. Układ **$XX$** określa płeć żeńską, a układ **$XY$** – płeć męską.'
```

```scene
model: biologia/krzyzowka-mendla
title: Skąd bierze się 50 na 50?
caption: 'Chromosom $X$ jest błękitny, chromosom $Y$ – fioletowy. Kolory są umowne.'
height: 480
start: steps
params: { tryb: plec, pokaz: 0 }
steps:
  - title: Chromosomy płci rodziców
    text: 'Mama ma w komórkach ciała parę $XX$, tata – parę $XY$.'
    focus: rodzice
    state: { pokaz: 0 }
  - title: Do gamety trafia jeden chromosom z pary
    text: 'Każda komórka jajowa dostaje chromosom $X$ – mama nie ma innego. Plemniki są dwojakie: połowa niesie $X$, połowa $Y$.'
    focus: gamety
    state: { pokaz: 1 }
  - title: Cztery możliwe połączenia
    text: 'Plemnik z $X$ daje układ $XX$, plemnik z $Y$ – układ $XY$. O płci dziecka decyduje więc to, **który plemnik** połączy się z komórką jajową.'
    state: { pokaz: 2 }
  - title: Dwa pola na cztery
    text: 'Dwa pola to $XX$, dwa to $XY$: prawdopodobieństwo urodzenia dziewczynki wynosi $50\%$ i chłopca też $50\%$ (stosunek $1:1$).'
    state: { pokaz: 3 }
  - title: Każda ciąża to nowe losowanie
    text: 'Szachownica wygląda tak samo przy pierwszym, drugim i czwartym dziecku. Gamety nie „pamiętają”, kto urodził się wcześniej.'
    state: { pokaz: 3 }
parts:
  - id: rodzice
    name: Rodzice
    text: 'Mama (z lewej) i tata (u góry). Zapis pokazuje allele albo chromosomy, które mają w komórkach ciała.'
  - id: gamety
    name: Gamety
    text: 'Komórki jajowe mamy i plemniki taty. Do każdej gamety trafia **tylko jeden** chromosom lub allel z pary – to pierwsze prawo Mendla.'
  - id: szachownica
    name: Szachownica Punnetta
    text: 'Każde pole to jedno możliwe połączenie komórki jajowej z plemnikiem. Cztery pola są jednakowo prawdopodobne – każde to $25\%$.'
  - id: licznik
    name: Wynik krzyżówki
    text: 'Prawdopodobieństwa policzone z czterech pól. Dotyczą **każdej ciąży osobno** – wcześniejsze dzieci niczego nie zmieniają.'
controls:
  - { id: pokaz, label: Etap, type: slider, min: 0, max: 3, step: 1, value: 0 }
```

Jak rozdzielają się chromosomy płci przy powstawaniu gamet? Dokładnie zgodnie z **pierwszym prawem Mendla** – do każdej komórki rozrodczej trafia tylko **jeden** chromosom z pary!

- Wszystkie komórki jajowe kobiety ($XX$) otrzymują zawsze chromosom **$X$**.
- U mężczyzny ($XY$) połowa plemników otrzymuje chromosom **$X$**, a druga połowa – chromosom **$Y$**.

Zapiszmy to w szachownicy Punnetta (pokolenie P: $XX \times XY$):

| gamety | plemnik $X$ | plemnik $Y$ |
|---|---|---|
| **komórka jajowa $X$** | $XX$ (dziewczynka) | $XY$ (chłopiec) |
| **komórka jajowa $X$** | $XX$ (dziewczynka) | $XY$ (chłopiec) |

Z tabeli od razu widać dwie kluczowe rzeczy:

1. Prawdopodobieństwo urodzenia dziewczynki ($XX$) wynosi **$50\%$**, a chłopca ($XY$) również **$50\%$** (stosunek $1:1$).
2. O płci biologicznej dziecka decyduje wyłącznie to, **który plemnik** (z chromosomem $X$ czy z chromosomem $Y$) jako pierwszy połączy się z komórką jajową. Jest to proces całkowicie losowy – nikt nie ma na niego wpływu.

```callout
kind: uwaga
title: Każda ciąża to nowe losowanie
text: 'Nawet jeśli w rodzinie urodziło się już trzech synów (albo trzy córki), podczas czwartej ciąży komórki rozrodcze nie „pamiętają” wcześniejszych zdarzeń. Szansa na dziewczynkę wciąż wynosi $50\%$, a na chłopca $50\%$.'
```

## Kiedy mutacja prowadzi do choroby dziedzicznej?

Na pierwszej lekcji padło ważne stwierdzenie: większość mutacji w DNA jest neutralna. Zdarza się jednak, że mutacja uszkodzi gen odpowiedzialny za bardzo ważne białko – na przykład białko regulujące gęstość śluzu w drogach oddechowych albo białko sprawiające, że krew krzepnie po skaleczeniu. Jeśli taka zmieniona wersja genu jest przekazywana z pokolenia na pokolenie, mówimy o **chorobie dziedzicznej (genetycznej)**.

Osoby z chorobami genetycznymi chodzą do szkoły, uprawiają hobby, studiują i spełniają marzenia – choroby te nie są zaraźliwe ani nie wynikają z niczyjej winy. Dzięki nowoczesnej medycynie coraz lepiej rozumiemy ich przyczyny i potrafimy skutecznie wspierać pacjentów. Przyjrzyjmy się dwóm najlepiej poznanym przykładom: **mukowiscydozie** i **hemofilii**.

### Mukowiscydoza – zmutowany gen na autosomie

**Mukowiscydoza** jest wywołana mutacją w pojedynczym genie położonym na jednym z autosomów (na chromosomie numer 7). Prawidłowy gen koduje białko w błonach komórek, które reguluje przepływ soli i wody do wytwarzanego śluzu. Kiedy obie kopie tego genu są uszkodzone, śluz produkowany przez organizm staje się **bardzo gęsty i lepki**.

Co dzieje się wtedy w organizmie?

- Gęsty śluz zalega w **oskrzelach i płucach**, utrudniając oddychanie i sprzyjając zakażeniom bakteryjnym.
- Lepka wydzielina zatyka drobne przewody **trzustki**, przez co enzymy trawienne mają trudność z dotarciem do jelita.

Mukowiscydoza dziedziczy się jako cecha **recesywna** (oznaczymy: $A$ – prawidłowy allel, $a$ – allel z mutacją). To wyjaśnia zagadkę, jak dwoje zupełnie zdrowych rodziców może mieć chore dziecko: oboje mogą być **zdrowymi nosicielami** o genotypie **$Aa$**!

```callout
kind: definicja
title: Nosiciel
text: 'Zdrowa osoba będąca heterozygotą (np. $Aa$ w przypadku mukowiscydozy lub $X^H X^h$ w przypadku hemofilii). Ma jedną prawidłową kopię genu – dlatego sama nie choruje – ale ma też kopię zmutowaną i może ją przekazać potomstwu.'
```

```scene
model: biologia/krzyzowka-mendla
title: Mukowiscydoza – krzyżówka dwojga zdrowych nosicieli
caption: 'Allel prawidłowy $A$ jest błękitny, allel z mutacją $a$ – różowy. Procenty to prawdopodobieństwo przy każdej ciąży, a nie przepowiednia dla konkretnej rodziny.'
height: 480
start: steps
params: { tryb: muko, ojciec: Aa, matka: Aa, pokaz: 0 }
steps:
  - title: Dwoje zdrowych rodziców
    text: 'Mama i tata są zdrowi. Każde z nich ma jeden allel prawidłowy $A$ i jeden allel z mutacją $a$ – są **nosicielami** ($Aa$) i zwykle o tym nie wiedzą.'
    focus: rodzice
    state: { ojciec: Aa, matka: Aa, pokaz: 0 }
  - title: Gamety nosicieli
    text: 'Do każdej gamety trafia jeden allel z pary. Połowa komórek jajowych i połowa plemników niesie $A$, a połowa – $a$.'
    focus: gamety
    state: { ojciec: Aa, matka: Aa, pokaz: 1 }
  - title: Cztery możliwe połączenia
    text: 'Dziecko choruje tylko wtedy, gdy dostanie allel $a$ **od obojga** rodziców ($aa$). Jeden prawidłowy allel $A$ wystarcza, żeby śluz miał prawidłową gęstość.'
    state: { ojciec: Aa, matka: Aa, pokaz: 2 }
  - title: Prawdopodobieństwa przy każdej ciąży
    text: '$25\%$ – dziecko zdrowe bez mutacji ($AA$), $50\%$ – zdrowy nosiciel ($Aa$), $25\%$ – dziecko z mukowiscydozą ($aa$).'
    state: { ojciec: Aa, matka: Aa, pokaz: 3 }
  - title: A gdy nosicielem jest tylko jedno z rodziców?
    text: 'Tata ma teraz genotyp $AA$. Każde dziecko dostaje od niego prawidłowy allel $A$, więc żadne nie zachoruje – połowa może być zdrowymi nosicielami.'
    state: { ojciec: AA, matka: Aa, pokaz: 3 }
parts:
  - id: rodzice
    name: Rodzice
    text: 'Mama (z lewej) i tata (u góry). Zapis pokazuje allele albo chromosomy, które mają w komórkach ciała.'
  - id: gamety
    name: Gamety
    text: 'Komórki jajowe mamy i plemniki taty. Do każdej gamety trafia **tylko jeden** chromosom lub allel z pary – to pierwsze prawo Mendla.'
  - id: szachownica
    name: Szachownica Punnetta
    text: 'Każde pole to jedno możliwe połączenie komórki jajowej z plemnikiem. Cztery pola są jednakowo prawdopodobne – każde to $25\%$.'
  - id: licznik
    name: Wynik krzyżówki
    text: 'Prawdopodobieństwa policzone z czterech pól. Dotyczą **każdej ciąży osobno** – wcześniejsze dzieci niczego nie zmieniają.'
controls:
  - id: ojciec
    label: Tata
    type: choice
    value: Aa
    options: [{ value: AA, label: AA (bez mutacji) }, { value: Aa, label: Aa (nosiciel) }]
  - id: matka
    label: Mama
    type: choice
    value: Aa
    options: [{ value: AA, label: AA (bez mutacji) }, { value: Aa, label: Aa (nosicielka) }]
  - { id: pokaz, label: Etap, type: slider, min: 0, max: 3, step: 1, value: 0 }
```

Zobacz krzyżówkę dwojga zdrowych nosicieli mukowiscydozy ($Aa \times Aa$):

| gamety | $A$ | $a$ |
|---|---|---|
| **$A$** | $AA$ (zdrowe, nie jest nosicielem) | $Aa$ (zdrowe, nosiciel) |
| **$a$** | $Aa$ (zdrowe, nosiciel) | $aa$ (chore na mukowiscydozę) |

U takiej pary przy każdej ciąży prawdopodobieństwo wynosi: **$25\%$** dziecko zdrowe bez mutacji ($AA$), **$50\%$** zdrowy nosiciel ($Aa$) oraz **$25\%$** dziecko z mukowiscydozą ($aa$).

### Hemofilia – mutacja ukryta na chromosomie X

Gdy zatniesz się kartką papieru, krew przestaje płynąć po kilku minutach, bo w osoczu działają białka zwane **czynnikami krzepnięcia**. **Hemofilia** wynika z mutacji w genie kodującym jeden z tych czynników – dlatego u osoby chorej krew krzepnie znacznie wolniej, a urazy mogą powodować długotrwałe krwawienia (w tym krwawienia do stawów).

Co wyróżnia hemofilię? Zmutowany gen leży **na chromosomie płci X** (mówimy, że cecha jest **sprzężona z płcią**) i jest recesywny:

- $X^H$ – chromosom X z prawidłowym allelem (prawidłowe krzepnięcie),
- $X^h$ – chromosom X ze zmutowanym allelem (hemofilia),
- $Y$ – chromosom Y (jest znacznie mniejszy i **nie zawiera** tego genu).

Sprawdź, dlaczego hemofilia występuje **znacznie częściej u chłopców niż u dziewczynek**:

- Kobieta ma **dwa chromosomy X**. Jeśli jeden z nich niesie mutację ($X^H X^h$), drugi chromosom z prawidłowym allelem $X^H$ „ratuje sytuację” – organizm wytwarza czynnik krzepnięcia. Kobieta jest zdrową nosicielką. Choruje bardzo rzadko, tylko gdy odziedziczy aż dwa zmutowane chromosomy ($X^h X^h$).
- Mężczyzna ma **tylko jeden chromosom X** (i jeden Y). Jeśli odziedziczy od mamy chromosom $X^h$, nie ma zapasowej prawidłowej kopii genu – zestaw **$X^h Y$** oznacza chorobę.

```scene
model: biologia/krzyzowka-mendla
title: Hemofilia – gen na chromosomie X
caption: 'Chromosom $X^H$ (allel prawidłowy) jest błękitny, $X^h$ (allel z mutacją) – różowy, chromosom $Y$ – fioletowy. Procenty to prawdopodobieństwo przy każdej ciąży.'
height: 480
start: steps
params: { tryb: hemo, ojciec: HY, matka: Hh, pokaz: 0 }
steps:
  - title: Mama nosicielka, tata zdrowy
    text: 'Mama ma chromosomy $X^H X^h$ – jest zdrową nosicielką. Tata ma $X^H Y$ i jest zdrowy. Na chromosomie $Y$ tego genu w ogóle nie ma.'
    focus: rodzice
    state: { ojciec: HY, matka: Hh, pokaz: 0 }
  - title: Gamety
    text: 'Komórki jajowe: połowa niesie $X^H$, połowa $X^h$. Plemniki: połowa niesie $X^H$, połowa $Y$.'
    focus: gamety
    state: { ojciec: HY, matka: Hh, pokaz: 1 }
  - title: Córki i synowie osobno
    text: 'Lewa kolumna (plemnik z $X^H$) to córki, prawa (plemnik z $Y$) – synowie. Każda córka dostaje od taty prawidłowy $X^H$. Syn dostaje od taty $Y$, więc ma tylko ten chromosom $X$, który dała mu mama.'
    state: { ojciec: HY, matka: Hh, pokaz: 2 }
  - title: Wynik
    text: 'Wszystkie córki będą zdrowe (połowa jako nosicielki). U synów prawdopodobieństwo hemofilii wynosi $50\%$ – czyli $25\%$ spośród wszystkich dzieci.'
    state: { ojciec: HY, matka: Hh, pokaz: 3 }
  - title: Sprawdź inne pary
    text: 'Zmień genotypy pod sceną. Zobacz na przykład, co odziedziczą dzieci, gdy mama nie jest nosicielką ($X^H X^H$), a tata choruje na hemofilię ($X^h Y$).'
    state: { ojciec: HY, matka: Hh, pokaz: 3 }
parts:
  - id: rodzice
    name: Rodzice
    text: 'Mama (z lewej) i tata (u góry). Zapis pokazuje allele albo chromosomy, które mają w komórkach ciała.'
  - id: gamety
    name: Gamety
    text: 'Komórki jajowe mamy i plemniki taty. Do każdej gamety trafia **tylko jeden** chromosom lub allel z pary – to pierwsze prawo Mendla.'
  - id: szachownica
    name: Szachownica Punnetta
    text: 'Każde pole to jedno możliwe połączenie komórki jajowej z plemnikiem. Cztery pola są jednakowo prawdopodobne – każde to $25\%$.'
  - id: licznik
    name: Wynik krzyżówki
    text: 'Prawdopodobieństwa policzone z czterech pól. Dotyczą **każdej ciąży osobno** – wcześniejsze dzieci niczego nie zmieniają.'
controls:
  - id: matka
    label: Mama
    type: choice
    value: Hh
    options: [{ value: HH, label: 'XᴴXᴴ' }, { value: Hh, label: 'XᴴXʰ (nosicielka)' }]
  - id: ojciec
    label: Tata
    type: choice
    value: HY
    options: [{ value: HY, label: 'XᴴY' }, { value: hY, label: 'XʰY (hemofilia)' }]
  - { id: pokaz, label: Etap, type: slider, min: 0, max: 3, step: 1, value: 0 }
```

Zobacz, co się dzieje, gdy mama jest zdrową nosicielką ($X^H X^h$), a tata jest zdrowy ($X^H Y$):

| gamety | plemnik $X^H$ | plemnik $Y$ |
|---|---|---|
| **komórka jajowa $X^H$** | $X^H X^H$ (zdrowa dziewczynka) | $X^H Y$ (zdrowy chłopiec) |
| **komórka jajowa $X^h$** | $X^H X^h$ (zdrowa dziewczynka, nosicielka) | $X^h Y$ (chłopiec z hemofilią) |

W tej rodzinie wszystkie córki będą zdrowe (połowa jako nosicielki), natomiast u synów szansa na hemofilię wynosi $50\%$ (czyli $25\%$ spośród wszystkich dzieci).

Porównaj obie choroby w jednej tabeli:

| cecha | mukowiscydoza | hemofilia |
|---|---|---|
| **położenie zmutowanego genu** | autosom (chromosom 7) | chromosom płci X (cecha sprzężona z płcią) |
| **charakter allelu** | recesywny ($a$) | recesywny ($X^h$) |
| **główny skutek mutacji** | wytwarzanie bardzo gęstego, lepkiego śluzu (głównie w płucach i trzustce) | niedobór czynnika krzepnięcia krwi – utrudnione tamowanie krwawień |
| **kto choruje częściej?** | dziewczynki i chłopcy z jednakową częstością | zdecydowanie częściej chłopcy ($X^h Y$) |
| **kto może być zdrowym nosicielem?** | zarówno kobiety, jak i mężczyźni ($Aa$) | wyłącznie kobiety ($X^H X^h$) |
| **współczesne wsparcie medyczne** | inhalacje, fizjoterapia oddechowa, enzymy trzustkowe, nowoczesne leki przyczynowe | podawanie brakującego czynnika krzepnięcia (profilaktycznie i przy urazach) |

## Poradnictwo genetyczne – wiedza daje spokój i wybór

Wiedza o genach nie służy straszeniu – służy **pomocy i mądrym decyzjom**. Tym właśnie zajmuje się **poradnictwo genetyczne**, czyli specjalistyczna opieka medyczna prowadzona przez lekarza genetyka (często we współpracy z psychologiem i diagnostą laboratoryjnym).

```callout
kind: definicja
title: Poradnictwo genetyczne
text: 'Dziedzina medycyny, która pomaga osobom i rodzinom zrozumieć ryzyko chorób genetycznych, zinterpretować wyniki badań DNA oraz podjąć świadome decyzje dotyczące profilaktyki, leczenia lub planowania potomstwa.'
```

Kto najczęściej korzysta z poradni genetycznej?

- pary **planujące potomstwo**, w których rodzinach zdarzały się choroby dziedziczne (np. mukowiscydoza czy hemofilia),
- rodzice dziecka z podejrzeniem lub rozpoznaniem choroby genetycznej – żeby dobrać najlepszą opiekę i poznać szanse przy kolejnej ciąży,
- osoby obciążone rodzinnym ryzykiem chorób o podłożu genetycznym (np. niektórych dziedzicznych nowotworów), żeby odpowiednio wcześnie wykonywać badania profilaktyczne.

```steps
title: Jak wygląda praca poradni genetycznej?
steps:
  - icon: 🌳
    title: Wywiad rodzinny i rodowód
    text: 'Lekarz genetyk rozmawia z pacjentami o zdrowiu członków rodziny przez kilka pokoleń i rysuje schemat zwany **rodowodem**.'
  - icon: 🔬
    title: Dobór badań genetycznych
    text: 'Jeśli to potrzebne, zleca badanie DNA (zwykle z niewielkiej próbki krwi lub wymazu z policzka), które sprawdza obecność konkretnych mutacji lub nosicielstwa.'
  - icon: 📊
    title: Wyjaśnienie ryzyka prostym językiem
    text: 'Genetyk tłumaczy wyniki bez żargonu: jakie jest realne prawdopodobieństwo choroby, jak choroba przebiega i jakie istnieją dziś metody leczenia.'
  - icon: 🤝
    title: Wsparcie i samodzielna decyzja
    text: 'Poradnia **nikomu niczego nie narzuca**. Daje rzetelną wiedzę o możliwościach profilaktyki, wczesnego leczenia i planowania rodziny, a ostateczne decyzje zawsze należą do pacjentów.'
done: Wiedza zamiast niepewności!
```

```callout
kind: ciekawostka
title: Badania przesiewowe noworodków w Polsce
text: 'W Polsce każde nowo narodzone dziecko przechodzi bezpłatne **badanie przesiewowe** z kilku kropli krwi pobranych z pięty na specjalną bibułę. Wykrywa ono ponad 30 rzadkich chorób wrodzonych, w tym **mukowiscydozę**. Dzięki temu leczenie i rehabilitację można zacząć już w pierwszych tygodniach życia – zanim pojawią się groźne powikłania.'
```

## Poćwicz analizę przypadków

```match
title: Połącz pojęcie z jego opisem
pairs:
  - { left: 'układ chromosomów $XY$', right: 'płeć męska – połowa plemników niesie $X$, a połowa $Y$' }
  - { left: 'układ chromosomów $XX$', right: 'płeć żeńska – każda komórka jajowa niesie $X$' }
  - { left: 'mukowiscydoza', right: 'choroba autosomalna recesywna; zbyt gęsty, lepki śluz' }
  - { left: 'hemofilia', right: 'choroba recesywna sprzężona z chromosomem X; zaburzone krzepnięcie krwi' }
  - { left: 'poradnictwo genetyczne', right: 'ocena ryzyka chorób dziedzicznych i wsparcie w decyzjach zdrowotnych' }
```

```reveal
title: Zadanie 1 – dlaczego to nie „wina” żadnego z rodziców?
prompt: 'Dawniej w rodzinach królewskich obwiniano królowe, gdy na świat przychodziły same córki, a brakowało męskiego następcy tronu. Wyjaśnij za pomocą biologii, dlaczego takie obwinianie było zupełnie bezpodstawne.'
hint: 'Sprawdź, jaki chromosom płci zawiera komórka jajowa, a jakie chromosomy mogą nieść plemniki.'
answer: 'Kobieta ma parę chromosomów **$XX$**, więc każda jej komórka jajowa niesie wyłącznie chromosom **$X$**. Mężczyzna ma chromosomy **$XY$** i wytwarza plemniki z chromosomem $X$ oraz z chromosomem $Y$. To, czy urodzi się dziewczynka ($XX$), czy chłopiec ($XY$), zależy więc od tego, który plemnik zapłodni komórkę jajową – a jest to czysty przypadek (50% do 50%), na który żaden z rodziców nie ma wpływu.'
```

```reveal
title: Zadanie 2 – konsultacja w poradni genetycznej
prompt: 'Karolina jest zdrowa, ale jej brat choruje na hemofilię. Z badań DNA w poradni genetycznej wynikło, że Karolina jest nosicielką zmutowanego allelu ($X^H X^h$). Jej mąż jest zdrowy ($X^H Y$). Wykonaj krzyżówkę i sprawdź: a) jakie jest prawdopodobieństwo, że ich córka zachoruje na hemofilię? b) jakie jest prawdopodobieństwo, że ich syn zachoruje na hemofilię?'
hint: 'Wpisz do szachownicy gamety Karoliny ($X^H$, $X^h$) oraz gamety jej męża ($X^H$, $Y$). Policz osobno wśród dziewczynek i osobno wśród chłopców.'
answer: |
  **Pokolenie P:** $X^H X^h \times X^H Y$.

  | gamety | plemnik $X^H$ | plemnik $Y$ |
  |---|---|---|
  | **komórka jajowa $X^H$** | $X^H X^H$ (zdrowa córka) | $X^H Y$ (zdrowy syn) |
  | **komórka jajowa $X^h$** | $X^H X^h$ (zdrowa córka, nosicielka) | $X^h Y$ (syn z hemofilią) |

  **Odpowiedzi:**
  - a) Prawdopodobieństwo, że córka zachoruje na hemofilię, wynosi **$0\%$** (każda córka dostaje zdrowy allel $X^H$ od taty; ma jednak $50\%$ szansy na bycie zdrową nosicielką).
  - b) Prawdopodobieństwo, że syn zachoruje na hemofilię, wynosi **$50\%$** (połowa synów dostanie od mamy $X^H$, a połowa $X^h$).
```

## Sprawdź się

```quiz
title: Pięć pytań o dziedziczeniu płci i chorobach genetycznych
questions:
  - question: Jakie chromosomy płci znajdują się w pojedynczej, prawidłowej komórce jajowej człowieka?
    options:
      - text: Zawsze jeden chromosom X.
        correct: true
      - text: Para chromosomów XX.
        feedback: W komórce jajowej (gamecie) jest tylko połowa zestawu chromosomów, czyli jeden chromosom płci.
      - text: W połowie komórek jajowych X, a w połowie Y.
        feedback: To dotyczy plemników u mężczyzn ($XY$), nie komórek jajowych u kobiet ($XX$).
    explanation: Kobieta ma układ $XX$, więc zgodnie z I prawem Mendla każda jej komórka jajowa dostaje pojedynczy chromosom $X$.
  - question: 'W pewnej rodzinie urodziły się już cztery dziewczynki. Jakie jest prawdopodobieństwo, że piąte dziecko będzie chłopcem?'
    options:
      - text: '50%'
        correct: true
      - text: 'Większe niż 50%, bo do tej pory rodziły się same dziewczynki.'
        feedback: Zapłodnienie nie ma „pamięci” poprzednich ciąż – każde losowanie zaczyna się od nowa.
      - text: '0%, bo w tej rodzinie powstają tylko plemniki X.'
        feedback: Zdrowy mężczyzna zawsze wytwarza w równych proporcjach plemniki z X i z Y.
    explanation: Przy każdej ciąży szansa na układ $XX$ i na układ $XY$ wynosi po $50\%$.
  - question: 'Dwoje zdrowych rodziców ma dziecko z mukowiscydozą ($aa$). Jakie genotypy mają rodzice?'
    options:
      - text: Oboje są heterozygotami – zdrowymi nosicielami ($Aa$ i $Aa$).
        correct: true
      - text: Oboje są homozygotami dominującymi ($AA$ i $AA$).
        feedback: Z układu $AA \times AA$ nie może powstać dziecko z allelem $a$.
      - text: Jedno ma genotyp $AA$, a drugie $Aa$.
        feedback: Wtedy każde dziecko dostałoby co najmniej jeden prawidłowy allel $A$ i żadne by nie zachorowało.
    explanation: Aby dziecko otrzymało dwa allele recesywne $a$, po jednym musiało dostać od mamy i od taty.
  - question: Dlaczego na hemofilię znacznie częściej chorują chłopcy niż dziewczynki?
    options:
      - text: Gen ten leży na chromosomie X, a chłopcy mają tylko jeden chromosom X – brak drugiej kopii, która mogłaby zasłonić mutację.
        correct: true
      - text: Gen hemofilii znajduje się na chromosomie Y, którego dziewczynki nie mają.
        feedback: Gen czynnika krzepnięcia leży na chromosomie X, a nie Y.
      - text: Hemofilia przenosi się wyłącznie przez kontuzje podczas sportu.
        feedback: Hemofilia jest chorobą genetyczną zapisaną w DNA, nie powstaje od kontuzji.
    explanation: U chłopca ($X^h Y$) pojedynczy zmutowany allel na chromosomie X od razu się ujawnia, bo chromosom Y nie ma odpowiednika tego genu.
  - question: Jakie zadania realizuje poradnictwo genetyczne? Zaznacz wszystkie poprawne odpowiedzi.
    multiple: true
    options:
      - { text: 'Analizuje historię chorób w rodzinie i ocenia ryzyko przekazania mutacji potomstwu.', correct: true }
      - { text: 'Pomaga dobrać badania genetyczne i zrozumiale objaśnia ich wynik.', correct: true }
      - { text: 'Wspiera wczesne wykrywanie chorób i planowanie profilaktyki lub leczenia.', correct: true }
      - { text: 'Wydaje zakazy posiadania dzieci osobom z rodzinnym ryzykiem choroby.', feedback: 'Poradnia nigdy niczego nie nakazuje ani nie zakazuje – daje wiedzę i wsparcie, a decyzja należy do pacjentów.' }
    explanation: Poradnictwo genetyczne łączy rzetelną wiedzę medyczną z poszanowaniem wolności i godności pacjentów.
```

## Podsumowanie

- Człowiek ma 23 pary chromosomów, w tym parę **chromosomów płci**: u kobiet **$XX$**, a u mężczyzn **$XY$**.
- Zgodnie z pierwszym prawem Mendla wszystkie komórki jajowe niosą chromosom **$X$**, a plemniki w połowie **$X$** i w połowie **$Y$** – dlatego prawdopodobieństwo urodzenia dziewczynki i chłopca przy każdej ciąży wynosi **$50\%$**.
- **Mukowiscydoza** wynika z mutacji genu na autosomie (dziedziczenie recesywne $aa$) i powoduje powstawanie bardzo gęstego śluzu utrudniającego pracę płuc i trzustki.
- **Hemofilia** wynika z mutacji recesywnej na **chromosomie X** i zaburza krzepnięcie krwi; znacznie częściej chorują chłopcy ($X^h Y$), a kobiety ($X^H X^h$) bywają zdrowymi nosicielkami.
- **Poradnictwo genetyczne** pomaga rodzinom ocenić ryzyko chorób dziedzicznych, zrozumieć wyniki badań DNA i podjąć świadome decyzje dotyczące zdrowia oraz planowania potomstwa.
