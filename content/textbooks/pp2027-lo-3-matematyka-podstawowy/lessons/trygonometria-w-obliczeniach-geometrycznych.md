---
title: "Trygonometria w polu trójkąta, równoległoboku i tożsamościach z jedynką trygonometryczną"
requirements: ["IV.3"]
minutes: 45
status: szkic
goals:
  - wyprowadzisz i zastosujesz wzory na pole trójkąta i równoległoboku z sinusem kąta między bokami – także dla kątów rozwartych,
  - uzasadnisz, dlaczego jedynka trygonometryczna działa również w II ćwiartce, i wyznaczysz brakujące funkcje trygonometryczne z jednej danej z poprawnym wyborem znaku,
  - wykorzystasz trygonometrię do obliczania pól, wysokości i kątów w trójkątach, rombach i trapezach,
  - połączysz współczynnik kierunkowy prostej z tangensem kąta jej nachylenia do osi OX.
keywords: [pole trójkąta, pole równoległoboku, pole rombu, jedynka trygonometryczna, tożsamości trygonometryczne, kąt rozwarty, kąt nachylenia prostej]
---

## Działka bez kąta prostego – jak policzyć pole, gdy wysokość spada do rzeki?

Wyobraź sobie pracę geodety, który ma wyznaczyć pole trójkątnej działki leżącej nad zakolem rzeki. Bez trudu zmierzył taśmą dwa boki działki ($a = 40\text{ m}$ oraz $b = 30\text{ m}$) i teodolitem odczytał kąt między nimi ($\gamma = 120^\circ$). Kłopot w tym, że trójkąt jest **rozwartokątny**: jeśli opuścisz wysokość z wierzchołka na przedłużenie boku $a$, ta wysokość wpadnie poza działkę, prosto do rzeki!

Czy naprawdę trzeba wchodzić z miarką do wody? Nie! Wystarczy jeden niezwykle poręczny wzór:

$$
P = \frac{1}{2} a b \sin\gamma
$$

Ale zaraz – **dlaczego** ten sam wzór działa zarówno dla kąta ostrego, prostego, jak i rozwartego? Rozłóżmy to na czynniki pierwsze!

## Głębokie „dlaczego?”: wysokość trójkąta rozwartokątnego i wzory na pola

```scene
model: matematyka/trygonometria-polokregu-0-180
title: Wysokość i pole działki
caption: 'Przeciągnij wierzchołek B po łuku albo przesuń suwak kąta γ. Fioletowa wysokość ma zawsze długość b · sin γ – także wtedy, gdy spada poza trójkąt.'
height: 470
params: { tryb: pole, a: 40, b: 30, jednostka: m }
controls:
  - { id: alfa, label: 'Kąt γ', type: slider, min: 1, max: 179, step: 1, value: 60, unit: '°' }
  - id: figura
    label: Figura
    type: choice
    value: trojkat
    options:
      - { value: trojkat, label: trójkąt }
      - { value: rownoleglobok, label: równoległobok }
steps:
  - title: Kąt ostry – wysokość w środku
    text: 'Boki działki $a = 40\text{ m}$ i $b = 30\text{ m}$, kąt między nimi $\gamma = 60^\circ$. Wysokość opuszczona z $B$ leży w trójkącie: $h = b \sin\gamma = 30 \cdot \sin 60^\circ \approx 25{,}98\text{ m}$.'
    focus: wysokosc
    state: { alfa: 60, figura: trojkat }
  - title: Kąt prosty – bok b jest wysokością
    text: 'Dla $\gamma = 90^\circ$ wysokość to sam bok $b$. Wzór się zgadza: $\sin 90^\circ = 1$, więc $h = b$ i $P = \frac{1}{2} \cdot 40 \cdot 30 = 600\text{ m}^2$.'
    state: { alfa: 90, figura: trojkat }
  - title: Kąt rozwarty – wysokość wpada do rzeki
    text: 'Dla $\gamma = 120^\circ$ spodek wysokości $D$ leży na **przedłużeniu** boku $a$, poza działką. W trójkącie prostokątnym $BDC$ kąt przy $C$ ma $180^\circ - 120^\circ = 60^\circ$.'
    focus: przedluzenie
    state: { alfa: 120, figura: trojkat }
  - title: Ten sam sinus, ta sama wysokość
    text: 'Z trójkąta $BDC$: $h = b \sin(180^\circ - \gamma) = 30 \sin 60^\circ$. A że $\sin(180^\circ - \gamma) = \sin\gamma$, to $h = b \sin\gamma \approx 25{,}98\text{ m}$ – dokładnie jak dla $60^\circ$.'
    focus: wysokosc
    state: { alfa: 120, figura: trojkat }
  - title: Pole działki bez wchodzenia do rzeki
    text: '$P = \frac{1}{2} a b \sin\gamma = \frac{1}{2} \cdot 40 \cdot 30 \cdot \sin 120^\circ = 300\sqrt{3} \approx 519{,}6\text{ m}^2$.'
    state: { alfa: 120, figura: trojkat }
  - title: Równoległobok – dwa takie trójkąty
    text: 'Przekątna dzieli równoległobok o bokach $a$, $b$ i kącie $\gamma$ na dwa przystające trójkąty. Dlatego $P = a b \sin\gamma$ – dwa razy więcej niż pole trójkąta.'
    state: { alfa: 120, figura: rownoleglobok }
parts:
  - id: podstawa
    name: Bok a
    text: 'Leży na osi – na tę prostą opuszczamy wysokość.'
  - id: bok-b
    name: Bok b
    text: 'Drugi bok przy kącie $\gamma$. Wierzchołek $B$ chodzi po łuku o promieniu $b$.'
  - id: kat
    name: Kąt γ
    text: 'Kąt między bokami $a$ i $b$ – może być ostry, prosty albo rozwarty.'
  - id: wysokosc
    name: Wysokość h
    text: '$h = b \sin\gamma$. Dla kąta rozwartego spada na przedłużenie boku $a$.'
  - id: przedluzenie
    name: Przedłużenie boku a
    text: 'Tu leży spodek $D$ wysokości, gdy kąt $\gamma$ jest rozwarty.'
  - id: kat-przylegly
    name: Kąt 180° − γ
    text: 'Kąt przy $C$ w zewnętrznym trójkącie prostokątnym $BDC$. Ma ten sam sinus co $\gamma$.'
  - id: pole
    name: Pole
    text: '$P = \frac{1}{2} \cdot a \cdot h = \frac{1}{2} a b \sin\gamma$.'
  - id: punkt
    name: Wierzchołek B
    text: 'Przeciągnij go po łuku – zmieni się kąt $\gamma$, a długość $b$ zostanie.'
```

Każdy zna podstawowy wzór na pole trójkąta: $P = \frac{1}{2} a \cdot h$, gdzie $h$ to wysokość opuszczona na bok $a$ (lub na jego przedłużenie). Zobacz, jak wyraża się wysokość $h$ przez drugi bok $b$ i kąt $\gamma$ między bokami $a$ i $b$:

- **Gdy kąt $\gamma$ jest ostry ($0^\circ < \gamma < 90^\circ$)**: wysokość $h$ leży wewnątrz trójkąta i z bokiem $b$ tworzy trójkąt prostokątny. Mamy $\frac{h}{b} = \sin\gamma$, czyli $h = b\sin\gamma$.
- **Gdy kąt $\gamma$ jest prosty ($\gamma = 90^\circ$)**: sam bok $b$ jest wysokością! Zgadza się ze wzorem, bo $\sin 90^\circ = 1$, więc $h = b$, a $P = \frac{1}{2}ab$.
- **Gdy kąt $\gamma$ jest rozwarty ($90^\circ < \gamma < 180^\circ$)**: wysokość $h$ spada na przedłużenie boku $a$ **na zewnątrz** trójkąta! Spójrz na schemat poniżej: w zewnętrznym trójkącie prostokątnym $BDC$ kąt ostry przy wierzchołku $C$ jest **kątem przyległym** do $\gamma$, czyli ma miarę $180^\circ - \gamma$!

```text
              B
              |\  ` . _
              | \       ` . _
              |  \  b         ` . _
            h |   \                 ` . _
              |    \                      ` . _
              |     \                           ` . _
              |180°-g\   gamma (kat rozwarty)         ` . _
              +.......C-------------------------------------A
              D                          a
      (spodek wysokosci poza trojkatem)
```

```derivation
title: 'Wyprowadzenie wysokości i pola dla trójkąta rozwartokątnego'
intro: 'W zewnętrznym trójkącie prostokątnym $BDC$ kąt ostry przy wierzchołku $C$ wynosi $180^\circ - \gamma$, przyprostokątna naprzeciwko to wysokość $h$, a przeciwprostokątna to bok $b$.'
steps:
  - label: 'Krok 1 – Sinus kąta ostrego w trójkącie $BDC$'
    eq: '\frac{h}{b} = \sin(180^\circ - \gamma)'
    op: 'Mnożymy obie strony przez $b$'
    why: 'Chcemy wyznaczyć wysokość $h$ wyrażoną przez bok $b$ i kąt.'
  - eq: 'h = b\sin(180^\circ - \gamma)'
    op: 'Stosujemy wzór redukcyjny $\sin(180^\circ - \gamma) = \sin\gamma$'
    why: 'Kąty przyległe $\gamma$ oraz $180^\circ - \gamma$ mają dokładnie tę samą wartość sinusa.'
  - eq: 'h = b\sin\gamma'
    op: 'Podstawiamy $h = b\sin\gamma$ do wzoru $P = \frac{1}{2} a \cdot h$'
    why: 'Otrzymujemy gotowy wzór na pole bez konieczności mierzenia wysokości poza figurą.'
  - label: 'Krok 2 – Wzór na pole trójkąta'
    eq: 'P = \frac{1}{2} a b \sin\gamma'
result: 'Jeden wspólny wzór **$P = \frac{1}{2} a b \sin\gamma$** działa bez żadnych wyjątków dla każdego kąta $\gamma \in (0^\circ; 180^\circ)$.'
```

A skąd się bierze wzór na pole **równoległoboku** o bokach $a, b$ i kącie $\alpha$ między nimi? Przekątna dzieli równoległobok na **dwa przystające trójkąty** o bokach $a, b$ i kącie $\alpha$. Stąd:

$$
P_{\text{równoległoboku}} = 2 \cdot \frac{1}{2} a b \sin\alpha = a b \sin\alpha
$$

W szczególnym przypadku, gdy $a = b$ (czyli mamy **romb**), dostajemy $P_{\text{rombu}} = a^2\sin\alpha$. I nie ma żadnego znaczenia, czy użyjesz kąta ostrego $\alpha$, czy rozwartego $180^\circ - \alpha$ – ich sinusy są identyczne!

```callout
kind: definicja
title: Trygonometryczne wzory na pola figur
text: 'Dla dowolnego kąta $\gamma \in (0^\circ; 180^\circ)$ między bokami o długościach $a$ i $b$ pole **trójkąta** wynosi $P = \frac{1}{2} a b \sin\gamma$. Pole **równoległoboku** o bokach $a$, $b$ i kącie $\alpha$ między nimi wynosi $P = a b \sin\alpha$, a pole **rombu** o boku $a$ i kącie wewnętrznym $\alpha$ wynosi $P = a^2 \sin\alpha$.'
```

```derivation
title: 'Sprawdźmy to na liczbach: pole działki geodety'
intro: 'Wracamy do trójkątnej działki z początku lekcji: $a = 40\text{ m}$, $b = 30\text{ m}$ oraz kąt między nimi $\gamma = 120^\circ$.'
steps:
  - label: 'Podstawienie danych do wzoru na pole trójkąta'
    eq: 'P = \frac{1}{2} \cdot 40 \cdot 30 \cdot \sin 120^\circ'
    op: 'Obliczamy $\frac{1}{2} \cdot 40 \cdot 30 = 600$ i wstawiamy $\sin 120^\circ = \frac{\sqrt{3}}{2}$'
    why: 'Z wzoru redukcyjnego dla kąta przyległego $180^\circ - 60^\circ$ mamy $\sin 120^\circ = \sin 60^\circ$, czyli $\frac{\sqrt{3}}{2}$.'
  - eq: 'P = 600 \cdot \frac{\sqrt{3}}{2}'
    op: 'Skracamy $600$ przez $2$'
    why: 'Otrzymujemy dokładny wynik z pierwiastkiem.'
  - eq: 'P = 300\sqrt{3}\text{ m}^2'
    op: 'Wyznaczamy przybliżenie dziesiętne ($\sqrt{3} \approx 1{,}732$)'
    why: 'W praktyce geodezyjnej przydaje się przybliżenie wyrażone w metrach kwadratowych.'
  - eq: 'P \approx 519{,}6\text{ m}^2'
result: 'Pole działki wynosi dokładnie **$300\sqrt{3}\text{ m}^2$** (około **$519{,}6\text{ m}^2$**) – bez wchodzenia z miarką do rzeki!'
```

## Skąd się bierze jedynka trygonometryczna i gdzie czyha pułapka znaku?

Często w zadaniu nie znasz miary kąta w stopniach, ale znasz wartość **jednej** funkcji trygonometrycznej (na przykład wiesz, że $\sin\alpha = \frac{5}{13}$), a potrzebujesz dwóch pozostałych ($\cos\alpha$ i $\operatorname{tg}\alpha$). Do gry wchodzą dwie podstawowe **tożsamości trygonometryczne** – sprawdźmy, dlaczego działają one również dla kątów rozwartych!

```scene
model: matematyka/trygonometria-polokregu-0-180
title: Jeden sinus, dwa kąty
caption: 'Suwak α obraca ramię. Przełączniki dorysowują kąt 180° − α i całą prostą przechodzącą przez O i P.'
height: 460
params: { tryb: okrag }
controls:
  - { id: alfa, label: 'Kąt α', type: slider, min: 0, max: 180, step: 1, value: 130, unit: '°' }
  - { id: symetria, label: 'Pokaż kąt 180° − α', type: toggle, value: false }
  - { id: prosta, label: 'Pokaż prostą OP', type: toggle, value: false }
steps:
  - title: Pitagoras także w II ćwiartce
    text: 'Punkt na półokręgu jednostkowym spełnia $x^2 + y^2 = 1$. Dla $\alpha = 130^\circ$ jest $x < 0$, ale $x^2 > 0$ – więc nadal $\sin^2\alpha + \cos^2\alpha = 1$.'
    state: { alfa: 130, symetria: false, prosta: false, r: 1 }
  - title: 'sin α = 5/13 – dwa kandydaci'
    text: 'Na wysokości $y = 5$ przy $r = 13$ leżą dwa punkty: $(12, 5)$ i $(-12, 5)$. Oba dają $\sin\alpha = \frac{5}{13}$, ale cosinusy mają przeciwne znaki: $\pm\frac{12}{13}$.'
    state: { alfa: 22.6198649, symetria: true, prosta: false, r: 13 }
  - title: Kąt rozwarty – wybierz minus
    text: 'Gdy kąt jest rozwarty, punkt leży na lewo od osi $OY$: $\cos\alpha = -\frac{12}{13}$, a $\operatorname{tg}\alpha = \frac{5}{-12} = -\frac{5}{12}$.'
    state: { alfa: 157.3801351, symetria: false, prosta: false, r: 13 }
  - title: Kąt nachylenia prostej
    text: 'Prosta przez $O$ i $P$ ma współczynnik kierunkowy $a = \frac{y}{x} = \operatorname{tg}\alpha$. Dla $\alpha = 120^\circ$: $a = -\sqrt{3} \approx -1{,}73$ – prosta opada, bo kąt jest rozwarty.'
    focus: prosta
    state: { alfa: 120, symetria: false, prosta: true, r: 1 }
  - title: 'α = 90°: prosta pionowa'
    text: 'Dla $90^\circ$ prosta jest pionowa, $x = 0$ i $\operatorname{tg} 90^\circ$ nie istnieje. Dlatego prostej pionowej nie zapiszesz wzorem $y = ax + b$.'
    state: { alfa: 90, symetria: false, prosta: true, r: 1 }
parts:
  - id: sinus
    name: sin α = y/r
    text: 'Wysokość punktu podzielona przez $r$ – w II ćwiartce nadal dodatnia.'
  - id: cosinus
    name: cos α = x/r
    text: 'Na lewo od osi $OY$ ujemny – to on decyduje o znaku przy pierwiastkowaniu.'
  - id: symetria
    name: Kąt 180° − α
    text: 'Ta sama wysokość, przeciwne $x$: równe sinusy, przeciwne cosinusy.'
  - id: prosta
    name: Prosta OP
    text: 'Jej współczynnik kierunkowy to $a = \operatorname{tg}\alpha$.'
  - id: tangens
    name: tg α = y/x
    text: 'Znak tangensa to znak $x$ – ujemny dla kąta rozwartego.'
```

```derivation
title: 'Wyprowadzenie jedynki trygonometrycznej oraz wzoru na tangens dla α ∈ [0°; 180°]'
intro: 'Dla dowolnego punktu $P = (x, y)$ na ramieniu kąta $\alpha \in [0^\circ; 180^\circ]$ w odległości $r = \sqrt{x^2 + y^2} > 0$ zachodzi z twierdzenia Pitagorasa $x^2 + y^2 = r^2$ (nawet gdy $x < 0$, bo kwadrat liczby ujemnej jest dodatni).'
steps:
  - label: 'Tożsamość 1 – Jedynka trygonometryczna'
    text: 'Zapisujemy sumę $\sin^2\alpha + \cos^2\alpha$ za pomocą definicji $\sin\alpha = \frac{y}{r}$ i $\cos\alpha = \frac{x}{r}$:'
    eq: '\sin^2\alpha + \cos^2\alpha = \left(\frac{y}{r}\right)^2 + \left(\frac{x}{r}\right)^2'
    op: 'Podnosimy ułamki do kwadratu i dodajemy na wspólnej kresce ułamkowej'
    why: 'Oba ułamki mają ten sam mianownik $r^2 > 0$.'
  - eq: '\sin^2\alpha + \cos^2\alpha = \frac{y^2 + x^2}{r^2}'
    op: 'Podstawiamy $y^2 + x^2 = r^2$ z twierdzenia Pitagorasa'
    why: 'Odległość $r$ z definicji spełnia $r^2 = x^2 + y^2$ zarówno w I, jak i w II ćwiartce.'
  - eq: '\sin^2\alpha + \cos^2\alpha = \frac{r^2}{r^2} = 1'
    op: 'Przechodzimy do drugiej tożsamości: ilorazu $\frac{\sin\alpha}{\cos\alpha}$ dla $\alpha \neq 90^\circ$'
    why: 'Gdy $\alpha \neq 90^\circ$, mamy $x \neq 0$, więc $\cos\alpha \neq 0$ i możemy podzielić sinus przez cosinus.'
  - label: 'Tożsamość 2 – Związek tangensa z sinusem i cosinusem'
    eq: '\frac{\sin\alpha}{\cos\alpha} = \frac{\frac{y}{r}}{\frac{x}{r}}'
    op: 'Skracamy wspólny mianownik $r > 0$'
    why: 'Dzielenie przez ułamek $\frac{x}{r}$ to mnożenie przez $\frac{r}{x}$, dzięki czemu $r$ znika.'
  - eq: '\frac{\sin\alpha}{\cos\alpha} = \frac{y}{x} = \operatorname{tg}\alpha'
result: 'Obie tożsamości – **$\sin^2\alpha + \cos^2\alpha = 1$** oraz **$\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$** (dla $\alpha \neq 90^\circ$) – obowiązują w całym przedziale $[0^\circ; 180^\circ]$.'
```

W klasie III pojawia się jednak **kluczowa pułapka**, której nie było w trójkącie prostokątnym! Gdy znasz $\sin\alpha$ i wyliczasz z jedynki trygonometrycznej na przykład $\cos^2\alpha = \frac{144}{169}$, to równanie kwadratowe ma **DWA** rozwiązania:

$$
\cos\alpha = \frac{12}{13} \qquad \text{lub} \qquad \cos\alpha = -\frac{12}{13}
$$

Które wybrać? Decyduje wyłącznie informacja z treści zadania o tym, czy kąt $\alpha$ jest **ostry** ($\cos\alpha > 0$), czy **rozwarty** ($\cos\alpha < 0$)! Odwrotnie, gdy dany jest $\cos\alpha$, w przedziale $(0^\circ; 180^\circ)$ dylematu znakowego nie ma – sinus jest tam **zawsze dodatni** ($\sin\alpha > 0$). (A gdy $\sin\alpha = 1$, to $\alpha = 90^\circ$, $\cos\alpha = 0$ i $\operatorname{tg} 90^\circ$ nie istnieje).

```callout
kind: uwaga
title: Najczęstszy błąd na sprawdzianach – zgubiony minus przy pierwiastkowaniu!
text: 'Jeśli zadanie mówi, że kąt $\alpha$ jest **rozwarty** ($90^\circ < \alpha < 180^\circ$), a z jedynki trygonometrycznej otrzymujesz $\cos^2\alpha = \frac{9}{25}$, to **musisz** wybrać ujemny pierwiastek: $\cos\alpha = -\frac{3}{5}$. Jeśli natomiast zadanie mówi, że $\alpha \in (0^\circ; 180^\circ)$ bez określenia, czy jest ostry, czy rozwarty, a dany jest tylko $\sin\alpha \in (0; 1)$, to istnieją **dwa możliwe przypadki**!'
```

```steps
title: Jak bezbłędnie wyznaczyć pozostałe funkcje z jednej danej?
steps:
  - icon: 🧭
    title: 'Krok 1: Ustal ćwiartkę i zapisz znaki z góry'
    text: 'Przeczytaj uważnie treść zadania. Jeśli kąt jest ostry ($0^\circ < \alpha < 90^\circ$), zapisz na marginesie: $\sin > 0$, $\cos > 0$, $\operatorname{tg} > 0$. Jeśli kąt jest rozwarty ($90^\circ < \alpha < 180^\circ$), zapisz: $\sin > 0$, $\cos < 0$, $\operatorname{tg} < 0$.'
  - icon: ⚙️
    title: 'Krok 2: Wybierz odpowiednią ścieżkę'
    text: 'Gdy znasz $\sin\alpha$ lub $\cos\alpha$, użyj najpierw jedynki $\sin^2\alpha + \cos^2\alpha = 1$, a potem policz $\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$ (o ile $\cos\alpha \neq 0$). Gdy znasz $\operatorname{tg}\alpha$, rozwiąż układ równań $\frac{\sin\alpha}{\cos\alpha} = \operatorname{tg}\alpha$ oraz $\sin^2\alpha + \cos^2\alpha = 1$ (albo dobierz wygodny punkt $P(x, y)$ z definicji, pamiętając, że dla $\alpha \in (0^\circ; 180^\circ)$ zawsze wybierasz $y > 0$!).'
  - icon: ⚖️
    title: 'Krok 3: Przy pierwiastkowaniu wybierz właściwy znak'
    text: 'Spójrz na swoją notatkę z Kroku 1! Dla kąta rozwartego cosinus zawsze dostaje znak minus, a sinus zawsze dostaje znak plus.'
  - icon: ✅
    title: 'Krok 4: Zrób błyskawiczną kontrolę'
    text: 'Sprawdź w pamięci dwie rzeczy: czy suma kwadratów $\sin^2\alpha + \cos^2\alpha$ daje dokładnie $1$, oraz czy znak $\operatorname{tg}\alpha$ zgadza się ze znakiem ilorazu $\frac{\sin\alpha}{\cos\alpha}$.'
done: Z tą procedurą nie zgubisz żadnego znaku!
```

## Przykłady rozwiązane krok po kroku

```derivation
title: 'Przykład 1: Wyznaczanie funkcji dla kąta rozwartego'
intro: 'Kąt $\alpha$ jest rozwarty i $\sin\alpha = \frac{5}{13}$. Oblicz $\cos\alpha$ oraz $\operatorname{tg}\alpha$.'
steps:
  - label: 'Krok 1 – Ustalenie znaków i podstawienie do jedynki trygonometrycznej'
    text: 'Ponieważ kąt $\alpha$ jest rozwarty ($90^\circ < \alpha < 180^\circ$), wiemy od razu, że $\cos\alpha < 0$ i $\operatorname{tg}\alpha < 0$. Podstawiamy $\sin\alpha = \frac{5}{13}$:'
    eq: '\left(\frac{5}{13}\right)^2 + \cos^2\alpha = 1'
    op: 'Podnosimy ułamek do kwadratu'
    why: 'Obliczamy $\frac{5^2}{13^2} = \frac{25}{169}$.'
  - eq: '\frac{25}{169} + \cos^2\alpha = 1'
    op: 'Odejmujemy $\frac{25}{169}$ od obu stron'
    why: 'Zapisujemy $1$ jako $\frac{169}{169}$, aby odjąć ułamki o wspólnym mianowniku.'
  - eq: '\cos^2\alpha = 1 - \frac{25}{169} = \frac{144}{169}'
    op: 'Wyciągamy pierwiastek i wybieramy znak minus (II ćwiartka)'
    why: 'Dla kąta rozwartego cosinus jest zawsze ujemny – pominięcie minusa to najczęstsza pułapka w tym zadaniu.'
  - label: 'Krok 2 – Wartość cosinusa'
    eq: '\cos\alpha = -\sqrt{\frac{144}{169}} = -\frac{12}{13}'
    op: 'Obliczamy tangens ze wzoru $\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$'
    why: 'Znamy już zarówno sinus, jak i cosinus (który jest niezerowy).'
  - label: 'Krok 3 – Wartość tangensa'
    eq: '\operatorname{tg}\alpha = \frac{\frac{5}{13}}{-\frac{12}{13}}'
    op: 'Zamieniamy dzielenie ułamków na mnożenie przez odwrotność'
    why: 'Mianowniki $13$ skracają się, a znak ilorazu pozostaje ujemny.'
  - eq: '\operatorname{tg}\alpha = \frac{5}{13} \cdot \left(-\frac{13}{12}\right) = -\frac{5}{12}'
result: 'Dla rozwartego kąta $\alpha$ otrzymujemy **$\cos\alpha = -\frac{12}{13}$** oraz **$\operatorname{tg}\alpha = -\frac{5}{12}$**.'
```

```derivation
title: 'Przykład 2: Pole i wysokość rombu z kątem rozwartym'
intro: 'Bok rombu ma długość $a = 8\text{ cm}$, a jeden z jego kątów wewnętrznych ma miarę $150^\circ$. Oblicz pole oraz wysokość tego rombu.'
steps:
  - label: 'Krok 1 – Pole rombu ze wzoru $P = a^2\sin\alpha$'
    eq: 'P = 8^2 \cdot \sin 150^\circ'
    op: 'Podnosimy $8$ do kwadratu i redukujemy $\sin 150^\circ$'
    why: 'Z wzoru dla kątów przyległych mamy $\sin 150^\circ = \sin(180^\circ - 30^\circ) = \sin 30^\circ$.'
  - eq: 'P = 64 \cdot \sin 30^\circ'
    op: 'Podstawiamy $\sin 30^\circ = \frac{1}{2}$'
    why: 'Otrzymujemy bezpośrednią wartość pola rombu.'
  - eq: 'P = 64 \cdot \frac{1}{2} = 32\text{ cm}^2'
    op: 'Wyznaczamy wysokość $h$ z klasycznego wzoru $P = a \cdot h$'
    why: 'Znamy już pole $P = 32\text{ cm}^2$ oraz długość boku $a = 8\text{ cm}$.'
  - label: 'Krok 2 – Wyznaczenie wysokości $h$'
    eq: '32 = 8 \cdot h'
    op: 'Dzielimy obie strony przez $8$'
    why: 'Wyznaczamy długość wysokości rombu.'
  - eq: 'h = 4\text{ cm}'
result: 'Pole rombu wynosi **$32\text{ cm}^2$**, a jego wysokość **$h = 4\text{ cm}$**.'
```

## Pomost do geometrii analitycznej: dlaczego a = tg α?

W kolejnych lekcjach zajmiesz się prostymi w układzie współrzędnych zapisanymi równaniem $y = ax + b$. Okazuje się, że trygonometria kątów od $0^\circ$ do $180^\circ$ ma z nimi bezpośredni, niezwykły związek!

Oznaczmy przez $\alpha \in [0^\circ; 180^\circ)$ kąt nachylenia prostej $y = ax + b$ do **dodatniej półosi $OX$** (mierzony przeciwnie do ruchu wskazówek zegara, od osi $OX$ w stronę górnej części prostej; dla prostych poziomych przyjmujemy $\alpha = 0^\circ$, dlatego nie dopisujemy już kąta $180^\circ$, który daje dokładnie tę samą prostą poziomą).

```derivation
title: 'Skąd bierze się równość a = tg α również dla kąta rozwartego?'
intro: 'Przesuwamy prostą $y = ax + b$ równolegle do początku układu, otrzymując $y = ax$ o tym samym kącie nachylenia $\alpha$. Wybieramy na niej dowolny punkt $P = (x, y)$ leżący nad osią $OX$ ($y > 0$).'
steps:
  - label: 'Współczynnik kierunkowy prostej przechodzącej przez $(0, 0)$ i $P = (x, y)$'
    eq: 'a = \frac{\Delta y}{\Delta x} = \frac{y - 0}{x - 0}'
    op: 'Upraszczamy iloraz (dla $\alpha \neq 90^\circ$, czyli $x \neq 0$)'
    why: 'Skok od początku układu $(0, 0)$ do punktu $P = (x, y)$ ma przyrosty $\Delta x = x$ oraz $\Delta y = y$.'
  - eq: 'a = \frac{y}{x}'
    op: 'Rozpoznajemy definicję tangensa kąta $\alpha$'
    why: 'Ponieważ punkt $P$ leży na drugim ramieniu kąta $\alpha$ nad osią $OX$, iloraz $\frac{y}{x}$ jest z definicji równy $\operatorname{tg}\alpha$ – zarówno dla kąta ostrego, jak i rozwartego!'
  - eq: 'a = \operatorname{tg}\alpha'
result: 'Dla każdej prostej niepionowej zachodzi **$a = \operatorname{tg}\alpha$**.'
```

Sprawdź, jak cudownie zgadzają się tu znaki z obu działów matematyki!
- Gdy prosta **rośnie** ($a > 0$), punkt $P$ leży w I ćwiartce ($x > 0, y > 0$), więc kąt nachylenia $\alpha$ jest **ostry** ($0^\circ < \alpha < 90^\circ$) i $\operatorname{tg}\alpha > 0$.
- Gdy prosta jest **pozioma** ($a = 0$), kąt nachylenia wynosi $\alpha = 0^\circ$ i $\operatorname{tg} 0^\circ = 0$.
- Gdy prosta **opada** ($a < 0$), punkt $P$ z $y > 0$ leży w II ćwiartce ($x < 0, y > 0$), więc kąt nachylenia $\alpha$ jest **rozwarty** ($90^\circ < \alpha < 180^\circ$) i $\operatorname{tg}\alpha < 0$!
- A gdy prosta jest **pionowa** ($\alpha = 90^\circ$)? Wtedy $\operatorname{tg} 90^\circ$ **nie istnieje** – i dokładnie dlatego prostej pionowej nie da się zapisać wzorem $y = ax + b$!

```derivation
title: 'Przykład 3: Równanie prostej nachylonej pod kątem rozwartym'
intro: 'Wyznacz wzór prostej przechodzącej przez punkt $(0, 5)$ i nachylonej do dodatniej półosi $OX$ pod kątem $\alpha = 120^\circ$.'
steps:
  - label: 'Krok 1 – Współczynnik kierunkowy ze wzoru $a = \operatorname{tg}\alpha$'
    eq: 'a = \operatorname{tg} 120^\circ'
    op: 'Redukujemy kąt $120^\circ = 180^\circ - 60^\circ$'
    why: 'Tangens kąta rozwartego jest ujemny, więc $\operatorname{tg} 120^\circ = -\operatorname{tg} 60^\circ$.'
  - eq: 'a = -\operatorname{tg} 60^\circ = -\sqrt{3}'
    op: 'Odczytujemy wyraz wolny $b$ z punktu $(0, 5)$'
    why: 'Punkt $(0, 5)$ leży na osi $OY$, więc jego druga współrzędna od razu wyznacza $b = 5$.'
  - label: 'Krok 2 – Zapisanie równania prostej'
    eq: 'y = -\sqrt{3}\,x + 5'
result: 'Szukana prosta ma równanie **$y = -\sqrt{3}\,x + 5$**.'
```

## Fiszki i zadania do samodzielnego rozwiązania

```flashcards
title: 'Kluczowe wzory i pułapki'
cards:
  - { front: 'Pole trójkąta o bokach $a, b$ i kącie $\gamma$ między nimi', back: '$P = \frac{1}{2} a b \sin\gamma$ – działa dla kąta ostrego, prostego i rozwartego!' }
  - { front: 'Pole równoległoboku i rombu z kątem $\alpha$', back: 'Równoległobok: $P = a b \sin\alpha$. Romb o boku $a$: $P = a^2 \sin\alpha$.' }
  - { front: 'Jedynka trygonometryczna dla $\alpha \in [0^\circ; 180^\circ]$', back: '$\sin^2\alpha + \cos^2\alpha = 1$ (prawdziwa dla każdego kąta, także rozwartego!)' }
  - { front: 'Związek tangensa z sinusem i cosinusem', back: '$\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$ (dla $\alpha \neq 90^\circ$)' }
  - { front: 'Związek współczynnika kierunkowego prostej $y = ax + b$ z kątem nachylenia $\alpha$', back: '$a = \operatorname{tg}\alpha$ (kąt ostry daje $a > 0$, kąt rozwarty daje $a < 0$)' }
```

```reveal
title: 'Zadanie 1: Wyznaczanie sinusa i cosinusa z ujemnego tangensa'
prompt: 'Kąt $\alpha$ jest rozwarty i spełnia warunek $\operatorname{tg}\alpha = -\frac{4}{3}$. Oblicz $\sin\alpha$ oraz $\cos\alpha$.'
hint: 'Możesz rozwiązać układ równań $\frac{\sin\alpha}{\cos\alpha} = -\frac{4}{3}$ oraz $\sin^2\alpha + \cos^2\alpha = 1$ (pamiętając, że w II ćwiartce $\cos\alpha < 0$ i $\sin\alpha > 0$) – albo skorzystać sprytnie z definicji punktu $P = (-3, 4)$ w II ćwiartce!'
steps:
  - label: 'Metoda 1 (układ z jedynką) – Wyznaczenie $\sin\alpha$ przez $\cos\alpha$'
    text: 'Ze wzoru $\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$ otrzymujemy:'
    eq: '\frac{\sin\alpha}{\cos\alpha} = -\frac{4}{3}'
    op: 'Mnożymy obie strony przez $\cos\alpha$'
    why: 'Wyrażamy $\sin\alpha$ przez $\cos\alpha$, aby móc podstawić je do jedynki trygonometrycznej.'
  - eq: '\sin\alpha = -\frac{4}{3}\cos\alpha'
    op: 'Podstawiamy do jedynki trygonometrycznej $\sin^2\alpha + \cos^2\alpha = 1$'
    why: 'Otrzymujemy równanie z jedną niewiadomą $\cos^2\alpha$.'
  - eq: '\left(-\frac{4}{3}\cos\alpha\right)^2 + \cos^2\alpha = 1'
    op: 'Podnosimy do kwadratu i sprowadzamy do wspólnego mianownika $9$'
    why: 'Mamy $\left(-\frac{4}{3}\right)^2 = \frac{16}{9}$, a $\cos^2\alpha = \frac{9}{9}\cos^2\alpha$.'
  - eq: '\frac{16}{9}\cos^2\alpha + \frac{9}{9}\cos^2\alpha = 1'
    op: 'Dodajemy wyrazy podobne po lewej stronie'
    why: 'Sumujemy liczniki $16 + 9 = 25$.'
  - eq: '\frac{25}{9}\cos^2\alpha = 1'
    op: 'Mnożymy obie strony przez $\frac{9}{25}$'
    why: 'Wyizolowujemy $\cos^2\alpha$.'
  - eq: '\cos^2\alpha = \frac{9}{25}'
    op: 'Wyciągamy pierwiastek ze znakiem minus (kąt rozwarty!)'
    why: 'W II ćwiartce zachodzi $\cos\alpha < 0$, więc odrzucamy dodatni pierwiastek.'
  - eq: '\cos\alpha = -\frac{3}{5}'
    op: 'Wstawiamy $\cos\alpha = -\frac{3}{5}$ do wzoru $\sin\alpha = -\frac{4}{3}\cos\alpha$'
    why: 'Obliczamy drugą szukaną funkcję – dwa minusy dadzą plus, co zgadza się ze znakiem sinusa w II ćwiartce.'
  - eq: '\sin\alpha = -\frac{4}{3} \cdot \left(-\frac{3}{5}\right) = \frac{4}{5}'
    op: 'Zobaczmy dla porównania szybką Metodę 2 (z definicji punktu w II ćwiartce)'
    why: 'Dla kąta rozwartego ($x < 0, y > 0$) łatwo dobrać punkt $P = (-3, 4)$ spełniający $\frac{y}{x} = -\frac{4}{3}$ (a nie $(3, -4)$ z IV ćwiartki!).'
  - label: 'Metoda 2 (alternatywna) – Punkt $P = (-3, 4)$ w II ćwiartce'
    eq: 'r = \sqrt{(-3)^2 + 4^2} = \sqrt{25} = 5'
    note: 'Stąd od razu z definicji: $\sin\alpha = \frac{y}{r} = \frac{4}{5}$ oraz $\cos\alpha = \frac{x}{r} = -\frac{3}{5}$.'
result: 'Dla rozwartego kąta $\alpha$ mamy **$\sin\alpha = \frac{4}{5}$** oraz **$\cos\alpha = -\frac{3}{5}$**.'
```

```reveal
title: 'Zadanie 2: Kąty równoległoboku wyznaczone z pola'
prompt: 'Boki równoległoboku mają długości $6\text{ cm}$ i $10\text{ cm}$, a jego pole jest równe $30\sqrt{3}\text{ cm}^2$. Wyznacz miary wszystkich kątów wewnętrznych tego równoległoboku.'
hint: 'Wstaw dane do wzoru $P = a b \sin\alpha$, aby obliczyć $\sin\alpha$. Pamiętaj, że w przedziale $(0^\circ; 180^\circ)$ sinus przyjmuje tę samą dodatnią wartość dla dwóch kątów przyległych – i dokładnie one są sąsiednimi kątami równoległoboku!'
steps:
  - label: 'Krok 1 – Podstawienie danych do wzoru $P = a b \sin\alpha$'
    eq: '30\sqrt{3} = 6 \cdot 10 \cdot \sin\alpha'
    op: 'Mnożymy $6 \cdot 10 = 60$'
    why: 'Upraszczamy współczynnik przy $\sin\alpha$.'
  - eq: '60\sin\alpha = 30\sqrt{3}'
    op: 'Dzielimy obie strony równania przez $60$'
    why: 'Wyznaczamy dokładną wartość $\sin\alpha$.'
  - eq: '\sin\alpha = \frac{30\sqrt{3}}{60} = \frac{\sqrt{3}}{2}'
    op: 'Odczytujemy oba rozwiązania w przedziale $(0^\circ; 180^\circ)$'
    why: 'W równoległoboku dwa sąsiednie kąty sumują się do $180^\circ$ (są przyległe) i mają ten sam sinus.'
  - label: 'Krok 2 – Wyznaczenie miar kątów wewnętrznych'
    eq: '\alpha = 60^\circ'
    op: 'Obliczamy sąsiedni kąt rozwarty $\beta$'
    why: 'Suma kątów przy jednym boku równoległoboku wynosi $180^\circ$.'
  - eq: '\beta = 180^\circ - 60^\circ = 120^\circ'
result: 'Kąty wewnętrzne tego równoległoboku mają miary **$60^\circ, 120^\circ, 60^\circ, 120^\circ$**.'
```

```reveal
title: 'Zadanie 3: Trapez równoramienny z kątem rozwartym'
prompt: 'W trapezie równoramiennym podstawy mają długości $a = 12\text{ cm}$ i $b = 6\text{ cm}$, a kąt rozwarty przy krótszej podstawie ma miarę $135^\circ$. Oblicz pole tego trapezu.'
hint: 'Suma kątów przy jednym ramieniu trapezu wynosi $180^\circ$, więc najpierw znajdź kąt ostry przy dłuższej podstawie. Następnie opuść wysokości z końców krótszej podstawy i wyznacz wysokość $h$ z trójkąta prostokątnego.'
steps:
  - label: 'Krok 1 – Kąt ostry przy dłuższej podstawie'
    text: 'Suma kątów przy jednym ramieniu trapezu wynosi $180^\circ$, więc kąt ostry $\alpha$ ma miarę:'
    eq: '\alpha = 180^\circ - 135^\circ = 45^\circ'
    op: 'Opuszczamy dwie wysokości z końców krótszej podstawy i obliczamy odcinek $x$ przy ramieniu'
    why: 'W trapezie równoramiennym po obu stronach powstają przystające trójkąty prostokątne o podstawie $x = \frac{a - b}{2}$.'
  - label: 'Krok 2 – Podstawa bocznego trójkąta prostokątnego'
    eq: 'x = \frac{12 - 6}{2} = 3\text{ cm}'
    op: 'Zapisujemy tangens kąta $45^\circ$ w tym trójkącie prostokątnym'
    why: 'Tangens łączy szukaną wysokość $h$ ze znaną przyprostokątną $x = 3\text{ cm}$.'
  - label: 'Krok 3 – Obliczenie wysokości $h$'
    eq: '\operatorname{tg} 45^\circ = \frac{h}{3}'
    op: 'Podstawiamy $\operatorname{tg} 45^\circ = 1$ i mnożymy przez $3$'
    why: 'Trójkąt prostokątny o kącie $45^\circ$ jest równoramienny, więc wysokość równa się $x$.'
  - eq: 'h = 3\text{ cm}'
    op: 'Obliczamy pole trapezu ze wzoru $P = \frac{a + b}{2} \cdot h$'
    why: 'Mamy już obie podstawy ($a = 12\text{ cm}$, $b = 6\text{ cm}$) oraz wysokość $h = 3\text{ cm}$.'
  - label: 'Krok 4 – Pole trapezu'
    eq: 'P = \frac{12 + 6}{2} \cdot 3'
    op: 'Upraszczamy ułamek i mnożymy'
    why: 'Obliczamy $\frac{18}{2} = 9$, a następnie $9 \cdot 3$.'
  - eq: 'P = 9 \cdot 3 = 27\text{ cm}^2'
result: 'Pole tego trapezu równoramiennego wynosi **$27\text{ cm}^2$**.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Dwa boki trójkąta mają długości $8\text{ cm}$ i $10\text{ cm}$, a kąt między nimi wynosi $150^\circ$. Ile wynosi pole tego trójkąta?'
    options:
      - text: '$20\text{ cm}^2$'
        correct: true
      - text: '$40\text{ cm}^2$'
        feedback: 'We wzorze na pole trójkąta jest czynnik $\frac{1}{2}$, a $\sin 150^\circ = \frac{1}{2}$, więc pole wynosi $20\text{ cm}^2$. Wynik $40\text{ cm}^2$ byłby polem równoległoboku.'
      - text: '$20\sqrt{3}\text{ cm}^2$'
        feedback: 'Dla kąta przyległego $\sin 150^\circ$ jest równy $\sin 30^\circ$, czyli $\frac{1}{2}$, a nie $\frac{\sqrt{3}}{2}$.'
    explanation: |
      Najpierw redukujemy sinus kąta rozwartego:

      $$
      \sin 150^\circ = \sin(180^\circ - 30^\circ) = \sin 30^\circ = \frac{1}{2}
      $$

      Następnie podstawiamy dane do wzoru na pole trójkąta $P = \frac{1}{2} a b \sin\gamma$:

      $$
      P = \frac{1}{2} \cdot 8 \cdot 10 \cdot \frac{1}{2} = 20\text{ cm}^2
      $$
  - question: 'Kąt $\alpha$ jest rozwarty i $\sin\alpha = 0{,}6$. Ile wynosi $\cos\alpha$?'
    options:
      - text: '$-0{,}8$'
        correct: true
      - text: '$0{,}8$'
        feedback: 'Z jedynki trygonometrycznej otrzymujemy $\cos^2\alpha = 0{,}64$, ale kąt $\alpha$ jest **rozwarty** (II ćwiartka), więc jego cosinus musi być ujemny!'
      - text: '$-0{,}4$'
        feedback: 'W jedynce trygonometrycznej występują **kwadraty**: od $1$ odejmujemy $0{,}6^2 = 0{,}36$, otrzymując $\cos^2\alpha = 0{,}64$, skąd $\cos\alpha = -0{,}8$.'
    explanation: |
      Z jedynki trygonometrycznej obliczamy $\cos^2\alpha$:

      $$
      \cos^2\alpha = 1 - 0{,}6^2 = 1 - 0{,}36 = 0{,}64
      $$

      Ponieważ kąt jest rozwarty ($90^\circ < \alpha < 180^\circ$), wybieramy ujemny pierwiastek:

      $$
      \cos\alpha = -0{,}8
      $$
  - question: 'Ile wynosi dokładna wartość wyrażenia $\sin^2 140^\circ + \cos^2 140^\circ$?'
    options:
      - text: '$1$'
        correct: true
      - text: '$-1$'
        feedback: 'Choć $\cos 140^\circ$ jest ujemny, to jego **kwadrat** $\cos^2 140^\circ$ jest dodatni. Jedynka trygonometryczna daje zawsze $+1$.'
      - text: 'Nie da się tego wyznaczyć bez tablic matematycznych lub kalkulatora.'
        feedback: 'Nie trzeba znać osobno $\sin 140^\circ$ ani $\cos 140^\circ$! Jedynka trygonometryczna $\sin^2\alpha + \cos^2\alpha = 1$ zachodzi dla każdego kąta $\alpha$.'
    explanation: 'Jedynka trygonometryczna $\sin^2\alpha + \cos^2\alpha = 1$ wynika z $x^2 + y^2 = r^2$ i obowiązuje dla dowolnego kąta, również rozwartego.'
  - question: 'Prosta $k$ jest nachylona do dodatniej półosi $OX$ pod kątem $150^\circ$. Ile wynosi jej współczynnik kierunkowy $a$?'
    options:
      - text: '$-\frac{\sqrt{3}}{3}$'
        correct: true
      - text: '$\frac{\sqrt{3}}{3}$'
        feedback: 'Kąt $150^\circ$ jest rozwarty – prosta opada w dół, więc jej współczynnik kierunkowy musi być ujemny.'
      - text: '$-\sqrt{3}$'
        feedback: '$-\sqrt{3}$ to $\operatorname{tg} 120^\circ$. Dla $150^\circ$ bierzemy kąt przyległy $30^\circ$ ze znakiem minus, czyli $-\frac{\sqrt{3}}{3}$.'
    explanation: |
      Współczynnik kierunkowy prostej wyraża się wzorem $a = \operatorname{tg}\alpha$. Dla $\alpha = 150^\circ$ stosujemy wzór redukcyjny:

      $$
      a = \operatorname{tg}(180^\circ - 30^\circ) = -\operatorname{tg} 30^\circ
      $$

      $$
      a = -\frac{\sqrt{3}}{3}
      $$
```

## Podsumowanie

- Pole dowolnego trójkąta o bokach $a, b$ i kącie $\gamma$ między nimi wynosi $P = \frac{1}{2} a b \sin\gamma$ – wzór działa również dla kąta rozwartego, ponieważ wysokość spada na przedłużenie boku i z własności kątów przyległych nadal wynosi $h = b\sin\gamma$.
- Pole równoległoboku wyraża się wzorem $P = a b \sin\alpha$, a pole rombu wzorem $P = a^2 \sin\alpha$.
- Tożsamości $\sin^2\alpha + \cos^2\alpha = 1$ oraz $\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$ (dla $\alpha \neq 90^\circ$) obowiązują w całym zakresie kątów od $0^\circ$ do $180^\circ$.
- Wyznaczając brakujące funkcje z jednej danej, **zawsze** kontroluj przedział kąta: dla kąta rozwartego przy pierwiastkowaniu wybieraj $\cos\alpha < 0$ i $\operatorname{tg}\alpha < 0$, natomiast $\sin\alpha > 0$.
- Współczynnik kierunkowy prostej $y = ax + b$ jest równy tangensowi kąta jej nachylenia do dodatniej półosi $OX$: $a = \operatorname{tg}\alpha$.
