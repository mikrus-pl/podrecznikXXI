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
- pole powierzchni całkowitej (dwa koła podstaw plus etykieta): $P_c = 2\pi r^2 + 2\pi r H = 2\pi r(r + H)$,
- objętość (jak w każdym „równym” słupie – pole podstawy razy wysokość): $V = P_p \cdot H = \pi r^2 H$.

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

1. Gdybyśmy mieli **całe duże koło** o promieniu $l$, to jego obwód wynosiłby $2\pi l$, a jego pole wynosiłoby $\pi l^2$.
2. Nasza rozłożona czapeczka NIE jest całym kołem – jej zaokrąglony brzeg owijał kiedyś podstawę stożka, więc długość łuku wynosi dokładnie **$2\pi r$**.
3. Jaką częścią (jakim ułamkiem) całego dużego koła jest nasz wycinek? Dokładnie taką, jaką częścią obwodu $2\pi l$ jest łuk $2\pi r$:

$$
\text{ułamek pełnego koła} = \frac{\text{długość łuku}}{\text{obwód dużego koła}} = \frac{2\pi r}{2\pi l} = \frac{r}{l}
$$

4. Teraz wystarczy pomnożyć pole całego dużego koła ($\pi l^2$) przez ten ułamek – i jedna z liter $l$ magicznie się skraca!

$$
P_b = \frac{r}{l} \cdot \pi l^2 = \pi r l
$$

To wszystko – zero zgadywania i zero wkuwania na ślepo! Przy okazji dostajesz za darmo wzór na **kąt środkowy $\gamma$** rozłożonego wycinka: skoro wycinek stanowi ułamek $\frac{r}{l}$ całego koła ($360^\circ$), to:

$$
\gamma = \frac{r}{l} \cdot 360^\circ
$$

Zauważ, jak pięknie to się zgadza z geometrią: w trójkącie prostokątnym przyprostokątna $r$ jest zawsze krótsza od przeciwprostokątnej $l$ ($r < l$), więc ułamek $\frac{r}{l}$ jest zawsze mniejszy od $1$, czyli kąt $\gamma$ jest zawsze mniejszy niż $360^\circ$! A gdy stożek ma $l = 2r$ (jego przekrój osiowy jest trójkątem równobocznym!), rozłożona powierzchnia boczna ma $\gamma = \frac{1}{2} \cdot 360^\circ = 180^\circ$ – jest dokładnym półkolem!

Objętość stożka wynosi dokładnie tyle, ile dla ostrosłupa o tej samej podstawie kołowej $\pi r^2$ i wysokości $H$ (możesz wyobrazić sobie stożek jako ostrosłup o podstawie z miliona mikroskopijnych boków):

$$
V = \frac{1}{3} \pi r^2 H, \qquad P_c = \pi r^2 + \pi r l = \pi r(r + l)
$$

## Kula i słynny nagrobek Archimedesa

**Kula** o środku $O$ i promieniu $R$ powstaje przez obrót półkola wokół jego średnicy. Powierzchnię zewnętrzną kuli nazywamy **sferą**, a największe koło powstałe z przecięcia kuli płaszczyzną przechodzącą przez jej środek to **koło wielkie** (ma promień $R$ i pole $\pi R^2$).

```callout
kind: definicja
title: Pole powierzchni i objętość kuli
text: 'Dla kuli o promieniu $R$: pole powierzchni sfery wynosi $P = 4\pi R^2$, a objętość wynosi $V = \frac{4}{3} \pi R^3$. Intuicja dla pola: powierzchnia kuli odpowiada dokładnie **czterem kołom wielkim** (gdyby obrać pomarańczę na cieniutką skórkę i ułożyć ją płasko, wypełni $4$ koła o promieniu tej pomarańczy). A skąd współczynnik $\frac{4}{3}$ w objętości? Wyobraź sobie kulę złożoną z milionów maleńkich ostrosłupów o podstawach leżących na skórce sfery i wspólnych wierzchołkach w środku kuli – każdy ma wysokość $R$, więc łączna objętość to $V = \frac{1}{3} \cdot P_{\text{sfery}} \cdot R = \frac{1}{3} \cdot 4\pi R^2 \cdot R = \frac{4}{3}\pi R^3$!'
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
text: 'Ponad $2200$ lat temu grecki matematyk Archimedes wpisał kulę o promieniu $R$ ściśle w walec o promieniu $r = R$ i wysokości $H = 2R$. Obliczmy oba stosunki: objętość kuli to $\frac{4}{3}\pi R^3$, a objętość walca to $\pi R^2 \cdot 2R = 2\pi R^3 = \frac{6}{3}\pi R^3$, więc stosunek ich objętości wynosi dokładnie **$\frac{2}{3}$**! Jeszcze bardziej zdumiewające są pola powierzchni: pole kuli to $4\pi R^2$, a pole całkowite walca to $2\pi R^2 + 2\pi R \cdot 2R = 6\pi R^2$, więc stosunek ich pól powierzchni również wynosi dokładnie **$\frac{2}{3}$** (a pole kuli jest równe polu bocznemu tego walca!). Archimedes uznał ten podwójny stosunek $2 : 3$ za swoje najpiękniejsze odkrycie.'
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

**Rozwiązanie:**

1. Przekrój osiowy walca to prostokąt o podstawie **$2r$**, wysokości $H$ i przekątnej $d = 12$. W trójkącie prostokątnym utworzonym przez podstawę $2r$, wysokość $H$ i przekątną $12$ kąt $30^\circ$ leży przy podstawie $2r$:

$$
\sin 30^\circ = \frac{H}{12} \implies \frac{1}{2} = \frac{H}{12} \implies H = 6
$$

$$
\cos 30^\circ = \frac{2r}{12} \implies \frac{\sqrt{3}}{2} = \frac{2r}{12} \implies 2r = 6\sqrt{3} \implies r = 3\sqrt{3}
$$

   Zwróć uwagę na ostatnie dzielenie przez $2$: długość podstawy przekroju to $2r = 6\sqrt{3}$, więc promień podstawy wynosi $r = 3\sqrt{3}$. Sprawdźmy z Pitagorasa: $(6\sqrt{3})^2 + 6^2 = 108 + 36 = 144 = 12^2$. Zgadza się!

2. Obliczamy objętość walca (pamiętaj, że $(3\sqrt{3})^2 = 9 \cdot 3 = 27$):

$$
V = \pi r^2 H = \pi \cdot (3\sqrt{3})^2 \cdot 6 = \pi \cdot 27 \cdot 6 = 162\pi
$$

3. Obliczamy pole powierzchni całkowitej:

$$
P_c = 2\pi r^2 + 2\pi r H = 2\pi \cdot 27 + 2\pi \cdot 3\sqrt{3} \cdot 6 = 54\pi + 36\sqrt{3}\pi = 18\pi(3 + 2\sqrt{3})
$$

### Przykład 2: Stożek z danym kątem rozwarcia i jego rozwinięcie

**Zadanie:** Kąt rozwarcia stożka wynosi $60^\circ$, a jego wysokość ma długość $H = 6\sqrt{3}$. Oblicz objętość $V$, pole powierzchni całkowitej $P_c$ oraz kąt środkowy $\gamma$ wycinka koła otrzymanego po rozwinięciu powierzchni bocznej tego stożka.

**Rozwiązanie:**

1. Skoro **cały** kąt rozwarcia to $2\alpha = 60^\circ$, to w połówce przekroju osiowego (trójkącie prostokątnym o bokach $r$, $H$, $l$) kąt przy wierzchołku wynosi $\alpha = 30^\circ$ (a kąt przy podstawie $\beta = 60^\circ$).

2. Wyznaczamy promień $r$ i tworzącą $l$:

$$
\operatorname{tg} 30^\circ = \frac{r}{H} \implies \frac{\sqrt{3}}{3} = \frac{r}{6\sqrt{3}} \implies r = \frac{6\sqrt{3} \cdot \sqrt{3}}{3} = \frac{18}{3} = 6
$$

$$
\sin 30^\circ = \frac{r}{l} \implies \frac{1}{2} = \frac{6}{l} \implies l = 12
$$

   Sprawdzenie z Pitagorasa: $r^2 + H^2 = 6^2 + (6\sqrt{3})^2 = 36 + 108 = 144 = 12^2 = l^2$. Zgadza się!

3. Obliczamy objętość i pole całkowite:

$$
V = \frac{1}{3} \pi r^2 H = \frac{1}{3} \pi \cdot 6^2 \cdot 6\sqrt{3} = \frac{1}{3} \pi \cdot 36 \cdot 6\sqrt{3} = 72\sqrt{3}\pi
$$

$$
P_p = \pi r^2 = 36\pi, \qquad P_b = \pi r l = \pi \cdot 6 \cdot 12 = 72\pi
$$

$$
P_c = 36\pi + 72\pi = 108\pi
$$

4. Obliczamy kąt środkowy rozwiniętego wycinka koła:

$$
\gamma = \frac{r}{l} \cdot 360^\circ = \frac{6}{12} \cdot 360^\circ = 180^\circ
$$

   Powierzchnia boczna tego stożka po rozłożeniu na płasko jest więc idealnym **półkolem** o promieniu $12$!

## Zadania do samodzielnego sprawdzenia

```reveal
title: 'Zadanie 1: Od objętości kuli do jej pola powierzchni'
prompt: 'Objętość kuli wynosi $V = 288\pi\text{ cm}^3$. Oblicz promień $R$ tej kuli oraz jej pole powierzchni $P$.'
hint: 'Przyrównaj wzór $\frac{4}{3}\pi R^3$ do $288\pi$, podziel obie strony przez $\pi$, pomnóż przez $\frac{3}{4}$ i wyciągnij pierwiastek sześcienny.'
answer: |
  Z warunku na objętość kuli:
  $\frac{4}{3}\pi R^3 = 288\pi \implies \frac{4}{3} R^3 = 288 \implies R^3 = 288 \cdot \frac{3}{4} = 72 \cdot 3 = 216$.

  Ponieważ $6^3 = 216$, promień kuli wynosi $R = 6\text{ cm}$.

  Stąd pole powierzchni kuli:
  $P = 4\pi R^2 = 4\pi \cdot 6^2 = 144\pi\text{ cm}^2$.
```

```reveal
title: 'Zadanie 2: Zwijanie wycinka koła w stożek'
prompt: 'Z papierowej ćwiartki koła (wycinek o kącie środkowym $90^\circ$ i promieniu $12\text{ cm}$) zwinięto bez zakładki powierzchnię boczną stożka. Oblicz promień podstawy $r$ oraz wysokość $H$ otrzymanego stożka.'
hint: 'Promień wycinka staje się tworzącą stożka ($l = 12\text{ cm}$), a długość łuku ćwiartki koła staje się obwodem podstawy stożka ($2\pi r$). Możesz też użyć od razu proporcji $\frac{r}{l} = \frac{90^\circ}{360^\circ}$.'
answer: |
  Promień wycinka to tworząca stożka: $l = 12\text{ cm}$.
  Łuk ćwiartki koła stanowi $\frac{1}{4}$ obwodu dużego koła, więc:
  $\frac{r}{l} = \frac{90^\circ}{360^\circ} = \frac{1}{4} \implies r = \frac{12}{4} = 3\text{ cm}$.

  Wysokość stożka wyznaczamy z twierdzenia Pitagorasa:
  $H = \sqrt{l^2 - r^2} = \sqrt{12^2 - 3^2} = \sqrt{144 - 9} = \sqrt{135} = 3\sqrt{15}\text{ cm}$.
```

## Fiszki utrwalające

```flashcards
title: Bryły obrotowe – kluczowe skojarzenia
cards:
  - { front: 'Jaką figurą jest przekrój osiowy walca i jakie ma wymiary?', back: 'Prostokąt o szerokości $2r$ (średnica podstawy!) i wysokości $H$.' }
  - { front: 'Czym różni się kąt rozwarcia stożka od kąta przy wierzchołku w trójkącie $(r, H, l)$?', back: 'Kąt rozwarcia $2\alpha$ to CAŁY kąt przy wierzchołku przekroju osiowego; w trójkącie prostokątnym $(r, H, l)$ występuje jego połowa $\alpha$.' }
  - { front: 'Dlaczego pole boczne stożka wynosi dokładnie $P_b = \pi r l$?', back: 'Rozwinięcie to wycinek koła o promieniu $l$ i łuku $2\pi r$, czyli ułamek $\frac{2\pi r}{2\pi l} = \frac{r}{l}$ całego koła $\pi l^2$: $\frac{r}{l} \cdot \pi l^2 = \pi r l$.' }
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
        feedback: 'Uwaga na klasyczną pułapkę! Bok kwadratu wynosi $8\text{ cm}$, więc $H = 8\text{ cm}$, ale $2r = 8\text{ cm}$, skąd $r = 4\text{ cm}$ (a nie $8\text{ cm}$!).'
      - text: '$64\pi\text{ cm}^3$'
        feedback: 'Pole przekroju to $2r \cdot H = 64$, ale we wzorze na objętość $V = \pi r^2 H$ promień $r = 4$ podnosimy do kwadratu: $\pi \cdot 16 \cdot 8 = 128\pi$.'
    explanation: 'Kwadrat o polu $64\text{ cm}^2$ ma bok $8\text{ cm}$. Oznacza to $H = 8\text{ cm}$ oraz $2r = 8\text{ cm} \implies r = 4\text{ cm}$. Stąd $V = \pi \cdot 4^2 \cdot 8 = 128\pi\text{ cm}^3$.'
  - question: 'Stożek ma promień podstawy $r = 5\text{ cm}$ i wysokość $H = 12\text{ cm}$. Ile wynosi jego pole powierzchni bocznej?'
    options:
      - text: '$65\pi\text{ cm}^2$'
        correct: true
      - text: '$60\pi\text{ cm}^2$'
        feedback: 'Do wzoru $P_b = \pi r l$ podstawiamy **tworzącą** $l$, a nie wysokość $H = 12$! Z trójki pitagorejskiej $(5, 12, 13)$ mamy $l = 13\text{ cm}$.'
      - text: '$130\pi\text{ cm}^2$'
        feedback: 'We wzorze na pole boczne stożka NIE ma dwójki z przodu: $P_b = \pi r l = \pi \cdot 5 \cdot 13 = 65\pi\text{ cm}^2$.'
    explanation: 'Najpierw obliczamy tworzącą $l = \sqrt{5^2 + 12^2} = \sqrt{169} = 13\text{ cm}$, a następnie $P_b = \pi r l = \pi \cdot 5 \cdot 13 = 65\pi\text{ cm}^2$.'
  - question: 'Dlaczego po rozcięciu powierzchni bocznej stożka o tworzącej $l$ i promieniu podstawy $r$ otrzymujemy pole $P_b = \pi r l$?'
    options:
      - text: 'Bo rozwinięcie jest wycinkiem koła o promieniu $l$, który stanowi ułamek $\frac{r}{l}$ pełnego koła o polu $\pi l^2$.'
        correct: true
      - text: 'Bo rozwinięcie jest trójkątem o podstawie $2\pi r$ i wysokości $H$.'
        feedback: 'Rozwinięcie powierzchni bocznej stożka ma zaokrąglony brzeg – jest wycinkiem koła o promieniu $l$, a nie trójkątem o wysokości $H$.'
      - text: 'Bo rozwinięcie jest prostokątem o bokach $\pi r$ i $l$.'
        feedback: 'Prostokątem jest rozwinięcie powierzchni bocznej walca ($2\pi r \times H$), a stożek rozwija się w wycinek koła.'
    explanation: 'Łuk wycinka ma długość równą obwodowi podstawy stożka ($2\pi r$), a pełne koło o promieniu $l$ ma obwód $2\pi l$ i pole $\pi l^2$. Stąd $P_b = \frac{2\pi r}{2\pi l} \cdot \pi l^2 = \pi r l$.'
  - question: 'Kulę wpisano ściśle w walec (jej średnica jest równa średnicy podstawy i wysokości walca). Objętość walca wynosi $90\pi\text{ cm}^3$. Ile wynosi objętość tej kuli?'
    options:
      - text: '$60\pi\text{ cm}^3$'
        correct: true
      - text: '$45\pi\text{ cm}^3$'
        feedback: 'Stosunek objętości kuli wpisanej w walec do objętości walca wynosi $\frac{2}{3}$, a nie $\frac{1}{2}$!'
      - text: '$30\pi\text{ cm}^3$'
        feedback: 'Jedną trzecią objętości walca zajmuje stożek o tej samej podstawie i wysokości, natomiast kula zajmuje dokładnie **dwie trzecie**.'
    explanation: 'Z twierdzenia Archimedesa objętość kuli wpisanej w walec stanowi $\frac{2}{3}$ objętości tego walca, czyli $\frac{2}{3} \cdot 90\pi = 60\pi\text{ cm}^3$.'
```

## Podsumowanie

- **Przekrój osiowy to Twoja mapa 2D:** dla walca jest to prostokąt $2r \times H$, a dla stożka – trójkąt równoramienny o podstawie $2r$, ramionach $l$, wysokości $H$ i kącie rozwarcia $2\alpha$.
- **Rozwinięcie tłumaczy wzory bez wkuwania:** powierzchnia boczna walca rozwija się w prostokąt $2\pi r \times H$, a stożka – w wycinek koła o promieniu $l$ i ułamku $\frac{r}{l}$ pełnego koła, skąd od razu $P_b = \frac{r}{l} \cdot \pi l^2 = \pi r l$.
- **Uważaj na czynnik $2$:** średnica podstawy to $2r$, a kąt rozwarcia stożka to $2\alpha$ – w trójkącie prostokątnym $(r, H, l)$ zawsze bierzesz połowę obu tych wielkości.
- **Kula** ma pole $P = 4\pi R^2$ (cztery koła wielkie) i objętość $V = \frac{4}{3}\pi R^3$.
- **Stosunek Archimedesa $2 : 3$:** kula ściśle wpisana w walec zajmuje dokładnie $\frac{2}{3}$ jego objętości i ma dokładnie $\frac{2}{3}$ jego pola powierzchni całkowitej.
