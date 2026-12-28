---
title: "Proste równoległe i prostopadłe: dlaczego iloczyn współczynników kierunkowych daje −1?"
requirements: ["IX.1", "IX.2"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz warunek równoległości prostych i przeprowadzisz geometryczny dowód warunku prostopadłości a₁ · a₂ = −1 przez obrót trójkąta o 90°,
  - rozpoznasz szczególny przypadek równoległości i prostopadłości prostych poziomych y = c oraz pionowych x = d,
  - wyznaczysz równanie prostej równoległej albo prostopadłej do danej prostej i przechodzącej przez wskazany punkt,
  - zastosujesz warunki prostopadłości do wyznaczania symetralnej odcinka, wysokości trójkąta oraz sprawdzania kątów prostych w figurach.
keywords: [proste równoległe, proste prostopadłe, współczynnik kierunkowy, obrót o 90 stopni, symetralna odcinka, wysokość trójkąta, geometria analityczna]
---

## Równoległe tory i kąty proste – skąd w prostopadłości bierze się −1?

Architekci projektujący siatkę ulic pod kątem prostym, inżynierowie wytyczający równoległe tory kolejowe oraz programiści gier 2D stale opisują proste za pomocą równań w układzie współrzędnych. Dzięki temu komputer nie potrzebuje ekierki – wystarczy krótki rachunek na współczynnikach.

Na tej lekcji zobaczysz, jak bez rysowania rozpoznać proste równoległe i prostopadłe. Nauczysz się też wyznaczać równania prostych przez zadany punkt, w tym symetralne odcinków i wysokości trójkątów.

```recap
title: Zanim zaczniesz – przypomnij sobie podstawy prostych i punktów
prompt: Wybierz kartę, aby odświeżyć pojęcia, z których skorzystamy na tej lekcji.
tabs:
  - label: Równanie prostej
    text: 'Każdą prostą niepionową opisuje równanie $y = ax + b$, gdzie $a$ to współczynnik kierunkowy (nachylenie), a $b$ to wyraz wolny (punkt przecięcia z osią $OY$). Prosta pionowa ma postać $x = d$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/rownanie-prostej-i-wspolczynnik-kierunkowy
    linkLabel: Wróć do równania prostej
  - label: Odległość i środek odcinka
    text: 'Odległość punktów $A$ i $B$ liczymy z twierdzenia Pitagorasa: $\lvert AB \rvert = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$. Środek odcinka $AB$ to średnia współrzędnych jego końców.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/symetrie-odleglosc-i-srodek-odcinka
    linkLabel: Wróć do odległości i środka odcinka
  - label: Równania liniowe
    text: 'Przy wyznaczaniu wyrazu wolnego $b$ lub parametru $m$ rozwiązujemy równania liniowe z jedną niewiadomą.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Wróć do równań liniowych
```

Zacznijmy od precyzyjnego nazwania pojęć. **Prosta niepionowa** to każda prosta, która nie biegnie pionowo wzdłuż osi $OY$ i daje się zapisać w postaci kierunkowej $y = ax + b$. Liczba $a$ to **współczynnik kierunkowy** – określa tempo wzrostu lub spadku $y$ przy kroku o $1$ w prawo. Liczba $b$ to **wyraz wolny** – wyznacza wysokość przecięcia z osią $OY$.

Dwie proste na płaszczyźnie nazywamy **równoległymi** ($k \parallel l$), gdy mają identyczny kierunek nachylenia – nie przecinają się albo całkowicie się pokrywają. Dwie proste niepionowe $k\colon y = a_1 x + b_1$ oraz $l\colon y = a_2 x + b_2$ biegną w tym samym tempie dokładnie wtedy, gdy ich współczynniki kierunkowe są równe:

$$
k \parallel l \iff a_1 = a_2
$$

Jeżeli dodatkowo $b_1 = b_2$, proste pokrywają się. Jeżeli $b_1 \neq b_2$, są równoległe i rozłączne – nie mają żadnego punktu wspólnego.

Dwie proste nazywamy **prostopadłymi** ($k \perp l$), gdy przecinają się pod kątem prostym ($90^\circ$). Dla dwóch prostych niepionowych zachodzi warunek:

$$
k \perp l \iff a_1 \cdot a_2 = -1
$$

Tu od razu rodzi się naturalne pytanie: **dlaczego iloczyn, dlaczego odwrotność i skąd bierze się znak minus?** Zamiast zapamiętywać ten wzór bez zrozumienia, zobacz prosty dowód geometryczny – wystarczy obrócić jeden trójkąt o ćwierć obrotu.

## Obrót trójkąta o 90° i pełny dowód warunku a₁ · a₂ = −1

Rozważmy dwie proste pochyłe (niepionowe i niepoziome), które przecinają się pod kątem prostym. Przesunięcie równoległe obu prostych tak, aby ich punkt przecięcia trafił do początku układu $O = (0, 0)$, nie zmienia ani kątów, ani współczynników kierunkowych $a_1, a_2$ (zmieniają się tylko wyrazy wolne $b_1, b_2$). Wystarczy więc zbadać dwie proste przechodzące przez $(0, 0)$.

Niech pierwsza prosta $k$ wznosi się w górę ($a_1 > 0$). Wybierzmy na niej „schodek”, czyli trójkąt prostokątny o szerokości **$p$ kroków w prawo** ($\Delta x = p > 0$) i wysokości **$q$ kroków w górę** ($\Delta y = q > 0$), na przykład $p = 3$ i $q = 2$. Współczynnik kierunkowy prostej $k$ wynosi:

$$
a_1 = \frac{\Delta y}{\Delta x} = \frac{q}{p}
$$

W naszym przykładzie daje to $a_1 = \frac{2}{3}$. Teraz przyklej ten trójkąt prostokątny do prostej $k$ i **obróć go wokół punktu $O = (0, 0)$ dokładnie o $90^\circ$ w lewo** (przeciwnie do ruchu wskazówek zegara).

```text
                               ^ y
                      B'(-2,3) |
                       *       |
                       |\      |
             dy' = +p  | \     |
            (3 w gore) |  \    |         * B(3, 2)
                       |   \   |      .-"|
                       |    \  |   .-"   | dy = q = 2
                       |     \ |.-"      | (w gore)
      -----------------+-------O---------+-----------> x
                   (-2,0)    O(0,0)    dx = p = 3
                      <--dx'=-q        (w prawo)
                      (2 w lewo)
```

Zobacz, co dzieje się z każdym bokiem trójkąta po obrocie o $90^\circ$ w lewo:
- Kierunek **„w prawo”** ($+p$ poziomo) obraca się o ćwierć obrotu w kierunek **„w górę”**, więc nowa zmiana pionowa wynosi $\Delta y' = +p$.
- Kierunek **„w górę”** ($+q$ pionowo) obraca się o ćwierć obrotu w kierunek **„w lewo”**, więc nowa zmiana pozioma wynosi $\Delta x' = -q$.

Ponieważ obrócona przeciwprostokątna tworzy z prostą $k$ kąt dokładnie $90^\circ$, wyznacza ona prostą prostopadłą $l$. Zobacz ten obrót na żywo w scenie poniżej, a potem prześledź rachunek krok po kroku.

```scene
model: matematyka/prostopadlosc-obrot-o-90
title: Ćwierć obrotu schodka
caption: 'Przycisk w scenie (albo suwak „Obrót”) obraca schodek prostej k wokół punktu O. Wierzchołek schodka możesz przeciągać po kratkach albo ustawić suwakami p i q.'
height: 470
controls:
  - { id: obrot, label: Obrót, type: slider, min: 0, max: 90, step: 5, value: 0, unit: '°' }
  - { id: p, label: 'p – kroki w prawo', type: slider, min: 1, max: 5, step: 1, value: 3 }
  - { id: q, label: 'q – kroki w górę', type: slider, min: -4, max: 5, step: 1, value: 2 }
steps:
  - title: Schodek prostej k
    text: 'Prosta $k$ przechodzi przez $(0, 0)$ i $(3, 2)$: $3$ kroki w prawo, $2$ w górę. Jej współczynnik kierunkowy to $a_1 = \frac{2}{3}$.'
    focus: trojkat
    state: { p: 3, q: 2, obrot: 0 }
  - title: Obracamy cały schodek
    text: 'Obracamy trójkąt wokół $O$ przeciwnie do ruchu wskazówek zegara. Obrót nie zmienia ani długości, ani kątów – zmienia tylko kierunki.'
    state: { p: 3, q: 2, obrot: 45 }
  - title: Ćwierć obrotu
    text: 'Po $90^\circ$ krok „w prawo” stał się krokiem **w górę** ($+3$), a krok „w górę” – krokiem **w lewo** ($-2$). Nowa prosta $l$ ma więc $a_2 = \frac{3}{-2} = -\frac{3}{2}$.'
    focus: obrocony
    state: { p: 3, q: 2, obrot: 90 }
  - title: Iloczyn równy −1
    text: 'Prosta $l$ powstała z obrotu o $90^\circ$, więc jest prostopadła do $k$. A iloczyn nachyleń: $\frac{2}{3} \cdot \left(-\frac{3}{2}\right) = -1$ – odwrotność ze zmienionym znakiem.'
    focus: kat-prosty
    state: { p: 3, q: 2, obrot: 90 }
  - title: Stroma prosta – łagodna prostopadła
    text: 'Dla $a_1 = 4$ (krok $1$ w prawo, $4$ w górę) po obrocie dostajemy $4$ w lewo i $1$ w górę: $a_2 = -\frac{1}{4}$. Pion i poziom zamieniają się rolami.'
    state: { p: 1, q: 4, obrot: 90 }
  - title: Prosta pozioma
    text: 'Dla $q = 0$ prosta $k$ jest pozioma ($a_1 = 0$), a po obrocie wychodzi prosta **pionowa** – bez współczynnika kierunkowego. Dlatego ten przypadek zawsze sprawdzamy osobno.'
    state: { p: 3, q: 0, obrot: 90 }
  - title: Twoja kolej
    text: 'Prosta opadająca: $3$ w prawo i $2$ w dół, $a_1 = -\frac{2}{3}$. Przewidź $a_2$, zanim klikniesz „Obróć o 90°”. Potem przeciągnij wierzchołek i sprawdź inne proste.'
    state: { p: 3, q: -2, obrot: 0 }
parts:
  - id: prosta-k
    name: Prosta k
    text: 'Przechodzi przez $O$ i wierzchołek schodka $(p, q)$: $a_1 = \frac{q}{p}$.'
  - id: trojkat
    name: Schodek prostej k
    text: 'Błękitny krok poziomy $p$ i fioletowy krok pionowy $q$.'
  - id: obrocony
    name: Schodek po obrocie
    text: 'Te same kolory po obrocie: krok $p$ wskazuje w górę, krok $q$ – w lewo.'
  - id: prosta-l
    name: Prosta l
    text: 'Zawiera obróconą przeciwprostokątną. Po $90^\circ$: $a_2 = \frac{p}{-q} = -\frac{1}{a_1}$.'
  - id: luk
    name: Droga obrotu
    text: 'Wierzchołek schodka przesuwa się po łuku okręgu o środku $O$.'
  - id: kat-prosty
    name: Kąt prosty
    text: 'Między $k$ a $l$ – bo obróciliśmy o dokładnie $90^\circ$.'
  - id: punkt
    name: Wierzchołek (p, q)
    text: 'Przeciągnij go po kratkach – zmienisz prostą $k$.'
  - id: przycisk
    name: Przycisk obrotu
    text: 'Obraca schodek o $90^\circ$ albo cofa obrót.'
```

Wyznaczmy teraz współczynnik kierunkowy obróconej prostej $l$ krok po kroku:

```derivation
title: 'Wyprowadzenie: warunek prostopadłości z obrotu o 90°'
intro: 'Prosta $k$ ma schodek $p$ w prawo i $q$ w górę, więc $a_1 = \frac{q}{p}$. Po obrocie o $90^\circ$ w lewo dostajemy prostą prostopadłą $l$ z przyrostami $\Delta x'' = -q$ oraz $\Delta y'' = p$.'
task: 'a_1 \cdot a_2 = -1'
idea: 'Współczynnik kierunkowy to iloraz $\frac{\Delta y}{\Delta x}$ – o ile rośnie $y$, gdy $x$ rośnie o $1$. Obrót o $90^\circ$ zamienia rolami krok poziomy i pionowy, a jeden z nich zmienia zwrot – dlatego ułamek się odwraca i zmienia znak. Na koniec przekształcamy tę zależność do postaci, w której obie proste występują na równych prawach.'
steps:
  - eq: 'a_2 = \frac{\Delta y''}{\Delta x''}'
    op: 'Wstawiamy przyrosty po obrocie: $\Delta y'' = p$, $\Delta x'' = -q$'
    why: 'Obrót o $90^\circ$ w lewo zamienia krok „w prawo” ($+p$) w krok „w górę” ($+p$), a krok „w górę” ($+q$) w krok „w lewo” ($-q$). Długości kroków się nie zmieniają – zmienia się tylko ich kierunek.'
  - eq: 'a_2 = \frac{p}{-q} = -\frac{p}{q}'
    note: 'W przykładzie z $p = 3$ i $q = 2$ od razu dostajemy $a_2 = -\frac{3}{2}$.'
    op: 'Zauważamy, że $\frac{p}{q}$ to odwrotność $a_1 = \frac{q}{p}$'
    why: 'Odwrotność ułamka to ten sam ułamek z zamienionym licznikiem i mianownikiem: $1 : \frac{q}{p} = \frac{p}{q}$. Minus pochodzi z kroku w lewo, $\Delta x'' = -q$.'
  - eq: 'a_2 = -\frac{1}{a_1}'
    op: 'Mnożymy obie strony przez $a_1$'
    why: 'Wolno, bo $a_1 = \frac{q}{p} \neq 0$ – prosta $k$ nie jest pozioma. Po prawej $a_1 \cdot \left(-\frac{1}{a_1}\right) = -1$: ułamek znika i zostaje warunek symetryczny względem obu prostych.'
final: 'a_1 \cdot a_2 = -1'
result: 'Dla prostej prostopadłej do $k$ współczynnik kierunkowy jest przeciwną odwrotnością $a_1$, co daje warunek **$a_1 \cdot a_2 = -1$**.'
```

**A jak udowodnić tę zależność w obie strony ($\iff$) – dla dowolnych prostych niepionowych?** Pomaga **twierdzenie Pitagorasa** oraz **twierdzenie do niego odwrotne** (trójkąt ma kąt prosty dokładnie wtedy, gdy suma kwadratów dwóch boków równa się kwadratowi trzeciego). Przesuńmy proste równolegle do początku układu: $y = a_1 x$ oraz $y = a_2 x$, i wybierzmy na nich punkty dla $x = 1$: $A = (1, a_1)$ i $B = (1, a_2)$.

```derivation
title: 'Dowód w obie strony (⟺) z twierdzenia Pitagorasa'
intro: 'Proste $y = a_1 x$ i $y = a_2 x$ przechodzą przez $O = (0, 0)$. Na nich wybieramy punkty dla $x = 1$: $A = (1, a_1)$ i $B = (1, a_2)$.'
task: '\sphericalangle AOB = 90^\circ \iff a_1 \cdot a_2 = -1'
idea: 'Twierdzenie Pitagorasa razem z twierdzeniem do niego odwrotnym mówią: trójkąt $AOB$ ma kąt prosty przy $O$ **wtedy i tylko wtedy**, gdy $\lvert OA \rvert^2 + \lvert OB \rvert^2 = \lvert AB \rvert^2$. Zapisujemy kwadraty długości ze współrzędnych i upraszczamy tę równość tak, żeby każde przejście dało się cofnąć – wtedy wniosek działa w obie strony.'
steps:
  - eq: '\lvert OA \rvert^2 + \lvert OB \rvert^2 = \lvert AB \rvert^2'
    op: 'Zapisujemy kwadraty odległości ze współrzędnych'
    why: 'Kwadrat odległości dwóch punktów to suma kwadratów różnic ich współrzędnych (Pitagoras na siatce): $\lvert OA \rvert^2 = (1 - 0)^2 + (a_1 - 0)^2$, podobnie $\lvert OB \rvert^2$. Punkty $A$ i $B$ mają tę samą pierwszą współrzędną, więc w $\lvert AB \rvert^2$ pierwsza różnica to $1 - 1$.'
  - eq: '(1^2 + a_1^2) + (1^2 + a_2^2) = (1 - 1)^2 + (a_1 - a_2)^2'
    op: 'Po lewej $1^2 + 1^2 = 2$, po prawej $(1 - 1)^2 = 0$'
  - eq: '2 + a_1^2 + a_2^2 = (a_1 - a_2)^2'
    op: 'Rozwijamy kwadrat różnicy'
    why: 'Wzór skróconego mnożenia $(x - y)^2 = x^2 - 2xy + y^2$ bierze się z mnożenia $(x - y)(x - y)$ wyraz po wyrazie: dwa „mieszane” iloczyny $-xy$ dają razem $-2xy$.'
  - eq: '2 + a_1^2 + a_2^2 = a_1^2 - 2a_1 a_2 + a_2^2'
    op: 'Odejmujemy $a_1^2 + a_2^2$ od obu stron'
    why: 'Te same wyrazy stoją po obu stronach. Odjęcie tego samego od obu stron daje równość równoważną – da się je cofnąć, dodając z powrotem.'
  - eq: '2 = -2a_1 a_2'
    op: 'Dzielimy obie strony przez $-2$'
    why: 'Dzielenie przez liczbę różną od zera też da się cofnąć (mnożąc przez $-2$), więc i to przejście jest równoważne.'
final: 'a_1 \cdot a_2 = -1'
result: 'Wszystkie przejścia są równoważne: jeśli proste niepionowe są prostopadłe, musi zachodzić **$a_1 \cdot a_2 = -1$**, i na odwrót – gdy $a_1 \cdot a_2 = -1$, kąt między nimi wynosi dokładnie $90^\circ$!'
```

Zobacz, dlaczego oba elementy tego warunku mają prosty sens geometryczny:

1. **Dlaczego znak minus?** Jeśli jedna prosta pnie się w górę ($a_1 > 0$), to prosta do niej prostopadła musi opadać ($a_2 < 0$). Dwie rosnące proste nie mogą przeciąć się pod kątem prostym.
2. **Dlaczego odwrotność?** Jeśli pierwsza prosta jest stroma (np. $a_1 = 4$: krok $1$ w prawo, $4$ w górę), to po obrocie o $90^\circ$ pion i poziom zamieniają się rolami. Prostopadła staje się wtedy łagodna ($a_2 = -\frac{1}{4}$: $4$ w prawo, $1$ w dół).

## A co z prostą poziomą i pionową?

**Prosta pozioma** ma równanie $y = c$ (wszystkie jej punkty leżą na stałej wysokości $c$, a współczynnik kierunkowy wynosi $a_1 = 0$). **Prosta pionowa** ma równanie $x = d$ (wszystkie jej punkty mają tę samą pierwszą współrzędną $d$ i nie ma ona współczynnika kierunkowego).

Spróbuj podstawić $a_1 = 0$ do warunku $a_1 \cdot a_2 = -1$: dostajesz $0 \cdot a_2 = -1$, czyli równanie bez rozwiązania. Prosta pozioma $y = 4$ ma jednak prostą prostopadłą – jest nią każda **prosta pionowa** $x = d$. Podobnie każde dwie proste pionowe $x = d_1$ i $x = d_2$ są do siebie **równoległe** (pokrywają się dla $d_1 = d_2$, a nie przecinają się dla $d_1 \neq d_2$). Ten szczególny przypadek zawsze sprawdzamy osobno.

```callout
kind: definicja
title: Warunki równoległości i prostopadłości prostych
text: 'Dla dwóch prostych niepionowych $k\colon y = a_1 x + b_1$ oraz $l\colon y = a_2 x + b_2$: proste są **równoległe** ($k \parallel l$) wtedy i tylko wtedy, gdy $a_1 = a_2$; proste są **prostopadłe** ($k \perp l$) wtedy i tylko wtedy, gdy $a_1 \cdot a_2 = -1$ (równoważnie: $a_2 = -\frac{1}{a_1}$ dla $a_1 \neq 0$). Dodatkowo: każde dwie proste pionowe $x = d_1$ i $x = d_2$ są równoległe, a każda prosta pozioma $y = c$ jest prostopadła do każdej prostej pionowej $x = d$.'
```

```callout
kind: wskazowka
title: Błyskawiczna zasada „odwróć ułamek i zmień znak”
text: 'Aby szybko znaleźć $a_2$ prostopadłej prostej, zapisz $a_1$ jako ułamek zwykły, **odwróć go do góry nogami i zmień znak na przeciwny**: z $\frac{2}{3}$ robi się $-\frac{3}{2}$; z $-4$ (czyli $-\frac{4}{1}$) robi się $+\frac{1}{4}$; z $\frac{1}{5}$ robi się $-5$; z $1$ robi się $-1$.'
```

## Cztery klasyczne konstrukcje w układzie współrzędnych

Znając warunki $a_1 = a_2$ oraz $a_1 \cdot a_2 = -1$, rozwiążesz rachunkiem cztery podstawowe zadania geometryczne. Dwa z nich używają ważnych pojęć: **symetralna odcinka** to jedyna prosta prostopadła do odcinka i przechodząca dokładnie przez jego środek (nie jest to dowolna prosta przez środek). **Wysokość trójkąta** to odcinek poprowadzony z wierzchołka prostopadle do przeciwległego boku (lub jego przedłużenia).

```steps
title: Cztery najczęstsze zadania z prostymi równoległymi i prostopadłymi
steps:
  - icon: 🛤️
    title: '1. Prosta równoległa do k przez punkt P'
    text: 'Przepisujesz ten sam współczynnik $a_l = a_k$, wstawiasz współrzędne punktu $P = (x_P, y_P)$ do równania $y = a_l x + b$ i wyliczasz nowy wyraz wolny $b$ (a dla prostej pionowej $k$ od razu piszesz $x = x_P$).'
  - icon: 📐
    title: '2. Prosta prostopadła do k przez punkt P'
    text: 'Jeśli $k$ jest pozioma, od razu piszesz $x = x_P$; jeśli pionowa, piszesz $y = y_P$. Dla pozostałych prostych wyznaczasz $a_m = -\frac{1}{a_k}$ (odwracasz i zmieniasz znak), a potem podstawiasz współrzędne $P$ do $y = a_m x + b$, żeby wyliczyć $b$.'
  - icon: ✂️
    title: '3. Symetralna odcinka AB'
    text: 'Symetralna to prosta **prostopadła** do odcinka $AB$ przechodząca przez jego **środek $S$**! Najpierw liczysz środek $S$ i nachylenie $a_{AB}$, potem bierzesz $a_s = -\frac{1}{a_{AB}}$ i prowadzisz prostą przez punkt $S$ (a jeśli odcinek $AB$ jest poziomy lub pionowy, symetralna to od razu $x = x_S$ albo $y = y_S$).'
  - icon: ⛰️
    title: '4. Prosta zawierająca wysokość trójkąta ABC z wierzchołka C'
    text: 'Wysokość opuszczona z $C$ na bok $AB$ jest **prostopadła do boku $AB$** i przechodzi przez **wierzchołek $C$**! Liczysz $a_{AB}$, bierzesz $a_h = -\frac{1}{a_{AB}}$ i prowadzisz prostą przez punkt $C$ (gdy bok $AB$ jest poziomy lub pionowy, wysokość to odpowiednio $x = x_C$ albo $y = y_C$).'
done: Zauważ, jak pięknie wszystkie cztery sprowadzają się do tej samej idei!
```

## Przykłady rozwiązane krok po kroku

Zacznijmy od pary prostych przechodzących przez punkt $P = (2, 1)$: jednej równoległej i jednej prostopadłej do prostej $k\colon y = -\frac{2}{3}x + 4$. W scenie poniżej prosta $k$ jest zapisana w równoważnej postaci bez ułamków ($2x + 3y = 12$ po pomnożeniu przez $3$). Sprawdź na wykresie oba położenia, a potem prześledź rachunek.

```scene
model: matematyka/dwie-proste
title: Równoległa i prostopadła przez P = (2, 1)
caption: 'Prosta I to k: y = −2/3·x + 4 (czyli 2x + 3y = 12). Prostą II zmieniasz suwakami w zapisie a·x + b·y = c.'
height: 480
params: { tryb: uklad, a1: 2, b1: 3, c1: 12 }
controls:
  - { id: a2, label: 'II: współczynnik przy x', type: slider, min: -6, max: 6, step: 1, value: 2 }
  - { id: b2, label: 'II: współczynnik przy y', type: slider, min: -6, max: 6, step: 1, value: 3 }
  - { id: c2, label: 'II: prawa strona', type: slider, min: -12, max: 12, step: 1, value: 7 }
steps:
  - title: Równoległa – to samo nachylenie
    text: 'Prosta $l\colon y = -\frac{2}{3}x + \frac{7}{3}$, czyli $2x + 3y = 7$, ma ten sam współczynnik kierunkowy co $k$ i przechodzi przez $P = (2, 1)$. Proste nie mają punktu wspólnego.'
    focus: rachunek
    state: { a2: 2, b2: 3, c2: 7 }
  - title: Prostopadła – odwrócony ułamek ze zmienionym znakiem
    text: 'Prosta $m\colon y = \frac{3}{2}x - 2$, czyli $3x - 2y = 4$, przechodzi przez $P$ i ma $a = \frac{3}{2}$. Iloczyn $-\frac{2}{3} \cdot \frac{3}{2} = -1$, więc $m$ przecina $k$ pod kątem prostym.'
    state: { a2: 3, b2: -2, c2: 4 }
  - title: Twoja kolej
    text: 'Ustaw suwakami prostą równoległą do $k$ przechodzącą przez $(0, 0)$. Jaka musi być prawa strona $c$?'
    state: { a2: 2, b2: 3, c2: 3 }
parts:
  - id: prosta-1
    name: Prosta k
    text: '$y = -\frac{2}{3}x + 4$, czyli $2x + 3y = 12$.'
  - id: prosta-2
    name: Prosta II
    text: 'Zmieniasz ją suwakami. Proste równoległe mają w tym zapisie proporcjonalne współczynniki przy $x$ i $y$.'
  - id: punkt-wspolny
    name: Punkt wspólny
    text: 'Gdy proste się przecinają – jedno rozwiązanie układu.'
  - id: rachunek
    name: Rachunek
    text: 'Rodzaj układu: jeden punkt wspólny, sprzeczny (proste równoległe) albo nieoznaczony.'
```

```derivation
title: 'Przykład 1: Prosta równoległa i prostopadła przez dany punkt'
intro: 'Dana jest prosta $k\colon y = -\frac{2}{3}x + 4$ oraz punkt $P = (2, 1)$. Wyznacz równanie prostej $l$ równoległej do $k$ oraz prostej $m$ prostopadłej do $k$, przechodzących przez punkt $P$.'
idea: 'Każda z szukanych prostych ma postać $y = ax + b$. Nachylenie $a$ bierzemy z warunku (równoległe – ten sam współczynnik kierunkowy, prostopadłe – $a_1 \cdot a_2 = -1$), a wyraz wolny $b$ z tego, że współrzędne punktu $P$ muszą spełniać równanie prostej.'
parts:
  - label: 'a) Prosta $l$ równoległa do $k$'
    task: 'l\colon y = -\frac{2}{3}x + b_l'
    idea: 'Proste równoległe mają to samo nachylenie – $y$ zmienia się na nich w tym samym tempie – więc $a_l = -\frac{2}{3}$. Szukamy tylko $b_l$.'
    steps:
      - text: 'Punkt $P = (2, 1)$ leży na prostej $l$, więc $x = 2$ i $y = 1$ spełniają jej równanie:'
        eq: '1 = -\frac{2}{3} \cdot 2 + b_l'
        op: 'Mnożymy: $\frac{2}{3} \cdot 2 = \frac{4}{3}$'
      - eq: '1 = -\frac{4}{3} + b_l'
        op: 'Dodajemy $\frac{4}{3}$ do obu stron'
        why: 'Po prawej $-\frac{4}{3} + \frac{4}{3} = 0$ i zostaje samo $b_l$. Po lewej dodajemy to samo, więc równość się zachowuje.'
      - eq: 'b_l = 1 + \frac{4}{3} = \frac{7}{3}'
    final: 'l\colon y = -\frac{2}{3}x + \frac{7}{3}'
  - label: 'b) Prosta $m$ prostopadła do $k$'
    task: 'm\colon y = a_m x + b_m'
    idea: 'Z warunku $a_k \cdot a_m = -1$ nachylenie prostej prostopadłej to przeciwna odwrotność: odwracamy ułamek $-\frac{2}{3}$ i zmieniamy znak. Potem – jak w a) – wyznaczamy $b_m$ z punktu $P$.'
    steps:
      - eq: 'a_m = -\frac{1}{a_k} = -\frac{1}{-\frac{2}{3}} = \frac{3}{2}'
        op: 'Wstawiamy $P = (2, 1)$ do $y = \frac{3}{2}x + b_m$'
        why: 'Odwrotność $-\frac{2}{3}$ to $-\frac{3}{2}$, a minus przed nią zmienia znak na plus. Sprawdzenie: $-\frac{2}{3} \cdot \frac{3}{2} = -1$.'
      - eq: '1 = \frac{3}{2} \cdot 2 + b_m'
        op: 'Skracamy dwójki: $\frac{3}{2} \cdot 2 = 3$'
      - eq: '1 = 3 + b_m'
        op: 'Odejmujemy $3$ od obu stron'
      - eq: 'b_m = -2'
    final: 'm\colon y = \frac{3}{2}x - 2'
result: 'Prosta równoległa ma równanie **$l\colon y = -\frac{2}{3}x + \frac{7}{3}$**, a prosta prostopadła **$m\colon y = \frac{3}{2}x - 2$**.'
```

```derivation
title: 'Przykład 2: Symetralna odcinka AB i kontrola geometryczna'
intro: 'Wyznacz równanie symetralnej odcinka o końcach $A = (-1, 2)$ oraz $B = (5, 4)$.'
idea: 'Symetralna odcinka to prosta prostopadła do niego i przechodząca przez jego środek – dlatego każdy jej punkt jest jednakowo oddalony od $A$ i $B$. Plan: środek $S$, nachylenie $AB$, nachylenie symetralnej z warunku $a_1 \cdot a_2 = -1$, wyraz wolny z punktu $S$, na koniec kontrola odległości.'
steps:
  - text: 'Środek odcinka: jego współrzędne to średnie współrzędnych końców – połowa drogi w poziomie i w pionie.'
    eq: 'S = \left(\frac{-1 + 5}{2},\ \frac{2 + 4}{2}\right) = (2, 3)'
    op: 'Liczymy nachylenie odcinka $AB$'
    why: 'Symetralna ma być prostopadła do $AB$, więc najpierw potrzebujemy nachylenia $AB$: o ile rośnie $y$, gdy $x$ rośnie o $1$, czyli $\frac{\Delta y}{\Delta x}$.'
  - eq: 'a_{AB} = \frac{4 - 2}{5 - (-1)} = \frac{2}{6} = \frac{1}{3}'
    op: 'Nachylenie symetralnej – przeciwna odwrotność'
    why: 'Z warunku $a_{AB} \cdot a_s = -1$ mamy $a_s = -\frac{1}{a_{AB}}$: odwracamy $\frac{1}{3}$ (wychodzi $3$) i zmieniamy znak.'
  - eq: 'a_s = -3'
    note: 'Sprawdzenie: $\frac{1}{3} \cdot (-3) = -1$.'
    op: 'Wstawiamy $S = (2, 3)$ do $y = -3x + b$'
    why: 'Symetralna przechodzi przez środek odcinka, więc współrzędne $S$ spełniają jej równanie – stąd wyliczymy $b$.'
  - eq: '3 = -3 \cdot 2 + b'
    op: 'Mnożymy: $-3 \cdot 2 = -6$'
  - eq: '3 = -6 + b'
    op: 'Dodajemy $6$ do obu stron'
  - eq: 'b = 9'
    op: 'Kontrola na punkcie $D = (0, 9)$ symetralnej'
    why: 'Każdy punkt symetralnej jest jednakowo oddalony od $A$ i $B$. Punkt $D = (0, 9)$ – przecięcie z osią $OY$ – łatwo sprawdzić: jeśli $\lvert DA \rvert = \lvert DB \rvert$, rachunek jest dobry.'
  - label: 'Sprawdzenie'
    eq: '\lvert DA \rvert = \sqrt{(0 - (-1))^2 + (9 - 2)^2} = \sqrt{1 + 49} = \sqrt{50}'
    op: 'Druga odległość'
  - eq: '\lvert DB \rvert = \sqrt{(0 - 5)^2 + (9 - 4)^2} = \sqrt{25 + 25} = \sqrt{50}'
    note: 'Odległości są równe – symetralna wyznaczona poprawnie.'
final: 'y = -3x + 9'
result: 'Symetralna odcinka $AB$ ma równanie **$y = -3x + 9$**.'
```

```derivation
title: 'Przykład 3: Czy trójkąt ma kąt prosty?'
intro: 'Dane są punkty $A = (0, 1)$, $B = (4, 3)$ oraz $C = (2, 7)$. Sprawdź bez liczenia długości boków, czy w trójkącie $ABC$ przy wierzchołku $B$ znajduje się kąt prosty.'
idea: 'Kąt przy $B$ tworzą boki $AB$ i $BC$. Są one prostopadłe wtedy i tylko wtedy, gdy iloczyn ich współczynników kierunkowych wynosi $-1$ – wystarczy policzyć dwa nachylenia $\frac{\Delta y}{\Delta x}$ i je pomnożyć.'
steps:
  - eq: 'a_{AB} = \frac{3 - 1}{4 - 0} = \frac{2}{4} = \frac{1}{2}'
    op: 'Teraz drugi bok wychodzący z $B$'
    why: 'Z $B = (4, 3)$ do $C = (2, 7)$: $x$ maleje o $2$, a $y$ rośnie o $4$. Gdy jedno rośnie, a drugie maleje, nachylenie wychodzi ujemne.'
  - eq: 'a_{BC} = \frac{7 - 3}{2 - 4} = \frac{4}{-2} = -2'
    op: 'Mnożymy oba współczynniki'
  - eq: 'a_{AB} \cdot a_{BC} = \frac{1}{2} \cdot (-2)'
final: 'a_{AB} \cdot a_{BC} = -1'
result: 'Ponieważ iloczyn współczynników kierunkowych wynosi $-1$, boki $AB$ i $BC$ są prostopadłe – **trójkąt $ABC$ jest prostokątny z kątem prostym przy wierzchołku $B$**!'
```

## Ćwiczenia do samodzielnego rozwiązania

```match
title: Połącz prostą ze współczynnikiem kierunkowym lub postacią prostej do niej prostopadłej
pairs:
  - { left: '$y = \frac{3}{4}x - 1$', right: '$a_{\perp} = -\frac{4}{3}$' }
  - { left: '$y = -5x + 2$', right: '$a_{\perp} = \frac{1}{5}$' }
  - { left: '$y = x + 7$', right: '$a_{\perp} = -1$' }
  - { left: '$y = -\frac{1}{2}x + 3$', right: '$a_{\perp} = 2$' }
  - { left: '$y = 6$ (prosta pozioma)', right: 'dowolna prosta pionowa $x = d$' }
```

```reveal
title: 'Zadanie 1: Parametr a równoległość i prostopadłość'
prompt: 'Dane są proste $k\colon y = (2m - 1)x + 3$ oraz $l\colon y = -\frac{1}{3}x + 5$. Wyznacz wartość parametru $m$, dla której proste $k$ i $l$ są: a) równoległe, b) prostopadłe.'
hint: 'Odczytaj współczynniki kierunkowe: $a_k = 2m - 1$ oraz $a_l = -\frac{1}{3}$. W podpunkcie a) przyrównaj $a_k = a_l$, a w podpunkcie b) rozwiąż równanie $a_k \cdot a_l = -1$.'
idea: 'Współczynnik kierunkowy to liczba przy $x$: $a_k = 2m - 1$, $a_l = -\frac{1}{3}$. Każdy warunek daje równanie liniowe z niewiadomą $m$.'
parts:
  - label: 'a) Proste równoległe'
    task: '2m - 1 = -\frac{1}{3}'
    idea: 'Proste równoległe mają ten sam współczynnik kierunkowy: $a_k = a_l$.'
    steps:
      - eq: '2m - 1 = -\frac{1}{3}'
        op: 'Dodajemy $1$ do obu stron'
        why: 'Dodanie $1$ znosi $-1$ po lewej i zostaje samo $2m$; dodając po obu stronach, zachowujemy równość.'
      - eq: '2m = 1 - \frac{1}{3} = \frac{2}{3}'
        op: 'Dzielimy obie strony przez $2$'
    final: 'm = \frac{1}{3}'
  - label: 'b) Proste prostopadłe'
    task: '(2m - 1) \cdot \left(-\frac{1}{3}\right) = -1'
    idea: 'Proste niepionowe są prostopadłe wtedy i tylko wtedy, gdy iloczyn ich współczynników kierunkowych wynosi $-1$: $a_k \cdot a_l = -1$.'
    steps:
      - eq: '(2m - 1) \cdot \left(-\frac{1}{3}\right) = -1'
        op: 'Mnożymy obie strony przez $-3$'
        why: 'Po lewej $\left(-\frac{1}{3}\right) \cdot (-3) = 1$, więc zostaje samo $2m - 1$; po prawej $(-1) \cdot (-3) = 3$. Jedno mnożenie usuwa ułamek i oba minusy.'
      - eq: '2m - 1 = 3'
        op: 'Dodajemy $1$ do obu stron'
      - eq: '2m = 4'
        op: 'Dzielimy obie strony przez $2$'
    final: 'm = 2'
result: 'Proste $k$ i $l$ są równoległe dla **$m = \frac{1}{3}$**, a prostopadłe dla **$m = 2$**. Sprawdzenie dla $m = 2$: $a_k = 2 \cdot 2 - 1 = 3$, a $3 \cdot \left(-\frac{1}{3}\right) = -1$.'
```

```reveal
title: 'Zadanie 2: Prosta zawierająca wysokość trójkąta'
prompt: 'Wierzchołkami trójkąta są punkty $A = (-2, 1)$, $B = (4, -1)$ oraz $C = (2, 5)$. Wyznacz równanie prostej zawierającej wysokość tego trójkąta opuszczoną z wierzchołka $C$ na bok $AB$.'
hint: 'Wysokość z wierzchołka $C$ jest prostopadła do prostej $AB$ i przechodzi przez punkt $C$. Najpierw policz $a_{AB}$, potem wyznacz $a_h = -\frac{1}{a_{AB}}$, a na końcu podstaw współrzędne punktu $C$.'
idea: 'Wysokość z wierzchołka $C$ jest prostopadła do boku $AB$ i przechodzi przez $C$. Nachylenie bierzemy więc z warunku $a_{AB} \cdot a_h = -1$, a wyraz wolny – z punktu $C$.'
steps:
  - eq: 'a_{AB} = \frac{-1 - 1}{4 - (-2)} = \frac{-2}{6} = -\frac{1}{3}'
    op: 'Nachylenie wysokości – przeciwna odwrotność'
    why: 'Z $a_{AB} \cdot a_h = -1$ wynika $a_h = -\frac{1}{a_{AB}}$: odwrotność $-\frac{1}{3}$ to $-3$, a minus przed nią zmienia znak.'
  - eq: 'a_h = 3'
    note: 'Sprawdzenie: $-\frac{1}{3} \cdot 3 = -1$. Równanie ma więc postać $y = 3x + b$.'
    op: 'Wstawiamy $C = (2, 5)$ do $y = 3x + b$'
    why: 'Wysokość wychodzi z wierzchołka $C$, więc jego współrzędne spełniają równanie tej prostej.'
  - eq: '5 = 3 \cdot 2 + b'
    op: 'Mnożymy: $3 \cdot 2 = 6$'
  - eq: '5 = 6 + b'
    op: 'Odejmujemy $6$ od obu stron'
  - eq: 'b = 5 - 6 = -1'
final: 'y = 3x - 1'
result: 'Równanie prostej zawierającej wysokość opuszczoną z wierzchołka $C$ to **$y = 3x - 1$**.'
```

```reveal
title: 'Zadanie 3: Symetralna i punkt równoodległy na osi OX'
prompt: 'Wyznacz równanie symetralnej odcinka o końcach $A = (1, -3)$ i $B = (5, 5)$, a następnie znajdź współrzędne punktu $P$ leżącego na osi $OX$, który jest jednakowo oddalony od punktów $A$ i $B$.'
hint: 'Punkt jednakowo oddalony od $A$ i $B$ musi leżeć na symetralnej odcinka $AB$! Gdy wyznaczysz równanie symetralnej, wystarczy znaleźć jej punkt przecięcia z osią $OX$ (wstawiając $y = 0$).'
parts:
  - label: 'a) Symetralna odcinka $AB$'
    task: 'y = a_s x + b'
    idea: 'Symetralna jest prostopadła do $AB$ i przechodzi przez jego środek $S$. Nachylenie to przeciwna odwrotność $a_{AB}$ (warunek $a_{AB} \cdot a_s = -1$), wyraz wolny – z punktu $S$.'
    steps:
      - text: 'Środek odcinka – średnie współrzędnych końców:'
        eq: 'S = \left(\frac{1 + 5}{2},\ \frac{-3 + 5}{2}\right) = (3, 1)'
        op: 'Liczymy nachylenie odcinka $AB$'
      - eq: 'a_{AB} = \frac{5 - (-3)}{5 - 1} = \frac{8}{4} = 2'
        op: 'Nachylenie symetralnej – przeciwna odwrotność'
        why: 'Odwrotność $2$ to $\frac{1}{2}$, a znak zmieniamy, bo iloczyn ma wyjść ujemny: $2 \cdot \left(-\frac{1}{2}\right) = -1$.'
      - eq: 'a_s = -\frac{1}{2}'
        op: 'Wstawiamy $S = (3, 1)$ do $y = -\frac{1}{2}x + b$'
        why: 'Symetralna przechodzi przez środek odcinka, więc współrzędne $S$ spełniają jej równanie – stąd wyliczymy $b$.'
      - eq: '1 = -\frac{1}{2} \cdot 3 + b'
        op: 'Mnożymy: $\frac{1}{2} \cdot 3 = \frac{3}{2}$'
      - eq: '1 = -\frac{3}{2} + b'
        op: 'Dodajemy $\frac{3}{2}$ do obu stron'
      - eq: 'b = 1 + \frac{3}{2} = \frac{5}{2}'
    final: 'y = -\frac{1}{2}x + \frac{5}{2}'
  - label: 'b) Punkt $P$ na osi $OX$'
    task: '0 = -\frac{1}{2}x + \frac{5}{2}'
    idea: 'Punkt jednakowo oddalony od $A$ i $B$ leży na symetralnej, a każdy punkt osi $OX$ ma drugą współrzędną $0$. Wstawiamy więc $y = 0$ do równania symetralnej i wyznaczamy $x$.'
    steps:
      - eq: '0 = -\frac{1}{2}x + \frac{5}{2}'
        op: 'Dodajemy $\frac{1}{2}x$ do obu stron'
        why: 'Po prawej $-\frac{1}{2}x$ się zeruje, a niewiadoma pojawia się po lewej już ze znakiem plus.'
      - eq: '\frac{1}{2}x = \frac{5}{2}'
        op: 'Mnożymy obie strony przez $2$'
        why: '$\frac{1}{2}x$ to połowa $x$, więc całe $x$ jest dwa razy większe – po prawej też mnożymy: $2 \cdot \frac{5}{2} = 5$.'
      - eq: 'x = 5'
        note: 'Kontrola odległości dla $P = (5, 0)$: $\lvert PA \rvert = \sqrt{(-4)^2 + (-3)^2} = 5$ oraz $\lvert PB \rvert = \sqrt{0^2 + 5^2} = 5$.'
    final: 'P = (5, 0)'
result: 'Symetralna ma równanie **$y = -\frac{1}{2}x + \frac{5}{2}$**, a szukany punkt na osi $OX$ to **$P = (5, 0)$**.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Dlaczego obrót trójkąta o „krokach” $\Delta x = p$ (w prawo) i $\Delta y = q$ (w górę) o $90^\circ$ w lewo prowadzi do warunku $a_1 \cdot a_2 = -1$?'
    options:
      - text: 'Po obrocie krok poziomy $+p$ staje się pionowym $+p$, a krok pionowy $+q$ staje się poziomym w lewo $-q$, więc nowe nachylenie wynosi $a_2 = \frac{p}{-q} = -\frac{1}{a_1}$.'
        correct: true
      - text: 'Po obrocie o $90^\circ$ oba kroki zmieniają znak na przeciwny: $\Delta x_{\text{nowe}} = -p$ i $\Delta y_{\text{nowe}} = -q$.'
        feedback: 'Zmiana znaków obu kroków to obrót o $180^\circ$ (ta sama prosta, bo minusy w ilorazie $\frac{-q}{-p}$ się skracają). Obrót o $90^\circ$ zamienia miejscami pion z poziomem i odwraca znak jednej ze współrzędnych!'
      - text: 'Ponieważ nachylenie prostej zawsze maleje dokładnie o $1$ przy każdym obrocie o $90^\circ$.'
        feedback: 'Nie odejmujemy $1$ – bierzemy **odwrotność ze znakiem minus**! Na przykład do $a_1 = 2$ prostopadłe jest $a_2 = -\frac{1}{2}$, a nie $2 - 1 = 1$.'
    explanation: |
      Obrót o $90^\circ$ zamienia przyrosty $(\Delta x, \Delta y) = (p, q)$ na $(-q, p)$. Nowy współczynnik kierunkowy wynosi więc:

      $$
      a_2 = \frac{p}{-q} = -\frac{1}{a_1}
      $$

      Po pomnożeniu obu stron przez $a_1$ dostajemy warunek prostopadłości:

      $$
      a_1 \cdot a_2 = -1
      $$
  - question: 'Jakie równanie ma prosta prostopadła do prostej poziomej $y = 5$, przechodząca przez punkt $P = (-2, 3)$?'
    options:
      - text: '$x = -2$'
        correct: true
      - text: '$y = 3$'
        feedback: 'Prosta $y = 3$ jest również pozioma, więc jest **równoległa** do $y = 5$, a nie prostopadła!'
      - text: '$y = -\frac{1}{5}x + 3$'
        feedback: 'W prostej $y = 5$ współczynnik kierunkowy wynosi $a = 0$, a nie $5$ ($5$ to wyraz wolny!). Prosta prostopadła do poziomej jest pionowa i ma postać $x = c$.'
    explanation: 'Prosta $y = 5$ jest pozioma, więc prosta do niej prostopadła musi być pionowa ($x = c$). Ponieważ przechodzi przez $(-2, 3)$, ma równanie $x = -2$.'
  - question: 'Która prosta jest prostopadła do prostej $y = -\frac{1}{4}x + 2$ i przechodzi przez punkt $P = (1, 1)$?'
    options:
      - text: '$y = 4x - 3$'
        correct: true
      - text: '$y = -4x + 5$'
        feedback: 'Iloczyn $\left(-\frac{1}{4}\right) \cdot (-4) = +1$, a do prostopadłości potrzebujesz $-1$! Współczynnik kierunkowy musi być dodatni: $a = 4$.'
      - text: '$y = 4x + 1$'
        feedback: 'Sprawdź punkt $P = (1, 1)$: dla $x = 1$ prosta $y = 4x + 1$ daje $y = 5 \neq 1$. Z równania $1 = 4 \cdot 1 + b$ wychodzi $b = -3$.'
    explanation: |
      Z warunku prostopadłości odwracamy $-\frac{1}{4}$ i zmieniamy znak, otrzymując $a = 4$. Podstawiamy punkt $P = (1, 1)$ do $y = 4x + b$:

      $$
      1 = 4 \cdot 1 + b
      $$

      Stąd:

      $$
      b = -3
      $$

      Szukana prosta ma więc równanie $y = 4x - 3$.
  - question: 'Jak najkrócej i w pełni precyzyjnie opisać symetralną odcinka $AB$ w układzie współrzędnych?'
    options:
      - text: 'Jest to prosta prostopadła do odcinka $AB$, przechodząca przez jego środek $S$.'
        correct: true
      - text: 'Jest to dowolna prosta przechodząca przez środek $S$ odcinka $AB$.'
        feedback: 'Przez środek $S$ przechodzi nieskończenie wiele prostych! Symetralna jest tą jedną jedyną, która dodatkowo jest **prostopadła** do $AB$.'
      - text: 'Jest to prosta równoległa do odcinka $AB$, przechodząca przez początek układu współrzędnych.'
        feedback: 'Symetralna przecina odcinek $AB$ pod kątem prostym dokładnie w jego połowie.'
    explanation: 'Symetralna odcinka $AB$ musi spełniać dwa warunki jednocześnie: być prostopadła do $AB$ oraz przechodzić przez środek $S$ odcinka $AB$.'
```

## Podsumowanie

- Dwie proste niepionowe $y = a_1 x + b_1$ i $y = a_2 x + b_2$ są **równoległe** wtedy i tylko wtedy, gdy **$a_1 = a_2$**.
- Dwie proste niepionowe są **prostopadłe** wtedy i tylko wtedy, gdy **$a_1 \cdot a_2 = -1$** – co wynika wprost z obrotu trójkąta „schodka” $(p, q)$ o $90^\circ$ do $(-q, p)$.
- W szczególnym przypadku prostej poziomej ($y = c$) prostopadła do niej jest każda prosta pionowa ($x = d$), a każde dwie proste pionowe są do siebie równoległe.
- **Symetralna odcinka $AB$** to prosta prostopadła do $AB$ przechodząca przez środek $S$; **wysokość z wierzchołka $C$** to prosta prostopadła do $AB$ przechodząca przez wierzchołek $C$.
- Warunek $a_1 \cdot a_2 = -1$ pozwala błyskawicznie sprawdzać obecność kątów prostych w trójkątach i czworokątach bez obliczania długości ich boków.
