---
title: 'Kombinatoryczne strategie zliczania: permutacje, wariacje, kombinacje i symbol Newtona'
requirements: ["I.4"]
minutes: 45
status: szkic
goals:
  - dobierzesz właściwą strategię zliczania na podstawie dwóch pytań (czy kolejność ma znaczenie oraz czy elementy mogą się powtarzać), zamiast zgadywać nazwę wzoru,
  - wyprowadzisz i zastosujesz wzory na permutacje ($n!$), wariacje z powtórzeniami i bez powtórzeń oraz kombinacje (symbol Newtona $\binom{n}{k}$),
  - wykorzystasz własności symbolu Newtona (symetrię oraz tożsamość Pascala) i rozwiążesz proste równania z symbolem Newtona,
  - unikniesz błędu wielokrotnego zliczania, stosując metodę dopełnienia, rozbicie na rozłączne przypadki oraz strategię bloków i przerw.
keywords: [kombinatoryka, strategie zliczania, permutacje, silnia, wariacje bez powtórzeń, wariacje z powtórzeniami, kombinacje, symbol Newtona, metoda dopełnienia, nadliczbowe zliczanie]
---

## Dwa pytania zamiast wkuwania nazw wzorów

Wyobraź sobie pięcioro finalistów szkolnego konkursu programistycznego: Anię, Bartka, Celinę, Dawida i Ewę. Komisja musi podjąć dwie bardzo podobne decyzje, które jednak prowadzą do zupełnie różnych liczb możliwości:

1. **Decyzja pierwsza – rozdanie podium (1., 2. i 3. miejsce):** na ile sposobów można przyznać kolejno złoty, srebrny i brązowy medal trojgu spośród pięciorga finalistów?
   Z reguły mnożenia (metody pudełek) na pierwsze miejsce mamy $5$ kandydatów, na drugie zostają $4$ osoby, a na trzecie $3$ osoby – łącznie $5 \cdot 4 \cdot 3 = 60$ możliwych układów podium. Trójka `(Ania – złoto, Bartek – srebro, Celina – brąz)` to **zupełnie inny wynik** niż `(Celina – złoto, Ania – srebro, Bartek – brąz)`.
2. **Decyzja druga – wybór trzyosobowej delegacji bez podziału na role:** na ile sposobów można wybrać trzyosobowy zespół spośród tych samych pięciorga finalistów, jeżeli wszyscy członkowie delegacji jadą na obóz na dokładnie takich samych prawach?
   Tym razem trójki `(Ania, Bartek, Celina)` oraz `(Celina, Ania, Bartek)` oznaczają **tę samą delegację**! Każda wybrana trzyosobowa grupa mogła ustawić się na podium na $3 \cdot 2 \cdot 1 = 6$ różnych sposobów. Zatem w liczbie $60$ każdą delegację policzyliśmy sześciokrotnie – prawdziwa liczba różnych delegacji wynosi $\frac{60}{6} = 10$.

```scene
model: matematyka/trojkat-pascala-i-wybory
title: Podium czy delegacja?
caption: 'Pięcioro finalistów: A – Ania, B – Bartek, C – Celina, D – Dawid, E – Ewa. W wierszu skład trójki, obok wszystkie jej ustawienia na podium. Kliknij wiersz, żeby zobaczyć jego ustawienia.'
height: 440
markers: false
params: { widok: wybory, n: 5, k: 3 }
controls:
  - { id: kolejnosc, label: Kolejność ma znaczenie (podium), type: toggle, value: true }
  - { id: ania, label: Podziel na składy z Anią i bez niej, type: toggle, value: false }
steps:
  - title: Sześćdziesiąt podiów
    text: 'Każda jasna kratka po prawej to inne podium. Wierszy jest $10$, w każdym $6$ ustawień: razem $5 \cdot 4 \cdot 3 = 60$.'
    state: { kolejnosc: true, ania: false }
  - title: Jedna trójka, sześć podiów
    text: 'Ania, Bartek i Celina mogą stanąć na podium na $3! = 6$ sposobów – to jeden wiersz. Dla delegacji wszystkie sześć to ta sama trójka.'
    state: { kolejnosc: true, ania: false }
  - title: Liczy się tylko skład
    text: 'Gdy kolejność nie gra roli, z każdego wiersza liczymy jedną delegację: $60 : 6 = 10 = \binom{5}{3}$.'
    state: { kolejnosc: false, ania: false }
  - title: Ania jest albo jej nie ma
    text: 'Delegacji z Anią jest $6$ (dobieramy $2$ osoby z $4$), bez Ani – $4$ (wybieramy $3$ z $4$). Razem $\binom{4}{2} + \binom{4}{3} = 10$. To już tożsamość Pascala.'
    state: { kolejnosc: false, ania: true }
  - title: Twoja kolej
    text: 'Zostaw podział na Anię i włącz z powrotem kolejność. Na ilu podiach stoi Ania, a na ilu jej nie ma? Czy razem daje to $60$?'
    state: { kolejnosc: false, ania: true }
parts:
  - id: delegacje
    name: Składy trójek
    text: 'Każdy wiersz to jeden zbiór $3$ osób – jedna delegacja.'
  - id: ustawienia
    name: Ustawienia na podium
    text: 'Wszystkie kolejności tej samej trójki – $3! = 6$ różnych podiów.'
  - id: licznik
    name: Licznik
    text: 'Liczba podiów (wariacje) albo delegacji (kombinacje).'
  - id: z-ania
    name: Składy z Anią
    text: 'Ania jest już wybrana – dobieramy $k - 1$ osób z pozostałych $n - 1$.'
  - id: bez-ani
    name: Składy bez Ani
    text: 'Wszystkie $k$ osób wybieramy spośród $n - 1$ pozostałych.'
```

Po co kombinatoryka wprowadza pojęcia permutacji, wariacji i kombinacji? Nie po to, aby uczyć się na pamięć czterech oderwanych etykietek, lecz po to, aby nazwać **powtarzające się schematy zliczania**, które wyrastają wprost z reguły mnożenia i z usuwania powtórzonych kolejności. Zanim wpiszesz jakikolwiek wzór, zawsze zadaj sobie dwa pytania kontrolne:

1. **Czy kolejność (albo przypisanie różnych ról) zmienia wynik?**
2. **Czy ten sam element może pojawić się więcej niż raz?**

```recap
title: Zanim zaczniesz – przypomnij sobie regułę mnożenia, dodawania i równania kwadratowe
prompt: Wybierz kartę, aby odświeżyć narzędzia z poziomu podstawowego, z których zbudujemy wszystkie dzisiejsze strategie zliczania.
tabs:
  - label: Reguła mnożenia i reguła dodawania
    text: 'Gdy budujesz wynik w kolejnych etapach (spójnik „i”), liczby możliwości mnożysz. Gdy dzielisz zadanie na całkowicie rozłączne przypadki (spójnik „albo”), liczby możliwości z poszczególnych przypadków dodajesz.'
    link: /lekcja/pp2027-lo-4-matematyka-podstawowy/regula-mnozenia-i-regula-dodawania
    linkLabel: Wróć do reguły mnożenia i dodawania
  - label: Równania kwadratowe
    text: 'W zadaniach z symbolem Newtona (np. $\binom{n}{2} = 28$) po rozpisaniu ułamka często pojawia się równanie kwadratowe dla niewiadomej $n$. Pamiętaj, aby po wyznaczeniu pierwiastków odrzucić wartości spoza dziedziny (liczba elementów $n$ musi być liczbą naturalną spełniającą $n \ge k$).'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Wróć do równań kwadratowych
  - label: Prawdopodobieństwo klasyczne
    text: 'Klasyczny wzór $P(A) = \frac{\lvert A \rvert}{\lvert \Omega \rvert}$ wymaga zliczenia równoprawnych zdarzeń w $\Omega$ i w $A$. Bez kombinatoryki nie da się rozwiązać większości zadań probabilistycznych z losowaniem wielu obiektów naraz.'
    link: /lekcja/pp2027-lo-4-matematyka-podstawowy/prawdopodobienstwo-klasyczne
    linkLabel: Wróć do prawdopodobieństwa klasycznego
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Wszystkie wzory z tej lekcji (silnia, wariacje i symbol Newtona) są zwartymi zapisami reguły mnożenia, czasem uzupełnionej o dzielenie przez liczbę identycznych przestawień, gdy kolejność przestaje mieć znaczenie.'
```

## Gdy kolejność ma znaczenie: silnia, permutacje i wariacje

Kiedy liczy się porządek elementów (np. ustawienie osób w kolejce, utworzenie hasła, rozdanie różnych funkcji), reguła mnożenia prowadzi do trzech naturalnych schematów:

1. **Permutacje bez powtórzeń (ustawiamy w rzędzie wszystkie $n$ różnych elementów):**
   Na pierwsze miejsce mamy $n$ możliwości, na drugie $n - 1$, na trzecie $n - 2$, aż na ostatnie zostaje $1$ element. Ten iloczyn kolejnych liczb naturalnych od $1$ do $n$ zapisujemy krótko symbolem **silni** $n!$:

   $$
   P_n = n! = 1 \cdot 2 \cdot 3 \cdot \ldots \cdot n \qquad (\text{dla } n \ge 1)
   $$

   Na przykład $5! = 1 \cdot 2 \cdot 3 \cdot 4 \cdot 5 = 120$. Dlaczego matematycy przyjmują dodatkowo umowę **$0! = 1$**? Z dwóch powodów: po pierwsze, pusty zbiór $0$ książek można ustawić na półce na dokładnie **jeden** sposób (zostawiając półkę pustą); po drugie, zależność $(n - 1)! = \frac{n!}{n}$ zastosowana dla $n = 1$ daje $0! = \frac{1!}{1} = 1$, dzięki czemu wszystkie wzory z silniami działają bez wyjątków dla $k = 0$ oraz $k = n$.

2. **Wariacje bez powtórzeń (wybieramy $k$ różnych elementów spośród $n$ i ustawiamy je w kolejności, $1 \le k \le n$):**
   Wypełniamy $k$ kolejnych pudełek bez powtarzania elementów, tak jak przy podium dla $3$ osób z $5$: $5 \cdot 4 \cdot 3$. Aby zapisać ten iloczyn zwarcie z użyciem silni, domnażamy go przez brakujący „ogon” $(n - k)!$ i jednocześnie dzielimy przez ten sam czynnik $(n - k)!$ (przyjmując $V_n^0 = 1$ dla pustego wyboru, wzór z silniami obejmuje też przypadek brzegowy $k = 0$):

   $$
   V_n^k = n(n - 1)\cdots(n - k + 1) = \frac{n!}{(n - k)!}
   $$

3. **Wariacje z powtórzeniami (wybieramy $k$ elementów spośród $n$ w kolejności, elementy mogą się powtarzać; $k$ może być nawet większe od $n$):**
   W każdym z $k$ pudełek mamy pełny zestaw $n$ opcji (jak w kodzie PIN lub w $k$-krotnym rzucie kostką):

   $$
   \overline{V}_n^k = \underbrace{n \cdot n \cdot \ldots \cdot n}_{k\text{ czynników}} = n^k
   $$

```callout
kind: definicja
title: Mapa czterech podstawowych schematów zliczania (wybór k elementów z n)
text: |
  | Czy kolejność ma znaczenie? | Czy elementy mogą się powtarzać? | Nazwa schematu | Strategia i wzór | Przykład ($n = 5,\; k = 3$) |
  |---|---|---|---|---|
  | **Tak** ($k = n \ge 0$) | **Nie** | Permutacja bez powtórzeń | $P_n = n!$ | Ustawienie $5$ osób w szeregu: $5! = 120$ |
  | **Tak** ($1 \le k \le n$) | **Nie** | Wariacja bez powtórzeń | $V_n^k = \frac{n!}{(n - k)!}$ | Podium $3$-osobowe z $5$: $5 \cdot 4 \cdot 3 = 60$ |
  | **Tak** ($k \ge 1,\; n \ge 1$) | **Tak** | Wariacja z powtórzeniami | $\overline{V}_n^k = n^k$ | Kod $3$-literowy z $5$ liter: $5^3 = 125$ |
  | **Nie** ($0 \le k \le n$) | **Nie** | Kombinacja bez powtórzeń | $C_n^k = \binom{n}{k} = \frac{n!}{k!(n - k)!}$ | Delegacja $3$-osobowa z $5$: $\binom{5}{3} = 10$ |
```

W zadaniach z ustawianiem w szeregu często pojawiają się ograniczenia sąsiedztwa: „te osoby muszą stać obok siebie” albo „żadne dwie osoby z tej grupy nie mogą stać obok siebie”. Zobacz dwie niezwykle skuteczne strategie: **metodę jednego bloku** oraz **metodę przerw (luk)**.

```derivation
title: 'Przykład 1: Strategia bloku i strategia przerw przy ustawianiu w szeregu'
intro: 'W szeregu do zdjęcia ustawia się $4$ chłopców i $3$ dziewczęta (wszystkie $7$ osób jest rozróżnialnych). Obliczymy liczbę ustawień, w których: a) wszystkie trzy dziewczęta stoją obok siebie, b) żadne dwie dziewczęta nie stoją obok siebie.'
steps:
  - label: Część a) – Związanie grupy w jeden blok
    text: 'Skoro trzy dziewczęta mają stać razem, traktujemy całą trójkę jak jeden duży blok. Wraz z $4$ chłopcami mamy łącznie $4 + 1 = 5$ obiektów do ustawienia w szeregu.'
    eq: 'n_{\text{obiektów}} = 5! = 120'
    op: 'Uwzględniamy kolejność dziewcząt wewnątrz bloku (mnożymy przez $3!$)'
    why: 'Dla każdego z $120$ ustawień pięciu obiektów trzy dziewczęta mogą zamienić się miejscami wewnątrz swojego bloku na $3! = 6$ sposobów (reguła mnożenia).'
  - eq: 'n_a = 5! \cdot 3! = 120 \cdot 6 = 720'
    op: 'Przechodzimy do części b) – najpierw ustawiamy $4$ chłopców, którzy utworzą przegródki'
    why: 'Gdy żadne dwie dziewczęta nie mogą stać obok siebie, najwygodniej najpierw rozmieścić grupę bez ograniczeń ($4$ chłopców), a dopiero potem wstawić dziewczęta w wolne przerwy między nimi.'
  - label: Część b) – Metoda przerw (luk między chłopcami)
    text: 'Czterech chłopców ustawiamy na $4!$ sposobów. Między czterema chłopcami oraz po obu ich końcach powstaje dokładnie $5$ oddzielnych miejsc: $\_\; \text{Ch}\; \_\; \text{Ch}\; \_\; \text{Ch}\; \_\; \text{Ch}\; \_$.'
    eq: 'n_{\text{chłopców}} = 4! = 24'
    op: 'Rozmieszczamy kolejno $3$ rozróżnialne dziewczęta w $5$ dostępnych przerwach (najwyżej jedna dziewczyna w każdej przerwie)'
    why: 'Pierwsza dziewczyna może zająć jedną z $5$ przerw, druga jedną z $4$ pozostałych, a trzecia jedną z $3$ wolnych przerw – to dokładnie wariacja bez powtórzeń $V_5^3 = 5 \cdot 4 \cdot 3$.'
  - eq: 'n_{\text{miejsc}} = 5 \cdot 4 \cdot 3 = 60'
    op: 'Łączymy oba etapy regułą mnożenia'
    why: 'Każde ustawienie chłopców można połączyć z każdym przypisaniem dziewcząt do przerw.'
  - eq: 'n_b = 24 \cdot 60 = 1\,440'
    note: 'Uwaga na częsty błąd: wszystkich ustawień siedmiu osób jest $7! = 5\,040$. Zauważ, że $n_a + n_b = 720 + 1\,440 = 2\,160 \neq 5\,040$, ponieważ zdarzenia „wszystkie trzy razem” i „żadne dwie obok siebie” NIE są przeciwne! W pozostałych $2\,880$ ustawieniach dokładnie dwie dziewczęta stoją obok siebie, a trzecia stoi osobno.'
result: 'Wszystkie trzy dziewczęta stoją obok siebie w $720$ ustawieniach, a żadne dwie dziewczęta nie sąsiadują ze sobą w $1\,440$ ustawieniach.'
```

## Gdy kolejność nie ma znaczenia: kombinacje i symbol Newtona

Wróćmy teraz do wyboru podzbioru bez uwzględniania kolejności. Liczbę wszystkich $k$-elementowych podzbiorów wybranego zbioru $n$-elementowego oznaczamy **symbolem Newtona** $\binom{n}{k}$ (czytamy: „$n$ po $k$”). Zobacz formalne wyprowadzenie jego wzoru z tej samej idei dzielenia przez zbędne przestawienia, którą odkryliśmy na początku lekcji.

```derivation
title: 'Przykład 2: Wyprowadzenie wzoru na symbol Newtona i szybkie skracanie'
intro: 'Wyprowadzimy ogólny wzór na liczbę $k$-elementowych kombinacji bez powtórzeń ze zbioru $n$-elementowego ($0 \le k \le n$), a następnie sprawnie obliczymy wartość $\binom{10}{3}$.'
steps:
  - label: Krok 1 – Zliczenie wyborów z tymczasowo rozróżnianą kolejnością
    text: 'Wybór uporządkowanego ciągu $k$ różnych elementów spośród $n$ możemy wykonać na dwa równoważne sposoby. Pierwszy sposób daje bezpośrednio liczbę wariacji bez powtórzeń $V_n^k$.'
    eq: 'V_n^k = \frac{n!}{(n - k)!}'
    op: 'Zapisujemy tę samą liczbę $V_n^k$ jako dwuetapowy proces: najpierw wybieramy podzbiór ($\binom{n}{k}$), a potem ustawiamy jego elementy w kolejności ($k!$)'
    why: 'Każdy $k$-elementowy podzbiór można uporządkować na dokładnie $k!$ sposobów. Z reguły mnożenia iloczyn $\binom{n}{k} \cdot k!$ musi być równy liczbie wszystkich uporządkowanych wyborów $V_n^k$.'
  - label: Krok 2 – Równość łącząca kombinacje i wariacje
    eq: '\binom{n}{k} \cdot k! = \frac{n!}{(n - k)!}'
    op: 'Dzielimy obie strony równości przez $k!$ (jest to liczba dodatnia dla każdego $k \ge 0$, bo $0! = 1$)'
    why: 'Dzielenie przez $k!$ usuwa dokładnie te powtórzenia, które wynikają z różnego uszeregowania tej samej wybranej grupy $k$ elementów.'
  - label: Krok 3 – Ogólny wzór na symbol Newtona
    eq: '\binom{n}{k} = \frac{n!}{k!\,(n - k)!}'
    op: 'Stosujemy wzór do obliczenia $\binom{10}{3}$ bez wymnażania całego $10!$'
    why: 'Rozpisujemy licznik $10! = 10 \cdot 9 \cdot 8 \cdot 7!$, aby natychmiast skrócić czynnik $7!$ z mianownikiem.'
  - label: Krok 4 – Praktyczne obliczanie na przykładzie 10 po 3
    eq: '\binom{10}{3} = \frac{10!}{3!\,7!} = \frac{10 \cdot 9 \cdot 8 \cdot 7!}{3 \cdot 2 \cdot 1 \cdot 7!}'
    op: 'Skracamy $7!$, następnie skracamy $9$ przez $3$ oraz $8$ przez $2$'
    why: 'Skracanie przed mnożeniem chroni przed dużymi liczbami i błędami rachunkowymi.'
  - eq: '\binom{10}{3} = 10 \cdot 3 \cdot 4 = 120'
result: 'Symbol Newtona wyraża się wzorem $\binom{n}{k} = \frac{n!}{k!\,(n - k)!}$ dla $0 \le k \le n$, a wartość $\binom{10}{3}$ wynosi $120$.'
```

```scene
model: matematyka/trojkat-pascala-i-wybory
title: Trójkąt Pascala
caption: 'Wiersz $n$, miejsce $k$ (liczone od zera) to $\binom{n}{k}$. Kliknij dowolne pole – zobaczysz dwa pola nad nim, z których powstaje.'
height: 460
markers: false
params: { widok: trojkat, wiersze: 6 }
controls:
  - { id: n, label: Wiersz n, type: slider, min: 0, max: 10, step: 1, value: 5 }
  - { id: k, label: Miejsce k, type: slider, min: 0, max: 10, step: 1, value: 3 }
  - { id: drogi, label: Pokaż drogę, type: toggle, value: false }
steps:
  - title: Nasze delegacje
    text: 'Pole w wierszu $5$, na miejscu $3$ to $\binom{5}{3} = 10$ – liczba trzyosobowych delegacji z pięciorga finalistów.'
    state: { wiersze: 6, n: 5, k: 3, rodzice: false, symetria: false, drogi: false, ania: false }
  - title: Z Anią albo bez Ani
    text: 'Fioletowe pole $\binom{4}{2} = 6$ to delegacje z Anią, niebieskie $\binom{4}{3} = 4$ – bez niej. Każde pole trójkąta jest sumą dwóch pól nad nim.'
    state: { wiersze: 6, n: 5, k: 3, rodzice: true, symetria: false, drogi: false, ania: true }
  - title: Symetria
    text: 'Wybrać $3$ osoby, które jadą, to to samo co wskazać $2$, które zostają: $\binom{5}{3} = \binom{5}{2}$. Dlatego każdy wiersz czyta się tak samo z obu stron.'
    state: { wiersze: 6, n: 5, k: 3, rodzice: false, symetria: true, drogi: false, ania: false }
  - title: Liczba dróg
    text: 'Z wierzchołka schodzimy $5$ razy: w lewo (L) albo w prawo (P). Droga do pola $\binom{5}{3}$ to wybór, które $3$ z $5$ kroków idą w prawo – dlatego dróg jest dokładnie $10$. Klikaj „następna droga”.'
    state: { wiersze: 6, n: 5, k: 3, rodzice: false, symetria: false, drogi: true, ania: false }
  - title: Wybór pozycji
    text: 'Ten sam pomysł liczy miejsca dla dwóch siódemek na $4$ wolnych pozycjach: $\binom{4}{2} = 6$ dróg z dwoma krokami w prawo.'
    state: { wiersze: 6, n: 4, k: 2, rodzice: false, symetria: false, drogi: true, ania: false }
  - title: Dziesięć po trzy
    text: 'Dalsze wiersze powstają tak samo: $\binom{10}{3} = \binom{9}{2} + \binom{9}{3} = 36 + 84 = 120$ – tyle samo, ile w Przykładzie 2.'
    state: { wiersze: 10, n: 10, k: 3, rodzice: true, symetria: false, drogi: false, ania: false }
  - title: Twoja kolej
    text: 'Pole $\binom{6}{2}$ powstaje z dwóch pól nad nim – z których? Potem odszukaj $\binom{6}{4}$: gdzie stoi i dlaczego ma tę samą wartość? Możesz klikać dowolne pola.'
    state: { wiersze: 7, n: 6, k: 2, rodzice: true, symetria: false, drogi: false, ania: false }
parts:
  - id: trojkat
    name: Trójkąt Pascala
    text: 'Wiersz $n$ zawiera liczby $\binom{n}{0}, \binom{n}{1}, \dots, \binom{n}{n}$. Na brzegach stoją jedynki.'
  - id: pole
    name: Wybrane pole
    text: 'Liczba $\binom{n}{k}$ – sposoby wyboru $k$ elementów z $n$.'
  - id: rodzice
    name: Dwa pola nad nim
    text: '$\binom{n - 1}{k - 1}$ (z wyróżnioną osobą) i $\binom{n - 1}{k}$ (bez niej). Ich suma daje wybrane pole.'
  - id: lustro
    name: Pole lustrzane
    text: '$\binom{n}{n - k}$ – ta sama liczba po drugiej stronie wiersza.'
  - id: droga
    name: Droga
    text: 'Ciąg kroków L i P z wierzchołka do pola. Każda droga to wybór, które $k$ z $n$ kroków idą w prawo.'
  - id: wzor
    name: Wzór
    text: 'Tożsamość Pascala na liczbach wybranego pola.'
  - id: przycisk
    name: Następna droga
    text: 'Pokazuje kolejną z $\binom{n}{k}$ dróg.'
```

Symbol Newtona ma dwie niezwykłe własności, które nie wymagają żadnej magii algebraicznej – każda z nich ma prostą historię kombinatoryczną:

1. **Symetria symbolu Newtona:**

   $$
   \binom{n}{k} = \binom{n}{n - k}
   $$

   Dlaczego wybór $7$ osób z $10$-osobowej grupy jest dokładnie tak samo liczny jak wybór $3$ osób ($\binom{10}{7} = \binom{10}{3} = 120$)? Ponieważ każda decyzja o wskazaniu $7$ osób, które **jadą** na wycieczkę, automatycznie wyznacza dokładnie $3$ osoby, które **zostają** w szkole! Wartości brzegowe wynoszą zawsze $\binom{n}{0} = 1$, $\binom{n}{n} = 1$ (dla $n \ge 0$) oraz $\binom{n}{1} = n$ (dla $n \ge 1$).

2. **Tożsamość Pascala (z której powstaje trójkąt Pascala):**

   $$
   \binom{n}{k} = \binom{n - 1}{k - 1} + \binom{n - 1}{k} \qquad \text{dla } 1 \le k \le n - 1
   $$

   Skąd bierze się ta suma? Wyróżnij w $n$-osobowej klasie jedną konkretną osobę – na przykład Anię. Każdy $k$-osobowy zespół należy do dokładnie jednego z dwóch rozłącznych przypadków: albo **Ania jest w zespole** (wtedy dobieramy brakujących $k - 1$ osób z pozostałych $n - 1$, czyli $\binom{n - 1}{k - 1}$ sposobów), albo **Ani nie ma w zespole** (wtedy wybieramy wszystkie $k$ osób z pozostałych $n - 1$, czyli $\binom{n - 1}{k}$ sposobów). Reguła dodawania daje dokładnie prawą stronę równości!

```callout
kind: uwaga
title: Najgroźniejsza pułapka kombinatoryki – błąd wielokrotnego zliczania!
text: |
  **Zadanie:** Spośród $5$ kobiet i $6$ mężczyzn wybieramy $4$-osobową komisję (bez ról), w której musi być **co najmniej jedna kobieta**.

  - **Błędne rozumowanie:** „Najpierw wybiorę jedną kobietę na $\binom{5}{1} = 5$ sposobów, a potem dobiorę dowolne $3$ osoby z pozostałych $10$ osób na $\binom{10}{3} = 120$ sposobów, co daje $5 \cdot 120 = 600$ komisji.”
  - **Dlaczego wynik $600$ jest ewidentnie błędny?** Wszystkich $4$-osobowych komisji z $11$ osób jest zaledwie $\binom{11}{4} = 330$ – wynik $600$ jest niemal dwa razy większy niż cała przestrzeń możliwości! Powód błędu: każdą komisję mającą np. dwie kobiety (Anię i Basię) policzono **podwójnie** – raz, gdy Ania była „tą wybraną na starcie”, a Basia trafiła z puli $10$ pozostałych, i drugi raz z zamienionymi rolami (a komisje z trzema lub czterema kobietami policzono odpowiednio trzy- i czterokrotnie)!
  - **Poprawne strategie (obie dają wynik $315$):**
    1. **Metoda dopełnienia:** wszystkie komisje minus komisje złożone z samych mężczyzn: $\binom{11}{4} - \binom{6}{4} = 330 - 15 = 315$.
    2. **Podział na rozłączne przypadki** według dokładnej liczby kobiet ($1, 2, 3$ lub $4$): $\binom{5}{1}\binom{6}{3} + \binom{5}{2}\binom{6}{2} + \binom{5}{3}\binom{6}{1} + \binom{5}{4}\binom{6}{0} = 100 + 150 + 60 + 5 = 315$.
```

## Łączenie strategii: pozycje cyfr i przypadek z zerem

Najciekawsze zadania maturalne łączą **symbol Newtona** (wybór pozycji dla powtarzających się znaków) z **regułą mnożenia** oraz **rozbiciem na przypadki rozłączne** (np. ze względu na cyfrę $0$ na początku liczby wielocyfrowej). Zobacz, jak czysto działa to połączenie.

```derivation
title: 'Przykład 3: Liczby pięciocyfrowe z dokładnie dwiema siódemkami i cyframi parzystymi'
intro: 'Obliczymy, ile istnieje liczb pięciocyfrowych, w których zapisie dziesiętnym cyfra $7$ występuje dokładnie dwa razy, a pozostałe trzy cyfry są parzyste (mogą się powtarzać).'
steps:
  - label: Krok 1 – Identyfikacja ograniczenia na pierwszej pozycji
    text: 'Zbiór cyfr parzystych to $\{0, 2, 4, 6, 8\}$ ($5$ cyfr), ale na pierwszym miejscu liczby pięciocyfrowej nie może stać cyfra $0$. Ponieważ pierwsza cyfra może być siódemką albo niezerową cyfrą parzystą, rozbijamy zliczanie na dwa rozłączne przypadki.'
    eq: '\text{Przypadek I: pierwsza cyfra to } 7 \qquad \text{albo} \qquad \text{Przypadek II: pierwsza cyfra należy do } \{2, 4, 6, 8\}'
    op: 'Obliczamy liczbę możliwości w Przypadku I (pierwsza cyfra to $7$)'
    why: 'Gdy na pierwszym miejscu stoi już jedna siódemka, z pozostałych $4$ pozycji wybieramy $1$ miejsce dla drugiej siódemki, a pozostałe $3$ miejsca zapełniamy dowolnymi cyframi parzystymi z zerem włącznie.'
  - label: Krok 2 – Przypadek I (liczba zaczyna się od 7)
    eq: 'n_1 = 1 \cdot \binom{4}{1} \cdot 5^3 = 4 \cdot 125 = 500'
    op: 'Przechodzimy do Przypadku II (na początku stoi jedna z $4$ niezerowych cyfr parzystych)'
    why: 'W Przypadku II pierwszą cyfrę wybieramy na $4$ sposoby, następnie spośród $4$ pozostałych pozycji wybieramy $2$ miejsca dla obu siódemek ($\binom{4}{2}$), a ostatnie $2$ wolne miejsca zapełniamy dowolną z $5$ cyfr parzystych ($5^2$).'
  - label: Krok 3 – Przypadek II (liczba zaczyna się od 2, 4, 6 lub 8)
    eq: 'n_2 = 4 \cdot \binom{4}{2} \cdot 5^2 = 4 \cdot 6 \cdot 25 = 600'
    op: 'Łączymy oba rozłączne przypadki regułą dodawania'
    why: 'Żadna liczba nie zaczyna się jednocześnie od $7$ i od cyfry parzystej, więc przypadki nie mają części wspólnej.'
  - label: Krok 4 – Łączna liczba możliwości i weryfikacja przez dopełnienie
    eq: 'n = 500 + 600 = 1\,100'
    note: 'Szybka weryfikacja metodą dopełnienia: wszystkich pięcioznakowych ciągów (z zerem dozwolonym na początku) jest $\binom{5}{2} \cdot 5^3 = 10 \cdot 125 = 1\,250$. Odejmujemy ciągi zaczynające się od zera, których jest $\binom{4}{2} \cdot 5^2 = 6 \cdot 25 = 150$. Różnica wynosi $1\,250 - 150 = 1\,100$ – dokładnie tyle samo!'
result: 'Istnieje $1\,100$ takich liczb pięciocyfrowych.'
```

```match
title: Dobierz strategię zliczania do opisanej sytuacji
pairs:
  - { left: 'Wybór $3$-osobowej delegacji (bez ról) spośród $10$ uczniów', right: 'Kombinacja bez powtórzeń: $\binom{10}{3} = 120$' }
  - { left: 'Wybór przewodniczącego, skarbnika i sekretarza spośród $10$ uczniów', right: 'Wariacja bez powtórzeń: $10 \cdot 9 \cdot 8 = 720$' }
  - { left: 'Ustawienie $6$ różnych książek na jednej półce', right: 'Permutacja bez powtórzeń: $6! = 720$' }
  - { left: 'Utworzenie $4$-znakowego kodu z liter A, B, C (litery mogą się powtarzać)', right: 'Wariacja z powtórzeniami: $3^4 = 81$' }
  - { left: 'Zespół $4$-osobowy z co najmniej jedną osobą z danej grupy', right: 'Metoda dopełnienia: wszystkie zespoły minus zespoły bez tej grupy' }
```

## Zadania do samodzielnego rozwiązania

```reveal
title: 'Zadanie 1: Wybór samorządu z warunkiem „co najmniej dwóch”'
prompt: 'Wśród kandydatów do $4$-osobowego samorządu szkolnego (bez podziału na funkcje) jest $7$ uczniów klas trzecich i $5$ uczniów klas czwartych. Na ile sposobów można wybrać ten samorząd tak, aby w jego składzie znalazło się **co najmniej dwóch** uczniów klas czwartych?'
hint: 'Możesz rozbić zadanie na trzy rozłączne przypadki ($2$, $3$ albo $4$ uczniów z klas czwartych) albo zastosować metodę dopełnienia: od wszystkich $\binom{12}{4}$ wyborów odejmij składy z $0$ lub $1$ uczniem z klas czwartych.'
steps:
  - label: Krok 1 – Rozbicie na trzy rozłączne przypadki
    text: 'Warunek „co najmniej dwóch uczniów z klas czwartych” oznacza dokładnie $2$, $3$ albo $4$ czwartoklasistów. W każdym przypadku osobno dobieramy czwartoklasistów i brakujących trzecioklasistów (reguła mnożenia).'
    eq: 'n_2 = \binom{5}{2} \cdot \binom{7}{2} = 10 \cdot 21 = 210'
    op: 'Obliczamy drugi przypadek: dokładnie $3$ uczniów klas czwartych i $1$ uczeń klasy trzeciej'
    why: 'Kolejność w samorządzie nie ma znaczenia, więc w obu podgrupach stosujemy kombinacje.'
  - label: Krok 2 – Przypadek z trzema oraz czterema czwartoklasistami
    eq: 'n_3 = \binom{5}{3} \cdot \binom{7}{1} = 10 \cdot 7 = 70'
    op: 'Obliczamy trzeci przypadek: wszyscy $4$ członkowie samorządu pochodzą z klas czwartych'
    why: 'Z klasy trzeciej wybieramy wtedy $0$ osób ($\binom{7}{0} = 1$), a z klas czwartych $4$ osoby ($\binom{5}{4} = \binom{5}{1} = 5$).'
  - eq: 'n_4 = \binom{5}{4} \cdot \binom{7}{0} = 5 \cdot 1 = 5'
    op: 'Dodajemy wyniki z trzech rozłącznych przypadków (reguła dodawania)'
    why: 'Żaden wybrany skład nie ma jednocześnie różnej liczby uczniów klas czwartych.'
  - label: Krok 3 – Suma wyników i kontrola metodą dopełnienia
    eq: 'n = 210 + 70 + 5 = 285'
    note: 'Kontrola przez dopełnienie: wszystkich składów jest $\binom{12}{4} = 495$. Składów z $0$ czwartoklasistów jest $\binom{7}{4} = 35$, a z $1$ czwartoklasistą $\binom{5}{1}\binom{7}{3} = 5 \cdot 35 = 175$. Otrzymujemy $495 - (35 + 175) = 285$ – pełna zgodność!'
result: 'Samorząd można wybrać na $285$ różnych sposobów.'
```

```reveal
title: 'Zadanie 2: Zliczanie anagramów przez wybór pozycji (bez wkuwania nowego wzoru)'
prompt: 'Ile różnych $6$-literowych napisów (niekoniecznie mających sens w języku polskim) można utworzyć, wykorzystując wszystkie litery słowa `BANANA` (czyli trzy identyczne litery `A`, dwie identyczne litery `N` oraz jedną literę `B`)?'
hint: 'Zamiast szukać osobnego wzoru na permutacje z powtórzeniami, narysuj $6$ pustych miejsc i kolejno wybieraj, które pozycje zajmą trzy litery `A`, potem które z pozostałych zajmą dwie litery `N`, a na końcu wstaw `B`.'
steps:
  - label: Krok 1 – Wybór pozycji dla trzech identycznych liter A
    text: 'Ponieważ trzy litery `A` są nierozróżnialne, liczy się wyłącznie zbiór $3$ pozycji spośród $6$, na których te litery staną (ich wewnętrzna kolejność nie zmienia napisu).'
    eq: 'k_{\text{A}} = \binom{6}{3} = \frac{6 \cdot 5 \cdot 4}{3 \cdot 2 \cdot 1} = 20'
    op: 'Spośród pozostałych $3$ wolnych miejsc wybieramy $2$ pozycje dla dwóch identycznych liter N'
    why: 'Dwie litery `N` także są nierozróżnialne, więc znów używamy symbolu Newtona.'
  - label: Krok 2 – Wybór pozycji dla liter N oraz B
    eq: 'k_{\text{N}} = \binom{3}{2} = 3'
    op: 'Na jedyne pozostałe wolne miejsce wstawiamy literę B ($1$ sposób) i mnożymy liczby możliwości z kolejnych etapów'
    why: 'Wypełniamy kolejne zbiory pozycji po sobie (spójnik „i”), więc stosujemy regułę mnożenia.'
  - label: Krok 3 – Łączna liczba różnych napisów
    eq: 'n = \binom{6}{3} \cdot \binom{3}{2} \cdot \binom{1}{1} = 20 \cdot 3 \cdot 1 = 60'
    note: 'Zauważ, że po skróceniu czynników $3!$ oraz $1!$ iloczyn $\binom{6}{3} \cdot \binom{3}{2} \cdot \binom{1}{1}$ daje dokładnie znany wzór na permutacje z powtórzeniami $\frac{6!}{3!\,2!\,1!}$, czyli $\frac{720}{12} = 60$.'
result: 'Z liter słowa `BANANA` można utworzyć $60$ różnych napisów.'
```

```reveal
title: 'Zadanie 3: Równanie z symbolem Newtona'
prompt: 'Wyznacz wszystkie liczby naturalne $n \ge 2$ spełniające równanie $\binom{n}{2} + \binom{n + 1}{2} = 49$.'
hint: 'Zapisz oba symbole Newtona w postaci ułamków, skracając silnie: $\binom{n}{2} = \frac{n(n - 1)}{2}$ oraz $\binom{n + 1}{2} = \frac{(n + 1)n}{2}$. Następnie dodaj oba ułamki o wspólnym mianowniku $2$.'
steps:
  - label: Krok 1 – Ustalenie dziedziny i rozpisanie obu symboli Newtona
    text: 'Z definicji symbolu Newtona dolny indeks nie może przekraczać górnego, więc musi zachodzić $n \in \mathbb{N}$ oraz $n \ge 2$. Rozpisujemy oba składniki po lewej stronie równania.'
    eq: '\binom{n}{2} = \frac{n!}{2!\,(n - 2)!} = \frac{n(n - 1)}{2}'
    op: 'Analogicznie rozpisujemy drugi składnik $\binom{n + 1}{2}$'
    why: 'Zapisujemy $(n + 1)! = (n + 1) \cdot n \cdot (n - 1)!$, dzięki czemu czynnik $(n - 1)!$ skraca się z mianownikiem.'
  - eq: '\binom{n + 1}{2} = \frac{(n + 1)!}{2!\,(n - 1)!} = \frac{(n + 1)n}{2}'
    op: 'Wstawiamy oba uproszczone wyrażenia do wyjściowego równania'
    why: 'Oba ułamki mają wspólny mianownik $2$, więc łatwo dodamy ich liczniki.'
  - label: Krok 2 – Uproszczenie lewej strony równania
    eq: '\frac{n(n - 1)}{2} + \frac{n(n + 1)}{2} = 49'
    op: 'Łączymy ułamki na jednej kresce ułamkowej i wyłączamy wspólny czynnik $n$ w liczniku'
    why: 'W nawiasie składniki $-1$ oraz $+1$ natychmiast się zredukują.'
  - eq: '\frac{n\bigl((n - 1) + (n + 1)\bigr)}{2} = 49'
    op: 'Upraszczamy nawias do $2n$ i skracamy dwójkę w liczniku z dwójką w mianowniku'
    why: 'Otrzymujemy niezwykle proste równanie kwadratowe dla niewiadomej $n$.'
  - label: Krok 3 – Rozwiązanie równania i sprawdzenie dziedziny
    eq: 'n^2 = 49'
    op: 'Wyznaczamy pierwiastki równania $n^2 = 49$ i konfrontujemy je z dziedziną $n \ge 2$'
    why: 'Liczba $-7$ spełnia równanie algebraiczne $n^2 = 49$, ale nie należy do dziedziny symbolu Newtona.'
  - eq: 'n = 7 \qquad \text{(odrzucamy } n = -7\text{, ponieważ } n \ge 2\text{)}'
    note: 'Sprawdzenie dla $n = 7$: $\binom{7}{2} + \binom{8}{2} = 21 + 28 = 49$.'
result: 'Jedynym rozwiązaniem równania jest liczba naturalna $n = 7$.'
```

## Sprawdź się

```quiz
title: Sprawdź, czy pewnie dobierasz strategie zliczania
questions:
  - question: 'Spośród $8$ kandydatów wybieramy najpierw $3$-osobową komisję bez podziału na funkcje, a w drugim konkursie wybieramy przewodniczącego, zastępcę i sekretarza (każda osoba pełni najwyżej jedną funkcję). Jakie są liczby sposobów w obu sytuacjach?'
    options:
      - text: 'W obu sytuacjach po $56$ sposobów.'
        feedback: 'Gdy funkcje są rozróżnialne (przewodniczący, zastępca, sekretarz), zamiana ról między tymi samymi trzema osobami daje inny wynik – możliwości jest $3! = 6$ razy więcej.'
      - text: 'W obu sytuacjach po $336$ sposobów.'
        feedback: 'Liczba $336 = 8 \cdot 7 \cdot 6$ uwzględnia kolejność ról, więc dla komisji bez podziału na funkcje liczy każdą trójkę sześciokrotnie.'
      - text: 'Komisja bez funkcji: $56$ sposobów; trzy rozróżnialne funkcje: $336$ sposobów.'
        correct: true
      - text: 'Komisja bez funkcji: $24$ sposoby; trzy rozróżnialne funkcje: $512$ sposobów.'
        feedback: 'Wynik $512 = 8^3$ pozwalałby jednej osobie pełnić kilka funkcji naraz, a $24$ nie odpowiada liczbie kombinacji $\binom{8}{3}$.'
    explanation: |
      Dla komisji bez podziału na funkcje kolejność nie ma znaczenia, więc stosujemy kombinacje:

      $$
      \binom{8}{3} = \frac{8 \cdot 7 \cdot 6}{3 \cdot 2 \cdot 1} = 56
      $$

      Dla trzech rozróżnialnych funkcji kolejność ma znaczenie i osoby nie mogą się powtarzać, więc stosujemy wariacje bez powtórzeń:

      $$
      8 \cdot 7 \cdot 6 = 336
      $$
  - question: 'Ile wynosi wartość symbolu Newtona $\binom{12}{10}$?'
    options:
      - text: '$66$'
        correct: true
      - text: '$132$'
        feedback: 'Pamiętaj o podzieleniu przez $2! = 2$ w mianowniku: $\frac{12 \cdot 11}{2} = 66$, a nie $12 \cdot 11 = 132$.'
      - text: '$120$'
        feedback: 'Sprawdź symetrię symbolu Newtona: $\binom{12}{10} = \binom{12}{2} = \frac{12 \cdot 11}{2}$.'
      - text: '$22$'
        feedback: 'Symbol Newtona nie jest iloczynem $2 \cdot 11$, lecz ilorazem $\frac{12!}{10!\,2!}$.'
    explanation: |
      Korzystamy z symetrii symbolu Newtona $\binom{n}{k} = \binom{n}{n - k}$:

      $$
      \binom{12}{10} = \binom{12}{2} = \frac{12 \cdot 11}{2 \cdot 1} = 66
      $$
  - question: 'Ile przekątnych ma ośmiokąt wypukły?'
    options:
      - text: '$28$'
        feedback: 'Liczba $\binom{8}{2} = 28$ zlicza **wszystkie** odcinki łączące pary wierzchołków – łącznie z $8$ bokami ośmiokąta! Boki nie są przekątnymi.'
      - text: '$56$'
        feedback: 'Iloczyn $8 \cdot 7 = 56$ liczy każdy odcinek $AB$ podwójnie (jako $AB$ oraz $BA$), a ponadto uwzględnia boki wielokąta.'
      - text: '$16$'
        feedback: 'Z każdego z $8$ wierzchołków wychodzi po $5$ przekątnych (nie łączymy wierzchołka ze sobą ani z dwoma sąsiadami), ale każdą przekątną liczymy z obu jej końców: $\frac{8 \cdot 5}{2} = 20$.'
      - text: '$20$'
        correct: true
    explanation: |
      Każde dwa różne wierzchołki ośmiokąta wyznaczają dokładnie jeden odcinek (kolejność wierzchołków nie ma znaczenia). Wszystkich takich odcinków jest:

      $$
      \binom{8}{2} = \frac{8 \cdot 7}{2} = 28
      $$

      Spośród nich dokładnie $8$ odcinków to boki ośmiokąta, więc liczba przekątnych wynosi:

      $$
      28 - 8 = 20
      $$
  - question: 'Z grupy $4$ dziewcząt i $5$ chłopców wybieramy $3$-osobowy zespół bez ról tak, aby była w nim **co najmniej jedna dziewczyna**. Dlaczego działanie $\binom{4}{1} \cdot \binom{8}{2} = 112$ daje błędny wynik?'
    options:
      - text: 'Ponieważ zamiast mnożenia trzeba dodać $\binom{4}{1} + \binom{8}{2}$.'
        feedback: 'Dodawanie zliczałoby wybór jednej dziewczyny ALBO dwóch osób, a nie trzyosobowego zespołu.'
      - text: 'Ponieważ zespoły zawierające $2$ lub $3$ dziewczęta zostały policzone wielokrotnie, zależnie od tego, która dziewczyna została wybrana w pierwszym kroku.'
        correct: true
      - text: 'Ponieważ w pierwszym kroku należało użyć wariacji zamiast kombinacji.'
        feedback: 'Wybór $1$ osoby z $4$ daje $4$ niezależnie od nazwy schematu – problemem jest sztuczne wyróżnienie jednej z dziewcząt w grupie bez ról.'
      - text: 'Ponieważ $\binom{8}{2}$ nie pozwala wybrać do zespołu dwóch chłopców.'
        feedback: 'Pula pozostałych $8$ osób zawiera wszystkich $5$ chłopców, więc $\binom{8}{2}$ jak najbardziej dopuszcza dwóch chłopców; kłopotem są zespoły z więcej niż jedną dziewczyną.'
    explanation: |
      Wszystkich możliwych $3$-osobowych zespołów spośród $9$ osób jest zaledwie $\binom{9}{3} = 84$, więc wynik $112$ jest niemożliwy! Działanie $\binom{4}{1} \cdot \binom{8}{2}$ liczy każdy zespół z dwiema dziewczętami dwukrotnie, a zespół z trzema dziewczętami trzykrotnie.

      Poprawny wynik z metody dopełnienia (od wszystkich zespołów odejmujemy zespoły samych chłopców):

      $$
      \binom{9}{3} - \binom{5}{3} = 84 - 10 = 74
      $$
```

## Podsumowanie

- **Najpierw strategia, potem wzór:** przed zapisaniem symbolu sprawdź dwa pytania – czy kolejność (lub przypisanie ról) ma znaczenie oraz czy elementy mogą się powtarzać.
- **Związek między wariacjami a kombinacjami:** wariacje bez powtórzeń $V_n^k = \frac{n!}{(n - k)!}$ liczą wybory uporządkowane, a kombinacje $\binom{n}{k} = \frac{n!}{k!(n - k)!}$ powstają przez podzielenie wariacji przez $k!$, czyli usunięcie wszystkich przestawień tej samej grupy.
- **Własności symbolu Newtona:** symetria $\binom{n}{k} = \binom{n}{n - k}$ (dla $0 \le k \le n$) drastycznie skraca rachunki, wartości brzegowe to $\binom{n}{0} = \binom{n}{n} = 1$ (bo $0! = 1$), a tożsamość Pascala $\binom{n}{k} = \binom{n - 1}{k - 1} + \binom{n - 1}{k}$ (dla $1 \le k \le n - 1$) rozbija wybór podzbioru względem jednego wyróżnionego elementu.
- **Metody dla zadań z ograniczeniami:** używaj **metody bloku** (gdy elementy muszą stać razem), **metody przerw** (gdy żadne dwa wybrane elementy nie mogą sąsiadować) oraz **metody dopełnienia** lub **rozłącznych przypadków** przy zwrocie „co najmniej jeden”.
- **Zawsze pilnuj nadliczbowego zliczania:** nigdy nie mieszaj w jednym iloczynie wyboru „pierwszego przedstawiciela grupy” z dobieraniem z reszty tej samej grupy bez ról – sprawdzaj też, czy Twój wynik nie przekracza liczby wszystkich możliwych wyborów bez ograniczeń.
