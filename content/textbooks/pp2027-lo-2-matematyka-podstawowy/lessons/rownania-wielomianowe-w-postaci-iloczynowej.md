---
title: "Równania wielomianowe: kiedy iloczyn jest równy zero, wyłączanie jednomianu oraz x² − a i x³ − b"
requirements: ["II.7"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, dlaczego reguła zerowego iloczynu działa dla zera, ale zawodzi dla każdej innej liczby po prawej stronie równania,
  - rozwiążesz równania z czynnikami liniowymi oraz przez wyłączanie jednomianu przed nawias bez gubienia pierwiastka $x = 0$,
  - odróżnisz trzy przypadki równania $x^2 - a = 0$ (dla $a > 0$, $a = 0$ oraz $a < 0$),
  - rozwiążesz równanie $x^3 - b = 0$ dla dowolnej liczby całkowitej $b$, także ujemnej,
  - połączysz wszystkie typy czynników w jednym równaniu wielomianowym postaci $W(x) = 0$.
keywords: [równanie wielomianowe, postać iloczynowa, własność zerowego iloczynu, wyłączanie jednomianu, pierwiastek równania, pierwiastek trzeciego stopnia]
---

## Potwór siódmego stopnia, którego pokonasz w pamięci

Spójrz na poniższe równanie:

$$
(x - 3)(2x + 5)(x^2 - 7)(x^3 + 8) = 0
$$

Gdyby wymnożyć wszystkie nawiasy po lewej stronie, powstałby gigantyczny wielomian siódmego stopnia ($2x^7 - x^6 - \dots$), na który nie istnieje żaden uniwersalny wzór na „deltę”. A mimo to za kilka minut rozwiążesz to równanie w pół minuty, niemal bez liczenia na brudno!

Sekret tkwi w dwóch rzeczach: po lewej stronie stoi **iloczyn** (czyli mnożenie nawiasów), a po prawej stronie stoi absolutnie wyjątkowa liczba – **zero**.

## Głębokie „dlaczego?”: supermoc zera (i czemu ta sztuczka NIE działa dla piątki!)

Zagrajmy w krótką grę myślową. Wyobraź sobie, że ktoś myśli o dwóch tajnych liczbach rzeczywistych $A$ i $B$ i daje Ci jedną wskazówkę:

> „Iloczyn moich dwóch tajnych liczb $A$ i $B$ wynosi **$5$**. Jakie to liczby?”

Czy możesz powiedzieć, że $A = 5$ albo $B = 5$? Skądże! Parą liczb może być $1$ i $5$, ale równie dobrze $2$ i $2{,}5$, albo $10$ i $0{,}5$, albo $-100$ i $-0{,}05$, a nawet $\pi$ i $\frac{5}{\pi}$. Istnieje **nieskończenie wiele** par, w których **żadna** z liczb nie wynosi $5$! Dlatego z równania $(x - 1)(x + 2) = 5$ **absolutnie nie wolno** wnioskować, że $x - 1 = 5$ lub $x + 2 = 5$.

Teraz zmień w zagadce jedną jedyną rzecz – zamień $5$ na **$0$**:

> „Iloczyn moich dwóch tajnych liczb $A$ i $B$ wynosi **$0$**. Co wiesz o tych liczbach?”

Spróbuj wymyślić dwie niezerowe liczby rzeczywiste, których iloczyn dałby zero. To niemożliwe! Każda liczba różna od zera ma jakiś niezerowy rozmiar i znak ($+$ albo $-$); kiedy mnożysz dwie takie liczby, ich iloczyn też ma niezerowy rozmiar. Jedynym sposobem, aby iloczyn wyzerował się do zera, jest to, że **co najmniej jeden z czynników sam jest zerem**:

$$
A \cdot B = 0 \iff A = 0 \quad \text{lub} \quad B = 0
$$

To najważniejsze narzędzie w rozwiązywaniu równań wyższych stopni. Dzięki niemu jedno skomplikowane równanie rozpada się na kilka krótkich równań, które rozwiązujesz osobno, a na koniec **zbierasz wszystkie rozwiązania razem** (spójnik „lub” oznacza sumę zbiorów rozwiązań).

```callout
kind: definicja
title: Własność zerowego iloczynu
text: |
  Iloczyn dowolnej liczby czynników rzeczywistych jest równy zero **wtedy i tylko wtedy**, gdy co najmniej jeden z tych czynników jest równy zero:

  $$
  C_1 \cdot C_2 \cdot \ldots \cdot C_k = 0 \iff C_1 = 0 \text{ lub } C_2 = 0 \text{ lub } \dots \text{ lub } C_k = 0
  $$

  **Warunek konieczny:** po prawej stronie równania **musi stać zero**, a po lewej stronie **czysty iloczyn** (żadnego luźnego dodawania ani odejmowania poza nawiasami!).
```

### Rozgrzewka: czynniki liniowe i stała przed nawiasami

```scene
model: matematyka/iloczyn-rowny-zero-i-dziedzina
title: Każdy czynnik osobno, wszystkie razem na osi
caption: 'Czynniki odsłaniasz po kolei (przycisk „Dalej” albo klik w wiersz). Rozwiązania każdego czynnika spadają na wspólną oś.'
height: 440
params: { tryb: czynniki, rownanie: liniowe, etap: 0 }
controls:
  - id: rownanie
    label: Równanie
    type: choice
    value: liniowe
    options: [{ value: liniowe, label: "−4(x − 3)(2x + 5)(7 − x)" }, { value: x4-9x2, label: "x⁴ − 9x²" }]
  - { id: etap, label: Odsłonięte czynniki, type: slider, min: 0, max: 4, step: 1, value: 0 }
steps:
  - title: Iloczyn równy zero
    text: 'Cztery czynniki: liczba $-4$ i trzy nawiasy. Iloczyn może być zerem tylko wtedy, gdy zerem jest któryś czynnik.'
    focus: rownanie
    state: { rownanie: liniowe, etap: 0 }
  - title: Stała nic nie daje
    text: '$-4$ nigdy nie jest zerem, więc nie dokłada żadnego rozwiązania.'
    focus: czynniki
    state: { rownanie: liniowe, etap: 1 }
  - title: Trzy małe równania
    text: 'Każdy nawias osobno: $x = 3$, $x = -\frac{5}{2}$, $x = 7$. Spójnik „lub” zbiera je na jednej osi.'
    focus: pierwiastki
    state: { rownanie: liniowe, etap: 4 }
  - title: 'x⁴ − 9x² = 0 – najpierw wyłącz x²'
    text: 'Po wyłączeniu $x^2$ pierwszy czynnik daje $x = 0$. Ten pierwiastek znika, gdy ktoś podzieli równanie przez $x^2$.'
    focus: czynniki
    state: { rownanie: x4-9x2, etap: 1 }
  - title: Trzy rozwiązania, nie dwa
    text: 'Drugi czynnik $x^2 - 9 = 0$ daje $-3$ i $3$. Razem z zerem: $x \in \{-3, 0, 3\}$.'
    focus: rozwiazanie
    state: { rownanie: x4-9x2, etap: 2 }
parts:
  - id: rownanie
    name: Równanie
    text: 'Po lewej czysty iloczyn, po prawej zero – tylko wtedy wolno rozbić równanie na czynniki.'
  - id: czynniki
    name: Czynniki
    text: 'Każdy czynnik przyrównujemy do zera osobno. Kliknij wiersz, żeby go odsłonić.'
  - id: os
    name: Wspólna oś
    text: 'Rozwiązania wszystkich czynników lądują na jednej osi – „lub” to suma zbiorów.'
  - id: pierwiastki
    name: Rozwiązania
    text: 'Każda liczba, która zeruje choć jeden czynnik, zeruje cały iloczyn.'
  - id: rozwiazanie
    name: Zbiór rozwiązań
    text: 'Wszystkie znalezione liczby razem, w kolejności rosnącej.'
  - id: przyciski
    name: Przyciski
    text: '„Dalej” odsłania kolejny czynnik.'
```

Zobacz, jak błyskawicznie działa ta reguła dla czynników pierwszego stopnia (liniowych):

```derivation
title: 'Przykład 1 – Rozwiązanie równania −4(x − 3)(2x + 5)(7 − x) = 0'
steps:
  - label: 'Krok 1 – Usunięcie niezerowej stałej'
    eq: '-4(x - 3)(2x + 5)(7 - x) = 0'
    op: 'Dzielimy obie strony przez stałą $-4$'
    why: 'Liczba $-4$ jest różna od zera, więc nigdy nie wyzeruje iloczynu. Podzielenie przez niezerową stałą upraszcza równanie bez utraty rozwiązań.'
  - eq: '(x - 3)(2x + 5)(7 - x) = 0'
    op: 'Stosujemy własność zerowego iloczynu'
    why: 'Po lewej stronie mamy czysty iloczyn, a po prawej zero, więc przyrównujemy każdy nawias osobno do zera.'
  - label: 'Krok 2 – Rozwiązanie pierwszego czynnika'
    eq: 'x - 3 = 0'
    op: 'Dodajemy $3$ do obu stron'
    why: 'Izolujemy niewiadomą $x$.'
  - eq: 'x = 3'
  - label: 'Krok 3 – Rozwiązanie drugiego czynnika'
    eq: '2x + 5 = 0'
    op: 'Odejmujemy $5$ od obu stron'
    why: 'Przenosimy wyraz wolny na prawą stronę równania.'
  - eq: '2x = -5'
    op: 'Dzielimy obie strony przez $2$'
    why: 'Wyznaczamy samą niewiadomą $x$.'
  - eq: 'x = -\frac{5}{2}'
  - label: 'Krok 4 – Rozwiązanie trzeciego czynnika'
    eq: '7 - x = 0'
    op: 'Dodajemy $x$ do obu stron'
    why: 'Otrzymujemy wprost trzecie rozwiązanie równania.'
  - eq: 'x = 7'
result: 'Zbieramy wszystkie pierwiastki ze wszystkich czynników: $x \in \left\{-\frac{5}{2},\; 3,\; 7\right\}$.'
```

## Śmiertelna pułapka: wyłączanie jednomianu zamiast dzielenia przez x!

A co zrobić, gdy równanie **nie jest** jeszcze zapisane jako iloczyn, na przykład:

$$
x^4 - 9x^2 = 0
$$

W tym miejscu wielu uczniów wpada w najsłynniejszą pułapkę algebry szkolnej. Kusi, żeby przenieść $9x^2$ na prawą stronę ($x^4 = 9x^2$) i **podzielić obie strony przez $x^2$**, dostając $x^2 = 9$, czyli tylko $x = -3$ i $x = 3$.

**STOP! Co właśnie poszło nie tak?** Podstaw $x = 0$ do oryginalnego równania:

$$
0^4 - 9 \cdot 0^2 = 0
$$

Liczba $0$ **jest pełnoprawnym rozwiązaniem**, a dzieląc równanie przez $x^2$, po cichu je zamordowaliśmy! Dlaczego? Bo nie wolno dzielić przez zero – dzieląc przez $x^2$, nieświadomie zakładamy, że $x^2 \neq 0$, czyli wyrzucamy $x = 0$ ze zbioru możliwych odpowiedzi.

**Żelazna zasada:** nigdy nie dziel równania przez wyrażenie zawierające niewiadomą! Zamiast tego przenieś wszystko na jedną stronę i **wyłącz największy wspólny jednomian przed nawias**.

```derivation
title: 'Przykład 2 – Rozwiązanie równania x⁴ − 9x² = 0 przez wyłączenie jednomianu'
intro: 'Prawa strona jest już wyzerowana. Gdyby równanie miało postać $x^4 = 9x^2$, najpierw przenosimy $9x^2$ na lewą stronę ze zmianą znaku.'
steps:
  - label: 'Krok 1 – Wyłączenie wspólnego jednomianu'
    eq: 'x^4 - 9x^2 = 0'
    op: 'Wyłączamy największy wspólny jednomian $x^2$ przed nawias'
    why: 'Oba wyrazy dzielą się przez $x^2$ (sprawdzenie: $x^2 \cdot x^2 = x^4$ oraz $x^2 \cdot (-9) = -9x^2$). Zamiast dzielić przez $x^2$, zamieniamy różnicę na iloczyn i nie gubimy $x = 0$.'
  - eq: 'x^2(x^2 - 9) = 0'
    op: 'Rozbijamy iloczyn z własności zerowego iloczynu'
    why: 'Iloczyn jest równy zero wtedy i tylko wtedy, gdy co najmniej jeden z jego czynników jest równy zero.'
  - label: 'Krok 2 – Pierwszy czynnik'
    eq: 'x^2 = 0'
    op: 'Wyznaczamy pierwiastek'
    why: 'Jedyną liczbą rzeczywistą, której kwadrat wynosi zero, jest $0$.'
  - eq: 'x = 0'
  - label: 'Krok 3 – Drugi czynnik'
    eq: 'x^2 - 9 = 0'
    op: 'Dodajemy $9$ do obu stron równania'
    why: 'Sprowadzamy czynnik do postaci $x^2 = a$.'
  - eq: 'x^2 = 9'
    op: 'Wyznaczamy obie liczby o kwadracie równym $9$'
    why: 'Zarówno $3^2 = 9$, jak i $(-3)^2 = 9$, więc dostajemy dwa rozwiązania przeciwne.'
  - eq: 'x = -3 \quad \text{lub} \quad x = 3'
result: 'Równanie ma dokładnie **trzy** rozwiązania: $x \in \{-3,\; 0,\; 3\}$. Żaden pierwiastek nie uciekł!'
```

## Czynnik x² − a = 0: trzy oblicza kwadratu

```scene
model: matematyka/iloczyn-rowny-zero-i-dziedzina
title: 'x² = a: ile razy prosta spotka parabolę?'
caption: 'Rozwiązania równania x² = a to miejsca, w których pozioma prosta y = a przecina parabolę y = x². Przesuwaj suwak a.'
height: 440
params: { tryb: potega, stopien: 2, a: 9 }
controls:
  - { id: a, label: a, type: slider, min: -10, max: 27, step: 1, value: 9 }
steps:
  - title: a > 0 – dwa punkty
    text: 'Prosta $y = 9$ przecina parabolę dwa razy: $x = -3$ i $x = 3$, bo $(-3)^2 = 3^2 = 9$.'
    focus: przeciecia
    state: { tryb: potega, stopien: 2, a: 9 }
  - title: Liczba, która nie jest kwadratem
    text: 'Dla $a = 5$ nadal dwa punkty: $x = -\sqrt{5}$ i $x = \sqrt{5} \approx 2{,}24$ – liczby niewymierne.'
    focus: przeciecia
    state: { tryb: potega, stopien: 2, a: 5 }
  - title: a = 0 – jeden punkt
    text: 'Prosta $y = 0$ dotyka paraboli tylko w wierzchołku: $x^2 = 0$ tylko dla $x = 0$.'
    focus: przeciecia
    state: { tryb: potega, stopien: 2, a: 0 }
  - title: a < 0 – ani jednego
    text: '$x^2 + 4 = 0$, czyli $x^2 = -4$: prosta biegnie pod parabolą, bo kwadrat nigdy nie jest ujemny.'
    focus: prosta
    state: { tryb: potega, stopien: 2, a: -4 }
parts:
  - id: wykres
    name: Wykres potęgi
    text: 'Lewa strona równania jako funkcja.'
  - id: prosta
    name: Prawa strona
    text: 'Pozioma prosta na wysokości prawej strony.'
  - id: przeciecia
    name: Punkty przecięcia
    text: 'Każde przecięcie to jedno rozwiązanie – pierwsza współrzędna punktu.'
  - id: rozwiazanie
    name: Rozwiązania
    text: 'Zapis rozwiązań i ich liczba.'
```

W naszym równaniu pojawił się czynnik postaci $x^2 - a = 0$ (gdzie $a$ jest liczbą całkowitą, choć cała zasada działa dla dowolnej liczby rzeczywistej $a$). Przerzucając $a$ na prawą stronę, pytamy po prostu:

$$
x^2 = a
$$

**Co tu się naprawdę dzieje?** Kwadrat $x^2 = x \cdot x$ mnoży liczbę przez samą siebie:
- liczba dodatnia razy dodatnia daje wynik dodatni ($3 \cdot 3 = 9$),
- liczba ujemna razy ujemna **też** daje wynik dodatni ($(-3) \cdot (-3) = 9$),
- zero razy zero daje zero ($0 \cdot 0 = 0$).

W zbiorze liczb rzeczywistych $x^2$ jest **zawsze nieujemne** ($x^2 \ge 0$). Dlatego liczba rozwiązań równania $x^2 - a = 0$ zależy wyłącznie od znaku liczby $a$:

| przypadek | jak wygląda czynnik | równanie $x^2 = a$ | rozwiązania rzeczywiste | przykłady |
|---|---|---|---|---|
| **$a > 0$** | znak **minus** w nawiasie ($x^2 - 9$, $x^2 - 5$) | $x^2$ równe liczbie dodatniej | **dwa** rozwiązania: $x = -\sqrt{a}$ lub $x = \sqrt{a}$ | $x^2 - 9 = 0 \iff x = -3 \text{ lub } x = 3$; $x^2 - 5 = 0 \iff x = -\sqrt{5} \text{ lub } x = \sqrt{5}$ |
| **$a = 0$** | samo $x^2$ | $x^2 = 0$ | **jedno** rozwiązanie: $x = 0$ | $x^2 = 0 \iff x = 0$ |
| **$a < 0$** | znak **plus** w nawiasie ($x^2 + 4$, $x^2 + 1$) | $x^2$ równe liczbie ujemnej | **brak** rozwiązań rzeczywistych ($\emptyset$) | $x^2 + 4 = 0 \iff x^2 = -4$ (sprzeczność!) |

Zwróć uwagę na przykład $x^2 - 5 = 0$: liczba $a = 5$ nie jest kwadratem liczby całkowitej, ale wciąż jest dodatnia! Rozwiązaniami są dwie liczby niewymierne: $x = -\sqrt{5}$ oraz $x = \sqrt{5}$ (można to też zobaczyć ze wzoru na różnicę kwadratów, który daje postać iloczynową $(x - \sqrt{5})(x + \sqrt{5}) = 0$).

```callout
kind: uwaga
title: Jeden „pusty” nawias NIE zeruje reszty rozwiązań!
text: |
  Bardzo częsty błąd: uczeń widzi równanie $(x - 3)(x^2 + 4) = 0$, dochodzi do czynnika $x^2 + 4 = 0$, widzi sprzeczność i pisze: „całe równanie nie ma rozwiązań”.

  **To nieprawda!** Między czynnikami stoi spójnik **LUB**:

  $$
  x - 3 = 0 \quad \text{lub} \quad x^2 + 4 = 0
  $$

  Czynnik $x^2 + 4$ rzeczywiście nigdy nie będzie zerem (jest zawsze większy lub równy $4$), więc nie dorzuca żadnych rozwiązań do worka. Ale pierwszy czynnik $x - 3$ zeruje się dla $x = 3$ – po podstawieniu pierwszy nawias daje $0$, a cały iloczyn to $0 \cdot 13$, czyli $0$! Zatem równanie ma **jedno rozwiązanie: $x = 3$**.
```

## Czynnik x³ − b = 0: dlaczego trzecia potęga ZAWSZE daje jedno rozwiązanie?

```scene
model: matematyka/iloczyn-rowny-zero-i-dziedzina
title: 'x³ = b: zawsze dokładnie jeden punkt'
caption: 'Wykres y = x³ rośnie od −∞ do +∞, więc każdą poziomą prostą y = b przecina dokładnie raz. Przesuwaj suwak b.'
height: 440
params: { tryb: potega, stopien: 3, a: 27 }
controls:
  - { id: a, label: b, type: slider, min: -27, max: 27, step: 1, value: 27 }
steps:
  - title: b = 27
    text: 'Jedno przecięcie: $x = 3$. Liczba $-3$ nie pasuje, bo $(-3)^3 = -27$.'
    focus: przeciecia
    state: { tryb: potega, stopien: 3, a: 27 }
  - title: b < 0 też ma rozwiązanie
    text: '$x^3 + 8 = 0$, czyli $x^3 = -8$: prosta pod osią i tak przecina wykres – w $x = -2$. Trzeci minus zostaje.'
    focus: przeciecia
    state: { tryb: potega, stopien: 3, a: -8 }
  - title: Liczba, która nie jest sześcianem
    text: 'Dla $b = 5$ rozwiązaniem jest $\sqrt[3]{5} \approx 1{,}71$ – jedno, bez żadnego „$\pm$”.'
    focus: rozwiazanie
    state: { tryb: potega, stopien: 3, a: 5 }
parts:
  - id: wykres
    name: Wykres potęgi
    text: 'Lewa strona równania jako funkcja.'
  - id: prosta
    name: Prawa strona
    text: 'Pozioma prosta na wysokości prawej strony.'
  - id: przeciecia
    name: Punkty przecięcia
    text: 'Każde przecięcie to jedno rozwiązanie – pierwsza współrzędna punktu.'
  - id: rozwiazanie
    name: Rozwiązania
    text: 'Zapis rozwiązań i ich liczba.'
```

Teraz podnieśmy stawkę do trzeciej potęgi: $x^3 - b = 0$, czyli:

$$
x^3 = b
$$

gdzie $b$ jest dowolną liczbą całkowitą (a właściwie dowolną liczbą rzeczywistą). Czy tu też znak plusa w nawiasie (na przykład $x^3 + 8 = 0$) oznacza brak rozwiązań? **Zdecydowanie NIE!**

### Głębokie „dlaczego?”: potęga nieparzysta zachowuje znak!

Przy drugiej potędze dwa minusy znosiły się nawzajem ($(-2) \cdot (-2) = +4$). Przy **trzeciej potędze** mamy **trzy** czynniki: dwa pierwsze dają wynik dodatni ($+4$), a trzeci czynnik ujemny z powrotem odwraca znak:

$$
(-2)^3 = (+4) \cdot (-2)
$$

$$
(-2)^3 = -8
$$

Trzeci minus zostaje! Zobacz, co to oznacza dla wszystkich liczb rzeczywistych:
- liczba dodatnia podniesiona do sześcianu daje liczbę **dodatnią** ($2^3 = 8$),
- zero do sześcianu daje **zero** ($0^3 = 0$),
- liczba ujemna do sześcianu daje liczbę **ujemną** ($(-2)^3 = -8$).

Ponadto im większą liczbę $x$ wstawisz, tym większa jest wartość $x^3$ – wartości $x^3$ ściśle rosną od $-\infty$ do $+\infty$ i każdą możliwą liczbę $b$ mijają dokładnie **jeden raz**. Dlatego dla **KAŻDEJ** liczby rzeczywistej $b$ równanie $x^3 - b = 0$ (czyli $x^3 = b$) ma **dokładnie jedno** rozwiązanie rzeczywiste:

$$
x = \sqrt[3]{b}
$$

Zobacz cztery kluczowe przykłady (zwróć szczególną uwagę na brak znaku „$\pm$”!):

| Równanie | Po przeniesieniu stałej | Pierwiastek trzeciego stopnia | Wynik i uwaga |
| :--- | :--- | :--- | :--- |
| $x^3 - 27 = 0$ | $x^3 = 27$ | $x = \sqrt[3]{27}$ | $x = 3$ (nie $-3$, bo $(-3)^3 = -27$) |
| $x^3 + 8 = 0$ | $x^3 = -8$ | $x = \sqrt[3]{-8}$ | $x = -2$ (bo $(-2)^3 = -8$) |
| $x^3 - 5 = 0$ | $x^3 = 5$ | $x = \sqrt[3]{5}$ | $x = \sqrt[3]{5}$ (liczba niewymierna dodatnia) |
| $x^3 + 10 = 0$ | $x^3 = -10$ | $x = \sqrt[3]{-10}$ | $x = -\sqrt[3]{10}$ (minus można wyłączyć przed pierwiastek) |

Porównaj w jednym miejscu różnicę między potęgą parzystą a nieparzystą:

```text
  x^2 = a (parzysta potega)          |  x^3 = b (nieparzysta potega)
-------------------------------------+-------------------------------------
  a > 0  -->  2 rozwiazania (+ / -)  |  b > 0  -->  1 rozwiazanie (+)
  a = 0  -->  1 rozwiazanie (0)      |  b = 0  -->  1 rozwiazanie (0)
  a < 0  -->  0 rozwiazan (brak!)    |  b < 0  -->  1 rozwiazanie (-)
```

## Wszystko razem – pełny przykład krok po kroku

Rozwiążmy równanie, które łączy wszystkie poznane elementy naraz:

$$
-2x^3(3x - 6)(x^2 - 7)(x^2 + 9)(x^3 + 27) = 0
$$

```scene
model: matematyka/iloczyn-rowny-zero-i-dziedzina
title: Sześć czynników, pięć rozwiązań
caption: 'Odsłaniaj czynniki przyciskiem „Dalej” albo kliknięciem w wiersz. Czynnik bez rozwiązań nie kasuje pozostałych.'
height: 440
params: { tryb: czynniki, rownanie: wszystko, etap: 0 }
controls:
  - { id: etap, label: Odsłonięte czynniki, type: slider, min: 0, max: 6, step: 1, value: 0 }
steps:
  - title: Czysty iloczyn i zero
    text: 'Stała, jednomian, czynnik liniowy, dwa kwadratowe i sześcienny – każdy sprawdzamy osobno.'
    focus: rownanie
    state: { etap: 0 }
  - title: Stała, x³ i 3x − 6
    text: '$-2$ nie daje nic, $x^3 = 0$ daje $0$, $3x - 6 = 0$ daje $2$.'
    focus: czynniki
    state: { etap: 3 }
  - title: Dwa czynniki kwadratowe
    text: '$x^2 = 7$ daje $\pm\sqrt{7}$, a $x^2 = -9$ – nic. Pusty czynnik po prostu nie dokłada liczb.'
    focus: czynniki
    state: { etap: 5 }
  - title: Sześcian i zbiór rozwiązań
    text: '$x^3 = -27$ daje $-3$. Razem pięć liczb: $\{-3, -\sqrt{7}, 0, 2, \sqrt{7}\}$.'
    focus: rozwiazanie
    state: { etap: 6 }
parts:
  - id: rownanie
    name: Równanie
    text: 'Po lewej czysty iloczyn, po prawej zero – tylko wtedy wolno rozbić równanie na czynniki.'
  - id: czynniki
    name: Czynniki
    text: 'Każdy czynnik przyrównujemy do zera osobno. Kliknij wiersz, żeby go odsłonić.'
  - id: os
    name: Wspólna oś
    text: 'Rozwiązania wszystkich czynników lądują na jednej osi – „lub” to suma zbiorów.'
  - id: pierwiastki
    name: Rozwiązania
    text: 'Każda liczba, która zeruje choć jeden czynnik, zeruje cały iloczyn.'
  - id: rozwiazanie
    name: Zbiór rozwiązań
    text: 'Wszystkie znalezione liczby razem, w kolejności rosnącej.'
  - id: przyciski
    name: Przyciski
    text: '„Dalej” odsłania kolejny czynnik.'
```

```derivation
title: 'Przykład 3 – Równanie łączące wszystkie typy czynników'
intro: 'Po prawej stronie mamy zero, a po lewej czysty iloczyn – możemy rozbić równanie na osobne czynniki (stała $-2 \neq 0$ nie daje rozwiązania).'
steps:
  - label: 'Równanie wyjściowe'
    eq: '-2x^3(3x - 6)(x^2 - 7)(x^2 + 9)(x^3 + 27) = 0'
    op: 'Dzielimy przez $-2$ i przyrównujemy każdy czynnik z niewiadomą do zera'
    why: 'Z własności zerowego iloczynu wystarczy wyznaczyć pierwiastki każdego czynnika osobno, a następnie zsumować ich zbiory rozwiązań.'
  - label: 'Czynnik 1 – Jednomian'
    eq: 'x^3 = 0'
    op: 'Wyznaczamy pierwiastek'
    why: 'Jedyną liczbą, której dodatnia potęga naturalna daje zero, jest $0$.'
  - eq: 'x = 0'
  - label: 'Czynnik 2 – Nawias liniowy'
    eq: '3x - 6 = 0'
    op: 'Dodajemy $6$ do obu stron'
    why: 'Przenosimy wyraz wolny na prawą stronę.'
  - eq: '3x = 6'
    op: 'Dzielimy obie strony przez $3$'
    why: 'Otrzymujemy rozwiązanie czynnika liniowego.'
  - eq: 'x = 2'
  - label: 'Czynnik 3 – Kwadratowy z minusem'
    eq: 'x^2 - 7 = 0'
    op: 'Dodajemy $7$ do obu stron'
    why: 'Sprowadzamy równanie do postaci $x^2 = a$ z dodatnią liczbą $a = 7$.'
  - eq: 'x^2 = 7'
    op: 'Wyznaczamy oba pierwiastki kwadratowe'
    why: 'Ponieważ $7 > 0$, równanie ma dwa przeciwne rozwiązania niewymierne.'
  - eq: 'x = -\sqrt{7} \quad \text{lub} \quad x = \sqrt{7}'
  - label: 'Czynnik 4 – Kwadratowy z plusem'
    eq: 'x^2 + 9 = 0'
    op: 'Odejmujemy $9$ od obu stron'
    why: 'Sprawdzamy znak liczby po prawej stronie.'
  - eq: 'x^2 = -9'
    note: 'Sprzeczność w zbiorze $\mathbb{R}$ ($x^2 \ge 0$). Ten nawias nie dorzuca żadnych rozwiązań – po prostu go pomijamy.'
  - label: 'Czynnik 5 – Sześcienny'
    eq: 'x^3 + 27 = 0'
    op: 'Odejmujemy $27$ od obu stron'
    why: 'Sprowadzamy równanie do postaci $x^3 = b$.'
  - eq: 'x^3 = -27'
    op: 'Wyciągamy pierwiastek trzeciego stopnia'
    why: 'Potęga nieparzysta zachowuje znak ujemny: $(-3)^3 = -27$, więc istnieje dokładnie jedno rozwiązanie.'
  - eq: 'x = \sqrt[3]{-27}'
    op: 'Obliczamy wartość pierwiastka'
    why: 'Pierwiastek trzeciego stopnia z $-27$ wynosi $-3$.'
  - eq: 'x = -3'
result: 'Zbieramy wszystkie pięć otrzymanych liczb w kolejności rosnącej: $x \in \left\{-3,\; -\sqrt{7},\; 0,\; 2,\; \sqrt{7}\right\}$. Równanie stopnia $11$ rozwiązane bez bólu!'
```

## Poćwicz samodzielnie

```reveal
title: 'Zadanie 1 – Wyłączanie jednomianu prowadzące do sześcianu'
prompt: |
  Rozwiąż równanie:

  $$
  3x^4 - 24x = 0
  $$
hint: 'Nie dziel przez $x$! Zauważ, że oba składniki dzielą się przez $3x$. Wyłącz $3x$ przed nawias, a w środku pojawi się znajome wyrażenie trzeciego stopnia.'
steps:
  - label: 'Krok 1 – Wyłączenie wspólnego jednomianu'
    eq: '3x^4 - 24x = 0'
    op: 'Wyłączamy największy wspólny jednomian $3x$ przed nawias'
    why: 'Nie wolno dzielić przez $x$, bo zgubilibyśmy rozwiązanie $x = 0$. Wyłączenie $3x$ tworzy czysty iloczyn z zerem po prawej stronie.'
  - eq: '3x(x^3 - 8) = 0'
    op: 'Stosujemy własność zerowego iloczynu'
    why: 'Iloczyn zeruje się wtedy i tylko wtedy, gdy $3x = 0$ lub $x^3 - 8 = 0$.'
  - label: 'Krok 2 – Pierwszy czynnik'
    eq: '3x = 0'
    op: 'Dzielimy obie strony przez $3$'
    why: 'Wyznaczamy pierwiastek z wyłączonego jednomianu.'
  - eq: 'x = 0'
  - label: 'Krok 3 – Drugi czynnik'
    eq: 'x^3 - 8 = 0'
    op: 'Dodajemy $8$ do obu stron'
    why: 'Sprowadzamy czynnik sześcienny do postaci $x^3 = b$.'
  - eq: 'x^3 = 8'
    op: 'Wyciągamy pierwiastek trzeciego stopnia'
    why: 'Dla trzeciej potęgi istnieje dokładnie jedno rozwiązanie rzeczywiste ($2^3 = 8$; liczba $-2$ nie spełnia równania, bo $(-2)^3 = -8$).'
  - eq: 'x = \sqrt[3]{8}'
    op: 'Obliczamy wartość pierwiastka'
    why: 'Jedynym pierwiastkiem tego czynnika jest $2$.'
  - eq: 'x = 2'
result: 'Rozwiązaniami równania są $x = 0$ lub $x = 2$, czyli $x \in \{0,\; 2\}$. (Uwaga: liczba $-2$ nie jest rozwiązaniem, bo po podstawieniu lewa strona wynosi $96 \neq 0$.)'
```

```reveal
title: 'Zadanie 2 – Iloczyn trzech typów czynników'
prompt: |
  Rozwiąż równanie. Jeśli w wyniku pojawia się pierwiastek, wyłącz czynnik przed znak pierwiastka:

  $$
  (x^2 - 12)(x^2 + 1)(x^3 + 1) = 0
  $$
hint: 'Rozbij iloczyn na trzy osobne równania. Pamiętaj, że $\sqrt{12} = \sqrt{4 \cdot 3} = 2\sqrt{3}$, oraz uważaj na znak w czynniku $x^2 + 1$ kontra $x^3 + 1$.'
steps:
  - label: 'Czynnik 1 – Równanie kwadratowe z minusem'
    eq: 'x^2 - 12 = 0'
    op: 'Dodajemy $12$ do obu stron'
    why: 'Liczba $12$ jest dodatnia, więc ten czynnik da dwa rozwiązania przeciwne.'
  - eq: 'x^2 = 12'
    op: 'Wyznaczamy oba pierwiastki kwadratowe'
    why: 'Bierzemy zarówno pierwiastek dodatni, jak i ujemny.'
  - eq: 'x = -\sqrt{12} \quad \text{lub} \quad x = \sqrt{12}'
    op: 'Wyłączamy czynnik przed znak pierwiastka'
    why: 'Ponieważ $12 = 4 \cdot 3$ oraz $\sqrt{4} = 2$, mamy $\sqrt{12} = 2\sqrt{3}$.'
  - eq: 'x = -2\sqrt{3} \quad \text{lub} \quad x = 2\sqrt{3}'
  - label: 'Czynnik 2 – Równanie kwadratowe z plusem'
    eq: 'x^2 + 1 = 0'
    op: 'Odejmujemy $1$ od obu stron'
    why: 'Sprawdzamy, czy kwadrat liczby rzeczywistej może być ujemny.'
  - eq: 'x^2 = -1'
    note: 'Brak rozwiązań rzeczywistych – pomijamy ten czynnik, zachowując rozwiązania z pozostałych.'
  - label: 'Czynnik 3 – Równanie sześcienne'
    eq: 'x^3 + 1 = 0'
    op: 'Odejmujemy $1$ od obu stron'
    why: 'Sprowadzamy czynnik do postaci $x^3 = b$.'
  - eq: 'x^3 = -1'
    op: 'Wyciągamy pierwiastek trzeciego stopnia'
    why: 'Nieparzysta potęga zachowuje znak minus: $(-1)^3 = -1$.'
  - eq: 'x = -1'
result: 'Zbiór wszystkich rozwiązań rzeczywistych to $x \in \{-2\sqrt{3},\; -1,\; 2\sqrt{3}\}$.'
```

## Dopasuj czynnik do jego rozwiązań

```match
title: Połącz równanie czynnikowe z jego zbiorem rozwiązań rzeczywistych
pairs:
  - { left: '$x^2 - 9 = 0$', right: '$x \in \{-3, 3\}$ (dwa rozwiązania)' }
  - { left: '$x^2 + 9 = 0$', right: 'brak rozwiązań rzeczywistych ($\emptyset$)' }
  - { left: '$x^3 + 8 = 0$', right: '$x = -2$ (jedno rozwiązanie ujemne)' }
  - { left: '$x^3 - 8 = 0$', right: '$x = 2$ (jedno rozwiązanie dodatnie)' }
  - { left: '$x^4 = 0$', right: '$x = 0$ (jedno rozwiązanie równe zero)' }
```

## Sprawdź się

```quiz
title: Równania wielomianowe – sprawdzian zrozumienia
questions:
  - question: 'Uczeń rozwiązywał równanie $x^3 = 4x$, dzieląc obie strony przez $x$, i otrzymał $x^2 = 4$, czyli $x = -2$ lub $x = 2$. Co poszło nie tak?'
    options:
      - text: 'Wszystko jest dobrze – to pełny zbiór rozwiązań.'
        feedback: 'Sprawdź $x = 0$ w oryginalnym równaniu: $0^3 = 4 \cdot 0$, czyli $0 = 0$! Został zgubiony jeden pierwiastek.'
      - text: 'Dzielenie przez $x$ było niedozwolone dla $x = 0$, przez co zgubiono rozwiązanie $x = 0$.'
        correct: true
      - text: 'Należało podzielić przez $x^2$, żeby od razu dostać równanie liniowe.'
        feedback: 'Dzielenie przez jakąkolwiek potęgę niewiadomej $x$ grozi dzieleniem przez zero i gubieniem rozwiązań.'
      - text: 'Równanie $x^2 = 4$ ma tylko jedno rozwiązanie $x = 2$.'
        feedback: 'Równanie $x^2 = 4$ ma dwa rozwiązania ($-2$ i $2$), ale błąd nastąpił wcześniej – przy dzieleniu przez $x$.'
    explanation: |
      Poprawna metoda to przeniesienie wszystkich wyrazów na jedną stronę i wyłączenie jednomianu $x$ przed nawias:

      $$
      x^3 - 4x = 0
      $$

      $$
      x(x^2 - 4) = 0
      $$

      Stąd otrzymujemy trzy rozwiązania: $x \in \{-2, 0, 2\}$.
  - question: 'Dlaczego z równania $(x - 2)(x + 5) = 6$ NIE wolno wnioskować, że $x - 2 = 6$ lub $x + 5 = 6$?'
    options:
      - text: 'Bo wynik $6$ można uzyskać mnożąc nieskończenie wiele innych par liczb (np. $2 \cdot 3$ albo $1{,}5 \cdot 4$), w których żaden czynnik nie wynosi $6$.'
        correct: true
      - text: 'Bo własność iloczynu działa tylko wtedy, gdy nawiasy mają znak plus.'
        feedback: 'Znaki w nawiasach nie mają znaczenia – kluczowa jest liczba po prawej stronie równania.'
      - text: 'Bo w pierwszym nawiasie stoi $x - 2$, a w drugim $x + 5$, więc są to różne wyrażenia.'
        feedback: 'W równaniu $(x - 2)(x + 5) = 0$ nawiasy też są różne, a rozbicie działa bezbłędnie!'
      - text: 'Wolno tak wnioskować – wystarczy potem sprawdzić, czy wyniki są dodatnie.'
        feedback: 'Dla $x = 8$ (z równania $x - 2 = 6$) lewa strona wynosi $6 \cdot 13$, czyli $78$, a nie $6$!'
    explanation: 'Reguła rozbijania iloczynu na osobne równania działa wyłącznie dla zera po prawej stronie. Gdy po prawej stoi $6$, trzeba wymnożyć nawiasy, przenieść $6$ na lewą stronę i dopiero wtedy rozwiązywać równanie kwadratowe.'
  - question: 'Ile różnych rozwiązań rzeczywistych ma równanie $5x^2(x^2 + 16)(x^2 - 3)(x^3 + 64) = 0$?'
    options:
      - text: '$0$, ponieważ czynnik $x^2 + 16 = 0$ nie ma rozwiązań.'
        feedback: 'Pamiętaj o spójniku LUB! Czynnik $x^2 + 16$ nie daje rozwiązań, ale pozostałe czynniki jak najbardziej się zerują.'
      - text: '$3$'
        feedback: 'Policz uważnie wszystkie czynniki: $x^2 = 0$ daje $1$ rozwiązanie, $x^2 - 3 = 0$ daje $2$ rozwiązania, a $x^3 + 64 = 0$ daje jeszcze $1$ rozwiązanie.'
      - text: '$4$'
        correct: true
      - text: '$5$'
        feedback: 'Sprawdź, czy nie policzono dwóch rozwiązań dla $x^3 + 64 = 0$ albo dla $x^2 = 0$. Trzecia potęga daje tylko $x = -4$, a $x^2 = 0$ tylko $x = 0$.'
    explanation: 'Kolejne czynniki dają: $x = 0$ (z $5x^2 = 0$), brak rozwiązań (z $x^2 + 16 = 0$), dwa rozwiązania $x = -\sqrt{3}$ oraz $x = \sqrt{3}$ (z $x^2 - 3 = 0$) i jedno rozwiązanie $x = -4$ (z $x^3 + 64 = 0$). Łącznie dokładnie $4$ różne rozwiązania: $\{-4, -\sqrt{3}, 0, \sqrt{3}\}$.'
  - question: 'Który zbiór zawiera wszystkie rozwiązania rzeczywiste równania $2x^5 + 16x^2 = 0$?'
    options:
      - text: '$\{-2\}$'
        feedback: 'Zgubiono pierwiastek $x = 0$ pochodzący z wyłączonego jednomianu $2x^2$!'
      - text: '$\{-2, 0, 2\}$'
        feedback: 'Dla $x = 2$ lewa strona wynosi $64 + 64$, czyli $128 \neq 0$. Równanie $x^3 = -8$ ma tylko jedno rozwiązanie: $x = -2$.'
      - text: '$\{-2, 0\}$'
        correct: true
      - text: '$\{0\}$'
        feedback: 'Po wyłączeniu $2x^2$ zostaje czynnik $x^3 + 8 = 0$, który ma rozwiązanie $x = -2$ (nieparzysta potęga z ujemnej liczby istnieje!).'
    explanation: |
      Wyłączamy wspólny jednomian $2x^2$ przed nawias:

      $$
      2x^2(x^3 + 8) = 0
      $$

      Z własności zerowego iloczynu rozwiązujemy dwa proste równania:

      $$
      x^2 = 0 \iff x = 0
      $$

      $$
      x^3 = -8 \iff x = -2
      $$

      Zbiór rozwiązań to $\{-2, 0\}$.
```

## Podsumowanie

- **Własność zerowego iloczynu** działa wyłącznie wtedy, gdy po lewej stronie stoi czysty iloczyn, a po prawej **zero**: $A \cdot B = 0 \iff A = 0 \text{ lub } B = 0$. Dla każdej innej liczby (np. $A \cdot B = 5$) reguła nie działa.
- **Nigdy nie dziel równania przez niewiadomą!** Przenieś wszystkie wyrazy na jedną stronę i **wyłącz największy wspólny jednomian przed nawias** – w przeciwnym razie zgubisz pierwiastek $x = 0$.
- **Czynnik $x^2 - a = 0$** (parzysta potęga) ma trzy warianty: dla $a > 0$ dwa rozwiązania ($x = \pm\sqrt{a}$), dla $a = 0$ jedno rozwiązanie ($x = 0$), a dla $a < 0$ (czyli znak plus, np. $x^2 + 4 = 0$) **brak** rozwiązań rzeczywistych.
- **Czynnik $x^3 - b = 0$** (nieparzysta potęga) ma **zawsze dokładnie jedno** rozwiązanie rzeczywiste $x = \sqrt[3]{b}$ dla każdego całkowitego $b$ – także ujemnego (np. $x^3 + 8 = 0 \iff x = -2$).
- Gdy jeden z nawiasów w iloczynie nie ma rozwiązań rzeczywistych (np. $x^2 + 9 = 0$), nie przekreśla to całego równania – rozwiązania z pozostałych czynników nadal są w pełni poprawne!
