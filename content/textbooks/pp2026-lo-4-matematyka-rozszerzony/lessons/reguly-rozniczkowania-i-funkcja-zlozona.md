---
title: 'Reguły liczenia pochodnych: funkcja potęgowa, suma, iloczyn, iloraz i funkcja złożona'
requirements: ["V.2", "XIII.4"]
minutes: 45
status: szkic
goals:
  - obliczysz pochodną funkcji potęgowej o dowolnym wykładniku rzeczywistym (w tym ujemnym, ułamkowym i niewymiernym),
  - zastosujesz twierdzenia o pochodnej sumy, różnicy, iloczynu przez stałą, iloczynu oraz ilorazu dwóch funkcji,
  - rozpoznasz budowę funkcji złożonej (funkcję zewnętrzną i wewnętrzną) oraz obliczysz jej pochodną za pomocą reguły łańcuchowej,
  - dobierzesz najprostszą strategię różniczkowania, przekształcając pierwiastki i ułamki na potęgi o wykładniku rzeczywistym.
keywords: [pochodna funkcji potęgowej, wykładnik rzeczywisty, pochodna sumy, pochodna iloczynu, pochodna ilorazu, funkcja złożona, reguła łańcuchowa, reguły różniczkowania]
---

## Dlaczego nie chcemy liczyć każdej pochodnej z definicji?

Pochodne złożonych wyrażeń pojawiają się w fizyce (prędkość i przyspieszenie), inżynierii i ekonomii (optymalizacja kosztów i wymiarów), uczeniu sieci neuronowych oraz na maturze rozszerzonej. W poprzedniej lekcji wyznaczyliśmy z definicji pochodną funkcji $f(x) = \frac{1}{x}$ oraz pochodną $g(x) = \sqrt{x}$ w punkcie $x_0 = 9$. Już tak proste funkcje wymagały kilku linijek rachunków z granicami.

Wyobraź sobie teraz funkcję z zadania optymalizacyjnego albo fizycznego:

$$
h(x) = \frac{\sqrt{3x^2 + 1}}{(2x - 5)^4}
$$

Liczenie pochodnej funkcji $h$ wprost z definicji oznacza tworzenie **ilorazu różnicowego**, czyli ułamka $\frac{h(x + \Delta x) - h(x)}{\Delta x}$ mierzącego średnie tempo zmian na odcinku $\Delta x$, i przejście z $\Delta x$ do zera. Dla powyższego wzoru zamieniłoby się to w wielostronicowy rachunek!

Dlatego matematycy udowodnili z definicji zestaw uniwersalnych **reguł różniczkowania**. Wystarczy znać **jeden wzór bazowy** – pochodną funkcji potęgowej $x^\alpha$ – oraz **pięć reguł łączenia funkcji** (suma i różnica, mnożenie przez stałą, iloczyn, iloraz oraz złożenie funkcji). Dzięki nim w kilka sekund obliczysz pochodną niemal każdego wyrażenia algebraicznego.

```recap
title: Zanim zaczniesz – przypomnij sobie zapis pierwiastków i ułamków jako potęg
prompt: Otwórz wybraną kartę, aby odświeżyć działania na potęgach – to one zamieniają trudne wzory na jeden prosty schemat.
tabs:
  - label: Potęgi o wykładnikach wymiernych i pierwiastki
    text: 'Dla $x > 0$, naturalnego stopnia pierwiastka $n \ge 2$ oraz całkowitego wykładnika $m$ każdy pierwiastek można zapisać jako potęgę o wykładniku wymiernym: $\sqrt{x} = x^{\frac{1}{2}}$ oraz $\sqrt[n]{x^m} = x^{\frac{m}{n}}$ (na przykład $\sqrt[4]{x^3} = x^{\frac{3}{4}}$).'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/potegi-i-pierwiastki
    linkLabel: Wróć do potęg i pierwiastków
  - label: Wykładniki ujemne i działania na potęgach
    text: 'Odwrotność potęgi zapisujemy z ujemnym wykładnikiem: $\frac{1}{x^n} = x^{-n}$ (dla $x \neq 0$). Pamiętaj też o mnożeniu potęg o tej samej podstawie: $x^a \cdot x^b = x^{a + b}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki
    linkLabel: Wróć do podstaw potęg i pierwiastków
  - label: Wyrażenia algebraiczne i porządkowanie
    text: 'W ilorazach i iloczynach przed podstawieniem do wzorów warto uważnie stawiać nawiasy – szczególnie przed znakiem minus, który zmienia znaki wszystkich wyrazów w nawiasie.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-1
    linkLabel: Wróć do wyrażeń algebraicznych
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Zapisanie $\sqrt[4]{x^3}$ jako $x^{\frac{3}{4}}$ oraz $\frac{6}{x^2}$ jako $6x^{-2}$ sprawia, że zamiast szukać osobnych wzorów na pierwiastki i ułamki, stosujesz jeden wspólny wzór na pochodną funkcji potęgowej!'
```

## Pochodna stałej, funkcji potęgowej o wykładniku rzeczywistym oraz sumy i różnicy

Zacznijmy od funkcji stałej $f(x) = c$. Jej wykres jest prostą poziomą (nachylenie w każdym punkcie wynosi $0$), a fizycznie opisuje ciało stojące w miejscu (prędkość wynosi $0$). Dlatego pochodna dowolnej stałej jest równa zeru: $(c)' = 0$.

Przyjrzyjmy się teraz wynikom dla kolejnych potęg zmiennej $x$. Wzór dla $x^{-1} = \frac{1}{x}$ wyprowadziliśmy z definicji w poprzedniej lekcji, a dla $x^{\frac{1}{2}} = \sqrt{x}$ policzyliśmy tam tylko $f'(9) = \frac{1}{6} = \frac{1}{2\sqrt{9}}$; ten sam rachunek dla dowolnego $x > 0$ daje $\frac{1}{\sqrt{x} + \sqrt{x}} = \frac{1}{2\sqrt{x}}$:

| Funkcja $f(x)$ | Zapis potęgowy $x^\alpha$ | Pochodna $f'(x)$ | Zapis potęgowy pochodnej |
|---|---|---|---|
| $x$ | $x^1$ | $1$ | $1 \cdot x^0$ (dla $x \neq 0$) |
| $x^2$ | $x^2$ | $2x$ | $2 \cdot x^1$ |
| $x^3$ | $x^3$ | $3x^2$ | $3 \cdot x^2$ |
| $\frac{1}{x}$ | $x^{-1}$ | $-\frac{1}{x^2}$ | $(-1) \cdot x^{-2}$ |
| $\sqrt{x}$ | $x^{\frac{1}{2}}$ | $\frac{1}{2\sqrt{x}}$ | $\frac{1}{2} \cdot x^{-\frac{1}{2}}$ |

W każdym z pięciu wierszy działa **ten sam prosty mechanizm**: wykładnik $\alpha$ spada przed zmienną $x$ jako czynnik, a nowy wykładnik staje się o $1$ mniejszy ($\alpha - 1$). Twierdzenie analizy matematycznej mówi, że wzór $(x^\alpha)' = \alpha x^{\alpha - 1}$ obowiązuje dla **każdego wykładnika rzeczywistego** $\alpha \in \mathbb{R}$ – zarówno naturalnego, ujemnego i ułamkowego, jak i niewymiernego (na przykład dla $x^{\sqrt{2}}$ otrzymamy $\sqrt{2}\, x^{\sqrt{2} - 1}$ dla $x > 0$).

A co dzieje się, gdy dodajemy dwie funkcje lub mnożymy funkcję przez stałą? Wyobraź sobie dwóch rowerzystów jadących w przeciwnych kierunkach z prędkościami $v_1$ i $v_2$. Ich wzajemna odległość (suma dróg) rośnie dokładnie w tempie $v_1 + v_2$. Podobnie rozciągnięcie wykresu trzykrotnie w pionie zwiększa nachylenie każdej stycznej dokładnie trzy razy.

```callout
kind: definicja
title: Pochodna funkcji stałej, potęgowej oraz sumy, różnicy i iloczynu przez stałą
text: |
  Dla dowolnych stałych $c \in \mathbb{R}$ i $\alpha \in \mathbb{R}$ oraz **funkcji różniczkowalnych** $f$ i $g$ (czyli takich, które mają skończoną pochodną w danym punkcie) zachodzą wzory:
  - pochodna stałej: $(c)' = 0$,
  - pochodna funkcji potęgowej o wykładniku rzeczywistym: $(x^\alpha)' = \alpha \cdot x^{\alpha - 1}$ (dla wykładników naturalnych $\alpha \ge 1$ wzór obowiązuje dla każdego $x \in \mathbb{R}$, dla wykładników ujemnych całkowitych dla $x \neq 0$, a dla wykładników niecałkowitych rozważamy $x > 0$),
  - pochodna iloczynu przez stałą: $(c \cdot f(x))' = c \cdot f'(x)$,
  - pochodna sumy i różnicy: $(f(x) + g(x))' = f'(x) + g'(x)$ oraz $(f(x) - g(x))' = f'(x) - g'(x)$.

  Warto zapamiętać dwa szczególnie przydatne przypadki wzoru potęgowego: $\left(\frac{1}{x}\right)' = -\frac{1}{x^2}$ (dla $x \neq 0$) oraz $(\sqrt{x})' = \frac{1}{2\sqrt{x}}$ (dla $x > 0$).
```

Zobaczmy, jak błyskawicznie te reguły radzą sobie z funkcją zawierającą jednocześnie wielomian, ułamek, pierwiastek i potęgę o wykładniku niewymiernym.

```derivation
title: 'Przykład 1: Pochodna sumy potęg o różnych wykładnikach'
task: '\left(4x^3 - \frac{6}{x^2} + 8\sqrt[4]{x^3} + x^{\sqrt{2}} - 9\right)'''
idea: 'Wzór $(x^\alpha)'' = \alpha x^{\alpha - 1}$ działa dla każdego wykładnika rzeczywistego – wystarczy najpierw zapisać ułamek i pierwiastek jako potęgi $x$. Pochodna sumy to suma pochodnych (tempa zmian się dodają), a stały czynnik zostaje przed pochodną. Rozważamy $x > 0$, żeby wszystkie potęgi miały sens.'
steps:
  - eq: 'f(x) = 4x^3 - \frac{6}{x^2} + 8\sqrt[4]{x^3} + x^{\sqrt{2}} - 9'
    op: 'Zamieniamy ułamek i pierwiastek na potęgi $x$'
    why: 'Dzielenie przez $x^2$ to mnożenie przez $x^{-2}$ – ujemny wykładnik oznacza odwrotność. Pierwiastek czwartego stopnia z $x^3$ to potęga o wykładniku ułamkowym: $\sqrt[n]{x^m} = x^{\frac{m}{n}}$.'
  - eq: 'f(x) = 4x^3 - 6x^{-2} + 8x^{\frac{3}{4}} + x^{\sqrt{2}} - 9'
    op: 'Różniczkujemy wyraz po wyrazie: $(x^\alpha)'' = \alpha x^{\alpha - 1}$, $(c)'' = 0$'
    why: 'Pochodna sumy i różnicy to suma i różnica pochodnych, a stały czynnik (np. $4$ w $4x^3$) zostaje przed pochodną – wykres rozciągnięty $4$ razy w pionie ma $4$ razy bardziej strome styczne. Stała $-9$ się nie zmienia, więc jej pochodna to $0$.'
  - eq: 'f''(x) = 4 \cdot 3x^{3 - 1} - 6 \cdot (-2)x^{-2 - 1} + 8 \cdot \frac{3}{4}x^{\frac{3}{4} - 1} + \sqrt{2} \cdot x^{\sqrt{2} - 1} - 0'
    op: 'Mnożymy współczynniki i odejmujemy jedynki w wykładnikach'
    why: 'Uwaga na dwa miejsca: $-6 \cdot (-2) = +12$ oraz $-2 - 1 = -3$, a nie $-1$ – od wykładnika ujemnego odejmujemy, więc oddalamy się od zera. Dalej $8 \cdot \frac{3}{4} = 6$ i $\frac{3}{4} - 1 = -\frac{1}{4}$.'
  - eq: 'f''(x) = 12x^2 + 12x^{-3} + 6x^{-\frac{1}{4}} + \sqrt{2}\, x^{\sqrt{2} - 1}'
    op: 'Zapisujemy ujemne potęgi z powrotem jako ułamki i pierwiastki'
    why: '$x^{-3} = \frac{1}{x^3}$ oraz $x^{-\frac{1}{4}} = \frac{1}{\sqrt[4]{x}}$. Postać bez ujemnych wykładników łatwiej podstawiać i łatwiej z niej odczytać znak pochodnej. Wykładnik $\sqrt{2} - 1 \approx 0{,}414$ jest dodatni, więc ostatni wyraz zostawiamy bez zmian.'
final: 'f''(x) = 12x^2 + \frac{12}{x^3} + \frac{6}{\sqrt[4]{x}} + \sqrt{2}\, x^{\sqrt{2} - 1}'
```

## Pochodna iloczynu i pochodna ilorazu

Skoro pochodna sumy jest sumą pochodnych, pojawia się ogromna pokusa: „czy pochodna iloczynu $(f \cdot g)'$ jest po prostu równa $f' \cdot g'$?”. **Sprawdźmy tę hipotezę natychmiast na konkretnym przykładzie!**

Weźmy $f(x) = x^2$ oraz $g(x) = x^3$. Mnożąc potęgi o tej samej podstawie, otrzymujemy iloczyn $f(x) \cdot g(x) = x^5$. Ze wzoru na funkcję potęgową wiemy na sto procent, że prawdziwa pochodna iloczynu wynosi:

$$
(x^5)' = 5x^4
$$

Tymczasem iloczyn osobnych pochodnych dałby wynik:

$$
f'(x) \cdot g'(x) = (2x) \cdot (3x^2) = 6x^3
$$

Liczba $6x^3$ nie jest równa $5x^4$ – prosta hipoteza upadła! Skąd więc bierze się prawdziwy wzór na pochodną iloczynu? Wyobraź sobie prostokąt, którego szerokość $f(x)$ i wysokość $g(x)$ rosną wraz ze zmianą $x$. Jego pole wynosi $P(x) = f(x) \cdot g(x)$.

Gdy argument $x$ zwiększy się o $h$, szerokość rośnie o $\Delta f$, a wysokość o $\Delta g$. Pole powiększa się o **dwa paski** ($\Delta f \cdot g(x)$ oraz $f(x) \cdot \Delta g$) i mały **narożnik** ($\Delta f \cdot \Delta g$). Dzieląc ten przyrost pola przez $h$ (tworząc **iloraz różnicowy**) i przechodząc z $h$ do zera, widzimy, że narożnik $\frac{\Delta f}{h} \cdot \Delta g$ dąży do $f'(x) \cdot 0 = 0$ i znika. Z dwóch pasków zostaje dokładny wzór: $(f \cdot g)' = f' \cdot g + f \cdot g'$.

Zobacz w poniższej scenie, jak przy zmniejszaniu $h$ narożnik kurczy się szybciej niż oba paski.

```scene
model: matematyka/reguly-pochodnych-prostokat-i-lancuch
title: Iloczyn jako pole prostokąta – dwa paski i narożnik
caption: 'Szerokość prostokąta to f(x) = x², wysokość g(x) = x³, x = 1. Suwak h zwiększa x do 1 + h. Patrz, z jakich kawałków składa się przyrost pola.'
height: 460
params: { tryb: iloczyn, x: 1 }
controls:
  - { id: h, label: 'h – przyrost argumentu x', type: slider, min: 0, max: 0.5, step: 0.01, value: 0.5 }
  - { id: granica, label: 'Pokaż, co zostaje, gdy h → 0', type: toggle, value: false }
steps:
  - title: Pole to iloczyn
    text: 'Prostokąt ma szerokość $f(x) = x^2$ i wysokość $g(x) = x^3$. Dla $x = 1$ oba boki mają długość $1$, pole też wynosi $1$.'
    state: { h: 0, granica: false }
  - title: Oba boki rosną
    text: 'Zwiększamy $x$ o $h = 0{,}5$. Szerokość rośnie o $\Delta f$, wysokość o $\Delta g$. Pole przyrasta o trzy kawałki: pionowy pasek, poziomy pasek i narożnik.'
    state: { h: 0.5, granica: false }
  - title: Narożnik maleje najszybciej
    text: 'Dla $h = 0{,}1$ paski mają pola $0{,}21$ i $0{,}331$, a narożnik tylko $0{,}0695$. W paskach kurczy się jeden bok, w narożniku – oba naraz.'
    focus: naroznik
    state: { h: 0.1, granica: false }
  - title: Dzielimy przez h
    text: 'Iloraz różnicowy to przyrost pola podzielony przez $h$. Dla $h = 0{,}01$ paski dają $2{,}01$ i $3{,}0301$, a narożnik już tylko $0{,}0609$.'
    state: { h: 0.01, granica: false }
  - title: Co zostaje w granicy
    text: 'Gdy $h \to 0$, pionowy pasek podzielony przez $h$ zmierza do $f''(x) \cdot g(x) = 2$, poziomy do $f(x) \cdot g''(x) = 3$, a narożnik do $0$. Razem $5$ – tyle samo, ile $(x^5)'' = 5x^4$ dla $x = 1$.'
    state: { h: 0.01, granica: true }
parts:
  - id: prostokat
    name: 'Prostokąt $f(x) \times g(x)$'
    text: 'Jego pole to wartość iloczynu $f(x) \cdot g(x)$ przed zmianą argumentu.'
  - id: pasek-pionowy
    name: 'Pionowy pasek $\Delta f \cdot g$'
    text: 'Przybywa, bo urosła szerokość. Po podzieleniu przez $h$ zmierza do $f''(x) \cdot g(x)$.'
  - id: pasek-poziomy
    name: 'Poziomy pasek $f \cdot \Delta g$'
    text: 'Przybywa, bo urosła wysokość. Po podzieleniu przez $h$ zmierza do $f(x) \cdot g''(x)$.'
  - id: naroznik
    name: 'Narożnik $\Delta f \cdot \Delta g$'
    text: 'Oba jego boki maleją razem z $h$, więc nawet po podzieleniu przez $h$ zmierza do zera.'
  - id: rachunek
    name: Rachunek
    text: 'Pola trzech kawałków i te same pola podzielone przez $h$.'
```

Sprawdźmy ten wzór na naszym przykładzie testowym $f(x) = x^2$ oraz $g(x) = x^3$:

$$
(2x) \cdot x^3 + x^2 \cdot (3x^2) = 2x^4 + 3x^4 = 5x^4
$$

Wynik $5x^4$ zgadza się co do joty! Analogicznie (zapisując iloraz różnicowy dla ułamka $\frac{f}{g}$ i przechodząc do granicy) otrzymujemy wzór na **pochodną ilorazu**.

```callout
kind: definicja
title: Twierdzenia o pochodnej iloczynu i pochodnej ilorazu
text: |
  Jeżeli funkcje $f$ i $g$ są różniczkowalne w punkcie $x$, to:
  - **pochodna iloczynu:**

  $$
  (f(x) \cdot g(x))' = f'(x) \cdot g(x) + f(x) \cdot g'(x)
  $$

  - **pochodna ilorazu** (przy założeniu $g(x) \neq 0$):

  $$
  \left(\frac{f(x)}{g(x)}\right)' = \frac{f'(x) \cdot g(x) - f(x) \cdot g'(x)}{(g(x))^2}
  $$
```

```callout
kind: uwaga
title: Najczęstsze pułapki w pochodnej ilorazu
text: |
  W liczniku pochodnej ilorazu stoi znak **minus**, więc kolejność składników jest święta: **najpierw różniczkujemy licznik** ($f' \cdot g$), a dopiero po minusie odejmujemy $f \cdot g'$! W mianowniku stawiamy kwadrat **oryginalnego** mianownika $g(x)$ – nigdy nie bierz pochodnej w mianowniku!

  Szybki test pamięciowy: sprawdź wzór na funkcji $y = \frac{1}{x}$ ($f(x) = 1$, $g(x) = x$). Dostajemy $\frac{0 \cdot x - 1 \cdot 1}{x^2} = -\frac{1}{x^2}$. Zamiana kolejności w liczniku dałaby błędne $+\frac{1}{x^2}$.
```

```recap
title: Przypomnienie – dziedzina ilorazu i pojęcie funkcji
prompt: Odśwież warunki dziedziny funkcji wymiernych oraz zapis wartości funkcji dla innego wyrażenia (potrzebny w funkcji złożonej).
tabs:
  - label: Dziedzina funkcji wymiernej
    text: 'Iloraz $\frac{f(x)}{g(x)}$ oraz jego pochodna istnieją wyłącznie dla tych argumentów $x$, dla których mianownik jest niezerowy ($g(x) \neq 0$).'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-wymierne-i-dziedzina
    linkLabel: Wróć do dziedziny wyrażeń wymiernych
  - label: Funkcja jako przepis przekształcający argument
    text: 'Zapis $f(u)$ oznacza przepis działający na dowolną liczbę $u$. Jeśli w miejsce $u$ wstawimy cały wzór innej funkcji $g(x)$, powstaje funkcja złożona $f(g(x))$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/funkcja-i-jej-wykres
    linkLabel: Wróć do pojęcia funkcji
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Zawsze zaczynaj obliczanie pochodnej ilorazu od sprawdzenia warunku $g(x) \neq 0$, a w następnym rozdziale wykorzystasz zapis $f(g(x))$ do rozpoznawania funkcji zewnętrznej i wewnętrznej.'
```

Przećwiczmy obie reguły w przejrzystych wyprowadzeniach.

```derivation
title: 'Przykład 2: Pochodna iloczynu'
task: '\big((x^2 + 3x)\sqrt{x}\big)'''
idea: 'Pochodna iloczynu: $(u \cdot v)'' = u'' \cdot v + u \cdot v''$. Tak rośnie pole prostokąta o rosnących bokach – przybywa dwóch pasków: jeden bok rośnie przy drugim stałym i na odwrót. Rozważamy $x > 0$.'
steps:
  - text: 'Oznaczamy czynniki: $u(x) = x^2 + 3x$ oraz $v(x) = \sqrt{x} = x^{\frac{1}{2}}$. Ich pochodne liczymy osobno:'
    eq: 'u''(x) = 2x + 3, \qquad v''(x) = \frac{1}{2\sqrt{x}}'
    op: 'Podstawiamy do wzoru na pochodną iloczynu'
    why: 'Osobne wypisanie obu pochodnych chroni przed zgubieniem jednego z dwóch „pasków”, czyli składników sumy.'
  - eq: 'f''(x) = (2x + 3)\sqrt{x} + (x^2 + 3x) \cdot \frac{1}{2\sqrt{x}}'
    op: 'Sprowadzamy oba składniki do wspólnego mianownika $2\sqrt{x}$'
    why: 'Pierwszy składnik mnożymy przez $\frac{2\sqrt{x}}{2\sqrt{x}} = 1$, co nie zmienia jego wartości. W liczniku $\sqrt{x} \cdot 2\sqrt{x} = 2x$, bo pierwiastek razy pierwiastek daje liczbę spod pierwiastka.'
  - eq: 'f''(x) = \frac{2x(2x + 3) + (x^2 + 3x)}{2\sqrt{x}}'
    op: 'Wymnażamy nawias $2x(2x + 3)$'
    why: 'Rozdzielność mnożenia: $2x$ mnożymy przez każdy składnik nawiasu – $2x \cdot 2x = 4x^2$ oraz $2x \cdot 3 = 6x$.'
  - eq: 'f''(x) = \frac{4x^2 + 6x + x^2 + 3x}{2\sqrt{x}}'
    op: 'Redukujemy wyrazy podobne: $4x^2 + x^2 = 5x^2$ oraz $6x + 3x = 9x$'
final: 'f''(x) = \frac{5x^2 + 9x}{2\sqrt{x}}'
result: 'Szybka weryfikacja inną metodą: wymnażając na starcie $(x^2 + 3x)x^{\frac{1}{2}} = x^{\frac{5}{2}} + 3x^{\frac{3}{2}}$, dostajemy pochodną $\frac{5}{2}x^{\frac{3}{2}} + \frac{9}{2}x^{\frac{1}{2}} = \frac{5x^2 + 9x}{2\sqrt{x}}$ – identyczny wynik!'
```

```derivation
title: 'Przykład 3: Pochodna ilorazu'
task: '\left(\frac{2x - 5}{x^2 + 1}\right)'''
idea: 'Pochodna ilorazu: $\left(\frac{u}{v}\right)'' = \frac{u'' \cdot v - u \cdot v''}{v^2}$. W liczniku stoi minus, więc kolejność składników ma znaczenie. Mianownik $x^2 + 1 \ge 1$ nigdy się nie zeruje, więc wzór działa dla każdego $x \in \mathbb{R}$.'
steps:
  - text: 'Licznik $u(x) = 2x - 5$, mianownik $v(x) = x^2 + 1$:'
    eq: 'u''(x) = 2, \qquad v''(x) = 2x'
    op: 'Podstawiamy do wzoru na pochodną ilorazu'
    why: 'Najpierw pochodna licznika razy mianownik, potem minus i licznik razy pochodna mianownika. Zamiana kolejności zmieniłaby znak całego wyniku.'
  - eq: 'g''(x) = \frac{2(x^2 + 1) - (2x - 5) \cdot 2x}{(x^2 + 1)^2}'
    op: 'Wymnażamy, drugi iloczyn zostawiając w nawiasie'
    why: 'Minus stoi przed **całym** iloczynem $(2x - 5) \cdot 2x = 4x^2 - 10x$. Bez nawiasu zmienilibyśmy znak tylko przy $4x^2$ i pomylili znak przy $10x$.'
  - eq: 'g''(x) = \frac{2x^2 + 2 - (4x^2 - 10x)}{(x^2 + 1)^2}'
    op: 'Opuszczamy nawias ze zmianą znaków'
    why: 'Minus przed nawiasem to mnożenie przez $-1$: zmienia znak każdego składnika w środku, więc $-(4x^2 - 10x) = -4x^2 + 10x$.'
  - eq: 'g''(x) = \frac{2x^2 + 2 - 4x^2 + 10x}{(x^2 + 1)^2}'
    op: 'Redukujemy wyrazy podobne; mianownik zostawiamy w postaci kwadratu'
    why: 'Rozwijanie $(x^2 + 1)^2$ nic nie daje – w postaci kwadratu od razu widać, że mianownik jest stale dodatni, więc o znaku pochodnej decyduje tylko licznik.'
final: 'g''(x) = \frac{-2x^2 + 10x + 2}{(x^2 + 1)^2}'
```

## Pochodna funkcji złożonej (reguła łańcuchowa)

Jak policzyć pochodną funkcji $h(x) = (3x + 2)^{10}$ albo $k(x) = \sqrt{x^2 - 4x + 9}$? Podnoszenie dwumianu $(3x + 2)$ do dziesiątej potęgi zajęłoby pół zeszytu, a pierwiastka $\sqrt{x^2 - 4x + 9}$ nie da się rozbić na sumę potęg zmiennej $x$. Oba wzory są przykładami **funkcji złożonej** $h(x) = f(g(x))$. Uwaga: funkcja złożona to **nie** iloczyn $f(x) \cdot g(x)$, lecz dwa działania wykonywane jedno po drugim jak na linii produkcyjnej:
1. Najpierw **funkcja wewnętrzna** $g$ przekształca argument $x$ w wynik pośredni $u = g(x)$ (na przykład $u = 3x + 2$).
2. Następnie **funkcja zewnętrzna** $f$ pobiera wynik pośredni $u$ i wykonuje na nim końcowe działanie $f(u)$ (na przykład podnosi $u$ do dziesiątej potęgi: $u^{10}$).

Jak zachowuje się szybkość zmian w procesie dwuetapowym? Samochód zużywa paliwo w tempie $2\text{ litry}$ na godzinę, a każdy litr kosztuje $6\text{ zł}$. W ciągu godziny przybywają $2$ litry po $6\text{ zł}$, więc koszty rosną w tempie $6 \cdot 2 = 12\text{ zł/h}$. **Szybkość zmiany całości jest iloczynem szybkości zewnętrznej i szybkości wewnętrznej** – tę zasadę nazywamy **regułą łańcuchową**.

```scene
model: matematyka/reguly-pochodnych-prostokat-i-lancuch
title: Dwa kroki po kolei – rozciągnięcia się mnożą
caption: 'Trzy paski są narysowane w jednej skali: przyrost na wejściu, przyrost wielkości pośredniej i przyrost wyniku. Zmniejszaj przyrost suwakiem i patrz na mnożniki po prawej.'
height: 440
params: { tryb: lancuch, f: paliwo, x: 0 }
controls:
  - { id: h, label: Przyrost na wejściu, type: slider, min: 0, max: 0.5, step: 0.01, value: 0.5 }
  - id: f
    label: Złożenie
    type: choice
    value: paliwo
    options: [{ value: paliwo, label: paliwo i koszt }, { value: kwadrat, label: '(3x + 2)²' }]
  - { id: granica, label: 'Pokaż, co zostaje w granicy', type: toggle, value: false }
steps:
  - title: 'Pierwszy krok: czas na litry'
    text: 'Samochód spala $2$ litry na godzinę. W pół godziny przybywa $1$ litr – środkowy pasek jest $2$ razy dłuższy od górnego.'
    focus: posrednia
    state: { f: paliwo, h: 0.5, granica: false }
  - title: 'Drugi krok: litry na złotówki'
    text: 'Litr kosztuje $6$ zł, więc koszt rośnie o $6$ zł. Dolny pasek jest $6$ razy dłuższy od środkowego, czyli $6 \cdot 2 = 12$ razy dłuższy od górnego.'
    focus: wyjscie
    state: { f: paliwo, h: 0.5, granica: false }
  - title: Tempo całości
    text: 'Skróć przyrost czasu – proporcje pasków się nie zmieniają. Koszt rośnie w tempie $6 \cdot 2 = 12$ zł/h: szybkość zewnętrzna razy szybkość wewnętrzna.'
    state: { f: paliwo, h: 0.1, granica: true }
  - title: Teraz drugi krok nie jest liniowy
    text: 'Funkcja $p(x) = (3x + 2)^2$: najpierw $u = 3x + 2$, potem $y = u^2$. Pierwszy krok rozciąga zawsze $3$ razy. Drugi – gdy $u$ rośnie od $2$ do $3{,}5$ – rozciąga $5{,}5$ razy.'
    state: { f: kwadrat, h: 0.5, granica: false }
  - title: Mniejszy przyrost
    text: 'Dla $\Delta x = 0{,}1$ drugi krok rozciąga już tylko $4{,}3$ razy – coraz bliżej $2u = 4$. Razem: $4{,}3 \cdot 3 = 12{,}9$.'
    state: { f: kwadrat, h: 0.1, granica: false }
  - title: Reguła łańcuchowa
    text: 'Gdy $\Delta x \to 0$, drugie rozciągnięcie zmierza do pochodnej funkcji zewnętrznej $2u$, a pierwsze jest pochodną wnętrza, czyli $3$. Iloczyn $2 \cdot 2 \cdot 3 = 12$ to $p''(0)$.'
    state: { f: kwadrat, h: 0.01, granica: true }
parts:
  - id: wejscie
    name: Wejście
    text: 'Argument funkcji wewnętrznej (czas $t$ albo $x$) przed zmianą i po niej.'
  - id: posrednia
    name: 'Wielkość pośrednia $u$'
    text: 'Wynik funkcji wewnętrznej, a zarazem argument funkcji zewnętrznej.'
  - id: wyjscie
    name: Wynik
    text: 'Wartość funkcji złożonej.'
  - id: rozciagniecia
    name: Trzy przyrosty w jednej skali
    text: 'Każdy pasek jest tyle razy dłuższy od poprzedniego, ile wynosi iloraz przyrostów. Mnożniki po prawej mnożą się przez siebie.'
  - id: rachunek
    name: Rachunek
    text: 'Ilorazy przyrostów na każdym kroku i ich iloczyn.'
```

Sprawdźmy ten mechanizm na małym, policzalnym przykładzie: $p(x) = (3x + 2)^2$.
- Gdy najpierw rozwiniemy kwadrat sumy, otrzymamy $p(x) = 9x^2 + 12x + 4$, skąd prawdziwa pochodna wynosi $p'(x) = 18x + 12$. Po wyłączeniu czynnika $6$ przed nawias dostajemy $p'(x) = 6(3x + 2)$.
- Przyjrzyj się iloczynowi $6(3x + 2) = 2(3x + 2) \cdot 3$: czynnik $2(3x + 2)$ to pochodna zewnętrznej potęgi $(\square)^2 \to 2\square$ z nietkniętym wnętrzem $3x + 2$, a czynnik **$3$** to dokładnie pochodna funkcji wewnętrznej $(3x + 2)' = 3$! Pominięcie mnożenia przez pochodną wnętrza dałoby wynik trzykrotnie za mały.

```callout
kind: definicja
title: Twierdzenie o pochodnej funkcji złożonej (reguła łańcuchowa)
text: |
  Jeżeli funkcja wewnętrzna $g$ jest różniczkowalna w punkcie $x$, a funkcja zewnętrzna $f$ jest różniczkowalna w punkcie $u = g(x)$, to funkcja złożona $h(x) = f(g(x))$ jest różniczkowalna w punkcie $x$ i jej pochodna wyraża się wzorem:

  $$
  \big(f(g(x))\big)' = f'(g(x)) \cdot g'(x)
  $$

  W skrócie zapamiętaj hasło: **pochodna funkcji zewnętrznej (w punkcie $g(x)$) razy pochodna funkcji wewnętrznej**. W szczególności dla dowolnego wykładnika rzeczywistego $\alpha \in \mathbb{R}$ (przy odpowiednich założeniach dziedzinowych dla potęgi zewnętrznej, na przykład $g(x) > 0$ dla wykładnika niecałkowitego oraz $g(x) \neq 0$ dla ujemnego całkowitego) zachodzi:

  $$
  \big((g(x))^\alpha\big)' = \alpha \cdot (g(x))^{\alpha - 1} \cdot g'(x)
  $$
```

```callout
kind: ciekawostka
title: Uniwersalność reguły łańcuchowej w matematyce i fizyce
text: |
  Reguła łańcuchowa nie kończy się na funkcjach potęgowych – działa dokładnie w ten sam sposób dla wszystkich funkcji różniczkowalnych używanych na studiach technicznych, w fizyce czy w uczeniu maszynowym (algorytm wstecznej propagacji błędów w sieciach neuronowych to właśnie wielokrotnie zastosowana reguła łańcuchowa!), w tym dla funkcji wykładniczej $e^x$, logarytmu naturalnego $\ln x$ oraz funkcji trygonometrycznych.
```

Prześledźmy dokładnie regułę łańcuchową na funkcji z pierwiastkiem z trójmianu kwadratowego.

```derivation
title: 'Przykład 4: Reguła łańcuchowa z pierwiastkiem'
task: '\left(\sqrt{x^2 - 4x + 9}\right)'''
idea: 'Reguła łańcuchowa: $h(x) = f(g(x))$ ma dwie warstwy – pierwiastek (funkcja zewnętrzna) z trójmianu (funkcja wewnętrzna). **Zmiany się mnożą**: gdy $x$ drgnie, wnętrze zmienia się w tempie $g''(x)$, a pierwiastek reaguje na zmianę wnętrza w tempie $f''(g(x))$ – razem $f''(g(x)) \cdot g''(x)$.'
steps:
  - text: 'Wnętrze jest zawsze dodatnie: $x^2 - 4x + 9 = (x - 2)^2 + 5 \ge 5 > 0$, więc pierwiastek i jego pochodna istnieją dla każdego $x \in \mathbb{R}$. Rozpoznajemy warstwy:'
    eq: 'f(u) = \sqrt{u} = u^{\frac{1}{2}}, \qquad g(x) = x^2 - 4x + 9'
    op: 'Różniczkujemy pierwiastek, nie ruszając wnętrza, i mnożymy przez pochodną wnętrza'
    why: 'Pochodną zewnętrzną $f''(u) = \frac{1}{2\sqrt{u}}$ liczymy w punkcie $u = g(x)$ – w miejsce $u$ wstawiamy cały trójmian. Tempo zmian wnętrza dochodzi jako osobny czynnik.'
  - eq: 'h''(x) = \frac{1}{2\sqrt{x^2 - 4x + 9}} \cdot (x^2 - 4x + 9)'''
    op: 'Liczymy pochodną wnętrza: $(x^2 - 4x + 9)'' = 2x - 4$'
    why: 'Wzór potęgowy wyraz po wyrazie: pochodna $x^2$ to $2x$, pochodna $-4x$ to $-4$, a pochodna stałej $9$ to $0$.'
  - eq: 'h''(x) = \frac{2x - 4}{2\sqrt{x^2 - 4x + 9}}'
    op: 'Wyłączamy $2$ przed nawias w liczniku'
    why: 'Rozdzielność mnożenia czytana od końca: $2x - 4 = 2(x - 2)$.'
  - eq: 'h''(x) = \frac{2(x - 2)}{2\sqrt{x^2 - 4x + 9}}'
    op: 'Skracamy wspólny czynnik $2$'
    why: 'Skracanie to dzielenie licznika i mianownika przez tę samą liczbę – wartość ułamka się nie zmienia.'
final: 'h''(x) = \frac{x - 2}{\sqrt{x^2 - 4x + 9}}'
result: 'Z uproszczonej postaci od razu widać na przykład, że $h''(2) = 0$ – licznik zeruje się dla $x = 2$, a mianownik jest zawsze dodatni.'
```

Zanim przejdziesz do samodzielnych zadań, poćwicz „zmysł struktury” – czyli umiejętność rozpoznania na pierwszy rzut oka, którą regułę różniczkowania wybrać dla danego wzoru.

```match
title: Dobierz najwygodniejszą główną regułę różniczkowania do wzoru funkcji
pairs:
  - { left: '$f(x) = 3x^4 - \frac{5}{x} + \sqrt{x}$', right: 'Zapis potęgowy + pochodna sumy i różnicy' }
  - { left: '$f(x) = (x^2 + 1)(x^3 - 4x + 7)$', right: 'Pochodna iloczynu (lub wcześniejsze wymnożenie)' }
  - { left: '$f(x) = \frac{3x + 2}{x^2 + 5}$', right: 'Pochodna ilorazu' }
  - { left: '$f(x) = (5x^2 - 1)^7$', right: 'Pochodna funkcji złożonej (reguła łańcuchowa)' }
```

## Zadania do samodzielnego rozwiązania

```reveal
title: 'Zadanie 1: Pochodna sumy z ułamkiem i pierwiastkiem sześciennym'
prompt: 'Oblicz pochodną funkcji $f(x) = 2x^4 - \frac{3}{x} + 6\sqrt[3]{x^2} + 5$ dla $x > 0$.'
hint: 'Zamień najpierw $\frac{3}{x}$ na $3x^{-1}$ oraz $\sqrt[3]{x^2}$ na $x^{\frac{2}{3}}$, a potem zastosuj wzór na pochodną funkcji potęgowej do każdego składnika.'
idea: 'Najpierw wszystkie składniki zapisujemy jako potęgi $x$ – ułamek to ujemny wykładnik, pierwiastek to wykładnik ułamkowy – a potem różniczkujemy wyraz po wyrazie wzorem $(x^\alpha)'' = \alpha x^{\alpha - 1}$. Pochodna sumy to suma pochodnych, a pochodna stałej to $0$.'
steps:
  - eq: 'f(x) = 2x^4 - \frac{3}{x} + 6\sqrt[3]{x^2} + 5'
    op: 'Zapisujemy składniki jako potęgi $x$'
    why: '$\frac{3}{x} = 3x^{-1}$, bo ujemny wykładnik oznacza odwrotność, a $\sqrt[3]{x^2} = x^{\frac{2}{3}}$, bo $\sqrt[n]{x^m} = x^{\frac{m}{n}}$.'
  - eq: 'f(x) = 2x^4 - 3x^{-1} + 6x^{\frac{2}{3}} + 5'
    op: 'Różniczkujemy wyraz po wyrazie'
    why: 'Pochodna sumy i różnicy to suma i różnica pochodnych, stały czynnik zostaje przed pochodną, a stała $5$ się nie zmienia – jej pochodna to $0$.'
  - eq: 'f''(x) = 2 \cdot 4x^{4 - 1} - 3 \cdot (-1)x^{-1 - 1} + 6 \cdot \frac{2}{3}x^{\frac{2}{3} - 1} + 0'
    op: 'Upraszczamy współczynniki i wykładniki'
    why: 'Minus razy minus daje plus: $-3 \cdot (-1) = +3$. Wykładniki: $-1 - 1 = -2$ oraz $\frac{2}{3} - 1 = -\frac{1}{3}$.'
  - eq: 'f''(x) = 8x^3 + 3x^{-2} + 4x^{-\frac{1}{3}}'
    op: 'Wracamy do ułamków i pierwiastków'
    why: '$x^{-2} = \frac{1}{x^2}$ oraz $x^{-\frac{1}{3}} = \frac{1}{\sqrt[3]{x}}$ – ta postać jest czytelniejsza i gotowa do podstawiania liczb.'
final: 'f''(x) = 8x^3 + \frac{3}{x^2} + \frac{4}{\sqrt[3]{x}}'
```

```reveal
title: 'Zadanie 2: Pochodna ilorazu i jej wartość w punkcie'
prompt: 'Wyznacz pochodną funkcji $g(x) = \frac{x^2 + 3}{x - 2}$ dla $x \neq 2$, a następnie oblicz wartość $g''(3)$.'
hint: 'Zastosuj wzór na pochodną ilorazu dla $u(x) = x^2 + 3$ oraz $v(x) = x - 2$. Pamiętaj o nawiasie wokół $(x^2 + 3)$ po znaku minus w liczniku!'
parts:
  - label: 'a)'
    task: 'g''(x)'
    idea: 'Pochodna ilorazu $\left(\frac{u}{v}\right)'' = \frac{u'' \cdot v - u \cdot v''}{v^2}$ dla $x \neq 2$, gdzie mianownik się nie zeruje. Kolejność w liczniku jest ważna – stoi tam minus.'
    steps:
      - text: 'Licznik $u(x) = x^2 + 3$, mianownik $v(x) = x - 2$:'
        eq: 'u''(x) = 2x, \qquad v''(x) = 1'
        op: 'Podstawiamy do wzoru na pochodną ilorazu'
      - eq: 'g''(x) = \frac{2x(x - 2) - (x^2 + 3) \cdot 1}{(x - 2)^2}'
        op: 'Wymnażamy $2x(x - 2) = 2x^2 - 4x$'
        why: 'Rozdzielność mnożenia: $2x$ mnożymy przez każdy składnik nawiasu.'
      - eq: 'g''(x) = \frac{2x^2 - 4x - (x^2 + 3)}{(x - 2)^2}'
        op: 'Opuszczamy nawias ze zmianą obu znaków'
        why: 'Minus przed nawiasem zmienia znak każdego składnika w środku: $-(x^2 + 3) = -x^2 - 3$. Bez nawiasu łatwo zgubić minus przy $3$.'
      - eq: 'g''(x) = \frac{2x^2 - 4x - x^2 - 3}{(x - 2)^2}'
        op: 'Redukujemy wyrazy podobne: $2x^2 - x^2 = x^2$'
    final: 'g''(x) = \frac{x^2 - 4x - 3}{(x - 2)^2}'
  - label: 'b)'
    task: 'g''(3)'
    idea: 'Liczba $3$ należy do dziedziny ($3 \neq 2$), więc wystarczy wstawić $x = 3$ do wzoru pochodnej z a).'
    steps:
      - eq: 'g''(3) = \frac{3^2 - 4 \cdot 3 - 3}{(3 - 2)^2}'
        op: 'Liczymy licznik $9 - 12 - 3 = -6$ i mianownik $1^2 = 1$'
    final: 'g''(3) = \frac{-6}{1} = -6'
```

```reveal
title: 'Zadanie 3: Sprytne użycie reguły łańcuchowej dla ułamka z potęgą w mianowniku'
prompt: 'Oblicz pochodną funkcji $h(x) = \frac{1}{(2x^2 + 1)^3}$ dla $x \in \mathbb{R}$.'
hint: 'Zamiast rozpisywać wzór na pochodną ilorazu, zapisz funkcję jako potęgę o ujemnym wykładniku: $h(x) = (2x^2 + 1)^{-3}$, i zastosuj regułę łańcuchową!'
idea: 'Zamiast wzoru na iloraz zapisujemy ułamek jako potęgę o ujemnym wykładniku i stosujemy regułę łańcuchową $\big((g(x))^\alpha\big)'' = \alpha (g(x))^{\alpha - 1} \cdot g''(x)$: pochodna zewnętrznej potęgi (z nietkniętym wnętrzem) razy tempo zmian wnętrza. Wnętrze $2x^2 + 1 \ge 1$ nigdy się nie zeruje, więc funkcja jest określona dla każdego $x$.'
steps:
  - eq: 'h(x) = \frac{1}{(2x^2 + 1)^3}'
    op: 'Zapisujemy ułamek jako potęgę o ujemnym wykładniku'
    why: '$\frac{1}{a^3} = a^{-3}$ – ujemny wykładnik oznacza odwrotność.'
  - eq: 'h(x) = (2x^2 + 1)^{-3}'
    op: 'Stosujemy regułę łańcuchową: zewnętrzna $u^{-3}$, wewnętrzna $2x^2 + 1$'
    why: 'Zmiany się mnożą: potęga reaguje na zmianę wnętrza w tempie $-3u^{-4}$ (wzór potęgowy), a wnętrze zmienia się w tempie $(2x^2 + 1)''$.'
  - eq: 'h''(x) = -3(2x^2 + 1)^{-3 - 1} \cdot (2x^2 + 1)'''
    op: 'Liczymy nowy wykładnik i pochodną wnętrza'
    why: '$-3 - 1 = -4$, a nie $-2$ – od liczby ujemnej odejmujemy, więc oddalamy się od zera. Pochodna wnętrza: $(2x^2 + 1)'' = 4x$.'
  - eq: 'h''(x) = -3(2x^2 + 1)^{-4} \cdot 4x'
    op: 'Mnożymy czynniki liczbowe: $-3 \cdot 4x = -12x$'
  - eq: 'h''(x) = -12x(2x^2 + 1)^{-4}'
    op: 'Ujemną potęgę zapisujemy z powrotem jako ułamek'
final: 'h''(x) = \frac{-12x}{(2x^2 + 1)^4}'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Ile wynosi pochodna funkcji $f(x) = \sqrt[3]{x}$ dla $x > 0$?'
    options:
      - text: '$\frac{1}{3\sqrt[3]{x}}$'
        feedback: 'Sprawdź nowy wykładnik po odjęciu jedynki: $\frac{1}{3} - 1 = -\frac{2}{3}$, a nie $-\frac{1}{3}$! Wykładnik $-\frac{2}{3}$ oznacza $\frac{1}{\sqrt[3]{x^2}}$.'
      - text: '$3x^2$'
        feedback: 'Wzór $3x^2$ to pochodna potęgi $x^3$, podczas gdy pierwiastek sześcienny $\sqrt[3]{x}$ ma wykładnik ułamkowy $\frac{1}{3}$.'
      - text: '$\frac{1}{3}x^{\frac{2}{3}}$'
        feedback: 'Zabrakło znaku minus w wykładniku! Różnica $\frac{1}{3} - 1$ jest ujemna i wynosi $-\frac{2}{3}$.'
      - text: '$\frac{1}{3\sqrt[3]{x^2}}$'
        correct: true
    explanation: |
      Zapisujemy pierwiastek sześcienny jako potęgę $f(x) = x^{\frac{1}{3}}$ i stosujemy wzór $(x^\alpha)' = \alpha x^{\alpha - 1}$:

      $$
      f'(x) = \frac{1}{3}x^{\frac{1}{3} - 1} = \frac{1}{3}x^{-\frac{2}{3}}
      $$

      Przechodząc z powrotem do zapisu z pierwiastkiem w mianowniku, otrzymujemy:

      $$
      f'(x) = \frac{1}{3\sqrt[3]{x^2}}
      $$
  - question: 'Oblicz pochodną funkcji złożonej $f(x) = (4x - 1)^5$.'
    options:
      - text: '$5(4x - 1)^4$'
        feedback: 'To najczęstsza pułapka reguły łańcuchowej! Zapomniano pomnożyć wynik przez pochodną funkcji wewnętrznej $(4x - 1)'' = 4$.'
      - text: '$20(4x - 1)^4$'
        correct: true
      - text: '$4(4x - 1)^5$'
        feedback: 'Wykładnik $5$ musi spaść przed nawias i zmniejszyć się o $1$ do potęgi czwartej, a dodatkowo mnożymy przez pochodną wnętrza równą $4$.'
      - text: '$5 \cdot 4^4$'
        feedback: 'W pochodnej funkcji złożonej wnętrze $(4x - 1)$ pozostaje w funkcji zewnętrznej – dopiero poza nim dopisujemy czynnik z pochodnej wnętrza.'
    explanation: |
      Funkcją zewnętrzną jest $u^5$, a funkcją wewnętrzną $g(x) = 4x - 1$. Z reguły łańcuchowej:

      $$
      f'(x) = 5(4x - 1)^4 \cdot (4x - 1)'
      $$

      Ponieważ $(4x - 1)' = 4$, otrzymujemy:

      $$
      f'(x) = 5(4x - 1)^4 \cdot 4 = 20(4x - 1)^4
      $$
  - question: 'Ile wynosi pochodna funkcji $f(x) = \frac{x}{x + 1}$ dla $x \neq -1$?'
    options:
      - text: '$1$'
        feedback: 'Nie wolno dzielić pochodnej licznika przez pochodną mianownika ($\frac{1}{1} = 1$)! Dla ułamka dwóch funkcji musisz zastosować wzór na pochodną ilorazu.'
      - text: '$\frac{-1}{(x + 1)^2}$'
        feedback: 'Sprawdź kolejność w liczniku wzoru na pochodną ilorazu: najpierw różniczkujemy licznik ($1 \cdot (x + 1)$), a potem odejmujemy $x \cdot 1$, co daje $+1$, a nie $-1$.'
      - text: '$\frac{1}{(x + 1)^2}$'
        correct: true
      - text: '$\frac{2x + 1}{(x + 1)^2}$'
        feedback: 'W liczniku wzoru na pochodną ilorazu stoi znak **minus**, a nie plus! Znak plus dałby błędne $(x + 1) + x = 2x + 1$.'
    explanation: |
      Stosujemy wzór na pochodną ilorazu dla $u(x) = x$ ($u'(x) = 1$) oraz $v(x) = x + 1$ ($v'(x) = 1$):

      $$
      f'(x) = \frac{1 \cdot (x + 1) - x \cdot 1}{(x + 1)^2}
      $$

      Po uproszczeniu licznika $(x + 1 - x = 1)$ otrzymujemy:

      $$
      f'(x) = \frac{1}{(x + 1)^2}
      $$
  - question: 'O dwóch funkcjach różniczkowalnych $f$ i $g$ wiadomo, że $f(2) = 3$, $f''(2) = -1$, $g(2) = 5$ oraz $g''(2) = 4$. Ile wynosi pochodna iloczynu $(f \cdot g)''(2)$?'
    options:
      - text: '$7$'
        correct: true
      - text: '$-4$'
        feedback: 'Wynik $(-1) \cdot 4 = -4$ powstaje z błędnego założenia, że pochodna iloczynu to iloczyn pochodnych! Użyj wzoru $f''(2) \cdot g(2) + f(2) \cdot g''(2)$.'
      - text: '$17$'
        feedback: 'Sprawdź znak pierwszego iloczynu: $f''(2) \cdot g(2) = (-1) \cdot 5 = -5$, a nie $+5$!'
      - text: '$15$'
        feedback: 'Liczba $3 \cdot 5 = 15$ to wartość iloczynu $(f \cdot g)(2)$, a nie jego pochodnej w punkcie $2$.'
    explanation: |
      Korzystamy z twierdzenia o pochodnej iloczynu w punkcie $x = 2$:

      $$
      (f \cdot g)'(2) = f'(2) \cdot g(2) + f(2) \cdot g'(2)
      $$

      Podstawiamy podane wartości liczbowe:

      $$
      (f \cdot g)'(2) = (-1) \cdot 5 + 3 \cdot 4
      $$

      Po wykonaniu mnożeń i dodawania dostajemy:

      $$
      (f \cdot g)'(2) = -5 + 12 = 7
      $$
```

## Podsumowanie

- **Jeden wzór potęgowy dla wszystkich wykładników rzeczywistych:** $(x^\alpha)' = \alpha \cdot x^{\alpha - 1}$ obejmuje zarówno wielomiany, jak i ułamki ($\frac{1}{x^n} = x^{-n}$), pierwiastki ($\sqrt[n]{x^m} = x^{\frac{m}{n}}$) oraz potęgi o wykładniku niewymiernym. Pochodna każdej stałej wynosi $0$.
- **Liniowość różniczkowania:** stały czynnik można wyłączyć przed pochodną ($(c \cdot f)' = c \cdot f'$), a pochodna sumy lub różnicy jest równa sumie lub różnicy pochodnych.
- **Pochodna iloczynu:** $(f \cdot g)' = f' \cdot g + f \cdot g'$ – pochodna iloczynu niemal nigdy nie jest równa samemu iloczynowi pochodnych $f' \cdot g'$.
- **Pochodna ilorazu:** $\left(\frac{f}{g}\right)' = \frac{f' \cdot g - f \cdot g'}{g^2}$ dla $g(x) \neq 0$ – pilnuj kolejności przed minusem (najpierw pochodna licznika!) i kwadratu oryginalnego mianownika.
- **Reguła łańcuchowa dla funkcji złożonej:** $(f(g(x)))' = f'(g(x)) \cdot g'(x)$ – różniczkuj najpierw funkcję zewnętrzną z nietkniętym argumentem wewnętrznym $g(x)$, a następnie zawsze pomnóż wynik przez pochodną funkcji wewnętrznej $g'(x)$.
