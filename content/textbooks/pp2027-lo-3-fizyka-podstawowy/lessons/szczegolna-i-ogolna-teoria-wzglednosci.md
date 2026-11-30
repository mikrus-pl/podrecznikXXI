---
title: "Czas, który zwalnia, i zakrzywiona przestrzeń: teorie względności Einsteina"
requirements: ["XII.2"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, jak stałość prędkości światła prowadzi logicznie do dylatacji czasu i skrócenia długości,
  - wyprowadzisz intuicyjnie spowolnienie czasu za pomocą eksperymentu myślowego z zegarem świetlnym i twierdzenia Pitagorasa,
  - objaśnisz zasadę równoważności oraz istotę grawitacji jako zakrzywienia czasoprzestrzeni w ogólnej teorii względności,
  - podasz konkretne dowody doświadczalne i techniczne obu teorii względności, w tym rolę poprawek relatywistycznych w nawigacji GPS.
keywords: [szczególna teoria względności, prędkość światła, dylatacja czasu, skrócenie długości, ogólna teoria względności, zakrzywienie czasoprzestrzeni, soczewkowanie grawitacyjne, GPS]
---

## Dowód na teorie Einsteina, który masz w kieszeni

Gdy otwierasz mapę w smartfonie, niebieska kropka pokazuje Twoje położenie z dokładnością do kilku metrów. Umożliwia to konstelacja satelitów GPS krążących na wysokości około $20\,200\text{ km}$ nad Ziemią z prędkością prawie $14\,000\text{ km/h}$. Każdy satelita wysyła sygnał radiowy z dokładnym znacznikiem czasu ze swojego zegara atomowego, a telefon oblicza odległość od satelitów, mierząc opóźnienie sygnału.

Jest jednak pewien zadziwiający szczegół: inżynierowie muszą fabrycznie przestawiać tempo tykania zegarów na satelitach według równań Alberta Einsteina sprzed ponad stu lat. Bez poprawek z teorii względności zegary na orbicie rozjeżdżałyby się z zegarami na Ziemi o około $38$ mikrosekund ($38 \cdot 10^{-6}\text{ s}$) każdego dnia. Brzmi jak drobiazg? Sprawdźmy na liczbach, jaki błąd odległości narastałby każdej doby dla sygnału radiowego pędzącego z prędkością światła $c \approx 3 \cdot 10^8\text{ m/s}$:

```derivation
title: 'Sprawdźmy na liczbach: dobowy błąd nawigacji GPS bez poprawek Einsteina'
intro: 'Dane: dobowe rozejście zegarów $\Delta t = 38\,\mu\text{s}$, prędkość sygnału radiowego $c \approx 3 \cdot 10^8\text{ m/s}$. Szukane: droga $\Delta s$, którą sygnał przebywa w tym czasie – o tyle każdego dnia myliłby się GPS.'
task: '\Delta s = c \cdot \Delta t'
idea: 'Telefon liczy odległość od satelity z czasu lotu sygnału: droga to prędkość razy czas, jak w ruchu jednostajnym. Sygnał radiowy to fala elektromagnetyczna, więc leci z prędkością światła – nawet maleńki błąd zegara mnoży się przez ogromne $c$.'
steps:
  - eq: '\Delta t = 38\,\mu\text{s} = 38 \cdot 10^{-6}\text{ s}'
    op: 'Podstawiamy $c$ i $\Delta t$'
    why: 'Mikro to milionowa część: $1\,\mu\text{s} = 10^{-6}\text{ s}$. Prędkość jest w metrach na sekundę, więc czas musi być w sekundach – wtedy sekundy się skrócą i zostaną metry.'
  - eq: '\Delta s = 3 \cdot 10^8\text{ m/s} \cdot 38 \cdot 10^{-6}\text{ s}'
    op: 'Mnożymy osobno liczby: $3 \cdot 38 = 114$, osobno potęgi: $10^8 \cdot 10^{-6} = 10^2$'
    why: 'Kolejność mnożenia nie ma znaczenia, więc liczby i potęgi dziesięciu zbieramy osobno. Przy mnożeniu potęg dodajemy wykładniki: $8 + (-6) = 2$.'
  - eq: '\Delta s = 114 \cdot 10^2\text{ m}'
final: '\Delta s = 11\,400\text{ m} = 11{,}4\text{ km}'
result: 'Bez poprawek z teorii względności błąd położenia GPS narastałby o **$11{,}4\text{ km}$ każdego dnia**.'
```

Po jednym dniu nawigacja myliłaby się o ponad $11$ kilometrów, a po tygodniu – o prawie $80$ kilometrów! Skąd biorą się te tajemnicze $38$ mikrosekund i dlaczego czas w ogóle potrafi płynąć w różnym tempie?

## Głębokie „dlaczego?”: jeden fakt doświadczalny, który wywrócił fizykę

W codziennym życiu prędkości po prostu się dodają. Jeśli jedziesz pociągiem z prędkością $100\text{ km/h}$ i rzucasz piłkę do przodu z prędkością $30\text{ km/h}$ względem wagonu, to osoba stojąca na peronie widzi piłkę lecącą z prędkością $100 + 30 = 130\text{ km/h}$.

Wyobraź sobie teraz, że zamiast rzucać piłką, włączasz w tym samym pociągu latarkę. Na chłopski rozum światło dla osoby na peronie powinno pędzić z prędkością $c + v$ (gdzie $c$ to prędkość światła w próżni, a $v$ to prędkość pociągu). A jednak już równania fal elektromagnetycznych Maxwella pokazywały coś dziwnego: wyliczona z nich prędkość światła $c$ zależy wyłącznie od stałych właściwości samej próżni – nigdzie nie występuje w nich prędkość źródła ani obserwatora! W 1887 roku niezwykle precyzyjne doświadczenie Michelsona i Morleya potwierdziło, że ruch Ziemi wokół Słońca niczego tu nie zmienia: **prędkość światła w próżni jest zawsze dokładnie taka sama dla każdego obserwatora**, niezależnie od tego, czy zbliża się on do źródła światła, czy od niego ucieka!

$$
c \approx 300\,000\text{ km/s} = 3 \cdot 10^8\text{ m/s}
$$

W 1905 roku młody Albert Einstein nie próbował „naprawiać” tego wyniku – przyjął go jako twarde prawo natury i zapytał: *skoro prędkość światła nie chce się dopasować do naszych pojęć przestrzeni i czasu, to może same przestrzeń i czas muszą się dopasować do prędkości światła?* Tak narodziła się **szczególna teoria względności** (ang. *special relativity*).

```callout
kind: definicja
title: Dwa fundamenty szczególnej teorii względności (1905)
text: |
  1. **Zasada względności**: prawa fizyki mają dokładnie taką samą postać we wszystkich układach odniesienia poruszających się względem siebie ruchem jednostajnym prostoliniowym (układach inercjalnych).
  2. **Stałość prędkości światła**: prędkość światła w próżni $c \approx 3 \cdot 10^8\text{ m/s}$ jest jednakowa we wszystkich układach inercjalnych i stanowi maksymalną prędkość przekazywania energii oraz informacji.
```

## Zegar świetlny: jak z twierdzenia Pitagorasa wynika zwalniający czas

Aby zobaczyć, że spowolnienie czasu nie jest żadną magią, lecz nieuniknioną konsekwencją stałości $c$, wystarczy najprostszy eksperyment myślowy Einsteina – **zegar świetlny** (ang. *light clock*) – oraz znane z podstawówki twierdzenie Pitagorasa.

Zbudujmy zegar z dwóch luster: jedno leży na podłodze wagonu, a drugie wisi na suficie w odległości $h$. Między lustrami odbija się pojedynczy impuls światła. Jedno „tyknięcie” zegara to przelot błysku z dołu do góry.

```scene
model: fizyka/zegar-swietlny-einsteina
title: 'Jedno tyknięcie zegara świetlnego w dwóch układach'
caption: 'U góry to, co widzi pasażer, u dołu – osoba na peronie. Przyjmujemy wysokość zegara $3\text{ m}$, więc jedno tyknięcie trwa w wagonie $10\text{ ns}$. Z lewej stoi taki sam zegar na peronie. Rysunek zachowuje skalę, ruch jest zwolniony.'
height: 480
markers: false
controls:
  - { id: v, label: 'Prędkość wagonu v/c', type: slider, min: 0, max: 0.95, step: 0.01, value: 0.5 }
  - { id: trojkat, label: Boki trójkąta, type: toggle, value: false }
  - { id: dlugosc, label: Skrócenie długości, type: toggle, value: false }
steps:
  - title: Wagon stoi
    text: 'Gdy wagon stoi na stacji, oba widoki są takie same: błysk biegnie pionowo od podłogi do sufitu. Droga wynosi $c \cdot \Delta t_0 = 3\text{ m}$, a zegar na peronie tyka w tym samym tempie.'
    state: { v: 0, trojkat: false, dlugosc: false }
  - title: Wagon jedzie z połową prędkości światła
    text: 'Dla pasażera nic się nie zmienia. Z peronu widać, że w czasie lotu błysku górne lustro odjeżdża w prawo – światło musi je gonić po **skosie**. (Wagon jest też krótszy; wrócimy do tego niżej.)'
    focus: tor-ukosny
    state: { v: 0.5, trojkat: false, dlugosc: false }
  - title: Dłuższa droga, ta sama prędkość
    text: 'Skośna droga jest dłuższa niż $3\text{ m}$, a światło biegnie po niej z tą samą prędkością $c$. Musi więc lecieć dłużej: na zegarach peronu mija $\Delta t = 11{,}5\text{ ns}$, a nie $10\text{ ns}$. Zegar z lewej zdążył w tym czasie zacząć drugie tyknięcie.'
    state: { v: 0.5, trojkat: false, dlugosc: false }
  - title: Trójkąt prostokątny
    text: 'Pionowy bok to wysokość zegara $c \cdot \Delta t_0$, poziomy – droga wagonu $v \cdot \Delta t$, a przeciwprostokątna – droga światła $c \cdot \Delta t$. Sprawdź liczby: $3{,}46^2 = 3{,}00^2 + 1{,}73^2$. Z tego równania wynika $\Delta t = \gamma \cdot \Delta t_0$.'
    focus: trojkat
    state: { v: 0.5, trojkat: true, dlugosc: false }
  - title: 'Szybciej: 0,87 c'
    text: 'Wagon ucieka teraz tak szybko, że skośna droga jest dwa razy dłuższa od wysokości zegara: $\gamma \approx 2$. Zegar na peronie tyka dwa razy, zanim zegar w wagonie tyknie raz.'
    state: { v: 0.87, trojkat: true, dlugosc: false }
  - title: 'Blisko prędkości światła: 0,95 c'
    text: 'Czynnik Lorentza wynosi już $\gamma \approx 3{,}2$. Im bliżej $c$, tym bardziej trójkąt się kładzie i tym szybciej rośnie $\gamma$ – przy $v = c$ błysk nigdy nie dogoniłby lustra.'
    state: { v: 0.95, trojkat: true, dlugosc: false }
  - title: Twoja kolej
    text: 'Ustaw $v = 0{,}1\,c$ – to $30\,000\text{ km/s}$, ponad sto razy szybciej niż najszybsza sonda kosmiczna. O ile różni się $\gamma$ od jedynki? Dlatego w codziennym życiu czas wydaje się wspólny dla wszystkich.'
    state: { v: 0.1, trojkat: true, dlugosc: false }
parts:
  - id: zegar-wagon
    name: Zegar świetlny w wagonie
    text: 'Dwa lustra i błysk światła. Dla pasażera błysk biegnie pionowo, a tyknięcie trwa czas własny $\Delta t_0$.'
  - id: zegar-peron
    name: Zegar na peronie
    text: 'Taki sam zegar, który stoi na peronie. Pokazuje, ile razy tyka zegar spoczywający, zanim zegar w wagonie tyknie raz.'
  - id: tor-ukosny
    name: Droga światła widziana z peronu
    text: 'Lustro odjeżdża razem z wagonem, więc błysk biegnie po skosie. Ta droga ma długość $c \cdot \Delta t$.'
  - id: trojkat
    name: Trójkąt prostokątny
    text: 'Przyprostokątne $c \cdot \Delta t_0$ i $v \cdot \Delta t$, przeciwprostokątna $c \cdot \Delta t$. Twierdzenie Pitagorasa daje wzór na dylatację czasu.'
  - id: wagon
    name: Wagon
    text: 'Dla obserwatora na peronie jadący wagon jest krótszy wzdłuż kierunku ruchu: $L = \frac{L_0}{\gamma}$. Jego wysokość się nie zmienia.'
  - id: gamma
    name: Czynnik Lorentza
    text: 'Liczba $\gamma = \frac{1}{\sqrt{1 - v^2/c^2}}$ mówi, ile razy dłużej trwa tyknięcie poruszającego się zegara.'
```

```text
  WIDOK W WAGONIE (spoczynek)          WIDOK Z PERONU (wagon pedzi w prawo z predkoscia v)

        lustro gorne                   lustro gorne (t=0)         lustro gorne (t=dt)
        ============                   ============               ============
             ^                                                        / ^
             |                                                      /   |
       h = c * dt0                                        c * dt  /     | h = c * dt0
             |                                                  /       |
             |                                                /         |
        ============                   ============ ---------> ============
        lustro dolne                   lustro dolne  v * dt    lustro dolne
```

Prześledź krok po kroku, co widzą dwaj obserwatorzy – pasażer w wagonie i osoba stojąca na peronie.

```steps
title: Wyprowadzenie dylatacji czasu z twierdzenia Pitagorasa
steps:
  - icon: 🚆
    title: 'Czas własny w wagonie'
    text: 'Dla pasażera w wagonie światło biegnie idealnie pionowo z prędkością $c$. Jeśli ten przelot trwa czas własny $\Delta t_0$, to wysokość wagonu wynosi $h = c \cdot \Delta t_0$. Ponieważ kierunek pionowy jest prostopadły do ruchu pociągu, dla osoby na peronie wysokość wagonu ma dokładnie tę samą wartość $h$.'
  - icon: 🛤️
    title: 'Ukośny tor widziany z peronu'
    text: 'Dla obserwatora na peronie cały wagon pędzi w prawo z prędkością $v$. Zanim światło dotrze do sufitu (w czasie $\Delta t$ zmierzonym na peronie), górne lustro przesunie się w bok o drogę $v \cdot \Delta t$. Światło musi więc pokonać dłuższą, ukośną przeciwprostokątną o długości $c \cdot \Delta t$.'
  - icon: 📐
    title: 'Dłuższa droga przy tej samej prędkości c'
    text: 'To kluczowy moment! Skoro światło biegnie po **dłuższej** ukośnej drodze z **dokładnie tą samą** prędkością $c$, to dla obserwatora na peronie jedno tyknięcie zegara w wagonie musi trwać **dłużej**: $\Delta t > \Delta t_0$. Zegar w ruchu tyka wolniej!'
  - icon: 🧮
    title: 'Trójkąt prostokątny z toru światła'
    text: 'Z punktu widzenia osoby na peronie trzy odcinki tworzą trójkąt prostokątny: pionowa przyprostokątna ma długość $h = c \cdot \Delta t_0$, pozioma przyprostokątna (przesunięcie wagonu) wynosi $v \cdot \Delta t$, a ukośna przeciwprostokątna (droga błysku) ma długość $c \cdot \Delta t$. Z twierdzenia Pitagorasa wyprowadzimy teraz ścisły wzór.'
done: Rozumiem, skąd bierze się spowolnienie czasu
```

Wyprowadźmy krok po kroku ścisły wzór na **dylatację czasu** (ang. *time dilation*, z łac. *dilatare* – rozciągać):

```derivation
title: 'Wyprowadzenie: dylatacja czasu z twierdzenia Pitagorasa'
intro: 'Trójkąt prostokątny z toru błysku w zegarze świetlnym: przyprostokątne $c \cdot \Delta t_0$ (wysokość wagonu) i $v \cdot \Delta t$ (przesunięcie wagonu), przeciwprostokątna $c \cdot \Delta t$ (ukośna droga błysku widziana z peronu). Szukane: związek czasu zmierzonego na peronie $\Delta t$ z czasem własnym $\Delta t_0$.'
task: '\Delta t = \frac{\Delta t_0}{\sqrt{1 - \frac{v^2}{c^2}}}'
idea: 'Światło ma dla każdego obserwatora tę samą prędkość $c$, a z peronu widać, że biegnie dłuższą, ukośną drogą – więc biegnie dłużej. Twierdzenie Pitagorasa wiąże trzy boki trójkąta. Z otrzymanego równania wyznaczamy $\Delta t$ jak niewiadomą: zbieramy wyrazy z $\Delta t$ po jednej stronie, wyłączamy je przed nawias, dzielimy i pierwiastkujemy.'
steps:
  - eq: '(c \cdot \Delta t)^2 = (c \cdot \Delta t_0)^2 + (v \cdot \Delta t)^2'
    op: 'Podnosimy iloczyny do kwadratu'
    why: 'Kwadrat iloczynu to iloczyn kwadratów: $(c \cdot \Delta t)^2 = c^2 (\Delta t)^2$ – i tak samo w pozostałych nawiasach.'
  - eq: 'c^2 (\Delta t)^2 = c^2 (\Delta t_0)^2 + v^2 (\Delta t)^2'
    op: 'Odejmujemy $v^2 (\Delta t)^2$ od obu stron'
    why: 'Szukamy $\Delta t$, więc oba wyrazy z $\Delta t$ zbieramy po lewej stronie. Odejmując to samo od obu stron, zachowujemy równość – jak zdejmując ten sam odważnik z obu szalek wagi.'
  - eq: 'c^2 (\Delta t)^2 - v^2 (\Delta t)^2 = c^2 (\Delta t_0)^2'
    op: 'Wyłączamy $(\Delta t)^2$ przed nawias'
    why: 'Oba wyrazy po lewej mają wspólny czynnik $(\Delta t)^2$. Rozdzielność mnożenia działa w obie strony: $a \cdot x - b \cdot x = x \cdot (a - b)$. Szukana wielkość stoi teraz w jednym miejscu.'
  - eq: '(\Delta t)^2 (c^2 - v^2) = c^2 (\Delta t_0)^2'
    op: 'Dzielimy obie strony przez $c^2$'
    why: 'Po prawej $c^2$ się skraca. W nawiasie dostajemy $\frac{c^2 - v^2}{c^2} = 1 - \frac{v^2}{c^2}$ – porównanie prędkości wagonu z prędkością światła.'
  - eq: '(\Delta t)^2 \left(1 - \frac{v^2}{c^2}\right) = (\Delta t_0)^2'
    op: 'Dzielimy obie strony przez $\left(1 - \frac{v^2}{c^2}\right)$'
    why: 'Wolno, bo nie dzielimy przez zero: każde ciało porusza się wolniej niż światło, $v < c$, więc $\frac{v^2}{c^2} < 1$ i nawias jest dodatni.'
  - eq: '(\Delta t)^2 = \frac{(\Delta t_0)^2}{1 - \frac{v^2}{c^2}}'
    op: 'Pierwiastkujemy obie strony'
    why: 'Odstępy czasu są dodatnie, więc bierzemy dodatni pierwiastek. Pierwiastek z ilorazu to iloraz pierwiastków, a $\sqrt{(\Delta t_0)^2} = \Delta t_0$.'
final: '\Delta t = \frac{\Delta t_0}{\sqrt{1 - \frac{v^2}{c^2}}} = \gamma \cdot \Delta t_0'
result: 'Czas zmierzony przez obserwatora na peronie jest dłuższy od czasu własnego w wagonie: $\Delta t = \gamma \cdot \Delta t_0$, gdzie $\gamma = \frac{1}{\sqrt{1 - \frac{v^2}{c^2}}} > 1$.'
```

Wielkość $\gamma = \frac{1}{\sqrt{1 - \frac{v^2}{c^2}}}$ nazywamy **czynnikiem Lorentza** (ang. *Lorentz factor*). Dla każdej prędkości $v < c$ czynnik $\gamma$ jest większy od $1$. Dlaczego więc nie dostrzegamy spowolnienia czasu w pociągu czy samolocie? Bo przy prędkości samolotu $v = 300\text{ m/s}$ stosunek $\frac{v}{c}$ wynosi zaledwie $10^{-6}$, a jego kwadrat $\frac{v^2}{c^2} = 10^{-12}$! Czynnik $\gamma \approx 1{,}0000000000005$ różni się od jedynki dopiero na trzynastym miejscu po przecinku (o pół bilionowej części!). Efekt staje się wyraźny dopiero przy ułamkach prędkości światła albo w ultradokładnych zegarach atomowych.

```callout
kind: ciekawostka
title: A co widzi pasażer, gdy patrzy na zegar na peronie?
text: 'Skoro ruch jednostajny jest względny, pasażer w pociągu z pełnym prawem uznaje, że to peron mija go z prędkością $v$ – i obserwuje, że to zegar na peronie tyka wolniej! Nie ma tu sprzeczności, bo w układach inercjalnych zmienia się również ocena równoczesności zdarzeń w różnych miejscach (*relativity of simultaneity*). Symetria łamie się dopiero wtedy, gdy jeden z obserwatorów zawraca i przyspiesza (słynny **paradoks bliźniąt**, ang. *twin paradox*) – po powrocie młodsza jest ta osoba, która zmieniła układ odniesienia.'
```

## Skrócenie długości i twardy dowód z mionów kosmicznych

Czas i przestrzeń tworzą w fizyce jedną całość, dlatego dylatacja czasu wymusza drugie niezwykłe zjawisko: **skrócenie długości** (ang. *length contraction*). Wyobraź sobie dwa słupki ustawione na Ziemi w odległości spoczynkowej $L_0$ (symbol $L$ od ang. *Length*), między którymi przelatuje rakieta z prędkością $v$. Z punktu widzenia Ziemi przelot trwa $\Delta t = \frac{L_0}{v}$. Załoga rakiety mierzy tę samą względną prędkość $v$, ale na jej własnym zegarze upływa krótszy czas własny $\Delta t_0 = \frac{\Delta t}{\gamma}$. Zobaczmy, jak wynika stąd wzór na skrócenie długości:

```derivation
title: 'Wyprowadzenie: skrócenie długości'
intro: 'Dwa słupki stoją na Ziemi w odległości spoczynkowej $L_0$; rakieta przelatuje między nimi z prędkością $v$. Dla Ziemi przelot trwa $\Delta t$, a na zegarze rakiety – czas własny $\Delta t_0$. Szukane: odległość $L$ między słupkami zmierzona przez załogę.'
task: 'L = L_0 \sqrt{1 - \frac{v^2}{c^2}}'
idea: 'Ziemia i załoga zgadzają się co do prędkości względnej $v$, ale nie co do czasu przelotu: zegar rakiety odmierza krótszy czas własny. Droga to prędkość razy czas – więc dla załogi odległość między słupkami wychodzi krótsza.'
steps:
  - eq: 'L = v \cdot \Delta t_0'
    op: 'Podstawiamy $\Delta t_0 = \frac{\Delta t}{\gamma}$'
    why: 'Z dylatacji czasu: czas ziemski jest $\gamma$ razy dłuższy od czasu własnego rakiety, $\Delta t = \gamma \cdot \Delta t_0$. Po podzieleniu obu stron przez $\gamma$ mamy $\Delta t_0 = \frac{\Delta t}{\gamma}$.'
  - eq: 'L = \frac{v \cdot \Delta t}{\gamma}'
    op: 'Zastępujemy $v \cdot \Delta t$ długością spoczynkową $L_0$'
    why: 'Dla Ziemi słupki stoją w odległości $L_0$, a rakieta w czasie $\Delta t$ przebywa z prędkością $v$ dokładnie tę odległość: $v \cdot \Delta t = L_0$.'
  - eq: 'L = \frac{L_0}{\gamma}'
    op: 'Podstawiamy $\gamma = \frac{1}{\sqrt{1 - \frac{v^2}{c^2}}}$'
    why: 'Dzielenie przez ułamek to mnożenie przez jego odwrotność: $\frac{L_0}{\gamma} = L_0 \cdot \sqrt{1 - \frac{v^2}{c^2}}$. Pierwiastek jest mniejszy od $1$, więc $L < L_0$.'
final: 'L = L_0 \sqrt{1 - \frac{v^2}{c^2}}'
result: 'Każdy obiekt o długości spoczynkowej $L_0$, który porusza się względem obserwatora z prędkością $v$, ma wzdłuż kierunku ruchu krótszą długość $L = \frac{L_0}{\gamma}$.'
```

```scene
model: fizyka/zegar-swietlny-einsteina
title: 'Ten sam wagon widziany z peronu jest krótszy'
caption: 'Przerywany obrys to wagon w spoczynku ($L_0 = 12\text{ m}$). Skraca się tylko wymiar wzdłuż kierunku ruchu.'
height: 480
markers: false
controls:
  - { id: v, label: 'Prędkość wagonu v/c', type: slider, min: 0, max: 0.95, step: 0.01, value: 0.5 }
  - { id: dlugosc, label: Skrócenie długości, type: toggle, value: true }
  - { id: trojkat, label: Boki trójkąta, type: toggle, value: false }
steps:
  - title: Wagon w spoczynku
    text: 'Stojący wagon ma długość własną $L_0 = 12\text{ m}$ – pokrywa się z przerywanym obrysem.'
    state: { v: 0, dlugosc: true, trojkat: false }
  - title: 'Połowa prędkości światła'
    text: 'Dla osoby na peronie jadący wagon ma długość $L = \frac{L_0}{\gamma} = \frac{12\text{ m}}{1{,}15} \approx 10{,}4\text{ m}$. Wysokość zegara się nie zmieniła: wymiary prostopadłe do ruchu zostają takie same.'
    focus: wagon
    state: { v: 0.5, dlugosc: true, trojkat: false }
  - title: 'Dwa razy krótszy'
    text: 'Przy $v = 0{,}87\,c$ czynnik $\gamma \approx 2$: zegar w wagonie tyka dwa razy wolniej, a wagon jest dwa razy krótszy. Oba efekty opisuje ta sama liczba $\gamma$.'
    state: { v: 0.87, dlugosc: true, trojkat: false }
  - title: Kto ma rację?
    text: 'Pasażer zmierzy w swoim wagonie pełne $12\text{ m}$ – dla niego to peron jest skrócony. Każdy pomiar jest poprawny w swoim układzie odniesienia. Ustaw $v = 0{,}95\,c$ i odczytaj długość wagonu.'
    state: { v: 0.95, dlugosc: true, trojkat: false }
parts:
  - id: wagon
    name: Wagon
    text: 'Długość mierzona z peronu: $L = \frac{L_0}{\gamma}$. Przerywany obrys pokazuje długość własną $L_0$.'
  - id: gamma
    name: Czynnik Lorentza
    text: 'Ta sama liczba $\gamma$ wydłuża czas tyknięcia i skraca długość wagonu.'
```

Czy dylatację czasu i skrócenie długości da się zobaczyć bezpośrednio w przyrodzie? Tak – i to nad naszą głową w każdej sekundzie! Około $15\text{ km}$ nad powierzchnią Ziemi cząstki promieniowania kosmicznego zderzają się z atmosferą i wytwarzają nietrwałe cząstki elementarne zwane **mionami**. Mion w spoczynku żyje średnio zaledwie $\Delta t_0 \approx 2{,}2 \cdot 10^{-6}\text{ s}$ (dwie milionowe części sekundy). Nawet gdyby leciał niemal z prędkością światła, bez teorii względności zdążyłby przebyć średnio tylko:

$$
s_{\text{klas}} = c \cdot \Delta t_0
$$

$$
s_{\text{klas}} \approx 3 \cdot 10^8\text{ m/s} \cdot 2{,}2 \cdot 10^{-6}\text{ s} = 660\text{ m}
$$

Tymczasem na powierzchni Ziemi – $15\text{ km}$ niżej! – detektory rejestrują mnóstwo mionów. Jak to możliwe? Zjawisko tłumaczą dwa równoważne punkty widzenia dla szybkich mionów lecących np. z prędkością $v \approx 0{,}999\,c$ ($\gamma \approx 22$):
- **Z perspektywy obserwatora na Ziemi (dylatacja czasu)**: wewnętrzny zegar mionu biegnie dla nas około $22$ razy wolniej, więc średni czas jego życia wydłuża się do $\Delta t \approx 49\,\mu\text{s}$ – i bez trudu przelatuje on średnio blisko $15\text{ km}$ przez atmosferę.
- **Z perspektywy mionu (skrócenie długości)**: jego własny zegar tyka normalnie ($2{,}2\,\mu\text{s}$), ale to pędząca ku niemu atmosfera Ziemi ulega wzdłuż kierunku lotu $22$-krotnemu skróceniu – z $15\text{ km}$ kurczy się do około $\frac{15\,000\text{ m}}{22} \approx 680\text{ m}$, czyli dystansu porównywalnego ze zwykłym zasięgiem mionu!

## Ogólna teoria względności: winda Einsteina i zakrzywiona czasoprzestrzeń

Szczególna teoria względności opisywała tylko ruch ze stałą prędkością. Przez kolejne dziesięć lat Einstein zastanawiał się, jak włączyć do tego obrazu przyspieszenie i grawitację. Przełom przyniosła myśl, którą nazwał „najszczęśliwszą w życiu” – **zasada równoważności** (ang. *equivalence principle*).

Wyobraź sobie, że znajdujesz się w zamkniętej windzie bez okien. Upuszczasz klucze, a one spadają na podłogę z przyspieszeniem $9{,}81\text{ m/s}^2$. Czy potrafisz jakimkolwiek doświadczeniem wewnątrz kabiny rozstrzygnąć, czy winda stoi nieruchomo na Ziemi (gdzie działa grawitacja), czy też leci w pustej przestrzeni kosmicznej popychana silnikiem rakietowym z przyspieszeniem $a = 9{,}81\text{ m/s}^2$ ($a$ od ang. *acceleration*) w górę? Okazuje się, że **nie** – lokalnie (w małej kabinie, gdzie grawitację można uznać za jednorodną) oba te stany są fizycznie nierozróżnialne.

A teraz puść w tej windzie poziomą wiązkę laserową od lewej ściany do prawej. W przyspieszającej rakiecie podłoga zbliża się do promienia podczas jego lotu, więc obserwator w środku zobaczy, że tor światła **ugina się w dół**. Skoro grawitacja jest lokalnie równoważna przyspieszeniu, to **grawitacja również musi zakrzywiać tor światła**! Ale światło w próżni biegnie zawsze po najprostszej możliwej linii w danej geometrii (linii geodezyjnej). Jedyny logiczny wniosek wstrząsnął fizyką XX wieku: w pobliżu dużych mas sama **czasoprzestrzeń** (ang. *spacetime*) jest zakrzywiona!

```callout
kind: definicja
title: Ogólna teoria względności (general relativity, 1915)
text: 'Grawitacja nie jest tajemniczą siłą działającą natychmiastowo na odległość przez pustą przestrzeń, lecz przejawem **zakrzywienia czasoprzestrzeni** (ang. *spacetime curvature*) wywołanego obecnością masy i energii. Planety i promienie światła poruszają się po najprostszych możliwych torach w tak wygiętej geometrii.'
```

```callout
kind: uwaga
title: Pułapka popularnej analogii z kulą na trampolinie
text: 'Często pokazuje się grawitację jako ciężką kulę wgniatającą elastyczną gumę. To pomocny obrazek, ale pamiętaj o jego ograniczeniu: grawitacja zakrzywia nie tylko trójwymiarową przestrzeń, lecz **czterowymiarową czasoprzestrzeń** – w tym tempo upływu czasu! Im silniejsze pole grawitacyjne (bliżej masywnej planety, gwiazdy albo czarnej dziury), tym wolniej płynie czas (zjawisko **grawitacyjnej dylatacji czasu**).'
```

Ogólna teoria względności przewidziała zjawiska, które dziś obserwujemy rutynowo:
- **Soczewkowanie grawitacyjne** (ang. *gravitational lensing*): światło odległych galaktyk ugina się wokół masywnych gromad galaktyk jak w szklanej soczewce, tworząc kosmiczne łuki i zwielokrotnione obrazy.
- **Czarne dziury i horyzont zdarzeń** (ang. *black holes*, *event horizon*): w skrajnie zakrzywionej czasoprzestrzeni powstaje granica, za którą wszystkie tory prowadzą już tylko do wnętrza.
- **Fale grawitacyjne** (ang. *gravitational waves*): zderzające się czarne dziury wywołują zmarszczki samej czasoprzestrzeni pędzące z prędkością światła (zarejestrowane po raz pierwszy bezpośrednio w 2015 roku przez obserwatoria LIGO).
- **Korekta zegarów GPS**: na orbicie satelity poruszają się szybko, więc efekt **szczególnej teorii względności** spowalnia ich zegary o ok. $7\,\mu\text{s}$ na dobę. Jednak na wysokości $20\,200\text{ km}$ grawitacja Ziemi jest znacznie słabsza niż na powierzchni, więc efekt **ogólnej teorii względności** przyspiesza zegary na satelitach aż o ok. $45\,\mu\text{s}$ na dobę! Suma obu efektów daje dokładnie $+45 - 7 = +38\,\mu\text{s}$ dziennie – czyli owe $11{,}4\text{ km}$ błędu, od których zaczęła się nasza lekcja!

## Słowniczek fizyka: polski, angielski i symbole

| Pojęcie po polsku | Po angielsku | Symbol i pochodzenie |
| :--- | :--- | :--- |
| Prędkość światła w próżni | *Speed of light in vacuum* | $c$ (z łac. *celeritas* – szybkość) |
| Prędkość i przyspieszenie | *Velocity*, *Acceleration* | $v$ (od *velocity*), $a$ (od *acceleration*) |
| Czas / czas własny | *Time* / *Proper time* | $t$, $\Delta t_0$ (od *time*) |
| Długość / długość własna | *Length* / *Proper length* | $L$, $L_0$ (od *Length*) |
| Czynnik Lorentza | *Lorentz factor* | $\gamma = \frac{1}{\sqrt{1 - v^2/c^2}}$ (grecka *gamma*) |
| Dylatacja czasu | *Time dilation* | rozciągnięcie upływu czasu w ruchu lub silnej grawitacji |
| Skrócenie długości | *Length contraction* | skrócenie wymiaru wzdłuż kierunku ruchu |
| Zasada równoważności | *Equivalence principle* | lokalna nierozróżnialność grawitacji i przyspieszenia |
| Czasoprzestrzeń | *Spacetime* | czterowymiarowe połączenie przestrzeni i czasu |
| Soczewkowanie i fale grawitacyjne | *Gravitational lensing*, *Gravitational waves* | ugięcie światła wokół mas i zmarszczki czasoprzestrzeni |

## Zadania z rozwiązaniem

```reveal
title: 'Zadanie 1: Podróż kosmiczna z prędkością 0,6 c'
prompt: 'Rakieta przyszłości leci z prędkością $v = 0{,}6\,c$ względem Ziemi. Na zegarze wewnątrz statku upływa dokładnie $\Delta t_0 = 8\text{ lat}$. Oblicz czynnik Lorentza $\gamma$ oraz sprawdź, ile lat upłynie w tym samym czasie na Ziemi.'
hint: 'Najpierw oblicz stosunek $\frac{v^2}{c^2}$ dla $v = 0{,}6\,c$, a potem pierwiastek $\sqrt{1 - \frac{v^2}{c^2}}$.'
intro: 'Dane: $v = 0{,}6\,c$, czas własny $\Delta t_0 = 8\text{ lat}$. Szukane: czynnik Lorentza $\gamma$ i czas $\Delta t$, który upłynie na Ziemi.'
idea: 'Czynnik Lorentza $\gamma = \frac{1}{\sqrt{1 - \frac{v^2}{c^2}}}$ mówi, ile razy wolniej – z punktu widzenia Ziemi – tyka zegar w rakiecie. Prędkość jest podana jako część prędkości światła, więc $c$ się skraca i liczymy na samych liczbach.'
parts:
  - label: 'a) Czynnik Lorentza'
    task: '\gamma = \frac{1}{\sqrt{1 - \frac{v^2}{c^2}}}'
    steps:
      - eq: '\frac{v^2}{c^2} = \left(\frac{0{,}6\,c}{c}\right)^2 = (0{,}6)^2 = 0{,}36'
        op: 'Odejmujemy od $1$ i pierwiastkujemy'
        why: '$\frac{v^2}{c^2} = \left(\frac{v}{c}\right)^2$ – kwadrat ilorazu to iloraz kwadratów. W ilorazie $\frac{0{,}6\,c}{c}$ prędkość światła się skraca.'
      - eq: '\sqrt{1 - \frac{v^2}{c^2}} = \sqrt{1 - 0{,}36} = \sqrt{0{,}64} = 0{,}8'
        op: 'Odwracamy: $\gamma$ to $1$ podzielone przez ten pierwiastek'
        why: '$\sqrt{0{,}64} = 0{,}8$, bo $0{,}8 \cdot 0{,}8 = 0{,}64$.'
      - eq: '\gamma = \frac{1}{0{,}8}'
    final: '\gamma = 1{,}25'
  - label: 'b) Czas na Ziemi'
    task: '\Delta t = \gamma \cdot \Delta t_0'
    steps:
      - eq: '\Delta t = 1{,}25 \cdot 8\text{ lat}'
        op: 'Mnożymy: $1{,}25 \cdot 8 = 10$'
        why: 'Czas własny $8\text{ lat}$ odmierza zegar w statku. Dla Ziemi ten zegar tyka $1{,}25$ razy wolniej, więc na Ziemi upływa $1{,}25$ razy więcej czasu.'
    final: '\Delta t = 10\text{ lat}'
result: 'Czynnik Lorentza wynosi **$\gamma = 1{,}25$**. Podczas gdy załoga rakiety postarzeje się o $8\text{ lat}$, na Ziemi minie pełne **$10\text{ lat}$**.'
```

```reveal
title: 'Zadanie 2: Długość i czas pędzącego statku kosmicznego'
prompt: 'Statek kosmiczny ma w spoczynku długość własną $L_0 = 100\text{ m}$. Przelatuje obok stacji badawczej z prędkością $v = 0{,}8\,c$. Oblicz: (a) jaką długość $L$ statku zmierzą przyrządy na stacji, (b) ile sekund upłynie na stacji, gdy na zegarze pokładowym statku minie dokładnie jedna minuta ($\Delta t_0 = 60\text{ s}$).'
hint: 'Oblicz najpierw pierwiastek $\sqrt{1 - \frac{v^2}{c^2}}$ dla $v = 0{,}8\,c$. Pamiętaj: długość mnożysz przez ten pierwiastek (skraca się), a czas przez ten pierwiastek dzielisz (wydłuża się).'
intro: 'Dane: $L_0 = 100\text{ m}$, $v = 0{,}8\,c$, czas własny $\Delta t_0 = 60\text{ s}$. Szukane: (a) długość statku $L$ zmierzona na stacji, (b) czas $\Delta t$, który upłynie na stacji.'
idea: 'Oba efekty zależą od tego samego pierwiastka $\sqrt{1 - \frac{v^2}{c^2}}$, mniejszego od $1$. Długość wzdłuż kierunku ruchu się skraca – mnożymy ją przez ten pierwiastek. Czas na stacji się wydłuża – czas własny przez ten pierwiastek dzielimy.'
parts:
  - label: '(a) Długość statku'
    task: 'L = L_0 \sqrt{1 - \frac{v^2}{c^2}}'
    steps:
      - eq: '\sqrt{1 - \frac{v^2}{c^2}} = \sqrt{1 - (0{,}8)^2} = \sqrt{1 - 0{,}64} = \sqrt{0{,}36} = 0{,}6'
        op: 'Podstawiamy pierwiastek do wzoru na długość'
        why: 'Dla $v = 0{,}8\,c$ iloraz $\frac{v}{c} = 0{,}8$, a $(0{,}8)^2 = 0{,}64$. Pierwiastek z $0{,}36$ to $0{,}6$, bo $0{,}6 \cdot 0{,}6 = 0{,}36$.'
      - eq: 'L = 100\text{ m} \cdot 0{,}6'
    final: 'L = 60\text{ m}'
  - label: '(b) Czas na stacji'
    task: '\Delta t = \frac{\Delta t_0}{\sqrt{1 - \frac{v^2}{c^2}}}'
    steps:
      - eq: '\Delta t = \frac{60\text{ s}}{0{,}6}'
        op: 'Dzielimy: $60 : 0{,}6 = 600 : 6 = 100$'
        why: 'Pierwiastek $0{,}6$ bierzemy z podpunktu (a). Zegar pokładowy odmierza czas własny; dla stacji tyka wolniej, więc na stacji upływa więcej czasu – dzielenie przez liczbę mniejszą od $1$ daje wynik większy.'
    final: '\Delta t = 100\text{ s}'
result: '(a) Przyrządy na stacji zmierzą długość statku **$L = 60\text{ m}$** – skrócił się ze $100\text{ m}$. (b) Jednej minucie na pokładzie statku odpowiada na stacji aż **$\Delta t = 100\text{ s}$**.'
```

```match
title: Połącz zjawisko relatywistyczne z jego dowodem lub wyjaśnieniem
task: Dopasuj każdą parę.
pairs:
  - { left: 'Stałość prędkości światła $c$', right: 'Światło w próżni ma prędkość ok. 300 000 km/s niezależnie od ruchu źródła i obserwatora' }
  - { left: 'Dylatacja czasu (*time dilation*)', right: 'Zegar świetlny w pędzącym pociągu tyka wolniej dla obserwatora na peronie' }
  - { left: 'Skrócenie długości (*length contraction*)', right: 'Z perspektywy pędzącego mionu atmosfera Ziemi ma znacznie mniejszą grubość' }
  - { left: 'Zasada równoważności (*equivalence principle*)', right: 'W zamkniętej windzie nie da się odróżnić grawitacji od jednostajnego przyspieszenia rakiety' }
  - { left: 'Soczewkowanie grawitacyjne (*gravitational lensing*)', right: 'Zakrzywiona czasoprzestrzeń wokół masywnej galaktyki ugina promienie światła jak soczewka' }
```

## Sprawdź się

```quiz
title: Sprawdź, jak dobrze rozumiesz teorie względności
questions:
  - question: 'Dlaczego w eksperymencie myślowym z zegarem świetlnym jedno tyknięcie w pędzącym wagonie trwa dłużej z punktu widzenia osoby na peronie?'
    options:
      - text: 'Ponieważ dla osoby na peronie błysk światła przebywa dłuższą, ukośną drogę, a mimo to porusza się dokładnie z tą samą prędkością $c$.'
        correct: true
      - text: 'Ponieważ w pędzącym wagonie prędkość światła maleje proporcjonalnie do prędkości pociągu.'
        feedback: 'Wręcz przeciwnie! Fundamentem teorii Einsteina jest to, że prędkość światła $c$ w próżni nigdy nie maleje i jest taka sama dla każdego obserwatora.'
      - text: 'Ponieważ opór powietrza w wagonie hamuje fotony.'
        feedback: 'Zegar świetlny działa w próżni; spowolnienie wynika z samej geometrii przestrzeni i czasu.'
  - question: 'Miony z górnych warstw atmosfery docierają do powierzchni Ziemi, choć przy swoim krótkim czasie życia w spoczynku powinny się rozpaść po kilkuset metrach. Jak tłumaczy to szczególna teoria względności z punktu widzenia samego mionu?'
    options:
      - text: 'Czas mionu płynie dla niego normalnie, ale pędząca ku niemu atmosfera Ziemi ulega silnemu skróceniu długości.'
        correct: true
      - text: 'Mion porusza się z prędkością dziesięciokrotnie większą od prędkości światła $c$.'
        feedback: 'Żadna cząstka mająca masę nie może osiągnąć ani przekroczyć prędkości światła $c$.'
      - text: 'Grawitacja Ziemi wyłącza rozpad promieniotwórczy mionów.'
        feedback: 'Decydującym zjawiskiem jest tu ruch z prędkością bliską $c$ (skrócenie długości w układzie mionu, a dylatacja czasu w układzie Ziemi).'
  - question: 'W systemie GPS działają jednocześnie dwa efekty relatywistyczne: szybki ruch satelity (STW) oraz słabsza grawitacja na orbicie (OTW). Jak wpływają one na tempo zegara satelitarnego względem zegara na Ziemi?'
    options:
      - text: 'Ruch go spowalnia (ok. -7 mikrosekund na dobę), ale słabsza grawitacja go przyspiesza (ok. +45 mikrosekund na dobę), więc łącznie spieszy się o ok. 38 mikrosekund dziennie.'
        correct: true
      - text: 'Oba efekty dokładnie się znoszą do zera, więc GPS nie wymaga żadnych poprawek Einsteina.'
        feedback: 'Efekt grawitacyjny jest na orbicie GPS znacznie silniejszy niż efekt prędkości – bez korekty błąd rósłby o ponad 11 km dziennie.'
      - text: 'Słabsza grawitacja na orbicie spowalnia zegar satelity aż do zatrzymania.'
        feedback: 'Jest odwrotnie: to silniejsza grawitacja (bliżej masy) spowalnia czas, więc wyżej nad Ziemią czas płynie szybciej.'
  - question: 'Jeśli cząstka pędzi z prędkością $v = 0{,}6\,c$ (dla której $\sqrt{1 - v^2/c^2} = 0{,}8$), to jak zmienia się czas jej życia mierzony w laboratorium względem czasu życia w spoczynku $\Delta t_0$?'
    options:
      - text: 'Wydłuża się i wynosi $1{,}25 \cdot \Delta t_0$.'
        correct: true
      - text: 'Skraca się i wynosi $0{,}8 \cdot \Delta t_0$.'
        feedback: 'Zegar w ruchu tyka wolniej, więc czas życia w laboratorium wydłuża się – dzielimy $\Delta t_0$ przez $0{,}8$, a nie mnożymy.'
      - text: 'Nie zmienia się, bo $0{,}6\,c$ to za mała prędkość na efekty relatywistyczne.'
        feedback: 'Przy $60\%$ prędkości światła efekty relatywistyczne wynoszą już aż $25\%$!'
    explanation: |
      Korzystamy ze wzoru na dylatację czasu:

      $$
      \Delta t = \frac{\Delta t_0}{\sqrt{1 - \frac{v^2}{c^2}}}
      $$

      Podstawiamy wartość pierwiastka równą $0{,}8$:

      $$
      \Delta t = \frac{\Delta t_0}{0{,}8} = 1{,}25 \cdot \Delta t_0
      $$
```

## Podsumowanie

- Fundamentem **szczególnej teorii względności** (*special relativity*) jest doświadczalny fakt, że **prędkość światła w próżni** ($c \approx 300\,000\text{ km/s}$) jest jednakowa dla każdego obserwatora w układzie inercjalnym.
- Bezpośrednim skutkiem stałości $c$ są **dylatacja czasu** ($\Delta t = \gamma \Delta t_0$) oraz **skrócenie długości** ($L = L_0 / \gamma$), świetnie potwierdzone m.in. przez miony kosmiczne docierające do powierzchni Ziemi.
- **Ogólna teoria względności** (*general relativity*) wychodzi od **zasady równoważności** grawitacji i przyspieszenia i opisuje grawitację jako **zakrzywienie czasoprzestrzeni** przez masę i energię.
- W silniejszym polu grawitacyjnym czas płynie wolniej, a światło ugina się wokół wielkich mas (**soczewkowanie grawitacyjne**).
- Codzienna dokładność **nawigacji GPS** dowodzi prawdziwości obu teorii Einsteina naraz: bez korekty $+38\,\mu\text{s/dobę}$ błąd położenia rósłby o ponad $11\text{ km}$ każdego dnia.
