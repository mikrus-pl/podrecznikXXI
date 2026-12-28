---
title: "Sinus, cosinus i tangens kąta ostrego"
requirements: ["VII.1", "VII.2", "VII.4"]
minutes: 45
status: szkic
goals:
  - 'zrozumiesz, dlaczego stosunki boków w trójkącie prostokątnym zależą wyłącznie od miary kąta ostrego α, a nie od wielkości trójkąta,'
  - 'poprawnie nazwiesz boki trójkąta względem wybranego kąta ostrego i wyznaczysz sin α, cos α oraz tg α,'
  - 'wyprowadzisz i zastosujesz jedynkę trygonometryczną (sin² α + cos² α = 1) oraz związek tg α = sin α / cos α,'
  - 'wyznaczysz dokładne wartości funkcji trygonometrycznych dla kątów 30°, 45° i 60° i wykorzystasz je w praktycznych zadaniach.'
keywords: [sinus, cosinus, tangens, trygonometria, trójkąt prostokątny, jedynka trygonometryczna, kąty 30 45 60 stopni]
---

## Skąd się wzięły te „dziwne nazwy” i co mają wspólnego z rampą?

Wyobraź sobie budowę pochylni (rampy) dla wózków inwalidzkich nachylonej pod **kątem ostrym** $\alpha$ (czyli kątem między $0^\circ$ a $90^\circ$) do poziomego podłoża. Architekt rysuje tę rampę w zeszycie (długość $5\ \text{cm}$), a budowlańcy wylewają ją z betonu przed szkołą (długość $10\ \text{m}$).

Oba **trójkąty prostokątne** (trójkąty zawierające jeden kąt prosty $90^\circ$) – mały z zeszytu i wielki przed szkołą – mają kąt $90^\circ$ oraz ten sam kąt nachylenia $\alpha$. Na mocy cechy **KK** są więc **podobne**! Dlatego każdy **iloraz** (wynik dzielenia) długości dwóch boków, na przykład wysokości rampy przez jej długość, jest identyczny w obu trójkątach i zależy **wyłącznie od kąta $\alpha$**.

Te trzy stałe ilorazy boków matematycy nazwali **funkcjami trygonometrycznymi** kąta ostrego: **sinus** ($\sin\alpha$), **cosinus** ($\cos\alpha$) oraz **tangens** ($\operatorname{tg}\alpha$). To nie żadna magia, lecz wygodne nazwy trzech proporcji boków, na których opiera się budownictwo, nawigacja GPS, grafika 3D oraz fizyka sił i fal. Dzięki nim obliczysz niedostępną wysokość, odległość albo kąt nachylenia z dwóch pomiarów.

```recap
title: Zanim zaczniesz – trzy narzędzia, na których opiera się trygonometria
tabs:
  - label: Trójkąty podobne (cecha KK)
    text: |
      Dwa trójkąty prostokątne o tym samym kącie ostrym $\alpha$ są podobne, więc stosunki odpowiadających sobie boków nie zależą od rozmiaru trójkąta.
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-1
  - label: Twierdzenie Pitagorasa
    text: |
      W trójkącie prostokątnym o przyprostokątnych $a, b$ i przeciwprostokątnej $c$ zachodzi $a^2 + b^2 = c^2$. Z tej równości wyprowadzimy jedynkę trygonometryczną.
    link: /lekcja/pp2026-sp-8-matematyka/pitagoras-skad-ten-wzor
  - label: Pierwiastki i potęgowanie ułamków
    text: |
      W trygonometrii często potęgujemy ułamki, np. $\left(\frac{3}{5}\right)^2 = \frac{9}{25}$, oraz usuwamy pierwiastki $\sqrt{2}$ i $\sqrt{3}$ z mianownika.
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki
```

## Najpierw dobrze nazwij trzy boki trójkąta!

Większość błędów w trygonometrii bierze się z pomylenia dwóch przyprostokątnych (boków tworzących kąt prosty). Zanim policzysz jakikolwiek sinus czy tangens, wybierz konkretny kąt ostry $\alpha$ i wskaż trzy boki względem **tego właśnie kąta**:
1. **Przeciwprostokątna ($c$)** – najdłuższy bok trójkąta, leżący zawsze naprzeciw kąta prostego $90^\circ$ (nigdy nie tworzy kąta prostego!). Ona nigdy nie zmienia nazwy.
2. **Przyprostokątna naprzeciw kąta $\alpha$ ($a$)** – bok, którego w ogóle nie dotyka kąt $\alpha$ (gdy patrzysz z wierzchołka kąta $\alpha$ w głąb trójkąta, widzisz dokładnie ten bok).
3. **Przyprostokątna przy kącie $\alpha$ ($b$)** – ta przyprostokątna, która razem z przeciwprostokątną tworzy ramiona kąta $\alpha$.

```callout
kind: definicja
title: Sinus, cosinus i tangens kąta ostrego α
text: |
  W trójkącie prostokątnym, w którym $c$ to przeciwprostokątna, $a$ to przyprostokątna **naprzeciw** kąta ostrego $\alpha$, a $b$ to przyprostokątna **przy** kącie $\alpha$:

  $$
  \sin\alpha = \frac{a}{c} = \frac{\text{naprzeciw }\alpha}{\text{przeciwprostokątna}}
  $$

  $$
  \cos\alpha = \frac{b}{c} = \frac{\text{przy }\alpha}{\text{przeciwprostokątna}}
  $$

  $$
  \operatorname{tg}\alpha = \frac{a}{b} = \frac{\text{naprzeciw }\alpha}{\text{przy }\alpha}
  $$
```

Zauważ trzy ważne własności wynikające z tych definicji:
- Ponieważ w trójkącie prostokątnym każda przyprostokątna jest **krótsza** od przeciwprostokątnej ($a < c$ oraz $b < c$), dla każdego kąta ostrego $\alpha$ zarówno $\sin\alpha$, jak i $\cos\alpha$ są **zawsze mniejsze od $1$** ($0 < \sin\alpha < 1$ i $0 < \cos\alpha < 1$). Jeśli w zadaniu wyjdzie Ci $\sin\alpha = 1{,}4$, wiesz od razu, że w rachunku jest błąd!
- **Tangens** jest ilorazem dwóch przyprostokątnych, więc może być mniejszy od $1$, równy $1$ (gdy $a = b$, czyli dla kąta $45^\circ$), a nawet dowolnie duży (np. $\operatorname{tg} 80^\circ \approx 5{,}67$).
- Dla drugiego kąta ostrego $\beta = 90^\circ - \alpha$ przyprostokątne zamieniają się rolami, więc $\sin\beta = \cos\alpha$ oraz $\cos\beta = \sin\alpha$ (np. $\sin 30^\circ = \cos 60^\circ$).

Sprawdź teraz w interaktywnej scenie, że powiększanie trójkąta nie zmienia ilorazów, a zmiana kąta albo przejście do kąta $\beta$ od razu je modyfikuje.

```scene
model: matematyka/trygonometria-trojkata
title: Trójkąt rośnie, ilorazy stoją
caption: 'Suwak α zmienia kąt, suwak k – wielkość trójkąta (przeciwprostokątna $c = 4 \cdot k$). Przerywany trójkąt to ten sam kąt w skali $k = 1$. Przyciski u góry ustawiają $30^\circ$, $45^\circ$ i $60^\circ$.'
height: 480
controls:
  - { id: alfa, label: 'Kąt α', type: slider, min: 15, max: 75, step: 1, value: 30, unit: '°' }
  - { id: k, label: Skala k, type: slider, min: 0.5, max: 2.5, step: 0.1, value: 1.5 }
  - id: kat
    label: Nazywam boki od kąta
    type: choice
    value: alfa
    options:
      - { value: alfa, label: α }
      - { value: beta, label: β }
  - { id: wzorzec, label: 'Wzorzec k = 1', type: toggle, value: true }
steps:
  - title: Trzy boki, jeden kąt
    text: 'Wybierz kąt ostry $\alpha$. **Przeciwprostokątna** leży naprzeciw kąta prostego. Przyprostokątna, której $\alpha$ nie dotyka, leży **naprzeciw** $\alpha$, a druga leży **przy** $\alpha$.'
    state: { alfa: 30, k: 1.5, kat: alfa, liczby: false }
  - title: Sinus – naprzeciw przez przeciwprostokątną
    text: 'Podziel bok naprzeciw $\alpha$ przez przeciwprostokątną: $\frac{3}{6} = 0{,}5$. To jest $\sin 30^\circ$.'
    state: { alfa: 30, k: 1.5, kat: alfa, pokaz: sin, jedynka: false }
  - title: Cosinus i tangens
    text: '**Cosinus** to bok przy $\alpha$ przez przeciwprostokątną, a **tangens** – bok naprzeciw przez bok przy $\alpha$. Trzy kolory boków, trzy ilorazy.'
    state: { alfa: 30, k: 1.5, kat: alfa, jedynka: false }
  - title: Powiększ trójkąt
    text: 'Skala $k = 2$: każdy bok jest dwa razy dłuższy niż we wzorcu $k = 1$, kąty te same (cecha KK). Licznik i mianownik rosną razem, więc ilorazy się **nie zmieniają**. Przesuń suwak $k$ i sprawdź.'
    state: { alfa: 30, k: 2, kat: alfa, jedynka: false }
  - title: Zmień kąt
    text: 'Dopiero zmiana kąta zmienia ilorazy. Przy $50^\circ$ bok naprzeciw jest dłuższy, więc sinus i tangens rosną, a cosinus maleje.'
    state: { alfa: 50, k: 2, kat: alfa, jedynka: false }
  - title: Jedynka trygonometryczna
    text: 'Dodaj kwadraty sinusa i cosinusa. Z twierdzenia Pitagorasa wychodzi zawsze $1$ – dla każdego kąta i każdej skali.'
    focus: jedynka
    state: { alfa: 50, k: 2, kat: alfa }
  - title: Drugi kąt ostry
    text: 'Patrz teraz z kąta $\beta = 90^\circ - \alpha$. Przyprostokątne zamieniają się rolami: bok naprzeciw $\beta$ to bok przy $\alpha$. Dlatego $\sin 60^\circ = \cos 30^\circ$.'
    state: { alfa: 30, k: 2, kat: beta }
parts:
  - id: przeciwprostokatna
    name: Przeciwprostokątna
    text: 'Najdłuższy bok, naprzeciw kąta prostego. Nie zmienia nazwy, od którego kąta ostrego patrzysz.'
  - id: naprzeciw
    name: Bok naprzeciw kąta
    text: 'Przyprostokątna, której wybrany kąt nie dotyka. Wchodzi do sinusa (z przeciwprostokątną) i do tangensa.'
  - id: przy
    name: Bok przy kącie
    text: 'Przyprostokątna, która razem z przeciwprostokątną tworzy ramiona kąta. Wchodzi do cosinusa i do mianownika tangensa.'
  - id: kat
    name: Kąt ostry
    text: 'Od niego zależą nazwy przyprostokątnych i wartości sin, cos, tg. Przełącz na $\beta$ i patrz, jak nazwy się zamieniają.'
  - id: kat-prosty
    name: Kąt prosty
    text: 'Bez niego nie ma sinusa ani cosinusa z tej lekcji – definicje dotyczą trójkąta prostokątnego.'
  - id: wzorzec
    name: Wzorzec k = 1
    text: 'Trójkąt o tym samym kącie w skali $k = 1$. Oba trójkąty są podobne, więc mają te same ilorazy boków.'
  - id: ilorazy
    name: Sinus, cosinus, tangens
    text: 'Ilorazy liczone z długości boków na rysunku. Dla $30^\circ$, $45^\circ$ i $60^\circ$ w nawiasie wartość dokładna.'
  - id: jedynka
    name: Jedynka trygonometryczna
    text: '$\sin^2\alpha + \cos^2\alpha = \frac{a^2 + b^2}{c^2} = 1$ – to twierdzenie Pitagorasa podzielone przez $c^2$.'
  - id: gotowe
    name: Gotowe kąty
    text: 'Trzy kąty, których wartości warto znać dokładnie: $30^\circ$, $45^\circ$ i $60^\circ$.'
```

## Dwa fundamentalne związki i ich proste dowody

Skoro boki $a, b, c$ tworzą trójkąt prostokątny, spełniają **twierdzenie Pitagorasa** (suma kwadratów przyprostokątnych równa się kwadratowi przeciwprostokątnej): $a^2 + b^2 = c^2$. Zwróć też uwagę na skrócony zapis **$\sin^2\alpha$** – oznacza on kwadrat wartości sinusa, czyli $(\sin\alpha)^2$, a nie sinus kąta $\alpha^2$!

Z twierdzenia Pitagorasa i definicji wynikają dwa kluczowe wzory: **jedynka trygonometryczna** ($\sin^2\alpha + \cos^2\alpha = 1$, gdzie sumują się *kwadraty*, a nie same wartości $\sin\alpha + \cos\alpha$!) oraz wzór na tangens ($\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$):

```derivation
title: 'Dowód jedynki trygonometrycznej'
task: '\sin^2\alpha + \cos^2\alpha = 1'
idea: 'Zapisujemy sinus i cosinus przez boki trójkąta prostokątnego: $a$ naprzeciw kąta $\alpha$, $b$ przy nim, $c$ – przeciwprostokątna. W liczniku pojawi się wtedy $a^2 + b^2$, a to według twierdzenia Pitagorasa jest $c^2$.'
steps:
  - eq: '\sin^2\alpha + \cos^2\alpha'
    op: 'Wstawiamy definicje $\sin\alpha = \frac{a}{c}$ i $\cos\alpha = \frac{b}{c}$'
    why: 'Zapis $\sin^2\alpha$ znaczy $(\sin\alpha)^2$ – kwadrat liczby $\sin\alpha$. Sinus i cosinus to stosunki boków, więc po wstawieniu definicji liczymy na zwykłych ułamkach.'
  - eq: '\left(\frac{a}{c}\right)^2 + \left(\frac{b}{c}\right)^2'
    op: 'Podnosimy ułamki do kwadratu'
    why: 'Kwadrat ułamka to kwadrat licznika przez kwadrat mianownika: $\frac{a}{c} \cdot \frac{a}{c} = \frac{a \cdot a}{c \cdot c}$.'
  - eq: '\frac{a^2}{c^2} + \frac{b^2}{c^2}'
    op: 'Dodajemy ułamki o wspólnym mianowniku'
    why: 'Mianowniki są takie same, więc dodajemy same liczniki – jak w $\frac{1}{5} + \frac{2}{5} = \frac{3}{5}$.'
  - eq: '\frac{a^2 + b^2}{c^2}'
    op: 'Twierdzenie Pitagorasa: $a^2 + b^2 = c^2$'
    why: 'W trójkącie prostokątnym suma kwadratów przyprostokątnych równa się kwadratowi przeciwprostokątnej – licznik zamieniamy więc na $c^2$.'
  - eq: '\frac{c^2}{c^2}'
    op: 'Liczba podzielona przez samą siebie daje $1$ (bo $c \neq 0$)'
final: '\sin^2\alpha + \cos^2\alpha = 1'
result: 'Dla każdego kąta ostrego $\alpha$ zachodzi **jedynka trygonometryczna**: $\sin^2\alpha + \cos^2\alpha = 1$.'
```

```derivation
title: 'Dowód związku tangensa z sinusem i cosinusem'
task: '\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}'
idea: 'Znowu wstawiamy definicje przez boki trójkąta: $\sin\alpha = \frac{a}{c}$, $\cos\alpha = \frac{b}{c}$. W ilorazie przeciwprostokątna $c$ się skróci i zostanie $\frac{a}{b}$ – a to jest definicja tangensa.'
steps:
  - eq: '\frac{\sin\alpha}{\cos\alpha}'
    op: 'Wstawiamy definicje sinusa i cosinusa'
  - eq: '\frac{\sin\alpha}{\cos\alpha} = \frac{\frac{a}{c}}{\frac{b}{c}}'
    op: 'Dzielenie przez ułamek to mnożenie przez jego odwrotność'
    why: 'Dzielenie przez $\frac{b}{c}$ to mnożenie przez $\frac{c}{b}$, bo $\frac{b}{c} \cdot \frac{c}{b} = 1$ – odwrotność cofa mnożenie przez $\frac{b}{c}$.'
  - eq: '\frac{\sin\alpha}{\cos\alpha} = \frac{a}{c} \cdot \frac{c}{b}'
    op: 'Skracamy $c$'
    why: '$c$ stoi raz w liczniku i raz w mianowniku iloczynu, a $\frac{c}{c} = 1$. Skracać wolno, bo $c$ to długość boku, więc $c > 0$.'
  - eq: '\frac{\sin\alpha}{\cos\alpha} = \frac{a}{b}'
    op: 'Rozpoznajemy definicję tangensa'
    why: '$\operatorname{tg}\alpha$ to stosunek przyprostokątnej naprzeciw kąta do przyprostokątnej przy kącie – właśnie $\frac{a}{b}$.'
final: '\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}'
result: 'Zależność zachodzi dla każdego kąta ostrego $\alpha$.'
```

Po co nam te dwa wzory? Dzięki nim, znając wartość **jednej** funkcji dla kąta ostrego $\alpha$, potrafisz wyznaczyć wszystkie pozostałe bez znajomości samego kąta!

### Przykład: Masz sin α = 3/5 – jak wyznaczyć cos α i tg α?

```derivation
title: 'Przykład – $\cos\alpha$ i $\operatorname{tg}\alpha$, gdy $\sin\alpha = \frac{3}{5}$'
idea: 'Z jedynki trygonometrycznej wyznaczamy $\cos\alpha$, a tangens liczymy jako iloraz $\frac{\sin\alpha}{\cos\alpha}$. Kąt jest ostry, więc wszystkie trzy wartości są dodatnie.'
parts:
  - label: 'a)'
    task: '\cos\alpha'
    steps:
      - eq: '\left(\frac{3}{5}\right)^2 + \cos^2\alpha = 1'
        op: 'Kwadrat ułamka: $\left(\frac{3}{5}\right)^2 = \frac{9}{25}$'
        why: 'Wstawiliśmy $\sin\alpha = \frac{3}{5}$ do jedynki $\sin^2\alpha + \cos^2\alpha = 1$. Kwadrat ułamka to kwadrat licznika przez kwadrat mianownika.'
      - eq: '\frac{9}{25} + \cos^2\alpha = 1'
        op: 'Odejmujemy $\frac{9}{25}$ od obu stron'
        why: 'Ta sama liczba odjęta po obu stronach zachowuje równość. Jedynkę zapisujemy jako $\frac{25}{25}$, żeby odjąć ułamki o wspólnym mianowniku.'
      - eq: '\cos^2\alpha = 1 - \frac{9}{25} = \frac{16}{25}'
        op: 'Pierwiastkujemy; dla kąta ostrego $\cos\alpha > 0$'
        why: 'Kwadrat równy $\frac{16}{25}$ mają dwie liczby: $\frac{4}{5}$ i $-\frac{4}{5}$. Cosinus kąta ostrego to stosunek długości boków, więc jest dodatni.'
      - eq: '\cos\alpha = \sqrt{\frac{16}{25}}'
    final: '\cos\alpha = \frac{4}{5}'
  - label: 'b)'
    task: '\operatorname{tg}\alpha'
    steps:
      - eq: '\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha} = \frac{\frac{3}{5}}{\frac{4}{5}}'
        op: 'Mnożymy przez odwrotność mianownika'
        why: 'Dzielenie przez $\frac{4}{5}$ to mnożenie przez $\frac{5}{4}$.'
      - eq: '\operatorname{tg}\alpha = \frac{3}{5} \cdot \frac{5}{4}'
        op: 'Skracamy $5$'
        why: 'Piątka stoi raz w liczniku i raz w mianowniku, a $\frac{5}{5} = 1$.'
    final: '\operatorname{tg}\alpha = \frac{3}{4}'
```

*(Wskazówka: możesz też narysować pomocniczy trójkąt prostokątny o przyprostokątnej $a = 3$ i przeciwprostokątnej $c = 5$. Z twierdzenia Pitagorasa drugi bok wynosi $b = \sqrt{5^2 - 3^2}$, czyli $b = 4$, skąd natychmiast odczytujesz $\cos\alpha = \frac{4}{5}$ i $\operatorname{tg}\alpha = \frac{3}{4}$!)*

## Kąty 30°, 45° i 60° – nie wkuwaj na ślepo, zobacz skąd się biorą!

Dla trzech najważniejszych kątów ostrych dokładne wartości funkcji trygonometrycznych wyprowadzamy w 10 sekund z dwóch znanych figur: z połowy **kwadratu** oraz z połowy **trójkąta równobocznego** (trójkąta o trzech równych bokach i trzech kątach po $60^\circ$). Pamiętaj też, że **usuwanie niewymierności z mianownika** polega na pomnożeniu licznika i mianownika ułamka przez ten sam pierwiastek, aby zniknął on z dołu ułamka bez zmiany wartości.

```derivation
title: 'Wyprowadzenie wartości dla $45^\circ$ (połowa kwadratu)'
intro: 'Przetnij kwadrat o boku $1$ wzdłuż przekątnej. Otrzymujesz trójkąt prostokątny o kątach $45^\circ, 45^\circ, 90^\circ$ i bokach $1, 1, \sqrt{2}$.'
idea: 'W tym trójkącie obie przyprostokątne mają długość $1$, a przeciwprostokątna – przekątna kwadratu – $\sqrt{2}$ (z Pitagorasa: $1^2 + 1^2 = 2$). Wartości funkcji odczytujemy wprost z definicji jako stosunki boków.'
parts:
  - label: '$\sin 45^\circ$ i $\cos 45^\circ$'
    task: '\sin 45^\circ = \cos 45^\circ'
    steps:
      - eq: '\sin 45^\circ = \cos 45^\circ = \frac{1}{\sqrt{2}}'
        op: 'Usuwamy niewymierność: mnożymy licznik i mianownik przez $\sqrt{2}$'
        why: 'Naprzeciw kąta i przy kącie leży bok $1$, więc sinus i cosinus są równe. Mnożymy ułamek przez $\frac{\sqrt{2}}{\sqrt{2}} = 1$ – wartość się nie zmienia, a $\sqrt{2} \cdot \sqrt{2} = 2$ usuwa pierwiastek z mianownika. Tak zapisuje się wyniki w tablicach i na maturze.'
      - eq: '\frac{1 \cdot \sqrt{2}}{\sqrt{2} \cdot \sqrt{2}}'
    final: '\sin 45^\circ = \cos 45^\circ = \frac{\sqrt{2}}{2}'
  - label: '$\operatorname{tg} 45^\circ$'
    task: '\operatorname{tg} 45^\circ'
    steps:
      - eq: '\operatorname{tg} 45^\circ = \frac{1}{1}'
        op: 'Obie przyprostokątne są równe'
        why: 'Tangens to bok naprzeciw kąta podzielony przez bok przy kącie – tu oba mają długość $1$.'
    final: '\operatorname{tg} 45^\circ = 1'
result: 'Obie przyprostokątne są równe, dlatego $\sin 45^\circ = \cos 45^\circ = \frac{\sqrt{2}}{2}$ oraz $\operatorname{tg} 45^\circ = 1$.'
```

```derivation
title: 'Wyprowadzenie wartości dla $30^\circ$ i $60^\circ$ (połowa trójkąta równobocznego)'
intro: 'Przetnij trójkąt równoboczny o boku $2$ wzdłuż wysokości. Otrzymujesz trójkąt prostokątny o kątach $30^\circ, 60^\circ, 90^\circ$, przyprostokątnej $1$ (naprzeciw $30^\circ$) i przeciwprostokątnej $2$.'
idea: 'Wysokość dzieli trójkąt równoboczny na dwie jednakowe połówki: bok $2$ staje się przeciwprostokątną, połowa podstawy $1$ leży naprzeciw kąta $30^\circ$, a wysokość $h$ – naprzeciw $60^\circ$. Gdy znamy trzy boki, funkcje odczytujemy z definicji.'
parts:
  - label: 'Wysokość'
    task: 'h'
    steps:
      - eq: 'h = \frac{2\sqrt{3}}{2}'
        op: 'Skracamy $2$'
        why: 'To wzór na wysokość trójkąta równobocznego $h = \frac{a\sqrt{3}}{2}$ dla $a = 2$. Ten sam wynik daje twierdzenie Pitagorasa w połówce: $h^2 + 1^2 = 2^2$, czyli $h^2 = 3$.'
    final: 'h = \sqrt{3}'
  - label: 'Kąt $30^\circ$'
    steps:
      - text: 'Naprzeciw $30^\circ$ leży bok $1$, przy kącie – wysokość $\sqrt{3}$, przeciwprostokątna ma $2$:'
        eq: '\sin 30^\circ = \frac{1}{2}, \qquad \cos 30^\circ = \frac{\sqrt{3}}{2}'
        op: 'Tangens: bok naprzeciw przez bok przy kącie'
      - eq: '\operatorname{tg} 30^\circ = \frac{1}{\sqrt{3}}'
        op: 'Usuwamy niewymierność: mnożymy licznik i mianownik przez $\sqrt{3}$'
        why: 'Mnożymy przez $\frac{\sqrt{3}}{\sqrt{3}} = 1$, więc wartość się nie zmienia, a w mianowniku $\sqrt{3} \cdot \sqrt{3} = 3$.'
    final: '\operatorname{tg} 30^\circ = \frac{\sqrt{3}}{3}'
  - label: 'Kąt $60^\circ$'
    steps:
      - text: 'Z wierzchołka kąta $60^\circ$ przyprostokątne zamieniają się rolami: naprzeciw leży $\sqrt{3}$, przy kącie leży $1$.'
        eq: '\sin 60^\circ = \frac{\sqrt{3}}{2}, \qquad \cos 60^\circ = \frac{1}{2}'
        op: 'Tangens: bok naprzeciw przez bok przy kącie'
        why: 'Które boki są „naprzeciw”, a które „przy”, zależy od tego, z którego kąta patrzymy – przeciwprostokątna jako jedyna nie zmienia nazwy.'
    final: '\operatorname{tg} 60^\circ = \frac{\sqrt{3}}{1} = \sqrt{3}'
result: 'Wszystkie wartości z poniższej tabeli można w każdej chwili odtworzyć z dwóch rysunków pomocniczych.'
```

| funkcja | $30^\circ$ | $45^\circ$ | $60^\circ$ |
|---|---|---|---|
| $\sin\alpha$ | $\frac{1}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{3}}{2}$ |
| $\cos\alpha$ | $\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{1}{2}$ |
| $\operatorname{tg}\alpha$ | $\frac{\sqrt{3}}{3}$ | $1$ | $\sqrt{3}$ |

Przełączaj w poniższej scenie między kątami $30^\circ$, $45^\circ$ i $60^\circ$, aby utrwalić wygląd obu trójkątów wzorcowych.

```scene
model: matematyka/trygonometria-trojkata
title: Skąd się biorą wartości dla 30°, 45° i 60°
caption: 'Ten sam trójkąt prostokątny, ale tym razem przy $k = 1$ przeciwprostokątna ma długość $2$ (połowa trójkąta równobocznego) albo $\sqrt{2}$ (połowa kwadratu).'
height: 480
params: { c0: 2, kmax: 1.5 }
controls:
  - { id: alfa, label: 'Kąt α', type: slider, min: 15, max: 75, step: 1, value: 30, unit: '°' }
  - { id: k, label: Skala k, type: slider, min: 0.5, max: 1.5, step: 0.1, value: 1 }
  - id: kat
    label: Nazywam boki od kąta
    type: choice
    value: alfa
    options:
      - { value: alfa, label: α }
      - { value: beta, label: β }
steps:
  - title: Połowa trójkąta równobocznego
    text: 'Przeciwprostokątna $2$, bok naprzeciw $30^\circ$ ma długość $1$, a trzeci bok $\sqrt{3} \approx 1{,}73$. Stąd $\sin 30^\circ = \frac{1}{2}$.'
    state: { alfa: 30, k: 1, kat: alfa }
  - title: Ten sam trójkąt, kąt 60°
    text: 'Spójrz z drugiego kąta ostrego. Teraz bok $\sqrt{3}$ leży naprzeciw, więc $\sin 60^\circ = \frac{\sqrt{3}}{2}$ i $\operatorname{tg} 60^\circ = \sqrt{3}$.'
    focus: kat
    state: { alfa: 30, k: 1, kat: beta }
  - title: Połowa kwadratu
    text: 'Kąt $45^\circ$: przyprostokątne są równe ($1$ i $1$), przeciwprostokątna to przekątna kwadratu, $\sqrt{2}$. Sinus i cosinus są równe, a tangens wynosi $1$.'
    state: { alfa: 45, k: 1, kat: alfa, c0: 1.41421356 }
  - title: Inny rozmiar, te same wartości
    text: 'Zmień skalę suwakiem $k$ – długości boków się zmieniają, ale ilorazy i ich wartości dokładne zostają.'
    state: { alfa: 45, k: 1.5, kat: alfa, c0: 1.41421356 }
parts:
  - id: kat
    name: Wybrany kąt
    text: 'Od niego zależą nazwy przyprostokątnych.'
  - id: ilorazy
    name: Wartości dokładne
    text: 'W nawiasie: $\frac{1}{2}$, $\frac{\sqrt{2}}{2}$, $\frac{\sqrt{3}}{2}$, $\frac{\sqrt{3}}{3}$, $1$, $\sqrt{3}$ – odczytane z boków $1, \sqrt{3}, 2$ oraz $1, 1, \sqrt{2}$.'
  - id: gotowe
    name: Gotowe kąty
    text: 'Przyciski ustawiają $30^\circ$, $45^\circ$ i $60^\circ$.'
```

```callout
kind: zapamietaj
title: Błyskawiczny sposób na zapamiętanie tabeli
text: 'Spójrz na wiersz dla **sinusa**: $\frac{\sqrt{1}}{2}, \frac{\sqrt{2}}{2}, \frac{\sqrt{3}}{2}$ (a przecież $\sqrt{1} = 1$, więc $\frac{1}{2}, \frac{\sqrt{2}}{2}, \frac{\sqrt{3}}{2}$!). Wiersz dla **cosinusa** to dokładnie te same trzy liczby zapisane **wspak**: $\frac{\sqrt{3}}{2}, \frac{\sqrt{2}}{2}, \frac{1}{2}$. A **tangens** dzielisz w głowie: $\sin$ przez $\cos$!'
```

## Ćwiczenia praktyczne z życia

```match
title: Połącz zapis z jego dokładną wartością
pairs:
  - { left: '$\sin 30^\circ$', right: '$\frac{1}{2}$' }
  - { left: '$\cos 30^\circ$', right: '$\frac{\sqrt{3}}{2}$' }
  - { left: '$\operatorname{tg} 45^\circ$', right: '$1$' }
  - { left: '$\operatorname{tg} 60^\circ$', right: '$\sqrt{3}$' }
  - { left: '$\sin^2 17^\circ + \cos^2 17^\circ$', right: '$1$' }
```

```reveal
title: 'Zadanie 1: Na jakiej wysokości leci latawiec?'
prompt: 'Dziecko puszcza latawiec na napiętym sznurku o długości $40\ \text{m}$. Sznurek tworzy z poziomą ziemią kąt $60^\circ$. Na jakiej wysokości (nad ręką dziecka) leci latawiec? Przyjmij $\sqrt{3} \approx 1{,}73$.'
hint: 'Narysuj trójkąt prostokątny: sznurek ($40\ \text{m}$) jest przeciwprostokątną, a szukana wysokość $h$ leży **naprzeciw** kąta $60^\circ$. Która funkcja łączy bok naprzeciw kąta z przeciwprostokątną?'
idea: 'Szukana wysokość $h$ leży **naprzeciw** kąta $60^\circ$, a sznurek ($40\ \text{m}$) jest przeciwprostokątną. Bok naprzeciw kąta i przeciwprostokątną łączy sinus.'
steps:
  - eq: '\sin 60^\circ = \frac{h}{40}'
    op: 'Wstawiamy wartość z tabeli: $\sin 60^\circ = \frac{\sqrt{3}}{2}$'
    why: 'Wartość dla $60^\circ$ znamy dokładnie z połowy trójkąta równobocznego – definicja zamienia się w równanie z jedną niewiadomą $h$.'
  - eq: '\frac{\sqrt{3}}{2} = \frac{h}{40}'
    op: 'Mnożymy obie strony przez $40$'
    why: 'Po prawej $h$ jest dzielone przez $40$ – mnożenie przez $40$ cofa to dzielenie. Po lewej $40 \cdot \frac{\sqrt{3}}{2}$, a $40 : 2 = 20$.'
  - eq: 'h = 40 \cdot \frac{\sqrt{3}}{2} = 20\sqrt{3}\ \text{m}'
    op: 'Wstawiamy przybliżenie $\sqrt{3} \approx 1{,}73$'
    why: 'Dokładny wynik $20\sqrt{3}$ trudno sobie wyobrazić – w zadaniu praktycznym chcemy wysokość w metrach jako zwykłą liczbę.'
final: 'h \approx 20 \cdot 1{,}73 = 34{,}6\ \text{m}'
result: 'Latawiec leci na wysokości około **$34{,}6\ \text{m}$** nad ręką dziecka.'
```

```reveal
title: 'Zadanie 2: Zjeżdżalnia nachylona pod kątem 30°'
prompt: 'Wejście do budynku znajduje się na wysokości $1{,}2\ \text{m}$ nad chodnikiem. Wyobraź sobie bardzo stromą zjeżdżalnię nachyloną do podłoża pod kątem $30^\circ$. Jaką długość ma sama zjeżdżalnia (przeciwprostokątna) oraz jak daleko od budynku sięga w poziomie (przyprostokątna przy $30^\circ$)?'
hint: 'Wysokość $1{,}2\ \text{m}$ leży naprzeciw kąta $30^\circ$. Użyj $\sin 30^\circ$, żeby znaleźć przeciwprostokątną $c$, oraz $\operatorname{tg} 30^\circ$ (albo $\cos 30^\circ$), żeby znaleźć długość w poziomie $b$.'
idea: 'Wysokość $1{,}2\ \text{m}$ leży naprzeciw kąta $30^\circ$. Z długością zjeżdżalni (przeciwprostokątną) łączy ją sinus, a z zasięgiem w poziomie (drugą przyprostokątną) – tangens.'
parts:
  - label: 'a) długość zjeżdżalni $c$'
    task: '\sin 30^\circ = \frac{1{,}2}{c}'
    steps:
      - eq: '\sin 30^\circ = \frac{1{,}2}{c}'
        op: 'Wstawiamy $\sin 30^\circ = \frac{1}{2}$'
        why: 'W połowie trójkąta równobocznego bok naprzeciw $30^\circ$ jest zawsze połową przeciwprostokątnej – stąd $\sin 30^\circ = \frac{1}{2}$.'
      - eq: '\frac{1}{2} = \frac{1{,}2}{c}'
        op: 'Mnożymy obie strony przez $2c$'
        why: 'Pozbywamy się obu mianowników naraz: po lewej zostaje $c$, po prawej $2 \cdot 1{,}2$. Wolno, bo $c > 0$.'
      - eq: 'c = 2 \cdot 1{,}2'
    final: 'c = 2{,}4\ \text{m}'
  - label: 'b) zasięg w poziomie $b$'
    task: '\operatorname{tg} 30^\circ = \frac{1{,}2}{b}'
    steps:
      - eq: '\operatorname{tg} 30^\circ = \frac{1{,}2}{b}'
        op: 'Wstawiamy $\operatorname{tg} 30^\circ = \frac{\sqrt{3}}{3}$'
        why: 'Tangens łączy obie przyprostokątne: naprzeciw kąta ($1{,}2\ \text{m}$) i przy kącie ($b$).'
      - eq: '\frac{\sqrt{3}}{3} = \frac{1{,}2}{b}'
        op: 'Mnożymy obie strony przez $3b$'
        why: 'Znikają oba mianowniki: po lewej zostaje $b\sqrt{3}$, po prawej $3 \cdot 1{,}2 = 3{,}6$.'
      - eq: 'b\sqrt{3} = 3{,}6'
        op: 'Dzielimy obie strony przez $\sqrt{3}$'
      - eq: 'b = \frac{3{,}6}{\sqrt{3}}'
        op: 'Usuwamy niewymierność: mnożymy licznik i mianownik przez $\sqrt{3}$'
        why: 'Mnożymy przez $\frac{\sqrt{3}}{\sqrt{3}} = 1$; w mianowniku $\sqrt{3} \cdot \sqrt{3} = 3$, a $3{,}6 : 3 = 1{,}2$.'
      - eq: 'b = \frac{3{,}6\sqrt{3}}{3}'
        note: 'Z połowy trójkąta równobocznego widać to od razu: bok przy $30^\circ$ jest $\sqrt{3}$ razy dłuższy od boku naprzeciw $30^\circ$, a przeciwprostokątna dokładnie $2$ razy dłuższa.'
    final: 'b = 1{,}2\sqrt{3}\ \text{m} \approx 2{,}08\ \text{m}'
result: 'Zjeżdżalnia ma długość **$2{,}4\ \text{m}$**, a w poziomie sięga na **$1{,}2\sqrt{3}\ \text{m} \approx 2{,}08\ \text{m}$**.'
```

```reveal
title: 'Zadanie 3: Jedynka trygonometryczna w akcji'
prompt: 'Kąt $\alpha$ jest ostry oraz $\cos\alpha = \frac{5}{13}$. Oblicz dokładne wartości $\sin\alpha$ oraz $\operatorname{tg}\alpha$.'
hint: 'Podstaw $\cos\alpha = \frac{5}{13}$ do równania $\sin^2\alpha + \cos^2\alpha = 1$, a potem policz $\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$.'
idea: 'Z jedynki trygonometrycznej wyznaczamy $\sin\alpha$, a tangens liczymy jako iloraz $\frac{\sin\alpha}{\cos\alpha}$. Kąt jest ostry, więc wartości są dodatnie.'
parts:
  - label: 'a)'
    task: '\sin\alpha'
    steps:
      - eq: '\sin^2\alpha + \left(\frac{5}{13}\right)^2 = 1'
        op: 'Kwadrat ułamka: $\left(\frac{5}{13}\right)^2 = \frac{25}{169}$'
        why: 'Wstawiliśmy $\cos\alpha = \frac{5}{13}$ do jedynki $\sin^2\alpha + \cos^2\alpha = 1$. Kwadrat ułamka to kwadrat licznika przez kwadrat mianownika.'
      - eq: '\sin^2\alpha + \frac{25}{169} = 1'
        op: 'Odejmujemy $\frac{25}{169}$ od obu stron'
        why: 'Ta sama liczba odjęta po obu stronach zachowuje równość – po lewej zostaje samo $\sin^2\alpha$.'
      - eq: '\sin^2\alpha = 1 - \frac{25}{169}'
        op: 'Zapisujemy $1 = \frac{169}{169}$ i odejmujemy liczniki'
        why: 'Odejmujemy ułamki o wspólnym mianowniku: $169 - 25 = 144$, a to kwadrat liczby $12$.'
      - eq: '\sin^2\alpha = \frac{144}{169}'
        op: 'Pierwiastkujemy; dla kąta ostrego $\sin\alpha > 0$'
        why: 'Kwadrat równy $\frac{144}{169}$ mają $\frac{12}{13}$ i $-\frac{12}{13}$. Sinus kąta ostrego to stosunek długości boków, więc jest dodatni.'
      - eq: '\sin\alpha = \sqrt{\frac{144}{169}}'
    final: '\sin\alpha = \frac{12}{13}'
  - label: 'b)'
    task: '\operatorname{tg}\alpha'
    steps:
      - eq: '\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha} = \frac{\frac{12}{13}}{\frac{5}{13}}'
        op: 'Mnożymy przez odwrotność mianownika i skracamy $13$'
        why: 'Dzielenie przez $\frac{5}{13}$ to mnożenie przez $\frac{13}{5}$. Trzynastka stoi raz w liczniku i raz w mianowniku, a $\frac{13}{13} = 1$.'
      - eq: '\operatorname{tg}\alpha = \frac{12}{13} \cdot \frac{13}{5}'
    final: '\operatorname{tg}\alpha = \frac{12}{5} = 2{,}4'
```

```flashcards
title: Fiszki z trygonometrii kąta ostrego
cards:
  - { front: 'Czym jest $\sin\alpha$ w trójkącie prostokątnym?', back: 'Stosunkiem przyprostokątnej **naprzeciw** kąta $\alpha$ do przeciwprostokątnej ($\frac{a}{c}$).' }
  - { front: 'Czym jest $\cos\alpha$ w trójkącie prostokątnym?', back: 'Stosunkiem przyprostokątnej **przy** kącie $\alpha$ do przeciwprostokątnej ($\frac{b}{c}$).' }
  - { front: 'Czy dla kąta ostrego możliwe jest, żeby $\cos\alpha = \frac{4}{3}$?', back: '**Nie!** Przyprostokątna jest zawsze krótsza od przeciwprostokątnej, więc dla kąta ostrego $\cos\alpha < 1$.' }
  - { front: 'Jak brzmi jedynka trygonometryczna i związek z tangensem?', back: '$\sin^2\alpha + \cos^2\alpha = 1$ oraz $\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$.' }
```

## Sprawdź się

```quiz
title: Sprawdź się – sinus, cosinus i tangens
questions:
  - question: 'W trójkącie prostokątnym przyprostokątne mają długości $6$ i $8$, a przeciwprostokątna ma długość $10$. Ile wynosi sinus kąta leżącego naprzeciw krótszej przyprostokątnej?'
    options:
      - text: '$\frac{3}{5}$'
        correct: true
      - text: '$\frac{4}{5}$'
        feedback: 'Krótsza przyprostokątna ma długość $6$, więc sinus kąta leżącego naprzeciw niej to $\frac{6}{10} = \frac{3}{5}$ ($\frac{4}{5}$ to cosinus tego kąta).'
      - text: '$\frac{3}{4}$'
        feedback: '$\frac{6}{8} = \frac{3}{4}$ to *tangens* tego kąta, natomiast sinus dzielimy przez przeciwprostokątną ($10$).'
      - text: '$\frac{5}{3}$'
        feedback: 'Sinus kąta ostrego jest zawsze mniejszy od $1$ – przeciwprostokątna musi stać w mianowniku!'
  - question: 'Ile wynosi wartość wyrażenia $2\sin 30^\circ + \operatorname{tg} 45^\circ$?'
    options:
      - text: '$2$'
        correct: true
      - text: '$1 + \sqrt{3}$'
        feedback: 'Pamiętaj: $\sin 30^\circ = \frac{1}{2}$ (a nie $\frac{\sqrt{3}}{2}$) oraz $\operatorname{tg} 45^\circ = 1$. Razem $2 \cdot \frac{1}{2} + 1 = 2$.'
      - text: '$1 + \sqrt{2}$'
        feedback: '$\frac{\sqrt{2}}{2}$ to sinus kąta $45^\circ$, a tutaj mamy $\sin 30^\circ = \frac{1}{2}$.'
  - question: 'Kąt $\alpha$ jest ostry i $\sin\alpha = \frac{1}{3}$. Ile wynosi $\cos\alpha$?'
    options:
      - text: '$\frac{2\sqrt{2}}{3}$'
        correct: true
      - text: '$\frac{2}{3}$'
        feedback: 'Uwaga! Do jedynki sumują się kwadraty, więc $\cos^2\alpha = \frac{8}{9}$. Po spierwiastkowaniu i uproszczeniu $\sqrt{8} = 2\sqrt{2}$ dostajemy $\cos\alpha = \frac{2\sqrt{2}}{3}$.'
      - text: '$\frac{8}{9}$'
        feedback: '$\frac{8}{9}$ to wartość $\cos^2\alpha$ – trzeba jeszcze wyciągnąć pierwiastek!'
  - question: 'Dach domu wznosi się na wysokość $3\ \text{m}$ przy połowie rozpiętości dachu (w poziomie) równej $3\sqrt{3}\ \text{m}$. Pod jakim kątem do poziomu nachylony jest dach?'
    options:
      - text: '$30^\circ$'
        correct: true
      - text: '$60^\circ$'
        feedback: 'Tangens kąta nachylenia to iloraz wysokości przez długość w poziomie: $\frac{3}{3\sqrt{3}} = \frac{\sqrt{3}}{3}$, co odpowiada kątowi $30^\circ$ (dla $60^\circ$ tangens wynosi $\sqrt{3}$).'
      - text: '$45^\circ$'
        feedback: 'Dla kąta $45^\circ$ wysokość i długość w poziomie musiałyby być równe.'
  - question: 'Która z poniższych równości jest prawdziwa dla każdego kąta ostrego $\alpha$?'
    options:
      - text: '$\sin^2\alpha = 1 - \cos^2\alpha$'
        correct: true
      - text: '$\sin\alpha + \cos\alpha = 1$'
        feedback: 'Do jedynki sumują się **kwadraty** sinusa i cosinusa! Dla $45^\circ$ suma samych wartości wynosi $\frac{\sqrt{2}}{2} + \frac{\sqrt{2}}{2} = \sqrt{2}$, a nie $1$.'
      - text: '$\operatorname{tg}\alpha = \frac{\cos\alpha}{\sin\alpha}$'
        feedback: 'Odwrotnie! Tangens to zawsze $\frac{\sin\alpha}{\cos\alpha}$.'
```

## Podsumowanie

- Z podobieństwa trójkątów prostokątnych (cecha KK) wynika, że stosunki boków w trójkącie prostokątnym zależą wyłącznie od miary kąta ostrego $\alpha$, a nie od rozmiarów trójkąta.
- Dla kąta ostrego $\alpha$: $\sin\alpha = \frac{\text{naprzeciw}}{\text{przeciwprostokątna}}$, $\cos\alpha = \frac{\text{przy}}{\text{przeciwprostokątna}}$, $\operatorname{tg}\alpha = \frac{\text{naprzeciw}}{\text{przy}}$.
- Dwa fundamentalne związki trygonometryczne to **jedynka trygonometryczna** $\sin^2\alpha + \cos^2\alpha = 1$ oraz $\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$.
- Wartości dla $45^\circ$ odczytujemy z połowy kwadratu ($1, 1, \sqrt{2}$), a dla $30^\circ$ i $60^\circ$ z połowy trójkąta równobocznego ($1, \sqrt{3}, 2$).
- Dla każdego kąta ostrego $0 < \sin\alpha < 1$ oraz $0 < \cos\alpha < 1$, natomiast tangens może przyjmować dowolne wartości dodatnie.
