---
title: "Enzymy: budowa, kataliza, inhibicja i wpływ temperatury oraz pH"
requirements: ["III.3.1", "III.3.2", "III.3.3", "III.3.4", "III.3.5"]
minutes: 50
status: recenzja
goals:
  - opiszesz budowę enzymu (apoenzym, kofaktor, centrum aktywne i allosteryczne) oraz wyjaśnisz swoistość substratową i mechanizm obniżania energii aktywacji,
  - porównasz aktywację enzymów oraz inhibicję nieodwracalną, kompetycyjną i niekompetycyjną,
  - wyjaśnisz mechanizm sprzężenia zwrotnego ujemnego w regulacji szlaków metabolicznych,
  - przeanalizujesz wpływ temperatury, pH i stężenia substratu na szybkość katalizy oraz zaplanujesz doświadczenia z katalazą i proteinazą.
keywords: [enzymy, apoenzym, kofaktor, koenzym, centrum aktywne, energia aktywacji, inhibicja kompetycyjna, inhibicja niekompetycyjna, sprzężenie zwrotne ujemne, katalaza, proteinaza]
---

## Dlaczego glukoza nie spala się samoistnie w cukierniczce?

Łyżeczka glukozy na stole może leżeć miesiącami bez reakcji z tlenem, dopóki nie zapalisz jej płomieniem. Tymczasem w Twoich komórkach ten sam cukier utlenia się błyskawicznie w $36{,}6\,^\circ\text{C}$, woda utleniona na skaleczeniu natychmiast się pieni, świeży ananas rozpuszcza żelatynę w galaretce, a gorączka powyżej $41\,^\circ\text{C}$ zagraża życiu.

Wszystkie te zjawiska wyjaśnia praca **enzymów** – biologicznych **katalizatorów**, czyli substancji przyspieszających reakcje chemiczne bez zużywania się w ich trakcie. Zrozumienie katalizy, inhibicji i wrażliwości enzymów na temperaturę oraz pH przygotuje Cię do kolejnych tematów o fotosyntezie, oddychaniu komórkowym, trawieniu i działaniu leków.

```recap
title: 'Zanim zaczniesz – szybkie przypomnienie białek, koenzymów i katalizatorów'
prompt: 'Aby zrozumieć działanie enzymów i ich wrażliwość na temperaturę oraz pH, warto pamiętać o budowie białek, koenzymach i zasadzie katalizy.'
tabs:
  - label: Struktura białek i denaturacja
    text: 'Większość enzymów to białka globularne. Wysoka temperatura i skrajne pH niszczą ich strukturę przestrzenną (denaturacja), przez co tracą aktywność.'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/weglowodany-lipidy-bialka-i-kwasy-nukleinowe
    linkLabel: Węglowodany, lipidy, białka i kwasy nukleinowe
  - label: Szlaki metaboliczne i koenzymy
    text: 'Każdy etap szlaku metabolicznego prowadzi osobny enzym, często współpracujący z organicznymi przenośnikami elektronów (NAD⁺, FAD, NADP⁺).'
    link: /lekcja/pp2026-lo-1-biologia-rozszerzony/zasady-metabolizmu-atp-i-przenosniki-elektronow
    linkLabel: Szlaki metaboliczne, ATP i przenośniki elektronów
  - label: Energia aktywacji i katalizator
    text: 'Katalizator obniża barierę energii aktywacji i przyspiesza reakcję chemiczną, ale nie zużywa się w jej trakcie i nie zmienia bilansu energii.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/szybkosc-reakcji-energia-aktywacji-i-katalizator
    linkLabel: Szybkość reakcji, energia aktywacji i katalizator
```

## Budowa enzymu: białko, kofaktor i centrum aktywne

Prawie wszystkie enzymy są **białkami globularnymi** (nieliczne wyjątki to **rybozymy** zbudowane z RNA). Wyróżniamy dwie klasy budowy enzymów białkowych:

- **Enzymy jednoskładnikowe (proste):** zbudowane wyłącznie z łańcuchów aminokwasowych (np. enzymy trawienne: pepsyna, trypsyna, amylaza).
- **Enzymy dwuskładnikowe (złożone, holoenzymy):** składają się z części białkowej zwanej **apoenzymem** (bez części niebiałkowej pozostaje nieaktywna) oraz niebiałkowego **kofaktora** niezbędnego do katalizy.

Kofaktorem może być nieorganiczny jon metalu (np. $\text{Mg}^{2+}$, $\text{Zn}^{2+}$, $\text{Fe}^{2+}$) albo związek organiczny. **Grupa prostetyczna** to kofaktor organiczny związany z apoenzymem na stałe, jak hem w katalazie – nie odłącza się po reakcji. **Koenzym** łączy się z białkiem tylko chwilowo na czas reakcji (np. $\text{NAD}^+$, $\text{NADP}^+$) i nie jest stałą częścią jednego enzymu.

Na powierzchni enzymu znajduje się niewielkie wgłębienie – **centrum aktywne**, którego kształt i ładunki elektryczne pasują do konkretnego **substratu** (cząsteczki wyjściowej przekształcanej przez enzym). Wiele enzymów regulatorowych ma również osobne miejsce wiązania poza centrum aktywnym – **centrum allosteryczne** – które nie wiąże substratu, lecz przyłącza cząsteczki włączające lub hamujące enzym.

## Swoistość substratowa i mechanizm katalizy enzymatycznej

Enzymy wykazują **swoistość substratową** (wiążą wyłącznie jeden określony substrat albo wąską grupę podobnych wiązań) oraz **swoistość reakcji** (przeprowadzają jeden konkretny typ przemiany). Dopasowanie substratu do centrum aktywnego opisuje **model indukowanego dopasowania**: enzym nie jest sztywnym zamkiem, lecz po zetknięciu z substratem lekko zmienia konformację, ściśle go obejmując i napinając jego wiązania chemiczne.

Każda reakcja wymaga pokonania **energii aktywacji ($E_a$)** – minimalnej porcji energii potrzebnej do naruszenia wyjściowych wiązań i uruchomienia przemiany (nie jest to całkowita energia uwalniana w reakcji). Enzym obniża tę barierę, dzięki czemu reakcja biegnie wielokrotnie szybciej już w temperaturze ciała.

```derivation
title: 'Przebieg katalizy enzymatycznej i wpływ na energię aktywacji'
intro: 'Zapisz ogólny schemat reakcji katalizowanej przez enzym $\text{E}$ przekształcający substrat $\text{S}$ w produkt $\text{P}$, a następnie zilustruj ten mechanizm równaniem rozkładu nadtlenku wodoru przez katalazę.'
idea: 'Enzym wiąże substrat w nietrwały kompleks $\text{ES}$, obniża barierę energetyczną zwaną **energią aktywacji ($E_a$)** i uwalnia produkt, sam wracając do pierwotnej postaci.'
steps:
  - eq: '\text{E} + \text{S} \rightleftharpoons \text{ES} \longrightarrow \text{E} + \text{P}'
    op: 'Tworzenie kompleksu enzym–substrat i uwolnienie produktu'
    why: 'Po odłączeniu produktu $\text{P}$ centrum aktywne enzymu $\text{E}$ jest znowu wolne i może natychmiast obsłużyć kolejną cząsteczkę substratu – enzym nie ulega zużyciu.'
  - eq: 'E_{a,\text{ z enzymem}} < E_{a,\text{ bez enzymu}}'
    op: 'Enzym obniża energię aktywacji reakcji'
    why: 'Dzięki mniejszej barierze energetycznej znacznie większa część cząsteczek substratu ma wystarczającą energię kinetyczną, aby przereagować już w temperaturze ciała.'
  - eq: '2\text{H}_2\text{O}_2 \xrightarrow{\text{katalaza}} 2\text{H}_2\text{O} + \text{O}_2\uparrow'
    op: 'Przykład laboratoryjny: rozkład toksycznego $\text{H}_2\text{O}_2$ przez katalazę'
    why: 'Katalaza obniża energię aktywacji rozkładu $\text{H}_2\text{O}_2$ ponad trzykrotnie, przyspieszając wydzielanie pęcherzyków tlenu miliony razy.'
final: '\Delta H_{\text{z enzymem}} = \Delta H_{\text{bez enzymu}}'
result: 'Enzym przyspiesza dochodzenie do równowagi przez obniżenie $E_a$, lecz **nie zmienia efektu energetycznego reakcji (zmiany entalpii $\Delta H$ ani energii swobodnej $\Delta G$) ani położenia stanu równowagi**.'
```

```callout
kind: uwaga
title: 'Obalamy szkolny mit: czy enzym „dostarcza energii” reakcji?'
text: 'Nie! Enzym nigdy nie dostarcza energii i nie uruchamia reakcji termodynamicznie niemożliwej. Enzym działa wyłącznie jak tunel wydrążony przez górę: początek i koniec trasy leżą na tych samych wysokościach (taka sama różnica energii między substratami a produktami), ale pokonanie drogi wymaga pokonania znacznie niższej bariery ($E_a$).'
```

## Regulacja aktywności enzymów i sprzężenie zwrotne ujemne

Komórka musi na bieżąco włączać i wyłączać enzymy, aby nie marnować substratów ani ATP. Służą temu **aktywacja** oraz **inhibicja**, czyli celowe lub toksyczne spowolnienie albo zablokowanie pracy enzymu przez związek zwany **inhibitorem** (w przeciwieństwie do denaturacji wiele inhibitorów działa odwracalnie i nie niszczy struktury białka):

- **Aktywacja:** przyspieszenie działania enzymu przez przyłączenie aktywatora (np. jonu $\text{Mg}^{2+}$) albo cząsteczki allosterycznej. Innym mechanizmem jest odcięcie fragmentu blokującego z nieaktywnego **proenzymu** – np. kwas solny w żołądku przekształca pepsynogen w aktywną pepsynę, co chroni ściany gruczołów przed samostrawieniem.
- **Inhibicja nieodwracalna:** inhibitor łączy się trwale (zwykle kowalencyjnie) z enzymem i bezpowrotnie go wyłącza. Tak działają m.in. jony metali ciężkich ($\text{Pb}^{2+}$, $\text{Hg}^{2+}$), cyjanek blokujący enzym łańcucha oddechowego czy aspiryna hamująca enzymy stanu zapalnego.
- **Inhibicja odwracalna kompetycyjna (współzawodnicząca):** inhibitor ma kształt zbliżony do substratu i konkuruje z nim o to samo **centrum aktywne**. Ten rodzaj hamowania można przezwyciężyć, **zwiększając stężenie substratu**, który wypiera inhibitor z centrów aktywnych.
- **Inhibicja odwracalna niekompetycyjna:** inhibitor nie przypomina substratu – wiąże się z enzymem poza centrum aktywnym (np. w **centrum allosterycznym**), zmieniając przestrzenny kształt centrum aktywnego. Zwiększenie stężenia substratu **nie znosi** tego hamowania.

Szczególnie precyzyjnym mechanizmem regulacji całych szlaków metabolicznych jest **sprzężenie zwrotne ujemne** (słowo „ujemne” nie oznacza tu niczego szkodliwego, lecz działanie przeciwne do nadmiaru, przywracające równowagę). Gdy komórka wyprodukuje wystarczająco dużo produktu końcowego $D$ w szlaku $A \xrightarrow{E_1} B \xrightarrow{E_2} C \xrightarrow{E_3} D$, nadmiar produktu $D$ przyłącza się do centrum allosterycznego **pierwszego enzymu ($E_1$)** i czasowo go hamuje.

Cały szlak zatrzymuje się wtedy bez gromadzenia zbędnych półproduktów $B$ i $C$. Kiedy komórka zużyje zapas $D$, jego cząsteczki odłączają się od enzymu $E_1$ i produkcja rusza od nowa – dokładnie jak termostat wyłączający ogrzewanie po osiągnięciu zadanej temperatury.

```scene
model: biologia/miejsce-aktywne
title: Dlaczego substrat nie pasuje do enzymu?
experiment: Sprawdź, czy przeszkoda leży w samym zagłębieniu. Kiedy dodatkowy substrat mógłby pomóc?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    type: choice
    label: Widok
    value: 0
    options:
      - label: Substrat
        value: 0
      - label: Konkurencja
        value: 1
      - label: Zmiana kształtu
        value: 2
steps:
  - title: Dopasowanie
    text: Żółty trójkąt to substrat. Uprościliśmy jego kształt tak, żeby było widać dopasowanie do miejsca aktywnego.
    state:
      wartosc: 0
  - title: To samo miejsce
    text: Różowy inhibitor zajmuje miejsce substratu. Jeśli wiąże się odwracalnie, większe stężenie substratu może pomóc wygrać konkurencję.
    state:
      wartosc: 1
  - title: Wpływ z daleka
    text: Tutaj inhibitor przyłącza się w innym miejscu i zmienia kształt zagłębienia. Jest wolne, ale gorzej pasuje do substratu.
    state:
      wartosc: 2
```

## Wpływ temperatury, pH i stężenia substratu na katalizę

Szybkość reakcji enzymatycznej zależy silnie od trzech głównych parametrów fizykochemicznych:

```steps
title: 'Jak trzy czynniki fizykochemiczne zmieniają szybkość reakcji enzymatycznej?'
steps:
  - icon: 🌡️
    title: '1. Temperatura (krzywa z ostrym spadkiem po optimum)'
    text: 'Początkowo wzrost temperatury zwiększa energię kinetyczną cząsteczek i częstość zderzeń enzymu z substratem – szybkość rośnie aż do **temperatury optymalnej** (u człowieka zwykle ok. $37\,^\circ\text{C}$). Powyżej optimum drgania termiczne zrywają słabe wiązania stabilizujące białko, dochodzi do **denaturacji** centrum aktywnego i szybkość gwałtownie spada do zera.'
  - icon: ⚗️
    title: '2. Odczyn środowiska – pH (krzywa dzwonowa)'
    text: 'Każdy enzym ma charakterystyczne **optymalne pH** dopasowane do miejsca pracy: pepsyna w żołądku działa najlepiej przy $\text{pH} \approx 2$, amylaza ślinowa przy $\text{pH} \approx 7$, a trypsyna w dwunastnicy przy $\text{pH} \approx 8$. Zbyt niskie lub zbyt wysokie pH zmienia ładunki elektryczne grup bocznych aminokwasów w centrum aktywnym, a w skrajnych wartościach denaturuje enzym.'
  - icon: 📈
    title: '3. Stężenie substratu (krzywa nasycenia)'
    text: 'Przy stałej liczbie cząsteczek enzymu wzrost stężenia substratu początkowo silnie przyspiesza reakcję. W pewnym momencie wszystkie centra aktywne są stale zajęte (stan **wysycenia enzymu**) i szybkość osiąga stałą wartość maksymalną ($V_{\max}$). Dalsze dokładanie substratu nie przyspiesza już reakcji.'
done: 'Umiesz już zinterpretować każdy wykres kinetyki enzymatycznej!'
```

Zobacz w symulacji doświadczenia z drożdżami, jak temperatura wpływa na aktywność enzymów przeprowadzających fermentację.

```scene
model: biologia/eksperyment-drozdze
title: Wpływ temperatury na szybkość pracy enzymów (fermentacja drożdży)
caption: 'Zestaw z tabelą pomiarów wydzielanego CO₂. Obserwuj, jak szybkość reakcji enzymatycznej rośnie do optimum (35 °C), słabnie w 50 °C i całkowicie ustaje w 70 °C wskutek denaturacji enzymów.'
height: 450
start: steps
params: { czas: 15, temperatura: 35, cukierB: false, etykiety: true, dane: tabela, cukier: 5, pomiar: true }
controls:
  - { id: temperatura, label: Temperatura kąpieli, type: slider, min: 5, max: 70, step: 5, value: 35, unit: "°C" }
  - { id: czas, label: Czas pomiaru, type: slider, min: 0, max: 30, step: 5, value: 15, unit: min }
steps:
  - title: Chłód (5 °C) – powolne zderzenia cząsteczek
    text: 'W $5\,^\circ\text{C}$ enzymy drożdży nie ulegają zniszczeniu, ale energia kinetyczna cząsteczek jest niska. Przez $15$ minut powstaje zaledwie ok. $3\text{ ml }\text{CO}_2$, więc balonik pozostaje wiotki.'
    focus: termometr
    state: { czas: 15, temperatura: 5, cukierB: false, dane: tabela, cukier: 5, pomiar: true }
  - title: Temperatura optymalna (35 °C) – maksimum aktywności
    text: 'W temperaturze $35\,^\circ\text{C}$ enzymy pracują z maksymalną wydajnością (ok. $83\text{ ml }\text{CO}_2$ w $15$ minut). Kolba B bez cukru stanowi **próbę kontrolną** – dowodzi, że gaz powstaje z rozkładu substratu.'
    focus: balony
    state: { czas: 15, temperatura: 35, cukierB: false, dane: tabela, cukier: 5, pomiar: true }
  - title: Przegrzanie (50 °C) – początek denaturacji
    text: 'Powyżej optimum struktura przestrzenna części cząsteczek enzymów zaczyna się rozplatać. Tempo wydzielania $\text{CO}_2$ spada wielokrotnie mimo wyższej temperatury.'
    focus: pecherzyki
    state: { czas: 15, temperatura: 50, cukierB: false, dane: tabela, cukier: 5, pomiar: true }
  - title: 70 °C – całkowita denaturacja enzymów
    text: 'W $70\,^\circ\text{C}$ białka enzymatyczne ulegają nieodwracalnej denaturacji. Wydzielanie gazu spada do **$0\text{ ml}$** – po ponownym ostudzeniu do $35\,^\circ\text{C}$ zdenaturowane enzymy nie odzyskają już aktywności.'
    focus: proba-badawcza
    state: { czas: 15, temperatura: 70, cukierB: false, dane: tabela, cukier: 5, pomiar: true }
parts:
  - id: proba-badawcza
    name: Kolba A (próba badawcza)
    text: 'Zawiera drożdże (źródło enzymów), wodę oraz 5% roztwór sacharozy jako substrat.'
  - id: proba-kontrolna
    name: Kolba B (próba kontrolna)
    text: 'Zawiera drożdże i wodę bez cukru – pozwala wykluczyć przypadkowe wydzielanie gazu.'
  - id: balony
    name: Baloniki pomiarowe
    text: 'Ich objętość obrazuje ilość dwutlenku węgla wytworzonego przez enzymy w zadanym czasie.'
  - id: pecherzyki
    name: Pęcherzyki CO₂
    text: 'Produkt reakcji enzymatycznej unoszący się z roztworu w tempie zależnym od temperatury.'
  - id: termometr
    name: Termometr
    text: 'Wskazuje temperaturę kąpieli wodnej decydującą o aktywności i stabilności enzymów.'
  - id: kapiel-wodna
    name: Kąpiel wodna
    text: 'Utrzymuje stałą, jednakową temperaturę w obu kolbach.'
```

### Planowanie szkolnych doświadczeń enzymatycznych

W zadaniach doświadczalnych najczęściej bada się dwa łatwo dostępne enzymy:

1. **Katalaza (badanie wpływu wysokiej temperatury):** do probówki badawczej włóż kawałek **ugotowanej** bulwy ziemniaka (lub wątroby), a do próby kontrolnej tej samej wielkości kawałek **surowej** tkanki. Do obu probówek wlej po $5\text{ ml}$ $3\%$ wody utlenionej ($\text{H}_2\text{O}_2$). W próbie kontrolnej z surową tkanką następuje gwałtowne pienienie (wydzielanie $\text{O}_2$), a w próbie badawczej z ugotowaną tkanką brak reakcji – wysoka temperatura zdenaturowała katalazę.
2. **Proteinaza – bromelaina z ananasa (badanie wpływu wysokiej temperatury):** przygotuj dwie miseczki z tężejącym roztworem żelatyny (białka kolagenowego). Do próby badawczej dodaj kawałki ananasa **obgotowanego** (lub pasteryzowanego z puszki), a do próby kontrolnej tej samej wielkości kawałki **świeżego** ananasa. W próbie kontrolnej aktywna proteinaza rozcina żelatynę i galaretka nie tężeje, natomiast w próbie badawczej wysoka temperatura zdenaturowała enzym, dzięki czemu galaretka prawidłowo tężeje.

## Zadanie do samodzielnego sprawdzenia

```reveal
title: 'Zadanie: Jak rozróżnić w laboratorium inhibitor kompetycyjny od niekompetycyjnego?'
prompt: 'Badacz odkrył związek $X$, który odwracalnie hamuje działanie pewnego enzymu. Zaproponuj prosty test polegający na zmianie **stężenia substratu**, który pozwoli rozstrzygnąć, czy związek $X$ jest inhibitorem kompetycyjnym, czy niekompetycyjnym.'
hint: 'Przypomnij sobie, o co walczy inhibitor kompetycyjny i jak zachowuje się szybkość maksymalna reakcji po dodaniu dużego nadmiaru substratu.'
answer: |
  Przeprowadź serię pomiarów szybkości reakcji w obecności stałego stężenia inhibitora $X$, stopniowo zwiększając stężenie substratu do bardzo wysokich wartości.

  - Jeśli przy dużym nadmiarze substratu szybkość wraca do wartości maksymalnej (jak bez inhibitora), związek $X$ jest **inhibitorem kompetycyjnym**. Nadmiar substratu wypiera go z centrów aktywnych.
  - Jeśli mimo ogromnego nadmiaru substratu maksymalna szybkość pozostaje wyraźnie obniżona, związek $X$ jest **inhibitorem niekompetycyjnym**. Wiąże się poza centrum aktywnym i deformuje je niezależnie od stężenia substratu.
```

## Sprawdź się

```quiz
title: Sprawdź się – enzymy i kinetyka enzymatyczna
questions:
  - question: 'W jaki sposób enzym przyspiesza przebieg reakcji biochemicznej w komórce?'
    options:
      - text: 'Tworzy kompleks enzym–substrat i obniża energię aktywacji reakcji, nie zmieniając jej końcowego bilansu energetycznego ani stanu równowagi.'
        correct: true
      - text: 'Dostarcza własnej energii chemicznej i rozpada się na koniec reakcji na aminokwasy.'
        feedback: 'Enzym nie zużywa się w reakcji ani nie dostarcza jej energii.'
      - text: 'Podwyższa temperaturę roztworu wewnątrz komórki powyżej 60 °C.'
        feedback: 'Temperatura powyżej 60 °C zdenaturowałaby większość enzymów komórkowych.'
    explanation: 'Kataliza enzymatyczna polega na obniżeniu bariery energii aktywacji (Ea) przez stabilizację stanu przejściowego w kompleksie ES.'
  - question: 'W szlaku metabolicznym A → B → C → D nagromadzenie produktu końcowego D powoduje przyłączenie się cząsteczek D do centrum allosterycznego enzymu E1 (katalizującego krok A → B) i zatrzymanie szlaku. Jak nazywa się ten mechanizm?'
    options:
      - text: 'Sprzężenie zwrotne ujemne.'
        correct: true
      - text: 'Denaturacja nieodwracalna.'
        feedback: 'Wiązanie produktu końcowego w centrum allosterycznym jest odwracalne i nie niszczy struktury białka.'
      - text: 'Inhibicja kompetycyjna przez substrat A.'
        feedback: 'Hamowanie wywołuje produkt końcowy D w centrum allosterycznym, a nie substrat A w centrum aktywnym.'
    explanation: 'Hamowanie pierwszego enzymu szlaku przez nadmiar produktu końcowego to klasyczny przykład sprzężenia zwrotnego ujemnego.'
  - question: 'Dlaczego przy stałym stężeniu enzymu krzywa zależności szybkości reakcji od stężenia substratu w pewnym momencie przestaje rosnąć i staje się pozioma (osiąga plateau)?'
    options:
      - text: 'Wszystkie centra aktywne dostępnych cząsteczek enzymu zostały wysycone substratem i pracują z maksymalną szybkością.'
        correct: true
      - text: 'Nadmiar substratu powoduje natychmiastową denaturację termiczną enzymu.'
        feedback: 'Sam wzrost stężenia substratu nie powoduje denaturacji termicznej.'
      - text: 'W probówce skończyły się cząsteczki substratu.'
        feedback: 'Plateau występuje właśnie przy bardzo dużym (nadmiarowym) stężeniu substratu.'
    explanation: 'Gdy wszystkie cząsteczki enzymu są w danej chwili związane z substratem (stan wysycenia), szybkość osiąga Vmax.'
  - question: 'Do probówki z surowym rozdrobnionym ziemniakiem dolano 3% roztworu H₂O₂ i zaobserwowano obfite pienienie. W drugiej probówce z ziemniakiem wcześniej gotowanym przez 5 minut pienienie nie wystąpiło. Jaki jest prawidłowy wniosek?'
    options:
      - text: 'Wysoka temperatura podczas gotowania spowodowała denaturację katalazy zawartej w komórkach ziemniaka, przez co enzym utracił zdolność rozkładu H₂O₂.'
        correct: true
      - text: 'Gotowanie zamieniło wodę utlenioną w skrobię, która nie pieni się z tlenem.'
        feedback: 'Gotowany był wyłącznie ziemniak przed dolaniem H₂O₂; przyczyną braku reakcji było zniszczenie enzymu w tkance.'
      - text: 'Katalaza działa wyłącznie w temperaturze powyżej 100 °C.'
        feedback: 'Wręcz przeciwnie – gotowanie w 100 °C trwale zdenaturowało katalazę.'
    explanation: 'Katalaza jest białkiem enzymatycznym, które w temperaturze wrzenia ulega nieodwracalnej denaturacji i przestaje rozkładać nadtlenek wodoru.'
```

## Podsumowanie

- **Enzymy** (zwykle białka globularne, jedno- lub dwuskładnikowe jako holoenzym = apoenzym + kofaktor) rozpoznają swoiste substraty w **centrum aktywnym** (model indukowanego dopasowania).
- Kataliza enzymatyczna obniża **energię aktywacji ($E_a$)** bez zużywania enzymu i bez zmiany $\Delta H$ ani stanu równowagi reakcji.
- Aktywność enzymów regulują aktywatory oraz inhibitory: **nieodwracalne**, odwracalne **kompetycyjne** (konkurują o centrum aktywne) i **niekompetycyjne** (wiążą się poza nim); **sprzężenie zwrotne ujemne** wstrzymuje szlak, gdy produkt końcowy jest w nadmiarze.
- Szybkość reakcji enzymatycznej rośnie z temperaturą aż do optimum (powyżej zachodzi **denaturacja**), osiąga maksimum w swoistym **optymalnym pH** oraz ulega wysyceniu ($V_{\max}$) przy nadmiarze substratu.
