---
title: "Monosacharydy (glukoza, fruktoza, ryboza): projekcje Fischera i Hawortha, anomery α/β i właściwości redukujące"
requirements: ["XX.1", "XX.2", "XX.3", "XX.4", "XX.5"]
minutes: 55
status: recenzja
goals:
  - 'sklasyfikujesz monosacharydy ze względu na grupę funkcyjną (aldozy i ketozy) i liczbę atomów węgla oraz wyjaśnisz znaczenie szeregu konfiguracyjnego D,'
  - 'zapiszesz wzory łańcuchowe w projekcji Fischera i wzory taflowe Hawortha ($\alpha$ i $\beta$) dla glukozy, fruktozy, galaktozy, rybozy i 2-deoksyrybozy oraz przeprowadzisz konwersję w obie strony,'
  - 'wyjaśnisz pojęcie węgla anomerycznego i zjawisko mutarotacji,'
  - 'zapiszesz równania i zinterpretujesz próby z $\text{Cu(OH)}_2$ na zimno i na gorąco (Trommera) oraz Tollensa dla glukozy i fruktozy, a także zaprojektujesz odróżnienie glukozy od fruktozy wodą bromową.'
keywords: [monosacharydy, aldozy, ketozy, glukoza, fruktoza, galaktoza, ryboza, deoksyryboza, projekcja Fischera, wzór Hawortha, anomery, mutarotacja, próba Trommera, próba Tollensa, woda bromowa]
---

## Słodki paradoks w probówce: dlaczego keton redukuje lustro srebrne?

Z lekcji o aldehydach i ketonach znasz już żelazną regułę chemii organicznej: **aldehydy** dają dodatnią próbę Tollensa i Trommera, a **ketony** nie reagują. A jednak gdy do probówki z roztworem **D-fruktozy** (która ma grupę ketonową, a nie aldehydową!) dodasz odczynnika Tollensa albo ogrzejesz ją z $\text{Cu(OH)}_2$, pojawi się piękne lustro srebrne i ceglastoczerwony osad $\text{Cu}_2\text{O}$! Dlaczego fruktoza „łamie” regułę ketonów i jak mimo tego jednoznacznie odróżnić ją od glukozy? Przekonasz się o tym w tej lekcji – po drodze opanowując sztukę zwijania łańcuchów cukrowych w pierścienie Hawortha.

```recap
title: 'Zanim zaczniesz – przypomnij sobie podstawy'
prompt: 'Monosacharydy łączą w jednej cząsteczce cechy alkoholi polihydroksylowych oraz związków karbonylowych (aldehydów lub ketonów).'
tabs:
  - label: 'Cukry proste – podstawy'
    text: 'Glukoza i fruktoza to izomery o wspólnym wzorze sumarycznym $\text{C}_6\text{H}_{12}\text{O}_6$, dobrze rozpuszczalne w wodzie o słodkim smaku.'
    link: /lekcja/pp2025-sp-8-chemia/cukry-proste-i-dwucukry
    linkLabel: 'Wróć do cukrów prostych (klasa VIII)'
  - label: 'Próba z Cu(OH)₂ na zimno'
    text: 'Alkohole polihydroksylowe (np. glicerol) roztwarzają niebieski osad $\text{Cu(OH)}_2$ na zimno, dając klarowny, szafirowy roztwór.'
    link: /lekcja/pp2025-sp-8-chemia/glicerol
    linkLabel: 'Wróć do glicerolu (klasa VIII)'
  - label: 'Izomeria funkcyjna'
    text: 'Związki o tym samym wzorze sumarycznym, lecz różnych grupach funkcyjnych (np. aldehyd i keton) to izomery funkcyjne.'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/izomeria-konstytucyjna
    linkLabel: 'Wróć do izomerii (klasa II)'
```

## Pochodzenie i klasyfikacja monosacharydów

**Sacharydy (cukry, węglowodany)** powstają w przyrodzie u roślin, glonów i sinic w procesie **fotosyntezy**, w którym energia świetlna zamieniana jest na energię wiązań chemicznych glukozy:

$$
6\,\text{CO}_2 + 6\,\text{H}_2\text{O} \xrightarrow{h\nu,\ \text{chlorofil}} \text{C}_6\text{H}_{12}\text{O}_6 + 6\,\text{O}_2\uparrow
$$

Cukry dzielimy na **monosacharydy (cukry proste)** – nieulegające hydrolizie na mniejsze jednostki cukrowe – oraz **cukry złożone** (oligosacharydy, w tym disacharydy, oraz polisacharydy). Większość monosacharydów spełnia historyczny wzór $\text{C}_n(\text{H}_2\text{O})_n$, lecz nie wszystkie – słynnym wyjątkiem jest **2-deoksy-D-ryboza** ($\text{C}_5\text{H}_{10}\text{O}_4$, składnik DNA), pozbawiona atomu tlenu przy węglu C-2.

Chemicznie monosacharydy to **polihydroksyaldehydy** lub **polihydroksyketony**. Klasyfikujemy je według dwóch kryteriów:
1. **Rodzaj grupy karbonylowej:**
   - **aldozy** – zawierają grupę aldehydową ($-\text{CHO}$ przy C-1): np. D-glukoza, D-galaktoza, D-ryboza, 2-deoksy-D-ryboza;
   - **ketozy** – zawierają grupę ketonową ($\text{C}=\text{O}$, najczęściej przy C-2): np. D-fruktoza.
2. **Liczba atomów węgla w cząsteczce:** triozy ($\text{C}_3$), tetrozy ($\text{C}_4$), **pentozy** ($\text{C}_5$ – ryboza, 2-deoksyryboza), **heksozy** ($\text{C}_6$ – glukoza, galaktoza, fruktoza).

Łącząc oba kryteria, mówimy precyzyjnie: D-glukoza i D-galaktoza to **aldoheksozy**, D-fruktoza to **ketoheksoza**, a D-ryboza to **aldopentoza**.

## Wzory łańcuchowe w projekcji Fischera i szereg konfiguracyjny D

Wszystkie monosacharydy (od trioz – aldehydu glicerynowego – wzwyż) zawierają centra stereogeniczne ($\text{C}^*$). W **projekcji Fischera** łańcuch węglowy rysujemy pionowo, z najbardziej utlenionym atomem węgla u góry (C-1: $-\text{CHO}$ w aldozach albo $-\text{CH}_2\text{OH}$ nad grupą $\text{C}=\text{O}$ przy C-2 w ketozach).

```callout
kind: definicja
title: 'Szereg konfiguracyjny D i L cukrów'
text: |
  O przynależności monosacharydu do **szeregu D lub L** decyduje położenie grupy $-\text{OH}$ przy **najniższym asymetrycznym atomie węgla** (najbardziej oddalonym od grupy karbonylowej: **C-5 w heksozach**, **C-4 w pentozach**):
  - grupa $-\text{OH}$ po **prawej** stronie $\implies$ **szereg D** (niemal wszystkie naturalne cukry!),
  - grupa $-\text{OH}$ po **lewej** stronie $\implies$ **szereg L**.

  Enancjomer L-glukoza jest lustrzanym odbiciem D-glukozy – ma odwrócone położenie $-\text{OH}$ przy **wszystkich** centrach stereogenicznych (C-2, C-3, C-4 i C-5), a nie tylko przy C-5!
```

Poniższe zestawienie konfiguracji grup $-\text{OH}$ (P = prawo, L = lewo) w projekcji Fischera warto znać na pamięć:

| Monosacharyd | Klasyfikacja i wzór sumaryczny | Liczba centrów $\text{C}^*$ | C-1 | C-2 | C-3 | C-4 | C-5 | C-6 |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **D-glukoza** | aldoheksoza, $\text{C}_6\text{H}_{12}\text{O}_6$ | $4$ | $-\text{CHO}$ | **P** | **L** | **P** | **P** (D) | $-\text{CH}_2\text{OH}$ |
| **D-galaktoza** | aldoheksoza, $\text{C}_6\text{H}_{12}\text{O}_6$ | $4$ | $-\text{CHO}$ | **P** | **L** | **L** | **P** (D) | $-\text{CH}_2\text{OH}$ |
| **D-fruktoza** | ketoheksoza, $\text{C}_6\text{H}_{12}\text{O}_6$ | $3$ | $-\text{CH}_2\text{OH}$ | $\text{C}=\text{O}$ | **L** | **P** | **P** (D) | $-\text{CH}_2\text{OH}$ |
| **D-ryboza** | aldopentoza, $\text{C}_5\text{H}_{10}\text{O}_5$ | $3$ | $-\text{CHO}$ | **P** | **P** | **P** (D) | $-\text{CH}_2\text{OH}$ | — |
| **2-deoksy-D-ryboza** | deoksyaldopentoza, $\text{C}_5\text{H}_{10}\text{O}_4$ | $2$ | $-\text{CHO}$ | $-\text{CH}_2-$ | **P** | **P** (D) | $-\text{CH}_2\text{OH}$ | — |

Zauważ, jak łatwo zapamiętać ten układ: D-glukoza ma schemat **P–L–P–P** (jedyna „lewa” przy C-3); D-fruktoza ma dokładnie ten sam dół łańcucha od C-3 do C-6 (**L–P–P**); D-galaktoza różni się od D-glukozy tylko przy C-4 (jest jej epimerem C-4: **P–L–L–P**); a w D-rybozie wszystkie grupy $-\text{OH}$ stoją po **prawej** (**P–P–P**)!

## Cyklizacja: przejście z projekcji Fischera do wzorów taflowych Hawortha

W roztworze wodnym (oraz w krysztale) monosacharydy od pentoz wzwyż występują prawie wyłącznie w **formach cyklicznych** (ponad $99{,}9\%$), a otwarty łańcuch stanowi ułamek procenta. Powodem jest wewnątrzcząsteczkowa reakcja grupy hydroksylowej z grupą karbonylową, prowadząca do cyklicznego **półacetalu** (w aldozach) lub **półketalu** (w ketozach). Prześledź ten mechanizm krok po kroku – najpierw na modelu, potem w punktach:

```scene
model: chemia/fischer-do-hawortha-anomery
title: Z łańcucha w pierścień – cyklizacja glukozy i fruktozy
caption: 'Atomy węgla to kółka z numerami. Kolor grupy –OH mówi, po której stronie łańcucha stała w projekcji Fischera: pomarańczowa – po prawej, błękitna – po lewej. Gruba krawędź pierścienia jest bliżej nas; długości wiązań nie są w skali.'
height: 520
markers: false
params: { cukier: glukoza, etap: 0, anomer: alfa, wniosek: true }
controls:
  - id: cukier
    label: Cukier
    type: choice
    options: [{ value: glukoza, label: D-glukoza }, { value: fruktoza, label: D-fruktoza }]
  - { id: etap, label: Etap, type: slider, min: 0, max: 4, step: 1, value: 0 }
  - id: anomer
    label: Anomer
    type: choice
    options: [{ value: alfa, label: α }, { value: beta, label: β }]
steps:
  - title: D-glukoza w projekcji Fischera
    text: 'Łańcuch sześciu atomów węgla stoi pionowo, na górze C-1 z grupą aldehydową. Grupy $-\text{OH}$ przy C-2, C-4 i C-5 stoją po prawej stronie (pomarańczowe), przy C-3 – po lewej (błękitna). Grupa $-\text{OH}$ po prawej przy C-5 oznacza szereg D.'
    state: { cukier: glukoza, etap: 0, anomer: alfa }
  - title: Łańcuch kładziemy na boku
    text: 'Obracamy rysunek o $90^\circ$ w prawo: C-1 trafia na prawy koniec. Wszystko, co stało po prawej stronie łańcucha, jest teraz **pod** nim, a to, co stało po lewej – **nad** nim.'
    state: { cukier: glukoza, etap: 1, anomer: alfa }
  - title: Łańcuch zwija się w pierścień
    text: 'Łańcuch wygina się do tyłu w sześciokąt; C-2 i C-3 są z przodu (gruba krawędź). Grupy przy C-2, C-3 i C-4 zostają tam, gdzie były: pomarańczowe pod pierścieniem, błękitna nad nim. Stąd reguła „prawa w dół, lewa w górę”.'
    state: { cukier: glukoza, etap: 2, anomer: alfa }
  - title: Obrót przy C-5
    text: 'Pierścień zamknie się dopiero wtedy, gdy tlen grupy $-\text{OH}$ przy C-5 znajdzie się naprzeciw C-1. Fragment przy C-5 obraca się wokół wiązania C-4–C-5: tlen ustawia się naprzeciw C-1 (strzałka), grupa $-\text{CH}_2\text{OH}$ przechodzi w górę, atom H – w dół. Dlatego w cukrach szeregu D grupa $-\text{CH}_2\text{OH}$ stoi nad pierścieniem.'
    state: { cukier: glukoza, etap: 3, anomer: alfa }
  - title: Pierścień się zamyka – anomer α
    text: 'Tlen z C-5 łączy się z C-1, a atom H z jego grupy $-\text{OH}$ przechodzi na tlen grupy $\text{C}=\text{O}$. Przy C-1 powstaje nowa grupa $-\text{OH}$ (limonkowa), a C-1 staje się **węglem anomerycznym**. Grupa ta jest skierowana w dół, po przeciwnej stronie niż $-\text{CH}_2\text{OH}$: to anomer $\alpha$.'
    state: { cukier: glukoza, etap: 4, anomer: alfa }
  - title: Mutarotacja – anomer β
    text: 'W wodzie pierścień otwiera się do formy łańcuchowej i zamyka ponownie. Gdy zamknie się z grupą $-\text{OH}$ przy C-1 w górę (po tej samej stronie co $-\text{CH}_2\text{OH}$), powstaje anomer $\beta$. Ustala się równowaga: $36\%$ anomeru $\alpha$, $64\%$ anomeru $\beta$ i ułamek procenta formy łańcuchowej.'
    state: { cukier: glukoza, etap: 4, anomer: beta }
  - title: D-fruktoza – pierścień pięcioczłonowy
    text: 'W D-fruktozie grupa $\text{C}=\text{O}$ jest przy C-2, więc tlen z C-5 łączy się z C-2. Pierścień ma 4 atomy C i 1 atom O (furanozowy), a węglem anomerycznym jest C-2. W anomerze $\alpha$ jego grupa $-\text{OH}$ jest w dół, a grupa $-\text{CH}_2\text{OH}$ (C-1) w górę.'
    state: { cukier: fruktoza, etap: 4, anomer: alfa }
  - title: Twoja kolej
    text: 'Przesuń suwak etapów od 0 do 4 i śledź błękitną grupę $-\text{OH}$ przy C-3: gdzie stoi w projekcji Fischera, a gdzie w pierścieniu? Potem przełącz anomer i zobacz, przez jaką formę $\alpha$ przechodzi w $\beta$.'
    state: { cukier: glukoza, etap: 0, anomer: alfa }
parts:
  - id: lancuch
    name: Szkielet cukru
    text: 'Atomy węgla C-1…C-5 z grupami $-\text{OH}$ i atomami H. Kolor grupy $-\text{OH}$ pokazuje stronę łańcucha w projekcji Fischera.'
  - id: wegiel-anomeryczny
    name: Węgiel anomeryczny
    text: 'Dawny węgiel grupy $\text{C}=\text{O}$ (C-1 w glukozie, C-2 we fruktozie). Po zamknięciu pierścienia ma nową grupę $-\text{OH}$: w dół – anomer $\alpha$, w górę – anomer $\beta$.'
  - id: grupa-ch2oh
    name: Grupa –CH₂OH (C-6)
    text: 'W cukrach szeregu D po zamknięciu pierścienia stoi nad nim.'
  - id: tlen-pierscienia
    name: Tlen pierścienia
    text: 'Pochodzi z grupy $-\text{OH}$ przy C-5. Łączy C-5 z węglem anomerycznym: w glukozie powstaje półacetal, we fruktozie – półketal.'
  - id: legenda
    name: Kolory grup –OH
    text: 'Pomarańczowe – grupy $-\text{OH}$, które w projekcji Fischera stoją po prawej stronie łańcucha, błękitne – po lewej.'
  - id: mutarotacja
    name: Równowaga anomerów
    text: 'W wodzie anomery $\alpha$ i $\beta$ przechodzą w siebie przez formę łańcuchową (mutarotacja). Glukoza: $36\%$ $\alpha$ i $64\%$ $\beta$.'
```

```steps
title: 'Jak zamienić projekcję Fischera w cykliczny wzór Hawortha?'
done: 'Potrafię przejść od wzoru łańcuchowego Fischera do anomerów α i β we wzorze Hawortha!'
steps:
  - title: 'Krok 1 – Wewnątrzcząsteczkowa addycja (tworzenie pierścienia)'
    text: 'Atom tlenu z grupy $-\text{OH}$ przy najniższym węglu chiralnym atakuje węgiel karbonylowy: w **D-glukozie** tlen z **C-5** łączy się z **C-1**, tworząc sześcioczłonowy pierścień **piranozowy** (5 atomów C i 1 atom O). W **D-fruktozie** tlen z **C-5** łączy się z **C-2** (a w D-rybozie z C-4 na C-1), tworząc pięcioczłonowy pierścień **furanozowy** (4 atomy C i 1 atom O).'
  - title: 'Krok 2 – Reguła „Prawa w dół, Lewa w górę”'
    text: 'Rysujemy pierścień Hawortha w standardowym ustawieniu (tlen pierścieniowy w prawym górnym narożniku dla piranozy albo na samej górze dla furanozy, numeracja węgli zgodnie z ruchem wskazówek zegara). Podstawniki z **prawej** strony projekcji Fischera kierujemy **w dół**, a z **lewej** – **w górę**. Dla D-glukopiranozy: C-2 $-\text{OH}$ w dół, C-3 $-\text{OH}$ w górę, C-4 $-\text{OH}$ w dół.'
  - title: 'Krok 3 – Orientacja grupy –CH₂OH dla szeregu D'
    text: 'W cukrach **szeregu D** terminalna grupa $-\text{CH}_2\text{OH}$ przy węglu zamykającym pierścień (C-5 w piranozach heksoz i fruktofuranozie, C-4 w rybofuranozie) jest skierowana **w górę** (nad płaszczyznę pierścienia). W cukrach szeregu L byłaby skierowana w dół.'
  - title: 'Krok 4 – Węgiel anomeryczny oraz anomery α i β'
    text: 'Węgiel karbonylowy (C-1 w aldozach, C-2 w ketozach) staje się nowym centrum stereogenicznym – **węglem anomerycznym** z nowo utworzoną **anomeryczną grupą $-\text{OH}$** (półacetalową/półketalową). W szeregu D: gdy anomeryczna grupa $-\text{OH}$ jest skierowana **w dół** (*trans* względem $-\text{CH}_2\text{OH}$), powstaje **anomer $\alpha$**; gdy jest skierowana **w górę** (*cis* względem $-\text{CH}_2\text{OH}$), powstaje **anomer $\beta$**.'
  - title: 'Krok 5 – Mutarotacja w roztworze wodnym'
    text: 'W wodzie cykliczny półacetal otwiera się odwracalnie do formy łańcuchowej i ponownie zamyka jako anomer $\alpha$ albo $\beta$: $\alpha\text{-D-glukopiranoza}\ (36\%) \rightleftharpoons \text{forma łańcuchowa}\ (<0{,}1\%) \rightleftharpoons \beta\text{-D-glukopiranoza}\ (64\%)$. To stopniowe ustalanie się równowagi anomerów, objawiające się zmianą kąta skręcania światła spolaryzowanego, nazywamy **mutarotacją**.'
```

```callout
kind: zapamietaj
title: 'Anomery α i β dla D-glukopiranozy i D-fruktofuranozy – szybka ściągawka'
text: |
  - **$\alpha$-D-glukopiranoza** (pierścień 6-członowy): C-1 ($-\text{OH}$ **dół**), C-2 ($-\text{OH}$ dół), C-3 ($-\text{OH}$ góra), C-4 ($-\text{OH}$ dół), C-5 ($-\text{CH}_2\text{OH}$ **góra**).
  - **$\beta$-D-glukopiranoza** (pierścień 6-członowy): identycznie, ale przy **C-1** grupa $-\text{OH}$ skierowana jest **w górę**!
  - **$\alpha$-D-fruktofuranoza** (pierścień 5-członowy): przy anomerycznym **C-2** grupa $-\text{OH}$ jest **w dół** (a $-\text{CH}_2\text{OH}$ z C-1 w górę), C-3 ($-\text{OH}$ góra), C-4 ($-\text{OH}$ dół), C-5 ($-\text{CH}_2\text{OH}$ z C-6 **góra**).
  - **$\beta$-D-fruktofuranoza** (pierścień 5-członowy): przy anomerycznym **C-2** grupa $-\text{OH}$ jest **w górę** (a $-\text{CH}_2\text{OH}$ z C-1 w dół), C-3 ($-\text{OH}$ góra), C-4 ($-\text{OH}$ dół), C-5 ($-\text{CH}_2\text{OH}$ z C-6 **góra**).
```

## Próby charakterystyczne i zagadka fruktozy (doświadczenia nr 40 i 41)

### 1. Próba z Cu(OH)₂ na zimno – wykrywanie charakteru polihydroksylowego

Po dodaniu wodnego roztworu glukozy (lub fruktozy) do świeżo strąconego, niebieskiego osadu $\text{Cu(OH)}_2$ **w temperaturze pokojowej** osad roztwarza się i powstaje klarowny, intensywnie **szafirowy** (ciemnoniebieski) roztwór związku kompleksowego miedzi(II). Ta próba dowodzi obecności **wielu grup $-\text{OH}$ przy sąsiednich atomach węgla** (identycznie reaguje glicerol, a także sacharoza!).

### 2. Próba Trommera (Cu(OH)₂ na gorąco) i próba Tollensa – właściwości redukujące

Mimo że w roztworze dominuje forma cykliczna, pozostaje ona w równowadze z otwartą formą łańcuchową. W **próbie Trommera** (ogrzewanie szafirowego roztworu z $\text{Cu(OH)}_2$) oraz w **próbie Tollensa** (ogrzewanie z amoniakalnym roztworem $\text{Ag}_2\text{O}$, czyli $[\text{Ag(NH}_3)_2]^+\text{OH}^-$) grupa aldehydowa utlenia się do grupy karboksylowej (powstaje **kwas D-glukonowy**, a w środowisku zasadowym jego anion D-glukonianowy):

- **Próba Trommera** (ceglastoczerwony osad $\text{Cu}_2\text{O}\downarrow$):

$$
\text{HOCH}_2(\text{CHOH})_4\text{CHO} + 2\,\text{Cu(OH)}_2 \xrightarrow{T} \text{HOCH}_2(\text{CHOH})_4\text{COOH} + \text{Cu}_2\text{O}\downarrow + 2\,\text{H}_2\text{O}
$$

(W nadmiarze jonów $\text{OH}^-$: $\text{R}-\text{CHO} + 2\,\text{Cu(OH)}_2 + \text{OH}^- \xrightarrow{T} \text{R}-\text{COO}^- + \text{Cu}_2\text{O}\downarrow + 3\,\text{H}_2\text{O}$.)

- **Próba Tollensa** (osadzenie **lustra srebrnego** $\text{Ag}\downarrow$ na ściankach probówki):

$$
\text{HOCH}_2(\text{CHOH})_4\text{CHO} + \text{Ag}_2\text{O} \xrightarrow{\text{NH}_3,\ T} \text{HOCH}_2(\text{CHOH})_4\text{COOH} + 2\,\text{Ag}\downarrow
$$

(W zapisie jonowo-kompleksowym: $\text{R}-\text{CHO} + 2\,[\text{Ag(NH}_3)_2]^+ + 3\,\text{OH}^- \xrightarrow{T} \text{R}-\text{COO}^- + 2\,\text{Ag}\downarrow + 4\,\text{NH}_3 + 2\,\text{H}_2\text{O}$.)

### 3. Dlaczego fruktoza (ketoza!) daje dodatnią próbę Tollensa i Trommera – i jak odróżnić ją od glukozy?

```callout
kind: uwaga
title: 'Wyjaśnienie paradoksu fruktozy i sposób jej odróżnienia od glukozy (XX.5)'
text: |
  Zarówno odczynnik Tollensa, jak i odczynnik Trommera mają **odczyn zasadowy** ($\text{OH}^-$). W środowisku zasadowym **D-fruktoza ulega odwracalnej izomeryzacji (enolizacji / tautomerii keto-enolowej)** poprzez wspólny produkt pośredni (enediol) do aldoz – głównie **D-glukozy i D-mannozy**:
  $$
  \text{D-fruktoza (ketoza)} \xrightleftharpoons{\text{OH}^-} \text{enediol} \xrightleftharpoons{\text{OH}^-} \text{D-glukoza + D-mannoza (aldozy)}
  $$
  Powstałe aldozy natychmiast redukują jony $\text{Ag}^+$ i $\text{Cu}^{2+}$! Z tego powodu **próbami Tollensa i Trommera NIE odróżnisz glukozy od fruktozy** – obie dają wynik dodatni!

  **Jak odróżnić glukozę od fruktozy?** Użyj **wody bromowej ($\text{Br}_2(\text{aq})$)**! Woda bromowa ma odczyn lekko kwasowy, więc nie wywołuje izomeryzacji fruktozy:
  - **D-glukoza (aldoza)** **odbarwia** brunatną wodę bromową i utlenia się do kwasu D-glukonowego:
  $$
  \text{HOCH}_2(\text{CHOH})_4\text{CHO} + \text{Br}_2 + \text{H}_2\text{O} \rightarrow \text{HOCH}_2(\text{CHOH})_4\text{COOH} + 2\,\text{HBr}
  $$
  - **D-fruktoza (ketoza)** **nie odbarwia** wody bromowej (brak reakcji).
```

## Przykłady obliczeniowe i problemowe krok po kroku

```derivation
title: 'Przykład 1 – Konwersja odwrotna: od wzoru Hawortha do projekcji Fischera'
intro: 'Dany jest sześcioczłonowy pierścień piranozowy monosacharydu, w którym przy kolejnych atomach węgla grupy funkcyjne ułożone są następująco: C-1 ($-\text{OH}$ góra), C-2 ($-\text{OH}$ dół), C-3 ($-\text{OH}$ góra), C-4 ($-\text{OH}$ góra), C-5 ($-\text{CH}_2\text{OH}$ góra). Ustal konfigurację w projekcji Fischera i nazwij ten anomer.'
task: '\text{Haworth} \rightarrow \text{Fischer i nazwa systematyczna anomeru}'
idea: 'Najpierw z grupy $-\text{CH}_2\text{OH}$ przy C-5 odczytaj szereg (D/L), potem z C-1 odczytaj anomer ($\alpha$/$\beta$), a dla C-2, C-3 i C-4 zastosuj odwrotną regułę: dół $\to$ prawo, góra $\to$ lewo.'
steps:
  - eq: '\text{C-5: }-\text{CH}_2\text{OH}\text{ w górę} \implies \text{szereg D (przy C-5 w Fischerze }-\text{OH po prawej)}'
    op: 'Porównujemy położenie $-\text{OH}$ przy anomerycznym C-1 z $-\text{CH}_2\text{OH}$ przy C-5'
  - eq: '\text{C-1: }-\text{OH}\text{ w górę (cis względem }-\text{CH}_2\text{OH}\text{)} \implies \text{anomer }\beta'
    op: 'Przenosimy grupy $-\text{OH}$ z C-2, C-3 i C-4 do projekcji Fischera (dół $\to$ prawo, góra $\to$ lewo)'
  - eq: '\text{C-2: dół} \rightarrow \text{P};\quad \text{C-3: góra} \rightarrow \text{L};\quad \text{C-4: góra} \rightarrow \text{L};\quad \text{C-5} \rightarrow \text{P}'
    op: 'Porównujemy układ P–L–L–P z tabelą aldoheksoz – różni się od D-glukozy (P–L–P–P) wyłącznie przy C-4'
  - eq: '\text{Aldoheksoza o układzie P–L–L–P to D-galaktoza}'
final: '\beta\text{-D-galaktopiranoza}'
```

```derivation
title: 'Przykład 2 – Bilans elektronowo-jonowy próby Tollensa dla glukozy'
intro: 'Zapisz i zbilansuj metodą elektronowo-jonową równanie reakcji utleniania glukozy (w skrócie $\text{R}-\text{CHO}$) amoniakalnym roztworem tlenku srebra(I) (jony $[\text{Ag(NH}_3)_2]^+$ w środowisku zasadowym).'
task: '\text{R}-\text{CHO} + [\text{Ag(NH}_3)_2]^+ + \text{OH}^- \xrightarrow{T} \text{R}-\text{COO}^- + \text{Ag}\downarrow + \text{NH}_3 + \text{H}_2\text{O}'
idea: 'W grupie aldehydowej węgiel ma stopień utlenienia $+\text{I}$, a w karboksylanowej $+\text{III}$ (oddaje $2\,\text{e}^-$); jon srebra(I) redukuje się z $+\text{I}$ do $0$ (przyjmuje $1\,\text{e}^-$). Bilansuj ładunek jonami $\text{OH}^-$.'
steps:
  - eq: '\text{Utlenianie: }\text{R}-\text{CHO} + 3\,\text{OH}^- \rightarrow \text{R}-\text{COO}^- + 2\,\text{H}_2\text{O} + 2\,\text{e}^-'
    op: 'Zapisujemy proces redukcji kompleksu srebra(I) i mnożymy go przez $2$'
    why: 'W środowisku zasadowym wyrównujemy ładunek połówkowy jonami $\text{OH}^-$: po prawej mamy ładunek $-1 - 2 = -3$, więc po lewej dodajemy $3\,\text{OH}^-$, a $4$ atomy H tworzą $2\,\text{H}_2\text{O}$.'
  - eq: '\text{Redukcja: }[\text{Ag(NH}_3)_2]^+ + \text{e}^- \rightarrow \text{Ag}\downarrow + 2\,\text{NH}_3 \quad \big|\cdot 2'
    op: 'Sumujemy oba równania połówkowe i skracamy $2\,\text{e}^-$'
  - eq: '\text{R}-\text{CHO} + 2\,[\text{Ag(NH}_3)_2]^+ + 3\,\text{OH}^- \xrightarrow{T} \text{R}-\text{COO}^- + 2\,\text{Ag}\downarrow + 4\,\text{NH}_3 + 2\,\text{H}_2\text{O}'
final: '\text{R}-\text{CHO} + 2\,[\text{Ag(NH}_3)_2]^+ + 3\,\text{OH}^- \xrightarrow{T} \text{R}-\text{COO}^- + 2\,\text{Ag}\downarrow + 4\,\text{NH}_3 + 2\,\text{H}_2\text{O}'
result: 'Bilans ładunku: $2(+1) + 3(-1) = -1$ po lewej oraz $-1$ po prawej; $1\,\text{mol}$ aldozy redukuje dokładnie $2\,\text{mol}$ jonów $\text{Ag}^+$.'
```

```derivation
title: 'Przykład 3 – Stechiometria próby Tollensa z uwzględnieniem wydajności'
intro: 'Próbkę zawierającą $18{,}0\ \text{g}$ czystej D-glukozy ($M = 180\ \text{g/mol}$) poddano reakcji z nadmiarem odczynnika Tollensa. Oblicz masę srebra ($M_{\text{Ag}} = 108\ \text{g/mol}$), które osadziło się na ściankach kolby, jeżeli reakcja przebiegła z wydajnością $W = 85\%$.'
task: 'm(\text{Ag})\text{ z }18{,}0\ \text{g}\text{ glukozy }(W = 85\%) = ?'
idea: 'Z $1\ \text{mol}$ glukozy powstają teoretycznie $2\ \text{mol}$ srebra; przelicz masę glukozy na mole, pomnóż przez $2$, uwzględnij wydajność $85\%$ i przelicz na gramy.'
steps:
  - eq: 'n(\text{C}_6\text{H}_{12}\text{O}_6) = \frac{18{,}0\ \text{g}}{180\ \text{g/mol}} = 0{,}10\ \text{mol}'
    op: 'Z równania próby Tollensa ($1\ \text{mol glukozy} \to 2\ \text{mol Ag}$) wyznaczamy teoretyczną liczbę moli srebra'
  - eq: 'n_{\text{teor}}(\text{Ag}) = 2 \cdot 0{,}10\ \text{mol} = 0{,}20\ \text{mol}'
    op: 'Uwzględniamy wydajność $85\%$'
  - eq: 'n_{\text{rzecz}}(\text{Ag}) = 0{,}20\ \text{mol} \cdot 0{,}85 = 0{,}17\ \text{mol}'
    op: 'Obliczamy masę wydzielonego srebra'
  - eq: 'm(\text{Ag}) = 0{,}17\ \text{mol} \cdot 108\ \frac{\text{g}}{\text{mol}} = 18{,}36\ \text{g}'
final: 'm(\text{Ag}) = 18{,}36\ \text{g}'
```

## Ćwiczenia samodzielne

```reveal
title: 'Ćwiczenie 1 – Odróżnianie glicerolu, D-glukozy i D-fruktozy'
prompt: 'W trzech nieoznakowanych probówkach znajdują się wodne roztwory: glicerolu, D-glukozy i D-fruktozy. Zaprojektuj doświadczenie z użyciem wyłącznie świeżo strąconego $\text{Cu(OH)}_2$ oraz wody bromowej ($\text{Br}_2(\text{aq})$), które pozwoli jednoznacznie zidentyfikować wszystkie trzy substancje.'
hint: 'Najpierw sprawdź, co dzieje się ze wszystkimi trzema roztworami z $\text{Cu(OH)}_2$ na zimno, potem po ogrzaniu, a na końcu rozdziel dwa cukry wodą bromową.'
idea: 'Na zimno wszystkie trzy dają szafirowy roztwór (bo mają sąsiednie grupy $-\text{OH}$), po ogrzaniu tylko glicerol nie daje ceglastoczerwonego $\text{Cu}_2\text{O}$, a spośród dwóch cukrów wodę bromową odbarwia wyłącznie glukoza.'
steps:
  - eq: '\text{Etap 1: }\text{Cu(OH)}_2\text{ na zimno} \rightarrow \text{szafirowy roztwór we wszystkich 3 probówkach}'
    op: 'Ogrzewamy wszystkie trzy probówki (próba Trommera)'
  - eq: '\text{Etap 2: ogrzewanie} \rightarrow \text{brak }\text{Cu}_2\text{O}\implies \text{glicerol};\quad \text{ceglastoczerwony }\text{Cu}_2\text{O}\implies \text{glukoza i fruktoza}'
    op: 'Do świeżych próbek dwóch cukrów dodajemy wodę bromową'
  - eq: '\text{Etap 3: }\text{Br}_2(\text{aq}) \rightarrow \text{odbarwienie}\implies \text{D-glukoza};\quad \text{brak zmian}\implies \text{D-fruktoza}'
final: '\text{Cu(OH)}_2\text{ (T) identyfikuje glicerol;\quad }\text{Br}_2(\text{aq})\text{ odróżnia D-glukozę od D-fruktozy}'
```

```reveal
title: 'Ćwiczenie 2 – Centra stereogeniczne w rybozie i 2-deoksyrybozie'
prompt: 'Porównaj liczbę centrów stereogenicznych (asymetrycznych atomów węgla) oraz maksymalną liczbę stereoizomerów łańcuchowych ($2^k$) w D-rybozie ($\text{C}_5\text{H}_{10}\text{O}_5$) oraz w 2-deoksy-D-rybozie ($\text{C}_5\text{H}_{10}\text{O}_4$).'
hint: 'W 2-deoksy-D-rybozie przy atomie C-2 zamiast $-\text{CH(OH)}-$ znajduje się grupa $-\text{CH}_2-$.'
idea: 'Policz atomy węgla z czterema różnymi podstawnikami w obu formach łańcuchowych i zastosuj wzór $2^k$.'
steps:
  - eq: '\text{D-ryboza: centra C}^*\text{ przy C-2, C-3, C-4} \implies k = 3 \implies 2^3 = 8\text{ stereoizomerów}'
    op: 'W 2-deoksy-D-rybozie węgiel C-2 ma dwa jednakowe atomy wodoru ($-\text{CH}_2-$), więc przestaje być chiralny'
  - eq: '\text{2-deoksy-D-ryboza: centra C}^*\text{ przy C-3, C-4} \implies k = 2 \implies 2^2 = 4\text{ stereoizomery}'
final: '\text{Ryboza: }3\text{ centra }(8\text{ izomerów});\quad \text{2-deoksyryboza: }2\text{ centra }(4\text{ izomery})'
```

```reveal
title: 'Ćwiczenie 3 – Różnica między anomerem α- i β-D-fruktofuranozy'
prompt: 'Opisz dokładnie różnicę w położeniu podstawników przy węglu anomerycznym pomiędzy $\alpha$-D-fruktofuranozą a $\beta$-D-fruktofuranozą we wzorze taflowym Hawortha.'
hint: 'Pamiętaj, że w fruktofuranozie węglem anomerycznym jest C-2 (nie C-1!), a przy nim znajdują się grupy $-\text{OH}$ oraz $-\text{CH}_2\text{OH}$ (węgiel C-1).'
idea: 'W szeregu D grupa $-\text{CH}_2\text{OH}$ przy C-5 zawsze sterczy w górę; w anomerze $\alpha$ anomeryczny $-\text{OH}$ przy C-2 skierowany jest w dół, a w $\beta$ – w górę.'
steps:
  - eq: '\alpha\text{-D-fruktofuranoza (C-2): }-\text{OH w dół},\quad -\text{CH}_2\text{OH (C-1) w górę}'
    op: 'W anomerze $\beta$ zamieniamy miejscami oba podstawniki przy C-2'
  - eq: '\beta\text{-D-fruktofuranoza (C-2): }-\text{OH w górę},\quad -\text{CH}_2\text{OH (C-1) w dół}'
final: '\text{Różnią się konfiguracją przy C-2: }\alpha\text{ ma }-\text{OH w dół},\ \beta\text{ ma }-\text{OH w górę}'
```

## Utrwalenie procedury i pojęć

```order
title: 'Etapy przejścia z projekcji Fischera D-glukozy do wzoru Hawortha β-D-glukopiranozy'
task: 'Ułóż kroki zamiany wzoru łańcuchowego D-glukozy w wzór taflowy $\beta$-D-glukopiranozy w poprawnej kolejności.'
items:
  - 'Zapisanie wzoru łańcuchowego D-glukozy w projekcji Fischera (układ grup $-\text{OH}$ od C-2 do C-5: P–L–P–P).'
  - 'Zamknięcie sześcioczłonowego pierścienia piranozowego między atomem tlenu z C-5 a węglem karbonylowym C-1.'
  - 'Skierowanie grupy $-\text{CH}_2\text{OH}$ (C-6) przy C-5 w górę (cecha szeregu D) oraz przeniesienie $-\text{OH}$ przy C-2, C-3, C-4 według reguły „prawa w dół, lewa w górę”.'
  - 'Umieszczenie nowo powstałej anomerycznej grupy $-\text{OH}$ przy C-1 w górę (położenie *cis* względem $-\text{CH}_2\text{OH}$ daje anomer $\beta$).'
```

```match
title: 'Dopasuj cukier lub próbę do poprawnej charakterystyki'
pairs:
  - left: 'D-glukoza'
    right: 'Aldoheksoza; w roztworze tworzy głównie pierścień piranozowy i odbarwia wodę bromową'
  - left: 'D-fruktoza'
    right: 'Ketoheksoza; daje dodatnią próbę Tollensa i Trommera, ale nie odbarwia wody bromowej'
  - left: '2-deoksy-D-ryboza'
    right: 'Pentoza o wzorze $\text{C}_5\text{H}_{10}\text{O}_4$, pozbawiona grupy $-\text{OH}$ przy C-2'
  - left: '$\text{Cu(OH)}_2$ na zimno'
    right: 'Szafirowy roztwór – potwierdzenie polihydroksylowego charakteru monosacharydu'
  - left: 'Mutarotacja'
    right: 'Ustalanie się w wodzie równowagi między anomerem $\alpha$, formą łańcuchową i anomerem $\beta$'
```

## Sprawdź się

```quiz
title: 'Sprawdź się – monosacharydy, anomery i próby odróżniania'
questions:
  - question: 'Dlaczego wodny roztwór D-fruktozy daje dodatni wynik próby Tollensa (lustro srebrne) oraz próby Trommera (ceglastoczerwony osad $\text{Cu}_2\text{O}$)?'
    options:
      - text: 'W zasadowym środowisku obu prób fruktoza ulega odwracalnej izomeryzacji (enolizacji) do aldoz (D-glukozy i D-mannozy), które redukują jony $\text{Ag}^+$ i $\text{Cu}^{2+}$.'
        correct: true
      - text: 'Każdy keton (np. propanon) daje dodatnią próbę Tollensa i Trommera po ogrzaniu.'
        feedback: 'Zwykłe ketony, takie jak aceton (propanon), NIE reagują z odczynnikiem Tollensa ani Trommera.'
      - text: 'Fruktoza jest aldoheksozą i zawiera w formie łańcuchowej grupę aldehydową $-\text{CHO}$.'
        feedback: 'Fruktoza jest ketoheksozą – w formie łańcuchowej ma grupę ketonową przy C-2.'
      - text: 'W środowisku zasadowym fruktoza ulega hydrolizie do glukozy i galaktozy.'
        feedback: 'Fruktoza jest monosacharydem – cukry proste nie ulegają hydrolizie!'
    explanation: 'Kluczowe jest zasadowe środowisko obu odczynników, które katalizuje tautomerię keto-enolową D-fruktozy przez enediol do redukujących aldoz.'
  - question: 'Który odczynnik pozwala w jednym etapie jednoznacznie odróżnić wodny roztwór D-glukozy od wodnego roztworu D-fruktozy?'
    options:
      - text: 'woda bromowa ($\text{Br}_2(\text{aq})$)'
        correct: true
      - text: 'świeżo strącony $\text{Cu(OH)}_2$ na zimno'
        feedback: 'Zarówno glukoza, jak i fruktoza mają liczne sąsiednie grupy $-\text{OH}$, więc obie dają szafirowy roztwór.'
      - text: 'świeżo strącony $\text{Cu(OH)}_2$ na gorąco (próba Trommera)'
        feedback: 'W próbie Trommera oba cukry dają ceglastoczerwony osad $\text{Cu}_2\text{O}$.'
      - text: 'amoniakalny roztwór tlenku srebra(I) (próba Tollensa)'
        feedback: 'W próbie Tollensa zarówno glukoza, jak i fruktoza dają lustro srebrne.'
    explanation: 'Woda bromowa ma odczyn lekko kwasowy (brak enolizacji ketoz), więc utlenia i odbarwia się wyłącznie z aldozą (glukozą), a z fruktozą nie reaguje.'
  - question: 'Jaką wzajemną relację stereochemiczną mają $\alpha$-D-glukopiranoza i $\beta$-D-glukopiranoza?'
    options:
      - text: 'Są diastereoizomerami (dokładniej: anomerami), różniącymi się konfiguracją wyłącznie przy węglu anomerycznym C-1.'
        correct: true
      - text: 'Są enancjomerami (swoimi odbiciami lustrzanymi).'
        feedback: 'Enancjomerem $\alpha$-D-glukopiranozy jest $\alpha$-L-glukopiranoza (odwrócone WSZYSTKIE centra chiralności), a nie $\beta$-D-glukopiranoza!'
      - text: 'Są izomerami konstytucyjnymi (różnią się kolejnością połączeń atomów).'
        feedback: 'Kolejność połączeń atomów jest w obu anomerach identyczna – różnią się tylko przestrzennym ustawieniem $-\text{OH}$ i $-\text{H}$ przy C-1.'
      - text: 'Są tym samym związkiem obróconym w przestrzeni o $180^\circ$.'
        feedback: 'Anomery $\alpha$ i $\beta$ mają różne właściwości fizyczne (np. inną temperaturę topnienia i skręcalność właściwą) i przechodzą w siebie dopiero przez otwarcie pierścienia.'
    explanation: 'Anomery różnią się konfiguracją tylko na jednym z pięciu centrów stereogenicznych (węglu anomerycznym C-1), więc nie są odbiciami lustrzanymi – są diastereoizomerami.'
  - question: 'W którym z podanych monosacharydów **nie jest spełniony** ogólny wzór $\text{C}_n(\text{H}_2\text{O})_n$?'
    options:
      - text: '2-deoksy-D-ryboza ($\text{C}_5\text{H}_{10}\text{O}_4$)'
        correct: true
      - text: 'D-ryboza ($\text{C}_5\text{H}_{10}\text{O}_5$)'
        feedback: 'Wzór $\text{C}_5\text{H}_{10}\text{O}_5$ można zapisać jako $\text{C}_5(\text{H}_2\text{O})_5$.'
      - text: 'D-galaktoza ($\text{C}_6\text{H}_{12}\text{O}_6$)'
        feedback: 'Wzór $\text{C}_6\text{H}_{12}\text{O}_6$ odpowiada $\text{C}_6(\text{H}_2\text{O})_6$.'
      - text: 'D-fruktoza ($\text{C}_6\text{H}_{12}\text{O}_6$)'
        feedback: 'Wzór $\text{C}_6\text{H}_{12}\text{O}_6$ odpowiada $\text{C}_6(\text{H}_2\text{O})_6$.'
    explanation: 'W 2-deoksy-D-rybozie brakuje jednego atomu tlenu przy węglu C-2, więc stosunek $\text{H}:\text{O}$ nie wynosi $2:1$.'
  - question: 'Co dowodzi obecności wielu sąsiednich grup hydroksylowych ($-\text{OH}$) w cząsteczce glukozy podczas badania jej za pomocą $\text{Cu(OH)}_2$?'
    options:
      - text: 'Roztworzenie niebieskiego osadu $\text{Cu(OH)}_2$ na zimno i powstanie klarownego, szafirowego roztworu.'
        correct: true
      - text: 'Wytrącenie ceglastoczerwonego osadu $\text{Cu}_2\text{O}$ dopiero po ogrzaniu mieszaniny.'
        feedback: 'Wytrącenie $\text{Cu}_2\text{O}$ na gorąco dowodzi właściwości redukujących (obecności grupy aldehydowej), a nie samego charakteru polihydroksylowego.'
      - text: 'Pojawienie się fioletowego zabarwienia w środowisku zasadowym.'
        feedback: 'Fioletowe zabarwienie w środowisku zasadowym z $\text{Cu(OH)}_2$ to próba biuretowa (wiązania peptydowe), nie próba na poliole.'
      - text: 'Wytrącenie czarnego osadu $\text{CuO}$ po podgrzaniu samego osadu bez glukozy.'
        feedback: 'Powstawanie czarnego $\text{CuO}$ to rozkład termiczny samego $\text{Cu(OH)}_2$, świadczący o braku reakcji redukcji.'
    explanation: 'Związki polihydroksylowe (glicerol, glikole, monosacharydy, sacharoza) kompleksują jony $\text{Cu}^{2+}$ w temperaturze pokojowej, tworząc charakterystyczny szafirowy roztwór.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: 'Podsumowanie'
text: |
  - **Monosacharydy** to polihydroksyaldehydy (**aldozy**: D-glukoza, D-galaktoza, D-ryboza, 2-deoksy-D-ryboza) i polihydroksyketony (**ketozy**: D-fruktoza). Naturalne cukry należą do **szeregu D** (grupa $-\text{OH}$ przy najniższym węglu chiralnym po prawej w projekcji Fischera).
  - W roztworach wodnych cukry tworzą cykliczne półacetale/półketale (wzory **Hawortha**): przy przejściu Fischer $\rightarrow$ Haworth obowiązuje zasada **prawa w dół, lewa w górę**, $-\text{CH}_2\text{OH}$ w górę dla szeregu D, a anomeryczna grupa $-\text{OH}$ skierowana w dół daje **anomer $\alpha$**, zaś w górę – **anomer $\beta$**.
  - Równowaga $\alpha \rightleftharpoons \text{forma łańcuchowa} \rightleftharpoons \beta$ w wodzie wywołuje zjawisko **mutarotacji**.
  - **Próby charakterystyczne:** $\text{Cu(OH)}_2$ na zimno daje **szafirowy roztwór** (wiele grup $-\text{OH}$); próby **Trommera** ($\text{Cu}_2\text{O}\downarrow$) i **Tollensa** ($\text{Ag}\downarrow$) są dodatnie **zarówno dla glukozy, jak i dla fruktozy** (enolizacja fruktozy w zasadzie). Glukozę od fruktozy odróżnisz **wodą bromową** (odbarwia ją wyłącznie glukoza!).
```
