---
title: "Funkcja wykładnicza f(x) = aˣ: wzrost lawinowy, rozpad promieniotwórczy i granica podwajania"
requirements: ["I.5", "V.14"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, dlaczego funkcja wykładnicza rośnie lub maleje w zupełnie innym tempie niż funkcja potęgowa,'
  - 'opiszesz i naszkicujesz wykres funkcji $f(x) = a^x$ dla podstawy $a > 1$ oraz $0 < a < 1$,'
  - 'uzasadnisz, skąd biorą się punkt $(0, 1)$, zbiór wartości $(0, +\infty)$ oraz asymptota pozioma $y = 0$,'
  - 'rozwiążesz proste równania wykładnicze przez sprowadzenie obu stron do wspólnej podstawy i zamodelujesz procesy wzrostu oraz zaniku.'
keywords: [funkcja wykładnicza, wzrost wykładniczy, zanik wykładniczy, asymptota pozioma, monotoniczność, czas połowicznego rozpadu, równanie wykładnicze]
---

## Gdy wielkość mnoży się w każdym kroku – od bakterii po kartkę do Księżyca

W przyrodzie, medycynie, technice i finansach wiele zjawisk nie zmienia się o stałą liczbę, lecz rośnie lub maleje **tyle samo razy** w każdym równym odcinku czasu. Tak dzielą się bakterie w hodowli, tak narastają oszczędności na oprocentowanej lokacie, tak organizm usuwa dawkę leku i tak zanikają substancje promieniotwórcze w laboratoriach.

W tej lekcji poznasz **funkcję wykładniczą** – matematyczne narzędzie opisujące właśnie taki wzrost lawinowy oraz stopniowy zanik. Jej opanowanie pozwala przewidywać tempo zmian w naukach przyrodniczych i ekonomii, czytać charakterystyczny kształt wykresu oraz rozwiązywać równania z niewiadomą stojącą w wykładniku.

```recap
title: Zanim zaczniesz – przypomnij sobie potęgi i podstawy funkcji
prompt: Wybierz kartę, aby odświeżyć wiadomości potrzebne do zrozumienia funkcji wykładniczej.
tabs:
  - label: Potęgi o wykładniku całkowitym i ułamkowym
    text: 'Ujemny wykładnik oznacza odwrotność ($a^{-n} = \frac{1}{a^n}$), wykładnik zerowy daje $a^0 = 1$ (dla $a \neq 0$), a wykładnik ułamkowy $\frac{1}{2}$ oznacza pierwiastek kwadratowy ($a^{\frac{1}{2}} = \sqrt{a}$).'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/potegi-i-pierwiastki
    linkLabel: Wróć do potęg i pierwiastków
  - label: Dziedzina, zbiór wartości i monotoniczność
    text: 'Dziedzina to zbiór dozwolonych argumentów $x$, a zbiór wartości to wszystkie wyniki $f(x)$. Funkcja rosnąca idzie w górę w miarę przesuwania się w prawo na osi $OX$, a malejąca – w dół.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/funkcja-i-jej-wykres
    linkLabel: Wróć do funkcji i jej wykresu
  - label: Równanie sprzeczne
    text: 'Równanie nazywamy sprzecznym, gdy nie istnieje żadna liczba rzeczywista, która je spełnia – jego zbiór rozwiązań jest pusty ($x \in \emptyset$).'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/rownania-sprzeczne-i-tozsamosciowe
    linkLabel: Wróć do równań sprzecznych
```

Jak szybko działa wielokrotne podwajanie? Pokazuje to prosty eksperyment myślowy ze zwykłą kartką papieru o grubości $0{,}1\text{ mm}$ ($10^{-7}\text{ km}$). Gdyby dało się ją składać na pół dowolnie wiele razy, grubość pliku podwajałaby się przy każdym zgięciu:

- po $10$ złożeniach: $0{,}1 \cdot 2^{10}\text{ mm} = 102{,}4\text{ mm}$ (około $10\text{ cm}$ – grubość grubej książki),
- po $20$ złożeniach: $0{,}1 \cdot 2^{20}\text{ mm} \approx 105\text{ m}$ (wysokość sporego wieżowca),
- po $42$ złożeniach: $0{,}1 \cdot 2^{42}\text{ mm} \approx 440\,000\text{ km}$ – taki stos sięgnąłby **Księżyca**, który krąży średnio $384\,400\text{ km}$ od Ziemi.

Zaledwie $42$ kroki wystarczą, by z ułamka milimetra przekroczyć odległość Ziemia–Księżyc. Zobaczmy teraz, jak zapisać tę regułę za pomocą wzoru i czym różni się ona od zwykłych potęg typu $x^2$.

## Głębokie dlaczego: co zmienia przeniesienie x do wykładnika?

Przypomnijmy najpierw role dwóch liczb w zapisie potęgi, na przykład $2^5$: dolna liczba $2$ to **podstawa** (liczba, którą mnożymy), a górna liczba $5$ to **wykładnik** (informacja, ile razy ją mnożymy). Na pierwszy rzut oka wzory $g(x) = x^2$ i $f(x) = 2^x$ wyglądają podobnie, ale należą do dwóch zupełnie różnych światów:

- W **funkcji potęgowej** $g(x) = x^2$ zmienna $x$ stoi w **podstawie**, a wykładnik jest stały i wynosi $2$.
- W **funkcji wykładniczej** $f(x) = 2^x$ podstawa jest stała ($2$), a zmienna $x$ stoi w **wykładniku**.

Zobacz, jak dramatycznie rozjeżdżają się ich wartości, gdy $x$ rośnie:

| $x$ | funkcja potęgowa $g(x) = x^2$ | funkcja wykładnicza $f(x) = 2^x$ |
|---|---|---|
| $1$ | $1$ | $2$ |
| $2$ | $4$ | $4$ |
| $4$ | $16$ | $16$ |
| $10$ | $100$ | $1024$ |
| $20$ | $400$ | $1\,048\,576$ |

**Dlaczego funkcja wykładnicza w końcu wyprzedza każdą potęgę $x^2$, $x^3$, a nawet $x^{100}$?** Sprawdźmy, co dzieje się z wartością $f(x) = a^x$, gdy argument $x$ zwiększymy tylko o $1$:

```derivation
title: 'Dlaczego zwiększenie x o 1 mnoży wartość funkcji przez a?'
task: 'f(x + 1) = a \cdot f(x)'
idea: 'Porównujemy $f(x + 1)$ z $f(x)$ dla $f(x) = a^x$. Potęga to powtarzane mnożenie ($a^3 = a \cdot a \cdot a$), więc wykładnik większy o $1$ to jeden czynnik $a$ więcej – czyli dotychczasowa wartość pomnożona przez $a$.'
steps:
  - eq: 'f(x + 1) = a^{x + 1}'
    op: 'Rozbijamy sumę w wykładniku z prawa $a^{m + n} = a^m \cdot a^n$'
    why: 'Mnożąc potęgi o tej samej podstawie, dodajemy wykładniki – liczymy razem czynniki $a$ z obu potęg. Czytane od końca: wykładnik $x + 1$ to $x$ czynników $a$ i jeszcze jeden.'
  - eq: 'f(x + 1) = a^x \cdot a'
    op: 'Zastępujemy $a^x$ przez $f(x)$'
final: 'f(x + 1) = a \cdot f(x)'
result: 'Każdy krok w prawo o $1$ **mnoży** dotychczasową wartość funkcji przez stałą podstawę $a$.'
```

Im większy jest wynik dzisiaj, tym większy przyrost dostaje jutro! W funkcji $g(x) = x^2$ przy przejściu z $x = 10$ na $x = 11$ wynik rośnie ze $100$ do $121$ (o $21\%$), a z $x = 100$ na $x = 101$ już tylko o ok. $2\%$. Tymczasem w $f(x) = 2^x$ **każdy** kolejny krok w prawo zwiększa wynik dokładnie o $100\%$ – zawsze go podwaja!

```callout
kind: definicja
title: Funkcja wykładnicza
text: 'Funkcją wykładniczą nazywamy funkcję określoną dla wszystkich liczb rzeczywistych wzorem $f(x) = a^x$, gdzie stała $a$ (podstawa funkcji) spełnia warunki $a > 0$ oraz $a \neq 1$. Dziedziną funkcji wykładniczej jest cały zbiór liczb rzeczywistych: $D_f = \mathbb{R}$.'
```

### Dlaczego w definicji wymagamy a > 0 oraz a ≠ 1?

Te dwa ograniczenia nie są arbitralną umową – każde z nich usuwa przypadek, w którym funkcja albo traci sens, albo przestaje być „wykładnicza”:

- **Dlaczego nie $a = 1$?** Ponieważ $1^x = 1$ dla każdego $x$. Wykres byłby płaską poziomą prostą – funkcja stała niczego nie powiększa ani nie pomniejsza.
- **Dlaczego nie $a = 0$?** Dla ujemnych wykładników (np. $x = -2$) dostalibyśmy $0^{-2} = \frac{1}{0^2}$, czyli zakazane dzielenie przez zero, a wyrażenie $0^0$ w analizie matematycznej pozostaje nieokreślone.
- **Dlaczego nie $a < 0$?** Gdyby $a = -2$, to dla wykładnika ułamkowego $x = \frac{1}{2}$ otrzymalibyśmy $(-2)^{\frac{1}{2}} = \sqrt{-2}$, a pierwiastek kwadratowy z liczby ujemnej nie istnieje w zbiorze liczb rzeczywistych. Wykres rozpadłby się na chaotyczny pył pojedynczych punktów.

## Dwa oblicza wykresu: wzrost lawinowy i łagodny zanik

Zanim spojrzysz na tabelę, zobacz sam mechanizm „razy $a$” na wykresie:

```scene
model: matematyka/wykladnicza-hiperbola-i-ciagi
title: 'Krok w prawo – razy a'
caption: 'Przeciągnij punkt P albo przesuń suwak x. Łuk pokazuje, że krok o 1 w prawo mnoży wartość przez podstawę a. Suwak a przechodzi przez 1 – zobacz, co się wtedy dzieje.'
height: 460
params: { tryb: wykladnicza }
controls:
  - { id: a, label: 'Podstawa a', type: slider, min: 0.2, max: 4, step: 0.1, value: 2 }
  - { id: x, label: 'Punkt P: x', type: slider, min: -3, max: 2, step: 0.5, value: 1 }
  - { id: lustro, label: 'Pokaż wykres (1/a)ˣ', type: toggle, value: false }
steps:
  - title: Krok w prawo mnoży przez 2
    text: 'Dla $f(x) = 2^x$ i $x = 1$ mamy $f(1) = 2$. Krok o $1$ w prawo daje $f(2) = 2 \cdot 2 = 4$. Każdy kolejny krok znowu **podwaja** wynik – im większy wynik, tym większy przyrost.'
    focus: krok
    state: { a: 2, x: 1, lustro: false }
  - title: Krok w lewo dzieli przez 2
    text: 'Cofamy się: z $f(0) = 1$ do $f(-1) = \frac{1}{2}$. Krok w lewo **dzieli** przez $a$. Dlatego w $x = 0$ zawsze wychodzi $\frac{a}{a} = 1$ – każdy wykres przechodzi przez punkt $(0, 1)$.'
    focus: punkt-0-1
    state: { a: 2, x: -1, lustro: false }
  - title: Coraz bliżej zera, ale nigdy zero
    text: 'Daleko w lewo: $2^{-3} = \frac{1}{8}$, $2^{-2} = \frac{1}{4}$. Dzielenie liczby dodatniej przez $2$ nigdy nie da zera ani liczby ujemnej. Wykres przylega do osi $OX$, ale jej nie dotyka – oś $OX$ jest **asymptotą**.'
    focus: asymptota
    state: { a: 2, x: -3, lustro: false }
  - title: 'a = 1: nic się nie dzieje'
    text: 'Przy $a = 1$ mnożenie przez $1$ niczego nie zmienia: $1^x = 1$ dla każdego $x$. Wykres jest płaską prostą – dlatego w definicji funkcji wykładniczej $a \neq 1$.'
    focus: wykres
    state: { a: 1, x: 1, lustro: false }
  - title: '0 < a < 1: zanik'
    text: 'Dla $a = 0{,}5$ każdy krok w prawo **zmniejsza** wynik o połowę: $f(1) = 0{,}5$, $f(2) = 0{,}25$. Funkcja maleje – to zanik wykładniczy, jak w rozpadzie promieniotwórczym.'
    focus: krok
    state: { a: 0.5, x: 1, lustro: false }
  - title: Lustro w osi OY
    text: 'Przerywany wykres to $\left(\frac{1}{2}\right)^x = 2^{-x}$. Wartość, którą $2^x$ ma w $x = 3$, funkcja $\left(\frac{1}{2}\right)^x$ ma w $x = -3$. Wykresy są swoimi odbiciami względem osi $OY$.'
    focus: lustro
    state: { a: 2, x: 1, lustro: true, krok: false }
  - title: Twoja kolej
    text: 'Ustaw suwakiem $a = 3$ i przesuwaj punkt $P$. Ile **razy** rośnie wartość przy każdym kroku o $1$? Czy jakimkolwiek ustawieniem da się sprowadzić wykres pod oś $OX$?'
    state: { a: 2, x: 0, lustro: false }
parts:
  - id: wykres
    name: 'Wykres f(x) = aˣ'
    text: 'Ciągła krzywa – wykładnik może być dowolną liczbą rzeczywistą, także ułamkiem i liczbą ujemną. Dla $a > 1$ rośnie, dla $0 < a < 1$ maleje, a przy $a = 1$ jest płaską prostą.'
  - id: punkt
    name: Punkt P
    text: 'Przeciągnij go w lewo i w prawo. Fioletowa kreska to wartość $f(x)$.'
  - id: krok
    name: Krok o 1 w prawo
    text: 'Niebieski odcinek $+1$ na osi $x$ i łuk $\cdot\, a$: $f(x + 1) = a \cdot f(x)$. Przyrost zależy od tego, ile już jest – dlatego wzrost jest „lawinowy”.'
  - id: punkt-0-1
    name: 'Punkt (0, 1)'
    text: '$a^0 = 1$ dla każdej podstawy $a > 0$ – wszystkie wykresy $y = a^x$ przechodzą przez ten punkt.'
  - id: asymptota
    name: Asymptota y = 0
    text: 'Wykres zbliża się do osi $OX$ dowolnie blisko, ale jej nie przecina, bo $a^x > 0$ dla każdego $x$.'
  - id: lustro
    name: 'Wykres (1/a)ˣ'
    text: 'Odbicie wykresu $a^x$ względem osi $OY$, bo $\left(\frac{1}{a}\right)^x = a^{-x}$.'
```

Kształt wykresu funkcji $f(x) = a^x$ zależy wyłącznie od tego, czy podstawa $a$ jest większa od $1$, czy leży między $0$ a $1$. Prześledźmy tabelę wartości dla pary „lustrzanych” funkcji: $f(x) = 2^x$ oraz $g(x) = \left(\frac{1}{2}\right)^x$.

| $x$ | $-3$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|---|---|---|
| $f(x) = 2^x$ | $\frac{1}{8}$ | $\frac{1}{4}$ | $\frac{1}{2}$ | $1$ | $2$ | $4$ | $8$ |
| $g(x) = \left(\frac{1}{2}\right)^x$ | $8$ | $4$ | $2$ | $1$ | $\frac{1}{2}$ | $\frac{1}{4}$ | $\frac{1}{8}$ |

Zauważ niesamowitą symetrię – ponieważ $\frac{1}{2} = 2^{-1}$, możemy zapisać:

$$
\left(\frac{1}{2}\right)^x = (2^{-1})^x
$$

$$
\left(\frac{1}{2}\right)^x = 2^{-x}
$$

Oznacza to, że wykres funkcji $g(x) = \left(\frac{1}{2}\right)^x$ jest dokładnym **odbiciem lustrzanym** wykresu $f(x) = 2^x$ względem osi $OY$!

```text
     Wzrost wykładniczy (a > 1)               Zanik wykładniczy (0 < a < 1)
             y = 2^x                                  y = (1/2)^x

             y ^                                  y ^
             8 +        *                  *        + 8
               |       *                    *       |
             4 +     *                        *     + 4
               |    *                          *    |
             2 +  *                              *  + 2
             1 * <--- (0, 1)                        * 1 (0, 1)
         *  *  |                                    |  *  *
     ----+--+--+--+--+--+---> x         ---+--+--+--+--+--+---> x
        -2 -1  0  1  2  3                 -3 -2 -1  0  1  2
         asymptota y = 0                        asymptota y = 0
```

### Trzy żelazne własności każdej funkcji f(x) = aˣ

Niezależnie od tego, czy wybierzesz $a = 2$, $a = 10$, czy $a = 0{,}01$, każdy wykres $f(x) = a^x$ ma trzy wspólne fundamenty:

1. **Zawsze przechodzi przez punkt $(0, 1)$.** Skąd wiadomo, że $a^0 = 1$? Skoro przesunięcie o $1$ w prawo mnoży wynik przez $a$, to cofnięcie o $1$ w lewo **dzieli** wynik przez $a$. Cofając się z $x = 1$ do $x = 0$, dzielimy $a^1$ przez $a$ (co wolno zrobić, bo $a > 0$), czyli dostajemy $\frac{a}{a} = 1$, a więc $a^0 = 1$.
2. **Przyjmuje wyłącznie wartości dodatnie: $Z_f = (0, +\infty)$.** Wielokrotne mnożenie lub dzielenie liczby dodatniej $a$ nigdy nie da zera ani liczby ujemnej! Dla $f(x) = 2^x$ i $x = -10$ dostajemy $2^{-10} = \frac{1}{1024}$ (około $0{,}00098$) – liczbę mikroskopijną, ale wciąż ściśle większą od zera. Dlatego wykres leży w całości **nad osią $OX$** i funkcja nie ma miejsc zerowych.
3. **Oś $OX$ (prosta $y = 0$) jest asymptotą poziomą.** **Asymptota pozioma** to pozioma prosta graniczna, do której wykres zbliża się dowolnie blisko, lecz nigdy jej nie dotyka ani nie przecina (sama prosta nie jest częścią wykresu). Dla $a > 1$ wykres zbliża się do osi $OX$ po lewej stronie (gdy $x \to -\infty$), a dla $0 < a < 1$ – po prawej stronie (gdy $x \to +\infty$).

| Własność | Przypadek $a > 1$ (np. $y = 2^x$) | Przypadek $0 < a < 1$ (np. $y = 0{,}5^x$) |
|---|---|---|
| Dziedzina $D_f$ | $\mathbb{R}$ | $\mathbb{R}$ |
| Zbiór wartości $Z_f$ | $(0, +\infty)$ | $(0, +\infty)$ |
| Punkt wspólny z osią $OY$ | $(0, 1)$ | $(0, 1)$ |
| Miejsca zerowe | brak | brak |
| Monotoniczność | ściśle **rosnąca** w $\mathbb{R}$ | ściśle **malejąca** w $\mathbb{R}$ |
| Asymptota pozioma | prosta $y = 0$ (przy $x \to -\infty$) | prosta $y = 0$ (przy $x \to +\infty$) |

```callout
kind: zapamietaj
title: Różnowartościowość – klucz do równań wykładniczych
text: 'Funkcję nazywamy **różnowartościową**, gdy żadna jej wartość nie powtarza się dla dwóch różnych argumentów (w przeciwieństwie np. do paraboli $y = x^2$, gdzie zarówno $-3$, jak i $3$ dają wynik $9$). Ponieważ $f(x) = a^x$ jest ściśle rosnąca (dla $a > 1$) albo ściśle malejąca (dla $0 < a < 1$), jej wykres nigdy nie zawraca. Wynika stąd kluczowa reguła dla podstawy $a > 0$, $a \neq 1$: zachodzi $a^{x_1} = a^{x_2} \iff x_1 = x_2$, czyli dwie równe potęgi o tej samej podstawie muszą mieć równe wykładniki.'
```

## Proste równania wykładnicze krok po kroku

**Równanie wykładnicze** to równanie, w którym niewiadoma $x$ występuje w wykładniku potęgi (np. $4^{x - 1} = \frac{1}{8}$). Dzięki własności różnowartościowości najprostsze równania wykładnicze rozwiązujemy w jeden sposób: zapisujemy obie strony jako potęgi **tej samej podstawy**, a następnie porównujemy same wykładniki.

```derivation
title: 'Przykład – Równanie wykładnicze przez wspólną podstawę'
task: '4^{x - 1} = \frac{1}{8}'
idea: 'Funkcja wykładnicza jest różnowartościowa: różne wykładniki dają różne potęgi. Gdy obie strony zapiszemy jako potęgi tej samej podstawy, wykładniki muszą być równe. Liczby $4$ i $8$ są potęgami dwójki: $4 = 2^2$ oraz $8 = 2^3$.'
steps:
  - eq: '4^{x - 1} = \frac{1}{8}'
    op: 'Zastępujemy $4$ przez $2^2$, a $\frac{1}{8}$ przez $2^{-3}$'
    why: '$\frac{1}{8} = \frac{1}{2^3} = 2^{-3}$ – minus w wykładniku oznacza odwrotność potęgi.'
  - eq: '(2^2)^{x - 1} = 2^{-3}'
    op: 'Stosujemy prawo potęgi potęgi $(a^m)^n = a^{m \cdot n}$'
    why: '$(2^2)^{x - 1}$ to $2^2$ powtórzone $x - 1$ razy, czyli $2 \cdot (x - 1)$ dwójek. Dwójka mnoży cały nawias – oba składniki: $2(x - 1) = 2x - 2$.'
  - eq: '2^{2x - 2} = 2^{-3}'
    op: 'Porównujemy wykładniki'
    why: 'Funkcja $f(x) = 2^x$ jest różnowartościowa, więc dwie równe potęgi dwójki muszą mieć równe wykładniki.'
  - eq: '2x - 2 = -3'
    op: 'Dodajemy $2$ do obu stron równania'
  - eq: '2x = -1'
    op: 'Dzielimy obie strony przez $2$'
final: 'x = -\frac{1}{2}'
result: 'Sprawdzenie: dla $x = -\frac{1}{2}$ wykładnik wynosi $-\frac{3}{2}$, a skoro $\sqrt{4} = 2$, dostajemy $\frac{1}{2^3} = \frac{1}{8}$, czyli prawą stronę. Wspólna podstawa zamienia równanie wykładnicze w zwykłe równanie liniowe!'
```

```callout
kind: uwaga
title: 'Najczęstsza pułapka: równanie bez rozwiązań'
text: 'Jeśli natrafisz na równanie typu $3^x = -9$ albo $5^{x + 2} = 0$, nie szukaj na siłę wspólnej podstawy. Zbiór wartości funkcji wykładniczej to $(0, +\infty)$, więc jej wartość nigdy nie jest ujemna ani równa zeru. Takie równanie jest **sprzeczne**, czyli nie spełnia go żadna liczba rzeczywista ($x \in \emptyset$).'
```

## Wzrost i zanik wykładniczy w przyrodzie

Funkcja wykładnicza pojawia się wszędzie tam, gdzie zmiana w każdej jednostce czasu stanowi stały ułamek aktualnej wielkości:

1. **Rozpad promieniotwórczy i datowanie węglowe $^{14}\text{C}$.** **Rozpad promieniotwórczy** to samorzutny rozpad niestabilnych jąder atomowych na inne jądra. Jego tempo opisuje **czas połowicznego rozpadu** ($T_{1/2}$), czyli czas, po którym z próbki pozostaje dokładnie połowa początkowej masy substancji. Uwaga: w kolejnym takim samym czasie substancja nie znika do zera, lecz ponownie zmniejsza się o połowę (do jednej czwartej). Dla izotopu węgla $^{14}\text{C}$ wynosi on $T_{1/2} \approx 5730\text{ lat}$, co pozwala archeologom wyznaczać wiek znalezisk ze wzoru:

$$
m(t) = m_0 \cdot \left(\frac{1}{2}\right)^{\frac{t}{T_{1/2}}}
$$

```derivation
title: 'Przykład – Rozpad próbki izotopu węgla ¹⁴C'
intro: 'Dane: masa początkowa $m_0 = 80\text{ mg}$, czas $t = 17\,190\text{ lat}$, czas połowicznego rozpadu $T_{1/2} = 5730\text{ lat}$. Szukane: masa izotopu, która zostanie.'
task: 'm(t) = m_0 \cdot \left(\frac{1}{2}\right)^{\frac{t}{T_{1/2}}}'
idea: 'Po każdym okresie połowicznego rozpadu zostaje połowa tego, co było – masa mnoży się przez $\frac{1}{2}$. Liczymy, ile takich okresów mieści się w czasie $t$, i tyle razy mnożymy przez $\frac{1}{2}$.'
steps:
  - eq: '\frac{t}{T_{1/2}} = \frac{17\,190\text{ lat}}{5730\text{ lat}} = 3'
    op: 'Podstawiamy $m_0 = 80\text{ mg}$ i wykładnik $3$ do wzoru na masę $m(t)$'
    why: 'W ciągu $17\,190\text{ lat}$ upłyną dokładnie $3$ okresy połowicznego rozpadu, więc masa zmniejszy się o połowę trzy razy. Lata się skracają – wykładnik to sama liczba okresów.'
  - eq: 'm = 80\text{ mg} \cdot \left(\frac{1}{2}\right)^3'
    op: 'Liczymy $\left(\frac{1}{2}\right)^3 = \frac{1}{8}$'
    why: 'Do potęgi podnosimy licznik i mianownik: $\frac{1^3}{2^3} = \frac{1}{8}$. Trzy połowienia to razem jedna ósma.'
  - eq: 'm = 80\text{ mg} \cdot \frac{1}{8}'
    op: 'Bierzemy ósmą część: $80 : 8$'
final: 'm = 10\text{ mg}'
result: 'Po $17\,190\text{ latach}$ w próbce pozostanie dokładnie **$10\text{ mg}$** izotopu $^{14}\text{C}$. Okres po okresie: $80 \to 40 \to 20 \to 10\text{ mg}$.'
```

2. **Stygnięcie gorącej kawy (prawo stygnięcia Newtona).** Różnica temperatur między napojem a powietrzem w pokoju maleje wykładniczo. Jeśli nadwyżka temperatury spada co $10\text{ minut}$ o $20\%$, to w każdym takim okresie mnoży się przez $0{,}8$. Kawa stygnie najszybciej na samym początku, a im bliżej jest temperatury otoczenia, tym wolniej traci kolejne ułamki stopnia – różnica temperatur zbliża się do zera jak wykres do asymptoty poziomej.

```callout
kind: ciekawostka
title: Dlaczego na wykresie rozpadu nigdy nie dochodzimy do zera?
text: 'Model wykładniczy $m(t) = m_0 \cdot \left(\frac{1}{2}\right)^{t / T_{1/2}}$ zakłada, że masę można dzielić na połowy w nieskończoność. W prawdziwej fizyce po wystarczająco długim czasie w próbce zostaje już tylko kilkanaście pojedynczych jąder atomowych, a w końcu rozpada się ostatnie z nich. Każdy model matematyczny ma swoje granice stosowalności – i świadomość tych granic jest znakiem dobrego badacza!'
```

## Zadania z rozwiązaniem

Spróbuj rozwiązać każde z poniższych zadań samodzielnie na kartce, zanim odsłonisz podpowiedź i odpowiedź.

```reveal
title: 'Zadanie 1: Wyznaczanie wzoru z jednego punktu'
prompt: 'Wykres funkcji wykładniczej $f(x) = a^x$ przechodzi przez punkt $P = \left(3, \frac{1}{27}\right)$. Wyznacz podstawę $a$, określ monotoniczność funkcji $f$ oraz oblicz $f(-2)$.'
hint: 'Współrzędne punktu $P = (x, y)$ spełniają równanie $y = a^x$. Podstaw $x = 3$ oraz $y = \frac{1}{27}$.'
idea: 'Punkt leży na wykresie, gdy jego współrzędne spełniają wzór $y = a^x$. Podstawa decyduje o monotoniczności: dla $a > 1$ funkcja rośnie, dla $0 < a < 1$ maleje.'
parts:
  - label: 'Podstawa $a$'
    steps:
      - text: 'Podstawiamy $x = 3$ i $y = \frac{1}{27}$ do wzoru $y = a^x$ (dla $a > 0$, $a \neq 1$):'
        eq: 'a^3 = \frac{1}{27}'
        op: 'Zapisujemy prawą stronę jako trzecią potęgę ułamka'
        why: '$27 = 3 \cdot 3 \cdot 3 = 3^3$, a do potęgi podnosimy licznik i mianownik: $\left(\frac{1}{3}\right)^3 = \frac{1}{27}$.'
      - eq: 'a^3 = \left(\frac{1}{3}\right)^3'
        op: 'Porównujemy podstawy'
        why: 'Wykładnik $3$ jest nieparzysty, więc tylko jedna liczba ma sześcian równy $\frac{1}{27}$ – ta, której sześcian stoi po prawej.'
    final: 'a = \frac{1}{3}'
  - label: 'Monotoniczność'
    steps:
      - eq: '0 < \frac{1}{3} < 1'
        op: 'Podstawa mniejsza od $1$ – funkcja maleje'
        why: 'Krok w prawo o $1$ mnoży wartość funkcji przez podstawę $\frac{1}{3}$, czyli bierze jej trzecią część – każda następna wartość jest mniejsza.'
    final: 'f(x) = \left(\frac{1}{3}\right)^x \ \text{jest malejąca w } \mathbb{R}'
  - label: 'Wartość $f(-2)$'
    steps:
      - eq: 'f(-2) = \left(\frac{1}{3}\right)^{-2}'
        op: 'Stosujemy definicję potęgi o wykładniku ujemnym $\left(\frac{1}{b}\right)^{-k} = b^k$'
        why: 'Minus w wykładniku oznacza odwrotność: $\left(\frac{1}{3}\right)^{-2} = \frac{1}{\left(\frac{1}{3}\right)^2} = \frac{1}{\frac{1}{9}}$, a dzielenie przez $\frac{1}{9}$ to mnożenie przez $9$.'
    final: 'f(-2) = 3^2 = 9'
```

```reveal
title: 'Zadanie 2: Równanie z pierwiastkiem w podstawie'
prompt: 'Rozwiąż równanie wykładnicze $9^x = 27 \cdot \sqrt{3}$.'
hint: 'Zapisz liczby $9$, $27$ oraz $\sqrt{3}$ jako potęgi liczby $3$, a następnie dodaj wykładniki po prawej stronie.'
idea: 'Wszystkie liczby zapisujemy jako potęgi trójki – wtedy obie strony mają tę samą podstawę, a z różnowartościowości funkcji wykładniczej wykładniki muszą być równe. Pierwiastek kwadratowy to potęga o wykładniku $\frac{1}{2}$.'
steps:
  - text: 'Potęgi trójki: $9 = 3^2$, $27 = 3^3$ oraz $\sqrt{3} = 3^{\frac{1}{2}}$.'
    eq: '9^x = 27 \cdot \sqrt{3}'
    op: 'Podstawiamy potęgi liczby $3$'
    why: '$\sqrt{3} = 3^{\frac{1}{2}}$, bo $3^{\frac{1}{2}} \cdot 3^{\frac{1}{2}} = 3^1 = 3$ – a pierwiastek z $3$ to właśnie liczba, która pomnożona przez siebie daje $3$.'
  - eq: '(3^2)^x = 3^3 \cdot 3^{\frac{1}{2}}'
    op: 'Po lewej mnożymy wykładniki'
    why: 'Prawo $(a^m)^n = a^{m \cdot n}$: potęga $3^2$ powtórzona $x$ razy to $2x$ czynników $3$.'
  - eq: '3^{2x} = 3^3 \cdot 3^{\frac{1}{2}}'
    op: 'Po prawej dodajemy wykładniki'
    why: 'Prawo $a^m \cdot a^n = a^{m + n}$: mnożąc potęgi tej samej podstawy, liczymy razem wszystkie czynniki.'
  - eq: '3^{2x} = 3^{3 + \frac{1}{2}}'
    op: 'Dodajemy: $3 + \frac{1}{2} = \frac{6}{2} + \frac{1}{2} = \frac{7}{2}$'
  - eq: '3^{2x} = 3^{\frac{7}{2}}'
    op: 'Porównujemy wykładniki'
    why: 'Funkcja $f(x) = 3^x$ jest różnowartościowa, więc równe potęgi mają równe wykładniki.'
  - eq: '2x = \frac{7}{2}'
    op: 'Dzielimy obie strony przez $2$'
    why: 'Połowa z $\frac{7}{2}$ to $\frac{7}{4}$ – dzieląc ułamek przez $2$, podwajamy jego mianownik.'
final: 'x = \frac{7}{4} = 1{,}75'
result: 'Sprawdzenie: $9^{\frac{7}{4}} = 3^{\frac{7}{2}} = 3^3 \cdot 3^{\frac{1}{2}} = 27\sqrt{3}$ – zgadza się.'
```

```reveal
title: 'Zadanie 3: Zanik leku w organizmie'
prompt: 'Pacjent przyjął dawkę $400\text{ mg}$ pewnego leku. Czas połowicznego wydalania tego leku z organizmu wynosi $6\text{ godzin}$. Ile miligramów substancji czynnej pozostanie w organizmie dokładnie po jednej dobie ($24\text{ godziny}$)?'
hint: 'Policz, ile pełnych okresów po $6\text{ godzin}$ mieści się w $24\text{ godzinach}$, a następnie użyj mnożnika $\frac{1}{2}$ w odpowiedniej potędze.'
idea: 'Co $6$ godzin w organizmie zostaje połowa leku – ilość mnoży się przez $\frac{1}{2}$. Liczymy, ile takich okresów mieści się w dobie, i tyle razy mnożymy przez $\frac{1}{2}$.'
steps:
  - text: 'Obliczamy, ile okresów po $T_{1/2} = 6\text{ h}$ mieści się w jednej dobie ($t = 24\text{ h}$):'
    eq: 'k = \frac{24\text{ h}}{6\text{ h}} = 4'
    op: 'Podstawiamy dawkę $m_0 = 400\text{ mg}$ i wykładnik $k = 4$ do wzoru na zanik wykładniczy'
    why: 'W każdym z $4$ okresów ilość leku maleje o połowę, czyli mnoży się przez $\frac{1}{2}$ – cztery okresy to cztery takie mnożenia.'
  - eq: 'm = 400\text{ mg} \cdot \left(\frac{1}{2}\right)^4'
    op: 'Liczymy $\left(\frac{1}{2}\right)^4 = \frac{1}{16}$'
    why: 'Do potęgi podnosimy licznik i mianownik: $1^4 = 1$, a $2^4 = 2 \cdot 2 \cdot 2 \cdot 2 = 16$.'
  - eq: 'm = 400\text{ mg} \cdot \frac{1}{16}'
    op: 'Dzielimy $400$ przez $16$'
    why: 'Ponieważ $16 = 4 \cdot 4$, dzielimy dwa razy przez $4$: $400 : 4 = 100$, a następnie $100 : 4 = 25$.'
final: 'm = 25\text{ mg}'
result: 'Po jednej dobie w organizmie pozostanie dokładnie **$25\text{ mg}$** substancji czynnej. Co $6$ godzin: $400 \to 200 \to 100 \to 50 \to 25\text{ mg}$.'
```

## Połącz wzór z własnością

```match
title: Rozpoznaj cechę funkcji wykładniczej
pairs:
  - { left: '$f(x) = 3^x$', right: 'funkcja rosnąca; każdy krok w prawo o $1$ mnoży wynik przez $3$' }
  - { left: '$f(x) = 0{,}5^x$', right: 'funkcja malejąca; odbicie wykresu $y = 2^x$ względem osi $OY$' }
  - { left: 'punkt $(0, 1)$', right: 'punkt wspólny wykresów wszystkich funkcji $f(x) = a^x$' }
  - { left: 'prosta $y = 0$', right: 'asymptota pozioma każdej funkcji wykładniczej $f(x) = a^x$' }
  - { left: 'równanie $2^x = -4$', right: 'równanie sprzeczne, bo $2^x > 0$ dla każdego $x \in \mathbb{R}$' }
```

## Sprawdź się

```quiz
title: Sprawdź się – funkcja wykładnicza
questions:
  - question: 'Dlaczego wykres funkcji $f(x) = 3^x$ nigdy nie przecina osi $OX$?'
    options:
      - text: 'Ponieważ dla każdego $x \in \mathbb{R}$ potęga liczby dodatniej jest ściśle dodatnia ($3^x > 0$).'
        correct: true
      - text: 'Ponieważ dziedzina tej funkcji to wyłącznie liczby dodatnie $x > 0$.'
        feedback: 'Dziedziną $f(x) = 3^x$ jest cały zbiór $\mathbb{R}$ – do wykładnika można wstawiać także zero i liczby ujemne. To wartości funkcji (a nie argumenty) są zawsze dodatnie.'
      - text: 'Ponieważ funkcja wykładnicza jest stała dla ujemnych argumentów.'
        feedback: 'Dla ujemnych $x$ wartości $3^x$ cały czas maleją w stronę zera (np. $3^{-1} = \frac{1}{3}$, $3^{-2} = \frac{1}{9}$), nigdy nie zatrzymując się na stałej liczbie.'
    explanation: 'Zbiór wartości funkcji $f(x) = a^x$ to przedział $(0, +\infty)$. Wykres zbliża się do prostej $y = 0$ (asymptoty poziomej), ale nigdy nie osiąga wartości $0$.'
  - question: 'Która z poniższych funkcji wykładniczych jest **malejąca** w zbiorze $\mathbb{R}$?'
    options:
      - text: '$g(x) = (\sqrt{2} - 1)^x$'
        correct: true
      - text: '$f(x) = \left(\frac{3}{2}\right)^x$'
        feedback: 'Ułamek $\frac{3}{2} = 1{,}5$ jest większy od $1$, więc ta funkcja jest rosnąca.'
      - text: '$h(x) = \pi^x$'
        feedback: 'Liczba $\pi \approx 3{,}14$ jest większa od $1$, zatem funkcja $h$ jest rosnąca.'
      - text: '$k(x) = 2^{x + 1}$'
        feedback: 'Ponieważ $2^{x + 1} = 2 \cdot 2^x$, wartości rosną wraz ze wzrostem $x$ (podstawa potęgi wynosi $2 > 1$, a dodanie $1$ w wykładniku jedynie przesuwa wykres o $1$ w lewo).'
    explanation: 'Ponieważ $\sqrt{2} \approx 1{,}41$, podstawa $\sqrt{2} - 1 \approx 0{,}41$ spełnia warunek $0 < a < 1$. Taka funkcja wykładnicza jest ściśle malejąca.'
  - question: 'Jakie jest rozwiązanie równania $8^x = \frac{1}{4}$?'
    options:
      - text: '$x = -\frac{2}{3}$'
        correct: true
      - text: '$x = -\frac{3}{2}$'
        feedback: 'Przy podstawie $2$ mamy $8^x = 2^{3x}$ oraz $\frac{1}{4} = 2^{-2}$. Z równości $3x = -2$ dostajemy $x = -\frac{2}{3}$, nie $-\frac{3}{2}$.'
      - text: '$x = \frac{2}{3}$'
        feedback: 'Dla dodatniego wykładnika $\frac{2}{3}$ dostajemy $8^{\frac{2}{3}} = 4$, a po prawej stronie mamy odwrotność $\frac{1}{4}$, więc wykładnik musi być ujemny.'
      - text: 'równanie nie ma rozwiązań'
        feedback: 'Prawa strona $\frac{1}{4}$ jest dodatnia, więc równanie ma dokładnie jedno rozwiązanie.'
    explanation: |
      Sprowadzamy obie strony równania do wspólnej podstawy $2$ (ponieważ $8 = 2^3$ oraz $\frac{1}{4} = 2^{-2}$):

      $$
      (2^3)^x = 2^{-2}
      $$

      $$
      2^{3x} = 2^{-2}
      $$

      Z różnowartościowości funkcji wykładniczej porównujemy wykładniki:

      $$
      3x = -2
      $$

      $$
      x = -\frac{2}{3}
      $$
  - question: 'Liczba bakterii w hodowli podwaja się co $30\text{ minut}$. Na początku w próbce jest $500$ bakterii. Ile bakterii będzie po $2{,}5\text{ godziny}$?'
    options:
      - text: '$16\,000$'
        correct: true
      - text: '$8000$'
        feedback: 'To wynik po $4$ podwojeniach ($2\text{ godziny}$). W $2{,}5\text{ godziny}$ mieści się $150\text{ minut}$, czyli $5$ okresów po $30\text{ minut}$.'
      - text: '$2500$'
        feedback: 'Bakterie podwajają się wykładniczo ($500 \cdot 2^5$), a nie rosną liniowo ($500 \cdot 5$).'
      - text: '$32\,000$'
        feedback: 'Wynik $32\,000 = 500 \cdot 2^6$ odpowiada $6$ okresom, czyli $3\text{ godzinom}$.'
    explanation: |
      Czas $2{,}5\text{ h}$ to $150\text{ minut}$, czyli dokładnie $5$ okresów podwajania po $30\text{ minut}$:

      $$
      N = 500 \cdot 2^5
      $$

      $$
      N = 500 \cdot 32 = 16\,000
      $$
```

## Podsumowanie

- **Funkcja wykładnicza** $f(x) = a^x$ (dla $a > 0$, $a \neq 1$) różni się od potęgowej tym, że zmienna znajduje się w wykładniku: każdy krok w prawo o $1$ **mnoży** wartość funkcji przez $a$.
- Dla $a > 1$ funkcja jest **rosnąca** (wzrost lawinowy), a dla $0 < a < 1$ jest **malejąca** (zanik wykładniczy, np. rozpad promieniotwórczy).
- Każdy wykres $f(x) = a^x$ przechodzi przez punkt $(0, 1)$, przyjmuje wyłącznie wartości dodatnie ($Z_f = (0, +\infty)$) i ma asymptotę poziomą $y = 0$.
- Wykresy $y = a^x$ oraz $y = \left(\frac{1}{a}\right)^x = a^{-x}$ są symetryczne względem osi $OY$.
- Dzięki różnowartościowości funkcji wykładniczej proste równania rozwiązujemy przez sprowadzenie obu stron do wspólnej podstawy i porównanie wykładników: $a^{x_1} = a^{x_2} \iff x_1 = x_2$.
