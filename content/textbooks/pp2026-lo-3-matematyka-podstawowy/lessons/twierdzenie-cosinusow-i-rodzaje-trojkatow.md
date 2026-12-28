---
title: Twierdzenie cosinusów i rozpoznawanie rodzaju trójkąta
requirements: ["VIII.2"]
minutes: 45
status: szkic
goals:
  - uzasadnisz, że w trójkącie naprzeciw większego kąta leży dłuższy bok, i wykorzystasz to w zadaniach,
  - zastosujesz twierdzenie cosinusów do obliczenia boku albo kąta trójkąta,
  - rozpoznasz z długości boków, czy trójkąt jest ostrokątny, prostokątny czy rozwartokątny,
  - wyjaśnisz, dlaczego wystarczy sprawdzić kąt naprzeciw najdłuższego boku.
keywords: [twierdzenie cosinusów, twierdzenie odwrotne do twierdzenia Pitagorasa, trójkąt ostrokątny, trójkąt prostokątny, trójkąt rozwartokątny, najdłuższy bok, największy kąt]
---

## Trzy sznurki i pomiary bez wchodzenia na przeszkodę

Starożytni mierniczowie wyznaczali kąt prosty sznurem z węzłami: trójkąt o bokach $3$, $4$ i $5$ ma kąt prosty. Dziś z podobnych obliczeń korzystają budowlańcy sprawdzający prostopadłość ścian, geodeci wyznaczający szerokość jeziora z jednego brzegu oraz programiści robotów i nawigacji.

A co, jeśli trzeci bok ma długość $6$ albo $4$ zamiast $5$? Wtedy kąt naprzeciw niego nie jest prosty – może być ostry albo rozwarty. Na tej lekcji poznasz **twierdzenie cosinusów**, które działa jak twierdzenie Pitagorasa dla każdego trójkąta, pozwala policzyć dowolny bok lub kąt oraz rozpoznać rodzaj trójkąta z samych długości boków.

```recap
title: Zanim zaczniesz – przypomnij sobie cosinus, Pitagorasa i kwadrat różnicy
prompt: Wybierz kartę, aby odświeżyć wiadomości potrzebne do wyprowadzenia i stosowania twierdzenia cosinusów.
tabs:
  - label: Cosinus kątów 0°–180°
    text: 'Dla kąta ostrego $\cos\gamma > 0$, dla kąta prostego $\cos 90^\circ = 0$, a dla kąta rozwartego $\cos\gamma < 0$. Wartość cosinusa jednoznacznie wskazuje rodzaj kąta.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/trygonometria-kata-rozwartego
    linkLabel: Wróć do trygonometrii kąta rozwartego
  - label: Twierdzenie Pitagorasa
    text: 'W trójkącie prostokątnym kwadrat długości przeciwprostokątnej jest równy sumie kwadratów długości przyprostokątnych: $a^2 + b^2 = c^2$.'
    link: /lekcja/pp2026-sp-8-matematyka/pitagoras-skad-ten-wzor
    linkLabel: Wróć do twierdzenia Pitagorasa
  - label: Wzory skróconego mnożenia
    text: 'W wyprowadzeniu skorzystamy z kwadratu różnicy: $(b - x)^2 = b^2 - 2bx + x^2$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Wróć do wzorów skróconego mnożenia
```

## Większy kąt – dłuższy bok

Zanim zaczniemy liczyć, jedna obserwacja. Weź dwa patyki połączone zawiasem. Im szerzej rozchylisz zawias, tym dalej są od siebie ich końce. Gdy rośnie kąt między patykami, rośnie też odcinek łączący ich końce – bok, który leży naprzeciw tego kąta.

To samo dotyczy kątów jednego trójkąta: naprzeciw dłuższego boku leży większy kąt – i odwrotnie. Oto uzasadnienie.

```steps
title: Dlaczego naprzeciw dłuższego boku leży większy kąt
steps:
  - text: 'W trójkącie $ABC$ niech bok $BC$ będzie dłuższy od boku $AC$. Pokażemy, że kąt przy $A$ (naprzeciw $BC$) jest większy od kąta przy $B$ (naprzeciw $AC$).'
  - text: 'Na boku $CB$ zaznacz punkt $D$ tak, żeby $|CD| = |CA|$. Punkt $D$ leży między $C$ i $B$, bo $|CA| < |CB|$.'
  - text: 'Trójkąt $ACD$ jest równoramienny, więc kąty przy podstawie $AD$ są równe: $\sphericalangle CAD = \sphericalangle CDA$.'
  - text: 'Kąt $CAB$ jest większy od kąta $CAD$, bo półprosta $AD$ leży wewnątrz kąta $CAB$.'
  - text: 'Kąt $CDA$ to **kąt zewnętrzny** trójkąta $ABD$ przy wierzchołku $D$ (czyli kąt przyległy do kąta wewnętrznego $ADB$, utworzony przez przedłużenie boku). Jest równy sumie dwóch pozostałych kątów wewnętrznych tego trójkąta, więc jest większy od kąta przy $B$.'
  - title: Wniosek
    text: '$\sphericalangle CAB > \sphericalangle CAD = \sphericalangle CDA > \sphericalangle ABC$. Kąt naprzeciw dłuższego boku jest większy. Stąd także odwrotnie: naprzeciw większego kąta leży dłuższy bok – gdyby leżał tam bok krótszy albo równy, kąt byłby mniejszy albo równy.'
done: Rozumiem
```

```callout
kind: zapamietaj
title: Kąty i boki trójkąta
text: 'W trójkącie naprzeciw większego kąta leży dłuższy bok – i odwrotnie: naprzeciw dłuższego boku leży większy kąt. Największy kąt leży więc zawsze naprzeciw najdłuższego boku.'
```

Stąd ważny wniosek. Trójkąt może mieć najwyżej jeden kąt prosty albo rozwarty, bo suma kątów to $180^\circ$. Jeśli taki kąt jest, to jest największy – więc leży naprzeciw najdłuższego boku. **O rodzaju trójkąta decyduje kąt naprzeciw najdłuższego boku.**

## Twierdzenie cosinusów

Wróć do zawiasu z dwoma ramionami o stałych długościach $a$ i $b$ oraz kątem $\gamma$ między nimi. Gdy $\gamma = 90^\circ$, długość trzeciego boku $c$ daje **twierdzenie Pitagorasa**: $c^2 = a^2 + b^2$. Gdy przymykasz zawias (kąt ostry, $\cos\gamma > 0$), bok $c$ maleje, więc od $a^2 + b^2$ odejmujemy dodatnią poprawkę $2ab\cos\gamma$. Gdy rozchylasz zawias szerzej niż $90^\circ$ (kąt rozwarty, $\cos\gamma < 0$), minus przed ujemnym cosinusem daje plus i $c^2$ staje się większe niż $a^2 + b^2$.

Tę wspólną regułę nazywamy **twierdzeniem cosinusów** – uogólnieniem twierdzenia Pitagorasa na dowolny trójkąt (ostro-, prosto- i rozwartokątny).

```callout
kind: definicja
title: Twierdzenie cosinusów
text: |
  W trójkącie o bokach $a$, $b$, $c$, w którym $\gamma$ jest kątem między bokami $a$ i $b$ (czyli kątem naprzeciw boku $c$):

  $$
  c^2 = a^2 + b^2 - 2ab\cos\gamma
  $$

  Dla $\gamma = 90^\circ$ jest $\cos\gamma = 0$ i wzór staje się twierdzeniem Pitagorasa.
```

Przetestuj tę poprawkę na żywo w scenie poniżej, obracając ramię zawiasu, a następnie sprawdź krótkie wyprowadzenie z wysokością.

```scene
model: matematyka/trojkat-sinusow-i-cosinusow
title: Zawias – trzeci bok a kąt między dwoma danymi
caption: 'Przeciągnij wierzchołek B albo przesuń suwak kąta γ. Przerywany trójkąt to ustawienie pod kątem prostym. Pasek pod rysunkiem porównuje c² z a² + b².'
height: 480
params: { tryb: zawias, a: 5, b: 8 }
controls:
  - { id: gamma, label: Kąt γ, type: slider, min: 5, max: 175, step: 5, value: 90, unit: '°' }
  - { id: wysokosc, label: 'Wysokość h i odcinek x = a·cos γ', type: toggle, value: false }
steps:
  - title: Kąt prosty – Pitagoras
    text: 'Boki $a = 5$ i $b = 8$ pod kątem $90^\circ$: $c^2 = 25 + 64 = 89$.'
    focus: pitagoras
    state: { gamma: 90, wysokosc: false }
  - title: Zawias się domyka
    text: 'Przy $\gamma = 60^\circ$ koniec $B$ zbliża się do $A$, bok $c$ jest krótszy. Wartość $c^2$ jest mniejsza od $89$ o $2 \cdot 5 \cdot 8 \cdot \cos 60^\circ = 40$: $c^2 = 49$, $c = 7$.'
    focus: poprawka
    state: { gamma: 60, wysokosc: false }
  - title: Zawias się rozchyla
    text: 'Przy $\gamma = 120^\circ$ bok $c$ jest dłuższy niż w trójkącie prostokątnym. Cosinus kąta rozwartego jest ujemny, więc poprawka zmienia znak: $c^2 = 89 + 40 = 129$.'
    focus: poprawka
    state: { gamma: 120, wysokosc: false }
  - title: Skąd się bierze poprawka
    text: 'Wysokość $h$ z wierzchołka $B$ odcina na boku $b$ odcinek $x = a\cos\gamma$. Z dwóch trójkątów prostokątnych wychodzi $c^2 = a^2 + b^2 - 2bx$, a $2bx = 2ab\cos\gamma$.'
    focus: wysokosc
    state: { gamma: 60, wysokosc: true }
  - title: Kąt rozwarty – spodek za bokiem
    text: 'Teraz wysokość pada na przedłużenie boku $CA$, a $x = a\cos\gamma$ jest ujemne. Ten sam wzór daje większe $c^2$.'
    focus: wysokosc
    state: { gamma: 120, wysokosc: true }
parts:
  - id: bok-a
    name: Bok a
    text: 'Ramię zawiasu o stałej długości – obraca się wokół $C$.'
  - id: bok-b
    name: Bok b
    text: 'Drugie ramię zawiasu, nieruchome.'
  - id: bok-c
    name: Bok c
    text: 'Zamyka trójkąt i leży naprzeciw kąta $\gamma$.'
  - id: kat
    name: Kąt γ
    text: 'Kąt między bokami $a$ i $b$.'
  - id: pitagoras
    name: Trójkąt prostokątny
    text: 'Punkt odniesienia: dla $\gamma = 90^\circ$ jest $c^2 = a^2 + b^2$.'
  - id: wysokosc
    name: Wysokość h i odcinek x
    text: 'Wysokość dzieli trójkąt na dwa trójkąty prostokątne – z nich wynika twierdzenie cosinusów.'
  - id: poprawka
    name: Poprawka −2ab·cos γ
    text: 'O tyle $c^2$ różni się od $a^2 + b^2$. Ujemna dla kąta ostrego, dodatnia dla rozwartego.'
```

```derivation
title: Skąd wzór – rachunek z wysokością
intro: 'Wysokość $h$ opuszczona z wierzchołka $B$ dzieli trójkąt na dwa trójkąty prostokątne. Przy kącie ostrym $\gamma$ spodek wysokości odcina na boku $b$ odcinek $x = a\cos\gamma$, a reszta boku to $b - x$.'
steps:
  - eq: 'c^2 = h^2 + (b - x)^2'
    op: 'Z pierwszego trójkąta: $h^2 = a^2 - x^2$'
    why: 'Trójkąt z przeciwprostokątną $a$ i przyprostokątnymi $h$ oraz $x$ – twierdzenie Pitagorasa.'
  - eq: 'c^2 = a^2 - x^2 + b^2 - 2bx + x^2'
    op: 'Redukujemy $x^2$'
  - eq: 'c^2 = a^2 + b^2 - 2bx'
    op: 'Wstawiamy $x = a\cos\gamma$'
  - eq: 'c^2 = a^2 + b^2 - 2ab\cos\gamma'
result: 'Dla kąta rozwartego spodek wysokości leży na przedłużeniu boku, ale rachunek jest taki sam – wtedy $x = a\cos\gamma$ jest ujemne.'
```

```derivation
title: Przykład 1 – trzeci bok
task: 'a = 7, \quad b = 8, \quad \gamma = 120^\circ'
idea: 'Znamy dwa boki i kąt między nimi, więc trzeci bok liczymy z twierdzenia cosinusów. Przyda się $\cos 120^\circ = -\frac{1}{2}$.'
steps:
  - eq: 'c^2 = 7^2 + 8^2 - 2 \cdot 7 \cdot 8 \cdot \cos 120^\circ'
    op: 'Wstawiamy $\cos 120^\circ = -\frac{1}{2}$'
  - eq: 'c^2 = 49 + 64 + 56 = 169'
    op: 'Wyciągamy pierwiastek'
  - eq: 'c = 13'
final: 'c = 13'
result: 'Bok $13$ leży naprzeciw kąta rozwartego – i rzeczywiście jest najdłuższy.'
```

## Rodzaj trójkąta z długości boków

Ze względu na kąty wyróżniamy trzy rodzaje trójkątów: **trójkąt ostrokątny** (wszystkie trzy kąty są mniejsze niż $90^\circ$), **trójkąt prostokątny** (ma jeden kąt równy $90^\circ$) oraz **trójkąt rozwartokątny** (ma jeden kąt większy niż $90^\circ$). Pamiętaj też o **nierówności trójkąta**: z trzech odcinków w ogóle da się zbudować trójkąt tylko wtedy, gdy suma dwóch krótszych jest większa od najdłuższego ($a + b > c$).

Przekształć teraz twierdzenie cosinusów tak, żeby wyznaczyć cosinus największego kąta $\gamma$ (leżącego naprzeciw najdłuższego boku $c$):

$$
\cos\gamma = \frac{a^2 + b^2 - c^2}{2ab}
$$

Mianownik $2ab$ jest zawsze dodatni, więc znak cosinusa zależy wyłącznie od licznika $a^2 + b^2 - c^2$. Gdy $a^2 + b^2 = c^2$, dostajemy $\cos\gamma = 0$, czyli $\gamma = 90^\circ$ – to właśnie **twierdzenie odwrotne do twierdzenia Pitagorasa** (jeśli suma kwadratów dwóch boków równa się kwadratowi trzeciego, trójkąt jest prostokątny).

```callout
kind: zapamietaj
title: Rodzaj trójkąta z długości boków
text: |
  Niech $c$ będzie **najdłuższym** bokiem trójkąta o bokach $a$, $b$, $c$ (spełniających $a + b > c$).

  - $c^2 < a^2 + b^2$ – trójkąt **ostrokątny** ($\cos\gamma > 0$),
  - $c^2 = a^2 + b^2$ – trójkąt **prostokątny** ($\cos\gamma = 0$, twierdzenie odwrotne do twierdzenia Pitagorasa),
  - $c^2 > a^2 + b^2$ – trójkąt **rozwartokątny** ($\cos\gamma < 0$).
```

Dlaczego wystarczy sprawdzić tylko ten jeden kąt? Kąty naprzeciw krótszych boków są mniejsze od kąta naprzeciw najdłuższego. Jeśli największy kąt jest ostry, to dwa pozostałe też są ostre. Sprawdź to na różnych trójkach boków w scenie poniżej.

```scene
model: matematyka/pitagoras-ukladanka
title: Ostry, prosty czy rozwarty?
caption: 'Ustaw trzy boki. Scena wybiera najdłuższy z nich i porównuje jego kwadrat z sumą kwadratów dwóch pozostałych.'
height: 470
params: { tryb: odwrotne }
controls:
  - { id: a, label: Bok pierwszy, type: slider, min: 1, max: 12, step: 1, value: 6 }
  - { id: b, label: Bok drugi, type: slider, min: 1, max: 12, step: 1, value: 8 }
  - { id: c, label: Bok trzeci, type: slider, min: 1, max: 12, step: 1, value: 10 }
steps:
  - title: Prostokątny
    text: 'Boki $6$, $8$, $10$: $36 + 64 = 100 = 10^2$. Kąt naprzeciw najdłuższego boku jest prosty.'
    state: { a: 6, b: 8, c: 10, pokaz: 2 }
  - title: Najdłuższy bok krótszy – kąt ostry
    text: 'Boki $6$, $8$, $9$: $36 + 64 = 100 > 81$. Kąt naprzeciw boku $9$ jest ostry, więc wszystkie kąty są ostre – trójkąt ostrokątny.'
    state: { a: 6, b: 8, c: 9, pokaz: 2 }
  - title: Najdłuższy bok dłuższy – kąt rozwarty
    text: 'Boki $6$, $8$, $11$: $36 + 64 = 100 < 121$. Kąt naprzeciw boku $11$ jest rozwarty – trójkąt rozwartokątny.'
    state: { a: 6, b: 8, c: 11, pokaz: 2 }
  - title: Kolejność nie ma znaczenia
    text: 'Boki podano jako $9$, $4$, $7$. Najdłuższy jest $9$ – choć stoi na początku. Porównujemy $4^2 + 7^2 = 65$ z $9^2 = 81$.'
    state: { a: 9, b: 4, c: 7, pokaz: 2 }
  - title: Twoja kolej
    text: 'Zostaw boki $6$ i $8$ i zmieniaj trzeci. Przy jakich długościach trójkąt jest ostrokątny? Pamiętaj, że trójkąt musi w ogóle istnieć.'
    state: { a: 6, b: 8, c: 5, pokaz: 2 }
parts:
  - id: trojkat
    name: Trójkąt
    text: 'Kąt badamy naprzeciw najdłuższego boku.'
  - id: kwadrat-a
    name: Kwadrat na pierwszym krótszym boku
    text: 'Jego pole to kwadrat długości boku.'
  - id: kwadrat-b
    name: Kwadrat na drugim krótszym boku
    text: 'Jego pole dodajemy do pola pierwszego kwadratu.'
  - id: kwadrat-c
    name: Kwadrat na najdłuższym boku
    text: 'Porównujemy go z sumą dwóch pozostałych kwadratów.'
  - id: rachunek
    name: Rachunek
    text: 'Suma kwadratów dwóch krótszych boków porównana z kwadratem najdłuższego.'
```

```derivation
title: Przykład 2 – rodzaj trójkąta i jego największy kąt
task: 'a = 3, \quad b = 5, \quad c = 7'
idea: 'Najdłuższy bok to $7$. Porównujemy $7^2$ z $3^2 + 5^2$, a potem z twierdzenia cosinusów liczymy kąt naprzeciw boku $7$.'
steps:
  - eq: '3^2 + 5^2 = 34 < 49 = 7^2'
    op: 'Trójkąt jest rozwartokątny. Liczymy cosinus kąta naprzeciw boku $7$'
  - eq: '\cos\gamma = \frac{9 + 25 - 49}{2 \cdot 3 \cdot 5} = \frac{-15}{30} = -\frac{1}{2}'
    op: 'Odczytujemy kąt z przedziału $(0^\circ; 180^\circ)$'
    why: 'Na tym przedziale każda wartość cosinusa odpowiada dokładnie jednemu kątowi, a $\cos 120^\circ = -\frac{1}{2}$.'
  - eq: '\gamma = 120^\circ'
final: '\gamma = 120^\circ'
result: 'Trójkąt o bokach $3$, $5$, $7$ jest rozwartokątny, a jego największy kąt ma $120^\circ$.'
```

## Ćwiczenia

```reveal
title: Zadanie 1 – rozpoznaj trójkąt
prompt: 'Określ rodzaj trójkąta o bokach: a) $8$, $15$, $17$, b) $7$, $9$, $12$, c) $5$, $6$, $7$.'
hint: 'Najpierw wskaż najdłuższy bok.'
parts:
  - label: 'a)'
    task: '8^2 + 15^2 \ \text{i} \ 17^2'
    steps:
      - eq: '64 + 225 = 289 = 17^2'
    final: '\text{trójkąt prostokątny}'
  - label: 'b)'
    task: '7^2 + 9^2 \ \text{i} \ 12^2'
    steps:
      - eq: '49 + 81 = 130 < 144 = 12^2'
    final: '\text{trójkąt rozwartokątny}'
  - label: 'c)'
    task: '5^2 + 6^2 \ \text{i} \ 7^2'
    steps:
      - eq: '25 + 36 = 61 > 49 = 7^2'
    final: '\text{trójkąt ostrokątny}'
```

```reveal
title: Zadanie 2 – odległość między drzewami
prompt: 'Z punktu $O$ widać dwa drzewa: $A$ w odległości $50\ \text{m}$ i $B$ w odległości $80\ \text{m}$. Kąt $AOB$ ma $60^\circ$. Oblicz odległość między drzewami.'
hint: 'Znasz dwa boki trójkąta $AOB$ i kąt między nimi.'
idea: 'Twierdzenie cosinusów dla boku $AB$, który leży naprzeciw kąta $60^\circ$. Przyda się $\cos 60^\circ = \frac{1}{2}$.'
steps:
  - eq: '|AB|^2 = 50^2 + 80^2 - 2 \cdot 50 \cdot 80 \cdot \frac{1}{2}'
    op: 'Liczymy'
  - eq: '|AB|^2 = 2500 + 6400 - 4000 = 4900'
    op: 'Wyciągamy pierwiastek'
  - eq: '|AB| = 70'
final: '|AB| = 70\ \text{m}'
```

```reveal
title: Zadanie 3 – kolejność boków
prompt: 'W trójkącie $ABC$ kąt przy wierzchołku $A$ ma $50^\circ$, a przy wierzchołku $B$ – $70^\circ$. Uporządkuj boki trójkąta od najkrótszego do najdłuższego.'
hint: 'Oblicz trzeci kąt. Każdy bok leży naprzeciw jednego kąta.'
idea: 'Kąt przy $C$ ma $180^\circ - 50^\circ - 70^\circ = 60^\circ$. Naprzeciw $A$ leży bok $BC$, naprzeciw $B$ – bok $AC$, naprzeciw $C$ – bok $AB$.'
steps:
  - eq: '50^\circ < 60^\circ < 70^\circ'
    op: 'Krótszy bok leży naprzeciw mniejszego kąta'
  - eq: '|BC| < |AB| < |AC|'
final: '|BC| < |AB| < |AC|'
```

```reveal
title: Zadanie 4 – czy kąt jest rozwarty?
prompt: 'Boki trójkąta mają długości $5$, $7$ i $9$. Czy trójkąt ma kąt rozwarty? Oblicz cosinus jego największego kąta.'
idea: 'Największy kąt leży naprzeciw boku $9$. Znak cosinusa rozstrzyga, czy jest rozwarty.'
steps:
  - eq: '\cos\gamma = \frac{5^2 + 7^2 - 9^2}{2 \cdot 5 \cdot 7}'
    op: 'Liczymy licznik i mianownik'
  - eq: '\cos\gamma = \frac{25 + 49 - 81}{70} = \frac{-7}{70} = -\frac{1}{10}'
final: '\cos\gamma = -0{,}1 < 0'
result: 'Cosinus jest ujemny, więc największy kąt jest rozwarty (ma trochę ponad $95^\circ$). Trójkąt jest rozwartokątny.'
```

## Sprawdź się

```quiz
title: Rodzaj trójkąta i twierdzenie cosinusów
questions:
  - question: 'Trójkąt o bokach $7$, $24$, $25$ jest:'
    options:
      - text: 'prostokątny'
        correct: true
        feedback: '$49 + 576 = 625 = 25^2$.'
      - text: 'ostrokątny'
        feedback: 'Policz $7^2 + 24^2$ i porównaj z $25^2$.'
      - text: 'rozwartokątny'
        feedback: 'Suma kwadratów krótszych boków jest równa kwadratowi najdłuższego.'
  - question: 'Trójkąt o bokach $4$, $5$, $6$ jest:'
    options:
      - text: 'ostrokątny'
        correct: true
        feedback: '$16 + 25 = 41 > 36$, więc kąt naprzeciw boku $6$ jest ostry – i pozostałe też.'
      - text: 'prostokątny'
        feedback: '$4^2 + 5^2 = 41$, a $6^2 = 36$ – liczby są różne.'
      - text: 'rozwartokątny'
        feedback: 'Kwadrat najdłuższego boku jest mniejszy od sumy kwadratów pozostałych.'
  - question: 'Trójkąt o bokach $2$, $3$, $4$ jest:'
    options:
      - text: 'rozwartokątny'
        correct: true
        feedback: '$4 + 9 = 13 < 16$.'
      - text: 'ostrokątny'
        feedback: 'Porównaj kwadrat najdłuższego boku, $16$, z sumą $4 + 9$.'
      - text: 'prostokątny'
        feedback: '$13 \neq 16$.'
  - question: 'Dwa boki trójkąta mają długości $2$ i $3$, a kąt między nimi $60^\circ$. Trzeci bok ma długość:'
    options:
      - text: '$\sqrt{7}$'
        correct: true
        feedback: '$c^2 = 4 + 9 - 2 \cdot 2 \cdot 3 \cdot \frac{1}{2} = 7$.'
      - text: '$\sqrt{13}$'
        feedback: 'To wynik dla kąta prostego. Przy $60^\circ$ trzeba odjąć $2ab\cos\gamma = 6$.'
      - text: '$\sqrt{19}$'
        feedback: 'Poprawkę dodaje się tylko dla kąta rozwartego. Tu $\cos 60^\circ > 0$, więc odejmujemy.'
  - question: 'Kąty trójkąta mają $40^\circ$, $60^\circ$ i $80^\circ$. Najdłuższy bok leży naprzeciw kąta:'
    options:
      - text: '$80^\circ$'
        correct: true
        feedback: 'Naprzeciw największego kąta leży najdłuższy bok.'
      - text: '$40^\circ$'
        feedback: 'Naprzeciw najmniejszego kąta leży najkrótszy bok.'
      - text: '$60^\circ$'
        feedback: 'Kąt $60^\circ$ nie jest największy.'
```

## Podsumowanie

- W trójkącie naprzeciw większego kąta leży dłuższy bok, a największy kąt leży naprzeciw najdłuższego boku.
- Twierdzenie cosinusów: $c^2 = a^2 + b^2 - 2ab\cos\gamma$, gdzie $\gamma$ to kąt między bokami $a$ i $b$. Dla $\gamma = 90^\circ$ to twierdzenie Pitagorasa.
- Z twierdzenia cosinusów obliczysz trzeci bok (z dwóch boków i kąta między nimi) albo kąt (z trzech boków).
- O rodzaju trójkąta decyduje kąt naprzeciw najdłuższego boku $c$: $c^2 < a^2 + b^2$ – ostrokątny, $c^2 = a^2 + b^2$ – prostokątny, $c^2 > a^2 + b^2$ – rozwartokątny.
