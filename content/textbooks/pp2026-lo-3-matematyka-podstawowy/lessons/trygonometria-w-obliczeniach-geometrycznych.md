---
title: "Trygonometria w polu trójkąta, równoległoboku i tożsamościach z jedynką trygonometryczną"
requirements: ["VII.2", "VII.3", "VIII.12"]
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

Wyobraź sobie pracę geodety, który ma wyznaczyć pole trójkątnej działki nad zakolem rzeki. Taśmą zmierzył dwa boki działki ($a = 40\text{ m}$ oraz $b = 30\text{ m}$), a **teodolitem** (przyrządem geodezyjnym do pomiaru kątów) odczytał kąt między nimi: $\gamma = 120^\circ$. Ponieważ ten kąt jest większy niż $90^\circ$, działka ma kształt **trójkąta rozwartokątnego** – wysokość opuszczona na przedłużenie boku $a$ spada poza działkę, prosto do rzeki.

Czy trzeba wchodzić z miarką do wody? Nie – na tej lekcji wyprowadzisz uniwersalny wzór na pole trójkąta i równoległoboku, nauczysz się wyznaczać brakujące funkcje trygonometryczne z jednej danej (bez gubienia znaku minus!) i połączysz tangens kąta z nachyleniem prostej.

```recap
title: Zanim zaczniesz – przypomnij sobie trygonometrię 0°–180° i własności figur
prompt: Wybierz kartę, aby odświeżyć wiadomości potrzebne do obliczeń geometrycznych.
tabs:
  - label: Trygonometria kątów 0°–180°
    text: 'Dla kąta rozwartego ($90^\circ < \alpha < 180^\circ$) sinus jest dodatni, a cosinus i tangens są ujemne. Kąty przyległe mają ten sam sinus: $\sin(180^\circ - \alpha) = \sin\alpha$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/trygonometria-kata-rozwartego
    linkLabel: Wróć do trygonometrii kąta rozwartego
  - label: Kąty w czworokątach
    text: 'W równoległoboku i rombie sąsiednie kąty sumują się do $180^\circ$, a kąty przeciwległe są równe. W trapezie do $180^\circ$ sumują się kąty przy jednym ramieniu.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/katy-i-przekatne-czworokatow
    linkLabel: Wróć do kątów czworokątów
  - label: Równanie prostej
    text: 'Prostą niepionową opisuje równanie $y = ax + b$, gdzie współczynnik kierunkowy $a$ określa nachylenie, a wyraz wolny $b$ to miejsce przecięcia z osią $OY$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/rownanie-prostej-i-wspolczynnik-kierunkowy
    linkLabel: Wróć do równania prostej
```

## Głębokie „dlaczego?”: wysokość trójkąta rozwartokątnego i wzory na pola

Podstawowy wzór na pole trójkąta to $P = \frac{1}{2} a \cdot h$, gdzie $h$ jest wysokością opuszczoną na bok $a$ (lub jego przedłużenie). Punkt, w którym wysokość opada pod kątem prostym na podstawę, nazywamy **spodkiem wysokości**. Zobacz, jak wyrazić $h$ przez drugi bok $b$ i kąt $\gamma$ między bokami $a$ i $b$:

- **Gdy kąt $\gamma$ jest ostry ($0^\circ < \gamma < 90^\circ$)**: wysokość $h$ leży wewnątrz trójkąta i z bokiem $b$ tworzy trójkąt prostokątny, więc $\frac{h}{b} = \sin\gamma$, czyli $h = b\sin\gamma$.
- **Gdy kąt $\gamma$ jest prosty ($\gamma = 90^\circ$)**: bok $b$ jest wysokością, a wzór się zgadza, bo $\sin 90^\circ = 1$, więc $h = b$ i $P = \frac{1}{2}ab$.
- **Gdy kąt $\gamma$ jest rozwarty ($90^\circ < \gamma < 180^\circ$)**: spodek wysokości $D$ leży na przedłużeniu boku $a$ **poza trójkątem**. W zewnętrznym trójkącie prostokątnym $BDC$ kąt przy $C$ jest **kątem przyległym** do $\gamma$ (czyli ma miarę $180^\circ - \gamma$), a kąty przyległe mają ten sam sinus: $\sin(180^\circ - \gamma) = \sin\gamma$.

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

W każdym z trzech przypadków wysokość wynosi dokładnie $h = b\sin\gamma$, więc pole trójkąta daje jeden uniwersalny wzór $P = \frac{1}{2} a b \sin\gamma$. Sprawdź to na żywo w scenie poniżej, zmieniając kąt $\gamma$ od ostrego aż po rozwarty.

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

```derivation
title: 'Wyprowadzenie: wysokość i pole trójkąta rozwartokątnego'
intro: 'W zewnętrznym trójkącie prostokątnym $BDC$ kąt ostry przy wierzchołku $C$ wynosi $180^\circ - \gamma$, przyprostokątna naprzeciwko to wysokość $h$, a przeciwprostokątna to bok $b$.'
task: 'P = \frac{1}{2} a b \sin\gamma'
idea: 'Pole trójkąta to $\frac{1}{2} a \cdot h$. Wysokość $h$ odczytujemy z trójkąta prostokątnego $BDC$: sinus kąta ostrego to przyprostokątna naprzeciw kąta przez przeciwprostokątną. Kąt ostry przy $C$ jest przyległy do $\gamma$, a kąty przyległe mają ten sam sinus – dlatego w końcowym wzorze stoi samo $\gamma$.'
steps:
  - eq: '\frac{h}{b} = \sin(180^\circ - \gamma)'
    op: 'Mnożymy obie strony przez $b$'
    why: 'Po lewej $\frac{h}{b} \cdot b = h$ – zostaje sama wysokość. Mnożąc obie strony przez tę samą liczbę, zachowujemy równość.'
  - eq: 'h = b\sin(180^\circ - \gamma)'
    op: 'Wzór redukcyjny: $\sin(180^\circ - \gamma) = \sin\gamma$'
    why: 'Kąty $\gamma$ i $180^\circ - \gamma$ wyznaczają na półokręgu jednostkowym punkty symetryczne względem osi $OY$ – na tej samej wysokości, więc z tym samym sinusem.'
  - eq: 'h = b\sin\gamma'
    op: 'Wstawiamy $h = b\sin\gamma$ do $P = \frac{1}{2} a \cdot h$'
    why: 'Wysokość wyraziliśmy przez bok $b$ i kąt, więc nie trzeba jej mierzyć poza figurą.'
final: 'P = \frac{1}{2} a \cdot h = \frac{1}{2} a b \sin\gamma'
result: 'Jeden wspólny wzór **$P = \frac{1}{2} a b \sin\gamma$** działa bez żadnych wyjątków dla każdego kąta $\gamma \in (0^\circ; 180^\circ)$.'
```

A skąd bierze się wzór na pole **równoległoboku** (czworokąta o dwóch parach boków równoległych) o bokach $a, b$ i kącie $\alpha$ między nimi? Przekątna dzieli go na **dwa przystające trójkąty** (identyczne pod względem kształtu i wymiarów) o bokach $a, b$ i kącie $\alpha$. Stąd:

$$
P_{\text{równoległoboku}} = 2 \cdot \frac{1}{2} a b \sin\alpha = a b \sin\alpha
$$

W szczególnym przypadku, gdy $a = b$ (czyli mamy **romb** – równoległobok o wszystkich bokach równych), dostajemy $P_{\text{rombu}} = a^2\sin\alpha$. Nie ma znaczenia, czy użyjesz kąta ostrego $\alpha$, czy rozwartego $180^\circ - \alpha$, bo ich sinusy są identyczne.

```callout
kind: definicja
title: Trygonometryczne wzory na pola figur
text: 'Dla dowolnego kąta $\gamma \in (0^\circ; 180^\circ)$ między bokami o długościach $a$ i $b$ pole **trójkąta** wynosi $P = \frac{1}{2} a b \sin\gamma$. Pole **równoległoboku** o bokach $a$, $b$ i kącie $\alpha$ między nimi wynosi $P = a b \sin\alpha$, a pole **rombu** o boku $a$ i kącie wewnętrznym $\alpha$ wynosi $P = a^2 \sin\alpha$.'
```

```derivation
title: 'Sprawdźmy to na liczbach: pole działki geodety'
intro: 'Wracamy do trójkątnej działki z początku lekcji: $a = 40\text{ m}$, $b = 30\text{ m}$ oraz kąt między nimi $\gamma = 120^\circ$.'
task: 'P = \frac{1}{2} a b \sin\gamma'
idea: 'Znamy dwa boki i kąt między nimi, więc pole liczymy bez mierzenia wysokości. Sinus kąta rozwartego $120^\circ$ zamieniamy na sinus kąta ostrego $60^\circ$ z tabeli.'
steps:
  - eq: 'P = \frac{1}{2} \cdot 40 \cdot 30 \cdot \sin 120^\circ'
    op: 'Mnożymy liczby: $\frac{1}{2} \cdot 40 \cdot 30 = 600$'
  - eq: 'P = 600 \cdot \sin 120^\circ'
    op: 'Wstawiamy $\sin 120^\circ = \sin 60^\circ = \frac{\sqrt{3}}{2}$'
    why: 'Kąty $120^\circ$ i $60^\circ$ są przyległe ($120^\circ = 180^\circ - 60^\circ$), a kąty przyległe mają ten sam sinus – ich punkty na półokręgu leżą na tej samej wysokości.'
  - eq: 'P = 600 \cdot \frac{\sqrt{3}}{2}'
    op: 'Dzielimy $600$ przez $2$'
  - eq: 'P = 300\sqrt{3}\text{ m}^2'
    op: 'Przybliżamy: $\sqrt{3} \approx 1{,}732$'
    why: 'Wynik z pierwiastkiem jest dokładny, ale trudno go sobie wyobrazić. W praktyce geodezyjnej podaje się liczbę metrów kwadratowych: $300 \cdot 1{,}732 \approx 519{,}6$.'
final: 'P = 300\sqrt{3}\text{ m}^2 \approx 519{,}6\text{ m}^2'
result: 'Pole działki wynosi dokładnie **$300\sqrt{3}\text{ m}^2$** (około **$519{,}6\text{ m}^2$**) – bez wchodzenia z miarką do rzeki!'
```

## Skąd się bierze jedynka trygonometryczna i gdzie czyha pułapka znaku?

Często w zadaniu nie znasz miary kąta w stopniach, ale znasz wartość **jednej** funkcji (np. $\sin\alpha = \frac{5}{13}$), a potrzebujesz dwóch pozostałych ($\cos\alpha$ i $\operatorname{tg}\alpha$). Pomagają w tym **tożsamości trygonometryczne** – czyli równości prawdziwe dla każdego dopuszczalnego kąta $\alpha$, a nie tylko dla jednego wybranego rozwiązania.

Najważniejsza z nich to **jedynka trygonometryczna**: $\sin^2\alpha + \cos^2\alpha = 1$, a druga wyraża tangens jako iloraz: $\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$ (dla $\alpha \neq 90^\circ$). Sprawdźmy najpierw ich krótkie wyprowadzenie dla każdego kąta od $0^\circ$ do $180^\circ$, a potem zobaczmy na rysunku, dlaczego ten sam sinus może odpowiadać dwóm różnym kątom.

```derivation
title: 'Wyprowadzenie: jedynka trygonometryczna i tangens dla α ∈ [0°; 180°]'
intro: 'Dla dowolnego punktu $P = (x, y)$ na ramieniu kąta $\alpha \in [0^\circ; 180^\circ]$ w odległości $r = \sqrt{x^2 + y^2} > 0$ zachodzi z twierdzenia Pitagorasa $x^2 + y^2 = r^2$ (nawet gdy $x < 0$, bo kwadrat liczby ujemnej jest dodatni).'
parts:
  - label: 'Tożsamość 1: jedynka trygonometryczna'
    task: '\sin^2\alpha + \cos^2\alpha = 1'
    idea: 'Zapisujemy sinus i cosinus z definicji ($\frac{y}{r}$ i $\frac{x}{r}$), a potem korzystamy z twierdzenia Pitagorasa $x^2 + y^2 = r^2$.'
    steps:
      - eq: '\sin^2\alpha + \cos^2\alpha = \left(\frac{y}{r}\right)^2 + \left(\frac{x}{r}\right)^2'
        op: 'Podnosimy ułamki do kwadratu'
        why: 'Ułamek do kwadratu to kwadrat licznika przez kwadrat mianownika: $\left(\frac{y}{r}\right)^2 = \frac{y}{r} \cdot \frac{y}{r} = \frac{y^2}{r^2}$.'
      - eq: '\sin^2\alpha + \cos^2\alpha = \frac{y^2}{r^2} + \frac{x^2}{r^2}'
        op: 'Dodajemy na wspólnej kresce ułamkowej'
        why: 'Oba ułamki mają ten sam mianownik $r^2$, więc dodajemy same liczniki.'
      - eq: '\sin^2\alpha + \cos^2\alpha = \frac{y^2 + x^2}{r^2}'
        op: 'Wstawiamy $x^2 + y^2 = r^2$'
        why: 'To twierdzenie Pitagorasa dla trójkąta o przyprostokątnych $\lvert x \rvert$, $\lvert y \rvert$ i przeciwprostokątnej $r$. Działa także w II ćwiartce: $x$ jest wtedy ujemne, ale $x^2$ już nie.'
    final: '\sin^2\alpha + \cos^2\alpha = \frac{r^2}{r^2} = 1'
  - label: 'Tożsamość 2: tangens jako iloraz (dla $\alpha \neq 90^\circ$)'
    task: '\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}'
    idea: 'Gdy $\alpha \neq 90^\circ$, punkt nie leży na osi $OY$, więc $x \neq 0$ i $\cos\alpha \neq 0$ – wolno dzielić przez cosinus. Wstawiamy definicje i upraszczamy piętrowy ułamek.'
    steps:
      - eq: '\frac{\sin\alpha}{\cos\alpha} = \frac{\frac{y}{r}}{\frac{x}{r}}'
        op: 'Dzielenie przez ułamek zamieniamy na mnożenie przez odwrotność'
        why: 'Dzielić przez $\frac{x}{r}$ to mnożyć przez $\frac{r}{x}$ – tak samo jak dzielenie przez $\frac{1}{2}$ to mnożenie przez $2$.'
      - eq: '\frac{\sin\alpha}{\cos\alpha} = \frac{y}{r} \cdot \frac{r}{x}'
        op: 'Skracamy $r > 0$'
    final: '\frac{\sin\alpha}{\cos\alpha} = \frac{y}{x} = \operatorname{tg}\alpha'
result: 'Obie tożsamości – **$\sin^2\alpha + \cos^2\alpha = 1$** oraz **$\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$** (dla $\alpha \neq 90^\circ$) – obowiązują w całym przedziale $[0^\circ; 180^\circ]$.'
```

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
title: 'Przykład 1: Funkcje kąta rozwartego z danego sinusa'
intro: 'Kąt $\alpha$ jest rozwarty i $\sin\alpha = \frac{5}{13}$. Oblicz $\cos\alpha$ oraz $\operatorname{tg}\alpha$.'
idea: 'Jedynka trygonometryczna $\sin^2\alpha + \cos^2\alpha = 1$ daje $\cos^2\alpha$, ale z kwadratu nie widać znaku. Znak bierzemy z ćwiartki: dla kąta rozwartego $\cos\alpha < 0$. Na koniec $\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$.'
steps:
  - text: 'Kąt $\alpha$ jest rozwarty ($90^\circ < \alpha < 180^\circ$), więc od razu wiemy: $\cos\alpha < 0$ i $\operatorname{tg}\alpha < 0$. Wstawiamy $\sin\alpha = \frac{5}{13}$ do jedynki:'
    eq: '\left(\frac{5}{13}\right)^2 + \cos^2\alpha = 1'
    op: 'Podnosimy ułamek do kwadratu: $\frac{5^2}{13^2} = \frac{25}{169}$'
  - eq: '\frac{25}{169} + \cos^2\alpha = 1'
    op: 'Odejmujemy $\frac{25}{169}$ od obu stron'
    why: 'Odejmowanie tego samego od obu stron zachowuje równość. Liczymy z $1 = \frac{169}{169}$, żeby odjąć ułamki o wspólnym mianowniku.'
  - eq: '\cos^2\alpha = 1 - \frac{25}{169} = \frac{144}{169}'
    op: 'Pierwiastkujemy i bierzemy znak minus'
    why: 'Kwadrat równy $\frac{144}{169}$ mają dwie liczby: $\frac{12}{13}$ i $-\frac{12}{13}$. Kąt rozwarty leży w II ćwiartce, gdzie $x < 0$ – dlatego zostaje minus. Pominięcie go to najczęstsza pułapka w tym zadaniu.'
  - eq: '\cos\alpha = -\sqrt{\frac{144}{169}} = -\frac{12}{13}'
    op: 'Tangens: $\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$'
  - eq: '\operatorname{tg}\alpha = \frac{\frac{5}{13}}{-\frac{12}{13}}'
    op: 'Mnożymy przez odwrotność dzielnika'
    why: 'Dzielenie przez ułamek to mnożenie przez jego odwrotność; potem trzynastki się skracają. Minus zostaje: liczba dodatnia przez ujemną daje wynik ujemny.'
  - eq: '\operatorname{tg}\alpha = \frac{5}{13} \cdot \left(-\frac{13}{12}\right)'
final: '\cos\alpha = -\frac{12}{13}, \quad \operatorname{tg}\alpha = -\frac{5}{12}'
result: 'Dla rozwartego kąta $\alpha$ otrzymujemy **$\cos\alpha = -\frac{12}{13}$** oraz **$\operatorname{tg}\alpha = -\frac{5}{12}$**.'
```

```derivation
title: 'Przykład 2: Pole i wysokość rombu z kątem rozwartym'
intro: 'Bok rombu ma długość $a = 8\text{ cm}$, a jeden z jego kątów wewnętrznych ma miarę $150^\circ$. Oblicz pole oraz wysokość tego rombu.'
parts:
  - label: 'Pole rombu'
    task: 'P = a^2 \sin\alpha'
    idea: 'Romb to równoległobok o równych bokach, więc $P = a \cdot a \cdot \sin\alpha = a^2 \sin\alpha$. Sinus kąta rozwartego $150^\circ$ zamieniamy na sinus kąta przyległego $30^\circ$.'
    steps:
      - eq: 'P = 8^2 \cdot \sin 150^\circ'
        op: 'Liczymy $8^2 = 64$'
      - eq: 'P = 64 \cdot \sin 150^\circ'
        op: 'Wzór redukcyjny: $\sin 150^\circ = \sin(180^\circ - 30^\circ) = \sin 30^\circ$'
        why: 'Kąty przyległe ($150^\circ + 30^\circ = 180^\circ$) mają ten sam sinus – na półokręgu jednostkowym ich punkty leżą na tej samej wysokości.'
      - eq: 'P = 64 \cdot \sin 30^\circ'
        op: 'Wstawiamy $\sin 30^\circ = \frac{1}{2}$'
    final: 'P = 64 \cdot \frac{1}{2} = 32\text{ cm}^2'
  - label: 'Wysokość rombu'
    task: '32 = 8 \cdot h'
    idea: 'Romb to równoległobok, więc jego pole to także bok razy wysokość: $P = a \cdot h$. Znamy już $P = 32\text{ cm}^2$ i $a = 8\text{ cm}$ – zostaje równanie z jedną niewiadomą.'
    steps:
      - eq: '32 = 8 \cdot h'
        op: 'Dzielimy obie strony przez $8$'
    final: 'h = 4\text{ cm}'
result: 'Pole rombu wynosi **$32\text{ cm}^2$**, a jego wysokość **$h = 4\text{ cm}$**.'
```

## Pomost do geometrii analitycznej: dlaczego a = tg α?

W geometrii analitycznej opisujemy proste niepionowe równaniem $y = ax + b$, gdzie $a$ to **współczynnik kierunkowy** (nachylenie prostej), a $b$ to **wyraz wolny** (punkt przecięcia z osią $OY$). Okazuje się, że trygonometria kątów od $0^\circ$ do $180^\circ$ wiąże się z tym nachyleniem bezpośrednio.

Oznaczmy przez $\alpha \in [0^\circ; 180^\circ)$ **kąt nachylenia prostej** do dodatniej półosi $OX$, mierzony przeciwnie do ruchu wskazówek zegara w stronę górnej części prostej. Dla prostych poziomych przyjmujemy $\alpha = 0^\circ$ (nie dopisujemy $180^\circ$, bo daje tę samą prostą).

```derivation
title: 'Skąd bierze się równość a = tg α również dla kąta rozwartego?'
intro: 'Przesuwamy prostą $y = ax + b$ równolegle do początku układu, otrzymując $y = ax$ o tym samym kącie nachylenia $\alpha$. Wybieramy na niej dowolny punkt $P = (x, y)$ leżący nad osią $OX$ ($y > 0$).'
task: 'a = \operatorname{tg}\alpha'
idea: 'Współczynnik kierunkowy to iloraz przyrostów $\frac{\Delta y}{\Delta x}$, a tangens kąta to iloraz $\frac{y}{x}$ dla punktu na ramieniu kąta. Liczymy przyrosty od $(0, 0)$ do punktu $P$ – wychodzi ten sam iloraz.'
steps:
  - eq: 'a = \frac{\Delta y}{\Delta x} = \frac{y - 0}{x - 0}'
    op: 'Upraszczamy (dla $\alpha \neq 90^\circ$, czyli $x \neq 0$)'
    why: 'Skok z $(0, 0)$ do $P = (x, y)$ ma przyrosty równe współrzędnym punktu $P$. Dla prostej pionowej $x = 0$ i ilorazu nie ma – dlatego ją wyłączamy.'
  - eq: 'a = \frac{y}{x}'
    op: 'Rozpoznajemy definicję tangensa'
    why: 'Punkt $P$ leży nad osią $OX$ na drugim ramieniu kąta $\alpha$, więc z definicji $\frac{y}{x} = \operatorname{tg}\alpha$ – dla kąta ostrego ($x > 0$) i dla rozwartego ($x < 0$).'
final: 'a = \operatorname{tg}\alpha'
result: 'Dla każdej prostej niepionowej zachodzi **$a = \operatorname{tg}\alpha$**.'
```

Sprawdź, jak dokładnie zgadzają się tu znaki z obu działów matematyki:

- Gdy prosta **rośnie** ($a > 0$), punkt $P$ leży w I ćwiartce ($x > 0, y > 0$), więc kąt nachylenia $\alpha$ jest **ostry** ($0^\circ < \alpha < 90^\circ$) i $\operatorname{tg}\alpha > 0$.
- Gdy prosta jest **pozioma** ($a = 0$), kąt nachylenia wynosi $\alpha = 0^\circ$ i $\operatorname{tg} 0^\circ = 0$.
- Gdy prosta **opada** ($a < 0$), punkt $P$ z $y > 0$ leży w II ćwiartce ($x < 0, y > 0$), więc kąt nachylenia $\alpha$ jest **rozwarty** ($90^\circ < \alpha < 180^\circ$) i $\operatorname{tg}\alpha < 0$.
- A gdy prosta jest **pionowa** ($\alpha = 90^\circ$), wartość $\operatorname{tg} 90^\circ$ **nie istnieje** – dlatego prostej pionowej nie zapiszesz wzorem $y = ax + b$.

```derivation
title: 'Przykład 3: Prosta nachylona pod kątem rozwartym'
intro: 'Wyznacz wzór prostej przechodzącej przez punkt $(0, 5)$ i nachylonej do dodatniej półosi $OX$ pod kątem $\alpha = 120^\circ$.'
idea: 'Współczynnik kierunkowy to tangens kąta nachylenia: $a = \operatorname{tg}\alpha$. Wyraz wolny $b$ to miejsce przecięcia z osią $OY$ – a punkt $(0, 5)$ leży właśnie na tej osi.'
steps:
  - eq: 'a = \operatorname{tg} 120^\circ'
    op: 'Wzór redukcyjny: $120^\circ = 180^\circ - 60^\circ$'
    why: 'Tangens to iloraz $\frac{y}{x}$. Punkt kąta $120^\circ$ jest odbiciem punktu kąta $60^\circ$ względem osi $OY$: $y$ bez zmian, $x$ ze zmienionym znakiem – więc tangens zmienia znak.'
  - eq: 'a = -\operatorname{tg} 60^\circ = -\sqrt{3}'
    op: 'Wyraz wolny: $b = 5$'
    why: 'Dla $x = 0$ wzór $y = ax + b$ daje $y = b$. Punkt $(0, 5)$ leży na prostej, więc $b = 5$.'
final: 'y = -\sqrt{3}\,x + 5'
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
title: 'Zadanie 1: Sinus i cosinus z ujemnego tangensa'
prompt: 'Kąt $\alpha$ jest rozwarty i spełnia warunek $\operatorname{tg}\alpha = -\frac{4}{3}$. Oblicz $\sin\alpha$ oraz $\cos\alpha$.'
hint: 'Możesz rozwiązać układ równań $\frac{\sin\alpha}{\cos\alpha} = -\frac{4}{3}$ oraz $\sin^2\alpha + \cos^2\alpha = 1$ (pamiętając, że w II ćwiartce $\cos\alpha < 0$ i $\sin\alpha > 0$) – albo skorzystać sprytnie z definicji punktu $P = (-3, 4)$ w II ćwiartce!'
parts:
  - label: 'Metoda 1: układ z jedynką trygonometryczną'
    idea: 'Z $\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$ wyrażamy $\sin\alpha$ przez $\cos\alpha$ i wstawiamy do jedynki $\sin^2\alpha + \cos^2\alpha = 1$ – zostaje równanie z jedną niewiadomą. Znak wybieramy z ćwiartki: dla kąta rozwartego $\cos\alpha < 0$, a $\sin\alpha > 0$.'
    steps:
      - text: 'Ze wzoru $\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$:'
        eq: '\frac{\sin\alpha}{\cos\alpha} = -\frac{4}{3}'
        op: 'Mnożymy obie strony przez $\cos\alpha$'
        why: 'Wolno, bo $\cos\alpha \neq 0$ (tangens istnieje). Po lewej $\cos\alpha$ się skraca i zostaje sam sinus.'
      - eq: '\sin\alpha = -\frac{4}{3}\cos\alpha'
        op: 'Wstawiamy do $\sin^2\alpha + \cos^2\alpha = 1$'
      - eq: '\left(-\frac{4}{3}\cos\alpha\right)^2 + \cos^2\alpha = 1'
        op: 'Podnosimy do kwadratu'
        why: 'Kwadrat iloczynu to iloczyn kwadratów: $\left(-\frac{4}{3}\right)^2 = \frac{16}{9}$ – minus znika – a $\cos\alpha$ do kwadratu to $\cos^2\alpha$.'
      - eq: '\frac{16}{9}\cos^2\alpha + \cos^2\alpha = 1'
        op: 'Zapisujemy $\cos^2\alpha$ jako $\frac{9}{9}\cos^2\alpha$'
      - eq: '\frac{16}{9}\cos^2\alpha + \frac{9}{9}\cos^2\alpha = 1'
        op: 'Dodajemy wyrazy podobne'
        why: '$16$ dziewiątych i $9$ dziewiątych tej samej wielkości $\cos^2\alpha$ to razem $25$ dziewiątych.'
      - eq: '\frac{25}{9}\cos^2\alpha = 1'
        op: 'Mnożymy obie strony przez $\frac{9}{25}$'
        why: '$\frac{9}{25}$ to odwrotność $\frac{25}{9}$ – ich iloczyn wynosi $1$, więc po lewej zostaje samo $\cos^2\alpha$.'
      - eq: '\cos^2\alpha = \frac{9}{25}'
        op: 'Pierwiastkujemy i bierzemy znak minus'
        why: 'Kwadrat równy $\frac{9}{25}$ mają dwie liczby: $\frac{3}{5}$ i $-\frac{3}{5}$. Kąt rozwarty leży w II ćwiartce, gdzie $\cos\alpha < 0$.'
      - eq: '\cos\alpha = -\frac{3}{5}'
        op: 'Wstawiamy do $\sin\alpha = -\frac{4}{3}\cos\alpha$'
        why: 'Dwa minusy dają plus – zgodnie z tym, że sinus kąta rozwartego jest dodatni.'
      - eq: '\sin\alpha = -\frac{4}{3} \cdot \left(-\frac{3}{5}\right)'
    final: '\sin\alpha = \frac{4}{5}, \quad \cos\alpha = -\frac{3}{5}'
  - label: 'Metoda 2: punkt na ramieniu kąta'
    idea: 'Z definicji $\operatorname{tg}\alpha = \frac{y}{x}$ dla punktu $P = (x, y)$ na ramieniu kąta. Dla kąta rozwartego $x < 0$ i $y > 0$, więc wystarczy dobrać punkt $P = (-3, 4)$: $\frac{4}{-3} = -\frac{4}{3}$ (a nie $(3, -4)$ z IV ćwiartki!).'
    steps:
      - eq: 'r = \sqrt{(-3)^2 + 4^2} = \sqrt{25} = 5'
        op: 'Z definicji: $\sin\alpha = \frac{y}{r}$, $\cos\alpha = \frac{x}{r}$'
        why: 'Wartości funkcji nie zależą od tego, który punkt ramienia wybierzemy – liczą się tylko ilorazy współrzędnych.'
    final: '\sin\alpha = \frac{4}{5}, \quad \cos\alpha = -\frac{3}{5}'
result: 'Dla rozwartego kąta $\alpha$ mamy **$\sin\alpha = \frac{4}{5}$** oraz **$\cos\alpha = -\frac{3}{5}$**.'
```

```reveal
title: 'Zadanie 2: Kąty równoległoboku z pola'
prompt: 'Boki równoległoboku mają długości $6\text{ cm}$ i $10\text{ cm}$, a jego pole jest równe $30\sqrt{3}\text{ cm}^2$. Wyznacz miary wszystkich kątów wewnętrznych tego równoległoboku.'
hint: 'Wstaw dane do wzoru $P = a b \sin\alpha$, aby obliczyć $\sin\alpha$. Pamiętaj, że w przedziale $(0^\circ; 180^\circ)$ sinus przyjmuje tę samą dodatnią wartość dla dwóch kątów przyległych – i dokładnie one są sąsiednimi kątami równoległoboku!'
idea: 'Pole równoległoboku to $P = ab\sin\alpha$, gdzie $\alpha$ – kąt między bokami. Z tego równania wyznaczamy $\sin\alpha$, a z niego kąty. Sąsiednie kąty równoległoboku są przyległe, a kąty przyległe mają ten sam sinus – dlatego jedna wartość sinusa daje od razu oba kąty.'
steps:
  - eq: '30\sqrt{3} = 6 \cdot 10 \cdot \sin\alpha'
    op: 'Mnożymy $6 \cdot 10 = 60$ i zamieniamy strony'
  - eq: '60\sin\alpha = 30\sqrt{3}'
    op: 'Dzielimy obie strony przez $60$'
  - eq: '\sin\alpha = \frac{30\sqrt{3}}{60} = \frac{\sqrt{3}}{2}'
    op: 'Z tabeli: kąt ostry o tym sinusie to $60^\circ$'
    why: 'W przedziale $(0^\circ; 180^\circ)$ sinus równy $\frac{\sqrt{3}}{2}$ mają dwa kąty: $60^\circ$ i przyległy do niego $120^\circ$. W równoległoboku występują oba – jako kąty sąsiednie.'
  - eq: '\alpha = 60^\circ'
    op: 'Kąt sąsiedni $\beta$'
    why: 'Kąty przy jednym boku równoległoboku sumują się do $180^\circ$ – to kąty jednostronne przy dwóch bokach równoległych.'
  - eq: '\beta = 180^\circ - 60^\circ = 120^\circ'
final: '60^\circ,\ 120^\circ,\ 60^\circ,\ 120^\circ'
result: 'Kąty wewnętrzne tego równoległoboku mają miary **$60^\circ, 120^\circ, 60^\circ, 120^\circ$** – kąty przeciwległe w równoległoboku są równe.'
```

```reveal
title: 'Zadanie 3: Trapez równoramienny z kątem rozwartym'
prompt: 'W trapezie równoramiennym podstawy mają długości $a = 12\text{ cm}$ i $b = 6\text{ cm}$, a kąt rozwarty przy krótszej podstawie ma miarę $135^\circ$. Oblicz pole tego trapezu.'
hint: 'Suma kątów przy jednym ramieniu trapezu wynosi $180^\circ$, więc najpierw znajdź kąt ostry przy dłuższej podstawie. Następnie opuść wysokości z końców krótszej podstawy i wyznacz wysokość $h$ z trójkąta prostokątnego.'
idea: 'Wysokość trapezu odczytamy z trójkąta prostokątnego, który odcina wysokość opuszczona z końca krótszej podstawy. Potrzebny jest kąt ostry tego trójkąta i jego pozioma przyprostokątna. Na końcu liczymy $P = \frac{a + b}{2} \cdot h$.'
steps:
  - text: 'Kąty przy jednym ramieniu trapezu sumują się do $180^\circ$ (podstawy są równoległe), więc kąt ostry przy dłuższej podstawie ma miarę:'
    eq: '\alpha = 180^\circ - 135^\circ = 45^\circ'
    op: 'Poziomy odcinek $x$ przy ramieniu'
    why: 'Wysokości opuszczone z końców krótszej podstawy odcinają z dłuższej prostokąt o szerokości $b$ i dwa przystające trójkąty prostokątne (trapez jest równoramienny). Na te trójkąty zostaje $a - b$, po połowie na każdy.'
  - eq: 'x = \frac{12 - 6}{2} = 3\text{ cm}'
    op: 'Tangens kąta $45^\circ$ w trójkącie przy ramieniu'
    why: 'Tangens kąta ostrego w trójkącie prostokątnym to przyprostokątna naprzeciw kąta przez przyprostokątną przy kącie: naprzeciw $45^\circ$ leży $h$, przy kącie – $x$.'
  - eq: '\operatorname{tg} 45^\circ = \frac{h}{3}'
    op: 'Wstawiamy $\operatorname{tg} 45^\circ = 1$'
    why: 'Trójkąt prostokątny z kątem $45^\circ$ jest równoramienny, więc jego przyprostokątne są równe – stąd tangens równy $1$.'
  - eq: '1 = \frac{h}{3}'
    op: 'Mnożymy obie strony przez $3$'
  - eq: 'h = 3\text{ cm}'
    op: 'Pole trapezu: $P = \frac{a + b}{2} \cdot h$'
  - eq: 'P = \frac{12 + 6}{2} \cdot 3'
final: 'P = 9 \cdot 3 = 27\text{ cm}^2'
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
