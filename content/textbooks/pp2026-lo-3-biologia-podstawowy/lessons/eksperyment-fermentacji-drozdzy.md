---
title: "Laboratorium: jak temperatura i stężenie cukru zmieniają tempo fermentacji drożdży?"
requirements: ["III.2.3", "II.4"]
minutes: 45
status: szkic
goals:
  - zaprojektujesz doświadczenie badające wpływ temperatury oraz stężenia sacharozy na tempo fermentacji alkoholowej drożdży,
  - poprawnie wyznaczysz zmienną niezależną, zależną, zmienne kontrolowane oraz próbę kontrolną,
  - wyjaśnisz dzwonowaty kształt krzywej aktywności enzymów w funkcji temperatury (ruch cieplny a denaturacja białek),
  - wytłumaczysz, dlaczego zbyt wysokie stężenie cukru hamuje fermentację (szok osmotyczny i plazmoliza),
  - przeanalizujesz przykładowe wyniki pomiarów, wskażesz źródła błędów doświadczalnych i sformułujesz poprawne wnioski.
keywords: [doświadczenie biologiczne, zmienna niezależna, zmienna zależna, próba kontrolna, drożdże, fermentacja alkoholowa, denaturacja białek, plazmoliza]
---

## Z kuchni do laboratorium: czy „więcej” zawsze znaczy „szybciej”?

W poprzedniej lekcji poznaliśmy możliwości drożdży piekarskich (*Saccharomyces cerevisiae*) – maleńkich grzybów, które zamieniają cukier w dwutlenek węgla ($\text{CO}_2$) i etanol. Intuicja podpowiada prostą regułę: skoro drożdże lubią ciepło i cukier, to im gorętsza woda i im słodszy roztwór, tym szybciej powinny pracować.

Sprawdźmy tę intuicję jak prawdziwi eksperymentatorzy! W praktyce kuchennej dwie obserwacje całkowicie przeczą zasadzie „im więcej, tym lepiej”: wrzątek całkowicie niszczy rozczyn drożdżowy, a bardzo słodkie konfitury stoją miesiącami i wcale nie fermentują, mimo że cukru jest w nich pod dostatkiem. Dzisiaj zamieniamy szkolną ławkę w pracownię biochemiczną i projektujemy doświadczenie w **dwóch wariantach**: **termicznym** (wpływ temperatury) oraz **osmotycznym** (wpływ stężenia cukru).

```callout
kind: ciekawostka
title: Jak drożdże jedzą zwykły cukier z cukierniczki?
text: 'Cukier spożywczy to **sacharoza** – dwucukier zbudowany z glukozy i fruktozy. Zanim trafi do wnętrza szlaku fermentacji, drożdże wydzielają enzym zwany **inwertazą**, który błyskawicznie rozcina sacharozę na cukry proste (glukozę i fruktozę). Dzięki temu sacharoza jest dla *Saccharomyces cerevisiae* znakomitym paliwem do fermentacji alkoholowej.'
```

## Projekt doświadczenia: trzy rodzaje zmiennych

Dobre doświadczenie biologiczne musi odpowiadać na jedno konkretne pytanie naraz. Jeśli w jednej butelce zmienisz równocześnie temperaturę, ilość drożdży i stężenie cukru, nigdy nie dowiesz się, który czynnik wywołał obserwowaną różnicę.

```callout
kind: definicja
title: Trzy filary poprawnego eksperymentu
text: |
  - **Zmienna niezależna** – czynnik, który celowo zmieniasz między próbami (np. temperatura wody w wariancie A lub stężenie cukru w wariancie B).
  - **Zmienna zależna** – wielkość, którą mierzysz jako wynik doświadczenia (tutaj: tempo wydzielania $\text{CO}_2$, np. objętość gazu w $\text{ml}$ zebrana w czasie $20\text{ min}$, albo liczba pęcherzyków gazu na minutę).
  - **Zmienne kontrolowane (stałe)** – wszystkie pozostałe warunki, które muszą być **identyczne** we wszystkich próbach (ten sam szczep i masa drożdży, ta sama objętość roztworu, taki sam kształt naczyń, ten sam czas pomiaru).
```

### Problemy badawcze i hipotezy

- **Wariant A (termiczny)**
  - **Problem badawczy:** *W jaki sposób temperatura środowiska wpływa na tempo fermentacji alkoholowej prowadzonej przez drożdże piekarskie?*
  - **Hipoteza A:** *Wraz ze wzrostem temperatury tempo fermentacji najpierw rośnie aż do wartości optymalnej (ok. $35^\circ\text{C}$), a następnie w wysokich temperaturach gwałtownie spada i zanika.*
- **Wariant B (osmotyczny)**
  - **Problem badawczy:** *W jaki sposób stężenie roztworu sacharozy wpływa na tempo fermentacji alkoholowej drożdży?*
  - **Hipoteza B:** *Niewielki i umiarkowany dodatek sacharozy intensywnie napędza fermentację w porównaniu z próbą bez cukru, natomiast bardzo wysokie stężenie cukru ($40\text{–}50\%$) wyraźnie ją spowalnia.*

## Co przygotować i jak mierzyć tempo fermentacji?

Do wykonania doświadczenia wystarczą proste naczynia laboratoryjne lub kuchenne:

- **Materiały:** świeże lub suche drożdże piekarskie (*Saccharomyces cerevisiae* – z jednej partii i opakowania), sacharoza (cukier spożywczy), woda destylowana lub przegotowana, termometr, waga kuchenna lub laboratoryjna, stoper.
- **Zestaw naczyń:** $5$ jednakowych kolb stożkowych lub małych butelek o pojemności $250\text{ ml}$ (dla wariantu A) oraz $4$ jednakowe butelki (dla wariantu B), duże zlewki lub miski na łaźnie wodne o stałej temperaturze.
- **Pomiar ilości $\text{CO}_2$ (do wyboru dwie metody):**
  1. **Metoda z balonem (półilościowa):** na szyjkę każdej butelki zakładasz identyczny, wcześniej lekko rozciągnięty balon i po ustalonym czasie mierzysz jego obwód centymetrem krawieckim. Metoda bardzo widowiskowa, choć obarczona błędem różnej elastyczności gumy.
  2. **Metoda wypierania wody lub liczenia pęcherzyków (ilościowa):** korek z rurką odprowadzającą prowadzi gaz pod odwrócony cylinder miarowy wypełniony wodą – ubytek wody w cylindrze pokazuje dokładną objętość wytworzonego $\text{CO}_2$ w mililitrach ($\text{ml}$). Można też zanurzyć końcówkę rurki w szklance wody i liczyć pęcherzyki w ciągu $1\text{ min}$.

```steps
title: Przebieg doświadczenia krok po kroku
steps:
  - icon: ⚖️
    title: 1. Odważenie identycznych porcji drożdży i roztworów
    text: 'W wariancie A przygotuj większy zapas roztworu $5\%$ sacharozy (np. $30\text{ g}$ cukru rozpuszczone w $570\text{ ml}$ wody), odlej po równe $100\text{ ml}$ do każdej z $5$ butelek i dodaj dokładnie po $3\text{ g}$ drożdży. W wariancie B przygotuj osobno roztwory masowe o stężeniach $5\%$ ($10\text{ g}$ cukru + $190\text{ ml}$ wody), $15\%$ ($30\text{ g}$ + $170\text{ ml}$) i $45\%$ ($90\text{ g}$ + $110\text{ ml}$), a następnie do $4$ butelek odmierz równą objętość $100\text{ ml}$ roztworu ($0\%$ – czysta woda, $5\%$, $15\%$, $45\%$), tak aby przestrzeń powietrzna nad cieczą była jednakowa, i wsyp po $3\text{ g}$ drożdży.'
  - icon: 🌡️
    title: 2. Ustawienie łaźni wodnych o zadanej temperaturze
    text: 'W wariancie A wstaw butelki do pięciu łaźni wodnych utrzymujących stałą temperaturę: $5^\circ\text{C}$ (woda z kostkami lodu), $20^\circ\text{C}$ (pokojowa), $35^\circ\text{C}$ (ciepła), $50^\circ\text{C}$ oraz $70^\circ\text{C}$ (gorąca). W wariancie B wszystkie cztery butelki umieść w jednej wspólnej łaźni o optymalnej temperaturze $35^\circ\text{C}$.'
  - icon: ⏱️
    title: 3. Czas wyrównania i start pomiaru
    text: 'Odczekaj $5$ minut przed podłączeniem rurek pomiarowych lub założeniem balonów. Dlaczego? Po pierwsze, powietrze w butelkach ogrzeje się lub ochłodzi do temperatury łaźni (unikniesz fałszywego „pompowania” balonu samym rozszerzaniem cieplnym powietrza). Po drugie, drożdże zużyją resztki rozpuszczonego tlenu i przestawią się w pełni na fermentację.'
  - icon: 📊
    title: 4. Zbieranie danych i obliczanie tempa
    text: 'Przez dokładnie $20$ minut mierz objętość wytworzonego $\text{CO}_2$ (w $\text{ml}$) w każdej próbie, co kilka minut kontrolując termometrem temperaturę łaźni i dolewając ciepłej lub zimnej wody, aby nie uległa zmianie. Na koniec oblicz średnie tempo fermentacji: $V_{\text{CO}_2} / t$ w $\text{ml/min}$.'
done: Procedura laboratoryjna zaplanowana!
```

## Wariant A: co temperatura robi z enzymami drożdży?

```scene
model: biologia/eksperyment-drozdze
title: 'Wariant A: pięć łaźni, jedna zmienna'
caption: 'Model 3D – obróć go palcem albo myszą. Objętości CO₂ to wyniki z tabeli poniżej (3 g drożdży, 100 ml roztworu 5% sacharozy); w scenie gaz przybywa równomiernie – tak jak średnie tempo z tabeli. Każda temperatura to osobna, świeża kolba: model nie pamięta, gdzie kolba stała wcześniej.'
height: 440
start: steps
params: { dane: tabela, cukier: 5, pomiar: true, czas: 0, temperatura: 35, cukierB: false, etykiety: true }
steps:
  - title: Start w 35 °C
    text: 'Kolba A: roztwór 5% sacharozy i 3 g drożdży. Kolba B: te same drożdże w czystej wodzie – próba kontrolna. Przesuń suwak czasu albo przejdź dalej.'
    state: { temperatura: 35, czas: 0 }
  - title: 35 °C po 20 minutach
    text: 'W kolbie A zebrano **110 ml CO₂** – średnio 5,5 ml/min, balonik pełny. W kolbie B tylko 2 ml: bez cukru drożdże rozkładają jedynie swoje skromne zapasy.'
    focus: balony
    state: { temperatura: 35, czas: 20 }
  - title: 5 °C – woda z lodem
    text: 'Tylko **4 ml**. Drożdże żyją, ale cząsteczki poruszają się niemrawo i rzadko zderzają się z enzymami.'
    state: { temperatura: 5, czas: 20 }
  - title: 20 °C – temperatura pokojowa
    text: '**36 ml**. Wyższa energia kinetyczna cząsteczek – zderzenia z enzymami są częstsze i silniejsze.'
    state: { temperatura: 20, czas: 20 }
  - title: 50 °C – za gorąco
    text: 'Tylko **18 ml**, choć jest cieplej niż w optimum. Powyżej ok. 45–50 °C drgania cieplne zrywają słabe wiązania utrzymujące kształt enzymów – zaczyna się denaturacja.'
    state: { temperatura: 50, czas: 20 }
  - title: 70 °C – koniec fermentacji
    text: '**0 ml**. Enzymy są zdenaturowane, błony uszkodzone, komórki drożdży martwe – balonik ani drgnie.'
    state: { temperatura: 70, czas: 20 }
  - title: Twoja kolej
    text: 'Wybierz temperaturę i przesuwaj czas. Wypisz zmienną niezależną, zależną i trzy zmienne kontrolowane tego doświadczenia.'
    state: { temperatura: 35, czas: 0 }
parts:
  - id: proba-badawcza
    name: Kolba A – próba badawcza
    text: 'Drożdże + roztwór 5% sacharozy. Między łaźniami zmienia się tylko temperatura.'
  - id: proba-kontrolna
    name: Kolba B – próba kontrolna
    text: 'Te same drożdże bez cukru. Pokazuje „tło” – ile gazu dają drożdże z własnych zapasów.'
  - id: kapiel-wodna
    name: Łaźnia wodna
    text: 'Utrzymuje stałą temperaturę – zmienną niezależną wariantu A.'
  - id: balony
    name: Baloniki
    text: 'Zbierają CO₂ – zmienną zależną. Dokładniej mierzy się ją metodą wypierania wody w cylindrze.'
  - id: termometr
    name: Termometr
    text: 'Kontrola temperatury łaźni w trakcie pomiaru – woda stygnie, trzeba ją dogrzewać.'
controls:
  - id: temperatura
    label: Łaźnia wodna
    type: choice
    value: 35
    options: [{ value: 5, label: '5 °C' }, { value: 20, label: '20 °C' }, { value: 35, label: '35 °C' }, { value: 50, label: '50 °C' }, { value: 70, label: '70 °C' }]
  - { id: czas, label: Czas pomiaru, type: slider, min: 0, max: 20, step: 1, value: 0, unit: min }
```

Spójrz na przykładowe wyniki pomiarów zebrane w opisanym układzie (czas pomiaru $t = 20\text{ min}$, stężenie cukru $5\%$, masa drożdży $3\text{ g}$):

| próba | temperatura łaźni | objętość $\text{CO}_2$ po $20\text{ min}$ | średnie tempo fermentacji | obserwacja wizualna |
|---|---|---|---|---|
| **A1** | $5^\circ\text{C}$ (woda z lodem) | $4\text{ ml}$ | $0{,}2\text{ ml/min}$ | brak piany, sporadyczne pojedyncze pęcherzyki |
| **A2** | $20^\circ\text{C}$ (pokojowa) | $36\text{ ml}$ | $1{,}8\text{ ml/min}$ | cienka warstwa piany, regularne bąbelki |
| **A3** | $35^\circ\text{C}$ (ciepła – optimum) | $110\text{ ml}$ | $5{,}5\text{ ml/min}$ | wysoka, gęsta piana, bardzo intensywne gazowanie |
| **A4** | $50^\circ\text{C}$ (bardzo ciepła) | $18\text{ ml}$ | $0{,}9\text{ ml/min}$ | słabe gazowanie głównie na początku, potem ustaje |
| **A5** | $70^\circ\text{C}$ (gorąca) | $0\text{ ml}$ | $0{,}0\text{ ml/min}$ | całkowity brak piany i brak pęcherzyków |

Jeśli naniesiesz średnie tempo na wykres, zobaczysz charakterystyczną **asymetryczną krzywą w kształcie dzwonu**: powoli wspina się od chłodu do maksimum w okolicach $35^\circ\text{C}$, a po przekroczeniu $45\text{–}50^\circ\text{C}$ załamuje się bardzo stromo aż do zera!

```text
  Tempo CO2 [ml/min]
   6 |                       * (35 st. C: 5,5 ml/min - OPTIMUM)
   5 |                      / \
   4 |                    /     \
   3 |                  /        \
   2 |             / *             \   <-- ponad 45-50 st. C:
   1 |           /                   *     DENATURACJA ENZYMOW!
   0 +--------*-------------------------\------*----> Temperatura
              5 C   20 C    35 C    50 C      70 C
              ^
              niska energia kinetyczna czasteczek
              (enzymy zyja, ale pracuja bardzo wolno)
```

### Głębokie „dlaczego?”: dwa przeciwstawne zjawiska fizykochemiczne

Dlaczego krzywa ma akurat taki kształt? Ponieważ w żywej komórce ścierają się ze sobą dwa mechanizmy:

1. **Wzrost od $5^\circ\text{C}$ do $35^\circ\text{C}$ – przyspieszenie zderzeń cząsteczek:** Enzymy drożdży są białkowymi katalizatorami, które muszą się zderzyć z cząsteczkami cukru (substratu), żeby przeprowadzić reakcję. W $5^\circ\text{C}$ cząsteczki poruszają się niemrawo – zderzeń jest mało, więc tempo fermentacji jest niskie ($0{,}2\text{ ml/min}$). Podniesienie temperatury z $20^\circ\text{C}$ do $35^\circ\text{C}$ zwiększa energię kinetyczną cząsteczek: zderzenia są znacznie częstsze i silniejsze, więc tempo rośnie ponad trzykrotnie (z $1{,}8$ do $5{,}5\text{ ml/min}$)!
2. **Gwałtowny spadek powyżej $45\text{–}50^\circ\text{C}$ – denaturacja białek:** Każdy enzym działa tylko dlatego, że jego łańcuch białkowy jest precyzyjnie zwinięty w kształt 3D tworzący tzw. **centrum aktywne** (jak zamek dopasowany do klucza). Ten delikatny kształt utrzymują słabe oddziaływania (m.in. wiązania wodorowe, oddziaływania hydrofobowe i jonowe). Kiedy temperatura przekroczy ok. $45\text{–}50^\circ\text{C}$, drgania cieplne atomów stają się tak gwałtowne, że **zrywają słabe wiązania**. Białko rozwija się, traci swój kształt i przestaje pasować do substratu – to nieodwracalna **denaturacja**. W temperaturze $70^\circ\text{C}$ enzymy są zniszczone, błony komórkowe uszkodzone, a komórki drożdży giną – produkcja $\text{CO}_2$ spada do zera.

## Wariant B: paradoks gęstego syropu

```scene
model: biologia/eksperyment-drozdze
title: 'Wariant B: więcej cukru – szybciej?'
caption: 'Wszystkie kolby w łaźni 35 °C, 3 g drożdży, 100 ml roztworu. Objętości CO₂ – z tabeli poniżej; kolba B to próba kontrolna B0 (0% cukru). Gaz przybywa w scenie równomiernie, jak średnie tempo z tabeli.'
height: 440
start: steps
params: { dane: tabela, cukier: 5, pomiar: true, czas: 20, temperatura: 35, cukierB: false, etykiety: true }
steps:
  - title: 5% cukru
    text: 'Kolba A z roztworem 5%: **110 ml CO₂** w 20 minut. Kolba B (0%, próba kontrolna): 2 ml.'
    state: { cukier: 5, czas: 20 }
  - title: 15% – trzy razy więcej cukru
    text: 'Cukru trzy razy więcej, a gazu nieco mniej: **94 ml**. Komórki zaczynają odczuwać lekki stres osmotyczny.'
    state: { cukier: 15, czas: 20 }
  - title: 45% – gęsty syrop
    text: 'Tylko **12 ml** (0,6 ml/min). Syrop jest silnie hipertoniczny: woda ucieka z komórek drożdży przez osmozę, cytoplazma się kurczy (plazmoliza), a enzymy prawie stają.'
    focus: proba-badawcza
    state: { cukier: 45, czas: 20 }
  - title: Twoja kolej
    text: 'Porównaj kolbę A z 45% cukru i kolbę B bez cukru. Obie dają mało gazu – ale z zupełnie innego powodu. Z jakiego?'
    state: { cukier: 45, czas: 20 }
parts:
  - id: proba-badawcza
    name: Kolba A – próba badawcza
    text: 'Zmienia się w niej tylko stężenie sacharozy: 5%, 15% albo 45%.'
  - id: proba-kontrolna
    name: Kolba B – próba kontrolna
    text: 'Drożdże w czystej wodzie (0% cukru) – poziom „tła”.'
  - id: balony
    name: Baloniki
    text: 'Im więcej CO₂, tym bardziej nadmuchane.'
  - id: pecherzyki
    name: Pęcherzyki CO₂
    text: 'Gaz z fermentacji alkoholowej. W gęstym syropie prawie ich nie ma.'
controls:
  - id: cukier
    label: Cukier w kolbie A
    type: choice
    value: 5
    options: [{ value: 5, label: '5%' }, { value: 15, label: '15%' }, { value: 45, label: '45%' }]
  - { id: czas, label: Czas pomiaru, type: slider, min: 0, max: 20, step: 1, value: 20, unit: min }
```

Teraz utrzymujemy w czterech butelkach idealną temperaturę **$35^\circ\text{C}$** i zmieniamy wyłącznie stężenie sacharozy (czas pomiaru nadal $t = 20\text{ min}$, masa drożdży $3\text{ g}$):

| próba | stężenie sacharozy | funkcja próby | objętość $\text{CO}_2$ po $20\text{ min}$ | średnie tempo fermentacji |
|---|---|---|---|---|
| **B0** | $0\%$ (czysta woda) | **próba kontrolna** (brak substratu) | $2\text{ ml}$ | $0{,}1\text{ ml/min}$ |
| **B1** | $5\%$ ($5\text{ g}$ cukru / $100\text{ g}$ roztworu) | próba badawcza | $110\text{ ml}$ | $5{,}5\text{ ml/min}$ |
| **B2** | $15\%$ ($15\text{ g}$ cukru / $100\text{ g}$ roztworu) | próba badawcza | $94\text{ ml}$ | $4{,}7\text{ ml/min}$ |
| **B3** | $45\%$ ($45\text{ g}$ cukru / $100\text{ g}$ roztworu) | próba badawcza (gęsty syrop) | $12\text{ ml}$ | $0{,}6\text{ ml/min}$ |

Spójrz na dwie najbardziej zaskakujące liczby w tej tabeli:

- **Dlaczego w próbie kontrolnej B0 ($0\%$ cukru) pojawiły się jednak $2\text{ ml}$ gazu zamiast idealnego $0$?** To nie musi być błąd! Żywe drożdże magazynują w swoim wnętrzu maleńkie zapasy własnych węglowodanów (glikogenu i trehalozy). Bez dopływu cukru z zewnątrz rozkładają swoje skromne rezerwy – dlatego próba kontrolna pokazuje poziom „tła” (własnej aktywności komórek), z którym porównujemy próby z cukrem.
- **Dlaczego w próbie B2 ($15\%$) tempo lekko spada, a w próbie B3 ($45\%$), gdzie jest aż $9$ razy więcej cukru niż w B1, tempo fermentacji załamuje się ponad $9$-krotnie (z $5{,}5$ do $0{,}6\text{ ml/min}$)?**

### Głębokie „dlaczego?”: szok osmotyczny i plazmoliza

Komórka drożdży jest otoczona **błoną komórkową**, która jest półprzepuszczalna: swobodnie przepuszcza małe cząsteczki wody, ale zatrzymuje duże cząsteczki sacharozy. W przyrodzie woda zawsze przemieszcza się na drodze **osmozy** ze środowiska o niższym stężeniu substancji rozpuszczonych (gdzie „wolnej” wody jest więcej) do środowiska o wyższym stężeniu (gdzie woda jest związana z cząsteczkami cukru).

- W roztworze **$5\%$** stężenie na zewnątrz jest łagodne – komórka zachowuje naturalne uwodnienie (turgor), wchłania cukry i pracuje pełną parą (w $15\%$ zaczyna już odczuwać lekki stres osmotyczny, stąd drobny spadek do $4{,}7\text{ ml/min}$).
- W syropie **$45\%$** otoczenie jest silnie **hipertoniczne** względem wnętrza komórki drożdży. Cząsteczki wody zostają błyskawicznie „wyssane” z cytoplazmy drożdży na zewnątrz! Wnętrze komórki kurczy się, błona odrywa się od sztywnej ściany komórkowej (zachodzi **plazmoliza**), cytoplazma zagęszcza się i reakcje enzymatyczne niemal całkowicie zamierają.

```text
   ROZTWOR 5% SACHAROZY                 GESTY SYROP 45% (hipertoniczny)
   +------------------+                 +------------------+
   |   .----------.   |                 |   .----------.   |
   |  |  komorka   |  |                 |  |  .------.  |  |  ---> WODA (H2O)
   |  |  uwodniona |  |                 |  | |skurcz. | |  |  ---> ucieka na
   |  |  aktywna   |  |                 |  | |cytopl. | |  |  ---> zewnatrz!
   |   '----------'   |                 |   '----------'   |
   +------------------+                 +------------------+
    Tempo: 5,5 ml/min                    PLAZMOLIZA (szok osmotyczny)
    Enzymy dzialaja swobodnie            Tempo spada do 0,6 ml/min
```

Dokładnie z tego samego powodu domowe **konfitury, dżemy i miód** nie psują się miesiącami, nawet poza lodówką! Cukier w stężeniu $50\text{–}70\%$ nie jest dla drożdży i bakterii „trucizną chemiczną” – on je po prostu **odwadnia osmotycznie**, uniemożliwiając im pracę i podziały.

## Analiza błędów: co może pójść nie tak w szkolnym laboratorium?

W prawdziwej nauce samo zebranie tabeli nie kończy pracy. Trzeba krytycznie ocenić, co mogło zniekształcić pomiary:

| źródło błędu | jak zniekształca wynik | jak temu zapobiec |
|---|---|---|
| **Rozszerzalność cieplna powietrza w kolbie A5 ($70^\circ\text{C}$)** | Balon założony od razu na zimną butelkę wstawioną do gorącej wody lekko się napełni samym ogrzanym powietrzem – wygląda to fałszywie jak produkcja $\text{CO}_2$. | Zawsze wyrównuj temperaturę kolby przez $5\text{ min}$ przed założeniem balonu lub podłączeniem rurki. |
| **Stygnięcie łaźni wodnej ($35^\circ\text{C}$ i $50^\circ\text{C}$)** | W trakcie $20\text{ min}$ woda w misce stygnie o kilka stopni, więc tempo fermentacji pod koniec pomiaru jest niższe niż na początku. | Używaj dużego naczynia z wodą (większa pojemność cieplna), kontroluj termometr i dolewaj ciepłej wody. |
| **Różna elastyczność balonów lub nieszczelna szyjka** | Sztywny, nierozciągnięty balon stawia większy opór gazowi i ma mniejszy obwód przy tej samej ilości $\text{CO}_2$, a nieszczelność zaniża wynik. | Wstępnie rozciągnij każdy balon kilka razy przed próbą albo lepiej zastosuj metodę wypierania wody w cylindrze. |
| **Jednorazowy pomiar (brak powtórzeń)** | Przypadkowa różnica w aktywności porcji drożdży lub błąd odczytu zniekształca całą tabelę. | Wykonaj przynajmniej $3$ niezależne powtórzenia dla każdej próby i policz średnią arytmetyczną. |

```callout
kind: wskazowka
title: Obserwacja a wniosek – nie myl tych dwóch zdań!
text: '**Obserwacja** opisuje wyłącznie to, co zarejestrowały zmysły lub przyrządy: *„W próbie o temperaturze $35^\circ\text{C}$ zebrano $110\text{ ml}$ gazu, a w $70^\circ\text{C}$ nie zebrano gazu wcale”*. **Wniosek** jest uogólnieniem odpowiadającym na problem badawczy (czy hipoteza się potwierdziła?): *„Optymalna temperatura fermentacji badanych drożdży wynosi ok. $35^\circ\text{C}$, natomiast temperatura $70^\circ\text{C}$ całkowicie hamuje ten proces na skutek denaturacji białek enzymatycznych”*.'
```

## Uporządkuj plan badania i rozwiąż zagadki laboratoryjne

```order
task: Ułóż etapy przeprowadzania wariantu A (wpływ temperatury na fermentację drożdży) we właściwej, logicznej kolejności metodologicznej.
items:
  - Sformułowanie problemu badawczego i hipotezy dotyczącej wpływu temperatury na tempo fermentacji.
  - Wyznaczenie zmiennej niezależnej (temperatura), zmiennej zależnej (objętość gazu) oraz identycznych zmiennych kontrolowanych (stężenie cukru, masa drożdży).
  - Przygotowanie pięciu jednakowych kolb z $5\%$ roztworem sacharozy i równymi porcjami drożdży oraz umieszczenie ich w łaźniach wodnych ($5^\circ\text{C}$ do $70^\circ\text{C}$).
  - Odczekanie kilku minut na wyrównanie temperatury, a następnie pomiar objętości wydzielonego $\text{CO}_2$ w stałym przedziale czasu ($20\text{ min}$).
  - Zestawienie wyników w tabeli, obliczenie średniego tempa wydzielania gazu i sformułowanie wniosku weryfikującego hipotezę.
```

```reveal
title: 'Zadanie laboratoryjne 1: Test odwracalności – chłód kontra gorąco'
prompt: 'Po zakończeniu wariantu A w kolbie A1 ($5^\circ\text{C}$) oraz w kolbie A5 ($70^\circ\text{C}$) niemal nic się nie działo (odpowiednio $0{,}2$ oraz $0{,}0\text{ ml/min}$). Co się stanie, jeśli obie te kolby wyjmiesz z ich łaźni, przeniesiesz na $30$ minut do łaźni o temperaturze $35^\circ\text{C}$ i powtórzysz pomiar? Uzasadnij odpowiedź na poziomie cząsteczkowym.'
hint: 'Zastanów się, czy niska temperatura ($5^\circ\text{C}$) niszczy kształt białek enzymatycznych, czy tylko spowalnia ruch cząsteczek.'
answer: 'Kolba **A1** (wcześniej w $5^\circ\text{C}$) po ogrzaniu do $35^\circ\text{C}$ **ożyje i zacznie intensywnie fermentować**, ponieważ chłód nie zniszczył struktury przestrzennej enzymów ani komórek – jedynie obniżył energię kinetyczną cząsteczek (proces jest odwracalny). Natomiast kolba **A5** (wcześniej w $70^\circ\text{C}$) **pozostanie całkowicie martwa ($0\text{ ml/min}$)**, ponieważ wysoka temperatura spowodowała nieodwracalną **denaturację** białek enzymatycznych i śmierć komórek drożdży.'
```

```reveal
title: 'Zadanie laboratoryjne 2: Rachunek z dwóch prób i pułapka metodyczna'
prompt: 'Grupa uczniów w wariancie B postanowiła sprawdzić stężenie $5\%$ i $45\%$ cukru. Do kolby $5\%$ wsypała $3\text{ g}$ świeżych drożdży i postawiła ją przy ciepłym kaloryferze ($35^\circ\text{C}$), a do kolby $45\%$ wsypała $6\text{ g}$ drożdży i postawiła ją na chłodnym parapecie ($15^\circ\text{C}$). W kolbie $45\%$ gazu powstało mniej niż w $5\%$, więc grupa zapisała wniosek: *„Wysokie stężenie cukru hamuje fermentację”*. Czy na podstawie TEGO doświadczenia wolno im było wyciągnąć taki wniosek? Wskaż wszystkie błędy w projekcie.'
hint: 'Policz, ile zmiennych różniło się jednocześnie między obiema kolbami.'
answer: '**Nie wolno było wyciągnąć takiego wniosku** z tego doświadczenia (mimo że sama teza biologiczna jest prawdziwa!). Grupa popełniła poważny błąd metodologiczny – nie utrzymała stałych **zmiennych kontrolowanych** i zmieniła naraz aż **trzy** czynniki: stężenie cukru ($5\%$ vs $45\%$), temperaturę ($35^\circ\text{C}$ vs $15^\circ\text{C}$) oraz masę drożdży ($3\text{ g}$ vs $6\text{ g}$). Ponadto zabrakło próby kontrolnej ($0\%$ cukru). Przy tak wadliwym układzie nie da się rozstrzygnąć, czy spadek tempa wynikał z syropu $45\%$, czy z niskiej temperatury $15^\circ\text{C}$.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'W wariancie A (wpływ temperatury na tempo fermentacji drożdży) co jest zmienną niezależną, a co zmienną zależną?'
    options:
      - text: 'Zmienną niezależną jest temperatura łaźni wodnej, a zmienną zależną – objętość wydzielonego $\text{CO}_2$ w określonym czasie.'
        correct: true
      - text: 'Zmienną niezależną jest objętość wydzielonego $\text{CO}_2$, a zmienną zależną – stężenie cukru ($5\%$).'
        feedback: Stężenie cukru w wariancie A nie zmieniało się (było zmienną kontrolowaną), a objętość gazu to mierzony wynik (zmienna zależna).
      - text: 'Zmienną niezależną jest masa drożdży ($3\text{ g}$), a zmienną zależną – temperatura łaźni wodnej.'
        feedback: Masa drożdży była stała (zmienna kontrolowana), natomiast temperaturę celowo zmieniano między próbami (zmienna niezależna).
    explanation: Zmienna niezależna to przyczyna zmieniana przez badacza (temperatura), a zmienna zależna to mierzony skutek (tempo wydzielania $\text{CO}_2$).
  - question: 'Dlaczego krzywa tempa fermentacji w funkcji temperatury gwałtownie spada powyżej $45\text{–}50^\circ\text{C}$ aż do zera w $70^\circ\text{C}$?'
    options:
      - text: 'Ponieważ wysoka temperatura powoduje denaturację (utratę kształtu przestrzennego) białek enzymatycznych drożdży i śmierć komórek.'
        correct: true
      - text: 'Ponieważ powyżej $50^\circ\text{C}$ sacharoza przestaje rozpuszczać się w wodzie i opada na dno kolby.'
        feedback: Jest dokładnie odwrotnie – rozpuszczalność sacharozy w gorącej wodzie silnie rośnie.
      - text: 'Ponieważ w $70^\circ\text{C}$ dwutlenek węgla przestaje być gazem i zamienia się w ciało stałe.'
        feedback: Dwutlenek węgla jest gazem w całym badanym zakresie temperatur (w temperaturze pokojowej i wyższej wręcz słabiej rozpuszcza się w wodzie).
  - question: 'W wariancie B (stała temperatura $35^\circ\text{C}$) w roztworze $5\%$ sacharozy tempo wyniosło $5{,}5\text{ ml/min}$, a w roztworze $45\%$ spadło do $0{,}6\text{ ml/min}$. Jaki mechanizm odpowiada za ten spadek?'
    options:
      - text: 'Roztwór $45\%$ jest silnie hipertoniczny – na drodze osmozy odciąga wodę z komórek drożdży, wywołując szok osmotyczny i plazmolizę.'
        correct: true
      - text: 'W roztworze $45\%$ jest za dużo tlenu rozpuszczonego w syropie, więc drożdże przechodzą na fotosyntezę.'
        feedback: Drożdże są grzybami i w ogóle nie przeprowadzają fotosyntezy, a gęsty syrop wręcz utrudnia rozpuszczanie gazów.
      - text: 'Cukier w stężeniu $45\%$ natychmiast obniża pH wody do $1{,}0$, rozpuszczając ściany komórkowe drożdży.'
        feedback: Wodny roztwór sacharozy ma odczyn obojętny ($\text{pH} \approx 7{,}0$) – hamowanie wynika ze zjawiska osmozy, a nie z kwasowości.
  - question: 'Które z poniższych działań poprawiają rzetelność i dokładność doświadczenia z fermentacją drożdży?'
    multiple: true
    options:
      - { text: 'Wyrównanie temperatury kolb przez kilka minut przed rozpoczęciem pomiaru objętości gazu.', correct: true }
      - { text: 'Uwzględnienie próby kontrolnej z $0\%$ cukru w wariancie B.', correct: true }
      - { text: 'Wykonanie trzech powtórzeń każdej próby i wyliczenie średniej.', correct: true }
      - { text: 'Użycie różnych gatunków drożdży w różnych kolbach, żeby urozmaicić wynik.' }
    explanation: Różne gatunki drożdży wprowadziłyby niekontrolowaną zmienną. Wyrównanie temperatury, próba kontrolna i powtórzenia to fundamenty rzetelnej metody naukowej.
```

## Podsumowanie

- Poprawnie zaprojektowane doświadczenie zmienia tylko **jedną zmienną niezależną** naraz (temperaturę w wariancie A albo stężenie sacharozy w wariancie B), mierzy **zmienną zależną** (tempo wydzielania $\text{CO}_2$) i utrzymuje identyczne **zmienne kontrolowane**.
- **Krzywa zależności fermentacji od temperatury ma kształt dzwonu**: między $5^\circ\text{C}$ a $35^\circ\text{C}$ tempo rośnie dzięki częstszym zderzeniom cząsteczek z enzymami, ale powyżej $45\text{–}50^\circ\text{C}$ białka enzymatyczne ulegają nieodwracalnej **denaturacji** i proces zamiera.
- Chłód ($5^\circ\text{C}$) jedynie **odwracalnie spowalnia** metabolizm drożdży, natomiast wysoka temperatura ($70^\circ\text{C}$) **nieodwracalnie je zabija**.
- **Zbyt wysokie stężenie cukru ($40\text{–}50\%$)** nie przyspiesza, lecz drastycznie hamuje fermentację: silnie hipertoniczny syrop odwadnia komórki drożdży na drodze osmozy (**plazmoliza**), co jest także sekretem trwałości dżemów i konfitur.
- W analizie wyników trzeba oddzielać **obserwacje** (surowe dane z pomiaru) od **wniosków** oraz kontrolować źródła błędów (np. rozszerzalność termiczną powietrza i stygnięcie łaźni wodnej).
