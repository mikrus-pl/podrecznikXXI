---
title: "Powtórka: wyrażenia i równania"
kind: powtorka
requirements: ["kl4-6.3.1", "kl4-6.3.2", "kl4-6.3.3", "kl4-6.3.4", "kl4-6.3.5"]
minutes: 45
status: szkic
goals:
  - 'uporządkujesz wszystkie umiejętności z rozdziału „Wyrażenia algebraiczne i równania”,'
  - 'utrwalisz obliczanie wartości wyrażeń z liczbami ujemnymi i ułamkami oraz rozwiązywanie równań metodą równowagi,'
  - 'wyłapiesz najczęstsze pułapki przed sprawdzianem.'
keywords: [powtórka, wyrażenia algebraiczne, wartość wyrażenia, wzory, równania, zadania tekstowe]
---

## Mapa rozdziału – cztery filary algebry

Za Tobą pierwsze spotkanie z językiem algebry. Zanim podejdziesz do sprawdzianu, zobacz, jak wszystkie cztery tematy tego rozdziału tworzą jedną logiczną całość!

```steps
title: 'Cztery kroki przez rozdział o wyrażeniach i równaniach'
steps:
  - icon: '📦'
    title: '1. Litery zamiast liczb'
    text: 'Litera (zmienna) to pudełko na liczbę. Zapisy typu $3x + 5$, $n - 4$ czy $\frac{a}{2}$ opisują całe rodziny sytuacji z życia. Pamiętaj: $3x = 3 \cdot x$, a $1x = x$.'
  - icon: '🧮'
    title: '2. Wartości wyrażeń i wzory'
    text: 'Gdy w miejsce liter wstawimy konkretne liczby i policzymy wynik, dostajemy wartość liczbową wyrażenia. Liczby ujemne zawsze bierzemy w nawias, a po obliczeniu ze wzoru sprawdzamy sens wyniku!'
  - icon: '⚖️'
    title: '3. Równanie jak waga'
    text: 'Cokolwiek zrobisz po lewej stronie równania, zrób dokładnie to samo po prawej. Zdejmuj działania w odwrotnej kolejności i zawsze rób sprawdzenie ($L$ i $P$)!'
  - icon: '📝'
    title: '4. Zadania tekstowe'
    text: 'Dziel problem na etapy: podpisz niewiadomą $x$, ułóż równanie z warunku w treści, rozwiąż je, sprawdź sens odpowiedzi i dopisz jednostkę.'
done: 'Mapa gotowa – czas na fiszki i trening!'
```

Zanim zajrzysz do ściągi błędów, sprawdź się na maszynie z pudełkiem.

```scene
model: matematyka/wyrazenie-z-literami
title: Przypomnij i sprawdź – cztery pułapki
caption: 'W kroku z pytaniem policz najpierw w pamięci, dopiero potem przejdź dalej. W trybie „Odkrywaj” suwak zmienia liczbę w pudełku.'
height: 460
params: { tryb: maszyna, dzialania: '*3 +5' }
controls:
  - { id: x, label: Liczba w pudełku, type: slider, min: -6, max: 10, step: 1, value: 4 }
steps:
  - title: 'Przypomnij: 3x dla x = 5'
    text: 'Ile wynosi $3x$, gdy $x = 5$? Policz w pamięci, zanim przejdziesz dalej.'
    focus: wynik
    state: { dzialania: '*3', litera: true }
  - title: 'Sprawdź: kropka wraca'
    text: '$3x = 3 \cdot 5 = 15$. Sklejone cyfry dałyby błędne $35$.'
    focus: zapis
    state: { dzialania: '*3', x: 5, litera: false, pulapka: sklej }
  - title: 'Przypomnij: 10 − a dla a = −4'
    text: 'Ile wynosi $10 - a$, gdy $a = -4$? Uważaj na znaki.'
    focus: wynik
    state: { dzialania: 'a|10-', litera: true }
  - title: 'Sprawdź: nawias przy liczbie ujemnej'
    text: '$10 - (-4) = 10 + 4 = 14$. Bez nawiasu łatwo zgubić minus i napisać błędne $10 - 4 = 6$.'
    focus: zapis
    state: { dzialania: 'a|10-', x: -4, litera: false, pulapka: nawias }
  - title: 'Przypomnij: 2x + 6 = 14'
    text: 'Ktoś zaczął od dzielenia przez $2$ i zapisał $x + 6 = 7$. Sprawdzenie nie wychodzi. Gdzie jest błąd?'
    focus: zapis
    state: { tryb: rownanie, dzialania: '*2 +6 =14', blad: true, etap: 3 }
  - title: 'Sprawdź: najpierw ostatnie działanie'
    text: 'Ostatnie było $+6$, więc najpierw $\mid -6$: $2x = 8$, potem $\mid :2$: $x = 4$. Sprawdzenie: $2 \cdot 4 + 6 = 14$.'
    focus: sprawdzenie
    state: { tryb: rownanie, dzialania: '*2 +6 =14', etap: 3 }
  - title: 'Przypomnij: o 5 mniej niż n'
    text: 'Który zapis jest dobry: $5 - n$ czy $n - 5$? Na scenie sprawdzamy $5 - n$ dla $n = 10$. Czy liczba o $5$ mniejsza od $10$ to $-5$?'
    state: { dzialania: 'n|5-', x: 10, litera: false }
  - title: 'Sprawdź: n − 5'
    text: 'Nie – o $5$ mniej niż $10$ to $5$. Dobry zapis to $n - 5$: od liczby $n$ odejmujemy $5$.'
    focus: zapis
    state: { dzialania: 'n|-5', x: 10, litera: false }
parts:
  - id: pudelko
    name: Pudełko z literą
    text: 'Miejsce na liczbę. Zamknięte pudełko podpisujemy literą – to **zmienna**. Otwarte pokazuje liczbę, którą do niego włożono.'
  - id: dzialania
    name: Łańcuch działań
    text: 'Działania wykonywane po kolei na liczbie z pudełka. W okienkach – wynik po każdym działaniu albo kawałek wyrażenia.'
  - id: wynik
    name: Wynik
    text: 'To, co wychodzi z całego łańcucha: z literą w pudełku – **wyrażenie algebraiczne**, z liczbą – jego **wartość**.'
  - id: zapis
    name: Zapis
    text: 'Wyrażenie, podstawienie liczby (z kropką mnożenia i nawiasem przy liczbie ujemnej) i kolejne rachunki.'
```

## Najczęstsze pułapki na sprawdzianie

Sprawdź tę ściągę błędów – dzięki niej na sprawdzianie nic Cię nie zaskoczy:

| Pułapka | Błędny zapis | Poprawny zapis | Dlaczego? |
| :--- | :--- | :--- | :--- |
| Sklejenie cyfr zamiast mnożenia | $3x$ dla $x = 5$ to $35$ | $3 \cdot 5 = 15$ | Między liczbą a literą kryje się znak mnożenia! |
| Brak nawiasu przy ujemnej | $10 - a$ dla $a = -4$ to $6$ | $10 - (-4) = 14$ | Odjęcie liczby ujemnej to dodanie przeciwnej. |
| Zamiana kolejności w odejmowaniu | „o $5$ mniej niż $n$” to $5 - n$ | $n - 5$ | Od liczby $n$ odejmujemy $5$. |
| Podzielenie tylko części strony | $2x + 6 = 14 \Rightarrow x + 6 = 7$ | $2x = 8 \Rightarrow x = 4$ | Najpierw odejmij $6$ od obu stron, dopiero potem dziel przez $2$. |
| Zatrzymanie się na samym $x$ | Pytanie o $2x$, a odpowiedź to $x$ | Doliczyć $2x$ i sprawdzić treść | Zawsze przeczytaj jeszcze raz pytanie z zadania! |

## Fiszki przed sprawdzianem

```flashcards
title: 'Najważniejsze zasady i wzory rozdziału'
cards:
  - { front: 'Co oznacza zapis $5x$ oraz $2(a + 3)$?', back: 'Ukryty znak mnożenia: $5 \cdot x$ oraz $2 \cdot (a + 3)$.' }
  - { front: 'Jak zapisać: „liczba o $8$ mniejsza od $k$” i „liczba $4$ razy mniejsza od $k$”?', back: 'O $8$ mniejsza: $k - 8$. Cztery razy mniejsza: $\frac{k}{4}$ (lub $k : 4$).' }
  - { front: 'Ile wynosi $6 - 2x$ dla $x = -3$?', back: 'Najpierw mnożenie: $2 \cdot (-3) = -6$, potem $6 - (-6) = 6 + 6 = 12$.' }
  - { front: 'Jaki jest pierwszy krok w równaniu $\frac{x}{5} - 2 = 4$?', back: 'Dodanie $2$ do obu stron: $\frac{x}{5} = 6$, a dopiero potem pomnożenie przez $5$ ($x = 30$).' }
  - { front: 'Jak najwygodniej zacząć równanie $4(x + 3) = 36$?', back: 'Podzielić obie strony przez $4$: $x + 3 = 9$, skąd $x = 6$.' }
  - { front: 'Jak upewnić się w $100\%$, że rozwiązanie równania jest poprawne?', back: 'Podstawić otrzymaną liczbę do początkowego równania i sprawdzić, czy $L = P$.' }
  - { front: 'Ile razem dają wyrażenia $x$ oraz $3x$?', back: 'Jedno pudełko plus trzy takie same pudełka to $4x$.' }
  - { front: 'Co oznacza ułamek w wyniku zadania o liczbie osób?', back: 'Zwykle błąd w ułożeniu lub rozwiązaniu równania – liczba osób musi być całkowita i dodatnia!' }
```

## Szybkie skojarzenia

```match
title: 'Połącz zadanie z właściwym wynikiem lub zapisem'
pairs:
  - { left: 'wartość $4a - 7$ dla $a = -2$', right: '$-15$' }
  - { left: 'wartość $\frac{3}{4}m + 2$ dla $m = 12$', right: '$11$' }
  - { left: 'rozwiązanie równania $3x - 5 = 16$', right: '$x = 7$' }
  - { left: 'rozwiązanie równania $\frac{x}{3} + 4 = 9$', right: '$x = 15$' }
  - { left: 'rozwiązanie równania $5(x - 2) = 30$', right: '$x = 8$' }
  - { left: 'połowa liczby $n$ powiększona o $3$', right: '$\frac{n}{2} + 3$' }
```

## Zestaw zadań powtórkowych

Rozwiąż zadania samodzielnie na kartce, a potem odsłoń rozwiązania i porównaj zapis.

```reveal
title: 'Zadanie 1 – wyrażenia z codzienności'
prompt: 'Zapisz w postaci wyrażeń algebraicznych: a) koszt zakupu $n$ długopisów po $3{,}50\ \text{zł}$ i gumki za $2\ \text{zł}$; b) obwód trójkąta równoramiennego o podstawie $a$ i ramieniu $b$; c) liczbę o $5$ mniejszą od połowy liczby $k$.'
hint: 'Pamiętaj, że trójkąt równoramienny ma dwa jednakowe ramiona długości $b$.'
answer: |-
  - a) **$3{,}5n + 2$** (zł).
  - b) **$a + 2b$**.
  - c) **$\frac{k}{2} - 5$**.
```

```reveal
title: 'Zadanie 2 – wartości wyrażeń z liczbą ujemną i ułamkiem'
prompt: 'Oblicz wartości wyrażeń: a) $3x + 2y$ dla $x = -4$, $y = 5$; b) $\frac{4a - 2}{5}$ dla $a = 3$; c) $10 - 4t$ dla $t = -1{,}5$.'
hint: 'Liczby ujemne wpisuj w nawiasy. W podpunkcie b najpierw policz cały licznik.'
idea: 'W miejsce liter wstawiamy liczby – ujemne w nawiasach – i liczymy w zwykłej kolejności: najpierw mnożenie i dzielenie, potem dodawanie i odejmowanie.'
parts:
  - label: 'a) $3x + 2y$ dla $x = -4$, $y = 5$'
    steps:
      - eq: '3 \cdot (-4) + 2 \cdot 5'
        op: 'Wykonujemy oba mnożenia'
        why: 'Mnożenie przed dodawaniem. Różne znaki dają iloczyn ujemny: $3 \cdot (-4) = -12$, a $2 \cdot 5 = 10$.'
      - eq: '-12 + 10'
        op: 'Dodajemy'
        why: 'Od $-12$ przesuwamy się na osi o $10$ w prawo – do zera nie dochodzimy, zostajemy na $-2$.'
      - eq: '-2'
    final: '3 \cdot (-4) + 2 \cdot 5 = -2'
  - label: 'b) $\frac{4a - 2}{5}$ dla $a = 3$'
    steps:
      - eq: '\frac{4 \cdot 3 - 2}{5}'
        op: 'Liczymy licznik: najpierw $4 \cdot 3 = 12$'
        why: 'Długa kreska ułamkowa działa jak nawias – najpierw obliczamy cały licznik, a w nim mnożenie przed odejmowaniem.'
      - eq: '\frac{12 - 2}{5}'
        op: 'Odejmujemy w liczniku'
      - eq: '\frac{10}{5}'
        op: 'Dzielimy licznik przez mianownik'
        why: 'Kreska ułamkowa oznacza dzielenie: $10 : 5$.'
      - eq: '2'
    final: '\frac{4 \cdot 3 - 2}{5} = 2'
  - label: 'c) $10 - 4t$ dla $t = -1{,}5$'
    steps:
      - eq: '10 - 4 \cdot (-1{,}5)'
        op: 'Mnożymy: $4 \cdot (-1{,}5) = -6$'
        why: 'Mnożenie przed odejmowaniem. Różne znaki dają iloczyn ujemny.'
      - eq: '10 - (-6)'
        op: 'Zamieniamy odejmowanie liczby ujemnej na dodawanie'
        why: 'Odjąć liczbę ujemną to dodać liczbę przeciwną – jak anulowanie długu $6\ \text{zł}$, po którym mamy o $6\ \text{zł}$ więcej.'
      - eq: '10 + 6'
        op: 'Dodajemy'
      - eq: '16'
    final: '10 - 4 \cdot (-1{,}5) = 16'
```

```reveal
title: 'Zadanie 3 – cztery równania do sprawdzianu'
prompt: 'Rozwiąż równania i wykonaj sprawdzenie: a) $6x + 5 = 47$; b) $\frac{x}{4} - 6 = 2$; c) $2(x + 7) = 30$; d) $3x + 8 = -10$.'
hint: 'Przy każdym kroku pilnuj, by zrobić dokładnie to samo po obu stronach znaku $=$.'
idea: 'Równanie jest jak waga szalkowa w równowadze: wolno zrobić to samo po obu stronach. Działania przy $x$ zdejmujemy w odwrotnej kolejności, niż były wykonane – działaniem przeciwnym.'
parts:
  - label: 'a)'
    task: '6x + 5 = 47'
    steps:
      - eq: '6x + 5 = 47'
        op: 'Odejmujemy $5$ od obu stron'
        why: 'Zdejmujemy po $5$ z obu szalek – równowaga zostaje, a po lewej zostaje samo $6x$.'
      - eq: '6x = 42'
        op: 'Dzielimy obie strony przez $6$'
        why: 'Sześć jednakowych $x$ to razem $42$, więc jedno $x$ to szósta część: $42 : 6$.'
      - eq: 'x = 7'
        note: 'Sprawdzenie: $L = 6 \cdot 7 + 5 = 47 = P$.'
    final: 'x = 7'
  - label: 'b)'
    task: '\frac{x}{4} - 6 = 2'
    steps:
      - eq: '\frac{x}{4} - 6 = 2'
        op: 'Dodajemy $6$ do obu stron'
        why: 'Dodanie $6$ kasuje odejmowanie $6$ po lewej – zostaje sam ułamek $\frac{x}{4}$.'
      - eq: '\frac{x}{4} = 8'
        op: 'Mnożymy obie strony przez $4$'
        why: 'Ćwierć liczby $x$ to $8$, więc całe $x$ jest $4$ razy większe. Mnożenie przez $4$ odwraca dzielenie przez $4$.'
      - eq: 'x = 32'
        note: 'Sprawdzenie: $L = \frac{32}{4} - 6 = 8 - 6 = 2 = P$.'
    final: 'x = 32'
  - label: 'c)'
    task: '2(x + 7) = 30'
    steps:
      - eq: '2(x + 7) = 30'
        op: 'Dzielimy obie strony przez $2$'
        why: 'Najpierw liczy się nawias, a mnożenie przez $2$ wykonuje się na końcu – dlatego zdejmujemy je jako pierwsze. Dwa jednakowe nawiasy mają razem $30$, więc jeden ma $15$.'
      - eq: 'x + 7 = 15'
        op: 'Odejmujemy $7$ od obu stron'
      - eq: 'x = 8'
        note: 'Sprawdzenie: $L = 2 \cdot (8 + 7) = 2 \cdot 15 = 30 = P$.'
    final: 'x = 8'
  - label: 'd)'
    task: '3x + 8 = -10'
    steps:
      - eq: '3x + 8 = -10'
        op: 'Odejmujemy $8$ od obu stron'
        why: 'Po prawej stronie $-10 - 8 = -18$: od $-10$ idziemy na osi jeszcze $8$ w lewo.'
      - eq: '3x = -18'
        op: 'Dzielimy obie strony przez $3$'
        why: 'Liczba ujemna podzielona przez dodatnią daje wynik ujemny: $-18 : 3 = -6$.'
      - eq: 'x = -6'
        note: 'Sprawdzenie: $L = 3 \cdot (-6) + 8 = -18 + 8 = -10 = P$.'
    final: 'x = -6'
```

```reveal
title: 'Zadanie 4 – zadanie tekstowe o biegaczkach'
prompt: 'Dwie koleżanki, Pola i Nina, przebiegły w tygodniu łącznie $39\ \text{km}$. Pola przebiegła o $5\ \text{km}$ więcej niż Nina. Ile kilometrów przebiegła każda z dziewczyn?'
hint: 'Oznacz dystans Niny przez $x$, a dystans Poli przez $x + 5$.'
idea: 'Niech $x$ oznacza dystans Niny (w km). Pola przebiegła o $5\ \text{km}$ więcej, czyli $x + 5$. Razem dają $39\ \text{km}$ – stąd równanie, które rozwiązujemy jak na wadze szalkowej.'
steps:
  - eq: 'x + (x + 5) = 39'
    op: 'Łączymy wyrazy z $x$'
    why: 'Przy dodawaniu nawias można opuścić. Jedno $x$ i drugie $x$ to razem $2x$.'
  - eq: '2x + 5 = 39'
    op: 'Odejmujemy $5$ od obu stron'
    why: 'Zdejmujemy po $5$ z obu szalek – po lewej zostaje samo $2x$.'
  - eq: '2x = 34'
    op: 'Dzielimy obie strony przez $2$'
    why: 'Dwa jednakowe $x$ to razem $34$, więc jedno $x$ to połowa.'
  - eq: 'x = 17'
    note: 'Pola przebiegła o $5\ \text{km}$ więcej: $17 + 5 = 22\ \text{km}$.'
final: '\text{Nina: } 17\ \text{km}, \quad \text{Pola: } 22\ \text{km}'
result: 'Nina przebiegła **$17\ \text{km}$**, a Pola **$22\ \text{km}$**. Sprawdzenie: $17 + 22 = 39\ \text{km}$ oraz $22 - 17 = 5\ \text{km}$. Zgadza się!'
```

## Sprawdź się

```quiz
title: 'Szybki quiz powtórkowy przed sprawdzianem'
questions:
  - question: 'Które wyrażenie opisuje liczbę o $4$ większą od trzykrotności liczby $m$?'
    options:
      - text: '$3m + 4$'
        correct: true
      - text: '$3(m + 4)$'
        feedback: 'Zapis $3(m + 4)$ oznacza trzykrotność sumy $m + 4$ (najpierw dodajemy $4$, dopiero potem mnożymy przez $3$).'
      - text: '$4m + 3$'
        feedback: 'To trzykrotność liczby $m$ ($3m$) powiększamy o $4$.'
      - text: '$m + 12$'
        feedback: 'Brakuje pomnożenia liczby $m$ przez $3$.'
    explanation: 'Trzykrotność $m$ to $3m$, a liczba o $4$ od niej większa to $3m + 4$.'
  - question: 'Wartość wyrażenia $5 - 3x$ dla $x = -2$ wynosi:'
    options:
      - text: '$11$'
        correct: true
      - text: '$-1$'
        feedback: 'Pamiętaj o nawiasie: najpierw $3 \cdot (-2) = -6$, a potem $5 - (-6) = 5 + 6 = 11$.'
      - text: '$-4$'
        feedback: 'Najpierw wykonujemy mnożenie $3 \cdot (-2) = -6$, a nie odejmowanie $5 - 3$.'
      - text: '$-11$'
        feedback: 'Wynik $5 + 6$ jest dodatni.'
    explanation: |
      Podstawiamy $x = -2$ w nawiasie i najpierw wykonujemy mnożenie:

      $$
      5 - 3 \cdot (-2) = 5 - (-6)
      $$

      Odjęcie liczby ujemnej to dodanie liczby przeciwnej:

      $$
      5 + 6 = 11
      $$
  - question: 'Rozwiązaniem równania $\frac{x}{5} + 3 = 8$ jest:'
    options:
      - text: '$x = 25$'
        correct: true
      - text: '$x = 55$'
        feedback: 'Najpierw odejmij $3$ od obu stron ($8 - 3 = 5$), a dopiero potem pomnóż przez $5$.'
      - text: '$x = 1$'
        feedback: 'Sprawdź: $\frac{1}{5} + 3 = 3{,}2 \neq 8$. Aby usunąć dzielenie przez $5$, mnożymy przez $5$, nie dzielimy!'
      - text: '$x = 40$'
        feedback: 'Zapomniano odjąć $3$ od prawej strony.'
    explanation: |
      Najpierw odejmujemy $3$ od obu stron:

      $$
      \frac{x}{5} = 5
      $$

      Następnie mnożymy obie strony przez $5$:

      $$
      x = 25
      $$

      Sprawdzenie: $\frac{25}{5} + 3 = 5 + 3 = 8$.
  - question: 'Która liczba spełnia równanie $4(x - 3) = 20$?'
    options:
      - text: '$x = 8$'
        correct: true
      - text: '$x = 2$'
        feedback: 'Po podzieleniu przez $4$ mamy $x - 3 = 5$, więc trzeba dodać $3$, a nie odjąć!'
      - text: '$x = 5$'
        feedback: '$5$ to wartość nawiasu $x - 3$, nie samo $x$.'
      - text: '$x = 5{,}75$'
        feedback: 'Podziel najpierw obie strony przez $4$: $20 : 4 = 5$.'
    explanation: |
      Dzielimy obie strony przez $4$:

      $$
      x - 3 = 5
      $$

      Dodajemy $3$ do obu stron:

      $$
      x = 8
      $$

      Sprawdzenie: $4 \cdot (8 - 3) = 4 \cdot 5 = 20$.
  - question: 'Bilet dla dziecka kosztuje $x\ \text{zł}$, a bilet dla dorosłego jest o $10\ \text{zł}$ droższy. Mama, tata i dwoje dzieci zapłacili za bilety łącznie $100\ \text{zł}$. Ile kosztował bilet dla dziecka?'
    options:
      - text: '$20\ \text{zł}$'
        correct: true
      - text: '$25\ \text{zł}$'
        feedback: 'Gdyby bilet dziecka kosztował $25\ \text{zł}$, to dorosłego $35\ \text{zł}$, a razem $2 \cdot 25 + 2 \cdot 35 = 120\ \text{zł}$.'
      - text: '$30\ \text{zł}$'
        feedback: '$30\ \text{zł}$ to cena biletu dla dorosłego, a pytanie dotyczy biletu dla dziecka!'
      - text: '$15\ \text{zł}$'
        feedback: 'Sprawdź: $2 \cdot 15 + 2 \cdot 25 = 30 + 50 = 80\ \text{zł} \neq 100\ \text{zł}$.'
    explanation: |
      Dwoje dzieci płaci $2x$, a dwoje dorosłych $2(x + 10) = 2x + 20$. Układamy równanie:

      $$
      4x + 20 = 100
      $$

      Odejmujemy $20$ od obu stron:

      $$
      4x = 80
      $$

      Dzielimy przez $4$:

      $$
      x = 20\ \text{zł}
      $$
  - question: 'Wzór na koszt naprawy roweru to $K = 40 + 35h$, gdzie $h$ to liczba godzin pracy mechanika. Ile wyniesie rachunek za $1{,}5$ godziny pracy?'
    options:
      - text: '$92{,}50\ \text{zł}$'
        correct: true
      - text: '$112{,}50\ \text{zł}$'
        feedback: 'Opłata $40\ \text{zł}$ jest stała – nie mnożymy jej przez $1{,}5$!'
      - text: '$52{,}50\ \text{zł}$'
        feedback: '$52{,}50\ \text{zł}$ to tylko $35 \cdot 1{,}5$ – pamiętaj o dodaniu $40\ \text{zł}$ opłaty stałej.'
      - text: '$75\ \text{zł}$'
        feedback: '$75\ \text{zł}$ to koszt za $1$ godzinę pracy, a nie za $1{,}5$ godziny.'
    explanation: |
      Podstawiamy $h = 1{,}5$ do wzoru i najpierw mnożymy:

      $$
      35 \cdot 1{,}5 = 52{,}50\ \text{zł}
      $$

      Dodajemy stałą opłatę $40\ \text{zł}$:

      $$
      K = 40 + 52{,}50 = 92{,}50\ \text{zł}
      $$
```

## Podsumowanie

- Masz już w ręku komplet narzędzi algebry klasy VI: budowanie wyrażeń, podstawianie liczb (w tym ujemnych i ułamków), czytanie wzorów, rozwiązywanie równań metodą równowagi i rozwiązywanie zadań tekstowych.
- Jeśli któryś przykład sprawił trudność, zajrzyj na chwilę do odpowiedniej lekcji i przećwicz jeszcze 2 zadania przed sprawdzianem.
- Na sprawdzianie zawsze zapisuj operacje na obu stronach równania i wykonuj krótkie sprawdzenie $L = P$!
