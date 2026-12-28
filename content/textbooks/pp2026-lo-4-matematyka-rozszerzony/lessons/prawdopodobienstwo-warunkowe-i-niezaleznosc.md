---
title: 'Prawdopodobieństwo warunkowe i niezależność zdarzeń: jak nowa wiedza zmienia szanse?'
requirements: ["XII.1"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz intuicję prawdopodobieństwa warunkowego $P(A \mid B)$ jako zawężenia przestrzeni zdarzeń elementarnych do zbioru $B$ i zastosujesz wzór $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$,
  - odróżnisz prawdopodobieństwo $P(A \mid B)$ od prawdopodobieństwa $P(B \mid A)$ oraz wykorzystasz wzór na iloczyn zdarzeń $P(A \cap B) = P(A \mid B) \cdot P(B)$,
  - zbadasz na podstawie danych (w tym tabeli kontyngencji), czy dwa zdarzenia są niezależne, dodatnio zależne czy ujemnie zależne, i zinterpretujesz otrzymany wynik,
  - wyjaśnisz fundamentalną różnicę między zdarzeniami niezależnymi a zdarzeniami rozłącznymi.
keywords: [prawdopodobieństwo warunkowe, przestrzeń zredukowana, iloczyn zdarzeń, niezależność zdarzeń, zależność dodatnia i ujemna, zdarzenia rozłączne, tabela kontyngencji]
---

## Jak jedna wskazówka zawęża świat możliwości?

W medycynie, prognozowaniu pogody, sporcie czy kontroli jakości rzadko oceniamy szanse zdarzeń w próżni. Niemal zawsze dysponujemy dodatkową informacją: wynikiem badania laboratoryjnego, mapą zachmurzenia albo raportem z poprzednich testów. Klasyczny wzór $P(A) = \frac{\lvert A \rvert}{\lvert \Omega \rvert}$ zakłada pełną niewiedzę, więc przestaje wystarczać, gdy pojawiają się nowe fakty.

**Prawdopodobieństwo warunkowe** daje prosty, precyzyjny sposób aktualizowania szans w świetle nowej wiedzy. Otwiera drogę do badania zależności między zjawiskami, analizy tabel wyników badań oraz rozwiązywania zadań maturalnych z rachunku prawdopodobieństwa.

Wyobraź sobie rzut uczciwą sześcienną kostką pod zakrytym kubkiem. Zbiór wszystkich możliwych wyników (przestrzeń zdarzeń elementarnych) to $\Omega = \{1, 2, 3, 4, 5, 6\}$, a zdarzenie $A = \{6\}$ oznacza „wypadła szóstka”. Dopóki kubek jest zakryty, wszystkie sześć ścianek ma równą szansę, więc $P(A) = \frac{1}{6}$.

Teraz znajoma osoba zagląda pod kubek i daje Ci jedną prawdziwą wskazówkę – zaszło zdarzenie $B = \{2, 4, 6\}$ („wypadła liczba parzysta”). Zobacz, co ta informacja robi ze światem możliwych wyników:

1. Wyniki nieparzyste $1, 3, 5$ przestały być możliwe – zostają **wykreślone** z rozważań.
2. Nowym, zawężonym światem możliwości staje się zbiór $B = \{2, 4, 6\}$, który liczy już tylko $3$ jednakowo prawdopodobne wyniki.
3. Wewnątrz świata $B$ zdarzeniu $A$ sprzyjają wyłącznie wyniki należące jednocześnie do $A$ **oraz** do $B$. Ten zbiór to **część wspólna** (iloczyn zdarzeń) $A \cap B = \{6\}$, licząca jeden wynik.

Po otrzymaniu wskazówki $B$ szansa na szóstkę rośnie więc dwukrotnie – z $\frac{1}{6}$ do $\frac{1}{3}$. Gdyby wskazówką było zdarzenie $C = \{1, 3, 5\}$ („wypadła liczba nieparzysta”), część wspólna $A \cap C$ byłaby pusta i szansa na szóstkę spadłaby do $0$. Sprawdź to zawężanie przestrzeni w poniższej scenie.

```scene
model: matematyka/bayes-siatka-1000-pacjentow
title: Wskazówka zawęża świat
caption: 'Sześć kratek to sześć wyników rzutu kostką. Kolor – zdarzenie $A$ (szóstka), pełna kratka – wynik zgodny ze wskazówką. Przycisk w scenie wykreśla wyniki, które wskazówka wyklucza.'
height: 400
markers: false
params: { tryb: kostki, zdarzenieA: szostka, zdarzenieB: parzysta }
controls:
  - id: warunek
    label: Co wiemy
    type: choice
    value: brak
    options:
      - { value: brak, label: nic – cała Ω }
      - { value: B, label: wskazówka zaszła }
steps:
  - title: Kubek zakryty
    text: 'Sześć równie prawdopodobnych wyników. Szóstka – zdarzenie $A$ – to jedna kratka z sześciu: $P(A) = \frac{1}{6}$.'
    state: { pokaz: A, warunek: brak, zdarzenieB: parzysta, nazwaB: B }
  - title: Wskazówka B
    text: '„Wypadła liczba parzysta” – pełne zostają tylko kratki $2$, $4$ i $6$. To zdarzenie $B$.'
    state: { pokaz: 'A,B', warunek: brak, zdarzenieB: parzysta, nazwaB: B }
  - title: Nowy, mniejszy świat
    text: 'Wiemy, że zaszło $B$, więc $1$, $3$ i $5$ są wykreślone. Szóstka to teraz jedna kratka z trzech: $P(A \mid B) = \frac{1}{3}$ – dwa razy więcej niż przed wskazówką.'
    state: { pokaz: 'A,B', warunek: B, zdarzenieB: parzysta, nazwaB: B }
  - title: Inna wskazówka
    text: '„Wypadła liczba nieparzysta” (zdarzenie $C$): w świecie $\{1, 3, 5\}$ nie ma szóstki, więc $P(A \mid C) = 0$.'
    state: { pokaz: 'A,B', warunek: B, zdarzenieB: nieparzysta, nazwaB: C }
parts:
  - id: a-i-b
    name: Szóstka
    text: 'Wynik sprzyjający zdarzeniu $A$.'
  - id: b-bez-a
    name: Wskazówka
    text: 'Wyniki zgodne ze wskazówką, ale bez szóstki.'
  - id: wynik
    name: Prawdopodobieństwo
    text: 'Liczba kolorowych kratek przez liczbę kratek w bieżącym świecie.'
  - id: przycisk
    name: Wskazówka zaszła
    text: 'Przełącza między całą przestrzenią $\Omega$ a światem zawężonym do wskazówki.'
```

```recap
title: Zanim zaczniesz – przypomnij sobie prawdopodobieństwo klasyczne i działania na zbiorach
prompt: Wybierz kartę, aby odświeżyć pojęcia, z których bezpośrednio wyrasta wzór na prawdopodobieństwo warunkowe.
tabs:
  - label: Prawdopodobieństwo klasyczne i drzewka
    text: 'Dla równoprawnych zdarzeń elementarnych zachodzi $P(A) = \frac{\lvert A \rvert}{\lvert \Omega \rvert}$, a prawdopodobieństwo zdarzenia przeciwnego wynosi $P(A'') = 1 - P(A)$. Na drzewku prawdopodobieństwa wzdłuż jednej gałęzi mnożymy, a między gałęziami dodajemy.'
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/prawdopodobienstwo-klasyczne
    linkLabel: Wróć do prawdopodobieństwa klasycznego
  - label: Część wspólna i suma zbiorów
    text: 'Iloczyn zbiorów $A \cap B$ (część wspólna) to zbiór wyników, które spełniają jednocześnie warunek $A$ **i** warunek $B$. Suma zbiorów $A \cup B$ to zbiór wyników spełniających warunek $A$ **lub** warunek $B$ (co najmniej jeden z nich).'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/dzialania-na-przedzialach
    linkLabel: Wróć do działań na zbiorach i przedziałach
  - label: Jak pisać uzasadnienia matematyczne
    text: 'Aby wykazać, że zdarzenia są zależne albo niezależne, nie wystarczy intuicja – należy obliczyć obie strony warunku $P(A \cap B) = P(A) \cdot P(B)$ (lub porównać $P(A \mid B)$ z $P(A)$) i zestawić dokładne wartości.'
    link: /lekcja/pp2026-lo-4-matematyka-podstawowy/jak-pisac-uzasadnienia-i-dowody
    linkLabel: Wróć do zasad uzasadnień i dowodów
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Prawdopodobieństwo warunkowe $P(A \mid B)$ zamienia dawną przestrzeń $\Omega$ w mniejszy zbiór $B$, a na drzewku probabilistycznym prawdopodobieństwa wypisywane na drugim piętrze gałęzi są dokładnie prawdopodobieństwami warunkowymi!'
```

## Definicja prawdopodobieństwa warunkowego i wzór na iloczyn zdarzeń

W przykładzie z kostką ułamek dla zawężonego świata wynosił $\frac{\lvert A \cap B \rvert}{\lvert B \rvert}$. Podzielmy licznik i mianownik tego ułamka przez dodatnią liczbę wszystkich wyników $\lvert \Omega \rvert$:

$$
\frac{\lvert A \cap B \rvert}{\lvert B \rvert} = \frac{\frac{\lvert A \cap B \rvert}{\lvert \Omega \rvert}}{\frac{\lvert B \rvert}{\lvert \Omega \rvert}} = \frac{P(A \cap B)}{P(B)}
$$

Taka postać jest znacznie ogólniejsza niż zliczanie kulek czy ścianek kostki: działa nawet wtedy, gdy wyniki w $\Omega$ **nie są** jednakowo prawdopodobne! Jedyny konieczny warunek brzmi **$P(B) > 0$**, ponieważ nie można dzielić przez zero (ani zakładać, że zaszło zdarzenie o zerowym prawdopodobieństwie).

```callout
kind: definicja
title: Prawdopodobieństwo warunkowe i wzór na iloczyn zdarzeń
text: |
  Niech $A$ i $B$ będą zdarzeniami w tej samej przestrzeni probabilistycznej (czyli w zbiorze wszystkich wyników doświadczenia wraz z ich szansami), przy czym **$P(B) > 0$**. **Prawdopodobieństwem warunkowym zdarzenia $A$ pod warunkiem zajścia zdarzenia $B$** nazywamy liczbę:

  $$
  P(A \mid B) = \frac{P(A \cap B)}{P(B)}
  $$

  Po pomnożeniu obu stron tej równości przez $P(B)$ otrzymujemy **wzór na prawdopodobieństwo iloczynu zdarzeń** (prawdziwy dla dowolnych zdarzeń z $P(B) > 0$, a symetrycznie dla $P(A) > 0$):

  $$
  P(A \cap B) = P(A \mid B) \cdot P(B) = P(B \mid A) \cdot P(A)
  $$

  Przypomnij też **wzór na prawdopodobieństwo sumy zdarzeń**, który często łączy się z iloczynem $P(A \cap B)$:

  $$
  P(A \cup B) = P(A) + P(B) - P(A \cap B)
  $$
```

```callout
kind: uwaga
title: Kolejność ma kolosalne znaczenie – nie myl P(A | B) z P(B | A)!
text: |
  Znak kreski pionowej `|` czytamy jako „**pod warunkiem, że zaszło…**” – warunek stoi ZAWSZE po prawej stronie kreski (i trafia do **mianownika** wzoru!).

  Porównaj dwa zdarzenia dla losowo wybranej osoby w Polsce:
  - $A$: „osoba ma ważne prawo jazdy”,
  - $B$: „osoba jest zawodowym kierowcą autobusu miejskiego”.

  Prawdopodobieństwo $P(A \mid B)$ (że kierowca autobusu ma prawo jazdy) wynosi niemal $100\%$, podczas gdy prawdopodobieństwo $P(B \mid A)$ (że posiadacz prawa jazdy jest kierowcą autobusu) stanowi zaledwie ułamek procenta! Te dwie liczby opisują zupełnie różne pytania.
```

Zobacz tę różnicę w doświadczeniu z rzutem dwiema kostkami, w którym porównasz $P(A \mid B)$ z $P(B \mid A)$ na siatce wszystkich $36$ par wyników.

```scene
model: matematyka/bayes-siatka-1000-pacjentow
title: Dwie kostki – warunek w mianowniku
caption: 'Tabelka $36$ par: wiersz – biała kostka, kolumna – czarna. Kolor – $A$ (suma oczek $8$), pełna kratka – $B$ (co najmniej jedna szóstka). Wybierz, które zdarzenie jest warunkiem.'
height: 430
markers: false
params: { tryb: kostki, zdarzenieA: suma-8, zdarzenieB: szostka-min-1 }
controls:
  - id: warunek
    label: Warunek
    type: choice
    value: brak
    options:
      - { value: brak, label: brak – cała Ω }
      - { value: B, label: "wiemy, że zaszło B" }
      - { value: A, label: "wiemy, że zaszło A" }
steps:
  - title: Pięć par o sumie 8
    text: 'Kolorowe kratki leżą na jednej ukośnej: $(2, 6), (3, 5), (4, 4), (5, 3), (6, 2)$. Stąd $P(A) = \frac{5}{36}$.'
    state: { pokaz: A, warunek: brak }
  - title: Jedenaście par z szóstką
    text: 'Pełne kratki to ostatni wiersz i ostatnia kolumna – razem $6 + 6 - 1 = 11$, bo para $(6, 6)$ leży w obu. Część wspólna $A \cap B$ to tylko $(2, 6)$ i $(6, 2)$.'
    state: { pokaz: 'A,B', warunek: brak }
  - title: Warunek B
    text: 'Zostaje świat $11$ pełnych kratek. Kolorowe są w nim dwie: $P(A \mid B) = \frac{2}{11}$.'
    state: { pokaz: 'A,B', warunek: B }
  - title: Zamiana ról
    text: 'Teraz warunkiem jest $A$: zostaje świat $5$ kratek na ukośnej, a pełne są w nim dwie. $P(B \mid A) = \frac{2}{5}$ – zupełnie inna liczba niż $\frac{2}{11}$, bo zmienił się mianownik.'
    state: { pokaz: 'A,B', warunek: A }
parts:
  - id: a-i-b
    name: Część wspólna A ∩ B
    text: 'Pary o sumie $8$ z co najmniej jedną szóstką: $(2, 6)$ i $(6, 2)$.'
  - id: a-bez-b
    name: A bez B
    text: 'Suma $8$ bez szóstki: $(3, 5), (4, 4), (5, 3)$.'
  - id: b-bez-a
    name: B bez A
    text: 'Pary z szóstką, których suma nie wynosi $8$.'
  - id: wynik
    name: Prawdopodobieństwo warunkowe
    text: 'Licznik – część wspólna, mianownik – liczba kratek zdarzenia, które jest warunkiem.'
```

Sprawdźmy tę asymetrię oraz obliczanie prawdopodobieństwa warunkowego w konkretnym doświadczeniu z dwiema kostkami.

```derivation
title: 'Przykład 1: Dwie kostki – P(A | B) a P(B | A)'
intro: 'Rzucamy dwiema symetrycznymi sześciennymi kostkami (białą i czarną). Niech $A$ oznacza zdarzenie „suma wyrzuconych oczek wynosi $8$”, a $B$ oznacza zdarzenie „na co najmniej jednej kostce wypadła szóstka”.'
idea: 'Prawdopodobieństwo warunkowe to **zawężenie świata**: $P(A \mid B)$ – zostajemy tylko w parach z $B$ i pytamy, jaką ich część zajmuje $A$; $P(B \mid A)$ – odwrotnie. Licznik w obu wzorach jest ten sam ($A \cap B$), ale mianowniki są różne – dlatego wyniki też będą różne.'
parts:
  - label: 'a) Wiemy, że wypadła szóstka'
    task: 'P(A \mid B)'
    steps:
      - text: 'Wszystkie uporządkowane pary wyników $(x, y)$ są jednakowo prawdopodobne:'
        eq: '\lvert \Omega \rvert = 6 \cdot 6 = 36'
        op: 'Liczymy pary z szóstką przez zdarzenie przeciwne $B''$'
        why: 'Pary bez żadnej szóstki to $5 \cdot 5 = 25$ (na każdej kostce jedna z pięciu ścianek $1$–$5$). Wypisując ręcznie pary z szóstką, łatwo policzyć $(6, 6)$ dwa razy – odejmowanie od całości tego ryzyka nie ma.'
      - eq: '\lvert B \rvert = 36 - 25 = 11'
        op: 'Wybieramy z $B$ pary o sumie $8$'
        why: 'Sumę $8$ dają pary $(2, 6), (3, 5), (4, 4), (5, 3), (6, 2)$. Szóstkę mają tylko $(2, 6)$ i $(6, 2)$ – to cała część wspólna $A \cap B$.'
      - eq: '\lvert A \cap B \rvert = 2'
        op: 'Dzielimy przez $\lvert \Omega \rvert = 36$'
        why: 'Prawdopodobieństwo klasyczne: liczba par sprzyjających przez liczbę wszystkich par.'
      - eq: 'P(B) = \frac{11}{36}, \qquad P(A \cap B) = \frac{2}{36}'
        op: 'Stosujemy definicję $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$'
        why: 'Warunek $B$ stoi za kreską, więc to on jest nowym, zawężonym światem – dzielimy przez $P(B) = \frac{11}{36}$ (wolno, bo jest dodatnie).'
      - eq: 'P(A \mid B) = \frac{\frac{2}{36}}{\frac{11}{36}}'
        op: 'Skracamy $36$'
        why: 'Ułamki o wspólnym mianowniku dzielimy, dzieląc liczniki. To to samo co liczenie kratek: $2$ pary sprzyjające wśród $11$ par świata $B$.'
    final: 'P(A \mid B) = \frac{2}{11} \approx 0{,}182'
  - label: 'b) Wiemy, że suma wynosi $8$'
    task: 'P(B \mid A)'
    steps:
      - eq: 'A = \{(2, 6), (3, 5), (4, 4), (5, 3), (6, 2)\}'
        op: 'Dzielimy przez $\lvert \Omega \rvert = 36$'
      - eq: 'P(A) = \frac{5}{36}'
        op: 'Teraz warunkiem jest $A$'
        why: 'Zamieniamy role: za kreską stoi $A$, więc tę samą część wspólną $P(A \cap B) = \frac{2}{36}$ dzielimy przez $P(A) = \frac{5}{36} > 0$.'
      - eq: 'P(B \mid A) = \frac{\frac{2}{36}}{\frac{5}{36}}'
        op: 'Skracamy $36$'
        why: 'Wśród $5$ par o sumie $8$ szóstkę mają $2$ pary.'
    final: 'P(B \mid A) = \frac{2}{5} = 0{,}4'
result: 'Szukane prawdopodobieństwa wynoszą $P(A \mid B) = \frac{2}{11}$ oraz $P(B \mid A) = \frac{2}{5}$ – są to dwie wyraźnie różne liczby. Informacja o szóstce podnosi szansę na sumę $8$ z $\frac{5}{36} \approx 13{,}9\%$ do $\frac{2}{11} \approx 18{,}2\%$, natomiast informacja o sumie $8$ podnosi szansę na szóstkę z $\frac{11}{36} \approx 30{,}6\%$ aż do $\frac{2}{5} = 40\%$.'
```

Zobacz teraz, jak wzór na iloczyn zdarzeń $P(A \cap B) = P(A \mid B) \cdot P(B)$ tłumaczy losowanie **bez zwracania**, które wcześniej zapisywaliśmy wyłącznie na gałęziach drzewka.

```derivation
title: 'Przykład 2: Losowanie bez zwracania a wzór na iloczyn zdarzeń'
intro: 'W urnie znajduje się $5$ kul białych i $3$ kule czarne (razem $8$ kul). Losujemy kolejno bez zwracania dwie kule. Niech $A_1$ oznacza zdarzenie „pierwsza wylosowana kula jest biała”, a $A_2$ – „druga wylosowana kula jest biała”. Szukamy prawdopodobieństwa zdarzenia $C = A_1 \cap A_2$ – obie kule są białe.'
task: 'P(C) = P(A_1 \cap A_2)'
idea: 'Wzór na iloczyn zdarzeń $P(A_1 \cap A_2) = P(A_1) \cdot P(A_2 \mid A_1)$ to mnożenie wzdłuż gałęzi drzewka: szansa pierwszego etapu razy szansa drugiego etapu **w świecie, który zostawił pierwszy**. Losujemy bez zwracania, więc drugi etap liczymy w urnie bez jednej białej kuli.'
steps:
  - eq: 'P(A_1) = \frac{5}{8}'
    op: 'Liczymy szansę białej w drugim losowaniu, gdy pierwsza była biała'
    why: 'Po wyjęciu białej kuli w urnie zostaje $7$ kul, w tym $4$ białe i $3$ czarne. Warunek $A_1$ zmienia skład urny – na tym polega zawężenie świata.'
  - eq: 'P(A_2 \mid A_1) = \frac{4}{7}'
    op: 'Mnożymy wzdłuż gałęzi'
    why: 'Wśród $\frac{5}{8}$ wszystkich losowań (biała na początku) bierzemy jeszcze $\frac{4}{7}$ (biała potem). Część z części to iloczyn – stąd wzór $P(A_1 \cap A_2) = P(A_1) \cdot P(A_2 \mid A_1)$.'
  - eq: 'P(C) = \frac{5}{8} \cdot \frac{4}{7} = \frac{20}{56}'
    op: 'Skracamy przez $4$'
final: 'P(C) = \frac{5}{14}'
result: 'Prawdopodobieństwo wylosowania dwóch kul białych wynosi $\frac{5}{14}$. Weryfikacja kombinatoryczna (jednorazowe wyciągnięcie pary kul): $\lvert \Omega \rvert = \binom{8}{2} = 28$ oraz $\lvert C \rvert = \binom{5}{2} = 10$, skąd $P(C) = \frac{10}{28} = \frac{5}{14}$. Wyniki są identyczne!'
```

## Kiedy nowa wiedza niczego nie zmienia? Niezależność zdarzeń

Wróćmy jeszcze raz do rzutu jedną uczciwą sześcienną kostką, ale zmieńmy badane zdarzenie:
- Niech $A = \{5, 6\}$ oznacza zdarzenie „wypadła liczba oczek większa od $4$”. Wówczas $P(A) = \frac{2}{6} = \frac{1}{3}$.
- Niech $B = \{2, 4, 6\}$ oznacza zdarzenie „wypadła liczba parzysta”. Wówczas $P(B) = \frac{3}{6} = \frac{1}{2}$.
- Część wspólna tych zdarzeń to $A \cap B = \{6\}$, więc $P(A \cap B) = \frac{1}{6}$.

Sprawdź teraz, co dzieje się z szansą na zdarzenie $A$, gdy otrzymasz wskazówkę, że zaszło zdarzenie $B$:

$$
P(A \mid B) = \frac{P(A \cap B)}{P(B)} = \frac{\frac{1}{6}}{\frac{1}{2}} = \frac{1}{3} = P(A)
$$

Informacja, że wynik jest parzysty, **w ogóle nie zmieniła** prawdopodobieństwa zdarzenia $A$. Wśród wszystkich sześciu liczb dokładnie jedna trzecia ($2$ z $6$) jest większa od $4$. Wśród trzech liczb parzystych $\{2, 4, 6\}$ również dokładnie jedna trzecia ($1$ z $3$, czyli $6$) jest większa od $4$. Proporcja pozostała taka sama!

Właśnie na tym polega **niezależność zdarzeń**: wiedza o zajściu zdarzenia $B$ nie zwiększa ani nie zmniejsza szans zajścia zdarzenia $A$. Nie myl tego ze **zdarzeniami rozłącznymi**, czyli takimi, które nie mogą zajść jednocześnie ($A \cap B = \emptyset$). Sprawdź oba przypadki w poniższej scenie.

```scene
model: matematyka/bayes-siatka-1000-pacjentow
title: Kiedy wskazówka niczego nie zmienia
caption: 'Jedna kostka. Kolor – zdarzenie $A$, pełna kratka – $B$ (liczba parzysta). Porównaj udział kolorowych kratek w całej $\Omega$ i w świecie $B$.'
height: 400
markers: false
params: { tryb: kostki, zdarzenieA: wieksza-4, zdarzenieB: parzysta, niezaleznosc: true }
controls:
  - id: warunek
    label: Co wiemy
    type: choice
    value: brak
    options:
      - { value: brak, label: nic – cała Ω }
      - { value: B, label: zaszło B }
steps:
  - title: Więcej niż 4 oczka
    text: '$A = \{5, 6\}$ to dwie kratki z sześciu: $P(A) = \frac{1}{3}$.'
    state: { pokaz: A, warunek: brak, zdarzenieA: wieksza-4, zdarzenieB: parzysta }
  - title: Świat liczb parzystych
    text: 'Po wskazówce „parzysta” zostają $2$, $4$, $6$, a kolorowa jest jedna z nich: $P(A \mid B) = \frac{1}{3}$. Proporcja się nie zmieniła – zdarzenia są niezależne.'
    state: { pokaz: 'A,B', warunek: B, zdarzenieA: wieksza-4, zdarzenieB: parzysta }
  - title: Rozłączne to nie niezależne
    text: '$A$ – „jedynka”, $B$ – „szóstka”. Zdarzenia nie mają wspólnych wyników, a po wskazówce $B$ jedynka znika całkiem: $P(A \mid B) = 0 < \frac{1}{6} = P(A)$. Wykluczanie się to skrajna zależność.'
    state: { pokaz: 'A,B', warunek: B, zdarzenieA: jedynka, zdarzenieB: szostka }
  - title: Twoja kolej
    text: '$A$ – „szóstka”, $B$ – „liczba parzysta”. Czy te zdarzenia są niezależne? Przewiduj, a potem włącz warunek przyciskiem w scenie i porównaj $P(A \mid B)$ z $P(A)$.'
    state: { pokaz: 'A,B', warunek: brak, zdarzenieA: szostka, zdarzenieB: parzysta }
parts:
  - id: a-i-b
    name: A i B
    text: 'Wyniki sprzyjające obu zdarzeniom naraz.'
  - id: b-bez-a
    name: B bez A
    text: 'Wyniki ze świata $B$, które nie sprzyjają $A$.'
  - id: wynik
    name: Prawdopodobieństwo
    text: 'Udział kolorowych kratek w bieżącym świecie.'
  - id: niezaleznosc
    name: Porównanie z P(A)
    text: 'Czy wskazówka zmieniła szansę: równość oznacza niezależność, nierówność – zależność dodatnią albo ujemną.'
```

Jeżeli równość $P(A \mid B) = P(A)$ pomnożymy obustronnie przez $P(B)$, otrzymamy elegancką, symetryczną równość. Nie wymaga ona dzielenia przez $P(B)$ i stanowi oficjalną definicję niezależności zdarzeń.

```callout
kind: definicja
title: Niezależność zdarzeń i rodzaje zależności
text: |
  Zdarzenia $A$ i $B$ nazywamy **zdarzeniami niezależnymi**, jeżeli prawdopodobieństwo ich iloczynu jest równe iloczynowi ich prawdopodobieństw:

  $$
  P(A \cap B) = P(A) \cdot P(B)
  $$

  Dla zdarzeń o dodatnich prawdopodobieństwach ($P(A) > 0,\; P(B) > 0$) możemy precyzyjnie rozpoznać i zinterpretować kierunek zależności:
  - **Niezależność:** $P(A \mid B) = P(A)$ (równoważnie $P(A \cap B) = P(A) \cdot P(B)$) – wiedza o zajściu $B$ nie zmienia szans zajścia $A$.
  - **Zależność dodatnia (sprzyjanie):** $P(A \mid B) > P(A)$ (równoważnie $P(A \cap B) > P(A) \cdot P(B)$) – zajście $B$ **zwiększa** szanse zajścia $A$.
  - **Zależność ujemna (utrudnianie):** $P(A \mid B) < P(A)$ (równoważnie $P(A \cap B) < P(A) \cdot P(B)$) – zajście $B$ **zmniejsza** szanse zajścia $A$.
```

## Największa pułapka: zdarzenia niezależne a zdarzenia rozłączne

Wiele osób utożsamia w języku potocznym słowa „niezależne” i „rozłączne”. Można pomyśleć: *„skoro dwa zbiory na diagramie Venna (schematycznym rysunku zbiorów jako kół) w ogóle się nie stykają, to pewnie są niezależne”*. To **jeden z najpoważniejszych błędów pojęciowych** w całym rachunku prawdopodobieństwa!

Sprawdźmy to natychmiast za pomocą definicji. Niech $A$ i $B$ będą zdarzeniami o **dodatnich** prawdopodobieństwach ($P(A) > 0$ oraz $P(B) > 0$), które są **rozłączne** ($A \cap B = \emptyset$, na przykład „wypadła jedynka” i „wypadła szóstka” w jednym rzucie kostką):
- Ponieważ zdarzenia $A$ i $B$ nie mogą zajść jednocześnie, zachodzi $P(A \cap B) = P(\emptyset) = 0$.
- Tymczasem iloczyn dwóch liczb dodatnich jest ściśle dodatni: $P(A) \cdot P(B) > 0$.
- Zatem $P(A \cap B) = 0 \neq P(A) \cdot P(B)$ – zdarzenia te **nie mogą być niezależne**!

Co więcej, pomyśl o intuicji informacyjnej: jeśli wiesz, że zaszło zdarzenie $B$ („wypadła szóstka”), to natychmiast wiesz ze stuprocentową pewnością, że zdarzenie $A$ („wypadła jedynka”) **nie zaszło** ($P(A \mid B) = 0$). Zdarzenia rozłączne o dodatnich prawdopodobieństwach nie tylko nie są niezależne – one są ze sobą **skrajnie ujemnie zależne** (wzajemnie się wykluczają)!

```callout
kind: zapamietaj
title: Złota reguła – rozłączność to NIE niezależność!
text: 'Dwa zdarzenia o dodatnich prawdopodobieństwach ($P(A) > 0$ i $P(B) > 0$) **nigdy nie mogą być jednocześnie rozłączne i niezależne**. Aby zdarzenia o dodatnich szansach były niezależne, ich część wspólna $A \cap B$ musi być niepusta i mieć dokładnie taką miarę, jak iloczyn $P(A) \cdot P(B)$.'
```

Zobacz teraz, jak test niezależności działa w analizie prawdziwych danych statystycznych. Zestawienie liczebności wyników według dwóch cech jednocześnie nazywamy **tabelą kontyngencji** (tabelą krzyżową). Poniższa tabela podsumowuje ankietę wśród $200$ licealistów ($S$ – uczeń regularnie uprawia sport, $W$ – uczeń śpi co najmniej $7$ godzin na dobę):

| Cecha | Śpi $\ge 7\text{ h}$ ($W$) | Śpi $< 7\text{ h}$ ($W'$) | Razem |
|---|---|---|---|
| **Uprawia sport ($S$)** | $72$ | $48$ | $120$ |
| **Nie uprawia sportu ($S'$)** | $38$ | $42$ | $80$ |
| **Razem** | $110$ | $90$ | $200$ |

```scene
model: matematyka/bayes-siatka-1000-pacjentow
title: 200 uczniów w kratkach
caption: 'Każda kratka to jeden uczeń z ankiety. Kolor – uprawia sport ($S$), pełna kratka – śpi co najmniej $7$ godzin ($W$). Suwak zmienia liczbę osób w $S \cap W$ przy tych samych sumach w wierszach i kolumnach tabeli.'
height: 440
markers: false
params: { tryb: tabela, n: 200, na: 120, nb: 110 }
controls:
  - { id: ab, label: Uczniowie w S i W, type: slider, min: 30, max: 110, step: 1, value: 72 }
  - id: warunek
    label: Kogo liczymy
    type: choice
    value: brak
    options:
      - { value: brak, label: wszystkich }
      - { value: A, label: tylko S }
      - { value: nieA, label: tylko S′ }
steps:
  - title: Cała ankieta
    text: 'Pełnych kratek jest $110$ z $200$, więc $P(W) = 55\%$. Kolorowych (sport) – $120$.'
    state: { ab: 72, warunek: brak, niezaleznosc: false }
  - title: Tylko sportowcy
    text: 'Zawężamy świat do $S$: wśród $120$ kolorowych kratek pełnych jest $72$. $P(W \mid S) = 60\% > 55\%$.'
    state: { ab: 72, warunek: A, niezaleznosc: true }
  - title: Bez sportu
    text: 'W świecie $S''$ pełnych kratek jest $38$ z $80$: $P(W \mid S'') = 47{,}5\%$. Wśród niesportowców wysypia się mniejsza część.'
    state: { ab: 72, warunek: nieA, niezaleznosc: true }
  - title: Test iloczynu
    text: 'Bez warunku: $P(S \cap W) = 0{,}36$, a $P(S) \cdot P(W) = 0{,}33$. Część wspólna jest większa, niż dawałby przypadek – zależność dodatnia.'
    state: { ab: 72, warunek: brak, niezaleznosc: true }
  - title: Gdyby sport nie miał związku
    text: 'Przy $66$ osobach w $S \cap W$ mamy $\frac{66}{120} = 55\% = P(W)$ – sportowcy wysypialiby się tak samo jak wszyscy. To niezależność: $0{,}33 = 0{,}6 \cdot 0{,}55$.'
    state: { ab: 66, warunek: A, niezaleznosc: true }
  - title: Twoja kolej
    text: 'Przesuń suwak tak, żeby sport „utrudniał” sen. Od jakiej liczby osób w $S \cap W$ zaczyna się zależność ujemna?'
    state: { ab: 72, warunek: A, niezaleznosc: true }
parts:
  - id: a-i-b
    name: S i W
    text: 'Uprawiają sport i śpią co najmniej $7$ godzin.'
  - id: a-bez-b
    name: S bez W
    text: 'Uprawiają sport, ale śpią krócej.'
  - id: b-bez-a
    name: W bez S
    text: 'Nie uprawiają sportu, ale się wysypiają.'
  - id: reszta
    name: Ani S, ani W
    text: 'Bez sportu i z krótkim snem.'
  - id: wynik
    name: Prawdopodobieństwo w bieżącym świecie
    text: 'Udział pełnych kratek w świecie, do którego zawęża warunek.'
  - id: niezaleznosc
    name: Porównanie
    text: 'Z warunkiem – porównanie z $P(W)$; bez warunku – $P(S \cap W)$ wobec $P(S) \cdot P(W)$.'
```

```derivation
title: 'Przykład 3: Czy sport i sen są niezależne?'
intro: 'Na podstawie powyższej tabeli z wynikami ankiety wśród $200$ licealistów ustalimy dla losowo wybranej osoby, czy zdarzenia $S$ i $W$ są niezależne, a następnie zinterpretujemy kierunek zależności.'
idea: 'Niezależność znaczy: informacja o $S$ nie zmienia szans $W$. Sprawdzamy to wzorem $P(S \cap W) = P(S) \cdot P(W)$ – albo, równoważnie, porównując $P(W \mid S)$ (świat zawężony do sportowców) z $P(W)$ (cała grupa).'
parts:
  - label: 'a) Czy $S$ i $W$ są niezależne?'
    task: 'P(S \cap W) \overset{?}{=} P(S) \cdot P(W)'
    steps:
      - text: 'Sport uprawia $\lvert S \rvert = 72 + 48 = 120$ osób, a co najmniej $7$ godzin śpi $\lvert W \rvert = 72 + 38 = 110$ osób (z łącznej liczby $200$ badanych):'
        eq: 'P(S) = \frac{120}{200} = 0{,}6 \qquad \text{oraz} \qquad P(W) = \frac{110}{200} = 0{,}55'
        op: 'Odczytujemy część wspólną z komórki tabeli'
        why: 'Dokładnie $72$ osoby spośród $200$ jednocześnie uprawiają sport i śpią co najmniej $7$ godzin.'
      - eq: 'P(S \cap W) = \frac{72}{200} = 0{,}36'
        op: 'Liczymy, ile wynosiłaby część wspólna przy niezależności'
        why: 'Gdyby sport nie miał związku ze snem, wśród $60\%$ sportowców wysypiałoby się tyle samo, co w całej grupie, czyli $55\%$. A $55\%$ z $60\%$ to iloczyn $0{,}6 \cdot 0{,}55$ – stąd warunek niezależności $P(S \cap W) = P(S) \cdot P(W)$.'
      - eq: 'P(S) \cdot P(W) = 0{,}6 \cdot 0{,}55 = 0{,}33'
        op: 'Porównujemy z $P(S \cap W)$'
        why: 'Zdarzenia są niezależne wtedy i tylko wtedy, gdy obie liczby są równe. Tu się różnią, więc $S$ i $W$ są **zależne**.'
    final: 'P(S \cap W) = 0{,}36 \neq 0{,}33 = P(S) \cdot P(W)'
  - label: 'b) W którą stronę idzie zależność?'
    task: 'P(W \mid S) \quad \text{oraz} \quad P(W \mid S'')'
    idea: 'Warunek zawęża świat: $P(W \mid S)$ liczymy tylko wśród $120$ sportowców, $P(W \mid S'')$ – tylko wśród $200 - 120 = 80$ osób bez sportu. Oba wyniki porównujemy z odsetkiem w całej grupie, $P(W) = 0{,}55$.'
    steps:
      - eq: 'P(W \mid S) = \frac{72}{120} = 0{,}60'
        op: 'Teraz świat osób bez sportu'
        why: 'Wysypia się z nich $110 - 72 = 38$ osób: wszyscy wysypiający się minus wysypiający się sportowcy.'
      - eq: 'P(W \mid S'') = \frac{38}{80} = 0{,}475'
        op: 'Porównujemy z $P(W) = 0{,}55$'
    final: 'P(W \mid S) = 0{,}60 > P(W) = 0{,}55 > P(W \mid S'') = 0{,}475'
result: 'Zdarzenia $S$ i $W$ są **dodatnio zależne** ($0{,}36 > 0{,}33$ oraz $P(W \mid S) = 60\% > 55\% = P(W)$): w badanej grupie uprawianie sportu współwystępuje z większą szansą na odpowiednią długość snu – wysypia się $60\%$ sportowców, a tylko $47{,}5\%$ osób bez sportu. Uwaga: sama zależność statystyczna w tabeli nie przesądza jeszcze o kierunku przyczyny i skutku – na oba nawyki może wpływać np. dobra organizacja czasu.'
```

## Zadania do samodzielnego rozwiązania

```reveal
title: 'Zadanie 1: Badanie niezależności z prawdopodobieństwa sumy zdarzeń'
prompt: 'Dla zdarzeń $A$ i $B$ z jednej przestrzeni probabilistycznej wiadomo, że $P(A) = 0{,}5$, $P(B) = 0{,}4$ oraz $P(A \cup B) = 0{,}7$. Oblicz $P(A \cap B)$ i $P(A \mid B)$, a następnie rozstrzygnij, czy zdarzenia $A$ i $B$ są niezależne.'
hint: 'Wykorzystaj wzór $P(A \cup B) = P(A) + P(B) - P(A \cap B)$, aby najpierw wyznaczyć $P(A \cap B)$. Następnie oblicz $P(A \mid B)$ i sprawdź warunek $P(A \cap B) = P(A) \cdot P(B)$.'
parts:
  - label: 'a) Część wspólna'
    task: 'P(A \cap B)'
    idea: 'Wzór na sumę zdarzeń $P(A \cup B) = P(A) + P(B) - P(A \cap B)$: dodając $P(A)$ i $P(B)$, część wspólną liczymy dwa razy, więc raz ją odejmujemy. Znamy wszystko poza $P(A \cap B)$ – to równanie z jedną niewiadomą.'
    steps:
      - eq: '0{,}7 = 0{,}5 + 0{,}4 - P(A \cap B)'
        op: 'Dodajemy $P(A \cap B)$ do obu stron'
        why: 'Jak na wadze: ta sama operacja po obu stronach zachowuje równość. Niewiadoma przestaje być odejmowana i staje się zwykłym składnikiem.'
      - eq: '0{,}7 + P(A \cap B) = 0{,}5 + 0{,}4 = 0{,}9'
        op: 'Odejmujemy $0{,}7$ od obu stron'
    final: 'P(A \cap B) = 0{,}9 - 0{,}7 = 0{,}2'
  - label: 'b) Prawdopodobieństwo warunkowe'
    task: 'P(A \mid B)'
    idea: 'Warunek $B$ zawęża świat do $B$; pytamy, jaką część tego świata zajmuje $A$ – czyli dzielimy część wspólną przez $P(B)$.'
    steps:
      - eq: 'P(A \mid B) = \frac{P(A \cap B)}{P(B)}'
        op: 'Podstawiamy $P(A \cap B) = 0{,}2$ z a) i $P(B) = 0{,}4$'
        why: 'Dzielenie jest dozwolone, bo $P(B) = 0{,}4 > 0$ – zawężony świat nie jest pusty.'
    final: 'P(A \mid B) = \frac{0{,}2}{0{,}4} = 0{,}5'
  - label: 'c) Czy $A$ i $B$ są niezależne?'
    task: 'P(A \cap B) \overset{?}{=} P(A) \cdot P(B)'
    idea: 'Z definicji: zdarzenia są niezależne, gdy część wspólna jest równa iloczynowi prawdopodobieństw. Liczymy iloczyn i porównujemy go z $P(A \cap B) = 0{,}2$ z a).'
    steps:
      - eq: 'P(A) \cdot P(B) = 0{,}5 \cdot 0{,}4'
        op: 'Mnożymy i porównujemy'
        why: 'Równość iloczynu i części wspólnej oznacza, że $A$ zajmuje w świecie $B$ tę samą część, co w całym $\Omega$ – i rzeczywiście $P(A \mid B) = 0{,}5 = P(A)$.'
    final: 'P(A) \cdot P(B) = 0{,}2 = P(A \cap B)'
result: 'Mamy $P(A \cap B) = 0{,}2$ oraz $P(A \mid B) = 0{,}5$. Ponieważ $P(A \cap B) = P(A) \cdot P(B)$, zdarzenia $A$ i $B$ są **niezależne**: informacja o zajściu zdarzenia $B$ nie zmieniła szans zdarzenia $A$.'
```

```reveal
title: 'Zadanie 2: Suma 7 kontra suma 8 – dlaczego jedna jest niezależna od pierwszego rzutu, a druga nie?'
prompt: 'Rzucamy dwukrotnie symetryczną sześcienną kostką do gry. Rozważmy trzy zdarzenia: $A$ – w pierwszym rzucie wypadła liczba oczek mniejsza od $4$, $B$ – suma oczek w obu rzutach wynosi $7$, $C$ – suma oczek w obu rzutach wynosi $8$. Ustal, czy niezależne są zdarzenia $A$ i $B$, a następnie ustal, czy niezależne są zdarzenia $A$ i $C$. Zinterpretuj otrzymaną różnicę.'
hint: 'W przestrzeni $\Omega$ mamy $36$ jednakowo prawdopodobnych par $(x, y)$. Dla każdej pary zdarzeń wypisz zbiór $A \cap B$ oraz $A \cap C$ i porównaj $P(A \cap B)$ z $P(A) \cdot P(B)$ oraz $P(A \cap C)$ z $P(A) \cdot P(C)$.'
idea: 'Niezależność sprawdzamy z definicji – część wspólna ma być równa iloczynowi prawdopodobieństw. Wszystko liczymy klasycznie: liczba par sprzyjających przez $36$. Wspólne dla obu podpunktów: $A$ to $3$ wyniki pierwszego rzutu ($1, 2, 3$) i dowolny z $6$ wyników drugiego, więc $\lvert A \rvert = 3 \cdot 6 = 18$ i $P(A) = \frac{18}{36} = \frac{1}{2}$.'
parts:
  - label: 'a) $A$ i $B$ (suma $7$)'
    task: 'P(A \cap B) \overset{?}{=} P(A) \cdot P(B)'
    steps:
      - text: 'Sumę $7$ daje $6$ par: $(1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1)$.'
        eq: 'P(B) = \frac{6}{36} = \frac{1}{6}'
        op: 'Wybieramy pary, które zaczynają się od liczby mniejszej od $4$'
        why: 'Część wspólna $A \cap B$ to pary spełniające oba warunki naraz: suma $7$ **i** pierwszy rzut $1$, $2$ lub $3$. Są dokładnie trzy: $(1, 6), (2, 5), (3, 4)$.'
      - eq: 'P(A \cap B) = \frac{3}{36} = \frac{1}{12}'
        op: 'Porównujemy z iloczynem $P(A) \cdot P(B)$'
        why: 'Przy niezależności $B$ zajmowałoby wśród par z $A$ tę samą część co w całym $\Omega$, czyli część wspólna byłaby „$\frac{1}{6}$ z $\frac{1}{2}$” – iloczynem.'
    final: 'P(A) \cdot P(B) = \frac{1}{2} \cdot \frac{1}{6} = \frac{1}{12} = P(A \cap B)'
  - label: 'b) $A$ i $C$ (suma $8$)'
    task: 'P(A \cap C) \overset{?}{=} P(A) \cdot P(C)'
    steps:
      - text: 'Sumę $8$ daje dokładnie $5$ par: $(2, 6), (3, 5), (4, 4), (5, 3), (6, 2)$.'
        eq: 'P(C) = \frac{5}{36}'
        op: 'Wybieramy pary, które zaczynają się od liczby mniejszej od $4$'
        why: 'Tylko $(2, 6)$ i $(3, 5)$. Dla jedynki na pierwszej kostce suma $8$ jest nieosiągalna – druga kostka dałaby najwyżej $1 + 6 = 7$.'
      - eq: 'P(A \cap C) = \frac{2}{36} = \frac{1}{18} = \frac{4}{72}'
        op: 'Liczymy iloczyn $P(A) \cdot P(C)$ i porównujemy'
        why: 'Iloczyn wyjdzie z mianownikiem $2 \cdot 36 = 72$, dlatego $P(A \cap C)$ też zapisujemy w siedemdziesiątych drugich: przy wspólnym mianowniku od razu widać, czy liczniki są równe.'
    final: 'P(A) \cdot P(C) = \frac{1}{2} \cdot \frac{5}{36} = \frac{5}{72} \neq \frac{4}{72} = P(A \cap C)'
result: 'Zdarzenia $A$ i $B$ są **niezależne**, natomiast zdarzenia $A$ i $C$ są **ujemnie zależne**. Interpretacja: dla sumy $7$ każda ścianka pierwszej kostki ($1$–$6$) ma dokładnie jedną parę na drugiej kostce, więc informacja o niskim pierwszym rzucie nic nie zmienia. Dla sumy $8$ niski pierwszy rzut może być jedynką, która całkowicie uniemożliwia uzyskanie sumy $8$ – dlatego prawdopodobieństwo warunkowe wynosi $P(C \mid A) = \frac{2}{18} = \frac{1}{9}$, czyli $\frac{4}{36}$, co jest mniejsze niż $P(C) = \frac{5}{36}$ (zależność ujemna).'
```

```reveal
title: 'Zadanie 3: Prawdopodobieństwo warunkowe przy warunku na sumę zdarzeń niezależnych'
prompt: 'Zdarzenia $A$ i $B$ są niezależne, przy czym $P(A) = 0{,}6$ oraz $P(B) = 0{,}25$. Oblicz: a) prawdopodobieństwo $P(A \cup B)$, że zajdzie co najmniej jedno z tych zdarzeń, b) prawdopodobieństwo warunkowe $P(A \mid A \cup B)$.'
hint: 'W punkcie a) najpierw oblicz $P(A \cap B)$ z warunku niezależności, a potem użyj wzoru na sumę zdarzeń. W punkcie b) zastanów się, jakim zbiorem jest część wspólna $A \cap (A \cup B)$.'
parts:
  - label: 'a)'
    task: 'P(A \cup B)'
    idea: 'Dla zdarzeń niezależnych część wspólna to iloczyn prawdopodobieństw. Potem wzór na sumę: dodając $P(A)$ i $P(B)$, część wspólną liczymy dwa razy, więc raz ją odejmujemy.'
    steps:
      - eq: 'P(A \cap B) = P(A) \cdot P(B) = 0{,}6 \cdot 0{,}25 = 0{,}15'
        op: 'Stosujemy wzór na sumę zdarzeń'
        why: 'Zdarzenia $A$ i $B$ nie są rozłączne ($P(A \cap B) = 0{,}15 > 0$), więc w sumie $P(A) + P(B)$ część wspólna siedzi dwa razy – raz ją odejmujemy.'
      - eq: 'P(A \cup B) = P(A) + P(B) - P(A \cap B)'
        op: 'Podstawiamy'
    final: 'P(A \cup B) = 0{,}6 + 0{,}25 - 0{,}15 = 0{,}7'
  - label: 'b)'
    task: 'P(A \mid A \cup B)'
    idea: 'Warunek zawęża świat do $A \cup B$ („zaszło co najmniej jedno ze zdarzeń”). Pytamy, jaką część tego świata zajmuje $A$ – a $A$ leży w nim w całości.'
    steps:
      - eq: 'P(A \mid A \cup B) = \frac{P(A \cap (A \cup B))}{P(A \cup B)}'
        op: 'Upraszczamy licznik'
        why: 'Każdy element zbioru $A$ należy do większego zbioru $A \cup B$ ($A \subseteq A \cup B$), więc ich część wspólna to po prostu $A$: $A \cap (A \cup B) = A$. Mianownik $0{,}7$ z a) jest dodatni, więc definicja ma sens.'
      - eq: 'P(A \mid A \cup B) = \frac{P(A)}{P(A \cup B)}'
        op: 'Podstawiamy $P(A) = 0{,}6$ i $P(A \cup B) = 0{,}7$ z a)'
      - eq: 'P(A \mid A \cup B) = \frac{0{,}6}{0{,}7}'
        op: 'Mnożymy licznik i mianownik przez $10$'
    final: 'P(A \mid A \cup B) = \frac{6}{7}'
result: 'Szukane prawdopodobieństwa wynoszą $P(A \cup B) = 0{,}7$ oraz $P(A \mid A \cup B) = \frac{6}{7}$. Sens wyniku: wiedza, że zaszło co najmniej jedno ze zdarzeń $A$ lub $B$, podniosła szanse zajścia zdarzenia $A$ z $0{,}6$ (czyli $60\%$) aż do $\frac{6}{7} \approx 85{,}7\%$.'
```

## Sprawdź się

```quiz
title: Sprawdź, czy pewnie stosujesz prawdopodobieństwo warunkowe i niezależność
questions:
  - question: 'Dla dwóch zdarzeń $A$ i $B$ wiadomo, że $P(A) = 0{,}6$, $P(B) = 0{,}5$ oraz $P(A \cap B) = 0{,}2$. Ile wynosi prawdopodobieństwo warunkowe $P(A \mid B)$?'
    options:
      - text: '$\frac{1}{3}$'
        feedback: 'Ułamek $\frac{0{,}2}{0{,}6} = \frac{1}{3}$ to wartość $P(B \mid A)$, a nie $P(A \mid B)$! Pamiętaj, że do mianownika zawsze trafia zdarzenie stojące po prawej stronie kreski (tu $B$).'
      - text: '$0{,}3$'
        feedback: 'Liczba $0{,}3 = 0{,}6 \cdot 0{,}5$ to iloczyn $P(A) \cdot P(B)$. Tutaj $P(A \cap B) = 0{,}2 \neq 0{,}3$, więc zdarzenia są zależne.'
      - text: '$0{,}1$'
        feedback: 'Prawdopodobieństwo warunkowe jest ilorazem $P(A \cap B)$ przez $P(B)$, a nie ich iloczynem.'
      - text: '$0{,}4$'
        correct: true
    explanation: |
      Stosujemy wprost definicję prawdopodobieństwa warunkowego $P(A \mid B)$ (ponieważ $P(B) = 0{,}5 > 0$):

      $$
      P(A \mid B) = \frac{P(A \cap B)}{P(B)} = \frac{0{,}2}{0{,}5} = \frac{2}{5} = 0{,}4
      $$
  - question: 'Zdarzenia $A$ i $B$ są **rozłączne** ($A \cap B = \emptyset$), przy czym $P(A) = 0{,}3$ oraz $P(B) = 0{,}4$. Które stwierdzenie jest prawdziwe?'
    options:
      - text: 'Zdarzenia $A$ i $B$ są niezależne, ponieważ nie mają żadnych wspólnych wyników.'
        feedback: 'To klasyczna pułapka! Brak wspólnych wyników oznacza, że zajście jednego zdarzenia całkowicie wyklucza drugie – są one silnie zależne.'
      - text: 'Zdarzenia $A$ i $B$ są zależne, ponieważ $P(A \cap B) = 0$, podczas gdy $P(A) \cdot P(B) = 0{,}12$.'
        correct: true
      - text: 'Nie można tego rozstrzygnąć bez znajomości liczby elementów przestrzeni $\Omega$.'
        feedback: 'Do sprawdzenia warunku $P(A \cap B) = P(A) \cdot P(B)$ wystarczą same prawdopodobieństwa – liczność $\Omega$ nie jest potrzebna.'
      - text: 'Prawdopodobieństwo warunkowe $P(A \mid B)$ wynosi $0{,}3$.'
        feedback: 'Skoro $A \cap B = \emptyset$, mamy $P(A \mid B) = \frac{0}{0{,}4} = 0$, a nie $0{,}3$.'
    explanation: |
      Dla zdarzeń rozłącznych zachodzi $P(A \cap B) = 0$. Natomiast iloczyn ich prawdopodobieństw wynosi:

      $$
      P(A) \cdot P(B) = 0{,}3 \cdot 0{,}4 = 0{,}12
      $$

      Ponieważ $0 \neq 0{,}12$, zdarzenia $A$ i $B$ są zależne (wzajemnie się wykluczają).
  - question: 'Zdarzenia $A$ i $B$ są **niezależne**, przy czym $P(A) = 0{,}4$ oraz $P(B) = 0{,}5$. Ile wynosi prawdopodobieństwo sumy tych zdarzeń $P(A \cup B)$?'
    options:
      - text: '$0{,}9$'
        feedback: 'Dodanie $0{,}4 + 0{,}5 = 0{,}9$ byłoby poprawne tylko dla zdarzeń rozłącznych. Dla zdarzeń niezależnych część wspólna ma prawdopodobieństwo $0{,}2$ i została policzona dwukrotnie.'
      - text: '$0{,}2$'
        feedback: 'Liczba $0{,}2 = 0{,}4 \cdot 0{,}5$ to prawdopodobieństwo **iloczynu** $P(A \cap B)$, a pytanie dotyczy sumy $P(A \cup B)$.'
      - text: '$0{,}7$'
        correct: true
      - text: '$0{,}8$'
        feedback: 'Sprawdź odejmowanie: $0{,}4 + 0{,}5 - 0{,}2 = 0{,}7$.'
    explanation: |
      Z niezależności zdarzeń $A$ i $B$ obliczamy najpierw prawdopodobieństwo ich części wspólnej:

      $$
      P(A \cap B) = 0{,}4 \cdot 0{,}5 = 0{,}2
      $$

      Następnie korzystamy ze wzoru na prawdopodobieństwo sumy zdarzeń:

      $$
      P(A \cup B) = 0{,}4 + 0{,}5 - 0{,}2 = 0{,}7
      $$
  - question: 'W badaniu pewnych dwóch zdarzeń $A$ i $B$ (o dodatnich prawdopodobieństwach) otrzymano $P(A) = 0{,}3$ oraz $P(A \mid B) = 0{,}45$. Jak należy zinterpretować związek między tymi zdarzeniami?'
    options:
      - text: 'Zdarzenia $A$ i $B$ są dodatnio zależne: wiedza o zajściu zdarzenia $B$ zwiększa prawdopodobieństwo zajścia zdarzenia $A$ z $30\%$ do $45\%$.'
        correct: true
      - text: 'Zdarzenia $A$ i $B$ są niezależne, bo oba prawdopodobieństwa są mniejsze od $0{,}5$.'
        feedback: 'O niezależności decyduje równość $P(A \mid B) = P(A)$, a tutaj $0{,}45 \neq 0{,}3$.'
      - text: 'Zdarzenia $A$ i $B$ są ujemnie zależne, bo $P(A) < P(A \mid B)$.'
        feedback: 'Skoro pod warunkiem $B$ szansa na $A$ wzrosła ($0{,}45 > 0{,}3$), to zdarzenie $B$ sprzyja zdarzeniu $A$ – jest to zależność dodatnia, nie ujemna.'
      - text: 'Zdarzenie $B$ musi mieć prawdopodobieństwo równe $0{,}15$.'
        feedback: 'Z danych $P(A) = 0{,}3$ oraz $P(A \mid B) = 0{,}45$ nie wynika jedna konkretna wartość $P(B)$ – wiele różnych wartości $P(B)$ spełnia te warunki przy odpowiednio dobranym $P(A \cap B) = 0{,}45 \cdot P(B)$.'
    explanation: 'Ponieważ $P(A \mid B) = 0{,}45 > 0{,}3 = P(A)$, informacja o zajściu zdarzenia $B$ podnosi szansę zajścia zdarzenia $A$. Taka relacja oznacza zależność dodatnią między zdarzeniami $A$ i $B$.'
```

## Podsumowanie

- **Sens prawdopodobieństwa warunkowego:** zapis $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$ (dla $P(B) > 0$) mierzy szansę zajścia zdarzenia $A$ w świecie zawężonym wyłącznie do wyników należących do zdarzenia $B$.
- **Asymetria warunku:** zawsze odróżniaj $P(A \mid B)$ od $P(B \mid A)$ – warunek stoi po prawej stronie kreski pionowej i trafia do mianownika wzoru.
- **Wzór na iloczyn zdarzeń:** równość $P(A \cap B) = P(A \mid B) \cdot P(B)$ pozwala obliczać prawdopodobieństwo kolejnych etapów doświadczenia nawet wtedy, gdy wyniki zmieniają szanse następnych kroków (np. w losowaniu bez zwracania).
- **Test niezależności i kierunek zależności:** zdarzenia $A$ i $B$ są niezależne, gdy $P(A \cap B) = P(A) \cdot P(B)$ (dla $P(B) > 0$ równoważnie $P(A \mid B) = P(A)$). Gdy $P(A \mid B) > P(A)$, zależność jest dodatnia; gdy $P(A \mid B) < P(A)$, zależność jest ujemna.
- **Rozłączność kontra niezależność:** dwa zdarzenia o dodatnich prawdopodobieństwach nigdy nie mogą być jednocześnie rozłączne ($A \cap B = \emptyset$) i niezależne – zdarzenia rozłączne wzajemnie się wykluczają, a więc są silnie zależne.
