---
title: 'Kombinatoryczne strategie zliczania: permutacje, wariacje, kombinacje i symbol Newtona'
requirements: ["II.4", "XI.1", "XI.2"]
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

Zliczanie możliwości bez wypisywania ich po kolei jest podstawą kryptografii (siła haseł), informatyki (testowanie konfiguracji), planowania grafików oraz rachunku prawdopodobieństwa. Na maturze rozszerzonej niemal każde trudniejsze zadanie probabilistyczne zaczyna się od poprawnego policzenia liczby zdarzeń.

Zobacz na jednym przykładzie, dlaczego samo wkuwanie nazw wzorów nie działa. Wyobraź sobie pięcioro finalistów szkolnego konkursu programistycznego: Anię, Bartka, Celinę, Dawida i Ewę. Komisja podejmuje dwie podobne decyzje o zupełnie różnych wynikach:

1. **Decyzja pierwsza – rozdanie podium (1., 2. i 3. miejsce):** na ile sposobów można przyznać kolejno złoty, srebrny i brązowy medal trojgu finalistom? Z reguły mnożenia na pierwsze miejsce mamy $5$ kandydatów, na drugie $4$, a na trzecie $3$ – łącznie $5 \cdot 4 \cdot 3 = 60$ układów. Zestaw `(Ania – złoto, Bartek – srebro, Celina – brąz)` to **inny wynik** niż `(Celina – złoto, Ania – srebro, Bartek – brąz)`.
2. **Decyzja druga – wybór trzyosobowej delegacji bez podziału na role:** na ile sposobów można wybrać trzyosobowy zespół na dokładnie takich samych prawach? Teraz trójki `(Ania, Bartek, Celina)` oraz `(Celina, Ania, Bartek)` oznaczają **tę samą delegację**. Każda wybrana trójka mogła stanąć na podium na $3 \cdot 2 \cdot 1 = 6$ sposobów, więc w liczbie $60$ każdą delegację policzyliśmy sześciokrotnie – różnych delegacji jest $\frac{60}{6} = 10$.

Te dwa schematy mają swoje nazwy, które za chwilę poznasz dokładnie. Wybór z ważną kolejnością (podium) nazywamy **wariacją**, a wybór samego składu bez kolejności (delegacja) to **kombinacja**, zapisywana **symbolem Newtona** $\binom{5}{3}$. Iloczyn kolejnych liczb $3 \cdot 2 \cdot 1$ zapisujemy krótko symbolem **silni** $3!$. Zobacz związek między liczbą podiów ($60$) a liczbą delegacji ($10$) na poniższej scenie.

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
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/regula-mnozenia-i-regula-dodawania
    linkLabel: Wróć do reguły mnożenia i dodawania
  - label: Równania kwadratowe
    text: 'W zadaniach z symbolem Newtona (np. $\binom{n}{2} = 28$) po rozpisaniu ułamka często pojawia się równanie kwadratowe dla niewiadomej $n$. Pamiętaj, aby po wyznaczeniu pierwiastków odrzucić wartości spoza dziedziny (liczba elementów $n$ musi być liczbą naturalną spełniającą $n \ge k$).'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Wróć do równań kwadratowych
  - label: Prawdopodobieństwo klasyczne
    text: 'Klasyczny wzór $P(A) = \frac{\lvert A \rvert}{\lvert \Omega \rvert}$ wymaga zliczenia równoprawnych zdarzeń w $\Omega$ i w $A$. Bez kombinatoryki nie da się rozwiązać większości zadań probabilistycznych z losowaniem wielu obiektów naraz.'
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/prawdopodobienstwo-klasyczne
    linkLabel: Wróć do prawdopodobieństwa klasycznego
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Wszystkie wzory z tej lekcji (silnia, wariacje i symbol Newtona) są zwartymi zapisami reguły mnożenia, czasem uzupełnionej o dzielenie przez liczbę identycznych przestawień, gdy kolejność przestaje mieć znaczenie.'
```

## Gdy kolejność ma znaczenie: silnia, permutacje i wariacje

Kiedy liczy się porządek elementów (np. ustawienie osób w kolejce, utworzenie hasła, rozdanie różnych funkcji), reguła mnożenia prowadzi do trzech naturalnych schematów:

1. **Permutacje bez powtórzeń (ustawiamy w rzędzie wszystkie $n$ różnych elementów – nikogo nie odrzucamy, tylko zmieniamy kolejność):**
   Na pierwsze miejsce mamy $n$ możliwości, na drugie $n - 1$, na trzecie $n - 2$, aż na ostatnie zostaje $1$ element. Ten iloczyn kolejnych liczb naturalnych od $1$ do $n$ zapisujemy krótko symbolem **silni** $n!$:

   $$
   P_n = n! = 1 \cdot 2 \cdot 3 \cdot \ldots \cdot n \qquad (\text{dla } n \ge 1)
   $$

   Na przykład $5! = 1 \cdot 2 \cdot 3 \cdot 4 \cdot 5 = 120$. Dlaczego matematycy przyjmują dodatkowo umowę **$0! = 1$**? Po pierwsze, pusty zbiór $0$ książek można ustawić na półce na dokładnie **jeden** sposób (zostawiając półkę pustą). Po drugie, zależność $(n - 1)! = \frac{n!}{n}$ daje dla $n = 1$ równość $0! = \frac{1!}{1} = 1$, dzięki czemu wszystkie wzory z silniami działają bez wyjątków także dla $k = 0$ oraz $k = n$.

2. **Wariacje bez powtórzeń (wybieramy $k$ różnych elementów spośród $n$ i ustawiamy je w kolejności, $1 \le k \le n$):**
   Wypełniamy $k$ kolejnych pudełek bez powtarzania elementów, tak jak przy podium dla $3$ osób z $5$: $5 \cdot 4 \cdot 3$. Aby zapisać ten iloczyn zwarcie z użyciem silni, domnażamy go przez brakujący „ogon” $(n - k)!$ i dzielimy przez ten sam czynnik $(n - k)!$. Przyjmując umowę $V_n^0 = 1$, ten wzór obejmuje także pusty wybór $k = 0$:

   $$
   V_n^k = n(n - 1)\cdots(n - k + 1) = \frac{n!}{(n - k)!}
   $$

3. **Wariacje z powtórzeniami (wybieramy $k$ elementów spośród $n$ w kolejności, gdy każdy element można wybrać wielokrotnie):**
   Tutaj liczba pozycji $k$ może być nawet większa niż liczba dostępnych znaków $n$. W każdym z $k$ pudełek mamy pełny zestaw $n$ opcji – tak jak w kodzie PIN albo przy $k$-krotnym rzucie kostką:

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

W zadaniach z ustawianiem w szeregu często pojawiają się warunki sąsiedztwa: „te osoby muszą stać obok siebie” albo „żadne dwie nie mogą stać obok siebie”. Rozwiązują je dwie proste strategie:
- **Metoda jednego bloku:** sklejamy osoby wymagające sąsiedztwa w jeden wspólny obiekt, ustawiamy go z resztą grupy, a na końcu mnożymy przez przestawienia wewnątrz bloku.
- **Metoda przerw (luk):** najpierw ustawiamy elementy bez ograniczeń, a elementy rozdzielane wstawiamy po jednym w przerwy między nimi i na końcach szeregu.

```derivation
title: 'Przykład 1: Strategia bloku i strategia przerw'
intro: 'W szeregu do zdjęcia ustawia się $4$ chłopców i $3$ dziewczęta (wszystkie $7$ osób jest rozróżnialnych). Obliczymy liczbę ustawień, w których: a) wszystkie trzy dziewczęta stoją obok siebie, b) żadne dwie dziewczęta nie stoją obok siebie.'
idea: 'Oba warunki mówią, kto stoi **obok** kogo, więc nie przeglądamy wszystkich $7!$ ustawień, tylko budujemy właściwe ustawienia etapami. Pomaga reguła mnożenia: gdy każdy wybór w jednym etapie da się połączyć z każdym wyborem w następnym, liczby możliwości mnożymy.'
parts:
  - label: 'a) wszystkie trzy dziewczęta razem'
    idea: 'Strategia bloku: sklejamy trzy dziewczęta w jeden „blok” – wtedy na pewno stoją razem. Ustawiamy blok razem z chłopcami, a potem dziewczęta wewnątrz bloku.'
    steps:
      - text: 'Blok i $4$ chłopców to $4 + 1 = 5$ obiektów. Na pierwsze miejsce mamy $5$ kandydatów, na drugie $4$ itd.:'
        eq: 'n_{\text{obiektów}} = 5! = 120'
        op: 'Mnożymy przez $3!$ – kolejność dziewcząt w bloku'
        why: 'Każde z $120$ ustawień bloku i chłopców daje $3! = 6$ różnych zdjęć, bo dziewczęta mogą się zamieniać miejscami wewnątrz bloku. Każde ustawienie łączy się z każdą zamianą – reguła mnożenia.'
    final: 'n_a = 5! \cdot 3! = 120 \cdot 6 = 720'
  - label: 'b) żadne dwie dziewczęta obok siebie'
    idea: 'Strategia przerw: najpierw ustawiamy chłopców, którzy nie mają ograniczeń, a dziewczęta wstawiamy w przerwy między nimi i na końcach – najwyżej jedną w każdą przerwę. Wtedy żadne dwie nie staną obok siebie.'
    steps:
      - text: 'Czterech chłopców ustawiamy na $4!$ sposobów; między nimi i na obu końcach powstaje $5$ przerw: $\_\; \text{Ch}\; \_\; \text{Ch}\; \_\; \text{Ch}\; \_\; \text{Ch}\; \_$.'
        eq: 'n_{\text{chłopców}} = 4! = 24'
        op: 'Wstawiamy $3$ dziewczęta w $5$ przerw'
        why: 'Pierwsza dziewczyna wybiera jedną z $5$ przerw, druga jedną z $4$ pozostałych, trzecia jedną z $3$ – po jednej w przerwie, bo dwie w tej samej przerwie stałyby obok siebie. Dziewczęta są rozróżnialne, więc kolejność wyboru ma znaczenie: to wariacja bez powtórzeń $V_5^3$.'
      - eq: 'n_{\text{miejsc}} = 5 \cdot 4 \cdot 3 = 60'
        op: 'Łączymy oba etapy regułą mnożenia'
        why: 'Każde ustawienie chłopców da się połączyć z każdym rozmieszczeniem dziewcząt w przerwach.'
    final: 'n_b = 24 \cdot 60 = 1\,440'
result: 'Wszystkie trzy dziewczęta stoją obok siebie w $720$ ustawieniach, a żadne dwie nie sąsiadują ze sobą w $1\,440$ ustawieniach. Uwaga na częsty błąd: wszystkich ustawień jest $7! = 5\,040$, a $720 + 1\,440 = 2\,160 \neq 5\,040$, bo zdarzenia „wszystkie trzy razem” i „żadne dwie obok siebie” **nie są przeciwne**. W pozostałych $2\,880$ ustawieniach dokładnie dwie dziewczęta stoją obok siebie, a trzecia osobno.'
```

## Gdy kolejność nie ma znaczenia: kombinacje i symbol Newtona

Wróćmy do wyboru podzbioru bez uwzględniania kolejności, czyli **kombinacji bez powtórzeń**. Liczbę wszystkich $k$-elementowych podzbiorów zbioru $n$-elementowego oznaczamy **symbolem Newtona** $\binom{n}{k}$ (czytamy: „$n$ po $k$”). Nazwa upamiętnia Isaaca Newtona, który wykorzystywał te liczby w rozwinięciu potęgi dwumianu $(a + b)^n$. Zobacz wyprowadzenie jego wzoru z pomysłu dzielenia przez zbędne przestawienia.

```derivation
title: 'Przykład 2: Wzór na symbol Newtona i szybkie skracanie'
intro: 'Wyprowadzimy ogólny wzór na liczbę $k$-elementowych kombinacji bez powtórzeń ze zbioru $n$-elementowego ($0 \le k \le n$), a następnie sprawnie obliczymy wartość $\binom{10}{3}$.'
parts:
  - label: 'a) wzór ogólny'
    task: '\binom{n}{k}, \quad 0 \le k \le n'
    idea: 'Symbol Newtona $\binom{n}{k}$ to liczba wyborów $k$ elementów spośród $n$, **gdy kolejność się nie liczy** – wybieramy grupę, a nie kolejkę. Plan: policzyć uporządkowane wybory $k$ elementów na dwa sposoby i przyrównać wyniki.'
    steps:
      - text: 'Sposób pierwszy – od razu ustawiamy $k$ różnych elementów w kolejce (na pierwsze miejsce $n$ kandydatów, na drugie $n - 1$ itd.):'
        eq: 'V_n^k = \frac{n!}{(n - k)!}'
        op: 'Sposób drugi: najpierw grupa, potem jej kolejność'
        why: 'Tę samą kolejkę można zbudować w dwóch etapach: wybrać grupę $k$ elementów ($\binom{n}{k}$ sposobów), a potem ustawić ją w kolejce ($k!$ sposobów). Z reguły mnożenia wychodzi $\binom{n}{k} \cdot k!$ – a to te same uporządkowane wybory, więc ta sama liczba.'
      - eq: '\binom{n}{k} \cdot k! = \frac{n!}{(n - k)!}'
        op: 'Dzielimy obie strony przez $k!$'
        why: 'Wolno, bo $k! \ge 1$ (także $0! = 1$). Każda grupa była policzona $k!$ razy – raz dla każdej kolejności – więc dzielenie przez $k!$ zostawia każdą grupę dokładnie raz.'
    final: '\binom{n}{k} = \frac{n!}{k!\,(n - k)!}'
  - label: 'b) $\binom{10}{3}$'
    task: '\binom{10}{3} = \frac{10!}{3!\,7!}'
    idea: 'Nie wymnażamy całego $10!$: rozpisujemy go tylko do $7!$, który skraca się z mianownikiem, a resztę skracamy przed mnożeniem.'
    steps:
      - eq: '\binom{10}{3} = \frac{10 \cdot 9 \cdot 8 \cdot 7!}{3 \cdot 2 \cdot 1 \cdot 7!}'
        op: 'Skracamy $7!$'
        why: '$10! = 10 \cdot 9 \cdot 8 \cdot 7!$, bo $7!$ to iloczyn liczb od $1$ do $7$ – w $10!$ dochodzą tylko $8$, $9$ i $10$. Ten sam czynnik w liczniku i mianowniku daje $1$.'
      - eq: '\binom{10}{3} = \frac{10 \cdot 9 \cdot 8}{3 \cdot 2 \cdot 1}'
        op: 'Skracamy $9$ przez $3$ oraz $8$ przez $2$'
        why: 'Skracanie to dzielenie licznika i mianownika przez tę samą liczbę – wartość się nie zmienia, a liczby są mniejsze i trudniej o pomyłkę.'
      - eq: '\binom{10}{3} = 10 \cdot 3 \cdot 4'
    final: '\binom{10}{3} = 120'
```

Symbol Newtona ma dwie niezwykle użyteczne własności – obie wynikają z prostego liczenia, bez żadnej algebry:

1. **Symetria symbolu Newtona:**

   $$
   \binom{n}{k} = \binom{n}{n - k}
   $$

   Dlaczego wybór $7$ osób z $10$-osobowej grupy jest tak samo liczny jak wybór $3$ osób ($\binom{10}{7} = \binom{10}{3} = 120$)? Ponieważ wskazanie $7$ osób, które **jadą** na wycieczkę, jednoznacznie wyznacza $3$ osoby, które **zostają**. Wartości brzegowe wynoszą zawsze $\binom{n}{0} = 1$, $\binom{n}{n} = 1$ (dla $n \ge 0$) oraz $\binom{n}{1} = n$ (dla $n \ge 1$).

2. **Tożsamość Pascala:**

   $$
   \binom{n}{k} = \binom{n - 1}{k - 1} + \binom{n - 1}{k} \qquad \text{dla } 1 \le k \le n - 1
   $$

   Wyróżnij w $n$-osobowej klasie jedną osobę – na przykład Anię. Każdy $k$-osobowy zespół należy do jednego z dwóch **rozłącznych przypadków** (nie mogą zajść jednocześnie):
   - **Ania jest w zespole:** dobieramy $k - 1$ osób z pozostałych $n - 1$ na $\binom{n - 1}{k - 1}$ sposobów.
   - **Ani nie ma w zespole:** wybieramy wszystkie $k$ osób z pozostałych $n - 1$ na $\binom{n - 1}{k}$ sposobów.

   Reguła dodawania daje wprost sumę po prawej stronie.

Z tej reguły powstaje **trójkąt Pascala** (nazwany od XVII-wiecznego francuskiego matematyka Blaise'a Pascala). Jest to tablica liczb ułożonych w wierszach: na brzegach stoją jedynki, a każda liczba w środku jest sumą dwóch liczb bezpośrednio nad nią. Sprawdź symetrię i tożsamość Pascala na interaktywnym trójkącie poniżej.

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

Przy warunkach typu „co najmniej jeden” zamiast żmudnego zliczania wielu wariantów często pomaga **metoda dopełnienia** – liczymy wszystkie możliwe układy i odejmujemy te, które nie spełniają warunku. Zobacz poniżej, przed jakim pułapkowym błędem chroni ta strategia.

```callout
kind: uwaga
title: Najgroźniejsza pułapka kombinatoryki – błąd wielokrotnego zliczania!
text: |
  **Zadanie:** Spośród $5$ kobiet i $6$ mężczyzn wybieramy $4$-osobową komisję (bez ról), w której musi być **co najmniej jedna kobieta**.

  - **Błędne rozumowanie:** „Najpierw wybiorę jedną kobietę na $\binom{5}{1} = 5$ sposobów, a potem dobiorę dowolne $3$ osoby z pozostałych $10$ osób na $\binom{10}{3} = 120$ sposobów, co daje $5 \cdot 120 = 600$ komisji.”
  - **Dlaczego wynik $600$ jest ewidentnie błędny?** Wszystkich $4$-osobowych komisji z $11$ osób jest zaledwie $\binom{11}{4} = 330$ – wynik $600$ przekracza całą przestrzeń możliwości! Każdą komisję z dwiema kobietami (np. Anią i Basią) policzono podwójnie: raz z Anią wybraną na starcie, a drugi raz z Basią. Komisje z trzema lub czterema kobietami policzono odpowiednio trzy- i czterokrotnie.
  - **Poprawne strategie (obie dają wynik $315$):**
    1. **Metoda dopełnienia:** wszystkie komisje minus komisje złożone z samych mężczyzn: $\binom{11}{4} - \binom{6}{4} = 330 - 15 = 315$.
    2. **Podział na rozłączne przypadki** według dokładnej liczby kobiet ($1, 2, 3$ lub $4$): $\binom{5}{1}\binom{6}{3} + \binom{5}{2}\binom{6}{2} + \binom{5}{3}\binom{6}{1} + \binom{5}{4}\binom{6}{0} = 100 + 150 + 60 + 5 = 315$.
```

## Łączenie strategii: pozycje cyfr i przypadek z zerem

Najciekawsze zadania maturalne łączą **symbol Newtona** (wybór pozycji dla powtarzających się znaków) z **regułą mnożenia** oraz **rozbiciem na przypadki rozłączne** (np. ze względu na cyfrę $0$ na początku liczby wielocyfrowej). Zobacz, jak czysto działa to połączenie.

```derivation
title: 'Przykład 3: Liczby pięciocyfrowe z dwiema siódemkami'
intro: 'Obliczymy, ile istnieje liczb pięciocyfrowych, w których zapisie dziesiętnym cyfra $7$ występuje dokładnie dwa razy, a pozostałe trzy cyfry są parzyste (mogą się powtarzać).'
idea: 'Pierwsza cyfra liczby pięciocyfrowej nie może być zerem, a zero jest cyfrą parzystą – to psuje proste mnożenie. Dlatego dzielimy liczby na dwa rozłączne przypadki według pierwszej cyfry: siódemka albo niezerowa cyfra parzysta. Siódemki są jednakowe, więc dla nich wybieramy tylko zbiór miejsc (symbol Newtona), a każde z pozostałych miejsc zapełniamy jedną z $5$ cyfr parzystych $\{0, 2, 4, 6, 8\}$.'
parts:
  - label: 'Przypadek I: pierwsza cyfra to $7$'
    idea: 'Pierwsza cyfra – jeden sposób. Druga siódemka staje na jednym z $4$ pozostałych miejsc. Na $3$ wolne miejsca dowolne cyfry parzyste, zero też wolno: po $5$ możliwości na miejsce, cyfry mogą się powtarzać, więc $5 \cdot 5 \cdot 5 = 5^3$.'
    steps:
      - eq: 'n_1 = 1 \cdot \binom{4}{1} \cdot 5^3'
        op: 'Mnożymy'
        why: 'Reguła mnożenia: każde miejsce drugiej siódemki łączy się z każdym wypełnieniem wolnych miejsc.'
    final: 'n_1 = 4 \cdot 125 = 500'
  - label: 'Przypadek II: pierwsza cyfra z $\{2, 4, 6, 8\}$'
    idea: 'Pierwszą cyfrę wybieramy na $4$ sposoby (parzysta, ale nie zero). Obie siódemki stają na $2$ z $4$ pozostałych miejsc – są jednakowe, więc liczy się tylko zbiór miejsc: $\binom{4}{2}$. Na $2$ ostatnie miejsca dowolne cyfry parzyste: $5^2$.'
    steps:
      - eq: 'n_2 = 4 \cdot \binom{4}{2} \cdot 5^2'
        op: 'Mnożymy'
        why: '$\binom{4}{2} = \frac{4 \cdot 3}{2} = 6$: uporządkowanych par miejsc jest $4 \cdot 3$, ale każdą parę liczymy wtedy dwa razy, w dwóch kolejnościach – a jednakowe siódemki tych kolejności nie odróżniają.'
    final: 'n_2 = 4 \cdot 6 \cdot 25 = 600'
  - label: 'Razem'
    task: 'n = n_1 + n_2'
    steps:
      - eq: 'n = 500 + 600'
        op: 'Dodajemy'
        why: 'Reguła dodawania: żadna liczba nie zaczyna się jednocześnie od $7$ i od cyfry parzystej, więc przypadki się nie nakładają i nic nie liczymy dwa razy.'
    final: 'n = 1\,100'
result: 'Istnieje $1\,100$ takich liczb pięciocyfrowych. Kontrola metodą dopełnienia: wszystkich pięcioznakowych ciągów (z zerem dozwolonym na początku) jest $\binom{5}{2} \cdot 5^3 = 10 \cdot 125 = 1\,250$, a ciągów zaczynających się od zera – $\binom{4}{2} \cdot 5^2 = 6 \cdot 25 = 150$. Różnica $1\,250 - 150 = 1\,100$ – dokładnie tyle samo.'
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
idea: '„Co najmniej dwóch” to dokładnie $2$, $3$ albo $4$ czwartoklasistów – trzy rozłączne przypadki. W każdym wybieramy czwartoklasistów i brakujących trzecioklasistów; funkcji nie ma, więc kolejność się nie liczy – symbol Newtona. Obie grupy łączymy regułą mnożenia, a przypadki – regułą dodawania.'
parts:
  - label: '$2$ czwartoklasistów i $2$ trzecioklasistów'
    steps:
      - eq: 'n_2 = \binom{5}{2} \cdot \binom{7}{2}'
        op: 'Mnożymy'
        why: '$\binom{5}{2} = \frac{5 \cdot 4}{2} = 10$ i $\binom{7}{2} = \frac{7 \cdot 6}{2} = 21$. Każdą parę czwartoklasistów można połączyć z każdą parą trzecioklasistów – reguła mnożenia.'
    final: 'n_2 = 10 \cdot 21 = 210'
  - label: '$3$ czwartoklasistów i $1$ trzecioklasista'
    steps:
      - eq: 'n_3 = \binom{5}{3} \cdot \binom{7}{1}'
        op: 'Mnożymy'
        why: '$\binom{5}{3} = \binom{5}{2} = 10$: wybrać $3$ osoby do samorządu to to samo, co wybrać $2$, które do niego nie wejdą.'
    final: 'n_3 = 10 \cdot 7 = 70'
  - label: '$4$ czwartoklasistów'
    steps:
      - eq: 'n_4 = \binom{5}{4} \cdot \binom{7}{0}'
        op: 'Mnożymy'
        why: '$\binom{7}{0} = 1$ – jest dokładnie jeden sposób, żeby nie wybrać nikogo. $\binom{5}{4} = \binom{5}{1} = 5$ – wskazujemy jedną osobę, która zostaje poza samorządem.'
    final: 'n_4 = 5 \cdot 1 = 5'
  - label: 'Razem'
    task: 'n = n_2 + n_3 + n_4'
    steps:
      - eq: 'n = 210 + 70 + 5'
        op: 'Dodajemy'
        why: 'Reguła dodawania: każdy skład ma jedną, określoną liczbę czwartoklasistów, więc przypadki się nie nakładają.'
    final: 'n = 285'
result: 'Samorząd można wybrać na $285$ sposobów. Kontrola przez dopełnienie: wszystkich składów jest $\binom{12}{4} = 495$, składów bez czwartoklasistów – $\binom{7}{4} = 35$, a z jednym czwartoklasistą – $\binom{5}{1}\binom{7}{3} = 5 \cdot 35 = 175$. Otrzymujemy $495 - (35 + 175) = 285$ – pełna zgodność.'
```

```reveal
title: 'Zadanie 2: Anagramy przez wybór pozycji'
prompt: 'Ile różnych $6$-literowych napisów (niekoniecznie mających sens w języku polskim) można utworzyć, wykorzystując wszystkie litery słowa `BANANA` (czyli trzy identyczne litery `A`, dwie identyczne litery `N` oraz jedną literę `B`)?'
hint: 'Zamiast szukać osobnego wzoru na permutacje z powtórzeniami, narysuj $6$ pustych miejsc i kolejno wybieraj, które pozycje zajmą trzy litery `A`, potem które z pozostałych zajmą dwie litery `N`, a na końcu wstaw `B`.'
idea: 'Litery `A` są jednakowe, więc liczy się tylko **zbiór** ich pozycji, a nie kolejność – to wybór bez kolejności, czyli symbol Newtona. Wypełniamy $6$ miejsc etapami: najpierw miejsca dla `A`, potem z pozostałych dla `N`, na końcu `B` – i mnożymy liczby możliwości.'
steps:
  - text: 'Trzy jednakowe litery `A` zajmują $3$ z $6$ miejsc:'
    eq: 'k_{\text{A}} = \binom{6}{3} = \frac{6 \cdot 5 \cdot 4}{3 \cdot 2 \cdot 1} = 20'
    op: 'Z $3$ wolnych miejsc wybieramy $2$ dla liter `N`'
    why: 'Po rozstawieniu liter `A` zostały $3$ miejsca. Litery `N` też są jednakowe, więc znów liczy się tylko zbiór pozycji.'
  - eq: 'k_{\text{N}} = \binom{3}{2} = 3'
    op: '`B` na ostatnie miejsce i mnożymy etapy'
    why: 'Dla `B` zostaje jedno miejsce – $\binom{1}{1} = 1$ sposób. Każdy wybór pozycji `A` łączy się z każdym wyborem pozycji `N` – reguła mnożenia.'
  - eq: 'n = \binom{6}{3} \cdot \binom{3}{2} \cdot \binom{1}{1} = 20 \cdot 3 \cdot 1'
final: 'n = 60'
result: 'Z liter słowa `BANANA` można utworzyć $60$ różnych napisów. Po rozpisaniu silni iloczyn $\binom{6}{3} \cdot \binom{3}{2} \cdot \binom{1}{1}$ daje dokładnie znany wzór na permutacje z powtórzeniami: $\frac{6!}{3!\,2!\,1!} = \frac{720}{12} = 60$.'
```

```reveal
title: 'Zadanie 3: Równanie z symbolem Newtona'
prompt: 'Wyznacz wszystkie liczby naturalne $n \ge 2$ spełniające równanie $\binom{n}{2} + \binom{n + 1}{2} = 49$.'
hint: 'Zapisz oba symbole Newtona w postaci ułamków, skracając silnie: $\binom{n}{2} = \frac{n(n - 1)}{2}$ oraz $\binom{n + 1}{2} = \frac{(n + 1)n}{2}$. Następnie dodaj oba ułamki o wspólnym mianowniku $2$.'
idea: 'Symbol Newtona to liczba, więc mamy zwykłe równanie z niewiadomą $n$. Rozpisujemy oba symbole wzorem $\binom{n}{k} = \frac{n!}{k!\,(n - k)!}$, skracając silnie, i rozwiązujemy równanie. Dziedzina: dolny indeks nie może być większy od górnego, więc $n \ge 2$ – to odsieje fałszywe rozwiązania.'
steps:
  - text: 'Silnia $n!$ zawiera w sobie $(n - 2)!$, bo $n! = n(n - 1) \cdot (n - 2)!$; po skróceniu:'
    eq: '\binom{n}{2} = \frac{n!}{2!\,(n - 2)!} = \frac{n(n - 1)}{2}'
    op: 'Tak samo rozpisujemy drugi symbol'
    why: 'Teraz $(n + 1)! = (n + 1) \cdot n \cdot (n - 1)!$, więc skraca się $(n - 1)!$, a $2! = 2$.'
  - eq: '\binom{n + 1}{2} = \frac{(n + 1)!}{2!\,(n - 1)!} = \frac{(n + 1)n}{2}'
    op: 'Wstawiamy oba wyrażenia do równania'
  - eq: '\frac{n(n - 1)}{2} + \frac{n(n + 1)}{2} = 49'
    op: 'Dodajemy ułamki'
    why: 'Ułamki o wspólnym mianowniku dodajemy, dodając liczniki.'
  - eq: '\frac{n(n - 1) + n(n + 1)}{2} = 49'
    op: 'Wyłączamy $n$ przed nawias'
    why: 'Rozdzielność czytana od tyłu: $n \cdot a + n \cdot b = n(a + b)$. W nawiasie $-1$ i $+1$ się zniosą.'
  - eq: '\frac{n\bigl((n - 1) + (n + 1)\bigr)}{2} = 49'
    op: 'Upraszczamy nawias do $2n$'
  - eq: '\frac{n \cdot 2n}{2} = 49'
    op: 'Skracamy $2$'
  - eq: 'n^2 = 49'
    op: 'Pierwiastkujemy i sprawdzamy dziedzinę'
    why: 'Kwadrat równy $49$ mają dwie liczby: $7$ i $-7$. Liczba $-7$ spełnia samo równanie $n^2 = 49$, ale nie dziedzinę symbolu Newtona ($n \ge 2$) – odrzucamy ją.'
final: 'n = 7'
result: 'Sprawdzenie: $\binom{7}{2} + \binom{8}{2} = 21 + 28 = 49$. Jedynym rozwiązaniem równania jest liczba naturalna $n = 7$.'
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
- **Zawsze pilnuj nadliczbowego zliczania:** nigdy nie mieszaj w jednym iloczynie wyboru „pierwszego przedstawiciela grupy” z dobieraniem z reszty tej samej grupy bez ról. Kontroluj też, czy wynik nie przekracza liczby wszystkich wyborów bez ograniczeń.
