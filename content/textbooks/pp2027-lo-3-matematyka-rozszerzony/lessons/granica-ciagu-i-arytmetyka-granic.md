---
title: 'Granica ciągu i arytmetyka granic: dlaczego 1/n dąży do zera i jak opanować symbole nieoznaczone?'
requirements: ["III.1"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz intuicyjnie i za pomocą odległości na osi liczbowej, czym jest granica ciągu oraz dlaczego $\lim_{n \to \infty}\frac{1}{n} = 0$ i $\lim_{n \to \infty}\sqrt[n]{a} = 1$ dla każdego $a > 0$,
  - zastosujesz twierdzenia o granicy sumy, różnicy, iloczynu i ilorazu ciągów zbieżnych oraz sprawdzisz konieczne założenia tych twierdzeń,
  - opanujesz symbol nieoznaczony $\left[\frac{\infty}{\infty}\right]$ w ilorazach wielomianów i wyrażeń z potęgami przez wyłączanie czynnika dominującego,
  - opanujesz symbol nieoznaczony $\left[\infty - \infty\right]$ z pierwiastkami kwadratowymi przez mnożenie przez sprzężenie.
keywords: [granica ciągu, ciąg zbieżny, ciąg rozbieżny, granica 1/n, pierwiastek n-tego stopnia, arytmetyka granic, symbol nieoznaczony, wyłączanie najwyższej potęgi, sprzężenie]
---

## Czy nieskończenie wiele kroków pozwala zbliżyć się dowolnie blisko do celu?

Wyobraź sobie dzbanek mieszczący dokładnie $1\text{ litr}$ wody. Rozlewasz tę wodę po równo do $n$ jednakowych szklanek, więc w każdej szklance znajduje się $a_n = \frac{1}{n}\text{ litra}$ wody. Przyjrzyj się porcji w pojedynczej szklance, gdy liczba szklanek gwałtownie rośnie:
- dla $n = 10$ szklanek w każdej jest $0{,}1\text{ l}$,
- dla $n = 1000$ szklanek w każdej jest $0{,}001\text{ l}$,
- dla $n = 1\,000\,000$ szklanek w każdej jest $0{,}000001\text{ l}$.

Czy dla jakiejkolwiek liczby naturalnej $n$ szklanka będzie całkowicie pusta, czyli $\frac{1}{n} = 0$? Nie – dla każdego skończonego $n$ liczba $\frac{1}{n}$ pozostaje ściśle dodatnia! A jednak, gdyby ktoś poprosił: „spraw, aby w każdej szklance było mniej niż jedna dziesięciotysięczna litra”, wystarczy wziąć więcej niż $10\,000$ szklanek i warunek będzie spełniony dla każdego kolejnego $n$. Dokładnie na tym polega **granica ciągu**: wyrazy nie muszą nigdy dotknąć liczby docelowej $g$, lecz począwszy od pewnego numeru muszą mieścić się dowolnie blisko niej.

Po co matematycy w ogóle wymyślili pojęcie granicy? Zwykła algebra pozwala policzyć $a_{100}$ albo $a_{1\,000\,000}$, ale sama nie potrafi opisać **stanu docelowego nieskończonego procesu** – na przykład temperatury stygnącej kawy po bardzo długim czasie, pola figury o zakrzywionym brzegu przybliżanej coraz drobniejszymi prostokątami albo wartości sumy nieskończenie wielu składników. Granica ciągu otwiera drzwi do całej analizy matematycznej.

```recap
title: Zanim zaczniesz – przypomnij sobie odległość, pierwiastki i wzory skróconego mnożenia
prompt: Wybierz kartę, aby odświeżyć trzy narzędzia z poziomu podstawowego, które dziś użyjemy w definicji i rachunku granic.
tabs:
  - label: Wartość bezwzględna jako odległość
    text: 'Liczba $\lvert a_n - g \rvert$ oznacza dokładną odległość między liczbą $a_n$ a liczbą $g$ na osi liczbowej. Nierówność $\lvert a_n - g \rvert < \varepsilon$ znaczy dokładnie tyle, że wyraz $a_n$ leży w przedziale $(g - \varepsilon, g + \varepsilon)$.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/wartosc-bezwzgledna-jako-odleglosc
    linkLabel: Wróć do wartości bezwzględnej jako odległości
  - label: Potęgi o wykładnikach wymiernych i pierwiastki
    text: 'Dla dowolnej liczby dodatniej $a > 0$ i liczby naturalnej $n \ge 2$ pierwiastek $n$-tego stopnia można zapisać jako potęgę o wykładniku ułamkowym: $\sqrt[n]{a} = a^{\frac{1}{n}}$. Ponadto dla każdego $a > 0$ zachodzi $a^0 = 1$.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/potegi-i-pierwiastki
    linkLabel: Wróć do potęg i pierwiastków
  - label: Wzór na różnicę kwadratów
    text: 'Tożsamość $(A - B)(A + B) = A^2 - B^2$ pozwala usuwać różnicę pierwiastków kwadratowych: $(\sqrt{X} - \sqrt{Y})(\sqrt{X} + \sqrt{Y}) = X - Y$.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Wróć do wzorów skróconego mnożenia
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Wartość bezwzględna mierzy bliskość wyrazów do granicy, zapis $\sqrt[n]{a} = a^{\frac{1}{n}}$ tłumaczy granicę $\lim_{n \to \infty}\sqrt[n]{a} = 1$, a wzór na różnicę kwadratów pozwala obliczać trudne granice typu $\sqrt{n^2 + 6n} - n$.'
```

## Co znaczy, że ciąg ma granicę? Granice ciągów elementarnych

```scene
model: matematyka/szereg-geometryczny-kwadrat
title: 'Pas tolerancji wokół granicy'
caption: 'Punkty (n, aₙ) i pas (g − ε; g + ε). Scena sama znajduje n₀ – numer, od którego wszystkie dalsze wyrazy leżą w pasie (sprawdza tysiące wyrazów, także poza rysunkiem). Z prawej te same wyrazy na jednej osi.'
height: 460
params: { tryb: granica }
controls:
  - id: ciag
    label: Ciąg
    type: choice
    value: '1/n'
    options:
      - { value: '1/n', label: '1/n' }
      - { value: sprzezenie, label: '√(n² + 6n) − n' }
      - { value: pierwiastek, label: 'ⁿ√0,001' }
      - { value: naprzemienny, label: '(−1)ⁿ' }
  - { id: eps, label: 'Tolerancja ε', type: slider, min: 0.05, max: 1, step: 0.05, value: 0.2 }
steps:
  - title: Szklanki coraz mniej pełne
    text: 'Wyrazy $a_n = \frac{1}{n}$ opadają ku zeru, ale żaden punkt nie leży na osi: $\frac{1}{n} > 0$ dla każdego $n$.'
    focus: wyrazy
    state: { ciag: '1/n', eps: 0.2 }
  - title: Pas o promieniu ε
    text: 'Wokół $g = 0$ rysujemy pas o promieniu $\varepsilon = 0{,}2$. Wyraz $a_5 = 0{,}2$ jeszcze w nim nie jest (nierówność jest ostra), ale od $n_0 = 6$ wszystkie są w środku, bo $\frac{1}{n} < 0{,}2 \iff n > 5$.'
    focus: pas
    state: { ciag: '1/n', eps: 0.2 }
  - title: Węższy pas – dalsze n₀
    text: 'Dla $\varepsilon = 0{,}05$ trzeba dojść do $n_0 = 21$, bo $n > \frac{1}{0{,}05} = 20$. Pas można zwęzić dowolnie – zawsze znajdzie się $n_0$. To właśnie znaczy $\lim_{n \to \infty} \frac{1}{n} = 0$.'
    focus: n0
    state: { ciag: '1/n', eps: 0.05 }
  - title: Granica to nie zawsze zero
    text: 'Wyrazy $w_n = \sqrt{n^2 + 6n} - n$ rosną ku $3$, a nie ku $0$. Dla $\varepsilon = 0{,}5$ wszystkie są w pasie od $n_0 = 7$, dla $\varepsilon = 0{,}2$ – dopiero od $n_0 = 20$.'
    state: { ciag: sprzezenie, eps: 0.5 }
  - title: Ciąg bez granicy
    text: 'Wyrazy $(-1)^n$ skaczą między $-1$ a $1$. Pas o promieniu $0{,}5$ wokół $g = 1$ łapie tylko wyrazy parzyste. Przeciągnij uchwyt na prawym końcu linii $g$ – żadne położenie nie pomieści naraz $-1$ i $1$.'
    state: { ciag: naprzemienny, eps: 0.5, g: 1 }
  - title: Twoja kolej
    text: 'Wyrazy $\sqrt[n]{0{,}001}$ zbliżają się do $1$ bardzo powoli: dla $\varepsilon = 0{,}1$ potrzeba aż $n_0 = 66$. Zmieniaj $\varepsilon$ i przewiduj, czy $n_0$ wzrośnie, czy zmaleje.'
    state: { ciag: pierwiastek, eps: 0.1 }
parts:
  - id: wyrazy
    name: Wyrazy ciągu
    text: 'Punkty $(n, a_n)$. Od $n_0$ są zielone – leżą w pasie i już z niego nie wychodzą.'
  - id: pas
    name: 'Pas (g − ε; g + ε)'
    text: 'Zbiór liczb odległych od $g$ o mniej niż $\varepsilon$: $\lvert a_n - g \rvert < \varepsilon$.'
  - id: granica
    name: Granica g
    text: 'Liczba, wokół której gromadzą się wyrazy. Wyrazy nie muszą jej nigdy osiągnąć.'
  - id: n0
    name: Numer n₀
    text: 'Od tego numeru wszystkie wyrazy leżą w pasie. Im mniejsze $\varepsilon$, tym dalej trzeba sięgnąć.'
  - id: os
    name: Wyrazy na jednej osi
    text: 'Rzut wszystkich wyrazów na oś wartości: kreski gęstnieją przy granicy.'
```

Ujmijmy intuicję ze szklankami precyzyjnie. Mówimy, że liczba rzeczywista $g$ jest **granicą ciągu** $(a_n)$ przy $n$ dążącym do nieskończoności – i zapisujemy $\lim_{n \to \infty} a_n = g$ – jeżeli dla **każdej** dowolnie małej dodatniej tolerancji $\varepsilon > 0$ istnieje taki numer początkowy $n_0 \in \mathbb{N}_+$, że wszystkie wyrazy ciągu o indeksach $n \ge n_0$ leżą w odległości mniejszej niż $\varepsilon$ od liczby $g$, czyli spełniają nierówność $\lvert a_n - g \rvert < \varepsilon$.

Sprawdźmy to najpierw dla $a_n = \frac{1}{n}$ oraz $g = 0$. Odległość wyrazu $a_n$ od zera wynosi $\left\lvert \frac{1}{n} - 0 \right\rvert = \frac{1}{n}$. Kiedy zachodzi nierówność $\frac{1}{n} < \varepsilon$? Po pomnożeniu przez dodatnie liczby $n$ oraz $\frac{1}{\varepsilon}$ otrzymujemy równoważny warunek $n > \frac{1}{\varepsilon}$. Niezależnie od tego, jak mikroskopijną liczbę $\varepsilon > 0$ wybierze druga osoba (np. $\varepsilon = 0{,}00001$), wystarczy wskazać dowolny indeks $n > \frac{1}{\varepsilon}$ (tu $n > 100\,000$), a **każdy** wyraz o większym numerze będzie bliżej zera niż $\varepsilon$. Stąd bezdyskusyjnie wynika równość $\lim_{n \to \infty} \frac{1}{n} = 0$.

A co się dzieje z drugim kluczowym ciągiem z podstawy programowej: $b_n = \sqrt[n]{a}$ dla ustalonej stałej dodatniej $a > 0$? Zamiast wierzyć na słowo, sprawdź wartości liczbowe zarówno dla bardzo dużej liczby $a = 1000$, jak i dla bardzo małego ułamka $a = 0{,}001$:

| Indeks $n$ | $\sqrt[n]{1000}$ | $\sqrt[n]{0{,}001}$ |
|---|---|---|
| $n = 1$ | $1000$ | $0{,}001$ |
| $n = 3$ | $10$ | $0{,}1$ |
| $n = 10$ | $1{,}9953$ | $0{,}5012$ |
| $n = 100$ | $1{,}0715$ | $0{,}9333$ |
| $n = 1000$ | $1{,}0069$ | $0{,}9931$ |

Widzisz ten niezwykły efekt? Zarówno wielka liczba $1000$, jak i maleńki ułamek $0{,}001$ pod wpływem coraz wyższego stopnia pierwiastka są ściągane wprost do **jedynki**! Intuicyjnie tłumaczy to zapis potęgowy: $\sqrt[n]{a} = a^{\frac{1}{n}}$. Gdy $n$ rośnie do nieskończoności, wykładnik $\frac{1}{n}$ dąży do zera, a każda dodatnia liczba $a$ podniesiona do potęgi zerowej daje $a^0 = 1$. Pamiętaj jednak o ważnym warunku: liczba $a$ pod pierwiastkiem musi być **stałą dodatnią** ($a > 0$). Gdyby $a = 0$, mielibyśmy $\sqrt[n]{0} = 0$, więc granica wynosiłaby $0$, a nie $1$; dla $a < 0$ pierwiastki parzystego stopnia w ogóle nie istnieją w liczbach rzeczywistych.

```callout
kind: definicja
title: Ciągi zbieżne, rozbieżne i podstawowe granice elementarne
text: |
  Ciąg mający granicę właściwą (skończoną liczbę $g \in \mathbb{R}$) nazywamy **ciągiem zbieżnym**. Ciąg, który nie ma granicy właściwej (dąży do $+\infty$, dąży do $-\infty$ albo oscyluje bez granicy, jak $a_n = (-1)^n$), nazywamy **ciągiem rozbieżnym**.

  Najważniejsze granice bazowe, z których budujemy wszystkie dalsze rachunki:
  - dla każdej stałej $c \in \mathbb{R}$: $\lim_{n \to \infty} c = c$,
  - dla każdej stałej $c \in \mathbb{R}$ oraz wykładnika $k > 0$: $\lim_{n \to \infty} \frac{1}{n} = 0$ oraz $\lim_{n \to \infty} \frac{c}{n^k} = 0$,
  - dla każdej stałej dodatniej $a > 0$: $\lim_{n \to \infty} \sqrt[n]{a} = 1$,
  - dla ciągu wykładniczego $(q^n)$: jeśli $\lvert q \rvert < 1$, to $\lim_{n \to \infty} q^n = 0$; jeśli $q = 1$, to $\lim_{n \to \infty} 1^n = 1$ (ciąg stały zbieżny); dla $q > 1$ ciąg $q^n$ jest rozbieżny do $+\infty$, a dla $q \le -1$ oscyluje i jest rozbieżny bez granicy.
```

```callout
kind: uwaga
title: Ciąg oscylujący nie ma granicy
text: |
  Ciąg $a_n = (-1)^n$ przyjmuje na przemian wartości $-1,\; 1,\; -1,\; 1,\; \dots$. Nie dąży ani do $1$, ani do $-1$, ponieważ wokół liczby $1$ w przedziale $(0{,}5;\; 1{,}5)$ nie mieszczą się wyrazy nieparzyste równe $-1$ (a wokół liczby $-1$ nie mieszczą się wyrazy parzyste równe $1$). Zresztą żaden przedział $(g - 0{,}5;\; g + 0{,}5)$ o długości $1$ nie może zawierać jednocześnie liczb $-1$ oraz $1$ (odległych o $2$), więc ciąg $a_n = (-1)^n$ nie może zbiegać do żadnej liczby rzeczywistej $g$ – jest **rozbieżny** (nie posiada granicy nawet niewłaściwej).
```

## Arytmetyka granic: kiedy wolno liczyć granice osobno?

Skoro znamy granice pojedynczych klocków (stałych, $\frac{1}{n}$, $\sqrt[n]{a}$), potrzebujemy reguł łączenia tych klocków w bardziej złożone wzory. Te reguły nazywamy **arytmetyką granic ciągów zbieżnych**.

```callout
kind: definicja
title: Twierdzenia o arytmetyce granic ciągów zbieżnych
text: |
  Jeżeli ciągi $(a_n)$ i $(b_n)$ są **zbieżne** do granic skończonych $\lim_{n \to \infty} a_n = a$ oraz $\lim_{n \to \infty} b_n = b$, to zachodzą następujące równości:
  - granica sumy: $\lim_{n \to \infty} (a_n + b_n) = a + b$,
  - granica różnicy: $\lim_{n \to \infty} (a_n - b_n) = a - b$,
  - granica iloczynu: $\lim_{n \to \infty} (a_n \cdot b_n) = a \cdot b$ (w szczególności $\lim_{n \to \infty} (c \cdot a_n) = c \cdot a$ dla stałej $c \in \mathbb{R}$),
  - granica ilorazu (przy założeniu $b \neq 0$ oraz $b_n \neq 0$): $\lim_{n \to \infty} \frac{a_n}{b_n} = \frac{a}{b}$.
```

Sprawdźmy najpierw, jak czysto i szybko działa arytmetyka granic wtedy, gdy wszystkie składniki są zbieżne, a granica mianownika jest różna od zera.

```derivation
title: 'Przykład 1: Zastosowanie arytmetyki granic wprost dla ciągów zbieżnych'
intro: 'Obliczymy granicę ciągu $a_n = \frac{4\sqrt[n]{7} - \frac{6}{n}}{2 + \frac{5}{n^2}}$.'
steps:
  - label: Krok 1 – Weryfikacja zbieżności pojedynczych składników
    text: 'Zanim rozbijemy granicę ilorazu na iloraz granic, sprawdzamy granicę każdego elementarnego klocka z osobna.'
    eq: '\lim_{n \to \infty} \sqrt[n]{7} = 1, \qquad \lim_{n \to \infty} \frac{6}{n} = 0, \qquad \lim_{n \to \infty} \frac{5}{n^2} = 0'
    op: 'Sprawdzamy granicę mianownika $2 + \frac{5}{n^2}$, aby upewnić się, że nie jest równa $0$'
    why: 'Twierdzenie o granicy ilorazu wolno zastosować wyłącznie wtedy, gdy zarówno licznik, jak i mianownik są zbieżne, a granica mianownika jest różna od zera.'
  - label: Krok 2 – Rozpisanie granicy za pomocą twierdzeń o ilorazie, sumie, różnicy i iloczynie
    eq: '\lim_{n \to \infty} \frac{4\sqrt[n]{7} - \frac{6}{n}}{2 + \frac{5}{n^2}} = \frac{4 \cdot \lim_{n \to \infty} \sqrt[n]{7} - \lim_{n \to \infty} \frac{6}{n}}{\lim_{n \to \infty} 2 + \lim_{n \to \infty} \frac{5}{n^2}}'
    op: Podstawiamy wyznaczone w pierwszym kroku granice skończone
    why: 'Mianownik $2 + \frac{5}{n^2}$ jest większy od $2$ dla każdego $n \in \mathbb{N}_+$ (więc nigdy nie jest zerem) i dąży do $2 + 0 = 2 \neq 0$, zatem wszystkie założenia twierdzenia o arytmetyce granic są spełnione.'
  - eq: '\frac{4 \cdot 1 - 0}{2 + 0} = \frac{4}{2}'
    op: Wykonujemy końcowe dzielenie
    why: 'Otrzymujemy dokładną granicę właściwą całego ciągu.'
  - eq: '\lim_{n \to \infty} \frac{4\sqrt[n]{7} - \frac{6}{n}}{2 + \frac{5}{n^2}} = 2'
result: 'Ciąg $(a_n)$ jest zbieżny i jego granica wynosi $2$.'
```

Zwróć teraz uwagę na fundamentalny warunek w twierdzeniu: oba ciągi $(a_n)$ oraz $(b_n)$ muszą być **zbieżne** (mieć skończone granice)! Dlaczego nie wolno bezmyślnie napisać „$\infty - \infty = 0$” albo „$\frac{\infty}{\infty} = 1$”? Zobacz trzy proste pary ciągów rozbieżnych do $+\infty$:
- $(n + 5) - n = 5 \to 5$,
- $n^2 - n = n(n - 1) \to +\infty$,
- $n - n^2 = n(1 - n) \to -\infty$.

Wszystkie trzy różnice mają pozorną postać „$\infty - \infty$”, ale pierwsza dąży do $5$, druga do $+\infty$, a trzecia do $-\infty$! Dokładnie dlatego wyrażenia takie jak $\left[\frac{\infty}{\infty}\right]$ oraz $\left[\infty - \infty\right]$ nazywamy **symbolami nieoznaczonymi**: sam napis nie zdradza, który wyraz rośnie szybciej i wygra wyścig do nieskończoności. Aby poznać wynik, musimy **przekształcić wzór algebraicznie** tak, aby zamienić go na wyrażenie z ciągami zbieżnymi.

## Symbol nieoznaczony nieskończoność przez nieskończoność: wyłączanie czynnika dominującego

Rozważ ciąg $u_n = \frac{6n^3 - 5n + 4}{2n^3 + 9n^2 - 1}$. Gdy $n$ rośnie do nieskończoności, licznik $6n^3 - 5n + 4$ ucieka do $+\infty$ i mianownik $2n^3 + 9n^2 - 1$ również ucieka do $+\infty$, więc mamy symbol nieoznaczony $\left[\frac{\infty}{\infty}\right]$.

Zanim wykonamy formalne przekształcenie, pomyśl o intuicji liczbowej. Podstaw w myślach $n = 1000$:
- w liczniku składnik $6n^3$ wynosi $6\,000\,000\,000$, podczas gdy $-5n + 4$ to zaledwie $-4996$ (kropla w oceanie!),
- w mianowniku składnik $2n^3$ wynosi $2\,000\,000\,000$, podczas gdy $9n^2 - 1$ to około $9\,000\,000$ (ponad dwieście razy mniej).

Dla ogromnych $n$ decydującą rolę gra **najwyższa potęga $n$**! Aby ująć tę intuicję ściśle i legalnie zastosować arytmetykę granic, **wyłączamy przed nawias najwyższą potęgę $n$ z mianownika** (tutaj $n^3$) zarówno w liczniku, jak i w mianowniku, a następnie ją skracamy. Dzięki temu wszystkie słabsze składniki zamieniają się w ułamki postaci $\frac{c}{n^k}$, które grzecznie dążą do zera!

```recap
title: Przypomnienie – wyłączanie czynnika przed nawias i potęgi wykładnicze
prompt: Zobacz, jak dwa narzędzia z algebry i funkcji wykładniczej pozwalają zlikwidować symbol nieoznaczony.
tabs:
  - label: Wyłączanie wspólnego czynnika przed nawias
    text: 'Każdą sumę można zapisać z wyłączonym czynnikiem $n^k$ (dla $n \neq 0$), dzieląc każdy składnik przez $n^k$, na przykład $6n^3 - 5n + 4 = n^3\left(6 - \frac{5}{n^2} + \frac{4}{n^3}\right)$.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-ii-1
    linkLabel: Wróć do wyłączania przed nawias
  - label: 'Potęgi wykładnicze $a^n$'
    text: 'Jeśli $0 < a < b$, to iloraz $\left(\frac{a}{b}\right)^n$ ma podstawę mniejszą od $1$, więc przy $n \to \infty$ szybko dąży do zera (np. $\left(\frac{3}{5}\right)^n \to 0$).'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/funkcja-wykladnicza
    linkLabel: Wróć do funkcji wykładniczej
  - label: Jak to się łączy z symbolem nieoznaczonym?
    text: 'W ilorazie wielomianów wyłączamy najwyższą potęgę $n$, a w ilorazie wyrażeń wykładniczych (typu $\frac{5^n + 3^n}{2 \cdot 5^n - 4^n}$) wyłączamy potęgę o największej podstawie ($5^n$). W obu przypadkach po skróceniu zostają wyłącznie ciągi zbieżne!'
```

```derivation
title: 'Przykład 2: Obliczanie granicy ilorazu wielomianów (symbol nieoznaczony)'
intro: 'Obliczymy granicę ciągu $u_n = \frac{6n^3 - 5n + 4}{2n^3 + 9n^2 - 1}$ przy $n \to \infty$.'
steps:
  - label: Krok 1 – Rozpoznanie symbolu nieoznaczonego i wybór czynnika dominującego
    text: 'Zarówno licznik, jak i mianownik dążą do $+\infty$, więc mamy symbol nieoznaczony $\left[\frac{\infty}{\infty}\right]$ i nie możemy zastosować wprost twierdzenia o granicy ilorazu. Najwyższą potęgą zmiennej $n$ w mianowniku jest $n^3$.'
    eq: '\lim_{n \to \infty} \frac{6n^3 - 5n + 4}{2n^3 + 9n^2 - 1}'
    op: 'Wyłączamy czynnik $n^3$ przed nawias w liczniku oraz w mianowniku'
    why: 'Każdy składnik dzielimy przez $n^3$, dzięki czemu słabsze potęgi trafią do mianowników i utworzą ciągi zbieżne do zera.'
  - label: Krok 2 – Wyłączenie i skrócenie najwyższej potęgi
    eq: '\lim_{n \to \infty} \frac{n^3 \left(6 - \frac{5}{n^2} + \frac{4}{n^3}\right)}{n^3 \left(2 + \frac{9}{n} - \frac{1}{n^3}\right)}'
    op: 'Skracamy wspólny czynnik $n^3$ w liczniku i mianowniku'
    why: 'Dla każdego $n \in \mathbb{N}_+$ zachodzi $n \ge 1$, więc $n^3 \neq 0$ – skrócenie jest całkowicie legalne i usuwa przyczynę rozbieżności.'
  - eq: '\lim_{n \to \infty} \frac{6 - \frac{5}{n^2} + \frac{4}{n^3}}{2 + \frac{9}{n} - \frac{1}{n^3}}'
    op: 'Korzystamy ze znanych granic ułamków $\frac{c}{n^k} \to 0$ oraz z twierdzeń o arytmetyce granic ciągów zbieżnych'
    why: 'Teraz licznik dąży do skończonej liczby $6 - 0 + 0 = 6$, a mianownik dąży do skończonej i niezerowej liczby $2 + 0 - 0 = 2$.'
  - label: Krok 3 – Przejście do granicy
    eq: '\frac{6 - 0 + 0}{2 + 0 - 0} = \frac{6}{2} = 3'
    note: 'Gdyby stopień wielomianu w liczniku był mniejszy niż w mianowniku (np. $n^2$ przez $n^3$), licznik po wyłączeniu $n^3$ dążyłby do $0$, więc cała granica wynosiłaby $0$. Gdyby stopień licznika był większy, ciąg byłby rozbieżny do $+\infty$ lub $-\infty$.'
result: 'Granica badanego ciągu wynosi $\lim_{n \to \infty} \frac{6n^3 - 5n + 4}{2n^3 + 9n^2 - 1} = 3$.'
```

## Symbol nieoznaczony nieskończoność minus nieskończoność: sprzężenie z pierwiastkami

Sprawdźmy teraz klasyczną pułapkę, w którą wpada niemal każdy początkujący uczeń. Ile wynosi granica ciągu $w_n = \sqrt{n^2 + 6n} - n$?

Pokusa podpowiada błędnie: „skoro $\sqrt{n^2 + 6n}$ zachowuje się jak $\sqrt{n^2} = n$, to $n - n = 0$”. Sprawdźmy tę hipotezę na konkretnych liczbach w tabeli:

| Indeks $n$ | Wyrażenie $\sqrt{n^2 + 6n} - n$ | Przybliżona wartość |
|---|---|---|
| $n = 10$ | $\sqrt{160} - 10$ | $2{,}649$ |
| $n = 100$ | $\sqrt{10\,600} - 100$ | $2{,}956$ |
| $n = 1000$ | $\sqrt{1\,006\,000} - 1000$ | $2{,}996$ |

Wyrazy wcale nie zbliżają się do zera – zbliżają się nieubłaganie do liczby **$3$**! Dlaczego tak się dzieje? Spójrz pod pierwiastek: wyrażenie $n^2 + 6n$ różni się tylko o drobną stałą $9$ od pełnego kwadratu $(n + 3)^2 = n^2 + 6n + 9$. Pierwiastek z $n^2 + 6n$ zachowuje się więc prawie jak $n + 3$, a nie jak samo $n$, skąd różnica $(n + 3) - n$ dąży do $3$!

Aby obliczyć tę granicę formalnie i dokładnie dla dowolnych współczynników, stosujemy **mnożenie przez sprzężenie**: mnożymy wyrażenie przez ułamek równy jedynce, którego licznik i mianownik są **sumą** tych samych składników ($\sqrt{n^2 + 6n} + n$). Wzór skróconego mnożenia $(A - B)(A + B) = A^2 - B^2$ zdejmuje pierwiastek w liczniku, znosi składniki $n^2$ i zamienia symbol $\left[\infty - \infty\right]$ w oswojony już symbol $\left[\frac{\infty}{\infty}\right]$.

```derivation
title: 'Przykład 3: Granica różnicy z pierwiastkiem – metoda sprzężenia'
intro: 'Obliczymy granicę ciągu $w_n = \sqrt{n^2 + 6n} - n$ przy $n \to \infty$.'
steps:
  - label: Krok 1 – Rozpoznanie symbolu nieoznaczonego i mnożenie przez sprzężenie
    text: 'Oba składniki $\sqrt{n^2 + 6n}$ oraz $n$ dążą do $+\infty$, więc mamy symbol nieoznaczony $\left[\infty - \infty\right]$. Traktujemy wyrażenie jak ułamek o mianowniku $1$ i rozszerzamy ten ułamek przez wyrażenie sprzężone $\sqrt{n^2 + 6n} + n$ (dodatnie dla każdego $n \in \mathbb{N}_+$).'
    eq: '\lim_{n \to \infty} \left(\sqrt{n^2 + 6n} - n\right) = \lim_{n \to \infty} \frac{\left(\sqrt{n^2 + 6n} - n\right)\left(\sqrt{n^2 + 6n} + n\right)}{\sqrt{n^2 + 6n} + n}'
    op: 'Stosujemy w liczniku wzór skróconego mnożenia $(A - B)(A + B) = A^2 - B^2$'
    why: 'Podniesienie pierwiastka $\sqrt{n^2 + 6n}$ do kwadratu usuwa znak pierwiastka i pozwala odjąć $n^2$.'
  - label: Krok 2 – Uproszczenie licznika
    eq: '\lim_{n \to \infty} \frac{(n^2 + 6n) - n^2}{\sqrt{n^2 + 6n} + n} = \lim_{n \to \infty} \frac{6n}{\sqrt{n^2 + 6n} + n}'
    op: 'W wyrażeniu pod pierwiastkiem w mianowniku wyłączamy $n^2$ przed nawias'
    why: 'Otrzymaliśmy symbol $\left[\frac{\infty}{\infty}\right]$, więc teraz wyłączymy przed nawias czynnik $n$ z licznika i z mianownika.'
  - label: Krok 3 – Wyłączenie czynnika n z mianownika i skrócenie
    eq: '\lim_{n \to \infty} \frac{6n}{\sqrt{n^2\left(1 + \frac{6}{n}\right)} + n}'
    op: 'Korzystamy z tego, że dla każdego $n > 0$ zachodzi $\sqrt{n^2} = n$, i wyłączamy $n$ przed cały mianownik'
    why: 'W ogólności $\sqrt{n^2} = \lvert n \rvert$, ale indeks $n$ jest zawsze liczbą dodatnią, więc wartość bezwzględna $\lvert n \rvert$ upraszcza się po prostu do $n$.'
  - eq: '\lim_{n \to \infty} \frac{6n}{n\left(\sqrt{1 + \frac{6}{n}} + 1\right)}'
    op: 'Skracamy czynnik $n$ w liczniku i mianowniku (wolno to zrobić, bo $n \ge 1 > 0$)'
    why: 'Po skróceniu w liczniku zostaje stała $6$, a w mianowniku wyrażenie zbieżne do niezerowej granicy.'
  - eq: '\lim_{n \to \infty} \frac{6}{\sqrt{1 + \frac{6}{n}} + 1}'
    op: 'Stosujemy arytmetykę granic, korzystając z $\lim_{n \to \infty} \frac{6}{n} = 0$'
    why: 'Wyrażenie pod pierwiastkiem dąży do $1 + 0 = 1$, więc pierwiastek $\sqrt{1 + \frac{6}{n}}$ dąży do $\sqrt{1} = 1$, a cały mianownik dąży do $1 + 1 = 2 \neq 0$.'
  - label: Krok 4 – Obliczenie granicy końcowej
    eq: '\frac{6}{\sqrt{1 + 0} + 1} = \frac{6}{2} = 3'
    note: 'Wynik $3$ dokładnie zgadza się z naszym wcześniejszym testem liczbowym dla $n = 1000$ ($2{,}996$).'
result: 'Granica ciągu wynosi $\lim_{n \to \infty} \left(\sqrt{n^2 + 6n} - n\right) = 3$.'
```

```callout
kind: wskazowka
title: Mapa strategii przy obliczaniu granic ciągów
text: |
  1. **Składniki są już zbieżne** (np. stałe, $\frac{c}{n^k}$, $\sqrt[n]{a}$ dla $a > 0$, $q^n$ dla $\lvert q \rvert < 1$), a granica mianownika nie wynosi $0$ $\to$ stosuj **arytmetykę granic wprost**.
  2. **Symbol $\left[\frac{\infty}{\infty}\right]$ z wielomianami lub pierwiastkami** $\to$ wyłącz przed nawias **najwyższą potęgę $n$ z mianownika** i skróć.
  3. **Symbol $\left[\frac{\infty}{\infty}\right]$ z potęgami wykładniczymi** (np. $2^n, 5^n$) $\to$ wyłącz przed nawias **potęgę o największej podstawie z mianownika** i skróć.
  4. **Symbol $\left[\infty - \infty\right]$ z pierwiastkami kwadratowymi** $\to$ pomnóż i podziel przez **sprzężenie** (zmień znak między składnikami z minusa na plus), a potem wyłącz najwyższą potęgę $n$.
```

## Zadania do samodzielnego rozwiązania

```reveal
title: 'Zadanie 1: Arytmetyka granic z pierwiastkiem n-tego stopnia i ułamkami 1/n'
prompt: 'Oblicz granicę ciągu $a_n = \frac{5\sqrt[n]{12} + \frac{8}{n}}{3 - \frac{4}{n^2}} + \frac{1}{n}$.'
hint: 'Sprawdź osobno granice ciągów elementarnych $\sqrt[n]{12}$, $\frac{8}{n}$, $\frac{4}{n^2}$ oraz $\frac{1}{n}$. Upewnij się, że granica mianownika jest różna od zera, i zastosuj arytmetykę granic.'
steps:
  - label: Krok 1 – Ustalenie granic ciągów elementarnych
    text: 'Ponieważ liczba $12$ jest stałą dodatnią, mamy $\lim_{n \to \infty} \sqrt[n]{12} = 1$. Wszystkie ułamki z potęgami $n$ w mianowniku dążą do zera.'
    eq: '\lim_{n \to \infty} \sqrt[n]{12} = 1, \quad \lim_{n \to \infty} \frac{8}{n} = 0, \quad \lim_{n \to \infty} \frac{4}{n^2} = 0, \quad \lim_{n \to \infty} \frac{1}{n} = 0'
    op: 'Sprawdzamy granicę mianownika $3 - \frac{4}{n^2}$ i stosujemy twierdzenia o granicy sumy, różnicy, iloczynu i ilorazu'
    why: 'Granica mianownika wynosi $3 - 0 = 3 \neq 0$, a każdy składnik jest ciągiem zbieżnym, więc wszystkie założenia arytmetyki granic są spełnione.'
  - label: Krok 2 – Podstawienie granic do wyrażenia
    eq: '\lim_{n \to \infty} a_n = \frac{5 \cdot 1 + 0}{3 - 0} + 0'
    op: Upraszczamy otrzymany wynik arytmetyczny
    why: 'Licznik wynosi $5$, mianownik wynosi $3$, a dodanie zera nie zmienia wyniku.'
  - eq: '\lim_{n \to \infty} a_n = \frac{5}{3}'
result: 'Granica ciągu $(a_n)$ wynosi $\frac{5}{3}$.'
```

```reveal
title: 'Zadanie 2: Granica ilorazu z iloczynem dwumianów w liczniku'
prompt: 'Oblicz granicę ciągu $b_n = \frac{(2n + 3)(3n - 1)}{4n^2 + 5n - 7}$.'
hint: 'Wymnóż nawiasy w liczniku (albo wyłącz $n$ z każdego z dwóch nawiasów osobno!), aby otrzymać czynnik $n^2$, a następnie skróć $n^2$ z mianownikiem.'
steps:
  - label: Krok 1 – Uporządkowanie licznika
    text: 'Licznik jest iloczynem dwóch wyrażeń liniowych, więc po wymnożeniu będzie wielomianem drugiego stopnia – takim samym jak mianownik. Mamy symbol nieoznaczony $\left[\frac{\infty}{\infty}\right]$.'
    eq: '(2n + 3)(3n - 1) = 6n^2 - 2n + 9n - 3 = 6n^2 + 7n - 3'
    op: 'Wyłączamy najwyższą potęgę $n^2$ przed nawias zarówno w liczniku, jak i w mianowniku'
    why: 'Dzięki wyłączeniu $n^2$ zamienimy iloraz dwóch ciągów rozbieżnych na iloraz dwóch ciągów zbieżnych.'
  - label: 'Krok 2 – Wyłączenie i skrócenie najwyższej potęgi $n^2$'
    eq: '\lim_{n \to \infty} \frac{6n^2 + 7n - 3}{4n^2 + 5n - 7} = \lim_{n \to \infty} \frac{n^2 \left(6 + \frac{7}{n} - \frac{3}{n^2}\right)}{n^2 \left(4 + \frac{5}{n} - \frac{7}{n^2}\right)}'
    op: 'Skracamy $n^2$ w liczniku i mianowniku (ponieważ $n \ge 1$, więc $n^2 \neq 0$)'
    why: 'Pozbywamy się czynnika odpowiedzialnego za rozbieżność do nieskończoności.'
  - eq: '\lim_{n \to \infty} \frac{6 + \frac{7}{n} - \frac{3}{n^2}}{4 + \frac{5}{n} - \frac{7}{n^2}}'
    op: 'Stosujemy twierdzenia o arytmetyce granic ciągów zbieżnych, podstawiając $0$ za ułamki postaci $\frac{c}{n^k}$'
    why: 'Licznik dąży do $6$, a mianownik dąży do $4 \neq 0$.'
  - label: Krok 3 – Wyznaczenie i skrócenie wyniku
    eq: '\frac{6 + 0 - 0}{4 + 0 - 0} = \frac{6}{4} = \frac{3}{2}'
    note: 'Szybka metoda bez wymnażania całych nawiasów: z pierwszego nawiasu wyłączasz $n$ ($n(2 + \frac{3}{n})$), a z drugiego też $n$ ($n(3 - \frac{1}{n})$), co od razu daje $n^2(2 + \frac{3}{n})(3 - \frac{1}{n})$.'
result: 'Granica ciągu $(b_n)$ jest równa $\frac{3}{2}$.'
```

```reveal
title: 'Zadanie 3: Granica z pierwiastkiem i współczynnikiem przy n kwadrat'
prompt: 'Oblicz granicę ciągu $c_n = \sqrt{4n^2 + 12n + 5} - 2n$.'
hint: 'Pomnóż i podziel wyrażenie przez sprzężenie $\sqrt{4n^2 + 12n + 5} + 2n$. Podczas wyłączania $n^2$ spod pierwiastka pamiętaj, że pod pierwiastkiem pozostaje liczba $4$, a $\sqrt{4} = 2$!'
steps:
  - label: Krok 1 – Rozszerzenie przez wyrażenie sprzężone
    text: 'Mamy symbol nieoznaczony $\left[\infty - \infty\right]$. Mnożymy i dzielimy przez dodatnie wyrażenie sprzężone $\sqrt{4n^2 + 12n + 5} + 2n$.'
    eq: '\lim_{n \to \infty} \left(\sqrt{4n^2 + 12n + 5} - 2n\right) = \lim_{n \to \infty} \frac{\left(\sqrt{4n^2 + 12n + 5} - 2n\right)\left(\sqrt{4n^2 + 12n + 5} + 2n\right)}{\sqrt{4n^2 + 12n + 5} + 2n}'
    op: 'Stosujemy w liczniku wzór $(A - B)(A + B) = A^2 - B^2$, pamiętając że $(2n)^2 = 4n^2$'
    why: 'Usunięcie pierwiastka w liczniku redukuje składnik $4n^2$ i zamienia symbol na $\left[\frac{\infty}{\infty}\right]$.'
  - label: 'Krok 2 – Redukcja w liczniku i wyłączenie $n^2$ pod pierwiastkiem'
    eq: '\lim_{n \to \infty} \frac{(4n^2 + 12n + 5) - 4n^2}{\sqrt{4n^2 + 12n + 5} + 2n} = \lim_{n \to \infty} \frac{12n + 5}{\sqrt{n^2\left(4 + \frac{12}{n} + \frac{5}{n^2}\right)} + 2n}'
    op: 'Wyłączamy $n$ przed nawias w liczniku oraz wyciągamy $\sqrt{n^2} = n$ (bo $n > 0$) przed cały mianownik'
    why: 'Zwróć uwagę, że pod pierwiastkiem zostaje liczba $4$, więc po wyłączeniu $n$ w mianowniku powstaje suma $\sqrt{4 + \frac{12}{n} + \frac{5}{n^2}} + 2$.'
  - label: Krok 3 – Skrócenie czynnika n i obliczenie granicy
    eq: '\lim_{n \to \infty} \frac{n\left(12 + \frac{5}{n}\right)}{n\left(\sqrt{4 + \frac{12}{n} + \frac{5}{n^2}} + 2\right)}'
    op: 'Skracamy $n$ (ponieważ $n \ge 1$) i przechodzimy do granicy, korzystając z arytmetyki granic'
    why: 'Wszystkie ułamki $\frac{5}{n}$, $\frac{12}{n}$ oraz $\frac{5}{n^2}$ dążą do zera, a $\sqrt{4} = 2$, więc mianownik dąży do sumy $2 + 2 = 4 \neq 0$.'
  - eq: '\frac{12 + 0}{\sqrt{4 + 0 + 0} + 2} = \frac{12}{2 + 2} = 3'
    note: 'Szybka intuicyjna kontrola: pod pierwiastkiem stoi $4n^2 + 12n + 5$, co jest bardzo bliskie $(2n + 3)^2 = 4n^2 + 12n + 9$, więc różnica $(2n + 3) - 2n$ rzeczywiście dąży do $3$.'
result: 'Granica ciągu $(c_n)$ wynosi $3$.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Ile wynosi granica ciągu $a_n = \sqrt[n]{2027}$ przy $n \to \infty$?'
    options:
      - text: '$+\infty$'
        feedback: 'Liczba $2027$ jest duża, ale stała! Wraz ze wzrostem stopnia pierwiastka $n$ wykładnik $\frac{1}{n}$ dąży do $0$, więc $2027^{\frac{1}{n}}$ maleje ku jedynce, a nie rośnie.'
      - text: '$2027$'
        feedback: 'Liczba $2027$ to dopiero pierwszy wyraz ciągu ($a_1 = 2027$). Już dla $n = 2$ dostajemy $\sqrt{2027} \approx 45$, a dla $n = 10$ zaledwie około $2{,}14$.'
      - text: '$0$'
        feedback: 'Pierwiastek $n$-tego stopnia z liczby większej od $1$ jest zawsze większy od $1$, więc ciąg nigdy nie może zejść poniżej jedynki.'
      - text: '$1$'
        correct: true
    explanation: |
      Dla każdej ustalonej stałej dodatniej $a > 0$ zachodzi podstawowa granica:

      $$
      \lim_{n \to \infty} \sqrt[n]{a} = 1
      $$

      Ponieważ $2027 > 0$ jest stałą niezależną od $n$, granica ciągu $a_n = \sqrt[n]{2027}$ wynosi dokładnie $1$.
  - question: 'Oblicz granicę ciągu $b_n = \frac{7n^2 + 4n}{2n^3 - 5}$.'
    options:
      - text: '$\frac{7}{2}$'
        feedback: 'Stosunek współczynników przy najwyższych potęgach daje granicę tylko wtedy, gdy stopień licznika jest **równy** stopniowi mianownika! Tu w liczniku jest $n^2$, a w mianowniku $n^3$.'
      - text: '$0$'
        correct: true
      - text: '$+\infty$'
        feedback: 'Mianownik ($2n^3$) rośnie znacznie szybciej niż licznik ($7n^2$), więc ułamek staje się coraz mniejszy, a nie coraz większy.'
      - text: '$-\frac{4}{5}$'
        feedback: 'O granicy w nieskończoności nie decydują najniższe wyrazy ($4n$ i $-5$), lecz najwyższa potęga $n^3$.'
    explanation: |
      Wyłączamy najwyższą potęgę z mianownika, czyli $n^3$, zarówno w liczniku, jak i w mianowniku:

      $$
      \lim_{n \to \infty} \frac{7n^2 + 4n}{2n^3 - 5} = \lim_{n \to \infty} \frac{n^3\left(\frac{7}{n} + \frac{4}{n^2}\right)}{n^3\left(2 - \frac{5}{n^3}\right)}
      $$

      Po skróceniu czynnika $n^3 \neq 0$ otrzymujemy:

      $$
      \lim_{n \to \infty} \frac{\frac{7}{n} + \frac{4}{n^2}}{2 - \frac{5}{n^3}}
      $$

      Z arytmetyki granic otrzymujemy:

      $$
      \frac{0 + 0}{2 - 0} = 0
      $$
  - question: 'Ile wynosi granica ciągu $c_n = \sqrt{n^2 + 8n} - n$?'
    options:
      - text: '$0$'
        feedback: 'To klasyczna pułapka symbolu $\left[\infty - \infty\right]$! Wyrażenie $\sqrt{n^2 + 8n}$ jest bliskie $n + 4$, a nie samemu $n$. Zastosuj sprzężenie.'
      - text: '$8$'
        feedback: 'Po wymnożeniu przez sprzężenie w liczniku rzeczywiście powstaje $8n$, ale w mianowniku stoją dwa składniki $\sqrt{n^2 + 8n} + n$, które po podzieleniu przez $n$ dają $1 + 1 = 2$!'
      - text: '$4$'
        correct: true
      - text: '$+\infty$'
        feedback: 'Po zastosowaniu sprzężenia licznik ma stopień $1$ ($8n$) i mianownik także ma zachowanie rzędu $n$, więc granica jest skończona.'
    explanation: |
      Rozszerzamy wyrażenie przez sprzężenie $\sqrt{n^2 + 8n} + n$ i stosujemy w liczniku wzór $(A - B)(A + B) = A^2 - B^2$:

      $$
      \lim_{n \to \infty} \left(\sqrt{n^2 + 8n} - n\right) = \lim_{n \to \infty} \frac{(n^2 + 8n) - n^2}{\sqrt{n^2 + 8n} + n}
      $$

      Upraszczamy licznik do $8n$, a w mianowniku wyłączamy $n^2$ pod pierwiastkiem (korzystając z $\sqrt{n^2} = n$ dla $n > 0$):

      $$
      \lim_{n \to \infty} \frac{8n}{n\left(\sqrt{1 + \frac{8}{n}} + 1\right)}
      $$

      Po skróceniu czynnika $n$ i przejściu do granicy dostajemy:

      $$
      \frac{8}{\sqrt{1 + 0} + 1} = \frac{8}{2} = 4
      $$
  - question: 'Oblicz granicę ciągu $d_n = \left(3\sqrt[n]{5} - \frac{10}{n}\right) \cdot \frac{4n - 1}{2n + 7}$.'
    options:
      - text: '$6$'
        correct: true
      - text: '$3$'
        feedback: 'Liczba $3$ to granica samego pierwszego czynnika. Pamiętaj, aby pomnożyć ją przez granicę drugiego czynnika, która wynosi $\frac{4}{2} = 2$.'
      - text: '$30$'
        feedback: 'Sprawdź granicę pierwiastka: $\lim_{n \to \infty} \sqrt[n]{5} = 1$, a nie $5$!'
      - text: '$0$'
        feedback: 'Do zera dąży wyłącznie składnik $\frac{10}{n}$, natomiast $3\sqrt[n]{5}$ dąży do $3$, a ułamek $\frac{4n - 1}{2n + 7}$ dąży do $2$.'
    explanation: |
      Sprawdzamy osobno zbieżność obu czynników iloczynu. Dla pierwszego czynnika:

      $$
      \lim_{n \to \infty} \left(3\sqrt[n]{5} - \frac{10}{n}\right) = 3 \cdot 1 - 0 = 3
      $$

      Dla drugiego czynnika wyłączamy $n$ przed nawias w liczniku oraz w mianowniku i skracamy $n$:

      $$
      \lim_{n \to \infty} \frac{n\left(4 - \frac{1}{n}\right)}{n\left(2 + \frac{7}{n}\right)} = \lim_{n \to \infty} \frac{4 - \frac{1}{n}}{2 + \frac{7}{n}}
      $$

      Po przejściu do granicy dostajemy:

      $$
      \frac{4 - 0}{2 + 0} = \frac{4}{2} = 2
      $$

      Ponieważ oba ciągi są zbieżne, z twierdzenia o granicy iloczynu otrzymujemy:

      $$
      \lim_{n \to \infty} d_n = 3 \cdot 2 = 6
      $$
```

## Podsumowanie

- **Sens granicy ciągu:** równość $\lim_{n \to \infty} a_n = g$ oznacza, że dla każdej dowolnie małej tolerancji $\varepsilon > 0$ wszystkie wyrazy ciągu od pewnego numeru $n_0$ leżą w odległości mniejszej niż $\varepsilon$ od liczby $g$ ($\lvert a_n - g \rvert < \varepsilon$). Wyrazy ciągu nie muszą nigdy osiągnąć wartości $g$.
- **Kluczowe granice bazowe:** zawsze pamiętaj trzy fundamenty – dla każdego $k > 0$ zachodzi $\lim_{n \to \infty} \frac{1}{n^k} = 0$, dla każdej ustalonej stałej dodatniej $a > 0$ zachodzi $\lim_{n \to \infty} \sqrt[n]{a} = 1$, a dla $\lvert q \rvert < 1$ zachodzi $\lim_{n \to \infty} q^n = 0$.
- **Warunek stosowania arytmetyki granic:** twierdzenia o granicy sumy, różnicy, iloczynu i ilorazu działają wyłącznie dla **ciągów zbieżnych** (a przy ilorazie dodatkowo przy niezerowej granicy mianownika).
- **Opanowanie symbolu $\left[\frac{\infty}{\infty}\right]$:** w ilorazach wielomianów wyłącz przed nawias najwyższą potęgę $n$ z mianownika i skróć; w ilorazach z potęgami wykładniczymi wyłącz potęgę o największej podstawie.
- **Opanowanie symbolu $\left[\infty - \infty\right]$:** dla różnicy z pierwiastkami kwadratowymi pomnóż i podziel przez wyrażenie sprzężone, użyj wzoru $A^2 - B^2$, a następnie wyłącz najwyższą potęgę $n$ (pamiętając, że dla $n > 0$ zachodzi $\sqrt{n^2} = n$).
