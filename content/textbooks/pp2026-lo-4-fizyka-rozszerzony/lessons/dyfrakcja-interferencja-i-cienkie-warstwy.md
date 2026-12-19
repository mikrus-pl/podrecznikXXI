---
title: 'Superpozycja fal, dyfrakcja, interferencja, laser i barwy cienkich warstw'
requirements: ["X.5", "X.8", "X.9", "X.10", "X.11", "X.18.b", "X.18.c"]
minutes: 50
status: recenzja
goals:
  - wyjaśnisz zasadę superpozycji fal, cechy światła laserowego oraz jakościowe warunki występowania dyfrakcji na szczelinie i przeszkodzie,
  - wyprowadzisz i zastosujesz warunki wzmocnienia oraz wygaszenia dla interferencji dwóch spójnych fal oraz wzór na rozstaw prążków w doświadczeniu Younga,
  - uzasadnisz powstawanie barw cienkich warstw (bańki mydlanej, plamy oleju, powłok antyrefleksyjnych) z uwzględnieniem zmiany fazy przy odbiciu,
  - zaplanujesz i omówisz bezpieczne doświadczenia pokazujące dyfrakcję i interferencję światła laserowego oraz fal na wodzie.
keywords:
  - zasada superpozycji fal
  - dyfrakcja
  - interferencja
  - fale spójne
  - światło laserowe
  - doświadczenie Younga
  - różnica dróg fal
  - interferencja w cienkich warstwach
  - powłoka antyrefleksyjna
---

## Kiedy światło dodane do światła daje ciemność, a przezroczysta bańka mieni się tęczą?

W poprzednich lekcjach o odbiciu, załamaniu i soczewkach traktowaliśmy światło jak wiązkę idealnie prostych promieni geometrycznych. Ten model znakomicie sprawdza się przy projektowaniu okularów i aparatów fotograficznych, ale zupełnie załamuje się w dwóch codziennych sytuacjach. Pierwsza to bańka mydlana lub cienka warstwa benzyny na mokrym asfalcie: zarówno woda z mydłem, jak i olej są bezbarwne, a mimo to w białym świetle słonecznym mienią się intensywną zielenią, purpurą i błękitem. Druga sytuacja jest jeszcze bardziej zaskakująca: gdy wiązka czerwonego lasera przechodzi przez dwie mikroskopijne, sąsiednie szczeliny, na ekranie nie powstają dwa jasne paski, lecz cała drabinka naprzemiennych jasnych i **zupełnie ciemnych prążków**. Co więcej, zasłonięcie jednej ze szczelin sprawia, że w miejscu dawnego ciemnego prążka robi się **jaśniej**!

Tego paradoksu nie da się wyjaśnić strumieniem kulek biegnących po liniach prostych. Rozwiązanie kryje się w **falowej naturze światła**: fale potrafią omijać krawędzie przeszkód (dyfrakcja) oraz nakładać się na siebie, wzmacniając lub znosząc wzajemnie swoje drgania (interferencja). W tej lekcji zbudujemy ścisły opis obu zjawisk – od fal dźwiękowych i doświadczenia Younga aż po projektowanie powłok antyrefleksyjnych na soczewkach okularów.

```recap
title: Zanim zaczniesz – przypomnij sobie podstawy fal, fazy drgań i załamania
prompt: Jeśli chcesz szybko odświeżyć jakościowy obraz dyfrakcji, pojęcie fazy drgań albo zmianę długości fali w ośrodku, rozwiń wybraną kartę.
tabs:
  - label: Dyfrakcja i interferencja – intuicja
    text: 'Dyfrakcja to ugięcie fali na przeszkodzie lub szczelinie. Interferencja to nakładanie się fal spójnych, które prowadzi do powstania trwałych obszarów wzmocnienia i wygaszenia.'
    link: /lekcja/pp2026-lo-3-fizyka-podstawowy/dyfrakcja-i-interferencja-swiatla
    linkLabel: Otwórz lekcję o dyfrakcji i interferencji
  - label: Powierzchnie falowe i związek v = λf
    text: 'Powierzchnia falowa łączy punkty ośrodka drgające w tej samej fazie, a odległość między sąsiednimi grzbietami to długość fali $\lambda = \frac{v}{f}$.'
    link: /lekcja/pp2026-lo-4-fizyka-rozszerzony/fale-natezenie-fali-i-efekt-dopplera
    linkLabel: Otwórz lekcję o rozchodzeniu się fal
  - label: Faza w ruchu harmonicznym
    text: 'Wychylenie w ruchu harmonicznym opisuje funkcja $x(t) = A\sin(\omega t + \varphi_0)$. Dwa drgania są w zgodnej fazie, gdy ich fazy różnią się o $2\pi k$, a w przeciwfazie, gdy różnią się o $(2k+1)\pi$.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/sila-sprezystosci-i-rownania-ruchu-harmonicznego
    linkLabel: Otwórz lekcję o ruchu harmonicznym
  - label: Długość fali w ośrodku optycznym
    text: 'Gdy światło wchodzi z próżni do ośrodka o współczynniku załamania $n$, jego częstotliwość $f$ pozostaje stała, natomiast prędkość i długość fali maleją $n$-krotnie: $v = \frac{c}{n}$ oraz $\lambda_n = \frac{\lambda}{n}$.'
    link: /lekcja/pp2026-lo-4-fizyka-rozszerzony/odbicie-zalamanie-swiatlowod-i-zjawiska-optyczne
    linkLabel: Otwórz lekcję o załamaniu światła
```

## Zasada superpozycji fal i cechy światła laserowego

Wyobraź sobie dwie osoby trzymające końce długiego, napiętego sznura. Obie szarpią sznur jednocześnie w górę, wysyłając ku sobie dwa impulsy falowe. Gdy impulsy spotykają się w połowie drogi, nie odbijają się od siebie jak kule bilardowe – w chwili spotkania sznur unosi się na wysokość równą **sumie** obu wychyleń, po czym każdy impuls biegnie dalej w pierwotną stronę z niezmienionym kształtem, amplitudą i prędkością!

```callout
kind: definicja
title: Zasada superpozycji fal
text: |
  Gdy w tym samym obszarze przestrzeni (lub ośrodka liniowego) rozchodzą się jednocześnie dwie lub więcej fal, to w każdym punkcie i w każdej chwili **wypadkowe wychylenie** (lub wypadkowy wektor pola elektrycznego $\vec{E}$ dla fal elektromagnetycznych) jest równe **sumie algebraicznej** (lub wektorowej) wychyleń wywoływanych przez każdą z fal z osobna:

  $$
  y(x, t) = y_1(x, t) + y_2(x, t)
  $$

  Po przejściu przez obszar nakładania każda z fal biegnie dalej niezależnie, tak jakby w ogóle nie spotkała innych fal.
```

Skoro fale światła spełniają zasadę superpozycji, dlaczego oświetlenie białej kartki dwiema latarkami lub dwiema lampkami biurkowymi nie tworzy na niej ciemnych i jasnych prążków? Odpowiedź tkwi w **spójności** światła. Zwykła żarówka lub dioda LED składa się z miliardów atomów, które wysyłają krótkie ciągi fal niezależnie od siebie, w przypadkowych chwilach i o różnych długościach fal. Różnica faz między falami z dwóch żarówek zmienia się chaotycznie miliardy razy na sekundę, więc oko rejestruje tylko uśrednioną, jednostajną jasność.

Aby uzyskać trwały, wyraźny obraz interferencyjny, potrzebujemy źródła fal **spójnych** – albo dzielimy falę z jednego małego źródła na dwie części (jak w doświadczeniu Younga), albo sięgamy po **laser**.

```callout
kind: zapamietaj
title: Trzy kluczowe cechy wiązki światła laserowego
text: |
  Światło emitowane przez laser (ang. *Light Amplification by Stimulated Emission of Radiation* – wzmocnienie światła przez wymuszoną emisję promieniowania) wyróżniają trzy własności:
  1. **Monochromatyczność** – wiązka składa się z fal o bardzo wąskim zakresie długości fal (w idealnym modelu jednej ściśle określonej długości fali $\lambda$ i jednej częstotliwości $f$).
  2. **Spójność (koherencja)** – fale w przekroju wiązki i wzdłuż niej mają **jednakową częstotliwość i stałą w czasie różnicę faz**. Dzięki temu po rozdzieleniu wiązki na dwie ścieżki powstają ostre, stabilne prążki interferencyjne.
  3. **Skolimowanie (kierunkowość)** – promienie biegną niemal idealnie równolegle, a wiązka ma bardzo małą rozbieżność kątową, co pozwala skupić dużą gęstość mocy na niewielkiej plamce (i właśnie dlatego wiązka lasera jest niebezpieczna dla siatkówki oka!).
```

## Dyfrakcja: kiedy fala omija przeszkody i wchodzi w obszar cienia geometrycznego?

Stojąc za rogiem budynku, bez problemu słyszysz rozmowę prowadzoną po drugiej stronie ściany, ale nie widzisz rozmawiających osób. Zarówno dźwięk, jak i światło są falami – skąd więc ta ogromna różnica?

Gdy płaska powierzchnia falowa napotyka przeszkodę z otworem (szczeliną) o szerokości $a$, każdy punkt szczeliny staje się według zasady Huygensa źródłem elementarnej fali kulistej (lub kolistej na wodzie). Za szczeliną fala nie biegnie więc wyłącznie w granicach cienia geometrycznego, lecz **ugina się** i wnika w obszar za ekranem. Zjawisko ugięcia fali na krawędzi przeszkody lub podczas przechodzenia przez otwór nazywamy **dyfrakcją**.

O tym, jak silnie ugnie się fala, decyduje **stosunek długości fali $\lambda$ do rozmiarów przeszkody lub szerokości szczeliny $a$**:
- **Gdy $a \gg \lambda$** (szczelina jest znacznie szersza od długości fali): ugięcie jest znikome, a za otworem fala biegnie niemal prostoliniowo, dając ostry cień geometryczny. Dokładnie tak zachowuje się światło widzialne ($\lambda \approx 0{,}5\ \mu\text{m}$) przechodzące przez okno o szerokości $a \approx 1\ \text{m}$ ($\frac{\lambda}{a} \approx 5 \cdot 10^{-7}$).
- **Gdy $a \approx \lambda$ lub $a < \lambda$** (rozmiar szczeliny jest porównywalny z długością fali): dyfrakcja jest bardzo wyraźna – za szczeliną rozchodzi się szeroka fala kolista (lub kulista) wnikająca głęboko w obszar cienia geometrycznego. Dlatego fale dźwiękowe mowy ($\lambda \approx 0{,}3\text{–}1{,}5\ \text{m}$) z łatwością uginają się w otworze drzwiowym o szerokości $a \approx 0{,}9\ \text{m}$!

```callout
kind: uwaga
title: Odwrotna zależność w dyfrakcji na pojedynczej szczelinie!
text: |
  Intuicja podpowiada czasem błędnie, że zwężenie szczeliny powinno dać węższą plamkę światła na ekranie. W granicach optyki falowej jest **dokładnie odwrotnie**: gdy szczelina $a$ staje się bardzo wąska (porównywalna z kilkoma lub kilkudziesięcioma długościami fali $\lambda$), jej dalsze **zwężanie powoduje POSZERZANIE się** głównego prążka dyfrakcyjnego na ekranie! Kąt pierwszego wygaszenia w dyfrakcji na pojedynczej szczelinie spełnia warunek $\sin\theta_1 = \frac{\lambda}{a}$, więc im mniejsze $a$ (lub im większe $\lambda$), tym szerzej rozlewa się wiązka za szczeliną.
```

## Interferencja dwóch fal spójnych i doświadczenie Younga

Załóżmy teraz, że dwa punktowe źródła $Z_1$ i $Z_2$ (np. dwa głośniki podłączone do tego samego generatora albo dwie wąskie szczeliny oświetlone jednym laserem) wysyłają **fale spójne o jednakowej długości fali $\lambda$, jednakowej częstotliwości $f$ i zgodnej fazie początkowej** (oba źródła tworzą grzbiet w dokładnie tej samej chwili).

Wybierzmy dowolny punkt $P$ w przestrzeni leżący w odległości $r_1$ od źródła $Z_1$ oraz w odległości $r_2$ od źródła $Z_2$. Ponieważ fale biegną z jednakową prędkością $v$, o tym, czy w punkcie $P$ spotkają się dwa grzbiety, czy grzbiet z doliną, decyduje wyłącznie **różnica dróg**:

$$
\Delta r = |r_2 - r_1|
$$

```recap
title: Narzędzie fizyczno-matematyczne – przesunięcie fazowe i trygonometria małych kątów
prompt: Zanim zapiszemy ścisłe warunki interferencji i wzór na rozstaw prążków Younga, przypomnij sobie związek przesunięcia fazowego z długością fali oraz definicje sinusa i tangensa w trójkącie prostokątnym.
tabs:
  - label: Przesunięcie fazowe a różnica dróg
    text: 'Przesunięcie fali o jedną pełną długość fali $\lambda$ odpowiada zmianie fazy drgań o cały okres, czyli o $\Delta\varphi = 2\pi\ \text{rad}$. Przesunięcie o pół długości fali ($\frac{\lambda}{2}$) daje przeciwfazę $\Delta\varphi = \pi\ \text{rad}$ (grzbiet trafia dokładnie na dolinę).'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/sila-sprezystosci-i-rownania-ruchu-harmonicznego
    linkLabel: Otwórz lekcję o równaniach drgań
  - label: Sinus i tangens kąta ostrego
    text: 'W trójkącie prostokątnym $\sin\theta = \frac{\text{przyprostokątna naprzeciw}}{\text{przeciwprostokątna}}$ oraz $\tan\theta = \frac{\text{przyprostokątna naprzeciw}}{\text{przyprostokątna przy kącie}}$. Dla bardzo małych kątów ($\theta < 5^\circ$) zachodzi niezwykle użyteczne przybliżenie $\sin\theta \approx \tan\theta$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: Otwórz lekcję o trygonometrii kąta ostrego
```

Przeanalizujmy oba skrajne przypadki dla źródeł drgających **w zgodnej fazie**:

1. **Maksimum interferencyjne (wzmocnienie fali):** jeżeli różnica dróg $\Delta r$ jest równa **całkowitej wielokrotności długości fali**, to druga fala dociera do punktu $P$ spóźniona dokładnie o całkowitą liczbę okresów. Grzbiet pierwszej fali zawsze spotyka się z grzbietem drugiej (a dolina z doliną), więc amplituda wypadkowa wynosi $A_{\max} = A_1 + A_2$ (dla jednakowych fal $2A$, co oznacza aż **$4$-krotnie większe natężenie** niż dla pojedynczej fali: $I \propto (2A)^2 = 4A^2$!). Warunek wzmocnienia ma postać:

$$
\Delta r = k \lambda, \qquad k \in \{0, 1, 2, 3, \dots\}
$$

2. **Minimum interferencyjne (wygaszenie fali):** jeżeli różnica dróg $\Delta r$ jest równa **nieparzystej wielokrotności połowy długości fali**, to druga fala dociera do punktu $P$ spóźniona o pół okresu (lub $1{,}5$ okresu, $2{,}5$ okresu itd.). Grzbiet pierwszej fali w każdej chwili trafia dokładnie na dolinę drugiej, więc dla równych amplitud ($A_1 = A_2$) fale znoszą się całkowicie ($A_{\min} = 0$, natężenie $I = 0$ – cisza w akustyce, ciemny prążek w optyce!). Warunek wygaszenia ma postać:

$$
\Delta r = \left(k + \frac{1}{2}\right)\lambda = (2k + 1)\frac{\lambda}{2}, \qquad k \in \{0, 1, 2, 3, \dots\}
$$

```callout
kind: uwaga
title: A jeśli dwa źródła drgają w przeciwfazie?
text: |
  Powyższe wzory obowiązują dla źródeł **zgodnych w fazie** (standard w doświadczeniu Younga i w większości zadań z głośnikami). Jeżeli jednak w treści zadania jawnie zaznaczono, że dwa źródła drgają w **przeciwfazie** (przesunięcie początkowe o $\pi$, czyli równoważne dodatkowej połowie długości fali), to role warunków zamieniają się miejscami:
  - przy $\Delta r = k\lambda$ (w tym dokładnie w połowie drogi między źródłami, gdzie $\Delta r = 0$) następuje **wygaszenie**,
  - przy $\Delta r = \left(k + \frac{1}{2}\right)\lambda$ następuje **wzmocnienie**.
```

### Rozstaw prążków w doświadczeniu Younga

W 1801 roku Thomas Young przeprowadził przełomowe doświadczenie: przepuścił światło przez dwie bardzo bliskie, równoległe szczeliny oddalone od siebie o $d$ (rzędu ułamka milimetra) i ustawił ekran w dużej odległości $L$ (rzędu metrów, więc $d \ll L$).

Sprawdźmy geometrycznie, gdzie na ekranie leży $k$-ty jasny prążek w odległości $x_k$ od środka ekranu:
1. Ponieważ ekran stoi bardzo daleko ($L \gg d$), promienie $r_1$ i $r_2$ biegnące ze szczelin do punktu $P$ są niemal równoległe i tworzą kąt $\theta_k$ z osią symetrii układu.
2. Z małego trójkąta prostokątnego przy szczelinach (przeciwprostokątna to rozstaw szczelin $d$) różnica dróg wynosi dokładnie $\Delta r = d \sin\theta_k$.
3. Dla $k$-tego maksimum interferencyjnego musi zachodzić warunek $d \sin\theta_k = k\lambda$.
4. Z dużego trójkąta prostokątnego między szczelinami a ekranem (przyprostokątne $x_k$ oraz $L$) mamy $\tan\theta_k = \frac{x_k}{L}$.
5. Ponieważ prążki leżą bardzo blisko środka ekranu ($x_k \ll L$), kąt $\theta_k$ jest bardzo mały, więc wolno zastosować przybliżenie $\sin\theta_k \approx \tan\theta_k = \frac{x_k}{L}$. Podstawiając je do warunku wzmocnienia:

$$
d \cdot \frac{x_k}{L} \approx k\lambda \implies x_k \approx k \cdot \frac{\lambda L}{d}
$$

Odległość $\Delta x$ między dwoma **sąsiednimi jasnymi prążkami** (a także między dwoma sąsiednimi ciemnymi prążkami) jest stała w pobliżu środka ekranu i wynosi:

$$
\Delta x = x_{k+1} - x_k \approx \frac{\lambda L}{d}
$$

Z tego prostego wzoru natychmiast odczytujemy, jak zmienia się obraz prążków na ekranie:
- **większa długość fali $\lambda$** (np. zamiana lasera niebieskiego na czerwony) $\implies$ **szerszy rozstaw prążków $\Delta x$**,
- **większa odległość ekranu $L$** $\implies$ prążki rozchodzą się proporcjonalnie szerzej,
- **mniejszy rozstaw szczelin $d$** (szczeliny bliżej siebie) $\implies$ **większy rozstaw prążków $\Delta x$** (zależność odwrotna!).

Sprawdź każdy z tych wniosków własnoręcznie w interaktywnej symulacji doświadczenia Younga.

```scene
experiment: 'Odszukaj wygaszenie, a potem zasłoń jedną szczelinę. Dlaczego usunięcie jednego źródła może rozjaśnić ciemny punkt?'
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

**Sprawdź na modelu.** Przy stałej długości fali zwiększ rozstaw szczelin. Porównaj odległości sąsiednich maksimów, a następnie zasłoń jedną szczelinę.

Jakie doświadczenia w szkolnej pracowni najlepiej pokazują dyfrakcję i interferencję na żywo – zarówno dla światła, jak i dla fal mechanicznych?

```callout
kind: doswiadczenie
title: 'Doświadczenie: Obserwacja dyfrakcji i interferencji światła laserowego oraz fal na wodzie'
text: |
  - **Cel doświadczenia:** bezpośrednia obserwacja ugięcia (dyfrakcji) wiązki lasera na pojedynczej szczelinie lub cienkim włosie oraz interferencji na podwójnej szczelinie, a także porównanie tego obrazu z interferencją dwóch źródeł kolistych w falownicy wodnej.
  - **Układ pomiarowy:** bezpieczny laser dydaktyczny klasy 2 (moc $< 1\ \text{mW}$, np. czerwony $650\ \text{nm}$ lub zielony $532\ \text{nm}$) zamocowany na stabilnym statywie, przesłona z pojedynczą szczeliną o regulowanej szerokości (lub rozpięty na ramce ludzki włos o grubości ok. $0{,}06\text{–}0{,}10\ \text{mm}$), płytka z podwójną szczeliną Younga (np. $d = 0{,}2\ \text{mm}$), biały ekran z podziałką milimetrową ustawiony w odległości $L \approx 2{,}0\ \text{m}$, przymiar liniowy (rozdzielczość $1\ \text{mm}$). W części mechanicznej: falownica wodna ze stroboskopem oraz wibrator z dwiema kulkami zanurzonymi w wodzie.
  - **Zmienne:** w części optycznej zmienną niezależną jest rodzaj i szerokość przeszkody ($a$, $d$) oraz barwa lasera ($\lambda$), a zmienną zależną szerokość głównego maksimum dyfrakcyjnego i rozstaw prążków interferencyjnych $\Delta x$ na ekranie.
  - **Przebieg i obserwacje:**
    1. *Pojedyncza szczelina lub włos:* po ustawieniu pionowego włosa dokładnie na osi wiązki lasera na ekranie pojawia się poziomy szereg jasnych i ciemnych prążków z najszerszym jasnym prążkiem pośrodku – światło ugięło się po obu stronach włosa i wniknęło w obszar cienia geometrycznego! Zwężanie szczeliny wyraźnie **rozciąga** prążek środkowy.
    2. *Podwójna szczelina:* po zastąpieniu pojedynczej szczeliny podwójną szeroki prążek środkowy dzieli się na równomierną drabinkę drobnych, ostro rozdzielonych prążków interferencyjnych w stałych odstępach $\Delta x$. Zmiana lasera czerwonego na zielony (krótsza $\lambda$) powoduje natychmiastowe **zagęszczenie** prążków.
    3. *Falownica wodna:* dwie kulki drgające zgodnie na powierzchni wody tworzą nieruchomy układ hiperbolicznych pasm – wzdłuż linii wzmocnienia woda faluje z podwojoną amplitudą, a wzdłuż linii węzłowych (wygaszenia) pozostaje niemal gładka.
  - **Zasady BHP:** **NIGDY nie patrz bezpośrednio w wiązkę lasera ani w jej zwierciadlane odbicie** od błyszczących powierzchni (szyb, metalu, zegarków); wiązkę kieruj wyłącznie poziomo poniżej poziomu oczu ku matowemu ekranowi; w sali nie pozostawiaj zbędnych przedmiotów odbijających światło.
```

## Interferencja w cienkich warstwach: bańki mydlane i powłoki antyrefleksyjne

Wróćmy teraz do zagadki z początku lekcji: dlaczego cienka, przezroczysta błonka mydlana albo cieniutka warstwa na szkłach okularów potrafi wygaszać jedne barwy światła, a wzmacniać inne?

Wyobraź sobie światło o długości fali w próżni (powietrzu) $\lambda$ padające niemal prostopadle na cienką, przezroczystą warstwę o grubości $d$ i współczynniku załamania $n$. W oku obserwatora spotykają się i interferują **dwie spójne fale odbite** pochodzące z tego samego promienia:
- **Fala 1** – odbita bezpośrednio od **górnej** powierzchni warstwy.
- **Fala 2** – która weszła do warstwy, odbiła się od jej **dolnej** powierzchni i wyszła z powrotem do powietrza.

O wyniku ich interferencji decydują **dwa czynniki jednocześnie**:

### Czynnik 1: Różnica dróg optycznych w warstwie

Fala 2 pokonuje w warstwie dodatkową drogę geometryczną tam i z powrotem równą $2d$. Ale uwaga: wewnątrz warstwy o współczynniku załamania $n$ długość fali świetlnej jest $n$-krotnie krótsza: $\lambda_n = \frac{\lambda}{n}$! Ile pełnych długości fali mieści się na drodze $2d$?

$$
\frac{2d}{\lambda_n} = \frac{2d}{\lambda / n} = \frac{2nd}{\lambda}
$$

Wielkość $2nd$ nazywamy **różnicą dróg optycznych** – mówi ona, jaką drogę w próżni przebyłaby fala w tym samym czasie, w jakim pokonuje odcinek $2d$ wewnątrz ośrodka o współczynniku $n$.

### Czynnik 2: Zmiana fazy o π przy odbiciu od ośrodka optycznie gęstszego!

Podobnie jak impuls na lekkim sznurze przywiązanym do ciężkiej, sztywnej ściany odwraca się przy odbiciu „do góry nogami”, tak samo zachowuje się wektor pola elektrycznego $\vec{E}$ fali świetlnej na granicy dwóch ośrodków:
- gdy fala odbija się od ośrodka o **większym współczynniku załamania** ($n_{\text{odb}} > n_{\text{pad}}$), jej faza skacze gwałtownie o **$\pi\ \text{rad}$** (co jest równoważne dodatkowej drodze optycznej równej $\frac{\lambda}{2}$),
- gdy fala odbija się od ośrodka o **mniejszym współczynniku załamania** ($n_{\text{odb}} < n_{\text{pad}}$), zmiana fazy **nie zachodzi** ($\Delta\varphi_{\text{odb}} = 0$).

```callout
kind: zapamietaj
title: Dwa fundamentalne układy cienkich warstw (dla padania niemal prostopadłego)
text: |
  1. **Jedna zmiana fazy o $\pi$ (np. bańka mydlana w powietrzu: $n_1 = 1{,}00 < n = 1{,}33 > n_3 = 1{,}00$):**
     Fala 1 (powietrze $\to$ woda) zmienia fazę o $\pi$, natomiast fala 2 (woda $\to$ powietrze) **nie** zmienia fazy. Pojawia się więc dodatkowe przesunięcie o $\frac{\lambda}{2}$!
     - **Wzmocnienie (jasna barwa w odbiciu):** $2nd = \left(k + \frac{1}{2}\right)\lambda$ ($k = 0, 1, 2, \dots$),
     - **Wygaszenie (brak odbicia tej barwy):** $2nd = k\lambda$.
     *(Stąd niesamowity fakt: gdy górna część bańki mydlanej ścieńczeje do $d \ll \lambda$, to $2nd \approx 0$ spełnia warunek wygaszenia dla $k = 0$ dla wszystkich barw – tuż przed pęknięciem bańka staje się w tym miejscu zupełnie **czarna**!)*

  2. **Dwie zmiany fazy o $\pi$ (np. powłoka antyrefleksyjna na szkle: $n_1 = 1{,}00 < n \approx 1{,}38 < n_3 \approx 1{,}52$):**
     Zarówno fala 1 (powietrze $\to$ powłoka), jak i fala 2 (powłoka $\to$ szkło) odbijają się od ośrodka gęstszego optycznie, więc **obie** doznają skoku fazy o $\pi$. Skoki fazy wzajemnie się znoszą!
     - **Wzmocnienie:** $2nd = k\lambda$,
     - **Wygaszenie (efekt antyrefleksyjny!):** $2nd = \left(k + \frac{1}{2}\right)\lambda$.
     Najcieńsza możliwa warstwa antyrefleksyjna odpowiada $k = 0$, skąd otrzymujemy słynny warunek **ćwierćfalowy**:

     $$
     2nd_{\min} = \frac{\lambda}{2} \implies d_{\min} = \frac{\lambda}{4n}
     $$
```

Dlaczego nowoczesne okulary korekcyjne i obiektywy aparatów, gdy spojrzymy na nie pod światło, mają lekko zielonkawy lub fioletowo-purpurowy połysk? Ponieważ powłoka antyrefleksyjna o grubości $d_{\min} = \frac{\lambda}{4n}$ wygasza najefektywniej światło ze środka zakresu widzialnego (żółto-zielone, $\lambda \approx 550\ \text{nm}$, na które ludzkie oko jest najczulsze), natomiast fale skrajne – czerwone i fioletowe – nie wygaszają się w $100\%$, więc ich słabe odbicie daje delikatną purpurową poświatę! Z kolei w bańce mydlanej lub plamie oleju na mokrej nawierzchni grubość $d$ zmienia się płynnie z miejsca na miejsce, dzięki czemu w różnych punktach spełniany jest warunek wzmocnienia dla różnych długości fal światła białego – i cała powierzchnia mieni się zmiennymi barwami tęczy.

```recap
title: Narzędzie pomiarowe – przedrostki SI (mili, mikro, nano) i kontrola jednostek
prompt: W zadaniach z optyki falowej długości fal podajemy w nanometrach, rozstaw szczelin w milimetrach, a odległość ekranu w metrach. Przed podstawieniem liczb sprowadź wszystkie wielkości do jednej jednostki (najlepiej do metrów)!
tabs:
  - label: Przedrostki SI w optyce
    text: '$1\ \text{mm} = 10^{-3}\ \text{m}$, $1\ \mu\text{m} = 10^{-6}\ \text{m}$, $1\ \text{nm} = 10^{-9}\ \text{m}$. Zapisuj liczby w notacji naukowej (np. $600\ \text{nm} = 6{,}00 \cdot 10^{-7}\ \text{m}$, $0{,}20\ \text{mm} = 2{,}0 \cdot 10^{-4}\ \text{m}$), aby uniknąć pomyłki o rząd wielkości.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/jednostki-szacowanie-i-niepewnosci-pomiarowe
    linkLabel: Otwórz lekcję o jednostkach SI i szacowaniu
  - label: Współczynnik załamania i długość fali
    text: 'W ośrodku o współczynniku załamania $n$ długość fali wynosi $\lambda_n = \frac{\lambda}{n}$, dlatego droga geometryczna $2d$ odpowiada drodze optycznej $2nd$ w próżni.'
    link: /lekcja/pp2026-lo-4-fizyka-rozszerzony/odbicie-zalamanie-swiatlowod-i-zjawiska-optyczne
    linkLabel: Otwórz lekcję o załamaniu światła
```

## Przykłady rozwiązane krok po kroku

Zastosujmy poznane prawa w trzech kluczowych zadaniach: dla fal dźwiękowych z dwóch głośników, dla doświadczenia Younga oraz dla powłoki antyrefleksyjnej na szkle.

```derivation
title: 'Przykład 1: Interferencja fal dźwiękowych z dwóch spójnych głośników'
intro: 'Dwa niewielkie głośniki $Z_1$ i $Z_2$, zasilane z tego samego generatora w **zgodnej fazie**, emitują falę dźwiękową o częstotliwości $f = 680\ \text{Hz}$ (prędkość dźwięku w powietrzu wynosi $v = 340\ \text{m/s}$). Rozstrzygnij obliczeniowo, czy nastąpi wzmocnienie, czy wygaszenie dźwięku: a) w punkcie $P$ odległym o $r_1 = 3{,}00\ \text{m}$ od głośnika $Z_1$ i o $r_2 = 4{,}25\ \text{m}$ od głośnika $Z_2$, b) w punkcie $Q$ odległym o $r_1'' = 3{,}00\ \text{m}$ od $Z_1$ i o $r_2'' = 4{,}50\ \text{m}$ od $Z_2$.'
idea: 'Najpierw wyznaczamy długość fali dźwiękowej $\lambda = \frac{v}{f}$. Następnie dla każdego punktu obliczamy różnicę dróg $\Delta r = |r_2 - r_1|$ i dzielimy ją przez $\lambda$: liczba całkowita oznacza wzmocnienie, a połówkowa ($k + 0{,}5$) – wygaszenie.'
parts:
  - label: 'a) Analiza interferencji w punkcie P'
    task: '\frac{\Delta r_P}{\lambda} = \;?'
    steps:
      - text: 'Obliczamy długość fali dźwiękowej w powietrzu ze związku falowego $v = \lambda f$:'
        eq: '\lambda = \frac{v}{f}'
        op: 'Podstawiamy $v = 340\ \text{m/s}$ oraz $f = 680\ \text{Hz}$ i kontrolujemy jednostkę'
        why: 'Jednostką wyniku jest $\frac{\text{m/s}}{\text{s}^{-1}} = \text{m}$.'
      - eq: '\lambda = \frac{340\ \text{m/s}}{680\ \text{s}^{-1}} = 0{,}50\ \text{m}'
        op: 'Obliczamy różnicę dróg $\Delta r_P = |r_2 - r_1|$ do punktu $P$'
        why: 'Źródła drgają w zgodnej fazie, więc o typie interferencji decyduje stosunek różnicy dróg do długości fali.'
      - eq: '\Delta r_P = |4{,}25\ \text{m} - 3{,}00\ \text{m}| = 1{,}25\ \text{m}'
        op: 'Dzielimy różnicę dróg $\Delta r_P$ przez długość fali $\lambda = 0{,}50\ \text{m}$'
        why: 'Sprawdzamy, czy $\Delta r_P$ jest całkowitą, czy połówkową wielokrotnością $\lambda$.'
      - eq: '\frac{\Delta r_P}{\lambda} = \frac{1{,}25\ \text{m}}{0{,}50\ \text{m}} = 2{,}5 = 2 + \frac{1}{2}'
        op: 'Zapisujemy warunek dla $k = 2$ i wyciągamy wniosek fizyczny'
        why: 'Nieparzysta wielokrotność połowy długości fali ($5 \cdot \frac{\lambda}{2}$) oznacza spotkanie grzbietu z doliną.'
    final: '\Delta r_P = \left(2 + \frac{1}{2}\right)\lambda \implies \text{wygaszenie (minimum dźwięku)}'
  - label: 'b) Analiza interferencji w punkcie Q'
    task: '\frac{\Delta r_Q}{\lambda} = \;?'
    steps:
      - text: 'Obliczamy różnicę dróg fal biegnących do punktu $Q$:'
        eq: '\Delta r_Q = |4{,}50\ \text{m} - 3{,}00\ \text{m}| = 1{,}50\ \text{m}'
        op: 'Dzielimy otrzymaną różnicę dróg przez długość fali $\lambda = 0{,}50\ \text{m}$'
        why: 'Sprawdzamy wielokrotność długości fali w punkcie $Q$.'
      - eq: '\frac{\Delta r_Q}{\lambda} = \frac{1{,}50\ \text{m}}{0{,}50\ \text{m}} = 3'
        op: 'Zapisujemy wniosek dla $k = 3$'
        why: 'Całkowita wielokrotność długości fali oznacza zgodność faz docierających fal (grzbiet trafia na grzbiet).'
    final: '\Delta r_Q = 3\lambda \implies \text{wzmocnienie (maksimum dźwięku)}'
result: 'Dla fali o długości $\lambda = 0{,}50\ \text{m}$ w punkcie $P$ ($\Delta r_P = 2{,}5\lambda$) fale docierają w przeciwfazie i następuje wygaszenie dźwięku (cisza), natomiast w punkcie $Q$ ($\Delta r_Q = 3\lambda$) docierają w zgodnej fazie i słychać wyraźne wzmocnienie.'
```

```derivation
title: 'Przykład 2: Rozstaw prążków w doświadczeniu Younga i wpływ zmiany λ oraz d'
intro: 'W doświadczeniu Younga wiązka światła z lasera o długości fali $\lambda_1 = 600\ \text{nm}$ pada prostopadle na dwie równoległe szczeliny oddalone od siebie o $d_1 = 0{,}20\ \text{mm}$. Ekran ustawiono w odległości $L = 2{,}0\ \text{m}$ od szczelin. Oblicz: a) odległość $\Delta x_1$ między sąsiednimi jasnymi prążkami na ekranie, b) jak zmieni się rozstaw prążków, jeśli laser zastąpimy niebieskim o długości fali $\lambda_2 = 450\ \text{nm}$ (przy niezmienionych $d_1$ i $L$), c) jak zmieni się rozstaw prążków dla pierwszego lasera ($\lambda_1 = 600\ \text{nm}$), jeśli odległość między szczelinami zmniejszymy dwukrotnie do $d_2 = 0{,}10\ \text{mm}$.'
idea: 'Ponieważ ekran stoi daleko ($d \ll L$) oraz kąty ugięcia są bardzo małe ($\lambda \ll d$, więc $\sin\theta \approx \tan\theta$), stosujemy wzór przybliżony $\Delta x = \frac{\lambda L}{d}$ po uprzednim przeliczeniu wszystkich długości na metry. Zmiany w podpunktach b) i c) analizujemy przez proporcjonalność prostą do $\lambda$ i odwrotną do $d$.'
parts:
  - label: 'a) Odległość między sąsiednimi jasnymi prążkami Δx₁'
    task: '\Delta x_1 = \;?'
    steps:
      - text: 'Sprowadzamy dane do układu SI: $\lambda_1 = 600\ \text{nm} = 6{,}00 \cdot 10^{-7}\ \text{m}$, $d_1 = 0{,}20\ \text{mm} = 2{,}0 \cdot 10^{-4}\ \text{m}$, $L = 2{,}0\ \text{m}$. Zapisujemy wzór Younga:'
        eq: '\Delta x_1 = \frac{\lambda_1 L}{d_1}'
        op: 'Podstawiamy dane w metrach i kontrolujemy wymiar wyniku'
        why: 'Jednostką wyniku jest $\frac{\text{m} \cdot \text{m}}{\text{m}} = \text{m}$; spełnione są zarówno warunek dalekiego ekranu ($d_1 = 2{,}0 \cdot 10^{-4}\ \text{m} \ll L = 2{,}0\ \text{m}$), jak i warunek małych kątów ($\lambda_1 = 6{,}00 \cdot 10^{-7}\ \text{m} \ll d_1$, więc $\sin\theta \approx \tan\theta$).'
      - eq: '\begin{gathered} \Delta x_1 = \frac{6{,}00 \cdot 10^{-7}\ \text{m} \cdot 2{,}0\ \text{m}}{2{,}0 \cdot 10^{-4}\ \text{m}} \\ = 6{,}0 \cdot 10^{-3}\ \text{m} \end{gathered}'
        op: 'Przeliczamy wynik na milimetry'
        why: 'Czynnik $2{,}0$ w liczniku i mianowniku skraca się dokładnie, a $10^{-3}\ \text{m} = 1\ \text{mm}$.'
    final: '\Delta x_1 = 6{,}0\ \text{mm}'
  - label: 'b) Zmiana rozstawu po przejściu na laser niebieski (λ₂ = 450 nm)'
    task: '\Delta x_2 = \;?'
    steps:
      - text: 'Przy stałych $L$ i $d_1$ rozstaw prążków jest wprost proporcjonalny do długości fali ($\Delta x \propto \lambda$):'
        eq: '\frac{\Delta x_2}{\Delta x_1} = \frac{\lambda_2}{\lambda_1}'
        op: 'Wyznaczamy $\Delta x_2$ i podstawiamy $\Delta x_1 = 6{,}0\ \text{mm}$, $\lambda_2 = 450\ \text{nm}$, $\lambda_1 = 600\ \text{nm}$'
        why: 'Nanometry skracają się w ułamku, więc otrzymujemy od razu wynik w milimetrach.'
      - eq: '\Delta x_2 = 6{,}0\ \text{mm} \cdot \frac{450\ \text{nm}}{600\ \text{nm}} = 6{,}0\ \text{mm} \cdot \frac{3}{4}'
        op: 'Wykonujemy mnożenie'
    final: '\Delta x_2 = 4{,}5\ \text{mm} \quad (\text{prążki zagęszczą się o } 25\%)'
  - label: 'c) Zmiana rozstawu po dwukrotnym zmniejszeniu odległości szczelin (d₂ = 0,10 mm)'
    task: '\Delta x_3 = \;?'
    steps:
      - text: 'Przy stałych $\lambda_1$ i $L$ rozstaw prążków jest odwrotnie proporcjonalny do rozstawu szczelin ($\Delta x \propto \frac{1}{d}$):'
        eq: '\frac{\Delta x_3}{\Delta x_1} = \frac{d_1}{d_2}'
        op: 'Wyznaczamy $\Delta x_3$ i podstawiamy $d_1 = 0{,}20\ \text{mm}$ oraz $d_2 = 0{,}10\ \text{mm}$'
        why: 'Zmniejszenie $d$ w mianowniku dwukrotnie powoduje dwukrotny wzrost $\Delta x$.'
      - eq: '\Delta x_3 = 6{,}0\ \text{mm} \cdot \frac{0{,}20\ \text{mm}}{0{,}10\ \text{mm}} = 6{,}0\ \text{mm} \cdot 2'
        op: 'Wykonujemy mnożenie'
    final: '\Delta x_3 = 12\ \text{mm} \quad (\text{prążki rozsuną się } 2\text{-krotnie})'
result: 'Dla lasera $600\ \text{nm}$ prążki leżą co $6{,}0\ \text{mm}$ (dokładnie tak, jak pokazuje powyższa symulacja Younga!). Zamiana na światło niebieskie ($450\ \text{nm}$) zagęszcza prążki do $4{,}5\ \text{mm}$, natomiast dwukrotne zbliżenie szczelin ($d_2 = 0{,}10\ \text{mm}$) dwukrotnie rozsuwa prążki do $12\ \text{mm}$.'
```

```derivation
prediction:
  question: 'Na obu granicach cienkiej powłoki światło odbija się od ośrodka o większym współczynniku załamania. Jaka dodatkowa różnica faz wynika z samych odbić?'
  choices:
    - label: 'Zero'
      correct: true
      feedback: 'Oba odbicia dodają po $\pi$, więc przy odejmowaniu faz te składniki się skracają. Do wygaszenia potrzeba różnicy dróg optycznych $\lambda/2$, czyli $2nd=\lambda/2$ przy padaniu prostopadłym.'
    - label: '$\pi$'
      spoken: 'Pi radianów'
      correct: false
      feedback: 'Taki wynik dałoby odwrócenie fazy tylko na jednej granicy. Porównaj kolejno współczynniki dla powietrza, powłoki i szkła.'
title: 'Przykład 3: Minimalna grubość powłoki antyrefleksyjnej na soczewce okularowej'
intro: 'Soczewkę okularową ze szkła o współczynniku załamania $n_s = 1{,}52$ pokryto cienką powłoką antyrefleksyjną z fluorku magnezu ($\text{MgF}_2$) o współczynniku załamania $n = 1{,}38$. Oblicz minimalną grubość $d_{\min}$ tej powłoki, aby dla światła żółto-zielonego o długości fali w powietrzu $\lambda = 552\ \text{nm}$ padającego prostopadle na soczewkę zaszło całkowite wygaszenie promienia odbitego.'
task: 'd_{\min} = \;?'
idea: 'Sprawdzamy relację współczynników załamania na obu granicach: $1{,}00 < 1{,}38 < 1{,}52$. Na obu granicach następuje zmiana fazy o $\pi$, więc skoki fazy się znoszą i warunek wygaszenia ma postać $2nd = \left(k + \frac{1}{2}\right)\lambda$. Minimalną grubość otrzymujemy dla $k = 0$.'
steps:
  - text: 'Porównujemy współczynniki załamania: $n_{\text{pow}} = 1{,}00 < n = 1{,}38 < n_s = 1{,}52$. Ponieważ obie fale (odbita od górnej i dolnej powierzchni powłoki) odbijają się od ośrodka gęstszego optycznie, obie zmieniają fazę o $\pi$. Zatem o interferencji decyduje wyłącznie różnica dróg optycznych $2nd$. Zapisujemy warunek wygaszenia:'
    eq: '2nd = \left(k + \frac{1}{2}\right)\lambda, \qquad k \in \{0, 1, 2, \dots\}'
    op: 'Dla minimalnej niezerowej grubości $d_{\min}$ wstawiamy najmniejszy rząd $k = 0$'
    why: 'Dla $k = 0$ różnica dróg optycznych wynosi dokładnie pół długości fali ($\frac{\lambda}{2}$), co daje najcieńszą możliwą warstwę.'
  - eq: '2nd_{\min} = \frac{\lambda}{2}'
    op: 'Dzielimy obie strony równania przez $2n$, aby wyznaczyć $d_{\min}$ na literach'
    why: 'Otrzymujemy klasyczny warunek warstwy ćwierćfalowej w ośrodku ($d_{\min} = \frac{\lambda_n}{4}$).'
  - eq: 'd_{\min} = \frac{\lambda}{4n}'
    op: 'Podstawiamy $\lambda = 552\ \text{nm}$ oraz bezwymiarowy współczynnik $n = 1{,}38$'
    why: 'Ponieważ $n$ jest wielkością bezwymiarową, wynik wyjdzie bezpośrednio w nanometrach.'
  - eq: '\begin{gathered} d_{\min} = \frac{552\ \text{nm}}{4 \cdot 1{,}38} \\ = \frac{552\ \text{nm}}{5{,}52} \end{gathered}'
    op: 'Wykonujemy dzielenie'
final: 'd_{\min} = 100\ \text{nm} = 0{,}100\ \mu\text{m}'
result: 'Minimalna grubość powłoki antyrefleksyjnej z fluorku magnezu dla światła $552\ \text{nm}$ wynosi dokładnie $100\ \text{nm}$ (około tysiąca razy mniej niż grubość ludzkiego włosa!).'
```

## Zadania do samodzielnej próby

Rozwiąż samodzielnie poniższe trzy zadania, a dopiero potem odsłoń pełne rozwiązania krok po kroku.

```reveal
title: 'Zadanie 1: Interferencja fal akustycznych i poszukiwanie najniższej częstotliwości wzmocnienia'
prompt: 'Dwa spójne nadajniki fal akustycznych pracujące w **zgodnej fazie** umieszczono w powietrzu (prędkość dźwięku $v = 340\ \text{m/s}$). Czujnik pomiarowy znajduje się w punkcie $P$ odległym o $r_1 = 0{,}85\ \text{m}$ od pierwszego nadajnika i o $r_2 = 1{,}02\ \text{m}$ od drugiego nadajnika. a) Oblicz różnicę dróg $\Delta r$ fal docierających do czujnika. b) Wyznacz najmniejszą częstotliwość $f_{\min} > 0$, przy której czujnik w punkcie $P$ zarejestruje maksimum interferencyjne (wzmocnienie). c) Rozstrzygnij, czy przy częstotliwości ultradźwiękowej $f = 25\ \text{kHz}$ w punkcie $P$ zajdzie wzmocnienie, czy wygaszenie.'
hint: 'Najmniejsza częstotliwość wzmocnienia ($k = 1$) odpowiada największej możliwej długości fali spełniającej warunek $\Delta r = k\lambda$, czyli $\lambda_{\max} = \Delta r$.'
idea: 'Wyznaczamy różnicę dróg $\Delta r$, wiążemy ją z warunkiem wzmocnienia $\Delta r = k\lambda = k\frac{v}{f}$ i badamy rząd interferencji dla $f = 25\ \text{kHz}$.'
parts:
  - label: 'a) Różnica dróg Δr fal docierających do punktu P'
    task: '\Delta r = \;?'
    steps:
      - text: 'Obliczamy wartość bezwzględną różnicy odległości punktu $P$ od obu nadajników:'
        eq: '\Delta r = |r_2 - r_1| = |1{,}02\ \text{m} - 0{,}85\ \text{m}|'
        op: 'Wykonujemy odejmowanie'
    final: '\Delta r = 0{,}17\ \text{m}'
  - label: 'b) Najmniejsza częstotliwość wzmocnienia'
    task: 'f_{\min} = \;?'
    steps:
      - text: 'Zapisujemy warunek wzmocnienia dla źródeł zgodnych w fazie i podstawiamy $\lambda = \frac{v}{f}$:'
        eq: '\Delta r = k\lambda = k\frac{v}{f}, \qquad k \in \{1, 2, 3, \dots\}'
        op: 'Wyznaczamy częstotliwość $f$ na literach (mnożymy przez $f$ i dzielimy przez $\Delta r$)'
        why: 'Dla punktu o $\Delta r > 0$ najmniejszy możliwy rząd wzmocnienia to $k = 1$.'
      - eq: 'f = k\frac{v}{\Delta r}'
        op: 'Wstawiamy $k = 1$, $v = 340\ \text{m/s}$ oraz $\Delta r = 0{,}17\ \text{m}$ i kontrolujemy jednostkę'
        why: 'Jednostką wyniku jest $\frac{\text{m/s}}{\text{m}} = \text{s}^{-1} = \text{Hz}$.'
      - eq: 'f_{\min} = 1 \cdot \frac{340\ \text{m/s}}{0{,}17\ \text{m}}'
        op: 'Wykonujemy dzielenie'
    final: 'f_{\min} = 2000\ \text{Hz} = 2{,}0\ \text{kHz}'
  - label: 'c) Rodzaj interferencji dla częstotliwości f = 25 kHz'
    task: '\frac{\Delta r}{\lambda} = \;?'
    steps:
      - text: 'Obliczamy iloraz $\frac{\Delta r}{\lambda} = \frac{\Delta r \cdot f}{v}$ dla $f = 25\ \text{kHz} = 25\,000\ \text{Hz}$:'
        eq: '\begin{gathered} \frac{\Delta r}{\lambda} = \frac{\Delta r \cdot f}{v} \\ = \frac{0{,}17\ \text{m} \cdot 25\,000\ \text{Hz}}{340\ \text{m/s}} \end{gathered}'
        op: 'Zauważamy, że $\frac{0{,}17}{340} = \frac{1}{2000}$, i wykonujemy dzielenie'
        why: 'Otrzymujemy bezwymiarową liczbę długości fal mieszczących się w różnicy dróg.'
      - eq: '\frac{\Delta r}{\lambda} = \frac{25\,000}{2000} = 12{,}5 = 12 + \frac{1}{2}'
        op: 'Interpretujemy wynik połówkowy'
        why: 'Różnica dróg wynosi $12{,}5\lambda$, więc fale spotykają się w przeciwfazie.'
    final: '\Delta r = \left(12 + \frac{1}{2}\right)\lambda \implies \text{wygaszenie (minimum)}'
result: 'Różnica dróg wynosi $0{,}17\ \text{m}$, najmniejsza częstotliwość wzmocnienia to $2{,}0\ \text{kHz}$, a dla ultradźwięków o częstotliwości $25\ \text{kHz}$ ($\Delta r = 12{,}5\lambda$) w punkcie $P$ następuje wygaszenie.'
```

```reveal
title: 'Zadanie 2: Wyznaczenie długości fali lasera z pomiaru pięciu kolejnych prążków (pułapka maturalna!)'
prompt: 'W doświadczeniu Younga światło nieznanego lasera pada na dwie szczeliny oddalone od siebie o $d = 0{,}250\ \text{mm}$. Na ekranie ustawionym w odległości $L = 2{,}50\ \text{m}$ od szczelin zmierzono odległość między środkiem **pierwszego** a środkiem **piątego** kolejnego jasnego prążka: wyniosła ona $D = 21{,}3\ \text{mm}$. Oblicz długość fali $\lambda$ użytego lasera w nanometrach i określ jego barwę.'
hint: 'Uwaga na liczbę przerw! Między 1. a 5. kolejnym jasnym prążkiem mieszczą się dokładnie **cztery** odstępy $\Delta x$ (a nie pięć!): $D = (5 - 1)\Delta x = 4\Delta x$.'
idea: 'Wyznaczamy najpierw pojedynczy rozstaw prążków $\Delta x = \frac{D}{4}$, a następnie z przekształconego wzoru Younga $\lambda = \frac{\Delta x \cdot d}{L}$ obliczamy długość fali.'
steps:
  - text: 'Wyznaczamy odstęp $\Delta x$ między dwoma sąsiednimi jasnymi prążkami (między pięcioma kolejnymi prążkami leżą $4$ równe odstępy):'
    eq: '\Delta x = \frac{D}{4} = \frac{21{,}3\ \text{mm}}{4} = 5{,}325\ \text{mm} = 5{,}325 \cdot 10^{-3}\ \text{m}'
    op: 'Zapisujemy przybliżony wzór Younga (dla dalekiego ekranu $d \ll L$ oraz małych kątów $D \ll L$, więc $\sin\theta \approx \tan\theta$)'
    why: 'Nie zaokrąglamy jeszcze $\Delta x$, aby zachować dokładność w końcowym wyniku.'
  - eq: '\Delta x = \frac{\lambda L}{d}'
    op: 'Wyznaczamy długość fali $\lambda$ na literach (mnożymy przez $d$ i dzielimy przez $L$)'
    why: 'Zawsze przekształcamy równanie na symbolach przed wstawieniem liczb.'
  - eq: '\lambda = \frac{\Delta x \cdot d}{L}'
    op: 'Sprowadzamy $d = 0{,}250\ \text{mm} = 2{,}50 \cdot 10^{-4}\ \text{m}$ do metrów i podstawiamy wszystkie dane'
    why: 'Jednostką wyniku jest $\frac{\text{m} \cdot \text{m}}{\text{m}} = \text{m}$.'
  - eq: '\begin{gathered} \lambda = \frac{5{,}325 \cdot 10^{-3}\ \text{m} \cdot 2{,}50 \cdot 10^{-4}\ \text{m}}{2{,}50\ \text{m}} \\ = 5{,}325 \cdot 10^{-7}\ \text{m} \end{gathered}'
    op: 'Przeliczamy metry na nanometry ($1\ \text{m} = 10^9\ \text{nm}$) i zaokrąglamy do trzech cyfr znaczących'
    why: 'Czynnik $2{,}5$ w liczniku i mianowniku skraca się dokładnie!'
final: '\lambda \approx 533\ \text{nm} \quad (\text{światło zielone})'
result: 'Długość fali lasera wynosi ok. $533\ \text{nm}$, co odpowiada barwie zielonej (typowy zielony laser diodowy $532\ \text{nm}$). Gdyby omyłkowo podzielono $D$ przez $5$, wyszłoby ok. $426\ \text{nm}$ (fiolet) – błąd aż o $20\%$!'
```

```reveal
title: 'Zadanie 3: Barwa bańki mydlanej w świetle białym'
prompt: 'Światło białe (zakres widzialny $380\text{–}750\ \text{nm}$) pada niemal prostopadle na fragment ścianki bańki mydlanej zawieszonej w powietrzu ($n_{\text{pow}} = 1{,}00$). Grubość błonki w badanym punkcie wynosi $d = 300\ \text{nm}$, a współczynnik załamania roztworu mydła to $n = 1{,}33$. Wyznacz długość fali ze spektrum widzialnego, która ulegnie **najsilniejszemu wzmocnieniu** w świetle odbitym od tego fragmentu bańki.'
hint: 'W bańce mydlanej ($1{,}00 < 1{,}33 > 1{,}00$) zmiana fazy o $\pi$ zachodzi tylko na pierwszej granicy! Dlatego warunek wzmocnienia to $2nd = \left(k + \frac{1}{2}\right)\lambda$. Sprawdź kolejno $k = 0, 1, 2$, aby znaleźć $\lambda$ z przedziału $380\text{–}750\ \text{nm}$.'
idea: 'Wyznaczamy wzór na wzmacniane długości fal $\lambda_k = \frac{2nd}{k + 0{,}5}$ i sprawdzamy kolejne wartości całkowite $k$, wybierając długość fali leżącą w paśmie widzialnym.'
steps:
  - text: 'Na pierwszej granicy (powietrze $\to$ błonka) zachodzi zmiana fazy o $\pi$, a na drugiej (błonka $\to$ powietrze) nie zachodzi. Zapisujemy warunek wzmocnienia:'
    eq: '2nd = \left(k + \frac{1}{2}\right)\lambda, \qquad k \in \{0, 1, 2, \dots\}'
    op: 'Wyznaczamy $\lambda$ na literach i obliczamy licznik $2nd$'
    why: 'Współczynnik $n$ jest bezwymiarowy, więc $2nd$ otrzymujemy bezpośrednio w nanometrach.'
  - eq: '\begin{gathered} \lambda_k = \frac{2nd}{k + 0{,}5} \\ 2nd = 2 \cdot 1{,}33 \cdot 300\ \text{nm} = 798\ \text{nm} \end{gathered}'
    op: 'Sprawdzamy pierwsze rzędy całkowite $k = 0$ oraz $k = 1$'
    why: 'Musimy zweryfikować, który rząd trafia w zakres widzialny $380\text{–}750\ \text{nm}$.'
  - eq: '\begin{gathered} k = 0:\quad \lambda_0 = \frac{798\ \text{nm}}{0{,}5} = 1596\ \text{nm}\ (\text{podczerwień}) \\ k = 1:\quad \lambda_1 = \frac{798\ \text{nm}}{1{,}5} = 532\ \text{nm}\ (\text{zielone!}) \end{gathered}'
    op: 'Dla pewności kontrolujemy także $k = 2$, aby sprawdzić, czy w paśmie widzialnym nie ma drugiego maksimum'
    why: 'Przy grubszych warstwach w zakresie widzialnym może zmieścić się więcej niż jeden rząd.'
  - eq: 'k = 2:\quad \lambda_2 = \frac{798\ \text{nm}}{2{,}5} = 319{,}2\ \text{nm}\ (\text{nadfiolet})'
    op: 'Wskazujemy jedyną długość fali leżącą w przedziale $380\text{–}750\ \text{nm}$'
final: '\lambda = 532\ \text{nm} \quad (\text{barwa zielona})'
result: 'Jedyną długością fali z zakresu widzialnego spełniającą warunek wzmocnienia dla $d = 300\ \text{nm}$ jest $\lambda = 532\ \text{nm}$ (dla $k = 1$), dlatego ten fragment bańki mydlanej w odbitym świetle białym świeci intensywną zielenią!'
```

## Sprawdź się

```quiz
title: 'Sprawdź się: dyfrakcja, interferencja, laser i cienkie warstwy'
questions:
  - question: 'Który zestaw cech najpełniej odróżnia wiązkę światła laserowego od światła zwykłej żarówki wolframowej?'
    options:
      - text: 'Większa prędkość rozchodzenia się w próżni oraz brak ulegania dyfrakcji.'
        feedback: 'Wszystkie fale elektromagnetyczne w próżni biegną z tą samą prędkością $c$, a światło laserowe ulega dyfrakcji bardzo wyraźnie!'
      - text: 'Monochromatyczność, spójność (stała różnica faz) oraz silne skolimowanie (kierunkowość).'
        correct: true
      - text: 'Wyłącznie większa moc świetlna oraz biała barwa widma ciągłego.'
        feedback: 'Typowy wskaźnik laserowy ma moc zaledwie $1\ \text{mW}$ (znacznie mniejszą niż $60$-watowa żarówka) i jest monochromatyczny, a nie biały.'
      - text: 'Fakt, że światło laserowe jest falą podłużną, a światło żarówki falą poprzeczną.'
        feedback: 'Każda fala elektromagnetyczna, w tym światło laserowe i światło żarówki, jest falą poprzeczną.'
    explanation: |
      Światło laserowe jest niemal monochromatyczne (jedna długość fali $\lambda$), spójne (stała różnica faz) oraz skolimowane (bardzo mała rozbieżność wiązki).
  - question: 'Dwa punktowe źródła drgające w zgodnej fazie wysyłają fale spójne o długości $\lambda = 40\ \text{cm}$. W punkcie $P$ odległym o $r_1 = 2{,}10\ \text{m}$ od pierwszego źródła i o $r_2 = 3{,}10\ \text{m}$ od drugiego źródła nastąpi:'
    options:
      - text: 'wzmocnienie fali, ponieważ różnica dróg wynosi $1{,}00\ \text{m}$, czyli liczbę całkowitą metrów.'
        feedback: 'Nie liczy się całkowita liczba metrów, lecz wielokrotność długości fali $\lambda = 0{,}40\ \text{m}$!'
      - text: 'wzmocnienie fali, ponieważ $\frac{\Delta r}{\lambda} = 2{,}0$.'
        feedback: 'Sprawdź dzielenie: $\Delta r = 3{,}10 - 2{,}10 = 1{,}00\ \text{m}$, a $\frac{1{,}00\ \text{m}}{0{,}40\ \text{m}} = 2{,}5$, a nie $2{,}0$.'
      - text: 'częściowe osłabienie fali bez możliwości wygaszenia, bo $\Delta r > \lambda$.'
        feedback: 'Wygaszenie zachodzi dla każdej nieparzystej wielokrotności $\frac{\lambda}{2}$, również dla $\Delta r = 1{,}5\lambda, 2{,}5\lambda, 3{,}5\lambda$ itd.'
      - text: 'wygaszenie fali, ponieważ $\Delta r = 1{,}00\ \text{m} = 2{,}5\lambda = \left(2 + \frac{1}{2}\right)\lambda$.'
        correct: true
    explanation: |
      Różnica dróg wynosi $\Delta r = |3{,}10\ \text{m} - 2{,}10\ \text{m}| = 1{,}00\ \text{m}$. Po podzieleniu przez $\lambda = 0{,}40\ \text{m}$ dostajemy $\frac{\Delta r}{\lambda} = 2{,}5 = 2 + \frac{1}{2}$, co dokładnie spełnia warunek minimum interferencyjnego (wygaszenia).
  - question: 'W doświadczeniu Younga wiązka lasera czerwonego tworzy na ekranie prążki interferencyjne w odstępach $\Delta x = 8{,}0\ \text{mm}$. Jeśli dwukrotnie **zwiększymy** odległość między szczelinami ($d_2 = 2 d_1$) przy niezmienionej długości fali i odległości ekranu, to nowy rozstaw prążków wyniesie:'
    options:
      - text: '$4{,}0\ \text{mm}$'
        correct: true
      - text: '$16\ \text{mm}$'
        feedback: 'Rozstaw prążków $\Delta x \approx \frac{\lambda L}{d}$ jest **odwrotnie** proporcjonalny do $d$ – rozsunięcie szczelin zagęszcza prążki, a nie je rozsuwa!'
      - text: '$8{,}0\ \text{mm}$'
        feedback: 'Odległość szczelin $d$ stoi w mianowniku wzoru $\Delta x \approx \frac{\lambda L}{d}$, więc jej zmiana bezpośrednio wpływa na rozstaw prążków.'
      - text: '$2{,}0\ \text{mm}$'
        feedback: 'We wzorze Younga występuje pierwsza potęga $d$, a nie $d^2$, więc $\Delta x$ maleje $2$-krotnie, a nie $4$-krotnie.'
    explanation: |
      Ze wzoru $\Delta x \approx \frac{\lambda L}{d}$ wynika odwrotna proporcjonalność $\Delta x \propto \frac{1}{d}$. Dwukrotne zwiększenie $d$ zmniejsza rozstaw prążków dwukrotnie: $\Delta x_2 = \frac{8{,}0\ \text{mm}}{2} = 4{,}0\ \text{mm}$.
  - question: 'Dlaczego fale dźwiękowe mowy ludzkiej łatwo docierają za otwarte drzwi pokoju, a światło widzialne z latarki daje na ścianie za drzwiami ostry cień?'
    options:
      - text: 'Fale elektromagnetyczne nie ulegają zjawisku dyfrakcji.'
        feedback: 'Światło ulega dyfrakcji – wystarczy użyć szczeliny lub włosa o grubości porównywalnej z jego długością fali!'
      - text: 'Dźwięk porusza się wolniej niż światło, a wolniejsze fale zawsze silniej się uginają.'
        feedback: 'O sile dyfrakcji nie decyduje sama prędkość fali, lecz stosunek długości fali $\lambda$ do rozmiarów otworu $a$.'
      - text: 'Długość fali dźwięku jest porównywalna z szerokością drzwi, natomiast długość fali światła jest ponad milion razy mniejsza od szerokości drzwi.'
        correct: true
      - text: 'Dźwięk odbija się od cząsteczek powietrza, a światło biegnie w powietrzu bez odbić.'
        feedback: 'Główną przyczyną omijania krawędzi drzwi przez dźwięk jest dyfrakcja wynikająca z porównywalności $\lambda$ i szerokości otworu $a$.'
    explanation: |
      Wyraźna dyfrakcja zachodzi wtedy, gdy długość fali $\lambda$ jest porównywalna z rozmiarami otworu $a$. Dla mowy $\lambda \sim 0{,}5\text{–}1\ \text{m} \approx a_{\text{drzwi}}$, podczas gdy dla światła $\lambda \approx 5 \cdot 10^{-7}\ \text{m} \ll a_{\text{drzwi}}$.
  - question: 'Dlaczego bardzo cienka część bańki mydlanej w powietrzu ($d \ll \lambda$), tuż przed jej pęknięciem, wydaje się w świetle odbitym zupełnie **czarna**?'
    options:
      - text: 'Woda z mydłem pochłania wówczas $100\%$ padającego światła białego.'
        feedback: 'Cieńsza warstwa wody pochłania jeszcze mniej światła niż grubsza – przyczyna jest czysto interferencyjna!'
      - text: 'Różnica dróg optycznych $2nd \approx 0$, a fala odbita od pierwszej granicy doznaje skoku fazy o $\pi$ (w przeciwieństwie do drugiej), więc obie fale znoszą się dla wszystkich barw.'
        correct: true
      - text: 'W tak cienkiej błonce zachodzi całkowite wewnętrzne odbicie wszystkich promieni.'
        feedback: 'Przy padaniu niemal prostopadłym z powietrza do wody ($n_1 < n_2$) całkowite wewnętrzne odbicie w ogóle nie może zajść.'
      - text: 'Długość fali światła w wodzie staje się większa niż grubość bańki i fala nie może do niej wniknąć.'
        feedback: 'Fala przenika przez błonkę (dlatego bańka w tym miejscu jest przezroczysta w świetle przechodzącym!), lecz dwie fale odbite znoszą się wzajemnie.'
    explanation: |
      Dla błonki mydlanej w powietrzu ($1{,}00 < 1{,}33 > 1{,}00$) tylko odbicie od przedniej powierzchni wprowadza zmianę fazy o $\pi$. Gdy $d \to 0$, różnica dróg optycznych $2nd \to 0$, więc dwie fale odbite są w przeciwfazie dla każdej długości fali i wygaszają się nawzajem – nie widać żadnego światła odbitego (plama jest czarna).
```

```callout
kind: podsumowanie
title: Podsumowanie – najkrótsza ściąga z lekcji
text: |
  - **Zasada superpozycji:** wypadkowe wychylenie (lub pole $\vec{E}$) w miejscu nakładania się fal jest równe sumie wychyleń fal składowych; po minięciu się fale biegną dalej bez zakłóceń.
  - **Światło laserowe:** wiązka **monochromatyczna** (jedna $\lambda$), **spójna** (stała różnica faz) i **skolimowana** (bardzo mała rozbieżność).
  - **Dyfrakcja:** ugięcie fali na szczelinie lub przeszkodzie jest wyraźne, gdy rozmiar $a$ jest porównywalny z długością fali $\lambda$; zwężanie szczeliny **poszerza** kąt ugięcia.
  - **Interferencja dwóch fal spójnych (zgodnych w fazie):** wzmocnienie (maksimum) dla $\Delta r = k\lambda$, wygaszenie (minimum) dla $\Delta r = \left(k + \frac{1}{2}\right)\lambda$ ($k = 0, 1, 2, \dots$).
  - **Doświadczenie Younga ($d \ll L$ oraz małe kąty $\theta$, czyli $\lambda \ll d$):** stały rozstaw sąsiednich prążków $\Delta x \approx \frac{\lambda L}{d}$ rośnie z $\lambda$ i $L$, a maleje ze wzrostem odległości szczelin $d$.
  - **Cienkie warstwy:** różnica dróg optycznych przy padaniu prawie prostopadłym wynosi $2nd$, a każde odbicie od ośrodka o **większym** $n$ dodaje zmianę fazy o $\pi$ (odpowiednik $\frac{\lambda}{2}$). Dla powłoki antyrefleksyjnej ($n_{\text{pow}} < n < n_s$) minimalna grubość wygaszająca wynosi $d_{\min} = \frac{\lambda}{4n}$.
```
