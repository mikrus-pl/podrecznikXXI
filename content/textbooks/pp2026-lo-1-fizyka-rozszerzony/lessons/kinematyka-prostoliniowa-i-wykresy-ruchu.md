---
title: 'Kinematyka prostoliniowa: położenie, przemieszczenie, równania ruchu i wykresy'
requirements: ["II.1", "II.2", "II.3", "II.4", "II.5", "II.6"]
minutes: 50
status: recenzja
goals:
  - odróżnisz położenie, tor, drogę oraz wektor przemieszczenia i wyjaśnisz różnicę między prędkością średnią a średnią wartością prędkości,
  - zapiszesz równania ruchu prostoliniowego jednostajnego i jednostajnie zmiennego ze spójną konwencją znaków na osi oraz poprawnie zinterpretujesz znak składowej przyspieszenia,
  - wyprowadzisz bez skrótów wzór bez czasu i zastosujesz równania ruchu do wyznaczania drogi hamowania oraz czasu i miejsca spotkania dwóch ciał,
  - odczytasz z tabel oraz wykresów zależności położenia, prędkości i przyspieszenia od czasu składową przyspieszenia, chwilę zawracania, przemieszczenie i drogę.
keywords: [kinematyka prostoliniowa, układ odniesienia, położenie, tor, droga, przemieszczenie, prędkość średnia, przyspieszenie, równania ruchu, wzór bez czasu, wykres prędkości od czasu]
---

## Okrążenie na bieżni, czyli kiedy prędkość średnia wynosi zero

Wyobraź sobie biegaczkę startującą w biegu na $400\ \text{m}$ na pełnym okrążeniu stadionu lekkoatletycznego. Po dokładnie $50\ \text{s}$ biegu przekracza linię mety, która pokrywa się z linią startu. Stoper i długość toru mówią jasno: biegaczka przebiegła drogę $s = 400\ \text{m}$, więc średnio pokonywała $\frac{400\ \text{m}}{50\ \text{s}} = 8{,}0\ \text{m/s}$.

A teraz spójrz na położenie biegaczki na początku i na końcu biegu. W chwili startu stała na linii startu, a po $50\ \text{s}$ stoi dokładnie w tym samym miejscu. Z punktu widzenia fizyki jej wektor przemieszczenia $\Delta\vec{r}$ od startu do mety jest wektorem zerowym, dlatego wektor jej prędkości średniej wynosi $\vec{v}_{\text{śr}} = \vec{0}$!

Rozróżnienie drogi i przemieszczenia nie jest słowną zagadką, lecz fundamentem kinematyki na poziomie rozszerzonym. W wielu zadaniach ciało porusza się po prostej, hamuje, zatrzymuje się i zawraca. Jeżeli nie odróżnisz skalarnej drogi $s$ od wektorowego przemieszczenia $\Delta\vec{r}$ oraz nie przypiszesz składowym prędkości $v_x$ i przyspieszenia $a_x$ właściwych znaków, równania ruchu przestaną opisywać rzeczywistość. W tej lekcji zbudujesz kompletny, spójny aparat kinematyki jednowymiarowej – od równań ze znakami po czytanie wykresów z zawracaniem.

```recap
title: Zanim zaczniesz – przypomnij sobie fundamenty kinematyki i wektorów
prompt: Rozwiń wybraną kartę, jeśli chcesz odświeżyć podstawy ruchu prostoliniowego, wykresy z zakresu podstawowego lub rozkładanie wektorów na składowe.
tabs:
  - label: Ruch jednostajny i pole pod wykresem
    text: 'W ruchu jednostajnym prostoliniowym ciało porusza się ze stałą prędkością ($v = \text{const}$), a pole prostokąta pod wykresem $v(t)$ (dla ruchu bez zmiany zwrotu) odpowiada przebytej drodze $s = v \cdot t$.'
    link: /lekcja/pp2026-lo-2-fizyka-podstawowy/ruch-jednostajny-prostoliniowy
    linkLabel: Otwórz lekcję o ruchu jednostajnym prostoliniowym
  - label: Ruch jednostajnie zmienny
    text: 'Gdy prędkość zmienia się o równe przyrosty w równych odstępach czasu, przyspieszenie $a = \frac{\Delta v}{\Delta t}$ jest stałe, a jego jednostką w układzie SI jest $\text{m/s}^2$.'
    link: /lekcja/pp2026-lo-2-fizyka-podstawowy/ruch-jednostajnie-zmienny-i-przyspieszenie
    linkLabel: Otwórz lekcję o ruchu jednostajnie zmiennym
  - label: Wykresy ruchu i dane pomiarowe
    text: 'Wykresy $x(t)$, $v(t)$ i $a(t)$ są trzema różnymi spojrzeniami na ten sam ruch. Nachylenie linii mówi o szybkości zmiany wielkości z osi pionowej.'
    link: /lekcja/pp2026-lo-2-fizyka-podstawowy/wykresy-ruchu-i-dane-pomiarowe
    linkLabel: Otwórz lekcję o wykresach ruchu i danych pomiarowych
  - label: Wektory i składowe ze znakiem
    text: 'W ruchu po linii prostej każdy wektor (przemieszczenia, prędkości, przyspieszenia) zastępujemy jego składową na osi $OX$: dodatnią, gdy wektor ma zwrot zgodny z osią, lub ujemną, gdy ma zwrot przeciwny.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/wektory-i-rozkladanie-na-skladowe
    linkLabel: Otwórz lekcję o wektorach i składowych
```

## Układ odniesienia, położenie, tor, droga i przemieszczenie

Ruch każdego ciała można opisać wyłącznie względem wybranego **układu odniesienia**. Układ odniesienia składa się z trzech elementów:
1. **ciała odniesienia** (na przykład peronu kolejowego, nawierzchni drogi albo jadącego wagonu),
2. **układu osi współrzędnych** związanego z tym ciałem (w ruchu prostoliniowym wystarczy jedna oś $OX$ z wybranym punktem początkowym $x = 0$ oraz wskazanym strzałką zwrotem dodatnim),
3. **zegara**, który odmierza upływ czasu $t$.

W kinematyce postępowej przyjmujemy najczęściej **model punktu materialnego**: traktujemy poruszające się ciało (pociąg, samochód, wózek na torze) jak punkt obdarzony masą, zaniedbując jego rozmiary oraz ruch obrotowy. Ten model jest uzasadniony zawsze wtedy, gdy rozmiary ciała są znacznie mniejsze od rozpatrywanych odległości lub gdy wszystkie punkty ciała poruszają się dokładnie tak samo (ruch postępowy).

```callout
kind: definicja
title: Położenie, tor, droga i przemieszczenie w ruchu prostoliniowym
text: |
  - **Położenie** ciała w chwili $t$ określa wektor wodzący $\vec{r}(t)$, a w ruchu wzdłuż osi $OX$ – pojedyncza liczba rzeczywista $x(t)$ (współrzędna położenia w metrach). Współrzędna $x(t)$ może być dodatnia, równa zeru lub ujemna.
  - **Tor** to linia (krzywa lub prosta), jaką zakreśla punkt materialny podczas ruchu w wybranym układzie odniesienia.
  - **Droga $s$** to długość odcinka toru przebytego przez ciało w danym przedziale czasu. Droga jest wielkością **skalarną** i jest zawsze nieujemna ($s \ge 0$); podczas ruchu może tylko rosnąć albo pozostać stała (w spoczynku).
  - **Przemieszczenie $\Delta\vec{r}$** to wektor poprowadzony od położenia początkowego $\vec{r}_1$ do położenia końcowego $\vec{r}_2$: $\Delta\vec{r} = \vec{r}_2 - \vec{r}_1$. W ruchu wzdłuż osi $OX$ opisuje je składowa ze znakiem:

  $$
  \Delta x = x_2 - x_1
  $$

  Składowa przemieszczenia $\Delta x$ może być dodatnia (przesunięcie w stronę dodatnią osi $OX$), ujemna (przesunięcie w stronę przeciwną do osi $OX$) lub równa zeru (powrót do punktu startu).
```

Z rozróżnienia drogi $s$ i przemieszczenia $\Delta\vec{r}$ wynikają dwie różne wielkości średnie w przedziale czasu $\Delta t = t_2 - t_1 > 0$:

$$
\vec{v}_{\text{śr}} = \frac{\Delta\vec{r}}{\Delta t}, \qquad v_{\text{śr},\,x} = \frac{\Delta x}{\Delta t} = \frac{x_2 - x_1}{t_2 - t_1}
$$

$$
v_{\text{śr,\,dr}} = \frac{s}{\Delta t}
$$

Pierwsza wielkość to **prędkość średnia** (wektorowa, a w jednym wymiarze – jej składowa $v_{\text{śr},\,x}$ ze znakiem). Druga to **średnia wartość prędkości** (średnia szybkość), liczona zawsze jako iloraz całkowitej drogi $s$ i całkowitego czasu $\Delta t$.

Sprawdźmy tę różnicę na konkretnym przykładzie liczbowym. Załóżmy, że pieszy idzie wzdłuż prostoliniowego chodnika (oś $OX$ skierowana na wschód): wyrusza z punktu $x_1 = 0\ \text{m}$, dochodzi do sklepu w punkcie $x_{\text{zw}} = +60\ \text{m}$ w czasie $20\ \text{s}$, po czym od razu zawraca i po kolejnych $10\ \text{s}$ zatrzymuje się na przystanku w punkcie $x_2 = +20\ \text{m}$.

- Całkowity czas ruchu wynosi $\Delta t = 20\ \text{s} + 10\ \text{s} = 30\ \text{s}$.
- Droga całkowita to suma długości obu odcinków: $s = 60\ \text{m} + |20\ \text{m} - 60\ \text{m}| = 60\ \text{m} + 40\ \text{m} = 100\ \text{m}$.
- Składowa przemieszczenia zależy wyłącznie od położenia początkowego i końcowego: $\Delta x = x_2 - x_1 = 20\ \text{m} - 0\ \text{m} = +20\ \text{m}$.
- Średnia wartość prędkości wynosi $v_{\text{śr,\,dr}} = \frac{100\ \text{m}}{30\ \text{s}} = \frac{10}{3}\ \text{m/s} \approx 3{,}3\ \text{m/s}$ (zaokrąglamy do dwóch cyfr znaczących, jak dane wejściowe).
- Składowa wektora prędkości średniej wynosi $v_{\text{śr},\,x} = \frac{+20\ \text{m}}{30\ \text{s}} = +\frac{2}{3}\ \text{m/s} \approx +0{,}67\ \text{m/s}$.

Obie wielkości są równe ($|v_{\text{śr},\,x}| = v_{\text{śr,\,dr}}$) wyłącznie wtedy, gdy ciało porusza się po linii prostej i ani razu nie zmienia zwrotu ruchu.

Aby opisać ruch w konkretnej chwili $t$, wprowadzamy **prędkość chwilową** $\vec{v}$ (jej składowa $v_x$ to iloraz nieskończenie małego przemieszczenia $\Delta x$ i czasu $\Delta t \to 0$; wartość $v = |v_x|$ to wskazanie prędkościomierza) oraz **przyspieszenie** $\vec{a}$, które mierzy szybkość zmiany wektora prędkości w czasie:

$$
\vec{a}_{\text{śr}} = \frac{\Delta\vec{v}}{\Delta t}, \qquad a_{\text{śr},\,x} = \frac{\Delta v_x}{\Delta t} = \frac{v_x(t_2) - v_x(t_1)}{t_2 - t_1}
$$

Gdy przyspieszenie jest stałe w czasie, przyspieszenie chwilowe $a_x$ jest równe przyspieszeniu średniemu $a_{\text{śr},\,x}$ w każdym przedziale czasu $\Delta t > 0$. W układzie SI jednostką prędkości jest $\frac{\text{m}}{\text{s}} = \text{m/s}$ (warto pamiętać przelicznik $1\ \text{m/s} = 3{,}6\ \text{km/h}$, a w drugą stronę $1\ \text{km/h} = \frac{1}{3{,}6}\ \text{m/s}$), a jednostką przyspieszenia jest $\frac{\text{m/s}}{\text{s}} = \text{m/s}^2$.

## Równania ruchu prostoliniowego jednostajnie zmiennego i znak przyspieszenia

Gdy składowa przyspieszenia $a_x$ jest stała w całym rozpatrywanym przedziale czasu (zaczynając od chwili początkowej $t_0 = 0\ \text{s}$, w której ciało znajduje się w położeniu $x_0$ i ma składową prędkości $v_{0x}$), ruch nazywamy **ruchem prostoliniowym jednostajnie zmiennym**. Jego szczególnym przypadkiem dla $a_x = 0$ jest ruch jednostajny prostoliniowy ($v_x(t) = v_{0x} = \text{const}$ oraz $x(t) = x_0 + v_{0x} t$).

Zobacz najpierw w scenie interaktywnej, jak stałe przyspieszenie buduje liniowy wykres prędkości $v(t)$ z równych schodków co sekundę i jednocześnie wygina wykres drogi $s(t)$ w parabolę.

```scene
model: fizyka/ruch-wykresy
title: 'Hulajnoga rusza: co sekundę szybciej o tyle samo'
caption: 'Hulajnoga rusza z miejsca ze stałym przyspieszeniem i co sekundę zostawia ślad. Pod drogą rysują się wykresy $s(t)$ i $v(t)$. Pojazd jest narysowany umownie. Przycisk w scenie uruchamia i zatrzymuje przejazd.'
height: 470
params: { ruch: przyspieszony, a: 3, vp: 0, czas: 4, n1: hulajnoga, rachunek: a }
controls:
  - { id: a, label: Przyspieszenie, type: slider, min: 1, max: 4, step: 0.5, value: 3, unit: m/s² }
  - id: przyrost
    label: Schodki na wykresie v(t)
    type: choice
    value: brak
    options: [{ value: brak, label: ukryte }, { value: v, label: 'co sekundę +…' }]
  - { id: odstepy, label: Droga w każdej sekundzie, type: toggle, value: false }
steps:
  - title: Pierwsza sekunda
    text: 'Hulajnoga rusza z miejsca. Po pierwszej sekundzie jedzie już $3\ \text{m/s}$ – napis nad drogą pokazuje jej bieżącą prędkość.'
    state: { a: 3, czas: 4, do: 1, przyrost: v, odstepy: false, rachunek: a, graj: true }
  - title: Druga sekunda dokłada tyle samo
    text: 'Po $2\ \text{s}$ prędkość wynosi $6\ \text{m/s}$. Na wykresie $v(t)$ pojawił się drugi schodek – tak samo wysoki jak pierwszy: $+3\ \text{m/s}$.'
    state: { a: 3, czas: 4, do: 2, przyrost: v, odstepy: false, rachunek: a, graj: true }
  - title: Równe schodki, prosta linia
    text: 'Po $4\ \text{s}$: $0$, $3$, $6$, $9$, $12\ \text{m/s}$. Cztery równe schodki układają się w linię prostą. Jej nachylenie to przyspieszenie: $12\ \text{m/s} : 4\ \text{s} = 3\ \text{m/s}$ na każdą sekundę.'
    state: { a: 3, czas: 4, do: 0, przyrost: v, odstepy: false, rachunek: a, graj: true }
  - title: Ślady się rozsuwają
    text: 'Spójrz na drogę: w kolejnych sekundach hulajnoga pokonuje $1{,}5\ \text{m}$, $4{,}5\ \text{m}$, $7{,}5\ \text{m}$ i $10{,}5\ \text{m}$. Prędkość rośnie, więc każda sekunda daje dłuższy odcinek, a wykres $s(t)$ wygina się w górę.'
    state: { a: 3, czas: 4, do: 0, przyrost: brak, odstepy: true, rachunek: a, graj: true }
  - title: Twoja kolej
    text: 'Zmień przyspieszenie suwakiem i uruchom przejazd. Co dzieje się z wysokością schodków i ze stromością linii $v(t)$?'
    state: { a: 2, czas: 4, do: 0, przyrost: v, odstepy: false, rachunek: a, graj: false }
parts:
  - id: pojazd
    name: Hulajnoga
    text: 'Rusza z miejsca i przyspiesza. Napis nad drogą podaje jej bieżącą prędkość.'
  - id: slady
    name: Ślady co sekundę
    text: 'Odstępy między śladami rosną, bo w każdej kolejnej sekundzie hulajnoga jedzie szybciej.'
  - id: wykres-s
    name: Wykres s(t)
    text: 'Droga od czasu – krzywa wyginająca się w górę (fragment paraboli).'
  - id: wykres-v
    name: Wykres v(t)
    text: 'Prędkość od czasu – linia prosta. Jej nachylenie to przyspieszenie.'
  - id: rachunek
    name: Rachunek przyspieszenia
    text: 'Zmiana prędkości podzielona przez czas, w którym zaszła: $a = \Delta v : t$.'
```

Przejdźmy teraz od obrazu do ścisłych równań ze znakami. Z definicji stałej składowej przyspieszenia $a_x = \frac{v_x(t) - v_{0x}}{t}$ (dla $t > 0$) po pomnożeniu obu stron przez $t$ i dodaniu $v_{0x}$ otrzymujemy **równanie prędkości**:

$$
v_x(t) = v_{0x} + a_x t
$$

Skąd bierze się **równanie położenia** $x(t)$? Wykres funkcji liniowej $v_x(t) = v_{0x} + a_x t$ na przedziale od $0$ do $t$ (gdy $v_x(t) \ge 0$ w całym rozpatrywanym przedziale, np. dla $v_{0x} \ge 0$ i $a_x \ge 0$) ogranicza nad osią czasu trapez prostokątny o podstawach $v_{0x}$ oraz $v_x(t)$ i wysokości równej czasowi $t$ (w szczególnym przypadku $a_x = 0$ jest to prostokąt). Pole tego trapezu równe jest przemieszczeniu $\Delta x = x(t) - x_0$:

$$
\Delta x = \frac{v_{0x} + v_x(t)}{2} \cdot t
$$

Podstawiając teraz do tego pola wyrażenie $v_x(t) = v_{0x} + a_x t$, dostajemy kolejno:

$$
\begin{aligned}
\Delta x &= \frac{v_{0x} + (v_{0x} + a_x t)}{2} \cdot t \\
\Delta x &= \frac{2 v_{0x} + a_x t}{2} \cdot t \\
\Delta x &= v_{0x} t + \frac{1}{2} a_x t^2
\end{aligned}
$$

Po podstawieniu $\Delta x = x(t) - x_0$ i przeniesieniu $-x_0$ na prawą stronę otrzymujemy pełne równanie położenia w ruchu jednostajnie zmiennym (które obowiązuje dla dowolnych znaków $x_0$, $v_{0x}$ oraz $a_x$, także wtedy, gdy ciało hamuje i zawraca – wtedy pola pod osią czasu wchodzą ze znakiem minus!):

$$
x(t) = x_0 + v_{0x} t + \frac{1}{2} a_x t^2
$$

```callout
kind: zapamietaj
title: Komplet równań ruchu prostoliniowego jednostajnie zmiennego (dla stałego przyspieszenia)
text: |
  Po ustaleniu jednego zwrotu osi $OX$ na całe zadanie wszystkie trzy równania działają automatycznie ze znakami składowych $x_0$, $v_{0x}$ i $a_x$:

  $$
  \begin{aligned}
  v_x(t) &= v_{0x} + a_x t \\
  x(t) &= x_0 + v_{0x} t + \frac{1}{2} a_x t^2 \\
  v_x^2 - v_{0x}^2 &= 2 a_x (x - x_0)
  \end{aligned}
  $$

  Trzecie równanie to tak zwany **wzór bez czasu** – za chwilę wyprowadzimy go krok po kroku z pierwszych dwóch równań. Zauważ, że w ruchu jednostajnie zmiennym średnia składowa prędkości w przedziale $[0;\; t]$ jest dokładnie średnią arytmetyczną prędkości początkowej i końcowej: $v_{\text{śr},\,x} = \frac{v_{0x} + v_x(t)}{2}$.
```

Zanim zastosujemy te równania w obliczeniach, rozbrójmy jedną z najgroźniejszych pułapek całej mechaniki. Wielu uczniów kojarzy zapis $a_x < 0$ automatycznie ze słowem „hamowanie”. Takie skojarzenie jest **fałszywe**!

```callout
kind: uwaga
title: Pułapka znaku przyspieszenia – kiedy ciało naprawdę hamuje?
text: |
  Znak składowej przyspieszenia $a_x$ mówi wyłącznie o tym, **w którą stronę osi $OX$ skierowany jest wektor przyspieszenia $\vec{a}$**, a nie czy wartość prędkości $|v_x|$ rośnie, czy maleje. O tym, czy ciało przyspiesza, czy hamuje, decyduje **porównanie znaków $v_x$ i $a_x$**:

  | Znak $v_x$ | Znak $a_x$ | Zwrot ruchu względem osi $OX$ | Co dzieje się z wartością prędkości $\|v_x\|$? |
  | :---: | :---: | --- | --- |
  | $v_x > 0$ | $a_x > 0$ | zgodny z osią $OX$ | **rośnie** – ciało przyspiesza |
  | $v_x > 0$ | $a_x < 0$ | zgodny z osią $OX$ | **maleje** – ciało hamuje |
  | $v_x < 0$ | $a_x < 0$ | przeciwny do osi $OX$ | **rośnie** – ciało **przyspiesza** mimo $a_x < 0$! |
  | $v_x < 0$ | $a_x > 0$ | przeciwny do osi $OX$ | **maleje** – ciało **hamuje** mimo $a_x > 0$! |

  Przykład: samochód porusza się w stronę ujemną osi $OX$, a jego składowa prędkości zmienia się w ciągu $2{,}0\ \text{s}$ z $v_{1x} = -5{,}0\ \text{m/s}$ do $v_{2x} = -11{,}0\ \text{m/s}$. Jego przyspieszenie wynosi $a_x = \frac{-11{,}0 - (-5{,}0)}{2{,}0}\ \text{m/s}^2 = -3{,}0\ \text{m/s}^2 < 0$, ale prędkościomierz pokazuje wzrost z $5{,}0\ \text{m/s}$ do $11{,}0\ \text{m/s}$ – samochód wyraźnie przyspiesza!

  **Złota reguła:** ciało przyspiesza, gdy $v_x \cdot a_x > 0$ (wektory $\vec{v}$ i $\vec{a}$ mają ten sam zwrot); ciało hamuje, gdy $v_x \cdot a_x < 0$ (wektory $\vec{v}$ i $\vec{a}$ mają przeciwne zwroty). Gdy w chwili zawracania lub startu z miejsca $v_x = 0$ przy $a_x \neq 0$, ciało natychmiast zaczyna nabierać prędkości w stronę wektora $\vec{a}$.
```

## Wzór bez czasu oraz spotkania ciał – wyprowadzenia krok po kroku

W dwóch kolejnych wyprowadzeniach skorzystamy bezpośrednio ze wzoru skróconego mnożenia na różnicę kwadratów oraz z rozwiązywania równania kwadratowego z wyborem fizycznego pierwiastka ($t \ge 0$). Jeśli potrzebujesz szybkiej powtórki tych dwóch narzędzi algebraicznych, otwórz poniższą zakładkę.

```recap
title: Narzędzia algebraiczne w kinematyce – różnica kwadratów i równanie kwadratowe
prompt: Otwórz wybraną kartę tuż przed wyprowadzeniem wzoru bez czasu i rozwiązaniem zadania o spotkaniu dwóch pojazdów.
tabs:
  - label: Różnica kwadratów
    text: 'Iloczyn sumy i różnicy dwóch wyrażeń daje różnicę ich kwadratów: $(a + b)(a - b) = a^2 - b^2$. W kinematyce pojawia się to dokładnie wtedy, gdy mnożymy prędkość średnią $\frac{v_x + v_{0x}}{2}$ przez czas $t = \frac{v_x - v_{0x}}{a_x}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Otwórz lekcję o wzorach skróconego mnożenia
  - label: Równanie kwadratowe i wybór pierwiastka
    text: 'Równanie $A t^2 + B t + C = 0$ ($A \neq 0$) rozwiązujemy za pomocą wyróżnika $\Delta = B^2 - 4AC$ oraz pierwiastków $t_1,\; t_2 = \frac{-B \pm \sqrt{\Delta}}{2A}$. W fizyce wynik matematyczny zawsze konfrontujemy z warunkami zadania: jeśli obserwację zaczynamy w chwili $t = 0$, odrzucamy ujemne wartości czasu $t < 0$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Otwórz lekcję o równaniach kwadratowych i układach równań
```

Najpierw wyprowadźmy wzór bez czasu na literach, a następnie użyjmy go do obliczenia drogi hamowania samochodu. Zwróć uwagę na zasadę stosowaną w całej fizyce: najpierw przekształcamy wzory wyłącznie na symbolach, sprawdzamy zgodność jednostek, a dopiero w przedostatnim etapie podstawiamy liczby.

```derivation
title: 'Przykład 1 – wyprowadzenie wzoru bez czasu i droga hamowania samochodu'
intro: 'a) Wyprowadź związek między $v_x$, $v_{0x}$, $a_x$ i przemieszczeniem $\Delta x = x - x_0$ bez udziału czasu $t$ (dla $a_x \neq 0$). b) Samochód jedzie po prostym, poziomym odcinku drogi z prędkością $v_0 = 72\ \text{km/h}$ i rozpoczyna jednostajne hamowanie z opóźnieniem o wartości $5{,}0\ \text{m/s}^2$ aż do zatrzymania. Oblicz drogę hamowania samochodu.'
idea: 'W podpunkcie a) wyznaczamy czas $t$ z równania prędkości i podstawiamy go do wzoru na pole trapezu pod wykresem $v_x(t)$. W podpunkcie b) wybieramy oś $OX$ zgodnie ze zwrotem ruchu samochodu, zamieniamy prędkość na jednostki SI, wyznaczamy $\Delta x$ na literach i sprawdzamy jednostki.'
parts:
  - label: 'a) Wyprowadzenie wzoru bez czasu'
    task: 'v_x^2 - v_{0x}^2 = 2 a_x \Delta x'
    steps:
      - text: 'Wychodzimy z równania prędkości w ruchu jednostajnie zmiennym ($a_x = \text{const} \neq 0$):'
        eq: 'v_x = v_{0x} + a_x t'
        op: 'Odejmujemy $v_{0x}$ od obu stron równania'
        why: 'Chcemy wyrugować czas $t$ z równań ruchu, dlatego najpierw izolujemy wyraz $a_x t$.'
      - eq: 'v_x - v_{0x} = a_x t'
        op: 'Dzielimy obie strony przez $a_x \neq 0$'
        why: 'Założenie $a_x \neq 0$ gwarantuje, że nie dzielimy przez zero.'
      - eq: 't = \frac{v_x - v_{0x}}{a_x}'
        op: 'Podstawiamy otrzymane wyrażenie na $t$ do równania przemieszczenia $\Delta x = \frac{v_x + v_{0x}}{2}\cdot t$'
        why: 'W ruchu jednostajnie zmiennym średnia składowa prędkości to $\frac{v_{0x} + v_x}{2}$, a dodawanie jest przemienne ($v_{0x} + v_x = v_x + v_{0x}$).'
      - eq: '\Delta x = \frac{v_x + v_{0x}}{2} \cdot \frac{v_x - v_{0x}}{a_x}'
        op: 'Mnożymy liczniki przez siebie oraz mianowniki przez siebie'
        why: 'Iloczyn ułamków $\frac{A}{B}\cdot\frac{C}{D} = \frac{A\cdot C}{B\cdot D}$ zbiera w liczniku iloczyn $(v_x + v_{0x})(v_x - v_{0x})$.'
      - eq: '\Delta x = \frac{(v_x + v_{0x})(v_x - v_{0x})}{2 a_x}'
        op: 'Stosujemy w liczniku wzór na różnicę kwadratów $(a + b)(a - b) = a^2 - b^2$'
        why: 'Przyjmując $a = v_x$ oraz $b = v_{0x}$, otrzymujemy dokładnie $(v_x + v_{0x})(v_x - v_{0x}) = v_x^2 - v_{0x}^2$.'
      - eq: '\Delta x = \frac{v_x^2 - v_{0x}^2}{2 a_x}'
        op: 'Mnożymy obie strony równania przez $2 a_x \neq 0$ i podstawiamy $\Delta x = x - x_0$'
        why: 'Mnożenie przez $2 a_x$ usuwa mianownik, a zapis $\Delta x = x - x_0$ daje obie często stosowane postaci wzoru bez czasu.'
    final: 'v_x^2 - v_{0x}^2 = 2 a_x \Delta x = 2 a_x (x - x_0)'
  - label: 'b) Droga hamowania samochodu'
    task: '\begin{gathered} v_{0x} = 72\ \text{km/h},\quad v_x = 0\ \text{m/s}, \\ a_x = -5{,}0\ \text{m/s}^2,\quad s_{\text{h}} = \,? \end{gathered}'
    steps:
      - text: 'Przyjmujemy model punktu materialnego i oś $OX$ zgodną ze zwrotem jazdy samochodu (zatem $v_{0x} > 0$, a składowa przyspieszenia przy hamowaniu wynosi $a_x = -5{,}0\ \text{m/s}^2$). Zamieniamy $v_{0x}$ na układ SI:'
        eq: '\begin{gathered} v_{0x} = 72\ \frac{1000\ \text{m}}{3600\ \text{s}} \\ = \frac{72}{3{,}6}\ \text{m/s} = 20\ \text{m/s} \end{gathered}'
        op: 'Zapisujemy wzór bez czasu dla końcowej chwili zatrzymania ($v_x = 0$)'
        why: 'W treści zadania nie podano czasu hamowania, lecz prędkość początkową, prędkość końcową i przyspieszenie – wzór bez czasu prowadzi do odpowiedzi w jednym kroku.'
      - eq: '0^2 - v_{0x}^2 = 2 a_x \Delta x'
        op: 'Dzielimy obie strony równania przez $2 a_x \neq 0$, aby wyznaczyć przemieszczenie $\Delta x$'
        why: 'Przekształcenie wykonujemy na symbolach przed podstawieniem liczb, dzięki czemu łatwiej skontrolujemy znak i jednostkę wyniku.'
      - eq: '\Delta x = -\frac{v_{0x}^2}{2 a_x}'
        op: 'Sprawdzamy jednostkę otrzymanego wzoru w układzie SI'
        why: 'Poprawny wzór na przemieszczenie musi dać metr ($\text{m}$). Kontrola jednostek natychmiast wyłapuje błędy algebraiczne.'
      - eq: '\begin{gathered} [\Delta x] = \frac{(\text{m/s})^2}{\text{m/s}^2} \\ = \frac{\text{m}^2}{\text{s}^2} \cdot \frac{\text{s}^2}{\text{m}} = \text{m} \end{gathered}'
        op: 'Podstawiamy dane liczbowe wraz ze znakiem $a_x = -5{,}0\ \text{m/s}^2$'
        why: 'Znak minus przed ułamkiem znosi się ze znakiem minus w mianowniku, co daje dodatnie przemieszczenie w stronę jazdy.'
      - eq: '\begin{gathered} \Delta x = -\frac{(20\ \text{m/s})^2}{2 \cdot (-5{,}0\ \text{m/s}^2)} \\ = -\frac{400\ \text{m}^2/\text{s}^2}{-10\ \text{m/s}^2} = +40\ \text{m} \end{gathered}'
        op: 'Samochód poruszał się przez cały czas w jedną stronę (bez zawracania), więc droga hamowania jest równa wartości przemieszczenia'
        why: 'Gdy $v_x(t) \ge 0$ w całym przedziale hamowania, długość toru $s_{\text{h}}$ jest równa wartości przemieszczenia $|\Delta x| = \Delta x$.'
    final: 's_{\text{h}} = 40\ \text{m}'
result: 'Zwróć uwagę na zależność kwadratową $s_{\text{h}} = \frac{v_0^2}{2|a_x|}$: gdyby przed rozpoczęciem hamowania samochód jechał dwa razy szybciej ($144\ \text{km/h} = 40\ \text{m/s}$), przy tym samym opóźnieniu droga hamowania wzrosłaby czterokrotnie – aż do $160\ \text{m}$!'
```

W drugim przykładzie analizujemy jednoczesny ruch dwóch ciał w jednym wspólnym układzie odniesienia. Kluczem jest zapisanie równań $x_1(t)$ oraz $x_2(t)$ względem **tej samej osi $OX$** i **tego samego zegara $t$**, a następnie przyrównanie ich położeń: $x_1(t) = x_2(t)$.

```derivation
title: 'Przykład 2 – radiowóz dogania samochód (równanie kwadratowe i czas fizyczny)'
intro: 'Po prostym odcinku drogi szybkiego ruchu jedzie samochód ze stałą prędkością $v_1 = 20\ \text{m/s}$. Gdy samochód znajduje się dokładnie $d = 48\ \text{m}$ przed stojącym na poboczu radiowozem, w chwili $t = 0\ \text{s}$ radiowóz rusza z miejsca ze stałym przyspieszeniem $a_2 = 4{,}0\ \text{m/s}^2$ w tę samą stronę. Oblicz czas $t_{\text{s}}$, po którym radiowóz zrówna się z samochodem, oraz odległość $x_{\text{s}}$ tego spotkania od miejsca startu radiowozu.'
task: '\begin{gathered} x_{10} = 48\ \text{m},\; v_{1x} = 20\ \text{m/s},\; a_{1x} = 0 \\ x_{20} = 0\ \text{m},\; v_{20x} = 0,\; a_{2x} = 4{,}0\ \text{m/s}^2 \end{gathered}'
idea: 'Przyjmujemy oś $OX$ wzdłuż drogi zgodnie ze zwrotem ruchu i początek osi $x = 0$ w miejscu startu radiowozu. Zapisujemy funkcje położenia $x_1(t)$ i $x_2(t)$, przyrównujemy je do siebie, rozwiązujemy równanie kwadratowe na literach i odrzucamy niefizyczny pierwiastek ujemny.'
steps:
  - text: 'Zapisujemy równania położenia obu pojazdów (model punktów materialnych, wspólny zegar od $t = 0\ \text{s}$; dla radiowozu $x_{20} = 0$ oraz $v_{20x} = 0$):'
    eq: '\begin{gathered} x_1(t) = x_{10} + v_{1x} t \\ x_2(t) = \frac{1}{2} a_{2x} t^2 \end{gathered}'
    op: 'Zapisujemy warunek spotkania: w chwili $t_{\text{s}}$ oba pojazdy mają tę samą współrzędną położenia $x_2(t_{\text{s}}) = x_1(t_{\text{s}})$'
    why: 'Zrównanie się pojazdów na prostej drodze oznacza równość ich współrzędnych $x$ w tej samej chwili czasu $t_{\text{s}} \ge 0$.'
  - eq: '\frac{1}{2} a_{2x} t_{\text{s}}^2 = x_{10} + v_{1x} t_{\text{s}}'
    op: 'Mnożymy obie strony przez $2$ i przenosimy wszystkie wyrazy na lewą stronę'
    why: 'Pozbywamy się ułamka $\frac{1}{2}$ i porządkujemy równanie kwadratowe do postaci ogólnej $A t_{\text{s}}^2 + B t_{\text{s}} + C = 0$.'
  - eq: 'a_{2x} t_{\text{s}}^2 - 2 v_{1x} t_{\text{s}} - 2 x_{10} = 0'
    op: 'Obliczamy wyróżnik $\Delta = B^2 - 4AC$ dla współczynników $A = a_{2x}$, $B = -2 v_{1x}$, $C = -2 x_{10}$'
    why: 'Wyróżnik pozwala zapisać pierwiastki na literach i sprawdzić ich znak jeszcze przed podstawieniem liczb.'
  - eq: '\begin{gathered} \Delta = (-2 v_{1x})^2 - 4 \cdot a_{2x} \cdot (-2 x_{10}) \\ \Delta = 4 v_{1x}^2 + 8 a_{2x} x_{10} \\ = 4\bigl(v_{1x}^2 + 2 a_{2x} x_{10}\bigr) \end{gathered}'
    op: 'Obliczamy pierwiastek $\sqrt{\Delta} = 2\sqrt{v_{1x}^2 + 2 a_{2x} x_{10}}$ i podstawiamy do wzoru $t_{\text{s}} = \frac{-B \pm \sqrt{\Delta}}{2A}$'
    why: 'Ponieważ $v_{1x}^2 \ge 0$, $a_{2x} > 0$ i $x_{10} > 0$, wyrażenie pod pierwiastkiem jest ściśle dodatnie, więc równanie ma dwa różne pierwiastki rzeczywiste.'
  - eq: '\begin{gathered} t_{\text{s}} = \frac{2 v_{1x} \pm 2\sqrt{v_{1x}^2 + 2 a_{2x} x_{10}}}{2 a_{2x}} \\ = \frac{v_{1x} \pm \sqrt{v_{1x}^2 + 2 a_{2x} x_{10}}}{a_{2x}} \end{gathered}'
    op: 'Odrzucamy wariant ze znakiem minus i sprawdzamy jednostkę wariantu ze znakiem plus'
    why: 'Ponieważ $\sqrt{v_{1x}^2 + 2 a_{2x} x_{10}} > v_{1x}$, znak minus daje zawsze $t < 0$ (chwila sprzed startu radiowozu, gdy jego równanie $x_2(t) = \frac{1}{2}a_{2x}t^2$ nie obowiązywało). Fizyczny sens ma wyłącznie $t_{\text{s}} > 0$.'
  - eq: '\begin{gathered} [t_{\text{s}}] = \frac{\text{m/s} + \sqrt{(\text{m/s})^2 + (\text{m/s}^2)\cdot\text{m}}}{\text{m/s}^2} \\ = \frac{\text{m/s}}{\text{m/s}^2} = \text{s} \end{gathered}'
    op: 'Podstawiamy dane liczbowe: $v_{1x} = 20\ \text{m/s}$, $a_{2x} = 4{,}0\ \text{m/s}^2$ i $x_{10} = 48\ \text{m}$'
    why: 'Wszystkie wielkości są już w podstawowych jednostkach SI, a wynik musi mieć wymiar czasu ($\text{s}$).'
  - eq: '\begin{gathered} t_{\text{s}} = \frac{20\ \text{m/s} + \sqrt{D}}{4{,}0\ \text{m/s}^2}, \\ \text{gdzie } D = (20\ \text{m/s})^2 + 2 \cdot 4{,}0\ \text{m/s}^2 \cdot 48\ \text{m} \end{gathered}'
    op: 'Wykonujemy działania pod pierwiastkiem ($400 + 384 = 784$, a $\sqrt{784} = 28$) i obliczamy $t_{\text{s}}$'
    why: 'Oba składniki pod pierwiastkiem mają tę samą jednostkę $\text{m}^2/\text{s}^2$, dlatego można je dodać i wyciągnąć pierwiastek.'
  - eq: '\begin{gathered} t_{\text{s}} = \frac{20\ \text{m/s} + \sqrt{784\ \text{m}^2/\text{s}^2}}{4{,}0\ \text{m/s}^2} \\ = \frac{20 + 28}{4{,}0}\ \text{s} = 12\ \text{s} \end{gathered}'
    op: 'Obliczamy miejsce spotkania $x_{\text{s}}$ z równania radiowozu i kontrolujemy je równaniem samochodu'
    why: 'Podstawienie $t_{\text{s}} = 12\ \text{s}$ do obu równań daje niezależne sprawdzenie poprawności całego rachunku.'
  - eq: '\begin{gathered} x_{\text{s}} = x_2(12\ \text{s}) = \frac{1}{2} \cdot 4{,}0\ \text{m/s}^2 \cdot (12\ \text{s})^2 \\ = 288\ \text{m} \\ x_1(12\ \text{s}) = 48\ \text{m} + 20\ \text{m/s} \cdot 12\ \text{s} = 288\ \text{m} \end{gathered}'
    op: 'Zestawiamy obie szukane wielkości w odpowiedzi końcowej'
final: 't_{\text{s}} = 12\ \text{s}, \qquad x_{\text{s}} = 288\ \text{m}'
result: 'W chwili zrównania się z samochodem prędkość radiowozu wynosi $v_{2x}(12\ \text{s}) = 4{,}0\ \text{m/s}^2 \cdot 12\ \text{s} = 48\ \text{m/s}$ ($172{,}8\ \text{km/h}$) – znacznie więcej niż $20\ \text{m/s}$ samochodu, bo radiowóz musiał nadrobić przewagę $48\ \text{m}$ oraz czas rozpędzania.'
```

## Czytanie wykresów położenia, prędkości i przyspieszenia (także przy zawracaniu!)

W zadaniach doświadczalnych i maturalnych parametry ruchu bardzo często odczytujemy nie z gotowych równań, lecz z tabeli pomiarowej albo z wykresu. Aby robić to bezbłędnie, wystarczy pamiętać o związku między dwiema operacjami geometrycznymi: **nachyleniem linii** oraz **polem między wykresem a osią czasu**.

```recap
title: Współczynnik kierunkowy prostej i czytanie wykresu funkcji
prompt: Otwórz kartę, jeśli chcesz odświeżyć obliczanie nachylenia odcinka na wykresie funkcji liniowej.
tabs:
  - label: Nachylenie prostej jako iloraz przyrostów
    text: 'Dla prostej przechodzącej przez dwa punkty $(t_1,\; y_1)$ i $(t_2,\; y_2)$ współczynnik kierunkowy wynosi $k = \frac{y_2 - y_1}{t_2 - t_1}$. Na wykresie $x(t)$ jest nim składowa prędkości $v_x$, a na wykresie $v_x(t)$ – składowa przyspieszenia $a_x$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/rownanie-prostej-i-wspolczynnik-kierunkowy
    linkLabel: Otwórz lekcję o równaniu prostej i współczynniku kierunkowym
  - label: Wykres funkcji i miejsca zerowe
    text: 'Miejsce zerowe wykresu $v_x(t)$ to chwila $t_{\text{zw}}$, w której wykres przecina oś poziomą: składowa prędkości przyjmuje wartość $0$. Gdy wykres przechodzi z obszaru dodatniego do ujemnego (lub odwrotnie), ciało zawraca.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/funkcja-i-jej-wykres
    linkLabel: Otwórz lekcję o funkcji i jej wykresie
```

Poniższa tabela zbiera komplet reguł czytania trzech podstawowych wykresów kinematyki prostoliniowej:

| Rodzaj wykresu | Co odczytujemy wprost z osi pionowej? | Co oznacza nachylenie prostej (lub stycznej)? | Co oznacza pole ze znakiem między wykresem a osią czasu? |
| --- | --- | --- | --- |
| $x(t)$ | współrzędna położenia $x$ | składowa prędkości $v_x = \frac{\Delta x}{\Delta t}$ | nie ma prostego znaczenia fizycznego w kinematyce |
| $v_x(t)$ | składowa prędkości $v_x$ | składowa przyspieszenia $a_x = \frac{\Delta v_x}{\Delta t}$ | **przemieszczenie $\Delta x$** (a suma pól bez znaku to **droga $s$**) |
| $a_x(t)$ | składowa przyspieszenia $a_x$ | szybkość zmiany przyspieszenia | **zmiana składowej prędkości $\Delta v_x = v_x(t_2) - v_x(t_1)$** |

Zobacz te reguły w działaniu: wózek na torze powietrznym jedzie w górę pochylenia, zawraca i zjeżdża, a pod nim rysuje się wykres jego prędkości.

```scene
model: fizyka/kinematyka-wykres-predkosci
title: 'Wykres prędkości: nachylenie, pole ze znakiem i zawracanie'
caption: 'Oś $OX$ biegnie w górę toru. Zielone pole leży nad osią czasu (ruch zgodny z osią), fioletowe – pod nią (ruch w przeciwną stronę). Niebieska strzałka to prędkość wózka, pomarańczowa – przyspieszenie. Przycisk „start” uruchamia i zatrzymuje ruch.'
height: 500
markers: false
params: { wezly: [[0, 6], [5, -4], [7, 0]], x0: 0, kat: 10 }
controls:
  - { id: pola, label: Pola pod wykresem, type: toggle, value: true }
  - { id: wektory, label: Strzałki v i a, type: toggle, value: true }
steps:
  - title: Wózek jedzie w górę toru
    text: 'Wózek pchnięto w górę toru z prędkością $6{,}0\ \text{m/s}$. Linia $v_x(t)$ opada: co sekundę o $2{,}0\ \text{m/s}$, więc jej nachylenie to $a_x = -2{,}0\ \text{m/s}^2$. Prędkość (niebieska) celuje w górę toru, przyspieszenie (pomarańczowe) w dół – zwroty są przeciwne, wózek hamuje.'
    state: { do: 2, pola: true, wektory: true }
  - title: Zawracanie
    text: 'W chwili $3{,}0\ \text{s}$ linia przecina oś czasu: $v_x = 0$, wózek staje na $x = 9{,}0\ \text{m}$ i zawraca. Zielony trójkąt ma pole $\frac{1}{2} \cdot 3{,}0\ \text{s} \cdot 6{,}0\ \text{m/s} = 9{,}0\ \text{m}$ – dokładnie tyle wózek przejechał w górę.'
    state: { do: 3 }
  - title: Zjazd – przyspieszenie bez zmian
    text: 'Przyspieszenie wciąż wynosi $-2{,}0\ \text{m/s}^2$, ale teraz $v_x < 0$: obie strzałki celują w dół toru i wózek przyspiesza. Linia jest pod osią, więc pole jest ujemne: $-4{,}0\ \text{m}$ to przemieszczenie w dół toru.'
    state: { do: 5 }
  - title: Hamowanie przy dodatnim przyspieszeniu
    text: 'Od chwili $5{,}0\ \text{s}$ działa hamulec magnetyczny. Linia rośnie, więc $a_x = +2{,}0\ \text{m/s}^2$, a mimo to wózek hamuje – bo $v_x < 0$ i strzałki mają przeciwne zwroty. Drugie pole pod osią to znów $-4{,}0\ \text{m}$.'
    state: { do: 0 }
  - title: Przemieszczenie i droga
    text: 'Przemieszczenie to suma pól ze znakiem: $9{,}0 - 4{,}0 - 4{,}0 = +1{,}0\ \text{m}$ – wózek stanął metr nad startem. Droga to suma pól bez znaku: $9{,}0 + 4{,}0 + 4{,}0 = 17{,}0\ \text{m}$.'
    focus: bilans
    state: { do: 0 }
  - title: Twoja kolej
    text: 'Ile wynoszą przemieszczenie i droga wózka po $6{,}0\ \text{s}$ ruchu? Policz pola (ostatnie jest trapezem), a potem uruchom ruch i zatrzymaj go przyciskiem „pauza” tuż po szóstej sekundzie.'
    state: { do: 0 }
parts:
  - id: wozek
    name: Wózek
    text: 'Porusza się wzdłuż toru powietrznego (prawie bez tarcia). Jego położenie $x$ odczytujesz na podziałce toru.'
  - id: tor
    name: Tor i oś OX
    text: 'Oś $OX$ biegnie w górę pochylenia, start w $x = 0$. Ruch w górę toru ma $v_x > 0$, w dół – $v_x < 0$.'
  - id: wektory
    name: Strzałki v i a
    text: 'Gdy prędkość i przyspieszenie mają ten sam zwrot, wózek przyspiesza; gdy przeciwne – hamuje.'
  - id: wykres
    name: Wykres v_x(t)
    text: 'Składowa prędkości od czasu. Nad osią czasu wózek jedzie w górę toru, pod osią – w dół.'
  - id: nachylenie
    name: Nachylenie odcinków
    text: 'Nachylenie odcinka wykresu $v_x(t)$ to składowa przyspieszenia: $a_x = \frac{\Delta v_x}{\Delta t}$.'
  - id: pole-plus
    name: Pole nad osią
    text: 'Przemieszczenie w stronę dodatnią osi $OX$ (w górę toru).'
  - id: pole-minus
    name: Pole pod osią
    text: 'Przemieszczenie w stronę ujemną osi $OX$ (w dół toru) – w sumie ze znakiem liczymy je z minusem.'
  - id: zawracanie
    name: Chwila zawracania
    text: 'Wykres przecina oś czasu: $v_x = 0$ i zmienia znak. Wózek jest wtedy najdalej od startu.'
  - id: bilans
    name: Przemieszczenie i droga
    text: 'Przemieszczenie $\Delta x$ – suma pól ze znakiem; droga $s$ – suma pól bez znaku.'
```

```callout
kind: zapamietaj
title: Złote zasady wykresu prędkości od czasu przy zmianie zwrotu ruchu
text: |
  1. **Chwila zawracania $t_{\text{zw}}$** to moment, w którym wykres $v_x(t)$ **przecina oś czasu** ($v_x = 0$ ze zmianą znaku). Na wykresie położenia $x(t)$ odpowiada temu lokalne ekstremum położenia (w ruchu jednostajnie zmiennym jest to wierzchołek paraboli – najdalsze wychylenie w jedną stronę).
  2. **Przemieszczenie $\Delta x$** obliczamy jako **sumę algebraiczną (ze znakiem)** pól figur między wykresem $v_x(t)$ a osią czasu: figury nad osią czasu bierzemy ze znakiem $+$, a figury pod osią czasu ze znakiem $-$.
  3. **Drogę $s$** obliczamy jako **sumę wartości bezwzględnych** tych samych pól: pole nad osią czasu i pole pod osią czasu zawsze **dodajemy**, ponieważ podczas ruchu w przeciwną stronę licznik przebytej drogi nadal rośnie.
```

Przeanalizujmy teraz krok po kroku pełny, dwuetapowy ruch wózka na torze powietrznym ze zmianą zwrotu. Zobacz, jak wykres $v_x(t)$ pozwala bezbłędnie wyznaczyć zarówno przyspieszenie w każdym etapie, jak i różnicę między drogą $s$ a przemieszczeniem $\Delta x$.

```derivation
title: 'Przykład 3 – odczyt przyspieszenia, zawracania, przemieszczenia i drogi z wykresu prędkości od czasu'
intro: 'Wózek pchnięto w górę pochyłego toru powietrznego (oś $OX$ skierowana w górę toru). Wykres $v_x(t)$ składa się z dwóch odcinków prostoliniowych: w etapie I od chwili $t_0 = 0\ \text{s}$ ($v_x = +6{,}0\ \text{m/s}$) linia opada jednostajnie do chwili $t_1 = 5{,}0\ \text{s}$ ($v_x = -4{,}0\ \text{m/s}$); w etapie II zostaje włączony hamulec magnetyczny i od $t_1 = 5{,}0\ \text{s}$ ($v_x = -4{,}0\ \text{m/s}$) linia rośnie jednostajnie aż do zatrzymania w chwili $t_2 = 7{,}0\ \text{s}$ ($v_x = 0\ \text{m/s}$). Wyznacz: a) składowe przyspieszenia $a_{1x}$, $a_{2x}$ oraz chwilę zawracania $t_{\text{zw}}$, b) przemieszczenie $\Delta x$ i drogę $s$ w całym przedziale $[0;\; 7{,}0]\ \text{s}$.'
idea: 'Przyspieszenie w każdym etapie to nachylenie odpowiedniego odcinka na wykresie $v_x(t)$. Chwilę zawracania znajdujemy z warunku $v_x(t_{\text{zw}}) = 0$. Następnie dzielimy obszar między wykresem a osią czasu na trzy trójkąty: jeden nad osią czasu i dwa pod osią czasu.'
parts:
  - label: 'a) Przyspieszenia i chwila zawracania'
    task: 'a_{1x} = \,?,\quad a_{2x} = \,?,\quad t_{\text{zw}} = \,?'
    steps:
      - text: 'W etapie I ($0 \le t \le 5{,}0\ \text{s}$) liczymy nachylenie pierwszego odcinka wykresu $v_x(t)$:'
        eq: 'a_{1x} = \frac{v_x(t_1) - v_x(t_0)}{t_1 - t_0}'
        op: 'Podstawiamy współrzędne końców odcinka: $(0\ \text{s},\; +6{,}0\ \text{m/s})$ i $(5{,}0\ \text{s},\; -4{,}0\ \text{m/s})$'
        why: 'Wykres jest linią prostą, więc składowa przyspieszenia $a_{1x}$ jest stała w całym przedziale $[0;\; 5{,}0]\ \text{s}$.'
      - eq: '\begin{gathered} a_{1x} = \frac{-4{,}0\ \text{m/s} - 6{,}0\ \text{m/s}}{5{,}0\ \text{s} - 0\ \text{s}} \\ = \frac{-10{,}0\ \text{m/s}}{5{,}0\ \text{s}} = -2{,}0\ \text{m/s}^2 \end{gathered}'
        op: 'Zapisujemy równanie linii prostej etapu I ($v_{0x} = +6{,}0\ \text{m/s}$) i przyrównujemy $v_x(t_{\text{zw}})$ do zera'
        why: 'Wózek zawraca w najwyższym punkcie toru, dokładnie w chwili, gdy składowa $v_x$ przechodzi z wartości dodatnich do ujemnych.'
      - eq: '\begin{gathered} v_{0x} + a_{1x} t_{\text{zw}} = 0 \\ \implies t_{\text{zw}} = -\frac{v_{0x}}{a_{1x}} \end{gathered}'
        op: 'Podstawiamy $v_{0x} = +6{,}0\ \text{m/s}$ oraz $a_{1x} = -2{,}0\ \text{m/s}^2$'
        why: 'Jednostka: $\frac{\text{m/s}}{\text{m/s}^2} = \text{s}$, a dwa znaki minus dają czas dodatni.'
      - eq: '\begin{gathered} t_{\text{zw}} = -\frac{6{,}0\ \text{m/s}}{-2{,}0\ \text{m/s}^2} \\ = 3{,}0\ \text{s} \end{gathered}'
        op: 'W etapie II ($5{,}0\ \text{s} \le t \le 7{,}0\ \text{s}$) zapisujemy nachylenie drugiego odcinka wykresu $v_x(t)$'
        why: 'Na przedziale $[5{,}0;\; 7{,}0]\ \text{s}$ składowa prędkości rośnie od $-4{,}0\ \text{m/s}$ do $0\ \text{m/s}$, co oznacza hamowanie w ruchu w stronę ujemną osi $OX$.'
      - eq: '\begin{gathered} a_{2x} = \frac{v_x(t_2) - v_x(t_1)}{t_2 - t_1} \\ = \frac{0\ \text{m/s} - (-4{,}0\ \text{m/s})}{7{,}0\ \text{s} - 5{,}0\ \text{s}} \end{gathered}'
        op: 'Obliczamy licznik ($0 - (-4{,}0) = +4{,}0\ \text{m/s}$) i dzielimy przez czas $2{,}0\ \text{s}$'
        why: 'Zauważ, że $a_{2x} > 0$, mimo że wózek hamuje – ponieważ w tym etapie $v_x < 0$ (znaki $v_x$ i $a_{2x}$ są przeciwne!).'
      - eq: '\begin{gathered} a_{2x} = \frac{+4{,}0\ \text{m/s}}{2{,}0\ \text{s}} \\ = +2{,}0\ \text{m/s}^2 \end{gathered}'
        op: 'Zestawiamy obie składowe przyspieszenia i chwilę zawracania'
    final: '\begin{gathered} a_{1x} = -2{,}0\ \text{m/s}^2,\quad a_{2x} = +2{,}0\ \text{m/s}^2, \\ t_{\text{zw}} = 3{,}0\ \text{s} \end{gathered}'
  - label: 'b) Przemieszczenie i droga z pól trójkątów'
    task: '\Delta x = \,?,\qquad s = \,?'
    steps:
      - text: 'Obliczamy pole ze znakiem pierwszego trójkąta (nad osią czasu, $t \in [0;\; 3{,}0]\ \text{s}$ – ruch w górę toru):'
        eq: '\begin{gathered} \Delta x_1 = \frac{1}{2} \cdot (3{,}0\ \text{s} - 0\ \text{s}) \cdot (+6{,}0\ \text{m/s}) \\ = +9{,}0\ \text{m} \end{gathered}'
        op: 'Obliczamy pole ze znakiem drugiego trójkąta (pod osią czasu, $t \in [3{,}0;\; 5{,}0]\ \text{s}$ – rozpędzanie w dół toru)'
        why: 'Pod osią czasu składowa $v_x$ jest ujemna, więc wózek cofa się w stronę ujemną osi $OX$, a jego przemieszczenie jest ujemne.'
      - eq: '\begin{gathered} \Delta x_2 = \frac{1}{2} \cdot (5{,}0\ \text{s} - 3{,}0\ \text{s}) \cdot (-4{,}0\ \text{m/s}) \\ = -4{,}0\ \text{m} \end{gathered}'
        op: 'Obliczamy pole ze znakiem trzeciego trójkąta (pod osią czasu, $t \in [5{,}0;\; 7{,}0]\ \text{s}$ – hamowanie w dół toru)'
        why: 'Mimo hamowania wózek nadal zjeżdża w stronę ujemną osi $OX$ ($v_x \le 0$), więc ten etap również daje ujemne przemieszczenie.'
      - eq: '\begin{gathered} \Delta x_3 = \frac{1}{2} \cdot (7{,}0\ \text{s} - 5{,}0\ \text{s}) \cdot (-4{,}0\ \text{m/s}) \\ = -4{,}0\ \text{m} \end{gathered}'
        op: 'Dodajemy trzy przemieszczenia ze znakami, aby uzyskać całkowite przemieszczenie $\Delta x$'
        why: 'Współrzędna końcowa różni się od początkowej o sumę algebraiczną wszystkich składowych przemieszczeń.'
      - eq: '\begin{gathered} \Delta x = (+9{,}0\ \text{m}) + (-4{,}0\ \text{m}) + (-4{,}0\ \text{m}) \\ = +1{,}0\ \text{m} \end{gathered}'
        op: 'Dodajemy wartości bezwzględne wszystkich trzech pól, aby obliczyć całkowitą drogę $s$'
        why: 'Wózek przejechał $9{,}0\ \text{m}$ w górę toru, a następnie łącznie $8{,}0\ \text{m}$ z powrotem w dół – droga jest sumą długości wszystkich trzech odcinków.'
      - eq: '\begin{gathered} s = |\Delta x_1| + |\Delta x_2| + |\Delta x_3| \\ = 9{,}0\ \text{m} + 4{,}0\ \text{m} + 4{,}0\ \text{m} \end{gathered}'
        op: 'Sumujemy długości trzech odcinków i zestawiamy wynik końcowy'
    final: '\Delta x = +1{,}0\ \text{m}, \qquad s = 17{,}0\ \text{m}'
result: 'Po $7{,}0\ \text{s}$ wózek zatrzymuje się zaledwie $1{,}0\ \text{m}$ powyżej punktu startu ($\Delta x = +1{,}0\ \text{m}$), chociaż faktycznie pokonał aż $17{,}0\ \text{m}$ drogi po torze!'
```

## Zadania do samodzielnej próby

Rozwiąż poniższe trzy zadania samodzielnie na kartce, za każdym razem wyraźnie ustalając zwrot osi $OX$, przekształcając wzory najpierw na literach i sprawdzając jednostki. Dopiero potem odsłoń rozwiązanie krok po kroku.

```reveal
title: 'Zadanie 1 – kurier rowerowy zawraca (prędkość średnia a średnia wartość prędkości)'
prompt: 'Kurier rowerowy jedzie po prostej alei na wschód: najpierw pokonuje $3{,}0\ \text{km}$ ze stałą szybkością $15\ \text{km/h}$, po czym natychmiast zawraca i jedzie $1{,}0\ \text{km}$ na zachód ze stałą szybkością $10\ \text{km/h}$. Przyjmij oś $OX$ skierowaną na wschód i oblicz dla całej jazdy: a) średnią wartość prędkości (z drogi) $v_{\text{śr,\,dr}}$, b) składową wektora prędkości średniej $v_{\text{śr},\,x}$. Wyjaśnij, dlaczego $v_{\text{śr,\,dr}}$ nie jest równa średniej arytmetycznej $\frac{15 + 10}{2}\ \text{km/h}$.'
hint: 'Oblicz najpierw osobno czasy trwania obu etapów ($t_1 = \frac{s_1}{v_1}$ oraz $t_2 = \frac{s_2}{v_2}$). Następnie podziel całkowitą drogę $s = s_1 + s_2$ przez całkowity czas $\Delta t = t_1 + t_2$, a dla prędkości średniej użyj przemieszczenia $\Delta x = \Delta x_1 + \Delta x_2$ ze znakami.'
idea: 'Średnie prędkości liczymy zawsze z definicji jako iloraz całkowitej drogi (lub całkowitego przemieszczenia) przez całkowity czas ruchu – nigdy nie uśredniamy arytmetycznie dwóch prędkości odpowiadających różnym czasom trwania.'
parts:
  - label: 'a) Średnia wartość prędkości (z drogi)'
    task: 'v_{\text{śr,\,dr}} = \frac{s_1 + s_2}{t_1 + t_2}'
    steps:
      - text: 'Wyznaczamy czas trwania pierwszego i drugiego etapu ze wzoru $t = \frac{s}{v}$:'
        eq: '\begin{gathered} t_1 = \frac{s_1}{v_1} = \frac{3{,}0\ \text{km}}{15\ \text{km/h}} = 0{,}20\ \text{h} \\ t_2 = \frac{s_2}{v_2} = \frac{1{,}0\ \text{km}}{10\ \text{km/h}} = 0{,}10\ \text{h} \end{gathered}'
        op: 'Obliczamy całkowity czas jazdy $\Delta t$ oraz całkowitą drogę $s$'
        why: 'Pierwszy etap trwał dwa razy dłużej niż drugi ($12\ \text{min}$ wobec $6\ \text{min}$), dlatego prędkość $15\ \text{km/h}$ ma dwa razy większą wagę w średniej.'
      - eq: '\begin{gathered} \Delta t = 0{,}20\ \text{h} + 0{,}10\ \text{h} = 0{,}30\ \text{h} \\ s = 3{,}0\ \text{km} + 1{,}0\ \text{km} = 4{,}0\ \text{km} \end{gathered}'
        op: 'Dzielimy całkowitą drogę $s$ przez całkowity czas $\Delta t$'
        why: 'Jednostka wyniku to $\frac{\text{km}}{\text{h}} = \text{km/h}$. Wszystkie dane mają dwie cyfry znaczące.'
      - eq: '\begin{gathered} v_{\text{śr,\,dr}} = \frac{4{,}0\ \text{km}}{0{,}30\ \text{h}} \\ = \frac{40}{3}\ \text{km/h} \approx 13\ \text{km/h} \end{gathered}'
        op: 'Zapisujemy dokładną postać ułamkową i zaokrąglenie do dwóch cyfr znaczących'
    final: 'v_{\text{śr,\,dr}} = \frac{40}{3}\ \text{km/h} \approx 13\ \text{km/h}'
  - label: 'b) Składowa wektora prędkości średniej'
    task: 'v_{\text{śr},\,x} = \frac{\Delta x}{\Delta t}'
    steps:
      - text: 'Dla osi $OX$ skierowanej na wschód wyznaczamy składowe przemieszczeń obu etapów:'
        eq: '\Delta x_1 = +3{,}0\ \text{km}, \qquad \Delta x_2 = -1{,}0\ \text{km}'
        op: 'Dodajemy składowe przemieszczeń ze znakami'
        why: 'Powrót o $1{,}0\ \text{km}$ na zachód zmniejsza końcowe przemieszczenie kuriera względem punktu startu.'
      - eq: '\begin{gathered} \Delta x = (+3{,}0\ \text{km}) + (-1{,}0\ \text{km}) \\ = +2{,}0\ \text{km} \end{gathered}'
        op: 'Dzielimy całkowite przemieszczenie $\Delta x$ przez ten sam całkowity czas $\Delta t = 0{,}30\ \text{h}$'
        why: 'Prędkość średnia wektorowa zależy wyłącznie od wektora przemieszczenia i całkowitego czasu.'
      - eq: '\begin{gathered} v_{\text{śr},\,x} = \frac{+2{,}0\ \text{km}}{0{,}30\ \text{h}} \\ = +\frac{20}{3}\ \text{km/h} \approx +6{,}7\ \text{km/h} \end{gathered}'
        op: 'Zapisujemy wynik wraz ze znakiem wskazującym zwrot na wschód'
    final: '\begin{gathered} v_{\text{śr},\,x} = +\frac{20}{3}\ \text{km/h} \\ \approx +6{,}7\ \text{km/h} \end{gathered}'
result: 'Średnia arytmetyczna $\frac{15 + 10}{2} = 12{,}5\ \text{km/h}$ byłaby poprawna dla średniej szybkości wyłącznie wtedy, gdyby oba etapy trwały dokładnie tyle samo czasu. Tutaj kurier jechał szybciej przez $0{,}20\ \text{h}$, a wolniej tylko przez $0{,}10\ \text{h}$, więc średnia wartość prędkości $\frac{40}{3}\ \text{km/h} \approx 13{,}3\ \text{km/h}$ (po zaokrągleniu do dwóch cyfr znaczących $13\ \text{km/h}$) leży bliżej $15\ \text{km/h}$.'
```

```reveal
title: 'Zadanie 2 – rozpędzanie pociągu z użyciem wzoru bez czasu'
prompt: 'Pociąg porusza się po prostoliniowym, poziomym torze ze stałym przyspieszeniem. Na odcinku o długości $\Delta x = 400\ \text{m}$ jego prędkość rośnie od $v_{0x} = 10\ \text{m/s}$ do $v_x = 30\ \text{m/s}$ (oś $OX$ zgodna ze zwrotem jazdy). Oblicz: a) składową przyspieszenia $a_x$, b) czas trwania tego rozpędzania $t$.'
hint: 'W podpunkcie a) wyznacz $a_x$ na literach ze wzoru bez czasu $v_x^2 - v_{0x}^2 = 2 a_x \Delta x$. W podpunkcie b) oblicz czas z równania $v_x = v_{0x} + a_x t$ i sprawdź wynik, podstawiając go do równania $\Delta x = v_{0x} t + \frac{1}{2} a_x t^2$.'
idea: 'Ponieważ znamy prędkość początkową, końcową oraz przemieszczenie, wzór bez czasu natychmiast daje $a_x$, a równanie prędkości daje czas $t$.'
parts:
  - label: 'a) Przyspieszenie pociągu'
    task: 'a_x = \,?'
    steps:
      - text: 'Wychodzimy ze wzoru bez czasu dla ruchu jednostajnie zmiennego:'
        eq: 'v_x^2 - v_{0x}^2 = 2 a_x \Delta x'
        op: 'Dzielimy obie strony równania przez $2 \Delta x \neq 0$'
        why: 'Chcemy wyznaczyć szukaną składową przyspieszenia $a_x$ najpierw na literach.'
      - eq: 'a_x = \frac{v_x^2 - v_{0x}^2}{2 \Delta x}'
        op: 'Sprawdzamy jednostkę otrzymanego wyrażenia'
        why: 'Otrzymana jednostka musi być jednostką przyspieszenia w układzie SI ($\text{m/s}^2$).'
      - eq: '\begin{gathered} [a_x] = \frac{(\text{m/s})^2}{\text{m}} \\ = \frac{\text{m}^2/\text{s}^2}{\text{m}} = \text{m/s}^2 \end{gathered}'
        op: 'Podstawiamy dane: $v_{0x} = 10\ \text{m/s}$, $v_x = 30\ \text{m/s}$, $\Delta x = 400\ \text{m}$'
        why: 'Wszystkie wielkości są podane w podstawowych jednostkach SI.'
      - eq: '\begin{gathered} a_x = \frac{(30\ \text{m/s})^2 - (10\ \text{m/s})^2}{2 \cdot 400\ \text{m}} \\ = \frac{900 - 100}{800}\ \frac{\text{m}^2/\text{s}^2}{\text{m}} \end{gathered}'
        op: 'Obliczamy iloraz $\frac{800}{800}$ i zapisujemy wynik ze znakiem'
        why: 'Dodatni znak $a_x$ potwierdza, że przyspieszenie ma zwrot zgodny z osią $OX$.'
    final: 'a_x = +1{,}0\ \text{m/s}^2'
  - label: 'b) Czas rozpędzania'
    task: 't = \,?'
    steps:
      - text: 'Korzystamy z równania prędkości $v_x = v_{0x} + a_x t$:'
        eq: 't = \frac{v_x - v_{0x}}{a_x}'
        op: 'Sprawdzamy jednostkę: $\frac{\text{m/s}}{\text{m/s}^2} = \text{s}$ i podstawiamy dane'
        why: 'Znamy obie składowe prędkości oraz obliczone przed chwilą przyspieszenie $a_x = +1{,}0\ \text{m/s}^2$.'
      - eq: '\begin{gathered} t = \frac{30\ \text{m/s} - 10\ \text{m/s}}{1{,}0\ \text{m/s}^2} \\ = \frac{20\ \text{m/s}}{1{,}0\ \text{m/s}^2} = 20\ \text{s} \end{gathered}'
        op: 'Wykonujemy niezależne sprawdzenie z równania przemieszczenia'
        why: 'Podstawienie $t = 20\ \text{s}$ do $\Delta x = v_{0x} t + \frac{1}{2} a_x t^2$ musi odtworzyć dane $400\ \text{m}$.'
      - eq: '\begin{gathered} \Delta x = 10\ \text{m/s} \cdot 20\ \text{s} \\ + \frac{1}{2} \cdot 1{,}0\ \text{m/s}^2 \cdot (20\ \text{s})^2 \\ = 200\ \text{m} + 200\ \text{m} = 400\ \text{m} \end{gathered}'
        op: 'Sprawdzenie zgadza się dokładnie, więc zapisujemy wynik końcowy'
    final: 't = 20\ \text{s}'
```

```reveal
title: 'Zadanie 3 – tabela pomiarowa prędkości, hamowanie przy dodatnim przyspieszeniu i zawracanie'
prompt: |
  Czujnik ultradźwiękowy zarejestrował składową prędkości $v_x$ wózka poruszającego się prostoliniowo wzdłuż osi $OX$:

  | Czas $t\ [\text{s}]$ | $0{,}0$ | $2{,}0$ | $4{,}0$ | $6{,}0$ |
  | :---: | :---: | :---: | :---: | :---: |
  | Składowa prędkości $v_x\ [\text{m/s}]$ | $-8{,}0$ | $-4{,}0$ | $0{,}0$ | $+4{,}0$ |

  a) Sprawdź, czy przyspieszenie $a_x$ jest stałe, oblicz składową $a_x$ wraz ze znakiem i wskaż, w którym przedziale czasu wózek hamował, a w którym przyspieszał. b) Wyznacz przemieszczenie $\Delta x$ i drogę $s$ wózka w przedziale czasu $[0{,}0;\; 6{,}0]\ \text{s}$.
hint: 'Policz przyrost $\Delta v_x$ w każdym dwusekundowym odstępie. Zwróć uwagę na znak $v_x$ przed i po chwili $t = 4{,}0\ \text{s}$: wykres $v_x(t)$ tworzy dwa trójkąty po przeciwnych stronach osi czasu!'
idea: 'Równe przyrosty $v_x$ w równych odstępach czasu (w modelu jednostajnie zmiennym) dowodzą stałości $a_x$. Przed chwilą zawracania ($t = 4{,}0\ \text{s}$) znaki $v_x$ i $a_x$ są przeciwne (hamowanie), a po niej zgodne (przyspieszanie). Przemieszczenie i drogę liczymy z pól dwóch trójkątów.'
parts:
  - label: 'a) Przyspieszenie i przedziały hamowania oraz przyspieszania'
    task: 'a_x = \,?'
    steps:
      - text: 'Porównujemy przyrosty składowej prędkości w trzech kolejnych przedziałach po $\Delta t = 2{,}0\ \text{s}$:'
        eq: '\begin{gathered} \Delta v_{1x} = -4{,}0 - (-8{,}0) = +4{,}0\ \text{m/s} \\ \Delta v_{2x} = 0{,}0 - (-4{,}0) = +4{,}0\ \text{m/s} \\ \Delta v_{3x} = +4{,}0 - 0{,}0 = +4{,}0\ \text{m/s} \end{gathered}'
        op: 'Dzielimy stały przyrost $\Delta v_x$ przez przedział czasu $\Delta t = 2{,}0\ \text{s}$'
        why: 'Przyjmując jednostajną zmianę prędkości między odczytami czujnika, równe przyrosty o $+4{,}0\ \text{m/s}$ w każdych $2{,}0\ \text{s}$ oznaczają stałą składową przyspieszenia $a_x$.'
      - eq: '\begin{gathered} a_x = \frac{\Delta v_x}{\Delta t} = \frac{+4{,}0\ \text{m/s}}{2{,}0\ \text{s}} \\ = +2{,}0\ \text{m/s}^2 \end{gathered}'
        op: 'Porównujemy znak $v_x$ ze znakiem $a_x = +2{,}0\ \text{m/s}^2$ przed i po chwili $t_{\text{zw}} = 4{,}0\ \text{s}$'
        why: 'Znak iloczynu $v_x \cdot a_x$ rozstrzyga, czy wartość prędkości maleje, czy rośnie.'
      - eq: '\begin{gathered} t \in [0{,}0;\; 4{,}0)\ \text{s}:\ v_x < 0,\ a_x > 0 \implies \text{hamowanie} \\ t \in (4{,}0;\; 6{,}0]\ \text{s}:\ v_x > 0,\ a_x > 0 \implies \text{przyspieszanie} \end{gathered}'
        op: 'Zestawiamy składową przyspieszenia oraz oba przedziały ruchu'
    final: '\begin{gathered} a_x = +2{,}0\ \text{m/s}^2,\quad \text{hamowanie: } [0{,}0;\; 4{,}0)\ \text{s}, \\ \text{przyspieszanie: } (4{,}0;\; 6{,}0]\ \text{s} \end{gathered}'
  - label: 'b) Przemieszczenie i droga w przedziale [0; 6,0] s'
    task: '\Delta x = \,?,\qquad s = \,?'
    steps:
      - text: 'Wykres $v_x(t)$ przecina oś czasu w chwili $t_{\text{zw}} = 4{,}0\ \text{s}$. Liczymy pole ze znakiem trójkąta pod osią czasu ($[0{,}0;\; 4{,}0]\ \text{s}$):'
        eq: '\begin{gathered} \Delta x_1 = \frac{1}{2} \cdot 4{,}0\ \text{s} \cdot (-8{,}0\ \text{m/s}) \\ = -16\ \text{m} \end{gathered}'
        op: 'Liczymy pole ze znakiem trójkąta nad osią czasu ($[4{,}0;\; 6{,}0]\ \text{s}$)'
        why: 'Podstawa drugiego trójkąta wynosi $6{,}0\ \text{s} - 4{,}0\ \text{s} = 2{,}0\ \text{s}$, a wysokość $+4{,}0\ \text{m/s}$.'
      - eq: '\begin{gathered} \Delta x_2 = \frac{1}{2} \cdot 2{,}0\ \text{s} \cdot (+4{,}0\ \text{m/s}) \\ = +4{,}0\ \text{m} \end{gathered}'
        op: 'Sumujemy przemieszczenia ze znakami (i sprawdzamy wzorem $v_{0x} t + \frac{1}{2}a_x t^2$)'
        why: 'Sprawdzenie z równania ruchu: $(-8{,}0)(6{,}0) + \frac{1}{2}(2{,}0)(6{,}0)^2 = -48 + 36 = -12\ \text{m}$ – pełna zgodność!'
      - eq: '\Delta x = -16\ \text{m} + 4{,}0\ \text{m} = -12\ \text{m}'
        op: 'Dodajemy wartości bezwzględne pól obu trójkątów, aby obliczyć całkowitą drogę $s$'
        why: 'Wózek przejechał $16\ \text{m}$ w stronę ujemną osi $OX$, zawrócił i przejechał $4{,}0\ \text{m}$ w stronę dodatnią.'
      - eq: '\begin{gathered} s = |-16\ \text{m}| + |+4{,}0\ \text{m}| \\ = 16\ \text{m} + 4{,}0\ \text{m} \end{gathered}'
        op: 'Zapisujemy obie szukane wielkości w wyniku końcowym'
    final: '\Delta x = -12\ \text{m}, \qquad s = 20\ \text{m}'
result: 'Wózek hamował na przedziale $[0{,}0;\; 4{,}0)\ \text{s}$ (mimo dodatniego przyspieszenia $a_x = +2{,}0\ \text{m/s}^2$!), zawrócił w chwili $t = 4{,}0\ \text{s}$ i przyspieszał na przedziale $(4{,}0;\; 6{,}0]\ \text{s}$.'
```

## Sprawdź się

```quiz
title: 'Quiz podsumowujący – kinematyka prostoliniowa i wykresy'
questions:
  - question: 'Pływak przepłynął basen o długości $50\ \text{m}$ w jedną stronę i wrócił na miejsce startu w łącznym czasie $100\ \text{s}$. Jakie były wartość jego prędkości średniej (wektorowej) oraz średnia wartość prędkości (z drogi) dla całego przepłynięcia?'
    options:
      - text: 'Obie wyniosły $1{,}0\ \text{m/s}$.'
        feedback: 'Droga wynosi $100\ \text{m}$, ale pływak wrócił dokładnie do punktu startu, więc jego przemieszczenie wynosi $0\ \text{m}$.'
      - text: 'Wartość prędkości średniej wyniosła $0\ \text{m/s}$, a średnia wartość prędkości z drogi $1{,}0\ \text{m/s}$.'
        correct: true
      - text: 'Wartość prędkości średniej wyniosła $1{,}0\ \text{m/s}$, a średnia wartość prędkości z drogi $0\ \text{m/s}$.'
        feedback: 'Odwrócono obie definicje: to przemieszczenie wynosi zero (powrót do startu), a droga jest dodatnia i równa $100\ \text{m}$.'
      - text: 'Obie wyniosły $0{,}5\ \text{m/s}$.'
        feedback: 'Całkowita droga w dwie strony to $50\ \text{m} + 50\ \text{m} = 100\ \text{m}$, a nie $50\ \text{m}$; przemieszczenie jest równe $0\ \text{m}$.'
    explanation: 'Przemieszczenie po powrocie na start wynosi $\Delta x = 0\ \text{m}$, więc $v_{\text{śr},\,x} = \frac{0\ \text{m}}{100\ \text{s}} = 0\ \text{m/s}$. Droga to $s = 100\ \text{m}$, stąd średnia szybkość $v_{\text{śr,\,dr}} = \frac{100\ \text{m}}{100\ \text{s}} = 1{,}0\ \text{m/s}$.'
  - question: 'W pewnej chwili ciało poruszające się wzdłuż osi $OX$ ma składową prędkości $v_x = -6{,}0\ \text{m/s}$ i stałą składową przyspieszenia $a_x = -2{,}0\ \text{m/s}^2$. Jak zachowuje się to ciało w kolejnych sekundach?'
    options:
      - text: 'Porusza się w stronę dodatnią osi $OX$ i hamuje.'
        feedback: 'Ujemna składowa $v_x = -6{,}0\ \text{m/s}$ oznacza zwrot ruchu przeciwny do osi $OX$, a nie zgodny z nią.'
      - text: 'Porusza się w stronę ujemną osi $OX$ i hamuje aż do zatrzymania po $3{,}0\ \text{s}$.'
        feedback: 'Policz prędkość po $1{,}0\ \text{s}$: $v_x(1) = -6{,}0 + (-2{,}0)\cdot 1{,}0 = -8{,}0\ \text{m/s}$. Wartość prędkości rośnie z $6{,}0\ \text{m/s}$ do $8{,}0\ \text{m/s}$!'
      - text: 'Porusza się w stronę dodatnią osi $OX$ i przyspiesza.'
        feedback: 'Zarówno wektor prędkości, jak i wektor przyspieszenia mają ujemne składowe, więc oba są skierowane przeciwnie do osi $OX$.'
      - text: 'Porusza się w stronę ujemną osi $OX$ i przyspiesza (wartość jego prędkości rośnie).'
        correct: true
    explanation: 'Ponieważ $v_x < 0$ i $a_x < 0$, wektory prędkości i przyspieszenia mają ten sam zwrot (przeciwny do osi $OX$). Po każdej sekundzie $v_x$ zmienia się o $-2{,}0\ \text{m/s}$ (z $-6{,}0$ na $-8{,}0$, $-10{,}0\ \text{m/s}$), czyli szybkość $|v_x|$ rośnie.'
  - question: 'Dwa identyczne samochody hamują aż do zatrzymania z takim samym stałym opóźnieniem. Drugi samochód jechał przed hamowaniem trzy razy szybciej niż pierwszy ($v_2 = 3 v_1$). Ile razy dłuższa będzie droga hamowania drugiego samochodu?'
    options:
      - text: 'Dziewięć razy dłuższa.'
        correct: true
      - text: 'Trzy razy dłuższa.'
        feedback: 'Ze wzoru bez czasu wynika $s_{\text{h}} = \frac{v_0^2}{2|a_x|}$ – prędkość początkowa stoi w kwadracie, a nie w pierwszej potędze.'
      - text: 'Sześć razy dłuższa.'
        feedback: 'Podniesienie trzykrotności do kwadratu daje $3^2 = 9$, a nie $3 \cdot 2 = 6$.'
      - text: 'Taka sama, ponieważ opóźnienie obu samochodów jest jednakowe.'
        feedback: 'Przy tym samym opóźnieniu większa prędkość początkowa wymaga dłuższego czasu i znacznie większej drogi na wytracenie szybkości.'
    explanation: 'Ze wzoru $0 - v_0^2 = 2 a_x s_{\text{h}}$ dostajemy $s_{\text{h}} = \frac{v_0^2}{2|a_x|}$. Po zastąpieniu $v_1$ przez $3 v_1$ licznik rośnie $(3)^2 = 9$ razy, więc droga hamowania jest $9$ razy dłuższa.'
  - question: 'Na wykresie $v_x(t)$ odcinek prostoliniowy przechodzi z wartości $+4{,}0\ \text{m/s}$ (w chwili $t = 0\ \text{s}$) do wartości $-4{,}0\ \text{m/s}$ (w chwili $t = 4{,}0\ \text{s}$). Ile wynoszą przemieszczenie $\Delta x$ i droga $s$ ciała w przedziale $[0;\; 4{,}0]\ \text{s}$?'
    options:
      - text: '$\Delta x = +8{,}0\ \text{m}$ oraz $s = 8{,}0\ \text{m}$.'
        feedback: 'W drugiej połowie ruchu ($t \in (2{,}0;\; 4{,}0]\ \text{s}$) wykres leży pod osią czasu, więc ciało zawraca i cofa się do punktu startu.'
      - text: '$\Delta x = 0\ \text{m}$ oraz $s = 0\ \text{m}$.'
        feedback: 'Ciało nie stało w miejscu – przejechało $4{,}0\ \text{m}$ w jedną stronę i $4{,}0\ \text{m}$ z powrotem, więc jego droga jest dodatnia.'
      - text: '$\Delta x = 0\ \text{m}$ oraz $s = 8{,}0\ \text{m}$.'
        correct: true
      - text: '$\Delta x = -4{,}0\ \text{m}$ oraz $s = 4{,}0\ \text{m}$.'
        feedback: 'Pole trójkąta nad osią czasu to $\frac{1}{2}\cdot 2{,}0\cdot 4{,}0 = +4{,}0\ \text{m}$, a pole trójkąta pod osią czasu to $-4{,}0\ \text{m}$ – dodaj je osobno ze znakami i bez znaków.'
    explanation: 'Wykres przecina oś czasu w chwili $t = 2{,}0\ \text{s}$. Pole nad osią wynosi $+4{,}0\ \text{m}$, a pod osią $-4{,}0\ \text{m}$. Przemieszczenie: $\Delta x = +4{,}0 - 4{,}0 = 0\ \text{m}$. Droga: $s = |+4{,}0| + |-4{,}0| = 8{,}0\ \text{m}$.'
  - question: 'Ruch ciała wzdłuż osi $OX$ opisuje w jednostkach SI równanie $x(t) = 12 - 4t + 1{,}5 t^2$. Jakie są wartości $x_0$, $v_{0x}$ oraz $a_x$ w tym ruchu?'
    options:
      - text: '$x_0 = 12\ \text{m}$, $v_{0x} = -4\ \text{m/s}$, $a_x = +1{,}5\ \text{m/s}^2$.'
        feedback: 'Uwaga na współczynnik przy $t^2$! W równaniu $x(t) = x_0 + v_{0x} t + \frac{1}{2} a_x t^2$ przed $t^2$ stoi połowa przyspieszenia ($\frac{1}{2} a_x = 1{,}5$), a nie samo $a_x$.'
      - text: '$x_0 = 12\ \text{m}$, $v_{0x} = -4\ \text{m/s}$, $a_x = +3{,}0\ \text{m/s}^2$.'
        correct: true
      - text: '$x_0 = 12\ \text{m}$, $v_{0x} = +4\ \text{m/s}$, $a_x = +3{,}0\ \text{m/s}^2$.'
        feedback: 'Przed wyrazem $4t$ stoi znak minus, więc prędkość początkowa jest skierowana przeciwnie do osi $OX$: $v_{0x} = -4\ \text{m/s}$.'
      - text: '$x_0 = -4\ \text{m}$, $v_{0x} = 12\ \text{m/s}$, $a_x = +0{,}75\ \text{m/s}^2$.'
        feedback: 'Wyraz wolny (bez $t$) to położenie początkowe $x_0$, wyraz przy $t$ to $v_{0x}$, a przy $t^2$ stoi $\frac{1}{2} a_x$, więc $a_x = 2 \cdot 1{,}5 = 3{,}0\ \text{m/s}^2$.'
    explanation: 'Porównując $x(t) = 12 - 4t + 1{,}5 t^2$ ze wzorem $x(t) = x_0 + v_{0x} t + \frac{1}{2} a_x t^2$, odczytujemy bezpośrednio $x_0 = 12\ \text{m}$, $v_{0x} = -4\ \text{m/s}$ oraz $\frac{1}{2} a_x = 1{,}5\ \text{m/s}^2$, skąd $a_x = 3{,}0\ \text{m/s}^2$.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - **Droga $s$** (długość toru, zawsze nieujemna) różni się od **przemieszczenia $\Delta x = x_2 - x_1$** (składowej ze znakiem od startu do mety). Dlatego **średnia wartość prędkości** $v_{\text{śr,\,dr}} = \frac{s}{\Delta t}$ może być zupełnie inna niż **składowa prędkości średniej** $v_{\text{śr},\,x} = \frac{\Delta x}{\Delta t}$.
  - **W ruchu prostoliniowym jednostajnie zmiennym** ($a_x = \text{const}$) działają trzy równoważne narzędzia ze spójną konwencją osi $OX$: $v_x(t) = v_{0x} + a_x t$, $x(t) = x_0 + v_{0x} t + \frac{1}{2} a_x t^2$ oraz wzór bez czasu $v_x^2 - v_{0x}^2 = 2 a_x (x - x_0)$.
  - **Znak przyspieszenia $a_x$ sam w sobie nie rozstrzyga o hamowaniu:** ciało przyspiesza, gdy $v_x$ i $a_x$ mają ten sam znak ($v_x \cdot a_x > 0$), a hamuje, gdy mają przeciwne znaki ($v_x \cdot a_x < 0$).
  - **Na wykresie $v_x(t)$** nachylenie odcinka daje $a_x$, przecięcie osi czasu wyznacza chwilę zawracania $t_{\text{zw}}$, pole ze znakiem daje przemieszczenie $\Delta x$, a suma wartości bezwzględnych pól daje drogę $s$.
  - **W zadaniach ze spotkaniem ciał** zapisuj oba równania $x_1(t)$ i $x_2(t)$ względem tej samej osi i tego samego zegara, rozwiązuj równania najpierw na literach i odrzucaj pierwiastki ujemne spoza zakresu ruchu.
```
