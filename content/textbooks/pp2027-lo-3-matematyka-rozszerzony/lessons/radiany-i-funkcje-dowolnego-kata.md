---
title: 'Miara łukowa kąta (radiany) i funkcje trygonometryczne dowolnego kąta'
requirements: ["III.5"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz geometryczny sens miary łukowej kąta (radiana) jako stosunku długości łuku do promienia okręgu,
  - zamienisz bezbłędnie miary kątów ze stopni na radiany oraz z radianów na stopnie,
  - zastosujesz definicje sinusa, cosinusa i tangensa dowolnego kąta skierowanego (dodatniego, ujemnego oraz większego od kąta pełnego) na okręgu jednostkowym i w układzie współrzędnych,
  - ustalisz znaki funkcji trygonometrycznych we wszystkich czterech ćwiartkach i wyznaczysz brakujące wartości funkcji na podstawie współrzędnych punktu lub jednej danej wartości.
keywords: [miara łukowa, radian, kąt skierowany, okrąg jednostkowy, sinus dowolnego kąta, cosinus dowolnego kąta, tangens dowolnego kąta, znaki w ćwiartkach]
---

## Dlaczego koło ma 360 stopni i po co matematykom radian?

Wyobraź sobie gondolę na diabelskim młynie, która rusza z poziomu środka koła po prawej stronie i kręci się bez przerwy przeciwnie do ruchu wskazówek zegara. Na poziomie podstawowym definicja sinusa, cosinusa i tangensa kończyła się na kącie półpełnym $180^\circ$. Gondola nie zatrzymuje się jednak na połowie obrotu: chwilę później mija kąt $240^\circ$, po pełnym okrążeniu i jeszcze jednym ćwierćobrocie osiąga kąt $450^\circ$, a gdy mechanizm cofnie koło zgodnie z ruchem wskazówek zegara, obrót opisujemy kątem ujemnym, na przykład $-45^\circ$. Stary przedział $[0^\circ, 180^\circ]$ okazuje się zbyt ciasny, aby opisać pełny ruch obrotowy.

Jest jeszcze drugie, głębsze ograniczenie dawnego zapisu kątów. Podział pełnego koła na $360$ stopni nie wynika z żadnego prawa geometrii – to historyczna umowa wywodząca się ze starożytnego Babilonu. Widać tę sztuczność natychmiast, gdy koło roweru o promieniu $r = 0{,}5\text{ m}$ obraca się o kąt $\alpha = 30^\circ$ i chcemy obliczyć drogę $l$ pokonaną przez oponę. Musimy wówczas pomnożyć ułamek pełnego obrotu przez cały obwód koła: $\frac{30^\circ}{360^\circ} \cdot 2\pi \cdot 0{,}5\text{ m}$. Gdyby zamiast sztucznej liczby $360$ mierzyć kąt bezpośrednio liczbą promieni mieszczących się na zakreślonym łuku, wzór na drogę uprościłby się do zwykłego mnożenia $l = \alpha \cdot r$. Tak właśnie powstała **miara łukowa kąta**, czyli **radian**.

```recap
title: Zanim zaczniesz – przypomnij sobie okrąg i trygonometrię kątów do 180°
prompt: Dzisiejszy temat rozszerza znane Ci pojęcia z okręgu i układu współrzędnych na wszystkie liczby rzeczywiste. Rozwiń potrzebną kartę.
tabs:
  - label: Obwód okręgu i długość łuku
    text: 'Okrąg o promieniu $r$ ma obwód równy $2\pi r$. Długość łuku opartego na kącie środkowym o mierze $\alpha$ (wyrażonej w stopniach) stanowi część całego obwodu równą $\frac{\alpha}{360^\circ} \cdot 2\pi r$.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-iv-4
    linkLabel: Wróć do okręgu i łuków (klasa I)
  - label: Trygonometria w I i II ćwiartce
    text: 'Dla kąta $\alpha \in [0^\circ, 180^\circ]$ o wierzchołku w punkcie $(0, 0)$ i punkcie $P = (x, y)$ na drugim ramieniu (w odległości $r = \sqrt{x^2 + y^2} > 0$) zachodzą wzory $\sin\alpha = \frac{y}{r}$, $\cos\alpha = \frac{x}{r}$ oraz $\operatorname{tg}\alpha = \frac{y}{x}$ (dla $x \neq 0$).'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/trygonometria-kata-rozwartego
    linkLabel: Wróć do trygonometrii kątów od 0° do 180°
  - label: Jedynka trygonometryczna i tangens
    text: 'Dla każdego kąta, dla którego rozważane funkcje istnieją, zachodzą dwie fundamentalne tożsamości: jedynka trygonometryczna $\sin^2\alpha + \cos^2\alpha = 1$ oraz związek $\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$ (dla $\cos\alpha \neq 0$).'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/trygonometria-w-obliczeniach-geometrycznych
    linkLabel: Wróć do tożsamości trygonometrycznych
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'W tej lekcji zachowujemy identyczne wzory $\frac{y}{r}$, $\frac{x}{r}$ i $\frac{y}{x}$, lecz pozwalamy końcowemu ramieniu kręcić się bez ograniczeń w obie strony po wszystkich czterech ćwiartkach. Jednocześnie zastępujemy stopnie radianami – zwykłymi liczbami rzeczywistymi – dzięki czemu funkcje trygonometryczne stają się pełnoprawnymi funkcjami zmiennej rzeczywistej.'
```

## Miara łukowa kąta: ile promieni mieści się na łuku?

```scene
model: matematyka/okrag-jednostkowy-i-sinusoida
title: Radian – sznurek długości promienia nawinięty na okrąg
caption: 'Suwak ustala, ile promieni mieści się na łuku. Przy zmianie promienia koło rośnie tylko umownie (nie w skali) – liczy się to, że kąt zostaje ten sam.'
height: 470
params: { tryb: radian, jedn: cm }
controls:
  - { id: luk, label: 'Długość łuku (w promieniach)', type: slider, min: 0, max: 6.5, step: 0.05, value: 1 }
  - { id: r, label: Promień r, type: slider, min: 5, max: 20, step: 5, value: 5, unit: cm }
  - { id: cieciwa, label: 'Porównaj z cięciwą długości r (60°)', type: toggle, value: false }
steps:
  - title: Sznurek długości promienia
    text: 'Okrąg ma promień $r = 5\text{ cm}$. Odcinamy sznurek tej samej długości i przykładamy go do okręgu w punkcie, w którym kończy się promień – na razie nic nie jest nawinięte.'
    state: { luk: 0, r: 5, cieciwa: false }
  - title: Jeden radian
    text: 'Sznurek kładzie się na okręgu: łuk ma długość $l = 5\text{ cm}$, czyli dokładnie jeden promień. Kąt środkowy oparty na takim łuku to **1 radian**.'
    focus: luk
    state: { luk: 1, r: 5, cieciwa: false }
  - title: Dwa promienie na łuku
    text: 'Łuk długości $10\text{ cm}$ to dwa promienie, więc kąt ma $\frac{10}{5} = 2$ radiany. Kreski na łuku odliczają kolejne promienie.'
    state: { luk: 2, r: 5, cieciwa: false }
  - title: Większy okrąg, ten sam kąt
    text: 'Teraz $r = 20\text{ cm}$. Łuk długości promienia ma $20\text{ cm}$, ale iloraz $\frac{l}{r} = \frac{20}{20}$ to nadal $1$ – wycinki o tym samym kącie są podobne, więc łuk rośnie razem z promieniem.'
    state: { luk: 1, r: 20, cieciwa: false }
  - title: Trochę mniej niż 60°
    text: 'Cięciwa długości $r$ tworzy z dwoma promieniami trójkąt równoboczny – kąt $60^\circ$. Łuk tej samej długości jest wygięty, więc kończy się odrobinę wcześniej: $1\text{ rad} \approx 57{,}3^\circ$.'
    focus: cieciwa
    state: { luk: 1, r: 5, cieciwa: true }
  - title: Pół okręgu to π promieni
    text: 'Na połowie okręgu mieszczą się trzy promienie i jeszcze kawałek: dokładnie $\pi \approx 3{,}14$ promienia. Stąd kluczowa równość $180^\circ = \pi\text{ rad}$.'
    state: { luk: 3.1416, r: 5, cieciwa: false }
  - title: Cały okrąg – 2π
    text: 'Pełny obrót to $2\pi \approx 6{,}28$ promienia, czyli $360^\circ = 2\pi\text{ rad}$. Twoja kolej: ustaw suwakiem $1{,}5$ promienia i odczytaj kąt w stopniach.'
    state: { luk: 6.2832, r: 5, cieciwa: false }
parts:
  - id: promien
    name: Promień r
    text: 'Jednostka, którą mierzymy łuk. Zmiana $r$ zmienia długości w centymetrach, ale nie kąt.'
  - id: luk
    name: Łuk l
    text: 'Sznurek nawinięty na okrąg. Kreski dzielą go na odcinki długości promienia.'
  - id: kat
    name: Kąt α = l / r
    text: 'Miara łukowa: ile promieni mieści się na łuku. To liczba bez jednostki – „rad” dopisujemy dla porządku.'
  - id: cieciwa
    name: Cięciwa długości r
    text: 'Wyznacza kąt $60^\circ$ (trójkąt równoboczny). Łuk długości $r$ jest od niej „krótszy w linii prostej”, więc $1\text{ rad} < 60^\circ$.'
  - id: okrag
    name: Okrąg
    text: 'Cały obwód to $2\pi r$, czyli $2\pi$ promieni – niezależnie od wielkości okręgu.'
```

Zacznijmy od konkretnego doświadczenia myślowego. Narysuj na kartce okrąg o promieniu $r = 5\text{ cm}$, a następnie odetnij kawałek sznurka o długości dokładnie jednego promienia, czyli $5\text{ cm}$. Przyłóż ten sznurek ściśle wzdłuż brzegu okręgu, tworząc łuk o długości $l = 5\text{ cm}$, i połącz oba końce łuku ze środkiem okręgu. Kąt środkowy wyznaczony przez taki łuk ma miarę równą dokładnie **$1$ radianowi** ($1\text{ rad}$).

Co się stanie, gdy na tym samym okręgu o promieniu $r = 5\text{ cm}$ odłożysz dwa takie odcinki sznurka, czyli łuk o długości $l = 10\text{ cm}$? Otrzymasz kąt o mierze $\frac{10\text{ cm}}{5\text{ cm}} = 2\text{ rad}$. A jeśli powtórzysz doświadczenie na znacznie większym okręgu o promieniu $r = 20\text{ cm}$ i odłożysz przy tej samej rozwartości kąta łuk równy jego promieniowi, czyli $l = 20\text{ cm}$? Ponieważ wszystkie wycinki kołowe o tym samym kącie środkowym są do siebie figurami podobnymi, czterokrotne zwiększenie promienia przy niezmienionym kącie zwiększa długość łuku również dokładnie czterokrotnie. Stosunek długości łuku $l$ do promienia $r$ wynosi nadal $\frac{20\text{ cm}}{20\text{ cm}} = 1$. Oznacza to, że miara łukowa zależy **wyłącznie od rozwartości kąta**, a nie od wielkości wybranego okręgu.

Ile pełnych promieni mieści się na całym obwodzie dowolnego okręgu? Obwód okręgu o promieniu $r$ wynosi $L = 2\pi r$. Kiedy podzielimy cały obwód $2\pi r$ przez promień $r$, otrzymamy dokładnie liczbę $2\pi$ (czyli w przybliżeniu $6{,}28$). Oznacza to, że kąt pełny $360^\circ$ odpowiada dokładnie $2\pi$ radianom, a połowa obrotu – czyli kąt półpełny $180^\circ$ – odpowiada dokładnie $\pi$ radianom.

```callout
kind: definicja
title: Miara łukowa kąta (radian) oraz wzory zamiany miar
text: |
  **Miarą łukową kąta środkowego** $\alpha$ opartego na łuku o długości $l$ w okręgu o promieniu $r$ nazywamy stosunek długości tego łuku do długości promienia:

  $$
  \alpha = \frac{l}{r}
  $$

  Jednostką miary łukowej jest **radian** ($\text{rad}$). Ponieważ iloraz dwóch długości jest liczbą bezwymiarową, słowo „rad” zazwyczaj pomijamy i zapisujemy miarę kąta jako zwykłą liczbę rzeczywistą.

  Podstawową równością łączącą oba systemy jest związek dla kąta półpełnego:

  $$
  180^\circ = \pi\text{ rad}
  $$

  Z tego związku wynikają dwa wzory przeliczeniowe (dla kąta o mierze stopniowej $\alpha_{\text{st}}$ i łukowej $\alpha_{\text{rad}}$):
  - **Ze stopni na radiany:** $\alpha_{\text{rad}} = \alpha_{\text{st}} \cdot \frac{\pi}{180^\circ}$.
  - **Z radianów na stopnie:** $\alpha_{\text{st}} = \alpha_{\text{rad}} \cdot \frac{180^\circ}{\pi}$.
```

Sprawdźmy przybliżoną wielkość jednego radiana w stopniach. Podstawiając $\alpha_{\text{rad}} = 1$ do drugiego wzoru, otrzymujemy $\frac{180^\circ}{\pi} \approx \frac{180^\circ}{3{,}1416} \approx 57{,}3^\circ$. Jeden radian jest więc kątem ostrym, odrobinę mniejszym od kąta $60^\circ$. Wynika to bezpośrednio z geometrii okręgu: cięciwa o długości $r$ wraz z dwoma promieniami poprowadzonymi ze środka okręgu do jej końców tworzy trójkąt równoboczny (o kącie środkowym $60^\circ$), natomiast wygięty łuk o tej samej długości $r$ ma końce położone nieco bliżej siebie niż końce prostej cięciwy, więc oparty na nim kąt środkowy jest mniejszy od $60^\circ$.

Poniższa tabela zestawia najczęściej spotykane kąty w obu miarach. Zamiast uczyć się każdego ułamka oddzielnie, traktuj liczbę $\pi$ jak kąt półpełny $180^\circ$ i dziel ten kąt na równe części: na przykład $30^\circ$ to szósta część kąta $180^\circ$, czyli $\frac{\pi}{6}$, a $150^\circ$ to pięć takich części, czyli $\frac{5\pi}{6}$.

| Miara w stopniach | $0^\circ$ | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ | $120^\circ$ | $135^\circ$ | $150^\circ$ | $180^\circ$ | $270^\circ$ | $360^\circ$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Miara w radianach | $0$ | $\frac{\pi}{6}$ | $\frac{\pi}{4}$ | $\frac{\pi}{3}$ | $\frac{\pi}{2}$ | $\frac{2\pi}{3}$ | $\frac{3\pi}{4}$ | $\frac{5\pi}{6}$ | $\pi$ | $\frac{3\pi}{2}$ | $2\pi$ |

Prześledź krok po kroku zamianę miar dla trzech różnych kątów – w tym dla kąta wyrażonego czystą liczbą $2$ (bez symbolu $\pi$).

```derivation
title: Zamiana stopni na radiany i radianów na stopnie
intro: 'Zamień: (a) kąt $150^\circ$ na radiany, (b) kąt $\frac{7\pi}{4}$ na stopnie, (c) kąt $2\text{ rad}$ na przybliżoną miarę w stopniach.'
steps:
  - label: 'Podpunkt (a) – Zapisanie iloczynu przeliczeniowego dla 150°'
    text: 'W podpunkcie (a) zamieniamy miarę stopniową $150^\circ$ na radiany:'
    eq: '150^\circ = 150^\circ \cdot \frac{\pi}{180^\circ}'
    op: 'Skracamy symbol stopni oraz dzielimy liczby $150$ i $180$ przez ich największy wspólny dzielnik $30$'
    why: 'Jednostki stopni w liczniku i mianowniku znoszą się, a dzielenie $150$ i $180$ przez $30$ daje najprostszą postać ułamka zwykłego.'
  - label: 'Podpunkt (a) – Wynik w radianach'
    eq: '150^\circ = \frac{5\pi}{6}'
    op: 'Przechodzimy do podpunktu (b) i mnożymy miarę łukową $\frac{7\pi}{4}$ przez $\frac{180^\circ}{\pi}$'
    why: 'Aby przejść z radianów na stopnie, zastępujemy liczbę $\pi$ wartością $180^\circ$, czyli mnożymy ułamek przez $\frac{180^\circ}{\pi}$.'
  - label: 'Podpunkt (b) – Zapisanie przeliczenia dla 7π/4'
    text: 'W podpunkcie (b) przeliczamy miarę łukową $\frac{7\pi}{4}$ na stopnie:'
    eq: '\frac{7\pi}{4} = \frac{7\pi}{4} \cdot \frac{180^\circ}{\pi}'
    op: 'Skracamy $\pi$ w liczniku i mianowniku oraz dzielimy $180^\circ$ przez $4$'
    why: 'Po skróceniu $\pi$ zostaje proste mnożenie $7 \cdot 45^\circ$, które nie zawiera już ułamków.'
  - label: 'Podpunkt (b) – Wynik w stopniach'
    eq: '\frac{7\pi}{4} = 315^\circ'
    op: 'Przechodzimy do podpunktu (c) i mnożymy liczbę $2$ przez $\frac{180^\circ}{\pi}$'
    why: 'Miarą łukową może być każda liczba rzeczywista – brak symbolu $\pi$ w zapisie kąta oznacza, że w wyniku pojawi się $\pi$ w mianowniku.'
  - label: 'Podpunkt (c) – Zapisanie przeliczenia dla 2 rad'
    text: 'W podpunkcie (c) zamieniamy $2\text{ rad}$ na stopnie:'
    eq: '2\text{ rad} = 2 \cdot \frac{180^\circ}{\pi}'
    op: 'Mnożymy $2$ przez $180^\circ$ w liczniku'
    why: 'Zapisujemy dokładną postać ułamkową przed wykonaniem przybliżenia dziesiętnego.'
  - label: 'Podpunkt (c) – Dokładny zapis kąta 2 rad w stopniach'
    eq: '2\text{ rad} = \frac{360^\circ}{\pi}'
    op: 'Podstawiamy przybliżenie $\pi \approx 3{,}1416$ i wykonujemy dzielenie'
    why: 'Przybliżenie dziesiętne pozwala bezpośrednio rozpoznać, w której ćwiartce układu współrzędnych leży końcowe ramię kąta $2\text{ rad}$.'
  - label: 'Podpunkt (c) – Przybliżenie w stopniach'
    eq: '2\text{ rad} \approx 114{,}6^\circ'
result: 'Otrzymujemy: (a) $150^\circ = \frac{5\pi}{6}$, (b) $\frac{7\pi}{4} = 315^\circ$, (c) $2\text{ rad} = \frac{360^\circ}{\pi} \approx 114{,}6^\circ$.'
```

```callout
kind: uwaga
title: Nie myl zapisu cos 2 z zapisem cos 2°!
text: 'Jeśli przy argumencie funkcji trygonometrycznej **nie ma symbolu stopnia** ($^\circ$), to argument jest zawsze wyrażony w **radianach**. Kąt $2^\circ$ jest bardzo małym kątem ostrym w I ćwiartce, więc $\cos 2^\circ \approx 0{,}999 > 0$. Natomiast kąt $2$ (czyli $2\text{ rad} \approx 114{,}6^\circ$) leży w II ćwiartce, dlatego $\cos 2 \approx -0{,}416 < 0$. Zawsze sprawdzaj na kalkulatorze, czy aktywny jest tryb stopni (`DEG`), czy radianów (`RAD`).'
```

## Kąt skierowany i funkcje trygonometryczne dowolnego kąta

```scene
model: matematyka/okrag-jednostkowy-i-sinusoida
title: Kąt skierowany na okręgu jednostkowym
caption: 'Przeciągnij punkt P po okręgu – także poza pełny obrót albo w stronę ujemną (zgodnie z ruchem wskazówek zegara). Błękitny odcinek to cos α, fioletowy to sin α.'
height: 470
params: { tryb: kat }
controls:
  - { id: alfa, label: Kąt α, type: slider, min: -360, max: 720, step: 15, value: 60, unit: '°' }
  - { id: znaki, label: Znaki w ćwiartkach, type: toggle, value: false }
steps:
  - title: Gondola rusza
    text: 'Gondola startuje z punktu $(1, 0)$ i jedzie przeciwnie do ruchu wskazówek zegara. Po obrocie o $60^\circ$ jest w punkcie $P$: jego pierwsza współrzędna to $\cos\alpha$, druga to $\sin\alpha$.'
    state: { alfa: 60, znaki: false }
  - title: Dalej niż kąt półpełny
    text: 'Dla $\alpha = 210^\circ$ punkt $P$ leży pod osią $OX$ i na lewo od osi $OY$. Obie współrzędne są ujemne, więc $\sin\alpha < 0$ i $\cos\alpha < 0$ – definicja działa bez żadnej zmiany.'
    state: { alfa: 210, znaki: false }
  - title: Więcej niż pełny obrót
    text: 'Kąt $450^\circ$ to pełny obrót i jeszcze $90^\circ$. Ramię staje dokładnie tam, gdzie dla $90^\circ$: $P = (0, 1)$. Tangens nie istnieje, bo $x = 0$.'
    state: { alfa: 450, znaki: false }
  - title: Kąt ujemny
    text: 'Obrót zgodny z ruchem wskazówek zegara zapisujemy ze znakiem minus. Dla $-45^\circ$ punkt jest w IV ćwiartce: $x > 0$, $y < 0$.'
    state: { alfa: -45, znaki: false }
  - title: Różne kąty, to samo ramię
    text: 'Kąty $\frac{\pi}{4}$, $\frac{9\pi}{4}$ i $-\frac{7\pi}{4}$ różnią się o pełne obroty $2\pi$, więc wskazują ten sam punkt $P$ i mają te same wartości funkcji. Przesuń suwak na $45^\circ$ i $-315^\circ$ – punkt nie drgnie.'
    state: { alfa: 405, znaki: false }
  - title: Znaki w ćwiartkach
    text: 'Znak sinusa to znak $y$, znak cosinusa to znak $x$, a tangens jest dodatni, gdy oba znaki są takie same. Dla $150^\circ$ (II ćwiartka): $y > 0$, $x < 0$ – dodatni tylko sinus.'
    focus: cwiartki
    state: { alfa: 150, znaki: true }
  - title: Kąty osiowe
    text: 'Dla $\frac{3\pi}{2}$ ramię leży na ujemnej półosi $OY$: $P = (0, -1)$. Współrzędne czytamy wprost: $\sin\frac{3\pi}{2} = -1$, $\cos\frac{3\pi}{2} = 0$, a tangens nie istnieje.'
    state: { alfa: 270, znaki: true }
parts:
  - id: okrag
    name: Okrąg jednostkowy
    text: 'Promień $1$, środek w $(0, 0)$. Dzięki $r = 1$ ilorazy $\frac{y}{r}$ i $\frac{x}{r}$ to po prostu współrzędne punktu.'
  - id: kat
    name: Kąt skierowany α
    text: 'Odmierzany od dodatniej półosi $OX$: przeciwnie do ruchu wskazówek zegara – dodatni, zgodnie – ujemny. Może mieć więcej niż pełny obrót.'
  - id: ramie
    name: Ramię końcowe
    text: 'Promień $OP$. Dodanie $2k\pi$ nie zmienia jego położenia.'
  - id: cosinus
    name: cos α = x
    text: 'Pierwsza współrzędna punktu $P$. Ujemna na lewo od osi $OY$ (II i III ćwiartka).'
  - id: sinus
    name: sin α = y
    text: 'Druga współrzędna punktu $P$. Ujemna pod osią $OX$ (III i IV ćwiartka).'
  - id: tangens
    name: tg α = y / x
    text: 'Iloraz współrzędnych. Nie istnieje, gdy $x = 0$, czyli gdy ramię leży na osi $OY$.'
  - id: cwiartki
    name: Ćwiartki
    text: 'W I wszystkie funkcje są dodatnie, w II tylko sinus, w III tylko tangens, w IV tylko cosinus – to wynika wprost ze znaków $x$ i $y$.'
```

Wróćmy do gondoli na diabelskim młynie z początku lekcji. Aby opisać obrót w dowolnym kierunku i przez dowolną liczbę pełnych kół, wprowadzamy pojęcie **kąta skierowanego** w układzie współrzędnych:

1. Wierzchołek kąta umieszczamy w początku układu współrzędnych $O = (0, 0)$.
2. Ramię początkowe kładziemy zawsze na dodatniej półosi $OX$.
3. Ramię końcowe otrzymujemy przez obrót ramienia początkowego wokół punktu $O$:
   - obrót **przeciwny do ruchu wskazówek zegara** daje kąt **dodatni** ($\alpha > 0$), na przykład $\alpha = \frac{5\pi}{4}$ ($225^\circ$) lub $\alpha = \frac{9\pi}{4}$ ($405^\circ$, czyli jeden pełny obrót $2\pi$ i jeszcze $\frac{\pi}{4}$),
   - obrót **zgodny z ruchem wskazówek zegara** daje kąt **ujemny** ($\alpha < 0$), na przykład $\alpha = -\frac{\pi}{3}$ ($-60^\circ$).

Zwróć uwagę na niezwykle ważny fakt geometryczny: obrót ramienia końcowego o dowolną całkowitą wielokrotność kąta pełnego ($k \cdot 360^\circ$, czyli $2k\pi$ dla $k \in \mathbb{Z}$) sprowadza to ramię dokładnie na **to samo miejsce**. Przykładowo kąty $\frac{\pi}{4}$, $\frac{9\pi}{4}$ (czyli $\frac{\pi}{4} + 2\pi$) oraz $-\frac{7\pi}{4}$ (czyli $\frac{\pi}{4} - 2\pi$) mają wspólne ramię końcowe i dokładnie te same współrzędne punktów na tym ramieniu.

Dzięki temu znana Ci z zakresu podstawowego definicja w układzie współrzędnych działa bez najmniejszej modyfikacji dla **każdej** liczby rzeczywistej $\alpha \in \mathbb{R}$.

```callout
kind: definicja
title: Funkcje trygonometryczne dowolnego kąta skierowanego
text: |
  Niech $\alpha$ będzie dowolnym kątem skierowanym (w stopniach lub w radianach) w położeniu standardowym w układzie współrzędnych. Wybierzmy na jego ramieniu końcowym dowolny punkt $P = (x, y)$ różny od początku układu $(0, 0)$ i oznaczmy jego odległość od punktu $O = (0, 0)$ przez $r = \sqrt{x^2 + y^2} > 0$. Wówczas definiujemy:

  $$
  \sin\alpha = \frac{y}{r} \qquad\qquad \cos\alpha = \frac{x}{r}
  $$

  oraz – pod warunkiem, że $x \neq 0$ (czyli ramię końcowe nie leży na osi $OY$, co oznacza $\alpha \neq \frac{\pi}{2} + k\pi$ dla $k \in \mathbb{Z}$):

  $$
  \operatorname{tg}\alpha = \frac{y}{x}
  $$

  Jeżeli punkt $P = (x, y)$ wybierzemy na **okręgu jednostkowym** o środku $(0, 0)$ i promieniu $r = 1$, mianowniki ułamków $\frac{y}{r}$ i $\frac{x}{r}$ stają się równe $1$. Wtedy współrzędne punktu $P$ są bezpośrednio wartościami cosinusa i sinusa kąta $\alpha$:

  $$
  P = (\cos\alpha,\; \sin\alpha)
  $$
```

Interpretacja na okręgu jednostkowym $x^2 + y^2 = 1$ wyjaśnia od razu trzy kluczowe fakty bez żadnego dodatkowego dowodu:

- Ponieważ każdy punkt okręgu o promieniu $1$ ma obie współrzędne w przedziale $[-1, 1]$, dla każdego kąta rzeczywistego $\alpha$ zachodzą nierówności $-1 \le \sin\alpha \le 1$ oraz $-1 \le \cos\alpha \le 1$.
- Ponieważ punkt $P = (\cos\alpha, \sin\alpha)$ leży na okręgu o równaniu $x^2 + y^2 = 1$, **jedynka trygonometryczna** $\cos^2\alpha + \sin^2\alpha = 1$ pozostaje prawdziwa dla **każdego** kąta $\alpha \in \mathbb{R}$, także ujemnego i większego od $180^\circ$.
- Dla każdego kąta $\alpha$, przy którym $\cos\alpha \neq 0$, zachodzi równość $\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$ (ponieważ iloraz $\frac{y}{r}$ i $\frac{x}{r}$ po skróceniu promienia $r$ daje $\frac{y}{x}$).

## Znaki funkcji w czterech ćwiartkach i kąty osiowe

Ponieważ promień $r = \sqrt{x^2 + y^2}$ jest **zawsze dodatni**, o znaku sinusa ($\frac{y}{r}$) decyduje wyłącznie znak współrzędnej $y$, o znaku cosinusa ($\frac{x}{r}$) decyduje wyłącznie znak współrzędnej $x$, a o znaku tangensa ($\frac{y}{x}$) decyduje to, czy współrzędne $x$ i $y$ mają te same znaki, czy przeciwne.

```text
                      y ^
                        |
   II cwiartka          |          I cwiartka
   (x < 0, y > 0)       |          (x > 0, y > 0)
   dodatni tylko:       |          dodatnie:
       sin a            |          sin a, cos a, tg a
                        |
   ---------------------+---------------------> x
                        |
   III cwiartka         |          IV cwiartka
   (x < 0, y < 0)       |          (x > 0, y < 0)
   dodatni tylko:       |          dodatni tylko:
       tg a             |          cos a
                        |
```

Sprawdź zestawienie znaków we wszystkich czterech ćwiartkach układu współrzędnych (dla kątów z pierwszego pełnego obrotu; dla pozostałych kątów dodajemy lub odejmujemy $2k\pi$, gdzie $k \in \mathbb{Z}$):

| Ćwiartka | Zakres kątów z przedziału $(0, 2\pi)$ | Znak $x$ | Znak $y$ | $\sin\alpha = \frac{y}{r}$ | $\cos\alpha = \frac{x}{r}$ | $\operatorname{tg}\alpha = \frac{y}{x}$ |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| I ćwiartka | $\left(0, \frac{\pi}{2}\right)$ czyli $(0^\circ, 90^\circ)$ | $+$ | $+$ | $+$ | $+$ | $+$ |
| II ćwiartka | $\left(\frac{\pi}{2}, \pi\right)$ czyli $(90^\circ, 180^\circ)$ | $-$ | $+$ | $+$ | $-$ | $-$ |
| III ćwiartka | $\left(\pi, \frac{3\pi}{2}\right)$ czyli $(180^\circ, 270^\circ)$ | $-$ | $-$ | $-$ | $-$ | $+$ |
| IV ćwiartka | $\left(\frac{3\pi}{2}, 2\pi\right)$ czyli $(270^\circ, 360^\circ)$ | $+$ | $-$ | $-$ | $+$ | $-$ |

```callout
kind: wskazowka
title: Rymowanka pomocnicza – ale rysunek daje pełną pewność
text: 'Popularna szkolna rymowanka brzmi: *„W pierwszej wszystkie są dodatnie, w drugiej tylko sinus, w trzeciej tangens (i cotangens), a w czwartej cosinus”*. Traktuj ją wyłącznie jako szybką podpowiedź – w razie wątpliwości narysuj mały układ współrzędnych i sprawdź znak $x$ (cosinus) oraz znak $y$ (sinus) punktu w danej ćwiartce.'
```

Co dzieje się na samych półosiach układu współrzędnych (dla kątów osiowych $0$, $\frac{\pi}{2}$, $\pi$, $\frac{3\pi}{2}$)? Wystarczy odczytać współrzędne punktu przecięcia osi z okręgiem jednostkowym! Na przykład dla kąta $\alpha = \frac{3\pi}{2}$ ($270^\circ$) ramię końcowe leży na ujemnej półosi $OY$, więc punkt na okręgu jednostkowym to $P = (0, -1)$. Stąd od razu dostajemy $\sin\frac{3\pi}{2} = -1$ oraz $\cos\frac{3\pi}{2} = 0$, natomiast $\operatorname{tg}\frac{3\pi}{2}$ **nie istnieje**, ponieważ pierwsza współrzędna $x$ wynosi $0$ i nie wolno przez nią dzielić. Analogicznie dla $\alpha = -\frac{\pi}{2}$ ($-90^\circ$) ramię końcowe ląduje w tym samym punkcie $(0, -1)$, więc otrzymujemy identyczne wyniki.

Prześledź dwa klasyczne zadania rachunkowe: najpierw wyznaczenie wartości funkcji ze współrzędnych punktu w III ćwiartce, a następnie obliczenie brakujących funkcji na podstawie jedynki trygonometrycznej w IV ćwiartce.

```derivation
title: Przykład 1 – Punkt na końcowym ramieniu kąta w III ćwiartce
intro: 'Punkt $P = (-6, -8)$ leży na końcowym ramieniu kąta skierowanego $\alpha$. Wyznacz $\sin\alpha$, $\cos\alpha$ oraz $\operatorname{tg}\alpha$.'
steps:
  - label: Krok 1 – Ustalenie ćwiartki i zapisanie wzoru na odległość r
    text: 'Obie współrzędne punktu $P$ są ujemne ($x = -6$, $y = -8$), więc ramię końcowe leży w III ćwiartce. Obliczamy odległość $r$ punktu $P$ od początku układu współrzędnych:'
    eq: 'r = \sqrt{(-6)^2 + (-8)^2}'
    op: 'Podnosimy obie współrzędne do kwadratu i dodajemy otrzymane liczby'
    why: 'Kwadrat liczby ujemnej jest dodatni: $(-6)^2 = 36$ oraz $(-8)^2 = 64$.'
  - label: Krok 2 – Obliczenie promienia r
    eq: 'r = \sqrt{100}'
    op: 'Wyciągamy pierwiastek kwadratowy z liczby $100$'
    why: 'Odległość $r$ jest liczbą ściśle dodatnią, więc otrzymujemy $r = 10$.'
  - label: Krok 3 – Wartość promienia r
    eq: 'r = 10'
    op: 'Obliczamy sinus kąta $\alpha$ z definicji $\sin\alpha = \frac{y}{r}$'
    why: 'Podstawiamy $y = -8$ oraz $r = 10$, a następnie skracamy ułamek przez $2$.'
  - label: Krok 4 – Obliczenie sinusa
    eq: '\sin\alpha = \frac{-8}{10}'
    op: 'Skracamy licznik i mianownik ułamka przez $2$'
    why: 'Zapisujemy wynik w postaci ułamka nieskracalnego.'
  - label: Krok 5 – Uproszczona wartość sinusa
    eq: '\sin\alpha = -\frac{4}{5}'
    op: 'Wyznaczamy cosinus kąta $\alpha$ ze wzoru $\cos\alpha = \frac{x}{r}$'
    why: 'Podstawiamy ujemną współrzędną $x = -6$ oraz odległość $r = 10$ do definicji cosinusa.'
  - label: Krok 6 – Obliczenie cosinusa
    eq: '\cos\alpha = \frac{-6}{10}'
    op: 'Skracamy licznik i mianownik ułamka przez $2$'
    why: 'Otrzymujemy najprostszą postać cosinusa w III ćwiartce.'
  - label: Krok 7 – Uproszczona wartość cosinusa
    eq: '\cos\alpha = -\frac{3}{5}'
    op: 'Wyznaczamy tangens ze wzoru $\operatorname{tg}\alpha = \frac{y}{x}$'
    why: 'Współrzędna $x = -6$ jest różna od zera, więc tangens istnieje. Dzielenie dwóch liczb ujemnych da wynik dodatni.'
  - label: Krok 8 – Obliczenie tangensa
    eq: '\operatorname{tg}\alpha = \frac{-8}{-6}'
    op: 'Skracamy znaki minus oraz dzielimy licznik i mianownik przez $2$'
    why: 'Otrzymujemy najprostszą postać ułamka dodatniego, zgodną ze znakiem tangensa w III ćwiartce.'
  - label: Krok 9 – Ostateczna wartość tangensa
    eq: '\operatorname{tg}\alpha = \frac{4}{3}'
result: 'Dla kąta $\alpha$ wyznaczonego przez punkt $P = (-6, -8)$ zachodzą równości: $\sin\alpha = -\frac{4}{5}$, $\cos\alpha = -\frac{3}{5}$ oraz $\operatorname{tg}\alpha = \frac{4}{3}$.'
```

```derivation
title: Przykład 2 – Wyznaczanie sinusa i tangensa z podanego cosinusa w IV ćwiartce
intro: 'Wiemy, że $\cos\alpha = \frac{5}{13}$ oraz $\alpha \in \left(\frac{3\pi}{2},\; 2\pi\right)$. Oblicz $\sin\alpha$ i $\operatorname{tg}\alpha$.'
steps:
  - label: Krok 1 – Ustalenie znaków funkcji na podstawie przedziału kąta
    text: 'Przedział $\left(\frac{3\pi}{2},\; 2\pi\right)$ to IV ćwiartka, w której $x > 0$ i $y < 0$. Wynika stąd, że $\sin\alpha < 0$ oraz $\operatorname{tg}\alpha < 0$. Zapisujemy jedynkę trygonometryczną:'
    eq: '\sin^2\alpha + \cos^2\alpha = 1'
    op: 'Podstawiamy $\cos\alpha = \frac{5}{13}$ do jedynki trygonometrycznej'
    why: 'Jedynka trygonometryczna łączy kwadraty sinusa i cosinusa dla każdego kąta rzeczywistego, pozwalając wyznaczyć $\sin^2\alpha$.'
  - label: Krok 2 – Podstawienie wartości cosinusa
    eq: '\sin^2\alpha + \left(\frac{5}{13}\right)^2 = 1'
    op: 'Podnosimy $\frac{5}{13}$ do kwadratu i odejmujemy $\frac{25}{169}$ od obu stron równania'
    why: 'Izolujemy $\sin^2\alpha$ po lewej stronie równania.'
  - label: Krok 3 – Wyznaczenie kwadratu sinusa
    eq: '\sin^2\alpha = 1 - \frac{25}{169}'
    op: 'Zapisujemy jedynkę jako $\frac{169}{169}$ i wykonujemy odejmowanie ułamków'
    why: 'Sprowadzamy różnicę do jednego ułamka zwykłego, aby móc wyciągnąć pierwiastek.'
  - label: Krok 4 – Uproszczona wartość kwadratu sinusa
    eq: '\sin^2\alpha = \frac{144}{169}'
    op: 'Wyciągamy pierwiastek kwadratowy i wybieramy znak ujemny'
    why: 'Równanie $t^2 = \frac{144}{169}$ ma dwa rozwiązania: $\frac{12}{13}$ i $-\frac{12}{13}$. Ponieważ kąt $\alpha$ leży w IV ćwiartce, gdzie współrzędna $y$ jest ujemna, odrzucamy wartość dodatnią.'
  - label: Krok 5 – Wartość sinusa w IV ćwiartce
    eq: '\sin\alpha = -\frac{12}{13}'
    op: 'Obliczamy tangens ze wzoru ilorazowego $\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$'
    why: 'Ponieważ $\cos\alpha = \frac{5}{13} \neq 0$, dzielenie przez cosinus jest dozwolone i daje bezpośrednio tangens.'
  - label: Krok 6 – Podstawienie do wzoru na tangens
    eq: '\operatorname{tg}\alpha = \frac{-\frac{12}{13}}{\frac{5}{13}}'
    op: 'Zamieniamy dzielenie przez $\frac{5}{13}$ na mnożenie przez odwrotność $\frac{13}{5}$'
    why: 'Rozpisanie dzielenia na mnożenie pozwala bezpiecznie skrócić wspólny czynnik $13$.'
  - label: Krok 7 – Mnożenie przez odwrotność
    eq: '\operatorname{tg}\alpha = -\frac{12}{13} \cdot \frac{13}{5}'
    op: 'Skracamy liczbę $13$ w liczniku i mianowniku'
    why: 'Wspólny czynnik $13$ znosi się, pozostawiając ułamek nieskracalny.'
  - label: Krok 8 – Ostateczna wartość tangensa
    eq: '\operatorname{tg}\alpha = -\frac{12}{5}'
result: 'W IV ćwiartce dla kąta o cosinusie równym $\frac{5}{13}$ otrzymujemy $\sin\alpha = -\frac{12}{13}$ oraz $\operatorname{tg}\alpha = -\frac{12}{5}$.'
```

Poćwicz szybkie rozpoznawanie miar łukowych i położeń kątów w ćwiartkach za pomocą poniższego zestawienia.

```match
title: Połącz zapis kąta z odpowiadającą mu miarą lub położeniem
pairs:
  - { left: '$120^\circ$', right: '$\frac{2\pi}{3}$' }
  - { left: '$\frac{5\pi}{4}$', right: '$225^\circ$ (III ćwiartka)' }
  - { left: '$-90^\circ$', right: '$-\frac{\pi}{2}$ (ujemna półoś $OY$)' }
  - { left: '$\frac{11\pi}{6}$', right: '$330^\circ$ (IV ćwiartka)' }
  - { left: '$420^\circ$', right: 'to samo ramię końcowe co $60^\circ$' }
```

## Zadania do samodzielnego rozwiązania

Rozwiąż poniższe trzy zadania samodzielnie w zeszycie, a dopiero potem odsłoń kolejne kroki rozwiązania i porównaj argumentację.

```reveal
title: Zadanie 1 – Zamiana miar i ustalanie ćwiartki dla kątów ujemnych oraz większych od 180°
prompt: 'Dla kąta $\alpha = \frac{4\pi}{3}$ wyznacz miarę stopniową i określ znaki liczb $\sin\alpha$, $\cos\alpha$ oraz $\operatorname{tg}\alpha$. Następnie dla kąta $\beta = -300^\circ$ wyznacz miarę łukową oraz wskaż, w której ćwiartce leży ramię końcowe kąta $\beta$.'
hint: 'Aby zamienić radiany na stopnie, wstaw $180^\circ$ w miejsce $\pi$. Przy kącie ujemnym $-300^\circ$ dodaj pełny obrót $360^\circ$, aby odczytać położenie ramienia końcowego w pierwszym obrocie.'
steps:
  - label: Krok 1 – Zamiana kąta α z radianów na stopnie
    eq: '\alpha = \frac{4\pi}{3} \cdot \frac{180^\circ}{\pi}'
    op: 'Skracamy $\pi$ oraz dzielimy $180^\circ$ przez $3$'
    why: 'Otrzymujemy $4 \cdot 60^\circ$, co pozwala odczytać ćwiartkę na podstawie znanych przedziałów stopniowych.'
  - label: Krok 2 – Miara stopniowa kąta α i znaki funkcji
    eq: '\alpha = 240^\circ'
    note: 'Ponieważ $180^\circ < 240^\circ < 270^\circ$, kąt $\alpha$ leży w III ćwiartce ($x < 0$, $y < 0$). Zatem $\sin\alpha < 0$, $\cos\alpha < 0$ oraz $\operatorname{tg}\alpha > 0$.'
    op: 'Przechodzimy do kąta $\beta = -300^\circ$ i zamieniamy stopnie na radiany, mnożąc przez $\frac{\pi}{180^\circ}$'
    why: 'Znak minus pozostaje przy przeliczaniu bez zmian, ponieważ określa kierunek obrotu zgodny z ruchem wskazówek zegara.'
  - label: Krok 3 – Zamiana kąta β na radiany
    text: 'Przeliczamy teraz kąt $\beta = -300^\circ$ na miarę łukową:'
    eq: '\beta = -300^\circ \cdot \frac{\pi}{180^\circ}'
    op: 'Skracamy symbol stopni oraz dzielimy liczby $300$ i $180$ przez ich największy wspólny dzielnik $60$'
    why: 'Dzielenie licznika i mianownika przez największy wspólny dzielnik $60$ daje postać nieskracalną.'
  - label: Krok 4 – Miara łukowa kąta β
    eq: '\beta = -\frac{5\pi}{3}'
    op: 'Dodajemy do kąta $\beta = -300^\circ$ jeden pełny obrót $360^\circ$, aby wyznaczyć położenie jego ramienia końcowego'
    why: 'Dodanie kąta pełnego $360^\circ$ nie zmienia położenia ramienia końcowego, a daje czytelny kąt z przedziału $(0^\circ, 360^\circ)$.'
  - label: Krok 5 – Wyznaczenie równoważnego kąta dodatniego dla β
    eq: '-300^\circ + 360^\circ = 60^\circ'
    note: 'Ponieważ $0^\circ < 60^\circ < 90^\circ$, ramię końcowe kąta $\beta$ leży w I ćwiartce układu współrzędnych.'
result: 'Kąt $\alpha = \frac{4\pi}{3}$ (czyli $240^\circ$) leży w III ćwiartce, więc $\sin\alpha < 0$, $\cos\alpha < 0$ i $\operatorname{tg}\alpha > 0$. Kąt $\beta = -300^\circ$ (czyli $-\frac{5\pi}{3}$) ma to samo ramię końcowe co $60^\circ$, więc leży w I ćwiartce.'
```

```reveal
title: Zadanie 2 – Punkt na końcowym ramieniu w IV ćwiartce i odczytanie miary kąta
prompt: 'Na końcowym ramieniu kąta skierowanego $\alpha \in [0, 2\pi)$ leży punkt $P = \left(2\sqrt{3},\; -2\right)$. Oblicz $\sin\alpha$, $\cos\alpha$ oraz $\operatorname{tg}\alpha$, a następnie wyznacz dokładną miarę kąta $\alpha$ w radianach.'
hint: 'Najpierw oblicz odległość $r = \sqrt{x^2 + y^2}$. Kiedy już otrzymasz $\sin\alpha$ i $\cos\alpha$, porównaj ich wartości bezwzględne z tabelą dla kątów $30^\circ, 45^\circ, 60^\circ$ i wykorzystaj położenie punktu w IV ćwiartce.'
steps:
  - label: Krok 1 – Obliczenie odległości r punktu P od początku układu
    text: 'Odczytujemy współrzędne punktu $P$: $x = 2\sqrt{3} > 0$ oraz $y = -2 < 0$ (IV ćwiartka). Wstawiamy współrzędne do wzoru na promień $r$:'
    eq: 'r = \sqrt{\left(2\sqrt{3}\right)^2 + (-2)^2}'
    op: 'Obliczamy oba kwadraty pod pierwiastkiem: $\left(2\sqrt{3}\right)^2 = 4 \cdot 3 = 12$ oraz $(-2)^2 = 4$'
    why: 'Kwadrat iloczynu równa się iloczynowi kwadratów czynników, a suma $12 + 4$ pod pierwiastkiem wynosi $16$.'
  - label: Krok 2 – Suma kwadratów pod pierwiastkiem
    eq: 'r = \sqrt{16}'
    op: 'Wyciągamy pierwiastek kwadratowy z liczby $16$'
    why: 'Odległość $r$ punktu od początku układu współrzędnych jest liczbą dodatnią.'
  - label: Krok 3 – Wartość promienia r
    eq: 'r = 4'
    op: 'Podstawiamy $y = -2$ oraz $r = 4$ do wzoru $\sin\alpha = \frac{y}{r}$'
    why: 'Korzystamy bezpośrednio z definicji sinusa kąta skierowanego w układzie współrzędnych.'
  - label: Krok 4 – Podstawienie do wzoru na sinus
    eq: '\sin\alpha = \frac{-2}{4}'
    op: 'Skracamy licznik i mianownik przez $2$'
    why: 'Otrzymujemy nieskracalną wartość sinusa w IV ćwiartce.'
  - label: Krok 5 – Wartość sinusa kąta α
    eq: '\sin\alpha = -\frac{1}{2}'
    op: 'Wyznaczamy cosinus ze wzoru $\cos\alpha = \frac{x}{r}$ dla $x = 2\sqrt{3}$ i $r = 4$'
    why: 'Wstawiamy dodatnią współrzędną $x = 2\sqrt{3}$ oraz promień $r = 4$.'
  - label: Krok 6 – Podstawienie do wzoru na cosinus
    eq: '\cos\alpha = \frac{2\sqrt{3}}{4}'
    op: 'Skracamy licznik i mianownik przez $2$'
    why: 'Otrzymujemy uproszczoną wartość cosinusa.'
  - label: Krok 7 – Wartość cosinusa kąta α
    eq: '\cos\alpha = \frac{\sqrt{3}}{2}'
    op: 'Obliczamy tangens ze wzoru $\operatorname{tg}\alpha = \frac{y}{x}$'
    why: 'Podstawiamy $y = -2$ oraz $x = 2\sqrt{3} \neq 0$.'
  - label: Krok 8 – Podstawienie do wzoru na tangens
    eq: '\operatorname{tg}\alpha = \frac{-2}{2\sqrt{3}}'
    op: 'Skracamy przez $2$, a następnie mnożymy licznik i mianownik przez $\sqrt{3}$'
    why: 'Usunięcie niewymierności z mianownika daje standardową postać $-\frac{\sqrt{3}}{3}$.'
  - label: Krok 9 – Ostateczna wartość tangensa
    eq: '\operatorname{tg}\alpha = -\frac{\sqrt{3}}{3}'
    op: 'Wyznaczamy miarę kąta $\alpha \in [0, 2\pi)$ leżącego w IV ćwiartce'
    why: 'W I ćwiartce cosinus równy $\frac{\sqrt{3}}{2}$ i sinus równy $\frac{1}{2}$ odpowiadają kątowi $\frac{\pi}{6}$. Punkt $P$ jest symetryczny względem osi $OX$ (ma przeciwną współrzędną $y$), więc kąt $\alpha$ jest o $\frac{\pi}{6}$ mniejszy od kąta pełnego $2\pi$.'
  - label: Krok 10 – Zapisanie różnicy dla kąta w IV ćwiartce
    eq: '\alpha = 2\pi - \frac{\pi}{6}'
    op: 'Zapisujemy $2\pi$ jako $\frac{12\pi}{6}$ i odejmujemy $\frac{\pi}{6}$'
    why: 'Sprowadzamy różnicę do wspólnego mianownika $6$, aby otrzymać ostateczną miarę łukową.'
  - label: Krok 11 – Miara łukowa kąta α
    eq: '\alpha = \frac{11\pi}{6}'
result: 'Otrzymujemy $\sin\alpha = -\frac{1}{2}$, $\cos\alpha = \frac{\sqrt{3}}{2}$, $\operatorname{tg}\alpha = -\frac{\sqrt{3}}{3}$ oraz dokładną miarę kąta $\alpha = \frac{11\pi}{6}$ (czyli $330^\circ$).'
```

```reveal
title: Zadanie 3 – Wyznaczanie sinusa i cosinusa z tangensa w III ćwiartce
prompt: 'Wiadomo, że $\operatorname{tg}\alpha = \frac{3}{4}$ oraz $\alpha \in \left(\pi,\; \frac{3\pi}{2}\right)$. Oblicz dokładne wartości $\sin\alpha$ oraz $\cos\alpha$.'
hint: 'Zapisz warunek $\frac{\sin\alpha}{\cos\alpha} = \frac{3}{4}$, wyznacz $\sin\alpha$ przez $\cos\alpha$ i podstaw otrzymane wyrażenie do jedynki trygonometrycznej $\sin^2\alpha + \cos^2\alpha = 1$. Na końcu dobierz znak zgodnie z III ćwiartką!'
steps:
  - label: Krok 1 – Wyrażenie sinusa przez cosinus
    text: 'Ponieważ kąt $\alpha$ leży w III ćwiartce, zachodzą nierówności $\sin\alpha < 0$ oraz $\cos\alpha < 0$. Korzystamy ze związku $\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$:'
    eq: '\frac{\sin\alpha}{\cos\alpha} = \frac{3}{4}'
    op: 'Mnożymy obie strony równości przez $\cos\alpha$ (wiemy, że $\cos\alpha \neq 0$, ponieważ tangens istnieje)'
    why: 'Chcemy zastąpić w jedynce trygonometrycznej dwie niewiadome jedną niewiadomą $\cos\alpha$.'
  - label: Krok 2 – Zależność liniowa między sinusem i cosinusem
    eq: '\sin\alpha = \frac{3}{4}\cos\alpha'
    op: 'Podstawiamy wyrażenie $\frac{3}{4}\cos\alpha$ w miejsce $\sin\alpha$ do jedynki trygonometrycznej $\sin^2\alpha + \cos^2\alpha = 1$'
    why: 'Otrzymamy równanie zawierające wyłącznie $\cos^2\alpha$.'
  - label: Krok 3 – Podstawienie do jedynki trygonometrycznej
    eq: '\left(\frac{3}{4}\cos\alpha\right)^2 + \cos^2\alpha = 1'
    op: 'Podnosimy ułamek $\frac{3}{4}\cos\alpha$ do kwadratu'
    why: 'Korzystamy ze wzoru na potęgę iloczynu: $\left(\frac{3}{4}\cos\alpha\right)^2 = \frac{9}{16}\cos^2\alpha$.'
  - label: Krok 4 – Rozwinięcie kwadratu
    eq: '\frac{9}{16}\cos^2\alpha + \cos^2\alpha = 1'
    op: 'Zapisujemy $\cos^2\alpha$ jako $\frac{16}{16}\cos^2\alpha$ i dodajemy wyrazy podobne'
    why: 'Sprowadzamy współczynniki przy $\cos^2\alpha$ do wspólnego mianownika $16$.'
  - label: Krok 5 – Redukcja wyrazów podobnych
    eq: '\frac{25}{16}\cos^2\alpha = 1'
    op: 'Mnożymy obie strony równania przez odwrotność ułamka $\frac{25}{16}$, czyli przez $\frac{16}{25}$'
    why: 'Wyznaczamy w ten sposób dokładną wartość $\cos^2\alpha$.'
  - label: Krok 6 – Wartość kwadratu cosinusa
    eq: '\cos^2\alpha = \frac{16}{25}'
    op: 'Wyciągamy pierwiastek kwadratowy i wybieramy wartość ujemną ze względu na III ćwiartkę'
    why: 'Równanie $t^2 = \frac{16}{25}$ ma dwa rozwiązania: $\frac{4}{5}$ oraz $-\frac{4}{5}$. W III ćwiartce pierwsza współrzędna $x$ jest ujemna ($\cos\alpha < 0$), więc wartość dodatnią $\frac{4}{5}$ odrzucamy.'
  - label: Krok 7 – Wartość cosinusa
    eq: '\cos\alpha = -\frac{4}{5}'
    op: 'Podstawiamy $\cos\alpha = -\frac{4}{5}$ do równości $\sin\alpha = \frac{3}{4}\cos\alpha$'
    why: 'Wyznaczamy teraz wartość sinusa z wcześniej wyprowadzonego związku liniowego.'
  - label: Krok 8 – Podstawienie do wzoru na sinus
    eq: '\sin\alpha = \frac{3}{4} \cdot \left(-\frac{4}{5}\right)'
    op: 'Skracamy czwórki w liczniku i mianowniku'
    why: 'Mnożenie liczby dodatniej przez ujemną daje ujemną wartość sinusa, zgodną z III ćwiartką.'
  - label: Krok 9 – Wartość sinusa
    eq: '\sin\alpha = -\frac{3}{5}'
result: 'Dla kąta $\alpha \in \left(\pi,\; \frac{3\pi}{2}\right)$ o tangensie równym $\frac{3}{4}$ otrzymujemy $\cos\alpha = -\frac{4}{5}$ oraz $\sin\alpha = -\frac{3}{5}$.'
```

## Sprawdź się

```quiz
title: Sprawdź, jak dobrze rozumiesz radiany i funkcje dowolnego kąta
questions:
  - question: 'Ile wynosi miara łukowa kąta $225^\circ$?'
    options:
      - text: '$\frac{3\pi}{4}$'
        feedback: 'Ułamek $\frac{3\pi}{4}$ odpowiada kątowi $135^\circ$, który leży w II ćwiartce, a nie w III.'
      - text: '$\frac{5\pi}{4}$'
        correct: true
      - text: '$\frac{7\pi}{4}$'
        feedback: 'Ułamek $\frac{7\pi}{4}$ odpowiada kątowi $315^\circ$ (IV ćwiartka).'
      - text: '$\frac{5\pi}{6}$'
        feedback: 'Ułamek $\frac{5\pi}{6}$ odpowiada kątowi $150^\circ$, ponieważ $\frac{\pi}{6} = 30^\circ$.'
    explanation: |
      Mnożymy miarę stopniową przez współczynnik przeliczeniowy $\frac{\pi}{180^\circ}$ i skracamy przez $45^\circ$:

      $$
      225^\circ \cdot \frac{\pi}{180^\circ} = \frac{5\pi}{4}
      $$

      Można również rozłożyć $225^\circ$ jako $180^\circ + 45^\circ$, czyli $\pi + \frac{\pi}{4}$, co daje $\frac{5\pi}{4}$.
  - question: 'O kącie skierowanym $\alpha$ wiadomo, że $\sin\alpha < 0$ oraz $\operatorname{tg}\alpha > 0$. W której ćwiartce układu współrzędnych leży końcowe ramię kąta $\alpha$?'
    options:
      - text: 'W I ćwiartce.'
        feedback: 'W I ćwiartce wszystkie trzy funkcje są dodatnie, więc warunek $\sin\alpha < 0$ nie jest spełniony.'
      - text: 'W II ćwiartce.'
        feedback: 'W II ćwiartce sinus jest dodatni, a tangens ujemny – oba znaki są przeciwne do podanych.'
      - text: 'W IV ćwiartce.'
        feedback: 'W IV ćwiartce sinus jest wprawdzie ujemny, ale cosinus jest dodatni, więc tangens jest ujemny.'
      - text: 'W III ćwiartce.'
        correct: true
    explanation: |
      Warunek $\sin\alpha < 0$ oznacza, że punkt $P = (x, y)$ na końcowym ramieniu leży poniżej osi $OX$ ($y < 0$), czyli w III albo IV ćwiartce.

      Aby iloraz $\operatorname{tg}\alpha = \frac{y}{x}$ był dodatni przy ujemnym liczniku $y < 0$, mianownik $x$ również musi być ujemny ($x < 0$). Obie współrzędne są ujemne wyłącznie w III ćwiartce.
  - question: 'Na końcowym ramieniu kąta skierowanego $\alpha$ leży punkt $P = \left(-1,\; -\sqrt{3}\right)$. Ile wynosi $\cos\alpha$?'
    options:
      - text: '$-\frac{1}{2}$'
        correct: true
      - text: '$-\frac{\sqrt{3}}{2}$'
        feedback: 'Liczba $-\frac{\sqrt{3}}{2}$ jest wartością sinusa ($\frac{y}{r}$), a nie cosinusa ($\frac{x}{r}$).'
      - text: '$\frac{1}{2}$'
        feedback: 'Uwaga na znak: pierwsza współrzędna punktu $P$ wynosi $x = -1 < 0$, więc cosinus musi być ujemny.'
      - text: '$\sqrt{3}$'
        feedback: 'Liczba $\sqrt{3}$ to wartość tangensa ($\frac{-\sqrt{3}}{-1}$); cosinus żadnego kąta nie może przekraczać $1$.'
    explanation: |
      Najpierw obliczamy odległość $r$ punktu $P = \left(-1,\; -\sqrt{3}\right)$ od początku układu współrzędnych:

      $$
      r = \sqrt{(-1)^2 + \left(-\sqrt{3}\right)^2}
      $$

      $$
      r = \sqrt{1 + 3}
      $$

      $$
      r = 2
      $$

      Następnie podstawiamy pierwszą współrzędną $x = -1$ oraz odległość $r = 2$ do definicji cosinusa:

      $$
      \cos\alpha = -\frac{1}{2}
      $$
  - question: 'Jaką wartość ma wyrażenie $\sin\frac{3\pi}{2} + \cos(-\pi)$?'
    options:
      - text: '$0$'
        feedback: 'Sprawdź oba składniki na okręgu jednostkowym: żaden z nich nie wynosi $+1$.'
      - text: '$-1$'
        feedback: 'Oba składniki wynoszą tutaj $-1$, więc ich suma wynosi $-2$, a nie $-1$ (wynik $-1$ powstałby na przykład po błędnym odczytaniu jednego ze składników jako $0$).'
      - text: '$-2$'
        correct: true
      - text: '$2$'
        feedback: 'Punkty $(0, -1)$ oraz $(-1, 0)$ leżą na ujemnych półosiach, więc obie wartości są ujemne.'
    explanation: |
      Odczytujemy położenie obu kątów na okręgu jednostkowym:

      1. Dla kąta $\frac{3\pi}{2}$ ($270^\circ$) punkt leży na ujemnej półosi $OY$, czyli $P_1 = (0, -1)$, stąd:

      $$
      \sin\frac{3\pi}{2} = -1
      $$

      2. Dla kąta $-\pi$ ($-180^\circ$) punkt leży na ujemnej półosi $OX$, czyli $P_2 = (-1, 0)$, stąd:

      $$
      \cos(-\pi) = -1
      $$

      Dodając obie wartości, otrzymujemy $-1 + (-1) = -2$.
```

## Podsumowanie

- **Miara łukowa (radian):** miara łukowa kąta środkowego wynosi $\alpha = \frac{l}{r}$, gdzie $l$ jest długością łuku, a $r$ promieniem okręgu. Kąt półpełny $180^\circ$ odpowiada dokładnie liczbie $\pi$, skąd wynikają przeliczenia $\alpha_{\text{rad}} = \alpha_{\text{st}} \cdot \frac{\pi}{180^\circ}$ oraz $\alpha_{\text{st}} = \alpha_{\text{rad}} \cdot \frac{180^\circ}{\pi}$.
- **Brak symbolu stopnia oznacza radiany:** zapisy $\sin 2$ oraz $\sin 2^\circ$ oznaczają różne liczby, ponieważ $2\text{ rad} \approx 114{,}6^\circ$ leży w II ćwiartce.
- **Funkcje dowolnego kąta na okręgu jednostkowym:** dla dowolnego kąta skierowanego $\alpha \in \mathbb{R}$ i punktu $P = (x, y)$ na jego ramieniu końcowym (w odległości $r = \sqrt{x^2 + y^2} > 0$) zachodzą wzory $\sin\alpha = \frac{y}{r}$, $\cos\alpha = \frac{x}{r}$ oraz $\operatorname{tg}\alpha = \frac{y}{x}$ (dla $x \neq 0$). Na okręgu jednostkowym ($r = 1$) współrzędne punktu to wprost $(\cos\alpha, \sin\alpha)$.
- **Znaki w ćwiartkach i brak wyjątków dla jedynki:** znaki wszystkich funkcji wynikają wprost ze znaków współrzędnych $x$ i $y$ w danej ćwiartce, a tożsamość $\sin^2\alpha + \cos^2\alpha = 1$ oraz ograniczenia $-1 \le \sin\alpha \le 1$ i $-1 \le \cos\alpha \le 1$ obowiązują dla każdego kąta rzeczywistego.
- **Niezmienniczość przy pełnym obrocie:** dodanie lub odjęcie dowolnej całkowitej wielokrotności kąta pełnego ($2k\pi$ lub $k \cdot 360^\circ$, gdzie $k \in \mathbb{Z}$) nie zmienia położenia ramienia końcowego, a więc nie zmienia wartości żadnej funkcji trygonometrycznej.
