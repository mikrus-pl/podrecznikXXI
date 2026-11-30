---
title: "Bryły obrotowe – walec, stożek i kula: kąty w przekroju osiowym, pola i objętości"
requirements: ["IV.11", "IV.12"]
minutes: 45
status: szkic
goals:
  - rozpoznasz przekrój osiowy walca i stożka oraz bezbłędnie wskażesz w nim kąt rozwarcia stożka i kąt nachylenia tworzącej do podstawy,
  - wyprowadzisz wzory na pole boczne walca (2πrH) i stożka (πrl) przez rozwinięcie ich powierzchni na płaską kartkę,
  - obliczysz pola powierzchni i objętości walca, stożka oraz kuli w zadaniach z trygonometrią,
  - 'wyjaśnisz słynny związek Archimedesa między kulą wpisaną w walec a tym walcem (stosunek 2 : 3).'
keywords: [bryły obrotowe, walec, stożek, kula, przekrój osiowy, tworząca stożka, kąt rozwarcia stożka, rozwinięcie powierzchni bocznej, Archimedes]
---

## Nożyczki zamiast wkuwania wzorów na pamięć

Weź w myślach dwie zupełnie zwyczajne rzeczy: metalową puszkę z papierową etykietą (to **walec**) oraz urodzinową czapeczkę z kartonu (to **stożek**). Teraz weź nożyczki, przetnij etykietę puszki pionowo wzdłuż jednej linii, a czapeczkę przetnij prosto od brzegu do czubka, i rozłóż oba kawałki papieru płasko na stole.

Co zobaczysz?
- Etykieta z puszki rozprostuje się w idealny **prostokąt**.
- Papierowa czapeczka rozłoży się w **wycinek koła** (kształt przypominający wielki kawałek pizzy albo Pac-Mana).

Ten jeden eksperyment z nożyczkami kryje w sobie całe wyjaśnienie wzorów na pola powierzchni brył obrotowych. Zamiast wkuwać dziwne kombinacje liter $\pi$, $r$, $H$ i $l$, zaraz zobaczysz, dlaczego **każdy** z tych wzorów wynika w dwóch linijkach z płaskiej geometrii.

## Walec: prostokąt w obrocie, przekrój osiowy i rozwinięta etykieta

```scene
model: matematyka/bryly-obrotowe
title: Płaska figura w obrocie zakreśla bryłę
caption: 'Wybierz figurę i przesuń suwak kąta: prostokąt daje walec, trójkąt prostokątny – stożek, półkole – kulę. Patyczek to oś obrotu.'
height: 440
controls:
  - id: figura
    label: Figura
    type: choice
    value: prostokat
    options:
      - { value: prostokat, label: prostokąt }
      - { value: trojkat, label: trójkąt prostokątny }
      - { value: polkole, label: półkole }
  - { id: kat, label: Kąt obrotu, type: slider, min: 0, max: 360, step: 15, value: 0, unit: '°' }
steps:
  - title: Prostokąt na osi
    text: 'Prostokąt o bokach $r$ i $H$ jest przyczepiony jednym bokiem do osi. Jeszcze się nie obrócił.'
    focus: figura
    state: { figura: prostokat, kat: 0 }
  - title: Pół obrotu
    text: 'Bok równoległy do osi zakreśla powierzchnię boczną, a boki prostopadłe do osi – kawałki dwóch kół o promieniu $r$.'
    state: { figura: prostokat, kat: 180 }
  - title: Pełny obrót – walec
    text: 'Po $360^\circ$ mamy walec: dwie przystające podstawy i powierzchnię boczną.'
    focus: powierzchnia-boczna
    state: { figura: prostokat, kat: 360 }
  - title: Trójkąt – stożek
    text: 'Trójkąt prostokątny obracany wokół przyprostokątnej $H$ daje stożek. Przeciwprostokątna $l$ – tworząca – zakreśla jego powierzchnię boczną.'
    state: { figura: trojkat, kat: 360 }
  - title: Półkole – kula
    text: 'Półkole obracane wokół średnicy daje kulę – bryłę bez podstaw, z samą zakrzywioną powierzchnią (sferą).'
    state: { figura: polkole, kat: 360 }
parts:
  - id: os
    name: Oś obrotu
    text: 'Prosta, wokół której obraca się figura. W walcu i stożku jest na niej wysokość $H$.'
  - id: figura
    name: Obracana figura
    text: 'Połowa przekroju osiowego bryły: prostokąt $r \times H$, trójkąt $(r, H, l)$ albo półkole.'
  - id: powierzchnia-boczna
    name: Powierzchnia boczna
    text: 'Ślad boku figury, który nie leży na osi.'
  - id: podstawa
    name: Podstawa
    text: 'Koło o promieniu $r$ zakreślone przez bok prostopadły do osi.'
```

**Walec** powstaje, gdy obrócisz prostokąt o bokach $r$ i $H$ wokół jednego z jego boków (nazywamy go **osią obrotu**). Bok równoległy do osi zatacza powierzchnię boczną, a boki prostopadłe do osi zakreślają dwie przystające, okrągłe podstawy o promieniu $r$.

```scene
model: matematyka/przekroj-osiowy-i-rozwiniecie
title: 'Walec: przekrój osiowy i rozwinięta etykieta'
caption: 'Liczby z Przykładu 1: przekątna przekroju $d = 12$ nachylona do podstawy pod kątem $\alpha$. Suwak kąta zmienia walec, a „Rozwiń” rozcina etykietę i kładzie ją płasko.'
height: 460
params: { bryla: walec, dane: przekatna, d: 12 }
controls:
  - { id: alfa, label: Kąt α, type: slider, min: 15, max: 75, step: 15, value: 30, unit: '°' }
  - { id: przekroj, label: Przekrój osiowy, type: toggle, value: true }
  - { id: rozwin, label: Rozwiń, type: slider, min: 0, max: 100, step: 10, value: 0 }
steps:
  - title: Płaszczyzna przez oś
    text: 'Tniemy walec płaszczyzną, w której leży oś obrotu. Przekrój to **prostokąt** – jego wysokość to $H$, a szerokość to **średnica** $2r$, nie promień.'
    state: { alfa: 30, przekroj: true, rozwin: 0, katy: false, licz: przekroj }
  - title: Kąt przekątnej z podstawą
    text: 'Przekątna $d = 12$ tworzy z podstawą kąt $30^\circ$. W trójkącie $ABC$: $H = 12 \sin 30^\circ = 6$, a $2r = 12 \cos 30^\circ = 6\sqrt{3}$, czyli $r = 3\sqrt{3}$.'
    state: { alfa: 30, przekroj: true, rozwin: 0, katy: true, licz: przekroj }
  - title: Objętość
    text: '$V = \pi r^2 H = \pi \cdot 27 \cdot 6 = 162\pi$. Promień podnosimy do kwadratu: $(3\sqrt{3})^2 = 27$.'
    state: { alfa: 30, przekroj: false, rozwin: 0, katy: false, licz: objetosc }
  - title: Rozcinamy etykietę
    text: 'Etykieta rozprostowuje się w prostokąt. Jego szerokość to długość okręgu podstawy, który wcześniej owijała: $2\pi r$.'
    state: { alfa: 30, przekroj: false, rozwin: 100, katy: false, licz: siatka }
  - title: Pole całkowite
    text: 'Siatka walca: dwa koła i prostokąt $2\pi r \times H$. Stąd $P_c = 2\pi r^2 + 2\pi r H = 54\pi + 36\sqrt{3}\pi$.'
    state: { alfa: 30, przekroj: false, rozwin: 100, katy: false, licz: pole }
  - title: Twoja kolej
    text: 'Ustaw kąt $45^\circ$. Jaką figurą jest teraz przekrój osiowy? Sprawdź $2r$ i $H$ w panelu.'
    state: { alfa: 45, przekroj: true, rozwin: 0, katy: true, licz: przekroj }
parts:
  - id: przekroj
    name: Przekrój osiowy
    text: 'Prostokąt $2r \times H$. Każda płaszczyzna przez oś daje taki sam prostokąt.'
  - id: promien
    name: Średnica 2r
    text: 'Dolny bok przekroju to średnica podstawy – dwa promienie.'
  - id: wysokosc
    name: Wysokość H
    text: 'Bok przekroju równoległy do osi – wysokość walca.'
  - id: przekatna
    name: Przekątna przekroju d
    text: 'Przeciwprostokątna trójkąta o przyprostokątnych $2r$ i $H$: $d^2 = (2r)^2 + H^2$.'
  - id: kat
    name: Kąt nachylenia przekątnej
    text: 'Kąt między przekątną a podstawą leży przy podstawie $2r$: $\operatorname{tg}\alpha = \frac{H}{2r}$.'
  - id: powierzchnia-boczna
    name: Powierzchnia boczna
    text: 'Po rozcięciu – prostokąt $2\pi r \times H$, więc $P_b = 2\pi r H$.'
  - id: podstawa
    name: Podstawy
    text: 'Dwa koła o promieniu $r$, razem $2\pi r^2$.'
  - id: obliczenia
    name: Rachunek
    text: 'Liczony z wymiarów walca; wyniki z $\pi$ i w przybliżeniu.'
```

Kiedy przetniesz walec płaszczyzną przechodzącą dokładnie przez jego oś obrotu, otrzymasz **przekrój osiowy walca**. Jest nim prostokąt o wysokości $H$ i szerokości równej **średnicy podstawy**, czyli **$2r$**!

```text
   Walec 3D:                  Przekrój osiowy:            Rozwinięcie powierzchni bocznej:

       .-----.                  +---- 2r ----+              +------------ 2πr ------------+
     .'       '.                |         . '|              |                             |
     |    o--r-|                |     d .`   |              |                             |
     |    |    | H              |    .`      | H            |                             | H
     |    |    |                | .`  α      |              |                             |
     '.   |   .'                +------------+              +-----------------------------+
       '-----'                        2r
                              (UWAGA: 2r, nie r!)           Pole boczne: Pb = 2πr * H
```

Dlaczego szerokość rozłożonej etykiety wynosi dokładnie $2\pi r$? Bo zanim ją rozcięto nożyczkami, dokładnie otaczała okrąg podstawy o obwodzie $2\pi r$! Dlatego:
- pole powierzchni bocznej: $P_b = 2\pi r H$,
- pole powierzchni całkowitej (dwa koła podstaw plus etykieta): $P_c = 2\pi r^2 + 2\pi r H$, co po wyłączeniu wspólnego czynnika zapisujemy jako $P_c = 2\pi r(r + H)$,
- objętość (jak w każdym „równym” słupie – pole podstawy razy wysokość): $V = \pi r^2 H$.

```callout
kind: uwaga
title: Pułapka numer jeden w walcu – szerokość przekroju osiowego to 2r!
text: 'Jeśli w zadaniu przeczytasz, że *„przekrój osiowy walca jest kwadratem o boku $8$”*, to wysokość wynosi $H = 8$, ale **średnica** wynosi $2r = 8$, więc promień podstawy to **$r = 4$** (a nie $8$!). Podstawienie $r = 8$ zwiększa objętość aż czterokrotnie.'
```

## Stożek: trójkąt w obrocie i genialne wyprowadzenie wzoru Pb = πrl

**Stożek** powstaje przez obrót trójkąta prostokątnego o przyprostokątnych $r$, $H$ i przeciwprostokątnej $l$ wokół przyprostokątnej $H$ (osi obrotu). Przeciwprostokątna $l$ nazywa się **tworzącą stożka**, bo obracając się w przestrzeni, dosłownie *tworzy* całą jego powierzchnię boczną. Z twierdzenia Pitagorasa zawsze obowiązuje związek:

$$
r^2 + H^2 = l^2
$$

```scene
model: matematyka/przekroj-osiowy-i-rozwiniecie
title: 'Stożek: dwa kąty w przekroju i wycinek koła'
caption: 'Liczby z Przykładu 2: wysokość $H = 6\sqrt{3}$ i kąt rozwarcia $60^\circ$. Zmieniaj kąt rozwarcia i rozwijaj powierzchnię boczną – wycinek ma zawsze promień $l$.'
height: 460
params: { bryla: stozek, dane: rozwarcie, H: 10.392304845413264 }
controls:
  - { id: rozwarcie, label: Kąt rozwarcia 2α, type: slider, min: 30, max: 120, step: 30, value: 60, unit: '°' }
  - { id: polowa, label: Wyjmij połówkę, type: toggle, value: false }
  - { id: rozwin, label: Rozwiń, type: slider, min: 0, max: 100, step: 10, value: 0 }
steps:
  - title: Przekrój osiowy – trójkąt równoramienny
    text: 'Płaszczyzna przez oś tnie stożek wzdłuż trójkąta o podstawie $2r$, ramionach $l$ i wysokości $H$.'
    state: { rozwarcie: 60, przekroj: true, polowa: false, katy: false, rozwin: 0, licz: przekroj }
  - title: Dwa różne kąty
    text: 'Przy podstawie leży kąt nachylenia tworzącej $\beta$, przy wierzchołku – cały kąt rozwarcia $2\alpha$. Tu $2\alpha = 60^\circ$, więc $\beta = 60^\circ$: przekrój jest trójkątem równobocznym.'
    state: { rozwarcie: 60, przekroj: true, polowa: false, katy: true, rozwin: 0, licz: przekroj }
  - title: Połówka przekroju
    text: 'Wyjmujemy trójkąt prostokątny $(r, H, l)$. Przy wierzchołku jest tylko **połowa** kąta rozwarcia: $\alpha = 30^\circ$. Stąd $r = H \operatorname{tg} 30^\circ = 6$ i $l = 12$.'
    state: { rozwarcie: 60, przekroj: true, polowa: true, katy: true, rozwin: 0, licz: przekroj }
  - title: Rozcinamy czapeczkę
    text: 'Każdy punkt brzegu podstawy był odległy od czubka o $l$, więc po rozłożeniu leży na łuku koła o promieniu $l = 12$. Łuk ma długość $2\pi r = 12\pi$ – tyle, ile obwód podstawy.'
    state: { rozwarcie: 60, przekroj: false, polowa: false, katy: false, rozwin: 100, licz: siatka }
  - title: Wycinek to ułamek r/l koła
    text: 'Wycinek stanowi $\frac{r}{l} = \frac{6}{12} = \frac{1}{2}$ koła o promieniu $l$: kąt $\gamma = 180^\circ$ i pole $P_b = \frac{r}{l} \cdot \pi l^2 = \pi r l = 72\pi$.'
    state: { rozwarcie: 60, przekroj: false, polowa: false, katy: false, rozwin: 100, licz: siatka }
  - title: Objętość i pole całkowite
    text: '$V = \frac{1}{3}\pi r^2 H = 72\sqrt{3}\pi$, a $P_c = \pi r^2 + \pi r l = 36\pi + 72\pi = 108\pi$.'
    state: { rozwarcie: 60, przekroj: false, polowa: false, katy: false, rozwin: 0, licz: pole }
  - title: Twoja kolej
    text: 'Ustaw kąt rozwarcia $90^\circ$ i rozwiń stożek. Czy wycinek jest większy, czy mniejszy od półkola? Dlaczego – w języku ułamka $\frac{r}{l}$?'
    state: { rozwarcie: 90, przekroj: false, polowa: false, katy: false, rozwin: 100, licz: siatka }
parts:
  - id: przekroj
    name: Przekrój osiowy
    text: 'Trójkąt równoramienny o podstawie $2r$, ramionach $l$ i wysokości $H$.'
  - id: polowa
    name: Połówka przekroju
    text: 'Trójkąt prostokątny $(r, H, l)$ – ten sam, który obracany wokół $H$ daje stożek.'
  - id: kat
    name: Kąty
    text: 'Kąt nachylenia tworzącej $\beta$ przy podstawie i kąt rozwarcia $2\alpha$ przy wierzchołku; zawsze $\alpha + \beta = 90^\circ$.'
  - id: tworzaca
    name: Tworząca l
    text: 'Odcinek od wierzchołka do brzegu podstawy; po rozwinięciu – promień wycinka.'
  - id: wysokosc
    name: Wysokość H
    text: 'Odcinek od wierzchołka do środka podstawy, prostopadły do niej.'
  - id: promien
    name: Promień podstawy
    text: 'W całym przekroju widać średnicę $2r$, w połówce – promień $r$.'
  - id: powierzchnia-boczna
    name: Powierzchnia boczna
    text: 'Po rozcięciu wzdłuż tworzącej – wycinek koła o promieniu $l$ i kącie $\gamma = \frac{r}{l} \cdot 360^\circ$.'
  - id: obliczenia
    name: Rachunek
    text: 'Liczony z wysokości i kąta rozwarcia.'
```

**Przekrój osiowy stożka** to **trójkąt równoramienny** o podstawie $2r$, ramionach długości $l$ i wysokości $H$. Zwróć szczególną uwagę na **dwa różne kąty** w tym przekroju:
- **kąt nachylenia tworzącej do płaszczyzny podstawy** ($\beta$) – leży przy podstawie trójkąta równoramiennego,
- **kąt rozwarcia stożka** ($2\alpha$) – to **cały** kąt przy wierzchołku przekroju osiowego! Kiedy wyciągasz jedną połówkę (trójkąt prostokątny o bokach $r$, $H$, $l$), przy wierzchołku dostajesz **połowę kąta rozwarcia**, czyli $\alpha$, przy czym zawsze $\alpha + \beta = 90^\circ$.

```text
   Przekrój osiowy stożka:           Rozwinięcie powierzchni bocznej (wycinek koła):

              S                                       S
             /|\                                     / \
           α/ | \α    <- cały kąt przy S           l/ γ \l    <- promień wycinka to l!
          l/  |  \l      to kąt rozwarcia 2α       /     \
          /   |H  \                               /       \
         / β  |90° \                             '-.     .-'
        A-----+-----B                               '---'
           r  O  r                             łuk ma długość 2πr
                                               (bo owijał podstawę stożka!)
```

### Głębokie „dlaczego?”: Skąd się bierze wzór na pole boczne stożka Pb = πrl?

Gdy rozcinasz papierową czapeczkę (stożek) wzdłuż jednej tworzącej $l$ i rozkładasz ją płasko na stole, każdy punkt brzegu podstawy był odległy od czubka $S$ dokładnie o $l$. Na płaskiej kartce wszystkie te punkty tworzą więc łuk **wycinka koła o promieniu $l$**.

```derivation
title: 'Wyprowadzenie wzoru na pole boczne stożka $P_b = \pi r l$ oraz kąt rozwinięcia $\gamma$'
intro: 'Rozłożona powierzchnia boczna to wycinek koła o promieniu $l$, którego łuk ma długość równą obwodowi podstawy stożka ($2\pi r$).'
steps:
  - label: 'Krok 1 – Wymiary całego dużego koła o promieniu $l$'
    text: 'Pełne koło o promieniu równym tworzącej $l$ ma pole $P_{\text{koła}} = \pi l^2$ oraz obwód:'
    eq: 'L_{\text{koła}} = 2\pi l'
    op: 'Obliczamy, jaką częścią pełnego koła jest nasz wycinek'
    why: 'Dzielimy długość łuku naszego wycinka ($2\pi r$) przez obwód całego dużego koła ($2\pi l$).'
  - label: 'Krok 2 – Ułamek pełnego koła'
    eq: '\frac{L_{\text{łuku}}}{L_{\text{koła}}} = \frac{2\pi r}{2\pi l}'
    op: 'Skracamy wspólny czynnik $2\pi$ w liczniku i mianowniku'
    why: 'Czynnik $2\pi$ występuje u góry i na dole, więc stosunek zależy wyłącznie od $r$ i $l$.'
  - eq: '\frac{2\pi r}{2\pi l} = \frac{r}{l}'
    op: 'Mnożymy pole całego dużego koła ($\pi l^2$) przez ten ułamek'
    why: 'Pole wycinka stanowi taką samą część pola całego koła, jaką część jego obwodu stanowi łuk wycinka.'
  - label: 'Krok 3 – Pole powierzchni bocznej stożka'
    eq: 'P_b = \frac{r}{l} \cdot \pi l^2'
    op: 'Skracamy czynnik $l$ z mianownika z jednym czynnikiem z $l^2$'
    why: 'Tworząca $l > 0$, więc możemy skrócić $\frac{l^2}{l} = l$.'
  - eq: 'P_b = \pi r l'
    op: 'Analogicznie wyznaczamy kąt środkowy $\gamma$ rozłożonego wycinka'
    why: 'Skoro wycinek stanowi ułamek $\frac{r}{l}$ całego koła ($360^\circ$), jego kąt środkowy to dokładnie ta sama część kąta pełnego.'
  - label: 'Krok 4 – Kąt środkowy $\gamma$ rozwiniętej powierzchni bocznej'
    eq: '\gamma = \frac{r}{l} \cdot 360^\circ'
result: 'Pole powierzchni bocznej stożka wynosi $P_b = \pi r l$, a kąt środkowy rozwiniętego wycinka to $\gamma = \frac{r}{l} \cdot 360^\circ$ – zero zgadywania i zero wkuwania na ślepo!'
```

Zauważ, jak pięknie to się zgadza z geometrią: w trójkącie prostokątnym przyprostokątna $r$ jest zawsze krótsza od przeciwprostokątnej $l$ ($r < l$), więc ułamek $\frac{r}{l}$ jest zawsze mniejszy od $1$, czyli kąt $\gamma$ jest zawsze mniejszy niż $360^\circ$! A gdy stożek ma $l = 2r$ (jego przekrój osiowy jest trójkątem równobocznym!), rozłożona powierzchnia boczna ma $\gamma = 180^\circ$ – jest dokładnym półkolem!

Objętość stożka wynosi dokładnie tyle, ile dla ostrosłupa o tej samej podstawie kołowej $\pi r^2$ i wysokości $H$ (możesz wyobrazić sobie stożek jako ostrosłup o podstawie z miliona mikroskopijnych boków):

$$
V = \frac{1}{3} \pi r^2 H
$$

Pole powierzchni całkowitej jest sumą pola podstawy i pola powierzchni bocznej:

$$
P_c = \pi r^2 + \pi r l
$$

Po wyłączeniu wspólnego czynnika $\pi r$ przed nawias otrzymujemy postać iloczynową:

$$
P_c = \pi r(r + l)
$$

## Kula i słynny nagrobek Archimedesa

**Kula** o środku $O$ i promieniu $R$ powstaje przez obrót półkola wokół jego średnicy. Powierzchnię zewnętrzną kuli nazywamy **sferą**, a największe koło powstałe z przecięcia kuli płaszczyzną przechodzącą przez jej środek to **koło wielkie** (ma promień $R$ i pole $\pi R^2$).

```callout
kind: definicja
title: Pole powierzchni i objętość kuli
text: |
  Dla kuli o promieniu $R$ pole powierzchni sfery oraz objętość wynoszą:

  $$
  P = 4\pi R^2
  $$

  $$
  V = \frac{4}{3} \pi R^3
  $$

  **Intuicja dla pola:** powierzchnia kuli odpowiada dokładnie **czterem kołom wielkim** (gdyby obrać pomarańczę na cieniutką skórkę i ułożyć ją płasko, wypełni $4$ koła o promieniu tej pomarańczy).

  **Skąd współczynnik $\frac{4}{3}$ w objętości?** Wyobraź sobie kulę złożoną z milionów maleńkich ostrosłupów o podstawach leżących na skórce sfery i wspólnych wierzchołkach w środku kuli – każdy ma wysokość $R$, więc:

  $$
  V = \frac{1}{3} \cdot P_{\text{sfery}} \cdot R
  $$

  Po podstawieniu $P_{\text{sfery}} = 4\pi R^2$:

  $$
  V = \frac{1}{3} \cdot 4\pi R^2 \cdot R = \frac{4}{3}\pi R^3
  $$
```

```scene
model: matematyka/przekroj-osiowy-i-rozwiniecie
title: Kula wpisana w walec
caption: 'Kula o promieniu $R$ dotyka obu podstaw i ściany walca o promieniu $R$ i wysokości $2R$. Przełącznik dokłada stożek o tej samej podstawie i wysokości.'
height: 440
params: { bryla: kula, licz: archimedes }
controls:
  - { id: R, label: Promień R, type: slider, min: 1, max: 5, step: 1, value: 3 }
  - { id: stozek, label: Pokaż stożek, type: toggle, value: false }
steps:
  - title: Kula w walcu
    text: 'Walec ma promień $R$ i wysokość $2R$ – kula mieści się w nim „na styk”.'
    focus: kula
    state: { R: 3, stozek: false }
  - title: Dwie trzecie objętości
    text: 'Dla $R = 3$: kula ma $\frac{4}{3}\pi \cdot 27 = 36\pi$, walec $\pi \cdot 9 \cdot 6 = 54\pi$. Stosunek $36 : 54 = 2 : 3$.'
    focus: obliczenia
    state: { R: 3, stozek: false }
  - title: Stożek, kula, walec
    text: 'Stożek o tej samej podstawie i wysokości ma $\frac{1}{3}$ objętości walca. Objętości stożka, kuli i walca mają się jak $1 : 2 : 3$.'
    state: { R: 3, stozek: true }
  - title: Twoja kolej
    text: 'Zmieniaj $R$. Objętości rosną jak $R^3$, ale stosunek $2 : 3$ się nie zmienia – dlaczego?'
    state: { R: 5, stozek: false }
parts:
  - id: kula
    name: Kula
    text: '$V = \frac{4}{3}\pi R^3$, $P = 4\pi R^2$ – tyle samo co pole boczne walca, w który jest wpisana.'
  - id: powierzchnia-boczna
    name: Walec
    text: 'Promień $R$, wysokość $2R$: $V = 2\pi R^3$, $P_c = 6\pi R^2$.'
  - id: stozek-w-walcu
    name: Stożek
    text: 'Ta sama podstawa i wysokość co walec: $V = \frac{1}{3} \cdot 2\pi R^3$.'
  - id: obliczenia
    name: Stosunki Archimedesa
    text: 'Objętości i pola kuli i walca mają się jak $2 : 3$.'
```

```callout
kind: ciekawostka
title: Dlaczego Archimedes kazał wyryć na swoim nagrobku kulę wpisaną w walec?
text: |
  Ponad $2200$ lat temu grecki matematyk Archimedes wpisał kulę o promieniu $R$ ściśle w walec o promieniu $r = R$ i wysokości $H = 2R$.

  Porównajmy ich **objętości** (dla kuli $V_{\text{kuli}} = \frac{4}{3}\pi R^3$):

  $$
  V_{\text{walca}} = \pi R^2 \cdot 2R = 2\pi R^3
  $$

  Ponieważ $2\pi R^3 = \frac{6}{3}\pi R^3$, stosunek objętości kuli do objętości walca wynosi dokładnie **$\frac{2}{3}$**.

  Jeszcze bardziej zdumiewające są **pola powierzchni** (dla kuli $P_{\text{kuli}} = 4\pi R^2$):

  $$
  P_{c,\text{walca}} = 2\pi R^2 + 2\pi R \cdot 2R = 6\pi R^2
  $$

  Stosunek ich pól powierzchni również wynosi dokładnie **$\frac{2}{3}$** (a pole kuli jest równe polu bocznemu tego walca!). Archimedes uznał ten podwójny stosunek $2 : 3$ za swoje najpiękniejsze odkrycie.
```

## Porównanie trzech brył obrotowych

| Bryła | Przekrój osiowy | Pole powierzchni bocznej $P_b$ | Pole powierzchni całkowitej $P_c$ | Objętość $V$ |
|---|---|---|---|---|
| **Walec** (promień $r$, wysokość $H$) | Prostokąt o wymiarach $2r \times H$ | $2\pi r H$ | $2\pi r^2 + 2\pi r H$ | $\pi r^2 H$ |
| **Stożek** (promień $r$, wysokość $H$, tworząca $l$) | Trójkąt równoramienny o podstawie $2r$, ramionach $l$, wysokości $H$ | $\pi r l$ | $\pi r^2 + \pi r l$ | $\frac{1}{3} \pi r^2 H$ |
| **Kula** (promień $R$) | Koło wielkie o promieniu $R$ (średnicy $2R$) | – | $4\pi R^2$ | $\frac{4}{3} \pi R^3$ |

## Jak bezbłędnie rozwiązywać zadania z brył obrotowych?

```steps
title: Cztery kroki do sukcesu z walcem, stożkiem i kulą
steps:
  - icon: ✂️
    title: Zawsze narysuj płaski przekrój osiowy!
    text: 'Walec od razu zamienia się w prostokąt $2r \times H$, a stożek w trójkąt równoramienny o podstawie $2r$ i ramionach $l$. Na płaskim przekroju wszystko widać jak na dłoni.'
  - icon: 🔍
    title: 'Uważaj na dwójki: 2r oraz 2α!'
    text: 'Sprawdź dwukrotnie, czy w zadaniu podano promień $r$, czy średnicę $2r$ (podstawę przekroju osiowego), oraz czy podano cały **kąt rozwarcia $2\alpha$** (który w trójkącie prostokątnym dzielimy na pół!), czy kąt nachylenia tworzącej $\beta$.'
  - icon: 📐
    title: Rozwiąż płaski trójkąt prostokątny
    text: 'Użyj $\sin$, $\cos$, $\operatorname{tg}$ oraz twierdzenia Pitagorasa ($r^2 + H^2 = l^2$ w stożku lub $(2r)^2 + H^2 = d^2$ w walcu), aby zdobyć brakujące wymiary.'
  - icon: 🥧
    title: Zostaw symbol π do samego końca
    text: 'Nie zastępuj liczby $\pi$ przybliżeniem $3{,}14$, dopóki treść zadania wyraźnie o to nie poprosi. Dokładny wynik z $\pi$ jest prostszy do sprawdzenia i odporny na błędy zaokrągleń.'
done: Teraz przećwicz ten schemat na dwóch pełnych przykładach!
```

## Przykłady rozwiązane krok po kroku

### Przykład 1: Przekątna przekroju osiowego walca

**Zadanie:** Przekątna przekroju osiowego walca ma długość $d = 12$ i jest nachylona do płaszczyzny podstawy pod kątem $\alpha = 30^\circ$. Oblicz objętość $V$ oraz pole powierzchni całkowitej $P_c$ tego walca.

```derivation
title: 'Przykład 1 – Przekątna przekroju osiowego walca'
intro: 'Przekrój osiowy walca to prostokąt o podstawie $2r$, wysokości $H$ i przekątnej $d = 12$. W trójkącie prostokątnym utworzonym przez podstawę $2r$, wysokość $H$ i przekątną $12$ kąt $30^\circ$ leży przy podstawie $2r$.'
steps:
  - label: 'Krok 1 – Wysokość walca $H$'
    eq: '\sin 30^\circ = \frac{H}{12}'
    op: 'Podstawiamy $\sin 30^\circ = \frac{1}{2}$'
    why: 'Wysokość $H$ leży naprzeciwko kąta $30^\circ$, dlatego wiąże ją z przeciwprostokątną $12$ funkcja sinus.'
  - eq: '\frac{1}{2} = \frac{H}{12}'
    op: 'Mnożymy obie strony przez $12$'
    why: 'Wyznaczamy wysokość walca $H$.'
  - eq: 'H = 6'
    op: 'Wyznaczamy średnicę podstawy $2r$ za pomocą funkcji cosinus'
    why: 'Podstawa przekroju ($2r$) leży przy kącie $30^\circ$ – łączy ją z przekątną funkcja cosinus.'
  - label: 'Krok 2 – Promień podstawy $r$'
    eq: '\cos 30^\circ = \frac{2r}{12}'
    op: 'Podstawiamy $\cos 30^\circ = \frac{\sqrt{3}}{2}$'
    why: 'Uwaga na pułapkę: szerokość przekroju osiowego to średnica $2r$, a nie sam promień $r$.'
  - eq: '\frac{\sqrt{3}}{2} = \frac{2r}{12}'
    op: 'Mnożymy obie strony przez $12$'
    why: 'Wyznaczamy długość średnicy $2r$.'
  - eq: '2r = 6\sqrt{3}'
    op: 'Dzielimy obie strony przez $2$'
    why: 'Przechodzimy ze średnicy $2r$ na szukany promień podstawy $r$.'
  - eq: 'r = 3\sqrt{3}'
    note: 'Kontrola z Pitagorasa: $(6\sqrt{3})^2 + 6^2 = 108 + 36 = 144$, czyli dokładnie $12^2$.'
    op: 'Obliczamy objętość walca ze wzoru $V = \pi r^2 H$'
    why: 'Znamy już oba wymiary walca: $r = 3\sqrt{3}$ oraz $H = 6$.'
  - label: 'Krok 3 – Objętość walca $V$'
    text: 'Najpierw podnosimy promień do kwadratu: $(3\sqrt{3})^2 = 27$.'
    eq: 'V = \pi \cdot 27 \cdot 6 = 162\pi'
    op: 'Obliczamy pole powierzchni całkowitej ze wzoru $P_c = 2\pi r^2 + 2\pi r H$'
    why: 'Sumujemy pola obu okrągłych podstaw ($2\pi r^2$) oraz pole powierzchni bocznej ($2\pi r H$).'
  - label: 'Krok 4 – Pole powierzchni całkowitej $P_c$'
    eq: 'P_c = 2\pi \cdot 27 + 2\pi \cdot 3\sqrt{3} \cdot 6'
    op: 'Wykonujemy mnożenia w obu składnikach'
    why: 'Upraszczamy osobno pole obu podstaw i pole powierzchni bocznej.'
  - eq: 'P_c = 54\pi + 36\sqrt{3}\pi'
    op: 'Wyłączamy wspólny czynnik $18\pi$ przed nawias'
    why: 'Liczby $54$ i $36$ mają wspólny dzielnik $18$, co daje zwartą, elegancką postać wyniku.'
  - eq: 'P_c = 18\pi(3 + 2\sqrt{3})'
result: 'Walec ma objętość $V = 162\pi$ oraz pole powierzchni całkowitej $P_c = 18\pi(3 + 2\sqrt{3})$.'
```

### Przykład 2: Stożek z danym kątem rozwarcia i jego rozwinięcie

**Zadanie:** Kąt rozwarcia stożka wynosi $60^\circ$, a jego wysokość ma długość $H = 6\sqrt{3}$. Oblicz objętość $V$, pole powierzchni całkowitej $P_c$ oraz kąt środkowy $\gamma$ wycinka koła otrzymanego po rozwinięciu powierzchni bocznej tego stożka.

```derivation
title: 'Przykład 2 – Stożek o kącie rozwarcia 60° i jego rozwinięcie'
intro: 'Skoro **cały** kąt rozwarcia to $2\alpha = 60^\circ$, to w połówce przekroju osiowego (trójkącie prostokątnym o bokach $r$, $H$, $l$) kąt przy wierzchołku wynosi $\alpha = 30^\circ$ (a kąt przy podstawie $\beta = 60^\circ$).'
steps:
  - label: 'Krok 1 – Promień podstawy $r$'
    eq: '\operatorname{tg} 30^\circ = \frac{r}{H}'
    op: 'Podstawiamy $\operatorname{tg} 30^\circ = \frac{\sqrt{3}}{3}$ oraz $H = 6\sqrt{3}$'
    why: 'Promień $r$ leży naprzeciwko kąta $\alpha = 30^\circ$, a wysokość $H$ przy tym kącie – wiąże je funkcja tangens.'
  - eq: '\frac{\sqrt{3}}{3} = \frac{r}{6\sqrt{3}}'
    op: 'Mnożymy obie strony przez $6\sqrt{3}$'
    why: 'Iloczyn $\sqrt{3} \cdot \sqrt{3} = 3$ od razu skraca się z mianownikiem $3$.'
  - eq: 'r = \frac{6\sqrt{3} \cdot \sqrt{3}}{3} = 6'
    op: 'Wyznaczamy tworzącą stożka $l$ z funkcji sinus'
    why: 'Promień $r$ leży naprzeciwko kąta $30^\circ$, a tworząca $l$ jest przeciwprostokątną.'
  - label: 'Krok 2 – Tworząca stożka $l$'
    eq: '\sin 30^\circ = \frac{r}{l}'
    op: 'Podstawiamy $\sin 30^\circ = \frac{1}{2}$ oraz $r = 6$'
    why: 'W trójkącie o kącie $30^\circ$ przeciwprostokątna jest dokładnie dwukrotnie dłuższa od przyprostokątnej naprzeciw tego kąta.'
  - eq: '\frac{1}{2} = \frac{6}{l}'
    op: 'Wyznaczamy długość tworzącej $l$'
    why: 'Mnożymy na krzyż, otrzymując $l = 12$.'
  - eq: 'l = 12'
    note: 'Sprawdzenie z Pitagorasa: $6^2 + (6\sqrt{3})^2 = 36 + 108 = 144$, co jest równe $12^2$.'
    op: 'Obliczamy objętość stożka ze wzoru $V = \frac{1}{3}\pi r^2 H$'
    why: 'Podstawiamy wyznaczone wymiary: $r = 6$ oraz $H = 6\sqrt{3}$.'
  - label: 'Krok 3 – Objętość stożka $V$'
    eq: 'V = \frac{1}{3} \pi \cdot 6^2 \cdot 6\sqrt{3}'
    op: 'Skracamy $\frac{1}{3} \cdot 36 = 12$ i mnożymy przez $6\sqrt{3}$'
    why: 'Skrócenie ułamka przed mnożeniem upraszcza rachunki.'
  - eq: 'V = 72\sqrt{3}\pi'
    op: 'Obliczamy osobno pole podstawy $P_p$ i pole boczne $P_b$'
    why: 'Pole całkowite to suma pola koła podstawy ($\pi r^2$) oraz pola powierzchni bocznej ($\pi r l$).'
  - label: 'Krok 4 – Pole powierzchni całkowitej $P_c$'
    text: 'Pole podstawy ($P_p = \pi r^2$):'
    eq: 'P_p = \pi \cdot 6^2 = 36\pi'
    op: 'Obliczamy pole powierzchni bocznej ($P_b = \pi r l$)'
    why: 'Podstawiamy $r = 6$ oraz $l = 12$.'
  - text: 'Pole powierzchni bocznej:'
    eq: 'P_b = \pi \cdot 6 \cdot 12 = 72\pi'
    op: 'Dodajemy pole podstawy i pole boczne'
    why: 'Otrzymujemy pole powierzchni całkowitej stożka.'
  - eq: 'P_c = 36\pi + 72\pi = 108\pi'
    op: 'Obliczamy kąt środkowy $\gamma$ rozwiniętej powierzchni bocznej'
    why: 'Korzystamy ze wzoru $\gamma = \frac{r}{l} \cdot 360^\circ$.'
  - label: 'Krok 5 – Kąt środkowy rozwiniętego wycinka $\gamma$'
    eq: '\gamma = \frac{6}{12} \cdot 360^\circ = 180^\circ'
    note: 'Po rozłożeniu na płasko powierzchnia boczna tego stożka jest idealnym półkolem o promieniu $12$!'
result: 'Stożek ma objętość $V = 72\sqrt{3}\pi$, pole powierzchni całkowitej $P_c = 108\pi$, a kąt środkowy jego rozwinięcia wynosi $\gamma = 180^\circ$ (półkole).'
```

## Zadania do samodzielnego sprawdzenia

```reveal
title: 'Zadanie 1 – Od objętości kuli do jej pola powierzchni'
prompt: 'Objętość kuli wynosi $V = 288\pi\text{ cm}^3$. Oblicz promień $R$ tej kuli oraz jej pole powierzchni $P$.'
hint: 'Przyrównaj wzór $\frac{4}{3}\pi R^3$ do $288\pi$, podziel obie strony przez $\pi$, pomnóż przez $\frac{3}{4}$ i wyciągnij pierwiastek sześcienny.'
steps:
  - label: 'Krok 1 – Równanie z objętości kuli'
    text: 'Przyrównujemy wzór na objętość kuli $V = \frac{4}{3}\pi R^3$ do danej objętości $288\pi\text{ cm}^3$.'
    eq: '\frac{4}{3}\pi R^3 = 288\pi'
    op: 'Dzielimy obie strony równania przez $\pi$'
    why: 'Liczba $\pi$ jest niezerowym wspólnym czynnikiem obu stron, więc możemy ją skrócić.'
  - eq: '\frac{4}{3} R^3 = 288'
    op: 'Mnożymy obie strony przez $\frac{3}{4}$'
    why: 'Mnożenie przez odwrotność ułamka $\frac{4}{3}$ pozwala wyizolować $R^3$.'
  - eq: 'R^3 = 288 \cdot \frac{3}{4} = 216'
    note: 'Skracamy $288$ przez $4$ (otrzymując $72$), a następnie mnożymy $72 \cdot 3 = 216$.'
    op: 'Wyciągamy pierwiastek sześcienny z obu stron'
    why: 'Szukamy dodatniego promienia $R$, którego sześcian wynosi $216$ (ponieważ $6^3 = 216$).'
  - label: 'Krok 2 – Promień kuli $R$'
    eq: 'R = \sqrt[3]{216} = 6\text{ cm}'
    op: 'Podstawiamy $R = 6\text{ cm}$ do wzoru na pole powierzchni kuli ($P = 4\pi R^2$)'
    why: 'Pole sfery jest równe polu czterech kół wielkich o promieniu $R$.'
  - label: 'Krok 3 – Pole powierzchni kuli $P$'
    eq: 'P = 4\pi \cdot 6^2 = 144\pi\text{ cm}^2'
result: 'Promień kuli wynosi $R = 6\text{ cm}$, a jej pole powierzchni to $P = 144\pi\text{ cm}^2$.'
```

```reveal
title: 'Zadanie 2 – Zwijanie wycinka koła w stożek'
prompt: 'Z papierowej ćwiartki koła (wycinek o kącie środkowym $90^\circ$ i promieniu $12\text{ cm}$) zwinięto bez zakładki powierzchnię boczną stożka. Oblicz promień podstawy $r$ oraz wysokość $H$ otrzymanego stożka.'
hint: 'Promień wycinka staje się tworzącą stożka ($l = 12\text{ cm}$), a długość łuku ćwiartki koła staje się obwodem podstawy stożka ($2\pi r$). Możesz też użyć od razu proporcji $\frac{r}{l} = \frac{90^\circ}{360^\circ}$.'
steps:
  - label: 'Krok 1 – Proporcja dla wycinka koła'
    text: 'Promień wycinka staje się tworzącą stożka: $l = 12\text{ cm}$. Łuk ćwiartki koła ($90^\circ$) owija obwód podstawy stożka.'
    eq: '\frac{r}{l} = \frac{90^\circ}{360^\circ}'
    op: 'Podstawiamy $l = 12\text{ cm}$ i skracamy ułamek po prawej stronie'
    why: 'Kąt $90^\circ$ stanowi dokładnie $\frac{1}{4}$ kąta pełnego $360^\circ$.'
  - eq: '\frac{r}{12} = \frac{1}{4}'
    op: 'Mnożymy obie strony przez $12$'
    why: 'Wyznaczamy promień podstawy $r$ zwiniętego stożka.'
  - label: 'Krok 2 – Promień podstawy $r$'
    eq: 'r = 3\text{ cm}'
    op: 'Wyznaczamy wysokość stożka $H$ z twierdzenia Pitagorasa'
    why: 'W trójkącie prostokątnym $(r, H, l)$ mamy $r^2 + H^2 = l^2$, czyli $H = \sqrt{l^2 - r^2}$.'
  - label: 'Krok 3 – Wysokość stożka $H$'
    eq: 'H = \sqrt{12^2 - 3^2}'
    op: 'Podnosimy do kwadratu i odejmujemy pod pierwiastkiem'
    why: 'Obliczamy $144 - 9 = 135$.'
  - eq: 'H = \sqrt{135}'
    op: 'Wyłączamy czynnik przed znak pierwiastka'
    why: 'Rozkładamy $135 = 9 \cdot 15$, gdzie $\sqrt{9} = 3$, aby zapisać wynik w najprostszej postaci.'
  - eq: 'H = 3\sqrt{15}\text{ cm}'
result: 'Otrzymany stożek ma promień podstawy $r = 3\text{ cm}$ oraz wysokość $H = 3\sqrt{15}\text{ cm}$.'
```

## Fiszki utrwalające

```flashcards
title: Bryły obrotowe – kluczowe skojarzenia
cards:
  - { front: 'Jaką figurą jest przekrój osiowy walca i jakie ma wymiary?', back: 'Prostokąt o szerokości $2r$ (średnica podstawy!) i wysokości $H$.' }
  - { front: 'Czym różni się kąt rozwarcia stożka od kąta przy wierzchołku w trójkącie $(r, H, l)$?', back: 'Kąt rozwarcia $2\alpha$ to CAŁY kąt przy wierzchołku przekroju osiowego; w trójkącie prostokątnym $(r, H, l)$ występuje jego połowa $\alpha$.' }
  - { front: 'Dlaczego pole boczne stożka wynosi dokładnie $P_b = \pi r l$?', back: 'Rozwinięcie to wycinek koła o promieniu $l$ i łuku $2\pi r$, stanowiący część $\frac{r}{l}$ pełnego koła $\pi l^2$, więc jego pole wynosi $\frac{r}{l} \cdot \pi l^2 = \pi r l$.' }
  - { front: 'Jaki jest kąt środkowy $\gamma$ rozwiniętej powierzchni bocznej stożka?', back: '$\gamma = \frac{r}{l} \cdot 360^\circ$. Gdy przekrój osiowy jest trójkątem równobocznym ($l = 2r$), rozwinięcie jest półkolem ($\gamma = 180^\circ$).' }
  - { front: 'Jaki jest stosunek objętości (i pól całkowitych) kuli wpisanej w walec do tego walca?', back: 'Dokładnie $2 : 3$ (odkrycie Archimedesa: $V_{\text{kuli}} = \frac{4}{3}\pi R^3$, $V_{\text{walca}} = 2\pi R^3$; $P_{\text{kuli}} = 4\pi R^2$, $P_{c,\text{walca}} = 6\pi R^2$).' }
```

## Sprawdź się

```quiz
title: Quiz – walec, stożek i kula
questions:
  - question: 'Przekrój osiowy walca jest kwadratem o polu $64\text{ cm}^2$. Ile wynosi objętość tego walca?'
    options:
      - text: '$128\pi\text{ cm}^3$'
        correct: true
      - text: '$512\pi\text{ cm}^3$'
        feedback: 'Uwaga na klasyczną pułapkę! Bok kwadratu wynosi $8\text{ cm}$, czyli tyle ma wysokość i **średnica** podstawy – zatem promień to tylko $4\text{ cm}$, a nie $8\text{ cm}$!'
      - text: '$64\pi\text{ cm}^3$'
        feedback: 'Pole przekroju to $2r \cdot H$, natomiast w objętości walca $V = \pi r^2 H$ podnosimy promień $4\text{ cm}$ do kwadratu i mnożymy przez $\pi$ oraz wysokość $8\text{ cm}$.'
    explanation: |
      Kwadrat o polu $64\text{ cm}^2$ ma bok długości $8\text{ cm}$, więc wysokość walca wynosi $H = 8\text{ cm}$, a średnica podstawy:

      $$
      2r = 8\text{ cm}
      $$

      Dzielimy przez $2$, aby wyznaczyć promień podstawy:

      $$
      r = 4\text{ cm}
      $$

      Podstawiamy do wzoru na objętość walca:

      $$
      V = \pi \cdot 4^2 \cdot 8 = 128\pi\text{ cm}^3
      $$
  - question: 'Stożek ma promień podstawy $r = 5\text{ cm}$ i wysokość $H = 12\text{ cm}$. Ile wynosi jego pole powierzchni bocznej?'
    options:
      - text: '$65\pi\text{ cm}^2$'
        correct: true
      - text: '$60\pi\text{ cm}^2$'
        feedback: 'Do wzoru $P_b = \pi r l$ podstawiamy **tworzącą** $l$, a nie wysokość $H = 12$! Z trójki pitagorejskiej $(5, 12, 13)$ mamy $l = 13\text{ cm}$.'
      - text: '$130\pi\text{ cm}^2$'
        feedback: 'We wzorze na pole boczne stożka $P_b = \pi r l$ NIE ma dwójki z przodu – dla $r = 5\text{ cm}$ i $l = 13\text{ cm}$ wynik jest dwa razy mniejszy.'
    explanation: |
      Najpierw obliczamy tworzącą stożka z twierdzenia Pitagorasa ($l^2 = 5^2 + 12^2 = 169$):

      $$
      l = \sqrt{169} = 13\text{ cm}
      $$

      Następnie podstawiamy $r = 5\text{ cm}$ oraz $l = 13\text{ cm}$ do wzoru na pole boczne:

      $$
      P_b = \pi \cdot 5 \cdot 13 = 65\pi\text{ cm}^2
      $$
  - question: 'Dlaczego po rozcięciu powierzchni bocznej stożka o tworzącej $l$ i promieniu podstawy $r$ otrzymujemy pole $P_b = \pi r l$?'
    options:
      - text: 'Bo rozwinięcie jest wycinkiem koła o promieniu $l$, który stanowi ułamek $\frac{r}{l}$ pełnego koła o polu $\pi l^2$.'
        correct: true
      - text: 'Bo rozwinięcie jest trójkątem o podstawie $2\pi r$ i wysokości $H$.'
        feedback: 'Rozwinięcie powierzchni bocznej stożka ma zaokrąglony brzeg – jest wycinkiem koła o promieniu $l$, a nie trójkątem o wysokości $H$.'
      - text: 'Bo rozwinięcie jest prostokątem o bokach $\pi r$ i $l$.'
        feedback: 'Prostokątem jest rozwinięcie powierzchni bocznej walca ($2\pi r \times H$), a stożek rozwija się w wycinek koła.'
    explanation: |
      Łuk wycinka ma długość równą obwodowi podstawy stożka ($2\pi r$), a pełne koło o promieniu $l$ ma obwód $2\pi l$ i pole $\pi l^2$. Stąd:

      $$
      P_b = \frac{2\pi r}{2\pi l} \cdot \pi l^2 = \pi r l
      $$
  - question: 'Kulę wpisano ściśle w walec (jej średnica jest równa średnicy podstawy i wysokości walca). Objętość walca wynosi $90\pi\text{ cm}^3$. Ile wynosi objętość tej kuli?'
    options:
      - text: '$60\pi\text{ cm}^3$'
        correct: true
      - text: '$45\pi\text{ cm}^3$'
        feedback: 'Stosunek objętości kuli wpisanej w walec do objętości walca wynosi $\frac{2}{3}$, a nie $\frac{1}{2}$!'
      - text: '$30\pi\text{ cm}^3$'
        feedback: 'Jedną trzecią objętości walca zajmuje stożek o tej samej podstawie i wysokości, natomiast kula zajmuje dokładnie **dwie trzecie**.'
    explanation: |
      Z twierdzenia Archimedesa objętość kuli wpisanej w walec stanowi dokładnie $\frac{2}{3}$ objętości tego walca:

      $$
      V_{\text{kuli}} = \frac{2}{3} \cdot 90\pi = 60\pi\text{ cm}^3
      $$
```

## Podsumowanie

- **Przekrój osiowy to Twoja mapa 2D:** dla walca jest to prostokąt $2r \times H$, a dla stożka – trójkąt równoramienny o podstawie $2r$, ramionach $l$, wysokości $H$ i kącie rozwarcia $2\alpha$.
- **Rozwinięcie tłumaczy wzory bez wkuwania:** powierzchnia boczna walca rozwija się w prostokąt $2\pi r \times H$, a stożka – w wycinek koła o promieniu $l$ i ułamku $\frac{r}{l}$ pełnego koła, skąd wynika wzór $P_b = \pi r l$.
- **Uważaj na czynnik $2$:** średnica podstawy to $2r$, a kąt rozwarcia stożka to $2\alpha$ – w trójkącie prostokątnym $(r, H, l)$ zawsze bierzesz połowę obu tych wielkości.
- **Kula** ma pole $P = 4\pi R^2$ (cztery koła wielkie) i objętość $V = \frac{4}{3}\pi R^3$.
- **Stosunek Archimedesa $2 : 3$:** kula ściśle wpisana w walec zajmuje dokładnie $\frac{2}{3}$ jego objętości i ma dokładnie $\frac{2}{3}$ jego pola powierzchni całkowitej.
