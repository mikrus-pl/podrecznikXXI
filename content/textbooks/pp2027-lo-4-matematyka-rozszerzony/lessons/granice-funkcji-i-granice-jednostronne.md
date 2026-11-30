---
title: 'Granice funkcji i granice jednostronne: co dzieje się tuż obok punktu?'
requirements: ["III.8"]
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

Wyobraź sobie funkcję wymierną opisaną wzorem:

$$
f(x) = \frac{x^2 - 4}{x - 2}
$$

Dziedziną tej funkcji jest zbiór $D = \mathbb{R} \setminus \{2\}$, ponieważ dla argumentu $x = 2$ mianownik $x - 2$ przyjmuje wartość zero. Gdy spróbujesz podstawić liczbę $x = 2$ do wzoru funkcji $f$, otrzymasz wyrażenie $\frac{0}{0}$, które nie jest liczbą rzeczywistą. Zwykła algebra zatrzymuje się w tym miejscu i mówi jedynie: „w punkcie $x = 2$ wykres ma dziurę”.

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
    text: 'Dopisujemy sztucznie $f(2) = 1$ (pełna kropka). Punkty obok dalej zmierzają do $4$: granica nie patrzy na sam punkt $2$, tylko na jego sąsiedztwo.'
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

Sprawdźmy jednak, co dzieje się z wartościami funkcji $f(x)$ dla argumentów $x$ leżących **tuż obok** liczby $2$ – zarówno po jej lewej stronie ($x < 2$), jak i po jej prawej stronie ($x > 2$). Obliczmy kilka konkretnych wartości i zestawmy je w tabeli:

| Argument $x$ po lewej stronie ($x < 2$) | Wartość $f(x)$ | Argument $x$ po prawej stronie ($x > 2$) | Wartość $f(x)$ |
|---|---|---|---|
| $1{,}9$ | $3{,}9$ | $2{,}1$ | $4{,}1$ |
| $1{,}99$ | $3{,}99$ | $2{,}01$ | $4{,}01$ |
| $1{,}999$ | $3{,}999$ | $2{,}001$ | $4{,}001$ |
| $1{,}9999$ | $3{,}9999$ | $2{,}0001$ | $4{,}0001$ |

Wynik tabeli jest uderzający: chociaż funkcja $f$ nie istnieje w punkcie $x = 2$, to im bliżej liczby $2$ wybieramy argument $x$, tym bliżej liczby $4$ ląduje wartość $f(x)$! Dzieje się tak dlatego, że dla każdego argumentu $x \neq 2$ licznik można rozłożyć wzorem na różnicę kwadratów jako $(x - 2)(x + 2)$, a następnie skrócić niezerowy czynnik $x - 2$, uzyskując dla każdego $x \neq 2$ prosty wzór $f(x) = x + 2$. Wykres funkcji $f$ wygląda więc dokładnie jak prosta $y = x + 2$, z której wyjęto jeden punkt $(2,\; 4)$.

Po co matematycy wymyślili pojęcie **granicy funkcji**? Podstawianie liczby do wzoru działa wyłącznie wewnątrz dziedziny i jest bezradne wobec „dziur” na wykresie, nagłych skoków (jak w cenniku przesyłek zależnym od wagi) albo ucieczki wykresu do nieskończoności przy asymptocie. Granica funkcji rozwiązuje dokładnie to ograniczenie: pozwala precyzyjnie opisać **kierunek i cel**, do którego zmierzają wartości $f(x)$, gdy argument $x$ zbliża się dowolnie blisko punktu $x_0$, **bez dotykania samego punktu $x_0$**. W kolejnych lekcjach właśnie ta idea pozwoli nam zdefiniować prędkość chwilową i pochodną funkcji.

```recap
title: Zanim zaczniesz – przypomnij sobie dziedzinę funkcji i wykres hiperboli
prompt: Otwórz wybraną kartę, aby odświeżyć pojęcia z poziomu podstawowego, na których budujemy granice funkcji.
tabs:
  - label: Funkcja i jej wykres
    text: 'Wykres funkcji $f$ składa się ze wszystkich punktów $(x,\; f(x))$, gdzie argument $x$ należy do dziedziny $D$. Odczytanie zachowania funkcji przy danym argumencie oznacza obserwowanie wysokości punktu $(x,\; f(x))$ nad osią $Ox$.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/funkcja-i-jej-wykres
    linkLabel: Wróć do funkcji i jej wykresu
  - label: Równania wymierne i dziedzina
    text: 'W wyrażeniu wymiernym mianownik musi być różny od zera. Wartości wykluczone z dziedziny (miejsca zerowe mianownika) są najczęstszymi punktami, w których badamy granice funkcji.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/rownania-wymierne-i-dziedzina
    linkLabel: Wróć do wyrażeń wymiernych i dziedziny
  - label: Odwrotna proporcjonalność
    text: 'Dla funkcji $y = \frac{a}{x}$ (gdzie $a \neq 0$) wykres ma dwie gałęzie hiperboli zbliżające się do osi układu współrzędnych. Gdy argument $x$ zbliża się do zera, wartości $\frac{a}{x}$ rosną lub maleją nieograniczenie.'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/funkcja-odwrotna-proporcjonalnosc
    linkLabel: Wróć do odwrotnej proporcjonalności
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Badanie granicy w punkcie spoza dziedziny wyjaśnia, czy wykres ma w tym miejscu „dziurę” (granica skończona), skok (różne granice z obu stron), czy pionową asymptotę jak w hiperboli (granica nieskończona).'
```

## Granica funkcji w punkcie i granice jednostronne

W klasie trzeciej poznaliśmy granice ciągów $(a_n)$. W ciągu indeks $n$ jest liczbą naturalną i może wędrować tylko w jedną stronę – ku $+\infty$. Z funkcją zmiennej rzeczywistej $x$ sprawa jest bogatsza: na osi liczbowej do ustalonego punktu $x_0$ można zbliżać się na **dwa sposoby**:
- **z lewej strony**, czyli przez argumenty mniejsze od $x_0$ ($x < x_0$) – zapisujemy to symbolem $x \to x_0^-$,
- **z prawej strony**, czyli przez argumenty większe od $x_0$ ($x > x_0$) – zapisujemy to symbolem $x \to x_0^+$.

Dlaczego rozróżnienie lewej i prawej strony jest tak ważne? Rozważ funkcję określoną dla $x \neq 3$ wzorem:

$$
g(x) = \frac{\lvert x - 3 \rvert}{x - 3}
$$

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

Sprawdźmy wartości funkcji $g(x)$ tuż obok punktu $x_0 = 3$:
- dla argumentów mniejszych od $3$ (na przykład $x = 2{,}9$ lub $x = 2{,}999$) różnica $x - 3$ jest ujemna, więc wartość bezwzględna $\lvert x - 3 \rvert$ jest równa $-(x - 3)$, skąd cały ułamek $g(x)$ wynosi stale $-1$,
- dla argumentów większych od $3$ (na przykład $x = 3{,}1$ lub $x = 3{,}001$) różnica $x - 3$ jest dodatnia, więc wartość bezwzględna $\lvert x - 3 \rvert$ jest równa $x - 3$, skąd cały ułamek $g(x)$ wynosi stale $1$.

Z lewej strony wykres funkcji $g$ dąży do wysokości $-1$, a z prawej strony do wysokości $1$. Obie granice jednostronne istnieją, lecz wskazują **dwa różne poziomy**! W takiej sytuacji mówimy, że granica obustronna w punkcie $x_0 = 3$ nie istnieje.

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
title: 'Przykład 1: Granice jednostronne funkcji z wartością bezwzględną'
intro: 'Zbadamy granice jednostronne funkcji $g(x) = \frac{\lvert x - 3 \rvert}{x - 3} + 2x$ w punkcie $x_0 = 3$ i sprawdzimy, czy istnieje granica obustronna w tym punkcie.'
steps:
  - label: Krok 1 – Granica lewostronna (argumenty mniejsze od 3)
    text: 'Dla granicy lewostronnej rozważamy wyłącznie argumenty $x < 3$, więc wyrażenie $x - 3$ pod wartością bezwzględną jest ujemne.'
    eq: '\lim_{x \to 3^-} \left(\frac{\lvert x - 3 \rvert}{x - 3} + 2x\right)'
    op: 'Opuszczamy wartość bezwzględną ze zmianą znaku: $\lvert x - 3 \rvert = -(x - 3)$ dla $x < 3$'
    why: 'Z definicji wartości bezwzględnej dla każdej liczby ujemnej $u < 0$ zachodzi $\lvert u \rvert = -u$.'
  - eq: '\lim_{x \to 3^-} \left(\frac{-(x - 3)}{x - 3} + 2x\right)'
    op: 'Skracamy czynnik $x - 3$ w liczniku i mianowniku'
    why: 'W granicy przy $x \to 3^-$ argument $x$ jest ściśle mniejszy od $3$, więc różnica $x - 3$ jest różna od zera i dzielenie przez $x - 3$ jest całkowicie legalne.'
  - eq: '\lim_{x \to 3^-} (-1 + 2x)'
    op: 'Podstawiamy $x = 3$ do uproszczonego wyrażenia liniowego $-1 + 2x$'
    why: 'Wyrażenie $-1 + 2x$ jest wielomianem bez żadnych punktów wykluczonych, więc jego granicę wyznaczamy przez podstawienie.'
  - eq: '-1 + 2 \cdot 3 = 5'
    op: 'Przechodzimy do obliczenia granicy prawostronnej, czyli dla argumentów $x > 3$'
    why: 'Aby rozstrzygnąć istnienie granicy obustronnej, musimy znać granicę z obu stron punktu $x_0 = 3$.'
  - label: Krok 2 – Granica prawostronna (argumenty większe od 3)
    text: 'Dla argumentów $x > 3$ wyrażenie $x - 3$ jest dodatnie, więc opuszczamy wartość bezwzględną bez zmiany znaku.'
    eq: '\lim_{x \to 3^+} \left(\frac{\lvert x - 3 \rvert}{x - 3} + 2x\right)'
    op: 'Opuszczamy wartość bezwzględną bez zmiany znaku: $\lvert x - 3 \rvert = x - 3$ dla $x > 3$'
    why: 'Dla każdej liczby dodatniej $u > 0$ zachodzi $\lvert u \rvert = u$.'
  - eq: '\lim_{x \to 3^+} \left(\frac{x - 3}{x - 3} + 2x\right)'
    op: 'Skracamy niezerowy czynnik $x - 3$ w liczniku i mianowniku'
    why: 'Dla $x > 3$ mamy $x - 3 \neq 0$, więc dzielenie licznika i mianownika przez $x - 3$ jest całkowicie legalne.'
  - eq: '\lim_{x \to 3^+} (1 + 2x)'
    op: 'Podstawiamy $x = 3$ do uproszczonego wyrażenia liniowego $1 + 2x$'
    why: 'Po skróceniu wyrażenie $1 + 2x$ jest wielomianem bez żadnych punktów wykluczonych.'
  - eq: '1 + 2 \cdot 3 = 7'
    op: 'Porównujemy otrzymaną granicę lewostronną i granicę prawostronną'
    why: 'Granica obustronna istnieje wyłącznie wtedy, gdy wartości obu granic jednostronnych są równe.'
  - label: Krok 3 – Wniosek o granicy obustronnej
    eq: '\lim_{x \to 3^-} g(x) = 5 \neq 7 = \lim_{x \to 3^+} g(x)'
    note: 'W punkcie $x_0 = 3$ wykres funkcji $g$ wykonuje skok o $2$ jednostki w górę.'
result: 'Granica lewostronna wynosi $5$, granica prawostronna wynosi $7$, więc granica obustronna $\lim_{x \to 3} g(x)$ nie istnieje.'
```

## Granice niewłaściwe oraz granice w plus i minus nieskończoności

Najpierw zobacz na wykresie, co dzieje się z wartościami, gdy mianownik zbliża się do zera, a licznik nie.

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

Dotychczas wartości funkcji dążyły do konkretnych, skończonych liczb. Sprawdźmy teraz, co dzieje się z funkcją $h(x) = \frac{1}{x - 2}$ w pobliżu punktu $x_0 = 2$. Tutaj licznik jest stały i wynosi $1$ (jest różny od zera!), podczas gdy mianownik $x - 2$ zbliża się do zera. Zobaczmy wartości liczbowe:
- dla $x = 2{,}01$ ($x > 2$) mianownik wynosi $0{,}01$, więc wartość $h(2{,}01)$ jest równa $100$, a dla $x = 2{,}0001$ otrzymujemy $h(2{,}0001) = 10\,000$ – wartości funkcji $h$ rosną nieograniczenie ku $+\infty$,
- dla $x = 1{,}99$ ($x < 2$) mianownik wynosi $-0{,}01$, więc wartość $h(1{,}99)$ jest równa $-100$, a dla $x = 1{,}9999$ otrzymujemy $h(1{,}9999) = -10\,000$ – wartości funkcji $h$ maleją nieograniczenie ku $-\infty$.

Zauważ kluczowy mechanizm: gdy dzielisz niezerową liczbę przez liczbę coraz bliższą zeru, wynik rośnie co do wartości bezwzględnej bez ograniczeń. O tym, czy wynikiem jest **$+\infty$**, czy **$-\infty$**, decydują **dwa znaki**: znak granicy licznika oraz znak mianownika dążącego do zera! W rachunkach pomocniczych oznaczamy dążenie do zera po liczbach dodatnich symbolem $\left[0^+\right]$, a po liczbach ujemnych symbolem $\left[0^-\right]$. Wówczas obowiązuje zwykła reguła znaków dzielenia:
- liczba dodatnia podzielona przez $\left[0^+\right]$ daje $+\infty$, a przez $\left[0^-\right]$ daje $-\infty$,
- liczba ujemna podzielona przez $\left[0^+\right]$ daje $-\infty$, a przez $\left[0^-\right]$ daje $+\infty$.

Porównaj teraz funkcję $h(x) = \frac{1}{x - 2}$ z funkcją $k(x) = \frac{1}{(x - 2)^2}$. W funkcji $k(x)$ kwadrat $(x - 2)^2$ jest **zawsze dodatni** zarówno dla $x < 2$, jak i dla $x > 2$. Dlatego po obu stronach punktu $x_0 = 2$ mianownik dąży do $\left[0^+\right]$, skąd obie granice jednostronne są równe $+\infty$. Zapisujemy wtedy granicę obustronną niewłaściwą: $\lim_{x \to 2} \frac{1}{(x - 2)^2} = +\infty$.

```derivation
title: 'Przykład 2: Granice jednostronne niewłaściwe funkcji wymiernej'
intro: 'Obliczymy granice jednostronne funkcji $f(x) = \frac{x + 1}{x - 2}$ w punkcie $x_0 = 2$ oraz sprawdzimy, czy istnieje granica obustronna.'
steps:
  - label: Krok 1 – Ustalenie granic licznika i mianownika w punkcie 2
    text: 'Sprawdzamy, do jakich liczb dążą osobno licznik $x + 1$ oraz mianownik $x - 2$, gdy $x \to 2$.'
    eq: '\lim_{x \to 2} (x + 1) = 3, \qquad \lim_{x \to 2} (x - 2) = 0'
    op: 'Rozdzielamy badanie na granicę lewostronną ($x \to 2^-$) i prawostronną ($x \to 2^+$)'
    why: 'Licznik dąży do niezerowej liczby $3$, a mianownik dąży do zera – znak mianownika zmienia się przy przejściu przez liczbę $2$, więc granice z obu stron mogą mieć różne znaki.'
  - label: Krok 2 – Granica lewostronna (x mniejsze od 2)
    text: 'Gdy $x < 2$, różnica $x - 2$ jest ujemna i zbliża się do zera od dołu, czyli $x - 2 \to 0^-$. Licznik dąży do dodatniej liczby $3$.'
    eq: '\lim_{x \to 2^-} \frac{x + 1}{x - 2} = \left[\frac{3}{0^-}\right] = -\infty'
    op: 'Powtarzamy analizę znaku mianownika dla argumentów większych od $2$ ($x \to 2^+$)'
    why: 'Potrzebujemy granicy prawostronnej, aby porównać zachowanie obu gałęzi wykresu przy pionowej asymptocie $x = 2$.'
  - label: Krok 3 – Granica prawostronna (x większe od 2)
    text: 'Gdy $x > 2$, różnica $x - 2$ jest dodatnia i zbliża się do zera od góry, czyli $x - 2 \to 0^+$.'
    eq: '\lim_{x \to 2^+} \frac{x + 1}{x - 2} = \left[\frac{3}{0^+}\right] = +\infty'
    op: 'Zestawiamy obie granice jednostronne'
    why: 'Aby istniała granica obustronna (nawet niewłaściwa), obie granice jednostronne muszą być takie same.'
  - label: Krok 4 – Wniosek
    eq: '\lim_{x \to 2^-} f(x) = -\infty \neq +\infty = \lim_{x \to 2^+} f(x)'
    note: 'Z lewej strony prostej $x = 2$ wykres ucieka w dół do $-\infty$, a z prawej strony ucieka w górę do $+\infty$.'
result: 'Zachodzą równości $\lim_{x \to 2^-} f(x) = -\infty$ oraz $\lim_{x \to 2^+} f(x) = +\infty$, dlatego granica obustronna funkcji $f$ w punkcie $x_0 = 2$ nie istnieje.'
```

Podobnie jak dla ciągów, dla funkcji badamy również **granice w nieskończoności** – tyle że dla funkcji mamy aż dwa „końce” osi liczbowej: $x \to +\infty$ (bardzo duże liczby dodatnie) oraz $x \to -\infty$ (liczby ujemne o bardzo dużej wartości bezwzględnej). Dla każdej stałej $c \in \mathbb{R}$ i wykładnika naturalnego $k \ge 1$ ułamek $\frac{c}{x^k}$ dąży do $0$ zarówno przy $x \to +\infty$, jak i przy $x \to -\infty$ (dla dowolnego wykładnika rzeczywistego $k > 0$ zachodzi $\lim_{x \to +\infty} \frac{c}{x^k} = 0$, natomiast przy $x \to -\infty$ ograniczamy się do wykładników naturalnych, bo dla $x < 0$ potęga $x^k$ o wykładniku niecałkowitym może nie istnieć).

```callout
kind: zapamietaj
title: Pułapka minusa przy granicy w minus nieskończoności z pierwiastkiem
text: |
  Dla każdego $x \in \mathbb{R}$ zachodzi tożsamość $\sqrt{x^2} = \lvert x \rvert$.
  - Gdy obliczasz granicę przy $x \to +\infty$, argument $x$ jest **dodatni**, więc $\sqrt{x^2} = \lvert x \rvert = x$.
  - Gdy obliczasz granicę przy $x \to -\infty$, argument $x$ jest **ujemny**, więc $\sqrt{x^2} = \lvert x \rvert = -x$!

  Pominięcie tego minusa przy wyłączaniu $x^2$ spod pierwiastka dla $x \to -\infty$ zmienia znak końcowej granicy na przeciwny.
```

Gdy przy $x \to +\infty$ lub $x \to -\infty$ zarówno licznik, jak i mianownik uciekają do nieskończoności (symbol nieoznaczony $\left[\frac{\infty}{\infty}\right]$), wyłączamy przed nawias najwyższą potęgę zmiennej $x$ w liczniku i w mianowniku (pod pierwiastkiem odpowiednią parzystą potęgę, np. $x^2$), skracamy wspólny czynnik potęgowy i wykorzystujemy fakt, że ułamki postaci $\frac{c}{x^k}$ dążą do zera.

```derivation
title: 'Przykład 3: Granica funkcji w minus nieskończoności z pierwiastkiem w liczniku'
intro: 'Obliczymy granicę funkcji $\lim_{x \to -\infty} \frac{\sqrt{9x^2 + 4}}{3x - 1}$.'
steps:
  - label: Krok 1 – Rozpoznanie symbolu nieoznaczonego i wyłączenie czynnika dominującego
    text: 'Gdy $x \to -\infty$, licznik $\sqrt{9x^2 + 4}$ dąży do $+\infty$, a mianownik $3x - 1$ dąży do $-\infty$ (mamy symbol nieoznaczony typu $\left[\frac{\infty}{\infty}\right]$). Wyłączamy $x^2$ przed nawias pod pierwiastkiem w liczniku oraz $x$ przed nawias w mianowniku.'
    eq: '\lim_{x \to -\infty} \frac{\sqrt{x^2\left(9 + \frac{4}{x^2}\right)}}{x\left(3 - \frac{1}{x}\right)}'
    op: 'Wyciągamy czynnik $\sqrt{x^2} = \lvert x \rvert$ przed pierwiastek w liczniku'
    why: 'Dla każdej liczby rzeczywistej $x$ pierwiastek arytmetyczny z kwadratu wynosi $\sqrt{x^2} = \lvert x \rvert$, co chroni przed utratą znaku.'
  - label: Krok 2 – Zastosowanie znaku wartości bezwzględnej dla ujemnych argumentów
    eq: '\lim_{x \to -\infty} \frac{\lvert x \rvert \sqrt{9 + \frac{4}{x^2}}}{x\left(3 - \frac{1}{x}\right)}'
    op: 'Ponieważ $x \to -\infty$ (więc $x < 0$), zastępujemy $\lvert x \rvert$ wyrażeniem $-x$'
    why: 'Dla ujemnego $x$ liczba $-x$ jest dodatnia, zgodnie z wymogiem nieujemności pierwiastka arytmetycznego.'
  - eq: '\lim_{x \to -\infty} \frac{-x\sqrt{9 + \frac{4}{x^2}}}{x\left(3 - \frac{1}{x}\right)}'
    op: 'Skracamy niezerowy czynnik $x$ w liczniku i mianowniku'
    why: 'Przy $x \to -\infty$ rozważamy argumenty ujemne ($x \neq 0$), więc skrócenie przez $x$ jest uprawnione, a przed pierwiastkiem pozostaje znak minus.'
  - label: Krok 3 – Przejście do granicy
    eq: '\lim_{x \to -\infty} \frac{-\sqrt{9 + \frac{4}{x^2}}}{3 - \frac{1}{x}}'
    op: 'Korzystamy z granic $\lim_{x \to -\infty} \frac{4}{x^2} = 0$ oraz $\lim_{x \to -\infty} \frac{1}{x} = 0$ i stosujemy arytmetykę granic'
    why: 'Licznik dąży do $-\sqrt{9} = -3$, a mianownik do $3 \neq 0$, więc nie ma już symbolu nieoznaczonego.'
  - eq: '\frac{-\sqrt{9 + 0}}{3 - 0} = \frac{-3}{3} = -1'
    note: 'Szybka kontrola znaku: dla ujemnego $x = -1000$ pierwiastek w liczniku jest dodatni ($\approx 3000$), a mianownik $3x - 1$ ujemny ($-3001$), więc wynik musi być ujemny ($\approx -1$).'
result: 'Granica funkcji w minus nieskończoności wynosi $\lim_{x \to -\infty} \frac{\sqrt{9x^2 + 4}}{3x - 1} = -1$.'
```

## Usuwanie symboli nieoznaczonych w granicach funkcji

Dla granic funkcji w punkcie $x_0$ (oraz w $\pm\infty$) obowiązują dokładnie te same twierdzenia o **arytmetyce granic**, które znasz z ciągów: jeżeli dwie funkcje $f$ i $g$ mają w punkcie $x_0$ skończone granice $\lim_{x \to x_0} f(x) = a$ oraz $\lim_{x \to x_0} g(x) = b$, to granica sumy wynosi $a + b$, różnicy $a - b$, iloczynu $a \cdot b$, a ilorazu (dla $b \neq 0$) wynosi $\frac{a}{b}$. W praktyce dla wielomianów i funkcji wymiernych w każdym punkcie **należącym do dziedziny** granicę obliczamy po prostu przez bezpośrednie podstawienie $x = x_0$.

Prawdziwa praca zaczyna się wtedy, gdy po próbie podstawienia $x = x_0$ otrzymujesz **symbol nieoznaczony $\left[\frac{0}{0}\right]$**. Dlaczego $\left[\frac{0}{0}\right]$ jest nieoznaczone? Ponieważ ułamek, w którym i licznik, i mianownik zmierzają do zera, może dążyć do dowolnej liczby – zależy to od tego, który czynnik zmierza do zera szybciej. Aby ujawnić wynik, musimy **usunąć wspólny czynnik zerujący** ($x - x_0$) z licznika i mianownika. Mamy dwie główne metody:
1. **Rozkład wielomianów na czynniki** (wzory skróconego mnożenia, wyłączanie przed nawias, rozkład trójmianu kwadratowego lub twierdzenie Bézouta),
2. **Mnożenie licznika i mianownika przez wyrażenie sprzężone**, gdy w liczniku lub mianowniku pojawia się różnica lub suma z pierwiastkiem kwadratowym.

```recap
title: Przypomnienie – wzory skróconego mnożenia, wielomiany i odległość
prompt: Wybierz kartę, aby odświeżyć narzędzia algebraiczne służące do skracania czynnika zerującego w symbolu zero przez zero.
tabs:
  - label: Wzory skróconego mnożenia
    text: 'Różnica kwadratów $a^2 - b^2 = (a - b)(a + b)$ służy zarówno do rozkładu mianowników typu $x^2 - 9$, jak i do usuwania pierwiastków: $(\sqrt{x} - 2)(\sqrt{x} + 2) = x - 4$.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Wróć do wzorów skróconego mnożenia
  - label: Działania na wielomianach
    text: 'Trójmian kwadratowy $ax^2 + bx + c$ o pierwiastkach $x_1$ i $x_2$ zapisujemy w postaci iloczynowej $a(x - x_1)(x - x_2)$, co natychmiast odsłania wspólny czynnik.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/dzialania-na-wielomianach
    linkLabel: Wróć do wielomianów
  - label: Wartość bezwzględna i znak wyrażenia
    text: 'Wyrażenie $\lvert x - a \rvert$ jest równe $x - a$ dla $x \ge a$ oraz $-(x - a)$ dla $x < a$. Ponadto $\sqrt{x^2} = \lvert x \rvert$, co jest kluczowe przy granicach w minus nieskończoności.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/wartosc-bezwzgledna-jako-odleglosc
    linkLabel: Wróć do wartości bezwzględnej
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Jeśli wielomian zeruje się dla $x = x_0$, to dzieli się przez $(x - x_0)$. Wyciągnięcie czynnika $(x - x_0)$ z licznika i mianownika – przez rozkład albo przez sprzężenie – pozwala skrócić „winowajcę” symbolu $\left[\frac{0}{0}\right]$.'
```

Prześledźmy obie techniki na konkretnych przykładach.

```derivation
title: 'Przykład 4: Symbol nieoznaczony zero przez zero – rozkład na czynniki'
intro: 'Obliczymy granicę funkcji wymiernej $\lim_{x \to 3} \frac{x^2 - x - 6}{x^2 - 9}$.'
steps:
  - label: Krok 1 – Sprawdzenie wartości licznika i mianownika w punkcie 3
    text: 'Podstawiamy próbnie $x = 3$ do licznika i mianownika: $3^2 - 3 - 6 = 0$ oraz $3^2 - 9 = 0$. Otrzymujemy symbol nieoznaczony $\left[\frac{0}{0}\right]$.'
    eq: '\lim_{x \to 3} \frac{x^2 - x - 6}{x^2 - 9}'
    op: 'Rozkładamy na czynniki trójmian $x^2 - x - 6$ w liczniku oraz różnicę kwadratów $x^2 - 9$ w mianowniku'
    why: 'Skoro oba wielomiany zerują się dla $x = 3$, to oba mają wspólny czynnik $(x - 3)$, który po wyodrębnieniu będziemy mogli skrócić.'
  - label: Krok 2 – Postać iloczynowa licznika i mianownika
    text: 'Dla trójmianu $x^2 - x - 6$ wyróżnik wynosi $\Delta = (-1)^2 - 4 \cdot 1 \cdot (-6) = 25$, więc pierwiastkami są $x_1 = \frac{1 - 5}{2} = -2$ oraz $x_2 = \frac{1 + 5}{2} = 3$.'
    eq: '\lim_{x \to 3} \frac{(x - 3)(x + 2)}{(x - 3)(x + 3)}'
    op: 'Skracamy wspólny czynnik $(x - 3)$ w liczniku i mianowniku'
    why: 'Przy obliczaniu granicy dla $x \to 3$ rozważamy wyłącznie argumenty $x \neq 3$, dlatego czynnik $x - 3$ jest zawsze niezerowy i skrócenie jest w pełni uprawnione.'
  - label: Krok 3 – Przejście do granicy po usunięciu symbolu nieoznaczonego
    eq: '\lim_{x \to 3} \frac{x + 2}{x + 3}'
    op: 'Podstawiamy $x = 3$ do uproszczonego ułamka, korzystając z arytmetyki granic'
    why: 'Nowy mianownik $x + 3$ dąży do $6 \neq 0$, więc symbol nieoznaczony zniknął i możemy zastosować twierdzenie o granicy ilorazu.'
  - eq: '\frac{3 + 2}{3 + 3} = \frac{5}{6}'
    note: 'Skrócenie $(x - 3)$ zmieniło jedynie wzór funkcji w punkcie $x = 3$, który i tak nie wpływa na granicę.'
result: 'Granica badanej funkcji wynosi $\lim_{x \to 3} \frac{x^2 - x - 6}{x^2 - 9} = \frac{5}{6}$.'
```

```derivation
title: 'Przykład 5: Symbol nieoznaczony zero przez zero z pierwiastkiem – sprzężenie'
intro: 'Obliczymy granicę funkcji $\lim_{x \to 4} \frac{\sqrt{x} - 2}{x - 4}$ dla $x \ge 0$.'
steps:
  - label: Krok 1 – Rozpoznanie symbolu nieoznaczonego
    text: 'Dla $x = 4$ licznik daje $\sqrt{4} - 2 = 0$, a mianownik daje $4 - 4 = 0$. Mamy więc symbol nieoznaczony $\left[\frac{0}{0}\right]$.'
    eq: '\lim_{x \to 4} \frac{\sqrt{x} - 2}{x - 4}'
    op: 'Mnożymy licznik i mianownik przez wyrażenie sprzężone do licznika, czyli przez $\sqrt{x} + 2$'
    why: 'Dla każdego argumentu $x \ge 0$ suma $\sqrt{x} + 2$ wynosi co najmniej $2$ (jest więc niezerowa), dzięki czemu rozszerzenie ułamka nie zmienia jego wartości, a w liczniku pozwoli zastosować wzór $(A - B)(A + B) = A^2 - B^2$.'
  - label: Krok 2 – Rozszerzenie ułamka i zastosowanie wzoru skróconego mnożenia
    eq: '\lim_{x \to 4} \frac{(\sqrt{x} - 2)(\sqrt{x} + 2)}{(x - 4)(\sqrt{x} + 2)}'
    op: 'Wymnażamy nawiasy w liczniku ze wzoru $(A - B)(A + B) = A^2 - B^2$, natomiast mianownik zostawiamy w postaci iloczynowej'
    why: 'Nie wymnażamy mianownika, ponieważ chcemy zachować widoczny czynnik $(x - 4)$, który zaraz skróci się z licznikiem!'
  - eq: '\lim_{x \to 4} \frac{x - 4}{(x - 4)(\sqrt{x} + 2)}'
    op: 'Skracamy wspólny czynnik $(x - 4)$ w liczniku i mianowniku'
    why: 'W granicy przy $x \to 4$ argument $x$ jest różny od $4$, więc czynnik $x - 4$ jest niezerowy.'
  - label: Krok 3 – Obliczenie granicy końcowej
    eq: '\lim_{x \to 4} \frac{1}{\sqrt{x} + 2}'
    op: 'Korzystamy z arytmetyki granic, podstawiając $x = 4$'
    why: 'Mianownik $\sqrt{x} + 2$ dąży do $2 + 2 = 4 \neq 0$, więc ułamek nie jest już symbolem nieoznaczonym.'
  - eq: '\frac{1}{\sqrt{4} + 2} = \frac{1}{4}'
    note: 'Warto zapamiętać tę technikę – w następnej lekcji dokładnie tym sposobem wyznaczymy pochodną funkcji $f(x) = \sqrt{x}$ w punkcie!'
result: 'Granica badanej funkcji wynosi $\lim_{x \to 4} \frac{\sqrt{x} - 2}{x - 4} = \frac{1}{4}$.'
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
title: 'Zadanie 1: Granica funkcji wymiernej z symbolem zero przez zero'
prompt: 'Oblicz granicę funkcji $\lim_{x \to 2} \frac{x^2 - 5x + 6}{x^2 - 4}$.'
hint: 'Sprawdź, czy dla $x = 2$ zerują się zarówno licznik, jak i mianownik. Następnie rozłóż licznik i mianownik na czynniki, aby wyodrębnić i skrócić wspólny czynnik $(x - 2)$.'
steps:
  - label: Krok 1 – Rozpoznanie symbolu nieoznaczonego
    text: 'Po podstawieniu $x = 2$ licznik wynosi $2^2 - 5 \cdot 2 + 6 = 0$, a mianownik wynosi $2^2 - 4 = 0$. Mamy więc symbol nieoznaczony $\left[\frac{0}{0}\right]$.'
    eq: '\lim_{x \to 2} \frac{x^2 - 5x + 6}{x^2 - 4}'
    op: 'Rozkładamy na czynniki trójmian $x^2 - 5x + 6$ w liczniku oraz różnicę kwadratów $x^2 - 4$ w mianowniku'
    why: 'Wyróżnik licznika wynosi $\Delta = (-5)^2 - 4 \cdot 1 \cdot 6 = 1$, więc pierwiastkami licznika są $x_1 = 2$ oraz $x_2 = 3$. Wyodrębnienie czynnika $(x - 2)$ pozwoli usunąć zerowanie się mianownika.'
  - label: Krok 2 – Skrócenie wspólnego czynnika
    eq: '\lim_{x \to 2} \frac{(x - 2)(x - 3)}{(x - 2)(x + 2)}'
    op: 'Skracamy czynnik $(x - 2)$ w liczniku i mianowniku'
    why: 'W definicji granicy przy $x \to 2$ przyjmujemy $x \neq 2$, więc czynnik $x - 2$ jest niezerowy.'
  - eq: '\lim_{x \to 2} \frac{x - 3}{x + 2}'
    op: 'Podstawiamy $x = 2$ do uproszczonego ułamka na mocy arytmetyki granic'
    why: 'Nowy mianownik dąży do $2 + 2 = 4 \neq 0$, więc ułamek ma już jednoznaczną granicę skończoną.'
  - label: Krok 3 – Wyznaczenie wyniku
    eq: '\frac{2 - 3}{2 + 2} = -\frac{1}{4}'
result: 'Granica funkcji wynosi $\lim_{x \to 2} \frac{x^2 - 5x + 6}{x^2 - 4} = -\frac{1}{4}$.'
```

```reveal
title: 'Zadanie 2: Granice jednostronne funkcji z ujemnym licznikiem w punkcie'
prompt: 'Wyznacz granice jednostronne funkcji $f(x) = \frac{2x - 5}{x - 1}$ w punkcie $x_0 = 1$ oraz ustal, czy istnieje granica obustronna $\lim_{x \to 1} f(x)$.'
hint: 'Najpierw oblicz granicę licznika $2x - 5$ przy $x \to 1$. Zwróć szczególną uwagę na znak tego licznika – jest on ujemny, co odwraca znaki granic jednostronnych!'
steps:
  - label: Krok 1 – Granice licznika i mianownika w punkcie 1
    text: 'Sprawdzamy osobno, do jakich wartości dążą licznik $2x - 5$ oraz mianownik $x - 1$ przy $x \to 1$.'
    eq: '\lim_{x \to 1} (2x - 5) = -3, \qquad \lim_{x \to 1} (x - 1) = 0'
    op: 'Analizujemy osobno znak mianownika dla $x \to 1^-$ oraz dla $x \to 1^+$'
    why: 'Licznik dąży do ujemnej liczby $-3$, a mianownik dąży do zera i zmienia znak w punkcie $x_0 = 1$, więc obie granice będą niewłaściwe o przeciwnych znakach.'
  - label: Krok 2 – Granica lewostronna (x mniejsze od 1)
    text: 'Dla argumentów $x < 1$ różnica $x - 1$ jest ujemna ($x - 1 \to 0^-$). Iloraz liczby ujemnej $-3$ i bardzo małej liczby ujemnej daje wielką liczbę dodatnią.'
    eq: '\lim_{x \to 1^-} \frac{2x - 5}{x - 1} = \left[\frac{-3}{0^-}\right] = +\infty'
    op: 'Wyznaczamy granicę prawostronną dla argumentów $x > 1$'
    why: 'Musimy sprawdzić zachowanie funkcji również z prawej strony punktu $x_0 = 1$, aby ocenić istnienie granicy obustronnej.'
  - label: Krok 3 – Granica prawostronna (x większe od 1)
    text: 'Dla argumentów $x > 1$ różnica $x - 1$ jest dodatnia ($x - 1 \to 0^+$). Iloraz liczby ujemnej $-3$ i bardzo małej liczby dodatniej daje liczbę ujemną o ogromnej wartości bezwzględnej.'
    eq: '\lim_{x \to 1^+} \frac{2x - 5}{x - 1} = \left[\frac{-3}{0^+}\right] = -\infty'
    op: 'Porównujemy obie granice jednostronne'
    why: 'Granica obustronna istnieje tylko wtedy, gdy obie granice jednostronne są identyczne.'
  - label: Krok 4 – Wniosek
    eq: '\lim_{x \to 1^-} f(x) = +\infty \neq -\infty = \lim_{x \to 1^+} f(x)'
result: 'Granica lewostronna wynosi $+\infty$, granica prawostronna wynosi $-\infty$, dlatego granica obustronna w punkcie $x_0 = 1$ nie istnieje.'
```

```reveal
title: 'Zadanie 3: Granica w minus nieskończoności z pierwiastkiem w mianowniku'
prompt: 'Oblicz granicę funkcji $\lim_{x \to -\infty} \frac{6x + 5}{\sqrt{4x^2 + 1}}$.'
hint: 'Wyłącz $x^2$ przed nawias pod pierwiastkiem, ale pamiętaj: skoro $x \to -\infty$, to argument $x$ jest ujemny, więc $\sqrt{x^2} = \lvert x \rvert = -x$!'
steps:
  - label: Krok 1 – Wyłączenie czynnika dominującego w liczniku i pod pierwiastkiem
    text: 'Gdy $x \to -\infty$, licznik dąży do $-\infty$, a mianownik do $+\infty$. Wyłączamy $x$ przed nawias w liczniku oraz $x^2$ przed nawias pod pierwiastkiem w mianowniku.'
    eq: '\lim_{x \to -\infty} \frac{x\left(6 + \frac{5}{x}\right)}{\sqrt{x^2\left(4 + \frac{1}{x^2}\right)}}'
    op: 'Wyciągamy $\sqrt{x^2} = \lvert x \rvert$ przed znak pierwiastka w mianowniku'
    why: 'Pierwiastek arytmetyczny z kwadratu dowolnej liczby rzeczywistej $x$ wynosi $\sqrt{x^2} = \lvert x \rvert$.'
  - label: Krok 2 – Zamiana wartości bezwzględnej na minus x
    eq: '\lim_{x \to -\infty} \frac{x\left(6 + \frac{5}{x}\right)}{\lvert x \rvert\sqrt{4 + \frac{1}{x^2}}}'
    op: 'Korzystamy z warunku $x < 0$ (ponieważ $x \to -\infty$) i zastępujemy $\lvert x \rvert$ wyrażeniem $-x$'
    why: 'Dla każdej liczby ujemnej $x < 0$ jej wartość bezwzględna wynosi $\lvert x \rvert = -x$ (minus razy liczba ujemna daje liczbę dodatnią, jakiej wymaga pierwiastek arytmetyczny).'
  - eq: '\lim_{x \to -\infty} \frac{x\left(6 + \frac{5}{x}\right)}{-x\sqrt{4 + \frac{1}{x^2}}}'
    op: 'Skracamy czynnik $x$ w liczniku i mianowniku'
    why: 'Przy $x \to -\infty$ rozważamy liczby $x < 0$, więc $x \neq 0$ i skrócenie jest całkowicie legalne; znak minus pozostaje w mianowniku.'
  - eq: '\lim_{x \to -\infty} \frac{6 + \frac{5}{x}}{-\sqrt{4 + \frac{1}{x^2}}}'
    op: 'Przechodzimy do granicy, wykorzystując znane granice $\lim_{x \to -\infty} \frac{5}{x} = 0$ oraz $\lim_{x \to -\infty} \frac{1}{x^2} = 0$'
    why: 'Licznik dąży do $6$, a mianownik dąży do $-\sqrt{4} = -2 \neq 0$, więc działają twierdzenia o arytmetyce granic.'
  - label: Krok 3 – Wyznaczenie końcowej wartości granicy
    eq: '\frac{6 + 0}{-\sqrt{4 + 0}} = \frac{6}{-2} = -3'
    note: 'Szybka kontrola znaku: dla ujemnego $x = -1000$ licznik $6x + 5$ jest ujemny ($-5995$), a pierwiastek w mianowniku jest dodatni ($\approx 2000$), więc ułamek musi być ujemny ($\approx -3$).'
result: 'Granica funkcji w minus nieskończoności wynosi $\lim_{x \to -\infty} \frac{6x + 5}{\sqrt{4x^2 + 1}} = -3$.'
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
