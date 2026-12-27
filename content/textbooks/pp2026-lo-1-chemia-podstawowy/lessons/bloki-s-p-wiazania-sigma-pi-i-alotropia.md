---
title: "Bloki s i p, wiązania σ i π oraz odmiany alotropowe węgla"
requirements: ["II.2", "III.3", "III.6"]
minutes: 45
status: recenzja
goals:
  - 'przyporządkujesz pierwiastki do bloków konfiguracyjnych s i p na podstawie ich konfiguracji elektronowej,'
  - 'rozpoznasz i wskażesz wiązania typu σ oraz π w cząsteczkach związków nieorganicznych i organicznych,'
  - 'wyjaśnisz, czym jest zjawisko alotropii pierwiastków,'
  - 'porównasz budowę, właściwości i zastosowania diamentu, grafitu, grafenu oraz fullerenów.'
keywords: [blok s, blok p, podpowłoka, wiązanie sigma, wiązanie pi, alotropia, diament, grafit, grafen, fullereny]
---

## Jeden pierwiastek, dwa skrajnie różne materiały

Trzymasz w ręku ołówek z miękkim grafitem, a obok widzisz brylant w pierścionku lub diamentową tarczę tnącą w warsztacie. Grafit brudzi papier i przewodzi prąd elektryczny w bateriach, natomiast diament tnie szkło i pozostaje doskonałym izolatorem. Oba te materiały tworzy wyłącznie jeden pierwiastek – węgiel.

Ta zaskakująca różnica pokazuje, że o właściwościach materii decyduje nie tylko rodzaj atomów, lecz przede wszystkim przestrzenny sposób ich połączenia. Zrozumienie układu elektronów oraz typów wiązań wyjaśnia budowę nowoczesnych materiałów, w tym ultracienkiego grafenu stosowanego w elektronice. Tę wiedzę wykorzystasz później w chemii organicznej, analizując reaktywność związków z wiązaniami wielokrotnymi oraz projektowanie nowych tworzyw.

```recap
title: 'Zanim zaczniesz – przypomnij sobie podstawy'
prompt: 'Dzisiejsza lekcja łączy współczesny model atomu z budową wiązań kowalencyjnych. Otwórz kartę, jeśli chcesz odświeżyć wcześniejsze pojęcia.'
tabs:
  - label: 'Model kwantowo-mechaniczny atomu'
    text: 'We współczesnym modelu atomu elektrony nie poruszają się po sztywnych kołowych torach, lecz tworzą chmury prawdopodobieństwa zwane orbitalami.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/ewolucja-modeli-atomu
    linkLabel: 'Wróć do lekcji o modelach atomu'
  - label: 'Powłoki elektronowe i układ okresowy'
    text: 'Elektrony otaczają jądro na kolejnych powłokach ($K, L, M, N$), a liczba elektronów walencyjnych zależy od numeru grupy w układzie okresowym.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/sklad-powietrza-i-konfiguracje
    linkLabel: 'Wróć do lekcji o konfiguracjach'
  - label: 'Wiązanie kowalencyjne i wiązania wielokrotne'
    text: 'Atomy niemetali tworzą wiązania kowalencyjne przez uwspólnianie jednej, dwóch lub trzech par elektronów.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/wiazanie-kowalencyjne-i-wzory-elektronowe
    linkLabel: 'Wróć do lekcji o wiązaniu kowalencyjnym'
```

## Podpowłoki i bloki konfiguracyjne s oraz p

Wiesz już, że elektrony w atomie zajmują powłoki o kolejnych numerach $n = 1, 2, 3, 4\dots$ (oznaczane też literami $K, L, M, N$). Wewnątrz powłoki elektrony zajmują **orbitale**. **Orbital** to obszar przestrzeni wokół jądra, w którym prawdopodobieństwo znalezienia elektronu jest największe; **nie jest** on sztywną kolistą orbitą, po której elektron krąży jak planeta.

Zbiór orbitali o tym samym kształcie i tej samej energii wewnątrz jednej powłoki tworzy **podpowłokę**. Podpowłoka **nie jest** osobną powłoką leżącą dalej od jądra, lecz wewnętrznym podziałem konkretnej powłoki. Dla pierwszych dwudziestu pierwiastków ($Z \le 20$) zapełniamy wyłącznie podpowłoki typu **$s$** i **$p$**.

Podpowłoka **$s$** zawiera zawsze jeden kulisty orbital i mieści maksymalnie **2 elektrony** (np. $1s^2$, $2s^2$, $3s^2$). Podpowłoka **$p$** składa się z trzech równocennych orbitali i mieści maksymalnie **6 elektronów** (np. $2p^6$, $3p^6$). Kolejność ich zapełniania do wapnia ($Z = 20$) to:

$$
1s \to 2s \to 2p \to 3s \to 3p \to 4s
$$

To, która podpowłoka zapełnia się jako **ostatnia** w atomie pierwiastka, wyznacza jego **blok konfiguracyjny** w układzie okresowym. Blok konfiguracyjny **nie pokrywa się** w pełni z pojedynczą grupą ani okresem – na przykład hel stoi w grupie 18 razem z gazami szlachetnymi, ale należy do bloku $s$.

- **Blok $s$** tworzą pierwiastki grup **1 i 2** oraz **hel** ($\text{He}$, grupa 18). Ich elektrony o najwyższej energii trafiają na podpowłokę $s$ (np. sód $\text{Na}$: $1s^2 2s^2 2p^6 3s^1$, wapń $\text{Ca}$: $1s^2 2s^2 2p^6 3s^2 3p^6 4s^2$).
- **Blok $p$** tworzą pierwiastki grup **13–18** (z wyjątkiem helu). Ich ostatnie elektrony zapełniają podpowłokę $p$ (np. węgiel $\text{C}$: $1s^2 2s^2 2p^2$, chlor $\text{Cl}$: $1s^2 2s^2 2p^6 3s^2 3p^5$).

```scene
model: chemia/orbitale-i-klatki-hunda
title: 'Podpowłoki s i p oraz bloki w układzie okresowym'
caption: 'Przesuwaj suwak liczby atomowej Z (od 1 do 20) i obserwuj, jak ostatni elektron wyznacza kolor bloku w układzie okresowym po prawej.'
height: 490
start: steps
params: { z: 6, ladunek: 0, nl: false }
controls:
  - id: z
    label: 'Liczba atomowa Z'
    type: slider
    min: 1
    max: 20
    step: 1
    value: 6
steps:
  - title: 'Sód – przedstawiciel bloku s'
    text: 'Atom sodu ($Z = 11$) ma konfigurację $1s^2 2s^2 2p^6 3s^1$. Ostatni elektron trafia na podpowłokę $3s$, więc sód leży w grupie 1 i należy do **bloku $s$**.'
    focus: klatki
    state: { z: 11 }
  - title: 'Hel – wyjątkowe położenie w grupie 18'
    text: 'Hel ($Z = 2$) ma konfigurację $1s^2$. Choć stoi w grupie gazów szlachetnych ze względu na trwały dublet, należy do **bloku $s$**.'
    focus: uklad-mini
    state: { z: 2 }
  - title: 'Węgiel – początek bloku p'
    text: 'Atom węgla ($Z = 6$) ma konfigurację $1s^2 2s^2 2p^2$. Ostatnie elektrony zajmują podpowłokę $2p$, dlatego węgiel należy do **bloku $p$** (grupa 14).'
    focus: konfiguracja
    state: { z: 6 }
  - title: 'Chlor i wapń – przejście przez okres 3 do 4'
    text: 'Chlor ($Z = 17$, koniec $3p^5$) należy do **bloku $p$**. Sprawdź teraz $Z = 20$ (wapń): po zapełnieniu $3p^6$ elektrony wchodzą na $4s^2$, więc wapń wraca do **bloku $s$**.'
    state: { z: 20 }
parts:
  - id: konfiguracja
    name: 'Zapis konfiguracji i blok'
    text: 'Pokazuje pełny i skrócony zapis podpowłok oraz wynikający z niego blok, okres i grupę pierwiastka.'
  - id: klatki
    name: 'Drabina podpowłok'
    text: 'Każda klatka to jeden orbital. Podpowłoka $s$ ma jedną klatkę, a podpowłoka $p$ ma trzy klatki.'
  - id: uklad-mini
    name: 'Mapa bloków układu okresowego'
    text: 'Kolor niebieski oznacza blok $s$ (grupy 1, 2 i hel), a kolor fioletowy oznacza blok $p$ (grupy 13–18 bez helu).'
```

## Wiązania typu $\sigma$ (sigma) oraz $\pi$ (pi)

Wiązanie kowalencyjne powstaje przez nakładanie się orbitali elektronowych sąsiednich atomów. Symbole **$\sigma$** i **$\pi$** **nie oznaczają** nowych rodzajów wiązań obok wiązania jonowego czy metalicznego, lecz dwa geometryczne sposoby nakładania się orbitali w wiązaniu kowalencyjnym.

- **Wiązanie $\sigma$ (sigma)** powstaje, gdy orbitale nakładają się **czołowo**, dokładnie wzdłuż prostej łączącej jądra obu atomów (osi wiązania). Jest to wiązanie bardzo silne i występuje jako pierwsze między każdą parą połączonych atomów.
- **Wiązanie $\pi$ (pi)** powstaje, gdy równoległe orbitale $p$ nakładają się **bocznie**, tworząc obszary zagęszczenia chmury elektronowej nad i pod osią wiązania. Wiązanie $\pi$ **nigdy nie występuje samodzielnie** bez wiązania $\sigma$ – pojawia się dopiero jako drugie lub trzecie wiązanie, jest słabsze i łatwiej pęka w reakcjach.

```callout
kind: zapamietaj
title: 'Prosta reguła liczenia wiązań σ i π'
text: |
  Typ wiązania odczytasz bezpośrednio z jego krotności we wzorze strukturalnym:
  - każde **wiązanie pojedyncze** ($\text{A}-\text{B}$) to **$1$ wiązanie $\sigma$**,
  - każde **wiązanie podwójne** ($\text{A}=\text{B}$) to **$1$ wiązanie $\sigma$ i $1$ wiązanie $\pi$**,
  - każde **wiązanie potrójne** ($\text{A}\equiv\text{B}$) to **$1$ wiązanie $\sigma$ i $2$ wiązania $\pi$**.
```

Zastosujmy tę regułę do znanych cząsteczek związków nieorganicznych i organicznych:

| Cząsteczka | Wzór strukturalny | Liczba wiązań $\sigma$ | Liczba wiązań $\pi$ | Komentarz |
| :--- | :---: | :---: | :---: | :--- |
| Chlorowodór ($\text{HCl}$) | $\text{H}-\text{Cl}$ | $1$ | $0$ | jedno wiązanie pojedyncze |
| Tlen ($\text{O}_2$) | $\text{O}=\text{O}$ | $1$ | $1$ | jedno wiązanie podwójne |
| Azot ($\text{N}_2$) | $\text{N}\equiv\text{N}$ | $1$ | $2$ | jedno wiązanie potrójne |
| Tlenek węgla(IV) ($\text{CO}_2$) | $\text{O}=\text{C}=\text{O}$ | $2$ | $2$ | dwa wiązania podwójne |
| Metan ($\text{CH}_4$) | cztery wiązania $\text{C}-\text{H}$ | $4$ | $0$ | same wiązania pojedyncze |
| Eten ($\text{C}_2\text{H}_4$) | $\text{H}_2\text{C}=\text{CH}_2$ | $5$ | $1$ | cztery $\text{C}-\text{H}$ ($4\sigma$) oraz jedno $\text{C}=\text{C}$ ($1\sigma + 1\pi$) |
| Etyn ($\text{C}_2\text{H}_2$) | $\text{H}-\text{C}\equiv\text{C}-\text{H}$ | $3$ | $2$ | dwa $\text{C}-\text{H}$ ($2\sigma$) oraz jedno $\text{C}\equiv\text{C}$ ($1\sigma + 2\pi$) |

```scene
model: chemia/liczenie-sigma-pi
title: Dlaczego dwie chmury nad i pod osią to jedno wiązanie π?
experiment: Spójrz na etyn wzdłuż osi. Policz kolory chmur π, a potem ich części. Dlaczego wyniki są różne?
height: 405
syncSteps: true
start: steps
controls:
  - id: wartosc
    type: choice
    label: Cząsteczka
    value: 0
    options:
      - label: Etan
        value: 0
      - label: Eten
        value: 1
      - label: Etyn
        value: 2
steps:
  - state:
      wartosc: 0
    title: Wzdłuż jednej osi
    text: Pierwsza wspólna para elektronów tworzy wiązanie σ. Największe zagęszczenie elektronów między jądrami leży na osi. Gdy patrzysz wzdłuż niej, widzisz środek.
  - state:
      wartosc: 1
    title: Dwie części jednej chmury
    text: Druga para tworzy wiązanie π. Oba żółte obszary należą do jednego wiązania. Są po przeciwnych stronach osi, na której nadal jest σ.
  - state:
      wartosc: 2
    title: Obróć punkt widzenia
    text: Spójrz na prawy rysunek. Trzecia para tworzy drugie π, prostopadłe do pierwszego. Z boku pomijamy tę fioletową chmurę, bo zasłoniłaby widok na oś.
caption: Po lewej patrzysz z boku, po prawej wzdłuż linii łączącej jądra węgli. Kształty oznaczają obszary obecności elektronów. Wodory pomijamy.
```

## Alotropia pierwiastków – cztery oblicza węgla

Zdolność jednego pierwiastka do występowania w tym samym stanie skupienia w kilku odmianach o różnej budowie nazywamy **alotropią**. Odmiany alotropowe różnią się sposobem połączenia atomów (jak diament i grafit) albo ich liczbą w cząsteczce (jak tlen $\text{O}_2$ i ozon $\text{O}_3$).

Uważaj na częstą pomyłkę: **alotropia to nie izotopy**. Izotopy różnią się liczbą neutronów wewnątrz jądra atomowego, natomiast odmiany alotropowe budują takie same atomy, tylko inaczej połączone w przestrzeni. Alotropią **nie jest** również zwykła zmiana stanu skupienia, na przykład topnienie lodu w ciekłą wodę.

Węgiel tworzy w stanie stałym niezwykle zróżnicowane odmiany alotropowe. Różnice między diamentem, grafitem, grafenem i fullerenami wynikają właśnie z tego, czy atomy węgla łączą się wyłącznie wiązaniami $\sigma$, czy tworzą również układ ruchliwych elektronów $\pi$.

```scene
model: chemia/krysztal-alotropia-wegla
title: 'Cztery odmiany alotropowe węgla w przestrzeni 3D'
caption: 'Obracaj modele myszą lub palcem. Przełączaj odmiany, włącz chmurę elektronów π w graficie i przesuń górną warstwę.'
height: 470
start: steps
params: { odmiana: diament, pi: false, przesun: 0 }
controls:
  - id: odmiana
    label: 'Odmiana węgla'
    type: choice
    options:
      - { value: diament, label: Diament }
      - { value: grafit, label: Grafit }
      - { value: grafen, label: Grafen }
      - { value: fuleren, label: 'Fulleren C₆₀' }
  - id: pi
    label: 'Chmura elektronów π'
    type: toggle
    value: false
  - id: przesun
    label: 'Przesuń warstwę grafitu'
    type: slider
    min: 0
    max: 100
    step: 5
    value: 0
steps:
  - title: 'Diament – sztywna sieć wiązań σ'
    text: 'Każdy atom węgla łączy się z czterema sąsiadami silnymi wiązaniami $\sigma$ w wierzchołkach czworościanu (kąt $109{,}5^\circ$). Brak swobodnych elektronów sprawia, że diament jest izolatorem i ma rekordową twardość.'
    focus: tetraedr
    state: { odmiana: diament, pi: false, przesun: 0 }
  - title: 'Grafit – warstwy i ruchliwe elektrony π'
    text: 'W warstwie każdy atom węgla tworzy trzy wiązania $\sigma$, a czwarty elektron walencyjny tworzy wspólną chmurę $\pi$ nad i pod warstwą. Dzięki tym zdelokalizowanym elektronom grafit przewodzi prąd elektryczny.'
    focus: chmura-pi
    state: { odmiana: grafit, pi: true, przesun: 0 }
  - title: 'Dlaczego grafit brudzi papier?'
    text: 'Między płaskimi warstwami grafitu działają tylko słabe siły van der Waalsa (odległość $0{,}335\ \text{nm}$). Przesuwanie górnej warstwy wymaga minimalnej siły, więc grafit łuszczy się na papierze.'
    focus: warstwa
    state: { odmiana: grafit, pi: false, przesun: 70 }
  - title: 'Grafen – jedna warstwa o grubości atomu'
    text: 'Grafen to pojedyncza płaszczyzna sześciokątów wyodrębniona z grafitu. Łączy niezwykłą wytrzymałość mechaniczną z doskonałym przewodnictwem cieplnym i elektrycznym.'
    focus: chmura-pi
    state: { odmiana: grafen, pi: true, przesun: 0 }
  - title: 'Fulleren C₆₀ – węglowa klatka'
    text: 'Cząsteczka $\text{C}_{60}$ przypomina piłkę nożną złożoną z $12$ pięciokątów i $20$ sześciokątów. W ciele stałym takie osobne cząsteczki tworzą miękki kryształ molekularny.'
    focus: pieciokaty
    state: { odmiana: fuleren, pi: false, przesun: 0 }
parts:
  - id: siec
    name: 'Szkielet węglowy'
    text: 'Układ atomów węgla i wiązań kowalencyjnych tworzących kryształ lub cząsteczkę.'
  - id: tetraedr
    name: 'Węzeł tetraedryczny diamentu'
    text: 'Cztery równocenne wiązania $\sigma$ rozmieszczone w przestrzeni pod kątem $109{,}5^\circ$.'
  - id: warstwa
    name: 'Warstwa grafitu'
    text: 'Płaska sieć sześciokątów, którą łatwo przesunąć względem sąsiedniej warstwy.'
  - id: odstep
    name: 'Odległość między warstwami'
    text: 'Odstęp $0{,}335\ \text{nm}$ jest ponad dwa razy większy niż długość wiązania $\text{C}-\text{C}$ ($0{,}142\ \text{nm}$).'
  - id: chmura-pi
    name: 'Zdelokalizowana chmura π'
    text: 'Wspólne elektrony poruszające się swobodnie wzdłuż całej warstwy węgla.'
  - id: pieciokaty
    name: 'Pierścienie pięcioczłonowe'
    text: 'Obecność pięciokątów wygina płaską sieć sześciokątów w zamkniętą sferyczną klatkę $\text{C}_{60}$.'
```

Zestawienie najważniejszych cech oraz praktycznych zastosowań czterech odmian alotropowych węgla przedstawia poniższa tabela.

| Odmiana | Budowa i wiązania | Najważniejsze właściwości | Typowe zastosowania |
| :--- | :--- | :--- | :--- |
| **Diament** | przestrzenna sieć kowalencyjna; $4$ wiązania $\sigma$ na atom $\text{C}$ | najwyższa twardość, bezbarwny, przezroczysty, izolator elektryczny, bardzo wysoka temperatura topnienia | narzędzia tnące i wiertła, proszki ścierne, jubilerstwo |
| **Grafit** | warstwy sześciokątów ($3\sigma$ + chmura $\pi$); między warstwami słabe siły van der Waalsa | szaroczarny, miękki, łupliwy, tłusty w dotyku, przewodzi prąd i ciepło | elektrody, wkłady do ołówków, suche smary, tygle ogniotrwałe |
| **Grafen** | pojedyncza płaska warstwa sześciokątów ($3\sigma$ + chmura $\pi$) | niemal przezroczysty, wyjątkowo wytrzymały na rozciąganie, znakomicie przewodzi prąd i ciepło | elastyczna elektronika, czujniki, kompozyty, ogniwa nowej generacji |
| **Fullereny (np. $\text{C}_{60}$)** | zamknięte cząsteczki (klatki z pięciokątów i sześciokątów); kryształ molekularny | stosunkowo miękkie, rozpuszczają się w rozpuszczalnikach niepolarnych (np. toluenie) | nośniki leków w badaniach medycznych, fotowoltaika, nanomateriały |

```reveal
title: 'Zadanie do przećwiczenia: Konfiguracja, blok i wiązania'
prompt: 'Dla pierwiastka o liczbie atomowej $Z = 7$ zapisz pełną konfigurację podpowłokową, określ jego blok konfiguracyjny oraz podaj liczbę wiązań $\sigma$ i $\pi$ w jego dwuatomowej cząsteczce.'
hint: 'Siedem elektronów zapełnia kolejno $1s$, $2s$ i część podpowłoki $2p$. Przypomnij sobie, ile par elektronowych uwspólniają dwa atomy azotu w cząsteczce $\text{N}_2$.'
answer: |
  Pierwiastek o $Z = 7$ to **azot ($\text{N}$)**.
  - Pełna konfiguracja elektronowa: $1s^2 2s^2 2p^3$.
  - Ostatnie elektrony trafiają na podpowłokę $2p$, więc azot należy do **bloku $p$**.
  - W cząsteczce $\text{N}_2$ atomy łączy wiązanie potrójne ($\text{N}\equiv\text{N}$), które składa się z **$1$ wiązania $\sigma$** oraz **$2$ wiązań $\pi$**.
```

## Sprawdź się

```quiz
title: 'Bloki s i p, wiązania σ i π oraz alotropia węgla'
questions:
  - question: 'Atom pierwiastka $X$ ma konfigurację elektronową $1s^2 2s^2 2p^6 3s^2 3p^4$. Do którego bloku konfiguracyjnego należy ten pierwiastek?'
    options:
      - text: 'Do bloku $s$, ponieważ ma pełną podpowłokę $3s^2$.'
        feedback: 'O przynależności do bloku decyduje podpowłoka zapełniana jako ostatnia, a nie wcześniejsza pełna podpowłoka.'
      - text: 'Do bloku $p$, ponieważ ostatnie elektrony zapełniają podpowłokę $3p$.'
        correct: true
      - text: 'Do bloku $d$, ponieważ leży w trzecim okresie.'
        feedback: 'W trzecim okresie występują wyłącznie pierwiastki bloków $s$ oraz $p$.'
      - text: 'Do bloku $s$ i $p$ jednocześnie.'
        feedback: 'Każdy pierwiastek należy dokładnie do jednego bloku konfiguracyjnego.'
    explanation: 'Konfiguracja kończy się na $3p^4$ (siarka, grupa 16), zatem ostatnia zapełniana podpowłoka to $p$, co jednoznacznie wskazuje na blok $p$.'

  - question: 'Ile wiązań typu $\sigma$ oraz ile wiązań typu $\pi$ zawiera cząsteczka etenu ($\text{H}_2\text{C}=\text{CH}_2$)?'
    options:
      - text: '$4$ wiązania $\sigma$ i $2$ wiązania $\pi$'
        feedback: 'W wiązaniu podwójnym $\text{C}=\text{C}$ jedno wiązanie jest typu $\sigma$, a tylko jedno typu $\pi$.'
      - text: '$5$ wiązań $\sigma$ i $1$ wiązanie $\pi$'
        correct: true
      - text: '$6$ wiązań $\sigma$ i $0$ wiązań $\pi$'
        feedback: 'Wiązanie podwójne zawsze zawiera jedno wiązanie $\pi$.'
      - text: '$1$ wiązanie $\sigma$ i $1$ wiązanie $\pi$'
        feedback: 'Pominięto cztery pojedyncze wiązania $\text{C}-\text{H}$, z których każde jest wiązaniem $\sigma$.'
    explanation: 'Cztery pojedyncze wiązania $\text{C}-\text{H}$ dają $4\sigma$, a wiązanie podwójne $\text{C}=\text{C}$ daje $1\sigma$ i $1\pi$. Łącznie daje to $5\sigma$ i $1\pi$.'

  - question: 'Dlaczego grafit przewodzi prąd elektryczny, podczas gdy diament jest izolatorem?'
    options:
      - text: 'Grafit zawiera domieszki metali, a diament jest czystym węglem.'
        feedback: 'Zarówno grafit, jak i diament są odmianami czystego węgla.'
      - text: 'W graficie każdy atom węgla oddaje jeden elektron do wspólnej, ruchliwej chmury $\pi$, a w diamencie wszystkie cztery elektrony walencyjne są związane w sztywnych wiązaniach $\sigma$.'
        correct: true
      - text: 'W diamencie atomy węgla mają wiązania jonowe, które blokują przepływ prądu.'
        feedback: 'W diamencie między atomami węgla występują wiązania kowalencyjne, a nie jonowe.'
      - text: 'Grafit jest zbudowany z pojedynczych cząsteczek $\text{C}_{60}$ poruszających się swobodnie.'
        feedback: 'Cząsteczki $\text{C}_{60}$ tworzą fulleren, natomiast grafit ma budowę warstwową.'
    explanation: 'Przewodnictwo elektryczne wymaga ruchliwych nośników ładunku. W graficie są nimi zdelokalizowane elektrony $\pi$ poruszające się wzdłuż warstw.'

  - question: 'Które zdanie poprawnie opisuje zjawisko alotropii?'
    options:
      - text: 'Jest to występowanie atomów tego samego pierwiastka o różnej liczbie neutronów.'
        feedback: 'To definicja izotopów, a nie odmian alotropowych.'
      - text: 'Jest to występowanie tego samego pierwiastka w tym samym stanie skupienia w odmianach różniących się budową i właściwościami.'
        correct: true
      - text: 'Jest to zmiana stanu skupienia substancji pod wpływem ogrzewania.'
        feedback: 'Topnienie i parowanie to przemiany fazowe, a nie alotropia.'
      - text: 'Jest to tworzenie różnych związków chemicznych przez jeden pierwiastek z tlenem.'
        feedback: 'Alotropia dotyczy wyłącznie pierwiastka w stanie wolnym, nie jego związków z innymi pierwiastkami.'
    explanation: 'Alotropia polega na tym, że jeden pierwiastek (np. węgiel lub tlen) tworzy odmiany o różnej strukturze krystalicznej lub liczbie atomów w cząsteczce.'
```

## Podsumowanie

- **Blok konfiguracyjny** zależy od ostatniej zapełnianej podpowłoki: grupy 1, 2 i hel tworzą **blok $s$**, a grupy 13–18 (bez helu) tworzą **blok $p$**.
- **Wiązanie $\sigma$** powstaje przez czołowe nakładanie orbitali wzdłuż osi wiązania, natomiast **wiązanie $\pi$** powstaje przez słabsze nakładanie boczne.
- Wiązanie pojedyncze zawiera $1\sigma$, podwójne składa się z $1\sigma$ i $1\pi$, a potrójne z $1\sigma$ i $2\pi$.
- **Alotropia** to występowanie jednego pierwiastka w odmianach o różnej budowie; węgiel tworzy twardy **diament** (sieć $4\sigma$), przewodzący i miękki **grafit** (warstwy $3\sigma + \pi$), jednoatomowy **grafen** oraz kuliste **fullereny** ($\text{C}_{60}$).
