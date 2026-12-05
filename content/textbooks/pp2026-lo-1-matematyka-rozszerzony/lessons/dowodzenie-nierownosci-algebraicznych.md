---
title: 'Dowodzenie nierówności algebraicznych: zwijanie do kwadratu i nierówność między średnimi'
requirements: ["II.5", "III.1"]
minutes: 45
status: recenzja
goals:
  - wyjaśnisz różnicę między sprawdzeniem przykładu liczbowego, kontrprzykładem a pełnym dowodem algebraicznym,
  - zastosujesz metodę różnicy $A - B \ge 0$ i zwijanie wyrażeń do kwadratu lub sumy kwadratów,
  - udowodnisz nierówność między średnią arytmetyczną a geometryczną dwóch liczb nieujemnych oraz wskażesz warunek równości,
  - dopilnujesz kierunku strzałek wynikania i założeń o znaku wyrażenia przy każdym mnożeniu lub dzieleniu nierówności.
keywords: [dowodzenie nierówności, zwijanie do kwadratu, metoda różnicy, średnia arytmetyczna, średnia geometryczna, równoważność, kontrprzykład, suma kwadratów]
---

## Dlaczego nawet tysiąc sprawdzonych liczb nie jest dowodem?

Wyobraź sobie twierdzenie: „Dla dowolnych liczb rzeczywistych $a$ oraz $b$ zachodzi nierówność $a^2 + b^2 \ge 2ab$”. Jeśli podstawisz $a = 3$ i $b = 1$, otrzymasz $9 + 1 = 10 \ge 6$ – zgadza się. Jeśli podstawisz $a = -2$ i $b = 5$, otrzymasz $4 + 25 = 29 \ge -20$ – znów się zgadza. Nawet milion takich par liczb nie udowodni jednak, że nierówność działa dla **każdej** pary liczb rzeczywistych, ponieważ nieskończenie wiele par wciąż pozostaje niesprawdzonych.

Z drugiej strony wystarczy **jeden** dobrze dobrany **kontrprzykład**, aby obalić fałszywe twierdzenie ogólne. Dla twierdzenia „dla każdego $x \neq 0$ zachodzi $x + \frac{1}{x} \ge 2$” kontrprzykładem jest liczba $x = -1$: lewa strona daje $-1 + \frac{1}{-1} = -2$, a liczba $-2$ jest mniejsza od $2$. Jedna liczba obala zdanie fałszywe, ale zdanie prawdziwe dla nieskończenie wielu liczb wymaga **dowodu algebraicznego** działającego jednocześnie dla wszystkich dopuszczalnych wartości liter.

```recap
title: Zanim zaczniesz – przypomnij sobie narzędzia z podstawy
prompt: Rozwiń wybraną kartę, jeśli chcesz szybko odświeżyć wzory skróconego mnożenia, pracę z nawiasami lub zasady zapisywania dowodu.
tabs:
  - label: Kwadrat sumy i kwadrat różnicy
    text: 'Dla dowolnych liczb rzeczywistych $a$ i $b$ zachodzą tożsamości $(a + b)^2 = a^2 + 2ab + b^2$ oraz $(a - b)^2 = a^2 - 2ab + b^2$. W dowodach nierówności najczęściej czytamy te wzory **od prawej do lewej**, zwijając trzy składniki w jeden kwadrat.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Otwórz lekcję o wzorach skróconego mnożenia
  - label: Nawiasy i minus przed nawiasem
    text: 'Przenosząc wyrażenie złożone z kilku wyrazów na drugą stronę nierówności albo odejmując całą sumę $B$ od $A$, pamiętaj o zmianie znaku **każdego** wyrazu w nawiasie: $-(x - y + z) = -x + y - z$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc
    linkLabel: Otwórz lekcję o nawiasach i kolejności działań
  - label: Jak poprawnie zapisać dowód?
    text: 'Dowód to ciąg uzasadnionych przejść łączących założenia i znane fakty z tezą. Nie wolno założyć prawdziwości tezy bez sprawdzania odwracalności kroków – najbezpieczniej używać ciągu **równoważności ($\iff$)** lub zacząć od faktu na pewno prawdziwego (np. kwadratu liczby rzeczywistej) i dojść do tezy.'
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/jak-pisac-uzasadnienia-i-dowody
    linkLabel: Otwórz lekcję o pisaniu uzasadnień i dowodów
```

## Złota zasada dowodzenia nierówności i kierunek strzałek

Najważniejszy fakt stojący za niemal każdym dowodem nierówności algebraicznej w liceum brzmi niezwykle prosto: **kwadrat dowolnej liczby rzeczywistej jest nieujemny**:

$$
W^2 \ge 0 \quad \text{dla dowolnej liczby rzeczywistej } W
$$

Ponadto równość $W^2 = 0$ zachodzi wtedy i tylko wtedy, gdy $W = 0$. Jeszcze mocniejsze narzędzie dostajesz wtedy, gdy dodasz do siebie kilka kwadratów: suma $W_1^2 + W_2^2 + \dots + W_k^2$ jest zawsze nieujemna, a równa zeru bywa wyłącznie wtedy, gdy **wszystkie** składniki $W_1, W_2, \dots, W_k$ zerują się jednocześnie.

```callout
kind: definicja
title: Metoda różnicy i dwa bezpieczne sposoby zapisu dowodu
text: |
  Porównywanie dwóch wyrażeń $A$ oraz $B$ zamieniamy na badanie znaku ich różnicy:

  $$
  A \ge B \iff A - B \ge 0
  $$

  Aby dowód był w pełni poprawny logicznie, wybierz jeden z dwóch bezpiecznych schematów:
  1. **Ciąg równoważności ($\iff$):** przekształcasz nierówność $A \ge B$ wyłącznie za pomocą kroków **odwracalnych** (dodawanie lub odejmowanie tego samego wyrażenia, mnożenie lub dzielenie przez tę samą liczbę różną od zera – z zachowaniem zwrotu przy liczbie dodatniej albo z odwróceniem zwrotu przy liczbie ujemnej – oraz stosowanie tożsamości algebraicznych), aż dojdziesz do nierówności prawdziwej dla wszystkich liczb z rozważanego zbioru, na przykład $(a - b)^2 \ge 0$. Na końcu dopisujesz zdanie: „Ponieważ wszystkie przekształcenia były równoważne, a ostatnia nierówność jest prawdziwa dla każdego $a, b \in \mathbb{R}$, wyjściowa nierówność jest prawdziwa”.
  2. **Dowód wprost od faktu do tezy:** zaczynasz od znanej prawdziwej nierówności (na przykład $(a - b)^2 \ge 0$) i prostymi przekształceniami dochodzisz wprost do tezy $A \ge B$.
```

```callout
kind: uwaga
title: Dlaczego kierunek strzałki w dowodzie ma kluczowe znaczenie?
text: 'Jeśli zaczniesz od tezy i wykonasz krok **nieodwracalny** (na przykład pomnożysz obie strony przez $0$ i dostaniesz $0 \ge 0$), to dojście do prawdy niczego nie dowodzi – z fałszywej nierówności $1 \ge 5$ po pomnożeniu przez $0$ także wynika prawda $0 \ge 0$! Dlatego w ciągu przekształceń od tezy **każdy krok musi być równoważnością ($\iff$)**.'
```

## Geometria środkowego wyrazu 2ab – dlaczego zwijanie do kwadratu działa?

Kiedy w nierówności pojawiają się kwadraty $a^2$, $b^2$ oraz wyraz mieszany $2ab$, nie jest to przypadek. W modelu poniżej widać dokładnie, skąd w rozwinięciu $(a + b)^2 = a^2 + 2ab + b^2$ bierze się wyraz $2ab$: to pole dwóch prostokątnych pasków o wymiarach $a \times b$. Kiedy w dowodzie przenosisz wyraz $2ab$ na lewą stronę, dostajesz $a^2 - 2ab + b^2$ – dokładnie ten brakujący układ trzech wyrazów, który zwija się w $(a - b)^2$.

```scene
model: matematyka/kwadrat-wzorow
title: Jeden kwadrat, dwa cięcia
caption: 'Kwadrat o boku $a + b$ tniemy na dwa sposoby. Każda kratka to jednostka pola. Suwakami zmieniasz $a$ i $b$, a przyciskami pod rysunkiem wybierasz cięcie.'
height: 480
params: { tryb: srednie }
controls:
  - { id: a, label: 'a', type: slider, min: 1, max: 9, step: 1, value: 3 }
  - { id: b, label: 'b', type: slider, min: 1, max: 9, step: 1, value: 1 }
  - id: etap
    label: Cięcie
    type: choice
    value: 0
    options: [{ value: 0, label: 'zwykłe' }, { value: 1, label: 'z dziurą' }, { value: 2, label: 'nierówności' }]
steps:
  - title: Zwykłe cięcie
    text: 'Kwadrat o boku $a + b = 3 + 1 = 4$ tniemy wzdłuż boków $a$ i $b$. Powstają kwadraty $a^2 = 9$ i $b^2 = 1$ oraz **dwa** paski $ab = 3$. Stąd $(a + b)^2 = a^2 + 2ab + b^2 = 16$.'
    state: { a: 3, b: 1, etap: 0 }
  - title: Cztery prostokąty
    text: 'Ten sam kwadrat układamy inaczej: z **czterech** prostokątów $a \times b$, każdy obrócony o ćwierć obrotu względem poprzedniego. Razem zajmują $4ab = 12$ kratek.'
    focus: prostokaty-ab
    state: { a: 3, b: 1, etap: 1 }
  - title: Dziura w środku
    text: 'W środku zostaje kwadratowa dziura o boku $a - b = 2$, czyli o polu $(a - b)^2 = 4$. Zatem $(a + b)^2 = 4ab + (a - b)^2$, tu $16 = 12 + 4$.'
    focus: kwadrat-roznicy
    state: { a: 3, b: 1, etap: 1 }
  - title: Tu widać zwijanie
    text: 'Oba cięcia dają to samo pole: $a^2 + 2ab + b^2 = 4ab + (a - b)^2$. Po odjęciu $4ab$ od obu stron zostaje $a^2 - 2ab + b^2 = (a - b)^2$ – dokładnie to zwinięcie wykonujemy w dowodach.'
    state: { a: 3, b: 1, etap: 1 }
  - title: Pole dziury nie jest ujemne
    text: 'Dlatego $(a + b)^2 \ge 4ab$ oraz $a^2 + b^2 \ge 2ab$, tu $10 \ge 6$. Dla $a, b \ge 0$ dzielimy przez $4$ i wyciągamy pierwiastek: $\frac{a + b}{2} \ge \sqrt{ab}$, tu $2 \ge \sqrt{3} \approx 1{,}73$.'
    focus: wzor
    state: { a: 3, b: 1, etap: 2 }
  - title: Kiedy dziura znika?
    text: 'Dla $a = b = 3$ prostokąty są kwadratami i wypełniają cały duży kwadrat – dziury nie ma. Tylko wtedy obie strony są równe: $\frac{3 + 3}{2} = \sqrt{9} = 3$.'
    state: { a: 3, b: 3, etap: 2 }
  - title: Twoja kolej
    text: 'Ustaw $a = 1$ i $b = 9$. Policz w pamięci średnią arytmetyczną, średnią geometryczną i pole dziury, a potem sprawdź wynik na rysunku.'
    state: { a: 3, b: 1, etap: 2 }
parts:
  - id: kwadrat-a
    name: Kwadrat a²
    text: 'W zwykłym cięciu kwadrat o boku $a$.'
  - id: kwadrat-b
    name: Kwadrat b²
    text: 'W zwykłym cięciu kwadrat o boku $b$.'
  - id: prostokaty-ab
    name: Prostokąty ab
    text: 'W zwykłym cięciu są dwa (wyraz $2ab$), w drugim cięciu – cztery ($4ab$).'
  - id: kwadrat-roznicy
    name: Dziura (a − b)²
    text: 'Kwadrat o boku $|a - b|$ w środku. Jego pole nigdy nie jest ujemne i znika tylko wtedy, gdy $a = b$.'
  - id: boki
    name: Boki
    text: 'W obu cięciach bok dużego kwadratu to $a + b$.'
  - id: wzor
    name: Rachunek
    text: 'Pole kwadratu liczone na dwa sposoby i nierówności, które z tego wynikają.'
  - id: przyciski
    name: Wstecz i Dalej
    text: 'Przełączają cięcie: zwykłe, cztery prostokąty, nierówności.'
```

```recap
title: Potrzebujesz odświeżyć wzory (a + b)² i (a − b)² przed zwijaniem?
prompt: Rozwiń kartę, aby zobaczyć schemat rozpoznawania wyrazu środkowego przy zwijaniu sumy algebraicznej do kwadratu.
tabs:
  - label: Jak rozpoznać pełny kwadrat?
    text: 'Aby zwinąć trójmian $X^2 \pm 2XY + Y^2$ do postaci $(X \pm Y)^2$, zidentyfikuj najpierw dwa wyrazy kwadratowe ($X^2$ i $Y^2$), a potem sprawdź, czy trzeci wyraz jest równy dokładnie $+2XY$ albo $-2XY$. Przykładowo w $a^2 - 4ab + 4b^2$ mamy $X = a$ oraz $Y = 2b$, a wyraz środkowy to $-2 \cdot a \cdot 2b = -4ab$, więc wyrażenie zwija się do $(a - 2b)^2$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Otwórz lekcję o wzorach skróconego mnożenia
```

## Cztery fundamentalne dowody krok po kroku

Zaczniemy od dwóch klasycznych nierówności, które pojawiają się w niemal każdym dziale matematyki rozszerzonej: nierówności $a^2 + b^2 \ge 2ab$ oraz nierówności między średnią arytmetyczną a średnią geometryczną.

```derivation
title: 'Przykład 1: Dowód nierówności $a^2 + b^2 \ge 2ab$ oraz warunek równości'
intro: 'Udowodnij, że dla dowolnych liczb rzeczywistych $a, b \in \mathbb{R}$ zachodzi $a^2 + b^2 \ge 2ab$, i wskaż, kiedy zachodzi równość.'
task: 'a^2 + b^2 \ge 2ab \quad (a, b \in \mathbb{R})'
idea: 'Przenosimy wyraz $2ab$ na lewą stronę nierówności, aby po prawej uzyskać zero, i zwijamy lewą stronę wzorem na kwadrat różnicy.'
steps:
  - eq: 'a^2 + b^2 \ge 2ab'
    op: 'Odejmujemy wyrażenie $2ab$ od obu stron nierówności'
    why: 'Odjęcie tego samego wyrażenia od obu stron nierówności jest przekształceniem równoważnym ($\iff$) i nie zmienia zwrotu nierówności niezależnie od znaku wyrażenia $2ab$.'
  - eq: 'a^2 - 2ab + b^2 \ge 0'
    op: 'Zwijamy trójmian $a^2 - 2ab + b^2$ ze wzoru $(a - b)^2 = a^2 - 2ab + b^2$'
    why: 'Zastępujemy wyrażenie wyrażeniem tożsamościowo równym, więc przejście jest równoważne ($\iff$).'
  - eq: '(a - b)^2 \ge 0'
    op: 'Oceniamy prawdziwość otrzymanej nierówności i sprawdzamy przypadek równości'
    why: 'Dla dowolnych liczb rzeczywistych $a$ i $b$ różnica $a - b$ jest liczbą rzeczywistą, a kwadrat każdej liczby rzeczywistej jest nieujemny. Równość $(a - b)^2 = 0$ zachodzi wtedy i tylko wtedy, gdy $a - b = 0$, czyli $a = b$.'
final: '(a - b)^2 \ge 0 \iff a^2 + b^2 \ge 2ab'
result: 'Wszystkie przejścia były równoważne, a nierówność $(a - b)^2 \ge 0$ jest prawdziwa dla wszystkich $a, b \in \mathbb{R}$. Zatem $a^2 + b^2 \ge 2ab$, przy czym równość zachodzi dokładnie wtedy, gdy $a = b$.'
```

Drugi dowód wprowadza słynną **nierówność między średnią arytmetyczną a średnią geometryczną** dwóch liczb nieujemnych. Zwróć uwagę na kluczowy moment: zapis $a = (\sqrt{a})^2$ i $b = (\sqrt{b})^2$ jest legalny **wyłącznie dlatego**, że założyliśmy $a \ge 0$ oraz $b \ge 0$!

```derivation
title: 'Przykład 2: Nierówność między średnią arytmetyczną a geometryczną'
intro: 'Udowodnij, że dla dowolnych liczb nieujemnych $a \ge 0$ i $b \ge 0$ zachodzi nierówność $\frac{a + b}{2} \ge \sqrt{ab}$, i sprawdź, kiedy obie średnie są równe.'
task: '\frac{a + b}{2} \ge \sqrt{ab} \quad (a \ge 0,\; b \ge 0)'
idea: 'Pozbywamy się ułamka przez pomnożenie obu stron przez dodatnią liczbę $2$, przenosimy wyraz $2\sqrt{ab}$ na lewą stronę i wykorzystujemy założenia $a \ge 0, b \ge 0$, aby zapisać $a = (\sqrt{a})^2$ oraz $b = (\sqrt{b})^2$.'
steps:
  - eq: '\frac{a + b}{2} \ge \sqrt{ab}'
    op: 'Mnożymy obie strony nierówności przez liczbę $2$'
    why: 'Ponieważ $2 > 0$ (liczba ściśle dodatnia), pomnożenie obu stron przez $2$ jest przekształceniem równoważnym ($\iff$) i **nie zmienia** zwrotu nierówności.'
  - eq: 'a + b \ge 2\sqrt{ab}'
    op: 'Odejmujemy wyrażenie $2\sqrt{ab}$ od obu stron nierówności'
    why: 'Odjęcie tego samego wyrażenia od obu stron daje nierówność równoważną z zerem po prawej stronie.'
  - eq: 'a - 2\sqrt{ab} + b \ge 0'
    op: 'Zapisujemy $a = (\sqrt{a})^2$, $b = (\sqrt{b})^2$ oraz $\sqrt{ab} = \sqrt{a} \cdot \sqrt{b}$'
    why: 'Wszystkie trzy zamiany są legalne dokładnie dzięki założeniom $a \ge 0$ oraz $b \ge 0$: pierwiastki $\sqrt{a}$ i $\sqrt{b}$ istnieją w liczbach rzeczywistych, a iloczyn pierwiastków liczb nieujemnych jest równy pierwiastkowi iloczynu.'
  - eq: '(\sqrt{a})^2 - 2\sqrt{a}\sqrt{b} + (\sqrt{b})^2 \ge 0'
    op: 'Zwijamy lewą stronę wzorem $X^2 - 2XY + Y^2 = (X - Y)^2$ dla $X = \sqrt{a}$ oraz $Y = \sqrt{b}$'
    why: 'Tożsamość algebraiczna zachowuje równoważność ($\iff$).'
  - eq: '(\sqrt{a} - \sqrt{b})^2 \ge 0'
    op: 'Wnioskujemy prawdziwość tezy i wyznaczamy warunek równości'
    why: 'Wyrażenie $\sqrt{a} - \sqrt{b}$ jest liczbą rzeczywistą, więc jego kwadrat jest zawsze nieujemny. Równość zachodzi wtedy i tylko wtedy, gdy $\sqrt{a} - \sqrt{b} = 0$, czyli $\sqrt{a} = \sqrt{b}$, co dla liczb nieujemnych oznacza $a = b$.'
final: '\frac{a + b}{2} \ge \sqrt{ab} \iff (\sqrt{a} - \sqrt{b})^2 \ge 0'
result: 'Średnia arytmetyczna dwóch liczb nieujemnych nigdy nie jest mniejsza od ich średniej geometrycznej: $\frac{a + b}{2} \ge \sqrt{ab}$. Obie średnie są równe dokładnie wtedy, gdy $a = b$.'
```

Zanim przejdziemy do kolejnego słynnego dowodu – nierówności $x + \frac{1}{x} \ge 2$ dla $x > 0$ – zatrzymajmy się na moment przy jednej z najgroźniejszych pułapek w nierównościach: mnożeniu przez zmienną.

```recap
title: Kiedy wolno mnożyć obie strony nierówności przez x?
prompt: W kolejnym dowodzie pozbędziemy się mianownika $x$. Rozwiń kartę, aby upewnić się, kiedy taki ruch jest w pełni bezpieczny, a kiedy jest błędem.
tabs:
  - label: Znak mnożnika w nierówności
    text: 'Mnożenie obu stron nierówności przez liczbę **dodatnią** ($k > 0$) zachowuje zwrot nierówności. Mnożenie przez liczbę **ujemną** ($k < 0$) odwraca zwrot nierówności na przeciwny. Mnożenie przez wyrażenie o **nieznanym znaku** (gdy nie wiadomo, czy $x > 0$, czy $x < 0$) jest błędem, bo nie wiadomo, czy znak nierówności należy odwrócić!'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Otwórz lekcję o nierównościach liniowych i ich przekształceniach
```

Sprawdź teraz, w którym dokładnie kroku dowodu nierówności $x + \frac{1}{x} \ge 2$ wykorzystujemy założenie $x > 0$.

```derivation
title: 'Przykład 3: Dowód nierówności $x + \frac{1}{x} \ge 2$ dla $x > 0$'
intro: 'Udowodnij, że dla każdej liczby dodatniej $x > 0$ zachodzi nierówność $x + \frac{1}{x} \ge 2$, oraz pokaż na przykładzie, że bez założenia $x > 0$ nierówność nie jest prawdziwa.'
task: 'x + \frac{1}{x} \ge 2 \quad (x > 0)'
idea: 'Dzięki założeniu $x > 0$ wolno pomnożyć obie strony nierówności przez $x$ bez zmiany zwrotu nierówności. Po przeniesieniu wyrazu $2x$ na lewą stronę zwijamy wyrażenie do kwadratu $(x - 1)^2$.'
steps:
  - eq: 'x + \frac{1}{x} \ge 2'
    op: 'Mnożymy obie strony nierówności przez $x$ (wykorzystujemy założenie $x > 0$!)'
    why: 'Założenie $x > 0$ daje nam jednocześnie dwie gwarancje: po pierwsze $x \neq 0$ (ułamek $\frac{1}{x}$ istnieje), a po drugie $x$ jest liczbą **dodatnią**, więc mnożenie obu stron przez $x$ jest równoważne ($\iff$) i **zachowuje** zwrot nierówności $\ge$.'
  - eq: 'x^2 + 1 \ge 2x'
    op: 'Odejmujemy wyrażenie $2x$ od obu stron nierówności'
    why: 'Przenosimy wszystkie wyrazy na lewą stronę, aby otrzymać zero po prawej stronie i sprawdzić znak różnicy.'
  - eq: 'x^2 - 2x + 1 \ge 0'
    op: 'Zwijamy lewą stronę wzorem na kwadrat różnicy $(x - 1)^2$'
    why: 'W trójmianie $x^2 - 2x + 1$ mamy $X = x$, $Y = 1$ oraz wyraz środkowy $-2 \cdot x \cdot 1 = -2x$, więc $x^2 - 2x + 1 = (x - 1)^2$.'
  - eq: '(x - 1)^2 \ge 0'
    op: 'Oceniamy wynik i sprawdzamy, kiedy zachodzi równość'
    why: 'Kwadrat liczby rzeczywistej $(x - 1)^2$ jest nieujemny dla każdego $x > 0$. Równość zachodzi dokładnie wtedy, gdy $x - 1 = 0$, czyli dla $x = 1$.'
final: 'x + \frac{1}{x} \ge 2 \quad \text{dla } x > 0'
result: 'Wszystkie przejścia były równoważne przy założeniu $x > 0$, więc teza została udowodniona (równość dla $x = 1$). Gdyby usunąć założenie $x > 0$, nierówność staje się fałszywa – kontrprzykładem jest $x = -1$, dla którego $-1 + \frac{1}{-1} = -2 < 2$.'
```

Czwarty przykład pokazuje bardzo sprytną technikę dla trzech zmiennych $a, b, c$: czasem przed zwinięciem do sumy kwadratów trzeba **pomnożyć obie strony przez $2$**, aby przy wyrazach mieszanych pojawiły się dwójki potrzebne do wzorów skróconego mnożenia!

```derivation
title: 'Przykład 4: Suma trzech kwadratów dla trzech zmiennych'
intro: 'Udowodnij, że dla dowolnych liczb rzeczywistych $a, b, c \in \mathbb{R}$ zachodzi nierówność $a^2 + b^2 + c^2 \ge ab + bc + ca$.'
task: 'a^2 + b^2 + c^2 \ge ab + bc + ca \quad (a, b, c \in \mathbb{R})'
idea: 'Przenosimy wszystko na lewą stronę, mnożymy obie strony przez dodatnią liczbę $2$ (aby uzyskać wyrazy $-2ab, -2bc, -2ca$), a następnie rozbijamy $2a^2 = a^2 + a^2$, $2b^2 = b^2 + b^2$, $2c^2 = c^2 + c^2$ i grupujemy w sumę trzech kwadratów.'
steps:
  - eq: 'a^2 + b^2 + c^2 \ge ab + bc + ca'
    op: 'Odejmujemy wyrażenie $ab + bc + ca$ od obu stron'
    why: 'Przenosimy wszystkie wyrazy na lewą stronę, aby badać znak różnicy $A - B$. Przejście jest równoważne ($\iff$).'
  - eq: 'a^2 + b^2 + c^2 - ab - bc - ca \ge 0'
    op: 'Mnożymy obie strony nierówności przez liczbę $2$'
    why: 'Brakuje nam dwójek przy wyrazach $-ab$, $-bc$, $-ca$ potrzebnych do zwinięcia do kwadratów różnic. Ponieważ $2 > 0$, pomnożenie obu stron przez $2$ jest równoważne ($\iff$) i nie zmienia zwrotu nierówności.'
  - eq: '2a^2 + 2b^2 + 2c^2 - 2ab - 2bc - 2ca \ge 0'
    op: 'Rozpisujemy $2a^2 = a^2 + a^2$, $2b^2 = b^2 + b^2$ oraz $2c^2 = c^2 + c^2$ i grupujemy wyrazy w trzy trójki'
    why: 'Każda z trzech par mieszanych ($-2ab$, $-2bc$, $-2ca$) potrzebuje dwóch pasujących kwadratów. Rozbicie podwójnych kwadratów zapewnia dokładnie po jednym egzemplarzu do każdego nawiasu.'
  - eq: '\begin{gathered}(a^2 - 2ab + b^2) + (b^2 - 2bc + c^2) \\ + (c^2 - 2ca + a^2) \ge 0\end{gathered}'
    op: 'Zwijamy każdy z trzech nawiasów wzorem na kwadrat różnicy'
    why: 'Otrzymujemy $(a - b)^2$, $(b - c)^2$ oraz $(c - a)^2$. Tożsamość algebraiczna zachowuje równoważność ($\iff$).'
  - eq: '(a - b)^2 + (b - c)^2 + (c - a)^2 \ge 0'
    op: 'Oceniamy znak sumy trzech kwadratów oraz warunek równości'
    why: 'Każdy z trzech kwadratów $(a - b)^2$, $(b - c)^2$ oraz $(c - a)^2$ jest nieujemny dla dowolnych $a, b, c \in \mathbb{R}$, więc suma trzech liczb nieujemnych także jest nieujemna. Równość zachodzi dokładnie wtedy, gdy wszystkie trzy kwadraty wynoszą $0$, czyli $(a - b)^2 = 0$, $(b - c)^2 = 0$ i $(c - a)^2 = 0$, co daje $a - b = 0$, $b - c = 0$ oraz $c - a = 0$, czyli $a = b = c$.'
final: '\begin{gathered}(a - b)^2 + (b - c)^2 + (c - a)^2 \ge 0 \\ \iff a^2 + b^2 + c^2 \ge ab + bc + ca\end{gathered}'
result: 'Ponieważ każde przejście było równoważne, a ostatnia nierówność jest prawdziwa dla wszystkich $a, b, c \in \mathbb{R}$, nierówność $a^2 + b^2 + c^2 \ge ab + bc + ca$ została udowodniona. Równość zachodzi wtedy i tylko wtedy, gdy $a = b = c$.'
```

## Zadania do samodzielnej próby

Spróbuj samodzielnie przeprowadzić poniższe trzy dowody na kartce. W każdym kroku pilnuj uzasadnienia, dlaczego wolno wykonać dane przekształcenie!

```reveal
title: 'Zadanie 1: Grupowanie w sumę dwóch kwadratów (pułapka podziału składnika)'
prompt: 'Udowodnij, że dla dowolnych liczb rzeczywistych $a, b \in \mathbb{R}$ zachodzi nierówność $a^2 + 5b^2 + 4 \ge 4ab + 4b$. Wskaż parę liczb $(a, b)$, dla której zachodzi równość.'
hint: 'Po przeniesieniu wszystkiego na lewą stronę zauważ, że wyraz $-4ab$ w parze z $a^2$ wymaga składnika $+4b^2$ (aby powstało $(a - 2b)^2$). Ze składnika $5b^2$ zostanie wtedy dokładnie $b^2$, które utworzy drugi pełny kwadrat z wyrazami $-4b + 4$!'
idea: 'Przenosimy prawą stronę na lewo, rozbijamy składnik $5b^2$ na sumę $4b^2 + b^2$, aby zasilić oba kwadraty, i zwijamy wyrażenie do sumy dwóch kwadratów $(a - 2b)^2 + (b - 2)^2 \ge 0$.'
steps:
  - eq: 'a^2 + 5b^2 + 4 \ge 4ab + 4b'
    op: 'Odejmujemy wyrażenie $4ab + 4b$ od obu stron nierówności'
    why: 'Przeniesienie na lewą stronę jest przekształceniem równoważnym ($\iff$) i pozwala badać znak całej różnicy.'
  - eq: 'a^2 - 4ab + 5b^2 - 4b + 4 \ge 0'
    op: 'Rozbijamy wyraz $5b^2$ na sumę $4b^2 + b^2$'
    why: 'Do zwinięcia $a^2 - 4ab$ w kwadrat różnicy $(a - 2b)^2$ potrzeba dokładnie $(2b)^2 = 4b^2$. Po zabraniu $4b^2$ z $5b^2$ zostaje dokładnie jedno $b^2$ do połączenia z wyrazami $-4b + 4$.'
  - eq: '(a^2 - 4ab + 4b^2) + (b^2 - 4b + 4) \ge 0'
    op: 'Zwijamy oba nawiasy wzorem na kwadrat różnicy'
    why: 'Pierwszy nawias to $a^2 - 2 \cdot a \cdot (2b) + (2b)^2 = (a - 2b)^2$. Drugi nawias to $b^2 - 2 \cdot b \cdot 2 + 2^2 = (b - 2)^2$.'
  - eq: '(a - 2b)^2 + (b - 2)^2 \ge 0'
    op: 'Oceniamy prawdziwość otrzymanej nierówności i wyznaczamy warunek równości'
    why: 'Suma dwóch kwadratów liczb rzeczywistych jest zawsze nieujemna. Równość zachodzi wtedy i tylko wtedy, gdy oba kwadraty równocześnie wynoszą $0$: równanie $b - 2 = 0$ daje $b = 2$, a po podstawieniu do $a - 2b = 0$ dostajemy $a = 2 \cdot 2 = 4$.'
final: '\begin{gathered}(a - 2b)^2 + (b - 2)^2 \ge 0 \\ \iff a^2 + 5b^2 + 4 \ge 4ab + 4b\end{gathered}'
result: 'Nierówność $a^2 + 5b^2 + 4 \ge 4ab + 4b$ jest prawdziwa dla wszystkich $a, b \in \mathbb{R}$, a równość zachodzi wyłącznie dla pary $(a, b) = (4, 2)$ (czyli dla $a = 4$ oraz $b = 2$).'
```

```reveal
title: 'Zadanie 2: Suma odwrotnych ilorazów liczb dodatnich'
prompt: 'Udowodnij, że dla dowolnych liczb dodatnich $a > 0$ i $b > 0$ zachodzi nierówność $\frac{a}{b} + \frac{b}{a} \ge 2$.'
hint: 'Skoro $a > 0$ i $b > 0$, jaki znak ma ich iloczyn $ab$? Pomnóż obie strony nierówności przez $ab$, uzasadniając zachowanie zwrotu nierówności.'
idea: 'Iloczyn dwóch liczb dodatnich $a$ i $b$ jest dodatni ($ab > 0$), więc wolno pomnożyć obie strony nierówności przez $ab$ bez zmiany zwrotu nierówności, a następnie zwinąć różnicę do kwadratu $(a - b)^2$.'
steps:
  - eq: '\frac{a}{b} + \frac{b}{a} \ge 2'
    op: 'Mnożymy obie strony nierówności przez iloczyn $ab$'
    why: 'Ponieważ $a > 0$ oraz $b > 0$, ich iloczyn spełnia $ab > 0$ (jest ściśle dodatni i niezerowy). Mnożenie obu stron nierówności przez liczbę dodatnią $ab$ jest więc przekształceniem równoważnym ($\iff$) i **zachowuje** zwrot nierówności $\ge$.'
  - eq: '\frac{a}{b} \cdot ab + \frac{b}{a} \cdot ab \ge 2ab'
    op: 'Skracamy czynniki $b$ w pierwszym ułamku oraz $a$ w drugim ułamku'
    why: 'Skoro $a > 0$ i $b > 0$, oba mianowniki są niezerowe i skracanie daje $a^2 + b^2$.'
  - eq: 'a^2 + b^2 \ge 2ab'
    op: 'Odejmujemy wyrażenie $2ab$ od obu stron'
    why: 'Przenosimy wszystkie wyrazy na lewą stronę nierówności.'
  - eq: 'a^2 - 2ab + b^2 \ge 0'
    op: 'Zwijamy trójmian wzorem na kwadrat różnicy'
    why: 'Zastępujemy wyrażenie $a^2 - 2ab + b^2$ wyrażeniem tożsamościowo równym $(a - b)^2$, co zachowuje równoważność.'
  - eq: '(a - b)^2 \ge 0'
    op: 'Oceniamy prawdziwość otrzymanej nierówności i sprawdzamy przypadek równości'
    why: 'Kwadrat liczby rzeczywistej $(a - b)^2$ jest zawsze nieujemny, a równość zachodzi dokładnie wtedy, gdy $a - b = 0$, czyli $a = b$.'
final: '(a - b)^2 \ge 0 \iff \frac{a}{b} + \frac{b}{a} \ge 2 \quad (a, b > 0)'
result: 'Wszystkie kroki były równoważne dla $a > 0$ i $b > 0$, zatem nierówność $\frac{a}{b} + \frac{b}{a} \ge 2$ jest prawdziwa (równość zachodzi, gdy $a = b$).'
```

```reveal
title: 'Zadanie 3: Iloczyn sumy i sumy odwrotności'
prompt: 'Udowodnij, że dla dowolnych liczb dodatnich $a > 0$ i $b > 0$ zachodzi nierówność $(a + b)\left(\frac{1}{a} + \frac{1}{b}\right) \ge 4$.'
hint: 'Wymnóż oba nawiasy po lewej stronie wyraz po wyrazie. Zobaczysz znajomą sumę $\frac{a}{b} + \frac{b}{a}$ obok liczby $2$.'
idea: 'Wymnażamy nawiasy po lewej stronie, redukujemy wyrazy stałe, a następnie mnożymy przez dodatni iloczyn $ab > 0$ i zwijamy wyrażenie do kwadratu $(a - b)^2 \ge 0$.'
steps:
  - eq: '(a + b)\left(\frac{1}{a} + \frac{1}{b}\right) \ge 4'
    op: 'Wymnażamy każdy wyraz pierwszego nawiasu przez każdy wyraz drugiego nawiasu'
    why: 'Dostajemy $a \cdot \frac{1}{a} + a \cdot \frac{1}{b} + b \cdot \frac{1}{a} + b \cdot \frac{1}{b}$. Ponieważ $a > 0$ i $b > 0$, oba iloczyny $a \cdot \frac{1}{a}$ oraz $b \cdot \frac{1}{b}$ są równe $1$.'
  - eq: '1 + \frac{a}{b} + \frac{b}{a} + 1 \ge 4'
    op: 'Dodajemy $1 + 1 = 2$ i odejmujemy $4$ od obu stron'
    why: 'Upraszczamy wyrazy stałe i przenosimy wszystko na lewą stronę: $2 - 4 = -2$.'
  - eq: '\frac{a}{b} + \frac{b}{a} - 2 \ge 0'
    op: 'Mnożymy obie strony nierówności przez iloczyn $ab$'
    why: 'Z założeń $a > 0$ i $b > 0$ wynika $ab > 0$. Mnożenie obu stron przez liczbę ściśle dodatnią zachowuje zwrot nierówności i jest przejściem równoważnym ($\iff$).'
  - eq: '\frac{a}{b} \cdot ab + \frac{b}{a} \cdot ab - 2ab \ge 0'
    op: 'Skracamy $b$ w pierwszym ułamku oraz $a$ w drugim, a następnie porządkujemy wyrazy'
    why: 'Ponieważ $a > 0$ i $b > 0$, mianowniki są niezerowe: $\frac{a}{b} \cdot ab = a^2$ oraz $\frac{b}{a} \cdot ab = b^2$, co daje $a^2 - 2ab + b^2$.'
  - eq: 'a^2 - 2ab + b^2 \ge 0'
    op: 'Zwijamy lewą stronę wzorem na kwadrat różnicy'
    why: 'Tożsamość $(a - b)^2 = a^2 - 2ab + b^2$ zachowuje równoważność ($\iff$).'
  - eq: '(a - b)^2 \ge 0'
    op: 'Oceniamy prawdziwość otrzymanej nierówności i warunek równości'
    why: 'Kwadrat liczby rzeczywistej $(a - b)^2$ jest nieujemny dla każdych $a, b > 0$, a równość zachodzi dokładnie wtedy, gdy $a = b$.'
final: '\begin{gathered}(a - b)^2 \ge 0 \\ \iff (a + b)\left(\frac{1}{a} + \frac{1}{b}\right) \ge 4 \quad (a, b > 0)\end{gathered}'
result: 'Skoro wszystkie przekształcenia były równoważne przy założeniach $a > 0$ i $b > 0$, udowodniliśmy nierówność $(a + b)\left(\frac{1}{a} + \frac{1}{b}\right) \ge 4$.'
```

## Sprawdź się

```quiz
title: Sprawdź, czy pewnie przeprowadzasz dowody nierówności
questions:
  - question: 'Uczeń chce udowodnić nierówność $x^2 + 4 \ge 4x$ dla wszystkich $x \in \mathbb{R}$. Podstawia kolejno $x = -2, 0, 1, 5$ i za każdym razem otrzymuje prawdę. Czy to jest poprawny dowód?'
    options:
      - text: 'Tak, ponieważ sprawdzono liczbę ujemną, zero i liczby dodatnie.'
        feedback: 'Nawet sprawdzenie liczb z różnych znaków bada tylko cztery konkretne wartości spośród nieskończenie wielu liczb rzeczywistych.'
      - text: 'Tak, pod warunkiem że sprawdzi się jeszcze liczbę ułamkową.'
        feedback: 'Żadna skończona lista przykładów liczbowych nie stanowi dowodu twierdzenia dla wszystkich $x \in \mathbb{R}$.'
      - text: 'Nie – dowód musi działać dla dowolnego $x \in \mathbb{R}$, np. przez zwinięcie $x^2 - 4x + 4 = (x - 2)^2 \ge 0$.'
        correct: true
      - text: 'Nie, ponieważ nierówność $x^2 + 4 \ge 4x$ jest fałszywa dla $x = 2$.'
        feedback: 'Dla $x = 2$ lewa strona wynosi $8$, a prawa $8$, więc nierówność nieostra $8 \ge 8$ jest jak najbardziej prawdziwa!'
    explanation: 'Przykłady liczbowe mogą tylko potwierdzić intuicję lub obalić fałszywe zdanie (kontrprzykład). Dowód zdania ogólnego wymaga przekształceń algebraicznych ważnych dla każdego $x \in \mathbb{R}$.'
  - question: 'W którym z poniższych dowodów nierówności krok „pomnóż obie strony przez $x$ bez zmiany znaku nierówności” jest przekształceniem równoważnym i w pełni poprawnym?'
    options:
      - text: 'W dowodzie z założeniem $x > 0$.'
        correct: true
      - text: 'W dowodzie z założeniem $x \neq 0$.'
        feedback: 'Gdy wiemy tylko, że $x \neq 0$, liczba $x$ może być ujemna, a mnożenie przez liczbę ujemną odwraca zwrot nierówności!'
      - text: 'W dowodzie z założeniem $x \ge 0$.'
        feedback: 'Dla $x = 0$ pomnożenie obu stron przez $x$ nie jest przekształceniem równoważnym (wszystko znika w $0 \ge 0$) – nie wolno tak dowodzić przez równoważności!'
      - text: 'W każdym dowodzie nierówności algebraicznej.'
        feedback: 'Mnożenie przez liczbę o nieznanym znaku albo równą zeru jest jednym z najczęstszych błędów w dowodach.'
    explanation: 'Tylko ścisła dodatniość $x > 0$ gwarantuje jednocześnie, że $x \neq 0$ (odwracalność kroku) oraz że zwrot nierówności pozostaje niezmieniony.'
  - question: 'Dla jakich liczb nieujemnych $a \ge 0$ i $b \ge 0$ w nierówności między średnimi $\frac{a + b}{2} \ge \sqrt{ab}$ zachodzi dokładnie znak równości?'
    options:
      - text: 'Wyłącznie wtedy, gdy $a = 1$ oraz $b = 1$.'
        feedback: 'Sprawdź $a = 5$ i $b = 5$: średnia arytmetyczna to $5$, a geometryczna to $\sqrt{25} = 5$ – równość także zachodzi!'
      - text: 'Wyłącznie wtedy, gdy $a = 0$ lub $b = 0$.'
        feedback: 'Dla $a = 0$ i $b = 4$ mamy $\frac{0 + 4}{2} = 2 > 0 = \sqrt{0}$, więc nie ma równości.'
      - text: 'Dla wszystkich liczb nieujemnych spełniających $a + b = 2$.'
        feedback: 'Dla $a = 0$ i $b = 2$ mamy $a + b = 2$, ale $\frac{2}{2} = 1 > 0 = \sqrt{0}$.'
      - text: 'Wtedy i tylko wtedy, gdy $a = b$.'
        correct: true
    explanation: 'Z dowodu $\frac{a + b}{2} - \sqrt{ab} = \frac{1}{2}(\sqrt{a} - \sqrt{b})^2$. Wyrażenie to wynosi $0$ dokładnie wtedy, gdy $\sqrt{a} = \sqrt{b}$, czyli dla liczb nieujemnych $a = b$.'
  - question: 'Jaką postać po zwinięciu do sumy kwadratów ma wyrażenie $a^2 + 2b^2 + 9 - 2ab - 6b$?'
    options:
      - text: '$(a - b)^2 + (b - 9)^2$'
        feedback: 'Po rozwinięciu $(b - 9)^2 = b^2 - 18b + 81$, co nie zgadza się z wyrazami $-6b + 9$.'
      - text: '$(a - b)^2 + (b - 3)^2$'
        correct: true
      - text: '$(a - 2b)^2 + (b - 3)^2$'
        feedback: 'Po rozwinięciu $(a - 2b)^2$ daje $-4ab + 4b^2$, co nie pasuje do wyrazów $-2ab + 2b^2$.'
      - text: '$(a - b - 3)^2$'
        feedback: 'Kwadrat $(a - b - 3)^2$ po rozwinięciu daje $a^2 + b^2 + 9 - 2ab - 6a + 6b$, co nie zgadza się z podanym wyrażeniem ani przy wyrazie $-6a$, ani przy znaku $+6b$, ani przy $b^2$.'
    explanation: 'Rozbijamy $2b^2 = b^2 + b^2$ i grupujemy: $(a^2 - 2ab + b^2) + (b^2 - 6b + 9) = (a - b)^2 + (b - 3)^2$.'
  - question: 'Dlaczego w dowodzie nierówności $a^2 + b^2 + c^2 \ge ab + bc + ca$ mnożymy obie strony przez $2$?'
    options:
      - text: 'Ponieważ bez mnożenia przez $2$ nierówność nie jest prawdziwa dla liczb ujemnych.'
        feedback: 'Mnożenie przez $2 > 0$ nie zmienia prawdziwości nierówności – to równoważny zabieg ułatwiający grupowanie.'
      - text: 'Aby usunąć ułamki z pierwiastkami.'
        feedback: 'W tej nierówności w ogóle nie występują ułamki ani pierwiastki.'
      - text: 'Aby przy wyrazach mieszanych pojawiły się dwójki ($-2ab, -2bc, -2ca$), a każdy kwadrat podwoił się i wystarczył do trzech nawiasów.'
        correct: true
      - text: 'Ponieważ inaczej nie można przenieść wyrazów na lewą stronę.'
        feedback: 'Przeniesienie wyrazów na lewo jest możliwe od razu; dopiero zwijanie do sumy kwadratów wymaga czynnika $2$.'
    explanation: 'Pomnożenie przez $2 > 0$ przekształca $a^2 + b^2 + c^2 - ab - bc - ca \ge 0$ w $(a - b)^2 + (b - c)^2 + (c - a)^2 \ge 0$.'
```

## Podsumowanie

```callout
kind: zapamietaj
title: Podsumowanie – jak budować bezbłędne dowody nierówności
text: |
  - **Metoda różnicy:** zamiast porównywać $A$ i $B$, przekształcaj $A \ge B \iff A - B \ge 0$ i zwijaj lewą stronę do kwadratu lub sumy kwadratów ($W_1^2 + \dots + W_k^2 \ge 0$).
  - **Kierunek logiki:** gdy startujesz od tezy, każdy krok musi być **równoważny ($\iff$)**; nigdy nie mnóż nierówności przez zero ani przez wyrażenie o nieznanym znaku.
  - **Kluczowe nierówności klasyczne:** $a^2 + b^2 \ge 2ab$ dla $a, b \in \mathbb{R}$, średnia arytmetyczna i geometryczna $\frac{a + b}{2} \ge \sqrt{ab}$ dla $a, b \ge 0$, $x + \frac{1}{x} \ge 2$ dla $x > 0$ oraz $a^2 + b^2 + c^2 \ge ab + bc + ca$ dla $a, b, c \in \mathbb{R}$.
  - **Warunek równości:** suma kwadratów wynosi zero wtedy i tylko wtedy, gdy **każdy** ze składników pod kwadratem jednocześnie wynosi zero.
```
