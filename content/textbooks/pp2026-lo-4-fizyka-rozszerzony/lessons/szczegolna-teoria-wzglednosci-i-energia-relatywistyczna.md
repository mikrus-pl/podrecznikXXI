---
title: 'Szczególna teoria względności: stałość c, czynnik Lorentza i energia relatywistyczna'
requirements: ["XII.1", "XII.2", "XII.3", "XII.4"]
minutes: 50
status: recenzja
goals:
  - wyjaśnisz oba postulaty szczególnej teorii względności oraz graniczny charakter prędkości światła c dla przekazu energii i informacji,
  - wyprowadzisz czynnik Lorentza γ i wzór na dylatację czasu z modelu zegara świetlnego i zastosujesz je w analizie ruchu szybkich cząstek,
  - zinterpretujesz równoważność masy i energii (E₀ = mc²) oraz obliczysz zmianę masy towarzyszącą wymianie energii,
  - wyznaczysz energię całkowitą i relatywistyczną energię kinetyczną cząstek poruszających się z prędkościami bliskimi c oraz porównasz je z mechaniką klasyczną.
keywords: [szczególna teoria względności, postulaty Einsteina, stałość prędkości światła, zegar świetlny, dylatacja czasu, czynnik Lorentza, energia spoczynkowa, równoważność masy i energii, energia relatywistyczna]
---

## Co się stanie, gdy włączysz latarkę w pociągu jadącym z połową prędkości światła?

W mechanice klasycznej odpowiedź wydaje się banalna. Jeśli stoisz w pociągu jadącym $30\ \text{m/s}$ i rzucisz piłkę do przodu z prędkością $20\ \text{m/s}$ względem wagonu, to osoba na peronie zmierzy prostą sumę: $30 + 20 = 50\ \text{m/s}$. Zastosujmy tę samą intuicję do błysku latarki wysłanego z rakiety lecącej z prędkością $0{,}5\,c$: zdrowy rozsądek podpowiada, że obserwator w spoczynku powinien zmierzyć prędkość światła równą $1{,}5\,c$.

A jednak **przyroda robi coś zupełnie innego**: zarówno pasażer w rakiecie, jak i obserwator stojący na Ziemi zmierzą dokładnie tę samą wartość $c = 299\,792\,458\ \text{m/s}$! Przełomowe doświadczenie Alberta Michelsona i Edwarda Morleya z 1887 roku pokazało, że prędkość światła nie zmienia się nawet wtedy, gdy Ziemia pędzi wokół Słońca z prędkością $30\ \text{km/s}$ raz w jedną, raz w przeciwną stronę. W 1905 roku Albert Einstein potraktował ten fakt nie jako kłopotliwą anomalię, lecz jako fundament nowej fizyki – **szczególnej teorii względności (STW)**. Skoro prędkość światła $c = \frac{\text{droga}}{\text{czas}}$ musi być taka sama dla każdego obserwatora, to **czas i przestrzeń nie mogą być absolutne**!

```recap
title: Zanim zaczniesz – przypomnij sobie układy inercjalne, energię kinetyczną i eV
prompt: Otwórz wybraną kartę, jeśli chcesz odświeżyć podstawy mechaniki klasycznej przed wejściem w fizykę relatywistyczną.
tabs:
  - label: Układy inercjalne i Galileusz
    text: 'Układ inercjalny to układ, w którym ciało niepoddane działaniu sił spoczywa lub porusza się ruchem jednostajnym prostoliniowym. Każdy układ poruszający się względem inercjalnego ze stałą prędkością $\vec{v} = \text{const}$ również jest inercjalny.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/uklady-inercjalne-nieinercjalne-i-sila-bezwladnosci
    linkLabel: Otwórz lekcję o układach inercjalnych
  - label: Klasyczna energia kinetyczna
    text: 'Dla małych prędkości ($v \ll c$) praca wykonana nad ciałem zamienia się w energię kinetyczną $E_k = \frac{1}{2} m v^2$. W tej lekcji zobaczysz, dlaczego ten wzór przestaje wystarczać przy dużych prędkościach.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/energia-mechaniczna-twierdzenie-o-pracy-i-tarcie
    linkLabel: Otwórz lekcję o pracy i energii mechanicznej
  - label: Jednostki eV i MeV
    text: 'W fizyce cząstek elementarnych energie podajemy najczęściej w elektronowoltach i megaelektronowoltach: $1\ \text{eV} = 1{,}602 \cdot 10^{-19}\ \text{J}$, $1\ \text{MeV} = 10^6\ \text{eV} = 1{,}602 \cdot 10^{-13}\ \text{J}$.'
    link: /lekcja/pp2026-lo-3-fizyka-rozszerzony/potencjal-napiecie-praca-w-polu-i-elektronowolt
    linkLabel: Otwórz lekcję o elektronowolcie
```

## Dwa postulaty Einsteina i granica prędkości przekazu informacji

Cała szczególna teoria względności wypływa z zaledwie dwóch prostych, ale niezwykle głębokich zasad.

```callout
kind: definicja
title: Dwa postulaty szczególnej teorii względności (1905)
text: |
  1. **Zasada względności Einsteina:** wszystkie prawa fizyki (mechaniki, elektromagnetyzmu, optyki, fizyki jądrowej) mają dokładnie taką samą postać we wszystkich układach odniesienia poruszających się względem siebie ruchem jednostajnym prostoliniowym (w **układach inercjalnych**). Żadne doświadczenie wykonane w zamkniętym laboratorium nie pozwala stwierdzić, czy spoczywa ono, czy leci ze stałą prędkością.
  2. **Zasada stałości prędkości światła:** prędkość światła w próżni ma we wszystkich układach inercjalnych dokładnie tę samą wartość:

     $$
     c = 299\,792\,458\ \text{m/s} \approx 3{,}00 \cdot 10^8\ \text{m/s}
     $$

     i **nie zależy ani od ruchu źródła światła, ani od ruchu obserwatora**.
```

Bezpośrednią konsekwencją tych postulatów jest fundamentalna bariera przyrody: **prędkość światła w próżni $c$ jest maksymalną prędkością, z jaką może poruszać się materia oraz z jaką można przekazać energię lub informację**.

```callout
kind: uwaga
title: Czy plamka lasera na Księżycu lub splątanie kwantowe łamią ograniczenie c?
text: |
  Czasem można usłyszeć o „zjawiskach szybszych niż światło” – przyjrzyjmy się dwóm najsłynniejszym pozorom:
  - **Plamka lasera przesuwana po tarczy Księżyca:** jeśli szybko obrócimy wskaźnik laserowy wycelowany w Księżyc (odległy o $384\,000\ \text{km}$), świetlny punkt na jego powierzchni może przemieścić się z jednego krateru do drugiego szybciej niż $c$. **Nic jednak nie leci między kraterami!** Punkt $A$ i punkt $B$ oświetlają zupełnie inne, niezależne fotony wysłane wcześniej z Ziemi z prędkością $c$ – z krateru $A$ do krateru $B$ nie da się tą plamką przesłać żadnego sygnału.
  - **Splątanie kwantowe:** pomiar stanu jednej z pary splątanych cząstek natychmiast koreluje z wynikiem pomiaru na drugiej, odległej cząstce. Wynik każdego pojedynczego pomiaru jest jednak całkowicie losowy, więc bez wysłania dodatkowej klasycznej wiadomości (co najwyżej z prędkością $c$) nie da się przekazać tą drogą ani jednego bitu informacji!
```

## Zegar świetlny, czynnik Lorentza i dylatacja czasu

Jak sama stałość prędkości światła wymusza zwolnienie biegu czasu w poruszającym się układzie? Zbudujmy w myślach najprostszy możliwy zegar – **zegar świetlny**: dwa równoległe lustra umieszczone na podłodze i suficie wagonu w odległości $H$. Jedno „tyknięcie” zegara to przelot impulsu światła z dolnego lustra do górnego.

Prześledź tę sytuację krok po kroku w interaktywnej scenie z perspektywy pasażera w wagonie oraz osoby stojącej na peronie.

```scene
experiment: 'Porównaj drogę światła w zegarze i z perspektywy obserwatora na zewnątrz. Która droga jest przeciwprostokątną?'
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

Wyprowadźmy teraz wzór na czynnik Lorentza $\gamma$ i dylatację czasu czysto algebraicznie, bez najmniejszego skrótu myślowego!

```recap
title: Twierdzenie Pitagorasa i przekształcanie równań z pierwiastkami
prompt: Rozwiń kartę, jeśli chcesz przypomnieć sobie wyłączanie wspólnego czynnika przed nawias i rozwiązywanie równań z kwadratem szukanej wielkości.
tabs:
  - label: Potęgi, pierwiastki i wyłączanie czynnika
    text: 'Z równania $a^2 x^2 - b^2 x^2 = d^2$ wyłączamy $x^2$ przed nawias: $(a^2 - b^2) x^2 = d^2$, dzielimy przez $(a^2 - b^2)$ i wyciągamy pierwiastek dla $x > 0$: $x = \frac{d}{\sqrt{a^2 - b^2}}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki
    linkLabel: Otwórz lekcję o potęgach i pierwiastkach
  - label: Trójkąt prostokątny
    text: 'W trójkącie prostokątnym kwadrat przeciwprostokątnej jest równy sumie kwadratów obu przyprostokątnych: $s_{\text{przec}}^2 = s_1^2 + s_2^2$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: Otwórz lekcję o trójkącie prostokątnym
```

1. **W układzie wagonu:** błysk pokonuje pionową odległość $H$ z prędkością $c$ w czasie własnym $\Delta t_0$, więc $H = c \, \Delta t_0$.
2. **W układzie peronu:** wagon przesuwa się poziomo o odcinek $v \, \Delta t$, a błysk biegnie po przeciwprostokątnej trójkąta prostokątnego z dokładnie tą samą prędkością $c$, więc długość przeciwprostokątnej wynosi $c \, \Delta t$ (wysokość $H$, prostopadła do kierunku ruchu, pozostaje niezmieniona).
3. **Z twierdzenia Pitagorasa dla tego trójkąta:**

   $$
   (c \, \Delta t)^2 = (c \, \Delta t_0)^2 + (v \, \Delta t)^2
   $$

4. Przenosimy wyraz z $\Delta t$ na lewą stronę i wyłączamy $(\Delta t)^2$ przed nawias:

   $$
   c^2 (\Delta t)^2 - v^2 (\Delta t)^2 = c^2 (\Delta t_0)^2 \implies (c^2 - v^2) (\Delta t)^2 = c^2 (\Delta t_0)^2
   $$

5. Dzielimy obie strony przez $c^2$:

   $$
   \left(1 - \frac{v^2}{c^2}\right) (\Delta t)^2 = (\Delta t_0)^2
   $$

6. Dzielimy przez $\left(1 - \frac{v^2}{c^2}\right) > 0$ (dla $v < c$) i wyciągamy dodatni pierwiastek kwadratowy:

   $$
   \Delta t = \frac{\Delta t_0}{\sqrt{1 - \frac{v^2}{c^2}}} = \gamma \, \Delta t_0
   $$

```callout
kind: definicja
title: Czynnik Lorentza γ i dylatacja czasu
text: |
  Bezwymiarowy **czynnik Lorentza $\gamma$** dla obiektu poruszającego się z prędkością $v < c$ wynosi:

  $$
  \gamma = \frac{1}{\sqrt{1 - \frac{v^2}{c^2}}} \ge 1
  $$

  Odstęp czasu $\Delta t$ zmierzony między dwoma zdarzeniami w układzie, względem którego zegar się porusza, jest dłuższy od **czasu własnego $\Delta t_0$** (zmierzonego jednym zegarem w układzie, w którym oba zdarzenia zachodzą w tym samym miejscu):

  $$
  \Delta t = \gamma \, \Delta t_0
  $$

  Zwróć uwagę: zjawisko to **nie** jest usterką zegara świetlnego! Ponieważ wszystkie prawa fizyki (biologiczne, chemiczne, jądrowe) podlegają zasadzie względności, dokładnie tak samo wolniej biegnie czas atomowy, bicie serca pasażera i rozpad nietrwałych cząstek elementarnych. Równolegle długości obiektów wzdłuż kierunku ruchu ulegają **skróceniu Lorentza**: $L = \frac{L_0}{\gamma}$.
```

## Równoważność masy i energii: energia spoczynkowa E₀ = mc²

Zastosowanie postulatów Einsteina do zasad zachowania energii i pędu doprowadziło do najsłynniejszego wzoru w historii nauki: **równoważności masy i energii**.

```callout
kind: definicja
title: Energia spoczynkowa oraz równoważność masy i energii
text: |
  Każde ciało o niezmienniczej masie spoczynkowej $m$ nawet w całkowitym spoczynku ($v = 0$) posiada **energię spoczynkową $E_0$**:

  $$
  E_0 = m c^2 \qquad \left[\text{kg}\cdot\frac{\text{m}^2}{\text{s}^2} = \text{J}\right]
  $$

  Ogólniej – każda zmiana energii wewnętrznej układu $\Delta E$ (np. dostarczenie ciepła, ściśnięcie sprężyny, wyemitowanie promieniowania czy przemiana jądrowa) jest ściśle równoważna zmianie jego masy spoczynkowej $\Delta m$:

  $$
  \Delta E = \Delta m \cdot c^2 \iff \Delta m = \frac{\Delta E}{c^2}
  $$
```

Pomyśl o tym fizycznie: gdy podgrzewasz żelazko albo ściskasz stalową sprężynę, zwiększasz jej energię wewnętrzną o $\Delta E > 0$, więc **jej masa spoczynkowa naprawdę minimalnie rośnie** o $\Delta m = \frac{\Delta E}{c^2}$! Dlaczego na co dzień nigdy tego nie zauważamy? Ponieważ czynnik $c^2 = 9{,}00 \cdot 10^{16}\ \text{m}^2/\text{s}^2$ w mianowniku jest astronomicznie wielki! Dostarczenie $1\ \text{MJ}$ ciepła zwiększa masę zaledwie o $\Delta m \approx 1{,}1 \cdot 10^{-11}\ \text{kg}$ (sto razy mniej niż masa drobnego ziarenka piasku). Dopiero w reakcjach jądrowych i w anihilacji cząstek, gdzie uwalniane są gigantyczne energie na jeden atom, ten sam przelicznik $c^2$ staje się głównym źródłem energii gwiazd i reaktorów!

## Energia całkowita i relatywistyczna energia kinetyczna

Gdy ciało o masie spoczynkowej $m$ zaczyna poruszać się z prędkością $v$, jego całkowita energia relatywistyczna rośnie proporcjonalnie do czynnika Lorentza $\gamma$.

```recap
title: Praca i przyrost energii kinetycznej – punkt wyjścia do relatywistyki
prompt: Rozwiń kartę, jeśli chcesz przypomnieć sobie związek pracy z energią kinetyczną oraz notację naukową.
tabs:
  - label: Praca a energia kinetyczna
    text: 'Praca siły wypadkowej wykonana nad ciałem ruszającym ze spoczynku jest równa jego energii kinetycznej: $W = E_k$. W fizyce relatywistycznej ta zasada nadal działa, ale wyrażenie na $E_k(v)$ ma nową postać!'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/energia-mechaniczna-twierdzenie-o-pracy-i-tarcie
    linkLabel: Otwórz lekcję o pracy i energii
  - label: Notacja naukowa i jednostki SI
    text: 'W obliczeniach z $c = 3{,}00 \cdot 10^8\ \text{m/s}$ często pojawia się $c^2 = 9{,}00 \cdot 10^{16}\ \text{m}^2/\text{s}^2$. Zawsze pilnuj potęg dziesięciu i konwersji $\text{MeV} \leftrightarrow \text{J}$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/jednostki-szacowanie-i-niepewnosci-pomiarowe
    linkLabel: Otwórz lekcję o jednostkach i notacji naukowej
```

```callout
kind: definicja
title: Energia całkowita i relatywistyczna energia kinetyczna
text: |
  Dla swobodnej cząstki o masie spoczynkowej $m$ poruszającej się z prędkością $v < c$:

  1. **Energia całkowita $E$:**

     $$
     E = \gamma m c^2 = \frac{m c^2}{\sqrt{1 - \frac{v^2}{c^2}}}
     $$

  2. **Relatywistyczna energia kinetyczna $E_k$** (nadwyżka energii całkowitej ponad energię spoczynkową $E_0 = m c^2$):

     $$
     E_k = E - E_0 = (\gamma - 1) m c^2 = m c^2 \left(\frac{1}{\sqrt{1 - \frac{v^2}{c^2}}} - 1\right)
     $$
```

Dwie kluczowe konsekwencje tego wzoru zasługują na szczególne zapamiętanie:
1. **Zgodność z mechaniką klasyczną dla $v \ll c$:** gdy stosunek $\frac{v}{c}$ jest bardzo mały, zachodzi przybliżenie $\frac{1}{\sqrt{1 - v^2/c^2}} \approx 1 + \frac{1}{2}\frac{v^2}{c^2}$. Po podstawieniu do $E_k = (\gamma - 1) m c^2$ otrzymujemy dokładnie klasyczny wzór $E_k \approx \frac{1}{2} m v^2$! Mechanika Newtona nie jest „fałszywa” – jest znakomitym przybliżeniem STW dla małych prędkości.
2. **Dlaczego cząstki o masie $m > 0$ nie można rozpędzić do prędkości $c$?** Gdy prędkość $v$ zbliża się do $c$, mianownik $\sqrt{1 - \frac{v^2}{c^2}}$ dąży do zera, więc $\gamma \to \infty$ i energia kinetyczna $E_k \to \infty$. Rozpędzenie nawet jednego elektronu do prędkości równej dokładnie $c$ wymagałoby **nieskończonej ilości energii**! (We współczesnej fizyce $m$ oznacza stałą masę spoczynkową cząstki – nie mówimy już o „masie rosnącej z prędkością”, ponieważ wzrost oporu przed dalszym rozpędzaniem wynika wprost z czynnika $\gamma$ w energii $E = \gamma m c^2$ i pędzie $p = \gamma m v$.)

Przeliczmy teraz trzy wzorcowe przykłady – od słynnych pitagorejskich prędkości $0{,}6\,c$ i $0{,}8\,c$ po miony kosmiczne docierające do powierzchni Ziemi.

```derivation
title: 'Przykład 1 – czynnik Lorentza oraz energie elektronu dla v = 0,60 c i v = 0,80 c'
intro: 'Energia spoczynkowa elektronu wynosi $E_{0,e} = m_e c^2 = 0{,}511\ \text{MeV}$. Oblicz czynnik Lorentza $\gamma$, energię całkowitą $E$ oraz relatywistyczną energię kinetyczną $E_k$ elektronu (w $\text{MeV}$) dla dwóch prędkości: a) $v_1 = 0{,}60\,c$, b) $v_2 = 0{,}80\,c$. W obu przypadkach porównaj wynik z klasycznym wzorem $E_{k,\text{klas}} = \frac{1}{2} m_e v^2 = \frac{1}{2} E_{0,e} \left(\frac{v}{c}\right)^2$.'
idea: 'Liczby $0{,}6$ i $0{,}8$ tworzą z jedynką klasyczny trójkąt pitagorejski $3\text{–}4\text{–}5$ ($0{,}6^2 + 0{,}8^2 = 1$), dzięki czemu pierwiastek $\sqrt{1 - v^2/c^2}$ wychodzi bez żadnego przybliżenia!'
parts:
  - label: 'a) Prędkość v₁ = 0,60 c'
    task: '\gamma_1 = \,?,\quad E_1 = \,?,\quad E_{k,1} = \,?'
    steps:
      - text: 'Obliczamy czynnik Lorentza $\gamma_1$ dla $\frac{v_1}{c} = 0{,}60$:'
        eq: '\begin{gathered} \gamma_1 = \frac{1}{\sqrt{1 - (0{,}60)^2}} = \frac{1}{\sqrt{1 - 0{,}36}} \\ = \frac{1}{\sqrt{0{,}64}} = \frac{1}{0{,}80} = \frac{5}{4} = 1{,}25 \end{gathered}'
        op: 'Obliczamy energię całkowitą $E_1 = \gamma_1 E_{0,e}$ oraz kinetyczną $E_{k,1} = (\gamma_1 - 1) E_{0,e}$'
        why: 'Zapis w megaelektronowoltach pozwala od razu pomnożyć bezwymiarowe liczby $\gamma_1$ i $(\gamma_1 - 1)$ przez $E_{0,e} = 0{,}511\ \text{MeV}$.'
      - eq: '\begin{gathered} E_1 = 1{,}25 \cdot 0{,}511\ \text{MeV} \approx 0{,}639\ \text{MeV} \\ E_{k,1} = 0{,}25 \cdot 0{,}511\ \text{MeV} \approx 0{,}128\ \text{MeV} \end{gathered}'
        op: 'Dla porównania zapisujemy klasyczną energię kinetyczną $E_{k,\text{klas},1} = \frac{1}{2} E_{0,e} \left(\frac{v_1}{c}\right)^2$'
        why: 'Korzystamy z tożsamości $\frac{1}{2} m_e v_1^2 = \frac{1}{2} (m_e c^2) \left(\frac{v_1}{c}\right)^2 = \frac{1}{2} E_{0,e} \cdot 0{,}36$.'
      - eq: 'E_{k,\text{klas},1} = 0{,}18 \cdot 0{,}511\ \text{MeV}'
        op: 'Wykonujemy mnożenie ($\approx 0{,}092\ \text{MeV}$) i porównujemy wynik z wartością relatywistyczną $E_{k,1} \approx 0{,}128\ \text{MeV}$'
        why: 'Wzór klasyczny zaniża energię kinetyczną o $\frac{0{,}1278 - 0{,}0920}{0{,}1278} \approx 28\%$!'
    final: '\begin{gathered} \gamma_1 = 1{,}25,\quad E_1 \approx 0{,}639\ \text{MeV},\quad E_{k,1} \approx 0{,}128\ \text{MeV} \\ (E_{k,\text{klas},1} \approx 0{,}092\ \text{MeV}\text{ – zaniżenie o } 28\%) \end{gathered}'
  - label: 'b) Prędkość v₂ = 0,80 c'
    task: '\gamma_2 = \,?,\quad E_2 = \,?,\quad E_{k,2} = \,?'
    steps:
      - text: 'Obliczamy czynnik Lorentza $\gamma_2$ dla $\frac{v_2}{c} = 0{,}80$:'
        eq: '\begin{gathered} \gamma_2 = \frac{1}{\sqrt{1 - (0{,}80)^2}} = \frac{1}{\sqrt{1 - 0{,}64}} \\ = \frac{1}{\sqrt{0{,}36}} = \frac{1}{0{,}60} = \frac{5}{3} \approx 1{,}67 \end{gathered}'
        op: 'Wyznaczamy energię całkowitą $E_2 = \gamma_2 E_{0,e}$ oraz kinetyczną $E_{k,2} = (\gamma_2 - 1) E_{0,e}$'
        why: 'Zostawiamy dokładny ułamek $\frac{5}{3}$ (oraz $\gamma_2 - 1 = \frac{2}{3}$) aż do końcowego mnożenia.'
      - eq: '\begin{gathered} E_2 = \frac{5}{3} \cdot 0{,}511\ \text{MeV} \approx 0{,}852\ \text{MeV} \\ E_{k,2} = \frac{2}{3} \cdot 0{,}511\ \text{MeV} \approx 0{,}341\ \text{MeV} \end{gathered}'
        op: 'Obliczamy klasyczną energię kinetyczną $E_{k,\text{klas},2} = \frac{1}{2} E_{0,e} (0{,}80)^2$'
        why: 'Połowa z $(0{,}80)^2 = 0{,}64$ daje $0{,}32$.'
      - eq: 'E_{k,\text{klas},2} = 0{,}32 \cdot 0{,}511\ \text{MeV}'
        op: 'Wykonujemy mnożenie ($\approx 0{,}164\ \text{MeV}$) i porównujemy z wartością relatywistyczną $E_{k,2} \approx 0{,}341\ \text{MeV}$'
        why: 'Stosunek $\frac{0{,}3407}{0{,}1635} \approx 2{,}08$ – wzór klasyczny zaniża energię ponad dwukrotnie (błąd $52\%$!).'
    final: '\begin{gathered} \gamma_2 = \frac{5}{3} \approx 1{,}67,\quad E_2 \approx 0{,}852\ \text{MeV},\quad E_{k,2} \approx 0{,}341\ \text{MeV} \\ (E_{k,\text{klas},2} \approx 0{,}164\ \text{MeV}\text{ – zaniżenie ponad } 2\text{-krotne}) \end{gathered}'
result: 'Warto zapamiętać na maturę trójkę $0{,}6\,c \leftrightarrow \gamma = \frac{5}{4} = 1{,}25$ oraz $0{,}8\,c \leftrightarrow \gamma = \frac{5}{3} \approx 1{,}67$ – autorzy zadań uwielbiają te wartości za czyste rachunki bez kalkulatora!'
```

```derivation
title: 'Przykład 2 – przy jakiej prędkości energia kinetyczna równa się energii spoczynkowej?'
intro: 'Wyznacz prędkość $v$ (wyrażoną jako ułamek prędkości światła $c$ oraz w $\text{m/s}$, przy $c = 3{,}00 \cdot 10^8\ \text{m/s}$), przy której relatywistyczna energia kinetyczna cząstki o niezerowej masie spoczynkowej $m$ jest dokładnie równa jej energii spoczynkowej ($E_k = E_0$).'
idea: 'Z warunku $E_k = E_0$ natychmiast znajdujemy wartość czynnika Lorentza $\gamma$, a następnie rozwiązujemy równanie $\frac{1}{\sqrt{1 - v^2/c^2}} = \gamma$ względem stosunku $\frac{v}{c}$.'
task: 'E_k = E_0 \implies v = \,?'
steps:
  - text: 'Podstawiamy $E_k = (\gamma - 1) m c^2$ oraz $E_0 = m c^2$ do warunku zadania:'
    eq: '(\gamma - 1) m c^2 = m c^2'
    op: 'Dzielimy obie strony przez $m c^2 > 0$ i wyznaczamy $\gamma$'
    why: 'Masa spoczynkowa $m$ skraca się całkowicie – szukana prędkość jest taka sama dla elektronu, protonu i statku kosmicznego!'
  - eq: '\gamma - 1 = 1 \implies \gamma = 2'
    op: 'Podstawiamy definicję czynnika Lorentza $\gamma = \frac{1}{\sqrt{1 - v^2/c^2}}$'
    why: 'Z równania z pierwiastkiem wyznaczymy stosunek $\frac{v^2}{c^2}$.'
  - eq: '\frac{1}{\sqrt{1 - \frac{v^2}{c^2}}} = 2 \implies \sqrt{1 - \frac{v^2}{c^2}} = \frac{1}{2}'
    op: 'Podnosimy obie strony do kwadratu (obie strony są dodatnie)'
    why: 'Usuwamy pierwiastek, aby wyizolować ułamek $\frac{v^2}{c^2}$.'
  - eq: '1 - \frac{v^2}{c^2} = \frac{1}{4} \implies \frac{v^2}{c^2} = 1 - \frac{1}{4} = \frac{3}{4}'
    op: 'Wyciągamy dodatni pierwiastek kwadratowy i podstawiamy $c = 3{,}00 \cdot 10^8\ \text{m/s}$'
    why: 'Przyjmujemy $\sqrt{3} \approx 1{,}732$, skąd $\frac{\sqrt{3}}{2} \approx 0{,}8660$.'
  - eq: 'v = \frac{\sqrt{3}}{2}\,c \approx 0{,}8660 \cdot 3{,}00 \cdot 10^8\ \text{m/s}'
    op: 'Wykonujemy mnożenie ($2{,}598 \cdot 10^8\ \text{m/s}$) i zaokrąglamy do trzech cyfr znaczących'
final: 'v = \frac{\sqrt{3}}{2}\,c \approx 0{,}866\,c \approx 2{,}60 \cdot 10^8\ \text{m/s}'
result: 'Przy prędkości $86{,}6\%$ prędkości światła energia kinetyczna cząstki dorównuje jej całej energii spoczynkowej $m c^2$, a jej energia całkowita wynosi $E = 2 m c^2$. Zwróć uwagę, że to dokładnie ta sama prędkość ($0{,}87\,c$), przy której zegar w scenie tykał dwa razy wolniej ($\gamma = 2$)!'
```

```derivation
prediction:
  question: 'Liczysz w układzie mionu. Którą wielkość trzeba zmienić przed porównaniem z czasem życia mionu?'
  choices:
    - label: 'Grubość atmosfery na drodze mionu'
      correct: true
      feedback: 'W tym układzie droga do Ziemi ma długość $h/\gamma$. Czas przelotu to $h/(\gamma v)$. W układzie Ziemi ten sam stosunek czasów otrzymasz z drogi $h$ i czasu życia $\gamma\tau_0$.'
    - label: 'Czas własny mionu'
      correct: false
      feedback: 'Mion spoczywa we własnym układzie. Jego zegar mierzy $\tau_0$. To powierzchnia Ziemi się zbliża, a odległość do niej ulega skróceniu.'
  figure:
    model: fizyka/dwa-zegary-mionu
    alt: 'Porównanie czasu lotu i średniego czasu życia w układzie mionu i Ziemi.'
title: 'Przykład 3 – miony kosmiczne jako bezpośredni dowód dylatacji czasu'
intro: 'Gdy promieniowanie kosmiczne uderza w górne warstwy atmosfery na wysokości $h = 10\ \text{km}$, powstają nietrwałe cząstki – miony, lecące w dół z prędkością $v = 0{,}995\,c$. Średni czas życia mionu zmierzony w jego własnym układzie spoczynkowym wynosi $\tau_0 = 2{,}20\ \mu\text{s}$. Przyjmij $c = 3{,}00 \cdot 10^8\ \text{m/s}$. Oblicz: a) jaką średnią drogę $s_{\text{klas}}$ przebyłby mion bez uwzględnienia dylatacji czasu, b) czynnik Lorentza $\gamma$, średni czas życia mionu $\tau$ mierzony przez obserwatora na Ziemi oraz średnią drogę $s_{\text{rel}}$ przebytą w atmosferze.'
idea: 'Czas $\tau_0 = 2{,}20\ \mu\text{s}$ jest czasem WŁASNYM mionu (powstanie i rozpad zachodzą w jednym miejscu w układzie mionu). Dla obserwatora na Ziemi zegar mionu tyka wolniej o czynnik $\gamma$, więc jego średni czas życia wydłuża się do $\tau = \gamma \tau_0$.'
parts:
  - label: 'a) Droga mionu według mechaniki klasycznej'
    task: 's_{\text{klas}} = \,?'
    steps:
      - text: 'Mnożymy prędkość mionu $v = 0{,}995\,c$ przez czas własny $\tau_0 = 2{,}20 \cdot 10^{-6}\ \text{s}$:'
        eq: '\begin{gathered} s_{\text{klas}} = v \, \tau_0 \\ = 0{,}995 \cdot 3{,}00 \cdot 10^8\ \text{m/s} \cdot 2{,}20 \cdot 10^{-6}\ \text{s} \end{gathered}'
        op: 'Wykonujemy mnożenie ($656{,}7\ \text{m}$), zaokrąglamy do trzech cyfr znaczących i porównujemy z wysokością $h = 10\ \text{km}$'
        why: 'Bez dylatacji czasu miony rozpadałyby się średnio po $657\ \text{m}$ – do powierzchni Ziemi ($15$ razy dalej!) nie dotarłaby praktycznie ani jedna cząstka.'
    final: 's_{\text{klas}} \approx 657\ \text{m} \approx 0{,}66\ \text{km}'
  - label: 'b) Czynnik Lorentza, wydłużony czas życia i droga relatywistyczna'
    task: '\gamma = \,?,\quad \tau = \,?,\quad s_{\text{rel}} = \,?'
    steps:
      - text: 'Obliczamy czynnik Lorentza dla $\frac{v}{c} = 0{,}995$ (zachowując zapas cyfr do dalszych kroków):'
        eq: '\begin{gathered} \gamma = \frac{1}{\sqrt{1 - (0{,}995)^2}} = \frac{1}{\sqrt{1 - 0{,}990025}} \\ = \frac{1}{\sqrt{0{,}009975}} \approx \frac{1}{0{,}099875} \approx 10{,}013 \end{gathered}'
        op: 'Wyznaczamy średni czas życia mionu $\tau = \gamma \tau_0$ w układzie Ziemi'
        why: 'W układzie Ziemi proces rozpadu pędzącego mionu przebiega $10$ razy wolniej.'
      - eq: '\tau = \gamma \, \tau_0 = 10{,}013 \cdot 2{,}20\ \mu\text{s} \approx 22{,}03\ \mu\text{s}'
        op: 'Podstawiamy $v$ i $\tau$ do wzoru na średnią drogę $s_{\text{rel}} = v \, \tau$ w układzie Ziemi'
        why: 'Kontrola: $s_{\text{rel}} = \gamma \, s_{\text{klas}} \approx 10{,}013 \cdot 656{,}7\ \text{m}$.'
      - eq: '\begin{gathered} s_{\text{rel}} = v \, \tau \\ = 0{,}995 \cdot 3{,}00 \cdot 10^8\ \text{m/s} \cdot 22{,}03 \cdot 10^{-6}\ \text{s} \end{gathered}'
        op: 'Wykonujemy mnożenie ($\approx 6576\ \text{m}$) i zaokrąglamy wszystkie wyniki do trzech cyfr znaczących'
    final: '\gamma \approx 10{,}0,\quad \tau \approx 22{,}0\ \mu\text{s},\quad s_{\text{rel}} \approx 6{,}58\ \text{km}'
result: 'Średnia droga $6{,}58\ \text{km}$ jest już tego samego rzędu co grubość atmosfery ($10\ \text{km}$), a ponieważ rozpad jest losowy, ponad $20\%$ mionów żyje dłużej niż średnia i dociera do detektorów na powierzchni Ziemi! A jak wygląda to z punktu widzenia samego mionu? Mion żyje nadal tylko $2{,}20\ \mu\text{s}$, ale pędząca ku niemu atmosfera Ziemi ulega skróceniu Lorentza dziesięciokrotnie – z $10\ \text{km}$ do zaledwie $1{,}0\ \text{km}$, więc mion bez trudu ją pokonuje!'
```

```scene
experiment: 'Znajdź zakres, w którym wzór klasyczny daje prawie taki sam wynik. Co dzieje się z energią przy zbliżaniu się do prędkości światła?'
model: fizyka/energia-relatywistyczna
title: 'Kiedy przybliżenie klasyczne przestaje wystarczać?'
caption: 'Obie energie kinetyczne dzielimy przez energię spoczynkową. Przerywana linia to wynik klasyczny, ciągła to relatywistyczny. Prędkość podajemy w procentach prędkości światła.'
height: 434
start: steps
controls:
  - { id: 'predkosc', label: 'Prędkość', type: 'slider', min: 0, max: 97, step: 1, unit: '% c', value: 10 }
steps:
  - title: 'Małe szybkości'
    text: 'Dla 10% prędkości światła oba wyniki są bliskie. Przesuwaj suwak i obserwuj dolne odczyty.'
    state: { predkosc: 10 }
  - title: 'Prosty rachunek'
    text: 'Przy 60% prędkości światła γ = 1,25. Odczytaj energię kinetyczną jako część energii spoczynkowej.'
    state: { predkosc: 60 }
  - title: 'W pobliżu granicy'
    text: 'Porównaj obie wartości. Zwiększaj szybkość o jeden punkt procentowy. Jak zmienia się koszt energetyczny kolejnego przyrostu?'
    state: { predkosc: 94 }
```

## Zadania do samodzielnej próby

Rozwiąż poniższe trzy zadania samodzielnie. Przyjmuj $c = 3{,}00 \cdot 10^8\ \text{m/s}$.

```reveal
title: 'Zadanie 1 – o ile rośnie masa podgrzanego litra wody?'
prompt: 'W czajniku podgrzano $m = 1{,}0\ \text{kg}$ wody (ciepło właściwe $c_w = 4200\ \text{J/(kg}\cdot\text{K)}$) od temperatury $20^\circ\text{C}$ do wrzenia ($100^\circ\text{C}$), bez odparowania. Oblicz: a) ilość ciepła $Q$ dostarczonego wodzie, b) przyrost masy spoczynkowej wody $\Delta m$ wynikający z równoważności masy i energii.'
hint: 'Oblicz najpierw $Q = m c_w \Delta T$ w dżulach, a następnie zastosuj wzór $\Delta m = \frac{Q}{c^2}$. Pamiętaj, aby podnieść $c = 3{,}00 \cdot 10^8\ \text{m/s}$ do kwadratu ($9{,}00 \cdot 10^{16}\ \text{m}^2/\text{s}^2$)!'
idea: 'Wzrost energii wewnętrznej układu o $\Delta E = Q$ powoduje wzrost jego masy spoczynkowej o $\Delta m = \frac{\Delta E}{c^2}$.'
parts:
  - label: 'a) Ciepło dostarczone wodzie'
    task: 'Q = \,?'
    steps:
      - text: 'Przyrost temperatury wynosi $\Delta T = 100^\circ\text{C} - 20^\circ\text{C} = 80\ \text{K}$. Podstawiamy dane do wzoru $Q = m c_w \Delta T$:'
        eq: 'Q = 1{,}0\ \text{kg} \cdot 4200\ \frac{\text{J}}{\text{kg}\cdot\text{K}} \cdot 80\ \text{K}'
        op: 'Wykonujemy mnożenie i zapisujemy wynik w dżulach oraz w kilodżulach'
    final: 'Q = 3{,}36 \cdot 10^5\ \text{J} = 336\ \text{kJ}'
  - label: 'b) Przyrost masy spoczynkowej wody'
    task: '\Delta m = \,?'
    steps:
      - text: 'Z równoważności masy i energii $\Delta E = \Delta m \cdot c^2$ wyznaczamy $\Delta m$:'
        eq: '\Delta m = \frac{Q}{c^2}'
        op: 'Sprawdzamy jednostkę SI ($\frac{\text{J}}{\text{m}^2/\text{s}^2} = \frac{\text{kg}\cdot\text{m}^2/\text{s}^2}{\text{m}^2/\text{s}^2} = \text{kg}$) i podstawiamy liczby'
        why: 'Mianownik wynosi $(3{,}00 \cdot 10^8)^2 = 9{,}00 \cdot 10^{16}\ \text{m}^2/\text{s}^2$.'
      - eq: '\Delta m = \frac{3{,}36 \cdot 10^5\ \text{J}}{9{,}00 \cdot 10^{16}\ \text{m}^2/\text{s}^2}'
        op: 'Wykonujemy dzielenie ($\approx 3{,}733 \cdot 10^{-12}\ \text{kg}$) i zaokrąglamy do dwóch cyfr znaczących (zgodnie z $m = 1{,}0\ \text{kg}$)'
    final: '\Delta m \approx 3{,}7 \cdot 10^{-12}\ \text{kg}\ (3{,}7\ \text{ng})'
```

```reveal
title: 'Zadanie 2 – proton rozpędzony w akceleratorze'
prompt: 'Proton o energii spoczynkowej $E_{0,p} = 938\ \text{MeV}$ rozpędzono w akceleratorze do energii całkowitej $E = 2{,}50 \, E_{0,p} = 2345\ \text{MeV}$. Oblicz: a) relatywistyczną energię kinetyczną protonu $E_k$ w $\text{MeV}$, b) czynnik Lorentza $\gamma$ oraz prędkość protonu $v$ (wyrażoną jako ułamek prędkości światła $c$).'
hint: 'Energia kinetyczna to po prostu różnica $E_k = E - E_{0,p}$. Czynnik Lorentza odczytasz natychmiast jako iloraz $\gamma = \frac{E}{E_{0,p}}$, a potem wyznaczysz $\frac{v}{c}$ ze wzoru $1 - \frac{v^2}{c^2} = \frac{1}{\gamma^2}$.'
idea: 'Znając stosunek energii całkowitej do spoczynkowej $\gamma = \frac{E}{E_0}$, bezpośrednio wyznaczamy zarówno $E_k$, jak i prędkość cząstki.'
parts:
  - label: 'a) Relatywistyczna energia kinetyczna protonu'
    task: 'E_k = \,?'
    steps:
      - text: 'Odejmujemy energię spoczynkową od energii całkowitej:'
        eq: 'E_k = E - E_{0,p} = 2345\ \text{MeV} - 938\ \text{MeV}'
        op: 'Wykonujemy odejmowanie i wyrażamy wynik również w gigaelektronowoltach ($1\ \text{GeV} = 1000\ \text{MeV}$)'
    final: 'E_k = 1407\ \text{MeV} \approx 1{,}41\ \text{GeV}'
  - label: 'b) Czynnik Lorentza i prędkość protonu'
    task: '\gamma = \,?,\qquad v = \,?'
    steps:
      - text: 'Ponieważ $E = \gamma E_{0,p}$, czynnik Lorentza wynosi bezpośrednio:'
        eq: '\gamma = \frac{E}{E_{0,p}} = 2{,}50 = \frac{5}{2}'
        op: 'Z definicji $\gamma = \frac{1}{\sqrt{1 - v^2/c^2}}$ podniesionej do kwadratu wyznaczamy $\frac{v^2}{c^2}$'
        why: 'Otrzymujemy $1 - \frac{v^2}{c^2} = \frac{1}{\gamma^2}$.'
      - eq: '\begin{gathered} 1 - \frac{v^2}{c^2} = \frac{1}{(5/2)^2} = \frac{4}{25} = 0{,}16 \\ \frac{v^2}{c^2} = 1 - 0{,}16 = 0{,}84 \end{gathered}'
        op: 'Wyznaczamy $v$ przez wyciągnięcie dodatniego pierwiastka kwadratowego'
        why: 'Prędkość pozostaje ściśle poniżej $c$, ponieważ $0{,}84 < 1$.'
      - eq: 'v = \sqrt{0{,}84}\,c'
        op: 'Obliczamy $\sqrt{0{,}84} \approx 0{,}9165$ i zaokrąglamy wynik do trzech cyfr znaczących'
    final: '\gamma = 2{,}50,\qquad v \approx 0{,}917\,c'
```

```reveal
title: 'Zadanie 3 – podróż międzygwiezdna ze stałą prędkością 0,80 c'
prompt: 'Statek kosmiczny leci ze stałą prędkością $v = 0{,}80\,c$ względem Ziemi od Ziemi do odległej stacji badawczej (spoczywającej względem Ziemi). Zegary na pokładzie statku wskazały, że podróż trwała $\Delta t_0 = 6{,}0\ \text{lat}$. Oblicz: a) ile lat upłynęło w tym czasie na zegarach na Ziemi, b) jaką odległość $L$ (w latach świetlnych) przebył statek w układzie Ziemi.'
hint: 'Zegar na pokładzie statku był obecny zarówno przy starcie z Ziemi, jak i przy przylocie na stację – mierzy więc CZAS WŁASNY $\Delta t_0 = 6{,}0\ \text{lat}$! Dla $v = 0{,}80\,c$ mamy $\gamma = \frac{5}{3}$.'
idea: 'Czas podróży mierzony na Ziemi wynosi $\Delta t = \gamma \Delta t_0$, a odległość w układzie Ziemi to po prostu $L = v \cdot \Delta t$ (pamiętając, że $1\ \text{rok świetlny} = c \cdot 1\ \text{rok}$).'
parts:
  - label: 'a) Czas podróży zmierzony na Ziemi'
    task: '\Delta t = \,?'
    steps:
      - text: 'Wyznaczamy czynnik Lorentza dla $v = 0{,}80\,c$:'
        eq: '\gamma = \frac{1}{\sqrt{1 - (0{,}80)^2}} = \frac{1}{0{,}60} = \frac{5}{3}'
        op: 'Stosujemy wzór na dylatację czasu $\Delta t = \gamma \Delta t_0$'
        why: 'Na zegarach Ziemi upływa więcej czasu niż na poruszającym się zegarze statku.'
      - eq: '\Delta t = \frac{5}{3} \cdot 6{,}0\ \text{lat}'
        op: 'Wykonujemy mnożenie (z dwiema cyframi znaczącymi zgodnie z danymi)'
    final: '\Delta t = 10\ \text{lat}'
  - label: 'b) Odległość przebyta w układzie Ziemi'
    task: 'L = \,?'
    steps:
      - text: 'W układzie Ziemi statek leciał z prędkością $v = 0{,}80\,c$ przez czas $\Delta t = 10\ \text{lat}$:'
        eq: 'L = v \cdot \Delta t = 0{,}80\,c \cdot 10\ \text{lat}'
        op: 'Korzystamy z definicji roku świetlnego ($1\ \text{rok świetlny} = c \cdot 1\ \text{rok}$) i wykonujemy mnożenie'
        why: 'Kontrola spójności z perspektywą załogi: w układzie statku odległość skraca się do $L'' = \frac{L}{\gamma} = \frac{8{,}0}{5/3} = 4{,}8\ \text{lat świetlnych}$, a czas lotu wynosi $\frac{4{,}8}{0{,}80} = 6{,}0\ \text{lat}$!'
    final: 'L = 8{,}0\ \text{lat świetlnych}'
```

## Sprawdź się

```quiz
title: 'Quiz podsumowujący – szczególna teoria względności i energia relatywistyczna'
questions:
  - question: 'Statek kosmiczny oddala się od Ziemi ze stałą prędkością $v = 0{,}6\,c$ i wysyła w stronę Ziemi (do tyłu) wiązkę światła laserowego. Jaką prędkość tej wiązki światła zmierzy obserwator na Ziemi?'
    options:
      - text: '$0{,}4\,c$, ponieważ prędkości odejmują się jak w mechanice klasycznej.'
        feedback: 'Klasyczne składanie prędkości $c - v$ nie obowiązuje dla światła – drugi postulat Einsteina mówi wprost o stałości $c$!'
      - text: '$1{,}6\,c$, ponieważ prędkość statku dodaje się do prędkości światła.'
        feedback: 'Nic nie może przekroczyć $c$, a prędkość światła w próżni nie zależy od ruchu źródła.'
      - text: '$0{,}8\,c$, ponieważ trzeba podzielić $c$ przez czynnik Lorentza $\gamma = 1{,}25$.'
        feedback: 'Czynnik Lorentza zmienia czas i długość, ale NIE zmienia prędkości światła w próżni!'
      - text: 'Dokładnie $c$, ponieważ prędkość światła w próżni nie zależy od ruchu źródła ani obserwatora.'
        correct: true
    explanation: 'Zgodnie z drugim postulatem szczególnej teorii względności prędkość światła w próżni wynosi dokładnie $c$ w każdym układzie inercjalnym niezależnie od ruchu źródła.'
  - question: 'Cząstka o masie spoczynkowej $m$ porusza się z prędkością $v$, dla której czynnik Lorentza wynosi $\gamma = 3$. Ile wynosi jej relatywistyczna energia kinetyczna $E_k$?'
    options:
      - text: '$3 m c^2$'
        feedback: '$3 m c^2$ to energia CAŁKOWITA $E = \gamma m c^2$! Aby uzyskać energię kinetyczną, musisz odjąć energię spoczynkową $E_0 = m c^2$!'
      - text: '$2 m c^2$'
        correct: true
      - text: '$4 m c^2$'
        feedback: 'Energia kinetyczna wynosi $E_k = (\gamma - 1) m c^2$, a nie $(\gamma + 1) m c^2$.'
      - text: '$\frac{1}{2} m (3 c)^2$'
        feedback: 'Cząstka nie może poruszać się z prędkością $3 c$, a dla dużych prędkości nie wolno używać klasycznego wzoru $\frac{1}{2} m v^2$!'
    explanation: 'Relatywistyczna energia kinetyczna to różnica energii całkowitej i spoczynkowej: $E_k = E - E_0 = (\gamma - 1) m c^2 = (3 - 1) m c^2 = 2 m c^2$.'
  - question: 'Dlaczego żadnego elektronu (ani żadnego innego obiektu o niezerowej masie spoczynkowej $m > 0$) nie da się rozpędzić w akceleratorze do prędkości równej dokładnie prędkości światła $c$?'
    options:
      - text: 'Ponieważ w rurach akceleratora zawsze pozostaje trochę powietrza stawiającego opór.'
        feedback: 'Bariera $c$ nie jest problemem technicznym próżni, lecz fundamentalnym prawem natury obowiązującym nawet w idealnej próżni!'
      - text: 'Ponieważ przy $v = c$ ładunek elektryczny elektronu spada do zera.'
        feedback: 'Ładunek elektryczny jest niezmiennikiem relatywistycznym – nie zależy od prędkości cząstki.'
      - text: 'Ponieważ gdy $v \to c$, czynnik Lorentza $\gamma \to \infty$, więc energia kinetyczna $E_k = (\gamma - 1) m c^2$ rośnie nieograniczenie i wymagałaby nieskończonej pracy.'
        correct: true
      - text: 'Ponieważ przy $v = c$ elektron zamienia się samorzutnie w foton.'
        feedback: 'Samotny elektron nie może zamienić się w foton (zabrania tego zasada zachowania ładunku elektrycznego i zasada zachowania pędu).'
    explanation: 'Gdy $v \to c$, mianownik $\sqrt{1 - v^2/c^2}$ dąży do $0$, więc $E_k = (\gamma - 1) m c^2 \to \infty$. Żadne skończone źródło energii nie potrafi nadać cząstce masywnej prędkości $c$.'
  - question: 'W zamkniętym, idealnie izolowanym pudełku ściśnięto stalową sprężynę i zablokowano ją zapadką, wykonując przy tym dodatnią pracę $W > 0$. Co stało się z masą spoczynkową całego pudełka ze sprężyną?'
    options:
      - text: 'Minimalnie wzrosła o $\Delta m = \frac{W}{c^2}$, ponieważ wzrosła energia wewnętrzna układu.'
        correct: true
      - text: 'Nie zmieniła się absolutnie wcale, bo w pudełku jest dokładnie tyle samo atomów żelaza.'
        feedback: 'Liczba atomów jest ta sama, ale masa spoczynkowa układu obejmuje także jego energię wewnętrzną ($E_0 = m c^2$): dodanie energii $W$ zwiększa masę o $\frac{W}{c^2}$!'
      - text: 'Zmalała o $\Delta m = \frac{W}{c^2}$, bo sprężyna zajęła mniejszą objętość.'
        feedback: 'Objętość nie decyduje o masie spoczynkowej – dodanie energii wewnętrznej ZWIĘKSZA masę układu.'
      - text: 'Wzrosła o $\Delta m = W \cdot c^2$.'
        feedback: 'Pomylono kierunek przelicznika: $\Delta E = \Delta m \cdot c^2$, więc $\Delta m = \frac{\Delta E}{c^2}$ (a jednostką $W \cdot c^2$ nie jest kilogram!).'
    explanation: 'Zgodnie z równoważnością masy i energii $\Delta E = \Delta m \cdot c^2$ wzrost energii potencjalnej sprężystości o $\Delta E = W$ zwiększa masę spoczynkową układu o $\Delta m = \frac{W}{c^2}$.'
  - question: 'W akceleratorze nietrwała cząstka o czasie własnym życia $\tau_0$ porusza się ze stałą prędkością $v = 0{,}60\,c$ względem laboratorium. Ile wynosi jej średni czas życia $\tau$ zmierzony przez zegary w laboratorium?'
    options:
      - text: '$0{,}60\,\tau_0$'
        feedback: 'Czas życia poruszającej się cząstki w laboratorium ulega WYDŁUŻENIU ($\tau = \gamma \tau_0 > \tau_0$), a nie skróceniu!'
      - text: '$0{,}80\,\tau_0$'
        feedback: 'Pomnożono przez $\sqrt{1 - 0{,}36} = 0{,}80$ zamiast PODZIELIĆ przez $0{,}80$!'
      - text: '$1{,}67\,\tau_0$'
        feedback: 'Czynnik $\gamma = \frac{5}{3} \approx 1{,}67$ odpowiada prędkości $v = 0{,}80\,c$, natomiast dla $v = 0{,}60\,c$ mamy $\sqrt{1 - 0{,}36} = 0{,}80$, skąd $\gamma = \frac{1}{0{,}80} = 1{,}25$!'
      - text: '$1{,}25\,\tau_0$'
        correct: true
    explanation: 'Dla $v = 0{,}60\,c$ czynnik Lorentza wynosi $\gamma = \frac{1}{\sqrt{1 - 0{,}36}} = \frac{1}{0{,}80} = 1{,}25$. Zatem w laboratorium czas życia wydłuża się do $\tau = \gamma \tau_0 = 1{,}25\,\tau_0$.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - **Dwa postulaty Einsteina:** wszystkie prawa fizyki są jednakowe we wszystkich układach inercjalnych, a prędkość światła w próżni $c = 299\,792\,458\ \text{m/s}$ nie zależy od ruchu źródła ani obserwatora i stanowi nieprzekraczalną granicę prędkości przekazu energii oraz informacji.
  - **Czynnik Lorentza i dylatacja czasu:** z geometrii zegara świetlnego wynika $\gamma = \frac{1}{\sqrt{1 - v^2/c^2}} \ge 1$ oraz $\Delta t = \gamma \Delta t_0$ (czas własny $\Delta t_0$ mierzony jednym zegarem obecnym w obu zdarzeniach jest najkrótszy). Zjawisko to potwierdzają m.in. miony kosmiczne docierające do powierzchni Ziemi.
  - **Równoważność masy i energii:** spoczywające ciało ma energię spoczynkową $E_0 = m c^2$, a każda wymiana energii $\Delta E$ wiąże się ze zmianą masy spoczynkowej $\Delta m = \frac{\Delta E}{c^2}$.
  - **Energia relatywistyczna:** energia całkowita poruszającej się cząstki wynosi $E = \gamma m c^2$, a energia kinetyczna $E_k = E - E_0 = (\gamma - 1) m c^2$. Dla $v \ll c$ wzór ten przechodzi w klasyczne $\frac{1}{2} m v^2$, a przy $v \to c$ dąży do nieskończoności, uniemożliwiając rozpędzenie ciała masywnego do prędkości światła.
```
