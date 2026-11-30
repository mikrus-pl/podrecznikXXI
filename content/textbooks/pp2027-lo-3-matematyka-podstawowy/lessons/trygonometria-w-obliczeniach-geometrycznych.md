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
- **Gdy kąt $\gamma$ jest prosty ($\gamma = 90^\circ$)**: sam bok $b$ jest wysokością! Zgadza się ze wzorem, bo $\sin 90^\circ = 1$, więc $h = b \cdot 1 = b$, a $P = \frac{1}{2}ab$.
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

Dlatego w tym zewnętrznym trójkącie prostokątnym zachodzi:

$$
\frac{h}{b} = \sin(180^\circ - \gamma) \implies h = b\sin(180^\circ - \gamma)
$$

A z poprzedniej lekcji wiesz już, że dla kątów przyległych $\sin(180^\circ - \gamma) = \sin\gamma$! Wysokość wynosi więc **dokładnie $h = b\sin\gamma$** także dla kąta rozwartego! To dlatego jeden wspólny wzór działa bez żadnych wyjątków dla każdego kąta $\gamma \in (0^\circ; 180^\circ)$.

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

Wróćmy do naszego geodety z początku lekcji ($a = 40\text{ m}$, $b = 30\text{ m}$, $\gamma = 120^\circ$):

$$
P = \frac{1}{2} \cdot 40 \cdot 30 \cdot \sin 120^\circ = 600 \cdot \frac{\sqrt{3}}{2} = 300\sqrt{3}\text{ m}^2 \approx 519{,}6\text{ m}^2
$$

Bez wchodzenia do rzeki, w dwie linijki rachunków!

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

W układzie współrzędnych dla dowolnego punktu $P = (x, y)$ na ramieniu kąta $\alpha \in [0^\circ; 180^\circ]$ w odległości $r = \sqrt{x^2 + y^2} > 0$ zachodzi z twierdzenia Pitagorasa $x^2 + y^2 = r^2$ (nawet gdy $x < 0$, bo kwadrat liczby ujemnej i tak jest dodatni!). Podzielmy to równanie przez $r^2$:

$$
\sin^2\alpha + \cos^2\alpha = \left(\frac{y}{r}\right)^2 + \left(\frac{x}{r}\right)^2 = \frac{y^2 + x^2}{r^2} = \frac{r^2}{r^2} = 1
$$

Podobnie druga tożsamość (dla $\alpha \neq 90^\circ$, gdzie $\cos\alpha \neq 0$) powstaje ze skrócenia $r$:

$$
\frac{\sin\alpha}{\cos\alpha} = \frac{\frac{y}{r}}{\frac{x}{r}} = \frac{y}{x} = \operatorname{tg}\alpha
$$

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

### Przykład 1: Wyznaczanie funkcji dla kąta rozwartego

Kąt $\alpha$ jest rozwarty i $\sin\alpha = \frac{5}{13}$. Oblicz $\cos\alpha$ oraz $\operatorname{tg}\alpha$.

1. Ponieważ kąt $\alpha$ jest rozwarty ($90^\circ < \alpha < 180^\circ$), wiemy od razu, że $\cos\alpha < 0$ i $\operatorname{tg}\alpha < 0$.
2. Podstawiamy $\sin\alpha = \frac{5}{13}$ do jedynki trygonometrycznej:
   $$
   \left(\frac{5}{13}\right)^2 + \cos^2\alpha = 1 \implies \frac{25}{169} + \cos^2\alpha = 1 \implies \cos^2\alpha = 1 - \frac{25}{169} = \frac{144}{169}
   $$
3. Wyciągamy pierwiastek i wybieramy **znak minus** (II ćwiartka):
   $$
   \cos\alpha = -\sqrt{\frac{144}{169}} = -\frac{12}{13}
   $$
4. Obliczamy tangens ze wzoru $\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$:
   $$
   \operatorname{tg}\alpha = \frac{\frac{5}{13}}{-\frac{12}{13}} = \frac{5}{13} \cdot \left(-\frac{13}{12}\right) = -\frac{5}{12}
   $$

### Przykład 2: Pole i wysokość rombu z kątem rozwartym

Bok rombu ma długość $a = 8\text{ cm}$, a jeden z jego kątów wewnętrznych ma miarę $150^\circ$. Oblicz pole oraz wysokość tego rombu.

1. Obliczamy pole ze wzoru $P = a^2\sin\alpha$:
   $$
   P = 8^2 \cdot \sin 150^\circ = 64 \cdot \sin(180^\circ - 30^\circ) = 64 \cdot \sin 30^\circ = 64 \cdot \frac{1}{2} = 32\text{ cm}^2
   $$
2. Pole rombu można też zapisać klasycznie jako $P = a \cdot h$, skąd natychmiast wyznaczamy wysokość:
   $$
   32 = 8 \cdot h \implies h = 4\text{ cm}
   $$

## Pomost do geometrii analitycznej: dlaczego a = tg α?

W kolejnych lekcjach zajmiesz się prostymi w układzie współrzędnych zapisanymi równaniem $y = ax + b$. Okazuje się, że trygonometria kątów od $0^\circ$ do $180^\circ$ ma z nimi bezpośredni, niezwykły związek!

Oznaczmy przez $\alpha \in [0^\circ; 180^\circ)$ kąt nachylenia prostej $y = ax + b$ do **dodatniej półosi $OX$** (mierzony przeciwnie do ruchu wskazówek zegara, od osi $OX$ w stronę górnej części prostej; dla prostych poziomych przyjmujemy $\alpha = 0^\circ$, dlatego nie dopisujemy już kąta $180^\circ$, który daje dokładnie tę samą prostą poziomą).

**Skąd bierze się równość $a = \operatorname{tg}\alpha$ również dla kąta rozwartego?** Przesuńmy prostą $y = ax + b$ równolegle tak, aby przechodziła przez początek układu $(0, 0)$ – otrzymamy prostą $y = ax$ o dokładnie tym samym nachyleniu i tym samym kącie $\alpha$. Jeśli wybierzemy na niej dowolny punkt $P = (x, y)$ leżący **nad osią $OX$** ($y > 0$), to $P$ leży dokładnie na drugim ramieniu kąta $\alpha$ w naszym układzie definicyjnym, a jego skok od początku układu wynosi $\Delta x = x$ i $\Delta y = y$! Stąd:

$$
a = \frac{\Delta y}{\Delta x} = \frac{y}{x} = \operatorname{tg}\alpha \qquad (\alpha \neq 90^\circ)
$$

Sprawdź, jak cudownie zgadzają się tu znaki z obu działów matematyki!
- Gdy prosta **rośnie** ($a > 0$), punkt $P$ leży w I ćwiartce ($x > 0, y > 0$), więc kąt nachylenia $\alpha$ jest **ostry** ($0^\circ < \alpha < 90^\circ$) i $\operatorname{tg}\alpha > 0$.
- Gdy prosta jest **pozioma** ($a = 0$), kąt nachylenia wynosi $\alpha = 0^\circ$ i $\operatorname{tg} 0^\circ = 0$.
- Gdy prosta **opada** ($a < 0$), punkt $P$ z $y > 0$ leży w II ćwiartce ($x < 0, y > 0$), więc kąt nachylenia $\alpha$ jest **rozwarty** ($90^\circ < \alpha < 180^\circ$) i $\operatorname{tg}\alpha < 0$!
- A gdy prosta jest **pionowa** ($\alpha = 90^\circ$)? Wtedy $\operatorname{tg} 90^\circ$ **nie istnieje** – i dokładnie dlatego prostej pionowej nie da się zapisać wzorem $y = ax + b$!

**Przykład 3**: Jaki jest wzór prostej przechodzącej przez punkt $(0, 5)$ i nachylonej do dodatniej półosi $OX$ pod kątem $\alpha = 120^\circ$?
- Współczynnik kierunkowy: $a = \operatorname{tg} 120^\circ = -\operatorname{tg} 60^\circ = -\sqrt{3}$.
- Wyraz wolny z punktu $(0, 5)$: $b = 5$.
- Równanie prostej: $y = -\sqrt{3}\,x + 5$.

## Fiszki i zadania do samodzielnego rozwiązania

```flashcards
title: 'Kluczowe wzory i pułapki'
cards:
  - { front: 'Pole trójkąta o bokach $a, b$ i kącie $\gamma$ między nimi', back: '$P = \frac{1}{2} a b \sin\gamma$ – działa dla kąta ostrego, prostego i rozwartego!' }
  - { front: 'Pole równoległoboku i rombu z kątem $\alpha$', back: 'Równoległobok: $P = a b \sin\alpha$. Romb o boku $a$: $P = a^2 \sin\alpha$.' }
  - { front: 'Jedynka trygonometryczna dla $\alpha \in [0^\circ; 180^\circ]$', back: '$\sin^2\alpha + \cos^2\alpha = 1$ (prawdziwa dla każdego kąta, także rozwartego!)' }
  - { front: 'Związek tangensa z sinusem i cosinusem', back: '$\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$ (dla $\alpha \neq 90^\circ$)' }
  - { front: 'Związek współczynnika kierunkowego prostej $y = ax + b$ z kątem nachylenia $\alpha$', back: '$a = \operatorname{tg}\alpha$ (kąt ostry $\implies a > 0$, kąt rozwarty $\implies a < 0$)' }
```

```reveal
title: 'Zadanie 1: Wyznaczanie sinusa i cosinusa z ujemnego tangensa'
prompt: 'Kąt $\alpha$ jest rozwarty i spełnia warunek $\operatorname{tg}\alpha = -\frac{4}{3}$. Oblicz $\sin\alpha$ oraz $\cos\alpha$.'
hint: 'Możesz rozwiązać układ równań $\frac{\sin\alpha}{\cos\alpha} = -\frac{4}{3}$ oraz $\sin^2\alpha + \cos^2\alpha = 1$ (pamiętając, że w II ćwiartce $\cos\alpha < 0$ i $\sin\alpha > 0$) – albo skorzystać sprytnie z definicji punktu $P = (-3, 4)$ w II ćwiartce!'
answer: '**Metoda 1 (układ z jedynką):** Z $\frac{\sin\alpha}{\cos\alpha} = -\frac{4}{3}$ wyznaczamy $\sin\alpha = -\frac{4}{3}\cos\alpha$ i wstawiamy do jedynki: $\left(-\frac{4}{3}\cos\alpha\right)^2 + \cos^2\alpha = 1 \implies \frac{16}{9}\cos^2\alpha + \frac{9}{9}\cos^2\alpha = 1 \implies \frac{25}{9}\cos^2\alpha = 1 \implies \cos^2\alpha = \frac{9}{25}$. Ponieważ kąt $\alpha$ jest rozwarty ($\cos\alpha < 0$), mamy $\cos\alpha = -\frac{3}{5}$. Stąd $\sin\alpha = -\frac{4}{3} \cdot \left(-\frac{3}{5}\right) = \frac{4}{5}$. **Metoda 2 (z definicji):** Ponieważ kąt $\alpha \in (90^\circ; 180^\circ)$ leży nad osią $OX$, wybieramy punkt w II ćwiartce ($y > 0, x < 0$), czyli $P = (-3, 4)$ (a nie $(3, -4)$ z IV ćwiartki!), dla którego $\frac{y}{x} = -\frac{4}{3}$. Jego odległość od środka wynosi $r = \sqrt{(-3)^2 + 4^2} = 5$, skąd od razu $\sin\alpha = \frac{4}{5}$ i $\cos\alpha = -\frac{3}{5}$.'
```

```reveal
title: 'Zadanie 2: Kąty równoległoboku wyznaczone z pola'
prompt: 'Boki równoległoboku mają długości $6\text{ cm}$ i $10\text{ cm}$, a jego pole jest równe $30\sqrt{3}\text{ cm}^2$. Wyznacz miary wszystkich kątów wewnętrznych tego równoległoboku.'
hint: 'Wstaw dane do wzoru $P = a b \sin\alpha$, aby obliczyć $\sin\alpha$. Pamiętaj, że w przedziale $(0^\circ; 180^\circ)$ sinus przyjmuje tę samą dodatnią wartość dla dwóch kątów przyległych – i dokładnie one są sąsiednimi kątami równoległoboku!'
answer: 'Ze wzoru $P = a b \sin\alpha$ otrzymujemy: $30\sqrt{3} = 6 \cdot 10 \cdot \sin\alpha \implies 60\sin\alpha = 30\sqrt{3} \implies \sin\alpha = \frac{30\sqrt{3}}{60} = \frac{\sqrt{3}}{2}$. W przedziale $(0^\circ; 180^\circ)$ równanie $\sin\alpha = \frac{\sqrt{3}}{2}$ spełniają dwa kąty przyległe: $\alpha = 60^\circ$ oraz $\beta = 180^\circ - 60^\circ = 120^\circ$. Kąty wewnętrzne tego równoległoboku mają zatem miary $60^\circ, 120^\circ, 60^\circ, 120^\circ$.'
```

```reveal
title: 'Zadanie 3: Trapez równoramienny z kątem rozwartym'
prompt: 'W trapezie równoramiennym podstawy mają długości $a = 12\text{ cm}$ i $b = 6\text{ cm}$, a kąt rozwarty przy krótszej podstawie ma miarę $135^\circ$. Oblicz pole tego trapezu.'
hint: 'Suma kątów przy jednym ramieniu trapezu wynosi $180^\circ$, więc najpierw znajdź kąt ostry przy dłuższej podstawie. Następnie opuść wysokości z końców krótszej podstawy i wyznacz wysokość $h$ z trójkąta prostokątnego.'
answer: 'Kąt ostry przy dłuższej podstawie wynosi $180^\circ - 135^\circ = 45^\circ$. Po opuszczeniu dwóch wysokości z końców krótszej podstawy na dłuższą podstawę odcinamy po obu stronach przystające trójkąty prostokątne o podstawie przy ramieniu długości $\frac{12 - 6}{2} = 3\text{ cm}$. W tym trójkącie $\operatorname{tg} 45^\circ = \frac{h}{3}$, a ponieważ $\operatorname{tg} 45^\circ = 1$, otrzymujemy $h = 3\text{ cm}$. Pole trapezu wynosi $P = \frac{a + b}{2} \cdot h = \frac{12 + 6}{2} \cdot 3 = 9 \cdot 3 = 27\text{ cm}^2$.'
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
        feedback: 'We wzorze na pole trójkąta jest czynnik $\frac{1}{2}$: $P = \frac{1}{2} \cdot 8 \cdot 10 \cdot \sin 150^\circ = 40 \cdot \frac{1}{2} = 20\text{ cm}^2$. $40\text{ cm}^2$ byłoby polem równoległoboku.'
      - text: '$20\sqrt{3}\text{ cm}^2$'
        feedback: '$\sin 150^\circ = \sin 30^\circ = \frac{1}{2}$, a nie $\frac{\sqrt{3}}{2}$.'
    explanation: 'Stosujemy wzór $P = \frac{1}{2} a b \sin\gamma$. Ponieważ $\sin 150^\circ = \sin(180^\circ - 30^\circ) = \sin 30^\circ = \frac{1}{2}$, mamy $P = \frac{1}{2} \cdot 8 \cdot 10 \cdot \frac{1}{2} = 20\text{ cm}^2$.'
  - question: 'Kąt $\alpha$ jest rozwarty i $\sin\alpha = 0{,}6$. Ile wynosi $\cos\alpha$?'
    options:
      - text: '$-0{,}8$'
        correct: true
      - text: '$0{,}8$'
        feedback: 'Z jedynki $\cos^2\alpha = 1 - 0{,}36 = 0{,}64$, ale kąt $\alpha$ jest **rozwarty** (II ćwiartka), więc jego cosinus musi być ujemny!'
      - text: '$-0{,}4$'
        feedback: 'W jedynce trygonometrycznej występują **kwadraty**: $\cos^2\alpha = 1 - 0{,}6^2 = 1 - 0{,}36 = 0{,}64$, skąd $\cos\alpha = -0{,}8$ (a nie $1 - 0{,}6$).'
    explanation: 'Z jedynki $\cos^2\alpha = 1 - 0{,}6^2 = 0{,}64$. Ponieważ $90^\circ < \alpha < 180^\circ$, wybieramy wartość ujemną: $\cos\alpha = -0{,}8$.'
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
        feedback: '$-\sqrt{3}$ to $\operatorname{tg} 120^\circ$. Dla $150^\circ$ mamy $\operatorname{tg} 150^\circ = -\operatorname{tg} 30^\circ = -\frac{\sqrt{3}}{3}$.'
    explanation: 'Współczynnik kierunkowy prostej wyraża się wzorem $a = \operatorname{tg}\alpha$. Dla $\alpha = 150^\circ$ otrzymujemy $a = \operatorname{tg}(180^\circ - 30^\circ) = -\operatorname{tg} 30^\circ = -\frac{\sqrt{3}}{3}$.'
```

## Podsumowanie

- Pole dowolnego trójkąta o bokach $a, b$ i kącie $\gamma$ między nimi wynosi $P = \frac{1}{2} a b \sin\gamma$ – wzór działa również dla kąta rozwartego, ponieważ wysokość spada na przedłużenie boku i wynosi $h = b\sin(180^\circ - \gamma) = b\sin\gamma$.
- Pole równoległoboku wyraża się wzorem $P = a b \sin\alpha$, a pole rombu wzorem $P = a^2 \sin\alpha$.
- Tożsamości $\sin^2\alpha + \cos^2\alpha = 1$ oraz $\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$ (dla $\alpha \neq 90^\circ$) obowiązują w całym zakresie kątów od $0^\circ$ do $180^\circ$.
- Wyznaczając brakujące funkcje z jednej danej, **zawsze** kontroluj przedział kąta: dla kąta rozwartego przy pierwiastkowaniu wybieraj $\cos\alpha < 0$ i $\operatorname{tg}\alpha < 0$, natomiast $\sin\alpha > 0$.
- Współczynnik kierunkowy prostej $y = ax + b$ jest równy tangensowi kąta jej nachylenia do dodatniej półosi $OX$: $a = \operatorname{tg}\alpha$.
