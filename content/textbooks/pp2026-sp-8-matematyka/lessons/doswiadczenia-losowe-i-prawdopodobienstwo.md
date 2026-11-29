---
title: "Doświadczenia losowe i prawdopodobieństwo: rzut kostką, monetą i kule"
requirements: ["kl7-8.4.6"]
minutes: 45
status: szkic
goals:
  - 'zrozumiesz, czym jest doświadczenie losowe, wynik elementarny, zdarzenie losowe oraz kiedy wyniki są równie prawdopodobne,'
  - 'obliczysz prawdopodobieństwo zdarzenia ze wzoru P(A) = m/n dla rzutu monetą, kostką oraz losowania kuli z urny,'
  - 'rozpoznasz zdarzenie pewne, niemożliwe i dopełniające oraz obalisz słynny błąd hazardzisty.'
keywords: [prawdopodobieństwo, doświadczenie losowe, wynik elementarny, zdarzenie pewne, zdarzenie niemożliwe, zdarzenie dopełniające, błąd hazardzisty]
---

## Szóstka na start i rzut monetą przed meczem

Znasz ten moment w grze planszowej, kiedy musisz wyrzucić szóstkę, żeby wyjść pionkiem z bazy? Albo chwilę przed meczem piłki nożnej, gdy sędzia podrzuca monetę, żeby rozstrzygnąć, kto zaczyna?

Przed rzutem **nie wiemy**, co wypadnie – ale doskonale wiemy, **co w ogóle może wypaść** (na monecie orzeł albo reszka, na kostce liczba od 1 do 6). Co więcej, czujemy intuicyjnie, że wyrzucenie liczby parzystej na kostce jest o wiele łatwiejsze niż trafienie samej szóstki.

Matematyka potrafi tę intuicję zamienić w dokładną liczbę – **prawdopodobieństwo**. Zamiast mówić nieprecyzyjnie „raczej małe szanse” albo „całkiem prawdopodobne”, powiemy dokładnie: $\frac{1}{6}$, $\frac{1}{2}$ albo $75\%$.

## Elementarne pojęcia od zera: co tu właściwie znaczy każde słowo?

Zanim zapiszemy pierwszy wzór, rozłóżmy cztery słowa, które będą pojawiać się w każdym zadaniu z tego działu:

1. **Doświadczenie losowe** – to czynność (np. rzut monetą, rzut kostką, wylosowanie kuli z zamkniętego pudełka), którą można powtarzać w tych samych warunkach, znamy zbiór wszystkich możliwych rezultatów, ale przed próbą nie umiemy przewidzieć dokładnego wyniku.
2. **Wynik elementarny** – pojedynczy, niepodzielny rezultat doświadczenia. W rzucie kostką jest $6$ wyników elementarnych: $1, 2, 3, 4, 5, 6$.
3. **Zdarzenie losowe** – zbiór wybranych wyników, o których pytamy. Zdarzenia oznaczamy wielkimi literami, np. $A$ – „wypadła liczba parzysta”. Zdarzeniu $A$ **sprzyjają** trzy wyniki elementarne: $2$, $4$ i $6$.
4. **Wyniki równie prawdopodobne** – żaden z pojedynczych wyników nie jest faworyzowany. Symetryczna moneta, dobrze wyważona sześcienna kostka albo identyczne w dotyku, dokładnie wymieszane kule w urnie dają każdemu wynikowi taką samą szansę.

```callout
kind: uwaga
title: Nie zawsze wyniki są równie prawdopodobne!
text: 'Jeśli rzucasz pinezką, to może ona upaść ostrzem do góry albo na bok – są dwa wyniki, ale **nie mają** po $50\%$ szans! Tak samo na kole fortuny, w którym pole „wygrana” zajmuje ćwiartkę tarczy, a pole „przegrana” trzy ćwiartki. Klasyczny wzór na prawdopodobieństwo działa wyłącznie wtedy, gdy wszystkie pojedyncze wyniki elementarne mają **jednakową szansę**.'
```

## Klasyczny wzór na prawdopodobieństwo i skala od 0 do 1

Jeśli w doświadczeniu losowym jest $n$ **równie prawdopodobnych** wyników elementarnych, a spośród nich $m$ wyników sprzyja zdarzeniu $A$, to prawdopodobieństwo zdarzenia $A$ wynosi po prostu:

$$P(A) = \frac{m}{n}$$

Czyli: **ile wyników nam pasuje**, podzielone przez **ile jest wszystkich możliwych wyników**.

Ponieważ liczba pasujących wyników $m$ nie może być ujemna ani większa od wszystkich wyników $n$ (zawsze $0 \le m \le n$), prawdopodobieństwo każdego zdarzenia mieści się zawsze między $0$ a $1$:

$$0 \le P(A) \le 1$$

Prawdopodobieństwo możemy zapisywać jako ułamek zwykły (najlepiej skrócony!), ułamek dziesiętny albo procent – na przykład $\frac{1}{4} = 0{,}25 = 25\%$.

| Rodzaj zdarzenia | Wartość P(A) | Co to znaczy? | Przykład (rzut kostką sześcienną) |
|---|---|---|---|
| **Zdarzenie niemożliwe** | $P(A) = 0$ ($0\%$) | Nie może się nigdy wydarzyć ($m = 0$) | Wypadnie $7$ oczek |
| **Mało prawdopodobne** | blisko $0$ | Zdarza się rzadko | Wypadnie $6$ oczek ($P = \frac{1}{6} \approx 16{,}7\%$) |
| **Szanse pół na pół** | $P(A) = \frac{1}{2} = 0{,}5$ ($50\%$) | Tyle samo wyników za, co przeciw | Wypadnie liczba parzysta ($P = \frac{3}{6} = \frac{1}{2}$) |
| **Bardzo prawdopodobne** | blisko $1$ | Zdarza się niemal za każdym razem | Wypadnie mniej niż $6$ oczek ($P = \frac{5}{6} \approx 83{,}3\%$) |
| **Zdarzenie pewne** | $P(A) = 1$ ($100\%$) | Wydarzy się zawsze ($m = n$) | Wypadnie liczba naturalna od $1$ do $6$ |

```callout
kind: definicja
title: Zdarzenie dopełniające (przeciwne)
text: 'Zdarzenie dopełniające do zdarzenia $A$ oznaczamy przez $A^\prime$ – oznacza ono, że zdarzenie $A$ **nie zaszło**. Ponieważ albo zajdzie $A$, albo nie zajdzie $A$, ich prawdopodobieństwa sumują się do jedynki: $P(A) + P(A^\prime) = 1$, czyli $P(A^\prime) = 1 - P(A)$.'
```

Dlaczego wzór $P(A') = 1 - P(A)$ jest tak wygodny? Zobacz na przykładzie: w szkolnej loterii przygotowano **20 losów**, z czego tylko **3 są wygrywające**. Jakie jest prawdopodobieństwo, że wylosujesz los przegrywający? Zamiast liczyć wszystkie losy puste, odejmujesz od całości:

$$P(\text{przegrana}) = 1 - P(\text{wygrana}) = 1 - \frac{3}{20} = \frac{17}{20} = 0{,}85 = 85\%$$

## Moneta, kostka i urna w praktyce

### Przykład 1: Rzut symetryczną sześcienną kostką
Wszystkich równie prawdopodobnych wyników jest $n = 6$ ($\{1, 2, 3, 4, 5, 6\}$). Obliczmy prawdopodobieństwo kilku zdarzeń:

- $A$ – wypadnie liczba **pierwsza**: wśród $\{1, 2, 3, 4, 5, 6\}$ liczby pierwsze to $2, 3, 5$ (pamiętaj, że $1$ **nie jest** liczbą pierwszą!). Zatem $m = 3$ i $P(A) = \frac{3}{6} = \frac{1}{2}$.
- $B$ – wypadnie liczba **podzielna przez $3$**: sprzyjają wyniki $3$ i $6$, więc $m = 2$ i $P(B) = \frac{2}{6} = \frac{1}{3}$.
- $C$ – wypadnie liczba **większa od $2$**: sprzyjają $\{3, 4, 5, 6\}$, czyli $m = 4$ i $P(C) = \frac{4}{6} = \frac{2}{3}$.

### Przykład 2: Losowanie jednej kuli z urny
W nieprzezroczystym worku leżą jednakowe w dotyku kule: **4 czerwone**, **3 zielone** i **5 niebieskich**. Losujemy jedną kulę bez podglądania.

Najpierw liczymy wszystkie kule: $n = 4 + 3 + 5 = 12$.
- $P(\text{czerwona}) = \frac{4}{12} = \frac{1}{3}$,
- $P(\text{zielona}) = \frac{3}{12} = \frac{1}{4} = 25\%$,
- $P(\text{niebieska}) = \frac{5}{12}$,
- $P(\text{nie zielona}) = 1 - P(\text{zielona}) = 1 - \frac{1}{4} = \frac{3}{4} = 75\%$ (albo bezpośrednio: $\frac{4 + 5}{12} = \frac{9}{12} = \frac{3}{4}$),
- $P(\text{żółta}) = \frac{0}{12} = 0$ (zdarzenie niemożliwe).

Zauważ ważny szczegół: mimo że w worku są tylko 3 kolory, szanse kolorów **nie** wynoszą po $\frac{1}{3}$! Wynikiem elementarnym nie jest „kolor”, lecz **konkretna pojedyncza kula** spośród $12$ kul.

## Błąd hazardzisty: czy moneta pamięta poprzednie rzuty?

Wyobraź sobie taką scenę: rzucamy uczciwą monetą pięć razy pod rząd i za każdym razem wypada **orzeł**: O, O, O, O, O. Zaraz nastąpi szósty rzut.

Ktoś obok mówi z pełnym przekonaniem: *„Teraz na pewno wypadnie reszka! Pięć orłów pod rząd to już za dużo – moneta musi wyrównać rachunek!”*

Czy ta osoba ma rację? **ABSOLUTNIE NIE!**

Moneta to kawałek metalu. Nie ma mózgu, notesu ani poczucia sprawiedliwości. Nie „pamięta”, że przed chwilą pięć razy spadła na orła. W szóstym rzucie szansa na reszkę wynosi nadal **dokładnie $\frac{1}{2}$** (i na orła też dokładnie $\frac{1}{2}$)!

```callout
kind: zapamietaj
title: Błąd hazardzisty – nie daj się nabrać!
text: 'Przekonanie, że po serii takich samych wyników „należy się” wreszcie wynik przeciwny, nazywamy **błędem hazardzisty**. Skąd bierze się ta pułapka? Ludzie mylą dwie zupełnie różne rzeczy: **szansę całej serii sześciu orłów z rzędu** (która z góry jest mała: $\frac{1}{64}$) z **szansą jednego kolejnego rzutu**, gdy pięć orłów już się wydarzyło (ta wynosi zawsze dokładnie $\frac{1}{2}$!).'
```

Ta sama prawda dotyczy kostki w planszówce i numerów na loterii. Jeśli przez pięć kolejek nie wypadła szóstka, to w szóstej kolejce kostka nie jest ani trochę „bardziej skłonna” wyrzucić szóstkę – szansa to wciąż dokładnie $\frac{1}{6}$.

## Ćwiczenia i małe doświadczenie do domu

```flashcards
title: Fiszki z kluczowymi pojęciami
cards:
  - { front: 'Klasyczny wzór na prawdopodobieństwo zdarzenia $A$', back: '$P(A) = \frac{m}{n}$, gdzie $m$ to liczba wyników sprzyjających, a $n$ to liczba wszystkich równie prawdopodobnych wyników.' }
  - { front: 'W jakim przedziale zawsze leży prawdopodobieństwo?', back: 'Zawsze $0 \le P(A) \le 1$ (czyli od $0\%$ do $100\%$). Liczby ujemne i większe od $1$ nigdy nie mogą być prawdopodobieństwem!' }
  - { front: 'Zdarzenie pewne a zdarzenie niemożliwe', back: 'Zdarzenie pewne zachodzi zawsze ($P = 1$). Zdarzenie niemożliwe nie zachodzi nigdy ($P = 0$).' }
  - { front: 'Wzór na prawdopodobieństwo zdarzenia dopełniającego $A^\prime$', back: '$P(A^\prime) = 1 - P(A)$. Przydaje się zwłaszcza przy pytaniach typu „nie wypadnie...” albo „co najmniej jeden...”.' }
  - { front: 'Na czym polega błąd hazardzisty?', back: 'Na fałszywym przekonaniu, że po serii np. samych orłów rośnie szansa na reszkę w kolejnym rzucie. Moneta nie ma pamięci – w każdym rzucie szansa wynosi nadal $\frac{1}{2}$.' }
```

```order
task: 'Ułóż zdarzenia od NAJMNIEJSZEGO do NAJWIĘKSZEGO prawdopodobieństwa:'
items:
  - 'Wyrzucenie 8 oczek na sześciennej kostce'
  - 'Wylosowanie 1 losu wygrywającego spośród 20 losów'
  - 'Wyrzucenie szóstki na sześciennej kostce'
  - 'Wyrzucenie orła w rzucie symetryczną monetą'
  - 'Wyrzucenie liczby oczek mniejszej od 6 na kostce'
  - 'Wyrzucenie liczby od 1 do 6 na sześciennej kostce'
```

```reveal
title: Zadanie 1 – karteczki z numerami od 1 do 20
prompt: 'W kapeluszu znajduje się 20 karteczek z liczbami naturalnymi od $1$ do $20$. Losujemy jedną karteczkę. Oblicz prawdopodobieństwo, że wylosowana liczba: (a) jest podzielna przez $4$, (b) NIE jest podzielna przez $4$, (c) jest liczbą dwucyfrową.'
hint: 'Wypisz wielokrotności czwórki do 20, a w podpunkcie (b) użyj zdarzenia dopełniającego. W (c) pamiętaj, że 10 jest już liczbą dwucyfrową!'
answer: |
  Wszystkich równie prawdopodobnych wyników jest $n = 20$.
  - **(a) Podzielna przez $4$:** sprzyjają liczby $\{4, 8, 12, 16, 20\}$, czyli $m = 5$. Zatem $P(A) = \frac{5}{20} = \frac{1}{4} = 25\%$.
  - **(b) Niepodzielna przez $4$:** to zdarzenie dopełniające $A'$! Zatem $P(A') = 1 - \frac{1}{4} = \frac{3}{4} = 75\%$.
  - **(c) Dwucyfrowa:** liczby jednocyfrowe to liczby od $1$ do $9$ (jest ich $9$), więc dwucyfrowych (od $10$ do $20$) jest $20 - 9 = 11$. Zatem $P(C) = \frac{11}{20} = 0{,}55 = 55\%$.
```

```reveal
title: Zadanie 2 – zagadkowa zawartość pudełka (zadanie odwrotne)
prompt: 'W pudełku jest **6 kul białych** i pewna liczba kul czarnych. Prawdopodobieństwo wylosowania kuli białej wynosi $\frac{2}{5}$. Ile kul czarnych znajduje się w pudełku?'
hint: 'Oznacz liczbę kul czarnych przez $x$. Wtedy wszystkich kul jest $6 + x$, więc $\frac{6}{6 + x} = \frac{2}{5}$.'
answer: |
  Niech $x$ oznacza liczbę kul czarnych. Wszystkich kul jest $6 + x$. Układamy równanie: $\frac{6}{6 + x} = \frac{2}{5}$.

  Możemy rozszerzyć prawy ułamek tak, by liczniki były równe: $\frac{2}{5} = \frac{6}{15}$ (albo pomnożyć na krzyż: $30 = 2(6 + x)$).
  Zatem wszystkich kul jest $15$, czyli liczba kul czarnych to $x = 15 - 6 = 9$.

  **Sprawdzenie:** $\frac{6}{6 + 9} = \frac{6}{15} = \frac{2}{5}$. Zgadza się!
```

```reveal
title: Doświadczenie do domu – 30 rzutów monetą
prompt: 'Weź zwykłą monetę i wykonaj **30 rzutów**, zapisując kolejno `O` (orzeł) lub `R` (reszka). Oblicz udział orłów (liczbę orłów podzieloną przez $30$). Czy wyszło dokładnie $15$ orłów? A jaka najdłuższa seria tych samych wyników się pojawiła?'
hint: 'Nie zdziw się, jeśli dostaniesz np. 13 albo 17 orłów – to zupełnie normalne wahania losowe!'
answer: |
  W 30 rzutach wynik nie musi wynosić dokładnie $15$ orłów (bardzo często wypada od $12$ do $18$). Im **więcej** rzutów wykonamy (np. 300 albo 3000), tym bliżej teoretycznego $0{,}5$ znajdzie się udział orłów. Co ciekawe, w serii 30 losowych rzutów niemal zawsze pojawia się ciąg co najmniej 4 takich samych wyników pod rząd – prawdziwa losowość wcale nie układa się równiutko na przemian `O, R, O, R`!
```

## Sprawdź się

```quiz
title: 'Sprawdź się: prawdopodobieństwo klasyczne'
questions:
  - question: 'Która z poniższych liczb NIE może być prawdopodobieństwem żadnego zdarzenia losowego?'
    options:
      - text: '$\frac{5}{4}$'
        correct: true
      - text: '$0$'
        feedback: 'Zero to prawdopodobieństwo zdarzenia niemożliwego – jak najbardziej poprawne!'
      - text: '$1$'
        feedback: 'Jedynka to prawdopodobieństwo zdarzenia pewnego – jak najbardziej poprawne!'
      - text: '$0{,}01$'
        feedback: 'Liczba $0{,}01$ (czyli $1\%$) leży między $0$ a $1$, więc może być prawdopodobieństwem.'
    explanation: 'Prawdopodobieństwo zawsze spełnia warunek $0 \le P(A) \le 1$. Ułamek $\frac{5}{4} = 1{,}25$ jest większy od $1$, więc nie może być prawdopodobieństwem.'
  - question: 'W urnie jest 5 kul czerwonych, 4 niebieskie i 6 zielonych. Losujemy jedną kulę. Jakie jest prawdopodobieństwo, że wylosowana kula NIE jest niebieska?'
    options:
      - text: '$\frac{11}{15}$'
        correct: true
      - text: '$\frac{4}{15}$'
        feedback: 'To prawdopodobieństwo wylosowania kuli niebieskiej, a pytanie dotyczy kuli, która NIE jest niebieska.'
      - text: '$\frac{2}{3}$'
        feedback: 'Policz jeszcze raz wszystkie kule: $5 + 4 + 6 = 15$, a kul innych niż niebieskie jest $5 + 6 = 11$.'
      - text: '$\frac{11}{14}$'
        feedback: 'Wszystkich kul w urnie jest $5 + 4 + 6 = 15$, nie $14$.'
    explanation: 'Wszystkich kul jest $15$, z czego $4$ są niebieskie. Z wzoru na zdarzenie dopełniające: $P(\text{nie niebieska}) = 1 - \frac{4}{15} = \frac{11}{15}$.'
  - question: 'Rzucamy raz symetryczną sześcienną kostką. Jakie jest prawdopodobieństwo wyrzucenia liczby będącej dzielnikiem liczby 6?'
    options:
      - text: '$\frac{2}{3}$'
        correct: true
      - text: '$\frac{1}{2}$'
        feedback: 'Czy wszystkie dzielniki liczby 6 zostały policzone? Pamiętaj o $1$ i o samej liczbie $6$!'
      - text: '$\frac{1}{3}$'
        feedback: 'Dzielniki liczby 6 to $1, 2, 3$ oraz $6$ – aż cztery wyniki z sześciu.'
      - text: '$\frac{5}{6}$'
        feedback: 'Liczby $4$ i $5$ nie dzielą liczby $6$ bez reszty.'
    explanation: 'Dzielnikami liczby $6$ na kostce są $1, 2, 3$ i $6$, czyli $4$ wyniki z $6$. Zatem $P = \frac{4}{6} = \frac{2}{3}$.'
  - question: 'Uczciwą kostką rzucono trzy razy i za każdym razem wypadła szóstka. Jakie jest prawdopodobieństwo wyrzucenia szóstki w czwartym rzucie?'
    options:
      - text: 'Dokładnie $\frac{1}{6}$'
        correct: true
      - text: 'Mniejsze niż $\frac{1}{6}$, bo szóstki się już wyczerpały'
        feedback: 'To właśnie błąd hazardzisty! Kostka nie ma pamięci i nie „wyczerpuje” wyników.'
      - text: 'Większe niż $\frac{1}{6}$, bo mamy szczęśliwą passę'
        feedback: 'Kostka nie wie o żadnej passie – każdy rzut zaczyna się od zera.'
      - text: '$\frac{1}{216}$'
        feedback: 'To byłaby szansa na trzy szóstki pod rząd z góry, a my pytamy wyłącznie o pojedynczy czwarty rzut.'
    explanation: 'Kostka nie pamięta wcześniejszych rzutów. W czwartym rzucie nadal każdy z 6 wyników ma taką samą szansę $\frac{1}{6}$.'
  - question: 'Zdarzenie $A$ ma prawdopodobieństwo $P(A) = 0{,}35$. Ile wynosi prawdopodobieństwo zdarzenia dopełniającego $A^\prime$?'
    options:
      - text: '$0{,}65$'
        correct: true
      - text: '$0{,}35$'
        feedback: 'Suma $P(A) + P(A^\prime)$ musi wynosić $1$, a $0{,}35 + 0{,}35 = 0{,}70$.'
      - text: '$0{,}75$'
        feedback: 'Sprawdź odejmowanie: $1 - 0{,}35 = 0{,}65$.'
      - text: '$1{,}35$'
        feedback: 'Prawdopodobieństwo nigdy nie może przekroczyć $1$!'
    explanation: 'Ze wzoru na zdarzenie dopełniające: $P(A^\prime) = 1 - P(A) = 1 - 0{,}35 = 0{,}65$.'
```

## Podsumowanie

- W doświadczeniu losowym o $n$ **równie prawdopodobnych** wynikach prawdopodobieństwo zdarzenia $A$ (któremu sprzyja $m$ wyników) obliczamy ze wzoru $P(A) = \frac{m}{n}$.
- Prawdopodobieństwo zawsze leży w przedziale od $0$ do $1$: dla **zdarzenia niemożliwego** wynosi $0$, a dla **zdarzenia pewnego** wynosi $1$.
- **Zdarzenie dopełniające** $A'$ („$A$ nie zachodzi”) ma prawdopodobieństwo $P(A') = 1 - P(A)$ – często pozwala policzyć trudne zadanie w jednej linijce.
- Losując kulę z urny, liczymy konkretne **kule**, a nie liczbę kolorów!
- **Moneta i kostka nie mają pamięci** – poprzednie rzuty nie zmieniają szans w kolejnym rzucie (unikanie **błędu hazardzisty**).
