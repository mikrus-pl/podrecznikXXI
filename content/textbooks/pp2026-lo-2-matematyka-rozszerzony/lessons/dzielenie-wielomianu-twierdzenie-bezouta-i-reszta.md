---
title: 'Dzielenie wielomianu przez (x − a), twierdzenie o reszcie i twierdzenie Bézouta'
requirements: ["II.1", "II.3"]
minutes: 45
status: szkic
goals:
  - 'podzielisz wielomian jednej zmiennej przez dwumian liniowy metodą pisemną oraz za pomocą schematu Hornera, pamiętając o brakujących potęgach,'
  - 'zastosujesz twierdzenie o reszcie do błyskawicznego wyznaczania reszty z dzielenia wielomianu przez dwumian liniowy oraz do znajdowania parametrów,'
  - 'zastosujesz twierdzenie Bézouta do sprawdzania podzielności wielomianu i obniżania jego stopnia,'
  - 'wyznaczysz wszystkie pierwiastki całkowite wielomianu o współczynnikach całkowitych, korzystając z dzielników wyrazu wolnego.'
keywords: [dzielenie wielomianu, dwumian liniowy, twierdzenie o reszcie, twierdzenie Bézouta, schemat Hornera, pierwiastki całkowite wielomianu, podzielność wielomianu]
---

## Dzielenie z resztą – od liczb całkowitych do wielomianów

Podzielmy najpierw dwie zwykłe liczby całkowite: $47$ przez $5$. Wynik to iloraz $9$ oraz reszta $2$. Ten wynik zapisujemy jedną równością, która opisuje całe dzielenie z resztą:

$$
47 = 5 \cdot 9 + 2
$$

Zwróć uwagę na kluczowy warunek: reszta $2$ jest ściśle mniejsza od dzielnika $5$. Gdy reszta wynosi $0$ (jak w równości $45 = 5 \cdot 9 + 0$), mówimy, że liczba $45$ dzieli się przez $5$ bez reszty.

Teraz przenieśmy tę samą ideę do świata **wielomianów**, czyli wyrażeń będących sumą liczb pomnożonych przez nieujemne całkowite potęgi zmiennej $x$ (jak $W(x) = 2x^3 - 5x^2 + 7$). Najwyższy wykładnik przy niezerowym współczynniku nazywamy **stopniem wielomianu**, a składnik bez zmiennej $x$ to jego **wyraz wolny**. Gdy dzielimy wielomian $W(x)$ przez **dwumian liniowy** $(x - a)$ (czyli dwuwyrazowy wielomian pierwszego stopnia), otrzymujemy jedyny iloraz wielomianowy $Q(x)$ oraz resztę $R$:

$$
W(x) = (x - a) \cdot Q(x) + R
$$

Jaki stopień może mieć reszta $R$? Tak jak w liczbach reszta musi być mniejsza od dzielnika, tak w wielomianach **stopień reszty musi być ściśle mniejszy od stopnia dzielnika**. Ponieważ dzielnik $(x - a)$ ma stopień $1$, reszta $R$ nie zawiera zmiennej $x$ – jest zawsze **pojedynczą liczbą rzeczywistą**.

Dzielenie wielomianów z resztą ma szerokie zastosowania praktyczne. Leży u podstaw kodów korekcji błędów (np. w kodach QR i transmisji danych), a szybki zapis dzielenia (schemat Hornera) pozwala procesorom błyskawicznie obliczać wartości krzywych w grafice komputerowej. W matematyce szkolnej otwiera drogę do rozkładania wielomianów wyższych stopni.

Spójrz na wielomian $W(x) = x^3 - 2x^2 - 5x + 6$: proste grupowanie wyrazów zawodzi, a wyróżnik $\Delta$ działa tylko dla stopnia drugiego. Dzisiejsze narzędzia – szukanie **pierwiastka całkowitego** (czyli liczby całkowitej zerującej wielomian, a nie znaku $\sqrt{\phantom{x}}$), twierdzenie Bézouta i dzielenie przez $(x - a)$ – pozwalają obniżyć stopień wielomianu do równania kwadratowego.

```recap
title: Zanim zaczniesz – przypomnij sobie wielomiany z poziomu podstawowego
prompt: Jeśli chcesz odświeżyć budowę wielomianu, jego stopień lub rozwiązywanie równań w postaci iloczynowej, zajrzyj na poniższe karty.
tabs:
  - label: Wielomian i jego stopień
    text: 'Wielomian jednej zmiennej ma postać $W(x) = a_n x^n + \dots + a_1 x + a_0$. Najwyższy wykładnik $n$ przy niezerowym współczynniku $a_n$ to stopień wielomianu, a liczba $a_0$ to wyraz wolny. Przy mnożeniu wielomianów ich stopnie się dodają.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/dzialania-na-wielomianach
    linkLabel: Wróć do działań na wielomianach
  - label: Równania w postaci iloczynowej
    text: 'Iloczyn czynników jest równy zeru wtedy i tylko wtedy, gdy co najmniej jeden z czynników jest równy zeru. Liczbę $a$, dla której $W(a) = 0$, nazywamy pierwiastkiem wielomianu $W(x)$.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-wielomianowe-w-postaci-iloczynowej
    linkLabel: Wróć do równań w postaci iloczynowej
  - label: Wyłączanie przed nawias
    text: 'Jeśli wyraz wolny wielomianu jest równy zero (np. $W(x) = x^3 - 4x^2 + 3x$), pierwszym krokiem jest wyłączenie zmiennej $x$ przed nawias, co natychmiast daje pierwiastek $x = 0$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-1
    linkLabel: Wróć do wyłączania przed nawias
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Skoro przy mnożeniu wielomianów stopnie się dodają, to po podzieleniu wielomianu stopnia $n \ge 1$ przez dwumian $(x - a)$ stopnia $1$ iloraz $Q(x)$ ma zawsze stopień $n - 1$. Znalezienie jednego pierwiastka i podzielenie wielomianu sprowadza zadanie trzeciego stopnia do znanego równania kwadratowego.'
```

## Jak podzielić wielomian przez dwumian liniowy

Dzielenie wielomianu $W(x)$ przez dwumian $(x - a)$ działa według tej samej zasady co dzielenie pisemne liczb, tylko zamiast redukować kolejno setki i dziesiątki, w każdym kroku kasujemy **najwyższą pozostałą potęgę zmiennej $x$**.

Zanim rozpoczniesz dzielenie, uporządkuj składniki wielomianu $W(x)$ od najwyższej potęgi do wyrazu wolnego i **wpisz zero przy każdej brakującej potędze**. Na przykład wielomian $W(x) = 2x^3 - 5x^2 + 7$ nie ma wyrazu z pierwszą potęgą $x$, więc zapisujemy ten wielomian jako $2x^3 - 5x^2 + 0x + 7$. Pominięcie zera w zapisie wielomianu byłoby takim samym błędem jak pominięcie cyfry $0$ w liczbie $207$.

```derivation
title: 'Przykład 1: Dzielenie pisemne przez (x − 2)'
task: '(2x^3 - 5x^2 + 7) : (x - 2)'
idea: 'Dzielimy jak pisemnie liczby: wyraz o najwyższej potędze dzielimy przez $x$ – to kolejny wyraz ilorazu – i odejmujemy jego iloczyn z dzielnikiem. Każde odjęcie kasuje najwyższą potęgę, więc stopień maleje, aż zostanie sama liczba: reszta. Brakującą potęgę wpisujemy jako $0x$, jak zero w liczbie $207$.'
steps:
  - eq: 'W(x) = 2x^3 - 5x^2 + 0x + 7'
    op: 'Pierwszy wyraz ilorazu: $2x^3 : x = 2x^2$. Odejmujemy $2x^2(x - 2) = 2x^3 - 4x^2$'
    why: 'Szukamy wyrazu, który pomnożony przez $x$ z dzielnika da dokładnie $2x^3$ – to $2x^2$. Iloczyn $2x^2(x - 2)$ ma ten sam wyraz najwyższego stopnia co dzielna, więc po odjęciu $x^3$ znika.'
  - eq: '(2x^3 - 5x^2 + 0x + 7) - (2x^3 - 4x^2) = -x^2 + 0x + 7'
    op: 'Drugi wyraz ilorazu: $-x^2 : x = -x$. Odejmujemy $(-x)(x - 2) = -x^2 + 2x$'
    why: 'Odejmując nawias, zmieniamy znaki obu jego wyrazów: $0x - 2x = -2x$. Tu przydaje się wpisane $0x$ – jest od czego odjąć.'
  - eq: '(-x^2 + 0x + 7) - (-x^2 + 2x) = -2x + 7'
    op: 'Trzeci wyraz ilorazu: $-2x : x = -2$. Odejmujemy $(-2)(x - 2) = -2x + 4$'
  - eq: '(-2x + 7) - (-2x + 4) = 3'
    op: 'Zbieramy wyrazy ilorazu $2x^2$, $-x$, $-2$ i resztę $3$'
    why: 'Zostało $3$ – wyrażenie stopnia $0$, niższego niż stopień dzielnika $x - 2$, więc dalej dzielić się nie da. Tak samo przy liczbach kończymy, gdy reszta jest mniejsza od dzielnika.'
final: '2x^3 - 5x^2 + 7 = (x - 2)(2x^2 - x - 2) + 3'
result: 'Iloraz to $Q(x) = 2x^2 - x - 2$, a reszta $R = 3$. Policz teraz $W(2) = 2 \cdot 2^3 - 5 \cdot 2^2 + 7 = 16 - 20 + 7 = 3$ – tyle samo, ile wyniosła reszta!'
```

### Schemat Hornera – błyskawiczna tabela dla dzielenia przez dwumian liniowy

Zauważ, że w dzieleniu przez $(x - a)$ wszystkie obliczenia dotyczą wyłącznie współczynników wielomianu i liczby $a$. Matematycy zebrali te same rachunki w kompaktowej tabelce zwanej **schematem Hornera**. Spójrz na to samo dzielenie $W(x) = 2x^3 - 5x^2 + 0x + 7$ przez $(x - 2)$ (tutaj $a = 2$):

| współczynniki dzielnej $W(x)$ | $2$ (przy $x^3$) | $-5$ (przy $x^2$) | $0$ (przy $x^1$) | $7$ (wyraz wolny) |
|---|---|---|---|---|
| **dla $a = 2$** | **$2$** | $2 \cdot 2 + (-5) = \mathbf{-1}$ | $2 \cdot (-1) + 0 = \mathbf{-2}$ | $2 \cdot (-2) + 7 = \mathbf{3}$ |

Jak czytać dolny wiersz tabeli?

1. Pierwszy współczynnik ($2$) przepisujemy bez zmian.
2. Kolejne liczby liczymy zawsze według tej samej reguły: **poprzedni wynik z dolnego wiersza mnożymy przez $a$ i dodajemy współczynnik dzielnej stojący nad wypełnianym polem**.
3. Pierwsze trzy liczby dolnego wiersza ($2, -1, -2$) to dokładnie współczynniki ilorazu $Q(x) = 2x^2 - x - 2$ (stopień o $1$ niższy od stopnia dzielnej), a **ostatnia liczba ($3$) to reszta $R$**.

```callout
kind: uwaga
title: Dwie pułapki przy dzieleniu przez dwumian liniowy
text: |
  1. **Znak liczby $a$:** wzór dzielnika to $(x - a)$. Gdy dzielisz przez $(x + 3)$, zapisz ten dwumian jako $(x - (-3))$ – w schemacie Hornera i w twierdzeniu o reszcie używasz wtedy liczby **$a = -3$**, a nie $+3$!
  2. **Brakujące potęgi:** jeśli w wielomianie brakuje na przykład wyrazu z $x^2$ albo z $x$, musisz wpisać **$0$** w odpowiedniej kolumnie tabeli lub w dzieleniu pisemnym.
```

## Twierdzenie o reszcie i twierdzenie Bézouta

W przykładzie 1 wydarzyła się zadziwiająca zbieżność: dzieląc wielomian $W(x) = 2x^3 - 5x^2 + 7$ przez $(x - 2)$, dostaliśmy resztę $R = 3$, a podstawiając liczbę $x = 2$ do wielomianu $W(x)$, również dostaliśmy $W(2) = 3$. Czy to był szczęśliwy przypadek, czy uniwersalne prawo?

Sprawdźmy ten związek ogólnym dowodem, który zajmuje zaledwie trzy wiersze.

```derivation
title: Dowód twierdzenia o reszcie oraz twierdzenia Bézouta
intro: 'Pokażemy, że dla każdego wielomianu $W(x)$ i każdej liczby rzeczywistej $a$ reszta z dzielenia przez $(x - a)$ jest równa wartości $W(a)$.'
idea: 'Zapisujemy dzielenie z resztą tak jak przy liczbach ($17 = 5 \cdot 3 + 2$): $W(x) = (x - a) \cdot Q(x) + R$. Ta równość zachodzi dla każdego $x$, więc wstawiamy taki $x$, który wyzeruje czynnik $(x - a)$ – wtedy nieznany iloraz znika i zostaje sama reszta.'
steps:
  - eq: 'W(x) = (x - a) \cdot Q(x) + R'
    op: 'Podstawiamy $x = a$ po obu stronach'
    why: 'To tożsamość – prawdziwa dla każdej liczby $x$, więc także dla $x = a$. Reszta $R$ jest liczbą, bo musi mieć stopień niższy niż dzielnik $(x - a)$ stopnia $1$.'
  - eq: 'W(a) = (a - a) \cdot Q(a) + R'
    op: '$a - a = 0$, a $0 \cdot Q(a) = 0$'
    why: 'Nie musimy znać ilorazu: jakakolwiek byłaby liczba $Q(a)$, pomnożona przez zero daje zero.'
  - eq: 'W(a) = R'
    op: 'Dzielenie bez reszty to $R = 0$'
    why: 'Wielomian dzieli się przez $(x - a)$ dokładnie wtedy, gdy reszta jest zerem. Skoro $R = W(a)$, warunek $R = 0$ znaczy to samo co $W(a) = 0$ – że $a$ jest pierwiastkiem.'
final: 'R = 0 \iff W(a) = 0'
result: 'Reszta z dzielenia wielomianu $W(x)$ przez dwumian $(x - a)$ jest zawsze równa $W(a)$. W konsekwencji wielomian $W(x)$ jest podzielny przez $(x - a)$ wtedy i tylko wtedy, gdy liczba $a$ jest pierwiastkiem wielomianu $W(x)$.'
```

```callout
kind: definicja
title: Twierdzenie o reszcie i twierdzenie Bézouta
text: |
  Niech $W(x)$ będzie dowolnym wielomianem jednej zmiennej, a $a$ dowolną liczbą rzeczywistą.

  - **Twierdzenie o reszcie:** reszta $R$ z dzielenia wielomianu $W(x)$ przez dwumian $(x - a)$ jest równa wartości tego wielomianu dla argumentu $a$: $R = W(a)$.
  - **Twierdzenie Bézouta:** wielomian $W(x)$ jest podzielny przez dwumian $(x - a)$ wtedy i tylko wtedy, gdy liczba $a$ jest pierwiastkiem tego wielomianu, czyli gdy zachodzi równość $W(a) = 0$.
```

Zauważ, jak ogromną oszczędność pracy dają oba twierdzenia: jeśli zadanie pyta wyłącznie o **resztę** z dzielenia albo o **wartość parametru** (czyli liczby wpisanej w miejsce współczynnika wielomianu), w ogóle nie musisz wykonywać długiego dzielenia!

```derivation
title: 'Przykład 2: Parametr z twierdzenia o reszcie'
intro: 'Wyznaczamy wartość parametru $m$, dla której reszta z dzielenia wielomianu $W(x) = x^3 - 2x^2 + mx - 5$ przez dwumian $(x + 1)$ jest równa $4$.'
idea: 'Twierdzenie o reszcie: reszta z dzielenia przez $(x - a)$ to $W(a)$, bo w $W(x) = (x - a)Q(x) + R$ dla $x = a$ pierwszy składnik znika. Dzielnik $(x + 1)$ to $(x - (-1))$, więc $a = -1$, a warunek „reszta $4$” to równanie $W(-1) = 4$ – bez żadnego dzielenia.'
steps:
  - eq: 'W(-1) = 4'
    op: 'Podstawiamy $x = -1$ do wzoru $W(x)$'
  - eq: '(-1)^3 - 2 \cdot (-1)^2 + m \cdot (-1) - 5 = 4'
    op: 'Liczymy potęgi: $(-1)^3 = -1$, $(-1)^2 = 1$'
    why: 'Minus jeden do potęgi nieparzystej daje $-1$, do parzystej – $1$: minusy łączą się w pary, a każda para daje plus.'
  - eq: '-1 - 2 - m - 5 = 4'
    op: 'Łączymy liczby: $-1 - 2 - 5 = -8$'
  - eq: '-m - 8 = 4'
    op: 'Dodajemy $8$ do obu stron'
  - eq: '-m = 12'
    op: 'Mnożymy obie strony przez $-1$'
    why: '$-m$ to liczba przeciwna do $m$. Zmiana znaku po obu stronach zachowuje równość: skoro przeciwna do $m$ to $12$, samo $m$ to $-12$.'
final: 'm = -12'
result: 'Sprawdzenie: dla $m = -12$ mamy $W(-1) = -1 - 2 + (-12) \cdot (-1) - 5 = -3 + 12 - 5 = 4$. Reszta z dzielenia przez $(x + 1)$ wynosi $4$ wyłącznie dla $m = -12$.'
```

Zobacz teraz geometryczny sens obu twierdzeń na wykresie – reszta $R = W(a)$ to dokładnie wysokość punktu wykresu nad liczbą $a$.

```scene
model: matematyka/fala-wielomianu-krotnosc
title: Reszta to wysokość wykresu nad punktem a
caption: 'Wykres $W(x) = 2x^3 - 5x^2 + 7$ w prawdziwej skali. Suwakiem przesuwasz liczbę $a$ z dzielnika $(x - a)$; obok schemat Hornera dla tego $a$ i reszta $R$.'
height: 480
params: { tryb: bezout, przyklad: przyklad1, a: 2, obniz: false, kandydaci: false }
controls:
  - { id: a, label: 'a w dzielniku (x − a)', type: slider, min: -2, max: 3.5, step: 0.5, value: 2 }
  - { id: obniz, label: 'Pokaż wykres W(x) − R', type: toggle, value: false }
steps:
  - title: Reszta 3 i punkt (2, 3)
    text: 'Dzieląc $W(x)$ przez $(x - 2)$, dostaliśmy resztę $3$. Na wykresie nad $x = 2$ wisi punkt $(2, 3)$ – odcinek od osi do wykresu ma długość dokładnie $3$.'
    focus: reszta
    state: { przyklad: przyklad1, a: 2, obniz: false }
  - title: Ten sam rachunek w tabelce
    text: 'Schemat Hornera dla $a = 2$: dolny wiersz $2, -1, -2$ to współczynniki ilorazu $Q(x) = 2x^2 - x - 2$, ostatnia liczba $3$ to reszta.'
    focus: horner
    state: { przyklad: przyklad1, a: 2, obniz: false }
  - title: Dlaczego reszta to W(a)
    text: 'Przesuńmy wykres o $R = 3$ w dół. Wykres $W(x) - 3 = (x - 2) \cdot Q(x)$ przechodzi przez $(2, 0)$, bo czynnik $(x - 2)$ zeruje się w $x = 2$. Zatem $W(2) - 3 = 0$.'
    focus: obnizony
    state: { przyklad: przyklad1, a: 2, obniz: true }
  - title: Inne a – inna reszta
    text: 'Dla $a = 1$ wykres jest na wysokości $W(1) = 4$: reszta z dzielenia przez $(x - 1)$ wynosi $4$ – bez żadnego dzielenia.'
    state: { przyklad: przyklad1, a: 1, obniz: false }
  - title: Reszta zero
    text: 'Dla $a = -1$ wykres przecina oś: $W(-1) = 0$. Reszta wynosi $0$, więc $(x + 1)$ dzieli $W(x)$ bez reszty – to twierdzenie Bézouta.'
    state: { przyklad: przyklad1, a: -1, obniz: false }
  - title: Parametr z twierdzenia o reszcie
    text: 'Przykład 2: dla $m = -12$ wykres $x^3 - 2x^2 + mx - 5$ przechodzi nad $x = -1$ na wysokości $4$, czyli reszta z dzielenia przez $(x + 1)$ wynosi $4$.'
    state: { przyklad: parametr, m: -12, a: -1, obniz: false }
parts:
  - id: wykres
    name: Wykres W(x)
    text: 'Prawdziwy wykres wielomianu.'
  - id: punkt
    name: Punkt (a, W(a))
    text: 'Punkt wykresu nad liczbą $a$ z dzielnika $(x - a)$.'
  - id: reszta
    name: Reszta R = W(a)
    text: 'Odcinek od osi $OX$ do wykresu – jego długość ze znakiem to reszta.'
  - id: horner
    name: Schemat Hornera
    text: 'Współczynniki ilorazu i reszta dla bieżącego $a$.'
  - id: obnizony
    name: Wykres W(x) − R
    text: 'Wykres obniżony o resztę przechodzi przez $(a, 0)$, więc dzieli się przez $(x - a)$.'
  - id: wzor
    name: Zapis dzielenia
    text: '$W(x) = (x - a) \cdot Q(x) + R$ dla bieżącego $a$.'
  - id: os
    name: Układ współrzędnych
    text: 'Te same jednostki na wykresie i w tabelce.'
```

## Skąd wziąć pierwszy pierwiastek? Pierwiastki całkowite wielomianu

Twierdzenie Bézouta mówi: jeśli znajdziesz liczbę $c$, dla której $W(c) = 0$, to możesz podzielić wielomian $W(x)$ przez $(x - c)$ i obniżyć jego stopień. Pojawia się jednak kluczowe pytanie: **w jaki sposób znaleźć liczbę $c$, skoro liczb całkowitych jest nieskończenie wiele?**

Zanim podamy twierdzenie, zobaczmy prosty mechanizm algebraiczny na wielomianie trzeciego stopnia o współczynnikach całkowitych:

$$
W(x) = a_3 x^3 + a_2 x^2 + a_1 x + a_0 \qquad (a_3, a_2, a_1, a_0 \in \mathbb{Z},\ a_0 \neq 0)
$$

Załóżmy, że pewna liczba całkowita $c \in \mathbb{Z}$ jest pierwiastkiem tego wielomianu, czyli spełnia równanie:

$$
a_3 c^3 + a_2 c^2 + a_1 c + a_0 = 0
$$

Przenieśmy wyraz wolny $a_0$ na prawą stronę równania i wyłączmy liczbę $c$ przed nawias po lewej stronie:

$$
c(a_3 c^2 + a_2 c + a_1) = -a_0
$$

Spójrz na oba czynniki po lewej stronie: liczba $c$ jest całkowita, a wyrażenie w nawiasie $(a_3 c^2 + a_2 c + a_1)$ powstało przez mnożenie i dodawanie samych liczb całkowitych, więc również jest **liczbą całkowitą**! Równość $c \cdot (\text{liczba całkowita}) = -a_0$ oznacza wprost, że liczba całkowita $c$ dzieli $-a_0$, a więc **musi dzielić wyraz wolny $a_0$** (ponieważ jeśli $c \cdot k = -a_0$ dla pewnej liczby całkowitej $k$, to $c \cdot (-k) = a_0$)!

Dokładnie ten sam argument działa dla wielomianu dowolnego stopnia $n$. Zamiast przeszukiwać nieskończenie wiele liczb, wystarczy sprawdzić skończony zbiór dzielników całkowitych wyrazu wolnego $a_0$ (pamiętając o dzielnikach zarówno **dodatnich**, jak i **ujemnych**!).

```callout
kind: definicja
title: Twierdzenie o pierwiastkach całkowitych wielomianu
text: |
  Jeżeli wielomian $W(x) = a_n x^n + a_{n-1} x^{n-1} + \dots + a_1 x + a_0$ ma **wszystkie współczynniki całkowite** oraz niezerowy wyraz wolny $a_0 \neq 0$, to każdy **pierwiastek całkowity** $c$ tego wielomianu jest dzielnikiem całkowitym wyrazu wolnego $a_0$.

  (Jeśli wyraz wolny wynosi $a_0 = 0$, to liczba $0$ jest natychmiast pierwiastkiem wielomianu – wyłączamy wtedy najpierw najwyższą możliwą potęgę zmiennej $x$ przed nawias, a twierdzenie stosujemy do wielomianu pozostałego w nawiasie.)
```

```callout
kind: uwaga
title: Dzielnik wyrazu wolnego to tylko kandydat, nie gwarancja!
text: 'Twierdzenie zawęża listę podejrzanych liczb do dzielników wyrazu wolnego, ale nie oznacza, że każdy dzielnik jest pierwiastkiem. Każdą liczbę kandydującą trzeba sprawdzić przez podstawienie do wzoru $W(c)$. Jeśli żaden z dzielników wyrazu wolnego nie zeruje wielomianu, oznacza to jedynie, że wielomian nie ma pierwiastków całkowitych (nadal może mieć pierwiastki ułamkowe lub niewymierne).'
```

```scene
model: matematyka/fala-wielomianu-krotnosc
title: Polowanie na pierwiastek wśród dzielników
caption: 'Romby na osi to dzielniki wyrazu wolnego $6$ – jedyni kandydaci na pierwiastki całkowite. Przesuwaj $a$ po kandydatach: pierwiastek to ten, nad którym reszta wynosi $0$.'
height: 480
params: { tryb: bezout, przyklad: kandydaci, a: 2, obniz: false, kandydaci: true }
controls:
  - { id: a, label: 'Kandydat a', type: slider, min: -6, max: 6, step: 1, value: 2 }
steps:
  - title: Osiem kandydatów
    text: 'Wyraz wolny $W(x) = x^3 - 2x^2 - 5x + 6$ to $6$. Pierwiastek całkowity musi go dzielić: $\pm 1, \pm 2, \pm 3, \pm 6$.'
    focus: kandydaci
    state: { a: 2 }
  - title: Nietrafiony kandydat
    text: 'Dla $a = 2$: $W(2) = -4$. Wykres nie dotyka osi – $2$ nie jest pierwiastkiem.'
    focus: reszta
    state: { a: 2 }
  - title: Trafienie
    text: 'Dla $a = 1$: $W(1) = 0$. Reszta $0$, więc $W(x) = (x - 1)(x^2 - x - 6)$ – iloraz odczytasz z dolnego wiersza tabelki.'
    focus: horner
    state: { a: 1 }
  - title: Pozostałe pierwiastki
    text: 'Przesuń $a$ na $-2$ i na $3$ – tam też reszta wynosi $0$. To pierwiastki trójmianu $x^2 - x - 6$, który zostaje po dzieleniu.'
    state: { a: 3 }
parts:
  - id: kandydaci
    name: Kandydaci
    text: 'Dzielniki wyrazu wolnego; pierwiastki wśród nich – w akcencie.'
  - id: reszta
    name: Reszta W(a)
    text: 'Wysokość wykresu nad kandydatem.'
  - id: horner
    name: Schemat Hornera
    text: 'Iloraz i reszta dla bieżącego kandydata.'
  - id: wykres
    name: Wykres W(x)
    text: 'Wykres w prawdziwej skali (wartości poza kadrem oznacza strzałka ↕).'
  - id: punkt
    name: Punkt (a, W(a))
    text: 'Punkt wykresu nad kandydatem.'
```

Połączmy teraz wszystkie trzy narzędzia z dzisiejszej lekcji w jednym pełnym przykładzie rozkładu wielomianu trzeciego stopnia.

```derivation
title: 'Przykład 3: Pierwiastki całkowite i rozkład'
task: 'W(x) = x^3 - 2x^2 - 5x + 6'
idea: 'Pierwiastek całkowity musi dzielić wyraz wolny: z $W(c) = 0$ wynika $c(c^2 - 2c - 5) = -6$, a w nawiasie stoi liczba całkowita. Sprawdzamy więc tylko dzielniki liczby $6$. Gdy któryś zeruje wielomian, twierdzenie Bézouta pozwala podzielić przez $(x - c)$ i obniżyć stopień do trójmianu kwadratowego.'
steps:
  - text: 'Współczynniki są całkowite, wyraz wolny to $6$. Kandydaci na pierwiastki całkowite to jego dzielniki:'
    eq: 'c \in \{-6, -3, -2, -1, 1, 2, 3, 6\}'
    op: 'Sprawdzamy najprostszego kandydata, $c = 1$'
    why: 'Każda potęga jedynki to $1$, więc $W(1)$ to po prostu suma współczynników.'
  - eq: 'W(1) = 1 - 2 - 5 + 6 = 0'
    op: 'Dzielimy $W(x)$ przez $(x - 1)$ schematem Hornera'
    why: 'Twierdzenie Bézouta: skoro $W(1) = 0$, to $(x - 1)$ dzieli $W(x)$ bez reszty. Schemat Hornera dla $a = 1$ i współczynników $1, -2, -5, 6$ daje $1$, $1 \cdot 1 - 2 = -1$, $1 \cdot (-1) - 5 = -6$ i resztę $1 \cdot (-6) + 6 = 0$.'
  - eq: 'W(x) = (x - 1)(x^2 - x - 6)'
    op: 'Rozkładamy trójmian $x^2 - x - 6$ na czynniki'
    why: '$\Delta = (-1)^2 - 4 \cdot 1 \cdot (-6) = 25$, $\sqrt{\Delta} = 5$, więc pierwiastki to $\frac{1 - 5}{2} = -2$ i $\frac{1 + 5}{2} = 3$. Trójmian $ax^2 + bx + c$ o pierwiastkach $x_1$, $x_2$ to $a(x - x_1)(x - x_2)$, a tu $a = 1$.'
final: 'W(x) = (x - 1)(x + 2)(x - 3)'
result: 'Pierwiastkami wielomianu są liczby $-2$, $1$ oraz $3$ – wszystkie trzy są na liście dzielników liczby $6$.'
```

```steps
title: Cztery kroki od wielomianu trzeciego stopnia do jego rozkładu
steps:
  - icon: 1
    title: Sprawdź wyraz wolny
    text: 'Jeśli wyraz wolny wynosi $0$, wyłącz najwyższą wspólną potęgę zmiennej $x$ przed nawias. Jeśli wyraz wolny $a_0$ jest różny od zera, wypisz wszystkie jego dzielniki całkowite (dodatnie i ujemne).'
  - icon: 2
    title: Znajdź jeden pierwiastek całkowity
    text: 'Podstawiaj kolejne dzielniki (zacznij od $1$, $-1$, $2$, $-2$), aż trafisz na liczbę $c$, dla której $W(c) = 0$.'
  - icon: 3
    title: Obniż stopień wielomianu twierdzeniem Bézouta
    text: 'Podziel wielomian $W(x)$ przez dwumian $(x - c)$ pisemnie albo schematem Hornera. Reszta musi wyjść dokładnie $0$ – to natychmiastowa kontrola rachunków!'
  - icon: 4
    title: Rozwiąż otrzymany trójmian kwadratowy
    text: 'Dla ilorazu $Q(x)$ stopnia drugiego oblicz wyróżnik $\Delta$. Jeśli $\Delta \ge 0$, wyznaczysz pozostałe pierwiastki (także ułamkowe lub niewymierne) i pełny rozkład; jeśli $\Delta < 0$, czynnik $Q(x)$ jest już nierozkładalny.'
done: Strategia opanowana!
```

## Zadania do samodzielnego rozwiązania

```reveal
title: Zadanie 1 – Dzielenie wielomianu z brakującą potęgą i sprawdzenie reszty
prompt: 'Podziel wielomian $W(x) = 3x^3 - 4x + 5$ przez dwumian $(x + 2)$, zapisz równość $W(x) = (x + 2)Q(x) + R$, a następnie sprawdź otrzymaną resztę za pomocą twierdzenia o reszcie.'
hint: 'Wpisz brakujący wyraz $0x^2$ do dzielnej i pamiętaj, że w dwumianie $(x + 2)$ liczba $a$ wynosi $-2$.'
idea: 'Dzielimy pisemnie, kasując kolejno najwyższe potęgi; brakujące $x^2$ wpisujemy jako $0x^2$. Dzielnik $(x + 2)$ to $(x - (-2))$, więc w twierdzeniu o reszcie $a = -2$: reszta musi być równa $W(-2)$.'
parts:
  - label: 'Dzielenie'
    task: '(3x^3 - 4x + 5) : (x + 2)'
    steps:
      - eq: 'W(x) = 3x^3 + 0x^2 - 4x + 5'
        op: 'Pierwszy wyraz ilorazu: $3x^3 : x = 3x^2$. Odejmujemy $3x^2(x + 2) = 3x^3 + 6x^2$'
        why: 'Iloczyn ma ten sam wyraz $3x^3$ co dzielna, więc odjęcie go kasuje trzecią potęgę. Wpisane $0x^2$ pozwala bezpiecznie policzyć $0x^2 - 6x^2 = -6x^2$.'
      - eq: '(3x^3 + 0x^2 - 4x + 5) - (3x^3 + 6x^2) = -6x^2 - 4x + 5'
        op: 'Drugi wyraz ilorazu: $-6x^2 : x = -6x$. Odejmujemy $(-6x)(x + 2) = -6x^2 - 12x$'
        why: 'Odejmując nawias, zmieniamy znaki obu wyrazów: $-4x - (-12x) = -4x + 12x = 8x$.'
      - eq: '(-6x^2 - 4x + 5) - (-6x^2 - 12x) = 8x + 5'
        op: 'Trzeci wyraz ilorazu: $8x : x = 8$. Odejmujemy $8(x + 2) = 8x + 16$'
      - eq: '(8x + 5) - (8x + 16) = -11'
        op: 'Zbieramy iloraz $3x^2 - 6x + 8$ i resztę $-11$'
    final: '3x^3 - 4x + 5 = (x + 2)(3x^2 - 6x + 8) - 11'
  - label: 'Sprawdzenie reszty'
    task: 'W(-2)'
    steps:
      - eq: 'W(-2) = 3 \cdot (-2)^3 - 4 \cdot (-2) + 5'
        op: 'Liczymy: $(-2)^3 = -8$, $3 \cdot (-8) = -24$, $-4 \cdot (-2) = 8$'
        why: 'Nieparzysta potęga liczby ujemnej jest ujemna, a iloczyn dwóch liczb ujemnych – dodatni.'
      - eq: 'W(-2) = -24 + 8 + 5'
        op: 'Dodajemy'
    final: 'W(-2) = -11'
result: 'Iloraz to $Q(x) = 3x^2 - 6x + 8$, a reszta $R = -11$. Twierdzenie o reszcie potwierdza wynik: $W(-2) = -11 = R$.'
```

```reveal
title: Zadanie 2 – Wyznaczanie dwóch parametrów z twierdzenia Bézouta i twierdzenia o reszcie
prompt: 'Wielomian $W(x) = x^3 + px^2 + qx - 6$ jest podzielny przez dwumian $(x - 2)$, a przy dzieleniu przez dwumian $(x + 1)$ daje resztę równą $-12$. Wyznacz wartości parametrów $p$ i $q$.'
hint: 'Zapisz oba warunki jako równania na wartości wielomianu: $W(2) = 0$ oraz $W(-1) = -12$, a następnie rozwiąż układ dwóch równań liniowych.'
idea: 'Oba warunki zamieniamy na wartości wielomianu. Podzielność przez $(x - 2)$ to z twierdzenia Bézouta $W(2) = 0$, a reszta $-12$ z dzielenia przez $(x + 1) = (x - (-1))$ to z twierdzenia o reszcie $W(-1) = -12$. Dostajemy układ dwóch równań liniowych z $p$ i $q$.'
steps:
  - label: 'Warunki'
    eq: 'W(2) = 0 \quad \text{oraz} \quad W(-1) = -12'
    op: 'Podstawiamy $x = 2$ i $x = -1$ do wzoru $W(x) = x^3 + px^2 + qx - 6$'
  - eq: '\begin{cases} 2^3 + p \cdot 2^2 + q \cdot 2 - 6 = 0 \\ (-1)^3 + p \cdot (-1)^2 + q \cdot (-1) - 6 = -12 \end{cases}'
    op: 'Liczymy potęgi i iloczyny'
    why: '$2^3 = 8$ i $2^2 = 4$, a $(-1)^3 = -1$ i $(-1)^2 = 1$ – nieparzysta potęga minus jedynki zostawia minus, parzysta go usuwa.'
  - eq: '\begin{cases} 8 + 4p + 2q - 6 = 0 \\ -1 + p - q - 6 = -12 \end{cases}'
    op: 'Łączymy liczby: $8 - 6 = 2$ oraz $-1 - 6 = -7$'
  - eq: '\begin{cases} 4p + 2q + 2 = 0 \\ p - q - 7 = -12 \end{cases}'
    op: 'Pierwsze równanie dzielimy przez $2$, do drugiego dodajemy $7$'
    why: 'Podzielenie obu stron przez tę samą liczbę i dodanie tej samej liczby do obu stron nie zmienia rozwiązań – jak na wadze.'
  - eq: '\begin{cases} 2p + q + 1 = 0 \\ p - q = -5 \end{cases}'
    op: 'W pierwszym równaniu odejmujemy $1$ od obu stron'
  - label: 'Rozwiązanie układu'
    eq: '\begin{cases} 2p + q = -1 \\ p - q = -5 \end{cases}'
    op: 'Dodajemy równania stronami'
    why: 'Przy $q$ stoją $+1$ i $-1$, więc po dodaniu $q$ znika. Dodajemy równe do równych, więc wynik też jest równością: $(2p + q) + (p - q) = -1 + (-5)$.'
  - eq: '3p = -6'
    op: 'Dzielimy obie strony przez $3$'
  - eq: 'p = -2'
    op: 'Podstawiamy $p = -2$ do równania $p - q = -5$'
    why: 'Znając $p$, dostajemy równanie z jedną niewiadomą $q$.'
  - eq: '-2 - q = -5'
    op: 'Dodajemy $2$ do obu stron'
  - eq: '-q = -3'
    op: 'Mnożymy obie strony przez $-1$'
final: 'p = -2, \quad q = 3'
result: 'Sprawdzenie dla $W(x) = x^3 - 2x^2 + 3x - 6$: $W(2) = 8 - 8 + 6 - 6 = 0$ oraz $W(-1) = -1 - 2 - 3 - 6 = -12$.'
```

```reveal
title: Zadanie 3 – Wszystkie pierwiastki całkowite i pełny rozkład wielomianu
prompt: 'Wyznacz wszystkie pierwiastki całkowite wielomianu $W(x) = 2x^3 - 3x^2 - 8x - 3$, a następnie rozłóż wielomian $W(x)$ na czynniki liniowe.'
hint: 'Sprawdź dzielniki wyrazu wolnego $-3$. Po znalezieniu jednego pierwiastka podziel wielomian przez odpowiedni dwumian liniowy i rozwiąż powstałe równanie kwadratowe.'
idea: 'Pierwiastek całkowity musi dzielić wyraz wolny $-3$, więc kandydatami są $\pm 1$ i $\pm 3$. Po znalezieniu jednego pierwiastka $c$ dzielimy przez $(x - c)$ (twierdzenie Bézouta) i rozkładamy otrzymany trójmian. Przy $x^3$ stoi $2$, więc trójmian może mieć też pierwiastek ułamkowy – a taki nie jest całkowity.'
steps:
  - text: 'Kandydaci – dzielniki wyrazu wolnego $-3$:'
    eq: 'c \in \{-3, -1, 1, 3\}'
    op: 'Sprawdzamy $c = 1$'
  - eq: 'W(1) = 2 - 3 - 8 - 3 = -12'
    op: 'To nie zero – sprawdzamy $c = -1$'
  - eq: 'W(-1) = 2 \cdot (-1)^3 - 3 \cdot (-1)^2 - 8 \cdot (-1) - 3 = -2 - 3 + 8 - 3 = 0'
    op: 'Dzielimy $W(x)$ przez $(x + 1)$ schematem Hornera'
    why: 'Twierdzenie Bézouta: $W(-1) = 0$, więc $x - (-1) = x + 1$ dzieli $W(x)$ bez reszty. Schemat Hornera dla $a = -1$ i współczynników $2, -3, -8, -3$ daje $2$, $-1 \cdot 2 - 3 = -5$, $-1 \cdot (-5) - 8 = -3$ i resztę $-1 \cdot (-3) - 3 = 0$.'
  - eq: 'W(x) = (x + 1)(2x^2 - 5x - 3)'
    op: 'Szukamy pierwiastków trójmianu $2x^2 - 5x - 3$'
    why: '$\Delta = (-5)^2 - 4 \cdot 2 \cdot (-3) = 25 + 24 = 49$, $\sqrt{\Delta} = 7$, więc pierwiastki to $\frac{5 - 7}{4}$ i $\frac{5 + 7}{4}$.'
  - eq: 'x_2 = -\frac{1}{2}, \qquad x_3 = 3'
    op: 'Trójmian zapisujemy w postaci iloczynowej'
    why: 'Trójmian o pierwiastkach $x_2$, $x_3$ to $a(x - x_2)(x - x_3)$, gdzie $a = 2$ to współczynnik przy $x^2$ – bez tej dwójki iloczyn miałby przy $x^2$ jedynkę.'
  - eq: 'W(x) = (x + 1) \cdot 2\left(x + \frac{1}{2}\right)(x - 3)'
    op: 'Włączamy $2$ do nawiasu z ułamkiem'
    why: 'Z rozdzielności mnożenia $2\left(x + \frac{1}{2}\right) = 2x + 1$ – ułamek znika.'
final: 'W(x) = (x + 1)(2x + 1)(x - 3)'
result: 'Pierwiastkami wielomianu są $-1$, $-\frac{1}{2}$ i $3$, ale **całkowite** są tylko liczby $-1$ oraz $3$.'
```

## Sprawdź się

```quiz
title: Sprawdź, jak pewnie stosujesz twierdzenie o reszcie, twierdzenie Bézouta i pierwiastki całkowite
questions:
  - question: 'Ile wynosi reszta z dzielenia wielomianu $W(x) = x^4 - 3x^2 + 2x - 5$ przez dwumian $(x + 1)$?'
    options:
      - text: '$-5$'
        feedback: 'Liczba $-5$ to wartość $W(1)$, czyli reszta z dzielenia przez $(x - 1)$. Dla dzielnika $(x + 1)$ podstawiamy $x = -1$.'
      - text: '$-1$'
        feedback: 'Dla $x = -1$ kolejne składniki to $1$, $-3$, $-2$ oraz $-5$, a ich suma daje $-9$, nie $-1$. Sprawdź znaki wszystkich potęg liczby $(-1)$.'
      - text: '$1$'
        feedback: 'Sprawdź znaki przy składniku $-3x^2$ oraz przy wyrazie $2x$: dla $x = -1$ mamy $(-1)^2 = 1$, więc $-3 \cdot (-1)^2 = -3$, a $2 \cdot (-1) = -2$.'
      - text: '$-9$'
        correct: true
    explanation: |
      Dwumian $(x + 1)$ ma postać $(x - (-1))$, więc z twierdzenia o reszcie szukana reszta wynosi $W(-1)$:

      $$
      W(-1) = (-1)^4 - 3 \cdot (-1)^2 + 2 \cdot (-1) - 5
      $$

      Obliczamy poszczególne składniki:

      $$
      W(-1) = 1 - 3 - 2 - 5
      $$

      Zatem szukana reszta wynosi:

      $$
      R = -9
      $$
  - question: 'Dla jakiej wartości parametru $k$ wielomian $W(x) = x^3 + kx - 10$ jest podzielny przez dwumian $(x - 2)$?'
    options:
      - text: '$k = 1$'
        correct: true
      - text: '$k = -1$'
        feedback: 'Dla $k = -1$ wartość $W(2)$ wynosi $8 - 2 - 10 = -4$, co nie jest zerem.'
      - text: '$k = 9$'
        feedback: 'Dla $k = 9$ wartość $W(2)$ wynosi $8 + 18 - 10 = 16$, co nie jest zerem (wynik $k = 9$ powstaje przy błędnym przekształceniu równania $8 + 2k - 10 = 0$ na $2k = 18$ zamiast $2k = 2$).'
      - text: '$k = 3$'
        feedback: 'Dla $k = 3$ wartość $W(2)$ wynosi $8 + 6 - 10$, czyli $4$, a więc nie jest zerem.'
    explanation: |
      Z twierdzenia Bézouta wielomian $W(x)$ jest podzielny przez $(x - 2)$ wtedy i tylko wtedy, gdy $W(2) = 0$:

      $$
      2^3 + k \cdot 2 - 10 = 0
      $$

      Obliczamy potęgę $2^3 = 8$:

      $$
      8 + 2k - 10 = 0
      $$

      Upraszczamy wyrazy liczbowe ($8 - 10 = -2$):

      $$
      2k - 2 = 0
      $$

      Dodajemy $2$ do obu stron równania:

      $$
      2k = 2
      $$

      Dzielimy obie strony przez $2$ i otrzymujemy:

      $$
      k = 1
      $$
  - question: 'Która z poniższych liczb na pewno **nie może** być pierwiastkiem całkowitym wielomianu $W(x) = 3x^3 - 7x^2 + 4x - 12$?'
    options:
      - text: '$-4$'
        feedback: 'Liczba $-4$ dzieli wyraz wolny $-12$, więc jest poprawnym kandydatem na pierwiastek całkowity.'
      - text: '$3$'
        feedback: 'Liczba $3$ dzieli wyraz wolny $-12$, więc może być pierwiastkiem całkowitym (należałoby to dopiero sprawdzić podstawieniem).'
      - text: '$5$'
        correct: true
      - text: '$-12$'
        feedback: 'Każda niezerowa liczba dzieli samą siebie, więc $-12$ jest dzielnikiem wyrazu wolnego $-12$.'
    explanation: |
      Wielomian $W(x) = 3x^3 - 7x^2 + 4x - 12$ ma wszystkie współczynniki całkowite, a jego wyraz wolny wynosi $a_0 = -12$.

      Każdy pierwiastek całkowity tego wielomianu musi być dzielnikiem liczby $-12$. Spośród podanych czterech liczb wyłącznie liczba $5$ nie dzieli liczby $-12$, więc liczba $5$ na pewno nie może być pierwiastkiem wielomianu $W(x)$.
  - question: 'Wielomian $W(x)$ stopnia $5$ podzielono przez dwumian $(x - 3)$. Co można z całą pewnością stwierdzić o ilorazie $Q(x)$ oraz reszcie $R$?'
    options:
      - text: 'Iloraz $Q(x)$ ma stopień $5$, a reszta $R$ jest wielomianem stopnia $1$.'
        feedback: 'Stopień ilorazu jest mniejszy od stopnia dzielnej o stopień dzielnika, a reszta musi mieć stopień niższy niż stopień dwumianu $(x - 3)$.'
      - text: 'Iloraz $Q(x)$ ma stopień $4$, a reszta $R$ jest stałą równą $W(3)$.'
        correct: true
      - text: 'Iloraz $Q(x)$ ma stopień $4$, a reszta $R$ jest stałą równą $W(-3)$.'
        feedback: 'Dwumian dzielnika to $(x - 3)$, więc podstawiamy liczbę $a = 3$, a nie $-3$.'
      - text: 'Iloraz $Q(x)$ ma stopień $3$, a reszta $R$ wynosi zawsze $0$.'
        feedback: 'Dzielenie przez dwumian stopnia $1$ obniża stopień wielomianu o $1$ (z $5$ do $4$), a reszta wynosi $0$ wyłącznie wtedy, gdy $3$ jest pierwiastkiem wielomianu.'
    explanation: |
      Z zapisu $W(x) = (x - 3) \cdot Q(x) + R$ wynika, że suma stopni czynników $(x - 3)$ oraz $Q(x)$ równa się stopniowi wielomianu $W(x)$, czyli $5$.

      Ponieważ dwumian $(x - 3)$ ma stopień $1$, iloraz $Q(x)$ ma stopień $5 - 1 = 4$. Reszta $R$ ma stopień mniejszy od $1$, więc jest liczbą stałą równą $W(3)$.
```

## Podsumowanie

- **Dzielenie wielomianu przez dwumian $(x - a)$** zapisujemy w postaci $W(x) = (x - a)Q(x) + R$, gdzie dla dzielnej stopnia $n \ge 1$ stopień ilorazu $Q(x)$ wynosi $n - 1$, a reszta $R$ jest stałą liczbą rzeczywistą.
- **Podczas dzielenia pisemnego i w schemacie Hornera** zawsze wpisujemy $0$ w miejscu brakujących potęg zmiennej $x$ oraz uważnie odczytujemy liczbę $a$ (dla dzielnika $(x + c)$ mamy $a = -c$).
- **Twierdzenie o reszcie** głosi, że reszta z dzielenia wielomianu $W(x)$ przez dwumian $(x - a)$ wynosi dokładnie $W(a)$ – pozwala to wyznaczać reszty i parametry bez wykonywania całego dzielenia.
- **Twierdzenie Bézouta** łączy podzielność z pierwiastkami: wielomian $W(x)$ jest podzielny przez $(x - a)$ wtedy i tylko wtedy, gdy $W(a) = 0$.
- **Twierdzenie o pierwiastkach całkowitych** zawęża poszukiwania całkowitych pierwiastków wielomianu o współczynnikach całkowitych (z $a_0 \neq 0$) wyłącznie do dodatnich i ujemnych dzielników wyrazu wolnego $a_0$.
