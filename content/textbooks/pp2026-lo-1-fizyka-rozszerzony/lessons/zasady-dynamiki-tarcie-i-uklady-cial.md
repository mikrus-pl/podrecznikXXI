---
title: "Zasady dynamiki Newtona, tarcie statyczne i kinetyczne oraz układy połączonych ciał"
requirements: ["II.12", "II.13", "II.17"]
minutes: 50
status: recenzja
goals:
  - narysujesz kompletny diagram sił osobno dla każdego ciała w układzie i wskażesz źródło każdej siły,
  - wyznaczysz siłę wypadkową graficznie oraz metodą rzutów na osie układu współrzędnych dla sił skierowanych pod dowolnym kątem,
  - poprawnie zastosujesz nierówność tarcia statycznego oraz wzór na tarcie kinetyczne, unikając podstawiania siły maksymalnej zamiast rzeczywistej,
  - opiszesz opory ośrodka, prędkość graniczną oraz pożyteczną i szkodliwą rolę tarcia w technice i życiu codziennym,
  - rozwiążesz układy równań dynamiki dla połączonych nicią lub stykających się ciał, wyznaczając przyspieszenie oraz siły oddziaływań wewnętrznych.
keywords: [zasady dynamiki Newtona, diagram sił, siła wypadkowa, tarcie statyczne, tarcie kinetyczne, opór ośrodka, prędkość graniczna, układy połączonych ciał, siła naciągu nici]
---

## Dlaczego łatwiej przesuwać szafę, niż ruszyć ją z miejsca?

Pod nóżkami szafy o masie $40\ \text{kg}$ są gładkie ślizgacze meblowe, które zmniejszają tarcie o parkiet. Przykładasz do jej boku poziomą siłę $15\ \text{N}$ – szafa pozostaje w bezruchu. Zwiększasz siłę pchania do $30\ \text{N}$ – nadal nie przesuwa się ani o milimetr. Dopiero gdy pchniesz ją siłą przekraczającą $40\ \text{N}$, mebel nagle rusza z miejsca, a potem wystarczy już mniejsza siła, aby przesuwać go dalej ruchem jednostajnym.

W tej codziennej sytuacji kryje się najczęstsza pułapka całej dynamiki szkolnej. Skoro maksymalne tarcie statyczne szafy wynosi $40\ \text{N}$, to jaką wartość ma siła tarcia w chwili, gdy pchasz szafę siłą zaledwie $15\ \text{N}$? Wiele osób odruchowo odpowiada: $40\ \text{N}$. Sprawdźmy jednak fizyczną konsekwencję takiej odpowiedzi: gdyby na szafę działała siła $15\ \text{N}$ w prawo i tarcie $40\ \text{N}$ w lewo, to siła wypadkowa wynosiłaby $25\ \text{N}$ w lewo – szafa sama przyspieszałaby w stronę Twoich rąk!

W tej lekcji zbudujemy pełny, niezawodny warsztat dynamiki Newtona: od precyzyjnego rysowania sił i rozkładu wektorów, przez rozbrojenie pułapki tarcia statycznego i siły ukośnej, aż po układy dwóch połączonych klocków.

```recap
title: Zanim zaczniesz – odśwież fundamenty dynamiki i matematyki
prompt: Jeśli któreś z wcześniejszych pojęć wymaga szybkiego przypomnienia, otwórz wybraną kartę.
tabs:
  - label: I i III zasada Newtona
    text: 'W układzie inercjalnym, gdy siła wypadkowa działająca na ciało wynosi zero ($\vec{F}_{\text{w}} = \vec{0}$), ciało spoczywa lub porusza się ze stałym wektorem prędkości. W III zasadzie dynamiki dwa ciała działają na siebie siłami o równych wartościach, tym samym kierunku i przeciwnych zwrotach ($\vec{F}_{12} = -\vec{F}_{21}$), przyłożonymi do **dwóch różnych ciał**.'
    link: /lekcja/pp2026-lo-2-fizyka-podstawowy/pierwsza-i-trzecia-zasada-newtona
    linkLabel: Przypomnij I i III zasadę Newtona
  - label: II zasada Newtona
    text: 'Niezrównoważona siła wypadkowa $\vec{F}_{\text{w}}$ nadaje ciału o masie $m$ przyspieszenie $\vec{a} = \frac{\vec{F}_{\text{w}}}{m}$, czyli $\vec{F}_{\text{w}} = m\vec{a}$. Wektor przyspieszenia $\vec{a}$ ma zawsze kierunek i zwrot wektora siły wypadkowej $\vec{F}_{\text{w}}$.'
    link: /lekcja/pp2026-lo-2-fizyka-podstawowy/druga-zasada-newtona
    linkLabel: Przypomnij II zasadę Newtona
  - label: Rozkład wektora na składowe
    text: 'Dla wektora siły $\vec{F}$ w pierwszej ćwiartce układu $OXY$, nachylonego pod kątem ostrym $\alpha$ do dodatniej osi $OX$, składowe wynoszą $F_x = F\cos\alpha$ (przy kącie) oraz $F_y = F\sin\alpha$ (naprzeciw kąta); w pozostałych ćwiartkach znaki $+$ lub $-$ odczytujemy z rysunku. Wartość wypadkowej z dwóch składowych liczymy z twierdzenia Pitagorasa: $F_{\text{w}} = \sqrt{F_{\text{w}x}^2 + F_{\text{w}y}^2}$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/wektory-i-rozkladanie-na-skladowe
    linkLabel: Wróć do rozkładu wektorów
  - label: Układy równań liniowych
    text: 'Przy dwóch połączonych ciałach dostajemy dwa równania z dwiema niewiadomymi (przyspieszeniem $a$ oraz siłą wewnętrzną $F_{\text{n}}$). Dodanie równań stronami eliminuje niewiadomą występującą z przeciwnymi znakami.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Przypomnij układy równań
```

## Rytuał analizy dynamicznej: od rysunku sił do równań ruchu

W dynamice na poziomie rozszerzonym niemal wszystkie błędy powstają jeszcze przed napisaniem pierwszego wzoru – na etapie rysunku. Jeżeli na jednym schemacie wymieszasz siły działające na dwa różne ciała albo pominiesz choć jedną siłę kontaktową, późniejsza algebra nie uratuje rozwiązania.

Gdy na ciało działa kilka sił skierowanych pod dowolnymi kątami na płaszczyźnie, ich **siłę wypadkową** $\vec{F}_{\text{w}} = \vec{F}_1 + \vec{F}_2 + \dots + \vec{F}_n$ można wyznaczyć na dwa równoważne sposoby:
- **graficznie** – za pomocą reguły równoległoboku (dla dwóch sił o wspólnym początku) lub reguły wieloboku wektorów (przykładając początek kolejnego wektora do końca poprzedniego; wektor wypadkowy prowadzi od początku pierwszego wektora do grotu ostatniego),
- **analitycznie (metodą rzutów na osie)** – rozkładając każdą siłę na składowe wzdłuż osi $OX$ i $OY$, sumując osobno składowe ze znakiem: $F_{\text{w}x} = \sum F_x$ oraz $F_{\text{w}y} = \sum F_y$, a następnie obliczając wartość wypadkowej z twierdzenia Pitagorasa $F_{\text{w}} = \sqrt{F_{\text{w}x}^2 + F_{\text{w}y}^2}$.

W zadaniach obliczeniowych niezawodnie działa trzyetapowy rytuał analizy dynamicznej.

```steps
title: Rytuał analizy dynamicznej dla każdego układu ciał
steps:
  - icon: '1'
    title: 'Izolujemy każde ciało i rysujemy wyłącznie siły działające NA nie'
    text: 'Dla każdego ciała z osobna sporządzamy diagram sił (schemat ciała swobodnego). Przy każdej narysowanej strzałce musimy potrafić wskazać konkretne ciało będące jej źródłem: Ziemia przyciąga ciało siłą ciężkości $\vec{Q} = m\vec{g}$, podłoże działa siłą reakcji normalnej $\vec{N}$ i tarcia $\vec{T}$, nić działa siłą naciągu $\vec{F}_{\text{n}}$, a stykający się klocek wywiera siłę nacisku.'
  - icon: '2'
    title: 'Wybieramy osie układu współrzędnych zgodnie z ruchem'
    text: 'Dla każdego ciała wybieramy dwie prostopadłe osie $OX$ i $OY$ tak, aby oś $OX$ leżała dokładnie wzdłuż przewidywanego kierunku przyspieszenia $\vec{a}$ (najwygodniej z tym samym zwrotem). W ruchu po linii prostej lub płaskim torze składowa przyspieszenia prostopadła do toru wynosi zero ($a_y = 0$).'
  - icon: '3'
    title: 'Zapisujemy II zasadę dynamiki osobno wzdłuż osi OX i OY'
    text: 'Rozkładamy siły ukośne na składowe i zapisujemy dla każdego ciała parę równań skalarnych: $\sum F_x = m a_x$ oraz $\sum F_y = m a_y$. Wartości rzutów sił zgodnych ze zwrotem osi wpisujemy ze znakiem $+$, a przeciwnych ze znakiem $-$.'
done: Rytuał analizy dynamicznej opanowany
```

```callout
kind: uwaga
title: 'Pułapka III zasady Newtona: dlaczego siły akcji i reakcji nigdy się nie równoważą?'
text: |
  Książka o masie $m$ leży nieruchomo na poziomym stole. Działają na nią dwie siły pionowe: siła ciężkości $\vec{Q}$ (Ziemia przyciąga książkę w dół) oraz siła reakcji podłoża $\vec{N}$ (stół wypycha książkę w górę). Te dwie siły mają równe wartości i przeciwne zwroty, więc równoważą się ($\vec{Q} + \vec{N} = \vec{0}$), **ale NIE tworzą pary akcji i reakcji z III zasady dynamiki**! Obie działają na to samo ciało (książkę) i mają inną naturę fizyczną (grawitacyjną oraz sprężystą).

  Prawdziwe pary III zasady dynamiki łączą zawsze **dwa różne ciała**:
  - Ziemia przyciąga książkę siłą $\vec{Q}$ w dół $\leftrightarrow$ książka przyciąga Ziemię siłą $-\vec{Q}$ w górę,
  - książka naciska na blat stołu siłą $\vec{F}_{\text{nac}}$ w dół $\leftrightarrow$ blat stołu wypycha książkę siłą reakcji normalnej $\vec{N} = -\vec{F}_{\text{nac}}$ w górę.

  Ponieważ siły akcji i reakcji są przyłożone do dwóch różnych ciał, **nigdy nie dodajemy ich do siebie w równaniu ruchu jednego ciała**.
```

## Tarcie statyczne, tarcie kinetyczne i opór ośrodka

Na styku dwóch ciał stałych nawet powierzchnie wyglądające na idealnie gładkie mają mikroskopijne wzniesienia i zagłębienia. Gdy jedno ciało naciska na drugie siłą o wartości $F_{\text{nac}}$ (równą wartości siły reakcji normalnej podłoża $N$), wierzchołki nierówności zazębiają się i tworzą słabe oddziaływania międzycząsteczkowe. Skutkiem tego oddziaływania stycznego do powierzchni styku jest **siła tarcia**. W mechanice rozróżniamy dwa reżimy tarcia suchego: statyczne oraz kinetyczne.

```callout
kind: definicja
title: Tarcie statyczne oraz tarcie kinetyczne
text: |
  **Tarcie statyczne** ($\vec{T}_s$) działa między stykającymi się powierzchniami, które **nie ślizgają się względem siebie**. Jego kierunek jest styczny do powierzchni styku, a zwrot przeciwny do tego, w którym stykające się powierzchnie zaczęłyby się względem siebie ślizgać w braku tarcia. Wartość siły tarcia statycznego spełnia **nierówność**:

  $$
  0 \le T_s \le T_{s,\max}, \qquad T_{s,\max} = \mu_s N
  $$

  **Tarcie kinetyczne** (poślizgowe, $\vec{T}_k$) działa wtedy, gdy powierzchnie **przesuwają się względem siebie**. Jest zawsze skierowane przeciwnie do wektora prędkości względnej ślizgania i w modelu szkolnym ma stałą wartość:

  $$
  T_k = \mu_k N
  $$

  W obu wzorach $N$ oznacza wartość **siły reakcji normalnej podłoża** (prostopadłej do powierzchni styku, równej wartości siły nacisku $F_{\text{nac}}$), natomiast bezwymiarowe liczby $\mu_s$ i $\mu_k$ to odpowiednio **współczynnik tarcia statycznego** i **współczynnik tarcia kinetycznego**, zależne od rodzaju i stanu obu stykających się powierzchni.
```

### Rozbrojenie pułapki tarcia statycznego

Wróćmy do szafy z początku lekcji, dla której maksymalna siła tarcia statycznego wynosi $T_{s,\max} = \mu_s N = 40\ \text{N}$. Zobacz, jak zmienia się rzeczywista wartość siły tarcia w miarę zwiększania poziomej siły pchania $F$:

```scene
model: fizyka/wozek-sily
title: Szafa, która ani drgnie – tarcie statyczne i kinetyczne
caption: 'Dla szafy na ślizgaczach przyjmujemy $m = 40\ \text{kg}$, $g = 10\ \text{m/s}^2$ i $\mu_s = 0{,}10$. Stąd $T_{s,\max} = \mu_s mg = 40\ \text{N}$. Podczas poślizgu tarcie wynosi 30 N. Fioletowa strzałka to pchanie $F$, pomarańczowa – tarcie $T$, limonkowa – siła wypadkowa $F_w$. Na wykresie prędkość szafy od czasu.'
height: 480
params: { tryb: wozek, ksztalt: skrzynia, lewa: tarcie, f2: 40, tk: 30, m: 40, n1: F, n2: T, rachunek: a, skala: 60, czas: 4, vmax: 2, v0: 1, poprzedni: false }
controls:
  - { id: f1, label: Pchasz siłą F, type: slider, min: 0, max: 60, step: 5, value: 15, unit: N }
  - { id: rozped, label: Szafa już jedzie, type: toggle, value: false }
steps:
  - title: Pchasz 15 N – szafa stoi
    text: 'Szafa ani drgnie, więc siła wypadkowa jest równa zeru. Tarcie statyczne ma dokładnie **15 N** – tyle, ile pchanie – a nie 40 N. Gdyby miało 40 N, szafa sama ruszyłaby w stronę rąk.'
    state: { f1: 15, rozped: false, graj: true }
  - title: Mocniej – tarcie rośnie razem z pchaniem
    text: 'Pchasz siłą 30 N. Szafa nadal stoi, a tarcie statyczne urosło do **30 N**. W miejscu styku ślizgaczy z parkietem tarcie nadal równoważy pchanie.'
    state: { f1: 30, rozped: false, graj: true }
  - title: 40 N – granica
    text: 'Przy **40 N** tarcie statyczne osiąga największą możliwą wartość $T_{s,\max} = \mu_s N = 40\ \text{N}$. Szafa jeszcze stoi, ale każda większa siła zerwie zaczepienia nierówności.'
    state: { f1: 40, rozped: false, graj: true }
  - title: 45 N – szafa rusza
    text: 'Szafa rusza i tarcie **spada** do wartości kinetycznej 30 N. Na zmianę prędkości zostaje $F_w = 45\ \text{N} - 30\ \text{N} = 15\ \text{N}$, więc $a = 15\ \text{N} : 40\ \text{kg} \approx 0{,}38\ \text{m/s}^2$. Prędkość na wykresie rośnie.'
    state: { f1: 45, rozped: false, graj: true }
  - title: W ruchu wystarczy mniej
    text: 'Szafa już jedzie (1 m/s). Pchasz siłą **30 N**, równą tarciu kinetycznemu: siła wypadkowa wynosi zero i szafa sunie ze stałą prędkością. Do ruszenia trzeba było ponad 40 N, do jazdy wystarcza 30 N.'
    state: { f1: 30, rozped: true, graj: true }
  - title: Twoja kolej
    text: 'Szafa jedzie, a pchanie słabnie do 20 N. Przewidź, co pokaże wykres prędkości i ile wyniesie tarcie, gdy szafa się zatrzyma. Naciśnij start i sprawdź.'
    state: { f1: 20, rozped: true, graj: false }
parts:
  - id: wozek
    name: Szafa
    text: 'Szafa ma masę 40 kg. Tarcie między ślizgaczami a parkietem zależy od tego, czy szafa stoi, czy się przesuwa.'
  - id: sila-ciagu
    name: Pchanie F
    text: 'Siła, z jaką pchasz szafę w prawo. Długość strzałki pokazuje jej wartość.'
  - id: sila-oporu
    name: Tarcie T
    text: 'Gdy szafa stoi, tarcie statyczne równoważy pchanie i może urosnąć najwyżej do 40 N. Gdy szafa się przesuwa, działa tarcie kinetyczne 30 N, przeciwnie do ruchu.'
  - id: sila-wypadkowa
    name: Siła wypadkowa
    text: 'Różnica pchania i tarcia. Dopóki szafa stoi, wynosi zero. Od niej zależy przyspieszenie: $a = F_w : m$.'
  - id: wykres
    name: Wykres v(t)
    text: 'Prędkość szafy od czasu. Pozioma linia na zerze – szafa stoi; wznosząca się – przyspiesza; pozioma powyżej zera – jedzie ze stałą prędkością.'
```

- Gdy $F = 0\ \text{N}$ – szafa stoi, a tarcie statyczne wynosi $T_s = 0\ \text{N}$.
- Gdy $F = 15\ \text{N}$ – ponieważ $15\ \text{N} \le 40\ \text{N}$, szafa nadal stoi ($a_x = 0$), więc z I zasady Newtona tarcie statyczne wynosi dokładnie $T_s = 15\ \text{N}$ (a **nie** $40\ \text{N}$!).
- Gdy $F = 40\ \text{N}$ – osiągamy granicę równowagi ($T_s = T_{s,\max} = 40\ \text{N}$); każde najmniejsze przekroczenie tej wartości uruchomi poślizg.
- Gdy $F > 40\ \text{N}$ – szafa rusza, a siła tarcia spada z $T_{s,\max} = \mu_s N$ do niższej wartości tarcia kinetycznego $T_k = \mu_k N$ (ponieważ zazwyczaj $\mu_k < \mu_s$).

Dlaczego dla niemal wszystkich par materiałów zachodzi nierówność $\mu_k < \mu_s$? Podczas spoczynku mikronierówności obu powierzchni wnikają głębiej w siebie i mają czas na utworzenie silniejszych mikrowiązań adhezyjnych. Po zerwaniu tych połączeń wierzchołki nierówności przesuwają się nad sobą z niezerową prędkością i nie zdążają się ponownie tak mocno zakleszczyć. Właśnie dlatego znacznie trudniej ruszyć ciężką szafę z miejsca, niż przesuwać ją dalej ze stałą prędkością.

### Pułapka siły ukośnej: reakcja normalna N to nie zawsze mg!

Jednym z najgroźniejszych skrótów myślowych w dynamice jest bezrefleksyjne pisanie wzoru $T = \mu mg$. Ten skrót działa **wyłącznie** wtedy, gdy podłoże jest poziome i nie działa żadna inna siła o niezerowej składowej pionowej.

Wyobraź sobie skrzynię o masie $m$ ciągniętą po poziomej podłodze liną skierowaną **ukośnie w górę** pod kątem $\alpha$ do poziomu siłą $\vec{F}$. Rozkładamy wektor $\vec{F}$ na dwie składowe:
- poziomą $F_x = F\cos\alpha$, która usiłuje przesunąć skrzynię wzdłuż podłogi,
- pionową $F_y = F\sin\alpha$, która działa **w górę** i częściowo odciąża podłoże.

Skoro skrzynia nie odrywa się od podłogi ani nie zapada się w nią ($a_y = 0$), zapisujemy równanie równowagi sił wzdłuż osi pionowej $OY$ (skierowanej w górę):

$$
N + F\sin\alpha - mg = 0
$$

Po przeniesieniu pozostałych wyrazów na prawą stronę otrzymujemy wartość siły reakcji normalnej podłoża (dopóki $F\sin\alpha < mg$, czyli skrzynia utrzymuje kontakt z podłogą):

$$
N = mg - F\sin\alpha
$$

Z równania $N = mg - F\sin\alpha$ wynika bezpośrednio, że przy ciągnięciu ukośnie w górę zachodzi $N < mg$ (a więc również mniejszy jest nacisk skrzyni na podłogę $F_{\text{nac}} = N$). Maleje zatem zarówno maksymalne tarcie statyczne $T_{s,\max} = \mu_s(mg - F\sin\alpha)$, jak i tarcie kinetyczne $T_k = \mu_k(mg - F\sin\alpha)$. Odwrotnie dzieje się przy pchaniu skrzyni ukośnie **w dół** pod kątem $\alpha$: wtedy pionowa składowa $F\sin\alpha$ dodatkowo dociska skrzynię do podłogi, dając $N = mg + F\sin\alpha > mg$ i zwiększając tarcie. Dlatego ciężką skrzynię lub walizkę zawsze łatwiej ciągnąć ukośnie w górę, niż pchać ją ukośnie w dół.

```recap
title: Narzędzie do Przykładu 1 – składowe siły ukośnej i trygonometria kąta 30 stopni
prompt: Za chwilę rozłożymy siłę ciągnącą pod kątem $30^\circ$ na składową poziomą i pionową.
tabs:
  - label: Składowe wektora siły
    text: 'Dla siły $\vec{F}$ skierowanej ukośnie w górę i w prawo pod kątem ostrym $\alpha$ do dodatniej osi $OX$: składowa pozioma (przy kącie $\alpha$) wynosi $F_x = F\cos\alpha$, a składowa pionowa (naprzeciw kąta $\alpha$) wynosi $F_y = F\sin\alpha$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/wektory-i-rozkladanie-na-skladowe
    linkLabel: Otwórz lekcję o wektorach
  - label: Wartości funkcji dla 30 stopni
    text: 'Dla kąta ostrego $\alpha = 30^\circ$ zachodzą dokładne równości $\sin 30^\circ = \frac{1}{2} = 0{,}5$ oraz $\cos 30^\circ = \frac{\sqrt{3}}{2} \approx 0{,}866$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: Otwórz trygonometrię kąta ostrego
```

```derivation
title: 'Przykład 1 – Czy skrzynia ciągnięta ukośnie pod kątem 30° ruszy z miejsca?'
intro: 'Dane: skrzynia o masie $m = 20\ \text{kg}$ spoczywa na poziomej podłodze; współczynniki tarcia wynoszą $\mu_s = 0{,}50$ oraz $\mu_k = 0{,}40$. Skrzynię ciągniemy liną nachyloną w górę pod kątem $\alpha = 30^\circ$ do poziomu. Przyjmujemy $g = 10\ \text{m/s}^2$. a) Sprawdź, czy skrzynia ruszy przy sile $F_1 = 80\ \text{N}$, i wyznacz rzeczywistą wartość siły tarcia. b) Oblicz przyspieszenie skrzyni, gdy zwiększymy siłę ciągnącą do $F_2 = 120\ \text{N}$ pod tym samym kątem.'
idea: 'Najpierw z równowagi w pionie wyznaczamy siłę reakcji normalnej $N = mg - F\sin\alpha$, potem obliczamy próg tarcia statycznego $T_{s,\max} = \mu_s N$ i porównujemy go ze składową poziomą $F_x = F\cos\alpha$. Dopiero gdy $F_x > T_{s,\max}$, ciało rusza i w równaniu ruchu pojawia się tarcie kinetyczne $T_k = \mu_k N$.'
parts:
  - label: 'a) test ruszenia dla siły $F_1 = 80\ \text{N}$'
    task: 'F_{1x} \stackrel{?}{>} T_{s,\max,1}'
    steps:
      - text: 'W kierunku pionowym skrzynia nie przyspiesza ($a_y = 0$), więc suma sił skierowanych w górę ($N_1 + F_1\sin\alpha$) i w dół ($-mg$) daje zero:'
        eq: 'N_1 + F_1\sin\alpha - mg = 0'
        op: 'Przenosimy $F_1\sin\alpha - mg$ na prawą stronę'
        why: 'Izolujemy siłę reakcji normalnej $N_1$, aby zobaczyć, jak pionowa składowa siły liny odciąża podłogę.'
      - eq: 'N_1 = mg - F_1\sin\alpha'
        op: 'Podstawiamy dane liczbowe dla $F_1 = 80\ \text{N}$ i $\sin 30^\circ = 0{,}5$'
        why: 'Najpierw zapisaliśmy wzór na literach; teraz podstawiamy dane wraz z jednostkami, pamiętając, że $1\ \text{kg}\cdot\text{m/s}^2 = 1\ \text{N}$.'
      - eq: '\begin{gathered} N_1 = 20\ \text{kg} \cdot 10\ \text{m/s}^2 - 80\ \text{N} \cdot 0{,}5 \\ N_1 = 200\ \text{N} - 40\ \text{N} = 160\ \text{N} \end{gathered}'
        note: 'Ponieważ $40\ \text{N} < 200\ \text{N}$, skrzynia nie odrywa się od podłogi ($N_1 > 0$).'
        op: 'Obliczamy maksymalne tarcie statyczne $T_{s,\max,1} = \mu_s N_1$'
        why: 'Próg ruszenia zależy od rzeczywistej siły reakcji normalnej $N_1 = 160\ \text{N}$, a nie od pełnego ciężaru $200\ \text{N}$.'
      - eq: 'T_{s,\max,1} = 0{,}50 \cdot 160\ \text{N} = 80\ \text{N}'
        op: 'Obliczamy składową poziomą siły ciągnącej $F_{1x} = F_1\cos\alpha$'
        why: 'Przesunąć skrzynię po podłodze usiłuje wyłącznie pozioma składowa siły liny.'
      - eq: '\begin{gathered} F_{1x} = 80\ \text{N} \cdot \frac{\sqrt{3}}{2} = 40\sqrt{3}\ \text{N} \\ F_{1x} \approx 69{,}3\ \text{N} \end{gathered}'
        op: 'Porównujemy $F_{1x}$ z $T_{s,\max,1}$ i wyznaczamy rzeczywiste tarcie $T_s$'
        why: 'Ponieważ $69{,}3\ \text{N} \le 80\ \text{N}$, maksymalne tarcie statyczne nie zostało przekroczone – skrzynia pozostaje w spoczynku, więc z I zasady Newtona tarcie statyczne dokładnie równoważy składową $F_{1x}$.'
    final: '\begin{gathered} T_s = F_{1x} = 40\sqrt{3}\ \text{N} \approx 69{,}3\ \text{N} \\ (\text{skrzynia stoi}) \end{gathered}'
  - label: 'b) przyspieszenie dla siły $F_2 = 120\ \text{N}$'
    task: 'a = \frac{F_{2x} - T_k}{m}'
    steps:
      - text: 'Dla większej siły $F_2 = 120\ \text{N}$ najpierw ponownie obliczamy siłę reakcji normalnej $N_2$:'
        eq: '\begin{gathered} N_2 = mg - F_2\sin\alpha = 200\ \text{N} - 120\ \text{N} \cdot 0{,}5 \\ N_2 = 200\ \text{N} - 60\ \text{N} = 140\ \text{N} \end{gathered}'
        op: 'Sprawdzamy nowy próg tarcia statycznego $T_{s,\max,2} = \mu_s N_2$ oraz $F_{2x}$'
        why: 'Większa siła nie tylko mocniej ciągnie w poziomie, ale też bardziej odciąża podłogę – musimy porównać nowe $F_{2x}$ z nowym progiem $T_{s,\max,2}$, aby upewnić się, że skrzynia ruszy.'
      - eq: '\begin{gathered} T_{s,\max,2} = 0{,}50 \cdot 140\ \text{N} = 70\ \text{N} \\ F_{2x} = 120\ \text{N} \cdot \frac{\sqrt{3}}{2} = 60\sqrt{3}\ \text{N} \\ F_{2x} \approx 103{,}9\ \text{N} \end{gathered}'
        op: 'Skoro $F_{2x} > T_{s,\max,2}$, skrzynia rusza – zapisujemy II zasadę dynamiki'
        why: 'W chwili rozpoczęcia poślizgu tarcie statyczne przechodzi w tarcie kinetyczne $T_k = \mu_k N_2$ ze współczynnikiem $\mu_k = 0{,}40$.'
      - eq: 'm a = F_{2x} - T_k'
        op: 'Podstawiamy $F_{2x} = F_2\cos\alpha$ oraz $T_k = \mu_k N_2 = \mu_k(mg - F_2\sin\alpha)$'
        why: 'Wyrażamy obie siły w równaniu przez znane dane zadania, aby otrzymać wzór symboliczny.'
      - eq: 'm a = F_2\cos\alpha - \mu_k(mg - F_2\sin\alpha)'
        op: 'Dzielimy obie strony przez masę $m$'
        why: 'Wyznaczamy wzór symboliczny na przyspieszenie $a$, zanim podstawimy liczby.'
      - eq: 'a = \frac{F_2\cos\alpha - \mu_k(mg - F_2\sin\alpha)}{m}'
        op: 'Obliczamy $T_k = \mu_k N_2$ oraz podstawiamy wartości z jednostkami'
        why: 'W liczniku stoją niutony ($\text{N} = \text{kg}\cdot\text{m/s}^2$), a w mianowniku kilogramy ($\text{kg}$), więc iloraz ma jednostkę $\text{m/s}^2$. Tarcie kinetyczne wynosi $T_k = 0{,}40 \cdot 140\ \text{N} = 56\ \text{N}$.'
      - eq: '\begin{gathered} T_k = 0{,}40 \cdot 140\ \text{N} = 56\ \text{N} \\ a = \frac{60\sqrt{3}\ \text{N} - 56\ \text{N}}{20\ \text{kg}} \approx \frac{47{,}92\ \text{N}}{20\ \text{kg}} \end{gathered}'
        op: 'Wykonujemy dzielenie i zaokrąglamy do trzech cyfr znaczących'
        why: 'Z dokładniejszego rachunku $60\sqrt{3} - 56 \approx 47{,}923\ \text{N}$ po podzieleniu przez $20\ \text{kg}$ otrzymujemy $2{,}396\ \text{m/s}^2 \approx 2{,}40\ \text{m/s}^2$.'
    final: 'a \approx 2{,}40\ \text{m/s}^2'
result: 'Przy sile $80\ \text{N}$ skrzynia nie rusza, a rzeczywista siła tarcia statycznego wynosi ok. $69{,}3\ \text{N}$ (a nie $80\ \text{N}$). Po zwiększeniu siły do $120\ \text{N}$ skrzynia rusza z przyspieszeniem ok. $2{,}40\ \text{m/s}^2$.'
```

### Opór ośrodka, prędkość graniczna oraz pożyteczna i szkodliwa rola tarcia

Kiedy ciało porusza się w płynie (gazie lub cieczy – np. powietrzu albo wodzie), działa na nie **siła oporu ośrodka** $\vec{F}_{\text{op}}$, zawsze skierowana przeciwnie do wektora prędkości ciała względem ośrodka. Jej właściwości zasadniczo różnią się od tarcia suchego między ciałami stałymi:
- W spoczynku względem płynu ($v = 0$) siła oporu ośrodka wynosi **zero** – nie istnieje „opór statyczny powietrza”, dlatego nawet delikatny podmuch wiatru potrafi przesunąć żaglówkę stojącą na spokojnej wodzie.
- Wartość $F_{\text{op}}$ **rośnie wraz z prędkością $v$** (dla bardzo małych prędkości w cieczach lepkich jest w przybliżeniu proporcjonalna do $v$, a dla typowych prędkości samochodów, rowerzystów czy skoczków w powietrzu rośnie z kwadratem prędkości: $F_{\text{op}} \propto \rho S v^2$), zależy od gęstości ośrodka $\rho$, pola przekroju poprzecznego $S$ oraz współczynnika oporu zależnego od opływowości kształtu.

Konsekwencją wzrostu oporu powietrza wraz z prędkością jest **prędkość graniczna** $v_{\text{gr}}$. Kiedy ciało rozpoczyna pionowy spadek ze spoczynku ($v = 0$), początkowo $F_{\text{op}} = 0$ i przyspieszenie w dół jest równe $g$. W miarę rozpędzania siła oporu skierowana w górę szybko rośnie, przez co siła wypadkowa $F_{\text{w}} = mg - F_{\text{op}}$ maleje. W chwili, gdy opór powietrza zrówna się z ciężarem ($F_{\text{op}} = mg$), siła wypadkowa spada do zera ($\vec{F}_{\text{w}} = \vec{0}$) – ciało przestaje przyspieszać i opada dalej ruchem jednostajnym z prędkością graniczną (np. skoczek spadochronowy w pozycji płaskiej osiąga w powietrzu ok. $55\ \text{m/s}$, a po otwarciu spadochronu, który drastycznie zwiększa powierzchnię $S$, prędkość graniczna spada do bezpiecznych ok. $5\ \text{m/s}$).

Czy tarcie zawsze przeszkadza? Zdecydowanie nie – bez niego cywilizacja i zwykłe poruszanie się byłyby niemożliwe.

| Rola tarcia | Przykłady z życia i techniki | Jak wykorzystujemy lub zmniejszamy to zjawisko? |
|---|---|---|
| **Pożyteczna (niezbędna)** | Chodzenie i bieganie: stopa odpycha podłoże do tyłu, więc to **tarcie statyczne** działające od podłoża do przodu wprawia człowieka w ruch! Ruszanie i hamowanie pojazdów, jazda na zakręcie, trzymanie kubka w dłoni, trzymanie gwoździ i śrub w drewnie. | Zwiększamy współczynnik tarcia przez głęboki bieżnik opon i podeszw, posypywanie oblodzonych dróg piaskiem, używanie magnezji we wspinaczce i gimnastyce. |
| **Szkodliwa (generująca straty)** | Ścieranie i nagrzewanie części silników oraz przekładni, zamiana części energii mechanicznej w ciepło, opór powietrza ograniczający prędkość i zwiększający zużycie paliwa w transporcie. | Zastępujemy tarcie poślizgowe znacznie mniejszym tarciem tocznym (łożyska kulkowe), stosujemy oleje i smary (tworzące cienką warstwę rozdzielającą powierzchnie), nadajemy pojazdom i pociągom aerodynamiczne kształty. |

## Układy połączonych ciał: nić, bloczek i wzajemny nacisk

Prawdziwa siła rytuału analizy dynamicznej ujawnia się w układach złożonych z dwóch lub więcej ciał oddziałujących na siebie za pomocą nici albo przez bezpośredni kontakt. Aby móc rozwiązywać takie układy w szkolnym modelu idealnym, jasno formułujemy założenia idealizacji.

Najpierw zobacz taki układ w ruchu: klocek na stole z tarciem, połączony nicią z ciężarkiem wiszącym za krawędzią stołu.

```scene
model: fizyka/dynamika-uklad-z-bloczkiem
title: Klocek na stole i ciężarek na nici
caption: 'Na każdym klocku narysowano tylko siły, które działają na ten klocek: ciężar (fioletowy), reakcję stołu (żółta), tarcie (pomarańczowe) i naciąg nici (błękitny). Limonkowe strzałki to przyspieszenia. Strzałki sił są w skali, $g = 10\ \text{m/s}^2$. Film jest zwolniony 2 razy, odległości na rysunku są umowne.'
height: 460
markers: false
params: { kat: 0, m1: 3, m2: 2, mus: 0.3, muk: 0.2 }
controls:
  - { id: m1, label: Masa klocka 1 na stole, type: slider, min: 1, max: 5, step: 0.5, value: 3, unit: kg }
  - { id: m2, label: Masa ciężarka 2, type: slider, min: 0.5, max: 5, step: 0.5, value: 2, unit: kg }
  - { id: sily, label: Pokaż siły, type: toggle, value: true }
steps:
  - title: Za lekki ciężarek – układ stoi
    text: 'Ciężarek 0,5 kg ciągnie nić siłą $Q_2 = 5\ \text{N}$, a tarcie statyczne klocka 1 może dać nawet $\mu_s m_1 g = 9\ \text{N}$. Układ stoi: tarcie ma tylko 5 N, a nić jest napięta siłą 5 N – tyle, ile waży ciężarek.'
    state: { m1: 3, m2: 0.5, sily: true }
  - title: Cięższy ciężarek – układ rusza
    text: 'Ciężarek 2 kg: $Q_2 = 20\ \text{N} > 9\ \text{N}$, więc klocek zrywa się z miejsca. W ruchu działa tarcie kinetyczne $T_k = \mu_k m_1 g = 6\ \text{N}$. Naciśnij „puść”, żeby zobaczyć ruch jeszcze raz.'
    state: { m1: 3, m2: 2, sily: true }
  - title: Jedno przyspieszenie dla obu
    text: 'Nić się nie wydłuża, więc o ile przesunie się klocek 1, o tyle opadnie klocek 2. Oba mają przyspieszenie o tej samej wartości – limonkowe strzałki są równe: $a = 2{,}8\ \text{m/s}^2$.'
    state: { m1: 3, m2: 2, sily: true }
  - title: Naciąg mniejszy niż ciężar
    text: 'Nić ciągnie oba klocki siłą $F_{\text{n}} = 14{,}4\ \text{N}$ – po obu stronach bloczka tą samą. To mniej niż ciężar klocka 2 (20 N): różnica 5,6 N nadaje masie 2 kg przyspieszenie 2,8 m/s² w dół.'
    focus: nic
    state: { m1: 3, m2: 2, sily: true }
  - title: Każdy klocek osobno
    text: 'Na klocek 1 w poziomie działają naciąg 14,4 N i tarcie 6 N: $14{,}4 - 6 = 8{,}4 = 3 \cdot 2{,}8$. Na klocek 2 – ciężar 20 N i naciąg 14,4 N: $20 - 14{,}4 = 5{,}6 = 2 \cdot 2{,}8$. Dwa równania, dwie niewiadome: $a$ i $F_{\text{n}}$.'
    focus: klocek-1
    state: { m1: 3, m2: 2, sily: true }
  - title: Twoja kolej
    text: 'Ustaw ciężarek 4 kg. Zanim puścisz układ, policz przyspieszenie i naciąg nici, a potem porównaj z rachunkiem nad rysunkiem.'
    state: { m1: 3, m2: 4, sily: true }
parts:
  - id: klocek-1
    name: Klocek 1 na stole
    text: 'Działają na niego: ciężar, reakcja stołu, tarcie i naciąg nici. W poziomie: $F_{\text{n}} - T = m_1 a$.'
  - id: klocek-2
    name: Klocek 2 na nici
    text: 'Działają na niego tylko ciężar i naciąg nici. W pionie (oś w dół): $m_2 g - F_{\text{n}} = m_2 a$.'
  - id: nic
    name: Nić
    text: 'Nieważka i nierozciągliwa: po obu stronach bloczka napięta tą samą siłą $F_{\text{n}}$, a oba klocki mają przyspieszenie o tej samej wartości.'
  - id: bloczek
    name: Bloczek
    text: 'Lekki i bez tarcia na osi – zmienia tylko kierunek nici, nie zmienia wartości naciągu.'
  - id: podloze
    name: Stół
    text: 'Działa na klocek 1 reakcją $N = m_1 g$ (w górę) i tarciem: statycznym do $\mu_s N$, gdy klocek stoi, kinetycznym $\mu_k N$, gdy się przesuwa.'
  - id: rachunek
    name: Rachunek
    text: 'Najpierw porównanie siły ciągnącej z największym tarciem statycznym, potem przyspieszenie i naciąg nici – liczone z bieżących mas.'
```

```callout
kind: zapamietaj
title: Założenia modelu idealnej nici i lekkiego bloczka
text: |
  1. **Nić nierozciągliwa:** długość nici nie zmienia się w czasie ruchu, więc oba połączone ciała przebywają w tym samym czasie jednakowe drogi i mają **identyczną wartość przyspieszenia** ($a_1 = a_2 = a$).
  2. **Nić nieważka oraz lekki bloczek bez tarcia na osi:** do rozpędzenia samej nici i obrócenia bloczka nie trzeba żadnej siły wypadkowej, dzięki czemu **wartość siły naciągu nici $F_{\text{n}}$ jest taka sama po obu stronach bloczka** (na obu końcach nici).
  3. **Siły wewnętrzne znikają przy dodawaniu równań:** dla każdego ciała zapisujemy osobne równanie II zasady dynamiki, wybierając zwrot osi ruchu zgodnie z przewidywanym zwrotem jego przyspieszenia. Po dodaniu równań stronami siła $+F_{\text{n}}$ z jednego równania redukuje się z siłą $-F_{\text{n}}$ z drugiego równania.
```

```recap
title: Narzędzie matematyczne przed układami klocków – metoda przeciwnych współczynników
prompt: Zastosujemy teraz układ dwóch równań liniowych z niewiadomymi $a$ oraz $F_{\text{n}}$ (albo $F_{\text{nac}}$).
tabs:
  - label: Dodawanie równań stronami
    text: 'Jeśli w pierwszym równaniu niewiadoma stoi ze znakiem plus ($+F_{\text{n}}$), a w drugim ze znakiem minus ($-F_{\text{n}}$), to dodanie obu równań stronami natychmiast usuwa tę niewiadomą i pozostawia jedno równanie na przyspieszenie $a$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Otwórz układy równań w matematyce
  - label: III zasada dynamiki na styku ciał
    text: 'Gdy klocek 1 pcha stykający się z nim klocek 2 siłą $\vec{F}_{12}$ w prawo, to klocek 2 naciska jednocześnie na klocek 1 siłą $\vec{F}_{21} = -\vec{F}_{12}$ w lewo. Obie siły mają tę samą wartość $F_{\text{nac}}$, lecz pojawiają się w równaniach dwóch różnych klocków.'
    link: /lekcja/pp2026-lo-2-fizyka-podstawowy/pierwsza-i-trzecia-zasada-newtona
    linkLabel: Otwórz lekcję o III zasadzie Newtona
```

```derivation
title: 'Przykład 2 – Klocek na stole z tarciem połączony nicią z wiszącym ciężarkiem'
intro: 'Dane: na poziomym stole spoczywa klocek A o masie $m_1 = 3{,}0\ \text{kg}$ ($\mu_s = 0{,}30$, $\mu_k = 0{,}20$). Przez lekki bloczek bez tarcia u krawędzi stołu połączono go nieważką, nierozciągliwą nicią z wiszącym swobodnie klockiem B o masie $m_2 = 2{,}0\ \text{kg}$. Przyjmujemy $g = 10\ \text{m/s}^2$. Sprawdź, czy układ ruszy, a następnie wyznacz wartość przyspieszenia $a$ oraz wartość siły naciągu nici $F_{\text{n}}$.'
idea: 'Najpierw sprawdzamy, czy ciężar wiszącego klocka B pokona maksymalne tarcie statyczne klocka A. Następnie zapisujemy II zasadę Newtona osobno dla klocka A (oś pozioma w prawo) i klocka B (oś pionowa w dół) i dodajemy równania stronami, aby wyeliminować siłę naciągu nici $F_{\text{n}}$.'
parts:
  - label: 'a) sprawdzenie warunku ruszenia układu'
    task: 'Q_2 \stackrel{?}{>} T_{s,\max}'
    steps:
      - text: 'Najpierw obliczamy siłę ciężkości wiszącego klocka B, która usiłuje wprawić układ w ruch:'
        eq: 'Q_2 = m_2 g = 2{,}0\ \text{kg} \cdot 10\ \text{m/s}^2 = 20\ \text{N}'
        op: 'Obliczamy maksymalne tarcie statyczne klocka A na poziomym stole'
        why: 'Na klocek A w pionie działają wyłącznie ciężar $m_1 g$ oraz reakcja stołu $N_1$, więc $N_1 = m_1 g$.'
      - eq: '\begin{gathered} T_{s,\max} = \mu_s N_1 = \mu_s m_1 g \\ T_{s,\max} = 0{,}30 \cdot 3{,}0\ \text{kg} \cdot 10\ \text{m/s}^2 \\ T_{s,\max} = 9{,}0\ \text{N} \end{gathered}'
        op: 'Porównujemy $Q_2$ z $T_{s,\max}$'
        why: 'Gdyby układ pozostawał w spoczynku, naciąg nici równałby się ciężarowi klocka B ($20\ \text{N}$), co przekracza maksymalne tarcie statyczne ($9{,}0\ \text{N}$) – układ musi więc ruszyć.'
    final: '\begin{gathered} Q_2 = 20\ \text{N} > 9{,}0\ \text{N} = T_{s,\max} \\ (\text{układ rusza}) \end{gathered}'
  - label: 'b) wyznaczenie przyspieszenia układu $a$'
    task: 'a = \frac{(m_2 - \mu_k m_1)g}{m_1 + m_2}'
    steps:
      - text: 'Dla klocka A wybieramy oś w prawo (ciągnie go naciąg $F_{\text{n}}$, hamuje tarcie kinetyczne $T_k$ w lewo), a dla klocka B oś w dół (ciągnie ciężar $m_2 g$, hamuje naciąg $F_{\text{n}}$ w górę). Dzięki nierozciągliwej nici oba klocki mają tę samą wartość przyspieszenia $a$:'
        eq: '\begin{cases} F_{\text{n}} - T_k = m_1 a \\ m_2 g - F_{\text{n}} = m_2 a \end{cases}'
        op: 'Podstawiamy wzór na tarcie kinetyczne $T_k = \mu_k m_1 g$'
        why: 'Na poziomym stole bez dodatkowych sił pionowych reakcja normalna wynosi $N_1 = m_1 g$, więc wartość tarcia poślizgowego wynosi $T_k = \mu_k N_1 = \mu_k m_1 g$.'
      - eq: '\begin{cases} F_{\text{n}} - \mu_k m_1 g = m_1 a \\ m_2 g - F_{\text{n}} = m_2 a \end{cases}'
        op: 'Dodajemy oba równania stronami (metoda przeciwnych współczynników)'
        why: 'Siły wewnętrzne $+F_{\text{n}}$ i $-F_{\text{n}}$ znoszą się w sumie, co pozwala wyznaczyć przyspieszenie całego układu w jednym kroku.'
      - eq: 'm_2 g - \mu_k m_1 g = m_1 a + m_2 a'
        op: 'Wyłączamy $g$ po lewej i $a$ po prawej stronie przed nawias'
        why: 'Wyodrębnienie wspólnego czynnika $a$ przygotowuje równanie do podzielenia przez całkowitą masę układu $m_1 + m_2$.'
      - eq: '(m_2 - \mu_k m_1) g = (m_1 + m_2) a'
        op: 'Dzielimy obie strony przez $(m_1 + m_2)$'
        why: 'Zyskujemy gotowy wzór symboliczny – łatwo skontrolować jego sens fizyczny: licznik to siła wypadkowa napędzająca układ, a mianownik to łączna bezwładność obu klocków.'
      - eq: 'a = \frac{(m_2 - \mu_k m_1) g}{m_1 + m_2}'
        op: 'Podstawiamy dane liczbowe z jednostkami'
        why: 'W liczniku i mianowniku masy mają jednostkę $\text{kg}$, więc kilogramy skracają się i zostaje jednostka przyspieszenia $\text{m/s}^2$.'
      - eq: '\begin{gathered} a = \frac{(2{,}0\ \text{kg} - 0{,}20 \cdot 3{,}0\ \text{kg}) \cdot 10\ \text{m/s}^2}{3{,}0\ \text{kg} + 2{,}0\ \text{kg}} \\ a = \frac{1{,}4\ \text{kg} \cdot 10\ \text{m/s}^2}{5{,}0\ \text{kg}} \\ a = \frac{14\ \text{N}}{5{,}0\ \text{kg}} \end{gathered}'
        op: 'Dzielimy $14\ \text{N}$ przez $5{,}0\ \text{kg}$'
        why: 'Ponieważ $1\ \text{N} = 1\ \text{kg}\cdot\text{m/s}^2$, wynik wynosi dokładnie $2{,}8\ \text{m/s}^2$.'
    final: 'a = 2{,}8\ \text{m/s}^2'
  - label: 'c) wyznaczenie siły naciągu nici $F_{\text{n}}$'
    task: 'F_{\text{n}} = m_2(g - a)'
    steps:
      - text: 'Wybieramy prostsze z dwóch równań – dla wiszącego klocka B, na który nie działa tarcie:'
        eq: 'm_2 g - F_{\text{n}} = m_2 a'
        op: 'Przenosimy $F_{\text{n}}$ na prawą stronę, a $m_2 a$ na lewą'
        why: 'Izolujemy siłę naciągu nici $F_{\text{n}}$ po jednej stronie równania i wyłączamy $m_2$ przed nawias.'
      - eq: 'F_{\text{n}} = m_2 g - m_2 a = m_2(g - a)'
        note: 'Postać $m_2(g - a)$ od razu pokazuje fizyczny sens: ponieważ klocek B przyspiesza w dół, naciąg nici musi być mniejszy od jego ciężaru $m_2 g$.'
        op: 'Podstawiamy $m_2 = 2{,}0\ \text{kg}$, $g = 10\ \text{m/s}^2$ i $a = 2{,}8\ \text{m/s}^2$'
        why: 'Wszystkie wielkości we wzorze są już znane, a iloczyn masy ($\text{kg}$) i różnicy przyspieszeń ($\text{m/s}^2$) daje bezpośrednio niutony ($\text{N}$).'
      - eq: '\begin{gathered} F_{\text{n}} = 2{,}0\ \text{kg} \cdot (10\ \text{m/s}^2 - 2{,}8\ \text{m/s}^2) \\ F_{\text{n}} = 2{,}0\ \text{kg} \cdot 7{,}2\ \text{m/s}^2 \end{gathered}'
        op: 'Wykonujemy mnożenie i sprawdzamy zgodność z równaniem klocka A'
        why: 'Kontrola z równania klocka A: $F_{\text{n}} = m_1 a + \mu_k m_1 g = 3{,}0 \cdot 2{,}8 + 6{,}0 = 8{,}4 + 6{,}0 = 14{,}4\ \text{N}$ – wynik z obu równań jest identyczny.'
    final: 'F_{\text{n}} = 14{,}4\ \text{N}'
result: 'Układ rusza z przyspieszeniem $a = 2{,}8\ \text{m/s}^2$, a siła naciągu nici wynosi $F_{\text{n}} = 14{,}4\ \text{N}$ (jest wyraźnie mniejsza od ciężaru wiszącego klocka $Q_2 = 20\ \text{N}$, bo właśnie różnica $20\ \text{N} - 14{,}4\ \text{N} = 5{,}6\ \text{N}$ nadaje masie $2{,}0\ \text{kg}$ przyspieszenie $2{,}8\ \text{m/s}^2$).'
```

Nie zawsze ciała łączy nić – równie często stykają się bezpośrednio ściankami, jak popychane skrzynie na magazynie lub wagony towarowe podczas hamowania. Zwróć uwagę na bardzo ważny szczegół w kolejnym przykładzie: zewnętrzna siła pchania $\vec{F}$ działa **wyłącznie na klocek, którego dotyka dłoń**. Drugi klocek przyspiesza wyłącznie dzięki sile wzajemnego nacisku na styku między klockami!

```derivation
title: 'Przykład 3 – Dwa stykające się klocki pchane jedną siłą poziomą'
intro: 'Dane: na idealnie gładkiej poziomej powierzchni (zaniedbujemy tarcie) stoją dwa stykające się ze sobą klocki o masach $m_1 = 3{,}0\ \text{kg}$ oraz $m_2 = 5{,}0\ \text{kg}$. Do klocka 1 przykładamy w prawo poziomą siłę $F = 24\ \text{N}$ (w stronę klocka 2). Wyznacz przyspieszenie układu $a$ oraz wartość siły wzajemnego nacisku $F_{\text{nac}}$ między klockami.'
idea: 'Izolujemy każdy klocek z osobna. Na klocek 1 działają poziomo siła zewnętrzna $F$ w prawo oraz reakcja klocka 2 ($F_{\text{nac}}$) w lewo. Na klocek 2 działa poziomo wyłącznie siła nacisku od klocka 1 ($F_{\text{nac}}$) w prawo. Oba klocki pozostają w kontakcie, więc mają to samo przyspieszenie $a$.'
parts:
  - label: 'a) przyspieszenie obu klocków $a$'
    task: 'a = \frac{F}{m_1 + m_2}'
    steps:
      - text: 'Dla obu klocków wybieramy oś $OX$ w prawo i zapisujemy II zasadę dynamiki osobno dla klocka 1 oraz klocka 2:'
        eq: '\begin{cases} F - F_{\text{nac}} = m_1 a \\ F_{\text{nac}} = m_2 a \end{cases}'
        op: 'Dodajemy oba równania stronami i wyłączamy $a$ przed nawias'
        why: 'Zgodnie z III zasadą dynamiki siła, z jaką klocek 1 naciska na klocek 2, i siła, z jaką klocek 2 odpycha klocek 1, mają równą wartość $F_{\text{nac}}$ i przeciwne zwroty, więc redukują się po zsumowaniu.'
      - eq: '\begin{gathered} F = m_1 a + m_2 a \\ F = (m_1 + m_2) a \end{gathered}'
        op: 'Dzielimy obie strony przez łączną masę $(m_1 + m_2)$'
        why: 'Traktując oba stykające się klocki jak jeden układ, siła zewnętrzna $F$ rozpędza sumę mas $m_1 + m_2$.'
      - eq: 'a = \frac{F}{m_1 + m_2}'
        op: 'Podstawiamy dane liczbowe z jednostkami'
        why: 'Sprawdzamy jednostki: $\frac{\text{N}}{\text{kg}} = \frac{\text{kg}\cdot\text{m/s}^2}{\text{kg}} = \text{m/s}^2$.'
      - eq: '\begin{gathered} a = \frac{24\ \text{N}}{3{,}0\ \text{kg} + 5{,}0\ \text{kg}} \\ a = \frac{24\ \text{N}}{8{,}0\ \text{kg}} \end{gathered}'
        op: 'Wykonujemy dzielenie'
    final: 'a = 3{,}0\ \text{m/s}^2'
  - label: 'b) wartość siły wzajemnego nacisku $F_{\text{nac}}$'
    task: 'F_{\text{nac}} = m_2 a'
    steps:
      - text: 'Klocek 2 jest rozpędzany w prawo wyłącznie siłą nacisku wywieraną przez klocek 1:'
        eq: 'F_{\text{nac}} = m_2 a'
        op: 'Podstawiamy ogólny wzór $a = \frac{F}{m_1 + m_2}$, aby zobaczyć zależność od mas'
        why: 'Postać symboliczna pokaże, jaka część zewnętrznej siły $F$ musi przejść przez ściankę styku, aby rozpędzić popychany klocek 2.'
      - eq: 'F_{\text{nac}} = \frac{m_2}{m_1 + m_2} F'
        op: 'Podstawiamy $m_2 = 5{,}0\ \text{kg}$ oraz obliczone $a = 3{,}0\ \text{m/s}^2$ do wzoru $F_{\text{nac}} = m_2 a$'
        why: 'Skoro przyspieszenie $a = 3{,}0\ \text{m/s}^2$ jest już wyznaczone dokładnie, prostszy rachunek daje iloczyn $m_2 a$.'
      - eq: 'F_{\text{nac}} = 5{,}0\ \text{kg} \cdot 3{,}0\ \text{m/s}^2'
        op: 'Mnożymy i sprawdzamy zgodność z równaniem klocka 1'
        why: 'Dla klocka 1 dostajemy $F - F_{\text{nac}} = 24\ \text{N} - 15\ \text{N} = 9{,}0\ \text{N}$, co zgadza się z $m_1 a = 3{,}0\ \text{kg} \cdot 3{,}0\ \text{m/s}^2 = 9{,}0\ \text{N}$.'
    final: 'F_{\text{nac}} = 15\ \text{N}'
result: 'Oba klocki poruszają się z przyspieszeniem $a = 3{,}0\ \text{m/s}^2$, a siła wzajemnego nacisku między nimi wynosi $F_{\text{nac}} = 15\ \text{N}$. Warto zauważyć: gdyby tę samą siłę $24\ \text{N}$ przyłożyć z drugiej strony (do klocka 2), przyspieszenie nadal wynosiłoby $3{,}0\ \text{m/s}^2$, lecz siła nacisku na styku zmalałaby do $m_1 a = 9{,}0\ \text{N}$!'
```

## Zadania do samodzielnego rozwiązania

Rozwiąż poniższe trzy zadania na kartce, zaczynając każde od wyraźnego diagramu sił i przekształceń na literach. Dopiero potem odsłoń pełne rozwiązania.

```reveal
title: 'Zadanie 1: Szafka na podłodze – tarcie statyczne czy kinetyczne?'
prompt: 'Na poziomej podłodze stoi szafka o masie $m = 40\ \text{kg}$. Współczynnik tarcia statycznego między szafką a podłogą wynosi $\mu_s = 0{,}35$, a tarcia kinetycznego $\mu_k = 0{,}25$. Przyjmujemy $g = 10\ \text{m/s}^2$. a) Jaką wartość ma siła tarcia, gdy działamy na szafkę poziomą siłą $F_1 = 100\ \text{N}$? b) Jakie przyspieszenie uzyska szafka, gdy przyłożymy do niej poziomą siłę $F_2 = 160\ \text{N}$?'
hint: 'Najpierw oblicz maksymalną siłę tarcia statycznego $T_{s,\max} = \mu_s mg$ i porównaj ją z wartością każdej z przyłożonych sił. Pamiętaj: w spoczynku tarcie statyczne równa się sile ciągnącej, a w ruchu działa tarcie kinetyczne z mniejszym współczynnikiem $\mu_k$.'
intro: 'Dane: $m = 40\ \text{kg}$, $\mu_s = 0{,}35$, $\mu_k = 0{,}25$, $g = 10\ \text{m/s}^2$, siły poziome $F_1 = 100\ \text{N}$ oraz $F_2 = 160\ \text{N}$.'
idea: 'Wyznaczamy próg tarcia statycznego $T_{s,\max} = \mu_s N$ dla $N = mg$. Jeżeli przyłożona siła nie przekracza progu, szafka spoczywa i $T_s = F$. Jeżeli przekracza próg, szafka rusza z tarciem kinetycznym $T_k = \mu_k N$.'
parts:
  - label: 'a) wartość siły tarcia przy sile $F_1 = 100\ \text{N}$'
    task: 'T_{s,\max} = \mu_s m g'
    steps:
      - text: 'Wszystkie przyłożone siły są poziome, więc w pionie reakcja normalna podłoża równoważy dokładnie ciężar szafki:'
        eq: 'N = mg = 40\ \text{kg} \cdot 10\ \text{m/s}^2 = 400\ \text{N}'
        op: 'Obliczamy maksymalne tarcie statyczne $T_{s,\max} = \mu_s N$'
        why: 'Ten próg wskaże minimalną siłę poziomą potrzebną do ruszenia szafki z miejsca.'
      - eq: 'T_{s,\max} = 0{,}35 \cdot 400\ \text{N} = 140\ \text{N}'
        op: 'Porównujemy $F_1 = 100\ \text{N}$ z $T_{s,\max} = 140\ \text{N}$'
        why: 'Ponieważ $100\ \text{N} \le 140\ \text{N}$, szafka nie rusza z miejsca. Z I zasady dynamiki siła tarcia statycznego równoważy dokładnie przyłożoną siłę $F_1$.'
    final: 'T_s = 100\ \text{N}'
  - label: 'b) przyspieszenie przy sile $F_2 = 160\ \text{N}$'
    task: 'a = \frac{F_2 - \mu_k m g}{m}'
    steps:
      - eq: 'F_2 = 160\ \text{N} > 140\ \text{N} = T_{s,\max}'
        op: 'Szafka rusza – obliczamy tarcie kinetyczne $T_k = \mu_k N$'
        why: 'Przekroczenie progu tarcia statycznego uruchamia poślizg, w którym opór wyznacza już współczynnik tarcia kinetycznego $\mu_k = 0{,}25$.'
      - eq: 'T_k = 0{,}25 \cdot 400\ \text{N} = 100\ \text{N}'
        op: 'Zapisujemy II zasadę dynamiki i wyznaczamy przyspieszenie $a$'
        why: 'Siła wypadkowa wzdłuż poziomu to nadwyżka siły $F_2$ ponad tarcie kinetyczne $T_k$.'
      - eq: '\begin{gathered} a = \frac{F_2 - T_k}{m} = \frac{160\ \text{N} - 100\ \text{N}}{40\ \text{kg}} \\ a = \frac{60\ \text{N}}{40\ \text{kg}} \end{gathered}'
        op: 'Wykonujemy dzielenie'
        why: 'Jednostka: $\frac{\text{N}}{\text{kg}} = \frac{\text{kg}\cdot\text{m/s}^2}{\text{kg}} = \text{m/s}^2$.'
    final: 'a = 1{,}5\ \text{m/s}^2'
result: 'Przy sile $100\ \text{N}$ szafka stoi, a siła tarcia statycznego wynosi $100\ \text{N}$. Przy sile $160\ \text{N}$ szafka rusza z przyspieszeniem $a = 1{,}5\ \text{m/s}^2$.'
```

```reveal
title: 'Zadanie 2: Dwa klocki ciągnięte po stole z tarciem'
prompt: 'Dwa klocki o masach $m_1 = 2{,}0\ \text{kg}$ i $m_2 = 3{,}0\ \text{kg}$ połączono nieważką, nierozciągliwą nicią i położono na poziomym stole. Współczynnik tarcia kinetycznego dla obu klocków wynosi $\mu_k = 0{,}20$. Do klocka 2 przyłożono poziomą siłę $F = 25\ \text{N}$, dzięki czemu układ porusza się w stronę tej siły (klocek 2 ciągnie klocek 1). Przyjmujemy $g = 10\ \text{m/s}^2$. Oblicz przyspieszenie układu $a$ oraz wartość siły naciągu nici $F_{\text{n}}$.'
hint: 'Zapisz równania ruchu wzdłuż osi poziomej osobno dla klocka 1 ($F_{\text{n}} - T_{k1} = m_1 a$) i dla klocka 2 ($F - F_{\text{n}} - T_{k2} = m_2 a$), a następnie dodaj je stronami.'
intro: 'Dane: $m_1 = 2{,}0\ \text{kg}$, $m_2 = 3{,}0\ \text{kg}$, $\mu_k = 0{,}20$, $F = 25\ \text{N}$, $g = 10\ \text{m/s}^2$.'
idea: 'Dodanie równań obu klocków stronami eliminuje siłę naciągu nici $F_{\text{n}}$ i daje przyspieszenie układu; podstawienie $a$ do równania klocka 1 wyznacza $F_{\text{n}}$.'
parts:
  - label: 'a) przyspieszenie układu $a$'
    task: 'a = \frac{F}{m_1 + m_2} - \mu_k g'
    steps:
      - text: 'Na płaskim stole dla każdego klocka reakcja normalna równoważy ciężar ($N_i = m_i g$), więc tarcie kinetyczne wynosi $T_{ki} = \mu_k m_i g$. Wzdłuż osi $OX$ w stronę ruchu zapisujemy II zasadę dynamiki dla obu klocków:'
        eq: '\begin{cases} F_{\text{n}} - \mu_k m_1 g = m_1 a \\ F - F_{\text{n}} - \mu_k m_2 g = m_2 a \end{cases}'
        op: 'Dodajemy oba równania stronami i wyłączamy wspólne czynniki przed nawias'
        why: 'Po zsumowaniu stronami $+F_{\text{n}}$ i $-F_{\text{n}}$ znoszą się, a wyłączenie $-\mu_k g$ po lewej oraz $a$ po prawej porządkuje równanie.'
      - eq: 'F - \mu_k (m_1 + m_2) g = (m_1 + m_2) a'
        op: 'Dzielimy obie strony przez $(m_1 + m_2)$'
        why: 'W drugim członie po lewej suma mas $(m_1 + m_2)$ skraca się całkowicie, co bardzo upraszcza rachunek.'
      - eq: 'a = \frac{F}{m_1 + m_2} - \mu_k g'
        op: 'Podstawiamy dane liczbowe z jednostkami'
        why: 'Oba wyrazy po prawej mają jednostkę przyspieszenia $\text{m/s}^2$.'
      - eq: '\begin{gathered} a = \frac{25\ \text{N}}{2{,}0\ \text{kg} + 3{,}0\ \text{kg}} - 0{,}20 \cdot 10\ \text{m/s}^2 \\ a = 5{,}0\ \text{m/s}^2 - 2{,}0\ \text{m/s}^2 \end{gathered}'
        op: 'Wykonujemy odejmowanie'
    final: 'a = 3{,}0\ \text{m/s}^2'
  - label: 'b) wartość siły naciągu nici $F_{\text{n}}$'
    task: 'F_{\text{n}} = m_1(a + \mu_k g)'
    steps:
      - eq: 'F_{\text{n}} - \mu_k m_1 g = m_1 a'
        op: 'Przenosimy $\mu_k m_1 g$ na prawą stronę i wyłączamy $m_1$ przed nawias'
        why: 'Po przeniesieniu na prawą stronę widać, że naciąg nici ciągnącej klocek 1 musi zarówno pokonać jego tarcie kinetyczne, jak i nadać mu przyspieszenie $a$.'
      - eq: 'F_{\text{n}} = m_1 (a + \mu_k g)'
        note: 'Zauważ, że $a + \mu_k g = \frac{F}{m_1 + m_2}$, więc przy jednakowym $\mu_k$ dla obu klocków naciąg nici wynosi $\frac{m_1}{m_1 + m_2} F$ i nie zależy od współczynnika tarcia!'
        op: 'Podstawiamy $m_1 = 2{,}0\ \text{kg}$, $a = 3{,}0\ \text{m/s}^2$ i $\mu_k g = 2{,}0\ \text{m/s}^2$'
      - eq: '\begin{gathered} F_{\text{n}} = 2{,}0\ \text{kg} \cdot (3{,}0\ \text{m/s}^2 + 2{,}0\ \text{m/s}^2) \\ F_{\text{n}} = 2{,}0\ \text{kg} \cdot 5{,}0\ \text{m/s}^2 \end{gathered}'
        op: 'Wykonujemy mnożenie'
    final: 'F_{\text{n}} = 10\ \text{N}'
result: 'Układ przyspiesza z wartością $a = 3{,}0\ \text{m/s}^2$, a siła naciągu nici wynosi $F_{\text{n}} = 10\ \text{N}$. Sprawdzenie na klocku 2: $25\ \text{N} - 10\ \text{N} - 6{,}0\ \text{N} = 9{,}0\ \text{N} = 3{,}0\ \text{kg} \cdot 3{,}0\ \text{m/s}^2$.'
```

```reveal
title: 'Zadanie 3: Maszyna Atwooda – dwa ciężarki na lekkim bloczku'
prompt: 'Przez nieruchomy, lekki bloczek bez tarcia na osi przerzucono nieważką, nierozciągliwą nić, na której końcach zawieszono pionowo dwa ciężarki o masach $m_1 = 3{,}0\ \text{kg}$ oraz $m_2 = 5{,}0\ \text{kg}$. Zaniedbujemy opory powietrza i przyjmujemy $g = 9{,}81\ \text{m/s}^2$. Oblicz wartość przyspieszenia ciężarków $a$ oraz wartość siły naciągu nici $F_{\text{n}}$. Wyniki podaj z dokładnością do trzech cyfr znaczących.'
hint: 'Cięższy ciężarek ($m_2$) przyspiesza w dół, więc dla niego wybierz oś pionową w dół ($m_2 g - F_{\text{n}} = m_2 a$). Lżejszy ciężarek ($m_1$) przyspiesza w górę, więc dla niego wybierz oś pionową w górę ($F_{\text{n}} - m_1 g = m_1 a$).'
intro: 'Dane: $m_1 = 3{,}0\ \text{kg}$, $m_2 = 5{,}0\ \text{kg}$, $g = 9{,}81\ \text{m/s}^2$, model idealnej nici i lekkiego bloczka bez tarcia.'
idea: 'Dla ciężarka $m_1$ kierunek dodatni obieramy w górę, a dla ciężarka $m_2$ w dół (zgodnie z przewidywanym ruchem każdego z nich). Dodając równania stronami, eliminujemy $F_{\text{n}}$.'
parts:
  - label: 'a) przyspieszenie ciężarków $a$'
    task: 'a = \frac{m_2 - m_1}{m_1 + m_2}\,g'
    steps:
      - text: 'Obieramy oś pionową w górę dla lżejszego ciężarka ($m_1$) oraz w dół dla cięższego ($m_2$):'
        eq: '\begin{cases} F_{\text{n}} - m_1 g = m_1 a \\ m_2 g - F_{\text{n}} = m_2 a \end{cases}'
        op: 'Dodajemy oba równania stronami'
        why: 'W obu równaniach występuje ta sama wartość naciągu nici $F_{\text{n}}$ z przeciwnymi znakami oraz ten sam moduł przyspieszenia $a$.'
      - eq: 'm_2 g - m_1 g = m_1 a + m_2 a'
        op: 'Wyłączamy $g$ po lewej oraz $a$ po prawej stronie przed nawias'
        why: 'Wyodrębnienie czynników $g$ i $a$ oddziela różnicę ciężarów napędzającą układ od łącznej masy stawiającej opór bezwładności.'
      - eq: '(m_2 - m_1) g = (m_1 + m_2) a'
        op: 'Dzielimy obie strony przez $(m_1 + m_2)$'
        why: 'Układ napędza wyłącznie różnica ciężarów $(m_2 - m_1)g$, lecz bezwładność stawia suma obu mas $(m_1 + m_2)$.'
      - eq: 'a = \frac{m_2 - m_1}{m_1 + m_2}\,g'
        op: 'Podstawiamy dane liczbowe i sprawdzamy jednostki'
        why: 'Iloraz mas jest bezwymiarowy, więc wynik ma jednostkę przyspieszenia ziemskiego $\text{m/s}^2$.'
      - eq: '\begin{gathered} a = \frac{5{,}0\ \text{kg} - 3{,}0\ \text{kg}}{3{,}0\ \text{kg} + 5{,}0\ \text{kg}} \cdot 9{,}81\ \text{m/s}^2 \\ a = \frac{2{,}0}{8{,}0} \cdot 9{,}81\ \text{m/s}^2 \\ a = 0{,}25 \cdot 9{,}81\ \text{m/s}^2 \end{gathered}'
        op: 'Mnożymy i zaokrąglamy do trzech cyfr znaczących'
        why: '$0{,}25 \cdot 9{,}81 = 2{,}4525$, co po zaokrągleniu do trzech cyfr znaczących daje $2{,}45\ \text{m/s}^2$.'
    final: 'a \approx 2{,}45\ \text{m/s}^2'
  - label: 'b) wartość siły naciągu nici $F_{\text{n}}$'
    task: 'F_{\text{n}} = m_1(g + a)'
    steps:
      - eq: 'F_{\text{n}} - m_1 g = m_1 a'
        op: 'Przenosimy $m_1 g$ na prawą stronę i podstawiamy wzór na $a$'
        why: 'Wyznaczenie $F_{\text{n}}$ na literach z dokładnym $a$ chroni przed błędem zaokrąglenia pośredniego.'
      - eq: '\begin{gathered} F_{\text{n}} = m_1\left(g + \frac{m_2 - m_1}{m_1 + m_2}\,g\right) \\ F_{\text{n}} = m_1 g \cdot \frac{m_1 + m_2 + m_2 - m_1}{m_1 + m_2} \\ F_{\text{n}} = \frac{2 m_1 m_2}{m_1 + m_2}\,g \end{gathered}'
        op: 'Podstawiamy dane liczbowe z jednostkami'
        why: 'Jednostka: $\frac{\text{kg}^2}{\text{kg}}\cdot\text{m/s}^2 = \text{kg}\cdot\text{m/s}^2 = \text{N}$.'
      - eq: '\begin{gathered} F_{\text{n}} = \frac{2 \cdot 3{,}0\ \text{kg} \cdot 5{,}0\ \text{kg}}{3{,}0\ \text{kg} + 5{,}0\ \text{kg}} \cdot 9{,}81\ \text{m/s}^2 \\ F_{\text{n}} = 3{,}75\ \text{kg} \cdot 9{,}81\ \text{m/s}^2 \\ F_{\text{n}} = 36{,}7875\ \text{N} \end{gathered}'
        op: 'Zaokrąglamy wynik do trzech cyfr znaczących'
        why: 'Zwróć uwagę na sens fizyczny: ciężar $Q_1 = 29{,}4\ \text{N} < 36{,}8\ \text{N} < 49{,}1\ \text{N} = Q_2$. Naciąg leży dokładnie pomiędzy ciężarami obu klocków!'
    final: 'F_{\text{n}} \approx 36{,}8\ \text{N}'
result: 'Ciężarki poruszają się z przyspieszeniem ok. $2{,}45\ \text{m/s}^2$ (cięższy w dół, lżejszy w górę), a siła naciągu nici wynosi ok. $36{,}8\ \text{N}$.'
```

## Sprawdź się

```quiz
title: 'Quiz: Dynamika Newtona, tarcie i układy połączonych ciał'
questions:
  - question: 'Skrzynia o ciężarze $200\ \text{N}$ spoczywa na poziomej podłodze o współczynniku tarcia statycznego $\mu_s = 0{,}30$ i kinetycznego $\mu_k = 0{,}20$. Przyłożono do niej poziomą siłę $F = 45\ \text{N}$. Jaką wartość ma wówczas siła tarcia działająca na skrzynię?'
    options:
      - text: '$60\ \text{N}$'
        feedback: '$60\ \text{N}$ to maksymalne tarcie statyczne $T_{s,\max} = \mu_s N$. Gdyby tarcie wynosiło $60\ \text{N}$ przy pchaniu siłą $45\ \text{N}$, skrzynia przyspieszałaby do tyłu!'
      - text: '$45\ \text{N}$'
        correct: true
      - text: '$40\ \text{N}$'
        feedback: '$40\ \text{N}$ to wartość tarcia kinetycznego $\mu_k N$, ale skrzynia w ogóle nie ruszyła z miejsca, bo $45\ \text{N} < 60\ \text{N}$.'
      - text: '$0\ \text{N}$'
        feedback: 'Gdyby tarcie wynosiło zero, siła $45\ \text{N}$ natychmiast nadałaby skrzyni przyspieszenie.'
    explanation: 'Maksymalna siła tarcia statycznego wynosi $T_{s,\max} = 0{,}30 \cdot 200\ \text{N} = 60\ \text{N}$. Ponieważ przyłożona siła $F = 45\ \text{N}$ jest mniejsza od tego progu, skrzynia pozostaje w spoczynku, a tarcie statyczne dopasowuje się dokładnie do siły ciągnącej: $T_s = 45\ \text{N}$.'
  - question: 'Wazon stoi nieruchomo na poziomym blacie stołu. Która z poniższych par sił tworzy parę akcji i reakcji w rozumieniu III zasady dynamiki Newtona?'
    options:
      - text: 'Siła ciężkości działająca na wazon oraz siła reakcji normalnej stołu działająca na wazon.'
        feedback: 'Obie te siły działają na to samo ciało (wazon), a siły akcji i reakcji są zawsze przyłożone do dwóch różnych ciał.'
      - text: 'Siła ciężkości działająca na wazon oraz siła tarcia statycznego między wazonem a stołem.'
        feedback: 'Te siły są do siebie prostopadłe, a na nieruchomym poziomym stole bez pchania tarcie statyczne wynosi zero.'
      - text: 'Siła reakcji stołu na wazon oraz siła ciężkości działająca na stół.'
        feedback: 'To dwie różne siły: pierwsza pochodzi od stołu i działa na wazon, a druga pochodzi od Ziemi i działa na stół.'
      - text: 'Siła nacisku wazonu na blat stołu oraz siła reakcji normalnej blatu stołu na wazon.'
        correct: true
    explanation: 'Para z III zasady Newtona zawsze dotyczy wzajemnego oddziaływania dwóch ciał (tu: wazonu i stołu). Wazon naciska na stół w dół, a stół wypycha wazon w górę siłą o tej samej wartości i przeciwnym zwrocie.'
  - question: 'Dwie jednakowe skrzynie są przesuwane po tej samej poziomej podłodze z tym samym współczynnikiem tarcia kinetycznego $\mu_k$: skrzynia A jest ciągnięta ukośnie w górę pod kątem $30^\circ$, a skrzynia B pchana ukośnie w dół pod kątem $30^\circ$ taką samą co do wartości siłą $F$. Jak mają się do siebie wartości sił tarcia kinetycznego $T_{kA}$ i $T_{kB}$?'
    options:
      - text: '$T_{kA} < T_{kB}$, ponieważ ciągnięcie ukośnie w górę zmniejsza siłę reakcji normalnej podłoża, a pchanie w dół ją zwiększa.'
        correct: true
      - text: '$T_{kA} = T_{kB}$, ponieważ obie skrzynie mają jednakową masę $m$ i poruszają się po tej samej podłodze.'
        feedback: 'Tarcie kinetyczne zależy od siły nacisku $N$, nie od samego ciężaru $mg$. Pionowa składowa siły zewnętrznej zmienia wartość $N$!'
      - text: '$T_{kA} > T_{kB}$, ponieważ ciągnięcie w górę zwiększa tarcie o podłogę.'
        feedback: 'Jest dokładnie odwrotnie: składowa pionowa skierowana w górę odciąża podłogę ($N_A = mg - F\sin 30^\circ$).'
      - text: '$T_{kA} = T_{kB} = 0$, ponieważ siła działa pod kątem.'
        feedback: 'Dopóki $F\sin 30^\circ < mg$, skrzynia nadal dotyka podłogi i działa na nią tarcie kinetyczne.'
    explanation: 'Dla skrzyni A siła reakcji normalnej wynosi $N_A = mg - F\sin 30^\circ$, natomiast dla skrzyni B wynosi $N_B = mg + F\sin 30^\circ$. Skoro $N_A < N_B$ oraz $T_k = \mu_k N$, to $T_{kA} < T_{kB}$.'
  - question: 'Dwa stykające się klocki o masach $m_1 = 2\ \text{kg}$ i $m_2 = 6\ \text{kg}$ stoją na idealnie gładkiej poziomej powierzchni. Do klocka $m_1$ przykładamy poziomą siłę $F = 16\ \text{N}$ w stronę klocka $m_2$. Jaką wartość ma siła wzajemnego nacisku między klockami?'
    options:
      - text: '$4\ \text{N}$'
        feedback: '$4\ \text{N}$ to siła wypadkowa działająca na klocek 1 ($m_1 a = 2\ \text{kg} \cdot 2\ \text{m/s}^2$), a nie siła nacisku przekazywana klockowi 2.'
      - text: '$8\ \text{N}$'
        feedback: 'Siła nacisku nie dzieli się po połowie, lecz proporcjonalnie do masy popychanego z przodu klocka $m_2$.'
      - text: '$12\ \text{N}$'
        correct: true
      - text: '$16\ \text{N}$'
        feedback: 'Gdyby nacisk na styku wynosił pełne $16\ \text{N}$, na klocek 1 działałaby wypadkowa $16\ \text{N} - 16\ \text{N} = 0$ i nie mógłby on przyspieszać.'
    explanation: 'Cały układ ma przyspieszenie $a = \frac{F}{m_1 + m_2} = \frac{16\ \text{N}}{8\ \text{kg}} = 2\ \text{m/s}^2$. Klocek 2 o masie $6\ \text{kg}$ jest rozpędzany wyłącznie siłą nacisku od klocka 1, więc $F_{\text{nac}} = m_2 a = 6\ \text{kg} \cdot 2\ \text{m/s}^2 = 12\ \text{N}$.'
  - question: 'Które zdanie poprawnie opisuje różnicę między tarciem suchym a oporem ośrodka (np. powietrza) w przypadku ciała spadającego pionowo w powietrzu?'
    options:
      - text: 'Opór powietrza ma stałą wartość niezależną od prędkości, podobnie jak tarcie kinetyczne.'
        feedback: 'W przeciwieństwie do tarcia kinetycznego, siła oporu ośrodka wyraźnie rośnie wraz z prędkością ciała.'
      - text: 'Opór powietrza rośnie wraz z prędkością ciała, aż po zrównaniu się z ciężarem siła wypadkowa spada do zera i ciało osiąga stałą prędkość graniczną.'
        correct: true
      - text: 'W chwili osiągnięcia prędkości granicznej przestaje działać siła grawitacji.'
        feedback: 'Ziemia nie przestaje przyciągać spadającego ciała – prędkość staje się stała, ponieważ siła oporu powietrza równoważy siłę ciężkości.'
      - text: 'Opór powietrza działa także na nieruchome ciało i utrudnia mu rozpoczęcie ruchu jak tarcie statyczne.'
        feedback: 'W nieruchomym ośrodku dla $v = 0$ siła oporu ośrodka wynosi zero.'
    explanation: 'Opór ośrodka rośnie wraz ze wzrostem prędkości ciała i pola jego przekroju poprzecznego. Gdy opór powietrza dorówna ciężarowi $mg$, siła wypadkowa wynosi zero, przyspieszenie znika i ciało porusza się dalej ze stałą prędkością graniczną.'
```

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - Każde zadanie dynamiczne zaczynamy od **diagramu sił osobno dla każdego ciała** (wyłącznie siły działające na to ciało, z jasnym źródłem), wyboru osi zgodnie z przyspieszeniem i zapisania równań $\sum F_x = ma_x$ oraz $\sum F_y = ma_y$.
  - Pary akcji i reakcji z III zasady dynamiki działają zawsze na **dwa różne ciała**, dlatego nigdy się nie równoważą.
  - **Tarcie statyczne** spełnia nierówność $0 \le T_s \le \mu_s N$: w spoczynku równoważy dokładnie siłę usiłującą wywołać ruch. Dopiero po przekroczeniu progu $\mu_s N$ ciało rusza i działa **tarcie kinetyczne** $T_k = \mu_k N$ (zwykle $\mu_k < \mu_s$).
  - Wartość siły reakcji normalnej $N$ wyznaczamy zawsze z równowagi sił wzdłuż osi prostopadłej do podłoża – przy sile ukośnej w górę $N = mg - F\sin\alpha < mg$ (dopóki $F\sin\alpha < mg$).
  - W układach połączonych idealną (nieważką i nierozciągliwą) nicią przez lekki bloczek oba ciała mają ten sam moduł przyspieszenia $a$ i tę samą wartość siły naciągu $F_{\text{n}}$, a dodanie równań stronami eliminuje siły wewnętrzne.
```
