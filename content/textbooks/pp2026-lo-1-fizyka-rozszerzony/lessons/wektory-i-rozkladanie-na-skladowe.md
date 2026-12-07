---
title: "Wektory w fizyce: dodawanie, odejmowanie i rozkład na składowe z trygonometrią"
requirements: ["I.5", "II.12"]
minutes: 45
status: recenzja
goals:
  - precyzyjnie rozróżnisz zapis wektora, jego wartości oraz składowych ze znakiem w układzie osi współrzędnych,
  - wykonasz graficznie dodawanie, odejmowanie oraz mnożenie wektora przez liczbę i poprawnie narysujesz wektor zmiany prędkości,
  - rozłożysz dowolny wektor siły lub prędkości na składowe prostokątne za pomocą funkcji trygonometrycznych bez mechanicznego zgadywania sinusa i cosinusa,
  - wyznaczysz wartość i kierunek wypadkowej dowolnego układu sił metodą składowych oraz sprawdzisz warunek równowagi sił.
keywords: [wektor, skalar, dodawanie wektorów, odejmowanie wektorów, zmiana prędkości, rozkład wektora na składowe, trygonometria w fizyce, siła wypadkowa, równowaga sił]
---

## Dwa holowniki w kanale portowym – dlaczego 40 kN plus 40 kN nie daje 80 kN?

Wyobraź sobie ciężki kontenerowiec wprowadzany do wąskiego kanału portowego przez dwa holowniki. Każdy z holowników ciągnie linę siłą dokładnie $40\ \text{kN}$, jednak liny nie biegną prosto wzdłuż osi kanału – jedna odchyla się o $30^\circ$ w lewo, a druga o $30^\circ$ w prawo. Gdybyśmy po prostu dodali liczby $40\ \text{kN} + 40\ \text{kN}$, otrzymalibyśmy $80\ \text{kN}$. Rzeczywista siła ciągnąca statek naprzód jest jednak mniejsza i wynosi około $69{,}3\ \text{kN}$!

Dlaczego zniknęło ponad $10\ \text{kN}$? Ponieważ holowniki częściowo przeciągają statek w przeciwne strony na boki – ich boczne oddziaływania znoszą się nawzajem, a naprzód działa wyłącznie ta część każdej siły, która jest skierowana wzdłuż kanału. Bez sprawnego dodawania, odejmowania i rozkładania wektorów na składowe za pomocą trygonometrii nie ruszymy ani z rzutem poziomym, ani z równią pochyłą, ani ze zderzeniami. W tej lekcji opanujemy ten warsztat od podstaw i bez skrótów myślowych.

```recap
title: Zanim zaczniesz – przypomnij sobie wektory i podstawy trygonometrii
prompt: Otwórz wybraną kartę, jeśli chcesz odświeżyć pojęcie wektora, siły wypadkowej lub definicje funkcji trygonometrycznych.
tabs:
  - label: Skalary i wektory
    text: 'Skalar jest określony samą liczbą i jednostką (np. masa $m$, czas $t$, droga $s$, energia $E$). Wektor wymaga dodatkowo określenia kierunku i zwrotu (np. przemieszczenie $\Delta\vec{r}$, prędkość $\vec{v}$, przyspieszenie $\vec{a}$, siła $\vec{F}$, pęd $\vec{p}$).'
    link: /lekcja/pp2026-lo-2-fizyka-podstawowy/skalary-wektory-i-przedrostki
    linkLabel: 'Wróć do lekcji o skalarach i wektorach'
  - label: Siła jako wektor i wypadkowa
    text: 'Gdy na ciało działa kilka sił, ich łączny skutek zastępuje jedna **siła wypadkowa** równa sumie wektorowej wszystkich sił składowych: $\vec{F}_{\text{wyp}} = \vec{F}_1 + \vec{F}_2 + \dots + \vec{F}_n$.'
    link: /lekcja/pp2026-lo-2-fizyka-podstawowy/sila-jako-wektor-i-wypadkowa
    linkLabel: 'Wróć do lekcji o sile wypadkowej'
  - label: Trygonometria kąta ostrego
    text: 'W trójkącie prostokątnym o kącie ostrym $\alpha$: $\sin\alpha$ to iloraz przyprostokątnej **naprzeciw** $\alpha$ przez przeciwprostokątną, $\cos\alpha$ to iloraz przyprostokątnej **przy** $\alpha$ przez przeciwprostokątną, a $\tan\alpha = \frac{\sin\alpha}{\cos\alpha}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: 'Wróć do sinusa, cosinusa i tangensa (matematyka)'
  - label: Wektory na płaszczyźnie
    text: 'W układzie współrzędnych wektor $\vec{u} = [u_x,\; u_y]$ ma długość $\lvert \vec{u} \rvert = \sqrt{u_x^2 + u_y^2}$, a dodawanie i odejmowanie wektorów sprowadza się do dodawania i odejmowania odpowiednich współrzędnych.'
    link: /lekcja/pp2026-lo-3-matematyka-rozszerzony/wektory-na-plaszczyznie-geometrycznie-i-analitycznie
    linkLabel: 'Wróć do wektorów w matematyce rozszerzonej'
```

## Skalar, wektor, wartość i składowa ze znakiem

Każdy wektor w fizyce ma trzy podstawowe cechy: **kierunek** (prostą, wzdłuż której leży strzałka), **zwrot** (stronę, w którą wskazuje grot) oraz **wartość** (długość strzałki w ustalonej skali, zawsze nieujemną). W dynamice dla wektora siły wskazujemy również czwartą cechę: **punkt przyłożenia** (miejsce, w którym siła działa na ciało).

Na poziomie rozszerzonym absolutnym fundamentem przejrzystości rachunków jest konsekwentne odróżnianie **trzech różnych zapisów**, które wyglądają podobnie, ale oznaczają co innego:

| Zapis | Nazwa | Co oznacza? | Przykład |
| --- | --- | --- | --- |
| $\vec{F},\; \vec{v},\; \vec{p}$ | **wektor** | pełny obiekt: kierunek, zwrot i wartość | $\vec{v} = [6\ \text{m/s},\; 8\ \text{m/s}]$ |
| $F = \lvert \vec{F} \rvert,\; v = \lvert \vec{v} \rvert$ | **wartość (moduł)** | długość wektora – zawsze liczba $\ge 0$ z jednostką | $v = \sqrt{6^2 + 8^2}\ \text{m/s} = 10\ \text{m/s}$ |
| $F_x,\; F_y,\; v_x,\; v_y$ | **składowa ze znakiem** | rzut wektora na wybraną oś – liczba dodatnia, ujemna lub $0$ | $v_x = -10\ \text{m/s}$ (przykład składowej o zwrocie przeciwnym do osi $OX$) |

```callout
kind: uwaga
title: Nie zdejmuj strzałek z równania wektorowego!
text: |
  Zapis wektorowy $\vec{F}_{\text{wyp}} = \vec{F}_1 + \vec{F}_2$ **NIE oznacza**, że wartość siły wypadkowej jest równa sumie wartości $F_1 + F_2$!

  Dla dowolnych dwóch wektorów o wartościach $F_1$ i $F_2$ wartość ich sumy zawsze leży w przedziale:

  $$
  \lvert F_1 - F_2 \rvert \le \lvert \vec{F}_1 + \vec{F}_2 \rvert \le F_1 + F_2
  $$

  Górną granicę ($F_1 + F_2$) osiągamy tylko wtedy, gdy oba wektory mają ten sam kierunek i ten sam zwrot (kąt $0^\circ$), a dolną ($\lvert F_1 - F_2 \rvert$) – gdy mają ten sam kierunek i przeciwne zwroty (kąt $180^\circ$).
```

## Graficzne działania na wektorach: dodawanie, skalowanie i odejmowanie

Zanim przejdziemy do współrzędnych i trygonometrii, opanujmy geometryczny sens trzech podstawowych operacji na wektorach:

1. **Dodawanie wektorów ($\vec{u} + \vec{v}$):**
   - **Reguła trójkąta (wieloboku):** początek drugiego wektora $\vec{v}$ zaczepiamy w grocie pierwszego wektora $\vec{u}$. Suma $\vec{u} + \vec{v}$ to strzałka od początku $\vec{u}$ do grota $\vec{v}$. Metodę wieloboku łatwo rozszerzyć na dowolną liczbę wektorów – dokładamy kolejne strzałki „początek do grota”.
   - **Reguła równoległoboku:** oba wektory $\vec{u}$ i $\vec{v}$ zaczepiamy we wspólnym punkcie $O$ i dorysowujemy dwa równoległe boki. Suma $\vec{u} + \vec{v}$ jest przekątną równoległoboku wychodzącą z punktu $O$. Obie reguły dają identyczny wektor, a dodawanie jest przemienne: $\vec{u} + \vec{v} = \vec{v} + \vec{u}$.

2. **Mnożenie wektora przez liczbę ($k \cdot \vec{v}$):**
   - Kierunek wektora (prosta) pozostaje taki sam, a jego wartość mnoży się przez $\lvert k \rvert$.
   - Jeśli $k > 0$, zwrot pozostaje **ten sam** (np. wektor pędu $\vec{p} = m\vec{v}$ ma zawsze taki sam kierunek i zwrot jak prędkość $\vec{v}$, bo masa $m > 0$).
   - Jeśli $k < 0$, zwrot ulega **odwróceniu na przeciwny** (np. wektor przeciwny $-\vec{v} = (-1)\cdot\vec{v}$ ma tę samą długość i kierunek co $\vec{v}$, ale przeciwny grot).

3. **Odejmowanie wektorów ($\Delta\vec{v} = \vec{v}_2 - \vec{v}_1$):**
   Odejmowanie wektora $\vec{v}_1$ jest z definicji **dodaniem wektora przeciwnego** $-\vec{v}_1$:

$$
\Delta\vec{v} = \vec{v}_2 - \vec{v}_1 = \vec{v}_2 + (-\vec{v}_1)
$$

```callout
kind: zapamietaj
title: Szybka reguła rysowania różnicy wektorów (kluczowa dla przyspieszenia i pędu!)
text: |
  Gdy wektor początkowy $\vec{v}_1$ oraz wektor końcowy $\vec{v}_2$ zaczepisz we **wspólnym początku $O$**, wektor zmiany $\Delta\vec{v} = \vec{v}_2 - \vec{v}_1$ jest strzałką prowadzącą **OD grota wektora początkowego $\vec{v}_1$ DO grota wektora końcowego $\vec{v}_2$**.

  Dlaczego? Bo z reguły trójkąta wynika bezpośrednio równość $\vec{v}_1 + \Delta\vec{v} = \vec{v}_2$, skąd po przeniesieniu $\vec{v}_1$ na prawą stronę otrzymujemy właśnie $\Delta\vec{v} = \vec{v}_2 - \vec{v}_1$. Tę samą konstrukcję wykorzystasz przy wektorze przyspieszenia $\vec{a} = \frac{\Delta\vec{v}}{\Delta t}$ i zmianie pędu $\Delta\vec{p} = \vec{p}_2 - \vec{p}_1$.
```

Przećwicz teraz wszystkie te konstrukcje na interaktywnej scenie – sprawdź regułę trójkąta, równoległoboku oraz odejmowanie wektorów.

```scene
model: matematyka/wektory-dodawanie
title: 'Dodawanie i odejmowanie wektorów'
caption: 'Niebieski wektor u, fioletowy v, wynik w kolorze akcentu. Końce u i v przeciągasz po kratkach (albo ustawiasz suwakami); przyciski zmieniają sposób rysowania.'
height: 470
params: { tryb: suma, xmin: -4, xmax: 8, ymin: -4, ymax: 7 }
controls:
  - id: regula
    label: Sposób
    type: choice
    value: trojkat
    options:
      - { value: trojkat, label: 'reguła trójkąta' }
      - { value: rownoleglobok, label: 'reguła równoległoboku' }
  - { id: ux, label: 'u: pierwsza współrzędna', type: slider, min: -4, max: 6, step: 1, value: 3 }
  - { id: uy, label: 'u: druga współrzędna', type: slider, min: -4, max: 6, step: 1, value: 1 }
  - { id: vx, label: 'v: pierwsza współrzędna', type: slider, min: -4, max: 6, step: 1, value: 1 }
  - { id: vy, label: 'v: druga współrzędna', type: slider, min: -4, max: 6, step: 1, value: 4 }
steps:
  - title: Dwa etapy lotu
    text: 'Dron leci o $\vec{u} = [3, 1]$, a potem o $\vec{v} = [1, 4]$. Doczepiamy $\vec{v}$ do końca $\vec{u}$ – strzałka od początku $\vec{u}$ do końca $\vec{v}$ to $\vec{u} + \vec{v} = [4, 5]$.'
    focus: suma
    state: { tryb: suma, regula: trojkat, ux: 3, uy: 1, vx: 1, vy: 4 }
  - title: Wspólny początek
    text: 'Te same wektory zaczepione w $O$ wyznaczają równoległobok. Jego przekątna z $O$ to znów $[4, 5]$ – obie reguły dają ten sam wynik.'
    focus: rownoleglobok
    state: { tryb: suma, regula: rownoleglobok, ux: 3, uy: 1, vx: 1, vy: 4 }
  - title: Długości się nie dodają
    text: 'Dla $[3, 0] + [0, 4] = [3, 4]$ długość sumy to $5$, a suma długości to $3 + 4 = 7$. Droga na skos jest krótsza niż dookoła.'
    state: { tryb: suma, regula: trojkat, ux: 3, uy: 0, vx: 0, vy: 4 }
  - title: Odejmowanie
    text: 'Samochód z przykładu niżej: przed zakrętem prędkość $\vec{v} = [4, 0]$, po zakręcie $\vec{u} = [0, 4]$ (1 kratka $= 5\ \text{m/s}$). Różnica $\vec{u} - \vec{v} = \vec{u} + (-\vec{v}) = [-4, 4]$: odwracamy $\vec{v}$ i doczepiamy do końca $\vec{u}$. Ta sama strzałka prowadzi od końca $\vec{v}$ do końca $\vec{u}$ (przerywana) – tak rysujemy zmianę prędkości.'
    focus: roznica
    state: { tryb: roznica, regula: trojkat, ux: 0, uy: 4, vx: 4, vy: 0 }
  - title: Twoja kolej
    text: 'Przeciągaj końce $\vec{u}$ i $\vec{v}$. Kiedy $\lvert \vec{u} + \vec{v} \rvert$ równa się $\lvert \vec{u} \rvert + \lvert \vec{v} \rvert$? Sprawdź też, że kolejność dodawania nie zmienia wyniku.'
    state: { tryb: suma, regula: trojkat, ux: 2, uy: 3, vx: 4, vy: -1 }
parts:
  - id: wektor-u
    name: Wektor u
    text: 'Pierwszy etap przemieszczenia; jego koniec przeciągasz.'
  - id: wektor-v
    name: Wektor v
    text: 'Drugi etap: w regule trójkąta doczepiony do końca $\vec{u}$, w regule równoległoboku – zaczepiony w $O$.'
  - id: suma
    name: Suma u + v
    text: 'Dodajemy osobno pierwsze i osobno drugie współrzędne: $[u_x + v_x,\; u_y + v_y]$.'
  - id: rownoleglobok
    name: Równoległobok
    text: 'Boki to $\vec{u}$ i $\vec{v}$, przerywane boki – ich kopie; suma to przekątna z $O$.'
  - id: przeciwny
    name: Wektor przeciwny −v
    text: 'Ta sama długość i kierunek co $\vec{v}$, przeciwny zwrot.'
  - id: roznica
    name: Różnica u − v
    text: 'Od $O$ do końca $\vec{u} + (-\vec{v})$, a także od końca $\vec{v}$ do końca $\vec{u}$.'
```

Zobaczmy na konkretnym przykładzie, jak ważne jest wektorowe odejmowanie prędkości: co się dzieje z wektorem $\Delta\vec{v}$, gdy samochód skręca o kąt prosty bez zmiany wskazania prędkościomierza?

```derivation
title: 'Przykład 1 – Zmiana prędkości samochodu skręcającego o kąt prosty'
intro: 'Dane: samochód jedzie na wschód (dodatni zwrot osi $OX$) ze stałą wartością prędkości $v = 20\ \text{m/s}$, a po pokonaniu zakrętu jedzie na północ (dodatni zwrot osi $OY$) z taką samą wartością prędkości $v = 20\ \text{m/s}$. Szukane: składowe, wartość oraz kierunek wektora zmiany prędkości $\Delta\vec{v} = \vec{v}_2 - \vec{v}_1$.'
idea: 'Prędkość jest wektorem, więc mimo stałej szybkości ($v_1 = v_2 = v$) wektor prędkości ulega zmianie! Zapisujemy oba wektory za pomocą składowych w układzie $OXY$, odejmujemy odpowiadające sobie składowe, a długość wektora $\Delta\vec{v}$ liczymy z twierdzenia Pitagorasa.'
task: '\begin{gathered} \Delta\vec{v} = \vec{v}_2 - \vec{v}_1 \\ \lvert \Delta\vec{v} \rvert = \sqrt{(\Delta v_x)^2 + (\Delta v_y)^2} \end{gathered}'
steps:
  - eq: '\vec{v}_1 = [v,\; 0], \qquad \vec{v}_2 = [0,\; v]'
    op: 'Odejmujemy osobno składowe wzdłuż osi $OX$ i osobno wzdłuż osi $OY$'
    why: 'Oś $OX$ ustawiamy na wschód, a oś $OY$ na północ. Różnica wektorów $\vec{v}_2 - \vec{v}_1$ ma współrzędne $[v_{2x} - v_{1x},\; v_{2y} - v_{1y}]$.'
  - eq: '\Delta\vec{v} = [0 - v,\; v - 0] = [-v,\; v]'
    op: 'Obliczamy wartość wektora $\Delta\vec{v}$ na literach z twierdzenia Pitagorasa'
    why: 'Składowe $-v$ i $+v$ są prostopadłe, więc stanowią przyprostokątne trójkąta prostokątnego (znak minus przy $-v$ mówi, że składowa $\Delta v_x$ wskazuje na zachód – trzeba wyhamować ruch na wschód).'
  - eq: '\lvert \Delta\vec{v} \rvert = \sqrt{(-v)^2 + v^2}'
    op: 'Podnosimy $(-v)^2 = v^2$, dodajemy pod pierwiastkiem i wyłączamy $v > 0$ przed pierwiastek'
    why: 'Kwadrat liczby ujemnej jest dodatni: $(-v)^2 + v^2 = v^2 + v^2 = 2v^2$. Wyciągając pierwiastek z $v^2$, dostajemy dokładny wzór literowy $\lvert \Delta\vec{v} \rvert = v\sqrt{2}$.'
  - eq: '\lvert \Delta\vec{v} \rvert = v\sqrt{2}'
    op: 'Podstawiamy $v = 20\ \text{m/s}$ oraz przybliżenie $\sqrt{2} \approx 1{,}414$'
    why: 'Dopiero po wyprowadzeniu wzoru literowego podstawiamy liczbę z jednostką; jednostka pozostaje $\text{m/s}$.'
  - eq: '\lvert \Delta\vec{v} \rvert = 20\sqrt{2}\ \frac{\text{m}}{\text{s}} \approx 20 \cdot 1{,}414\ \frac{\text{m}}{\text{s}}'
    op: 'Mnożymy i zapisujemy wynik dokładny oraz przybliżenie dziesiętne do $0{,}1\ \text{m/s}$'
    why: 'Iloczyn $20 \cdot 1{,}414 = 28{,}28 \approx 28{,}3\ \text{m/s}$. Gdybyśmy błędnie odjęli same wartości $20 - 20$, wyszłoby $0\ \text{m/s}$, co przeczyłoby temu, że do skrętu potrzebna była siła tarcia opon o asfalt!'
final: '\begin{gathered} \Delta\vec{v} = [-20\ \text{m/s},\; 20\ \text{m/s}] \\ \lvert \Delta\vec{v} \rvert = 20\sqrt{2}\ \frac{\text{m}}{\text{s}} \\ \lvert \Delta\vec{v} \rvert \approx 28{,}3\ \frac{\text{m}}{\text{s}} \end{gathered}'
result: 'Wartość wektora zmiany prędkości wynosi $20\sqrt{2}\ \text{m/s} \approx 28{,}3\ \text{m/s}$, a sam wektor $\Delta\vec{v}$ jest skierowany dokładnie na północny zachód (pod kątem $45^\circ$ do osi $-OX$ i $+OY$, ponieważ $\lvert \Delta v_x \rvert = \lvert \Delta v_y \rvert$).'
```

## Rozkład wektora na składowe prostokątne z trygonometrią

Rysowanie równoległoboków z linijką i kątomierzem jest świetne do zrozumienia zjawiska, ale w obliczeniach dokładnych i przy trzech lub więcej siłach staje się żmudne i niedokładne. Prawdziwą potęgą fizyki jest **rozkładanie wektorów na dwie wzajemnie prostopadłe składowe** w układzie współrzędnych $OXY$.

```recap
title: Narzędzie matematyczne – trygonometria w trójkącie prostokątnym i kąty rozwarte
prompt: Zanim rozłożysz siły na składowe, upewnij się, że bez wahania odróżniasz sinus, cosinus i tangens oraz znasz ich dokładne wartości dla popularnych kątów.
tabs:
  - label: Sinus, cosinus i tangens
    text: 'W trójkącie prostokątnym o przeciwprostokątnej $c$ oraz przyprostokątnych $a$ (naprzeciw kąta $\alpha$) i $b$ (przy kącie $\alpha$): $\sin\alpha = \frac{a}{c} \Rightarrow a = c\sin\alpha$, $\cos\alpha = \frac{b}{c} \Rightarrow b = c\cos\alpha$, $\tan\alpha = \frac{a}{b}$, a ponadto $a^2 + b^2 = c^2$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: 'Wróć do trygonometrii kąta ostrego'
  - label: Kąty rozwarte (90°–180°)
    text: 'Dla kąta rozwartego $\theta \in (90^\circ,\; 180^\circ)$ sinus pozostaje dodatni ($\sin\theta = \sin(180^\circ - \theta) > 0$), natomiast cosinus jest ujemny ($\cos\theta = -\cos(180^\circ - \theta) < 0$). Na przykład $\cos 120^\circ = -\cos 60^\circ = -\frac{1}{2}$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/trygonometria-kata-rozwartego
    linkLabel: 'Wróć do trygonometrii kąta rozwartego'
```

Zobacz najpierw, jak rzuty grota siły na osie dają jej składowe – i jak z tych składowych składa się wypadkową kilku sił.

```scene
model: fizyka/wektor-rozklad-i-wypadkowa
title: 'Składowe siły, wypadkowa i równowaga'
caption: 'Siły są różowe, składowe wzdłuż osi $OX$ zielone, wzdłuż osi $OY$ fioletowe, wypadkowa w kolorze akcentu. Kratka ma ten sam krok w obu kierunkach, więc kąty na rysunku są prawdziwe. Grot siły (w sumie sił – grot $F_2$) można przeciągać.'
height: 500
markers: false
params: { tryb: rozklad, fmax: 55, f1: [30, 0] }
controls:
  - { id: F, label: 'Wartość siły F (w sumie: F₂)', type: slider, min: 5, max: 80, step: 5, value: 50, unit: N }
  - { id: kierunek, label: 'Kierunek siły F (w sumie: F₂)', type: slider, min: 0, max: 355, step: 5, value: 60, unit: '°' }
steps:
  - title: Rzuty na osie
    text: 'Siła $\vec{F}$ o wartości $50\ \text{N}$ tworzy kąt $\alpha = 60^\circ$ z dodatnią półosią $OX$ (to siła $\vec{F}_2$ z przykładu 2). Przerywane rzuty grota na osie wyznaczają składowe: zieloną $F_x$ i fioletową $F_y$.'
    state: { tryb: rozklad, od: ox, F: 50, kierunek: 60 }
  - title: Bok przy kącie – cosinus
    text: 'Kąt $\alpha$ leży przy osi $OX$, więc bok trójkąta wzdłuż tej osi leży **przy kącie** i dostaje cosinus: $F_x = F\cos\alpha = 50 \cdot 0{,}5\ \text{N} = 25\ \text{N}$. Bok pionowy leży **naprzeciw** kąta: $F_y = F\sin\alpha \approx 43{,}3\ \text{N}$.'
    state: { tryb: rozklad, od: ox, F: 50, kierunek: 60 }
  - title: Ten sam wektor, kąt od osi OY
    text: 'Opiszmy tę samą siłę kątem $\beta = 30^\circ$ od osi $OY$. Teraz przy kącie leży bok pionowy, więc $F_y = F\cos\beta \approx 43{,}3\ \text{N}$, a $F_x = F\sin\beta = 25\ \text{N}$. Składowe są te same – zmieniło się tylko to, który bok leży przy kącie.'
    state: { tryb: rozklad, od: oy, F: 50, kierunek: 60 }
  - title: Znak z ćwiartki
    text: 'Siła $\vec{F}_2$ z przykładu 3: $20\ \text{N}$ w II ćwiartce, $60^\circ$ od ujemnej półosi $OX$. Wartości składowych dają funkcje kąta ($10\ \text{N}$ i $17{,}3\ \text{N}$), a znak – rysunek: $F_x = -10\ \text{N}$ (w lewo), $F_y = +17{,}3\ \text{N}$ (w górę).'
    state: { tryb: rozklad, od: ox, F: 20, kierunek: 120, fmax: 22 }
  - title: Wypadkowa metodą składowych
    text: 'Przykład 2: $\vec{F}_1 = 30\ \text{N}$ wzdłuż $OX$ i $\vec{F}_2 = 50\ \text{N}$ pod kątem $60^\circ$. Sumujemy osobno składowe $x$: $30 + 25 = 55\ \text{N}$ i osobno $y$: $0 + 43{,}3 = 43{,}3\ \text{N}$. Wypadkowa: $\sqrt{55^2 + 43{,}3^2}\ \text{N} = 70\ \text{N}$, kąt $\varphi \approx 38{,}2^\circ$.'
    state: { tryb: suma, f1: [30, 0], F: 50, kierunek: 60, fmax: 75 }
  - title: Siła równoważąca
    text: 'Przykład 3: $\vec{F}_1 = 20\ \text{N}$ wzdłuż $OX$ i $\vec{F}_2 = 20\ \text{N}$ pod kątem $120^\circ$. Trzecia siła musi mieć składowe przeciwne do ich sum: $F_{3x} = -10\ \text{N}$, $F_{3y} = -17{,}3\ \text{N}$ – to $20\ \text{N}$ w III ćwiartce. Wtedy suma składowych na obu osiach wynosi zero.'
    state: { tryb: suma, f1: [20, 0], F: 20, kierunek: 120, rownowaga: true, fmax: 22 }
  - title: Twoja kolej
    text: 'Dwie siły po $40\ \text{N}$. Przeciągnij grot $\vec{F}_2$ albo przesuń suwak kierunku. Przy jakim kącie między siłami wypadkowa też ma $40\ \text{N}$? A przy jakim jest największa?'
    state: { tryb: suma, f1: [40, 0], F: 40, kierunek: 0, fmax: 85 }
parts:
  - id: osie
    name: Osie i kratka
    text: 'Układ $OXY$; kratka ma w obu kierunkach ten sam krok (podany przy osi $x$).'
  - id: sila
    name: Siła F
    text: 'Wektor siły zaczepiony w początku układu. Jego grot można przeciągać.'
  - id: skladowa-x
    name: Składowa x
    text: 'Rzut na oś $OX$ ze znakiem: dodatni, gdy zwrot jest zgodny z osią, ujemny – gdy przeciwny.'
  - id: skladowa-y
    name: Składowa y
    text: 'Rzut na oś $OY$ ze znakiem.'
  - id: trojkat
    name: Trójkąt prostokątny
    text: 'Przeciwprostokątna to siła $F$. Bok przy kącie ma długość $F\cos$ kąta, bok naprzeciw kąta – $F\sin$ kąta.'
  - id: kat
    name: Kąt
    text: 'Kąt ostry między siłą a najbliższą półosią, od której go mierzymy.'
  - id: sila-1
    name: Siła F₁
    text: 'Pierwsza siła układu.'
  - id: sila-2
    name: Siła F₂
    text: 'Druga siła; jej grot możesz przeciągać.'
  - id: wypadkowa
    name: Wypadkowa
    text: 'Wektor o składowych równych sumom składowych wszystkich sił: $F_{\text{wyp}} = \sqrt{F_{\text{wyp},x}^2 + F_{\text{wyp},y}^2}$.'
  - id: rownowazaca
    name: Siła równoważąca
    text: 'Siła $\vec{F}_3 = -(\vec{F}_1 + \vec{F}_2)$. Z nią suma składowych na każdej osi wynosi zero.'
  - id: tabela
    name: Tabela składowych
    text: 'Składowe ze znakiem każdej siły i ich sumy wzdłuż osi.'
```

Rozważmy wektor siły $\vec{F}$ o znanej wartości $F = \lvert \vec{F} \rvert$, położony w pierwszej ćwiartce układu $OXY$ i tworzący kąt ostry $\alpha$ z dodatnią półosią $OX$. Gdy z grota wektora $\vec{F}$ opuścimy rzuty prostopadłe na obie osie, powstanie trójkąt prostokątny o przeciwprostokątnej długości $F$ i przyprostokątnych długości $\lvert F_x \rvert$ oraz $\lvert F_y \rvert$:

```text
          ^ OY
          |
     F_y  + - - - - - - - > grot wektora F
          |             / |
          |     F     /   |
          |         /     |  F_y = F * sin(alfa)  (naprzeciw kata alfa)
          |       /       |
          |     /  alfa   |
          |   /           |
          | /             |
          +---------------+---------> OX
          O   F_x = F * cos(alfa)
                (przy kacie alfa)
```

Z definicji funkcji trygonometrycznych w tym trójkącie prostokątnym otrzymujemy bezpośrednio:

$$
\cos\alpha = \frac{F_x}{F} \quad \Longrightarrow \quad F_x = F \cos\alpha
$$

$$
\sin\alpha = \frac{F_y}{F} \quad \Longrightarrow \quad F_y = F \sin\alpha
$$

Sprawdzenie z twierdzenia Pitagorasa i jedynki trygonometrycznej ($\cos^2\alpha + \sin^2\alpha = 1$) potwierdza, że rozkład nic nie „gubi” ani nie „dodaje”:

$$
\sqrt{F_x^2 + F_y^2} = \sqrt{F^2 \cos^2\alpha + F^2 \sin^2\alpha} = F \sqrt{\cos^2\alpha + \sin^2\alpha} = F
$$

```callout
kind: uwaga
title: Najważniejsza zasada rozkładu wektorów – NIE wkuwaj „x = cos, y = sin”!
text: |
  Wzory $F_x = F\cos\alpha$ oraz $F_y = F\sin\alpha$ są poprawne **wyłącznie wtedy**, gdy kąt $\alpha$ jest mierzony od osi $OX$ i wektor leży w pierwszej ćwiartce!

  W fizyce (np. już za kilka lekcji na **równi pochyłej** albo przy wahadle) kąt $\alpha$ często leży przy osi $OY$ zamiast przy osi $OX$. Dlatego zamiast zgadywać na pamięć, zawsze stosuj **dwie niezawodne reguły z trójkąta prostokątnego**:
  1. Przyprostokątna leżąca **PRZY kącie $\alpha$** dostaje **$\cos\alpha$**, a przyprostokątna leżąca **NAPRZECIW kąta $\alpha$** dostaje **$\sin\alpha$**.
  2. **Znak składowej ($+$ lub $-$)** zawsze odczytujesz z rysunku: jeśli składowa ma zwrot zgodny z osią, piszesz znak $+$; jeśli przeciwny do osi, piszesz znak $-$.
```

W zadaniach bez kalkulatora bardzo często pojawiają się kąty szczególne – warto mieć ich dokładne wartości zawsze pod ręką:

| Kąt $\alpha$ | $0^\circ$ | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ |
| --- | --- | --- | --- | --- | --- |
| $\sin\alpha$ | $0$ | $\frac{1}{2} = 0{,}5$ | $\frac{\sqrt{2}}{2} \approx 0{,}707$ | $\frac{\sqrt{3}}{2} \approx 0{,}866$ | $1$ |
| $\cos\alpha$ | $1$ | $\frac{\sqrt{3}}{2} \approx 0{,}866$ | $\frac{\sqrt{2}}{2} \approx 0{,}707$ | $\frac{1}{2} = 0{,}5$ | $0$ |
| $\tan\alpha$ | $0$ | $\frac{\sqrt{3}}{3} \approx 0{,}577$ | $1$ | $\sqrt{3} \approx 1{,}732$ | *(nie istnieje)* |

## Wyznaczanie siły wypadkowej i równowagi metodą składowych

Gdy na jedno ciało działa dowolna liczba sił $\vec{F}_1, \vec{F}_2, \dots, \vec{F}_n$ w płaszczyźnie, wyznaczenie siły wypadkowej $\vec{F}_{\text{wyp}}$ metodą składowych zawsze przebiega według tego samego, czterokrokowego algorytmu:

1. **Wybór układu osi $OXY$:** wybieramy dwie prostopadłe osie w taki sposób, aby możliwie najwięcej sił leżało wzdłuż jednej z osi (wtedy druga składowa takiej siły jest równa zeru!).
2. **Rozkład każdej siły na składowe ze znakiem:** dla każdej siły $\vec{F}_i$ wyznaczamy $F_{ix}$ oraz $F_{iy}$.
3. **Sumowanie osobno wzdłuż każdej osi:**

$$
F_{\text{wyp}, x} = F_{1x} + F_{2x} + \dots + F_{nx}, \qquad F_{\text{wyp}, y} = F_{1y} + F_{2y} + \dots + F_{ny}
$$

4. **Złożenie wypadkowej w jeden wektor:** wartość siły wypadkowej obliczamy z twierdzenia Pitagorasa, a kąt ostry $\varphi$ między wektorem $\vec{F}_{\text{wyp}}$ a osią $OX$ z tangensa (ćwiartkę wskazują znaki $F_{\text{wyp}, x}$ i $F_{\text{wyp}, y}$):

$$
F_{\text{wyp}} = \sqrt{F_{\text{wyp}, x}^2 + F_{\text{wyp}, y}^2}, \qquad \tan\varphi = \frac{\lvert F_{\text{wyp}, y} \rvert}{\lvert F_{\text{wyp}, x} \rvert} \quad (\text{dla } F_{\text{wyp}, x} \neq 0)
$$

Szczególnie ważnym przypadkiem w dynamice i statyce jest **równowaga sił**, czyli sytuacja, w której siła wypadkowa jest równa wektorowi zerowemu ($\vec{F}_{\text{wyp}} = \vec{0}$). Ponieważ suma kwadratów $F_{\text{wyp}, x}^2 + F_{\text{wyp}, y}^2$ wynosi zero dokładnie wtedy, gdy każdy kwadrat osobno wynosi zero, warunek równowagi sprowadza się do układu dwóch równań skalarnych:

$$
\begin{cases}
F_{\text{wyp}, x} = 0 \\
F_{\text{wyp}, y} = 0
\end{cases}
$$

```recap
title: Narzędzie matematyczne – układy równań i obliczenia z pierwiastkami
prompt: W poniższych przykładach będziemy rozwiązywać proste równania liniowe dla osi OX i OY oraz podnosić do kwadratu wyrażenia z pierwiastkiem. Odśwież te kroki, jeśli potrzebujesz.
tabs:
  - label: Układy równań i równania liniowe
    text: 'Dwa warunki równowagi $F_{\text{wyp}, x} = 0$ oraz $F_{\text{wyp}, y} = 0$ tworzą układ dwóch niezależnych równań, z których wyznaczamy osobno nieznaną składową $x$ oraz składową $y$ poszukiwanej siły.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: 'Wróć do równań i układów równań (matematyka)'
  - label: Kolejność działań i pierwiastki
    text: 'Podnosząc iloczyn z pierwiastkiem do kwadratu, potęgujemy każdy czynnik osobno: $(25\sqrt{3})^2 = 25^2 \cdot (\sqrt{3})^2 = 625 \cdot 3 = 1\,875$. Pod pierwiastkiem najpierw podnosimy do kwadratu, potem dodajemy, a dopiero na końcu pierwiastkujemy.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc
    linkLabel: 'Wróć do kolejności działań i nawiasów (matematyka)'
```

Przejdźmy teraz krok po kroku przez dwa fundamentalne przykłady: wypadkową dwóch sił pod kątem $60^\circ$ oraz wyznaczenie trzeciej siły utrzymującej punkt w równowadze.

```derivation
title: 'Przykład 2 – Siła wypadkowa dwóch sił działających pod kątem 60 stopni'
intro: 'Dane: do stalowego ucha w podłodze przyłożono dwie poziome siły: $\vec{F}_1$ o wartości $F_1 = 30\ \text{N}$ skierowaną wzdłuż dodatniej półosi $OX$ oraz $\vec{F}_2$ o wartości $F_2 = 50\ \text{N}$ tworzącą kąt $\alpha = 60^\circ$ z dodatnią półosią $OX$ (w I ćwiartce). Szukane: wartość siły wypadkowej $F_{\text{wyp}}$ oraz kąt $\varphi$, jaki tworzy wektor $\vec{F}_{\text{wyp}}$ z dodatnią półosią $OX$.'
idea: 'Kładziemy oś $OX$ wzdłuż siły $\vec{F}_1$, dzięki czemu $F_{1y} = 0$. Rozkładamy siłę $\vec{F}_2$ na składowe $F_{2x} = F_2\cos\alpha$ i $F_{2y} = F_2\sin\alpha$, sumujemy składowe na obu osiach i wyznaczamy $F_{\text{wyp}}$ z twierdzenia Pitagorasa.'
parts:
  - label: 'a) rozkład sił i składowe wypadkowej'
    task: '\begin{gathered} F_{\text{wyp}, x} = F_{1x} + F_{2x} \\ F_{\text{wyp}, y} = F_{1y} + F_{2y} \end{gathered}'
    steps:
      - eq: '\begin{gathered} F_{1x} = 30\ \text{N}, \quad F_{1y} = 0\ \text{N} \\ \alpha = 60^\circ\ \text{przy osi } OX \end{gathered}'
        op: 'Rozkładamy $\vec{F}_2$ na składowe: $F_{2x} = F_2\cos\alpha$ i $F_{2y} = F_2\sin\alpha$'
        why: 'Kąt $\alpha = 60^\circ$ leży przy osi $OX$, więc składowa $F_{2x}$ otrzymuje cosinus, a składowa $F_{2y}$ (naprzeciw kąta) otrzymuje sinus. Obie składowe są dodatnie, bo wektor $\vec{F}_2$ leży w I ćwiartce.'
      - eq: '\begin{gathered} F_{2x} = F_2 \cos\alpha \\ F_{2y} = F_2 \sin\alpha \end{gathered}'
        op: 'Podstawiamy $F_2 = 50\ \text{N}$ oraz $\cos 60^\circ = \frac{1}{2}$ i $\sin 60^\circ = \frac{\sqrt{3}}{2}$'
        why: 'Korzystamy z dokładnych wartości funkcji trygonometrycznych dla kąta $60^\circ$, aby zachować dokładny zapis z pierwiastkiem.'
      - eq: '\begin{gathered} F_{2x} = 50\ \text{N} \cdot \frac{1}{2} = 25\ \text{N} \\ F_{2y} = 50\ \text{N} \cdot \frac{\sqrt{3}}{2} = 25\sqrt{3}\ \text{N} \end{gathered}'
        op: 'Sumujemy osobno składowe wzdłuż osi $OX$ i wzdłuż osi $OY$'
        why: 'Nie wolno mieszać osi: składowe $x$ dodajemy wyłącznie do składowych $x$, a składowe $y$ wyłącznie do składowych $y$.'
      - eq: '\begin{gathered} F_{\text{wyp}, x} = 30\ \text{N} + 25\ \text{N} \\ F_{\text{wyp}, y} = 0\ \text{N} + 25\sqrt{3}\ \text{N} \end{gathered}'
        op: 'Wykonujemy dodawanie w każdej linii'
        why: 'Zostawiamy pierwiastek $\sqrt{3}$ w postaci dokładnej, aby nie wprowadzać błędu zaokrąglenia przed podniesieniem do kwadratu.'
    final: '\begin{gathered} F_{\text{wyp}, x} = 55\ \text{N} \\ F_{\text{wyp}, y} = 25\sqrt{3}\ \text{N} \end{gathered}'
  - label: 'b) wartość siły wypadkowej $F_{\text{wyp}}$ i kąt $\varphi$'
    task: 'F_{\text{wyp}} = \sqrt{F_{\text{wyp}, x}^2 + F_{\text{wyp}, y}^2}'
    steps:
      - eq: 'F_{\text{wyp}} = \sqrt{(55\ \text{N})^2 + (25\sqrt{3}\ \text{N})^2}'
        op: 'Podnosimy obie składowe do kwadratu: $55^2 = 3\,025$ oraz $(25\sqrt{3})^2 = 625 \cdot 3 = 1\,875$'
        why: 'Obie składowe są prostopadłe, więc stosujemy twierdzenie Pitagorasa. Pamiętamy o podniesieniu do kwadratu zarówno liczby $25$, jak i pierwiastka $\sqrt{3}$ oraz jednostki $\text{N}$.'
      - eq: 'F_{\text{wyp}} = \sqrt{3\,025\ \text{N}^2 + 1\,875\ \text{N}^2}'
        op: 'Dodajemy pod pierwiastkiem: $3\,025 + 1\,875 = 4\,900$'
        why: 'Najpierw dodajemy kwadraty pod pierwiastkiem, a dopiero potem wyciągamy pierwiastek.'
      - eq: 'F_{\text{wyp}} = \sqrt{4\,900\ \text{N}^2}'
        op: 'Wyciągamy pierwiastek kwadratowy: $\sqrt{4\,900} = 70$'
        why: 'Pierwiastek z $4\,900$ wynosi dokładnie $70$, a $\sqrt{\text{N}^2} = \text{N}$. Wartość $70\ \text{N}$ jest mniejsza niż suma $30\ \text{N} + 50\ \text{N} = 80\ \text{N}$, co zgadza się z nierównością trójkąta.'
      - eq: 'F_{\text{wyp}} = 70\ \text{N}'
        op: 'Wyznaczamy kierunek wypadkowej ze wzoru $\tan\varphi = \frac{\lvert F_{\text{wyp}, y} \rvert}{\lvert F_{\text{wyp}, x} \rvert}$'
        why: 'Jednostki $\text{N}$ w liczniku i mianowniku skracają się, bo tangens jest liczbą bezwymiarową. Obie składowe są dodatnie, więc wektor leży w I ćwiartce.'
      - eq: '\tan\varphi = \frac{25\sqrt{3}\ \text{N}}{55\ \text{N}} = \frac{5\sqrt{3}}{11} \approx 0{,}787'
        op: 'Odczytujemy kąt z funkcji odwrotnej $\arctan$ na kalkulatorze w trybie **DEG**'
        why: 'W trybie stopniowym (**DEG**) wartość $\arctan\left(\frac{5\sqrt{3}}{11}\right) \approx 38{,}2^\circ$ wskazuje nachylenie wektora wypadkowego powyżej dodatniej półosi $OX$.'
    final: 'F_{\text{wyp}} = 70\ \text{N}, \quad \varphi \approx 38{,}2^\circ'
result: 'Siła wypadkowa ma wartość dokładnie $F_{\text{wyp}} = 70\ \text{N}$ i jest nachylona pod kątem $\varphi \approx 38{,}2^\circ$ do dodatniej półosi $OX$ (bliżej silniejszego wektora $\vec{F}_2$, co ma pełny sens fizyczny).'
```

```derivation
title: 'Przykład 3 – Trzy siły w równowadze: wyznaczanie trzeciej siły równoważącej'
intro: 'Dane: do małego pierścienia przyłożono trzy siły w płaszczyźnie poziomej tak, że pierścień pozostaje w równowadze ($\vec{F}_{\text{wyp}} = \vec{0}$). Wiadomo, że siła $\vec{F}_1$ ma wartość $F_1 = 20\ \text{N}$ i jest skierowana wzdłuż dodatniej półosi $OX$, natomiast siła $\vec{F}_2$ ma wartość $F_2 = 20\ \text{N}$, leży w II ćwiartce i tworzy kąt $\beta = 60^\circ$ z ujemną półosią $OX$ (czyli kąt $120^\circ$ z dodatnią półosią $OX$). Szukane: składowe, wartość oraz kierunek trzeciej siły $\vec{F}_3$ równoważącej układ.'
idea: 'Z warunku równowagi $\vec{F}_1 + \vec{F}_2 + \vec{F}_3 = \vec{0}$ zapisujemy dwa oddzielne równania: sumę składowych $x$ równą zeru oraz sumę składowych $y$ równą zeru. Wyznaczamy z tego układu $F_{3x}$ i $F_{3y}$, a następnie składamy z nich wektor $\vec{F}_3$.'
parts:
  - label: 'a) wyznaczenie składowych $F_{3x}$ oraz $F_{3y}$ z warunku równowagi'
    task: 'F_{1x} + F_{2x} + F_{3x} = 0, \quad F_{1y} + F_{2y} + F_{3y} = 0'
    steps:
      - eq: '\begin{gathered} F_{1x} = +20\ \text{N}, \quad F_{1y} = 0\ \text{N} \\ \beta = 60^\circ\ \text{przy osi } -OX\ (\text{II ćwiartka}) \end{gathered}'
        op: 'Rozkładamy $\vec{F}_2$ na składowe względem kąta $\beta = 60^\circ$'
        why: 'Wektor $\vec{F}_2$ leży w II ćwiartce, więc jego rzut na oś $OX$ ma zwrot ujemny (znak minus przy $F_{2x}$), a rzut na oś $OY$ ma zwrot dodatni (znak plus przy $F_{2y}$). Kąt $60^\circ$ leży przy osi $OX$, więc $F_{2x}$ ma cosinus, a $F_{2y}$ ma sinus.'
      - eq: '\begin{gathered} F_{2x} = -F_2 \cos 60^\circ \\ F_{2y} = +F_2 \sin 60^\circ \end{gathered}'
        op: 'Podstawiamy $F_2 = 20\ \text{N}$, $\cos 60^\circ = \frac{1}{2}$ oraz $\sin 60^\circ = \frac{\sqrt{3}}{2}$'
        why: 'Korzystamy z dokładnych wartości funkcji trygonometrycznych dla kąta $60^\circ$.'
      - eq: '\begin{gathered} F_{2x} = -20\ \text{N} \cdot \frac{1}{2} = -10\ \text{N} \\ F_{2y} = 20\ \text{N} \cdot \frac{\sqrt{3}}{2} = 10\sqrt{3}\ \text{N} \end{gathered}'
        op: 'Z równań równowagi wyznaczamy $F_{3x}$ i $F_{3y}$ na literach'
        why: 'Przenosimy znane składowe na prawą stronę równań $F_{1x} + F_{2x} + F_{3x} = 0$ i $F_{1y} + F_{2y} + F_{3y} = 0$ ze zmianą znaków.'
      - eq: '\begin{gathered} F_{3x} = -(F_{1x} + F_{2x}) \\ F_{3y} = -(F_{1y} + F_{2y}) \end{gathered}'
        op: 'Podstawiamy składowe sił $\vec{F}_1$ oraz $\vec{F}_2$'
      - eq: '\begin{gathered} F_{3x} = -(20\ \text{N} - 10\ \text{N}) \\ F_{3y} = -(0\ \text{N} + 10\sqrt{3}\ \text{N}) \end{gathered}'
        op: 'Wykonujemy działania w nawiasach i uwzględniamy znak minus przed nawiasem'
        why: 'Obie składowe trzeciej siły są ujemne, co wskazuje, że wektor $\vec{F}_3$ leży w III ćwiartce układu współrzędnych.'
    final: 'F_{3x} = -10\ \text{N}, \quad F_{3y} = -10\sqrt{3}\ \text{N}'
  - label: 'b) wartość $F_3$ i kąt $\varphi$ względem ujemnej półosi $OX$'
    task: '\begin{gathered} F_3 = \sqrt{F_{3x}^2 + F_{3y}^2} \\ \tan\varphi = \frac{\lvert F_{3y} \rvert}{\lvert F_{3x} \rvert} \end{gathered}'
    steps:
      - eq: 'F_3 = \sqrt{(-10\ \text{N})^2 + (-10\sqrt{3}\ \text{N})^2}'
        op: 'Podnosimy składowe do kwadratu: $(-10)^2 = 100$ oraz $(-10\sqrt{3})^2 = 100 \cdot 3 = 300$'
        why: 'Kwadrat każdej liczby rzeczywistej (również ujemnej) jest nieujemny.'
      - eq: 'F_3 = \sqrt{100\ \text{N}^2 + 300\ \text{N}^2} = \sqrt{400\ \text{N}^2}'
        op: 'Wyciągamy pierwiastek kwadratowy ($\sqrt{400} = 20$)'
        why: 'Ponieważ $\sqrt{\text{N}^2} = \text{N}$, otrzymujemy wartość trzeciej siły w niutonach.'
      - eq: 'F_3 = 20\ \text{N}'
        op: 'Wyznaczamy kąt ostry $\varphi$ względem ujemnej półosi $OX$ ze wzoru $\tan\varphi = \frac{\lvert F_{3y} \rvert}{\lvert F_{3x} \rvert}$'
        why: 'Aby znaleźć kąt ostry $\varphi$ w III ćwiartce między wektorem $\vec{F}_3$ a ujemną półosią $OX$, dzielimy wartość bezwzględną składowej pionowej przez wartość bezwzględną składowej poziomej.'
      - eq: '\tan\varphi = \frac{10\sqrt{3}\ \text{N}}{10\ \text{N}} = \sqrt{3}'
        op: 'Odczytujemy z tabeli wartości szczególnych, że $\tan 60^\circ = \sqrt{3}$'
        why: 'Kąt ostry wynosi dokładnie $60^\circ$, a ujemne znaki obu składowych wskazują III ćwiartkę (poniżej ujemnej półosi $OX$).'
    final: 'F_3 = 20\ \text{N}, \quad \varphi = 60^\circ\ \text{poniżej osi } -OX'
result: 'Układ pozostaje w równowadze, gdy trzecia siła ma wartość $F_3 = 20\ \text{N}$ i jest skierowana w III ćwiartce pod kątem $60^\circ$ poniżej ujemnej półosi $OX$. Zwróć uwagę na piękną symetrię wyniku: trzy jednakowe siły po $20\ \text{N}$, rozstawione dokładnie co $120^\circ$, wzajemnie się równoważą!'
```

## Zadania do samodzielnego rozwiązania

```reveal
title: 'Zadanie 1: Ciągnięcie sanek pod kątem – pułapka wyboru kąta'
prompt: 'Osoba ciągnie sanki za sznurek siłą $\vec{F}$ o wartości $F = 80\ \text{N}$ skierowaną ukośnie w górę i w prawo (I ćwiartka) pod kątem $\alpha = 30^\circ$ do poziomego podłoża (osi $OX$). a) Oblicz składową poziomą $F_x$ (ciągnącą sanki naprzód) oraz składową pionową $F_y$ (częściowo unoszącą sanki). b) Zapisz wzory na $F_x$ i $F_y$, używając kąta $\beta = 60^\circ$ mierzonego między sznurkiem a kierunkiem **pionowym** (osią $OY$), i sprawdź, że oba opisy dają te same wartości.'
hint: 'W podpunkcie a) kąt $\alpha = 30^\circ$ leży przy osi $OX$, więc $F_x$ dostaje $\cos\alpha$, a $F_y$ dostaje $\sin\alpha$. W podpunkcie b) kąt $\beta = 60^\circ$ leży przy osi $OY$, więc funkcje zamieniają się miejscami: $F_y = F\cos\beta$, $F_x = F\sin\beta$.'
idea: 'Rysujemy w myśli trójkąt prostokątny o przeciwprostokątnej $F$ i przypisujemy cosinus zawsze do boku leżącego przy danym kącie, a sinus do boku naprzeciw niego.'
parts:
  - label: 'a) rozkład z kątem $\alpha = 30^\circ$ od poziomu'
    task: 'F_x = F \cos\alpha, \quad F_y = F \sin\alpha'
    steps:
      - eq: 'F_x = F \cos\alpha, \quad F_y = F \sin\alpha'
        op: 'Podstawiamy $F = 80\ \text{N}$ oraz kąt $\alpha = 30^\circ$'
        why: 'Kąt $\alpha = 30^\circ$ leży przy poziomej przyprostokątnej $F_x$ oraz naprzeciw pionowej przyprostokątnej $F_y$. Obie składowe są dodatnie (I ćwiartka).'
      - eq: '\begin{gathered} F_x = 80\ \text{N} \cdot \cos 30^\circ \\ F_y = 80\ \text{N} \cdot \sin 30^\circ \end{gathered}'
        op: 'Podstawiamy dokładne wartości $\cos 30^\circ = \frac{\sqrt{3}}{2}$ oraz $\sin 30^\circ = \frac{1}{2}$'
        why: 'Korzystamy z tabeli kątów szczególnych, aby nie zaokrąglać przedwcześnie.'
      - eq: '\begin{gathered} F_x = 80\ \text{N} \cdot \frac{\sqrt{3}}{2} = 40\sqrt{3}\ \text{N} \\ F_y = 80\ \text{N} \cdot \frac{1}{2} = 40\ \text{N} \end{gathered}'
        op: 'Obliczamy przybliżenie dziesiętne $40\sqrt{3} \approx 40 \cdot 1{,}732 = 69{,}3$'
        why: 'Podajemy zarówno postać dokładną z pierwiastkiem, jak i przybliżoną wartość liczbową w niutonach.'
    final: '\begin{gathered} F_x = 40\sqrt{3}\ \text{N} \approx 69{,}3\ \text{N} \\ F_y = 40\ \text{N} \end{gathered}'
  - label: 'b) ten sam wektor z kątem $\beta = 60^\circ$ od pionu'
    task: 'F_x = F \sin\beta, \quad F_y = F \cos\beta'
    steps:
      - eq: 'F_x = F \sin\beta, \quad F_y = F \cos\beta'
        op: 'Podstawiamy $F = 80\ \text{N}$ oraz kąt $\beta = 60^\circ$'
        why: 'Teraz kąt $\beta = 60^\circ$ leży przy pionowej osi $OY$, więc przy kącie leży $F_y$ (dostaje cosinus), a naprzeciw kąta leży $F_x$ (dostaje sinus). Ponieważ $\alpha + \beta = 90^\circ$, zachodzi $\sin 60^\circ = \cos 30^\circ$ oraz $\cos 60^\circ = \sin 30^\circ$.'
      - eq: '\begin{gathered} F_x = 80\ \text{N} \cdot \sin 60^\circ \\ F_y = 80\ \text{N} \cdot \cos 60^\circ \end{gathered}'
        op: 'Podstawiamy $\sin 60^\circ = \frac{\sqrt{3}}{2}$ oraz $\cos 60^\circ = \frac{1}{2}$'
        why: 'Stosujemy dokładne wartości trygonometryczne dla kąta $60^\circ$.'
      - eq: '\begin{gathered} F_x = 80\ \text{N} \cdot \frac{\sqrt{3}}{2} \\ F_y = 80\ \text{N} \cdot \frac{1}{2} \end{gathered}'
        op: 'Skracamy $80$ z mianownikiem $2$ i przybliżamy $40\sqrt{3} \approx 69{,}3$'
        why: 'Wybór innego kąta opisującego to samo ustawienie sznurka nie może zmienić fizycznych składowych siły.'
    final: '\begin{gathered} F_x = 40\sqrt{3}\ \text{N} \approx 69{,}3\ \text{N} \\ F_y = 40\ \text{N} \end{gathered}'
result: 'Składowa pozioma wynosi $F_x = 40\sqrt{3}\ \text{N} \approx 69{,}3\ \text{N}$, a pionowa $F_y = 40\ \text{N}$. Oba opisy dają dokładnie ten sam wynik, pod warunkiem że poprawnie rozpoznamy bok przy kącie i bok naprzeciw kąta.'
```

```reveal
title: 'Zadanie 2: Wektor zmiany prędkości przy odbiciu piłki od ściany'
prompt: 'Piłka tenisowa leci poziomo w prawo (zgodnie ze zwrotem osi $OX$) z prędkością o wartości $v_1 = 15\ \text{m/s}$, uderza prostopadle w pionową ścianę i odbija się dokładnie w przeciwną stronę (w lewo) z prędkością o wartości $v_2 = 12\ \text{m/s}$. Oblicz składową $\Delta v_x$ oraz wartość $\lvert \Delta\vec{v} \rvert$ wektora zmiany prędkości $\Delta\vec{v} = \vec{v}_2 - \vec{v}_1$ i wyjaśnij, dlaczego wartość zmiany prędkości nie wynosi $3\ \text{m/s}$.'
hint: 'Przypisz prędkościom składowe ze znakiem względem osi $OX$ skierowanej w prawo: $v_{1x} = +15\ \text{m/s}$, natomiast po odbiciu w lewo $v_{2x} = -12\ \text{m/s}$. Dopiero teraz oblicz różnicę $\Delta v_x = v_{2x} - v_{1x}$.'
idea: 'W ruchu jednowymiarowym z zawróceniem kierunek osi $OX$ decyduje o znakach składowych: prędkość początkowa jest dodatnia, a końcowa ujemna. Odjęcie liczby dodatniej od ujemnej zwiększa bezwzględną wartość różnicy.'
steps:
  - eq: 'v_{1x} = +15\ \frac{\text{m}}{\text{s}}, \qquad v_{2x} = -12\ \frac{\text{m}}{\text{s}}'
    note: 'Znak minus przy $v_{2x}$ wynika ze zwrotu wektora $\vec{v}_2$ przeciwnie do osi $OX$ (w lewo).'
    op: 'Zapisujemy definicję składowej zmiany prędkości $\Delta v_x = v_{2x} - v_{1x}$'
    why: 'Zmiana dowolnej wielkości wektorowej to zawsze stan końcowy minus stan początkowy.'
  - eq: '\Delta v_x = v_{2x} - v_{1x}'
    op: 'Podstawiamy obie składowe wraz z ich znakami i jednostkami'
    why: 'Nie wolno podstawić samej wartości $12\ \text{m/s}$ bez znaku minus, bo wtedy opisalibyśmy piłkę lecącą nadal przez ścianę w prawo, a nie odbitą wstecz!'
  - eq: '\Delta v_x = -12\ \frac{\text{m}}{\text{s}} - 15\ \frac{\text{m}}{\text{s}}'
    op: 'Wykonujemy odejmowanie: $-12 - 15 = -27$, a następnie obliczamy wartość wektora $\lvert \Delta\vec{v} \rvert$'
    why: 'Składowa $\Delta v_x = -27\ \text{m/s}$ ma znak ujemny, co oznacza, że wektor $\Delta\vec{v}$ (a więc również siła, którą ściana zadziałała na piłkę) ma zwrot w lewo – od ściany.'
final: '\begin{gathered} \Delta v_x = -27\ \frac{\text{m}}{\text{s}} \\ \lvert \Delta\vec{v} \rvert = 27\ \frac{\text{m}}{\text{s}} \end{gathered}'
result: 'Wartość wektora zmiany prędkości wynosi $27\ \text{m/s}$ (zwrot w lewo), a nie $3\ \text{m/s}$. Liczba $3\ \text{m/s}$ to jedynie różnica szybkości; w rzeczywistości ściana musiała najpierw wyhamować piłkę od $+15\ \text{m/s}$ do $0$ (zmiana o $-15\ \text{m/s}$), a następnie nadać jej prędkość $-12\ \text{m/s}$ w przeciwną stronę (kolejna zmiana o $-12\ \text{m/s}$).'
```

```reveal
title: 'Zadanie 3: Dwa holowniki z początku lekcji – obliczenie dokładne'
prompt: 'Wróćmy do kontenerowca ze wstępu lekcji. Dwa holowniki ciągną statek wzdłuż osi kanału ($+OX$): pierwszy siłą $F_1 = 40\ \text{kN}$ odchyloną o $\alpha = 30^\circ$ w lewo (I ćwiartka: $+x,\; +y$), a drugi siłą $F_2 = 40\ \text{kN}$ odchyloną o $\alpha = 30^\circ$ w prawo (IV ćwiartka: $+x,\; -y$). Wyznacz składowe $F_{\text{wyp}, x}$ i $F_{\text{wyp}, y}$ oraz wartość siły wypadkowej $F_{\text{wyp}}$ w kiloniutonach ($\text{kN}$) i niutonach ($\text{N}$).'
hint: 'Oba kąty $30^\circ$ leżą przy osi $OX$, więc składowe wzdłuż kanału mają cosinus ($+F\cos 30^\circ$), a składowe boczne mają sinus – przy czym pierwsza jest dodatnia ($+F\sin 30^\circ$), a druga ujemna ($-F\sin 30^\circ$).'
idea: 'Rozkładamy obie siły na osie $OX$ (wzdłuż kanału) i $OY$ (w poprzek kanału), dodajemy składowe osobno wzdłuż każdej osi i sprawdzamy, jak zachowują się składowe boczne.'
steps:
  - eq: 'F_1 = F_2 = 40\ \text{kN}, \quad \alpha = 30^\circ\ \text{przy osi } OX'
    op: 'Zapisujemy wzory na składowe obu sił z uwzględnieniem znaków w ćwiartkach I i IV'
    why: 'Kąt $30^\circ$ leży przy osi $OX$, więc składowe wzdłuż kanału otrzymują cosinus (obie dodatnie), a składowe poprzeczne sinus – przy czym $F_{2y}$ ma znak minus, bo drugi holownik ciągnie w stronę ujemnej półosi $OY$.'
  - eq: '\begin{gathered} F_{1x} = +F_1 \cos 30^\circ, \quad F_{1y} = +F_1 \sin 30^\circ \\ F_{2x} = +F_2 \cos 30^\circ, \quad F_{2y} = -F_2 \sin 30^\circ \end{gathered}'
    op: 'Podstawiamy $F_1 = F_2 = 40\ \text{kN}$, $\cos 30^\circ = \frac{\sqrt{3}}{2}$ oraz $\sin 30^\circ = \frac{1}{2}$'
    why: 'Korzystamy z dokładnych wartości dla kąta $30^\circ$.'
  - eq: '\begin{gathered} F_{1x} = 40\ \text{kN} \cdot \frac{\sqrt{3}}{2} = 20\sqrt{3}\ \text{kN} \\ F_{1y} = +20\ \text{kN}, \quad F_{2y} = -20\ \text{kN} \\ F_{2x} = 40\ \text{kN} \cdot \frac{\sqrt{3}}{2} = 20\sqrt{3}\ \text{kN} \end{gathered}'
    op: 'Sumujemy składowe osobno wzdłuż osi $OX$ i wzdłuż osi $OY$'
    why: 'Składowe boczne $+20\ \text{kN}$ i $-20\ \text{kN}$ mają równe wartości i przeciwne znaki, więc znoszą się do zera – statek płynie prosto środkiem kanału.'
  - eq: '\begin{gathered} F_{\text{wyp}, x} = 20\sqrt{3}\ \text{kN} + 20\sqrt{3}\ \text{kN} \\ F_{\text{wyp}, x} = 40\sqrt{3}\ \text{kN} \\ F_{\text{wyp}, y} = 20\ \text{kN} - 20\ \text{kN} = 0\ \text{kN} \end{gathered}'
    op: 'Obliczamy wartość wypadkowej ($F_{\text{wyp}} = \sqrt{F_{\text{wyp}, x}^2 + F_{\text{wyp}, y}^2} = \lvert F_{\text{wyp}, x} \rvert$)'
    why: 'Ponieważ składowa $y$ wynosi zero, cała siła wypadkowa działa wzdłuż osi $+OX$.'
  - eq: 'F_{\text{wyp}} = 40\sqrt{3}\ \text{kN} \approx 40 \cdot 1{,}732\ \text{kN} \approx 69{,}3\ \text{kN}'
    op: 'Przeliczamy kiloniutony na niutony ($1\ \text{kN} = 10^3\ \text{N}$)'
    why: 'Mnożymy $69{,}3$ przez $10^3$ i zapisujemy w notacji wykładniczej: $69{,}3 \cdot 10^3\ \text{N} = 6{,}93 \cdot 10^4\ \text{N}$.'
final: '\begin{gathered} F_{\text{wyp}} = 40\sqrt{3}\ \text{kN} \approx 69{,}3\ \text{kN} \\ F_{\text{wyp}} \approx 6{,}93 \cdot 10^4\ \text{N} \end{gathered}'
result: 'Siła wypadkowa ciągnąca statek prosto wzdłuż osi kanału wynosi około $69{,}3\ \text{kN}$ ($6{,}93 \cdot 10^4\ \text{N}$). Boczne składowe po $20\ \text{kN}$ całkowicie się zniosły.'
```

## Sprawdź się

```quiz
title: Sprawdź się – działania na wektorach i rozkład na składowe
questions:
  - question: 'Który zestaw zawiera **wyłącznie** wielkości wektorowe?'
    options:
      - text: 'masa, droga, prędkość, siła'
        feedback: 'Masa i droga są skalarami – nie mają kierunku ani zwrotu.'
      - text: 'przemieszczenie, czas, przyspieszenie, pęd'
        feedback: 'Czas jest wielkością skalarną, nie ma kierunku w przestrzeni.'
      - text: 'praca, energia kinetyczna, siła, przyspieszenie'
        feedback: 'Praca i energia kinetyczna są wielkościami skalarnymi (wyrażanymi w dżulach, bez kierunku).'
      - text: 'przemieszczenie, prędkość, przyspieszenie, siła, pęd'
        correct: true
    explanation: |
      Przemieszczenie $\Delta\vec{r}$, prędkość $\vec{v}$, przyspieszenie $\vec{a}$, siła $\vec{F}$ oraz pęd $\vec{p}$ wymagają określenia wartości, kierunku i zwrotu – wszystkie są wektorami.
  - question: 'Do jednego punktu przyłożono dwie siły o wartościach $F_1 = 6\ \text{N}$ oraz $F_2 = 10\ \text{N}$, mogące tworzyć między sobą dowolny kąt. Której wartości siły wypadkowej **NIE da się** uzyskać przy żadnym kącie między tymi siłami?'
    options:
      - text: '$4\ \text{N}$'
        feedback: 'Wartość $4\ \text{N}$ otrzymamy, gdy siły działają wzdłuż jednej prostej w przeciwnych zwrotach (kąt $180^\circ$): $10\ \text{N} - 6\ \text{N} = 4\ \text{N}$.'
      - text: '$3\ \text{N}$'
        correct: true
      - text: '$12\ \text{N}$'
        feedback: 'Ponieważ $4\ \text{N} \le 12\ \text{N} \le 16\ \text{N}$, istnieje dokładnie taki kąt między siłami, przy którym ich wypadkowa wynosi $12\ \text{N}$.'
      - text: '$16\ \text{N}$'
        feedback: 'Wartość $16\ \text{N}$ otrzymamy, gdy obie siły mają ten sam kierunek i ten sam zwrot (kąt $0^\circ$): $10\ \text{N} + 6\ \text{N} = 16\ \text{N}$.'
    explanation: |
      Wartość sumy dwóch wektorów zawsze spełnia nierówność:

      $$
      \lvert F_2 - F_1 \rvert \le F_{\text{wyp}} \le F_1 + F_2
      $$

      Dla $6\ \text{N}$ i $10\ \text{N}$ przedział możliwych wartości wypadkowej to od $4\ \text{N}$ do $16\ \text{N}$. Wartość $3\ \text{N}$ leży poniżej minimum, więc jest niemożliwa.
  - question: 'Wektor prędkości początkowej $\vec{v}_1$ oraz wektor prędkości końcowej $\vec{v}_2$ narysowano ze wspólnego początku $O$. Jak należy poprowadzić wektor zmiany prędkości $\Delta\vec{v} = \vec{v}_2 - \vec{v}_1$?'
    options:
      - text: 'Od grota wektora $\vec{v}_1$ do grota wektora $\vec{v}_2$.'
        correct: true
      - text: 'Od grota wektora $\vec{v}_2$ do grota wektora $\vec{v}_1$.'
        feedback: 'Strzałka od grota $\vec{v}_2$ do grota $\vec{v}_1$ przedstawia wektor przeciwny: $\vec{v}_1 - \vec{v}_2 = -\Delta\vec{v}$.'
      - text: 'Jako przekątną równoległoboku wychodzącą ze wspólnego początku $O$.'
        feedback: 'Przekątna wychodząca ze wspólnego początku $O$ przedstawia **sumę** $\vec{v}_1 + \vec{v}_2$, a nie różnicę $\vec{v}_2 - \vec{v}_1$.'
      - text: 'Od punktu $O$ w kierunku prostopadłym do obu wektorów.'
        feedback: 'Różnica dwóch wektorów leży w tej samej płaszczyźnie co $\vec{v}_1$ i $\vec{v}_2$ i zamyka trójkąt między ich grotami.'
    explanation: |
      Z reguły trójkąta dodawania wektorów zachodzi $\vec{v}_1 + \Delta\vec{v} = \vec{v}_2$. Skoro wektor $\Delta\vec{v}$ doczepiony do grota $\vec{v}_1$ ma zaprowadzić do grota $\vec{v}_2$, to prowadzi dokładnie od grota $\vec{v}_1$ do grota $\vec{v}_2$.
  - question: 'Wektor siły $\vec{F}$ o wartości $F = 50\ \text{N}$ leży w II ćwiartce układu współrzędnych $OXY$ (skierowany w lewo i w górę) i tworzy kąt $\theta = 30^\circ$ z **dodatnią półosią $OY$**. Ile wynoszą jego składowe $(F_x,\; F_y)$?'
    options:
      - text: '$(25\sqrt{3}\ \text{N},\; 25\ \text{N})$'
        feedback: 'Dwa błędy naraz: po pierwsze, w II ćwiartce składowa $F_x$ musi być ujemna; po drugie, kąt $30^\circ$ leży przy osi $OY$, więc cosinus należy do $F_y$, a sinus do $F_x$.'
      - text: '$(-25\sqrt{3}\ \text{N},\; 25\ \text{N})$'
        feedback: 'Znak $F_x$ jest dobry, ale pomylono sinus z cosinusem: kąt $30^\circ$ leży przy osi pionowej $OY$, więc $F_y = +50\cos 30^\circ$, a $F_x = -50\sin 30^\circ$.'
      - text: '$(-25\ \text{N},\; 25\sqrt{3}\ \text{N})$'
        correct: true
      - text: '$(25\ \text{N},\; -25\sqrt{3}\ \text{N})$'
        feedback: 'Odwrotne znaki składowych – ten zestaw opisuje wektor w IV ćwiartce (w prawo i w dół), a nie w II ćwiartce.'
    explanation: |
      W II ćwiartce składowa pozioma ma znak ujemny ($F_x < 0$), a pionowa dodatni ($F_y > 0$). Kąt $\theta = 30^\circ$ leży przy osi $OY$ (czyli przy $F_y$) i naprzeciw $F_x$:

      $$
      F_x = -F\sin 30^\circ = -50\ \text{N} \cdot \frac{1}{2} = -25\ \text{N}
      $$

      $$
      F_y = +F\cos 30^\circ = 50\ \text{N} \cdot \frac{\sqrt{3}}{2} = 25\sqrt{3}\ \text{N}
      $$
  - question: 'Na punkt zaczepienia działają trzy siły leżące w płaszczyźnie $OXY$. Kiedy te trzy siły się równoważą ($\vec{F}_{\text{wyp}} = \vec{0}$)?'
    options:
      - text: 'Gdy suma ich wartości wynosi zero: $F_1 + F_2 + F_3 = 0$.'
        feedback: 'Wartości niezerowych sił są dodatnie, więc ich suma arytmetyczna nigdy nie wynosi zero – równowaga dotyczy wektorów i ich składowych ze znakiem.'
      - text: 'Wystarczy, aby suma ich składowych poziomych była równa zero: $F_{1x} + F_{2x} + F_{3x} = 0$.'
        feedback: 'Jeśli składowe pionowe nie znoszą się do zera ($F_{\text{wyp}, y} \neq 0$), to na ciało nadal działa niezerowa siła wypadkowa wzdłuż osi $OY$.'
      - text: 'Gdy wszystkie trzy siły mają jednakowe wartości, niezależnie od kątów między nimi.'
        feedback: 'Trzy równe siły skierowane w tę samą stronę nie równoważą się, lecz sumują do potrójnej siły!'
      - text: 'Wtedy i tylko wtedy, gdy jednocześnie $F_{1x} + F_{2x} + F_{3x} = 0$ oraz $F_{1y} + F_{2y} + F_{3y} = 0$.'
        correct: true
    explanation: |
      Wektor wypadkowy ma długość $F_{\text{wyp}} = \sqrt{F_{\text{wyp}, x}^2 + F_{\text{wyp}, y}^2}$. Ponieważ oba składniki pod pierwiastkiem są nieujemne, siła wypadkowa znika wtedy i tylko wtedy, gdy jednocześnie zerują się sumy składowych wzdłuż obu prostopadłych osi.
```

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - **Precyzyjny zapis:** odróżniaj wektor ($\vec{F}, \vec{v}$), jego nieujemną wartość ($F = \lvert \vec{F} \rvert \ge 0$) oraz składowe ze znakiem ($F_x, F_y$) względem wybranych osi $OX$ i $OY$.
  - **Działania graficzne:** dodajemy metodą trójkąta (wieloboku) lub równoległoboku; mnożenie przez liczbę ujemną odwraca zwrot wektora; różnica $\Delta\vec{v} = \vec{v}_2 - \vec{v}_1$ przy wspólnym początku prowadzi **od grota $\vec{v}_1$ do grota $\vec{v}_2$**.
  - **Rozkład na składowe:** nigdy nie wkuwaj na ślepo „$x = \cos$, $y = \sin$” – przyprostokątna **przy** danym kącie dostaje cosinus, **naprzeciw** kąta dostaje sinus, a znak ($+$ lub $-$) zawsze odczytujesz z porównania ze zwrotem osi.
  - **Metoda składowych:** wypadkową dowolnej liczby sił znajdujemy, sumując osobno składowe $x$ i osobno składowe $y$, a potem składając je wzorem $F_{\text{wyp}} = \sqrt{F_{\text{wyp}, x}^2 + F_{\text{wyp}, y}^2}$ oraz $\tan\varphi = \frac{\lvert F_{\text{wyp}, y} \rvert}{\lvert F_{\text{wyp}, x} \rvert}$. Równowaga zachodzi dokładnie wtedy, gdy $F_{\text{wyp}, x} = 0$ i $F_{\text{wyp}, y} = 0$.
```
