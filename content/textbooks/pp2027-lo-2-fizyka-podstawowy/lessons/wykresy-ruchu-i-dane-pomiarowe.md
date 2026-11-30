---
title: "Jak czytać historię ruchu z wykresów x(t), v(t) i a(t)?"
requirements: ["VII.4"]
minutes: 45
status: szkic
goals:
  - zinterpretujesz znak współrzędnych położenia, prędkości i przyspieszenia w ruchu wzdłuż jednej osi,
  - odczytasz przebieg ruchu wieloetapowego ze spójnych wykresów x(t), v(t) i a(t),
  - powiążesz nachylenie wykresu i pole pod wykresem między trzema wykresami kinematycznymi,
  - opracujesz serię wyników pomiarowych ruchu z uwzględnieniem niepewności pomiarowej i linii trendu.
keywords: [wykres x(t), wykres v(t), wykres a(t), nachylenie wykresu, współrzędna prędkości, ruch wieloetapowy, niepewność pomiarowa, linia trendu]
---

## Czarna skrzynka nie pisze opowiadań – rysuje wykresy

Kiedy tramwaj jedzie przez miasto albo gdy podczas biegu nosisz w kieszeni smartfon z włączonym czujnikiem, urządzenie nie zapisuje opowieści w rodzaju: „najpierw start spod świateł, potem hamowanie przed pasami, chwila postoju i zawrócenie po upuszczony bilet”. Zapisuje wyłącznie kolumny liczb i trzy powiązane ze sobą wykresy (indeks $x$ pochodzi od nazwy osi $x$: oznacza położenie, prędkość i przyspieszenie mierzone wzdłuż tej wybranej osi):

- **położenia od czasu** $x(t)$ (ang. *position–time graph*),
- **prędkości od czasu** $v_x(t)$ (ang. *velocity–time graph*),
- **przyspieszenia od czasu** $a_x(t)$ (ang. *acceleration–time graph*).

Na tej lekcji laboratoryjnej nauczysz się czytać te trzy wykresy jak zapis nutowy: jedno spojrzenie wystarczy, żeby bez pudła odtworzyć całą historię ruchu.

## Głębokie „dlaczego?”: co naprawdę znaczy ujemna prędkość?

Wiele osób dziwi się, widząc na wykresie wartość $v_x = -8\text{ m/s}$: „jak prędkość może być mniejsza od zera? Przecież zero to spoczynek – nie da się stać wolniej niż w bezruchu!”.

I to słuszna intuicja wobec **szybkości** (*speed*) – szybkość nigdy nie jest ujemna. Na wykresach ruchu prostoliniowego nie rysujemy jednak samej szybkości, lecz **współrzędną wektora** wzdłuż wybranej osi $x$ (na przykład: zwrot dodatni osi $x$ skierowany w prawo, na wschód):

- **$x > 0$** znaczy: ciało jest na prawo od punktu zerowego; **$x < 0$** – na lewo od punktu zerowego.
- **$v_x > 0$** znaczy: ciało porusza się **zgodnie ze zwrotem osi** (w prawo).
- **$v_x < 0$** nie oznacza żadnej „ujemnej prędkości z kosmosu” – oznacza po prostu **ruch w stronę przeciwną** (zawrócenie, jazdę w lewo, „wstecz” względem osi $x$)!

Zobacz to na wózku, który przez cały czas ma to samo przyspieszenie, a mimo to najpierw hamuje, a potem się rozpędza.

```scene
model: fizyka/wozek-sily
title: 'Jedno przyspieszenie, dwa zachowania'
caption: 'Oś $x$ jest zwrócona w prawo. Rozpędzony wózek ($2\ \text{kg}$) ciągnie w lewo lina stałą siłą $F_2 = 4\ \text{N}$, co daje stałe przyspieszenie o wartości $2\ \text{m/s}^2$ (dlaczego akurat tyle – wyjaśni druga zasada dynamiki w następnym rozdziale). Kamera jedzie z wózkiem: pod kołami przesuwa się tor z kreskami co $1\ \text{m}$. Na wykresie prędkość w lewo leży pod osią czasu. Przycisk w scenie uruchamia i zatrzymuje przebieg.'
height: 470
params: { tryb: wozek, lewa: lina, rozped: true, v0: 8, f1: 0, f2: 4, m: 2, czas: 8, vmax: 8, skala: 8, rachunek: a, poprzedni: false }
controls:
  - { id: v0, label: 'Prędkość początkowa (+ w prawo)', type: slider, min: -8, max: 8, step: 4, value: 8, unit: m/s }
  - { id: f1, label: 'Siła F₁ (w prawo)', type: slider, min: 0, max: 6, step: 2, value: 0, unit: N }
  - { id: f2, label: 'Siła F₂ (w lewo)', type: slider, min: 0, max: 6, step: 2, value: 4, unit: N }
steps:
  - title: Start
    text: 'Wózek jedzie w prawo: $v_x = +8\ \text{m/s}$. Lina ciągnie go w lewo, więc $a_x = -2\ \text{m/s}^2$. Zanim naciśniesz start, przewidź, jak będzie wyglądał wykres $v_x(t)$.'
    state: { v0: 8, f1: 0, f2: 4, czas: 8, graj: false }
  - title: Pierwsze 4 sekundy – hamowanie
    text: 'Co sekundę ubywa $2\ \text{m/s}$: $8$, $6$, $4$, $2$, $0$. Wózek wciąż jedzie w prawo, ale coraz wolniej, i po $4\ \text{s}$ staje $16\ \text{m}$ od startu. Tutaj $v_x > 0$ i $a_x < 0$ – znaki przeciwne.'
    state: { v0: 8, f1: 0, f2: 4, czas: 4, graj: true }
  - title: Ta sama lina działa dalej
    text: 'Lina nie przestała ciągnąć, więc przyspieszenie się nie zmieniło. Linia na wykresie biegnie dalej tą samą prostą – pod oś czasu. Strzałka przy prędkości pokazuje teraz w lewo, a szybkość rośnie: $2$, $4$, $6$, $8\ \text{m/s}$. Tutaj $v_x < 0$ i $a_x < 0$ – znaki zgodne.'
    state: { v0: 8, f1: 0, f2: 4, czas: 8, graj: true }
  - title: Jedna prosta, dwa pola
    text: 'Nachylenie linii $v_x(t)$ jest cały czas takie samo: $-2\ \text{m/s}^2$. Trójkąt nad osią to $+16\ \text{m}$, trójkąt pod osią to $-16\ \text{m}$: wózek wrócił na start (słupek „start” znów jest pod kołami). Przemieszczenie wynosi $0\ \text{m}$, a droga $32\ \text{m}$.'
    state: { v0: 8, f1: 0, f2: 4, czas: 8, graj: true }
  - title: Odwróć znaki
    text: 'Teraz wózek jedzie w lewo ($v_x = -8\ \text{m/s}$), a siła $F_1 = 4\ \text{N}$ działa w prawo ($a_x = +2\ \text{m/s}^2$). Przyspieszenie jest dodatnie, a wózek… hamuje. Po $4\ \text{s}$ zawraca i dopiero wtedy zaczyna się rozpędzać.'
    state: { v0: -8, f1: 4, f2: 0, czas: 8, graj: true }
  - title: Twoja kolej
    text: 'Bez sił przyspieszenie jest równe zeru i linia $v_x(t)$ jest pozioma. Dobierz suwakami prędkość początkową i siłę tak, żeby wózek od pierwszej chwili rozpędzał się w lewo. Jakie znaki mają wtedy $v_x$ i $a_x$?'
    state: { v0: 8, f1: 0, f2: 0, czas: 8, graj: false }
parts:
  - id: wozek
    name: Wózek
    text: 'Ma masę $2\ \text{kg}$. Strzałka przy odczycie prędkości pokazuje, w którą stronę jedzie.'
  - id: sila-ciagu
    name: Siła F₁ (w prawo)
    text: 'Zgodna ze zwrotem osi $x$ – daje dodatnie przyspieszenie $a_x$.'
  - id: sila-oporu
    name: Siła F₂ (w lewo)
    text: 'Przeciwna do zwrotu osi $x$ – daje ujemne przyspieszenie $a_x$, niezależnie od tego, w którą stronę wózek akurat jedzie.'
  - id: sila-wypadkowa
    name: Siła wypadkowa
    text: 'Jej zwrot to zwrot przyspieszenia. Przez cały przebieg pozostaje taka sama.'
  - id: tor
    name: Tor
    text: 'Kreski co $1\ \text{m}$, słupki co $5\ \text{m}$. Po przesuwaniu się toru widać, w którą stronę jedzie wózek.'
  - id: wykres
    name: Wykres prędkości od czasu
    text: 'Nad osią czasu – ruch w prawo, pod osią – ruch w lewo. Nachylenie linii to przyspieszenie $a_x$.'
```

```callout
kind: uwaga
title: Czy ujemne przyspieszenie (aₓ < 0) zawsze oznacza hamowanie? NIE!
text: |
  To jedna z najważniejszych prawd kinematyki! O tym, czy ciało przyspiesza, czy hamuje, decyduje porównanie znaków **$v_x$** oraz **$a_x$**:

  - **Ten sam znak** ($v_x > 0$ i $a_x > 0$ ALBO $v_x < 0$ i $a_x < 0$) $\longrightarrow$ wektory $\vec{v}$ i $\vec{a}$ mają ten sam zwrot, więc ciało **przyspiesza** (rośnie jego szybkość $\lvert v_x \rvert$).
  - **Przeciwne znaki** ($v_x > 0$ i $a_x < 0$ ALBO $v_x < 0$ i $a_x > 0$) $\longrightarrow$ wektory $\vec{v}$ i $\vec{a}$ mają zwroty przeciwne, więc ciało **hamuje** (maleje jego szybkość $\lvert v_x \rvert$).

  Gdy ciało już zawróciło ($v_x < 0$), ujemne przyspieszenie $a_x < 0$ **rozpędza je** w stronę przeciwną!
```

## Laboratorium: jedna podróż na trzech powiązanych wykresach

Przeanalizujmy zapis z czujnika kuriera na hulajnodze, który jedzie prostą aleją (dodatni zwrot osi $x$ wskazuje na wschód). Cała rejestracja trwa $22\text{ s}$ i składa się z **pięciu wyraźnych etapów**:

1. **Etap I ($0\text{ s}$–$4\text{ s}$):** start spod świateł ze stałym przyspieszeniem $a_x = +2\text{ m/s}^2$.
2. **Etap II ($4\text{ s}$–$10\text{ s}$):** równa jazda ze stałą prędkością $v_x = +8\text{ m/s}$ ($a_x = 0$).
3. **Etap III ($10\text{ s}$–$14\text{ s}$):** hamowanie do zera przed przejściem ($a_x = -2\text{ m/s}^2$).
4. **Etap IV ($14\text{ s}$–$18\text{ s}$):** postój i sprawdzanie adresu w telefonie ($v_x = 0$, $a_x = 0$).
5. **Etap V ($18\text{ s}$–$22\text{ s}$):** kurier widzi, że minął właściwą bramę – zawraca i przyspiesza z powrotem na zachód z przyspieszeniem $a_x = -2\text{ m/s}^2$!

Spójrz na tabelę zebranych danych co $2$ sekundy:

| Czas $t\text{ [s]}$ | $0$ | $2$ | $4$ | $6$ | $8$ | $10$ | $12$ | $14$ | $16$ | $18$ | $20$ | $22$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Położenie $x\text{ [m]}$ | $0$ | $4$ | $16$ | $32$ | $48$ | $64$ | $76$ | $80$ | $80$ | $80$ | $76$ | $64$ |
| Prędkość $v_x\text{ [m/s]}$ | $0$ | $+4$ | $+8$ | $+8$ | $+8$ | $+8$ | $+4$ | $0$ | $0$ | $0$ | $-4$ | $-8$ |
| Przyspieszenie $a_x\text{ [m/s}^2\text{]}$ | $+2$ | $+2$ | $+2 / 0$ | $0$ | $0$ | $0 / -2$ | $-2$ | $-2 / 0$ | $0$ | $0 / -2$ | $-2$ | $-2$ |

*(Zapis typu $+2 / 0$ w chwili przejścia oznacza nagłą zmianę przyspieszenia między sąsiednimi etapami naszego uproszczonego modelu).*

Obejrzyj najpierw etapy I–IV po kolei, każdy jako osobny przejazd.

```scene
model: fizyka/ruch-wykresy
title: 'Kurier na hulajnodze: etapy I–IV po kolei'
caption: 'Każdy krok to jeden etap z tabeli. Scena liczy drogę $s$ od początku etapu, więc żeby dostać położenie $x$, dodaj położenie z początku etapu. W etapach I–IV kurier jedzie zgodnie ze zwrotem osi, więc $v$ na wykresie to $v_x$. Skala osi jest we wszystkich krokach ta sama. Pojazd jest narysowany umownie; zawracania (etap V) ta scena nie pokazuje.'
height: 470
params: { ruch: przyspieszony, a: 2, vp: 0, v: 8, vh: 8, czas: 4, n1: kurier, smax: 48, vmax: 8, rachunek: a }
controls:
  - id: przyrost
    label: Schodki „co sekundę”
    type: choice
    value: v
    options: [{ value: brak, label: ukryte }, { value: s, label: 'na s(t)' }, { value: v, label: 'na v(t)' }]
  - { id: odstepy, label: Droga w każdej sekundzie, type: toggle, value: false }
steps:
  - title: 'Etap I: prędkość rośnie równo'
    text: 'Start spod świateł z $a_x = +2\ \text{m/s}^2$. Na wykresie $v(t)$ co sekundę przybywa schodek $+2\ \text{m/s}$, aż do $8\ \text{m/s}$ po $4\ \text{s}$. Nachylenie tej prostej to przyspieszenie: $8\ \text{m/s} : 4\ \text{s} = 2\ \text{m/s}^2$.'
    state: { ruch: przyspieszony, a: 2, vp: 0, czas: 4, przyrost: v, odstepy: false, rachunek: a, graj: true }
  - title: 'Etap I: położenie rośnie coraz szybciej'
    text: 'Schodki na wykresie $s(t)$ nie są równe: $+1$, $+3$, $+5$, $+7\ \text{m}$. Dlatego linia jest wygięta (fragment paraboli). Razem $16\ \text{m}$ – tyle, ile wynosi pole trójkąta pod $v(t)$: $\frac{1}{2} \cdot 4\ \text{s} \cdot 8\ \text{m/s}$. W tabeli: $x(4\ \text{s}) = 16\ \text{m}$.'
    state: { ruch: przyspieszony, a: 2, vp: 0, czas: 4, przyrost: s, odstepy: false, rachunek: a, graj: true }
  - title: 'Etap II: stała prędkość'
    text: 'Przez $6\ \text{s}$ kurier jedzie $8\ \text{m/s}$. Linia $v(t)$ jest pozioma, a $s(t)$ – prosta: co sekundę równy schodek $+8\ \text{m}$. Nachylenie $48\ \text{m} : 6\ \text{s} = 8\ \text{m/s}$. Położenie rośnie z $16\ \text{m}$ do $16 + 48 = 64\ \text{m}$.'
    state: { ruch: jednostajny, v: 8, czas: 6, przyrost: s, odstepy: false, rachunek: s, graj: true }
  - title: 'Etapy III i IV: hamowanie i postój'
    text: 'Linia $v(t)$ opada z $8\ \text{m/s}$ do zera w $4\ \text{s}$: nachylenie $-8\ \text{m/s} : 4\ \text{s} = -2\ \text{m/s}^2$. Linia $s(t)$ wypłaszcza się i po $16\ \text{m}$ staje się pozioma ($x$ rośnie z $64\ \text{m}$ do $80\ \text{m}$). W czasie postoju $v(t)$ leży na osi czasu, a ślady wypadają jeden na drugim.'
    state: { ruch: opozniony, vh: 8, a: 2, czas: 8, przyrost: brak, odstepy: false, rachunek: a, graj: true }
  - title: Trzy kształty do zapamiętania
    text: 'Parabola wygięta w górę – przyspieszanie. Prosta skośna – stała prędkość. Krzywa, która się wypłaszcza, i odcinek poziomy – hamowanie i postój. Uruchom hamowanie jeszcze raz ze schodkami na $s(t)$ i sprawdź, o ile metrów rośnie droga w kolejnych sekundach.'
    state: { ruch: opozniony, vh: 8, a: 2, czas: 8, przyrost: s, odstepy: false, rachunek: brak, graj: false }
parts:
  - id: pojazd
    name: Kurier
    text: 'Jedzie po prostej zgodnie ze zwrotem osi $x$. Napis nad drogą podaje jego bieżącą prędkość.'
  - id: slady
    name: Ślady co sekundę
    text: 'Rozsuwają się przy przyspieszaniu, leżą równo przy stałej prędkości, zagęszczają się przy hamowaniu.'
  - id: wykres-s
    name: Wykres s(t)
    text: 'Droga od początku etapu. Ma ten sam kształt co wykres $x(t)$ w danym etapie – jest tylko przesunięty w pionie.'
  - id: wykres-v
    name: Wykres v(t)
    text: 'Prędkość od czasu. Nachylenie daje przyspieszenie, a pole pod linią – przyrost położenia.'
  - id: rachunek
    name: Rachunek
    text: 'W etapach I i III przyspieszenie $a = \Delta v : t$, w etapie II droga $s = v \cdot t$.'
```

A teraz ustawmy wszystkie trzy wykresy dokładnie **jeden pod drugim** na tej samej osi czasu. Porównuj wzrokiem każdą pionową kolumnę etapów I–V!

```text
  Etap:       |  I  |     II     | III |  IV |  V  |
  x [m]       |     |            |     |     |     |
   80 +       |     |            |   ..*=====*..   |  <- postoj na x = 80 m
   64 +       |     |           *|. .  |     |  . *|  <- powrot do x = 64 m
   48 +       |     |       *   :|     |     |     |
   32 +       |     |   *       :|     |     |     |
   16 +       |    *|           :|     |     |     |  <- parabola -> prosta
    0 +*..____|_____|____________|_____|_____|_____|--> t [s]
       0      4                  10    14    18    22

  vx [m/s]    |     |            |     |     |     |
   +8 +       |    *=============*     |     |     |  <- stala predkosc +8 m/s
   +4 +       |  /  |            | \   |     |     |
    0 +*------+-----+------------+--*==*=====*-----+--> t [s]
   -4 +       |     |            |     |     | \   |
   -8 +       |     |            |     |     |   * |  <- rozpedzanie w lewo!
       0      4                  10    14    18    22

  ax [m/s^2]  |     |            |     |     |     |
   +2 +=======*     |            |     |     |     |  <- przyspieszanie w prawo
    0 +-------+=====*------------+-----*=====*-----+--> t [s]
   -2 +       |     |            *=====*     *=====*  <- III: hamowanie w prawo
       0      4                  10    14    18    22    V: przyspieszanie w lewo!
```

Popatrz na **Etap III** oraz **Etap V** na dolnym wykresie $a_x(t)$: w obu przedziałach przyspieszenie wynosi dokładnie tyle samo ($a_x = -2\text{ m/s}^2$). A jednak w Etapie III wykres $v_x(t)$ **zbliża się do zera** (hulajnoga hamuje, jadąc w prawo od $64\text{ m}$ do $80\text{ m}$), natomiast w Etapie V wykres $v_x(t)$ **oddala się od zera w dół** (hulajnoga przyspiesza, cofając się z $80\text{ m}$ do $64\text{ m}$)!

```derivation
title: 'Przykład – Przemieszczenie i droga z pola pod wykresem vₓ(t)'
intro: 'Policzmy **przemieszczenie całkowite** $\Delta x_{\text{całk}}$ oraz **drogę całkowitą** $s_{\text{całk}}$ kuriera z pól figur między wykresem $v_x(t)$ a osią czasu.'
steps:
  - label: 'Etap I (0–4 s) – trójkąt nad osią czasu'
    eq: '\Delta x_1 = \frac{1}{2} \cdot 4\text{ s} \cdot 8\,\frac{\text{m}}{\text{s}}'
    op: 'Obliczamy pole pierwszego trójkąta'
    why: 'Pole pod wykresem $v_x(t)$ ma jednostkę $\frac{\text{m}}{\text{s}} \cdot \text{s} = \text{m}$ i równa się przemieszczeniu $\Delta x$. W Etapie I wykres leży nad osią ($v_x > 0$), więc przemieszczenie jest dodatnie (na wschód).'
  - eq: '\Delta x_1 = +16\text{ m}'
    op: 'Przechodzimy do Etapu II (prostokąt nad osią czasu)'
    why: 'Od $t = 4\text{ s}$ do $t = 10\text{ s}$ ($\Delta t = 6\text{ s}$) prędkość jest stała ($v_x = +8\text{ m/s}$), więc figura pod wykresem to prostokąt.'
  - label: 'Etap II (4–10 s) – prostokąt nad osią czasu'
    eq: '\Delta x_2 = 6\text{ s} \cdot 8\,\frac{\text{m}}{\text{s}}'
    op: 'Obliczamy pole prostokąta'
    why: 'Mnożymy czas trwania etapu ($6\text{ s}$) przez stałą współrzędną prędkości ($+8\text{ m/s}$).'
  - eq: '\Delta x_2 = +48\text{ m}'
    op: 'Przechodzimy do Etapu III (hamowanie) i Etapu IV (postój)'
    why: 'W Etapie III ($10\text{ s}$–$14\text{ s}$, $\Delta t = 4\text{ s}$) wykres opada liniowo od $+8\text{ m/s}$ do $0$, tworząc trójkąt nad osią. W Etapie IV ($14\text{ s}$–$18\text{ s}$) kurier stoi w miejscu, więc $\Delta x_4 = 0\text{ m}$.'
  - label: 'Etap III (10–14 s) i Etap IV (14–18 s)'
    eq: '\Delta x_3 = \frac{1}{2} \cdot 4\text{ s} \cdot 8\,\frac{\text{m}}{\text{s}}'
    op: 'Obliczamy pole trójkąta dla Etapu III'
    why: 'Trójkąt ma podstawę $4\text{ s}$ i wysokość $8\text{ m/s}$; kurier nadal jedzie w stronę dodatnią osi $x$, choć zwalnia.'
  - eq: '\Delta x_3 = +16\text{ m}'
    note: 'Podczas postoju (Etap IV) przemieszczenie wynosi $\Delta x_4 = 0\text{ m}$.'
    op: 'Obliczamy przemieszczenie w Etapie V (trójkąt pod osią czasu)'
    why: 'Od $18\text{ s}$ do $22\text{ s}$ ($\Delta t = 4\text{ s}$) kurier zawraca i rozpędza się do $v_x = -8\text{ m/s}$. Figura leży **pod** osią czasu, więc jej wkład do przemieszczenia jest ujemny.'
  - label: 'Etap V (18–22 s) – trójkąt pod osią czasu'
    eq: '\Delta x_5 = \frac{1}{2} \cdot 4\text{ s} \cdot \left(-8\,\frac{\text{m}}{\text{s}}\right)'
    op: 'Obliczamy ujemne przemieszczenie w Etapie V'
    why: 'Znak minus wskazuje zwrot ruchu przeciwny do osi $x$ (powrót na zachód, w stronę punktu startu).'
  - eq: '\Delta x_5 = -16\text{ m}'
    op: 'Sumujemy wszystkie przemieszczenia ze znakami'
    why: 'Całkowite przemieszczenie $\Delta x_{\text{całk}} = x(22\text{ s}) - x(0\text{ s})$ uwzględnia zwrot ruchu, więc etap powrotu odejmuje się od wcześniejszych etapów.'
  - label: 'Podsumowanie – Przemieszczenie całkowite i droga całkowita'
    eq: '\Delta x_{\text{całk}} = 16\text{ m} + 48\text{ m} + 16\text{ m} + 0\text{ m} - 16\text{ m}'
    op: 'Obliczamy sumę algebraiczną'
    why: 'Dodatnie $+16\text{ m}$ z Etapu III i ujemne $-16\text{ m}$ z Etapu V znoszą się wzajemnie.'
  - eq: '\Delta x_{\text{całk}} = +64\text{ m}'
    op: 'Obliczamy całkowitą drogę $s_{\text{całk}}$ jako sumę wartości bezwzględnych'
    why: 'Droga (symbol $s$ od łac. *spatium*) to całkowita długość przebytej trasy wskazywana przez licznik – nigdy nie maleje po zawróceniu, więc zamiast $-16\text{ m}$ dodajemy $\lvert -16\text{ m} \rvert = 16\text{ m}$.'
  - eq: 's_{\text{całk}} = 16\text{ m} + 48\text{ m} + 16\text{ m} + 0\text{ m} + 16\text{ m}'
    op: 'Sumujemy długości wszystkich odcinków'
    why: 'Dodajemy długości wszystkich pięciu etapów ruchu.'
  - eq: 's_{\text{całk}} = 96\text{ m}'
result: 'Licznik hulajnogi nabił $s_{\text{całk}} = 96\text{ m}$ drogi, ale sam kurier znajduje się $64\text{ m}$ na wschód od świateł, spod których wystartował ($\Delta x_{\text{całk}} = x(22\text{ s}) - x(0\text{ s})$).'
```

## Głębokie „dlaczego?”: drabina wykresów (nachylenie w dół, pole w górę)

Trzy wykresy $x(t)$, $v_x(t)$ i $a_x(t)$ nie są trzema niezależnymi rysunkami – są połączone jedną, zaskakująco prostą drabiną operacji matematycznych:

```steps
title: Jak przechodzić między wykresami x(t), v(t) i a(t)?
steps:
  - icon: 📉
    title: Nachylenie (ang. slope) wykresu x(t) daje prędkość vₓ
    text: |
      Nachylenie prostej to stosunek zmiany pionowej do poziomej: $v_x = \frac{\Delta x}{\Delta t}$. Sprawdźmy Etap II, w którym prosta biegnie od $(4\text{ s}, 16\text{ m})$ do $(10\text{ s}, 64\text{ m})$:

      $$
      v_x = \frac{64\text{ m} - 16\text{ m}}{10\text{ s} - 4\text{ s}}
      $$

      $$
      v_x = \frac{48\text{ m}}{6\text{ s}}
      $$

      $$
      v_x = +8\,\frac{\text{m}}{\text{s}}
      $$

      To dokładnie tyle, ile widać na wykresie $v_x(t)$! Gdy $x(t)$ jest parabolą, jej stromość rośnie (przyspieszanie) albo maleje do poziomu (hamowanie).
  - icon: 📉
    title: Nachylenie wykresu vₓ(t) daje przyspieszenie aₓ
    text: |
      Dokładnie ta sama reguła schodzi piętro niżej: nachylenie wykresu $v_x(t)$ daje przyspieszenie $a_x = \frac{\Delta v_x}{\Delta t}$. W Etapie III prosta opada od $+8\text{ m/s}$ do $0\text{ m/s}$ w czasie $4\text{ s}$:

      $$
      a_x = \frac{0\,\frac{\text{m}}{\text{s}} - 8\,\frac{\text{m}}{\text{s}}}{4\text{ s}}
      $$

      $$
      a_x = -2\,\frac{\text{m}}{\text{s}^2}
      $$

      Gdy linia na $v_x(t)$ jest pozioma (Etap II i IV), nachylenie wynosi zero i $a_x = 0$.
  - icon: 📊
    title: 'Droga powrotna w górę: pole (ang. area) pod wykresem!'
    text: 'Żeby wejść z powrotem po drabinie w górę, liczymy **pole pod wykresem**: pole pod $a_x(t)$ daje zmianę prędkości $\Delta v_x$ (jednostki: $\frac{\text{m}}{\text{s}^2} \cdot \text{s} = \frac{\text{m}}{\text{s}}$), a pole pod $v_x(t)$ ze znakiem daje przemieszczenie $\Delta x$ (jednostki: $\frac{\text{m}}{\text{s}} \cdot \text{s} = \text{m}$).'
done: Rozumiem powiązanie wszystkich trzech wykresów!
```

## Warsztat badacza: prawdziwe dane i niepewność pomiarowa

W podręcznikowych przykładach wykresy są gładkie jak od linijki, ale w prawdziwym eksperymencie **żaden pomiar nie jest idealnie dokładny**. Gdy w pracowni mierzysz ruch wózka albo biegacza za pomocą taśmy mierniczej i stopera, pojawiają się dwa źródła rozrzutu:

- **rozdzielczość przyrządu** (na przykład taśma miernicza ma podziałkę co $1\text{ cm}$, a grubość linii startu i mety wprowadza niepewność ok. $\pm 0{,}05\text{ m}$),
- **czas reakcji osoby mierzącej** – ludzkie oko i palec naciskający stoper reagują z drobnym opóźnieniem (zwykle rzędu $0{,}1\text{ s}$–$0{,}2\text{ s}$), za każdym razem odrobinę innym.

Dlatego w nauce **powtarzamy pomiary** i podajemy wynik z **niepewnością pomiarową** (ang. *measurement uncertainty*). Zobacz konkretny przykład z pracowni:

Zespół uczniowski zmierzył czterokrotnie czas przejazdu wózka na odcinku $s = (10{,}00 \pm 0{,}05)\text{ m}$:

| Numer pomiaru | $1$ | $2$ | $3$ | $4$ |
| --- | --- | --- | --- | --- |
| Zmierzony czas $t\text{ [s]}$ | $2{,}45$ | $2{,}52$ | $2{,}48$ | $2{,}55$ |

```derivation
title: 'Przykład z pracowni – Średnia prędkość i niepewność pomiarowa'
intro: 'Na podstawie czterech pomiarów czasu z tabeli oraz drogi $s = (10{,}00 \pm 0{,}05)\text{ m}$ wyznaczamy czas średni $\bar{t}$, prędkość $v$ oraz jej niepewność pomiarową $\Delta v$.'
steps:
  - label: 'Krok 1 – Wartość średnia czasu'
    eq: '\bar{t} = \frac{2{,}45\text{ s} + 2{,}52\text{ s} + 2{,}48\text{ s} + 2{,}55\text{ s}}{4}'
    op: 'Sumujemy cztery zmierzone czasy w liczniku'
    why: 'Symbol $\bar{t}$ (kreska nad $t$ od ang. *time*) oznacza średnią arytmetyczną z serii pomiarów. Uśrednianie zmniejsza wpływ przypadkowego opóźnienia dłoni na stoperze.'
  - eq: '\bar{t} = \frac{10{,}00\text{ s}}{4}'
    op: 'Dzielimy sumę przez liczbę pomiarów ($4$)'
    why: 'Otrzymujemy średni czas przejazdu wózka z dokładnością do setnych sekundy.'
  - eq: '\bar{t} = 2{,}50\text{ s}'
    op: 'Oszacowujemy niepewność pomiaru czasu $\Delta t$'
    why: 'Jako proste oszacowanie niepewności przyjmujemy największe odchylenie pojedynczego pomiaru od średniej. Najbardziej oddalone od $2{,}50\text{ s}$ są wyniki $2{,}45\text{ s}$ oraz $2{,}55\text{ s}$.'
  - label: 'Krok 2 – Niepewność pomiarowa czasu'
    eq: '\Delta t = \lvert 2{,}55\text{ s} - 2{,}50\text{ s} \rvert'
    op: 'Obliczamy wartość bezwzględną różnicy'
    why: 'Wartość bezwzględna gwarantuje, że niepewność $\Delta t$ zapiszemy jako liczbę nieujemną.'
  - eq: '\Delta t = 0{,}05\text{ s}'
    note: 'Pełny zapis zmierzonego czasu: $t = (2{,}50 \pm 0{,}05)\text{ s}$.'
    op: 'Obliczamy średnią prędkość ze wzoru $v = \frac{s}{\bar{t}}$'
    why: 'Symbol $v$ pochodzi od ang. *velocity* (tu wartość prędkości średniej), $s$ od łac. *spatium* (droga), a $\bar{t}$ to czas średni.'
  - label: 'Krok 3 – Prędkość średnia oraz jej wartości skrajne'
    eq: 'v = \frac{10{,}00\text{ m}}{2{,}50\text{ s}}'
    op: 'Wykonujemy dzielenie'
    why: 'Dzielimy średnią drogę przez średni czas, otrzymując centralną wartość prędkości w $\text{m/s}$.'
  - eq: 'v = 4{,}00\,\frac{\text{m}}{\text{s}}'
    op: 'Wyznaczamy największą możliwą prędkość $v_{\max}$'
    why: 'Ułamek $\frac{s}{t}$ jest największy wtedy, gdy licznik (droga) jest maksymalny ($10{,}00\text{ m} + 0{,}05\text{ m} = 10{,}05\text{ m}$), a mianownik (czas) minimalny ($2{,}50\text{ s} - 0{,}05\text{ s} = 2{,}45\text{ s}$).'
  - eq: 'v_{\max} = \frac{10{,}05\text{ m}}{2{,}45\text{ s}}'
    op: 'Obliczamy przybliżoną wartość $v_{\max}$'
    why: 'Dzielimy $10{,}05$ przez $2{,}45$ i zaokrąglamy do dwóch miejsc po przecinku.'
  - eq: 'v_{\max} \approx 4{,}10\,\frac{\text{m}}{\text{s}}'
    op: 'Wyznaczamy najmniejszą możliwą prędkość $v_{\min}$'
    why: 'Ułamek $\frac{s}{t}$ jest najmniejszy dla najkrótszej możliwej drogi ($10{,}00\text{ m} - 0{,}05\text{ m} = 9{,}95\text{ m}$) i najdłuższego możliwego czasu ($2{,}50\text{ s} + 0{,}05\text{ s} = 2{,}55\text{ s}$).'
  - eq: 'v_{\min} = \frac{9{,}95\text{ m}}{2{,}55\text{ s}}'
    op: 'Obliczamy przybliżoną wartość $v_{\min}$'
    why: 'Dzielimy $9{,}95$ przez $2{,}55$, aby znaleźć dolną granicę przedziału możliwych prędkości.'
  - eq: 'v_{\min} \approx 3{,}90\,\frac{\text{m}}{\text{s}}'
    op: 'Odczytujemy niepewność $\Delta v$ i zaokrąglamy wynik'
    why: 'Zarówno $v_{\max}$, jak i $v_{\min}$ różnią się od $4{,}00\text{ m/s}$ o $0{,}10\text{ m/s}$. Rzetelny fizyk zaokrągla niepewność zwykle do jednej cyfry znaczącej ($\Delta v = 0{,}1\text{ m/s}$), a sam wynik dopasowuje do tego samego miejsca po przecinku.'
  - label: 'Krok 4 – Końcowy zapis wyniku z niepewnością'
    eq: 'v = (4{,}0 \pm 0{,}1)\,\frac{\text{m}}{\text{s}}'
result: 'Wynik doświadczenia zapisujemy jako $v = (4{,}0 \pm 0{,}1)\text{ m/s}$. Zapis w rodzaju $4{,}00000\text{ m/s}$ sugerowałby nieistniejącą precyzję!'
```

Zobacz na pomiarach z innego doświadczenia, jak poprowadzić linię przez punkty z rozrzutem – zasada jest ta sama dla wykresu $x(t)$.

```scene
model: fizyka/wykres-z-punktow
title: 'Zygzak czy linia trendu?'
caption: 'Dane z innego doświadczenia: wydłużenie sprężyny pod kolejnymi odważnikami (zależność liniowa, jak $x(t)$ w ruchu jednostajnym). Suwak rozrzutu udaje mniej staranny pomiar – zmienione liczby są w tabeli wyróżnione. Odcinków niepewności scena nie rysuje.'
height: 460
params: { dane: sprezyna, naniesione: 5, linia: brak, rozrzut: 0 }
controls:
  - id: linia
    label: Linia przez punkty
    type: choice
    options: [{ value: brak, label: bez linii }, { value: lamana, label: łamana }, { value: gladka, label: prosta trendu }, { value: obie, label: obie }]
  - { id: rozrzut, label: Rozrzut pomiarów, type: slider, min: 0, max: 3, step: 1, value: 0 }
steps:
  - title: Pięć pomiarów
    text: 'Pięć wierszy tabeli to pięć krzyżyków na wykresie. Układają się prawie wzdłuż jednej prostej – prawie, bo każdy pomiar ma niepewność.'
    state: { naniesione: 5, linia: brak, rozrzut: 0 }
  - title: Od kropki do kropki
    text: 'Łączymy sąsiednie punkty łamaną. Wychodzą drobne ząbki – jakby sprężyna raz była sztywniejsza, a raz bardziej miękka. To nie jest własność sprężyny, tylko ślad niepewności pomiarów.'
    state: { naniesione: 5, linia: lamana, rozrzut: 0 }
  - title: Mniej staranny pomiar
    text: 'Zwiększamy rozrzut. Punkty przesuwają się w górę i w dół, a łamana skacze razem z nimi. Gdyby powtórzyć doświadczenie, zygzak wyglądałby za każdym razem inaczej.'
    state: { naniesione: 5, linia: lamana, rozrzut: 2 }
  - title: Jedna prosta przez wszystkie punkty
    text: '**Linia trendu** biegnie możliwie blisko wszystkich punktów naraz: część leży trochę nad nią, część trochę pod nią. Korzysta z informacji z każdego pomiaru, więc przypadkowe odchylenia w dużej mierze się znoszą.'
    state: { naniesione: 5, linia: obie, rozrzut: 2 }
  - title: Twoja kolej
    text: 'Przesuwaj suwak rozrzutu i patrz na obie linie. Która z nich prawie nie zmienia położenia? To ona opisuje prawidłowość, a nie przypadek.'
    state: { naniesione: 5, linia: obie, rozrzut: 1 }
parts:
  - id: naglowek
    name: Nagłówek tabeli
    text: 'Nazwy wielkości z jednostkami – te same podpisy trafiają na osie wykresu.'
  - id: os-pozioma
    name: Oś pozioma
    text: 'Zmienna niezależna – to, co ustala osoba prowadząca pomiar. W badaniu ruchu byłby to czas $t$.'
  - id: os-pionowa
    name: Oś pionowa
    text: 'Zmienna zależna – to, co mierzymy. W badaniu ruchu byłoby to położenie $x$.'
  - id: punkt
    name: Punkty pomiarowe
    text: 'Każdy krzyżyk to jeden wiersz tabeli. Kliknij krzyżyk, a w tabeli podświetli się jego wiersz.'
  - id: linia
    name: Linia przez punkty
    text: 'Łamana łączy punkty po kolei i powtarza ich przypadkowe odchylenia. Prosta trendu biegnie jak najbliżej wszystkich punktów naraz.'
```

```callout
kind: wskazowka
title: Złota zasada rysowania wykresów doświadczalnych
text: |
  Kiedy naniesiesz na układ współrzędnych punkty pomiarowe (np. $x$ od $t$) wraz z ich krótkimi odcinkami niepewności, **nigdy nie łącz sąsiednich kropek łamaną linią zygzakowatą**! Taki zygzak opisuje tylko przypadkowy szum Twojej ręki na stoperze, a nie prawo fizyki. Zamiast tego poprowadź jedną gładką **linię trendu** (ang. *trend line* – prostą lub krzywą dopasowania), która biegnie możliwie blisko wszystkich punktów i przechodzi przez ich przedziały niepewności.
```

## Zadania laboratoryjne do samodzielnego sprawdzenia

```reveal
title: 'Zadanie 1: Wózek zmienia kierunek ruchu na wykresie vₓ(t)'
prompt: 'Wózek na torze porusza się wzdłuż osi $x$: od $t = 0\text{ s}$ do $t = 5\text{ s}$ ze stałą prędkością $v_x = +4\text{ m/s}$, od $5\text{ s}$ do $9\text{ s}$ jego współrzędna prędkości maleje liniowo od $+4\text{ m/s}$ do $0\text{ m/s}$, a od $9\text{ s}$ do $13\text{ s}$ zmienia się nadal po tej samej prostej od $0\text{ m/s}$ do $-4\text{ m/s}$. Oblicz: a) przyspieszenie $a_x$ w przedziale od $5\text{ s}$ do $13\text{ s}$, b) całkowite przemieszczenie $\Delta x$, c) całkowitą przebytą drogę $s$.'
hint: 'a) Policz nachylenie prostej od $t = 5\text{ s}$ do $t = 13\text{ s}$. b) Przemieszczenie to suma pól ze znakiem (pole pod osią czasu ma znak minus!). c) Droga to suma wartości bezwzględnych wszystkich pól.'
steps:
  - label: 'Podpunkt a) – Przyspieszenie $a_x$ w przedziale od 5 s do 13 s'
    text: 'W przedziale czasu $\Delta t = 13\text{ s} - 5\text{ s}$ (czyli $8\text{ s}$) współrzędna prędkości zmienia się z $+4\text{ m/s}$ do $-4\text{ m/s}$. Najpierw obliczamy zmianę prędkości $\Delta v_x$:'
    eq: '\Delta v_x = -4\,\frac{\text{m}}{\text{s}} - 4\,\frac{\text{m}}{\text{s}}'
    op: 'Obliczamy zmianę współrzędnej prędkości'
    why: 'Zmiana wielkości to zawsze wartość końcowa minus początkowa ($v_{\text{k}} - v_{\text{p}}$). Ponieważ wózek wyhamował i zawrócił, zmiana jest ujemna.'
  - eq: '\Delta v_x = -8\,\frac{\text{m}}{\text{s}}'
    op: 'Dzielimy $\Delta v_x$ przez czas $\Delta t = 8\text{ s}$, aby wyznaczyć nachylenie wykresu $v_x(t)$'
    why: 'Nachylenie prostej na wykresie $v_x(t)$ równa się przyspieszeniu $a_x = \frac{\Delta v_x}{\Delta t}$ (symbol $a$ od ang. *acceleration*). Prosta nie załamuje się w $t = 9\text{ s}$, więc przyspieszenie jest stałe przez całe $8\text{ s}$.'
  - eq: 'a_x = \frac{-8\,\frac{\text{m}}{\text{s}}}{8\text{ s}}'
    op: 'Wykonujemy dzielenie'
    why: 'Dzielenie $\frac{\text{m/s}}{\text{s}}$ daje jednostkę przyspieszenia $\text{m/s}^2$.'
  - eq: 'a_x = -1\,\frac{\text{m}}{\text{s}^2}'
    op: 'Przechodzimy do podpunktu b) – pól figur pod wykresem $v_x(t)$'
    why: 'Przemieszczenie w każdym etapie jest równe polu między wykresem $v_x(t)$ a osią czasu ze znakiem (nad osią dodatnie, pod osią ujemne).'
  - label: 'Podpunkt b) – Przemieszczenia w trzech etapach'
    text: 'Etap I ($0\text{ s}$–$5\text{ s}$): prostokąt nad osią o podstawie $5\text{ s}$ i wysokości $+4\text{ m/s}$:'
    eq: '\Delta x_1 = 4\,\frac{\text{m}}{\text{s}} \cdot 5\text{ s}'
    op: 'Obliczamy pole prostokąta'
    why: 'Jednostki $\frac{\text{m}}{\text{s}} \cdot \text{s}$ skracają się do metrów ($\text{m}$).'
  - eq: '\Delta x_1 = +20\text{ m}'
    op: 'Obliczamy pole trójkąta nad osią dla Etapu II ($5\text{ s}$–$9\text{ s}$)'
    why: 'W czasie $\Delta t = 4\text{ s}$ prędkość spada liniowo od $+4\text{ m/s}$ do $0$, więc pole to trójkąt nad osią czasu.'
  - eq: '\Delta x_2 = \frac{1}{2} \cdot 4\text{ s} \cdot 4\,\frac{\text{m}}{\text{s}}'
    op: 'Obliczamy pole trójkąta nad osią'
    why: 'Obliczamy połowę z $16\text{ m}$, zachowując znak plus (wózek hamuje, ale nadal jedzie w stronę dodatnią osi $x$).'
  - eq: '\Delta x_2 = +8\text{ m}'
    op: 'Obliczamy pole trójkąta pod osią dla Etapu III ($9\text{ s}$–$13\text{ s}$)'
    why: 'W ciągu kolejnych $\Delta t = 4\text{ s}$ prędkość spada od $0$ do $-4\text{ m/s}$. Figura leży pod osią czasu, więc wózek cofa się w stronę ujemną.'
  - eq: '\Delta x_3 = \frac{1}{2} \cdot 4\text{ s} \cdot \left(-4\,\frac{\text{m}}{\text{s}}\right)'
    op: 'Obliczamy ujemne przemieszczenie w Etapie III'
    why: 'Znak minus oznacza ruch w stronę przeciwną do osi $x$ – wózek wraca dokładnie o tyle samo metrów, ile przejechał podczas hamowania.'
  - eq: '\Delta x_3 = -8\text{ m}'
    op: 'Sumujemy wszystkie przemieszczenia ze znakami'
    why: 'Całkowite przemieszczenie $\Delta x$ to suma algebraiczna $\Delta x_1 + \Delta x_2 + \Delta x_3$.'
  - eq: '\Delta x = 20\text{ m} + 8\text{ m} - 8\text{ m}'
    op: 'Upraszczamy sumę'
    why: 'Dodatnie $+8\text{ m}$ i ujemne $-8\text{ m}$ znoszą się wzajemnie.'
  - eq: '\Delta x = +20\text{ m}'
    op: 'Przechodzimy do podpunktu c) – całkowitej drogi $s$'
    why: 'Droga (symbol $s$ od łac. *spatium*) to suma wartości bezwzględnych wszystkich przemieszczeń, ponieważ po zawróceniu całkowita długość toru nadal rośnie.'
  - label: 'Podpunkt c) – Całkowita przebyta droga'
    eq: 's = 20\text{ m} + 8\text{ m} + 8\text{ m}'
    op: 'Dodajemy długości wszystkich trzech etapów'
    why: 'Zamiast $-8\text{ m}$ dodajemy $\lvert -8\text{ m} \rvert = 8\text{ m}$.'
  - eq: 's = 36\text{ m}'
result: 'a) Przyspieszenie wynosi $a_x = -1\text{ m/s}^2$ (jest stałe przez całe $8\text{ s}$). b) Całkowite przemieszczenie wynosi $\Delta x = +20\text{ m}$. c) Całkowita przebyta droga wynosi $s = 36\text{ m}$.'
```

```reveal
title: 'Zadanie 2: Opracowanie pomiarów z niepewnością'
prompt: 'Podczas ćwiczenia laboratoryjnego zmierzono trzy razy czas przejazdu wózka na odcinku $s = (6{,}00 \pm 0{,}03)\text{ m}$ i uzyskano wyniki: $t_1 = 1{,}96\text{ s}$, $t_2 = 2{,}04\text{ s}$, $t_3 = 2{,}00\text{ s}$. Oblicz średni czas $\bar{t}$ z niepewnością $\Delta t$ (maksymalnym odchyleniem od średniej) oraz oblicz prędkość $v$ wraz z niepewnością $\Delta v$.'
hint: 'Policz najpierw średnią arytmetyczną trzech czasów. Aby oszacować niepewność prędkości, wyznacz $v_{\max} = \frac{s + \Delta s}{\bar{t} - \Delta t}$ oraz $v_{\min} = \frac{s - \Delta s}{\bar{t} + \Delta t}$.'
steps:
  - label: 'Krok 1 – Średni czas $\bar{t}$ i jego niepewność $\Delta t$'
    eq: '\bar{t} = \frac{1{,}96\text{ s} + 2{,}04\text{ s} + 2{,}00\text{ s}}{3}'
    op: 'Sumujemy trzy zmierzone czasy w liczniku'
    why: 'Średnia arytmetyczna $\bar{t}$ (symbol $t$ od ang. *time*) ogranicza wpływ przypadkowych błędów pomiaru stoperem.'
  - eq: '\bar{t} = \frac{6{,}00\text{ s}}{3}'
    op: 'Dzielimy sumę przez liczbę pomiarów ($3$)'
    why: 'Wykonano dokładnie trzy powtórzenia doświadczenia.'
  - eq: '\bar{t} = 2{,}00\text{ s}'
    op: 'Wyznaczamy największe odchylenie pojedynczego pomiaru od średniej'
    why: 'Najbardziej oddalone od średniej $2{,}00\text{ s}$ są wyniki $1{,}96\text{ s}$ i $2{,}04\text{ s}$ – oba różnią się o $0{,}04\text{ s}$.'
  - eq: '\Delta t = \lvert 2{,}04\text{ s} - 2{,}00\text{ s} \rvert'
    op: 'Obliczamy niepewność pomiarową czasu'
    why: 'Wartość bezwzględna daje dodatnią wartość niepewności.'
  - eq: '\Delta t = 0{,}04\text{ s}'
    note: 'Czas z niepewnością zapisujemy jako $t = (2{,}00 \pm 0{,}04)\text{ s}$.'
    op: 'Obliczamy średnią prędkość ze wzoru $v = \frac{s}{\bar{t}}$'
    why: 'Podstawiamy wartość centralną drogi $s = 6{,}00\text{ m}$ i średni czas $\bar{t} = 2{,}00\text{ s}$ (symbol $v$ od ang. *velocity*).'
  - label: 'Krok 2 – Średnia prędkość $v$'
    eq: 'v = \frac{6{,}00\text{ m}}{2{,}00\text{ s}}'
    op: 'Wykonujemy dzielenie'
    why: 'Otrzymujemy centralną wartość prędkości w $\text{m/s}$.'
  - eq: 'v = 3{,}00\,\frac{\text{m}}{\text{s}}'
    op: 'Wyznaczamy skrajne możliwe wartości prędkości $v_{\max}$ oraz $v_{\min}$'
    why: 'Największą możliwą prędkość $v_{\max}$ uzyskamy dla największej drogi ($6{,}00\text{ m} + 0{,}03\text{ m} = 6{,}03\text{ m}$) i najkrótszego czasu ($2{,}00\text{ s} - 0{,}04\text{ s} = 1{,}96\text{ s}$).'
  - label: 'Krok 3 – Wartości skrajne i niepewność prędkości $\Delta v$'
    eq: 'v_{\max} = \frac{6{,}03\text{ m}}{1{,}96\text{ s}}'
    op: 'Obliczamy przybliżoną wartość $v_{\max}$'
    why: 'Dzielimy $6{,}03$ przez $1{,}96$ i zaokrąglamy do dwóch miejsc po przecinku.'
  - eq: 'v_{\max} \approx 3{,}08\,\frac{\text{m}}{\text{s}}'
    op: 'Wyznaczamy najmniejszą możliwą prędkość $v_{\min}$'
    why: 'Najmniejszą możliwą prędkość daje najkrótsza droga ($6{,}00\text{ m} - 0{,}03\text{ m} = 5{,}97\text{ m}$) podzielona przez najdłuższy czas ($2{,}00\text{ s} + 0{,}04\text{ s} = 2{,}04\text{ s}$).'
  - eq: 'v_{\min} = \frac{5{,}97\text{ m}}{2{,}04\text{ s}}'
    op: 'Obliczamy przybliżoną wartość $v_{\min}$'
    why: 'Dzielimy $5{,}97$ przez $2{,}04$, aby wyznaczyć dolną granicę przedziału możliwych prędkości.'
  - eq: 'v_{\min} \approx 2{,}93\,\frac{\text{m}}{\text{s}}'
    op: 'Oszacowujemy niepewność $\Delta v$ jako większe z odchyleń od $3{,}00\text{ m/s}$'
    why: 'Odchylenie w górę wynosi $3{,}08\text{ m/s} - 3{,}00\text{ m/s} = 0{,}08\text{ m/s}$, a w dół $3{,}00\text{ m/s} - 2{,}93\text{ m/s} = 0{,}07\text{ m/s}$. Jako bezpieczne oszacowanie wybieramy większą wartość: $\Delta v = 0{,}08\text{ m/s}$ (jedna cyfra znacząca).'
  - eq: 'v = (3{,}00 \pm 0{,}08)\,\frac{\text{m}}{\text{s}}'
result: 'Średni czas wynosi $t = (2{,}00 \pm 0{,}04)\text{ s}$, a prędkość wózka zapisujemy jako $v = (3{,}00 \pm 0{,}08)\text{ m/s}$.'
```

## Dopasuj obraz na wykresie do historii ruchu

```match
title: Połącz cechę wykresu z odpowiadającym jej ruchem ciała
pairs:
  - { left: 'Wykres $x(t)$ jest prostą opadającą w dół', right: 'Ruch jednostajny w stronę przeciwną do osi ($v_x < 0$, $a_x = 0$)' }
  - { left: 'Wykres $v_x(t)$ leży dokładnie na osi czasu ($v_x = 0$)', right: 'Postój (ciało spoczywa, położenie $x$ się nie zmienia)' }
  - { left: 'Wykres $v_x(t)$ schodzi z $+8\text{ m/s}$ do $0\text{ m/s}$', right: 'Hamowanie podczas jazdy w stronę dodatnią ($v_x > 0$, $a_x < 0$)' }
  - { left: 'Wykres $v_x(t)$ schodzi z $0\text{ m/s}$ do $-8\text{ m/s}$', right: 'Rozpędzanie się w stronę przeciwną ($v_x < 0$, $a_x < 0$)' }
  - { left: 'Wykres $a_x(t)$ jest poziomą linią nad osią ($a_x > 0$)', right: 'Stałe dodatnie przyspieszenie (prosta $v_x(t)$ rośnie w górę)' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Co oznacza odczyt $v_x = -6\text{ m/s}$ na wykresie prędkości od czasu?'
    options:
      - text: 'Ciało porusza się z szybkością $6\text{ m/s}$ w zwrocie przeciwnym do zwrotu przyjętej osi $x$.'
        correct: true
      - text: 'Ciało stoi w miejscu, ale z opóźnieniem $6\text{ m/s}$.'
        feedback: 'Spoczynek to zawsze $v_x = 0$. Znak minus przy $v_x$ informuje o zwrocie ruchu (w przeciwną stronę niż oś $x$).'
      - text: 'Ciało hamuje, bo jego prędkość jest mniejsza od zera.'
        feedback: 'Z samego znaku $v_x$ nie da się stwierdzić, czy ciało hamuje, czy przyspiesza – trzeba jeszcze znać znak przyspieszenia $a_x$.'
    explanation: 'W ruchu jednowymiarowym znak współrzędnej $v_x$ koduje zwrot wektora prędkości względem wybranej osi $x$, a wartość bezwzględna $\lvert v_x \rvert = 6\text{ m/s}$ to szybkość.'
  - question: 'W pewnej chwili wózek ma współrzędną prędkości $v_x = -4\text{ m/s}$ oraz stałe przyspieszenie $a_x = -2\text{ m/s}^2$. Jak zachowuje się wózek w najbliższej sekundzie?'
    options:
      - text: 'Przyspiesza w stronę przeciwną do osi $x$ – po sekundzie będzie miał $v_x = -6\text{ m/s}$.'
        correct: true
      - text: 'Hamuje, ponieważ jego przyspieszenie jest ujemne.'
        feedback: 'Uważaj na pułapkę znaków! Skoro $v_x = -4\text{ m/s}$ i co sekundę dodajemy $-2\text{ m/s}$, to po sekundzie mamy $-4\text{ m/s} + (-2\text{ m/s}) = -6\text{ m/s}$ – szybkość rośnie z $4$ do $6\text{ m/s}$!'
      - text: 'Zatrzymuje się po $2$ sekundach.'
        feedback: 'Zatrzymałby się po $2$ sekundach, gdyby przy $v_x = -4\text{ m/s}$ miał dodatnie przyspieszenie $a_x = +2\text{ m/s}^2$.'
    explanation: 'Ponieważ $v_x$ i $a_x$ mają ten sam znak (oba ujemne), wektory prędkości i przyspieszenia mają zgodny zwrot – ciało rozpędza się w stronę ujemną osi $x$.'
  - question: 'Na wykresie $x(t)$ prosty odcinek łączy punkt $(2\text{ s}, 12\text{ m})$ z punktem $(7\text{ s}, 2\text{ m})$. Ile wynosi współrzędna prędkości $v_x$ ciała na tym odcinku?'
    options:
      - text: '$-2\text{ m/s}$'
        correct: true
      - text: '$+2\text{ m/s}$'
        feedback: 'Zwróć uwagę na kolejność odejmowania! Końcowe położenie ($2\text{ m}$) jest mniejsze od początkowego ($12\text{ m}$), więc licznik jest ujemny i prędkość wynosi $-2\text{ m/s}$.'
      - text: '$-1{,}4\text{ m/s}$'
        feedback: 'Przedział czasu to różnica $7\text{ s} - 2\text{ s}$, czyli $5\text{ s}$, a nie $7\text{ s}$.'
    explanation: |
      Współrzędna prędkości $v_x$ równa się nachyleniu odcinka na wykresie $x(t)$:

      $$
      v_x = \frac{x_2 - x_1}{t_2 - t_1}
      $$

      Podstawiamy współrzędne punktu początkowego $(2\text{ s}, 12\text{ m})$ i końcowego $(7\text{ s}, 2\text{ m})$:

      $$
      v_x = \frac{2\text{ m} - 12\text{ m}}{7\text{ s} - 2\text{ s}}
      $$

      Obliczamy licznik oraz mianownik:

      $$
      v_x = \frac{-10\text{ m}}{5\text{ s}}
      $$

      Po podzieleniu otrzymujemy wynik:

      $$
      v_x = -2\,\frac{\text{m}}{\text{s}}
      $$
  - question: 'Podczas doświadczenia z ruchem jednostajnym naniesione na wykres $x(t)$ punkty pomiarowe lekko rozrzucają się raz minimalnie nad, a raz pod linią prostą. Jak najlepiej wykreślić zależność $x(t)$?'
    options:
      - text: 'Poprowadzić jedną prostą dopasowania (linię trendu) biegnącą możliwie blisko wszystkich punktów, najlepiej przez ich przedziały niepewności.'
        correct: true
      - text: 'Połączyć kolejne kropki od linijki łamaną linią zygzakowatą, żeby nie pominąć żadnego pomiaru.'
        feedback: 'Zygzak łączący kropki odwzorowuje przypadkowe błędy pomiarowe (np. czas reakcji), a nie fizyczny charakter ruchu.'
      - text: 'Odrzucić wszystkie punkty, które nie leżą idealnie na prostej przechodzącej przez pierwszy i ostatni punkt.'
        feedback: 'Nie wolno arbitralnie wyrzucać rzetelnych pomiarów! Pierwszy i ostatni punkt także mają swoją niepewność pomiarową.'
    explanation: 'Linia trendu (prosta dopasowania) wykorzystuje informację ze wszystkich punktów pomiarowych i uśrednia losowe niepewności pojedynczych odczytów.'
```

## Podsumowanie

- Znak współrzędnej prędkości **$v_x$** wskazuje zwrot ruchu wzdłuż osi $x$: $v_x < 0$ oznacza ruch w stronę przeciwną (powrót), a nie „prędkość mniejszą niż bezruch”.
- Ciało **przyspiesza**, gdy $v_x$ i $a_x$ mają **ten sam znak**, a **hamuje**, gdy $v_x$ i $a_x$ mają **znaki przeciwne**.
- Trzy wykresy tworzy jedna drabina: **nachylenie** (*slope*) $x(t)$ daje $v_x(t)$, a nachylenie $v_x(t)$ daje $a_x(t)$; w drugą stronę **pole** (*area*) pod $a_x(t)$ daje zmianę $\Delta v_x$, a pole pod $v_x(t)$ ze znakiem daje przemieszczenie $\Delta x$.
- Gdy wykres $v_x(t)$ przechodzi pod oś czasu, przemieszczenie z tego etapu jest ujemne, ale do **drogi całkowitej** dodajemy wartość bezwzględną tego pola.
- W prawdziwym laboratorium powtarzamy pomiary, szacujemy **niepewność pomiarową** ($\pm$) i zamiast łączyć kropki zygzakiem, wyznaczamy **linię trendu**.
