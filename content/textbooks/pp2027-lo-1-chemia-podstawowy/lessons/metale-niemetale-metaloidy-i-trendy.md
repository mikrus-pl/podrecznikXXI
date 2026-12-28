---
title: "Metale, niemetale i metaloidy – trendy w układzie okresowym"
requirements: ["III.1", "III.2"]
minutes: 45
status: szkic
goals:
  - 'sklasyfikujesz pierwiastki chemiczne jako metale, niemetale i metaloidy na podstawie ich położenia w układzie okresowym oraz właściwości,'
  - 'wyjaśnisz wyjątkową rolę metaloidów – zwłaszcza krzemu – w elektronice i fotowoltaice,'
  - 'wskażesz i uzasadnisz budową atomu tendencje zmian promienia atomowego, elektroujemności i aktywności chemicznej w grupach oraz okresach,'
  - 'przeanalizujesz konkretne dane tablicowe, aby przewidywać właściwości nieznanych lub pokrewnych pierwiastków.'
keywords: [metal, niemetal, metaloid, półmetal, układ okresowy, promień atomowy, elektroujemność, aktywność chemiczna, krzem]
---

## Co łączy smartfon z układem okresowym?

Wyobraź sobie przekrój zwykłego smartfona. Sygnały elektryczne pędzą miedzianymi ścieżkami, energię magazynuje akumulator z udziałem litu, a obudowę wzmacnia lekkie aluminium. Ekran chroni szkło z krzemem i tlenem, a w procesorze miliardy mikroskopijnych tranzystorów krzemowych włączają i wyłączają prąd miliardy razy na sekundę.

Dlaczego miedź ($\text{Cu}$) i aluminium ($\text{Al}$) świetnie przewodzą prąd, tlen ($\text{O}$) i chlor ($\text{Cl}$) tworzą **izolatory** (materiały nieprzewodzące prądu), a krzem ($\text{Si}$) działa jak sterowany przełącznik? Odpowiedź kryje się na jednej mapie – w **układzie okresowym pierwiastków**. W tej lekcji nauczysz się odczytywać z położenia pierwiastka jego właściwości fizyczne, rozmiar atomu oraz reaktywność chemiczną.

```recap
title: 'Zanim zaczniesz – szybkie przypomnienie'
prompt: 'Ta lekcja wiąże budowę powłok elektronowych i elektroujemność z trendami w całym układzie okresowym. Otwórz wybraną zakładkę, jeśli chcesz odświeżyć podstawy.'
tabs:
  - label: 'Powłoki i elektrony walencyjne'
    text: 'Numer okresu informuje o liczbie powłok elektronowych w atomie, a numer grupy głównej pozwala odczytać liczbę elektronów walencyjnych.'
    link: /lekcja/pp2027-lo-1-chemia-podstawowy/sklad-powietrza-i-konfiguracje
    linkLabel: 'Wróć do lekcji o konfiguracjach elektronowych'
  - label: 'Elektroujemność w skali Paulinga'
    text: 'Elektroujemność mierzy siłę, z jaką atom przyciąga wspólne elektrony w wiązaniu. Najwyższą wartość w układzie okresowym ma fluor ($E \approx 4{,}0$).'
    link: /lekcja/pp2027-lo-1-chemia-podstawowy/elektroujemnosc-polaryzacja-i-dipol
    linkLabel: 'Wróć do lekcji o elektroujemności'
  - label: 'Układ okresowy jako mapa (SP)'
    text: 'Układ okresowy porządkuje pierwiastki według rosnącej liczby atomowej $Z$ (liczby protonów w jądrze) w poziome okresy i pionowe grupy.'
    link: /lekcja/pp2026-sp-7-chemia/uklad-okresowy-mapa-pierwiastkow
    linkLabel: 'Wróć do mapy układu okresowego (SP)'
```

## Trzy wielkie rodziny pierwiastków: metale, niemetale i metaloidy

Spośród 118 znanych pierwiastków około **80%** to **metale**. Zajmują całą lewą stronę i środek układu okresowego (łącznie z metalami przejściowymi, lantanowcami i aktynowcami). **Niemetale** skupiają się w prawym górnym rogu, z jednym wyjątkiem – wodorem ($\text{H}$), który stoi w grupie 1 ze względu na pojedynczy elektron walencyjny, ale ma charakter niemetalu.

Między tymi dwiema rodzinami biegnie **linia schodkowa**, wzdłuż której leży sześć **metaloidów** (zwanych też **półmetalami**): bor ($\text{B}$), krzem ($\text{Si}$), german ($\text{Ge}$), arsen ($\text{As}$), antymon ($\text{Sb}$) i tellur ($\text{Te}$).

```callout
kind: definicja
title: Metale, niemetale i metaloidy
text: |
  - **Metale** to pierwiastki o małej liczbie elektronów walencyjnych (zwykle 1–3) i niskiej elektroujemności, które łatwo oddają elektrony. Są **kowalne** (dają się rozklepać na cienką blachę), **ciągliwe** (dają się wyciągnąć w drut), mają metaliczny połysk i świetnie przewodzą prąd oraz ciepło (jedynym ciekłym metalem w $20\ ^\circ\text{C}$ jest rtęć $\text{Hg}$).
  - **Niemetale** to pierwiastki o większej liczbie elektronów walencyjnych (zwykle 4–8) i wysokiej elektroujemności, które przyjmują lub uwspólniają elektrony. Bywają gazami ($\text{H}_2, \text{N}_2, \text{O}_2, \text{F}_2, \text{Cl}_2$, gazy szlachetne), cieczą ($\text{Br}_2$) lub kruchymi ciałami stałymi ($\text{C}, \text{S}, \text{P}, \text{I}_2$). Zwykle są izolatorami (wyjątek: grafit).
  - **Metaloidy (półmetale)** leżą na granicy metali i niemetali i łączą ich cechy: często mają metaliczny połysk, lecz są kruche. Najważniejsze jest ich **półprzewodnictwo** – przewodzą prąd słabiej niż metale, ale ich przewodnictwo rośnie z temperaturą i można nim precyzyjnie sterować.
```

Obejrzyj teraz rozmieszczenie wszystkich trzech rodzin na interaktywnym układzie okresowym i klikaj wybrane pierwiastki, aby sprawdzić ich karty.

```scene
model: chemia/uklad-okresowy
title: Metale, niemetale i metaloidy w układzie okresowym
caption: 'Kolor kratki to charakter pierwiastka, gruba linia – granica schodkowa. Kliknij kratkę, żeby zobaczyć kartę (z liczbą elektronów walencyjnych). Pierwiastki od $Z = 104$ otrzymano tylko jako pojedyncze atomy (przerywana ramka) – ich charakter jest przewidywany.'
height: 480
params: { metaloidy: true, tryb: charakter }
controls:
  - id: tryb
    label: Widok
    type: choice
    value: charakter
    options: [{ value: charakter, label: charakter }, { value: elektroujemnosc, label: elektroujemność }, { value: promien, label: promień atomowy }]
  - { id: z, label: Liczba atomowa Z, type: slider, min: 0, max: 118, step: 1, value: 0 }
steps:
  - title: Trzy rodziny na jednej mapie
    text: 'Szare kratki to **metale**, zielone – **niemetale**, żółte – **metaloidy**. Fioletowa kolumna to gazy szlachetne: też niemetale, ale prawie niereaktywne.'
    state: { tryb: charakter, z: 0 }
  - title: Metale – około 80% pierwiastków
    text: 'Metale zajmują lewą stronę i środek: litowce i berylowce, cały blok metali przejściowych, lantanowce i aktynowce, a w grupach 13–16 – pierwiastki pod schodkami (np. glin, cyna, ołów, bizmut).'
    state: { tryb: charakter, z: 0, wyroznij: metal }
  - title: 'Niemetale: prawy górny róg i wodór'
    text: 'Niemetale leżą nad schodkami: C, N, O, F, P, S, Cl, Se, Br, I (i promieniotwórczy astat). Osobno, nad litowcami, stoi wodór – ma 1 elektron walencyjny, ale jest typowym niemetalem.'
    state: { tryb: charakter, z: 1, wyroznij: niemetal }
  - title: Metaloidy wzdłuż schodków
    text: 'Na granicy leży sześć metaloidów: B, Si, Ge, As, Sb, Te. Łączą cechy metali i niemetali, a przede wszystkim są **półprzewodnikami**.'
    state: { tryb: charakter, z: 0, wyroznij: polmetal }
  - title: 'Krzem: serce elektroniki'
    text: 'Krzem (grupa 14, okres 3) ma 4 elektrony walencyjne – tyle samo co węgiel nad nim. Jako metaloid błyszczy jak metal, ale jest kruchy, a jego przewodnictwem steruje się domieszkowaniem.'
    state: { tryb: charakter, z: 14 }
parts:
  - id: metale
    name: Metale
    text: 'Lewa strona i środek układu (z lantanowcami i aktynowcami) – około 80% pierwiastków. Mała liczba elektronów walencyjnych, niska elektroujemność, łatwo oddają elektrony.'
  - id: niemetale
    name: Niemetale
    text: 'Prawa górna część układu oraz wodór. Zwykle 4–8 elektronów walencyjnych i wysoka elektroujemność – przyjmują lub uwspólniają elektrony.'
  - id: polmetale
    name: Metaloidy (półmetale)
    text: 'B, Si, Ge, As, Sb, Te – wzdłuż granicy schodkowej. Często metaliczny połysk, ale kruchość; półprzewodniki.'
  - id: gazy-szlachetne
    name: Gazy szlachetne
    text: 'Grupa 18 – niemetale o 8 elektronach walencyjnych (hel: 2), prawie niereaktywne.'
  - id: wodor
    name: Wodór
    text: 'Stoi w grupie 1, bo ma 1 elektron walencyjny, ale to niemetal o elektroujemności $2{,}20$.'
  - id: schodki
    name: Granica schodkowa
    text: 'Oddziela metale (po lewej i na dole) od metaloidów i niemetali (po prawej i u góry).'
  - id: kratka
    name: Karta pierwiastka
    text: 'Symbol, nazwa, $Z$, masa atomowa, adres, charakter i liczba elektronów walencyjnych; w widokach trendów – także elektroujemność albo promień atomowy.'
```

Porównaj najważniejsze cechy wszystkich trzech grup w jednej tabeli:

| Cecha | Metale | Metaloidy (półmetale) | Niemetale |
| :--- | :--- | :--- | :--- |
| Położenie w układzie okresowym | lewa strona i środek (ok. 80% pierwiastków) | pas wzdłuż granicy schodkowej ($\text{B, Si, Ge, As, Sb, Te}$) | prawa górna część układu oraz wodór ($\text{H}$) |
| Stan skupienia w $20\ ^\circ\text{C}$ | ciała stałe (wyjątek: ciekła $\text{Hg}$) | ciała stałe | gazy, jedna ciecz ($\text{Br}_2$) oraz ciała stałe |
| Połysk i obróbka mechaniczna | połysk metaliczny; kowalne i ciągłe | często słaby metaliczny połysk; kruche | brak połysku (matowe); w stanie stałym kruche |
| Przewodnictwo elektryczne | bardzo dobre (maleje ze wzrostem temperatury) | półprzewodniki (rośnie ze wzrostem temperatury i po domieszkowaniu) | izolatory (wyjątek: grafit) |
| Skłonność w reakcjach | oddają elektrony (tworzą kationy) | w zależności od partnera uwspólniają, oddają lub przyjmują elektrony | przyjmują lub uwspólniają elektrony (tworzą aniony lub cząsteczki kowalencyjne) |

```callout
kind: ciekawostka
title: Dlaczego krzem (Si) zbudował epokę cyfrową?
text: 'Czysty krzem wygląda jak błyszczący, stalowoszary metal, ale przy uderzeniu pęka jak szkło. W temperaturze pokojowej słabo przewodzi prąd, jednak po dodaniu śladowych ilości innych pierwiastków (np. boru lub fosforu – ten proces nazywa się **domieszkowaniem**) można niezwykle precyzyjnie sterować jego przewodnictwem za pomocą niewielkiego napięcia. Dzięki temu krzem stał się fundamentem mikroprocesorów, pamięci komputerowych oraz paneli fotowoltaicznych zamieniających światło słoneczne na energię elektryczną.'
```

```callout
kind: uwaga
title: Wodór – samotnik w grupie 1
text: 'Wodór ($\text{H}$) znajduje się w lewym górnym rogu układu okresowego nad litem i sodem wyłącznie dlatego, że ma 1 elektron walencyjny. W warunkach normalnych jest jednak bezbarwnym, dwuatomowym gazem ($\text{H}_2$) o wysokiej elektroujemności ($2{,}20$) i typowych właściwościach **niemetalu**.'
```

## Jak zmieniają się właściwości w grupach? Dwa przeciwstawne trendy aktywności

Aby zrozumieć, dlaczego jedne pierwiastki reagują gwałtownie, a inne spokojnie, potrzebujemy jednej prostej miary wielkości atomu: **promienia atomowego**. Określa on odległość od środka jądra do zewnętrznej granicy chmury elektronowej i podaje się go w **pikometrach ($\text{pm}$)**, gdzie $1\ \text{pm} = 10^{-12}\ \text{m}$ (bilionowa część metra).

Sprawdź w interaktywnym układzie okresowym, jak promień atomowy i elektroujemność zmieniają się z góry na dół w dwóch skrajnych rodzinach: **litowcach** (metalach alkalicznych grupy 1, oprócz wodoru) oraz **fluorowcach** (halogenach grupy 17).

```scene
model: chemia/uklad-okresowy
title: 'Trendy w grupach: promień i elektroujemność'
caption: 'Kliknij numer grupy (u góry), a pod tablicą pojawią się słupki z danymi. Kółka w kratkach pokazują promień atomowy w skali (metale – promień metaliczny, niemetale – kowalencyjny, jak w tabelach lekcji). Elektroujemność – w skali Paulinga.'
height: 480
params: { metaloidy: true, tryb: promien }
controls:
  - id: tryb
    label: Wielkość
    type: choice
    value: promien
    options: [{ value: promien, label: promień atomowy }, { value: elektroujemnosc, label: elektroujemność }, { value: charakter, label: charakter }]
  - { id: z, label: Liczba atomowa Z, type: slider, min: 0, max: 118, step: 1, value: 0 }
  - { id: strzalki, label: Kierunki trendów, type: toggle, value: false }
steps:
  - title: Atomy w skali
    text: 'Kółko w kratce pokazuje promień atomu. Największe atomy mają litowce w lewym dolnym rogu, najmniejsze – niemetale w prawym górnym. Gazów szlachetnych tabele lekcji nie podają.'
    state: { tryb: promien, z: 0, strzalki: false }
  - title: 'Grupa 1: atom rośnie w dół'
    text: 'Od litu ($152\ \text{pm}$) do cezu ($265\ \text{pm}$) każdy kolejny atom ma **o jedną powłokę więcej**, więc promień wyraźnie rośnie. Dla fransu tabela nie podaje wartości.'
    state: { tryb: promien, z: 0, grupa: 1, strzalki: false }
  - title: 'Grupa 1: elektroujemność maleje'
    text: 'Elektron walencyjny jest coraz dalej od jądra i słabiej przyciągany: elektroujemność spada od $0{,}98$ (Li) do $0{,}79$ (Cs), a frans ma jeszcze mniej. Dlatego aktywność metali rośnie w dół grupy.'
    state: { tryb: elektroujemnosc, z: 0, grupa: 1, strzalki: false }
  - title: 'Grupa 17: ten sam kierunek'
    text: 'W fluorowcach promień też rośnie w dół: od $64\ \text{pm}$ (F) do $133\ \text{pm}$ (I). Przybywa powłok – tak samo jak w grupie 1.'
    state: { tryb: promien, z: 0, grupa: 17, strzalki: false }
  - title: 'Fluor: rekordzista'
    text: 'Elektroujemność w grupie 17 spada od $3{,}98$ (F) do $2{,}66$ (I). Mały atom fluoru najsilniej przyciąga obce elektrony, dlatego aktywność niemetali **maleje** w dół grupy: $\text{F}_2 > \text{Cl}_2 > \text{Br}_2 > \text{I}_2$.'
    state: { tryb: elektroujemnosc, z: 9, grupa: 17, strzalki: true }
parts:
  - id: slupki
    name: Słupki trendu
    text: 'Wartości dla podświetlonej grupy (od góry do dołu) albo okresu (od lewej do prawej). Kliknij słupek, żeby zobaczyć kartę pierwiastka.'
  - id: legenda
    name: Legenda
    text: 'Opis kolorów albo kółek; po włączeniu przełącznika „Kierunki trendów” – strzałki pokazujące, w którą stronę rośnie dana wielkość.'
  - id: grupy
    name: Numery grup
    text: 'Kliknij numer grupy, żeby podświetlić kolumnę i zobaczyć jej słupki.'
  - id: kratka
    name: Karta pierwiastka
    text: 'Dane klikniętego pierwiastka, w tym jego elektroujemność albo promień atomowy.'
```

Przyjrzyjmy się twardym danym tablicowym dla dwóch skrajnych rodzin układu okresowego: **grupy 1** (litowców – bardzo aktywnych metali) oraz **grupy 17** (fluorowców – bardzo aktywnych niemetali).

### Grupa 1 – metale alkaliczne (litowce)

| Pierwiastek | Liczba powłok elektronowych | Promień atomowy (pm) | Elektroujemność (skala Paulinga) | Temperatura topnienia ($^\circ\text{C}$) | Reakcja z wodą |
| :--- | :---: | :---: | :---: | :---: | :--- |
| $\text{Li}$ (lit) | 2 | 152 | 0,98 | 181 | syczy spokojnie, wydziela $\text{H}_2$ |
| $\text{Na}$ (sód) | 3 | 186 | 0,93 | 98 | topi się w kulkę, szybko porusza się po powierzchni wody |
| $\text{K}$ (potas) | 4 | 227 | 0,82 | 63 | reaguje gwałtownie, wodór zapala się fioletowym płomieniem |
| $\text{Rb}$ (rubid) | 5 | 248 | 0,82 | 39 | reakcja wybuchowa natychmiast po kontakcie |
| $\text{Cs}$ (cez) | 6 | 265 | 0,79 | 28 | gwałtowna eksplozja rozbijająca naczynie |

Co widać z tej tabeli? Kiedy przesuwamy się **w dół grupy 1**:

1. Każdy kolejny pierwiastek zyskuje **dodatkową powłokę elektronową**, więc **promień atomowy wyraźnie rośnie** (od $152\ \text{pm}$ dla $\text{Li}$ do $265\ \text{pm}$ dla $\text{Cs}$).
2. Pojedynczy elektron walencyjny leży coraz dalej od dodatniego jądra, a wewnętrzne powłoki dodatkowo go przesłaniają. Jądro przyciąga go coraz słabiej – **elektroujemność maleje**.
3. Aktywność metalu polega na łatwości **oddawania elektronów**. Im łatwiej oderwać elektron walencyjny, tym metal reaguje gwałtowniej – **aktywność metali rośnie w dół grupy**:

$$
\text{Li} < \text{Na} < \text{K} < \text{Rb} < \text{Cs}
$$

### Grupa 17 – fluorowce (halogeny)

Teraz spójrz na dane dla niemetali z grupy 17:

| Pierwiastek | Liczba powłok elektronowych | Promień atomowy (pm) | Elektroujemność (skala Paulinga) | Stan skupienia w $20\ ^\circ\text{C}$ | Aktywność chemiczna |
| :--- | :---: | :---: | :---: | :--- | :--- |
| $\text{F}$ (fluor) | 2 | 64 | 3,98 | jasnożółty gaz ($\text{F}_2$) | najwyższa wśród niemetali; reaguje niemal ze wszystkim |
| $\text{Cl}$ (chlor) | 3 | 99 | 3,16 | żółtozielony gaz ($\text{Cl}_2$) | bardzo wysoka; energicznie reaguje z metalami i wodorem |
| $\text{Br}$ (brom) | 4 | 114 | 2,96 | ciemnobrunatna ciecz ($\text{Br}_2$) | wysoka, lecz wyraźnie słabsza niż chloru |
| $\text{I}$ (jod) | 5 | 133 | 2,66 | ciemnoszare kryształy ($\text{I}_2$) | najniższa w tej czwórce; reaguje często dopiero po ogrzaniu |

Zwróć uwagę na ważny kontrast. W dół grupy 17 **promień atomowy również rośnie**, a **elektroujemność maleje**, bo przybywa powłok elektronowych.

Aktywność niemetali polega jednak na **przyjmowaniu elektronów**, a nie ich oddawaniu. Mały atom fluoru ma silnie przyciągające jądro blisko powłoki walencyjnej, więc wyrywa obce elektrony z ogromną siłą. W dużym atomie jodu zewnętrzna powłoka leży daleko od jądra, dlatego **aktywność niemetali maleje w dół grupy**:

$$
\text{F}_2 > \text{Cl}_2 > \text{Br}_2 > \text{I}_2
$$

## Wędrówka w prawo w okresie: od aktywnego metalu do gazu szlachetnego

W jednym **okresie** (poziomym wierszu układu okresowego) wszystkie atomy mają dokładnie **tyle samo powłok elektronowych**, ale z każdym krokiem w prawo rośnie liczba protonów w jądrze (ładunek dodatni jądra). Sprawdź w poniższym modelu, co dzieje się wtedy z rozmiarem atomu i jego charakterem chemicznym.

```scene
model: chemia/uklad-okresowy
title: 'Okres 3 i charakter metaliczny'
caption: 'Kliknij numer okresu (z lewej), a pod tablicą pojawią się słupki z danymi. Argon jako gaz szlachetny nie ma tu wartości – tak jak w tabeli lekcji.'
height: 480
params: { metaloidy: true, tryb: promien }
controls:
  - id: tryb
    label: Wielkość
    type: choice
    value: promien
    options: [{ value: promien, label: promień atomowy }, { value: elektroujemnosc, label: elektroujemność }, { value: charakter, label: charakter }]
  - { id: z, label: Liczba atomowa Z, type: slider, min: 0, max: 118, step: 1, value: 0 }
  - { id: strzalki, label: Kierunki trendów, type: toggle, value: false }
steps:
  - title: 'Okres 3: atomy maleją w prawo'
    text: 'Sód, magnez, glin… chlor: wszystkie mają **3 powłoki**, ale ładunek jądra rośnie od $+11$ do $+17$. Promień maleje od $186\ \text{pm}$ (Na) do $99\ \text{pm}$ (Cl).'
    state: { tryb: promien, z: 0, okres: 3, strzalki: false }
  - title: 'Okres 3: elektroujemność rośnie'
    text: 'Silniejsze jądro mocniej przyciąga elektrony: elektroujemność rośnie od $0{,}93$ (Na) do $3{,}16$ (Cl). Argon nie ma wartości – jako gaz szlachetny prawie nie tworzy wiązań.'
    state: { tryb: elektroujemnosc, z: 0, okres: 3, strzalki: false }
  - title: Od metalu do niemetalu
    text: 'W tym samym okresie charakter zmienia się płynnie: Na, Mg, Al – metale, Si – metaloid, P, S, Cl – niemetale, Ar – gaz szlachetny.'
    state: { tryb: charakter, z: 0, okres: 3, strzalki: false }
  - title: Kierunki trendów
    text: 'Charakter metaliczny **rośnie w dół grupy i w lewo w okresie**. Najbardziej metaliczne pierwiastki leżą w lewym dolnym rogu (cez, frans), najbardziej niemetaliczne – w prawym górnym (fluor).'
    state: { tryb: charakter, z: 0, okres: 0, strzalki: true }
  - title: 'Twoja kolej: sprawdź trend'
    text: 'Kliknij numer innego okresu albo grupy głównej i sprawdź, czy słupki promienia układają się zgodnie z regułą: w dół grupy rośnie, w prawo w okresie maleje.'
    state: { tryb: promien, z: 0, okres: 2, strzalki: true }
parts:
  - id: slupki
    name: Słupki trendu
    text: 'Wartości dla podświetlonego okresu (od lewej do prawej) albo grupy (od góry do dołu). Kliknij słupek, żeby zobaczyć kartę pierwiastka.'
  - id: okresy
    name: Numery okresów
    text: 'Kliknij numer okresu, żeby podświetlić wiersz i zobaczyć jego słupki.'
  - id: schodki
    name: Granica schodkowa
    text: 'Oddziela metale od metaloidów i niemetali. W okresie 3 przechodzi między glinem a krzemem.'
  - id: legenda
    name: Legenda
    text: 'Opis kolorów albo kółek; po włączeniu przełącznika „Kierunki trendów” – strzałki pokazujące, w którą stronę rośnie dana wielkość.'
  - id: kratka
    name: Karta pierwiastka
    text: 'Dane klikniętego pierwiastka, w tym jego elektroujemność albo promień atomowy.'
```

Co dzieje się, gdy idziemy poziomo wzdłuż jednego okresu? Zbadajmy kompletny **okres 3**, w którym każdy atom ma dokładnie **3 powłoki elektronowe** ($K, L, M$):

| Pierwiastek | $\text{Na}$ | $\text{Mg}$ | $\text{Al}$ | $\text{Si}$ | $\text{P}$ | $\text{S}$ | $\text{Cl}$ | $\text{Ar}$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Liczba atomowa $Z$ (ładunek jądra) | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 |
| Liczba elektronów walencyjnych | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| Promień atomowy (pm) | 186 | 160 | 143 | 118 | 110 | 104 | 99 | – |
| Elektroujemność (Pauling) | 0,93 | 1,31 | 1,61 | 1,90 | 2,19 | 2,58 | 3,16 | – |
| Klasyfikacja | metal | metal | metal | metaloid | niemetal | niemetal | niemetal | niemetal (gaz szlachetny) |

Na pierwszy rzut oka wynik bywa zaskakujący: w prawo w okresie rośnie liczba protonów i elektronów, a mimo to **promień atomowy maleje** (od $186\ \text{pm}$ dla sodu do $99\ \text{pm}$ dla chloru)! Dlaczego?

```steps
title: Dlaczego atomy kurczą się w prawo w okresie?
steps:
  - icon: 1
    title: Ta sama liczba powłok
    text: 'Wszystkie pierwiastki okresu 3 – od sodu po argon – rozmieszczają elektrony na dokładnie **trzech powłokach** ($K, L, M$). Kolejne elektrony trafiają na tę samą zewnętrzną powłokę, a nie na nową, dalszą orbitę.'
  - icon: 2
    title: Coraz silniejsze jądro
    text: 'Z każdym krokiem w prawo liczba protonów w jądrze rośnie o 1 (od $+11$ w $\text{Na}$ do $+17$ w $\text{Cl}$). Dodatni ładunek jądra staje się coraz silniejszy.'
  - icon: 3
    title: Mocniejsze przyciąganie powłoki walencyjnej
    text: 'Silniejsze jądro mocniej ściąga całą chmurę elektronową do środka. W rezultacie **promień atomowy maleje**, a **elektroujemność rośnie**.'
  - icon: 4
    title: Przejście charakteru chemicznego
    text: 'Coraz trudniej oderwać elektron, a coraz łatwiej go przyciągnąć. Dlatego charakter pierwiastków płynnie zmienia się od typowych metali ($\text{Na, Mg, Al}$), przez metaloid ($\text{Si}$), do typowych niemetali ($\text{P, S, Cl}$) i bardzo mało reaktywnego gazu szlachetnego ($\text{Ar}$).'
done: Rozumiem mechanizm trendów w okresie
```

```callout
kind: zapamietaj
title: Mapa trendów w jednym zdaniu
text: |
  - **W dół grupy**: przybywa powłok $\to$ **rośnie promień atomowy**, **maleje elektroujemność**, **rośnie aktywność metali** (np. $\text{Li} < \text{Na} < \text{K}$), ale **maleje aktywność niemetali** (np. $\text{F}_2 > \text{Cl}_2 > \text{Br}_2 > \text{I}_2$).
  - **W prawo w okresie** (bez gazów szlachetnych): rośnie ładunek jądra przy tej samej liczbie powłok $\to$ **maleje promień atomowy**, **rośnie elektroujemność**, **słabnie charakter metaliczny**, a **rośnie charakter niemetaliczny** (np. $\text{Na, Mg, Al} \to \text{Si} \to \text{P, S, Cl}$).
```

## Ćwiczenia z analizą danych

```match
title: Rozpoznaj rodzinę pierwiastków po właściwościach
task: Połącz opis lub przykład z właściwą klasą pierwiastków.
pairs:
  - { left: 'Krzem ($\text{Si}$) i german ($\text{Ge}$) stosowane w półprzewodnikach', right: 'Metaloidy (półmetale)' }
  - { left: 'Sód ($\text{Na}$), miedź ($\text{Cu}$) i rtęć ($\text{Hg}$)', right: 'Metale' }
  - { left: 'Chlor ($\text{Cl}_2$), brom ($\text{Br}_2$) i siarka ($\text{S}_8$)', right: 'Niemetale' }
  - { left: 'Najbardziej elektroujemny pierwiastek w układzie ($3{,}98$)', right: 'Fluor ($\text{F}$) – najaktywniejszy niemetal' }
  - { left: 'Pierwiastek z grupy 1 będący w warunkach normalnych niemetalem', right: 'Wodór ($\text{H}$)' }
```

```order
title: Szeregowanie według rosnącego promienia atomowego
task: 'Ułóż podane pierwiastki okresu 3 od NAJMNIEJSZEGO do NAJWIĘKSZEGO promienia atomowego.'
items:
  - 'Chlor ($\text{Cl}$, grupa 17)'
  - 'Siarka ($\text{S}$, grupa 16)'
  - 'Krzem ($\text{Si}$, grupa 14)'
  - 'Magnez ($\text{Mg}$, grupa 2)'
  - 'Sód ($\text{Na}$, grupa 1)'
```

```reveal
title: 'Zadanie 1: Przewidywanie właściwości w grupie 2'
prompt: 'Beryl ($\text{Be}$), magnez ($\text{Mg}$), wapń ($\text{Ca}$) i bar ($\text{Ba}$) należą do grupy 2 (metale ziem alkalicznych). Promień atomowy magnezu wynosi $160\ \text{pm}$, a baru $222\ \text{pm}$. Oszacuj, czy promień atomowy wapnia leży między tymi wartościami, oraz wskaż, który z tej czwórki metali reaguje z wodą najgwałtowniej. Uzasadnij odpowiedź.'
hint: 'Sprawdź kolejność tych czterech pierwiastków z góry na dół w grupie 2: $\text{Be} \to \text{Mg} \to \text{Ca} \to \text{Ba}$. Przypomnij sobie, jak liczba powłok wpływa na promień atomowy i łatwość oddawania elektronów.'
answer: 'Wapń ($\text{Ca}$, okres 4) leży w grupie 2 między magnezem (okres 3) a barem (okres 6), więc ma więcej powłok niż $\text{Mg}$ i mniej niż $\text{Ba}$. Jego promień atomowy wynosi rzeczywiście pomiędzy $160\ \text{pm}$ a $222\ \text{pm}$ (dokładnie $197\ \text{pm}$). Najgwałtowniej z wodą reaguje **bar ($\text{Ba}$)**, ponieważ ma największy promień atomowy (6 powłok elektronowych) i najniższą elektroujemność – jego dwa elektrony walencyjne są najsłabiej przyciągane przez jądro, więc najłatwiej je oddaje.'
```

```reveal
title: 'Zadanie 2: Tajemniczy pierwiastek X z okresu 4'
prompt: 'Pewien pierwiastek X leży w okresie 4 i grupie 14. W temperaturze pokojowej jest kruchym, szarobiałym ciałem stałym o metalicznym połysku, którego przewodnictwo elektryczne rośnie po podgrzaniu. Zidentyfikuj ten pierwiastek i określ, do jakiej z trzech klas (metale, niemetale, metaloidy) należy. Czy jego elektroujemność jest większa czy mniejsza niż elektroujemność krzemu?'
hint: 'W grupie 14 kolejno od okresu 2 leżą: węgiel ($\text{C}$), krzem ($\text{Si}$), german ($\text{Ge}$), cyna ($\text{Sn}$), ołów ($\text{Pb}$).'
answer: 'Pierwiastkiem z okresu 4 i grupy 14 jest **german ($\text{Ge}$)**. Opisane cechy (kruchość, połysk, wzrost przewodnictwa ze wzrostem temperatury, czyli półprzewodnictwo) jednoznacznie wskazują na **metaloid (półmetal)**. Ponieważ german leży pod krzemem w tej samej grupie 14, ma o jedną powłokę elektronową więcej i większy promień atomowy, więc z ogólnego trendu w dół grupy można by oczekiwać nieco **mniejszej** elektroujemności. Tablice podają jednak dla germanu $2{,}01$, a dla krzemu $1{,}90$ (skala Paulinga): elektroujemności są zbliżone, a german ma nawet nieco **większą**. To znany wyjątek od trendu – german stoi w okresie 4 tuż za dziesięcioma metalami przejściowymi (podobnie gal ma wyższą elektroujemność niż glin).'
```

## Sprawdź się

```quiz
title: 'Sprawdź się: klasyfikacja i trendy okresowe'
questions:
  - question: 'Który zestaw zawiera WYŁĄCZNIE metaloidy (półmetale)?'
    options:
      - text: '$\text{B, Si, Ge, As}$'
        correct: true
      - text: '$\text{Al, Si, P, S}$'
        feedback: 'Glin ($\text{Al}$) to metal, a fosfor ($\text{P}$) i siarka ($\text{S}$) to niemetale.'
      - text: '$\text{C, Si, Sn, Pb}$'
        feedback: 'Węgiel ($\text{C}$) jest niemetalem, a cyna ($\text{Sn}$) i ołów ($\text{Pb}$) to metale.'
      - text: '$\text{Li, Be, B, C}$'
        feedback: 'Lit i beryl to metale, węgiel to niemetal – tylko bor ($\text{B}$) z tej czwórki jest metaloidem.'
    explanation: 'Metaloidy tworzą schodkową granicę między metalami i niemetalami: $\text{B, Si, Ge, As, Sb, Te}$.'
  - question: 'Dlaczego promień atomowy maleje, gdy przechodzimy w okresie 3 od sodu ($\text{Na}$) do chloru ($\text{Cl}$)?'
    options:
      - text: 'Rośnie ładunek dodatni jądra przy tej samej liczbie powłok elektronowych, więc powłoka walencyjna jest silniej przyciągana.'
        correct: true
      - text: 'Maleje liczba powłok elektronowych w atomach.'
        feedback: 'Wszystkie pierwiastki okresu 3 mają dokładnie 3 powłoki elektronowe.'
      - text: 'Maleje liczba elektronów walencyjnych.'
        feedback: 'W prawo w okresie liczba elektronów walencyjnych rośnie od 1 do 7 (a dla argonu wynosi 8).'
      - text: 'Atomy niemetali zawsze tracą wewnętrzne powłoki.'
        feedback: 'Wewnętrzne powłoki pozostają wypełnione – zmienia się siła przyciągania przez rosnący ładunek jądra.'
  - question: 'W którym szeregu metale grupy 1 uporządkowano zgodnie ze WZROSTEM ich aktywności chemicznej?'
    options:
      - text: '$\text{Li} < \text{Na} < \text{K} < \text{Cs}$'
        correct: true
      - text: '$\text{Cs} < \text{K} < \text{Na} < \text{Li}$'
        feedback: 'To kierunek malejącej aktywności – cez oddaje elektron walencyjny najłatwiej ze wszystkich wymienionych metali.'
      - text: '$\text{Na} < \text{Li} < \text{K} < \text{Cs}$'
        feedback: 'Sód ma większy promień niż lit (3 powłoki zamiast 2), więc jest od niego aktywniejszy.'
  - question: 'Jak zmienia się aktywność chemiczna niemetali w grupie 17 od fluoru ($\text{F}_2$) do jodu ($\text{I}_2$) i dlaczego?'
    options:
      - text: 'Maleje, ponieważ rośnie promień atomowy i jądro słabiej przyciąga brakujący elektron.'
        correct: true
      - text: 'Rośnie, ponieważ przybywa powłok elektronowych i łatwiej oddać elektron.'
        feedback: 'Łatwiejsze oddawanie elektronów zwiększa aktywność metali, a nie niemetali!'
      - text: 'Pozostaje stała, bo wszystkie fluorowce mają po 7 elektronów walencyjnych.'
        feedback: 'Taka sama liczba elektronów walencyjnych daje podobny typ związków, ale siła reakcji zależy także od promienia i elektroujemności.'
  - question: 'Która cecha odróżnia typowy metaloid (np. krzem) od typowego metalu (np. miedzi)?'
    options:
      - text: 'Krzem jest kruchy, a jego przewodnictwo elektryczne rośnie wraz ze wzrostem temperatury.'
        correct: true
      - text: 'Krzem jest gazem w temperaturze pokojowej.'
        feedback: 'Krzem jest ciałem stałym o bardzo wysokiej temperaturze topnienia ($1414\ ^\circ\text{C}$).'
      - text: 'Krzem jest bardziej kowalny od miedzi.'
        feedback: 'To miedź jest kowalna i ciągła – krzem pęka pod uderzeniem.'
```

## Podsumowanie

- Około **80%** pierwiastków to **metale** (lewa strona i środek układu), prawy górny róg (oraz wodór) zajmują **niemetale**, a na schodkowej granicy leżą **metaloidy (półmetale)**: $\text{B, Si, Ge, As, Sb, Te}$.
- **Krzem ($\text{Si}$)** jako półprzewodnik, którego przewodnictwem można sterować przez domieszkowanie i temperaturę, stanowi podstawę nowoczesnej elektroniki i fotowoltaiki.
- **W dół grupy** przybywa powłok elektronowych, dlatego **rośnie promień atomowy** i **maleje elektroujemność**. Sprzyja to oddawaniu elektronów (rośnie aktywność metali: $\text{Li} < \text{Na} < \text{K}$), ale utrudnia ich przyjmowanie (maleje aktywność niemetali: $\text{F}_2 > \text{Cl}_2 > \text{Br}_2 > \text{I}_2$).
- **W prawo w okresie** liczba powłok pozostaje taka sama, a rośnie ładunek jądra – dlatego **promień atomowy maleje**, **elektroujemność rośnie**, a charakter pierwiastków przechodzi płynnie od metali, przez metaloid, do niemetali (np. $\text{Na, Mg, Al} \to \text{Si} \to \text{P, S, Cl, Ar}$).
