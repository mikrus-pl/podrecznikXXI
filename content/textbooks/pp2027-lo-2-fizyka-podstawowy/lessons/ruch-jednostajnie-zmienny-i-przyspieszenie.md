---
title: "Ruch jednostajnie zmienny: co naprawdę robi przyspieszenie?"
requirements: ["VII.3"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz sens fizyczny przyspieszenia i jego jednostki m/s² bez mitu „sekund kwadratowych”,
  - wyprowadzisz z pola pod wykresem v(t) wzór na drogę w ruchu jednostajnie zmiennym,
  - określisz zwrot wektora przyspieszenia podczas rozpędzania i podczas hamowania,
  - zastosujesz wzory ruchu jednostajnie zmiennego w zadaniach z wykresami oraz w swobodnym spadku.
keywords: [przyspieszenie, ruch jednostajnie przyspieszony, ruch jednostajnie opóźniony, hamowanie, pole trójkąta, pole trapezu, swobodny spadek, przyspieszenie ziemskie]
---

## Gepard kontra auto elektryczne – kto naprawdę szybciej nabiera tempa?

Reklamy nowoczesnych samochodów elektrycznych chwalą się wynikiem: „od zera do $100\text{ km/h}$ w $4$ sekundy”. W tym samym czasie gepard podczas polowania rozpędza się z miejsca do $90\text{ km/h}$ w zaledwie $3$ sekundy! Kto mocniej wgniata w fotel (czyli gwałtowniej zmienia swoją prędkość)?

Sprawdźmy w metrach na sekundę:

- Samochód elektryczny: $100\text{ km/h} \approx 27{,}8\text{ m/s}$ w $4\text{ s}$ $\longrightarrow$ średnio przybywa mu około $6{,}9\text{ m/s}$ w każdej sekundzie.
- Gepard: $90\text{ km/h} = 25\text{ m/s}$ w $3\text{ s}$ $\longrightarrow$ przybywa mu aż około $8{,}3\text{ m/s}$ w każdej sekundzie!

Choć samochód osiąga wyższą prędkość końcową, to **gepard ma większe przyspieszenie** (ang. *acceleration*, symbol $\vec{a}$). Prędkość mówi, jak szybko zmieniasz **położenie**, natomiast przyspieszenie mówi o poziom wyżej – jak szybko zmieniasz samą **prędkość**.

## Głębokie „dlaczego?”: rozbijamy mit „sekund do kwadratu”

Kiedy po raz pierwszy widzisz zapis $a = 3\text{ m/s}^2$, w głowie naturalnie pojawia się pytanie: „metr kwadratowy rozumiem, bo to kwadrat $1\text{ m} \times 1\text{ m}$ – ale czym u licha jest **sekunda do kwadratu**?!”.

Odpowiedź przynosi ogromną ulgę: **w przyrodzie nie istnieje żadna „kwadratowa sekunda”!** Zapis $\text{m/s}^2$ jest wyłącznie wygodnym skrótem ułamka piętrowego:

$$
a = 3\text{ }\frac{\text{m}}{\text{s}^2} = 3\text{ }\frac{\text{m/s}}{\text{s}}
$$

Zamiast mówić mechanicznie „trzy metry na sekundę kwadrat”, czytaj ten zapis na głos po ludzku:

> **„W każdej kolejnej sekundzie prędkość rośnie o $3\text{ m/s}$!”**

Zobacz, jak działa to sekunda po sekundzie dla hulajnogi ruszającej z miejsca ($v_0 = 0$) ze stałym przyspieszeniem $a = 3\text{ }\frac{\text{m/s}}{\text{s}}$:

```scene
model: fizyka/ruch-wykresy
title: 'Hulajnoga rusza: co sekundę +3 m/s'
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

| Chwila czasu $t\text{ [s]}$ | $0$ | $1$ | $2$ | $3$ | $4$ |
| --- | --- | --- | --- | --- | --- |
| Prędkość $v\text{ [m/s]}$ | $0$ | $3$ | $6$ | $9$ | $12$ |
| Przyrost prędkości w ostatniej sekundzie | – | $+3\text{ m/s}$ | $+3\text{ m/s}$ | $+3\text{ m/s}$ | $+3\text{ m/s}$ |

Ruch prostoliniowy, w którym wektor przyspieszenia jest stały i niezerowy ($\vec{a} = \text{const} \neq \vec{0}$), nazywamy **ruchem jednostajnie zmiennym** (ang. *uniformly accelerated/decelerated motion*).

```callout
kind: definicja
title: Przyspieszenie i prędkość w ruchu jednostajnie zmiennym
text: |
  **Przyspieszenie** (ang. *acceleration*, wektor $\vec{a}$) to stosunek zmiany prędkości $\Delta \vec{v}$ ($\Delta$ – *change*, zmiana; $\vec{v}$ – *velocity*, prędkość) do czasu $\Delta t$ (*time*), w którym ta zmiana zaszła. W ruchu wzdłuż jednej prostej (gdy pomiar czasu zaczynamy w chwili $t_0 = 0$) zapisujemy dla współrzędnych:

  $a = \frac{\Delta v}{\Delta t} = \frac{v - v_0}{t}$

  Po przekształceniu otrzymujemy wzór na prędkość w dowolnej chwili $t$:

  $v(t) = v_0 + a \cdot t$

  gdzie $v_0$ oznacza prędkość początkową (ang. *initial velocity*) w chwili $t = 0$.
```

## Głębokie „dlaczego?”: skąd się bierze tajemnicza ½ we wzorze na drogę?

Jedna z najczęstszych pułapek w kinematyce wygląda tak: ktoś myśli „skoro $s = v \cdot t$, a przy starcie z miejsca $v = a \cdot t$, to podstawię jedno do drugiego i wyjdzie $s = a \cdot t \cdot t = at^2$!”. **Błąd!** Wynik wychodzi dokładnie **dwa razy za duży**.

Dlaczego? Ponieważ ciało **nie jechało** z prędkością końcową $v = a \cdot t$ przez cały czas! Na starcie miało $0\text{ m/s}$, w połowie czasu miało dopiero połowę prędkości końcowej, a pełną prędkość osiągnęło dopiero w ostatnim ułamku sekundy.

A teraz przypomnij sobie najpotężniejsze narzędzie z poprzedniej lekcji: **droga jest równa polu figury pod wykresem $v(t)$**! Narysujmy wykres $v(t)$ i spójrzmy na kształt tej figury:

```scene
model: fizyka/ruch-wykresy
title: 'Droga jako pole: trójkąt i trapez'
caption: 'Ta sama hulajnoga ($a = 3\ \text{m/s}^2$, $4\ \text{s}$ jazdy). Licznik w prawym górnym rogu pokazuje drogę policzoną sekunda po sekundzie – porównaj go z polem figury pod wykresem $v(t)$. Figury scena nie zamalowuje: to obszar między linią $v(t)$ a osią czasu. Pojazd jest narysowany umownie.'
height: 470
params: { ruch: przyspieszony, a: 3, vp: 0, czas: 4, n1: hulajnoga, rachunek: brak, smax: 44, vmax: 17 }
controls:
  - { id: vp, label: Prędkość początkowa, type: slider, min: 0, max: 5, step: 2.5, value: 0, unit: m/s }
  - { id: a, label: Przyspieszenie, type: slider, min: 1, max: 3, step: 0.5, value: 3, unit: m/s² }
steps:
  - title: Ile przejechała hulajnoga?
    text: 'Po $4\ \text{s}$ hulajnoga jedzie $12\ \text{m/s}$, a licznik drogi pokazuje $24\ \text{m}$ – nie $12\ \text{m/s} \cdot 4\ \text{s} = 48\ \text{m}$. Z prędkością $12\ \text{m/s}$ jechała przecież tylko w ostatniej chwili.'
    state: { vp: 0, a: 3, czas: 4, do: 0, rachunek: brak, graj: true }
  - title: Trójkąt, czyli połowa prostokąta
    text: 'Pod linią $v(t)$ leży trójkąt o podstawie $4\ \text{s}$ i wysokości $12\ \text{m/s}$. Jego pole: $\frac{1}{2} \cdot 4\ \text{s} \cdot 12\ \text{m/s} = 24\ \text{m}$. Trójkąt to dokładnie połowa prostokąta $48\ \text{m}$ – stąd bierze się $\frac{1}{2}$.'
    state: { vp: 0, a: 3, czas: 4, do: 0, rachunek: brak, graj: true }
  - title: Hulajnoga już jedzie
    text: 'Teraz na starcie hulajnoga ma $5\ \text{m/s}$. Linia $v(t)$ zaczyna się wyżej i biegnie do $17\ \text{m/s}$ – figura pod nią to trapez. Licznik drogi pokazuje $44\ \text{m}$.'
    state: { vp: 5, a: 3, czas: 4, do: 0, rachunek: brak, graj: true }
  - title: Trapez = prostokąt + trójkąt
    text: 'Dolny prostokąt: $5\ \text{m/s} \cdot 4\ \text{s} = 20\ \text{m}$ – droga bez przyspieszania. Górny trójkąt: te same $24\ \text{m}$ co przedtem. Razem $44\ \text{m}$. Sprawdzenie średnią prędkością: $\frac{5 + 17}{2}\ \text{m/s} \cdot 4\ \text{s} = 44\ \text{m}$.'
    state: { vp: 5, a: 3, czas: 4, do: 0, rachunek: brak, graj: true }
  - title: Twoja kolej
    text: 'Ustaw suwakami inną prędkość początkową i inne przyspieszenie. Policz pole trapezu, a potem uruchom przejazd i porównaj wynik z licznikiem drogi.'
    state: { vp: 2.5, a: 2, czas: 4, do: 0, rachunek: brak, graj: false }
parts:
  - id: pojazd
    name: Hulajnoga
    text: 'Napis nad drogą podaje jej bieżącą prędkość.'
  - id: slady
    name: Ślady co sekundę
    text: 'Coraz rzadsze – każda sekunda daje dłuższy odcinek drogi.'
  - id: wykres-s
    name: Wykres s(t)
    text: 'Droga od czasu. Ostatni punkt krzywej to droga przebyta w całym ruchu.'
  - id: wykres-v
    name: Wykres v(t)
    text: 'Linia prosta od prędkości początkowej do końcowej. Pole figury między nią a osią czasu jest równe drodze.'
```

```text
  Przypadek 1: start z miejsca (v0 = 0)      Przypadek 2: cialo juz jedzie (v0 > 0)
  v                                          v
  |              * (t, v = a*t)              |              * (t, v = v0 + a*t)
  |            / |                           |            / |
  |          /   |                           |          /   |  trojkat:
  |        /     | wysokosc                  |        /  s2 |  wysokosc dv = a*t
  |      /  s    | v = a*t                   v0+----+-------+
  |    /         |                           |              |  prostokat:
  |  /           |                           |      s1      |  wysokosc v0
  0+-------------+--> t                      0+-------------+--> t
   0             t                            0             t
   Pole trojkata = 1/2 * t * (a*t)            Pole = s1 + s2 = v0*t + 1/2 * a * t^2
```

Zobacz ten cud w trzech krokach:

```steps
title: Skąd naprawdę pochodzi wzór s = v0·t + ½at²?
steps:
  - icon: 📐
    title: Gdy startujesz z miejsca (v₀ = 0)
    text: 'Wykres $v(t)$ to prosta rosnąca równomiernie od $0$ do $v = a \cdot t$. Figura pod wykresem to **trójkąt prostokątny** o podstawie $t$ i wysokości $a \cdot t$. Pole trójkąta wynosi $\frac{1}{2} \cdot \text{podstawa} \cdot \text{wysokość} = \frac{1}{2} \cdot t \cdot (a \cdot t) = \frac{1}{2}at^2$. Oto całe źródło tajemniczej $\frac{1}{2}$!'
  - icon: 🧱
    title: Gdy ciało ma już prędkość początkową (v₀ > 0)
    text: 'Figura pod wykresem $v(t)$ to **trapez**. Rozcinamy go poziomo na wysokości $v_0$ na dwie proste figury: dolny **prostokąt** (droga $s_1 = v_0 \cdot t$, którą ciało przebyłoby bez przyspieszania) oraz górny **trójkąt** (dodatkowa droga $s_2 = \frac{1}{2}at^2$ zyskana dzięki przyspieszaniu).'
  - icon: ✨
    title: Zsumowanie obu pól daje pełny wzór
    text: 'Łączna droga to $s = v_0 t + \frac{1}{2}at^2$. Możesz też policzyć pole tego samego trapezu jednym rzutem oka jako średnią prędkość razy czas: $s = \frac{v_0 + v}{2} \cdot t$. Oba wzory dają identyczny wynik – ponieważ prędkość zmienia się tutaj **liniowo**, jej średnia arytmetyczna $\frac{v_0 + v}{2}$ jest dokładnie równa prędkości osiągniętej w połowie czasu ruchu!'
done: Widzę wzór na drogę w kształcie wykresu!
```

## Hamowanie, czyli ruch jednostajnie opóźniony

Często mówimy w życiu: „auto przyspiesza” albo „auto hamuje”. W języku fizyki hamowanie (ang. *deceleration*) jest także ruchem jednostajnie zmiennym – z jedną kluczową różnicą wektorową.

Skoro prędkość $\vec{v}$ i przyspieszenie $\vec{a}$ są wektorami, spójrz, co dzieje się z kierunkiem ich grotów:

```text
  PRZYSPIESZANIE (ruch przyspieszony)         HAMOWANIE (ruch opozniony)
  predkosc rosnie:                            predkosc maleje:

     v  ---------->                              v  ---------->
     a  ----->                                   a       <-----
  (zwroty ZGODNE: a doklada predkosci)        (zwroty PRZECIWNE: a zabiera predkosci)
```

Podczas hamowania wektor przyspieszenia $\vec{a}$ ma **zwrot przeciwny** do wektora prędkości $\vec{v}$. W zapisie wzdłuż osi $x$ (gdy ciało jedzie w stronę dodatnią, $v_x > 0$) oznacza to ujemną współrzędną przyspieszenia $a_x < 0$. Jeśli zapisujemy samą dodatnią wartość opóźnienia $a_{\text{op}} > 0$, wzory (obowiązujące aż do chwili zatrzymania $t_{\text{ham}} = \frac{v_0}{a_{\text{op}}}$) przyjmują postać z minusem:

$$
v(t) = v_0 - a_{\text{op}} \cdot t \qquad \text{oraz} \qquad s = v_0 t - \frac{1}{2} a_{\text{op}} t^2
$$

```scene
model: fizyka/ruch-wykresy
title: 'Hamowanie: opadający trójkąt'
caption: 'Auto hamuje ze stałym opóźnieniem aż do zatrzymania, a potem stoi. Skala drogi i osi wykresów jest w obu przejazdach ta sama, żeby dało się je porównać. Pojazd jest narysowany umownie. Przycisk w scenie uruchamia i zatrzymuje przejazd.'
height: 470
params: { ruch: opozniony, vh: 20, a: 5, czas: 5, smax: 40, vmax: 20, rachunek: a }
controls:
  - { id: vh, label: Prędkość przed hamowaniem, type: slider, min: 5, max: 20, step: 5, value: 20, unit: m/s }
  - { id: odstepy, label: Droga w każdej sekundzie, type: toggle, value: false }
steps:
  - title: Co sekundę ubywa 5 m/s
    text: 'Auto jedzie $20\ \text{m/s}$ ($72\ \text{km/h}$) i zaczyna hamować. Linia $v(t)$ opada równo: $20$, $15$, $10$, $5$, $0\ \text{m/s}$. Po $4\ \text{s}$ auto stoi. Zmiana prędkości jest ujemna: $-20\ \text{m/s} : 4\ \text{s} = -5\ \text{m/s}^2$.'
    state: { vh: 20, a: 5, czas: 5, odstepy: false, rachunek: a, graj: true }
  - title: Ślady się zagęszczają
    text: 'W kolejnych sekundach auto pokonuje $17{,}5\ \text{m}$, $12{,}5\ \text{m}$, $7{,}5\ \text{m}$ i $2{,}5\ \text{m}$ – razem $40\ \text{m}$. Tyle samo wynosi pole trójkąta pod linią $v(t)$: $\frac{1}{2} \cdot 4\ \text{s} \cdot 20\ \text{m/s} = 40\ \text{m}$.'
    state: { vh: 20, a: 5, czas: 5, odstepy: true, rachunek: a, graj: true }
  - title: Dwa razy wolniej na starcie
    text: 'Te same hamulce, ale prędkość początkowa $10\ \text{m/s}$ ($36\ \text{km/h}$). Trójkąt jest dwa razy niższy **i** dwa razy węższy: hamowanie trwa $2\ \text{s}$, a droga to $\frac{1}{2} \cdot 2\ \text{s} \cdot 10\ \text{m/s} = 10\ \text{m}$.'
    state: { vh: 10, a: 5, czas: 5, odstepy: false, rachunek: a, graj: true }
  - title: Cztery razy, nie dwa
    text: 'Porównaj: $10\ \text{m}$ przy $36\ \text{km/h}$ i $40\ \text{m}$ przy $72\ \text{km/h}$. Dwa razy większa prędkość to dwa razy wyższy i dwa razy szerszy trójkąt – pole rośnie $2 \cdot 2 = 4$ razy.'
    state: { vh: 20, a: 5, czas: 5, odstepy: false, rachunek: a, graj: true }
  - title: Twoja kolej
    text: 'Ustaw suwakiem $15\ \text{m/s}$. Zanim uruchomisz przejazd, policz czas hamowania i pole trójkąta, a potem porównaj wynik z licznikiem drogi.'
    state: { vh: 15, a: 5, czas: 5, odstepy: false, rachunek: brak, graj: false }
parts:
  - id: pojazd
    name: Auto
    text: 'Hamuje ze stałym opóźnieniem $5\ \text{m/s}^2$. Napis nad drogą podaje jego bieżącą prędkość.'
  - id: slady
    name: Ślady co sekundę
    text: 'Coraz gęstsze: w każdej kolejnej sekundzie auto jedzie wolniej i pokonuje krótszy odcinek.'
  - id: wykres-s
    name: Wykres s(t)
    text: 'Droga rośnie coraz wolniej, aż linia staje się pozioma – auto stoi.'
  - id: wykres-v
    name: Wykres v(t)
    text: 'Opadająca prosta. Trójkąt między nią a osią czasu ma pole równe drodze hamowania.'
  - id: rachunek
    name: Rachunek przyspieszenia
    text: 'Zmiana prędkości (ujemna) podzielona przez czas hamowania.'
```

```callout
kind: zapamietaj
title: 'Fizyka ratuje życie: 2 razy szybciej = 4 razy dłuższa droga hamowania!'
text: |
  Podczas hamowania do zera wykres $v(t)$ jest opadającym trójkątem o wysokości $v_0$ i podstawie $t_{\text{ham}} = \frac{v_0}{a_{\text{op}}}$. Jeśli jedziesz samochodem **dwa razy szybciej** ($2v_0$) przy tym samym stanie opon i hamulców (to samo $a_{\text{op}}$), to:

  - czas hamowania wydłuża się **2 razy**,
  - pole trójkąta (droga hamowania $s_{\text{ham}} = \frac{1}{2} v_0 t_{\text{ham}} = \frac{v_0^2}{2a_{\text{op}}}$) rośnie aż **$2 \cdot 2 = 4$ razy**!

  Dlatego przekroczenie prędkości w mieście z $50\text{ km/h}$ do $100\text{ km/h}$ wydłuża samą drogę hamowania czterokrotnie.
```

## Swobodny spadek i laboratorium Galileusza

Jednym z najsłynniejszych ruchów jednostajnie przyspieszonych w przyrodzie jest **swobodny spadek** (ang. *free fall*) – czyli spadanie ciała wyłącznie pod wpływem grawitacji, gdy opór powietrza jest pomijalnie mały.

```scene
model: fizyka/spadanie
title: 'Swobodny spadek: kulka i piórko'
caption: 'Dwie szklane rury, zaczepy puszczają ciała w tej samej chwili. Pompa może wypompować powietrze. Ruch jest zwolniony 4 razy, ale stopery pokazują prawdziwy czas spadania.'
height: 520
controls:
  - id: prawe
    label: Prawa rura
    type: choice
    value: piorko
    options:
      - { value: piorko, label: piórko }
      - { value: kartka, label: kartka }
      - { value: jablko, label: jabłko }
  - { id: powietrze, label: Powietrze w rurach, type: toggle, value: true }
  - { id: slady, label: 'Ślady co 0,1 s', type: toggle, value: false }
  - { id: wysokosc, label: Wysokość, type: slider, min: 0.5, max: 2, step: 0.5, value: 2, unit: m }
steps:
  - title: W powietrzu piórko przegrywa
    text: 'Po lewej stalowa kulka, po prawej piórko. Zaczepy puszczają je jednocześnie z wysokości $2\ \text{m}$. Kulka jest na dole dużo wcześniej – piórko musi rozpychać powietrze, a ma dużą powierzchnię i bardzo małą masę.'
    focus: cialo-prawe
    state: { lewe: stal, prawe: piorko, powietrze: true, slady: false, wysokosc: 2 }
  - title: Wypompujmy powietrze
    text: 'Pompa usuwa powietrze z rur. Teraz na oba ciała działa wyłącznie grawitacja – to jest **swobodny spadek**. Kulka i piórko lądują w tej samej chwili, po ok. $0{,}64\ \text{s}$.'
    focus: pompa
    camera: [1.9, 1.5, 3.8]
    target: [0.4, 0.95, 0]
    state: { lewe: stal, prawe: piorko, powietrze: false, slady: false, wysokosc: 2 }
  - title: Zdjęcie co 0,1 s
    text: 'Żółte kropki pokazują położenie ciał co $0{,}1\ \text{s}$. Odstępy między kropkami rosną – w każdej kolejnej dziesiątej części sekundy ciało leci szybciej. To ruch przyspieszony, taki sam dla obu ciał.'
    focus: miarka
    state: { lewe: stal, prawe: piorko, powietrze: false, slady: true, wysokosc: 2 }
  - title: Sprawdź rachunkiem
    text: 'Start z miejsca i stałe przyspieszenie, więc droga to pole trójkąta pod $v(t)$: $h = \frac{1}{2} g t^2 = \frac{1}{2} \cdot 9{,}81\ \text{m/s}^2 \cdot (0{,}64\ \text{s})^2 \approx 2{,}0\ \text{m}$. Zgadza się z wysokością rury.'
    focus: miarka
    state: { lewe: stal, prawe: piorko, powietrze: false, slady: true, wysokosc: 2 }
  - title: Twoja kolej
    text: 'Zmniejsz wysokość suwakiem i przed puszczeniem ciał oszacuj czas spadania ze wzoru $t = \sqrt{2h : g}$. Potem włącz powietrze i sprawdź, które ciało odstaje najbardziej.'
    state: { lewe: stal, prawe: piorko, powietrze: false, slady: false, wysokosc: 1 }
parts:
  - id: cialo-lewe
    name: Stalowa kulka
    text: 'Mała i ciężka (ok. 33 g) – opór powietrza prawie nie zmienia jej ruchu.'
  - id: cialo-prawe
    name: Ciało w prawej rurze
    text: 'Wybierasz je pod modelem. Lekkie ciała o dużej powierzchni powietrze hamuje najmocniej.'
  - id: powietrze
    name: Powietrze
    text: 'Drobiny powietrza są w modelu pokazane jako kropki. Spadające ciało musi je rozpychać – to opór powietrza.'
  - id: pompa
    name: Pompa próżniowa
    text: 'Wypompowuje powietrze z rur. W próżni zostaje sama grawitacja.'
  - id: miarka
    name: Miarka
    text: 'Wysokość w metrach. Żółta kreska to wysokość, z której puszczamy ciała.'
  - id: zaczep
    name: Zaczepy
    text: 'Elektromagnesy puszczają oba ciała w tej samej chwili.'
```

W pobliżu powierzchni Ziemi każde swobodnie spadające ciało – niezależnie od tego, czy jest to ciężki kamień, czy metalowa kulka – porusza się w dół ze stałym **przyspieszeniem ziemskim** (ang. *gravitational acceleration*):

$$
g \approx 9{,}81\text{ }\frac{\text{m}}{\text{s}^2} \qquad (\text{w prostych rachunkach często } g \approx 10\text{ }\frac{\text{m}}{\text{s}^2})
$$

Co to znaczy w praktyce? Po upuszczeniu z ręki ($v_0 = 0$) z każdą sekundą spadania ciało zyskuje prawie $10\text{ m/s}$ (czyli ok. $36\text{ km/h}$!):

- po $t = 1\text{ s}$: $v \approx 9{,}81\text{ m/s}$ (ok. $35\text{ km/h}$), przebyta wysokość $h = \frac{1}{2}gt^2 \approx 4{,}9\text{ m}$,
- po $t = 2\text{ s}$: $v \approx 19{,}62\text{ m/s}$ (ok. $71\text{ km/h}$), przebyta wysokość $h = \frac{1}{2}gt^2 \approx 19{,}6\text{ m}$.

```callout
kind: ciekawostka
title: Jak Galileusz „spowolnił” grawitację i co zrobili astronauci na Księżycu?
text: |
  W XVII wieku nie było stoperów elektronicznych ani kamer wideo – swobodny spadek z kilku metrów trwał ułamek sekundy, zbyt krótko na dokładny pomiar. Galileusz wpadł na genialny pomysł: puszczał kulę po lekko nachylonej **równi pochyłej**. Ruch nadal był jednostajnie przyspieszony, ale z dużo mniejszym przyspieszeniem, dzięki czemu mógł mierzyć czas i odkryć, że droga rośnie z kwadratem czasu ($s \propto t^2$). W pracowni szkolnej wciąż badamy ten ruch w podobny sposób – puszczając wózek po pochylonym torze i rejestrując go czujnikiem odległości lub kamerą smartfona.

  A dlaczego na Ziemi kartka papieru spada wolniej niż kamień? Winny jest wyłącznie **opór powietrza**! W 1971 roku podczas misji Apollo 15 na pozbawionym atmosfery Księżycu astronauta David Scott upuścił jednocześnie młotek geologiczny i sokole pióro – oba przedmioty uderzyły w księżycowy grunt dokładnie w tej samej chwili.
```

## Przykład rozwiązany krok po kroku

**Problem:** Samochód jedzie prostą drogą z prędkością $v_0 = 72\text{ km/h}$. Kierowca zauważa czerwone światło i hamuje jednostajnie aż do całkowitego zatrzymania w czasie $t = 4\text{ s}$. Oblicz współrzędną przyspieszenia $a_x$ oraz drogę hamowania $s$ dwoma niezależnymi sposobami.

**Rozwiązanie:**

1. Zamieniamy prędkość początkową na jednostki SI ($\text{m/s}$):

$$
v_0 = \frac{72}{3{,}6}\text{ }\frac{\text{m}}{\text{s}} = 20\text{ }\frac{\text{m}}{\text{s}}
$$

2. Obliczamy przyspieszenie z definicji ($v = 0\text{ m/s}$ na końcu hamowania):

$$
a_x = \frac{v - v_0}{t} = \frac{0\text{ m/s} - 20\text{ m/s}}{4\text{ s}} = -5\text{ }\frac{\text{m}}{\text{s}^2}
$$

Znak minus informuje, że wektor przyspieszenia ma zwrot przeciwny do zwrotu prędkości (wartość opóźnienia to $5\text{ m/s}^2$, czyli co sekundę ubywa $5\text{ m/s}$).

3. Obliczamy drogę hamowania na **dwa sposoby**:

- **Sposób 1 (pole trójkąta pod wykresem $v(t)$):** podstawa $t = 4\text{ s}$, wysokość $v_0 = 20\text{ m/s}$:

$$
s = \frac{1}{2} \cdot 4\text{ s} \cdot 20\text{ }\frac{\text{m}}{\text{s}} = 40\text{ m}
$$

- **Sposób 2 (wzór na drogę):**

$$
s = v_0 t + \frac{1}{2} a_x t^2 = 20\text{ }\frac{\text{m}}{\text{s}} \cdot 4\text{ s} + \frac{1}{2} \cdot \left(-5\text{ }\frac{\text{m}}{\text{s}^2}\right) \cdot (4\text{ s})^2 = 80\text{ m} - 40\text{ m} = 40\text{ m}
$$

Oba sposoby prowadzą do tego samego wyniku: droga hamowania wynosi $40\text{ m}$.

## Zadania do samodzielnego sprawdzenia

```reveal
title: 'Zadanie 1: Rowerzysta włącza się do ruchu'
prompt: 'Rowerzysta porusza się z prędkością początkową $v_0 = 4\text{ m/s}$, po czym przez $t = 5\text{ s}$ rozpędza się ze stałym przyspieszeniem $a = 1{,}2\text{ m/s}^2$. Oblicz prędkość końcową rowerzysty oraz drogę przebytą w ciągu tych $5$ sekund.'
hint: 'Najpierw oblicz prędkość końcową ze wzoru $v = v_0 + at$. Drogę policz albo ze wzoru $s = v_0 t + \frac{1}{2}at^2$, albo jako pole trapezu $s = \frac{v_0 + v}{2} \cdot t$.'
answer: 'Prędkość końcowa: $v = 4\text{ m/s} + 1{,}2\text{ m/s}^2 \cdot 5\text{ s} = 4\text{ m/s} + 6\text{ m/s} = 10\text{ m/s}$ ($36\text{ km/h}$). Droga ze wzoru: $s = 4 \cdot 5 + \frac{1}{2} \cdot 1{,}2 \cdot 5^2 = 20 + 0{,}6 \cdot 25 = 20 + 15 = 35\text{ m}$. Sprawdzenie polem trapezu: $s = \frac{4 + 10}{2} \cdot 5 = 7 \cdot 5 = 35\text{ m}$.'
```

```reveal
title: 'Zadanie 2: Kamyk upuszczony z wieży widokowej'
prompt: 'Z wysokiej wieży upuszczono bez prędkości początkowej mały, ciężki kamyk. Czas jego spadania do ziemi wyniósł $t = 3\text{ s}$. Pomijając opór powietrza i przyjmując $g \approx 10\text{ m/s}^2$, oblicz wysokość wieży oraz szybkość kamyka (w $\text{m/s}$ i $\text{km/h}$) tuż przed uderzeniem w ziemię.'
hint: 'Swobodny spadek z ręki to ruch jednostajnie przyspieszony z $v_0 = 0$ oraz $a = g \approx 10\text{ m/s}^2$. Skorzystaj ze wzorów $v = g \cdot t$ i $h = \frac{1}{2} g t^2$.'
answer: 'Prędkość tuż przed uderzeniem: $v = 10\text{ m/s}^2 \cdot 3\text{ s} = 30\text{ m/s}$, co odpowiada $30 \cdot 3{,}6 = 108\text{ km/h}$. Wysokość wieży (droga spadania): $h = \frac{1}{2} \cdot 10\text{ m/s}^2 \cdot (3\text{ s})^2 = 5 \cdot 9 = 45\text{ m}$.'
```

## Połącz pojęcia i symbole ruchu zmiennego

```match
title: Dopasuj pojęcie do jego znaczenia i angielskiej nazwy
pairs:
  - { left: 'Przyspieszenie ($\vec{a}$)', right: 'ang. acceleration – o ile m/s zmienia się prędkość w każdej sekundzie' }
  - { left: 'Opóźnienie / hamowanie', right: 'ang. deceleration – wektor $\vec{a}$ ma zwrot przeciwny do wektora $\vec{v}$' }
  - { left: 'Swobodny spadek', right: 'ang. free fall – ruch wyłącznie pod wpływem grawitacji z $a = g$' }
  - { left: 'Człon $\frac{1}{2}at^2$', right: 'pole trójkąta pod rosnącą prostą na wykresie $v(t)$' }
  - { left: 'Człon $v_0 t$', right: 'pole dolnego prostokąta pod wykresem $v(t)$ (droga z prędkości startowej)' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Co dokładnie oznacza informacja, że ruszający tramwaj ma stałe przyspieszenie $a = 1{,}5\text{ m/s}^2$?'
    options:
      - text: 'W każdej kolejnej sekundzie prędkość tramwaju rośnie o $1{,}5\text{ m/s}$.'
        correct: true
      - text: 'W każdej kolejnej sekundzie tramwaj przejeżdża dokładnie $1{,}5\text{ m}$.'
        feedback: 'To byłby opis stałej prędkości $v = 1{,}5\text{ m/s}$, a nie przyspieszenia. Przyspieszenie mówi o przyroście prędkości na sekundę!'
      - text: 'W każdej sekundzie prędkość tramwaju rośnie $1{,}5$ razy.'
        feedback: 'W ruchu jednostajnie przyspieszonym prędkość rośnie o stałą wartość dodawaną co sekundę ($+1{,}5\text{ m/s}$), a nie przez mnożenie.'
    explanation: 'Jednostkę $\text{m/s}^2$ czytamy jako $\frac{\text{m/s}}{\text{s}}$ – czyli przyrost prędkości o $1{,}5\text{ m/s}$ w ciągu każdej sekundy.'
  - question: 'Skąd we wzorze $s = \frac{1}{2}at^2$ dla ruchu ze startem z miejsca ($v_0 = 0$) bierze się ułamek $\frac{1}{2}$?'
    options:
      - text: 'Ponieważ wykres $v(t)$ tworzy trójkąt prostokątny o podstawie $t$ i wysokości $v = at$, a pole trójkąta to połowa iloczynu podstawy i wysokości.'
        correct: true
      - text: 'Ponieważ przyspieszenie działa tylko przez połowę czasu ruchu.'
        feedback: 'Przyspieszenie działa przez cały czas $t$ – ale średnia prędkość ciała wynosi połowę prędkości końcowej.'
      - text: 'Ponieważ czas trzeba podzielić na dwie równe części.'
        feedback: 'Ułamek $\frac{1}{2}$ wynika z geometrii pola trójkąta pod liniowo rosnącym wykresem $v(t)$.'
    explanation: 'Prędkość rośnie liniowo od $0$ do $at$, więc pole pod wykresem $v(t)$ jest trójkątem o polu $\frac{1}{2} \cdot t \cdot (at) = \frac{1}{2}at^2$.'
  - question: 'Pociąg jedzie prosto na wschód i zaczyna hamować przed stacją. Jaki jest zwrot wektora przyspieszenia $\vec{a}$ tego pociągu?'
    options:
      - text: 'Na zachód – przeciwny do zwrotu wektora prędkości.'
        correct: true
      - text: 'Na wschód – zgodny ze zwrotem ruchu pociągu.'
        feedback: 'Gdyby $\vec{a}$ miało zwrot na wschód (zgodny z $\vec{v}$), pociąg by przyspieszał, a nie hamował!'
      - text: 'Wektor przyspieszenia wynosi zero, bo pociąg zwalnia.'
        feedback: 'Zero przyspieszenia oznacza stałą prędkość. Zmniejszanie prędkości to także zmiana prędkości, więc $\vec{a} \neq \vec{0}$.'
    explanation: 'Podczas hamowania wektor prędkości się skraca, więc wektor zmiany prędkości $\Delta \vec{v}$ (a tym samym $\vec{a}$) ma zwrot przeciwny do $\vec{v}$.'
  - question: 'Skuter porusza się ruchem jednostajnie przyspieszonym: w ciągu $4\text{ s}$ jego prędkość rośnie z $v_0 = 2\text{ m/s}$ do $v = 10\text{ m/s}$. Ile wynoszą przyspieszenie i droga przebyta w tym czasie?'
    options:
      - text: '$a = 2\text{ m/s}^2$, $s = 24\text{ m}$'
        correct: true
      - text: '$a = 2{,}5\text{ m/s}^2$, $s = 20\text{ m}$'
        feedback: 'Pamiętaj, że skuter nie startował od zera! Zmiana prędkości to $\Delta v = 10 - 2 = 8\text{ m/s}$, więc $a = \frac{8}{4} = 2\text{ m/s}^2$.'
      - text: '$a = 2\text{ m/s}^2$, $s = 40\text{ m}$'
        feedback: '$40\text{ m}$ to pole prostokąta o wysokości $10\text{ m/s}$, ale skuter nie miał tej prędkości przez cały czas – pole trapezu wynosi $\frac{2+10}{2} \cdot 4 = 24\text{ m}$.'
    explanation: 'Przyspieszenie wynosi $a = \frac{10 - 2}{4} = 2\text{ m/s}^2$. Drogę daje pole trapezu pod wykresem $v(t)$: $s = \frac{2 + 10}{2} \cdot 4\text{ m} = 24\text{ m}$.'
```

## Podsumowanie

- **Przyspieszenie** (*acceleration*, $\vec{a}$) określa, o ile zmienia się prędkość w każdej sekundzie; jednostkę $\text{m/s}^2$ rozumiemy jako $\frac{\text{m/s}}{\text{s}}$, a nie jako „kwadratową sekundę”.
- W **ruchu jednostajnie zmiennym** przyspieszenie jest stałe, a prędkość zmienia się liniowo: $v(t) = v_0 + a \cdot t$.
- Wzór na drogę $s = v_0 t + \frac{1}{2}at^2$ (oraz równoważny $s = \frac{v_0 + v}{2} \cdot t$) pochodzi wprost z **pola trapezu** (prostokąta i trójkąta) pod wykresem $v(t)$.
- Podczas **hamowania** (*deceleration*) wektor przyspieszenia $\vec{a}$ ma **zwrot przeciwny** do wektora prędkości $\vec{v}$, a dwukrotne zwiększenie prędkości początkowej wydłuża drogę hamowania aż **czterokrotnie**.
- **Swobodny spadek** (*free fall*) przy pomijalnym oporze powietrza jest ruchem jednostajnie przyspieszonym ze stałym przyspieszeniem ziemskim $g \approx 9{,}81\text{ m/s}^2$, identycznym dla lekkich i ciężkich ciał.
