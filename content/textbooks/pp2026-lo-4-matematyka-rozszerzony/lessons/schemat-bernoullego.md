---
title: 'Schemat Bernoullego: k sukcesów w n niezależnych próbach'
requirements: ["XII.2"]
minutes: 45
status: szkic
goals:
  - rozpoznasz schemat Bernoullego i sprawdzisz, czy spełnione są jego założenia,
  - wyprowadzisz wzór na prawdopodobieństwo $k$ sukcesów w $n$ próbach z drzewa i kombinacji,
  - obliczysz prawdopodobieństwo zdarzeń „dokładnie”, „co najmniej” i „co najwyżej $k$ sukcesów”,
  - wykorzystasz zdarzenie przeciwne, gdy bezpośrednie liczenie wymaga wielu składników.
keywords: [schemat Bernoullego, próba Bernoullego, sukces, porażka, niezależność, symbol Newtona, zdarzenie przeciwne]
---

## Test na chybił trafił

Test ma $4$ pytania zamknięte, każde z czterema odpowiedziami, z których jedna jest poprawna. Ktoś nie przygotował się i zaznacza odpowiedzi losowo. Jaka jest szansa, że trafi **dokładnie dwie** poprawne? A **co najmniej jedną**?

Każde pytanie to osobna, taka sama próba: trafienie z prawdopodobieństwem $\frac{1}{4}$, pudło z prawdopodobieństwem $\frac{3}{4}$. Wynik jednego pytania nie wpływa na inne. Takie powtarzane próby mają własną nazwę i własny wzór.

```callout
kind: wskazowka
title: Na czym się opieramy
text: 'Potrzebne będą symbol Newtona $\binom{n}{k}$ i mnożenie prawdopodobieństw zdarzeń niezależnych. Przypomnisz je sobie w lekcjach [Kombinatoryka: strategie zliczania i symbol Newtona](/lekcja/pp2026-lo-4-matematyka-rozszerzony/kombinatoryka-strategie-zliczania-i-symbol-newtona) oraz [Prawdopodobieństwo warunkowe i niezależność zdarzeń](/lekcja/pp2026-lo-4-matematyka-rozszerzony/prawdopodobienstwo-warunkowe-i-niezaleznosc).'
```

## Próba Bernoullego i schemat Bernoullego

```callout
kind: definicja
title: Próba i schemat Bernoullego
text: |
  **Próba Bernoullego** to doświadczenie o dwóch możliwych wynikach: **sukces** z prawdopodobieństwem $p$ i **porażka** z prawdopodobieństwem $q = 1 - p$.

  **Schemat Bernoullego** to $n$ **niezależnych** powtórzeń tej samej próby Bernoullego – z tym samym $p$ w każdym powtórzeniu. Liczbę sukcesów w $n$ próbach oznaczamy $S_n$.
```

„Sukces” to tylko nazwa wyniku, który liczymy – może nim być trafienie, szóstka na kostce albo wadliwa żarówka. Ważne są dwa założenia: próby są niezależne, a $p$ się nie zmienia.

## Skąd wzór

Zacznij od drzewa. Każde rozgałęzienie to jedna próba: w lewo sukces ($p$), w prawo porażka ($q$). Ścieżka od góry do liścia to jeden możliwy przebieg wszystkich prób.

```scene
model: matematyka/schemat-bernoullego
title: Drzewo prób i liczba sukcesów
caption: 'Suwakami ustawiasz liczbę prób n i liczbę sukcesów k. Podświetlone ścieżki mają tyle sukcesów, ile wybrano. Słupki pokazują prawdopodobieństwo każdej liczby sukcesów – kliknij słupek, żeby go wybrać.'
height: 520
params: { n: 2, k: 1, p: "1/4", zakres: dokladnie, nazwy: "trafienie;pudło" }
controls:
  - { id: n, label: 'Liczba prób n', type: slider, min: 1, max: 10, step: 1, value: 2 }
  - { id: k, label: 'Liczba sukcesów k', type: slider, min: 0, max: 10, step: 1, value: 1 }
  - id: zakres
    label: Zdarzenie
    type: choice
    value: dokladnie
    options: [{ value: dokladnie, label: 'dokładnie k' }, { value: co-najmniej, label: 'co najmniej k' }, { value: co-najwyzej, label: 'co najwyżej k' }]
steps:
  - title: Dwa pytania
    text: 'Dwa pytania, jedno trafienie. Pasują dwie ścieżki: trafienie–pudło i pudło–trafienie. Każda ma prawdopodobieństwo $\frac{1}{4} \cdot \frac{3}{4}$, bo próby są niezależne.'
    focus: sciezki
    state: { n: 2, k: 1, zakres: dokladnie }
  - title: Trzy pytania
    text: 'Dwa trafienia w trzech pytaniach – trzy ścieżki. Każda zawiera dwa razy $p$ i raz $q$, więc ma to samo prawdopodobieństwo $p^2q$.'
    focus: sciezki
    state: { n: 3, k: 2, zakres: dokladnie }
  - title: Ile jest ścieżek?
    text: 'Ścieżka z $k$ sukcesami to wybór, **które** $k$ z $n$ prób kończy się sukcesem. Takich wyborów jest $\binom{n}{k}$. Dla czterech pytań i dwóch trafień: $\binom{4}{2} = 6$.'
    focus: drzewo
    state: { n: 4, k: 2, zakres: dokladnie }
  - title: Wzór
    text: 'Liczba ścieżek razy prawdopodobieństwo jednej ścieżki: $\binom{4}{2} \cdot \left(\frac{1}{4}\right)^2 \cdot \left(\frac{3}{4}\right)^2 = \frac{27}{128} \approx 0{,}21$.'
    focus: wzor
    state: { n: 4, k: 2, zakres: dokladnie }
  - title: Co najmniej jedno trafienie
    text: 'Podświetlone są wszystkie ścieżki oprócz jednej – samych pudeł. Łatwiej odjąć ją od całości: $1 - \left(\frac{3}{4}\right)^4 = \frac{175}{256} \approx 0{,}68$.'
    focus: slupki
    state: { n: 4, k: 1, zakres: co-najmniej }
  - title: Dziesięć pytań
    text: 'Drzewo miałoby $1024$ ścieżki – zostaje wzór. Słupki pokazują, jak rozkładają się szanse dla $0, 1, \ldots, 10$ trafień.'
    focus: slupki
    state: { n: 10, k: 2, zakres: dokladnie }
  - title: Twoja kolej
    text: 'Przy dziesięciu pytaniach klikaj słupki. Ile trafień jest najbardziej prawdopodobne? Czy to zgadza się z intuicją, że średnio trafia się co czwarte pytanie?'
    state: { n: 10, k: 0, zakres: dokladnie }
parts:
  - id: drzewo
    name: Drzewo prób
    text: 'Każde piętro to jedna próba: w lewo sukces, w prawo porażka.'
  - id: sciezki
    name: Ścieżki z k sukcesami
    text: 'Wszystkie mają to samo prawdopodobieństwo $p^kq^{n-k}$. Liczba pod liściem to liczba sukcesów na ścieżce.'
  - id: slupki
    name: Rozkład liczby sukcesów
    text: 'Prawdopodobieństwo każdej liczby sukcesów od $0$ do $n$. Wszystkie słupki razem dają $1$.'
  - id: wzor
    name: Wzór z liczbami
    text: 'Liczba ścieżek razy prawdopodobieństwo jednej ścieżki – dokładnie i w przybliżeniu.'
```

```callout
kind: definicja
title: Wzór Bernoullego
text: |
  W schemacie Bernoullego z $n$ próbami i prawdopodobieństwem sukcesu $p$ prawdopodobieństwo dokładnie $k$ sukcesów ($k = 0, 1, \ldots, n$) wynosi:

  $$
  P(S_n = k) = \binom{n}{k} p^k q^{n - k}, \qquad q = 1 - p
  $$
```

```steps
title: Dlaczego właśnie tak
steps:
  - text: 'Weź jedną ustaloną ścieżkę z $k$ sukcesami, np. najpierw $k$ sukcesów, potem $n - k$ porażek.'
  - text: 'Próby są niezależne, więc prawdopodobieństwo całej ścieżki to iloczyn: $k$ razy $p$ i $n - k$ razy $q$, czyli $p^k q^{n-k}$.'
  - text: 'Każda inna ścieżka z $k$ sukcesami ma te same czynniki, tylko w innej kolejności – i ten sam iloczyn.'
  - text: 'Różnych ścieżek z $k$ sukcesami jest tyle, ile sposobów wyboru $k$ prób spośród $n$: $\binom{n}{k}$.'
  - title: Wniosek
    text: 'Ścieżki to zdarzenia rozłączne, więc ich prawdopodobieństwa dodajemy: $\binom{n}{k}$ razy $p^kq^{n-k}$.'
done: Rozumiem
```

## Przykłady

```derivation
title: Przykład 1 – dwie szóstki w pięciu rzutach
task: 'P(S_5 = 2), \quad p = \frac{1}{6}'
idea: 'Pięć rzutów kostką to pięć niezależnych prób. Sukces to szóstka: $p = \frac{1}{6}$, $q = \frac{5}{6}$.'
steps:
  - eq: 'P(S_5 = 2) = \binom{5}{2} \cdot \left(\frac{1}{6}\right)^2 \cdot \left(\frac{5}{6}\right)^3'
    op: 'Liczymy: $\binom{5}{2} = 10$'
  - eq: '= 10 \cdot \frac{1}{36} \cdot \frac{125}{216} = \frac{1250}{7776}'
    op: 'Skracamy przez $2$'
  - eq: '= \frac{625}{3888}'
final: 'P(S_5 = 2) = \frac{625}{3888} \approx 0{,}16'
```

```derivation
title: Przykład 2 – zakład kawalera de Méré
intro: 'W XVII wieku francuski hazardzista, kawaler de Méré, zakładał się, że w czterech rzutach kostką wypadnie co najmniej jedna szóstka. Czy ten zakład był korzystny?'
task: 'P(S_4 \ge 1), \quad p = \frac{1}{6}'
idea: '„Co najmniej jedna” to cztery przypadki: $1, 2, 3$ albo $4$ szóstki. Zdarzenie przeciwne to tylko jeden przypadek: zero szóstek.'
steps:
  - eq: 'P(S_4 \ge 1) = 1 - P(S_4 = 0)'
    op: 'Zero sukcesów: $\binom{4}{0} = 1$ i same porażki'
  - eq: '= 1 - \left(\frac{5}{6}\right)^4 = 1 - \frac{625}{1296}'
  - eq: '= \frac{671}{1296}'
final: 'P(S_4 \ge 1) = \frac{671}{1296} \approx 0{,}52'
result: 'Prawdopodobieństwo jest trochę większe od $\frac{1}{2}$ – zakład był korzystny dla de Méré, ale tylko nieznacznie.'
```

```callout
kind: zapamietaj
title: Co najmniej i co najwyżej
text: |
  - $P(S_n \ge 1) = 1 - q^n$ – zawsze przez zdarzenie przeciwne.
  - $P(S_n \ge k)$ i $P(S_n \le k)$ to sumy kilku wyrazów $P(S_n = j)$. Gdy składników jest dużo, policz zdarzenie przeciwne: $P(S_n \ge k) = 1 - P(S_n \le k - 1)$.
```

```callout
kind: uwaga
title: Kiedy to NIE jest schemat Bernoullego
text: 'Losujesz trzy kule **bez zwracania** z urny z $2$ białymi i $3$ czarnymi kulami. Szansa na białą kulę w drugim losowaniu zależy od wyniku pierwszego – próby nie są niezależne, a $p$ się zmienia. Wzoru Bernoullego tu nie stosujemy. Gdy losujemy **ze zwracaniem**, warunki są spełnione.'
```

## Ćwiczenia

```reveal
title: Zadanie 1 – trzy orły
prompt: 'Rzucamy $6$ razy symetryczną monetą. Oblicz prawdopodobieństwo, że orzeł wypadnie dokładnie $3$ razy.'
idea: 'Sześć niezależnych prób z $p = q = \frac{1}{2}$. Każda ścieżka ma prawdopodobieństwo $\left(\frac{1}{2}\right)^6$.'
steps:
  - eq: 'P(S_6 = 3) = \binom{6}{3} \cdot \left(\frac{1}{2}\right)^3 \cdot \left(\frac{1}{2}\right)^3'
    op: '$\binom{6}{3} = 20$'
  - eq: '= \frac{20}{64}'
final: 'P(S_6 = 3) = \frac{5}{16}'
```

```reveal
title: Zadanie 2 – strzelec
prompt: 'Strzelec trafia do celu z prawdopodobieństwem $0{,}8$, niezależnie przy każdym strzale. Oddaje $5$ strzałów. Oblicz prawdopodobieństwo, że trafi co najmniej $4$ razy.'
hint: '„Co najmniej $4$” to $4$ albo $5$ trafień.'
idea: 'Dodajemy dwa przypadki: dokładnie $4$ i dokładnie $5$ trafień; $p = 0{,}8$, $q = 0{,}2$.'
steps:
  - eq: 'P(S_5 = 4) = \binom{5}{4} \cdot 0{,}8^4 \cdot 0{,}2 = 5 \cdot 0{,}4096 \cdot 0{,}2 = 0{,}4096'
    op: 'Pięć trafień'
  - eq: 'P(S_5 = 5) = 0{,}8^5 = 0{,}32768'
    op: 'Dodajemy'
  - eq: '0{,}4096 + 0{,}32768 = 0{,}73728'
final: 'P(S_5 \ge 4) = 0{,}73728'
```

```reveal
title: Zadanie 3 – ile rzutów?
prompt: 'Ile co najmniej razy trzeba rzucić kostką, aby prawdopodobieństwo wyrzucenia co najmniej jednej szóstki było większe od $0{,}9$?'
hint: 'Zapisz $P(S_n \ge 1)$ przez zdarzenie przeciwne.'
idea: 'Szukamy najmniejszego $n$, dla którego $1 - \left(\frac{5}{6}\right)^n > 0{,}9$, czyli $\left(\frac{5}{6}\right)^n < 0{,}1$. Logarytmujemy obie strony.'
steps:
  - eq: 'n \cdot \log\frac{5}{6} < \log 0{,}1'
    op: 'Dzielimy przez $\log\frac{5}{6}$ – liczbę ujemną, więc znak się odwraca'
    why: '$\frac{5}{6} < 1$, więc $\log\frac{5}{6} < 0$.'
  - eq: 'n > \frac{\log 0{,}1}{\log \frac{5}{6}} \approx 12{,}6'
    op: 'Sprawdzamy sąsiednie liczby całkowite'
  - eq: '\left(\frac{5}{6}\right)^{12} \approx 0{,}112, \qquad \left(\frac{5}{6}\right)^{13} \approx 0{,}093'
final: 'n = 13'
result: 'Dopiero przy $13$ rzutach szansa na co najmniej jedną szóstkę przekracza $90\%$.'
```

## Sprawdź się

```quiz
title: Schemat Bernoullego
questions:
  - question: 'Które doświadczenie jest schematem Bernoullego?'
    options:
      - text: '$10$ rzutów kostką; sukces – wyrzucenie szóstki'
        correct: true
        feedback: 'Rzuty są niezależne, a $p = \frac{1}{6}$ w każdym rzucie.'
      - text: 'losowanie $3$ kart z talii bez zwracania; sukces – as'
        feedback: 'Bez zwracania szansa na asa zmienia się po każdym losowaniu.'
      - text: 'jeden rzut monetą'
        feedback: 'To pojedyncza próba Bernoullego. Schemat to $n$ jej powtórzeń.'
  - question: 'Moneta symetryczna, $3$ rzuty. Jakie jest prawdopodobieństwo dokładnie jednego orła?'
    options:
      - text: '$\frac{3}{8}$'
        correct: true
        feedback: '$\binom{3}{1} \cdot \left(\frac{1}{2}\right)^3 = \frac{3}{8}$.'
      - text: '$\frac{1}{8}$'
        feedback: 'To prawdopodobieństwo jednej ścieżki. Ścieżek z jednym orłem są trzy.'
      - text: '$\frac{1}{3}$'
        feedback: 'Liczba orłów od $0$ do $3$ to cztery wyniki, ale nie są jednakowo prawdopodobne.'
  - question: 'Ile ścieżek drzewa dla $5$ prób ma dokładnie $2$ sukcesy?'
    options:
      - text: '$10$'
        correct: true
        feedback: '$\binom{5}{2} = 10$ – tyle jest sposobów wyboru dwóch prób spośród pięciu.'
      - text: '$5$'
        feedback: 'Pięć ścieżek ma jeden sukces: $\binom{5}{1} = 5$. Dla dwóch sukcesów wybierasz dwie próby.'
      - text: '$32$'
        feedback: '$32 = 2^5$ to liczba wszystkich ścieżek.'
  - question: 'Prawdopodobieństwo co najmniej jednego sukcesu w $n$ próbach to:'
    options:
      - text: '$1 - q^n$'
        correct: true
        feedback: 'Zdarzenie przeciwne to same porażki – prawdopodobieństwo $q^n$.'
      - text: '$n \cdot p$'
        feedback: 'Dla dużych $n$ to wyrażenie przekracza $1$, więc nie może być prawdopodobieństwem.'
      - text: '$p^n$'
        feedback: 'To prawdopodobieństwo, że **wszystkie** próby kończą się sukcesem.'
  - question: 'Dla $p = 0{,}1$ i $n = 2$ prawdopodobieństwo dwóch sukcesów wynosi:'
    options:
      - text: '$0{,}01$'
        correct: true
        feedback: '$\binom{2}{2} \cdot 0{,}1^2 \cdot 0{,}9^0 = 0{,}01$.'
      - text: '$0{,}2$'
        feedback: 'Prawdopodobieństwa niezależnych prób mnożymy, a nie dodajemy.'
      - text: '$0{,}18$'
        feedback: 'To prawdopodobieństwo dokładnie jednego sukcesu: $2 \cdot 0{,}1 \cdot 0{,}9$.'
```

## Podsumowanie

- Schemat Bernoullego to $n$ niezależnych powtórzeń próby o dwóch wynikach, z tym samym prawdopodobieństwem sukcesu $p$.
- Każda ścieżka z $k$ sukcesami ma prawdopodobieństwo $p^kq^{n-k}$, a takich ścieżek jest $\binom{n}{k}$.
- Wzór: $P(S_n = k) = \binom{n}{k} p^k q^{n-k}$.
- „Co najmniej” i „co najwyżej” to sumy wyrazów; często szybciej policzyć zdarzenie przeciwne, np. $P(S_n \ge 1) = 1 - q^n$.
- Losowanie bez zwracania nie jest schematem Bernoullego – próby nie są niezależne.
