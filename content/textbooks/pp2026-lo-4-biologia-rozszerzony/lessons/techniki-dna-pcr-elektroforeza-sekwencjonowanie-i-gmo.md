---
title: PCR, elektroforeza, sekwencjonowanie DNA oraz organizmy transgeniczne i GMO
requirements: ["XV.4", "XV.5", "XV.6", "XV.7"]
minutes: 50
status: recenzja
goals:
  - 'opiszesz przebieg i cel metody PCR, elektroforezy żelowej DNA oraz sekwencjonowania DNA metodą Sangera,'
  - 'wyjaśnisz zastosowania technik molekularnych w kryminalistyce, medycynie sądowej i diagnostyce chorób,'
  - 'odróżnisz pojęcie GMO od organizmu transgenicznego oraz przedstawisz sposoby otrzymywania organizmów transgenicznych,'
  - 'ocenisz przykłady produktów GMO oraz rzeczywiste korzyści i potencjalne zagrożenia ich stosowania.'
keywords: [PCR, polimeraza Taq, startery, elektroforeza DNA, anoda, sekwencjonowanie Sangera, ddNTP, profil genetyczny, STR, ustalanie ojcostwa, GMO, organizm transgeniczny, Agrobacterium tumefaciens, mikroiniekcja]
---

## Od szpitalnego testu PCR i kryminalistyki po leki i rośliny GMO

Wymaz z gardła badany metodą PCR pozwala w kilka godzin wykryć wirusa, a pojedyncza kropla krwi z miejsca zdarzenia wystarcza laboratorium kryminalistycznemu do ustalenia profilu genetycznego. Pokrewne techniki molekularne umożliwiają też produkcję ludzkich leków przez bakterie oraz tworzenie roślin uprawnych odpornych na szkodniki.

Każda z omawianych metod rozwiązuje inne zadanie: powiela śladowe ilości DNA, rozdziela fragmenty według długości albo odczytuje dokładną kolejność nukleotydów. Zrozumienie tych technik i zasad powstawania GMO przygotowuje do analizy terapii genowej, klonowania oraz dylematów bioetycznych.

```recap
title: Zanim zaczniesz – odśwież replikację DNA, narzędzia inżynierii i denaturację enzymów
prompt: Rozwiń karty, aby przypomnieć sobie rolę starterów, budowę szkieletu DNA, funkcje plazmidów oraz wpływ temperatury na enzymy.
tabs:
  - label: Polimeraza DNA i startery
    text: 'Polimeraza DNA nie zaczyna syntezy od zera – wymaga krótkiego startera z wolną grupą $3''\text{-OH}$ i wydłuża nową nić wyłącznie w kierunku $5'' \to 3''$.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/organizacja-chromatyny-i-mechanizm-replikacji-dna
    linkLabel: 'Wróć do lekcji o replikacji DNA'
  - label: Budowa podwójnej helisy DNA
    text: 'Szkielet nici DNA tworzą naprzemiennie ułożone reszty deoksyrybozy i ujemnie naładowane reszty fosforanowe, a obie nici łączą się wiązaniami wodorowymi.'
    link: /lekcja/pp2025-sp-8-biologia/dna-instrukcja-zycia
    linkLabel: 'Wróć do podstaw budowy DNA'
  - label: Narzędzia inżynierii genetycznej
    text: 'Enzymy restrykcyjne tną DNA w miejscach palindromowych, ligaza DNA scala odcinki, a plazmidy przenoszą rekombinowane geny do bakterii.'
    link: /lekcja/pp2026-lo-4-biologia-rozszerzony/biotechnologia-tradycyjna-i-narzedzia-inzynierii-genetycznej
    linkLabel: 'Wróć do lekcji o narzędziach inżynierii'
  - label: Wrażliwość enzymów na temperaturę
    text: 'Większość białek enzymatycznych człowieka traci aktywność (denaturuje) powyżej ok. 45–50 °C. Dlatego w wysokich temperaturach PCR potrzebny jest enzym bakterii termofilnych.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/enzymy-kataliza-inhibicja-i-czynniki-fizykochemiczne
    linkLabel: 'Wróć do lekcji o enzymach'
```

## Metoda PCR – wykładnicze powielanie DNA

**PCR (łańcuchowa reakcja polimerazy)** to laboratoryjna technika wykładniczego powielania jednego wybranego odcinka DNA w probówce, a nie odczyt jego sekwencji ani modyfikacja żywego organizmu. Reakcję prowadzi się w termocyklerze, który cyklicznie zmienia temperaturę.

Do probówki reakcyjnej trafiają cztery główne składniki:

1. **Matrycowy DNA** zawierający odcinek przeznaczony do powielenia.
2. **Dwa swoiste startery DNA (primery)** – krótkie, jednoniciowe odcinki DNA wyznaczające granice kopiowanego fragmentu (nie są białkowymi enzymami, lecz krótkimi fragmentami kwasu nukleinowego).
3. **Wolne deoksyrybonukleotydy (dNTP)** – monomery potrzebne do budowy nowych nici.
4. **Termostabilna polimeraza DNA** (najczęściej **polimeraza *Taq*** wyizolowana z bakterii gorących źródeł *Thermus aquaticus*), która nie ulega denaturacji w wysokiej temperaturze $95^\circ\text{C}$.

```steps
title: Trzy etapy jednego cyklu PCR
steps:
  - icon: 🔥
    title: 1. Denaturacja (ok. 94–95 °C)
    text: 'Wysoka temperatura rozrywa wiązania wodorowe między nićmi DNA. Podwójna helisa rozdziela się na dwie pojedyncze nici matrycowe (bez użycia helikazy).'
  - icon: 🧲
    title: 2. Przyłączanie starterów / hybrydyzacja (ok. 50–65 °C)
    text: 'Obniżenie temperatury pozwala starterom połączyć się wiązaniami wodorowymi z dokładnie komplementarnymi miejscami na końcach wybranego fragmentu DNA.'
  - icon: 🏗️
    title: 3. Wydłużanie / elongacja (ok. 72 °C)
    text: 'W temperaturze optymalnej dla polimerazy *Taq* enzym dobudowuje deoksyrybonukleotydy od końców $3''$ starterów. Liczba kopii wybranego odcinka podwaja się.'
done: Przebieg cyklu PCR jest jasny
```

```derivation
title: 'Obliczanie liczby kopii DNA po k cyklach reakcji PCR'
intro: 'W każdym pełnym cyklu PCR każda cząsteczka docelowego odcinka DNA ulega podwojeniu. Zobacz, jak szybko rośnie liczba kopii według wzoru $N_k = N_0 \cdot 2^k$.'
parts:
  - label: 'a) Liczba kopii z 1 cząsteczki po 10 cyklach'
    task: 'N_0 = 1, \quad k = 10'
    idea: 'Po każdym kolejnym cyklu mnożymy aktualną liczbę cząsteczek przez 2.'
    steps:
      - eq: 'N_k = N_0 \cdot 2^k'
        op: 'Podstaw $N_0 = 1$ oraz $k = 10$'
        why: 'Wykładnik $k$ oznacza liczbę zakończonych cykli amplifikacji.'
      - eq: 'N_{10} = 1 \cdot 2^{10} = 1024'
        note: 'Już po 10 cyklach pojedynczy odcinek daje ponad tysiąc kopii.'
    final: '1024 \text{ kopie DNA}'
  - label: 'b) Liczba kopii z 5 cząsteczek po 20 cyklach'
    task: 'N_0 = 5, \quad k = 20'
    idea: 'Wykorzystujemy fakt, że $2^{20} = (2^{10})^2 = 1024^2 = 1\,048\,576$.'
    steps:
      - eq: 'N_{20} = 5 \cdot 2^{20}'
        op: 'Podstaw wartość $2^{20}$'
        why: 'Każda z 5 wyjściowych cząsteczek powiela się równolegle i niezależnie.'
      - eq: 'N_{20} = 5 \cdot 1\,048\,576 = 5\,242\,880'
        note: 'Zaledwie po 20 cyklach powstaje ponad 5 milionów kopii (a po 30 cyklach miliardy).'
    final: '5\,242\,880 \text{ kopii DNA}'
result: 'Wykładniczy wzrost ($2^k$) sprawia, że PCR pozwala wykryć nawet śladowe ilości DNA wirusa albo jedną komórkę ze śladu kryminalistycznego.'
```

## Elektroforeza DNA i sekwencjonowanie metodą Sangera

Po pocięciu DNA enzymem restrykcyjnym lub powieleniu odcinków w PCR trzeba ustalić długość uzyskanych fragmentów. Służy do tego **elektroforeza żelowa DNA** – metoda rozdziału ujemnie naładowanych odcinków DNA w porowatym żelu wyłącznie według ich długości, a nie według sekwencji zasad.

Próbki DNA umieszcza się w studzienkach porowatego żelu (na przykład agarozowego) i włącza napięcie elektryczne, pod którego wpływem cząsteczki DNA migrują przez sieć porów.

```callout
kind: uwaga
title: W którą stronę wędruje DNA w elektroforezie i które odcinki są szybsze?
text: 'Szkielet DNA zawiera ujemnie naładowane reszty fosforanowe, dlatego **DNA ma ładunek ujemny i ZAWSZE wędruje od katody (−) w stronę anody (+)**. **Krótsze fragmenty** napotykają mniejszy opór żelu, więc przemieszczają się **szybciej i dalej** w stronę anody (+) niż fragmenty długie.'
```

Po wybarwieniu żelu widać układ świecących pasm zwanych **prążkami**. Porównując ich położenie z sąsiednią ścieżką **markera wielkości (drabinki DNA)** o znanych długościach, badacz określa dokładną długość każdego fragmentu w parach zasad (pz).

Aby poznać dokładną kolejność nukleotydów A, T, G i C (a nie tylko długość odcinka), stosuje się **sekwencjonowanie DNA metodą Sangera** (metodę terminacji łańcucha). Do probówki trafia jednoniciowa matryca DNA, starter, polimeraza DNA, zwykłe deoksyrybonukleotydy (dNTP) oraz niewielka domieszka zmodyfikowanych **dideoksyrybonukleotydów (ddNTP)** znakowanych czterema barwnikami fluorescencyjnymi (osobny kolor dla A, T, G i C).

Dideoksyrybonukleotydy (ddNTP) **nie mają grupy hydroksylowej $\text{-OH}$ przy trzecim atomie węgla ($3'$)**. Gdy polimeraza przypadkowo wstawi ddNTP do nowej nici, synteza natychmiast się urywa. W probówce powstaje komplet fragmentów kończących się na każdej kolejnej pozycji badanego odcinka. Elektroforeza układa je od najkrótszego do najdłuższego, a laser odczytuje barwy kolejnych końców ddNTP, wypisując gotową sekwencję DNA.

```scene
model: biologia/bioinformatyka
title: Odczytane sekwencje DNA w diagnostyce i epidemiologii
caption: 'Po zsekwencjonowaniu DNA programy bioinformatyczne porównują odczytany ciąg liter ze wzorcem. Sprawdź śledzenie nowych wariantów wirusa (mutacje narastające w kolejnych miesiącach) oraz diagnostykę mutacji u pacjenta.'
height: 490
start: steps
params: { widok: sekwencje, przyklad: wirus, porownaj: false }
steps:
  - title: Próbki wirusa pobrane w kolejnych miesiącach
    text: 'Po powieleniu metodą RT-PCR i zsekwencjonowaniu materiału genetycznego wirusa zestawiamy odczyty z kolejnych miesięcy względem próbki wyjściowej ze stycznia.'
    state: { widok: sekwencje, przyklad: wirus, porownaj: false }
    focus: wzorzec
  - title: Śledzenie narastających mutacji (nowy wariant)
    text: 'Porównanie pokazuje, jak mutacje się dziedziczą i kumulują: w marcu pojawia się 1 zmiana, w maju 2, a w lipcu już 3. Tak epidemiolodzy wykrywają nowe warianty patogenów.'
    state: { widok: sekwencje, przyklad: wirus, porownaj: true }
    focus: roznice
  - title: Skala ludzkiego genomu a praca komputerów
    text: 'Ludzki genom liczy ponad 3 miliardy par zasad. Odczytanie go ręcznie z tempem 1 litery na sekundę trwałoby ok. 95 lat – dlatego sekwencjonowanie zawsze łączy się z analizą komputerową.'
    state: { widok: sekwencje, przyklad: pacjent, porownaj: true }
    focus: skala
parts:
  - id: wzorzec
    name: Sekwencja referencyjna
    text: 'Wzorzec genu lub próbka wyjściowa służąca jako punkt odniesienia.'
  - id: porownywane
    name: Sekwencje badane
    text: 'Odczyty uzyskane w wyniku sekwencjonowania DNA próbek pacjentów lub patogenów.'
  - id: roznice
    name: Zestawienie różnic
    text: 'Liczba pozycji odbiegających od wzorca wskazująca obecność mutacji.'
  - id: wynik
    name: Wniosek diagnostyczny
    text: 'Interpretacja wyniku porównania dla medycyny lub epidemiologii.'
controls:
  - id: przyklad
    label: Przykład analizy
    type: choice
    value: wirus
    options:
      - { value: wirus, label: 'Warianty wirusa' }
      - { value: pacjent, label: 'Mutacja w genie pacjenta' }
      - { value: edna, label: 'Gatunki z próbki wody' }
  - id: porownaj
    label: Porównaj sekwencje
    type: toggle
    value: false
```

## Zastosowania w kryminalistyce, medycynie sądowej i diagnostyce

Połączenie PCR, elektroforezy oraz sekwencjonowania zrewolucjonizowało pracę laboratoriów sądowych i szpitalnych:

- **Kryminalistyka (profil genetyczny / odcisk palca DNA):** naukowcy powielają metodą PCR wybrane niekodujące odcinki DNA zwane **STR** (krótkie powtórzenia tandemowe), które służą wyłącznie do identyfikacji osób, a nie do wykrywania genów chorób. Liczba powtórzeń STR różni się między ludźmi (poza bliźniętami jednojajowymi), tworząc na żelu unikatowy układ prążków.
- **Medycyna sądowa (identyfikacja ofiar i ustalanie ojcostwa):** profil genetyczny umożliwia identyfikację zwłok po katastrofach oraz pewne ustalanie pokrewieństwa. Dziecko dziedziczy połowę chromosomów od matki i połowę od ojca, więc **każdy prążek dziecka nieobecny u matki musi występować w profilu biologicznego ojca**.
- **Diagnostyka chorób:** testy PCR i RT-PCR błyskawicznie wykrywają materiał genetyczny patogenów (na przykład wirusów SARS-CoV-2, HIV, HCV, bakterii *Borrelia* czy prątków gruźlicy). Sekwencjonowanie i analiza restrykcyjna wykrywają nosicielstwo mutacji chorób dziedzicznych (np. mukowiscydozy) oraz predyspozycje do nowotworów (np. mutacje w genach *BRCA1* i *BRCA2*).

```reveal
title: 'Zadanie maturalne: analiza żelu elektroforetycznego w ustalaniu ojcostwa'
prompt: 'Na żelu elektroforetycznym dla odcinka STR uzyskano następujące długości prążków (w parach zasad). Matka ma prążki 240 pz i 180 pz, a dziecko 240 pz i 150 pz. Mężczyzna 1 ma prążki 220 pz i 180 pz, a Mężczyzna 2 ma 210 pz i 150 pz. Który prążek wędrował w żelu najbliżej anody (+) oraz który z mężczyzn może być biologicznym ojcem dziecka? Uzasadnij odpowiedź.'
hint: 'Najbliżej anody (+) leży zawsze najkrótszy fragment DNA. Dziecko musi otrzymać jeden allel od matki, a drugi od ojca.'
answer: '1. Najbliżej anody (+) znajduje się najkrótszy fragment, czyli prążek o długości **150 pz** (krótsze odcinki ujemnie naładowanego DNA migrują przez pory żelu najszybciej). 2. Biologicznym ojcem może być **Mężczyzna 2**. Dziecko ma prążki 240 pz (odziedziczony po matce) oraz 150 pz, którego matka nie posiada – ten drugi allel musi więc pochodzić od ojca. Spośród badanych mężczyzn prążek 150 pz występuje wyłącznie u Mężczyzny 2.'
```

```scene
model: biologia/czytanie-pasm
title: Czy potrafisz wykluczyć jeden z profili?
experiment: Wróć do profili bez linii pomocniczych. Zasłoń środkowe pasma. Czy pozostałe dwa wystarczą do wykluczenia A?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    label: Widok
    type: choice
    options:
      - label: Ślad
        value: 0
      - label: Profile
        value: 1
      - label: Sprawdzenie
        value: 2
    value: 0
steps:
  - title: Trzy wysokości
    text: To umowny obraz trzech pasm dla fikcyjnej próbki z jednego źródła. Zapamiętaj ich położenie. Za chwilę obok zobaczysz dwa profile porównawcze.
    state:
      wartosc: 0
  - title: Podejmij decyzję
    text: Spójrz kolejno na górne, środkowe i dolne pasma. Czy są na tych samych wysokościach? Wskaż literę profilu, który możesz wykluczyć, zanim odsłonisz linie.
    state:
      wartosc: 1
  - title: Sprawdź różnicę
    text: Przy założeniu poprawnego pomiaru różnica w środkowym paśmie wyklucza A. Profil B pasuje w badanym zakresie. Tylko trzy pasma to za mało, żeby potwierdzić tożsamość.
    state:
      wartosc: 2
```

## GMO a organizm transgeniczny – jak powstają i jak je oceniać?

W mediach pojęcia GMO i organizmu transgenicznego często miesza się ze sobą, lecz w biologii mają one precyzyjną relację.

```callout
kind: definicja
title: GMO a organizm transgeniczny
text: '**GMO (organizm zmodyfikowany genetycznie)** to każdy organizm, którego genom celowo zmieniono metodami inżynierii genetycznej (na przykład wyciszono lub zmieniono własny gen albo wprowadzono obcy gen). **Organizm transgeniczny** to węższa kategoria GMO – zawiera **transgen**, czyli obcy gen przeniesiony z **innego gatunku**. Każdy organizm transgeniczny jest GMO, ale nie każde GMO jest organizmem transgenicznym.'
```

Sposób wprowadzenia obcego genu zależy od rodzaju organizmu:

- **Bakterie:** wprowadzanie rekombinowanego plazmidu przez **transformację** (szok cieplny lub impuls elektryczny – elektroporacja) albo za pośrednictwem bakteriofagów (**transdukcja**).
- **Rośliny:** wykorzystanie naturalnej zdolności bakterii glebowej ***Agrobacterium tumefaciens*** (której zmodyfikowany plazmid Ti wbudowuje pożądany gen w genom komórki roślinnej) albo **działo genowe** (wstrzeliwanie mikroskopijnych kuleczek złota lub wolframu pokrytych DNA).
- **Zwierzęta:** **mikroiniekcja** (wstrzyknięcie roztworu DNA cienką mikroigłą prosto do jądra zapłodnionej komórki jajowej) lub użycie zmodyfikowanych, bezpiecznych **wektorów wirusowych**.

Przykłady zastosowań GMO obejmują cztery główne dziedziny:

- **Medycyna:** ludzka insulina wytwarzana przez transgeniczne bakterie *E. coli* i drożdże, ludzki hormon wzrostu, czynniki krzepnięcia krwi, szczepionki rekombinowane (np. przeciw WZW typu B).
- **Rolnictwo:** kukurydza Bt wytwarzająca białko z bakterii *Bacillus thuringiensis* szkodliwe wyłącznie dla larw wybranych szkodników (mniejsze zużycie oprysków), soja odporna na herbicydy, „złoty ryż” produkujący prowitaminę A (beta-karoten).
- **Przemysł:** enzymy do detergentów działające w niskiej temperaturze (oszczędność energii) oraz mikrobiologiczna chymozyna (podpuszczka) do produkcji serów bez pozyskiwania jej z żołądków cieląt.
- **Badania naukowe:** transgeniczne myszy służące jako modele ludzkich chorób oraz komórki znakowane białkiem zielonej fluorescencji (GFP).

| Potencjalne korzyści stosowania GMO | Potencjalne zagrożenia i wyzwania |
| --- | --- |
| Tańsze, czyste i bezpieczniejsze leki (np. ludzka insulina bez ryzyka reakcji na białka zwierzęce) | Ryzyko niekontrolowanego przepływu transgenów przez pyłek na dzikie gatunki pokrewne („superchwasty”) |
| Ograniczenie stosowania chemicznych insektycydów (np. kukurydza Bt) i mniejsze straty plonów | Możliwość uodpornienia się szkodników i chwastów na stosowane białka lub herbicydy |
| Wzbogacanie żywności w witaminy i poprawa odporności roślin na suszę lub zasolenie | Ryzyko spadku bioróżnorodności (wypieranie tradycyjnych odmian lokalnych przez monokultury) |
| Zastępowanie zasobów zwierzęcych produkcją mikrobiologiczną (np. chymozyna w mleczarstwie) | Kwestie ekonomiczne (patenty na nasiona uzależniające rolników od koncernów) oraz konieczność badań pod kątem alergenności |

## Sprawdź się

```quiz
title: PCR, elektroforeza, sekwencjonowanie i GMO
questions:
  - question: 'Dlaczego w reakcji PCR wykorzystuje się polimerazę DNA z bakterii *Thermus aquaticus* (polimerazę *Taq*) zamiast zwykłej ludzkiej polimerazy DNA?'
    options:
      - text: 'Ponieważ polimeraza *Taq* jest termostabilna i nie ulega denaturacji w wysokiej temperaturze etapu denaturacji DNA (ok. 95 °C).'
        correct: true
      - text: 'Ponieważ polimeraza *Taq* nie potrzebuje starterów ani wolnych nukleotydów.'
        feedback: 'Polimeraza *Taq* jak każda polimeraza DNA wymaga zarówno starterów, jak i wolnych deoksyrybonukleotydów (dNTP).'
      - text: 'Ponieważ ludzka polimeraza DNA potrafi syntetyzować wyłącznie RNA.'
        feedback: 'Ludzka polimeraza DNA syntetyzuje DNA, lecz uległaby nieodwracalnej denaturacji już w pierwszym cyklu ogrzewania do 95 °C.'
    explanation: 'Każdy cykl PCR wymaga ogrzania próbki do ok. 95 °C w celu rozdzielenia nici DNA. Tylko termostabilna polimeraza wytrzymuje takie ogrzewanie bez utraty aktywności.'
  - question: 'Podczas elektroforezy żelowej w studzience startowej umieszczono mieszaninę trzech fragmentów DNA o długościach: 200 pz, 800 pz oraz 1500 pz. W którym kierunku przemieszczą się te fragmenty i który dotrze najdalej?'
    options:
      - text: 'Wszystkie powędrują w stronę anody (+), a najdalej dotrze najkrótszy fragment 200 pz.'
        correct: true
      - text: 'Wszystkie powędrują w stronę katody (−), a najdalej dotrze fragment 1500 pz.'
        feedback: 'DNA ma ładunek ujemny, więc migruje do elektrody dodatniej (anody +), a długie odcinki są silniej hamowane przez pory żelu.'
      - text: 'Wszystkie powędrują w stronę anody (+), a najdalej dotrze najdłuższy fragment 1500 pz, bo ma największy ładunek.'
        feedback: 'Mimo większej liczby reszt fosforanowych stosunek ładunku do masy DNA jest stały, a decydującym czynnikiem w żelu jest opór stawiany dłuższym niciom – szybciej biegną krótkie odcinki.'
    explanation: 'Ujemnie naładowane cząsteczki DNA migrują ku anodzie (+), a porowaty żel działa jak sito: najkrótsze fragmenty (200 pz) poruszają się najszybciej.'
  - question: 'Jaką rolę pełnią znakowane dideoksyrybonukleotydy (ddNTP) w sekwencjonowaniu DNA metodą Sangera?'
    options:
      - text: 'Zatrzymują dalsze wydłużanie nici DNA w miejscu swojego wbudowania (z powodu braku grupy $3''\text{-OH}$) i znakują końcową zasadę kolorem.'
        correct: true
      - text: 'Rozcinają podwójną helisę DNA w miejscach palindromowych.'
        feedback: 'Tym zajmują się enzymy restrykcyjne, a nie ddNTP.'
      - text: 'Przyspieszają denaturację DNA bez podnoszenia temperatury.'
        feedback: 'ddNTP nie denaturują DNA, lecz służą jako terminatory syntezy nici.'
    explanation: 'Brak grupy hydroksylowej przy węglu $3''$ w ddNTP uniemożliwia utworzenie kolejnego wiązania fosfodiestrowego, dzięki czemu powstają fragmenty kończące się na każdej pozycji sekwencji.'
  - question: 'Które zdanie najprecyzyjniej opisuje zależność między pojęciami „organizm transgeniczny” i „GMO”?'
    options:
      - text: 'Każdy organizm transgeniczny jest GMO, ale nie każde GMO jest organizmem transgenicznym.'
        correct: true
      - text: 'Każde GMO jest organizmem transgenicznym, ponieważ każda modyfikacja wymaga obcego genu z innego gatunku.'
        feedback: 'GMO może powstać także przez wyciszenie lub zmianę własnego genu bez wprowadzania DNA z innego gatunku.'
      - text: 'Organizmy transgeniczne powstają wyłącznie metodami biotechnologii tradycyjnej.'
        feedback: 'Przeniesienie genu między niespokrewnionymi gatunkami wymaga narzędzi inżynierii genetycznej (biotechnologii molekularnej).'
    explanation: 'Organizm transgeniczny to podzbiór GMO zawierający obcy gen (transgen) pochodzący od innego gatunku.'
```

## Podsumowanie

- **PCR** powiela wybrany odcinek DNA w cyklach (denaturacja → przyłączanie starterów → elongacja z termostabilną polimerazą *Taq*), dając wykładniczy przyrost $N_k = N_0 \cdot 2^k$.
- **Elektroforeza żelowa** rozdziela ujemnie naładowane fragmenty DNA w kierunku anody (+) według długości (krótsze biegną dalej), a **sekwencjonowanie Sangera** wykorzystuje znakowane terminatory ddNTP do odczytu kolejności liter.
- **Zastosowania diagnostyczne i sądowe:** analiza odcinków STR pozwala tworzyć profile genetyczne w kryminalistyce i ustalaniu ojcostwa, a testy PCR i sekwencjonowanie wykrywają patogeny oraz mutacje chorobotwórcze.
- **GMO i organizmy transgeniczne:** organizm transgeniczny to GMO z genem obcego gatunku wprowadzanym przez plazmidy, *Agrobacterium*, działo genowe lub mikroiniekcję. Ocena GMO wymaga bilansu realnych korzyści (leki, mniejsze opryski) i ryzyk (przepływ genów, monokultury, patenty).
