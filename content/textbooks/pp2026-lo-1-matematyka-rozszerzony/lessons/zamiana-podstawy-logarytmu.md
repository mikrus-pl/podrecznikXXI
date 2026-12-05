---
title: 'Zamiana podstawy logarytmu: jak przeliczać różne podstawy na jedną wspólną?'
requirements: ["V.1"]
minutes: 45
status: recenzja
goals:
  - wyprowadzisz krok po kroku wzór na zamianę podstawy logarytmu wraz z pełnym uzasadnieniem wszystkich pięciu założeń,
  - zastosujesz konsekwencje tego wzoru (odwrotność logarytmu, iloczyn łańcuchowy oraz wyłączanie wykładnika z podstawy logarytmu),
  - przeliczysz logarytm o złożonej podstawie i liczbie logarytmowanej na prostszą wspólną podstawę,
  - rozwiążesz równania logarytmiczne o różnych podstawach z obowiązkową kontrolą dziedziny.
keywords: [logarytm, zamiana podstawy logarytmu, odwrotność logarytmu, iloczyn logarytmów, potęga w podstawie, dziedzina logarytmu, skala logarytmiczna]
---

## Kiedy kalkulator i znane prawa działań na logarytmach nie wystarczają?

Spójrz na dwa bardzo konkretne zadania, z którymi standardowe prawa działań na logarytmach same sobie nie poradzą:

1. Na kalkulatorze naukowym znajdziesz wyłącznie dwa przyciski logarytmiczne: $\log$ (czyli logarytm dziesiętny $\log_{10}$) oraz $\ln$ (logarytm naturalny przy podstawie $e \approx 2{,}718$). Tymczasem w zadaniu z fizyki albo informatyki musisz wyznaczyć przybliżoną wartość liczby $\log_2 5$, czyli odpowiedzieć na pytanie: do jakiej potęgi podnieść $2$, aby otrzymać $5$?
2. Masz uprościć iloczyn $\log_2 3 \cdot \log_3 5 \cdot \log_5 16$ albo rozwiązać równanie $\log_2 x + \log_4 x = 6$.

Dlaczego znane wzory $\log_a x + \log_a y = \log_a(xy)$ oraz $\log_a x - \log_a y = \log_a \frac{x}{y}$ nie działają w równaniu $\log_2 x + \log_4 x = 6$? Ponieważ te prawa wymagają, aby wszystkie logarytmy w sumie lub różnicy miały **dokładnie tę samą podstawę**. Tutaj pierwszy składnik ma podstawę $2$, a drugi ma podstawę $4$. Dopóki nie zamienisz wszystkich logarytmów na jedną wspólną podstawę, nie możesz ich połączyć.

```recap
title: Zanim zaczniesz – odśwież fundamenty logarytmów i potęg
prompt: Rozwiń odpowiednią kartę, jeśli chcesz szybko sprawdzić definicję logarytmu, prawa działań lub zasady zapisu potęg i przedziałów.
tabs:
  - label: Definicja logarytmu i założenia
    text: 'Dla podstawy $a > 0$, $a \neq 1$ oraz liczby logarytmowanej $b > 0$ zachodzi równoważność $\log_a b = x \iff a^x = b$. Z definicji wynikają od razu dwie wartości: $\log_a 1 = 0$ (bo $a^0 = 1$) oraz $\log_a a = 1$ (bo $a^1 = a$).'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/logarytm
    linkLabel: Otwórz lekcję o definicji logarytmu
  - label: Prawa działań (ta sama podstawa)
    text: 'Dla tej samej podstawy $a > 0$, $a \neq 1$ oraz dodatnich liczb $x, y > 0$ zachodzą wzory: $\log_a(x \cdot y) = \log_a x + \log_a y$, $\log_a \frac{x}{y} = \log_a x - \log_a y$ oraz $\log_a(x^r) = r \cdot \log_a x$ dla dowolnego wykładnika $r \in \mathbb{R}$.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/prawa-dzialan-na-logarytmach
    linkLabel: Otwórz lekcję o prawach działań na logarytmach
  - label: Potęgi ujemne i ułamkowe
    text: 'Dla $a > 0$, liczb całkowitych $k, m$ oraz liczby naturalnej $n \ge 2$ zachodzą wzory: $a^{-k} = \frac{1}{a^k}$ oraz $\sqrt[n]{a^m} = a^{\frac{m}{n}}$. Dzięki nim ułamki i pierwiastki zapisujesz jako potęgi, a potem możesz wyłączyć wykładnik przed logarytm.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/potegi-i-pierwiastki
    linkLabel: Otwórz lekcję o potęgach i pierwiastkach
  - label: Zapis przedziałów liczbowych
    text: 'W całym podręczniku przedział domknięty oznaczamy nawiasem kwadratowym $[a;\; b]$ (ten zapis oznacza dokładnie to samo co nawias ostrokątny $\langle a;\; b \rangle$), a przedział otwarty nawiasem okrągłym $(a;\; b)$. Dziedzinę liczb dodatnich $x > 0$ zapisujemy więc jako $(0;\; +\infty)$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-i-5
    linkLabel: Otwórz lekcję o przedziałach na osi liczbowej
```

## Intuicja ze skali logarytmicznej: dwie różne linijki dla tej samej osi

Zanim przeprowadzimy formalny dowód algebraiczny, spójrz na skalę logarytmiczną z poniższego modelu. Na skali dziesiętnej przesunięcie punktu w prawo o jedną działkę mnoży liczbę przez $10$, czyli zwiększa wartość $\log_{10} b$ o $1$.

```scene
model: matematyka/logarytm-dwie-linijki
title: Dwie linijki na jednej osi
caption: 'Jedna oś liczb dodatnich i dwie linijki logarytmiczne: nad osią działka mnoży przez $10$, pod osią – przez $2$ (albo $3$, $4$, $e$). Liczbę $b$ wybierasz pod rysunkiem albo przeciągasz po osi.'
height: 440
markers: false
params: { a: 2, b: 5 }
controls:
  - id: b
    label: Liczba b
    type: choice
    value: 5
    options: [{ value: 2, label: '2' }, { value: 5, label: '5' }, { value: 8, label: '8' }, { value: 16, label: '16' }, { value: 100, label: '100' }, { value: 1000, label: '1000' }]
  - id: a
    label: Dolna linijka
    type: choice
    value: 2
    options: [{ value: 2, label: '×2' }, { value: 3, label: '×3' }, { value: 4, label: '×4' }, { value: e, label: '×e' }]
steps:
  - title: Linijka ×10
    text: 'Nad osią leży linijka, na której każda działka mnoży przez $10$: od $1$ do $10$, od $10$ do $100$. Liczba $5$ leży między $1$ a $10$, w odległości $0{,}699$ działki od jedynki. To właśnie $\log 5 \approx 0{,}699$.'
    focus: linijka-10
    state: { a: 2, b: 5, druga: false, dzialkaA: false, dzialka10: false }
  - title: Druga linijka ×2
    text: 'Pod osią przykładamy drugą linijkę. Tu działka mnoży przez $2$: $1, 2, 4, 8, \dots$ Ta sama liczba $5$ leży między $4$ a $8$, więc $\log_2 5 \approx 2{,}322$ – między $2$ a $3$.'
    focus: linijka-a
    state: { a: 2, b: 5, druga: true, dzialkaA: false, dzialka10: false }
  - title: Krótsza działka
    text: 'Jedna działka dolnej linijki (od $1$ do $2$) ma na górnej linijce długość $\log 2 \approx 0{,}301$. Linijki różnią się tylko długością działki – jak centymetry i cale.'
    focus: dzialka-a
    state: { a: 2, b: 5, druga: true, dzialkaA: true, dzialka10: false }
  - title: Ile działek się mieści?
    text: 'Odcinek od $1$ do $5$ ma długość $0{,}699$ działki górnej. Działek długości $0{,}301$ mieści się w nim $\frac{0{,}699}{0{,}301} \approx 2{,}322$. Stąd $\log_2 b = \frac{\log b}{\log 2}$.'
    state: { a: 2, b: 5, druga: true, dzialkaA: true, dzialka10: false }
  - title: Tysiąc
    text: 'Dla $b = 1000$ górny odczyt to $3$, a dolny $\frac{3}{0{,}301} \approx 9{,}97$ – prawie $10$ działek, bo $2^{10} = 1024$. Dolny odczyt jest zawsze około $3{,}32$ razy większy od górnego.'
    focus: liczba-b
    state: { a: 2, b: 1000, druga: true, dzialkaA: false, dzialka10: false }
  - title: Skąd 3,32?
    text: 'To jedna działka górnej linijki zmierzona dolną: $\log_2 10 = \frac{1}{\log 2} \approx 3{,}32$. Każdy odczyt z linijki ×10 mnożymy przez tę samą liczbę – jak centymetry przeliczane na cale.'
    focus: dzialka-10
    state: { a: 2, b: 1000, druga: true, dzialkaA: false, dzialka10: true }
  - title: Linijka ×4
    text: 'Działka ×4 jest dwa razy dłuższa niż działka ×2, więc odczyty są dwa razy mniejsze: $\log_4 16 = 2$, a $\log_2 16 = 4$. Wzór się nie zmienia: $\log_4 16 = \frac{\log 16}{\log 4}$.'
    state: { a: 4, b: 16, druga: true, dzialkaA: true, dzialka10: false }
  - title: Twoja kolej
    text: 'Kalkulator ma przycisk $\log$. Oblicz $\ln 5 = \frac{\log 5}{\log e}$, wiedząc, że $\log e \approx 0{,}434$. Potem wybierz dolną linijkę ×e i porównaj wynik z odczytem.'
    state: { a: 2, b: 5, druga: true, dzialkaA: false, dzialka10: false }
parts:
  - id: linijka-10
    name: Linijka ×10
    text: 'Każda działka mnoży przez $10$. Odległość liczby od jedynki, mierzona w tych działkach, to jej logarytm dziesiętny.'
  - id: linijka-a
    name: Linijka ×a
    text: 'Każda działka mnoży przez $a$ ($2$, $3$, $4$ albo $e$). Odległość liczby od jedynki, mierzona w tych działkach, to $\log_a b$.'
  - id: liczba-b
    name: Liczba b
    text: 'Ten sam punkt osi na obu linijkach – dwa odczyty jednej odległości.'
  - id: dzialka-a
    name: Działka ×a na górnej linijce
    text: 'Jej długość w działkach ×10 to $\log a$ – mianownik wzoru.'
  - id: dzialka-10
    name: Działka ×10 na dolnej linijce
    text: 'Jej długość w działkach ×a to $\log_a 10 = \frac{1}{\log a}$ – przelicznik odczytów.'
  - id: przelicznik
    name: Wzór
    text: '$\log_a b = \frac{\log b}{\log a}$: górny odczyt podzielony przez długość dolnej działki.'
```

Wyobraź sobie teraz drugą linijkę logarytmiczną przyłożoną do tej samej osi, na której jedna działka nie mnoży przez $10$, tylko przez $2$. Przesunięcie w prawo o jedną działkę tej drugiej linijki zwiększa wartość $\log_2 b$ o $1$. Skoro obie linijki mierzą położenie tej samej liczby $b$, to różnią się wyłącznie **długością jednej działki** – dokładnie tak, jak linijka w centymetrach różni się od linijki w calach.

Jak przeliczyć wynik pomiaru z linijki dziesiętnej ($\log_{10} b$) na wynik z linijki dwójkowej ($\log_2 b$)? Wystarczy sprawdzić, ile działek dziesiętnych mieści się w jednym kroku podstawy $2$ – jest to liczba $\log_{10} 2 \approx 0{,}301$. Jeśli położenie dodatniej liczby $b$ na skali dziesiętnej podzielisz przez szerokość jednego kroku podstawy $2$, otrzymasz liczbę kroków podstawy $2$, czyli dokładnie $\log_2 b$:

$$
\log_2 b = \frac{\log_{10} b}{\log_{10} 2}
$$

## Wzór na zamianę podstawy logarytmu – pełny dowód i pięć założeń

Intuicja z dwiema linijkami podpowiada wzór dla podstawy $10$, ale okazuje się, że jako nową podstawę $c$ wolno wybrać **dowolną** poprawną podstawę logarytmu. Zapiszmy twierdzenie dokładnie wraz ze wszystkimi pięcioma założeniami.

```callout
kind: definicja
title: Twierdzenie o zamianie podstawy logarytmu
text: |
  Dla dowolnych liczb rzeczywistych $a, b, c$ spełniających pięć założeń:

  $$
  a > 0, \qquad a \neq 1, \qquad b > 0, \qquad c > 0, \qquad c \neq 1
  $$

  zachodzi równość:

  $$
  \log_a b = \frac{\log_c b}{\log_c a}
  $$
```

Dlaczego ten wzór działa zawsze, gdy spełnionych jest pięć powyższych założeń? Przeprowadźmy dowód, nie pomijając ani jednego kroku ani jednego warunku.

```derivation
title: 'Dowód wzoru na zamianę podstawy logarytmu'
task: '\log_a b = \frac{\log_c b}{\log_c a}'
idea: 'Wprowadzamy symbol $x$ na wartość $\log_a b$, przechodzimy z definicji na zapis potęgowy $a^x = b$, a następnie logarytmujemy obie strony przy nowej podstawie $c$ i wyznaczamy niewiadomą $x$.'
steps:
  - label: 'Krok 1 – Oznaczenie wartości logarytmu'
    eq: 'x = \log_a b'
    op: 'Zapisujemy równoważne równanie potęgowe z definicji logarytmu'
    why: 'Założenia $a > 0$, $a \neq 1$ oraz $b > 0$ gwarantują, że liczba $\log_a b$ istnieje i jest wyznaczona jednoznacznie. Z definicji logarytmu zapis $x = \log_a b$ oznacza dokładnie tyle samo co $a^x = b$.'
  - label: 'Krok 2 – Postać potęgowa'
    eq: 'a^x = b'
    op: 'Logarytmujemy obie strony równania przy podstawie $c$'
    why: 'Wolno zlogarytmować obie strony, ponieważ spełnione są dwa warunki: po pierwsze nowa podstawa spełnia $c > 0$ oraz $c \neq 1$, a po drugie obie strony równania są liczbami ściśle dodatnimi ($b > 0$ z założenia oraz $a^x > 0$ dla $a > 0$). Dwie równe liczby dodatnie mają ten sam logarytm przy podstawie $c$.'
  - label: 'Krok 3 – Logarytmowanie obu stron'
    eq: '\log_c(a^x) = \log_c b'
    op: 'Wyłączamy wykładnik $x$ przed logarytm po lewej stronie'
    why: 'Korzystamy z prawa logarytmu potęgi $\log_c(a^x) = x \cdot \log_c a$. Wolno zastosować to prawo, ponieważ podstawa potęgi $a$ jest dodatnia ($a > 0$), a podstawa logarytmu $c$ spełnia $c > 0$ i $c \neq 1$.'
  - label: 'Krok 4 – Wyciągnięcie wykładnika przed logarytm'
    eq: 'x \cdot \log_c a = \log_c b'
    op: 'Dzielimy obie strony równania przez liczbę $\log_c a$'
    why: 'Dzielenie obu stron równania jest legalne wyłącznie wtedy, gdy dzielnik jest różny od zera. Sprawdzamy więc, czy $\log_c a$ mogłoby wynieść $0$: gdyby $\log_c a = 0$, to z definicji logarytmu musiałoby zachodzić $a = c^0 = 1$. Tymczasem mamy założenie $a \neq 1$. Zatem $\log_c a \neq 0$ i dzielenie przez $\log_c a$ jest w pełni dozwolone.'
  - label: 'Krok 5 – Wyznaczenie niewiadomej $x$'
    eq: 'x = \frac{\log_c b}{\log_c a}'
    op: 'Wstawiamy z powrotem $x = \log_a b$ do lewej strony równości'
    why: 'Na początku dowodu przyjęliśmy oznaczenie $x = \log_a b$, więc zastępujemy literę $x$ wyrażeniem $\log_a b$, kończąc dowód.'
final: '\log_a b = \frac{\log_c b}{\log_c a}'
result: 'Każde z pięciu założeń odegrało swoją rolę: $a > 0$, $a \neq 1$, $b > 0$ zapewniają istnienie $\log_a b$, dodatniość liczb logarytmowanych w $\log_c a$ i $\log_c b$ oraz niezerowość mianownika $\log_c a$, natomiast $c > 0$ i $c \neq 1$ gwarantują istnienie logarytmów przy nowej podstawie $c$.'
```

Sprawdź teraz od razu, jak ten wzór rozwiązuje pierwsze zadanie ze wstępu – obliczenie $\log_2 5$ na kalkulatorze. Wybieramy nową podstawę $c = 10$, ponieważ kalkulator obsługuje logarytm dziesiętny $\log$:

$$
\log_2 5 = \frac{\log 5}{\log 2} \approx \frac{0{,}699}{0{,}301} \approx 2{,}322
$$

Wynik ma natychmiastowy sens: ponieważ $2^2 = 4$ oraz $2^3 = 8$, a liczba $5$ leży między $4$ i $8$, szukany wykładnik $\log_2 5$ musi leżeć między $2$ i $3$ – bliżej dwójki niż trójki.

```callout
kind: wskazowka
title: Jak nigdy nie pomylić licznika z mianownikiem?
text: 'Spójrz na położenie liczb w zapisie $\log_a b$: liczba logarytmowana $b$ stoi **wyżej** (w linii pisma), a podstawa $a$ stoi **niżej** (w indeksie dolnym). Po zamianie podstawy na $c$ ich piętra pozostają takie same: wyższa liczba $b$ trafia na **górę** do licznika ($\log_c b$), a niższa podstawa $a$ trafia na **dół** do mianownika ($\log_c a$).'
```

## Trzy najważniejsze konsekwencje: odwrotność, łańcuch i potęga w podstawie

Z jednego głównego wzoru $\log_a b = \frac{\log_c b}{\log_c a}$ wynikają trzy niezwykle użyteczne własności. Każdą z nich wyprowadzimy osobno, pilnując każdego dodatkowego założenia.

```derivation
title: 'Wyprowadzenie trzech konsekwencji wzoru na zamianę podstawy'
intro: 'W każdym z trzech podpunktów startujemy bezpośrednio z udowodnionego przed chwilą wzoru $\log_a b = \frac{\log_c b}{\log_c a}$ i dobieramy najbardziej pomocną nową podstawę $c$.'
parts:
  - label: 'a) Odwrotność logarytmu'
    task: '\log_a b = \frac{1}{\log_b a} \quad (a, b > 0,\; a \neq 1,\; b \neq 1)'
    idea: 'Aby zamienić rolami podstawę $a$ i liczbę logarytmowaną $b$, wybieramy nową podstawę równą dokładnie $c = b$. Wymaga to dodatkowego założenia $b \neq 1$.'
    steps:
      - eq: '\log_a b'
        op: 'Stosujemy wzór na zamianę podstawy dla nowej podstawy $c = b$'
        why: 'Skoro wybieramy $c = b$, liczba $b$ staje się podstawą logarytmu. Oprócz wcześniejszych warunków $a > 0$, $a \neq 1$, $b > 0$ musimy więc dołożyć założenie $b \neq 1$.'
      - eq: '\frac{\log_b b}{\log_b a}'
        op: 'Obliczamy licznik $\log_b b = 1$ i sprawdzamy niezerowość mianownika'
        why: 'Dla każdej poprawnej podstawy $b$ zachodzi $\log_b b = 1$ (bo $b^1 = b$). Mianownik $\log_b a$ jest różny od zera, ponieważ założyliśmy $a \neq 1$.'
    final: '\log_a b = \frac{1}{\log_b a}'
  - label: 'b) Łańcuch dwóch logarytmów'
    task: '\log_a b \cdot \log_b d = \log_a d \quad (a, b > 0,\; a \neq 1,\; b \neq 1,\; d > 0)'
    idea: 'Sprowadzamy drugi czynnik $\log_b d$ do podstawy $a$ pierwszego czynnika, a następnie skracamy powtarzający się niezerowy logarytm $\log_a b$.'
    steps:
      - eq: '\log_a b \cdot \log_b d'
        op: 'Zamieniamy podstawę drugiego czynnika z $b$ na $a$'
        why: 'Podstawa $a$ spełnia $a > 0$ i $a \neq 1$, a drugi czynnik ma poprawne argumenty ($b > 0, b \neq 1, d > 0$), więc $\log_b d = \frac{\log_a d}{\log_a b}$.'
      - eq: '\log_a b \cdot \frac{\log_a d}{\log_a b}'
        op: 'Skracamy czynnik $\log_a b$ w liczniku i mianowniku'
        why: 'Wolno skrócić ułamek przez $\log_a b$, ponieważ $b \neq 1$, a więc $\log_a b \neq 0$.'
    final: '\log_a b \cdot \log_b d = \log_a d'
  - label: 'c) Potęga w podstawie logarytmu'
    task: '\log_{a^k} b = \frac{1}{k}\log_a b \quad (a > 0,\; a \neq 1,\; b > 0,\; k \neq 0)'
    idea: 'Zamieniamy podstawę z potęgi $a^k$ na prostą podstawę $a$, a w mianowniku korzystamy z własności $\log_a(a^k) = k$.'
    steps:
      - eq: '\log_{a^k} b'
        op: 'Zamieniamy podstawę z $a^k$ na $a$'
        why: 'Dla $a > 0$, $a \neq 1$ oraz $k \neq 0$ liczba $a^k$ jest dodatnia i różna od $1$ (gdyby $a^k = 1$ przy $k \neq 0$, musiałoby zachodzić $a = 1$). Wolno więc zastosować wzór na zamianę podstawy z $c = a$.'
      - eq: '\frac{\log_a b}{\log_a(a^k)}'
        op: 'Upraszczamy mianownik: $\log_a(a^k) = k \cdot \log_a a = k$'
        why: 'Wyciągamy wykładnik $k$ przed logarytm i korzystamy z równości $\log_a a = 1$. Ponieważ założyliśmy $k \neq 0$, mianownik $k$ jest różny od zera.'
      - eq: '\frac{\log_a b}{k}'
        op: 'Zapisujemy dzielenie przez $k$ jako mnożenie przez odwrotność $\frac{1}{k}$'
        why: 'Taka postać od razu pokazuje, jak współczynnik $\frac{1}{k}$ stoi przed logarytmem.'
    final: '\log_{a^k} b = \frac{1}{k}\log_a b'
result: 'Zauważ kontrast między dwoma wykładnikami: wykładnik stojący przy liczbie logarytmowanej wychodzi przed logarytm w liczniku ($\log_a(b^m) = m\log_a b$), a wykładnik stojący w podstawie wychodzi przed logarytm w mianowniku ($\log_{a^k} b = \frac{1}{k}\log_a b$). Łącząc oba prawa, otrzymujesz $\log_{a^k}(b^m) = \frac{m}{k}\log_a b$ (dla $a, b > 0$, $a \neq 1$, $k \neq 0$).'
```

```callout
kind: uwaga
title: 'Pułapka przy wzorze na odwrotność: dlaczego trzeba sprawdzić, czy b ≠ 1?'
text: 'Rozważ logarytm $\log_2 1$. Jego wartość jest w pełni określona i wynosi $0$, bo $2^0 = 1$. Jeśli jednak bez sprawdzenia założenia napiszesz $\log_2 1 = \frac{1}{\log_1 2}$, popełnisz błąd – zapis $\log_1 2$ nie ma sensu matematycznego, ponieważ podstawa logarytmu nie może być równa $1$. Zawsze pamiętaj: wzór $\log_a b = \frac{1}{\log_b a}$ wymaga **dodatkowo** $b \neq 1$.'
```

Zanim przejdziemy do rozbudowanych zadań rachunkowych i równań z różnymi podstawami, możesz jednym kliknięciem odświeżyć zamianę pierwiastków i ułamków na potęgi oraz zasady pilnowania dziedziny.

```recap
title: Potrzebujesz odświeżyć potęgi lub pilnowanie dziedziny?
prompt: W najbliższych przykładach będziemy zamieniać liczby takie jak $4$, $8$, $27$ czy $\frac{1}{3}$ na potęgi oraz sprawdzać dziedzinę równania. Rozwiń kartę, jeśli chcesz utrwalić te kroki.
tabs:
  - label: Zamiana ułamków i pierwiastków na potęgi
    text: 'Dla $a > 0$, liczb całkowitych $k, m$ oraz liczby naturalnej $n \ge 2$ liczbę $\frac{1}{a^k}$ zapisujemy jako $a^{-k}$ (na przykład $\frac{1}{3} = 3^{-1}$, $\frac{1}{8} = 2^{-3}$), a pierwiastek $\sqrt[n]{a^m}$ jako $a^{\frac{m}{n}}$ (na przykład $\sqrt{2} = 2^{\frac{1}{2}}$, $\sqrt[3]{9} = 3^{\frac{2}{3}}$). Dzięki temu podstawy i liczby logarytmowane stają się potęgami tej samej małej liczby pierwszej.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki
    linkLabel: Otwórz lekcję o potęgach i pierwiastkach
  - label: Skracanie ułamków i dziedzina równania
    text: 'Ułamek wolno skracać wyłącznie przez czynnik **różny od zera** (w logarytmach $\log_c a \neq 0$ jest pewne, gdy $a \neq 1$). W każdym równaniu z niewiadomą $x$ dziedzinę wyznaczamy **na samym początku**, z oryginalnej postaci równania, a na końcu weryfikujemy, czy otrzymany wynik należy do dziedziny.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-wymierne-i-dziedzina
    linkLabel: Otwórz lekcję o równaniach i dziedzinie
```

## Przykłady krok po kroku: iloczyny, parametr i równanie o różnych podstawach

Przyjrzyj się trzem typowym zadaniom rozszerzonym. W każdym z nich kluczem jest świadomy wybór jednej wspólnej podstawy.

```derivation
title: 'Przykład 1: Skracanie iloczynów logarytmów o różnych podstawach'
intro: 'Oblicz wartości dwóch wyrażeń, sprowadzając wszystkie czynniki do wspólnych, najprostszych podstaw.'
parts:
  - label: 'a)'
    task: '\log_2 3 \cdot \log_3 5 \cdot \log_5 16'
    idea: 'Zamieniamy drugi i trzeci czynnik na podstawę $2$ (można wybrać dowolną wspólną podstawę, ale dwójka pozwala od razu obliczyć $\log_2 16$).'
    steps:
      - eq: '\log_2 3 \cdot \log_3 5 \cdot \log_5 16'
        op: 'Stosujemy wzór na zamianę podstawy z $c = 2$ do drugiego i trzeciego czynnika'
        why: 'Podstawa $c = 2$ spełnia $2 > 0$ i $2 \neq 1$, a wszystkie podstawy ($2, 3, 5$) i liczby logarytmowane ($3, 5, 16$) są dodatnie i podstawy są różne od $1$. Otrzymujemy $\log_3 5 = \frac{\log_2 5}{\log_2 3}$ oraz $\log_5 16 = \frac{\log_2 16}{\log_2 5}$.'
      - eq: '\log_2 3 \cdot \frac{\log_2 5}{\log_2 3} \cdot \frac{\log_2 16}{\log_2 5}'
        op: 'Skracamy niezerowe czynniki $\log_2 3$ oraz $\log_2 5$'
        why: 'Ponieważ $3 \neq 1$ oraz $5 \neq 1$, obie liczby $\log_2 3$ i $\log_2 5$ są różne od zera. Wolno więc skrócić każdą z nich między licznikiem a mianownikiem.'
      - eq: '\log_2 16'
        op: 'Zapisujemy liczbę $16$ jako potęgę dwójki: $16 = 2^4$'
        why: 'Chcemy odczytać wykładnik bezpośrednio z definicji logarytmu przy podstawie $2$.'
      - eq: '\log_2(2^4)'
        op: 'Odczytujemy wartość logarytmu z definicji'
        why: 'Pytanie „do jakiej potęgi podnieść $2$, aby dostać $2^4$?” ma jednoznaczną odpowiedź $4$.'
    final: '\log_2 3 \cdot \log_3 5 \cdot \log_5 16 = 4'
  - label: 'b)'
    task: '\log_4 9 \cdot \log_{27} 8'
    idea: 'Zauważamy, że $4$ i $8$ są potęgami dwójki, a $9$ i $27$ są potęgami trójki. Zapisujemy każdą z tych czterech liczb jako potęgę $2$ lub $3$ i wyłączamy wykładniki przed logarytmy.'
    steps:
      - eq: '\log_4 9 \cdot \log_{27} 8'
        op: 'Zapisujemy $4 = 2^2$, $9 = 3^2$, $27 = 3^3$ oraz $8 = 2^3$'
        why: 'Sprowadzenie liczb do potęg liczb pierwszych $2$ i $3$ odsłoni ukryty łańcuch logarytmów o podstawach $2$ i $3$.'
      - eq: '\log_{2^2}(3^2) \cdot \log_{3^3}(2^3)'
        op: 'Wyłączamy wykładniki z liczb logarytmowanych do licznika, a z podstaw do mianownika'
        why: 'Stosujemy udowodnioną wcześniej własność $\log_{a^k}(b^m) = \frac{m}{k}\log_a b$. W pierwszym czynniku dostajemy $\frac{2}{2}\log_2 3$, a w drugim czynniku $\frac{3}{3}\log_3 2$.'
      - eq: '\frac{2}{2}\log_2 3 \cdot \frac{3}{3}\log_3 2'
        op: 'Upraszczamy ułamki liczbowe: $\frac{2}{2} = 1$ oraz $\frac{3}{3} = 1$'
        why: 'Mnożenie przez $1$ nie zmienia wartości iloczynu.'
      - eq: '\log_2 3 \cdot \log_3 2'
        op: 'Zamieniamy $\log_3 2$ na odwrotność $\frac{1}{\log_2 3}$'
        why: 'Spełnione są wszystkie założenia wzoru na odwrotność ($2 > 0$, $2 \neq 1$, $3 > 0$, $3 \neq 1$).'
      - eq: '\log_2 3 \cdot \frac{1}{\log_2 3}'
        op: 'Skracamy $\log_2 3$ w liczniku i mianowniku'
        why: 'Liczba $\log_2 3 \neq 0$, ponieważ $3 \neq 1$. Iloraz niezerowej liczby przez samą siebie jest równy $1$.'
    final: '\log_4 9 \cdot \log_{27} 8 = 1'
result: 'W podpunkcie a) iloczyn łańcuchowy skrócił się jak domino do pojedynczego logarytmu $\log_2 16 = 4$. W podpunkcie b) zapisanie liczb jako potęg dwójki i trójki doprowadziło do iloczynu dwóch wzajemnie odwrotnych logarytmów, równego $1$.'
```

Teraz zobacz drugie klasyczne zadanie rozszerzone: wyrażenie jednego logarytmu przez inny logarytm oznaczony literą. Tutaj wybór nowej podstawy $c$ podpowiada samo polecenie!

```derivation
title: 'Przykład 2: Wyrażenie logarytmu za pomocą danej zmiennej'
intro: 'Wyraź liczbę $\log_{12} 18$ za pomocą zmiennej $p = \log_2 3$.'
task: '\log_{12} 18 \quad (p = \log_2 3)'
idea: 'Ponieważ dana liczba $p = \log_2 3$ ma podstawę $2$, zamieniamy $\log_{12} 18$ właśnie na podstawę $c = 2$. Potem rozkładamy liczby $18$ i $12$ na iloczyny potęg dwójki i trójki.'
steps:
  - eq: '\log_{12} 18'
    op: 'Zamieniamy podstawę z $12$ na $c = 2$'
    why: 'Wszystkie pięć założeń zachodzi ($12 > 0$, $12 \neq 1$, $18 > 0$, $2 > 0$, $2 \neq 1$). Wybór podstawy $2$ dopasowuje wyrażenie do danej w zadaniu liczby $p = \log_2 3$.'
  - eq: '\frac{\log_2 18}{\log_2 12}'
    op: 'Rozkładamy liczby $18$ oraz $12$ na czynniki pierwsze'
    why: 'Mamy $18 = 2 \cdot 9 = 2 \cdot 3^2$ oraz $12 = 4 \cdot 3 = 2^2 \cdot 3$. Pojawiają się wyłącznie potęgi liczb $2$ i $3$, których logarytmy przy podstawie $2$ potrafimy zapisać.'
  - eq: '\frac{\log_2(2 \cdot 3^2)}{\log_2(2^2 \cdot 3)}'
    op: 'Rozbijamy logarytm iloczynu na sumę logarytmów w liczniku i w mianowniku'
    why: 'Wszystkie czynniki ($2$, $3^2$, $2^2$, $3$) są dodatnie, więc wolno zastosować prawo $\log_2(x \cdot y) = \log_2 x + \log_2 y$.'
  - eq: '\frac{\log_2 2 + \log_2(3^2)}{\log_2(2^2) + \log_2 3}'
    op: 'Wyłączamy wykładniki przed logarytmy i obliczamy $\log_2 2 = 1$ oraz $\log_2(2^2) = 2$'
    why: 'W liczniku stosujemy $\log_2(3^2) = 2\log_2 3$ oraz $\log_2 2 = 1$. W mianowniku $\log_2(2^2) = 2\log_2 2 = 2$.'
  - eq: '\frac{1 + 2\log_2 3}{2 + \log_2 3}'
    op: 'Podstawiamy $p$ w miejsce $\log_2 3$'
    why: 'W zadaniu przyjęto $p = \log_2 3$. Mianownik $2 + p = \log_2 12$ jest dodatni (ponieważ $12 > 1$), więc ułamek jest dobrze określony.'
final: '\log_{12} 18 = \frac{1 + 2p}{2 + p}'
result: 'Gdy wyrażasz logarytm za pomocą danej zmiennej $p = \log_c d$, zamień szukany logarytm na podstawę $c$ i rozłóż jego podstawę oraz liczbę logarytmowaną na czynniki pierwsze.'
```

W trzecim przykładzie wracamy do równania ze wstępu: $\log_2 x + \log_4 x = 6$. Zwróć szczególną uwagę na pierwszy krok (wyznaczenie dziedziny przed jakimkolwiek przekształceniem) oraz na końcową weryfikację rozwiązania.

```derivation
title: 'Przykład 3: Równanie logarytmiczne o różnych podstawach'
task: '\log_2 x + \log_4 x = 6'
idea: 'Najpierw ustalamy dziedzinę równania z oryginalnego zapisu ($x > 0$). Następnie zamieniamy składnik $\log_4 x$ na podstawę $2$, łączymy wyrazy podobne i rozwiązujemy równanie z definicji logarytmu.'
steps:
  - label: 'Krok 1 – Dziedzina i punkt wyjścia'
    text: 'Niewiadoma $x$ stoi pod oboma logarytmami, więc musi spełniać warunek $x > 0$. Podstawy $2$ i $4$ są stałe, dodatnie i różne od $1$.'
    eq: '\log_2 x + \log_4 x = 6 \quad \bigl(D = (0;\; +\infty)\bigr)'
    op: 'Zamieniamy składnik $\log_4 x$ na podstawę $c = 2$'
    why: 'Dla $x \in D$ liczba logarytmowana $x$ jest ściśle dodatnia, a podstawy $4$ i $2$ są dodatnie i różne od $1$, więc wolno zastosować wzór na zamianę podstawy: $\log_4 x = \frac{\log_2 x}{\log_2 4}$.'
  - label: 'Krok 2 – Zamiana podstawy'
    eq: '\log_2 x + \frac{\log_2 x}{\log_2 4} = 6'
    op: 'Obliczamy wartość mianownika $\log_2 4 = 2$'
    why: 'Ponieważ $2^2 = 4$, zachodzi $\log_2 4 = 2$. Mianownik jest liczbą niezerową.'
  - eq: '\log_2 x + \frac{1}{2}\log_2 x = 6'
    op: 'Wyłączamy wspólny czynnik $\log_2 x$ przed nawias'
    why: 'Pierwszy składnik ma współczynnik $1$, a drugi współczynnik $\frac{1}{2}$, więc $\left(1 + \frac{1}{2}\right)\log_2 x = \frac{3}{2}\log_2 x$.'
  - eq: '\frac{3}{2}\log_2 x = 6'
    op: 'Mnożymy obie strony równania przez $\frac{2}{3}$'
    why: 'Liczba $\frac{2}{3}$ jest odwrotnością współczynnika $\frac{3}{2}$ i jest różna od zera, więc mnożenie obu stron przez $\frac{2}{3}$ daje równanie równoważne i zostawia samo $\log_2 x$ po lewej stronie: $6 \cdot \frac{2}{3} = 4$.'
  - eq: '\log_2 x = 4'
    op: 'Korzystamy z definicji logarytmu'
    why: 'Równość $\log_2 x = 4$ oznacza z definicji, że $x = 2^4$.'
  - eq: 'x = 2^4 = 16'
    op: 'Sprawdzamy przynależność rozwiązania do dziedziny $D = (0;\; +\infty)$'
    why: 'Liczba $16$ spełnia warunek $16 > 0$, więc należy do dziedziny. Sprawdzenie w wyjściowym równaniu: $\log_2 16 + \log_4 16 = 4 + 2 = 6$, co potwierdza poprawność wyniku.'
final: 'x = 16'
result: 'Jedynym rozwiązaniem równania $\log_2 x + \log_4 x = 6$ jest liczba $x = 16$.'
```

## Zadania do samodzielnej próby

Rozwiąż poniższe trzy zadania na kartce, zapisując każdy krok i każde założenie, a dopiero potem rozwiń rozwiązanie, aby porównać swój tok rozumowania.

```reveal
title: 'Zadanie 1: Iloczyn i suma logarytmów o różnych podstawach'
prompt: 'Oblicz dokładną wartość wyrażenia $\log_3 5 \cdot \log_{25} 27 + \log_8 4$.'
hint: 'W pierwszym składniku zamień $\log_{25} 27$ na podstawę $3$, pamiętając, że $25 = 5^2$ oraz $27 = 3^3$. W drugim składniku zamień $\log_8 4$ na podstawę $2$.'
idea: 'Każdy ze składników sumy upraszczamy osobno przez zamianę podstawy na małą liczbę pierwszą ($3$ w pierwszym składniku, $2$ w drugim składniku), a na końcu dodajemy otrzymane ułamki zwykłe.'
steps:
  - eq: '\log_3 5 \cdot \log_{25} 27 + \log_8 4'
    op: 'Zamieniamy $\log_{25} 27$ na podstawę $3$ oraz $\log_8 4$ na podstawę $2$'
    why: 'Podstawy $3$ i $2$ są dodatnie i różne od $1$. W pierwszym składniku podstawa $3$ pozwoli skrócić $\log_3 5$, a w drugim podstawa $2$ pozwoli obliczyć oba logarytmy w pamięci.'
  - eq: '\log_3 5 \cdot \frac{\log_3 27}{\log_3 25} + \frac{\log_2 4}{\log_2 8}'
    op: 'Zapisujemy liczby jako potęgi: $27 = 3^3$, $25 = 5^2$, $4 = 2^2$ oraz $8 = 2^3$'
    why: 'Postać potęgowa pozwala od razu wyłączyć wykładniki przed logarytmy.'
  - eq: '\log_3 5 \cdot \frac{\log_3(3^3)}{\log_3(5^2)} + \frac{\log_2(2^2)}{\log_2(2^3)}'
    op: 'Wyłączamy wykładniki przed logarytmy i obliczamy $\log_3 3 = 1$, $\log_2 2 = 1$'
    why: 'Otrzymujemy $\log_3(3^3) = 3$, $\log_3(5^2) = 2\log_3 5$, $\log_2(2^2) = 2$ oraz $\log_2(2^3) = 3$.'
  - eq: '\log_3 5 \cdot \frac{3}{2\log_3 5} + \frac{2}{3}'
    op: 'Skracamy niezerowy czynnik $\log_3 5$ w pierwszym składniku'
    why: 'Ponieważ $5 \neq 1$, liczba $\log_3 5$ jest różna od zera, więc wolno skrócić przez nią ułamek.'
  - eq: '\frac{3}{2} + \frac{2}{3}'
    op: 'Sprowadzamy ułamki do wspólnego mianownika $6$'
    why: 'Rozszerzamy pierwszy ułamek przez $3$ ($\frac{3}{2} = \frac{9}{6}$), a drugi przez $2$ ($\frac{2}{3} = \frac{4}{6}$).'
  - eq: '\frac{9}{6} + \frac{4}{6}'
    op: 'Dodajemy liczniki przy wspólnym mianowniku $6$'
    why: 'Suma liczników wynosi $9 + 4 = 13$.'
final: '\log_3 5 \cdot \log_{25} 27 + \log_8 4 = \frac{13}{6}'
result: 'Dokładna wartość wyrażenia wynosi $\frac{13}{6}$ (czyli $2\frac{1}{6}$).'
```

```reveal
title: 'Zadanie 2: Wyrażenie logarytmu przez parametr'
prompt: 'Wiedząc, że $\log_3 2 = a$, wyraź liczbę $\log_{18} 24$ za pomocą zmiennej $a$.'
hint: 'Zamień podstawę logarytmu $\log_{18} 24$ na podstawę $3$, a następnie rozłóż liczby $24$ i $18$ na iloczyny potęg dwójki i trójki.'
idea: 'Wybieramy nową podstawę $c = 3$, ponieważ w warunku $\log_3 2 = a$ podstawą jest trójka. Następnie rozkładamy $24 = 2^3 \cdot 3$ i $18 = 2 \cdot 3^2$, rozbijamy logarytmy iloczynów na sumy i podstawiamy $a$.'
steps:
  - eq: '\log_{18} 24'
    op: 'Zamieniamy podstawę z $18$ na $c = 3$'
    why: 'Wszystkie założenia wzoru są spełnione ($18 > 0$, $18 \neq 1$, $24 > 0$, $3 > 0$, $3 \neq 1$).'
  - eq: '\frac{\log_3 24}{\log_3 18}'
    op: 'Rozkładamy $24 = 8 \cdot 3 = 2^3 \cdot 3$ oraz $18 = 2 \cdot 9 = 2 \cdot 3^2$'
    why: 'Dzięki rozkładowi na czynniki pierwsze w liczniku i mianowniku zostają tylko liczby $2$ i $3$.'
  - eq: '\frac{\log_3(2^3 \cdot 3)}{\log_3(2 \cdot 3^2)}'
    op: 'Zamieniamy logarytm iloczynu na sumę logarytmów w liczniku i mianowniku'
    why: 'Wszystkie czynniki ($2^3$, $3$, $2$, $3^2$) są dodatnie, więc stosujemy prawo $\log_3(x \cdot y) = \log_3 x + \log_3 y$.'
  - eq: '\frac{\log_3(2^3) + \log_3 3}{\log_3 2 + \log_3(3^2)}'
    op: 'Wyłączamy wykładniki przed logarytmy i obliczamy $\log_3 3 = 1$, $\log_3(3^2) = 2$'
    why: 'Korzystamy z prawa $\log_3(2^3) = 3\log_3 2$ oraz z definicji logarytmu dla potęg trójki.'
  - eq: '\frac{3\log_3 2 + 1}{\log_3 2 + 2}'
    op: 'Wstawiamy $a$ w miejsce $\log_3 2$'
    why: 'Mianownik $a + 2 = \log_3 18 > 0$, więc ułamek jest poprawnie określony.'
final: '\log_{18} 24 = \frac{3a + 1}{a + 2}'
result: 'Liczba $\log_{18} 24$ wyrażona za pomocą $a = \log_3 2$ jest równa $\frac{3a + 1}{a + 2}$.'
```

```reveal
title: 'Zadanie 3: Równanie z podstawą ułamkową'
prompt: 'Rozwiąż równanie $\log_3 x + \log_9 x - \log_{\frac{1}{3}} x = 5$. Pamiętaj o wyznaczeniu dziedziny oraz uważaj na znak przed ostatnim składnikiem.'
hint: 'Najpierw zapisz dziedzinę $x > 0$. Potem zamień $\log_9 x$ oraz $\log_{\frac{1}{3}} x$ na logarytmy o podstawie $3$. Zwróć uwagę, że $\log_3 \frac{1}{3} = -1$, więc przed trzecim składnikiem spotkają się dwa minusy.'
idea: 'Wyznaczamy dziedzinę $x > 0$, zamieniamy wszystkie trzy logarytmy na wspólną podstawę $3$, łączymy wyrazy podobne i korzystamy z definicji logarytmu.'
steps:
  - label: 'Krok 1 – Dziedzina i punkt wyjścia'
    text: 'Pod każdym z trzech logarytmów stoi niewiadoma $x$, dlatego musi spełniać warunek $x > 0$. Podstawy $3$, $9$ i $\frac{1}{3}$ są stałe, dodatnie i różne od $1$.'
    eq: '\log_3 x + \log_9 x - \log_{\frac{1}{3}} x = 5 \quad \bigl(D = (0;\; +\infty)\bigr)'
    op: 'Zamieniamy $\log_9 x$ i $\log_{\frac{1}{3}} x$ na podstawę $c = 3$'
    why: 'Dla $x \in D$ liczba logarytmowana $x$ jest dodatnia, a podstawy $9$, $\frac{1}{3}$ oraz $3$ są dodatnie i różne od $1$, więc stosujemy wzór na zamianę podstawy.'
  - label: 'Krok 2 – Sprowadzenie do wspólnej podstawy $3$'
    eq: '\log_3 x + \frac{\log_3 x}{\log_3 9} - \frac{\log_3 x}{\log_3 \frac{1}{3}} = 5'
    op: 'Obliczamy mianowniki: $\log_3 9 = 2$ oraz $\log_3 \frac{1}{3} = -1$'
    why: 'Zachodzi $3^2 = 9$ (stąd $\log_3 9 = 2$) oraz $3^{-1} = \frac{1}{3}$ (stąd $\log_3 \frac{1}{3} = -1$). Oba mianowniki są niezerowe.'
  - eq: '\log_3 x + \frac{\log_3 x}{2} - \frac{\log_3 x}{-1} = 5'
    op: 'Upraszczamy trzeci składnik: dzielenie przez $-1$ zmienia znak, a dwa minusy dają plus'
    why: 'Wyrażenie $\frac{\log_3 x}{-1}$ wynosi $-\log_3 x$, zatem odejmowanie tego wyrażenia daje $- (-\log_3 x) = +\log_3 x$.'
  - eq: '\log_3 x + \frac{1}{2}\log_3 x + \log_3 x = 5'
    op: 'Dodajemy współczynniki przy wspólnym czynniku $\log_3 x$: $1 + \frac{1}{2} + 1 = \frac{5}{2}$'
    why: 'Wszystkie trzy składniki po lewej stronie są wyrazami podobnymi zawierającymi $\log_3 x$.'
  - eq: '\frac{5}{2}\log_3 x = 5'
    op: 'Mnożymy obie strony równania przez $\frac{2}{5}$'
    why: 'Liczba $\frac{2}{5}$ jest niezerową odwrotnością $\frac{5}{2}$, więc daje równanie równoważne: $5 \cdot \frac{2}{5} = 2$.'
  - eq: '\log_3 x = 2'
    op: 'Wyznaczamy $x$ z definicji logarytmu'
    why: 'Równość $\log_3 x = 2$ oznacza z definicji, że $x = 3^2 = 9$.'
  - eq: 'x = 3^2 = 9'
    op: 'Sprawdzamy przynależność rozwiązania do dziedziny $D = (0;\; +\infty)$'
    why: 'Liczba $9$ spełnia warunek $9 > 0$, więc należy do dziedziny. Sprawdzenie w wyjściowym równaniu: $\log_3 9 + \log_9 9 - \log_{\frac{1}{3}} 9 = 2 + 1 - (-2) = 5$.'
final: 'x = 9'
result: 'Jedynym rozwiązaniem równania jest $x = 9$.'
```

## Sprawdź się

```quiz
title: Sprawdź, czy pewnie stosujesz zamianę podstawy logarytmu
questions:
  - question: 'Który z poniższych ułamków jest równy liczbie $\log_5 7$?'
    options:
      - text: '$\frac{\log 5}{\log 7}$'
        feedback: 'Odwrotna kolejność! Liczba logarytmowana $7$ (stojąca wyżej) trafia do licznika, a podstawa $5$ (stojąca niżej) do mianownika.'
      - text: '$\frac{\log 7}{\log 5}$'
        correct: true
      - text: '$\log 7 - \log 5$'
        feedback: 'Różnica $\log 7 - \log 5$ jest równa $\log \frac{7}{5}$, a nie $\log_5 7$.'
      - text: '$\frac{\log_7 10}{\log_5 10}$'
        feedback: 'Korzystając z odwrotności: $\frac{\log_7 10}{\log_5 10} = \frac{1/\log 7}{1/\log 5} = \frac{\log 5}{\log 7} = \log_7 5$, czyli odwrotność szukanej liczby.'
    explanation: 'Zgodnie ze wzorem $\log_a b = \frac{\log_c b}{\log_c a}$ dla $c = 10$ mamy $\log_5 7 = \frac{\log 7}{\log 5}$.'
  - question: 'Ile wynosi wartość iloczynu $\log_2 5 \cdot \log_5 7 \cdot \log_7 8$?'
    options:
      - text: '$2$'
        feedback: 'Po skróceniu łańcucha zostaje $\log_2 8$, a $2^2 = 4$, nie $8$.'
      - text: '$8$'
        feedback: 'Zostaje $\log_2 8$, czyli szukany wykładnik dwójki, a nie sama liczba $8$.'
      - text: '$3$'
        correct: true
      - text: '$4$'
        feedback: '$2^4 = 16$, tymczasem po skróceniu w liczniku zostaje $\log_2 8$, a $2^3 = 8$.'
    explanation: 'Zamieniając wszystkie czynniki na podstawę $2$, dostajemy $\log_2 5 \cdot \frac{\log_2 7}{\log_2 5} \cdot \frac{\log_2 8}{\log_2 7} = \log_2 8 = 3$.'
  - question: 'Dlaczego w dowodzie wzoru $\log_a b = \frac{\log_c b}{\log_c a}$ wolno podzielić obie strony równania $x \cdot \log_c a = \log_c b$ przez $\log_c a$?'
    options:
      - text: 'Ponieważ założenie $a \neq 1$ gwarantuje, że $\log_c a \neq 0$.'
        correct: true
      - text: 'Ponieważ dla każdej liczby dodatniej $a > 0$ zachodzi $\log_c a > 0$.'
        feedback: 'Nieprawda – na przykład dla $a = \frac{1}{2}$ oraz $c = 2$ liczba $\log_2 \frac{1}{2} = -1$ jest ujemna, a dla $a = 1$ wynosi dokładnie $0$.'
      - text: 'Ponieważ założenie $b > 0$ gwarantuje, że $\log_c a \neq 0$.'
        feedback: 'Warunek $b > 0$ dotyczy wyłącznie liczby logarytmowanej $b$ i nie wpływa na wartość $\log_c a$.'
      - text: 'Ponieważ każdy logarytm o dodatniej podstawie jest liczbą różną od zera.'
        feedback: 'Nieprawda: dla każdej poprawnej podstawy $c$ zachodzi $\log_c 1 = 0$.'
    explanation: 'Równość $\log_c a = 0$ zachodzi wyłącznie dla $a = c^0 = 1$. Skoro podstawa wyjściowego logarytmu spełnia warunek $a \neq 1$, mianownik $\log_c a$ na pewno nie jest zerem.'
  - question: 'Ile wynosi liczba $\log_{27} 9$?'
    options:
      - text: '$\frac{3}{2}$'
        feedback: 'Wykładnik z liczby logarytmowanej ($9 = 3^2$) idzie do licznika, a wykładnik z podstawy ($27 = 3^3$) do mianownika – tutaj zostały zamienione miejscami.'
      - text: '$\frac{1}{3}$'
        feedback: '$27^{\frac{1}{3}} = \sqrt[3]{27} = 3$, a szukamy wykładnika dającego $9 = 3^2$.'
      - text: '$-\frac{2}{3}$'
        feedback: 'Zarówno $27$, jak i $9$ są większe od $1$, więc szukany wykładnik jest dodatni.'
      - text: '$\frac{2}{3}$'
        correct: true
    explanation: 'Zapisujemy $27 = 3^3$ i $9 = 3^2$, więc $\log_{27} 9 = \frac{\log_3(3^2)}{\log_3(3^3)} = \frac{2}{3}$. Sprawdzenie: $27^{\frac{2}{3}} = (\sqrt[3]{27})^2 = 3^2 = 9$.'
  - question: 'Jaką wartość ma wyrażenie $\log_{\frac{1}{2}} x$, jeśli zamienisz jego podstawę na $2$ (dla $x > 0$)?'
    options:
      - text: '$\frac{1}{2}\log_2 x$'
        feedback: 'Wykładnik w podstawie wynosi $-1$ (bo $\frac{1}{2} = 2^{-1}$), a nie $2$.'
      - text: '$-\log_2 x$'
        correct: true
      - text: '$\frac{1}{\log_2 x}$'
        feedback: 'Odwrotność $\frac{1}{\log_2 x}$ jest równa $\log_x 2$ (dla $x \neq 1$), a nie $\log_{\frac{1}{2}} x$.'
      - text: '$\log_2 x - 1$'
        feedback: 'Zamiana podstawy daje iloraz $\frac{\log_2 x}{\log_2 \frac{1}{2}}$, a nie odejmowanie liczby $1$.'
    explanation: 'Korzystamy ze wzoru na zamianę podstawy dla $c = 2$: $\log_{\frac{1}{2}} x = \frac{\log_2 x}{\log_2 \frac{1}{2}} = \frac{\log_2 x}{-1} = -\log_2 x$.'
```

## Podsumowanie

```callout
kind: zapamietaj
title: Podsumowanie – najważniejsze zasady zamiany podstawy logarytmu
text: |
  - **Wzór główny:** dla $a > 0$, $a \neq 1$, $b > 0$, $c > 0$, $c \neq 1$ zachodzi $\log_a b = \frac{\log_c b}{\log_c a}$ (liczba logarytmowana zostaje w liczniku, stara podstawa trafia do mianownika).
  - **Odwrotność logarytmu:** dla $a, b > 0$ oraz $a \neq 1$, **$b \neq 1$** zachodzi $\log_a b = \frac{1}{\log_b a}$.
  - **Łańcuch i potęga w podstawie:** $\log_a b \cdot \log_b d = \log_a d$ (gdy $a, b, d > 0$ oraz $a, b \neq 1$) oraz $\log_{a^k}(b^m) = \frac{m}{k}\log_a b$ (dla $a, b > 0$, $a \neq 1$, $k \neq 0$).
  - **Równania o różnych podstawach:** zawsze zacznij od wyznaczenia dziedziny z wyjściowego równania, potem sprowadź wszystkie logarytmy do jednej wspólnej podstawy, a wynik końcowy sprawdź z dziedziną.
```
