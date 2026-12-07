---
title: "Właściwości fizyczne związków organicznych oraz typy i mechanizmy reakcji (SR, AE, SE, SN)"
requirements: ["XII.6", "XII.7"]
minutes: 45
status: recenzja
goals:
  - 'wyjaśnisz wpływ długości łańcucha węglowego, rozgałęzień oraz rodzaju grup funkcyjnych (i stereoizomerii) na temperaturę wrzenia, temperaturę topnienia i rozpuszczalność związków organicznych w wodzie,'
  - 'sklasyfikujesz reakcje organiczne ze względu na typ procesu: substytucję, addycję, eliminację, polimeryzację oraz kondensację (polikondensację),'
  - 'odróżnisz rozpad homolityczny wiązania (powstawanie rodników) od rozpadu heterolitycznego (powstawanie karbokationów, elektrofilów i nukleofilów),'
  - 'przypiszesz kluczowym reakcjom chemii organicznej odpowiedni mechanizm ($S_R$, $A_E$, $S_E$ lub $S_N$) i wskażesz czynnik atakujący.'
keywords: [temperatura wrzenia, rozpuszczalność, wiązania wodorowe, siły dyspersyjne, substytucja, addycja, eliminacja, polimeryzacja, polikondensacja, rozpad homolityczny, rozpad heterolityczny, rodnik, karbokation, elektrofil, nukleofil, mechanizmy reakcji]
---

## Dlaczego kwas octowy wrze w 118 °C, a butan o niemal identycznej masie molowej już w −0,5 °C?

Cząsteczka kwasu octowego ($M = 60\ \text{g/mol}$) i cząsteczka butanu ($M = 58\ \text{g/mol}$) ważą prawie tyle samo, a mimo to różnica ich temperatur wrzenia przekracza $118$ stopni! Z kolei w reakcjach chemicznych ten sam brom ($\text{Br}_2$) reaguje z metanem dopiero po naświetleniu UV, z etenem błyskawicznie w ciemności, a z benzenem dopiero w obecności katalizatora $\text{FeBr}_3$ – i za każdym razem zachodzi zupełnie inny **mechanizm**. W tej lekcji połączysz budowę cząsteczek z ich właściwościami fizycznymi oraz zbudujesz „mapę drogową” wszystkich typów i mechanizmów reakcji organicznych, z których będziesz korzystać w całym kursie chemii organicznej klasy III i IV.

```recap
title: 'Zanim zaczniesz – przypomnij sobie podstawy z klasy II'
prompt: 'Jeśli chcesz odświeżyć wiązania wodorowe, polarność fragmentów cząsteczki i regułę „podobne rozpuszcza podobne”, skorzystaj z kart poniżej.'
tabs:
  - label: Wiązania wodorowe i wrzenie
    text: 'Międzycząsteczkowe wiązania wodorowe (między atomem $\text{H}$ związanym z $\text{O}$, $\text{N}$ lub $\text{F}$ a wolną parą $\text{O}$, $\text{N}$, $\text{F}$ sąsiedniej cząsteczki) silnie podnoszą temperaturę wrzenia.'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/wiazania-wodorowe-i-wlasciwosci-fizyczne
    linkLabel: 'Wróć do wiązań wodorowych (klasa II)'
  - label: Fragmenty polarne i niepolarne
    text: 'Grupy $-\text{OH}$, $-\text{COOH}$ i $-\text{NH}_2$ są hydrofilowe (lubią wodę), natomiast długi łańcuch węglowodorowy jest hydrofobowy.'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/fragmenty-polarne-i-niepolarne
    linkLabel: 'Wróć do fragmentów polarnych i niepolarnych'
  - label: Reguła rozpuszczalności
    text: 'Substancje polarne (szczególnie tworzące wiązania wodorowe z wodą) rozpuszczają się dobrze w wodzie, a niepolarne – w rozpuszczalnikach niepolarnych (np. heksanie).'
    link: /lekcja/pp2026-lo-2-chemia-podstawowy/laboratorium-rozpuszczalnosci-organicznej
    linkLabel: 'Wróć do laboratorium rozpuszczalności'
```

## 1. Wpływ budowy cząsteczek na właściwości fizyczne

### A. Wpływ rodzaju grupy funkcyjnej (dla związków o zbliżonej masie molowej)

Aby zagotować ciecz, trzeba dostarczyć energii na rozerwanie **oddziaływań międzycząsteczkowych** (nigdy nie zrywamy wiązań kowalencyjnych wewnątrz cząsteczki!). Dla związków o porównywalnej masie molowej ($M \approx 58\text{–}60\ \text{g/mol}$) obowiązuje wyraźna hierarchia sił:

| Związek (klasa) | Wzór półstrukturalny | $M$ [$\text{g/mol}$] | Dominujące oddziaływania międzycząsteczkowe | $T_{\text{wrz}}$ | Rozpuszczalność w $\text{H}_2\text{O}$ |
| :--- | :--- | :---: | :--- | :---: | :--- |
| **Butan** (alkan) | $\text{CH}_3\text{CH}_2\text{CH}_2\text{CH}_3$ | $58$ | Wyłącznie słabe siły dyspersyjne (Londona) | $-0{,}5\,^\circ\text{C}$ | Praktycznie nierozpuszczalny |
| **Eter etylowo-metylowy** | $\text{CH}_3\text{OCH}_2\text{CH}_3$ | $60$ | Słabe dipol–dipol + dyspersyjne (brak wiązań $\text{H}$ między sobą!) | $+7{,}4\,^\circ\text{C}$ | Słabo rozpuszczalny |
| **Propanal** (aldehyd) | $\text{CH}_3\text{CH}_2\text{CHO}$ | $58$ | Dipol–dipol (silnie polarna grupa $\text{C}=\text{O}$) | $+49\,^\circ\text{C}$ | Dobrze rozpuszczalny (akceptor wiązań $\text{H}$ z $\text{H}_2\text{O}$) |
| **Propanon / aceton** (keton) | $\text{CH}_3\text{COCH}_3$ | $58$ | Dipol–dipol (nieco większy moment dipolowy niż aldehyd) | $+56\,^\circ\text{C}$ | Miesza się w każdym stosunku |
| **Propan-1-ol** (alkohol) | $\text{CH}_3\text{CH}_2\text{CH}_2\text{OH}$ | $60$ | **Wiązania wodorowe** ($\text{O}-\text{H}\cdots\text{O}$) | $+97\,^\circ\text{C}$ | Miesza się w każdym stosunku |
| **Kwas etanowy / octowy** | $\text{CH}_3\text{COOH}$ | $60$ | **Podwójne wiązania wodorowe (trwałe cykliczne dimery!)** | **$+118\,^\circ\text{C}$** | Miesza się w każdym stosunku |

Porównaj w scenie trzy związki o tej samej masie cząsteczkowej (60 u): propan-1-ol i kwas octowy z tabeli oraz mrówczan metylu – ester, izomer kwasu octowego bez grupy $-\text{OH}$.

```scene
model: chemia/wiazania-wodorowe-i-wrzenie
title: Ta sama masa, różne temperatury wrzenia
caption: 'Kilka cząsteczek w naczyniu (umownie: szara kulka to atom C razem z jego atomami H). Kropkowane linie to wiązania wodorowe. Suwak zmienia temperaturę; powyżej temperatury wrzenia cząsteczki rozlatują się, ale same pozostają całe.'
height: 470
params: { substancja: ester, temperatura: 20 }
controls:
  - id: substancja
    label: Substancja
    type: choice
    options: [{ value: ester, label: mrówczan metylu }, { value: propanol, label: propan-1-ol }, { value: kwas, label: kwas octowy }]
  - { id: temperatura, label: Temperatura, type: slider, min: -100, max: 300, step: 2, value: 20, unit: '°C' }
steps:
  - title: Mrówczan metylu – bez wiązań wodorowych
    text: 'W estrze żaden atom H nie jest związany z tlenem, więc cząsteczki nie tworzą między sobą wiązań wodorowych. Trzymają je tylko oddziaływania dipol–dipol i dyspersyjne.'
    state: { substancja: ester, temperatura: 20 }
    focus: czasteczka
  - title: Wrze już w 32 °C
    text: 'W $40\,^\circ\text{C}$ mrówczan metylu jest już gazem. Wiązania kowalencyjne w cząsteczkach zostają całe – zrywają się tylko słabe oddziaływania między cząsteczkami.'
    state: { substancja: ester, temperatura: 40 }
    focus: termometr
  - title: Propan-1-ol – wiązania wodorowe
    text: 'Ta sama masa, ale grupa $-\text{OH}$: atom $\text{H}^{\delta+}$ jednej cząsteczki przyciąga wolną parę atomu $\text{O}^{\delta-}$ sąsiedniej (kropkowane linie). Propan-1-ol wrze dopiero w $97\,^\circ\text{C}$.'
    state: { substancja: propanol, temperatura: 20, ladunki: true }
    focus: wiazanie-wodorowe
  - title: Kwas octowy – dimery
    text: 'Grupa $-\text{COOH}$ ma jednocześnie donor ($-\text{OH}$) i akceptor ($\text{C}=\text{O}$) wiązania wodorowego. Dwie cząsteczki spinają się dwoma mostkami w cykliczny dimer, stąd $T_{\text{wrz}} = 118\,^\circ\text{C}$.'
    state: { substancja: kwas, temperatura: 20, ladunki: true }
    focus: wiazanie-wodorowe
  - title: Twoja kolej
    text: 'Ustaw $100\,^\circ\text{C}$ i przełączaj trzy substancje. Która jest jeszcze cieczą i dlaczego?'
    state: { substancja: propanol, temperatura: 100 }
parts:
  - id: czasteczka
    name: Cząsteczka
    text: 'Wiązania kowalencyjne (pełne kreski) wewnątrz cząsteczki pozostają nienaruszone podczas wrzenia.'
  - id: grupa-oh
    name: Grupa hydroksylowa –OH
    text: 'Silnie spolaryzowane wiązanie $\text{O}^{\delta-}-\text{H}^{\delta+}$ – donor i akceptor wiązania wodorowego.'
  - id: wiazanie-wodorowe
    name: Wiązanie wodorowe
    text: 'Kierunkowe oddziaływanie międzycząsteczkowe – słabsze od wiązania kowalencyjnego, ale wyraźnie silniejsze od sił Londona.'
  - id: termometr
    name: Temperatura wrzenia
    text: 'Mrówczan metylu ok. $32\,^\circ\text{C}$, propan-1-ol $97\,^\circ\text{C}$, kwas octowy $118\,^\circ\text{C}$.'
  - id: odczyty
    name: Odczyty
    text: 'Masa cząsteczkowa liczona z atomów i liczba wiązań wodorowych na rysunku.'
```

### B. Długość łańcucha węglowego, rozgałęzienia i stereoizomeria

1. **Wzrost długości łańcucha w szeregu homologicznym:**
   - **Temperatura wrzenia rośnie** regularnie (większa masa molowa i większa powierzchnia kontaktu $\Rightarrow$ silniejsze siły dyspersyjne Londona).
   - **Rozpuszczalność w wodzie maleje** (np. metanol, etanol i propan-1-ol mieszają się z wodą bez ograniczeń, butan-1-ol rozpuszcza się średnio, a heksan-1-ol prawie wcale – niepolarny „ogon” hydrofobowy przeważa nad jedną polarną grupą $-\text{OH}$!).
2. **Rozgałęzienie łańcucha (porównanie izomerów łańcuchowych, np. $\text{C}_5\text{H}_{12}$):**
   - **Temperatura wrzenia MALEJE** wraz ze wzrostem rozgałęzienia:

$$
\text{pentan}\ (36{,}1\,^\circ\text{C}) > \text{2-metylobutan}\ (27{,}8\,^\circ\text{C}) > \text{2,2-dimetylopropan}\ (9{,}5\,^\circ\text{C})
$$

     *Dlaczego?* Rozgałęziona cząsteczka ma kształt zbliżony do kuli, czyli **mniejszą powierzchnię styku** z sąsiednimi cząsteczkami $\Rightarrow$ słabsze siły dyspersyjne Londona.
   - *(Ciekawostka CKE o temperaturze topnienia: kulisty, wysoce symetryczny 2,2-dimetylopropan bardzo dobrze upakowuje się w sieci krystalicznej, więc jego $T_{\text{topn}} = -16{,}6\,^\circ\text{C}$ jest znacznie **wyższa** niż u liniowego pentanu $-129{,}7\,^\circ\text{C}$!)*
3. **Porównanie stereoizomerów:**
   - **Enancjomery** mają **identyczne** $T_{\text{topn}}$, $T_{\text{wrz}}$, gęstość i rozpuszczalność w achiralnych rozpuszczalnikach.
   - **Diastereoizomery** (w tym izomery geometryczne *cis–trans*) mają **różne** $T_{\text{topn}}$, $T_{\text{wrz}}$ i rozpuszczalność.

## 2. Pięć typów reakcji organicznych ze względu na rodzaj procesu

| Typ procesu | Na czym polega zmiana w cząsteczce? | Klasyczny przykład równania |
| :--- | :--- | :--- |
| **1. Substytucja (podstawienie, $S$)** | Wymiana atomu lub grupy atomów na inny atom lub grupę (powstaje produkt główny + mały produkt uboczny); rząd wiązań przy węglu się nie zmienia. | $\text{CH}_4 + \text{Cl}_2 \xrightarrow{h\nu} \text{CH}_3\text{Cl} + \text{HCl}$<br>$\text{C}_6\text{H}_6 + \text{Br}_2 \xrightarrow{\text{FeBr}_3} \text{C}_6\text{H}_5\text{Br} + \text{HBr}$ |
| **2. Addycja (przyłączenie, $A$)** | Rozerwanie wiązania wielokrotnego ($\pi$) i przyłączenie dwóch atomów/grup z utworzeniem **jednego** produktu (bez produktu ubocznego!). | $\text{CH}_2=\text{CH}_2 + \text{Br}_2 \longrightarrow \text{CH}_2\text{Br}-\text{CH}_2\text{Br}$ |
| **3. Eliminacja ($E$)** | Odwrotność addycji – odszczepienie małej cząsteczki ($\text{H}_2\text{O}$, $\text{HX}$, $\text{H}_2$) od jednej cząsteczki z utworzeniem wiązania wielokrotnego $\text{C}=\text{C}$. | $\text{CH}_3\text{CH}_2\text{OH} \xrightarrow{\text{H}_2\text{SO}_4,\ T} \text{CH}_2=\text{CH}_2 + \text{H}_2\text{O}$<br>$\text{CH}_3\text{CH}_2\text{Br} + \text{KOH}_{\text{(alk.)}} \to \text{CH}_2=\text{CH}_2 + \text{KBr} + \text{H}_2\text{O}$ |
| **4. Polimeryzacja (addycyjna)** | Wielokrotna addycja cząsteczek nienasyconego monomeru w długi łańcuch polimeru **bez produktu ubocznego**. | $n\,\text{CH}_2=\text{CH}_2 \xrightarrow{p,\ T,\ \text{kat.}} -(\text{CH}_2-\text{CH}_2)_n-$ |
| **5. Kondensacja i polikondensacja** | Łączenie dwóch (lub wielu) cząsteczek z wydzieleniem małej cząsteczki ubocznej (zwykle $\text{H}_2\text{O}$, rzadziej $\text{HCl}$ lub $\text{NH}_3$). | $\text{CH}_3\text{COOH} + \text{C}_2\text{H}_5\text{OH} \xrightleftharpoons{\text{H}_2\text{SO}_4} \text{CH}_3\text{COOC}_2\text{H}_5 + \text{H}_2\text{O}$ |

## 3. Rozpad wiązania (homolityczny vs heterolityczny) oraz elektrofile i nukleofile

Wiązanie kowalencyjne $\text{A}:\text{B}$ (jedna wspólna para elektronowa) może pęknąć na dwa zasadniczo różne sposoby:

```scene
model: chemia/rodnik-rozpad-wiazania
title: Dokąd idą elektrony pękającego wiązania
caption: 'Niebieskie kropki to wspólna para elektronowa wiązania (pozostałe elektrony walencyjne pominięto). Półstrzałka oznacza ruch jednego elektronu, pełna strzałka – ruch pary. Grupa (CH₃)₃C to jedna kulka z podpisem.'
height: 480
markers: false
params: { rodzaj: homo, etap: 0 }
controls:
  - id: rodzaj
    label: Wiązanie
    type: choice
    options: [{ value: homo, label: 'Cl–Cl (światło)' }, { value: hetero, label: '(CH₃)₃C–Br (polarny rozpuszczalnik)' }]
  - { id: etap, label: Rozerwij wiązanie, type: toggle, value: false }
steps:
  - title: Wiązanie niepolarne Cl–Cl
    text: 'Oba atomy chloru przyciągają wspólną parę tak samo mocno. Dwie półstrzałki pokazują, że przy rozpadzie każdy atom zabierze po jednym elektronie.'
    state: { rodzaj: homo, etap: false }
    focus: para-elektronowa
  - title: Dwa rodniki
    text: 'Po rozpadzie homolitycznym przy każdym atomie zostaje jeden niesparowany elektron. Powstają dwa elektrycznie obojętne, bardzo reaktywne rodniki $\text{Cl}^\bullet$.'
    state: { rodzaj: homo, etap: true }
    focus: produkty
  - title: Wiązanie spolaryzowane C–Br
    text: 'Brom jest bardziej elektroujemny niż węgiel, więc para jest przesunięta w jego stronę ($\text{C}^{\delta+}$, $\text{Br}^{\delta-}$). Pełna strzałka: cała para przejdzie do atomu bromu.'
    state: { rodzaj: hetero, etap: false }
    focus: para-elektronowa
  - title: Karbokation i anion
    text: 'Po rozpadzie heterolitycznym brom zabiera obie kropki i staje się anionem $\text{Br}^-$. Atom węgla zostaje z sekstetem elektronów i pustym orbitalem – to karbokation $(\text{CH}_3)_3\text{C}^+$.'
    state: { rodzaj: hetero, etap: true }
    focus: produkty
  - title: Twoja kolej
    text: 'Przełączaj oba rodzaje rozpadu. Który produkt może być elektrofilem, a który nukleofilem?'
    state: { rodzaj: hetero, etap: true }
parts:
  - id: para-elektronowa
    name: Para elektronowa wiązania
    text: 'Dwie kropki między atomami. Sposób, w jaki się rozdziela, decyduje o rodzaju produktów.'
  - id: produkty
    name: Produkty rozpadu
    text: 'Homolityczny – dwa rodniki (obojętne). Heterolityczny – kation i anion.'
  - id: warunki
    name: Warunki
    text: 'Rozpadowi homolitycznemu sprzyjają wiązania niepolarne i światło, heterolitycznemu – wiązania spolaryzowane i polarne rozpuszczalniki.'
```

1. **Rozpad homolityczny (symetryczny):** każdy atom zabiera po **jednym** elektronie ze wspólnej pary. Powstają elektrycznie obojętne, niezwykle reaktywne **rodniki** (drobiny z niesparowanym elektronem). Sprzyjają mu wiązania niepolarne, wysoka temperatura i promieniowanie UV ($h\nu$):

$$
\text{Cl}:\text{Cl} \xrightarrow{h\nu} \text{Cl}^\bullet + \text{Cl}^\bullet
$$

2. **Rozpad heterolityczny (niesymetryczny):** cała para elektronowa przechodzi do bardziej elektroujemnego atomu. Powstaje para **jonów** (kation i anion) – w tym kluczowe w chemii organicznej **karbokationy** ($\text{R}_3\text{C}^+$, z pustym orbitalem i sekstetem elektronów). Sprzyjają mu wiązania spolaryzowane i polarne rozpuszczalniki (np. woda, alkohole):

$$
(\text{CH}_3)_3\text{C}:\text{Br} \longrightarrow (\text{CH}_3)_3\text{C}^+ + :\text{Br}^-
$$

   *Zapamiętaj już teraz kolejność trwałości karbokationów (wykorzystasz ją w regule Markownikowa!):*

$$
\underbrace{\text{R}_3\text{C}^+}_{3^\circ} > \underbrace{\text{R}_2\text{CH}^+}_{2^\circ} > \underbrace{\text{RCH}_2^+}_{1^\circ} > \text{CH}_3^+
$$

```callout
kind: definicja
title: 'Elektrofil (E⁺) kontra nukleofil (Nu⁻ / Nu:)'
text: |
  - **Elektrofil** (gr. *lubiący elektrony*) to drobina z **niedoborem elektronów** (ładunek dodatni lub $\delta^+$, pusty orbital), która jest **akceptorem pary elektronowej** (kwas Lewisa) i atakuje miejsca bogate w elektrony (np. wiązania $\pi$ w alkenach i arenie). Przykłady: $\text{H}^+$, $\text{NO}_2^+$, $\text{Br}^+$ (z $\text{Br}_2/\text{FeBr}_3$), $\text{R}^+$, $\text{SO}_3$.
  - **Nukleofil** (gr. *lubiący jądro dodatnie*) to drobina z **nadmiarem elektronów** (wolna para elektronowa lub ładunek ujemny), która jest **donorem pary elektronowej** (zasada Lewisa) i atakuje centra o ładunku dodatnim lub $\delta^+$ (np. węgiel w $\text{R}^{\delta+}-\text{Br}^{\delta-}$). Przykłady: $\text{OH}^-$, $\text{CN}^-$, $\text{Br}^-$, $\text{Cl}^-$, $\text{H}_2\text{O}$, $\text{NH}_3$, $\text{ROH}$.
```

## 4. Cztery główne mechanizmy reakcji organicznych (SR, AE, SE, SN)

Symbol mechanizmu łączy wielką literę **typu reakcji** ($S$ – substytucja, $A$ – addycja) z indeksem oznaczającym **rodzaj czynnika atakującego** ($R$ – rodnik, $E$ – elektrofil, $N$ – nukleofil):

| Symbol | Pełna nazwa mechanizmu | Dla jakiej klasy substratów? | Krótki schemat przebiegu i typowe warunki |
| :---: | :--- | :--- | :--- |
| **$S_R$** | **Substytucja rodnikowa** | **Alkany** (oraz łańcuch boczny toluenu!) | Warunki: światło $h\nu$ lub wysoka $T$. Trzy etapy: **inicjacja** (rozpad homolityczny $\text{Cl}_2 \to 2\text{Cl}^\bullet$), **propagacja** (łańcuchowe odrywanie $\text{H}$ i tworzenie $\text{R}-\text{Cl}$), **terminacja** (łączenie rodników). |
| **$A_E$** | **Addycja elektrofilowa** | **Alkeny i alkiny** (wiązania $\pi$ bogate w elektrony!) | Ciemność, bez katalizatora świetlnego. Najpierw elektrofil ($\text{H}^+$ z $\text{HBr}$ albo spolaryzowany $\text{Br}^{\delta+}$ z $\text{Br}_2$) atakuje chmurę $\pi$, tworząc trwalszy **karbokation** (reguła Markownikowa!), który potem przyłącza nukleofil ($\text{Br}^-$). |
| **$S_E$** | **Substytucja elektrofilowa** | **Areny** (benzen, toluen, fenol) | Katalizator (np. $\text{FeBr}_3$, stęż. $\text{H}_2\text{SO}_4$). Elektrofil ($\text{Br}^+$, $\text{NO}_2^+$) atakuje sekstet $\pi$ pierścienia, po czym odszczepia się $\text{H}^+$, **odtwarzając trwały układ aromatyczny** (dlatego benzen ulega substytucji, a nie addycji!). |
| **$S_N$** | **Substytucja nukleofilowa** | **Fluorowcopochodne** ($\text{R}^{\delta+}-\text{X}^{\delta-}$) oraz alkohole z $\text{HX}$ | Nukleofil ($\text{OH}^-$, $\text{NH}_3$, $\text{CN}^-$ w środowisku wodnym!) atakuje dodatnio spolaryzowany atom węgla i wypycha grupę odchodzącą ($\text{Br}^-$, $\text{Cl}^-$): $\text{CH}_3\text{CH}_2\text{Br} + \text{OH}^- \xrightarrow{\text{H}_2\text{O}} \text{CH}_3\text{CH}_2\text{OH} + \text{Br}^-$. |

```callout
kind: uwaga
title: 'Pułapka maturalna: środowisko wodne vs alkoholowe dla R–Br + KOH!'
text: |
  Ten sam bromoetan z wodorotlenkiem potasu daje dwa różne produkty w zależności od rozpuszczalnika:
  - **$\text{KOH(aq)}$ (roztwór wodny)** $\Rightarrow$ przeważa **substytucja nukleofilowa ($S_N$)** dająca alkohol: $\text{CH}_3\text{CH}_2\text{Br} + \text{OH}^- \xrightarrow{\text{H}_2\text{O}} \text{CH}_3\text{CH}_2\text{OH} + \text{Br}^-$.
  - **$\text{KOH(alk.)}$ (roztwór etanolowy, ogrzewanie)** $\Rightarrow$ przeważa **eliminacja ($E$)** dająca alken: $\text{CH}_3\text{CH}_2\text{Br} + \text{KOH} \xrightarrow{\text{etanol},\ T} \text{CH}_2=\text{CH}_2 + \text{KBr} + \text{H}_2\text{O}$.
```

## 5. Przykłady analizy właściwości i mechanizmów krok po kroku

```derivation
title: 'Przykład 1 – Uporządkowanie związków według rosnącej temperatury wrzenia z uzasadnieniem'
intro: 'Ułóż w kolejności rosnącej temperatury wrzenia cztery związki o zbliżonej masie molowej: A) 2-metylopropan ($M = 58$), B) butan ($M = 58$), C) propan-1-ol ($M = 60$), D) propanal ($M = 58$). Uzasadnij każdą nierówność.'
task: 'T_{\text{wrz}}:\ \text{2-metylopropan, butan, propanal, propan-1-ol}'
idea: 'Najpierw oddziel cząsteczki niepolarne (wyłącznie siły Londona) od polarnych (dipol–dipol) i tworzących wiązania wodorowe. Między dwoma izomerycznymi alkanami porównaj stopień rozgałęzienia.'
steps:
  - label: 'Krok 1 – Porównanie dwóch alkanów (A i B)'
    eq: 'T_{\text{wrz}}(\text{2-metylopropan}) < T_{\text{wrz}}(\text{butan})'
    op: 'Rozgałęziony 2-metylopropan ($-11{,}7\,^\circ\text{C}$) ma mniejszą powierzchnię styku niż liniowy butan ($-0{,}5\,^\circ\text{C}$)'
    why: 'Mniejsza powierzchnia kontaktu oznacza słabsze siły dyspersyjne Londona między cząsteczkami.'
  - label: 'Krok 2 – Włączenie polarnego aldehydu (D)'
    eq: 'T_{\text{wrz}}(\text{butan}) < T_{\text{wrz}}(\text{propanal})'
    op: 'Propanal ($+49\,^\circ\text{C}$) ma silnie spolaryzowaną grupę karbonylową $\text{C}^{\delta+}=\text{O}^{\delta-}$ (oddziaływania dipol–dipol)'
  - label: 'Krok 3 – Najwyższa temperatura wrzenia dla alkoholu (C)'
    eq: 'T_{\text{wrz}}(\text{propanal}) < T_{\text{wrz}}(\text{propan-1-ol})'
    op: 'Cząsteczki propan-1-olu ($+97\,^\circ\text{C}$) tworzą między sobą silne wiązania wodorowe (propanal nie ma atomu $\text{H}$ przy tlenie!)'
final: '\text{2-metylopropan} < \text{butan} < \text{propanal} < \text{propan-1-ol}'
```

```derivation
title: 'Przykład 2 – Przebieg etapowy mechanizmów SR (metan + Cl₂) i AE (propen + HBr)'
intro: 'Rozpisz główne etapy mechanizmu rodnikowego ($S_R$) chlorowania metanu oraz elektrofilowego ($A_E$) przyłączania bromowodoru do propenu.'
parts:
  - label: 'a) Substytucja rodnikowa $S_R$: $\text{CH}_4 + \text{Cl}_2 \xrightarrow{h\nu} \text{CH}_3\text{Cl} + \text{HCl}$'
    task: '\text{Etapy } S_R:\ \text{inicjacja, propagacja, terminacja}'
    idea: 'Światło UV rozrywa homolitycznie słabsze wiązanie $\text{Cl}-\text{Cl}$, a powstały rodnik chlorowy napędza reakcję łańcuchową.'
    steps:
      - label: 'Inicjacja (rozpad homolityczny)'
        eq: '\text{Cl}_2 \xrightarrow{h\nu} 2\text{Cl}^\bullet'
        op: 'Rodnik $\text{Cl}^\bullet$ odrywa atom wodoru od metanu'
      - label: 'Propagacja (rozwinięcie łańcucha)'
        eq: '\text{CH}_4 + \text{Cl}^\bullet \longrightarrow \text{CH}_3^\bullet + \text{HCl}'
        op: 'Rodnik metylowy reaguje z kolejną cząsteczką $\text{Cl}_2$, regenerując $\text{Cl}^\bullet$'
      - eq: '\text{CH}_3^\bullet + \text{Cl}_2 \longrightarrow \text{CH}_3\text{Cl} + \text{Cl}^\bullet'
        op: 'Terminacja zachodzi przy zderzeniu dwóch dowolnych rodników (np. $2\text{CH}_3^\bullet \to \text{C}_2\text{H}_6$, $\text{CH}_3^\bullet + \text{Cl}^\bullet \to \text{CH}_3\text{Cl}$)'
    final: '\text{Mechanizm } S_R\ (\text{rozpad homolityczny, produkty pośrednie: rodniki})'
  - label: 'b) Addycja elektrofilowa $A_E$: $\text{CH}_3-\text{CH}=\text{CH}_2 + \text{HBr} \to \text{CH}_3-\text{CHBr}-\text{CH}_3$'
    task: '\text{Etapy } A_E:\ \text{atak elektrofila } \text{H}^+\ \text{i nukleofila } \text{Br}^-'
    idea: 'Najpierw elektrofil $\text{H}^+$ przyłącza się do $\text{C}1$, aby powstał trwalszy, drugorzędowy karbokation na $\text{C}2$, a dopiero potem dołącza nukleofil $\text{Br}^-$.'
    steps:
      - label: 'Etap 1 (wolny) – utworzenie trwalszego karbokationu $2^\circ$'
        eq: '\text{CH}_3-\text{CH}=\text{CH}_2 + \text{H}^+ \longrightarrow \text{CH}_3-\overset{+}{\text{C}}\text{H}-\text{CH}_3'
        op: 'Szybki atak anionu bromkowego (nukleofila) na dodatnio naładowany atom węgla'
        why: 'Karbokation drugorzędowy ($\text{CH}_3\text{CH}^+\text{CH}_3$) jest stabilniejszy od pierwszorzędowego ($\text{CH}_3\text{CH}_2\text{CH}_2^+$) – to fizyczne wyjaśnienie reguły Markownikowa!'
      - label: 'Etap 2 (szybki) – przyłączenie nukleofila'
        eq: '\text{CH}_3-\overset{+}{\text{C}}\text{H}-\text{CH}_3 + :\text{Br}^- \longrightarrow \text{CH}_3-\text{CH(Br)}-\text{CH}_3'
    final: '\text{Produkt główny: 2-bromopropan (mechanizm } A_E\text{)}'
```

## 6. Ćwiczenia samodzielne

```reveal
title: 'Zadanie 1 – Klasyfikacja czterech reakcji maturalnych (typ + mechanizm)'
prompt: 'Określ typ procesu (substytucja, addycja, eliminacja, kondensacja) oraz mechanizm ($S_R$, $A_E$, $S_E$, $S_N$ – tam, gdzie ma zastosowanie) dla następujących reakcji: a) $\text{C}_6\text{H}_6 + \text{HNO}_3 \xrightarrow{\text{H}_2\text{SO}_4} \text{C}_6\text{H}_5\text{NO}_2 + \text{H}_2\text{O}$, b) $\text{CH}_3\text{CH}_2\text{CH}_3 + \text{Br}_2 \xrightarrow{h\nu} \text{CH}_3\text{CHBrCH}_3 + \text{HBr}$, c) $\text{CH}_2=\text{CH}_2 + \text{H}_2\text{O} \xrightarrow{\text{H}^+} \text{CH}_3\text{CH}_2\text{OH}$, d) $\text{CH}_3\text{CH}_2\text{Cl} + \text{NaOH} \xrightarrow{\text{H}_2\text{O}} \text{CH}_3\text{CH}_2\text{OH} + \text{NaCl}$.'
hint: 'Zwróć uwagę na klasę substratu (aren, alkan, alken, fluorowcopochodna) oraz warunki nad strzałką ($h\nu$, kwasy, woda).'
answer: |
  - **a)** Nitrowanie benzenu: **substytucja elektrofilowa ($S_E$)** – czynnikiem atakującym jest kation nitroniowy $\text{NO}_2^+$ (elektrofil).
  - **b)** Bromowanie propanu przy udziale światła: **substytucja rodnikowa ($S_R$)** – rozpad homolityczny $\text{Br}_2$.
  - **c)** Uwodnienie etenu wobec jonów $\text{H}^+$: **addycja elektrofilowa ($A_E$)** – atak elektrofila $\text{H}^+$ na wiązanie $\pi$.
  - **d)** Hydroliza chloroetanu wodnym $\text{NaOH}$: **substytucja nukleofilowa ($S_N$)** – atak nukleofila $\text{OH}^-$ na atom węgla $\text{C}^{\delta+}-\text{Cl}^{\delta-}$.
```

```reveal
title: 'Zadanie 2 – Dlaczego kwas mrówkowy i octowy tworzą dimery?'
prompt: 'Pomiar masy molowej kwasu octowego w fazie gazowej tuż nad jego temperaturą wrzenia ($118\,^\circ\text{C}$) daje wynik bliski $120\ \text{g/mol}$, mimo że ze wzoru $\text{CH}_3\text{COOH}$ wynika $M = 60\ \text{g/mol}$. Wyjaśnij tę pozorną sprzeczność oraz jej wpływ na temperaturę wrzenia kwasów karboksylowych względem alkoholi o tej samej masie molowej.'
hint: 'Każda grupa $-\text{COOH}$ ma jednocześnie tlen karbonylowy (akceptor wiązania wodorowego) oraz grupę $-\text{OH}$ (donor wiązania wodorowego), co pozwala dwóm cząsteczkom „spiąć się” w parę.'
answer: |
  Dwie cząsteczki kwasu octowego łączą się ze sobą za pomocą **dwóch symetrycznych wiązań wodorowych** w trwały cykliczny **dimer** $(\text{CH}_3\text{COOH})_2$ o pozornej masie molowej $2 \cdot 60 = 120\ \text{g/mol}$, który nie rozpada się całkowicie nawet tuż po przejściu w stan pary! To dlatego kwasy karboksylowe mają zauważalnie wyższe temperatury wrzenia niż alkohole o porównywalnej masie molowej (np. kwas octowy $118\,^\circ\text{C}$ wobec propan-1-olu $97\,^\circ\text{C}$).
```

```reveal
title: 'Zadanie 3 – Rozpuszczalność alkoholi w wodzie i heksanie'
prompt: 'W trzech zlewczkach z wodą zmieszano równe objętości: 1) etanolu ($\text{C}_2\text{H}_5\text{OH}$), 2) dekan-1-olu ($\text{C}_{10}\text{H}_{21}\text{OH}$), 3) propano-1,2,3-triolu (glicerolu). Która z tych substancji **nie wymiesza się** z wodą, lecz utworzy osobną warstwę (i czy będzie to warstwa górna czy dolna, wiedząc, że $d_{\text{dekan-1-olu}} = 0{,}83\ \text{g/cm}^3$)? Odpowiedź uzasadnij.'
hint: 'Porównaj stosunek wielkości hydrofobowego łańcucha węglowodorowego do liczby hydrofilowych grup $-\text{OH}$.'
answer: |
  Osobną **górną** warstwę (ponieważ $0{,}83\ \text{g/cm}^3 < 1{,}00\ \text{g/cm}^3$) utworzy **dekan-1-ol** ($\text{C}_{10}\text{H}_{21}\text{OH}$).
  - **Uzasadnienie:** etanol (krótki łańcuch $\text{C}_2$) oraz glicerol (aż $3$ grupy $-\text{OH}$ na $3$ atomy węgla) tworzą liczne wiązania wodorowe z cząsteczkami wody i mieszają się z nią w każdym stosunku. W dekan-1-olu długi, niepolarny, hydrofobowy łańcuch dziesięciowęglowy dominuje nad jedną małą grupą $-\text{OH}$, przez co alkohol jest praktycznie nierozpuszczalny w wodzie (świetnie rozpuszcza się natomiast w niepolarnym heksanie).
```

## 7. Utrwalenie – mechanizmy i temperatury wrzenia

```match
title: 'Dopasuj przykład lub pojęcie do właściwego mechanizmu albo definicji'
pairs:
  - left: '$\text{CH}_4 + \text{Cl}_2 \xrightarrow{h\nu} \text{CH}_3\text{Cl} + \text{HCl}$'
    right: 'Substytucja rodnikowa ($S_R$) – rozpad homolityczny'
  - left: '$\text{CH}_2=\text{CH}_2 + \text{Br}_2 \to \text{CH}_2\text{Br}-\text{CH}_2\text{Br}$'
    right: 'Addycja elektrofilowa ($A_E$) – atak na elektrony $\pi$'
  - left: '$\text{C}_6\text{H}_6 + \text{Br}_2 \xrightarrow{\text{FeBr}_3} \text{C}_6\text{H}_5\text{Br} + \text{HBr}$'
    right: 'Substytucja elektrofilowa ($S_E$) – zachowanie aromatyczności'
  - left: '$\text{CH}_3\text{Br} + \text{OH}^- \xrightarrow{\text{H}_2\text{O}} \text{CH}_3\text{OH} + \text{Br}^-$'
    right: 'Substytucja nukleofilowa ($S_N$) – atak donora pary elektronowej'
  - left: '$\text{NO}_2^+,\ \text{H}^+,\ \text{Br}^+$'
    right: 'Elektrofile (akceptory pary elektronowej)'
  - left: '$\text{OH}^-,\ \text{CN}^-,\ \text{NH}_3$'
    right: 'Nukleofile (donory pary elektronowej)'
```

```order
title: 'Ułóż związki o masie molowej ok. 58–60 g/mol według ROSNĄCEJ temperatury wrzenia'
task: 'Ustaw od najniższej temperatury wrzenia (u góry) do najwyższej (na dole).'
items:
  - '2-metylopropan ($-11{,}7\,^\circ\text{C}$ – alkan rozgałęziony)'
  - 'Butan ($-0{,}5\,^\circ\text{C}$ – alkan liniowy)'
  - 'Propanon / aceton ($+56\,^\circ\text{C}$ – keton, dipol–dipol)'
  - 'Propan-1-ol ($+97\,^\circ\text{C}$ – alkohol, wiązania wodorowe)'
  - 'Kwas octowy ($+118\,^\circ\text{C}$ – kwas karboksylowy, dimery wodorowe)'
```

## Sprawdź się

```quiz
title: 'Sprawdź się – właściwości fizyczne i mechanizmy reakcji organicznych'
questions:
  - question: 'Dlaczego liniowy pentan wrze w $36\,^\circ\text{C}$, a jego rozgałęziony izomer 2,2-dimetylopropan już w $9{,}5\,^\circ\text{C}$?'
    options:
      - text: 'Kulisty, rozgałęziony 2,2-dimetylopropan ma mniejszą powierzchnię styku między cząsteczkami, co osłabia międzycząsteczkowe siły dyspersyjne.'
        correct: true
      - text: 'Pentan ma większą masę molową niż 2,2-dimetylopropan.'
        feedback: 'Oba związki są izomerami o wzorze $\text{C}_5\text{H}_{12}$ i mają identyczną masę molową ($72\ \text{g/mol}$).'
      - text: 'W pentanie występują wiązania wodorowe, a w 2,2-dimetylopropanie nie.'
        feedback: 'Alkany zawierają wyłącznie atomy $\text{C}$ i $\text{H}$ – żaden z nich nie tworzy wiązań wodorowych.'
      - text: 'W 2,2-dimetylopropanie łatwiej pękają wiązania kowalencyjne $\text{C}-\text{C}$ podczas wrzenia.'
        feedback: 'Wrzenie nie zrywa wiązań kowalencyjnych – pokonuje wyłącznie oddziaływania międzycząsteczkowe.'
    explanation: 'Przy tej samej masie molowej im bardziej rozgałęziony (kulisty) kształt ma cząsteczka alkanu, tym mniejsza jest powierzchnia kontaktu między sąsiednimi cząsteczkami i tym słabsze są siły dyspersyjne Londona.'
  - question: 'Czym różni się **polimeryzacja addycyjna** od **polikondensacji**?'
    options:
      - text: 'W polimeryzacji addycyjnej łańcuch powstaje przez rozerwanie wiązań wielokrotnych bez produktu ubocznego, a w polikondensacji reagują grupy funkcyjne z wydzieleniem małej cząsteczki ubocznej (np. $\text{H}_2\text{O}$).'
        correct: true
      - text: 'Polimeryzacja zachodzi tylko w organizmach żywych, a polikondensacja tylko w przemyśle.'
        feedback: 'Wręcz przeciwnie – białka i skrobia powstają w organizmach w drodze polikondensacji, a wiele tworzyw sztucznych w obu procesach.'
      - text: 'W polimeryzacji zawsze wydziela się woda, a w polikondensacji wodór.'
        feedback: 'W polimeryzacji addycyjnej nie wydziela się żaden produkt uboczny!'
      - text: 'Polimeryzacja wymaga co najmniej dwóch różnych monomerów, a polikondensacja zawsze jednego.'
        feedback: 'Polietylen powstaje z jednego monomeru (etenu), natomiast w polikondensacji biorą udział monomery z co najmniej dwiema grupami funkcyjnymi.'
    explanation: 'Kluczowym kryterium rozróżnienia jest produkt uboczny: brak produktu ubocznego = polimeryzacja addycyjna; wydzielanie małej cząsteczki ($\text{H}_2\text{O}$, $\text{HCl}$) = kondensacja / polikondensacja.'
  - question: 'Która z poniższych przemian przedstawia **rozpad homolityczny** wiązania kowalencyjnego?'
    options:
      - text: '$\text{Br}:\text{Br} \xrightarrow{h\nu} \text{Br}^\bullet + \text{Br}^\bullet$'
        correct: true
      - text: '$\text{H}:\text{Cl} \xrightarrow{\text{H}_2\text{O}} \text{H}^+ + :\text{Cl}^-$'
        feedback: 'Cała para elektronowa trafiła na atom chloru – to rozpad heterolityczny (jonowy).'
      - text: '$(\text{CH}_3)_3\text{C}:\text{Br} \longrightarrow (\text{CH}_3)_3\text{C}^+ + :\text{Br}^-$'
        feedback: 'Powstanie karbokationu i anionu bromkowego to przykład rozpadu heterolitycznego.'
      - text: '$\text{CH}_3\text{COOH} + \text{H}_2\text{O} \rightleftharpoons \text{CH}_3\text{COO}^- + \text{H}_3\text{O}^+$'
        feedback: 'Dysocjacja kwasu polega na heterolitycznym oderwaniu protonu $\text{H}^+$.'
    explanation: 'Rozpad homolityczny polega na równym podziale pary elektronowej między oba atomy – powstają elektrycznie obojętne rodniki z niesparowanym elektronem.'
  - question: 'Który zestaw zawiera WYŁĄCZNIE **elektrofile**?'
    options:
      - text: '$\text{H}^+,\ \text{NO}_2^+,\ \text{CH}_3^+$'
        correct: true
      - text: '$\text{OH}^-,\ \text{CN}^-,\ \text{NH}_3$'
        feedback: 'Wszystkie te drobiny mają wolną parę elektronową / ładunek ujemny – to klasyczne **nukleofile**.'
      - text: '$\text{Cl}^-,\ \text{H}_2\text{O},\ \text{NO}_2^+$'
        feedback: 'Jon $\text{Cl}^-$ i cząsteczka $\text{H}_2\text{O}$ są nukleofilami (donorami pary elektronowej).'
      - text: '$\text{Br}^\bullet,\ \text{CH}_3^\bullet,\ \text{OH}^-$'
        feedback: '$\text{Br}^\bullet$ i $\text{CH}_3^\bullet$ to rodniki, a $\text{OH}^-$ to nukleofil.'
    explanation: 'Elektrofile to akceptory pary elektronowej wykazujące niedobór elektronów (np. proton $\text{H}^+$, kation nitroniowy $\text{NO}_2^+$, karbokation $\text{CH}_3^+$).'
  - question: 'Jakim typem i mechanizmem zachodzi reakcja odwodnienia etanolu w obecności stężonego $\text{H}_2\text{SO}_4$ w temperaturze $170\,^\circ\text{C}$ ($\text{CH}_3\text{CH}_2\text{OH} \to \text{CH}_2=\text{CH}_2 + \text{H}_2\text{O}$) oraz reakcja etenu z $\text{HCl}$ ($\text{CH}_2=\text{CH}_2 + \text{HCl} \to \text{CH}_3\text{CH}_2\text{Cl}$)?'
    options:
      - text: 'Pierwsza to **eliminacja**, a druga to **addycja elektrofilowa ($A_E$)**.'
        correct: true
      - text: 'Pierwsza to substytucja nukleofilowa ($S_N$), a druga to substytucja rodnikowa ($S_R$).'
        feedback: 'W pierwszej reakcji powstaje wiązanie podwójne przez odszczepienie $\text{H}_2\text{O}$ (eliminacja), a w drugiej następuje przyłączenie do wiązania podwójnego (addycja).'
      - text: 'Pierwsza to kondensacja, a druga to addycja nukleofilowa.'
        feedback: 'Eliminacja zachodzi w obrębie jednej cząsteczki (kondensacja łączy dwie cząsteczki, np. do eteru dietylowego w $140\,^\circ\text{C}$!), a przyłączenie $\text{HCl}$ do alkenu to addycja elektrofilowa $A_E$.'
      - text: 'Obie reakcje to substytucje elektrofilowe ($S_E$).'
        feedback: 'Substytucja elektrofilowa jest charakterystyczna dla arenów (pierścienia benzenowego).'
    explanation: 'Odszczepienie $\text{H}_2\text{O}$ z jednej cząsteczki alkoholu z utworzeniem $\text{C}=\text{C}$ to eliminacja ($E$), a przyłączenie $\text{HCl}$ do wiązania podwójnego alkenu to addycja elektrofilowa ($A_E$).'
```

```callout
kind: podsumowanie
title: 'Podsumowanie'
text: |
  - **Temperatury wrzenia** dla zbliżonych mas molowych rosną wraz z siłą oddziaływań międzycząsteczkowych: alkany rozgałęzione < alkany liniowe < etery < aldehydy/ketony < alkohole < kwasy karboksylowe (dimery) i poliole (glicerol). Wzrost długości łańcucha podnosi $T_{\text{wrz}}$, ale obniża rozpuszczalność w wodzie.
  - **Pięć typów reakcji organicznych:** substytucja (wymiana), addycja (przyłączenie do wiązania $\pi$), eliminacja (odszczepienie z utworzeniem $\pi$), polimeryzacja addycyjna (bez produktu ubocznego) oraz kondensacja/polikondensacja (z wydzieleniem małej cząsteczki, np. $\text{H}_2\text{O}$).
  - **Rozpad wiązania:** homolityczny tworzy obojętne **rodniki**, a heterolityczny tworzy jony (w tym **karbokationy** o trwałości $3^\circ > 2^\circ > 1^\circ > \text{CH}_3^+$); czynnikami jonowymi są **elektrofile** (akceptory pary $e^-$) i **nukleofile** (donory pary $e^-$).
  - **Cztery podstawowe mechanizmy:** $S_R$ (alkany + $\text{X}_2 / h\nu$), $A_E$ (alkeny/alkiny + $\text{HX}, \text{X}_2, \text{H}_2\text{O}/\text{H}^+$), $S_E$ (areny + $\text{X}_2/\text{FeX}_3, \text{HNO}_3/\text{H}_2\text{SO}_4$) oraz $S_N$ ($\text{R}-\text{X} + \text{OH}^-/\text{H}_2\text{O}$).
```
