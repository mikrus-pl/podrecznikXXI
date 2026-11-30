---
title: 'Prawdopodobieństwo warunkowe i niezależność zdarzeń: jak nowa wiedza zmienia szanse?'
requirements: ["V.1"]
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

Wyobraź sobie, że ktoś rzuca uczciwą sześcienną kostką do gry pod nieprzezroczystym kubkiem. Interesuje nas zdarzenie $A$: „wypadła szóstka”, czyli $A = \{6\}$. Dopóki kubek jest zakryty, każda z sześciu ścianek w przestrzeni $\Omega = \{1, 2, 3, 4, 5, 6\}$ ma taką samą szansę, więc prawdopodobieństwo zdarzenia $A$ wynosi $P(A) = \frac{1}{6}$.

Teraz znajoma osoba zagląda pod kubek i podaje Ci jedną prawdziwą informację – zaszło zdarzenie $B$: „wypadła liczba parzysta”, czyli $B = \{2, 4, 6\}$. Jak ta nowa wiedza zmienia szanse na to, że pod kubkiem leży szóstka?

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

1. Wyniki nieparzyste $1, 3, 5$ przestały być możliwe – zostały całkowicie **wykreślone** z gry.
2. Naszym nowym, zawężonym światem możliwości stał się zbiór $B = \{2, 4, 6\}$, liczący już tylko $3$ jednakowo prawdopodobne wyniki.
3. Wewnątrz tego nowego świata $B$ zdarzeniu $A$ sprzyjają wyłącznie te wyniki, które należą jednocześnie do $A$ **oraz** do $B$, czyli część wspólna $A \cap B = \{6\}$ (jeden wynik).

Zatem przy założeniu, że zaszło zdarzenie $B$, prawdopodobieństwo zdarzenia $A$ wzrosło dwukrotnie – z $\frac{1}{6}$ do $\frac{1}{3}$! Gdyby natomiast podana wskazówka brzmiała $C = \{1, 3, 5\}$ („wypadła liczba nieparzysta”), to część wspólna $A \cap C$ byłaby zbiorem pustym i prawdopodobieństwo szóstki spadłoby natychmiast do $0$.

Dlaczego klasyczne prawdopodobieństwo $P(A) = \frac{\lvert A \rvert}{\lvert \Omega \rvert}$ nie wystarcza w prawdziwym życiu? Bo w medycynie, pogodzie, sporcie czy kryminalistyce niemal nigdy nie oceniamy szans w próżni – zawsze dysponujemy dodatkową informacją (wynikiem badania, zachmurzeniem, składem drużyny). **Prawdopodobieństwo warunkowe** daje precyzyjny sposób aktualizowania szans w świetle nowych faktów.

```recap
title: Zanim zaczniesz – przypomnij sobie prawdopodobieństwo klasyczne i działania na zbiorach
prompt: Wybierz kartę, aby odświeżyć pojęcia, z których bezpośrednio wyrasta wzór na prawdopodobieństwo warunkowe.
tabs:
  - label: Prawdopodobieństwo klasyczne i drzewka
    text: 'Dla równoprawnych zdarzeń elementarnych zachodzi $P(A) = \frac{\lvert A \rvert}{\lvert \Omega \rvert}$, a prawdopodobieństwo zdarzenia przeciwnego wynosi $P(A'') = 1 - P(A)$. Na drzewku prawdopodobieństwa wzdłuż jednej gałęzi mnożymy, a między gałęziami dodajemy.'
    link: /lekcja/pp2027-lo-4-matematyka-podstawowy/prawdopodobienstwo-klasyczne
    linkLabel: Wróć do prawdopodobieństwa klasycznego
  - label: Część wspólna i suma zbiorów
    text: 'Iloczyn zbiorów $A \cap B$ (część wspólna) to zbiór wyników, które spełniają jednocześnie warunek $A$ **i** warunek $B$. Suma zbiorów $A \cup B$ to zbiór wyników spełniających warunek $A$ **lub** warunek $B$ (co najmniej jeden z nich).'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/dzialania-na-przedzialach
    linkLabel: Wróć do działań na zbiorach i przedziałach
  - label: Jak pisać uzasadnienia matematyczne
    text: 'Aby wykazać, że zdarzenia są zależne albo niezależne, nie wystarczy intuicja – należy obliczyć obie strony warunku $P(A \cap B) = P(A) \cdot P(B)$ (lub porównać $P(A \mid B)$ z $P(A)$) i zestawić dokładne wartości.'
    link: /lekcja/pp2027-lo-4-matematyka-podstawowy/jak-pisac-uzasadnienia-i-dowody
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
  Niech $A$ i $B$ będą zdarzeniami w przestrzeni probabilistycznej, przy czym **$P(B) > 0$**. **Prawdopodobieństwem warunkowym zdarzenia $A$ pod warunkiem zajścia zdarzenia $B$** nazywamy liczbę:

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
title: 'Przykład 1: Dwie kostki – porównanie P(A | B) oraz P(B | A)'
intro: 'Rzucamy dwiema symetrycznymi sześciennymi kostkami (białą i czarną). Niech $A$ oznacza zdarzenie „suma wyrzuconych oczek wynosi $8$”, a $B$ oznacza zdarzenie „na co najmniej jednej kostce wypadła szóstka”. Obliczymy $P(A \mid B)$ oraz $P(B \mid A)$.'
steps:
  - label: Krok 1 – Wyznaczenie przestrzeni zdarzeń i liczności zdarzenia A
    text: 'Przestrzeń $\Omega$ składa się ze wszystkich uporządkowanych par wyników $(x, y)$, z których każda jest jednakowo prawdopodobna. Wypisujemy wszystkie pary o sumie równej $8$.'
    eq: '\lvert \Omega \rvert = 6 \cdot 6 = 36, \qquad A = \{(2, 6), (3, 5), (4, 4), (5, 3), (6, 2)\}'
    op: 'Zapisujemy prawdopodobieństwo $P(A)$ oraz wyznaczamy liczność zdarzenia $B$ przez zdarzenie przeciwne $B''$'
    why: 'Zamiast ręcznie wypisywać pary z co najmniej jedną szóstką (i ryzykować podwójne policzenie pary $(6, 6)$), szybciej policzyć pary bez żadnej szóstki ($5 \cdot 5 = 25$) i odjąć je od $36$.'
  - label: Krok 2 – Prawdopodobieństwa P(A), P(B) oraz części wspólnej P(A ∩ B)
    eq: 'P(A) = \frac{5}{36}, \qquad \lvert B \rvert = 36 - 25 = 11'
    op: 'Dzielimy $\lvert B \rvert = 11$ przez $\lvert \Omega \rvert = 36$ i wskazujemy część wspólną $A \cap B$'
    why: 'Ze zbioru $A = \{(2, 6), (3, 5), (4, 4), (5, 3), (6, 2)\}$ warunek $B$ (co najmniej jedna szóstka) spełniają dokładnie dwie pary: $(2, 6)$ oraz $(6, 2)$.'
  - eq: 'P(B) = \frac{11}{36}, \qquad P(A \cap B) = \frac{2}{36}'
    op: 'Obliczamy prawdopodobieństwo warunkowe $P(A \mid B)$ z definicji $\frac{P(A \cap B)}{P(B)}$'
    why: 'Warunek $B$ stoi po prawej stronie kreski, więc w mianowniku dzielimy przez $P(B) = \frac{11}{36} > 0$.'
  - label: Krok 3 – Obliczenie P(A | B) oraz P(B | A)
    eq: 'P(A \mid B) = \frac{\frac{2}{36}}{\frac{11}{36}} = \frac{2}{11} \approx 0{,}182'
    op: 'Teraz zamieniamy role zdarzeń i obliczamy $P(B \mid A) = \frac{P(A \cap B)}{P(A)}$'
    why: 'Tym razem warunkiem jest zdarzenie $A$ („suma wynosi $8$”), więc dzielimy przez $P(A) = \frac{5}{36} > 0$.'
  - eq: 'P(B \mid A) = \frac{\frac{2}{36}}{\frac{5}{36}} = \frac{2}{5} = 0{,}4'
    note: 'Porównanie: informacja o szóstce podnosi szansę na sumę $8$ z $\frac{5}{36} \approx 13{,}9\%$ do $\frac{2}{11} \approx 18{,}2\%$, natomiast informacja o sumie $8$ podnosi szansę na szóstkę z $\frac{11}{36} \approx 30{,}6\%$ aż do $\frac{2}{5} = 40\%$.'
result: 'Szukane prawdopodobieństwa wynoszą $P(A \mid B) = \frac{2}{11}$ oraz $P(B \mid A) = \frac{2}{5}$ – są to dwie wyraźnie różne liczby.'
```

Zobacz teraz, jak wzór na iloczyn zdarzeń $P(A \cap B) = P(A \mid B) \cdot P(B)$ tłumaczy losowanie **bez zwracania**, które wcześniej zapisywaliśmy wyłącznie na gałęziach drzewka.

```derivation
title: 'Przykład 2: Losowanie bez zwracania a wzór na iloczyn zdarzeń'
intro: 'W urnie znajduje się $5$ kul białych i $3$ kule czarne (razem $8$ kul). Losujemy kolejno bez zwracania dwie kule. Obliczymy prawdopodobieństwo zdarzenia $C$, że obie wylosowane kule są białe.'
steps:
  - label: Krok 1 – Rozbicie zdarzenia C na iloczyn dwóch etapów
    text: 'Niech $A_1$ oznacza zdarzenie „pierwsza wylosowana kula jest biała”, a $A_2$ – „druga wylosowana kula jest biała”. Zdarzenie $C$ to ich iloczyn: $C = A_1 \cap A_2$.'
    eq: 'P(A_1) = \frac{5}{8}'
    op: 'Wyznaczamy prawdopodobieństwo warunkowe $P(A_2 \mid A_1)$ (szansa na białą w drugim losowaniu, gdy pierwsza była biała)'
    why: 'Ponieważ losujemy bez zwracania, po wyjęciu jednej kuli białej w urnie zostaje $7$ kul, w tym $4$ białe i $3$ czarne.'
  - label: Krok 2 – Zastosowanie wzoru na iloczyn zdarzeń
    eq: 'P(A_2 \mid A_1) = \frac{4}{7}'
    op: 'Mnożymy $P(A_1)$ przez $P(A_2 \mid A_1)$ zgodnie ze wzorem $P(A_1 \cap A_2) = P(A_1) \cdot P(A_2 \mid A_1)$'
    why: 'Wzdłuż gałęzi drzewka „biała w 1. losowaniu i biała w 2. losowaniu” mnożymy prawdopodobieństwo pierwszego etapu przez prawdopodobieństwo warunkowe drugiego etapu.'
  - eq: 'P(C) = \frac{5}{8} \cdot \frac{4}{7} = \frac{20}{56}'
    op: 'Skracamy ułamek przez największy wspólny dzielnik licznika i mianownika, czyli przez $4$'
    why: 'Zapisujemy wynik w postaci ułamka nieskracalnego.'
  - eq: 'P(C) = \frac{5}{14}'
    note: 'Weryfikacja kombinatoryczna (jednorazowe wyciągnięcie pary kul): $\lvert \Omega \rvert = \binom{8}{2} = 28$ oraz $\lvert C \rvert = \binom{5}{2} = 10$, skąd $P(C) = \frac{10}{28} = \frac{5}{14}$. Wyniki są identyczne!'
result: 'Prawdopodobieństwo wylosowania dwóch kul białych wynosi $\frac{5}{14}$.'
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

Zdarzyło się coś niezwykłego: informacja, że wynik jest parzysty, **w ogóle nie zmieniła** prawdopodobieństwa tego, że wynik jest większy od $4$! Dlaczego? Ponieważ wśród wszystkich sześciu liczb dokładnie jedna trzecia ($2$ z $6$) jest większa od $4$, i wśród trzech liczb parzystych $\{2, 4, 6\}$ **również** dokładnie jedna trzecia ($1$ z $3$, mianowicie $6$) jest większa od $4$. Proporcja pozostała nienaruszona!

Jeżeli równość $P(A \mid B) = P(A)$ pomnożymy obustronnie przez $P(B)$, otrzymamy elegancką, w pełni symetryczną równość, która nie wymaga nawet dzielenia przez $P(B)$ i dlatego stanowi oficjalną definicję niezależności zdarzeń:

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

Wiele osób utożsamia w języku potocznym słowa „niezależne” i „rozłączne”, myśląc: *„skoro dwa zbiory na diagramie Venna w ogóle się nie stykają, to pewnie nie mają ze sobą nic wspólnego, więc są niezależne”*. To **jeden z najpoważniejszych błędów pojęciowych** w całym rachunku prawdopodobieństwa!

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

Zobacz teraz, jak test niezależności i interpretacja zależności działają w analizie rzeczywistych danych statystycznych zapisanych w **tabeli kontyngencji** dla ankiety wśród $200$ licealistów ($S$ – uczeń regularnie uprawia sport, $W$ – uczeń śpi co najmniej $7$ godzin na dobę):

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
title: 'Przykład 3: Badanie i interpretacja zależności na podstawie tabeli danych'
intro: 'Na podstawie powyższej tabeli z wynikami ankiety wśród $200$ licealistów ustalimy dla losowo wybranej osoby, czy zdarzenia $S$ i $W$ są niezależne, a następnie zinterpretujemy kierunek zależności.'
steps:
  - label: Krok 1 – Zsumowanie wierszy i kolumn oraz obliczenie prawdopodobieństw brzegowych
    text: 'Liczba uczniów uprawiających sport wynosi $\lvert S \rvert = 72 + 48 = 120$, a liczba uczniów śpiących co najmniej $7$ godzin wynosi $\lvert W \rvert = 72 + 38 = 110$ (z łącznej liczby $200$ badanych).'
    eq: 'P(S) = \frac{120}{200} = 0{,}6 \qquad \text{oraz} \qquad P(W) = \frac{110}{200} = 0{,}55'
    op: 'Odczytujemy prawdopodobieństwo części wspólnej $P(S \cap W)$ z komórki tabeli'
    why: 'Dokładnie $72$ osoby spośród $200$ jednocześnie uprawiają sport i śpią co najmniej $7$ godzin.'
  - label: Krok 2 – Test niezależności P(S ∩ W) kontra P(S) · P(W)
    eq: 'P(S \cap W) = \frac{72}{200} = 0{,}36'
    op: 'Obliczamy iloczyn $P(S) \cdot P(W)$ i porównujemy go z $P(S \cap W)$'
    why: 'Zdarzenia $S$ i $W$ są niezależne wtedy i tylko wtedy, gdy obie te liczby są sobie dokładnie równe.'
  - eq: 'P(S) \cdot P(W) = 0{,}6 \cdot 0{,}55 = 0{,}33'
    op: 'Porównujemy $0{,}36$ z $0{,}33$ i obliczamy prawdopodobieństwa warunkowe $P(W \mid S)$ oraz $P(W \mid S'')$'
    why: 'Ponieważ $0{,}36 \neq 0{,}33$, zdarzenia $S$ i $W$ są **zależne**. Porównanie $P(W \mid S)$ z $P(W)$ pokaże nam kierunek i siłę tej zależności.'
  - label: Krok 3 – Interpretacja kierunku zależności przez prawdopodobieństwo warunkowe
    eq: 'P(W \mid S) = \frac{72}{120} = 0{,}60 \qquad \text{oraz} \qquad P(W \mid S'') = \frac{38}{80} = 0{,}475'
    note: 'Wśród uczniów uprawiających sport odsetek wysypiających się wynosi $60\%$, a wśród nieuprawiających sportu tylko $47{,}5\%$ (przy średniej ogólnej $55\%$). Uwaga: sama zależność statystyczna w tabeli nie przesądza jeszcze o kierunku przyczyny i skutku – na oba nawyki może wpływać np. dobra organizacja czasu.'
result: 'Zdarzenia $S$ i $W$ są **dodatnio zależne** ($0{,}36 > 0{,}33$ oraz $P(W \mid S) = 60\% > 55\% = P(W)$): w badanej grupie uprawianie sportu współwystępuje z większą szansą na odpowiednią długość snu.'
```

## Zadania do samodzielnego rozwiązania

```reveal
title: 'Zadanie 1: Badanie niezależności z prawdopodobieństwa sumy zdarzeń'
prompt: 'Dla zdarzeń $A$ i $B$ z jednej przestrzeni probabilistycznej wiadomo, że $P(A) = 0{,}5$, $P(B) = 0{,}4$ oraz $P(A \cup B) = 0{,}7$. Oblicz $P(A \cap B)$ i $P(A \mid B)$, a następnie rozstrzygnij, czy zdarzenia $A$ i $B$ są niezależne.'
hint: 'Wykorzystaj wzór $P(A \cup B) = P(A) + P(B) - P(A \cap B)$, aby najpierw wyznaczyć $P(A \cap B)$. Następnie oblicz $P(A \mid B)$ i sprawdź warunek $P(A \cap B) = P(A) \cdot P(B)$.'
steps:
  - label: Krok 1 – Wyznaczenie prawdopodobieństwa części wspólnej P(A ∩ B)
    text: 'Zapisujemy wzór na prawdopodobieństwo sumy dwóch zdarzeń i podstawiamy znane wartości $P(A) = 0{,}5$, $P(B) = 0{,}4$ oraz $P(A \cup B) = 0{,}7$.'
    eq: '0{,}7 = 0{,}5 + 0{,}4 - P(A \cap B)'
    op: 'Przenosimy $P(A \cap B)$ na lewą stronę, a liczbę $0{,}7$ na prawą stronę równania'
    why: 'Izolujemy szukaną wartość prawdopodobieństwa iloczynu zdarzeń.'
  - eq: 'P(A \cap B) = 0{,}9 - 0{,}7 = 0{,}2'
    op: 'Obliczamy prawdopodobieństwo warunkowe $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$'
    why: 'Ponieważ $P(B) = 0{,}4 > 0$, wzór na prawdopodobieństwo warunkowe jest dobrze określony.'
  - label: Krok 2 – Obliczenie P(A | B)
    eq: 'P(A \mid B) = \frac{0{,}2}{0{,}4} = 0{,}5'
    op: 'Sprawdzamy warunek niezależności $P(A \cap B) = P(A) \cdot P(B)$'
    why: 'Aby formalnie rozstrzygnąć niezależność, porównujemy wyznaczone $P(A \cap B) = 0{,}2$ z iloczynem $P(A) \cdot P(B)$.'
  - label: Krok 3 – Weryfikacja niezależności
    eq: 'P(A) \cdot P(B) = 0{,}5 \cdot 0{,}4 = 0{,}2 = P(A \cap B)'
    note: 'Zauważ, że potwierdza to także równość $P(A \mid B) = 0{,}5 = P(A)$: informacja o zajściu zdarzenia $B$ nie zmieniła szans zdarzenia $A$.'
result: 'Mamy $P(A \cap B) = 0{,}2$ oraz $P(A \mid B) = 0{,}5$. Ponieważ $P(A \cap B) = P(A) \cdot P(B)$, zdarzenia $A$ i $B$ są **niezależne**.'
```

```reveal
title: 'Zadanie 2: Suma 7 kontra suma 8 – dlaczego jedna jest niezależna od pierwszego rzutu, a druga nie?'
prompt: 'Rzucamy dwukrotnie symetryczną sześcienną kostką do gry. Rozważmy trzy zdarzenia: $A$ – w pierwszym rzucie wypadła liczba oczek mniejsza od $4$, $B$ – suma oczek w obu rzutach wynosi $7$, $C$ – suma oczek w obu rzutach wynosi $8$. Ustal, czy niezależne są zdarzenia $A$ i $B$, a następnie ustal, czy niezależne są zdarzenia $A$ i $C$. Zinterpretuj otrzymaną różnicę.'
hint: 'W przestrzeni $\Omega$ mamy $36$ jednakowo prawdopodobnych par $(x, y)$. Dla każdej pary zdarzeń wypisz zbiór $A \cap B$ oraz $A \cap C$ i porównaj $P(A \cap B)$ z $P(A) \cdot P(B)$ oraz $P(A \cap C)$ z $P(A) \cdot P(C)$.'
steps:
  - label: Krok 1 – Prawdopodobieństwa zdarzeń A, B oraz C
    text: 'Wszystkich par wyników jest $\lvert \Omega \rvert = 36$. Zdarzenie $A$ obejmuje $3$ możliwe wyniki w pierwszym rzucie ($1, 2$ lub $3$) i dowolny z $6$ wyników w drugim rzucie, czyli $\lvert A \rvert = 3 \cdot 6 = 18$.'
    eq: 'P(A) = \frac{18}{36} = \frac{1}{2}'
    op: 'Zliczamy pary dające sumę $7$ (zdarzenie $B$) oraz pary dające sumę $8$ (zdarzenie $C$)'
    why: 'Dla sumy $7$ mamy $6$ par: $(1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1)$, a dla sumy $8$ dokładnie $5$ par: $(2, 6), (3, 5), (4, 4), (5, 3), (6, 2)$.'
  - eq: 'P(B) = \frac{6}{36} = \frac{1}{6} \qquad \text{oraz} \qquad P(C) = \frac{5}{36}'
    op: 'Sprawdzamy niezależność zdarzeń $A$ i $B$, wyznaczając najpierw $A \cap B$'
    why: 'Z sześciu par dających sumę $7$ dokładnie trzy zaczynają się od liczby mniejszej od $4$: $(1, 6), (2, 5), (3, 4)$.'
  - label: Krok 2 – Test niezależności dla pary A i B
    eq: 'P(A \cap B) = \frac{3}{36} = \frac{1}{12}'
    op: 'Porównujemy $P(A \cap B)$ z iloczynem $P(A) \cdot P(B)$'
    why: 'Sprawdzamy warunek definicyjny niezależności.'
  - eq: 'P(A) \cdot P(B) = \frac{1}{2} \cdot \frac{1}{6} = \frac{1}{12} = P(A \cap B)'
    op: 'Sprawdzamy teraz niezależność zdarzeń $A$ i $C$, wyznaczając $A \cap C$'
    why: 'Spośród pięciu par o sumie $8$ tylko dwie zaczynają się od liczby mniejszej od $4$: $(2, 6)$ oraz $(3, 5)$ (dla jedynki na pierwszej kostce suma $8$ jest nieosiągalna!).'
  - label: Krok 3 – Test niezależności dla pary A i C
    eq: 'P(A \cap C) = \frac{2}{36} = \frac{1}{18} = \frac{4}{72}'
    op: 'Obliczamy iloczyn $P(A) \cdot P(C)$ i porównujemy go z $P(A \cap C)$'
    why: 'Sprowadzenie obu ułamków do wspólnego mianownika $72$ pozwala jednoznacznie rozstrzygnąć równość lub jej brak.'
  - eq: 'P(A) \cdot P(C) = \frac{1}{2} \cdot \frac{5}{36} = \frac{5}{72} \neq \frac{4}{72} = P(A \cap C)'
    note: 'Interpretacja: dla sumy $7$ każda ścianka pierwszej kostki ($1$–$6$) ma dokładnie jedną parę na drugiej kostce, więc informacja o niskim pierwszym rzucie nic nie zmienia. Dla sumy $8$ niski pierwszy rzut może być jedynką, która całkowicie uniemożliwia uzyskanie sumy $8$ – dlatego prawdopodobieństwo warunkowe wynosi $P(C \mid A) = \frac{2}{18} = \frac{1}{9}$, czyli $\frac{4}{36}$, co jest mniejsze niż $P(C) = \frac{5}{36}$ (zależność ujemna).'
result: 'Zdarzenia $A$ i $B$ są **niezależne**, natomiast zdarzenia $A$ i $C$ są **ujemnie zależne**.'
```

```reveal
title: 'Zadanie 3: Prawdopodobieństwo warunkowe przy warunku na sumę zdarzeń niezależnych'
prompt: 'Zdarzenia $A$ i $B$ są niezależne, przy czym $P(A) = 0{,}6$ oraz $P(B) = 0{,}25$. Oblicz: a) prawdopodobieństwo $P(A \cup B)$, że zajdzie co najmniej jedno z tych zdarzeń, b) prawdopodobieństwo warunkowe $P(A \mid A \cup B)$.'
hint: 'W punkcie a) najpierw oblicz $P(A \cap B)$ z warunku niezależności, a potem użyj wzoru na sumę zdarzeń. W punkcie b) zastanów się, jakim zbiorem jest część wspólna $A \cap (A \cup B)$.'
steps:
  - label: Krok 1 – Obliczenie P(A ∩ B) z niezależności zdarzeń
    text: 'Ponieważ zdarzenia $A$ i $B$ są niezależne, prawdopodobieństwo ich iloczynu jest równe iloczynowi ich prawdopodobieństw.'
    eq: 'P(A \cap B) = P(A) \cdot P(B) = 0{,}6 \cdot 0{,}25 = 0{,}15'
    op: 'Stosujemy wzór na prawdopodobieństwo sumy zdarzeń $P(A \cup B) = P(A) + P(B) - P(A \cap B)$'
    why: 'Zdarzenia $A$ i $B$ nie są rozłączne ($P(A \cap B) = 0{,}15 > 0$), więc od sumy $P(A) + P(B)$ musimy odjąć część wspólną.'
  - label: Krok 2 – Obliczenie P(A ∪ B)
    eq: 'P(A \cup B) = 0{,}6 + 0{,}25 - 0{,}15 = 0{,}7'
    op: 'Zapisujemy definicję prawdopodobieństwa warunkowego $P(A \mid A \cup B)$'
    why: 'Warunkiem jest zdarzenie $A \cup B$ o dodatnim prawdopodobieństwie $0{,}7 > 0$.'
  - label: Krok 3 – Uproszczenie licznika A ∩ (A ∪ B) i obliczenie P(A | A ∪ B)
    text: 'Każdy element zbioru $A$ należy automatycznie do większego zbioru $A \cup B$ (czyli $A \subseteq A \cup B$), więc częścią wspólną tych dwóch zbiorów jest po prostu zbiór $A$.'
    eq: 'A \cap (A \cup B) = A'
    op: 'Podstawiamy $P(A) = 0{,}6$ oraz $P(A \cup B) = 0{,}7$ do wzoru na prawdopodobieństwo warunkowe'
    why: 'Dzielimy prawdopodobieństwo zdarzenia $A$ przez prawdopodobieństwo zawężonej przestrzeni $A \cup B$.'
  - eq: 'P(A \mid A \cup B) = \frac{P(A)}{P(A \cup B)} = \frac{0{,}6}{0{,}7} = \frac{6}{7}'
    note: 'Sens wyniku: wiedza, że zaszło co najmniej jedno ze zdarzeń $A$ lub $B$, podniosła szanse zajścia zdarzenia $A$ z $0{,}6$ (czyli $60\%$) aż do $\frac{6}{7} \approx 85{,}7\%$.'
result: 'Szukane prawdopodobieństwa wynoszą $P(A \cup B) = 0{,}7$ oraz $P(A \mid A \cup B) = \frac{6}{7}$.'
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
- **Test niezależności i interpretacja zależności:** zdarzenia $A$ i $B$ są niezależne wtedy i tylko wtedy, gdy $P(A \cap B) = P(A) \cdot P(B)$ (dla $P(B) > 0$ równoważnie $P(A \mid B) = P(A)$). Gdy $P(A \mid B) > P(A)$, zależność jest dodatnia (sprzyjanie); gdy $P(A \mid B) < P(A)$, zależność jest ujemna (utrudnianie).
- **Rozłączność kontra niezależność:** dwa zdarzenia o dodatnich prawdopodobieństwach nigdy nie mogą być jednocześnie rozłączne ($A \cap B = \emptyset$) i niezależne – zdarzenia rozłączne wzajemnie się wykluczają, a więc są silnie zależne.
