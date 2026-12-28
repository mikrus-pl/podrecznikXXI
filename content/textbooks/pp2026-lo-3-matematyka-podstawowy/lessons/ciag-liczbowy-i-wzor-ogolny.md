---
title: "Ciągi liczbowe i wzór ogólny: jak zapisać nieskończoną listę liczb jednym przepisem?"
requirements: ["VI.1", "VI.3", "VI.4"]
minutes: 45
status: szkic
goals:
  - 'zrozumiesz, czym jest ciąg liczbowy i dlaczego numerem wyrazu może być wyłącznie dodatnia liczba naturalna $n \in \mathbb{N}_+$,'
  - 'obliczysz dowolne wyrazy ciągu ze wzoru ogólnego i sprawdzisz, czy zadana liczba jest wyrazem ciągu,'
  - 'zbadasz monotoniczność ciągu poprzez znak różnicy $a_{n+1} - a_n$,'
  - 'odróżnisz ciąg arytmetyczny i geometryczny od ciągów innego typu, na przykład $a_n = n^2$ oraz ciągu Fibonacciego.'
keywords: [ciąg liczbowy, wyraz ciągu, wzór ogólny, dziedzina ciągu, monotoniczność ciągu, ciąg rosnący, ciąg malejący, ciąg Fibonacciego]
---

## Jak opisać nieskończoną listę jednym zdaniem?

Z uporządkowanymi listami spotykasz się codziennie: to szkolne szafki ponumerowane od $1$, kolejne utwory na playliście, godzinowe pomiary temperatury w stacji pogodowej albo tablice danych w programowaniu. W każdym z tych miejsc liczy się kolejność – istnieje element pierwszy, drugi, trzeci i kolejne.

W tej lekcji nauczysz się opisywać takie listy liczb jednym krótkim przepisem matematycznym. Ta umiejętność odblokowuje szybkie wyznaczanie dowolnie dalekiego elementu listy, sprawdzanie, czy konkretna liczba w ogóle na niej występuje, oraz pewne badanie kierunku zmian całego ciągu – co stanowi fundament dla finansów, informatyki i fizyki.

```recap
title: Zanim zaczniesz – przypomnij sobie funkcje, równania i ułamki
prompt: Wybierz kartę, aby odświeżyć wiadomości potrzebne przy badaniu ciągów.
tabs:
  - label: Funkcja, dziedzina i wykres
    text: 'Funkcja przyporządkowuje każdemu argumentowi z dziedziny dokładnie jedną wartość. Ciąg okaże się szczególnym przypadkiem funkcji.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/funkcja-i-jej-wykres
    linkLabel: Wróć do funkcji i jej wykresu
  - label: Równania i nierówności
    text: 'Aby sprawdzić, czy zadana liczba występuje w ciągu albo ile ciąg ma wyrazów ujemnych, będziemy rozwiązywać równania kwadratowe i nierówności liniowe.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Wróć do równań i nierówności
  - label: Ułamki z literą w mianowniku
    text: 'Przy badaniu ciągów ułamkowych sprowadzamy wyrażenia do wspólnego mianownika, pamiętając o poprawnym odejmowaniu liczników.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/mnozenie-i-dzielenie-wyrazen-wymiernych
    linkLabel: Wróć do wyrażeń wymiernych
```

Wyobraź sobie nieskończoną listę wszystkich dodatnich liczb nieparzystych:

$$
1,\quad 3,\quad 5,\quad 7,\quad 9,\quad 11,\quad \dots
$$

Każdą kolejną liczbę na takiej liście nazywamy **wyrazem ciągu**, a jej pozycję na liście – **numerem (indeksem)** wyrazu, zapisywanym małą cyfrą u dołu (np. $a_1 = 1$, $a_2 = 3$, $a_3 = 5$). Gdyby ktoś zapytał o **tysięczny** wyraz tej listy, nie trzeba wypisywać $999$ poprzednich liczb. Wystarczy zapisać prostą regułę łączącą numer miejsca $n$ z wartością stojącą na tym miejscu:

- miejsce nr $1$: $2 \cdot 1 - 1 = 1$,
- miejsce nr $2$: $2 \cdot 2 - 1 = 3$,
- miejsce nr $3$: $2 \cdot 3 - 1 = 5$,
- miejsce nr $n$: $a_n = 2n - 1$.

Jedno krótkie wyrażenie $a_n = 2n - 1$ zamyka w sobie całą nieskończoną listę. Dla $n = 1000$ natychmiast dostajemy tysięczny wyraz ($2 \cdot 1000 - 1 = 1999$), czyli $a_{1000} = 1999$. Taki przepis, który pozwala obliczyć dowolny wyraz bezpośrednio z jego numeru $n$ (bez liczenia wszystkich wcześniejszych wyrazów), nazywamy **wzorem ogólnym ciągu**.

## Głębokie dlaczego: ciąg to funkcja z dziurawą dziedziną

W matematyce ciąg nie jest zupełnie nowym bytem – to po prostu **szczególny rodzaj funkcji**, której argumenty oznaczamy literą $n$ zamiast $x$, a wartości zapisujemy z indeksem dolnym $a_n$ zamiast $f(n)$. Cała różnica kryje się w dziedzinie!

- W zwykłych funkcjach (np. $f(x) = 2x - 1$) argumentem $x$ może być dowolna liczba rzeczywista: $2{,}5$, $-3$, $\sqrt{2}$ albo $\pi$. Wykres jest ciągłą linią.
- W **ciągu nieskończonym** argumentem $n$ (numerem kolejnego wyrazu) może być **wyłącznie dodatnia liczba naturalna**: $n \in \mathbb{N}_+ = \{1, 2, 3, 4, \dots\}$.

```scene
model: matematyka/wykladnicza-hiperbola-i-ciagi
title: 'Ciąg aₙ = 2n − 1 jako punkty'
caption: 'Każdy wyraz to osobny punkt nad numerem n = 1, 2, 3, … Kliknij punkt albo przesuń suwak n, żeby zobaczyć rachunek. Przełącznik dorysowuje funkcję o tym samym wzorze.'
height: 440
params: { tryb: ciagi, rodzaj: wzor, wzor: nieparzyste, ile: 6 }
controls:
  - { id: n, label: 'Numer wyrazu n', type: slider, min: 1, max: 6, step: 1, value: 1 }
  - { id: funkcja, label: 'Pokaż funkcję f(x) = 2x − 1', type: toggle, value: false }
steps:
  - title: Ponumerowana lista
    text: 'Dodatnie liczby nieparzyste: $a_1 = 1$, $a_2 = 3$, $a_3 = 5$… Na wykresie każdy wyraz to **osobny punkt** nad swoim numerem $n$.'
    state: { n: 1, funkcja: false }
  - title: Przepis zamiast listy
    text: 'Wzór ogólny liczy wyraz prosto z numeru: $a_5 = 2 \cdot 5 - 1 = 9$. Tak samo $a_{1000} = 1999$ – bez wypisywania $999$ poprzednich.'
    focus: wyraz
    state: { n: 5, funkcja: false }
  - title: Funkcja z dziurawą dziedziną
    text: 'Przerywana prosta to funkcja $f(x) = 2x - 1$ dla wszystkich liczb $x$. Ciąg bierze z niej tylko punkty nad $n = 1, 2, 3, \dots$ – nie ma „wyrazu numer $2{,}5$”.'
    state: { n: 0, funkcja: true }
parts:
  - id: wyrazy
    name: Wyrazy ciągu
    text: 'Oddzielne punkty $(n, a_n)$. Między nimi nic nie ma – numerem może być tylko dodatnia liczba naturalna.'
  - id: wyraz
    name: Wybrany wyraz
    text: 'Kliknij punkt albo przesuń suwak $n$ – u góry pojawi się rachunek ze wzoru ogólnego.'
  - id: funkcja
    name: 'Funkcja f(x) = 2x − 1'
    text: 'Ma ten sam wzór, ale jej dziedziną są wszystkie liczby rzeczywiste, więc wykres jest ciągłą linią.'
```

Dlaczego nie istnieje wyraz $a_{2{,}5}$ ani wyraz $a_{-3}$? Bo na ponumerowanej liście jest drugie miejsce i trzecie miejsce, ale nie istnieje „miejsce numer dwa i pół” ani „miejsce numer minus trzy”! Dlatego też wykres ciągu nigdy nie jest ciągłą linią – składa się z **oddzielnych punktów** położonych nad liczbami $1, 2, 3, 4, \dots$ na osi poziomej:

```text
   a_n ^
     9 +                    *   (5, 9)
     7 +                *       (4, 7)
     5 +            *           (3, 5)
     3 +        *               (2, 3)
     1 +    *                   (1, 1)
       +----+---+---+---+---+---> n
       0    1   2   3   4   5
```

```callout
kind: definicja
title: Ciąg liczbowy i jego wzór ogólny
text: '**Ciągiem liczbowym nieskończonym** nazywamy funkcję określoną na zbiorze dodatnich liczb naturalnych $\mathbb{N}_+ = \{1, 2, 3, \dots\}$ o wartościach w zbiorze liczb rzeczywistych. Kolejne wartości $a_1, a_2, a_3, \dots$ nazywamy **wyrazami ciągu**, a liczbę $n$ – **numerem (indeksem)** wyrazu. Wzór pozwalający bezpośrednio obliczyć $a_n$ dla dowolnego $n \in \mathbb{N}_+$ nazywamy **wzorem ogólnym ciągu**.'
```

W praktyce spotykamy też **ciągi skończone**, których dziedziną jest skończony zbiór początkowych liczb naturalnych $\{1, 2, \dots, k\}$ – na przykład lista dwunastu miesięcznych rachunków za prąd albo sześć kolejnych rat pożyczki.

```callout
kind: uwaga
title: 'Żelazna zasada numeru wyrazu: n musi należeć do N+!'
text: 'Kiedy w zadaniu pytają: „Który wyraz ciągu $a_n$ jest równy $k$?” albo „Czy liczba $k$ jest wyrazem tego ciągu?”, układasz równanie $a_n = k$ i rozwiązujesz je względem $n$. Jeśli wyjdzie wynik ujemny (np. $n = -2$), równy zero ($n = 0$) lub ułamkowy (np. $n = 4{,}5$), to takie $n$ **odrzucamy**! Jeśli żadne rozwiązanie nie należy do $\mathbb{N}_+$, dana liczba w ogóle nie występuje w tym ciągu.'
```

### Nie każdy ciąg ma łatwy wzór ogólny

Najwygodniej jest podać ciąg wzorem ogólnym (np. $a_n = n^2 - 3n$), ale ciągi można też opisywać na inne sposoby:

- **Opisem słownym**, na przykład „kolejne liczby pierwsze”: $2, 3, 5, 7, 11, 13, 17, \dots$ (do dziś nie istnieje prosty wzór algebraiczny na $n$-tą liczbę pierwszą!).
- **Rekurencyjnie (wzorem rekurencyjnym)** – podajemy pierwsze wyrazy oraz przepis, jak z poprzednich wyrazów zbudować następny. W przeciwieństwie do wzoru ogólnego, wzór rekurencyjny nie daje od razu tysięcznego wyrazu – wymaga przejścia krok po kroku od początku. Najsłynniejszy przykład to **ciąg Fibonacciego**: zaczynamy od $F_1 = 1$ i $F_2 = 1$, a każdy kolejny wyraz jest sumą dwóch poprzednich ($F_{n+2} = F_n + F_{n+1}$). Otrzymujemy:

$$
1,\quad 1,\quad 2,\quad 3,\quad 5,\quad 8,\quad 13,\quad 21,\quad 34,\quad \dots
$$

Liczby Fibonacciego zadziwiająco często pojawiają się w przyrodzie – między innymi w liczbie spiral nasion w tarczy słonecznika czy łusek na szyszce sosny.

## Monotoniczność ciągu: dlaczego nie wystarczy sprawdzić trzech wyrazów?

**Monotoniczność ciągu** to informacja o kierunku zmian jego kolejnych wyrazów – mówi, czy liczby na liście stale rosną, stale maleją, utrzymują tę samą wartość, czy zmieniają kierunek. Ciąg jest **rosnący**, gdy w każdym kroku trafiamy na liczbę ściśle większą od poprzedniej ($a_{n+1} > a_n$), a **niemalejący**, gdy dopuszczamy też sąsiednie wyrazy równe ($a_{n+1} \ge a_n$, jak na początku ciągu Fibonacciego: $1, 1, 2, 3, \dots$).

Przenosząc $a_n$ na lewą stronę nierówności $a_{n+1} > a_n$, dostajemy uniwersalny test na monotoniczność – badanie znaku różnicy $a_{n+1} - a_n$ dla każdego $n \in \mathbb{N}_+$:

| Znak różnicy $a_{n+1} - a_n$ (dla każdego $n \in \mathbb{N}_+$) | Rodzaj ciągu | Przykład |
|---|---|---|
| $a_{n+1} - a_n > 0$ | **rosnący** | $a_n = 3n + 1$ ($4, 7, 10, 13, \dots$) |
| $a_{n+1} - a_n < 0$ | **malejący** | $a_n = 10 - 2n$ ($8, 6, 4, 2, 0, -2, \dots$) |
| $a_{n+1} - a_n = 0$ | **stały** | $a_n = 5$ ($5, 5, 5, 5, \dots$) |
| $a_{n+1} - a_n \ge 0$ | **niemalejący** | $1, 1, 2, 3, 5, 8, \dots$ (Fibonacci) |
| $a_{n+1} - a_n \le 0$ | **nierosnący** | $8, 8, 5, 2, 2, 0, \dots$ |
| różnica przyjmuje wartości zarówno dodatnie, jak i ujemne | **niemonotoniczny** | $a_n = (-1)^n$ ($-1, 1, -1, 1, \dots$) |

```scene
model: matematyka/wykladnicza-hiperbola-i-ciagi
title: Trzy wyrazy to za mało
caption: 'Liczby nad odcinkami to różnice sąsiadów aₙ₊₁ − aₙ. Przyciski „Ciąg” zmieniają przykład, suwak „Ile wyrazów” wydłuża listę.'
height: 440
params: { tryb: ciagi, rodzaj: wzor, roznice: true }
controls:
  - id: wzor
    label: Ciąg
    type: choice
    value: kwadratowy
    options:
      - { value: kwadratowy, label: 'n² − 7n + 15' }
      - { value: ulamek, label: '3n/(n + 2)' }
      - { value: fibonacci, label: Fibonacci }
      - { value: naprzemienny, label: '(−1)ⁿ' }
  - { id: ile, label: 'Ile wyrazów', type: slider, min: 3, max: 9, step: 1, value: 3 }
  - { id: n, label: 'Numer wyrazu n', type: slider, min: 1, max: 9, step: 1, value: 1 }
steps:
  - title: Wygląda na malejący…
    text: 'Pierwsze trzy wyrazy ciągu $b_n = n^2 - 7n + 15$ to $9, 5, 3$. Różnice $-4$ i $-2$ są ujemne – kusi, żeby powiedzieć „malejący”.'
    state: { wzor: kwadratowy, ile: 3, n: 0 }
  - title: …a jednak zawraca
    text: 'Dalsze wyrazy: $b_4 = 3$, $b_5 = 5$, $b_6 = 9$, $b_7 = 15$. Różnice $-4, -2, 0, 2, 4, 6$ zmieniają znak – ciąg jest **niemonotoniczny**.'
    focus: roznice
    state: { wzor: kwadratowy, ile: 7, n: 0 }
  - title: Różnica ogólna mówi wszystko
    text: 'Wzór $b_{n+1} - b_n = 2n - 6$ daje te same liczby: dla $n = 1$ wychodzi $-4$, dla $n = 3$ zero, a od $n = 4$ różnice są dodatnie.'
    state: { wzor: kwadratowy, ile: 7, n: 4 }
  - title: Zawsze w górę
    text: 'Ciąg $a_n = \frac{3n}{n + 2}$ rośnie coraz wolniej, ale każda różnica jest dodatnia – zgodnie z rachunkiem $a_{n+1} - a_n = \frac{6}{(n + 3)(n + 2)} > 0$.'
    focus: roznice
    state: { wzor: ulamek, ile: 8, n: 0 }
  - title: Ani w górę, ani w dół
    text: 'W ciągu $a_n = (-1)^n$ różnice skaczą: $+2, -2, +2, \dots$ – to ciąg niemonotoniczny. Sprawdź przyciskiem ciąg Fibonacciego: jego różnice $0, 1, 1, 2, 3, \dots$ nigdy nie są ujemne, więc jest niemalejący.'
    state: { wzor: naprzemienny, ile: 6, n: 0 }
parts:
  - id: wyrazy
    name: Wyrazy ciągu
    text: 'Punkty $(n, a_n)$ dla kolejnych numerów $n$.'
  - id: roznice
    name: 'Różnice aₙ₊₁ − aₙ'
    text: 'Znak różnicy mówi, czy następny wyraz jest większy (plus), mniejszy (minus), czy taki sam (zero).'
  - id: wyraz
    name: Wybrany wyraz
    text: 'Kliknij punkt albo przesuń suwak $n$ – u góry rachunek ze wzoru.'
```

**Dlaczego nie wolno oceniać monotoniczności tylko po kilku początkowych wyrazach?** Spójrz na ciąg dany wzorem $b_n = n^2 - 7n + 15$:

- dla $n = 1$: $1 - 7 + 15 = 9$, więc $b_1 = 9$,
- dla $n = 2$: $4 - 14 + 15 = 5$, więc $b_2 = 5$,
- dla $n = 3$: $9 - 21 + 15 = 3$, więc $b_3 = 3$.

Po pierwszych trzech wyrazach ($9, 5, 3$) można by przysiąc, że ciąg jest malejący! Ale sprawdźmy dalej: $b_4 = 3$, $b_5 = 5$, $b_6 = 9$! Ciąg zawrócił w górę! Wszystko staje się jasne dopiero po obliczeniu ogólnej różnicy $b_{n+1} - b_n$:

```derivation
title: 'Przykład – Różnica sąsiednich wyrazów ciągu kwadratowego'
task: 'b_{n+1} - b_n \quad \text{dla} \quad b_n = n^2 - 7n + 15'
idea: 'Ciąg rośnie, gdy każdy następny wyraz jest większy od poprzedniego – czyli gdy różnica $b_{n+1} - b_n$ jest dodatnia – a maleje, gdy jest ujemna. Liczymy ją dla dowolnego $n \in \mathbb{N}_+$: wyraz $b_{n+1}$ dostajemy, wstawiając $(n + 1)$ w miejsce każdego $n$.'
steps:
  - text: 'Wstawiamy $(n + 1)$ w miejsce każdego $n$ i odejmujemy cały wzór na $b_n$:'
    eq: 'b_{n+1} - b_n = \left((n + 1)^2 - 7(n + 1) + 15\right) - (n^2 - 7n + 15)'
    op: 'Rozwijamy $(n + 1)^2$ oraz $-7(n + 1)$'
    why: 'Kwadrat sumy: $(n + 1)^2 = (n + 1)(n + 1) = n^2 + 2n + 1$. A $-7$ mnoży oba składniki nawiasu: $-7n - 7$.'
  - eq: 'b_{n+1} - b_n = (n^2 + 2n + 1 - 7n - 7 + 15) - (n^2 - 7n + 15)'
    op: 'Opuszczamy nawiasy'
    why: 'Odejmujemy cały wzór na $b_n$, więc minus przed drugim nawiasem zmienia znak każdego jego składnika: $-n^2 + 7n - 15$.'
  - eq: 'b_{n+1} - b_n = n^2 + 2n + 1 - 7n - 7 + 15 - n^2 + 7n - 15'
    op: 'Redukujemy wyrazy podobne'
    why: 'Pary $n^2$ i $-n^2$, $-7n$ i $+7n$ oraz $+15$ i $-15$ znoszą się do zera, zostaje $2n + 1 - 7$.'
final: 'b_{n+1} - b_n = 2n - 6'
result: 'Dla $n = 1, 2$ różnica $2n - 6$ jest ujemna, dla $n = 3$ wynosi $0$, a dla $n \ge 4$ jest dodatnia – ciąg $(b_n)$ jest **niemonotoniczny**!'
```

Dlatego rzetelny dowód monotoniczności zawsze wymaga obliczenia $a_{n+1} - a_n$ dla ogólnego $n$.

```derivation
title: 'Przykład – Monotoniczność ciągu ułamkowego'
task: 'a_{n+1} - a_n \quad \text{dla} \quad a_n = \frac{3n}{n + 2}'
idea: 'Znak różnicy $a_{n+1} - a_n$ rozstrzyga o monotoniczności: gdy jest dodatnia dla każdego $n \in \mathbb{N}_+$, ciąg rośnie. Najpierw wyznaczamy $a_{n+1}$, potem odejmujemy ułamki tak jak liczby – po sprowadzeniu do wspólnego mianownika.'
steps:
  - label: 'Wyraz następny'
    text: 'W miejsce każdej litery $n$ wstawiamy $(n + 1)$:'
    eq: 'a_{n+1} = \frac{3(n + 1)}{(n + 1) + 2}'
    op: 'Wymnażamy licznik, dodajemy w mianowniku'
    why: 'Nawias wokół $(n + 1)$ jest konieczny: $3$ mnoży całe $n + 1$, więc w liczniku powstaje $3n + 3$. W mianowniku $n + 1 + 2 = n + 3$.'
  - eq: 'a_{n+1} = \frac{3n + 3}{n + 3}'
    op: 'Odejmujemy $a_n$'
  - label: 'Różnica'
    eq: 'a_{n+1} - a_n = \frac{3n + 3}{n + 3} - \frac{3n}{n + 2}'
    op: 'Sprowadzamy oba ułamki do wspólnego mianownika $(n + 3)(n + 2)$'
    why: 'Ułamki odejmujemy przy wspólnym mianowniku – jak $\frac{1}{2} - \frac{1}{3} = \frac{3}{6} - \frac{2}{6}$. Pierwszy rozszerzamy przez $(n + 2)$, drugi przez $(n + 3)$: licznik i mianownik mnożymy przez to samo, więc wartość ułamka się nie zmienia.'
  - eq: 'a_{n+1} - a_n = \frac{(3n + 3)(n + 2) - 3n(n + 3)}{(n + 3)(n + 2)}'
    op: 'Wymnażamy nawiasy w liczniku'
    why: 'Każdy wyraz pierwszego nawiasu razy każdy wyraz drugiego: $(3n + 3)(n + 2) = 3n^2 + 6n + 3n + 6$. Drugi iloczyn odejmujemy w całości: $-3n(n + 3) = -3n^2 - 9n$.'
  - eq: 'a_{n+1} - a_n = \frac{3n^2 + 6n + 3n + 6 - 3n^2 - 9n}{(n + 3)(n + 2)}'
    op: 'Redukujemy wyrazy podobne w liczniku'
    why: 'Składniki $3n^2 - 3n^2$ oraz $6n + 3n - 9n$ znoszą się do zera, więc w liczniku zostaje samo $6$.'
  - eq: 'a_{n+1} - a_n = \frac{6}{(n + 3)(n + 2)}'
    op: 'Badamy znak'
    why: 'Licznik $6 > 0$. Dla $n \ge 1$ oba czynniki mianownika są dodatnie ($n + 3 > 0$ i $n + 2 > 0$), a iloraz liczb dodatnich jest dodatni.'
final: 'a_{n+1} - a_n > 0 \quad \text{dla każdego } n \in \mathbb{N}_+'
result: 'Różnica $a_{n+1} - a_n$ jest dodatnia dla każdego $n \in \mathbb{N}_+$, więc ciąg $(a_n)$ jest **ściśle rosnący**!'
```

## Wielka mapa ciągów: arytmetyczny, geometryczny czy żaden z nich?

W kolejnych lekcjach poznasz dogłębnie dwie najważniejsze rodziny ciągów – **arytmetyczne** i **geometryczne**. Już teraz warto jednak jasno odróżniać je od siebie i pamiętać, że większość ciągów na świecie nie należy do żadnej z tych dwóch rodzin!

| Ciąg | Kolejne wyrazy | Różnice sąsiadów $a_{n+1} - a_n$ | Ilorazy sąsiadów $\frac{a_{n+1}}{a_n}$ | Typ ciągu |
|---|---|---|---|---|
| $a_n = 3n + 1$ | $4,\; 7,\; 10,\; 13,\; 16,\; \dots$ | $3,\; 3,\; 3,\; 3$ (**stałe!**) | $\frac{7}{4},\; \frac{10}{7},\; \dots$ (zmienne) | **ciąg arytmetyczny** (stałe dodawanie) |
| $b_n = 3 \cdot 2^{n-1}$ | $3,\; 6,\; 12,\; 24,\; 48,\; \dots$ | $3,\; 6,\; 12,\; 24$ (zmienne) | $2,\; 2,\; 2,\; 2$ (**stałe!**) | **ciąg geometryczny** (stałe mnożenie) |
| $c_n = n^2$ | $1,\; 4,\; 9,\; 16,\; 25,\; \dots$ | $3,\; 5,\; 7,\; 9$ (zmienne) | $4,\; 2{,}25,\; \dots$ (zmienne) | **ani arytmetyczny, ani geometryczny** |
| ciąg Fibonacciego | $1,\; 1,\; 2,\; 3,\; 5,\; 8,\; \dots$ | $0,\; 1,\; 1,\; 2,\; 3$ (zmienne) | $1,\; 2,\; 1{,}5,\; \dots$ (zmienne) | **ani arytmetyczny, ani geometryczny** |

```callout
kind: zapamietaj
title: Szybki test w 5 sekund
text: 'Jeśli w każdym kroku **dodajesz (lub odejmujesz)** tę samą liczbę – to ciąg **arytmetyczny**. Jeśli w każdym kroku **mnożysz (lub dzielisz)** przez tę samą niezerową liczbę – to ciąg **geometryczny**. Jeśli nie zachodzi żadna z tych dwóch reguł (jak w $n^2$ albo w ciągu Fibonacciego) – ciąg jest innego typu.'
```

## Zadania z rozwiązaniem

```reveal
title: 'Zadanie 1: Który wyraz ma zadaną wartość i czy liczba należy do ciągu?'
prompt: 'Dany jest ciąg o wzorze ogólnym $a_n = n^2 - 5n - 14$. Wyznacz numer wyrazu równego $0$ oraz sprawdź, czy liczba $5$ jest wyrazem tego ciągu.'
hint: 'Ułóż równanie $n^2 - 5n - 14 = 0$, a potem $n^2 - 5n - 14 = 5$. W obu przypadkach sprawdzaj, czy wyznaczone $n$ należy do $\mathbb{N}_+$.'
idea: 'Pytanie „który wyraz jest równy liczbie $k$?” to równanie $a_n = k$ z niewiadomą $n$. Rozwiązanie liczy się tylko wtedy, gdy jest dodatnią liczbą naturalną – bo $n$ to numer wyrazu.'
parts:
  - label: 'a) Wyraz równy $0$'
    task: 'n^2 - 5n - 14 = 0'
    steps:
      - eq: 'n^2 - 5n - 14 = 0'
        op: 'Rozkładamy trójmian na czynniki'
        why: 'Szukamy dwóch liczb o sumie $-5$ i iloczynie $-14$: to $-7$ oraz $2$. Wymnożenie potwierdza rozkład: $(n - 7)(n + 2) = n^2 + 2n - 7n - 14 = n^2 - 5n - 14$.'
      - eq: '(n - 7)(n + 2) = 0'
        op: 'Przyrównujemy każdy czynnik do zera'
        why: 'Iloczyn wynosi zero wtedy i tylko wtedy, gdy co najmniej jeden z czynników jest równy zero.'
      - eq: 'n = 7 \qquad \text{lub} \qquad n = -2'
        op: 'Odrzucamy $n = -2$'
        why: 'Numer wyrazu to dodatnia liczba naturalna – „minus drugi wyraz” nie istnieje, bo $-2 \notin \mathbb{N}_+$.'
    final: 'n = 7, \quad a_7 = 0'
  - label: 'b) Czy $5$ jest wyrazem?'
    task: 'n^2 - 5n - 14 = 5'
    steps:
      - eq: 'n^2 - 5n - 14 = 5'
        op: 'Odejmujemy $5$ od obu stron'
        why: 'Liczba $5$ jest wyrazem ciągu, gdy dla jakiegoś numeru $n$ zachodzi $a_n = 5$. Po prawej ma być $0$ – dopiero wtedy działa wyróżnik.'
      - eq: 'n^2 - 5n - 19 = 0'
        op: 'Liczymy wyróżnik dla $a = 1$, $b = -5$, $c = -19$'
        why: 'Rozwiązania mają postać $\frac{5 \pm \sqrt{\Delta}}{2}$. Żeby były liczbami naturalnymi, $\sqrt{\Delta}$ musi być liczbą całkowitą.'
      - eq: '\Delta = (-5)^2 - 4 \cdot 1 \cdot (-19) = 25 + 76 = 101'
        op: 'Sprawdzamy, czy $\sqrt{101}$ jest liczbą całkowitą'
        why: '$10^2 = 100$, a $11^2 = 121$, więc $\sqrt{101}$ leży między $10$ a $11$ – nie jest całkowity. Rozwiązania są niewymierne, a numer wyrazu musi być liczbą naturalną.'
    final: '\text{brak rozwiązań w } \mathbb{N}_+'
result: 'Wyrazem równym $0$ jest siódmy wyraz ($a_7 = 0$), natomiast liczba $5$ **nie jest** wyrazem tego ciągu.'
```

```reveal
title: 'Zadanie 2: Ile wyrazów ujemnych ma ciąg?'
prompt: 'Ile wyrazów ujemnych ma ciąg określony wzorem $b_n = 3n - 20$?'
hint: 'Rozwiąż nierówność $3n - 20 < 0$ i wypisz wszystkie dodatnie liczby naturalne $n$, które ją spełniają.'
idea: 'Wyrazy ujemne to te, dla których $b_n < 0$. Rozwiązujemy nierówność z niewiadomą $n$, a potem liczymy numery – dodatnie liczby naturalne – które ją spełniają.'
steps:
  - eq: '3n - 20 < 0'
    op: 'Dodajemy $20$ do obu stron'
    why: 'Dodanie tej samej liczby do obu stron nie zmienia kierunku nierówności.'
  - eq: '3n < 20'
    op: 'Dzielimy obie strony przez $3$'
    why: 'Dzielimy przez liczbę dodatnią, więc znak nierówności zostaje. Przy dzieleniu przez liczbę ujemną trzeba by go odwrócić.'
  - eq: 'n < \frac{20}{3}'
    op: 'Wyłączamy całości z ułamka'
    why: '$20 : 3 = 6$ reszty $2$, więc $\frac{20}{3} = 6\frac{2}{3}$. W tej postaci od razu widać największą pasującą liczbę naturalną.'
  - eq: 'n < 6\frac{2}{3}'
    op: 'Wypisujemy dodatnie liczby naturalne mniejsze od $6\frac{2}{3}$'
    why: 'Sprawdzenie na granicy: $b_6 = 3 \cdot 6 - 20 = -2 < 0$, a $b_7 = 3 \cdot 7 - 20 = 1 > 0$.'
final: 'n \in \{1, 2, 3, 4, 5, 6\}'
result: 'Ciąg $(b_n)$ ma dokładnie **$6$ wyrazów ujemnych**.'
```

```reveal
title: 'Zadanie 3: Badanie monotoniczności z definicji'
prompt: 'Zbadaj monotoniczność ciągu określonego wzorem $c_n = 5 - 4n$.'
hint: 'Zapisz wzór na $c_{n+1}$, a następnie oblicz różnicę $c_{n+1} - c_n$.'
idea: 'Monotoniczność rozstrzyga znak różnicy $c_{n+1} - c_n$ dla dowolnego $n$. Wyraz następny dostajemy, wstawiając $(n + 1)$ w miejsce $n$.'
steps:
  - label: 'Wyraz następny'
    eq: 'c_{n+1} = 5 - 4(n + 1)'
    op: 'Wymnażamy nawias przez $-4$'
    why: 'Czynnik $-4$ mnoży oba składniki nawiasu: $-4 \cdot n$ i $-4 \cdot 1$.'
  - eq: 'c_{n+1} = 5 - 4n - 4'
    op: 'Redukujemy wyrazy wolne: $5 - 4 = 1$'
  - eq: 'c_{n+1} = 1 - 4n'
    op: 'Odejmujemy $c_n$'
  - label: 'Różnica'
    eq: 'c_{n+1} - c_n = (1 - 4n) - (5 - 4n)'
    op: 'Opuszczamy nawiasy'
    why: 'Minus przed drugim nawiasem zmienia znak obu składników: $-(5 - 4n) = -5 + 4n$.'
  - eq: 'c_{n+1} - c_n = 1 - 4n - 5 + 4n'
    op: 'Redukujemy wyrazy podobne'
    why: 'Składniki $-4n$ oraz $+4n$ znoszą się, więc różnica w ogóle nie zależy od $n$: $1 - 5 = -4$.'
final: 'c_{n+1} - c_n = -4 < 0'
result: 'Ciąg $(c_n)$ jest **malejący** (a ponieważ różnica jest stała, jest to jednocześnie ciąg arytmetyczny o różnicy $r = -4$).'
```

## Rozpoznaj rodzaj ciągu

```match
title: Połącz ciąg z jego opisem
pairs:
  - { left: '$2,\; 7,\; 12,\; 17,\; 22,\; \dots$', right: 'ciąg arytmetyczny rosnący (stała różnica $+5$)' }
  - { left: '$80,\; 40,\; 20,\; 10,\; 5,\; \dots$', right: 'ciąg geometryczny malejący (stały mnożnik $\frac{1}{2}$)' }
  - { left: '$a_n = (-1)^n \cdot 3$', right: 'ciąg niemonotoniczny (naprzemienny: $-3, 3, -3, 3, \dots$)' }
  - { left: '$a_n = n^2 + 1$', right: 'ciąg rosnący, który nie jest ani arytmetyczny, ani geometryczny' }
  - { left: '$a_n = 9$', right: 'ciąg stały (jednocześnie arytmetyczny o różnicy $0$ i geometryczny o ilorazie $1$)' }
```

## Sprawdź się

```quiz
title: Sprawdź się – ciągi liczbowe i wzór ogólny
questions:
  - question: 'Podczas szukania numeru wyrazu ciągu $a_n$ równego $12$ otrzymano równanie, którego jedynym rozwiązaniem jest $n = \frac{5}{2}$. Jaki stąd płynie wniosek?'
    options:
      - text: 'Liczba $12$ nie jest żadnym wyrazem tego ciągu, ponieważ numer wyrazu musi być dodatnią liczbą naturalną ($n \in \mathbb{N}_+$).'
        correct: true
      - text: 'Liczba $12$ leży w połowie między drugim a trzecim wyrazem, więc jest wyrazem ciągu o numerze $2{,}5$.'
        feedback: 'Ciąg jest określony wyłącznie na liczbach naturalnych dodatnich $1, 2, 3, \dots$ – nie ma wyrazów o numerach ułamkowych.'
      - text: 'Należy zaokrąglić wynik do $n = 3$ i uznać, że $a_3 = 12$.'
        feedback: 'Zaokrąglenie numeru nie sprawi, że wzór da wynik $12$! Skoro $a_n = 12$ tylko dla $n = 2{,}5$, to dla $n = 3$ wartość ciągu będzie inna niż $12$.'
    explanation: 'Dziedziną ciągu jest $\mathbb{N}_+ = \{1, 2, 3, \dots\}$. Brak rozwiązania w $\mathbb{N}_+$ oznacza, że szukana liczba w ogóle nie występuje w tym ciągu.'
  - question: 'Dany jest ciąg o wzorze ogólnym $a_n = (-1)^n \cdot (2n + 1)$. Ile wynosi piąty wyraz tego ciągu ($a_5$)?'
    options:
      - text: '$-11$'
        correct: true
      - text: '$11$'
        feedback: 'Sprawdź znak potęgi $(-1)^5$: wykładnik $5$ jest nieparzysty, więc $(-1)^5 = -1$.'
      - text: '$-9$'
        feedback: 'Sprawdź wartość w nawiasie dla $n = 5$: $2 \cdot 5 + 1 = 11$, a nie $9$.'
      - text: '$-10$'
        feedback: 'Nie zapomnij dodać jedynki w nawiasie: $2 \cdot 5 + 1 = 11$.'
    explanation: |
      Podstawiamy $n = 5$ do wzoru ogólnego:

      $$
      a_5 = (-1)^5 \cdot (2 \cdot 5 + 1)
      $$

      $$
      a_5 = (-1) \cdot 11 = -11
      $$
  - question: 'Ile wyrazów **dodatnich** ma ciąg określony wzorem $a_n = 17 - 4n$?'
    options:
      - text: '$4$'
        correct: true
      - text: '$5$'
        feedback: 'Sprawdź piąty wyraz: $a_5 = 17 - 20$, czyli $-3$ – to już liczba ujemna!'
      - text: '$3$'
        feedback: 'Sprawdź czwarty wyraz: $a_4 = 17 - 16$, czyli $1 > 0$ – czwarty wyraz też jest dodatni.'
      - text: '$17$'
        feedback: 'Nie myl wartości wyrazów z ich numerami – rozwiązujemy nierówność $17 - 4n > 0$ względem $n$.'
    explanation: |
      Rozwiązujemy nierówność $a_n > 0$:

      $$
      17 - 4n > 0
      $$

      $$
      4n < 17
      $$

      $$
      n < 4{,}25
      $$

      Pasujące liczby naturalne dodatnie to $1, 2, 3, 4$ – dokładnie $4$ wyrazy.
  - question: 'Który z poniższych ciągów jest **niemonotoniczny**?'
    options:
      - text: '$c_n = (n - 4)^2$'
        correct: true
      - text: '$a_n = 3n - 10$'
        feedback: 'Różnica $a_{n+1} - a_n = 3 > 0$, więc ten ciąg jest ściśle rosnący (monotoniczny).'
      - text: '$b_n = \frac{10}{n}$'
        feedback: 'Wraz ze wzrostem $n$ mianownik rośnie, a cały ułamek maleje ($10; 5; 3{,}33; 2{,}5; \dots$) – ciąg jest ściśle malejący.'
      - text: '$d_n = 7$'
        feedback: 'Ciąg stały ($7, 7, 7, \dots$) spełnia zarówno warunek ciągu niemalejącego, jak i nierosnącego – zaliczamy go do ciągów monotonicznych.'
    explanation: 'Pierwsze wyrazy ciągu $c_n = (n - 4)^2$ to $9, 4, 1, 0, 1, 4, 9, \dots$ – najpierw maleją, a od piątego wyrazu zaczynają rosnąć, więc ciąg jest niemonotoniczny.'
```

## Podsumowanie

- **Ciąg liczbowy** to funkcja o dziedzinie $\mathbb{N}_+ = \{1, 2, 3, \dots\}$ (ponumerowana lista liczb) – jego wykres tworzą oddzielne punkty, a numer $n$ nie może być ułamkiem, zerem ani liczbą ujemną.
- **Wzór ogólny** $a_n$ pozwala obliczyć dowolny wyraz ciągu (np. tysięczny) bez wypisywania wcześniejszych wyrazów.
- Aby sprawdzić, czy liczba $k$ występuje w ciągu, rozwiązujemy równanie $a_n = k$ i weryfikujemy, czy istnieje rozwiązanie $n \in \mathbb{N}_+$.
- **Monotoniczność** badamy za pomocą ogólnej różnicy $a_{n+1} - a_n$ dla dowolnego $n \in \mathbb{N}_+$ – wypisanie trzech pierwszych wyrazów nie wystarcza, bo ciąg może zawrócić!
- W ciągach **arytmetycznych** stała jest różnica kolejnych wyrazów, w **geometrycznych** – ich iloraz, a ciągi takie jak $a_n = n^2$ czy ciąg Fibonacciego nie należą do żadnej z tych dwóch rodzin.
