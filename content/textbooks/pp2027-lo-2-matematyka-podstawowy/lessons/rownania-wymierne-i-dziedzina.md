---
title: "Równania wymierne: najpierw dziedzina, potem mnożenie na krzyż i sprawdzenie"
requirements: ["II.8"]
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

Wyobraź sobie wycieczkę rowerową w wietrzny dzień. Wiatr wieje ze stałą prędkością $5\text{ km/h}$. Z tą samą siłą w nogach pokonujesz $20\text{ km}$ pod wiatr (czyli z prędkością $v - 5$) w dokładnie takim samym czasie, w jakim z wiatrem (z prędkością $v + 5$) przejeżdżasz $30\text{ km}$. Skoro czas to droga przez prędkość, dostajesz równanie:

$$
\frac{20}{v - 5} = \frac{30}{v + 5}
$$

To klasyczne **równanie wymierne** – czyli równanie, w którym niewiadoma pojawia się w **mianowniku ułamka**. W fizyce, chemii, ekonomii i codziennych proporcjach spotkasz je na każdym kroku. Ale w takich równaniach kryje się jedna groźna mina: niewiadoma w mianowniku może dla pewnych liczb zmienić mianownik w **zero**. Zanim policzymy prędkość rowerzysty, zajrzyjmy pod maskę i sprawdźmy, dlaczego zero w mianowniku to absolutny zakaz wjazdu.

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

Właśnie dlatego zapis z zerem w mianowniku **nie ma żadnego sensu liczbowego**. Gdy rozwiązujesz równanie z niewiadomą w mianowniku, Twoim pierwszym ruchem jest zawsze wyznaczenie **dziedziny równania ($D$)** – czyli zbioru wszystkich liczb rzeczywistych, dla których żaden mianownik nie staje się zerem.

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
title: 'Porównanie dwóch równań typu W(x)/V(x) = 0'
steps:
  - label: 'Przykład A – Licznik i mianownik zerują się w różnych miejscach'
    eq: '\frac{2x - 6}{x + 1} = 0'
    op: 'Wyznaczamy dziedzinę (mianownik różny od zera)'
    why: 'Z warunku $x + 1 \neq 0$ wykluczamy $x = -1$, więc $D = \mathbb{R} \setminus \{-1\}$.'
  - eq: '2x - 6 = 0'
    op: 'Przyrównujemy licznik do zera i wyznaczamy $x$'
    why: 'W dziedzinie ułamek wynosi $0$ dokładnie wtedy, gdy jego licznik jest równy $0$.'
  - eq: 'x = 3'
    note: 'Konfrontacja z dziedziną: $3 \in \mathbb{R} \setminus \{-1\}$, więc **$x = 3$ jest rozwiązaniem**.'
  - label: 'Przykład B – Licznik i mianownik zerują się w tym samym punkcie'
    eq: '\frac{x - 3}{2x - 6} = 0'
    op: 'Wyznaczamy dziedzinę (mianownik różny od zera)'
    why: 'Z warunku $2x - 6 \neq 0$ dostajemy $x \neq 3$, czyli $D = \mathbb{R} \setminus \{3\}$.'
  - eq: 'x - 3 = 0'
    op: 'Wyznaczamy kandydata z licznika'
    why: 'Jedyną liczbą zerującą licznik jest $x = 3$.'
  - eq: 'x = 3'
    note: 'Konfrontacja z dziedziną: **$3 \notin D$**! Podstawienie $x = 3$ dałoby zakazane $\frac{0}{0}$, więc równanie **nie ma żadnego rozwiązania** ($x \in \emptyset$).'
result: 'To samo podejście daje w Przykładzie A rozwiązanie $x = 3$, a w Przykładzie B równanie sprzeczne ($x \in \emptyset$). O wyniku decyduje dziedzina!'
```

### Przypadek 2: skąd się bierze „mnożenie na krzyż”?

Dla równania $\frac{A}{B} = \frac{C}{D}$ często słyszy się hasło „pomnóż na krzyż: $A \cdot D = C \cdot B$”. To żadna czarna magia – zobacz, co naprawdę robimy pod spodem, gdy z dziedziny wiemy już, że $B \neq 0$ oraz $D \neq 0$:

```derivation
title: 'Wyprowadzenie reguły mnożenia na krzyż'
intro: 'Zakładamy, że pracujemy w dziedzinie równania, czyli $B \neq 0$ oraz $D \neq 0$. Wtedy iloczyn $B \cdot D$ również jest różny od zera.'
steps:
  - eq: '\frac{A}{B} = \frac{C}{D}'
    op: 'Mnożymy obie strony równania przez niezerowy iloczyn $B \cdot D$'
    why: 'Pomnożenie równania przez liczbę różną od zera daje przejście równoważne w dziedzinie i pozwala usunąć oba mianowniki naraz.'
  - eq: '\frac{A}{B} \cdot (B \cdot D) = \frac{C}{D} \cdot (B \cdot D)'
    op: 'Skracamy $B$ po lewej stronie oraz $D$ po prawej stronie'
    why: 'Po skróceniu ułamki znikają, a każdy licznik zostaje pomnożony przez mianownik stojący po przeciwnej stronie.'
  - eq: 'A \cdot D = C \cdot B'
result: 'Pamiętaj o dwóch zasadach: **zawsze bierz wielowyrazowe liczniki i mianowniki w nawiasy** (np. $(3x - 4)(x + 1)$) i pamiętaj, że przejście jest równoważne wyłącznie w dziedzinie – na końcu zawsze konfrontuj wyniki z dziedziną!'
```

## Żelazny 4-krokowy rytuał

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

Aby nigdy nie stracić punktów na równaniu wymiernym, trzymaj się zawsze dokładnie tej samej kolejności działań:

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

## Trzy przykłady od rozgrzewki po klasyczną pułapkę

### Przykład 1: wracamy do naszego rowerzysty (równanie liniowe)

```derivation
title: 'Przykład 1 – Równanie rowerzysty (prowadzące do równania liniowego)'
steps:
  - label: 'Krok 1 – Dziedzina równania'
    eq: '\frac{20}{v - 5} = \frac{30}{v + 5}'
    note: 'Warunki z mianowników: $v - 5 \neq 0$ ($v \neq 5$) oraz $v + 5 \neq 0$ ($v \neq -5$), czyli $D = \mathbb{R} \setminus \{-5, 5\}$. W zadaniu fizycznym dodatkowo $v > 5$, bo rowerzysta jedzie naprzód pod wiatr.'
    op: 'Mnożymy równanie na krzyż'
    why: 'W dziedzinie oba mianowniki są niezerowe, więc możemy usunąć ułamki, pamiętając o nawiasach wokół $(v + 5)$ oraz $(v - 5)$.'
  - label: 'Krok 2 – Usunięcie ułamków'
    eq: '20(v + 5) = 30(v - 5)'
    op: 'Wymnażamy nawiasy po obu stronach'
    why: 'Otwieramy nawiasy, aby móc zgrupować wyrazy z niewiadomą $v$ po jednej stronie.'
  - label: 'Krok 3 – Rozwiązanie równania liniowego'
    eq: '20v + 100 = 30v - 150'
    op: 'Odejmujemy $20v$ i dodajemy $150$ do obu stron'
    why: 'Przenosimy wyrazy z $v$ na prawą stronę, a wyrazy wolne na lewą, aby otrzymać dodatni współczynnik przy $v$.'
  - eq: '250 = 10v'
    op: 'Dzielimy obie strony przez $10$'
    why: 'Wyznaczamy szukany wynik dla prędkości $v$.'
  - eq: 'v = 25'
  - label: 'Krok 4 – Konfrontacja z dziedziną i sprawdzenie'
    text: 'Liczba $25$ należy do dziedziny $D$ (oraz spełnia fizyczny warunek $v > 5$). Czas jazdy w obie strony: pod wiatr $\frac{20}{20} = 1\text{ h}$, a z wiatrem $\frac{30}{30} = 1\text{ h}$.'
result: 'Prędkość rowerzysty w bezwietrzny dzień wynosi **$25\text{ km/h}$**.'
```

### Przykład 2: mnożenie na krzyż daje równanie kwadratowe

```derivation
title: 'Przykład 2 – Równanie wymierne prowadzące do równania kwadratowego'
steps:
  - label: 'Krok 1 – Dziedzina równania'
    eq: '\frac{3x - 4}{x - 2} = \frac{2x}{x + 1}'
    note: 'Mianowniki nie mogą być zerem: $x - 2 \neq 0$ ($x \neq 2$) oraz $x + 1 \neq 0$ ($x \neq -1$), stąd $D = \mathbb{R} \setminus \{-1, 2\}$.'
    op: 'Mnożymy na krzyż, ujmując wielowyrazowe liczniki i mianowniki w nawiasy'
    why: 'Usuwamy ułamki w dziedzinie równania.'
  - label: 'Krok 2 – Mnożenie na krzyż i wymnożenie nawiasów'
    eq: '(3x - 4)(x + 1) = 2x(x - 2)'
    op: 'Wymnażamy nawiasy po obu stronach'
    why: 'Mnożymy każdy wyraz pierwszego nawiasu przez każdy wyraz drugiego nawiasu.'
  - eq: '3x^2 + 3x - 4x - 4 = 2x^2 - 4x'
    op: 'Redukujemy wyrazy podobne po lewej stronie'
    why: 'Łączymy $3x - 4x$ w $-x$, aby uprościć zapis przed przeniesieniem na jedną stronę.'
  - eq: '3x^2 - x - 4 = 2x^2 - 4x'
    op: 'Przenosimy wszystkie wyrazy na lewą stronę'
    why: 'Odejmujemy $2x^2$ i dodajemy $4x$ do obu stron, aby otrzymać postać ogólną równania kwadratowego $ax^2 + bx + c = 0$.'
  - label: 'Krok 3 – Rozwiązanie równania kwadratowego'
    eq: 'x^2 + 3x - 4 = 0'
    op: 'Obliczamy wyróżnik $\Delta = b^2 - 4ac$ dla $a = 1$, $b = 3$, $c = -4$'
    why: 'Wyróżnik rozstrzyga o liczbie kandydatów na rozwiązania.'
  - eq: '\Delta = 3^2 - 4 \cdot 1 \cdot (-4)'
    op: 'Wykonujemy działania ($9 + 16$)'
    why: 'Dwa minusy w iloczynie $-4 \cdot (-4)$ dają $+16$.'
  - eq: '\Delta = 25'
    note: 'Stąd $\sqrt{\Delta} = 5$.'
    op: 'Wyznaczamy obu kandydatów ze wzoru $x_{1,2} = \frac{-b \pm \sqrt{\Delta}}{2a}$'
    why: 'Ponieważ $\Delta > 0$, równanie kwadratowe daje dwóch kandydatów.'
  - eq: 'x_1 = \frac{-3 - 5}{2} = -4'
    op: 'Obliczamy drugiego kandydata'
    why: 'Bierzemy znak plus przed $\sqrt{\Delta}$.'
  - eq: 'x_2 = \frac{-3 + 5}{2} = 1'
  - label: 'Krok 4 – Konfrontacja z dziedziną'
    text: 'Sprawdzamy obu kandydatów względem $D = \mathbb{R} \setminus \{-1, 2\}$: zarówno $-4 \in D$ (obie strony równe $\frac{8}{3}$), jak i $1 \in D$ (obie strony równe $1$).'
result: 'Równanie ma dwa rozwiązania: $x = -4$ lub $x = 1$.'
```

### Przykład 3: klasyczna pułapka – pierwiastek obcy!

```derivation
title: 'Przykład 3 – Równanie wymierne z pierwiastkiem obcym'
steps:
  - label: 'Krok 1 – Dziedzina równania'
    eq: '\frac{x + 2}{x - 3} = \frac{3x - 2}{2x - 6}'
    note: 'Oba mianowniki ($x - 3$ oraz $2x - 6$) zerują się dla tej samej liczby $x = 3$, więc $D = \mathbb{R} \setminus \{3\}$.'
    op: 'Mnożymy równanie na krzyż'
    why: 'Stosujemy uniwersalny schemat, umieszczając wszystkie wyrażenia w nawiasach.'
  - label: 'Krok 2 – Mnożenie na krzyż i porządkowanie'
    eq: '(x + 2)(2x - 6) = (3x - 2)(x - 3)'
    op: 'Wymnażamy nawiasy po obu stronach'
    why: 'Rozwijamy oba iloczyny dwumianów.'
  - eq: '2x^2 - 6x + 4x - 12 = 3x^2 - 9x - 2x + 6'
    op: 'Redukujemy wyrazy podobne po obu stronach'
    why: 'Porządkujemy osobno lewą i prawą stronę przed ich połączeniem.'
  - eq: '2x^2 - 2x - 12 = 3x^2 - 11x + 6'
    op: 'Przenosimy wszystkie wyrazy na prawą stronę'
    why: 'Dzięki temu współczynnik przy $x^2$ pozostanie dodatni ($3 - 2 = 1$).'
  - label: 'Krok 3 – Rozwiązanie równania kwadratowego'
    eq: 'x^2 - 9x + 18 = 0'
    op: 'Obliczamy wyróżnik $\Delta = b^2 - 4ac$ dla $a = 1$, $b = -9$, $c = 18$'
    why: 'Wyznaczamy wszystkich kandydatów na pierwiastki.'
  - eq: '\Delta = (-9)^2 - 4 \cdot 1 \cdot 18'
    op: 'Obliczamy wartość wyróżnika ($81 - 72$)'
    why: 'Kwadrat liczby $-9$ wynosi $+81$, a $4 \cdot 18 = 72$.'
  - eq: '\Delta = 9'
    note: 'Stąd $\sqrt{\Delta} = 3$.'
    op: 'Obliczamy obu kandydatów ze wzoru na pierwiastki'
    why: 'Ponieważ $\Delta > 0$, dostajemy dwie liczby do sprawdzenia w dziedzinie.'
  - eq: 'x_1 = \frac{9 - 3}{2} = 3'
    op: 'Obliczamy drugiego kandydata'
    why: 'Bierzemy znak plus przed $\sqrt{\Delta}$.'
  - eq: 'x_2 = \frac{9 + 3}{2} = 6'
  - label: 'Krok 4 – Konfrontacja z dziedziną D = ℝ \ {3}'
    text: |
      - **$x_1 = 3 \notin D$ – PIERWIASTEK OBCY!** Podstawienie $x = 3$ do wyjściowego równania dałoby zakazany zapis $\frac{5}{0} = \frac{7}{0}$. Bezwzględnie odrzucamy $x = 3$!
      - **$x_2 = 6 \in D$** – sprawdzamy: po lewej stronie dostajemy $\frac{8}{3}$, a po prawej $\frac{16}{6}$, czyli również $\frac{8}{3}$. Zgadza się!
result: 'Jedynym rozwiązaniem równania jest **$x = 6$**.'
```

```callout
kind: ciekawostka
title: Skąd wziął się „pasażer na gapę” x = 3 w przykładzie 3?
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
steps:
  - label: 'Krok 1 – Dziedzina równania'
    eq: 'x - 1 \neq 0 \quad \text{oraz} \quad x + 1 \neq 0'
    note: 'Stąd $x \neq 1$ oraz $x \neq -1$, czyli $D = \mathbb{R} \setminus \{-1, 1\}$.'
    op: 'Mnożymy wyjściowe równanie na krzyż'
    why: 'W dziedzinie oba mianowniki są niezerowe, więc możemy pozbyć się ułamków.'
  - label: 'Krok 2 – Mnożenie na krzyż'
    eq: '(3x - 6)(x + 1) = 2x(x - 1)'
    op: 'Wymnażamy nawiasy po obu stronach'
    why: 'Rozwijamy wyrażenia, aby sprowadzić równanie do postaci wielomianowej.'
  - label: 'Krok 3 – Rozwiązanie równania kwadratowego'
    eq: '3x^2 + 3x - 6x - 6 = 2x^2 - 2x'
    op: 'Redukujemy wyrazy podobne po lewej stronie'
    why: 'Wyrazy $3x - 6x$ łączymy w $-3x$.'
  - eq: '3x^2 - 3x - 6 = 2x^2 - 2x'
    op: 'Przenosimy wszystkie wyrazy na lewą stronę'
    why: 'Odejmujemy $2x^2$ i dodajemy $2x$ do obu stron, aby wyzerować prawą stronę.'
  - eq: 'x^2 - x - 6 = 0'
    op: 'Obliczamy wyróżnik $\Delta = b^2 - 4ac$ dla $a = 1$, $b = -1$, $c = -6$'
    why: 'Wyznaczamy wyróżnik równania kwadratowego.'
  - eq: '\Delta = (-1)^2 - 4 \cdot 1 \cdot (-6)'
    op: 'Wykonujemy działania ($1 + 24$)'
    why: 'Otrzymujemy dodatni wyróżnik $\Delta = 25$.'
  - eq: '\Delta = 25'
    note: 'Stąd $\sqrt{\Delta} = 5$.'
    op: 'Obliczamy obu kandydatów na rozwiązania'
    why: 'Stosujemy wzory na pierwiastki równania kwadratowego.'
  - eq: 'x_1 = \frac{1 - 5}{2} = -2'
    op: 'Obliczamy drugiego kandydata'
    why: 'Bierzemy znak plus przed $\sqrt{\Delta}$.'
  - eq: 'x_2 = \frac{1 + 5}{2} = 3'
  - label: 'Krok 4 – Konfrontacja z dziedziną'
    text: 'Sprawdzamy względem $D = \mathbb{R} \setminus \{-1, 1\}$: zarówno $-2 \in D$, jak i $3 \in D$. Obie liczby przyjmujemy.'
result: 'Rozwiązaniami równania są $x = -2$ lub $x = 3$.'
```

```reveal
title: 'Zadanie 2 – Polowanie na pierwiastek obcy'
prompt: |
  Rozwiąż równanie:

  $$
  \frac{x - 1}{x + 2} = \frac{2x + 2}{3x + 6}
  $$
hint: 'Wyznacz dziedzinę ($D$). Pamiętaj, że po wymnożeniu na krzyż możesz dostać kandydata, który zeruje mianowniki – koniecznie skonfrontuj wyniki z dziedziną!'
steps:
  - label: 'Krok 1 – Dziedzina równania'
    eq: 'x + 2 \neq 0 \quad \text{oraz} \quad 3x + 6 \neq 0'
    note: 'Oba warunki dają $x \neq -2$, więc dziedzina to $D = \mathbb{R} \setminus \{-2\}$.'
    op: 'Mnożymy równanie na krzyż'
    why: 'Usuwamy ułamki, biorąc oba liczniki i oba mianowniki w nawiasy.'
  - label: 'Krok 2 – Mnożenie na krzyż'
    eq: '(x - 1)(3x + 6) = (2x + 2)(x + 2)'
    op: 'Wymnażamy nawiasy po obu stronach'
    why: 'Rozwijamy oba iloczyny, aby zebrać wyrazy podobne.'
  - label: 'Krok 3 – Rozwiązanie równania kwadratowego'
    eq: '3x^2 + 6x - 3x - 6 = 2x^2 + 4x + 2x + 4'
    op: 'Redukujemy wyrazy podobne po obu stronach'
    why: 'Upraszczamy $6x - 3x$ do $3x$ oraz $4x + 2x$ do $6x$.'
  - eq: '3x^2 + 3x - 6 = 2x^2 + 6x + 4'
    op: 'Przenosimy wszystkie wyrazy na lewą stronę'
    why: 'Odejmujemy $2x^2$, $6x$ oraz $4$ od obu stron, aby dostać zero po prawej stronie.'
  - eq: 'x^2 - 3x - 10 = 0'
    op: 'Obliczamy wyróżnik $\Delta = b^2 - 4ac$ dla $a = 1$, $b = -3$, $c = -10$'
    why: 'Szukamy wszystkich kandydatów na rozwiązania.'
  - eq: '\Delta = (-3)^2 - 4 \cdot 1 \cdot (-10)'
    op: 'Wykonujemy działania ($9 + 40$)'
    why: 'Otrzymujemy wyróżnik $\Delta = 49$.'
  - eq: '\Delta = 49'
    note: 'Stąd $\sqrt{\Delta} = 7$.'
    op: 'Wyznaczamy obu kandydatów'
    why: 'Stosujemy wzory $x_{1,2} = \frac{-b \pm \sqrt{\Delta}}{2a}$.'
  - eq: 'x_1 = \frac{3 - 7}{2} = -2'
    op: 'Obliczamy drugiego kandydata'
    why: 'Bierzemy znak plus przed $\sqrt{\Delta}$.'
  - eq: 'x_2 = \frac{3 + 7}{2} = 5'
  - label: 'Krok 4 – Konfrontacja z dziedziną D = ℝ \ {−2}'
    text: |
      - **$x_1 = -2 \notin D$ – pierwiastek obcy, odrzucamy!** Zeruje oba mianowniki.
      - **$x_2 = 5 \in D$ – przyjmujemy!** Sprawdzenie: po lewej mamy $\frac{4}{7}$, a po prawej $\frac{12}{21}$, co po skróceniu przez $3$ również daje $\frac{4}{7}$.
result: 'Jedynym rozwiązaniem równania jest $x = 5$.'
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
