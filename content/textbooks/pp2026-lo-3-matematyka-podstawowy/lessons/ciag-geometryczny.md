---
title: "Ciąg geometryczny: stały mnożnik q, wzór na n-ty wyraz i suma n wyrazów"
requirements: ["VI.3", "VI.4", "VI.6"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz budowę ciągu geometrycznego i skąd bierze się wykładnik $(n - 1)$ we wzorze $a_n = a_1 \cdot q^{n-1}$,'
  - 'wyprowadzisz wzór na sumę $S_n$ metodą mnożenia przez $q$ i odejmowania stronami oraz uwzględnisz osobny przypadek $q = 1$,'
  - 'określisz monotoniczność ciągu geometrycznego na podstawie znaku $a_1$ i wartości ilorazu $q$, w tym rozpoznasz ciąg naprzemienny dla $q < 0$,'
  - 'zastosujesz własność średniej geometrycznej $b^2 = a \cdot c$ i rozwiążesz typowe zadania rachunkowe.'
keywords: [ciąg geometryczny, iloraz ciągu, wzór ogólny, suma ciągu geometrycznego, średnia geometryczna, ciąg naprzemienny, monotoniczność]
---

## Stały mnożnik w naturze, sieci i finansach

W wielu zjawiskach z przyrody, techniki i ekonomii wielkość nie rośnie o stałą liczbę, lecz zmienia się **tyle samo razy** w każdym kroku. Tak rozchodzi się nagranie udostępniane znajomym w internecie, tak dzielą się bakterie w laboratorium, tak rosną oprocentowane oszczędności i tak spada wartość sprzętu elektronicznego o stały procent co roku.

Wyobraź sobie krótki filmik wrzucony w południe do sieci. W pierwszej godzinie wysłały go dalej $3$ osoby, a w każdej następnej godzinie każdy nowy widz przekazuje nagranie dokładnie $2$ kolejnym znajomym. Liczba nowych odbiorców w kolejnych godzinach tworzy listę:

$$
3,\quad 6,\quad 12,\quad 24,\quad 48,\quad 96,\quad \dots
$$

Porównaj tę listę z ciągiem arytmetycznym, w którym w każdym kroku **dodawaliśmy** tę samą liczbę $r$. Tutaj każdy kolejny **wyraz ciągu** (kolejną liczbę na liście) dostajemy przez **pomnożenie** poprzedniego wyrazu przez tę samą stałą liczbę $q = 2$. W tej lekcji nauczysz się zapisywać taki proces jednym wzorem ogólnym, sumować dowolnie długą serię wyrazów oraz bezbłędnie rozpoznawać kierunek zmian ciągu.

```recap
title: Zanim zaczniesz – przypomnij sobie ciągi i potęgi
prompt: Wybierz kartę, aby odświeżyć podstawy potrzebne do pracy z ciągiem geometrycznym.
tabs:
  - label: Ciąg liczbowy i wzór ogólny
    text: 'Ciąg liczbowy to lista ponumerowana kolejnymi liczbami naturalnymi $n \in \mathbb{N}_+$. Wzór ogólny pozwala wyliczyć dowolny wyraz bezpośrednio z jego numeru $n$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/ciag-liczbowy-i-wzor-ogolny
    linkLabel: Wróć do ciągów i wzoru ogólnego
  - label: Ciąg arytmetyczny
    text: 'W ciągu arytmetycznym w każdym kroku dodajemy stałą różnicę $r$, stąd $a_n = a_1 + (n - 1)r$. W ciągu geometrycznym dodawanie zastąpimy mnożeniem.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/ciag-arytmetyczny
    linkLabel: Wróć do ciągu arytmetycznego
  - label: Potęgi i znak parzystej potęgi
    text: 'Potęga $q^k$ oznacza pomnożenie liczby $q$ przez siebie $k$ razy. Pamiętaj, że parzysta potęga liczby ujemnej jest dodatnia (np. $(-2)^2 = 4$), a nieparzysta jest ujemna (np. $(-2)^3 = -8$).'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/potegi-i-pierwiastki
    linkLabel: Wróć do potęg i pierwiastków
```

```callout
kind: definicja
title: Ciąg geometryczny i iloraz q
text: 'Ciągiem **geometrycznym** nazywamy ciąg, w którym każdy wyraz od drugiego począwszy powstaje przez pomnożenie poprzedniego wyrazu przez tę samą stałą liczbę $q$, czyli $a_{n+1} = a_n \cdot q$. Tę stałą liczbę $q$ nazywamy **ilorazem ciągu**, ponieważ dla wyrazów niezerowych ($a_1 \neq 0$ oraz $q \neq 0$) wynik dzielenia każdego następnego wyrazu przez poprzedni jest zawsze równy $q$: $\frac{a_{n+1}}{a_n} = q$.'
```

Zobacz na poniższym wykresie, jak szybko mnożenie przez stały iloraz $q$ wyprzedza zwykłe dodawanie z ciągu arytmetycznego.

```scene
model: matematyka/wykladnicza-hiperbola-i-ciagi
title: Słupki mnożone przez q
caption: 'Każdy słupek powstaje z poprzedniego przez pomnożenie przez q. Kliknij słupek albo przesuń suwak n – mnożenia od a₁ do aₙ zapalą się na zielono.'
height: 460
params: { tryb: ciagi, rodzaj: geometryczny, nazwy: 'arytm.;geom.' }
controls:
  - id: rodzaj
    label: Pokaż
    type: choice
    value: geometryczny
    options:
      - { value: geometryczny, label: geometryczny }
      - { value: oba, label: 'obok arytmetycznego' }
  - { id: a1, label: 'Pierwszy wyraz a₁', type: slider, min: -16, max: 16, step: 1, value: 3 }
  - { id: q, label: 'Iloraz q', type: slider, min: -2, max: 3, step: 0.5, value: 2 }
  - { id: ile, label: 'Ile wyrazów', type: slider, min: 2, max: 10, step: 1, value: 6 }
  - { id: n, label: 'Wybrany wyraz n', type: slider, min: 1, max: 10, step: 1, value: 1 }
steps:
  - title: Razy 2 w każdej godzinie
    text: 'Nowi widzowie filmiku: $3, 6, 12, 24, 48, 96$. Każdy słupek to poprzedni **razy** $q = 2$ – więc każdy przyrost jest większy od poprzedniego.'
    state: { rodzaj: geometryczny, a1: 3, q: 2, ile: 6, n: 0 }
  - title: Dodawanie kontra mnożenie
    text: 'Obok ciąg arytmetyczny o tym samym początku $3, 6$, który co krok **dodaje** $3$. Po sześciu wyrazach: $18$ kontra $96$.'
    state: { rodzaj: oba, a1: 3, r: 3, q: 2, ile: 6, n: 6 }
  - title: n − 1 mnożeń
    text: 'Do $a_n$ prowadzi $n - 1$ mnożeń przez $q$. W dziesiątej godzinie $a_{10} = 3 \cdot 2^9 = 1536$ – pierwsze słupki są przy nim prawie niewidoczne.'
    focus: krok
    state: { rodzaj: geometryczny, a1: 3, q: 2, ile: 10, n: 10 }
  - title: Ułamkowe q
    text: 'Dla $q = \frac{1}{2}$ dodatnie słupki maleją ($16, 8, 4, 2, 1$). Na rysunku $a_1 = -16$: ciąg $-16, -8, -4, -2, -1$ **rośnie** – zbliża się do zera od dołu.'
    state: { rodzaj: geometryczny, a1: -16, q: 0.5, ile: 5, n: 0 }
  - title: Ujemne q – naprzemiennie
    text: 'Dla $q = -2$ znak zmienia się w każdym kroku: $3, -6, 12, -24, \dots$ Taki ciąg nie jest ani rosnący, ani malejący.'
    state: { rodzaj: geometryczny, a1: 3, q: -2, ile: 6, n: 0 }
  - title: Ile osób łącznie?
    text: 'Suma dziesięciu słupków to wszyscy widzowie z $10$ godzin: $S_{10} = 3 \cdot \frac{2^{10} - 1}{2 - 1} = 3069$.'
    state: { rodzaj: geometryczny, a1: 3, q: 2, ile: 10, n: 0, suma: true }
parts:
  - id: wyrazy
    name: Wyrazy ciągu
    text: 'Słupki $a_1, a_2, a_3, \dots$ – fioletowe w ciągu geometrycznym, niebieskie w arytmetycznym.'
  - id: krok
    name: Mnożenie przez q
    text: 'Łuki $\cdot q$ między słupkami: każdy wyraz to poprzedni razy iloraz $q$.'
  - id: wyraz
    name: Wybrany wyraz
    text: 'Kliknij słupek albo przesuń suwak $n$ – u góry rachunek $a_n = a_1 \cdot q^{n-1}$.'
```

## Głębokie dlaczego #1: bliźniacy z dwóch światów

Ciąg arytmetyczny i ciąg geometryczny mają zadziwiająco podobną architekturę – wszystko, co w jednym odbywa się za pomocą **dodawania i mnożenia**, w drugim przesuwa się o jeden poziom wyżej: do **mnożenia i potęgowania**!

| Własność | Ciąg arytmetyczny (stały krok $+r$) | Ciąg geometryczny (stały mnożnik $\cdot q$) |
|---|---|---|
| Reguła przejścia | $a_{n+1} = a_n + r$ | $a_{n+1} = a_n \cdot q$ |
| $n$-ty wyraz ze startu $a_1$ | $a_n = a_1 + (n - 1)r$ | $a_n = a_1 \cdot q^{n-1}$ |
| Przeskok między $a_k$ i $a_n$ | $a_n - a_k = (n - k)r$ | $\frac{a_n}{a_k} = q^{n-k}$ |
| Trzy kolejne wyrazy $(a, b, c)$ | $2b = a + c$ (średnia arytmetyczna) | $b^2 = a \cdot c$ (średnia geometryczna) |

Skąd wykładnik $(n - 1)$ we wzorze $a_n = a_1 \cdot q^{n-1}$? Z dokładnie tej samej zasady schodów! Zaczynamy na $1.$ stopniu ($a_1$), więc aby dotrzeć na $n$-ty stopień, wykonujemy dokładnie $n - 1$ kroków – czyli **mnożymy przez $q$ dokładnie $n - 1$ razy**:

```text
   a_1  --(x q)-->  a_2  --(x q)-->  a_3  --(x q)--> ... --(x q)-->  a_n
         1. krok          2. krok          3. krok          (n-1). krok
```

Stąd również błyskawiczny „przeskok” między dwoma dowolnymi wyrazami ciągu – sprawdźmy go na przykładzie.

```derivation
title: 'Przykład – Iloraz q metodą przeskoku'
intro: 'W ciągu geometrycznym $a_2 = 6$ oraz $a_5 = 48$. Szukamy ilorazu $q$.'
task: '\frac{a_5}{a_2} = q^{5 - 2}'
idea: 'Ciąg geometryczny to stałe mnożenie: każdy krok mnoży wyraz przez $q$. Z $a_2$ do $a_5$ prowadzą $5 - 2 = 3$ kroki, czyli $a_5 = a_2 \cdot q \cdot q \cdot q = a_2 \cdot q^3$. Po podzieleniu $a_5$ przez $a_2$ zostaje samo $q^3$.'
steps:
  - eq: '\frac{a_5}{a_2} = q^{5 - 2}'
    op: 'Podstawiamy $a_5 = 48$ i $a_2 = 6$'
    why: 'Trzy mnożenia przez $q$ to $q^3$ – potęga to skrót powtarzanego mnożenia.'
  - eq: 'q^3 = \frac{48}{6}'
    op: 'Dzielimy: $48 : 6 = 8$'
  - eq: 'q^3 = 8'
    op: 'Bierzemy pierwiastek trzeciego stopnia z obu stron'
    why: 'Szukamy liczby, która pomnożona trzy razy przez siebie da $8$: $2 \cdot 2 \cdot 2 = 8$. Wykładnik $3$ jest nieparzysty, więc to jedyna taka liczba – $(-2)^3 = -8$ nie pasuje.'
final: 'q = 2'
result: 'Iloraz tego ciągu geometrycznego wynosi $q = 2$. Sprawdzenie: $6 \cdot 2 = 12$, $12 \cdot 2 = 24$, $24 \cdot 2 = 48$ – trzy kroki z $a_2$ do $a_5$.'
```

```callout
kind: uwaga
title: Pułapka parzystego wykładnika przy szukaniu q!
text: 'Gdy różnica numerów jest nieparzysta (np. $q^3 = 8$), istnieje jedno rozwiązanie ($q = 2$). Ale gdy różnica numerów jest **parzysta** (np. z $a_2 = 6$ i $a_4 = 24$ dostajesz $q^2 = 4$), równanie ma aż **dwa** rozwiązania: $q = 2$ **lub** $q = -2$! Nigdy nie gub ujemnego ilorazu, chyba że treść zadania go wyklucza (na przykład mówiąc, że ciąg jest rosnący albo ma wyrazy dodatnie).'
```

## Głębokie dlaczego #2: efekt domina w wyprowadzeniu sumy Sₙ

Wzór na sumę $n$ początkowych wyrazów ciągu geometrycznego wygląda w tablicach jak zaklęcie, które łatwo pomylić. Tymczasem jego wyprowadzenie to jedna z najpiękniejszych i najkrótszych sztuczek w całej szkolnej matematyce – działa jak przewracający się rząd kostek domina!

```derivation
title: 'Wyprowadzenie wzoru na sumę – efekt domina'
task: 'S_n = a_1 + a_2 + \dots + a_n'
idea: 'Sztuczka „domina”: sumę mnożymy przez $q$, a wtedy każdy składnik zamienia się w następny wyraz ciągu. Po odjęciu obu wierszy prawie wszystkie składniki znikną parami i zostaną tylko dwa skrajne.'
steps:
  - text: 'Każdy wyraz to $a_1$ pomnożone przez $q$ tyle razy, ile kroków dzieli go od początku:'
    eq: 'S_n = a_1 + a_1 q + a_1 q^2 + \dots + a_1 q^{n-2} + a_1 q^{n-1}'
    op: 'Mnożymy obie strony przez iloraz $q$'
    why: 'Mnożymy każdy składnik sumy (rozdzielność mnożenia): $a_1 \cdot q = a_1 q$, $a_1 q \cdot q = a_1 q^2$ i tak dalej. Każdy wyraz staje się następnym wyrazem ciągu.'
  - eq: 'q \cdot S_n = a_1 q + a_1 q^2 + a_1 q^3 + \dots + a_1 q^{n-1} + a_1 q^n'
    op: 'Odejmujemy ten wiersz od wiersza z $S_n$'
    why: 'Oba wiersze mają wspólny środek $a_1 q, a_1 q^2, \dots, a_1 q^{n-1}$ – po odjęciu te składniki znoszą się parami jak kostki domina. Zostaje pierwszy wyraz z górnego wiersza ($a_1$) i ostatni z dolnego ($-a_1 q^n$).'
  - eq: 'S_n - q \cdot S_n = a_1 - a_1 q^n'
    op: 'Wyłączamy wspólne czynniki: $S_n$ po lewej, $a_1$ po prawej'
    why: 'Wyłączanie przed nawias to rozdzielność mnożenia czytana od końca – tak jak $5x - 2x = x(5 - 2)$. Dzięki temu $S_n$ stoi tylko w jednym miejscu.'
  - eq: 'S_n(1 - q) = a_1(1 - q^n)'
    op: 'Dla $q \neq 1$ dzielimy obie strony przez $(1 - q)$'
    why: 'Wolno podzielić przez $(1 - q)$ tylko wtedy, gdy $1 - q \neq 0$, czyli $q \neq 1$ – przez zero dzielić nie wolno. Gdy $q = 1$, wszystkie $n$ wyrazów jest równe $a_1$, więc suma wynosi po prostu $S_n = n \cdot a_1$.'
final: 'S_n = a_1 \cdot \frac{1 - q^n}{1 - q} \quad (q \neq 1)'
result: 'Teraz nigdy nie pomylisz wykładnika $n$ we wzorze na sumę $S_n$ z wykładnikiem $n - 1$ we wzorze ogólnym $a_n$!'
```

```callout
kind: definicja
title: Suma n początkowych wyrazów ciągu geometrycznego
text: 'Suma $S_n = a_1 + a_2 + \dots + a_n$ ciągu geometrycznego wynosi: dla $q \neq 1$ mamy $S_n = a_1 \cdot \frac{1 - q^n}{1 - q}$ (równoważnie $S_n = a_1 \cdot \frac{q^n - 1}{q - 1}$, co jest wygodniejsze, gdy $q > 1$), natomiast dla $q = 1$ mamy $S_n = n \cdot a_1$.'
```

Zwróć uwagę na bardzo praktyczny szczegół: we wzorze na wyraz ogólny $a_n = a_1 \cdot q^{n-1}$ stoi wykładnik **$n - 1$**, natomiast we wzorze na sumę $S_n = a_1 \cdot \frac{1 - q^n}{1 - q}$ stoi wykładnik **$n$** (liczba dodawanych wyrazów)!

## Monotoniczność ciągu geometrycznego – tu liczy się też znak a₁!

W ciągu arytmetycznym o **monotoniczności** (czyli o tym, czy ciąg stale rośnie, czy stale maleje) decydowała sama różnica $r$. W ciągu geometrycznym jest subtelniej: musisz spojrzeć jednocześnie na **znak pierwszego wyrazu $a_1$** oraz na **wartość ilorazu $q$**. Gdy $q < 0$, dostajemy **ciąg naprzemienny** – taki, którego kolejne wyrazy na zmianę mają znak plus i minus, więc raz rosną, a raz maleją (nie jest monotoniczny).

Sprawdźmy to na żywych przykładach ($a_1 \neq 0$):

| Warunek na $a_1$ i $q$ | Przykład ciągu | Monotoniczność | Dlaczego? |
|---|---|---|---|
| $a_1 > 0$ oraz $q > 1$ | $2,\; 6,\; 18,\; 54,\; \dots$ | **rosnący** | Dodatnie liczby stają się coraz większe. |
| $a_1 > 0$ oraz $0 < q < 1$ | $16,\; 8,\; 4,\; 2,\; 1,\; \dots$ | **malejący** | Dodatnie liczby kurczą się w stronę zera. |
| $a_1 < 0$ oraz $q > 1$ | $-2,\; -6,\; -18,\; -54,\; \dots$ | **malejący** | Liczby są coraz bardziej ujemne (idą w lewo na osi!). |
| $a_1 < 0$ oraz $0 < q < 1$ | $-16,\; -8,\; -4,\; -2,\; -1,\; \dots$ | **rosnący** | Liczby zbliżają się do zera od dołu (idą w prawo na osi!). |
| dowolne $a_1 \neq 0$, $q = 1$ | $5,\; 5,\; 5,\; 5,\; \dots$ | **stały** | Mnożenie przez $1$ nic nie zmienia. |
| dowolne $a_1 \neq 0$, $q < 0$ | $3,\; -6,\; 12,\; -24,\; 48,\; \dots$ | **niemonotoniczny (naprzemienny)** | Znak wyrazu skacze w każdym kroku: $+, -, +, -, \dots$ |

Spójrz szczególnie na czwarty wiersz: ciąg $-16, -8, -4, -2, -1, \dots$ ma ułamkowy iloraz $q = \frac{1}{2}$, a mimo to jest **rosnący**, bo $-8 > -16$ i $-4 > -8$! Zamiast kuć tabelkę na pamięć, zawsze wypisz sobie w głowie trzy pierwsze wyrazy i spójrz, w którą stronę idą po osi liczbowej.

## Skąd nazwa „ciąg geometryczny”? Średnia geometryczna

Weź trzy kolejne niezerowe wyrazy ciągu geometrycznego: $a$, $b$, $c$. Lewy sąsiad powstaje przez podzielenie $b$ przez $q$, a prawy przez pomnożenie $b$ przez $q$.

```derivation
title: 'Wyprowadzenie – Zależność między trzema kolejnymi wyrazami'
task: 'b^2 = a \cdot c'
idea: 'Trzy kolejne wyrazy $a$, $b$, $c$: wyraz $b$ powstaje z $a$ przez pomnożenie przez $q$, a $c$ – z $b$ przez kolejne pomnożenie przez $q$ (zakładamy $q \neq 0$). Zapisujemy obu sąsiadów przez $b$ i $q$ i mnożymy: $q$ raz stoi w mianowniku, raz w liczniku, więc się skróci.'
steps:
  - eq: 'a = \frac{b}{q} \qquad \text{oraz} \qquad c = b \cdot q'
    op: 'Mnożymy oba równania stronami'
    why: 'Skoro $b = a \cdot q$, to $a = \frac{b}{q}$ – cofnięcie się o krok to dzielenie przez $q$ (wolno, bo $q \neq 0$). Iloczyny równych liczb są równe, a mnożymy dlatego, że $q$ w mianowniku i $q$ w liczniku się zniosą.'
  - eq: 'a \cdot c = \frac{b}{q} \cdot (b \cdot q)'
    op: 'Skracamy iloraz $q$'
    why: 'Dzielenie przez $q$ i mnożenie przez $q$ znoszą się, a po prawej stronie zostaje $b \cdot b = b^2$.'
final: 'b^2 = a \cdot c'
result: 'Dla każdych trzech kolejnych wyrazów $(a, b, c)$ ciągu geometrycznego kwadrat wyrazu środkowego jest równy iloczynowi jego sąsiadów: $b^2 = a \cdot c$.'
```

W drugą stronę pamiętaj o ważnym warunku: równanie $b^2 = a \cdot c$ gwarantuje, że liczby $a, b, c$ tworzą ciąg geometryczny (o wyrazach niezerowych) dopiero wtedy, gdy wszystkie trzy są różne od zera ($a, b, c \neq 0$). Gdyby było wśród nich zero (np. $0, 0, 5$), równość $0^2 = 0 \cdot 5$ zachodzi, ale taki układ nie tworzy ciągu geometrycznego!

Jeśli wyrazy są dodatnie, możemy spierwiastkować obie strony i zapisać $b = \sqrt{a \cdot c}$. Liczbę $\sqrt{a \cdot c}$ nazywamy **średnią geometryczną** liczb dodatnich $a$ i $c$ – to nie jest zwykła średnia arytmetyczna $\frac{a + c}{2}$, lecz średnia mnożnikowa. Ma ona jasny sens w geometrii: kwadrat o boku $b = \sqrt{a \cdot c}$ ma dokładnie takie samo pole ($b^2$) jak prostokąt o bokach $a$ i $c$ ($a \cdot c$).

## Zadania z rozwiązaniem

```reveal
title: 'Zadanie 1: Wyznaczanie q, a₁ oraz sumy S₅'
prompt: 'W ciągu geometrycznym trzeci wyraz wynosi $a_3 = 12$, a szósty wyraz wynosi $a_6 = 96$. Wyznacz iloraz $q$, pierwszy wyraz $a_1$ oraz sumę pięciu początkowych wyrazów $S_5$.'
hint: 'Skorzystaj z przeskoku $\frac{a_6}{a_3} = q^{6-3} = q^3$.'
idea: 'Ciąg geometryczny to stałe mnożenie przez $q$: z $a_k$ do $a_n$ prowadzi $n - k$ mnożeń, więc $\frac{a_n}{a_k} = q^{n - k}$. Najpierw $q$, potem cofamy się do $a_1$, na końcu wzór na sumę.'
parts:
  - label: 'Iloraz $q$'
    task: '\frac{a_6}{a_3} = q^{6 - 3}'
    steps:
      - eq: '\frac{a_6}{a_3} = q^{6 - 3}'
        op: 'Podstawiamy $a_6 = 96$ i $a_3 = 12$'
        why: 'Między trzecim a szóstym wyrazem są dokładnie $3$ mnożenia przez $q$, czyli $q^3$.'
      - eq: 'q^3 = \frac{96}{12}'
        op: 'Dzielimy: $96 : 12 = 8$'
      - eq: 'q^3 = 8'
        op: 'Bierzemy pierwiastek trzeciego stopnia'
        why: '$2 \cdot 2 \cdot 2 = 8$. Wykładnik $3$ jest nieparzysty, więc to jedyna liczba rzeczywista o sześcianie $8$.'
    final: 'q = 2'
  - label: 'Pierwszy wyraz $a_1$'
    steps:
      - eq: 'a_3 = a_1 \cdot q^2'
        op: 'Podstawiamy $a_3 = 12$ i $q = 2$'
        why: 'Z $a_1$ do $a_3$ prowadzą $2$ mnożenia przez $q$.'
      - eq: '12 = a_1 \cdot 2^2'
        op: 'Liczymy $2^2 = 4$'
      - eq: '12 = 4a_1'
        op: 'Dzielimy obie strony przez $4$'
        why: 'Cztery razy $a_1$ daje $12$, więc $a_1$ to czwarta część: $12 : 4$.'
    final: 'a_1 = 3'
  - label: 'Suma $S_5$'
    steps:
      - eq: 'S_n = a_1 \cdot \frac{q^n - 1}{q - 1}'
        op: 'Podstawiamy $a_1 = 3$, $q = 2$ i $n = 5$'
        why: 'To ten sam wzór co $a_1 \cdot \frac{1 - q^n}{1 - q}$ – licznik i mianownik pomnożono przez $-1$, a to nie zmienia ułamka. Dla $q > 1$ ta postać daje liczby dodatnie.'
      - eq: 'S_5 = 3 \cdot \frac{2^5 - 1}{2 - 1}'
        op: 'Liczymy: $2^5 = 32$, a mianownik $2 - 1 = 1$'
        why: 'Dzielenie przez $1$ nie zmienia licznika, więc zostaje $3 \cdot (32 - 1)$.'
      - eq: 'S_5 = 3 \cdot 31'
        op: 'Mnożymy'
    final: 'S_5 = 93'
result: 'Sprawdzenie przez dodanie wyrazów: $3 + 6 + 12 + 24 + 48 = 93$.'
```

```reveal
title: 'Zadanie 2: Suma ciągu naprzemiennego z ułamkowym q'
prompt: 'Oblicz sumę pierwszych sześciu wyrazów ciągu geometrycznego, w którym $a_1 = 4$ oraz $q = -\frac{1}{2}$.'
hint: 'Uważaj na znaki w potędze $\left(-\frac{1}{2}\right)^6$ oraz w mianowniku $1 - \left(-\frac{1}{2}\right)$!'
idea: 'Wzór $S_n = a_1 \cdot \frac{1 - q^n}{1 - q}$ działa dla każdego $q \neq 1$, także ujemnego i ułamkowego. Pilnujemy dwóch znaków: parzysta potęga liczby ujemnej jest dodatnia, a odjęcie liczby ujemnej to dodanie.'
steps:
  - text: 'Ponieważ $q = -\frac{1}{2} \neq 1$, podstawiamy $a_1 = 4$, $q = -\frac{1}{2}$ oraz $n = 6$:'
    eq: 'S_6 = 4 \cdot \frac{1 - \left(-\frac{1}{2}\right)^6}{1 - \left(-\frac{1}{2}\right)}'
    op: 'Liczymy potęgę w liczniku'
    why: 'Wykładnik $6$ jest parzysty: sześć minusów łączy się w trzy pary „minus razy minus daje plus”. Zatem $\left(-\frac{1}{2}\right)^6 = \frac{1}{2^6} = \frac{1}{64}$.'
  - eq: 'S_6 = 4 \cdot \frac{1 - \frac{1}{64}}{1 - \left(-\frac{1}{2}\right)}'
    op: 'Liczymy mianownik'
    why: 'Odjęcie liczby ujemnej to dodanie: $1 - \left(-\frac{1}{2}\right) = 1 + \frac{1}{2} = \frac{3}{2}$.'
  - eq: 'S_6 = 4 \cdot \frac{1 - \frac{1}{64}}{\frac{3}{2}}'
    op: 'Odejmujemy ułamki w liczniku'
    why: 'Zapisujemy $1$ jako $\frac{64}{64}$, więc $1 - \frac{1}{64} = \frac{63}{64}$.'
  - eq: 'S_6 = 4 \cdot \frac{\frac{63}{64}}{\frac{3}{2}}'
    op: 'Zamieniamy dzielenie przez $\frac{3}{2}$ na mnożenie przez odwrotność $\frac{2}{3}$'
    why: 'Dzielenie przez ułamek to mnożenie przez jego odwrotność – podzielić przez $\frac{1}{2}$ to pomnożyć przez $2$, bo w całości mieszczą się dwie połówki.'
  - eq: 'S_6 = 4 \cdot \frac{63}{64} \cdot \frac{2}{3}'
    op: 'Skracamy $4 \cdot 2 = 8$ z $64$ oraz $63$ z $3$'
    why: 'Skracamy przed mnożeniem: $\frac{8}{64} = \frac{1}{8}$, a $\frac{63}{3} = 21$ – bez rachunków na dużych liczbach.'
final: 'S_6 = \frac{21}{8} = 2{,}625'
result: 'Sprawdzenie: wyrazy to $4, -2, 1, -\frac{1}{2}, \frac{1}{4}, -\frac{1}{8}$, a ich suma też wynosi $\frac{21}{8} = 2{,}625$.'
```

```reveal
title: 'Zadanie 3: Dwa możliwe rozwiązania przy parzystym przeskoku'
prompt: 'W ciągu geometrycznym drugi wyraz wynosi $a_2 = 10$, a czwarty wyraz wynosi $a_4 = 40$. Podaj wszystkie możliwe wzory ogólne tego ciągu.'
hint: 'Z równości $q^2 = \frac{a_4}{a_2}$ otrzymasz dwie różne wartości ilorazu $q$ – dla każdej z nich wyznacz osobny wyraz $a_1$.'
idea: 'Z $a_2$ do $a_4$ prowadzą dwa mnożenia przez $q$, więc $\frac{a_4}{a_2} = q^2$. Parzysta potęga „nie widzi” znaku – stąd dwa możliwe ilorazy i dwa osobne ciągi. Dla każdego cofamy się do $a_1$ i zapisujemy wzór $a_n = a_1 \cdot q^{n-1}$.'
parts:
  - label: 'Możliwe ilorazy'
    task: '\frac{a_4}{a_2} = q^{4 - 2}'
    steps:
      - eq: '\frac{a_4}{a_2} = q^{4 - 2}'
        op: 'Podstawiamy $a_2 = 10$ oraz $a_4 = 40$'
        why: 'Od drugiego do czwartego wyrazu są dokładnie $4 - 2 = 2$ mnożenia przez $q$.'
      - eq: 'q^2 = \frac{40}{10}'
        op: 'Dzielimy: $40 : 10 = 4$'
      - eq: 'q^2 = 4'
        op: 'Szukamy liczb, których kwadrat to $4$'
        why: 'Liczba i liczba do niej przeciwna mają ten sam kwadrat: $2^2 = (-2)^2 = 4$. Treść zadania nie wyklucza ujemnego ilorazu – musimy uwzględnić oba.'
    final: 'q = 2 \qquad \text{lub} \qquad q = -2'
  - label: 'Przypadek $q = 2$'
    steps:
      - eq: 'a_1 = \frac{a_2}{q}'
        op: 'Podstawiamy $a_2 = 10$ i $q = 2$'
        why: 'Skoro $a_2 = a_1 \cdot q$, cofnięcie się o jeden krok oznacza podzielenie przez $q$.'
      - eq: 'a_1 = \frac{10}{2} = 5'
        note: 'Wyrazy: $5, 10, 20, 40, \dots$'
        op: 'Wstawiamy do wzoru $a_n = a_1 \cdot q^{n-1}$'
        why: 'Z $a_1$ do $a_n$ prowadzi $n - 1$ kroków, a każdy krok to mnożenie przez $q$ – stąd potęga $q^{n-1}$.'
    final: 'a_n = 5 \cdot 2^{n-1}'
  - label: 'Przypadek $q = -2$'
    steps:
      - eq: 'a_1 = \frac{a_2}{q}'
        op: 'Podstawiamy $a_2 = 10$ i $q = -2$'
        why: 'Przy ujemnym ilorazie znaki wyrazów się przeplatają, więc $a_1$ musi być ujemne, żeby $a_2 = a_1 \cdot (-2)$ wyszło dodatnie.'
      - eq: 'a_1 = \frac{10}{-2} = -5'
        note: 'Wyrazy: $-5, 10, -20, 40, \dots$'
        op: 'Wstawiamy do wzoru $a_n = a_1 \cdot q^{n-1}$'
    final: 'a_n = -5 \cdot (-2)^{n-1}'
result: 'Warunki zadania spełniają dwa ciągi geometryczne: $a_n = 5 \cdot 2^{n-1}$ oraz $a_n = -5 \cdot (-2)^{n-1}$.'
```

## Dopasuj dane do zachowania ciągu

```match
title: Rozpoznaj monotoniczność ciągu geometrycznego
pairs:
  - { left: '$a_1 = 5,\; q = 3$', right: 'ciąg rosnący ($5, 15, 45, \dots$)' }
  - { left: '$a_1 = 12,\; q = \frac{1}{3}$', right: 'ciąg malejący ($12, 4, \frac{4}{3}, \dots$)' }
  - { left: '$a_1 = -16,\; q = \frac{1}{2}$', right: 'ciąg rosnący ($-16, -8, -4, \dots$)' }
  - { left: '$a_1 = -2,\; q = 4$', right: 'ciąg malejący ($-2, -8, -32, \dots$)' }
  - { left: '$a_1 = 7,\; q = -1$', right: 'ciąg naprzemienny, niemonotoniczny ($7, -7, 7, -7, \dots$)' }
```

## Sprawdź się

```quiz
title: Sprawdź się – ciąg geometryczny
questions:
  - question: 'Dlaczego przy wyprowadzaniu wzoru na sumę $S_n = a_1 \cdot \frac{1 - q^n}{1 - q}$ musimy osobno rozpatrzyć przypadek $q = 1$?'
    options:
      - text: 'Ponieważ dla $q = 1$ mianownik $1 - q$ jest równy zero i nie wolno przez niego dzielić; wtedy ciąg jest stały i $S_n = n \cdot a_1$.'
        correct: true
      - text: 'Ponieważ dla $q = 1$ ciąg nie jest ciągiem geometrycznym.'
        feedback: 'Ciąg stały (o wyrazach niezerowych) jak najbardziej jest ciągiem geometrycznym o ilorazie $q = 1$!'
      - text: 'Ponieważ dla $q = 1$ suma zawsze wynosi zero.'
        feedback: 'Jeśli $a_1 = 5$ i $q = 1$, to suma czterech wyrazów wynosi $4 \cdot 5 = 20$ (nie zero).'
    explanation: 'Równanie $S_n(1 - q) = a_1(1 - q^n)$ można podzielić przez $(1 - q)$ tylko wtedy, gdy $q \neq 1$. Dla $q = 1$ dodajemy $n$ identycznych liczb $a_1$, co daje $S_n = n \cdot a_1$.'
  - question: 'Jaki jest ciąg geometryczny o pierwszym wyrazie $a_1 = -8$ oraz ilorazie $q = \frac{1}{2}$?'
    options:
      - text: 'rosnący'
        correct: true
      - text: 'malejący'
        feedback: 'Wypisz pierwsze wyrazy: $-8, -4, -2, -1, \dots$ Ponieważ $-4 > -8$ i $-2 > -4$, wyrazy poruszają się w prawo na osi liczbowej – ciąg rośnie!'
      - text: 'naprzemienny (niemonotoniczny)'
        feedback: 'Ciąg naprzemienny powstaje tylko dla ujemnego ilorazu $q < 0$. Tutaj $q = \frac{1}{2} > 0$, więc wszystkie wyrazy pozostają ujemne.'
      - text: 'stały'
        feedback: 'Ciąg jest stały dla $q = 1$, tutaj kolejne wyrazy się zmieniają.'
    explanation: 'Kolejne wyrazy to $-8, -4, -2, -1, -\frac{1}{2}, \dots$ Każdy kolejny wyraz jest większy od poprzedniego (zbliża się do zera od lewej strony), więc ciąg jest rosnący.'
  - question: 'Ile wynosi suma $1 + 3 + 9 + 27 + 81 + 243$?'
    options:
      - text: '$364$'
        correct: true
      - text: '$363$'
        feedback: 'Nie zgub pierwszego wyrazu $1$! W liczniku mamy $3^6 - 1 = 728$, a po podzieleniu przez $2$ wychodzi $364$.'
      - text: '$728$'
        feedback: 'Zapomniano podzielić przez mianownik $q - 1$, który tutaj wynosi $2$!'
      - text: '$121$'
        feedback: 'Liczba $121$ to suma tylko pięciu pierwszych wyrazów ($1 + 3 + 9 + 27 + 81$). Tutaj składników jest $6$.'
    explanation: |
      To suma $6$ wyrazów ciągu geometrycznego o $a_1 = 1$ oraz $q = 3$:

      $$
      S_6 = 1 \cdot \frac{3^6 - 1}{3 - 1}
      $$

      $$
      S_6 = \frac{729 - 1}{2}
      $$

      $$
      S_6 = \frac{728}{2} = 364
      $$
  - question: 'Liczby $4$, $x$, $9$ są trzema kolejnymi wyrazami ciągu geometrycznego. Wszystkie możliwe wartości liczby $x$ to:'
    options:
      - text: '$x = 6$ lub $x = -6$'
        correct: true
      - text: 'tylko $x = 6$'
        feedback: 'Sprawdź również $x = -6$: ciąg $4, -6, 9$ ma stały iloraz $q = -\frac{3}{2}$, więc też jest poprawnym ciągiem geometrycznym!'
      - text: '$x = 6{,}5$'
        feedback: 'Liczba $6{,}5 = \frac{4 + 9}{2}$ to średnia arytmetyczna, a tu mamy ciąg geometryczny ($x^2 = 4 \cdot 9$).'
      - text: '$x = 36$'
        feedback: 'Liczba $36$ to $x^2$, należy jeszcze wyciągnąć pierwiastek (pamiętając o obu znakach!).'
    explanation: |
      Z własności trzech kolejnych wyrazów ciągu geometrycznego:

      $$
      x^2 = 4 \cdot 9
      $$

      $$
      x^2 = 36
      $$

      Stąd $x = 6$ (ciąg rosnący o $q = \frac{3}{2}$) lub $x = -6$ (ciąg naprzemienny o $q = -\frac{3}{2}$).
```

## Podsumowanie

- W **ciągu geometrycznym** każdy kolejny wyraz powstaje przez pomnożenie poprzedniego przez stały iloraz $q$ ($a_{n+1} = a_n \cdot q$), a jego wzór ogólny to $a_n = a_1 \cdot q^{n-1}$.
- Między dowolnymi wyrazami $a_k$ i $a_n$ zachodzi związek $\frac{a_n}{a_k} = q^{n-k}$ – przy parzystym wykładniku $(n - k)$ pamiętaj o obu znakach rozwiązania dla $q$!
- Sumę $n$ początkowych wyrazów wyprowadzamy przez pomnożenie $S_n$ przez $q$ i odjęcie stronami (efekt domina): $S_n = a_1 \cdot \frac{1 - q^n}{1 - q}$ dla $q \neq 1$, oraz osobno $S_n = n \cdot a_1$ dla $q = 1$.
- Monotoniczność zależy jednocześnie od $a_1$ i $q$ – gdy $q < 0$, ciąg jest naprzemienny (niemonotoniczny), a gdy $a_1 < 0$ i $0 < q < 1$, ciąg jest **rosnący**.
- Trzy kolejne wyrazy $(a, b, c)$ ciągu geometrycznego spełniają warunek $b^2 = a \cdot c$ (dla wyrazów dodatnich $b$ to średnia geometryczna liczb $a$ i $c$).
