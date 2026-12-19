---
title: "Siła Lorentza i ruch cząstek naładowanych w polu magnetycznym: cyklotron i spektrometr mas"
requirements: ["IX.2", "IX.4"]
minutes: 50
status: recenzja
goals:
  - obliczysz wartość siły Lorentza oraz wyznaczysz jej kierunek i zwrot dla cząstek o ładunku dodatnim i ujemnym za pomocą reguły lewej dłoni,
  - uzasadnisz, dlaczego stałe pole magnetyczne nie wykonuje pracy i nie zmienia energii kinetycznej cząstki naładowanej,
  - wyprowadzisz wzory na promień i okres obiegu cząstki w jednorodnym polu magnetycznym oraz parametry toru śrubowego przy wlocie ukośnym,
  - wyjaśnisz zasadę działania cyklotronu, selektora prędkości i spektrometru masowego oraz rozwiążesz zadania łączące przyspieszanie w polu elektrycznym z ruchem w polu magnetycznym.
keywords: [siła Lorentza, ruch cząstki w polu magnetycznym, promień Larmora, okres obiegu, cyklotron, linia śrubowa, skok śruby, selektor prędkości, spektrometr masowy, izotopy, pułapka magnetyczna]
---

## Jak ważyć pojedyncze atomy i zawracać protony pędzące w akceleratorze?

Nie da się położyć pojedynczego atomu neonu na szalce wagi laboratoryjnej, a mimo to fizycy i chemicy potrafią z oszałamiającą precyzją zmierzyć masę konkretnego izotopu i rozdzielić atomy różniące się zaledwie masą dwóch neutronów. Podobnie w akceleratorach cząstek – takich jak cyklotron czy Wielki Zderzacz Hadronów (LHC) – wiązki protonów muszą krążyć po ściśle określonych torach kołowych, nie dotykając ścianek rury próżniowej.

Jakie „niewidzialne narzędzie” potrafi zakrzywiać tory pojedynczych, subatomowych cząstek bez żadnego mechanicznego kontaktu? W poprzedniej lekcji poznaliśmy siłę elektrodynamiczną działającą na drut z prądem. Ponieważ jednak prąd elektryczny to nic innego jak uporządkowany ruch milionów elektronów lub jonów, siła działająca na drut jest w rzeczywistości sumą sił działających na **każdą poruszającą się cząstkę naładowaną z osobna**. Tę fundamentalną siłę nazywamy **siłą Lorentza**.

W tej lekcji poznasz wzór na siłę Lorentza, nauczysz się bezbłędnie odróżniać zachowanie protonów i elektronów w polu magnetycznym, odkryjesz zaskakującą właściwość okresu obiegu cząstki leżącą u podstaw cyklotronu oraz policzysz rozdzielczość spektrometru masowego.

```recap
title: Zanim zaczniesz – odśwież siłę magnetyczną, ruch po okręgu i przyspieszanie cząstek
prompt: W tej lekcji łączymy mechanikę ruchu po okręgu, elektrostatykę i magnetyzm – jeśli któreś z pojęć wymaga przypomnienia, otwórz wybraną kartę.
tabs:
  - label: Siła Lorentza (podstawy)
    text: 'Pole magnetyczne działa siłą Lorentza wyłącznie na **poruszające się** cząstki obdarzone ładunkiem elektrycznym (nie działa na cząstki spoczywające ani obojętne, jak neutron). Siła ta jest zawsze prostopadła do prędkości i do indukcji pola.'
    link: /lekcja/pp2026-lo-3-fizyka-podstawowy/sila-elektrodynamiczna-lorentza-i-silnik
    linkLabel: Przypomnij podstawy siły Lorentza
  - label: Ruch jednostajny po okręgu
    text: 'Gdy na ciało o masie $m$ poruszające się z prędkością $v$ działa stała co do wartości siła zawsze prostopadła do $\vec{v}$, ciało porusza się ruchem jednostajnym po okręgu o promieniu $R$, a ta siła pełni rolę siły dośrodkowej: $F_d = \frac{m v^2}{R}$. Okres obiegu wynosi $T = \frac{2\pi R}{v}$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/ruch-po-okregu-jednostajny-i-niejednostajny
    linkLabel: Przypomnij ruch jednostajny po okręgu
  - label: Praca siły prostopadłej do ruchu
    text: 'Praca stałej siły $F$ na przesunięciu $\Delta s$ wynosi $W = F \Delta s \cos\varphi$. Gdy siła jest w każdej chwili prostopadła do kierunku ruchu ($\varphi = 90^\circ$), $\cos 90^\circ = 0$, więc siła **nie wykonuje pracy** ($W = 0$) i nie zmienia energii kinetycznej ciała.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/praca-moc-i-pole-pod-wykresem
    linkLabel: Przypomnij definicję pracy mechanicznej
  - label: Przyspieszanie napięciem U
    text: 'W modelu nierelatywistycznym ($v \ll c$) cząstka o ładunku $q$ przyspieszona ze stanu spoczynku napięciem $U$ uzyskuje energię kinetyczną $E_k = \frac{1}{2} m v^2$ równą pracy pola elektrycznego $|q| U$. Jednostka $1\ \text{eV} = 1{,}602 \cdot 10^{-19}\ \text{J}$.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/potencjal-napiecie-praca-w-polu-i-elektronowolt
    linkLabel: Przypomnij napięcie, energię i elektronowolt
```

## Siła Lorentza – wzór, reguła lewej dłoni i zerowa praca

Wyprowadźmy wzór na siłę działającą na jedną cząstkę wprost z poznanego już wzoru na siłę elektrodynamiczną! Wyobraź sobie odcinek przewodu o długości $l$, przez który w czasie $\Delta t$ przepływają poruszające się z prędkością $v$ nośniki ładunku – każdy o ładunku $q$. Jeśli w tym odcinku znajduje się $N$ takich cząstek, to całkowity ładunek opuszczający odcinek w czasie przelotu $\Delta t = \frac{l}{v}$ wynosi $\Delta q = N |q|$, więc natężenie prądu $I = \frac{\Delta q}{\Delta t}$ wyraża się wzorem $I = \frac{N |q| v}{l}$. Podstawiając ten wynik do wzoru na siłę elektrodynamiczną $F = B I l \sin\alpha$, otrzymujemy łączną siłę działającą na wszystkie $N$ cząstek:

$$
F_{\text{cał}} = B \cdot \left(\frac{N |q| v}{l}\right) \cdot l \sin\alpha = N \cdot |q| v B \sin\alpha
$$

Dzieląc tę siłę równo między $N$ jednakowych cząstek, dostajemy siłę działającą na **jedną** poruszającą się cząstkę naładowaną – **siłę Lorentza**!

```callout
kind: definicja
title: Siła Lorentza i reguła lewej dłoni ze znakiem ładunku
text: |
  Na cząstkę o ładunku elektrycznym $q$ poruszającą się z prędkością $\vec{v}$ w polu magnetycznym o indukcji $\vec{B}$ działa **siła Lorentza** $\vec{F}_L$ o wartości:

  $$
  F_L = |q|\, v B \sin\alpha
  $$

  gdzie $\alpha$ to kąt między wektorem prędkości $\vec{v}$ a wektorem indukcji magnetycznej $\vec{B}$.
  - Jeżeli cząstka **spoczywa** ($v = 0$), jest **elektrycznie obojętna** ($q = 0$, np. neutron) albo leci **równolegle do linii pola** ($\alpha = 0^\circ$ lub $180^\circ$), to **siła Lorentza wynosi zero** ($F_L = 0$).
  - Wektor $\vec{F}_L$ jest w każdej chwili **prostopadły zarówno do wektora prędkości $\vec{v}$, jak i do wektora indukcji $\vec{B}$** ($\vec{F}_L \perp \vec{v}$ oraz $\vec{F}_L \perp \vec{B}$).

  **Reguła lewej dłoni dla siły Lorentza (UWAGA NA ZNAK ŁADUNKU!):**
  1. Skieruj otwartą **lewą dłoń** tak, aby linie pola $\vec{B}$ (ściślej: składowa pola $\vec{B}_{\perp}$ prostopadła do prędkości) wbijały się w jej **wewnętrzną stronę**.
  2. Ustaw **cztery wyprostowane palce**:
     - dla cząstki **DODATNIEJ ($q > 0$, np. proton, kation, cząstka $\alpha$)** – **zgodnie ze zwrotem prędkości $\vec{v}$**,
     - dla cząstki **UJEMNEJ ($q < 0$, np. elektron, anion)** – **PRZECIWNIE do zwrotu prędkości $\vec{v}$** (ponieważ ruch ładunku ujemnego odpowiada prądowi umownemu skierowanemu w przeciwną stronę!).
  3. Odchylony pod kątem prostym **kciuk** wskazuje dokładny kierunek i zwrot siły Lorentza $\vec{F}_L$.
```

Z faktu, że siła Lorentza $\vec{F}_L$ jest w każdej chwili ściśle prostopadła do wektora prędkości $\vec{v}$ (a więc także do każdego chwilowego przesunięcia $\Delta\vec{s} = \vec{v}\,\Delta t$), wynika jedna z najważniejszych własności w całej fizyce:

```callout
kind: zapamietaj
title: Stałe pole magnetyczne NIE wykonuje pracy i NIE zmienia wartości prędkości!
text: |
  Na każdym elementarnym odcinku toru kąt między wektorem siły Lorentza $\vec{F}_L$ a wektorem przesunięcia $\Delta\vec{s}$ wynosi dokładnie $90^\circ$, dlatego praca siły Lorentza wynosi:

  $$
  W_L = F_L \cdot \Delta s \cdot \cos 90^\circ = 0
  $$

  Z twierdzenia o pracy i energii kinetycznej ($\Delta E_k = W_L$, czyli $\Delta E_k = 0$) wynika bezpośrednio, że **stałe pole magnetyczne nie zmienia ani energii kinetycznej $E_k$, ani wartości prędkości $v$ cząstki**. Pole magnetyczne potrafi wyłącznie **zmieniać kierunek wektora prędkości** (zakrzywiać tor ruchu). Do zwiększania energii kinetycznej cząstek (ich rozpędzania) zawsze potrzebne jest **pole elektryczne**!

  *Uwaga na precyzję pojęć:* chociaż wartość prędkości $v = \lvert\vec{v}\rvert$ pozostaje stała, zmiana kierunku wektora $\vec{v}$ oznacza, że siła Lorentza nadaje cząstce niezerowe **przyspieszenie dośrodkowe** $\vec{a}_d = \frac{\vec{F}_L}{m}$ prostopadłe do toru!
```

## Trzy tory cząstki w jednorodnym polu magnetycznym i cyklotron

Rozważmy cząstkę o masie $m$ i ładunku $q \neq 0$ wlatującą z prędkością $\vec{v}$ do obszaru **jednorodnego** pola magnetycznego $\vec{B} = \text{const}$ (pomijamy przy tym grawitację, bo dla elektronów, protonów i jonów siła Lorentza jest o kilkanaście rzędów wielkości większa od ciężaru $mg$, a także przyjmujemy model nierelatywistyczny $v \ll c$). Kształt toru zależy wyłącznie od kąta $\alpha$ między $\vec{v}$ a $\vec{B}$:

### Przypadek 1: Wlot równoległy do linii pola (α = 0° lub 180°)

Skoro $\sin\alpha = 0$, siła Lorentza wynosi $F_L = 0$. Zgodnie z I zasadą dynamiki Newtona cząstka leci dalej po linii prostej ze stałą prędkością – wykonuje **ruch jednostajny prostoliniowy**.

### Przypadek 2: Wlot prostopadły do linii pola (α = 90°) – ruch po okręgu i cyklotron

Gdy $\vec{v} \perp \vec{B}$, wartość siły Lorentza osiąga maksimum $F_L = |q| v B$ i pozostaje stała (bo wartość prędkości $v$ się nie zmienia!). Skoro siła $\vec{F}_L$ ma stałą wartość i leży zawsze w płaszczyźnie prostopadłej do $\vec{B}$, pozostając w każdej chwili prostopadłą do $\vec{v}$, pełni ona dokładnie rolę **siły dośrodkowej**! Cząstka porusza się **ruchem jednostajnym po okręgu** o promieniu $R$.

```recap
title: Narzędzie fizyczne – siła dośrodkowa i okres w ruchu po okręgu
prompt: Wyprowadzenie promienia i okresu obiegu cząstki w polu magnetycznym opiera się bezpośrednio na równaniu dynamiki ruchu jednostajnego po okręgu.
tabs:
  - label: Równanie dynamiki ruchu po okręgu
    text: 'W ruchu jednostajnym po okręgu o promieniu $R$ przyspieszenie dośrodkowe wynosi $a_d = \frac{v^2}{R}$, więc z II zasady Newtona ($F_d = m a_d$) siła dośrodkowa ma wartość $F_d = \frac{m v^2}{R}$.'
    link: /lekcja/pp2026-lo-2-fizyka-podstawowy/sila-dosrodkowa
    linkLabel: Przypomnij siłę dośrodkową
  - label: Związek okresu T z prędkością v
    text: 'W czasie jednego pełnego okresu $T$ cząstka przebywa cały obwód okręgu równy $2\pi R$, stąd $v = \frac{2\pi R}{T}$, czyli $T = \frac{2\pi R}{v}$, a częstotliwość wynosi $f = \frac{1}{T}$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/ruch-po-okregu-jednostajny-i-niejednostajny
    linkLabel: Przypomnij kinematykę ruchu po okręgu
```

Przyrównajmy siłę Lorentza do siły dośrodkowej:

$$
\frac{m v^2}{R} = |q|\, v B
$$

Dzieląc obie strony przez $v > 0$, wyznaczamy **promień okręgu** (zwany też promieniem cyklotronowym lub promieniem Larmora):

$$
R = \frac{m v}{|q|\, B} = \frac{p}{|q|\, B}
$$

gdzie $p = m v$ to wartość pędu cząstki. Teraz obliczmy **okres obiegu** $T = \frac{2\pi R}{v}$, podstawiając wyznaczony przed chwilą promień $R$:

$$
T = \frac{2\pi}{v} \cdot \frac{m v}{|q|\, B} = \frac{2\pi m}{|q|\, B}
$$

Zatrzymaj się na chwilę i spójrz na ten wzór – **prędkość $v$ skróciła się całkowicie!** Oznacza to niezwykle zaskakującą właściwość: w jednorodnym polu magnetycznym **okres obiegu $T$ oraz częstotliwość obiegu $f = \frac{1}{T}$ (równa $\frac{|q| B}{2\pi m}$) NIE ZALEŻĄ od prędkości $v$, energii kinetycznej ani promienia okręgu $R$** (w zakresie nierelatywistycznym $v \ll c$)! Dwa razy szybsza cząstka zatacza dokładnie dwa razy większy okrąg ($R \propto v$), więc pokonuje dwa razy dłuższą drogę z dwa razy większą prędkością – i wraca do punktu startu w tym samym czasie $T$.

```callout
kind: definicja
title: Promień okręgu, okres obiegu i zasada działania cyklotronu
text: |
  Dla cząstki o masie $m$ i ładunku $q$ poruszającej się prostopadle do jednorodnego pola magnetycznego $\vec{B}$ z prędkością $v$ (model nierelatywistyczny $v \ll c$, z pominięciem grawitacji):

  $$
  R = \frac{m v}{|q|\, B}, \qquad T = \frac{2\pi m}{|q|\, B}, \qquad f = \frac{|q|\, B}{2\pi m}
  $$

  **Jak działa cyklotron?** Cyklotron składa się z dwóch płaskich, pustych w środku metalowych półwalców (tzw. **duantów**) umieszczonych w silnym jednorodnym polu magnetycznym $\vec{B}$ prostopadłym do ich płaszczyzny.
  - Wewnątrz metalowych duantów pole elektryczne nie występuje (ekranowanie jak w klatce Faradaya), więc pole magnetyczne jedynie zawraca cząstkę po półokręgu w stałym czasie $\frac{T}{2}$.
  - W wąskiej szczelinie między duantami przyłożone jest **zmienne napięcie elektryczne** o stałej częstotliwości dokładnie równej częstotliwości cyklotronowej $f = \frac{|q| B}{2\pi m}$. Za każdym razem, gdy cząstka przelatuje przez szczelinę, pole elektryczne przyspiesza ją, zwiększając jej prędkość $v$ i promień kolejnego półokręgu $R$ – aż osiągnie krawędź duantów ($R_{\max}$) i wyleci z akceleratora jako wiązka wysokoenergetyczna. (Gdy prędkość zbliża się do prędkości światła $c$, efekty relatywistyczne wydłużają okres obiegu, dlatego klasyczny cyklotron o stałej częstotliwości działa wyłącznie dla $v \ll c$).
```

### Przypadek 3: Wlot ukośny pod kątem α ∈ (0°, 90°) – linia śrubowa i zorze polarne

Co się stanie, gdy cząstka wleci do jednorodnego pola $\vec{B}$ ukośnie, pod kątem ostrym $\alpha$ do linii pola? Rozkładamy wektor prędkości początkowej $\vec{v}$ na dwie niezależne, prostopadłe składowe:
- **składową równoległą do linii pola:** $v_{\parallel} = v\cos\alpha$ – ta część ruchu przebiega wzdłuż linii $\vec{B}$, więc nie wywołuje siły Lorentza i pozostaje stała (ruch jednostajny wzdłuż linii pola),
- **składową prostopadłą do linii pola:** $v_{\perp} = v\sin\alpha$ – ta część ruchu wywołuje siłę Lorentza $F_L = |q| v_{\perp} B$ i daje ruch jednostajny po okręgu o promieniu $R = \frac{m v_{\perp}}{|q| B}$ (czyli $R = \frac{m v \sin\alpha}{|q| B}$) oraz okresie $T = \frac{2\pi m}{|q| B}$.

Złożenie krążenia po okręgu ze stałym dryfem wzdłuż linii pola tworzy **linię śrubową (helisę)** owiniętą wokół linii pola magnetycznego! Odległość, o jaką cząstka przesunie się wzdłuż linii pola w czasie jednego pełnego obrotu $T$, nazywamy **skokiem linii śrubowej** $h$:

$$
h = v_{\parallel} T = (v\cos\alpha) \cdot \frac{2\pi m}{|q|\, B}
$$

```scene
experiment: 'Porównaj oba ślady przy tym samym kącie. Podwój indukcję i sprawdź, ile razy zmieniają się promień i czas jednego okrążenia.'
model: fizyka/tor-lorentza
title: 'Dlaczego cząstka skręca, choć nie zwalnia?'
caption: 'Pole jest skierowane w głąb ekranu. W punkcie startu cząstka leci w prawo. Strzałki pokazują prędkość i siłę w osobnych skalach. Szary ślad to ruch cząstki o przeciwnym ładunku. Zmieniając kąt, przewijasz czas od wspólnego startu. 1 Mm/s to milion metrów na sekundę.'
height: 434
start: steps
controls:
  - id: znak
    type: choice
    label: 'Cząstka'
    value: -1
    options: [{ value: -1, label: 'elektron' }, { value: 1, label: 'pozyton' }]
  - { id: 'pole', label: 'Indukcja B', type: 'slider', min: 1, max: 2, step: 0.1, unit: 'mT', value: 1 }
  - { id: 'predkosc', label: 'Szybkość', type: 'slider', min: 3, max: 5, step: 0.5, unit: 'Mm/s', value: 5 }
  - { id: 'kat', playbackSeconds: 4, label: 'Kąt obrotu', type: 'slider', min: 0, max: 360, step: 15, unit: '°', value: 0 }
steps:
  - title: 'Elektron'
    text: 'Na starcie elektron leci w prawo. Siła działa w dół. Przesuwaj kąt i sprawdź, czy strzałka siły wciąż wskazuje środek okręgu.'
    state: { znak: -1, pole: 1, predkosc: 5, kat: 0 }
  - title: 'Pozyton'
    text: 'Odwrócenie znaku ładunku zmienia zwrot zakrzywienia. Porównaj promienie i okresy dla obu znaków.'
    state: { znak: 1, pole: 1, predkosc: 5, kat: 135 }
  - title: 'Silniejsze pole'
    text: 'Podwojenie indukcji zmniejsza o połowę promień i okres. Teraz zmień samą szybkość. Która z tych wielkości pozostaje stała?'
    state: { znak: 1, pole: 2, predkosc: 5, kat: 135 }
```

Jeśli prędkość ma także składową wzdłuż pola, ruch po okręgu łączy się z ruchem wzdłuż linii pola. W przybliżeniu po takich liniach śrubowych poruszają się elektrony i protony uwięzione w trójwymiarowym polu magnetycznym Ziemi (podobnym kształtem do przestrzennego pola magnesu sztabkowego z poniższej symulacji). Tam, gdzie linie pola zbiegają się gęściej przy biegunach magnetycznych, rośnie indukcja $B$, co tworzy **zwierciadła magnetyczne** odbijające cząstki tam i z powrotem między półkulami (pasy radiacyjne Van Allena), a cząstki wlatujące pod małym kątem $\alpha$ docierają do górnej atmosfery i wywołują zorze polarne.

```scene
model: fizyka/magnes-z-czastek
title: Pole magnesu w przestrzeni
caption: 'Rysunek z cząstek światła – do oglądania; możesz go złapać i obrócić. Biegun N jest tu żółtozielony, a światełka biegną po liniach pola od N do S. Rysunek pokazuje tylko pole na zewnątrz sztabki.'
height: 420
steps:
  - title: Jedna warstwa
    text: 'Jasne linie leżą w jednej płaszczyźnie – tyle pokazują kompasy i opiłki na kartce. Światełka płyną od bieguna **N** łukiem do bieguna **S**: to zwrot wektora $\vec{B}$ na zewnątrz magnesu.'
    state: { ksztalt: magnes-stol }
  - title: Pole wypełnia przestrzeń
    text: 'Takie same łuki biegną nad sztabką, pod nią i po bokach. Pole magnetyczne nie jest płaskim rysunkiem – wektor $\vec{B}$ jest określony w każdym punkcie przestrzeni wokół magnesu.'
    state: { ksztalt: magnes-przestrzen }
  - title: Gdzie pole jest najsilniejsze?
    text: 'Obróć rysunek i porównaj okolice biegunów ze środkiem sztabki. Przy biegunach linie zbiegają się najgęściej, więc indukcja $B$ jest tam największa – przy silnym magnesie neodymowym sięga $0{,}5\text{–}1\text{ T}$. Obok środka sztabki linie są rzadkie.'
    state: { ksztalt: magnes-przestrzen }
  - title: Czego tu nie widać
    text: 'Wróć do jednej warstwy i prześledź dowolny łuk od N do S. Na rysunku urywa się on przy biegunie S, ale prawdziwa linia tam się nie kończy: biegnie dalej przez wnętrze sztabki, od S do N, i wraca do punktu wyjścia. Każda linia pola magnetycznego jest zamkniętą pętlą.'
    state: { ksztalt: magnes-stol }
```

## Łączenie pól elektrycznego i magnetycznego: selektor prędkości i spektrometr masowy

W praktyce laboratoryjnej i w zadaniach maturalnych niemal zawsze łączymy **pole elektryczne** (które przyspiesza lub sortuje cząstki) z **polem magnetycznym** (które je zakrzywia). Poznaj dwa klasyczne urządzenia oparte na tej współpracy.

### 1. Selektor prędkości (filtr Wiena)

Wyobraź sobie wiązkę jonów o różnych prędkościach wpadającą poziomo **od lewej strony ku prawej** między równoległe okładki kondensatora wytwarzającego jednorodne pole elektryczne $\vec{E}$ skierowane pionowo w dół. Jednocześnie ten sam obszar przenika prostopadłe do $\vec{E}$ oraz do $\vec{v}$ jednorodne pole magnetyczne $\vec{B}$ skierowane za płaszczyznę rysunku ($\otimes$). Wtedy przy podanym kierunku lotu na każdy jon działają dwie przeciwnie skierowane siły pionowe (dla jonu dodatniego $\vec{F}_e$ działa w dół, a $\vec{F}_L$ w górę; wlot od prawej ku lewej dałby obie siły zgodne, więc filtr Wiena działa jednokierunkowo!):
- siła elektryczna o wartości $F_e = |q| E$ (niezależna od prędkości),
- siła Lorentza o wartości $F_L = |q| v B$ (rosnąca liniowo wraz z prędkością $v$).

Prosto, bez żadnego odchylenia – dokładnie przez wąską szczelinę wyjściową – przelecą wyłącznie te cząstki, dla których obie siły dokładnie się równoważą:

$$
|q|\, E = |q|\, v B \implies v = \frac{E}{B}
$$

Zauważ dwie genialne cechy tego warunku: **ładunek $q$ (wraz ze znakiem!) oraz masa $m$ skróciły się całkowicie!** Jeśli zamienimy jon dodatni na ujemny, odwrócą się **jednocześnie** zwrot siły elektrycznej i zwrot siły Lorentza, więc warunek prostoliniowego przelotu $v = \frac{E}{B}$ pozostaje identyczny dla dowolnych cząstek naładowanych!

### 2. Spektrometr masowy

Wiązka jonów wychodząca z selektora prędkości (wszystkie mają ściśle tę samą prędkość $v = \frac{E}{B}$) wpada prostopadle do komory próżniowej z jednorodnym polem magnetycznym $\vec{B}'$. Każdy jon zatacza półokrąg o promieniu:

$$
R = \frac{m v}{|q|\, B'}
$$

i uderza w płytę detektora w odległości równej średnicy półokręgu $d = 2R$ (czyli $d = \frac{2 m v}{|q| B'}$) od szczeliny wejściowej. Jeśli jony różnych izotopów tego samego pierwiastka mają ten sam ładunek (np. $+e$), to odległość ich śladów na detektorze jest **wprost proporcjonalna do ich masy** ($R \propto m$)! Cięższy izotop ma większą bezwładność, trudniej zakrzywić jego tor, więc zatacza półokrąg o większym promieniu i trafia dalej od szczeliny.

```recap
title: Narzędzie fizyczno-matematyczne – przyspieszanie napięciem U i włączanie pod pierwiastek
prompt: W zadaniach maturalnych bardzo często cząstkę najpierw rozpędzamy napięciem $U$, a potem wpuszczamy w pole magnetyczne – sprawdź, jak połączyć oba wzory w jedną elegancką formułę.
tabs:
  - label: Prędkość po przyspieszeniu napięciem U
    text: 'Z zasady zachowania energii $\frac{1}{2} m v^2 = |q| U$ otrzymujemy $v = \sqrt{\frac{2 |q| U}{m}}$. Ten wzór obowiązuje w modelu nierelatywistycznym ($v \ll c$, dla elektronów przy napięciach znacznie mniejszych od kilkudziesięciu kilowoltów).'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/potencjal-napiecie-praca-w-polu-i-elektronowolt
    linkLabel: Przypomnij przyspieszanie ładunków napięciem U
  - label: Włączanie czynnika pod pierwiastek
    text: 'Dodatni czynnik $a$ stojący przed pierwiastkiem włączamy pod znak pierwiastka jako $a^2$, zgodnie z równością $a\sqrt{b} = \sqrt{a^2 b}$. Dzięki temu iloczyn $\frac{m}{|q|} \sqrt{\frac{2 |q| U}{m}}$ przekształcamy pod jednym pierwiastkiem do postaci $\sqrt{\frac{2 m U}{|q|}}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki
    linkLabel: Przypomnij przekształcanie pierwiastków
```

```derivation
prediction:
  question: 'Pozostaw tę samą prędkość wlotu i pole. Co zmieni zamiana elektronu na pozyton?'
  choices:
    - label: 'Stronę skrętu'
      correct: true
      feedback: 'Siła $q\vec v\times\vec B$ zmieni zwrot. W równaniu na promień występuje $\lvert q\rvert$, więc oba promienie są równe. Porównaj ślady od wspólnego punktu wlotu.'
    - label: 'Wartość promienia'
      correct: false
      feedback: 'Obie cząstki mają taką samą masę i moduł ładunku. Zrównaj moduły sił $\lvert q\rvert vB = mv^2/r$ i skróć $v$.'
title: 'Przykład 1 – Elektron przyspieszony napięciem U w jednorodnym polu magnetycznym'
intro: 'Elektron ($m_e = 9{,}11 \cdot 10^{-31}\ \text{kg}$, $q = -e$, gdzie $e = 1{,}602 \cdot 10^{-19}\ \text{C}$, $c = 3{,}00 \cdot 10^8\ \text{m/s}$) zostaje przyspieszony ze stanu spoczynku napięciem $U = 450\ \text{V}$, a następnie wpada prostopadle do jednorodnego pola magnetycznego o indukcji $B = 2{,}0\ \text{mT}$ ($2{,}0 \cdot 10^{-3}\ \text{T}$). W modelu nierelatywistycznym ($v \ll c$, z pominięciem grawitacji): a) wyprowadź wzór na promień okręgu $R$ w funkcji $U$ i $B$ oraz oblicz wartość $R$ (kontrolując, czy $v \ll c$), b) oblicz okres obiegu $T$ elektronu w polu magnetycznym.'
idea: 'Z zasady zachowania energii w polu elektrycznym wyznaczamy prędkość $v$ po przyspieszeniu napięciem $U$, wstawiamy ją do wzoru na promień cyklotronowy $R = \frac{m_e v}{e B}$ i skracamy czynniki pod pierwiastkiem. Okres obliczamy bezpośrednio ze wzoru $T = \frac{2\pi m_e}{e B}$.'
parts:
  - label: 'a) wyprowadzenie wzoru na promień R i obliczenie wartości'
    task: 'R = \frac{1}{B}\sqrt{\frac{2 m_e U}{e}}'
    steps:
      - text: 'W polu elektrycznym praca $e U$ zamienia się na energię kinetyczną elektronu ($\frac{1}{2} m_e v^2 = e U$). Wyznaczamy stąd prędkość $v$ i wstawiamy ją do wzoru na promień okręgu w polu magnetycznym:'
        eq: 'v = \sqrt{\frac{2 e U}{m_e}}, \qquad R = \frac{m_e v}{e B}'
        op: 'Podstawiamy $v$ do wzoru na $R$ i włączamy ułamek $\frac{m_e}{e}$ pod znak pierwiastka'
        why: 'Włączenie $\frac{m_e}{e}$ jako $\frac{m_e^2}{e^2}$ pozwala uprościć potęgi masy $m_e$ i ładunku elementarnego $e$ przed podstawieniem liczb.'
      - eq: '\begin{gathered} R = \frac{1}{B} \cdot \frac{m_e}{e}\sqrt{\frac{2 e U}{m_e}} = \frac{1}{B}\sqrt{\frac{m_e^2}{e^2} \cdot \frac{2 e U}{m_e}} \\ R = \frac{1}{B}\sqrt{\frac{2 m_e U}{e}} \end{gathered}'
        op: 'Kontrolujemy jednostki SI, sprawdzamy warunek $v \ll c$ i podstawiamy dane'
        why: 'Ponieważ $1\ \text{V/C} = 1\ \text{J/C}^2$ oraz $1\ \text{T} = 1\ \text{kg/(A}\cdot\text{s}^2\text{)}$, wyrażenie $\frac{1}{\text{T}}\sqrt{\frac{\text{kg}\cdot\text{V}}{\text{C}}}$ ma wymiar metra ($\text{m}$). Prędkość elektronu wynosi $v \approx 1{,}26 \cdot 10^7\ \text{m/s}$, co stanowi około $0{,}042\,c$, więc model nierelatywistyczny jest w pełni uzasadniony.'
      - eq: '\begin{gathered} R = \frac{1}{2{,}0 \cdot 10^{-3}\ \text{T}} \sqrt{\frac{2 \cdot 9{,}11 \cdot 10^{-31}\ \text{kg} \cdot 450\ \text{V}}{1{,}602 \cdot 10^{-19}\ \text{C}}} \\ R = 500 \cdot \sqrt{\frac{8{,}199 \cdot 10^{-28}}{1{,}602 \cdot 10^{-19}}}\ \text{m} \end{gathered}'
        op: 'Obliczamy iloraz pod pierwiastkiem i wyciągamy pierwiastek'
        why: 'Iloraz pod pierwiastkiem wynosi około $51{,}18 \cdot 10^{-10}$, a jego pierwiastek to $\sqrt{51{,}18 \cdot 10^{-10}} \approx 7{,}154 \cdot 10^{-5}$.'
      - eq: 'R \approx 500 \cdot 7{,}154 \cdot 10^{-5}\ \text{m} \approx 3{,}58 \cdot 10^{-2}\ \text{m}'
        op: 'Zapisujemy promień okręgu w centymetrach'
        why: '$3{,}58 \cdot 10^{-2}\ \text{m} = 3{,}58\ \text{cm}$ – taki okrąg można wygodnie obserwować w szklanej bańce lampy demonstracyjnej.'
    final: 'R \approx 3{,}58\ \text{cm}'
  - label: 'b) okres obiegu T elektronu'
    task: 'T = \frac{2\pi m_e}{e B}'
    steps:
      - text: 'Korzystamy z niezależnego od napięcia $U$ wzoru na okres obiegu cząstki w polu magnetycznym:'
        eq: 'T = \frac{2\pi m_e}{e B}'
        op: 'Kontrolujemy jednostki SI i podstawiamy dane liczbowe'
        why: 'Ponieważ $1\ \text{C}\cdot\text{T} = 1\ (\text{A}\cdot\text{s}) \cdot \frac{\text{kg}}{\text{A}\cdot\text{s}^2}$, mianownik ma wymiar $\text{kg/s}$, więc ułamek $\frac{\text{kg}}{\text{kg/s}}$ daje sekundę ($\text{s}$).'
      - eq: '\begin{gathered} T = \frac{2\pi \cdot 9{,}11 \cdot 10^{-31}\ \text{kg}}{1{,}602 \cdot 10^{-19}\ \text{C} \cdot 2{,}0 \cdot 10^{-3}\ \text{T}} \\ T = \frac{5{,}724 \cdot 10^{-30}}{3{,}204 \cdot 10^{-22}}\ \text{s} \end{gathered}'
        op: 'Wykonujemy dzielenie i zapisujemy wynik w nanosekundach ($1\ \text{ns} = 10^{-9}\ \text{s}$)'
        why: '$\frac{5{,}724}{3{,}204} \cdot 10^{-8}\ \text{s} \approx 1{,}787 \cdot 10^{-8}\ \text{s} \approx 17{,}9\ \text{ns}$.'
    final: 'T \approx 17{,}9\ \text{ns}'
result: 'Elektron zatacza w polu magnetycznym okrąg o promieniu $R = \frac{1}{B}\sqrt{\frac{2 m_e U}{e}} \approx 3{,}58\ \text{cm}$ z okresem obiegu $T \approx 17{,}9\ \text{ns}$.'
```

```derivation
title: 'Przykład 2 – Spektrometr masowy rozdzielający izotopy neonu ²⁰Ne⁺ i ²²Ne⁺'
intro: 'Wiązka pojedynczo zjonizowanych izotopów neonu $^{20}\text{Ne}^+$ (masa $m_1 = 20\ \text{u}$) oraz $^{22}\text{Ne}^+$ (masa $m_2 = 22\ \text{u}$), oba o ładunku $q = +e$ ($e = 1{,}602 \cdot 10^{-19}\ \text{C}$), przechodzi najpierw przez selektor prędkości ze skrzyżowanymi polami $E = 6{,}0 \cdot 10^4\ \text{V/m}$ oraz $B_1 = 0{,}30\ \text{T}$. Następnie jony wpadają prostopadle do komory spektrometru o jednorodnym polu $B_2 = 0{,}50\ \text{T}$ i po zatoczeniu półokręgów uderzają w płytę detektora. Przyjmujemy model nierelatywistyczny oraz jednostkę masy atomowej $1\ \text{u} = 1{,}66 \cdot 10^{-27}\ \text{kg}$. Oblicz: a) prędkość $v$ jonów opuszczających selektor, b) odległość $\Delta d = 2(R_2 - R_1)$ między śladami obu izotopów na detektorze.'
idea: 'Selektor przepuszcza wyłącznie jony o prędkości $v = \frac{E}{B_1}$. W polu $B_2$ każdy jon trafia w detektor w odległości równej średnicy swojego toru ($2R$), więc odległość między dwoma prążkami na detektorze zależy bezpośrednio od różnicy mas $\Delta m = m_2 - m_1$, równej $2\ \text{u}$.'
parts:
  - label: 'a) prędkość jonów wychodzących z selektora'
    task: 'v = \frac{E}{B_1}'
    steps:
      - text: 'W selektorze prędkości siła elektryczna równoważy siłę Lorentza ($e E = e v B_1$), skąd wyznaczamy prędkość $v$:'
        eq: 'v = \frac{E}{B_1}'
        op: 'Kontrolujemy jednostki SI i podstawiamy dane liczbowe'
        why: 'Ponieważ $1\ \text{V/m} = 1\ \text{N/C}$ oraz $1\ \text{T} = 1\ \text{N/(A}\cdot\text{m)}$, iloraz $\frac{\text{V/m}}{\text{T}}$ daje $\frac{\text{A}\cdot\text{m}}{\text{C}}$, czyli $\text{m/s}$ (gdyż $1\ \text{C} = 1\ \text{A}\cdot\text{s}$).'
      - eq: 'v = \frac{6{,}0 \cdot 10^4\ \text{V/m}}{0{,}30\ \text{T}} = 2{,}0 \cdot 10^5\ \text{m/s}'
        op: 'Zapisujemy wynik dla części a)'
        why: 'Oba izotopy opuszczają selektor z identyczną prędkością $2{,}0 \cdot 10^5\ \text{m/s}$ (znacznie mniejszą od $c$ i niezależną od różnicy ich mas!).'
    final: 'v = 2{,}0 \cdot 10^5\ \text{m/s}'
  - label: 'b) odległość Δd między śladami izotopów na detektorze'
    task: '\Delta d = 2(R_2 - R_1)'
    steps:
      - text: 'Promienie półokręgów obu izotopów w polu $B_2$ wynoszą $R_1 = \frac{m_1 v}{e B_2}$ oraz $R_2 = \frac{m_2 v}{e B_2}$. Ponieważ ślad powstaje po przebyciu półokręgu w odległości $2R$ od szczeliny, odległość między śladami wynosi:'
        eq: '\begin{gathered} \Delta d = 2 R_2 - 2 R_1 = 2\left(\frac{m_2 v}{e B_2} - \frac{m_1 v}{e B_2}\right) \\ \Delta d = \frac{2(m_2 - m_1) v}{e B_2} \end{gathered}'
        op: 'Wyznaczamy różnicę mas $\Delta m = m_2 - m_1$ w kilogramach i podstawiamy dane'
        why: 'Różnica mas $\Delta m = 22\ \text{u} - 20\ \text{u}$ wynosi $2\ \text{u}$, co po pomnożeniu przez $1{,}66 \cdot 10^{-27}\ \text{kg/u}$ daje $\Delta m = 3{,}32 \cdot 10^{-27}\ \text{kg}$.'
      - eq: '\begin{gathered} \Delta d = \frac{2 \cdot 3{,}32 \cdot 10^{-27}\ \text{kg} \cdot 2{,}0 \cdot 10^5\ \text{m/s}}{1{,}602 \cdot 10^{-19}\ \text{C} \cdot 0{,}50\ \text{T}} \\ \Delta d = \frac{1{,}328 \cdot 10^{-21}}{8{,}01 \cdot 10^{-20}}\ \text{m} \end{gathered}'
        op: 'Wykonujemy dzielenie i przeliczamy wynik na centymetry'
        why: 'Iloraz wynosi około $0{,}01658\ \text{m}$, czyli $1{,}66\ \text{cm}$ (sam jon $^{20}\text{Ne}^+$ ma promień $R_1 \approx 8{,}29\ \text{cm}$, a cięższy $^{22}\text{Ne}^+$ promień $R_2 \approx 9{,}12\ \text{cm}$).'
    final: '\Delta d \approx 1{,}66\ \text{cm}'
result: 'Jony wychodzą z selektora z prędkością $v = 2{,}0 \cdot 10^5\ \text{m/s}$, a ślady izotopów $^{20}\text{Ne}^+$ i $^{22}\text{Ne}^+$ na płycie detektora są wyraźnie rozdzielone na odległość $\Delta d \approx 1{,}66\ \text{cm}$.'
```

```derivation
title: 'Przykład 3 – Tor śrubowy protonu wlatującego pod kątem 30° do linii pola B'
intro: 'Proton ($m_p = 1{,}67 \cdot 10^{-27}\ \text{kg}$, $q = +e$, gdzie $e = 1{,}602 \cdot 10^{-19}\ \text{C}$) wpada z prędkością $v = 4{,}0 \cdot 10^5\ \text{m/s}$ do jednorodnego pola magnetycznego o indukcji $B = 0{,}20\ \text{T}$ pod kątem $\alpha = 30^\circ$ do linii tego pola. W modelu nierelatywistycznym ($v \ll c$, z pominięciem grawitacji) wyznacz promień linii śrubowej $R$, okres jednego obiegu $T$ oraz skok linii śrubowej $h$.'
idea: 'Rozkładamy prędkość protonu na składową prostopadłą $v_{\perp} = v\sin\alpha$ (odpowiedzialną za promień okręgu $R$) oraz równoległą $v_{\parallel} = v\cos\alpha$ (odpowiedzialną za przesuwanie się wzdłuż pola o skok $h = v_{\parallel} T$ w czasie jednego okresu $T$).'
parts:
  - label: 'a) rozkład prędkości i promień linii śrubowej R'
    task: 'R = \frac{m_p v \sin\alpha}{e B}'
    steps:
      - text: 'Wyznaczamy obie składowe wektora prędkości protonu względem kierunku linii pola $\vec{B}$ ($\sin 30^\circ = 0{,}5$, $\cos 30^\circ = \frac{\sqrt{3}}{2} \approx 0{,}8660$):'
        eq: '\begin{gathered} v_{\perp} = v\sin 30^\circ = 4{,}0 \cdot 10^5\ \text{m/s} \cdot 0{,}5 = 2{,}0 \cdot 10^5\ \text{m/s} \\ v_{\parallel} = v\cos 30^\circ = 4{,}0 \cdot 10^5\ \text{m/s} \cdot \frac{\sqrt{3}}{2} \approx 3{,}4641 \cdot 10^5\ \text{m/s} \end{gathered}'
        op: 'Podstawiamy składową prostopadłą $v_{\perp}$ do wzoru na promień okręgu $R = \frac{m_p v_{\perp}}{e B}$'
        why: 'Wyłącznie składowa prostopadła do linii pola wywołuje siłę Lorentza i ruch po okręgu.'
      - eq: '\begin{gathered} R = \frac{1{,}67 \cdot 10^{-27}\ \text{kg} \cdot 2{,}0 \cdot 10^5\ \text{m/s}}{1{,}602 \cdot 10^{-19}\ \text{C} \cdot 0{,}20\ \text{T}} \\ R = \frac{3{,}34 \cdot 10^{-22}}{3{,}204 \cdot 10^{-20}}\ \text{m} \end{gathered}'
        op: 'Wykonujemy dzielenie i przeliczamy wynik na centymetry'
        why: 'Iloraz wynosi $1{,}0424 \cdot 10^{-2}\ \text{m}$, czyli po zaokrągleniu do trzech cyfr znaczących $1{,}04\ \text{cm}$.'
    final: 'R \approx 1{,}04\ \text{cm}'
  - label: 'b) okres obiegu T i skok linii śrubowej h'
    task: 'T = \frac{2\pi m_p}{e B}, \quad h = v_{\parallel} T'
    steps:
      - text: 'Obliczamy okres jednego pełnego obrotu protonu wokół linii pola magnetycznego:'
        eq: '\begin{gathered} T = \frac{2\pi m_p}{e B} = \frac{2\pi \cdot 1{,}67 \cdot 10^{-27}\ \text{kg}}{1{,}602 \cdot 10^{-19}\ \text{C} \cdot 0{,}20\ \text{T}} \\ T \approx \frac{1{,}0493 \cdot 10^{-26}}{3{,}204 \cdot 10^{-20}}\ \text{s} \approx 3{,}2749 \cdot 10^{-7}\ \text{s} \end{gathered}'
        op: 'Mnożymy równoległą składową prędkości $v_{\parallel}$ przez niezaokrąglony okres $T$, aby wyznaczyć skok śruby $h$'
        why: 'Wzdłuż linii pola proton porusza się ruchem jednostajnym, więc w czasie $T$ przebywa drogę $h = v_{\parallel} T$. Użycie pełnej precyzji pośredniej zapobiega kumulowaniu błędu zaokrągleń.'
      - eq: '\begin{gathered} h = v_{\parallel} T \approx 3{,}4641 \cdot 10^5\ \text{m/s} \cdot 3{,}2749 \cdot 10^{-7}\ \text{s} \\ h \approx 0{,}1134\ \text{m} \end{gathered}'
        op: 'Zapisujemy okres w mikrosekundach i skok w centymetrach (zaokrąglając do trzech cyfr znaczących)'
        why: 'Wartość $3{,}2749 \cdot 10^{-7}\ \text{s}$ po zaokrągleniu do trzech cyfr znaczących daje $0{,}327\ \mu\text{s}$ (ponieważ czwarta cyfra $4 < 5$), natomiast $0{,}1134\ \text{m}$ daje $11{,}3\ \text{cm}$.'
    final: 'T \approx 0{,}327\ \mu\text{s}, \quad h \approx 11{,}3\ \text{cm}'
result: 'Proton porusza się po linii śrubowej o promieniu $R \approx 1{,}04\ \text{cm}$, okresie obiegu $T \approx 0{,}327\ \mu\text{s}$ i skoku $h \approx 11{,}3\ \text{cm}$.'
```

## Spróbuj samodzielnie

```reveal
title: 'Zadanie 1: Porównanie torów protonu i cząstki α w tym samym polu B'
prompt: 'Proton ($q_p = +e$, masa $m_p$) oraz cząstka $\alpha$, czyli jądro helu $^{4}_{2}\text{He}$ ($q_{\alpha} = +2e$, masa $m_{\alpha} \approx 4 m_p$), wpadają prostopadle do tego samego jednorodnego pola magnetycznego $\vec{B}$. Wyznacz stosunek promieni ich torów $\frac{R_{\alpha}}{R_p}$ oraz stosunek okresów obiegu $\frac{T_{\alpha}}{T_p}$ w dwóch przypadkach: a) obie cząstki wlatują do pola z taką samą prędkością $v$, b) obie cząstki zostały najpierw przyspieszone ze stanu spoczynku tym samym napięciem $U$.'
hint: 'W części a) skorzystaj wprost ze wzorów $R = \frac{m v}{|q| B}$ i $T = \frac{2\pi m}{|q| B}$. W części b) użyj wyprowadzonego wcześniej wzoru $R = \frac{1}{B}\sqrt{\frac{2 m U}{|q|}}$ – pamiętaj, że $T$ nie zależy od sposobu rozpędzenia!'
intro: 'Dane: $q_{\alpha} = 2 q_p$, $m_{\alpha} = 4 m_p$, pole $B$ jednakowe dla obu cząstek.'
idea: 'Zapisujemy ilorazy wzorów dla cząstki $\alpha$ i protonu; wszystkie wspólne stałe ($v$, $U$, $B$, $2\pi$) skracają się, pozostawiając wyłącznie zależność od stosunku $\frac{m}{q}$.'
parts:
  - label: 'a) jednakowa prędkość wlotu v'
    task: '\frac{R_{\alpha}}{R_p} \text{ oraz } \frac{T_{\alpha}}{T_p}'
    steps:
      - text: 'Ponieważ prędkość $v$ i indukcja $B$ są dla obu cząstek identyczne, promień toru $R = \frac{m v}{|q| B}$ jest wprost proporcjonalny do ilorazu $\frac{m}{|q|}$:'
        eq: '\frac{R_{\alpha}}{R_p} = \frac{\frac{m_{\alpha} v}{q_{\alpha} B}}{\frac{m_p v}{q_p B}} = \frac{m_{\alpha}}{m_p} \cdot \frac{q_p}{q_{\alpha}}'
        op: 'Podstawiamy $m_{\alpha} = 4 m_p$ oraz $q_{\alpha} = 2 q_p$ i analogicznie obliczamy stosunek okresów'
        why: 'Okres obiegu $T = \frac{2\pi m}{|q| B}$ zależy od dokładnie tego samego stosunku masy do ładunku $\frac{m}{|q|}$.'
      - eq: '\begin{gathered} \frac{R_{\alpha}}{R_p} = \frac{4 m_p}{m_p} \cdot \frac{q_p}{2 q_p} = \frac{4}{2} = 2 \\ \frac{T_{\alpha}}{T_p} = \frac{m_{\alpha}}{m_p} \cdot \frac{q_p}{q_{\alpha}} = \frac{4}{2} = 2 \end{gathered}'
        op: 'Zapisujemy oba stosunki dla części a)'
        why: 'Cząstka $\alpha$ ma czterokrotnie większą masę, lecz tylko dwukrotnie większy ładunek, więc zatacza dwa razy większy okrąg w dwa razy dłuższym czasie.'
    final: '\frac{R_{\alpha}}{R_p} = 2, \quad \frac{T_{\alpha}}{T_p} = 2'
  - label: 'b) jednakowe napięcie przyspieszające U'
    task: '\frac{R_{\alpha}''}{R_p''} \text{ oraz } \frac{T_{\alpha}''}{T_p''}'
    steps:
      - text: 'Po przyspieszeniu tym samym napięciem $U$ promień toru wyraża się wzorem $R = \frac{1}{B}\sqrt{\frac{2 m U}{|q|}}$, czyli jest proporcjonalny do $\sqrt{\frac{m}{|q|}}$:'
        eq: '\frac{R_{\alpha}''}{R_p''} = \frac{\frac{1}{B}\sqrt{\frac{2 m_{\alpha} U}{q_{\alpha}}}}{\frac{1}{B}\sqrt{\frac{2 m_p U}{q_p}}} = \sqrt{\frac{m_{\alpha}}{m_p} \cdot \frac{q_p}{q_{\alpha}}}'
        op: 'Podstawiamy $m_{\alpha} = 4 m_p$ i $q_{\alpha} = 2 q_p$ oraz zauważamy niezmienniczość okresu $T$'
        why: 'Okres $T = \frac{2\pi m}{|q| B}$ nie zależy ani od prędkości, ani od napięcia przyspieszającego, więc stosunek okresów nadal wynosi $2$!'
      - eq: '\frac{R_{\alpha}''}{R_p''} = \sqrt{\frac{4}{2}} = \sqrt{2} \approx 1{,}41, \qquad \frac{T_{\alpha}''}{T_p''} = 2'
        op: 'Zapisujemy wynik końcowy części b)'
        why: 'Cząstka $\alpha$ uzyskała wprawdzie dwa razy większą energię kinetyczną ($2eU$), ale przy czterokrotnie większej masie jej prędkość jest $\sqrt{2}$ razy mniejsza od prędkości protonu – stąd końcowy iloraz promieni wynosi $\frac{4}{2 \cdot \sqrt{2}} = \sqrt{2}$.'
    final: '\frac{R_{\alpha}''}{R_p''} = \sqrt{2} \approx 1{,}41, \quad \frac{T_{\alpha}''}{T_p''} = 2'
result: 'Przy tej samej prędkości $v$ mamy $\frac{R_{\alpha}}{R_p} = 2$ i $\frac{T_{\alpha}}{T_p} = 2$. Po przyspieszeniu tym samym napięciem $U$ stosunek promieni spada do $\frac{R_{\alpha}''}{R_p''} = \sqrt{2} \approx 1{,}41$, natomiast stosunek okresów nadal wynosi $2$.'
```

```reveal
title: 'Zadanie 2: Częstotliwość i maksymalna energia protonów w cyklotronie'
prompt: 'Cyklotron przeznaczony do przyspieszania protonów ($m_p = 1{,}67 \cdot 10^{-27}\ \text{kg}$, $q = +e$, gdzie $e = 1{,}602 \cdot 10^{-19}\ \text{C}$, $c = 3{,}00 \cdot 10^8\ \text{m/s}$) wytwarza jednorodne pole magnetyczne o indukcji $B = 0{,}80\ \text{T}$, a maksymalny promień toru protonów tuż przy krawędzi duantów wynosi $R_{\max} = 0{,}40\ \text{m}$. W modelu nierelatywistycznym wyznacz: a) wymaganą częstotliwość $f$ zmiennego napięcia między duantami, b) maksymalną energię kinetyczną $E_{k,\max}$ protonów opuszczających cyklotron – w dżulach ($\text{J}$) oraz w megaelektronowoltach ($\text{MeV}$, gdzie $1\ \text{MeV} = 1{,}602 \cdot 10^{-13}\ \text{J}$).'
hint: 'Częstotliwość napięcia musi równać się częstotliwości obiegu $f = \frac{e B}{2\pi m_p}$. Maksymalną prędkość wyznacz z $R_{\max} = \frac{m_p v_{\max}}{e B}$, a następnie podstaw do $E_{k,\max} = \frac{1}{2} m_p v_{\max}^2$.'
intro: 'Dane: $m_p = 1{,}67 \cdot 10^{-27}\ \text{kg}$, $e = 1{,}602 \cdot 10^{-19}\ \text{C}$, $B = 0{,}80\ \text{T}$, $R_{\max} = 0{,}40\ \text{m}$, $c = 3{,}00 \cdot 10^8\ \text{m/s}$.'
idea: 'Częstotliwość cyklotronowa zależy wyłącznie od $e$, $B$ i $m_p$. Wyznaczając symbolicznie $E_{k,\max} = \frac{e^2 B^2 R_{\max}^2}{2 m_p}$, widzimy, że maksymalna energia protonu z cyklotronu nie zależy od napięcia w szczelinie (wyższe napięcie oznacza tylko mniej okrążeń), lecz od promienia duantów i indukcji pola!'
parts:
  - label: 'a) częstotliwość napięcia zmiennego f'
    task: 'f = \frac{e B}{2\pi m_p}'
    steps:
      - text: 'Aby proton był przyspieszany przy każdym przelocie przez szczelinę, częstotliwość napięcia musi być równa częstotliwości obiegu protonu w polu magnetycznym:'
        eq: 'f = \frac{1}{T} = \frac{e B}{2\pi m_p}'
        op: 'Kontrolujemy jednostki SI i podstawiamy dane liczbowe'
        why: 'Ponieważ $1\ \text{C}\cdot\text{T} = 1\ \text{kg/s}$, iloraz $\frac{\text{C}\cdot\text{T}}{\text{kg}}$ ma wymiar $\text{s}^{-1}$, czyli herca ($\text{Hz}$).'
      - eq: '\begin{gathered} f = \frac{1{,}602 \cdot 10^{-19}\ \text{C} \cdot 0{,}80\ \text{T}}{2\pi \cdot 1{,}67 \cdot 10^{-27}\ \text{kg}} \\ f = \frac{1{,}2816 \cdot 10^{-19}}{1{,}0493 \cdot 10^{-26}}\ \text{Hz} \end{gathered}'
        op: 'Dzielimy licznik przez mianownik i zapisujemy wynik w megahercach ($1\ \text{MHz} = 10^6\ \text{Hz}$)'
        why: 'Iloraz wynosi około $1{,}221 \cdot 10^7\ \text{Hz}$, czyli $12{,}2\ \text{MHz}$.'
    final: 'f \approx 12{,}2\ \text{MHz}'
  - label: 'b) maksymalna energia kinetyczna protonów'
    task: 'E_{k,\max} = \frac{e^2 B^2 R_{\max}^2}{2 m_p}'
    steps:
      - text: 'Ze wzoru $R_{\max} = \frac{m_p v_{\max}}{e B}$ wyznaczamy maksymalną prędkość $v_{\max} = \frac{e B R_{\max}}{m_p}$ i wstawiamy ją do wzoru na energię kinetyczną:'
        eq: 'E_{k,\max} = \frac{1}{2} m_p \left(\frac{e B R_{\max}}{m_p}\right)^2 = \frac{(e B R_{\max})^2}{2 m_p}'
        op: 'Najpierw obliczamy pęd maksymalny $p_{\max} = e B R_{\max}$ (kontrolując warunek $v_{\max} \ll c$)'
        why: 'Iloczyn $1{,}602 \cdot 10^{-19} \cdot 0{,}80 \cdot 0{,}40$ daje $p_{\max} = 5{,}1264 \cdot 10^{-20}\ \text{kg}\cdot\text{m/s}$, skąd prędkość $v_{\max} = \frac{p_{\max}}{m_p}$ wynosi około $3{,}07 \cdot 10^7\ \text{m/s}$ (około $0{,}10\,c$, poprawka relatywistyczna poniżej $1\%$).'
      - eq: '\begin{gathered} E_{k,\max} = \frac{(5{,}1264 \cdot 10^{-20}\ \text{kg}\cdot\text{m/s})^2}{2 \cdot 1{,}67 \cdot 10^{-27}\ \text{kg}} \\ E_{k,\max} = \frac{2{,}628 \cdot 10^{-39}}{3{,}34 \cdot 10^{-27}}\ \text{J} \approx 7{,}87 \cdot 10^{-13}\ \text{J} \end{gathered}'
        op: 'Przeliczamy energię z dżuli na megaelektronowolty, dzieląc przez $1{,}602 \cdot 10^{-13}\ \text{J/MeV}$'
        why: 'W fizyce jądrowej i akceleratorowej wygodniej posługiwać się jednostką $\text{MeV}$ niż bardzo małymi ułamkami dżula.'
      - eq: 'E_{k,\max} = \frac{7{,}87 \cdot 10^{-13}\ \text{J}}{1{,}602 \cdot 10^{-13}\ \text{J/MeV}}'
        op: 'Wykonujemy dzielenie i zapisujemy oba zapisy wyniku'
        why: '$\frac{7{,}87}{1{,}602} \approx 4{,}91\ \text{MeV}$.'
    final: 'E_{k,\max} \approx 7{,}87 \cdot 10^{-13}\ \text{J} \approx 4{,}91\ \text{MeV}'
result: 'Częstotliwość napięcia zmiennego w cyklotronie musi wynosić $f \approx 12{,}2\ \text{MHz}$, a protony opuszczają akcelerator z maksymalną energią kinetyczną $E_{k,\max} \approx 7{,}87 \cdot 10^{-13}\ \text{J} \approx 4{,}91\ \text{MeV}$.'
```

```reveal
title: 'Zadanie 3: Selektor prędkości z kondensatorem płaskim i kierunek odchylenia'
prompt: 'Selektor prędkości zbudowano z poziomego kondensatora płaskiego o odległości między okładkami $d = 2{,}0\ \text{cm}$ ($0{,}020\ \text{m}$), do którego przyłożono stałe napięcie $U = 600\ \text{V}$ (górna okładka dodatnia, dolna ujemna – pole $\vec{E}$ skierowane pionowo w dół). Przestrzeń między okładkami wypełnia jednorodne pole magnetyczne o indukcji $B = 0{,}050\ \text{T}$ skierowane prostopadle za płaszczyznę rysunku ($\otimes$). Wiązka jonów dodatnich wpada poziomo od lewej strony ku prawej. Wyznacz: a) natężenie pola elektrycznego $E$ między okładkami oraz prędkość $v$ jonów przelatujących bez odchylenia, b) w którą stronę (w górę czy w dół) odchyli się jon dodatni wlatujący z prędkością większą niż $v$?'
hint: 'W kondensatorze płaskim $E = \frac{U}{d}$, a w selektorze $v = \frac{E}{B}$. Aby odpowiedzieć na część b), sprawdź zwrot siły elektrycznej i siły Lorentza (regułą lewej dłoni) i zobacz, która z nich rośnie wraz z prędkością!'
intro: 'Dane: $d = 0{,}020\ \text{m}$, $U = 600\ \text{V}$, $B = 0{,}050\ \text{T}$, $\vec{E}$ w dół, $\vec{B}$ za kartkę ($\otimes$), $\vec{v}$ w prawo.'
idea: 'Obliczamy $E = \frac{U}{d}$ i $v = \frac{E}{B}$. Dla jonu dodatniego siła elektryczna działa zgodnie z $\vec{E}$ (w dół), a siła Lorentza wyznaczona regułą lewej dłoni działa w górę – dla szybszego jonu przeważa więc siła Lorentza.'
parts:
  - label: 'a) natężenie pola E i prędkość prostoliniowego przelotu v'
    task: 'E = \frac{U}{d}, \quad v = \frac{E}{B}'
    steps:
      - text: 'W jednorodnym polu wewnątrz kondensatora płaskiego natężenie pola elektrycznego wynosi:'
        eq: 'E = \frac{U}{d} = \frac{600\ \text{V}}{0{,}020\ \text{m}} = 3{,}0 \cdot 10^4\ \text{V/m}'
        op: 'Z warunku równowagi sił w selektorze ($q E = q v B$) wyznaczamy wzór na prędkość $v$'
        why: 'Równość wartości przeciwnie skierowanych sił gwarantuje zerową siłę wypadkową i ruch prostoliniowy.'
      - eq: 'v = \frac{E}{B} = \frac{3{,}0 \cdot 10^4\ \text{V/m}}{0{,}050\ \text{T}}'
        op: 'Wykonujemy dzielenie'
        why: '$\frac{3{,}0}{0{,}050} = 60$, więc $60 \cdot 10^4\ \text{m/s} = 6{,}0 \cdot 10^5\ \text{m/s}$.'
    final: 'E = 3{,}0 \cdot 10^4\ \text{V/m}, \quad v = 6{,}0 \cdot 10^5\ \text{m/s}'
  - label: 'b) kierunek odchylenia szybszego jonu dodatniego'
    task: '\text{Porównanie } F_L = q v'' B \text{ z } F_e = q E \text{ dla } v'' > v'
    steps:
      - text: 'Ustalamy zwroty obu sił na jon dodatni ($q > 0$) lecący w prawo. Pole $\vec{E}$ skierowane jest w dół, więc **siła elektryczna $\vec{F}_e$ działa w dół**. Stosujemy **regułę lewej dłoni** dla siły Lorentza: linie $\vec{B}$ ($\otimes$) wbijają się w lewą dłoń skierowaną wnętrzem ku obserwatorowi, cztery palce wskazują w prawo (zgodnie z $\vec{v}$ dla $q > 0$) – kciuk wskazuje **pionowo w górę** ($\vec{F}_L$ działa w górę). Dla jonu o prędkości $v'' > v$ porównujemy wartości obu sił:'
        eq: 'F_L = q v'' B > q v B = q E = F_e'
        op: 'Wyznaczamy zwrot wypadkowej siły działającej na szybszy jon'
        why: 'Skoro skierowana w górę siła Lorentza $F_L$ jest większa od skierowanej w dół siły elektrycznej $F_e$, wypadkowa siła skierowana jest pionowo w górę.'
    final: '\text{Jon odchyli się w górę (w stronę dodatniej okładki).}'
result: 'Natężenie pola w kondensatorze wynosi $E = 3{,}0 \cdot 10^4\ \text{V/m}$, a bez odchylenia przelatują jony o prędkości $v = 6{,}0 \cdot 10^5\ \text{m/s}$. Jon dodatni o prędkości większej niż $6{,}0 \cdot 10^5\ \text{m/s}$ odchyli się **w górę**.'
```

## Sprawdź się

```quiz
title: 'Quiz: Siła Lorentza, tor cząstki, cyklotron i spektrometr masowy'
questions:
  - question: 'Elektron (ładunek ujemny $q = -e$) wpada poziomo od lewej do prawej w obszar jednorodnego pola magnetycznego $\vec{B}$ skierowanego prostopadle za płaszczyznę ekranu ($\otimes$). W którą stronę skierowana jest siła Lorentza działająca na elektron w chwili wlotu?'
    options:
      - text: 'Pionowo w górę.'
        feedback: 'Pionowo w górę działałaby siła Lorentza na ładunek DODATNI (np. proton)! Elektron ma ładunek ujemny, więc cztery palce lewej dłoni kierujemy PRZECIWNIE do jego prędkości (czyli w lewo).'
      - text: 'Poziomo w lewo, hamując elektron.'
        feedback: 'Siła Lorentza jest zawsze prostopadła do wektora prędkości – nigdy nie działa wzdłuż prędkości i nie hamuje cząstki!'
      - text: 'Przed płaszczyznę ekranu ($\odot$).'
        feedback: 'Siła Lorentza jest prostopadła zarówno do $\vec{v}$ (w prawo), jak i do $\vec{B}$ (za ekran), więc musi działać pionowo.'
      - text: 'Pionowo w dół.'
        correct: true
    explanation: 'Ustawiamy lewą dłoń wnętrzem ku sobie (linie $\otimes$ wbijają się w dłoń), a cztery palce w lewo (przeciwnie do ruchu ujemnego elektronu!). Odchylony kciuk wskazuje pionowo w dół.'
  - question: 'Proton wpada prostopadle do jednorodnego, stałego pola magnetycznego $\vec{B}$ i zatacza w nim okrąg. Które ze stwierdzeń o energii kinetycznej $E_k$ i pędzie $\vec{p}$ protonu podczas tego ruchu jest prawdziwe?'
    options:
      - text: 'Zarówno energia kinetyczna $E_k$, jak i wektor pędu $\vec{p}$ pozostają stałe.'
        feedback: 'Wartość pędu $p = mv$ jest stała, ale KIERUNEK wektora pędu $\vec{p}$ nieustannie się zmienia podczas ruchu po okręgu, więc wektor $\vec{p}$ nie jest stały!'
      - text: 'Energia kinetyczna $E_k$ pozostaje stała, a wektor pędu $\vec{p}$ zmienia kierunek przy zachowaniu stałej wartości.'
        correct: true
      - text: 'Energia kinetyczna $E_k$ rośnie, ponieważ na proton działa niezerowa siła Lorentza.'
        feedback: 'Siła Lorentza jest zawsze prostopadła do prędkości, więc wykonuje zerową pracę ($W = 0$) i nie zmienia energii kinetycznej.'
      - text: 'Energia kinetyczna $E_k$ maleje do zera, aż proton zatrzyma się na linii pola.'
        feedback: 'Pole magnetyczne nie może zatrzymać cząstki – nie wykonuje nad nią ani pracy dodatniej, ani ujemnej.'
    explanation: 'Ponieważ $\vec{F}_L \perp \vec{v}$, praca siły Lorentza wynosi $W = 0$, więc $E_k = \text{const}$ i $v = \text{const}$. Wektor pędu $\vec{p} = m\vec{v}$ zachowuje stałą wartość, ale stale obraca swój kierunek wzdłuż stycznej do okręgu.'
  - question: 'Cząstka naładowana krąży po okręgu o promieniu $R$ z okresem $T$ w jednorodnym polu magnetycznym $\vec{B}$. Co stanie się z promieniem $R$ oraz okresem $T$, jeśli w tym samym polu $\vec{B}$ identyczna cząstka wpadnie prostopadle z **dwukrotnie większą** prędkością (w modelu nierelatywistycznym)?'
    options:
      - text: 'Promień wzrośnie dwukrotnie ($2R$), a okres obiegu się nie zmieni ($T$).'
        correct: true
      - text: 'Zarówno promień, jak i okres wzrosną dwukrotnie ($2R$, $2T$).'
        feedback: 'Większy dwukrotnie obwód cząstka pokonuje z dwukrotnie większą prędkością, więc czas jednego okrążenia pozostaje dokładnie taki sam ($T = \frac{2\pi m}{|q| B}$ nie zależy od $v$!).'
      - text: 'Promień wzrośnie czterokrotnie ($4R$), a okres zmaleje dwukrotnie ($\frac{T}{2}$).'
        feedback: 'We wzorze $R = \frac{m v}{|q| B}$ prędkość stoi w pierwszej potędze (nie w kwadracie), a okres w ogóle nie zależy od prędkości.'
      - text: 'Promień się nie zmieni ($R$), a okres zmaleje dwukrotnie ($\frac{T}{2}$).'
        feedback: 'Przy dwukrotnie większej prędkości siła dośrodkowa potrzebna do utrzymania tego samego promienia musiałaby wzrosnąć $4$ razy, a siła Lorentza rośnie tylko $2$ razy – dlatego okrąg musi się rozszerzyć dwukrotnie!'
    explanation: 'Ze wzoru $R = \frac{m v}{|q| B}$ wynika $R \propto v$ (podwojenie prędkości podwaja promień), natomiast $T = \frac{2\pi m}{|q| B}$ w ogóle nie zależy od prędkości cząstki.'
  - question: 'Przez selektor prędkości ze skrzyżowanymi polami $\vec{E} \perp \vec{B}$ bez odchylenia przelatują protony o prędkości $v_0 = \frac{E}{B}$. Jak zachowają się **elektrony** wpuszczone w ten sam selektor w tym samym kierunku i z dokładnie tą samą prędkością $v_0$?'
    options:
      - text: 'Odchylą się silnie w stronę okładki dodatniej, bo mają znacznie mniejszą masę niż protony.'
        feedback: 'Masa w ogóle nie występuje w warunku równowagi sił $q E = q v B$!'
      - text: 'Odchylą się w przeciwną stronę, bo mają ładunek ujemny zamiast dodatniego.'
        feedback: 'Zmiana znaku ładunku odwraca zwrot siły elektrycznej, ale jednocześnie odwraca zwrot siły Lorentza – obie siły nadal są równe co do wartości i przeciwnie skierowane!'
      - text: 'Również przelecą prosto bez żadnego odchylenia.'
        correct: true
      - text: 'Zatrzymają się wewnątrz kondensatora.'
        feedback: 'Skoro wypadkowa siła na elektron o prędkości $v_0 = \frac{E}{B}$ wynosi zero, elektron porusza się ruchem jednostajnym prostoliniowym z prędkością $v_0$.'
    explanation: 'Dla elektronu siła elektryczna i siła Lorentza mają przeciwne zwroty niż dla protonu, ale wciąż znoszą się wzajemnie dokładnie przy tej samej prędkości $v_0 = \frac{E}{B}$ – niezależnej od masy i znaku ładunku.'
  - question: 'Proton wpada do jednorodnego pola magnetycznego $\vec{B}$ pod kątem $\alpha = 60^\circ$ do linii tego pola i porusza się po linii śrubowej. Która składowa prędkości decyduje o **skoku** $h$ linii śrubowej, a która o jej **promieniu** $R$?'
    options:
      - text: 'Zarówno o promieniu $R$, jak i o skoku $h$ decyduje całkowita wartość prędkości $v$.'
        feedback: 'Gdyby liczyła się tylko całkowita prędkość $v$, tor nie zależałby od kąta wlotu $\alpha$ – a przecież dla $\alpha = 0^\circ$ promień wynosi zero, a dla $\alpha = 90^\circ$ skok wynosi zero!'
      - text: 'O skoku $h$ decyduje składowa prostopadła $v\sin 60^\circ$, a o promieniu $R$ składowa równoległa $v\cos 60^\circ$.'
        feedback: 'Jest dokładnie odwrotnie! Składowa równoległa do linii pola przesuwa cząstkę naprzód wzdłuż osi śruby (skok $h$), a prostopadła zakrzywia tor w okrąg (promień $R$).'
      - text: 'O skoku $h$ decyduje wyłącznie indukcja $B$, niezależnie od prędkości protonu.'
        feedback: 'Skok wynosi $h = v\cos\alpha \cdot T$: im szybsza cząstka wzdłuż pola, tym dalej przesunie się w czasie jednego okresu $T$.'
      - text: 'O promieniu $R$ decyduje składowa prostopadła $v_{\perp} = v\sin 60^\circ$, a o skoku $h$ składowa równoległa $v_{\parallel} = v\cos 60^\circ$.'
        correct: true
    explanation: 'Składowa prostopadła $v_{\perp} = v\sin\alpha$ wywołuje siłę Lorentza i wyznacza promień okręgu $R = \frac{m v\sin\alpha}{|q| B}$, natomiast składowa równoległa $v_{\parallel} = v\cos\alpha$ odpowiada za ruch jednostajny wzdłuż linii pola i daje skok $h = v\cos\alpha \cdot T$.'
```

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - Na poruszającą się cząstkę o ładunku $q$ i prędkości $\vec{v}$ pod kątem $\alpha$ do linii pola $\vec{B}$ działa **siła Lorentza** $F_L = |q| v B \sin\alpha$, zawsze prostopadła do $\vec{v}$ i do $\vec{B}$. W regule lewej dłoni cztery palce ustawiamy **zgodnie z $\vec{v}$ dla $q > 0$**, ale **przeciwnie do $\vec{v}$ dla $q < 0$**!
  - Ponieważ $\vec{F}_L \perp \vec{v}$, **praca siły Lorentza wynosi $W = 0$**: stałe pole magnetyczne nie zmienia wartości prędkości ani energii kinetycznej cząstki – zakrzywia tylko jej tor.
  - Przy wlocie prostopadłym ($\vec{v} \perp \vec{B}$) cząstka krąży po okręgu o promieniu $R = \frac{m v}{|q| B}$ i okresie $T = \frac{2\pi m}{|q| B}$, który **nie zależy od prędkości $v$ ani promienia $R$** (podstawa działania **cyklotronu**).
  - Przy wlocie ukośnym pod kątem $\alpha$ cząstka porusza się po **linii śrubowej** o promieniu $R = \frac{m v \sin\alpha}{|q| B}$ i skoku $h = v\cos\alpha \cdot T$.
  - W **selektorze prędkości** ($\vec{E} \perp \vec{B}$) prosto przelatują wyłącznie cząstki o prędkości $v = \frac{E}{B}$ (niezależnie od $m$ i $q$), co w **spektrometrze masowym** pozwala rozdzielać izotopy według ich mas ($R \propto \frac{m}{|q|}$).
```
