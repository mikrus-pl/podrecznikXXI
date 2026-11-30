---
title: "Okrąg: kąty wpisane, styczne, łuki i wycinki koła"
requirements: ["IV.4", "IV.5", "IV.6"]
minutes: 50
status: szkic
goals:
  - 'zastosujesz twierdzenie o kącie środkowym i wpisanym opartych na tym samym łuku oraz własność kąta wpisanego opartego na średnicy (90°),'
  - 'wykorzystasz prostopadłość stycznej do promienia i równość odcinków stycznych poprowadzonych z jednego punktu,'
  - 'wyznaczysz promienie okręgów wpisanych i opisanych na trójkątach, kwadracie i sześciokącie foremnym,'
  - 'obliczysz długość łuku okręgu i pole wycinka koła oraz określisz wzajemne położenie prostej i okręgu oraz dwóch okręgów.'
keywords: [okrąg, kąt wpisany, kąt środkowy, styczna do okręgu, długość łuku, wycinek koła, okrąg wpisany, okrąg opisany, wzajemne położenie okręgów]
---

## Koło rowerowe, kawałek pizzy i tajemnica stolarza

Spójrz na dwa codzienne obrazy. Pierwszy: kroisz okrągłą pizzę na równe kawałki od samego środka. Każdy kawałek to **wycinek koła**, a jego chrupiący brzeg z ciasta to **łuk okręgu**. Jeśli wytniesz kawałek o kącie $60^\circ$ (czyli $\frac{1}{6}$ pełnego kąta $360^\circ$), dostaniesz dokładnie $\frac{1}{6}$ pola całej pizzy i $\frac{1}{6}$ długości całego brzegu!

Drugi obraz: dawni stolarze i kamieniarze mieli genialny sposób na sprawdzenie, czy narożnik deski ma dokładnie $90^\circ$, mając pod ręką jedynie okrągłą tarczę z zaznaczoną średnicą. Wystarczyło położyć wierzchołek kąta gdziekolwiek na krawędzi okręgu tak, aby ramiona przechodziły przez końce średnicy – **zawsze powstawał idealny kąt prosty!**

W tej lekcji poznasz komplet najważniejszych własności okręgu i koła: od kątów i stycznych, przez okręgi wpisane i opisane na wielokątach, aż po łuki, wycinki i wzajemne położenie okręgów.

```callout
kind: wskazowka
title: Chcesz odświeżyć pierwiastki, symbol prostopadłości albo wartość bezwzględną?
text: 'W zadaniach o okręgach będziemy korzystać z liczby $\pi$, pierwiastków $\sqrt{2}$ i $\sqrt{3}$ oraz z odległości między promieniami zapisywanej jako $\lvert r_1 - r_2 \rvert$. W razie potrzeby zajrzyj na minutę do lekcji [Potęgi, pierwiastki i łączenie wszystkiego w jednym wzorze](/lekcja/pp2027-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki) lub [Dziwne znaki i litery we wzorach: słownik języka matematyki](/lekcja/pp2027-lo-1-matematyka-podstawowy/podstawy-znaki-i-wzory).'
```

## Kąt środkowy i kąt wpisany oparte na tym samym łuku

Na okręgu o środku $O$ zaznacz dwa punkty $A$ i $B$ – wyznaczają one łuk $AB$. Teraz zbuduj na tym samym łuku dwa różne kąty:
- **Kąt środkowy** ($\angle AOB$): jego wierzchołek leży dokładnie w **środku okręgu $O$**, a ramiona to dwa promienie $OA$ i $OB$.
- **Kąt wpisany** ($\angle ACB$): jego wierzchołek $C$ leży **na samym okręgu**, a ramiona to dwie cięciwy $CA$ i $CB$.

```scene
model: matematyka/kat-wpisany
title: Kąt wpisany i kąt środkowy
caption: 'Przeciągaj punkty A, B i C po okręgu. Łuk AB (gruby) to łuk, na którym nie leży C – na nim opierają się oba kąty. Miary liczone z rysunku.'
height: 460
params: { tryb: katy }
controls:
  - { id: srodkowy, label: Pokaż kąt środkowy, type: toggle, value: true }
steps:
  - title: Kąt wpisany
    text: 'Punkty $A$ i $B$ wyznaczają łuk $AB$. Kąt $ACB$ ma wierzchołek **na okręgu**, a ramiona to cięciwy $CA$ i $CB$ – to kąt wpisany.'
    state: { a: 210, b: 330, c: 100, srodkowy: false }
  - title: Kąt środkowy na tym samym łuku
    text: 'Kąt $AOB$ ma wierzchołek w środku $O$, ramiona to promienie. Oparty na tym samym łuku jest **dwa razy większy**: $120^\circ = 2 \cdot 60^\circ$.'
    focus: kat-srodkowy
    state: { a: 210, b: 330, c: 100, srodkowy: true }
  - title: Przesuń wierzchołek C
    text: 'Przeciągnij $C$ po okręgu. Dopóki nie wejdzie na łuk $AB$, kąt wpisany ma ciągle $60^\circ$ – wszystkie kąty wpisane oparte na tym łuku są równe.'
    state: { a: 210, b: 330, c: 150, srodkowy: true }
  - title: Inny łuk
    text: 'Przesuń $A$ albo $B$, a zmienią się oba kąty – ale środkowy zawsze pozostaje dwa razy większy od wpisanego.'
    state: { a: 240, b: 340, c: 120, srodkowy: true }
  - title: Łuk to półokrąg
    text: 'Gdy $AB$ jest średnicą, kąt środkowy to kąt półpełny $180^\circ$, więc kąt wpisany ma $90^\circ$.'
    focus: kat-wpisany
    state: { a: 180, b: 0, c: 120, srodkowy: true }
  - title: Tajemnica stolarza
    text: 'Przesuń $C$ gdziekolwiek na okręgu – kąt oparty na średnicy zawsze jest prosty. Przycisk „AB = średnica” ustawia średnicę z każdego położenia.'
    state: { a: 180, b: 0, c: 40, srodkowy: true }
parts:
  - id: okrag
    name: Okrąg
    text: 'Punkty $A$, $B$, $C$ leżą na okręgu o środku $O$.'
  - id: srodek
    name: Środek O
    text: 'Wierzchołek kąta środkowego.'
  - id: luk
    name: Łuk AB
    text: 'Łuk, na którym **nie** leży wierzchołek $C$. Na nim opierają się oba kąty.'
  - id: kat-wpisany
    name: Kąt wpisany ACB
    text: 'Wierzchołek na okręgu, ramiona – cięciwy. Jest połową kąta środkowego opartego na tym samym łuku.'
  - id: kat-srodkowy
    name: Kąt środkowy AOB
    text: 'Wierzchołek w środku okręgu, ramiona – promienie. Może mieć więcej niż $180^\circ$, gdy łuk $AB$ jest dłuższy od półokręgu.'
  - id: punkty
    name: Punkty A, B, C
    text: 'Przeciągaj je po okręgu (co $2^\circ$). Przy końcu średnicy punkt sam się „przykleja”.'
  - id: srednica
    name: Średnica AB
    text: 'Gdy łuk $AB$ jest półokręgiem, $AB$ przechodzi przez środek $O$, a kąt wpisany ma $90^\circ$.'
```

```callout
kind: definicja
title: Twierdzenie o kącie środkowym i kącie wpisanym
text: 'Miara **kąta środkowego** jest **dwa razy większa** od miary **kąta wpisanego** opartego na tym samym łuku: $\alpha_{\text{śr}} = 2 \cdot \alpha_{\text{wp}}$. Wynikają stąd dwa natychmiastowe wnioski: **1)** wszystkie kąty wpisane oparte na tym samym łuku są sobie **równe**; **2)** **kąt wpisany oparty na średnicy (półokręgu) ma zawsze miarę $90^\circ$**, ponieważ kąt środkowy to kąt półpełny $180^\circ$, a jego połowa wynosi dokładnie $90^\circ$!'
```

Oto tajemnica stolarza ze wstępu! Gdy w zadaniu widzisz trójkąt wpisany w okrąg, którego jeden bok jest **średnicą**, od razu zaznaczaj przy trzecim wierzchołku kąt prosty $90^\circ$ – w jednej sekundzie otwiera to drogę do twierdzenia Pitagorasa i trygonometrii.

## Styczna do okręgu – koło dotykające asfaltu

```scene
model: matematyka/kat-wpisany
title: Styczna i promień
caption: 'Przeciągnij punkt styczności A po okręgu. Przełącznik dodaje punkt P i dwie styczne poprowadzone z niego do okręgu o promieniu $5$.'
height: 440
params: { tryb: styczna }
controls:
  - { id: p, label: Punkt P i dwie styczne, type: toggle, value: false }
  - { id: d, label: 'Odległość |OP|', type: slider, min: 6, max: 15, step: 0.5, value: 13 }
steps:
  - title: Jeden punkt wspólny
    text: 'Styczna dotyka okręgu dokładnie w jednym punkcie $A$ – jak koło stojące na asfalcie.'
    state: { p: false, a: 60 }
  - title: Zawsze kąt prosty
    text: 'Promień $OA$ jest prostopadły do stycznej. Przeciągnij $A$ – kąt prosty idzie razem z nim.'
    focus: kat-prosty
    state: { p: false, a: 150 }
  - title: Dwie styczne z jednego punktu
    text: 'Z punktu $P$ poza okręgiem prowadzimy dwie styczne. Odcinki $PA$ i $PB$ mają równe długości.'
    state: { p: true, d: 13 }
  - title: Trójkąt prostokątny OAP
    text: 'Kąt przy $A$ jest prosty, więc z twierdzenia Pitagorasa: $|PA|^2 = 13^2 - 5^2 = 144$, czyli $|PA| = 12$.'
    focus: odcinki-stycznych
    state: { p: true, d: 13 }
  - title: Inna odległość
    text: 'Przesuń suwak $|OP|$. Dla $|OP| = 8$ wychodzi $|PA| = \sqrt{64 - 25} = \sqrt{39} \approx 6{,}24$ – i znowu $|PA| = |PB|$.'
    state: { p: true, d: 8 }
parts:
  - id: styczna
    name: Styczna
    text: 'Prosta, która ma z okręgiem dokładnie jeden punkt wspólny.'
  - id: promien
    name: Promień do punktu styczności
    text: 'Zawsze prostopadły do stycznej.'
  - id: kat-prosty
    name: Kąt prosty
    text: 'Między promieniem a styczną – $90^\circ$. Dzięki niemu powstaje trójkąt prostokątny.'
  - id: punkt-p
    name: Punkt P
    text: 'Punkt poza okręgiem, z którego prowadzimy dwie styczne.'
  - id: odcinki-stycznych
    name: Odcinki stycznych
    text: '$|PA| = |PB| = \sqrt{|OP|^2 - r^2}$ – trójkąty $OAP$ i $OBP$ są przystające.'
```

Wyobraź sobie koło samochodu jadącego po płaskiej drodze. Okrąg koła dotyka linii asfaltu dokładnie w **jednym punkcie** – ta prosta to **styczna do okręgu**. Z tą figurą wiążą się dwie żelazne własności:

1. **Prostopadłość do promienia:** styczna jest zawsze **prostopadła do promienia** poprowadzonego do punktu styczności ($OA \perp k$, czyli $\angle OAP = 90^\circ$). Dzięki temu między środkiem okręgu $O$, punktem styczności $A$ i dowolnym punktem $P$ na stycznej zawsze tworzy się **trójkąt prostokątny**!
2. **Twierdzenie o równych odcinkach stycznych:** jeśli z punktu $P$ leżącego na zewnątrz okręgu poprowadzisz dwie styczne dotykające okręgu w punktach $A$ i $B$, to odcinki tych stycznych są równej długości:

   $$
   \lvert PA \rvert = \lvert PB \rvert
   $$

   Co więcej, półprosta $PO$ dzieli kąt $\angle APB$ na dwie równe połowy (jest jego dwusieczną), ponieważ trójkąty prostokątne $\triangle OAP$ i $\triangle OBP$ są przystające (mają wspólną przeciwprostokątną $OP$ i równe przyprostokątne będące promieniami $r$).

## Okręgi wpisane i opisane na wielokątach

Przypomnijmy najpierw dwie ważne nazwy:
- **Okrąg opisany** na wielokącie przechodzi przez wszystkie jego **wierzchołki** (jego promień oznaczamy dużą literą **$R$**).
- **Okrąg wpisany** w wielokąt leży w środku i jest **styczny do wszystkich jego boków** (jego promień oznaczamy małą literą **$r$**).

W **dowolnym trójkącie** zawsze istnieje dokładnie jeden okrąg opisany i dokładnie jeden wpisany:
- środek okręgu **opisanego** to punkt przecięcia **symetralnych boków** (każdy punkt na symetralnej jest równo oddalony od końców boku, więc ich punkt wspólny jest równo oddalony od wszystkich trzech wierzchołków!),
- środek okręgu **wpisanego** to punkt przecięcia **dwusiecznych kątów** (każdy punkt na dwusiecznej jest równo oddalony od ramion kąta, więc ich punkt wspólny jest równo oddalony od wszystkich trzech boków!).

Dla czterech najważniejszych figur geometrycznych promienie $r$ i $R$ wynikają bezpośrednio z prostych rysunków:

| figura (bok $a$) | promień okręgu wpisanego $r$ | promień okręgu opisanego $R$ | jak to zapamiętać bez wkuwania? |
|---|---|---|---|
| **trójkąt prostokątny** (boki $a, b, c$) | $r = \frac{a + b - c}{2}$ | $R = \frac{c}{2}$ | przeciwprostokątna $c$ jest średnicą okręgu opisanego! |
| **trójkąt równoboczny** ($h = \frac{a\sqrt{3}}{2}$) | $r = \frac{a\sqrt{3}}{6}$ (czyli $\frac{1}{3}h$) | $R = \frac{a\sqrt{3}}{3}$ (czyli $\frac{2}{3}h$) | środek dzieli wysokość w stosunku $2 : 1$ od wierzchołka |
| **kwadrat** | $r = \frac{a}{2}$ | $R = \frac{a\sqrt{2}}{2}$ | $r$ to połowa boku, $R$ to połowa przekątnej $a\sqrt{2}$ |
| **sześciokąt foremny** | $r = \frac{a\sqrt{3}}{2}$ | $R = a$ | dzieli się na $6$ trójkątów równobocznych o boku $a$ ($r$ to wysokość takiego trójkąta!) |

## Długość łuku okręgu i pole wycinka koła

```scene
model: matematyka/kat-wpisany
title: Kawałek pizzy – łuk i wycinek
caption: 'Suwak α ustawia kąt środkowy wycinka, suwak r – promień. Gdy kawałek mieści się w kole całkowitą liczbę razy, przerywane linie dzielą pizzę na równe części.'
height: 440
params: { tryb: wycinek }
controls:
  - { id: alfa, label: 'Kąt α', type: slider, min: 5, max: 360, step: 5, value: 60, unit: '°' }
  - { id: r, label: Promień r (cm), type: slider, min: 1, max: 20, step: 1, value: 6 }
steps:
  - title: Cała pizza
    text: 'Pełny kąt $360^\circ$: łuk to cały obwód $2\pi r = 12\pi$, a wycinek to całe koło $\pi r^2 = 36\pi$.'
    state: { alfa: 360, r: 6 }
  - title: Kawałek 60°
    text: '$60^\circ$ to $\frac{60}{360} = \frac{1}{6}$ pełnego kąta – sześć takich kawałków składa się na pizzę. Łuk to $\frac{1}{6}$ obwodu, a pole – $\frac{1}{6}$ pola koła.'
    focus: wycinek
    state: { alfa: 60, r: 6 }
  - title: Długość łuku
    text: '$l = \frac{1}{6} \cdot 2\pi \cdot 6 = 2\pi \approx 6{,}28\ \text{cm}$.'
    focus: dlugosc-luku
    state: { alfa: 60, r: 6 }
  - title: Pole wycinka
    text: '$P_w = \frac{1}{6} \cdot \pi \cdot 6^2 = 6\pi \approx 18{,}85\ \text{cm}^2$.'
    focus: pole-wycinka
    state: { alfa: 60, r: 6 }
  - title: Ćwiartka większej pizzy
    text: 'Kąt $90^\circ$ to $\frac{1}{4}$ koła. Dla $r = 10$: łuk $5\pi$, pole $25\pi$. Zmień suwaki i sprawdź inne kawałki.'
    state: { alfa: 90, r: 10 }
parts:
  - id: wycinek
    name: Wycinek koła
    text: 'Część koła między dwoma promieniami – kawałek pizzy.'
  - id: luk-wycinka
    name: Łuk
    text: 'Brzeg wycinka – część okręgu.'
  - id: ulamek
    name: Ułamek koła
    text: '$\frac{\alpha}{360^\circ}$ – jaką częścią pełnego kąta jest kąt wycinka.'
  - id: dlugosc-luku
    name: Długość łuku
    text: '$l = \frac{\alpha}{360^\circ} \cdot 2\pi r$ – ta sama część obwodu.'
  - id: pole-wycinka
    name: Pole wycinka
    text: '$P_w = \frac{\alpha}{360^\circ} \cdot \pi r^2$ – ta sama część pola koła.'
```

Cały okrąg o promieniu $r$ ma długość $L = 2\pi r$, a całe koło ma pole $P = \pi r^2$. Cały pełny obrót wokół środka to $360^\circ$. Jeśli więc wycinamy z koła kawałek (wycinek) o kącie środkowym $\alpha$, to stanowi on dokładnie część $\frac{\alpha}{360^\circ}$ całego koła!

```callout
kind: definicja
title: Długość łuku i pole wycinka koła
text: |
  Dla kąta środkowego o mierze $\alpha$ (w stopniach) w kole o promieniu $r$:

  **Długość łuku okręgu:**

  $$
  l = \frac{\alpha}{360^\circ} \cdot 2\pi r
  $$

  **Pole wycinka koła:**

  $$
  P_w = \frac{\alpha}{360^\circ} \cdot \pi r^2
  $$
```

```derivation
title: 'Przykład – Długość łuku i pole wycinka dla α = 60° i r = 6 cm'
steps:
  - label: 'Krok 1 – Jaką częścią koła jest wycinek?'
    eq: '\frac{\alpha}{360^\circ} = \frac{60^\circ}{360^\circ} = \frac{1}{6}'
    op: 'Obliczamy długość łuku jako $\frac{1}{6}$ obwodu okręgu $2\pi r$'
    why: 'Wycinek o kącie $60^\circ$ to dokładnie szósta część całego koła, więc jego łuk ma $\frac{1}{6}$ długości całego okręgu.'
  - label: 'Krok 2 – Długość łuku okręgu'
    eq: 'l = \frac{1}{6} \cdot 2\pi \cdot 6 = 2\pi\ \text{cm}'
    note: 'W przybliżeniu dziesiętnym: $l \approx 6{,}28\ \text{cm}$.'
    op: 'Obliczamy pole wycinka jako $\frac{1}{6}$ pola koła $\pi r^2$'
    why: 'Używamy tej samej części $\frac{1}{6}$, tym razem dla pola koła $\pi \cdot 6^2$.'
  - label: 'Krok 3 – Pole wycinka koła'
    eq: 'P_w = \frac{1}{6} \cdot \pi \cdot 6^2 = 6\pi\ \text{cm}^2'
    note: 'W przybliżeniu dziesiętnym: $P_w \approx 18{,}85\ \text{cm}^2$.'
result: 'Łuk ma długość **$2\pi\ \text{cm} \approx 6{,}28\ \text{cm}$**, a wycinek ma pole **$6\pi\ \text{cm}^2 \approx 18{,}85\ \text{cm}^2$**.'
```

## Wzajemne położenie prostej i okręgu oraz dwóch okręgów

```scene
model: matematyka/dwa-okregi
title: Prosta zbliża się do okręgu
caption: 'Suwak d to odległość prostej od środka okręgu, suwak r – promień. Porównaj d z r.'
height: 420
params: { tryb: prosta }
controls:
  - { id: d, label: Odległość d, type: slider, min: 0, max: 8, step: 0.5, value: 6 }
  - { id: r, label: Promień r, type: slider, min: 1, max: 6, step: 0.5, value: 4 }
steps:
  - title: Daleko od okręgu
    text: '$d = 6 > r = 4$: prosta i okrąg nie mają punktów wspólnych.'
    state: { d: 6, r: 4 }
  - title: Dotyk
    text: '$d = r = 4$: prosta jest styczna – jeden punkt wspólny.'
    state: { d: 4, r: 4 }
  - title: Przecięcie
    text: '$d = 2 < r$: prosta jest sieczną – dwa punkty wspólne.'
    state: { d: 2, r: 4 }
  - title: Przez środek
    text: '$d = 0$: prosta przechodzi przez środek i przecina okrąg na końcach średnicy.'
    state: { d: 0, r: 4 }
parts:
  - id: okrag-1
    name: Okrąg
    text: 'Okrąg o promieniu $r$.'
  - id: prosta
    name: Prosta
    text: 'Przesuwa się równolegle, gdy zmieniasz $d$.'
  - id: odleglosc
    name: Odległość d
    text: 'Najkrótszy odcinek od środka do prostej – prostopadły do niej.'
  - id: punkty-wspolne
    name: Punkty wspólne
    text: '$0$, $1$ albo $2$ – zależnie od tego, czy $d > r$, $d = r$, czy $d < r$.'
  - id: polozenie
    name: Położenie
    text: 'Nazwa położenia i porównanie $d$ z $r$.'
```

Wyobraź sobie prostą, która powoli zbliża się do okręgu o promieniu $r$. Oznaczmy przez $d$ odległość środka okręgu $O$ od tej prostej:
- gdy $d > r$: prosta i okrąg są **rozłączne** ($0$ punktów wspólnych),
- gdy $d = r$: prosta jest **styczna** do okręgu ($1$ punkt wspólny),
- gdy $d < r$: prosta jest **sieczną** okręgu ($2$ punkty wspólne).

```scene
model: matematyka/dwa-okregi
title: Dwa okręgi i dwie liczby graniczne
caption: 'Okręgi o promieniach $r_1$ i $r_2$, środki w odległości $d$. Na osi pod rysunkiem: liczby graniczne $|r_1 - r_2|$ i $r_1 + r_2$ dzielą ją na pięć położeń.'
height: 460
params: { tryb: okregi, dmax: 14 }
controls:
  - { id: d, label: Odległość środków d, type: slider, min: 0, max: 14, step: 0.5, value: 12 }
  - { id: r1, label: Promień r₁, type: slider, min: 1, max: 7, step: 0.5, value: 7 }
  - { id: r2, label: Promień r₂, type: slider, min: 1, max: 7, step: 0.5, value: 3 }
steps:
  - title: Osobno
    text: 'Promienie $7$ i $3$, odległość środków $d = 12$. Suma promieni to $10$, a $12 > 10$ – okręgi są rozłączne zewnętrznie.'
    state: { r1: 7, r2: 3, d: 12 }
  - title: Pierwszy dotyk
    text: '$d = r_1 + r_2 = 10$: okręgi są styczne zewnętrznie – jeden punkt wspólny.'
    state: { r1: 7, r2: 3, d: 10 }
  - title: Dwa punkty wspólne
    text: '$4 < d = 7 < 10$: okręgi przecinają się w dwóch punktach.'
    state: { r1: 7, r2: 3, d: 7 }
  - title: Dotyk od środka
    text: '$d = |r_1 - r_2| = 4$: mały okrąg dotyka dużego od wewnątrz – styczne wewnętrznie.'
    state: { r1: 7, r2: 3, d: 4 }
  - title: Jeden w drugim
    text: '$d = 2 < 4$: mały okrąg leży w dużym bez punktów wspólnych – rozłączne wewnętrznie.'
    state: { r1: 7, r2: 3, d: 2 }
  - title: Współśrodkowe
    text: '$d = 0$: wspólny środek. Teraz zmień promienie – liczby graniczne na osi przesuną się razem z nimi.'
    focus: os-d
    state: { r1: 7, r2: 3, d: 0 }
parts:
  - id: okrag-1
    name: Okrąg o promieniu r₁
    text: 'Pierwszy okrąg.'
  - id: okrag-2
    name: Okrąg o promieniu r₂
    text: 'Drugi okrąg – jego środek przesuwa się, gdy zmieniasz $d$.'
  - id: odleglosc
    name: Odległość środków d
    text: 'To ją porównujemy z liczbami granicznymi.'
  - id: punkty-wspolne
    name: Punkty wspólne
    text: 'Policzone z rysunku: $0$, $1$ albo $2$.'
  - id: os-d
    name: Oś odległości d
    text: 'Trójkąt pod osią pokazuje bieżące $d$, podświetlony odcinek – bieżące położenie.'
  - id: progi
    name: Liczby graniczne
    text: '$|r_1 - r_2|$ i $r_1 + r_2$. Dokładnie w nich okręgi są styczne.'
  - id: polozenie
    name: Położenie
    text: 'Nazwa położenia i liczba punktów wspólnych.'
```

A co z **dwoma okręgami** o promieniach $r_1$ i $r_2$, których środki są oddalone od siebie o $d$? Wystarczy porównać odległość środków $d$ z dwiema liczbami granicznymi: **sumą promieni** ($r_1 + r_2$) oraz **dodatnią różnicą promieni** ($\lvert r_1 - r_2 \rvert$)!

| wzajemne położenie dwóch okręgów | warunek na odległość środków $d$ | liczba punktów wspólnych |
|---|---|---|
| rozłączne zewnętrznie | $d > r_1 + r_2$ | $0$ |
| styczne zewnętrznie | $d = r_1 + r_2$ | $1$ |
| przecinające się | $\lvert r_1 - r_2 \rvert < d < r_1 + r_2$ | $2$ |
| styczne wewnętrznie | $d = \lvert r_1 - r_2 \rvert$ oraz $d > 0$ | $1$ |
| rozłączne wewnętrznie | $0 \le d < \lvert r_1 - r_2 \rvert$ | $0$ (dla $d = 0$ są współśrodkowe) |

```callout
kind: zapamietaj
title: Prosta oś dla dwóch okręgów
text: 'Jeśli masz dwa okręgi o promieniach $r_1 = 7$ i $r_2 = 3$, oblicz w głowie dwie liczby graniczne: różnicę $\lvert 7 - 3 \rvert = \mathbf{4}$ i sumę $7 + 3 = \mathbf{10}$. Gdy odległość środków $d$ wynosi dokładnie $4$ lub $10$, okręgi są styczne (wewnętrznie lub zewnętrznie). Między $4$ a $10$ – przecinają się. Poniżej $4$ – jeden siedzi w drugim. Powyżej $10$ – leżą zupełnie osobno!'
```

## Ćwiczenia praktyczne

```match
title: Dopasuj pojęcie lub własność do właściwego wzoru
pairs:
  - { left: 'Kąt środkowy wobec kąta wpisanego na tym samym łuku', right: 'Jest 2 razy większy' }
  - { left: 'Promień okręgu opisanego na trójkącie prostokątnym', right: 'R = c / 2 (połowa przeciwprostokątnej)' }
  - { left: 'Promień okręgu opisanego na sześciokącie foremnym o boku a', right: 'R = a' }
  - { left: 'Dwa okręgi o promieniach 5 i 2 w odległości środków d = 7', right: 'Styczne zewnętrznie (1 punkt wspólny)' }
  - { left: 'Dwa okręgi o promieniach 5 i 2 w odległości środków d = 4', right: 'Przecinają się (2 punkty wspólne)' }
```

```reveal
title: 'Zadanie 1: Kąt wpisany, średnica i styczna'
prompt: 'Punkty $A, B, C$ leżą na okręgu o środku $O$, przy czym odcinek $AB$ jest średnicą tego okręgu. Kąt $\angle BAC$ ma miarę $34^\circ$. Oblicz miary kątów $\angle ACB$, $\angle ABC$ oraz kąta środkowego $\angle BOC$.'
hint: 'Kąt $\angle ACB$ jest oparty na średnicy $AB$, więc ma $90^\circ$! Z sumy kątów w trójkącie policzysz $\angle ABC$, a kąt środkowy $\angle BOC$ jest oparty na tym samym łuku $BC$ co kąt wpisany $\angle BAC$.'
steps:
  - label: 'Krok 1 – Kąt wpisany oparty na średnicy'
    text: 'Kąt $\angle ACB$ jest kątem wpisanym opartym na średnicy $AB$ (półokręgu), więc jest kątem prostym:'
    eq: '\angle ACB = 90^\circ'
    op: 'Korzystamy z sumy kątów w trójkącie $ABC$ ($180^\circ$)'
    why: 'Znamy już dwa kąty trójkąta ($\angle ACB = 90^\circ$ oraz $\angle BAC = 34^\circ$), więc łatwo wyznaczymy trzeci.'
  - label: 'Krok 2 – Trzeci kąt trójkąta $ABC$'
    eq: '\angle ABC = 180^\circ - 90^\circ - 34^\circ = 56^\circ'
    op: 'Stosujemy twierdzenie o kącie środkowym i wpisanym na łuku $BC$'
    why: 'Kąt środkowy $\angle BOC$ oraz kąt wpisany $\angle BAC$ są oparte na tym samym łuku $BC$, więc kąt środkowy jest dwa razy większy.'
  - label: 'Krok 3 – Kąt środkowy $\angle BOC$'
    eq: '\angle BOC = 2 \cdot 34^\circ = 68^\circ'
result: 'Szukane miary kątów wynoszą: **$\angle ACB = 90^\circ$**, **$\angle ABC = 56^\circ$** oraz **$\angle BOC = 68^\circ$**.'
```

```reveal
title: 'Zadanie 2: Odcinek stycznej i twierdzenie Pitagorasa'
prompt: 'Punkt $P$ leży w odległości $13\ \text{cm}$ od środka okręgu o promieniu $r = 5\ \text{cm}$. Z punktu $P$ poprowadzono dwie styczne do okręgu w punktach $A$ i $B$. Oblicz długość odcinków stycznych $\lvert PA \rvert$ i $\lvert PB \rvert$.'
hint: 'Promień $OA$ jest prostopadły do stycznej $PA$, więc trójkąt $OAP$ jest prostokątny z przeciwprostokątną $\lvert OP \rvert = 13\ \text{cm}$.'
steps:
  - label: 'Krok 1 – Twierdzenie Pitagorasa w trójkącie prostokątnym $OAP$'
    text: 'Promień $OA$ jest prostopadły do stycznej $PA$, więc $\lvert OP \rvert = 13\ \text{cm}$ to przeciwprostokątna, a $\lvert OA \rvert = 5\ \text{cm}$ to przyprostokątna:'
    eq: '\lvert PA \rvert^2 + 5^2 = 13^2'
    op: 'Obliczamy kwadraty i odejmujemy $25$ od obu stron'
    why: 'Wyznaczamy nieznany kwadrat przyprostokątnej $\lvert PA \rvert^2$.'
  - eq: '\lvert PA \rvert^2 = 169 - 25 = 144'
    op: 'Wyciągamy pierwiastek kwadratowy (długość odcinka jest dodatnia)'
    why: 'Odcinek ma dodatnią długość, więc bierzemy dodatni pierwiastek z $144$.'
  - label: 'Krok 2 – Długości obu odcinków stycznych'
    eq: '\lvert PA \rvert = \sqrt{144} = 12\ \text{cm}'
    op: 'Korzystamy z twierdzenia o równych odcinkach stycznych'
    why: 'Dwie styczne poprowadzone z jednego punktu $P$ poza okręgiem zawsze wyznaczają równe odcinki do punktów styczności.'
  - eq: '\lvert PB \rvert = \lvert PA \rvert = 12\ \text{cm}'
result: 'Oba odcinki stycznych mają tę samą długość: **$\lvert PA \rvert = 12\ \text{cm}$** oraz **$\lvert PB \rvert = 12\ \text{cm}$**.'
```

```reveal
title: 'Zadanie 3: Wycinamy kawałek pizzy – łuk i pole wycinka'
prompt: 'Pizza ma średnicę $36\ \text{cm}$ i została pokrojona na $8$ równych kawałków. Oblicz kąt środkowy jednego kawałka, długość jego brzegu (łuku) oraz jego pole powierzchni (wynik zostaw z liczbą $\pi$).'
hint: 'Uwaga na pułapkę: średnica to $36\ \text{cm}$, więc promień wynosi połowę tej liczby, czyli $r = 18\ \text{cm}$!'
steps:
  - label: 'Krok 1 – Promień pizzy i kąt środkowy kawałka'
    eq: 'r = \frac{36}{2} = 18\ \text{cm}'
    op: 'Dzielimy pełny kąt $360^\circ$ przez $8$ równych kawałków'
    why: 'Każdy z ośmiu jednakowych kawałków stanowi dokładnie $\frac{1}{8}$ całego koła.'
  - eq: '\alpha = \frac{360^\circ}{8} = 45^\circ'
    op: 'Obliczamy długość łuku jako $\frac{1}{8}$ obwodu okręgu $2\pi r$'
    why: 'Ułamek $\frac{45^\circ}{360^\circ} = \frac{1}{8}$ mnożymy przez obwód koła dla $r = 18\ \text{cm}$.'
  - label: 'Krok 2 – Długość brzegu (łuku)'
    eq: 'l = \frac{1}{8} \cdot 2\pi \cdot 18'
    op: 'Mnożymy w liczniku ($2 \cdot 18 = 36$) i dzielimy przez $8$'
    why: 'Zostawiamy w wyniku dokładną liczbę $\pi$, zgodnie z treścią zadania.'
  - eq: 'l = \frac{36\pi}{8} = 4{,}5\pi\ \text{cm}'
    op: 'Obliczamy pole wycinka jako $\frac{1}{8}$ pola całego koła $\pi r^2$'
    why: 'Podstawiamy $r = 18\ \text{cm}$ do wzoru $P_w = \frac{1}{8} \cdot \pi r^2$, pamiętając że $18^2 = 324$.'
  - label: 'Krok 3 – Pole jednego kawałka (wycinka)'
    eq: 'P_w = \frac{1}{8} \cdot \pi \cdot 18^2'
    op: 'Obliczamy $18^2 = 324$ i dzielimy przez $8$'
    why: 'Dzielenie $324 : 8$ daje dokładny ułamek dziesiętny $40{,}5$.'
  - eq: 'P_w = \frac{324\pi}{8} = 40{,}5\pi\ \text{cm}^2'
result: 'Jeden kawałek ma kąt środkowy **$45^\circ$**, brzeg o długości **$4{,}5\pi\ \text{cm}$** i pole **$40{,}5\pi\ \text{cm}^2$**.'
```

```flashcards
title: Fiszki z własności okręgu i koła
cards:
  - { front: 'Gdzie leży środek okręgu opisanego, a gdzie wpisanego w trójkąt?', back: 'Opisanego – na przecięciu **symetralnych boków**. Wpisanego – na przecięciu **dwusiecznych kątów**.' }
  - { front: 'Jaki kąt tworzy styczna z promieniem poprowadzonym do punktu styczności?', back: 'Zawsze kąt prosty **$90^\circ$**.' }
  - { front: 'Ile wynoszą promienie $r$ i $R$ w kwadracie o boku $a$?', back: 'Wpisany $r = \frac{a}{2}$, opisany $R = \frac{a\sqrt{2}}{2}$.' }
  - { front: 'Kiedy dwa okręgi o promieniach $r_1, r_2$ i odległości środków $d$ przecinają się w dwóch punktach?', back: 'Gdy zachodzi warunek $\lvert r_1 - r_2 \rvert < d < r_1 + r_2$.' }
```

## Sprawdź się

```quiz
title: Sprawdź się – okrąg, kąty, styczne, łuki i położenie
questions:
  - question: 'Kąt środkowy i kąt wpisany są oparte na tym samym łuku, a ich suma wynosi $126^\circ$. Jaką miarę ma kąt wpisany?'
    options:
      - text: '$42^\circ$'
        correct: true
      - text: '$63^\circ$'
        feedback: 'Jeśli kąt wpisany to $\alpha$, to kąt środkowy wynosi $2\alpha$. Ich suma daje równanie $3\alpha = 126^\circ$, skąd $\alpha = 42^\circ$!'
      - text: '$84^\circ$'
        feedback: '$84^\circ$ to miara kąta *środkowego*, a pytanie dotyczy kąta wpisanego.'
  - question: 'Dwa okręgi mają promienie $r_1 = 8\ \text{cm}$ i $r_2 = 3\ \text{cm}$, a odległość między ich środkami wynosi $d = 5\ \text{cm}$. Jakie jest ich wzajemne położenie?'
    options:
      - text: 'Są styczne wewnętrznie.'
        correct: true
      - text: 'Są styczne zewnętrznie.'
        feedback: 'Styczność zewnętrzna wymagałaby $d = 11\ \text{cm}$ (suma promieni). Tutaj odległość $d = 5\ \text{cm}$ jest równa różnicy $\lvert 8 - 3 \rvert = 5\ \text{cm}$, czyli okręgi są styczne wewnętrznie.'
      - text: 'Przecinają się w dwóch punktach.'
        feedback: 'Do przecinania potrzeba $5 < d < 11$. Gdy $d$ jest dokładnie równe $5$, okręgi dotykają się w jednym punkcie (od wewnątrz).'
      - text: 'Są rozłączne wewnętrznie.'
        feedback: 'Rozłączne wewnętrznie byłyby dla $d < 5\ \text{cm}$.'
  - question: 'Jaką długość ma łuk okręgu o promieniu $r = 12\ \text{cm}$ odpowiadający kątowi środkowemu $120^\circ$?'
    options:
      - text: '$8\pi\ \text{cm}$'
        correct: true
      - text: '$48\pi\ \text{cm}$'
        feedback: '$48\pi\ \text{cm}^2$ to *pole wycinka* koła. Długość łuku to $\frac{1}{3}$ obwodu okręgu ($24\pi\ \text{cm}$), czyli $8\pi\ \text{cm}$.'
      - text: '$4\pi\ \text{cm}$'
        feedback: 'Pamiętaj o dwójce we wzorze na obwód okręgu: $2\pi r = 24\pi$, a $\frac{1}{3} \cdot 24\pi = 8\pi$.'
  - question: 'Trójkąt prostokątny ma przyprostokątne długości $6\ \text{cm}$ i $8\ \text{cm}$. Ile wynosi promień okręgu opisanego na tym trójkącie?'
    options:
      - text: '$5\ \text{cm}$'
        correct: true
      - text: '$10\ \text{cm}$'
        feedback: 'Z twierdzenia Pitagorasa przeciwprostokątna wynosi $10\ \text{cm}$ i jest **średnicą** okręgu opisanego. Promień to jej połowa: $R = 5\ \text{cm}$!'
      - text: '$2\ \text{cm}$'
        feedback: 'Ze wzoru $r = \frac{a + b - c}{2}$ otrzymujemy $2\ \text{cm}$ – to promień okręgu *wpisanego*, a pytanie dotyczy okręgu opisanego.'
  - question: 'Ile wynosi promień okręgu wpisanego w sześciokąt foremny o boku $a = 6\ \text{cm}$?'
    options:
      - text: '$3\sqrt{3}\ \text{cm}$'
        correct: true
      - text: '$6\ \text{cm}$'
        feedback: '$6\ \text{cm}$ to promień okręgu *opisanego* ($R = a$). Promień wpisany to wysokość trójkąta równobocznego o boku $6\ \text{cm}$, czyli $\frac{6\sqrt{3}}{2} = 3\sqrt{3}\ \text{cm}$.'
      - text: '$3\ \text{cm}$'
        feedback: '$r = \frac{a}{2}$ działa dla kwadratu, natomiast w sześciokącie foremnym liczymy $r = \frac{a\sqrt{3}}{2}$, co dla $a = 6\ \text{cm}$ daje $3\sqrt{3}\ \text{cm}$.'
```

## Podsumowanie

- **Kąt środkowy** jest dwa razy większy od **kąta wpisanego** opartego na tym samym łuku ($\alpha_{\text{śr}} = 2\alpha_{\text{wp}}$), a kąt wpisany oparty na **średnicy** ma zawsze **$90^\circ$**.
- **Styczna do okręgu** jest zawsze prostopadła do promienia w punkcie styczności, a odcinki dwóch stycznych poprowadzonych z jednego punktu poza okręgiem są równej długości ($\lvert PA \rvert = \lvert PB \rvert$).
- Środek okręgu **opisanego** na trójkącie to przecięcie **symetralnych boków**, a **wpisanego** – przecięcie **dwusiecznych kątów**. W trójkącie prostokątnym $R = \frac{c}{2}$, w kwadracie $r = \frac{a}{2}, R = \frac{a\sqrt{2}}{2}$, a w sześciokącie foremnym $R = a, r = \frac{a\sqrt{3}}{2}$.
- **Długość łuku** ($l = \frac{\alpha}{360^\circ} \cdot 2\pi r$) i **pole wycinka koła** ($P_w = \frac{\alpha}{360^\circ} \cdot \pi r^2$) to po prostu ułamek pełnego obwodu i pola koła.
- Wzajemne położenie prostej i okręgu zależy od porównania $d$ z $r$, a dwóch okręgów – od porównania odległości środków $d$ z liczbami granicznymi $\lvert r_1 - r_2 \rvert$ oraz $r_1 + r_2$.
