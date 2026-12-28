---
title: "Powtórka maturalna cz. 1: liczby, logarytmy, równania, funkcje i ciągi"
requirements: ["I.7", "I.8", "I.9", "III.1", "III.4", "III.5", "V.8", "V.12", "VI.5", "VI.6"]
minutes: 45
status: szkic
goals:
  - uporządkujesz kluczowe schematy z działów algebraicznych, funkcji i ciągów przed egzaminem maturalnym,
  - rozpoznasz i ominiesz 7 najczęstszych pułapek egzaminacyjnych (dziedzina, dzielenie przez x, przesunięcie wykresu, ujemne a, procent składany i podatek od odsetek),
  - rozwiążesz samodzielnie pięć przekrojowych zadań typu maturalnego z pełnym uzasadnieniem każdego kroku,
  - zrozumiesz głębszy sens zapisów algebraicznych zamiast polegać na pamięciowym wkuwaniu regułek.
keywords: [powtórka maturalna, dziedzina równania, logarytmy, nierówność kwadratowa, przesunięcie wykresu, ciąg geometryczny, procent składany, podatek od odsetek]
---

## Dlaczego na maturze traci się punkty na zadaniach, które „się umie”?

Wyobraź sobie dwie osoby piszące ten sam arkusz maturalny. Obie znają wzór na deltę, potrafią policzyć logarytm i pamiętają wzór na $n$-ty wyraz ciągu. Mimo to jedna kończy z wynikiem $92\%$, a druga z $64\%$ – choć niemal wszystkie wzory leżą na ławce w tablicach matematycznych.

Punkty uciekają niemal zawsze w tych samych miejscach: przy pominiętej **dziedzinie** równania, przy dzieleniu równania przez $x$, przy błędnym przesunięciu wykresu albo przy źle policzonym podatku od lokaty. Ta powtórka rozbraja dokładnie te **7 pułapek** i odblokowuje pewne zdobywanie punktów w całej algebraiczno-funkcyjnej połowie egzaminu.

```recap
title: Zanim zaczniesz – lekcje źródłowe z klas II i III
prompt: Jeśli któryś z czterech filarów tej powtórki wymaga dłuższego odświeżenia, możesz w dowolnej chwili wrócić do jego pełnej lekcji.
tabs:
  - label: Logarytmy i prawa działań
    text: 'Logarytm $\log_a b$ pyta o wykładnik potęgi. Suma logarytmów o tej samej podstawie daje logarytm iloczynu, a różnica – logarytm ilorazu (przy $a > 0$, $a \neq 1$, $b > 0$).'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/prawa-dzialan-na-logarytmach
  - label: Równania wymierne i dziedzina
    text: 'W równaniu z niewiadomą w mianowniku najpierw wykluczamy wartości zerujące mianownik, a na końcu sprawdzamy, czy otrzymane wyniki należą do dziedziny.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-wymierne-i-dziedzina
  - label: Przesuwanie wykresu funkcji
    text: 'Zapis $f(x - a)$ dla $a > 0$ przesuwa wykres w prawo, a $f(x) + b$ przesuwa go w górę. Przy nierówności kwadratowej zawsze szkicujemy parabolę.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/przesuwanie-wykresu-funkcji
  - label: Lokaty i procent składany
    text: 'W procencie składanym kapitał co okres mnożymy przez stały mnożnik $q = 1 + \frac{p_{\text{netto}}}{100}$, a $19\%$ podatku pobierane jest wyłącznie z wypracowanych odsetek.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/matematyka-finansowa-lokaty-i-kredyty
```

## Mapa strategiczna: algebra, funkcje i ciągi w jednym obrazie

Cała pierwsza połowa matury podstawowej kręci się wokół czterech powiązanych ze sobą filarów. Zobacz, jak te działy łączą się w jeden spójny zestaw narzędzi:

```text
+-------------------------------------------------------------------------+
|               CZESC ALGEBRAICZNO-FUNKCYJNA MATURY                       |
+-------------------------------------------------------------------------+
| 1. LICZBY I LOGARYTMY     -> potegi wymierne, log_a(b), wartosc bezwzg. |
| 2. ROWNANIA I NIEROWNOSCI -> dziedzina D, rozklad na czynniki, delta    |
| 3. FUNKCJE I WYKRESY      -> liniowa, kwadratowa (kanoniczna/iloczyn.), |
|                              przesuniecia f(x - a) + b, optymalizacja   |
| 4. CIAGI I FINANSE        -> arytmetyczny (+r), geometryczny (*q),      |
|                              lokaty, procent skladany, podatek 19%      |
+-------------------------------------------------------------------------+
```

Zauważ wspólny mianownik: niemal każde zadanie z tej części wymaga **dwóch nawyków**. Po pierwsze – zanim cokolwiek przekształcisz, wyznacz **dziedzinę** (zbiór wszystkich liczb, które wolno wstawić za $x$, aby każde działanie miało sens – np. bez dzielenia przez zero w **równaniu wymiernym**, czyli równaniu z niewiadomą w mianowniku). Po drugie – na końcu sprawdź, czy wynik pasuje do dziedziny i treści zadania.

```steps
title: Algorytm 4 kroków dla każdego zadania z algebry, funkcji i ciągów
steps:
  - icon: 1
    title: 'Sprawdź dziedzinę i założenia na samym starcie'
    text: 'Widzisz mianownik? Zapisz warunek $\text{mianownik} \neq 0$. Widzisz logarytm $\log_a b$? Zapisz $a > 0$, $a \neq 1$ oraz $b > 0$. Widzisz długość boku albo czas? Zapisz $x > 0$. Ten jeden nawyk ratuje najwięcej punktów na egzaminie.'
  - icon: 2
    title: 'Zamiast dzielić – przenoś na jedną stronę i wyłączaj przed nawias'
    text: 'Równanie $x^2 = 5x$ zamień na $x^2 - 5x = 0$, czyli $x(x - 5) = 0$. Dzięki temu widzisz oba rozwiązania ($x = 0$ i $x = 5$) i żadne nie wyparuje po drodze.'
  - icon: 3
    title: 'Przy każdej nierówności kwadratowej narysuj szkic paraboli'
    text: 'Wystarczy oś liczbowa, miejsca zerowe i łuk skierowany w górę ($a > 0$) albo w dół ($a < 0$). Z rysunku odczytasz przedział bez zgadywania.'
  - icon: 4
    title: 'Zrób test zdrowego rozsądku na wyniku'
    text: 'Sprawdź, czy otrzymany pierwiastek nie zeruje mianownika, czy ciąg naprawdę jest rosnący (jeśli tego wymaga treść) oraz czy kwota po lokacie jest większa od wpłaconego kapitału.'
done: Te cztery kroki działają niemal jak lista kontrolna pilota przed startem!
```

## Siedem najczęstszych pułapek egzaminacyjnych i głębokie „dlaczego?”

Zestawienie poniżej gromadzi siedem błędów, które powtarzają się co roku w tysiącach arkuszy maturalnych. Przy każdej pułapce znajdziesz konkretny mechanizm – co tam się **naprawdę** psuje.

| Nr | Pułapka na maturze | Typowy błędny odruch | Poprawna reakcja |
|---|---|---|---|
| 1 | Równanie wymierne $\frac{L(x)}{M(x)} = 0$ | Przyrównanie licznika do zera i koniec | Najpierw dziedzina $M(x) \neq 0$, potem $L(x) = 0$, na końcu odrzucenie pierwiastków spoza $D$ |
| 2 | Logarytm $\log_a b$ | Zastosowanie wzoru $\log_a b + \log_a c = \log_a(bc)$ bez sprawdzania znaków | Kontrola $a > 0$, $a \neq 1$ oraz obu liczb logarytmowanych $b > 0$, $c > 0$ (i wspólnej podstawy przed łączeniem logarytmów!) |
| 3 | Dzielenie przez $x$ (lub przez nawias z $x$) | Z równania $2x^2 = 12x$ dzielenie przez $x$ i wynik $x = 6$ | Przeniesienie na jedną stronę i wyłączenie przed nawias: $2x(x - 6) = 0$, skąd $x = 0$ lub $x = 6$ |
| 4 | Przesunięcie wykresu $f(x - a)$ | Minus kojarzy się z lewą stroną, więc przesunięcie w lewo | $f(x - a)$ dla $a > 0$ przesuwa wykres w **prawo**, a $f(x + a)$ w **lewo** |
| 5 | Nierówność kwadratowa przy $a < 0$ | Odruchowe wypisanie „większe niż zero = na zewnątrz pierwiastków” | Szkic paraboli ramionami w **dół** ($\cap$): gdy istnieją dwa miejsca zerowe, wartości $\ge 0$ leżą **między** pierwiastkami |
| 6 | Mnożnik w ciągu geometrycznym i lokacie | Pomnożenie kapitału przez $0{,}06$ zamiast przez $1{,}06$ | Wzrost o $p\%$ oznacza mnożenie przez $q = 1 + \frac{p}{100}$; po $n$ okresach mamy $K_0 \cdot q^n$ |
| 7 | Podatek od odsetek ($19\%$) | Pomnożenie całej kwoty na lokacie przez $0{,}81$ | Podatek zabiera $19\%$ wyłącznie z **odsetek**, więc zysk netto w okresie to $0{,}81 \cdot p\%$ |

### Głębokie „dlaczego?” dla czterech najbardziej podstępnych pułapek

**1. Dlaczego w $\log_a b + \log_a c = \log_a(bc)$ musimy sprawdzać dziedzinę przed użyciem wzoru?**

**Logarytm** $\log_a b$ to pytanie: **„do jakiej potęgi muszę podnieść $a$, żeby dostać $b$?”**. Wzór na sumę logarytmów to lustrzane odbicie prawa potęg $a^m \cdot a^n = a^{m + n}$: gdy mnożysz potęgi o tej samej podstawie, dodajesz wykładniki.

Dodatnia podstawa $a > 0$ podniesiona do dowolnej potęgi zawsze daje wynik **dodatni**, więc zapis $\log_2(-4)$ nie ma sensu liczbowego. Jeśli bez sprawdzenia dziedziny połączysz $\log_2(-4) + \log_2(-4)$ w $\log_2 16 = 4$, to z dwóch nieistniejących obiektów wyczarujesz liczbę $4$. Zobacz związek mnożenia potęg i dodawania logarytmów na modelu:

```scene
model: matematyka/prawa-dzialan-na-potegach
title: 'Przypomnij i sprawdź: logarytm iloczynu to suma wykładników'
caption: 'Każdy klocek to jeden czynnik $2$. Etapy rozpisują potęgi, sklejają je i liczą wynik – to samo prawo stoi za wzorem na logarytm iloczynu.'
height: 440
params: { tryb: dzialanie, wyr: '2^3 * 2^4' }
controls:
  - { id: etap, label: Etap, type: slider, min: 0, max: 3, step: 1, value: 0 }
steps:
  - title: 'Przypomnij: dwie potęgi dwójki'
    text: '$8 = 2^3$ to trzy klocki, $16 = 2^4$ – cztery klocki.'
    state: { wyr: '2^3 * 2^4', etap: 0 }
  - title: 'Sprawdź: ile wynosi log₂(8 · 16)?'
    text: 'Logarytm o podstawie $2$ pyta: „ile dwójek trzeba wymnożyć?”. Policz klocki po sklejeniu, zanim przejdziesz dalej.'
    state: { wyr: '2^3 * 2^4', etap: 1 }
  - title: Odpowiedź
    text: '$8 \cdot 16 = 2^{3 + 4} = 2^7$, więc $\log_2(8 \cdot 16) = 7 = \log_2 8 + \log_2 16$. Wykładniki się dodają – tak jak logarytmy.'
    state: { wyr: '2^3 * 2^4', etap: 3 }
  - title: 'Sprawdź: log₂ 4 + log₂ 32'
    text: 'Ile klocków będzie po sklejeniu $4 \cdot 32$? Odpowiedz, zanim przejdziesz dalej.'
    state: { wyr: '2^2 * 2^5', etap: 0 }
  - title: Odpowiedź
    text: '$4 \cdot 32 = 2^{2 + 5} = 2^7 = 128$, więc $\log_2 4 + \log_2 32 = 2 + 5 = 7$.'
    state: { wyr: '2^2 * 2^5', etap: 3 }
parts:
  - id: zapis
    name: Zapis działania
    text: 'Iloczyn potęg o tej samej podstawie.'
  - id: licznik
    name: Klocki
    text: 'Każdy klocek to jeden czynnik $2$ – ich liczba to wykładnik, czyli logarytm o podstawie $2$.'
  - id: wynik
    name: Wynik
    text: '$2^m \cdot 2^n = 2^{m + n}$, a więc $\log_2(xy) = \log_2 x + \log_2 y$.'
```

**2. Dlaczego minus w $g(x) = f(x - 3)$ przesuwa wykres w PRAWO, a nie w lewo?**

Sprawdź, co robi wzór $g(x) = f(x - 3)$: od wstawianego argumentu $x$ najpierw **odejmuje $3$**, a dopiero wynik przekazuje do starej funkcji $f$. Stara parabola $f(x) = x^2$ osiąga swój wierzchołek (wartość $0$) dla argumentu $0$.

Kiedy nowa funkcja $g(x) = (x - 3)^2$ dostanie dokładnie to samo zero w nawiasie? Dopiero wtedy, gdy $x - 3 = 0$, czyli dla **$x = 3$**! Nowy wykres musi więc poczekać trzy jednostki dalej **w prawo**, natomiast plus w $f(x + 3)$ przyspiesza go i przesuwa **w lewo**. Przetestuj przesunięcie oraz ujemny współczynnik $a$ na paraboli:

```scene
model: matematyka/parabola-i-delta
title: 'Przypomnij i sprawdź: przesunięcie i ujemne a'
caption: 'Parabola $y = ax^2 + bx + c$ z suwakami. W krokach „Sprawdź” najpierw odpowiedz w myślach, potem przejdź dalej – scena pokaże wynik.'
height: 460
params: { a: 1, b: 0, c: 0 }
controls:
  - { id: a, label: a, type: slider, min: -3, max: 3, step: 0.5, value: 1 }
  - { id: b, label: b, type: slider, min: -8, max: 8, step: 1, value: 0 }
  - { id: c, label: c, type: slider, min: -8, max: 8, step: 1, value: 0 }
steps:
  - title: 'Przypomnij: f(x) = x²'
    text: 'Wierzchołek leży w $(0, 0)$ – dla argumentu $0$ funkcja ma wartość najmniejszą.'
    state: { a: 1, b: 0, c: 0 }
  - title: 'Sprawdź: gdzie trafi wierzchołek (x − 2)²?'
    text: 'Po rozwinięciu $(x - 2)^2 = x^2 - 4x + 4$. W którą stronę przesunie się wierzchołek – w lewo czy w prawo?'
    state: { a: 1, b: 0, c: 0 }
  - title: Odpowiedź – w prawo
    text: 'Wierzchołek jest w $(2, 0)$: nawias zeruje się dopiero dla $x = 2$, więc nowa funkcja „czeka” dwie jednostki dłużej.'
    state: { a: 1, b: -4, c: 4 }
  - title: 'Przypomnij: x² − 2x − 3'
    text: 'Miejsca zerowe $-1$ i $3$, ramiona w górę: wartości dodatnie leżą **na zewnątrz** pierwiastków.'
    state: { a: 1, b: -2, c: -3 }
  - title: 'Sprawdź: −x² + 2x + 3 ≥ 0'
    text: 'Mnożymy wzór przez $-1$. Miejsca zerowe się nie zmienią – a gdzie teraz wykres leży nad osią?'
    state: { a: 1, b: -2, c: -3 }
  - title: Odpowiedź – między pierwiastkami
    text: 'Przy $a < 0$ ramiona idą w dół, więc $-x^2 + 2x + 3 \ge 0$ dla $x \in \langle -1, 3 \rangle$.'
    state: { a: -1, b: 2, c: 3 }
parts:
  - id: parabola
    name: Parabola
    text: 'Wykres $y = ax^2 + bx + c$ dla bieżących suwaków.'
  - id: wierzcholek
    name: Wierzchołek
    text: '$p = -\frac{b}{2a}$, $q = f(p)$.'
  - id: miejsca-zerowe
    name: Miejsca zerowe
    text: 'Przy $\Delta > 0$ leżą symetrycznie po obu stronach osi symetrii.'
  - id: delta
    name: Wyróżnik
    text: '$\Delta = b^2 - 4ac$ – mówi, ile jest miejsc zerowych.'
```

**3. Dlaczego nie wolno dzielić równania przez $x$?**

Dzielenie przez liczbę różną od zera (np. przez $2$) jest bezpieczne, bo $2$ nigdy nie zamieni się w zero. Ale litera $x$ jest **niewiadomą** i kryje również możliwość $x = 0$. Jeśli równanie $2x^2 = 12x$ podzielisz przez $x$, milcząco odrzucasz poprawne rozwiązanie $x = 0$ (dla którego $0 = 0$).

```callout
kind: uwaga
title: Złota zasada dzielenia w równaniach
text: 'Możesz bezpiecznie dzielić obie strony równania wyłącznie przez wyrażenie, o którym **na pewno wiesz**, że nigdy nie jest równe zeru (np. przez $3$, przez $-2$, przez $x^2 + 1$). Jeśli w wyrażeniu stoi samo $x$ albo nawias typu $(x - 2)$, przenieś wszystko na jedną stronę i wyłącz wspólny czynnik przed nawias.'
```

**4. Dlaczego podatek Belki ($19\%$) mnoży stopę procentową przez $0{,}81$, a nie cały kapitał?**

W bankach działa **procent składany**: w każdym kolejnym okresie odsetki naliczają się od kapitału powiększonego o wcześniejsze odsetki. **Podatek Belki** to podatek od zysków kapitałowych – zabiera $19\%$ wyłącznie z wypracowanych **odsetek**, a nie z Twoich wpłaconych pieniędzy.

Wpłacasz $10\,000\text{ zł}$ na rok przy oprocentowaniu $5\%$, więc bank nalicza $500\text{ zł}$ odsetek brutto. Z tych $500\text{ zł}$ państwo pobiera $19\%$, a dla Ciebie zostaje $81\%$ odsetek ($0{,}81 \cdot 500 = 405\text{ zł}$), czyli na koncie masz $10\,405\text{ zł}$. Efektywna stopa netto wynosi $5\% \cdot 0{,}81 = 4{,}05\%$, a roczny mnożnik kapitału to:

$$
q = 1 + 0{,}81 \cdot \frac{p}{100}
$$

Dla oprocentowania $p = 5$ daje to:

$$
q = 1 + 0{,}0405 = 1{,}0405
$$

Sprawdź ten podział kapitału, odsetek i podatku na wizualizacji poniżej:

```scene
model: matematyka/lokata-i-podatek
title: 'Przypomnij i sprawdź: podatek bierze część odsetek'
caption: 'U góry kapitał i odsetki w prawdziwej skali, niżej odsetki w powiększeniu. Fioletowa część to podatek – $19\%$ samych odsetek.'
height: 460
params: { tryb: lokata, miesiace: 12, podatek: 19 }
controls:
  - { id: stopa, label: Oprocentowanie w skali roku, type: slider, min: 1, max: 8, step: 0.5, value: 5, unit: '%' }
  - { id: etap, label: Krok, type: slider, min: 0, max: 4, step: 1, value: 0 }
steps:
  - title: 'Przypomnij: odsetki brutto'
    text: '$10\,000\ \text{zł}$ na $5\%$: po roku bank dopisuje $500\ \text{zł}$ odsetek.'
    state: { kapital: 10000, stopa: 5, etap: 1 }
  - title: Podatek od zysku, nie od kapitału
    text: '$19\%$ z $500\ \text{zł}$ to $95\ \text{zł}$. Zostaje $405\ \text{zł}$, czyli $0{,}81$ odsetek – stopa netto $4{,}05\%$.'
    state: { kapital: 10000, stopa: 5, etap: 4 }
  - title: 'Sprawdź: lokata na 4%'
    text: 'Te same $10\,000\ \text{zł}$ na $4\%$. Ile zostanie na rękę po podatku i jaki jest roczny mnożnik $q$?'
    state: { kapital: 10000, stopa: 4, etap: 1 }
  - title: Odpowiedź
    text: 'Brutto $400\ \text{zł}$, podatek $76\ \text{zł}$, netto $324\ \text{zł}$. Mnożnik $q = 1 + 0{,}81 \cdot 0{,}04 = 1{,}0324$.'
    state: { kapital: 10000, stopa: 4, etap: 4 }
parts:
  - id: kapital
    name: Kapitał
    text: 'Wpłacona kwota – podatek jej nie dotyka.'
  - id: odsetki
    name: Odsetki brutto
    text: '$p\%$ kapitału za rok.'
  - id: podatek
    name: Podatek
    text: '$19\%$ odsetek.'
  - id: netto
    name: Odsetki netto
    text: '$81\%$ odsetek – to one powiększają kapitał.'
  - id: rachunek
    name: Rachunek
    text: 'Kapitał plus odsetki netto.'
```

```callout
kind: definicja
title: Kluczowe zależności w ciągach i wartości bezwzględnej
text: 'Trzy liczby $(a, b, c)$ tworzą **ciąg arytmetyczny** wtedy i tylko wtedy, gdy przyrosty są równe ($b - a = c - b$), czyli środkowy wyraz jest średnią arytmetyczną sąsiadów: $b = \frac{a + c}{2}$ ($2b = a + c$). Dla trzech kolejnych wyrazów **ciągu geometrycznego** o stałym ilorazie ($\frac{b}{a} = \frac{c}{b}$ dla wyrazów niezerowych) zachodzi $b^2 = a \cdot c$. Uwaga: równanie $b^2 = a \cdot c$ spełnia też np. układ $(0, 0, 5)$, który nie jest ciągiem geometrycznym, więc po rozwiązaniu równania zawsze podstawiamy wyniki i sprawdzamy ciąg! Natomiast dla $r > 0$ zapis $\lvert x - a \rvert \le r$ oznacza wszystkie liczby $x$ leżące na osi w odległości co najwyżej $r$ od punktu $a$, czyli przedział $\langle a - r,\, a + r \rangle$.'
```

## Przykład rozpracowany wspólnie: dwie pułapki w jednym zadaniu

Zanim przejdziesz do samodzielnego treningu, przyjrzyj się zadaniu, w którym spotykają się pułapka nr 3 (dzielenie przez $x$) i pułapka nr 6 (ciąg geometryczny):

**Treść:** Trzy liczby $(x - 2,\; x + 2,\; 3x - 2)$ w podanej kolejności tworzą ciąg geometryczny. Wyznacz wszystkie możliwe wartości $x$ oraz iloraz $q$ każdego z otrzymanych ciągów.

```derivation
title: 'Przykład wspólny: ciąg geometryczny z pułapką dzielenia przez x'
idea: 'W ciągu geometrycznym każdy następny wyraz to poprzedni razy ten sam iloraz $q$: $b = aq$ i $c = bq$. Stąd $b^2 = (aq) \cdot b = a \cdot (bq) = a \cdot c$. Z tej własności układamy równanie, rozwiązujemy je bez dzielenia przez $x$, a każde rozwiązanie sprawdzamy w samym ciągu – równanie $b^2 = a \cdot c$ spełnia też układ z zerami, który ciągiem geometrycznym nie jest.'
parts:
  - label: 'a) równanie z własności $b^2 = a \cdot c$'
    task: '(x + 2)^2 = (x - 2)(3x - 2)'
    steps:
      - eq: '(x + 2)^2 = (x - 2)(3x - 2)'
        op: 'Rozwijamy kwadrat sumy po lewej'
        why: 'Wzór skróconego mnożenia $(a + b)^2 = a^2 + 2ab + b^2$: kwadrat to nawias razy ten sam nawias, więc iloczyn $x \cdot 2$ pojawia się dwa razy, razem $4x$.'
      - eq: 'x^2 + 4x + 4 = (x - 2)(3x - 2)'
        op: 'Wymnażamy nawiasy po prawej – każdy wyraz przez każdy'
        why: 'Rozdzielność mnożenia: $x \cdot 3x = 3x^2$, $x \cdot (-2) = -2x$, $-2 \cdot 3x = -6x$ oraz $-2 \cdot (-2) = 4$.'
      - eq: 'x^2 + 4x + 4 = 3x^2 - 2x - 6x + 4'
        op: 'Redukujemy wyrazy podobne: $-2x - 6x = -8x$'
      - eq: 'x^2 + 4x + 4 = 3x^2 - 8x + 4'
        op: 'Odejmujemy $x^2 + 4x + 4$ od obu stron'
        why: 'Jak na wadze: zdejmujemy z obu szalek to samo. Czwórki się znoszą, a po jednej stronie zostaje zero – takie równanie rozwiążemy rozkładem na czynniki.'
      - eq: '2x^2 - 12x = 0'
        op: 'Wyłączamy wspólny czynnik $2x$ przed nawias'
        why: 'Tu czyhała pułapka nr 3! Dzielić obie strony przez $x$ wolno tylko wtedy, gdy $x \neq 0$ – a tego nie wiemy. Gdyby podzielić $2x^2 = 12x$ przez $x$, zgubilibyśmy poprawne rozwiązanie $x = 0$. Wyłączenie przed nawias zachowuje oba pierwiastki.'
      - eq: '2x(x - 6) = 0'
        op: 'Przyrównujemy każdy czynnik do zera'
        why: 'Iloczyn jest równy zeru wtedy i tylko wtedy, gdy co najmniej jeden jego czynnik wynosi zero – iloczyn liczb niezerowych nigdy nie daje zera.'
    final: 'x = 0 \quad \text{lub} \quad x = 6'
  - label: 'b) sprawdzenie dla $x = 0$'
    task: '(x - 2,\; x + 2,\; 3x - 2) = (-2,\; 2,\; -2)'
    idea: 'Podstawiamy $x$ do wszystkich trzech wyrazów i sprawdzamy, czy żaden nie jest zerem i czy iloraz kolejnych wyrazów jest stały.'
    steps:
      - text: 'Żaden z wyrazów $-2$, $2$, $-2$ nie jest zerem:'
        eq: 'q = \frac{2}{-2}'
        note: 'Sprawdzenie: $2 \cdot (-1) = -2$ – trzeci wyraz się zgadza, to w pełni poprawny ciąg geometryczny.'
    final: 'q = -1'
  - label: 'c) sprawdzenie dla $x = 6$'
    task: '(x - 2,\; x + 2,\; 3x - 2) = (4,\; 8,\; 16)'
    steps:
      - eq: 'q = \frac{8}{4}'
        note: 'Sprawdzenie: $8 \cdot 2 = 16$ – ciąg jest geometryczny.'
    final: 'q = 2'
result: 'Istnieją dwa rozwiązania: $x = 0$ (ciąg $(-2,\; 2,\; -2)$, $q = -1$) oraz $x = 6$ (ciąg $(4,\; 8,\; 16)$, $q = 2$).'
```

## Trening maturalny: 5 przekrojowych zadań z pełnymi omówieniami

Rozwiąż najpierw każde z pięciu zadań na własnej kartce, a dopiero potem odsłoń odpowiedź. W rozwiązaniach zwróć uwagę, w którym miejscu zadziałały zabezpieczenia przeciwko naszym 7 pułapkom.

```reveal
title: 'Zadanie 1: Logarytmy i potęgi o wykładniku wymiernym'
prompt: 'Oblicz dokładną wartość wyrażenia $A = \log_2 36 - 2\log_2 3 + \left(\frac{1}{8}\right)^{-\frac{2}{3}}$.'
hint: 'Wciągnij dwójkę przed drugim logarytmem do wykładnika ($k\log_a b = \log_a b^k$), połącz różnicę logarytmów w jeden logarytm ilorazu, a ujemny wykładnik potęgi wykorzystaj do odwrócenia ułamka $\frac{1}{8}$.'
idea: 'Wyrażenie ma dwie niezależne części – logarytmiczną i potęgową. Liczymy je osobno, a na końcu dodajemy.'
parts:
  - label: 'a) część logarytmiczna'
    task: '\log_2 36 - 2\log_2 3'
    idea: '$\log_2 b$ odpowiada na pytanie: do jakiej potęgi podnieść $2$, żeby dostać $b$. Logarytmy są więc wykładnikami i mają wzory potęg: $k \log_a b = \log_a b^k$ oraz $\log_a b - \log_a c = \log_a \frac{b}{c}$ (dzielenie potęg o tej samej podstawie to odejmowanie wykładników).'
    steps:
      - eq: '\log_2 36 - 2\log_2 3'
        op: 'Wciągamy czynnik $2$ do wykładnika: $2\log_2 3 = \log_2 (3^2)$'
        why: 'Różnicę zamienimy na jeden logarytm ilorazu tylko wtedy, gdy przed oboma logarytmami stoi współczynnik $1$. Dwa razy wykładnik dający $3$ to wykładnik dający $3 \cdot 3 = 9$.'
      - eq: '\log_2 36 - \log_2 (3^2) = \log_2 36 - \log_2 9'
        op: 'Różnica logarytmów to logarytm ilorazu'
        why: 'Wzór wolno stosować, bo obie liczby logarytmowane są dodatnie, a podstawa $2$ jest wspólna (pułapka nr 2).'
      - eq: '\log_2 \frac{36}{9} = \log_2 4'
        op: 'Pytamy: do jakiej potęgi podnieść $2$, żeby dostać $4$? Bo $2^2 = 4$'
    final: '\log_2 4 = 2'
  - label: 'b) część potęgowa'
    task: '\left(\frac{1}{8}\right)^{-\frac{2}{3}}'
    idea: 'Ujemny wykładnik oznacza odwrotność ($a^{-n} = \frac{1}{a^n}$), więc ułamek się odwraca. Wykładnik ułamkowy $\frac{m}{n}$ to pierwiastek stopnia $n$ podniesiony do potęgi $m$.'
    steps:
      - eq: '\left(\frac{1}{8}\right)^{-\frac{2}{3}}'
        op: 'Odwracamy podstawę ($\frac{1}{8} \to 8$) i zmieniamy znak wykładnika'
        why: 'Ujemny wykładnik to odwrotność potęgi o dodatnim wykładniku, a odwrotnością $\frac{1}{8}$ jest $8$.'
      - eq: '8^{\frac{2}{3}}'
        op: 'Mianownik $3$ – pierwiastek trzeciego stopnia, licznik $2$ – kwadrat'
      - eq: '\left(\sqrt[3]{8}\right)^2 = 2^2'
        note: 'Bo $2 \cdot 2 \cdot 2 = 8$, więc $\sqrt[3]{8} = 2$.'
    final: '\left(\frac{1}{8}\right)^{-\frac{2}{3}} = 4'
  - label: 'c) całe wyrażenie'
    task: 'A = \log_2 36 - 2\log_2 3 + \left(\frac{1}{8}\right)^{-\frac{2}{3}}'
    final: 'A = 2 + 4 = 6'
result: 'Dokładna wartość wyrażenia wynosi $A = 6$.'
```

```reveal
title: 'Zadanie 2: Równanie wymierne – podwójna pułapka dziedziny i dzielenia'
prompt: 'Rozwiąż równanie $\frac{2x^2 - 8}{x + 2} = x - 2$.'
hint: 'Zacznij od wyznaczenia dziedziny ($x + 2 \neq 0$). Potem pomnóż obie strony przez $(x + 2)$ albo rozłóż licznik na czynniki. Pamiętaj, aby na końcu sprawdzić, czy każdy otrzymany pierwiastek należy do dziedziny!'
idea: 'Ułamek istnieje tylko wtedy, gdy mianownik nie jest zerem – dlatego najpierw dziedzina (pułapka nr 1). Potem mnożymy obie strony przez mianownik, żeby pozbyć się ułamka, rozwiązujemy przez rozkład na czynniki, a każdego kandydata konfrontujemy z dziedziną.'
steps:
  - label: 'Dziedzina'
    text: 'Mianownik ułamka nie może być równy zeru:'
    eq: 'x + 2 \neq 0'
    op: 'Odejmujemy $2$ od obu stron'
  - eq: 'x \neq -2'
    note: 'Dziedzina równania: $D = \mathbb{R} \setminus \{-2\}$.'
    op: 'Mnożymy obie strony równania przez mianownik $(x + 2)$'
    why: 'W dziedzinie $x + 2 \neq 0$, a mnożenie obu stron przez tę samą liczbę różną od zera nie zmienia zbioru rozwiązań. Przez zero mnożyć nie wolno – każda równość zamieniłaby się w prawdziwe $0 = 0$.'
  - label: 'Rozwiązanie'
    eq: '2x^2 - 8 = (x - 2)(x + 2)'
    op: 'Po prawej stronie stosujemy wzór $(a - b)(a + b) = a^2 - b^2$'
    why: 'Przy wymnażaniu wyrazy środkowe $+2x$ i $-2x$ znoszą się, zostają tylko kwadraty.'
  - eq: '2x^2 - 8 = x^2 - 4'
    op: 'Odejmujemy $x^2$ i dodajemy $4$ do obu stron'
  - eq: 'x^2 - 4 = 0'
    op: 'Rozkładamy różnicę kwadratów na czynniki'
    why: 'Ten sam wzór czytany od prawej: $x^2 - 4 = x^2 - 2^2 = (x - 2)(x + 2)$. Postać iloczynowa od razu pokazuje kandydatów na rozwiązania.'
  - eq: '(x - 2)(x + 2) = 0'
    op: 'Przyrównujemy każdy czynnik do zera'
    why: 'Iloczyn jest równy zeru, gdy co najmniej jeden czynnik wynosi zero.'
  - eq: 'x = 2 \quad \text{lub} \quad x = -2'
    note: 'Druga metoda: po wyłączeniu $2$ w liczniku i skróceniu $(x + 2)$ dla $x \neq -2$ dostajemy $2(x - 2) = x - 2$. Nie wolno dzielić przez $(x - 2)$, bo zniknęłoby $x = 2$ – po przeniesieniu otrzymujemy $x - 2 = 0$, czyli $x = 2$.'
    op: 'Konfrontujemy kandydatów z dziedziną $D = \mathbb{R} \setminus \{-2\}$'
    why: 'Liczba $x = -2 \notin D$ zeruje mianownik – ułamek wtedy nie istnieje, więc ją odrzucamy. Liczba $x = 2$ należy do $D$.'
  - label: 'Sprawdzenie'
    text: 'Wstawiamy $x = 2$ do obu stron równania wyjściowego:'
    eq: '\frac{2 \cdot 2^2 - 8}{2 + 2} = 0 = 2 - 2'
final: 'x = 2'
result: 'Jedynym rozwiązaniem równania jest $x = 2$.'
```

```reveal
title: 'Zadanie 3: Nierówność kwadratowa przy ujemnym współczynniku a'
prompt: 'Rozwiąż nierówność $-2x^2 + 5x + 3 \ge 0$, a następnie wypisz wszystkie liczby całkowite, które ją spełniają.'
hint: 'Policz deltę i oba miejsca zerowe. Pamiętaj, że $a = -2 < 0$, więc parabola ma ramiona skierowane w dół!'
parts:
  - label: 'a) rozwiązanie nierówności'
    task: '-2x^2 + 5x + 3 \ge 0'
    idea: 'Znak trójmianu odczytujemy z paraboli: miejsca zerowe daje delta, a kształt – współczynnik $a$. Tu $a = -2 < 0$, więc ramiona idą w dół (pułapka nr 5) i nad osią leży tylko kawałek między miejscami zerowymi.'
    steps:
      - text: 'Dla trójmianu $-2x^2 + 5x + 3$ odczytujemy $a = -2$, $b = 5$, $c = 3$:'
        eq: '\Delta = 5^2 - 4 \cdot (-2) \cdot 3 = 25 + 24 = 49'
        note: 'Minus razy minus daje plus: $-4 \cdot (-2) \cdot 3 = 24$. Stąd $\sqrt{\Delta} = 7$.'
        op: 'Pierwsze miejsce zerowe: $x_1 = \frac{-b - \sqrt{\Delta}}{2a}$'
        why: '$\Delta > 0$, więc parabola przecina oś $OX$ w dwóch punktach. Uwaga na mianownik: $2a = -4$ jest ujemny.'
      - eq: 'x_1 = \frac{-5 - 7}{2 \cdot (-2)} = \frac{-12}{-4} = 3'
        op: 'Drugie miejsce zerowe: $x_2 = \frac{-b + \sqrt{\Delta}}{2a}$'
      - eq: 'x_2 = \frac{-5 + 7}{2 \cdot (-2)} = \frac{2}{-4} = -\frac{1}{2}'
        op: 'Szkicujemy parabolę ramionami w dół i odczytujemy, gdzie leży nad osią'
        why: 'Przy $a < 0$ parabola to „górka” ($\cap$): wartości dodatnie przyjmuje między miejscami zerowymi, a w samych miejscach zerowych jest równa $0$. Znak $\ge$ dopuszcza zero, więc końce przedziału są domknięte.'
    final: 'x \in \left\langle -\frac{1}{2},\, 3 \right\rangle'
  - label: 'b) liczby całkowite'
    task: 'x \in \mathbb{Z} \cap \left\langle -\frac{1}{2},\, 3 \right\rangle'
    idea: 'Szukamy liczb całkowitych od $-\frac{1}{2}$ do $3$ włącznie. Najmniejszą jest $0$, bo $-1 < -\frac{1}{2}$ wypada poza przedział; największą jest $3$ – domknięty koniec należy do przedziału.'
    final: 'x \in \{0,\; 1,\; 2,\; 3\}'
result: 'Rozwiązaniem nierówności jest przedział $x \in \left\langle -\frac{1}{2},\, 3 \right\rangle$; spełniają ją $4$ liczby całkowite: $0, 1, 2, 3$.'
```

```reveal
title: 'Zadanie 4: Przesunięcie paraboli, postać kanoniczna i zbiór wartości'
prompt: 'Wykres funkcji kwadratowej $f(x) = x^2 - 6x + 5$ przesunięto o $2$ jednostki w prawo i o $3$ jednostki w górę, otrzymując wykres funkcji $g$. Wyznacz wzór funkcji $g$ w postaci kanonicznej, współrzędne jej wierzchołka oraz zbiór wartości funkcji $g$.'
hint: 'Wyznacz wierzchołek $W_f = (p, q)$ funkcji $f$, a potem przesuń go o wektor $[2, 3]$. Pamiętaj, że przesunięcie w prawo oznacza wpisanie $(x - 2)$ w miejsce $x$.'
idea: 'Postać kanoniczna $a(x - p)^2 + q$ pokazuje wierzchołek $(p, q)$ wprost. Przesunięcie wykresu nie zmienia kształtu paraboli (ani współczynnika $a$) – przesuwa tylko wierzchołek: o $2$ w prawo i o $3$ w górę.'
parts:
  - label: 'a) wierzchołek i postać kanoniczna $f$'
    task: 'f(x) = x^2 - 6x + 5'
    idea: 'Odcięta wierzchołka $p = \frac{-b}{2a}$ leży na osi symetrii paraboli, a rzędną dostajemy, wstawiając $p$ do wzoru funkcji.'
    steps:
      - text: 'Dla $a = 1$, $b = -6$, $c = 5$:'
        eq: 'p_f = \frac{-b}{2a} = \frac{6}{2} = 3'
        op: 'Wstawiamy $x = 3$ do wzoru $f$'
        why: 'Wierzchołek leży na wykresie, więc jego rzędna to wartość funkcji w punkcie $p$. To szybsze i mniej podatne na błędy znaków niż wzór z deltą.'
      - eq: 'q_f = 3^2 - 6 \cdot 3 + 5 = 9 - 18 + 5 = -4'
        op: 'Zapisujemy postać kanoniczną dla $a = 1$, $p = 3$, $q = -4$'
    final: 'f(x) = (x - 3)^2 - 4'
  - label: 'b) wzór i wierzchołek $g$'
    task: 'g(x) = f(x - 2) + 3'
    idea: 'Uwaga na pułapkę nr 4! Przesunięcie w prawo o $2$ to wpisanie $(x - 2)$ w miejsce $x$: wykres $g$ w punkcie $x$ ma tę wartość, którą $f$ miał $2$ jednostki wcześniej, na lewo. Przesunięcie w górę o $3$ to dodanie $3$ do wartości.'
    steps:
      - eq: 'g(x) = \left((x - 2) - 3\right)^2 - 4 + 3'
        op: 'Liczymy w nawiasie $-2 - 3 = -5$, a poza nim $-4 + 3 = -1$'
        why: 'Współczynnik $a = 1$ się nie zmienia – przesunięcie nie rozciąga ani nie odwraca paraboli.'
    final: 'g(x) = (x - 5)^2 - 1,\quad W_g = (5, -1)'
  - label: 'c) zbiór wartości $g$'
    task: 'ZW_g'
    idea: 'Przy $a = 1 > 0$ ramiona paraboli idą w górę, więc najniższym punktem wykresu jest wierzchołek: najmniejsza wartość to $q_g = -1$, a wyżej wartości rosną bez końca.'
    final: 'ZW_g = \langle -1,\, +\infty )'
result: '$g(x) = (x - 5)^2 - 1$, wierzchołek $W_g = (5, -1)$ – to wierzchołek $W_f = (3, -4)$ przesunięty o wektor $[2, 3]$ – zbiór wartości $ZW_g = \langle -1,\, +\infty )$.'
```

```reveal
title: 'Zadanie 5: Lokata bankowa, procent składany i podatek od odsetek'
prompt: 'Na dwuletnią lokatę o rocznym oprocentowaniu $5\%$ z roczną kapitalizacją odsetek wpłacono $10\,000\text{ zł}$. Po każdym roku bank nalicza odsetki i pobiera od nich $19\%$ podatku od zysków kapitałowych (w zadaniu przyjmujemy standardowy model maturalny bez pośredniego zaokrąglania kwot w trakcie trwania lokaty). Oblicz kwotę na koncie po $2$ latach (z dokładnością do $1\text{ gr}$) oraz łączny zysk netto.'
hint: 'Najpierw policz oprocentowanie netto po jednym roku: z $5\%$ zostaje $81\%$ odsetek. Potem wyznacz mnożnik roczny $q$ i zastosuj procent składany na $2$ okresy.'
idea: 'Procent składany: co roku kapitał mnożymy przez ten sam mnożnik $q$, bo odsetki z pierwszego roku same pracują w drugim. Podatek $19\%$ zabiera część **odsetek**, nie całej kwoty (pułapka nr 7), więc najpierw liczymy oprocentowanie netto, a z niego mnożnik $q = 1 + p_{\text{netto}}$ – czyli $1{,}0405$, a nie $0{,}0405$ (pułapka nr 6).'
parts:
  - label: 'a) roczny mnożnik kapitału'
    task: 'q = 1 + p_{\text{netto}}'
    steps:
      - text: 'Podatek $19\%$ obejmuje wyłącznie wypracowane odsetki, więc zostaje $100\% - 19\% = 81\%$ (czyli $0{,}81$) odsetek:'
        eq: 'p_{\text{netto}} = 5\% \cdot 0{,}81 = 4{,}05\%'
        op: 'Mnożnik: cały kapitał ($100\%$) i jeszcze $4{,}05\%$'
        why: 'Po roku na koncie jest cała wpłata i odsetki netto: $100\% + 4{,}05\% = 104{,}05\%$ kapitału, czyli $1{,}0405$ razy tyle.'
    final: 'q = 1 + 0{,}0405 = 1{,}0405'
  - label: 'b) kwota po $2$ latach'
    task: 'K_2 = K_0 \cdot q^2'
    idea: 'W drugim roku oprocentowanie liczy się już od kwoty z odsetkami, więc mnożymy przez $q$ drugi raz: $K_2 = K_0 \cdot q \cdot q$ – to kolejne wyrazy ciągu geometrycznego o ilorazie $q$.'
    steps:
      - eq: 'K_1 = 10\,000 \cdot 1{,}0405 = 10\,405\text{ zł}'
        op: 'Drugi rok: mnożymy jeszcze raz przez $1{,}0405$'
        why: 'Odsetki netto z pierwszego roku ($405\text{ zł}$) zostają na lokacie i w drugim roku też są oprocentowane.'
      - eq: 'K_2 = 10\,000 \cdot (1{,}0405)^2 = 10\,000 \cdot 1{,}08264025'
        op: 'Mnożymy i zaokrąglamy dopiero wynik końcowy do $1\text{ gr}$'
        why: 'W modelu maturalnym nie zaokrąglamy kwot pośrednich – każde zaokrąglenie po drodze dokładałoby mały błąd.'
    final: 'K_2 = 10\,826{,}4025\text{ zł} \approx 10\,826{,}40\text{ zł}'
  - label: 'c) łączny zysk netto'
    task: 'Z = K_2 - K_0'
    idea: 'Zysk netto to różnica między kwotą końcową a wpłaconym kapitałem.'
    final: '10\,826{,}40\text{ zł} - 10\,000\text{ zł} = 826{,}40\text{ zł}'
  - label: 'd) kontrola rok po roku'
    task: '405\text{ zł} + 421{,}4025\text{ zł}'
    idea: 'Liczymy odsetki i podatek osobno w każdym roku – suma zysków netto musi dać ten sam wynik.'
    steps:
      - text: 'Rok 1: odsetki brutto to $5\%$ z $10\,000\text{ zł}$, a podatek to $19\%$ z tych odsetek:'
        eq: '500\text{ zł} - 95\text{ zł} = 405\text{ zł}'
        op: 'Rok 2: odsetki brutto od $10\,405\text{ zł}$ i podatek od nich'
      - eq: '520{,}25\text{ zł} - 98{,}8475\text{ zł} = 421{,}4025\text{ zł}'
        op: 'Dodajemy zyski netto z obu lat'
        note: 'Nawet przy bankowym zaokrągleniu podatku do $98{,}85\text{ zł}$ wynik jest taki sam.'
    final: '405\text{ zł} + 421{,}4025\text{ zł} = 826{,}4025\text{ zł} \approx 826{,}40\text{ zł}'
result: 'Po $2$ latach na koncie znajdzie się $10\,826{,}40\text{ zł}$, a łączny zysk netto wyniesie $826{,}40\text{ zł}$.'
```

## Rozbrajanie pułapek: połącz sytuację z właściwą reakcją

Dopasuj każdą typową sytuację egzaminacyjną po lewej stronie do prawidłowego kroku ratującego punkty po prawej.

```match
title: Szybki refleks maturalny – połącz sytuację z poprawną reakcją
pairs:
  - { left: 'równanie $\frac{x^2 - 9}{x + 3} = 0$', right: 'najpierw zapisz $x \neq -3$, więc jedynym rozwiązaniem zostanie $x = 3$' }
  - { left: 'równanie $3x^2 = 15x$', right: 'przenieś na jedną stronę i zapisz $3x(x - 5) = 0$, aby nie zgubić $x = 0$' }
  - { left: 'wykres funkcji $g(x) = f(x - 4)$', right: 'przesuń wykres funkcji $f$ o $4$ jednostki w prawo wzdłuż osi $OX$' }
  - { left: 'nierówność $-x^2 + 6x - 5 \ge 0$', right: 'narysuj parabolę ramionami w dół i wybierz przedział między pierwiastkami' }
  - { left: 'lokata na $6\%$ rocznie z podatkiem $19\%$', right: 'oblicz stopę netto $0{,}81 \cdot 6\% = 4{,}86\%$ i mnożnik $q = 1{,}0486$' }
  - { left: 'nierówność $\lvert x - 5 \rvert \le 2$', right: 'zapisz punkty odległe od $5$ co najwyżej o $2$, czyli przedział $\langle 3,\, 7 \rangle$' }
```

## Sprawdź się

```quiz
title: Mini-test z części algebraiczno-funkcyjnej
questions:
  - question: 'Ile wynosi wartość wyrażenia $\log_3 18 + \log_3 \frac{3}{2}$?'
    options:
      - text: '$27$'
        feedback: 'Liczba $27$ to dopiero iloczyn pod logarytmem ($18 \cdot \frac{3}{2} = 27$). Musisz jeszcze policzyć $\log_3 27 = 3$.'
      - text: '$3$'
        correct: true
      - text: '$6$'
        feedback: 'Zastosuj wzór na sumę logarytmów o tej samej podstawie: $\log_3 \left(18 \cdot \frac{3}{2}\right) = \log_3 27$, a $3^3 = 27$.'
      - text: '$\frac{39}{2}$'
        feedback: 'Przy dodawaniu logarytmów mnożymy liczby logarytmowane, a nie je dodajemy.'
    explanation: |
      Suma logarytmów o tej samej podstawie jest równa logarytmowi iloczynu:

      $$
      \log_3 18 + \log_3 \frac{3}{2} = \log_3 \left(18 \cdot \frac{3}{2}\right)
      $$

      Po wymnożeniu liczb pod logarytmem otrzymujemy:

      $$
      \log_3 27 = 3
      $$

      (ponieważ $3^3 = 27$).
  - question: 'Dlaczego wykres funkcji $g(x) = (x + 4)^2 - 1$ jest przesunięty względem wykresu $f(x) = x^2$ o $4$ jednostki w **lewo** i $1$ w dół?'
    options:
      - text: 'Ponieważ znak plus przy czwórce zawsze przesuwa wykres w prawo, a minus jedynka odwraca kierunek na lewo.'
        feedback: 'Minus jeden za nawiasem przesuwa wykres wyłącznie w pionie (w dół) i nie wpływa na przesunięcie poziome.'
      - text: 'Ponieważ kwadrat sumy ma zawsze ujemne miejsca zerowe niezależnie od wyrazu wolnego.'
        feedback: 'O przesunięciu poziomym decyduje to, dla jakiego $x$ nawias $(x + 4)$ przyjmuje wartość $0$, czyli $x = -4$.'
      - text: 'Ponieważ wyrażenie $x + 4$ zeruje się już dla $x = -4$, więc wierzchołek paraboli trafia do punktu $(-4, -1)$.'
        correct: true
      - text: 'Ponieważ wykres przesuwa się w lewo zawsze wtedy, gdy wyraz wolny na końcu wzoru jest ujemny.'
        feedback: 'O przesunięciu w lewo lub w prawo decyduje liczba dodana wewnątrz nawiasu przy $x$, a nie stała $-1$ na końcu.'
    explanation: 'Wierzchołek paraboli w postaci kanonicznej $a(x - p)^2 + q$ ma współrzędne $(p, q)$. Zapis $(x + 4)^2 - 1 = (x - (-4))^2 - 1$ daje $p = -4$ (w lewo) i $q = -1$ (w dół).'
  - question: 'Ile rozwiązań rzeczywistych ma równanie $\frac{x^2 - 16}{x + 4} = 0$?'
    options:
      - text: 'Dwa: $x = -4$ oraz $x = 4$.'
        feedback: 'Uwaga na pułapkę nr 1! Dla $x = -4$ mianownik $x + 4$ jest równy $0$, więc $x = -4$ nie należy do dziedziny.'
      - text: 'Dokładnie jedno: $x = 4$.'
        correct: true
      - text: 'Żadnego, bo w mianowniku jest zmienna $x$.'
        feedback: 'Liczba $x = 4$ daje w mianowniku $8 \neq 0$, a w liczniku $16 - 16 = 0$, więc spełnia równanie.'
      - text: 'Nieskończenie wiele.'
        feedback: 'Ułamek jest równy zeru tylko wtedy, gdy licznik wynosi $0$ przy niezerowym mianowniku.'
    explanation: 'Dziedzina to $x \neq -4$. Licznik $x^2 - 16 = 0$ daje kandydatów $x = 4$ i $x = -4$, ale $-4$ odrzucamy z dziedziny. Zostaje jedno rozwiązanie: $x = 4$.'
  - question: 'Zbiorem wszystkich rozwiązań nierówności $-x^2 + 4x - 3 > 0$ jest:'
    options:
      - text: '$(-\infty,\, 1) \cup (3,\, +\infty)$'
        feedback: 'Uwaga na pułapkę nr 5! Współczynnik $a = -1 < 0$, więc parabola ma ramiona w dół i nad osią $OX$ leży wyłącznie między pierwiastkami.'
      - text: '$\langle 1,\, 3 \rangle$'
        feedback: 'Nierówność jest ostra ($> 0$), więc miejsca zerowe $1$ i $3$ nie należą do rozwiązania.'
      - text: '$(-3,\, -1)$'
        feedback: 'Sprawdź znaki miejsc zerowych: dla $x = 1$ mamy $-1 + 4 - 3 = 0$, a dla $x = 3$ mamy $-9 + 12 - 3 = 0$.'
      - text: '$(1,\, 3)$'
        correct: true
    explanation: 'Miejsca zerowe to $x_1 = 1$ i $x_2 = 3$. Ponieważ $a = -1 < 0$, parabola ma ramiona w dół, więc wartości ściśle dodatnie przyjmuje dla $x \in (1,\, 3)$.'
```

## Podsumowanie

- **Dziedzina na starcie** chroni przed najdroższym błędem w równaniach wymiernych i logarytmach – każdy wynik musisz skonfrontować z założeniami.
- **Nigdy nie dziel równania przez wyrażenie zawierające $x$** – przenoś wszystko na jedną stronę i rozkładaj na czynniki, żeby nie zgubić rozwiązania $x = 0$ ani innego pierwiastka.
- **Wykres $f(x - a)$ dla $a > 0$ przesuwa się w prawo**, bo dopiero dla $x = a$ wyrażenie w nawiasie osiąga dawną wartość z zera; przy nierówności kwadratowej z $a < 0$ zawsze szkicuj parabolę ramionami w dół.
- **W ciągu geometrycznym i lokatach** pracuj na mnożniku $q = 1 + \frac{p}{100}$, a przy podatku $19\%$ pamiętaj, że podatek zabiera część samych odsetek – zostaje $0{,}81 \cdot p\%$ w każdym okresie kapitalizacji.
- W drugiej części powtórki zajmiemy się geometrią, trygonometrią, bryłami i rachunkiem prawdopodobieństwa.
