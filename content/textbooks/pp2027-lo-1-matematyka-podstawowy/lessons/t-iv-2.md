---
title: "Sinus, cosinus i tangens kąta ostrego"
requirements: ["IV.2"]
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

Wyobraź sobie budowę pochylni (rampy) dla wózków inwalidzkich nachylonej pod kątem $\alpha$ do podłoża. Jeden architekt rysuje tę rampę w skali na kartce w zeszycie (długość $5\ \text{cm}$), a budowlańcy wylewają ją z betonu przed szkołą (długość $10\ \text{m}$).

Oba te trójkąty prostokątne – malutki z zeszytu i ogromny przed szkołą – mają kąt prosty $90^\circ$ oraz ten sam kąt nachylenia $\alpha$. Z poprzedniej lekcji wiesz już natychmiast, co to oznacza: na mocy cechy **KK** oba trójkąty są **podobne**!

A skoro są podobne, to iloraz wysokości rampy przez jej długość (i każdy inny iloraz dwóch jej boków) jest **identyczny** zarówno na rysunku w zeszycie, jak i w betonowej rampie przed szkołą! Nie zależy od rozmiaru trójkąta – zależy **wyłącznie od samego kąta $\alpha$**.

Właśnie te trzy stałe ilorazy boków w trójkącie prostokątnym matematycy nazwali: **sinus** ($\sin\alpha$), **cosinus** ($\cos\alpha$) oraz **tangens** ($\operatorname{tg}\alpha$). Nie ma w nich żadnej magii – to po prostu poręczne nazwy dla trzech proporcji boków.

```callout
kind: wskazowka
title: Chcesz przypomnieć sobie działania na pierwiastkach lub znaczenie symbolu sin² α?
text: 'W trygonometrii na każdym kroku pojawiają się ułamki z $\sqrt{2}$ i $\sqrt{3}$ oraz zapis $\sin^2\alpha$ (który oznacza po prostu $(\sin\alpha)^2$, a nie mnożenie!). W razie wątpliwości zajrzyj bez wstydu do lekcji [Potęgi, pierwiastki i łączenie wszystkiego w jednym wzorze](/lekcja/pp2027-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki) albo [Dziwne znaki i litery we wzorach: słownik języka matematyki](/lekcja/pp2027-lo-1-matematyka-podstawowy/podstawy-znaki-i-wzory).'
```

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

## Najpierw dobrze nazwij trzy boki trójkąta!

Większość błędów w trygonometrii bierze się z pomylenia dwóch przyprostokątnych. Zanim policzysz jakikolwiek sinus czy tangens, wybierz konkretny kąt ostry $\alpha$ i wskaż trzy boki względem **tego właśnie kąta**:
1. **Przeciwprostokątna ($c$)** – najdłuższy bok trójkąta, leżący zawsze naprzeciw kąta prostego $90^\circ$. Ona nigdy nie zmienia nazwy.
2. **Przyprostokątna naprzeciw kąta $\alpha$ ($a$)** – bok, którego w ogóle nie dotyka kąt $\alpha$ (gdy „patrzysz” z wierzchołka kąta $\alpha$ w głąb trójkąta, widzisz dokładnie ten bok).
3. **Przyprostokątna przy kącie $\alpha$ ($b$)** – ta przyprostokątna, która razem z przeciwprostokątną tworzy ramiona kąta $\alpha$.

```callout
kind: definicja
title: Sinus, cosinus i tangens kąta ostrego α
text: 'W trójkącie prostokątnym, w którym $c$ to przeciwprostokątna, $a$ to przyprostokątna **naprzeciw** kąta ostrego $\alpha$, a $b$ to przyprostokątna **przy** kącie $\alpha$: $\sin\alpha = \frac{a}{c} = \frac{\text{naprzeciw }\alpha}{\text{przeciwprostokątna}} \qquad \cos\alpha = \frac{b}{c} = \frac{\text{przy }\alpha}{\text{przeciwprostokątna}} \qquad \operatorname{tg}\alpha = \frac{a}{b} = \frac{\text{naprzeciw }\alpha}{\text{przy }\alpha}$.'
```

Zauważ dwie ważne własności, które natychmiast wynikają z tych definicji:
- Ponieważ w trójkącie prostokątnym każda przyprostokątna jest **krótsza** od przeciwprostokątnej ($a < c$ oraz $b < c$), to dla każdego kąta ostrego $\alpha$ zarówno $\sin\alpha$, jak i $\cos\alpha$ są **zawsze mniejsze od $1$** (dokładniej: $0 < \sin\alpha < 1$ i $0 < \cos\alpha < 1$). Jeśli w zadaniu wyjdzie Ci $\sin\alpha = 1{,}4$, od razu wiesz, że w rachunku jest błąd!
- **Tangens** jest ilorazem dwóch przyprostokątnych, więc może być mniejszy od $1$, równy $1$ (gdy $a = b$, czyli dla kąta $45^\circ$), a nawet dowolnie duży (np. $\operatorname{tg} 80^\circ \approx 5{,}67$).
- Dla drugiego kąta ostrego $\beta = 90^\circ - \alpha$ przyprostokątne zamieniają się rolami, więc $\sin\beta = \cos\alpha$ oraz $\cos\beta = \sin\alpha$ (np. $\sin 30^\circ = \cos 60^\circ$).

## Dwa fundamentalne związki i ich proste dowody

Skoro boki $a, b, c$ tworzą trójkąt prostokątny, spełniają **twierdzenie Pitagorasa**: $a^2 + b^2 = c^2$. Z tego jednego równania w dwie linijki wynikają dwa najważniejsze wzory trygonometrii:

1. **Jedynka trygonometryczna:**
   $$
   \sin^2\alpha + \cos^2\alpha = \left(\frac{a}{c}\right)^2 + \left(\frac{b}{c}\right)^2 = \frac{a^2 + b^2}{c^2} = \frac{c^2}{c^2} = \mathbf{1}
   $$
2. **Związek tangensa z sinusem i cosinusem:**
   $$
   \frac{\sin\alpha}{\cos\alpha} = \frac{\frac{a}{c}}{\frac{b}{c}} = \frac{a}{c} \cdot \frac{c}{b} = \frac{a}{b} = \mathbf{\operatorname{tg}\alpha}
   $$

Po co nam te dwa wzory? Dzięki nim, znając wartość **jednej** funkcji dla kąta ostrego $\alpha$, potrafisz wyznaczyć wszystkie pozostałe bez znajomości samego kąta!

### Przykład: Masz sin α = 3/5 – jak wyznaczyć cos α i tg α?
Z jedynki trygonometrycznej:
$$
\left(\frac{3}{5}\right)^2 + \cos^2\alpha = 1 \implies \frac{9}{25} + \cos^2\alpha = 1 \implies \cos^2\alpha = 1 - \frac{9}{25} = \frac{16}{25}
$$
Ponieważ $\alpha$ jest kątem ostrym, $\cos\alpha > 0$, więc:
$$
\cos\alpha = \sqrt{\frac{16}{25}} = \frac{4}{5}
$$
A teraz tangens z drugiego wzoru:
$$
\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha} = \frac{\frac{3}{5}}{\frac{4}{5}} = \frac{3}{5} \cdot \frac{5}{4} = \frac{3}{4}
$$
*(Wskazówka: możesz też narysować pomocniczy trójkąt prostokątny o przyprostokątnej $a = 3$ i przeciwprostokątnej $c = 5$. Z twierdzenia Pitagorasa drugi bok to $b = \sqrt{5^2 - 3^2} = 4$, skąd natychmiast odczytujesz $\cos\alpha = \frac{4}{5}$ i $\operatorname{tg}\alpha = \frac{3}{4}$!)*

## Kąty 30°, 45° i 60° – nie wkuwaj na ślepo, zobacz skąd się biorą!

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

Dla trzech najważniejszych kątów ostrych dokładne wartości funkcji trygonometrycznych wyprowadzamy w 10 sekund z dwóch znanych figur:

- **Kąt $45^\circ$ (połowa kwadratu):** przetnij kwadrat o boku $1$ wzdłuż przekątnej. Dostajesz trójkąt prostokątny o kątach $45^\circ, 45^\circ, 90^\circ$ i bokach $1, 1, \sqrt{2}$. Stąd od razu:
  $$\sin 45^\circ = \cos 45^\circ = \frac{1}{\sqrt{2}} = \frac{\sqrt{2}}{2}, \qquad \operatorname{tg} 45^\circ = \frac{1}{1} = 1$$
- **Kąty $30^\circ$ i $60^\circ$ (połowa trójkąta równobocznego):** przetnij trójkąt równoboczny o boku $2$ wzdłuż wysokości $h = \frac{2\sqrt{3}}{2} = \sqrt{3}$. Dostajesz trójkąt prostokątny o kątach $30^\circ, 60^\circ, 90^\circ$ i bokach: $1$ (naprzeciw $30^\circ$), $\sqrt{3}$ (naprzeciw $60^\circ$) oraz $2$ (przeciwprostokątna). Stąd odczytujesz wszystko z rysunku!

| funkcja | $30^\circ$ | $45^\circ$ | $60^\circ$ |
|---|---|---|---|
| $\sin\alpha$ | $\frac{1}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{3}}{2}$ |
| $\cos\alpha$ | $\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{1}{2}$ |
| $\operatorname{tg}\alpha$ | $\frac{\sqrt{3}}{3}$ | $1$ | $\sqrt{3}$ |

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
answer: 'Bok naprzeciw kąta i przeciwprostokątną łączy **sinus**: $\sin 60^\circ = \frac{h}{40}$. Z tabeli wiemy, że $\sin 60^\circ = \frac{\sqrt{3}}{2}$, więc: $\frac{\sqrt{3}}{2} = \frac{h}{40} \implies h = 40 \cdot \frac{\sqrt{3}}{2} = 20\sqrt{3}\ \text{m} \approx 20 \cdot 1{,}73 = 34{,}6\ \text{m}$. Latawiec leci na wysokości około **$34{,}6\ \text{m}$**.'
```

```reveal
title: 'Zadanie 2: Rampa pod kątem 30° i nachylenie dachu'
prompt: 'Wejście do budynku znajduje się na wysokości $1{,}2\ \text{m}$ nad chodnikiem. Wyobraź sobie bardzo stromą zjeżdżalnię nachyloną do podłoża pod kątem $30^\circ$. Jaką długość ma sama zjeżdżalnia (przeciwprostokątna) oraz jak daleko od budynku sięga w poziomie (przyprostokątna przy $30^\circ$)?'
hint: 'Wysokość $1{,}2\ \text{m}$ leży naprzeciw kąta $30^\circ$. Użyj $\sin 30^\circ$, żeby znaleźć przeciwprostokątną $c$, oraz $\operatorname{tg} 30^\circ$ (albo $\cos 30^\circ$), żeby znaleźć długość w poziomie $b$.'
answer: 'Najpierw długość zjeżdżalni $c$: $\sin 30^\circ = \frac{1{,}2}{c} \implies \frac{1}{2} = \frac{1{,}2}{c} \implies c = 2{,}4\ \text{m}$. Teraz długość w poziomie $b$: $\operatorname{tg} 30^\circ = \frac{1{,}2}{b} \implies \frac{\sqrt{3}}{3} = \frac{1{,}2}{b} \implies b = \frac{3{,}6}{\sqrt{3}} = \frac{3{,}6\sqrt{3}}{3} = 1{,}2\sqrt{3}\ \text{m} \approx 2{,}08\ \text{m}$. (Zauważ, jak prosto to wyszło z połowy trójkąta równobocznego: bok przy $30^\circ$ jest zawsze $\sqrt{3}$ razy dłuższy od boku naprzeciw $30^\circ$, a przeciwprostokątna dokładnie $2$ razy dłuższa!)'
```

```reveal
title: 'Zadanie 3: Jedynka trygonometryczna w akcji'
prompt: 'Kąt $\alpha$ jest ostry oraz $\cos\alpha = \frac{5}{13}$. Oblicz dokładne wartości $\sin\alpha$ oraz $\operatorname{tg}\alpha$.'
hint: 'Podstaw $\cos\alpha = \frac{5}{13}$ do równania $\sin^2\alpha + \cos^2\alpha = 1$, a potem policz $\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$.'
answer: 'Z jedynki trygonometrycznej: $\sin^2\alpha = 1 - \left(\frac{5}{13}\right)^2 = 1 - \frac{25}{169} = \frac{144}{169}$. Ponieważ $\alpha$ jest kątem ostrym, $\sin\alpha > 0$, więc **$\sin\alpha = \frac{12}{13}$**. Teraz tangens: $\operatorname{tg}\alpha = \frac{\frac{12}{13}}{\frac{5}{13}} = \frac{12}{5} = 2{,}4$.'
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
        feedback: 'Uwaga! To kwadraty sumują się do $1$, a nie same wartości! $\cos^2\alpha = 1 - \frac{1}{9} = \frac{8}{9}$, skąd $\cos\alpha = \frac{\sqrt{8}}{3} = \frac{2\sqrt{2}}{3}$.'
      - text: '$\frac{8}{9}$'
        feedback: '$\frac{8}{9}$ to wartość $\cos^2\alpha$ – trzeba jeszcze wyciągnąć pierwiastek!'
  - question: 'Dach domu wznosi się na wysokość $3\ \text{m}$ przy połowie rozpiętości dachu (w poziomie) równej $3\sqrt{3}\ \text{m}$. Pod jakim kątem do poziomu nachylony jest dach?'
    options:
      - text: '$30^\circ$'
        correct: true
      - text: '$60^\circ$'
        feedback: 'Policz tangens kąta nachylenia: $\operatorname{tg}\alpha = \frac{\text{wysokość}}{\text{poziom}} = \frac{3}{3\sqrt{3}} = \frac{1}{\sqrt{3}} = \frac{\sqrt{3}}{3}$, a to jest tangens kąta $30^\circ$ (dla $60^\circ$ byłoby $\sqrt{3}$).'
      - text: '$45^\circ$'
        feedback: 'Dla kąta $45^\circ$ wysokość i długość w poziomie musiałyby być równe.'
  - question: 'Która z poniższych równości jest prawdziwa dla każdego kąta ostrego $\alpha$?'
    options:
      - text: '$\sin^2\alpha = 1 - \cos^2\alpha$'
        correct: true
      - text: '$\sin\alpha + \cos\alpha = 1$'
        feedback: 'Do jedynki sumują się **kwadraty** sinusa i cosinusa! Sprawdź na $45^\circ$: $\frac{\sqrt{2}}{2} + \frac{\sqrt{2}}{2} = \sqrt{2} \neq 1$.'
      - text: '$\operatorname{tg}\alpha = \frac{\cos\alpha}{\sin\alpha}$'
        feedback: 'Odwrotnie! Tangens to zawsze $\frac{\sin\alpha}{\cos\alpha}$.'
```

## Podsumowanie

- Z podobieństwa trójkątów prostokątnych (cecha KK) wynika, że stosunki boków w trójkącie prostokątnym zależą wyłącznie od miary kąta ostrego $\alpha$, a nie od rozmiarów trójkąta.
- Dla kąta ostrego $\alpha$: $\sin\alpha = \frac{\text{naprzeciw}}{\text{przeciwprostokątna}}$, $\cos\alpha = \frac{\text{przy}}{\text{przeciwprostokątna}}$, $\operatorname{tg}\alpha = \frac{\text{naprzeciw}}{\text{przy}}$.
- Dwa fundamentalne związki trygonometryczne to **jedynka trygonometryczna** $\sin^2\alpha + \cos^2\alpha = 1$ oraz $\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$.
- Wartości dla $45^\circ$ odczytujemy z połowy kwadratu ($1, 1, \sqrt{2}$), a dla $30^\circ$ i $60^\circ$ z połowy trójkąta równobocznego ($1, \sqrt{3}, 2$).
- Dla każdego kąta ostrego $0 < \sin\alpha < 1$ oraz $0 < \cos\alpha < 1$, natomiast tangens może przyjmować dowolne wartości dodatnie.
