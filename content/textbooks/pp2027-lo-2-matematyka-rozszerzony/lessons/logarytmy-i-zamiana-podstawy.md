---
title: Logarytm o dowolnej podstawie i wzór na zamianę podstawy
requirements: ["I.2"]
minutes: 45
status: szkic
goals:
  - obliczysz logarytmy o dowolnej dodatniej podstawie różnej od jedynki, w tym o podstawie ułamkowej i niewymiernej,
  - zastosujesz tożsamość łączącą potęgowanie z logarytmowaniem oraz prawa działań na logarytmach w złożonych przekształceniach algebraicznych,
  - wyprowadzisz i zastosujesz wzór na zamianę podstawy logarytmu wraz z jego dwoma najważniejszymi wnioskami,
  - przekształcisz wyrażenia zawierające logarytmy o różnych podstawach do jednej wspólnej podstawy.
keywords: [logarytm o dowolnej podstawie, zamiana podstawy logarytmu, logarytm dziesiętny, logarytm naturalny, związek logarytmowania z potęgowaniem, prawa działań na logarytmach]
---

## Jak przeliczyć logarytm z jednej podstawy na drugą?

Wyobraź sobie, że projektujesz system kodowania danych i chcesz obliczyć, ile bitów potrzeba do zapisania tysiąca różnych stanów – czyli musisz wyznaczyć wartość $\log_2 1000$. Bierzesz do ręki kalkulator naukowy, ale widzisz na nim tylko dwa klawisze logarytmiczne: $\log$ (podstawa $10$) oraz $\ln$ (podstawa $e \approx 2{,}718$). Klawisza $\log_2$ nie ma.

Na podobną ścianę trafiasz w algebrze, kiedy próbujesz uprościć wyrażenie takie jak $\log_4 9 \cdot \log_3 8$. Prawa działań na logarytmach znane z zakresu podstawowego wymagały **identycznej podstawy** we wszystkich logarytmach. Gdy podstawy były różne ($4$ i $3$), dawniejsze metody zatrzymywały się w miejscu.

Rozwiązaniem obu tych problemów jest **wzór na zamianę podstawy logarytmu**. Działa on dokładnie jak przelicznik walut: kiedy masz kwoty w złotych, euro i frankach, nie łączysz ich wprost, tylko zamieniasz wszystkie na jedną wspólną walutę. Podobnie każdy logarytm o dowolnej podstawie możesz jednym wzorem przeliczyć na dowolną inną wygodną podstawę $c > 0$ ($c \neq 1$).

```recap
title: Zanim zaczniesz – odśwież potęgi i prawa logarytmów z podstawy
prompt: Nowe wzory wyrastają wprost z definicji logarytmu i potęg o wykładnikach wymiernych. Wybierz kartę, jeśli chcesz szybko sprawdzić podstawy.
tabs:
  - label: Potęgi ujemne i ułamkowe
    text: 'Dla liczby dodatniej $a > 0$ wykładnik ujemny odwraca podstawę ($a^{-n} = \frac{1}{a^n}$), a wykładnik ułamkowy oznacza pierwiastek ($a^{\frac{m}{n}} = \sqrt[n]{a^m}$). Na przykład $\left(\frac{1}{2}\right)^{-3}$ daje $2^3$, czyli $8$, a $9^{\frac{1}{2}}$ oznacza $\sqrt{9}$, czyli $3$.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/potegi-i-pierwiastki
    linkLabel: Wróć do potęg i pierwiastków (klasa I)
  - label: Definicja logarytmu
    text: 'Logarytm $\log_a b$ (dla $a > 0$, $a \neq 1$ oraz $b > 0$) jest tym jedynym wykładnikiem $c$, do którego trzeba podnieść podstawę $a$, aby otrzymać liczbę logarytmowaną $b$: równość $\log_a b = c$ jest równoważna równości $a^c = b$.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/logarytm
    linkLabel: Wróć do definicji logarytmu (klasa I)
  - label: Trzy prawa działań
    text: 'Dla tej samej podstawy $a > 0$, $a \neq 1$ oraz liczb $x > 0$, $y > 0$ i $r \in \mathbb{R}$ zachodzą wzory: $\log_a(x \cdot y) = \log_a x + \log_a y$, $\log_a \frac{x}{y} = \log_a x - \log_a y$ oraz $\log_a(x^r) = r \cdot \log_a x$.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/prawa-dzialan-na-logarytmach
    linkLabel: Wróć do praw działań na logarytmach (klasa II)
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'W zakresie podstawowym logarytmy miały zazwyczaj naturalne podstawy większe od $1$ i wspólną podstawę w całym zadaniu. Dziś rozszerzamy definicję na dowolne podstawy $a > 0$ ($a \neq 1$), w tym ułamki i pierwiastki, oraz uczymy się swobodnie zmieniać podstawę w trakcie obliczeń.'
```

## Dowolna podstawa logarytmu: ułamki, pierwiastki i związek z potęgowaniem

Zanim zapiszemy ogólne wzory, obliczmy trzy logarytmy, w których podstawa nie jest liczbą naturalną:

1. **Podstawa ułamkowa między $0$ a $1$:** obliczmy $\log_{\frac{1}{2}} 8$. Pytamy, do jakiej potęgi podnieść ułamek $\frac{1}{2}$, aby uzyskać $8$. Podniesienie ułamka $\frac{1}{2}$ do potęgi $-3$ odwraca ułamek do $2^3$, co daje $8$. Otrzymujemy więc $\log_{\frac{1}{2}} 8 = -3$. Zauważ ważną intuicję: gdy podstawa należy do przedziału $(0, 1)$, każda jej potęga o wykładniku dodatnim jest mniejsza od $1$, więc aby otrzymać liczbę większą od $1$, potrzebujesz wykładnika **ujemnego**.
2. **Podstawa niewymierna:** obliczmy $\log_{\sqrt{3}} 9$. Ponieważ $(\sqrt{3})^2 = 3$, podniesienie liczby $\sqrt{3}$ do potęgi czwartej daje $3^2$, czyli $9$. Zatem $\log_{\sqrt{3}} 9 = 4$.
3. **Dwa ułamki dziesiętne:** obliczmy $\log_{0{,}25} 0{,}5$. Wykładnik $\frac{1}{2}$ oznacza pierwiastek kwadratowy, a $\sqrt{0{,}25} = 0{,}5$. Stąd $(0{,}25)^{\frac{1}{2}} = 0{,}5$, czyli $\log_{0{,}25} 0{,}5 = \frac{1}{2}$.

Dlaczego jednak w definicji logarytmu o dowolnej podstawie zawsze wymagamy trzech warunków: $a > 0$, $a \neq 1$ oraz $b > 0$? Sprawdźmy na konkretnych przykładach, co psuje się przy złamaniu każdego z tych warunków:

- Gdyby podstawa wynosiła $a = 1$, równanie $1^c = 5$ nie miałoby żadnego rozwiązania (każda potęga jedynki wynosi $1$), natomiast równanie $1^c = 1$ miałoby nieskończenie wiele rozwiązań. Logarytm nie byłby jedną określoną liczbą.
- Gdyby podstawa wynosiła $a = 0$, równanie $0^c = 5$ byłoby sprzeczne (a równanie $0^c = 0$ miałoby nieskończenie wiele rozwiązań dla $c > 0$).
- Gdyby podstawa była ujemna, na przykład $a = -2$, wyrażenie $(-2)^{\frac{1}{2}}$ (czyli $\sqrt{-2}$) nie istnieje w zbiorze liczb rzeczywistych – nie dałoby się spójnie określić potęgi dla dowolnego wykładnika rzeczywistego.
- Ponieważ dla każdej dozwolonej podstawy $a > 0$ każda potęga $a^c$ jest ściśle dodatnia, liczba logarytmowana $b$ również musi spełniać warunek $b > 0$.

```callout
kind: definicja
title: Logarytm o dowolnej podstawie i tożsamość zasadnicza
text: |
  Dla dowolnej podstawy $a > 0$, $a \neq 1$ oraz dowolnej liczby dodatniej $b > 0$ równość $\log_a b = c$ jest równoważna równości $a^c = b$.

  Jeśli w równaniu $a^c = b$ zastąpimy wykładnik $c$ równym mu symbolem $\log_a b$, otrzymamy **tożsamość zasadniczą łączącą potęgowanie z logarytmowaniem**:

  $$
  a^{\log_a b} = b
  $$

  Sens tego wzoru jest dosłowny: jeśli podniesiesz podstawę $a$ dokładnie do tego wykładnika, który zamienia $a$ w $b$, to wynik musi być równy $b$. Dla każdej podstawy $a > 0$, $a \neq 1$ działają również bez zmian wszystkie trzy prawa działań na logarytmach (iloczynu, ilorazu i potęgi).
```

Zobacz, jak tożsamość $a^{\log_a b} = b$ w połączeniu z prawami działań pozwala obliczyć wartość wyrażenia z różnicą logarytmów w wykładniku.

```derivation
title: Zastosowanie związku logarytmowania z potęgowaniem
intro: 'Obliczamy dokładną wartość wyrażenia $9^{\log_3 5 - \frac{1}{2}\log_3 4}$ bez użycia kalkulatora.'
steps:
  - label: Krok 1 – Wciągnięcie współczynnika 1/2 do liczby logarytmowanej
    text: 'Upraszczamy najpierw sam wykładnik. Z prawa logarytmu potęgi przesuwamy czynnik $\frac{1}{2}$ w miejsce wykładnika przy czwórce:'
    eq: '\log_3 5 - \frac{1}{2}\log_3 4 = \log_3 5 - \log_3\left(4^{\frac{1}{2}}\right)'
    op: 'Obliczamy potęgę $4^{\frac{1}{2}}$, czyli pierwiastek $\sqrt{4}$ równy $2$'
    why: 'Zanim użyjemy wzoru na różnicę logarytmów, musimy usunąć współczynnik sprzed drugiego logarytmu i obliczyć uproszczoną liczbę logarytmowaną.'
  - label: Krok 2 – Obliczenie potęgi w liczbie logarytmowanej
    eq: '\log_3 5 - \log_3 2'
    op: 'Stosujemy prawo logarytmu ilorazu $\log_3 x - \log_3 y = \log_3 \frac{x}{y}$'
    why: 'Oba logarytmy mają już tę samą podstawę $3$ oraz współczynnik $1$, więc różnicę można zwinąć do jednego logarytmu.'
  - label: Krok 3 – Zastosowanie wzoru na logarytm ilorazu
    eq: '\log_3 \frac{5}{2}'
    op: 'Wracamy do całej potęgi o podstawie $9$ i zapisujemy podstawę $9$ jako $3^2$'
    why: 'Tożsamość $a^{\log_a b} = b$ wymaga, aby podstawa potęgi i podstawa logarytmu w wykładniku były identyczne. Zamiana $9 = 3^2$ wyrównuje obie podstawy do liczby $3$.'
  - label: Krok 4 – Sprowadzenie podstawy potęgi do liczby 3
    eq: '9^{\log_3 \frac{5}{2}} = \left(3^2\right)^{\log_3 \frac{5}{2}}'
    op: 'Zamieniamy kolejność wykładników na mocy prawa $(a^m)^n = (a^n)^m$'
    why: 'Umieszczenie wykładnika $\log_3 \frac{5}{2}$ bezpośrednio przy podstawie $3$ pozwoli zastosować tożsamość zasadniczą.'
  - label: Krok 5 – Zmiana kolejności wykładników
    eq: '\left(3^{\log_3 \frac{5}{2}}\right)^2'
    op: 'Stosujemy tożsamość zasadniczą $3^{\log_3 \frac{5}{2}} = \frac{5}{2}$'
    why: 'Z definicji logarytmu podniesienie podstawy $3$ do wykładnika $\log_3 \frac{5}{2}$ daje dokładnie liczbę $\frac{5}{2}$.'
  - label: Krok 6 – Zastosowanie tożsamości zasadniczej
    eq: '\left(\frac{5}{2}\right)^2'
    op: 'Podnosimy ułamek $\frac{5}{2}$ do kwadratu'
    why: 'Wykonujemy ostatnie działanie arytmetyczne, aby zapisać wynik jako ułamek nieskracalny.'
  - label: Krok 7 – Wynik końcowy
    eq: '\frac{25}{4}'
result: 'Wartość wyrażenia $9^{\log_3 5 - \frac{1}{2}\log_3 4}$ wynosi $\frac{25}{4}$ (czyli $6{,}25$).'
```

## Wzór na zamianę podstawy logarytmu – skąd się bierze?

```scene
model: matematyka/skala-logarytmiczna
title: Miarka logarytmiczna – skoki ×2 i skoki ×4
caption: 'Na tej osi położenie liczby to jej logarytm, więc każde mnożenie przez tę samą liczbę to krok tej samej długości. Logarytm to liczba skoków od $1$ do $b$. Ostatni, niepełny skok jest przerywany.'
height: 440
params: { tryb: zamiana, stara: 4, liczba: 8, nowa: 2 }
controls:
  - id: stara
    label: 'Podstawa a (skoki ×a)'
    type: choice
    value: 4
    options: [{ value: 2, label: '2' }, { value: 3, label: '3' }, { value: 4, label: '4' }, { value: 8, label: '8' }, { value: 9, label: '9' }, { value: 0.5, label: '1/2' }]
  - id: liczba
    label: 'Liczba b'
    type: choice
    value: 8
    options: [{ value: 8, label: '8' }, { value: 9, label: '9' }, { value: 16, label: '16' }, { value: 27, label: '27' }, { value: 1000, label: '1000' }, { value: 0.5, label: '1/2' }]
  - id: nowa
    label: 'Nowa podstawa c (miarka)'
    type: choice
    value: 2
    options: [{ value: 2, label: '2' }, { value: 3, label: '3' }, { value: 10, label: '10 (log)' }, { value: e, label: 'e (ln)' }]
steps:
  - title: Skoki ×2
    text: 'Od $1$ do $8$ prowadzą trzy skoki „razy $2$”: $1 \to 2 \to 4 \to 8$. Zatem $\log_2 8 = 3$.'
    focus: tor-c
    state: { stara: 4, liczba: 8, nowa: 2 }
  - title: Skoki ×4
    text: 'Skok „razy $4$” jest dłuższy. Pierwszy prowadzi z $1$ do $4$, a do $8$ zostaje tylko **pół** skoku. Zatem $\log_4 8 = \frac{3}{2}$.'
    focus: tor-a
    state: { stara: 4, liczba: 8, nowa: 2 }
  - title: Jeden skok ×4 = dwa skoki ×2
    text: 'Pod osią widać, że skok „razy $4$” mieści dokładnie dwa skoki „razy $2$”: $\log_2 4 = 2$.'
    focus: skok-a
    state: { stara: 4, liczba: 8, nowa: 2 }
  - title: Iloraz długości
    text: 'Ile skoków „razy $4$” mieści się w trzech skokach „razy $2$”? Dzielimy długości: $\log_4 8 = \frac{\log_2 8}{\log_2 4} = \frac{3}{2}$.'
    focus: wzor-zamiany
    state: { stara: 4, liczba: 8, nowa: 2 }
  - title: Inna miarka, ten sam iloraz
    text: 'Zmierzmy to samo skokami „razy $10$”. Oba logarytmy są teraz mniejsze ($\log 8 \approx 0{,}903$, $\log 4 \approx 0{,}602$), ale ich iloraz znowu wynosi $1{,}5$. Miarka $c$ jest jak waluta – nie zmienia wartości.'
    state: { stara: 4, liczba: 8, nowa: 10 }
  - title: Ile bitów na tysiąc stanów?
    text: 'Na kalkulatorze jest tylko $\log$: $\log_2 1000 = \frac{\log 1000}{\log 2} \approx \frac{3}{0{,}301} \approx 9{,}97$. Prawie dziesięć skoków „razy $2$”, bo $2^{10} = 1024$.'
    state: { stara: 2, liczba: 1000, nowa: 10 }
  - title: Podstawa ułamkowa
    text: 'Skok „razy $\frac{1}{2}$” prowadzi w **lewo**. Do $8$ trzeba trzech skoków w przeciwną stronę, stąd $\log_{\frac{1}{2}} 8 = -3$.'
    state: { stara: 0.5, liczba: 8, nowa: 2 }
parts:
  - id: tor-c
    name: Skoki nowej podstawy c
    text: 'Ile skoków „razy $c$” prowadzi od $1$ do $b$ – to $\log_c b$ (licznik wzoru).'
  - id: tor-a
    name: Skoki starej podstawy a
    text: 'Ile skoków „razy $a$” prowadzi od $1$ do $b$ – to szukany $\log_a b$.'
  - id: skok-a
    name: Jeden skok ×a w skokach ×c
    text: 'Długość jednego skoku „razy $a$” zmierzona skokami „razy $c$” – to $\log_c a$ (mianownik wzoru).'
  - id: os-log
    name: Oś logarytmiczna
    text: 'Nad osią liczby, pod osią ich położenie mierzone w skokach „razy $c$”.'
  - id: wzor-zamiany
    name: Wzór na zamianę podstawy
    text: 'Iloraz dwóch długości zmierzonych tą samą miarką $c$.'
```

Sprawdźmy najpierw intuicję na konkretnym przykładzie liczbowym. Ile wynosi $\log_4 8$? Szukamy wykładnika $x$, dla którego $4^x = 8$. Zapisując obie strony jako potęgi dwójki, otrzymujemy $(2^2)^x = 2^3$, czyli $2x = 3$, skąd $x = \frac{3}{2}$.

Teraz policz oddzielnie dwa logarytmy przy podstawie $2$:

- $\log_2 8 = 3$ (od jedynki do ósemki trzeba zrobić $3$ kroki mnożenia przez $2$),
- $\log_2 4 = 2$ (jeden krok mnożenia przez $4$ zastępuje dokładnie $2$ kroki mnożenia przez $2$).

Ile kroków „razy $4$” mieści się w trzech krokach „razy $2$”? Dokładnie $\frac{3}{2}$, czyli iloraz $\frac{\log_2 8}{\log_2 4}$. Ten sam mechanizm działa dla **każdej** trójki dozwolonych liczb $a$, $b$, $c$. Przeprowadźmy formalny dowód.

```derivation
title: Wyprowadzenie wzoru na zamianę podstawy logarytmu
intro: 'Załóżmy, że $a > 0$, $a \neq 1$, $b > 0$ oraz wybrana nowa podstawa spełnia warunki $c > 0$, $c \neq 1$. Oznaczmy szukany logarytm jedną literą $x = \log_a b$.'
steps:
  - label: Krok 1 – Przejście z logarytmu do postaci potęgowej
    text: 'Z definicji logarytmu równość $x = \log_a b$ jest równoważna równaniu:'
    eq: 'a^x = b'
    op: 'Obliczamy logarytm o nowej podstawie $c$ z obu stron równania'
    why: 'Obie strony równania są liczbami ściśle dodatnimi ($a^x > 0$ oraz $b > 0$), więc logarytmy o podstawie $c$ z obu stron istnieją i są sobie równe. W ten sposób wprowadzamy do równania pożądaną podstawę $c$.'
  - label: Krok 2 – Zlogarytmowanie obu stron przy podstawie c
    eq: '\log_c(a^x) = \log_c b'
    op: 'Wyciągamy wykładnik $x$ przed znak logarytmu ze wzoru $\log_c(a^x) = x \cdot \log_c a$'
    why: 'Dotąd szukana liczba $x$ była uwięziona w wykładniku potęgi. Prawo logarytmu potęgi zamienia potęgowanie w zwykłe mnożenie przez $x$.'
  - label: Krok 3 – Wyłączenie wykładnika x przed logarytm
    eq: 'x \cdot \log_c a = \log_c b'
    op: 'Dzielimy obie strony równania przez $\log_c a$ i podstawiamy z powrotem $x = \log_a b$'
    why: 'Możemy bezpiecznie podzielić przez $\log_c a$, ponieważ z założenia $a \neq 1$, co gwarantuje, że $\log_c a \neq 0$ (gdyż $c^0 = 1 \neq a$).'
  - label: Krok 4 – Wyznaczenie x i powrót do oznaczenia pierwotnego
    eq: '\log_a b = \frac{\log_c b}{\log_c a}'
result: 'Dla dowolnych liczb $a > 0$ ($a \neq 1$), $b > 0$ oraz $c > 0$ ($c \neq 1$) zachodzi wzór na zamianę podstawy: $\log_a b = \frac{\log_c b}{\log_c a}$.'
```

```callout
kind: zapamietaj
title: Jak nigdy nie pomylić licznika z mianownikiem?
text: |
  Spójrz na położenie liczb w zapisie $\log_a b$:
  - liczba logarytmowana $b$ stoi **wyżej** – więc po zamianie podstawy idzie na **górę** (do licznika),
  - stara podstawa $a$ stoi **niżej** w indeksie dolnym – więc po zamianie podstawy idzie na **dół** (do mianownika):

  $$
  \log_a b = \frac{\log_c b}{\log_c a}
  $$
```

```callout
kind: ciekawostka
title: 'Dwie szczególne podstawy na kalkulatorze: log i ln'
text: |
  Na kalkulatorach naukowych i w literaturze technicznej spotkasz dwa skrócone zapisy:
  - **logarytm dziesiętny:** $\log b$ (bez wypisanej podstawy) oznacza $\log_{10} b$,
  - **logarytm naturalny:** $\ln b$ oznacza $\log_e b$, gdzie $e \approx 2{,}71828$ to liczba Eulera, pojawiająca się naturalnie w modelach wzrostu ciągłego, fizyce i analizie matematycznej.

  Dzięki wzorowi na zamianę podstawy nasz początkowy problem z bitami obliczysz od razu na każdym kalkulatorze:

  $$
  \log_2 1000 = \frac{\log 1000}{\log 2}
  $$

  Ponieważ $\log 1000 = 3$ oraz $\log 2 \approx 0{,}301$, otrzymujemy wynik około $9{,}97$, czyli do zakodowania tysiąca stanów potrzeba $10$ bitów.
```

## Dwa bezcenne wnioski i strategie łączenia różnych podstaw

Ze wzoru na zamianę podstawy wynikają bezpośrednio dwa skróty rachunkowe, które często skracają rozwiązanie zadania z dziesięciu linijek do dwóch. Wyprowadźmy oba krok po kroku.

```derivation
title: Dwa ważne wnioski ze wzoru na zamianę podstawy
intro: 'Wyprowadzamy wzór na zamianę podstawy z liczbą logarytmowaną oraz wzór na wyciąganie wykładnika z podstawy logarytmu.'
steps:
  - label: Wniosek 1 – Zamiana miejscami podstawy a i argumentu b (dla b ≠ 1)
    text: 'We wzorze $\log_a b = \frac{\log_c b}{\log_c a}$ przyjmujemy jako nową podstawę liczbę $c = b$ (jest to dozwolone, ponieważ $b > 0$ oraz zakładamy $b \neq 1$):'
    eq: '\log_a b = \frac{\log_b b}{\log_b a}'
    op: 'Korzystamy z faktu, że $\log_b b = 1$'
    why: 'Dla każdej dozwolonej podstawy $b$ zachodzi $b^1 = b$, więc cały licznik upraszcza się do jedynki.'
  - label: Postać końcowa Wniosku 1
    eq: '\log_a b = \frac{1}{\log_b a}'
    note: 'Zamiana podstawy i liczby logarytmowanej miejscami daje odwrotność logarytmu: na przykład $\log_8 2$ to odwrotność $\log_2 8$, czyli $\frac{1}{3}$.'
    op: 'Przechodzimy do Wniosku 2 – badamy logarytm o podstawie będącej potęgą $a^k$ (dla $k \neq 0$)'
    why: 'W zadaniach często pojawiają się podstawy takie jak $4 = 2^2$, $8 = 2^3$, $\frac{1}{2} = 2^{-1}$ albo $\sqrt{3} = 3^{\frac{1}{2}}$. Wyprowadzimy regułę sprowadzającą takie podstawy do $a$.'
  - label: Wniosek 2 – Wykładnik w podstawie logarytmu
    text: 'We wzorze na zamianę podstawy dla $\log_{a^k} b$ wybieramy nową podstawę równą $a$:'
    eq: '\log_{a^k} b = \frac{\log_a b}{\log_a(a^k)}'
    op: 'Upraszczamy mianownik ze wzoru $\log_a(a^k) = k$'
    why: 'Ponieważ $\log_a a = 1$, prawo logarytmu potęgi redukuje mianownik dokładnie do liczby $k \neq 0$.'
  - label: Postać końcowa Wniosku 2
    eq: '\log_{a^k} b = \frac{1}{k}\log_a b'
result: 'Zapamiętaj oba wnioski: $\log_a b = \frac{1}{\log_b a}$ (dla $a, b > 0$, $a \neq 1$, $b \neq 1$) oraz $\log_{a^k} b = \frac{1}{k}\log_a b$ (dla $a > 0$, $a \neq 1$, $b > 0$, $k \neq 0$). Intuicja dla drugiego wzoru jest prosta: na miarce logarytmicznej skok „razy $a^k$” jest $k$ razy dłuższy niż skok „razy $a$” (dla $k < 0$ prowadzi w przeciwną stronę), więc liczba skoków potrzebnych, by dojść od $1$ do $b$, dzieli się przez $k$.'
```

Sprawdźmy oba wnioski w działaniu na wyrażeniu łączącym trzy różne podstawy: $4$, $3$ oraz $\frac{1}{2}$.

```derivation
title: Obliczanie wyrażenia z trzema różnymi podstawami
intro: 'Obliczamy dokładną wartość wyrażenia $\log_4 9 \cdot \log_3 8 - \log_{\frac{1}{2}} 16$.'
steps:
  - label: Krok 1 – Wybór wspólnej podstawy
    text: 'Liczby $4$, $8$, $\frac{1}{2}$ oraz $16$ są potęgami dwójki. Przeliczymy wszystkie składniki na podstawę $2$.'
    eq: '\log_4 9 \cdot \log_3 8 - \log_{\frac{1}{2}} 16'
    op: 'Stosujemy wzór na zamianę podstawy w pierwszych dwóch logarytmach, a w trzecim zapisujemy podstawę i argument jako potęgi dwójki'
    why: 'Wprowadzenie wspólnej podstawy $2$ sprawi, że czynnik $\log_2 3$ pojawi się jednocześnie w liczniku i w mianowniku, co umożliwi jego skrócenie.'
  - label: Krok 2 – Sprowadzenie wszystkich logarytmów do podstawy 2
    eq: '\frac{\log_2 9}{\log_2 4} \cdot \frac{\log_2 8}{\log_2 3} - \log_{2^{-1}} (2^4)'
    op: 'Zapisujemy $9 = 3^2$, wyciągamy wykładnik $2$ przed logarytm, obliczamy $\log_2 4 = 2$ i $\log_2 8 = 3$ oraz przekształcamy trzeci składnik wzorem na wykładnik w podstawie'
    why: 'Z prawa logarytmu potęgi mamy $\log_2(3^2) = 2\log_2 3$, a z drugiego wniosku $\log_{2^{-1}}(2^4) = \frac{1}{-1}\log_2(2^4) = \frac{4}{-1}\log_2 2 = -4$.'
  - label: Krok 3 – Uproszczenie ułamków i odjemnika
    eq: '\frac{2\log_2 3}{2} \cdot \frac{3}{\log_2 3} - (-4)'
    op: 'Skracamy dwójki w pierwszym ułamku, niezerowy czynnik $\log_2 3$ między licznikiem a mianownikiem oraz zamieniamy odejmowanie liczby $-4$ na dodawanie $+4$'
    why: 'Ponieważ $3 \neq 1$, mamy $\log_2 3 \neq 0$, więc skrócenie przez $\log_2 3$ jest w pełni poprawne. Z kolei odejmowanie liczby ujemnej $-4$ daje $+4$.'
  - label: Krok 4 – Obliczenie końcowe
    eq: '3 + 4 = 7'
result: 'Wartość wyrażenia $\log_4 9 \cdot \log_3 8 - \log_{\frac{1}{2}} 16$ wynosi dokładnie $7$.'
```

```callout
kind: uwaga
title: Dwie najczęstsze pomyłki przy zamianie podstawy
text: |
  1. **Mylenie miejsca wykładnika:** wykładnik **liczby logarytmowanej** wychodzi przed logarytm wprost ($\log_a(b^m) = m\log_a b$), natomiast wykładnik **podstawy** trafia do **mianownika** ($\log_{a^k} b = \frac{1}{k}\log_a b$). Łącznie: $\log_{a^k}(b^m) = \frac{m}{k}\log_a b$.
  2. **Mylenie ilorazu logarytmów z logarytmem ilorazu:** ułamek $\frac{\log_c b}{\log_c a}$ to $\log_a b$, a **NIE** $\log_c \frac{b}{a}$. Sprawdź na liczbach: iloraz $\frac{\log_2 8}{\log_2 4}$ daje $\frac{3}{2}$, podczas gdy logarytm ilorazu $\log_2 \frac{8}{4}$ daje $\log_2 2$, czyli $1$.
```

Utrwal poznane wzory, dopasowując każde wyrażenie po lewej stronie do równoważnej postaci po prawej (dla dodatnich argumentów i poprawnych podstaw).

```match
title: Połącz wyrażenie logarytmiczne z równoważnym wzorem
pairs:
  - { left: '$\log_a b$ przy zamianie na podstawę $c$', right: '$\frac{\log_c b}{\log_c a}$' }
  - { left: '$\log_a b$ przy zamianie miejscami $a$ i $b$', right: '$\frac{1}{\log_b a}$' }
  - { left: '$\log_{a^k} b$ (dla $k \neq 0$)', right: '$\frac{1}{k}\log_a b$' }
  - { left: '$a^{\log_a b}$', right: '$b$' }
```

## Zadania do samodzielnego rozwiązania

Rozwiąż trzy poniższe zadania na kartce, a potem porównaj każdy krok z pełnym rozwiązaniem.

```reveal
title: Zadanie 1 – Podstawy ułamkowe i tożsamość potęgowa
prompt: 'Oblicz dokładną wartość wyrażenia $\log_{\frac{1}{3}} 27 + \log_9 81 + 4^{\log_2 5}$.'
hint: 'Oblicz każdy z trzech składników osobno: pierwszy sprowadź do potęg trójki, drugi odczytaj z definicji, a w trzecim zapisz $4 = 2^2$ i użyj tożsamości $2^{\log_2 5} = 5$.'
steps:
  - label: Krok 1 – Pierwszy składnik w postaci potęg liczby 3
    text: 'Zapisujemy podstawę $\frac{1}{3}$ jako $3^{-1}$ oraz liczbę $27$ jako $3^3$:'
    eq: '\log_{\frac{1}{3}} 27 = \log_{3^{-1}}(3^3)'
    op: 'Wyciągamy wykładnik $3$ do licznika i wykładnik $-1$ do mianownika'
    why: 'Łączymy oba prawa: najpierw wniosek o podstawie daje $\frac{1}{-1}\log_3(3^3)$, a potem logarytm potęgi wyciąga trójkę do licznika: $\frac{3}{-1}\log_3 3 = -3$. Sprawdzenie: $\left(\frac{1}{3}\right)^{-3}$ daje $3^3$, czyli $27$.'
  - label: Krok 2 – Wartość pierwszego i drugiego składnika
    eq: '\log_{\frac{1}{3}} 27 = -3 \qquad \text{oraz} \qquad \log_9 81 = 2'
    note: 'Drugi składnik wynika wprost z równości $9^2 = 81$.'
    op: 'Przekształcamy trzeci składnik $4^{\log_2 5}$, zapisując podstawę $4$ jako $2^2$'
    why: 'Dopasowanie podstawy potęgi do podstawy logarytmu w wykładniku umożliwi zastosowanie tożsamości $2^{\log_2 5} = 5$.'
  - label: Krok 3 – Zmiana podstawy potęgi w trzecim składniku
    eq: '4^{\log_2 5} = \left(2^2\right)^{\log_2 5}'
    op: 'Zamieniamy kolejność potęgowania i stosujemy tożsamość $2^{\log_2 5} = 5$'
    why: 'Wyrażenie $\left(2^{\log_2 5}\right)^2$ redukuje się bezpośrednio do $5^2$.'
  - label: Krok 4 – Wartość trzeciego składnika
    eq: '\left(2^{\log_2 5}\right)^2 = 25'
    op: 'Dodajemy wszystkie trzy wyznaczone liczby całkowite'
    why: 'Każdy składnik sumy został już wyznaczony jako dokładna liczba całkowita.'
  - label: Krok 5 – Zsumowanie wyników
    eq: '-3 + 2 + 25 = 24'
result: 'Wartość całego wyrażenia wynosi $24$.'
```

```reveal
title: Zadanie 2 – Wyrażanie jednego logarytmu za pomocą drugiego
prompt: 'Wiedząc, że $\log_2 3 = a$, wyraź liczbę $\log_{12} 18$ za pomocą parametru $a$.'
hint: 'Skoro dana liczba $a$ ma podstawę $2$, zamień podstawę w wyrażeniu $\log_{12} 18$ właśnie na $2$. Następnie rozłóż liczby $18$ i $12$ na czynniki pierwsze.'
steps:
  - label: Krok 1 – Zamiana podstawy na podstawę 2 z treści zadania
    eq: '\log_{12} 18 = \frac{\log_2 18}{\log_2 12}'
    op: 'Rozkładamy liczby $18$ oraz $12$ na czynniki pierwsze'
    why: 'Rozkład na czynniki pierwsze ujawnia wyłącznie dwójki i trójki, dzięki czemu każdy logarytm sprowadzimy do $\log_2 2 = 1$ lub do $\log_2 3 = a$.'
  - label: Krok 2 – Rozkład liczb logarytmowanych na czynniki pierwsze
    eq: '\frac{\log_2 18}{\log_2 12} = \frac{\log_2(2 \cdot 3^2)}{\log_2(2^2 \cdot 3)}'
    op: 'Stosujemy wzór na logarytm iloczynu w liczniku i w mianowniku'
    why: 'Rozbicie iloczynów na sumy oddziela potęgi dwójki od potęg trójki.'
  - label: Krok 3 – Rozbicie na sumy logarytmów
    eq: '\frac{\log_2 2 + \log_2(3^2)}{\log_2(2^2) + \log_2 3}'
    op: 'Wyciągamy wykładniki przed znak logarytmu i podstawiamy $\log_2 2 = 1$ oraz $\log_2 3 = a$'
    why: 'Prawo logarytmu potęgi redukuje wyrażenie $\log_2(3^2)$ do $2a$ oraz wyrażenie $\log_2(2^2)$ do $2$.'
  - label: Krok 4 – Podstawienie parametru a
    eq: '\frac{1 + 2a}{2 + a}'
result: 'Szukane wyrażenie ma postać $\log_{12} 18 = \frac{1 + 2a}{2 + a}$.'
```

```reveal
title: Zadanie 3 – Łańcuchowe skracanie iloczynu logarytmów
prompt: 'Oblicz dokładną wartość iloczynu $\log_2 5 \cdot \log_5 9 \cdot \log_3 4$.'
hint: 'Zamień wszystkie czynniki na jedną wspólną podstawę, na przykład na podstawę $2$, i poszukaj par identycznych logarytmów w liczniku i mianowniku.'
steps:
  - label: Krok 1 – Przeliczenie drugiego i trzeciego czynnika na podstawę 2
    eq: '\log_2 5 \cdot \log_5 9 \cdot \log_3 4 = \log_2 5 \cdot \frac{\log_2 9}{\log_2 5} \cdot \frac{\log_2 4}{\log_2 3}'
    op: 'Skracamy niezerowy czynnik $\log_2 5$ oraz zapisujemy $9 = 3^2$ i $\log_2 4 = 2$'
    why: 'Ponieważ $5 \neq 1$, mamy $\log_2 5 \neq 0$, więc skrócenie jest uprawnione. Zapisanie $9$ jako potęgi trójki przygotuje kolejne skrócenie przez $\log_2 3$.'
  - label: Krok 2 – Postać po pierwszym skróceniu
    eq: '\frac{\log_2(3^2) \cdot 2}{\log_2 3}'
    op: 'Wyciągamy wykładnik $2$ z wyrażenia $\log_2(3^2)$ przed logarytm'
    why: 'Ujawnimy w liczniku czynnik $\log_2 3$ identyczny z mianownikiem.'
  - label: Krok 3 – Wyłączenie wykładnika w liczniku
    eq: '\frac{2\log_2 3 \cdot 2}{\log_2 3}'
    op: 'Skracamy niezerowy czynnik $\log_2 3$ i mnożymy $2 \cdot 2$'
    why: 'Ponieważ $3 \neq 1$, zachodzi $\log_2 3 \neq 0$, więc ułamek upraszcza się do liczby całkowitej.'
  - label: Krok 4 – Wynik końcowy
    eq: '2 \cdot 2 = 4'
result: 'Iloczyn $\log_2 5 \cdot \log_5 9 \cdot \log_3 4$ jest równy $4$.'
```

## Sprawdź się

```quiz
title: Sprawdź, jak stosujesz zamianę podstawy i logarytmy o dowolnej podstawie
questions:
  - question: 'Ile wynosi wartość wyrażenia $\log_{\frac{1}{4}} 32$?'
    options:
      - text: '$\frac{5}{2}$'
        feedback: 'Zauważ, że podstawa $\frac{1}{4}$ jest mniejsza od $1$, a liczba logarytmowana $32$ jest większa od $1$. Wykładnik musi więc być ujemny.'
      - text: '$-\frac{2}{5}$'
        feedback: 'Odwrócono licznik z mianownikiem: wykładnik z podstawy $2^{-2}$ trafia do mianownika, a wykładnik z liczby $2^5$ do licznika.'
      - text: '$-\frac{5}{2}$'
        correct: true
      - text: '$-8$'
        feedback: 'Logarytm nie jest ilorazem liczb $32$ i $4$. Zapisz obie liczby jako potęgi dwójki.'
    explanation: |
      Zapisujemy zarówno podstawę, jak i liczbę logarytmowaną jako potęgi liczby $2$:

      $$
      \frac{1}{4} = 2^{-2} \qquad \text{oraz} \qquad 32 = 2^5
      $$

      Rozwiązujemy równanie wynikające z definicji logarytmu:

      $$
      \left(2^{-2}\right)^x = 2^5
      $$

      Po lewej stronie mnożymy wykładniki ($(2^{-2})^x = 2^{-2x}$), a następnie porównujemy wykładniki przy tej samej podstawie $2$:

      $$
      -2x = 5
      $$

      $$
      x = -\frac{5}{2}
      $$
  - question: 'Ile wynosi wartość potęgi $25^{\log_5 3}$?'
    options:
      - text: '$9$'
        correct: true
      - text: '$6$'
        feedback: 'Dwójka z zapisu $25 = 5^2$ trafia jako wykładnik nad trójkę ($3^2$), a nie jako mnożnik ($2 \cdot 3$).'
      - text: '$15$'
        feedback: 'Nie mnożymy podstawy $5$ przez argument $3$ – najpierw sprowadź $25$ do $5^2$.'
      - text: '$27$'
        feedback: 'Liczba $27$ to $3^3$, co odpowiadałoby podstawie $125 = 5^3$, a nie podstawie $25 = 5^2$.'
    explanation: |
      Zapisujemy liczbę $25$ jako $5^2$, aby dopasować podstawę potęgi do podstawy logarytmu w wykładniku:

      $$
      25^{\log_5 3} = \left(5^2\right)^{\log_5 3}
      $$

      Zamieniamy kolejność potęgowania i stosujemy tożsamość $5^{\log_5 3} = 3$:

      $$
      \left(5^{\log_5 3}\right)^2 = 3^2
      $$

      Ostatecznie $3^2 = 9$.
  - question: 'Które wyrażenie jest równe liczbie $\log_8 5$?'
    options:
      - text: '$3\log_2 5$'
        feedback: 'Wykładnik $3$ z podstawy $8 = 2^3$ trafia do mianownika ułamka przed logarytmem, a nie do licznika.'
      - text: '$\frac{\log_2 8}{\log_2 5}$'
        feedback: 'Pomylono licznik z mianownikiem: stara podstawa $8$ zawsze schodzi do mianownika, a liczba logarytmowana $5$ zostaje w liczniku.'
      - text: '$\log_2 \frac{5}{3}$'
        feedback: 'Dzielenie przez $3$ dotyczy całej wartości logarytmu, a nie samej liczby logarytmowanej.'
      - text: '$\frac{1}{3}\log_2 5$'
        correct: true
    explanation: |
      Stosujemy wzór na zamianę podstawy z nową podstawą $c = 2$:

      $$
      \log_8 5 = \frac{\log_2 5}{\log_2 8}
      $$

      Ponieważ $\log_2 8 = 3$, otrzymujemy:

      $$
      \log_8 5 = \frac{1}{3}\log_2 5
      $$
  - question: 'Wiadomo, że $\log_3 2 = p$. Które wyrażenie przedstawia liczbę $\log_6 12$ za pomocą $p$?'
    options:
      - text: '$\frac{2 + p}{1 + p}$'
        feedback: 'Sprawdź rozkład liczby $12 = 3 \cdot 2^2$: w liczniku dwójka stoi przy $\log_3 2$, a jedynka przy $\log_3 3$.'
      - text: '$\frac{1 + 2p}{1 + p}$'
        correct: true
      - text: '$\frac{1 + p}{1 + 2p}$'
        feedback: 'Zamieniono licznik z mianownikiem: $12$ jest liczbą logarytmowaną, więc idzie do licznika, a $6$ jest starą podstawą, więc idzie do mianownika.'
      - text: '$2p$'
        feedback: 'Wyrażenie $\log_6 12$ nie jest równe $\log_3 4$ – podstawy obu logarytmów są różne ($6$ i $3$).'
    explanation: |
      Przeliczamy $\log_6 12$ na podstawę $3$, ponieważ parametr $p = \log_3 2$ ma podstawę $3$:

      $$
      \log_6 12 = \frac{\log_3 12}{\log_3 6}
      $$

      Rozkładamy liczby $12 = 3 \cdot 2^2$ oraz $6 = 3 \cdot 2$ na czynniki pierwsze i stosujemy wzór na logarytm iloczynu:

      $$
      \frac{\log_3(3 \cdot 2^2)}{\log_3(3 \cdot 2)} = \frac{\log_3 3 + \log_3(2^2)}{\log_3 3 + \log_3 2}
      $$

      Wyciągamy wykładnik $2$ przed logarytm w liczniku:

      $$
      \frac{\log_3 3 + \log_3(2^2)}{\log_3 3 + \log_3 2} = \frac{\log_3 3 + 2\log_3 2}{\log_3 3 + \log_3 2}
      $$

      Podstawiamy $\log_3 3 = 1$ oraz $\log_3 2 = p$:

      $$
      \log_6 12 = \frac{1 + 2p}{1 + p}
      $$
```

## Podsumowanie

- **Dowolna podstawa logarytmu:** logarytm $\log_a b$ istnieje dokładnie wtedy, gdy podstawa spełnia warunki $a > 0$ i $a \neq 1$, a liczba logarytmowana spełnia warunek $b > 0$. Dla każdej takiej podstawy działają wszystkie trzy prawa działań na logarytmach.
- **Związek logarytmowania z potęgowaniem:** równość $a^{\log_a b} = b$ pozwala upraszczać potęgi z logarytmem w wykładniku po sprowadzeniu obu podstaw do tej samej liczby.
- **Wzór na zamianę podstawy:** dla dowolnej nowej podstawy $c > 0$, $c \neq 1$ zachodzi $\log_a b = \frac{\log_c b}{\log_c a}$ – liczba logarytmowana $b$ trafia do licznika, a stara podstawa $a$ do mianownika.
- **Dwa kluczowe wnioski:** zamiana podstawy z argumentem odwraca wartość logarytmu ($\log_a b = \frac{1}{\log_b a}$ dla $b \neq 1$), a wykładnik stojący przy podstawie wychodzi przed logarytm jako odwrotność ($\log_{a^k} b = \frac{1}{k}\log_a b$ dla $k \neq 0$).
- **Strategia zadaniowa:** w wyrażeniach z wieloma podstawami wybieraj jedną wspólną bazę (najczęściej najmniejszą liczbę pierwszą z podstaw lub podstawę z treści zadania) i rozkładaj liczby logarytmowane na czynniki pierwsze.
