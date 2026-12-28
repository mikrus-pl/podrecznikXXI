---
title: 'Trygonometria w polach figur, długościach odcinków i objętościach brył'
requirements: ["VII.7", "VII.8"]
minutes: 45
status: szkic
goals:
  - zastosujesz wzory trygonometryczne do obliczania pól trójkątów, równoległoboków oraz dowolnych czworokątów wypukłych o znanych przekątnych,
  - połączysz twierdzenie sinusów, twierdzenie cosinusów i twierdzenie odwrotne do twierdzenia Pitagorasa z funkcjami trygonometrycznymi w zadaniach planimetrycznych,
  - wyznaczysz miary kątów i długości odcinków dla wartości nietypowych, świadomie korzystając z kalkulatora naukowego i unikając pułapki kątów rozwartych,
  - wykorzystasz przekroje trójkątne w graniastosłupach i ostrosłupach do obliczania wysokości oraz objętości brył z użyciem trygonometrii.
keywords: [trygonometria w planimetrii, pole trójkąta z sinusem, pole czworokąta z przekątnymi, twierdzenie cosinusów, twierdzenie sinusów, kalkulator naukowy, funkcje odwrotne, objętość graniastosłupa, objętość ostrosłupa]
---

## Jak zmierzyć pole żagla i objętość dachu bez jednego kąta prostego?

W architekturze, budownictwie, geodezji i żeglarstwie rzadko trafiamy na gotowe kąty proste. Wyobraź sobie, że projektujesz trójkątny żagiel przeciwsłoneczny nad tarasem o krawędziach $a = 10\text{ m}$ i $b = 12\text{ m}$, rozpiętych pod kątem rozwartym $\gamma = 150^\circ$. Aby zamówić odpowiednią ilość tkaniny, musisz obliczyć pole tego trójkąta.

Klasyczny wzór $P = \frac{1}{2} \cdot a \cdot h$ na pierwszy rzut oka nie wystarcza, bo nie znasz wysokości $h$. W trójkącie rozwartokątnym **spodek wysokości** (punkt, w którym wysokość spotyka się pod kątem prostym z podstawą) spada poza bok $a$, na jego przedłużenie. Na zewnątrz trójkąta powstaje jednak trójkąt prostokątny o przeciwprostokątnej $b = 12\text{ m}$ i **kącie przyległym** (dopełniającym kąt rozwarty do $180^\circ$) równym $180^\circ - 150^\circ = 30^\circ$.

W tym pomocniczym trójkącie prostokątnym wysokość wynosi $h = 12 \cdot \sin 30^\circ = 6\text{ m}$, więc pole żagla to $\frac{1}{2} \cdot 10 \cdot 6 = 30\text{ m}^2$. Ten jeden prosty pomysł odblokowuje w dzisiejszej lekcji pola dowolnych czworokątów, pomiary z kalkulatorem naukowym oraz objętości brył przestrzennych.

Obejrzyj na poniższej scenie, jak zachowuje się wysokość $h$, gdy zmieniasz kąt między krawędziami żagla z rozwartego na ostry.

```scene
model: matematyka/trygonometria-polokregu-0-180
title: Żagiel – wysokość, która spada poza bok
caption: 'Przeciągnij wierzchołek B po łuku albo przesuń suwak kąta γ. Fioletowa wysokość ma zawsze długość b · sin γ – także wtedy, gdy jej spodek leży na przedłużeniu boku a.'
height: 470
params: { tryb: pole, a: 10, b: 12, jednostka: m }
controls:
  - { id: alfa, label: 'Kąt γ', type: slider, min: 1, max: 179, step: 1, value: 150, unit: '°' }
steps:
  - title: Żagiel z kątem rozwartym
    text: 'Krawędzie $a = 10\text{ m}$ i $b = 12\text{ m}$ tworzą kąt $\gamma = 150^\circ$. Wysokość opuszczona z wierzchołka $B$ nie trafia w bok $a$.'
    state: { alfa: 150 }
  - title: Spodek na przedłużeniu
    text: 'Przedłużamy bok $a$ poza wierzchołek $C$. Na zewnątrz trójkąta powstaje trójkąt prostokątny o przeciwprostokątnej $b = 12\text{ m}$.'
    focus: przedluzenie
    state: { alfa: 150 }
  - title: Kąt przyległy 30°
    text: 'Kąt ostry tego trójkąta to $180^\circ - 150^\circ = 30^\circ$, więc $h = 12 \cdot \sin 30^\circ = 6\text{ m}$.'
    focus: kat-przylegly
    state: { alfa: 150 }
  - title: Pole żagla
    text: 'Podstawa $10\text{ m}$, wysokość $6\text{ m}$: $P = \frac{1}{2} \cdot 10 \cdot 6 = 30\text{ m}^2$.'
    focus: pole
    state: { alfa: 150 }
  - title: Ten sam sinus – to samo pole
    text: 'Dla $\gamma = 30^\circ$ wysokość leży już w trójkącie, ale ma tę samą długość: $\sin 150^\circ = \sin 30^\circ$. Wzór $P = \frac{1}{2}ab\sin\gamma$ nie musi wiedzieć, czy kąt jest ostry, czy rozwarty.'
    state: { alfa: 30 }
  - title: Największe pole
    text: 'Przesuń suwak: wysokość jest najdłuższa dla $\gamma = 90^\circ$ (wtedy $h = b$) i pole wynosi $60\text{ m}^2$. Każdy inny kąt daje mniej.'
    state: { alfa: 90 }
parts:
  - id: podstawa
    name: Bok a
    text: 'Podstawa trójkąta, $10\text{ m}$.'
  - id: bok-b
    name: Bok b
    text: 'Druga krawędź żagla, $12\text{ m}$ – przeciwprostokątna trójkąta z wysokością.'
  - id: kat
    name: Kąt γ
    text: 'Kąt między bokami $a$ i $b$.'
  - id: wysokosc
    name: Wysokość h
    text: '$h = b\sin\gamma$ – dla kąta ostrego, prostego i rozwartego.'
  - id: przedluzenie
    name: Przedłużenie boku a
    text: 'Pojawia się, gdy kąt $\gamma$ jest rozwarty.'
  - id: kat-przylegly
    name: Kąt przyległy
    text: '$180^\circ - \gamma$; ma ten sam sinus co $\gamma$.'
  - id: pole
    name: Pole
    text: '$P = \frac{1}{2} \cdot a \cdot h = \frac{1}{2}ab\sin\gamma$.'
```

Zauważ, że dla każdego kąta rozwartego zachodzi **wzór redukcyjny** (reguła sprowadzająca funkcję kąta rozwartego do funkcji kąta ostrego) $\sin(180^\circ - \gamma) = \sin\gamma$. Dlatego $\sin 30^\circ = \sin 150^\circ$, a wysokość zawsze wynosi $h = b\sin\gamma$.

Oznacza to, że trygonometria znosi dawne ograniczenie kątów prostych: ten sam wzór $P = \frac{1}{2}ab\sin\gamma$ działa w każdym trójkącie – ostrokątnym, prostokątnym i rozwartokątnym. W tej lekcji połączymy go z twierdzeniami sinusów i cosinusów, kalkulatorem naukowym oraz geometrią brył.

```recap
title: Zanim zaczniesz – przypomnij sobie trygonometrię z poziomu podstawowego
prompt: Wybierz kartę, aby odświeżyć zależności kątowe i wzory, które dziś rozwiniemy na poziomie rozszerzonym.
tabs:
  - label: Trygonometria kąta rozwartego
    text: 'Dla każdego kąta $\alpha \in (0^\circ, 180^\circ)$ sinus przyjmuje wartości dodatnie i spełnia tożsamość $\sin(180^\circ - \alpha) = \sin\alpha$. Cosinus kąta ostrego jest dodatni, cosinus kąta prostego wynosi $0$, a cosinus kąta rozwartego jest ujemny: $\cos(180^\circ - \alpha) = -\cos\alpha$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/trygonometria-kata-rozwartego
    linkLabel: Wróć do trygonometrii kąta rozwartego
  - label: Pole trójkąta i jedynka trygonometryczna
    text: 'Pole trójkąta o bokach $a$ i $b$ oraz kącie $\gamma$ między nimi wynosi $P = \frac{1}{2}ab\sin\gamma$. Zależność między sinusem a cosinusem tego samego kąta opisuje jedynka trygonometryczna $\sin^2\alpha + \cos^2\alpha = 1$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/trygonometria-w-obliczeniach-geometrycznych
    linkLabel: Wróć do trygonometrii w obliczeniach
  - label: Trygonometria w trójkącie prostokątnym
    text: 'W trójkącie prostokątnym z kątem ostrym $\alpha$: sinus to przyprostokątna naprzeciw $\alpha$ przez przeciwprostokątną, a cosinus to przyprostokątna przy $\alpha$ przez przeciwprostokątną. Tangens to stosunek przyprostokątnej naprzeciw $\alpha$ do przyprostokątnej przy $\alpha$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: Wróć do trygonometrii kąta ostrego
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'W planimetrii rozszerzonej rzadko dostajesz gotowy trójkąt prostokątny. Zazwyczaj najpierw wyznaczasz nieznany kąt lub bok z twierdzenia cosinusów albo twierdzenia sinusów, a dopiero potem obliczasz pole figury, promień okręgu opisanego lub wysokość w przekroju bryły.'
```

## Pola trójkątów i czworokątów z użyciem trygonometrii

Wzór $P = \frac{1}{2}ab\sin\gamma$ pozwala wyprowadzić dwa ważne narzędzia poziomu rozszerzonego. Pierwszym jest wzór na pole dowolnego **czworokąta wypukłego** – czyli takiego, w którym wszystkie kąty wewnętrzne są mniejsze od $180^\circ$. Jego przekątne leżą w całości w środku figury, inaczej niż w figurze przypominającej grot strzały. Drugim jest wzór wiążący pole trójkąta z **promieniem $R$ okręgu opisanego** (okręgu przechodzącego przez wszystkie trzy wierzchołki trójkąta).

Skąd bierze się wzór na pole czworokąta wypukłego $ABCD$, którego przekątne $AC$ i $BD$ mają długości $d_1$ i $d_2$ oraz przecinają się w punkcie $S$ pod kątem $\varphi$? Sprawdźmy to najpierw na konkretnych liczbach.

Załóżmy, że punkt $S$ dzieli pierwszą przekątną na odcinki $x = 3\text{ cm}$ i $y = 7\text{ cm}$ (więc cała przekątna to $d_1 = 10\text{ cm}$). Drugą przekątną dzieli na odcinki $u = 4\text{ cm}$ i $v = 2\text{ cm}$ (cała przekątna to $d_2 = 6\text{ cm}$), a kąt ostry między przekątnymi wynosi $\varphi = 30^\circ$.

W czworokącie wypukłym punkt przecięcia $S$ leży wewnątrz figury i dzieli ją na cztery trójkąty o wspólnym wierzchołku $S$. Dwa z nich mają przy $S$ kąt $\varphi = 30^\circ$, a dwa pozostałe – kąt przyległy $180^\circ - \varphi = 150^\circ$. Ponieważ $\sin(180^\circ - \varphi) = \sin\varphi$, w polu każdego z czterech trójkątów pojawia się ten sam czynnik $\sin\varphi$. Zsumujmy te cztery pola:

$$
P_{ABCD} = \frac{1}{2}xu\sin\varphi + \frac{1}{2}xv\sin\varphi + \frac{1}{2}yu\sin\varphi + \frac{1}{2}yv\sin\varphi
$$

Wyłączamy wspólny czynnik $\frac{1}{2}\sin\varphi$ przed nawias, a w nawiasie grupujemy składniki z $x$ oraz składniki z $y$:

$$
P_{ABCD} = \frac{1}{2}\sin\varphi \cdot \bigl(x(u + v) + y(u + v)\bigr)
$$

Po wyłączeniu wspólnego nawiasu $(u + v)$ dostajemy iloczyn całkowitych długości obu przekątnych $d_1 = x + y$ oraz $d_2 = u + v$:

$$
P_{ABCD} = \frac{1}{2} d_1 d_2 \sin\varphi
$$

Dla naszych przykładowych danych pole czworokąta $ABCD$ wynosi $\frac{1}{2} \cdot 10 \cdot 6 \cdot \sin 30^\circ$, co po podstawieniu $\sin 30^\circ = \frac{1}{2}$ daje dokładnie $15\text{ cm}^2$. Zwróć uwagę na ważną konsekwencję tego wyprowadzenia: pole czworokąta wypukłego **nie zależy** od tego, w jakich proporcjach punkt $S$ podzielił przekątne, lecz wyłącznie od całkowitych długości przekątnych $d_1$ i $d_2$ oraz sinusa kąta między nimi.

Podobnie z twierdzenia sinusów $\frac{c}{\sin\gamma} = 2R$ wynika równość $\sin\gamma = \frac{c}{2R}$. Podstawiając ten ułamek do wzoru $P = \frac{1}{2}ab\sin\gamma$, otrzymujemy bezpośredni związek pola trójkąta z długościami wszystkich trzech boków oraz promieniem $R$ okręgu opisanego:

$$
P = \frac{1}{2}ab \cdot \frac{c}{2R} = \frac{abc}{4R}
$$

```callout
kind: definicja
title: Trygonometryczne wzory na pola figur płaskich
text: |
  - **Dowolny trójkąt** o bokach $a, b, c$, kącie $\gamma$ między bokami $a$ i $b$ oraz promieniu $R$ okręgu opisanego:

  $$
  P = \frac{1}{2}ab\sin\gamma \qquad \text{oraz} \qquad P = \frac{abc}{4R}
  $$

  - **Równoległobok** o bokach $a, b$ i kącie $\alpha$ między nimi (składa się z dwóch przystających trójkątów):

  $$
  P = ab\sin\alpha
  $$

  - **Dowolny czworokąt wypukły** o przekątnych długości $d_1$ i $d_2$ przecinających się pod kątem $\varphi$:

  $$
  P = \frac{1}{2} d_1 d_2 \sin\varphi
  $$
```

Gdy w zadaniu znamy tylko długości trzech boków trójkąta, nie możemy od razu podstawić ich do wzoru z sinusem. Najpierw wyznaczamy szukany kąt z twierdzenia cosinusów, a dopiero potem obliczamy pole i promień okręgu opisanego $R$. Zanim policzymy, zobacz w obrazie trójkąt o bokach $7$, $8$ i $13$ z poniższego przykładu.

```scene
model: matematyka/trojkat-sinusow-i-cosinusow
title: Boki 7, 8 i 13 – jaki kąt leży naprzeciw najdłuższego?
caption: 'W scenie dwa krótsze boki spotykają się w wierzchołku C pod kątem γ – w przykładzie poniżej ten sam kąt nazywa się α i leży przy wierzchołku A. Przeciągnij wierzchołek B.'
height: 480
params: { tryb: zawias, a: 7, b: 8, jedn: cm }
controls:
  - { id: gamma, label: Kąt między bokami 7 i 8, type: slider, min: 5, max: 175, step: 5, value: 90, unit: '°' }
  - { id: wysokosc, label: 'Wysokość h i odcinek x', type: toggle, value: false }
steps:
  - title: Gdyby kąt był prosty
    text: 'Boki $7$ i $8$ pod kątem prostym dałyby trzeci bok $\sqrt{49 + 64} = \sqrt{113} \approx 10{,}63$. W zadaniu trzeci bok ma $13$ – jest dłuższy.'
    state: { gamma: 90, wysokosc: false }
  - title: Trzeba rozchylić boki
    text: 'Żeby trzeci bok urósł do $13$, kąt musi być rozwarty: $7^2 + 8^2 = 113 < 169 = 13^2$. Poprawka do twierdzenia Pitagorasa musi wynieść $169 - 113 = +56$.'
    focus: poprawka
    state: { gamma: 105, wysokosc: false }
  - title: Dokładnie 120°
    text: 'Z równania $-2 \cdot 7 \cdot 8 \cdot \cos\gamma = 56$ wychodzi $\cos\gamma = -\frac{1}{2}$, czyli $\gamma = 120^\circ$. Wtedy $c = 13$.'
    state: { gamma: 120, wysokosc: false }
  - title: Wysokość do pola
    text: 'Wysokość opuszczona z $B$ ma długość $7 \cdot \sin 120^\circ = 7 \cdot \sin 60^\circ$ i spada na przedłużenie boku. Pole to połowa iloczynu boków $7$ i $8$ razy $\sin 120^\circ$.'
    focus: wysokosc
    state: { gamma: 120, wysokosc: true }
parts:
  - id: bok-a
    name: Bok 7 cm
    text: 'W przykładzie: bok $AB$.'
  - id: bok-b
    name: Bok 8 cm
    text: 'W przykładzie: bok $AC$.'
  - id: bok-c
    name: Trzeci bok
    text: 'W przykładzie: bok $BC = 13\text{ cm}$, naprzeciw największego kąta.'
  - id: kat
    name: Kąt między bokami
    text: 'Największy kąt trójkąta – leży naprzeciw najdłuższego boku.'
  - id: pitagoras
    name: Trójkąt prostokątny
    text: 'Punkt odniesienia: przy kącie $90^\circ$ trzeci bok miałby $\sqrt{113}$.'
  - id: poprawka
    name: Poprawka −2ab·cos γ
    text: 'Dodatnia, gdy kąt jest rozwarty: wtedy $a^2 + b^2 < c^2$.'
  - id: wysokosc
    name: Wysokość h
    text: 'Dla kąta rozwartego spada na przedłużenie boku; $h = a\sin\gamma$.'
```

Zobaczmy w pełnym przykładzie rachunkowym, jak w jednym zadaniu współpracują twierdzenie cosinusów, rozpoznawanie rodzaju trójkąta, jedynka trygonometryczna, pole trójkąta i twierdzenie sinusów.

```derivation
title: 'Przykład 1: Z trzech boków – kąt, pole i promień okręgu opisanego'
intro: 'W trójkącie $\triangle ABC$ dane są wyłącznie długości boków: $\lvert BC \rvert = 13\text{ cm}$, $\lvert AC \rvert = 8\text{ cm}$ oraz $\lvert AB \rvert = 7\text{ cm}$. Wyznaczymy miarę największego kąta tego trójkąta, pole trójkąta $\triangle ABC$ oraz promień $R$ okręgu opisanego na trójkącie $\triangle ABC$.'
idea: 'Najpierw kąt: największy kąt leży naprzeciw najdłuższego boku, a przy trzech znanych bokach daje go twierdzenie cosinusów. Gdy znamy kąt, pole liczymy ze wzoru $P = \frac{1}{2}ab\sin\alpha$ (dwa boki i kąt między nimi), a promień – z twierdzenia sinusów (bok i kąt leżący naprzeciw).'
parts:
  - label: 'Największy kąt $\alpha = \angle BAC$'
    task: '\lvert BC \rvert^2 = \lvert AC \rvert^2 + \lvert AB \rvert^2 - 2 \cdot \lvert AC \rvert \cdot \lvert AB \rvert \cdot \cos\alpha'
    steps:
      - text: 'Najdłuższy bok to $BC = 13\text{ cm}$, więc największy kąt to leżący naprzeciw niego $\alpha = \angle BAC$:'
        eq: '13^2 = 8^2 + 7^2 - 2 \cdot 8 \cdot 7 \cdot \cos\alpha'
        op: 'Liczymy: $13^2 = 169$, $64 + 49 = 113$, $2 \cdot 8 \cdot 7 = 112$'
        why: 'Już tu widać, że $8^2 + 7^2 = 113 < 169 = 13^2$. „Poprawka” $-112\cos\alpha$ musi więc być dodatnia, czyli $\cos\alpha < 0$ – kąt jest rozwarty.'
      - eq: '169 = 113 - 112\cos\alpha'
        op: 'Dodajemy $112\cos\alpha$ do obu stron'
        why: 'Przenosimy wyraz z niewiadomą tam, gdzie będzie miał znak plus; to samo dodane do obu stron zachowuje równość.'
      - eq: '169 + 112\cos\alpha = 113'
        op: 'Odejmujemy $169$ od obu stron'
      - eq: '112\cos\alpha = 113 - 169 = -56'
        op: 'Dzielimy obie strony przez $112$'
      - eq: '\cos\alpha = -\frac{56}{112} = -\frac{1}{2}'
        op: 'Szukamy kąta z przedziału $(0^\circ;\, 180^\circ)$ o tym cosinusie'
        why: 'Na tym przedziale cosinus maleje, więc każdą wartość przyjmuje raz. $\cos 60^\circ = \frac{1}{2}$, a kąt $180^\circ - 60^\circ$ to odbicie ramienia względem osi $OY$ – ma przeciwny cosinus.'
    final: '\alpha = 180^\circ - 60^\circ = 120^\circ'
  - label: 'Pole trójkąta'
    task: 'P = \frac{1}{2} \cdot \lvert AC \rvert \cdot \lvert AB \rvert \cdot \sin\alpha'
    steps:
      - eq: 'P = \frac{1}{2} \cdot 8 \cdot 7 \cdot \frac{\sqrt{3}}{2}'
        op: 'Skracamy: $\frac{8}{2 \cdot 2} = 2$, a $2 \cdot 7 = 14$'
        why: 'Podstawiliśmy $\sin 120^\circ = \sin 60^\circ = \frac{\sqrt{3}}{2}$: punkty kątów $120^\circ$ i $60^\circ$ na okręgu leżą na tej samej wysokości. Wzór to „połowa podstawy razy wysokość”, bo $\lvert AB \rvert \sin\alpha$ jest wysokością opuszczoną na prostą $AC$.'
    final: 'P = 14\sqrt{3}\text{ cm}^2'
  - label: 'Promień $R$'
    task: '\frac{\lvert BC \rvert}{\sin\alpha} = 2R'
    steps:
      - eq: '2R = \frac{13}{\frac{\sqrt{3}}{2}}'
        op: 'Mnożymy przez odwrotność $\frac{2}{\sqrt{3}}$'
        why: 'Bok $BC = 13$ i kąt $\alpha = 120^\circ$ leżą naprzeciw siebie – to para do twierdzenia sinusów. Dzielenie przez ułamek to mnożenie przez jego odwrotność.'
      - eq: '2R = \frac{26}{\sqrt{3}}'
        op: 'Dzielimy obie strony przez $2$'
      - eq: 'R = \frac{13}{\sqrt{3}}'
        op: 'Mnożymy licznik i mianownik przez $\sqrt{3}$'
        why: 'To mnożenie przez $1$, a $\sqrt{3} \cdot \sqrt{3} = 3$ usuwa pierwiastek z mianownika.'
    final: 'R = \frac{13\sqrt{3}}{3}\text{ cm}'
result: 'Kontrola ze wzoru $R = \frac{abc}{4P}$: $\frac{13 \cdot 8 \cdot 7}{4 \cdot 14\sqrt{3}} = \frac{728}{56\sqrt{3}} = \frac{13}{\sqrt{3}}$ – ten sam promień.'
```

## Kąty nieelementarne, praca z kalkulatorem i pułapka sinusa

W zadaniach szkolnych często trafiamy na kąty tablicowe ($30^\circ, 45^\circ, 60^\circ, 120^\circ, 135^\circ, 150^\circ$). W geodezji i budownictwie dominują jednak **kąty nieelementarne** – czyli kąty, których funkcji trygonometrycznych nie da się zapisać prostym ułamkiem z pierwiastkiem. Na przykład **wiązar dachowy** (konstrukcja nośna dachu z połączonych belek) może mieć kąt $40^\circ$, a rampa nachylenie $\operatorname{tg}\beta = 2{,}45$.

W takich obliczeniach używamy **kalkulatora naukowego** oraz **funkcji odwrotnych do trygonometrycznych**: $\sin^{-1}$ (arcus sinus), $\cos^{-1}$ (arcus cosinus) oraz $\operatorname{tg}^{-1}$ (arcus tangens). Zwykłe funkcje zamieniają znany kąt na liczbę, natomiast funkcje odwrotne działają w drugą stronę – z podanej wartości odzyskują miarę kąta. Uwaga: zapis $\sin^{-1}(x)$ na klawiszu oznacza funkcję odwrotną, a **nie** ułamek $\frac{1}{\sin x}$!

Zanim naciśniesz klawisz na kalkulatorze, poznaj trzy zasady, które chronią przed kosztownymi błędami rachunkowymi.

```callout
kind: uwaga
title: Trzy pułapki pracy z kalkulatorem naukowym w geometrii
text: |
  1. **Tryb stopni (`DEG`) a tryb radianów (`RAD`):** przed pierwszym obliczeniem sprawdź wskaźnik na wyświetlaczu. **Radian** to inna jednostka miary kąta niż stopień, w której kąt półpełny $180^\circ$ odpowiada liczbie $\pi \approx 3{,}14$. Gdy pracujesz w stopniach, kalkulator musi być ustawiony na `DEG` – wartość $\sin 30$ w trybie `RAD` wynosi około $-0{,}988$ zamiast $0{,}5$!
  2. **Niejednoznaczność funkcji $\sin^{-1}$ dla kątów trójkąta:** dwa różne kąty z przedziału $(0^\circ, 180^\circ)$ – ostry $\alpha$ oraz rozwarty $180^\circ - \alpha$ – mają **taki sam sinus**. Kalkulator dla $\sin^{-1}(0{,}9883)$ pokaże wyłącznie kąt ostry $81{,}2^\circ$, nawet gdy szukany kąt wynosi $180^\circ - 81{,}2^\circ = 98{,}8^\circ$. Funkcja $\cos^{-1}$ daje natomiast **jedyną** poprawną odpowiedź, bo cosinus kąta ostrego jest dodatni, a rozwartego – ujemny.
  3. **Zasada niezaokrąglania w środku obliczeń:** w krokach pośrednich zachowuj pełną pamięć kalkulatora albo co najmniej cztery cyfry po przecinku. Zaokrąglenie wykonuj dopiero w odpowiedzi końcowej.
```

Przekonaj się na konkretnym przykładzie konstrukcyjnym, jak zdradliwa potrafi być pułapka klawisza $\sin^{-1}$ oraz w jaki sposób twierdzenie cosinusów rozwiązuje ten problem raz na zawsze.

```derivation
title: 'Przykład 2: Belka, pole i kąt rozwarty z kalkulatorem'
intro: 'Trójkątny wiązar dachowy $\triangle DEF$ ma dwa boki o długościach $\lvert DE \rvert = 6\text{ m}$ oraz $\lvert DF \rvert = 9\text{ m}$, a kąt między tymi bokami wynosi $\angle EDF = 40^\circ$. Obliczymy długość trzeciej belki $\lvert EF \rvert$ (z dokładnością do $0{,}01\text{ m}$), pole trójkąta $\triangle DEF$ (z dokładnością do $0{,}01\text{ m}^2$) oraz miarę największego kąta $\angle DEF$ (z dokładnością do $0{,}1^\circ$).'
idea: 'Znamy dwa boki i kąt między nimi: trzeci bok daje twierdzenie cosinusów, a pole – wzór $P = \frac{1}{2}ab\sin\gamma$. Największy kąt leży naprzeciw najdłuższego boku $DF = 9\text{ m}$; jego też szukamy przez cosinus, bo znak cosinusa od razu mówi, czy kąt jest rozwarty. Kalkulator ustawiamy w tryb `DEG`, a wyniki pośrednie zapisujemy z sześcioma cyframi po przecinku, żeby zaokrąglenia się nie kumulowały.'
parts:
  - label: 'Długość belki $EF$'
    task: '\lvert EF \rvert^2 = \lvert DE \rvert^2 + \lvert DF \rvert^2 - 2 \cdot \lvert DE \rvert \cdot \lvert DF \rvert \cdot \cos 40^\circ'
    steps:
      - eq: '\lvert EF \rvert^2 \approx 36 + 81 - 108 \cdot 0{,}766044'
        op: 'Mnożymy i odejmujemy: $108 \cdot 0{,}766044 \approx 82{,}7328$'
        why: 'Podstawiliśmy $\lvert DE \rvert = 6$, $\lvert DF \rvert = 9$ i $\cos 40^\circ \approx 0{,}766044$ z kalkulatora; $2 \cdot 6 \cdot 9 = 108$.'
      - eq: '\lvert EF \rvert^2 \approx 34{,}2672'
        op: 'Pierwiastkujemy'
        why: 'Długość jest dodatnia, więc bierzemy dodatni pierwiastek. Wartość $34{,}2672$ zachowujemy – przyda się przy kącie.'
      - eq: '\lvert EF \rvert \approx \sqrt{34{,}2672} \approx 5{,}8538\text{ m}'
        op: 'Zaokrąglamy do $0{,}01\text{ m}$'
    final: '\lvert EF \rvert \approx 5{,}85\text{ m}'
  - label: 'Pole trójkąta'
    task: 'P_{\triangle DEF} = \frac{1}{2} \cdot \lvert DE \rvert \cdot \lvert DF \rvert \cdot \sin 40^\circ'
    steps:
      - eq: 'P_{\triangle DEF} = \frac{1}{2} \cdot 6 \cdot 9 \cdot \sin 40^\circ'
        op: 'Podstawiamy $\sin 40^\circ \approx 0{,}642788$; $\frac{1}{2} \cdot 6 \cdot 9 = 27$'
        why: 'Bierzemy dokładne dane z treści (boki $6\text{ m}$ i $9\text{ m}$ oraz kąt między nimi), a nie przybliżone $EF$ – wtedy błąd zaokrąglenia się nie przenosi.'
      - eq: 'P_{\triangle DEF} \approx 27 \cdot 0{,}642788'
        op: 'Mnożymy i zaokrąglamy do $0{,}01\text{ m}^2$'
    final: 'P_{\triangle DEF} \approx 17{,}36\text{ m}^2'
  - label: 'Największy kąt $\angle DEF$'
    task: '\cos(\angle DEF) = \frac{\lvert DE \rvert^2 + \lvert EF \rvert^2 - \lvert DF \rvert^2}{2 \cdot \lvert DE \rvert \cdot \lvert EF \rvert}'
    idea: 'Kusi twierdzenie sinusów, ale daje ono tylko $\sin(\angle DEF) \approx 0{,}9883$, a klawisz $\sin^{-1}$ zwraca zawsze kąt ostry: $81{,}2^\circ$. Tymczasem $6^2 + 5{,}8538^2 \approx 70{,}27 < 81 = 9^2$, więc kąt jest rozwarty. Twierdzenie cosinusów rozwiązane względem cosinusa rozstrzyga to samo przez znak.'
    steps:
      - eq: '\cos(\angle DEF) \approx \frac{36 + 34{,}2672 - 81}{2 \cdot 6 \cdot 5{,}8538}'
        op: 'Liczymy licznik i mianownik'
        why: 'Wzór to twierdzenie cosinusów $\lvert DF \rvert^2 = \lvert DE \rvert^2 + \lvert EF \rvert^2 - 2 \lvert DE \rvert \lvert EF \rvert \cos(\angle DEF)$ przekształcone tak, żeby cosinus stał sam. Podstawiamy niezaokrąglone $\lvert EF \rvert^2 \approx 34{,}2672$ i $\lvert EF \rvert \approx 5{,}8538$.'
      - eq: '\cos(\angle DEF) \approx \frac{-10{,}7328}{70{,}2456} \approx -0{,}1528'
        op: 'Obliczamy $\cos^{-1}(-0{,}1528)$ w trybie `DEG`'
        why: 'Ujemny cosinus oznacza kąt rozwarty. Funkcja $\cos^{-1}$ zwraca kąt z przedziału $(0^\circ;\, 180^\circ)$, a tam każdy cosinus ma dokładnie jeden kąt – pomyłki nie ma.'
    final: '\angle DEF \approx 98{,}8^\circ'
result: 'Metoda z $\sin^{-1}$ dałaby $81{,}2^\circ$ – kąt ostry o tym samym sinusie. Prawdziwy kąt to $180^\circ - 81{,}2^\circ = 98{,}8^\circ$, a twierdzenie cosinusów wskazało go bez zgadywania.'
```

## Trygonometria w bryłach: jak wyciąć właściwy przekrój trójkątny?

Przejdźmy teraz do trzeciego filaru zastosowań trygonometrii: **stereometrii**, czyli geometrii brył w przestrzeni trójwymiarowej (takich jak graniastosłupy i ostrosłupy). Wielu uczniów obawia się zadań z bryłami, bo na rysunku przestrzennym krawędzie nakładają się na siebie.

Kluczowa strategia jest jednak prosta: **każde zadanie z bryłą sprowadzamy do jednego lub dwóch płaskich przekrojów trójkątnych** – czyli płaskich trójkątów wyciętych z wnętrza bryły, jej ścian bocznych albo podstawy.

```recap
title: Przypomnienie ze stereometrii – kąty i objętości brył
prompt: Zanim przejdziesz do przykładu przestrzennego, upewnij się, że bezbłędnie wskazujesz kąty w bryłach oraz wzory na objętość.
tabs:
  - label: Kąty w graniastosłupach i ostrosłupach
    text: 'Kąt między odcinkiem (np. krawędzią boczną lub przekątną ściany) a płaszczyzną podstawy to kąt między tym odcinkiem a jego **rzutem prostokątnym** (cieniem rzuconym prostopadle z góry na podstawę). Kąt nachylenia ściany bocznej ostrosłupa prawidłowego do podstawy tworzą wysokość tej ściany oraz odcinek od spodka wysokości bryły do środka krawędzi podstawy.'
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/katy-w-graniastoslupach-i-ostroslupach
    linkLabel: Wróć do kątów w bryłach
  - label: Objętość graniastosłupa i ostrosłupa
    text: 'Objętość graniastosłupa wyraża się wzorem $V = P_p \cdot H$, natomiast objętość ostrosłupa wyraża się wzorem $V = \frac{1}{3} P_p \cdot H$, gdzie $P_p$ oznacza pole podstawy, a $H$ oznacza wysokość bryły prostopadłą do płaszczyzny podstawy.'
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/pola-i-objetosci-graniastoslupow-i-ostroslupow
    linkLabel: Wróć do pól i objętości brył
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'W zadaniach rozszerzonych podstawa bryły często nie jest prostym kwadratem ani trójkątem równobocznym, lecz trójkątem dowolnym. Najpierw wyznaczamy brakujące boki i pole $P_p$ w płaskiej podstawie (z twierdzenia cosinusów i wzoru z sinusem), a potem przechodzimy do trójkąta prostokątnego w przestrzeni, aby obliczyć wysokość $H$ bryły.'
```

Zobacz, jak w jednym zadaniu planimetria rozwartokątnej podstawy łączy się płynnie z przekrojem pionowym graniastosłupa prostego.

```derivation
title: 'Przykład 3: Objętość graniastosłupa o trójkątnej podstawie'
intro: 'Podstawą graniastosłupa prostego $ABCA''B''C''$ jest trójkąt $\triangle ABC$, w którym $\lvert AB \rvert = 6\text{ cm}$, $\lvert AC \rvert = 10\text{ cm}$ oraz $\angle BAC = 120^\circ$. Przekątna $BC''$ ściany bocznej zbudowanej na najdłuższym boku podstawy jest nachylona do płaszczyzny podstawy pod kątem $60^\circ$. Obliczymy objętość tego graniastosłupa.'
idea: 'Objętość graniastosłupa to pole podstawy razy wysokość: $V = P_p \cdot H$. Pole podstawy daje wzór $\frac{1}{2}ab\sin\alpha$. Wysokość ukryta jest w ścianie bocznej na boku $BC$: przekątna $BC''$, krawędź $CC''$ i bok $BC$ tworzą trójkąt prostokątny z kątem $60^\circ$ – najpierw potrzebna jest więc długość $BC$ (twierdzenie cosinusów).'
parts:
  - label: 'Pole podstawy'
    task: 'P_p = \frac{1}{2} \cdot \lvert AB \rvert \cdot \lvert AC \rvert \cdot \sin 120^\circ'
    steps:
      - eq: 'P_p = \frac{1}{2} \cdot 6 \cdot 10 \cdot \frac{\sqrt{3}}{2}'
        op: 'Mnożymy: $\frac{6 \cdot 10}{2 \cdot 2} = 15$'
        why: 'Podstawiliśmy $\sin 120^\circ = \sin(180^\circ - 120^\circ) = \sin 60^\circ = \frac{\sqrt{3}}{2}$ – kąty dopełniające się do $180^\circ$ mają ten sam sinus.'
    final: 'P_p = 15\sqrt{3}\text{ cm}^2'
  - label: 'Krawędź podstawy $BC$'
    task: '\lvert BC \rvert^2 = \lvert AB \rvert^2 + \lvert AC \rvert^2 - 2 \cdot \lvert AB \rvert \cdot \lvert AC \rvert \cdot \cos 120^\circ'
    steps:
      - text: 'Kąt $120^\circ$ jest rozwarty, więc pozostałe dwa kąty są ostre, a najdłuższy bok to $BC$ – naprzeciw kąta rozwartego. Na nim stoi ściana z przekątną nachyloną pod kątem $60^\circ$.'
        eq: '\lvert BC \rvert^2 = 6^2 + 10^2 - 2 \cdot 6 \cdot 10 \cdot \left(-\frac{1}{2}\right)'
        op: 'Liczymy: $36 + 100 + 60$'
        why: 'Podstawiliśmy $\cos 120^\circ = -\frac{1}{2}$. Minus razy minus daje plus: $-2 \cdot 6 \cdot 10 \cdot \left(-\frac{1}{2}\right) = +60$.'
      - eq: '\lvert BC \rvert^2 = 196'
        op: 'Pierwiastkujemy'
        why: 'Długość jest dodatnia, a $14 \cdot 14 = 196$.'
    final: '\lvert BC \rvert = 14\text{ cm}'
  - label: 'Wysokość $H$'
    task: '\operatorname{tg} 60^\circ = \frac{H}{\lvert BC \rvert}'
    steps:
      - text: 'W graniastosłupie prostym krawędź $CC''$ jest prostopadła do podstawy, więc rzutem przekątnej $BC''$ na podstawę jest bok $BC$, a kąt nachylenia to $\angle C''BC = 60^\circ$ w trójkącie prostokątnym $\triangle BCC''$:'
        eq: '\sqrt{3} = \frac{H}{14}'
        op: 'Mnożymy obie strony przez $14$'
        why: 'Tangens to stosunek przyprostokątnej naprzeciw kąta ($H = \lvert CC'' \rvert$) do przyprostokątnej przy kącie ($\lvert BC \rvert$), a $\operatorname{tg} 60^\circ = \sqrt{3}$. Mnożenie obu stron przez $14$ zostawia samo $H$.'
    final: 'H = 14\sqrt{3}\text{ cm}'
  - label: 'Objętość'
    task: 'V = P_p \cdot H'
    steps:
      - eq: 'V = 15\sqrt{3} \cdot 14\sqrt{3}'
        op: 'Grupujemy: $\sqrt{3} \cdot \sqrt{3} = 3$, a $15 \cdot 14 = 210$'
        why: 'Kolejność mnożenia nie ma znaczenia, więc mnożymy osobno liczby i osobno pierwiastki. Pierwiastek z $3$ pomnożony przez siebie daje $3$.'
      - eq: 'V = 210 \cdot 3'
    final: 'V = 630\text{ cm}^3'
result: 'Mimo dwóch pierwiastków $\sqrt{3}$ po drodze objętość wyszła liczbą całkowitą – pierwiastki się spotkały i dały $3$.'
```

```match
title: Dobierz właściwe narzędzie trygonometryczne do sytuacji geometrycznej
pairs:
  - left: 'Znasz długości przekątnych $d_1, d_2$ dowolnego czworokąta wypukłego i kąt $\varphi$ między nimi'
    right: 'Pole z przekątnych: $P = \frac{1}{2} d_1 d_2 \sin\varphi$'
  - left: 'Znasz trzy boki trójkąta i chcesz bezpiecznie wyznaczyć jego największy kąt (bez pułapki kąta rozwartego)'
    right: 'Twierdzenie cosinusów oraz funkcja $\cos^{-1}$ na kalkulatorze'
  - left: 'Znasz długość boku trójkąta i miarę kąta naprzeciw tego boku, a szukasz promienia okręgu opisanego'
    right: 'Twierdzenie sinusów: $2R = \frac{a}{\sin\alpha}$'
  - left: 'Znasz krawędź podstawy graniastosłupa prostego oraz kąt nachylenia przekątnej ściany bocznej do podstawy'
    right: 'Tangens kąta w trójkącie prostokątnym ściany bocznej: $\operatorname{tg}\alpha = \frac{H}{a}$'
```

## Zadania do samodzielnego rozwiązania

```reveal
title: 'Zadanie 1: Przekątne równoległoboku z pola i boków'
prompt: 'W równoległoboku $ABCD$ boki mają długości $\lvert AB \rvert = 8\text{ cm}$ oraz $\lvert AD \rvert = 5\text{ cm}$, a pole równoległoboku wynosi $20\sqrt{3}\text{ cm}^2$. Wiedząc, że kąt $\angle DAB$ jest ostry, oblicz długości obu przekątnych $\lvert BD \rvert$ oraz $\lvert AC \rvert$.'
hint: 'Wyznacz najpierw sinus kąta ostrego $\alpha = \angle DAB$ ze wzoru $P = ab\sin\alpha$. Następnie pamiętaj, że sąsiednie kąty równoległoboku sumują się do $180^\circ$, i zastosuj twierdzenie cosinusów kolejno w trójkątach $\triangle ABD$ oraz $\triangle ABC$.'
idea: 'Pole równoległoboku to $ab\sin\alpha$ – podstawa razy wysokość $b\sin\alpha$ – więc z pola wyznaczymy kąt. Każda przekątna odcina trójkąt, w którym znamy dwa boki i kąt między nimi, a wtedy twierdzenie cosinusów daje przekątną. Sąsiednie kąty równoległoboku sumują się do $180^\circ$.'
parts:
  - label: 'Kąty równoległoboku'
    task: 'P = \lvert AB \rvert \cdot \lvert AD \rvert \cdot \sin\alpha'
    steps:
      - eq: '20\sqrt{3} = 8 \cdot 5 \cdot \sin\alpha = 40\sin\alpha'
        op: 'Dzielimy obie strony przez $40$'
        why: 'Dzielenie obu stron przez $40$ zostawia samo $\sin\alpha$: $\frac{20\sqrt{3}}{40} = \frac{\sqrt{3}}{2}$.'
      - eq: '\sin\alpha = \frac{\sqrt{3}}{2}'
        op: 'Odczytujemy kąt ostry $\alpha$ i sąsiedni kąt $\beta = \angle ABC$'
        why: 'Sinus $\frac{\sqrt{3}}{2}$ mają $60^\circ$ i $120^\circ$; z założenia $\alpha$ jest ostry, więc $\alpha = 60^\circ$. Sąsiednie kąty równoległoboku to kąty jednostronne przy bokach równoległych – sumują się do $180^\circ$, więc $\beta = 180^\circ - 60^\circ$.'
    final: '\alpha = 60^\circ, \qquad \beta = 120^\circ'
  - label: 'Krótsza przekątna $BD$'
    task: '\lvert BD \rvert^2 = \lvert AB \rvert^2 + \lvert AD \rvert^2 - 2 \cdot \lvert AB \rvert \cdot \lvert AD \rvert \cdot \cos\alpha'
    steps:
      - eq: '\lvert BD \rvert^2 = 8^2 + 5^2 - 2 \cdot 8 \cdot 5 \cdot \frac{1}{2}'
        op: 'Liczymy: $64 + 25 - 40$'
        why: 'W trójkącie $\triangle ABD$ boki $AB$ i $AD$ obejmują kąt $\alpha = 60^\circ$, a $\cos 60^\circ = \frac{1}{2}$.'
      - eq: '\lvert BD \rvert^2 = 49'
        op: 'Pierwiastkujemy'
        why: 'Długość jest dodatnia, a $7 \cdot 7 = 49$.'
    final: '\lvert BD \rvert = 7\text{ cm}'
  - label: 'Dłuższa przekątna $AC$'
    task: '\lvert AC \rvert^2 = \lvert AB \rvert^2 + \lvert BC \rvert^2 - 2 \cdot \lvert AB \rvert \cdot \lvert BC \rvert \cdot \cos\beta'
    steps:
      - eq: '\lvert AC \rvert^2 = 8^2 + 5^2 - 2 \cdot 8 \cdot 5 \cdot \left(-\frac{1}{2}\right)'
        op: 'Liczymy: $64 + 25 + 40$'
        why: 'Przeciwległe boki równoległoboku są równe, więc $\lvert BC \rvert = \lvert AD \rvert = 5$, a między $AB$ i $BC$ leży kąt $\beta = 120^\circ$ o cosinusie $-\frac{1}{2}$. Minus razy minus daje plus.'
      - eq: '\lvert AC \rvert^2 = 129'
        op: 'Pierwiastkujemy'
        why: '$129 = 3 \cdot 43$ – nie ma w nim kwadratu większego od $1$, więc pierwiastka nie da się uprościć.'
    final: '\lvert AC \rvert = \sqrt{129}\text{ cm}'
result: 'Kontrola z tożsamości równoległoboku $\lvert AC \rvert^2 + \lvert BD \rvert^2 = 2(\lvert AB \rvert^2 + \lvert AD \rvert^2)$: $129 + 49 = 178$ oraz $2(64 + 25) = 178$.'
```

```reveal
title: 'Zadanie 2: Ostrosłup prawidłowy – objętość i nachylenie ściany'
prompt: 'Podstawą ostrosłupa prawidłowego czworokątnego jest kwadrat o boku $a = 6\text{ cm}$. Krawędź boczna tego ostrosłupa jest nachylona do płaszczyzny podstawy pod kątem $\alpha = 60^\circ$. Oblicz dokładną objętość ostrosłupa oraz (korzystając z kalkulatora, z dokładnością do $0{,}1^\circ$) miarę kąta $\beta$ nachylenia ściany bocznej do płaszczyzny podstawy.'
hint: 'Spodek wysokości $S$ ostrosłupa prawidłowego czworokątnego leży w punkcie przecięcia przekątnych kwadratu. Krawędź boczna tworzy kąt $60^\circ$ z połową przekątnej podstawy ($\frac{a\sqrt{2}}{2}$), natomiast ściana boczna tworzy kąt $\beta$ z połową boku podstawy ($\frac{a}{2}$).'
idea: 'Spodek wysokości ostrosłupa prawidłowego leży w środku kwadratu. Kąt nachylenia odcinka do płaszczyzny to kąt między odcinkiem a jego rzutem na tę płaszczyznę. Dla krawędzi bocznej rzutem jest połowa przekątnej kwadratu, dla ściany bocznej – odcinek od środka kwadratu do środka krawędzi podstawy. W obu trójkątach prostokątnych wysokość $H$ leży naprzeciw kąta, więc pracujemy tangensem.'
parts:
  - label: 'Połowa przekątnej podstawy'
    task: 'd = a\sqrt{2}'
    steps:
      - eq: 'd = 6\sqrt{2}\text{ cm}'
        op: 'Dzielimy przez $2$'
        why: 'Przekątna kwadratu o boku $a$ to przeciwprostokątna trójkąta o przyprostokątnych $a$ i $a$: $\sqrt{a^2 + a^2} = a\sqrt{2}$. Spodek wysokości leży w połowie przekątnej.'
    final: '\frac{d}{2} = 3\sqrt{2}\text{ cm}'
  - label: 'Wysokość $H$'
    task: '\operatorname{tg} 60^\circ = \frac{H}{\frac{d}{2}}'
    steps:
      - text: 'Wysokość $H$, połowa przekątnej i krawędź boczna tworzą trójkąt prostokątny. Połowa przekątnej jest rzutem krawędzi bocznej na podstawę, więc kąt $60^\circ$ leży między nimi:'
        eq: '\sqrt{3} = \frac{H}{3\sqrt{2}}'
        op: 'Mnożymy obie strony przez $3\sqrt{2}$'
        why: 'Tangens to przyprostokątna naprzeciw kąta ($H$) przez przyprostokątną przy kącie ($\frac{d}{2}$), a $\operatorname{tg} 60^\circ = \sqrt{3}$. Po pomnożeniu $\sqrt{3} \cdot \sqrt{2} = \sqrt{6}$, bo pierwiastek z iloczynu to iloczyn pierwiastków.'
    final: 'H = 3\sqrt{6}\text{ cm}'
  - label: 'Objętość'
    task: 'V = \frac{1}{3} P_p \cdot H'
    steps:
      - eq: 'V = \frac{1}{3} \cdot 36 \cdot 3\sqrt{6}'
        op: 'Skracamy $\frac{1}{3}$ z $3$'
        why: 'Podstawiliśmy $P_p = 6^2 = 36\text{ cm}^2$. Ostrosłup ma objętość trzy razy mniejszą niż graniastosłup o tej samej podstawie i wysokości – stąd czynnik $\frac{1}{3}$.'
    final: 'V = 36\sqrt{6}\text{ cm}^3 \approx 88{,}18\text{ cm}^3'
  - label: 'Kąt $\beta$ nachylenia ściany bocznej'
    task: '\operatorname{tg}\beta = \frac{H}{\frac{a}{2}}'
    steps:
      - text: 'Odcinek od środka kwadratu do środka krawędzi podstawy ma długość $\frac{a}{2} = 3\text{ cm}$. On i wysokość ściany bocznej poprowadzona do tego samego punktu są prostopadłe do krawędzi podstawy, więc kąt między nimi to kąt nachylenia ściany $\beta$:'
        eq: '\operatorname{tg}\beta = \frac{3\sqrt{6}}{3}'
        op: 'Skracamy przez $3$'
      - eq: '\operatorname{tg}\beta = \sqrt{6} \approx 2{,}4495'
        op: 'Obliczamy $\operatorname{tg}^{-1}(\sqrt{6})$ w trybie `DEG`'
        why: '$\beta$ jest kątem ostrym trójkąta prostokątnego, a dla kątów ostrych tangens rośnie – każdej wartości odpowiada dokładnie jeden kąt.'
    final: '\beta \approx 67{,}8^\circ'
result: 'Ściana boczna jest nachylona bardziej stromo niż krawędź boczna ($67{,}8^\circ > 60^\circ$): przy tej samej wysokości $H$ połowa boku ($3\text{ cm}$) jest krótsza niż połowa przekątnej ($3\sqrt{2}\text{ cm}$).'
```

```reveal
title: 'Zadanie 3: Największy kąt i pole z trzech boków (z kalkulatorem)'
prompt: 'W trójkącie $\triangle ABC$ długości boków wynoszą $\lvert AB \rvert = 11\text{ cm}$, $\lvert AC \rvert = 7\text{ cm}$ oraz $\lvert BC \rvert = 6\text{ cm}$. Oblicz z dokładnością do $0{,}1^\circ$ miarę największego kąta tego trójkąta oraz wyznacz dokładne i przybliżone (do $0{,}1\text{ cm}^2$) pole trójkąta $\triangle ABC$.'
hint: 'Największy kąt $\gamma = \angle ACB$ leży naprzeciw najdłuższego boku $AB$. Wyznacz jego dokładny cosinus z twierdzenia cosinusów, odczytaj miarę kąta na kalkulatorze przez $\cos^{-1}$, a następnie oblicz dokładny sinus kąta $\gamma$ z jedynki trygonometrycznej.'
idea: 'Największy kąt $\gamma = \angle ACB$ leży naprzeciw najdłuższego boku $AB = 11\text{ cm}$ i daje go twierdzenie cosinusów. Do pola potrzebny jest $\sin\gamma$ – liczymy go dokładnie z jedynki trygonometrycznej, a nie z zaokrąglonego kąta, żeby nie przenosić błędu.'
parts:
  - label: 'Największy kąt $\gamma$'
    task: '\lvert AB \rvert^2 = \lvert AC \rvert^2 + \lvert BC \rvert^2 - 2 \cdot \lvert AC \rvert \cdot \lvert BC \rvert \cdot \cos\gamma'
    steps:
      - eq: '11^2 = 7^2 + 6^2 - 2 \cdot 7 \cdot 6 \cdot \cos\gamma'
        op: 'Liczymy: $121 = 49 + 36 - 84\cos\gamma$'
      - eq: '121 = 85 - 84\cos\gamma'
        op: 'Dodajemy $84\cos\gamma$ i odejmujemy $121$ po obu stronach'
        why: 'Wyraz z niewiadomą przenosimy na lewo, gdzie ma znak plus, a liczbę na prawo. Dodawanie i odejmowanie tego samego po obu stronach zachowuje równość.'
      - eq: '84\cos\gamma = 85 - 121 = -36'
        op: 'Dzielimy obie strony przez $84$ i skracamy przez $12$'
      - eq: '\cos\gamma = -\frac{36}{84} = -\frac{3}{7}'
        op: 'Obliczamy $\cos^{-1}\!\left(-\frac{3}{7}\right)$ w trybie `DEG`'
        why: 'Ujemny cosinus oznacza kąt rozwarty. Funkcja $\cos^{-1}$ zwraca kąt z przedziału $(0^\circ;\, 180^\circ)$, a tam każdy cosinus ma dokładnie jeden kąt ($-\frac{3}{7} \approx -0{,}4286$).'
    final: '\gamma \approx 115{,}4^\circ'
  - label: 'Dokładny sinus kąta $\gamma$'
    task: '\sin^2\gamma + \cos^2\gamma = 1'
    steps:
      - eq: '\sin\gamma = \sqrt{1 - \left(-\frac{3}{7}\right)^2}'
        op: 'Liczymy: $\left(-\frac{3}{7}\right)^2 = \frac{9}{49}$'
        why: 'Z jedynki $\sin^2\gamma = 1 - \cos^2\gamma$; bierzemy dodatni pierwiastek, bo kąt trójkąta leży między $0^\circ$ a $180^\circ$, a tam sinus jest dodatni. Używamy dokładnego $-\frac{3}{7}$, nie zaokrąglonego kąta.'
      - eq: '\sin\gamma = \sqrt{1 - \frac{9}{49}} = \sqrt{\frac{40}{49}}'
        op: 'Pierwiastkujemy licznik i mianownik osobno'
        why: '$\sqrt{49} = 7$, a $\sqrt{40} = \sqrt{4 \cdot 10} = 2\sqrt{10}$ – pierwiastek z ilorazu i z iloczynu liczymy czynnik po czynniku.'
    final: '\sin\gamma = \frac{2\sqrt{10}}{7}'
  - label: 'Pole trójkąta'
    task: 'P = \frac{1}{2} \cdot \lvert AC \rvert \cdot \lvert BC \rvert \cdot \sin\gamma'
    steps:
      - eq: 'P_{\triangle ABC} = \frac{1}{2} \cdot 7 \cdot 6 \cdot \frac{2\sqrt{10}}{7}'
        op: 'Skracamy $7$ z $7$ oraz $2$ z $2$'
        why: 'Boki $AC$ i $BC$ obejmują kąt $\gamma$, więc pasują do wzoru „połowa iloczynu dwóch boków i sinusa kąta między nimi”.'
      - eq: 'P_{\triangle ABC} = 6\sqrt{10}\text{ cm}^2'
        op: 'Przybliżamy na kalkulatorze: $6\sqrt{10} \approx 18{,}9737$'
    final: 'P_{\triangle ABC} = 6\sqrt{10}\text{ cm}^2 \approx 19{,}0\text{ cm}^2'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Przekątne czworokąta wypukłego $ABCD$ mają długości $d_1 = 12\text{ cm}$ oraz $d_2 = 10\text{ cm}$, a kąt rozwarty między tymi przekątnymi wynosi $150^\circ$. Jakie jest pole tego czworokąta?'
    options:
      - text: '$60\text{ cm}^2$'
        feedback: 'Zapomniano o czynniku $\sin 150^\circ = \frac{1}{2}$. Pole byłoby równe $60\text{ cm}^2$ tylko wtedy, gdyby przekątne były prostopadłe.'
      - text: '$30\text{ cm}^2$'
        correct: true
      - text: '$30\sqrt{3}\text{ cm}^2$'
        feedback: 'Wartość $\frac{\sqrt{3}}{2}$ odpowiada sinusowi kąta $120^\circ$ (lub $60^\circ$), natomiast $\sin 150^\circ$ wynosi $\frac{1}{2}$.'
      - text: 'Nie można obliczyć pola bez znajomości miejsca przecięcia przekątnych.'
        feedback: 'Wzór $P = \frac{1}{2} d_1 d_2 \sin\varphi$ zależy wyłącznie od całkowitych długości przekątnych i kąta między nimi, niezależnie od proporcji podziału przekątnych.'
    explanation: |
      Stosujemy wzór na pole czworokąta wypukłego o danych przekątnych oraz własność redukcyjną dla kąta rozwartego:

      $$
      \sin 150^\circ = \sin(180^\circ - 30^\circ)
      $$

      $$
      \sin 150^\circ = \sin 30^\circ = \frac{1}{2}
      $$

      Podstawiamy długości przekątnych i obliczony sinus do wzoru na pole:

      $$
      P = \frac{1}{2} \cdot 12 \cdot 10 \cdot \frac{1}{2}
      $$

      $$
      P = 30\text{ cm}^2
      $$
  - question: 'Uczeń rozwiązywał trójkąt rozwartokątny i dla jego największego kąta $\gamma$ otrzymał z twierdzenia sinusów wartość $\sin\gamma \approx 0{,}8$. Kalkulator po użyciu funkcji $\sin^{-1}(0{,}8)$ wyświetlił $53{,}1^\circ$. Jaka jest rzeczywista miara kąta $\gamma$?'
    options:
      - text: 'Około $53{,}1^\circ$, ponieważ wynik kalkulatora jest zawsze ostateczny.'
        feedback: 'Kąt $53{,}1^\circ$ jest ostry, a treść zadania mówi wyraźnie o największym kącie trójkąta rozwartokątnego!'
      - text: 'Około $36{,}9^\circ$, ponieważ należy odjąć wynik od $90^\circ$.'
        feedback: 'Odejmowanie od $90^\circ$ zamienia sinus na cosinus, a nie zachowuje wartości sinusa. Ten sam sinus mają kąty $\alpha$ oraz $180^\circ - \alpha$.'
      - text: 'Około $143{,}1^\circ$, ponieważ do kąta ostrego dodajemy $90^\circ$.'
        feedback: 'Sprawdź tożsamość redukcyjną: $\sin(180^\circ - \alpha) = \sin\alpha$, natomiast $\sin(90^\circ + \alpha) = \cos\alpha$.'
      - text: 'Około $126{,}9^\circ$, ponieważ kąt rozwarty o tym samym sinusie wynosi $180^\circ - 53{,}1^\circ$.'
        correct: true
    explanation: |
      W przedziale $(0^\circ, 180^\circ)$ równanie $\sin\gamma = 0{,}8$ ma dwa rozwiązania: kąt ostry $\gamma_1 \approx 53{,}1^\circ$ oraz kąt rozwarty $\gamma_2 = 180^\circ - \gamma_1$. Skoro $\gamma$ jest największym kątem trójkąta rozwartokątnego, wybieramy rozwiązanie rozwarte:

      $$
      \gamma \approx 180^\circ - 53{,}1^\circ
      $$

      $$
      \gamma \approx 126{,}9^\circ
      $$
  - question: 'Podstawą graniastosłupa prawidłowego czworokątnego jest kwadrat o boku $4\text{ cm}$. Przekątna ściany bocznej tworzy z krawędzią podstawy kąt $60^\circ$. Jaka jest objętość tego graniastosłupa?'
    options:
      - text: '$64\sqrt{3}\text{ cm}^3$'
        correct: true
      - text: '$16\sqrt{3}\text{ cm}^3$'
        feedback: 'Liczba $16\text{ cm}^2$ to pole podstawy, a wysokość $H$ wynosi $4\sqrt{3}\text{ cm}$ – sprawdź iloczyn $16 \cdot 4\sqrt{3}$.'
      - text: '$\frac{64\sqrt{3}}{3}\text{ cm}^3$'
        feedback: 'Czynnik $\frac{1}{3}$ występuje we wzorze na objętość ostrosłupa, a w tym pytaniu bryłą jest graniastosłup ($V = P_p \cdot H$).'
      - text: '$32\sqrt{3}\text{ cm}^3$'
        feedback: 'Sprawdź tangens kąta $60^\circ$: w trójkącie prostokątnym ściany bocznej $\operatorname{tg} 60^\circ = \frac{H}{4}$, skąd $H = 4\sqrt{3}\text{ cm}$.'
    explanation: |
      Pole kwadratowej podstawy wynosi $P_p = 16\text{ cm}^2$ (ponieważ $4^2 = 16$). W prostokątnej ścianie bocznej krawędź podstawy ma długość $4\text{ cm}$, więc z tangensa kąta $60^\circ$ wyznaczamy wysokość $H$:

      $$
      \operatorname{tg} 60^\circ = \frac{H}{4}
      $$

      $$
      H = 4\sqrt{3}\text{ cm}
      $$

      Stąd objętość graniastosłupa wynosi:

      $$
      V = 16 \cdot 4\sqrt{3} = 64\sqrt{3}\text{ cm}^3
      $$
  - question: 'W trójkącie $\triangle ABC$ dwa boki mają długości $\lvert AB \rvert = 6\text{ cm}$ oraz $\lvert AC \rvert = 4\text{ cm}$, a kąt $\angle BAC$ spełnia warunek $\cos(\angle BAC) = -\frac{3}{5}$. Jakie jest pole tego trójkąta?'
    options:
      - text: '$7{,}2\text{ cm}^2$'
        feedback: 'Podstawiono wartość bezwzględną cosinusa ($\frac{3}{5}$) zamiast sinusa! We wzorze na pole trójkąta występuje $\sin(\angle BAC)$.'
      - text: '$19{,}2\text{ cm}^2$'
        feedback: 'Zapomniano o czynniku $\frac{1}{2}$ we wzorze na pole trójkąta $P = \frac{1}{2}ab\sin\alpha$.'
      - text: '$9{,}6\text{ cm}^2$'
        correct: true
      - text: '$-9{,}6\text{ cm}^2$'
        feedback: 'Pole figury oraz sinus dowolnego kąta wewnętrznego trójkąta są zawsze dodatnie, nawet gdy cosinus tego kąta jest ujemny.'
    explanation: |
      Ponieważ $\angle BAC \in (0^\circ, 180^\circ)$, wartość $\sin(\angle BAC)$ jest dodatnia. Obliczamy tę wartość z jedynki trygonometrycznej:

      $$
      \sin(\angle BAC) = \sqrt{1 - \left(-\frac{3}{5}\right)^2}
      $$

      $$
      \sin(\angle BAC) = \sqrt{\frac{16}{25}} = \frac{4}{5}
      $$

      Podstawiamy uzyskany sinus do wzoru na pole trójkąta:

      $$
      P = \frac{1}{2} \cdot 6 \cdot 4 \cdot \frac{4}{5}
      $$

      $$
      P = \frac{48}{5} = 9{,}6\text{ cm}^2
      $$
```

## Podsumowanie

- **Wzór na pole trójkąta z sinusem działa bez wyjątków:** wzór $P = \frac{1}{2}ab\sin\gamma$ obowiązuje dla kątów ostrych, prostych i rozwartych, ponieważ $\sin(180^\circ - \gamma) = \sin\gamma$. Bezpośrednio wynikają z niego wzory na pole równoległoboku ($P = ab\sin\alpha$), pole dowolnego czworokąta wypukłego o danych przekątnych ($P = \frac{1}{2} d_1 d_2 \sin\varphi$) oraz zależność $P = \frac{abc}{4R}$.
- **Łączenie twierdzeń z trygonometrią:** gdy znasz same boki lub dwa boki i kąt między nimi, najpierw wyznacz brakujący element z twierdzenia cosinusów albo sinusów. Dopiero potem oblicz pole lub promień okręgu opisanego.
- **Świadome korzystanie z kalkulatora:** pilnuj trybu stopni (`DEG`) i nie zaokrąglaj wyników pośrednich. Funkcja $\sin^{-1}$ nie rozpoznaje kątów rozwartych, więc największy kąt trójkąta najbezpieczniej wyznaczać z twierdzenia cosinusów i funkcji $\cos^{-1}$.
- **Strategia na objętości brył:** każde zadanie ze stereometrii rozbijaj na płaskie trójkąty. Najpierw wyznacz w podstawie potrzebne krawędzie i pole $P_p$. Następnie wytnij właściwy trójkąt prostokątny z wysokością bryły $H$, aby obliczyć objętość graniastosłupa ($V = P_p \cdot H$) lub ostrosłupa ($V = \frac{1}{3} P_p \cdot H$).
