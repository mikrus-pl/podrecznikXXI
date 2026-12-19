---
title: 'Zachowanie ładunku, prawo Coulomba i natężenie pola elektrycznego'
requirements: ["VII.1", "VII.2", "VII.3", "VII.4", "VII.5"]
minutes: 50
status: recenzja
goals:
  - zastosujesz zasadę zachowania i kwantowania ładunku do wyznaczania nowych ładunków identycznych kul po zetknięciu oraz liczby przeniesionych elektronów,
  - obliczysz wartość i kierunek siły elektrostatycznej z prawa Coulomba oraz porównasz oddziaływanie elektrostatyczne z grawitacyjnym,
  - zdefiniujesz wektor natężenia pola elektrycznego i opiszesz za pomocą linii pola pole centralne ładunku punktowego, pole na zewnątrz kuli oraz pole jednorodne,
  - wyznaczysz wypadkowe natężenie pola elektrycznego metodą superpozycji wektorowej – zarówno na prostej, jak i na płaszczyźnie.
keywords: [ładunek elektryczny, zasada zachowania ładunku, ładunek elementarny, prawo Coulomba, pole elektryczne, natężenie pola elektrycznego, linie pola, zasada superpozycji, pole jednorodne, pole centralne]
---

## Niewidzialna siła silniejsza od grawitacji biliony bilionów razy

Gdy zdejmujesz zimą wełniany sweter, słyszysz ciche trzaski, a włosy stają dęba i unoszą się w powietrzu wbrew przyciąganiu całej planety Ziemi. Zastanów się przez chwilę nad skalą tego zjawiska: niewielka nadwyżka ładunku elektrycznego zebrana na powierzchni swetra z łatwością pokonuje siłę grawitacji wytwarzaną przez kulę skalno-metalową o masie niemal $6 \cdot 10^{24}\ \text{kg}$!

Skąd bierze się tak gigantyczna przewaga oddziaływania elektrycznego nad grawitacyjnym? Dlaczego w skali codziennej na ogół nie odczuwamy siły elektrostatycznej, skoro właśnie ta siła utrzymuje w całości każdy atom, każdą cząsteczkę wody i organizm człowieka? I jak opisać przestrzeń wokół naładowanej kulki, żeby bez zgadywania przewidzieć siłę działającą na dowolny inny ładunek?

W tej lekcji przejdziesz od zasady zachowania i kwantowania ładunku, przez precyzyjne obliczenia z prawa Coulomba, aż do wektorowego opisu pola elektrycznego i zasady superpozycji – jednego z najważniejszych narzędzi całej fizyki rozszerzonej.

```recap
title: Zanim zaczniesz – przypomnij sobie podstawy elektryzowania, prawa Coulomba i grawitacji
prompt: Rozwiń wybraną kartę, jeśli chcesz szybko odświeżyć wcześniejsze pojęcia przed przejściem do obliczeń wektorowych.
tabs:
  - label: Elektryzowanie i zachowanie ładunku
    text: 'Ładunek elektryczny może być dodatni lub ujemny. W ciałach stałych przemieszczają się wyłącznie swobodne elektrony (ładunek ujemny), a w układzie izolowanym całkowity ładunek nie ulega zmianie.'
    link: /lekcja/pp2026-lo-3-fizyka-podstawowy/elektryzowanie-i-zachowanie-ladunku
    linkLabel: Otwórz lekcję o elektryzowaniu i zachowaniu ładunku
  - label: Prawo Coulomba – podstawy
    text: 'Ładunki jednoimienne odpychają się, a różnoimienne przyciągają siłą wprost proporcjonalną do iloczynu wartości obu ładunków i odwrotnie proporcjonalną do kwadratu odległości między nimi.'
    link: /lekcja/pp2026-lo-3-fizyka-podstawowy/prawo-coulomba-i-grawitacja
    linkLabel: Otwórz lekcję o prawie Coulomba i grawitacji
  - label: Pole elektrostatyczne – intuicja
    text: 'Naładowane ciało zmienia właściwości otaczającej przestrzeni – wytwarza pole elektrostatyczne, które działa siłą na każdy inny ładunek umieszczony w tym polu, także w próżni.'
    link: /lekcja/pp2026-lo-3-fizyka-podstawowy/pole-elektrostatyczne-i-klatka-faradaya
    linkLabel: Otwórz lekcję o polu elektrostatycznym
  - label: Prawo powszechnego ciążenia i pole grawitacyjne
    text: 'Prawo grawitacji $F_{\text{g}} = G\frac{M m}{r^2}$ i natężenie pola grawitacyjnego $\vec{\gamma} = \frac{\vec{F}_{\text{g}}}{m}$ mają identyczną strukturę matematyczną jak prawo Coulomba i natężenie pola elektrycznego.'
    link: /lekcja/pp2026-lo-2-fizyka-rozszerzony/prawo-powszechnego-ciazenia-i-pole-grawitacyjne
    linkLabel: Otwórz lekcję o polu grawitacyjnym
```

## Zasada zachowania i kwantowanie ładunku elektrycznego

Elektryzowanie ciał przez tarcie, dotyk lub indukcję nigdy nie tworzy ładunku „z niczego” ani go nie niszczy. Zawsze polega wyłącznie na **rozdzieleniu** lub **przemieszczeniu** istniejących już cząstek obdarzonych ładunkiem – w przewodnikach metalicznych i ciałach stałych są to elektrony.

Każdy elektron niesie dokładnie taką samą, niepodzielną porcję ujemnego ładunku równą $-e$, a każdy proton – dokładnie taką samą porcję dodatniego ładunku $+e$. Oznacza to, że ładunek elektryczny nie może przyjmować dowolnych wartości ciągłych, lecz jest **skwantowany** (występuje w całkowitych wielokrotnościach ładunku elementarnego $e$).

```callout
kind: definicja
title: Kwantowanie i zasada zachowania ładunku
text: |
  1. **Kwantowanie ładunku:** całkowity ładunek $q$ dowolnego swobodnego ciała jest całkowitą wielokrotnością **ładunku elementarnego** $e$:

     $$
     q = n \cdot e, \qquad n \in \mathbb{Z}, \qquad e = 1{,}602 \cdot 10^{-19}\ \text{C}
     $$

     Nadmiar $N$ elektronów daje ładunek $q = -N e$, a niedobór $N$ elektronów daje ładunek $q = +N e$.
  2. **Zasada zachowania ładunku:** w układzie izolowanym elektrycznie (nie wymieniającym nośników ładunku z otoczeniem) algebraiczna suma ładunków pozostaje stała:

     $$
     q_1 + q_2 + \dots + q_k = q_1' + q_2' + \dots + q_k' = \text{const}
     $$
```

W zadaniach maturalnych bardzo często pojawia się sytuacja zetknięcia dwóch **identycznych kul przewodzących** (o takim samym promieniu i z tego samego przewodnika, umieszczonych z dala od innych ciał naładowanych) obdarzonych ładunkami $q_1$ i $q_2$. Ponieważ swobodne elektrony mogą bez przeszkód przepływać między przewodnikami w czasie styku, a obie kule są geometrycznie identyczne, całkowity ładunek układu rozkłada się po równo między obie kule:

$$
q_1' = q_2' = q' = \frac{q_1 + q_2}{2}
$$

Zwróć uwagę na **znaki** ładunków w liczniku: sumujemy algebraicznie! Jeśli pierwsza kula ma ładunek $+8\ \mu\text{C}$, a druga $-2\ \mu\text{C}$, to całkowity ładunek układu wynosi $+6\ \mu\text{C}$, więc po zetknięciu każda z kul ma ładunek $+3\ \mu\text{C}$.

```callout
kind: uwaga
title: Kiedy ładunek dzieli się dokładnie po połowie?
text: |
  Wzór $q' = \frac{q_1 + q_2}{2}$ działa **wyłącznie** dla dwóch **identycznych** przewodników (np. dwóch metalowych kul o równych promieniach) po ich zetknięciu i rozsunięciu. Jeśli kule mają różne promienie, po zetknięciu osiągną ten sam potencjał elektryczny, ale większa kula zgromadzi większy ładunek. Z kolei dwie kule z izolatora po zetknięciu nie wyrównają ładunku w całej swojej objętości, ponieważ elektrony nie mogą się w nich swobodnie przemieszczać.
```

## Prawo Coulomba – ilościowy opis siły elektrostatycznej

Charles Augustin de Coulomb w 1785 roku użył niezwykle czułej wagi skręceń, aby zmierzyć siłę oddziaływania dwóch małych naładowanych kulek. Okazało się, że oddziaływanie między dwoma nieruchomymi **ładunkami punktowymi** (czyli ciałami naładowanymi o rozmiarach znacznie mniejszych od odległości $r$ między nimi) podlega prawu odwrotnych kwadratów odległości – identycznemu w formie jak prawo grawitacji Newtona.

```callout
kind: definicja
title: Prawo Coulomba w próżni (i z bardzo dobrym przybliżeniem w powietrzu)
text: |
  Dwa nieruchome ładunki punktowe $q_1$ i $q_2$ umieszczone w próżni w odległości $r$ od siebie oddziałują wzdłuż prostej łączącej oba ładunki siłą elektrostatyczną o wartości:

  $$
  F = k_e \frac{|q_1 q_2|}{r^2} = \frac{1}{4\pi \varepsilon_0} \frac{|q_1 q_2|}{r^2}
  $$

  gdzie:
  - **$k_e$** to **stała elektrostatyczna** (stała Coulomba): $k_e = \frac{1}{4\pi \varepsilon_0} \approx 8{,}99 \cdot 10^9\ \frac{\text{N}\cdot\text{m}^2}{\text{C}^2}$,
  - **$\varepsilon_0$** to **przenikalność elektryczna próżni**: $\varepsilon_0 \approx 8{,}85 \cdot 10^{-12}\ \frac{\text{C}^2}{\text{N}\cdot\text{m}^2} = 8{,}85 \cdot 10^{-12}\ \frac{\text{F}}{\text{m}}$.

  Ładunki jednoimienne ($q_1 q_2 > 0$) **odpychają się**, a różnoimienne ($q_1 q_2 < 0$) **przyciągają się**. Siły $\vec{F}_{12}$ i $\vec{F}_{21}$ tworzą parę akcji i reakcji z III zasady dynamiki Newtona: mają identyczne wartości i przeciwne zwroty, a działają na dwa różne ciała.
```

Zestawienie prawa Coulomba z poznanym wcześniej prawem powszechnego ciążenia porządkuje obraz sił działających w przyrodzie – od wnętrza atomu aż po ruch planet.

| Cecha oddziaływania | Prawo powszechnego ciążenia | Prawo Coulomba (w próżni) |
| :--- | :--- | :--- |
| Wzór na wartość siły | $F_{\text{g}} = G \frac{m_1 m_2}{r^2}$ | $F_{\text{e}} = k_e \frac{|q_1 q_2|}{r^2}$ |
| Źródło oddziaływania | masa $m$ (zawsze dodatnia) | ładunek $q$ (dodatni lub ujemny) |
| Charakter siły | wyłącznie przyciąganie | przyciąganie albo odpychanie |
| Stała oddziaływania | $G \approx 6{,}67 \cdot 10^{-11}\ \text{N}\cdot\text{m}^2/\text{kg}^2$ | $k_e \approx 8{,}99 \cdot 10^9\ \text{N}\cdot\text{m}^2/\text{C}^2$ |
| Wpływ ośrodka | brak (grawitacji nie da się ekranować) | silny (jednorodny dielektryk przy stałych ładunkach osłabia siłę $\varepsilon_r$ razy) |
| Rola w przyrodzie | dominuje w skali planet, gwiazd i galaktyk | dominuje w skali atomów, cząsteczek i chemii |

Dlaczego mimo ogromnej wartości stałej $k_e$ ruch planet i gwiazd rządzi się grawitacją, a nie elektrostatyką? Ciała makroskopowe zawierają niemal identyczną liczbę dodatnich protonów i ujemnych elektronów, więc ich wypadkowy ładunek elektryczny znosi się niemal do zera, natomiast masa jest zawsze dodatnia i wyłącznie się sumuje.

Zastosujmy zasadę zachowania ładunku, kwantowanie oraz prawo Coulomba w pierwszym kompletnym przykładzie rachunkowym.

```derivation
title: 'Przykład 1 – zetknięcie dwóch identycznych kul i zmiana siły Coulomba'
intro: 'Dwie identyczne, niewielkie kulki metalowe na izolujących podstawkach umieszczono w próżni w odległości $r = 0{,}30\ \text{m}$ (rozmiary kulek są znacznie mniejsze od $r$, więc stosujemy model ładunków punktowych). Kulce pierwszej nadano ładunek $q_1 = +8{,}0\ \mu\text{C}$, a drugiej $q_2 = -2{,}0\ \mu\text{C}$. Przyjmij $k_e = 8{,}99 \cdot 10^9\ \text{N}\cdot\text{m}^2/\text{C}^2$ oraz $e = 1{,}602 \cdot 10^{-19}\ \text{C}$. Oblicz: a) wartość i charakter siły elektrostatycznej przed zetknięciem, b) ładunek każdej kulki po ich zetknięciu oraz liczbę i kierunek przepływu elektronów, c) wartość i charakter siły elektrostatycznej po ponownym rozsunięciu kulek na odległość $r = 0{,}30\ \text{m}$.'
idea: 'Najpierw stosujemy prawo Coulomba do ładunków początkowych, przeliczając mikrokulomby na kulomby ($1\ \mu\text{C} = 10^{-6}\ \text{C}$). Podczas zetknięcia identycznych przewodników obowiązuje zasada zachowania ładunku i symetria podziału ($q'' = \frac{q_1 + q_2}{2}$), co pozwala obliczyć liczbę przeniesionych elektronów i nową siłę oddziaływania.'
parts:
  - label: 'a) Siła elektrostatyczna przed zetknięciem'
    task: 'F_1 = \,?'
    steps:
      - text: 'Zapisujemy prawo Coulomba dla ładunków $q_1$ i $q_2$ w odległości $r$ oraz kontrolujemy jednostkę SI:'
        eq: '\begin{gathered} F_1 = k_e \frac{|q_1 q_2|}{r^2} \\ [F_1] = \frac{\text{N}\cdot\text{m}^2}{\text{C}^2} \cdot \frac{\text{C}\cdot\text{C}}{\text{m}^2} = \text{N} \end{gathered}'
        op: 'Podstawiamy $k_e = 8{,}99 \cdot 10^9\ \text{N}\cdot\text{m}^2/\text{C}^2$, $|q_1| = 8{,}0 \cdot 10^{-6}\ \text{C}$, $|q_2| = 2{,}0 \cdot 10^{-6}\ \text{C}$ oraz $r = 0{,}30\ \text{m}$'
        why: 'Wartość bezwzględna daje dodatnią wartość siły, a przeciwne znaki ładunków przesądzają, że kulki się przyciągają.'
      - eq: '\begin{gathered} F_1 = 8{,}99 \cdot 10^9 \cdot \frac{8{,}0 \cdot 10^{-6} \cdot 2{,}0 \cdot 10^{-6}}{(0{,}30)^2}\ \text{N} \\ = \frac{8{,}99 \cdot 16 \cdot 10^{9 - 12}}{0{,}09}\ \text{N} = \frac{143{,}84 \cdot 10^{-3}}{0{,}09}\ \text{N} \end{gathered}'
        op: 'Wykonujemy dzielenie $0{,}14384 : 0{,}09$, zachowując zapas cyfr znaczących'
        why: 'Zapisanie dokładniejszej wartości pośredniej chroni przed błędem zaokrąglenia przy porównywaniu sił.'
      - eq: 'F_1 \approx 1{,}598\ \text{N}'
        op: 'Zaokrąglamy wynik do dwóch cyfr znaczących (zgodnie z dokładnością danych $q_1, q_2, r$) i określamy charakter oddziaływania'
        why: 'Dane $8{,}0\ \mu\text{C}$, $-2{,}0\ \mu\text{C}$ oraz $0{,}30\ \text{m}$ mają po dwie cyfry znaczące, a ładunki różnoimienne się przyciągają.'
    final: 'F_1 \approx 1{,}6\ \text{N}\ (\text{przyciąganie})'
  - label: 'b) Nowy ładunek kulek i liczba przeniesionych elektronów'
    task: 'q'' = \,?,\qquad N = \,?'
    steps:
      - text: 'Dla dwóch identycznych, odizolowanych kulek przewodzących całkowity ładunek dzieli się po równo:'
        eq: 'q'' = \frac{q_1 + q_2}{2}'
        op: 'Podstawiamy ze znakami $q_1 = +8{,}0\ \mu\text{C}$ oraz $q_2 = -2{,}0\ \mu\text{C}$'
        why: 'Zasada zachowania ładunku wymaga sumowania algebraicznego ładunków z uwzględnieniem ich znaków.'
      - eq: 'q'' = \frac{+8{,}0\ \mu\text{C} + (-2{,}0\ \mu\text{C})}{2} = +3{,}0\ \mu\text{C}'
        op: 'Wyznaczamy zmianę ładunku na pierwszej kulce ze wzoru $\Delta q_1 = q'' - q_1$'
        why: 'Znak zmiany ładunku wskazuje kierunek przepływu swobodnych elektronów podczas styku.'
      - eq: '\Delta q_1 = +3{,}0\ \mu\text{C} - (+8{,}0\ \mu\text{C}) = -5{,}0\ \mu\text{C} = -5{,}0 \cdot 10^{-6}\ \text{C}'
        op: 'Zapisujemy wzór na liczbę przeniesionych elektronów $N = \frac{|\Delta q_1|}{e}$ i sprawdzamy wymiar ($[N] = \frac{\text{C}}{\text{C}} = 1$)'
        why: 'Skoro ładunek kulki pierwszej zmienił się o $-5{,}0\ \mu\text{C}$, to ujemne elektrony przepłynęły z kulki drugiej na kulkę pierwszą.'
      - eq: '\begin{gathered} N = \frac{|\Delta q_1|}{e} = \frac{5{,}0 \cdot 10^{-6}\ \text{C}}{1{,}602 \cdot 10^{-19}\ \text{C}} \\ \approx 3{,}12 \cdot 10^{13} \end{gathered}'
        op: 'Zaokrąglamy liczbę elektronów do dwóch cyfr znaczących'
    final: '\begin{gathered} q'' = +3{,}0\ \mu\text{C}, \\ N \approx 3{,}1 \cdot 10^{13}\ \text{elektronów (z kulki 2 na kulkę 1)} \end{gathered}'
  - label: 'c) Siła elektrostatyczna po rozsunięciu na tę samą odległość'
    task: 'F_2 = \,?'
    steps:
      - text: 'Obie kulki mają teraz jednakowy ładunek $q''$ w odległości $r$:'
        eq: 'F_2 = k_e \frac{(q'')^2}{r^2}'
        op: 'Podstawiamy $k_e = 8{,}99 \cdot 10^9\ \text{N}\cdot\text{m}^2/\text{C}^2$, $q'' = 3{,}0 \cdot 10^{-6}\ \text{C}$ oraz $r = 0{,}30\ \text{m}$'
        why: 'Kontrola jednostek SI jest identyczna jak w podpunkcie a): $[F_2] = \text{N}$.'
      - eq: 'F_2 = 8{,}99 \cdot 10^9 \cdot \frac{(3{,}0 \cdot 10^{-6})^2}{(0{,}30)^2}\ \text{N}'
        op: 'Obliczamy $(3{,}0 \cdot 10^{-6})^2 = 9{,}0 \cdot 10^{-12}$ oraz dzielimy przez $0{,}09 = 9{,}0 \cdot 10^{-2}$'
        why: 'Czynnik $9{,}0$ w liczniku i mianowniku skraca się dokładnie, co upraszcza rachunek.'
      - eq: '\begin{gathered} F_2 = 8{,}99 \cdot 10^9 \cdot \frac{9{,}0 \cdot 10^{-12}}{9{,}0 \cdot 10^{-2}}\ \text{N} \\ = 8{,}99 \cdot 10^{-1}\ \text{N} = 0{,}899\ \text{N} \end{gathered}'
        op: 'Zaokrąglamy wynik do dwóch cyfr znaczących i określamy zwrot oddziaływania'
        why: 'Obie kulki są teraz naładowane dodatnio (ładunki jednoimienne), więc odpychają się.'
    final: 'F_2 \approx 0{,}90\ \text{N}\ (\text{odpychanie})'
result: 'Po zetknięciu i rozsunięciu kulek charakter oddziaływania odwrócił się z przyciągania na odpychanie, a wartość siły zmalała dokładnie w stosunku $\frac{F_2}{F_1} = \frac{3^2}{8 \cdot 2} = \frac{9}{16} = 0{,}5625$.'
```

## Pole elektryczne i wektor natężenia pola

Prawo Coulomba mówi, z jaką siłą działają na siebie dwa ładunki, ale nie odpowiada na pytanie, jak jeden ładunek „przekazuje” oddziaływanie drugiemu przez próżnię. Współczesna fizyka opisuje przekazywanie oddziaływania elektrycznego dwuetapowo za pomocą pojęcia **pola elektrycznego**:

1. Ładunek źródłowy $Q$ zmienia właściwości otaczającej przestrzeni – wytwarza w każdym jej punkcie **pole elektryczne**.
2. Dowolny inny ładunek $q$ umieszczony w wybranym punkcie odczuwa siłę pochodzącą bezpośrednio od pola w tym właśnie punkcie.

Jak zmierzyć „siłę” samego pola w danym punkcie przestrzeni, nie uzależniając wyniku od tego, jak duży ładunek pomiarowy tam postawimy? Postępujemy dokładnie tak samo jak przy polu grawitacyjnym: wstawiamy w badany punkt mały, **dodatni ładunek próbny** $q_{\text{pr}} > 0$ (tak mały, aby nie zaburzył rozkładu ładunków źródłowych), mierzymy działającą na niego siłę $\vec{F}$ i dzielimy wektor siły przez wartość ładunku próbnego.

```callout
kind: definicja
title: Wektor natężenia pola elektrycznego
text: |
  **Natężeniem pola elektrycznego $\vec{E}$** w danym punkcie przestrzeni nazywamy stosunek wektora siły elektrostatycznej $\vec{F}$ działającej na mały dodatni ładunek próbny $q_{\text{pr}}$ umieszczony w tym punkcie do wartości tego ładunku:

  $$
  \vec{E} = \frac{\vec{F}}{q_{\text{pr}}} \qquad \left[\frac{\text{N}}{\text{C}} = \frac{\text{V}}{\text{m}}\right]
  $$

  - **Kierunek i zwrot wektora $\vec{E}$** są zawsze takie same jak kierunek i zwrot siły działającej na **dodatni** ładunek próbny.
  - Znając wektor $\vec{E}$ w danym punkcie, siłę działającą na dowolny ładunek $q$ (dodatni lub ujemny!) obliczamy z równania:

    $$
    \vec{F} = q \vec{E}
    $$

    Jeśli $q > 0$, wektor $\vec{F}$ ma zwrot **zgodny** z $\vec{E}$. Jeśli $q < 0$ (np. elektron), wektor $\vec{F}$ ma zwrot **przeciwny** do $\vec{E}$!
```

Sprawdź działanie definicji natężenia pola na żywo w interaktywnej scenie. Zwróć uwagę na to, że po usunięciu ładunku próbnego wektory $\vec{E}$ wcale nie znikają – pole jest cechą przestrzeni, a nie miernika!

```scene
experiment: 'Zmień znak próbnika przy tym samym źródle. Która strzałka opisuje własność pola, a która zależy od próbnika?'
model: fizyka/pole-ladunku
title: 'Ładunek próbny: pomiar natężenia pola'
caption: 'Złap mały ładunek próbny i przesuwaj go po stole. Jednostki są umowne: odległość w kratkach stołu, ładunek próbny równy 1, więc liczba „siła” w etykiecie jest zarazem wartością natężenia pola w tym punkcie.'
height: 480
controls:
  - id: zrodlo
    label: Ładunek źródłowy Q
    type: choice
    value: plus
    options:
      - { value: plus, label: dodatni }
      - { value: minus, label: ujemny }
  - { id: probnik, label: Ładunek próbny, type: toggle, value: true }
  - { id: pole, label: Mapa natężenia, type: toggle, value: false }
steps:
  - title: Ładunek źródłowy Q
    text: 'Na stole stoi sam ładunek źródłowy $Q$, dodatni. Wokół niego nic nie widać. Czy w punkcie obok jest pole? Żeby to sprawdzić, trzeba tam coś położyć.'
    focus: zrodlo
    distance: 6
    state: { zrodlo: plus, drugi: brak, probnik: false, pole: false, probniki: false, linie: false, przestrzen: false }
  - title: Kładziemy ładunek próbny
    text: 'Mały dodatni **ładunek próbny** $q_0$ od razu dostaje siłę $\vec{F}$ – żółta strzałka. Natężenie pola w tym punkcie to siła przypadająca na jednostkę ładunku: $E = \frac{F}{q_0}$. Tutaj $q_0 = 1$ (w jednostkach sceny), więc odczyt „siła” to od razu wartość $E$.'
    camera: [0.5, 4.2, 5.6]
    target: [0.6, 0, 0.4]
    state: { zrodlo: plus, drugi: brak, probnik: true, pole: false, probniki: false, linie: false, przestrzen: false }
  - title: Natężenie zależy od miejsca
    text: 'Przeciągaj ładunek próbny. W odległości 1,0 odczyt to 1,00, w odległości 2,0 – 0,25. Tak działa wzór $E = k \frac{\lvert Q \rvert}{r^2}$: dwa razy dalej od ładunku źródłowego pole jest cztery razy słabsze.'
    state: { zrodlo: plus, drugi: brak, probnik: true, pole: false, probniki: false, linie: false, przestrzen: false }
  - title: Pomiar w wielu punktach
    text: 'Rozstawiamy ładunki próbne po całym stole. Każdy pokazuje wektor $\vec{E}$ w swoim punkcie: zwrot od ładunku $Q$, wartość tym większa, im bliżej. (Długości strzałek są złagodzone, żeby było widać także słabe pole z daleka.)'
    state: { zrodlo: plus, drugi: brak, probnik: false, pole: true, probniki: true, linie: false, przestrzen: false }
  - title: Zabieramy ładunki próbne
    text: 'Ładunki próbne znikają, a strzałki zostają. Natężenie $\vec{E}$ opisuje **punkt przestrzeni**, a nie ładunek, którym je mierzymy – pole jest tam także wtedy, gdy nic go nie „czuje”.'
    state: { zrodlo: plus, drugi: brak, probnik: false, pole: true, probniki: false, linie: false, przestrzen: false }
  - title: Ujemny ładunek źródłowy
    text: 'Zmieniamy znak $Q$ na ujemny. Wszystkie wektory $\vec{E}$ zwracają się teraz **do** ładunku, bo $\vec{E}$ pokazuje siłę działającą na dodatni ładunek próbny. Elektron postawiony w tym samym punkcie dostałby siłę o zwrocie przeciwnym do $\vec{E}$.'
    state: { zrodlo: minus, drugi: brak, probnik: true, pole: true, probniki: false, linie: false, przestrzen: false }
parts:
  - id: zrodlo
    name: 'Ładunek źródłowy Q'
    text: 'Wytwarza pole elektrostatyczne. Dodatni jest różowy, ujemny – niebieski; znak zmienisz pod sceną.'
  - id: probnik
    name: 'Ładunek próbny q₀'
    text: 'Mały ładunek dodatni, którym badamy pole – tak mały, żeby sam nie zmieniał tego, co mierzy. Możesz go przeciągać.'
  - id: sila
    name: 'Siła F'
    text: 'Siła działająca na ładunek próbny. Po podzieleniu przez $q_0$ daje natężenie pola w tym punkcie: $E = \frac{F}{q_0}$.'
  - id: pole
    name: Mapa natężenia
    text: 'Wektory $\vec{E}$ w wielu punktach stołu. Dłuższa i jaśniejsza strzałka oznacza silniejsze pole.'
```

### Pole centralne, pole kuli i pole jednorodne

Jeżeli wstawimy wartość siły Coulomba $F = k_e \frac{|Q| q_{\text{pr}}}{r^2}$ do definicji $E = \frac{F}{q_{\text{pr}}}$, ładunek próbny $q_{\text{pr}}$ skraca się i otrzymujemy wzór na **wartość natężenia pola centralnego** wytwarzanego przez pojedynczy ładunek punktowy $Q$ w próżni w odległości $r$ od niego:

$$
E = k_e \frac{|Q|}{r^2} = \frac{1}{4\pi \varepsilon_0} \frac{|Q|}{r^2}
$$

Ten sam wzór ma niezwykle ważne rozszerzenie: **na zewnątrz kuli lub sfery o sferycznie symetrycznym rozkładzie ładunku** (w szczególności na zewnątrz każdej odizolowanej – czyli oddalonej od innych ciał naładowanych – metalowej kuli o promieniu $R$, dla $r \ge R$) pole elektryczne jest **dokładnie takie samo**, jakby cały ładunek $Q$ skupiono w geometrycznym środku kuli! Pamiętaj tylko o tej samej zasadzie co w grawitacji: odległość $r$ mierzymy zawsze **od środka kuli**, więc dla punktu w odległości $h$ od jej powierzchni podstawiamy $r = R + h$.

Dla kontrastu wyobraź sobie dwie duże, równoległe metalowe płyty naładowane równymi co do wartości ładunkami przeciwnych znaków ($+Q$ i $-Q$) – tak zbudowany jest kondensator płaski. W przestrzeni między płytami (gdy odstęp między nimi jest znacznie mniejszy od ich wymiarów liniowych i badamy obszar z dala od krawędzi, pomijając efekty brzegowe) wektor natężenia pola elektrycznego jest **taki sam w każdym punkcie** (ma stałą wartość, ten sam kierunek i ten sam zwrot od płyty dodatniej ku ujemnej):

$$
\vec{E} = \text{const}
$$

Takie pole nazywamy **polem jednorodnym**.

### Linie pola elektrycznego – geometryczna mapa wektora E

Aby szybko wyobrazić sobie pole w całej przestrzeni bez rysowania tysięcy strzałek, Michael Faraday wprowadził **linie pola elektrycznego**. Są to krzywe narysowane według czterech ścisłych reguł:

1. W każdym punkcie wektor natężenia pola $\vec{E}$ jest **styczny** do linii pola przechodzącej przez ten punkt i ma zgodny z nią zwrot.
2. Linie pola elektrostatycznego są **otwarte**: zawsze **wychodzą** z ładunków dodatnich (lub z nieskończoności) i **wchodzą** do ładunków ujemnych (lub biegną do nieskończoności).
3. **Zagęszczenie linii** ilustruje wartość natężenia $E$: tam, gdzie linie biegną gęsto, pole jest silne; tam, gdzie są rzadkie – słabe. W polu jednorodnym linie są prostymi, równoległymi i równoodległymi odcinkami.
4. **Linie pola nigdy się nie przecinają!** Gdyby dwie linie przecięły się w jednym punkcie, musiałyby istnieć dwie różne styczne, czyli dwa różne wektory $\vec{E}$ w tym samym miejscu przestrzeni – co jest fizycznie niemożliwe, bo na ładunek próbny działa dokładnie jedna siła wypadkowa.

Przetestuj przejście od mapy wektorów do linii pola dla pojedynczego ładunku, dipola (plus i minus) oraz pary ładunków jednoimiennych w kolejnej scenie.

```scene
experiment: 'Porównaj pola między ładunkami zgodnych i przeciwnych znaków. Gdzie wektory składowe mogą się znieść?'
model: fizyka/pole-ladunku
title: Linie pola elektrostatycznego
caption: 'Włączaj linie pola i zmieniaj ładunki. Stół pokazuje jeden płaski przekrój pola; ładunki mają jednakowe wartości. Pola jednorodnego (między dwiema płytami) ta scena nie pokazuje.'
height: 500
controls:
  - id: zrodlo
    label: Pierwszy ładunek
    type: choice
    value: plus
    options:
      - { value: plus, label: dodatni }
      - { value: minus, label: ujemny }
  - id: drugi
    label: Drugi ładunek
    type: choice
    value: brak
    options:
      - { value: brak, label: brak }
      - { value: plus, label: dodatni }
      - { value: minus, label: ujemny }
  - { id: probnik, label: Ładunek próbny, type: toggle, value: false }
  - { id: pole, label: Wektory natężenia, type: toggle, value: true }
  - { id: linie, label: Linie pola, type: toggle, value: false }
steps:
  - title: Od wektorów do linii
    text: 'Znasz już mapę wektorów $\vec{E}$ wokół ładunku dodatniego. Teraz łączymy je w ciągłe ścieżki: idziemy zawsze w tę stronę, którą wskazuje wektor. Powstają **linie pola** – proste promienie wychodzące z ładunku $+$.'
    state: { zrodlo: plus, drugi: brak, probnik: false, pole: true, probniki: false, linie: true, przestrzen: false }
  - title: Gęsto znaczy silnie
    text: 'Zostawiamy same linie. Przy ładunku biegną gęsto, dalej się rozchodzą. Przeciągnij ładunek próbny: tam, gdzie linie są gęste, odczyt siły jest duży, a tam, gdzie rzadkie – mały. Strzałka siły leży wzdłuż linii.'
    state: { zrodlo: plus, drugi: brak, probnik: true, pole: false, probniki: false, linie: true, przestrzen: false }
  - title: Ładunek ujemny
    text: 'Zmieniamy znak ładunku. Kształt linii jest ten sam, ale zwrot przeciwny: linie **wchodzą** do ładunku ujemnego, bo dodatni ładunek próbny byłby do niego przyciągany.'
    state: { zrodlo: minus, drugi: brak, probnik: true, pole: false, probniki: false, linie: true, przestrzen: false }
  - title: 'Dipol: plus i minus'
    text: 'Obok ładunku dodatniego stawiamy ujemny. W każdym punkcie oba pola dodają się wektorowo w jedno natężenie wypadkowe. Linie wychodzą z plusa i łukami wchodzą do minusa. Przeciągnij ładunek próbny po jednym z łuków – strzałka siły jest w każdym punkcie **styczna** do linii.'
    state: { zrodlo: plus, drugi: minus, probnik: true, pole: false, probniki: false, linie: true, przestrzen: false }
  - title: Dwa ładunki dodatnie
    text: 'Zamieniamy minus na plus. Linie obu ładunków odginają się od siebie i nigdzie się nie spotykają. Postaw ładunek próbny dokładnie w połowie odległości między ładunkami: dwa jednakowe odpychania mają tam przeciwne zwroty. Co pokazuje odczyt siły?'
    state: { zrodlo: plus, drugi: plus, probnik: true, pole: false, probniki: false, linie: true, przestrzen: false }
  - title: Sprawdź jeszcze raz
    text: 'W połowie drogi między jednakowymi ładunkami odczyt spada prawie do zera – dokładnie w środku natężenie wypadkowe wynosi zero. Włącz „Wektory natężenia” i porównaj oba rysunki tego samego pola: w każdym punkcie jest dokładnie jeden wektor $\vec{E}$ i przechodzi przez niego co najwyżej jedna linia.'
    state: { zrodlo: plus, drugi: plus, probnik: true, pole: true, probniki: false, linie: true, przestrzen: false }
parts:
  - id: zrodlo
    name: Pierwszy ładunek
    text: 'Źródło pola. Z ładunku dodatniego linie wychodzą, do ujemnego wchodzą.'
  - id: drugi
    name: Drugi ładunek
    text: 'Ma taką samą wartość jak pierwszy. Pola obu ładunków dodają się wektorowo w każdym punkcie.'
  - id: probnik
    name: Ładunek próbny
    text: 'Mały ładunek dodatni. Siła, która na niego działa, jest styczna do linii pola przechodzącej przez jego położenie.'
  - id: sila
    name: Siła
    text: 'Siła działająca na ładunek próbny: ma zwrot wektora $\vec{E}$ w tym punkcie.'
  - id: pole
    name: Wektory natężenia
    text: 'Wektor $\vec{E}$ w wielu punktach stołu. W każdym punkcie jest dokładnie jeden.'
  - id: linie
    name: Linie pola
    text: 'Ścieżki, do których wektory $\vec{E}$ są wszędzie styczne. Ich gęstość mówi o wartości natężenia: gęsto – pole silne, rzadko – słabe.'
```

**Sprawdź na modelu.** Umieść próbnik między dwoma jednakowymi ładunkami. Przewidź, jak zmieni się pole w połowie odległości po odwróceniu znaku jednego z nich.

## Zasada superpozycji pól elektrycznych

Co zrobić, gdy w przestrzeni znajduje się nie jeden, lecz dwa, trzy lub więcej ładunków źródłowych $Q_1, Q_2, \dots, Q_n$? Każdy ładunek wytwarza swoje pole elektryczne niezależnie od obecności pozostałych, a wypadkowe natężenie pola elektrycznego w dowolnym punkcie przestrzeni jest **sumą wektorową** natężeń pól pochodzących od każdego źródła z osobna:

$$
\vec{E}_{\text{wyp}} = \vec{E}_1 + \vec{E}_2 + \dots + \vec{E}_n
$$

```callout
kind: zapamietaj
title: Żelazna procedura superpozycji wektorowej
text: |
  Nigdy nie dodawaj ani nie odejmuj wartości $E_1$ i $E_2$ „na ślepo” z użyciem znaków ładunków! Stosuj zawsze trzy kroki:
  1. **Wyznacz kierunek i zwrot każdego wektora z osobna:** wyobraź sobie mały **dodatni** ładunek próbny w badanym punkcie. Od ładunku źródłowego dodatniego rysuj strzałkę **od** niego, a od ujemnego – **ku** niemu.
  2. **Oblicz wartości** $E_1 = k_e\frac{|Q_1|}{r_1^2}$, $E_2 = k_e\frac{|Q_2|}{r_2^2}$ (z wartością bezwzględną ładunku!).
  3. **Dodaj wektory geometrycznie lub przez składowe:** jeśli leżą na jednej prostej, dodajesz wartości przy zgodnych zwrotach i odejmujesz przy przeciwnych; jeśli tworzą kąt, rozkładasz je na osie $x$ i $y$, sumujesz składowe ($E_x = E_{1x} + E_{2x}$, $E_y = E_{1y} + E_{2y}$) i liczysz długość z twierdzenia Pitagorasa $E_{\text{wyp}} = \sqrt{E_x^2 + E_y^2}$.
```

### Przypadek 1: punkt zerowego natężenia na prostej (ładunki różnoimienne)

Gdy szukamy punktu, w którym $\vec{E}_{\text{wyp}} = \vec{0}$ na prostej łączącej dwa ładunki, musimy **zawsze najpierw ustalić fizycznie, w którym z trzech obszarów prostej oba wektory mają przeciwne zwroty**. Dopiero potem piszemy równanie na wartości $E_1 = E_2$.

```recap
title: Równania wymierne, kwadratowe i sprytne pierwiastkowanie
prompt: Otwórz wybraną kartę, jeśli chcesz przypomnieć sobie, jak rozwiązywać równania z niewiadomą w kwadracie w mianowniku bez długich obliczeń delty.
tabs:
  - label: Równania kwadratowe i układy równań
    text: 'Równanie kwadratowe $a x^2 + b x + c = 0$ ma dwa pierwiastki dla $\Delta > 0$, ale w fizyce zawsze sprawdzamy warunek geometryczny (np. $x > 0$ i przeciwne zwroty wektorów), aby odrzucić rozwiązanie niefizyczne.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Otwórz lekcję o równaniach kwadratowych
  - label: Równania wymierne i pierwiastkowanie dodatnich stron
    text: 'Jeśli obie strony równania $\frac{A}{(d + x)^2} = \frac{B}{x^2}$ są ściśle dodatnie ($A, B, x, d + x > 0$), spierwiastkowanie obu stron bezpośrednio sprowadza je do równania liniowego $\frac{\sqrt{A}}{d + x} = \frac{\sqrt{B}}{x}$!'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-wymierne-i-dziedzina
    linkLabel: Otwórz lekcję o równaniach wymiernych
```

Zobaczmy, jak czysto i bezbłędnie działa to rozumowanie dla pary ładunków różnoimiennych.

```derivation
prediction:
  question: 'W którym obszarze wypadkowe pole ładunków $+4$ i $-1$ μC może się zerować?'
  choices:
    - label: 'Między A i B'
      correct: false
      feedback: 'Połóż tam dodatni ładunek próbny. A go odpycha, B przyciąga. Obie siły działają w prawo. Sprawdź obszar za słabszym ładunkiem.'
    - label: 'Na prawo od B'
      correct: true
      feedback: 'Po tej stronie wektory są przeciwne, a słabszy ładunek jest bliżej. Równość modułów wymaga, by odległość od A była dwa razy większa niż od B.'
  figure:
    model: fizyka/zero-pola
    alt: 'Wkłady dwóch ładunków i wypadkowe pole w punkcie na wspólnej osi.'
title: 'Przykład 2 – punkt zerowego natężenia pola dla dwóch ładunków różnoimiennych'
intro: 'W próżni w punktach $A$ (po lewej stronie) i $B$ (po prawej stronie) odległych od siebie o $d = 0{,}60\ \text{m}$ umieszczono nieruchome ładunki punktowe $q_1 = +4{,}0\ \mu\text{C}$ (w punkcie $A$) oraz $q_2 = -1{,}0\ \mu\text{C}$ (w punkcie $B$). Wyznacz położenie punktu $P$ na prostej $AB$, w którym wypadkowe natężenie pola elektrycznego wynosi zero ($\vec{E}_{\text{wyp}} = \vec{0}$).'
task: '\begin{gathered} q_1 = +4{,}0\ \mu\text{C},\quad q_2 = -1{,}0\ \mu\text{C}, \\ d = 0{,}60\ \text{m},\quad \vec{E}_1 + \vec{E}_2 = \vec{0} \end{gathered}'
idea: 'Najpierw sprawdzamy zwroty wektorów $\vec{E}_1$ i $\vec{E}_2$ w trzech obszarach prostej $AB$: na lewo od $A$, między $A$ i $B$ oraz na prawo od $B$. Wybieramy jedyny obszar, w którym wektory mogą się znieść, zapisujemy równość ich wartości $E_1 = E_2$ i rozwiązujemy równanie przez spierwiastkowanie dodatnich stron.'
steps:
  - text: 'Analizujemy zwroty wektorów $\vec{E}_1$ (od dodatniego $q_1$) i $\vec{E}_2$ (ku ujemnemu $q_2$) w trzech obszarach prostej $AB$ (przyjmujemy, że $A$ leży na lewo od $B$): między $A$ i $B$ oba wektory celują w prawo (nie mogą się znieść!). Na zewnątrz odcinka $AB$ mają przeciwne zwroty, ale na lewo od $A$ każdy punkt leży bliżej większego co do wartości ładunku $|q_1| = 4|q_2|$, więc tam zawsze $E_1 > E_2$. Jedyny możliwy obszar leży **na prawo od punktu $B$**, w odległości $x > 0$ od $B$ (czyli $d + x$ od $A$). Zapisujemy warunek $E_1 = E_2$:'
    eq: 'k_e \frac{|q_1|}{(d + x)^2} = k_e \frac{|q_2|}{x^2}'
    op: 'Dzielimy obie strony przez stałą $k_e > 0$ i podstawiamy stosunek wartości ładunków $|q_1| = 4|q_2|$'
    why: 'Wartość bezwzględna i stosunek ładunków sprawiają, że ani stała $k_e$, ani jednostka mikrokulomb nie wpływają na położenie punktu $P$.'
  - eq: '\frac{4 |q_2|}{(d + x)^2} = \frac{|q_2|}{x^2}'
    op: 'Dzielimy obie strony przez $|q_2| > 0$'
    why: 'Zostaje czyste równanie geometryczne z dodatnimi wielkościami po obu stronach.'
  - eq: '\frac{4}{(d + x)^2} = \frac{1}{x^2}'
    op: 'Wyciągamy pierwiastek kwadratowy z obu stron (ponieważ $x > 0$ i $d + x > 0$)'
    why: 'Dla dodatnich mianowników $\sqrt{(d + x)^2} = d + x$ oraz $\sqrt{x^2} = x$. Unikamy błędu z pozornym pierwiastkiem leżącym między $A$ i $B$, gdzie zwroty pól są zgodne!'
  - eq: '\frac{2}{d + x} = \frac{1}{x}'
    op: 'Mnożymy na krzyż przez dodatni iloczyn $x(d + x)$'
    why: 'Otrzymujemy proste równanie liniowe względem szukanej odległości $x$.'
  - eq: '2 x = d + x'
    op: 'Odejmujemy $x$ od obu stron i kontrolujemy jednostkę ($[x] = [d] = \text{m}$)'
    why: 'Wyznaczamy wzór końcowy na literach przed podstawieniem danych.'
  - eq: 'x = d'
    op: 'Podstawiamy $d = 0{,}60\ \text{m}$ oraz obliczamy odległość od punktu $A$: $r_1 = d + x$'
    why: 'Sprawdźmy wynik: w odległości $2$ razy większej od $4$ razy silniejszego ładunku pole maleje $2^2 = 4$ razy, więc $E_1 = E_2$ zgadza się idealnie!'
  - eq: 'x = 0{,}60\ \text{m}, \qquad r_1 = d + x = 1{,}20\ \text{m}'
    op: 'Formułujemy pełną odpowiedź z jednoznacznym wskazaniem strony prostej'
final: '\begin{gathered} x = 0{,}60\ \text{m na zewnątrz odcinka } AB\text{ po stronie punktu } B \\ (\text{czyli na prawo od } B,\ 1{,}20\ \text{m od punktu } A) \end{gathered}'
result: 'Dla ładunków **różnoimiennych** punkt zerowego natężenia leży zawsze **na zewnątrz** odcinka $AB$, po stronie ładunku o **mniejszej wartości bezwzględnej**. Gdyby ładunki różnoimienne miały równe wartości ($|q_1| = |q_2|$), takiego punktu na prostej w skończonej odległości w ogóle by nie było!'
```

### Przypadek 2: superpozycja wektorów pola na płaszczyźnie

Gdy ładunki i badany punkt nie leżą na jednej prostej, wektory $\vec{E}_1$ i $\vec{E}_2$ tworzą ze sobą pewien kąt. Najbezpieczniejszą i najbardziej uniwersalną metodą (działającą dla dowolnej liczby ładunków i dowolnych kątów) jest rozkład wektorów na składowe w prostokątnym układzie współrzędnych $(x, y)$.

```recap
title: Rozkład wektorów na składowe i trygonometria kąta ostrego
prompt: Jeśli potrzebujesz odświeżyć rzutowanie wektora na osie x i y albo wartości sinusa i cosinusa dla 60°, otwórz jedną z kart.
tabs:
  - label: Wektory i rozkład na składowe
    text: 'Wektor $\vec{A}$ nachylony pod kątem $\alpha$ do osi $x$ ma składowe $A_x = \pm A\cos\alpha$ i $A_y = \pm A\sin\alpha$ (znaki dobieramy według ćwiartki układu). Wartość sumy wektorów obliczamy ze wzoru $A = \sqrt{A_x^2 + A_y^2}$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/wektory-i-rozkladanie-na-skladowe
    linkLabel: Otwórz lekcję o wektorach i rozkładzie na składowe
  - label: Sinus i cosinus kątów 30°, 45° i 60°
    text: 'W trójkącie równobocznym każdy kąt wewnętrzny ma $60^\circ$. Pamiętaj dokładne wartości: $\cos 60^\circ = \frac{1}{2}$ oraz $\sin 60^\circ = \frac{\sqrt{3}}{2}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: Otwórz lekcję o trygonometrii kąta ostrego
```

Przeanalizujmy klasyczne maturalne zadanie z trójkątem równobocznym.

```derivation
title: 'Przykład 3 – wektor natężenia pola w wierzchołku trójkąta równobocznego'
intro: 'W dwóch dolnych wierzchołkach $A$ (lewy) i $B$ (prawy) trójkąta równobocznego o boku $a = 0{,}20\ \text{m}$ umieszczono w próżni ładunki punktowe $q_1 = +2{,}0\ \mu\text{C}$ oraz $q_2 = -2{,}0\ \mu\text{C}$. Przyjmij $k_e = 8{,}99 \cdot 10^9\ \text{N}\cdot\text{m}^2/\text{C}^2$. Wyznacz wartość, kierunek i zwrot wypadkowego wektora natężenia pola elektrycznego $\vec{E}_{\text{wyp}}$ w trzecim (górnym) wierzchołku $C$ tego trójkąta.'
task: '\begin{gathered} a = 0{,}20\ \text{m},\quad q_1 = +2{,}0\ \mu\text{C}, \\ q_2 = -2{,}0\ \mu\text{C},\quad \vec{E}_{\text{wyp}}(C) = \,? \end{gathered}'
idea: 'Oba ładunki mają równe wartości bezwzględne $|q_1| = |q_2| = q$ i leżą w tej samej odległości $a$ od wierzchołka $C$, więc wartości pól $E_1$ i $E_2$ są jednakowe. Ustawiamy oś $x$ poziomo w prawo (równolegle do boku $AB$) i oś $y$ pionowo w górę, a następnie rozkładamy $\vec{E}_1$ i $\vec{E}_2$ na składowe.'
steps:
  - text: 'Wyznaczamy wspólną wartość $E_0 = E_1 = E_2$ natężenia pola od każdego z ładunków w wierzchołku $C$ (odległość $r_1 = r_2 = a$):'
    eq: 'E_1 = E_2 = E_0 = k_e \frac{|q|}{a^2}'
    op: 'Ustalamy zwroty wektorów $\vec{E}_1$ i $\vec{E}_2$ w punkcie $C$ i zapisujemy ich rzuty na osie $x$ (w prawo) oraz $y$ (w górę)'
    why: 'Wektor $\vec{E}_1$ (od $+q$ w $A$) biegnie wzdłuż boku $AC$ w prawo i w górę pod kątem $60^\circ$ nad osią $x$. Wektor $\vec{E}_2$ (ku $-q$ w $B$) biegnie wzdłuż boku $CB$ w prawo i w dół pod kątem $60^\circ$ pod osią $x$.'
  - eq: '\begin{gathered} E_{1x} = +E_0 \cos 60^\circ,\qquad E_{1y} = +E_0 \sin 60^\circ \\ E_{2x} = +E_0 \cos 60^\circ,\qquad E_{2y} = -E_0 \sin 60^\circ \end{gathered}'
    op: 'Dodajemy algebraicznie odpowiednie składowe obu wektorów, aby otrzymać składowe pola wypadkowego $E_x$ i $E_y$'
    why: 'Z symetrii rysunku składowe pionowe są równe co do wartości i przeciwnie skierowane, więc znoszą się dokładnie do zera!'
  - eq: '\begin{gathered} E_x = E_{1x} + E_{2x} = 2 E_0 \cos 60^\circ = 2 E_0 \cdot \frac{1}{2} = E_0 \\ E_y = E_{1y} + E_{2y} = E_0 \sin 60^\circ - E_0 \sin 60^\circ = 0 \end{gathered}'
    op: 'Obliczamy wartość wektora wypadkowego $E_{\text{wyp}} = \sqrt{E_x^2 + E_y^2}$, podstawiamy wzór na $E_0$ i kontrolujemy jednostkę SI'
    why: 'Skoro $E_y = 0$ i $E_x = E_0 > 0$, wektor wypadkowy jest skierowany ściśle poziomo w prawo (równolegle do odcinka $AB$, od $A$ ku $B$), a jego wartość jest równa $E_0$.'
  - eq: '\begin{gathered} E_{\text{wyp}} = \sqrt{E_x^2 + E_y^2} = \sqrt{E_0^2 + 0^2} = k_e \frac{|q|}{a^2} \\ [E_{\text{wyp}}] = \frac{\text{N}\cdot\text{m}^2}{\text{C}^2} \cdot \frac{\text{C}}{\text{m}^2} = \frac{\text{N}}{\text{C}} \end{gathered}'
    op: 'Podstawiamy $k_e = 8{,}99 \cdot 10^9\ \text{N}\cdot\text{m}^2/\text{C}^2$, $|q| = 2{,}0 \cdot 10^{-6}\ \text{C}$ oraz $a = 0{,}20\ \text{m}$'
    why: 'Warto zauważyć, że kąt między $\vec{E}_1$ i $\vec{E}_2$ wynosi $120^\circ$, a suma dwóch równych wektorów pod kątem $120^\circ$ ma zawsze wartość równą jednemu z nich.'
  - eq: '\begin{gathered} E_{\text{wyp}} = \frac{8{,}99 \cdot 10^9 \cdot 2{,}0 \cdot 10^{-6}}{(0{,}20)^2}\ \frac{\text{N}}{\text{C}} \\ = \frac{17{,}98 \cdot 10^3}{0{,}04}\ \frac{\text{N}}{\text{C}} = 4{,}495 \cdot 10^5\ \frac{\text{N}}{\text{C}} \end{gathered}'
    op: 'Zaokrąglamy wynik do dwóch cyfr znaczących i podajemy kierunek oraz zwrot'
final: '\begin{gathered} E_{\text{wyp}} \approx 4{,}5 \cdot 10^5\ \text{N/C}, \\ \text{kierunek równoległy do boku } AB,\text{ zwrot od } A \text{ ku } B \end{gathered}'
result: 'Dzięki rozkładowi na składowe unikasz zgadywania: dwa pola o wartościach po $4{,}5 \cdot 10^5\ \text{N/C}$ dodane wektorowo pod kątem $120^\circ$ nie dają ani $9{,}0 \cdot 10^5\ \text{N/C}$, ani $0$, lecz dokładnie $4{,}5 \cdot 10^5\ \text{N/C}$ równolegle do podstawy trójkąta!'
```

## Zadania do samodzielnej próby

Rozwiąż poniższe trzy zadania samodzielnie na kartce, wyprowadzając najpierw wzory na literach i kontrolując jednostki SI. Dopiero potem odsłoń pełne kroki.

```reveal
title: 'Zadanie 1 – siła Coulomba kontra grawitacja w atomie wodoru'
prompt: 'W najprostszym modelu atomu wodoru elektron ($q_e = -e$, $m_e = 9{,}11 \cdot 10^{-31}\ \text{kg}$) znajduje się w odległości $r = 5{,}29 \cdot 10^{-11}\ \text{m}$ od protonu ($q_p = +e$, $m_p = 1{,}67 \cdot 10^{-27}\ \text{kg}$). Przyjmij $e = 1{,}602 \cdot 10^{-19}\ \text{C}$, $k_e = 8{,}99 \cdot 10^9\ \text{N}\cdot\text{m}^2/\text{C}^2$ oraz $G = 6{,}67 \cdot 10^{-11}\ \text{N}\cdot\text{m}^2/\text{kg}^2$. Oblicz: a) wartość siły przyciągania elektrostatycznego $F_{\text{e}}$ między protonem a elektronem, b) iloraz siły elektrostatycznej do siły grawitacji $\frac{F_{\text{e}}}{F_{\text{g}}}$ i wyjaśnij, czy ten iloraz zależy od odległości $r$.'
hint: 'W podpunkcie a) wstaw $|q_p q_e| = e^2$ do prawa Coulomba. W podpunkcie b) podziel wzory na literach przed podstawieniem liczb – kwadrat odległości $r^2$ skróci się całkowicie!'
idea: 'Porównanie dwóch podstawowych sił przyrody pokazuje liczbowo, dlaczego w fizyce atomowej i chemii można całkowicie zaniedbać grawitację między elektronem a jądrem.'
parts:
  - label: 'a) Wartość siły elektrostatycznej w atomie wodoru'
    task: 'F_{\text{e}} = \,?'
    steps:
      - text: 'Zapisujemy prawo Coulomba dla protonu i elektronu ($|q_p| = |q_e| = e$):'
        eq: 'F_{\text{e}} = k_e \frac{e^2}{r^2}'
        op: 'Podstawiamy dane w jednostkach SI (jednostka $\frac{\text{N}\cdot\text{m}^2}{\text{C}^2}\cdot\frac{\text{C}^2}{\text{m}^2} = \text{N}$)'
        why: 'Zgrupowanie potęg dziesięciu oddzielnie od liczb dziesiętnych chroni przed błędem w wykładniku.'
      - eq: '\begin{gathered} F_{\text{e}} = 8{,}99 \cdot 10^9 \cdot \frac{(1{,}602 \cdot 10^{-19})^2}{(5{,}29 \cdot 10^{-11})^2}\ \text{N} \\ = \frac{8{,}99 \cdot 2{,}566 \cdot 10^{9 - 38}}{27{,}98 \cdot 10^{-22}}\ \text{N} \end{gathered}'
        op: 'Obliczamy licznik i mianownik oraz odejmujemy wykładniki potęg dziesięciu ($-29 - (-22) = -7$)'
        why: 'Wartość siły jest mała w skali makroskopowej, ale dla niezwykle lekkiego elektronu daje gigantyczne przyspieszenie.'
      - eq: 'F_{\text{e}} = \frac{23{,}07 \cdot 10^{-29}}{27{,}98 \cdot 10^{-22}}\ \text{N} \approx 0{,}8245 \cdot 10^{-7}\ \text{N}'
        op: 'Zapisujemy wynik w notacji naukowej z trzema cyframi znaczącymi'
    final: 'F_{\text{e}} \approx 8{,}24 \cdot 10^{-8}\ \text{N}'
  - label: 'b) Stosunek siły elektrostatycznej do grawitacyjnej'
    task: '\frac{F_{\text{e}}}{F_{\text{g}}} = \,?'
    steps:
      - text: 'Dzielimy stronami wzór Coulomba przez wzór na siłę grawitacji:'
        eq: '\frac{F_{\text{e}}}{F_{\text{g}}} = \frac{k_e \frac{e^2}{r^2}}{G \frac{m_p m_e}{r^2}}'
        op: 'Skracamy $r^2$ w liczniku i mianowniku'
        why: 'Oba prawa są prawami odwrotnych kwadratów odległości, więc stosunek sił jest stałą liczbą niezależną od odległości $r$ między cząstkami!'
      - eq: '\frac{F_{\text{e}}}{F_{\text{g}}} = \frac{k_e e^2}{G m_p m_e}'
        op: 'Podstawiamy wartości stałych w jednostkach SI (jednostki $\text{N}\cdot\text{m}^2$ w liczniku i mianowniku skracają się)'
        why: 'Otrzymujemy bezwymiarowy iloraz pokazujący względną moc obu oddziaływań.'
      - eq: '\begin{gathered} \frac{F_{\text{e}}}{F_{\text{g}}} = \frac{8{,}99 \cdot 10^9 \cdot (1{,}602 \cdot 10^{-19})^2}{6{,}67 \cdot 10^{-11} \cdot 1{,}67 \cdot 10^{-27} \cdot 9{,}11 \cdot 10^{-31}} \\ = \frac{2{,}3072 \cdot 10^{-28}}{1{,}0148 \cdot 10^{-67}} \approx 2{,}274 \cdot 10^{39} \end{gathered}'
        op: 'Zaokrąglamy wynik do trzech cyfr znaczących'
    final: '\frac{F_{\text{e}}}{F_{\text{g}}} \approx 2{,}27 \cdot 10^{39}\ (\text{nie zależy od } r)'
result: 'Oddziaływanie elektrostatyczne między protonem a elektronem jest ponad $2 \cdot 10^{39}$ razy silniejsze niż ich wzajemne przyciąganie grawitacyjne – w każdej odległości $r$!'
```

```reveal
title: 'Zadanie 2 – punkt zerowego natężenia między dwoma ładunkami jednoimiennymi'
prompt: 'W próżni w punktach $A$ i $B$ odległych o $d = 0{,}80\ \text{m}$ umieszczono dwa dodatnie ładunki punktowe $q_1 = +9{,}0\ \text{nC}$ (w punkcie $A$) oraz $q_2 = +1{,}0\ \text{nC}$ (w punkcie $B$). Wyznacz odległość $x$ od punktu $A$ punktu $P$ leżącego na prostej $AB$, w którym wypadkowe natężenie pola elektrycznego jest równe zeru.'
hint: 'Tym razem oba ładunki są jednoimienne (dodatnie). Sprawdź zwroty wektorów $\vec{E}_1$ i $\vec{E}_2$ między ładunkami oraz na zewnątrz odcinka $AB$ – okaże się, że szukany punkt leży WEWNĄTRZ odcinka $AB$, bliżej mniejszego ładunku!'
idea: 'Dla dwóch ładunków dodatnich wektory natężenia pola mają przeciwne zwroty wyłącznie na odcinku łączącym oba ładunki ($0 < x < d$). Porównujemy wartości $E_1 = E_2$ i pierwiastkujemy obie dodatnie strony.'
parts:
  - task: 'q_1 = +9{,}0\ \text{nC},\quad q_2 = +1{,}0\ \text{nC},\quad d = 0{,}80\ \text{m},\quad x = \,?'
    steps:
      - text: 'Na zewnątrz odcinka $AB$ pola obu dodatnich ładunków są skierowane w tę samą stronę, więc nie mogą się znieść. Między $A$ i $B$ pole $\vec{E}_1$ celuje w stronę $B$, a $\vec{E}_2$ w stronę $A$. W odległości $x$ od $A$ (i $d - x$ od $B$, gdzie $0 < x < d$) zapisujemy warunek $E_1 = E_2$:'
        eq: 'k_e \frac{q_1}{x^2} = k_e \frac{q_2}{(d - x)^2}'
        op: 'Dzielimy obie strony przez $k_e > 0$ i podstawiamy $q_1 = 9\,q_2$'
        why: 'Ładunek $q_2$ skraca się całkowicie, a w równaniu zostaje tylko stosunek ładunków równy $9$.'
      - eq: '\frac{9}{x^2} = \frac{1}{(d - x)^2}'
        op: 'Wyciągamy pierwiastek kwadratowy z obu dodatnich stron ($x > 0$ oraz $d - x > 0$)'
        why: 'Dla dodatnich długości $\sqrt{x^2} = x$ i $\sqrt{(d - x)^2} = d - x$, dzięki czemu równanie sprowadza się do równania liniowego.'
      - eq: '\frac{3}{x} = \frac{1}{d - x}'
        op: 'Mnożymy obie strony przez dodatni iloczyn $x(d - x)$'
        why: 'Usuwamy niewiadomą z mianowników przy zachowaniu równoważności równania w dziedzinie $0 < x < d$.'
      - eq: '3(d - x) = x'
        op: 'Wymnażamy nawias, dodajemy $3x$ do obu stron i dzielimy przez $4$ (kontrolując jednostkę: $[x] = [d] = \text{m}$)'
        why: 'Wyznaczamy wzór końcowy na literach jako ułamek odległości $d$ przed podstawieniem liczb.'
      - eq: '3 d = 4 x, \qquad x = \frac{3}{4}\,d'
        op: 'Podstawiamy $d = 0{,}80\ \text{m}$ oraz sprawdzamy odległość od punktu $B$'
        why: 'Punkt $P$ leży $3$ razy bliżej $9$ razy mniejszego ładunku $q_2$, ponieważ $\sqrt{9} = 3$.'
      - eq: 'x = \frac{3}{4} \cdot 0{,}80\ \text{m} = 0{,}60\ \text{m}, \qquad d - x = 0{,}20\ \text{m}'
        op: 'Zapisujemy odpowiedź końcową'
    final: '\begin{gathered} x = 0{,}60\ \text{m od punktu } A \\ (\text{wewnątrz odcinka } AB,\ 0{,}20\ \text{m od punktu } B) \end{gathered}'
result: 'Porównaj to zadanie z Przykładem 2: dla ładunków **jednoimiennych** punkt zerowego pola leży zawsze **wewnątrz** odcinka $AB$, natomiast dla **różnoimiennych** – zawsze **na zewnątrz** odcinka $AB$. W obu przypadkach leży bliżej ładunku o mniejszej wartości bezwzględnej!'
```

```reveal
title: 'Zadanie 3 – pole elektryczne na zewnątrz naładowanej kuli metalowej i siła na elektron'
prompt: 'Na odizolowanej metalowej kuli o promieniu $R = 0{,}10\ \text{m}$ umieszczonej w próżni (z dala od innych ciał naładowanych) zgromadzono ładunek $Q = +5{,}0\ \text{nC}$. Przyjmij $k_e = 8{,}99 \cdot 10^9\ \text{N}\cdot\text{m}^2/\text{C}^2$ oraz $e = 1{,}602 \cdot 10^{-19}\ \text{C}$. Oblicz: a) wartość i zwrot natężenia pola elektrycznego w punkcie $P$ odległym o $h = 0{,}15\ \text{m}$ od **powierzchni** kuli, b) wartość i zwrot siły elektrostatycznej działającej na elektron umieszczony w punkcie $P$.'
hint: 'Na zewnątrz sferycznie symetrycznej kuli pole jest takie samo jak od ładunku punktowego w jej środku – pamiętaj, że odległość od środka kuli to $r = R + h$, a nie samo $h$! W podpunkcie b) pamiętaj o ujemnym znaku ładunku elektronu.'
idea: 'Najpierw zapisujemy wzór na natężenie pola na zewnątrz kuli w odległości $r = R + h$ od jej środka ($E = k_e \frac{|Q|}{(R + h)^2}$), a następnie korzystamy ze związku $\vec{F} = q\vec{E}$ dla elektronu ($q = -e$).'
parts:
  - label: 'a) Natężenie pola w punkcie P na zewnątrz kuli'
    task: 'E = \,?'
    steps:
      - text: 'Na zewnątrz odizolowanej metalowej kuli ($r = R + h \ge R$) pole jest identyczne z polem ładunku punktowego skupionego w jej środku:'
        eq: '\begin{gathered} E = k_e \frac{|Q|}{r^2} = k_e \frac{|Q|}{(R + h)^2} \\ [E] = \frac{\text{N}\cdot\text{m}^2}{\text{C}^2} \cdot \frac{\text{C}}{\text{m}^2} = \frac{\text{N}}{\text{C}} \end{gathered}'
        op: 'Obliczamy odległość od środka kuli $r = R + h = 0{,}10\ \text{m} + 0{,}15\ \text{m} = 0{,}25\ \text{m}$ i podstawiamy $Q = 5{,}0 \cdot 10^{-9}\ \text{C}$'
        why: 'Sferyczna symetria rozkładu ładunku na powierzchni odizolowanej kuli gwarantuje ścisłą ważność wzoru pola centralnego dla $r \ge R$.'
      - eq: '\begin{gathered} E = \frac{8{,}99 \cdot 10^9 \cdot 5{,}0 \cdot 10^{-9}}{(0{,}25)^2}\ \frac{\text{N}}{\text{C}} \\ = \frac{44{,}95}{0{,}0625}\ \frac{\text{N}}{\text{C}} = 719{,}2\ \frac{\text{N}}{\text{C}} \end{gathered}'
        op: 'Zaokrąglamy do dwóch cyfr znaczących i określamy zwrot wektora $\vec{E}$'
        why: 'Kula ma ładunek dodatni ($Q > 0$), więc wektor natężenia pola jest skierowany radialnie na zewnątrz (od środka kuli).'
    final: 'E \approx 7{,}2 \cdot 10^2\ \text{N/C}\ (\text{zwrot od środka kuli})'
  - label: 'b) Siła działająca na elektron w punkcie P'
    task: 'F = \,?'
    steps:
      - text: 'Zapisujemy wzór na wartość siły elektrostatycznej działającej na elektron ($|q_e| = e$) oraz sprawdzamy jednostkę SI:'
        eq: 'F = |q_e| E = e E, \qquad [F] = \text{C} \cdot \frac{\text{N}}{\text{C}} = \text{N}'
        op: 'Podstawiamy $e = 1{,}602 \cdot 10^{-19}\ \text{C}$ oraz niezaokrągloną wartość pośrednią $E = 719{,}2\ \text{N/C}$'
        why: 'Użycie wartości pośredniej $719{,}2\ \text{N/C}$ zapobiega kumulacji błędu zaokrąglenia.'
      - eq: 'F = 1{,}602 \cdot 10^{-19}\ \text{C} \cdot 719{,}2\ \frac{\text{N}}{\text{C}} \approx 1{,}152 \cdot 10^{-16}\ \text{N}'
        op: 'Zaokrąglamy do dwóch cyfr znaczących i określamy zwrot wektora siły $\vec{F} = -e\vec{E}$'
        why: 'Elektron ma ładunek ujemny, więc wektor siły ma zwrot przeciwny do wektora natężenia pola $\vec{E}$, czyli jest skierowany w stronę środka dodatnio naładowanej kuli.'
    final: 'F \approx 1{,}2 \cdot 10^{-16}\ \text{N}\ (\text{zwrot do środka kuli})'
```

## Sprawdź się

```quiz
title: 'Quiz podsumowujący – ładunek, prawo Coulomba i natężenie pola elektrycznego'
questions:
  - question: 'Dwie identyczne metalowe kulki na izolujących nóżkach mają ładunki $q_1 = +10\ \mu\text{C}$ oraz $q_2 = -4\ \mu\text{C}$. Kulki zetknięto ze sobą, a następnie rozsunięto. Jaki ładunek ma teraz każda z kulek?'
    options:
      - text: 'Każda kulka ma ładunek $+7\ \mu\text{C}$.'
        feedback: 'Dodano wartości bezwzględne zamiast algebraicznej sumy ze znakami! Suma ładunków wynosi $+10\ \mu\text{C} + (-4\ \mu\text{C}) = +6\ \mu\text{C}$, a nie $14\ \mu\text{C}$.'
      - text: 'Każda kulka ma ładunek $+3\ \mu\text{C}$.'
        correct: true
      - text: 'Każda kulka jest elektrycznie obojętna ($0\ \mu\text{C}$).'
        feedback: 'Zobojętnienie zaszłoby tylko wtedy, gdyby początkowe ładunki były przeciwne ($+q$ i $-q$). Tutaj nadmiar dodatniego ładunku wynosi $+6\ \mu\text{C}$.'
      - text: 'Pierwsza kulka ma ładunek $+6\ \mu\text{C}$, a druga $0\ \mu\text{C}$.'
        feedback: 'Kulki są identycznymi przewodnikami, więc po zetknięciu całkowity ładunek $+6\ \mu\text{C}$ rozkłada się na obie kulki dokładnie po równo.'
    explanation: 'Z zasady zachowania ładunku i symetrii dwóch identycznych przewodników: $q'' = \frac{q_1 + q_2}{2} = \frac{+10\ \mu\text{C} - 4\ \mu\text{C}}{2} = +3\ \mu\text{C}$.'
  - question: 'Dwa ładunki punktowe w próżni oddziałują siłą o wartości $F$. Jak zmieni się wartość siły Coulomba, jeśli wartość pierwszego ładunku zwiększymy $3$ razy, a odległość między ładunkami zwiększymy również $3$ razy?'
    options:
      - text: 'Nie zmieni się (nadal będzie wynosić $F$).'
        feedback: 'W liczniku ładunek rośnie $3$ razy, ale w mianowniku stoi KWADRAT odległości ($3^2 = 9$), więc zmiana odległości wygrywa ze zmianą ładunku!'
      - text: 'Wzrośnie $3$ razy.'
        feedback: 'Zwiększenie odległości zmniejsza siłę, a nie zwiększa – w mianowniku pojawia się czynnik $3^2 = 9$.'
      - text: 'Zmaleje $9$ razy.'
        feedback: 'Zmaleje $9$ razy tylko z powodu odległości, ale jednocześnie pierwszy ładunek wzrósł $3$ razy – łączny czynnik to $\frac{3}{9} = \frac{1}{3}$.'
      - text: 'Zmaleje $3$ razy (będzie równa $\frac{1}{3} F$).'
        correct: true
    explanation: 'Nowa siła wynosi $F'' = k_e \frac{(3|q_1|)|q_2|}{(3r)^2} = \frac{3}{9} k_e \frac{|q_1 q_2|}{r^2} = \frac{1}{3} F$.'
  - question: 'W pewnym punkcie przestrzeni wektor natężenia pola elektrycznego $\vec{E}$ jest skierowany pionowo w dół. W którą stronę działa siła elektrostatyczna $\vec{F}$ na umieszczony w tym punkcie elektron?'
    options:
      - text: 'Pionowo w górę.'
        correct: true
      - text: 'Pionowo w dół.'
        feedback: 'Pionowo w dół działałaby siła na ładunek DODATNI (np. proton). Dla ujemnego elektronu wektor $\vec{F} = -e\vec{E}$ ma zwrot przeciwny do $\vec{E}$!'
      - text: 'Poziomo w prawo.'
        feedback: 'Siła elektrostatyczna $\vec{F} = q\vec{E}$ działa zawsze wzdłuż linii pola (równolegle do $\vec{E}$), nigdy prostopadle.'
      - text: 'Na elektron nie działa siła, bo wektor $\vec{E}$ dotyczy tylko ładunków dodatnich.'
        feedback: 'Wektor $\vec{E}$ definiujemy za pomocą dodatniego ładunku próbnego, ale samo pole działa na każdy ładunek – dodatni i ujemny.'
    explanation: 'Z definicji $\vec{F} = q\vec{E}$. Ponieważ elektron ma ładunek ujemny ($q = -e < 0$), wektor siły ma ten sam kierunek co $\vec{E}$, lecz przeciwny zwrot – pionowo w górę.'
  - question: 'W punktach $A$ i $B$ umieszczono dwa ładunki punktowe o przeciwnych znakach: $q_A = +1\ \mu\text{C}$ oraz $q_B = -9\ \mu\text{C}$. Gdzie na prostej $AB$ leży punkt, w którym wypadkowe natężenie pola elektrycznego wynosi zero?'
    options:
      - text: 'Między punktami $A$ i $B$, bliżej punktu $A$.'
        feedback: 'Między ładunkami różnoimiennymi wektory $\vec{E}_A$ i $\vec{E}_B$ mają ten sam zwrot (od $+q_A$ ku $-q_B$), więc sumują się i nigdy nie dadzą zera!'
      - text: 'Na zewnątrz odcinka $AB$, po stronie punktu $B$.'
        feedback: 'Po stronie punktu $B$ każdy punkt leży bliżej $9$ razy większego ładunku $|q_B|$, więc pole od $q_B$ jest tam zawsze silniejsze od pola od $q_A$.'
      - text: 'Na zewnątrz odcinka $AB$, po stronie punktu $A$.'
        correct: true
      - text: 'W nieskończenie wielu punktach na symetralnej odcinka $AB$.'
        feedback: 'Na symetralnej wektory pola nie leżą na jednej prostej o przeciwnych zwrotach (a dodatkowo $|q_B| \neq |q_A|$), więc ich suma nigdy nie wynosi zero.'
    explanation: 'Dla ładunków różnoimiennych wektory $\vec{E}_A$ i $\vec{E}_B$ mają przeciwne zwroty wyłącznie na zewnątrz odcinka $AB$. Aby ich wartości były równe ($E_A = E_B$), punkt musi leżeć bliżej ładunku o mniejszej wartości bezwzględnej, czyli po stronie punktu $A$.'
  - question: 'Które ze zdań o liniach pola elektrycznego jest **prawdziwe**?'
    options:
      - text: 'Linie pola elektrostatycznego tworzą zawsze zamknięte pętle bez początku i końca.'
        feedback: 'Zamknięte pętle tworzą linie pola MAGNETYCZNEGO. Linie pola elektrostatycznego są otwarte – zaczynają się na ładunkach dodatnich i kończą na ujemnych.'
      - text: 'Dwie linie pola elektrycznego nigdy się nie przecinają, a ich większe zagęszczenie oznacza większą wartość natężenia pola $E$.'
        correct: true
      - text: 'Linie pola wychodzą z ładunków ujemnych i wchodzą do ładunków dodatnich.'
        feedback: 'Jest dokładnie odwrotnie: zwrot linii pola odpowiada zwrotowi siły działającej na dodatni ładunek próbny, więc linie wychodzą z „$+$” i wchodzą do „$-$”.'
      - text: 'Każda cząstka naładowana puszczona swobodnie w polu zawsze porusza się dokładnie wzdłuż zakrzywionej linii pola.'
        feedback: 'Linia pola wskazuje kierunek siły (a więc przyspieszenia), a nie prędkości! Przy zakrzywionych liniach pola bezwładność wynosi cząstkę poza linię pola.'
    explanation: 'W każdym punkcie przestrzeni istnieje dokładnie jeden wypadkowy wektor $\vec{E}$ styczny do linii pola, dlatego linie nie mogą się przecinać, a ich zagęszczenie odzwierciedla wartość natężenia $E$.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - **Kwantowanie i zachowanie ładunku:** każdy ładunek jest wielokrotnością ładunku elementarnego $e = 1{,}602 \cdot 10^{-19}\ \text{C}$. W układzie izolowanym algebraiczna suma ładunków jest stała, a po zetknięciu dwóch identycznych kul przewodzących każda uzyskuje ładunek $q' = \frac{q_1 + q_2}{2}$.
  - **Prawo Coulomba:** dwa ładunki punktowe w próżni oddziałują wzdłuż prostej łączącej ich środki siłą $F = k_e \frac{|q_1 q_2|}{r^2}$ ($k_e = \frac{1}{4\pi\varepsilon_0} \approx 8{,}99 \cdot 10^9\ \text{N}\cdot\text{m}^2/\text{C}^2$). Siły wzajemne spełniają III zasadę Newtona, a w skali atomowej siła Coulomba jest o około $39$ rzędów wielkości silniejsza od grawitacji.
  - **Wektor natężenia pola elektrycznego:** $\vec{E} = \frac{\vec{F}}{q_{\text{pr}}}\ [\text{N/C} = \text{V/m}]$ opisuje punkt przestrzeni niezależnie od ładunku próbnego i ma zwrot siły działającej na **dodatni** ładunek. Siła działająca na dowolny ładunek $q$ wynosi $\vec{F} = q\vec{E}$ (dla elektronu przeciwnie do $\vec{E}$!).
  - **Pole centralne, kula i pole jednorodne:** dla ładunku punktowego oraz na zewnątrz sferycznie symetrycznej kuli ($r = R + h \ge R$) natężenie wynosi $E = k_e \frac{|Q|}{r^2}$. W polu jednorodnym $\vec{E} = \text{const}$ i linie pola są równoległe oraz równoodległe.
  - **Zasada superpozycji:** wypadkowe pole kilku źródeł to suma wektorowa $\vec{E}_{\text{wyp}} = \vec{E}_1 + \vec{E}_2 + \dots$. Na prostej punkt zerowego natężenia leży między ładunkami jednoimiennymi, a na zewnątrz odcinka dla ładunków różnoimiennych – zawsze bliżej mniejszego co do wartości ładunku.
```
