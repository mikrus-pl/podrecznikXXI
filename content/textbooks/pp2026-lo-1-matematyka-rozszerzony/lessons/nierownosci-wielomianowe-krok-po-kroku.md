---
title: 'Nierówności wielomianowe krok po kroku: rozkład na czynniki, krotność pierwiastka i wykres znaków'
requirements: ["II.2", "III.1"]
minutes: 50
status: recenzja
goals:
  - wyjaśnisz, dlaczego w nierówności wielomianowej nie wolno dzielić obu stron przez wyrażenie z niewiadomą x o nieznanym znaku,
  - rozłożysz wielomian na czynniki przez wyłączanie wspólnego czynnika przed nawias, grupowanie wyrazów oraz wzory skróconego mnożenia,
  - wyznaczysz krotność każdego pierwiastka oraz znak współczynnika wiodącego (w tym dla czynników postaci (a − x) i czynników zawsze dodatnich),
  - bezbłędnie narysujesz wykres znaków („wężyk”) i odczytasz zbiór rozwiązań z uwzględnieniem punktów izolowanych przy parzystej krotności.
keywords: [nierówność wielomianowa, rozkład wielomianu na czynniki, grupowanie wyrazów, krotność pierwiastka, wykres znaków, wężyk wielomianu, punkt izolowany, współczynnik wiodący]
---

## Dlaczego w nierówności x³ > 4x nie wolno podzielić przez x?

Spójrz na z pozoru zupełnie prostą nierówność wielomianową:

$$
x^3 > 4x
$$

Najczęstsza pułapka, w jaką wpadają uczniowie na początku rozszerzonej matematyki, to pokusa: „podzielę obie strony przez $x$ i dostanę $x^2 > 4$”. **Tego ruchu w nierównościach robić NIE WOLNO** – i to aż z dwóch niezależnych powodów:
1. **Nie wiesz, czy $x = 0$** – a przez zero dzielić nie wolno w żadnym działaniu.
2. **Nie znasz znaku zmiennej $x$!** Gdy $x$ jest liczbą dodatnią, dzielenie przez $x$ zachowuje zwrot nierówności ($>$). Gdy jednak $x$ jest liczbą ujemną, dzielenie przez $x$ powinno **odwrócić zwrot nierówności** na $<$.

Sprawdź ten błąd na konkretnej liczbie $x = -1$:
- W wyjściowej nierówności $x^3 > 4x$ lewa strona wynosi $(-1)^3 = -1$, a prawa strona wynosi $4 \cdot (-1) = -4$. Nierówność $-1 > -4$ jest **prawdziwa**, więc liczba $-1$ jest rozwiązaniem!
- Tymczasem w błędnie uproszczonej nierówności $x^2 > 4$ lewa strona wynosi $(-1)^2 = 1$, a nierówność $1 > 4$ jest **fałszywa**! Dzieląc przez $x$, straciliśmy cały przedział rozwiązań $(-2;\; 0)$, a dodatkowo fałszywie dopisaliśmy liczby mniejsze od $-2$ (na przykład liczba $x = -3$ spełnia $x^2 > 4$, ale w wyjściowej nierówności daje fałszywe zdanie $(-3)^3 > 4 \cdot (-3)$, czyli $-27 > -12$).

Jak zatem rozwiązać nierówność $x^3 > 4x$ bez żadnego błędu? **Zawsze przenosimy wszystkie wyrazy na jedną stronę**, aby po prawej stronie stało **zero**, i rozkładamy wielomian na czynniki:

$$
x^3 - 4x > 0
$$

$$
x(x^2 - 4) > 0
$$

$$
x(x - 2)(x + 2) > 0
$$

Teraz nie musisz już przez nic dzielić – wystarczy ustalić, dla jakich liczb $x$ iloczyn trzech prostych czynników jest dodatni! Tego właśnie nauczysz się krok po kroku w tej lekcji.

```recap
title: Zanim zaczniesz – przypomnij sobie narzędzia z podstawy
prompt: Jeśli chcesz odświeżyć wyłączanie czynnika przed nawias, wzory skróconego mnożenia albo odczytywanie nierówności kwadratowych z osi, rozwiń wybraną kartę.
tabs:
  - label: Wyłączanie czynnika przed nawias
    text: 'Gdy wszystkie składniki sumy mają wspólny czynnik liczbowy lub potęgę zmiennej $x$, wyłączasz go przed nawias, dzieląc każdy składnik przez ten czynnik: na przykład $x^4 - 5x^3 + 4x^2 = x^2(x^2 - 5x + 4)$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-1
    linkLabel: Otwórz lekcję o wyłączaniu jednomianu przed nawias
  - label: Różnica kwadratów a² − b²
    text: 'Dwumian postaci $a^2 - b^2$ rozkłada się na iloczyn $(a - b)(a + b)$, na przykład $x^2 - 4 = (x - 2)(x + 2)$ oraz $x^2 - 9 = (x - 3)(x + 3)$. Uwaga: suma kwadratów $x^2 + 4$ nie ma pierwiastków rzeczywistych i nie rozkłada się na czynniki liniowe w zbiorze $\mathbb{R}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Otwórz lekcję o wzorach skróconego mnożenia
  - label: Równania wielomianowe w postaci iloczynowej
    text: 'Iloczyn wyrażeń jest równy zero wtedy i tylko wtedy, gdy co najmniej jeden z jego czynników jest równy zero: $x(x - 2)(x + 2) = 0 \iff x = 0 \text{ lub } x = 2 \text{ lub } x = -2$.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-wielomianowe-w-postaci-iloczynowej
    linkLabel: Otwórz lekcję o równaniach wielomianowych w postaci iloczynowej
  - label: Nierówności kwadratowe z wykresu paraboli
    text: 'W nierówności kwadratowej $ax^2 + bx + c > 0$ zaznaczasz miejsca zerowe na osi $x$, rysujesz parabolę z ramionami w górę ($a > 0$) albo w dół ($a < 0$) i odczytujesz przedziały, w których wykres leży nad osią $x$. Wykres znaków wielomianu wyższego stopnia uogólnia dokładnie tę samą ideę!'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/nierownosci-kwadratowe
    linkLabel: Otwórz lekcję o nierównościach kwadratowych
```

## Dwa podstawowe narzędzia rozkładu wielomianu na czynniki

Aby zbadać znak wielomianu $W(x)$, najpierw **zawsze** doprowadzamy nierówność do postaci $W(x) > 0$, $W(x) \ge 0$, $W(x) < 0$ albo $W(x) \le 0$ (z zerem po jednej stronie), a następnie rozkładamy wielomian $W(x)$ na możliwie najprostsze czynniki. W klasie I masz do dyspozycji dwa niezawodne narzędzia algebraiczne:

1. **Wyłączanie wspólnego czynnika przed nawias** – sprawdzasz ten krok zawsze jako pierwszy! Jeśli w wielomianie nie ma wyrazu wolnego (każdy wyraz zawiera zmienną $x$), wyłączasz przed nawias najniższą występującą potęgę $x$, na przykład w $x^4 - 5x^3 + 4x^2$ wyłączasz $x^2$ i otrzymujesz $x^2(x^2 - 5x + 4)$.
2. **Grupowanie wyrazów** – stosujesz wtedy, gdy wielomian ma cztery wyrazy (najczęściej stopnia trzeciego), jak na przykład $W(x) = x^3 - 3x^2 - 4x + 12$.
   - Łączymy wyrazy w dwie pary: pierwsza para to $x^3 - 3x^2$, a druga para to $-4x + 12$.
   - Z pierwszej pary wyłączamy $x^2$ przed nawias: $x^2(x - 3)$.
   - **Kluczowy szczegół znakowy**: z drugiej pary $-4x + 12$ wyłączamy **$-4$ razem ze znakiem minus**, a nie samo $+4$! Sprawdź dlaczego: po podzieleniu $-4x : (-4) = +x$ oraz $+12 : (-4) = -3$ dostajemy $-4(x - 3)$ – czyli **dokładnie ten sam nawias $(x - 3)$**, co w pierwszej parze!
   - Teraz wyłączamy wspólny nawias $(x - 3)$ przed całość:

$$
x^3 - 3x^2 - 4x + 12 = x^2(x - 3) - 4(x - 3) = (x - 3)(x^2 - 4)
$$

   - Na koniec rozkładamy różnicę kwadratów $x^2 - 4 = (x - 2)(x + 2)$ i mamy pełną postać iloczynową $(x - 3)(x - 2)(x + 2)$.

```recap
title: Zanim rozłożysz czynnik kwadratowy – dwa szybkie przypomnienia
prompt: Gdy po wyłączeniu przed nawias lub grupowaniu w nawiasie zostanie wyrażenie drugiego stopnia, zajrzyj tu, jeśli potrzebujesz odświeżyć jego rozkład.
tabs:
  - label: Różnica kwadratów a² − b²
    text: 'Jeśli w nawiasie pojawi się $x^2 - c^2$ (z minusem!), rozkładasz je od razu na $(x - c)(x + c)$, np. $x^2 - 9 = (x - 3)(x + 3)$ albo $x^2 - 5 = (x - \sqrt{5})(x + \sqrt{5})$. Jeśli stoi plus, jak w $x^2 + 4$, taki czynnik nie rozkłada się dalej i jest dodatni dla każdego $x \in \mathbb{R}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Przypomnij wzory skróconego mnożenia
  - label: Postać iloczynowa trójmianu kwadratowego
    text: 'Dla trójmianu $ax^2 + bx + c$ obliczamy wyróżnik $\Delta = b^2 - 4ac$. Gdy $\Delta > 0$, mamy dwa pierwiastki $x_1, x_2$ i rozkład $a(x - x_1)(x - x_2)$. Gdy $\Delta = 0$, mamy pierwiastek podwójny $x_0$ i rozkład $a(x - x_0)^2$. Gdy $\Delta < 0$, trójmian nie ma pierwiastków rzeczywistych i ma stały znak – taki sam jak współczynnik $a$!'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/funkcja-kwadratowa-trzy-postacie-paraboli
    linkLabel: Przypomnij trzy postacie funkcji kwadratowej
```

## Krotność pierwiastka i wykres znaków („wężyk”) – zrozum dlaczego działa

Gdy wielomian $W(x)$ jest już rozłożony na czynniki, nie musisz sprawdzać znaków w tabelce dla każdego czynnika z osobna. Możesz narysować schematyczny **wykres znaków** (potocznie nazywany „wężykiem”). Żeby nigdy nie pomylić żadnej zasady rysowania wężyka, zrozum **algebraiczny powód** każdego z czterech praw rządzących tym wykresem.

### 1. Dlaczego zawsze zaczynamy rysowanie od prawej strony?

Wyobraź sobie, że podstawiasz za $x$ bardzo dużą liczbę dodatnią – na przykład $x = 1000$. Wtedy każdy standardowy czynnik postaci $(x - r)$ jest dodatni (bo $1000 - r > 0$). Znak całego wielomianu $W(x)$ dla bardzo dużych dodatnich $x$ zależy więc wyłącznie od znaku **współczynnika wiodącego** $a_n$ (liczby stojącej przy najwyższej potędze zmiennej $x$):
- gdy współczynnik wiodący jest **dodatni** ($a_n > 0$), dla dużych $x$ wielomian $W(x) > 0$, więc wężyk zaczynamy z prawej strony **nad osią $x$**,
- gdy współczynnik wiodący jest **ujemny** ($a_n < 0$), dla dużych $x$ wielomian $W(x) < 0$, więc wężyk zaczynamy z prawej strony **pod osią $x$**.

```callout
kind: uwaga
title: 'Pułapka ukrytego minusa w nawiasie: czynnik (3 − x)'
text: |
  Spójrz na wielomian $W(x) = (3 - x)(x + 2)^2(x - 1)$. Na samym początku wzoru nie widać znaku minus, więc łatwo błędnie uznać, że współczynnik wiodący jest dodatni!
  Podstaw jednak dużą liczbę $x = 1000$: czynnik $(3 - x)$ wynosi $3 - 1000 = -997$, czyli jest **ujemny**!
  Zawsze doprowadzaj czynniki liniowe do standardowego porządku z $+x$ na początku, wyłączając $-1$ przed nawias:

  $$
  (3 - x) = -(x - 3)
  $$

  Wtedy wielomian przyjmuje przejrzystą postać $W(x) = -(x - 3)(x + 2)^2(x - 1)$. Natychmiast widzisz współczynnik wiodący $a_4 = -1 < 0$ i wiesz, że wężyk zaczyna się z prawej strony **pod osią $x$**!
```

### 2. Krotność pierwiastka: przebicie kontra odbicie

```callout
kind: definicja
title: Krotność pierwiastka wielomianu
text: |
  Jeżeli w rozkładzie wielomianu $W(x)$ na czynniki występuje potęga $(x - r)^k$ (gdzie $k \in \mathbb{N}_+$), a pozostałe czynniki nie zerują się dla $x = r$, to liczbę $r$ nazywamy **pierwiastkiem $k$-krotnym** wielomianu $W(x)$.
  - Gdy $k$ jest **nieparzyste** ($k = 1, 3, 5, \dots$), w punkcie $r$ wielomian **zmienia znak**, więc wężyk **przebija** oś $x$.
  - Gdy $k$ jest **parzyste** ($k = 2, 4, 6, \dots$), w punkcie $r$ wielomian **nie zmienia znaku**, więc wężyk dotyka osi $x$ i **odbija się** z powrotem na tę samą stronę osi.
```

**Dlaczego tak się dzieje?** Sprawdźmy przejście przez pierwiastek $x = r$ od strony liczb większych od $r$ do liczb mniejszych od $r$:
- Dla czynnika $(x - r)$ w potędze **nieparzystej** (np. $(x - 1)^1$ albo $(x - 1)^3$): po prawej stronie punktu $1$ (np. dla $x = 1{,}1$) mamy $(0{,}1)^3 > 0$, a po lewej stronie (dla $x = 0{,}9$) mamy $(-0{,}1)^3 < 0$. Ten jeden czynnik zmienił znak z $+$ na $-$, podczas gdy wszystkie pozostałe czynniki swojego znaku nie zmieniły – dlatego znak całego iloczynu **zmienia się na przeciwny** (wykres przebija oś).
- Dla czynnika $(x - r)$ w potędze **parzystej** (np. $(x - 1)^2$ albo $(x - 1)^4$): po prawej stronie punktu $1$ mamy $(0{,}1)^2 = +0{,}01 > 0$, w samym punkcie $1$ mamy $0^2 = 0$, a po lewej stronie mamy $(-0{,}1)^2 = +0{,}01 > 0$! Kwadrat (i każda parzysta potęga) **nie zmienia znaku** przy przejściu przez zero – dlatego znak całego wielomianu przed punktem $r$ i za punktem $r$ jest **taki sam** (wykres dotyka osi w zerze i odbija się).

### 3. Co zrobić z czynnikiem zawsze dodatnim, na przykład (x² + 4) albo (x² + x + 1)?

```callout
kind: wskazowka
title: Czynnik nierozkładalny o stałym znaku dodatnim
text: |
  Jeżeli w postaci iloczynowej pojawi się trójmian kwadratowy o ujemnym wyróżniku ($\Delta < 0$) i dodatnim współczynniku przy $x^2$, na przykład $(x^2 + 4)$ albo $(x^2 + x + 1)$, to dla **każdej** liczby rzeczywistej $x$ ten czynnik przyjmuje wyłącznie wartości **ściśle dodatnie** ($> 0$).
  Taki czynnik:
  - nie wnosi żadnego pierwiastka na oś liczbową,
  - nigdy nie zmienia znaku całego iloczynu (wolno nawet bezpiecznie podzielić obie strony nierówności przez taki czynnik bez zmiany zwrotu nierówności!).
```

Przetestuj teraz działanie wężyka znaków, zmianę krotności pierwiastków oraz ujemnego współczynnika wiodącego w poniższej interaktywnej scenie.

```scene
model: matematyka/fala-wielomianu-krotnosc
title: Wężyk znaków i krotność pierwiastka
caption: 'Wężyk ma te same miejsca zerowe i znaki co wielomian – tylko wysokości łuków nie są w skali. Przycisk „Rysuj wężyk” rysuje go od prawej strony. Przyciskami pod rysunkiem wybierzesz wielomian z lekcji, suwakami zmienisz krotności kolejnych czynników.'
height: 460
params: { tryb: znaki, przyklad: 'x3-4x', nierownosc: brak, znak: '+', k1: 1, k2: 1, k3: 1 }
controls:
  - id: przyklad
    label: Wielomian
    type: choice
    value: 'x3-4x'
    options: [{ value: 'x3-4x', label: 'x(x − 2)(x + 2)' }, { value: krotnosc, label: 'x(x − 1)²(x + 2)' }, { value: izolowany, label: 'x²(x − 1)(x − 4)' }, { value: 'ukryty-minus', label: '(3 − x)(x + 2)²(x − 1)' }]
  - { id: k1, label: 'Krotność 1. czynnika', type: slider, min: 1, max: 4, step: 1, value: 1 }
  - { id: k2, label: 'Krotność 2. czynnika', type: slider, min: 1, max: 4, step: 1, value: 1 }
  - { id: k3, label: 'Krotność 3. czynnika', type: slider, min: 1, max: 4, step: 1, value: 1 }
  - id: znak
    label: Współczynnik wiodący
    type: choice
    value: '+'
    options: [{ value: '+', label: 'dodatni' }, { value: '−', label: 'ujemny' }]
  - id: nierownosc
    label: Nierówność
    type: choice
    value: brak
    options: [{ value: brak, label: 'brak' }, { value: '>', label: '> 0' }, { value: '≥', label: '≥ 0' }, { value: '<', label: '< 0' }, { value: '≤', label: '≤ 0' }]
steps:
  - title: Wielomian z początku lekcji
    text: '$x^3 - 4x = x(x - 2)(x + 2)$. Dla bardzo dużych $x$ wszystkie trzy czynniki są dodatnie, więc wężyk startuje z prawej **nad** osią i przy każdym pierwiastku jednokrotnym przebija oś. Naciśnij „Rysuj wężyk”.'
    state: { przyklad: 'x3-4x', nierownosc: brak, znak: '+', k1: 1, k2: 1, k3: 1 }
  - title: 'Gdzie x³ − 4x > 0'
    text: 'Tam, gdzie wężyk jest nad osią: $x \in (-2;\; 0) \cup (2;\; +\infty)$. Przedział $(-2;\; 0)$ to dokładnie te liczby, które gubi dzielenie przez $x$.'
    focus: rozwiazanie
    state: { przyklad: 'x3-4x', nierownosc: '>', znak: '+', k1: 1, k2: 1, k3: 1 }
  - title: Pierwiastek podwójny
    text: 'W $x(x - 1)^2(x + 2)$ czynnik $(x - 1)$ występuje dwa razy. Kwadrat nie zmienia znaku, więc przy $x = 1$ wężyk dotyka osi i **odbija się**. Naciśnij „Rysuj wężyk”.'
    focus: pierwiastki
    state: { przyklad: krotnosc, nierownosc: brak, znak: '+', k1: 1, k2: 2, k3: 1 }
  - title: 'x(x − 1)²(x + 2) ≤ 0'
    text: 'Pod osią tylko $(-2;\; 0)$, a na osi trzy punkty zerowe. Nierówność nieostra zabiera je wszystkie: $[-2;\; 0] \cup \{1\}$. Punkt $1$ jest izolowany – po obu jego stronach wężyk leży nad osią.'
    focus: rozwiazanie
    state: { przyklad: krotnosc, nierownosc: '≤', znak: '+', k1: 1, k2: 2, k3: 1 }
  - title: Nierówność ostra gubi punkt
    text: 'Dla $< 0$ punkty zerowe odpadają – razem z izolowanym punktem $1$. Zostaje $(-2;\; 0)$.'
    focus: rozwiazanie
    state: { przyklad: krotnosc, nierownosc: '<', znak: '+', k1: 1, k2: 2, k3: 1 }
  - title: 'Pułapka: x²(x − 1)(x − 4) ≤ 0'
    text: 'Tak wygląda przykład 3 po wyłączeniu $x^2$. W $x = 0$ jest pierwiastek podwójny: wężyk tylko dotyka osi. Wartość wynosi tam $0 \le 0$, więc $0$ należy do zbioru jako punkt izolowany: $\{0\} \cup [1;\; 4]$. Dzielenie przez $x^2$ zgubiłoby to rozwiązanie.'
    focus: rozwiazanie
    state: { przyklad: izolowany, nierownosc: '≤', znak: '+', k1: 2, k2: 1, k3: 1 }
  - title: Twoja kolej
    text: 'Wielomian z przykładu 2: $(3 - x)(x + 2)^2(x - 1)$ – nad rysunkiem zapisany z wyłączonym minusem. Wybierz $\ge 0$ i porównaj zbiór z wynikiem przykładu 2. Potem zmień krotność 2. czynnika na $1$: co stanie się z punktem $-2$?'
    state: { przyklad: 'ukryty-minus', nierownosc: brak, znak: '−', k1: 1, k2: 2, k3: 1 }
parts:
  - id: wzor
    name: Postać iloczynowa
    text: 'Wielomian rozłożony na czynniki liniowe z krotnościami.'
  - id: wykres
    name: Wężyk
    text: 'Schematyczny wykres: te same miejsca zerowe, znaki i krotności, wysokości łuków nie w skali.'
  - id: pierwiastki
    name: Pierwiastki i krotności
    text: 'Pod każdym pierwiastkiem jego krotność $k$. Pełne kółko – punkt należy do rozwiązania.'
  - id: znaki
    name: Znaki przedziałów
    text: 'Znak wielomianu między kolejnymi pierwiastkami.'
  - id: rozwiazanie
    name: Zbiór rozwiązań
    text: 'Grube odcinki na osi i zapis zbioru.'
  - id: rysuj
    name: Rysuj wężyk
    text: 'Rysuje wężyk od prawej strony; w trakcie można go zatrzymać.'
  - id: os
    name: Oś liczbowa
    text: 'Oś $x$ – na niej czytamy rozwiązanie.'
```

## Odczyt rozwiązania z osi i pułapka punktu izolowanego

Samo narysowanie wężyka to jeszcze nie koniec – trzeba **bezbłędnie odczytać zbiór rozwiązań**, zwracając szczególną uwagę na to, czy nierówność jest ostra ($<$, $>$), czy nieostra ($\le$, $\ge$).

```recap
title: Zanim zapiszesz zbiór rozwiązań – kółko puste czy zamalowane?
prompt: Rozwiń kartę, jeśli chcesz szybko sprawdzić konwencję nawiasów w przedziałach i sposób dołączania lub wykluczania pojedynczego punktu.
tabs:
  - label: Nierówność ostra kontra nieostra
    text: 'Dla nierówności **ostrej** ($< 0$ lub $> 0$) miejsca zerowe NIE należą do rozwiązania – na osi zaznaczasz je **kółkami pustymi** i zapisujesz w nawiasach okrągłych $($, $)$. Dla nierówności **nieostrej** ($\le 0$ lub $\ge 0$) miejsca zerowe NALEŻĄ do rozwiązania – zaznaczasz je **kółkami zamalowanymi** i zapisujesz w nawiasach kwadratowych $[$, $]$ (co oznacza ten sam przedział domknięty co $\langle$, $\rangle$).'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-i-5
    linkLabel: Przypomnij zapis przedziałów na osi liczbowej
  - label: Dopisywanie i wykluczanie pojedynczego punktu
    text: 'Pojedynczą liczbę $c$ zapisujemy jako zbiór jednoelementowy $\{c\}$. Gdy trzeba ją dołączyć do przedziału, piszemy sumę, np. $[-2;\; 0] \cup \{1\}$. Gdy trzeba ją wyrzucić ze środka przedziału, rozbijamy przedział na dwa otwarte kawałki $(0;\; 1) \cup (1;\; +\infty)$ albo używamy różnicy zbiorów $(0;\; +\infty) \setminus \{1\}$.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/dzialania-na-przedzialach
    linkLabel: Przypomnij działania na przedziałach i zbiorach
```

```callout
kind: uwaga
title: Pułapka punktu izolowanego oraz „dziury” w przedziale przy parzystej krotności!
text: |
  Wróć wzrokiem do wielomianu ze sceny: $W(x) = x(x - 1)^2(x + 2)$. W pierwiastku podwójnym $x = 1$ wężyk dotyka osi od góry i wraca z powrotem nad oś. Zobacz, jak **dramatycznie** zmienia się rola punktu $x = 1$ w zależności od znaku nierówności:
  - W nierówności **$W(x) \le 0$**: pod osią leży przedział $(-2;\; 0)$, a na samej osi leżą trzy zamalowane punkty: $-2$, $0$ oraz **izolowany punkt $1$**! Ponieważ $W(1) = 0 \le 0$ jest prawdą, musisz dopisać $\cup \{1\}$: wynik to $[-2;\; 0] \cup \{1\}$.
  - W nierówności **$W(x) < 0$**: wszystkie punkty zerowe odpadają (kółka puste!), więc izolowany punkt $1$ znika. Zostaje samo $(-2;\; 0)$.
  - W nierówności **$W(x) > 0$**: po obu stronach punktu $1$ wężyk leży nad osią, ale w samym punkcie $x = 1$ wartość wynosi $W(1) = 0 \not> 0$! Dlatego punkt $1$ robi w rozwiązaniu **dziurę**: wynik to $(-\infty;\; -2) \cup (0;\; 1) \cup (1;\; +\infty)$ (a NIE $(0;\; +\infty)$!).
  - W nierówności **$W(x) \ge 0$**: kółko w punkcie $1$ jest zamalowane, więc oba przedziały $(0;\; 1)$ i $(1;\; +\infty)$ **sklejają się** w jeden przedział $[0;\; +\infty)$, a cały wynik to $(-\infty;\; -2] \cup [0;\; +\infty)$.
```

## Trzy przykłady krok po kroku

Prześledź dokładnie trzy pełne przykłady, z których każdy trenuje inny, obowiązkowy na sprawdzianie zestaw umiejętności: grupowanie wyrazów, ukryty minus w czynniku $(3 - x)$ oraz przenoszenie wyrazów na jedną stronę z izolowanym punktem $x = 0$.

```derivation
title: 'Przykład 1: Grupowanie wyrazów, różnica kwadratów i wykres znaków'
intro: 'Rozwiązujemy nierówność wielomianową $x^3 - 3x^2 - 4x + 12 \ge 0$.'
task: 'x^3 - 3x^2 - 4x + 12 \ge 0'
idea: 'Prawa strona wynosi już $0$. Czterowyrazowy wielomian rozkładamy przez grupowanie dwóch par, następnie stosujemy wzór na różnicę kwadratów i odczytujemy znak z wężyka dla trzech pierwiastków jednokrotnych.'
steps:
  - eq: 'x^3 - 3x^2 - 4x + 12 \ge 0'
    op: 'Grupujemy dwa pierwsze wyrazy i dwa ostatnie wyrazy; wyłączamy $x^2$ z pierwszej pary oraz $-4$ z drugiej pary'
    why: 'Z drugiej pary $-4x + 12$ wyłączamy $-4$ **razem z minusem**, ponieważ wtedy $-4x : (-4) = x$ oraz $+12 : (-4) = -3$, dzięki czemu w obu częściach pojawia się dokładnie ten sam nawias $(x - 3)$.'
  - eq: 'x^2(x - 3) - 4(x - 3) \ge 0'
    op: 'Wyłączamy wspólny czynnik $(x - 3)$ przed nawias'
  - eq: '(x - 3)(x^2 - 4) \ge 0'
    op: 'Rozkładamy różnicę kwadratów $x^2 - 4 = (x - 2)(x + 2)$'
    why: 'Stosujemy wzór $a^2 - b^2 = (a - b)(a + b)$ dla $a = x$ oraz $b = 2$.'
  - eq: '(x - 3)(x - 2)(x + 2) \ge 0'
    op: 'Odczytujemy pierwiastki z krotnościami i rysujemy wężyk od prawej strony **nad osią**'
    why: 'Pierwiastki to $x = 3$ (krotność $1$), $x = 2$ (krotność $1$) oraz $x = -2$ (krotność $1$). Współczynnik wiodący to $+1 > 0$, więc wężyk startuje z prawej **nad osią** i przy każdym z trzech pierwiastków przebija oś (bo wszystkie krotności są nieparzyste). Kontrola dla $x = 0 \in (-2;\; 2)$: $0 - 0 - 0 + 12 = +12 > 0$.'
  - eq: '\begin{gathered} \text{Znaki na przedziałach: } (-\infty;\; -2) \to (-),\quad (-2;\; 2) \to (+), \\ (2;\; 3) \to (-),\quad (3;\; +\infty) \to (+) \end{gathered}'
    op: 'Wybieramy przedziały ze znakiem $(+)$ oraz pierwiastki $\{-2,\; 2,\; 3\}$'
    why: 'Nierówność jest nieostra ($\ge 0$), więc wszystkie trzy kółka na osi są zamalowane – w każdym pierwiastku zachodzi $0 \ge 0$, więc końce przedziałów $-2$, $2$ oraz $3$ należą do zbioru rozwiązań.'
final: 'x \in [-2;\; 2] \cup [3;\; +\infty)'
```

```derivation
title: 'Przykład 2: Ukryty minus w (3 − x), parzysta krotność i izolowany punkt'
intro: 'Rozwiązujemy nierówność $(3 - x)(x + 2)^2(x - 1) \ge 0$. Zwróć szczególną uwagę na kolejność wyrazów w pierwszym nawiasie oraz na potęgę drugą przy nawiasie $(x + 2)$!'
task: '(3 - x)(x + 2)^2(x - 1) \ge 0'
idea: 'Wyłączamy $-1$ z czynnika $(3 - x)$, aby jawnie zobaczyć ujemny współczynnik wiodący. Wyznaczamy pierwiastki i ich krotności, rysujemy wężyk od prawej strony **pod osią** i pamiętamy o zamalowanym punkcie izolowanym w pierwiastku podwójnym.'
steps:
  - eq: '(3 - x)(x + 2)^2(x - 1) \ge 0'
    op: 'Zapisujemy $(3 - x)$ jako $-(x - 3)$'
    why: 'Wyłączenie $-1$ przed nawias porządkuje czynnik tak, aby przy $x$ stało $+1$. Teraz od razu widzimy, że współczynnik wiodący wielomianu wynosi $-1 < 0$ (dla $x = 1000$ czynnik $3 - 1000$ jest ujemny!).'
  - eq: '-(x - 3)(x + 2)^2(x - 1) \ge 0'
    op: 'Odczytujemy pierwiastki z krotnościami i rysujemy wężyk od prawej strony **pod osią**'
    why: 'Współczynnik wiodący wynosi $-1 < 0$, więc startujemy pod osią. Pierwiastki: $x = 3$ (krotność $1$ – przebicie nad oś), $x = 1$ (krotność $1$ – przebicie pod oś) oraz $x = -2$ (krotność $2$, parzysta – **odbicie** pod osią!). Kontrola dla $x = -3$: $(3 - (-3))(-3 + 2)^2(-3 - 1) = 6 \cdot 1 \cdot (-4) = -24 < 0$.'
  - eq: '\begin{gathered} \text{Znaki na przedziałach: } (3;\; +\infty) \to (-),\quad (1;\; 3) \to (+), \\ (-2;\; 1) \to (-),\quad (-\infty;\; -2) \to (-) \end{gathered}'
    op: 'Wybieramy przedział ze znakiem $(+)$ oraz wszystkie pierwiastki $\{-2,\; 1,\; 3\}$'
    why: 'Nierówność jest nieostra ($\ge 0$). Przedział nad osią to $(1;\; 3)$, a kółka zamalowane na osi to $\{-2,\; 1,\; 3\}$. Punkty $1$ i $3$ domykają przedział do $[1;\; 3]$, a pierwiastek $x = -2$ (mimo że po obu jego stronach wykres leży pod osią) daje w tym punkcie wartość $0 \ge 0$, więc tworzy rozwiązanie izolowane $\{-2\}$.'
final: 'x \in \{-2\} \cup [1;\; 3]'
result: 'Alternatywnie można było w drugim kroku pomnożyć obie strony nierówności $-(x - 3)(x + 2)^2(x - 1) \ge 0$ przez $-1$, pamiętając o odwróceniu znaku na $\le 0$: $(x - 3)(x + 2)^2(x - 1) \le 0$. Otrzymujesz wtedy dokładnie ten sam zbiór $\{-2\} \cup [1;\; 3]$.'
```

```derivation
title: 'Przykład 3: Przeniesienie na jedną stronę, wyłączanie x² i pamiętanie o zerze'
intro: 'Rozwiązujemy nierówność $x^4 + 4x^2 \le 5x^3$. Nie dzielimy przez $x^2$ (nawet mimo że $x^2 \ge 0$, dla $x = 0$ dzielenie jest zakazane i zgubiłoby rozwiązanie $x = 0$!).'
task: 'x^4 + 4x^2 \le 5x^3'
idea: 'Przenosimy $5x^3$ na lewą stronę, wyłączamy wspólny czynnik $x^2$ przed nawias, rozkładamy trójmian kwadratowy na czynniki liniowe i rysujemy wężyk z pierwiastkiem podwójnym $x = 0$.'
steps:
  - eq: 'x^4 + 4x^2 \le 5x^3'
    op: 'Odejmujemy $5x^3$ od obu stron i porządkujemy potęgi malejąco'
    why: 'Zawsze sprowadzamy nierówność wielomianową do porównania z zerem po prawej stronie.'
  - eq: 'x^4 - 5x^3 + 4x^2 \le 0'
    op: 'Wyłączamy wspólny czynnik $x^2$ przed nawias'
    why: 'Każdy z trzech składników dzieli się przez $x^2$: $x^4 : x^2 = x^2$, $-5x^3 : x^2 = -5x$ oraz $4x^2 : x^2 = 4$.'
  - eq: 'x^2(x^2 - 5x + 4) \le 0'
    op: 'Rozkładamy trójmian kwadratowy $x^2 - 5x + 4$ na czynniki liniowe'
    why: 'Liczymy wyróżnik: $\Delta = (-5)^2 - 4 \cdot 1 \cdot 4 = 25 - 16 = 9$, więc $\sqrt{\Delta} = 3$. Pierwiastki to $x_1 = \frac{5 - 3}{2} = 1$ oraz $x_2 = \frac{5 + 3}{2} = 4$. Trójmian ma więc postać $(x - 1)(x - 4)$.'
  - eq: 'x^2(x - 1)(x - 4) \le 0'
    op: 'Odczytujemy pierwiastki z krotnościami i rysujemy wężyk od prawej strony **nad osią**'
    why: 'Współczynnik wiodący to $+1 > 0$, więc startujemy nad osią. Pierwiastki: $x = 4$ (krotność $1$ – przebicie pod oś), $x = 1$ (krotność $1$ – przebicie nad oś) oraz $x = 0$ (krotność $2$, bo $x^2 = (x - 0)^2$ – **odbicie** nad osią!).'
  - eq: '\begin{gathered} \text{Znaki na przedziałach: } (4;\; +\infty) \to (+),\quad (1;\; 4) \to (-), \\ (0;\; 1) \to (+),\quad (-\infty;\; 0) \to (+) \end{gathered}'
    op: 'Wybieramy przedział ze znakiem $(-)$ oraz wszystkie pierwiastki $\{0,\; 1,\; 4\}$'
    why: 'Nierówność jest nieostra ($\le 0$), więc przedział pod osią $(1;\; 4)$ domykamy do $[1;\; 4]$ i dokładamy izolowany punkt $x = 0$. Sprawdź $x = 0$ w wyjściowej nierówności $x^4 + 4x^2 \le 5x^3$: otrzymujemy $0 + 0 \le 0$, co jest **prawdą**! Gdybyśmy na początku podzielili przez $x^2$, zgubilibyśmy to rozwiązanie.'
final: 'x \in \{0\} \cup [1;\; 4]'
```

## Spróbuj samodzielnie

Rozwiąż poniższe trzy zadania samodzielnie, zanim otworzysz rozwiązania. W każdym kroku sprawdzaj: czy po prawej stoi zero, jaki jest znak współczynnika wiodącego, które pierwiastki mają parzystą krotność i czy nierówność jest ostra, czy nieostra!

```reveal
title: 'Zadanie 1: Nierówność bez zakazanego dzielenia przez x'
prompt: 'Rozwiąż nierówność $x^3 \le 9x$.'
hint: 'Nie dziel przez $x$! Przenieś $9x$ na lewą stronę, wyłącz $x$ przed nawias, a potem użyj wzoru na różnicę kwadratów.'
task: 'x^3 \le 9x'
idea: 'Sprowadzamy prawą stronę do zera, rozkładamy lewą stronę na trzy czynniki liniowe i odczytujemy rozwiązanie z wężyka znaków.'
steps:
  - eq: 'x^3 \le 9x'
    op: 'Odejmujemy $9x$ od obu stron, aby po prawej stronie uzyskać zero'
  - eq: 'x^3 - 9x \le 0'
    op: 'Wyłączamy wspólny czynnik $x$ przed nawias'
  - eq: 'x(x^2 - 9) \le 0'
    op: 'Rozkładamy różnicę kwadratów $x^2 - 9 = (x - 3)(x + 3)$'
  - eq: 'x(x - 3)(x + 3) \le 0'
    op: 'Odczytujemy pierwiastki jednokrotne ($-3$, $0$, $3$) i rysujemy wężyk od prawej strony nad osią'
    why: 'Współczynnik wiodący to $+1 > 0$, a wszystkie trzy krotności wynoszą $1$ (nieparzyste), więc wężyk startuje z prawej nad osią i przebija oś w każdym z trzech pierwiastków.'
  - eq: '\begin{gathered} \text{Znaki: } (3;\; +\infty) \to (+),\quad (0;\; 3) \to (-), \\ (-3;\; 0) \to (+),\quad (-\infty;\; -3) \to (-) \end{gathered}'
    op: 'Wybieramy przedziały ze znakiem $(-)$ oraz zamalowane pierwiastki (bo nierówność jest nieostra $\le 0$)'
final: 'x \in (-\infty;\; -3] \cup [0;\; 3]'
```

```reveal
title: 'Zadanie 2: Czynnik zawsze dodatni, odwrócony nawias (2 − x) i dziura w nierówności ostrej'
prompt: 'Rozwiąż nierówność $(x^2 + 2)(2 - x)(x + 1)^2 > 0$.'
hint: 'Zastanów się, jaki znak ma czynnik $(x^2 + 2)$ dla każdego $x \in \mathbb{R}$. Następnie wyłącz minus z $(2 - x)$, zwróć uwagę na parzystą krotność pierwiastka $-1$ oraz na to, że nierówność jest **ostra** ($> 0$).'
task: '(x^2 + 2)(2 - x)(x + 1)^2 > 0'
idea: 'Czynnik $x^2 + 2$ jest ściśle dodatni dla każdego $x \in \mathbb{R}$, więc możemy podzielić przez niego obie strony bez zmiany znaku nierówności. Następnie porządkujemy $(2 - x) = -(x - 2)$ i pamiętamy, że w nierówności ostrej pierwiastek podwójny $x = -1$ nie należy do rozwiązania.'
steps:
  - eq: '(x^2 + 2)(2 - x)(x + 1)^2 > 0'
    op: 'Dzielimy obie strony przez $(x^2 + 2)$ bez zmiany znaku nierówności'
    why: 'Dla każdej liczby rzeczywistej $x$ mamy $x^2 \ge 0$, więc $x^2 + 2 \ge 2 > 0$. Ponieważ ten czynnik jest zawsze ściśle dodatni (nigdy nie jest zerem ani liczbą ujemną), dzielenie przez niego jest w pełni równoważne i zachowuje zwrot $>$.'
  - eq: '(2 - x)(x + 1)^2 > 0'
    op: 'Wyłączamy $-1$ z czynnika $(2 - x)$, otrzymując $-(x - 2)$'
  - eq: '-(x - 2)(x + 1)^2 > 0'
    op: 'Mnożymy obie strony przez $-1$ i **odwracamy znak** z $>$ na $<$'
    why: 'Ten krok nie jest obowiązkowy, ale ułatwia rysowanie: teraz współczynnik wiodący jest dodatni ($+1$), a szukamy miejsc, gdzie wężyk leży pod osią.'
  - eq: '(x - 2)(x + 1)^2 < 0'
    op: 'Odczytujemy pierwiastki ($2$ oraz $-1$) i rysujemy wężyk od prawej strony nad osią'
    why: 'Współczynnik wiodący to $+1 > 0$. Pierwiastek $x = 2$ ma krotność $1$ (przebicie pod oś), a $x = -1$ ma krotność $2$ (odbicie pod osią).'
  - eq: '\begin{gathered} \text{Znaki } (x - 2)(x + 1)^2: \quad (2;\; +\infty) \to (+), \\ (-1;\; 2) \to (-),\quad (-\infty;\; -1) \to (-) \end{gathered}'
    op: 'Wybieramy wyłącznie przedziały ostro pod osią, **wykluczając** pierwiastki $2$ oraz $-1$'
    why: 'Nierówność jest ostra ($< 0$), więc oba kółka na osi są puste! Punkt $x = -1$ leży pomiędzy dwoma przedziałami ujemnymi i rozcina rozwiązanie na dwa przedziały otwarte (dla $x = -1$ lewa strona wynosi $0$, a $0 < 0$ jest fałszem!).'
final: 'x \in (-\infty;\; -1) \cup (-1;\; 2)'
result: 'Wynik można zapisać równoważnie jako $x \in (-\infty;\; 2) \setminus \{-1\}$.'
```

```reveal
title: 'Zadanie 3: Grupowanie wyrazów w nierówności ostrej'
prompt: 'Rozwiąż nierówność $x^3 + 2x^2 - 9x - 18 < 0$.'
hint: 'Pogrupuj $(x^3 + 2x^2)$ oraz $(-9x - 18)$. Z drugiej pary wyłącz $-9$ razem z minusem, a potem rozłóż różnicę kwadratów.'
task: 'x^3 + 2x^2 - 9x - 18 < 0'
idea: 'Rozkładamy wielomian przez grupowanie i wzór na różnicę kwadratów, a potem czytamy otwarte przedziały ujemne z wykresu znaków.'
steps:
  - eq: 'x^3 + 2x^2 - 9x - 18 < 0'
    op: 'Wyłączamy $x^2$ z pierwszej pary wyrazów oraz $-9$ z drugiej pary wyrazów'
    why: 'Sprawdź dzielenie przez $-9$: $-9x : (-9) = +x$ oraz $-18 : (-9) = +2$, więc w obu częściach pojawia się wspólny nawias $(x + 2)$.'
  - eq: 'x^2(x + 2) - 9(x + 2) < 0'
    op: 'Wyłączamy wspólny nawias $(x + 2)$ przed całość'
  - eq: '(x + 2)(x^2 - 9) < 0'
    op: 'Rozkładamy różnicę kwadratów $x^2 - 9 = (x - 3)(x + 3)$'
  - eq: '(x + 2)(x - 3)(x + 3) < 0'
    op: 'Odczytujemy pierwiastki jednokrotne ($-3$, $-2$, $3$) i rysujemy wężyk od prawej strony nad osią'
    why: 'Współczynnik wiodący wynosi $+1 > 0$, a wszystkie trzy pierwiastki mają krotność $1$ (przebicie osi w każdym z nich).'
  - eq: '\begin{gathered} \text{Znaki: } (3;\; +\infty) \to (+),\quad (-2;\; 3) \to (-), \\ (-3;\; -2) \to (+),\quad (-\infty;\; -3) \to (-) \end{gathered}'
    op: 'Nierówność jest ostra ($< 0$), więc bierzemy przedziały otwarte ze znakiem $(-)$ bez ich krańców'
final: 'x \in (-\infty;\; -3) \cup (-2;\; 3)'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Dlaczego przy rozwiązywaniu nierówności $x^3 > 4x$ **nie wolno** podzielić obu stron przez $x$?'
    options:
      - text: 'Ponieważ dzielenie przez $x$ zawsze wymaga odwrócenia znaku nierówności na $<$.'
        feedback: 'Znak odwraca się tylko wtedy, gdy $x < 0$ – dla $x > 0$ zwrot się nie zmienia. Problem w tym, że $x$ może być jednocześnie dodatnie, ujemne albo równe zero!'
      - text: 'Ponieważ w nierównościach wielomianowych nie wolno skracać potęg stopnia wyższego niż $2$.'
        feedback: 'O dopuszczalności dzielenia w nierówności decyduje nie stopień potęgi, lecz to, czy dzielnik może być zerem i czy znamy jego znak.'
      - text: 'Ponieważ po podzieleniu otrzymujemy $x^2 > 4$, co ma nieskończenie wiele rozwiązań.'
        feedback: 'Nierówność $x^3 > 4x$ również ma nieskończenie wiele rozwiązań – problem w tym, że zbiór rozwiązań $x^2 > 4$ jest inny niż zbiór rozwiązań $x^3 > 4x$ (np. $x = -1$ spełnia $x^3 > 4x$, ale nie spełnia $x^2 > 4$).'
      - text: 'Ponieważ nie znamy znaku $x$ (nie wiemy, czy odwracać zwrot nierówności), a dodatkowo $x$ może być równe $0$; zamiast tego przenosimy $4x$ na lewą stronę i rozkładamy $x^3 - 4x$ na czynniki.'
        correct: true
    explanation: 'W nierówności wolno dzielić wyłącznie przez wyrażenie o znanym, stałym znaku różnym od zera. Dla zmiennej $x \in \mathbb{R}$ nie wiemy ani czy $x \neq 0$, ani czy $x > 0$, czy $x < 0$. Poprawna droga to $x^3 - 4x > 0$, czyli $x(x - 2)(x + 2) > 0$.'
  - question: 'Od której strony osi $x$ (nad osią czy pod osią) zaczynamy rysować wężyk znaków wielomianu $W(x) = (5 - x)(x - 1)^2(x + 3)$ od prawej strony (dla bardzo dużych dodatnich $x$)?'
    options:
      - text: 'Nad osią $x$, ponieważ przed pierwszym nawiasem nie stoi znak minus.'
        feedback: 'Sprawdź czynnik $(5 - x)$ dla $x = 1000$: $5 - 1000 = -995 < 0$! Znak minus stoi przy $x$ wewnątrz nawiasu: $(5 - x) = -(x - 5)$.'
      - text: 'Pod osią $x$, ponieważ czynnik $(5 - x) = -(x - 5)$ daje ujemny współczynnik wiodący $-1$.'
        correct: true
      - text: 'Nad osią $x$, ponieważ stopień wielomianu wynosi $4$ i jest parzysty.'
        feedback: 'O znaku dla dużych dodatnich $x$ decyduje wyłącznie znak współczynnika wiodącego, a nie parzystość stopnia wielomianu (np. dla $-x^4$ wartości są ujemne!).'
      - text: 'Pod osią $x$, ponieważ w wielomianie występuje czynnik $(x - 1)^2$.'
        feedback: 'Czynnik $(x - 1)^2$ jest nieujemny (dodatni dla dużych $x$), więc nie powoduje startu pod osią – odpowiada za to czynnik $(5 - x)$.'
    explanation: 'Porządkujemy pierwszy czynnik: $(5 - x) = -(x - 5)$, więc $W(x) = -(x - 5)(x - 1)^2(x + 3)$. Współczynnik wiodący wynosi $-1 < 0$, zatem dla bardzo dużych dodatnich $x$ wielomian przyjmuje wartości ujemne i wężyk startuje z prawej strony **pod osią $x$**.'
  - question: 'Jaki jest zbiór rozwiązań nierówności nieostrej $(x - 4)^2(x + 1) \le 0$?'
    options:
      - text: '$x \in (-\infty;\; -1] \cup \{4\}$'
        correct: true
      - text: '$x \in (-\infty;\; -1]$'
        feedback: 'Zgubiono izolowany punkt $x = 4$! Sprawdź: dla $x = 4$ lewa strona wynosi $(4 - 4)^2(4 + 1) = 0$, a nierówność $0 \le 0$ jest prawdziwa.'
      - text: '$x \in [-1;\; 4]$'
        feedback: 'Sprawdź liczbę próbną $x = 0 \in [-1;\; 4]$: $(-4)^2 \cdot 1 = 16$, a $16 \le 0$ jest fałszem! Przy $x = 4$ krotność jest parzysta ($2$), więc wężyk odbija się nad osią i dopiero w $x = -1$ przebija ją pod oś.'
      - text: '$x \in (-\infty;\; -1) \cup \{4\}$'
        feedback: 'Nierówność jest nieostra ($\le 0$), więc pierwiastek $x = -1$ również należy do zbioru rozwiązań (kraniec domknięty).'
    explanation: |
      Pierwiastki wielomianu to $x = 4$ (krotność $2$ – odbicie) oraz $x = -1$ (krotność $1$ – przebicie), a współczynnik wiodący wynosi $+1 > 0$. Wężyk startuje z prawej nad osią ($+$), odbija się w $4$ (nadal $+$ na $(-1;\; 4)$) i przebija oś w $-1$ (przechodzi na $-$ dla $x < -1$). Ponieważ nierówność jest nieostra ($\le 0$), bierzemy $(-\infty;\; -1]$ oraz izolowany pierwiastek $\{4\}$.
  - question: 'Jaki jest zbiór rozwiązań nierówności **ostrej** $(x - 4)^2(x + 1) > 0$?'
    options:
      - text: '$x \in (-1;\; +\infty)$'
        feedback: 'W punkcie $x = 4$ wielomian przyjmuje wartość $0$, a nierówność ostra $0 > 0$ jest **fałszywa**! Liczbę $4$ musisz wykluczyć ze zbioru rozwiązań.'
      - text: '$x \in (4;\; +\infty)$'
        feedback: 'W punkcie $x = 4$ pierwiastek ma krotność parzystą ($2$), więc na przedziale $(-1;\; 4)$ wielomian również jest dodatni (np. dla $x = 0$ mamy $16 > 0$).'
      - text: '$x \in (-1;\; 4) \cup (4;\; +\infty)$'
        correct: true
      - text: '$x \in [-1;\; 4) \cup (4;\; +\infty)$'
        feedback: 'Nierówność jest ostra ($> 0$), więc pierwiastek $x = -1$ również nie należy do rozwiązania (kraniec otwarty).'
    explanation: 'Wężyk leży nad osią $x$ w przedziałach $(-1;\; 4)$ oraz $(4;\; +\infty)$. Ponieważ nierówność jest ostra ($> 0$), miejsca zerowe $-1$ oraz $4$ nie należą do rozwiązania, więc punkt $4$ tworzy dziurę: $x \in (-1;\; 4) \cup (4;\; +\infty)$.'
  - question: 'Jaką rolę w nierówności $(x^2 + 9)(x - 2)(x + 5) \ge 0$ odgrywa czynnik $(x^2 + 9)$ i jaki jest zbiór rozwiązań tej nierówności?'
    options:
      - text: 'Wnosi pierwiastki $-3$ oraz $3$, a rozwiązanie to $[-5;\; -3] \cup [2;\; 3]$.'
        feedback: 'Uwaga na znak plus! Wyrażenie $x^2 + 9$ nie jest różnicą kwadratów – równanie $x^2 + 9 = 0$ (czyli $x^2 = -9$) nie ma rozwiązań rzeczywistych.'
      - text: 'Wnosi pierwiastek podwójny $x = -3$, a rozwiązanie to $(-\infty;\; -5] \cup \{-3\} \cup [2;\; +\infty)$.'
        feedback: 'Dla $x = -3$ mamy $(-3)^2 + 9 = 9 + 9 = 18 \neq 0$. Suma kwadratu i liczby dodatniej nigdy się nie zeruje.'
      - text: 'Zmienia znak współczynnika wiodącego na ujemny, więc rozwiązanie to $[-5;\; 2]$.'
        feedback: 'Dla każdego $x \in \mathbb{R}$ zachodzi $x^2 + 9 \ge 9 > 0$, więc ten czynnik jest zawsze dodatni i niczego nie odwraca.'
      - text: 'Jest ściśle dodatni dla każdego $x \in \mathbb{R}$ (nie ma pierwiastków i nie zmienia znaku), więc rozwiązanie to $(-\infty;\; -5] \cup [2;\; +\infty)$.'
        correct: true
    explanation: |
      Ponieważ dla każdego $x \in \mathbb{R}$ zachodzi $x^2 + 9 \ge 9 > 0$, dzielimy obie strony nierówności przez $(x^2 + 9)$ bez zmiany zwrotu nierówności i dostajemy $(x - 2)(x + 5) \ge 0$. Pierwiastki jednokrotne to $-5$ i $2$, a współczynnik wiodący to $+1 > 0$, skąd $x \in (-\infty;\; -5] \cup [2;\; +\infty)$.
```

## Podsumowanie

```callout
kind: zapamietaj
title: Podsumowanie lekcji
text: |
  - **Nigdy nie dziel nierówności przez wyrażenie o nieznanym znaku** (np. przez $x$) – zawsze przenoś wszystkie wyrazy na jedną stronę, aby po drugiej stronie stało **zero**, i rozkładaj wielomian na czynniki (wyłączanie przed nawias, grupowanie, wzory skróconego mnożenia, postać iloczynowa trójmianu).
  - **Znak startowy wężyka od prawej strony** zależy wyłącznie od znaku współczynnika wiodącego – zawsze porządkuj czynniki typu $(a - x) = -(x - a)$, żeby nie przeoczyć ukrytego minusa!
  - **Krotność nieparzysta** oznacza przebicie osi (zmiana znaku), a **krotność parzysta** oznacza odbicie od osi (bez zmiany znaku). Czynniki zawsze dodatnie (np. $x^2 + 4$) nie dają pierwiastków i nie zmieniają znaku.
  - **Zawsze kontroluj pierwiastki parzystej krotności przy odczycie wyniku**: przy nierówności nieostrej ($\le, \ge$) mogą tworzyć **izolowany punkt** (np. $\cup \{1\}$), a przy nierówności ostrej ($<, >$) mogą tworzyć **dziurę** w przedziale (np. $(-1;\; 4) \cup (4;\; +\infty)$).
```
