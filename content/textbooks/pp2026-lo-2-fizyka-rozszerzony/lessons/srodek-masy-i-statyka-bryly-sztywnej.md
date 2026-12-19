---
title: "Środek masy, moment siły i równowaga bryły sztywnej"
requirements: ["III.1", "III.2", "III.3"]
minutes: 50
status: recenzja
goals:
  - wyznaczysz położenie środka masy układu punktów materialnych na osi i na płaszczyźnie oraz dla prostych figur jednorodnych,
  - obliczysz ramię siły i moment siły ze znakiem dla sił działających pod dowolnym kątem względem wybranej osi obrotu,
  - sformułujesz i zastosujesz oba warunki równowagi statycznej bryły sztywnej w zadaniach z belkami, drabinami i wysięgnikami,
  - dobierzesz dogodną oś obrotu tak, aby wyeliminować nieznane siły reakcji i rozwiązać układ równań statyki bez zbędnych rachunków.
keywords: [środek masy, bryła sztywna, ramię siły, moment siły, warunki równowagi, statyka, reakcja podpory, drabina, równowaga obrotowa]
---

## Dlaczego klamkę montuje się jak najdalej od zawiasów?

Spróbuj otworzyć ciężkie drzwi, popychając je palcem tuż obok zawiasów. Taki ruch wymaga przyłożenia zaskakująco dużej siły, a skrzydło drzwi ledwo drgnie. Gdy jednak przyłożysz znacznie mniejszą siłę do klamki po przeciwnej stronie skrzydła, drzwi otwierają się lekko i płynnie. Ta sama siła wywołuje zupełnie inny skutek obrotowy w zależności od tego, **w którym miejscu** i **pod jakim kątem** działa na ciało.

W pierwszej klasie opisywaliśmy ciała za pomocą modelu **punktu materialnego** – całą masę skupialiśmy w jednym punkcie i nie pytaliśmy, czy ciało się obraca. W przypadku otwieranych drzwi, mostu opartego na filarach czy drabiny opartej o ścianę taki model przestaje wystarczać. Dwie przeciwnie skierowane siły o równych wartościach, działające wzdłuż różnych prostych, dają zerową siłę wypadkową, a mimo to gwałtownie obracają kierownicę samochodu albo przewracają drabinę.

W tej lekcji przechodzimy od punktu materialnego do **bryły sztywnej**. Nauczysz się wyznaczać jej środek masy, obliczać moment siły oraz korzystać z dwóch warunków statyki, które gwarantują, że most, belka i drabina pozostaną bezpiecznie w równowadze.

```recap
title: Zanim zaczniesz – odśwież wektory, tarcie i trygonometrię
prompt: Jeśli któreś z wcześniejszych pojęć wymaga szybkiego przypomnienia, otwórz wybraną kartę.
tabs:
  - label: Wektory i składowe
    text: 'Każdą siłę $\vec{F}$ działającą na płaszczyźnie można rozłożyć na dwie prostopadłe składowe $F_x$ oraz $F_y$ wzdłuż wybranych osi $OX$ i $OY$. Równowaga wektorowa $\sum \vec{F} = \vec{0}$ oznacza równoczesne zerowanie się sum składowych: $\sum F_x = 0$ oraz $\sum F_y = 0$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/wektory-i-rozkladanie-na-skladowe
    linkLabel: Przypomnij rozkład wektorów na składowe
  - label: I i III zasada Newtona
    text: 'W inercjalnym układzie odniesienia, gdy siła wypadkowa działająca na punkt materialny wynosi zero ($\vec{F}_{\text{wyp}} = \vec{0}$), ciało pozostaje w spoczynku lub porusza się ruchem jednostajnym prostoliniowym. Siły akcji i reakcji mają równe wartości, wspólną prostą działania, przeciwne zwroty i są przyłożone do dwóch różnych ciał.'
    link: /lekcja/pp2026-lo-2-fizyka-podstawowy/pierwsza-i-trzecia-zasada-newtona
    linkLabel: Przypomnij I i III zasadę Newtona
  - label: Tarcie statyczne
    text: 'Tarcie statyczne $\vec{T}_s$ działa stycznie do powierzchni styku, przeciwnie do tendencji poślizgu. Jego wartość dopasowuje się do potrzeb równowagi i spełnia nierówność $0 \le T_s \le \mu_s N$, gdzie $N$ to wartość siły reakcji normalnej podłoża.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/zasady-dynamiki-tarcie-i-uklady-cial
    linkLabel: Przypomnij tarcie statyczne
  - label: Trygonometria kąta ostrego
    text: 'W trójkącie prostokątnym dla kąta ostrego $\alpha$: $\sin\alpha$ to stosunek przyprostokątnej naprzeciw kąta $\alpha$ do przeciwprostokątnej, $\cos\alpha$ to stosunek przyprostokątnej przy kącie $\alpha$ do przeciwprostokątnej, a $\tan\alpha = \frac{\sin\alpha}{\cos\alpha}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: Przypomnij sinus, cosinus i tangens
```

## Środek masy układu ciał i figur jednorodnych

Wyobraź sobie niesymetryczną miotłę albo młotek ze stalowym obuchem i lekkim drewnianym trzonkiem. Jeżeli oprzesz młotek poziomo na jednym palcu dokładnie w połowie długości trzonka, ciężki obuch natychmiast przeważy i młotek spadnie. Gdy jednak przesuniesz palec bliżej obucha, znajdziesz jedno jedyne miejsce, w którym młotek zawiśnie idealnie poziomo. Nad tym właśnie miejscem znajduje się **środek masy** całego narzędzia.

Środek masy pełni w mechanice wyjątkową rolę: jeżeli rzucisz młotek ukośnie w powietrze tak, że będzie wirował w locie, obuch i koniec trzonka zakreślą w przestrzeni złożone krzywe, lecz przy pominięciu oporu powietrza **sam środek masy porusza się po gładkiej paraboli** – dokładnie tak, jakby cała masa młotka była skupiona w tym jednym punkcie. Ponadto w jednorodnym polu grawitacyjnym (czyli w pobliżu powierzchni Ziemi, gdzie wektor przyspieszenia grawitacyjnego $\vec{g}$ ma jednakową wartość i ten sam kierunek dla wszystkich części ciała) w środku masy możemy przyłożyć wypadkową **siłę ciężkości** całej bryły $\vec{Q} = m\vec{g}$. Dlatego w jednorodnym polu grawitacyjnym środek masy nazywa się także **środkiem ciężkości**.

Jak obliczyć położenie środka masy dla układu kilku mas punktowych? Dla dwóch różnych mas punktowych środek masy leży bliżej cięższej z nich. Dla dowolnej liczby punktów jego położenie jest **średnią ważoną** współrzędnych wszystkich punktów układu, w której wagami są ich masy.

```callout
kind: definicja
title: Środek masy układu punktów materialnych
text: |
  Dla układu $n$ punktów materialnych o masach $m_1, m_2, \dots, m_n$ umieszczonych na osi $OX$ we współrzędnych $x_1, x_2, \dots, x_n$ współrzędna **środka masy** $x_{\text{SM}}$ wynosi:

  $$
  x_{\text{SM}} = \frac{m_1 x_1 + m_2 x_2 + \dots + m_n x_n}{m_1 + m_2 + \dots + m_n} = \frac{\sum_{i=1}^{n} m_i x_i}{\sum_{i=1}^{n} m_i}
  $$

  Jeżeli punkty leżą na płaszczyźnie w układzie współrzędnych $OXY$ i mają współrzędne $(x_i, y_i)$, to obie współrzędne środka masy $(x_{\text{SM}}, y_{\text{SM}})$ wyznaczamy osobno tym samym wzorem:

  $$
  x_{\text{SM}} = \frac{\sum_{i=1}^{n} m_i x_i}{\sum_{i=1}^{n} m_i}, \qquad y_{\text{SM}} = \frac{\sum_{i=1}^{n} m_i y_i}{\sum_{i=1}^{n} m_i}
  $$

  Jednostka SI: w liczniku mamy $\text{kg}\cdot\text{m}$, a w mianowniku $\text{kg}$, więc po skróceniu kilogramów otrzymujemy metr ($\text{m}$).
```

### Środek masy brył i figur jednorodnych

W przypadku ciał ciągłych i **jednorodnych** (czyli wykonanych z tego samego materiału o stałej gęstości w całej objętości) symetria pozwala od razu wskazać środek masy bez dzielenia ciała na miliony kawałków:
- dla jednorodnego pręta środek masy leży dokładnie w połowie jego długości,
- dla jednorodnego prostokąta, kwadratu, koła, walca czy kuli środek masy pokrywa się ze **środkiem geometrycznym** (np. punktem przecięcia przekątnych prostokąta, środkiem koła, połową wysokości osi symetrii walca lub środkiem kuli),
- dla jednorodnej trójkątnej płytki środek masy leży w punkcie przecięcia jej środkowych (punkt ten dzieli każdą środkową w stosunku $2:1$, licząc od wierzchołka, i leży w odległości równej $\frac{1}{3}$ wysokości od odpowiadającego jej boku).

Co ważne, **środek masy wcale nie musi leżeć wewnątrz materiału ciała**! Dla cienkiej obręczy, pierścienia, podkowy, bumerangu czy cienkościennego kątownika w kształcie litery L środek masy znajduje się w pustej przestrzeni poza tworzywem.

Gdy bryła lub płaska płytka składa się z kilku prostych części jednorodnych (np. dwóch prostokątów albo pręta z doczepionym ciężarkiem), każdą część wolno zastąpić punktem materialnym o masie tej części umieszczonym w jej własnym środku masy. A jeśli z jednorodnej płytki wycięto otwór? Pełna płytka przed wycięciem to suma części pozostałej oraz wyciętego krążka:

$$
\begin{gathered}
m_{\text{cał}} x_{\text{cał}} = m_{\text{resz}} x_{\text{resz}} + m_{\text{wyc}} x_{\text{wyc}} \\
x_{\text{resz}} = \frac{m_{\text{cał}} x_{\text{cał}} - m_{\text{wyc}} x_{\text{wyc}}}{m_{\text{cał}} - m_{\text{wyc}}}
\end{gathered}
$$

Zależność tę wygodnie stosuje się w postaci **metody masy ujemnej**: wycięty otwór traktujemy jak element o ujemnej masie $-m_{\text{wyc}}$ dodany do pełnej figury. Dla płaskich płytek o stałej grubości i gęstości masa każdej części jest wprost proporcjonalna do jej pola powierzchni ($m_i \propto S_i$), więc w ułamku stała proporcjonalności się skraca i zamiast mas można wstawiać wprost pola $S_i$.

```derivation
title: 'Przykład 1 – Środek masy pręta z ciężarkiem oraz układu trzech punktów'
intro: 'a) Na jednym końcu jednorodnego cienkiego pręta o długości $l = 1{,}20\ \text{m}$ i masie $m_1 = 2{,}0\ \text{kg}$ przymocowano mały ciężarek (traktowany jako punkt materialny) o masie $m_2 = 4{,}0\ \text{kg}$. Wyznacz położenie środka masy tego układu względem wolnego końca pręta. b) Na płaszczyźnie $OXY$ umieszczono trzy punkty materialne: $m_A = 2{,}0\ \text{kg}$ w punkcie $A(0; 0)$, $m_B = 3{,}0\ \text{kg}$ w punkcie $B(4{,}0\ \text{m}; 0)$ oraz $m_C = 5{,}0\ \text{kg}$ w punkcie $C(2{,}0\ \text{m}; 3{,}0\ \text{m})$. Wyznacz współrzędne środka masy tego układu.'
idea: 'W części a) jednorodny pręt zastępujemy masą $m_1$ skupioną w jego środku geometrycznym ($x_1 = \frac{l}{2}$), a ciężarek umieszczamy na końcu ($x_2 = l$). W części b) stosujemy wzór na średnią ważoną osobno dla współrzędnej $x_{\text{SM}}$ oraz $y_{\text{SM}}$.'
parts:
  - label: 'a) jednorodny pręt z ciężarkiem na osi OX'
    task: 'x_{\text{SM}} = \frac{m_1 x_1 + m_2 x_2}{m_1 + m_2}'
    steps:
      - text: 'Ustawiamy oś $OX$ wzdłuż pręta tak, aby wolny koniec leżał w $x = 0$, a koniec z ciężarkiem w $x_2 = l$. Środek masy samego jednorodnego pręta leży w połowie jego długości, czyli w $x_1 = \frac{l}{2}$:'
        eq: 'x_{\text{SM}} = \frac{m_1 \cdot \frac{l}{2} + m_2 \cdot l}{m_1 + m_2}'
        op: 'Wyłączamy długość pręta $l$ przed ułamek'
        why: 'Zapis symboliczny od razu pokaże, jaką częścią długości $l$ jest odległość środka masy od wolnego końca.'
      - eq: 'x_{\text{SM}} = \frac{\frac{1}{2}m_1 + m_2}{m_1 + m_2}\,l'
        op: 'Kontrolujemy jednostki i podstawiamy dane liczbowe'
        why: 'W ułamku dzielimy kilogramy przez kilogramy (czynnik bezwymiarowy), więc wynik przyjmuje jednostkę długości $l$, czyli metr ($\text{m}$).'
      - eq: '\begin{gathered} x_{\text{SM}} = \frac{\frac{1}{2} \cdot 2{,}0\ \text{kg} + 4{,}0\ \text{kg}}{2{,}0\ \text{kg} + 4{,}0\ \text{kg}} \cdot 1{,}20\ \text{m} \\ x_{\text{SM}} = \frac{1{,}0\ \text{kg} + 4{,}0\ \text{kg}}{6{,}0\ \text{kg}} \cdot 1{,}20\ \text{m} \end{gathered}'
        op: 'Obliczamy wartość ułamka i wykonujemy mnożenie'
        why: 'Ułamek $\frac{5{,}0}{6{,}0} = \frac{5}{6}$, a iloczyn $\frac{5}{6} \cdot 1{,}20\ \text{m}$ wynosi dokładnie $1{,}00\ \text{m}$.'
    final: 'x_{\text{SM}} = 1{,}00\ \text{m}'
  - label: 'b) trzy punkty materialne na płaszczyźnie OXY'
    task: '(x_{\text{SM}}, y_{\text{SM}})'
    steps:
      - text: 'Najpierw obliczamy całkowitą masę układu $M$, która pojawi się w mianowniku obu współrzędnych:'
        eq: '\begin{gathered} M = m_A + m_B + m_C \\ M = 2{,}0\ \text{kg} + 3{,}0\ \text{kg} + 5{,}0\ \text{kg} = 10{,}0\ \text{kg} \end{gathered}'
        op: 'Zapisujemy wzór na współrzędną $x_{\text{SM}}$ i podstawiamy dane'
        why: 'Współrzędna $x_{\text{SM}}$ zależy wyłącznie od mas i współrzędnych $x_i$ poszczególnych punktów.'
      - eq: '\begin{gathered} x_{\text{SM}} = \frac{m_A x_A + m_B x_B + m_C x_C}{M} \\ x_{\text{SM}} = \frac{2{,}0\ \text{kg} \cdot 0 + 3{,}0\ \text{kg} \cdot 4{,}0\ \text{m} + 5{,}0\ \text{kg} \cdot 2{,}0\ \text{m}}{10{,}0\ \text{kg}} \end{gathered}'
        op: 'Sumujemy wyrazy w liczniku i dzielimy przez $10{,}0\ \text{kg}$'
        why: 'W liczniku mamy $0 + 12{,}0 + 10{,}0 = 22{,}0\ \text{kg}\cdot\text{m}$, a po podzieleniu przez $10{,}0\ \text{kg}$ kilogramy się skracają.'
      - eq: 'x_{\text{SM}} = \frac{22{,}0\ \text{kg}\cdot\text{m}}{10{,}0\ \text{kg}} = 2{,}2\ \text{m}'
        op: 'Analogicznie obliczamy współrzędną pionową $y_{\text{SM}}$'
        why: 'Współrzędne $y_A = 0$ oraz $y_B = 0$, więc w liczniku niezerowy wkład daje wyłącznie punkt $C$.'
      - eq: '\begin{gathered} y_{\text{SM}} = \frac{m_A y_A + m_B y_B + m_C y_C}{M} \\ y_{\text{SM}} = \frac{2{,}0\ \text{kg} \cdot 0 + 3{,}0\ \text{kg} \cdot 0 + 5{,}0\ \text{kg} \cdot 3{,}0\ \text{m}}{10{,}0\ \text{kg}} \end{gathered}'
        op: 'Dzielimy $15{,}0\ \text{kg}\cdot\text{m}$ przez $10{,}0\ \text{kg}$ i zapisujemy wynik końcowy'
        why: 'Otrzymujemy dokładną wartość $y_{\text{SM}} = 1{,}5\ \text{m}$, która leży wewnątrz trójkąta $ABC$, wyraźnie bliżej najcięższego punktu $C$.'
    final: '(x_{\text{SM}}, y_{\text{SM}}) = (2{,}2\ \text{m};\; 1{,}5\ \text{m})'
result: 'Środek masy pręta z ciężarkiem leży w odległości $1{,}00\ \text{m}$ od wolnego końca (zaledwie $0{,}20\ \text{m}$ od ciężkiego końca). Środek masy układu trzech punktów ma współrzędne $(2{,}2\ \text{m};\; 1{,}5\ \text{m})$.'
```

## Bryła sztywna, ramię siły i moment siły

Pora na opis obrotów. Kiedy odkręcasz śrubę stalowym kluczem płaskim albo ustawiasz ładunek na grubym przęśle mostu, odkształcenie metalu lub betonu wynosi ułamek milimetra i w większości zagadnień statyki można je pominąć. Wprowadzamy więc podstawową idealizację tego działu – model **bryły sztywnej**.

```callout
kind: definicja
title: Model bryły sztywnej
text: |
  **Bryła sztywna** to wyidealizowany model ciała rozciągłego, w którym odległość między dowolnymi dwoma jego punktami pozostaje **ściśle stała** niezależnie od wartości działających sił. Bryła sztywna nie rozciąga się, nie ściska i nie wygina – może wykonywać wyłącznie ruch postępowy, ruch obrotowy lub ich złożenie.

  W przeciwieństwie do punktu materialnego w bryle sztywnej **punkt przyłożenia siły oraz jej prosta działania mają kluczowe znaczenie**: tę samą siłę wolno przesuwać wyłącznie wzdłuż jej własnej prostej działania, nigdy w bok na inną prostą równoległą.
```

Zobacz najpierw na prostym doświadczeniu z belką na osi, jak wartość siły i odległość od osi obrotu współpracują przy równoważeniu obrotu.

```scene
experiment: 'Zrównoważ dźwignię na dwa sposoby. Jeśli ramię jednej siły skrócisz o połowę, co trzeba zrobić z tą siłą, żeby iloczyn $Fr$ się nie zmienił?'
model: fizyka/dzwignia
title: Im dalej od osi, tym mniejsza siła
caption: 'Belka obraca się wokół osi pośrodku. Każdy odważnik waży 1 N, otwory są co 10 cm. Długość strzałki pokazuje wartość siły: żółte – lewa strona ($F_1$, $r_1$), fioletowe – prawa ($F_2$, $r_2$).'
height: 440
params: { tryb: belka, podnies: false }
controls:
  - { id: f1, label: Odważniki po lewej F₁, type: slider, min: 1, max: 10, step: 1, value: 6, unit: N }
  - { id: r1, label: Odległość od osi r₁, type: slider, min: 10, max: 60, step: 10, value: 20, unit: cm }
  - { id: f2, label: Odważniki po prawej F₂, type: slider, min: 1, max: 10, step: 1, value: 6, unit: N }
  - { id: r2, label: Odległość od osi r₂, type: slider, min: 10, max: 60, step: 10, value: 20, unit: cm }
steps:
  - title: Belka na osi
    text: 'Belka może się obracać wokół **osi obrotu** – śrubki na statywie. Po obu stronach wisi po **6 N** (sześć odważników), oba **20 cm** od osi. Wszystko jest jednakowe, więc belka stoi poziomo.'
    state: { f1: 6, r1: 20, f2: 6, r2: 20 }
  - title: Połowa odważników
    text: 'Z lewej strony zdejmujemy połowę odważników – zostają **3 N**. Prawa strona przeważa i belka się przechyla: prawy koniec opada.'
    state: { f1: 3, r1: 20, f2: 6, r2: 20 }
  - title: Dwa razy dalej
    text: 'Te same **3 N** wieszamy **dwa razy dalej** od osi – na **40 cm**. Belka wraca do równowagi! Dwa razy mniejsza siła wystarcza, gdy działa dwa razy dalej od osi.'
    state: { f1: 3, r1: 40, f2: 6, r2: 20 }
  - title: Trzy razy dalej
    text: 'A gdyby po lewej zostały tylko **2 N**? Wieszamy je **trzy razy dalej** – na **60 cm** – i znów jest równowaga.'
    state: { f1: 2, r1: 60, f2: 6, r2: 20 }
  - title: Ramię siły
    text: 'Odległość od osi do miejsca, w którym działa siła, to **ramię siły** $r$. Po lewej ramię ma 60 cm, po prawej 20 cm – trzy razy mniej. Dlatego siła po prawej musi być trzy razy większa.'
    state: { f1: 2, r1: 60, f2: 6, r2: 20 }
  - title: Twoja kolej
    text: 'Ile odważników trzeba zawiesić po lewej **30 cm** od osi, żeby zrównoważyć prawą stronę? Przesuń suwaki i sprawdź. Pod belką widzisz iloczyny siły i ramienia – porównaj je w każdej równowadze.'
    state: { f1: 1, r1: 30, f2: 6, r2: 20 }
parts:
  - id: os
    name: Oś obrotu
    text: 'Śrubka na statywie, wokół której obraca się belka. Od niej mierzymy oba ramiona.'
  - id: dzwignia
    name: Belka
    text: 'Sztywny pręt z otworami co 10 cm. Pręt, który może się obracać wokół osi, to **dźwignia**.'
  - id: sila-1
    name: Siła po lewej F₁
    text: 'Ciężar odważników zawieszonych po lewej. Każdy odważnik ma masę ok. 100 g, więc waży ok. 1 N. Im dłuższa strzałka, tym większa siła.'
  - id: sila-2
    name: Siła po prawej F₂
    text: 'Ciężar odważników zawieszonych po prawej stronie osi.'
  - id: ramie-1
    name: Ramię r₁
    text: 'Odległość od osi do miejsca, w którym wiszą lewe odważniki.'
  - id: ramie-2
    name: Ramię r₂
    text: 'Odległość od osi do miejsca, w którym wiszą prawe odważniki.'
  - id: iloczyny
    name: Siła razy ramię
    text: 'Po każdej stronie mnożymy siłę przez jej ramię. Gdy iloczyny są równe, belka jest w równowadze. Gdy nie – opada strona z większym iloczynem.'
```

**Sprawdź na modelu.** Zostaw po jednej stronie dwa odważniki. Czy po drugiej wystarczy jeden? Zanim go ustawisz, przewidź potrzebną odległość od osi.

Na poziomej belce z powyższego modelu wszystkie ciężarki ciągnęły **prostopadle** do belki. Co się jednak stanie, gdy w płaszczyźnie obrotu (czyli w płaszczyźnie prostopadłej do osi obrotu) pociągniesz klucz płaski albo klamkę **ukośnie**, pod kątem $\alpha$ do ramienia? Jeśli pociągniesz dokładnie wzdłuż klucza ($\alpha = 0^\circ$ lub $\alpha = 180^\circ$), w ogóle nie obrócisz śruby – jedynie szarpniesz ją w bok. O obrocie wokół osi przechodzącej przez punkt $O$ decyduje wyłącznie ta składowa siły $\vec{F}$, która leży w płaszczyźnie obrotu i jest **prostopadła** do wektora wodzącego $\vec{r} = \overrightarrow{OP}$ (prowadzącego od osi obrotu $O$ do punktu przyłożenia siły $P$): $F_{\perp} = F\sin\alpha$.

Ten sam wynik dostajemy z drugiej, równie użytecznej perspektywy geometrycznej: przedłużamy wektor siły $\vec{F}$ w obie strony, otrzymując **prostą działania siły**, a z punktu $O$ opuszczamy na tę prostą odcinek prostopadły. Długość tego odcinka to **ramię siły**:

$$
r_{\perp} = r\sin\alpha
$$

W obu ujęciach otrzymujemy identyczny iloczyn: $r F_{\perp} = r (F\sin\alpha) = (r\sin\alpha) F = r_{\perp} F$. Tę właśnie wielkość nazywamy **momentem siły**.

```recap
title: Narzędzie matematyczne – sinus kąta ostrego i rozwartego
prompt: W definicji momentu siły występuje czynnik $\sin\alpha$, gdzie kąt $\alpha$ może być zarówno ostry, jak i rozwarty.
tabs:
  - label: Wartości sinusa i cosinusa
    text: 'Najczęstsze wartości w zadaniach statyki: $\sin 30^\circ = \frac{1}{2}$, $\sin 45^\circ = \frac{\sqrt{2}}{2}$, $\sin 60^\circ = \frac{\sqrt{3}}{2}$, $\sin 90^\circ = 1$. Dla cosinusa: $\cos 30^\circ = \frac{\sqrt{3}}{2}$, $\cos 60^\circ = \frac{1}{2}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: Otwórz trygonometrię kąta ostrego
  - label: Kąt rozwarty i uzupełniający
    text: 'Dla dowolnego kąta $\alpha \in (0^\circ; 180^\circ)$ zachodzi tożsamość $\sin(180^\circ - \alpha) = \sin\alpha$. Oznacza to, że obliczając wartość momentu siły $M = r F\sin\alpha$, możesz wziąć albo kąt między wektorami $\vec{r}$ i $\vec{F}$, albo jego kąt przyległy (ostry) – ich sinusy są identyczne!'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/trygonometria-kata-rozwartego
    linkLabel: Otwórz trygonometrię kąta rozwartego
```

```callout
kind: definicja
title: Moment siły względem osi obrotu i konwencja znaków
text: |
  Wartość **momentu siły** $\vec{F}$ (leżącej w płaszczyźnie rysunku) względem osi obrotu przechodzącej przez punkt $O$ i prostopadłej do płaszczyzny rysunku wyraża wzór:

  $$
  M = r F \sin\alpha = r_{\perp} F = r F_{\perp}
  $$

  gdzie $r$ to odległość punktu przyłożenia siły $P$ od osi $O$, $\alpha \in [0^\circ; 180^\circ]$ to kąt między wektorem wodzącym $\vec{r} = \overrightarrow{OP}$ a wektorem siły $\vec{F}$, natomiast $r_{\perp} = r\sin\alpha$ to **ramię siły** (najkrótsza odległość osi $O$ od prostej działania siły).

  **Jednostka SI momentu siły:** niutonometr ($\text{N}\cdot\text{m}$). Uwaga: mimo że $1\ \text{N}\cdot\text{m}$ ma ten sam wymiar co $1\ \text{J}$, **momentu siły NIGDY nie zapisujemy w dżulach**, ponieważ moment siły jest miarą działania obrotowego siły, a nie skalarną pracą ani energią.

  **Konwencja znaków w zadaniach płaskich:**
  - znak **$+$** przypisujemy momentowi siły, która samodzielnie usiłuje obrócić bryłę wokół osi $O$ **przeciwnie do ruchu wskazówek zegara** (w lewo),
  - znak **$-$** przypisujemy momentowi siły, która samodzielnie usiłuje obrócić bryłę wokół osi $O$ **zgodnie z ruchem wskazówek zegara** (w prawo).
```

Zwróć uwagę na dwa skrajne przypadki wzoru $M = r F\sin\alpha$, z których będziemy korzystać w każdym zadaniu:
1. Jeżeli prosta działania siły **przechodzi przez oś obrotu $O$** (czyli $r = 0$, $\alpha = 0^\circ$ lub $\alpha = 180^\circ$), to ramię siły wynosi $r_{\perp} = 0$, a zatem **moment siły wynosi zero ($M = 0$)** – taka siła nie potrafi wywołać żadnego obrotu wokół osi $O$.
2. Jeżeli siła działa prostopadle do odcinka łączącego oś z punktem przyłożenia ($\alpha = 90^\circ$), to $\sin 90^\circ = 1$ i moment siły osiąga największą możliwą wartość $M = rF$.

## Dwa warunki równowagi statycznej bryły sztywnej

Aby spoczywająca bryła sztywna pozostała w całkowitym bezruchu – czyli nie przesunęła się ani o milimetr **oraz** nie zaczęła się obracać – muszą być spełnione równocześnie **dwa niezależne warunki**.

```callout
kind: definicja
title: Warunki równowagi statycznej bryły sztywnej (układ płaski)
text: |
  Spoczywająca w inercjalnym układzie odniesienia bryła sztywna (poddana płaskiemu układowi sił) pozostaje w równowadze statycznej wtedy i tylko wtedy, gdy jednocześnie:

  1. **Równowaga ruchu postępowego** – wektorowa suma wszystkich sił zewnętrznych działających na bryłę wynosi zero (środek masy nie przyspiesza):
     $$
     \sum \vec{F} = \vec{0} \iff \sum F_x = 0 \quad \text{oraz} \quad \sum F_y = 0
     $$
  2. **Równowaga ruchu obrotowego** – algebraiczna suma momentów wszystkich sił zewnętrznych względem **dowolnie wybranej osi obrotu $O$** wynosi zero (bryła nie nabiera przyspieszenia kątowego):
     $$
     \sum M_O = 0
     $$
```

Dlaczego pierwszy warunek nie wystarcza? Wyobraź sobie kierownicę samochodu, na którą obie dłonie działają równymi siłami $F = 10\ \text{N}$ po przeciwnych stronach wieńca – lewa dłoń ciągnie w dół, prawa pcha w górę. Suma sił wynosi zero ($+10\ \text{N} - 10\ \text{N} = 0$), więc środek kierownicy stoi w miejscu. Jednak obie siły wytwarzają momenty o **tym samym znaku** (obie kręcą przeciwnie do wskazówek zegara!), więc $\sum M_O = 2rF \neq 0$ i kierownica obraca się gwałtownie. Taki układ dwóch równych, przeciwnie skierowanych sił o różnych prostych działania nazywamy **parą sił**.

```callout
kind: wskazowka
title: 'Złoty trik statyki: sprytny wybór osi obrotu O'
text: |
  Skoro w równowadze suma momentów sił wynosi zero względem **każdej** osi $O$ (nawet leżącej poza bryłą!), mamy pełną wolność wyboru punktu $O$.

  **Zasada mistrzowska:** wybieraj punkt $O$ dokładnie w miejscu przyłożenia **nieznanej siły reakcji** (np. na jednej z podpór belki, w zawiasie albo w punkcie styku drabiny z podłogą, gdzie działają jednocześnie aż dwie niewiadome: $N_A$ i $T_s$!). Ponieważ prosta działania tych sił przechodzi wtedy przez wybrany punkt $O$, ich ramiona wynoszą zero, więc **natychmiast znikają one z równania momentów $\sum M_O = 0$** i dostajesz proste równanie z jedną niewiadomą!
```

Zobaczmy, jak ten trik upraszcza klasyczne zadanie z belką na dwóch podporach.

```derivation
prediction:
  question: 'Chcesz od razu obliczyć reakcję podpory B. Względem którego punktu zapiszesz sumę momentów?'
  choices:
    - label: 'Względem A'
      correct: true
      feedback: 'Linia działania reakcji A przechodzi przez oś. Jej ramię jest zerowe, więc w równaniu zostaje jedna niewiadoma, $R_B L=m_b gL/2+m_s g d$.'
    - label: 'Względem B'
      correct: false
      feedback: 'Wtedy zerujesz ramię właśnie tej siły, której szukasz. Przenieś oś na drugą podporę i zobacz, który składnik znika.'
  figure:
    model: fizyka/podpory-belki
    alt: 'Zmieniaj położenie skrzyni oraz punkt liczenia momentów sił i porównuj reakcje podpór.'
title: 'Przykład 2 – Reakcje dwóch podpór pod jednorodną belką z ładunkiem'
intro: 'Dane: jednorodna pozioma belka o długości $L = 4{,}0\ \text{m}$ i masie $m_b = 20\ \text{kg}$ spoczywa końcami na dwóch pionowych podporach $A$ (lewy koniec) oraz $B$ (prawy koniec). W odległości $d = 1{,}0\ \text{m}$ od podpory $A$ postawiono skrzynię o masie $m_s = 60\ \text{kg}$. Przyjmujemy $g = 10\ \text{m/s}^2$. Wyznacz wartości pionowych sił reakcji podpór $R_A$ oraz $R_B$.'
idea: 'Rysujemy wszystkie cztery pionowe siły działające na belkę: siłę ciężkości belki $Q_b = m_b g$ w jej środku ($\frac{L}{2}$ od $A$), nacisk skrzyni $Q_s = m_s g$ w odległości $d$ od $A$ oraz skierowane w górę reakcje podpór $R_A$ i $R_B$. Wybieramy oś obrotu w podporze $A$, aby usunąć $R_A$ z równania momentów i wyznaczyć od razu $R_B$, a następnie z równowagi sił pionowych obliczamy $R_A$.'
parts:
  - label: 'a) wyznaczenie reakcji podpory B z równania momentów względem A'
    task: 'R_B = \frac{1}{2} m_b g + \frac{d}{L}\,m_s g'
    steps:
      - text: 'Względem osi przechodzącej przez lewą podporę $A$ ramię siły $R_A$ wynosi zero. Ciężar belki $Q_b$ i siła nacisku skrzyni o wartości $Q_s = m_s g$ starają się obrócić belkę zgodnie ze wskazówkami zegara ($-$), a reakcja $R_B$ przeciwnie do wskazówek zegara ($+$):'
        eq: '+R_B \cdot L - Q_b \cdot \frac{L}{2} - Q_s \cdot d = 0'
        op: 'Przenosimy wyrazy z $Q_b$ i $Q_s$ na prawą stronę i podstawiamy $Q_b = m_b g$, $Q_s = m_s g$'
        why: 'Izolujemy człon zawierający jedyną niewiadomą $R_B$ i wyrażamy ciężary przez znane masy.'
      - eq: 'R_B \cdot L = m_b g \cdot \frac{L}{2} + m_s g \cdot d'
        op: 'Dzielimy obie strony równania przez długość belki $L$'
        why: 'Otrzymujemy wzór symboliczny na reakcję $R_B$: podpora $B$ przejmuje dokładnie połowę ciężaru jednorodnej belki oraz ułamek $\frac{d}{L}$ ciężaru skrzyni.'
      - eq: 'R_B = \frac{1}{2} m_b g + \frac{d}{L}\,m_s g'
        op: 'Kontrolujemy jednostki i podstawiamy dane liczbowe'
        why: 'Iloczyn $m g$ ma jednostkę $\text{kg}\cdot\text{m/s}^2 = \text{N}$, a iloraz długości $\frac{d}{L}$ jest bezwymiarowy – oba wyrazy dają niutony.'
      - eq: '\begin{gathered} R_B = \frac{1}{2} \cdot 20\ \text{kg} \cdot 10\ \text{m/s}^2 + \frac{1{,}0\ \text{m}}{4{,}0\ \text{m}} \cdot 60\ \text{kg} \cdot 10\ \text{m/s}^2 \\ R_B = 100\ \text{N} + 0{,}25 \cdot 600\ \text{N} \end{gathered}'
        op: 'Wykonujemy mnożenie i dodawanie'
        why: '$0{,}25 \cdot 600\ \text{N} = 150\ \text{N}$, więc suma wynosi $100\ \text{N} + 150\ \text{N} = 250\ \text{N}$.'
    final: 'R_B = 250\ \text{N}'
  - label: 'b) wyznaczenie reakcji podpory A z równowagi sił pionowych'
    task: 'R_A = (m_b + m_s)g - R_B'
    steps:
      - text: 'Wszystkie siły są pionowe. Wybieramy oś $OY$ w górę i zapisujemy pierwszy warunek statyki ($\sum F_y = 0$):'
        eq: 'R_A + R_B - m_b g - m_s g = 0'
        op: 'Przenosimy znane siły na prawą stronę'
        why: 'Suma obu reakcji podpór musi równoważyć całkowity ciężar belki i skrzyni ($800\ \text{N}$).'
      - eq: 'R_A = (m_b + m_s)g - R_B'
        op: 'Podstawiamy dane liczbowe oraz wyznaczone $R_B = 250\ \text{N}$'
        why: 'Kontrola sensu fizycznego: skrzynia stoi znacznie bliżej podpory $A$, więc oczekujemy, że $R_A > R_B$.'
      - eq: '\begin{gathered} R_A = (20\ \text{kg} + 60\ \text{kg}) \cdot 10\ \text{m/s}^2 - 250\ \text{N} \\ R_A = 800\ \text{N} - 250\ \text{N} \end{gathered}'
        op: 'Wykonujemy odejmowanie i sprawdzamy wynik z momentów względem B'
        why: 'Niezależna kontrola względem podpory $B$: $-R_A \cdot 4{,}0\ \text{m} + 200\ \text{N} \cdot 2{,}0\ \text{m} + 600\ \text{N} \cdot 3{,}0\ \text{m} = -2200 + 400 + 1800 = 0\ \text{N}\cdot\text{m}$. Rachunek jest bezbłędny!'
    final: 'R_A = 550\ \text{N}'
result: 'Podpora $A$ działa na belkę siłą reakcji $R_A = 550\ \text{N}$, a dalsza od skrzyni podpora $B$ siłą $R_B = 250\ \text{N}$.'
```

## Klasyk maturalny: drabina oparta o gładką ścianę

Jednym z najsłynniejszych zadań ze statyki bryły sztywnej jest drabina oparta pod kątem $\alpha$ do poziomej chropowatej podłogi i pionowej gładkiej ściany. Dlaczego podłoga **musi** być chropowata, aby drabina nie zjechała na dół?

Spójrz na cztery siły zewnętrzne działające na jednorodną drabinę o masie $m$ i długości $L$:
1. **Siła ciężkości** $\vec{Q} = m\vec{g}$ przyłożona w środku długości drabiny ($\frac{L}{2}$), skierowana pionowo w dół.
2. **Reakcja normalna ściany** $\vec{N}_B$ w górnym punkcie styku $B$ – ponieważ ściana jest idealnie gładka (brak tarcia o ścianę), ściana potrafi pchać drabinę wyłącznie prostopadle do swojej powierzchni, czyli **poziomo od ściany**.
3. **Reakcja normalna podłogi** $\vec{N}_A$ w dolnym punkcie styku $A$, skierowana pionowo w górę.
4. **Siła tarcia statycznego podłogi** $\vec{T}_s$ w punkcie $A$ – dolny koniec drabiny usiłuje się rozjechać od ściany, więc tarcie statyczne działa **poziomo w stronę ściany** i jest jedyną siłą równoważącą pchnięcie ściany $\vec{N}_B$! Gdyby podłoga była idealnie śliska ($T_s = 0$), żadna siła nie zrównoważyłaby poziomej reakcji ściany $\vec{N}_B$ (koniecznej dla ukośnej drabiny z równowagi momentów) i drabina natychmiast by się zsunęła.

```recap
title: Narzędzie przed zadaniem z drabiną – tarcie statyczne i układy równań
prompt: W poniższym wyprowadzeniu połączymy trzy równania statyki z nierównością tarcia statycznego.
tabs:
  - label: Granica tarcia statycznego
    text: 'Równowaga zostaje zachowana tak długo, jak długo wymagana siła tarcia statycznego nie przekracza progu $T_{s,\max} = \mu_s N_A$, czyli dopóki zachodzi nierówność $T_s \le \mu_s N_A$.'
    link: /lekcja/pp2026-lo-1-fizyka-rozszerzony/zasady-dynamiki-tarcie-i-uklady-cial
    linkLabel: Przypomnij tarcie statyczne
  - label: Rozwiązywanie układu równań
    text: 'Układ trzech równań z trzema niewiadomymi ($N_A, N_B, T_s$) najłatwiej rozwiązać, gdy jedno z równań zawiera tylko jedną niewiadomą – takie uproszczenie zapewnia wybór osi obrotu w punkcie $A$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Przypomnij rozwiązywanie układów równań
```

```derivation
title: 'Przykład 3 – Minimalny współczynnik tarcia dla drabiny opartej o gładką ścianę'
intro: 'Dane: jednorodna drabina o masie $m$ i długości $L$ jest oparta o idealnie gładką pionową ścianę (po prawej stronie) oraz chropowatą poziomą podłogę, tworząc z podłogą kąt $\alpha = 60^\circ$. Wyprowadź ogólny wzór na minimalny współczynnik tarcia statycznego $\mu_{s,\min}$ między drabiną a podłogą gwarantujący równowagę, a następnie oblicz jego wartość liczbową dla $\alpha = 60^\circ$.'
idea: 'Zapisujemy równowagę sił w poziomie ($T_s = N_B$) oraz w pionie ($N_A = mg$). Następnie wybieramy oś obrotu u stóp drabiny w punkcie $A$, dzięki czemu obie niewiadome $N_A$ i $T_s$ mają zerowe ramiona. Z równania momentów względem $A$ wyznaczamy $N_B$, a warunek $T_s \le \mu_s N_A$ daje szukane $\mu_{s,\min}$.'
parts:
  - label: 'a) wyprowadzenie ogólnego wzoru na minimalny współczynnik tarcia'
    task: '\mu_{s,\min} = \frac{1}{2\tan\alpha}'
    steps:
      - text: 'Oś $OX$ obieramy poziomo w prawo (ku ścianie), a oś $OY$ pionowo w górę. Zapisujemy równowagę sił ($\sum F_x = 0$ i $\sum F_y = 0$):'
        eq: '\begin{cases} T_s - N_B = 0 \\ N_A - mg = 0 \end{cases}'
        op: 'Wyznaczamy $T_s$ oraz $N_A$ z obu równań'
        why: 'Podłoga przejmuje cały ciężar drabiny ($N_A = mg$), a tarcie statyczne musi dokładnie równoważyć poziomy nacisk ściany ($T_s = N_B$).'
      - eq: 'T_s = N_B \quad \text{oraz} \quad N_A = mg'
        op: 'Zapisujemy równanie momentów sił względem stopy drabiny (punktu A)'
        why: 'Siły $N_A$ i $T_s$ przechodzą przez punkt $A$, więc ich momenty wynoszą zero. Dla siły ciężkości $mg$ (kręcącej zgodnie ze wskazówkami zegara, znak $-$) ramię względem $A$ wynosi $r_{\perp, Q} = \frac{L}{2}\cos\alpha$. Dla poziomej siły ściany $N_B$ (kręcącej przeciwnie do wskazówek zegara, znak $+$) ramię wynosi $r_{\perp, B} = L\sin\alpha$.'
      - eq: '+N_B \cdot L\sin\alpha - mg \cdot \frac{L}{2}\cos\alpha = 0'
        op: 'Przenosimy drugi wyraz na prawą stronę i dzielimy przez długość drabiny $L > 0$'
        why: 'Długość drabiny $L$ skraca się z obu stron – kąt bezpiecznego oparcia nie zależy od tego, czy drabina ma $2\ \text{m}$, czy $5\ \text{m}$!'
      - eq: 'N_B \sin\alpha = \frac{1}{2} mg \cos\alpha'
        op: 'Dzielimy obie strony przez $\sin\alpha$ (dla $0^\circ < \alpha < 90^\circ$ zachodzi $\sin\alpha > 0$)'
        why: 'Korzystając ze związku $\frac{\cos\alpha}{\sin\alpha} = \frac{1}{\tan\alpha}$, uzyskujemy zwięzły wzór na siłę reakcji ściany $N_B$ (a tym samym na wymagane tarcie $T_s$).'
      - eq: 'T_s = N_B = \frac{mg \cos\alpha}{2\sin\alpha} = \frac{mg}{2\tan\alpha}'
        op: 'Nakładamy warunek nieprzekroczenia tarcia statycznego $T_s \le \mu_s N_A$'
        why: 'Drabina nie ześlizgnie się tylko wtedy, gdy potrzebna do równowagi siła $T_s$ nie przekroczy maksymalnego tarcia statycznego $\mu_s N_A = \mu_s mg$.'
      - eq: '\frac{mg}{2\tan\alpha} \le \mu_s mg'
        op: 'Dzielimy obie strony nierówności przez dodatni ciężar $mg > 0$'
        why: 'Zarówno masa drabiny $m$, jak i przyspieszenie $g$ skracają się całkowicie – liczy się wyłącznie kąt nachylenia $\alpha$!'
    final: '\mu_s \ge \frac{1}{2\tan\alpha} \implies \mu_{s,\min} = \frac{1}{2\tan\alpha}'
  - label: 'b) obliczenie wartości liczbowej dla kąta 60°'
    task: '\mu_{s,\min}(60^\circ)'
    steps:
      - text: 'Sprawdzamy wymiar wzoru: tangens kąta i liczba $2$ są bezwymiarowe, więc wynik jest liczbą bezwymiarową, dokładnie tak jak współczynnik tarcia $\mu_s$. Podstawiamy $\alpha = 60^\circ$ oraz $\tan 60^\circ = \sqrt{3}$:'
        eq: '\mu_{s,\min} = \frac{1}{2\tan 60^\circ} = \frac{1}{2\sqrt{3}}'
        op: 'Usuwamy niewymierność z mianownika (mnożymy licznik i mianownik przez $\sqrt{3}$)'
        why: 'Postać $\frac{\sqrt{3}}{6}$ jest standardową postacią dokładną, z której łatwo policzyć przybliżenie dziesiętne.'
      - eq: '\mu_{s,\min} = \frac{\sqrt{3}}{6} \approx \frac{1{,}732}{6}'
        op: 'Wykonujemy dzielenie i zaokrąglamy do trzech cyfr znaczących'
        why: 'Im bardziej pionowo stoi drabina (większy kąt $\alpha$, większy $\tan\alpha$), tym mniejsze tarcie wystarcza do utrzymania jej w równowadze.'
    final: '\mu_{s,\min} = \frac{\sqrt{3}}{6} \approx 0{,}289'
result: 'Minimalny współczynnik tarcia statycznego wynosi $\mu_{s,\min} = \frac{1}{2\tan\alpha}$, niezależnie od masy i długości jednorodnej drabiny. Dla kąta $\alpha = 60^\circ$ potrzeba co najmniej $\mu_{s,\min} \approx 0{,}289$.'
```

## Zadania do samodzielnego rozwiązania

Rozwiąż poniższe trzy zadania na kartce. Zawsze zaczynaj od rysunku wszystkich sił działających na bryłę oraz od świadomego wyboru osi obrotu $O$, a dopiero potem odsłoń rozwiązanie.

```reveal
title: 'Zadanie 1: Środek masy jednorodnej płytki w kształcie litery L'
prompt: 'Z jednorodnej blachy o stałej grubości wycięto figurę w kształcie litery L złożoną z dwóch prostokątów umieszczonych w pierwszej ćwiartce układu współrzędnych $OXY$ (jednostki w centymetrach): pionowego ramienia o wierzchołkach $(0; 0)$, $(20; 0)$, $(20; 40)$, $(0; 40)$ oraz poziomej stopy o wierzchołkach $(20; 0)$, $(60; 0)$, $(60; 10)$, $(20; 10)$. Wyznacz współrzędne środka masy $(x_{\text{SM}}, y_{\text{SM}})$ całej płytki.'
hint: 'Dla jednorodnej blachy o stałej grubości masa każdego prostokąta jest proporcjonalna do jego pola powierzchni ($m_i \propto S_i$). Wyznacz pole i środek geometryczny każdego z dwóch prostokątów, a następnie oblicz średnią ważoną po polach.'
intro: 'Dane: dwa jednorodne prostokąty o tej samej grubości i gęstości – pionowy $P_1$: $20\ \text{cm} \times 40\ \text{cm}$ oraz poziomy $P_2$: $40\ \text{cm} \times 10\ \text{cm}$.'
idea: 'Ponieważ masa jednorodnej płytki wyraża się jako $m_i = \rho h S_i$, stały czynnik $\rho h$ skraca się w liczniku i mianowniku wzoru na środek masy – wystarczy użyć pól $S_1$ i $S_2$ oraz środków geometrycznych obu prostokątów.'
parts:
  - label: 'a) pola i środki geometryczne obu prostokątów'
    task: '(S_1, x_1, y_1) \text{ oraz } (S_2, x_2, y_2)'
    steps:
      - text: 'Dla pierwszego prostokąta ($x \in [0; 20]\ \text{cm}$, $y \in [0; 40]\ \text{cm}$) pole i środek geometryczny wynoszą:'
        eq: '\begin{gathered} S_1 = 20\ \text{cm} \cdot 40\ \text{cm} = 800\ \text{cm}^2 \\ x_1 = 10\ \text{cm}, \quad y_1 = 20\ \text{cm} \end{gathered}'
        op: 'Obliczamy pole i środek geometryczny drugiego prostokąta ($x \in [20; 60]\ \text{cm}$, $y \in [0; 10]\ \text{cm}$)'
        why: 'Środek przedziału $[20; 60]$ to $\frac{20 + 60}{2} = 40\ \text{cm}$, a przedziału $[0; 10]$ to $5\ \text{cm}$.'
      - eq: '\begin{gathered} S_2 = 40\ \text{cm} \cdot 10\ \text{cm} = 400\ \text{cm}^2 \\ x_2 = 40\ \text{cm}, \quad y_2 = 5\ \text{cm} \end{gathered}'
        op: 'Obliczamy pole całkowite płytki $S = S_1 + S_2$'
        why: 'Pole całkowite $S$ zastąpi masę całkowitą $M$ w mianownikach wzorów na współrzędne środka masy.'
    final: 'S = 800\ \text{cm}^2 + 400\ \text{cm}^2 = 1200\ \text{cm}^2'
  - label: 'b) współrzędne środka masy całej płytki'
    task: 'x_{\text{SM}} = \frac{S_1 x_1 + S_2 x_2}{S}, \quad y_{\text{SM}} = \frac{S_1 y_1 + S_2 y_2}{S}'
    steps:
      - text: 'Zapisujemy wzór na współrzędną poziomą $x_{\text{SM}}$ i podstawiamy pola oraz współrzędne środków obu prostokątów:'
        eq: '\begin{gathered} x_{\text{SM}} = \frac{S_1 x_1 + S_2 x_2}{S} \\ x_{\text{SM}} = \frac{800\ \text{cm}^2 \cdot 10\ \text{cm} + 400\ \text{cm}^2 \cdot 40\ \text{cm}}{1200\ \text{cm}^2} = \frac{24000\ \text{cm}^3}{1200\ \text{cm}^2} \end{gathered}'
        op: 'Dzielimy $24000\ \text{cm}^3$ przez $1200\ \text{cm}^2$'
        why: 'Jednostka: $\frac{\text{cm}^3}{\text{cm}^2} = \text{cm}$; wynik wynosi dokładnie $20\ \text{cm}$.'
      - eq: 'x_{\text{SM}} = 20\ \text{cm}'
        op: 'Analogicznie zapisujemy wzór na współrzędną pionową $y_{\text{SM}}$ i podstawiamy dane'
        why: 'Środek ciężkości pionowego ramienia leży na wysokości $20\ \text{cm}$, a poziomej stopy na $5\ \text{cm}$ – średnia ważona musi wypaść pomiędzy nimi, bliżej dwa razy cięższego ramienia.'
      - eq: '\begin{gathered} y_{\text{SM}} = \frac{S_1 y_1 + S_2 y_2}{S} \\ y_{\text{SM}} = \frac{800\ \text{cm}^2 \cdot 20\ \text{cm} + 400\ \text{cm}^2 \cdot 5\ \text{cm}}{1200\ \text{cm}^2} = \frac{18000\ \text{cm}^3}{1200\ \text{cm}^2} \end{gathered}'
        op: 'Dzielimy $18000\ \text{cm}^3$ przez $1200\ \text{cm}^2$ i zapisujemy obie współrzędne'
        why: 'Otrzymujemy $y_{\text{SM}} = 15\ \text{cm}$; punkt $(20\ \text{cm}; 15\ \text{cm})$ leży dokładnie na wewnętrznej krawędzi pionowego ramienia.'
    final: '(x_{\text{SM}}, y_{\text{SM}}) = (20\ \text{cm};\; 15\ \text{cm})'
result: 'Środek masy płytki w kształcie litery L ma współrzędne $(20\ \text{cm};\; 15\ \text{cm})$.'
```

```reveal
title: 'Zadanie 2: Deska wystająca poza podporę – granica przewrócenia'
prompt: 'Jednorodna deska o długości $L = 6{,}0\ \text{m}$ i masie $m_d = 30\ \text{kg}$ leży poziomo na dwóch podporach: podpora $A$ stoi pod lewym końcem deski, a podpora $B$ w odległości $d_{AB} = 4{,}0\ \text{m}$ od podpory $A$ (zatem $2{,}0\ \text{m}$ deski wystaje swobodnie poza podporę $B$). Na wystający odcinek wchodzi powoli osoba o masie $m_o = 60\ \text{kg}$ (traktowana jako punkt materialny). Jak daleko poza podporę $B$ może przejść ta osoba, zanim lewy koniec deski zacznie się unosić nad podporą $A$?'
hint: 'W chwili granicznej, tuż przed uniesieniem lewego końca, deska przestaje naciskać na podporę $A$, czyli $R_A = 0$. Wybierz oś obrotu w podporze $B$ i zapisz równanie momentów sił.'
intro: 'Dane: $L = 6{,}0\ \text{m}$, $m_d = 30\ \text{kg}$, $d_{AB} = 4{,}0\ \text{m}$, $m_o = 60\ \text{kg}$. Szukane: maksymalna odległość $x_{\max}$ osoby na prawo od podpory $B$.'
idea: 'Tuż przed przewróceniem reakcja podpory $A$ spada do zera ($R_A = 0$). Oś obrotu wybieramy w podporze $B$: moment ciężaru deski (po lewej stronie od $B$) musi zrównoważyć moment ciężaru osoby (po prawej stronie od $B$).'
parts:
  - task: 'x_{\max} = \frac{m_d}{m_o}\left(d_{AB} - \frac{L}{2}\right)'
    steps:
      - text: 'Środek masy jednorodnej deski leży w odległości $\frac{L}{2} = 3{,}0\ \text{m}$ od lewego końca $A$, czyli w odległości $r_d = d_{AB} - \frac{L}{2}$ na lewo od podpory $B$. W chwili granicznej $R_A = 0$, więc względem podpory $B$ ciężar deski kręci w lewo ($+$), a ciężar osoby w prawo ($-$):'
        eq: '+m_d g \left(d_{AB} - \frac{L}{2}\right) - m_o g \cdot x_{\max} = 0'
        op: 'Przenosimy drugi wyraz na prawą stronę i dzielimy przez $g > 0$'
        why: 'Przyspieszenie grawitacyjne $g$ skraca się całkowicie – wynik byłby identyczny nawet na Księżycu!'
      - eq: 'm_o x_{\max} = m_d \left(d_{AB} - \frac{L}{2}\right)'
        op: 'Dzielimy obie strony przez masę osoby $m_o$'
        why: 'Wyznaczamy gotowy wzór symboliczny na graniczną odległość $x_{\max}$.'
      - eq: 'x_{\max} = \frac{m_d}{m_o}\left(d_{AB} - \frac{L}{2}\right)'
        op: 'Kontrolujemy jednostki i podstawiamy dane liczbowe'
        why: 'Iloraz mas $\frac{m_d}{m_o}$ jest bezwymiarowy, a różnica w nawiasie ma jednostkę metra ($\text{m}$).'
      - eq: '\begin{gathered} x_{\max} = \frac{30\ \text{kg}}{60\ \text{kg}} \cdot \left(4{,}0\ \text{m} - \frac{6{,}0\ \text{m}}{2}\right) \\ x_{\max} = 0{,}50 \cdot (4{,}0\ \text{m} - 3{,}0\ \text{m}) \end{gathered}'
        op: 'Wykonujemy odejmowanie i mnożenie'
        why: 'Osoba jest dwa razy cięższa od deski, więc jej ramię względem podpory $B$ może wynosić najwyżej połowę ramienia środka masy deski ($1{,}0\ \text{m}$).'
    final: 'x_{\max} = 0{,}50\ \text{m}'
result: 'Osoba może przejść maksymalnie $0{,}50\ \text{m}$ poza podporę $B$. Każdy dalszy krok spowoduje uniesienie lewego końca deski i jej przewrócenie.'
```

```reveal
title: 'Zadanie 3: Poziomy wysięgnik na zawiasie podtrzymywany ukośną liną'
prompt: 'Jednorodna pozioma belka wysięgnika o długości $L = 2{,}0\ \text{m}$ i masie $m_b = 12\ \text{kg}$ jest zamocowana lewym końcem do ściany za pomocą gładkiego zawiasu $O$. Do prawego końca belki podwieszono lampę o masie $m_l = 18\ \text{kg}$ oraz przywiązano nieważką i nierozciągliwą linę biegnącą ukośnie w górę i w lewo do ściany pod kątem $\alpha = 30^\circ$ do belki. Przyjmujemy $g = 10\ \text{m/s}^2$. Wyznacz wartość siły naciągu liny $F_{\text{n}}$ oraz wartości składowych reakcji zawiasu ($R_x$ poziomej i $R_y$ pionowej).'
hint: 'Wybierz oś obrotu w zawiasie $O$, dzięki czemu nieznane składowe reakcji $R_x$ i $R_y$ znikną z równania momentów. Następnie z $\sum F_x = 0$ i $\sum F_y = 0$ wyznacz $R_x$ oraz $R_y$.'
intro: 'Dane: $L = 2{,}0\ \text{m}$, $m_b = 12\ \text{kg}$, $m_l = 18\ \text{kg}$, $\alpha = 30^\circ$, $g = 10\ \text{m/s}^2$.'
idea: 'Równanie momentów względem zawiasu $O$ natychmiast wyznacza naciąg liny $F_{\text{n}}$, a oba warunki równowagi sił dają składowe reakcji zawiasu.'
parts:
  - label: 'a) wartość siły naciągu liny'
    task: 'F_{\text{n}} = \frac{\left(\frac{1}{2}m_b + m_l\right)g}{\sin\alpha}'
    steps:
      - text: 'Względem zawiasu $O$ siła naciągu liny $\vec{F}_{\text{n}}$ tworzy z belką kąt $\alpha = 30^\circ$ i kręci przeciwnie do wskazówek zegara ($+$), natomiast ciężar belki ($r = \frac{L}{2}$) i ciężar lampy ($r = L$) kręcą zgodnie ze wskazówkami zegara ($-$):'
        eq: '+F_{\text{n}} L \sin\alpha - m_b g \frac{L}{2} - m_l g L = 0'
        op: 'Dzielimy obie strony przez długość belki $L > 0$ i przenosimy ciężary na prawo'
        why: 'Długość $L$ skraca się całkowicie, a w równaniu pozostaje jedyna niewiadoma $F_{\text{n}}$.'
      - eq: 'F_{\text{n}} \sin\alpha = \left(\frac{1}{2}m_b + m_l\right)g'
        op: 'Dzielimy obie strony przez $\sin\alpha$'
        why: 'Ponieważ $\sin 30^\circ = 0{,}5$, siła w ukośnej linie musi być dwa razy większa od pionowej składowej potrzebnej do podtrzymania końca belki.'
      - eq: 'F_{\text{n}} = \frac{\left(\frac{1}{2}m_b + m_l\right)g}{\sin\alpha}'
        op: 'Kontrolujemy jednostki i podstawiamy dane liczbowe'
        why: 'Licznik ma jednostkę $\text{kg}\cdot\text{m/s}^2 = \text{N}$, a mianownik jest bezwymiarowy.'
      - eq: '\begin{gathered} F_{\text{n}} = \frac{\left(\frac{1}{2} \cdot 12\ \text{kg} + 18\ \text{kg}\right) \cdot 10\ \text{m/s}^2}{0{,}5} \\ F_{\text{n}} = \frac{24\ \text{kg} \cdot 10\ \text{m/s}^2}{0{,}5} = \frac{240\ \text{N}}{0{,}5} \end{gathered}'
        op: 'Wykonujemy dzielenie'
        why: 'Dzielenie przez $0{,}5$ podwaja wartość, dając $480\ \text{N}$.'
    final: 'F_{\text{n}} = 480\ \text{N}'
  - label: 'b) składowe pozioma i pionowa reakcji zawiasu O'
    task: 'R_x \text{ oraz } R_y'
    steps:
      - text: 'Oś $OX$ obieramy poziomo w prawo (od ściany), a oś $OY$ pionowo w górę. Lina ciągnie belkę w lewo składową $F_{\text{n}}\cos\alpha$ oraz w górę składową $F_{\text{n}}\sin\alpha$. Z równowagi sił w obu osiach mamy:'
        eq: '\begin{cases} R_x - F_{\text{n}}\cos\alpha = 0 \\ R_y + F_{\text{n}}\sin\alpha - (m_b + m_l)g = 0 \end{cases}'
        op: 'Wyznaczamy $R_x$ i $R_y$ na literach'
        why: 'Zawias musi odpychać belkę poziomo w prawo, aby zrównoważyć ściskającą składową poziomą liny, oraz podtrzymywać pozostałą część ciężaru.'
      - eq: '\begin{gathered} R_x = F_{\text{n}}\cos\alpha \\ R_y = (m_b + m_l)g - F_{\text{n}}\sin\alpha \end{gathered}'
        op: 'Podstawiamy $F_{\text{n}} = 480\ \text{N}$, $\cos 30^\circ = \frac{\sqrt{3}}{2}$ oraz $F_{\text{n}}\sin 30^\circ = 240\ \text{N}$'
        why: 'Całkowity ciężar belki i lampy wynosi $(12 + 18)\ \text{kg} \cdot 10\ \text{m/s}^2 = 300\ \text{N}$.'
      - eq: '\begin{gathered} R_x = 480\ \text{N} \cdot \frac{\sqrt{3}}{2} = 240\sqrt{3}\ \text{N} \approx 416\ \text{N} \\ R_y = 300\ \text{N} - 240\ \text{N} = 60\ \text{N} \end{gathered}'
        op: 'Zapisujemy wynik końcowy (dodatnie znaki potwierdzają, że $R_x$ działa w prawo, a $R_y$ w górę)'
        why: 'Zwróć uwagę: pionowa reakcja zawiasu wynosi dokładnie połowę ciężaru samej belki ($\frac{1}{2}m_b g = 60\ \text{N}$), bo cały ciężar lampy i drugą połowę belki przejęła pionowa składowa liny.'
    final: 'R_x \approx 416\ \text{N}, \quad R_y = 60\ \text{N}'
result: 'Siła naciągu liny wynosi $F_{\text{n}} = 480\ \text{N}$, a składowe reakcji zawiasu wynoszą $R_x = 240\sqrt{3}\ \text{N} \approx 416\ \text{N}$ (poziomo od ściany) oraz $R_y = 60\ \text{N}$ (pionowo w górę).'
```

## Sprawdź się

```quiz
title: 'Quiz: Środek masy, moment siły i równowaga bryły sztywnej'
questions:
  - question: 'Dwie kule punktowe o masach $m_1 = 2{,}0\ \text{kg}$ oraz $m_2 = 6{,}0\ \text{kg}$ połączono nieważkim sztywnym prętem o długości $l = 0{,}80\ \text{m}$. W jakiej odległości od lżejszej kuli $m_1$ znajduje się środek masy tego układu?'
    options:
      - text: '$0{,}20\ \text{m}$'
        feedback: '$0{,}20\ \text{m}$ to odległość od cięższej kuli $m_2$, a nie od lżejszej $m_1$! Środek masy zawsze leży bliżej większej masy.'
      - text: '$0{,}60\ \text{m}$'
        correct: true
      - text: '$0{,}40\ \text{m}$'
        feedback: '$0{,}40\ \text{m}$ to środek geometryczny pręta – środek masy leżałby tam tylko wtedy, gdyby obie masy były równe.'
      - text: '$0{,}50\ \text{m}$'
        feedback: 'Z wzoru $x_{\text{SM}} = \frac{m_1 \cdot 0 + m_2 \cdot l}{m_1 + m_2}$ dostajemy $\frac{6{,}0 \cdot 0{,}80}{8{,}0} = 0{,}60\ \text{m}$, a nie $0{,}50\ \text{m}$.'
    explanation: 'Umieszczając kulę $m_1$ w punkcie $x_1 = 0$, a kulę $m_2$ w $x_2 = 0{,}80\ \text{m}$, otrzymujemy $x_{\text{SM}} = \frac{2{,}0 \cdot 0 + 6{,}0 \cdot 0{,}80}{2{,}0 + 6{,}0}\ \text{m} = \frac{4{,}8}{8{,}0}\ \text{m} = 0{,}60\ \text{m}$.'
  - question: 'Do końca klucza płaskiego o długości $r = 0{,}30\ \text{m}$ przyłożono siłę o wartości $F = 40\ \text{N}$ skierowaną pod kątem $\alpha = 30^\circ$ do osi klucza. Ile wynosi wartość momentu tej siły względem środka śruby?'
    options:
      - text: '$12\ \text{N}\cdot\text{m}$'
        feedback: '$12\ \text{N}\cdot\text{m} = 0{,}30\ \text{m} \cdot 40\ \text{N}$ to wynik dla kąta $90^\circ$ ($\sin 90^\circ = 1$). Tu siła działa pod kątem $30^\circ$, więc trzeba jeszcze pomnożyć przez $\sin 30^\circ = 0{,}5$.'
      - text: '$10{,}4\ \text{N}\cdot\text{m}$'
        feedback: 'Taki wynik daje użycie $\cos 30^\circ \approx 0{,}866$ zamiast $\sin 30^\circ$. Składowa równoległa do klucza ($F\cos 30^\circ$) nie obraca śruby!'
      - text: '$6{,}0\ \text{J}$'
        feedback: 'Liczba $6{,}0$ jest poprawna, ale momentu siły nie wyrażamy w dżulach ($\text{J}$), lecz w niutonometrach ($\text{N}\cdot\text{m}$).'
      - text: '$6{,}0\ \text{N}\cdot\text{m}$'
        correct: true
    explanation: 'Z definicji momentu siły: $M = r F \sin\alpha = 0{,}30\ \text{m} \cdot 40\ \text{N} \cdot \sin 30^\circ = 12\ \text{N}\cdot\text{m} \cdot 0{,}5 = 6{,}0\ \text{N}\cdot\text{m}$.'
  - question: 'Na spoczywającą swobodną bryłę sztywną działają wyłącznie dwie siły o równych wartościach i przeciwnych zwrotach, których proste działania są równoległe, lecz odległe od siebie o $d = 0{,}50\ \text{m}$. Które stwierdzenie poprawnie opisuje zachowanie tej bryły?'
    options:
      - text: 'Środek masy bryły nie uzyskuje przyspieszenia, ale bryła zaczyna się obracać z powodu niezerowego wypadkowego momentu sił.'
        correct: true
      - text: 'Bryła pozostaje w pełnej równowadze statycznej, ponieważ wektorowa suma sił wynosi zero.'
        feedback: 'Zerowa siła wypadkowa zapewnia tylko brak przyspieszenia środka masy; nie wystarcza do równowagi obrotowej, bo dwie siły tworzą parę sił o niezerowym momencie $M = Fd$.'
      - text: 'Środek masy bryły przyspiesza prostopadle do obu sił, a bryła się nie obraca.'
        feedback: 'Skoro $\vec{F}_1 + \vec{F}_2 = \vec{0}$, przyspieszenie środka masy wynosi dokładnie zero.'
      - text: 'Bryła obraca się tylko wtedy, gdy środek masy leży dokładnie w połowie między prostymi działania sił.'
        feedback: 'Moment pary sił względem dowolnej osi wynosi zawsze $Fd$ – niezależnie od położenia osi i środka masy.'
    explanation: 'Dwie równe, przeciwnie skierowane siły o różnych prostych działania tworzą parę sił. Ich wypadkowa wynosi zero (więc środek masy nie przyspiesza), ale wypadkowy moment siły wynosi $M = Fd \neq 0$, więc bryła nabiera przyspieszenia kątowego.'
  - question: 'Jednorodna belka o masie $m = 40\ \text{kg}$ spoczywa poziomo na dwóch podporach $A$ i $B$ ustawionych na jej końcach. W odległości $\frac{1}{4}$ długości belki od podpory $A$ położono ładunek o masie $40\ \text{kg}$. Przyjmujemy $g = 10\ \text{m/s}^2$. Ile wynosi wartość siły reakcji podpory $B$?'
    options:
      - text: '$200\ \text{N}$'
        feedback: '$200\ \text{N}$ to sama połowa ciężaru belki; podpora $B$ musi jednak dodatkowo przejąć $\frac{1}{4}$ ciężaru położonego ładunku ($100\ \text{N}$).'
      - text: '$400\ \text{N}$'
        feedback: 'Połowa całego ciężaru ($400\ \text{N}$) przypadałaby na podporę $B$ tylko wtedy, gdyby ładunek leżał dokładnie pośrodku belki.'
      - text: '$300\ \text{N}$'
        correct: true
      - text: '$500\ \text{N}$'
        feedback: '$500\ \text{N}$ to reakcja bliższej ładunkowi podpory $A$ ($200\ \text{N} + \frac{3}{4} \cdot 400\ \text{N} = 500\ \text{N}$), a pytamy o dalszą podporę $B$.'
    explanation: 'Z równania momentów względem podpory $A$: $R_B L = Q_b \frac{L}{2} + Q_{\text{ł}} \frac{L}{4}$, więc $R_B = \frac{400\ \text{N}}{2} + \frac{400\ \text{N}}{4} = 200\ \text{N} + 100\ \text{N} = 300\ \text{N}$.'
  - question: 'Jednorodna drabina oparta o idealnie gładką pionową ścianę i chropowatą poziomą podłogę stoi na granicy poślizgu przy kącie nachylenia $\alpha = 45^\circ$ do podłogi. Ile wynosi współczynnik tarcia statycznego $\mu_s$ między drabiną a podłogą?'
    options:
      - text: '$1{,}0$'
        feedback: 'Wynik $1{,}0$ pojawia się przy pominięciu czynnika $\frac{1}{2}$ w ramieniu ciężaru drabiny ($\frac{L}{2}\cos\alpha$).'
      - text: '$0{,}50$'
        correct: true
      - text: '$0{,}25$'
        feedback: 'Dla $\alpha = 45^\circ$ mamy $\tan 45^\circ = 1$, więc $\mu_{s,\min} = \frac{1}{2\tan 45^\circ} = \frac{1}{2} = 0{,}50$, nie $0{,}25$.'
      - text: 'Nie można wyznaczyć bez podania masy i długości drabiny.'
        feedback: 'Zarówno masa $m$, jak i długość $L$ skracają się w równaniach równowagi jednorodnej drabiny.'
    explanation: 'Z wyprowadzonego warunku równowagi jednorodnej drabiny $\mu_{s,\min} = \frac{1}{2\tan\alpha}$. Dla $\alpha = 45^\circ$ mamy $\tan 45^\circ = 1$, stąd $\mu_s = \frac{1}{2 \cdot 1} = 0{,}50$.'
```

```callout
kind: podsumowanie
title: Podsumowanie lekcji
text: |
  - **Środek masy** układu punktów materialnych to średnia ważona ich współrzędnych: $x_{\text{SM}} = \frac{\sum m_i x_i}{\sum m_i}$ oraz $y_{\text{SM}} = \frac{\sum m_i y_i}{\sum m_i}$. W jednorodnym polu grawitacyjnym w środku masy przykładamy całkowitą siłę ciężkości bryły.
  - W modelu **bryły sztywnej** odległości punktów ciała nie ulegają zmianie, ale o ruchu obrotowym decyduje punkt przyłożenia i kierunek siły.
  - **Moment siły** względem osi obrotu $O$ wynosi $M = r F \sin\alpha = r_{\perp} F$ i ma jednostkę $\text{N}\cdot\text{m}$ (nigdy dżule!). Przyjmujemy znak $+$ dla obrotu przeciwnie do wskazówek zegara i $-$ dla obrotu zgodnie z nimi.
  - Pełna **równowaga statyczna** bryły wymaga spełnienia obu warunków naraz: zerowej wypadkowej siły ($\sum F_x = 0$, $\sum F_y = 0$) oraz zerowego wypadkowego momentu sił ($\sum M_O = 0$).
  - Wybór osi obrotu $O$ w punkcie przyłożenia nieznanych sił reakcji (np. w podporze, zawiasie lub u stopy drabiny) zeruje ich ramiona i błyskawicznie upraszcza rozwiązanie układu równań statyki.
```
