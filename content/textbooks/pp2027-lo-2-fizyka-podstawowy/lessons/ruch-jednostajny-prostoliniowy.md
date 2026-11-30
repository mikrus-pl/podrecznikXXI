---
title: "Ruch jednostajny prostoliniowy i pole pod wykresem v(t)"
requirements: ["VII.2"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz względność ruchu i rolę układu odniesienia na przykładach z życia,
  - zdefiniujesz ruch jednostajny prostoliniowy i powiążesz jego wzór z nazwami angielskimi i łacińskimi,
  - uzasadnisz fizycznie, dlaczego pole pod wykresem v(t) jest równe przebytej drodze,
  - opiszesz sposoby doświadczalnego badania ruchu jednostajnego i obliczysz drogę z wykresu v(t).
keywords: [ruch jednostajny prostoliniowy, prędkość stała, układ odniesienia, względność ruchu, wykres v(t), wykres s(t), pole pod wykresem, prędkość średnia]
---

## Kawa w pociągu jadącym 160 km/h – czy ona się porusza?

Siedzisz przy oknie w szybkim pociągu, który jedzie idealnie równo po prostym torze z prędkością $160\text{ km/h}$ (czyli ponad $44\text{ m}$ w każdą sekundę!). Na stoliku przed Tobą stoi kubek z gorącą kawą. Powierzchnia płynu jest idealnie płaska, nic się nie rozlewa, a kiedy sięgasz po kubek, stoi dokładnie tam, gdzie stał przed chwilą.

Zadaj sobie proste, lecz głębokie pytanie: **czy ta kawa się porusza, czy jest w spoczynku?**

Z Twojej perspektywy – względem stolika i wagonu – kawa jest w **całkowitym spoczynku** ($v = 0$). Ale dla osoby stojącej na peronie, którą właśnie mijacie, ten sam kubek z kawą śmiga obok niej z prędkością $160\text{ km/h}$! Kto z Was ma rację? **Obie strony mają rację!**

W przyrodzie nie istnieje „absolutny spoczynek”. Nawet gdy siedzisz nieruchomo w pokoju, Ziemia obraca Cię wokół własnej osi i jednocześnie pędzi wokół Słońca z szybkością około $30\text{ km/s}$ ($108\,000\text{ km/h}$). Dlatego w fizyce każde zdanie o ruchu musi wskazywać (jawnie lub domyślnie) **układ odniesienia** (ang. *frame of reference*) – czyli ciało, względem którego mierzymy położenie i czas. Tę cechę natury nazywamy **względnością ruchu**.

## Czym jest ruch jednostajny prostoliniowy?

Gdy już wybierzemy układ odniesienia (na przykład tory kolejowe lub ziemię), możemy opisać najprostszy możliwy rodzaj ruchu – **ruch jednostajny prostoliniowy** (ang. *uniform rectilinear motion*). Rozłóżmy tę nazwę na dwa konkretne warunki:

- **Prostoliniowy** (*rectilinear*) – tor ruchu jest linią prostą; ciało nie zakręca i nie zawraca.
- **Jednostajny** (*uniform*) – w każdych jednakowych odstępach czasu (np. w każdej kolejnej sekundzie) ciało pokonuje dokładnie takie same odcinki drogi.

Połączenie obu warunków oznacza jedno krótkie zdanie w języku wektorów: **wektor prędkości jest stały** ($\vec{v} = \text{const}$) – nie zmienia się ani jego wartość, ani kierunek, ani zwrot.

Spójrz na wielkości występujące w opisie tego ruchu i ich językowe korzenie:

- **prędkość** – ang. *velocity*, symbol $v$ (lub wektorowo $\vec{v}$), jednostka $\text{m/s}$,
- **droga** – ang. *distance*, symbol $s$ pochodzi od łacińskiego *spatium* (przestrzeń, odcinek drogi), jednostka $\text{m}$,
- **czas** – ang. *time*, symbol $t$, jednostka $\text{s}$.

```callout
kind: definicja
title: Prędkość i droga w ruchu jednostajnym prostoliniowym
text: |
  W ruchu jednostajnym prostoliniowym iloraz przebytej drogi $s$ i czasu jej trwania $t$ jest stały i równy wartości prędkości $v$:

  $$
  v = \frac{s}{t}
  $$

  Po przekształceniu otrzymujemy wzory na drogę i czas: $s = v \cdot t$ oraz $t = \frac{s}{v}$.

  Fizyczny sens prędkości $v = 8\text{ m/s}$ brzmi: **w każdą pojedynczą sekundę ciało pokonuje dokładnie $8$ metrów**.
```

Jeśli ciało zaczyna ruch na osi liczbowej $x$ w początkowym położeniu $x_0$ (ang. *initial position*), to jego położenie (ang. *position*) po czasie $t$ wynosi po prostu:

$$
x(t) = x_0 + v_x \cdot t
$$

Symbol $v_x$ oznacza tu współrzędną prędkości (ang. *velocity component*) wzdłuż osi $x$ – ma znak $+$ przy ruchu zgodnie ze zwrotem osi, a znak $-$ przy ruchu w stronę przeciwną. To wzór znany z matematyki jako funkcja liniowa – i zaraz zobaczymy, jak pięknie przekłada się on na wykresy.

## Głębokie „dlaczego?”: jak pole na wykresie może być drogą?

Na pierwszy rzut oka twierdzenie „droga jest równa polu figury pod wykresem $v(t)$” brzmi niemal absurdalnie. Przecież w geometrii pole mierzy się w centymetrach albo metrach kwadratowych ($\text{m}^2$), a droga to długość w metrach ($\text{m}$)! Skąd więc ta równość?

Cała tajemnica znika, kiedy spojrzysz na **jednostki na osiach wykresu**:

- Oś pionowa nie jest wyrażona w centymetrach, tylko w metrach na sekundę ($\frac{\text{m}}{\text{s}}$).
- Oś pozioma nie jest wyrażona w centymetrach, tylko w sekundach ($\text{s}$).

Kiedy obliczasz „pole prostokąta” pod poziomą linią $v = \text{const}$, mnożysz jego „wysokość” ($v$) przez „szerokość” ($t$):

$$
\text{Pole} = v \cdot t
$$

Sprawdźmy teraz iloczyn jednostek obu osi:

$$
\frac{\text{m}}{\text{s}} \cdot \text{s} = \text{m}
$$

Sekundy w mianowniku i liczniku **skracają się**, zostawiając czyste metry!

Jest jednak jeszcze głębszy, genialny obraz „na chłopski rozum”, który stanowi pomost aż do matematyki wyższej (rachunku całkowego). Wyobraź sobie skuter jadący ze stałą prędkością $v = 5\text{ m/s}$ przez $6\text{ s}$. Pokrój prostokąt pod wykresem $v(t)$ na wąskie, pionowe paski o szerokości dokładnie $1\text{ s}$ każdy:

```scene
model: fizyka/ruch-wykresy
title: 'Skuter: sekunda po sekundzie'
caption: 'Skuter jedzie ze stałą prędkością i co sekundę zostawia ślad. Pod drogą rysują się wykresy $s(t)$ i $v(t)$; kropki na wykresach to te same chwile co ślady. Pojazd jest narysowany umownie, a pasków pod wykresem $v(t)$ scena nie zamalowuje – wyobraź je sobie między kropkami. Przycisk w scenie uruchamia i zatrzymuje przejazd.'
height: 470
params: { ruch: jednostajny, v: 5, czas: 6, n1: skuter, smax: 30, vmax: 5, odstepy: true, rachunek: s }
controls:
  - { id: v, label: Prędkość, type: slider, min: 1, max: 5, step: 0.5, value: 5, unit: m/s }
  - { id: odstepy, label: Droga w każdej sekundzie, type: toggle, value: true }
  - id: przyrost
    label: Schodki na wykresie s(t)
    type: choice
    value: brak
    options: [{ value: brak, label: ukryte }, { value: s, label: 'co sekundę +…' }]
steps:
  - title: Pierwsza sekunda
    text: 'Skuter jedzie $5\ \text{m/s}$. Po pierwszej sekundzie zostawia ślad $5\ \text{m}$ od startu. Na wykresie $v(t)$ powstał pierwszy pasek: wysokość $5\ \text{m/s}$, szerokość $1\ \text{s}$, czyli $5\ \text{m}$ drogi.'
    state: { v: 5, czas: 6, do: 1, odstepy: true, przyrost: brak, rachunek: s, graj: true }
  - title: Trzy sekundy – trzy paski
    text: 'Każda następna sekunda dokłada taki sam pasek i taki sam odcinek drogi. Po $3\ \text{s}$: $3 \cdot 5\ \text{m} = 15\ \text{m}$ – tyle pokazuje licznik drogi.'
    state: { v: 5, czas: 6, do: 3, odstepy: true, przyrost: brak, rachunek: s, graj: true }
  - title: Cały prostokąt
    text: 'Po $6\ \text{s}$ pod poziomą linią $v(t)$ leży prostokąt o wysokości $5\ \text{m/s}$ i szerokości $6\ \text{s}$. Jego pole: $5\ \text{m/s} \cdot 6\ \text{s} = 30\ \text{m}$ – dokładnie tyle, ile skuter przejechał.'
    state: { v: 5, czas: 6, do: 0, odstepy: true, przyrost: brak, rachunek: s, graj: true }
  - title: Ta sama historia na wykresie s(t)
    text: 'Na wykresie $s(t)$ każda sekunda to jeden schodek w górę o $5\ \text{m}$. Równe schodki układają się w linię prostą o nachyleniu $30\ \text{m} : 6\ \text{s} = 5\ \text{m/s}$.'
    state: { v: 5, czas: 6, do: 0, odstepy: true, przyrost: s, rachunek: s, graj: true }
  - title: Dwa razy wolniej
    text: 'Przy $2{,}5\ \text{m/s}$ linia $v(t)$ leży w połowie wysokości, więc prostokąt ma połowę pola: $2{,}5\ \text{m/s} \cdot 6\ \text{s} = 15\ \text{m}$. Ślady leżą gęściej, a schodki na wykresie $s(t)$ są dwa razy niższe.'
    state: { v: 2.5, czas: 6, do: 0, odstepy: true, przyrost: s, rachunek: s, graj: true }
  - title: Twoja kolej
    text: 'Suwak stoi na $4\ \text{m/s}$. Najpierw policz pole prostokąta dla $6\ \text{s}$ jazdy, a potem uruchom przejazd i porównaj wynik z licznikiem drogi.'
    state: { v: 4, czas: 6, do: 0, odstepy: false, przyrost: brak, rachunek: brak, graj: false }
parts:
  - id: pojazd
    name: Skuter
    text: 'Jedzie po prostej ze stałą prędkością. Napis nad drogą podaje ją w $\text{m/s}$ i w $\text{km/h}$.'
  - id: slady
    name: Ślady co sekundę
    text: 'W ruchu jednostajnym odstępy między śladami są równe: w każdej sekundzie skuter pokonuje taki sam odcinek.'
  - id: wykres-s
    name: Wykres s(t)
    text: 'Droga od czasu. Linia prosta – im większa prędkość, tym większe nachylenie.'
  - id: wykres-v
    name: Wykres v(t)
    text: 'Prędkość od czasu: pozioma linia. Pole prostokąta między tą linią a osią czasu jest równe przebytej drodze.'
  - id: rachunek
    name: Rachunek drogi
    text: 'Dla ostatniego śladu: $s = v \cdot t$.'
```

```text
  Wykres v(t)                              Wykres s(t)
  v [m/s]                                  s [m]
   6 |                                      30 |                    * (6 s, 30 m)
   5 +---+---+---+---+---+---+              25 |                 *
     |5m |5m |5m |5m |5m |5m |              20 |              *
     |   |   |   |   |   |   |              15 |           *
     |   |   |   |   |   |   |              10 |        *
   0 +---+---+---+---+---+---+--> t [s]      5 |     *
     0   1   2   3   4   5   6               0 +--+--+--+--+--+--+--> t [s]
     |<----- 6 paskow po 5 m ----->|           0  1  2  3  4  5  6
     Pole = 5 m/s * 6 s = 30 m                 Nachylenie = 30 m / 6 s = 5 m/s
```

Spójrz na każdy pojedynczy pasek po lewej stronie: ma wysokość $5\text{ m/s}$ i szerokość $1\text{ s}$, więc reprezentuje dokładnie **$5\text{ m}$ drogi** pokonanej w tej jednej sekundzie. W drugiej sekundzie skuter dokłada kolejny pasek $5\text{ m}$ (razem $10\text{ m}$), w trzeciej – następny ($15\text{ m}$), aż po $6\text{ s}$ suma wszystkich sześciu pasków daje $6 \cdot 5\text{ m} = 30\text{ m}$, czyli dokładnie pole całego prostokąta!

To rozumowanie jest tak potężne, że działa nawet wtedy, gdy prędkość się zmienia (na przykład rośnie albo maleje) – w kolejnej lekcji pokroimy na paski trójkąt i trapez!

```callout
kind: uwaga
title: Najczęstsza pułapka przy czytaniu wykresów!
text: |
  Zawsze najpierw patrz na **podpis osi pionowej**! Pozioma linia nad osią czasu oznacza dwie zupełnie różne rzeczy:

  - na wykresie **$s(t)$** linia pozioma znaczy, że droga się nie zmienia – ciało **stoi w miejscu** ($v = 0$),
  - na wykresie **$v(t)$** linia pozioma (na wysokości $v > 0$) znaczy, że prędkość jest stała – ciało **jedzie ruchem jednostajnym**.

  A na wykresie $s(t)$ im bardziej stroma jest linia prosta (większe nachylenie, ang. *slope*), tym większa jest prędkość ciała.
```

## Jak badamy ruch jednostajny w pracowni i w codziennym życiu?

W naturze idealnie stałą prędkość trzeba umieć wywołać i zmierzyć, bo zazwyczaj tarcie spowalnia poruszające się przedmioty. Zobacz trzy sprawdzone sposoby badania ruchu jednostajnego:

```steps
title: Trzy laboratoria badania ruchu jednostajnego
steps:
  - icon: 🫧
    title: Pęcherzyk powietrza w rurce z cieczą
    text: 'Klasyczne doświadczenie w szkolnej pracowni. Przezroczysta rurka wypełniona wodą lub gliceryną ma w środku jeden pęcherzyk powietrza i znaczniki co $10\text{ cm}$. Po lekkim pochyleniu rurki składowa siły wyporu wzdłuż rurki szybko równoważy się z oporem cieczy i pęcherzyk płynie ze stałą prędkością. Mierzysz stoperem czasy mijania kolejnych kresek i sprawdzasz, czy wykres $s(t)$ tworzy linię prostą.'
  - icon: 🛒
    title: Wózek na torze i analiza wideo
    text: 'Wózek puszczony na torze powietrznym (gdzie poduszka powietrza niemal likwiduje tarcie) albo na lekko nachylonej szynie (tak dobranej, by nieznaczna składowa ciężaru równoważyła opory toczenia) porusza się bez zwalniania. Czas przejazdu rejestrują bramki fotoelektryczne albo zwykły smartfon nagrywający wideo (np. $30$ lub $60$ klatek na sekundę) na tle przymiaru linijkowego.'
  - icon: 📱
    title: Krokomierz, zegarek sportowy i GPS
    text: 'Podczas marszu, biegu czy jazdy na rowerze aplikacja sportowa zapisuje Twoje położenie co sekundę i rysuje profil szybkości. Na płaskim, równym odcinku drogi wykres $v(t)$ układa się niemal poziomo, a aplikacja liczy dystans dokładnie jak fizyk – sumując małe odcinki $v \cdot \Delta t$!'
done: Wiem, jak zbadać ruch jednostajny doświadczalnie
```

Spójrz na przykładowe, realistyczne wyniki pomiaru ruchu pęcherzyka powietrza w pochylonej rurce z wodą:

| Przebyta droga $s\text{ [cm]}$ | $0$ | $10$ | $20$ | $30$ | $40$ | $50$ |
| --- | --- | --- | --- | --- | --- | --- |
| Zmierzony czas $t\text{ [s]}$ | $0{,}0$ | $1{,}6$ | $3{,}1$ | $4{,}8$ | $6{,}4$ | $8{,}0$ |
| Iloraz $v = \frac{s}{t}\text{ [cm/s]}$ | – | $6{,}25$ | $6{,}45$ | $6{,}25$ | $6{,}25$ | $6{,}25$ |

Zauważ ważną cechę prawdziwych danych laboratoryjnych: przy $20\text{ cm}$ stoper zatrzymał się ułamek sekundy wcześniej ($3{,}1\text{ s}$ zamiast idealnego $3{,}2\text{ s}$), więc wynik wyszedł $6{,}45\text{ cm/s}$ zamiast $6{,}25\text{ cm/s}$. Taki drobny rozrzut wynika z ludzkiego czasu reakcji – mimo niego widać wyraźnie, że prędkość pęcherzyka jest stała i wynosi około $6{,}3\text{ cm/s}$ ($0{,}063\text{ m/s}$).

## Przykład rozwiązany krok po kroku

**Problem:** Pociąg podmiejski na prostym odcinku toru jedzie przez pierwsze $30\text{ s}$ ze stałą prędkością $v_1 = 20\text{ m/s}$. Następnie wjeżdża w strefę ograniczenia prędkości i przez kolejne $20\text{ s}$ porusza się ze stałą prędkością $v_2 = 15\text{ m/s}$. Oblicz całkowitą drogę pociągu metodą pola pod wykresem $v(t)$ oraz jego prędkość średnią na całym odcinku.

Zanim policzysz, obejrzyj ten przejazd w miniaturze: prędkości są te same, a czasy dziesięć razy krótsze.

```scene
model: fizyka/ruch-wykresy
title: 'Dwa etapy, jedna prędkość średnia'
caption: 'Miniatura przejazdu z przykładu: $3\ \text{s}$ z prędkością $20\ \text{m/s}$ i $2\ \text{s}$ z prędkością $15\ \text{m/s}$ (w przykładzie czasy są dziesięć razy dłuższe). Pojazd jest narysowany umownie. Przycisk w scenie uruchamia i zatrzymuje przejazd.'
height: 470
params: { ruch: etapy, etapy: [[3, 20], [2, 15]], n1: pociąg, rachunek: brak }
controls:
  - id: rachunek
    label: Rachunek
    type: choice
    value: brak
    options: [{ value: brak, label: ukryty }, { value: sr, label: prędkość średnia }]
steps:
  - title: Pierwszy prostokąt
    text: 'Przez $3\ \text{s}$ pociąg jedzie $20\ \text{m/s}$. Pod linią $v(t)$ powstaje prostokąt $20\ \text{m/s} \cdot 3\ \text{s} = 60\ \text{m}$.'
    state: { etapy: [[3, 20], [2, 15]], do: 3, rachunek: brak, graj: true }
  - title: Drugi, niższy prostokąt
    text: 'W strefie ograniczenia linia $v(t)$ opada na $15\ \text{m/s}$. Drugi prostokąt: $15\ \text{m/s} \cdot 2\ \text{s} = 30\ \text{m}$. Ślady leżą gęściej, a linia $s(t)$ załamuje się i rośnie łagodniej. Razem $60\ \text{m} + 30\ \text{m} = 90\ \text{m}$.'
    state: { etapy: [[3, 20], [2, 15]], do: 0, rachunek: brak, graj: true }
  - title: Cała droga przez cały czas
    text: 'Prędkość średnia: $90\ \text{m} : 5\ \text{s} = 18\ \text{m/s}$. Przerywana prosta na wykresie $s(t)$ łączy start z metą – jej nachylenie to prędkość średnia. Na wykresie $v(t)$ przerywana linia leży bliżej $20$ niż $15$.'
    state: { etapy: [[3, 20], [2, 15]], do: 0, rachunek: sr, graj: true }
  - title: Dlaczego nie 17,5?
    text: 'Z większą prędkością pociąg jechał dłużej ($3\ \text{s}$ wobec $2\ \text{s}$), więc to ona waży więcej. W przykładzie czasy wynoszą $30\ \text{s}$ i $20\ \text{s}$ – proporcja jest ta sama, więc prędkość średnia też wyjdzie $18\ \text{m/s}$, a droga będzie dziesięć razy dłuższa.'
    state: { etapy: [[3, 20], [2, 15]], do: 0, rachunek: sr, graj: true }
parts:
  - id: pojazd
    name: Pociąg
    text: 'Jedzie po prostej w dwóch etapach. Napis nad drogą podaje jego bieżącą prędkość.'
  - id: slady
    name: Ślady co sekundę
    text: 'W pierwszym etapie co $20\ \text{m}$, w drugim co $15\ \text{m}$.'
  - id: wykres-s
    name: Wykres s(t)
    text: 'Dwa odcinki proste: stromy i łagodniejszy. Załamanie wypada w chwili zmiany prędkości.'
  - id: wykres-v
    name: Wykres v(t)
    text: 'Dwa poziome odcinki. Pola obu prostokątów pod nimi dają razem całą drogę.'
  - id: rachunek
    name: Prędkość średnia
    text: 'Cała droga podzielona przez cały czas – nie średnia arytmetyczna prędkości.'
```

```derivation
title: 'Przykład: Pociąg podmiejski w strefie ograniczenia prędkości'
intro: 'Pociąg jedzie przez $t_1 = 30\text{ s}$ ze stałą prędkością $v_1 = 20\text{ m/s}$, a następnie przez $t_2 = 20\text{ s}$ ze stałą prędkością $v_2 = 15\text{ m/s}$. Obliczmy całkowitą drogę pociągu metodą pola pod wykresem $v(t)$ oraz jego prędkość średnią $v_{\text{śr}}$.'
steps:
  - label: 'Krok 1 – Pole pierwszego prostokąta na wykresie $v(t)$'
    text: 'Wykres $v(t)$ tworzą dwa przylegające prostokąty (wyższy o szerokości $30\text{ s}$ i niższy o szerokości $20\text{ s}$). Liczymy najpierw drogę $s_1$:'
    eq: 's_1 = v_1 \cdot t_1'
    op: 'Podstawiamy $v_1 = 20\text{ m/s}$ oraz $t_1 = 30\text{ s}$'
    why: 'W ruchu jednostajnym droga $s$ (od łac. *spatium*, $\text{m}$) równa się iloczynowi prędkości $v$ (*velocity*, $\text{m/s}$) i czasu $t$ (*time*, $\text{s}$).'
  - eq: 's_1 = 20\ \frac{\text{m}}{\text{s}} \cdot 30\text{ s}'
    op: 'Wykonujemy mnożenie'
    why: 'Sekundy skracają się i otrzymujemy długość pierwszego etapu w metrach.'
  - eq: 's_1 = 600\text{ m}'
    op: 'Obliczamy pole drugiego prostokąta dla strefy ograniczenia prędkości'
    why: 'W drugim etapie prędkość spada do $v_2 = 15\text{ m/s}$ na czas $t_2 = 20\text{ s}$.'
  - label: 'Krok 2 – Pole drugiego prostokąta na wykresie $v(t)$'
    eq: 's_2 = v_2 \cdot t_2'
    op: 'Podstawiamy $v_2 = 15\text{ m/s}$ oraz $t_2 = 20\text{ s}$'
    why: 'Wyznaczamy odległość pokonaną w drugim odcinku ruchu.'
  - eq: 's_2 = 15\ \frac{\text{m}}{\text{s}} \cdot 20\text{ s}'
    op: 'Wykonujemy mnożenie'
    why: 'Otrzymujemy drogę $s_2$ w metrach.'
  - eq: 's_2 = 300\text{ m}'
    op: 'Sumujemy oba pola, aby otrzymać całkowitą drogę $s$'
    why: 'Łączna droga na wykresie $v(t)$ to suma pól wszystkich etapów.'
  - label: 'Krok 3 – Całkowita droga i całkowity czas'
    eq: 's = s_1 + s_2'
    op: 'Podstawiamy $s_1 = 600\text{ m}$ oraz $s_2 = 300\text{ m}$'
    why: 'Dodajemy długości obu odcinków toru.'
  - eq: 's = 600\text{ m} + 300\text{ m}'
    op: 'Obliczamy sumę i wyznaczamy całkowity czas $t = t_1 + t_2$'
    why: 'Aby policzyć szybkość średnią (*average speed*), potrzebujemy zarówno całkowitej drogi $s$, jak i całkowitego czasu trwania podróży.'
  - eq: 's = 900\text{ m}'
    note: 'Całkowity czas ruchu wynosi $t = 30\text{ s} + 20\text{ s}$, czyli $50\text{ s}$.'
    op: 'Dzielimy całkowitą drogę przez całkowity czas ($v_{\text{śr}} = \frac{s}{t}$)'
    why: 'Prędkość średnia (w ruchu prostoliniowym w jedną stronę równa szybkości średniej) to zawsze iloraz całej drogi i całego czasu – nie wolno bezmyślnie uśredniać prędkości arytmetycznie!'
  - label: 'Krok 4 – Prędkość średnia na całym odcinku'
    eq: 'v_{\text{śr}} = \frac{s}{t}'
    op: 'Podstawiamy $s = 900\text{ m}$ oraz $t = 50\text{ s}$'
    why: 'Wyznaczamy średnią prędkość podróży w $\text{m/s}$.'
  - eq: 'v_{\text{śr}} = \frac{900\text{ m}}{50\text{ s}}'
    op: 'Wykonujemy dzielenie'
    why: 'Skracamy zera i dzielimy $90$ przez $5$.'
  - eq: 'v_{\text{śr}} = 18\ \frac{\text{m}}{\text{s}}'
result: 'Całkowita droga wynosi **$900\text{ m}$**, a prędkość średnia **$18\text{ m/s}$** – czyli **nie** średnia arytmetyczna $17{,}5\text{ m/s}$, ponieważ pociąg jechał dłużej z większą prędkością ($30\text{ s}$ wobec $20\text{ s}$)!'
```

## Zadania do samodzielnego sprawdzenia

```reveal
title: 'Zadanie 1: Droga rowerzystki z trzech etapów na wykresie v(t)'
prompt: 'Rowerzystka jedzie ścieżką prostoliniową: od $t = 0\text{ s}$ do $t = 10\text{ s}$ ze stałą prędkością $6\text{ m/s}$, od $10\text{ s}$ do $15\text{ s}$ stoi na czerwonym świetle ($v = 0\text{ m/s}$), a od $15\text{ s}$ do $25\text{ s}$ jedzie ze stałą prędkością $8\text{ m/s}$. Oblicz całkowitą przebytą drogę (jako pole pod wykresem) oraz prędkość średnią na całym $25$-sekundowym odcinku.'
hint: 'Policz pole każdego z trzech przedziałów czasu oddzielnie (dla postoju pole wynosi zero). Pamiętaj, że do całkowitego czasu wlicza się również $5\text{ s}$ postoju na światłach!'
steps:
  - label: 'Krok 1 – Droga w etapie 1 ($t_1 = 10\text{ s}$)'
    eq: 's_1 = 6\text{ m/s} \cdot 10\text{ s}'
    op: 'Obliczamy pole pierwszego prostokąta pod wykresem $v(t)$'
    why: 'W ruchu ze stałą prędkością $v_1$ (*velocity*) droga $s_1$ (*spatium*) to iloczyn prędkości i czasu trwania etapu.'
  - eq: 's_1 = 60\text{ m}'
    op: 'Sprawdzamy drogę podczas $5$-sekundowego postoju na światłach'
    why: 'W przedziale od $10\text{ s}$ do $15\text{ s}$ prędkość wynosi zero, więc wykres leży na osi czasu i pole wynosi $0$.'
  - label: 'Krok 2 – Droga w etapie 2 (postój $t_2 = 5\text{ s}$)'
    eq: 's_2 = 0\text{ m/s} \cdot 5\text{ s}'
    op: 'Zapisujemy wynik etapu 2 i wyznaczamy czas etapu 3 ($25\text{ s} - 15\text{ s} = 10\text{ s}$)'
    why: 'W trzecim przedziale (od $15\text{ s}$ do $25\text{ s}$) szerokość prostokąta to $10\text{ s}$, a wysokość wynosi $8\text{ m/s}$.'
  - eq: 's_2 = 0\text{ m}'
    op: 'Obliczamy drogę w etapie 3'
    why: 'Mnożymy prędkość $8\text{ m/s}$ przez czas trwania trzeciego etapu ($10\text{ s}$).'
  - label: 'Krok 3 – Droga w etapie 3 ($t_3 = 10\text{ s}$)'
    eq: 's_3 = 8\text{ m/s} \cdot 10\text{ s}'
    op: 'Wykonujemy mnożenie'
    why: 'Otrzymujemy długość ostatniego odcinka trasy.'
  - eq: 's_3 = 80\text{ m}'
    op: 'Sumujemy drogi ze wszystkich trzech etapów'
    why: 'Całkowita droga to suma pól prostokątów pod całym wykresem $v(t)$.'
  - label: 'Krok 4 – Całkowita droga i prędkość średnia'
    eq: 's = 60\text{ m} + 0\text{ m} + 80\text{ m}'
    op: 'Dodajemy odcinki drogi'
    why: 'Uzyskujemy łączną drogę przebytą w ciągu $25\text{ s}$.'
  - eq: 's = 140\text{ m}'
    op: 'Dzielimy całkowitą drogę przez całkowity czas $t_{\text{całk}} = 25\text{ s}$'
    why: 'Kluczowa zasada: do całkowitego czasu w definicji prędkości średniej ($v_{\text{śr}} = \frac{s}{t_{\text{całk}}}$) **wliczamy** także $5\text{ s}$ postoju na światłach!'
  - eq: 'v_{\text{śr}} = \frac{140\text{ m}}{25\text{ s}}'
    op: 'Wykonujemy dzielenie'
    why: 'Otrzymujemy prędkość średnią na całym odcinku w $\text{m/s}$.'
  - eq: 'v_{\text{śr}} = 5{,}6\text{ m/s}'
result: 'Rowerzystka przebyła łącznie **$140\text{ m}$**, a jej prędkość średnia (z uwzględnieniem postoju) wyniosła **$5{,}6\text{ m/s}$**.'
```

```reveal
title: 'Zadanie 2: Względność ruchu na dwóch torach'
prompt: 'Po sąsiednich, równoległych torach jadą pociąg ekspresowy ($108\text{ km/h}$) oraz pociąg towarowy ($72\text{ km/h}$) o długości $400\text{ m}$. Oblicz wartość prędkości względnej ekspresu względem towarowego oraz czas, przez jaki pasażerka przy oknie ekspresu mija cały pociąg towarowy, gdy oba pociągi jadą: a) w tę samą stronę, b) naprzeciw siebie.'
hint: 'Zamień najpierw obie prędkości na $\text{m/s}$ (podziel przez $3{,}6$). Gdy pociągi jadą w tę samą stronę, prędkości się odejmują; gdy jadą naprzeciw siebie – dodają.'
steps:
  - label: 'Krok 1 – Przeliczenie prędkości na jednostki SI'
    text: 'Dzielimy obie prędkości w $\text{km/h}$ przez $3{,}6$, aby uzgodnić jednostki z długością pociągu ($400\text{ m}$):'
    eq: 'v_1 = \frac{108}{3{,}6}\text{ m/s} = 30\text{ m/s}'
    op: 'Przeliczamy również prędkość pociągu towarowego ($72\text{ km/h}$)'
    why: 'Ponieważ $1\text{ m/s} = 3{,}6\text{ km/h}$, podział przez $3{,}6$ zamienia obie prędkości na metry na sekundę.'
  - eq: 'v_2 = \frac{72}{3{,}6}\text{ m/s} = 20\text{ m/s}'
    op: 'Wyznaczamy prędkość względną dla przypadku (a) – jazda w tę samą stronę'
    why: 'Gdy oba pociągi jadą w tym samym kierunku, z punktu widzenia pociągu towarowego ekspres wyprzedza go z różnicą prędkości $v_{\text{wzgl}} = v_1 - v_2$.'
  - label: 'a) Pociągi jadą w tę samą stronę'
    eq: 'v_{\text{wzgl}} = 30\text{ m/s} - 20\text{ m/s}'
    op: 'Obliczamy różnicę prędkości'
    why: 'Wyznaczamy względną szybkość mijania wagonów pociągu towarowego.'
  - eq: 'v_{\text{wzgl}} = 10\text{ m/s}'
    note: 'Odpowiada to $36\text{ km/h}$.'
    op: 'Obliczamy czas mijania $400\text{ m}$ ze wzoru $t_a = \frac{s}{v_{\text{wzgl}}}$'
    why: 'W układzie odniesienia pociągu towarowego pasażerka musi pokonać dokładnie jego długość $s = 400\text{ m}$ z prędkością względną $10\text{ m/s}$.'
  - eq: 't_a = \frac{400\text{ m}}{10\text{ m/s}}'
    op: 'Wykonujemy dzielenie'
    why: 'Metry skracają się i zostaje czas w sekundach.'
  - eq: 't_a = 40\text{ s}'
    op: 'Wyznaczamy prędkość względną dla przypadku (b) – jazda naprzeciw siebie'
    why: 'Gdy pociągi jadą w przeciwne strony, zbliżają się do siebie z sumą obu prędkości ($v_{\text{wzgl}} = v_1 + v_2$).'
  - label: 'b) Pociągi jadą naprzeciw siebie'
    eq: 'v_{\text{wzgl}} = 30\text{ m/s} + 20\text{ m/s}'
    op: 'Obliczamy sumę prędkości'
    why: 'Prędkość względna rośnie aż pięciokrotnie względem poprzedniego przypadku.'
  - eq: 'v_{\text{wzgl}} = 50\text{ m/s}'
    note: 'Odpowiada to aż $180\text{ km/h}$!'
    op: 'Obliczamy czas mijania pociągu towarowego ($t_b = \frac{s}{v_{\text{wzgl}}}$)'
    why: 'Ten sam odcinek $400\text{ m}$ mija teraz z pięciokrotnie większą szybkością względną.'
  - eq: 't_b = \frac{400\text{ m}}{50\text{ m/s}}'
    op: 'Wykonujemy dzielenie'
    why: 'Otrzymujemy czas mijania w sekundach.'
  - eq: 't_b = 8\text{ s}'
result: 'a) Przy jeździe w tę samą stronę prędkość względna wynosi **$10\text{ m/s}$** ($36\text{ km/h}$), a mijanie trwa **$40\text{ s}$**. b) Przy jeździe naprzeciw siebie prędkość względna to **$50\text{ m/s}$** ($180\text{ km/h}$), a mijanie trwa zaledwie **$8\text{ s}$**!'
```

## Fiszki: język i intuicje ruchu jednostajnego

```flashcards
title: Powtórz pojęcia po polsku i po angielsku
cards:
  - { front: 'Ruch jednostajny prostoliniowy', back: 'ang. uniform rectilinear motion – ruch po prostej ze stałym wektorem prędkości ($\vec{v} = \text{const}$)' }
  - { front: 'Układ odniesienia', back: 'ang. frame of reference – wybrane ciało (z zegarem i osiami), względem którego opisujemy ruch' }
  - { front: 'Symbol drogi $s$', back: 'ang. distance; litera $s$ pochodzi od łacińskiego słowa spatium (odległość, przestrzeń)' }
  - { front: 'Pole pod wykresem $v(t)$', back: 'Jest liczbowo równe przebytej drodze, ponieważ mnożenie jednostek $\frac{\text{m}}{\text{s}} \cdot \text{s}$ daje metry ($\text{m}$)' }
  - { front: 'Nachylenie (ang. slope) wykresu $s(t)$', back: 'Im bardziej stroma prosta na wykresie $s(t)$, tym większa stała prędkość ciała' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Dlaczego pole prostokąta pod wykresem $v(t)$ w ruchu jednostajnym jest równe przebytej drodze, a nie powierzchni w metrach kwadratowych?'
    options:
      - text: 'Bo „wysokość” prostokąta ma jednostkę $\text{m/s}$, a „szerokość” jednostkę $\text{s}$, więc po pomnożeniu sekundy się skracają i zostają metry.'
        correct: true
      - text: 'Bo na każdym wykresie fizycznym pole zawsze ma jednostkę metrów.'
        feedback: 'Nie na każdym! Jednostka pola pod wykresem zależy zawsze od iloczynu jednostek obu osi – na przykład pod wykresem siły od drogi daje dżule (pracę).'
      - text: 'To tylko umowna reguła bez związku z jednostkami na osiach.'
        feedback: 'W fizyce analiza jednostek zawsze potwierdza sens wzoru: $\frac{\text{m}}{\text{s}} \cdot \text{s} = \text{m}$ daje dokładnie jednostkę drogi.'
    explanation: 'Każdy pasek o szerokości $1\text{ s}$ pod wykresem $v(t)$ odpowiada drodze przebytej w ciągu tej jednej sekundy, a iloczyn jednostek $\frac{\text{m}}{\text{s}} \cdot \text{s} = \text{m}$.'
  - question: 'Pasażer siedzi w autobusie jadącym prostą ulicą ze stałą prędkością $50\text{ km/h}$ i trzyma na kolanach plecak. Które zdanie jest poprawne?'
    options:
      - text: 'Plecak jest w spoczynku względem autobusu, ale porusza się z prędkością $50\text{ km/h}$ względem przystanku na chodniku.'
        correct: true
      - text: 'Plecak na pewno się porusza, niezależnie od wybranego układu odniesienia.'
        feedback: 'Stan spoczynku lub ruchu zależy od układu odniesienia – względem fotela i pasażera plecak w ogóle nie zmienia położenia.'
      - text: 'Plecak stoi w miejscu względem Ziemi, bo pasażer trzyma go nieruchomo.'
        feedback: 'Pasażer wraz z autobusem przemieszcza się względem Ziemi, więc plecak również jedzie $50\text{ km/h}$ względem ulicy.'
    explanation: 'Ruch jest względny: to samo ciało może jednocześnie spoczywać względem jednego układu odniesienia (autobusu) i poruszać się względem innego (chodnika).'
  - question: 'Na wykresie $v(t)$ od chwili $t_1 = 5\text{ s}$ do chwili $t_2 = 20\text{ s}$ widnieje poziomy odcinek na wysokości $v = 12\text{ m/s}$. Jaką drogę przebyło ciało dokładnie w tym przedziale czasu?'
    options:
      - text: '$180\text{ m}$'
        correct: true
      - text: '$240\text{ m}$'
        feedback: 'Uwaga na szerokość prostokąta! Przedział od $5\text{ s}$ do $20\text{ s}$ trwa tylko $15\text{ s}$, a nie $20\text{ s}$.'
      - text: '$0\text{ m}$, bo linia jest pozioma'
        feedback: 'Pozioma linia oznacza spoczynek na wykresie $s(t)$, a nie na wykresie $v(t)$! Tu prędkość cały czas wynosi $12\text{ m/s}$.'
    explanation: |
      Szerokość prostokąta pod wykresem $v(t)$ wynosi:

      $$
      \Delta t = 20\text{ s} - 5\text{ s} = 15\text{ s}
      $$

      Przy wysokości $v = 12\text{ m/s}$ pole prostokąta daje przebytą drogę:

      $$
      s = 12\text{ m/s} \cdot 15\text{ s} = 180\text{ m}
      $$
  - question: 'Na wspólnym wykresie $s(t)$ narysowano dwie półproste wychodzące z punktu $(0, 0)$ dla biegacza A i biegacza B. Linia biegacza A biegnie wyraźnie bardziej stromo w górę niż linia biegacza B. Co z tego wynika?'
    options:
      - text: 'Biegacz A porusza się z większą stałą prędkością niż biegacz B.'
        correct: true
      - text: 'Biegacz A przyspiesza, a biegacz B biegnie ze stałą prędkością.'
        feedback: 'Obie linie są proste, więc obaj biegacze poruszają się ruchem jednostajnym (ze stałą prędkością). Różnią się tylko jej wartością.'
      - text: 'Biegacz B wyprzedza biegacza A, bo jego linia jest dłuższa w prawo.'
        feedback: 'W tym samym czasie $t$ wyżej leży punkt na bardziej stromej linii A, co oznacza większą przebytą drogę.'
    explanation: 'Na wykresie $s(t)$ nachylenie linii prostej jest równe prędkości $v = \frac{s}{t}$ – im bardziej stroma prosta, tym większa prędkość.'
```

## Podsumowanie

- **Ruch jest względny** – bez wskazania **układu odniesienia** (*frame of reference*) nie da się powiedzieć, czy ciało spoczywa, czy się porusza.
- W **ruchu jednostajnym prostoliniowym** (*uniform rectilinear motion*) wektor prędkości jest stały ($\vec{v} = \text{const}$), a drogę i prędkość łączą wzory $v = \frac{s}{t}$ oraz $s = v \cdot t$.
- **Pole pod wykresem $v(t)$** jest równe przebytej drodze, ponieważ mnożenie jednostek $\frac{\text{m}}{\text{s}} \cdot \text{s} = \text{m}$ daje metry, a każdy pasek o szerokości $1\text{ s}$ odpowiada drodze pokonanej w ciągu jednej sekundy.
- Na wykresie $s(t)$ ruch jednostajny to skośna linia prosta (im bardziej stroma, tym większa prędkość), a linia pozioma oznacza spoczynek; na wykresie $v(t)$ pozioma linia nad osią oznacza ruch ze stałą prędkością.
- **Prędkość średnia** to zawsze **całkowita droga podzielona przez całkowity czas** (włącznie z postojami), a nie zwykła średnia arytmetyczna prędkości z poszczególnych etapów.
