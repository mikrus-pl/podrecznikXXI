---
title: Ruchy złożone, składanie prędkości i rzut poziomy krok po kroku
requirements: ["II.1", "II.7", "II.19"]
minutes: 50
status: recenzja
goals:
  - sformułujesz zasadę względności Galileusza i zastosujesz wektorowe składanie prędkości do ruchu łódki na rzece oraz samolotu w bocznym wietrze,
  - rozłożysz rzut poziomy na dwa niezależne ruchy prostoliniowe wzdłuż osi poziomej i pionowej połączone wspólnym czasem lotu,
  - wyprowadzisz krok po kroku wzory na czas lotu, zasięg, równanie toru parabolicznego, wartość prędkości końcowej i kąt uderzenia o podłoże,
  - wyznaczysz prędkość początkową rzutu poziomego na podstawie współrzędnych wybranego punktu na torze.
keywords: [ruchy złożone, zasada niezależności ruchów, zasada względności Galileusza, składanie prędkości, układ inercjalny, łódka na rzece, rzut poziomy, równanie toru, parabola, zasięg rzutu]
---

## Dlaczego moneta w pędzącym pociągu nie leci w stronę tylnej ściany?

Wyobraź sobie podróż nowoczesnym pociągiem jadącym bez wstrząsów po prostym, poziomym torze ze stałą prędkością $160\ \text{km/h}$. Siedzisz w przedziale, wyciągasz rękę z monetą na wysokość $1\ \text{m}$ nad stolikiem i po prostu ją puszczasz. W ciągu niecałej pół sekundy spadania pociąg przejeżdża ponad $20\ \text{m}$. Mimo to moneta nie uderza w tylną ścianę wagonu – spada pionowo w dół i ląduje dokładnie na stoliku pod Twoją dłonią!

Z tym samym zjawiskiem mierzy się operator drona ratunkowego zrzucającego pakiet medyczny nad zalanym terenem. Gdy dron leci poziomo i otworzy zaczep dokładnie nad celem, paczka przeleci kilkadziesiąt metrów dalej i minie cel. Dlaczego? Ponieważ w chwili uwolnienia paczka ma taką samą prędkość poziomą jak dron, a po otwarciu zaczepu (przy zaniedbaniu oporu powietrza) nic jej w poziomie nie hamuje.

Oba te zjawiska – pozornie odmienne – wyjaśniają dwie wielkie zasady mechaniki: **zasada względności Galileusza** oraz **zasada niezależności ruchów**. W tej lekcji połączysz je w jedno narzędzie pozwalające bezbłędnie rozwiązywać zadania ze składaniem prędkości i rzutem poziomym.

```recap
title: Zanim zaczniesz – odśwież wektory, kinematykę 1D, względność i trygonometrię
prompt: Rozwiń wybraną kartę, jeśli chcesz szybko przypomnieć rozkład wektorów na składowe, równania ruchu prostoliniowego albo funkcje trygonometryczne.
tabs:
  - label: Wektory i składowe prostokątne
    text: 'Każdy wektor prędkości $\vec{v}$ na płaszczyźnie możemy jednoznacznie zapisać przez dwie prostopadłe składowe $(v_x,\; v_y)$. Jego wartość obliczamy z twierdzenia Pitagorasa: $v = \sqrt{v_x^2 + v_y^2}$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/wektory-i-rozkladanie-na-skladowe
    linkLabel: Otwórz lekcję o wektorach i składowych
  - label: Równania ruchu prostoliniowego
    text: 'W ruchu jednostajnym wzdłuż osi $OX$ ($a_x = 0$) położenie rośnie liniowo: $x(t) = x_0 + v_{0x} t$. W ruchu jednostajnie zmiennym wzdłuż osi $OY$ ($a_y = \text{const}$) obowiązują $v_y(t) = v_{0y} + a_y t$ oraz $y(t) = y_0 + v_{0y} t + \frac{1}{2} a_y t^2$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/kinematyka-prostoliniowa-i-wykresy-ruchu
    linkLabel: Otwórz lekcję o kinematyce prostoliniowej
  - label: Względność ruchu
    text: 'Kształt toru i długość przebytej drogi zależą od wyboru układu odniesienia. Ten sam kamień upuszczony z masztu spada po linii prostej względem statku i po łuku względem brzegu.'
    link: /lekcja/pp2025-sp-7-fizyka/wzglednosc-ruchu
    linkLabel: Otwórz lekcję wprowadzającą o względności ruchu
  - label: Sinus, cosinus i tangens
    text: 'W trójkącie prostokątnym o kącie ostrym $\alpha$ przyprostokątna przeciwległa ma długość $c \sin\alpha$, przyległa $c \cos\alpha$, a stosunek przyprostokątnej przeciwległej do przyległej wynosi $\tan\alpha$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: Otwórz lekcję o funkcjach trygonometrycznych kąta ostrego
```

## Zasada względności Galileusza i klasyczne składanie prędkości

Zacznijmy od uściślenia, jakie układy odniesienia porównujemy w tej lekcji. Układ odniesienia, w którym ciało niepoddane żadnym siłom (lub poddane siłom równoważącym się) spoczywa albo porusza się ruchem jednostajnym prostoliniowym, nazywamy **układem inercjalnym**. W typowych zagadnieniach mechaniki za układ inercjalny przyjmujemy z dobrym przybliżeniem powierzchnię Ziemi, a także każdy pojazd (statek, pociąg, samolot) poruszający się względem Ziemi ze stałym wektorem prędkości $\vec{v}_{\text{u}} = \text{const}$.

```callout
kind: definicja
title: Zasada względności Galileusza i zasada niezależności ruchów
text: |
  1. **Zasada względności (równoważności układów inercjalnych) Galileusza:** wszystkie prawa mechaniki mają dokładnie taką samą postać we wszystkich układach inercjalnych. Żadnym doświadczeniem mechanicznym wykonanym wewnątrz zamkniętego, równomiernie jadącego wagonu (bez spoglądania na zewnątrz) nie da się rozstrzygnąć, czy wagon spoczywa, czy jedzie ze stałą prędkością po prostej.
  2. **Klasyczne składanie prędkości (transformacja Galileusza dla prędkości znacznie mniejszych od prędkości światła):** jeżeli układ ruchomy (np. woda w rzece, powietrze, pokład statku) porusza się względem brzegu z prędkością unoszenia $\vec{v}_{\text{unoszenia}}$, a ciało porusza się względem tego układu z prędkością własną $\vec{v}_{\text{własna}}$, to prędkość wypadkowa ciała względem brzegu jest **sumą wektorową**:

  $$
  \vec{v}_{\text{wzgl.\,brzegu}} = \vec{v}_{\text{własna}} + \vec{v}_{\text{unoszenia}}
  $$

  3. **Zasada niezależności ruchów:** jeżeli ciało uczestniczy jednocześnie w kilku ruchach składowych wzdłuż wzajemnie prostopadłych osi (na przykład wzdłuż osi $OX$ i osi $OY$), to każdy z tych ruchów przebiega **niezależnie** od pozostałych – tak jakby inne ruchy nie istniały – a oba ruchy łączy wspólny upływ czasu $t$.
```

Zobacz teraz na żywo w scenie interaktywnej, jak zasada względności Galileusza łączy spadek swobodny ze statku i rzut poziomy obserwowany z brzegu w jedno i to samo zjawisko fizyczne.

```scene
model: fizyka/wzglednosc-ruchu
title: Kamień spada z masztu płynącego statku
caption: 'Przełącznik na górze rysunku zmienia kamerę: stoi na brzegu albo płynie ze statkiem. Jasna linia to tor kamienia od chwili upuszczenia, przerywane – tory żeglarza i obserwatora. Pomijamy opór powietrza, przyjmujemy g = 10 m/s², statek płynie ze stałą prędkością, film jest zwolniony. Przycisk „płyń” uruchamia ruch.'
height: 460
params: { tryb: statek, widok: ziemia, v: 5 }
controls:
  - id: widok
    label: Skąd patrzysz
    type: choice
    options: [{ value: ziemia, label: z brzegu }, { value: pojazd, label: ze statku }]
  - { id: v, label: Prędkość statku, type: slider, min: 0, max: 8, step: 1, value: 5, unit: m/s }
steps:
  - title: Patrzymy z brzegu
    text: 'Statek płynie równo z prędkością **5 m/s**. Żeglarz na platformie masztu trzyma kamień **10 m** nad pokładem i go puszcza. Kamera stoi na brzegu.'
    state: { widok: ziemia, v: 5 }
    focus: zeglarz
  - title: Kamień spada u stóp masztu
    text: 'Kamień ląduje u stóp masztu – dokładnie pod miejscem, w którym go puszczono. W ręce żeglarza płynął razem ze statkiem – też z prędkością 5 m/s do przodu. Po puszczeniu nic go w poziomie nie hamuje, więc przez 1,4 s spadania przesuwa się do przodu o około 7 m. Tyle samo co maszt.'
    state: { widok: ziemia, v: 5 }
    focus: kamien
  - title: Patrzymy ze statku
    text: 'Teraz kamera płynie razem ze statkiem. Statek stoi w kadrze, a brzeg z obserwatorem i boje odpływają do tyłu. Kamień spada **pionowo w dół** – tak samo jak ołówek, który upuszczasz w klasie.'
    state: { widok: pojazd, v: 5 }
    focus: kamien
  - title: Dwa różne tory
    text: 'Jasna linia to **tor** kamienia – linia, po której się poruszał. Względem statku to **odcinek pionowy**. Względem brzegu to **łuk**. Ruch jest ten sam, a tory są różne, bo patrzymy z różnych miejsc.'
    state: { widok: ziemia, v: 5 }
    focus: tor
  - title: Dwie różne drogi
    text: '**Droga** to długość toru. Względem statku kamień przebył **10,0 m**, względem brzegu – około **12,8 m**, bo przesunął się też w bok. Żeglarz względem statku stoi, a względem brzegu przepłynął ponad 7 m.'
    state: { widok: ziemia, v: 5 }
    focus: liczby
  - title: Twoja kolej
    text: 'Zmień suwakiem prędkość statku i uruchom ruch. Jak wygląda tor kamienia względem brzegu, gdy statek płynie szybciej? A jaki jest, gdy statek stoi przy brzegu (0 m/s)?'
    state: { widok: ziemia, v: 8 }
parts:
  - id: statek
    name: Statek
    text: 'Kadłub 16 m, maszt na środku. Płynie ze stałą prędkością, którą ustawiasz suwakiem.'
  - id: zeglarz
    name: Żeglarz
    text: 'Stoi na platformie masztu. Względem statku spoczywa, względem brzegu płynie razem ze statkiem.'
  - id: kamien
    name: Kamień
    text: 'Puszczony z brzegu platformy, 10 m nad pokładem. Spada przez około 1,4 s i ląduje u stóp masztu – dokładnie pod miejscem, w którym go puszczono.'
  - id: tor
    name: Tor kamienia
    text: 'Linia, po której poruszał się kamień od chwili upuszczenia. Jej kształt zależy od tego, skąd patrzymy.'
  - id: obserwator
    name: Obserwator na brzegu
    text: 'Stoi na pomoście. Względem brzegu spoczywa. Gdy kamera płynie ze statkiem, obserwator „odpływa” do tyłu.'
  - id: boje
    name: Boje
    text: 'Stoją w wodzie co 5 m. Po nich widać, jak daleko przepłynął statek względem brzegu.'
  - id: liczby
    name: Drogi
    text: 'Drogi kamienia, żeglarza i obserwatora od chwili upuszczenia kamienia – liczone względem tego, skąd patrzy kamera.'
```

Zwróć uwagę na niezwykle ważne spostrzeżenie z tej sceny: **czas spadania kamienia jest identyczny w obu układach odniesienia** (w mechanice klasycznej czas płynie tak samo dla obserwatora na statku i na brzegu), zmieniają się natomiast prędkość początkowa, tor i droga. Dla żeglarza kamień wykonuje spadek swobodny po pionowym odcinku; dla obserwatora na brzegu ten sam kamień wykonuje **rzut poziomy** po łuku paraboli!

## Przeprawa łódką przez rzekę: najkrótszy czas kontra kurs na wprost

Najbardziej klasycznym przykładem składania dwóch ruchów jednostajnych jest przeprawa łódki przez prostą rzekę o szerokości $d$. Załóżmy, że woda płynie równolegle do brzegów ze stałą prędkością $\vec{v}_{\text{rz}}$, a łódka ma stałą prędkość własną względem wody o wartości $v_{\text{ł}}$ (oś $OX$ przyjmujemy wzdłuż nurtu, a oś $OY$ – prostopadle do brzegów, od jednego brzegu do drugiego).

Wektorem prędkości wypadkowej łódki względem brzegu jest $\vec{v} = \vec{v}_{\text{ł}} + \vec{v}_{\text{rz}}$. Ponieważ ruch w poprzek rzeki (wzdłuż osi $OY$) i ruch z nurtem (wzdłuż osi $OX$) są **niezależne**, czas przeprawy zależy wyłącznie od składowej prostopadłej do brzegu $v_y > 0$:

$$
t = \frac{d}{v_y}
$$

Stąd natychmiast wynikają dwa fundamentalnie różne sposoby sterowania łódką:

1. **Gdy celem jest najkrótszy czas przeprawy:** mianownik $v_y$ musi być możliwie największy. Cały wektor prędkości własnej $\vec{v}_{\text{ł}}$ kierujemy więc prostopadle do brzegu ($v_y = v_{\text{ł}}$, a składowa własna wzdłuż rzeki wynosi zero). Wówczas czas przeprawy jest minimalny: $t_{\min} = \frac{d}{v_{\text{ł}}}$ i w ogóle nie zależy od prędkości nurtu! Nurt powoduje jednak, że łódka zostaje zniesiona w dół rzeki o odległość $s_x = v_{\text{rz}} \cdot t_{\min}$, a wartość jej prędkości względem brzegu wynosi $v = \sqrt{v_{\text{ł}}^2 + v_{\text{rz}}^2}$.
2. **Gdy celem jest dopłynięcie dokładnie do punktu naprzeciw ($s_x = 0$):** składowa wypadkowa wzdłuż brzegu musi wynosić zero ($v_x = 0$). Dziób łódki należy odchylić pod kątem $\theta$ w górę rzeki (od kierunku prostopadłego do brzegu), tak aby składowa prędkości własnej w górę rzeki dokładnie równoważyła nurt: $v_{\text{ł}} \sin\theta = v_{\text{rz}}$, czyli $\sin\theta = \frac{v_{\text{rz}}}{v_{\text{ł}}}$. Ponieważ do przepłynięcia rzeki potrzebujemy jeszcze dodatniej składowej poprzecznej $v_y = v_{\text{ł}}\cos\theta = \sqrt{v_{\text{ł}}^2 - v_{\text{rz}}^2} > 0$, ten manewr jest możliwy **wyłącznie wtedy, gdy prędkość własna łódki przewyższa prędkość nurtu ($v_{\text{ł}} > v_{\text{rz}}$)**!

```recap
title: Wektory i trójkąt prędkości przy przeprawie przez rzekę
prompt: Rozwiń kartę, jeśli chcesz szybko odświeżyć dodawanie wektorów na płaszczyźnie i obliczanie składowych za pomocą funkcji trygonometrycznych.
tabs:
  - label: Suma wektorowa i jej składowe
    text: 'Aby dodać dwa wektory na płaszczyźnie, dodajemy oddzielnie ich składowe wzdłuż osi $OX$ i $OY$: $v_x = v_{1x} + v_{2x}$, $v_y = v_{1y} + v_{2y}$.'
    link: /lekcja/pp2026-lo-3-matematyka-rozszerzony/wektory-na-plaszczyznie-geometrycznie-i-analitycznie
    linkLabel: Otwórz lekcję o wektorach na płaszczyźnie
  - label: Rozkład pod kątem do brzegu
    text: 'Gdy dziób łódki odchylamy o kąt ostry $\theta$ od prostopadłej do brzegu w górę rzeki, składowa pod prąd wynosi $v_{\text{ł}}\sin\theta$, a składowa poprzeczna $v_{\text{ł}}\cos\theta$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: Otwórz lekcję o sinusie, cosinusie i tangensie
```

```derivation
title: 'Przykład 1 – motorówka na rzece: najkrótszy czas kontra przystań dokładnie naprzeciw'
intro: 'Prosta rzeka ma szerokość $d = 120\ \text{m}$, a woda płynie w niej ze stałą prędkością $v_{\text{rz}} = 3{,}0\ \text{m/s}$. Motorówka porusza się względem wody ze stałą prędkością o wartości $v_{\text{ł}} = 5{,}0\ \text{m/s}$. Oblicz: a) najkrótszy możliwy czas przeprawy $t_{\min}$, odległość znosu $s_x$ w dół rzeki i wartość prędkości wypadkowej względem brzegu $v$; b) kąt odchylenia dziobu $\theta$ w górę rzeki i czas przeprawy $t_{\text{prosto}}$, jeśli motorówka ma dopłynąć dokładnie do przystani naprzeciw.'
idea: 'Przyjmujemy oś $OX$ wzdłuż nurtu i oś $OY$ prostopadle do brzegu. W wariancie a) cała prędkość własna pracuje wzdłuż osi $OY$, co minimalizuje czas, a wektory $\vec{v}_{\text{ł}}$ i $\vec{v}_{\text{rz}}$ tworzą przyprostokątne trójkąta prędkości. W wariancie b) wektor $\vec{v}_{\text{ł}}$ jest przeciwprostokątną, a jego składowa pozioma znosi nurt.'
parts:
  - label: 'a) Przeprawa w najkrótszym czasie'
    task: 't_{\min} = \,?,\quad s_x = \,?,\quad v = \,?'
    steps:
      - text: 'Aby zmaksymalizować składową poprzeczną $v_y$, kierujemy dziób motorówki prostopadle do brzegu ($v_y = v_{\text{ł}}$):'
        eq: 't_{\min} = \frac{d}{v_{\text{ł}}}'
        op: 'Sprawdzamy jednostkę ($\frac{\text{m}}{\text{m/s}} = \text{s}$) i podstawiamy $d = 120\ \text{m}$ oraz $v_{\text{ł}} = 5{,}0\ \text{m/s}$'
        why: 'Ruch poprzeczny wzdłuż osi $OY$ jest niezależny od nurtu rzeki – nurt nie przyspiesza ani nie opóźnia dotarcia do przeciwległego brzegu.'
      - eq: 't_{\min} = \frac{120\ \text{m}}{5{,}0\ \text{m/s}} = 24\ \text{s}'
        op: 'Obliczamy znos $s_x$ wzdłuż osi $OX$ w czasie przeprawy $t_{\min}$'
        why: 'Wzdłuż brzegu motorówkę unosi wyłącznie nurt ze stałą składową prędkości $v_x = v_{\text{rz}}$.'
      - eq: '\begin{gathered} s_x = v_{\text{rz}} \cdot t_{\min} \\ = 3{,}0\ \text{m/s} \cdot 24\ \text{s} = 72\ \text{m} \end{gathered}'
        op: 'Wyznaczamy wartość prędkości wypadkowej względem brzegu z twierdzenia Pitagorasa dla prostopadłych wektorów $\vec{v}_{\text{ł}} \perp \vec{v}_{\text{rz}}$'
        why: 'Wektor prędkości wypadkowej $\vec{v} = \vec{v}_{\text{ł}} + \vec{v}_{\text{rz}}$ jest przekątną prostokąta o bokach $v_{\text{ł}}$ i $v_{\text{rz}}$.'
      - eq: '\begin{gathered} v = \sqrt{v_{\text{ł}}^2 + v_{\text{rz}}^2} \\ v = \sqrt{(5{,}0\ \text{m/s})^2 + (3{,}0\ \text{m/s})^2} \\ = \sqrt{25 + 9}\ \text{m/s} = \sqrt{34}\ \text{m/s} \end{gathered}'
        op: 'Wyciągamy pierwiastek ($\sqrt{34} \approx 5{,}83$, po zaokrągleniu do dwóch cyfr znaczących $5{,}8$) i zestawiamy wyniki'
        why: 'Prędkości $3{,}0\ \text{m/s}$ i $5{,}0\ \text{m/s}$ podano z dwiema cyframi znaczącymi, więc przybliżenie dziesiętne zapisujemy jako $5{,}8\ \text{m/s}$ obok postaci dokładnej $\sqrt{34}\ \text{m/s}$.'
    final: '\begin{gathered} t_{\min} = 24\ \text{s},\qquad s_x = 72\ \text{m}, \\ v = \sqrt{34}\ \text{m/s} \approx 5{,}8\ \text{m/s} \end{gathered}'
  - label: 'b) Dopłynięcie dokładnie naprzeciw'
    task: '\theta = \,?,\qquad t_{\text{prosto}} = \,?'
    steps:
      - text: 'Sprawdzamy warunek wykonalności: $v_{\text{ł}} = 5{,}0\ \text{m/s} > v_{\text{rz}} = 3{,}0\ \text{m/s}$, więc manewr jest możliwy. Z warunku zerowej składowej wypadkowej wzdłuż brzegu ($v_x = v_{\text{rz}} - v_{\text{ł}} \sin\theta = 0$):'
        eq: '\begin{gathered} v_{\text{ł}} \sin\theta = v_{\text{rz}} \\ \implies \sin\theta = \frac{v_{\text{rz}}}{v_{\text{ł}}} \end{gathered}'
        op: 'Podstawiamy wartości prędkości i odczytujemy kąt $\theta$ z tablic lub kalkulatora'
        why: 'Iloraz prędkości jest wielkością bezwymiarową ($\frac{\text{m/s}}{\text{m/s}} = 1$), a ponieważ $0 < 0{,}60 < 1$, istnieje dokładnie jeden kąt ostry $\theta$.'
      - eq: '\begin{gathered} \sin\theta = \frac{3{,}0\ \text{m/s}}{5{,}0\ \text{m/s}} = 0{,}60 \\ \implies \theta \approx 36{,}9^\circ \end{gathered}'
        op: 'Obliczamy składową poprzeczną prędkości wypadkowej $v_y$ z twierdzenia Pitagorasa ($v_y^2 + v_{\text{rz}}^2 = v_{\text{ł}}^2$)'
        why: 'W trójkącie prędkości wektor $\vec{v}_{\text{ł}}$ jest przeciwprostokątną, natomiast $\vec{v}_{\text{rz}}$ i wynikowa prędkość $\vec{v} = (0,\; v_y)$ są przyprostokątnymi.'
      - eq: '\begin{gathered} v_y = \sqrt{v_{\text{ł}}^2 - v_{\text{rz}}^2} \\ v_y = \sqrt{(5{,}0\ \text{m/s})^2 - (3{,}0\ \text{m/s})^2} \\ = \sqrt{16}\ \text{m/s} = 4{,}0\ \text{m/s} \end{gathered}'
        op: 'Dzielimy szerokość rzeki $d$ przez składową poprzeczną $v_y$, aby wyznaczyć czas przeprawy $t_{\text{prosto}}$'
        why: 'Jednostka: $\frac{\text{m}}{\text{m/s}} = \text{s}$. Część prędkości motorówki została zużyta na walkę z nurtem, dlatego $v_y < v_{\text{ł}}$ i czas przeprawy rośnie.'
      - eq: '\begin{gathered} t_{\text{prosto}} = \frac{d}{v_y} = \frac{120\ \text{m}}{4{,}0\ \text{m/s}} \\ = 30\ \text{s} \end{gathered}'
        op: 'Zestawiamy kąt odchylenia dziobu i czas przeprawy w wyniku końcowym'
    final: '\begin{gathered} \theta \approx 36{,}9^\circ\ \text{(w górę rzeki)}, \\ t_{\text{prosto}} = 30\ \text{s} \end{gathered}'
result: 'Porównanie obu wariantów pokazuje ważną zasadę: kierowanie dziobu pod prąd skraca drogę względem brzegu (z ok. $140\ \text{m}$ do $120\ \text{m}$), ale **wydłuża** czas przeprawy (z $24\ \text{s}$ do $30\ \text{s}$), ponieważ zmniejsza składową prędkości prostopadłą do brzegu.'
```

## Rzut poziomy z wysokości H – pełny opis matematyczny

Przejdźmy teraz do najważniejszego ruchu złożonego w mechanice klasy pierwszej: **rzutu poziomego**. Ciało (model punktu materialnego) zostaje wyrzucone poziomo z wysokości $H$ nad poziomym podłożem z prędkością początkową $\vec{v}_0$ o wartości $v_0$.

Zanim zapiszemy równania, nazwijmy jawnie **założenia naszego modelu fizycznego**:
- zaniedbujemy opór powietrza (jedyna siła działająca na ciało podczas lotu to siła ciężkości skierowana pionowo w dół),
- pole grawitacyjne traktujemy jako jednorodne (wektor przyspieszenia ziemskiego $\vec{g}$ ma stałą wartość i stały kierunek pionowo w dół),
- pomijamy krzywiznę oraz ruch obrotowy Ziemi.

Wybieramy układ współrzędnych $OXY$:
- początek układu $(0,\; 0)$ umieszczamy na podłożu dokładnie pod punktem wyrzutu,
- **oś $OX$** kierujemy poziomo, zgodnie ze zwrotem prędkości początkowej $\vec{v}_0$ (więc $x_0 = 0$, $v_{0x} = v_0$),
- **oś $OY$** kierujemy pionowo **w górę** (więc położenie początkowe wynosi $y_0 = H$, składowa pionowa prędkości początkowej to $v_{0y} = 0$, a składowa pionowa przyspieszenia to $a_y = -g$).

Zanim zapiszemy równania, zobacz rzut poziomy na zdjęciu stroboskopowym – obok paczki zrzuconej z lecącego drona swobodnie spada druga paczka.

```scene
model: fizyka/rzut-poziomy
title: 'Rzut poziomy: dwa niezależne ruchy i wspólny czas'
caption: 'Dron leci poziomo i uwalnia paczkę B. W tej samej chwili tuż obok, z tej samej wysokości, swobodnie spada paczka A. Pomijamy opór powietrza, $g = 10\ \text{m/s}^2$. Skala w poziomie i w pionie jest ta sama, strzałki prędkości mają własną skalę. Film jest zwolniony 2 razy; przycisk „rzuć” uruchamia i zatrzymuje lot.'
height: 480
markers: false
params: { v0: 15, H: 20, g: 10, dt: 0.4 }
controls:
  - { id: v0, label: 'Prędkość drona v₀', type: slider, min: 5, max: 20, step: 1, value: 15, unit: m/s }
  - { id: H, label: Wysokość lotu H, type: slider, min: 5, max: 20, step: 1, value: 20, unit: m }
  - id: wektory
    label: Strzałki prędkości
    type: choice
    value: teraz
    options: [{ value: brak, label: bez strzałek }, { value: teraz, label: w tej chwili }, { value: co-chwile, label: 'co 0,4 s' }]
  - { id: spadek, label: Paczka A spadająca obok, type: toggle, value: true }
steps:
  - title: Dwie paczki, jedna chwila
    text: 'Dron leci poziomo z prędkością $15\ \text{m/s}$ na wysokości $20\ \text{m}$ i uwalnia paczkę B. W tej samej chwili tuż obok zaczyna swobodnie spadać paczka A. Obie dotykają ziemi w tej samej chwili, po $2{,}0\ \text{s}$.'
    state: { v0: 15, H: 20, spadek: true, wektory: brak }
  - title: W pionie – spadek swobodny
    text: 'Kreski łączą położenia paczek co $0{,}4\ \text{s}$: A i B są w każdej chwili na tej samej wysokości $y = H - \frac{1}{2} g t^2$. Odstępy w pionie rosną: $0{,}8$; $2{,}4$; $4{,}0$; $5{,}6$; $7{,}2\ \text{m}$ – jak w spadku swobodnym.'
    state: { wektory: brak }
  - title: W poziomie – ruch jednostajny
    text: 'Znaczniki na ziemi pod paczką B są równo co $6\ \text{m}$: w każdej $0{,}4\ \text{s}$ paczka przesuwa się o $15\ \text{m/s} \cdot 0{,}4\ \text{s} = 6\ \text{m}$. W poziomie nic jej nie hamuje, więc przez cały lot jest dokładnie pod dronem.'
    state: { wektory: brak }
  - title: Prędkość po 1,2 s
    text: 'Zatrzymujemy lot po $1{,}2\ \text{s}$. Zielona składowa pozioma wciąż wynosi $v_x = v_0 = 15\ \text{m/s}$, fioletowa pionowa $v_y = -g t = -12\ \text{m/s}$. Niebieski wektor $\vec{v}$ jest ich sumą i jest styczny do toru: $v = \sqrt{15^2 + 12^2}\ \text{m/s} \approx 19{,}2\ \text{m/s}$.'
    state: { wektory: teraz, do: 1.2 }
  - title: Prędkość co 0,4 s
    text: 'Zielone strzałki $v_x$ są wszystkie jednakowe. Fioletowe $v_y$ co $0{,}4\ \text{s}$ wydłużają się o tyle samo: o $g \cdot 0{,}4\ \text{s} = 4\ \text{m/s}$. Dlatego wektor $\vec{v}$ pochyla się coraz bardziej w dół, a tor wygina się w parabolę.'
    state: { wektory: co-chwile }
  - title: Uderzenie o ziemię
    text: 'Po $t_{\text{l}} = \sqrt{\frac{2H}{g}} = 2{,}0\ \text{s}$ paczka uderza w ziemię $Z = v_0 t_{\text{l}} = 30\ \text{m}$ od miejsca zrzutu. Ma wtedy $v_x = 15\ \text{m/s}$ i $v_y = -20\ \text{m/s}$, więc $v = 25\ \text{m/s}$, a wektor prędkości tworzy z poziomem kąt $\alpha \approx 53^\circ$.'
    state: { wektory: teraz }
  - title: Twoja kolej
    text: 'Dron leci z prędkością $10\ \text{m/s}$, nadal na wysokości $20\ \text{m}$. Jak długo spada paczka i jak daleko od miejsca zrzutu wyląduje? Policz, a potem ustaw suwak $v_0$ i sprawdź.'
    state: { v0: 15, H: 20, wektory: teraz }
parts:
  - id: dron
    name: Dron
    text: 'Leci poziomo ze stałą prędkością $v_0$. W chwili zrzutu paczka ma taką samą prędkość jak dron.'
  - id: paczka
    name: Paczka B
    text: 'Wykonuje rzut poziomy: w poziomie ruch jednostajny, w pionie spadek swobodny.'
  - id: spadek
    name: Paczka A
    text: 'Puszczona w tej samej chwili z tej samej wysokości, bez prędkości poziomej. Spada pionowo i jest zawsze na wysokości paczki B.'
  - id: tor
    name: Tor paczki B
    text: 'Gałąź paraboli $y = H - \frac{g}{2 v_0^2} x^2$ z wierzchołkiem w punkcie zrzutu.'
  - id: slady
    name: Zdjęcie co 0,4 s
    text: 'Położenia paczek w odstępach $0{,}4\ \text{s}$. Znaczniki na ziemi pod paczką B są równo rozstawione.'
  - id: skladowe
    name: Składowe prędkości
    text: 'Pozioma $v_x = v_0$ (stała) i pionowa $v_y = -g t$ (rośnie co do wartości liniowo z czasem).'
  - id: predkosc
    name: Prędkość
    text: 'Suma wektorowa składowych, zawsze styczna do toru. Jej wartość to $v = \sqrt{v_x^2 + v_y^2}$.'
  - id: zasieg
    name: Zasięg i kąt uderzenia
    text: 'Odległość pozioma od miejsca zrzutu do miejsca upadku: $Z = v_0 \sqrt{\frac{2H}{g}}$. Kąt $\alpha$ z poziomem spełnia $\tan\alpha = \frac{\lvert v_y \rvert}{v_x}$.'
  - id: liczby
    name: Liczby
    text: 'Czas, położenie i prędkość policzone z równań ruchu dla ustawionych $v_0$ i $H$.'
```

Na mocy **zasady niezależności ruchów** rzut poziomy rozpada się (dla $t \in [0;\; t_{\text{l}}]$, czyli przed uderzeniem o podłoże) na dwa zupełnie niezależne ruchy jednowymiarowe połączone wspólnym czasem $t$:

$$
\begin{aligned}
\text{Poziom (oś } OX\text{, } a_x = 0\text{):} &\qquad v_x(t) = v_0, \qquad x(t) = v_0 t \\
\text{Pion (oś } OY\text{, } a_y = -g\text{):} &\qquad v_y(t) = -g t, \qquad y(t) = H - \frac{1}{2} g t^2
\end{aligned}
$$

Przed wyprowadzeniem na literach czasu lotu, zasięgu, równania toru oraz prędkości końcowej upewnij się, że przekształcanie wzorów z pierwiastkiem oraz odczytywanie kąta z tangensa nie sprawiają kłopotu.

```recap
title: Narzędzia matematyczne w rzucie poziomym – pierwiastki i tangens kąta
prompt: Otwórz wybraną kartę, jeśli chcesz przypomnieć przekształcanie równań z kwadratem i pierwiastkiem albo obliczanie kąta nachylenia wektora prędkości.
tabs:
  - label: Kwadraty i pierwiastki we wzorach
    text: 'Gdy z równania fizycznego dostajemy $t^2 = \frac{2H}{g}$ i wiemy, że czas lotu jest dodatni ($t > 0$), wybieramy wyłącznie dodatni pierwiastek: $t = \sqrt{\frac{2H}{g}}$. Przy sprawdzaniu jednostek pamiętaj: $\sqrt{\text{s}^2} = \text{s}$ oraz $\sqrt{\text{m}^2/\text{s}^2} = \text{m/s}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki
    linkLabel: Otwórz lekcję o potęgach i pierwiastkach
  - label: Tangens kąta uderzenia o ziemię
    text: 'Składowa pozioma $v_x = v_0$ i wartość składowej pionowej $|v_y| = g t$ są przyprostokątnymi trójkąta prędkości. Kąt ostry $\alpha$, jaki wektor prędkości $\vec{v}$ tworzy z poziomem, wyznaczamy ze wzoru $\tan\alpha = \frac{|v_y|}{v_x}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: Otwórz lekcję o sinusie, cosinusie i tangensie
```

Wyprowadźmy teraz bez żadnych skrótów wszystkie cztery najważniejsze wzory rzutu poziomego bezpośrednio z powyższej pary równań ruchu.

```derivation
title: 'Wyprowadzenie – czas lotu, zasięg, równanie toru i prędkość końcowa w rzucie poziomym'
intro: 'Dla ciała wyrzuconego poziomo z wysokości $H$ z prędkością $v_0 > 0$ (bez oporu powietrza, oś $OY$ skierowana w górę) wyprowadź na literach: a) czas lotu $t_{\text{l}}$ i zasięg $Z$, b) równanie toru $y(x)$, c) wartość prędkości końcowej $v_{\text{k}}$ i kąt $\alpha$ z poziomem w chwili uderzenia o podłoże.'
idea: 'Czas lotu znajdujemy z warunku dotarcia do gruntu $y(t_{\text{l}}) = 0$. Zasięg to współrzędna $x(t_{\text{l}})$. Równanie toru dostajemy przez wyrugowanie czasu $t = \frac{x}{v_0}$ z równania $y(t)$. Prędkość końcową składamy z dwóch prostopadłych składowych $v_x$ i $v_y(t_{\text{l}})$.'
parts:
  - label: 'a) Czas lotu i zasięg rzutu'
    task: 't_{\text{l}} = \,?,\qquad Z = \,?'
    steps:
      - text: 'W chwili uderzenia o podłoże ($t = t_{\text{l}} > 0$) współrzędna pionowa wynosi zero ($y(t_{\text{l}}) = 0$):'
        eq: 'H - \frac{1}{2} g t_{\text{l}}^2 = 0'
        op: 'Dodajemy $\frac{1}{2} g t_{\text{l}}^2$ do obu stron i mnożymy równanie przez $2$'
        why: 'Najpierw przenosimy wyraz z niewiadomą na prawą stronę i usuwamy ułamek $\frac{1}{2}$. Zauważ, że w tym równaniu nie występuje ani $v_0$, ani masa ciała $m$!'
      - eq: '2 H = g t_{\text{l}}^2'
        op: 'Dzielimy obie strony przez $g > 0$, aby odizolować $t_{\text{l}}^2$'
        why: 'Przyspieszenie ziemskie $g$ jest dodatnie, więc dzielenie jest zawsze wykonalne.'
      - eq: 't_{\text{l}}^2 = \frac{2 H}{g}'
        op: 'Wyciągamy pierwiastek kwadratowy z obu stron, wybierając rozwiązanie dodatnie $t_{\text{l}} > 0$'
        why: 'Kontrola jednostek: $\sqrt{\frac{\text{m}}{\text{m/s}^2}} = \sqrt{\text{s}^2} = \text{s}$. Czas lotu zależy wyłącznie od wysokości $H$ i przyspieszenia $g$.'
      - eq: 't_{\text{l}} = \sqrt{\frac{2 H}{g}}'
        op: 'Podstawiamy czas lotu $t_{\text{l}}$ do równania ruchu poziomego $x(t) = v_0 t$, aby otrzymać zasięg $Z = x(t_{\text{l}})$'
        why: 'W poziomie ciało leci ze stałą prędkością $v_0$ dokładnie tak długo, jak długo spada w pionie.'
    final: 't_{\text{l}} = \sqrt{\frac{2 H}{g}}, \qquad Z = v_0 \sqrt{\frac{2 H}{g}}'
  - label: 'b) Równanie toru y(x)'
    task: 'y(x) = \,?'
    steps:
      - text: 'Wychodzimy z pary równań parametrycznych opisujących współrzędne ciała w dowolnej chwili $t \in [0;\; t_{\text{l}}]$:'
        eq: 'x = v_0 t \qquad \text{oraz} \qquad y = H - \frac{1}{2} g t^2'
        op: 'Z pierwszego równania wyznaczamy czas $t$ (dla $v_0 > 0$)'
        why: 'Równanie toru $y(x)$ to bezpośrednia zależność wysokości $y$ od odległości poziomej $x$, pozbawiona parametru czasu $t$.'
      - eq: 't = \frac{x}{v_0}'
        op: 'Podstawiamy $t = \frac{x}{v_0}$ do równania współrzędnej pionowej $y = H - \frac{1}{2} g t^2$'
        why: 'Podnosimy cały ułamek $\frac{x}{v_0}$ do kwadratu: $\left(\frac{x}{v_0}\right)^2 = \frac{x^2}{v_0^2}$.'
      - eq: 'y(x) = H - \frac{1}{2} g \left(\frac{x}{v_0}\right)^2'
        op: 'Porządkujemy czynniki liczbowe i stałe przed potęgą $x^2$'
        why: 'Dla $x \in [0;\; Z]$ współczynnik $-\frac{g}{2 v_0^2}$ jest ujemną stałą, co dowodzi, że wykresem funkcji $y(x)$ jest gałąź paraboli o wierzchołku w punkcie wyrzutu $(0,\; H)$ i ramionach skierowanych w dół.'
    final: 'y(x) = H - \frac{g}{2 v_0^2} x^2'
  - label: 'c) Wartość prędkości końcowej i kąt uderzenia o ziemię'
    task: 'v_{\text{k}} = \,?,\qquad \tan\alpha = \,?'
    steps:
      - text: 'W chwili uderzenia o podłoże ($t = t_{\text{l}}$) składowe wektora prędkości $\vec{v}_{\text{k}}$ wynoszą:'
        eq: 'v_x = v_0, \qquad v_y(t_{\text{l}}) = -g t_{\text{l}}'
        op: 'Obliczamy wartość prędkości końcowej $v_{\text{k}}$ z twierdzenia Pitagorasa dla składowych $v_x$ i $v_y$'
        why: 'Wektory składowe $\vec{v}_x$ i $\vec{v}_y$ są wzajemnie prostopadłe w każdej chwili lotu, a $(-g t_{\text{l}})^2 = (g t_{\text{l}})^2$.'
      - eq: '\begin{gathered} v_{\text{k}} = \sqrt{v_x^2 + v_y^2} \\ = \sqrt{v_0^2 + (g t_{\text{l}})^2} \end{gathered}'
        op: 'Podstawiamy $t_{\text{l}}^2 = \frac{2 H}{g}$, aby wyrazić $v_{\text{k}}$ bezpośrednio przez $v_0$, $g$ i $H$'
        why: 'Otrzymujemy $g^2 t_{\text{l}}^2 = g^2 \cdot \frac{2 H}{g} = 2 g H$ – ten sam wynik dałaby zasada zachowania energii mechanicznej!'
      - eq: '\begin{gathered} v_{\text{k}} = \sqrt{v_0^2 + g^2 \cdot \frac{2 H}{g}} \\ = \sqrt{v_0^2 + 2 g H} \end{gathered}'
        op: 'Teraz wyznaczamy kąt ostry $\alpha$ między wektorem $\vec{v}_{\text{k}}$ a poziomem z definicji tangensa'
        why: 'Przyprostokątna przeciwległa kątowi $\alpha$ to wartość składowej pionowej $|v_y| = g t_{\text{l}} = \sqrt{2 g H}$, a przyległa to składowa pozioma $v_x = v_0$.'
      - eq: '\begin{gathered} \tan\alpha = \frac{|v_y(t_{\text{l}})|}{v_x} = \frac{g t_{\text{l}}}{v_0} \\ = \frac{\sqrt{2 g H}}{v_0} \end{gathered}'
        op: 'Zestawiamy obie zależności w postaci końcowej'
    final: '\begin{gathered} v_{\text{k}} = \sqrt{v_0^2 + 2 g H}, \\ \tan\alpha = \frac{g t_{\text{l}}}{v_0} = \frac{\sqrt{2 g H}}{v_0} \end{gathered}'
result: 'Najważniejszy wniosek fizyczny: czas lotu $t_{\text{l}} = \sqrt{\frac{2H}{g}}$ w rzucie poziomym (bez oporu powietrza) jest **dokładnie taki sam** jak czas swobodnego spadania z wysokości $H$ – nie zależy ani od prędkości wyrzutu $v_0$, ani od masy ciała!'
```

```callout
kind: uwaga
title: Najczęstsze błędy w zadaniach z rzutu poziomego
text: |
  - **Mylenie wartości prędkości końcowej ze składową pionową:** przy uderzeniu o ziemię prędkość nie wynosi ani $v_0$, ani $g t_{\text{l}}$, lecz $v_{\text{k}} = \sqrt{v_0^2 + (g t_{\text{l}})^2}$. Pamiętaj też, że nigdy nie wolno dodawać składowych algebraicznie ($v_{\text{k}} \neq v_0 + g t_{\text{l}}$)!
  - **Zostawianie wartości $g$ w domyśle:** zawsze sprawdzaj, czy w zadaniu należy przyjąć dokładną wartość tablicową $g = 9{,}81\ \text{m/s}^2$, czy zaokrąglenie dydaktyczne $g = 10\ \text{m/s}^2$, i zapisuj przyjętą wartość jawnie na początku rozwiązania.
  - **Pomylenie kąta z poziomem i kąta z pionem:** $\tan\alpha = \frac{|v_y|}{v_x}$ daje kąt z **poziomem**; jeśli zadanie pyta o kąt $\gamma$ z **pionem**, to $\gamma = 90^\circ - \alpha$, czyli $\tan\gamma = \frac{v_x}{|v_y|}$.
```

## Dwa zadania rozwiązane krok po kroku z rzutu poziomego

Zobacz teraz, jak wyprowadzone przed chwilą wzory działają w dwóch klasycznych sytuacjach: przy zrzucie paczki z drona oraz przy wyznaczaniu nieznanej prędkości początkowej na podstawie pojedynczego punktu na torze.

```derivation
title: 'Przykład 2 – zrzut paczki ratunkowej z drona lecącego poziomo'
intro: 'Dron ratunkowy leci poziomo nad płaskim terenem na wysokości $H = 20\ \text{m}$ ze stałą prędkością $v_0 = 15\ \text{m/s}$ ($54\ \text{km/h}$). W pewnej chwili otwiera zaczep i uwalnia pakiet medyczny. Zaniedbujemy opór powietrza i przyjmujemy $g = 10\ \text{m/s}^2$. Oblicz: a) czas spadania paczki $t_{\text{l}}$ i odległość poziomą $Z$ przed celem, w jakiej dron musi ją zwolnić; b) wartość prędkości uderzenia paczki o ziemię $v_{\text{k}}$ oraz kąt $\alpha$, jaki wektor tej prędkości tworzy z poziomem.'
idea: 'W chwili uwolnienia paczka ma prędkość początkową dokładnie równą prędkości drona ($\vec{v}_0$ skierowana poziomo), więc wykonuje rzut poziomy. Najpierw zapisujemy wzory na literach i sprawdzamy jednostki, dopiero potem podstawiamy dane.'
parts:
  - label: 'a) Czas spadania i miejsce zrzutu przed celem'
    task: 't_{\text{l}} = \,?,\qquad Z = \,?'
    steps:
      - text: 'Stosujemy wyprowadzony wzór na czas lotu w rzucie poziomym (dla $H = 20\ \text{m}$ i przyjętego $g = 10\ \text{m/s}^2$):'
        eq: 't_{\text{l}} = \sqrt{\frac{2 H}{g}}'
        op: 'Sprawdzamy jednostkę ($\sqrt{\frac{\text{m}}{\text{m/s}^2}} = \text{s}$) i podstawiamy liczby'
        why: 'Czas spadania zależy wyłącznie od wysokości lotu drona i przyspieszenia ziemskiego.'
      - eq: '\begin{gathered} t_{\text{l}} = \sqrt{\frac{2 \cdot 20\ \text{m}}{10\ \text{m/s}^2}} \\ = \sqrt{4{,}0\ \text{s}^2} = 2{,}0\ \text{s} \end{gathered}'
        op: 'Obliczamy zasięg poziomy $Z = v_0 \cdot t_{\text{l}}$'
        why: 'W trakcie $2{,}0\ \text{s}$ spadania paczka zachowuje poziomą składową prędkości $v_x = v_0 = 15\ \text{m/s}$, dlatego dron musi uwolnić ją w odległości $Z$ przed celem.'
      - eq: '\begin{gathered} Z = v_0 \cdot t_{\text{l}} \\ = 15\ \text{m/s} \cdot 2{,}0\ \text{s} = 30\ \text{m} \end{gathered}'
        op: 'Zestawiamy czas lotu i wymaganą odległość zrzutu przed celem'
    final: 't_{\text{l}} = 2{,}0\ \text{s}, \qquad Z = 30\ \text{m}'
  - label: 'b) Prędkość końcowa i kąt uderzenia o ziemię'
    task: 'v_{\text{k}} = \,?,\qquad \alpha = \,?'
    steps:
      - text: 'Wyznaczamy składową poziomą i pionową wektora prędkości paczki tuż przed uderzeniem o podłoże (oś $OY$ w górę):'
        eq: '\begin{gathered} v_x = v_0 = 15\ \text{m/s} \\ v_y(t_{\text{l}}) = -g t_{\text{l}} \\ = -10\ \text{m/s}^2 \cdot 2{,}0\ \text{s} = -20\ \text{m/s} \end{gathered}'
        op: 'Składamy obie prostopadłe składowe z twierdzenia Pitagorasa'
        why: 'Wartość prędkości wypadkowej to długość przeciwprostokątnej trójkąta prostokątnego o przyprostokątnych $15\ \text{m/s}$ i $20\ \text{m/s}$.'
      - eq: '\begin{gathered} v_{\text{k}} = \sqrt{v_x^2 + v_y^2} \\ = \sqrt{(15\ \text{m/s})^2 + (-20\ \text{m/s})^2} \\ = \sqrt{225 + 400}\ \text{m/s} = 25\ \text{m/s} \end{gathered}'
        op: 'Kontrolujemy wynik drugim wzorem $v_{\text{k}} = \sqrt{v_0^2 + 2 g H}$ oraz wyznaczamy tangens kąta uderzenia $\alpha$'
        why: 'Sprawdzenie: $\sqrt{15^2 + 2 \cdot 10 \cdot 20} = \sqrt{225 + 400} = 25\ \text{m/s}$ – wynik jest w pełni spójny!'
      - eq: '\begin{gathered} \tan\alpha = \frac{|v_y(t_{\text{l}})|}{v_x} \\ = \frac{20\ \text{m/s}}{15\ \text{m/s}} = \frac{4}{3} \approx 1{,}333 \end{gathered}'
        op: 'Odczytujemy kąt ostry $\alpha$ z kalkulatora lub tablic i zestawiamy obie odpowiedzi'
        why: 'Ponieważ $|v_y| > v_x$ ($\tan\alpha > 1$), kąt uderzenia z poziomem jest większy niż $45^\circ$.'
    final: 'v_{\text{k}} = 25\ \text{m/s}, \qquad \alpha \approx 53{,}1^\circ'
result: 'Gdyby dron nie zmienił wysokości ani prędkości lotu, w chwili uderzenia paczki o ziemię znajdowałby się dokładnie $20\ \text{m}$ pionowo nad punktem lądowania (dokładnie tak jak maszt statku nad spadającym kamieniem w scenie interaktywnej!).'
```

W trzecim przykładzie odwracamy zagadnienie: znamy współrzędne jednego punktu $(x,\; y)$, przez który przeleciała kulka wyrzucona poziomo, i mamy odtworzyć jej nieznaną prędkość początkową $v_0$. Tu wykorzystamy bezpośrednio równanie toru oraz dokładną wartość przyspieszenia ziemskiego $g = 9{,}81\ \text{m/s}^2$.

```derivation
title: 'Przykład 3 – wyznaczanie prędkości początkowej z punktu (x, y) na torze'
intro: 'W pracowni fizycznej wyrzutnia sprężynowa wystrzeliwuje stalową kulkę poziomo z wysokości $H = 2{,}00\ \text{m}$ nad podłogą. W odległości poziomej $x = 2{,}40\ \text{m}$ od wyrzutni kulka przelatuje dokładnie przez środek obręczy czujnika umieszczonej na wysokości $y = 1{,}20\ \text{m}$ nad podłogą. Zaniedbujemy opór powietrza i przyjmujemy $g = 9{,}81\ \text{m/s}^2$. Oblicz wartość prędkości początkowej $v_0$ kulki.'
task: '\begin{gathered} H = 2{,}00\ \text{m},\; x = 2{,}40\ \text{m},\; y = 1{,}20\ \text{m}, \\ g = 9{,}81\ \text{m/s}^2,\qquad v_0 = \,? \end{gathered}'
idea: 'Podstawiamy współrzędne punktu $(x,\; y)$ do równania toru rzutu poziomego $y(x) = H - \frac{g}{2 v_0^2} x^2$, przekształcamy je najpierw na literach do postaci wzoru na $v_0$, sprawdzamy jednostki i dopiero wtedy wstawiamy dane pomiarowe.'
steps:
  - text: 'Zapisujemy równanie toru kulki (oś $OX$ poziomo, oś $OY$ pionowo w górę od podłogi):'
    eq: 'y = H - \frac{g x^2}{2 v_0^2}'
    op: 'Przenosimy wyraz ułamkowy na lewą stronę, a $y$ na prawą stronę równania'
    why: 'Różnica $H - y$ to pionowe obniżenie kulki od chwili wystrzału do przejścia przez obręcz ($H - y > 0$).'
  - eq: '\frac{g x^2}{2 v_0^2} = H - y'
    op: 'Mnożymy obie strony przez $2 v_0^2$ i dzielimy przez $2(H - y) > 0$, aby wyznaczyć $v_0^2$'
    why: 'Ponieważ kulka opadła poniżej poziomu wyrzutu, zachodzi $H - y > 0$, więc dzielenie przez $2(H - y)$ jest wykonalne i zachowuje dodatniość prawej strony.'
  - eq: 'v_0^2 = \frac{g x^2}{2(H - y)}'
    op: 'Wyciągamy pierwiastek kwadratowy ($v_0 > 0$, $x > 0$)'
    why: 'Czynnik $x^2$ można wyciągnąć przed znak pierwiastka jako $x$, co upraszcza rachunek i kontrolę jednostek.'
  - eq: 'v_0 = x \sqrt{\frac{g}{2(H - y)}}'
    op: 'Sprawdzamy jednostkę otrzymanego wzoru w układzie SI'
    why: 'Pod pierwiastkiem metry się skracają, zostaje $\text{s}^{-2}$, a po spierwiastkowaniu otrzymujemy $\text{s}^{-1}$, co po pomnożeniu przez metr daje $\text{m/s}$.'
  - eq: '\begin{gathered} [v_0] = \text{m} \cdot \sqrt{\frac{\text{m/s}^2}{\text{m}}} \\ = \text{m} \cdot \sqrt{\frac{1}{\text{s}^2}} = \text{m/s} \end{gathered}'
    op: 'Obliczamy obniżenie $H - y = 2{,}00\ \text{m} - 1{,}20\ \text{m} = 0{,}80\ \text{m}$ i podstawiamy dane liczbowe'
    why: 'Dane $H$, $y$ i $x$ mają trzy cyfry znaczące, jednak po odjęciu $H - y = 0{,}80\ \text{m}$ różnica zachowuje już tylko dwie cyfry znaczące (zera wiodącego nie liczymy).'
  - eq: '\begin{gathered} v_0 = 2{,}40\ \text{m} \cdot \sqrt{\frac{9{,}81\ \text{m/s}^2}{2 \cdot 0{,}80\ \text{m}}} \\ = 2{,}40\ \text{m} \cdot \sqrt{\frac{9{,}81}{1{,}6}\ \text{s}^{-2}} \end{gathered}'
    op: 'Obliczamy iloraz pod pierwiastkiem ($\frac{9{,}81}{1{,}6} = 6{,}13125$), wyciągamy pierwiastek ($\approx 2{,}476\ \text{s}^{-1}$) i mnożymy przez $2{,}40\ \text{m}$'
    why: 'W trakcie pośrednich kroków zachowujemy cyfry zapasu ($5{,}94\ \text{m/s}$), a końcowy wynik zaokrąglamy do dwóch cyfr znaczących.'
  - eq: '\begin{gathered} v_0 \approx 2{,}40\ \text{m} \cdot 2{,}476\ \text{s}^{-1} \\ \approx 5{,}94\ \text{m/s} \approx 5{,}9\ \text{m/s} \end{gathered}'
    op: 'Zapisujemy końcową odpowiedź zaokrągloną do dwóch cyfr znaczących'
final: 'v_0 \approx 5{,}9\ \text{m/s}'
result: 'Ta sama zależność ma prosty sens fizyczny: czas dolotu kulki do obręczy wynosi $t = \sqrt{\frac{2(H - y)}{g}} \approx 0{,}404\ \text{s}$ (po zaokrągleniu $0{,}40\ \text{s}$), więc w poziomie kulka przebyła $2{,}40\ \text{m}$ z prędkością $v_0 = \frac{x}{t} = \frac{2{,}40\ \text{m}}{0{,}404\ \text{s}} \approx 5{,}9\ \text{m/s}$.'
```

## Zadania do samodzielnej próby

Rozwiąż poniższe trzy zadania na kartce – pilnując jasnego wyboru osi $OX$ i $OY$, wyprowadzeń na literach i jawnej wartości przyspieszenia ziemskiego $g$ – a następnie porównaj swoją pracę z pełnym rozwiązaniem krok po kroku.

```reveal
title: 'Zadanie 1 – samolot lecący w bocznym wietrze'
prompt: 'Samolot sportowy utrzymuje prędkość własną względem powietrza o wartości $v_{\text{s}} = 240\ \text{km/h}$ skierowaną dokładnie na północ. Jednocześnie na wysokości przelotowej wieje stały wiatr z zachodu na wschód z prędkością $v_{\text{w}} = 70\ \text{km/h}$. Oblicz: a) wartość prędkości wypadkowej samolotu względem ziemi $v$, b) tangens kąta odchylenia toru $\beta$ od kierunku północnego ku wschodowi oraz odległość $s_x$, o jaką wiatr zniesie samolot na wschód w ciągu $30\ \text{min}$ lotu.'
hint: 'Wektory $\vec{v}_{\text{s}}$ (na północ) i $\vec{v}_{\text{w}}$ (na wschód) są do siebie prostopadłe. Użyj twierdzenia Pitagorasa (zwróć uwagę na znaną trójkę pitagorejską $7\text{–}24\text{–}25$!) oraz definicji tangensa w trójkącie prędkości.'
idea: 'Prędkość wypadkowa względem ziemi to suma wektorowa $\vec{v} = \vec{v}_{\text{s}} + \vec{v}_{\text{w}}$ dwóch wektorów prostopadłych. Ruch na wschód odbywa się niezależnie od ruchu na północ ze stałą składową $v_x = v_{\text{w}}$.'
parts:
  - label: 'a) Wartość prędkości samolotu względem ziemi'
    task: 'v = \sqrt{v_{\text{s}}^2 + v_{\text{w}}^2}'
    steps:
      - text: 'Przyjmujemy oś $OX$ na wschód i oś $OY$ na północ. Wektory $\vec{v}_{\text{s}}$ i $\vec{v}_{\text{w}}$ są prostopadłe, więc stosujemy twierdzenie Pitagorasa:'
        eq: 'v = \sqrt{v_{\text{s}}^2 + v_{\text{w}}^2}'
        op: 'Podstawiamy $v_{\text{s}} = 240\ \text{km/h}$ oraz $v_{\text{w}} = 70\ \text{km/h}$'
        why: 'Obie prędkości są podane w tej samej jednostce $\text{km/h}$, więc wynik również otrzymamy bezpośrednio w $\text{km/h}$.'
      - eq: '\begin{gathered} v = \sqrt{(240\ \text{km/h})^2 + (70\ \text{km/h})^2} \\ v = \sqrt{57600 + 4900}\ \text{km/h} = \sqrt{62500}\ \text{km/h} \end{gathered}'
        op: 'Wyciągamy pierwiastek $\sqrt{62500} = 250$'
        why: 'Ponieważ $25^2 = 625$, zachodzi $250^2 = 62500$.'
    final: 'v = 250\ \text{km/h}'
  - label: 'b) Kąt odchylenia kursu i znos na wschód po 30 min'
    task: '\tan\beta = \,?,\qquad s_x = \,?'
    steps:
      - text: 'W trójkącie prostokątnym prędkości bok naprzeciw kąta odchylenia $\beta$ (od północy) to $v_{\text{w}}$, a bok przyległy to $v_{\text{s}}$:'
        eq: '\begin{gathered} \tan\beta = \frac{v_{\text{w}}}{v_{\text{s}}} \\ = \frac{70\ \text{km/h}}{240\ \text{km/h}} = \frac{7}{24} \approx 0{,}292 \end{gathered}'
        op: 'Odczytujemy przybliżoną wartość kąta $\beta$ i przeliczamy czas $t = 30\ \text{min}$ na godziny'
        why: 'Prędkość wiatru podano w $\text{km/h}$, więc do obliczenia przesunięcia $s_x$ w kilometrach musimy wyrazić czas w godzinach ($30\ \text{min} = 0{,}50\ \text{h}$).'
      - eq: '\beta \approx 16{,}3^\circ, \qquad t = 30\ \text{min} = 0{,}50\ \text{h}'
        op: 'Obliczamy znos na wschód ze wzoru $s_x = v_{\text{w}} \cdot t$'
        why: 'Na mocy zasady niezależności ruchów przesunięcie wzdłuż osi $OX$ zależy wyłącznie od składowej prędkości wiatru i czasu lotu.'
      - eq: 's_x = 70\ \text{km/h} \cdot 0{,}50\ \text{h} = 35\ \text{km}'
        op: 'Zestawiamy tangens kąta, kąt odchylenia oraz przesunięcie na wschód'
    final: '\begin{gathered} \tan\beta = \frac{7}{24}\ (\beta \approx 16{,}3^\circ), \\ s_x = 35\ \text{km} \end{gathered}'
```

```reveal
title: 'Zadanie 2 – rzut poziomy kamienia z klifu (z dokładną wartością g = 9,81 m/s²)'
prompt: 'Z pionowego klifu o wysokości $H = 19{,}62\ \text{m}$ nad spokojną taflą jeziora rzucono poziomo kamień z prędkością początkową $v_0 = 15{,}0\ \text{m/s}$. Zaniedbujemy opór powietrza i przyjmujemy $g = 9{,}81\ \text{m/s}^2$. Oblicz: a) czas lotu kamienia $t_{\text{l}}$ i jego zasięg $Z$, b) wartość prędkości $v_{\text{k}}$ oraz kąt $\alpha$ względem powierzchni wody w chwili uderzenia.'
hint: 'Zwróć uwagę na iloraz $\frac{2 \cdot 19{,}62}{9{,}81}$ – upraszcza się dokładnie do liczby całkowitej! Pamiętaj, że prędkość końcowa składa się z dwóch prostopadłych składowych $v_x = v_0$ i $v_y = -g t_{\text{l}}$.'
idea: 'Korzystamy z wyprowadzonych wzorów rzutu poziomego: najpierw z wysokości $H$ wyznaczamy czas lotu $t_{\text{l}}$, potem zasięg $Z$, składową pionową $v_y(t_{\text{l}})$, wartość prędkości wypadkowej $v_{\text{k}}$ i kąt $\alpha$.'
parts:
  - label: 'a) Czas lotu i zasięg kamienia'
    task: 't_{\text{l}} = \,?,\qquad Z = \,?'
    steps:
      - text: 'Wyznaczamy czas lotu z równania $y(t_{\text{l}}) = H - \frac{1}{2} g t_{\text{l}}^2 = 0$:'
        eq: 't_{\text{l}} = \sqrt{\frac{2 H}{g}}'
        op: 'Podstawiamy $H = 19{,}62\ \text{m}$ i $g = 9{,}81\ \text{m/s}^2$'
        why: 'Zauważamy, że $2 \cdot 19{,}62 = 39{,}24 = 4 \cdot 9{,}81$, więc ułamek pod pierwiastkiem jest dokładny.'
      - eq: '\begin{gathered} t_{\text{l}} = \sqrt{\frac{2 \cdot 19{,}62\ \text{m}}{9{,}81\ \text{m/s}^2}} \\ = \sqrt{4{,}00\ \text{s}^2} = 2{,}00\ \text{s} \end{gathered}'
        op: 'Obliczamy zasięg poziomy $Z = v_0 \cdot t_{\text{l}}$'
        why: 'W poziomie ruch jest jednostajny z prędkością $v_x = v_0 = 15{,}0\ \text{m/s}$.'
      - eq: 'Z = 15{,}0\ \text{m/s} \cdot 2{,}00\ \text{s} = 30{,}0\ \text{m}'
        op: 'Zestawiamy czas lotu i zasięg'
    final: 't_{\text{l}} = 2{,}00\ \text{s}, \qquad Z = 30{,}0\ \text{m}'
  - label: 'b) Wartość prędkości końcowej i kąt uderzenia o wodę'
    task: 'v_{\text{k}} = \,?,\qquad \alpha = \,?'
    steps:
      - text: 'Obliczamy składową pionową prędkości w chwili $t_{\text{l}} = 2{,}00\ \text{s}$ (oś $OY$ w górę):'
        eq: '\begin{gathered} v_y(t_{\text{l}}) = -g t_{\text{l}} \\ = -9{,}81\ \text{m/s}^2 \cdot 2{,}00\ \text{s} = -19{,}62\ \text{m/s} \end{gathered}'
        op: 'Obliczamy wartość prędkości wypadkowej $v_{\text{k}} = \sqrt{v_x^2 + v_y^2}$'
        why: 'Składowa pozioma pozostała niezmieniona ($v_x = 15{,}0\ \text{m/s}$), a składowa pionowa jest do niej prostopadła.'
      - eq: '\begin{gathered} v_{\text{k}} = \sqrt{(15{,}0\ \text{m/s})^2 + (-19{,}62\ \text{m/s})^2} \\ = \sqrt{225{,}0 + 384{,}94}\ \text{m/s} \\ = \sqrt{609{,}94}\ \text{m/s} \approx 24{,}7\ \text{m/s} \end{gathered}'
        op: 'Wyznaczamy tangens kąta $\alpha$ między wektorem $\vec{v}_{\text{k}}$ a powierzchnią wody'
        why: 'Powierzchnia wody jest pozioma, więc szukany kąt $\alpha$ spełnia zależność $\tan\alpha = \frac{|v_y|}{v_x}$.'
      - eq: '\begin{gathered} \tan\alpha = \frac{19{,}62\ \text{m/s}}{15{,}0\ \text{m/s}} = 1{,}308 \\ \implies \alpha \approx 52{,}6^\circ \end{gathered}'
        op: 'Zestawiamy oba wyniki zaokrąglone do trzech cyfr znaczących'
    final: '\begin{gathered} v_{\text{k}} \approx 24{,}7\ \text{m/s}, \\ \alpha \approx 52{,}6^\circ \end{gathered}'
```

```reveal
title: 'Zadanie 3 – czy piłka tenisowa przeleci nad siatką? (zastosowanie równania toru)'
prompt: 'Zawodniczka tenisa uderza piłkę dokładnie poziomo z wysokości $H = 2{,}15\ \text{m}$ nad kortem w odległości poziomej $x_{\text{s}} = 12{,}0\ \text{m}$ przed siatką o wysokości $h_{\text{s}} = 0{,}90\ \text{m}$. Zaniedbujemy opór powietrza i przyjmujemy $g = 10\ \text{m/s}^2$. Oblicz: a) minimalną prędkość początkową $v_{0,\min}$, przy której piłka przeleci tuż nad górną krawędzią siatki, b) na jakiej wysokości nad kortem (oraz ile nad siatką) znajdzie się piłka na linii siatki, jeśli zostanie uderzona poziomo z prędkością $v_0 = 30{,}0\ \text{m/s}$.'
hint: 'Skorzystaj z równania toru $y(x) = H - \frac{g x^2}{2 v_0^2}$. W podpunkcie a) wstaw warunek graniczny $y(x_{\text{s}}) = h_{\text{s}}$ i wyznacz $v_{0,\min}$ na literach; w podpunkcie b) podstaw bezpośrednio $x = 12{,}0\ \text{m}$ oraz $v_0 = 30{,}0\ \text{m/s}$.'
idea: 'Równanie toru $y(x)$ pozwala zbadać wysokość piłki dokładnie na linii siatki bez konieczności osobnego liczenia czasu dolotu do siatki.'
parts:
  - label: 'a) Minimalna prędkość początkowa nad siatką'
    task: 'v_{0,\min} = \,?'
    steps:
      - text: 'Aby piłka przeleciała nad siatką na odległości $x_{\text{s}}$, jej wysokość musi spełniać warunek $y(x_{\text{s}}) \ge h_{\text{s}}$:'
        eq: 'H - \frac{g x_{\text{s}}^2}{2 v_0^2} \ge h_{\text{s}}'
        op: 'Przenosimy ułamek na prawą stronę, a $h_{\text{s}}$ na lewą stronę'
        why: 'Różnica $H - h_{\text{s}}$ to maksymalne dopuszczalne opadnięcie piłki na drodze od miejsca uderzenia do siatki. W tym zadaniu odległość ta wynosi $12{,}0\ \text{m}$.'
      - eq: 'H - h_{\text{s}} \ge \frac{g x_{\text{s}}^2}{2 v_0^2}'
        op: 'Mnożymy obie strony przez dodatnie $v_0^2$ i dzielimy przez dodatnią różnicę $H - h_{\text{s}}$'
        why: 'Ponieważ $v_0^2 > 0$ oraz $H - h_{\text{s}} = 1{,}25\ \text{m} > 0$, obie operacje zachowują zwrot nierówności.'
      - eq: 'v_0^2 \ge \frac{g x_{\text{s}}^2}{2(H - h_{\text{s}})}'
        op: 'Wyciągamy pierwiastek kwadratowy ($v_0 > 0$, $x_{\text{s}} > 0$) i odczytujemy wartość graniczną $v_{0,\min}$'
        why: 'Sprawdzenie jednostki: $\text{m} \cdot \sqrt{\frac{\text{m/s}^2}{\text{m}}} = \text{m/s}$.'
      - eq: 'v_{0,\min} = x_{\text{s}} \sqrt{\frac{g}{2(H - h_{\text{s}})}}'
        op: 'Podstawiamy $x_{\text{s}} = 12{,}0\ \text{m}$, modelowe $g = 10\ \text{m/s}^2$ oraz $H - h_{\text{s}} = 2{,}15\ \text{m} - 0{,}90\ \text{m} = 1{,}25\ \text{m}$'
        why: 'Mianownik pod pierwiastkiem wynosi $2 \cdot 1{,}25\ \text{m} = 2{,}50\ \text{m}$, więc przy modelowym $g = 10\ \text{m/s}^2$ iloraz pod pierwiastkiem daje dokładnie $4{,}00\ \text{s}^{-2}$.'
      - eq: '\begin{gathered} v_{0,\min} = 12{,}0\ \text{m} \cdot \sqrt{\frac{10\ \text{m/s}^2}{2 \cdot 1{,}25\ \text{m}}} \\ = 12{,}0\ \text{m} \cdot \sqrt{4{,}00\ \text{s}^{-2}} = 12{,}0\ \text{m} \cdot 2{,}00\ \text{s}^{-1} \end{gathered}'
        op: 'Wykonujemy mnożenie $12{,}0 \cdot 2{,}00$'
    final: 'v_{0,\min} = 24{,}0\ \text{m/s}'
  - label: 'b) Wysokość piłki nad kortem przy prędkości 30,0 m/s'
    task: 'y(12{,}0\ \text{m}) = \,?'
    steps:
      - text: 'Podstawiamy $H = 2{,}15\ \text{m}$, $g = 10\ \text{m/s}^2$, $x_{\text{s}} = 12{,}0\ \text{m}$ i $v_0 = 30{,}0\ \text{m/s}$ do równania toru:'
        eq: 'y(x_{\text{s}}) = H - \frac{g x_{\text{s}}^2}{2 v_0^2}'
        op: 'Wstawiamy dane liczbowe z jednostkami'
        why: 'Ponieważ $30{,}0\ \text{m/s} > v_{0,\min} = 24{,}0\ \text{m/s}$, piłka na pewno przeleci z zapasem nad siatką.'
      - eq: '\begin{gathered} y(12{,}0\ \text{m}) = 2{,}15\ \text{m} - \frac{10\ \text{m/s}^2 \cdot (12{,}0\ \text{m})^2}{2 \cdot (30{,}0\ \text{m/s})^2} \\ = 2{,}15\ \text{m} - \frac{1440\ \text{m}^3/\text{s}^2}{1800\ \text{m}^2/\text{s}^2} \end{gathered}'
        op: 'Upraszczamy ułamek $\frac{1440}{1800} = 0{,}80\ \text{m}$ i odejmujemy go od $2{,}15\ \text{m}$'
        why: 'Kontrola jednostek ułamka: $\frac{\text{m}^3/\text{s}^2}{\text{m}^2/\text{s}^2} = \text{m}$.'
      - eq: '\begin{gathered} y(12{,}0\ \text{m}) = 2{,}15\ \text{m} - 0{,}80\ \text{m} \\ = 1{,}35\ \text{m} \end{gathered}'
        op: 'Obliczamy zapas wysokości nad siatką ($1{,}35\ \text{m} - 0{,}90\ \text{m} = 0{,}45\ \text{m}$)'
    final: '\begin{gathered} y(12{,}0\ \text{m}) = 1{,}35\ \text{m} \\ (\text{zapas } 0{,}45\ \text{m nad siatką}) \end{gathered}'
```

## Sprawdź się

```quiz
title: 'Quiz podsumowujący – ruchy złożone, względność i rzut poziomy'
questions:
  - question: 'Pociąg jedzie po prostym, poziomym torze ze stałą prędkością $120\ \text{km/h}$. Pasażer siedzący w zamkniętym przedziale puszcza swobodnie klucze ze spoczywającej względem niego dłoni. Gdzie spadną klucze (pomijamy ruch powietrza w wagonie)?'
    options:
      - text: 'Kilka metrów za pasażerem, ponieważ pociąg odjechał do przodu w czasie spadania kluczy.'
        feedback: 'W chwili puszczenia klucze nie tracą prędkości pociągu – mają tę samą prędkość poziomą $120\ \text{km/h}$ i poruszają się do przodu razem z podłogą wagonu.'
      - text: 'Przed pasażerem, ponieważ siła grawitacji przyspiesza je w stronę jazdy pociągu.'
        feedback: 'Siła grawitacji działa pionowo w dół i nie nadaje kluczom żadnego przyspieszenia poziomego.'
      - text: 'Dokładnie pionowo pod dłonią pasażera, tak samo jakby pociąg stał na stacji.'
        correct: true
      - text: 'Klucze zawisną w powietrzu, ponieważ w jadącym pociągu zanika przyspieszenie ziemskie.'
        feedback: 'Ruch jednostajny prostoliniowy pociągu jest układem inercjalnym – przyspieszenie ziemskie działa w nim dokładnie tak samo jak na peronie.'
    explanation: 'Zgodnie z zasadą względności Galileusza jadący ze stałą prędkością pociąg jest układem inercjalnym równoważnym spoczywającej stacji. Zarówno klucze, jak i podłoga wagonu przemieszczają się w poziomie o taką samą odległość w czasie spadania.'
  - question: 'Kajakarz chce jak najszybciej przepłynąć na drugi brzeg prostej rzeki o silnym nurcie (nie zależy mu na konkretnym miejscu przybicia do brzegu). Jak powinien ustawić dziób kajaka?'
    options:
      - text: 'Dokładnie prostopadle do brzegu rzeki.'
        correct: true
      - text: 'Pod skosem w górę rzeki, aby walczyć z nurtem i nie dać się znieść.'
        feedback: 'Skierowanie dziobu pod prąd zmniejsza składową prędkości prostopadłą do brzegu ($v_y = v_{\text{ł}} \cos\theta < v_{\text{ł}}$), co wydłuża czas przeprawy.'
      - text: 'Pod skosem w dół rzeki, aby nurt pomógł szybciej dotrzeć na drugi brzeg.'
        feedback: 'Nurt działa wyłącznie równolegle do brzegów i nie zwiększa składowej poprzecznej $v_y$; odchylenie dziobu w dół rzeki zmniejsza $v_y$ i wydłuża czas przeprawy.'
      - text: 'Pod kątem $45^\circ$ w górę rzeki niezależnie od prędkości nurtu.'
        feedback: 'Kąt $45^\circ$ daje składową poprzeczną tylko $v_{\text{ł}} \cos 45^\circ \approx 0{,}71\,v_{\text{ł}}$, zamiast pełnej wartości $v_{\text{ł}}$.'
    explanation: 'Czas przeprawy wynosi $t = \frac{d}{v_y}$. Ponieważ ruch poprzeczny jest niezależny od nurtu, $t$ osiąga minimum wtedy, gdy składowa $v_y$ jest maksymalna, czyli gdy cały wektor prędkości własnej jest skierowany prostopadle do brzegu ($v_y = v_{\text{ł}}$).'
  - question: 'Z krawędzi stołu o wysokości $H$ w tej samej chwili puszczono swobodnie kulkę A o masie $1{,}0\ \text{kg}$ ($v_{0A} = 0$) i wyrzucono dokładnie poziomo kulkę B o masie $4{,}0\ \text{kg}$ z prędkością $v_{0B} = 10\ \text{m/s}$. Zaniedbujemy opór powietrza. Która kulka pierwsza uderzy w poziomą podłogę?'
    options:
      - text: 'Kulka A, ponieważ pokonuje znacznie krótszą drogę pionową w dół.'
        feedback: 'Droga po torze kulki B jest dłuższa, ale jej ruch pionowy przebiega niezależnie od poziomego z dokładnie takim samym przyspieszeniem $g$.'
      - text: 'Kulka B, ponieważ ma cztery razy większą masę.'
        feedback: 'W spadku swobodnym bez oporu powietrza wszystkie ciała mają to samo przyspieszenie $g$ niezależnie od masy.'
      - text: 'Kulka B, ponieważ ma większą całkowitą prędkość początkową.'
        feedback: 'Prędkość początkowa kulki B jest skierowana wyłącznie poziomo ($v_{0y} = 0$), więc nie przyspiesza opadania w dół.'
      - text: 'Obie kulki uderzą w podłogę dokładnie w tej samej chwili.'
        correct: true
    explanation: 'Ruch pionowy obu kulek opisuje to samo równanie $y(t) = H - \frac{1}{2} g t^2$ (obie startują z $y_0 = H$ i $v_{0y} = 0$). Czas lotu obu kulek jest więc identyczny: $t_{\text{l}} = \sqrt{\frac{2H}{g}}$.'
  - question: 'W rzucie poziomym bez oporu powietrza zwiększono czterokrotnie wysokość wyrzutu ($H_2 = 4 H_1$), zachowując tę samą prędkość początkową $v_0$. Jak zmieni się zasięg rzutu $Z$?'
    options:
      - text: 'Wzrośnie czterokrotnie.'
        feedback: 'Zasięg jest proporcjonalny do czasu lotu $t_{\text{l}} = \sqrt{\frac{2H}{g}}$, a wysokość stoi pod pierwiastkiem kwadratowym!'
      - text: 'Wzrośnie dwukrotnie.'
        correct: true
      - text: 'Wzrośnie szesnastokrotnie.'
        feedback: 'Pod pierwiastkiem wstawiamy $4 H_1$, a $\sqrt{4} = 2$, nie $4^2 = 16$.'
      - text: 'Pozostanie bez zmian, ponieważ prędkość pozioma $v_0$ się nie zmieniła.'
        feedback: 'Ciało leci w poziomie ze stałą prędkością $v_0$, ale dzięki większej wysokości pozostaje w powietrzu dwa razy dłużej, więc dolatuje dwa razy dalej.'
    explanation: 'Ze wzoru $Z = v_0 \sqrt{\frac{2H}{g}}$ wynika: $Z_2 = v_0 \sqrt{\frac{2 \cdot (4 H_1)}{g}} = \sqrt{4} \cdot v_0 \sqrt{\frac{2 H_1}{g}} = 2 Z_1$.'
  - question: 'Podczas rzutu poziomego bez oporu powietrza (przed uderzeniem o podłoże) jak zmieniają się składowa pozioma $v_x$, wartość składowej pionowej $|v_y|$ oraz kąt $\alpha$ wektora prędkości z poziomem?'
    options:
      - text: 'Wszystkie trzy wielkości ($v_x$, $|v_y|$ i $\alpha$) rosną wraz z czasem.'
        feedback: 'W poziomie na ciało nie działa żadna siła, więc składowa $v_x = v_0$ pozostaje stała przez cały lot.'
      - text: '$v_x$ maleje, $|v_y|$ rośnie, a kąt $\alpha$ pozostaje stały.'
        feedback: 'Bez oporu powietrza składowa pozioma $v_x$ nie maleje, a skoro $|v_y|$ rośnie, to stosunek $\tan\alpha = \frac{|v_y|}{v_x}$ musi rosnąć.'
      - text: '$v_x$ pozostaje stała, natomiast $|v_y|$ oraz kąt $\alpha$ rosną wraz z czasem.'
        correct: true
      - text: '$v_x$ i $|v_y|$ są stałe, a kąt $\alpha$ maleje.'
        feedback: 'W pionie ciało spada z przyspieszeniem $g$, więc wartość składowej pionowej rośnie liniowo: $|v_y| = g t$.'
    explanation: 'W rzucie poziomym $v_x = v_0 = \text{const}$ oraz $|v_y| = g t$ rośnie proporcjonalnie do czasu. Stąd $\tan\alpha = \frac{g t}{v_0}$ rośnie z czasem, czyli tor nachyla się coraz bardziej stromo w dół (gałąź paraboli).'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - **Zasada względności Galileusza:** prawa mechaniki są takie same we wszystkich układach inercjalnych, a prędkości składamy wektorowo: $\vec{v}_{\text{wzgl.\,brzegu}} = \vec{v}_{\text{własna}} + \vec{v}_{\text{unoszenia}}$.
  - **Przeprawa przez rzekę o szerokości $d$:** najkrótszy czas $t_{\min} = \frac{d}{v_{\text{ł}}}$ daje dziób ustawiony prostopadle do brzegu (ze znosem $s_x = v_{\text{rz}} t_{\min}$); dopłynięcie dokładnie naprzeciw wymaga warunku $v_{\text{ł}} > v_{\text{rz}}$ i ustawienia dziobu pod kątem $\sin\theta = \frac{v_{\text{rz}}}{v_{\text{ł}}}$ w górę rzeki.
  - **Zasada niezależności ruchów w rzucie poziomym (bez oporu powietrza):** ruch rozkłada się na jednostajny w poziomie ($x = v_0 t$, $v_x = v_0$) oraz spadek swobodny w pionie ($y = H - \frac{1}{2} g t^2$, $v_y = -g t$ przy osi $OY$ w górę).
  - **Kluczowe wzory rzutu poziomego:** czas lotu $t_{\text{l}} = \sqrt{\frac{2H}{g}}$ (nie zależy od $v_0$ ani od masy!), zasięg $Z = v_0 \sqrt{\frac{2H}{g}}$, paraboliczne równanie toru $y(x) = H - \frac{g}{2 v_0^2} x^2$, wartość prędkości końcowej $v_{\text{k}} = \sqrt{v_0^2 + 2 g H}$ oraz kąt z poziomem $\tan\alpha = \frac{g t_{\text{l}}}{v_0}$.
```
