---
title: 'Trygonometria w polach figur, długościach odcinków i objętościach brył'
requirements: ["IV.5", "IV.3"]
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

Wyobraź sobie, że projektujesz trójkątny żagiel przeciwsłoneczny nad tarasem. Znasz długości dwóch krawędzi mocujących: pierwszy bok ma długość $a = 10\text{ m}$, drugi bok ma długość $b = 12\text{ m}$, a kąt rozwarty między tymi krawędziami wynosi $\gamma = 150^\circ$. Chcesz kupić odpowiednią ilość tkaniny, więc musisz obliczyć pole trójkąta.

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

Klasyczny wzór ze szkoły podstawowej $P = \frac{1}{2} \cdot a \cdot h$ na pierwszy rzut oka utyka w martwym punkcie, ponieważ nie znasz długości wysokości $h$, a na dodatek w trójkącie rozwartokątnym wysokość opuszczona na bok o długości $a = 10\text{ m}$ spada poza ten bok, na jego przedłużenie. Jeśli jednak narysujesz tę wysokość $h$ opuszczoną z drugiego końca boku $b = 12\text{ m}$ na przedłużenie boku $a$, to na zewnątrz trójkąta powstanie trójkąt prostokątny o przeciwprostokątnej $b = 12\text{ m}$ i kącie ostrym równym kątowi przyległemu do $150^\circ$, czyli $180^\circ - 150^\circ = 30^\circ$. W tym trójkącie prostokątnym zachodzi równość $\sin 30^\circ = \frac{h}{12}$, więc wysokość $h$ wynosi $12 \cdot \frac{1}{2}$, czyli $6\text{ m}$. Pole żagla wynosi zatem $\frac{1}{2} \cdot 10 \cdot 6$, czyli $30\text{ m}^2$.

Zauważ, że dla kąta rozwartego zachodzi wzór redukcyjny $\sin(180^\circ - \gamma) = \sin\gamma$, więc wartość $\sin 30^\circ$ jest dokładnie równa wartości $\sin 150^\circ$. Oznacza to, że trygonometria znosi dawne ograniczenie kątów prostych: ten sam wzór $P = \frac{1}{2}ab\sin\gamma$ działa dla każdego trójkąta – ostrokątnego, prostokątnego i rozwartokątnego. W tej lekcji połączymy ten mechanizm z twierdzeniami sinusów i cosinusów, z kalkulatorem naukowym oraz z geometrią przestrzenną brył.

```recap
title: Zanim zaczniesz – przypomnij sobie trygonometrię z poziomu podstawowego
prompt: Wybierz kartę, aby odświeżyć zależności kątowe i wzory, które dziś rozwiniemy na poziomie rozszerzonym.
tabs:
  - label: Trygonometria kąta rozwartego
    text: 'Dla każdego kąta $\alpha \in (0^\circ, 180^\circ)$ sinus przyjmuje wartości dodatnie i spełnia tożsamość $\sin(180^\circ - \alpha) = \sin\alpha$. Cosinus kąta ostrego jest dodatni, cosinus kąta prostego wynosi $0$, a cosinus kąta rozwartego jest ujemny: $\cos(180^\circ - \alpha) = -\cos\alpha$.'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/trygonometria-kata-rozwartego
    linkLabel: Wróć do trygonometrii kąta rozwartego
  - label: Pole trójkąta i jedynka trygonometryczna
    text: 'Pole trójkąta o bokach $a$ i $b$ oraz kącie $\gamma$ między nimi wynosi $P = \frac{1}{2}ab\sin\gamma$. Zależność między sinusem a cosinusem tego samego kąta opisuje jedynka trygonometryczna $\sin^2\alpha + \cos^2\alpha = 1$.'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/trygonometria-w-obliczeniach-geometrycznych
    linkLabel: Wróć do trygonometrii w obliczeniach
  - label: Trygonometria w trójkącie prostokątnym
    text: 'W trójkącie prostokątnym z kątem ostrym $\alpha$: sinus to stosunek przyprostokątnej naprzeciw kąta $\alpha$ do przeciwprostokątnej, cosinus to stosunek przyprostokątnej przy kącie $\alpha$ do przeciwprostokątnej, a tangens to stosunek przyprostokątnej naprzeciw kąta $\alpha$ do przyprostokątnej przy kącie $\alpha$.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: Wróć do trygonometrii kąta ostrego
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'W planimetrii rozszerzonej rzadko dostajesz gotowy trójkąt prostokątny. Zazwyczaj najpierw wyznaczasz nieznany kąt lub bok z twierdzenia cosinusów albo twierdzenia sinusów, a dopiero potem obliczasz pole figury, promień okręgu opisanego lub wysokość w przekroju bryły.'
```

## Pola trójkątów i czworokątów z użyciem trygonometrii

Wzór $P = \frac{1}{2}ab\sin\gamma$ pozwala błyskawicznie wyprowadzić dwa potężne narzędzia poziomu rozszerzonego: wzór na pole **dowolnego czworokąta wypukłego** o znanych przekątnych oraz wzór wiążący pole trójkąta z **promieniem okręgu opisanego**.

Skąd bierze się wzór na pole dowolnego czworokąta wypukłego $ABCD$, w którym przekątne $AC$ i $BD$ mają długości $d_1$ oraz $d_2$ i przecinają się w punkcie $S$ pod kątem $\varphi$? Sprawdźmy mechanizm tego wzoru najpierw na konkretnych liczbach, a potem w postaci ogólnej. Załóżmy, że punkt $S$ dzieli pierwszą przekątną na odcinki $x = 3\text{ cm}$ i $y = 7\text{ cm}$ (więc długość całej przekątnej $d_1$ jako suma $x + y$ wynosi $10\text{ cm}$), a drugą przekątną na odcinki $u = 4\text{ cm}$ i $v = 2\text{ cm}$ (więc długość całej przekątnej $d_2$ jako suma $u + v$ wynosi $6\text{ cm}$), zaś kąt ostry między przekątnymi wynosi $\varphi = 30^\circ$.

W czworokącie **wypukłym** obie przekątne przecinają się w punkcie $S$ leżącym wewnątrz czworokąta i rozcinają czworokąt $ABCD$ na cztery trójkąty o wspólnym wierzchołku $S$. Dwa z tych trójkątów mają przy punkcie $S$ kąt $\varphi = 30^\circ$, a dwa pozostałe mają kąt przyległy $180^\circ - \varphi = 150^\circ$. Ponieważ $\sin(180^\circ - \varphi) = \sin\varphi$, w polu każdego z czterech trójkątów pojawia się dokładnie ten sam czynnik $\sin\varphi$. Zsumujmy pola czterech trójkątów:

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

Zanim policzymy, zobacz w obrazie trójkąt o bokach $7$, $8$ i $13$ z poniższego przykładu.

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
title: 'Przykład 1: Od samych długości boków do kąta, pola i promienia okręgu opisanego'
intro: 'W trójkącie $\triangle ABC$ dane są wyłącznie długości boków: $\lvert BC \rvert = 13\text{ cm}$, $\lvert AC \rvert = 8\text{ cm}$ oraz $\lvert AB \rvert = 7\text{ cm}$. Wyznaczymy miarę największego kąta tego trójkąta, pole trójkąta $\triangle ABC$ oraz promień $R$ okręgu opisanego na trójkącie $\triangle ABC$.'
steps:
  - label: Krok 1 – Wskazanie największego kąta i zapis twierdzenia cosinusów
    text: 'Największy kąt w trójkącie leży zawsze naprzeciw najdłuższego boku. Najdłuższym bokiem jest $BC$ o długości $13\text{ cm}$, więc największym kątem jest kąt $\alpha = \angle BAC$.'
    eq: '\lvert BC \rvert^2 = \lvert AC \rvert^2 + \lvert AB \rvert^2 - 2 \cdot \lvert AC \rvert \cdot \lvert AB \rvert \cdot \cos\alpha'
    op: 'Podstawiamy długości boków $\lvert BC \rvert = 13$, $\lvert AC \rvert = 8$ oraz $\lvert AB \rvert = 7$'
    why: 'Znamy wszystkie trzy boki, więc twierdzenie cosinusów da nam bezpośrednio równanie liniowe z jedną niewiadomą $\cos\alpha$.'
  - eq: '13^2 = 8^2 + 7^2 - 2 \cdot 8 \cdot 7 \cdot \cos\alpha'
    op: Obliczamy kwadraty długości boków i iloczyn przy $\cos\alpha$
    why: 'Otrzymujemy $13^2 = 169$, sumę $64 + 49 = 113$ oraz iloczyn $2 \cdot 8 \cdot 7 = 112$. Zauważ już teraz, że $8^2 + 7^2 < 13^2$, więc z uogólnienia twierdzenia odwrotnego do twierdzenia Pitagorasa trójkąt $\triangle ABC$ jest rozwartokątny.'
  - eq: '169 = 113 - 112\cos\alpha'
    op: 'Przenosimy wyraz $-112\cos\alpha$ na lewą stronę, a liczbę $169$ na prawą stronę'
    why: 'Porządkujemy równanie, aby otrzymać dodatni współczynnik przy $\cos\alpha$ po lewej stronie.'
  - eq: '112\cos\alpha = -56'
    op: 'Dzielimy obie strony równości przez $112$'
    why: 'Wyznaczamy dokładną wartość funkcji $\cos\alpha$.'
  - eq: '\cos\alpha = -\frac{1}{2}'
    note: 'Znak minus potwierdza, że kąt $\alpha$ jest rozwarty. W przedziale $(0^\circ, 180^\circ)$ funkcja cosinus jest różnowartościowa, więc istnieje dokładnie jeden kąt o cosinusie równym $-\frac{1}{2}$.'
    op: 'Odczytujemy miarę kąta $\alpha \in (0^\circ, 180^\circ)$ ze wzoru redukcyjnego $\cos(180^\circ - 60^\circ) = -\cos 60^\circ$'
    why: 'Skoro $\cos 60^\circ = \frac{1}{2}$, to kąt rozwarty o przeciwnym cosinusie wynosi $180^\circ - 60^\circ$, czyli $120^\circ$.'
  - eq: '\alpha = 120^\circ'
    op: 'Stosujemy wzór na pole trójkąta $P = \frac{1}{2} \cdot \lvert AC \rvert \cdot \lvert AB \rvert \cdot \sin\alpha$'
    why: 'Znamy boki tworzące kąt $\alpha = 120^\circ$, a wartość $\sin 120^\circ$ jest równa $\sin 60^\circ$, czyli $\frac{\sqrt{3}}{2}$.'
  - label: Krok 2 – Obliczenie pola trójkąta z sinusem kąta rozwartego
    eq: 'P = \frac{1}{2} \cdot 8 \cdot 7 \cdot \frac{\sqrt{3}}{2}'
    op: 'Skracamy czynnik $8$ z iloczynem mianowników $2 \cdot 2 = 4$'
    why: 'Iloraz $\frac{8}{4}$ wynosi $2$, a iloczyn $2 \cdot 7$ daje $14$.'
  - eq: 'P = 14\sqrt{3}\text{ cm}^2'
    op: 'Wyznaczamy promień $R$ okręgu opisanego za pomocą twierdzenia sinusów $\frac{\lvert BC \rvert}{\sin\alpha} = 2R$'
    why: 'Znamy bok $\lvert BC \rvert = 13$ oraz kąt naprzeciw niego $\alpha = 120^\circ$, więc twierdzenie sinusów daje promień $R$ w dwóch linijkach.'
  - label: Krok 3 – Wyznaczenie promienia okręgu opisanego
    eq: '2R = \frac{13}{\frac{\sqrt{3}}{2}}'
    op: 'Dzielimy przez ułamek (mnożymy przez jego odwrotność $\frac{2}{\sqrt{3}}$), a następnie dzielimy obie strony przez $2$ i usuwamy niewymierność z mianownika'
    why: 'Z równości $2R = \frac{26}{\sqrt{3}}$ otrzymujemy $R = \frac{13}{\sqrt{3}}$, a po rozszerzeniu ułamka przez $\sqrt{3}$ dostajemy postać bez pierwiastka w mianowniku.'
  - eq: 'R = \frac{13\sqrt{3}}{3}\text{ cm}'
    note: 'Szybka kontrola ze wzoru $R = \frac{abc}{4P}$: ułamek $\frac{13 \cdot 8 \cdot 7}{4 \cdot 14\sqrt{3}}$ skraca się przez $56$ do $\frac{13}{\sqrt{3}}$, czyli dokładnie $\frac{13\sqrt{3}}{3}\text{ cm}$.'
result: 'Największy kąt trójkąta $\triangle ABC$ ma miarę $120^\circ$, pole trójkąta wynosi $14\sqrt{3}\text{ cm}^2$, a promień okręgu opisanego jest równy $\frac{13\sqrt{3}}{3}\text{ cm}$.'
```

## Kąty nieelementarne, praca z kalkulatorem i pułapka sinusa

W zadaniach szkolnych bardzo często trafiamy na kąty $30^\circ$, $45^\circ$, $60^\circ$, $120^\circ$, $135^\circ$ lub $150^\circ$, których wartości funkcji trygonometrycznych pamiętamy z tablic. W geodezji, budownictwie czy projektowaniu konstrukcji niemal nigdy nie dostajemy idealnego kąta $60^\circ$: wiązar dachowy może mieć kąt $40^\circ$, a nachylenie rampy może spełniać warunek $\operatorname{tg}\beta = 2{,}45$. Wtedy z pomocą przychodzi **kalkulator naukowy** oraz funkcje odwrotne do trygonometrycznych: $\sin^{-1}$ (arcus sinus), $\cos^{-1}$ (arcus cosinus) oraz $\operatorname{tg}^{-1}$ (arcus tangens).

Zanim naciśniesz klawisz na kalkulatorze, musisz poznać trzy zasady, które chronią przed kosztownymi błędami rachunkowymi.

```callout
kind: uwaga
title: Trzy pułapki pracy z kalkulatorem naukowym w geometrii
text: |
  1. **Tryb stopni (`DEG`) a tryb radianów (`RAD`):** przed pierwszym obliczeniem sprawdź wskaźnik na wyświetlaczu kalkulatora. Jeśli pracujesz w stopniach, kalkulator musi być ustawiony na `DEG`. Wartość $\sin 30$ w trybie `RAD` wynosi około $-0{,}988$ zamiast $0{,}5$!
  2. **Niejednoznaczność funkcji $\sin^{-1}$ dla kątów trójkąta:** dwa różne kąty z przedziału $(0^\circ, 180^\circ)$ – ostry $\alpha$ oraz rozwarty $180^\circ - \alpha$ – mają **taki sam sinus**. Kalkulator dla $\sin^{-1}(0{,}9883)$ pokaże wyłącznie kąt ostry $81{,}2^\circ$, nawet jeśli w trójkącie szukany kąt w rzeczywistości wynosi $180^\circ - 81{,}2^\circ = 98{,}8^\circ$! Natomiast funkcja $\cos^{-1}$ dla każdego kąta z przedziału $(0^\circ, 180^\circ)$ daje **jedyną** poprawną odpowiedź, ponieważ cosinus kąta ostrego jest dodatni, a rozwartego – ujemny.
  3. **Zasada niezaokrąglania w środku obliczeń:** w krokach pośrednich zachowuj pełną pamięć kalkulatora albo co najmniej cztery cyfry po przecinku. Zaokrąglenie wykonuj dopiero w odpowiedzi końcowej.
```

Przekonaj się na konkretnym przykładzie konstrukcyjnym, jak zdradliwa potrafi być pułapka klawisza $\sin^{-1}$ oraz w jaki sposób twierdzenie cosinusów rozwiązuje ten problem raz na zawsze.

```derivation
title: 'Przykład 2: Długość belki, pole i kąt rozwarty wyznaczane z kalkulatorem'
intro: 'Trójkątny wiązar dachowy $\triangle DEF$ ma dwa boki o długościach $\lvert DE \rvert = 6\text{ m}$ oraz $\lvert DF \rvert = 9\text{ m}$, a kąt między tymi bokami wynosi $\angle EDF = 40^\circ$. Obliczymy długość trzeciej belki $\lvert EF \rvert$ (z dokładnością do $0{,}01\text{ m}$), pole trójkąta $\triangle DEF$ (z dokładnością do $0{,}01\text{ m}^2$) oraz miarę największego kąta $\angle DEF$ (z dokładnością do $0{,}1^\circ$).'
steps:
  - label: Krok 1 – Obliczenie długości belki EF z twierdzenia cosinusów
    text: 'Znamy dwa boki wychodzące z wierzchołka $D$ oraz zawarty między nimi kąt $40^\circ$. Upewniamy się, że kalkulator działa w trybie `DEG`, i zapisujemy twierdzenie cosinusów dla boku $EF$.'
    eq: '\lvert EF \rvert^2 = \lvert DE \rvert^2 + \lvert DF \rvert^2 - 2 \cdot \lvert DE \rvert \cdot \lvert DF \rvert \cdot \cos 40^\circ'
    op: 'Podstawiamy $\lvert DE \rvert = 6$, $\lvert DF \rvert = 9$ oraz odczytane z kalkulatora przybliżenie $\cos 40^\circ \approx 0{,}766044$'
    why: 'W zapisie pośrednim zachowujemy sześć cyfr po przecinku (a najlepiej pełny wynik w pamięci kalkulatora), aby uniknąć narastania błędu zaokrągleń.'
  - eq: '\lvert EF \rvert^2 \approx 36 + 81 - 108 \cdot 0{,}766044'
    op: Wykonujemy mnożenie i odejmowanie, a potem obliczamy pierwiastek kwadratowy
    why: 'Długość belki $\lvert EF \rvert$ jest liczbą dodatnią, więc bierzemy pierwiastek dodatni z wartości $\lvert EF \rvert^2 \approx 34{,}2672$.'
  - eq: '\lvert EF \rvert \approx \sqrt{34{,}2672} \approx 5{,}8538\text{ m}'
    note: 'Po zaokrągleniu do dwóch miejsc po przecinku długość trzeciej belki wynosi $\lvert EF \rvert \approx 5{,}85\text{ m}$.'
    op: 'Obliczamy pole trójkąta $\triangle DEF$ ze wzoru $P = \frac{1}{2} \cdot \lvert DE \rvert \cdot \lvert DF \rvert \cdot \sin 40^\circ$'
    why: 'Korzystamy bezpośrednio z dokładnych danych z treści zadania ($6\text{ m}$, $9\text{ m}$ i $40^\circ$), dzięki czemu unikamy przenoszenia przybliżenia boku $EF$.'
  - label: Krok 2 – Obliczenie pola trójkąta DEF
    eq: 'P_{\triangle DEF} = \frac{1}{2} \cdot 6 \cdot 9 \cdot \sin 40^\circ'
    op: 'Podstawiamy $\sin 40^\circ \approx 0{,}642788$ i mnożymy przez $27$'
    why: 'Połowa iloczynu $6 \cdot 9$ wynosi $27$.'
  - eq: 'P_{\triangle DEF} \approx 27 \cdot 0{,}642788 \approx 17{,}36\text{ m}^2'
    op: 'Sprawdzamy rodzaj kąta $\angle DEF$ (naprzeciw najdłuższego boku $DF = 9\text{ m}$) i wyznaczamy jego cosinus'
    why: 'Gdybyśmy użyli tu twierdzenia sinusów, otrzymalibyśmy $\sin(\angle DEF) \approx 0{,}9883$, a kalkulator przez $\sin^{-1}$ wyświetliłby $81{,}2^\circ$. Tymczasem $6^2 + 5{,}8538^2 \approx 70{,}27 < 81 = 9^2$, więc kąt $\angle DEF$ jest rozwarty! Twierdzenie cosinusów od razu ujawni znak minus.'
  - label: Krok 3 – Bezpieczne wyznaczenie największego kąta z twierdzenia cosinusów
    eq: '\cos(\angle DEF) = \frac{\lvert DE \rvert^2 + \lvert EF \rvert^2 - \lvert DF \rvert^2}{2 \cdot \lvert DE \rvert \cdot \lvert EF \rvert}'
    op: 'Podstawiamy $\lvert DE \rvert = 6$, niezaokrąglone $\lvert EF \rvert^2 \approx 34{,}2672$, $\lvert EF \rvert \approx 5{,}8538$ oraz $\lvert DF \rvert = 9$'
    why: 'Zastosowanie przekształconego twierdzenia cosinusów jednoznacznie wskaże, czy kąt $\angle DEF$ jest ostry, prosty czy rozwarty.'
  - eq: '\cos(\angle DEF) \approx \frac{36 + 34{,}2672 - 81}{2 \cdot 6 \cdot 5{,}8538} \approx \frac{-10{,}7328}{70{,}2456} \approx -0{,}1528'
    op: 'Obliczamy na kalkulatorze wartość $\cos^{-1}(-0{,}1528)$ w trybie `DEG`'
    why: 'Ujemny cosinus jednoznacznie prowadzi do kąta rozwartego z przedziału $(90^\circ, 180^\circ)$.'
  - eq: '\angle DEF \approx 98{,}8^\circ'
    note: 'Zauważ, jak blisko błędu byłaby metoda z $\sin^{-1}$: $180^\circ - 81{,}2^\circ = 98{,}8^\circ$. Twierdzenie cosinusów chroni przed tą pomyłką bez dodatkowych zgadywań.'
result: 'Trzecia belka ma długość $\lvert EF \rvert \approx 5{,}85\text{ m}$, pole trójkąta wynosi $P_{\triangle DEF} \approx 17{,}36\text{ m}^2$, a największy kąt wiązaru ma miarę $\angle DEF \approx 98{,}8^\circ$.'
```

## Trygonometria w bryłach: jak wyciąć właściwy przekrój trójkątny?

Przejdźmy teraz do trzeciego filaru zastosowań trygonometrii: **stereometrii**, czyli obliczania wysokości i objętości graniastosłupów oraz ostrosłupów. Wielu uczniów obawia się zadań z bryłami, ponieważ rysunek przestrzenny ma wiele krawędzi nakładających się na siebie. Tymczasem kluczowa strategia jest zaskakująco prosta: **każde zadanie z bryłą sprowadzamy do jednego lub dwóch płaskich trójkątów wyciętych z wnętrza bryły albo z jej podstawy**.

```recap
title: Przypomnienie ze stereometrii – kąty i objętości brył
prompt: Zanim przejdziesz do przykładu przestrzennego, upewnij się, że bezbłędnie wskazujesz kąty w bryłach oraz wzory na objętość.
tabs:
  - label: Kąty w graniastosłupach i ostrosłupach
    text: 'Kąt między odcinkiem (np. krawędzią boczną lub przekątną ściany) a płaszczyzną podstawy to kąt między tym odcinkiem a jego **rzutem prostokątnym** na płaszczyznę podstawy. Kąt nachylenia ściany bocznej ostrosłupa prawidłowego do podstawy tworzą wysokość tej ściany bocznej oraz odcinek łączący spodek wysokości ostrosłupa ze środkiem krawędzi podstawy.'
    link: /lekcja/pp2027-lo-4-matematyka-podstawowy/katy-w-graniastoslupach-i-ostroslupach
    linkLabel: Wróć do kątów w bryłach
  - label: Objętość graniastosłupa i ostrosłupa
    text: 'Objętość graniastosłupa wyraża się wzorem $V = P_p \cdot H$, natomiast objętość ostrosłupa wyraża się wzorem $V = \frac{1}{3} P_p \cdot H$, gdzie $P_p$ oznacza pole podstawy, a $H$ oznacza wysokość bryły prostopadłą do płaszczyzny podstawy.'
    link: /lekcja/pp2027-lo-4-matematyka-podstawowy/pola-i-objetosci-graniastoslupow-i-ostroslupow
    linkLabel: Wróć do pól i objętości brył
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'W zadaniach rozszerzonych podstawa bryły często nie jest prostym kwadratem ani trójkątem równobocznym, lecz trójkątem dowolnym. Najpierw wyznaczamy brakujące boki i pole $P_p$ w płaskiej podstawie (z twierdzenia cosinusów i wzoru z sinusem), a potem przechodzimy do trójkąta prostokątnego w przestrzeni, aby obliczyć wysokość $H$ bryły.'
```

Zobacz, jak w jednym zadaniu planimetria rozwartokątnej podstawy łączy się płynnie z przekrojem pionowym graniastosłupa prostego.

```derivation
title: 'Przykład 3: Objętość graniastosłupa prostego o trójkątnej podstawie'
intro: 'Podstawą graniastosłupa prostego $ABCA''B''C''$ jest trójkąt $\triangle ABC$, w którym $\lvert AB \rvert = 6\text{ cm}$, $\lvert AC \rvert = 10\text{ cm}$ oraz $\angle BAC = 120^\circ$. Przekątna $BC''$ ściany bocznej zbudowanej na najdłuższym boku podstawy jest nachylona do płaszczyzny podstawy pod kątem $60^\circ$. Obliczymy objętość tego graniastosłupa.'
steps:
  - label: Krok 1 – Obliczenie pola podstawy graniastosłupa
    text: 'Podstawą graniastosłupa jest trójkąt $\triangle ABC$. Znamy dwa boki wychodzące z wierzchołka $A$ oraz zawarty między nimi kąt rozwarty $120^\circ$.'
    eq: 'P_p = \frac{1}{2} \cdot \lvert AB \rvert \cdot \lvert AC \rvert \cdot \sin 120^\circ'
    op: 'Podstawiamy $\lvert AB \rvert = 6$, $\lvert AC \rvert = 10$ oraz $\sin 120^\circ = \frac{\sqrt{3}}{2}$'
    why: 'Zgodnie ze wzorem redukcyjnym $\sin(180^\circ - 120^\circ) = \sin 60^\circ$, co daje wartość $\frac{\sqrt{3}}{2}$.'
  - eq: 'P_p = \frac{1}{2} \cdot 6 \cdot 10 \cdot \frac{\sqrt{3}}{2} = 15\sqrt{3}\text{ cm}^2'
    op: 'Wyznaczamy długość najdłuższego boku $BC$ podstawy z twierdzenia cosinusów'
    why: 'Ponieważ kąt $\angle BAC = 120^\circ$ jest rozwarty, pozostałe dwa kąty trójkąta $\triangle ABC$ są ostre, więc bok $BC$ leżący naprzeciw kąta $120^\circ$ jest na pewno najdłuższym bokiem podstawy. Kąt $60^\circ$ dotyczy ściany bocznej stojącej właśnie na tym boku $BC$, więc bez długości $\lvert BC \rvert$ nie obliczymy wysokości graniastosłupa.'
  - label: Krok 2 – Wyznaczenie długości krawędzi podstawy BC
    eq: '\lvert BC \rvert^2 = \lvert AB \rvert^2 + \lvert AC \rvert^2 - 2 \cdot \lvert AB \rvert \cdot \lvert AC \rvert \cdot \cos 120^\circ'
    op: 'Podstawiamy $\lvert AB \rvert = 6$, $\lvert AC \rvert = 10$ oraz $\cos 120^\circ = -\frac{1}{2}$'
    why: 'Ujemny cosinus kąta rozwartego sprawia, że iloczyn $-2 \cdot 6 \cdot 10 \cdot \left(-\frac{1}{2}\right)$ staje się liczbą dodatnią $+60$.'
  - eq: '\lvert BC \rvert^2 = 36 + 100 + 60'
    op: Obliczamy sumę $196$ i wyciągamy pierwiastek kwadratowy
    why: 'Długość krawędzi $\lvert BC \rvert$ musi być dodatnia, a $\sqrt{196} = 14$.'
  - eq: '\lvert BC \rvert = 14\text{ cm}'
    op: 'Wycinamy płaski trójkąt prostokątny $\triangle BCC''$ ze ściany bocznej graniastosłupa'
    why: 'W graniastosłupie prostym krawędź boczna $CC''$ jest prostopadła do płaszczyzny podstawy, więc rzutem prostokątnym przekątnej $BC''$ na podstawę jest bok $BC$. Kąt nachylenia przekątnej $BC''$ do podstawy to zatem kąt $\angle C''BC = 60^\circ$.'
  - label: Krok 3 – Wyznaczenie wysokości H graniastosłupa w trójkącie prostokątnym BCC'
    eq: '\operatorname{tg} 60^\circ = \frac{H}{\lvert BC \rvert}'
    op: 'Podstawiamy $\operatorname{tg} 60^\circ = \sqrt{3}$ oraz $\lvert BC \rvert = 14$ i mnożymy obie strony przez $14$'
    why: 'Tangens łączy bezpośrednio szukaną wysokość $H = \lvert CC'' \rvert$ (przyprostokątną naprzeciw $60^\circ$) ze znaną krawędzią $\lvert BC \rvert$ (przyprostokątną przy $60^\circ$).'
  - eq: 'H = 14\sqrt{3}\text{ cm}'
    op: 'Podstawiamy pole podstawy $P_p = 15\sqrt{3}\text{ cm}^2$ oraz wysokość $H = 14\sqrt{3}\text{ cm}$ do wzoru na objętość graniastosłupa $V = P_p \cdot H$'
    why: 'Mamy już oba elementy potrzebne do obliczenia objętości bryły.'
  - label: Krok 4 – Obliczenie objętości graniastosłupa
    eq: 'V = 15\sqrt{3} \cdot 14\sqrt{3}'
    op: 'Mnożymy $\sqrt{3} \cdot \sqrt{3} = 3$, a następnie wyznaczamy iloczyn $15 \cdot 14 \cdot 3$'
    why: 'Iloczyn $15 \cdot 14$ daje $210$, a $210 \cdot 3$ wynosi $630$.'
  - eq: 'V = 630\text{ cm}^3'
    note: 'Zwróć uwagę, że mimo dwóch pierwiastków $\sqrt{3}$ w krokach pośrednich końcowa objętość wyszła dokładną liczbą całkowitą.'
result: 'Objętość graniastosłupa prostego wynosi $630\text{ cm}^3$.'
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
title: 'Zadanie 1: Przekątne równoległoboku wyznaczone z jego pola i boków'
prompt: 'W równoległoboku $ABCD$ boki mają długości $\lvert AB \rvert = 8\text{ cm}$ oraz $\lvert AD \rvert = 5\text{ cm}$, a pole równoległoboku wynosi $20\sqrt{3}\text{ cm}^2$. Wiedząc, że kąt $\angle DAB$ jest ostry, oblicz długości obu przekątnych $\lvert BD \rvert$ oraz $\lvert AC \rvert$.'
hint: 'Wyznacz najpierw sinus kąta ostrego $\alpha = \angle DAB$ ze wzoru $P = ab\sin\alpha$. Następnie pamiętaj, że sąsiednie kąty równoległoboku sumują się do $180^\circ$, i zastosuj twierdzenie cosinusów kolejno w trójkątach $\triangle ABD$ oraz $\triangle ABC$.'
steps:
  - label: Krok 1 – Wyznaczenie miary kąta ostrego równoległoboku
    text: 'Oznaczmy kąt ostry przy wierzchołku $A$ literą $\alpha$. Zapisujemy wzór na pole równoległoboku $ABCD$.'
    eq: 'P = \lvert AB \rvert \cdot \lvert AD \rvert \cdot \sin\alpha'
    op: 'Podstawiamy $P = 20\sqrt{3}$, $\lvert AB \rvert = 8$ oraz $\lvert AD \rvert = 5$'
    why: 'Znamy pole i oba boki, więc otrzymamy równanie z jedną niewiadomą $\sin\alpha$.'
  - eq: '20\sqrt{3} = 40\sin\alpha'
    op: 'Dzielimy obie strony równania przez $40$'
    why: 'Wyznaczamy dokładną wartość funkcji $\sin\alpha$.'
  - eq: '\sin\alpha = \frac{\sqrt{3}}{2}'
    op: 'Odczytujemy miarę kąta $\alpha$ (z założenia ostry) oraz sąsiedniego kąta rozwartego $\beta = \angle ABC$'
    why: 'W równoległoboku dwa sąsiednie kąty mają sumę $180^\circ$, więc $\beta = 180^\circ - \alpha$.'
  - eq: '\alpha = 60^\circ \qquad \text{oraz} \qquad \beta = 120^\circ'
    op: 'Stosujemy twierdzenie cosinusów w trójkącie $\triangle ABD$ dla krótszej przekątnej $BD$ (leżącej naprzeciw kąta $60^\circ$)'
    why: 'W trójkącie $\triangle ABD$ znamy dwa boki $\lvert AB \rvert = 8$, $\lvert AD \rvert = 5$ oraz kąt $\alpha = 60^\circ$ między nimi.'
  - label: Krok 2 – Obliczenie krótszej przekątnej BD
    eq: '\lvert BD \rvert^2 = 8^2 + 5^2 - 2 \cdot 8 \cdot 5 \cdot \cos 60^\circ'
    op: 'Podstawiamy $\cos 60^\circ = \frac{1}{2}$ i obliczamy wynik'
    why: 'Suma kwadratów $64 + 25$ daje $89$, a po odjęciu iloczynu $80 \cdot \frac{1}{2} = 40$ otrzymujemy $49$.'
  - eq: '\lvert BD \rvert^2 = 49 \implies \lvert BD \rvert = 7\text{ cm}'
    op: 'Stosujemy twierdzenie cosinusów w trójkącie $\triangle ABC$ dla dłuższej przekątnej $AC$ (leżącej naprzeciw kąta $\beta = 120^\circ$)'
    why: 'Przeciwległe boki równoległoboku mają równe długości, więc $\lvert BC \rvert = 5\text{ cm}$, a między bokami $AB$ i $BC$ leży kąt $\beta = 120^\circ$.'
  - label: Krok 3 – Obliczenie dłuższej przekątnej AC
    eq: '\lvert AC \rvert^2 = 8^2 + 5^2 - 2 \cdot 8 \cdot 5 \cdot \cos 120^\circ'
    op: 'Podstawiamy $\cos 120^\circ = -\frac{1}{2}$ i wykonujemy działania'
    why: 'Minus razy minus daje plus: $64 + 25 + 40 = 129$.'
  - eq: '\lvert AC \rvert^2 = 129'
    op: 'Wyciągamy dodatni pierwiastek kwadratowy (ponieważ $\lvert AC \rvert > 0$)'
    why: 'Liczba $129 = 3 \cdot 43$ nie ma czynników kwadratowych większych od $1$, więc zostawiamy pierwiastek w najprostszej postaci.'
  - eq: '\lvert AC \rvert = \sqrt{129}\text{ cm}'
    note: 'Szybka kontrola z tożsamości równoległoboku $\lvert AC \rvert^2 + \lvert BD \rvert^2 = 2(\lvert AB \rvert^2 + \lvert AD \rvert^2)$: suma $129 + 49$ daje $178$, a podwojona suma $2(64 + 25)$ to także $178$.'
result: 'Przekątne równoległoboku mają długości $\lvert BD \rvert = 7\text{ cm}$ oraz $\lvert AC \rvert = \sqrt{129}\text{ cm}$.'
```

```reveal
title: 'Zadanie 2: Objętość ostrosłupa prawidłowego i kąt nachylenia ściany bocznej'
prompt: 'Podstawą ostrosłupa prawidłowego czworokątnego jest kwadrat o boku $a = 6\text{ cm}$. Krawędź boczna tego ostrosłupa jest nachylona do płaszczyzny podstawy pod kątem $\alpha = 60^\circ$. Oblicz dokładną objętość ostrosłupa oraz (korzystając z kalkulatora, z dokładnością do $0{,}1^\circ$) miarę kąta $\beta$ nachylenia ściany bocznej do płaszczyzny podstawy.'
hint: 'Spodek wysokości $S$ ostrosłupa prawidłowego czworokątnego leży w punkcie przecięcia przekątnych kwadratu. Krawędź boczna tworzy kąt $60^\circ$ z połową przekątnej podstawy ($\frac{a\sqrt{2}}{2}$), natomiast ściana boczna tworzy kąt $\beta$ z połową boku podstawy ($\frac{a}{2}$).'
steps:
  - label: Krok 1 – Pole podstawy i połowa przekątnej kwadratu
    text: 'Podstawą jest kwadrat o boku $a = 6\text{ cm}$, więc jego pole $P_p$ wynosi $36\text{ cm}^2$, a przekątna $d$ ma długość $6\sqrt{2}\text{ cm}$.'
    eq: '\frac{d}{2} = 3\sqrt{2}\text{ cm}'
    op: 'Wycinamy trójkąt prostokątny utworzony przez wysokość $H$, połowę przekątnej $\frac{d}{2}$ oraz krawędź boczną'
    why: 'Rzutem prostokątnym krawędzi bocznej na płaszczyznę podstawy jest odcinek od wierzchołka podstawy do spodka wysokości, czyli dokładnie połowa przekątnej $\frac{d}{2}$.'
  - label: Krok 2 – Wyznaczenie wysokości H ostrosłupa
    eq: '\operatorname{tg} 60^\circ = \frac{H}{3\sqrt{2}}'
    op: 'Podstawiamy $\operatorname{tg} 60^\circ = \sqrt{3}$ i mnożymy obie strony przez $3\sqrt{2}$'
    why: 'Iloczyn $\sqrt{2} \cdot \sqrt{3}$ daje $\sqrt{6}$, dzięki czemu uzyskujemy dokładną wysokość $H$.'
  - eq: 'H = 3\sqrt{6}\text{ cm}'
    op: 'Obliczamy objętość ostrosłupa ze wzoru $V = \frac{1}{3} P_p \cdot H$'
    why: 'Pamiętamy o czynniku $\frac{1}{3}$ we wzorze na objętość ostrosłupa.'
  - label: Krok 3 – Obliczenie objętości ostrosłupa
    eq: 'V = \frac{1}{3} \cdot 36 \cdot 3\sqrt{6}'
    op: 'Skracamy $\frac{1}{3}$ z liczbą $3$'
    why: 'Otrzymujemy dokładną wartość objętości ostrosłupa.'
  - eq: 'V = 36\sqrt{6}\text{ cm}^3'
    note: 'W przybliżeniu dziesiętnym objętość wynosi około $88{,}18\text{ cm}^3$.'
    op: 'Przechodzimy do trójkąta prostokątnego z wysokością $H$, wysokością ściany bocznej oraz odcinkiem długości $\frac{a}{2} = 3\text{ cm}$'
    why: 'Spodek wysokości ostrosłupa leży w odległości $\frac{a}{2} = 3\text{ cm}$ od środka każdej krawędzi podstawy. Zarówno ten odcinek na podstawie, jak i wysokość ściany bocznej poprowadzona do tego samego środka krawędzi są prostopadłe do krawędzi podstawy, więc tworzą szukany kąt nachylenia $\beta$.'
  - label: Krok 4 – Obliczenie kąta nachylenia ściany bocznej za pomocą kalkulatora
    eq: '\operatorname{tg}\beta = \frac{H}{\frac{a}{2}}'
    op: 'Podstawiamy $H = 3\sqrt{6}$ oraz $\frac{a}{2} = 3$ i skracamy ułamek przez $3$'
    why: 'Skrócenie daje dokładną wartość tangensa kąta nachylenia ściany bocznej.'
  - eq: '\operatorname{tg}\beta = \sqrt{6}'
    op: 'Obliczamy w trybie `DEG` wartość $\operatorname{tg}^{-1}(\sqrt{6})$'
    why: 'Kąt $\beta$ jest kątem ostrym trójkąta prostokątnego, więc tangens wyznacza jego miarę jednoznacznie ($\sqrt{6} \approx 2{,}4495$).'
  - eq: '\beta \approx 67{,}8^\circ'
    note: 'Zauważ ciekawą własność geometryczną: ściana boczna jest nachylona bardziej stromo niż krawędź boczna ($67{,}8^\circ > 60^\circ$), ponieważ przy tej samej wysokości $H$ połowa boku ($3\text{ cm}$) jest krótsza niż połowa przekątnej ($3\sqrt{2}\text{ cm}$).'
result: 'Objętość ostrosłupa wynosi $36\sqrt{6}\text{ cm}^3$, a kąt nachylenia ściany bocznej do podstawy ma miarę około $67{,}8^\circ$.'
```

```reveal
title: 'Zadanie 3: Największy kąt i pole trójkąta o znanych trzech bokach (z kalkulatorem)'
prompt: 'W trójkącie $\triangle ABC$ długości boków wynoszą $\lvert AB \rvert = 11\text{ cm}$, $\lvert AC \rvert = 7\text{ cm}$ oraz $\lvert BC \rvert = 6\text{ cm}$. Oblicz z dokładnością do $0{,}1^\circ$ miarę największego kąta tego trójkąta oraz wyznacz dokładne i przybliżone (do $0{,}1\text{ cm}^2$) pole trójkąta $\triangle ABC$.'
hint: 'Największy kąt $\gamma = \angle ACB$ leży naprzeciw najdłuższego boku $AB$. Wyznacz jego dokładny cosinus z twierdzenia cosinusów, odczytaj miarę kąta na kalkulatorze przez $\cos^{-1}$, a następnie oblicz dokładny sinus kąta $\gamma$ z jedynki trygonometrycznej.'
steps:
  - label: Krok 1 – Wyznaczenie cosinusa największego kąta
    text: 'Najdłuższym bokiem jest $AB$ o długości $11\text{ cm}$, więc największym kątem jest $\gamma = \angle ACB$. Zapisujemy twierdzenie cosinusów dla boku $AB$.'
    eq: '11^2 = 7^2 + 6^2 - 2 \cdot 7 \cdot 6 \cdot \cos\gamma'
    op: Obliczamy kwadraty i iloczyn po prawej stronie
    why: 'Otrzymujemy $121 = 49 + 36 - 84\cos\gamma$, czyli $121 = 85 - 84\cos\gamma$.'
  - eq: '84\cos\gamma = 85 - 121'
    op: 'Wykonujemy odejmowanie i dzielimy obie strony przez $84$, a następnie skracamy ułamek przez $12$'
    why: 'Różnica $85 - 121$ wynosi $-36$, a ułamek $-\frac{36}{84}$ skraca się dokładnie do $-\frac{3}{7}$.'
  - eq: '\cos\gamma = -\frac{3}{7}'
    op: 'Wprowadzamy $-\frac{3}{7}$ do kalkulatora (tryb `DEG`) i obliczamy $\cos^{-1}\!\left(-\frac{3}{7}\right)$'
    why: 'Ujemny cosinus gwarantuje, że kąt $\gamma$ jest rozwarty; funkcja $\cos^{-1}$ zwraca jego dokładną miarę przybliżoną ($-\frac{3}{7} \approx -0{,}4286$).'
  - label: Krok 2 – Miara kąta oraz dokładny sinus z jedynki trygonometrycznej
    eq: '\gamma \approx 115{,}4^\circ'
    op: 'Obliczamy dokładną wartość $\sin\gamma$ z tożsamości $\sin^2\gamma + \cos^2\gamma = 1$'
    why: 'Zamiast podstawiać zaokrąglony kąt $115{,}4^\circ$ do sinusa, używamy dokładnego ułamka $\cos\gamma = -\frac{3}{7}$ oraz faktu, że dla każdego kąta w trójkącie $\sin\gamma > 0$.'
  - eq: '\sin\gamma = \sqrt{1 - \left(-\frac{3}{7}\right)^2}'
    op: 'Podnosimy ułamek $-\frac{3}{7}$ do kwadratu, odejmujemy od jedynki i wyciągamy czynnik $4$ spod pierwiastka'
    why: 'Otrzymujemy $1 - \frac{9}{49} = \frac{40}{49}$, a ponieważ $\sqrt{40} = 2\sqrt{10}$ oraz $\sqrt{49} = 7$, ułamek upraszcza się do $\frac{2\sqrt{10}}{7}$.'
  - eq: '\sin\gamma = \frac{2\sqrt{10}}{7}'
    op: 'Podstawiamy $\lvert AC \rvert = 7$, $\lvert BC \rvert = 6$ oraz $\sin\gamma = \frac{2\sqrt{10}}{7}$ do wzoru na pole trójkąta'
    why: 'Czynnik $7$ w liczniku i mianowniku skróci się, dając bardzo prosty wynik dokładny.'
  - label: Krok 3 – Obliczenie dokładnego i przybliżonego pola trójkąta
    eq: 'P_{\triangle ABC} = \frac{1}{2} \cdot 7 \cdot 6 \cdot \frac{2\sqrt{10}}{7}'
    op: 'Skracamy $7$ z $7$ oraz $2$ z $2$, a następnie obliczamy przybliżenie na kalkulatorze'
    why: 'Zostaje iloczyn $6\sqrt{10}$, co w przybliżeniu wynosi $18{,}9737$, czyli $19{,}0\text{ cm}^2$ po zaokrągleniu do części dziesiątych.'
  - eq: 'P_{\triangle ABC} = 6\sqrt{10}\text{ cm}^2 \approx 19{,}0\text{ cm}^2'
result: 'Największy kąt trójkąta $\triangle ABC$ ma miarę około $115{,}4^\circ$, a pole trójkąta wynosi dokładnie $6\sqrt{10}\text{ cm}^2$, czyli w przybliżeniu $19{,}0\text{ cm}^2$.'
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
- **Łączenie twierdzeń z trygonometrią:** gdy w trójkącie znasz same boki lub dwa boki i kąt między nimi, najpierw wyznaczasz brakujący element z twierdzenia cosinusów albo twierdzenia sinusów, a dopiero potem obliczasz pole czy promień okręgu opisanego.
- **Świadome korzystanie z kalkulatora:** pilnuj trybu stopni (`DEG`), nie zaokrąglaj wyników pośrednich i pamiętaj, że funkcja $\sin^{-1}$ nie rozpoznaje kątów rozwartych – do wyznaczania największego kąta trójkąta najbezpieczniej używać twierdzenia cosinusów i funkcji $\cos^{-1}$.
- **Strategia na objętości brył:** każde zadanie ze stereometrii rozbijaj na płaskie trójkąty – najpierw wyznacz w podstawie potrzebne krawędzie i pole $P_p$, a następnie wytnij właściwy trójkąt prostokątny z wysokością bryły $H$, aby obliczyć objętość graniastosłupa ($V = P_p \cdot H$) lub ostrosłupa ($V = \frac{1}{3} P_p \cdot H$).
