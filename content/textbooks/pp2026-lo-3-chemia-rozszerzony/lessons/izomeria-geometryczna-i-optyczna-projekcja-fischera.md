---
title: "Izomeria geometryczna (cis–trans) i optyczna: chiralność, enancjomery i projekcja Fischera"
requirements: ["XII.2", "XII.4", "XII.5"]
minutes: 50
status: recenzja
goals:
  - uzasadnisz warunki występowania izomerii geometrycznej (*cis–trans*) w alkenach i związkach cyklicznych oraz narysujesz oba stereoizomery,
  - wskażesz wszystkie centra stereogeniczne (asymetryczne atomy węgla $\text{C}^*$) w cząsteczkach otwartołańcuchowych i cyklicznych oraz ocenisz, czy dana cząsteczka jest chiralna,
  - odróżnisz parę enancjomerów, mieszaninę racemiczną, diastereoizomery oraz achiralne związki *mezo* (na przykładzie kwasu winowego),
  - narysujesz, odczytasz i porównasz wzory stereoizomerów optycznych w projekcji Fischera, stosując dozwolone operacje (obrót o $180^\circ$ w płaszczyźnie i parzystą liczbę zamian podstawników).
keywords: [stereoizomeria, izomeria geometryczna, cis-trans, izomeria optyczna, chiralność, centrum stereogeniczne, enancjomery, mieszanina racemiczna, diastereoizomery, związek mezo, kwas winowy, projekcja Fischera]
---

## Dlaczego jedno odbicie lustrzane pachnie kminkiem, a drugie miętą pieprzową?

Spójrz na swoje dłonie: lewa i prawa mają identyczny układ pięciu palców, ale nie da się nałożyć jednej na drugą bez użycia lustra – lewa rękawiczka nie pasuje na prawą dłoń. Dokładnie tak samo zachowują się cząsteczki **chiralne**. Karwon ma dwa lustrzane odbicia o tym samym wzorze sumarycznym i identycznej kolejności połączeń atomów: jeden enancjomer pachnie kminkiem, a drugi – miętą! W organizmie ludzkim receptory i enzymy też są chiralne, więc przestrzenne ułożenie atomów decyduje o zapachu, smaku, a w farmacji – o tym, czy substancja jest lekiem, czy trucizną. W tej lekcji opanujesz **stereoizomerię**: izomerię geometryczną *cis–trans*, chiralność, enancjomery, diastereoizomery, związki *mezo* oraz kluczową na maturze **projekcję Fischera**.

```recap
title: 'Zanim zaczniesz – przypomnij sobie podstawy'
prompt: 'Jeśli chcesz odświeżyć różnicę między izomerią konstytucyjną a przestrzenną, budowę czworościenną węgla lub wiązania podwójne w tłuszczach, otwórz wybraną kartę.'
tabs:
  - label: Izomeria konstytucyjna
    text: 'Izomery konstytucyjne różnią się kolejnością połączeń atomów. Stereoizomery mają tę samą kolejność połączeń (tę samą konstytucję), a różnią się wyłącznie rozmieszczeniem atomów w przestrzeni!'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/izomeria-konstytucyjna
    linkLabel: 'Wróć do izomerii konstytucyjnej'
  - label: Kształt cząsteczek węgla
    text: 'Atom węgla o hybrydyzacji $sp^3$ ma budowę tetraedryczną (kąty ok. $109{,}5^\circ$), a o hybrydyzacji $sp^2$ (przy $\text{C}=\text{C}$) – płaską trygonalną (kąty ok. $120^\circ$).'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/teoria-strukturalna-i-wzory-organiczne
    linkLabel: 'Wróć do teorii strukturalnej'
  - label: Wiązania podwójne cis w olejach
    text: 'Naturalne nienasycone kwasy tłuszczowe (np. kwas oleinowy) mają konfigurację *cis*, która zagina łańcuch i obniża temperaturę topnienia.'
    link: /lekcja/pp2026-lo-3-chemia-podstawowy/tluszcze-wlasciwe-i-wiazania-podwojne
    linkLabel: 'Wróć do wiązań podwójnych w tłuszczach'
```

## 1. Mapa izomerii – gdzie leży stereoizomeria?

Związki o tym samym wzorze sumarycznym dzielimy najpierw na dwie wielkie rodziny:
1. **Izomery konstytucyjne** – różna kolejność połączeń atomów (łańcuchowa, położenia, grup funkcyjnych).
2. **Stereoizomery** – ta sama kolejność połączeń atomów, ale **inne rozmieszczenie przestrzenne**:
   - **Enancjomery** – stereoizomery będące swoimi nienakładalnymi odbiciami lustrzanymi.
   - **Diastereoizomery** – stereoizomery, które **nie** są swoimi odbiciami lustrzanymi (należą tu zarówno diastereoizomery optyczne z wieloma centrami chiralności, jak i **izomery geometryczne *cis–trans***!).

## 2. Izomeria geometryczna (*cis–trans*)

```scene
model: chemia/izomeria-cis-trans
title: Dlaczego wokół wiązania podwójnego nie ma obrotu
caption: 'Z lewej rysunek płaski cząsteczki, z prawej widok wzdłuż osi C=C: atom C1 z przodu (mała kulka), C2 z tyłu (pierścień), podstawniki jako kropki w kolorach z lewego rysunku. Fioletowe płaty to orbitale p tworzące wiązanie π. Suwak obraca prawą połowę cząsteczki. Grupy CH₃, C₂H₅ i COOH narysowano jako jeden klocek.'
height: 500
markers: false
params: { zwiazek: but-2-en, obrot: 0 }
controls:
  - id: zwiazek
    label: Związek
    type: choice
    options: [{ value: but-2-en, label: but-2-en }, { value: but-1-en, label: but-1-en }, { value: 2-metylopropen, label: 2-metylopropen }, { value: kwas, label: kwas but-2-enodiowy }, { value: dichloroeten, label: '1,2-dichloroeten' }]
  - { id: obrot, label: Obrót prawej połowy, type: slider, min: 0, max: 180, step: 15, value: 0, unit: '°' }
steps:
  - title: Płaska cząsteczka
    text: 'W *cis*-but-2-enie obie grupy $\text{CH}_3$ leżą po tej samej stronie wiązania $\text{C}=\text{C}$. Z prawej widać, że orbitale $p$ obu atomów węgla stoją równolegle nad płaszczyzną cząsteczki i pod nią. Nakładają się bokiem – to wiązanie $\pi$.'
    state: { zwiazek: but-2-en, obrot: 0 }
    focus: orbitale-p
  - title: Skręcenie o 45°
    text: 'Obracamy prawą połowę wokół osi $\text{C}=\text{C}$. Orbital $p$ atomu C2 odchyla się od orbitalu atomu C1, więc nakładają się już tylko częściowo. Wiązanie $\pi$ słabnie.'
    state: { zwiazek: but-2-en, obrot: 45 }
    focus: nakladanie
  - title: Skręcenie o 90° – wiązanie π zerwane
    text: 'Orbitale $p$ są prostopadłe i wcale się nie nakładają. Taki obrót wymaga zerwania wiązania $\pi$ (ok. $260\ \text{kJ/mol}$), a średnia energia ruchu cieplnego w temperaturze pokojowej to tylko ok. $2{,}5\ \text{kJ/mol}$. Wiązanie $\sigma$ leży na osi i obrót go nie narusza – dlatego wokół wiązania pojedynczego obrót jest swobodny.'
    state: { zwiazek: but-2-en, obrot: 90 }
    focus: wiazanie-pi
  - title: Obrót o 180° – inna substancja
    text: 'Orbitale znów się nakładają, ale grupy $\text{CH}_3$ leżą teraz po przeciwnych stronach. Powstał *trans*-but-2-en – inny związek o innej temperaturze topnienia.'
    state: { zwiazek: but-2-en, obrot: 180 }
    focus: nazwa
  - title: But-1-en – obrót nic nie zmienia
    text: 'Przy C1 są dwa jednakowe atomy H. Po obrocie o $180^\circ$ dostajemy tę samą cząsteczkę, więc but-1-en nie ma izomerów *cis* i *trans*. Stąd drugi warunek: przy **każdym** atomie C wiązania podwójnego muszą być dwa różne podstawniki.'
    state: { zwiazek: but-1-en, obrot: 180 }
  - title: Polarność izomeru cis
    text: 'W 1,2-dichloroetenie żółte strzałki pokazują przesunięcie gęstości elektronowej w stronę atomów Cl. W izomerze *cis* sumują się (limonkowa strzałka), więc cząsteczka jest polarna. Przesuń suwak na $180^\circ$: w izomerze *trans* strzałki się znoszą.'
    state: { zwiazek: dichloroeten, obrot: 0 }
  - title: Twoja kolej
    text: 'Wybierz 2-metylopropen, a potem kwas but-2-enodiowy. Najpierw przewidź, w którym związku obrót o $180^\circ$ da inną substancję, a potem sprawdź suwakiem.'
    state: { zwiazek: 2-metylopropen, obrot: 0 }
parts:
  - id: podstawniki
    name: Podstawniki przy C1 i C2
    text: 'Atomy i grupy związane z atomami węgla wiązania podwójnego. Izomeria *cis–trans* wymaga, żeby przy każdym z tych dwóch atomów C były dwa różne podstawniki.'
  - id: wiazanie-pi
    name: Wiązanie π
    text: 'Druga kreska wiązania podwójnego. Słabnie, gdy orbitale $p$ się rozchodzą, i znika przy $90^\circ$.'
  - id: orbitale-p
    name: Orbitale p
    text: 'Niezhybrydyzowane orbitale $p$ atomów węgla $sp^2$, prostopadłe do płaszczyzny cząsteczki. Tworzą wiązanie $\pi$ tylko wtedy, gdy są do siebie równoległe.'
  - id: nazwa
    name: Nazwa izomeru
    text: '*cis* – jednakowe podstawniki po tej samej stronie wiązania $\text{C}=\text{C}$, *trans* – po przeciwnych stronach.'
  - id: nakladanie
    name: Nakładanie orbitali p
    text: 'Liczone z kąta obrotu: $100\,\%$ przy $0^\circ$ i $180^\circ$, $0\,\%$ przy $90^\circ$.'
```

Wokół pojedynczego wiązania $\text{C}-\text{C}$ ($\sigma$) grupy atomów mogą się swobodnie obracać. Inaczej jest w przypadku wiązania podwójnego $\text{C}=\text{C}$ (obrót wymagałby rozerwania wiązania $\pi$!) oraz w sztywnych pierścieniach cykloalkanów.

```callout
kind: definicja
title: 'Dwa obowiązkowe warunki izomerii geometrycznej (cis–trans)'
text: |
  Aby w cząsteczce wystąpiła izomeria geometryczna *cis–trans*, muszą być spełnione **jednocześnie dwa warunki**:
  1. **Brak swobodnej rotacji** – obecność wiązania podwójnego $\text{C}=\text{C}$ albo sztywnego pierścienia cyklicznego.
  2. **Różne podstawniki przy obu sztywnych atomach węgla** – dla alkenu $\text{abC}=\text{Ccd}$ musi zachodzić jednocześnie **$a \neq b$** ORAZ **$c \neq d$** (dla pierścienia: dwa różne atomy węgla pierścienia muszą mieć po dwa różne podstawniki, np. 1,2-dimetylocyklopentan).
```

### Jak rozróżnić izomer *cis* i izomer *trans*?

- **Izomer *cis*** (łac. *po tej samej stronie*): dwa jednakowe podstawniki (lub dwa atomy $\text{H}$ / główny łańcuch) leżą **po tej samej stronie** płaszczyzny wiązania $\text{C}=\text{C}$ (albo po tej samej stronie płaszczyzny pierścienia).
- **Izomer *trans*** (łac. *po przeciwnej stronie*): dwa jednakowe podstawniki leżą **po przeciwnych stronach** płaszczyzny wiązania $\text{C}=\text{C}$ (lub po przeciwnych stronach pierścienia).

| Związek | Czy ma izomerię *cis–trans*? | Uzasadnienie (zgodne z kluczem CKE) |
| :--- | :---: | :--- |
| **But-2-en** ($\text{CH}_3-\text{CH}=\text{CH}-\text{CH}_3$) | **TAK** | Przy każdym atomie $\text{C}$ wiązania $\text{C}=\text{C}$ są dwa różne podstawniki ($-\text{H}$ i $-\text{CH}_3$). |
| **But-1-en** ($\text{CH}_2=\text{CH}-\text{CH}_2-\text{CH}_3$) | **NIE** | Przy atomie $\text{C}1$ wiązania podwójnego są dwa **identyczne** atomy wodoru ($a = b = \text{H}$). |
| **2-metylopropen** ($(\text{CH}_3)_2\text{C}=\text{CH}_2$) | **NIE** | Przy $\text{C}1$ są dwa atomy $\text{H}$, a przy $\text{C}2$ dwie jednakowe grupy $-\text{CH}_3$. |
| **Kwas but-2-enodiowy** ($\text{HOOC}-\text{CH}=\text{CH}-\text{COOH}$) | **TAK** | Dwa różne podstawniki ($-\text{H}$ i $-\text{COOH}$) przy obu atomach $\text{C}=\text{C}$: *cis* to **kwas maleinowy**, *trans* to **kwas fumarowy**. |
| **1,2-dichlorocyklopropan** | **TAK** | Sztywny pierścień uniemożliwia obrót; przy $\text{C}1$ i $\text{C}2$ są różne podstawniki ($-\text{H}$ i $-\text{Cl}$). |

*(Rozszerzenie IUPAC: gdy przy wiązaniu $\text{C}=\text{C}$ występują 4 różne podstawniki, np. $\text{BrFC}=\text{CClI}$, zamiast cis/trans stosujemy jednoznaczny zapis **$Z/E$** według starszeństwa liczb atomowych $Z$ Cahna–Ingolda–Preloga: dwa starsze podstawniki po tej samej stronie = **$Z$**, po przeciwnych = **$E$**.)*

**Właściwości fizyczne izomerów *cis* i *trans* są RÓŻNE!** Na przykład *cis*-1,2-dichloroeten ma niezerowy moment dipolowy ($\mu > 0$, polaryzacje wiązań $\text{C}-\text{Cl}$ sumują się), przez co ma **wyższą temperaturę wrzenia** ($60\,^\circ\text{C}$ wobec $48\,^\circ\text{C}$ dla niepolarnego *trans*). Z kolei bardziej symetryczne cząsteczki *trans* ściślej upakowują się w sieci krystalicznej, więc zwykle mają **wyższą temperaturę topnienia** (np. *trans*-but-2-en topi się w $-106\,^\circ\text{C}$, a *cis*-but-2-en w $-139\,^\circ\text{C}$; jeszcze wyraźniej w kwasie fumarowym $287\,^\circ\text{C}$ wobec maleinowego $135\,^\circ\text{C}$).

## 3. Izomeria optyczna: chiralność, centrum C*, enancjomery, diastereoizomery i związki *mezo*

Wróćmy do dłoni z początku lekcji. Sprawdź na modelu, czy cząsteczkę da się nałożyć na jej odbicie w lustrze.

```scene
model: chemia/chiralnosc-i-fischer
title: Czy odbicie lustrzane da się nałożyć na oryginał
caption: 'Model kulkowo-pręcikowy: szara kulka to atom węgla, pozostałe kulki to podstawniki (z podpisami). Przeciągnij po scenie, żeby obrócić widok. Przełącznik przesuwa odbicie na oryginał, suwak obraca odbicie wokół wiązania z górnym podstawnikiem.'
height: 500
markers: false
params: { tryb: lustro, czasteczka: mlekowy }
controls:
  - id: czasteczka
    label: Cząsteczka
    type: choice
    options: [{ value: mlekowy, label: kwas mlekowy }, { value: propan-2-ol, label: propan-2-ol }]
  - { id: nakladanie, label: Przesuń odbicie na oryginał, type: toggle, value: false }
  - { id: proba, label: Obrót odbicia, type: slider, min: 0, max: 360, step: 30, value: 0, unit: '°' }
steps:
  - title: Cząsteczka i jej odbicie
    text: 'Kwas mlekowy: przy środkowym atomie węgla są cztery różne podstawniki: $-\text{H}$, $-\text{OH}$, $-\text{CH}_3$ i $-\text{COOH}$. Z prawej jego odbicie w lustrze – każdy atom leży tak samo daleko od lustra, tylko po drugiej stronie.'
    state: { czasteczka: mlekowy, nakladanie: false, proba: 0 }
    camera: [3.4, 2.2, 9.4]
    target: [0, 0, 0]
  - title: Próba nałożenia
    text: 'Przesuwamy odbicie na oryginał (podpisy odbicia są różowe). Grupy $-\text{COOH}$ i $-\text{CH}_3$ trafiają na swoje miejsca, ale $-\text{H}$ i $-\text{OH}$ są zamienione: pokrywają się tylko 2 z 4 podstawników.'
    state: { czasteczka: mlekowy, nakladanie: true, proba: 0 }
    camera: [0.4, 1.9, 7.2]
    target: [-1.75, 0, 0]
  - title: Obrót nie pomaga
    text: 'Obracamy odbicie wokół wiązania $\text{C}-\text{COOH}$. Trzy pozostałe podstawniki przechodzą co $120^\circ$ na kolejne miejsca, ale w odbiciu ich kolejność wokół osi jest odwrócona. Przy żadnym ustawieniu nie pokrywa się więcej niż 2 z 4.'
    state: { czasteczka: mlekowy, nakladanie: true, proba: 120 }
    camera: [0.4, 1.9, 7.2]
    target: [-1.75, 0, 0]
  - title: Enancjomery i atom C*
    text: 'Odbicie kwasu mlekowego to więc inna cząsteczka – jego **enancjomer**. Cząsteczka, której nie da się nałożyć na odbicie, jest **chiralna**. Tu sprawia to atom węgla z czterema różnymi podstawnikami: centrum chiralności $\text{C}^*$.'
    state: { czasteczka: mlekowy, nakladanie: false, proba: 0 }
    camera: [3.4, 2.2, 9.4]
    target: [0, 0, 0]
  - title: Propan-2-ol – dwie jednakowe grupy
    text: 'Środkowy atom C propan-2-olu ma dwie grupy $-\text{CH}_3$. Po przesunięciu odbicia pokrywają się znów tylko 2 z 4 podstawników – ale spróbujmy obrotu wokół wiązania $\text{C}-\text{H}$.'
    state: { czasteczka: propan-2-ol, nakladanie: true, proba: 0 }
    camera: [0.4, 1.9, 7.2]
    target: [-1.75, 0, 0]
  - title: Pełne pokrycie – cząsteczka achiralna
    text: 'Po obrocie o $240^\circ$ pokrywają się wszystkie 4 podstawniki: odbicie to ta sama cząsteczka. Propan-2-ol jest achiralny, bo jego środkowy atom C ma dwa jednakowe podstawniki.'
    state: { czasteczka: propan-2-ol, nakladanie: true, proba: 240 }
    camera: [0.4, 1.9, 7.2]
    target: [-1.75, 0, 0]
  - title: Twoja kolej
    text: 'Wybierz kwas mlekowy, włącz przesunięcie odbicia i przesuwaj suwak obrotu co $30^\circ$. Ile podstawników pokrywa się w najlepszym ustawieniu?'
    state: { czasteczka: mlekowy, nakladanie: true, proba: 0 }
parts:
  - id: centrum
    name: Atom węgla sp³
    text: 'Cztery wiązania pojedyncze skierowane do naroży czworościanu (ok. $109{,}5^\circ$). Gdy wszystkie cztery podstawniki są różne, to centrum chiralności $\text{C}^*$.'
  - id: podstawniki
    name: Podstawniki
    text: 'Atomy lub grupy atomów połączone z atomem węgla. Liczy się cała grupa, nie tylko pierwszy atom.'
  - id: lustro
    name: Lustro
    text: 'Płaszczyzna odbicia. Odbicie zachowuje odległości od lustra, ale zamienia prawą stronę z lewą.'
  - id: odbicie
    name: Odbicie lustrzane
    text: 'Gdy nie da się go nałożyć na oryginał żadnym obrotem, oryginał i odbicie to para enancjomerów.'
```

```callout
kind: definicja
title: 'Chiralność i asymetryczny atom węgla (centrum stereogeniczne C*)'
text: |
  - **Cząsteczka chiralna** to taka, której nie można nałożyć przez obrót w przestrzeni na jej własne odbicie lustrzane (nie ma wewnętrznej płaszczyzny symetrii $\sigma$).
  - **Asymetryczny atom węgla (centrum chiralności, $\text{C}^*$)** to atom węgla o hybrydyzacji **$sp^3$** (cztery wiązania pojedyncze) połączony z **czterema różnymi podstawnikami** (atomami lub całymi grupami atomów).
```

Przejdź przez sprawdzony, czterokrokowy algorytm wyszukiwania centrów chiralności $\text{C}^*$, który eliminuje najczęstsze błędy maturalne:

```steps
title: 'Algorytm wyznaczania asymetrycznych atomów węgla (C*) w cząsteczce'
steps:
  - title: 'Krok 1: Natychmiast odrzuć atomy węgla, które NIE mogą być C*'
    text: 'Centrum chiralności **nigdy** nie może być atomem węgla tworzącym wiązanie wielokrotne ($\text{C}=\text{C}$, $\text{C}=\text{O}$, $\text{C}\equiv\text{C}$, pierścień benzenowy – hybrydyzacja $sp^2$ lub $sp$) ani atomem węgla z co najmniej dwoma jednakowymi podstawnikami (wszystkie grupy $-\text{CH}_3$, $-\text{CH}_2-$, $-\text{CF}_2-$ odpadają z miejsca!).'
  - title: 'Krok 2: Wypisz cztery CAŁE podstawniki przy każdym pozostałym atomie C'
    text: 'Nie zatrzymuj się na pierwszym sąsiednim atomie! W butan-2-olu $\text{CH}_3-\text{CH(OH)}-\text{CH}_2\text{CH}_3$ atom $\text{C}2$ łączy się z dwoma atomami węgla, ale całe grupy są **różne**: $-\text{CH}_3 \neq -\text{CH}_2\text{CH}_3$ (pozostałe dwa to $-\text{H}$ i $-\text{OH}$). Zatem $\text{C}2$ **jest** centrum chiralności!'
  - title: 'Krok 3: W pierścieniu idź w OBIE strony jednocześnie'
    text: 'Aby sprawdzić atom węgla w pierścieniu, porównaj dwie ścieżki biegnące po obwodzie pierścienia (zgodnie i przeciwnie do ruchu wskazówek zegara). Jeśli obie ścieżki są identyczne (jak w 1-metylocykloheksanie czy 4-metylocykloheksanolu), atom węgla **nie jest** chiralny. Jeśli ścieżki się różnią (jak przy $\text{C}1$ i $\text{C}2$ w 2-metylocykloheksanolu) – atom **jest** centrum $\text{C}^*$.'
  - title: 'Krok 4: Gdy cząsteczka ma 2 lub więcej centrów C*, sprawdź symetrię (związek mezo!)'
    text: 'Obecność jednego $\text{C}^*$ gwarantuje chiralność (dokładnie $2$ enancjomery). Przy $n \ge 2$ centrach maksymalna liczba stereoizomerów wynosi $2^n$, ale jeśli cząsteczka ma wewnętrzną płaszczyznę symetrii $\sigma$, jeden z układów staje się achiralnym **związkiem mezo** i rzeczywista liczba stereoizomerów jest mniejsza niż $2^n$!'
done: 'Ten 4-krokowy schemat działa niezawodnie dla alkanów, alkoholi, hydroksykwasów, aminokwasów i cukrów!'
```

### Cztery fundamentalne pojęcia stereoizomerii optycznej

1. **Enancjomery (izomery optyczne stanowiące parę odbić lustrzanych):**
   - Nie nakładają się na siebie w przestrzeni.
   - Mają **identyczne** skalarne właściwości fizyczne (taka sama $T_{\text{topn}}$, $T_{\text{wrz}}$, gęstość, rozpuszczalność w wodzie i innych achiralnych rozpuszczalnikach) oraz takie same właściwości chemiczne wobec reagentów achiralnych.
   - Różnią się **kierunkiem skręcania płaszczyzny światła spolaryzowanego liniowo** (o ten sam kąt bezwzględny $|\alpha|$: jeden jest **prawoskrętny (+)**, drugi **lewoskrętny (–)**) oraz oddziaływaniem z innymi cząsteczkami chiralnymi (enzymy, receptory, katalizatory chiralne).
2. **Mieszanina racemiczna (racemat, oznaczana $(±)$):**
   - **Równomolowa ($50\% : 50\%$)** mieszanina obu enancjomerów tego samego związku.
   - Jest **optycznie nieczynna** ($\alpha = 0^\circ$), ponieważ skręcenia światła w prawo i w lewo dokładnie się znoszą (kompensacja zewnętrzna).
3. **Diastereoizomery:**
   - Stereoizomery, które **nie** są swoimi odbiciami lustrzanymi (występują w związkach z co najmniej dwoma centrami $\text{C}^*$, gdy przy jednym centrum konfiguracja ulega odwróceniu, a przy drugim zostaje taka sama – oraz jako izomery *cis–trans*).
   - Mają **różne** właściwości fizyczne ($T_{\text{topn}}$, $T_{\text{wrz}}$, rozpuszczalność, wartości skręcalności właściwej), dlatego **można je rozdzielać zwykłymi metodami fizycznymi** (krystalizacją, destylacją, chromatografią achiralną).
4. **Związek *mezo* – klasyk maturalny: kwas winowy (kwas 2,3-dihydroksybutanodiowy):**
   - Kwas winowy $\text{HOOC}-\overset{*}{\text{C}}\text{H(OH)}-\overset{*}{\text{C}}\text{H(OH)}-\text{COOH}$ ma $n = 2$ centra stereogeniczne, więc z reguły $2^n$ spodziewalibyśmy się $4$ stereoizomerów.
   - Tymczasem istnieją tylko **3 stereoizomery**:
     1. para enancjomerów: kwas **(+)-winowy** ($T_{\text{topn}} = 170\,^\circ\text{C}$, skręca w prawo) i kwas **(–)-winowy** ($T_{\text{topn}} = 170\,^\circ\text{C}$, skręca w lewo o ten sam kąt),
     2. **kwas *mezo*-winowy** ($T_{\text{topn}} = 140\,^\circ\text{C}$, optycznie **nieczynny**!): ma obie grupy $-\text{OH}$ po tej samej stronie projekcji Fischera, dzięki czemu w połowie wiązania $\text{C}2-\text{C}3$ przebiega **wewnętrzna płaszczyzna symetrii $\sigma$** – górna połówka cząsteczki jest lustrzanym odbiciem dolnej (kompensacja wewnętrzna!). Cząsteczka jest nakładalna na swoje odbicie lustrzane, czyli jest **achiralna**.
   - Relacja: kwas *mezo*-winowy jest **diastereoizomerem** zarówno kwasu (+)-winowego, jak i kwasu (–)-winowego!

## 4. Projekcja Fischera – jak poprawnie rysować, czytać i porównywać wzory

**Projekcja Fischera** to płaski, ściśle skodyfikowany sposób przedstawiania trójwymiarowych cząsteczek chiralnych (szczególnie hydroksykwasów, aminokwasów i cukrów).

```scene
model: chemia/chiralnosc-i-fischer
title: Od modelu przestrzennego do projekcji Fischera
caption: 'Limonkowe wiązania wychodzą do patrzącego, szare przerywane – za płaszczyznę kartki. Przełącznik spłaszcza model do kartki. Kąty w modelu ustawiono pod projekcję (umownie). Przeciągnij po scenie, żeby obrócić widok.'
height: 500
markers: false
params: { tryb: fischer, czasteczka: mlekowy }
controls:
  - id: czasteczka
    label: Cząsteczka
    type: choice
    options: [{ value: mlekowy, label: kwas mlekowy }, { value: mezo, label: kwas mezo-winowy }, { value: winowy, label: 'kwas winowy (forma czynna)' }]
  - { id: splaszcz, label: Spłaszcz do kartki, type: toggle, value: false }
steps:
  - title: Kwas mlekowy w przestrzeni
    text: 'Cząsteczkę ustawiamy tak: łańcuch ($-\text{COOH}$ u góry, $-\text{CH}_3$ na dole) odchyla się od patrzącego, a $-\text{H}$ i $-\text{OH}$ wychodzą do patrzącego jak ręce otwarte do przytulenia.'
    state: { czasteczka: mlekowy, splaszcz: false }
    camera: [3.6, 1.7, 6.4]
    target: [0, 0, 0]
  - title: Widok z przodu
    text: 'Patrzymy dokładnie z przodu. Atom $\text{C}^*$ leży na przecięciu linii, wiązania poziome biegną do nas, pionowe – od nas.'
    state: { czasteczka: mlekowy, splaszcz: false }
    camera: [0, 0, 8]
    target: [0, 0, 0]
  - title: Spłaszczenie – projekcja Fischera
    text: 'Spłaszczamy model do kartki i zostaje krzyż. To wzór A z przykładu 3: $-\text{COOH}$ u góry, $-\text{CH}_3$ na dole, $-\text{H}$ z lewej, $-\text{OH}$ z prawej. Co było przed kartką, a co za nią, mówi już tylko umowa.'
    state: { czasteczka: mlekowy, splaszcz: true }
    camera: [0, 0, 8]
    target: [0, 0, 0]
  - title: Kwas mezo-winowy – dwa centra C*
    text: 'Dwa atomy $\text{C}^*$ jeden nad drugim, przy obu grupa $-\text{OH}$ z prawej. Limonkowa płaszczyzna między C2 i C3 dzieli cząsteczkę na połówki: górna jest odbiciem dolnej.'
    state: { czasteczka: mezo, splaszcz: false }
    camera: [3.6, 1.1, 7.6]
    target: [0, -0.55, 0]
  - title: Płaszczyzna symetrii – związek mezo
    text: 'Cząsteczka z wewnętrzną płaszczyzną symetrii nakłada się na swoje odbicie lustrzane, więc jest achiralna – mimo dwóch atomów $\text{C}^*$. W projekcji Fischera widać to od razu: obie grupy $-\text{OH}$ po tej samej stronie.'
    state: { czasteczka: mezo, splaszcz: true }
    camera: [0, -0.6, 9.6]
    target: [0, -0.6, 0]
  - title: Forma czynna optycznie
    text: 'Tu grupa $-\text{OH}$ przy C2 jest z prawej, a przy C3 z lewej. Ta sama płaszczyzna (różowa) nie jest już płaszczyzną symetrii: cząsteczka jest chiralna i ma swój enancjomer.'
    state: { czasteczka: winowy, splaszcz: false }
    camera: [3.6, 1.1, 7.6]
    target: [0, -0.55, 0]
  - title: Twoja kolej
    text: 'Spłaszcz formę czynną i porównaj jej krzyż z kwasem mezo-winowym. Gdzie stoją grupy $-\text{OH}$ i co z tego wynika dla płaszczyzny symetrii?'
    state: { czasteczka: winowy, splaszcz: false }
parts:
  - id: centrum
    name: Atom C* (centrum chiralności)
    text: 'W projekcji Fischera leży na przecięciu linii pionowej i poziomej; symbolu C się tam nie pisze.'
  - id: wiazania-poziome
    name: Wiązania poziome
    text: 'Wychodzą przed płaszczyznę kartki, do patrzącego.'
  - id: wiazania-pionowe
    name: Wiązania pionowe
    text: 'Biegną za płaszczyznę kartki, od patrzącego. Łańcuch główny rysujemy pionowo, z $\text{C}1$ u góry.'
  - id: podstawniki
    name: Podstawniki
    text: 'Zamiana miejscami dwóch podstawników przy jednym atomie $\text{C}^*$ daje enancjomer.'
  - id: plaszczyzna-symetrii
    name: Płaszczyzna między C2 i C3
    text: 'W kwasie mezo-winowym to płaszczyzna symetrii (cząsteczka achiralna), w formie czynnej – nie.'
```

```steps
title: 'Zasady rysowania i porównywania wzorów w projekcji Fischera'
steps:
  - title: 'Zasada 1: Konwencja „muszki” (co do Ciebie, a co od Ciebie)'
    text: 'Centrum chiralności $\text{C}^*$ leży na przecięciu linii pionowej i poziomej (nie wpisuje się tam litery $\text{C}$). **Wiązania poziome** (lewo–prawo) wystają **przed płaszczyznę kartki (do obserwatora – jak ręce otwarte do przytulenia)**, natomiast **wiązania pionowe** (góra–dół) kierują się **za płaszczyznę kartki (od obserwatora)**.'
  - title: 'Zasada 2: Orientacja łańcucha węglowego'
    text: 'Główny łańcuch węglowy rysujemy zawsze w **pionie**, umieszczając na samej **górze atom węgla o najwyższym stopniu utlenienia ($\text{C}1$)** – najczęściej grupę $-\text{COOH}$ (w kwasach i aminokwasach) albo $-\text{CHO}$ (w aldozach).'
  - title: 'Zasada 3: Jak narysować enancjomer i diastereoizomer?'
    text: 'Aby uzyskać **enancjomer**, odbij cały wzór w pionowym lustrze – zamień miejscami lewe i prawe podstawniki przy **wszystkich** centrach $\text{C}^*$ jednocześnie. Aby uzyskać **diastereoizomer** (w związku z $\ge 2$ centrami $\text{C}^*$), zamień lewą z prawą przy **jednym** centrum, a przy drugim zostaw bez zmian.'
  - title: 'Zasada 4: Dozwolone i ZABRONIONE manipulacje przy porównywaniu dwóch wzorów'
    text: '• **Obrót w płaszczyźnie kartki o $180^\circ$** $\Rightarrow$ daje **TEN SAM** stereoizomer (dozwolone!).<br>• **Obrót w płaszczyźnie o $90^\circ$ lub $270^\circ$** $\Rightarrow$ zamienia kliny z przerywanymi i daje **ENANCJOMER** (nie wolno traktować jako tej samej cząsteczki!).<br>• **Wyjęcie z płaszczyzny (odwrócenie jak naleśnika)** $\Rightarrow$ daje **ENANCJOMER**.<br>• **Jedna zamiana pary podstawników** przy $\text{C}^*$ daje **ENANCJOMER**, a **parzysta liczba zamian ($2, 4, \dots$)** daje **TEN SAM** związek!'
done: 'Wskazówka na przyszłe działy (aminokwasy i cukry): gdy w projekcji Fischera z $-\text{COOH}$/$-\text{CHO}$ na górze kluczowa grupa ($-\text{OH}$ lub $-\text{NH}_2$) przy najniższym $\text{C}^*$ stoi po **prawej**, związek należy do szeregu **D**, a gdy po **lewej** – do szeregu **L**!'
```

## 5. Przykłady analizy stereochemicznej krok po kroku

```derivation
title: 'Przykład 1 – Sprawdzanie warunków izomerii geometrycznej (cis–trans)'
intro: 'Oceń, które z podanych związków występują w postaci izomerów geometrycznych *cis–trans*, i uzasadnij odpowiedź: a) pent-2-en, b) 2-metylobut-2-en, c) 1,3-dimetylocyklobutan.'
parts:
  - label: 'a) Pent-2-en'
    task: '\text{CH}_3-\text{CH}=\text{CH}-\text{CH}_2\text{CH}_3'
    idea: 'Sprawdź osobno parę podstawników przy $\text{C}2$ oraz parę podstawników przy $\text{C}3$.'
    steps:
      - eq: '\text{Przy C2:}\ (-\text{H}) \neq (-\text{CH}_3);\qquad \text{przy C3:}\ (-\text{H}) \neq (-\text{CH}_2\text{CH}_3)'
        op: 'Oba warunki (wiązanie $\text{C}=\text{C}$ + różne podstawniki przy obu atomach) są spełnione'
    final: '\text{TAK – istnieje } cis\text{-pent-2-en i } trans\text{-pent-2-en}'
  - label: 'b) 2-metylobut-2-en'
    task: '(\text{CH}_3)_2\text{C}=\text{CH}-\text{CH}_3'
    idea: 'Sprawdź, czy przy każdym z atomów wiązania podwójnego podstawniki są różne.'
    steps:
      - eq: '\text{Przy C2:}\ (-\text{CH}_3) = (-\text{CH}_3)\quad (\text{dwa identyczne podstawniki!})'
        op: 'Drugi warunek jest niespełniony – zamiana podstawników przy $\text{C}2$ daje tę samą cząsteczkę'
    final: '\text{NIE – brak izomerii } cis\text{–}trans'
  - label: 'c) 1,3-dimetylocyklobutan'
    task: '\text{Pierścień cyklobutanu z grupami } -\text{CH}_3\ \text{przy C1 i C3}'
    idea: 'Pierścień czteroczłonowy blokuje rotację; sprawdź, czy dwa atomy pierścienia mają różne podstawniki nad i pod płaszczyzną.'
    steps:
      - eq: '\text{Przy C1:}\ (-\text{H}) \neq (-\text{CH}_3);\qquad \text{przy C3:}\ (-\text{H}) \neq (-\text{CH}_3)'
        op: 'Obie grupy $-\text{CH}_3$ mogą leżeć po tej samej (*cis*) lub przeciwnej (*trans*) stronie pierścienia'
    final: '\text{TAK – istnieje } cis\text{- i } trans\text{-1,3-dimetylocyklobutan}'
```

```derivation
title: 'Przykład 2 – Wyznaczanie centrów chiralności i liczby stereoizomerów optycznych'
intro: 'Wskaż wszystkie asymetryczne atomy węgla ($\text{C}^*$) i określ liczbę stereoizomerów optycznych dla: a) kwasu mlekowego (kwasu 2-hydroksypropanowego), b) 3-chlorobutan-2-olu, c) kwasu winowego (kwasu 2,3-dihydroksybutanodiowego).'
parts:
  - label: 'a) Kwas mlekowy'
    task: '\text{CH}_3-\text{CH(OH)}-\text{COOH}'
    idea: 'Atom $\text{C}1$ ma wiązanie $\text{C}=\text{O}$ ($sp^2$), $\text{C}3$ ma trzy atomy $\text{H}$ – kandydatem jest tylko $\text{C}2$.'
    steps:
      - eq: '\text{Podstawniki przy C2:}\ -\text{H},\ -\text{OH},\ -\text{CH}_3,\ -\text{COOH}\quad (\text{4 różne!})'
        op: 'Mamy $n = 1$ centrum stereogeniczne $\Rightarrow 2^1 = 2$ stereoizomery (jedna para enancjomerów)'
    final: 'n = 1\ (\text{C2}),\quad 2\ \text{enancjomery}'
  - label: 'b) 3-chlorobutan-2-ol'
    task: '\text{CH}_3-\overset{*}{\text{C}}\text{H(OH)}-\overset{*}{\text{C}}\text{H(Cl)}-\text{CH}_3'
    idea: 'Sprawdź $\text{C}2$ i $\text{C}3$ oraz upewnij się, czy dwie połówki cząsteczki mogą być symetryczne.'
    steps:
      - eq: '\text{C2:}\ (-\text{H}, -\text{OH}, -\text{CH}_3, -\text{CH(Cl)CH}_3);\quad \text{C3:}\ (-\text{H}, -\text{Cl}, -\text{CH}_3, -\text{CH(OH)CH}_3)'
        op: 'Podstawniki przy $\text{C}2$ ($-\text{OH}$) i $\text{C}3$ ($-\text{Cl}$) są różne $\Rightarrow$ brak wewnętrznej płaszczyzny symetrii (brak formy *mezo*!)'
      - eq: 'N = 2^2 = 4\ \text{stereoizomery (2 pary enancjomerów)}'
    final: 'n = 2\ (\text{C2, C3}),\quad 4\ \text{stereoizomery optycznie czynne}'
  - label: 'c) Kwas winowy'
    task: '\text{HOOC}-\overset{*}{\text{C}}\text{H(OH)}-\overset{*}{\text{C}}\text{H(OH)}-\text{COOH}'
    idea: 'Oba centra $\text{C}2$ i $\text{C}3$ mają identyczny zestaw typów podstawników ($-\text{H}, -\text{OH}, -\text{COOH}$), więc pojawia się achiralny izomer *mezo*!'
    steps:
      - eq: 'n = 2\ \text{centra, ale układ z dwoma } -\text{OH}\ \text{po tej samej stronie ma płaszczyznę symetrii }\sigma'
        op: 'Dwa lustrzane obrazy tego układu są identyczne (kwas *mezo*-winowy), więc $4 - 1 = 3$ stereoizomery'
    final: 'n = 2,\quad 3\ \text{stereoizomery (2 enancjomery + 1 achiralny związek mezo)}'
```

```derivation
title: 'Przykład 3 – Porównywanie dwóch projekcji Fischera metodą parzystości zamian'
intro: 'Dany jest wzór kwasu mlekowego w projekcji Fischera (zapis skrócony: góra / dół / lewo / prawo): Wzór A ma $(\text{góra: } -\text{COOH},\ \text{dół: } -\text{CH}_3,\ \text{lewo: } -\text{H},\ \text{prawo: } -\text{OH})$, a Wzór B ma $(\text{góra: } -\text{CH}_3,\ \text{dół: } -\text{OH},\ \text{lewo: } -\text{COOH},\ \text{prawo: } -\text{H})$. Rozstrzygnij, czy A i B przedstawiają ten sam związek, czy parę enancjomerów.'
task: '\text{Relacja między projekcją A i projekcją B kwasu mlekowego}'
idea: 'Przekształć Wzór B we Wzór A za pomocą kolejnych zamian par podstawników przy $\text{C}^*$. Parzysta liczba zamian = ten sam związek; nieparzysta liczba zamian = enancjomery!'
steps:
  - label: 'Stan wyjściowy – Wzór B'
    eq: '(\text{G: } \text{CH}_3,\ \text{D: } \text{OH},\ \text{L: } \text{COOH},\ \text{P: } \text{H})'
    op: 'Zamiana 1: zamieniamy $\text{G}$ ($\text{CH}_3$) z $\text{L}$ ($\text{COOH}$), aby $-\text{COOH}$ trafiło na górę jak we Wzorze A'
    why: 'Jedna zamiana odwraca konfigurację na przeciwną (daje enancjomer).'
  - label: 'Po 1. zamianie'
    eq: '(\text{G: } \text{COOH},\ \text{D: } \text{OH},\ \text{L: } \text{CH}_3,\ \text{P: } \text{H})'
    op: 'Zamiana 2: zamieniamy $\text{D}$ ($\text{OH}$) z $\text{L}$ ($\text{CH}_3$), aby $-\text{CH}_3$ trafiło na dół'
  - label: 'Po 2. zamianie'
    eq: '(\text{G: } \text{COOH},\ \text{D: } \text{CH}_3,\ \text{L: } \text{OH},\ \text{P: } \text{H})'
    op: 'Zamiana 3: zamieniamy $\text{L}$ ($\text{OH}$) z $\text{P}$ ($\text{H}$), aby otrzymać dokładny układ Wzoru A'
  - label: 'Po 3. zamianie – dokładny Wzór A'
    eq: '(\text{G: } \text{COOH},\ \text{D: } \text{CH}_3,\ \text{L: } \text{H},\ \text{P: } \text{OH}) \equiv \text{Wzór A}'
    op: 'Zliczamy liczbę wykonanych zamian: $3$ (liczba nieparzysta!)'
final: '\text{3 zamiany (nieparzysta liczba)} \implies \text{A i B są parą ENANCJOMERÓW}'
result: 'Metoda parzystości zamian działa bezbłędnie bez konieczności wyobrażania sobie modelu 3D w głowie – zawsze sprowadź jedną projekcję do drugiej i sprawdź parzystość liczby zamian!'
```

## 6. Ćwiczenia samodzielne

```reveal
title: 'Zadanie 1 – Najprostszy chiralny alkan i najprostszy chiralny alkohol'
prompt: 'Podaj wzory półstrukturalne i nazwy systematyczne: a) alkanu o najmniejszej liczbie atomów węgla, który wykazuje izomerię optyczną, b) alkoholu o najmniejszej liczbie atomów węgla, który wykazuje izomerię optyczną.'
hint: 'W alkanie cztery różne podstawniki przy $\text{C}^*$ to same grupy alkilowe i atom wodoru: $-\text{H}$, $-\text{CH}_3$, $-\text{C}_2\text{H}_5$ oraz $-\text{C}_3\text{H}_7$. W alkoholu jedno miejsce zajmuje grupa $-\text{OH}$!'
answer: |
  - **a) Najprostszy chiralny alkan (7 atomów $\text{C}$):** przy $\text{C}^*$ muszą stać cztery różne grupy: $-\text{H}$, $-\text{CH}_3$, $-\text{CH}_2\text{CH}_3$ i $-\text{CH}_2\text{CH}_2\text{CH}_3$. Jest to **3-metyloheksan**:

  $$
  \text{CH}_3-\text{CH}_2-\overset{*}{\text{C}}\text{H(CH}_3)-\text{CH}_2-\text{CH}_2-\text{CH}_3
  $$

  - **b) Najprostszy chiralny alkohol (4 atomy $\text{C}$):** przy $\text{C}^*$ stoją $-\text{H}$, $-\text{OH}$, $-\text{CH}_3$ i $-\text{CH}_2\text{CH}_3$. Jest to **butan-2-ol**:

  $$
  \text{CH}_3-\overset{*}{\text{C}}\text{H(OH)}-\text{CH}_2-\text{CH}_3
  $$
```

```reveal
title: 'Zadanie 2 – Czy 1,2-dichlorocykloheksan ma związek mezo?'
prompt: 'Związek 1,2-dichlorocykloheksan istnieje jako izomer *cis* i izomer *trans*. Rozstrzygnij, który z nich jest **achiralnym związkiem *mezo*** (optycznie nieczynnym mimo dwóch centrów $\text{C}^*$), a który występuje jako **para enancjomerów**.'
hint: 'Wyobraź sobie płaski pierścień sześcioczłonowy i sprawdź, w którym układzie (oba $-\text{Cl}$ po tej samej stronie czy po przeciwnych) płaszczyzna przechodząca przez środek wiązania $\text{C}1-\text{C}2$ jest płaszczyzną symetrii.'
answer: |
  - ***cis*-1,2-dichlorocykloheksan** ma oba atomy chloru po tej samej stronie pierścienia $\Rightarrow$ przez środek wiązań $\text{C}1-\text{C}2$ i $\text{C}4-\text{C}5$ przechodzi wewnętrzna płaszczyzna symetrii $\sigma$. Jest to więc **achiralny związek *mezo*** (optycznie nieczynny!).
  - ***trans*-1,2-dichlorocykloheksan** ma jeden atom chloru nad płaszczyzną, a drugi pod płaszczyzną pierścienia $\Rightarrow$ brak płaszczyzny symetrii! Istnieje w postaci **pary enancjomerów** (optycznie czynnych).
```

```reveal
title: 'Zadanie 3 – Rozdzielanie mieszaniny stereoizomerów'
prompt: 'W kolbie I znajduje się mieszanina kwasu (+)-winowego i kwasu (–)-winowego (mieszanina racemiczna), a w kolbie II – mieszanina kwasu (+)-winowego i kwasu *mezo*-winowego. Którą z tych mieszanin można rozdzielić za pomocą zwykłej krystalizacji frakcyjnej z wody (bez użycia chiralnych odczynników)? Odpowiedź uzasadnij.'
hint: 'Porównaj relację między składnikami w obu kolbach: enancjomery kontra diastereoizomery.'
answer: |
  Zwykłą krystalizacją frakcyjną z wody można rozdzielić wyłącznie zawartość **kolby II**.
  - **Uzasadnienie:** kwas (+)-winowy i kwas *mezo*-winowy są **diastereoizomerami**, więc mają **różne właściwości fizyczne** (m.in. różną rozpuszczalność w wodzie i różną temperaturę topnienia: $170\,^\circ\text{C}$ wobec $140\,^\circ\text{C}$). Natomiast składniki kolby I to **enancjomery**, które mają identyczną rozpuszczalność w achiralnym rozpuszczalniku (wodzie) i krystalizują razem.
```

## 7. Utrwalenie – pojęcia stereochemii

```match
title: 'Połącz pojęcie stereochemiczne z jego ścisłą charakterystyką'
pairs:
  - left: 'Enancjomery'
    right: 'Nienakładalne odbicia lustrzane; identyczna $T_{\text{wrz}}$, przeciwne znaki skręcania światła'
  - left: 'Diastereoizomery'
    right: 'Stereoizomery niebędące odbiciami lustrzanymi; różne $T_{\text{topn}}$ i rozpuszczalność'
  - left: 'Mieszanina racemiczna'
    right: 'Równomolowa ($50:50$) mieszanina obu enancjomerów; optycznie nieczynna'
  - left: 'Związek *mezo*'
    right: 'Ma $\ge 2$ centra $\text{C}^*$ i wewnętrzną płaszczyznę symetrii $\sigma$; cząsteczka achiralna'
  - left: 'Obrót projekcji Fischera o $180^\circ$ w płaszczyźnie'
    right: 'Dozwolona operacja – przedstawia dokładnie TEN SAM stereoizomer'
  - left: 'Obrót projekcji Fischera o $90^\circ$ w płaszczyźnie'
    right: 'Odwraca orientację 3D – przedstawia ENANCJOMER wyjściowej cząsteczki'
```

```flashcards
title: 'Fiszki – pułapki maturalne ze stereoizomerii'
cards:
  - front: 'Czy każda cząsteczka posiadająca asymetryczne atomy węgla $\text{C}^*$ jest chiralna?'
    back: 'NIE! Wyjątkiem są **związki *mezo*** (np. kwas *mezo*-winowy), które mają $\ge 2$ centra $\text{C}^*$, ale także wewnętrzną płaszczyznę symetrii $\sigma$, przez co są achiralne.'
  - front: 'Dlaczego w projekcji Fischera wiązania poziome odpowiadają klinom (do obserwatora)?'
    back: 'Taka jest sztywna definicja Fischera: łańcuch główny w pionie wygina się od obserwatora, a podstawniki po bokach wystają ku obserwatorowi.'
  - front: 'Czy izomery *cis*-but-2-en i *trans*-but-2-en są enancjomerami czy diastereoizomerami?'
    back: 'Są **diastereoizomerami** – mają tę samą konstytucję, inne ułożenie przestrzenne i NIE są swoimi odbiciami lustrzanymi (mają różne $T_{\text{topn}}$ i $T_{\text{wrz}}$).'
  - front: 'Ile stereoizomerów ma kwas 2,3-dihydroksybutanodiowy (kwas winowy)?'
    back: 'Dokładnie **3**: para enancjomerów (+)-winowy i (–)-winowy oraz achiralny kwas *mezo*-winowy.'
```

## Sprawdź się

```quiz
title: 'Sprawdź się – izomeria geometryczna, optyczna i projekcja Fischera'
questions:
  - question: 'Który z poniższych alkenów wykazuje **izomerię geometryczną (*cis–trans*)**?'
    options:
      - text: 'Hept-3-en'
        correct: true
      - text: 'Pent-1-en'
        feedback: 'W pent-1-enie przy atomie $\text{C}1$ stoją dwa jednakowe atomy wodoru ($\text{CH}_2=$) – brak izomerii *cis–trans*.'
      - text: '2-metylobut-2-en'
        feedback: 'Przy atomie $\text{C}2$ stoją dwie identyczne grupy metylowe ($-\text{CH}_3$) – brak izomerii *cis–trans*.'
      - text: 'Propen'
        feedback: 'Propen ($\text{CH}_2=\text{CH}-\text{CH}_3$) ma dwa atomy $\text{H}$ przy $\text{C}1$.'
    explanation: 'W hept-3-enie ($\text{CH}_3\text{CH}_2-\text{CH}=\text{CH}-\text{CH}_2\text{CH}_2\text{CH}_3$) przy obu atomach wiązania $\text{C}=\text{C}$ stoją po dwa różne podstawniki ($-\text{H}$ i grupa alkilowa).'
  - question: 'Ile asymetrycznych atomów węgla ($\text{C}^*$) znajduje się w cząsteczce **3-metylopentan-2-olu** ($\text{CH}_3-\text{CH(OH)}-\text{CH(CH}_3)-\text{CH}_2-\text{CH}_3$)?'
    options:
      - text: '$2$'
        correct: true
      - text: '$1$'
        feedback: 'Sprawdź zarówno atom $\text{C}2$ (z grupą $-\text{OH}$), jak i atom $\text{C}3$ (z grupą $-\text{CH}_3$): oba mają po $4$ różne podstawniki!'
      - text: '$3$'
        feedback: 'Atomy $\text{C}1$, $\text{C}5$ i grupa metylowa to grupy $-\text{CH}_3$, a $\text{C}4$ to $-\text{CH}_2-$ – żaden z nich nie jest chiralny.'
      - text: '$0$'
        feedback: 'Cząsteczka jest chiralna i ma dwa centra stereogeniczne.'
    explanation: 'Centrami chiralności są $\text{C}2$ ($-\text{H}, -\text{OH}, -\text{CH}_3, -\text{CH(CH}_3)\text{C}_2\text{H}_5$) oraz $\text{C}3$ ($-\text{H}, -\text{CH}_3, -\text{C}_2\text{H}_5, -\text{CH(OH)CH}_3$). Związek ma $2^2 = 4$ stereoizomery.'
  - question: 'Które stwierdzenie poprawnie opisuje **parę enancjomerów**?'
    options:
      - text: 'Mają identyczną temperaturę wrzenia i rozpuszczalność w wodzie, ale skręcają płaszczyznę światła spolaryzowanego o ten sam kąt w przeciwnych kierunkach.'
        correct: true
      - text: 'Mają różne temperatury topnienia, dlatego łatwo rozdzielić je przez krystalizację z wody.'
        feedback: 'Różne temperatury topnienia i rozpuszczalności w achiralnych rozpuszczalnikach mają **diastereoizomery**, nie enancjomery.'
      - text: 'Ich równomolowa mieszanina skręca płaszczyznę światła spolaryzowanego dwukrotnie silniej niż czysty enancjomer.'
        feedback: 'Równomolowa mieszanina enancjomerów (racemat) jest optycznie **nieczynna** ($\alpha = 0^\circ$).'
      - text: 'Zawsze zawierają co najmniej dwa asymetryczne atomy węgla.'
        feedback: 'Wystarczy jedno centrum chiralności (np. kwas mlekowy lub butan-2-ol).'
    explanation: 'Enancjomery są nienakładalnymi odbiciami lustrzanymi – wszystkie właściwości skalarne w środowisku achiralnym mają identyczne, a różnią się znakiem skręcalności optycznej i oddziaływaniami chiralnymi.'
  - question: 'Która operacja wykonana na poprawnym wzorze w projekcji Fischera daje wzór **TEGO SAMEGO** stereoizomeru?'
    options:
      - text: 'Obrót całego wzoru w płaszczyźnie kartki o $180^\circ$ (albo dwukrotna zamiana par podstawników przy $\text{C}^*$).'
        correct: true
      - text: 'Obrót całego wzoru w płaszczyźnie kartki o $90^\circ$.'
        feedback: 'Obrót o $90^\circ$ zamienia wiązania poziome (kliny) z pionowymi (przerywanymi) i daje **enancjomer**.'
      - text: 'Jednokrotna zamiana miejscami podstawnika lewego i prawego.'
        feedback: 'Jedna zamiana pary podstawników daje zawsze **enancjomer**.'
      - text: 'Odbicie wzoru w pionowym lustrze.'
        feedback: 'Odbicie lustrzane chiralnej cząsteczki to jej **enancjomer**.'
    explanation: 'W projekcji Fischera konfigurację zachowuje obrót o $180^\circ$ w płaszczyźnie rysunku oraz każda parzysta liczba zamian par podstawników przy centrum chiralności.'
  - question: 'Kwas *mezo*-winowy jest optycznie nieczynny, ponieważ:'
    options:
      - text: 'posiada wewnętrzną płaszczyznę symetrii $\sigma$, przez co jest nakładalny na swoje odbicie lustrzane (cząsteczka achiralna).'
        correct: true
      - text: 'nie zawiera żadnego asymetrycznego atomu węgla.'
        feedback: 'Kwas *mezo*-winowy zawiera aż **dwa** asymetryczne atomy węgla ($\text{C}2$ i $\text{C}3$)!'
      - text: 'jest mieszaniną równomolową kwasu (+)-winowego i (–)-winowego.'
        feedback: 'Mieszanina racemiczna składa się z dwóch różnych związków; kwas *mezo*-winowy to **jedna czysta substancja** (kompensacja wewnętrzna w jednej cząsteczce).'
      - text: 'zawiera wiązanie podwójne $\text{C}=\text{C}$ w konfiguracji *trans*.'
        feedback: 'Kwas winowy jest związkiem nasyconym (hydroksykwasem), nie ma wiązania $\text{C}=\text{C}$.'
    explanation: 'W cząsteczce kwasu *mezo*-winowego dwie połówki są swoimi odbiciami lustrzanymi (wewnętrzna płaszczyzna symetrii $\sigma$), więc cząsteczka jako całość jest achiralna i optycznie nieczynna.'
```

```callout
kind: podsumowanie
title: 'Podsumowanie'
text: |
  - **Izomeria geometryczna (*cis–trans*)** wymaga braku swobodnej rotacji ($\text{C}=\text{C}$ lub pierścień) oraz dwóch różnych podstawników przy obu sztywnych atomach węgla ($a \neq b$ i $c \neq d$); izomery *cis* i *trans* są diastereoizomerami o różnych właściwościach fizycznych.
  - **Chiralność** wynika z braku wewnętrznej płaszczyzny symetrii (najczęściej przez obecność asymetrycznego atomu węgla $\text{C}^*$ o hybrydyzacji $sp^3$ z czterema różnymi podstawnikami).
  - **Enancjomery** to nienakładalne odbicia lustrzane (ta sama $T_{\text{wrz}}$, przeciwne skręcanie światła), **racemat** to ich optycznie nieczynna mieszanina $50:50$, **diastereoizomery** nie są odbiciami lustrzanymi (różne właściwości fizyczne), a **związki *mezo*** (np. kwas *mezo*-winowy) są achiralne mimo obecności $\ge 2$ centrów $\text{C}^*$.
  - **Projekcja Fischera:** główny łańcuch pionowo z $\text{C}1$ na górze, wiązania poziome do obserwatora, pionowe od obserwatora; konfigurację zachowuje obrót o $180^\circ$ w płaszczyźnie i parzysta liczba zamian podstawników.
```
