---
title: "Równania kwadratowe, nierówności liniowe i układy równań"
requirements: ["II.5", "II.6"]
minutes: 45
status: szkic
goals:
  - 'rozwiążesz nierówności liniowe z jedną niewiadomą, pamiętając o odwracaniu znaku przy dzieleniu przez liczbę ujemną, i zapiszesz wynik jako przedział,'
  - 'rozwiążesz niepełne równania kwadratowe szybkimi metodami bez liczenia delty oraz pełne równania kwadratowe z użyciem wyróżnika Δ,'
  - 'rozwiążesz układ dwóch równań liniowych metodą podstawiania lub przeciwnych współczynników oraz odróżnisz układ oznaczony, nieoznaczony i sprzeczny.'
keywords: [nierówność liniowa, równanie kwadratowe, wyróżnik delta, układ równań, metoda podstawiania, metoda przeciwnych współczynników]
---

## Trzy codzienne zagadki, trzy narzędzia algebry

Spójrz na trzy zupełnie zwyczajne sytuacje z życia:
1. Masz w portfelu $80\ \text{zł}$. Chcesz kupić bilet na koncert za $32\ \text{zł}$ oraz kilka paczek przekąsek po $6\ \text{zł}$. Ile maksymalnie paczek możesz kupić? To prowadzi do **nierówności liniowej**: $32 + 6x \le 80$.
2. Chcesz ogrodzić prostokątną rabatę o powierzchni $24\ \text{m}^2$, przy czym jeden jej bok ma być o $2\ \text{m}$ dłuższy od drugiego. To prowadzi do **równania kwadratowego**: $x(x + 2) = 24$.
3. Kupujesz w kinie $2$ bilety normalne i $3$ ulgowe za $104\ \text{zł}$, a tydzień później $1$ normalny i $2$ ulgowe za $60\ \text{zł}$. Ile kosztuje każdy rodzaj biletu? To prowadzi do **układu dwóch równań liniowych**.

W tej lekcji opanujesz wszystkie trzy narzędzia w przejrzysty, uporządkowany sposób – tak, żeby w zadaniach natychmiast widzieć, po którą metodę sięgnąć.

```callout
kind: wskazowka
title: Potrzebujesz szybkiej rozgrzewki z nawiasami, ułamkami albo pierwiastkami?
text: 'Rozwiązywanie równań i układów często wymaga sprawnego mnożenia nawiasów, skracania ułamków i liczenia pierwiastków z delty. W razie potrzeby zajrzyj najpierw na minutę do lekcji [Nawiasy, kolejność działań i ułamki bez paniki](/lekcja/pp2027-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc) lub [Potęgi, pierwiastki i łączenie wszystkiego w jednym wzorze](/lekcja/pp2027-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki).'
```

## Nierówności liniowe i zasada odwróconego znaku

Nierówność liniową (taką, w której niewiadoma $x$ występuje najwyżej w pierwszej potędze) rozwiązujemy niemal identycznie jak równanie: przenosimy wyrazy z $x$ na jedną stronę, liczby na drugą, a na końcu dzielimy przez współczynnik przy $x$.

Jest jednak **jedna kluczowa różnica**: gdy mnożysz lub dzielisz obie strony nierówności przez **liczbę ujemną**, znak nierówności **odwraca się w przeciwną stronę**!

Dlaczego tak się dzieje? Sprawdź to na najprostszym przykładzie liczbowym:
$$
2 < 5
$$
Pomnóż teraz obie strony przez $-1$. Po lewej dostajesz $-2$, po prawej $-5$. Która z tych liczb leży bardziej na prawo na osi liczbowej? Oczywiście $-2$! Zatem:
$$
-2 > -5
$$
Mnożenie przez liczbę ujemną działa jak lustrzane odbicie całej osi liczbowej wokół zera – to, co było bardziej na lewo, ląduje bardziej na prawo!

### Przykład z zapisem odpowiedzi jako przedziału
Rozwiążmy nierówność $5 - 3x \le 17$:
1. Odejmujemy $5$ od obu stron (dodawanie i odejmowanie nigdy nie zmienia znaku nierówności):
   $$-3x \le 12$$
2. Dzielimy obie strony przez **ujemną** liczbę $-3$, więc znak $\le$ odwraca się na $\ge$:
   $$x \ge -4$$
3. Zapisujemy zbiór rozwiązań w postaci przedziału:
   $$x \in \langle -4; +\infty)$$

```callout
kind: uwaga
title: Nie odwracaj znaku przy dzieleniu przez liczbę dodatnią!
text: 'Jeśli dostajesz nierówność $3x \le -12$, to dzielisz przez **dodatnią** trójkę (to, że po prawej stronie stoi $-12$, nic nie zmienia!). Znak zostaje ten sam: $x \le -4$. O odwróceniu znaku decyduje wyłącznie znak liczby, przez którą **mnożysz lub dzielisz**.'
```

## Równania kwadratowe: najpierw sprytne skróty, potem wyróżnik Δ

Równanie kwadratowe w postaci ogólnej wygląda tak:

$$
ax^2 + bx + c = 0 \qquad (\text{gdzie } a \neq 0)
$$

Zanim bez zastanowienia zaczniesz liczyć deltę, spójrz przez dwie sekundy na równanie. Jeśli brakuje w nim wyrazu wolnego ($c = 0$) albo wyrazu z $x$ ($b = 0$), masz do czynienia z **równaniem niepełnym**, które rozwiązuje się w 5 sekund bez żadnych wzorów!

### Dwa sprytne skróty dla równań niepełnych

1. **Brak liczby wolnej ($ax^2 + bx = 0$): wyłącz $x$ przed nawias!**
   Przykład: $3x^2 - 12x = 0$.
   Wyłączamy wspólny czynnik $3x$:
   $$
   3x(x - 4) = 0
   $$
   Kiedy iloczyn dwóch liczb jest równy zero? Wtedy i tylko wtedy, gdy **przynajmniej jeden z czynników jest zerem**:
   $$
   3x = 0 \quad \text{lub} \quad x - 4 = 0 \qquad \Longrightarrow \qquad x = 0 \quad \text{lub} \quad x = 4
   $$

```callout
kind: uwaga
title: Nigdy nie dziel równania przez x!
text: 'Jeśli w równaniu $3x^2 - 12x = 0$ podzielisz obie strony przez $x$, otrzymasz $3x - 12 = 0$, czyli samo $x = 4$. Bezpowrotnie zgubisz wtedy drugie rozwiązanie $x = 0$ (bo dzieląc przez $x$, po cichu zakładasz, że $x \neq 0$)! Zamiast dzielić – **wyłączaj przed nawias**.'
```

2. **Brak wyrazu z $x$ ($ax^2 + c = 0$): przenieś liczbę lub użyj wzoru $a^2 - b^2$!**
   - Przykład A: $x^2 - 9 = 0 \iff (x - 3)(x + 3) = 0 \iff x = -3 \text{ lub } x = 3$.
     (Można też zapisać $x^2 = 9$, ale pamiętaj o **obu** rozwiązaniach: $-3$ oraz $3$, bo $(-3)^2 = 9$!)
   - Przykład B: $2x^2 + 8 = 0 \iff 2x^2 = -8 \iff x^2 = -4$. Kwadrat żadnej liczby rzeczywistej nie jest ujemny, więc to równanie **nie ma rozwiązań rzeczywistych** ($x \in \emptyset$).

### Pełne równanie kwadratowe i wyróżnik Δ

Gdy wszystkie trzy współczynniki $a, b, c$ są różne od zera, na scenę wchodzi **wyróżnik równania kwadratowego** oznaczany grecką literą **delta** ($\Delta$):

$$
\Delta = b^2 - 4ac
$$

Dlaczego $\Delta$ decyduje o liczbie rozwiązań? Ponieważ we wzorze na $x$ pojawia się **$\sqrt{\Delta}$**:
- gdy $\Delta > 0$, pierwiastek istnieje i jest dodatni – dostajemy dwa różne rozwiązania (z plusem i z minusem przed $\sqrt{\Delta}$),
- gdy $\Delta = 0$, mamy $\sqrt{0} = 0$, więc plus i minus dają ten sam wynik – jedno rozwiązanie,
- gdy $\Delta < 0$, pierwiastek kwadratowy z liczby ujemnej nie istnieje w liczbach rzeczywistych – brak rozwiązań!

| wartość wyróżnika Δ | liczba rozwiązań w R | wzory na rozwiązania |
|---|---|---|
| $\Delta > 0$ | dwa różne rozwiązania | $x_1 = \frac{-b - \sqrt{\Delta}}{2a}, \quad x_2 = \frac{-b + \sqrt{\Delta}}{2a}$ |
| $\Delta = 0$ | jedno rozwiązanie (podwójne) | $x_0 = \frac{-b}{2a}$ |
| $\Delta < 0$ | brak rozwiązań rzeczywistych | $x \in \emptyset$ |

```steps
title: 'Przykład krok po kroku: rozwiąż równanie 2x² − 5x − 3 = 0'
steps:
  - icon: 1️⃣
    title: Wypisz współczynniki wraz ze znakami
    text: 'Upewnij się, że po prawej stronie stoi zero. Odczytujemy: $a = 2$, $b = -5$, $c = -3$. Nie gub minusów przy $b$ i $c$!'
  - icon: 2️⃣
    title: Oblicz wyróżnik Δ = b² − 4ac
    text: 'Podstaw liczby ujemne w nawiasach: $\Delta = (-5)^2 - 4 \cdot 2 \cdot (-3) = 25 - (-24) = 25 + 24 = 49$. Ponieważ $\Delta > 0$, równanie ma dwa rozwiązania, a $\sqrt{\Delta} = \sqrt{49} = 7$.'
  - icon: 3️⃣
    title: Podstaw do wzorów na x₁ i x₂
    text: 'Uwaga: skoro $b = -5$, to $-b = -(-5) = +5$! Liczymy: $x_1 = \frac{5 - 7}{2 \cdot 2} = \frac{-2}{4} = -\frac{1}{2}$ oraz $x_2 = \frac{5 + 7}{4} = \frac{12}{4} = 3$.'
done: Odpowiedź to x = −½ lub x = 3!
```

## Układy dwóch równań liniowych

Układ dwóch równań z dwiema niewiadomymi $x$ i $y$ to po prostu dwa warunki, które muszą być spełnione **jednocześnie**. Najwygodniej rozwiązywać go jedną z dwóch klasycznych metod:

### 1. Metoda podstawiania
Wybieraj ją wtedy, gdy przy którejś niewiadomej stoi sam współczynnik $1$ albo $-1$ (łatwo ją wyznaczyć bez ułamków!).

Rozwiążmy układ:
$$
\begin{cases}
x + 2y = 7 \\
3x - y = 7
\end{cases}
$$
Z pierwszego równania wyznaczamy $x = 7 - 2y$ i wstawiamy w miejsce $x$ w drugim równaniu:
$$
3(7 - 2y) - y = 7 \implies 21 - 6y - y = 7 \implies -7y = -14 \implies y = 2
$$
Wracamy do wzoru na $x$: $x = 7 - 2 \cdot 2 = 3$. Rozwiązanie to para $(x, y) = (3, 2)$.

### 2. Metoda przeciwnych współczynników
Wybieraj ją wtedy, gdy przy jednej z niewiadomych łatwo uzyskać liczby przeciwne (np. $+2y$ i $-2y$). Po dodaniu równań stronami ta niewiadoma natychmiast znika!

Rozwiążmy układ:
$$
\begin{cases}
2x + 3y = 13 \\
5x - 3y = 8
\end{cases}
$$
Przy $y$ mamy już $+3y$ oraz $-3y$! Dodajemy oba równania stronami:
$$
(2x + 5x) + (3y - 3y) = 13 + 8 \implies 7x = 21 \implies x = 3
$$
Podstawiamy $x = 3$ do pierwszego równania: $2 \cdot 3 + 3y = 13 \implies 3y = 7 \implies y = \frac{7}{3}$. Gdyby przeciwne współczynniki nie były gotowe od razu, wystarczy pomnożyć jedno (lub oba) równania przez odpowiednią liczbę różną od zera.

### Trzy możliwe zakończenia układu równań

Każde równanie liniowe z dwiema niewiadomymi opisuje **prostą** w układzie współrzędnych. Dlatego dla układu dwóch takich równań możliwe są dokładnie trzy sytuacje:

| rodzaj układu | co wychodzi w rachunkach? | liczba rozwiązań | obraz geometryczny dwóch prostych |
|---|---|---|---|
| **oznaczony** | konkretna para liczb, np. $x = 3, y = 2$ | dokładnie **jedna** para $(x, y)$ | proste przecinają się w jednym punkcie |
| **nieoznaczony** | równość zawsze prawdziwa (tożsamość), np. $0 = 0$ | **nieskończenie wiele** par | obie proste całkowicie się pokrywają |
| **sprzeczny** | równość fałszywa, np. $0 = 5$ | **brak** rozwiązań ($\emptyset$) | proste są równoległe i rozłączne |

## Ćwiczenia praktyczne

```match
title: Dobierz najszybszą metodę do równania lub układu
pairs:
  - { left: '$5x^2 - 15x = 0$', right: 'Wyłączenie 5x przed nawias (bez delty)' }
  - { left: '$4x^2 - 25 = 0$', right: 'Wzór na różnicę kwadratów (2x − 5)(2x + 5) = 0' }
  - { left: '$x^2 - 3x - 10 = 0$', right: 'Obliczenie wyróżnika Δ = b² − 4ac' }
  - { left: '$x + 4y = 9$ oraz $3x - 2y = 5$', right: 'Metoda podstawiania (wyznacz x z pierwszego równania)' }
  - { left: '$4x + 5y = 11$ oraz $2x - 5y = 1$', right: 'Metoda przeciwnych współczynników (dodaj stronami)' }
```

```reveal
title: 'Zadanie 1: Nierówność liniowa z nawiasem'
prompt: 'Rozwiąż nierówność $2(x - 3) \ge 5x + 3$ i zapisz zbiór rozwiązań w postaci przedziału.'
hint: 'Najpierw wymnóż nawias po lewej stronie, potem zbierz $x$ po lewej, a liczby po prawej. Uważaj na znak liczby, przez którą dzielisz na końcu!'
answer: 'Mnożymy nawias: $2x - 6 \ge 5x + 3$. Przenosimy $5x$ na lewo i $-6$ na prawo: $2x - 5x \ge 3 + 6$, czyli $-3x \ge 9$. Dzielimy obie strony przez ujemną liczbę $-3$, odwracając znak nierówności: $x \le -3$. W postaci przedziału: **$x \in (-\infty; -3\rangle$**.'
```

```reveal
title: 'Zadanie 2: Równanie kwadratowe o wymiarach rabaty ze wstępu'
prompt: 'Rozwiąż równanie z zagadki ze wstępu: $x(x + 2) = 24$, pamiętając, że $x$ oznacza długość boku prostokąta w metrach.'
hint: 'Wymnóż nawias, przenieś $24$ na lewą stronę, policz $\Delta$ i na końcu sprawdź, które z rozwiązań ma sens geometryczny!'
answer: 'Otrzymujemy $x^2 + 2x - 24 = 0$, więc $a = 1, b = 2, c = -24$. Wyróżnik: $\Delta = 2^2 - 4 \cdot 1 \cdot (-24) = 4 + 96 = 100$, stąd $\sqrt{\Delta} = 10$. Liczymy pierwiastki: $x_1 = \frac{-2 - 10}{2} = -6$ oraz $x_2 = \frac{-2 + 10}{2} = 4$. Ponieważ długość boku musi być dodatnia ($x > 0$), odrzucamy $-6$. Rabata ma wymiary **$4\ \text{m}$ na $6\ \text{m}$** ($4 \cdot 6 = 24\ \text{m}^2$).'
```

```reveal
title: 'Zadanie 3: Ceny biletów w kinie (układ równań)'
prompt: 'Rozwiąż zagadkę kinową ze wstępu: za $2$ bilety normalne ($x$) i $3$ ulgowe ($y$) zapłacono $104\ \text{zł}$, a za $1$ normalny i $2$ ulgowe $60\ \text{zł}$. Oblicz cenę każdego biletu.'
hint: 'Zapisz układ $\begin{cases} 2x + 3y = 104 \\ x + 2y = 60 \end{cases}$ i użyj metody podstawiania (wyznacz $x$ z drugiego równania) albo pomnóż drugie równanie przez $-2$.'
answer: 'Z drugiego równania mamy $x = 60 - 2y$. Wstawiamy do pierwszego: $2(60 - 2y) + 3y = 104 \implies 120 - 4y + 3y = 104 \implies -y = -16 \implies y = 16$. Wówczas $x = 60 - 2 \cdot 16 = 28$. Bilet normalny kosztuje **$28\ \text{zł}$**, a bilet ulgowy **$16\ \text{zł}$**. Szybkie sprawdzenie: $2 \cdot 28 + 3 \cdot 16 = 56 + 48 = 104\ \text{zł}$ – zgadza się!'
```

## Sprawdź się

```quiz
title: Sprawdź się – równania, nierówności i układy
questions:
  - question: 'Jakim przedziałem jest zbiór rozwiązań nierówności $4 - 2x < 10$?'
    options:
      - text: '$(-3; +\infty)$'
        correct: true
      - text: '$(-\infty; -3)$'
        feedback: 'Z $-2x < 6$ po podzieleniu przez ujemną liczbę $-2$ znak nierówności się odwraca: $x > -3$, czyli $(-3; +\infty)$.'
      - text: '$\langle -3; +\infty)$'
        feedback: 'W nierówności stoi ostry znak $<$, więc kraniec $-3$ musi mieć nawias okrągły.'
      - text: '$(3; +\infty)$'
        feedback: 'Sprawdź przenoszenie czwórki: $10 - 4 = 6$, a $6 : (-2) = -3$.'
  - question: 'Jakie rozwiązania ma równanie $2x^2 - 10x = 0$?'
    options:
      - text: '$x = 0$ lub $x = 5$'
        correct: true
      - text: 'Tylko $x = 5$'
        feedback: 'Nie dziel równania przez $x$! Po wyłączeniu $2x(x - 5) = 0$ widać też rozwiązanie $x = 0$.'
      - text: '$x = -5$ lub $x = 5$'
        feedback: 'Dla $x = -5$ mamy $2 \cdot 25 - 10 \cdot (-5) = 50 + 50 = 100 \neq 0$.'
      - text: 'Brak rozwiązań.'
        feedback: 'Równanie $ax^2 + bx = 0$ zawsze ma co najmniej jedno rozwiązanie równe $0$.'
  - question: 'Ile rozwiązań rzeczywistych ma równanie $x^2 - 4x + 5 = 0$?'
    options:
      - text: 'Zero (brak rozwiązań rzeczywistych).'
        correct: true
      - text: 'Jedno rozwiązanie.'
        feedback: 'Policz wyróżnik: $\Delta = (-4)^2 - 4 \cdot 1 \cdot 5 = 16 - 20 = -4 < 0$. Ujemna delta oznacza brak rozwiązań w $\mathbb{R}$.'
      - text: 'Dwa rozwiązania.'
        feedback: 'Zwróć uwagę na znak plus przy piątce: $\Delta = 16 - 20 = -4 < 0$, więc nie można wyciągnąć pierwiastka.'
  - question: 'Ile wynosi wyróżnik $\Delta$ równania $3x^2 - 2x - 1 = 0$?'
    options:
      - text: '$16$'
        correct: true
      - text: '$-8$'
        feedback: 'Uważaj na minus przy $c = -1$: $\Delta = (-2)^2 - 4 \cdot 3 \cdot (-1) = 4 - (-12) = 4 + 12 = 16$.'
      - text: '$-16$'
        feedback: 'Kwadrat liczby $-2$ to $+4$, a $-4 \cdot 3 \cdot (-1) = +12$. Suma to $16$.'
  - question: 'Podczas rozwiązywania układu dwóch równań liniowych wszystkie niewiadome się skróciły i otrzymano równość $0 = 9$. Co to oznacza?'
    options:
      - text: 'Układ jest sprzeczny i nie ma żadnych rozwiązań.'
        correct: true
      - text: 'Układ jest nieoznaczony i ma nieskończenie wiele rozwiązań.'
        feedback: 'Układ nieoznaczony daje równość prawdziwą ($0 = 0$). Tutaj mamy fałsz ($0 = 9$), więc układ jest sprzeczny.'
      - text: 'Jednym z rozwiązań jest $x = 0, y = 9$.'
        feedback: 'Fałszywa równość oznacza, że żadna para liczb nie spełnia obu równań jednocześnie.'
```

## Podsumowanie

- W **nierówności liniowej** mnożenie lub dzielenie obu stron przez **liczbę ujemną zawsze odwraca znak nierówności**, a wynik najczęściej zapisujemy w postaci przedziału liczbowego.
- Niepełne równania kwadratowe rozwiązuj bez delty: w $ax^2 + bx = 0$ wyłącz $x$ przed nawias (nigdy nie dziel przez $x$!), a w $ax^2 - c = 0$ użyj wzoru na różnicę kwadratów.
- W pełnym równaniu $ax^2 + bx + c = 0$ oblicz wyróżnik $\Delta = b^2 - 4ac$: dla $\Delta > 0$ są dwa rozwiązania, dla $\Delta = 0$ jedno, a dla $\Delta < 0$ brak rozwiązań w $\mathbb{R}$.
- Układy dwóch równań liniowych rozwiązujemy metodą **podstawiania** (wygodna przy współczynniku $1$ lub $-1$) albo **przeciwnych współczynników** (dodawanie równań stronami).
- Układ może być **oznaczony** (jedno rozwiązanie), **nieoznaczony** ($0 = 0$, nieskończenie wiele rozwiązań) lub **sprzeczny** (fałsz typu $0 = 5$, brak rozwiązań).
