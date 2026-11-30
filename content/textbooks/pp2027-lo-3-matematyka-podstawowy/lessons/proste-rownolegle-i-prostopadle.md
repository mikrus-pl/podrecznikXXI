---
title: "Proste równoległe i prostopadłe: dlaczego iloczyn współczynników kierunkowych daje −1?"
requirements: ["IV.9"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz warunek równoległości prostych i przeprowadzisz geometryczny dowód warunku prostopadłości a₁ · a₂ = −1 przez obrót trójkąta o 90°,
  - rozpoznasz szczególny przypadek równoległości i prostopadłości prostych poziomych y = c oraz pionowych x = d,
  - wyznaczysz równanie prostej równoległej albo prostopadłej do danej prostej i przechodzącej przez wskazany punkt,
  - zastosujesz warunki prostopadłości do wyznaczania symetralnej odcinka, wysokości trójkąta oraz sprawdzania kątów prostych w figurach.
keywords: [proste równoległe, proste prostopadłe, współczynnik kierunkowy, obrót o 90 stopni, symetralna odcinka, wysokość trójkąta, geometria analityczna]
---

## Równoległość widać od razu – ale skąd w prostopadłości bierze się tajemnicze −1?

Gdy patrzysz na dwie proste niepionowe $k\colon y = a_1 x + b_1$ oraz $l\colon y = a_2 x + b_2$, warunek ich **równoległości** jest zupełnie intuicyjny: dwie proste biegną równolegle (jak szyny kolejowe), kiedy wspinają się albo opadają w **dokładnie takim samym tempie**, czyli gdy ich współczynniki kierunkowe są równe:

$$
k \parallel l \iff a_1 = a_2
$$

(Jeżeli dodatkowo $b_1 = b_2$, proste pokrywają się; jeżeli $b_1 \neq b_2$, są równoległe i nie mają punktów wspólnych).

Ale potem pojawia się warunek **prostopadłości** prostych:

$$
k \perp l \iff a_1 \cdot a_2 = -1
$$

I tu niemal każdemu nasuwa się naturalne pytanie: **dlaczego iloczyn? dlaczego odwrotność? i skąd ten znak minus?!** Zamiast wykuwać ten wzór na ślepo, zobacz jeden z najbardziej eleganckich dowodów w całej szkolnej matematyce – wystarczy obrócić jeden trójkąt o ćwierć obrotu!

## Obrót trójkąta o 90° i pełny dowód warunku a₁ · a₂ = −1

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

Rozważmy dwie proste pochyłe (niepionowe i niepoziome), które przecinają się pod kątem prostym. Przesunięcie równoległe obu prostych tak, aby ich punkt przecięcia znalazł się w początku układu $O = (0, 0)$, nie zmienia ani ich kątów, ani współczynników kierunkowych $a_1, a_2$ (zmieniają się tylko wyrazy wolne $b_1, b_2$). Wystarczy więc zbadać dwie proste przechodzące przez $(0, 0)$!

Niech pierwsza prosta $k$ wznosi się w górę ($a_1 > 0$), a jej „schodek” ma szerokość **$p$ kroków w prawo** ($\Delta x = p > 0$) i wysokość **$q$ kroków w górę** ($\Delta y = q > 0$), np. $p = 3$ i $q = 2$. Współczynnik kierunkowy prostej $k$ wynosi:

$$
a_1 = \frac{\Delta y}{\Delta x} = \frac{q}{p} \qquad \left(\text{w przykładzie: } a_1 = \frac{2}{3}\right)
$$

Teraz przyklej ten trójkąt prostokątny do prostej $k$ i **obróć go wokół początku układu $O = (0, 0)$ dokładnie o $90^\circ$ w lewo** (przeciwnie do ruchu wskazówek zegara)!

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

Zobacz, co stało się z każdym z boków trójkąta po obrocie o dokładnie $90^\circ$ w lewo:
- Kierunek **„w prawo”** ($+p$ poziomo) obrócił się o ćwierć obrotu i stał się kierunkiem **„w górę”**: nowa zmiana pionowa wynosi $\Delta y' = +p$!
- Kierunek **„w górę”** ($+q$ pionowo) obrócił się o ćwierć obrotu i stał się kierunkiem **„w lewo”**: nowa zmiana pozioma wynosi $\Delta x' = -q$!

Ponieważ obrócona przeciwprostokątna tworzy z prostą $k$ kąt dokładnie $90^\circ$ (a przez punkt $O$ przechodzi tylko jedna prosta prostopadła do $k$), jest to właśnie prosta prostopadła $l$, a jej współczynnik kierunkowy wynosi:

$$
a_2 = \frac{\Delta y'}{\Delta x'} = \frac{p}{-q} = -\frac{p}{q} = -\frac{1}{a_1}
$$

W naszym przykładzie z $p = 3$ i $q = 2$ dostajemy od razu $a_2 = -\frac{3}{2}$! Stąd natychmiast $a_1 \cdot a_2 = \frac{q}{p} \cdot \left(-\frac{p}{q}\right) = -1$.

**A jak udowodnić tę zależność w obie strony ($\iff$) – dla dowolnych prostych niepionowych?** Z pomocą przychodzi twierdzenie Pitagorasa oraz twierdzenie odwrotne do niego! Przesuńmy proste równolegle do początku układu: $y = a_1 x$ oraz $y = a_2 x$, i wybierzmy na nich punkty dla $x = 1$: $A = (1, a_1)$ i $B = (1, a_2)$. Trójkąt $AOB$ ma kąt prosty przy wierzchołku $O$ wtedy i tylko wtedy, gdy zachodzi równość Pitagorasa $\lvert OA \rvert^2 + \lvert OB \rvert^2 = \lvert AB \rvert^2$:

$$
(1^2 + a_1^2) + (1^2 + a_2^2) = (1 - 1)^2 + (a_1 - a_2)^2
$$

Rozpisując prawą stronę $(a_1 - a_2)^2 = a_1^2 - 2a_1 a_2 + a_2^2$ i redukując $a_1^2 + a_2^2$ po obu stronach, dostajemy równoważnie:

$$
2 = -2a_1 a_2 \iff a_1 \cdot a_2 = -1
$$

Oto kompletny dowód **w obie strony**: jeśli proste niepionowe są prostopadłe, musi zachodzić $a_1 \cdot a_2 = -1$, i na odwrót – gdy $a_1 \cdot a_2 = -1$, kąt między nimi ma dokładnie $90^\circ$!

Spójrz, jak od razu nabiera to sensu na chłopski rozum:
1. **Dlaczego znak minus?** Bo jeśli jedna prosta pnie się w górę ($a_1 > 0$), to prosta do niej prostopadła musi opadać w dół ($a_2 < 0$) – nie da się przeciąć pod kątem prostym dwóch rosnących prostych!
2. **Dlaczego odwrotność?** Bo jeśli pierwsza prosta jest bardzo stroma (np. $a_1 = 4$: $1$ w prawo, $4$ w górę), to po obrocie o $90^\circ$ zamieniają się role poziom–pion i prostopadła musi być bardzo łagodna ($a_2 = -\frac{1}{4}$: $4$ w prawo, $1$ w dół)!

## A co z prostą poziomą i pionową?

Spróbuj zastosować warunek $a_1 \cdot a_2 = -1$ do prostej poziomej $y = 4$ (gdzie $a_1 = 0$): dostaniesz $0 \cdot a_2 = -1$, co nie ma żadnego rozwiązania! Czy to znaczy, że prosta pozioma nie ma prostej prostopadłej? Ależ oczywiście, że ma – to każda **prosta pionowa** $x = d$! Podobnie dwie proste pionowe $x = d_1$ i $x = d_2$ są do siebie **równoległe** (pokrywają się dla $d_1 = d_2$, a są rozłączne dla $d_1 \neq d_2$). Ponieważ proste pionowe nie mają współczynnika kierunkowego, ten szczególny przypadek zawsze traktujemy osobno.

```callout
kind: definicja
title: Warunki równoległości i prostopadłości prostych
text: 'Dla dwóch prostych niepionowych $k\colon y = a_1 x + b_1$ oraz $l\colon y = a_2 x + b_2$: proste są **równoległe** ($k \parallel l$) wtedy i tylko wtedy, gdy $a_1 = a_2$; proste są **prostopadłe** ($k \perp l$) wtedy i tylko wtedy, gdy $a_1 \cdot a_2 = -1$ (równoważnie: $a_2 = -\frac{1}{a_1}$ dla $a_1 \neq 0$). Dodatkowo: każde dwie proste pionowe $x = d_1$ i $x = d_2$ są równoległe, a każda prosta pozioma $y = c$ jest prostopadła do każdej prostej pionowej $x = d$.'
```

```callout
kind: wskazowka
title: Błyskawiczna zasada „odwróć ułamek i zmień znak”
text: 'Aby szybko znaleźć $a_2$ prostopadłej prostej, zapisz $a_1$ jako ułamek zwykły, **odwróć go do góry nogami i zmień znak na przeciwny**: z $\frac{2}{3}$ robi się $-\frac{3}{2}$; z $-4 = -\frac{4}{1}$ robi się $+\frac{1}{4}$; z $\frac{1}{5}$ robi się $-5$; z $1$ robi się $-1$.'
```

## Cztery klasyczne konstrukcje w układzie współrzędnych

Znając warunki $a_1 = a_2$ oraz $a_1 \cdot a_2 = -1$, potrafisz za pomocą samych rachunków rozwiązać cztery podstawowe zadania geometryczne z płaszczyzny:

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

### Przykład 1: Prosta równoległa i prostopadła przez dany punkt

Dana jest prosta $k\colon y = -\frac{2}{3}x + 4$ oraz punkt $P = (2, 1)$. Wyznacz równanie prostej $l$ równoległej do $k$ oraz prostej $m$ prostopadłej do $k$, przechodzących przez punkt $P$.

- **Prosta równoległa $l$**: ma ten sam współczynnik kierunkowy $a_l = -\frac{2}{3}$, więc $y = -\frac{2}{3}x + b_l$. Podstawiamy $P = (2, 1)$:
  $$
  1 = -\frac{2}{3} \cdot 2 + b_l \implies 1 = -\frac{4}{3} + b_l \implies b_l = 1 + \frac{4}{3} = \frac{7}{3}
  $$
  Stąd **$l\colon y = -\frac{2}{3}x + \frac{7}{3}$**.
- **Prosta prostopadła $m$**: odwracamy $-\frac{2}{3}$ i zmieniamy znak: $a_m = \frac{3}{2}$ (sprawdzenie: $-\frac{2}{3} \cdot \frac{3}{2} = -1$). Równanie ma postać $y = \frac{3}{2}x + b_m$. Podstawiamy $P = (2, 1)$:
  $$
  1 = \frac{3}{2} \cdot 2 + b_m \implies 1 = 3 + b_m \implies b_m = -2
  $$
  Stąd **$m\colon y = \frac{3}{2}x - 2$**.

### Przykład 2: Symetralna odcinka AB

Wyznacz równanie symetralnej odcinka o końcach $A = (-1, 2)$ oraz $B = (5, 4)$.

1. Wyznaczamy środek $S$ odcinka $AB$:
   $$
   S = \left(\frac{-1 + 5}{2},\ \frac{2 + 4}{2}\right) = (2, 3)
   $$
2. Obliczamy współczynnik kierunkowy prostej $AB$:
   $$
   a_{AB} = \frac{4 - 2}{5 - (-1)} = \frac{2}{6} = \frac{1}{3}
   $$
3. Symetralna jest prostopadła do $AB$, więc jej współczynnik kierunkowy wynosi $a_s = -3$ (bo $\frac{1}{3} \cdot (-3) = -1$).
4. Prowadzimy prostą $y = -3x + b$ przez środek $S = (2, 3)$:
   $$
   3 = -3 \cdot 2 + b \implies 3 = -6 + b \implies b = 9
   $$
   Szukana symetralna ma równanie **$y = -3x + 9$**.

Sprawdźmy ciekawą kontrolę geometryczną: każdy punkt leżący na symetralnej musi być jednakowo oddalony od końców $A$ i $B$! Weźmy punkt przecięcia naszej symetralnej z osią $OY$, czyli $D = (0, 9)$:
$\lvert DA \rvert = \sqrt{(0 - (-1))^2 + (9 - 2)^2} = \sqrt{1 + 49} = \sqrt{50}$, oraz $\lvert DB \rvert = \sqrt{(0 - 5)^2 + (9 - 4)^2} = \sqrt{25 + 25} = \sqrt{50}$. Odległości są idealnie równe!

### Przykład 3: Czy trójkąt ma kąt prosty?

Dane są punkty $A = (0, 1)$, $B = (4, 3)$ oraz $C = (2, 7)$. Sprawdź bez liczenia długości boków, czy w trójkącie $ABC$ przy wierzchołku $B$ znajduje się kąt prosty.

1. Obliczamy współczynniki kierunkowe obu boków wychodzących z wierzchołka $B$:
   $$
   a_{AB} = \frac{3 - 1}{4 - 0} = \frac{2}{4} = \frac{1}{2}, \qquad a_{BC} = \frac{7 - 3}{2 - 4} = \frac{4}{-2} = -2
   $$
2. Mnożymy oba współczynniki:
   $$
   a_{AB} \cdot a_{BC} = \frac{1}{2} \cdot (-2) = -1
   $$
   Ponieważ iloczyn wynosi $-1$, boki $AB$ i $BC$ są prostopadłe, więc **trójkąt $ABC$ jest prostokątny z kątem prostym przy wierzchołku $B$**!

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
title: 'Zadanie 1: Parametr zapewniający równoległość i prostopadłość prostych'
prompt: 'Dane są proste $k\colon y = (2m - 1)x + 3$ oraz $l\colon y = -\frac{1}{3}x + 5$. Wyznacz wartość parametru $m$, dla której proste $k$ i $l$ są: a) równoległe, b) prostopadłe.'
hint: 'Odczytaj współczynniki kierunkowe: $a_k = 2m - 1$ oraz $a_l = -\frac{1}{3}$. W podpunkcie a) przyrównaj $a_k = a_l$, a w podpunkcie b) rozwiąż równanie $a_k \cdot a_l = -1$.'
answer: 'a) Warunek równoległości $a_k = a_l$: $2m - 1 = -\frac{1}{3} \implies 2m = 1 - \frac{1}{3} = \frac{2}{3} \implies m = \frac{1}{3}$. b) Warunek prostopadłości $a_k \cdot a_l = -1$: $(2m - 1) \cdot \left(-\frac{1}{3}\right) = -1$. Mnożymy obie strony przez $-3$: $2m - 1 = 3 \implies 2m = 4 \implies m = 2$. (Sprawdzenie dla $m = 2$: $a_k = 3$, a $3 \cdot \left(-\frac{1}{3}\right) = -1$.)'
```

```reveal
title: 'Zadanie 2: Równanie prostej zawierającej wysokość trójkąta'
prompt: 'Wierzchołkami trójkąta są punkty $A = (-2, 1)$, $B = (4, -1)$ oraz $C = (2, 5)$. Wyznacz równanie prostej zawierającej wysokość tego trójkąta opuszczoną z wierzchołka $C$ na bok $AB$.'
hint: 'Wysokość z wierzchołka $C$ jest prostopadła do prostej $AB$ i przechodzi przez punkt $C$. Najpierw policz $a_{AB}$, potem wyznacz $a_h = -\frac{1}{a_{AB}}$, a na końcu podstaw współrzędne punktu $C$.'
answer: 'Obliczamy współczynnik kierunkowy boku $AB$: $a_{AB} = \frac{-1 - 1}{4 - (-2)} = \frac{-2}{6} = -\frac{1}{3}$. Prosta zawierająca wysokość jest prostopadła do $AB$, więc jej współczynnik kierunkowy wynosi $a_h = 3$ (ponieważ $-\frac{1}{3} \cdot 3 = -1$). Wysokość przechodzi przez wierzchołek $C = (2, 5)$, więc wstawiamy jego współrzędne do $y = 3x + b$: $5 = 3 \cdot 2 + b \implies b = -1$. Równanie szukanej prostej to $y = 3x - 1$.'
```

```reveal
title: 'Zadanie 3: Symetralna odcinka i punkt równoodległy na osi OX'
prompt: 'Wyznacz równanie symetralnej odcinka o końcach $A = (1, -3)$ i $B = (5, 5)$, a następnie znajdź współrzędne punktu $P$ leżącego na osi $OX$, który jest jednakowo oddalony od punktów $A$ i $B$.'
hint: 'Punkt jednakowo oddalony od $A$ i $B$ musi leżeć na symetralnej odcinka $AB$! Gdy wyznaczysz równanie symetralnej, wystarczy znaleźć jej punkt przecięcia z osią $OX$ (wstawiając $y = 0$).'
answer: 'Środek odcinka $AB$: $S = \left(\frac{1 + 5}{2},\ \frac{-3 + 5}{2}\right) = (3, 1)$. Nachylenie odcinka $AB$: $a_{AB} = \frac{5 - (-3)}{5 - 1} = \frac{8}{4} = 2$. Współczynnik kierunkowy symetralnej: $a_s = -\frac{1}{2}$. Prowadzimy prostą $y = -\frac{1}{2}x + b$ przez $S = (3, 1)$: $1 = -\frac{1}{2} \cdot 3 + b \implies b = \frac{5}{2}$. Symetralna ma równanie $y = -\frac{1}{2}x + \frac{5}{2}$. Szukany punkt $P$ leży na osi $OX$ ($y = 0$): $0 = -\frac{1}{2}x + \frac{5}{2} \implies \frac{1}{2}x = \frac{5}{2} \implies x = 5$, czyli $P = (5, 0)$. (Kontrola: $\lvert PA \rvert = \sqrt{(-4)^2 + (-3)^2} = 5$ oraz $\lvert PB \rvert = \sqrt{0^2 + 5^2} = 5$!)'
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
        feedback: 'Zmiana znaków obu kroków to obrót o $180^\circ$ (ta sama prosta, bo $\frac{-q}{-p} = \frac{q}{p} = a_1$). Obrót o $90^\circ$ zamienia miejscami pion z poziomem i odwraca znak jednej ze współrzędnych!'
      - text: 'Ponieważ nachylenie prostej zawsze maleje dokładnie o $1$ przy każdym obrocie o $90^\circ$.'
        feedback: 'Nie odejmujemy $1$ – bierzemy **odwrotność ze znakiem minus**! Na przykład do $a_1 = 2$ prostopadłe jest $a_2 = -\frac{1}{2}$, a nie $2 - 1 = 1$.'
    explanation: 'Obrót o $90^\circ$ zamienia przyrosty $(\Delta x, \Delta y) = (p, q)$ na $(-q, p)$, stąd $a_2 = \frac{p}{-q} = -\frac{1}{a_1}$, czyli $a_1 \cdot a_2 = -1$.'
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
    explanation: 'Warunek prostopadłości daje $a = 4$. Z punktu $(1, 1)$ mamy $1 = 4 \cdot 1 + b \implies b = -3$, czyli $y = 4x - 3$.'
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
