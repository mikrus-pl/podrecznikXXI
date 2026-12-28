---
title: 'Granice funkcji i granice jednostronne: co dzieje się tuż obok punktu?'
requirements: ["XIII.1"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz intuicyjnie, czym jest granica funkcji w punkcie i dlaczego nie zależy ona od wartości funkcji w samym tym punkcie,
  - obliczysz granice lewostronne i prawostronne funkcji oraz na ich podstawie rozstrzygniesz, czy istnieje granica obustronna,
  - wyznaczysz granice niewłaściwe funkcji w punkcie oraz granice funkcji w plus i minus nieskończoności,
  - usuniesz symbol nieoznaczony zero przez zero poprzez rozkład na czynniki lub mnożenie przez sprzężenie.
keywords: [granica funkcji, granica lewostronna, granica prawostronna, granica obustronna, granica niewłaściwa, granica w nieskończoności, symbol nieoznaczony, sprzężenie, rozkład na czynniki]
---

## Co dzieje się w punkcie, którego funkcja nie potrafi obliczyć?

W fizyce, technice i ekonomii często badamy zachowanie zjawiska tuż przy granicznej wartości. Może to być prędkość w jednej chwili, skok ceny na progu taryfowym albo obciążenie konstrukcji tuż przed zerwaniem. Na maturze rozszerzonej ta sama idea jest fundamentem ciągłości funkcji oraz rachunku pochodnych.

Zwykłe podstawianie liczby do wzoru działa tylko wewnątrz dziedziny. Rozważ funkcję wymierną:

$$
f(x) = \frac{x^2 - 4}{x - 2}
$$

Jej dziedziną jest zbiór $D = \mathbb{R} \setminus \{2\}$, bo dla $x = 2$ mianownik wynosi zero. Próba podstawienia $x = 2$ daje wyrażenie $\frac{0}{0}$, które nie jest liczbą rzeczywistą. Algebra mówi wtedy tylko tyle, że w punkcie $x = 2$ wykres ma „dziurę”.

Możemy jednak sprawdzić, do jakiej wartości zbliża się $f(x)$ dla argumentów leżących **tuż obok** liczby $2$. Zbadajmy osobno liczby nieco mniejsze od $2$ (z lewej strony, $x < 2$) oraz liczby nieco większe od $2$ (z prawej strony, $x > 2$):

| Argument $x$ po lewej stronie ($x < 2$) | Wartość $f(x)$ | Argument $x$ po prawej stronie ($x > 2$) | Wartość $f(x)$ |
|---|---|---|---|
| $1{,}9$ | $3{,}9$ | $2{,}1$ | $4{,}1$ |
| $1{,}99$ | $3{,}99$ | $2{,}01$ | $4{,}01$ |
| $1{,}999$ | $3{,}999$ | $2{,}001$ | $4{,}001$ |
| $1{,}9999$ | $3{,}9999$ | $2{,}0001$ | $4{,}0001$ |

Wynik tabeli jest bardzo wyraźny. Im bliżej liczby $2$ wybieramy argument $x$, tym bliżej liczby $4$ ląduje wartość $f(x)$ – z obu stron. Dzieje się tak dlatego, że dla każdego $x \neq 2$ licznik rozkłada się na $(x - 2)(x + 2)$, więc po skróceniu niezerowego czynnika $x - 2$ dostajemy prosty wzór $f(x) = x + 2$. Wykres funkcji $f$ to prosta $y = x + 2$ z wyjętym jednym punktem $(2,\; 4)$.

Właśnie ten cel, do którego zbliżają się wartości funkcji dla argumentów coraz bliższych $x_0$ (ale różnych od $x_0$), nazywamy **granicą funkcji w punkcie**. Gdy zbliżamy się do $x_0$ wyłącznie z lewej strony lub wyłącznie z prawej strony, mówimy o **granicach jednostronnych**. Zobacz to na wykresie poniżej i sprawdź, że nawet sztuczne dopisanie innej wartości w samym punkcie $x = 2$ nie zmienia granicy.

```scene
model: matematyka/sieczna-do-stycznej-pochodna
title: Dziura w wykresie – dokąd zmierzają wartości?
caption: 'Przesuń suwak albo przeciągnij limonkowy punkt po wykresie: zbliżaj się do 2 z lewej i z prawej. Patrz na fioletowy rzut na oś y.'
height: 460
markers: false
params: { tryb: granica, f: dziura }
controls:
  - { id: h, label: 'x − 2 (ujemne = z lewej)', type: slider, min: -1, max: 1, step: 0.01, value: -0.5 }
  - { id: poziomy, label: Pokaż granice jednostronne, type: toggle, value: false }
steps:
  - title: Wzór zawodzi w jednym punkcie
    text: 'Dla $x = 2$ wzór daje $\frac{0}{0}$ – na wykresie jest w tym miejscu puste kółko. Wszędzie indziej wykres wygląda jak zwykła prosta.'
    state: { h: 0, poziomy: false }
  - title: Podchodzimy z lewej
    text: 'Dla $x = 1{,}5$ wartość to $3{,}5$. Niebieski rzut pokazuje argument, fioletowy – wysokość punktu.'
    focus: punkt-ruchomy
    state: { h: -0.5, poziomy: false }
  - title: Coraz bliżej
    text: 'Dla $x = 1{,}9$ mamy $3{,}9$. Punkt wspina się w stronę pustego kółka, ale go nie dotyka.'
    state: { h: -0.1, poziomy: false }
  - title: Teraz z prawej
    text: 'Dla $x = 2{,}1$ wartość to $4{,}1$ – trochę nad kółkiem.'
    state: { h: 0.1, poziomy: false }
  - title: Tuż obok
    text: 'Dla $x = 2{,}01$ już tylko $4{,}01$. Z prawej wartości schodzą do tej samej wysokości, do której z lewej się wspinały.'
    state: { h: 0.01, poziomy: false }
  - title: Wspólny cel
    text: 'Z lewej i z prawej wartości zmierzają do $4$ – obie przerywane kreski leżą na jednej wysokości. To jest granica funkcji w punkcie $2$, chociaż $f(2)$ nie istnieje.'
    state: { h: -0.01, poziomy: true }
  - title: A gdyby wartość dopisać?
    text: 'Dopisujemy sztucznie $f(2) = 1$ (pełna kropka). Punkty obok dalej zmierzają do $4$: granica nie patrzy na wartość w punkcie $2$, tylko na jego sąsiedztwo.'
    state: { h: 0, poziomy: true, wPunkcie: 1 }
parts:
  - id: wykres
    name: Wykres funkcji
    text: 'Dla każdego $x \neq 2$ wartość to $x + 2$. Puste kółko oznacza punkt, którego na wykresie nie ma.'
  - id: punkt-graniczny
    name: 'Punkt $x_0 = 2$'
    text: 'Argument wykluczony z dziedziny. Zbliżamy się do niego, ale nigdy go nie podstawiamy.'
  - id: punkt-ruchomy
    name: 'Punkt $(x, f(x))$'
    text: 'Jego rzuty na osie pokazują argument i wartość. Można go przeciągać.'
  - id: granica-lewa
    name: Granica lewostronna
    text: 'Wysokość, do której zmierzają wartości dla $x < 2$ (włącz przełącznik pod sceną).'
  - id: granica-prawa
    name: Granica prawostronna
    text: 'Wysokość, do której zmierzają wartości dla $x > 2$.'
  - id: odczyt
    name: Odczyt
    text: 'Bieżący argument, wartość funkcji i – po włączeniu – obie granice jednostronne.'
```

Granica funkcji pozwala precyzyjnie opisać zachowanie wykresu tam, gdzie zwykłe podstawianie zawodzi: przy dziurach, nagłych skokach (jak w cenniku przesyłek zależnym od wagi) oraz przy ucieczce wykresu w nieskończoność. W kolejnych lekcjach ta sama idea posłuży do zdefiniowania ciągłości funkcji, prędkości chwilowej oraz pochodnej.

```recap
title: Zanim zaczniesz – przypomnij sobie dziedzinę funkcji i wykres hiperboli
prompt: Otwórz wybraną kartę, aby odświeżyć pojęcia z poziomu podstawowego, na których budujemy granice funkcji.
tabs:
  - label: Funkcja i jej wykres
    text: 'Wykres funkcji $f$ składa się ze wszystkich punktów $(x,\; f(x))$, gdzie argument $x$ należy do dziedziny $D$. Odczytanie zachowania funkcji przy danym argumencie oznacza obserwowanie wysokości punktu $(x,\; f(x))$ nad osią $Ox$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/funkcja-i-jej-wykres
    linkLabel: Wróć do funkcji i jej wykresu
  - label: Równania wymierne i dziedzina
    text: 'W wyrażeniu wymiernym mianownik musi być różny od zera. Wartości wykluczone z dziedziny (miejsca zerowe mianownika) są najczęstszymi punktami, w których badamy granice funkcji.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-wymierne-i-dziedzina
    linkLabel: Wróć do wyrażeń wymiernych i dziedziny
  - label: Odwrotna proporcjonalność
    text: 'Dla funkcji $y = \frac{a}{x}$ (gdzie $a \neq 0$) wykres ma dwie gałęzie hiperboli zbliżające się do osi układu współrzędnych. Gdy argument $x$ zbliża się do zera, wartości $\frac{a}{x}$ rosną lub maleją nieograniczenie.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/funkcja-odwrotna-proporcjonalnosc
    linkLabel: Wróć do odwrotnej proporcjonalności
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Badanie granicy w punkcie spoza dziedziny wyjaśnia, czy wykres ma w tym miejscu „dziurę” (granica skończona), skok (różne granice z obu stron), czy pionową asymptotę jak w hiperboli (granica nieskończona).'
```

## Granica funkcji w punkcie i granice jednostronne

W klasie trzeciej poznaliśmy granice ciągów $(a_n)$. W ciągu indeks $n$ jest liczbą naturalną i wędruje tylko w jedną stronę – ku $+\infty$.

Z funkcją zmiennej rzeczywistej $x$ sytuacja jest bogatsza. Do ustalonego punktu $x_0$ na osi liczbowej można zbliżać się na **dwa sposoby**:
- **z lewej strony**, czyli przez argumenty mniejsze od $x_0$ ($x < x_0$) – zapisujemy to jako $x \to x_0^-$,
- **z prawej strony**, czyli przez argumenty większe od $x_0$ ($x > x_0$) – zapisujemy to jako $x \to x_0^+$.

Dlaczego to rozróżnienie ma znaczenie? Rozważ funkcję określoną dla $x \neq 3$ wzorem:

$$
g(x) = \frac{\lvert x - 3 \rvert}{x - 3}
$$

Sprawdźmy wartości funkcji $g(x)$ tuż obok liczby $x_0 = 3$:
- Dla $x < 3$ (na przykład $x = 2{,}9$ lub $x = 2{,}999$) różnica $x - 3$ jest ujemna. Wartość bezwzględna zmienia jej znak na $-(x - 3)$, więc ułamek $g(x)$ wynosi stale $-1$.
- Dla $x > 3$ (na przykład $x = 3{,}1$ lub $x = 3{,}001$) różnica $x - 3$ jest dodatnia. Wartość bezwzględna nie zmienia znaku, więc ułamek $g(x)$ wynosi stale $1$.

Z lewej strony wykres funkcji $g$ zmierza do wysokości $-1$, a z prawej do wysokości $1$. Obie **granice jednostronne** istnieją, ale wskazują dwa różne poziomy. Gdy z obu stron nie dążymy do jednej wspólnej liczby, mówimy, że **granica obustronna** w punkcie $x_0 = 3$ nie istnieje. Zobacz ten skok na wykresie.

```scene
model: matematyka/sieczna-do-stycznej-pochodna
title: Skok – z lewej inaczej niż z prawej
caption: 'Przesuwaj punkt przez x = 3 i patrz, co się dzieje z wysokością. Druga funkcja to ta z Przykładu 1.'
height: 460
markers: false
params: { tryb: granica, f: znak }
controls:
  - { id: h, label: 'x − 3 (ujemne = z lewej)', type: slider, min: -2, max: 2, step: 0.01, value: -1 }
  - id: f
    label: Funkcja
    type: choice
    value: znak
    options: [{ value: znak, label: '|x − 3| / (x − 3)' }, { value: skok, label: '|x − 3| / (x − 3) + 2x' }]
  - { id: poziomy, label: Pokaż granice jednostronne, type: toggle, value: false }
steps:
  - title: Na lewo od trójki
    text: 'Dla $x < 3$ licznik $\lvert x - 3 \rvert$ i mianownik $x - 3$ mają przeciwne znaki, więc ułamek jest równy $-1$. Wykres to pozioma półprosta.'
    state: { f: znak, h: -1, poziomy: false }
  - title: Tuż przed trójką
    text: 'Nawet dla $x = 2{,}95$ wartość to wciąż $-1$.'
    state: { f: znak, h: -0.05, poziomy: false }
  - title: Tuż za trójką
    text: 'Dla $x = 3{,}05$ wartość to już $1$. Wykres przeskoczył o $2$ w górę, a w samym punkcie $3$ funkcja nie istnieje.'
    state: { f: znak, h: 0.05, poziomy: false }
  - title: Dwa różne cele
    text: 'Z lewej wartości zmierzają do $-1$, z prawej do $1$. Nie ma jednej liczby, do której zbliżają się z obu stron – granica obustronna nie istnieje.'
    state: { f: znak, h: 0.05, poziomy: true }
  - title: Ten sam skok na pochyłej
    text: 'Dodajemy $2x$. Obie półproste są teraz nachylone, ale skok został. Do jakiej wysokości zmierza wykres z lewej strony trójki, a do jakiej z prawej?'
    state: { f: skok, h: -0.5, poziomy: false }
  - title: Odczytaj obie granice
    text: 'Z lewej: $-1 + 2 \cdot 3 = 5$, z prawej: $1 + 2 \cdot 3 = 7$. Dwa puste kółka na wysokościach $5$ i $7$ – granice jednostronne istnieją, ale są różne.'
    state: { f: skok, h: 0.5, poziomy: true }
parts:
  - id: wykres
    name: Wykres funkcji
    text: 'Dwie półproste. Puste kółka na końcach: punkt $x = 3$ nie należy do dziedziny.'
  - id: punkt-graniczny
    name: 'Punkt $x_0 = 3$'
    text: 'Tu zmienia się znak wyrażenia $x - 3$, więc zmienia się wzór bez wartości bezwzględnej.'
  - id: punkt-ruchomy
    name: Punkt na wykresie
    text: 'Przeciągnij go przez $x = 3$: wysokość zmienia się skokiem.'
  - id: granica-lewa
    name: Granica lewostronna
    text: 'Poziom, do którego zmierzają wartości dla $x \to 3^-$.'
  - id: granica-prawa
    name: Granica prawostronna
    text: 'Poziom, do którego zmierzają wartości dla $x \to 3^+$.'
  - id: odczyt
    name: Odczyt
    text: 'Argument, wartość i obie granice jednostronne. Gdy są różne, granica obustronna nie istnieje.'
```

W ścisłej definicji pojawia się jeszcze pojęcie **otoczenia punktu $x_0$** – to po prostu dowolny krótki przedział otwarty zawierający $x_0$, na przykład $(x_0 - 0{,}1;\; x_0 + 0{,}1)$. **Granica właściwa** oznacza granicę będącą skończoną liczbą rzeczywistą, w odróżnieniu od nieskończoności.

```callout
kind: definicja
title: Granice jednostronne i warunek istnienia granicy obustronnej
text: |
  Niech funkcja $f$ będzie określona w otoczeniu punktu $x_0$ (z możliwym wyłączeniem samego punktu $x_0$).
  - **Granicą lewostronną** funkcji $f$ w punkcie $x_0$ nazywamy liczbę $g_- \in \mathbb{R}$, do której dowolnie blisko zbliżają się wartości $f(x)$, gdy argument $x$ dąży do $x_0$ po liczbach mniejszych od $x_0$. Zapisujemy: $\lim_{x \to x_0^-} f(x) = g_-$.
  - **Granicą prawostronną** funkcji $f$ w punkcie $x_0$ nazywamy liczbę $g_+ \in \mathbb{R}$, do której dowolnie blisko zbliżają się wartości $f(x)$, gdy argument $x$ dąży do $x_0$ po liczbach większych od $x_0$. Zapisujemy: $\lim_{x \to x_0^+} f(x) = g_+$.
  - **Granica obustronna** (właściwa) $\lim_{x \to x_0} f(x) = g$ istnieje wtedy i tylko wtedy, gdy obie granice jednostronne istnieją i są sobie równe:

  $$
  \lim_{x \to x_0^-} f(x) = \lim_{x \to x_0^+} f(x) = g
  $$
```

```callout
kind: uwaga
title: Wartość funkcji w punkcie nie ma wpływu na granicę
text: |
  Obliczając granicę $\lim_{x \to x_0} f(x)$, sprawdzamy wyłącznie zachowanie funkcji $f$ dla argumentów $x$ bliskich $x_0$, ale **różnych od $x_0$** ($x \neq x_0$). Dlatego granica $\lim_{x \to x_0} f(x)$ może istnieć, nawet gdy wartość $f(x_0)$ w ogóle nie istnieje (jak dla $f(x) = \frac{x^2 - 4}{x - 2}$ w punkcie $x_0 = 2$) albo gdy ktoś sztucznie zdefiniuje inną wartość w samym punkcie $x_0$ (na przykład $f(2) = 100$ zamiast $4$).
```

Zapiszmy teraz formalne badanie granic jednostronnych funkcji z wartością bezwzględną krok po kroku.

```derivation
title: 'Przykład 1: Granice jednostronne z wartością bezwzględną'
intro: 'Zbadamy granice jednostronne funkcji $g(x) = \frac{\lvert x - 3 \rvert}{x - 3} + 2x$ w punkcie $x_0 = 3$ i sprawdzimy, czy istnieje granica obustronna w tym punkcie.'
idea: 'Wartość bezwzględna działa inaczej po obu stronach punktu $3$: $\lvert u \rvert = u$ dla $u \ge 0$, a $\lvert u \rvert = -u$ dla $u < 0$ – bo odległość od zera nie może być ujemna. Dlatego liczymy osobno granicę z lewej i z prawej. Granica obustronna istnieje tylko wtedy, gdy obie wyjdą równe.'
parts:
  - label: 'a) z lewej: $x \to 3^-$'
    task: '\lim_{x \to 3^-} \left(\frac{\lvert x - 3 \rvert}{x - 3} + 2x\right)'
    steps:
      - eq: '\lim_{x \to 3^-} \left(\frac{\lvert x - 3 \rvert}{x - 3} + 2x\right)'
        op: 'Opuszczamy wartość bezwzględną ze zmianą znaku'
        why: 'Dla $x < 3$ liczba $x - 3$ jest ujemna, a wartość bezwzględna liczby ujemnej to liczba do niej przeciwna: $\lvert x - 3 \rvert = -(x - 3)$. Na przykład dla $x = 2{,}9$: $\lvert -0{,}1 \rvert = 0{,}1 = -(-0{,}1)$.'
      - eq: '\lim_{x \to 3^-} \left(\frac{-(x - 3)}{x - 3} + 2x\right)'
        op: 'Skracamy $x - 3$'
        why: 'Granica opisuje zachowanie funkcji **blisko** punktu $3$, nie w nim samym – bierzemy tylko $x < 3$, więc $x - 3 \neq 0$ i wolno przez nie skracać. Ułamek $\frac{-(x - 3)}{x - 3}$ to po prostu $-1$.'
      - eq: '\lim_{x \to 3^-} (-1 + 2x)'
        op: 'Podstawiamy $x = 3$'
        why: '$-1 + 2x$ to funkcja liniowa – jej wykres nie ma dziur ani skoków, więc gdy $x$ zbliża się do $3$, wartości zbliżają się do wartości w samym punkcie $3$.'
    final: '\lim_{x \to 3^-} g(x) = -1 + 2 \cdot 3 = 5'
  - label: 'b) z prawej: $x \to 3^+$'
    task: '\lim_{x \to 3^+} \left(\frac{\lvert x - 3 \rvert}{x - 3} + 2x\right)'
    steps:
      - eq: '\lim_{x \to 3^+} \left(\frac{\lvert x - 3 \rvert}{x - 3} + 2x\right)'
        op: 'Opuszczamy wartość bezwzględną bez zmiany znaku'
        why: 'Dla $x > 3$ liczba $x - 3$ jest dodatnia, a liczba dodatnia jest swoją własną wartością bezwzględną: $\lvert x - 3 \rvert = x - 3$.'
      - eq: '\lim_{x \to 3^+} \left(\frac{x - 3}{x - 3} + 2x\right)'
        op: 'Skracamy $x - 3$'
        why: 'Dla $x > 3$ mamy $x - 3 \neq 0$, więc ułamek $\frac{x - 3}{x - 3}$ to po prostu $1$.'
      - eq: '\lim_{x \to 3^+} (1 + 2x)'
        op: 'Podstawiamy $x = 3$'
        why: 'Znów funkcja liniowa bez skoków – granica to wartość w punkcie.'
    final: '\lim_{x \to 3^+} g(x) = 1 + 2 \cdot 3 = 7'
result: 'Granice jednostronne są różne: $\lim_{x \to 3^-} g(x) = 5 \neq 7 = \lim_{x \to 3^+} g(x)$, więc granica obustronna $\lim_{x \to 3} g(x)$ nie istnieje. W punkcie $x_0 = 3$ wykres funkcji $g$ wykonuje skok o $2$ jednostki w górę.'
```

## Granice niewłaściwe oraz granice w plus i minus nieskończoności

Dotychczas wartości funkcji dążyły do konkretnych, skończonych liczb. Sprawdźmy teraz funkcję $h(x) = \frac{1}{x - 2}$ w pobliżu punktu $x_0 = 2$. Tutaj licznik jest równy $1$ (różny od zera), a mianownik $x - 2$ zbliża się do zera:
- Dla $x = 2{,}01$ ($x > 2$) mamy $h(2{,}01) = 100$, a dla $x = 2{,}0001$ już $h(2{,}0001) = 10\,000$ – wartości rosną bez ograniczeń ku $+\infty$.
- Dla $x = 1{,}99$ ($x < 2$) mamy $h(1{,}99) = -100$, a dla $x = 1{,}9999$ już $h(1{,}9999) = -10\,000$ – wartości maleją bez ograniczeń ku $-\infty$.

Gdy wartości funkcji rosną lub maleją nieograniczenie (dąży ona do $+\infty$ albo $-\infty$, a nie do konkretnej liczby), mówimy o **granicy niewłaściwej**. Prosta pionowa $x = 2$, wzdłuż której wykres ucieka w nieskończoność i której nigdy nie przecina, to **asymptota pionowa** wykresu. Zobacz to zachowanie na poniższej scenie.

```scene
model: matematyka/sieczna-do-stycznej-pochodna
title: Asymptota pionowa – wartości uciekają
caption: 'Zbliżaj punkt do prostej x = 2. Gdy wyleci poza kadr, strzałka pokazuje, w którą stronę uciekł, a wartość czytasz obok.'
height: 460
markers: false
params: { tryb: granica, f: asymptota }
controls:
  - { id: h, label: 'x − 2 (ujemne = z lewej)', type: slider, min: -2, max: 2, step: 0.01, value: 0.5 }
  - id: f
    label: Funkcja
    type: choice
    value: asymptota
    options: [{ value: asymptota, label: '1 / (x − 2)' }, { value: asymptota2, label: '1 / (x − 2)²' }, { value: wymierna, label: '(x + 1) / (x − 2)' }]
  - { id: poziomy, label: Pokaż granice jednostronne, type: toggle, value: false }
steps:
  - title: Licznik stoi, mianownik maleje
    text: 'Funkcja $\frac{1}{x - 2}$. Dla $x = 2{,}5$ mianownik to $0{,}5$, więc wartość wynosi $2$.'
    state: { f: asymptota, h: 0.5, poziomy: false }
  - title: Dziesięć razy bliżej
    text: 'Dla $x = 2{,}1$ mianownik to $0{,}1$ i wartość skacze do $10$ – punkt wyleciał poza kadr. Dzielenie jedynki przez coraz mniejszą liczbę dodatnią daje coraz większy wynik.'
    state: { f: asymptota, h: 0.1, poziomy: false }
  - title: Bez ograniczeń
    text: 'Dla $x = 2{,}01$ wartość to już $100$. Nie ma liczby, której wartości by nie przekroczyły: funkcja dąży do $+\infty$.'
    state: { f: asymptota, h: 0.01, poziomy: false }
  - title: Z lewej – w dół
    text: 'Dla $x = 1{,}99$ mianownik jest ujemny ($-0{,}01$), więc wartość to $-100$. Z tej strony wykres ucieka do $-\infty$.'
    state: { f: asymptota, h: -0.01, poziomy: false }
  - title: Dwie różne granice niewłaściwe
    text: 'Strzałki przy prostej $x = 2$ pokazują granice jednostronne: $-\infty$ z lewej i $+\infty$ z prawej. Są różne, więc granica obustronna nie istnieje.'
    state: { f: asymptota, h: -0.5, poziomy: true }
  - title: A gdy mianownik jest kwadratem?
    text: 'Teraz $\frac{1}{(x - 2)^2}$. Jaki znak ma mianownik z lewej strony dwójki, a jaki z prawej? Dokąd uciekną obie gałęzie?'
    state: { f: asymptota2, h: -0.5, poziomy: false }
  - title: Obie gałęzie w górę
    text: 'Kwadrat jest dodatni po obu stronach, więc obie granice jednostronne to $+\infty$. Tym razem granica obustronna (niewłaściwa) istnieje.'
    state: { f: asymptota2, h: 0.1, poziomy: true }
parts:
  - id: wykres
    name: Wykres funkcji
    text: 'Dwie gałęzie rozdzielone prostą $x = 2$. Linia wykresu nigdy jej nie przecina.'
  - id: punkt-graniczny
    name: 'Asymptota pionowa $x = 2$'
    text: 'Miejsce zerowe mianownika, w którym licznik jest różny od zera.'
  - id: punkt-ruchomy
    name: Punkt na wykresie
    text: 'Blisko asymptoty wylatuje poza kadr – wtedy strzałka przy krawędzi pokazuje kierunek.'
  - id: granica-lewa
    name: Granica lewostronna
    text: 'Znak nieskończoności zależy od znaku licznika i znaku mianownika dla $x < 2$.'
  - id: granica-prawa
    name: Granica prawostronna
    text: 'To samo dla $x > 2$.'
  - id: odczyt
    name: Odczyt
    text: 'Argument, wartość funkcji i granice jednostronne.'
```

O tym, czy granica niewłaściwa wynosi **$+\infty$**, czy **$-\infty$**, decydują dwa znaki: znak granicy licznika oraz znak mianownika dążącego do zera. Dążenie do zera po liczbach dodatnich zapisujemy pomocniczo jako $\left[0^+\right]$, a po liczbach ujemnych jako $\left[0^-\right]$.

Wtedy działa zwykła reguła znaków dzielenia:
- liczba dodatnia przez $\left[0^+\right]$ daje $+\infty$, a przez $\left[0^-\right]$ daje $-\infty$,
- liczba ujemna przez $\left[0^+\right]$ daje $-\infty$, a przez $\left[0^-\right]$ daje $+\infty$.

Porównaj jeszcze $h(x) = \frac{1}{x - 2}$ z funkcją $k(x) = \frac{1}{(x - 2)^2}$. Kwadrat $(x - 2)^2$ jest dodatni po obu stronach dwójki, więc mianownik dąży zawsze do $\left[0^+\right]$. Obie granice jednostronne wynoszą wtedy $+\infty$ i możemy zapisać granicę obustronną niewłaściwą: $\lim_{x \to 2} \frac{1}{(x - 2)^2} = +\infty$.

```derivation
title: 'Przykład 2: Granice jednostronne niewłaściwe funkcji wymiernej'
intro: 'Obliczymy granice jednostronne funkcji $f(x) = \frac{x + 1}{x - 2}$ w punkcie $x_0 = 2$ oraz sprawdzimy, czy istnieje granica obustronna.'
idea: 'Licznik $x + 1$ dąży do $3$, a mianownik $x - 2$ do $0$. Dzielenie przez coraz mniejszą liczbę daje coraz większy wynik ($\frac{3}{0{,}01} = 300$, $\frac{3}{0{,}001} = 3\,000$), więc wartości uciekają do nieskończoności. O kierunku decyduje znak mianownika, a ten po obu stronach liczby $2$ jest inny – dlatego liczymy osobno z lewej i z prawej.'
parts:
  - label: 'a) z lewej: $x \to 2^-$'
    task: '\lim_{x \to 2^-} \frac{x + 1}{x - 2}'
    steps:
      - text: 'Dla $x < 2$ mianownik jest ujemny i zbliża się do zera: $x - 2 \to 0^-$.'
        eq: '\lim_{x \to 2^-} \frac{x + 1}{x - 2} = \left[\frac{3}{0^-}\right]'
        op: 'Liczba dodatnia przez bardzo małą ujemną'
        why: 'Plus przez minus daje minus, a im mniejszy mianownik, tym większa wartość bezwzględna ilorazu. Na przykład dla $x = 1{,}99$: $\frac{2{,}99}{-0{,}01} = -299$.'
    final: '\lim_{x \to 2^-} f(x) = -\infty'
  - label: 'b) z prawej: $x \to 2^+$'
    task: '\lim_{x \to 2^+} \frac{x + 1}{x - 2}'
    steps:
      - text: 'Dla $x > 2$ mianownik jest dodatni i zbliża się do zera: $x - 2 \to 0^+$.'
        eq: '\lim_{x \to 2^+} \frac{x + 1}{x - 2} = \left[\frac{3}{0^+}\right]'
        op: 'Liczba dodatnia przez bardzo małą dodatnią'
        why: 'Iloraz jest dodatni i rośnie bez ograniczeń. Na przykład dla $x = 2{,}01$: $\frac{3{,}01}{0{,}01} = 301$.'
    final: '\lim_{x \to 2^+} f(x) = +\infty'
result: 'Granice jednostronne są różne: $\lim_{x \to 2^-} f(x) = -\infty \neq +\infty = \lim_{x \to 2^+} f(x)$, dlatego granica obustronna funkcji $f$ w punkcie $x_0 = 2$ nie istnieje. Z lewej strony prostej $x = 2$ wykres ucieka w dół, a z prawej – w górę.'
```

Podobnie jak dla ciągów, dla funkcji badamy też **granice w nieskończoności**. Sprawdzamy wtedy zachowanie wartości funkcji na obu „końcach” osi: przy $x \to +\infty$ (bardzo dużych liczbach dodatnich) oraz przy $x \to -\infty$ (liczbach ujemnych o ogromnej wartości bezwzględnej). Jeśli przy $x \to +\infty$ lub $x \to -\infty$ wartości funkcji zbliżają się do stałej liczby $g$, to poziomą prostą $y = g$ nazywamy **asymptotą poziomą**.

Dla każdej stałej $c \in \mathbb{R}$ i wykładnika naturalnego $k \ge 1$ ułamek $\frac{c}{x^k}$ dąży do $0$ przy $x \to +\infty$ oraz przy $x \to -\infty$. Dla dowolnego wykładnika rzeczywistego $k > 0$ zachodzi $\lim_{x \to +\infty} \frac{c}{x^k} = 0$. Przy $x \to -\infty$ ograniczamy się do wykładników naturalnych, bo potęga ujemnej liczby o wykładniku niecałkowitym może nie istnieć.

```callout
kind: zapamietaj
title: Pułapka minusa przy granicy w minus nieskończoności z pierwiastkiem
text: |
  Dla każdego $x \in \mathbb{R}$ zachodzi tożsamość $\sqrt{x^2} = \lvert x \rvert$.
  - Gdy obliczasz granicę przy $x \to +\infty$, argument $x$ jest **dodatni**, więc $\sqrt{x^2} = \lvert x \rvert = x$.
  - Gdy obliczasz granicę przy $x \to -\infty$, argument $x$ jest **ujemny**, więc $\sqrt{x^2} = \lvert x \rvert = -x$!

  Pominięcie tego minusa przy wyłączaniu $x^2$ spod pierwiastka dla $x \to -\infty$ zmienia znak końcowej granicy na przeciwny.
```

Gdy przy $x \to +\infty$ lub $x \to -\infty$ i licznik, i mianownik uciekają do nieskończoności, dostajemy **symbol nieoznaczony** $\left[\frac{\infty}{\infty}\right]$. Nazwa „nieoznaczony” oznacza, że z samego tego zapisu nie da się odgadnąć wyniku – wszystko zależy od tego, które wyrażenie rośnie szybciej.

Aby usunąć ten symbol, wyłączamy przed nawias najwyższą potęgę zmiennej $x$ w liczniku i w mianowniku (pod pierwiastkiem parzystą potęgę, np. $x^2$). Potem skracamy wspólny czynnik i korzystamy z tego, że ułamki postaci $\frac{c}{x^k}$ dążą do zera.

```derivation
title: 'Przykład 3: Granica w minus nieskończoności z pierwiastkiem w liczniku'
task: '\lim_{x \to -\infty} \frac{\sqrt{9x^2 + 4}}{3x - 1}'
idea: 'Przy $x \to -\infty$ licznik rośnie do $+\infty$, a mianownik maleje do $-\infty$ – symbol $\left[\frac{\infty}{\infty}\right]$ nic nie mówi o wyniku. Wyłączamy najwyższą potęgę $x$ (pod pierwiastkiem $x^2$, w mianowniku $x$), skracamy, a ułamki typu $\frac{4}{x^2}$ dążą do zera. Pułapka: $\sqrt{x^2} = \lvert x \rvert$, a dla ujemnych $x$ to $-x$.'
steps:
  - eq: '\lim_{x \to -\infty} \frac{\sqrt{9x^2 + 4}}{3x - 1}'
    op: 'Wyłączamy $x^2$ pod pierwiastkiem i $x$ w mianowniku'
    why: 'To rozdzielność mnożenia czytana od tyłu: $x^2\left(9 + \frac{4}{x^2}\right) = 9x^2 + 4$. Robimy to, żeby zobaczyć, co rządzi przy ogromnych $\lvert x \rvert$ – składniki $4$ i $-1$ tracą wtedy znaczenie.'
  - eq: '\lim_{x \to -\infty} \frac{\sqrt{x^2\left(9 + \frac{4}{x^2}\right)}}{x\left(3 - \frac{1}{x}\right)}'
    op: 'Wyciągamy $\sqrt{x^2} = \lvert x \rvert$ przed pierwiastek'
    why: 'Pierwiastek iloczynu to iloczyn pierwiastków. Pierwiastek arytmetyczny jest zawsze nieujemny, więc $\sqrt{x^2}$ to nie $x$, lecz $\lvert x \rvert$: na przykład $\sqrt{(-5)^2} = \sqrt{25} = 5$, a nie $-5$.'
  - eq: '\lim_{x \to -\infty} \frac{\lvert x \rvert \sqrt{9 + \frac{4}{x^2}}}{x\left(3 - \frac{1}{x}\right)}'
    op: 'Zastępujemy $\lvert x \rvert$ przez $-x$'
    why: 'Przy $x \to -\infty$ liczby $x$ są ujemne, a wartość bezwzględna liczby ujemnej to liczba przeciwna: $\lvert x \rvert = -x$ (np. $\lvert -5 \rvert = 5 = -(-5)$).'
  - eq: '\lim_{x \to -\infty} \frac{-x\sqrt{9 + \frac{4}{x^2}}}{x\left(3 - \frac{1}{x}\right)}'
    op: 'Skracamy $x$'
    why: 'Bierzemy tylko bardzo duże ujemne $x$, więc $x \neq 0$ i wolno przez nie skracać. Minus zostaje w liczniku – to on da ujemny wynik.'
  - eq: '\lim_{x \to -\infty} \frac{-\sqrt{9 + \frac{4}{x^2}}}{3 - \frac{1}{x}}'
    op: 'Przechodzimy do granicy: $\frac{4}{x^2} \to 0$ i $\frac{1}{x} \to 0$'
    why: 'Stała podzielona przez liczbę o coraz większej wartości bezwzględnej maleje do zera, np. $\frac{1}{-1\,000} = -0{,}001$. Mianownik dąży do $3 \neq 0$, więc granica ilorazu to iloraz granic.'
  - eq: '\frac{-\sqrt{9 + 0}}{3 - 0} = \frac{-3}{3}'
final: '\lim_{x \to -\infty} \frac{\sqrt{9x^2 + 4}}{3x - 1} = -1'
result: 'Szybka kontrola znaku: dla ujemnego $x = -1\,000$ pierwiastek w liczniku jest dodatni ($\approx 3\,000$), a mianownik $3x - 1$ ujemny ($-3\,001$), więc wynik musi być ujemny ($\approx -1$).'
```

## Usuwanie symboli nieoznaczonych w granicach funkcji

Dla granic funkcji obowiązują te same zasady **arytmetyki granic**, co dla ciągów. Jeżeli dwie funkcje $f$ i $g$ mają w punkcie $x_0$ skończone granice $a$ i $b$, to granica ich sumy wynosi $a + b$, różnicy $a - b$, iloczynu $a \cdot b$, a ilorazu (dla $b \neq 0$) wynosi $\frac{a}{b}$. Dla wielomianów i funkcji wymiernych w punkcie z dziedziny wystarczy więc po prostu podstawić $x = x_0$.

Prawdziwa praca zaczyna się wtedy, gdy po podstawieniu $x = x_0$ dostajesz **symbol nieoznaczony $\left[\frac{0}{0}\right]$**. Ułamek, w którym i licznik, i mianownik zmierzają do zera, może dążyć do dowolnej liczby – zależy to od tego, który czynnik maleje szybciej.

Aby ujawnić wynik, musimy **usunąć wspólny czynnik zerujący** $(x - x_0)$ z licznika i mianownika. Stosujemy do tego dwie metody:
1. **Rozkład wielomianów na czynniki** (wzory skróconego mnożenia, wyłączanie przed nawias, rozkład trójmianu kwadratowego lub twierdzenie Bézouta – czyli fakt, że wielomian zerujący się w $x_0$ dzieli się przez $x - x_0$).
2. **Mnożenie licznika i mianownika przez wyrażenie sprzężone**, gdy w ułamku stoi suma lub różnica z pierwiastkiem kwadratowym. **Wyrażenie sprzężone** ma przeciwny znak między składnikami (np. dla $\sqrt{x} - 2$ jest to $\sqrt{x} + 2$), dzięki czemu ze wzoru $(A - B)(A + B) = A^2 - B^2$ pierwiastek znika.

```recap
title: Przypomnienie – wzory skróconego mnożenia, wielomiany i odległość
prompt: Wybierz kartę, aby odświeżyć narzędzia algebraiczne służące do skracania czynnika zerującego w symbolu zero przez zero.
tabs:
  - label: Wzory skróconego mnożenia
    text: 'Różnica kwadratów $a^2 - b^2 = (a - b)(a + b)$ służy zarówno do rozkładu mianowników typu $x^2 - 9$, jak i do usuwania pierwiastków: $(\sqrt{x} - 2)(\sqrt{x} + 2) = x - 4$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Wróć do wzorów skróconego mnożenia
  - label: Działania na wielomianach
    text: 'Trójmian kwadratowy $ax^2 + bx + c$ o pierwiastkach $x_1$ i $x_2$ zapisujemy w postaci iloczynowej $a(x - x_1)(x - x_2)$, co natychmiast odsłania wspólny czynnik.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/dzialania-na-wielomianach
    linkLabel: Wróć do wielomianów
  - label: Wartość bezwzględna i znak wyrażenia
    text: 'Wyrażenie $\lvert x - a \rvert$ jest równe $x - a$ dla $x \ge a$ oraz $-(x - a)$ dla $x < a$. Ponadto $\sqrt{x^2} = \lvert x \rvert$, co jest kluczowe przy granicach w minus nieskończoności.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/wartosc-bezwzgledna-jako-odleglosc
    linkLabel: Wróć do wartości bezwzględnej
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Jeśli wielomian zeruje się dla $x = x_0$, to dzieli się przez $(x - x_0)$. Wyciągnięcie czynnika $(x - x_0)$ z licznika i mianownika – przez rozkład albo przez sprzężenie – pozwala skrócić „winowajcę” symbolu $\left[\frac{0}{0}\right]$.'
```

Prześledźmy obie techniki na konkretnych przykładach.

```derivation
title: 'Przykład 4: Zero przez zero – rozkład na czynniki'
task: '\lim_{x \to 3} \frac{x^2 - x - 6}{x^2 - 9}'
idea: 'Po podstawieniu $x = 3$ licznik i mianownik dają zero: $3^2 - 3 - 6 = 0$ oraz $3^2 - 9 = 0$ – symbol $\left[\frac{0}{0}\right]$. Skoro oba wielomiany zerują się w $3$, oba mają czynnik $(x - 3)$. Rozkładamy je na czynniki, skracamy $(x - 3)$ i dopiero wtedy podstawiamy.'
steps:
  - eq: '\lim_{x \to 3} \frac{x^2 - x - 6}{x^2 - 9}'
    op: 'Rozkładamy licznik i mianownik na czynniki'
    why: 'Licznik: $\Delta = (-1)^2 - 4 \cdot 1 \cdot (-6) = 25$, pierwiastki $x_1 = \frac{1 - 5}{2} = -2$ i $x_2 = \frac{1 + 5}{2} = 3$, więc $x^2 - x - 6 = (x - 3)(x + 2)$. Mianownik to różnica kwadratów: $x^2 - 9 = (x - 3)(x + 3)$.'
  - eq: '\lim_{x \to 3} \frac{(x - 3)(x + 2)}{(x - 3)(x + 3)}'
    op: 'Skracamy $(x - 3)$'
    why: 'Granica w punkcie $3$ zależy tylko od wartości dla $x$ bliskich $3$, ale różnych od $3$ – a dla nich $x - 3 \neq 0$, więc skracać wolno. Nowy wzór różni się od starego tylko w samym punkcie $3$, który na granicę nie wpływa.'
  - eq: '\lim_{x \to 3} \frac{x + 2}{x + 3}'
    op: 'Podstawiamy $x = 3$'
    why: 'Mianownik dąży do $6 \neq 0$, więc symbol nieoznaczony zniknął: granica ilorazu to iloraz granic, a te liczymy przez podstawienie.'
  - eq: '\frac{3 + 2}{3 + 3}'
final: '\lim_{x \to 3} \frac{x^2 - x - 6}{x^2 - 9} = \frac{5}{6}'
```

```derivation
title: 'Przykład 5: Zero przez zero z pierwiastkiem – sprzężenie'
task: '\lim_{x \to 4} \frac{\sqrt{x} - 2}{x - 4}'
idea: 'Funkcja jest określona dla $x \ge 0$, $x \neq 4$. Dla $x = 4$ licznik daje $\sqrt{4} - 2 = 0$, a mianownik $4 - 4 = 0$ – symbol $\left[\frac{0}{0}\right]$. Mnożymy licznik i mianownik przez wyrażenie sprzężone $\sqrt{x} + 2$: ze wzoru $(A - B)(A + B) = A^2 - B^2$ pierwiastek w liczniku zniknie i pojawi się czynnik $x - 4$ do skrócenia.'
steps:
  - eq: '\lim_{x \to 4} \frac{\sqrt{x} - 2}{x - 4}'
    op: 'Mnożymy licznik i mianownik przez $\sqrt{x} + 2$'
    why: 'To mnożenie ułamka przez $1 = \frac{\sqrt{x} + 2}{\sqrt{x} + 2}$, więc jego wartość się nie zmienia. Wolno, bo $\sqrt{x} + 2 \ge 2$, czyli nigdy nie jest zerem.'
  - eq: '\lim_{x \to 4} \frac{(\sqrt{x} - 2)(\sqrt{x} + 2)}{(x - 4)(\sqrt{x} + 2)}'
    op: 'Wymnażamy tylko licznik'
    why: '$(\sqrt{x} - 2)(\sqrt{x} + 2) = (\sqrt{x})^2 - 2^2 = x - 4$. Mianownika celowo nie wymnażamy – chcemy widzieć w nim czynnik $x - 4$, który zaraz się skróci.'
  - eq: '\lim_{x \to 4} \frac{x - 4}{(x - 4)(\sqrt{x} + 2)}'
    op: 'Skracamy $(x - 4)$'
    why: 'Przy $x \to 4$ bierzemy tylko $x \neq 4$, więc $x - 4 \neq 0$.'
  - eq: '\lim_{x \to 4} \frac{1}{\sqrt{x} + 2}'
    op: 'Podstawiamy $x = 4$'
    why: 'Mianownik dąży do $\sqrt{4} + 2 = 4 \neq 0$ – symbol nieoznaczony zniknął.'
  - eq: '\frac{1}{\sqrt{4} + 2}'
final: '\lim_{x \to 4} \frac{\sqrt{x} - 2}{x - 4} = \frac{1}{4}'
result: 'Warto zapamiętać tę technikę – w następnej lekcji dokładnie tym sposobem wyznaczymy pochodną funkcji $f(x) = \sqrt{x}$ w punkcie.'
```

```callout
kind: wskazowka
title: Mapa strategii obliczania granic funkcji
text: |
  1. **Najpierw sprawdź licznik i mianownik w punkcie $x_0$:** jeśli mianownik dąży do liczby różnej od zera, zastosuj arytmetykę granic wprost (podstaw $x_0$).
  2. **Postać $\left[\frac{a}{0}\right]$ dla $a \neq 0$:** zbadaj znak mianownika osobno dla $x \to x_0^-$ oraz $x \to x_0^+$ ($\left[0^+\right]$ czy $\left[0^-\right]$), aby określić znak nieskończoności ($+\infty$ albo $-\infty$).
  3. **Postać $\left[\frac{0}{0}\right]$ z wielomianami:** rozłóż licznik i mianownik na czynniki i skróć czynnik $(x - x_0)$.
  4. **Postać $\left[\frac{0}{0}\right]$ z pierwiastkiem:** pomnóż licznik i mianownik przez wyrażenie sprzężone, część ułamka bez pierwiastka pozostaw w postaci iloczynowej (nie wymnażaj jej nawiasów) i skróć $(x - x_0)$.
  5. **Granica przy $x \to +\infty$ lub $x \to -\infty$:** wyłącz przed nawias najwyższą potęgę zmiennej $x$ w liczniku i w mianowniku (pod pierwiastkiem odpowiednią parzystą potęgę, np. $x^2$), skróć wspólny czynnik i zastosuj granicę $\frac{c}{x^k} \to 0$ (przy $x \to -\infty$ pamiętaj, że $\sqrt{x^2} = \lvert x \rvert = -x$).
```

## Zadania do samodzielnego rozwiązania

```reveal
title: 'Zadanie 1: Funkcja wymierna z symbolem zero przez zero'
prompt: 'Oblicz granicę funkcji $\lim_{x \to 2} \frac{x^2 - 5x + 6}{x^2 - 4}$.'
hint: 'Sprawdź, czy dla $x = 2$ zerują się zarówno licznik, jak i mianownik. Następnie rozłóż licznik i mianownik na czynniki, aby wyodrębnić i skrócić wspólny czynnik $(x - 2)$.'
idea: 'Dla $x = 2$ licznik daje $2^2 - 5 \cdot 2 + 6 = 0$, a mianownik $2^2 - 4 = 0$ – symbol $\left[\frac{0}{0}\right]$. Oba wielomiany zerują się w $2$, więc oba mają czynnik $(x - 2)$: rozkładamy, skracamy i dopiero wtedy podstawiamy.'
steps:
  - eq: '\lim_{x \to 2} \frac{x^2 - 5x + 6}{x^2 - 4}'
    op: 'Rozkładamy licznik i mianownik na czynniki'
    why: 'Licznik: $\Delta = (-5)^2 - 4 \cdot 1 \cdot 6 = 1$, pierwiastki $x_1 = 2$ i $x_2 = 3$, więc $x^2 - 5x + 6 = (x - 2)(x - 3)$. Mianownik to różnica kwadratów: $x^2 - 4 = (x - 2)(x + 2)$.'
  - eq: '\lim_{x \to 2} \frac{(x - 2)(x - 3)}{(x - 2)(x + 2)}'
    op: 'Skracamy $(x - 2)$'
    why: 'Przy $x \to 2$ bierzemy tylko $x \neq 2$, więc $x - 2 \neq 0$ i wolno przez nie dzielić.'
  - eq: '\lim_{x \to 2} \frac{x - 3}{x + 2}'
    op: 'Podstawiamy $x = 2$'
    why: 'Mianownik dąży do $2 + 2 = 4 \neq 0$, więc granica ilorazu to iloraz granic.'
  - eq: '\frac{2 - 3}{2 + 2}'
final: '\lim_{x \to 2} \frac{x^2 - 5x + 6}{x^2 - 4} = -\frac{1}{4}'
```

```reveal
title: 'Zadanie 2: Granice jednostronne przy ujemnym liczniku'
prompt: 'Wyznacz granice jednostronne funkcji $f(x) = \frac{2x - 5}{x - 1}$ w punkcie $x_0 = 1$ oraz ustal, czy istnieje granica obustronna $\lim_{x \to 1} f(x)$.'
hint: 'Najpierw oblicz granicę licznika $2x - 5$ przy $x \to 1$. Zwróć szczególną uwagę na znak tego licznika – jest on ujemny, co odwraca znaki granic jednostronnych!'
idea: 'Licznik $2x - 5$ dąży do $-3$, a mianownik $x - 1$ do $0$, więc wartości uciekają do nieskończoności. Znak ilorazu ustalamy jak przy mnożeniu: licznik jest ujemny, więc wynik ma znak przeciwny do znaku mianownika – a ten po obu stronach liczby $1$ jest inny.'
parts:
  - label: 'a) z lewej: $x \to 1^-$'
    task: '\lim_{x \to 1^-} \frac{2x - 5}{x - 1}'
    steps:
      - text: 'Dla $x < 1$ mianownik jest ujemny i zbliża się do zera: $x - 1 \to 0^-$.'
        eq: '\lim_{x \to 1^-} \frac{2x - 5}{x - 1} = \left[\frac{-3}{0^-}\right]'
        op: 'Liczba ujemna przez bardzo małą ujemną'
        why: 'Minus przez minus daje plus, a dzielenie przez coraz mniejszą liczbę daje coraz większy wynik. Na przykład dla $x = 0{,}99$: $\frac{-3{,}02}{-0{,}01} = 302$.'
    final: '\lim_{x \to 1^-} f(x) = +\infty'
  - label: 'b) z prawej: $x \to 1^+$'
    task: '\lim_{x \to 1^+} \frac{2x - 5}{x - 1}'
    steps:
      - text: 'Dla $x > 1$ mianownik jest dodatni i zbliża się do zera: $x - 1 \to 0^+$.'
        eq: '\lim_{x \to 1^+} \frac{2x - 5}{x - 1} = \left[\frac{-3}{0^+}\right]'
        op: 'Liczba ujemna przez bardzo małą dodatnią'
        why: 'Minus przez plus daje minus, a wartość bezwzględna rośnie bez ograniczeń. Na przykład dla $x = 1{,}01$: $\frac{-2{,}98}{0{,}01} = -298$.'
    final: '\lim_{x \to 1^+} f(x) = -\infty'
result: 'Granice jednostronne są różne: $\lim_{x \to 1^-} f(x) = +\infty \neq -\infty = \lim_{x \to 1^+} f(x)$, dlatego granica obustronna w punkcie $x_0 = 1$ nie istnieje.'
```

```reveal
title: 'Zadanie 3: Granica w minus nieskończoności z pierwiastkiem w mianowniku'
prompt: 'Oblicz granicę funkcji $\lim_{x \to -\infty} \frac{6x + 5}{\sqrt{4x^2 + 1}}$.'
hint: 'Wyłącz $x^2$ przed nawias pod pierwiastkiem, ale pamiętaj: skoro $x \to -\infty$, to argument $x$ jest ujemny, więc $\sqrt{x^2} = \lvert x \rvert = -x$!'
idea: 'Przy $x \to -\infty$ licznik dąży do $-\infty$, a mianownik do $+\infty$ – symbol $\left[\frac{\infty}{\infty}\right]$. Wyłączamy najwyższe potęgi $x$, skracamy i korzystamy z tego, że ułamki typu $\frac{5}{x}$ dążą do zera. Pułapka: $\sqrt{x^2} = \lvert x \rvert = -x$ dla ujemnych $x$.'
steps:
  - eq: '\lim_{x \to -\infty} \frac{6x + 5}{\sqrt{4x^2 + 1}}'
    op: 'Wyłączamy $x$ w liczniku i $x^2$ pod pierwiastkiem'
    why: 'To rozdzielność czytana od tyłu: $x\left(6 + \frac{5}{x}\right) = 6x + 5$. Przy ogromnych $\lvert x \rvert$ liczą się tylko najwyższe potęgi – składniki $5$ i $1$ tracą znaczenie.'
  - eq: '\lim_{x \to -\infty} \frac{x\left(6 + \frac{5}{x}\right)}{\sqrt{x^2\left(4 + \frac{1}{x^2}\right)}}'
    op: 'Wyciągamy $\sqrt{x^2} = \lvert x \rvert$ przed pierwiastek'
    why: 'Pierwiastek iloczynu to iloczyn pierwiastków, a pierwiastek arytmetyczny jest nieujemny – dlatego $\sqrt{x^2} = \lvert x \rvert$, a nie $x$.'
  - eq: '\lim_{x \to -\infty} \frac{x\left(6 + \frac{5}{x}\right)}{\lvert x \rvert\sqrt{4 + \frac{1}{x^2}}}'
    op: 'Zastępujemy $\lvert x \rvert$ przez $-x$'
    why: 'Dla $x < 0$ wartość bezwzględna to liczba przeciwna: $\lvert x \rvert = -x$, np. $\lvert -5 \rvert = 5 = -(-5)$.'
  - eq: '\lim_{x \to -\infty} \frac{x\left(6 + \frac{5}{x}\right)}{-x\sqrt{4 + \frac{1}{x^2}}}'
    op: 'Skracamy $x$'
    why: 'Bierzemy tylko $x < 0$, więc $x \neq 0$ i wolno przez nie skracać. Minus zostaje w mianowniku – to on da ujemny wynik.'
  - eq: '\lim_{x \to -\infty} \frac{6 + \frac{5}{x}}{-\sqrt{4 + \frac{1}{x^2}}}'
    op: 'Przechodzimy do granicy: $\frac{5}{x} \to 0$ i $\frac{1}{x^2} \to 0$'
    why: 'Mianownik dąży do $-\sqrt{4} = -2 \neq 0$, więc granica ilorazu to iloraz granic.'
  - eq: '\frac{6 + 0}{-\sqrt{4 + 0}} = \frac{6}{-2}'
final: '\lim_{x \to -\infty} \frac{6x + 5}{\sqrt{4x^2 + 1}} = -3'
result: 'Szybka kontrola znaku: dla ujemnego $x = -1\,000$ licznik $6x + 5$ jest ujemny ($-5\,995$), a pierwiastek w mianowniku jest dodatni ($\approx 2\,000$), więc ułamek musi być ujemny ($\approx -3$).'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Dla pewnej funkcji $f$ zachodzą równości $\lim_{x \to 1^-} f(x) = 2$, $\lim_{x \to 1^+} f(x) = 2$ oraz $f(1) = 7$. Ile wynosi granica obustronna $\lim_{x \to 1} f(x)$?'
    options:
      - text: '$7$'
        feedback: 'Liczba $7$ to wartość funkcji $f$ w samym punkcie $x = 1$. Granica funkcji w punkcie zależy wyłącznie od wartości w sąsiedztwie tego punktu ($x \neq 1$), a nie od $f(1)$.'
      - text: '$2$'
        correct: true
      - text: 'Granica nie istnieje, ponieważ $f(1) \neq 2$.'
        feedback: 'Warunek $f(1) = \lim_{x \to 1} f(x)$ dotyczy ciągłości funkcji, a nie samego istnienia granicy. Do istnienia granicy wystarcza równość obu granic jednostronnych.'
      - text: '$4{,}5$'
        feedback: 'Granicy nie obliczamy jako średniej arytmetycznej wartości $2$ oraz $7$. Wartość $f(1)$ w ogóle nie wchodzi do definicji granicy.'
    explanation: |
      Granica obustronna funkcji $f$ w punkcie $x_0 = 1$ istnieje wtedy i tylko wtedy, gdy obie granice jednostronne istnieją i są sobie równe:

      $$
      \lim_{x \to 1^-} f(x) = \lim_{x \to 1^+} f(x) = 2
      $$

      Wartość $f(1) = 7$ w samym punkcie nie wpływa na granicę, więc $\lim_{x \to 1} f(x) = 2$.
  - question: 'Oblicz granicę $\lim_{x \to 5} \frac{x^2 - 25}{x - 5}$.'
    options:
      - text: '$0$'
        feedback: 'Podstawienie $x = 5$ daje symbol nieoznaczony $\left[\frac{0}{0}\right]$, a nie zero! Rozłóż licznik wzorem na różnicę kwadratów.'
      - text: '$5$'
        feedback: 'Po skróceniu $(x - 5)$ w liczniku zostaje wyrażenie $x + 5$, a nie samo $x$. Podstaw $x = 5$ do sumy $x + 5$.'
      - text: 'Granica nie istnieje, bo $x = 5$ nie należy do dziedziny.'
        feedback: 'Punkt $x = 5$ rzeczywiście leży poza dziedziną, ale granica bada argumenty $x \neq 5$ tuż obok piątki – w tym punkcie wykres ma „dziurę” na skończonej wysokości.'
      - text: '$10$'
        correct: true
    explanation: |
      Mamy symbol nieoznaczony $\left[\frac{0}{0}\right]$. Rozkładamy licznik wzorem na różnicę kwadratów $x^2 - 25 = (x - 5)(x + 5)$:

      $$
      \lim_{x \to 5} \frac{(x - 5)(x + 5)}{x - 5}
      $$

      Dla $x \neq 5$ skracamy niezerowy czynnik $(x - 5)$ i przechodzimy do granicy:

      $$
      \lim_{x \to 5} (x + 5) = 5 + 5 = 10
      $$
  - question: 'Ile wynosi granica lewostronna $\lim_{x \to 3^-} \frac{2}{x - 3}$?'
    options:
      - text: '$-\infty$'
        correct: true
      - text: '$+\infty$'
        feedback: 'Sprawdź znak mianownika dla argumentów $x < 3$: jeśli $x = 2{,}99$, to $x - 3 = -0{,}01 < 0$. Liczba dodatnia podzielona przez małą liczbę ujemną daje wielką liczbę ujemną.'
      - text: '$0$'
        feedback: 'Do zera dąży mianownik, nie cały ułamek! Dzielenie stałej $2$ przez bardzo małe liczby daje wyniki bardzo duże co do wartości bezwzględnej.'
      - text: '$2$'
        feedback: 'Liczba $2$ jest samym licznikiem, podczas gdy mianownik $x - 3$ zbliża się do zera, a nie do jedynki.'
    explanation: |
      Licznik ma stałą wartość dodatnią $2$. Gdy $x \to 3^-$, argument $x$ spełnia nierówność $x < 3$, więc różnica $x - 3$ jest ujemna i dąży do zera ($x - 3 \to 0^-$).

      $$
      \lim_{x \to 3^-} \frac{2}{x - 3} = \left[\frac{2}{0^-}\right] = -\infty
      $$
  - question: 'Ile wynosi granica lewostronna $\lim_{x \to -2^-} \frac{\lvert x + 2 \rvert}{x + 2}$?'
    options:
      - text: '$1$'
        feedback: 'Wartość $1$ otrzymasz dla argumentów większych od $-2$ (na przykład $x = -1{,}9$), gdzie $x + 2 > 0$. Tutaj badamy lewą stronę punktu $-2$, czyli $x < -2$.'
      - text: '$0$'
        feedback: 'Ułamek ma w liczniku i mianowniku liczby o tej samej wartości bezwzględnej, więc dla każdego $x \neq -2$ przyjmuje wartość równą $1$ lub $-1$, nigdy $0$.'
      - text: '$-1$'
        correct: true
      - text: '$-2$'
        feedback: 'Liczba $-2$ to punkt, do którego dąży argument $x$, a nie wartość ułamka $\frac{\lvert x + 2 \rvert}{x + 2}$.'
    explanation: |
      Dla granicy lewostronnej $x \to -2^-$ argument $x$ spełnia nierówność $x < -2$ (na przykład $x = -2{,}1$). Wówczas wyrażenie $x + 2$ jest ujemne, więc $\lvert x + 2 \rvert = -(x + 2)$.

      $$
      \lim_{x \to -2^-} \frac{-(x + 2)}{x + 2} = \lim_{x \to -2^-} (-1) = -1
      $$
```

## Podsumowanie

- **Sens granicy funkcji w punkcie:** zapis $\lim_{x \to x_0} f(x) = g$ oznacza, że dla argumentów $x$ zbliżających się dowolnie blisko do $x_0$ (z pominięciem samego punktu $x = x_0$) wartości funkcji $f(x)$ zbliżają się dowolnie blisko liczby $g$. Wartość $f(x_0)$ nie wpływa na granicę.
- **Kryterium granic jednostronnych:** granica obustronna $\lim_{x \to x_0} f(x)$ istnieje wtedy i tylko wtedy, gdy obie granice jednostronne (lewostronna $x \to x_0^-$ i prawostronna $x \to x_0^+$) istnieją i są sobie równe.
- **Granice niewłaściwe w punkcie:** gdy licznik dąży do liczby niezerowej, a mianownik do zera, o znaku nieskończoności ($+\infty$ lub $-\infty$) decydują wspólnie znak licznika oraz znak mianownika ($\left[0^+\right]$ czy $\left[0^-\right]$).
- **Usuwanie symbolu $\left[\frac{0}{0}\right]$:** przekształć wzór tak, aby wyodrębnić i skrócić wspólny czynnik $(x - x_0)$ – przez rozkład wielomianów na czynniki albo przez rozszerzenie ułamka wyrażeniem sprzężonym.
- **Granice w $\pm\infty$ z pierwiastkami:** wyłączaj najwyższą potęgę zmiennej $x$ przed nawias w liczniku i w mianowniku (pod pierwiastkiem odpowiednią parzystą potęgę, np. $x^2$), skróć wspólny czynnik i pamiętaj o fundamentalnej różnicy znaków: $\sqrt{x^2} = \lvert x \rvert = x$ dla $x \to +\infty$, natomiast $\sqrt{x^2} = \lvert x \rvert = -x$ dla $x \to -\infty$.
