---
title: 'Pęd, popęd siły i zasada zachowania pędu w układach izolowanych'
requirements: ["II.14", "II.15", "II.26.b"]
minutes: 50
status: recenzja
goals:
  - zdefiniujesz pęd jako wielkość wektorową, sprowadzisz jego jednostkę do jednostek podstawowych SI i zapiszesz II zasadę dynamiki w postaci pędowej,
  - obliczysz popęd siły ze średniej siły oraz z pola pod wykresem zależności siły od czasu i wyjaśnisz rolę wydłużania czasu zderzenia,
  - poprawnie wyznaczysz zmianę wektora pędu podczas odbicia, unikając błędu pominięcia znaku składowej,
  - wyprowadzisz zasadę zachowania pędu z II i III zasady dynamiki Newtona, określisz warunki jej stosowalności i rozwiążesz zadania z odrzutem oraz rozpadem ciał,
  - zaplanujesz doświadczenie na torze powietrznym pozwalające wyznaczyć nieznaną masę lub prędkość wózka z zasady zachowania pędu z uwzględnieniem niepewności pomiarowej.
keywords: [pęd, popęd siły, druga zasada dynamiki w postaci pędowej, zasada zachowania pędu, układ izolowany, odrzut, rakieta, odbicie, tor powietrzny]
---

## Dlaczego łapiąc szybką piłkę, cofasz dłoń, a rakieta leci w próżni?

Kiedy ciężka piłka lekarska albo szybko lecąca piłka tenisowa wpada w nieruchomą, sztywno ustawioną dłoń, uderzenie bywa bolesne. Jeśli jednak w chwili kontaktu cofniesz dłoń w stronę lotu piłki i zatrzymasz ją na nieco dłuższym odcinku czasu, odczuwalna siła uderzenia spada kilkukrotnie – mimo że ta sama piłka wyhamowała od tej samej prędkości do zera. Dokładnie tę samą zasadę wykorzystują strefy zgniotu w samochodach, poduszki powietrzne oraz zginanie kolan przy zeskoku na twarde podłoże.

Drugą pozorną zagadką jest lot rakiety w próżni kosmicznej. Samochód odpycha się kołami od asfaltu, pływak odpycha się dłońmi od wody, a śmigło samolotu odrzuca powietrze. W kosmosie nie ma ani jezdni, ani wody, ani powietrza – od czego więc odpycha się rakieta, aby przyspieszyć? Odpowiedź na oba pytania daje jedno z najbardziej fundamentalnych pojęć całej fizyki: **pęd** oraz związana z nim **zasada zachowania pędu**.

```recap
title: Zanim zaczniesz – odśwież zasady dynamiki, wektory i jednostki SI
prompt: Wybierz kartę, jeśli chcesz przypomnieć sobie narzędzia z dynamiki, rachunku wektorowego lub analizy jednostek przed przejściem do postaci pędowej.
tabs:
  - label: II zasada dynamiki Newtona
    text: 'Dla ciała o stałej masie $m$ wektor przyspieszenia $\vec{a}$ jest wprost proporcjonalny do siły wypadkowej $\vec{F}_{\text{wyp}}$ i ma taki sam kierunek oraz zwrot: $\vec{a} = \frac{\vec{F}_{\text{wyp}}}{m}$, czyli $\vec{F}_{\text{wyp}} = m\vec{a}$.'
    link: /lekcja/pp2026-lo-2-fizyka-podstawowy/druga-zasada-newtona
    linkLabel: Otwórz lekcję o II zasadzie Newtona
  - label: III zasada dynamiki (akcja i reakcja)
    text: 'Jeśli ciało A działa na ciało B siłą $\vec{F}_{AB}$, to jednocześnie ciało B działa na ciało A siłą $\vec{F}_{BA} = -\vec{F}_{AB}$. Siły te mają równe wartości, ten sam kierunek i przeciwne zwroty, ale są przyłożone do dwóch różnych ciał, więc nigdy się nie równoważą.'
    link: /lekcja/pp2026-lo-2-fizyka-podstawowy/pierwsza-i-trzecia-zasada-newtona
    linkLabel: Otwórz lekcję o I i III zasadzie Newtona
  - label: Składowe wektora ze znakiem
    text: 'W ruchu prostoliniowym wzdłuż wybranej osi $OX$ wektor prędkości $\vec{v}$ zastępujemy jego składową $v_x$, której znak ($+$ lub $-$) informuje o zwrocie wektora względem osi. W dwóch wymiarach wartość wektora $\vec{p} = (p_x, p_y)$ wynosi $p = \sqrt{p_x^2 + p_y^2}$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/wektory-i-rozkladanie-na-skladowe
    linkLabel: Otwórz lekcję o wektorach i składowych
  - label: Jednostki SI i niepewność pomiarowa
    text: 'Niuton wyraża się przez jednostki podstawowe SI jako $1\ \text{N} = 1\ \frac{\text{kg}\cdot\text{m}}{\text{s}^2}$. Każdy wynik pomiaru laboratoryjnego zapisujemy z jednostką oraz oszacowaną niepewnością pomiarową, dopasowując liczbę cyfr znaczących.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/jednostki-szacowanie-i-niepewnosci-pomiarowe
    linkLabel: Otwórz lekcję o jednostkach SI i niepewnościach
```

## Pęd jako wektor i postać pędowa II zasady dynamiki

Wyobraź sobie ciężarówkę jadącą z prędkością $5\ \text{m/s}$ oraz rowerzystę jadącego z tą samą prędkością $5\ \text{m/s}$. Chociaż prędkości obu pojazdów są identyczne, zatrzymanie ciężarówki w tym samym czasie wymaga bez porównania większej siły hamującej. O tym, jak trudno zmienić stan ruchu ciała, decyduje iloczyn jego masy $m$ oraz wektora prędkości $\vec{v}$.

```callout
kind: definicja
title: Pęd ciała i jego jednostka w układzie SI
text: |
  **Pędem** $\vec{p}$ ciała o masie $m$ poruszającego się z prędkością $\vec{v}$ nazywamy wielkość wektorową równą iloczynowi masy ciała i wektora jego prędkości:

  $$
  \vec{p} = m\vec{v}
  $$

  Ponieważ masa $m$ jest zawsze liczbą dodatnią ($m > 0$), wektor pędu $\vec{p}$ ma dokładnie taki sam kierunek i taki sam zwrot jak wektor prędkości $\vec{v}$, a jego wartość (długość) wynosi $p = mv$.

  Jednostką pędu w układzie SI jest **kilogram razy metr na sekundę**, co jest równoważne **niutonosekundzie**:

  $$
  [\vec{p}] = 1\ \text{kg}\cdot\text{m/s} = 1\ \frac{\text{kg}\cdot\text{m}}{\text{s}^2}\cdot\text{s} = 1\ \text{N}\cdot\text{s}
  $$
```

W zapisie skalarno-składowym wzdłuż wybranej osi $OX$ składowa pędu wynosi $p_x = m v_x$. Zwróć uwagę na ścisłe rozróżnienie trzech zapisów:
- $\vec{p}$ oznacza **wektor pędu** (ma wartość, kierunek i zwrot),
- $p = |\vec{p}| = mv \ge 0$ oznacza **wartość (długość) pędu**, która nigdy nie jest ujemna,
- $p_x = m v_x$ oznacza **składową pędu wzdłuż osi $OX$**, która ma znak ($+$ gdy zwrot wektora pędu jest zgodny ze zwrotem osi $OX$, oraz $-$ gdy zwrot wektora pędu jest przeciwny do zwrotu osi $OX$).

Jak pęd łączy się z działającą na ciało siłą wypadkową $\vec{F}_{\text{wyp}}$? Dla ciała o stałej masie $m$, na które w czasie $\Delta t$ działa stała siła wypadkowa $\vec{F}_{\text{wyp}}$, wektor przyspieszenia wynosi $\vec{a} = \frac{\Delta\vec{v}}{\Delta t} = \frac{\vec{v}_2 - \vec{v}_1}{\Delta t}$. Podstawiając tę zależność do równania $\vec{F}_{\text{wyp}} = m\vec{a}$, otrzymujemy:

$$
\vec{F}_{\text{wyp}} = m \cdot \frac{\vec{v}_2 - \vec{v}_1}{\Delta t} = \frac{m\vec{v}_2 - m\vec{v}_1}{\Delta t} = \frac{\vec{p}_2 - \vec{p}_1}{\Delta t} = \frac{\Delta\vec{p}}{\Delta t}
$$

```callout
kind: definicja
title: II zasada dynamiki Newtona w postaci pędowej
text: |
  Średnia siła wypadkowa $\vec{F}_{\text{wyp, śr}}$ działająca na ciało w przedziale czasu $\Delta t$ jest równa stosunkowi zmiany wektora pędu $\Delta\vec{p} = \vec{p}_2 - \vec{p}_1$ do czasu działania tej siły $\Delta t$ (gdy siła jest stała, $\vec{F}_{\text{wyp, śr}} = \vec{F}_{\text{wyp}}$):

  $$
  \vec{F}_{\text{wyp, śr}} = \frac{\Delta\vec{p}}{\Delta t}
  $$

  Jest to postać **bardziej ogólna** niż wzór $\vec{F}_{\text{wyp}} = m\vec{a}$. Wzór $\vec{F}_{\text{wyp}} = m\vec{a}$ obowiązuje wyłącznie dla pojedynczego ciała o stałej masie ($m = \text{const}$) w mechanice klasycznej. Natomiast postać pędowa $\vec{F}_{\text{wyp, śr}} = \frac{\Delta\vec{p}}{\Delta t}$ obowiązuje dla każdego układu o ustalonej zawartości materii (np. całego układu „rakieta + wyrzucone gazy spalinowe” albo „wagon + wsypany pionowo piasek”, gdzie przy zerowej sile zewnętrznej w poziomie stały pozostaje łączny pęd układu, więc wzrost masy wagonu zmniejsza jego prędkość), a ponadto pozostaje słuszna także przy prędkościach bliskich prędkości światła (w teorii względności).
```

## Popęd siły i pole pod wykresem zależności siły od czasu

Pomnóżmy obie strony postaci pędowej II zasady dynamiki przez czas trwania oddziaływania $\Delta t > 0$. Otrzymujemy kluczowy związek między działaniem siły wypadkowej w czasie a zmianą pędu ciała:

$$
\vec{J}_{\text{wyp}} = \vec{F}_{\text{wyp, śr}}\,\Delta t = \Delta\vec{p} = \vec{p}_2 - \vec{p}_1
$$

Wielkość wektorową $\vec{J} = \vec{F}_{\text{śr}}\,\Delta t$ nazywamy **popędem siły** (jej jednostką jest $1\ \text{N}\cdot\text{s} = 1\ \text{kg}\cdot\text{m/s}$); dla siły wypadkowej zachodzi $\vec{J}_{\text{wyp}} = \Delta\vec{p}$. W ruchu prostoliniowym wzdłuż osi $OX$ zapisujemy ten związek dla składowych ze znakiem:

$$
J_x = F_{\text{śr}, x}\,\Delta t = \Delta p_x = p_{2x} - p_{1x}
$$

W rzeczywistym zderzeniu (na przykład uderzeniu piłki o rakietę tenisową albo zderzeniu zderzaków) siła nie jest stała – szybko rośnie od zera do wartości maksymalnej $F_{\max}$, a potem równie szybko spada z powrotem do zera. Jak wtedy obliczyć popęd siły?
- Jeśli składowa siły $F_x$ jest stała przez czas $\Delta t$, to iloczyn $F_x \cdot \Delta t$ jest po prostu **polem prostokąta** pod poziomym wykresem $F_x(t)$ (ze znakiem zgodnym ze znakiem $F_x$).
- Jeśli składowa siły $F_x(t)$ zmienia się w czasie, dzielimy cały przedział czasu $\Delta t$ na bardzo wiele wąskich przedziałów $\Delta t_i$. W każdym wąskim przedziale siła $F_{x,i}$ zmienia się znikomo, więc jej cząstkowy popęd $F_{x,i}\,\Delta t_i$ jest równy polu wąskiego prostokąta (ze znakiem zgodnym ze znakiem $F_{x,i}$). Sumując wszystkie wąskie paski, otrzymujemy **pole figury zawartej między wykresem $F_x(t)$ a osią czasu $t$** (z zachowaniem znaku: pole nad osią czasu jest dodatnie, a pole pod osią czasu – ujemne).

Z równania $F_{\text{wyp, śr}, x} = \frac{\Delta p_x}{\Delta t}$ wynika natychmiast odpowiedź na pytanie ze wstępu lekcji. Gdy ciało o ustalonej masie $m$ ma wyhamować wzdłuż osi $OX$ od prędkości $v_{1x} = +v_1$ do zera, zmiana jego pędu $\Delta p_x = 0 - m v_1 = -m v_1$ jest **z góry ustalona** i nie zależy od tego, w jaki sposób ciało hamuje. Wartość średniej siły wypadkowej działającej na ciało wynosi więc:

$$
F_{\text{wyp, śr}} = \frac{|\Delta p_x|}{\Delta t}
$$

Wydłużenie czasu hamowania $\Delta t$ (na przykład dziesięciokrotne dzięki poduszce powietrznej, strefie zgniotu albo ugięciu kolan przy lądowaniu) zmniejsza średnią siłę działającą na ciało dokładnie w tym samym stosunku (dziesięciokrotnie), mimo że popęd siły $\Delta p_x$ jest taki sam!

```callout
kind: uwaga
title: Najczęstsza pułapka maturalna – zmiana znaku pędu przy odbiciu!
text: |
  Wyobraź sobie piłkę o masie $m$ lecącą prostopadle w stronę ściany wzdłuż osi $OX$ (skierowanej w prawo) z prędkością $v_{1x} = +v$. Piłka uderza w ścianę i odbija się z tą samą wartością prędkości w przeciwną stronę, czyli ze składową $v_{2x} = -v$.

  Ile wynosi zmiana pędu piłki $\Delta p_x = p_{2x} - p_{1x}$?
  - **BŁĄD:** policzenie $mv - mv = 0$ (to jest zmiana *wartości* pędu, a nie zmiana *wektora* pędu!).
  - **POPRAWNIE:** podstawiamy składowe ze znakiem:

  $$
  \Delta p_x = p_{2x} - p_{1x} = m(-v) - m(+v) = -mv - mv = -2mv
  $$

  Wartość zmiany pędu przy sprężystym odbiciu wynosi $|\Delta p_x| = 2mv$ – czyli **dwa razy więcej** niż przy samym zatrzymaniu piłki na ścianie (gdzie $v_{2x} = 0$, więc $\Delta p_x = 0 - mv = -mv$). Najpierw ściana musi piłkę wyhamować do zera (zmiana o $-mv$), a potem jeszcze rozpędzić ją w przeciwną stronę do prędkości $-v$ (kolejna zmiana o $-mv$)!
```

## Wyprowadzenie zasady zachowania pędu i warunki jej stosowalności

Rozważmy teraz układ złożony z dwóch ciał o masach $m_1$ i $m_2$, które oddziałują ze sobą (na przykład zderzają się albo odpychają za pomocą sprężyny) w czasie $\Delta t$. Oddzielmy starannie dwa rodzaje sił:
- **Siły wewnętrzne** – siły wzajemnego oddziaływania między ciałami należącymi do naszego układu: siła $\vec{F}_{21}$ wywierana przez ciało 2 na ciało 1 oraz siła $\vec{F}_{12}$ wywierana przez ciało 1 na ciało 2. Z III zasady dynamiki Newtona siły te spełniają równość $\vec{F}_{12} = -\vec{F}_{21}$ w każdej chwili oddziaływania.
- **Siły zewnętrzne** – wypadkowe siły wywierane na ciała 1 i 2 przez obiekty spoza układu (np. Ziemię, podłoże, powietrze): oznaczmy je odpowiednio $\vec{F}_{\text{zewn}, 1}$ oraz $\vec{F}_{\text{zewn}, 2}$.

Zapiszmy postać pędową II zasady dynamiki osobno dla ciała 1 i osobno dla ciała 2 w tym samym przedziale czasu $\Delta t$, operując siłami uśrednionymi w tym czasie (ponieważ równość z III zasady Newtona $\vec{F}_{12}(t) = -\vec{F}_{21}(t)$ zachodzi w każdej chwili, to spełniają ją również wartości średnie $\vec{F}_{12,\text{śr}} = -\vec{F}_{21,\text{śr}}$):

$$
\Delta\vec{p}_1 = \left(\vec{F}_{21,\text{śr}} + \vec{F}_{\text{zewn}, 1,\text{śr}}\right)\Delta t
$$

$$
\Delta\vec{p}_2 = \left(\vec{F}_{12,\text{śr}} + \vec{F}_{\text{zewn}, 2,\text{śr}}\right)\Delta t
$$

Dodajemy oba równania wektorowe stronami, aby wyznaczyć zmianę **całkowitego pędu układu** $\Delta\vec{p}_{\text{całk}} = \Delta\vec{p}_1 + \Delta\vec{p}_2$:

$$
\Delta\vec{p}_1 + \Delta\vec{p}_2 = \underbrace{\left(\vec{F}_{21,\text{śr}} + \vec{F}_{12,\text{śr}}\right)}_{\vec{0}\text{ z III zasady Newtona}}\Delta t + \left(\vec{F}_{\text{zewn}, 1,\text{śr}} + \vec{F}_{\text{zewn}, 2,\text{śr}}\right)\Delta t = \vec{F}_{\text{zewn, wyp, śr}}\,\Delta t
$$

Siły wewnętrzne **zawsze** znoszą się parami w bilansie pędu całego układu! Oznacza to, że żaden obiekt nie potrafi zmienić całkowitego pędu własnego układu bez pomocy z zewnątrz – siły wewnętrzne mogą jedynie **przekazywać** pęd z jednego ciała układu do drugiego (tyle samo, ile straci ciało 1, musi zyskać ciało 2).

```callout
kind: definicja
title: Zasada zachowania pędu i dwa warunki jej stosowalności
text: |
  Jeżeli układ ciał jest **układem izolowanym**, czyli wypadkowa wszystkich sił zewnętrznych działających na ten układ jest równa zeru ($\vec{F}_{\text{zewn, wyp}} = \vec{0}$), to całkowity wektor pędu tego układu pozostaje stały w czasie:

  $$
  \vec{p}_{\text{całk}} = \vec{p}_1 + \vec{p}_2 + \dots + \vec{p}_n = \text{const} \iff \Delta\vec{p}_{\text{całk}} = \vec{0}
  $$

  Dla układu dwóch ciał przed oddziaływaniem ($\vec{p}_1, \vec{p}_2$) i po oddziaływaniu ($\vec{p}_1', \vec{p}_2'$) oznacza to:

  $$
  \vec{p}_1 + \vec{p}_2 = \vec{p}_1' + \vec{p}_2'
  $$

  **Dwie ważne sytuacje praktyczne, gdy nadal wolno stosować zasadę zachowania pędu:**
  1. **Zachowanie składowej pędu wzdłuż wybranej osi:** nawet jeśli wypadkowa sił zewnętrznych nie jest równa zeru w całej przestrzeni (np. w kierunku pionowym działa niezrównoważona siła ciężkości), ale jej składowa wzdłuż osi poziomej $OX$ wynosi zero ($F_{\text{zewn, wyp}, x} = 0$), to składowa całkowitego pędu wzdłuż osi $OX$ jest ściśle zachowana ($p_{\text{całk}, x} = \text{const}$).
  2. **Bardzo krótki czas zderzenia lub wybuchu:** w chwili gwałtownej eksplozji granatu w locie albo zderzenia dwóch kul siły wewnętrzne są o wiele rzędów wielkości większe od sił zewnętrznych (ciężkości czy tarcia), a czas oddziaływania $\Delta t$ jest ułamkiem milisekundy. Wtedy popęd sił zewnętrznych $\vec{F}_{\text{zewn, wyp, śr}}\,\Delta t$ jest pomijalnie mały i tuż przed zjawiskiem oraz tuż po nim całkowity pęd układu pozostaje w bardzo dobrym przybliżeniu zachowany.
```

## Odrzut rakiety w próżni – jak zasada zachowania pędu napędza loty kosmiczne?

Teraz wracamy do zagadki rakiety w próżni. Zastanów się, co stanowi nasz układ izolowany: nie sama metalowa skorupa rakiety, lecz **cały układ „rakieta + gazy spalinowe”**. Przejdź krok po kroku przez poniższą symulację i obserwuj słupki bilansu pędu oraz położenie środka masy całego układu.

```scene
model: fizyka/zderzenia-i-odrzut-rakiety
title: 'Rakieta w próżni: odrzut porcja po porcji'
caption: 'Rakieta z paliwem ma 10 t i spoczywa. Każda porcja gazu ma 1 t i wylatuje z prędkością 3 km/s względem rakiety. Masy w tonach, prędkości w km/s; odległości i rozmiary są umowne. Kamera stoi tam, gdzie rakieta była na początku.'
height: 450
markers: false
params: { tryb: rakieta, m0: 10, mg: 1 }
controls:
  - { id: porcje, label: Wyrzucone porcje gazu, type: slider, min: 0, max: 5, step: 1, value: 0 }
  - { id: u, label: Prędkość gazów względem rakiety, type: slider, min: 2, max: 4, step: 0.5, value: 3, unit: 'km/s' }
steps:
  - title: Start – wszystko stoi
    text: 'Rakieta wisi nieruchomo w próżni. Nie ma powietrza, ziemi ani niczego, od czego mogłaby się odepchnąć. Pęd całkowity układu: zero.'
    state: { porcje: 0, u: 3 }
  - title: Pierwsza porcja gazu
    text: 'Silnik wyrzuca do tyłu 1 t gazu. Gaz dostaje pęd w lewo, więc rakieta (teraz 9 t) musi dostać taki sam pęd w prawo: jej prędkość rośnie o $\Delta v = \frac{1 \cdot 3}{10} = 0{,}30\ \text{km/s}$. Słupki: $+2{,}7$ i $-2{,}7\ \text{t·km/s}$, suma 0.'
    state: { porcje: 1, u: 3 }
  - title: Od czego odepchnęła się rakieta?
    text: 'Od własnego gazu. W komorze spalania gaz i rakieta działają na siebie siłami równymi i przeciwnymi (III zasada dynamiki): rakieta pcha gaz do tyłu, gaz pcha rakietę do przodu. Otoczenie nie jest do tego potrzebne.'
    focus: gazy
    state: { porcje: 1, u: 3 }
  - title: Druga porcja – większy przyrost
    text: 'Przed drugim wyrzutem rakieta ma już tylko 9 t, więc ta sama porcja gazu rozpędza ją bardziej: $\Delta v = \frac{1 \cdot 3}{9} \approx 0{,}33\ \text{km/s}$, razem $0{,}63\ \text{km/s}$. Im lżejsza rakieta, tym więcej zyskuje na każdym wyrzucie.'
    state: { porcje: 2, u: 3 }
  - title: Pięć porcji
    text: 'Po pięciu wyrzutach rakieta ma masę 5 t i leci $1{,}94\ \text{km/s}$. Suma pędów rakiety i wszystkich gazów nadal wynosi zero, a środek masy całego układu (linia przerywana) nie ruszył się z miejsca.'
    focus: ped
    state: { porcje: 5, u: 3 }
  - title: Twoja kolej
    text: 'Zwiększ prędkość gazów do $4\ \text{km/s}$ i wyrzuć porcje jeszcze raz. O ile szybciej leci rakieta po pięciu wyrzutach? Dlatego konstruktorzy silników walczą o jak najszybszy wypływ gazów z dyszy.'
    state: { porcje: 0, u: 4 }
parts:
  - id: rakieta
    name: Rakieta
    text: 'Pomarańczowe kratki w kadłubie to zapas paliwa. Z każdą wyrzuconą porcją rakieta jest lżejsza i szybsza.'
  - id: gazy
    name: Porcje gazu
    text: 'Każda wylatuje z dyszy z prędkością $u$ względem rakiety. Unosi pęd skierowany do tyłu.'
  - id: srodek-masy
    name: Środek masy układu
    text: 'Na układ rakieta + gazy nie działają siły zewnętrzne, więc jego środek masy zostaje tam, gdzie był na początku.'
  - id: ped
    name: Bilans pędu
    text: 'Pęd rakiety (w prawo), łączny pęd wszystkich gazów (w lewo) i ich suma – zawsze zero.'
```

Zwróć uwagę na niezwykle ważną rzecz z kroku 2 i 4 w powyższej scenie:
- Dlaczego w pierwszym wyrzucie dzielimy przez $10\ \text{t}$, a nie przez pozostałe $9\ \text{t}$? Ponieważ $u = 3{,}0\ \text{km/s}$ to prędkość gazu **względem samej rakiety** (która rusza naprzód z prędkością $\Delta v_1$), więc względem nieruchomego obserwatora gaz leci do tyłu z prędkością $\Delta v_1 - u$. Z zasady zachowania pędu: $0 = 9\,\Delta v_1 + 1 \cdot (\Delta v_1 - 3{,}0) \implies 10\,\Delta v_1 = 3{,}0$, skąd $\Delta v_1 = 0{,}30\ \text{km/s}$, a gaz ucieka do tyłu z prędkością $3{,}0 - 0{,}30 = 2{,}70\ \text{km/s}$ względem nieruchomego obserwatora!
- Rakieta nie potrzebuje powietrza – co więcej, w próżni silnik rakietowy działa **sprawniej** niż w atmosferze, ponieważ otaczające powietrze nie hamuje kadłuba oporem aerodynamicznym ani nie stawia przeciwciśnienia gazom wypływającym z dyszy.

## Doświadczenie: wyznaczanie nieznanej masy wózka na torze powietrznym

Zasada zachowania pędu to nie tylko równanie na kartce – w pracowni fizycznej stanowi świetną wagę dynamiczną: pozwala wyznaczyć nieznaną masę ciała (albo nieznaną prędkość) bez kładzenia go na szalkę wagi, wyłącznie z pomiaru prędkości przed i po oddziaływaniu!

```callout
kind: doswiadczenie
title: 'Doświadczenie: Wyznaczanie nieznanej masy lub prędkości wózka na torze powietrznym'
text: |
  **Cel doświadczenia:** zbadanie oddziaływania (rozdepchnięcia lub zderzenia) dwóch wózków na torze powietrznym oraz wyznaczenie nieznanej masy $m_2$ drugiego wózka na podstawie zasady zachowania pędu (z kontrolą założeń modelu i niepewności pomiarowej).

  **Przyrządy i materiały:**
  - tor powietrzny z dmuchawą i poziomicą (do precyzyjnego wypoziomowania toru),
  - dwa wózki (wózek 1 o znanej masie $m_1$ zmierzonej na wadze elektronicznej oraz wózek 2 o nieznanej masie $m_2$) wyposażone w identyczne przesłony o znanej szerokości $d$,
  - cienka sprężyna rozpychająca (lub magnesy odpychające się) oraz nitka spajająca wózki na starcie,
  - dwie bramki optyczne z elektronicznym czasomierzem (rozdzielczość np. $\Delta t_{\text{min}} = 0{,}001\ \text{s}$),
  - waga laboratoryjna do końcowego sprawdzenia wyniku $m_2$.

  **Założenia modelu i przygotowanie (bezpieczeństwo i czynniki istotne):**
  1. Włącz dmuchawę i wypoziomuj tor powietrzny tak, aby swobodnie postawiony wózek nie zsuwał się ani w lewo, ani w prawo. Poduszka powietrzna redukuje tarcie niemal do zera, dzięki czemu składowa pozioma wypadkowej siły zewnętrznej spełnia warunek $F_{\text{zewn, wyp}, x} \approx 0$.
  2. Zadbaj o bezpieczeństwo: nie uruchamiaj dmuchawy przy zasłoniętym wlocie powietrza, a jeśli do uwolnienia ściśniętej sprężyny przepalasz nitkę, zachowaj ostrożność przy otwartym płomieniu (bezpieczniej przeciąć nitkę ostrymi nożyczkami, nie potrącając wózków!).

  **Przebieg pomiarów:**
  1. Ustaw oba wózki na środku toru, ściśnij między nimi lekką sprężynę i zwiąż je nitką tak, aby oba spoczywały ($v_{1\text{pocz}} = v_{2\text{pocz}} = 0$).
  2. Ostrożnie przetnij nitkę – siła wewnętrzna sprężyny odepchnie wózek 1 w lewo (przez bramkę 1) oraz wózek 2 w prawo (przez bramkę 2).
  3. Odczytaj czasy przelotu przesłon $t_1$ i $t_2$ przez bramki. Wartości prędkości wynoszą $v_1 = \frac{d}{t_1}$ oraz $v_2 = \frac{d}{t_2}$.
  4. Powtórz pomiar co najmniej $5$ razy i wyznacz średnie wartości $\bar{v}_1$ oraz $\bar{v}_2$ (albo średni stosunek $\frac{t_2}{t_1}$).

  **Analiza wyników i niepewność:**
  - Wybieramy oś $OX$ w prawo: $v_{1x} = -v_1$, $v_{2x} = +v_2$. Z zasady zachowania pędu $0 = m_1(-v_1) + m_2(+v_2)$, skąd po przekształceniu:

  $$
  m_2 = m_1 \frac{v_1}{v_2} = m_1 \frac{d / t_1}{d / t_2} = m_1 \frac{t_2}{t_1}
  $$

  - Zauważ eleganckie uproszczenie: jeśli obie przesłony mają jednakową szerokość $d$, to $d$ **skraca się** w równaniu, więc błąd pomiaru szerokości przesłony nie wpływa na wyznaczoną masę!
  - Główne źródła niepewności to: niewielki przechył toru, resztkowy opór powietrza, impuls nadany niechcący nożyczkami przy przecinaniu nitki oraz skończona rozdzielczość czasomierza i wagi. Porównaj wyznaczony przedział $m_2 \pm \Delta m_2$ ze wskazaniem wagi elektronicznej – jeśli wartości zgadzają się w granicach niepewności, model układu izolowanego został potwierdzony doświadczalnie.
```

## Przykłady rozwiązane krok po kroku

Zanim przejdziemy do rozwiązywania zadań rachunkowych z popędem, odrzutem i rozpadem ciał, przypomnij sobie dwie proste, ale absolutnie kluczowe zasady zapisu równań wzdłuż osi.

```recap
title: Znak składowej wektora na osi OX i rozwiązywanie równań liniowych
prompt: W zadaniach z zasady zachowania pędu większość błędów nie wynika z fizyki, lecz z pominięcia znaku minus przed prędkością skierowaną przeciwnie do osi. Odśwież te dwa kroki przed obliczeniami.
tabs:
  - label: Wybór osi OX i znaki składowych
    text: 'Przed wpisaniem choćby jednej liczby narysuj oś $OX$ i zaznacz jej zwrot strzałką (np. w prawo). Każda prędkość i siła skierowana zgodnie z osią dostaje znak $+$, a każda skierowana przeciwnie – znak $-$. Nieznaną składową prędkości (np. $v_x$) wpisuj do równania ze znakiem $+$, a właściwy znak wyjdzie sam z rozwiązania równania!'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/wektory-i-rozkladanie-na-skladowe
    linkLabel: Otwórz lekcję o wektorach i rozkładzie na składowe
  - label: Przekształcanie równań liniowych
    text: 'Równanie postaci $a + b x = c$ rozwiązujemy najpierw na literach: przenosimy $a$ na prawą stronę ze zmianą znaku ($bx = c - a$), a potem dzielimy obie strony przez niezerowy współczynnik $b$ ($x = \frac{c - a}{b}$). Dopiero do gotowego wzoru wstawiamy dane z jednostkami.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Otwórz lekcję o równaniach i układach równań
```

### Przykład 1: Popęd siły przy odbiciu piłki oraz z trójkątnego wykresu F(t)

W pierwszym przykładzie przećwiczymy dwa najważniejsze zastosowania popędu siły: wyznaczenie średniej siły zderzenia z pułapką znaku przy odbiciu oraz obliczenie zmiany prędkości z pola pod wykresem zmiennej siły $F_x(t)$.

```derivation
title: 'Przykład 1: Średnia siła przy odbiciu piłki oraz pole pod wykresem F(t)'
intro: 'Rozwiąż dwa osobne przypadki, pilnując osi, znaków składowych i kontroli jednostek w każdym kroku.'
parts:
  - label: 'a) Odbicie piłki tenisowej od ściany'
    task: '\begin{gathered}m = 0{,}060\ \text{kg},\; v_1 = 25\ \text{m/s},\; \Delta t = 0{,}0050\ \text{s}, \\ v_2 = 20\ \text{m/s}\text{ (w przeciwną stronę)} \implies F_{\text{śr}, x} =\;?\end{gathered}'
    idea: 'W kierunku poziomym działa na piłkę wyłącznie siła ze strony pionowej ściany (opór powietrza pomijamy). Wybieramy oś $OX$ zgodnie z początkowym kierunkiem lotu piłki (ku ścianie), zapisujemy składowe prędkości ze znakami ($v_{1x} = +25\ \text{m/s}$, $v_{2x} = -20\ \text{m/s}$) i wyznaczamy składową średniej siły ze wzoru $F_{\text{śr}, x} = \frac{m(v_{2x} - v_{1x})}{\Delta t}$.'
    steps:
      - label: 'Punkt wyjścia – postać pędowa II zasady dynamiki wzdłuż osi OX'
        eq: 'F_{\text{śr}, x} = \frac{\Delta p_x}{\Delta t}'
        op: 'Rozpisujemy zmianę składowej pędu $\Delta p_x = p_{2x} - p_{1x} = m v_{2x} - m v_{1x}$'
        why: 'Z definicji zmiana wielkości fizycznej to zawsze wartość końcowa minus wartość początkowa. Masa piłki jest stała, więc w obu chwilach mnożymy przez to samo $m$.'
      - eq: 'F_{\text{śr}, x} = \frac{m v_{2x} - m v_{1x}}{\Delta t}'
        op: 'Wyłączamy wspólną masę $m$ przed nawias w liczniku'
        why: 'Otrzymujemy przejrzysty wzór na literach, w którym natychmiast widać różnicę składowych prędkości ze znakami.'
      - eq: 'F_{\text{śr}, x} = \frac{m\left(v_{2x} - v_{1x}\right)}{\Delta t}'
        op: 'Sprawdzamy jednostki i podstawiamy dane: $m = 0{,}060\ \text{kg}$, $v_{1x} = +25\ \text{m/s}$, $v_{2x} = -20\ \text{m/s}$, $\Delta t = 0{,}0050\ \text{s}$'
        why: 'Ponieważ piłka odbija się w przeciwną stronę niż zwrot osi $OX$, składowa $v_{2x}$ musi mieć znak minus! Jednostka wyrażenia: $\frac{\text{kg}\cdot\text{m/s}}{\text{s}} = \frac{\text{kg}\cdot\text{m}}{\text{s}^2} = \text{N}$.'
      - eq: '\begin{gathered}F_{\text{śr}, x} = \\ \frac{0{,}060\ \text{kg} \cdot \left(-20\ \text{m/s} - 25\ \text{m/s}\right)}{0{,}0050\ \text{s}}\end{gathered}'
        op: 'Obliczamy różnicę w nawiasie: $-20 - 25 = -45\ \text{m/s}$'
        why: 'Odejmując liczbę dodatnią od ujemnej, otrzymujemy liczbę jeszcze bardziej ujemną – wartości prędkości się dodają ($20 + 25 = 45$), a nie odejmują!'
      - eq: '\begin{gathered}F_{\text{śr}, x} = \\ \frac{0{,}060\ \text{kg} \cdot \left(-45\ \text{m/s}\right)}{0{,}0050\ \text{s}}\end{gathered}'
        op: 'Mnożymy w liczniku: $0{,}060 \cdot (-45) = -2{,}7\ \text{kg}\cdot\text{m/s}$'
        why: 'Otrzymana liczba $-2{,}7\ \text{kg}\cdot\text{m/s}$ to dokładna zmiana pędu piłki $\Delta p_x$ (czyli popęd siły działającej ze strony ściany).'
      - eq: '\begin{gathered}F_{\text{śr}, x} = \\ \frac{-2{,}7\ \text{kg}\cdot\text{m/s}}{0{,}0050\ \text{s}}\end{gathered}'
        op: 'Dzielimy $-2{,}7$ przez $0{,}0050$ (czyli mnożymy $-2{,}7$ przez $200$)'
        why: 'Ponieważ $0{,}0050 = \frac{5}{1000} = \frac{1}{200}$, dzielenie przez $0{,}0050$ daje $-2{,}7 \cdot 200 = -540$.'
    final: '\begin{gathered}F_{\text{śr}, x} = -540\ \text{N} \\ \left(F_{\text{śr}} = 540\ \text{N}\right)\end{gathered}'
  - label: 'b) Krążek hokejowy rozpędzany zmienną siłą z trójkątnego wykresu F(t)'
    task: '\begin{gathered}m = 0{,}15\ \text{kg},\; v_{0x} = 0,\; F_{\max} = 180\ \text{N}, \\ \Delta t = 0{,}030\ \text{s}\text{ (wykres trójkątny)} \implies J_x,\; v_x =\;?\end{gathered}'
    idea: 'Składowa siły rośnie liniowo od $0$ do $180\ \text{N}$ i maleje liniowo do $0$ w czasie $\Delta t = 0{,}030\ \text{s}$, więc wykresem $F_x(t)$ jest trójkąt. Jego pole daje popęd $J_x$, który z twierdzenia $J_x = \Delta p_x$ pozwala obliczyć prędkość końcową krążka (zakładamy brak tarcia lodu).'
    steps:
      - label: 'Popęd jako pole trójkąta pod wykresem $F_x(t)$'
        eq: 'J_x = \frac{1}{2} \cdot \Delta t \cdot F_{\max}'
        op: 'Podstawiamy dane liczbowe z jednostkami: $\Delta t = 0{,}030\ \text{s}$ oraz $F_{\max} = 180\ \text{N}$'
        why: 'Pole trójkąta o podstawie $\Delta t$ i wysokości $F_{\max}$ wynosi $\frac{1}{2}\cdot\text{podstawa}\cdot\text{wysokość}$, a iloczyn jednostek $\text{s}\cdot\text{N} = \text{N}\cdot\text{s} = \text{kg}\cdot\text{m/s}$ jest poprawną jednostką popędu.'
      - eq: '\begin{gathered}J_x = \frac{1}{2} \cdot 0{,}030\ \text{s} \cdot 180\ \text{N} \\ = 2{,}7\ \text{N}\cdot\text{s}\end{gathered}'
        op: 'Zapisujemy związek popędu ze zmianą pędu krążka: $J_x = m v_x - m v_{0x}$'
        why: 'Na gładkim lodzie wypadkowa siła pozioma jest równa sile kija hokejowego, więc cały popęd zamienia się w przyrost pędu krążka.'
      - eq: 'm v_x - m v_{0x} = J_x'
        op: 'Podstawiamy $v_{0x} = 0$ i dzielimy obie strony przez masę krążka $m > 0$'
        why: 'Ponieważ początkowo krążek spoczywał ($v_{0x} = 0$), pęd początkowy wynosi zero i zostaje równanie $m v_x = J_x$.'
      - eq: 'v_x = \frac{J_x}{m}'
        op: 'Podstawiamy $J_x = 2{,}7\ \text{kg}\cdot\text{m/s}$ oraz $m = 0{,}15\ \text{kg}$ i skracamy jednostki'
        why: 'Zapisanie $1\ \text{N}\cdot\text{s} = 1\ \text{kg}\cdot\text{m/s}$ pozwala skrócić kilogramy: $\frac{\text{kg}\cdot\text{m/s}}{\text{kg}} = \text{m/s}$.'
      - eq: 'v_x = \frac{2{,}7\ \text{kg}\cdot\text{m/s}}{0{,}15\ \text{kg}}'
        op: 'Przesuwamy przecinek o dwa miejsca w prawo w liczniku i mianowniku: $\frac{270}{15} = 18$'
        why: 'Mamy $15 \cdot 10 = 150$ oraz $15 \cdot 8 = 120$, razem $150 + 120 = 270$, więc wynik dzielenia jest dokładny.'
    final: 'J_x = 2{,}7\ \text{N}\cdot\text{s}, \quad v_x = 18\ \text{m/s}'
result: 'W podpunkcie a) minus przy $F_{\text{śr}, x} = -540\ \text{N}$ oznacza, że ściana działa na piłkę w stronę przeciwną do osi $OX$ (odpycha ją od siebie) z wartością średnią $540\ \text{N}$. Zauważ, jak ogromna jest to siła dla piłeczki o ciężarze zaledwie ok. $0{,}6\ \text{N}$! W podpunkcie b) średnia siła kija wynosi $F_{\text{śr}} = \frac{2{,}7\ \text{N}\cdot\text{s}}{0{,}030\ \text{s}} = 90\ \text{N}$, czyli dokładnie połowę siły maksymalnej $180\ \text{N}$.'
```

### Przykład 2: Odrzut łódki podczas wyskoku na brzeg

Wyobraź sobie osobę stojącą w nieruchomej łódce blisko pomostu. W chwili skoku na brzeg nogi odpychają łódkę do tyłu, więc łódka ucieka na wodę – czasem tak szybko, że nieostrożny skoczek ląduje w jeziorze! Policzmy prędkość odrzutu łódki w układzie odniesienia związanym z brzegiem (spokojną wodą), przyjmując założenie modelu: podczas bardzo krótkiego odbicia pomijamy opór wody w kierunku poziomym.

```derivation
title: 'Przykład 2: Prędkość odrzutu łódki przy wyskoku człowieka'
intro: 'Człowiek o masie $m = 60\ \text{kg}$ stoi w spoczywającej na spokojnej wodzie łódce o masie $M = 120\ \text{kg}$. Człowiek wyskakuje poziomo ku brzegowi z prędkością $v_{\text{cz}} = 3{,}0\ \text{m/s}$ względem wody. Oblicz prędkość odrzutu łódki względem wody (zaniedbujemy poziomy opór wody podczas krótkiego skoku).'
task: '\begin{gathered}m = 60\ \text{kg},\; M = 120\ \text{kg}, \\ v_{\text{cz}, x} = +3{,}0\ \text{m/s} \implies v_{\text{ł}, x} =\;?\end{gathered}'
idea: 'W kierunku poziomym wypadkowa sił zewnętrznych działających na układ „człowiek + łódka” wynosi zero (ciężar i siła wyporu równoważą się pionowo, a opór wody zaniedbujemy). Wybieramy oś $OX$ w stronę brzegu, zapisujemy zasadę zachowania składowej pędu $p_{\text{pocz}, x} = p_{\text{końc}, x}$ i wyznaczamy $v_{\text{ł}, x}$ na literach.'
steps:
  - label: 'Bilans składowej pędu przed skokiem i tuż po skoku'
    eq: 'p_{\text{pocz}, x} = p_{\text{końc}, x}'
    op: 'Wstawiamy pęd początkowy równy $0$ oraz sumę pędów człowieka i łódki po skoku'
    why: 'Przed skokiem zarówno człowiek, jak i łódka spoczywają względem wody, więc $p_{\text{pocz}, x} = (m + M)\cdot 0 = 0$. Po skoku ich pęd całkowity wzdłuż osi $OX$ wynosi $m v_{\text{cz}, x} + M v_{\text{ł}, x}$.'
  - eq: '0 = m v_{\text{cz}, x} + M v_{\text{ł}, x}'
    op: 'Przenosimy wyraz $m v_{\text{cz}, x}$ na drugą stronę ze zmianą znaku i zapisujemy człon z niewiadomą po lewej'
    why: 'Izolujemy człon zawierający szukaną składową prędkości łódki $v_{\text{ł}, x}$. Nie zgadujemy znaku $v_{\text{ł}, x}$ z góry – równanie samo go wyznaczy.'
  - eq: 'M v_{\text{ł}, x} = -m v_{\text{cz}, x}'
    op: 'Dzielimy obie strony przez masę łódki $M > 0$'
    why: 'Otrzymujemy wzór ogólny na literach, który działa dla dowolnych mas człowieka i łódki.'
  - eq: 'v_{\text{ł}, x} = -\frac{m}{M} v_{\text{cz}, x}'
    op: 'Sprawdzamy jednostki i podstawiamy $m = 60\ \text{kg}$, $M = 120\ \text{kg}$ oraz $v_{\text{cz}, x} = +3{,}0\ \text{m/s}$'
    why: 'Stosunek mas $\frac{\text{kg}}{\text{kg}}$ jest bezwymiarowy, więc wynik ma jednostkę $\text{m/s}$.'
  - eq: '\begin{gathered}v_{\text{ł}, x} = \\ -\frac{60\ \text{kg}}{120\ \text{kg}} \cdot 3{,}0\ \text{m/s}\end{gathered}'
    op: 'Skracamy ułamek $\frac{60}{120} = \frac{1}{2} = 0{,}50$ i wykonujemy mnożenie'
    why: 'Masa człowieka stanowi dokładnie połowę masy łódki, więc wartość prędkości odrzutu łódki jest połową prędkości skoku.'
final: 'v_{\text{ł}, x} = -1{,}5\ \text{m/s}'
result: 'Znak minus oznacza, że łódka odpływa w stronę przeciwną do zwrotu osi $OX$ (czyli od brzegu w głąb jeziora) z prędkością o wartości $1{,}5\ \text{m/s}$. Gdyby łódka była lekka (np. kajak $M = 20\ \text{kg}$), jej odrzut byłby aż trzy razy szybszy niż prędkość wyskoku człowieka!'
```

### Przykład 3: Rozpad spoczywającego obiektu w jednym i dwóch wymiarach

Co się dzieje, gdy spoczywający obiekt (na przykład pocisk fajerwerków w najwyższym punkcie toru albo moduł sondy kosmicznej w próżni) rozpada się wskutek wewnętrznego ładunku na dwa albo trzy odłamki? Ponieważ eksplozja jest oddziaływaniem wewnętrznym, wektorowa suma pędów wszystkich odłamków tuż po rozpadzie musi być równa początkowemu wektorowi pędu (czyli zeru). W przypadku dwuwymiarowym (rozpad na trzy odłamki na płaszczyźnie) skorzystamy z dodawania prostopadłych składowych oraz twierdzenia Pitagorasa.

```recap
title: Jak z prostopadłych składowych pędu wyznaczyć jego wartość?
prompt: W podpunkcie b) poniższego przykładu pęd trzeciego odłamka ma dwie niezerowe, prostopadłe składowe $p_{3x}$ i $p_{3y}$. Jeśli chcesz odświeżyć twierdzenie Pitagorasa dla wektorów i obliczenia z pierwiastkami, wybierz kartę.
tabs:
  - label: Wartość wektora ze składowych prostokątnych
    text: 'Jeżeli wektor $\vec{p}_3$ leży w płaszczyźnie $OXY$ i ma składowe prostokątne $p_{3x}$ oraz $p_{3y}$, to tworzą one przyprostokątne trójkąta prostokątnego, którego przeciwprostokątną jest długość wektora: $p_3 = \sqrt{p_{3x}^2 + p_{3y}^2}$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/wektory-i-rozkladanie-na-skladowe
    linkLabel: Otwórz lekcję o wektorach i składowych
  - label: Kwadrat liczby ujemnej i pierwiastek
    text: 'Kwadrat liczby ujemnej jest zawsze dodatni: $(-30)^2 = +900$ oraz $(-40)^2 = +1600$. Pierwiastek kwadratowy $\sqrt{a}$ dla $a \ge 0$ jest zawsze nieujemny, dlatego długość wektora $p_3$ jest liczbą dodatnią.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki
    linkLabel: Otwórz lekcję o potęgach i pierwiastkach
```

```derivation
title: 'Przykład 3: Rozpad spoczywającego obiektu – przypadek 1D oraz 2D pod kątem prostym'
intro: 'Porównaj rozpad na dwa odłamki wzdłuż jednej prostej oraz rozpad na trzy odłamki w płaszczyźnie poziomej (zakładamy brak sił zewnętrznych podczas krótkiej eksplozji).'
parts:
  - label: 'a) Rozpad 1D na dwa odłamki'
    task: '\begin{gathered}M = 5{,}0\ \text{kg}\text{ (spoczywa)},\; m_1 = 2{,}0\ \text{kg}, \\ v_{1x} = -15\ \text{m/s} \implies m_2,\; v_{2x} =\;?\end{gathered}'
    idea: 'Z zachowania masy obliczamy $m_2 = M - m_1$, a z zasady zachowania pędu wzdłuż osi $OX$ ($0 = m_1 v_{1x} + m_2 v_{2x}$) wyznaczamy składową prędkości drugiego odłamka.'
    steps:
      - label: 'Masa drugiego odłamka i równanie pędu na osi OX'
        eq: '\begin{gathered}m_2 = M - m_1 \\ = 5{,}0\ \text{kg} - 2{,}0\ \text{kg} = 3{,}0\ \text{kg}\end{gathered}'
        op: 'Zapisujemy zasadę zachowania składowej pędu dla obu odłamków'
        why: 'Suma mas odłamków jest równa masie obiektu przed rozpadem (zaniedbujemy masę gazów z małego ładunku). Pęd początkowy wynosi zero.'
      - eq: '0 = m_1 v_{1x} + m_2 v_{2x}'
        op: 'Przenosimy wyraz $m_1 v_{1x}$ na drugą stronę ze zmianą znaku i zapisujemy człon $m_2 v_{2x}$ po lewej'
        why: 'Izolujemy wyraz z szukaną składową prędkości $v_{2x}$ przed podzieleniem przez masę.'
      - eq: 'm_2 v_{2x} = -m_1 v_{1x}'
        op: 'Dzielimy obie strony przez $m_2 > 0$'
        why: 'Przekształcamy równanie na literach przed podstawieniem liczb, aby zachować pełną kontrolę nad znakami.'
      - eq: 'v_{2x} = -\frac{m_1}{m_2} v_{1x}'
        op: 'Podstawiamy $m_1 = 2{,}0\ \text{kg}$, $m_2 = 3{,}0\ \text{kg}$ oraz $v_{1x} = -15\ \text{m/s}$'
        why: 'Zwróć uwagę na podwójny minus: minus ze wzoru oraz minus ze składowej $v_{1x} = -15\ \text{m/s}$ dadzą wynik dodatni.'
      - eq: '\begin{gathered}v_{2x} = \\ -\frac{2{,}0\ \text{kg}}{3{,}0\ \text{kg}} \cdot \left(-15\ \text{m/s}\right)\end{gathered}'
        op: 'Skracamy $-15$ przez $3{,}0$, dostając $-5{,}0$, i mnożymy $-2{,}0 \cdot (-5{,}0) = +10$'
        why: 'Sprawdzenie: $p_{1x} + p_{2x} = 2{,}0\cdot(-15) + 3{,}0\cdot(+10) = -30 + 30 = 0\ \text{kg}\cdot\text{m/s}$.'
    final: 'm_2 = 3{,}0\ \text{kg}, \quad v_{2x} = +10\ \text{m/s}'
  - label: 'b) Rozpad 2D na trzy odłamki (dwa odlatują pod kątem 90°)'
    task: '\begin{gathered}M = 6{,}0\ \text{kg}\text{ (spoczywa)}, \\ m_1 = 1{,}5\ \text{kg}\; (v_{1x} = +20\ \text{m/s},\; v_{1y} = 0), \\ m_2 = 2{,}0\ \text{kg}\; (v_{2x} = 0,\; v_{2y} = +20\ \text{m/s}), \\ p_3,\; v_3 =\;?\end{gathered}'
    idea: 'Zasadę zachowania pędu zapisujemy niezależnie dla osi $OX$ (wschód) i dla osi $OY$ (północ). Otrzymujemy obie składowe wektora $\vec{p}_3$, z twierdzenia Pitagorasa liczymy wartość pędu $p_3$, a potem dzielimy przez masę trzeciego odłamka $m_3 = M - m_1 - m_2$.'
    steps:
      - label: 'Masa trzeciego odłamka oraz pędy odłamków 1 i 2'
        eq: '\begin{gathered}m_3 = 6{,}0\ \text{kg} - 1{,}5\ \text{kg} - 2{,}0\ \text{kg} = 2{,}5\ \text{kg} \\ p_{1x} = 1{,}5\ \text{kg} \cdot 20\ \text{m/s} = +30\ \text{kg}\cdot\text{m/s} \\ p_{2y} = 2{,}0\ \text{kg} \cdot 20\ \text{m/s} = +40\ \text{kg}\cdot\text{m/s} \\ p_{1y} = 0, \quad p_{2x} = 0\end{gathered}'
        op: 'Zapisujemy zasadę zachowania pędu osobno wzdłuż osi $OX$ i osobno wzdłuż osi $OY$'
        why: 'Równanie wektorowe $\vec{p}_1 + \vec{p}_2 + \vec{p}_3 = \vec{0}$ jest równoważne dwóm równaniom skalarnym dla współrzędnych: suma składowych $x$ wynosi zero i suma składowych $y$ wynosi zero.'
      - eq: '\begin{gathered}p_{1x} + p_{2x} + p_{3x} = 0 \\ \implies p_{3x} = -p_{1x} = -30\ \text{kg}\cdot\text{m/s} \\ p_{1y} + p_{2y} + p_{3y} = 0 \\ \implies p_{3y} = -p_{2y} = -40\ \text{kg}\cdot\text{m/s}\end{gathered}'
        op: 'Obliczamy wartość wektora pędu $p_3$ z twierdzenia Pitagorasa: $p_3 = \sqrt{p_{3x}^2 + p_{3y}^2}$'
        why: 'Składowe $p_{3x}$ i $p_{3y}$ są do siebie prostopadłe, więc wartość wektora $\vec{p}_3$ jest równa przekątnej prostokąta o bokach $|p_{3x}|$ i $|p_{3y}|$.'
      - eq: '\begin{gathered}p_3 = \sqrt{(-30)^2 + (-40)^2}\ \text{kg}\cdot\text{m/s} \\ = \sqrt{900 + 1600}\ \text{kg}\cdot\text{m/s} \\ = \sqrt{2500}\ \text{kg}\cdot\text{m/s} = 50\ \text{kg}\cdot\text{m/s}\end{gathered}'
        op: 'Dzielimy wartość pędu $p_3$ przez masę trzeciego odłamka $m_3$, aby wyznaczyć jego prędkość $v_3 = \frac{p_3}{m_3}$'
        why: 'Z definicji wartości pędu $p_3 = m_3 v_3$, a kierunek wektora prędkości $\vec{v}_3$ pokrywa się z kierunkiem wektora $\vec{p}_3$ (ćwiartka trzecia: zachód–południe, pod kątem $\theta$, dla którego $\tan\theta = \frac{40}{30} = \frac{4}{3}$, czyli ok. $53^\circ$ na południe od kierunku zachodniego).'
      - eq: '\begin{gathered}v_3 = \frac{p_3}{m_3} \\ = \frac{50\ \text{kg}\cdot\text{m/s}}{2{,}5\ \text{kg}}\end{gathered}'
        op: 'Wykonujemy dzielenie $\frac{50}{2{,}5} = \frac{500}{25} = 20$ i skracamy kilogramy'
        why: 'Sprawdzenie jednostek: $\frac{\text{kg}\cdot\text{m/s}}{\text{kg}} = \text{m/s}$.'
    final: 'p_3 = 50\ \text{kg}\cdot\text{m/s}, \quad v_3 = 20\ \text{m/s}'
result: 'W rozpadzie na trzy części w płaszczyźnie wektor pędu trzeciego odłamka $\vec{p}_3 = -(\vec{p}_1 + \vec{p}_2)$ jest zawsze przeciwny do wektorowej sumy pędów dwóch pozostałych odłamków – dzięki temu całkowity wektor pędu pozostaje równy zeru!'
```

## Zadania do samodzielnej próby

Rozwiąż poniższe trzy zadania na kartce – zaczynaj zawsze od narysowania osi $OX$, zapisania równań na literach i sprawdzenia jednostek, a dopiero potem odsłoń rozwiązanie krok po kroku.

```reveal
title: 'Zadanie 1: Zatrzymanie kulki z plasteliny kontra odbicie kulki gumowej'
prompt: 'Kulka z plasteliny i kulka gumowa mają taką samą masę $m = 0{,}20\ \text{kg}$ i lecą poziomo po gładkim torze w prawo z prędkością $v_1 = 10\ \text{m/s}$ w stronę pionowej ściany. Obie stykają się ze ścianą przez taki sam czas $\Delta t = 0{,}040\ \text{s}$. Kulka z plasteliny przykleja się do ściany i zatrzymuje ($v_2 = 0$), natomiast kulka gumowa odbija się dokładnie w przeciwną stronę z tą samą wartością prędkości $v_2 = 10\ \text{m/s}$. Oblicz składową poziomą i wartość średniej siły, którą ściana działa na każdą z kulek (opór powietrza i tarcie o tor pomijamy).'
hint: 'Wybierz oś $OX$ w prawo (w stronę ściany). Dla plasteliny $v_{1x} = +10\ \text{m/s}$, $v_{2x} = 0$. Dla gumy $v_{1x} = +10\ \text{m/s}$, $v_{2x} = -10\ \text{m/s}$. Pamiętaj o znaku minus przy odejmowaniu $v_{2x} - v_{1x}$!'
parts:
  - label: 'a) Kulka z plasteliny (przykleja się do ściany)'
    task: '\begin{gathered}m = 0{,}20\ \text{kg},\; v_{1x} = +10\ \text{m/s}, \\ v_{2x} = 0,\; \Delta t = 0{,}040\ \text{s}\end{gathered}'
    idea: 'Stosujemy postać pędową II zasady dynamiki wzdłuż osi $OX$: $F_{\text{śr}, x} = \frac{m(v_{2x} - v_{1x})}{\Delta t}$.'
    steps:
      - eq: 'F_{\text{śr}, x} = \frac{m\left(v_{2x} - v_{1x}\right)}{\Delta t}'
        op: 'Podstawiamy dane liczbowe z jednostkami dla kulki z plasteliny'
        why: 'Końcowa prędkość kulki przyklejonej do nieruchomej ściany wynosi zero.'
      - eq: '\begin{gathered}F_{\text{śr}, x} = \\ \frac{0{,}20\ \text{kg} \cdot \left(0 - 10\ \text{m/s}\right)}{0{,}040\ \text{s}}\end{gathered}'
        op: 'Obliczamy zmianę pędu w liczniku: $0{,}20 \cdot (-10) = -2{,}0\ \text{kg}\cdot\text{m/s}$'
        why: 'Jednostka $\frac{\text{kg}\cdot\text{m/s}}{\text{s}} = \text{N}$.'
      - eq: '\begin{gathered}F_{\text{śr}, x} = \\ \frac{-2{,}0\ \text{kg}\cdot\text{m/s}}{0{,}040\ \text{s}}\end{gathered}'
        op: 'Dzielimy $-2{,}0$ przez $0{,}040$ (czyli $-2000 : 40 = -50$)'
        why: 'Znak minus oznacza siłę skierowaną w lewo (od ściany).'
    final: '\begin{gathered}F_{\text{śr}, x} = -50\ \text{N} \\ \left(F_{\text{śr}} = 50\ \text{N}\right)\end{gathered}'
  - label: 'b) Kulka gumowa (odbija się w przeciwną stronę)'
    task: '\begin{gathered}m = 0{,}20\ \text{kg},\; v_{1x} = +10\ \text{m/s}, \\ v_{2x} = -10\ \text{m/s},\; \Delta t = 0{,}040\ \text{s}\end{gathered}'
    idea: 'Wstawiamy $v_{2x} = -10\ \text{m/s}$ ze znakiem minus do tego samego wzoru na średnią siłę.'
    steps:
      - eq: 'F_{\text{śr}, x} = \frac{m\left(v_{2x} - v_{1x}\right)}{\Delta t}'
        op: 'Podstawiamy $v_{2x} = -10\ \text{m/s}$ oraz $v_{1x} = +10\ \text{m/s}$'
        why: 'Po odbiciu kulka porusza się w lewo, czyli przeciwnie do zwrotu osi $OX$, więc jej składowa prędkości jest ujemna.'
      - eq: '\begin{gathered}F_{\text{śr}, x} = \\ \frac{0{,}20\ \text{kg} \cdot \left(-10\ \text{m/s} - 10\ \text{m/s}\right)}{0{,}040\ \text{s}}\end{gathered}'
        op: 'Obliczamy nawias ($-10 - 10 = -20\ \text{m/s}$) i mnożymy przez $0{,}20\ \text{kg}$'
        why: 'Zmiana pędu przy sprężystym odbiciu wynosi $-2mv = -4{,}0\ \text{kg}\cdot\text{m/s}$, czyli dokładnie dwa razy więcej niż przy zatrzymaniu.'
      - eq: '\begin{gathered}F_{\text{śr}, x} = \\ \frac{-4{,}0\ \text{kg}\cdot\text{m/s}}{0{,}040\ \text{s}}\end{gathered}'
        op: 'Dzielimy $-4{,}0$ przez $0{,}040$ (czyli $-4000 : 40 = -100$)'
        why: 'Przy tym samym czasie kontaktu $\Delta t$ dwukrotnie większa zmiana pędu oznacza dwukrotnie większą średnią siłę.'
    final: '\begin{gathered}F_{\text{śr}, x} = -100\ \text{N} \\ \left(F_{\text{śr}} = 100\ \text{N}\right)\end{gathered}'
result: 'Ściana działa na odbijającą się kulkę gumową siłą o wartości $100\ \text{N}$ – dokładnie dwa razy większą niż na kulkę z plasteliny ($50\ \text{N}$). Z III zasady dynamiki wynika, że odbijająca się kulka gumowa także uderza w ścianę z dwukrotnie większą siłą (dlatego np. turbiny wodne Peltona projektuje się tak, aby strumień wody zawracał, a nie tylko hamował!).'
```

```reveal
title: 'Zadanie 2: Wyznaczenie nieznanej masy wózka na torze powietrznym'
prompt: 'Na wypoziomowanym torze powietrznym spoczywają dwa wózki rozdzielone ściśniętą lekką sprężyną i związane nitką. Masa wózka A wynosi $m_A = 0{,}30\ \text{kg}$, a masa wózka B jest nieznana. Po przecięciu nitki bramki optyczne zmierzyły prędkość wózka A równą $1{,}2\ \text{m/s}$ w lewo oraz prędkość wózka B równą $0{,}80\ \text{m/s}$ w prawo. Wyznacz nieznaną masę $m_B$ wózka B (zaniedbujemy tarcie i opór powietrza).'
hint: 'Wybierz oś $OX$ w prawo: wtedy $v_{Ax} = -1{,}2\ \text{m/s}$ oraz $v_{Bx} = +0{,}80\ \text{m/s}$. Zapisz $0 = m_A v_{Ax} + m_B v_{Bx}$ i wyznacz $m_B$.'
idea: 'Na wypoziomowanym torze powietrznym wypadkowa sił zewnętrznych w poziomie jest pomijalna, więc składowa pędu wzdłuż osi $OX$ jest zachowana. Wyznaczamy $m_B$ na literach z równania $0 = m_A v_{Ax} + m_B v_{Bx}$.'
steps:
  - eq: 'p_{\text{pocz}, x} = p_{\text{końc}, x}'
    op: 'Podstawiamy pęd początkowy równy $0$ oraz sumę pędów obu wózków po rozepchnięciu'
    why: 'Przed przecięciem nitki oba wózki były nieruchome, więc całkowity pęd układu wynosił zero.'
  - eq: '0 = m_A v_{Ax} + m_B v_{Bx}'
    op: 'Przenosimy wyraz $m_A v_{Ax}$ na drugą stronę ze zmianą znaku i zapisujemy człon $m_B v_{Bx}$ po lewej'
    why: 'Izolujemy człon z szukaną masą $m_B$.'
  - eq: 'm_B v_{Bx} = -m_A v_{Ax}'
    op: 'Dzielimy obie strony przez $v_{Bx} \neq 0$'
    why: 'Otrzymujemy gotowy wzór na masę $m_B$ bez żadnych zaokrągleń pośrednich.'
  - eq: 'm_B = -\frac{m_A v_{Ax}}{v_{Bx}}'
    op: 'Sprawdzamy jednostki i podstawiamy $m_A = 0{,}30\ \text{kg}$, $v_{Ax} = -1{,}2\ \text{m/s}$, $v_{Bx} = +0{,}80\ \text{m/s}$'
    why: 'Jednostki prędkości $\text{m/s}$ w liczniku i mianowniku skracają się, zostają kilogramy. Dwa minusy dają dodatnią masę!'
  - eq: '\begin{gathered}m_B = \\ -\frac{0{,}30\ \text{kg} \cdot \left(-1{,}2\ \text{m/s}\right)}{0{,}80\ \text{m/s}}\end{gathered}'
    op: 'Mnożymy w liczniku: $-0{,}30 \cdot (-1{,}2) = +0{,}36$ i dzielimy przez $0{,}80$'
    why: 'Ułamek $\frac{0{,}36}{0{,}80} = \frac{36}{80} = \frac{9}{20} = 0{,}45$.'
final: 'm_B = 0{,}45\ \text{kg}'
result: 'Wózek B ma masę $0{,}45\ \text{kg}$. Zgadza się to z intuicją fizyczną: wózek B uzyskał mniejszą prędkość ($0{,}80\ \text{m/s}$) niż wózek A ($1{,}2\ \text{m/s}$), więc musi być cięższy w tym samym stosunku ($\frac{1{,}2}{0{,}80} = 1{,}5$, a $1{,}5 \cdot 0{,}30\ \text{kg} = 0{,}45\ \text{kg}$).'
```

```reveal
title: 'Zadanie 3: Łyżwiarz łapiący piłkę lekarską lecącą naprzeciwko'
prompt: 'Łyżwiarz o masie $M = 56\ \text{kg}$ sunie po gładkim lodzie w prawo z prędkością $v_1 = 1{,}5\ \text{m/s}$. Naprzeciwko niego (poziomo w lewo) leci piłka lekarska o masie $m = 4{,}0\ \text{kg}$ z prędkością $v_2 = 6{,}0\ \text{m/s}$. Łyżwiarz łapie piłkę i trzyma ją przy sobie. Oblicz wartość i kierunek prędkości łyżwiarza z piłką tuż po złapaniu (zaniedbujemy tarcie łyżew o lód i opór powietrza).'
hint: 'Wybierz oś $OX$ w prawo: wtedy $v_{1x} = +1{,}5\ \text{m/s}$, a $v_{2x} = -6{,}0\ \text{m/s}$. Po złapaniu łyżwiarz i piłka tworzą jedno ciało o masie $M + m$ poruszające się ze wspólną składową prędkości $u_x$.'
idea: 'W poziomie układ „łyżwiarz + piłka” jest izolowany, więc łączny pęd przed złapaniem $M v_{1x} + m v_{2x}$ jest równy pędowi po złapaniu $(M + m) u_x$.'
steps:
  - eq: 'M v_{1x} + m v_{2x} = (M + m)\,u_x'
    op: 'Dzielimy obie strony równania przez łączną masę $(M + m) > 0$'
    why: 'Wyznaczamy szukaną wspólną składową prędkości $u_x$ na literach.'
  - eq: 'u_x = \frac{M v_{1x} + m v_{2x}}{M + m}'
    op: 'Sprawdzamy jednostki i podstawiamy dane ze znakami: $M = 56\ \text{kg}$, $v_{1x} = +1{,}5\ \text{m/s}$, $m = 4{,}0\ \text{kg}$, $v_{2x} = -6{,}0\ \text{m/s}$'
    why: 'W liczniku mamy jednostkę pędu $\text{kg}\cdot\text{m/s}$, a w mianowniku masę $\text{kg}$, więc wynik ma jednostkę $\text{m/s}$.'
  - eq: '\begin{gathered}u_x = \\ \frac{56\ \text{kg} \cdot 1{,}5\ \text{m/s} + 4{,}0\ \text{kg} \cdot \left(-6{,}0\ \text{m/s}\right)}{56\ \text{kg} + 4{,}0\ \text{kg}}\end{gathered}'
    op: 'Obliczamy osobno pędy w liczniku ($56 \cdot 1{,}5 = 84$ oraz $4{,}0 \cdot (-6{,}0) = -24$) i sumę mas w mianowniku ($56 + 4{,}0 = 60$)'
    why: 'Pęd piłki jest ujemny, więc zmniejsza początkowy dodatni pęd łyżwiarza.'
  - eq: '\begin{gathered}u_x = \\ \frac{84\ \text{kg}\cdot\text{m/s} - 24\ \text{kg}\cdot\text{m/s}}{60\ \text{kg}}\end{gathered}'
    op: 'Odejmujemy w liczniku ($84 - 24 = +60\ \text{kg}\cdot\text{m/s}$) i dzielimy przez $60\ \text{kg}$'
    why: 'Wynik dodatni oznacza, że po złapaniu piłki łyżwiarz nadal porusza się w prawo, ale wolniej.'
final: '\begin{gathered}u_x = +1{,}0\ \text{m/s} \\ \left(u = 1{,}0\ \text{m/s}\text{ w prawo}\right)\end{gathered}'
result: 'Tuż po złapaniu piłki łyżwiarz z piłką nadal jedzie w prawo (zgodnie ze zwrotem osi $OX$), lecz jego prędkość spadła z $1{,}5\ \text{m/s}$ do $1{,}0\ \text{m/s}$. Gdyby pęd piłki przekroczył $84\ \text{kg}\cdot\text{m/s}$ (czyli gdyby piłka leciała szybciej niż $21\ \text{m/s}$), wynik $u_x$ byłby ujemny i łyżwiarz cofnąłby się w lewo!'
```

## Sprawdź się

```quiz
title: Sprawdź, czy pewnie stosujesz pęd, popęd i zasadę zachowania pędu
questions:
  - question: 'Która para jednostek wyraża tę samą wielkość fizyczną – pęd (lub popęd siły)?'
    options:
      - text: '$\text{kg}\cdot\text{m/s}^2$ oraz $\text{N}\cdot\text{m}$'
        feedback: 'Jednostka $\text{kg}\cdot\text{m/s}^2$ to niuton (siła), a $\text{N}\cdot\text{m}$ to dżul (praca lub energia), nie pęd.'
      - text: '$\text{kg}\cdot\text{m}^2/\text{s}^2$ oraz $\text{N}/\text{s}$'
        feedback: 'Jednostka $\text{kg}\cdot\text{m}^2/\text{s}^2$ odpowiada energii (dżulowi), a $\text{N}/\text{s}$ to szybkość zmiany siły.'
      - text: '$\text{kg}\cdot\text{m/s}$ oraz $\text{N}\cdot\text{s}$'
        correct: true
      - text: '$\text{kg}\cdot\text{s}/\text{m}$ oraz $\text{N}\cdot\text{s}$'
        feedback: 'Pęd to iloczyn masy i prędkości ($m \cdot v$), więc metr stoi w liczniku, a sekunda w mianowniku.'
    explanation: 'Z definicji $p = mv$ jednostką pędu jest $\text{kg}\cdot\text{m/s}$, a z definicji popędu $J = F\Delta t$ jednostką jest $\text{N}\cdot\text{s} = \frac{\text{kg}\cdot\text{m}}{\text{s}^2}\cdot\text{s} = \text{kg}\cdot\text{m/s}$.'
  - question: 'Dlaczego zginanie kolan przy zeskoku z murku na twarde podłoże chroni stawy przed urazem?'
    options:
      - text: 'Wydłuża czas hamowania $\Delta t$, dzięki czemu przy tej samej zmianie pędu $\Delta p$ średnia siła działająca na nogi jest znacznie mniejsza.'
        correct: true
      - text: 'Zmniejsza całkowitą zmianę pędu $\Delta p$ ciała podczas zatrzymywania.'
        feedback: 'Ciało startuje przy kontakcie z podłożem z taką samą prędkością $v$ i kończy z prędkością $0$, więc zmiana pędu $\Delta p = -mv$ jest taka sama niezależnie od ugięcia kolan.'
      - text: 'Sprawia, że układ „człowiek” staje się układem izolowanym i jego pęd jest zachowany.'
        feedback: 'Podczas hamowania na człowieka działa duża niezrównoważona siła reakcji podłoża – pęd samego człowieka maleje do zera.'
      - text: 'Zmniejsza popęd siły działającej ze strony podłoża na stopy.'
        feedback: 'Popęd siły wypadkowej jest równy zmianie pędu $\Delta p$, więc dla tej samej prędkości uderzenia pozostaje niemal taki sam (a popęd samej siły podłoża bywa nawet minimalnie większy przez ciężar działający dłużej).'
    explanation: 'Ponieważ $F_{\text{wyp, śr}} = \frac{|\Delta p|}{\Delta t}$, wydłużenie czasu hamowania $\Delta t$ przy ustalonej zmianie pędu $|\Delta p| = mv$ proporcjonalnie zmniejsza średnią siłę reakcji podłoża.'
  - question: 'Piłka o masie $0{,}50\ \text{kg}$ leci poziomo w prawo z prędkością $8{,}0\ \text{m/s}$, uderza prostopadle w ścianę i odbija się w lewo z prędkością $8{,}0\ \text{m/s}$. Ile wynosi wartość zmiany wektora pędu piłki $|\Delta\vec{p}|$?'
    options:
      - text: '$0\ \text{kg}\cdot\text{m/s}$'
        feedback: 'Zero wynosi zmiana wartości pędu, ale pęd jest wektorem – zmienił swój zwrot na przeciwny!'
      - text: '$4{,}0\ \text{kg}\cdot\text{m/s}$'
        feedback: 'Tyle wynosiłaby zmiana pędu, gdyby piłka zatrzymała się na ścianie ($v_2 = 0$), bez odbicia w lewo.'
      - text: '$16\ \text{kg}\cdot\text{m/s}$'
        feedback: 'Sprawdź rachunek: $p_1 = 0{,}50 \cdot 8{,}0 = 4{,}0\ \text{kg}\cdot\text{m/s}$, więc $2 p_1 = 8{,}0\ \text{kg}\cdot\text{m/s}$, a nie $16\ \text{kg}\cdot\text{m/s}$.'
      - text: '$8{,}0\ \text{kg}\cdot\text{m/s}$'
        correct: true
    explanation: 'Na osi $OX$ skierowanej w prawo mamy $p_{1x} = +0{,}50 \cdot 8{,}0 = +4{,}0\ \text{kg}\cdot\text{m/s}$ oraz $p_{2x} = -0{,}50 \cdot 8{,}0 = -4{,}0\ \text{kg}\cdot\text{m/s}$. Stąd $\Delta p_x = p_{2x} - p_{1x} = -4{,}0 - 4{,}0 = -8{,}0\ \text{kg}\cdot\text{m/s}$, czyli wartość zmiany pędu wynosi $8{,}0\ \text{kg}\cdot\text{m/s}$.'
  - question: 'Na wykresie $F_x(t)$ siła działająca na ciało o masie $2{,}0\ \text{kg}$ rośnie liniowo od $0$ do $40\ \text{N}$ w ciągu $0{,}50\ \text{s}$, a następnie natychmiast spada do zera. Jaki popęd siły $J_x$ zadziałał na ciało?'
    options:
      - text: '$20\ \text{N}\cdot\text{s}$'
        feedback: 'Iloczyn $40\ \text{N} \cdot 0{,}50\ \text{s} = 20\ \text{N}\cdot\text{s}$ to pole prostokąta dla siły stałej, a tu wykres ma kształt trójkąta.'
      - text: '$10\ \text{N}\cdot\text{s}$'
        correct: true
      - text: '$5{,}0\ \text{N}\cdot\text{s}$'
        feedback: 'Pole trójkąta wynosi $\frac{1}{2} \cdot 40 \cdot 0{,}50 = 10\ \text{N}\cdot\text{s}$. Wartość $5{,}0\ \text{m/s}$ to przyrost prędkości $\Delta v = J_x / m$, a nie sam popęd!'
      - text: '$80\ \text{N}\cdot\text{s}$'
        feedback: 'Popęd jest iloczynem (polem pod wykresem), a nie ilorazem $\frac{40}{0{,}50}$.'
    explanation: 'Popęd siły zmiennej jest równy polu pod wykresem $F_x(t)$. Dla trójkąta o podstawie $\Delta t = 0{,}50\ \text{s}$ i wysokości $F_{\max} = 40\ \text{N}$ mamy $J_x = \frac{1}{2} \cdot 0{,}50\ \text{s} \cdot 40\ \text{N} = 10\ \text{N}\cdot\text{s}$.'
  - question: 'Które stwierdzenie najdokładniej wyjaśnia, dlaczego rakieta może przyspieszać w przestrzeni kosmicznej, gdzie panuje próżnia?'
    options:
      - text: 'Wypływające gazy odpychają się od słabego pola grawitacyjnego planet.'
        feedback: 'Napęd rakietowy działa tak samo daleko od planet – siła ciągu pochodzi z oddziaływania gazów z komorą i dyszą rakiety, nie z grawitacji.'
      - text: 'W próżni na rakietę nie działa siła bezwładności, więc do przyspieszania nie trzeba siły.'
        feedback: 'Bezwładność (masa) rakiety w próżni jest dokładnie taka sama jak na Ziemi – do jej przyspieszenia nadal potrzebna jest siła, a siła bezwładności pojawia się wyłącznie w układach nieinercjalnych, nie w układzie inercjalnym obserwatora.'
      - text: 'W układzie izolowanym „rakieta + wyrzucane gazy” gazy unoszą pęd do tyłu, więc z zasady zachowania pędu rakieta zyskuje równy co do wartości pęd do przodu.'
        correct: true
      - text: 'Masa rakiety maleje, a ponieważ siła $F = ma$ jest stała, prędkość rośnie nawet bez wyrzucania gazów.'
        feedback: 'Sama utrata masy bez odrzutu gazów do tyłu (np. delikatne odczepienie pustego zbiornika z prędkością względną zero) nie przyspieszyłaby rakiety.'
    explanation: 'W silniku rakietowym kadłub wypycha gazy spalinowe do tyłu, a z III zasady dynamiki gazy pchają rakietę do przodu. W izolowanym układzie „rakieta + gazy” całkowity pęd pozostaje stały, więc odrzut gazów do tyłu nadaje rakiecie przyrost pędu do przodu.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie – najważniejsze wnioski o pędzie i jego zachowaniu
text: |
  - **Pęd i postać pędowa II zasady dynamiki:** $\vec{p} = m\vec{v}$ (jednostka $1\ \text{kg}\cdot\text{m/s} = 1\ \text{N}\cdot\text{s}$), a $\vec{F}_{\text{wyp, śr}} = \frac{\Delta\vec{p}}{\Delta t}$. Ta postać jest ogólniejsza niż $\vec{F}_{\text{wyp}} = m\vec{a}$, ponieważ obejmuje także układy o stałym składzie materii wymieniające masę między swoimi częściami (np. rakieta i jej gazy spalinowe) oraz ruch relatywistyczny.
  - **Popęd siły i pole pod wykresem $F_x(t)$:** $J_x = F_{\text{śr}, x}\Delta t$ (a dla siły wypadkowej $J_{\text{wyp}, x} = \Delta p_x$) jest równy polu pod wykresem $F_x(t)$ ze znakiem. Wydłużenie czasu zderzenia $\Delta t$ przy ustalonej zmianie pędu proporcjonalnie zmniejsza średnią siłę uderzenia.
  - **Pułapka znaku przy odbiciu:** przy zmianie zwrotu prędkości z $+v$ na $-v$ zmiana składowej pędu wynosi $\Delta p_x = m(-v) - m(+v) = -2mv$, a nie zero.
  - **Zasada zachowania pędu:** wynika z II i III zasady dynamiki. Obowiązuje w układzie izolowanym ($\vec{F}_{\text{zewn, wyp}} = \vec{0}$), wzdłuż osi o zerowej składowej wypadkowej siły zewnętrznej oraz w bardzo krótkich oddziaływaniach typu zderzenie lub wybuch. Pozwala opisać odrzut rakiety, rozpady ciał w 1D i 2D oraz wyznaczać nieznaną masę w doświadczeniu na torze powietrznym.
```
