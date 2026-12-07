---
title: "Równowaga chemiczna, stała równowagi Kc i reguła przekory Le Chateliera-Brauna"
requirements: ["IV.6", "IV.7", "IV.8"]
minutes: 50
status: recenzja
goals:
  - wyjaśnisz dynamiczny charakter stanu równowagi chemicznej i zapiszesz wyrażenie na stałą równowagi Kc (z uwzględnieniem reakcji heterogenicznych),
  - obliczysz stałą Kc, stężenia równowagowe, stężenia początkowe oraz stopień przereagowania za pomocą tabelki ICE,
  - przewidzisz kierunek przesunięcia równowagi oraz zmianę (lub brak zmiany) wartości Kc po zmianie stężenia, ciśnienia, temperatury lub dodaniu katalizatora,
  - zinterpretujesz doświadczenia ilustrujące wpływ temperatury i stężenia na stan równowagi chemicznej.
keywords: [równowaga dynamiczna, stała równowagi Kc, tabelka ICE, stopień przereagowania, reguła przekory, reguła Le Chateliera-Brauna, katalizator]
---

## Dlaczego reakcja nie zawsze biegnie do końca?

Gdy w zamkniętym reaktorze ciśnieniowym zmieszasz azot z wodorem i ogrzejesz je w obecności katalizatora żelazowego (proces Habera-Boscha), powstaje amoniak – podstawa produkcji nawozów sztucznych, które żywią dziś ponad połowę ludzkości. Jednak nawet po wielu godzinach w reaktorze wciąż pozostaje znaczna ilość nieprzereagowanego $\text{N}_2$ i $\text{H}_2$.

Powód jest fundamentalny: gdy tylko nagromadzi się amoniak, zaczyna zachodzić **reakcja odwrotna** – rozkład $\text{NH}_3$ z powrotem na $\text{N}_2$ i $\text{H}_2$. W pewnej chwili tempo syntezy i tempo rozkładu zrównują się, a układ osiąga **stan równowagi chemicznej**.

```recap
title: Zanim zaczniesz – przypomnij sobie podstawy
prompt: Jeśli chcesz szybko odświeżyć stechiometrię, termochemię lub równania kwadratowe, otwórz odpowiednią kartę.
tabs:
  - label: Stechiometria molowa
    text: 'Liczby moli przereagowanych substratów i powstałych produktów są zawsze w takim samym stosunku jak współczynniki stechiometryczne równania.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/masa-atomowa-czasteczkowa-i-stechiometria
    linkLabel: Wróć do stechiometrii
  - label: Reakcje egzo- i endoenergetyczne
    text: 'Zapis $\Delta H < 0$ oznacza, że reakcja w prawo jest egzoenergetyczna, a reakcja odwrotna (w lewo) jest wówczas endoenergetyczna ($\Delta H > 0$).'
    link: /lekcja/pp2025-sp-7-chemia/reakcje-egzotermiczne-i-endotermiczne
    linkLabel: Przypomnij sobie efekty cieplne reakcji
  - label: Równania kwadratowe
    text: 'W zadaniach na stężenia równowagowe równanie z $K_c$ często sprowadza się do równania kwadratowego $ax^2 + bx + c = 0$ lub do pierwiastkowania pełnego kwadratu.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Odśwież rozwiązywanie równań kwadratowych
```

## Stan równowagi dynamicznej

W układzie **zamkniętym** (bez wymiany materii z otoczeniem) dla reakcji odwracalnej:

$$
a\,\text{A} + b\,\text{B} \rightleftharpoons c\,\text{C} + d\,\text{D}
$$

na początku szybkość reakcji w prawo ($v_1$) jest duża, a szybkość reakcji w lewo ($v_2$) wynosi zero. W miarę powstawania produktów $v_1$ maleje, a $v_2$ rośnie, aż osiągną tę samą wartość.

```scene
model: chemia/rownowaga-le-chatelier
title: Jak układ dochodzi do stanu równowagi
caption: 'Z lewej naczynie z tłokiem: jasne drobiny to bezbarwny $\text{N}_2\text{O}_4$, brunatne – $\text{NO}_2$ (im więcej $\text{NO}_2$, tym ciemniejszy gaz). Paski: $v_1$ – rozpad $\text{N}_2\text{O}_4$, $v_2$ – łączenie $\text{NO}_2$. Stężenia w $\text{mol/dm}^3$ liczone z modelu (25 °C); czas w skali umownej.'
height: 500
params: { zmiana: start }
controls:
  - { id: katalizator, label: Katalizator, type: toggle, value: false }
steps:
  - title: Na początku sam N₂O₄
    text: 'W zamkniętym naczyniu jest tylko bezbarwny $\text{N}_2\text{O}_4$ o stężeniu $0{,}040\ \text{mol/dm}^3$. Zachodzi wyłącznie rozpad $\text{N}_2\text{O}_4 \rightarrow 2\,\text{NO}_2$ – pasek $v_2$ jest pusty. Naciśnij **Start** i patrz na paski.'
    state: { zmiana: start, katalizator: false, gotowe: false }
  - title: v₁ maleje, v₂ rośnie
    text: 'Ubywa $\text{N}_2\text{O}_4$, więc $v_1 = k_1[\text{N}_2\text{O}_4]$ maleje. Przybywa $\text{NO}_2$, więc jego drobiny coraz częściej zderzają się ze sobą i łączą z powrotem: $v_2 = k_2[\text{NO}_2]^2$ rośnie. Gaz brunatnieje.'
    state: { zmiana: start, katalizator: false, gotowe: true }
  - title: Równowaga – paski równe
    text: 'Gdy $v_1 = v_2$, w każdej chwili tyle samo $\text{N}_2\text{O}_4$ się rozpada, ile powstaje z $\text{NO}_2$. Obie reakcje trwają, ale stężenia już się nie zmieniają: $[\text{N}_2\text{O}_4] = 0{,}034$ i $[\text{NO}_2] = 0{,}012\ \text{mol/dm}^3$ – stałe, choć nierówne.'
    state: { zmiana: start, katalizator: false, gotowe: true }
  - title: Iloraz stężeń równa się K
    text: 'W równowadze iloraz $Q = \frac{[\text{NO}_2]^2}{[\text{N}_2\text{O}_4]}$ osiąga wartość stałej równowagi $K = 4{,}6 \cdot 10^{-3}$ (25 °C). Tę stałą poznasz w następnej części lekcji.'
    state: { zmiana: start, katalizator: false, gotowe: true }
    focus: iloraz
  - title: Twoja kolej
    text: 'Włącz **Katalizator** i naciśnij **Start** jeszcze raz. Porównaj linię ciągłą z przerywaną (bez katalizatora): czy równowaga ustala się szybciej? Czy zmieniają się końcowe stężenia?'
    state: { zmiana: start, katalizator: false, gotowe: false }
parts:
  - id: naczynie
    name: Naczynie z gazem
    text: 'Liczba drobin odpowiada liczbie moli w naczyniu (umownie), a barwa gazu – stężeniu brunatnego $\text{NO}_2$.'
  - id: stezenia
    name: Stężenia
    text: 'Chwilowe stężenia obu gazów w $\text{mol/dm}^3$.'
  - id: iloraz
    name: Iloraz reakcji Q i stała K
    text: '$Q$ liczymy ze stężeń chwilowych tym samym wzorem co $K$. Gdy $Q = K$, układ jest w równowadze.'
  - id: szybkosci
    name: Szybkości v₁ i v₂
    text: '$v_1$ – rozpad $\text{N}_2\text{O}_4$ (reakcja w prawo), $v_2$ – łączenie dwóch drobin $\text{NO}_2$ (reakcja w lewo).'
  - id: wykres
    name: Stężenia w czasie
    text: 'Po osiągnięciu równowagi obie linie stają się poziome – stężenia są stałe.'
```

```callout
kind: definicja
title: Stan równowagi dynamicznej
text: |
  **Stan równowagi chemicznej** to stan układu zamkniętego, w którym szybkość reakcji wprost zrównuje się z szybkością reakcji odwrotnej:

  $$
  v_1 = v_2 > 0
  $$

  Ma charakter **dynamiczny**: obie reakcje biegną nadal nieprzerwanie, ale w każdej sekundzie powstaje tyle samo moli produktów, ile ulega rozpadowi z powrotem na substraty. W rezultacie **stężenia wszystkich reagentów są stałe w czasie** (choć na ogół **nie są sobie równe**!).
```

## Stała równowagi stężeniowa Kc

W stanie równowagi, niezależnie od tego, od jakich stężeń początkowych wystartowaliśmy w danej temperaturze, określony stosunek stężeń równowagowych jest zawsze stały (prawo działania mas Guldberga i Waagego):

$$
K_c = \frac{[\text{C}]^c \cdot [\text{D}]^d}{[\text{A}]^a \cdot [\text{B}]^b}
$$

Nawiasy kwadratowe $[\text{X}]$ oznaczają **stężenie molowe równowagowe** reagenta $\text{X}$ wyrażone w $\text{mol/dm}^3$. (Na maturze CKE stałą $K_c$ podaje się najczęściej jako wielkość bezwymiarową, odniesioną do stężenia standardowego $1\ \text{mol/dm}^3$, albo z jednostką wynikającą z ilorazu stężeń.)

### Reakcje heterogeniczne – kogo pomijamy w Kc?

```callout
kind: uwaga
title: Czyste ciała stałe i czyste ciecze NIE wchodzą do Kc!
text: |
  W wyrażeniu na stałą równowagi $K_c$ umieszczamy wyłącznie stężenia **gazów (g)** oraz **substancji rozpuszczonych (aq)**. **Pomijamy czyste ciała stałe (s)** oraz **czyste ciecze (c)** (np. wodę jako rozpuszczalnik w roztworach rozcieńczonych), ponieważ ich stężenie molowe jest stałe i zostaje włączone do wartości $K_c$.

  Przykłady:
  - $\text{CaCO}_3\text{(s)} \rightleftharpoons \text{CaO(s)} + \text{CO}_2\text{(g)} \implies K_c = [\text{CO}_2]$
  - $\text{C(s)} + \text{CO}_2\text{(g)} \rightleftharpoons 2\text{CO(g)} \implies K_c = \frac{[\text{CO}]^2}{[\text{CO}_2]}$
```

### Co mówi wartość Kc i od czego zależy?

- **$K_c \gg 1$:** w stanie równowagi zdecydowanie przeważają **produkty** (reakcja biegnie niemal do końca).
- **$K_c \ll 1$:** w stanie równowagi zdecydowanie przeważają **substraty** (reakcja zachodzi w znikomym stopniu).
- **$K_c \approx 1$:** stężenia substratów i produktów są porównywalne.
- **Od czego zależy $K_c$?** Dla danego zapisu równania reakcji wartość $K_c$ zależy **WYŁĄCZNIE od temperatury**! Zmiana stężeń, ciśnienia, objętości naczynia czy dodanie katalizatora **nie zmienia wartości $K_c$**.
- **Zależność od zapisu równania:** odwrócenie równania zamienia $K_c$ na $\frac{1}{K_c}$, a pomnożenie wszystkich współczynników przez $n$ podnosi stałą do potęgi $K_c^n$.

Jeśli układ nie znajduje się jeszcze w równowadze, możemy policzyć **iloraz reakcji $Q_c$** (tym samym wzorem co $K_c$, ale dla stężeń chwilowych):
- gdy $Q_c < K_c$ – reakcja biegnie samorzutnie **w prawo** (tworzą się produkty),
- gdy $Q_c = K_c$ – układ jest w **stanie równowagi**,
- gdy $Q_c > K_c$ – reakcja biegnie samorzutnie **w lewo** (odtwarzają się substraty).

## Obliczenia z tabelką ICE i stopniem przereagowania

Niezawodnym narzędziem do wszystkich zadań rachunkowych z równowagi jest **tabelka ICE** (ang. *Initial – Change – Equilibrium*, czyli *stężenie początkowe – zmiana – stężenie równowagowe*). Przejdź przez poniższy algorytm.

```steps
title: Algorytm tabelki ICE krok po kroku
steps:
  - title: '1. Zapisz równanie i sprawdź objętość V'
    text: 'Zapisz zbilansowane równanie reakcji. Jeśli dane podano w molach ($n$), **koniecznie przelicz je na stężenia molowe** $c = \frac{n}{V}$, dzieląc przez objętość reaktora $V$ w $\text{dm}^3$! Objętość skraca się w $K_c$ tylko wtedy, gdy suma współczynników gazowych po obu stronach jest równa ($\Delta \nu = 0$).'
  - title: '2. Wpisz wiersz początkowy (c₀)'
    text: 'Pod każdym reagentem wpisz stężenie początkowe $c_0$. Jeśli o produkcie nie ma mowy na początku procesu, wpisz $0$.'
  - title: '3. Wpisz wiersz zmian (Δc) ze stechiometrią'
    text: 'Dla reakcji $a\text{A} + b\text{B} \rightleftharpoons c\text{C} + d\text{D}$ zmiany wynoszą odpowiednio: $-ax$, $-bx$, $+cx$, $+dx$. Minus dla ubywających substratów, plus dla powstających produktów.'
  - title: '4. Wpisz wiersz równowagowy (c_równ) i podstaw do Kc'
    text: 'Zsumuj wiersze: $c_{\text{równ}} = c_0 + \Delta c$. Podstaw stężenia równowagowe (bez ciał stałych!) do wyrażenia na $K_c$ i rozwiąż równanie względem niewiadomej $x$ lub $K_c$.'
  - title: '5. W razie potrzeby oblicz stopień przereagowania'
    text: 'Stopień przereagowania wybranego substratu $\text{A}$ (wydajność równowagowa) wynosi $\alpha_{\text{A}} = \frac{|\Delta c_{\text{A}}|}{c_{0,\text{A}}} = \frac{n_{\text{A,przereag}}}{n_{0,\text{A}}}$ (często wyrażany w procentach).'
done: Tabelka ICE chroni przed pomyłkami stechiometrycznymi i błędem objętości!
```

```derivation
title: 'Przykład 1 – wyznaczanie Kc i stopnia przereagowania z tabelki ICE'
intro: 'Do reaktora o objętości $V = 2{,}0\ \text{dm}^3$ wprowadzono $1{,}0\ \text{mol}\ \text{CO}$ i $1{,}0\ \text{mol}\ \text{H}_2\text{O(g)}$. Po ustaleniu się równowagi reakcji $\text{CO(g)} + \text{H}_2\text{O(g)} \rightleftharpoons \text{CO}_2\text{(g)} + \text{H}_2\text{(g)}$ stwierdzono obecność $0{,}60\ \text{mola}\ \text{CO}_2$. Oblicz stałą równowagi $K_c$ oraz stopień przereagowania $\text{CO}$.'
steps:
  - label: 'Krok 1 – Przeliczenie moli na stężenia w V = 2,0 dm³'
    eq: 'c_0(\text{CO}) = c_0(\text{H}_2\text{O}) = \frac{1{,}0\ \text{mol}}{2{,}0\ \text{dm}^3} = 0{,}50\ \frac{\text{mol}}{\text{dm}^3}, \qquad [\text{CO}_2] = \frac{0{,}60\ \text{mol}}{2{,}0\ \text{dm}^3} = 0{,}30\ \frac{\text{mol}}{\text{dm}^3}'
    op: 'Wyznaczamy zmiany stężeń ze stechiometrii $1 : 1 : 1 : 1$'
  - label: 'Krok 2 – Stężenia równowagowe (tabelka ICE)'
    eq: 'x = 0{,}30\ \frac{\text{mol}}{\text{dm}^3} \implies [\text{H}_2] = 0{,}30\ \frac{\text{mol}}{\text{dm}^3}, \quad [\text{CO}] = [\text{H}_2\text{O}] = 0{,}50 - 0{,}30 = 0{,}20\ \frac{\text{mol}}{\text{dm}^3}'
    op: 'Podstawiamy do wyrażenia na stałą równowagi $K_c$'
  - label: 'Krok 3 – Obliczenie stałej równowagi Kc'
    eq: 'K_c = \frac{[\text{CO}_2][\text{H}_2]}{[\text{CO}][\text{H}_2\text{O}]} = \frac{0{,}30 \cdot 0{,}30}{0{,}20 \cdot 0{,}20} = \frac{0{,}090}{0{,}040} = 2{,}25'
    op: 'Obliczamy stopień przereagowania $\text{CO}$'
  - label: 'Krok 4 – Stopień przereagowania CO'
    eq: '\alpha_{\text{CO}} = \frac{0{,}30\ \frac{\text{mol}}{\text{dm}^3}}{0{,}50\ \frac{\text{mol}}{\text{dm}^3}} \cdot 100\% = 60\%'
final: 'K_c = 2{,}25, \qquad \alpha_{\text{CO}} = 60\%'
```

```derivation
title: 'Przykład 2 – reakcja ze zmianą liczby moli gazów (V ma kluczowe znaczenie!)'
intro: 'W reaktorze o objętości $V = 2{,}0\ \text{dm}^3$ umieszczono $2{,}0\ \text{mole}\ \text{SO}_2$ i $2{,}0\ \text{mole}\ \text{O}_2$. W stanie równowagi reakcji $2\text{SO}_2\text{(g)} + \text{O}_2\text{(g)} \rightleftharpoons 2\text{SO}_3\text{(g)}$ przereagowało $50\%$ początkowej ilości $\text{SO}_2$. Oblicz stałą równowagi $K_c$.'
steps:
  - label: 'Krok 1 – Stężenia początkowe w V = 2,0 dm³'
    eq: 'c_0(\text{SO}_2) = \frac{2{,}0\ \text{mol}}{2{,}0\ \text{dm}^3} = 1{,}0\ \frac{\text{mol}}{\text{dm}^3}, \qquad c_0(\text{O}_2) = \frac{2{,}0\ \text{mol}}{2{,}0\ \text{dm}^3} = 1{,}0\ \frac{\text{mol}}{\text{dm}^3}'
    op: 'Obliczamy ubytek $\text{SO}_2$ i powiązane zmiany pozostałych gazów'
    why: 'Tutaj po lewej mamy $3\ \text{mole}$ gazów, a po prawej $2\ \text{mole}$ – gdybyśmy podstawili mole zamiast stężeń, wynik byłby $2$-krotnie zaniżony!'
  - label: 'Krok 2 – Wiersz zmian (stosunek SO₂ : O₂ : SO₃ = 2 : 1 : 2)'
    eq: '\Delta c(\text{SO}_2) = -0{,}50 \cdot 1{,}0 = -0{,}50\ \frac{\text{mol}}{\text{dm}^3}, \quad \Delta c(\text{O}_2) = -0{,}25\ \frac{\text{mol}}{\text{dm}^3}, \quad \Delta c(\text{SO}_3) = +0{,}50\ \frac{\text{mol}}{\text{dm}^3}'
    op: 'Obliczamy stężenia równowagowe'
  - label: 'Krok 3 – Stężenia równowagowe'
    eq: '[\text{SO}_2] = 1{,}0 - 0{,}50 = 0{,}50\ \frac{\text{mol}}{\text{dm}^3}, \quad [\text{O}_2] = 1{,}0 - 0{,}25 = 0{,}75\ \frac{\text{mol}}{\text{dm}^3}, \quad [\text{SO}_3] = 0{,}50\ \frac{\text{mol}}{\text{dm}^3}'
    op: 'Podstawiamy do wzoru na $K_c$'
  - label: 'Krok 4 – Obliczenie Kc'
    eq: 'K_c = \frac{[\text{SO}_3]^2}{[\text{SO}_2]^2 \cdot [\text{O}_2]} = \frac{(0{,}50)^2}{(0{,}50)^2 \cdot 0{,}75} = \frac{1}{0{,}75} = \frac{4}{3} \approx 1{,}33'
final: 'K_c \approx 1{,}33\ \left(\text{lub } 1{,}33\ \frac{\text{dm}^3}{\text{mol}}\right)'
```

```derivation
title: 'Przykład 3 – obliczanie stężeń równowagowych przy znanym Kc'
intro: 'Dla reakcji $\text{H}_2\text{(g)} + \text{I}_2\text{(g)} \rightleftharpoons 2\text{HI(g)}$ w pewnej temperaturze stała równowagi wynosi $K_c = 64$. Stężenia początkowe substratów wynoszą $c_0(\text{H}_2) = c_0(\text{I}_2) = 1{,}0\ \text{mol/dm}^3$, a produktu na początku nie było. Oblicz stężenia wszystkich reagentów w stanie równowagi.'
steps:
  - label: 'Krok 1 – Tabelka ICE z niewiadomą x'
    eq: '[\text{H}_2] = 1{,}0 - x, \qquad [\text{I}_2] = 1{,}0 - x, \qquad [\text{HI}] = 2x'
    op: 'Podstawiamy wyrażenia do wzoru na $K_c$'
  - label: 'Krok 2 – Równanie z Kc'
    eq: 'K_c = \frac{[\text{HI}]^2}{[\text{H}_2][\text{I}_2]} = \frac{(2x)^2}{(1{,}0 - x)^2} = 64'
    op: 'Pierwiastkujemy obie strony równania'
    why: 'Ponieważ stężenia równowagowe są dodatnie ($0 < x < 1{,}0$), zarówno $2x > 0$, jak i $1{,}0 - x > 0$, więc możemy wziąć dodatni pierwiastek bez rozwijania równania kwadratowego.'
  - eq: '\frac{2x}{1{,}0 - x} = 8 \implies 2x = 8{,}0 - 8x \implies 10x = 8{,}0 \implies x = 0{,}80\ \frac{\text{mol}}{\text{dm}^3}'
    op: 'Wyliczamy poszczególne stężenia równowagowe'
  - label: 'Krok 3 – Stężenia równowagowe'
    eq: '[\text{H}_2] = [\text{I}_2] = 1{,}0 - 0{,}80 = 0{,}20\ \frac{\text{mol}}{\text{dm}^3}, \qquad [\text{HI}] = 2 \cdot 0{,}80 = 1{,}60\ \frac{\text{mol}}{\text{dm}^3}'
final: '[\text{H}_2] = 0{,}20\ \frac{\text{mol}}{\text{dm}^3}, \quad [\text{I}_2] = 0{,}20\ \frac{\text{mol}}{\text{dm}^3}, \quad [\text{HI}] = 1{,}60\ \frac{\text{mol}}{\text{dm}^3}'
result: 'Sprawdzenie: $\frac{(1{,}60)^2}{(0{,}20)^2} = \frac{2{,}56}{0{,}04} = 64 = K_c$. Stopień przereagowania wodoru wynosi $80\%$.'
```

## Reguła przekory Le Chateliera-Brauna

Co dzieje się z układem w równowadze, gdy z zewnątrz zakłócimy jego parametry? Odpowiedź daje **reguła przekory (Le Chateliera-Brauna)**:

```callout
kind: definicja
title: Reguła przekory Le Chateliera-Brauna
text: |
  Jeżeli na układ pozostający w stanie równowagi dynamicznej podziałamy zewnętrznym bodźcem (zmianą stężenia, ciśnienia lub temperatury), układ zareaguje tak, aby **częściowo przeciwdziałać temu bodźcowi** i ustalić nowy stan równowagi.
```

Przeanalizuj dokładnie cztery czynniki – ze szczególnym zwróceniem uwagi na to, który zmienia wartość $K_c$! Najpierw zobacz je na układzie $\text{N}_2\text{O}_4 \rightleftharpoons 2\,\text{NO}_2$ z doświadczenia 1.

```scene
model: chemia/rownowaga-le-chatelier
title: Reguła przekory – zaburzenie i nowy stan równowagi
caption: 'Wybierz zaburzenie pod rysunkiem i naciśnij przycisk w scenie. Przerywana pionowa linia na wykresie to chwila zaburzenia. Model: 25 °C, łącznie $0{,}040\ \text{mol}$ (licząc jako $\text{N}_2\text{O}_4$) w $1\ \text{dm}^3$; stała $K$ w innej temperaturze z $\Delta H = +58\ \text{kJ}$; czas w skali umownej.'
height: 500
params: { zmiana: no2 }
controls:
  - id: zmiana
    label: Zaburzenie
    type: choice
    options: [{ value: no2, label: 'dodanie NO₂' }, { value: n2o4, label: 'dodanie N₂O₄' }, { value: sprezanie, label: 'objętość : 2' }, { value: ogrzanie, label: 'ogrzanie do 70 °C' }, { value: oziebienie, label: 'oziębienie do 0 °C' }]
    value: no2
  - { id: katalizator, label: Katalizator, type: toggle, value: false }
steps:
  - title: Dodajemy produkt
    text: 'Układ jest w równowadze. Naciśnij **Dodaj**: do naczynia trafia $0{,}020\ \text{mola}$ brunatnego $\text{NO}_2$ i jego stężenie skacze z $0{,}012$ do $0{,}032\ \text{mol/dm}^3$.'
    state: { zmiana: no2, katalizator: false, gotowe: false }
  - title: 'Q > K – reakcja biegnie w lewo'
    text: 'Tuż po dodaniu $Q = 3{,}1 \cdot 10^{-2}$, czyli ok. $7$ razy więcej niż $K$. Przeważa łączenie $\text{NO}_2$: część dodanego gazu zamienia się w $\text{N}_2\text{O}_4$. W nowej równowadze $[\text{NO}_2] = 0{,}014$ – więcej niż przed dodaniem, ale znacznie mniej niż tuż po nim. Układ tylko **częściowo** zniwelował zmianę, a $K$ jest takie samo.'
    state: { zmiana: no2, katalizator: false, gotowe: true }
  - title: 'Wzrost ciśnienia: mniej moli gazu'
    text: 'Zmniejszenie objętości o połowę podwaja oba stężenia – gaz od razu ciemnieje. $[\text{NO}_2]$ stoi w kwadracie, więc $Q$ rośnie $2$ razy i staje się większe od $K$. Równowaga przesuwa się w lewo, w stronę mniejszej liczby moli gazu ($2\,\text{NO}_2 \rightarrow 1\,\text{N}_2\text{O}_4$): przybywa jasnych drobin, a gaz nieco jaśnieje. $K$ bez zmian.'
    state: { zmiana: sprezanie, katalizator: false, gotowe: true }
  - title: Ogrzanie zmienia samą stałą K
    text: 'Reakcja w prawo jest endoenergetyczna ($\Delta H = +58\ \text{kJ}$). W $70\ ^\circ\text{C}$ stała $K$ jest ponad $20$ razy większa ($9{,}9 \cdot 10^{-2}$), więc nagle $Q < K$ i przeważa rozpad $\text{N}_2\text{O}_4$. Przybywa $\text{NO}_2$ – gaz wyraźnie ciemnieje, jak ampułka w gorącej wodzie.'
    state: { zmiana: ogrzanie, katalizator: false, gotowe: true }
  - title: Oziębienie – K maleje
    text: 'W $0\ ^\circ\text{C}$ stała $K$ jest ponad $8$ razy mniejsza ($5{,}4 \cdot 10^{-4}$). Przeważa reakcja egzoenergetyczna – łączenie $\text{NO}_2$ w $\text{N}_2\text{O}_4$ – i gaz jaśnieje. W niskiej temperaturze nowa równowaga ustala się też wolniej.'
    state: { zmiana: oziebienie, katalizator: false, gotowe: true }
  - title: Katalizator nie przesuwa równowagi
    text: 'Z katalizatorem (linia ciągła) nowa równowaga po dodaniu $\text{NO}_2$ ustala się szybciej niż bez niego (linia przerywana), ale przy **tych samych** stężeniach końcowych. Katalizator przyspiesza obie reakcje tyle samo razy.'
    state: { zmiana: no2, katalizator: true, gotowe: true }
    focus: wykres
  - title: Twoja kolej
    text: 'Wybierz **dodanie N₂O₄** i zanim klikniesz, przewidź: w którą stronę przesunie się równowaga i jak zmieni się barwa gazu? Potem sprawdź, przy których zaburzeniach zmienia się wartość $K$.'
    state: { zmiana: n2o4, katalizator: false, gotowe: false }
parts:
  - id: naczynie
    name: Naczynie z tłokiem
    text: 'Liczba drobin odpowiada liczbie moli (umownie), barwa gazu – stężeniu brunatnego $\text{NO}_2$. Tło w kolorze ciepłym albo zimnym oznacza łaźnię o innej temperaturze.'
  - id: stezenia
    name: Stężenia
    text: 'Chwilowe stężenia $\text{N}_2\text{O}_4$ i $\text{NO}_2$ w $\text{mol/dm}^3$.'
  - id: iloraz
    name: Q i K
    text: 'Porównanie ilorazu reakcji $Q$ ze stałą $K$ mówi, w którą stronę biegnie reakcja: $Q > K$ – w lewo, $Q < K$ – w prawo, $Q = K$ – równowaga.'
  - id: szybkosci
    name: Szybkości v₁ i v₂
    text: 'Zaburzenie najpierw rozrównuje paski; układ wraca do równowagi, gdy znów $v_1 = v_2$.'
  - id: wykres
    name: Stężenia w czasie
    text: 'Skok w chwili zaburzenia i powrót do nowej równowagi. Linia przerywana (przy katalizatorze) – przebieg bez katalizatora.'
```

```steps
title: 'Cztery czynniki w regule przekory – pełny schemat decyzyjny'
steps:
  - title: '1. Zmiana stężenia reagenta (Kc BEZ ZMIAN)'
    text: 'Dodanie substratu lub usuwanie (odbieranie) produktu przesuwa równowagę **w prawo** (wzrost wydajności). Dodanie produktu lub usuwanie substratu przesuwa równowagę **w lewo**. Uwaga: dosypanie dodatkowej porcji **ciała stałego** nie przesuwa równowagi!'
  - title: '2. Zmiana ciśnienia / objętości gazów (Kc BEZ ZMIAN)'
    text: 'Policz sumę współczynników stechiometrycznych **tylko dla gazów** po lewej ($\nu_{\text{sub}}$) i po prawej ($\nu_{\text{prod}}$). **Wzrost ciśnienia** (zmniejszenie objętości) przesuwa równowagę w stronę **mniejszej liczby moli gazów**. **Spadek ciśnienia** – w stronę większej liczby moli gazów. Gdy $\nu_{\text{sub}} = \nu_{\text{prod}}$ (np. $\text{H}_2 + \text{I}_2 \rightleftharpoons 2\text{HI}$), zmiana ciśnienia **nie przesuwa równowagi**.'
  - title: '3. Zmiana temperatury (ZMIENIA wartość Kc!)'
    text: '**Ogrzewanie** (wzrost $T$) zawsze faworyzuje kierunek **endoenergetyczny** (pochłanianie nadmiaru ciepła). **Oziębianie** (spadek $T$) faworyzuje kierunek **egzoenergetyczny** (oddawanie ciepła). Dla reakcji egzoenergetycznej ($\Delta H < 0$) wzrost $T$ przesuwa równowagę w lewo i **zmniejsza $K_c$**; dla endoenergetycznej ($\Delta H > 0$) – w prawo i **zwiększa $K_c$**.'
  - title: '4. Katalizator (NEUTRALNY dla równowagi i Kc)'
    text: 'Katalizator obniża $E_{a,\text{wprost}}$ i $E_{a,\text{odwr}}$ dokładnie o tyle samo, więc jednakowo przyspiesza reakcję w prawo i w lewo. **Skraca czas osiągnięcia równowagi**, ale **nie przesuwa położenia równowagi**, **nie zwiększa wydajności równowagowej** i **nie zmienia $K_c$**.'
done: Pamiętaj – TYLKO temperatura zmienia wartość stałej Kc!
```

### Klasyczne przykłady przemysłowe i doświadczenia szkolne

1. **Synteza amoniaku (proces Habera-Boscha):**
   $$
   \text{N}_2\text{(g)} + 3\text{H}_2\text{(g)} \rightleftharpoons 2\text{NH}_3\text{(g)} \qquad \Delta H^\circ = -92\ \text{kJ}
   $$
   Po lewej mamy $4\ \text{mole}$ gazu, po prawej $2\ \text{mole}$ gazu, a reakcja w prawo jest egzoenergetyczna. Wydajność równowagową zwiększają: **wysokie ciśnienie**, **niska temperatura** oraz **ciągłe skraplanie i odbieranie $\text{NH}_3$**. Ponieważ jednak w niskiej temperaturze reakcja biegłaby skrajnie wolno (kinetyka!), w przemyśle stosuje się **kompromis technologiczny**: umiarkowanie wysoką temperaturę ($400$–$500\ ^\circ\text{C}$), wysokie ciśnienie ($15$–$30\ \text{MPa}$) i katalizator żelazowy (z promotorami), aby osiągnąć zadowalającą równowagę w krótkim czasie.
2. **Utlenianie $\text{SO}_2$ w produkcji kwasu siarkowego(VI):**
   $$
   2\text{SO}_2\text{(g)} + \text{O}_2\text{(g)} \rightleftharpoons 2\text{SO}_3\text{(g)} \qquad \Delta H^\circ = -198\ \text{kJ}
   $$
   Po lewej $3\ \text{mole}$ gazu, po prawej $2\ \text{mole}$, $\Delta H < 0$. Równowagę w prawo przesuwają nadmiar $\text{O}_2$ (powietrza), wzrost ciśnienia i obniżanie temperatury; dla zapewnienia wysokiej szybkości stosuje się katalizator $\text{V}_2\text{O}_5$ w ok. $450\ ^\circ\text{C}$.
3. **Doświadczenie 1 – wpływ temperatury na układ $\text{N}_2\text{O}_4 / \text{NO}_2$ (obowiązkowe doświadczenie):**
   $$
   \underset{\text{bezbarwny}}{\text{N}_2\text{O}_4\text{(g)}} \rightleftharpoons \underset{\text{ciemnobrunatny}}{2\text{NO}_2\text{(g)}} \qquad \Delta H^\circ = +58\ \text{kJ}
   $$
   Dwie identyczne, zatopione szklane ampułki z tą samą mieszaniną gazów umieszczamy jedną w zlewce z wodą i lodem ($0\ ^\circ\text{C}$), a drugą w zlewce z gorącą wodą ($70\ ^\circ\text{C}$). Ampułka w lodzie wyraźnie **jaśnieje** (obniżenie $T$ przesuwa równowagę w stronę egzoenergetyczną – w lewo, przybywa bezbarwnego $\text{N}_2\text{O}_4$), a w gorącej wodzie staje się **ciemnobrunatna** (wzrost $T$ faworyzuje kierunek endoenergetyczny – w prawo, rośnie stężenie $\text{NO}_2$ oraz rośnie $K_c$).
4. **Doświadczenie 2 – wpływ stężenia na równowagę jonów $\text{Fe}^{3+}$ i $\text{SCN}^-$ (obowiązkowe doświadczenie):**
   $$
   \underset{\text{jasnożółty}}{\text{Fe}^{3+}\text{(aq)}} + \underset{\text{bezbarwny}}{\text{SCN}^-\text{(aq)}} \rightleftharpoons \underset{\text{krwistoczerwony}}{[\text{Fe(SCN)}]^{2+}\text{(aq)}}
   $$
   Rozcieńczony, pomarańczowoczerwony roztwór równowagowy dzielimy na $4$ probówki (probówka 1 to próba kontrolna). Do probówki 2 dodajemy kilka kropli stężonego $\text{FeCl}_3$ – roztwór staje się **intensywnie ciemnoczerwony** (wzrost $[\text{Fe}^{3+}]$ przesuwa równowagę w prawo). Do probówki 3 dodajemy kilka kropli $\text{KSCN}$ – roztwór również **ciemnieje** (w prawo). Do probówki 4 dodajemy stały $\text{NaF}$, który wiąże jony $\text{Fe}^{3+}$ w bezbarwny kompleks $[\text{FeF}_6]^{3-}$ – ubytek substratu przesuwa równowagę **w lewo** i roztwór wyraźnie **blednie**.

## Ćwiczenia samodzielne

```reveal
title: 'Zadanie 1 – wyrażenia na Kc w układach homo- i heterogenicznych'
prompt: 'Zapisz wyrażenia na stałą równowagi $K_c$ dla następujących reakcji: a) $\text{FeO(s)} + \text{CO(g)} \rightleftharpoons \text{Fe(s)} + \text{CO}_2\text{(g)}$, b) $\text{N}_2\text{(g)} + 3\text{H}_2\text{(g)} \rightleftharpoons 2\text{NH}_3\text{(g)}$, c) $\text{NH}_4\text{HS(s)} \rightleftharpoons \text{NH}_3\text{(g)} + \text{H}_2\text{S(g)}$.'
hint: 'Pamiętaj o wykluczeniu czystych ciał stałych oznaczonych symbolem (s).'
parts:
  - label: 'a) Redukcja tlenku żelaza(II)'
    task: '\text{FeO(s)} + \text{CO(g)} \rightleftharpoons \text{Fe(s)} + \text{CO}_2\text{(g)}'
    idea: 'Pomijamy ciała stałe $\text{FeO(s)}$ oraz $\text{Fe(s)}$.'
    steps:
      - eq: 'K_c = \frac{[\text{CO}_2]}{[\text{CO}]}'
    final: 'K_c = \frac{[\text{CO}_2]}{[\text{CO}]}'
  - label: 'b) Synteza amoniaku'
    task: '\text{N}_2\text{(g)} + 3\text{H}_2\text{(g)} \rightleftharpoons 2\text{NH}_3\text{(g)}'
    steps:
      - eq: 'K_c = \frac{[\text{NH}_3]^2}{[\text{N}_2] \cdot [\text{H}_2]^3}'
    final: 'K_c = \frac{[\text{NH}_3]^2}{[\text{N}_2] \cdot [\text{H}_2]^3}'
  - label: 'c) Rozkład wodorosiarczku amonu'
    task: '\text{NH}_4\text{HS(s)} \rightleftharpoons \text{NH}_3\text{(g)} + \text{H}_2\text{S(g)}'
    idea: 'Substrat jest czystym ciałem stałym, więc mianownik znika.'
    steps:
      - eq: 'K_c = [\text{NH}_3] \cdot [\text{H}_2\text{S}]'
    final: 'K_c = [\text{NH}_3] \cdot [\text{H}_2\text{S}]'
```

```reveal
title: 'Zadanie 2 – obliczanie stężenia początkowego ze stałej Kc'
prompt: 'Dla reakcji $\text{A(g)} + \text{B(g)} \rightleftharpoons 2\text{C(g)}$ stała równowagi w pewnej temperaturze wynosi $K_c = 4{,}0$. Zmieszano równe stężenia początkowe $c_0$ substratów $\text{A}$ i $\text{B}$ (bez dodatku $\text{C}$). W stanie równowagi stężenie produktu wyniosło $[\text{C}] = 0{,}60\ \text{mol/dm}^3$. Oblicz stężenie początkowe $c_0$.'
hint: 'Skoro $[\text{C}] = 2x = 0{,}60\ \text{mol/dm}^3$, to ubytek każdego z substratów wynosi $x = 0{,}30\ \text{mol/dm}^3$.'
idea: 'Wyraź $[\text{A}]$ i $[\text{B}]$ przez $c_0 - 0{,}30$, podstaw do $K_c = 4{,}0$ i spierwiastkuj obie strony.'
steps:
  - eq: '2x = 0{,}60\ \frac{\text{mol}}{\text{dm}^3} \implies x = 0{,}30\ \frac{\text{mol}}{\text{dm}^3}'
    op: 'Zapisujemy stężenia równowagowe substratów'
  - eq: '[\text{A}] = [\text{B}] = c_0 - 0{,}30\ \frac{\text{mol}}{\text{dm}^3}'
    op: 'Podstawiamy do wyrażenia na $K_c$'
  - eq: 'K_c = \frac{[\text{C}]^2}{[\text{A}][\text{B}]} = \frac{(0{,}60)^2}{(c_0 - 0{,}30)^2} = 4{,}0'
    op: 'Pierwiastkujemy obie strony (ponieważ $c_0 - 0{,}30 > 0$)'
  - eq: '\frac{0{,}60}{c_0 - 0{,}30} = 2{,}0 \implies c_0 - 0{,}30 = 0{,}30 \implies c_0 = 0{,}60\ \frac{\text{mol}}{\text{dm}^3}'
final: 'c_0 = 0{,}60\ \frac{\text{mol}}{\text{dm}^3}'
result: 'Sprawdzenie: $[\text{A}] = [\text{B}] = 0{,}30$, $[\text{C}] = 0{,}60$, stąd $K_c = \frac{0{,}36}{0{,}09} = 4{,}0$.'
```

```reveal
title: 'Zadanie 3 – reguła przekory dla utleniania NO'
prompt: 'Dany jest układ w równowadze: $2\text{NO(g)} + \text{O}_2\text{(g)} \rightleftharpoons 2\text{NO}_2\text{(g)}$, $\Delta H^\circ = -114\ \text{kJ}$. Określ kierunek przesunięcia równowagi oraz wpływ na wartość $K_c$ dla każdej z czterech zmian: a) wzrost temperatury, b) wzrost ciśnienia (w stałej $T$), c) wprowadzenie dodatkowej porcji $\text{O}_2$ (w stałych $V, T$), d) wprowadzenie katalizatora.'
hint: 'Policz sumę moli gazów po obu stronach ($3 \rightarrow 2$) i sprawdź znak $\Delta H$.'
answer: |
  - **a) Wzrost temperatury:** przesunięcie **w lewo** (w stronę reakcji endoenergetycznej); wartość **$K_c$ maleje**.
  - **b) Wzrost ciśnienia:** przesunięcie **w prawo** (z $3\ \text{moli}$ gazów do $2\ \text{moli}$ gazów); wartość **$K_c$ bez zmian**.
  - **c) Dodanie $\text{O}_2$:** przesunięcie **w prawo** (zużycie nadmiaru substratu); wartość **$K_c$ bez zmian**.
  - **d) Dodanie katalizatora:** **brak przesunięcia równowagi** (jedynie szybsze jej osiągnięcie); wartość **$K_c$ bez zmian**.
```

```match
title: 'Reguła przekory dla syntezy amoniaku: N₂(g) + 3H₂(g) ⇌ 2NH₃(g), ΔH < 0'
task: Dopasuj zmianę warunków do jej skutku dla stanu równowagi i stałej Kc.
pairs:
  - left: 'Obniżenie temperatury'
    right: 'Przesunięcie w prawo i wzrost $K_c$'
  - left: 'Wzrost temperatury'
    right: 'Przesunięcie w lewo i spadek $K_c$'
  - left: 'Wzrost ciśnienia w stałej $T$'
    right: 'Przesunięcie w prawo ($4 \rightarrow 2\ \text{mole}$ gazów), $K_c$ bez zmian'
  - left: 'Skraplanie i odbieranie $\text{NH}_3$'
    right: 'Przesunięcie w prawo, $K_c$ bez zmian'
  - left: 'Dodanie katalizatora żelazowego'
    right: 'Brak przesunięcia równowagi, $K_c$ bez zmian'
```

## Sprawdź się

```quiz
title: Sprawdź się – równowaga chemiczna i reguła przekory
questions:
  - question: 'Które stwierdzenie poprawnie charakteryzuje układ znajdujący się w stanie równowagi chemicznej?'
    options:
      - text: 'Szybkości reakcji wprost i odwrotnej są sobie równe ($v_1 = v_2 > 0$), a stężenia reagentów są stałe w czasie'
        correct: true
      - text: 'Obie reakcje (wprost i odwrotna) całkowicie ustają ($v_1 = v_2 = 0$)'
        feedback: 'Równowaga chemiczna jest dynamiczna – obie reakcje biegną nadal z jednakową, niezerową szybkością.'
      - text: 'Stężenia wszystkich substratów są równe stężeniom wszystkich produktów'
        feedback: 'Stężenia są stałe w czasie, ale na ogół nie są sobie równe (zależą od wartości $K_c$ i stężeń początkowych).'
      - text: 'Dodanie katalizatora zwiększa końcowe stężenie produktów'
        feedback: 'Katalizator przyspiesza obie reakcje w takim samym stopniu i nie zmienia wydajności równowagowej.'
    explanation: 'W równowadze dynamicznej $v_1 = v_2 > 0$, dzięki czemu skład makroskopowy układu nie ulega zmianom w czasie.'

  - question: 'Dla której reakcji zmiana ciśnienia w stałej temperaturze **nie spowoduje** przesunięcia stanu równowagi?'
    options:
      - text: '$\text{H}_2\text{(g)} + \text{I}_2\text{(g)} \rightleftharpoons 2\text{HI(g)}$'
        correct: true
      - text: '$2\text{SO}_2\text{(g)} + \text{O}_2\text{(g)} \rightleftharpoons 2\text{SO}_3\text{(g)}$'
        feedback: 'Tutaj liczba moli gazów zmienia się z $3$ na $2$, więc ciśnienie przesuwa równowagę.'
      - text: '$\text{N}_2\text{O}_4\text{(g)} \rightleftharpoons 2\text{NO}_2\text{(g)}$'
        feedback: 'Liczba moli gazów rośnie z $1$ na $2$, więc zmiana ciśnienia silnie wpływa na równowagę.'
      - text: '$\text{CaCO}_3\text{(s)} \rightleftharpoons \text{CaO(s)} + \text{CO}_2\text{(g)}$'
        feedback: 'Po lewej jest $0\ \text{moli}$ gazu, a po prawej $1\ \text{mol}$ gazu ($\text{CO}_2$) – wzrost ciśnienia przesunie równowagę w lewo.'
    explanation: 'W reakcji $\text{H}_2\text{(g)} + \text{I}_2\text{(g)} \rightleftharpoons 2\text{HI(g)}$ po obu stronach są dokładnie po $2\ \text{mole}$ gazów ($\Delta \nu = 0$), dlatego zmiana ciśnienia nie przesuwa równowagi.'

  - question: 'W układzie równowagowym $\text{CaCO}_3\text{(s)} \rightleftharpoons \text{CaO(s)} + \text{CO}_2\text{(g)}$ ($\Delta H > 0$) w zamkniętym reaktorze dosypano w stałej temperaturze dodatkową porcję stałego $\text{CaCO}_3$. Co się stanie ze stężeniem równowagowym $\text{CO}_2$?'
    options:
      - text: 'Nie zmieni się'
        correct: true
      - text: 'Wzrośnie, bo przybyło substratu'
        feedback: '$\text{CaCO}_3$ jest czystym ciałem stałym i nie występuje w wyrażeniu $K_c = [\text{CO}_2]$.'
      - text: 'Zmaleje, bo układ przesunie się w lewo'
        feedback: 'Dodanie ciała stałego nie zmienia wartości $Q_c = [\text{CO}_2]$.'
      - text: 'Wzrośnie, bo zwiększy się stała $K_c$'
        feedback: 'Temperatura była stała, więc $K_c$ nie uległo zmianie.'
    explanation: 'Ponieważ $K_c = [\text{CO}_2]$, w stałej temperaturze równowagowe stężenie $\text{CO}_2$ zależy wyłącznie od $K_c$, a ilość stałych faz $\text{CaCO}_3$ i $\text{CaO}$ (o ile obie są obecne) nie przesuwa równowagi.'

  - question: 'Ogrzanie szczelnej ampułki z równowagą $\text{N}_2\text{O}_4\text{(g, bezbarwny)} \rightleftharpoons 2\text{NO}_2\text{(g, brunatny)}$ powoduje wyraźne ściemnienie gazu. Jaki wniosek wynika z tej obserwacji?'
    options:
      - text: 'Reakcja rozkładu $\text{N}_2\text{O}_4$ na $\text{NO}_2$ jest endoenergetyczna ($\Delta H > 0$), a ze wzrostem temperatury $K_c$ rośnie'
        correct: true
      - text: 'Reakcja rozkładu $\text{N}_2\text{O}_4$ jest egzoenergetyczna ($\Delta H < 0$)'
        feedback: 'Ogrzewanie przesuwa równowagę w kierunku endoenergetycznym; skoro przybyło brunatnego $\text{NO}_2$, reakcja w prawo musi pobierać ciepło.'
      - text: 'Wartość $K_c$ pozostała stała, zmieniła się tylko szybkość reakcji'
        feedback: 'Zmiana temperatury zawsze zmienia wartość $K_c$ reakcji o $\Delta H \neq 0$.'
      - text: 'Równowaga przesunęła się w stronę mniejszej liczby moli gazów'
        feedback: 'Przybyło $\text{NO}_2$, czyli równowaga przesunęła się w stronę większej liczby moli gazów ($1 \rightarrow 2$).'
    explanation: 'Zgodnie z regułą przekory ogrzanie faworyzuje reakcję endoenergetyczną. Wzrost stężenia brunatnego produktu $\text{NO}_2$ dowodzi, że rozkład $\text{N}_2\text{O}_4 \rightarrow 2\text{NO}_2$ ma $\Delta H > 0$, a $K_c$ rośnie.'

  - question: 'Dla reakcji $\text{A(g)} \rightleftharpoons \text{B(g)} + \text{C(g)}$ stężenie początkowe $\text{A}$ wynosiło $0{,}50\ \text{mol/dm}^3$, a w stanie równowagi przereagowało $20\%$ substratu $\text{A}$. Ile wynosi stała równowagi $K_c$?'
    options:
      - text: '$0{,}025$'
        correct: true
      - text: '$0{,}25$'
        feedback: 'Sprawdź potęgę w liczniku: $0{,}10 \cdot 0{,}10 = 0{,}010$, a nie $0{,}10$.'
      - text: '$0{,}020$'
        feedback: 'W mianowniku stoi stężenie równowagowe $[\text{A}] = 0{,}50 - 0{,}10 = 0{,}40$, a nie początkowe $0{,}50$.'
      - text: '$40$'
        feedback: 'W liczniku $K_c$ stoją produkty, a w mianowniku substraty – nie odwrotnie.'
    explanation: 'Przereagowało $x = 0{,}20 \cdot 0{,}50 = 0{,}10\ \text{mol/dm}^3$. Zatem $[\text{B}] = [\text{C}] = 0{,}10$, a $[\text{A}] = 0{,}40\ \text{mol/dm}^3$. Stąd $K_c = \frac{0{,}10 \cdot 0{,}10}{0{,}40} = \frac{0{,}010}{0{,}40} = 0{,}025$.'
```

## Podsumowanie

```callout
kind: podsumowanie
title: Podsumowanie
text: |
  - **Stan równowagi dynamicznej** oznacza równość szybkości reakcji wprost i odwrotnej ($v_1 = v_2 > 0$) oraz stałość stężeń reagentów w układzie zamkniętym.
  - **Stała równowagi $K_c$** obejmuje wyłącznie gazy i substancje rozpuszczone (pomijamy czyste ciała stałe i czyste ciecze) i zależy **wyłącznie od temperatury**.
  - W zadaniach rachunkowych korzystamy z **tabelki ICE** ($c_0$, $\Delta c$, $c_{\text{równ}}$), pamiętając o przeliczeniu moli na stężenia molowe przy objętości $V \neq 1\ \text{dm}^3$.
  - **Reguła przekory Le Chateliera-Brauna:** układ przeciwdziała zmianom stężenia, ciśnienia (w stronę mniejszej liczby moli gazów przy wzroście $p$) i temperatury (w stronę endoenergetyczną przy wzroście $T$). **Katalizator** nie przesuwa równowagi i nie zmienia wydajności.
```
