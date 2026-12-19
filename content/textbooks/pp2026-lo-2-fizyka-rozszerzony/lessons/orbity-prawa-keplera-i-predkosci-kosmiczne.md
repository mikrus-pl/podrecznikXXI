---
title: 'Orbity planet i satelitów, prawa Keplera, energia grawitacyjna i prędkości kosmiczne'
requirements: ["IV.3", "IV.4", "IV.5", "IV.6", "IV.7"]
minutes: 50
status: recenzja
goals:
  - wyprowadzisz wzór na prędkość orbitalną i pierwszą prędkość kosmiczną oraz wyjaśnisz, dlaczego wyższe orbity oznaczają mniejszą prędkość liniową satelity,
  - wyprowadzisz II prawo Keplera z zasady zachowania momentu pędu oraz III prawo Keplera z prawa powszechnego ciążenia i siły dośrodkowej,
  - uzasadnisz ujemny znak energii potencjalnej grawitacji w polu centralnym, obliczysz pracę przeniesienia satelity między orbitami i pokażesz związek ze wzorem mgh,
  - wyprowadzisz wzór na energię całkowitą satelity na orbicie kołowej oraz drugą prędkość kosmiczną (prędkość ucieczki).
keywords: [orbita kołowa, pierwsza prędkość kosmiczna, orbita geostacjonarna, prawa Keplera, moment pędu, energia potencjalna grawitacji, energia na orbicie, druga prędkość kosmiczna, prędkość ucieczki]
---

## Armata Newtona – jak spadać w nieskończoność i nigdy nie uderzyć w Ziemię?

Wyobraź sobie ogromną górę, której szczyt wystaje ponad ziemską atmosferę, tak aby opór powietrza w ogóle nie hamował pocisku. Ustawiasz na jej wierzchołku armatę z lufą dokładnie poziomo i strzelasz kulą coraz szybciej. Przy małej prędkości kula szybko spada na ziemię. Przy większej leci setki kilometrów. A co się wydarzy, gdy prędkość wystrzału osiągnie dokładnie $7{,}9\ \text{km/s}$?

Ziemia jest kulą – co każde kilka kilometrów jej powierzchnia „opada” poniżej linii stycznej. Przy prędkości około $7{,}9\ \text{km/s}$ tor spadającej kuli zakrzywia się w dokładnie takim samym tempie, w jakim zakrzywia się powierzchnia Ziemi. Kula cały czas spada ku środkowi planety, ale nigdy nie zbliża się do gruntu – staje się **sztucznym satelitą**!

W tej lekcji połączysz mechanikę ruchu po okręgu, zasadę zachowania momentu pędu oraz prawo powszechnego ciążenia w jeden spójny obraz: od satelitów geostacjonarnych i wyprowadzenia praw Keplera aż po ujemną energię potencjalną grawitacji i ucieczkę z pola grawitacyjnego planety.

```recap
title: Zanim zaczniesz – przypomnij sobie grawitację, moment pędu, ruch po okręgu i prawa Keplera
prompt: Otwórz wybraną kartę, jeśli chcesz szybko odświeżyć wzory, z których będziemy bezpośrednio wyprowadzać prawa ruchu orbitalnego.
tabs:
  - label: Prawo powszechnego ciążenia i g₀
    text: 'Siła grawitacji między kulami o masach $M$ i $m$ w odległości $r$ od środków wynosi $F_{\text{g}} = G\frac{M m}{r^2}$. Na powierzchni planety o promieniu $R$ przyspieszenie grawitacyjne spełnia $g_0 = \frac{G M}{R^2}$, czyli $G M = g_0 R^2$.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/prawo-powszechnego-ciazenia-i-pole-grawitacyjne
    linkLabel: Otwórz poprzednią lekcję o grawitacji
  - label: Moment pędu i zasada jego zachowania
    text: 'Moment pędu punktu materialnego względem wybranego punktu wynosi $L = r m v \sin\alpha$. Gdy wypadkowy moment sił zewnętrznych jest zerowy ($M_{\text{zewn}} = 0$), moment pędu pozostaje stały ($L = \text{const}$).'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/moment-pedu-i-zasada-zachowania-momentu-pedu
    linkLabel: Otwórz lekcję o zasadzie zachowania momentu pędu
  - label: Ruch po okręgu i siła dośrodkowa
    text: 'W ruchu jednostajnym po okręgu o promieniu $r$ i okresie $T$ prędkość liniowa wynosi $v = \frac{2\pi r}{T}$, a siła dośrodkowa $F_{\text{d}} = \frac{m v^2}{r} = m \frac{4\pi^2 r}{T^2}$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/ruch-po-okregu-jednostajny-i-niejednostajny
    linkLabel: Otwórz lekcję o ruchu po okręgu
  - label: Prawa Keplera – pierwsze spojrzenie
    text: 'Johannes Kepler sformułował na podstawie obserwacji astronomicznych trzy prawa opisujące eliptyczne tory planet, zmienną prędkość na orbicie i związek okresu z rozmiarem orbity.'
    link: /lekcja/pp2026-lo-2-fizyka-podstawowy/uklad-sloneczny-i-prawa-keplera
    linkLabel: Otwórz lekcję podstawową o prawach Keplera
```

## Orbita kołowa, pierwsza prędkość kosmiczna i paradoks wyższej orbity

Przetestuj najpierw słynny eksperyment myślowy Newtona w scenie interaktywnej. Zwróć uwagę na to, jak zmienia się kształt toru przy przekroczeniu $7{,}9\ \text{km/s}$ oraz $11{,}2\ \text{km/s}$, a także co się dzieje, gdy wyłączysz grawitację w połowie lotu!

```scene
experiment: 'Porównaj lot z grawitacją i bez niej przy tej samej prędkości początkowej. Co sprawia, że spadający pocisk może ominąć Ziemię?'
model: fizyka/dzialo-newtona
title: Armata Newtona – strzelaj coraz szybciej
caption: 'Kula wylatuje poziomo ze szczytu góry wystającej ponad atmosferę, więc nie hamuje jej powietrze. Tor jest liczony krok po kroku z prawa powszechnego ciążenia. Ziemia, góra i tory są w skali; kula jest powiększona, a lot – przyspieszony. Uproszczenie modelu: góra ma ok. 320 km, a przyciąganie dobrano tak, żeby orbita kołowa wymagała podręcznikowych 7,9 km/s (wartości liczonej tuż przy powierzchni).'
height: 460
controls:
  - { id: v, label: Prędkość początkowa kuli, type: slider, min: 2, max: 12, step: 0.1, value: 2, unit: km/s }
  - { id: bezgrawitacji, label: Wyłącz grawitację w locie, type: toggle, value: false }
  - { id: wektory, label: Strzałki prędkości i siły, type: toggle, value: true }
steps:
  - title: 'Strzał A: 2 km/s'
    text: 'Lufa jest ustawiona **poziomo**. Kula wylatuje z prędkością $2\ \text{km/s}$ (niebieska strzałka), a siła grawitacji (fioletowa strzałka) od pierwszej chwili ciągnie ją ku środkowi Ziemi. Tor zagina się w dół i po ok. 4,5 minuty kula spada ok. 530 km od góry.'
    state: { v: 2, bezgrawitacji: false }
  - title: 'Strzał B: 6 km/s'
    text: 'Trzy razy szybciej. Kula spada tak samo chętnie jak poprzednio, ale zanim dotknie gruntu, zdąży przelecieć ok. 2400 km. Blada kropkowana linia to ślad strzału A.'
    state: { v: 6, bezgrawitacji: false }
  - title: 'Prawie: 7,8 km/s'
    text: 'Teraz widać **kulistość Ziemi**: grunt „ucieka” spod kuli prawie tak szybko, jak ona spada. Kula okrąża niemal pół planety (ok. 17 800 km) i uderza w powierzchnię dopiero po 38 minutach.'
    state: { v: 7.8, bezgrawitacji: false }
  - title: 'Strzał C: 7,9 km/s'
    text: 'Wystarczyło dodać 0,1 km/s. Tor kuli zakrzywia się dokładnie tak samo jak powierzchnia Ziemi, więc kula **cały czas spada i ani trochę się nie zbliża** do gruntu. Po niecałych 90 minutach wraca nad szczyt góry z tą samą prędkością – to orbita kołowa. Zwróć uwagę: fioletowa strzałka jest stale prostopadła do niebieskiej, więc grawitacja skręca tor, ale nie zmienia szybkości.'
    state: { v: 7.9, bezgrawitacji: false }
  - title: Co by było bez grawitacji?
    text: 'Ta sama kula, ale po ćwierci okrążenia wyłączamy grawitację. Kula nie krąży dalej ani nie odlatuje „od środka” – leci **po prostej stycznej** do dawnego toru, ze stałą prędkością 7,9 km/s, tak jak każe I zasada Newtona. Wniosek: na orbicie nic nie pcha satelity do przodu. Potrzebna jest tylko siła, która stale zagina jego tor ku środkowi Ziemi.'
    state: { v: 7.9, bezgrawitacji: true }
  - title: 'Szybciej: 9 km/s'
    text: 'Kula jest za szybka, żeby grawitacja zagięła jej tor w okrąg. Oddala się od Ziemi (najdalej ok. 6000 km nad powierzchnię), po drodze zwalnia, zawraca i wraca nad górę po ok. 2,5 godziny. Tor zamyka się w **elipsę**. Kadr oddalił się, żeby ją zmieścić.'
    state: { v: 9, bezgrawitacji: false }
  - title: '11,2 km/s: bez powrotu'
    text: 'Grawitacja nadal hamuje kulę, ale z każdym kilometrem jest słabsza. Przy tej prędkości początkowej coraz słabsze hamowanie nigdy nie odbierze kuli całej prędkości, więc kula już nie zawróci – odlatuje od Ziemi na zawsze. To **druga prędkość kosmiczna**, którą wyprowadzimy poniżej z zasady zachowania energii.'
    state: { v: 11.2, bezgrawitacji: false }
  - title: Twoja kolej
    text: 'Przesuń suwak albo kliknij skalę prędkości pod rysunkiem. Sprawdź strzały tuż poniżej i tuż powyżej 7,9 km/s. Wyłącz grawitację przy innej prędkości i przewidź, w którą stronę poleci kula.'
    state: { v: 8.5, bezgrawitacji: false }
parts:
  - id: ziemia
    name: Ziemia
    text: 'Promień ok. 6370 km. Cienka obwódka to atmosfera – w tej skali ledwie ją widać.'
  - id: gora
    name: Góra z armatą
    text: 'Wymyślona góra, której szczyt wystaje ponad atmosferę, żeby kuli nie hamowało powietrze. Lufa jest ustawiona poziomo.'
  - id: kula
    name: Kula
    text: 'Po wystrzale działa na nią tylko jedna siła – grawitacja Ziemi. Nie ma silnika ani oporu powietrza. Jej masa nie ma znaczenia dla kształtu toru.'
  - id: tor
    name: Tor kuli
    text: 'Liczony krok po kroku: grawitacja w każdej chwili trochę zmienia prędkość kuli, a prędkość – jej położenie. Wolna kula spada blisko, szybsza coraz dalej, a przy 7,9 km/s tor zamyka się w okrąg.'
  - id: predkosc
    name: Prędkość kuli
    text: 'Niebieska strzałka – zawsze styczna do toru. Im dłuższa, tym szybciej leci kula.'
  - id: grawitacja
    name: Siła grawitacji
    text: 'Fioletowa strzałka – zawsze skierowana do środka Ziemi. Na orbicie kołowej to ona pełni rolę siły dośrodkowej.'
  - id: skala-predkosci
    name: Skala prędkości
    text: 'Kliknij albo przeciągnij, żeby zmienić prędkość. Znacznik 7,9 km/s to pierwsza prędkość kosmiczna (orbita kołowa), 11,2 km/s – druga (ucieczka). Pomiędzy nimi orbity są elipsami.'
```

Rozpiszmy teraz fizykę orbity kołowej dokładnie równaniami. Załóżmy, że satelita o masie $m$ krąży w próżni wokół sferycznie symetrycznej planety (lub gwiazdy) o znacznie większej masie $M \gg m$ po orbicie kołowej o promieniu $r = R + h$ (mierzonym od środka planety). Dzięki warunkowi $M \gg m$ środek masy układu pokrywa się praktycznie ze środkiem planety, którą traktujemy jako nieruchomą w inercjalnym układzie odniesienia (pomijamy wpływ innych ciał niebieskich). Jedyną siłą działającą na satelitę jest siła grawitacji $\vec{F}_{\text{g}}$, która w każdym punkcie okręgu jest prostopadła do prędkości $\vec{v}$ i skierowana dokładnie do środka orbity – pełni więc w całości rolę **siły dośrodkowej** $\vec{F}_{\text{d}}$:

$$
F_{\text{g}} = F_{\text{d}} \implies G \frac{M m}{r^2} = \frac{m v^2}{r}
$$

Po podzieleniu obu stron przez dodatnią masę satelity $m > 0$ i pomnożeniu przez promień $r > 0$ dostajemy $v^2 = \frac{G M}{r}$, a stąd **prędkość orbitalną** satelity na orbicie kołowej o promieniu $r$:

$$
v = \sqrt{\frac{G M}{r}}
$$

Zwróć uwagę na dwa fundamentalne wnioski płynące ze wzoru $v = \sqrt{\frac{G M}{r}}$:
1. **Prędkość orbitalna nie zależy od masy satelity $m$:** ciężka stacja kosmiczna ISS i drobna śrubka krążąca obok niej na tej samej orbicie poruszają się dokładnie z tą samą prędkością!
2. **Im wyższa orbita ($r$ większe), tym MNIEJSZA prędkość liniowa $v$:** na niskiej orbicie stacji ISS ($h \approx 400\ \text{km}$) prędkość wynosi ok. $7{,}67\ \text{km/s}$, na wysokiej orbicie geostacjonarnej ($h \approx 35\,800\ \text{km}$) spada do ok. $3{,}07\ \text{km/s}$, a Księżyc ($r \approx 384\,000\ \text{km}$) porusza się już z prędkością zaledwie $1{,}02\ \text{km/s}$! Dzieje się tak, ponieważ z wysokością słabnie siła grawitacji (jak $\frac{1}{r^2}$), więc do utrzymania orbity kołowej wystarcza mniejsze przyspieszenie dośrodkowe.

```callout
kind: definicja
title: Pierwsza prędkość kosmiczna
text: |
  **Pierwsza prędkość kosmiczna $v_{\text{I}}$** to prędkość, jaką należy nadać ciału poziomo tuż nad powierzchnią planety o masie $M$ i promieniu $R$ (przy pominięciu oporów atmosfery i ruchu obrotowego planety), aby poruszało się ono po orbicie kołowej o promieniu $r = R$:

  $$
  v_{\text{I}} = \sqrt{\frac{G M}{R}} = \sqrt{g_0 R}
  $$

  gdzie w drugim zapisie użyliśmy związku $G M = g_0 R^2$. Dla Ziemi ($g_0 = 9{,}81\ \text{m/s}^2$, $R_{\text{Z}} = 6{,}37 \cdot 10^6\ \text{m}$) otrzymujemy:

  $$
  v_{\text{I}} = \sqrt{9{,}81\ \text{m/s}^2 \cdot 6{,}37 \cdot 10^6\ \text{m}} \approx 7{,}91 \cdot 10^3\ \text{m/s} = 7{,}91\ \text{km/s}
  $$
```

Szczególnie użytecznym typem orbity kołowej jest **orbita geostacjonarna**. Satelita na tej orbicie krąży dokładnie w płaszczyźnie równika Ziemi (środek każdej orbity kołowej musi pokrywać się ze środkiem Ziemi, więc orbita nachylona do równika powodowałaby dobowe wahania satelity na północ i południe), w tym samym kierunku, w którym obraca się Ziemia, i z okresem obiegu równym okresowi obrotu Ziemi wokół własnej osi (jedna doba gwiazdowa, ok. $23\ \text{h}\ 56\ \text{min}$, czyli w przybliżeniu $24\ \text{h}$). Dzięki zgodności okresu, kierunku i płaszczyzny obiegu z obrotem planety satelita „wisi” względem obserwatora na Ziemi nieruchomo nad jednym punktem równika – dlatego anteny telewizji satelitarnej mogą być na stałe wycelowane w jedno miejsce na niebie!

## Prawa Keplera i ich wyprowadzenie z praw Newtona

Gdy w armacie Newtona wystrzeliliśmy kulę z prędkością większą niż $v_{\text{I}}$ (ale mniejszą niż $v_{\text{II}}$), jej tor nie był już okręgiem, lecz **elipsą**. Jeszcze przed Newtonem Johannes Kepler odkrył na podstawie niezwykle precyzyjnych pomiarów Tycho Brahego trzy empiryczne prawa ruchu planet. Przyjrzyj się im najpierw w ruchu na interaktywnej symulacji!

```scene
experiment: 'Zmieniaj mimośród przy tej samej półosi wielkiej. Które fragmenty toru planeta pokonuje szybciej i co dzieje się z okresem?'
model: fizyka/prawa-keplera-orbita
title: 'Jedna orbita, trzy prawa Keplera'
caption: 'Ruch planety liczy się z równania Keplera – nie jest „dorysowany”. Zamalowane wycinki odpowiadają równym odcinkom czasu (1/12 okresu). Jeden obieg trwa na filmie zawsze 9 s; rozmiary Słońca i planety są umowne. j.a. – jednostka astronomiczna (AU).'
height: 460
markers: false
params: { tryb: orbita, n: 12 }
controls:
  - { id: e, label: Mimośród orbity e, type: slider, min: 0, max: 0.8, step: 0.05, value: 0.5 }
  - { id: a, label: Półoś wielka a, type: slider, min: 1, max: 5.2, step: 0.7, value: 1, unit: 'j.a.' }
  - { id: pola, label: Pokaż wycinki równych czasów, type: toggle, value: false }
  - { id: ziemia, label: Pokaż orbitę Ziemi (1 j.a.), type: toggle, value: false }
steps:
  - title: Okrąg – tak myślał Kopernik
    text: 'Mimośród $e = 0$: orbita jest okręgiem, Słońce stoi w środku, a planeta ma przez cały czas tę samą prędkość (dla $a = 1\ \text{j.a.}$ to $29{,}8\ \text{km/s}$ – tyle co Ziemia).'
    state: { e: 0, a: 1, pola: false, ziemia: false }
  - title: Elipsa ze Słońcem w ognisku
    text: 'Dla $e = 0{,}5$ orbita jest wyraźnie spłaszczona. Słońce **nie leży w środku**, tylko w jednym z ognisk; drugie ognisko (krzyżyk) jest puste. Najbliżej Słońca planeta jest w peryhelium ($0{,}5\ \text{j.a.}$), najdalej w aphelium ($1{,}5\ \text{j.a.}$). To I prawo Keplera.'
    focus: orbita
    state: { e: 0.5, a: 1, pola: false, ziemia: false }
  - title: Prędkość się zmienia
    text: 'Puść obieg i patrz na liczby. W peryhelium planeta pędzi $51{,}6\ \text{km/s}$, w aphelium wlecze się $17{,}2\ \text{km/s}$ – trzy razy wolniej, bo jest trzy razy dalej od Słońca. Zbliżając się do Słońca, „spada” ku niemu i grawitacja ją rozpędza; oddalając się – hamuje.'
    state: { e: 0.5, a: 1, pola: false, ziemia: false }
  - title: Równe pola w równych czasach
    text: 'Okres podzielono na 12 równych odcinków czasu. Wycinek przy peryhelium jest krótki i szeroki, przy aphelium – długi i wąski, ale ich pola są **takie same** ($0{,}227\ \text{j.a.}^2$). Porównaj długości łuków: blisko Słońca planeta przebywa w tym samym czasie trzy razy dłuższą drogę. To II prawo Keplera.'
    focus: pola
    state: { e: 0.5, a: 1, pola: true, ziemia: false }
  - title: Prawie okrąg
    text: 'Dla $e = 0{,}2$ (mniej więcej tyle ma Merkury) oba wycinki są do siebie podobne, a prędkość zmienia się słabiej. Orbita Ziemi ma $e \approx 0{,}017$ – na rysunku nie odróżnisz jej od okręgu.'
    state: { e: 0.2, a: 1, pola: true, ziemia: false }
  - title: Większa orbita – dłuższy rok
    text: 'Półoś wielka $a = 5{,}2\ \text{j.a.}$, jak u Jowisza. Zielona orbita Ziemi skurczyła się do małego kółka przy Słońcu. Z III prawa: $T = \sqrt{a^3} = \sqrt{5{,}2^3} \approx 11{,}86$ roku. Gdy planeta robi jedno okrążenie, zielona Ziemia zdąży obiec Słońce prawie 12 razy.'
    state: { e: 0.05, a: 5.2, pola: false, ziemia: true }
  - title: Twoja kolej
    text: 'Zmieniaj półoś wielką i mimośród. Sprawdź: czy okres $T$ zależy od mimośrodu, czy tylko od półosi wielkiej? I czy pola dwóch wycinków pozostają równe dla każdej orbity?'
    state: { e: 0.6, a: 1.7, pola: true, ziemia: true }
parts:
  - id: slonce
    name: Słońce
    text: 'Leży w jednym z dwóch ognisk elipsy, nie w jej środku.'
  - id: planeta
    name: Planeta
    text: 'Jej położenie w każdej chwili wynika z równania Keplera. Najszybsza jest w peryhelium.'
  - id: orbita
    name: Orbita – elipsa
    text: 'Im większy mimośród $e$, tym bardziej spłaszczona. Dla $e = 0$ jest okręgiem.'
  - id: ognisko-puste
    name: Drugie ognisko
    text: 'Puste – nic tam nie ma. Suma odległości planety od obu ognisk jest stała.'
  - id: peryhelium
    name: Peryhelium
    text: 'Punkt orbity najbliższy Słońcu: odległość $a(1 - e)$, prędkość największa.'
  - id: aphelium
    name: Aphelium
    text: 'Punkt najdalszy od Słońca: odległość $a(1 + e)$, prędkość najmniejsza.'
  - id: promien-wodzacy
    name: Promień wodzący
    text: 'Odcinek od Słońca do planety. W równych czasach zakreśla równe pola.'
  - id: pola
    name: Wycinki równych czasów
    text: 'Różowy – zaraz za peryhelium, niebieski – zaraz za aphelium; każdy zakreślony w 1/12 okresu. Zielonkawy rośnie na bieżąco.'
  - id: polos-wielka
    name: Półoś wielka
    text: 'Połowa najdłuższej średnicy elipsy. Od niej (a nie od mimośrodu) zależy okres obiegu: $T^2 = a^3$ w latach i j.a.'
  - id: predkosc
    name: Wektor prędkości
    text: 'Styczny do orbity; jego długość pokazuje, jak szybko planeta się porusza.'
  - id: ziemia
    name: Orbita Ziemi
    text: 'Okrąg o promieniu 1 j.a. z okresem 1 roku – punkt odniesienia dla III prawa.'
```

### Dlaczego planeta lub księżyc na elipsie przyspiesza i zwalnia?

Na orbicie kołowej siła grawitacji $\vec{F}_{\text{g}}$ jest zawsze prostopadła do wektora prędkości $\vec{v}$, więc zmienia tylko kierunek ruchu (nie ma składowej stycznej). Na **orbicie eliptycznej** (I prawo Keplera: każda planeta krąży po elipsie ze Słońcem w jednym z ognisk; dokładnie tak samo naturalne księżyce i sztuczne satelity krążą po elipsach wokół swoich planet, przy czym dla Ziemi najbliższy punkt orbity nazywamy **perygeum**, a najdalszy **apogeum**) kąt między siłą grawitacji a prędkością wynosi $90^\circ$ wyłącznie w dwóch skrajnych punktach – w **peryhelium** i w **aphelium**!

W każdym innym miejscu orbity wektor siły grawitacji $\vec{F}_{\text{g}}$ (Słońca działającego na planetę albo planety działającej na jej księżyc) możemy rozłożyć na składową prostopadłą do toru (zakrzywiającą tor) oraz **składową styczną $\vec{F}_{\text{s}}$**:
- **W drodze od aphelium do peryhelium** planeta (lub księżyc w drodze do punktu najbliższego planecie) zbliża się do ciała centralnego – składowa styczna siły grawitacji $\vec{F}_{\text{s}}$ ma zwrot **zgodny** z wektorem prędkości $\vec{v}$, więc wykonuje dodatnią pracę i **rozpędza** ciało aż do maksymalnej prędkości $v_{\text{p}}$ w peryhelium.
- **W drodze od peryhelium do aphelium** planeta (lub księżyc) oddala się od ciała centralnego – składowa styczna $\vec{F}_{\text{s}}$ ma zwrot **przeciwny** do wektora prędkości $\vec{v}$, więc wykonuje ujemną pracę i **hamuje** ciało aż do minimalnej prędkości $v_{\text{a}}$ w aphelium.

### Wyprowadzenie II prawa Keplera z zasady zachowania momentu pędu

Dlaczego promień wodzący planety zakreśla w równych przedziałach czasu równe pola? Okazuje się, że II prawo Keplera jest bezpośrednią konsekwencją **zasady zachowania momentu pędu**!

Siła grawitacji $\vec{F}_{\text{g}}$ działająca na planetę o masie $m$ jest **siłą centralną** – jej linia działania w każdej chwili przechodzi dokładnie przez środek Słońca (o masie $M \gg m$). Oznacza to, że ramię tej siły względem środka Słońca wynosi zero ($r_\perp = 0$), a zatem wartość momentu siły grawitacji $M_{\text{s}}$ względem Słońca jest tożsamościowo równa zeru ($\vec{M}_{\text{s}} = \vec{r} \times \vec{F}_{\text{g}} = \vec{0}$):

$$
M_{\text{s}} = r_\perp F_{\text{g}} = 0 \implies \frac{\Delta \vec{L}}{\Delta t} = \vec{0} \implies L = r m v \sin\alpha = \text{const}
$$

gdzie $\alpha$ to kąt między promieniem wodzącym $\vec{r}$ a wektorem prędkości $\vec{v}$. Stałość kierunku wektora $\vec{L}$ sprawia, że cała orbita leży w jednej, niezmiennej płaszczyźnie, a stałość jego wartości $L$ pociąga za sobą dwie potężne konsekwencje:

1. **Związek prędkości i odległości w peryhelium i aphelium:** w obu tych skrajnych punktach wektor prędkości jest dokładnie prostopadły do promienia wodzącego ($\alpha = 90^\circ$, $\sin 90^\circ = 1$). Z równości $L_{\text{p}} = L_{\text{a}}$ dostajemy natychmiast:

$$
m r_{\text{p}} v_{\text{p}} = m r_{\text{a}} v_{\text{a}} \implies r_{\text{p}} v_{\text{p}} = r_{\text{a}} v_{\text{a}} \implies \frac{v_{\text{p}}}{v_{\text{a}}} = \frac{r_{\text{a}}}{r_{\text{p}}}
$$

2. **Stała prędkość polowa (II prawo Keplera):** dla bardzo krótkiego przedziału czasu $\Delta t$ ($\Delta t \to 0$) łuk orbity pokrywa się ze stycznym odcinkiem o długości $\Delta s = v \Delta t$ nachylonym pod kątem $\alpha$ do promienia wodzącego $r$. Zakreślony wycinek elipsy można wtedy przybliżyć wąskim trójkątem o bokach $r$ i $v \Delta t$ z kątem $\alpha$ między nimi, więc jego pole wynosi:

$$
\Delta S = \frac{1}{2} r \cdot (v \Delta t) \sin\alpha = \frac{r m v \sin\alpha}{2 m}\,\Delta t = \frac{L}{2 m}\,\Delta t
$$

Dzieląc obie strony przez $\Delta t$, otrzymujemy stałą **prędkość polową**:

$$
\frac{\Delta S}{\Delta t} = \frac{L}{2 m} = \text{const}
$$

To kompletny dowód II prawa Keplera: dopóki działa wyłącznie siła centralna, promień wodzący zakreśla jednakowe pola w jednakowych odcinkach czasu!

### Wyprowadzenie III prawa Keplera

Skąd bierze się stałość stosunku $\frac{T^2}{a^3} = \text{const}$? Wyprowadźmy go dla orbity kołowej o promieniu $r$ wokół znacznie masywniejszego ciała centralnego ($M \gg m$)! W równaniu dynamiki orbity kołowej podstawiamy prędkość $v = \frac{2\pi r}{T}$:

$$
G \frac{M m}{r^2} = \frac{m v^2}{r} = \frac{m}{r} \left(\frac{2\pi r}{T}\right)^2 = m \frac{4\pi^2 r}{T^2}
$$

Skracamy masę satelity $m > 0$, mnożymy obie strony przez $T^2$ i dzielimy przez $G M r$:

$$
\frac{T^2}{r^3} = \frac{4\pi^2}{G M}
$$

Prawa strona zależy **wyłącznie od masy ciała centralnego $M$** (na przykład Słońca w Układzie Słonecznym albo Ziemi dla satelitów Ziemi) – nie zależy w ogóle od masy krążącej planety czy satelity! Bardziej zaawansowana analiza matematyczna pokazuje, że dokładnie ta sama relacja obowiązuje dla dowolnej orbity eliptycznej, gdy promień okręgu $r$ zastąpimy **półosią wielką elipsy** $a = \frac{r_{\text{p}} + r_{\text{a}}}{2}$:

```callout
kind: definicja
title: III prawo Keplera w postaci Newtona
text: |
  Dla każdego ciała o masie $m \ll M$ krążącego po orbicie eliptycznej o półosi wielkiej $a$ (lub kołowej o promieniu $r$) wokół tego samego ciała centralnego o masie $M$ iloraz kwadratu okresu obiegu $T^2$ i sześcianu półosi wielkiej $a^3$ jest stały:

  $$
  \frac{T^2}{a^3} = \frac{4\pi^2}{G M} = \text{const}
  $$

  Dla dwóch dowolnych ciał (np. dwóch planet wokół Słońca albo dwóch satelitów wokół Ziemi) porównujemy je bezpośrednio bez znajomości $G$ i $M$:

  $$
  \frac{T_1^2}{a_1^3} = \frac{T_2^2}{a_2^3} \iff \left(\frac{T_2}{T_1}\right)^2 = \left(\frac{a_2}{a_1}\right)^3
  $$
```

```recap
title: Potęgi wymierne, pierwiastek trzeciego stopnia i proporcje
prompt: Rozwiń kartę przed przykładem z orbitą geostacjonarną, jeśli chcesz przypomnieć sobie obliczanie pierwiastka trzeciego stopnia z potęg dziesięciu.
tabs:
  - label: Pierwiastek trzeciego stopnia i potęgi 10
    text: 'Aby łatwo wyciągnąć $\sqrt[3]{A \cdot 10^k}$, przesuń przecinek w liczbie $A$ tak, by wykładnik $k$ był podzielny przez $3$ (np. $7{,}49 \cdot 10^{22} = 74{,}9 \cdot 10^{21}$, stąd $\sqrt[3]{74{,}9 \cdot 10^{21}} = \sqrt[3]{74{,}9} \cdot 10^7$).'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/potegi-i-pierwiastki
    linkLabel: Otwórz lekcję o potęgach i pierwiastkach
  - label: Przekształcanie proporcji i równań wymiernych
    text: 'Z równości $\frac{T^2}{r^3} = \frac{4\pi^2}{G M}$ wyznaczamy $r^3$ przez mnożenie na krzyż: $r^3 = \frac{G M T^2}{4\pi^2}$, a potem wyciągamy pierwiastek sześcienny z obu stron.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-wymierne-i-dziedzina
    linkLabel: Otwórz lekcję o równaniach wymiernych
```

Wyznaczmy teraz dokładny promień oraz wysokość orbity geostacjonarnej z III prawa Keplera.

```derivation
title: 'Przykład 1 – promień i wysokość orbity geostacjonarnej nad powierzchnią Ziemi'
intro: 'Satelita telekomunikacyjny porusza się po orbicie geostacjonarnej w płaszczyźnie równika Ziemi. Jego okres obiegu jest równy dobie gwiazdowej (czasowi pełnego obrotu Ziemi wokół osi względem odległych gwiazd), czyli $T = 23\ \text{h}\ 56\ \text{min} = 86\,160\ \text{s}$. Przyjmujemy masę Ziemi $M_{\text{Z}} = 5{,}97 \cdot 10^{24}\ \text{kg}$, średni promień Ziemi $R_{\text{Z}} = 6{,}37 \cdot 10^6\ \text{m}$ oraz $G = 6{,}67 \cdot 10^{-11}\ \text{N}\cdot\text{m}^2/\text{kg}^2$. Oblicz promień orbity $r$ (od środka Ziemi) oraz wysokość $h$ satelity nad powierzchnią Ziemi.'
task: '\begin{gathered} T = 8{,}616 \cdot 10^4\ \text{s},\quad M_{\text{Z}} = 5{,}97 \cdot 10^{24}\ \text{kg}, \\ R_{\text{Z}} = 6{,}37 \cdot 10^6\ \text{m},\quad r = \,?,\quad h = \,? \end{gathered}'
idea: 'Z III prawa Keplera dla orbity kołowej $\frac{T^2}{r^3} = \frac{4\pi^2}{G M_{\text{Z}}}$ wyznaczamy na literach promień $r$, kontrolujemy jednostkę SI, podstawiamy dane i na końcu odejmujemy promień Ziemi $R_{\text{Z}}$, aby otrzymać wysokość $h = r - R_{\text{Z}}$.'
steps:
  - text: 'Zapisujemy III prawo Keplera w postaci Newtona dla satelity krążącego wokół Ziemi po okręgu o promieniu $r$:'
    eq: '\frac{T^2}{r^3} = \frac{4\pi^2}{G M_{\text{Z}}}'
    op: 'Przekształcamy równanie względem $r^3$, a następnie wyciągamy pierwiastek trzeciego stopnia'
    why: 'Zależność $r = \sqrt[3]{\frac{G M_{\text{Z}} T^2}{4\pi^2}}$ wyznacza jednoznacznie jedyny możliwy promień orbity geostacjonarnej.'
  - eq: 'r = \sqrt[3]{\frac{G M_{\text{Z}} T^2}{4\pi^2}}'
    op: 'Sprawdzamy jednostkę otrzymanego wzoru w układzie SI (pamiętając, że $[G] = \frac{\text{m}^3}{\text{kg}\cdot\text{s}^2}$)'
    why: 'Kilogramy i sekundy do kwadratu skracają się, zostawiając $\sqrt[3]{\text{m}^3} = \text{m}$.'
  - eq: '\begin{gathered} [r] = \sqrt[3]{\frac{\text{m}^3}{\text{kg}\cdot\text{s}^2} \cdot \text{kg} \cdot \text{s}^2} \\ = \sqrt[3]{\text{m}^3} = \text{m} \end{gathered}'
    op: 'Obliczamy osobno iloczyn $G M_{\text{Z}}$, kwadrat okresu $T^2$ oraz $4\pi^2 \approx 39{,}48$'
    why: 'Rozbicie rachunku na mniejsze czynniki ułatwia kontrolę rzędów wielkości potęg dziesięciu.'
  - eq: '\begin{gathered} G M_{\text{Z}} = 6{,}67 \cdot 10^{-11} \cdot 5{,}97 \cdot 10^{24}\ \frac{\text{m}^3}{\text{s}^2} \\ \approx 3{,}982 \cdot 10^{14}\ \frac{\text{m}^3}{\text{s}^2} \\ T^2 = (8{,}616 \cdot 10^4\ \text{s})^2 \approx 7{,}424 \cdot 10^9\ \text{s}^2 \end{gathered}'
    op: 'Podstawiamy te wartości pod pierwiastek trzeciego stopnia i dobieramy wykładnik podzielny przez $3$'
    why: 'Zamiana $7{,}488 \cdot 10^{22}$ na $74{,}88 \cdot 10^{21}$ pozwala od razu zapisać $\sqrt[3]{10^{21}} = 10^7$.'
  - eq: '\begin{gathered} r = \sqrt[3]{\frac{3{,}982 \cdot 10^{14} \cdot 7{,}424 \cdot 10^9}{39{,}48}\ \text{m}^3} \\ = \sqrt[3]{74{,}88 \cdot 10^{21}\ \text{m}^3} \approx 4{,}215 \cdot 10^7\ \text{m} \end{gathered}'
    op: 'Przeliczamy promień na kilometry ($42\,150\ \text{km}$) i odejmujemy promień Ziemi $R_{\text{Z}} = 6370\ \text{km}$'
    why: 'Wysokość nad powierzchnią jest zawsze mniejsza od promienia orbity o promień planety ($h = r - R_{\text{Z}}$).'
  - eq: '\begin{gathered} h = r - R_{\text{Z}} \\ = 42\,150\ \text{km} - 6370\ \text{km} = 35\,780\ \text{km} \end{gathered}'
    op: 'Zaokrąglamy oba wyniki do trzech cyfr znaczących'
    why: 'Dane wejściowe ($G$, $M_{\text{Z}}$, $R_{\text{Z}}$) mają trzy cyfry znaczące, więc promień i wysokość zapisujemy z taką samą dokładnością.'
final: '\begin{gathered} r \approx 4{,}22 \cdot 10^7\ \text{m}\ (42\,200\ \text{km}), \\ h \approx 3{,}58 \cdot 10^7\ \text{m}\ (35\,800\ \text{km}) \end{gathered}'
result: 'Wszystkie satelity geostacjonarne na świecie muszą krążyć dokładnie na jednym, zatłoczonym „pierścieniu” nad równikiem na wysokości około $35\,800\ \text{km}$! Zauważ też, że przy użyciu uproszczonej doby słonecznej $24\ \text{h} = 86\,400\ \text{s}$ otrzymuje się bardzo zbliżoną wartość $h \approx 35\,900\ \text{km}$.'
```

## Energia potencjalna grawitacji w polu centralnym i prędkość ucieczki

W klasie I obliczaliśmy przyrost energii potencjalnej ciężkości ze wzoru $\Delta E_{\text{p}} = m g_0 h$. Ten wzór zakłada jednak, że siła ciężkości $F_{\text{g}} = m g_0$ jest **stała** na całej drodze wznoszenia. Przybliżenie jednorodnego pola sprawdza się znakomicie dla wieżowca czy samolotu, ale zupełnie zawodzi przy wysyłaniu rakiety na wysokość tysięcy kilometrów, ponieważ tam siła grawitacji maleje jak $\frac{1}{r^2}$!

W polu centralnym wygodnie jest przyjąć **poziom zerowy energii potencjalnej w nieskończoności** ($E_{\text{p}}(\infty) = 0$), gdzie oddziaływanie między ciałami całkowicie zanika. Pomyśl teraz o znaku energii potencjalnej w skończonej odległości $r$:
- Kiedy bardzo powoli (bez zmiany energii kinetycznej) oddalamy ciało od Ziemi z odległości $r$ do nieskończoności, siła zewnętrzna równoważąca przyciąganie grawitacyjne wykonuje **dodatnią pracę**, więc energia potencjalna układu ciało–Ziemia **rośnie**.
- Skoro energia potencjalna rośnie i dopiero w nieskończoności osiąga wartość $0$, to w każdej skończonej odległości $r$ musi być **ujemna**!

```callout
kind: definicja
title: Energia potencjalna grawitacji w polu centralnym
text: |
  Energia potencjalna oddziaływania grawitacyjnego dwóch nieprzenikających się kul o sferycznie symetrycznym rozkładzie masy (lub punktów materialnych) o masach $M$ i $m$, których środki znajdują się w odległości $r \ge R_1 + R_2$, przy wyborze poziomu odniesienia $E_{\text{p}}(\infty) = 0$, wynosi:

  $$
  E_{\text{p}}(r) = -G \frac{M m}{r} \qquad [\text{J}]
  $$

  Znak minus oznacza, że układ jest **związany grawitacyjnie** – ciało znajduje się w „studni potencjału” i trzeba mu dostarczyć dodatniej energii, aby wydobyć je do nieskończoności.
```

Sprawdźmy od razu dwie arcyważne właściwości tego wzoru. Po pierwsze, jak obliczać zmianę energii potencjalnej przy oddalaniu ciała z odległości $r_1$ na większą odległość $r_2 > r_1$?

$$
\Delta E_{\text{p}} = E_{\text{p}}(r_2) - E_{\text{p}}(r_1) = \left(-G \frac{M m}{r_2}\right) - \left(-G \frac{M m}{r_1}\right) = G M m \left(\frac{1}{r_1} - \frac{1}{r_2}\right) > 0
$$

Po drugie, sprawdźmy, czy dla niewielkiej wysokości $h \ll R$ nad powierzchnią planety ten ogólny wzór naprawdę redukuje się do znajomego $m g_0 h$! Wstawmy $r_1 = R$ oraz $r_2 = R + h$ i sprowadźmy ułamki w nawiasie do wspólnego mianownika:

$$
\Delta E_{\text{p}} = G M m \left(\frac{1}{R} - \frac{1}{R + h}\right) = G M m \frac{(R + h) - R}{R (R + h)} = \frac{G M m h}{R (R + h)}
$$

Gdy $h \ll R$, w mianowniku zachodzi $R + h \approx R$, więc $R(R + h) \approx R^2$. Korzystając z $g_0 = \frac{G M}{R^2}$, dostajemy dokładnie:

$$
\Delta E_{\text{p}} \approx \frac{G M}{R^2} m h = m g_0 h
$$

Oba opisy pasują do siebie bez najmniejszego zgrzytu!

```recap
title: Ułamki algebraiczne i zasada zachowania energii mechanicznej
prompt: Otwórz kartę przed analizą energii całkowitej satelity i dwóch kolejnych przykładów rachunkowych.
tabs:
  - label: Odejmowanie ułamków i wspólny mianownik
    text: 'Różnicę odwrotności zapisujemy z jednym mianownikiem: $\frac{1}{r_1} - \frac{1}{r_2} = \frac{r_2 - r_1}{r_1 r_2}$. Uważaj na podwójny minus przy odejmowaniu ujemnych energii potencjalnych: $E_{\text{p},2} - E_{\text{p},1} = -\frac{A}{r_2} - \left(-\frac{A}{r_1}\right) = A\left(\frac{1}{r_1} - \frac{1}{r_2}\right)$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc
    linkLabel: Otwórz lekcję o nawiasach i ułamkach
  - label: Zasada zachowania energii mechanicznej
    text: 'W polu sił zachowawczych (takich jak pole grawitacyjne w próżni) całkowita energia mechaniczna $E = E_{\text{k}} + E_{\text{p}}$ jest stała podczas całego swobodnego lotu. Praca sił zewnętrznych (np. silników rakiety) zmienia ją o $W_{\text{zewn}} = E_2 - E_1$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/energia-mechaniczna-twierdzenie-o-pracy-i-tarcie
    linkLabel: Otwórz lekcję o zasadzie zachowania energii
```

### Energia całkowita na orbicie kołowej i druga prędkość kosmiczna

Policzmy całkowitą energię mechaniczną satelity krążącego po orbicie kołowej o promieniu $r$. Znamy już kwadrat jego prędkości orbitalnej: $v^2 = \frac{G M}{r}$. Zatem energia kinetyczna satelity wynosi dokładnie:

$$
E_{\text{k}} = \frac{1}{2} m v^2 = \frac{G M m}{2 r}
$$

Porównaj ją z energią potencjalną $E_{\text{p}} = -\frac{G M m}{r}$: energia kinetyczna stanowi dokładnie **połowę wartości bezwzględnej** energii potencjalnej! Po dodaniu obu energii dostajemy uderzająco prosty wzór na **całkowitą energię mechaniczną satelity na orbicie kołowej**:

$$
E = E_{\text{k}} + E_{\text{p}} = \frac{G M m}{2 r} - \frac{G M m}{r} = -\frac{G M m}{2 r}
$$

Zwróć uwagę na znak tej energii: $E < 0$! Dopóki całkowita energia ciała jest ujemna ($E < 0$), ciało nie ma wystarczającej energii, by wydostać się ze studni grawitacyjnej – krąży po zamkniętej orbicie kołowej lub eliptycznej (dla elipsy o półosi wielkiej $a$ zachodzi analogicznie $E = -\frac{G M m}{2 a} < 0$). A co trzeba zrobić, aby sonda kosmiczna o masie $m \ll M$ **całkowicie uciekła** z pola izolowanej planety (czyli dotarła do $r \to \infty$ z prędkością końcową co najmniej $v_\infty = 0$)? Jej całkowita energia mechaniczna musi być równa co najmniej **zeru** ($E \ge 0$)!

Zapiszmy zasadę zachowania energii dla startu z powierzchni planety o promieniu $R$ (przy pominięciu atmosfery i ruchu obrotowego planety) do nieskończoności z graniczną prędkością końcową $v_\infty = 0$:

$$
E_{\text{start}} = E_{\infty} \implies \frac{1}{2} m v_{\text{II}}^2 - G \frac{M m}{R} = 0 + 0
$$

Po skróceniu masy $m > 0$, pomnożeniu przez $2$ i wyciągnięciu pierwiastka otrzymujemy **drugą prędkość kosmiczną (prędkość ucieczki)**:

```callout
kind: definicja
title: Druga prędkość kosmiczna (prędkość ucieczki)
text: |
  **Druga prędkość kosmiczna $v_{\text{II}}$** to najmniejsza prędkość początkowa, jaką należy nadać ciału przy powierzchni planety o masie $M$ i promieniu $R$ (bez dalszego używania silników i bez oporów atmosfery), aby całkowicie opuściło jej pole grawitacyjne i nigdy nie zawróciło:

  $$
  v_{\text{II}} = \sqrt{\frac{2 G M}{R}} = \sqrt{2 g_0 R} = \sqrt{2}\,v_{\text{I}}
  $$

  Dla Ziemi ($v_{\text{I}} \approx 7{,}91\ \text{km/s}$) prędkość ucieczki wynosi:

  $$
  v_{\text{II}} \approx \sqrt{2} \cdot 7{,}91\ \text{km/s} \approx 11{,}2\ \text{km/s}
  $$

  Ponieważ w zasadzie zachowania energii występuje skalarna wartość prędkości $v_{\text{II}}^2$, prędkość ucieczki **nie zależy od masy statku ani od kierunku wystrzelenia** (byle tor nie przecinał samej planety!).
```

Sprawdźmy teraz oba potężne narzędzia tej lekcji w dwóch rozbudowanych przykładach maturalnych: najpierw udowodnimy algebraicznie liczby widziane w scenie Keplera (łącząc II prawo Keplera z zachowaniem energii!), a potem policzymy pracę wyniesienia satelity na wysoką orbitę oraz prędkość ucieczki z Księżyca.

```derivation
title: 'Przykład 2 – prędkość planety w peryhelium i aphelium z II prawa Keplera i zachowania energii'
intro: 'Planeta krąży wokół Słońca po wydłużonej elipsie (dokładnie takiej jak w scenie interaktywnej dla mimośrodu $e = 0{,}5$): w peryhelium zbliża się do Słońca na odległość $r_{\text{p}} = 0{,}50\ \text{j.a.}$, a w aphelium oddala się na $r_{\text{a}} = 1{,}50\ \text{j.a.}$ Przyjmujemy wartość $G M_{\text{S}} = 1{,}327 \cdot 10^{20}\ \text{m}^3/\text{s}^2$ oraz $1\ \text{j.a.} = 1{,}496 \cdot 10^{11}\ \text{m}$. a) Wyprowadź na literach wzór na prędkość planety w peryhelium $v_{\text{p}}$, łącząc zasadę zachowania momentu pędu z zasadą zachowania energii mechanicznej. b) Oblicz $v_{\text{p}}$ i $v_{\text{a}}$ w $\text{km/s}$ oraz porównaj wynik z liczbami ze sceny Keplera!'
idea: 'Z II prawa Keplera mamy $r_{\text{p}} v_{\text{p}} = r_{\text{a}} v_{\text{a}}$, skąd wyznaczamy $v_{\text{a}} = v_{\text{p}}\frac{r_{\text{p}}}{r_{\text{a}}}$. Podstawienie tego wyrażenia do zasady zachowania energii między peryhelium a aphelium pozwala po sprytnym skróceniu czynnika $(r_{\text{a}} - r_{\text{p}})$ otrzymać czysty wzór na $v_{\text{p}}$.'
parts:
  - label: 'a) Wyprowadzenie wzoru na prędkość w peryhelium'
    task: 'v_{\text{p}} = f(G, M_{\text{S}}, r_{\text{p}}, r_{\text{a}})'
    steps:
      - text: 'W peryhelium i aphelium wektor prędkości jest prostopadły do promienia wodzącego, więc z zachowania momentu pędu ($L_{\text{p}} = L_{\text{a}}$) oraz z zachowania całkowitej energii mechanicznej ($E_{\text{całk,p}} = E_{\text{całk,a}}$) dla $m \ll M_{\text{S}}$ mamy układ równań:'
        eq: '\begin{gathered} r_{\text{p}} v_{\text{p}} = r_{\text{a}} v_{\text{a}} \implies v_{\text{a}} = v_{\text{p}}\frac{r_{\text{p}}}{r_{\text{a}}} \\ \frac{1}{2} m v_{\text{p}}^2 - \frac{G M_{\text{S}} m}{r_{\text{p}}} = \frac{1}{2} m v_{\text{a}}^2 - \frac{G M_{\text{S}} m}{r_{\text{a}}} \end{gathered}'
        op: 'Dzielimy równanie energii przez $m > 0$, przenosimy człony kinetyczne na lewo, a potencjalne na prawo i podstawiamy $v_{\text{a}} = v_{\text{p}}\frac{r_{\text{p}}}{r_{\text{a}}}$'
        why: 'Masa planety $m$ całkowicie się redukuje, a w równaniu zostaje jedna niewiadoma $v_{\text{p}}$.'
      - eq: '\frac{1}{2} v_{\text{p}}^2 \left(1 - \frac{r_{\text{p}}^2}{r_{\text{a}}^2}\right) = G M_{\text{S}} \left(\frac{1}{r_{\text{p}}} - \frac{1}{r_{\text{a}}}\right)'
        op: 'Sprowadzamy wyrażenia w obu nawiasach do wspólnych mianowników i rozkładamy różnicę kwadratów $r_{\text{a}}^2 - r_{\text{p}}^2 = (r_{\text{a}} - r_{\text{p}})(r_{\text{a}} + r_{\text{p}})$'
        why: 'Rozkład różnicy kwadratów natychmiast ujawnia wspólny dodatni czynnik $(r_{\text{a}} - r_{\text{p}}) > 0$ po obu stronach równania!'
      - eq: '\frac{1}{2} v_{\text{p}}^2 \frac{(r_{\text{a}} - r_{\text{p}})(r_{\text{a}} + r_{\text{p}})}{r_{\text{a}}^2} = G M_{\text{S}} \frac{r_{\text{a}} - r_{\text{p}}}{r_{\text{p}} r_{\text{a}}}'
        op: 'Dzielimy obie strony przez niezerową różnicę $(r_{\text{a}} - r_{\text{p}}) > 0$ i mnożymy przez $r_{\text{a}}$'
        why: 'Równanie upraszcza się dramatycznie – zostaje czysta proporcja.'
      - eq: '\frac{1}{2} v_{\text{p}}^2 \frac{r_{\text{a}} + r_{\text{p}}}{r_{\text{a}}} = \frac{G M_{\text{S}}}{r_{\text{p}}}'
        op: 'Wyznaczamy $v_{\text{p}}^2$ i wyciągamy pierwiastek kwadratowy ($v_{\text{p}} > 0$)'
        why: 'Sprawdź przypadek graniczny dla okręgu ($r_{\text{p}} = r_{\text{a}} = r$): dostajemy $\sqrt{\frac{2 G M_{\text{S}} r}{r \cdot 2r}} = \sqrt{\frac{G M_{\text{S}}}{r}}$ – pełna zgodność!'
    final: 'v_{\text{p}} = \sqrt{\frac{2 G M_{\text{S}} r_{\text{a}}}{r_{\text{p}}(r_{\text{p}} + r_{\text{a}})}}'
  - label: 'b) Obliczenie prędkości w peryhelium i aphelium'
    task: 'v_{\text{p}} = \,?,\qquad v_{\text{a}} = \,?'
    steps:
      - text: 'Podstawiamy $r_{\text{p}} = 0{,}50\ \text{j.a.}$, $r_{\text{a}} = 1{,}50\ \text{j.a.}$ oraz $r_{\text{p}} + r_{\text{a}} = 2{,}00\ \text{j.a.}$:'
        eq: '\begin{gathered} \frac{2 r_{\text{a}}}{r_{\text{p}}(r_{\text{p}} + r_{\text{a}})} = \frac{2 \cdot 1{,}50\ \text{j.a.}}{0{,}50\ \text{j.a.} \cdot 2{,}00\ \text{j.a.}} \\ = \frac{3{,}00}{1{,}00\ \text{j.a.}} = \frac{3{,}00}{1{,}496 \cdot 10^{11}\ \text{m}} \end{gathered}'
        op: 'Wstawiamy $G M_{\text{S}} = 1{,}327 \cdot 10^{20}\ \text{m}^3/\text{s}^2$ pod pierwiastek i sprawdzamy jednostkę ($\sqrt{\frac{\text{m}^3/\text{s}^2}{\text{m}}} = \text{m/s}$)'
        why: 'Zauważ, że pod pierwiastkiem mamy dokładnie $3$ razy kwadrat prędkości orbitalnej Ziemi!'
      - eq: '\begin{gathered} v_{\text{p}} = \sqrt{\frac{3{,}00 \cdot 1{,}327 \cdot 10^{20}\ \text{m}^3/\text{s}^2}{1{,}496 \cdot 10^{11}\ \text{m}}} \\ = \sqrt{2{,}661 \cdot 10^9\ \text{m}^2/\text{s}^2} = \sqrt{26{,}61 \cdot 10^8}\ \text{m/s} \end{gathered}'
        op: 'Wyciągamy pierwiastek ($\sqrt{26{,}61} \approx 5{,}158$) i wyznaczamy $v_{\text{a}}$ ze związku $v_{\text{a}} = v_{\text{p}}\frac{r_{\text{p}}}{r_{\text{a}}}$'
        why: 'Skoro $r_{\text{a}} = 3 r_{\text{p}}$, prędkość w aphelium jest dokładnie trzy razy mniejsza niż w peryhelium.'
      - eq: '\begin{gathered} v_{\text{p}} \approx 5{,}16 \cdot 10^4\ \text{m/s} = 51{,}6\ \text{km/s} \\ v_{\text{a}} = v_{\text{p}} \cdot \frac{0{,}50\ \text{j.a.}}{1{,}50\ \text{j.a.}} = \frac{51{,}6\ \text{km/s}}{3} = 17{,}2\ \text{km/s} \end{gathered}'
        op: 'Zestawiamy obie prędkości'
    final: 'v_{\text{p}} \approx 51{,}6\ \text{km/s}, \qquad v_{\text{a}} \approx 17{,}2\ \text{km/s}'
result: 'Otrzymaliśmy co do dziesiątej części $\text{km/s}$ dokładnie te same liczby ($51{,}6\ \text{km/s}$ i $17{,}2\ \text{km/s}$), które widać w symulacji Keplera dla $e = 0{,}5$ i $a = 1\ \text{j.a.}$!'
```

```derivation
prediction:
  question: 'Czy do wyniesienia satelity ze spoczynku na orbitę kołową wystarczy praca równa przyrostowi energii potencjalnej?'
  choices:
    - label: 'Trzeba też nadać prędkość'
      correct: true
      feedback: 'Na orbicie $v^2=GM/r$, więc do $\Delta E_p$ dolicz $GMm/(2r)$. Możesz też od razu odjąć całkowite energie końcową i początkową.'
    - label: 'Tak, wystarczy podnieść satelitę'
      correct: false
      feedback: 'Zatrzymaj w myślach satelitę na docelowej wysokości. Bez składowej stycznej prędkości zacznie spadać w stronę planety.'
title: 'Przykład 3 – praca wyniesienia satelity na orbitę 2R i prędkość ucieczki z Księżyca'
intro: 'a) Oblicz minimalną pracę $W$, jaką muszą wykonać silniki rakiety (pomijamy opory atmosfery i ruch obrotowy Ziemi), aby wynieść satelitę o masie $m = 500\ \text{kg}$ ze spoczynku na powierzchni Ziemi na orbitę kołową o promieniu $r = 2\,R_{\text{Z}}$. Przyjmij $g_0 = 9{,}81\ \text{m/s}^2$ i $R_{\text{Z}} = 6{,}37 \cdot 10^6\ \text{m}$. b) Oblicz drugą prędkość kosmiczną (prędkość ucieczki) $v_{\text{II},\text{K}}$ z powierzchni Księżyca, znając $M_{\text{K}} = 7{,}35 \cdot 10^{22}\ \text{kg}$, $R_{\text{K}} = 1{,}74 \cdot 10^6\ \text{m}$ oraz $G = 6{,}67 \cdot 10^{-11}\ \text{N}\cdot\text{m}^2/\text{kg}^2$.'
idea: 'W podpunkcie a) praca silników równa się przyrostowi całkowitej energii mechanicznej satelity: $W = E_{\text{orb}} - E_{\text{start}}$. Pamiętaj, że rakieta musi jednocześnie zwiększyć energię potencjalną satelity ORAZ nadać mu energię kinetyczną ruchu orbitalnego! Zamiast $G M_{\text{Z}}$ podstawiamy wygodne $g_0 R_{\text{Z}}^2$.'
parts:
  - label: 'a) Praca wyniesienia satelity na orbitę o promieniu 2R'
    task: 'W = \,?'
    steps:
      - text: 'Zapisujemy początkową energię mechaniczną satelity spoczywającego na powierzchni Ziemi ($r_1 = R_{\text{Z}}, v_1 = 0$) oraz końcową energię całkowitą na orbicie kołowej o promieniu $r_2 = 2\,R_{\text{Z}}$:'
        eq: '\begin{gathered} E_1 = E_{\text{p},1} = -\frac{G M_{\text{Z}} m}{R_{\text{Z}}} \\ E_2 = E_{\text{k},2} + E_{\text{p},2} = -\frac{G M_{\text{Z}} m}{2 r_2} = -\frac{G M_{\text{Z}} m}{4 R_{\text{Z}}} \end{gathered}'
        op: 'Obliczamy potrzebną pracę jako różnicę $W = E_2 - E_1$'
        why: 'Uważaj na podwójny minus przy odejmowaniu $E_1$: odejmujemy liczbę ujemną, więc dodajemy $\frac{G M_{\text{Z}} m}{R_{\text{Z}}}$.'
      - eq: '\begin{gathered} W = E_2 - E_1 = -\frac{G M_{\text{Z}} m}{4 R_{\text{Z}}} - \left(-\frac{G M_{\text{Z}} m}{R_{\text{Z}}}\right) \\ = \frac{3}{4}\,\frac{G M_{\text{Z}} m}{R_{\text{Z}}} \end{gathered}'
        op: 'Podstawiamy związek $G M_{\text{Z}} = g_0 R_{\text{Z}}^2$ i skracamy $R_{\text{Z}}$'
        why: 'Dzięki zamianie $G M_{\text{Z}} = g_0 R_{\text{Z}}^2$ korzystamy wyłącznie z danych $m, g_0, R_{\text{Z}}$ i natychmiast widzimy jednostkę dżula ($\text{kg}\cdot(\text{m/s}^2)\cdot\text{m} = \text{N}\cdot\text{m} = \text{J}$).'
      - eq: 'W = \frac{3}{4}\,m g_0 R_{\text{Z}}'
        op: 'Podstawiamy $m = 500\ \text{kg}$, $g_0 = 9{,}81\ \text{m/s}^2$, $R_{\text{Z}} = 6{,}37 \cdot 10^6\ \text{m}$'
        why: 'Zauważ rozkład tej pracy: $\frac{1}{2} m g_0 R_{\text{Z}}$ idzie na wzrost energii potencjalnej, a dodatkowe $\frac{1}{4} m g_0 R_{\text{Z}}$ na energię kinetyczną na orbicie!'
      - eq: '\begin{gathered} W = 0{,}75 \cdot 500\ \text{kg} \cdot 9{,}81\ \text{m/s}^2 \cdot 6{,}37 \cdot 10^6\ \text{m} \\ = 375 \cdot 6{,}249 \cdot 10^7\ \text{J} \approx 2{,}343 \cdot 10^{10}\ \text{J} \end{gathered}'
        op: 'Zapisujemy wynik w gigadżulach ($1\ \text{GJ} = 10^9\ \text{J}$) z trzema cyframi znaczącymi'
    final: 'W \approx 2{,}34 \cdot 10^{10}\ \text{J} = 23{,}4\ \text{GJ}'
  - label: 'b) Prędkość ucieczki z powierzchni Księżyca'
    task: 'v_{\text{II},\text{K}} = \,?'
    steps:
      - text: 'Stosujemy wyprowadzony wzór na drugą prędkość kosmiczną dla Księżyca:'
        eq: 'v_{\text{II},\text{K}} = \sqrt{\frac{2 G M_{\text{K}}}{R_{\text{K}}}}'
        op: 'Sprawdzamy jednostkę SI ($\sqrt{\frac{\text{m}^3}{\text{kg}\cdot\text{s}^2}\cdot\frac{\text{kg}}{\text{m}}} = \sqrt{\frac{\text{m}^2}{\text{s}^2}} = \text{m/s}$) i podstawiamy dane'
        why: 'Rozdzielamy mantysy od potęg $10$, aby bezpiecznie wyciągnąć pierwiastek.'
      - eq: '\begin{gathered} v_{\text{II},\text{K}} = \sqrt{\frac{2 \cdot 6{,}67 \cdot 10^{-11} \cdot 7{,}35 \cdot 10^{22}}{1{,}74 \cdot 10^6}}\ \text{m/s} \\ = \sqrt{\frac{9{,}805 \cdot 10^{12}}{1{,}74 \cdot 10^6}}\ \text{m/s} = \sqrt{5{,}635 \cdot 10^6}\ \text{m/s} \end{gathered}'
        op: 'Wyciągamy pierwiastek ($\sqrt{5{,}635} \approx 2{,}374$ oraz $\sqrt{10^6} = 10^3$) i zamieniamy $\text{m/s}$ na $\text{km/s}$'
    final: 'v_{\text{II},\text{K}} \approx 2{,}37 \cdot 10^3\ \text{m/s} = 2{,}37\ \text{km/s}'
result: 'Prędkość ucieczki z Księżyca wynosi zaledwie $2{,}37\ \text{km/s}$ (prawie $5$ razy mniej niż z Ziemi!). Niska prędkość ucieczki wyjaśnia dwa ważne fakty: lądownik misji Apollo potrzebował stosunkowo niewielkiego silnika, by wystartować w drogę powrotną z Księżyca, a sam Księżyc nie utrzymał wokół siebie trwałej atmosfery – najszybsze cząsteczki gazów uciekły w przestrzeń kosmiczną.'
```

```scene
experiment: 'Zwiększ promień orbity dwukrotnie. Porównaj znaki i wartości energii kinetycznej oraz całkowitej. Która z nich rośnie?'
model: fizyka/energia-orbity
title: 'Dlaczego wyższa orbita kosztuje energię?'
caption: 'Energię mierzymy w jednostkach E₀ = GMm/R, gdzie R to promień planety. Suwak porównuje różne orbity kołowe. Nie odtwarza toru podczas manewru.'
height: 434
start: steps
controls:
  - { id: 'promien', label: 'Promień orbity r/R', type: 'slider', min: 1, max: 5, step: 0.1, value: 2 }
steps:
  - title: 'Niższa orbita'
    text: 'Błękitna krzywa to energia kinetyczna, żółta to potencjalna, a zielona to ich suma. Porównaj znaki i wartości.'
    state: { promien: 2 }
  - title: 'Dwa razy większy promień'
    text: 'Energia kinetyczna spada o 0,125 E₀, potencjalna rośnie o 0,25 E₀. Jaką pracę trzeba wykonać nad satelitą?'
    state: { promien: 4 }
  - title: 'Czy energia zbliża się do zera?'
    text: 'Suma jest ujemna. Zwiększając promień orbity, zbliżamy ją do zera od dołu. Wynik poprzedniego manewru to przyrost energii o 0,125 E₀.'
    state: { promien: 5 }
```

## Zadania do samodzielnej próby

Rozwiąż poniższe trzy zadania, prowadząc najpierw wszystkie obliczenia na literach i sprawdzając zgodność jednostek.

```reveal
title: 'Zadanie 1 – porównanie dwóch satelitów na orbitach kołowych'
prompt: 'Dwa identyczne satelity o jednakowej masie $m$ krążą wokół tej samej planety po orbitach kołowych o promieniach $r_1$ oraz $r_2 = 4\,r_1$. Wyznacz dokładne wartości stosunków: a) prędkości orbitalnych $\frac{v_2}{v_1}$, b) okresów obiegu $\frac{T_2}{T_1}$, c) energii kinetycznych $\frac{E_{\text{k},2}}{E_{\text{k},1}}$ oraz energii całkowitych $\frac{E_2}{E_1}$.'
hint: 'Użyj wzorów $v = \sqrt{\frac{G M}{r}}$, III prawa Keplera $\left(\frac{T_2}{T_1}\right)^2 = \left(\frac{r_2}{r_1}\right)^3$ oraz $E_{\text{k}} = \frac{G M m}{2 r}$ i $E = -\frac{G M m}{2 r}$. Zwróć uwagę na znak w stosunku energii całkowitych!'
idea: 'Dzielenie wzorów stronami dla dwóch satelitów krążących wokół tej samej planety skraca natychmiast stałe $G$, $M$ oraz masę $m$.'
parts:
  - label: 'a) Stosunek prędkości orbitalnych'
    task: '\frac{v_2}{v_1} = \,?'
    steps:
      - text: 'Dzielimy stronami wzory $v_2 = \sqrt{\frac{G M}{r_2}}$ oraz $v_1 = \sqrt{\frac{G M}{r_1}}$:'
        eq: '\frac{v_2}{v_1} = \sqrt{\frac{r_1}{r_2}}'
        op: 'Podstawiamy $r_2 = 4\,r_1$ i skracamy $r_1$'
        why: 'Wyższa orbita oznacza mniejszą prędkość orbitalną – dla $4$ razy większego promienia prędkość maleje $\sqrt{4} = 2$ razy.'
      - eq: '\frac{v_2}{v_1} = \sqrt{\frac{r_1}{4\,r_1}} = \sqrt{\frac{1}{4}} = \frac{1}{2}'
        op: 'Zapisujemy wynik'
    final: '\frac{v_2}{v_1} = \frac{1}{2} = 0{,}5'
  - label: 'b) Stosunek okresów obiegu'
    task: '\frac{T_2}{T_1} = \,?'
    steps:
      - text: 'Z III prawa Keplera dla obu satelitów tej samej planety:'
        eq: '\left(\frac{T_2}{T_1}\right)^2 = \left(\frac{r_2}{r_1}\right)^3'
        op: 'Podstawiamy $\frac{r_2}{r_1} = 4$ i wyciągamy pierwiastek kwadratowy ($T_1, T_2 > 0$)'
        why: 'Satelita na wyższej orbicie pokonuje $4$ razy dłuższy obwód z $2$ razy mniejszą prędkością, więc jego okres musi być $4 \cdot 2 = 8$ razy dłuższy!'
      - eq: '\frac{T_2}{T_1} = \sqrt{4^3} = \sqrt{64} = 8'
        op: 'Zapisujemy wynik'
    final: '\frac{T_2}{T_1} = 8'
  - label: 'c) Stosunek energii kinetycznych i całkowitych'
    task: '\frac{E_{\text{k},2}}{E_{\text{k},1}} = \,?,\qquad \frac{E_2}{E_1} = \,?'
    steps:
      - text: 'Dla identycznych mas stosunek energii kinetycznych jest równy kwadratowi stosunku prędkości (lub odwrotności stosunku promieni):'
        eq: '\frac{E_{\text{k},2}}{E_{\text{k},1}} = \left(\frac{v_2}{v_1}\right)^2 = \left(\frac{1}{2}\right)^2 = \frac{1}{4}'
        op: 'Porównujemy energie całkowite $E = -\frac{G M m}{2 r}$'
        why: 'Minusy w liczniku i mianowniku skracają się! Uwaga: choć $|E_2| < |E_1|$, to jako liczba ujemna energia całkowita $E_2$ jest WIĘKSZA od $E_1$ (bliższa zeru: na wyższej orbicie ciało jest słabiej związane z planetą).'
      - eq: '\begin{gathered} \frac{E_2}{E_1} = \frac{-\frac{G M m}{2 r_2}}{-\frac{G M m}{2 r_1}} \\ = \frac{r_1}{r_2} = \frac{1}{4} \end{gathered}'
        op: 'Zestawiamy oba stosunki'
    final: '\begin{gathered} \frac{E_{\text{k},2}}{E_{\text{k},1}} = \frac{1}{4}, \qquad \frac{E_2}{E_1} = \frac{1}{4} \\ (\text{przy czym } E_2 > E_1) \end{gathered}'
```

```reveal
title: 'Zadanie 2 – planetoida na wydłużonej orbicie eliptycznej (II i III prawo Keplera)'
prompt: 'Nowo odkryta planetoida obiega Słońce po orbicie eliptycznej z okresem $T = 8{,}0\ \text{lat}$. W punkcie najbliższym Słońcu (peryhelium) znajduje się w odległości $r_{\text{p}} = 1{,}0\ \text{j.a.}$ od Słońca (tyle co Ziemia, dla której $T_{\text{Z}} = 1{,}0\ \text{rok}$ i $a_{\text{Z}} = 1{,}0\ \text{j.a.}$). Oblicz: a) półoś wielką $a$ orbity tej planetoidy w jednostkach astronomicznych, b) odległość planetoidy od Słońca w aphelium $r_{\text{a}}$, c) stosunek prędkości planetoidy w peryhelium do jej prędkości w aphelium $\frac{v_{\text{p}}}{v_{\text{a}}}$.'
hint: 'W podpunkcie a) porównaj planetoidę z Ziemią z III prawa Keplera. W podpunkcie b) pamiętaj, że najdłuższa średnica elipsy wynosi $2 a = r_{\text{p}} + r_{\text{a}}$. W podpunkcie c) skorzystaj bezpośrednio z II prawa Keplera ($r_{\text{p}} v_{\text{p}} = r_{\text{a}} v_{\text{a}}$).'
idea: 'Porównanie z Ziemią w jednostkach naturalnych (lata i j.a.) zamienia III prawo Keplera w proste równanie $T^2 = a^3$, a geometria elipsy łączy półoś wielką $a$ z odległościami skrajnymi.'
parts:
  - label: 'a) Półoś wielka orbity z III prawa Keplera'
    task: 'a = \,?'
    steps:
      - text: 'Stosujemy III prawo Keplera dla planetoidy i Ziemi krążących wokół Słońca:'
        eq: '\frac{T^2}{a^3} = \frac{T_{\text{Z}}^2}{a_{\text{Z}}^3}'
        op: 'Wyznaczamy $a^3$ i podstawiamy $T = 8{,}0\ \text{lat}$, $T_{\text{Z}} = 1{,}0\ \text{rok}$, $a_{\text{Z}} = 1{,}0\ \text{j.a.}$'
        why: 'Jednostki czasu (lata) skracają się w stosunku $\frac{T}{T_{\text{Z}}}$, więc wynik otrzymujemy bezpośrednio w $\text{j.a.}$'
      - eq: '\begin{gathered} a^3 = a_{\text{Z}}^3 \left(\frac{T}{T_{\text{Z}}}\right)^2 \\ = (1{,}0\ \text{j.a.})^3 \cdot 8{,}0^2 = 64\ \text{j.a.}^3 \end{gathered}'
        op: 'Wyciągamy pierwiastek trzeciego stopnia ($\sqrt[3]{64} = 4{,}0$)'
    final: 'a = 4{,}0\ \text{j.a.}'
  - label: 'b) Odległość w aphelium'
    task: 'r_{\text{a}} = \,?'
    steps:
      - text: 'Półoś wielka elipsy jest średnią arytmetyczną odległości w peryhelium i aphelium ($a = \frac{r_{\text{p}} + r_{\text{a}}}{2}$):'
        eq: 'r_{\text{p}} + r_{\text{a}} = 2 a \implies r_{\text{a}} = 2 a - r_{\text{p}}'
        op: 'Podstawiamy $a = 4{,}0\ \text{j.a.}$ oraz $r_{\text{p}} = 1{,}0\ \text{j.a.}$'
        why: 'Słońce leży w jednym z ognisk elipsy, więc suma odległości peryhelium i aphelium od Słońca tworzy całą oś wielką $2 a$.'
      - eq: 'r_{\text{a}} = 2 \cdot 4{,}0\ \text{j.a.} - 1{,}0\ \text{j.a.} = 7{,}0\ \text{j.a.}'
        op: 'Zapisujemy wynik'
    final: 'r_{\text{a}} = 7{,}0\ \text{j.a.}'
  - label: 'c) Stosunek prędkości w peryhelium i aphelium'
    task: '\frac{v_{\text{p}}}{v_{\text{a}}} = \,?'
    steps:
      - text: 'Z zasady zachowania momentu pędu (II prawo Keplera) w punktach skrajnych elipsy zachodzi $r_{\text{p}} v_{\text{p}} = r_{\text{a}} v_{\text{a}}$:'
        eq: '\frac{v_{\text{p}}}{v_{\text{a}}} = \frac{r_{\text{a}}}{r_{\text{p}}}'
        op: 'Podstawiamy $r_{\text{a}} = 7{,}0\ \text{j.a.}$ oraz $r_{\text{p}} = 1{,}0\ \text{j.a.}$'
        why: 'W peryhelium i aphelium wektor prędkości jest prostopadły do promienia wodzącego ($\sin 90^\circ = 1$), więc prędkości są odwrotnie proporcjonalne do odległości od Słońca.'
      - eq: '\frac{v_{\text{p}}}{v_{\text{a}}} = \frac{7{,}0\ \text{j.a.}}{1{,}0\ \text{j.a.}} = 7{,}0'
        op: 'Zapisujemy wynik'
    final: '\frac{v_{\text{p}}}{v_{\text{a}}} = 7{,}0'
result: 'Ta planetoida przecina w peryhelium orbitę Ziemi, pędząc siedem razy szybciej niż w aphelium leżącym aż za orbitą Jowisza ($5{,}2\ \text{j.a.}$)!'
```

```reveal
title: 'Zadanie 3 – ucieczka sondy z wysokiej orbity kołowej wokół Ziemi'
prompt: 'Sonda badawcza krąży wokół Ziemi po orbicie kołowej o promieniu $r = 3\,R_{\text{Z}}$. Przyjmij pierwszą prędkość kosmiczną dla Ziemi $v_{\text{I}} = 7{,}91\ \text{km/s}$. Oblicz: a) prędkość orbitalną $v$ sondy na tej orbicie, b) minimalny nagły przyrost prędkości $\Delta v$ (w kierunku zgodnym z dotychczasowym ruchem), jaki muszą nadać sondzie jej silniki, aby całkowicie uciekła z pola grawitacyjnego Ziemi.'
hint: 'Porównaj $v = \sqrt{\frac{G M_{\text{Z}}}{3 R_{\text{Z}}}}$ z $v_{\text{I}} = \sqrt{\frac{G M_{\text{Z}}}{R_{\text{Z}}}}$. W podpunkcie b) wyznacz prędkość ucieczki z odległości $r = 3\,R_{\text{Z}}$ z warunku $E = 0$: okaże się, że na każdej orbicie kołowej $v_{\text{uc}}(r) = \sqrt{2}\,v$, więc $\Delta v = v_{\text{uc}}(r) - v$!'
idea: 'Prędkość ucieczki z dowolnej odległości $r$ jest zawsze dokładnie $\sqrt{2}$ razy większa od prędkości na orbicie kołowej o tym samym promieniu $r$.'
parts:
  - label: 'a) Prędkość orbitalna na orbicie o promieniu 3R'
    task: 'v = \,?'
    steps:
      - text: 'Wyrażamy prędkość na orbicie kołowej $r = 3\,R_{\text{Z}}$ przez pierwszą prędkość kosmiczną $v_{\text{I}} = \sqrt{\frac{G M_{\text{Z}}}{R_{\text{Z}}}}$:'
        eq: 'v = \sqrt{\frac{G M_{\text{Z}}}{3 R_{\text{Z}}}} = \frac{1}{\sqrt{3}}\sqrt{\frac{G M_{\text{Z}}}{R_{\text{Z}}}} = \frac{v_{\text{I}}}{\sqrt{3}}'
        op: 'Podstawiamy $v_{\text{I}} = 7{,}91\ \text{km/s}$ oraz $\sqrt{3} \approx 1{,}732$'
        why: 'Trzykrotnie większy promień orbity kołowej oznacza prędkość liniową mniejszą o czynnik $\sqrt{3}$.'
      - eq: 'v = \frac{7{,}91\ \text{km/s}}{1{,}732} \approx 4{,}567\ \text{km/s}'
        op: 'Zaokrąglamy do trzech cyfr znaczących'
    final: 'v \approx 4{,}57\ \text{km/s}'
  - label: 'b) Minimalny przyrost prędkości do ucieczki z orbity'
    task: '\Delta v = \,?'
    steps:
      - text: 'Z warunku ucieczki z odległości $r$ ($E = 0 \implies \frac{1}{2} m v_{\text{uc}}^2 - \frac{G M_{\text{Z}} m}{r} = 0$) wyznaczamy prędkość ucieczki z tej orbity:'
        eq: 'v_{\text{uc}}(r) = \sqrt{\frac{2 G M_{\text{Z}}}{r}} = \sqrt{2}\,v'
        op: 'Obliczamy potrzebny przyrost prędkości $\Delta v = v_{\text{uc}}(r) - v$ dla impulsu zgodnego ze zwrotem ruchu'
        why: 'Gdy przyrost prędkości $\Delta\vec{v}$ ma kierunek i zwrot dotychczasowej prędkości $\vec{v}$, szybkość końcowa jest sumą wartości $v + \Delta v$, więc silniki muszą dołożyć jedynie $(\sqrt{2} - 1) v$ – około $41{,}4\%$ obecnej prędkości orbitalnej!'
      - eq: '\begin{gathered} \Delta v = \sqrt{2}\,v - v = (\sqrt{2} - 1)\,v \\ \approx (1{,}4142 - 1) \cdot 4{,}567\ \text{km/s} \approx 1{,}892\ \text{km/s} \end{gathered}'
        op: 'Zaokrąglamy do trzech cyfr znaczących'
    final: '\Delta v \approx 1{,}89\ \text{km/s}'
```

## Sprawdź się

```quiz
title: 'Quiz podsumowujący – orbity, prawa Keplera, energia grawitacyjna i prędkości kosmiczne'
questions:
  - question: 'Dwa satelity krążą wokół Ziemi po orbitach kołowych: satelita A na wysokości $400\ \text{km}$, a satelita B na wysokości $35\,800\ \text{km}$. Które zdanie poprawnie porównuje ich prędkości liniowe ($v$) i okresy obiegu ($T$)?'
    options:
      - text: 'Satelita B ma większą prędkość liniową i dłuższy okres obiegu.'
        feedback: 'Sprawdź wzór $v = \sqrt{\frac{G M}{r}}$: promień $r$ znajduje się w mianowniku, więc na wyższej orbicie prędkość liniowa jest MNIEJSZA, a nie większa.'
      - text: 'Satelita B ma większą prędkość liniową i krótszy okres obiegu.'
        feedback: 'Na wyższej orbicie satelita leci wolniej i ma dłuższy obwód do pokonania, więc jego okres obiegu jest znacznie dłuższy.'
      - text: 'Satelita B ma mniejszą prędkość liniową i dłuższy okres obiegu.'
        correct: true
      - text: 'Oba satelity mają taką samą prędkość liniową, bo krążą wokół tej samej Ziemi.'
        feedback: 'Taka sama jest masa planety $M$, ale promienie orbit $r$ są różne, więc prędkości $v = \sqrt{\frac{G M}{r}}$ też muszą być różne.'
    explanation: 'Ponieważ $v = \sqrt{\frac{G M}{r}}$ maleje ze wzrostem $r$, a $T = 2\pi\sqrt{\frac{r^3}{G M}}$ rośnie ze wzrostem $r$, wyżej położony satelita B porusza się wolniej i okrąża Ziemię w znacznie dłuższym czasie.'
  - question: 'Z jakiej ogólnej zasady zachowania fizyki wynika bezpośrednio II prawo Keplera (prawo równych pól w równych czasach)?'
    options:
      - text: 'Z zasady zachowania momentu pędu, ponieważ siła grawitacji jest siłą centralną o zerowym momencie siły względem Słońca.'
        correct: true
      - text: 'Z zasady zachowania zwykłego pędu $\vec{p} = m\vec{v}$ planety.'
        feedback: 'Zwykły pęd planety NIE jest zachowany, ponieważ na planetę działa stale niezerowa zewnętrzna siła grawitacji ze strony Słońca (zmieniająca kierunek i wartość prędkości).'
      - text: 'Z zasady zachowania energii kinetycznej planety.'
        feedback: 'Na orbicie eliptycznej energia kinetyczna planety nie jest stała – rośnie przy zbliżaniu się do peryhelium i maleje przy oddalaniu do aphelium.'
      - text: 'Z zasady zachowania masy Słońca.'
        feedback: 'Stałość masy Słońca jest potrzebna do stałości pola, ale równość pól zakreślanych przez promień wodzący wynika ze stałości momentu pędu $\frac{\Delta S}{\Delta t} = \frac{L}{2 m}$.'
    explanation: 'Linia działania centralnej siły grawitacji przechodzi przez środek Słońca, więc jej moment siły względem Słońca wynosi $M_{\text{s}} = 0$. Stąd moment pędu planety $L$ jest stały, co daje stałą prędkość polową $\frac{\Delta S}{\Delta t} = \frac{L}{2 m}$.'
  - question: 'Kometa obiega Słońce po wydłużonej elipsie: w peryhelium znajduje się w odległości $0{,}5\ \text{j.a.}$, a w aphelium w odległości $4{,}5\ \text{j.a.}$ od Słońca. Ile razy prędkość komety w peryhelium jest większa od jej prędkości w aphelium?'
    options:
      - text: '$3$ razy.'
        feedback: 'W II prawie Keplera stosunek prędkości jest równy pierwszej potędze stosunku odległości, a nie pierwiastkowi ($\sqrt{9} = 3$).'
      - text: '$4{,}5$ razy.'
        feedback: 'Dzielimy $r_{\text{a}} = 4{,}5\ \text{j.a.}$ przez $r_{\text{p}} = 0{,}5\ \text{j.a.}$, co daje $9$, a nie $4{,}5$!'
      - text: '$81$ razy.'
        feedback: 'Odległości wchodzą do zachowania momentu pędu $r_{\text{p}} v_{\text{p}} = r_{\text{a}} v_{\text{a}}$ w pierwszej potędze, a nie w kwadracie.'
      - text: '$9$ razy.'
        correct: true
    explanation: 'Z zachowania momentu pędu $r_{\text{p}} v_{\text{p}} = r_{\text{a}} v_{\text{a}}$ otrzymujemy $\frac{v_{\text{p}}}{v_{\text{a}}} = \frac{r_{\text{a}}}{r_{\text{p}}} = \frac{4{,}5\ \text{j.a.}}{0{,}5\ \text{j.a.}} = 9$.'
  - question: 'Dlaczego energia potencjalna grawitacji w polu centralnym ma wzór $E_{\text{p}}(r) = -G\frac{M m}{r}$ ze znakiem minus?'
    options:
      - text: 'Ponieważ siła grawitacji w dużych odległościach zamienia się w siłę odpychającą.'
        feedback: 'Grawitacja jest zawsze siłą przyciągającą w każdej odległości.'
      - text: 'Ponieważ przyjęto poziom zerowy w nieskończoności ($E_{\text{p}}(\infty) = 0$), a oddalanie ciała od planety wymaga wykonania dodatniej pracy i zwiększa energię potencjalną aż do zera.'
        correct: true
      - text: 'Ponieważ masa satelity na orbicie jest liczbą ujemną.'
        feedback: 'Masa każdego ciała fizycznego jest zawsze dodatnia.'
      - text: 'Ponieważ energia kinetyczna na orbicie jest zawsze ujemna, więc energia potencjalna też musi być ujemna.'
        feedback: 'Energia kinetyczna $E_{\text{k}} = \frac{1}{2} m v^2$ jest zawsze nieujemna ($E_{\text{k}} \ge 0$).'
    explanation: 'Przyjmując $E_{\text{p}}(\infty) = 0$ i wiedząc, że oddalanie ciała wbrew przyciąganiu grawitacyjnemu zwiększa jego energię potencjalną ($\Delta E_{\text{p}} > 0$), każda skończona odległość $r$ musi odpowiadać ujemnej wartości energii potencjalnej.'
  - question: 'Pewna planeta ma taką samą masę jak Ziemia, ale dwukrotnie mniejszy promień ($R_{\text{p}} = \frac{1}{2} R_{\text{Z}}$). Jak druga prędkość kosmiczna (ucieczki) z powierzchni tej planety $v_{\text{II},\text{p}}$ ma się do ziemskiej prędkości ucieczki $v_{\text{II},\text{Z}}$?'
    options:
      - text: '$v_{\text{II},\text{p}} = \frac{1}{\sqrt{2}}\,v_{\text{II},\text{Z}}$ (jest mniejsza).'
        feedback: 'Mniejszy promień przy tej samej masie oznacza, że startujemy głębiej w studni grawitacyjnej, więc ucieczka wymaga WIĘKSZEJ prędkości.'
      - text: '$v_{\text{II},\text{p}} = 2\,v_{\text{II},\text{Z}}$.'
        feedback: 'Promień $R$ stoi w mianowniku POD pierwiastkiem we wzorze $v_{\text{II}} = \sqrt{\frac{2 G M}{R}}$, więc zmniejszenie $R$ dwukrotnie zwiększa $v_{\text{II}}$ o czynnik $\sqrt{2}$, a nie $2$.'
      - text: '$v_{\text{II},\text{p}} = \sqrt{2}\,v_{\text{II},\text{Z}}$.'
        correct: true
      - text: '$v_{\text{II},\text{p}} = v_{\text{II},\text{Z}}$, bo masa planety się nie zmieniła.'
        feedback: 'Prędkość ucieczki zależy zarówno od masy $M$, jak i od promienia $R$, z którego ciało startuje.'
    explanation: 'Ze wzoru $v_{\text{II}} = \sqrt{\frac{2 G M}{R}}$ dla $M_{\text{p}} = M_{\text{Z}}$ i $R_{\text{p}} = \frac{1}{2} R_{\text{Z}}$ dostajemy $v_{\text{II},\text{p}} = \sqrt{\frac{2 G M_{\text{Z}}}{\frac{1}{2} R_{\text{Z}}}} = \sqrt{2}\sqrt{\frac{2 G M_{\text{Z}}}{R_{\text{Z}}}} = \sqrt{2}\,v_{\text{II},\text{Z}}$.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - **Orbita kołowa i pierwsza prędkość kosmiczna:** z równości $G\frac{M m}{r^2} = \frac{m v^2}{r}$ otrzymujemy $v = \sqrt{\frac{G M}{r}}$ – prędkość orbitalna nie zależy od masy satelity i maleje wraz ze wzrostem promienia orbity. Tuż nad powierzchnią planety $v_{\text{I}} = \sqrt{\frac{G M}{R}} = \sqrt{g_0 R} \approx 7{,}91\ \text{km/s}$ (dla Ziemi).
  - **Ruch eliptyczny i II prawo Keplera:** składowa styczna siły grawitacji rozpędza planetę (lub księżyc) ku punktowi najbliższemu ciału centralnemu i hamuje przy oddalaniu. Centralność siły grawitacji daje zerowy moment siły ($M_{\text{s}} = 0 \implies L = \text{const}$), stąd $r_{\text{p}} v_{\text{p}} = r_{\text{a}} v_{\text{a}}$ oraz stała prędkość polowa $\frac{\Delta S}{\Delta t} = \frac{L}{2 m}$.
  - **III prawo Keplera:** $\frac{T^2}{a^3} = \frac{4\pi^2}{G M} = \text{const}$ (zależy wyłącznie od masy ciała centralnego $M$). Dla satelity geostacjonarnego Ziemi daje to promień orbity $r \approx 42\,200\ \text{km}$ i wysokość $h \approx 35\,800\ \text{km}$ nad równikiem.
  - **Energia w polu centralnym:** przy $E_{\text{p}}(\infty) = 0$ energia potencjalna wynosi $E_{\text{p}}(r) = -G\frac{M m}{r}$ (dla $h \ll R$ jej przyrost sprowadza się do $m g_0 h$). Na orbicie kołowej $E_{\text{k}} = \frac{G M m}{2 r}$, a całkowita energia układu związanego wynosi $E = E_{\text{k}} + E_{\text{p}} = -\frac{G M m}{2 r} < 0$.
  - **Druga prędkość kosmiczna (ucieczki):** warunek $E = 0$ daje $v_{\text{II}} = \sqrt{\frac{2 G M}{R}} = \sqrt{2}\,v_{\text{I}} \approx 11{,}2\ \text{km/s}$ dla Ziemi – niezależnie od masy statku i kierunku wystrzelenia.
```
