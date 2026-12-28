---
title: "Równania wymierne: najpierw dziedzina, potem mnożenie na krzyż i sprawdzenie"
requirements: ["III.1"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, dlaczego dzielenie przez zero prowadzi do sprzeczności lub zburzenia praw arytmetyki,
  - wyznaczysz dziedzinę równania wymiernego, zanim wykonasz jakiekolwiek przekształcenia,
  - zrozumiesz, skąd bierze się metoda mnożenia na krzyż oraz kiedy ułamek jest równy zero,
  - zastosujesz czterokrokowy schemat rozwiązywania równań wymiernych (z równaniem liniowym lub kwadratowym po drodze),
  - rozpoznasz i odrzucisz pierwiastek obcy na etapie konfrontacji z dziedziną.
keywords: [równanie wymierne, dziedzina równania, dzielenie przez zero, mnożenie na krzyż, proporcja, pierwiastek obcy, równanie sprzeczne]
---

## Rowerzysta pod wiatr i pułapka ułamka z iksem

W fizyce, chemii, ekonomii i codziennym planowaniu często porównujemy ilorazy – na przykład czas podróży (droga podzielona przez prędkość), stężenie roztworu albo wydajność maszyn. Tak powstają **wyrażenia wymierne**, czyli ułamki, w których niewiadoma występuje w mianowniku (na dole ułamka).

Wyobraź sobie wycieczkę rowerową w wietrzny dzień. Wiatr wieje ze stałą prędkością $5\text{ km/h}$. Z tą samą siłą w nogach pokonujesz $20\text{ km}$ pod wiatr (z prędkością $v - 5$) w takim samym czasie, w jakim z wiatrem (z prędkością $v + 5$) przejeżdżasz $30\text{ km}$. Skoro czas to droga przez prędkość, otrzymujesz równanie:

$$
\frac{20}{v - 5} = \frac{30}{v + 5}
$$

To klasyczne **równanie wymierne** – równanie, w którym niewiadoma pojawia się w mianowniku ułamka. Umiejętność jego rozwiązywania pozwala pewnie obliczać prędkości, stężenia i proporcje bez ryzyka przyjęcia fałszywego wyniku. Zanim jednak policzymy prędkość rowerzysty, sprawdźmy, dlaczego zero w mianowniku to absolutny zakaz.

```recap
title: Zanim zaczniesz – trzy umiejętności, z których korzysta ta lekcja
tabs:
  - label: Wyrażenia wymierne i ich dziedzina
    text: |
      Wyrażenie wymierne to iloraz dwóch wielomianów, w którym mianownik może zależeć od zmiennej $x$. Zawsze wykluczamy wartości $x$, dla których mianownik jest równy zero.
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/mnozenie-i-dzielenie-wyrazen-wymiernych
  - label: Równania liniowe i kwadratowe
    text: |
      Po usunięciu ułamków równanie wymierne sprowadza się do równania liniowego lub kwadratowego ($ax^2 + bx + c = 0$), które rozwiązujemy za pomocą wyróżnika $\Delta = b^2 - 4ac$.
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
  - label: Równanie sprzeczne i zbiór pusty
    text: |
      Równanie, którego nie spełnia żadna liczba rzeczywista, nazywamy **równaniem sprzecznym**. Jego zbiór rozwiązań to **zbiór pusty**, oznaczany symbolem $\emptyset$.
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/rownania-sprzeczne-i-tozsamosciowe
```

## Głębokie „dlaczego?”: czemu NAPRAWDĘ nie wolno dzielić przez zero?

Większość osób słyszała tylko szkolny zakaz: „pamiętaj, nie dziel przez zero, bo nie wolno”. Ale matematyka nie składa się z kaprysów nauczycieli – za każdym zakazem stoi konkretna katastrofa logiczna. Zobacz, co się stanie, jeśli na chwilę spróbujemy złamać tę zasadę!

Czym w ogóle jest dzielenie? Zapis $\frac{a}{b} = k$ to po prostu skrót zdania: **„szukamy liczby $k$, która pomnożona przez $b$ daje $a$”**, czyli:

$$
\frac{a}{b} = k \iff b \cdot k = a
$$

Na przykład $\frac{6}{2} = 3$, ponieważ $2 \cdot 3 = 6$. Teraz wstaw w miejsce $b$ zero i sprawdź oba możliwe przypadki:

1. **Liczba niezerowa przez zero, np. $\frac{6}{0} = k$:**
   Z definicji dzielenia musiałoby zachodzić $0 \cdot k = 6$. Ale zero pomnożone przez **jakąkolwiek** liczbę daje zawsze $0$, nigdy $6$! Otrzymujemy sprzeczność $0 = 6$. Liczba $k$ po prostu **nie istnieje**.

2. **Zero przez zero, czyli $\frac{0}{0} = k$:**
   Tu definicja daje $0 \cdot k = 0$. Z pozoru świetnie, ale pomyśl chwilę: ta równość jest prawdziwa dla **każdej** liczby $k$! Zarówno $0 \cdot 2 = 0$, jak i $0 \cdot 5 = 0$. Gdyby uznać $\frac{0}{0}$ za zwykłą liczbę, trzeba by przyznać, że jednocześnie $\frac{0}{0} = 2$ oraz $\frac{0}{0} = 5$, co natychmiast pozwalałoby „udowodnić” sprzeczność $2 = 5$. Cała arytmetyka runęłaby jak domek z kart!

Właśnie dlatego zapis z zerem w mianowniku **nie ma żadnego sensu liczbowego**. Gdy rozwiązujesz równanie z niewiadomą w mianowniku, Twoim pierwszym ruchem jest zawsze wyznaczenie **dziedziny równania ($D$)**. To zbiór wszystkich liczb rzeczywistych, dla których żaden mianownik nie staje się zerem – czyli lista liczb dopuszczonych do podstawienia (jeszcze **nie** samo rozwiązanie równania).

```callout
kind: definicja
title: Dziedzina równania wymiernego
text: |
  **Dziedziną równania wymiernego** (oznaczaną $D$) nazywamy zbiór wszystkich liczb rzeczywistych, dla których **wszystkie mianowniki występujące w równaniu są różne od zera**.

  Każda liczba, która zeruje choć jeden mianownik, zostaje wykluczona z dziedziny – nawet jeśli w późniejszych rachunkach „wyskoczy” jako kandydat na rozwiązanie!
```

## Dwa główne oblicza równań wymiernych

Na tej lekcji pracujemy z równaniami wymiernymi postaci:

$$
\frac{W_1(x)}{V_1(x)} = \frac{W_2(x)}{V_2(x)}
$$

gdzie liczniki $W_1(x), W_2(x)$ oraz mianowniki $V_1(x), V_2(x)$ są wielomianami stopnia co najwyżej pierwszego (czyli wyrażeniami liniowymi typu $3x - 4$ albo zwykłymi liczbami).

### Przypadek 1: ułamek równy zeru

Kiedy ułamek $\frac{W(x)}{V(x)}$ ma wartość $0$? Wyobraź sobie dzielenie cukierków między znajomych: każdy dostanie $0$ cukierków dokładnie wtedy, gdy w pudełku jest **$0$ cukierków** ($W(x) = 0$), pod warunkiem że w ogóle istnieje grupa osób do podziału ($V(x) \neq 0$)!

$$
\frac{W(x)}{V(x)} = 0 \iff W(x) = 0 \quad \text{oraz} \quad V(x) \neq 0
$$

Sprawdź od razu dwa niemal identyczne przykłady, które pokazują potęgę dziedziny:

```derivation
title: 'Dwa prawie identyczne równania W(x)/V(x) = 0'
idea: 'Ułamek to dzielenie licznika przez mianownik. Iloraz jest zerem tylko wtedy, gdy dzielimy zero ($\frac{0}{4} = 0$, ale $\frac{3}{4} \neq 0$) – i tylko wtedy, gdy mianownik nie jest zerem, bo przez zero dzielić nie wolno. Dlatego najpierw dziedzina, potem licznik przyrównany do zera, na końcu sprawdzenie kandydata z dziedziną.'
parts:
  - label: 'A – licznik i mianownik zerują się w różnych miejscach'
    task: '\frac{2x - 6}{x + 1} = 0'
    steps:
      - eq: '\frac{2x - 6}{x + 1} = 0'
        note: 'Dziedzina: $x + 1 \neq 0$, czyli $x \neq -1$ i $D = \mathbb{R} \setminus \{-1\}$.'
        op: 'Przyrównujemy licznik do zera'
        why: 'W dziedzinie mianownik nie jest zerem, więc ułamek jest zerem dokładnie wtedy, gdy zerem jest licznik.'
      - eq: '2x - 6 = 0'
        op: 'Dodajemy $6$ do obu stron'
      - eq: '2x = 6'
        op: 'Dzielimy obie strony przez $2$'
        why: 'Dwa jednakowe $x$ dają razem $6$, więc jedno $x$ to połowa – $3$.'
      - eq: 'x = 3'
        op: 'Porównujemy z dziedziną'
        why: '$3 \neq -1$, więc mianownik dla $x = 3$ nie jest zerem: $\frac{2 \cdot 3 - 6}{3 + 1} = \frac{0}{4} = 0$.'
      - eq: '3 \in D'
    final: 'x = 3'
  - label: 'B – licznik i mianownik zerują się w tym samym punkcie'
    task: '\frac{x - 3}{2x - 6} = 0'
    steps:
      - eq: '\frac{x - 3}{2x - 6} = 0'
        note: 'Dziedzina: $2x - 6 \neq 0$, czyli $x \neq 3$ i $D = \mathbb{R} \setminus \{3\}$.'
        op: 'Przyrównujemy licznik do zera'
      - eq: 'x - 3 = 0'
        op: 'Dodajemy $3$ do obu stron'
      - eq: 'x = 3'
        op: 'Porównujemy z dziedziną'
        why: 'Dla $x = 3$ zeruje się też mianownik: $2 \cdot 3 - 6 = 0$. Podstawienie dałoby $\frac{0}{0}$, a dzielenia przez zero nie ma – ta liczba nie może być rozwiązaniem.'
      - eq: '3 \notin D'
    final: 'x \in \emptyset \quad (\text{brak rozwiązań})'
result: 'Ten sam sposób daje w A rozwiązanie $x = 3$, a w B równanie sprzeczne ($x \in \emptyset$). O wyniku decyduje dziedzina!'
```

### Przypadek 2: skąd się bierze „mnożenie na krzyż”?

Równość dwóch ułamków $\frac{A}{B} = \frac{C}{D}$ nazywamy **proporcją**. Często słyszy się wtedy hasło „pomnóż na krzyż: $A \cdot D = C \cdot B$”. To nie jest mechaniczna sztuczka bez uzasadnienia – zobacz, co robimy pod spodem, gdy z dziedziny wiemy już, że $B \neq 0$ oraz $D \neq 0$:

```derivation
title: 'Skąd się bierze mnożenie na krzyż'
task: '\frac{A}{B} = \frac{C}{D} \quad \Rightarrow \quad A \cdot D = C \cdot B'
idea: 'Ułamków pozbywamy się mnożeniem: obie strony mnożymy przez iloczyn mianowników $B \cdot D$. Wolno, bo w dziedzinie $B \neq 0$ i $D \neq 0$, więc także $B \cdot D \neq 0$ – a pomnożenie obu stron przez tę samą liczbę różną od zera nie zmienia rozwiązań równania.'
steps:
  - eq: '\frac{A}{B} = \frac{C}{D}'
    op: 'Mnożymy obie strony przez $B \cdot D$'
    why: 'To samo działanie po obu stronach zachowuje równość. Liczba musi być różna od zera: gdyby $B \cdot D = 0$, obie strony stałyby się zerami i nowe równanie spełniałaby każda liczba.'
  - eq: '\frac{A}{B} \cdot (B \cdot D) = \frac{C}{D} \cdot (B \cdot D)'
    op: 'Skracamy $B$ po lewej i $D$ po prawej stronie'
    why: 'Dzielenie przez $B$ i mnożenie przez $B$ znoszą się: $\frac{A}{B} \cdot B = A$. Tak samo $\frac{C}{D} \cdot D = C$. Każdy licznik zostaje pomnożony przez mianownik z drugiej strony – stąd „na krzyż”.'
final: 'A \cdot D = C \cdot B'
result: 'Pamiętaj o dwóch zasadach: **zawsze bierz wielowyrazowe liczniki i mianowniki w nawiasy** (np. $(3x - 4)(x + 1)$) i pamiętaj, że przejście jest równoważne wyłącznie w dziedzinie – na końcu zawsze konfrontuj wyniki z dziedziną!'
```

## Żelazny 4-krokowy rytuał

Po pomnożeniu równania na krzyż pozbywamy się ułamków, ale czasami pojawia się fałszywy kandydat na rozwiązanie. Liczbę, która wychodzi z poprawnych rachunków po usunięciu ułamków, ale nie należy do dziedziny równania wyjściowego (bo zeruje jego mianownik), nazywamy **pierwiastkiem obcym**. Taki wynik trzeba bezwzględnie odrzucić.

Aby nigdy nie stracić punktów na równaniu wymiernym, trzymaj się zawsze tej samej kolejności czterech kroków:

```text
  [1. DZIEDZINA]  -->  [2. NA KRZYZ]  -->  [3. ROZWIAZ]  -->  [4. KONFRONTACJA]
   mianowniki != 0     usun ulamki         liniowe lub         czy kandydat
   zapisz zbior D      (w nawiasach!)      kwadratowe          nalezy do D?
```

```steps
title: Cztery kroki bezbłędnego rozwiązywania równań wymiernych
steps:
  - icon: 1️⃣
    title: Wyznacz dziedzinę równania (D)
    text: 'Wypisz wszystkie mianowniki zawierające niewiadomą, przyrównaj je do zera (lub zapisz warunek $\neq 0$) i wyrzuć zakazane liczby ze zbioru $\mathbb{R}$. Zrób to **zanim** cokolwiek pomnożysz albo skrócisz!'
  - icon: 2️⃣
    title: Pozbądź się ułamków
    text: 'Dla równania $\frac{W_1(x)}{V_1(x)} = \frac{W_2(x)}{V_2(x)}$ pomnóż na krzyż: $W_1(x) \cdot V_2(x) = W_2(x) \cdot V_1(x)$. (Jeśli po prawej stronie stoi zwykła liczba, np. $2$, zapisz ją jako ułamek $\frac{2}{1}$; a jeśli stoi tam $0$, po prostu przyrównaj licznik do zera: $W_1(x) = 0$.) Zawsze pamiętaj o nawiasach!'
  - icon: 3️⃣
    title: Rozwiąż otrzymane równanie wielomianowe
    text: 'Wymnóż nawiasy, przenieś wszystko na jedną stronę i zredukuj wyrazy podobne. Otrzymasz równanie liniowe albo kwadratowe – rozwiąż je, wyznaczając wszystkich kandydatów na rozwiązanie.'
  - icon: 4️⃣
    title: Konfrontacja z dziedziną – odrzuć pierwiastki obce!
    text: 'Sprawdź **każdego** otrzymanego kandydata, czy należy do dziedziny $D$. Jeśli jakaś liczba została wykluczona w kroku 1, musisz ją skreślić – to **pierwiastek obcy**!'
done: Rytuał opanowany!
```

Zobacz ten czterokrokowy proces na osi liczbowej – liczby wykluczone z dziedziny tworzą w niej „dziurki”, przez które przechodzi test każdego kandydata.

```scene
model: matematyka/iloczyn-rowny-zero-i-dziedzina
title: Dziedzina to dziurki w osi
caption: 'Liczby, które zerują mianownik, wypadają z osi. Kandydaci z mnożenia na krzyż spadają na oś – jeśli trafią w dziurkę, to pierwiastek obcy. Etapy zmieniasz przyciskami w scenie.'
height: 440
params: { tryb: dziedzina, rownanie: rowerzysta, etap: 0 }
controls:
  - id: rownanie
    label: Równanie
    type: choice
    value: rowerzysta
    options: [{ value: rowerzysta, label: rowerzysta }, { value: kwadratowe, label: przykład 2 }, { value: obcy, label: przykład 3 }, { value: zero-ok, label: "(2x − 6)/(x + 1) = 0" }, { value: zero-obcy, label: "(x − 3)/(2x − 6) = 0" }]
  - id: etap
    label: Krok rytuału
    type: choice
    value: 0
    options: [{ value: 0, label: równanie }, { value: 1, label: dziedzina }, { value: 2, label: na krzyż }, { value: 3, label: kandydaci }, { value: 4, label: konfrontacja }]
steps:
  - title: 'Krok 1: dziedzina'
    text: 'Mianowniki $v - 5$ i $v + 5$ zerują się dla $5$ i $-5$. Te dwie liczby wypadają z osi: $D = \mathbb{R} \setminus \{-5, 5\}$.'
    focus: dziurki
    state: { rownanie: rowerzysta, etap: 1 }
  - title: 'Kroki 2–4: rowerzysta'
    text: 'Na krzyż: $20(v + 5) = 30(v - 5)$, stąd $v = 25$. Kandydat ląduje poza dziurkami – $25\text{ km/h}$ to rozwiązanie.'
    focus: rozwiazanie
    state: { rownanie: rowerzysta, etap: 4 }
  - title: 'Przykład 3: jedna dziurka'
    text: 'Oba mianowniki, $x - 3$ i $2x - 6$, zerują się w tym samym miejscu. $D = \mathbb{R} \setminus \{3\}$.'
    focus: dziurki
    state: { rownanie: obcy, etap: 1 }
  - title: Dwóch kandydatów
    text: 'Po mnożeniu na krzyż wychodzi $x^2 - 9x + 18 = 0$, czyli $x = 3$ lub $x = 6$. Na razie to tylko kandydaci.'
    focus: kandydaci
    state: { rownanie: obcy, etap: 3 }
  - title: Konfrontacja
    text: '$3$ wpada w dziurkę – w oryginale wyszłoby $\frac{5}{0} = \frac{7}{0}$. To pierwiastek obcy. Zostaje $x = 6$.'
    focus: obcy
    state: { rownanie: obcy, etap: 4 }
  - title: Ułamek równy zero
    text: 'W $\frac{x - 3}{2x - 6} = 0$ licznik zeruje się dla $3$, ale właśnie $3$ wypada z dziedziny. Zbiór rozwiązań jest pusty.'
    focus: rozwiazanie
    state: { rownanie: zero-obcy, etap: 4 }
parts:
  - id: rownanie
    name: Równanie
    text: 'Równanie wymierne – niewiadoma stoi w mianowniku.'
  - id: dziurki
    name: Dziedzina
    text: 'Miejsca zerowe mianowników to dziurki w osi – tych liczb nie wolno podstawić.'
  - id: na-krzyz
    name: Na krzyż
    text: 'Mnożenie przez oba mianowniki – wolno tylko w dziedzinie, gdzie są różne od zera.'
  - id: kandydaci
    name: Kandydaci
    text: 'Rozwiązania równania bez ułamków – jeszcze trzeba je sprawdzić.'
  - id: obcy
    name: Pierwiastek obcy
    text: 'Kandydat spoza dziedziny – odrzucamy go.'
  - id: rozwiazanie
    name: Zbiór rozwiązań
    text: 'Tylko kandydaci z dziedziny.'
  - id: przyciski
    name: Przyciski
    text: '„Dalej” i „Wstecz” prowadzą przez cztery kroki rytuału.'
```

## Trzy przykłady od rozgrzewki po klasyczną pułapkę

### Przykład 1: wracamy do naszego rowerzysty (równanie liniowe)

```derivation
title: 'Przykład 1 – Prędkość rowerzysty'
task: '\frac{20}{v - 5} = \frac{30}{v + 5}'
idea: 'Rytuał czterech kroków: dziedzina (mianowniki różne od zera), mnożenie na krzyż, zwykłe równanie liniowe, sprawdzenie wyniku z dziedziną. Mnożyć na krzyż wolno, bo w dziedzinie oba mianowniki są różne od zera.'
steps:
  - label: 'Dziedzina'
    eq: '\frac{20}{v - 5} = \frac{30}{v + 5}'
    note: 'Warunki z mianowników: $v - 5 \neq 0$ ($v \neq 5$) oraz $v + 5 \neq 0$ ($v \neq -5$), czyli $D = \mathbb{R} \setminus \{-5, 5\}$. W zadaniu dodatkowo $v > 5$, bo rowerzysta jedzie naprzód pod wiatr.'
    op: 'Mnożymy na krzyż'
    why: 'Mnożymy obie strony przez $(v - 5)(v + 5)$ – w dziedzinie to liczba różna od zera. Po lewej skraca się $v - 5$, po prawej $v + 5$: każdy licznik zostaje pomnożony przez mianownik z drugiej strony.'
  - eq: '20(v + 5) = 30(v - 5)'
    op: 'Wymnażamy nawiasy'
    why: 'Rozdzielność mnożenia: liczba przed nawiasem mnoży każdy jego składnik – $20 \cdot v + 20 \cdot 5$ oraz $30 \cdot v - 30 \cdot 5$.'
  - eq: '20v + 100 = 30v - 150'
    op: 'Odejmujemy $20v$ od obu stron'
    why: 'Zbieramy wyrazy z $v$ po prawej stronie, bo tam jest ich więcej ($30v > 20v$) – współczynnik przy $v$ wyjdzie dodatni.'
  - eq: '100 = 10v - 150'
    op: 'Dodajemy $150$ do obu stron'
    why: 'Dodanie $150$ znosi odejmowanie $150$ – po prawej zostaje samo $10v$.'
  - eq: '250 = 10v'
    op: 'Dzielimy obie strony przez $10$'
    why: 'Dziesięć jednakowych $v$ daje razem $250$, więc jedno $v$ to dziesiąta część.'
  - eq: 'v = 25'
    op: 'Porównujemy z dziedziną'
    why: 'Mnożenie na krzyż było dozwolone tylko w dziedzinie, więc wynik musi do niej należeć: $25 \neq 5$ i $25 \neq -5$. Spełnia też warunek z treści $v > 5$.'
  - label: 'Sprawdzenie'
    eq: '\frac{20}{25 - 5} = \frac{20}{20} = 1, \qquad \frac{30}{25 + 5} = \frac{30}{30} = 1'
    note: 'Czas jazdy pod wiatr i z wiatrem wynosi po $1\text{ h}$ – zgadza się.'
final: 'v = 25\ \text{km/h}'
result: 'Prędkość rowerzysty w bezwietrzny dzień wynosi **$25\text{ km/h}$**.'
```

### Przykład 2: mnożenie na krzyż daje równanie kwadratowe

```derivation
title: 'Przykład 2 – Mnożenie na krzyż daje równanie kwadratowe'
task: '\frac{3x - 4}{x - 2} = \frac{2x}{x + 1}'
idea: 'Ten sam rytuał: dziedzina, mnożenie na krzyż (wielowyrazowe liczniki i mianowniki w nawiasach), potem wszystko na jedną stronę – po drugiej ma zostać $0$, bo tylko taką postać $ax^2 + bx + c = 0$ rozwiązujemy wyróżnikiem. Na końcu każdy kandydat przechodzi przez dziedzinę.'
steps:
  - label: 'Dziedzina'
    eq: '\frac{3x - 4}{x - 2} = \frac{2x}{x + 1}'
    note: 'Mianowniki nie mogą być zerem: $x - 2 \neq 0$ ($x \neq 2$) oraz $x + 1 \neq 0$ ($x \neq -1$), stąd $D = \mathbb{R} \setminus \{-1, 2\}$.'
    op: 'Mnożymy na krzyż'
    why: 'W dziedzinie oba mianowniki są różne od zera, więc wolno pomnożyć przez nie obie strony. Nawiasy są konieczne: mnożymy cały licznik $3x - 4$ przez cały mianownik $x + 1$.'
  - eq: '(3x - 4)(x + 1) = 2x(x - 2)'
    op: 'Wymnażamy nawiasy'
    why: 'Każdy wyraz pierwszego nawiasu mnożymy przez każdy wyraz drugiego: $(a + b)(c + d) = ac + ad + bc + bd$ – to rozdzielność mnożenia użyta dwa razy.'
  - eq: '3x^2 + 3x - 4x - 4 = 2x^2 - 4x'
    op: 'Redukujemy wyrazy podobne: $3x - 4x = -x$'
  - eq: '3x^2 - x - 4 = 2x^2 - 4x'
    op: 'Odejmujemy $2x^2$ i dodajemy $4x$ do obu stron'
    why: 'To jedno działanie: od obu stron odejmujemy całą prawą stronę $2x^2 - 4x$, więc po prawej zostaje $0$. Po lewej $3x^2 - 2x^2 = x^2$ oraz $-x + 4x = 3x$.'
  - label: 'Równanie kwadratowe'
    eq: 'x^2 + 3x - 4 = 0'
    op: 'Liczymy wyróżnik dla $a = 1$, $b = 3$, $c = -4$'
    why: 'Wyróżnik $\Delta = b^2 - 4ac$ mówi, ile rozwiązań ma równanie kwadratowe: dla $\Delta > 0$ dwa, dla $\Delta = 0$ jedno, dla $\Delta < 0$ żadnego.'
  - eq: '\Delta = 3^2 - 4 \cdot 1 \cdot (-4)'
    op: 'Liczymy: $9 + 16$'
    why: '$-4 \cdot (-4) = +16$ – minus razy minus daje plus, więc odjęcie liczby ujemnej to dodanie.'
  - eq: '\Delta = 25'
    op: 'Liczymy pierwiastki ze wzoru $x_{1,2} = \frac{-b \pm \sqrt{\Delta}}{2a}$, $\sqrt{\Delta} = 5$'
    why: 'Znak $\pm$ daje dwie liczby: raz odejmujemy $\sqrt{\Delta}$, raz dodajemy. Na razie to tylko kandydaci – trzeba ich jeszcze porównać z dziedziną.'
  - eq: 'x_1 = \frac{-3 - 5}{2} = -4, \qquad x_2 = \frac{-3 + 5}{2} = 1'
    op: 'Porównujemy z dziedziną $D = \mathbb{R} \setminus \{-1, 2\}$'
    why: 'Mnożenie na krzyż było dozwolone tylko w dziedzinie. Żaden kandydat nie zeruje mianownika, więc oba zostają.'
  - label: 'Sprawdzenie'
    eq: '-4 \in D, \qquad 1 \in D'
    note: 'Dla $x = -4$ obie strony równania są równe $\frac{8}{3}$, a dla $x = 1$ obie są równe $1$.'
final: 'x = -4 \quad \text{lub} \quad x = 1'
```

### Przykład 3: klasyczna pułapka – pierwiastek obcy!

```derivation
title: 'Przykład 3 – Pierwiastek obcy'
task: '\frac{x + 2}{x - 3} = \frac{3x - 2}{2x - 6}'
idea: 'Ten sam rytuał, ale tym razem ostatni krok coś odrzuci. Mnożąc na krzyż, mnożymy obie strony przez wyrażenie z $x$. Dla liczby spoza dziedziny to wyrażenie jest zerem, a mnożenie przez zero daje $0 = 0$ – taka liczba może „spełnić” nowe równanie, choć wyjściowego nie spełnia.'
steps:
  - label: 'Dziedzina'
    eq: '\frac{x + 2}{x - 3} = \frac{3x - 2}{2x - 6}'
    note: 'Oba mianowniki ($x - 3$ oraz $2x - 6$) zerują się dla tej samej liczby $x = 3$, więc $D = \mathbb{R} \setminus \{3\}$.'
    op: 'Mnożymy na krzyż'
    why: 'W dziedzinie mianowniki są różne od zera, więc wolno przez nie pomnożyć. Wielowyrazowe liczniki i mianowniki bierzemy w nawiasy.'
  - eq: '(x + 2)(2x - 6) = (3x - 2)(x - 3)'
    op: 'Wymnażamy nawiasy'
    why: 'Każdy wyraz pierwszego nawiasu mnożymy przez każdy wyraz drugiego – rozdzielność mnożenia użyta dwa razy.'
  - eq: '2x^2 - 6x + 4x - 12 = 3x^2 - 9x - 2x + 6'
    op: 'Redukujemy wyrazy podobne po obu stronach'
  - eq: '2x^2 - 2x - 12 = 3x^2 - 11x + 6'
    op: 'Odejmujemy od obu stron całą lewą stronę'
    why: 'Przenosimy wszystko na prawą stronę, bo tam jest więcej $x^2$ – współczynnik przy $x^2$ wyjdzie dodatni ($3 - 2 = 1$). Odjęcie liczby ujemnej to dodanie: $-11x + 2x = -9x$ oraz $6 + 12 = 18$. Równość $0 = x^2 - 9x + 18$ zapisujemy od drugiej strony.'
  - label: 'Równanie kwadratowe'
    eq: 'x^2 - 9x + 18 = 0'
    op: 'Liczymy wyróżnik dla $a = 1$, $b = -9$, $c = 18$'
    why: 'Wyróżnik $\Delta = b^2 - 4ac$ mówi, ilu kandydatów na rozwiązanie da równanie kwadratowe.'
  - eq: '\Delta = (-9)^2 - 4 \cdot 1 \cdot 18'
    op: 'Liczymy: $81 - 72$'
    why: 'Kwadrat liczby ujemnej jest dodatni: $(-9)^2 = (-9) \cdot (-9) = 81$. Nawias jest ważny – bez niego $-9^2$ oznaczałoby $-81$.'
  - eq: '\Delta = 9'
    op: 'Liczymy pierwiastki ze wzoru $x_{1,2} = \frac{-b \pm \sqrt{\Delta}}{2a}$, $\sqrt{\Delta} = 3$'
    why: 'Tu $b = -9$, więc $-b = 9$. Znak $\pm$ daje dwóch kandydatów.'
  - eq: 'x_1 = \frac{9 - 3}{2} = 3, \qquad x_2 = \frac{9 + 3}{2} = 6'
    op: 'Porównujemy z dziedziną $D = \mathbb{R} \setminus \{3\}$'
    why: 'Liczba $3$ zeruje oba mianowniki – w równaniu wyjściowym wyszłoby $\frac{5}{0} = \frac{7}{0}$, a takie wyrażenia nie istnieją. Równanie po mnożeniu ją spełnia, wyjściowe – nie. To **pierwiastek obcy**: odrzucamy go.'
  - label: 'Konfrontacja z dziedziną'
    eq: '3 \notin D, \qquad 6 \in D'
    note: 'Sprawdzenie dla $x = 6$: po lewej $\frac{8}{3}$, po prawej $\frac{16}{6} = \frac{8}{3}$. Zgadza się!'
final: 'x = 6'
result: 'Jedynym rozwiązaniem równania jest **$x = 6$**. Liczba $3$ wyszła z rachunku, ale wypadła na dziedzinie.'
```

```callout
kind: ciekawostka
title: Skąd wziął się pierwiastek obcy x = 3 w przykładzie 3?
text: |
  Zauważ, że drugi mianownik to $2x - 6 = 2(x - 3)$. Oba mianowniki dzieliły się przez $(x - 3)$!

  Kiedy mnożysz na krzyż, mnożysz równanie przez iloczyn **obu** mianowników, czyli przez $(x - 3) \cdot 2(x - 3)$. Ponieważ czynnik $(x - 3)$ pojawił się dwa razy, po skróceniu ułamków został jeden nadmiarowy czynnik $(x - 3)$ po obu stronach – i to on wyprodukował sztuczne rozwiązanie $x = 3$!

  Jeśli zauważysz wspólny mianownik $2(x - 3)$ i pomnożysz równanie od razu przez niego, dostaniesz od razu krótkie równanie liniowe:

  $$
  2(x + 2) = 3x - 2
  $$

  $$
  2x + 4 = 3x - 2
  $$

  $$
  x = 6
  $$

  Tak czy inaczej, **krok 1 (dziedzina) i krok 4 (konfrontacja) zawsze chronią Cię przed pomyłką!**
```

## Poćwicz samodzielnie

Rozwiąż dwa poniższe równania, zapisując starannie wszystkie cztery kroki rytuału!

```reveal
title: 'Zadanie 1 – Proporcja z równaniem kwadratowym'
prompt: |
  Rozwiąż równanie:

  $$
  \frac{3x - 6}{x - 1} = \frac{2x}{x + 1}
  $$
hint: 'Wyznacz dziedzinę z obu mianowników ($x - 1 \neq 0$ i $x + 1 \neq 0$), pomnóż na krzyż, przenieś wszystko na lewą stronę i rozwiąż równanie kwadratowe.'
idea: 'Rytuał czterech kroków: dziedzina, mnożenie na krzyż (w dziedzinie mianowniki nie są zerem, więc wolno), równanie kwadratowe z zerem po prawej stronie, konfrontacja kandydatów z dziedziną.'
steps:
  - label: 'Dziedzina'
    eq: '\frac{3x - 6}{x - 1} = \frac{2x}{x + 1}'
    note: '$x - 1 \neq 0$ oraz $x + 1 \neq 0$, czyli $x \neq 1$ i $x \neq -1$: $D = \mathbb{R} \setminus \{-1, 1\}$.'
    op: 'Mnożymy na krzyż'
    why: 'Mnożymy obie strony przez $(x - 1)(x + 1)$ – w dziedzinie to liczba różna od zera. Każdy licznik zostaje pomnożony przez mianownik z drugiej strony.'
  - eq: '(3x - 6)(x + 1) = 2x(x - 1)'
    op: 'Wymnażamy nawiasy'
    why: 'Każdy wyraz pierwszego nawiasu mnożymy przez każdy wyraz drugiego – rozdzielność mnożenia.'
  - eq: '3x^2 + 3x - 6x - 6 = 2x^2 - 2x'
    op: 'Redukujemy wyrazy podobne: $3x - 6x = -3x$'
  - eq: '3x^2 - 3x - 6 = 2x^2 - 2x'
    op: 'Odejmujemy $2x^2$ i dodajemy $2x$ do obu stron'
    why: 'Od obu stron odejmujemy całą prawą stronę $2x^2 - 2x$, żeby po prawej zostało $0$. Po lewej $3x^2 - 2x^2 = x^2$ oraz $-3x + 2x = -x$.'
  - label: 'Równanie kwadratowe'
    eq: 'x^2 - x - 6 = 0'
    op: 'Liczymy wyróżnik dla $a = 1$, $b = -1$, $c = -6$'
    why: 'Przy $x$ stoi niewidoczna $-1$: $-x = -1 \cdot x$, więc $b = -1$.'
  - eq: '\Delta = (-1)^2 - 4 \cdot 1 \cdot (-6)'
    op: 'Liczymy: $1 + 24$'
    why: '$(-1)^2 = 1$, a $-4 \cdot (-6) = +24$ – minus razy minus daje plus.'
  - eq: '\Delta = 25'
    op: 'Liczymy pierwiastki ze wzoru $x_{1,2} = \frac{-b \pm \sqrt{\Delta}}{2a}$, $\sqrt{\Delta} = 5$'
    why: 'Tu $-b = 1$. Znak $\pm$ daje dwóch kandydatów.'
  - eq: 'x_1 = \frac{1 - 5}{2} = -2, \qquad x_2 = \frac{1 + 5}{2} = 3'
    op: 'Porównujemy z dziedziną $D = \mathbb{R} \setminus \{-1, 1\}$'
    why: 'Mnożenie na krzyż było dozwolone tylko w dziedzinie. Ani $-2$, ani $3$ nie zeruje mianownika – obie liczby zostają.'
  - label: 'Konfrontacja z dziedziną'
    eq: '-2 \in D, \qquad 3 \in D'
final: 'x = -2 \quad \text{lub} \quad x = 3'
```

```reveal
title: 'Zadanie 2 – Polowanie na pierwiastek obcy'
prompt: |
  Rozwiąż równanie:

  $$
  \frac{x - 1}{x + 2} = \frac{2x + 2}{3x + 6}
  $$
hint: 'Wyznacz dziedzinę ($D$). Pamiętaj, że po wymnożeniu na krzyż możesz dostać kandydata, który zeruje mianowniki – koniecznie skonfrontuj wyniki z dziedziną!'
idea: 'Rytuał czterech kroków: dziedzina, mnożenie na krzyż, równanie kwadratowe, konfrontacja z dziedziną. Oba mianowniki zerują się w tym samym punkcie ($3x + 6 = 3(x + 2)$) – to sygnał, że może pojawić się pierwiastek obcy.'
steps:
  - label: 'Dziedzina'
    eq: '\frac{x - 1}{x + 2} = \frac{2x + 2}{3x + 6}'
    note: '$x + 2 \neq 0$ oraz $3x + 6 \neq 0$ – oba warunki dają $x \neq -2$, więc $D = \mathbb{R} \setminus \{-2\}$.'
    op: 'Mnożymy na krzyż'
    why: 'W dziedzinie oba mianowniki są różne od zera, więc wolno przez nie pomnożyć. Liczniki i mianowniki bierzemy w nawiasy.'
  - eq: '(x - 1)(3x + 6) = (2x + 2)(x + 2)'
    op: 'Wymnażamy nawiasy'
    why: 'Każdy wyraz pierwszego nawiasu mnożymy przez każdy wyraz drugiego – rozdzielność mnożenia.'
  - eq: '3x^2 + 6x - 3x - 6 = 2x^2 + 4x + 2x + 4'
    op: 'Redukujemy wyrazy podobne po obu stronach'
  - eq: '3x^2 + 3x - 6 = 2x^2 + 6x + 4'
    op: 'Odejmujemy $2x^2$, $6x$ oraz $4$ od obu stron'
    why: 'Od obu stron odejmujemy całą prawą stronę, żeby została tam $0$. Po lewej: $3x^2 - 2x^2 = x^2$, $3x - 6x = -3x$, $-6 - 4 = -10$.'
  - label: 'Równanie kwadratowe'
    eq: 'x^2 - 3x - 10 = 0'
    op: 'Liczymy wyróżnik dla $a = 1$, $b = -3$, $c = -10$'
    why: 'Znaki bierzemy razem z liczbami: przy $x$ stoi $-3$, a wyraz wolny to $-10$. Wyróżnik $\Delta = b^2 - 4ac$ powie, ilu będzie kandydatów.'
  - eq: '\Delta = (-3)^2 - 4 \cdot 1 \cdot (-10)'
    op: 'Liczymy: $9 + 40$'
    why: '$(-3)^2 = 9$, bo minus razy minus daje plus; z tego samego powodu $-4 \cdot (-10) = +40$.'
  - eq: '\Delta = 49'
    op: 'Liczymy pierwiastki ze wzoru $x_{1,2} = \frac{-b \pm \sqrt{\Delta}}{2a}$, $\sqrt{\Delta} = 7$'
    why: 'Tu $b = -3$, więc $-b = 3$. Znak $\pm$ daje dwóch kandydatów – obu sprawdzimy z dziedziną.'
  - eq: 'x_1 = \frac{3 - 7}{2} = -2, \qquad x_2 = \frac{3 + 7}{2} = 5'
    op: 'Porównujemy z dziedziną $D = \mathbb{R} \setminus \{-2\}$'
    why: 'Liczba $-2$ zeruje oba mianowniki – w wyjściowym równaniu oznaczałaby dzielenie przez zero. Spełnia tylko równanie po mnożeniu (bo pomnożyliśmy przez zero), więc to **pierwiastek obcy**: odrzucamy go.'
  - label: 'Konfrontacja z dziedziną'
    eq: '-2 \notin D, \qquad 5 \in D'
    note: 'Sprawdzenie dla $x = 5$: po lewej $\frac{4}{7}$, po prawej $\frac{12}{21}$, co po skróceniu przez $3$ również daje $\frac{4}{7}$.'
final: 'x = 5'
```

## Utrwal kolejność i wyznaczanie dziedziny

```order
task: Ułóż cztery kroki rozwiązywania równania wymiernego w poprawnej kolejności.
items:
  - Wyznacz dziedzinę równania (wszystkie mianowniki różne od zera)
  - Pozbądź się ułamków (pomnóż na krzyż lub przyrównaj licznik do zera)
  - Rozwiąż otrzymane równanie liniowe lub kwadratowe
  - Skonfrontuj otrzymane wyniki z dziedziną i odrzuć pierwiastki obce
```

```match
title: Dopasuj równanie wymierne do jego dziedziny
pairs:
  - { left: '$\frac{x + 5}{x - 4} = 2$', right: '$D = \mathbb{R} \setminus \{4\}$' }
  - { left: '$\frac{3}{2x + 6} = \frac{1}{x}$', right: '$D = \mathbb{R} \setminus \{-3, 0\}$' }
  - { left: '$\frac{x - 1}{5} = \frac{2x + 3}{x + 1}$', right: '$D = \mathbb{R} \setminus \{-1\}$' }
  - { left: '$\frac{4x}{3x - 1} = \frac{2}{x - 7}$', right: '$D = \mathbb{R} \setminus \{\frac{1}{3}, 7\}$' }
```

## Sprawdź się

```quiz
title: Równania wymierne – sprawdzian zrozumienia
questions:
  - question: 'Dlaczego w matematyce wyrażeniu $\frac{0}{0}$ NIE można przypisać żadnej konkretnej wartości liczbowej?'
    options:
      - text: 'Ponieważ nie istnieje żadna liczba $k$ spełniająca warunek $0 \cdot k = 0$.'
        feedback: 'To dotyczy przypadku $\frac{6}{0}$ (gdzie $0 \cdot k = 6$ nie ma rozwiązania). Równanie $0 \cdot k = 0$ ma wręcz odwrotny problem!'
      - text: 'Ponieważ warunek $0 \cdot k = 0$ spełnia każda liczba rzeczywista $k$, więc $\frac{0}{0}$ byłoby równe jednocześnie dowolnym dwóm różnym liczbom (np. $2$ i $5$).'
        correct: true
      - text: 'Ponieważ ułamki mogą mieć w liczniku wyłącznie liczby dodatnie.'
        feedback: 'Zero w liczniku jest w pełni dozwolone, o ile mianownik jest niezerowy – na przykład $\frac{0}{5} = 0$.'
      - text: 'Można mu przypisać wartość $1$, bo każda liczba podzielona przez samą siebie daje $1$.'
        feedback: 'Reguła $\frac{a}{a} = 1$ obowiązuje wyłącznie dla $a \neq 0$. Gdyby $\frac{0}{0} = 1$, to mnożenie przez $2$ dałoby $\frac{0}{0} = 2$, czyli sprzeczność $1 = 2$!'
    explanation: 'Dla $\frac{6}{0} = k$ dostajemy sprzeczne $0 \cdot k = 6$, a dla $\frac{0}{0} = k$ dostajemy nieoznaczone $0 \cdot k = 0$, prawdziwe dla każdego $k$. Dlatego dzielenie przez zero jest zawsze niewykonalne.'
  - question: 'Jaka jest dziedzina równania $\frac{x + 1}{2x - 6} = \frac{4}{x + 5}$?'
    options:
      - text: '$D = \mathbb{R} \setminus \{-5, -1, 3\}$'
        feedback: 'Liczba $-1$ zeruje licznik ($x + 1 = 0$), a nie mianownik! Licznik jak najbardziej może być zerem.'
      - text: '$D = \mathbb{R} \setminus \{-5, 3\}$'
        correct: true
      - text: '$D = \mathbb{R} \setminus \{-3, 5\}$'
        feedback: 'Sprawdź znaki przy rozwiązywaniu równań $2x - 6 = 0$ oraz $x + 5 = 0$: z pierwszego wychodzi $x = 3$, a z drugiego $x = -5$.'
      - text: '$D = \mathbb{R} \setminus \{3\}$'
        feedback: 'Nie zapominaj o drugim mianowniku! Warunek $x + 5 \neq 0$ wyklucza również liczbę $-5$.'
    explanation: |
      Wykluczamy wyłącznie miejsca zerowe obu mianowników:

      $$
      2x - 6 = 0 \iff x = 3
      $$

      $$
      x + 5 = 0 \iff x = -5
      $$

      Zatem dziedzina równania to $D = \mathbb{R} \setminus \{-5, 3\}$.
  - question: 'Ile rozwiązań rzeczywistych ma równanie $\frac{3x - 12}{x - 4} = 0$?'
    options:
      - text: 'Jedno rozwiązanie: $x = 4$.'
        feedback: 'Sprawdź dziedzinę! Dla $x = 4$ mianownik wynosi $4 - 4 = 0$, więc $4$ jest pierwiastkiem obcym.'
      - text: 'Nieskończenie wiele rozwiązań, bo ułamek skraca się do $3$.'
        feedback: 'Dla $x \neq 4$ ułamek rzeczywiście ma wartość $3$, a równanie $3 = 0$ jest sprzeczne – nie spełnia go żadna liczba!'
      - text: 'Zero rozwiązań (równanie sprzeczne).'
        correct: true
      - text: 'Dwa rozwiązania: $x = 4$ oraz $x = 0$.'
        feedback: 'Dla $x = 0$ lewa strona wynosi $\frac{-12}{-4} = 3 \neq 0$, a $x = 4$ nie należy do dziedziny.'
    explanation: |
      Wyznaczamy dziedzinę: $D = \mathbb{R} \setminus \{4\}$.

      Przyrównujemy licznik do zera:

      $$
      3x - 12 = 0 \iff x = 4
      $$

      Ponieważ $4 \notin D$, jest to pierwiastek obcy – równanie nie ma żadnego rozwiązania.
  - question: 'Rozwiązaniem równania $\frac{x + 3}{x - 2} = \frac{4}{3}$ jest:'
    options:
      - text: '$x = 1$'
        feedback: 'Sprawdź znaki po wymnożeniu na krzyż: $3(x + 3) = 4(x - 2)$ daje $3x + 9 = 4x - 8$, a nie $3x + 9 = 4x + 8$.'
      - text: '$x = 17$'
        correct: true
      - text: '$x = -17$'
        feedback: 'Przenosząc $3x$ na prawą stronę i $-8$ na lewą, otrzymujesz $9 + 8 = 4x - 3x$, czyli $x = 17$.'
      - text: 'brak rozwiązań, bo $x = 2$ wypada z dziedziny'
        feedback: 'Dziedzina to $D = \mathbb{R} \setminus \{2\}$, ale z rozwiązania wychodzi $x = 17$, które bez problemu należy do dziedziny!'
    explanation: |
      Najpierw wyznaczamy dziedzinę: $x \neq 2$, czyli $D = \mathbb{R} \setminus \{2\}$.

      Mnożymy na krzyż:

      $$
      3(x + 3) = 4(x - 2)
      $$

      Wymnażamy nawiasy:

      $$
      3x + 9 = 4x - 8
      $$

      Przenosimy $3x$ na prawą stronę, a $-8$ na lewą:

      $$
      x = 17
      $$

      Ponieważ $17 \in D$, jest to poprawne rozwiązanie (sprawdzenie: $\frac{20}{15} = \frac{4}{3}$).
```

## Podsumowanie

- **Dlaczego nie wolno dzielić przez zero?** Zapis $\frac{6}{0} = k$ daje sprzeczne $0 \cdot k = 6$, a zapis $\frac{0}{0} = k$ spełnia każda liczba, co zburzyłoby równość w całej matematyce.
- **Zawsze zaczynaj od dziedziny ($D$):** wypisz wszystkie mianowniki i wyklucz liczby, które je zerują – zanim wykonasz jakiekolwiek skracanie lub mnożenie!
- **Ułamek równy zero:** $\frac{W(x)}{V(x)} = 0$ dokładnie wtedy, gdy licznik $W(x) = 0$ **i jednocześnie** mianownik $V(x) \neq 0$.
- **Mnożenie na krzyż** to po prostu pomnożenie obu stron równania przez iloczyn niezerowych mianowników; zawsze zapisuj wielowyrazowe liczniki i mianowniki w nawiasach.
- **Konfrontacja z dziedziną jest obowiązkowa:** kandydat na rozwiązanie, który nie należy do dziedziny $D$, jest **pierwiastkiem obcym** i musi zostać odrzucony.
