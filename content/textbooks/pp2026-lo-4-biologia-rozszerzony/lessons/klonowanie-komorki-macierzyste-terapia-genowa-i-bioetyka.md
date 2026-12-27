---
title: Klonowanie, komórki macierzyste, terapia genowa i dylematy bioetyczne
requirements: ["XV.8", "XV.9", "XV.10", "XV.11", "XV.12", "XV.13"]
minutes: 50
status: recenzja
goals:
  - 'porównasz dwie metody klonowania organizmów (transfer jąder komórkowych i rozdział blastomerów) oraz wskażesz ich zastosowania,'
  - 'sklasyfikujesz rodzaje komórek macierzystych, sposoby ich pozyskiwania oraz aktualne i badane zastosowania w medycynie,'
  - 'określisz sytuacje, w których zasadne jest poradnictwo genetyczne, oraz wyjaśnisz ogólną zasadę działania terapii genowej,'
  - 'sformułujesz wyważone, oparte na wiedzy biologicznej argumenty dotyczące szans, zagrożeń i dylematów bioetycznych inżynierii genetycznej.'
keywords: [klonowanie, transfer jądra komórkowego, SCNT, owca Dolly, rozdział blastomerów, komórki macierzyste, totipotencja, pluripotencja, iPSC, poradnictwo genetyczne, terapia genowa, ex vivo, in vivo, bioetyka]
---

## Medycyna regeneracyjna, naprawa genów i granice odpowiedzialności

Przeszczepy komórek szpiku ratują dziś życie chorym na białaczkę, hodowane w laboratoriach płaty naskórka pomagają leczyć rozległe oparzenia, a terapia genowa hamuje rdzeniowy zanik mięśni u niemowląt. Jednocześnie rodziny obciążone chorobami dziedzicznymi coraz częściej korzystają z poradnictwa genetycznego i diagnostyki nosicielstwa.

Klonowanie zwierząt, komórki macierzyste i naprawa wadliwych genów łączą realny potencjał leczniczy z poważnymi pytaniami o bezpieczeństwo oraz granice ingerencji w człowieka. Zrozumienie biologicznych mechanizmów tych metod pozwala oceniać postępy biomedycyny i budować rzeczowe argumenty w zadaniach problemowych oraz debatach bioetycznych.

```recap
title: Zanim zaczniesz – odśwież mitozę, mtDNA oraz podłoże chorób genetycznych
prompt: Rozwiń karty, aby przypomnieć sobie identyczność DNA jądrowego komórek ciała, matczyne dziedziczenie mtDNA oraz przyczyny chorób genetycznych.
tabs:
  - label: Mitoza i identyczność DNA komórek ciała
    text: 'Wszystkie komórki somatyczne organizmu powstały z jednej zygoty przez podziały mitotyczne. Mają więc ten sam zestaw genów jądrowych, a różnią się tylko tym, które geny są w nich włączone.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/cykl-komorkowy-mitoza-i-apoptoza
    linkLabel: 'Wróć do lekcji o mitozie'
  - label: Dziedziczenie mitochondrialne (mtDNA)
    text: 'Mitochondria zygoty pochodzą z cytoplazmy komórki jajowej, dlatego mtDNA dziedziczy się w linii matczynej. Ta zasada wyjaśnia pochodzenie mtDNA u zwierząt sklonowanych metodą SCNT.'
    link: /lekcja/pp2026-lo-4-biologia-rozszerzony/teoria-morgana-sprzezenie-genow-plec-i-rodowody
    linkLabel: 'Wróć do lekcji o dziedziczeniu pozajądrowym'
  - label: Choroby genetyczne i nondysjunkcja
    text: 'Choroby dziedziczne wynikają z mutacji pojedynczych genów (np. mukowiscydoza) lub aberracji liczbowych po nondysjunkcji (np. zespół Downa). Wykrywanie ryzyka wspiera poradnictwo genetyczne.'
    link: /lekcja/pp2026-lo-4-biologia-rozszerzony/zmiennosc-mutacje-aberracje-choroby-genetyczne-i-nowotwory
    linkLabel: 'Wróć do lekcji o chorobach genetycznych'
  - label: Informacja genetyczna w DNA
    text: 'DNA jądrowe decyduje o ogromnej większości cech organizmu, a dodatkową, niewielką porcję DNA zawierają mitochondria znajdujące się w cytoplazmie komórki jajowej.'
    link: /lekcja/pp2025-sp-8-biologia/dna-instrukcja-zycia
    linkLabel: 'Wróć do podstaw o DNA'
```

## Klonowanie organizmów – dwie metody i ich zastosowania

**Klonowanie** to proces uzyskiwania komórek lub całych organizmów (**klonów**) o takim samym DNA jądrowym jak osobnik wyjściowy. Klon nie jest jednak wierną kopią pamięci, osobowości ani doświadczeń dawcy, a w metodzie transferu jądra różni się od dawcy także DNA mitochondrialnym. W przyrodzie naturalnymi klonami są bliźnięta jednojajowe oraz rośliny rozmnażane wegetatywnie (np. z rozłogów lub sadzonek).

W biotechnologii zwierząt stosuje się dwie główne metody sztucznego klonowania organizmów.

```steps
title: Dwie metody klonowania ssaków
steps:
  - icon: ✂️
    title: 1. Metoda rozdziału komórek wczesnego zarodka (blastomerów)
    text: 'Wczesny zarodek (złożony z kilku niezróżnicowanych, totipotencjalnych blastomerów) dzieli się mechanicznie na pojedyncze komórki lub mniejsze grupy. Z każdego fragmentu po wszczepieniu matce zastępczej rozwija się osobnik będący genetycznym bliźniakiem pozostałych.'
  - icon: 🐑
    title: 2. Metoda transferu jąder komórek somatycznych (SCNT – metoda owcy Dolly)
    text: 'Z komórki jajowej biorczyni usuwa się jądro (enukleacja), a na jego miejsce wprowadza diploidalne jądro komórki somatycznej (np. z gruczołu mlekowego) dorosłego dawcy. Impuls elektryczny uruchamia podziały, a powstały zarodek wszczepia się matce zastępczej.'
done: Obie metody klonowania są jasne
```

```callout
kind: uwaga
title: Ważny szczegół biologiczny w metodzie transferu jądra (SCNT)
text: 'Zwierzę sklonowane metodą transferu jądra nie jest w $100\%$ kopią genetyczną dawcy jądra! Jego **DNA jądrowe** pochodzi wyłącznie od dawcy komórki somatycznej, natomiast **DNA mitochondrialne (mtDNA)** pochodzi z cytoplazmy pozbawionej jądra komórki jajowej biorczyni.'
```

Rozróżniamy także dwa cele klonowania. **Klonowanie reprodukcyjne** prowadzi do narodzin całego nowego osobnika. Stosuje się je w hodowli cennych zwierząt, w tym zwierząt transgenicznych wytwarzających leki w mleku, oraz w ratowaniu ginących gatunków; u ludzi jest ono zakazane prawnie i etycznie.

**Klonowanie terapeutyczne** zatrzymuje się na etapie wczesnego zarodka, aby pozyskać komórki macierzyste zgodne genetycznie z pacjentem. Metoda ta również budzi poważne spory etyczne.

## Komórki macierzyste – rodzaje, źródła i medycyna regeneracyjna

Dojrzała komórka nerwowa ani mięśniowa nie potrafi zamienić się w inny typ tkanki. Zdolność tę zachowują **komórki macierzyste** – niewyspecjalizowane komórki zdolne zarówno do **wielokrotnych podziałów (samoodnawiania)**, jak i do **różnicowania się** w komórki wyspecjalizowane (nie pełnią jeszcze jednej stałej funkcji tkankowej).

Ze względu na zakres możliwości różnicowania dzielimy komórki macierzyste na cztery grupy, z kluczową różnicą między **totipotencjalnością** a **pluripotencjalnością**:

- **Totipotencjalne:** zygota i pierwsze blastomery zarodka – pojedyncza komórka może utworzyć **cały organizm** wraz z błonami płodowymi i łożyskiem.
- **Pluripotencjalne:** zarodkowe komórki macierzyste (z węzła zarodkowego blastocysty) oraz **iPSC** (indukowane pluripotencjalne komórki macierzyste) – dają niemal każdy typ komórek ciała, lecz **nie** potrafią utworzyć łożyska ani rozwinąć się samodzielnie w cały organizm.
- **Multipotencjalne:** dorosłe komórki macierzyste, na przykład krwiotwórcze ze szpiku kostnego lub krwi pępowinowej – dają kilka pokrewnych typów komórek jednej tkanki (erytrocyty, leukocyty, płytki krwi).
- **Unipotencjalne:** komórki macierzyste dające tylko jeden rodzaj wyspecjalizowanych komórek (na przykład komórki warstwy podstawnej naskórka).

Przełomem omijającym niszczenie zarodków stało się odkrycie **indukowanych pluripotencjalnych komórek macierzystych (iPSC)**. Naukowcy pobierają zwykłą komórkę skóry dorosłego pacjenta i za pomocą kilku białkowych czynników transkrypcyjnych „cofają” ją do stanu pluripotencjalnego. Ponieważ komórki iPSC mają własne DNA pacjenta, po przeszczepie nie wywołują ostrej reakcji odrzucenia przez układ odpornościowy.

```scene
model: biologia/komorki-macierzyste-rozwoj
title: Potencjał różnicowania komórek macierzystych i zastosowania medyczne
caption: 'Porównaj możliwości komórek zarodkowych, dorosłych (szpik, skóra) oraz przeprogramowanych komórek iPSC. Włącz opcję „Pokaż choroby”, aby oddzielić terapie już stosowane w szpitalach od terapii będących dopiero w badaniach klinicznych.'
height: 500
start: steps
params: { zrodlo: zarodkowa, cel: neuron, zastosowania: false }
steps:
  - title: Pluripotencjalna komórka zarodkowa
    text: 'Komórki macierzyste pobrane z wczesnego zarodka potrafią zróżnicować się w komórki krwi, naskórka, neurony, kardiomiocyty i komórki beta trzustki. Ich pozyskiwanie budzi jednak poważne spory etyczne.'
    state: { zrodlo: zarodkowa, cel: neuron, zastosowania: false }
    focus: komorka-macierzysta
  - title: Ograniczenia dorosłych komórek macierzystych szpiku
    text: 'Dorosłe komórki macierzyste szpiku kostnego są multipotencjalne: odtwarzają wyłącznie komórki krwi, ale nie zamienią się samoistnie w komórkę nerwową.'
    state: { zrodlo: dorosla, cel: neuron, zastosowania: false }
    focus: wynik
  - title: Przełom iPSC – własne komórki pacjenta
    text: 'Przeprogramowana komórka skóry pacjenta (iPSC) odzyskuje pluripotencję jak komórka zarodkowa, a jednocześnie niesie własne DNA pacjenta i nie wymaga pozyskiwania zarodków.'
    state: { zrodlo: ipsc, cel: beta, zastosowania: false }
    focus: zrodlo
  - title: Terapie szpitalne a badania kliniczne
    text: 'Przeszczepy komórek szpiku (białaczki) i hodowle naskórka (oparzenia) są już rutyną w szpitalach (kolor miętowy). Regeneracja serca, trzustki i układu nerwowego pozostaje w fazie badań klinicznych (kolor żółty).'
    state: { zrodlo: ipsc, cel: kardiomiocyt, zastosowania: true }
    focus: kardiomiocyt
parts:
  - id: zrodlo
    name: Źródło komórek macierzystych
    text: 'Miejsce pochodzenia komórki: wczesny zarodek, szpik kostny, skóra lub przeprogramowana komórka pacjenta.'
  - id: komorka-macierzysta
    name: Komórka macierzysta
    text: 'Niewyspecjalizowana komórka zdolna do podziałów i różnicowania; sama zostaje na miejscu, a różnicuje się komórka potomna.'
  - id: komorki-krwi
    name: Komórki krwi
    text: 'Erytrocyty, leukocyty i płytki krwi odtwarzane po przeszczepach szpiku w leczeniu białaczek.'
  - id: naskorek
    name: Komórka naskórka
    text: 'Wykorzystywana w hodowlach płatów skóry do leczenia rozległych oparzeń.'
  - id: neuron
    name: Komórka nerwowa
    text: 'Cel badań klinicznych nad leczeniem choroby Parkinsona oraz urazów rdzenia kręgowego.'
  - id: kardiomiocyt
    name: Kardiomiocyt
    text: 'Komórka mięśnia sercowego badana pod kątem naprawy serca po zawale.'
  - id: komorka-beta
    name: Komórka beta trzustki
    text: 'Komórka wydzielająca insulinę – cel prac nad leczeniem cukrzycy typu 1.'
  - id: wynik
    name: Wynik różnicowania
    text: 'Informacja, czy wybrane źródło komórek macierzystych potrafi utworzyć wskazany typ tkanki.'
controls:
  - id: zrodlo
    label: Źródło komórek
    type: choice
    value: zarodkowa
    options:
      - { value: zarodkowa, label: 'Zarodkowa (pluripotencjalna)' }
      - { value: dorosla, label: 'Dorosła ze szpiku' }
      - { value: skora, label: 'Dorosła ze skóry' }
      - { value: ipsc, label: 'iPSC (przeprogramowana)' }
  - id: cel
    label: Komórka docelowa
    type: choice
    value: neuron
    options:
      - { value: krew, label: 'Komórki krwi' }
      - { value: naskorek, label: 'Naskórek' }
      - { value: neuron, label: 'Neuron' }
      - { value: kardiomiocyt, label: 'Kardiomiocyt' }
      - { value: beta, label: 'Komórka beta trzustki' }
  - id: zastosowania
    label: Pokaż choroby i stan badań
    type: toggle
    value: false
```

```scene
model: biologia/drzewo-roznicowania
title: Co oznacza utrata możliwości różnicowania?
experiment: Policz wyróżnione zakończenia drzewa. Ile spośród pokazanych losów jest jeszcze dostępnych?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    type: choice
    label: Komórka
    value: 0
    options:
      - label: Początek
        value: 0
      - label: Linia
        value: 1
      - label: Specjalizacja
        value: 2
steps:
  - title: Wiele dróg
    text: Schemat pokazuje wybrane losy komórki. Na początku możliwe są wszystkie cztery. Kropka wskazuje miejsce, z którego patrzysz.
    state:
      wartosc: 0
  - title: Wybór linii
    text: Komórka ukierunkowana na linię krwiotwórczą może dać różne komórki krwi. W zwykłym różnicowaniu nie wybiera już drogi do neuronu.
    state:
      wartosc: 1
  - title: Specjalizacja
    text: Na końcu tej gałęzi jest erytrocyt. Od początku śledziliśmy zmniejszanie się zakresu możliwości, a nie liczby komórek w organizmie.
    state:
      wartosc: 2
```

## Poradnictwo genetyczne i zasada terapii genowej

Postęp diagnostyki molekularnej sprawia, że coraz więcej rodzin może świadomie ocenić ryzyko chorób dziedzicznych. Pomaga w tym **poradnictwo genetyczne** – specjalistyczna konsultacja medyczna służąca ocenie ryzyka genetycznego i doborowi badań (nie polega na samym wykonywaniu zabiegów naprawiających DNA).

Z poradnictwa genetycznego warto skorzystać szczególnie w pięciu sytuacjach:

1. W rodzinie występowały choroby genetyczne, wady wrodzone lub wcześniej urodziło się dziecko z taką chorobą.
2. Kobieta planująca ciążę ukończyła 35. rok życia (z wiekiem wzrasta ryzyko nondysjunkcji w mejozie i trisomii, np. zespołu Downa).
3. Partnerzy są ze sobą spokrewnieni (rośnie ryzyko spotkania tych samych rzadkich alleli recesywnych).
4. Występowały nawracające poronienia, problemy z płodnością lub kontakt z silnymi czynnikami mutagennymi.
5. W rodzinie często pojawiały się nowotwory w młodym wieku (np. rak piersi lub jajnika związany z mutacjami *BRCA1/BRCA2* – wczesne wykrycie pozwala wdrożyć skuteczną profilaktykę).

Podczas gdy poradnictwo wspiera diagnostykę i profilaktykę, **terapia genowa** usuwa molekularną przyczynę choroby dziedzicznej przez wprowadzenie do komórek somatycznych pacjenta **prawidłowej kopii uszkodzonego genu** (lub wyciszenie genu wadliwego). Zatwierdzone terapie genowe leczą wyłącznie konkretnego pacjenta i **nie** polegają na dziedzicznej modyfikacji ludzkich zarodków.

Terapię genową prowadzi się na dwa sposoby:

- **Metoda *ex vivo* (poza organizmem):** lekarze pobierają komórki pacjenta (na przykład ze szpiku) i w laboratorium wprowadzają do nich prawidłowy gen za pomocą bezpiecznego wektora wirusowego. Następnie naprawione komórki wracają do organizmu pacjenta – tak leczy się między innymi ciężkie wrodzone niedobory odporności.
- **Metoda *in vivo* (bezpośrednio w organizmie):** bezpieczny wektor (na przykład wirus AAV lub liposom) z prawidłowym genem podaje się bezpośrednio do krwiobiegu lub wybranego narządu. Metodę tę stosuje się między innymi w terapii rdzeniowego zaniku mięśni (SMA) i wybranych chorób siatkówki oka.

Wszystkie zatwierdzone terapie genowe dotyczą **wyłącznie komórek somatycznych** – leczą konkretnego pacjenta, ale wprowadzona zmiana nie przechodzi na jego dzieci. Modyfikacja genetyczna ludzkich gamet i zarodków (dziedziczona przez przyszłe pokolenia) jest międzynarodowo zakazana z powodu nieprzewidywalnych, nieodwracalnych skutków i ryzyka nadużyć.

## Szanse, zagrożenia i dylematy bioetyczne biotechnologii molekularnej

Biotechnologia molekularna daje ludzkości narzędzia o ogromnym wpływie na zdrowie i środowisko. Oceną moralnych, prawnych i społecznych skutków badań biomedycznych w świetle wiedzy naukowej zajmuje się **bioetyka** – nie jest ona techniczną instrukcją laboratorium, lecz refleksją nad granicami odpowiedzialnego działania.

| Główne szanse biotechnologii molekularnej | Główne zagrożenia i dylematy bioetyczne |
| --- | --- |
| Skuteczne leczenie chorób uznawanych dotąd za nieuleczalne (terapia genowa, leki rekombinowane, medycyna regeneracyjna) | **Prywatność danych genetycznych:** ryzyko dyskryminacji przez ubezpieczycieli lub pracodawców na podstawie wyników testów DNA |
| Szybka diagnostyka chorób zakaźnych i nowotworowych oraz personalizacja terapii do genomu pacjenta | **Nierówność dostępu:** ogromne koszty nowych terapii genowych mogą pogłębiać przepaść zdrowotną między bogatymi a biednymi społeczeństwami |
| Zwiększenie wydajności rolnictwa, mniejsze zużycie pestycydów i tworzenie biodegradowalnych materiałów | **Granica między leczeniem a „ulepszaniem”:** obawy przed projektowaniem cech poza medyczną koniecznością (tzw. eugenika) i naruszeniem godności człowieka |
| Ochrona bioróżnorodności i monitorowanie ekosystemów (eDNA, banki genów) | **Status moralny zarodka i bezpieczeństwo biologiczne:** spory wokół pozyskiwania zarodkowych komórek macierzystych, zakaz klonowania ludzi oraz ryzyko niezamierzonych mutacji przy edycji genomu |

```reveal
title: 'Zadanie maturalne i bioetyczne: argumentacja oparta na faktach biologicznych'
prompt: 'Zespół badaczy proponuje wykorzystanie komórek iPSC zamiast zarodkowych komórek macierzystych w badaniach nad regeneracją mięśnia sercowego po zawale. Podaj **jeden argument biologiczny** oraz **jeden argument etyczny** przemawiający za takim wyborem, a także wskaż jedno potencjalne zagrożenie medyczne wymagające starannych badań przed wdrożeniem terapii u ludzi.'
hint: 'Pomyśl o zgodności tkankowej z pacjentem, o sposobie pozyskania komórek oraz o ryzyku niekontrolowanych podziałów komórek pluripotencjalnych.'
answer: '1. **Argument biologiczny:** komórki iPSC powstają z własnych komórek somatycznych pacjenta, więc mają identyczne białka zgodności tkankowej (HLA) i minimalizują ryzyko odrzucenia przeszczepu przez układ odpornościowy. 2. **Argument etyczny:** pozyskanie komórek iPSC nie wymaga tworzenia ani niszczenia ludzkich zarodków, co usuwa główny konflikt moralny związany z zarodkowymi komórkami macierzystymi. 3. **Zagrożenie medyczne:** komórki o wysokim potencjale podziałów (pluripotencjalne), jeśli nie zostaną w pełni zróżnicowane przed podaniem, mogą dzielić się w niekontrolowany sposób i tworzyć guzy nowotworowe (potworniaki).'
```

## Sprawdź się

```quiz
title: Klonowanie, komórki macierzyste, terapia genowa i bioetyka
questions:
  - question: 'Z jakich źródeł pochodzi DNA jądrowe oraz DNA mitochondrialne owcy sklonowanej metodą transferu jądra komórkowego (SCNT)?'
    options:
      - text: 'DNA jądrowe pochodzi od dawcy komórki somatycznej, a DNA mitochondrialne z pozbawionej jądra komórki jajowej biorczyni.'
        correct: true
      - text: 'Zarówno DNA jądrowe, jak i mitochondrialne pochodzi wyłącznie od matki zastępczej, która urodziła owcę.'
        feedback: 'Matka zastępcza jedynie donosiła ciążę i nie przekazała klonowi żadnego DNA.'
      - text: 'Połowa DNA jądrowego pochodzi od dawcy komórki somatycznej, a połowa z komórki jajowej.'
        feedback: 'Przed transferem jądro komórki jajowej zostaje całkowicie usunięte (enukleacja), więc cały DNA jądrowy pochodzi od dawcy somatycznego.'
    explanation: 'W metodzie SCNT jądro komórki jajowej jest usuwane, ale jej cytoplazma wraz z mitochondriami pozostaje – stąd pochodzi mtDNA klonu, podczas gdy cały genom jądrowy pochodzi z jądra dawcy.'
  - question: 'Dlaczego komórki iPSC (indukowane pluripotencjalne komórki macierzyste) uznaje się za wielki przełom zarówno biologiczny, jak i etyczny?'
    options:
      - text: 'Powstają z własnych dorosłych komórek pacjenta (bez niszczenia zarodków) i mogą różnicować się w niemal każdy typ komórek ciała bez ryzyka odrzutu immunologicznego.'
        correct: true
      - text: 'Potrafią wytworzyć wyłącznie komórki naskórka, dzięki czemu nigdy nie dzielą się zbyt szybko.'
        feedback: 'Komórki dające tylko naskórek to dorosłe komórki unipotencjalne skóry, natomiast iPSC są pluripotencjalne.'
      - text: 'Pobiera się je z krwi pępowinowej obcego dawcy i nie wymagają przeprogramowania.'
        feedback: 'Komórki krwi pępowinowej są naturalnie multipotencjalne, a iPSC powstają przez laboratoryjne przeprogramowanie dorosłych komórek pacjenta.'
    explanation: 'Komórki iPSC łączą szeroki potencjał różnicowania (pluripotencję) ze zgodnością genetyczną z pacjentem oraz brakiem konieczności użycia zarodków.'
  - question: 'Na czym polega różnica między terapią genową *ex vivo* a terapią genową *in vivo*?'
    options:
      - text: 'W metodzie *ex vivo* modyfikuje się pobrane komórki pacjenta w laboratorium i podaje z powrotem, a w metodzie *in vivo* wektor z genem wprowadza się bezpośrednio do organizmu.'
        correct: true
      - text: 'Metoda *ex vivo* dotyczy wyłącznie roślin, a metoda *in vivo* wyłącznie zwierząt.'
        feedback: 'Oba pojęcia opisują strategie medycznej terapii genowej stosowane u człowieka.'
      - text: 'Metoda *ex vivo* zmienia komórki rozrodcze, a metoda *in vivo* tylko komórki somatyczne.'
        feedback: 'Obie zatwierdzone strategie kliniczne dotyczą wyłącznie komórek somatycznych i różnią się miejscem wprowadzenia wektora.'
    explanation: 'Wybór między *ex vivo* a *in vivo* zależy od dostępności tkanki: komórki szpiku łatwo pobrać i naprawić poza ciałem (*ex vivo*), natomiast do neuronów czy siatkówki oka wektor podaje się bezpośrednio (*in vivo*).'
  - question: 'Która z poniższych sytuacji jest bezpośrednim wskazaniem do skorzystania z poradnictwa genetycznego?'
    options:
      - text: 'Planowanie ciąży przez parę, w której rodzinie występowała mukowiscydoza lub inna choroba dziedziczna.'
        correct: true
      - text: 'Złamanie kości przedramienia w wyniku urazu sportowego u zdrowej osoby.'
        feedback: 'Złamanie po urazie mechanicznym ma przyczynę zewnętrzną i nie wymaga konsultacji genetycznej.'
      - text: 'Chęć dobrania diety odchudzającej u zdrowego sportowca bez obciążeń rodzinnych.'
        feedback: 'Poradnictwo genetyczne dotyczy oceny ryzyka chorób dziedzicznych i wad wrodzonych, a nie rutynowego układania diety.'
    explanation: 'Poradnictwo genetyczne wspiera rodziny obciążone chorobami dziedzicznymi, pary po nawracających poronieniach, kobiety planujące ciążę po 35. roku życia oraz osoby z rodzinnym ryzykiem nowotworów.'
```

## Podsumowanie

- **Klonowanie organizmów:** rozdział blastomerów wczesnego zarodka tworzy sztuczne bliźnięta jednojajowe, a **transfer jądra komórki somatycznej (SCNT)** kopiuje genom jądrowy dorosłego dawcy (przy zachowaniu mtDNA z komórki jajowej biorczyni).
- **Komórki macierzyste:** dzielimy je na toti-, pluri-, multi- i unipotencjalne; obok przeszczepów szpiku (białaczki) i hodowli naskórka (oparzenia) ogromne nadzieje budzą przeprogramowane komórki pacjenta (**iPSC**).
- **Poradnictwo genetyczne i terapia genowa:** poradnictwo pomaga ocenić ryzyko chorób dziedzicznych i dobrać badania, a **terapia genowa** (*ex vivo* lub *in vivo*) wprowadza prawidłową kopię genu do komórek somatycznych pacjenta.
- **Bioetyka:** ocena rozwoju inżynierii genetycznej wymaga ważenia realnych szans medycznych wobec ryzyk bezpieczeństwa, ochrony prywatności danych genetycznych, sprawiedliwego dostępu do terapii oraz poszanowania godności człowieka.
