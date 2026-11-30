---
title: "Dyfrakcja i interferencja: kiedy światło + światło daje ciemność?"
requirements: ["XI.2"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz zjawisko dyfrakcji i podasz warunek, przy którym uginanie fali na przeszkodzie lub szczelinie jest wyraźne,
  - wyjaśnisz, dlaczego nakładanie się fal świetlnych (interferencja) prowadzi zarówno do wzmocnienia, jak i do wygaszenia światła,
  - opiszesz doświadczenie Thomasa Younga oraz powstawanie barw na płycie CD/DVD, bańkach mydlanych i skrzydłach motyli,
  - przeprowadzisz bezpieczne doświadczenia badające dyfrakcję i interferencję światła i zinterpretujesz uzyskane obrazy.
keywords: [dyfrakcja, interferencja, wzmocnienie fali, wygaszenie fali, doświadczenie Younga, fale spójne, siatka dyfrakcyjna, barwa strukturalna]
---

## Jak to możliwe, że światło dodane do światła daje ciemność?

Wyobraź sobie ciemny pokój i dwa źródła światła skierowane w to samo miejsce na białym ekranie. Zdrowy rozsądek podpowiada bez wahania: jeśli do jednego promienia dodasz drugi, na ekranie musi zrobić się dwa razy jaśniej. Tymczasem w 1801 roku angielski lekarz i fizyk Thomas Young przeprowadził eksperyment, który zburzył to codzienne przekonanie.

Gdy przepuścisz wąską wiązkę światła z jednego źródła (na przykład lasera) przez **dwie bardzo bliskie, równoległe szczeliny**, na ścianie za nimi **nie** zobaczysz dwóch świecących pasków. Zobaczysz szeroki szereg naprzemiennych jasnych i **całkowicie ciemnych** prążków! Co jeszcze bardziej zaskakujące: jeśli zasłonisz jedną ze szczelin, niektóre zupełnie ciemne miejsca na ścianie nagle się rozjaśnią. Zabierasz połowę światła – i w tych miejscach robi się jaśniej!

Dołóż do tego drugą codzienną zagadkę: dlaczego bez trudu słyszysz rozmowę dobiegającą zza otwartych drzwi sąsiedniego pokoju, ale nie możesz zobaczyć mówiącej osoby bez wychylenia się za framugę? Przecież zarówno dźwięk, jak i światło są falami. Gdzie kryje się różnica?

## Dyfrakcja: dlaczego dźwięk omija framugę, a światło rzuca ostry cień?

Zacznijmy od obrazu, który znasz z natury. Wyobraź sobie równe fale na jeziorze napływające na kamienny falochron z wąską przerwą pośrodku. Kiedy fale przejdą przez przerwę, woda po drugiej stronie nie płynie wyłącznie wąskim pasem prosto przed siebie – rozchodzi się półkoliście na boki i dociera w obszar za murem, który powinien być osłonięty.

To zjawisko nazywamy **dyfrakcją** (*diffraction*), czyli uginaniem się fali na krawędziach przeszkód oraz podczas przechodzenia przez otwory i szczeliny.

Dlaczego więc dźwięk swobodnie „zagląda za róg” w pokoju, a światło biegnie przez te same drzwi prosto i rzuca ostry cień framugi? Wszystko rozstrzyga porównanie dwóch rozmiarów: **długości fali $\lambda$** (*wavelength*) oraz **rozmiaru przeszkody lub otworu $d$**.

- Fala ugina się bardzo wyraźnie, gdy rozmiar otworu lub przeszkody jest **porównywalny z długością fali lub mniejszy** ($d \approx \lambda$ albo $d < \lambda$).
- Gdy otwór jest wielokrotnie większy od długości fali ($d \gg \lambda$), ugięcie przy krawędziach jest minimalne i fala biegnie niemal po liniach prostych.

```derivation
title: 'Sprawdźmy na liczbach – dźwięk i światło przy otwartych drzwiach'
intro: 'Porównajmy długość fali dźwięku mowy w powietrzu ($v \approx 340\text{ m/s}$, $f = 340\text{ Hz}$) oraz światła zielonego ($\lambda_{\text{światło}} \approx 500\text{ nm}$) z szerokością drzwi $d \approx 0{,}9\text{ m}$.'
steps:
  - label: 'Krok 1 – Długość fali dźwięku mowy'
    eq: '\lambda_{\text{dźwięk}} = \frac{v}{f}'
    op: 'Podstawiamy prędkość dźwięku $v$ i częstotliwość $f$'
    why: 'Długość fali $\lambda$ (*wavelength*) to droga przebyta w czasie jednego okresu. Symbol $v$ pochodzi od ang. *velocity* (prędkość w $\text{m/s}$), a $f$ od *frequency* (częstotliwość w hercach, $1\text{ Hz} = 1\text{ s}^{-1}$).'
  - eq: '\lambda_{\text{dźwięk}} = \frac{340\text{ m/s}}{340\text{ Hz}}'
    op: 'Wykonujemy dzielenie i upraszczamy jednostki'
    why: 'Iloraz jednostek $\frac{\text{m/s}}{\text{s}^{-1}}$ daje dokładnie metr ($\text{m}$).'
  - eq: '\lambda_{\text{dźwięk}} = 1\text{ m}'
    note: 'Szerokość drzwi ($0{,}9\text{ m}$) jest niemal równa długości fali dźwiękowej ($d \approx \lambda_{\text{dźwięk}}$), więc dźwięk silnie ugina się na framudze.'
    op: 'Zamieniamy długość fali światła zielonego ($\lambda_{\text{światło}} \approx 500\text{ nm}$) na metry'
    why: 'Aby porównać światło z szerokością drzwi, wyrażamy obie wielkości w tej samej jednostce. Przedrostek nano oznacza $1\text{ nm} = 10^{-9}\text{ m}$.'
  - label: 'Krok 2 – Długość fali światła widzialnego'
    eq: '\lambda_{\text{światło}} \approx 5 \cdot 10^{-7}\text{ m}'
    note: 'W milimetrach jest to zaledwie $0{,}0005\text{ mm}$, podczas gdy otwór drzwi ma szerokość $900\text{ mm}$.'
    op: 'Obliczamy stosunek szerokości drzwi $d$ do długości fali światła'
    why: 'Bezwymiarowy iloraz $\frac{d}{\lambda_{\text{światło}}}$ pokazuje, ile długości fali mieści się w otworze. Gdy $d \gg \lambda$, ugięcie staje się niezauważalne.'
  - eq: '\frac{d}{\lambda_{\text{światło}}} \approx \frac{0{,}9\text{ m}}{5 \cdot 10^{-7}\text{ m}}'
    op: 'Obliczamy wartość ilorazu'
    why: 'Metry się skracają, a podzielenie przez $10^{-7}$ odpowiada pomnożeniu przez $10^7$.'
  - eq: '\frac{d}{\lambda_{\text{światło}}} \approx 1{,}8 \cdot 10^6'
result: 'Fala dźwiękowa ma długość porównywalną z szerokością drzwi ($1\text{ m}$ wobec $0{,}9\text{ m}$), więc bez trudu omija framugę. Otwór drzwi jest natomiast prawie **dwa miliony razy większy** od długości fali światła zielonego ($d \gg \lambda_{\text{światło}}$), dlatego w skali pokoju światło biegnie prosto i rzuca ostry cień.'
```

Ale zmniejsz szczelinę do ułamka milimetra – na przykład zsuwając niemal do styku dwa ołówki albo kierując wiązkę lasera na ludzki włos o grubości ok. $0{,}05\text{ mm}$ – a światło natychmiast pokaże swoją falową naturę i rozleje się na boki!

```callout
kind: definicja
title: Dyfrakcja fali (diffraction)
text: '**Dyfrakcja** to zjawisko uginania się fali na przeszkodach oraz przy przechodzeniu przez szczeliny lub otwory, dzięki któremu fala wnika w obszar cienia geometrycznego. Zjawisko to jest silne wtedy, gdy rozmiary przeszkody albo szczeliny są porównywalne z długością fali $\lambda$ lub od niej mniejsze.'
```

## Interferencja i doświadczenie Younga: gdy grzbiet spotyka dolinę

Dyfrakcja sprawia, że za każdą z dwóch wąskich szczelin w doświadczeniu Thomasa Younga (*Young's double-slit experiment*) fala świetlna rozchodzi się półkoliście na boki. Ponieważ szczeliny leżą bardzo blisko siebie, dwie rozchodzące się fale nakładają się na siebie w przestrzeni przed ekranem.

```scene
model: fizyka/polaryzacja-i-interferencja
title: 'Doświadczenie Younga: różnica dróg decyduje o jasności'
caption: 'Widok z góry. Rysunek jest schematem: szczeliny dzieli ułamek milimetra, a ekran stoi 2 m dalej. Położenia prążków na ekranie (w zakresie od −16 do 16 mm) są policzone z modelu. Punkt P przesuwasz suwakiem albo kliknięciem w ekran.'
height: 480
markers: false
params: { tryb: young }
controls:
  - { id: punkt, label: Położenie punktu P na ekranie, type: slider, min: -16, max: 16, step: 0.5, value: 0, unit: mm }
  - { id: lambda, label: 'Długość fali λ', type: slider, min: 400, max: 700, step: 10, value: 600, unit: nm }
  - { id: rozstaw, label: Odległość szczelin d, type: slider, min: 0.1, max: 0.5, step: 0.05, value: 0.2, unit: mm }
  - { id: jedna, label: Zasłoń jedną szczelinę, type: toggle, value: false }
steps:
  - title: Środek ekranu
    text: 'Z obu szczelin do środka ekranu jest tak samo daleko: $\Delta r = 0$. Grzbiety obu fal docierają tam jednocześnie i sumują się – na dole widzisz falę o dwa razy większej amplitudzie. To **jasny prążek** środkowy.'
    state: { punkt: 0, lambda: 600, rozstaw: 0.2, jedna: false }
  - title: 'Trzy milimetry wyżej: ciemno'
    text: 'Do tego punktu fala z dolnej szczeliny ma dalej o $300\text{ nm}$, czyli o pół długości fali. Jej grzbiet trafia na dolinę fali z górnej szczeliny. Wychylenia znoszą się w każdej chwili – suma jest płaska. To **ciemny prążek**.'
    state: { punkt: 3, lambda: 600, rozstaw: 0.2, jedna: false }
  - title: 'Sześć milimetrów: znów jasno'
    text: 'Tu różnica dróg wynosi $600\text{ nm} = 1 \cdot \lambda$. Druga fala spóźnia się o cały okres, więc grzbiet znów trafia na grzbiet. Jasne prążki leżą tam, gdzie $\Delta r = k\lambda$.'
    state: { punkt: 6, lambda: 600, rozstaw: 0.2, jedna: false }
  - title: Zasłaniamy jedną szczelinę
    text: 'Wróć do ciemnego miejsca i zasłoń jedną szczelinę. Dociera tam teraz tylko jedna fala i nie ma jej co wygasić – w ciemnym dotąd punkcie robi się **jaśniej**, choć światła jest mniej. Prążki znikają.'
    state: { punkt: 3, lambda: 600, rozstaw: 0.2, jedna: true }
  - title: Krótsza fala, gęstsze prążki
    text: 'Światło niebieskie ma krótszą falę, więc różnica dróg równa $\lambda$ pojawia się bliżej środka ekranu. Prążki zagęszczają się: ich odstęp jest proporcjonalny do $\lambda$.'
    state: { punkt: 0, lambda: 450, rozstaw: 0.2, jedna: false }
  - title: Szczeliny dalej od siebie
    text: 'Gdy szczeliny są dwa razy dalej od siebie, różnica dróg rośnie dwa razy szybciej przy przesuwaniu punktu P. Prążki leżą dwa razy gęściej.'
    state: { punkt: 0, lambda: 600, rozstaw: 0.4, jedna: false }
  - title: Twoja kolej
    text: 'Ustaw światło czerwone ($700\text{ nm}$) i szczeliny odległe o $0{,}1\text{ mm}$. Znajdź punkt P, w którym $\Delta r = 0{,}5\lambda$. Ile milimetrów od środka leży pierwszy ciemny prążek?'
    state: { punkt: 0, lambda: 700, rozstaw: 0.1, jedna: false }
parts:
  - id: zrodlo-swiatla
    name: Laser
    text: 'Jedno źródło światła o jednej długości fali. Dzięki temu fale wychodzące z obu szczelin są spójne.'
  - id: szczeliny
    name: Dwie szczeliny
    text: 'Każda szczelina ugina światło i staje się źródłem fali rozchodzącej się na boki. Obie fale nakładają się przed ekranem.'
  - id: punkt-p
    name: 'Drogi do punktu P'
    text: 'Odcinki $r_1$ i $r_2$ od szczelin do punktu ekranu. Liczy się ich różnica $\Delta r$.'
  - id: prazki
    name: Ekran z prążkami
    text: 'Jasne i ciemne prążki. Szara krzywa obok pokazuje natężenie światła w każdym miejscu ekranu.'
  - id: roznica-drog
    name: Różnica dróg
    text: 'Różnica dróg w nanometrach i w długościach fali. Całkowita liczba $\lambda$ daje wzmocnienie, połówkowa – wygaszenie.'
  - id: fale
    name: Dodawanie fal
    text: 'Wychylenia dwóch fal docierających do punktu P i ich suma. Przesunięcie drugiej fali wynika z różnicy dróg.'
```

Co dzieje się w każdym punkcie ekranu, do którego docierają jednocześnie dwie fale? Zgodnie z **zasadą superpozycji** (*superposition principle*) w każdej chwili ich wychylenia – w przypadku światła wektory pola elektrycznego $\vec{E}_1$ i $\vec{E}_2$ – po prostu się dodają. I tutaj dzieje się magia, której nie potrafią kulki bilardowe, lecz potrafią fale:

```text
WZMOCNIENIE (fale w zgodnej fazie):       WYGASZENIE (fale w przeciwfazie):
fala 1:  /\  /\  /\                       fala 1:  /\  /\  /\
        /  \/  \/  \                              /  \/  \/  \
fala 2:  /\  /\  /\                       fala 2: \  /\  /\  /
        /  \/  \/  \                               \/  \/  \/
----------------------------------        ----------------------------------
SUMA:   /  \/  \/  \ (2x wieksza!)        SUMA:   ------------ (ZERO = CIEMNO!)
```

- **Wzmocnienie (interferencja konstruktywna, *constructive interference*)**: w danym punkcie ekranu grzbiet pierwszej fali spotyka grzbiet drugiej fali (a chwilę później dolina spotyka dolinę). Mówimy, że fale docierają w **zgodnej fazie** (*in phase*). Amplitudy się dodają i powstaje **jasny prążek**. Dzieje się tak wtedy, gdy różnica dróg $\Delta r = \lvert r_2 - r_1 \rvert$ przebytych przez fale z obu szczelin do tego punktu jest całkowitą wielokrotnością długości fali:
  $$
  \Delta r = k \cdot \lambda \qquad (k = 0, 1, 2, 3, \dots)
  $$
- **Wygaszenie (interferencja destruktywna, *destructive interference*)**: w innym punkcie ekranu jedna z fal miała do przebycia drogę dłuższą o pół długości fali (albo o $1{,}5\lambda$, $2{,}5\lambda$ itd.). Wtedy grzbiet pierwszej fali zawsze trafia dokładnie na dolinę drugiej (fale są w **przeciwfazie**, *out of phase*). W każdej chwili $+E$ znosi się z $-E$, dając równe zero – powstaje **ciemny prążek**! Warunek wygaszenia ma postać:
  $$
  \Delta r = \left(k + \frac{1}{2}\right) \cdot \lambda \qquad (k = 0, 1, 2, \dots)
  $$

### Głębokie „dlaczego?”: dokąd znika energia w ciemnych prążkach?

W tym miejscu pojawia się niezwykle ważne pytanie: skoro światło niesie energię, a w ciemnych prążkach dwie fale znoszą się do zera, czy energia świetlna wyparowała i złamaliśmy zasadę zachowania energii?

W żadnym razie! Energia w interferencji **nie ginie, lecz zostaje przeniesiona (redystrybuowana)** z miejsc ciemnych do miejsc jasnych. Natężenie światła $I$ (ilość przenoszonej energii) jest proporcjonalne do **kwadratu** amplitudy pola elektrycznego ($I \propto E^2$). W miejscu wzmocnienia dwie jednakowe fale dają dwukrotnie większą amplitudę ($2E$), ale aż **czterokrotnie** większe natężenie światła ($4I_1$)! W miejscach ciemnych natężenie spada do $0$, a w jasnych rośnie do $4I_1$ – średnia wartość z $0$ i $4I_1$ to dokładnie $2I_1$, czyli dokładnie suma energii z obu szczelin!

### Dlaczego dwie zwykłe latarki nie tworzą prążków na ścianie?

Aby jasne i ciemne prążki stały w jednym miejscu na ekranie, nakładające się fale muszą być **spójne** (*coherent waves*) – muszą mieć tę samą częstotliwość (długość fali) oraz stałą w czasie różnicę faz. W dwóch osobnych latarkach czy żarówkach miliardy atomów wysyłają przypadkowe impulsy światła, których fazy przeskakują chaotycznie miliardy razy na sekundę. Prążki przesuwałyby się tak szybko, że oko widziałoby wyłącznie równomierne rozświetlenie. Thomas Young poradził sobie z tym genialnie: przepuścił światło z **jednego** źródła najpierw przez jedną wąską szczelinę, a dopiero potem przez dwie kolejne – dzięki temu obie fale startowały idealnie w tym samym rytmie!

```callout
kind: definicja
title: Interferencja światła i fale spójne
text: '**Interferencja** (*interference*) to zjawisko nakładania się dwóch lub więcej fal spójnych, prowadzące do trwałego wzmocnienia (jasne prążki) w jednych miejscach przestrzeni oraz wygaszenia (ciemne prążki) w innych. **Fale spójne** (*coherent waves*) mają tę samą częstotliwość i stałą w czasie różnicę faz.'
```

Zestawmy najważniejsze polskie i angielskie pojęcia wraz z symbolami wykorzystywanymi w opisie dyfrakcji i interferencji:

| Pojęcie po polsku | Odpowiednik angielski | Symbol i jego źródło (jednostka SI) |
|---|---|---|
| długość fali | *wavelength* | $\lambda$ (grecka litera lambda; metr $\text{m}$, często $\text{nm}$) |
| różnica dróg fal | *path difference* | $\Delta r$ ($\Delta$ oznacza różnicę; metr $\text{m}$) |
| dyfrakcja | *diffraction* | uginanie fali przy przeszkodzie / szczelinie |
| interferencja konstruktywna (wzmocnienie) | *constructive interference* | $\Delta r = k\lambda$ (grzbiet + grzbiet) |
| interferencja destruktywna (wygaszenie) | *destructive interference* | $\Delta r = (k + \frac{1}{2})\lambda$ (grzbiet + dolina) |
| rząd prążka (widma) | *order of diffraction / interference* | $k$ lub $n$ (liczba całkowita $0, 1, 2, \dots$) |
| stała siatki dyfrakcyjnej | *grating spacing / constant* | $d$ (ang. *distance* – odstęp między rysami; metr $\text{m}$, często $\mu\text{m}$) |
| kąt ugięcia | *diffraction angle* | $\alpha_k$ (stopnie $^\circ$ lub radiany) |
| natężenie światła | *light intensity* | $I$ (ang. *intensity*; $\text{W/m}^2$, $I \propto E^2$) |
| fale spójne | *coherent waves* | stała różnica faz i jednakowa częstotliwość |

## Laboratorium: badamy dyfrakcję i interferencję na własne oczy

Wszystkie opisane zjawiska możesz bezpiecznie zbadać w małej grupie w pracowni fizycznej (lub z użyciem przedmiotów codziennego użytku). Przejdź kolejne etapy eksperymentów i zanotuj swoje obserwacje.

```steps
title: 'Cztery doświadczenia pokazujące falową naturę światła'
steps:
  - title: 'Doświadczenie 1: Szczelina między dwoma ołówkami (lub palcami)'
    text: 'Złóż dwa jednakowe ołówki równolegle bardzo blisko siebie (albo złącz prawie do styku palec wskazujący i środkowy) i spójrz przez powstałą cieniutką szparę na jasne okno lub lampę LED z matowym kloszem. Tuż przed całkowitym zamknięciem szpary zobaczysz w niej kilka delikatnych, ciemnych prążków równoległych do krawędzi – to efekt dyfrakcji i interferencji światła uginającego się w wąskiej szczelinie.'
  - title: 'Doświadczenie 2: Płyta CD i DVD jako siatka dyfrakcyjna'
    text: 'Oświetl czystą powierzchnię zapisu płyty CD białym światłem z latarki smartfona, a następnie porównaj ten obraz z płytą DVD. Na obu płytach zobaczysz jaskrawe tęczowe pasma, ale na DVD barwy są wyraźnie szerzej rozciągnięte! Dzieje się tak, ponieważ ścieżki na DVD leżą znacznie gęściej ($d_{\text{DVD}} \approx 0{,}74\text{ }\mu\text{m}$) niż na CD ($d_{\text{CD}} \approx 1{,}6\text{ }\mu\text{m}$).'
  - title: 'Doświadczenie 3: Pojedynczy włos w wiązce lasera'
    text: 'Rozepnij pojedynczy włos na tekturowej ramce i ustaw go pionowo w poprzek wiązki szkolnego lasera skierowanego na odległą matową ścianę. Zamiast jednego cienkiego cienia włosa zobaczysz szeroki, poziomy pas złożony z jasnych i ciemnych prążków! Światło ugięło się na krawędziach włosa, a prążki wyglądają tak samo jak za pojedynczą szczeliną o szerokości włosa (to tzw. zasada Babineta).'
  - title: 'Doświadczenie 4: Bańka mydlana przed pęknięciem'
    text: 'Wytwórz dużą bańkę mydlaną w jasnym pomieszczeniu i obserwuj jej ściankę przez kilkanaście sekund. Zobaczysz wędrujące barwne pasy (zieleniejące, różowe, złote), a na samej górze bańki – tuż przed pęknięciem – pojawi się niemal niewidzialna, ciemna plama. Tam błonka ścieńczyła się do ułamka długości fali światła i fale odbite od obu jej stron wygaszają się (przy odbiciu od zewnętrznej granicy powietrze–woda faza fali odwraca się o pół okresu, więc dla niemal zerowej grubości błonki obie fale dokładnie się znoszą!).'
done: 'Obserwacje gotowe – czas je wyjaśnić!'
```

```callout
kind: uwaga
title: 'Bezpieczeństwo w pracowni optycznej'
text: 'Podczas doświadczeń ze szkolnym wskaźnikiem laserowym **nigdy** nie kieruj wiązki w stronę oczu ani lustrzanych powierzchni na wysokości wzroku. Płytę CD lub DVD ustaw na statywie albo podkładce tak, by odbite i ugięte wiązki padały na matową ścianę albo ekran poniżej linii wzroku obserwatorów.'
```

## Płyta CD, bańki mydlane i tajemnica motyla Morpho

Zastanówmy się głębiej nad mechanizmem trzech spektakularnych efektów falowych, które spotykasz w technice i przyrodzie.

### 1. Siatka dyfrakcyjna i płyta CD

**Siatka dyfrakcyjna** (*diffraction grating*) to płytka pokryta tysiącami równo oddalonych, mikroskopijnych rys albo szczelin. Odległość między sąsiednimi rysami nazywamy **stałą siatki $d$**. Właśnie tak zbudowana jest powierzchnia płyty CD – jej spiralna ścieżka danych tworzy siatkę odbiciową o stałej $d = 1{,}6\text{ }\mu\text{m}$ (czyli $625\text{ rys/mm}$).

Gdy na siatkę pada światło monochromatyczne (jednej długości fali $\lambda$), fale ugięte na kolejnych rysach wzmacniają się pod ściśle określonymi kątami $\alpha_k$, spełniającymi **równanie siatki dyfrakcyjnej**:

$$
d \cdot \sin \alpha_k = k \cdot \lambda \qquad (k = 0, 1, 2, \dots)
$$

Z tego wzoru wynika ważna cecha: $\sin \alpha_k = \frac{k \lambda}{d}$. Im **dłuższa fala $\lambda$**, tym większy kąt ugięcia $\alpha_k$! Dlatego na siatce dyfrakcyjnej światło białe rozszczepia się na wyraźną tęczę, w której **czerwień ($\approx 650\text{–}700\text{ nm}$) ugina się najmocniej, a fiolet ($\approx 400\text{ nm}$) najsłabiej** – dokładnie odwrotnie niż przy załamaniu w szklanym pryzmacie.

```derivation
title: 'Przykład rozwiązany – Laser czerwony na płycie CD'
intro: 'Wiązka lasera czerwonego o długości fali $\lambda = 640\text{ nm}$ pada prostopadle na płytę CD o stałej siatki $d = 1{,}6\text{ }\mu\text{m}$. Oblicz $\sin \alpha_k$ dla pierwszego i drugiego rzędu widma ($k = 1$ oraz $k = 2$) i sprawdź, czy na ekranie pojawi się prążek trzeciego rzędu ($k = 3$).'
steps:
  - label: 'Krok 1 – Ujednolicenie jednostek'
    text: 'Zamieniamy długość fali $\lambda = 640\text{ nm}$ na mikrometry, aby miała tę samą jednostkę co stała siatki $d = 1{,}6\text{ }\mu\text{m}$:'
    eq: '\lambda = 0{,}64\text{ }\mu\text{m}'
    note: 'Korzystamy z zależności $1\text{ }\mu\text{m} = 1000\text{ nm}$. W metrach to odpowiednio $\lambda = 6{,}4 \cdot 10^{-7}\text{ m}$ oraz $d = 1{,}6 \cdot 10^{-6}\text{ m}$.'
    op: 'Zapisujemy równanie siatki dyfrakcyjnej'
    why: 'Równanie siatki wiąże stałą siatki $d$ (od ang. *distance* – odstęp między rysami), kąt ugięcia $\alpha_k$, rząd widma $k$ i długość fali $\lambda$. Zgodne jednostki pozwolą skrócić $\mu\text{m}$ w ilorazie.'
  - label: 'Krok 2 – Przekształcenie równania siatki'
    eq: 'd \cdot \sin \alpha_k = k \cdot \lambda'
    op: 'Dzielimy obie strony równania przez stałą siatki $d$'
    why: 'Chcemy wyznaczyć $\sin \alpha_k$ dla kolejnych rzędów $k = 1, 2, 3$. Ponieważ $d > 0$, dzielenie przez $d$ izoluje szukany sinus.'
  - eq: '\sin \alpha_k = \frac{k \cdot \lambda}{d}'
    op: 'Podstawiamy $k = 1$ oraz wartości $\lambda$ i $d$'
    why: 'Wyznaczamy najpierw kąt ugięcia dla pierwszego rzędu widma (pierwsze prążki po bokach środka).'
  - label: 'Krok 3 – Pierwszy rząd widma ($k = 1$)'
    eq: '\sin \alpha_1 = \frac{1 \cdot 0{,}64\text{ }\mu\text{m}}{1{,}6\text{ }\mu\text{m}}'
    op: 'Skracamy mikrometry i wykonujemy dzielenie'
    why: 'Funkcja sinus jest wielkością bezwymiarową, więc skrócenie jednostek stanowi kontrolę poprawności podstawienia.'
  - eq: '\sin \alpha_1 = 0{,}40'
    note: 'Odpowiada to kątowi ugięcia $\alpha_1 \approx 23{,}6^\circ$.'
    op: 'Podstawiamy $k = 2$ do wzoru $\sin \alpha_k = \frac{k \cdot \lambda}{d}$'
    why: 'Sprawdzamy położenie prążka drugiego rzędu – dla dwa razy większego $k$ wartość sinusa rośnie dwukrotnie.'
  - label: 'Krok 4 – Drugi rząd widma ($k = 2$)'
    eq: '\sin \alpha_2 = \frac{2 \cdot 0{,}64\text{ }\mu\text{m}}{1{,}6\text{ }\mu\text{m}}'
    op: 'Obliczamy wartość ułamka'
    why: 'Wynik mniejszy lub równy $1$ potwierdzi, że maksimum drugiego rzędu powstanie.'
  - eq: '\sin \alpha_2 = 0{,}80'
    note: 'Odpowiada to kątowi ugięcia $\alpha_2 \approx 53{,}1^\circ$.'
    op: 'Sprawdzamy warunek dla trzeciego rzędu ($k = 3$)'
    why: 'Maksimum rzędu $k$ istnieje tylko wtedy, gdy otrzymana wartość spełnia warunek $\sin \alpha_k \le 1$.'
  - label: 'Krok 5 – Sprawdzenie trzeciego rzędu ($k = 3$)'
    eq: '\sin \alpha_3 = \frac{3 \cdot 0{,}64\text{ }\mu\text{m}}{1{,}6\text{ }\mu\text{m}}'
    op: 'Obliczamy wartość prawej strony'
    why: 'Porównamy wynik z maksymalną możliwą wartością funkcji sinus, czyli $1$.'
  - eq: '\sin \alpha_3 = 1{,}20'
    note: 'Sinus kąta nigdy nie może przekroczyć $1$, więc maksimum trzeciego rzędu w ogóle nie powstanie.'
result: 'Dla pierwszego rzędu otrzymujemy $\sin \alpha_1 = 0{,}40$ ($\alpha_1 \approx 23{,}6^\circ$), a dla drugiego $\sin \alpha_2 = 0{,}80$ ($\alpha_2 \approx 53{,}1^\circ$). Prążek trzeciego rzędu ($k = 3$) **nie powstanie**, bo $\sin \alpha_3 = 1{,}20 > 1$. Na ekranie zobaczysz punkt środkowy ($k = 0$) oraz po dwa punkty po lewej i prawej stronie ($k = 1, 2$).'
```

### 2. Barwy baniek mydlanych i plam oleju (interferencja w cienkich warstwach)

Ścianka bańki mydlanej albo cienka warstwa benzyny rozlana na kałuży jest przezroczysta, a mimo to mieni się wszystkimi kolorami tęczy. Dlaczego? Ponieważ jej grubość wynosi kilkaset nanometrów – jest więc porównywalna z długością fali światła widzialnego!

Gdy promień białego światła trafia w taką błonkę:
1. Część fali odbija się natychmiast od **przedniej** powierzchni błonki.
2. Druga część wnika do środka, przebiega przez warstwę cieczy w jedną i w drugą stronę, odbijając się od **tylnej** powierzchni.

Te dwie fale wracają do oka z pewną różnicą dróg zależną od grubości warstwy w danym miejscu. Tam, gdzie dla fal niebieskich zachodzi wzmocnienie, a dla czerwonych wygaszenie – bańka świeci intensywnie na niebiesko. Kilka milimetrów niżej błonka jest minimalnie grubsza (bo woda z mydłem powoli spływa w dół), więc teraz wzmacnia się barwa żółta albo zielona. Zjawisko to nazywamy **interferencją w cienkich warstwach** (*thin-film interference*). Wykorzystuje się je również w **powłokach antyrefleksyjnych** na okularach i obiektywach aparatów – dobiera się tam cienką warstwę tak, by fale odbite od obu jej powierzchni wygaszały się nawzajem, dzięki czemu niemal całe światło trafia do obiektywu zamiast tworzyć odblaski!

### 3. Dlaczego skrzydła motyla Morpho są niebieskie bez niebieskiego barwnika?

Tropikalne motyle z rodzaju *Morpho* zachwycają olśniewającym, metalicznie niebieskim kolorem skrzydeł, widocznym z setek metrów. Gdyby jednak rozetrzeć łuski takiego skrzydła na drobny proszek, proszek nie byłby niebieski – okazałby się matowo **brązowy**! W skrzydle nie ma ani śladu niebieskiego pigmentu.

Co zatem tworzy ten kolor? Obrazy z mikroskopu elektronowego zdradzają sekret: na każdej łusce skrzydła rosną rzędy mikroskopijnych grzbietów przypominających maleńkie choinki, których „gałązki” z chityny leżą w regularnych odstępach rzędu kilkuset nanometrów. Kiedy pada na nie światło słoneczne, fale odbite od kolejnych poziomów nanostruktury **interferują konstruktywnie właśnie dla fali niebieskiej** (ok. $450\text{ nm}$), podczas gdy inne barwy się wygaszają lub zostają pochłonięte przez ciemny spód łuski. To przykład **barwy strukturalnej** (*structural color*), spotykanej także na pawich piórach, pancerzach chrabąszczy czy szyjach gołębi. Taka barwa nie płowieje na słońcu przez dziesiątki lat – znika dopiero wtedy, gdy zniszczysz samą nanostrukturę!

## Zadania i utrwalenie

```reveal
title: 'Zadanie 1: Jasny czy ciemny prążek?'
prompt: 'Dwie spójne fale światła pomarańczowego o długości fali $\lambda = 600\text{ nm}$ docierają do pewnego punktu $P$ na ekranie. Fala z pierwszej szczeliny przebyła drogę dłuższą od fali z drugiej szczeliny o $\Delta r = 1{,}5\text{ }\mu\text{m}$. Oblicz, ile długości fali mieści się w tej różnicy dróg, i rozstrzygnij, czy w punkcie $P$ powstanie jasny, czy ciemny prążek.'
hint: 'Zamień obie długości na te same jednostki (np. na nanometry: $1\text{ }\mu\text{m} = 1000\text{ nm}$) i oblicz iloraz $\frac{\Delta r}{\lambda}$.'
steps:
  - label: 'Krok 1 – Ujednolicenie jednostek'
    text: 'Wyrażamy różnicę dróg $\Delta r = 1{,}5\text{ }\mu\text{m}$ w nanometrach, aby zgadzała się z długością fali $\lambda = 600\text{ nm}$:'
    eq: '\Delta r = 1500\text{ nm}'
    note: 'Korzystamy z przelicznika $1\text{ }\mu\text{m} = 1000\text{ nm}$.'
    op: 'Obliczamy iloraz różnicy dróg $\Delta r$ i długości fali $\lambda$'
    why: 'Stosunek $\frac{\Delta r}{\lambda}$ (różnica dróg, ang. *path difference*, do długości fali, ang. *wavelength*) rozstrzyga, czy fale spotykają się w zgodnej fazie (liczba całkowita $k$), czy w przeciwfazie ($k + \frac{1}{2}$).'
  - label: 'Krok 2 – Iloraz różnicy dróg i długości fali'
    eq: '\frac{\Delta r}{\lambda} = \frac{1500\text{ nm}}{600\text{ nm}}'
    op: 'Skracamy nanometry i wykonujemy dzielenie'
    why: 'Jednostki się skracają, dając bezwymiarową liczbę długości fali mieszczących się w różnicy dróg.'
  - eq: '\frac{\Delta r}{\lambda} = 2{,}5'
    op: 'Zapisujemy wynik w postaci sumy liczby całkowitej i połowy'
    why: 'Porównujemy wynik z warunkiem wzmocnienia ($\Delta r = k\lambda$) oraz wygaszenia ($\Delta r = (k + \frac{1}{2})\lambda$).'
  - label: 'Krok 3 – Porównanie z warunkiem interferencji'
    eq: '\Delta r = \left(2 + \frac{1}{2}\right)\lambda'
    note: 'Jest to dokładnie warunek wygaszenia dla $k = 2$.'
result: 'W różnicy dróg mieści się $2{,}5$ długości fali (nieparzysta wielokrotność pół długości fali). Grzbiet jednej fali spotyka dolinę drugiej – zachodzi **interferencja destruktywna (wygaszenie)** i w punkcie $P$ powstaje **ciemny prążek**.'
```

```reveal
title: 'Zadanie 2: Płyta CD kontra płyta DVD'
prompt: 'W pracowni oświetlono laserem zielonym ($\lambda = 532\text{ nm}$) najpierw płytę CD ($d_{\text{CD}} = 1{,}6\text{ }\mu\text{m}$), a potem płytę DVD ($d_{\text{DVD}} = 0{,}74\text{ }\mu\text{m}$) ustawione w tej samej odległości od ściany. Na której z płyt punkty pierwszego rzędu ($k = 1$) będą leżały znacznie dalej od punktu środkowego? Uzasadnij, odwołując się do wzoru siatki dyfrakcyjnej.'
hint: 'Przyjrzyj się wzorowi $\sin \alpha_1 = \frac{\lambda}{d}$. Jak zmienia się kąt ugięcia $\alpha_1$, gdy maleje mianownik $d$?'
steps:
  - label: 'Krok 1 – Wzór dla pierwszego rzędu widma ($k = 1$)'
    text: 'Z równania siatki dyfrakcyjnej $d \cdot \sin \alpha_k = k \cdot \lambda$ dla $k = 1$ wyznaczamy $\sin \alpha_1$:'
    eq: '\sin \alpha_1 = \frac{\lambda}{d}'
    op: 'Zamieniamy długość fali lasera $\lambda = 532\text{ nm}$ na mikrometry'
    why: 'Stałe siatek $d$ (od ang. *distance*) podano w mikrometrach. Jednolita jednostka pozwala bezpośrednio obliczyć i porównać oba kąty ugięcia.'
  - label: 'Krok 2 – Ujednolicenie jednostki długości fali'
    eq: '\lambda = 0{,}532\text{ }\mu\text{m}'
    op: 'Podstawiamy stałą siatki płyty CD ($d_{\text{CD}} = 1{,}6\text{ }\mu\text{m}$)'
    why: 'Obliczymy sinus kąta ugięcia pierwszego rzędu dla płyty CD.'
  - label: 'Krok 3 – Kąt ugięcia dla płyty CD'
    eq: '\sin \alpha_{1,\text{CD}} = \frac{0{,}532\text{ }\mu\text{m}}{1{,}6\text{ }\mu\text{m}}'
    op: 'Wykonujemy dzielenie'
    why: 'Dla kątów ostrych większa wartość sinusa oznacza większy kąt ugięcia i szerszy rozstaw punktów na ścianie.'
  - eq: '\sin \alpha_{1,\text{CD}} \approx 0{,}33'
    note: 'Odpowiada to kątowi ugięcia $\alpha_{1,\text{CD}} \approx 19^\circ$.'
    op: 'Podstawiamy stałą siatki płyty DVD ($d_{\text{DVD}} = 0{,}74\text{ }\mu\text{m}$)'
    why: 'Płyta DVD ma ponad dwukrotnie mniejszą stałą siatki $d$ w mianowniku, więc iloraz $\frac{\lambda}{d}$ musi być ponad dwukrotnie większy.'
  - label: 'Krok 4 – Kąt ugięcia dla płyty DVD'
    eq: '\sin \alpha_{1,\text{DVD}} = \frac{0{,}532\text{ }\mu\text{m}}{0{,}74\text{ }\mu\text{m}}'
    op: 'Wykonujemy dzielenie'
    why: 'Porównamy oba otrzymane kąty ugięcia dla tej samej odległości od ściany.'
  - eq: '\sin \alpha_{1,\text{DVD}} \approx 0{,}72'
    note: 'Odpowiada to kątowi ugięcia $\alpha_{1,\text{DVD}} \approx 46^\circ$.'
result: 'Punkty pierwszego rzędu będą rozstawione znacznie szerzej na ścianie dla płyty **DVD** ($\alpha_{1,\text{DVD}} \approx 46^\circ$ wobec $\alpha_{1,\text{CD}} \approx 19^\circ$), ponieważ gęstsze ścieżki oznaczają mniejszą stałą siatki $d$ w mianowniku wzoru $\sin \alpha_1 = \frac{\lambda}{d}$.'
```

```match
title: 'Połącz zjawisko falowe z jego przykładem lub opisem'
pairs:
  - { left: 'dyfrakcja (diffraction)', right: 'słyszysz rozmowę zza otwartych drzwi, bo długość fali dźwiękowej jest porównywalna z ich szerokością' }
  - { left: 'wzmocnienie (constructive interference)', right: 'fale docierają w zgodnej fazie ($\Delta r = k\lambda$), dając jasny prążek' }
  - { left: 'wygaszenie (destructive interference)', right: 'grzbiet spotyka dolinę ($\Delta r = (k + \frac{1}{2})\lambda$), dając ciemny prążek' }
  - { left: 'siatka dyfrakcyjna (diffraction grating)', right: 'tęczowe pasma powstające przy odbiciu białego światła od ścieżek płyty CD lub DVD' }
  - { left: 'interferencja w cienkich warstwach', right: 'wędrujące barwy na błonce bańki mydlanej i na cienkiej plamie oleju na wodzie' }
  - { left: 'barwa strukturalna (structural color)', right: 'intensywny błękit skrzydeł motyla Morpho bez obecności niebieskiego pigmentu' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Dlaczego w budynku bez trudu słyszysz głos dobiegający zza rogu korytarza, lecz nie widzisz osoby mówiącej za rogiem?'
    options:
      - text: 'Długość fali dźwiękowej w powietrzu jest porównywalna z szerokością drzwi, więc dźwięk silnie ulega dyfrakcji, podczas gdy długość fali światła jest miliony razy mniejsza od drzwi.'
        correct: true
      - text: 'Fale świetlne w ogóle nie ulegają dyfrakcji, w przeciwieństwie do fal dźwiękowych.'
        feedback: 'Światło również ulega dyfrakcji – wystarczy przepuścić je przez szczelinę lub koło przeszkody porównywalnej z jego długością fali (np. cienki włos lub siatkę dyfrakcyjną).'
      - text: 'Dźwięk porusza się szybciej niż światło, więc zdąży zakręcić za róg.'
        feedback: 'Światło biegnie prawie milion razy szybciej niż dźwięk; o sile dyfrakcji decyduje stosunek długości fali do rozmiaru przeszkody, a nie prędkość.'
      - text: 'Dźwięk jest falą poprzeczną, a światło falą podłużną.'
        feedback: 'Jest odwrotnie – w powietrzu dźwięk jest falą podłużną, a światło falą poprzeczną, a dyfrakcji ulegają oba rodzaje fal.'
    explanation: 'Wyraźna dyfrakcja wymaga przeszkody lub otworu porównywalnego z długością fali. Dźwięk mowy ma długość ok. 1 m (jak drzwi), a światło widzialne zaledwie ok. 0,0005 mm.'
  - question: 'W doświadczeniu Younga w pewnym miejscu na ekranie dwie fale świetlne znoszą się całkowicie, tworząc ciemny prążek. Co stało się z energią tych fal?'
    options:
      - text: 'Energia nie zginęła – została skupiona w jasnych prążkach, gdzie natężenie jest czterokrotnie większe niż z jednej szczeliny.'
        correct: true
      - text: 'Energia zamieniła się w ciepło wewnątrz ekranu w miejscu ciemnego prążka.'
        feedback: 'Do ciemnego prążka w ogóle nie dociera wypadkowa energia fal – nie może więc ogrzać ekranu.'
      - text: 'W zjawiskach falowych zasada zachowania energii nie obowiązuje.'
        feedback: 'Zasada zachowania energii obowiązuje bez wyjątku także w optyce falowej.'
      - text: 'Fale zawróciły z powrotem do lasera.'
        feedback: 'Fale po przejściu przez szczeliny rozchodzą się ku ekranowi; interferencja jedynie zmienia przestrzenny rozkład energii na ekranie.'
    explanation: 'Interferencja redystrybuuje energię: w ciemnych prążkach natężenie wynosi $0$, a w jasnych $4I_1$, dzięki czemu łączna energia na całym ekranie jest dokładnie zachowana.'
  - question: 'Dlaczego nie zobaczysz trwałych prążków interferencyjnych na ścianie oświetlonej dwiema zwykłymi latarkami ustawionymi obok siebie?'
    options:
      - text: 'Światło dwóch niezależnych latarek nie jest spójne – różnica faz między ich falami zmienia się chaotycznie miliardy razy na sekundę.'
        correct: true
      - text: 'Światło z latarek jest niespolaryzowane, a interferuje wyłącznie światło spolaryzowane.'
        feedback: 'Światło niespolaryzowane z jednego źródła (jak w oryginalnym doświadczeniu Younga ze światłem słonecznym) jak najbardziej interferuje.'
      - text: 'Światło latarek ma zbyt małą moc, żeby fale mogły się nałożyć.'
        feedback: 'Nawet bardzo słabe światło tworzy prążki interferencyjne, jeśli tylko fale są spójne.'
      - text: 'Światło białe w ogóle nie potrafi interferować.'
        feedback: 'Światło białe potrafi interferować – dowodem są barwne bańki mydlane i kolorowe prążki w białym świetle.'
    explanation: 'Stabilny obraz interferencyjny wymaga fal spójnych (tej samej częstotliwości i stałej różnicy faz); dwa niezależne źródła termiczne lub LED nie są ze sobą spójne.'
  - question: 'Na siatkę dyfrakcyjną o stałej $d = 2\text{ }\mu\text{m}$ pada prostopadle białe światło. Która barwa w pierwszym rzędzie widma ($k = 1$) ugnie się pod większym kątem i dlaczego?'
    options:
      - text: 'Czerwona ($\lambda \approx 650\text{ nm}$), ponieważ z równania $\sin \alpha_1 = \frac{\lambda}{d}$ dłuższa fala ugina się pod większym kątem.'
        correct: true
      - text: 'Fioletowa ($\lambda \approx 400\text{ nm}$), bo ma większą częstotliwość i energię.'
        feedback: 'W siatce dyfrakcyjnej kąt ugięcia rośnie proporcjonalnie do długości fali $\lambda$, więc krótszy fiolet ugina się słabiej niż dłuższa czerwień.'
      - text: 'Obie barwy ugną się pod dokładnie takim samym kątem, bo stała siatki $d$ jest taka sama.'
        feedback: 'Stała $d$ jest wspólna, ale w liczniku wzoru stoi długość fali $\lambda$, różna dla różnych barw.'
      - text: 'Żadna barwa się nie ugnie, ponieważ $d = 2\text{ }\mu\text{m}$ jest mniejsze niż długość fali światła.'
        feedback: 'Długość fali światła widzialnego to $0{,}4\text{–}0{,}7\text{ }\mu\text{m}$, czyli jest mniejsza od $2\text{ }\mu\text{m}$, więc ugięcie zajdzie bez przeszkód ($\sin\alpha_1 < 1$).'
    explanation: |
      Z równania siatki dyfrakcyjnej:

      $$
      d \cdot \sin \alpha_k = k \cdot \lambda
      $$

      dla pierwszego rzędu widma ($k = 1$) otrzymujemy:

      $$
      \sin \alpha_1 = \frac{\lambda}{d}
      $$

      Im większa długość fali $\lambda$, tym większy kąt ugięcia $\alpha_1$, stąd czerwień leży dalej od środka niż fiolet.
```

## Podsumowanie

- **Dyfrakcja** to uginanie się fali na przeszkodach i szczelinach; jest wyraźna wtedy, gdy rozmiar przeszkody jest porównywalny z długością fali (dlatego dźwięk o $\lambda \approx 1\text{ m}$ omija drzwi, a światło o $\lambda \approx 0{,}0005\text{ mm}$ ujawnia dyfrakcję dopiero na włosie lub mikroszczelinie).
- **Interferencja** (doświadczenie Younga) pokazuje, że spójne fale świetlne mogą się **wzmacniać** (zgodna faza, $\Delta r = k\lambda$) albo **wygaszać** (przeciwfaza, $\Delta r = (k + \frac{1}{2})\lambda$), nie łamiąc zasady zachowania energii, lecz skupiając ją w jasnych prążkach.
- **Siatka dyfrakcyjna** (w tym ścieżki na płytach CD i DVD) rozszczepia światło według równania $d \sin \alpha_k = k\lambda$, uginając fale dłuższe (czerwień) pod większym kątem niż krótsze (fiolet).
- **Interferencja w cienkich warstwach** wyjaśnia tęczowe barwy baniek mydlanych, plam oleju i działanie powłok antyrefleksyjnych, a **barwa strukturalna** – olśniewający błękit skrzydeł motyla *Morpho* bez udziału niebieskiego barwnika.
- Dyfrakcja i interferencja stanowią najmocniejsze dowody na **falową naturę światła**.
