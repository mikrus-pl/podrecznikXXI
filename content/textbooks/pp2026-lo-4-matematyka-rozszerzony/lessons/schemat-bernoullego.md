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

Test ma $4$ pytania zamknięte, a każde z nich daje cztery odpowiedzi, z których dokładnie jedna jest poprawna. Jeśli zaznaczasz odpowiedzi losowo, jaka jest szansa, że trafisz **dokładnie dwie** poprawne odpowiedzi, a jaka – że **co najmniej jedną**?

Ten sam schemat powtarza się wszędzie wokół nas: w kontroli jakości wadliwych części w fabryce, badaniach skuteczności leków, testach A/B w internecie oraz zadaniach maturalnych. Każde pytanie to osobna, identyczna próba – trafienie ma szansę $\frac{1}{4}$, pudło $\frac{3}{4}$, a wynik jednej próby nie wpływa na kolejne. Gdy prób jest $10$ lub $100$, rysowanie drzewa staje się niewykonalne; **schemat Bernoullego** daje jeden szybki wzór na dowolną liczbę takich prób.

```recap
title: Zanim zaczniesz – odśwież kombinacje, niezależność i zdarzenie przeciwne
prompt: Wzór Bernoullego łączy zliczanie wyborów za pomocą symbolu Newtona, mnożenie prawdopodobieństw zdarzeń niezależnych oraz metodę zdarzenia przeciwnego. Rozwiń potrzebną kartę.
tabs:
  - label: Symbol Newtona i kombinacje
    text: 'Liczba sposobów wyboru $k$-elementowego podzbioru spośród $n$ różnych elementów (gdy kolejność wyboru nie ma znaczenia) wyraża się symbolem Newtona $\binom{n}{k} = \frac{n!}{k!(n - k)!}$ dla $0 \le k \le n$. W schemacie Bernoullego liczba $\binom{n}{k}$ zlicza dokładnie wszystkie ścieżki drzewa zawierające $k$ sukcesów w $n$ próbach.'
    link: /lekcja/pp2026-lo-4-matematyka-rozszerzony/kombinatoryka-strategie-zliczania-i-symbol-newtona
    linkLabel: Otwórz lekcję o kombinatoryce i symbolu Newtona
  - label: Niezależność zdarzeń i mnożenie szans
    text: 'Dwa zdarzenia $A$ i $B$ są niezależne, gdy zajście jednego zdarzenia nie zmienia prawdopodobieństwa zajścia drugiego – wówczas prawdopodobieństwo ich części wspólnej obliczasz jako iloczyn $P(A \cap B) = P(A) \cdot P(B)$. Tę samą regułę mnożenia stosujesz wzdłuż każdej ścieżki drzewa złożonej z $n$ niezależnych prób Bernoullego.'
    link: /lekcja/pp2026-lo-4-matematyka-rozszerzony/prawdopodobienstwo-warunkowe-i-niezaleznosc
    linkLabel: Otwórz lekcję o prawdopodobieństwie warunkowym i niezależności
  - label: 'Zdarzenie przeciwne $P(A'') = 1 - P(A)$'
    text: 'Zdarzenie przeciwne $A''$ zachodzi dokładnie wtedy, gdy zdarzenie $A$ nie zachodzi, a suma prawdopodobieństw obu zdarzeń jest równa $1$, skąd $P(A) = 1 - P(A'')$. W zadaniach ze schematem Bernoullego zdarzeniem przeciwnym do „co najmniej jeden sukces” jest zdarzenie „zero sukcesów”, czyli same porażki we wszystkich $n$ próbach.'
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/prawdopodobienstwo-klasyczne
    linkLabel: Otwórz lekcję o prawdopodobieństwie klasycznym
```

## Próba Bernoullego i schemat Bernoullego

```callout
kind: definicja
title: Próba i schemat Bernoullego
text: |
  **Próba Bernoullego** to pojedyncze doświadczenie o dokładnie dwóch możliwych wynikach: **sukces** z prawdopodobieństwem $p$ ($0 < p < 1$) oraz **porażka** z prawdopodobieństwem $q = 1 - p$.

  **Schemat Bernoullego** to $n$ ($n \ge 1$) **niezależnych** powtórzeń tej samej próby Bernoullego – z identycznym prawdopodobieństwem sukcesu $p$ w każdej próbie. Liczbę sukcesów w $n$ próbach oznaczamy $S_n$.
```

W rachunku prawdopodobieństwa słowo **sukces** nie oznacza niczego dobrego ani pożądanego. To tylko umowna etykieta zdarzenia, które zliczamy (np. trafienie odpowiedzi, szóstka na kostce, ale też wadliwa żarówka z linii produkcyjnej), a **porażka** to każdy pozostały wynik. Kluczowe są dwa warunki: próby muszą być **niezależne** (wynik wcześniejszej próby nie zmienia szans w kolejnych), a prawdopodobieństwo $p$ musi być stałe.

## Skąd wzór

Aby zrozumieć wzór Bernoullego, zacznij od drzewa probabilistycznego. Każde rozgałęzienie to jedna próba: w lewo sukces ($p$), w prawo porażka ($q$). Jedna ścieżka od góry do liścia opisuje jeden konkretny ciąg wyników wszystkich $n$ prób.

Na wzór składają się dwa proste elementy:
1. Ponieważ próby są niezależne, **każda** ścieżka zawierająca dokładnie $k$ sukcesów i $n - k$ porażek ma takie samo prawdopodobieństwo: iloczyn $p^k q^{n-k}$.
2. Różnych ścieżek z $k$ sukcesami jest tyle, ile sposobów wybrania dokładnie $k$ prób spośród $n$, w których ma wypaść sukces (bez względu na kolejność). Tę liczbę zapisujemy **symbolem Newtona** $\binom{n}{k} = \frac{n!}{k!(n - k)!}$.

Przetestuj działanie obu składników na interaktywnym drzewie poniżej.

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
  - text: 'Weź jedną ustaloną ścieżkę z $k$ sukcesami, np. najpierw $k$ sukcesów, a potem $n - k$ porażek.'
  - text: 'Próby są niezależne, więc prawdopodobieństwo całej ścieżki to iloczyn $k$ czynników równych $p$ oraz $n - k$ czynników równych $q$, czyli $p^k q^{n-k}$.'
  - text: 'Każda inna ścieżka z $k$ sukcesami ma te same czynniki, tylko w innej kolejności – więc ma ten sam iloczyn prawdopodobieństw $p^k q^{n-k}$.'
  - text: 'Różnych ścieżek z $k$ sukcesami jest tyle, ile sposobów wyboru $k$ prób spośród $n$: $\binom{n}{k}$.'
  - title: Wniosek
    text: 'Poszczególne ścieżki to zdarzenia rozłączne, więc ich prawdopodobieństwa dodajemy: $\binom{n}{k}$ razy $p^kq^{n-k}$.'
done: Rozumiem
```

## Przykłady

```recap
title: Szybkie własności symbolu Newtona i zdarzenie przeciwne przed obliczeniami
prompt: 'Przed rachunkami ze wzoru Bernoullego warto mieć pod ręką skrótowe własności symbolu $\binom{n}{k}$ oraz regułę przejścia do zdarzenia przeciwnego. Rozwiń potrzebną kartę.'
tabs:
  - label: 'Własności symbolu $\binom{n}{k}$ i symetria'
    text: 'Dla dowolnej liczby naturalnej $n \ge 1$ zachodzą własności oszczędzające rozpisywanie silni: $\binom{n}{0} = 1$, $\binom{n}{n} = 1$, $\binom{n}{1} = n$ oraz $\binom{n}{n - 1} = n$. Dzięki regule symetrii $\binom{n}{k} = \binom{n}{n - k}$ wybór $k$ prób na sukcesy daje tyle samo możliwości co wybór $n - k$ prób na porażki – na przykład $\binom{5}{4} = \binom{5}{1} = 5$.'
    link: /lekcja/pp2026-lo-1-matematyka-rozszerzony/trojkat-pascala-i-dwumian-newtona
    linkLabel: Otwórz lekcję o trójkącie Pascala i dwumianie Newtona
  - label: Skrót dla „co najmniej jednego sukcesu”
    text: 'Zdarzenie $S_n \ge 1$ („co najmniej jeden sukces w $n$ próbach”) obejmuje przypadki $k = 1, 2, \ldots, n$, natomiast jego zdarzeniem przeciwnym jest pojedynczy przypadek $S_n = 0$ („zero sukcesów”, czyli same porażki). Ponieważ $\binom{n}{0} = 1$ oraz $p^0 = 1$ (dla $p > 0$), otrzymujesz $P(S_n = 0) = \binom{n}{0} p^0 q^n = q^n$, skąd $P(S_n \ge 1) = 1 - q^n$.'
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/prawdopodobienstwo-klasyczne
    linkLabel: Otwórz lekcję o prawdopodobieństwie klasycznym
```

```derivation
title: Przykład 1 – dwie szóstki w pięciu rzutach
task: 'P(S_5 = 2), \quad p = \frac{1}{6}'
idea: 'Pięć rzutów kostką to pięć niezależnych prób. Sukces to wyrzucenie szóstki: $p = \frac{1}{6}$, $q = 1 - \frac{1}{6} = \frac{5}{6}$.'
steps:
  - eq: 'P(S_5 = 2) = \binom{5}{2} \cdot \left(\frac{1}{6}\right)^2 \cdot \left(\frac{5}{6}\right)^3'
    op: 'Obliczamy symbol Newtona $\binom{5}{2} = 10$ i potęgi ułamków'
    why: '$\binom{5}{2} = \frac{5 \cdot 4}{2} = 10$, $\left(\frac{1}{6}\right)^2 = \frac{1}{36}$ oraz $\left(\frac{5}{6}\right)^3 = \frac{125}{216}$.'
  - eq: '= 10 \cdot \frac{1}{36} \cdot \frac{125}{216} = \frac{1250}{7776}'
    op: 'Skracamy licznik i mianownik przez $2$'
  - eq: '= \frac{625}{3888}'
final: 'P(S_5 = 2) = \frac{625}{3888} \approx 0{,}16'
```

```derivation
title: Przykład 2 – zakład kawalera de Méré
intro: 'W XVII wieku francuski hazardzista, kawaler de Méré, zakładał się, że w czterech rzutach kostką wypadnie co najmniej jedna szóstka. Czy ten zakład był korzystny?'
task: 'P(S_4 \ge 1), \quad p = \frac{1}{6}'
idea: '„Co najmniej jedna szóstka” to cztery przypadki: $1, 2, 3$ albo $4$ szóstki. Zdarzenie przeciwne obejmuje tylko jeden przypadek: zero szóstek ($S_4 = 0$).'
steps:
  - eq: 'P(S_4 \ge 1) = 1 - P(S_4 = 0)'
    op: 'Stosujemy wzór Bernoullego dla $k = 0$'
    why: 'Dla $k = 0$ zachodzi $\binom{4}{0} = 1$ oraz $\left(\frac{1}{6}\right)^0 = 1$, więc w iloczynie zostają same porażki: $\left(\frac{5}{6}\right)^4$.'
  - eq: '= 1 - \left(\frac{5}{6}\right)^4 = 1 - \frac{625}{1296}'
    op: 'Sprowadzamy do wspólnego mianownika $1296$'
  - eq: '= \frac{1296 - 625}{1296} = \frac{671}{1296}'
final: 'P(S_4 \ge 1) = \frac{671}{1296} \approx 0{,}52'
result: 'Prawdopodobieństwo jest nieco większe od $\frac{1}{2}$ – zakład był korzystny dla kawalera de Méré, choć przewaga była niewielka.'
```

```callout
kind: zapamietaj
title: Co najmniej i co najwyżej
text: |
  - $P(S_n \ge 1) = 1 - q^n$ – najwygodniej obliczać przez zdarzenie przeciwne (zero sukcesów).
  - $P(S_n \ge k)$ i $P(S_n \le k)$ to sumy prawdopodobieństw $P(S_n = j)$. Gdy składników jest dużo, oblicz zdarzenie przeciwne: $P(S_n \ge k) = 1 - P(S_n \le k - 1)$ dla $1 \le k \le n$ oraz $P(S_n \le k) = 1 - P(S_n \ge k + 1)$ dla $0 \le k \le n - 1$.
```

```callout
kind: uwaga
title: Kiedy to NIE jest schemat Bernoullego
text: 'Losujesz trzy kule **bez zwracania** z urny zawierającej $2$ białe i $3$ czarne kule. Szansa na białą kulę w drugim losowaniu zależy od wyniku pierwszego losowania ($\frac{1}{4}$ po wylosowaniu białej kuli, a $\frac{1}{2}$ po wylosowaniu czarnej) – próby nie są niezależne, więc wzoru Bernoullego nie stosujemy. Gdy losujemy **ze zwracaniem**, po każdym losowaniu skład urny wraca do stanu początkowego i warunki schematu są spełnione.'
```

## Ćwiczenia

```recap
title: 'Przypomnienie przed ćwiczeniami: logarytmowanie nierówności'
prompt: 'W zadaniach o minimalnej liczbie prób musisz rozwiązać nierówność z niewiadomą w wykładniku. Rozwiń kartę, jeśli chcesz przypomnieć własności logarytmów i zmianę zwrotu nierówności.'
tabs:
  - label: Logarytm liczby mniejszej od 1 i zmiana zwrotu
    text: 'Dla podstawy $10 > 1$ funkcja $y = \log x$ jest rosnąca, a dla każdego $a > 0$ zachodzi $\log(a^n) = n \cdot \log a$. Jeśli jednak $0 < a < 1$, to $\log a < 0$ – dlatego przy dzieleniu obu stron nierówności przez $\log a$ odwracasz znak nierówności na przeciwny.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/logarytm
    linkLabel: Otwórz lekcję o logarytmach
  - label: Dzielenie nierówności przez liczbę ujemną
    text: 'Gdy mnożysz lub dzielisz obie strony nierówności przez liczbę ujemną (na przykład przez $\log\frac{5}{6} < 0$), znak $<$ zmienia się na $>$, a znak $>$ na $<$. Przed podzieleniem zawsze sprawdź znak liczby, przez którą dzielisz.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Otwórz lekcję o nierównościach liniowych
```

```reveal
title: Zadanie 1 – trzy orły
prompt: 'Rzucamy $6$ razy symetryczną monetą. Oblicz prawdopodobieństwo, że orzeł wypadnie dokładnie $3$ razy.'
idea: 'Sześć niezależnych prób z $p = q = \frac{1}{2}$. Każda ścieżka ma prawdopodobieństwo $\left(\frac{1}{2}\right)^6 = \frac{1}{64}$.'
steps:
  - eq: 'P(S_6 = 3) = \binom{6}{3} \cdot \left(\frac{1}{2}\right)^3 \cdot \left(\frac{1}{2}\right)^3'
    op: 'Obliczamy $\binom{6}{3} = 20$ i łączymy potęgi $\left(\frac{1}{2}\right)^6 = \frac{1}{64}$'
    why: '$\binom{6}{3} = \frac{6 \cdot 5 \cdot 4}{1 \cdot 2 \cdot 3} = 20$, a $\left(\frac{1}{2}\right)^3 \cdot \left(\frac{1}{2}\right)^3 = \left(\frac{1}{2}\right)^6 = \frac{1}{64}$.'
  - eq: '= 20 \cdot \frac{1}{64} = \frac{20}{64}'
    op: 'Skracamy licznik i mianownik przez $4$'
final: 'P(S_6 = 3) = \frac{5}{16}'
```

```reveal
title: Zadanie 2 – strzelec
prompt: 'Strzelec trafia do celu z prawdopodobieństwem $0{,}8$, niezależnie przy każdym strzale. Oddaje $5$ strzałów. Oblicz prawdopodobieństwo, że trafi co najmniej $4$ razy.'
hint: '„Co najmniej $4$” to dokładnie $4$ albo dokładnie $5$ trafień.'
idea: 'Zdarzenia „$4$ trafienia” i „$5$ trafień” są rozłączne, więc dodajemy oba prawdopodobieństwa; $p = 0{,}8$, $q = 1 - 0{,}8 = 0{,}2$.'
steps:
  - eq: 'P(S_5 \ge 4) = P(S_5 = 4) + P(S_5 = 5)'
    op: 'Obliczamy $P(S_5 = 4)$ ze wzoru Bernoullego'
  - eq: '\begin{gathered} P(S_5 = 4) = \binom{5}{4} \cdot 0{,}8^4 \cdot 0{,}2 \\ = 5 \cdot 0{,}4096 \cdot 0{,}2 = 0{,}4096 \end{gathered}'
    op: 'Obliczamy $P(S_5 = 5)$ (wszystkie pięć strzałów celnych)'
    why: 'Ponieważ $\binom{5}{5} = 1$ oraz $0{,}2^0 = 1$, wzór upraszcza się do $0{,}8^5$. Ponadto $5 \cdot 0{,}2 = 1$, więc $P(S_5 = 4) = 0{,}4096$.'
  - eq: 'P(S_5 = 5) = \binom{5}{5} \cdot 0{,}8^5 \cdot 0{,}2^0 = 0{,}8^5 = 0{,}32768'
    op: 'Dodajemy prawdopodobieństwa obu rozłącznych zdarzeń'
  - eq: 'P(S_5 \ge 4) = 0{,}4096 + 0{,}32768 = 0{,}73728'
final: 'P(S_5 \ge 4) = 0{,}73728'
```

```reveal
title: Zadanie 3 – ile rzutów?
prompt: 'Ile co najmniej razy trzeba rzucić kostką, aby prawdopodobieństwo wyrzucenia co najmniej jednej szóstki było większe od $0{,}9$?'
hint: 'Zapisz $P(S_n \ge 1)$ przez zdarzenie przeciwne.'
idea: 'Korzystamy z $P(S_n \ge 1) = 1 - \left(\frac{5}{6}\right)^n$ i rozwiązujemy nierówność z niewiadomą $n$ w wykładniku za pomocą logarytmu dziesiętnego.'
steps:
  - eq: '1 - \left(\frac{5}{6}\right)^n > 0{,}9 \iff \left(\frac{5}{6}\right)^n < 0{,}1'
    op: 'Logarytmujemy obie strony (logarytm dziesiętny)'
    why: 'Funkcja $y = \log x$ jest rosnąca, więc zachowuje znak nierówności, a wykładnik $n$ przechodzi przed logarytm: $\log\left(\left(\frac{5}{6}\right)^n\right) = n \cdot \log\frac{5}{6}$.'
  - eq: 'n \cdot \log\frac{5}{6} < \log 0{,}1'
    op: 'Dzielimy obie strony przez $\log\frac{5}{6}$'
    why: 'Ponieważ $\frac{5}{6} < 1$, zachodzi $\log\frac{5}{6} < 0$. Dzielenie przez liczbę ujemną odwraca znak nierówności z $<$ na $>$.'
  - eq: 'n > \frac{\log 0{,}1}{\log \frac{5}{6}} \approx 12{,}6'
    op: 'Sprawdzamy sąsiednie liczby całkowite $n = 12$ i $n = 13$'
  - eq: '\begin{gathered} \left(\frac{5}{6}\right)^{12} \approx 0{,}112 \implies P(S_{12} \ge 1) \approx 0{,}888 < 0{,}9 \\ \left(\frac{5}{6}\right)^{13} \approx 0{,}093 \implies P(S_{13} \ge 1) \approx 0{,}907 > 0{,}9 \end{gathered}'
final: 'n = 13'
result: 'Dopiero od $13$ rzutów szansa na wyrzucenie co najmniej jednej szóstki przekracza $90\%$.'
```

## Sprawdź się

```quiz
title: Schemat Bernoullego
questions:
  - question: 'Które doświadczenie jest schematem Bernoullego?'
    options:
      - text: 'losowanie $3$ kart z talii bez zwracania; sukces – as'
        feedback: 'Bez zwracania prawdopodobieństwo wylosowania asa zmienia się po każdym losowaniu i zależy od wcześniejszych wyników.'
      - text: '$10$ rzutów kostką; sukces – wyrzucenie szóstki'
        correct: true
        feedback: 'Rzuty są niezależne, a prawdopodobieństwo sukcesu $p = \frac{1}{6}$ jest takie samo w każdym rzucie.'
      - text: 'jeden rzut monetą'
        feedback: 'To pojedyncza próba Bernoullego. Schemat Bernoullego to $n$ niezależnych powtórzeń próby.'
  - question: 'Moneta symetryczna, $3$ rzuty. Jakie jest prawdopodobieństwo dokładnie jednego orła?'
    options:
      - text: '$\frac{3}{8}$'
        correct: true
        feedback: '$\binom{3}{1} \cdot \left(\frac{1}{2}\right)^1 \cdot \left(\frac{1}{2}\right)^2 = 3 \cdot \frac{1}{8} = \frac{3}{8}$.'
      - text: '$\frac{1}{8}$'
        feedback: '$\frac{1}{8}$ to prawdopodobieństwo jednej ścieżki, a ścieżek z dokładnie jednym orłem są trzy.'
      - text: '$\frac{1}{3}$'
        feedback: 'Możliwe liczby orłów ($0, 1, 2, 3$) nie mają jednakowych prawdopodobieństw.'
  - question: 'Ile ścieżek drzewa dla $5$ prób ma dokładnie $2$ sukcesy?'
    options:
      - text: '$5$'
        feedback: '$5 = \binom{5}{1}$ to liczba ścieżek z jednym sukcesem. Dla dwóch sukcesów wybierasz dwie próby spośród pięciu.'
      - text: '$32$'
        feedback: '$32 = 2^5$ to liczba wszystkich możliwych ścieżek w drzewie dla pięciu prób.'
      - text: '$10$'
        correct: true
        feedback: '$\binom{5}{2} = \frac{5 \cdot 4}{2} = 10$ – tyle jest sposobów wyboru dwóch prób spośród pięciu.'
  - question: 'Prawdopodobieństwo co najmniej jednego sukcesu w $n$ próbach to:'
    options:
      - text: '$n \cdot p$'
        feedback: 'Dla dużych $n$ iloczyn $n \cdot p$ przekracza $1$, więc nie może oznaczać prawdopodobieństwa.'
      - text: '$p^n$'
        feedback: '$p^n$ to prawdopodobieństwo, że **wszystkie** $n$ prób kończy się sukcesem.'
      - text: '$1 - q^n$'
        correct: true
        feedback: 'Zdarzenie przeciwne do „co najmniej jednego sukcesu” to same porażki – o prawdopodobieństwie $q^n$.'
  - question: 'Dla $p = 0{,}1$ i $n = 2$ prawdopodobieństwo dwóch sukcesów wynosi:'
    options:
      - text: '$0{,}2$'
        feedback: 'Prawdopodobieństwa niezależnych prób mnożymy ($0{,}1 \cdot 0{,}1$), a nie dodajemy ($0{,}1 + 0{,}1$).'
      - text: '$0{,}01$'
        correct: true
        feedback: '$\binom{2}{2} \cdot 0{,}1^2 \cdot 0{,}9^0 = 1 \cdot 0{,}01 \cdot 1 = 0{,}01$.'
      - text: '$0{,}18$'
        feedback: '$0{,}18 = 2 \cdot 0{,}1 \cdot 0{,}9$ to prawdopodobieństwo dokładnie jednego sukcesu.'
```

## Podsumowanie

- Schemat Bernoullego to $n$ niezależnych powtórzeń próby o dwóch wynikach (sukces, porażka), z tym samym prawdopodobieństwem sukcesu $p$ ($0 < p < 1$) w każdej próbie.
- Każda ścieżka z $k$ sukcesami ma prawdopodobieństwo $p^kq^{n-k}$, a takich ścieżek jest $\binom{n}{k}$.
- Wzór Bernoullego: $P(S_n = k) = \binom{n}{k} p^k q^{n-k}$, gdzie $q = 1 - p$.
- Prawdopodobieństwa zdarzeń „co najmniej” i „co najwyżej” to sumy kilku wyrazów; gdy składników jest dużo, szybciej obliczyć zdarzenie przeciwne, np. $P(S_n \ge 1) = 1 - q^n$.
- Losowanie bez zwracania nie jest schematem Bernoullego – próby nie są niezależne i prawdopodobieństwo sukcesu zmienia się w kolejnych próbach.
