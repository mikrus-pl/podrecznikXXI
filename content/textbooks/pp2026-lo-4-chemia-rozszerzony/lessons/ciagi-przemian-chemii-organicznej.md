---
title: "Ciągi przemian w chemii organicznej: strategia retrosyntezy i zadania maturalne"
requirements: ["XVII.8"]
minutes: 50
status: recenzja
goals:
  - 'zastosujesz strategię analizy wstecznej (retrosyntezy) do planowania wieloetapowych przekształceń związków organicznych,'
  - 'połączysz w spójną sieć przemian węglowodory, halogenopochodne, alkohole, fenole, aldehydy, ketony, kwasy karboksylowe i estry,'
  - 'dobierzesz precyzyjne reagenty i warunki nad strzałką (m.in. środowisko wodne vs alkoholowe, światło vs katalizator $\text{FeCl}_3$, utleniacz łagodny vs silny),'
  - 'rozwiążesz pełne wieloetapowe maturalne ciągi przemian alifatyczne i aromatyczne wraz z zapisem równań.'
keywords: [ciągi przemian organicznych, retrosynteza, synteza organiczna, warunki reakcji, reguła Markownikowa, substytucja, eliminacja, utlenianie alkoholi, reakcja Kuczerowa, alkilowanie Friedela-Craftsa]
---

## Szachy w probówce: jak dojść od kawałka karbidu do pachnącego estru?

Zadanie z wieloetapowym ciągiem przemian to „królowa” arkusza maturalnego z chemii rozszerzonej. Na początku wygląda groźnie: dostajesz prosty surowiec (np. węglik wapnia, propan albo benzen), pięć ponumerowanych strzałek i polecenie zaprojektowania pełnej drogi do konkretnego estru, ketonu lub pochodnej fenolu.

Sekret mistrzów nie polega na uczeniu się na pamięć setek gotowych schematów. Chemik organik gra w syntezę tak jak szachista – **patrzy od końca (od produktu docelowego)** i sprawdza, które ze znanych „mostów” między klasami związków prowadzą do celu bez pułapek w warunkach reakcji. W tej lekcji uporządkujesz całą dotychczasową chemię organiczną w jedną mapę i przećwiczysz sześć pełnych ciągów maturalnych.

```recap
title: 'Zanim zaczniesz – przypomnij sobie podstawy'
prompt: 'Ciągi przemian łączą wszystkie poznane dotychczas klasy związków. Wybierz kartę, jeśli chcesz odświeżyć wybrane ogniwo.'
tabs:
  - label: 'Klasy związków i grupy funkcyjne'
    text: 'Rozpoznawanie grupy funkcyjnej pozwala natychmiast ustalić, z której klasy związków startujesz i dokąd zmierzasz.'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/grupy-funkcyjne-i-klasy-zwiazkow
    linkLabel: 'Wróć do grup funkcyjnych (klasa II)'
  - label: 'Eten i etyn – fundament syntez'
    text: 'Wiązania wielokrotne alkenów i alkinów są najczęstszymi „punktami wejścia” do wprowadzania grup funkcyjnych przez addycję.'
    link: /lekcja/pp2025-sp-8-chemia/eten-i-etyn
    linkLabel: 'Wróć do etenu i etynu'
  - label: 'Estryfikacja jako finał wielu ciągów'
    text: 'Wiele zadań maturalnych kończy się połączeniem dwóch gałęzi syntezy – kwasu karboksylowego i alkoholu – w jeden ester.'
    link: /lekcja/pp2026-lo-3-chemia-podstawowy/estry-zapachy-natury-i-reakcja-estryfikacji
    linkLabel: 'Wróć do estryfikacji (klasa III podst.)'
```

## Mapa przemian chemii organicznej i kluczowe warunki nad strzałką

Zanim przejdziesz do retrosyntezy, spójrz na całą sieć przejść między poznanymi klasami związków w jednym miejscu. Większość punktów na maturze traci się nie na samych wzorach, lecz na **pomyleniu warunków reakcji nad strzałką**!

```scene
model: chemia/ciagi-przemian-mapa
title: Mapa przemian między klasami związków
caption: 'Prostokąty to klasy związków, strzałki – reakcje z lekcji. Kliknij klasę, a zaświecą się strzałki, które z niej wychodzą; w panelu pojawią się warunki nad strzałką. Przyciski pod mapą pokazują trzy ciągi z przykładów niżej; przycisk „Etap …” w panelu przechodzi przez kolejne etapy.'
height: 520
markers: false
params: { ciag: mapa, etap: 0 }
controls:
  - id: ciag
    label: Widok
    type: choice
    options:
      - { value: mapa, label: 'cała mapa' }
      - { value: '1', label: 'ciąg 1' }
      - { value: '2', label: 'ciąg 2' }
      - { value: '3', label: 'ciąg 3' }
steps:
  - title: Klasy i mosty między nimi
    text: 'Każdy prostokąt to klasa związków, każda strzałka – reakcja, która prowadzi z jednej klasy do drugiej. Ciąg przemian to ścieżka po tych strzałkach. Szare strzałki to wszystkie drogi z lekcji; za chwilę wybierzesz jedną klasę.'
    state: { ciag: mapa, wezel: '', etap: 0 }
  - title: Halogenoalkan – dwie drogi, inny rozpuszczalnik
    text: 'Z halogenoalkanu wychodzą dwie strzałki. $\text{NaOH}$ w **wodzie** wymienia atom fluorowca na grupę $-\text{OH}$ (alkohol), a $\text{KOH}$ w **etanolu** odrywa $\text{HX}$ i tworzy wiązanie podwójne (alken). Ta sama zasada, inne warunki – inny produkt.'
    state: { ciag: mapa, wezel: halogenoalkan, etap: 0 }
  - title: Alkohol – węzeł przesiadkowy
    text: 'Z alkoholu prowadzi aż pięć strzałek. Łagodny utleniacz $\text{CuO}$ daje aldehyd (alkohol I-rzędowy) albo keton (alkohol II-rzędowy), silny $\text{KMnO}_4/\text{H}^+$ – od razu kwas. Eliminacja wody prowadzi do alkenu, a z kwasem alkohol tworzy ester.'
    state: { ciag: mapa, wezel: alkohol, etap: 0 }
  - title: Ciąg 1 – dwie gałęzie z etanalu
    text: 'Od karbidu do octanu etylu. Etanal jest punktem rozgałęzienia: jedną porcję utlenia się do kwasu octowego, drugą redukuje do etanolu, a obie gałęzie spotykają się w estrze. Przyciskiem „Etap 1 →” w panelu przejdziesz przez kolejne etapy.'
    state: { ciag: '1', etap: 0 }
  - title: Jedyny alkin, który daje aldehyd
    text: 'Etap 2: uwodnienie etynu wobec $\text{HgSO}_4$ i $\text{H}_2\text{SO}_4$ daje etanal. Każdy inny alkin daje w tych warunkach keton – dlatego na mapie z alkinu wychodzą dwie strzałki z tymi samymi warunkami.'
    state: { ciag: '1', etap: 2 }
  - title: Ciąg 2 – gałąź aromatyczna
    text: 'Benzen zyskuje grupę $-\text{CH}_3$ (alkilowanie), a silny utleniacz zamienia ją w $-\text{COOH}$. Potem kwas benzoesowy przechodzi w ester, ester w sól, a sól – po dodaniu $\text{HCl}$ – z powrotem w kwas. Ten sam prostokąt odwiedzasz dwa razy.'
    state: { ciag: '2', etap: 0 }
  - title: Ciąg 3 – woda, nie etanol
    text: 'Etap 2: z 2-bromopropanu powstaje propan-2-ol, bo $\text{NaOH}$ działa w **wodzie**. W etanolowym $\text{KOH}$ strzałka poszłaby do alkenu (propen) i ciąg nie doszedłby do ketonu.'
    state: { ciag: '3', etap: 2 }
  - title: Twoja kolej
    text: 'Zaplanuj na mapie przejście od propanu do propenu. Ile etapów potrzeba i jakie warunki trzeba dobrać w każdym z nich? Klikaj kolejne klasy i czytaj warunki w panelu.'
    state: { ciag: mapa, wezel: alkan, etap: 0 }
parts:
  - id: mapa
    name: Klasy związków
    text: 'Kliknięcie klasy podświetla strzałki, które z niej wychodzą, i klasy, do których prowadzą. W widoku ciągu zamiast nazw klas stoją wzory związków z przykładu.'
  - id: strzalki
    name: Strzałki – reakcje
    text: 'Każda strzałka to jedna reakcja. Pary strzałek w obie strony to przemiany odwracalne w innych warunkach (np. alkohol ⇄ alken).'
  - id: warunki
    name: Warunki nad strzałką
    text: 'Reagenty, katalizatory i środowisko reakcji – na maturze punkty traci się najczęściej właśnie tutaj.'
```

### Pięć najbardziej zdradliwych par warunków na maturze CKE

| Związek wyjściowy | Wariant A (warunki i produkt) | Wariant B (warunki i produkt) | Co decyduje? |
| :--- | :--- | :--- | :--- |
| **Halogenoalkan** (np. 2-bromopropan) | **$\text{NaOH(aq)}, T$** (środowisko **wodne**) $\longrightarrow$ **propan-2-ol** (substytucja nukleofilowa) | **$\text{KOH/etanol}, T$** (środowisko **alkoholowe**) $\longrightarrow$ **propen** (eliminacja $\text{HBr}$) | Rozpuszczalnik! Woda sprzyja substytucji, alkohol eliminacji! |
| **Toluen** ($\text{C}_6\text{H}_5\text{CH}_3$) + $\text{Cl}_2$ | **$\text{FeCl}_3$ (bez światła)** $\longrightarrow$ **2- i 4-chlorotoluen** (substytucja elektrofilowa w pierścieniu) | **$h\nu$ (światło UV)** $\longrightarrow$ **$\text{C}_6\text{H}_5\text{CH}_2\text{Cl}$** (substytucja rodnikowa w grupie metylowej) | Katalizator kwasu Lewisa vs promieniowanie UV! |
| **Alkohol I-rzędowy** (np. etanol) | **$\text{CuO}, T$** (łagodny utleniacz) $\longrightarrow$ **etanal** (aldehyd) | **$\text{KMnO}_4/\text{H}_2\text{SO}_4, T$** (silny utleniacz) $\longrightarrow$ **kwas octowy** | Siła utleniacza zatrzymuje reakcję na aldehydzie lub prowadzi do kwasu! |
| **Ester** (np. octan etylu) | **$\text{H}_2\text{O}, \text{H}^+, T$** $\longrightarrow$ **kwas octowy + etanol** (odwracalnie) | **$\text{NaOH(aq)}, T$** $\longrightarrow$ **octan sodu + etanol** (nieodwracalnie) | Środowisko kwasowe daje wolny kwas, zasadowe – sól! |
| **Alkin** + $\text{H}_2\text{O}$ ($\text{HgSO}_4/\text{H}_2\text{SO}_4$) | **Etyn ($\text{C}_2\text{H}_2$)** $\longrightarrow$ **etanal** (jedyny alkin dający aldehyd!) | **Propyn ($\text{CH}_3\text{C}\equiv\text{CH}$)** $\longrightarrow$ **propanon** (keton wg Markownikowa) | Reguła Markownikowa + tautomeria keto-enolowa! |

## Strategia retrosyntezy: algorytm rozwiązywania ciągów przemian

```steps
title: 'Pięć kroków retrosyntezy – jak rozgryźć każdy ciąg przemian'
steps:
  - title: 'Krok 1 – Policz atomy węgla i porównaj szkielety'
    text: 'Porównaj substrat początkowy z produktem końcowym. Jeśli liczba atomów węgla jest **taka sama**, szukasz wyłącznie przemian grup funkcyjnych (utlenianie, redukcja, substytucja, eliminacja, addycja). Jeśli liczba atomów $\text{C}$ **rośnie**, szukasz mostu budującego nowe wiązanie $\text{C}-\text{C}$ lub $\text{C}-\text{O}-\text{C}$: np. **trimeryzacji etynu do benzenu** ($3\text{C}_2\text{H}_2 \to \text{C}_6\text{H}_6$), **alkilowania Friedela-Craftsa** ($\text{C}_6\text{H}_6 + \text{CH}_3\text{Cl} \xrightarrow{\text{AlCl}_3} \text{C}_6\text{H}_5\text{CH}_3$) albo **estryfikacji** łączącej dwie gałęzie!'
  - title: 'Krok 2 – Cofnij się o jeden krok od produktu końcowego (analiza wsteczna)'
    text: 'Zapytaj: *z czego bezpośrednio powstaje produkt docelowy?* Jeśli celem jest **ester** $\text{R}_1\text{COOR}_2$, rozetnij go w myśli na kwas $\text{R}_1\text{COOH}$ i alkohol $\text{R}_2\text{OH}$. Jeśli celem jest **keton**, jego bezpośrednim prekursorem jest alkohol II-rzędowy (lub alkin). Jeśli **kwas benzoesowy** – najszybsza droga wiedzie od toluenu!'
  - title: 'Krok 3 – Sprawdź, czy nie trzeba przesunąć grupy funkcyjnej'
    text: 'Częsta zagadka maturalna: startujesz od związku z grupą przy $\text{C1}$ (np. propan-1-ol), a potrzebujesz grupy przy $\text{C2}$ (propan-2-ol $\to$ propanon). Zastosuj klasyczny **dwutakt eliminacja → addycja**: odwodnij propan-1-ol do propenu ($\text{Al}_2\text{O}_3, T$), a potem przyłącz wodę zgodnie z regułą Markownikowa ($\text{H}_2\text{O}/\text{H}^+$) prosto na atom $\text{C2}$!'
  - title: 'Krok 4 – Dobierz precyzyjne reagenty i warunki nad każdą strzałką'
    text: 'Upewnij się, że nie mylisz $\text{NaOH(aq)}$ z $\text{KOH/etanol}$, $\text{FeCl}_3$ z $h\nu$ ani $\text{CuO}$ z $\text{KMnO}_4/\text{H}^+$. Pamiętaj też o produktach ubocznych i środowisku: np. stopienie chlorobenzenu z $\text{NaOH}$ daje najpierw **fenolan sodu**, więc do otrzymania fenolu potrzebujesz jeszcze etapu zakwaszenia ($\text{HCl}$ lub $\text{CO}_2 + \text{H}_2\text{O}$)!'
  - title: 'Krok 5 – Zweryfikuj produkt główny i pełny bilans każdego równania'
    text: 'Sprawdź regułę Markownikowa (addycja), regułę Zajcewa (eliminacja – powstaje alken bardziej podstawiony przy $\text{C}=\text{C}$), wpływ kierujący podstawników w benzenie ($-\text{CH}_3, -\text{OH}, -\text{Cl}$ kierują *orto/para*; $-\text{NO}_2, -\text{COOH}$ kierują *meta*) oraz kompletność bilansu atomów w każdym równaniu!'
done: 'Znam strategię retrosyntezy!'
```

*(W kroku powyżej trzymaj się zasady: zawsze weryfikuj również, czy polecenie prosi o wzory półstrukturalne, czy szkieletowe – na maturze CKE podstawniki w pierścieniu i grupy funkcyjne muszą być zapisane jednoznacznie!)*

## Trzy wieloetapowe maturalne ciągi przemian (rozwiązania krok po kroku)

```derivation
title: 'Ciąg 1 – Dwutorowa synteza octanu etylu z karbidu (CaC₂)'
intro: 'Zaprojektuj ciąg przemian pozwalający otrzymać **octan etylu** ($\text{CH}_3\text{COOC}_2\text{H}_5$), mając do dyspozycji jako jedyny surowiec węglowy **węglik wapnia** ($\text{CaC}_2$) oraz dowolne odczynniki nieorganiczne. Zapisz równania wszystkich reakcji z dokładnymi warunkami.'
task: '\text{CaC}_2 \xrightarrow{1} \text{C}_2\text{H}_2 \xrightarrow{2} \text{CH}_3\text{CHO} \begin{cases} \xrightarrow{3} \text{CH}_3\text{COOH} \\ \xrightarrow{4} \text{C}_2\text{H}_5\text{OH} \end{cases} \xrightarrow{5} \text{CH}_3\text{COOC}_2\text{H}_5'
idea: 'Retrosynteza: octan etylu wymaga kwasu octowego (2 C) i etanolu (2 C). Oba otrzymasz z jednego wspólnego półproduktu – etanalu (przez utlenienie i redukcję), a etanal powstaje w jednym kroku przez uwodnienie etynu z karbidu!'
steps:
  - label: 'Etap 1 – Hydroliza węgliku wapnia (otrzymanie etynu)'
    eq: '\text{CaC}_2 + 2\text{H}_2\text{O} \longrightarrow \text{HC}\equiv\text{CH}\uparrow + \text{Ca(OH)}_2'
    op: 'Przeprowadzamy uwodnienie etynu (reakcja Kuczerowa)'
  - label: 'Etap 2 – Katalityczne uwodnienie etynu do etanalu'
    eq: '\text{HC}\equiv\text{CH} + \text{H}_2\text{O} \xrightarrow{\text{HgSO}_4,\ \text{H}_2\text{SO}_4,\ T} \text{CH}_3\text{CHO}'
    op: 'Rozdzielamy etanal na dwie porcje: pierwszą utleniamy do kwasu octowego'
    why: 'Etanal jest doskonałym punktem rozgałęzienia – w jednym kroku daje kwas octowy (utlenianie), a w drugim etanol (redukcja).'
  - label: 'Etap 3 – Utlenianie etanalu do kwasu octowego'
    eq: '2\text{CH}_3\text{CHO} + \text{O}_2 \xrightarrow{\text{kat.},\ T} 2\text{CH}_3\text{COOH}'
    op: 'Drugą porcję etanalu redukujemy katalitycznie wodorem do etanolu'
  - label: 'Etap 4 – Redukcja etanalu do etanolu'
    eq: '\text{CH}_3\text{CHO} + \text{H}_2 \xrightarrow{\text{Ni},\ T,\ p} \text{CH}_3\text{CH}_2\text{OH}'
    op: 'Łączymy oba otrzymane związki w reakcji estryfikacji Fischera'
  - label: 'Etap 5 – Estryfikacja kwasu octowego etanolem'
    eq: '\text{CH}_3\text{COOH} + \text{CH}_3\text{CH}_2\text{OH} \xrightleftharpoons{\text{stęż. H}_2\text{SO}_4,\ T} \text{CH}_3\text{COOCH}_2\text{CH}_3 + \text{H}_2\text{O}'
final: '\text{CaC}_2 \to \text{C}_2\text{H}_2 \to \text{CH}_3\text{CHO} \to (\text{CH}_3\text{COOH} + \text{C}_2\text{H}_5\text{OH}) \to \text{CH}_3\text{COOC}_2\text{H}_5'
result: 'Alternatywna ścieżka do etanolu: częściowe uwodornienie etynu do etenu ($\text{H}_2/\text{kat.}$), a następnie uwodnienie etenu ($\text{H}_2\text{O}/\text{H}_3\text{PO}_4, T, p$).'
```

```derivation
title: 'Ciąg 2 – Synteza aromatyczna: od benzenu do benzoesanu metylu i z powrotem do kwasu'
intro: 'Zapisz równania kolejnych przemian w ciągu aromatycznym: **benzen** $\xrightarrow{1}$ **toluen** $\xrightarrow{2}$ **kwas benzoesowy** $\xrightarrow{3}$ **benzoesan metylu** $\xrightarrow{4}$ **benzoesan sodu** $\xrightarrow{5}$ **kwas benzoesowy**. Podaj dokładne reagenty i warunki.'
task: '\text{C}_6\text{H}_6 \xrightarrow{1} \text{C}_6\text{H}_5\text{CH}_3 \xrightarrow{2} \text{C}_6\text{H}_5\text{COOH} \xrightarrow{3} \text{C}_6\text{H}_5\text{COOCH}_3 \xrightarrow{4} \text{C}_6\text{H}_5\text{COONa} \xrightarrow{5} \text{C}_6\text{H}_5\text{COOH}'
idea: 'Kluczowe ogniwa aromatyczne to alkilowanie Friedela-Craftsa (wprowadzenie grupy $-\text{CH}_3$ do pierścienia) oraz silne utlenienie grupy metylowej do $-\text{COOH}$ gorącym zakwaszonym $\text{KMnO}_4$.'
steps:
  - label: 'Etap 1 – Alkilowanie benzenu (metoda Friedela-Craftsa)'
    eq: '\text{C}_6\text{H}_6 + \text{CH}_3\text{Cl} \xrightarrow{\text{AlCl}_3} \text{C}_6\text{H}_5\text{CH}_3 + \text{HCl}\uparrow'
    op: 'Utleniamy łańcuch boczny toluenu gorącym zakwaszonym roztworem $\text{KMnO}_4$'
  - label: 'Etap 2 – Utlenianie toluenu do kwasu benzoesowego (zapis jonowy redoks)'
    eq: '5\text{C}_6\text{H}_5\text{CH}_3 + 6\text{MnO}_4^- + 18\text{H}^+ \xrightarrow{T} 5\text{C}_6\text{H}_5\text{COOH} + 6\text{Mn}^{2+} + 14\text{H}_2\text{O}'
    op: 'Estryfikujemy kwas benzoesowy metanolem wobec stężonego $\text{H}_2\text{SO}_4$'
  - label: 'Etap 3 – Otrzymywanie benzoesanu metylu'
    eq: '\text{C}_6\text{H}_5\text{COOH} + \text{CH}_3\text{OH} \xrightleftharpoons{\text{stęż. H}_2\text{SO}_4,\ T} \text{C}_6\text{H}_5\text{COOCH}_3 + \text{H}_2\text{O}'
    op: 'Przeprowadzamy nieodwracalną hydrolizę zasadową estru'
  - label: 'Etap 4 – Zmydlanie benzoesanu metylu roztworem NaOH'
    eq: '\text{C}_6\text{H}_5\text{COOCH}_3 + \text{NaOH} \xrightarrow{T} \text{C}_6\text{H}_5\text{COONa} + \text{CH}_3\text{OH}'
    op: 'Wypieramy słabo rozpuszczalny kwas benzoesowy mocnym kwasem solnym'
    why: 'Bez etapu zakwaszenia produkt pozostaje w roztworze jako sól sodowa.'
  - label: 'Etap 5 – Wytrącenie wolnego kwasu benzoesowego'
    eq: '\text{C}_6\text{H}_5\text{COONa} + \text{HCl} \longrightarrow \text{C}_6\text{H}_5\text{COOH}\downarrow + \text{NaCl}'
final: '\text{Wszystkie pięć etapów zbilansowane z zachowaniem selektywności warunków.}'
```

```derivation
title: 'Ciąg 3 – Od propanu do propanonu: wykorzystanie selektywności bromowania'
intro: 'Zaplanuj trzyetapową syntezę **propanonu** (acetonu) z **propanu**, wykorzystując jako produkty pośrednie główny izomer halogenoalkanu i alkohol. Uzasadnij wybór bromu (zamiast chloru) w etapie 1 oraz wybór rozpuszczalnika w etapie 2.'
task: '\text{CH}_3\text{CH}_2\text{CH}_3 \xrightarrow{1} \text{CH}_3\text{CH(Br)CH}_3 \xrightarrow{2} \text{CH}_3\text{CH(OH)CH}_3 \xrightarrow{3} \text{CH}_3\text{COCH}_3'
idea: 'Aby uzyskać keton (grupę $\text{C}=\text{O}$ na atomie $\text{C2}$), musisz wprowadzić podstawnik głównie na drugorzędowy atom węgla $\text{C2}$, a potem przeprowadzić substytucję w środowisku wodnym (nie alkoholowym!).'
steps:
  - label: 'Etap 1 – Fotochemiczne bromowanie propanu (substytucja rodnikowa)'
    eq: '\text{CH}_3\text{CH}_2\text{CH}_3 + \text{Br}_2 \xrightarrow{h\nu} \text{CH}_3\text{CH(Br)CH}_3 + \text{HBr}\uparrow'
    op: 'Wprowadzamy grupę $-\text{OH}$ przez hydrolizę zasadową w wodzie'
    why: 'Bromowanie rodnikowe jest wysoce selektywne (ok. $97\%$ produktu głównego to 2-bromopropan!), ponieważ rodnik II-rzędowy $\text{CH}_3\dot{\text{C}}\text{HCH}_3$ jest znacznie trwalszy niż I-rzędowy.'
  - label: 'Etap 2 – Substytucja nukleofilowa w środowisku wodnym'
    eq: '\text{CH}_3\text{CH(Br)CH}_3 + \text{NaOH} \xrightarrow{\text{H}_2\text{O},\ T} \text{CH}_3\text{CH(OH)CH}_3 + \text{NaBr}'
    op: 'Utleniamy drugorzędowy propan-2-ol do ketonu'
    why: 'Uwaga: użycie alkoholowego roztworu $\text{KOH}$ ($\text{KOH/etanol}, T$) zamiast wodnego $\text{NaOH}$ spowodowałoby eliminację $\text{HBr}$ z utworzeniem propenu!'
  - label: 'Etap 3 – Utlenianie propan-2-olu do propanonu'
    eq: '\text{CH}_3\text{CH(OH)CH}_3 + \text{CuO} \xrightarrow{T} \text{CH}_3\text{COCH}_3 + \text{Cu} + \text{H}_2\text{O}'
final: '\text{CH}_3\text{CH}_2\text{CH}_3 \xrightarrow{\text{Br}_2,\ h\nu} \text{2-bromopropan} \xrightarrow{\text{NaOH(aq)},\ T} \text{propan-2-ol} \xrightarrow{\text{CuO},\ T} \text{propanon}'
```

## Ćwiczenia maturalne do samodzielnego rozwiązania

```reveal
title: 'Ćwiczenie 1 – Ciąg alifatyczny: od etenu do kwasu octowego i octanu etylu'
prompt: 'Zapisz zbilansowane równania reakcji ilustrujące ciąg przemian: **eten** $\xrightarrow{1}$ **etanol** $\xrightarrow{2}$ **etanal** $\xrightarrow{3}$ **kwas octowy** $\xrightarrow{4}$ **octan sodu**. Wyjaśnij też, jak z samych związków występujących w tym ciągu otrzymać octan etylu.'
hint: 'W etapie 1 przeprowadź katalityczne uwodnienie alkenu, w etapie 2 użyj łagodnego utleniacza ($\text{CuO}$), w etapie 3 utleniania do kwasu, a w etapie 4 reakcji z $\text{NaOH}$ lub $\text{NaHCO}_3$.'
idea: 'Każdy kolejny krok w tym ciągu podwyższa stopień utlenienia atomu węgla (od alkoholu przez aldehyd do kwasu) lub zamienia kwas w sól.'
parts:
  - label: 'Etap 1 – Uwodnienie etenu'
    steps:
      - eq: '\text{CH}_2=\text{CH}_2 + \text{H}_2\text{O} \xrightarrow{\text{H}_3\text{PO}_4\text{ (lub H}_2\text{SO}_4),\ T,\ p} \text{CH}_3\text{CH}_2\text{OH}'
    final: '\text{produkt: etanol}'
  - label: 'Etap 2 – Łagodne utlenianie etanolu'
    steps:
      - eq: '\text{CH}_3\text{CH}_2\text{OH} + \text{CuO} \xrightarrow{T} \text{CH}_3\text{CHO} + \text{Cu} + \text{H}_2\text{O}'
    final: '\text{produkt: etanal}'
  - label: 'Etap 3 – Utlenianie etanalu do kwasu octowego'
    steps:
      - eq: '2\text{CH}_3\text{CHO} + \text{O}_2 \xrightarrow{\text{kat.},\ T} 2\text{CH}_3\text{COOH}'
    final: '\text{produkt: kwas octowy}'
  - label: 'Etap 4 – Tworzenie octanu sodu (np. z NaOH)'
    steps:
      - eq: '\text{CH}_3\text{COOH} + \text{NaOH} \longrightarrow \text{CH}_3\text{COONa} + \text{H}_2\text{O}'
    final: '\text{produkt: octan sodu}'
result: 'Aby otrzymać **octan etylu**, należy połączyć produkt etapu 1 (etanol) z produktem etapu 3 (kwas octowy) w obecności stężonego $\text{H}_2\text{SO}_4$ na gorąco.'
```

```reveal
title: 'Ćwiczenie 2 – Synteza fenolu z benzenu i selektywne przekształcenia kwasu salicylowego'
prompt: 'Część A: Zapisz trzyetapowy ciąg otrzymywania **fenolu** z **benzenu** przez chlorobenzen i fenolan sodu (z warunkami!). Część B: Zapisz równania dwóch selektywnych reakcji **kwasu salicylowego** ($o\text{-HOC}_6\text{H}_4\text{COOH}$), prowadzących (1) do kwasu acetylosalicylowego (aspiryny) oraz (2) do salicylanu metylu.'
hint: 'W części A pamiętaj o katalizatorze $\text{FeCl}_3$ przy chlorowaniu pierścienia, ostrych warunkach ($T, p$) hydrolizy chlorobenzenu oraz etapie zakwaszenia fenolanu sodu ($\text{HCl}$ lub $\text{CO}_2/\text{H}_2\text{O}$).'
parts:
  - label: 'Część A – Od benzenu do fenolu (3 etapy)'
    steps:
      - eq: '\text{C}_6\text{H}_6 + \text{Cl}_2 \xrightarrow{\text{FeCl}_3} \text{C}_6\text{H}_5\text{Cl} + \text{HCl}\uparrow'
        op: 'Hydroliza chlorobenzenu w ostrych warunkach ($T \approx 350\,^\circ\text{C}$, wysokie ciśnienie $p$)'
      - eq: '\text{C}_6\text{H}_5\text{Cl} + 2\text{NaOH} \xrightarrow{T,\ p} \text{C}_6\text{H}_5\text{ONa} + \text{NaCl} + \text{H}_2\text{O}'
        op: 'Wypieramy słabszy fenol mocniejszym kwasem (np. $\text{HCl}$ lub $\text{CO}_2 + \text{H}_2\text{O}$)'
        why: 'W etapie 2 potrzeba $2\ \text{moli}\ \text{NaOH}$, bo powstający fenol natychmiast reaguje z drugim molem zasady do fenolanu sodu!'
      - eq: '\text{C}_6\text{H}_5\text{ONa} + \text{HCl} \longrightarrow \text{C}_6\text{H}_5\text{OH} + \text{NaCl}'
    final: '\text{C}_6\text{H}_6 \to \text{C}_6\text{H}_5\text{Cl} \to \text{C}_6\text{H}_5\text{ONa} \to \text{C}_6\text{H}_5\text{OH}'
  - label: 'Część B – Dwie pochodne estrowe kwasu salicylowego'
    steps:
      - eq: 'o\text{-HOC}_6\text{H}_4\text{COOH} + (\text{CH}_3\text{CO})_2\text{O} \xrightarrow{\text{H}^+,\ T} o\text{-CH}_3\text{COOC}_6\text{H}_4\text{COOH} + \text{CH}_3\text{COOH}'
        op: 'Druga ścieżka: estryfikacja grupy karboksylowej metanolem'
      - eq: 'o\text{-HOC}_6\text{H}_4\text{COOH} + \text{CH}_3\text{OH} \xrightleftharpoons{\text{stęż. H}_2\text{SO}_4,\ T} o\text{-HOC}_6\text{H}_4\text{COOCH}_3 + \text{H}_2\text{O}'
    final: '\text{(1) kwas acetylosalicylowy (aspiryna), \quad (2) salicylan metylu}'
```

```reveal
title: 'Ćwiczenie 3 – Przesunięcie grupy funkcyjnej: z propan-1-olu w propanon'
prompt: 'Zaprojektuj trzyetapową syntezę **propanonu** ($\text{CH}_3\text{COCH}_3$) wychodząc z **propan-1-olu** ($\text{CH}_3\text{CH}_2\text{CH}_2\text{OH}$). Wyjaśnij, dlaczego nie można zrobić tego w jednym etapie przez utlenianie.'
hint: 'Bezpośrednie utlenienie propan-1-olu dałoby propanal (aldehyd), a nie keton! Zastosuj dwutakt: dehydratacja do propenu → addycja wody wg Markownikowa do propan-2-olu → utlenianie.'
idea: 'Przenieś grupę $-\text{OH}$ z atomu $\text{C1}$ na atom $\text{C2}$ przez pośredni alken (propen).'
steps:
  - label: 'Etap 1 – Dehydratacja (eliminacja wody) do propenu'
    eq: '\text{CH}_3\text{CH}_2\text{CH}_2\text{OH} \xrightarrow{\text{Al}_2\text{O}_3,\ T\ (\text{lub stęż. H}_2\text{SO}_4,\ 170\,^\circ\text{C})} \text{CH}_3-\text{CH}=\text{CH}_2 + \text{H}_2\text{O}'
    op: 'Przyłączamy wodę zgodnie z regułą Markownikowa'
  - label: 'Etap 2 – Uwodnienie propenu do propan-2-olu'
    eq: '\text{CH}_3-\text{CH}=\text{CH}_2 + \text{H}_2\text{O} \xrightarrow{\text{H}^+,\ T} \text{CH}_3-\text{CH(OH)}-\text{CH}_3'
    op: 'Utleniamy otrzymany alkohol II-rzędowy do ketonu'
  - label: 'Etap 3 – Utlenianie propan-2-olu do propanonu'
    eq: '\text{CH}_3-\text{CH(OH)}-\text{CH}_3 + \text{CuO} \xrightarrow{T} \text{CH}_3-\text{CO}-\text{CH}_3 + \text{Cu} + \text{H}_2\text{O}'
final: '\text{propan-1-ol} \xrightarrow{-\text{H}_2\text{O}} \text{propen} \xrightarrow{+\text{H}_2\text{O}} \text{propan-2-ol} \xrightarrow{\text{CuO},\ T} \text{propanon}'
result: 'Bezpośrednie utlenienie pierwszorzędowego propan-1-olu daje izomeryczny aldehyd (propanal), który można łatwo odróżnić od propanonu próbą Tollensa lub Trommera.'
```

```match
title: 'Dopasuj warunki nad strzałką do właściwej przemiany'
pairs:
  - left: '$\text{KOH / etanol},\ T$'
    right: 'eliminacja $\text{HX}$ z halogenoalkanu (powstaje alken)'
  - left: '$\text{NaOH(aq)},\ T$'
    right: 'substytucja $\text{X} \to \text{OH}$ (alkohol) lub zmydlanie estru'
  - left: '$\text{HgSO}_4,\ \text{H}_2\text{SO}_4,\ \text{H}_2\text{O}$'
    right: 'uwodnienie alkinu do etanalu lub ketonu (reakcja Kuczerowa)'
  - left: '$\text{Cl}_2,\ \text{FeCl}_3$'
    right: 'substytucja elektrofilowa chloru w pierścieniu aromatycznym'
  - left: '$\text{KMnO}_4,\ \text{H}_2\text{SO}_4,\ T$'
    right: 'silne utlenianie toluenu do kwasu benzoesowego lub alkoholu I-rz. do kwasu'
```

```order
title: 'Ułóż etapy otrzymywania propanonu z propan-1-olu w poprawnej kolejności'
task: 'Przesuń kroki tak, aby utworzyły poprawny logiczny ciąg przemian.'
items:
  - 'Start: propan-1-ol ($\text{CH}_3\text{CH}_2\text{CH}_2\text{OH}$)'
  - 'Dehydratacja ($\text{Al}_2\text{O}_3, T$) → propen'
  - 'Uwodnienie wg Markownikowa ($\text{H}_2\text{O}/\text{H}^+$) → propan-2-ol'
  - 'Utlenienie ($\text{CuO}, T$) → propanon ($\text{CH}_3\text{COCH}_3$)'
```

## Sprawdź się

```quiz
title: 'Sprawdź się – ciągi przemian chemii organicznej'
questions:
  - question: 'Dany jest ciąg przemian: $\text{C}_2\text{H}_5\text{Br} \xrightarrow{\text{KOH/etanol},\ T} \text{X} \xrightarrow{\text{H}_2\text{O},\ \text{H}^+} \text{Y} \xrightarrow{\text{KMnO}_4/\text{H}^+,\ T} \text{Z}$. Jakie związki kryją się pod literami X, Y i Z?'
    options:
      - text: 'X: etanol, Y: etanal, Z: kwas octowy'
        feedback: 'Uwaga na warunki nad pierwszą strzałką! $\text{KOH}$ w **etanolu** powoduje eliminację $\text{HBr}$ (do alkenu), a nie substytucję.'
      - text: 'X: eten, Y: etanol, Z: kwas octowy'
        correct: true
      - text: 'X: eten, Y: etanol, Z: etanal'
        feedback: 'Gorący, zakwaszony roztwór $\text{KMnO}_4$ jest silnym utleniaczem – utlenia alkohol I-rzędowy aż do kwasu karboksylowego.'
      - text: 'X: etyn, Y: etanal, Z: kwas octowy'
        feedback: 'Z monobromoetanu w eliminacji powstaje wiązanie podwójne (eten), a nie potrójne (etyn wymagałby dibromoetanu).'
    explanation: 'Eliminacja $\text{HBr}$ z bromoetanu w etanolowym $\text{KOH}$ daje eten (X), uwodnienie etenu daje etanol (Y), a silne utlenienie etanolu gorącym $\text{KMnO}_4/\text{H}^+$ prowadzi do kwasu octowego (Z).'
  - question: 'W którym z poniższych ciągów na ostatnim etapie powstanie **keton** jako produkt główny?'
    options:
      - text: '$\text{CaC}_2 \xrightarrow{\text{H}_2\text{O}} \text{A} \xrightarrow{\text{H}_2\text{O},\ \text{HgSO}_4/\text{H}_2\text{SO}_4} \text{B}$'
        feedback: 'Uwodnienie etynu (A) daje **etanal** (aldehyd), a nie keton!'
      - text: '$\text{CH}_3\text{CH}=\text{CH}_2 \xrightarrow{\text{HBr}} \text{A} \xrightarrow{\text{NaOH(aq)},\ T} \text{B} \xrightarrow{\text{CuO},\ T} \text{C}$'
        correct: true
      - text: '$\text{C}_6\text{H}_6 \xrightarrow{\text{CH}_3\text{Cl},\ \text{AlCl}_3} \text{A} \xrightarrow{\text{KMnO}_4/\text{H}^+,\ T} \text{B}$'
        feedback: 'Utlenianie toluenu daje kwas benzoesowy (kwas karboksylowy), a nie keton.'
      - text: '$\text{CH}_2=\text{CH}_2 \xrightarrow{\text{H}_2\text{O}/\text{H}^+} \text{A} \xrightarrow{\text{CuO},\ T} \text{B}$'
        feedback: 'Eten daje etanol (I-rzędowy), którego łagodne utlenienie daje aldehyd (etanal).'
    explanation: 'Addycja $\text{HBr}$ do propenu wg Markownikowa daje 2-bromopropan (A), jego hydroliza wodnym $\text{NaOH}$ daje drugorzędowy propan-2-ol (B), a utlenienie za pomocą $\text{CuO}$ prowadzi do propanonu (C – ketonu).'
  - question: 'Która sekwencja warunków pozwala przekształcić **toluen** ($\text{C}_6\text{H}_5\text{CH}_3$) w **alkohol benzylowy** ($\text{C}_6\text{H}_5\text{CH}_2\text{OH}$), a nie w chlorotoluen?'
    options:
      - text: '1) $\text{Cl}_2, \text{FeCl}_3$; 2) $\text{NaOH(aq)}, T$'
        feedback: 'Katalizator $\text{FeCl}_3$ kieruje chlor do pierścienia benzenowego (powstaje 2-/4-chlorotoluen), a nie do grupy metylowej.'
      - text: '1) $\text{Cl}_2, h\nu$; 2) $\text{NaOH(aq)}, T$'
        correct: true
      - text: '1) $\text{KMnO}_4/\text{H}^+, T$; 2) $\text{H}_2/\text{Ni}$'
        feedback: 'Utlenianie daje kwas benzoesowy, a katalityczne uwodornienie nad niklem nie redukuje w prosty sposób grupy $-\text{COOH}$ do $-\text{CH}_2\text{OH}$ (uwodorni raczej pierścień!).'
      - text: '1) $\text{Cl}_2, h\nu$; 2) $\text{KOH/etanol}, T$'
        feedback: 'W $\text{C}_6\text{H}_5\text{CH}_2\text{Cl}$ nie ma atomu $\text{H}$ przy sąsiednim węglu do eliminacji, a do wprowadzenia grupy $-\text{OH}$ potrzebne jest środowisko wodne.'
    explanation: 'Substytucja rodnikowa w świetle ($h\nu$) podstawia chlor w łańcuchu bocznym ($\text{C}_6\text{H}_5\text{CH}_2\text{Cl}$), a następnie hydroliza w wodnym $\text{NaOH}$ zamienia $-\text{Cl}$ na $-\text{OH}$.'
  - question: 'Jaką minimalną liczbę etapów (reakcji chemicznych) wymaga otrzymanie **benzenu** z **węgliku wapnia** ($\text{CaC}_2$)?'
    options:
      - text: '$1$ etap'
        feedback: 'Z karbidu trzeba najpierw otrzymać etyn, a dopiero potem przeprowadzić jego trimeryzację.'
      - text: '$2$ etapy: $\text{CaC}_2 \xrightarrow{\text{H}_2\text{O}} \text{C}_2\text{H}_2 \xrightarrow{\text{węgiel akt.},\ T} \text{C}_6\text{H}_6$'
        correct: true
      - text: '$3$ etapy'
        feedback: 'Trimeryzacja etynu ($3\text{C}_2\text{H}_2 \to \text{C}_6\text{H}_6$) prowadzi bezpośrednio do benzenu w drugim kroku.'
      - text: 'Nie da się otrzymać benzenu z węgliku wapnia.'
        feedback: 'Synteza Berthelota ($3\text{C}_2\text{H}_2 \xrightarrow{\text{kat.},\ T} \text{C}_6\text{H}_6$) to słynny most łączący alifatyczną i aromatyczną chemię organiczną!'
    explanation: 'W etapie 1 z karbidu i wody powstaje etyn ($\text{CaC}_2 + 2\text{H}_2\text{O} \to \text{C}_2\text{H}_2 + \text{Ca(OH)}_2$), a w etapie 2 trzy cząsteczki etynu ulegają trimeryzacji do benzenu.'
  - question: 'Dany jest schemat: $\text{CH}_3\text{CH(OH)CH}_2\text{CH}_3 \xrightarrow{\text{stęż. H}_2\text{SO}_4,\ 170\,^\circ\text{C}} \text{X (produkt główny)} \xrightarrow{\text{Br}_2/\text{CCl}_4} \text{Y}$. Jaki jest poprawny wzór i nazwa związku Y?'
    options:
      - text: '1,2-dibromobutan ($\text{CH}_2\text{Br}-\text{CHBr}-\text{CH}_2-\text{CH}_3$)'
        feedback: 'Zgodnie z **regułą Zajcewa** w dehydratacji butan-2-olu produktem głównym jest but-2-en, a nie but-1-en!'
      - text: '2,3-dibromobutan ($\text{CH}_3-\text{CHBr}-\text{CHBr}-\text{CH}_3$)'
        correct: true
      - text: '2-bromobutan ($\text{CH}_3-\text{CHBr}-\text{CH}_2-\text{CH}_3$)'
        feedback: 'Do alkenu dodano cząsteczkę $\text{Br}_2$, a nie $\text{HBr}$ – przyłączają się dwa atomy bromu.'
      - text: '1,4-dibromobutan'
        feedback: 'Brom przyłącza się do dwóch sąsiednich atomów węgla tworzących wiązanie podwójne.'
    explanation: 'Dehydratacja butan-2-olu zgodnie z regułą Zajcewa daje jako produkt główny but-2-en (X), a addycja $\text{Br}_2$ do wiązania $\text{C2}=\text{C3}$ tworzy 2,3-dibromobutan (Y).'
```

```callout
kind: podsumowanie
title: 'Podsumowanie'
text: |
  - **Strategia retrosyntezy:** planuj ciąg od końca – porównaj liczbę atomów węgla, zidentyfikuj bezpośredniego prekursora produktu końcowego i połącz go ze znanymi mostami reakcyjnymi.
  - **Kluczowe przejścia między klasami:** $\text{CaC}_2 \to \text{C}_2\text{H}_2 \to \text{CH}_3\text{CHO}$ (lub $3\text{C}_2\text{H}_2 \to \text{C}_6\text{H}_6$); $\text{C}_6\text{H}_6 \to \text{toluen} \to \text{kwas benzoesowy} \to \text{estry}$; $\text{alkohol I-rz.} \to \text{aldehyd} \to \text{kwas}$; $\text{alkohol II-rz.} \to \text{keton}$.
  - **Przesuwanie grupy funkcyjnej:** używaj dwutaktu **eliminacja (do alkenu) → addycja wg Markownikowa**.
  - **Pułapki warunków:** zawsze pilnuj rozróżnienia $\text{NaOH(aq)}$ (substytucja) vs $\text{KOH/etanol}$ (eliminacja), $\text{Cl}_2/\text{FeCl}_3$ (pierścień) vs $\text{Cl}_2/h\nu$ (łańcuch boczny) oraz $\text{CuO}$ (aldehyd) vs $\text{KMnO}_4/\text{H}^+$ (kwas karboksylowy).
```
