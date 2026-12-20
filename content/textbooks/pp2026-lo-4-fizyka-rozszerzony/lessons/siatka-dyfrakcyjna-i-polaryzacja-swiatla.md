---
title: 'Siatka dyfrakcyjna i polaryzacja światła jako dowód poprzeczności fal'
requirements: ["X.13", "X.14", "X.18.a"]
minutes: 50
status: recenzja
goals:
  - wyprowadzisz równanie siatki dyfrakcyjnej d sin θₙ = nλ, obliczysz stałą siatki, kąty ugięcia oraz maksymalny rząd i łączną liczbę prążków,
  - porównasz widmo światła białego utworzone przez siatkę dyfrakcyjną i pryzmat oraz wyznaczysz długość fali bez przybliżenia małych kątów,
  - wykażesz, dlaczego polaryzacja światła dowodzi jego poprzecznego charakteru, i zastosujesz prawo Malusa dla układów polaryzatorów,
  - opiszesz przebieg i wnioski z doświadczenia z dwoma oraz trzema filtrami polaryzacyjnymi.
keywords:
  - siatka dyfrakcyjna
  - stała siatki
  - rząd widma
  - maksymalny rząd widma
  - fala poprzeczna
  - fala podłużna
  - polaryzacja światła
  - polaryzator i analizator
  - prawo Malusa
---

## Dlaczego płyta CD rozszczepia światło odwrotnie niż pryzmat, a dwa przezroczyste filtry potrafią zatrzymać cały blask?

Weź do ręki zwykłą płytę CD lub DVD i spójrz na jej spód w świetle słonecznym – cała powierzchnia mieni się czystymi barwami widma, mimo że nie ma w niej żadnego szklanego pryzmatu. Z kolei jeśli weźmiesz dwie pary okularów polaryzacyjnych, nałożysz jedną soczewkę na drugą i obrócisz jedną z nich o $90^\circ$, obraz za nimi nagle **całkowicie zgaśnie**, choć każde szkło z osobna jest przezroczyste! A najbardziej zdumiewające następuje chwilę później: gdy pomiędzy te dwa „czarne”, skrzyżowane filtry wsuniesz **trzeci** filtr obrócony o $45^\circ$, światło znów zaczyna przechodzić!

Oba te zjawiska są koronnymi narzędziami współczesnej optyki falowej. Pierwsze z nich – **siatka dyfrakcyjna** – zamienia rozmyte prążki z doświadczenia Younga w ultraostre, jasne linie, dzięki którym spektrometry mierzą skład chemiczny odległych gwiazd. Drugie – **polaryzacja** – rozstrzyga ostatecznie fundamentalne pytanie o naturę fali świetlnej: skoro światło można spolaryzować, jego drgania muszą zachodzić **w poprzek** kierunku biegu fali!

```recap
title: Zanim zaczniesz – przypomnij sobie interferencję, fale EM i natężenie fali
prompt: Jeśli potrzebujesz odświeżyć warunek interferencji dwóch fal, budowę fali elektromagnetycznej albo związek natężenia z amplitudą, otwórz odpowiednią kartę.
tabs:
  - label: Polaryzacja światła – intuicja
    text: 'W świetle niespolaryzowanym pole elektryczne $\vec{E}$ drga we wszystkich kierunkach prostopadłych do wiązki. Polaryzator przepuszcza tylko składową wzdłuż swojej osi transmisji.'
    link: /lekcja/pp2026-lo-3-fizyka-podstawowy/polaryzacja-swiatla
    linkLabel: Otwórz lekcję o polaryzacji światła
  - label: Interferencja fal spójnych
    text: 'Dwie fale spójne o długości $\lambda$ zgodne w fazie wzmacniają się tam, gdzie różnica ich dróg spełnia warunek $\Delta r = n\lambda$ ($n = 0, 1, 2, \dots$).'
    link: /lekcja/pp2026-lo-4-fizyka-rozszerzony/dyfrakcja-interferencja-i-cienkie-warstwy
    linkLabel: Otwórz lekcję o dyfrakcji i interferencji
  - label: Fala elektromagnetyczna
    text: 'Fala elektromagnetyczna składa się ze wzajemnie prostopadłych, drgających w zgodnej fazie pól $\vec{E}$ i $\vec{B}$, prostopadłych do kierunku rozchodzenia się fali.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/prad-przemienny-transformator-i-fale-em
    linkLabel: Otwórz lekcję o falach elektromagnetycznych
  - label: Natężenie fali a kwadrat amplitudy
    text: 'Natężenie fali $I$ jest wprost proporcjonalne do kwadratu amplitudy drgań ($I \propto A^2$, a dla światła $I \propto E^2$).'
    link: /lekcja/pp2026-lo-4-fizyka-rozszerzony/fale-natezenie-fali-i-efekt-dopplera
    linkLabel: Otwórz lekcję o natężeniu fali
```

## Siatka dyfrakcyjna: precyzyjny spektrometr z tysięcy szczelin

W doświadczeniu Younga (z dwiema szczelinami) jasne prążki na ekranie są dość szerokie, a pomiędzy nimi jasność opada łagodnie jak krzywa cosinusoidalna. Trudno na takiej „rozmytej” górce odczytać kąt z dokładnością do ułamka stopnia. Wyobraź sobie teraz, że zamiast dwóch szczelin wycinamy w płytce **tysiące** bardzo wąskich, równoległych szczelin położonych w identycznej odległości $d$ jedna od drugiej. Taki przyrząd nazywamy **siatką dyfrakcyjną** (istnieją również siatki odbiciowe – dokładnie tak działają mikroskopijne ścieżki na płycie CD lub DVD!).

Dlaczego tysiące szczelin radykalnie wyostrzają obraz?
- Pod ściśle określonym kątem $\theta_n$, dla którego różnica dróg między **każdą parą sąsiednich szczelin** wynosi dokładnie $n\lambda$, fale ze **wszystkich** tysięcy szczelin docierają na ekran w idealnie zgodnej fazie. Ich amplitudy dodają się zgodnie, dając niezwykle jasny, ostry jak igła prążek!
- Wystarczy jednak zmienić kąt choćby o ułamek stopnia, aby małe przesunięcie fazy między sąsiednimi szczelinami urosło po kilkuset szczelinach do pełnej przeciwfazy ($\frac{\lambda}{2}$): fale z pierwszej połowy siatki dokładnie wygaszają fale z drugiej połowy! Między ostrymi maksimami głównymi panuje niemal całkowita ciemność.

### Stała siatki dyfrakcyjnej d i wyprowadzenie równania siatki

Charakterystycznym parametrem siatki jest **stała siatki $d$** – odległość między środkami dwóch sąsiednich szczelin (rys). Producenci podają ją zazwyczaj pośrednio jako **gęstość rys $N$**, czyli liczbę szczelin przypadającą na jednostkę długości (najczęściej na $1\ \text{mm}$):

$$
d = \frac{1}{N}
$$

Na przykład dla siatki mającej $N = 500\ \text{rys/mm}$ stała siatki wynosi:

$$
d = \frac{1\ \text{mm}}{500} = \frac{10^{-3}\ \text{m}}{500} = 2{,}0 \cdot 10^{-6}\ \text{m} = 2{,}0\ \mu\text{m} = 2000\ \text{nm}
$$

Wyprowadźmy teraz warunek powstawania ostrych maksimów głównych dla płaskiej, monochromatycznej fali o długości $\lambda$ padającej **prostopadle** na siatkę:
1. Wszystkie szczeliny otrzymują tę samą powierzchnię falową w tej samej chwili, więc stają się spójnymi źródłami fal wtórnych drgających w zgodnej fazie.
2. Rozważmy równoległe promienie ugięte pod kątem $\theta_n$ względem normalnej do siatki (zbiegające się na odległym ekranie lub w ognisku soczewki oka).
3. Poprowadźmy odcinek prostopadły do ugiętych promieni od jednej szczeliny do promienia sąsiedniej szczeliny. Powstaje **trójkąt prostokątny**, którego przeciwprostokątną jest stała siatki $d$, a kąt naprzeciwko przyprostokątnej $\Delta r$ jest równy dokładnie $\theta_n$.
4. Z definicji sinusa w tym trójkącie prostokątnym różnica dróg między sąsiednimi szczelinami wynosi:

$$
\Delta r = d \sin\theta_n
$$

5. Aby fale ze wszystkich szczelin wzmocniły się zgodnie, różnica dróg $\Delta r$ między sąsiednimi szczelinami musi być całkowitą wielokrotnością długości fali $\lambda$. Otrzymujemy **równanie siatki dyfrakcyjnej**:

```callout
kind: definicja
title: Równanie siatki dyfrakcyjnej (warunek maksimów głównych)
text: |
  Dla wiązki światła monochromatycznego o długości fali $\lambda$ padającej prostopadle na siatkę dyfrakcyjną o stałej $d$ jasne prążki (maksima główne) powstają pod kątami $\theta_n$ spełniającymi równanie:

  $$
  d \sin\theta_n = n \lambda, \qquad n \in \{0, 1, 2, \dots, n_{\max}\}
  $$

  Liczba całkowita $n$ nosi nazwę **rzędu widma** (lub rzędu ugięcia):
  - dla $n = 0$ mamy $\theta_0 = 0^\circ$ – pojedynczy **prążek zerowy** na wprost wiązki,
  - dla każdego $n \ge 1$ powstają **dwa symetryczne prążki** $n$-tego rzędu – jeden po lewej, drugi po prawej stronie prążka zerowego!
```

### Maksymalny rząd widma i łączna liczba prążków

Ile maksymalnie rzędów widma można zaobserwować za daną siatką? Ponieważ funkcja sinus kąta ostrego (dla promieni biegnących w stronę ekranu za siatką) nie może przekroczyć jedności, musi zachodzić nierówność:

$$
\sin\theta_n = \frac{n \lambda}{d} < 1 \implies n < \frac{d}{\lambda}
$$

(W zapisie szkolnym często zapisuje się warunek $\sin\theta_n \le 1$, skąd $n_{\max} = \left\lfloor \frac{d}{\lambda} \right\rfloor$, czyli część całkowita ilorazu $\frac{d}{\lambda}$. **Ważna uwaga fizyczna:** jeśli iloraz $\frac{d}{\lambda}$ wyjdzie *dokładnie* liczbą całkowitą, to dla $n = \frac{d}{\lambda}$ otrzymujemy $\sin\theta_n = 1$, czyli $\theta_n = 90^\circ$ – taki promień biegnie równolegle do powierzchni siatki i **nie trafia** na płaski ekran równoległy do siatki! Wówczas najwyższy rząd obserwowany na płaskim ekranie to $\frac{d}{\lambda} - 1$).

Ile jest **wszystkich** jasnych prążków na ekranie? Skoro dla każdego rzędu $n = 1, 2, \dots, n_{\max}$ prążek pojawia się symetrycznie po obu stronach, a w środku leży jeden prążek zerowy ($n = 0$), łączna liczba prążków wynosi:

$$
N_{\text{prążków}} = 2 n_{\max} + 1
$$

```recap
title: Narzędzie matematyczne – trygonometria bez przybliżenia małych kątów i nierówności
prompt: W zadaniach z siatką dyfrakcyjną kąty ugięcia sięgają często 20°–60°, więc przybliżenie sin θ ≈ tan θ nie działa! Przypomnij sobie przejście z tan θ na sin θ oraz rozwiązywanie nierówności dla liczb całkowitych.
tabs:
  - label: Związek sin θ i tan θ w trójkącie prostokątnym
    text: 'Jeśli prążek leży na ekranie w odległości $y$ od środka, a ekran stoi w odległości $L$ od siatki, to przyprostokątne mają długości $y$ i $L$, a przeciwprostokątna wynosi $\sqrt{y^2 + L^2}$. Zatem $\tan\theta = \frac{y}{L}$, ale dokładny sinus to $\sin\theta = \frac{y}{\sqrt{y^2 + L^2}}$!'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: Otwórz lekcję o sinusie, cosinusie i tangensie
  - label: Nierówności liniowe przy wyznaczaniu maksymalnego rzędu
    text: 'Z nierówności $\frac{n\lambda}{d} < 1$ (dla dodatnich $d, \lambda$) mnożymy obie strony przez $d$ i dzielimy przez $\lambda$, otrzymując $n < \frac{d}{\lambda}$, a następnie wybieramy największą liczbę całkowitą $n_{\max}$ spełniającą ten warunek.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Otwórz lekcję o nierównościach liniowych
```

### Widmo światła białego: siatka dyfrakcyjna kontra pryzmat

Co zobaczymy na ekranie, jeśli zamiast lasera skierujemy na siatkę dyfrakcyjną wąską wiązkę **światła białego** (mieszaniny wszystkich barw od fioletu $\lambda \approx 380\ \text{nm}$ do czerwieni $\lambda \approx 750\ \text{nm}$)?
- **W środku ($n = 0$):** ponieważ $\sin\theta_0 = 0$ dla *każdej* długości fali, wszystkie barwy nakładają się w jednym punkcie i prążek zerowy jest idealnie **biały**!
- **Po obu stronach ($n = 1, 2, \dots$):** z równania $\sin\theta_n = \frac{n\lambda}{d}$ wynika wprost, że **im dłuższa fala $\lambda$, tym większy kąt ugięcia $\theta_n$**. Dlatego w każdym rzędzie widma fiolet leży najbliżej środka, a **czerwień ugina się najsilniej** (na zewnątrz)!

```callout
kind: uwaga
title: Klasyczna pułapka maturalna – kolejność barw w pryzmacie i w siatce dyfrakcyjnej!
text: |
  - **W szklanym pryzmacie** (zjawisko dyspersji załamania): szkło ma większy współczynnik załamania dla fioletu niż dla czerwieni ($n_{\text{fiol}} > n_{\text{czer}}$), więc **fiolet załamuje się najsilniej**, a czerwień najsłabiej.
  - **Na siatce dyfrakcyjnej** (zjawisko dyfrakcji i interferencji): $\sin\theta_n = \frac{n\lambda}{d}$ i $\lambda_{\text{czer}} > \lambda_{\text{fiol}}$, więc **czerwień ugina się najsilniej**, a fiolet najsłabiej!
  Kolejność barw na siatce dyfrakcyjnej jest więc **dokładnie odwrotna** niż w pryzmacie (i ponadto siatka tworzy wiele powtarzających się rzędów widma po obu stronach białego prążka zerowego!).
```

```scene
experiment: 'Ustaw 500 rys/mm i 450 nm. Zwiększ długość fali do 500 nm. Co stało się z wiązkami czwartego rzędu, gdy kąt osiągnął 90°?'
model: fizyka/siatka-dyfrakcyjna
title: 'Które rzędy dotrą do płaskiego ekranu?'
caption: 'Światło pada prostopadle. Strzałki podają kierunki głównych maksimów po przejściu przez siatkę, bez porównywania jasności. Liczymy wiązki przecinające nieograniczony ekran równoległy do siatki.'
height: 434
start: steps
controls:
  - { id: 'fala', label: 'Długość fali', type: 'slider', min: 400, max: 700, step: 10, unit: 'nm', value: 450 }
  - { id: 'rysy', label: 'Gęstość siatki', type: 'slider', min: 500, max: 1000, step: 50, unit: 'rys/mm', value: 500 }
steps:
  - title: 'Symetria'
    text: 'Znajdź wiązkę zerową, potem porównaj kąty dla dodatnich i ujemnych rzędów.'
    state: { fala: 450, rysy: 500 }
  - title: 'Rząd graniczny'
    text: 'Dla 500 nm i 500 rys/mm czwarty rząd wymaga kąta 90°. Taka wiązka nie trafi na równoległy ekran. Ile wiązek pozostaje?'
    state: { fala: 500, rysy: 500 }
  - title: 'Dłuższa fala'
    text: 'Gęstość nadal wynosi 500 rys/mm. Porównaj kąt pierwszego rzędu dla 650 nm z wynikiem dla 500 nm z poprzedniego kroku. Potem zostaw 650 nm i zwiększ gęstość do 1000 rys/mm. Jak zmieni się kąt?'
    state: { fala: 650, rysy: 500 }
```

## Polaryzacja światła: dowód poprzeczności fal elektromagnetycznych

Zjawiska dyfrakcji i interferencji dowiodły ponad wszelką wątpliwość, że światło jest **falą**. Pozostawało jednak kluczowe pytanie: czy światło jest falą **podłużną** (jak dźwięk w powietrzu, gdzie cząsteczki drgają wzdłuż kierunku biegu fali), czy falą **poprzeczną** (jak fala na sznurze, gdzie drgania zachodzą prostopadle do kierunku biegu fali)?

Wyobraź sobie napięty sznur przeciągnięty przez wąską, pionową szparę w drewnianej desce (szczelinę między dwoma sztachetami płotu):
- Jeśli potrząsasz sznurem **pionowo**, fala poprzeczna przechodzi przez pionową szczelinę bez żadnego oporu.
- Jeśli potrząsasz sznurem **poziomo**, deska całkowicie zatrzymuje falę – za płotem sznur pozostaje nieruchomy!
- A gdyby wzdłuż sznura (albo sprężyny) biegła **fala podłużna** (zagęszczenia i rozrzedzenia wzdłuż osi sprężyny)? Taka fala ma symetrię obrotową wokół kierunku biegu – przejdzie dokładnie tak samo przez szczelinę pionową, jak i poziomą! **Fala podłużna (np. dźwięk w powietrzu) NIE ulega polaryzacji.**

Dokładnie tak samo zachowują się **filtry polaryzacyjne (polaryzatory)** wobec światła! Ponieważ obracanie dwóch filtrów polaryzacyjnych pozwala płynnie zmieniać jasność światła od maksimum aż do całkowitego wygaszenia, otrzymujemy bezpośredni, niepodważalny dowód doświadczalny: **światło jest falą poprzeczną**.

Przypomnijmy z teorii elektromagnetyzmu, co dokładnie drga w fali świetlnej: są to prostopadłe do siebie wektory pola elektrycznego $\vec{E}$ i indukcji magnetycznej $\vec{B}$, oba prostopadłe do kierunku biegu fali. Ponieważ to pole elektryczne $\vec{E}$ znacznie silniej oddziałuje z elektronami w materii i w siatkówce oka, **kierunkiem (płaszczyzną) polaryzacji** nazywamy kierunek drgań wektora $\vec{E}$.

Obejrzyj w interaktywnej scenie trójwymiarową budowę liniowo spolaryzowanej fali elektromagnetycznej.

```scene
experiment: 'Zostaw widoczną jedną składową, potem obie. Porównaj kierunki drgań pól i ich fazy z kierunkiem rozchodzenia się fali.'
model: fizyka/fala-elektromagnetyczna
title: 'Co drga w fali elektromagnetycznej?'
caption: 'Żółte strzałki to pole elektryczne, fioletowe – magnetyczne. Długości strzałek obu pól są w umownej, wspólnej skali.'
height: 460
controls:
  - { id: pokazE, label: Pole elektryczne, type: toggle, value: true }
  - { id: pokazB, label: Pole magnetyczne, type: toggle, value: true }
  - { id: zwolnij, label: Zwolnij ruch, type: toggle, value: false }
steps:
  - title: Źródło drga w jednym kierunku
    text: 'Elektrony w pręcie anteny drgają tylko w górę i w dół. To ich ruch wyznacza kierunek drgań pola, które od anteny odjeżdża.'
    camera: [-2.3, 0.7, 5.3]
    target: [-3.5, -0.3, 0]
    state: { pokazE: false, pokazB: false, nadajnik: true, czestotliwosc: 0.8, zwolnij: false }
  - title: 'Pole E drga w poprzek biegu fali'
    text: 'Pole elektryczne $\vec{E}$ (żółte) drga pionowo, a fala biegnie poziomo. Drgania są **prostopadłe** do kierunku biegu – to fala poprzeczna, jak fala na sznurze.'
    focus: pole-e
    state: { pokazE: true, pokazB: false, zwolnij: true }
  - title: 'Pole B – prostopadle do obu'
    text: 'Pole magnetyczne $\vec{B}$ (fioletowe) drga poziomo, prostopadle i do $\vec{E}$, i do kierunku biegu. Oba pola rosną i maleją w tym samym rytmie.'
    camera: [8.2, 3.0, 5.2]
    target: [0.4, -0.2, 0]
    state: { pokazE: true, pokazB: true, zwolnij: true }
  - title: Ta fala jest spolaryzowana
    text: 'W tej fali pole $\vec{E}$ drga wciąż wzdłuż jednej prostej – pionowej. Taką falę nazywamy spolaryzowaną liniowo. Światło żarówki to mieszanina ogromnej liczby takich fal, z których każda ma inny, przypadkowy kierunek drgań $\vec{E}$.'
    camera: [8.2, 3.0, 5.2]
    target: [0.4, -0.2, 0]
    state: { pokazE: true, pokazB: false, zwolnij: false }
parts:
  - id: nadajnik
    name: Antena nadawcza
    text: 'Pręt, w którym elektrony drgają w górę i w dół. Kierunek ich drgań wyznacza kierunek pola $\vec{E}$ w fali.'
  - id: pole-e
    name: 'Pole elektryczne E'
    text: 'Drga prostopadle do kierunku biegu fali. To jego kierunek nazywamy kierunkiem polaryzacji.'
  - id: pole-b
    name: 'Pole magnetyczne B'
    text: 'Drga prostopadle do pola $\vec{E}$ i do kierunku biegu fali.'
  - id: kierunek
    name: Kierunek biegu fali
    text: 'Fala oddala się od anteny. Oba pola są do tego kierunku prostopadłe.'
```

### Światło niespolaryzowane, polaryzator, analizator i prawo Malusa

Rozróżniamy dwa podstawowe stany polaryzacji:
- **Światło niespolaryzowane (naturalne):** emitowane przez Słońce, żarówkę czy płomień świecy. Miliardy atomów wysyłają fale o zupełnie przypadkowych, szybko zmieniających się kierunkach drgań wektora $\vec{E}$ we wszystkich kierunkach płaszczyzny prostopadłej do wiązki (żaden kierunek nie jest wyróżniony).
- **Światło spolaryzowane liniowo:** wektor pola elektrycznego $\vec{E}$ drga wyłącznie wzdłuż jednej, stałej prostej prostopadłej do kierunku biegu fali.

Co dzieje się z natężeniem wiązki przechodzącej kolejno przez idealne filtry polaryzacyjne (zwane **polaryzatorem** i **analizatorem**)?

```recap
title: Narzędzie matematyczne – rozkład wektora na składowe i wartości cosinusa
prompt: Prawo Malusa wynika wprost z rzutu wektora pola elektrycznego na oś transmisji analizatora. Przypomnij sobie rozkład wektora oraz dokładne wartości cosinusa kątów charakterystycznych.
tabs:
  - label: Rzut wektora na oś pod kątem φ
    text: 'Jeśli wektor o wartości $E_1$ tworzy kąt $\varphi$ z wyróżnioną osią, to jego składowa wzdłuż tej osi ma wartość $E_{\parallel} = E_1 \cos\varphi$, a składowa prostopadła $E_{\perp} = E_1 \sin\varphi$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/wektory-i-rozkladanie-na-skladowe
    linkLabel: Otwórz lekcję o rozkładaniu wektorów
  - label: Wartości cosinusa kątów 0°–90°
    text: 'Zapamiętaj kwadraty cosinusów kluczowych kątów: $\cos^2 0^\circ = 1$, $\cos^2 30^\circ = \frac{3}{4}$, $\cos^2 45^\circ = \frac{1}{2}$, $\cos^2 60^\circ = \frac{1}{4}$, $\cos^2 90^\circ = 0$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: Otwórz lekcję o trygonometrii kąta ostrego
```

1. **Przejście światła niespolaryzowanego przez idealny polaryzator:**
   Każda składowa przypadkowo zorientowanego pola $\vec{E}$ ma wzdłuż osi transmisji składową $E \cos\alpha$, a średnia wartość $\cos^2\alpha$ po wszystkich kierunkach wynosi dokładnie $\frac{1}{2}$. Dlatego **po pierwszym polaryzatorze natężenie światła niespolaryzowanego $I_0$ spada dokładnie o połowę**, a wiązka staje się liniowo spolaryzowana wzdłuż osi polaryzatora:

$$
I_1 = \frac{1}{2} I_0
$$

2. **Przejście światła spolaryzowanego liniowo przez analizator (prawo Malusa):**
   Niech na drugi filtr (analizator), którego oś transmisji tworzy kąt $\varphi$ z kierunkiem drgań wektora $\vec{E}_1$, pada światło liniowo spolaryzowane o amplitudzie $E_1$ i natężeniu $I_1$. Analizator pochłania składową prostopadłą do swojej osi, a przepuszcza wyłącznie składową równoległą:

$$
E_2 = E_1 \cos\varphi
$$

Ponieważ natężenie fali elektromagnetycznej jest proporcjonalne do **kwadratu amplitudy pola elektrycznego** ($I \propto E^2$), natężenie wiązki za analizatorem wynosi:

$$
\frac{I_2}{I_1} = \left(\frac{E_2}{E_1}\right)^2 = \cos^2\varphi \implies I_2 = I_1 \cos^2\varphi
$$

```callout
kind: definicja
title: Prawo Malusa i reguła pierwszego polaryzatora
text: |
  - Dla światła **niespolaryzowanego** o natężeniu $I_0$ padającego na idealny polaryzator natężenie za filtrem wynosi niezależnie od ustawienia osi:

  $$
  I_1 = \frac{1}{2} I_0
  $$

  - Dla światła **spolaryzowanego liniowo** o natężeniu $I_1$ padającego na idealny analizator o osi obróconej o kąt $\varphi$ względem kierunku drgań $\vec{E}$ zachodzi **prawo Malusa**:

  $$
  I_2 = I_1 \cos^2\varphi
  $$

  W szczególności: dla filtrów równoległych ($\varphi = 0^\circ$) $I_2 = I_1$, dla $\varphi = 45^\circ$ mamy $I_2 = \frac{1}{2} I_1$, a dla filtrów skrzyżowanych ($\varphi = 90^\circ$) światło zostaje całkowicie wygaszone ($I_2 = 0$).
```

Przetestuj przechodzenie światła przez jeden, dwa oraz trzy filtry (rozwiązując zagadkę ze wstępu lekcji!) w interaktywnej symulacji.

```scene
experiment: 'Ustaw skrzyżowane polaryzatory. Wstaw między nie trzeci i znajdź kąt dający największe natężenie na wyjściu.'
model: fizyka/polaryzacja-i-interferencja
title: 'Światło za jednym, dwoma i trzema filtrami'
caption: 'Wiązka biegnie od lampy w prawo. Kółka nad wiązką pokazują kierunki drgań pola $\vec{E}$ widziane wzdłuż wiązki, zielona kreska na filtrze to jego oś transmisji. Procenty odnoszą się do światła lampy. Filtry są idealne.'
height: 480
markers: false
params: { tryb: polaryzacja }
controls:
  - { id: kat, label: 'Kąt analizatora α', type: slider, min: 0, max: 180, step: 5, value: 0, unit: '°' }
  - { id: trzeci, label: Filtr środkowy, type: toggle, value: false }
  - { id: kat-srodkowy, label: 'Kąt filtru środkowego β', type: slider, min: 0, max: 180, step: 5, value: 45, unit: '°' }
steps:
  - title: Pierwszy filtr porządkuje drgania
    text: 'Światło lampy drga we wszystkich kierunkach w poprzek wiązki. Polaryzator o pionowej osi przepuszcza z każdej fali tylko składową pionową. Za nim zostaje połowa natężenia ($I_1 = \frac{1}{2} I_{\text{pad}}$) i jeden kierunek drgań.'
    focus: polaryzator
    state: { kat: 0, trzeci: false }
  - title: 'Osie równoległe: α = 0°'
    text: 'Oś analizatora też jest pionowa. Pionowe drgania trafiają dokładnie w dozwolony kierunek, więc przechodzi całe $I_1$ – na ekran dociera $50\%$ światła lampy.'
    state: { kat: 0, trzeci: false }
  - title: 'Obrót o 45°'
    text: 'Przez analizator przechodzi tylko rzut drgań na jego oś: amplituda maleje do $E \cos\alpha$, a natężenie – jak kwadrat amplitudy – do $I_1 \cos^2\alpha$. Dla $45^\circ$ to połowa $I_1$. Zauważ, że światło za analizatorem drga już wzdłuż **jego** osi.'
    state: { kat: 45, trzeci: false }
  - title: 'Filtry skrzyżowane: α = 90°'
    text: 'Pionowe drgania nie mają żadnej składowej wzdłuż poziomej osi analizatora ($\cos 90^\circ = 0$). Ekran jest ciemny, choć każdy z filtrów osobno jest przezroczysty.'
    state: { kat: 90, trzeci: false }
  - title: Trzeci filtr równolegle do pierwszego
    text: 'Między skrzyżowane filtry wsuwamy trzeci. Gdy jego oś jest pionowa ($\beta = 0^\circ$), niczego nie zmienia: światło za nim nadal drga pionowo i analizator je zatrzymuje.'
    state: { kat: 90, trzeci: true, kat-srodkowy: 0 }
  - title: 'Trzeci filtr pod kątem 45°'
    text: 'Teraz filtr środkowy przepuszcza rzut pionowych drgań na swoją skośną oś: $I_2 = I_1 \cos^2 45^\circ = \frac{1}{2} I_1$, a światło za nim drga **skośnie**. Skośne drgania mają już składową poziomą, więc analizator przepuszcza $I_3 = I_2 \cos^2 45^\circ = \frac{1}{4} I_1$. Filtr nie dodał światła – zmienił kierunek drgań.'
    state: { kat: 90, trzeci: true, kat-srodkowy: 45 }
  - title: Twoja kolej
    text: 'Zostaw filtry skrzyżowane i obracaj filtr środkowy. Przy jakim kącie $\beta$ na ekran dociera najwięcej światła? Przy jakich kątach ekran znów jest ciemny? Odczytaj to z wykresu.'
    state: { kat: 90, trzeci: true, kat-srodkowy: 20 }
parts:
  - id: lampa
    name: Lampa
    text: 'Źródło światła niespolaryzowanego: pole $\vec{E}$ drga w przypadkowych kierunkach prostopadłych do wiązki.'
  - id: polaryzator
    name: Polaryzator
    text: 'Pierwszy filtr o pionowej osi transmisji. Przepuszcza połowę natężenia światła niespolaryzowanego.'
  - id: filtr-srodkowy
    name: Filtr środkowy
    text: 'Trzeci filtr wsuwany między dwa pozostałe. Przepuszcza rzut drgań na swoją oś i nadaje światłu nowy kierunek polaryzacji.'
  - id: analizator
    name: Analizator
    text: 'Ostatni filtr. Przepuszcza natężenie $I \cos^2$ kąta między swoją osią a kierunkiem drgań padającego światła.'
  - id: ekran
    name: Ekran
    text: 'Jego jasność pokazuje, ile światła przeszło przez wszystkie filtry.'
  - id: malus
    name: Wykres natężenia
    text: 'Natężenie na ekranie w zależności od kąta, który zmieniasz. Dla dwóch filtrów to krzywa $\cos^2\alpha$.'
```

### Zastosowania polaryzacji światła w codzienności i technice

Polaryzacja nie jest wyłącznie laboratoryjną ciekawostką – korzystamy z niej każdego dnia:
- **Okulary przeciwsłoneczne z filtrem polaryzacyjnym:** kiedy światło słoneczne odbija się pod ukośnym kątem od poziomych powierzchni niemetalicznych (tafli jeziora, mokrego asfaltu, maski samochodu, śniegu), światło odbite staje się w dużej mierze **spolaryzowane poziomo**. Okulary polaryzacyjne mają **pionową** oś transmisji, dzięki czemu wycinają oślepiające odblaski, zachowując wyraźny, kontrastowy obraz otoczenia.
- **Wyświetlacze ciekłokrystaliczne (LCD):** każdy piksel ekranu monitora lub telefonu LCD leży pomiędzy dwoma skrzyżowanymi polaryzatorami. Cienka warstwa ciekłych kryształów skręca płaszczyznę polaryzacji światła o $90^\circ$ (piksel świeci), a po przyłożeniu napięcia elektrycznego kryształy ustawiają się prosto i nie skręcają polaryzacji (piksel gaśnie). Dlatego patrząc na ekran telefonu przez okulary polaryzacyjne i obracając głowę o $90^\circ$, widzimy, jak ekran ciemnieje niemal do czerni!
- **Fotografia i badanie naprężeń (elastooptyka):** fotografowie używają obrotowych filtrów polaryzacyjnych do usuwania odbić z szyb i przyciemniania błękitu nieba (rozproszone światło nieba jest częściowo spolaryzowane!). Inżynierowie z kolei umieszczają przezroczyste modele elementów konstrukcyjnych z plastiku między skrzyżowanymi polaryzatorami – miejsca największych naprężeń mechanicznych ujawniają się jako kolorowe prążki.

```callout
kind: doswiadczenie
title: 'Doświadczenie: Badanie polaryzacji światła za pomocą dwóch i trzech filtrów polaryzacyjnych'
text: |
  - **Cel doświadczenia:** wykazanie poprzecznego charakteru fali świetlnej przez obserwację zmian natężenia światła przechodzącego przez parę obracanych polaryzatorów oraz weryfikacja roli trzeciego filtru wstawionego między skrzyżowane polaryzatory.
  - **Układ pomiarowy:** źródło światła białego niespolaryzowanego (lampa LED lub rozproszone światło dzienne na białej kartce), trzy płaskie filtry polaryzacyjne (folia polaryzacyjna w oprawkach z podziałką kątową o rozdzielczości $1^\circ$ lub $5^\circ$), opcjonalnie luksomierz (czujnik natężenia światła) ustawiony na osi wiązki za filtrami.
  - **Zmienne:** zmienną niezależną jest kąt $\varphi$ między osiami transmisji polaryzatora i analizatora (oraz kąt $\beta$ trzeciego filtru), a zmienną zależną obserwowana jasność (lub wskazanie luksomierza w luksach) wiązki wychodzącej z układu.
  - **Przebieg i obserwacje:**
    1. *Jeden filtr:* obracanie pojedynczego polaryzatora przed zwykłą lampą LED **nie zmienia** jasności światła – światło lampy jest niespolaryzowane (ale patrząc przez ten sam filtr na ekran monitora LCD i obracając go o $90^\circ$, ekran gaśnie – bo światło ekranu LCD jest już spolaryzowane liniowo!).
    2. *Dwa filtry:* ustawiając dwa polaryzatory jeden za drugim i obracając drugi (analizator) od $0^\circ$ do $360^\circ$, obserwujemy dwa wyraźne maksima jasności (przy $0^\circ$ i $180^\circ$) oraz dwa niemal całkowite wygaszenia (przy $90^\circ$ i $270^\circ$), zgodnie z prawem Malusa $I_2 = I_1 \cos^2\varphi$.
    3. *Trzy filtry:* przy skrzyżowanych filtrach zewnętrznych ($\varphi = 90^\circ$, pełna ciemność) wsuwamy **pomiędzy nie** trzeci filtr obrócony o $\beta = 45^\circ$. Pole widzenia wyraźnie się **rozjaśnia** (dla idealnych filtrów przechodzi $\frac{1}{4}I_1 = 12{,}5\%\, I_0$)! Włożenie tego samego trzeciego filtru *przed* pierwszym albo *za* drugim filtrem nie daje żadnego rozjaśnienia.
  - **Wniosek i BHP:** brak ostrych źródeł laserowych zapewnia pełne bezpieczeństwo wzroku (nie należy jednak kierować układu bezpośrednio na Słońce!). Doświadczenie jednoznacznie dowodzi poprzecznego charakteru światła oraz wektorowego rzutowania pola $\vec{E}$ na oś transmisji każdego kolejnego filtru.
```

## Przykłady rozwiązane krok po kroku

Przeanalizuj trzy typowe zadania maturalne: pełną analizę siatki dyfrakcyjnej z laserem, wyznaczanie długości fali bez przybliżenia małych kątów oraz obliczenia natężenia za układem polaryzatorów.

```derivation
prediction:
  question: 'Zanim użyjesz arcusa sinusa, jak sprawdzisz, czy czwarty rząd jest możliwy?'
  choices:
    - label: 'Zaokrąglę $d/\lambda$ do najbliższej liczby całkowitej'
      spoken: 'Zaokrąglę stosunek stałej siatki do długości fali do najbliższej liczby całkowitej'
      correct: false
      feedback: 'Iloraz jest bliski 4, ale mniejszy. Zaokrąglenie w górę wymagałoby sinusa większego od jedności. Skorzystaj z ograniczenia $n\lambda\le d$.'
    - label: 'Porównam $4\lambda$ z $d$'
      spoken: 'Porównam czterokrotność długości fali ze stałą siatki'
      correct: true
      feedback: 'Dla tych danych $4\lambda=2528$ nm, a $d=2500$ nm. Iloraz przekracza 1, więc taki kierunek nie istnieje. Przy równości promień biegłby wzdłuż siatki.'
title: 'Przykład 1: Siatka dyfrakcyjna 400 rys/mm i laser helowo-neonowy 632 nm'
intro: 'Wiązka światła z lasera helowo-neonowego o długości fali $\lambda = 632\ \text{nm}$ pada prostopadle na siatkę dyfrakcyjną mającą $N = 400\ \text{rys/mm}$. Oblicz: a) stałą siatki $d$, b) kąty ugięcia $\theta_1$ i $\theta_2$ dla maksimów pierwszego i drugiego rzędu, c) maksymalny rząd widma $n_{\max}$ oraz łączną liczbę jasnych prążków możliwych do zaobserwowania za siatką.'
idea: 'Z gęstości rys wyznaczamy stałą siatki $d = \frac{1}{N}$, z równania $d\sin\theta_n = n\lambda$ obliczamy sinusy i kąty ugięcia, a z nierówności $\frac{n\lambda}{d} < 1$ wyznaczamy $n_{\max}$ oraz łączną liczbę prążków $2n_{\max} + 1$.'
parts:
  - label: 'a) Stała siatki dyfrakcyjnej d'
    task: 'd = \;?'
    steps:
      - text: 'Obliczamy odległość między sąsiednimi szczelinami jako odwrotność liczby rys na milimetr ($1\ \text{mm} = 10^{-3}\ \text{m}$):'
        eq: 'd = \frac{1}{N} = \frac{1\ \text{mm}}{400} = \frac{10^{-3}\ \text{m}}{400}'
        op: 'Wykonujemy dzielenie i zapisujemy wynik w metrach oraz mikrometrach'
        why: 'Ponieważ $1\ \mu\text{m} = 10^{-6}\ \text{m}$, otrzymany ułamek bezpośrednio daje stałą siatki w mikrometrach.'
      - eq: 'd = 2{,}50 \cdot 10^{-6}\ \text{m} = 2{,}50\ \mu\text{m}'
        op: 'Przeliczamy mikrometry na nanometry ($1\ \mu\text{m} = 1000\ \text{nm}$)'
        why: 'Zapis w nanometrach ułatwi dzielenie przez $\lambda = 632\ \text{nm}$ bez żonglowania potęgami dziesiątki.'
    final: 'd = 2{,}50 \cdot 10^{-6}\ \text{m} = 2500\ \text{nm}'
  - label: 'b) Kąty ugięcia pierwszego i drugiego rzędu (θ₁, θ₂)'
    task: '\theta_1,\ \theta_2 = \;?'
    steps:
      - text: 'Z równania siatki dyfrakcyjnej $d\sin\theta_n = n\lambda$ wyznaczamy $\sin\theta_n$ na literach:'
        eq: '\sin\theta_n = \frac{n\lambda}{d}'
        op: 'Podstawiamy $n = 1$, $\lambda = 632\ \text{nm}$ oraz $d = 2500\ \text{nm}$'
        why: 'Jednostki $\text{nm}$ w liczniku i mianowniku skracają się, dając bezwymiarowy sinus kąta.'
      - eq: '\sin\theta_1 = \frac{1 \cdot 632\ \text{nm}}{2500\ \text{nm}} = 0{,}2528'
        op: 'Odczytujemy kąt $\theta_1 = \arcsin(0{,}2528)$ i obliczamy $\sin\theta_2 = 2\sin\theta_1$'
        why: 'Zauważ: podwaja się *sinus* kąta ($\sin\theta_2 = 2\sin\theta_1$), a nie sam kąt $\theta$!'
      - eq: '\begin{gathered} \theta_1 \approx 14{,}6^\circ \\ \sin\theta_2 = \frac{2 \cdot 632\ \text{nm}}{2500\ \text{nm}} = 0{,}5056 \end{gathered}'
        op: 'Odczytujemy kąt $\theta_2 = \arcsin(0{,}5056)$ (zauważ, że $30{,}4^\circ > 2 \cdot 14{,}6^\circ = 29{,}2^\circ$!)'
    final: '\theta_1 \approx 14{,}6^\circ, \qquad \theta_2 \approx 30{,}4^\circ'
  - label: 'c) Maksymalny rząd widma i łączna liczba prążków'
    task: 'n_{\max},\ N_{\text{prążków}} = \;?'
    steps:
      - text: 'Stosujemy warunek istnienia promienia za siatką ($\sin\theta_n < 1$):'
        eq: '\frac{n\lambda}{d} < 1 \implies n < \frac{d}{\lambda}'
        op: 'Podstawiamy $d = 2500\ \text{nm}$ oraz $\lambda = 632\ \text{nm}$'
        why: 'Szukamy największej liczby całkowitej mniejszej od ilorazu $\frac{d}{\lambda}$.'
      - eq: 'n < \frac{2500\ \text{nm}}{632\ \text{nm}} \approx 3{,}956'
        op: 'Odczytujemy największą liczbę całkowitą $n_{\max} = 3$ i wstawiamy ją do wzoru $N_{\text{prążków}} = 2n_{\max} + 1$'
        why: 'Mamy $3$ prążki po lewej stronie, $3$ prążki po prawej stronie oraz $1$ prążek zerowy na środku.'
      - eq: 'N_{\text{prążków}} = 2 \cdot 3 + 1'
        op: 'Wykonujemy obliczenie i zapisujemy oba wyniki'
    final: 'n_{\max} = 3, \qquad N_{\text{prążków}} = 7'
result: 'Stała siatki wynosi $2{,}50\ \mu\text{m}$, prążki $1.$ i $2.$ rzędu leżą pod kątami ok. $14{,}6^\circ$ i $30{,}4^\circ$, maksymalny rząd widma to $n_{\max} = 3$, a na ekranie można zaobserwować łącznie $7$ jasnych prążków.'
```

```derivation
title: 'Przykład 2: Wyznaczenie długości fali światła na dużym kącie (bez przybliżenia małych kątów!)'
intro: 'Światło monochromatyczne pada prostopadle na gęstą siatkę dyfrakcyjną o gęstości $N = 1000\ \text{rys/mm}$. Na płaskim ekranie ustawionym równolegle do siatki w odległości $L = 1{,}20\ \text{m}$ zmierzono odległość prążka pierwszego rzędu od prążka zerowego: $y_1 = 0{,}90\ \text{m}$. Oblicz długość fali $\lambda$ użytego światła. Pokaż też, jak duży błąd powstałby przy bezkrytycznym użyciu przybliżenia małych kątów ($\sin\theta \approx \tan\theta$).'
task: '\lambda = \;?'
idea: 'Ponieważ $y_1 = 0{,}90\ \text{m}$ jest porównywalne z $L = 1{,}20\ \text{m}$, kąt $\theta_1$ jest duży! Wyznaczamy dokładny sinus kąta z twierdzenia Pitagorasa: $\sin\theta_1 = \frac{y_1}{\sqrt{y_1^2 + L^2}}$, a dopiero potem podstawiamy do równania $d\sin\theta_1 = 1 \cdot \lambda$.'
steps:
  - text: 'Wyznaczamy stałą siatki $d$ dla $N = 1000\ \text{rys/mm}$:'
    eq: 'd = \frac{1\ \text{mm}}{1000} = 1{,}00 \cdot 10^{-6}\ \text{m} = 1000\ \text{nm}'
    op: 'Z trójkąta prostokątnego utworzonego przez $L$, $y_1$ i drogę promienia $r = \sqrt{y_1^2 + L^2}$ wyznaczamy przeciwprostokątną $r$'
    why: 'Kąt ugięcia spełnia $\tan\theta_1 = \frac{0{,}90}{1{,}20} = 0{,}75$ ($\theta_1 \approx 36{,}9^\circ$), więc przybliżenie małych kątów jest tu niedopuszczalne!'
  - eq: '\begin{gathered} r = \sqrt{y_1^2 + L^2} = \sqrt{(0{,}90\ \text{m})^2 + (1{,}20\ \text{m})^2} \\ = \sqrt{0{,}81\ \text{m}^2 + 1{,}44\ \text{m}^2} = \sqrt{2{,}25\ \text{m}^2} = 1{,}50\ \text{m} \end{gathered}'
    op: 'Obliczamy dokładny sinus kąta $\theta_1$ ze wzoru $\sin\theta_1 = \frac{y_1}{r}$'
    why: 'Zauważ klasyczną trójkę pitagorejską $0{,}90\text{–}1{,}20\text{–}1{,}50$ (proporcja $3\text{–}4\text{–}5$)!'
  - eq: '\sin\theta_1 = \frac{y_1}{r} = \frac{0{,}90\ \text{m}}{1{,}50\ \text{m}} = 0{,}600'
    op: 'Podstawiamy $d = 1000\ \text{nm}$ oraz $\sin\theta_1 = 0{,}600$ do równania siatki dla $n = 1$: $\lambda = d\sin\theta_1$'
    why: 'Jednostką wyniku są nanometry (gdyż $\sin\theta_1$ jest bezwymiarowy).'
  - eq: '\lambda = 1000\ \text{nm} \cdot 0{,}600'
    op: 'Wykonujemy mnożenie (dla porównania: z błędnego $\tan\theta_1 = 0{,}750$ wyszłoby $750\ \text{nm}$ – błąd aż o $25\%$!)'
final: '\lambda = 600\ \text{nm} \quad (\text{światło pomarańczowo-żółte})'
result: 'Dokładna długość fali wynosi $600\ \text{nm}$. Zastosowanie przybliżenia małych kątów ($\lambda \approx d\frac{y_1}{L}$) przy kącie ok. $37^\circ$ dałoby błędny wynik $750\ \text{nm}$ (przeszacowany aż o $25\%$!).'
```

```derivation
title: 'Przykład 3: Natężenie światła niespolaryzowanego po przejściu przez dwa polaryzatory'
intro: 'Wiązka światła **niespolaryzowanego** o natężeniu $I_0 = 80\ \text{W/m}^2$ pada kolejno na dwa idealne filtry polaryzacyjne (polaryzator i analizator), których osie transmisji tworzą ze sobą kąt $\varphi = 60^\circ$. Oblicz natężenie światła $I_1$ za pierwszym filtrem, natężenie $I_2$ za drugim filtrem oraz określ, jaki procent natężenia początkowego $I_0$ dociera za układ.'
idea: 'Pamiętamy o dwuetapowej regule: pierwszy filtr polaryzuje wiązkę naturalną, zmniejszając jej natężenie dokładnie o połowę ($I_1 = \frac{1}{2} I_0$), a dopiero drugi filtr działa według prawa Malusa ($I_2 = I_1 \cos^2\varphi$).'
steps:
  - text: 'Obliczamy natężenie wiązki $I_1$ po przejściu światła niespolaryzowanego przez idealny polaryzator:'
    eq: 'I_1 = \frac{1}{2} I_0 = \frac{1}{2} \cdot 80\ \text{W/m}^2 = 40\ \text{W/m}^2'
    op: 'Stosujemy prawo Malusa dla analizatora obróconego o kąt $\varphi = 60^\circ$ względem osi polaryzatora'
    why: 'Wiązka padająca na drugi filtr jest już spolaryzowana liniowo wzdłuż osi pierwszego filtru.'
  - eq: 'I_2 = I_1 \cos^2\varphi'
    op: 'Podstawiamy $I_1 = 40\ \text{W/m}^2$ oraz $\cos 60^\circ = \frac{1}{2}$'
    why: 'Pamiętamy o podniesieniu cosinusa do kwadratu, ponieważ $I \propto E^2$.'
  - eq: '\begin{gathered} I_2 = 40\ \text{W/m}^2 \cdot \left(\frac{1}{2}\right)^2 \\ = 40\ \text{W/m}^2 \cdot \frac{1}{4} = 10\ \text{W/m}^2 \end{gathered}'
    op: 'Obliczamy ułamek procentowy $\frac{I_2}{I_0} \cdot 100\%$'
    why: 'Porównujemy natężenie końcowe z pierwotnym natężeniem światła niespolaryzowanego.'
  - eq: '\frac{I_2}{I_0} \cdot 100\% = \frac{10\ \text{W/m}^2}{80\ \text{W/m}^2} \cdot 100\%'
    op: 'Wykonujemy dzielenie i zapisujemy końcowe odpowiedzi'
final: 'I_1 = 40\ \text{W/m}^2, \qquad I_2 = 10\ \text{W/m}^2 \ (12{,}5\%\, I_0)'
result: 'Za pierwszym polaryzatorem natężenie spada do $40\ \text{W/m}^2$ ($50\%$), a za analizatorem ustawionym pod kątem $60^\circ$ do $10\ \text{W/m}^2$, co stanowi dokładnie $12{,}5\%$ natężenia pierwotnej wiązki niespolaryzowanej.'
```

## Zadania do samodzielnej próby

Rozwiąż poniższe trzy zadania samodzielnie, a następnie sprawdź swoje rozumowanie krok po kroku.

```reveal
title: 'Zadanie 1: Pułapka brzegowego rzędu widma (θ = 90°) na siatce dyfrakcyjnej'
prompt: 'Wiązka zielonego lasera o długości fali $\lambda = 500\ \text{nm}$ pada prostopadle na siatkę dyfrakcyjną o gęstości $N = 500\ \text{rys/mm}$. a) Oblicz stałą siatki $d$ oraz kąt ugięcia $\theta_2$ prążka drugiego rzędu. b) Sprawdź, ile wynosi $\sin\theta_n$ dla $n = 4$, i rozstrzygnij, jaki jest najwyższy rząd widma oraz ile łącznie jasnych prążków zobaczymy na bardzo szerokim, płaskim ekranie ustawionym równolegle do siatki.'
hint: 'Oblicz $\frac{d}{\lambda} = \frac{2000\ \text{nm}}{500\ \text{nm}} = 4$. Zastanów się, dokąd biegnie promień, dla którego $\sin\theta_4 = 1$, czyli $\theta_4 = 90^\circ$!'
idea: 'Wyznaczamy $d = 2000\ \text{nm}$, obliczamy $\theta_2$ z równania siatki, a dla $n = 4$ analizujemy sens geometryczny kąta $\theta_4 = 90^\circ$ (promień ślizga się wzdłuż samej siatki i nigdy nie trafia w ekran!).'
parts:
  - label: 'a) Stała siatki d i kąt ugięcia 2. rzędu θ₂'
    task: 'd,\ \theta_2 = \;?'
    steps:
      - text: 'Wyznaczamy stałą siatki dla $N = 500\ \text{rys/mm}$:'
        eq: 'd = \frac{1\ \text{mm}}{500} = 2{,}00 \cdot 10^{-6}\ \text{m} = 2000\ \text{nm}'
        op: 'Podstawiamy $n = 2$, $\lambda = 500\ \text{nm}$ i $d = 2000\ \text{nm}$ do równania $\sin\theta_2 = \frac{2\lambda}{d}$'
        why: 'Nanometry w liczniku i mianowniku skracają się.'
      - eq: '\sin\theta_2 = \frac{2 \cdot 500\ \text{nm}}{2000\ \text{nm}} = \frac{1000}{2000} = 0{,}500'
        op: 'Odczytujemy dokładny kąt ostry, którego sinus wynosi $0{,}500$'
    final: 'd = 2{,}00\ \mu\text{m}, \qquad \theta_2 = 30^\circ'
  - label: 'b) Analiza rzędu n = 4 oraz liczba prążków na płaskim ekranie'
    task: 'n_{\max},\ N_{\text{prążków}} = \;?'
    steps:
      - text: 'Sprawdzamy wartość sinusa dla $n = 4$:'
        eq: '\sin\theta_4 = \frac{4 \cdot 500\ \text{nm}}{2000\ \text{nm}} = 1 \implies \theta_4 = 90^\circ'
        op: 'Interpretujemy geometrycznie kąt $\theta_4 = 90^\circ$ względem płaskiego ekranu'
        why: 'Promień ugięty pod kątem $90^\circ$ biegnie równolegle do płaszczyzny siatki i równolegle do ekranu, więc nie może na niego paść! Ostatnim widocznym rzędem jest $n_{\max} = 3$.'
      - eq: 'N_{\text{prążków}} = 2 n_{\max} + 1 = 2 \cdot 3 + 1'
        op: 'Wykonujemy obliczenie i zapisujemy oba wyniki końcowe'
    final: 'n_{\max} = 3, \qquad N_{\text{prążków}} = 7'
result: 'Stała siatki to $2{,}00\ \mu\text{m}$, prążek $2.$ rzędu leży dokładnie pod kątem $30^\circ$. Ponieważ dla $n = 4$ wychodzi dokładnie $\theta_4 = 90^\circ$, ten rząd nie pada na płaski ekran – na ekranie obserwujemy maksymalnie rząd $n_{\max} = 3$, czyli łącznie $7$ jasnych prążków ($3$ z lewej, prążek zerowy i $3$ z prawej).'
```

```reveal
title: 'Zadanie 2: Wyznaczenie gęstości rys nieznanej siatki dyfrakcyjnej'
prompt: 'Na siatkę dyfrakcyjną o nieznanej gęstości rys skierowano prostopadle wiązkę lasera o długości fali $\lambda = 625\ \text{nm}$. Kąt ugięcia wiązki tworzącej maksimum drugiego rzędu zmierzono precyzyjnym goniometrem i wyniósł dokładnie $\theta_2 = 30^\circ$. Oblicz stałą siatki $d$ oraz liczbę rys przypadającą na $1\ \text{mm}$ tej siatki ($N$).'
hint: 'Wyznacz najpierw $d = \frac{2\lambda}{\sin\theta_2}$ (pamiętając, że $\sin 30^\circ = 0{,}5$), przelicz $d$ na milimetry i oblicz $N = \frac{1\ \text{mm}}{d}$.'
idea: 'Przekształcamy równanie siatki dyfrakcyjnej względem $d$, a następnie z definicji gęstości rys $N = \frac{1}{d}$ wyznaczamy liczbę szczelin na milimetr.'
steps:
  - text: 'Z równania siatki dyfrakcyjnej $d\sin\theta_2 = 2\lambda$ wyznaczamy stałą siatki $d$ na literach:'
    eq: 'd = \frac{2\lambda}{\sin\theta_2}'
    op: 'Podstawiamy $\lambda = 625\ \text{nm}$ oraz $\sin 30^\circ = 0{,}50$'
    why: 'Sinus kąta jest bezwymiarowy, więc $d$ otrzymujemy bezpośrednio w nanometrach.'
  - eq: '\begin{gathered} d = \frac{2 \cdot 625\ \text{nm}}{0{,}50} \\ = 2500\ \text{nm} = 2{,}50 \cdot 10^{-6}\ \text{m} = 2{,}50 \cdot 10^{-3}\ \text{mm} \end{gathered}'
    op: 'Obliczamy gęstość rys $N = \frac{1}{d}$ na $1\ \text{mm}$'
    why: 'Skoro jedna szczelina z przerwą zajmuje $2{,}50 \cdot 10^{-3}\ \text{mm}$, to na $1\ \text{mm}$ mieści się ich $\frac{1}{2{,}50 \cdot 10^{-3}}$.'
  - eq: 'N = \frac{1\ \text{mm}}{2{,}50 \cdot 10^{-3}\ \text{mm}} = \frac{1000}{2{,}50}\ \text{mm}^{-1}'
    op: 'Wykonujemy dzielenie'
final: 'd = 2{,}50\ \mu\text{m}, \qquad N = 400\ \text{rys/mm}'
result: 'Stała badanej siatki dyfrakcyjnej wynosi $2{,}50\ \mu\text{m}$, co odpowiada gęstości dokładnie $400\ \text{rys/mm}$.'
```

```reveal
title: 'Zadanie 3: Trzy idealne polaryzatory – obliczenie natężenia na ekranie'
prompt: 'Wiązka światła **niespolaryzowanego** o natężeniu $I_0$ pada kolejno na trzy idealne polaryzatory $P_1$, $P_2$ i $P_3$. Osie transmisji filtrów $P_1$ i $P_3$ są względem siebie prostopadłe (skrzyżowane pod kątem $90^\circ$), natomiast oś środkowego filtru $P_2$ tworzy kąt $\varphi_1 = 30^\circ$ z osią filtru $P_1$. Oblicz (jako ułamek zwykły i w procentach), jaka część pierwotnego natężenia $I_0$ wyjdzie z układu za trzecim filtrem $P_3$.'
hint: 'Obliczaj natężenie po każdym filtrze osobno! Za $P_1$ zostaje $\frac{1}{2}I_0$. Kąt między $P_1$ i $P_2$ wynosi $30^\circ$, a kąt między $P_2$ i $P_3$ wynosi $90^\circ - 30^\circ = 60^\circ$!'
idea: 'Stosujemy kolejno regułę pierwszego polaryzatora oraz dwukrotnie prawo Malusa – pamiętając, że za $P_2$ światło jest spolaryzowane wzdłuż osi $P_2$, więc na $P_3$ pada pod kątem $60^\circ$.'
steps:
  - text: 'Po przejściu światła niespolaryzowanego przez pierwszy filtr $P_1$ natężenie spada o połowę, a polaryzacja jest zgodna z osią $P_1$:'
    eq: 'I_1 = \frac{1}{2} I_0'
    op: 'Stosujemy prawo Malusa przy przejściu przez środkowy filtr $P_2$ ($\varphi_1 = 30^\circ$)'
    why: 'Wiązka padająca na $P_2$ jest spolaryzowana liniowo pod kątem $30^\circ$ do osi $P_2$, a $\cos 30^\circ = \frac{\sqrt{3}}{2}$.'
  - eq: '\begin{gathered} I_2 = I_1 \cos^2 30^\circ \\ = \frac{1}{2} I_0 \cdot \left(\frac{\sqrt{3}}{2}\right)^2 = \frac{1}{2} I_0 \cdot \frac{3}{4} = \frac{3}{8} I_0 \end{gathered}'
    op: 'Wyznaczamy kąt $\varphi_2$ między osią $P_2$ a osią $P_3$ i stosujemy ponownie prawo Malusa'
    why: 'Za filtrem $P_2$ światło drga wzdłuż osi $P_2$, która z prostopadłą do $P_1$ osią $P_3$ tworzy kąt $\varphi_2 = 90^\circ - 30^\circ = 60^\circ$ ($\cos 60^\circ = \frac{1}{2}$).'
  - eq: '\begin{gathered} I_3 = I_2 \cos^2 60^\circ \\ = \frac{3}{8} I_0 \cdot \left(\frac{1}{2}\right)^2 = \frac{3}{8} I_0 \cdot \frac{1}{4} \end{gathered}'
    op: 'Wykonujemy mnożenie i przeliczamy wynik na procenty'
final: 'I_3 = \frac{3}{32} I_0 = 0{,}09375\, I_0 \approx 9{,}4\%\, I_0'
result: 'Za układem trzech polaryzatorów wychodzi dokładnie $\frac{3}{32}$ (ok. $9{,}4\%$) pierwotnego natężenia światła niespolaryzowanego – mimo że filtry $P_1$ i $P_3$ są względem siebie skrzyżowane!'
```

## Sprawdź się

```quiz
title: 'Sprawdź się: siatka dyfrakcyjna i polaryzacja światła'
questions:
  - question: 'Światło białe pada prostopadle na siatkę dyfrakcyjną. Które stwierdzenie poprawnie opisuje powstające na ekranie widmo?'
    options:
      - text: 'Prążek zerowy jest fioletowy, a w widmie pierwszego rzędu fiolet ugina się pod większym kątem niż czerwień.'
        feedback: 'Dla $n = 0$ wszystkie barwy spełniają $\sin\theta_0 = 0$, więc prążek zerowy jest biały, a w rzędach $n \ge 1$ większy kąt ugięcia ma dłuższa fala (czerwień)!'
      - text: 'Prążek zerowy jest biały, a w widmie pierwszego rzędu fiolet ugina się silniej niż czerwień (tak samo jak w pryzmacie).'
        feedback: 'Kolejność barw na siatce jest odwrotna niż w pryzmacie: z równania $\sin\theta_n = \frac{n\lambda}{d}$ wynika, że większe $\lambda$ daje większy kąt $\theta_n$.'
      - text: 'Prążek zerowy jest biały, a w widmie każdego rzędu $n \ge 1$ światło czerwone ugina się pod większym kątem niż światło fioletowe.'
        correct: true
      - text: 'Na ekranie powstaje wyłącznie jeden biały prążek, ponieważ światło białe nie jest spójne.'
        feedback: 'Każda monochromatyczna składowa światła białego z osobna interferuje na siatce pod swoim kątem $\theta_n(\lambda)$, tworząc wyraźne tęczowe widma rzędów $n \ge 1$.'
    explanation: |
      Dla $n = 0$ wszystkie długości fal dają maksimum w punkcie $\theta_0 = 0^\circ$, tworząc biały prążek zerowy. Dla $n \ge 1$ zachodzi $\sin\theta_n = \frac{n\lambda}{d}$, więc dłuższe fale czerwone ($\lambda \approx 700\ \text{nm}$) uginają się pod większym kątem niż krótsze fale fioletowe ($\lambda \approx 400\ \text{nm}$).
  - question: 'Dlaczego zjawisko polaryzacji światła stanowi bezpośredni dowód na to, że fala świetlna jest falą poprzeczną?'
    options:
      - text: 'Ponieważ tylko fala, której drgania zachodzą prostopadle do kierunku biegu fali, ma wyróżnioną płaszczyznę drgań możliwą do wyselekcjonowania lub zablokowania przez polaryzator.'
        correct: true
      - text: 'Ponieważ fale podłużne nie przenoszą energii w próżni.'
        feedback: 'Fale mechaniczne podłużne (np. dźwięk) rzeczywiście wymagają ośrodka, ale nawet w powietrzu nie ulegają polaryzacji właśnie z powodu kierunku swoich drgań wzdłuż biegu fali.'
      - text: 'Ponieważ prędkość fal poprzecznych nie zależy od ośrodka.'
        feedback: 'Prędkość światła zależy od ośrodka ($v = c/n$) – o możliwości polaryzacji decyduje kierunek drgań względem kierunku rozchodzenia się fali.'
      - text: 'Ponieważ tylko fale poprzeczne ulegają dyfrakcji i interferencji.'
        feedback: 'Fale podłużne (np. dźwięk z dwóch głośników) także ulegają dyfrakcji i interferencji – to wyłącznie polaryzacja odróżnia falę poprzeczną od podłużnej!'
    explanation: |
      W fali podłużnej drgania odbywają się wzdłuż kierunku biegu fali (symetria wokół osi wiązki), więc żaden obrót filtru wokół osi wiązki nie może odróżnić kierunków drgań. Polaryzacja zachodzi wyłącznie dla fal poprzecznych, w których drgania ($\vec{E}$) leżą w płaszczyźnie prostopadłej do kierunku biegu fali.
  - question: 'Siatka dyfrakcyjna ma stałą $d = 2{,}00\ \mu\text{m}$ i została oświetlona prostopadle laserem o długości fali $\lambda = 600\ \text{nm}$. Ile wynosi maksymalny rząd widma $n_{\max}$ oraz łączna liczba jasnych prążków na ekranie?'
    options:
      - text: '$n_{\max} = 3$, łączna liczba prążków wynosi $3$.'
        feedback: 'Pamiętaj o obu stronach symetrii i prążku zerowym: $N_{\text{prążków}} = 2n_{\max} + 1$, a nie samo $n_{\max}$!'
      - text: '$n_{\max} = 3$, łączna liczba prążków wynosi $6$.'
        feedback: 'Nie zapominaj o jasnym prążku zerowym ($n = 0$) dokładnie pośrodku ekranu! $3 + 1 + 3 = 7$.'
      - text: '$n_{\max} = 4$, łączna liczba prążków wynosi $9$.'
        feedback: 'Dla $n = 4$ otrzymalibyśmy $\sin\theta_4 = \frac{4 \cdot 600}{2000} = 1{,}2 > 1$, co jest matematycznie niemożliwe!'
      - text: '$n_{\max} = 3$, łączna liczba prążków wynosi $7$.'
        correct: true
    explanation: |
      Z warunku $n < \frac{d}{\lambda} = \frac{2000\ \text{nm}}{600\ \text{nm}} \approx 3{,}33$ otrzymujemy $n_{\max} = 3$. Ponieważ prążki rzędów $1, 2, 3$ występują po obu stronach prążka zerowego, łącznie widzimy $2 \cdot 3 + 1 = 7$ jasnych prążków.
  - question: 'Światło **spolaryzowane liniowo** o natężeniu $I_1 = 36\ \text{W/m}^2$ pada na idealny analizator, którego oś transmisji jest obrócona o kąt $\varphi = 30^\circ$ względem płaszczyzny polaryzacji padającej wiązki. Natężenie światła za analizatorem wynosi:'
    options:
      - text: '$18\ \text{W/m}^2$'
        feedback: 'To wynik dla kąta $45^\circ$ (albo błędnie policzonego $\frac{1}{2}I_1$ jak dla światła niespolaryzowanego) – tutaj wiązka jest już spolaryzowana i $\cos^2 30^\circ = \frac{3}{4}$!'
      - text: '$27\ \text{W/m}^2$'
        correct: true
      - text: '$9{,}0\ \text{W/m}^2$'
        feedback: 'To wynik dla $\cos^2 60^\circ = \frac{1}{4}$ (lub $\sin^2 30^\circ$). We wzorze Malusa występuje $\cos^2\varphi = \cos^2 30^\circ = \frac{3}{4}$!'
      - text: '$13{,}5\ \text{W/m}^2$'
        feedback: 'Dodatkowo pomnożono przez $\frac{1}{2}$! Światło padające w treści pytania jest już spolaryzowane liniowo, więc stosujemy samo prawo Malusa bez czynnika $\frac{1}{2}$.'
    explanation: |
      Dla światła już spolaryzowanego liniowo stosujemy bezpośrednio prawo Malusa:
      $$
      I_2 = I_1 \cos^2 30^\circ = 36\ \text{W/m}^2 \cdot \left(\frac{\sqrt{3}}{2}\right)^2 = 36\ \text{W/m}^2 \cdot \frac{3}{4} = 27\ \text{W/m}^2
      $$
  - question: 'Jaką stałą siatki $d$ ma siatka dyfrakcyjna oznaczona napisem $250\ \text{rys/mm}$?'
    options:
      - text: '$250\ \mu\text{m}$'
        feedback: 'Stała siatki to **odwrotność** liczby rys na jednostkę długości ($d = 1/N$), a nie sama liczba rys w mikrometrach.'
      - text: '$0{,}40\ \mu\text{m}$'
        feedback: 'Pomyłka o rząd wielkości: $\frac{1000\ \mu\text{m}}{250} = 4{,}0\ \mu\text{m}$, a nie $0{,}40\ \mu\text{m}$.'
      - text: '$4{,}0\ \mu\text{m}$'
        correct: true
      - text: '$2{,}5\ \mu\text{m}$'
        feedback: '$2{,}5\ \mu\text{m}$ odpowiada siatce $400\ \text{rys/mm}$, natomiast dla $250\ \text{rys/mm}$ mamy $d = \frac{1000\ \mu\text{m}}{250} = 4{,}0\ \mu\text{m}$.'
    explanation: |
      Ponieważ $1\ \text{mm} = 1000\ \mu\text{m}$, stała siatki wynosi:
      $$
      d = \frac{1\ \text{mm}}{250} = \frac{1000\ \mu\text{m}}{250} = 4{,}0\ \mu\text{m} = 4{,}0 \cdot 10^{-6}\ \text{m}
      $$
```

```callout
kind: podsumowanie
title: Podsumowanie – najkrótsza ściąga z lekcji
text: |
  - **Siatka dyfrakcyjna i stała siatki:** tysiące równoległych szczelin w stałym odstępie $d = \frac{1}{N}$ (np. $500\ \text{rys/mm} \implies d = 2{,}0\ \mu\text{m}$) dają bardzo ostre i jasne maksima główne.
  - **Równanie siatki (dla padania prostopadłego):** $d\sin\theta_n = n\lambda$. Dla dużych kątów ugięcia wyznaczamy sinus dokładnie z geometrii ekranu: $\sin\theta_n = \frac{y_n}{\sqrt{y_n^2 + L^2}}$ (nie wolno zastępować sinusa tangensem!).
  - **Maksymalny rząd i liczba prążków:** z warunku $\sin\theta_n < 1$ wynika $n_{\max} < \frac{d}{\lambda}$ (największa liczba całkowita mniejsza od $\frac{d}{\lambda}$), a łączna liczba prążków na ekranie to $2n_{\max} + 1$.
  - **Widmo światła białego na siatce:** prążek zerowy jest biały, a w rzędach $n \ge 1$ światło **czerwone** ugina się silniej niż fioletowe (odwrotnie niż w szklanym pryzmacie!).
  - **Polaryzacja i poprzeczność fali:** uleganie polaryzacji dowodzi, że światło jest falą poprzeczną (drga wektor $\vec{E} \perp \vec{v}$); fale podłużne (dźwięk w powietrzu) nie ulegają polaryzacji.
  - **Prawo Malusa:** światło niespolaryzowane po pierwszym idealnym polaryzatorze traci połowę natężenia ($I_1 = \frac{1}{2}I_0$), a światło liniowo spolaryzowane za analizatorem ustawionym pod kątem $\varphi$ ma natężenie $I_2 = I_1 \cos^2\varphi$.
```
