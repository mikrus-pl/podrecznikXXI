---
title: 'Dzielenie wielomianu przez (x − a), twierdzenie o reszcie i twierdzenie Bézouta'
requirements: ["II.5", "II.6"]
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

Teraz przenieśmy tę samą ideę do świata wielomianów. Pamiętasz, że wielomian taki jak $W(x) = 2x^3 - 5x^2 + 7$ przypomina liczbę zapisaną w systemie pozycyjnym, w którym zamiast podstawy $10$ stoi zmienna $x$. Gdy dzielimy wielomian $W(x)$ przez dwumian pierwszego stopnia $(x - a)$, otrzymujemy jedyny iloraz wielomianowy $Q(x)$ oraz resztę $R$:

$$
W(x) = (x - a) \cdot Q(x) + R
$$

Jaki stopień może mieć reszta $R$? Tak jak w liczbach reszta musiała być mniejsza od dzielnika, tak w wielomianach **stopień reszty musi być ściśle mniejszy od stopnia dzielnika**. Ponieważ dzielnik $(x - a)$ ma stopień $1$, reszta $R$ nie może zawierać zmiennej $x$ – reszta $R$ jest zawsze **pojedynczą liczbą rzeczywistą** (wielomianem stopnia $0$ albo zerem).

Po co w ogóle potrzebujemy dzielenia wielomianów i twierdzenia Bézouta? Na poziomie podstawowym rozwiązywało się wyłącznie równania wielomianowe podane od razu w postaci iloczynowej albo takie, w których działało proste grupowanie wyrazów.

Spójrz jednak na wielomian $W(x) = x^3 - 2x^2 - 5x + 6$: tutaj proste grupowanie par sąsiednich wyrazów zawodzi, a znany ze szkoły wzór z wyróżnikiem $\Delta$ działa tylko dla równań drugiego stopnia. Dzisiejsze trzy narzędzia – wyznaczanie pierwiastka całkowitego, twierdzenie Bézouta i dzielenie przez $(x - a)$ – pozwalają rozbić wielomian trzeciego stopnia na iloczyn dwumianu liniowego i trójmianu kwadratowego, z którym radzisz sobie bez problemu.

```recap
title: Zanim zaczniesz – przypomnij sobie wielomiany z poziomu podstawowego
prompt: Jeśli chcesz odświeżyć budowę wielomianu, jego stopień lub rozwiązywanie równań w postaci iloczynowej, zajrzyj na poniższe karty.
tabs:
  - label: Wielomian i jego stopień
    text: 'Wielomian jednej zmiennej ma postać $W(x) = a_n x^n + \dots + a_1 x + a_0$. Najwyższy wykładnik $n$ przy niezerowym współczynniku $a_n$ to stopień wielomianu, a liczba $a_0$ to wyraz wolny. Przy mnożeniu wielomianów ich stopnie się dodają.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/dzialania-na-wielomianach
    linkLabel: Wróć do działań na wielomianach
  - label: Równania w postaci iloczynowej
    text: 'Iloczyn czynników jest równy zeru wtedy i tylko wtedy, gdy co najmniej jeden z czynników jest równy zeru. Liczbę $a$, dla której $W(a) = 0$, nazywamy pierwiastkiem wielomianu $W(x)$.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/rownania-wielomianowe-w-postaci-iloczynowej
    linkLabel: Wróć do równań w postaci iloczynowej
  - label: Wyłączanie przed nawias
    text: 'Jeśli wyraz wolny wielomianu jest równy zero (np. $W(x) = x^3 - 4x^2 + 3x$), pierwszym krokiem jest wyłączenie zmiennej $x$ przed nawias, co natychmiast daje pierwiastek $x = 0$.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-ii-1
    linkLabel: Wróć do wyłączania przed nawias
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Skoro przy mnożeniu wielomianów stopnie się dodają, to po podzieleniu wielomianu stopnia $n \ge 1$ przez dwumian $(x - a)$ stopnia $1$ iloraz $Q(x)$ ma zawsze stopień $n - 1$. Znalezienie jednego pierwiastka i podzielenie wielomianu sprowadza zadanie trzeciego stopnia do znanego równania kwadratowego.'
```

## Jak podzielić wielomian przez dwumian liniowy

Dzielenie wielomianu $W(x)$ przez dwumian $(x - a)$ działa według tej samej zasady co dzielenie pisemne liczb, tylko zamiast redukować kolejno setki i dziesiątki, w każdym kroku kasujemy **najwyższą pozostałą potęgę zmiennej $x$**.

Zanim rozpoczniesz dzielenie, uporządkuj składniki wielomianu $W(x)$ od najwyższej potęgi do wyrazu wolnego i **wpisz zero przy każdej brakującej potędze**. Na przykład wielomian $W(x) = 2x^3 - 5x^2 + 7$ nie ma wyrazu z pierwszą potęgą $x$, więc zapisujemy ten wielomian jako $2x^3 - 5x^2 + 0x + 7$. Pominięcie zera w zapisie wielomianu byłoby takim samym błędem jak pominięcie cyfry $0$ w liczbie $207$.

```derivation
title: Przykład 1 – Dzielenie wielomianu 2x³ − 5x² + 7 przez (x − 2) krok po kroku
intro: 'Wyznaczymy iloraz $Q(x)$ oraz resztę $R$ z dzielenia wielomianu $W(x) = 2x^3 - 5x^2 + 0x + 7$ przez dwumian $(x - 2)$, kasując po kolei najwyższe potęgi zmiennej $x$.'
steps:
  - label: Krok 1 – Uporządkowanie dzielnej z brakującą potęgą
    text: 'Wypisujemy pełną postać dzielnej $W(x)$ z wyrazem $0x$.'
    eq: 'W(x) = 2x^3 - 5x^2 + 0x + 7'
    op: 'Dzielimy wyraz wiodący $2x^3$ przez $x$, dostając pierwszy wyraz ilorazu $2x^2$, i odejmujemy iloczyn $2x^2(x - 2)$'
    why: 'Iloczyn $2x^2(x - 2) = 2x^3 - 4x^2$ ma dokładnie taki sam wyraz najwyższego stopnia jak dzielna, więc po odjęciu tego iloczynu od dzielnej zniknie składnik z $x^3$.'
  - label: Krok 2 – Pierwsza reszta cząstkowa (po skasowaniu $x^3$)
    eq: '(2x^3 - 5x^2 + 0x + 7) - (2x^3 - 4x^2) = -x^2 + 0x + 7'
    op: 'Dzielimy wyraz wiodący $-x^2$ przez $x$, dostając drugi wyraz ilorazu $(-x)$, i odejmujemy iloczyn $(-x)(x - 2)$'
    why: 'Iloczyn $(-x)(x - 2) = -x^2 + 2x$ likwiduje potęgę $x^2$. Pamiętamy o zmianie obu znaków przy odejmowaniu: $0x - 2x = -2x$.'
  - label: Krok 3 – Druga reszta cząstkowa (po skasowaniu $x^2$)
    eq: '(-x^2 + 0x + 7) - (-x^2 + 2x) = -2x + 7'
    op: 'Dzielimy wyraz wiodący $-2x$ przez $x$, dostając trzeci wyraz ilorazu $(-2)$, i odejmujemy iloczyn $(-2)(x - 2)$'
    why: 'Iloczyn $(-2)(x - 2) = -2x + 4$ usuwa ostatnią potęgę zmiennej $x$, pozostawiając stałą resztę liczbową.'
  - label: Krok 4 – Końcowa reszta z dzielenia
    eq: '(-2x + 7) - (-2x + 4) = 3'
    op: 'Zbieramy wszystkie trzy wyrazy ilorazu $Q(x) = 2x^2 - x - 2$ oraz końcową resztę $R = 3$'
    why: 'Każde odjęcie odpowiadało wydzieleniu kolejnego składnika wielomianu $Q(x)$, a końcowa liczba $3$ nie zawiera już zmiennej $x$, więc kończymy dzielenie.'
  - label: Krok 5 – Zapis równości dzielenia z resztą
    eq: '2x^3 - 5x^2 + 7 = (x - 2)(2x^2 - x - 2) + 3'
    note: 'Zatrzymaj się na chwilę i oblicz wartość $W(2)$: $2 \cdot 2^3 - 5 \cdot 2^2 + 7$ wynosi $16 - 20 + 7$, czyli dokładnie $3$ – tyle samo, ile wyniosła reszta $R$!'
result: 'Ilorazem dzielenia jest wielomian $Q(x) = 2x^2 - x - 2$, a reszta wynosi $R = 3$.'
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

W przykładzie 1 wydarzyła się zadziwiająca zbieżność: dzieląc wielomian $W(x) = 2x^3 - 5x^2 + 7$ przez $(x - 2)$, dostaliśmy resztę $R = 3$, a podstawiając liczbę $x = 2$ do wielomianu $W(x)$, również dostaliśmy $W(2) = 3$. Czy to był szczęśliwy przypadek, czy uniwersalne prawo?

Sprawdźmy ten związek ogólnym dowodem, który zajmuje zaledwie trzy wiersze.

```derivation
title: Dowód twierdzenia o reszcie oraz twierdzenia Bézouta
intro: 'Pokażemy, że dla każdego wielomianu $W(x)$ i każdej liczby rzeczywistej $a$ reszta z dzielenia przez $(x - a)$ jest równa wartości $W(a)$.'
steps:
  - label: Krok 1 – Zapis dzielenia z resztą
    text: 'Każdy wielomian $W(x)$ można zapisać jako iloczyn dzielnika $(x - a)$ przez iloraz $Q(x)$ powiększony o stałą resztę $R \in \mathbb{R}$.'
    eq: 'W(x) = (x - a) \cdot Q(x) + R'
    op: 'Podstawiamy liczbę $x = a$ w miejsce zmiennej $x$ po obu stronach tożsamości'
    why: 'Równość zachodzi dla każdej liczby rzeczywistej $x$, więc możemy wybrać dokładnie taką wartość zmiennej, która wyzeruje czynnik $(x - a)$ i usunie nieznany iloraz $Q(x)$.'
  - label: Krok 2 – Podstawienie $x = a$
    eq: 'W(a) = (a - a) \cdot Q(a) + R'
    op: 'Wykorzystujemy fakt, że $a - a = 0$ oraz $0 \cdot Q(a) = 0$'
    why: 'Niezależnie od tego, jak skomplikowany był wielomian ilorazu $Q(x)$, iloczyn $0 \cdot Q(a)$ zawsze znika.'
  - label: Krok 3 – Twierdzenie o reszcie
    eq: 'W(a) = R'
    op: 'Analizujemy szczególny przypadek podzielności bez reszty, czyli warunek $R = 0$'
    why: 'Wielomian $W(x)$ jest podzielny przez dwumian $(x - a)$ dokładnie wtedy, gdy reszta $R$ wynosi zero.'
  - label: Krok 4 – Twierdzenie Bézouta
    eq: 'R = 0 \iff W(a) = 0'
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

Zauważ, jak ogromną oszczędność pracy dają oba twierdzenia: jeśli zadanie pyta wyłącznie o **resztę** z dzielenia albo o **wartość parametru**, w ogóle nie musisz wykonywać długiego dzielenia wielomianów!

```derivation
title: Przykład 2 – Wyznaczanie parametru z twierdzenia o reszcie
intro: 'Wyznaczymy wartość parametru $m$, dla której reszta z dzielenia wielomianu $W(x) = x^3 - 2x^2 + mx - 5$ przez dwumian $(x + 1)$ jest równa $4$.'
steps:
  - label: Krok 1 – Odczytanie liczby $a$ z dzielnika
    text: 'Zapisujemy dzielnik $(x + 1)$ w postaci $(x - (-1))$, więc w twierdzeniu o reszcie przyjmujemy $a = -1$.'
    eq: 'W(-1) = 4'
    op: 'Podstawiamy $x = -1$ do wzoru wielomianu $W(x) = x^3 - 2x^2 + mx - 5$'
    why: 'Zgodnie z twierdzeniem o reszcie wartość $W(-1)$ jest równa szukanej reszcie $4$, co natychmiast daje równanie z jedną niewiadomą $m$.'
  - label: Krok 2 – Zapis równania z parametrem $m$
    eq: '(-1)^3 - 2 \cdot (-1)^2 + m \cdot (-1) - 5 = 4'
    op: 'Obliczamy potęgi liczby $(-1)$: $(-1)^3 = -1$ oraz $(-1)^2 = 1$'
    why: 'Uważnie wyznaczamy znaki przy parzystej i nieparzystej potędze liczby ujemnej.'
  - label: Krok 3 – Uproszczenie lewej strony
    eq: '-1 - 2 - m - 5 = 4'
    op: 'Dodajemy liczby po lewej stronie: $-1 - 2 - 5 = -8$'
    why: 'Redukujemy wyrazy liczbowe, aby wyznaczyć parametr $m$.'
  - label: Krok 4 – Równanie liniowe względem $m$
    eq: '-m - 8 = 4'
    op: 'Dodajemy $8$ do obu stron równania'
    why: 'Przenosimy wyraz liczbowy $-8$ na prawą stronę, aby wyizolować wyraz $-m$ z niewiadomym parametrem.'
  - label: Krok 5 – Wyznaczenie $-m$
    eq: '-m = 12'
    op: 'Mnożymy obie strony równania przez $(-1)$'
    why: 'Zmieniamy znak po obu stronach równania, aby wyznaczyć dokładną wartość parametru $m$.'
  - label: Krok 6 – Wartość parametru
    eq: 'm = -12'
    note: 'Sprawdzenie dla $m = -12$: $W(-1) = -1 - 2 + (-12)\cdot(-1) - 5$, czyli $-3 + 12 - 5 = 4$.'
result: 'Reszta z dzielenia wielomianu $W(x)$ przez dwumian $(x + 1)$ wynosi $4$ wyłącznie dla parametru $m = -12$.'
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
title: Przykład 3 – Wyznaczenie pierwiastków całkowitych i rozkład wielomianu
intro: 'Wyznaczymy wszystkie pierwiastki wielomianu $W(x) = x^3 - 2x^2 - 5x + 6$ oraz zapiszemy ten wielomian w postaci iloczynowej.'
steps:
  - label: Krok 1 – Lista kandydatów na pierwiastki całkowite
    text: 'Wszystkie współczynniki wielomianu $W(x)$ są całkowite, a wyraz wolny wynosi $a_0 = 6$. Wypisujemy wszystkie całkowite dzielniki liczby $6$.'
    eq: 'c \in \{-6, -3, -2, -1, 1, 2, 3, 6\}'
    op: 'Zaczynamy sprawdzanie od najprostszych kandydatów: najpierw obliczamy $W(1)$'
    why: 'Testowanie od liczb $1$ oraz $-1$ jest najszybsze, ponieważ pierwsze i wyższe potęgi jedynki liczy się w pamięci.'
  - label: Krok 2 – Znalezienie pierwszego pierwiastka
    text: 'Podstawiamy $x = 1$: suma $1^3 - 2 \cdot 1^2 - 5 \cdot 1 + 6$ daje $1 - 2 - 5 + 6$, czyli zero.'
    eq: 'W(1) = 0'
    op: 'Na mocy twierdzenia Bézouta dzielimy wielomian $W(x)$ przez dwumian $(x - 1)$'
    why: 'Skoro $W(1) = 0$, to wielomian $W(x)$ dzieli się przez $(x - 1)$ bez reszty, a iloraz $Q(x)$ będzie już trójmianem kwadratowym.'
  - label: Krok 3 – Rozkład po podzieleniu przez $(x - 1)$
    text: 'Ze schematu Hornera dla $a = 1$ oraz współczynników $1, -2, -5, 6$ otrzymujemy kolejne współczynniki ilorazu: $1$, $1 \cdot 1 - 2 = -1$, $1 \cdot (-1) - 5 = -6$ oraz resztę $1 \cdot (-6) + 6 = 0$.'
    eq: 'W(x) = (x - 1)(x^2 - x - 6)'
    op: 'Rozkładamy trójmian kwadratowy $x^2 - x - 6$ na czynniki liniowe'
    why: 'Dla równania $x^2 - x - 6 = 0$ wyróżnik wynosi $\Delta = (-1)^2 - 4 \cdot 1 \cdot (-6) = 25$, skąd $\sqrt{\Delta} = 5$. Ze wzorów na pierwiastki otrzymujemy $x_2 = \frac{1 - 5}{2} = -2$ oraz $x_3 = \frac{1 + 5}{2} = 3$.'
  - label: Krok 4 – Pełna postać iloczynowa
    eq: 'W(x) = (x - 1)(x + 2)(x - 3)'
    note: 'Zauważ, że wszystkie trzy pierwiastki ($-2$, $1$, $3$) należą do wypisanej w kroku 1 listy dzielników liczby $6$.'
result: 'Pierwiastkami całkowitymi wielomianu $W(x)$ są liczby $-2$, $1$ oraz $3$, a jego postać iloczynowa to $W(x) = (x - 1)(x + 2)(x - 3)$.'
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
    text: 'Dla ilorazu $Q(x)$ stopnia drugiego oblicz wyróżnik $\Delta$: jeśli $\Delta \ge 0$, wyznaczysz pozostałe pierwiastki (także ułamkowe lub niewymierne) i zapiszesz pełny rozkład na czynniki liniowe; jeśli $\Delta < 0$, czynnik $Q(x)$ nie ma pierwiastków rzeczywistych i jest już nierozkładalny.'
done: Strategia opanowana!
```

## Zadania do samodzielnego rozwiązania

```reveal
title: Zadanie 1 – Dzielenie wielomianu z brakującą potęgą i sprawdzenie reszty
prompt: 'Podziel wielomian $W(x) = 3x^3 - 4x + 5$ przez dwumian $(x + 2)$, zapisz równość $W(x) = (x + 2)Q(x) + R$, a następnie sprawdź otrzymaną resztę za pomocą twierdzenia o reszcie.'
hint: 'Wpisz brakujący wyraz $0x^2$ do dzielnej i pamiętaj, że w dwumianie $(x + 2)$ liczba $a$ wynosi $-2$.'
steps:
  - label: Krok 1 – Uzupełnienie brakującej potęgi w dzielnej
    eq: 'W(x) = 3x^3 + 0x^2 - 4x + 5'
    op: 'Dzielimy $3x^3$ przez $x$ (pierwszy wyraz ilorazu to $3x^2$) i odejmujemy $3x^2(x + 2) = 3x^3 + 6x^2$'
    why: 'Eliminujemy składnik trzeciego stopnia $3x^3$. Uzupełnienie wyrazu $0x^2$ pozwala bezpiecznie obliczyć różnicę $0x^2 - 6x^2 = -6x^2$.'
  - label: Krok 2 – Pierwsza reszta cząstkowa
    eq: '(3x^3 + 0x^2 - 4x + 5) - (3x^3 + 6x^2) = -6x^2 - 4x + 5'
    op: 'Dzielimy $-6x^2$ przez $x$ (drugi wyraz ilorazu to $-6x$) i odejmujemy $(-6x)(x + 2) = -6x^2 - 12x$'
    why: 'Kasujemy składnik drugiego stopnia. Zwracamy uwagę na znaki przy odejmowaniu: $-4x - (-12x) = 8x$.'
  - label: Krok 3 – Druga reszta cząstkowa
    eq: '(-6x^2 - 4x + 5) - (-6x^2 - 12x) = 8x + 5'
    op: 'Dzielimy $8x$ przez $x$ (trzeci wyraz ilorazu to $8$) i odejmujemy $8(x + 2) = 8x + 16$'
    why: 'Usuwamy składnik liniowy i wyznaczamy stałą resztę $5 - 16 = -11$.'
  - label: Krok 4 – Zapis dzielenia z resztą
    eq: '3x^3 - 4x + 5 = (x + 2)(3x^2 - 6x + 8) - 11'
    op: 'Sprawdzamy resztę $R = -11$ twierdzeniem o reszcie dla $a = -2$'
    why: 'Skoro dzielnik to $x + 2 = x - (-2)$, wartość $W(-2)$ musi być równa otrzymanej reszcie.'
  - label: Krok 5 – Podstawienie $x = -2$ do dzielnej
    eq: 'W(-2) = 3 \cdot (-2)^3 - 4 \cdot (-2) + 5'
    op: 'Obliczamy potęgę $(-2)^3 = -8$ oraz wykonujemy mnożenia $3 \cdot (-8)$ i $-4 \cdot (-2)$'
    why: 'Zastępujemy iloczyny konkretnymi liczbami, uważając na znaki przy podnoszeniu do potęgi trzeciej i mnożeniu dwóch liczb ujemnych.'
  - label: Krok 6 – Suma składników liczbowych
    eq: 'W(-2) = -24 + 8 + 5'
    op: 'Dodajemy liczby po prawej stronie'
    why: 'Otrzymana liczba musi dokładnie pokryć się z resztą $R = -11$ wyznaczoną podczas dzielenia.'
  - label: Krok 7 – Weryfikacja reszty
    eq: 'W(-2) = -11'
result: 'Iloraz wynosi $Q(x) = 3x^2 - 6x + 8$, reszta wynosi $R = -11$, a twierdzenie o reszcie potwierdza poprawność wyniku ($W(-2) = -11$).'
```

```reveal
title: Zadanie 2 – Wyznaczanie dwóch parametrów z twierdzenia Bézouta i twierdzenia o reszcie
prompt: 'Wielomian $W(x) = x^3 + px^2 + qx - 6$ jest podzielny przez dwumian $(x - 2)$, a przy dzieleniu przez dwumian $(x + 1)$ daje resztę równą $-12$. Wyznacz wartości parametrów $p$ i $q$.'
hint: 'Zapisz oba warunki jako równania na wartości wielomianu: $W(2) = 0$ oraz $W(-1) = -12$, a następnie rozwiąż układ dwóch równań liniowych.'
steps:
  - label: Krok 1 – Przełożenie warunków na wartości wielomianu
    eq: 'W(2) = 0 \quad \text{oraz} \quad W(-1) = -12'
    op: 'Podstawiamy $x = 2$ oraz $x = -1$ do wzoru wielomianu $W(x) = x^3 + px^2 + qx - 6$'
    why: 'Twierdzenie Bézouta daje warunek $W(2) = 0$, a twierdzenie o reszcie dla dzielnika $x + 1 = x - (-1)$ daje warunek $W(-1) = -12$.'
  - label: Krok 2 – Zapis układu równań z parametrami $p$ i $q$
    eq: '\begin{cases} 2^3 + p \cdot 2^2 + q \cdot 2 - 6 = 0 \\ (-1)^3 + p \cdot (-1)^2 + q \cdot (-1) - 6 = -12 \end{cases}'
    op: 'Obliczamy potęgi i redukujemy wyrazy liczbowe w obu równaniach'
    why: 'W pierwszym równaniu otrzymujemy $8 + 4p + 2q - 6 = 0$, czyli $4p + 2q + 2 = 0$. W drugim równaniu mamy $-1 + p - q - 6 = -12$, czyli $p - q - 7 = -12$.'
  - label: Krok 3 – Uporządkowanie obu równań
    eq: '\begin{cases} 4p + 2q + 2 = 0 \\ p - q - 7 = -12 \end{cases}'
    op: 'Dzielimy pierwsze równanie przez $2$ i przenosimy wyrazy wolne na prawe strony obu równań'
    why: 'Po podzieleniu pierwszego równania przez $2$ otrzymujemy $2p + q + 1 = 0$, czyli $2p + q = -1$. W drugim równaniu po dodaniu $7$ do obu stron mamy $p - q = -5$.'
  - label: Krok 4 – Uproszczony układ równań
    eq: '\begin{cases} 2p + q = -1 \\ p - q = -5 \end{cases}'
    op: 'Dodajemy oba równania stronami'
    why: 'Współczynniki przy parametrze $q$ wynoszą $+1$ oraz $-1$, więc dodanie równań stronami natychmiast eliminuje zmienną $q$.'
  - label: Krok 5 – Równanie z jedną niewiadomą $p$
    eq: '3p = -6'
    op: 'Dzielimy obie strony równania przez $3$'
    why: 'Wyznaczamy dokładną wartość pierwszego parametru $p$.'
  - label: Krok 6 – Wartość parametru $p$
    eq: 'p = -2'
    op: 'Podstawiamy $p = -2$ do drugiego równania $p - q = -5$'
    why: 'Mając znaną wartość parametru $p$, zamieniamy drugie równanie na równanie z jedną niewiadomą $q$.'
  - label: Krok 7 – Równanie dla parametru $q$
    eq: '-2 - q = -5'
    op: 'Dodajemy $2$ do obu stron, a następnie mnożymy obie strony przez $(-1)$'
    why: 'Otrzymujemy najpierw $-q = -3$, skąd po zmianie znaków po obu stronach wynika wartość $q$.'
  - label: Krok 8 – Wartość parametru $q$
    eq: 'q = 3'
    note: 'Sprawdzenie dla $W(x) = x^3 - 2x^2 + 3x - 6$: suma $8 - 8 + 6 - 6$ daje $W(2) = 0$, a suma $-1 - 2 - 3 - 6$ daje $W(-1) = -12$.'
result: 'Szukane wartości parametrów to $p = -2$ oraz $q = 3$.'
```

```reveal
title: Zadanie 3 – Wszystkie pierwiastki całkowite i pełny rozkład wielomianu
prompt: 'Wyznacz wszystkie pierwiastki całkowite wielomianu $W(x) = 2x^3 - 3x^2 - 8x - 3$, a następnie rozłóż wielomian $W(x)$ na czynniki liniowe.'
hint: 'Sprawdź dzielniki wyrazu wolnego $-3$. Po znalezieniu jednego pierwiastka podziel wielomian przez odpowiedni dwumian liniowy i rozwiąż powstałe równanie kwadratowe.'
steps:
  - label: Krok 1 – Wypisanie kandydatów na pierwiastki całkowite
    text: 'Wyraz wolny wielomianu o współczynnikach całkowitych wynosi $a_0 = -3$. Kandydatami na pierwiastki całkowite są dzielniki liczby $-3$.'
    eq: 'c \in \{-3, -1, 1, 3\}'
    op: 'Sprawdzamy po kolei wartości $W(1)$ oraz $W(-1)$'
    why: 'Dla $x = 1$ wartość $W(1)$ wynosi $2 - 3 - 8 - 3$, czyli $-12$, więc liczba $1$ nie jest pierwiastkiem. Sprawdzamy kolejnego kandydata $c = -1$.'
  - label: Krok 2 – Znalezienie pierwiastka całkowitego $c = -1$
    text: 'Podstawiamy $x = -1$ do wzoru wielomianu: wyrażenie $2 \cdot (-1)^3 - 3 \cdot (-1)^2 - 8 \cdot (-1) - 3$ daje sumę $-2 - 3 + 8 - 3$, czyli dokładnie $0$.'
    eq: 'W(-1) = 0'
    op: 'Na mocy twierdzenia Bézouta dzielimy wielomian $W(x)$ przez dwumian $(x + 1)$'
    why: 'Liczba $-1$ jest pierwiastkiem wielomianu $W(x)$, więc wielomian dzieli się przez $x - (-1) = x + 1$ bez reszty. Schemat Hornera dla $a = -1$ i współczynników $2, -3, -8, -3$ daje liczby $2, -5, -3$ oraz resztę $0$.'
  - label: Krok 3 – Postać po podzieleniu przez $(x + 1)$
    eq: 'W(x) = (x + 1)(2x^2 - 5x - 3)'
    op: 'Wyznaczamy pierwiastki trójmianu kwadratowego $2x^2 - 5x - 3$'
    why: 'Dla trójmianu $2x^2 - 5x - 3$ wyróżnik wynosi $\Delta = (-5)^2 - 4 \cdot 2 \cdot (-3) = 25 + 24 = 49$, skąd $\sqrt{\Delta} = 7$.'
  - label: Krok 4 – Pierwiastki czynnika kwadratowego
    text: 'Ze wzorów na pierwiastki trójmianu kwadratowego obliczamy $\frac{5 - 7}{4}$ oraz $\frac{5 + 7}{4}$.'
    eq: 'x_2 = -\frac{1}{2}, \qquad x_3 = 3'
    op: 'Zapisujemy czynnik kwadratowy w postaci iloczynowej $2\left(x + \frac{1}{2}\right)(x - 3)$'
    why: 'Pamiętamy o przepisaniu pierwszego czynnika $(x + 1)$ oraz współczynnika wiodącego $2$ stojącego przy $x^2$.'
  - label: Krok 5 – Wstępna postać iloczynowa wielomianu
    eq: 'W(x) = (x + 1) \cdot 2\left(x + \frac{1}{2}\right)(x - 3)'
    op: 'Włączamy czynnik $2$ do nawiasu z ułamkiem $\left(x + \frac{1}{2}\right)$'
    why: 'Wymnożenie $2\left(x + \frac{1}{2}\right) = 2x + 1$ usuwa ułamek i daje czytelny rozkład o współczynnikach całkowitych.'
  - label: Krok 6 – Pełny rozkład na czynniki liniowe
    eq: 'W(x) = (x + 1)(2x + 1)(x - 3)'
    note: 'Spośród trzech pierwiastków rzeczywistych ($-1$, $-\frac{1}{2}$, $3$) pierwiastkami **całkowitymi** są wyłącznie liczby $-1$ oraz $3$.'
result: 'Pierwiastkami całkowitymi wielomianu $W(x)$ są liczby $-1$ oraz $3$, a jego rozkład na czynniki liniowe ma postać $W(x) = (x + 1)(2x + 1)(x - 3)$.'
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
