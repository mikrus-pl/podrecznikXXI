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
title: Potęga z logarytmem w wykładniku
task: '9^{\log_3 5 - \frac{1}{2}\log_3 4}'
idea: 'Najpierw prawami działań na logarytmach zwijamy wykładnik do jednego logarytmu. Potem korzystamy z tożsamości $a^{\log_a b} = b$: podnosząc $a$ do wykładnika, który zamienia $a$ w $b$, dostajemy $b$. Działa to tylko przy tej samej podstawie potęgi i logarytmu, więc dziewiątkę zapisujemy jako $3^2$.'
steps:
  - label: 'Wykładnik'
    eq: '\log_3 5 - \frac{1}{2}\log_3 4'
    op: 'Czynnik $\frac{1}{2}$ przenosimy do wykładnika liczby logarytmowanej'
    why: 'Logarytm to wykładnik. Podniesienie liczby do potęgi $m$ mnoży jej wykładnik przez $m$, stąd $m\log_a b = \log_a(b^m)$ – czytamy ten wzór od lewej do prawej.'
  - eq: '\log_3 5 - \log_3\left(4^{\frac{1}{2}}\right)'
    op: 'Liczymy $4^{\frac{1}{2}} = \sqrt{4} = 2$'
    why: 'Wykładnik $\frac{1}{2}$ oznacza pierwiastek kwadratowy, bo $\left(4^{\frac{1}{2}}\right)^2 = 4^1$.'
  - eq: '\log_3 5 - \log_3 2'
    op: 'Różnicę logarytmów zwijamy w logarytm ilorazu'
    why: 'Prawo ilorazu $\log_a x - \log_a y = \log_a \frac{x}{y}$: przy dzieleniu potęg o tej samej podstawie wykładniki się odejmują, a logarytmy to właśnie wykładniki.'
  - eq: '\log_3 \frac{5}{2}'
    op: 'Wstawiamy uproszczony wykładnik do potęgi'
  - label: 'Potęga'
    eq: '9^{\log_3 5 - \frac{1}{2}\log_3 4} = 9^{\log_3 \frac{5}{2}}'
    op: 'Zapisujemy $9 = 3^2$'
    why: 'Tożsamość $a^{\log_a b} = b$ wymaga, by podstawa potęgi była taka sama jak podstawa logarytmu w wykładniku – tu obie mają być trójką.'
  - eq: '9^{\log_3 \frac{5}{2}} = \left(3^2\right)^{\log_3 \frac{5}{2}}'
    op: 'Zamieniamy kolejność wykładników'
    why: '$(a^m)^n = a^{m \cdot n} = (a^n)^m$, bo mnożenie wykładników jest przemienne. Dzięki temu $\log_3 \frac{5}{2}$ staje tuż przy trójce.'
  - eq: '\left(3^2\right)^{\log_3 \frac{5}{2}} = \left(3^{\log_3 \frac{5}{2}}\right)^2'
    op: 'Stosujemy tożsamość $3^{\log_3 \frac{5}{2}} = \frac{5}{2}$'
    why: '$\log_3 \frac{5}{2}$ to z definicji ten wykładnik, do którego trzeba podnieść $3$, żeby dostać $\frac{5}{2}$ – więc podniesienie trójki do niego daje dokładnie $\frac{5}{2}$.'
  - eq: '\left(\frac{5}{2}\right)^2'
    op: 'Podnosimy do kwadratu licznik i mianownik'
final: '9^{\log_3 5 - \frac{1}{2}\log_3 4} = \frac{25}{4}'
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
intro: 'Załóżmy, że $a > 0$, $a \neq 1$, $b > 0$ oraz wybrana nowa podstawa spełnia warunki $c > 0$, $c \neq 1$.'
task: '\log_a b = \frac{\log_c b}{\log_c a}'
idea: 'Szukany logarytm oznaczamy $x$ i zamieniamy na potęgę $a^x = b$. Logarytmujemy obie strony przy nowej podstawie $c$ – prawo potęgi wyciąga $x$ z wykładnika – i zostaje zwykłe równanie liniowe. Sens wzoru: $\log_c$ liczy „skoki razy $c$”. Do $b$ trzeba $\log_c b$ takich skoków, a jeden skok „razy $a$” to $\log_c a$ skoków „razy $c$” – skoków „razy $a$” mieści się więc tam $\frac{\log_c b}{\log_c a}$.'
steps:
  - text: 'Oznaczamy $x = \log_a b$. Z definicji logarytmu:'
    eq: 'a^x = b'
    op: 'Logarytmujemy obie strony przy podstawie $c$'
    why: 'Obie strony to ta sama liczba dodatnia ($a^x > 0$ i $b > 0$), więc ich logarytmy o podstawie $c$ istnieją i są równe. Tak do równania wchodzi nowa podstawa.'
  - eq: '\log_c(a^x) = \log_c b'
    op: 'Wyciągamy wykładnik $x$ przed logarytm'
    why: 'Prawo logarytmu potęgi $\log_c(a^x) = x \cdot \log_c a$: podniesienie $a$ do potęgi $x$ to $x$ razy powtórzony skok „razy $a$”, a każdy taki skok to $\log_c a$ skoków „razy $c$”. Niewiadoma $x$ przestaje być wykładnikiem.'
  - eq: 'x \cdot \log_c a = \log_c b'
    op: 'Dzielimy obie strony przez $\log_c a$'
    why: 'Wolno, bo $\log_c a \neq 0$: logarytm jest zerem tylko dla liczby $1$ (bo $c^0 = 1$), a z założenia $a \neq 1$.'
  - eq: 'x = \frac{\log_c b}{\log_c a}'
    op: 'Wracamy do oznaczenia $x = \log_a b$'
final: '\log_a b = \frac{\log_c b}{\log_c a}'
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
idea: 'Oba wnioski dostajemy ze wzoru $\log_a b = \frac{\log_c b}{\log_c a}$, dobierając nową podstawę $c$ tak, żeby jeden z logarytmów dało się policzyć w pamięci.'
parts:
  - label: 'Wniosek 1 ($b \neq 1$)'
    task: '\log_a b = \frac{1}{\log_b a}'
    idea: 'Za nową podstawę bierzemy $c = b$ – wolno, bo $b > 0$ i $b \neq 1$.'
    steps:
      - eq: '\log_a b = \frac{\log_b b}{\log_b a}'
        op: 'W liczniku $\log_b b = 1$'
        why: '$b^1 = b$ – żeby z $b$ dostać $b$, wystarczy wykładnik $1$.'
    final: '\log_a b = \frac{1}{\log_b a}'
  - label: 'Wniosek 2 ($k \neq 0$)'
    task: '\log_{a^k} b = \frac{1}{k}\log_a b'
    idea: 'Podstawy typu $4 = 2^2$, $8 = 2^3$, $\frac{1}{2} = 2^{-1}$ czy $\sqrt{3} = 3^{\frac{1}{2}}$ to potęgi prostszej liczby $a$. Za nową podstawę bierzemy właśnie $c = a$.'
    steps:
      - eq: '\log_{a^k} b = \frac{\log_a b}{\log_a(a^k)}'
        op: 'W mianowniku $\log_a(a^k) = k$'
        why: 'Pytamy, do jakiej potęgi podnieść $a$, żeby dostać $a^k$ – oczywiście do $k$. Mianownik nie jest zerem, bo $k \neq 0$.'
    final: '\log_{a^k} b = \frac{1}{k}\log_a b'
result: 'Zapamiętaj oba wnioski: $\log_a b = \frac{1}{\log_b a}$ (dla $a, b > 0$, $a \neq 1$, $b \neq 1$) – na przykład $\log_8 2$ to odwrotność $\log_2 8$, czyli $\frac{1}{3}$ – oraz $\log_{a^k} b = \frac{1}{k}\log_a b$ (dla $a > 0$, $a \neq 1$, $b > 0$, $k \neq 0$). Intuicja dla drugiego wzoru jest prosta: na miarce logarytmicznej skok „razy $a^k$” jest $k$ razy dłuższy niż skok „razy $a$” (dla $k < 0$ prowadzi w przeciwną stronę), więc liczba skoków potrzebnych, by dojść od $1$ do $b$, dzieli się przez $k$.'
```

Sprawdźmy oba wnioski w działaniu na wyrażeniu łączącym trzy różne podstawy: $4$, $3$ oraz $\frac{1}{2}$.

```derivation
title: Wyrażenie z trzema różnymi podstawami
task: '\log_4 9 \cdot \log_3 8 - \log_{\frac{1}{2}} 16'
idea: 'Liczby $4$, $8$, $16$ i $\frac{1}{2}$ to potęgi dwójki, więc wszystko przeliczamy na podstawę $2$. Wtedy $\log_2 3$ pojawi się i w liczniku, i w mianowniku – i się skróci.'
steps:
  - label: 'Iloczyn'
    eq: '\log_4 9 \cdot \log_3 8 - \log_{\frac{1}{2}} 16'
    op: 'Dwa pierwsze logarytmy przeliczamy na podstawę $2$'
    why: 'Wzór na zamianę podstawy: $\log_a b = \frac{\log_2 b}{\log_2 a}$. Wybieramy $2$, bo $4$ i $8$ są jej potęgami – ich logarytmy policzymy w pamięci.'
  - eq: '\frac{\log_2 9}{\log_2 4} \cdot \frac{\log_2 8}{\log_2 3} - \log_{\frac{1}{2}} 16'
    op: 'Liczymy $\log_2 4 = 2$ i $\log_2 8 = 3$, a $9$ zapisujemy jako $3^2$'
    why: '$2^2 = 4$ i $2^3 = 8$. Dziewiątkę zapisujemy jako potęgę trójki, żeby w liczniku też pojawił się $\log_2 3$.'
  - eq: '\frac{\log_2(3^2)}{2} \cdot \frac{3}{\log_2 3} - \log_{\frac{1}{2}} 16'
    op: 'Wyciągamy wykładnik: $\log_2(3^2) = 2\log_2 3$'
    why: 'Prawo logarytmu potęgi – podniesienie liczby do kwadratu podwaja jej wykładnik.'
  - eq: '\frac{2\log_2 3}{2} \cdot \frac{3}{\log_2 3} - \log_{\frac{1}{2}} 16'
    op: 'Skracamy $2$ oraz $\log_2 3$'
    why: 'Wolno, bo $\log_2 3 \neq 0$ – logarytm jest zerem tylko dla liczby $1$. Z iloczynu zostaje $3$.'
  - label: 'Ostatni składnik'
    eq: '3 - \log_{\frac{1}{2}} 16'
    op: 'Zapisujemy $\frac{1}{2} = 2^{-1}$ oraz $16 = 2^4$'
  - eq: '3 - \log_{2^{-1}}(2^4)'
    op: 'Wykładnik liczby logarytmowanej idzie do licznika, wykładnik podstawy – do mianownika'
    why: 'Z obu praw razem: $\log_{a^k}(b^m) = \frac{m}{k}\log_a b$, więc tutaj wychodzi $\frac{4}{-1}\log_2 2 = -4$. Sprawdzenie: $\left(\frac{1}{2}\right)^{-4} = 2^4 = 16$.'
  - eq: '3 - (-4) = 3 + 4'
    op: 'Odjęcie liczby ujemnej to dodanie liczby przeciwnej'
final: '\log_4 9 \cdot \log_3 8 - \log_{\frac{1}{2}} 16 = 7'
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
idea: 'Każdy składnik liczymy osobno, a na końcu dodajemy. W logarytmach sprowadzamy podstawę i liczbę logarytmowaną do potęg tej samej liczby. W trzecim składniku dopasowujemy podstawę potęgi do podstawy logarytmu i używamy tożsamości $a^{\log_a b} = b$.'
parts:
  - label: 'Pierwszy składnik'
    task: '\log_{\frac{1}{3}} 27'
    steps:
      - eq: '\log_{\frac{1}{3}} 27 = \log_{3^{-1}}(3^3)'
        op: 'Wykładnik liczby logarytmowanej do licznika, wykładnik podstawy do mianownika'
        why: 'Ze wzoru $\log_{a^k}(b^m) = \frac{m}{k}\log_a b$. Sprawdzenie: $\left(\frac{1}{3}\right)^{-3} = 3^3 = 27$, więc wykładnik $-3$ się zgadza.'
      - eq: '\log_{\frac{1}{3}} 27 = \frac{3}{-1}\log_3 3'
        op: '$\log_3 3 = 1$'
    final: '\log_{\frac{1}{3}} 27 = -3'
  - label: 'Drugi składnik'
    task: '\log_9 81'
    steps:
      - eq: '9^2 = 81'
        op: 'Wykładnik, który zamienia $9$ w $81$, to $2$'
    final: '\log_9 81 = 2'
  - label: 'Trzeci składnik'
    task: '4^{\log_2 5}'
    steps:
      - eq: '4^{\log_2 5} = \left(2^2\right)^{\log_2 5}'
        op: 'Zamieniamy kolejność wykładników'
        why: 'Tożsamość $a^{\log_a b} = b$ wymaga tej samej podstawy potęgi i logarytmu – stąd $4 = 2^2$. A $(a^m)^n = (a^n)^m$, bo oba to $a^{mn}$.'
      - eq: '\left(2^2\right)^{\log_2 5} = \left(2^{\log_2 5}\right)^2'
        op: 'Tożsamość: $2^{\log_2 5} = 5$'
        why: '$\log_2 5$ to wykładnik, który zamienia $2$ w $5$ – podniesienie dwójki do niego daje $5$.'
      - eq: '\left(2^{\log_2 5}\right)^2 = 5^2'
    final: '4^{\log_2 5} = 25'
result: 'Dodajemy składniki: $-3 + 2 + 25 = 24$. Wartość całego wyrażenia wynosi $24$.'
```

```reveal
title: Zadanie 2 – Wyrażanie jednego logarytmu za pomocą drugiego
prompt: 'Wiedząc, że $\log_2 3 = a$, wyraź liczbę $\log_{12} 18$ za pomocą parametru $a$.'
hint: 'Skoro dana liczba $a$ ma podstawę $2$, zamień podstawę w wyrażeniu $\log_{12} 18$ właśnie na $2$. Następnie rozłóż liczby $18$ i $12$ na czynniki pierwsze.'
idea: 'Dana liczba $a$ to logarytm o podstawie $2$, więc $\log_{12} 18$ przeliczamy wzorem na zamianę podstawy właśnie na podstawę $2$. Liczby $18$ i $12$ rozkładamy na czynniki pierwsze – są w nich tylko dwójki i trójki, a $\log_2 2 = 1$ i $\log_2 3 = a$.'
steps:
  - eq: '\log_{12} 18 = \frac{\log_2 18}{\log_2 12}'
    op: 'Rozkładamy $18 = 2 \cdot 3^2$ i $12 = 2^2 \cdot 3$'
  - eq: '\log_{12} 18 = \frac{\log_2(2 \cdot 3^2)}{\log_2(2^2 \cdot 3)}'
    op: 'Logarytm iloczynu zamieniamy na sumę logarytmów'
    why: '$\log_2(xy) = \log_2 x + \log_2 y$: przy mnożeniu potęg dwójki wykładniki się dodają, a logarytmy to wykładniki.'
  - eq: '\log_{12} 18 = \frac{\log_2 2 + \log_2(3^2)}{\log_2(2^2) + \log_2 3}'
    op: 'Wyciągamy wykładniki przed logarytmy'
    why: 'Prawo logarytmu potęgi: $\log_2(3^2) = 2\log_2 3$ oraz $\log_2(2^2) = 2\log_2 2$.'
  - eq: '\log_{12} 18 = \frac{\log_2 2 + 2\log_2 3}{2\log_2 2 + \log_2 3}'
    op: 'Podstawiamy $\log_2 2 = 1$ oraz $\log_2 3 = a$'
final: '\log_{12} 18 = \frac{1 + 2a}{2 + a}'
```

```reveal
title: Zadanie 3 – Łańcuchowe skracanie iloczynu logarytmów
prompt: 'Oblicz dokładną wartość iloczynu $\log_2 5 \cdot \log_5 9 \cdot \log_3 4$.'
hint: 'Zamień wszystkie czynniki na jedną wspólną podstawę, na przykład na podstawę $2$, i poszukaj par identycznych logarytmów w liczniku i mianowniku.'
idea: 'Wszystkie czynniki przeliczamy na jedną podstawę, np. $2$. W takim łańcuchu licznik jednego czynnika skraca się z mianownikiem następnego – jak w $\frac{a}{b} \cdot \frac{b}{c} = \frac{a}{c}$.'
steps:
  - eq: '\log_2 5 \cdot \log_5 9 \cdot \log_3 4 = \log_2 5 \cdot \frac{\log_2 9}{\log_2 5} \cdot \frac{\log_2 4}{\log_2 3}'
    op: 'Skracamy $\log_2 5$'
    why: 'Wolno, bo $\log_2 5 \neq 0$ – logarytm jest zerem tylko dla liczby $1$.'
  - eq: '\frac{\log_2 9 \cdot \log_2 4}{\log_2 3}'
    op: 'Zapisujemy $9 = 3^2$ i liczymy $\log_2 4 = 2$'
  - eq: '\frac{\log_2(3^2) \cdot 2}{\log_2 3}'
    op: 'Wyciągamy wykładnik: $\log_2(3^2) = 2\log_2 3$'
    why: 'Prawo logarytmu potęgi – teraz w liczniku jest ten sam czynnik $\log_2 3$ co w mianowniku.'
  - eq: '\frac{2\log_2 3 \cdot 2}{\log_2 3}'
    op: 'Skracamy $\log_2 3$'
    why: 'Wolno, bo $\log_2 3 \neq 0$.'
  - eq: '2 \cdot 2'
    op: 'Mnożymy'
final: '\log_2 5 \cdot \log_5 9 \cdot \log_3 4 = 4'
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
