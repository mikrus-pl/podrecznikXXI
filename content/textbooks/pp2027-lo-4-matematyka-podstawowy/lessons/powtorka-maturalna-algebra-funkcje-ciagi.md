---
title: "Powtórka maturalna cz. 1: liczby, logarytmy, równania, funkcje i ciągi"
requirements: ["I.4", "I.7", "I.9", "II.7", "II.8", "III.3", "III.4", "VI.1"]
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

Wyobraź sobie dwie osoby piszące ten sam arkusz maturalny. Obie znają wzór na deltę, potrafią policzyć logarytm z potęgi i pamiętają wzór na $n$-ty wyraz ciągu. Mimo to jedna kończy z wynikiem $92\%$, a druga z $64\%$. Różnica rzadko wynika z braku znajomości „tajemnych wzorów” – większość wzorów leży przecież na ławce w tablicach matematycznych.

Punkty uciekają niemal zawsze w tych samych kilku miejscach: przy pominiętej dziedzinie w równaniu z ułamkiem, przy odruchowym podzieleniu równania przez $x$, przy pomyleniu kierunku przesunięcia wykresu $f(x - 3)$ albo przy błędnym odjęciu podatku od całej lokaty zamiast od samych odsetek. Ta lekcja to Twoja **mapa pola minowego** dla całej algebraiczno-funkcyjnej połowy matury. Zamiast powtarzać na ślepo wszystko od zera, rozbroimy dokładnie te 7 pułapek i przećwiczymy je na przekrojowych zadaniach egzaminacyjnych.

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

Zauważ wspólny mianownik: niemal każde zadanie z tej części wymaga **dwóch nawyków**. Po pierwsze – zanim cokolwiek przekształcisz, sprawdź, jakie liczby w ogóle wolno wstawić do wzoru. Po drugie – gdy dostaniesz wynik liczbowy, zapytaj: „czy ten wynik ma sens w kontekście zadania i w dziedzinie?”.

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

**1. Dlaczego w $\log_a b + \log_a c = \log_a(bc)$ musimy sprawdzać dziedzinę przed użyciem wzoru?**

Logarytm $\log_a b$ to po prostu pytanie: **„do jakiej potęgi muszę podnieść $a$, żeby dostać $b$?”**. Wzór na sumę logarytmów to lustrzane odbicie prawa działań na potęgach $a^m \cdot a^n = a^{m + n}$ (gdy mnożysz potęgi, dodajesz wykładniki). Ale uwaga: w zbiorze liczb rzeczywistych dodatnia podstawa $a > 0$ podniesiona do dowolnej potęgi zawsze daje wynik **dodatni**. Dlatego zapis $\log_2(-4)$ nie ma żadnego sensu liczbowego! Jeśli bez sprawdzenia dziedziny połączysz $\log_2(-4) + \log_2(-4)$ w $\log_2\big((-4) \cdot (-4)\big)$, czyli $\log_2 16 = 4$, to z dwóch nieistniejących obiektów wyczarujesz liczbę $4$ – klasyczny błąd utraty punktów przy równaniach logarytmicznych.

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

**2. Dlaczego minus w $g(x) = f(x - 3)$ przesuwa wykres w PRAWO, a nie w lewo?**

Na pierwszy rzut oka wygląda to na złośliwość matematyki: przecież ujemne liczby są po lewej stronie osi! Zobacz jednak, co robi maszyna o nazwie $g(x) = f(x - 3)$. Kiedy wrzucasz do niej argument $x$, ona najpierw **odejmuje $3$**, a dopiero wynik przekazuje do starej funkcji $f$.

Załóżmy, że stara parabola $f(x) = x^2$ ma wierzchołek (wartość $0$) dla argumentu $0$. Kiedy nowa funkcja $g(x) = (x - 3)^2$ dostanie dokładnie to samo „zero w środku” i powtórzy wierzchołek? Wtedy, gdy $x - 3 = 0$, czyli dopiero dla **$x = 3$**! Nowa funkcja musi poczekać aż do $x = 3$ (o trzy jednostki dalej w prawo), żeby odtworzyć to, co stara funkcja robiła już w zerze. Dlatego minus przy $x$ zawsze opóźnia wykres, czyli przesuwa go **w prawo**, natomiast plus w $f(x + 3)$ przyspiesza wykres, czyli przesuwa go **w lewo**.

**3. Dlaczego nie wolno dzielić równania przez $x$?**

Dzielenie przez liczbę różną od zera (na przykład przez $2$) jest bezpieczne, bo $2$ nigdy nie zamieni się w zero. Ale litera $x$ jest **niewiadomą** – kryje w sobie również możliwość $x = 0$. Jeśli równanie $2x^2 = 12x$ podzielisz przez $x$, to milcząco zakładasz, że $x \neq 0$, a przecież po wstawieniu $x = 0$ lewa strona daje $0$ i prawa strona też daje $0$! Dzieląc przez zmienną, własnoręcznie wyrzucasz poprawne rozwiązanie do kosza.

```callout
kind: uwaga
title: Złota zasada dzielenia w równaniach
text: 'Możesz bezpiecznie dzielić obie strony równania wyłącznie przez wyrażenie, o którym **na pewno wiesz**, że nigdy nie jest równe zeru (np. przez $3$, przez $-2$, przez $x^2 + 1$). Jeśli w wyrażeniu stoi samo $x$ albo nawias typu $(x - 2)$, przenieś wszystko na jedną stronę i wyłącz wspólny czynnik przed nawias.'
```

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

**4. Dlaczego podatek Belki ($19\%$) mnoży stopę procentową przez $0{,}81$, a nie cały kapitał?**

Wyobraź sobie, że wpłacasz do banku $10\,000\text{ zł}$ na rok przy oprocentowaniu $5\%$. Po roku bank dopisuje odsetki brutto: $5\%$ z $10\,000\text{ zł}$, czyli $500\text{ zł}$. Państwo nie zabiera $19\%$ z Twoich własnych $10\,000\text{ zł}$ (gdyby tak było, po roku na koncie zostałoby $0{,}81 \cdot 10\,500 = 8\,505\text{ zł}$ – stracony majątek!). Podatek dotyczy wyłącznie wypracowanego **zysku**, czyli tych $500\text{ zł}$. Z każdych $100\%$ odsetek państwo bierze $19\%$, więc dla Ciebie zostaje $100\% - 19\% = 81\%$ odsetek, czyli $0{,}81 \cdot 500 = 405\text{ zł}$. Na koncie masz $10\,405\text{ zł}$. Zauważ, że efektywna stopa netto wynosi więc $5\% \cdot 0{,}81 = 4{,}05\%$, a roczny mnożnik kapitału to:

$$
q = 1 + 0{,}81 \cdot \frac{p}{100}
$$

Dla oprocentowania $p = 5$ daje to:

$$
q = 1 + 0{,}0405 = 1{,}0405
$$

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
steps:
  - label: 'Krok 1 – Własność trzech kolejnych wyrazów ciągu geometrycznego'
    text: 'Korzystamy z zależności $b^2 = a \cdot c$:'
    eq: '(x + 2)^2 = (x - 2)(3x - 2)'
    op: 'Rozwijamy kwadrat sumy po lewej i wymnażamy nawiasy po prawej'
    why: 'Po lewej używamy wzoru skróconego mnożenia $(x + 2)^2 = x^2 + 4x + 4$, a po prawej mnożymy każdy składnik przez każdy.'
  - eq: 'x^2 + 4x + 4 = 3x^2 - 2x - 6x + 4'
    op: 'Redukujemy wyrazy podobne po prawej stronie'
    why: 'Łączymy $-2x - 6x = -8x$, aby uprościć równanie przed przenoszeniem.'
  - eq: 'x^2 + 4x + 4 = 3x^2 - 8x + 4'
    op: 'Przenosimy wszystkie wyrazy na prawą stronę'
    why: 'Czwórki się znoszą i otrzymujemy równanie kwadratowe z zerem po jednej stronie – bez ryzyka dzielenia przez niewiadomą.'
  - label: 'Krok 2 – Rozkład na czynniki bez dzielenia przez x'
    eq: '2x^2 - 12x = 0'
    op: 'Wyłączamy wspólny czynnik $2x$ przed nawias'
    why: 'Tu czyhała pułapka nr 3! Gdyby podzielić $2x^2 = 12x$ przez $x$, zgubilibyśmy poprawne rozwiązanie $x = 0$. Wyłączenie przed nawias zachowuje oba pierwiastki.'
  - eq: '2x(x - 6) = 0'
    op: 'Przyrównujemy oba czynniki do zera'
    why: 'Iloczyn jest równy zeru wtedy i tylko wtedy, gdy co najmniej jeden z jego czynników wynosi zero.'
  - eq: 'x = 0 \quad \text{lub} \quad x = 6'
    op: 'Sprawdzamy oba przypadki, wstawiając $x$ do ciągu $(x - 2,\; x + 2,\; 3x - 2)$'
    why: 'Obowiązkowa kontrola: samo równanie $b^2 = a \cdot c$ mogłoby wygenerować układ z zerami typu $(0, 0, 5)$, który nie jest ciągiem geometrycznym.'
  - label: 'Krok 3 – Weryfikacja przypadku x = 0'
    text: 'Dla $x = 0$ otrzymujemy wyrazy $(-2,\; 2,\; -2)$ – żaden wyraz nie jest zerem:'
    eq: 'q = \frac{2}{-2} = -1'
    note: 'Sprawdzenie: $2 \cdot (-1) = -2$ – to w pełni poprawny ciąg geometryczny.'
    op: 'Weryfikujemy drugi przypadek: $x = 6$'
    why: 'Podstawiamy $x = 6$ do wszystkich trzech wyrażeń i wyznaczamy iloraz.'
  - label: 'Krok 4 – Weryfikacja przypadku x = 6'
    text: 'Dla $x = 6$ otrzymujemy wyrazy $(4,\; 8,\; 16)$:'
    eq: 'q = \frac{8}{4} = 2'
    note: 'Sprawdzenie: $8 \cdot 2 = 16$ – ciąg jest geometryczny.'
result: 'Istnieją dwa rozwiązania: $x = 0$ (ciąg $(-2,\; 2,\; -2)$, $q = -1$) oraz $x = 6$ (ciąg $(4,\; 8,\; 16)$, $q = 2$).'
```

## Trening maturalny: 5 przekrojowych zadań z pełnymi omówieniami

Rozwiąż najpierw każde z pięciu zadań na własnej kartce, a dopiero potem odsłoń odpowiedź. W rozwiązaniach zwróć uwagę, w którym miejscu zadziałały zabezpieczenia przeciwko naszym 7 pułapkom.

```reveal
title: 'Zadanie 1: Logarytmy i potęgi o wykładniku wymiernym'
prompt: 'Oblicz dokładną wartość wyrażenia $A = \log_2 36 - 2\log_2 3 + \left(\frac{1}{8}\right)^{-\frac{2}{3}}$.'
hint: 'Wciągnij dwójkę przed drugim logarytmem do wykładnika ($k\log_a b = \log_a b^k$), połącz różnicę logarytmów w jeden logarytm ilorazu, a ujemny wykładnik potęgi wykorzystaj do odwrócenia ułamka $\frac{1}{8}$.'
steps:
  - label: 'Krok 1 – Część logarytmiczna (wspólna podstawa 2)'
    eq: '\log_2 36 - 2\log_2 3'
    op: 'Wciągamy czynnik $2$ do wykładnika ze wzoru $k \cdot \log_a b = \log_a (b^k)$'
    why: 'Aby połączyć różnicę logarytmów w jeden logarytm ilorazu, przed oboma logarytmami musi stać współczynnik $1$.'
  - eq: '\log_2 36 - \log_2 (3^2) = \log_2 36 - \log_2 9'
    op: 'Stosujemy wzór na różnicę logarytmów $\log_a b - \log_a c = \log_a \frac{b}{c}$'
    why: 'Obie liczby logarytmowane są dodatnie, a podstawa $2$ jest wspólna.'
  - eq: '\log_2 \frac{36}{9} = \log_2 4'
    op: 'Obliczamy wartość logarytmu'
    why: 'Pytamy, do jakiej potęgi podnieść $2$, aby dostać $4$: zachodzi $2^2 = 4$.'
  - eq: '\log_2 4 = 2'
    op: 'Przechodzimy do części potęgowej wyrażenia'
    why: 'Obliczamy osobno składnik $\left(\frac{1}{8}\right)^{-\frac{2}{3}}$.'
  - label: 'Krok 2 – Potęga o wykładniku ujemnym i ułamkowym'
    eq: '\left(\frac{1}{8}\right)^{-\frac{2}{3}}'
    op: 'Pozbywamy się minusa w wykładniku, odwracając podstawę ($\frac{1}{8} \to 8$)'
    why: 'Ujemny wykładnik oznacza odwrotność podstawy podniesioną do dodatniego wykładnika.'
  - eq: '8^{\frac{2}{3}}'
    op: 'Zamieniamy wykładnik ułamkowy na pierwiastek trzeciego stopnia i kwadrat'
    why: 'Mianownik $3$ daje pierwiastek trzeciego stopnia ($\sqrt[3]{8} = 2$), a licznik $2$ podniesienie do kwadratu.'
  - eq: '\left(\sqrt[3]{8}\right)^2 = 2^2 = 4'
    op: 'Dodajemy oba uzyskane wyniki'
    why: 'Łączymy część logarytmiczną i część potęgową.'
  - label: 'Krok 3 – Suma wyników'
    eq: 'A = 2 + 4 = 6'
result: 'Dokładna wartość wyrażenia wynosi $A = 6$.'
```

```reveal
title: 'Zadanie 2: Równanie wymierne – podwójna pułapka dziedziny i dzielenia'
prompt: 'Rozwiąż równanie $\frac{2x^2 - 8}{x + 2} = x - 2$.'
hint: 'Zacznij od wyznaczenia dziedziny ($x + 2 \neq 0$). Potem pomnóż obie strony przez $(x + 2)$ albo rozłóż licznik na czynniki. Pamiętaj, aby na końcu sprawdzić, czy każdy otrzymany pierwiastek należy do dziedziny!'
steps:
  - label: 'Krok 1 – Dziedzina równania'
    text: 'Mianownik ułamka nie może być równy zeru:'
    eq: 'x + 2 \neq 0'
    op: 'Wyznaczamy warunek na $x$'
    why: 'Zapisanie dziedziny na starcie (pułapka nr 1) chroni przed przyjęciem pierwiastka, dla którego ułamek nie istnieje.'
  - eq: 'x \neq -2'
    note: 'Dziedzina równania: $D = \mathbb{R} \setminus \{-2\}$.'
    op: 'Mnożymy obie strony równania przez mianownik $(x + 2)$'
    why: 'W dziedzinie $D$ wyrażenie $(x + 2)$ jest niezerowe, więc mnożenie obu stron jest przekształceniem równoważnym.'
  - label: 'Krok 2 – Przekształcenie równania'
    eq: '2x^2 - 8 = (x - 2)(x + 2)'
    op: 'Po prawej stronie stosujemy wzór $(a - b)(a + b) = a^2 - b^2$'
    why: 'Rozwinięcie iloczynu pozwoli zredukować wyrazy podobne po przeniesieniu na jedną stronę.'
  - eq: '2x^2 - 8 = x^2 - 4'
    op: 'Przenosimy wszystkie wyrazy na lewą stronę'
    why: 'Odejmujemy $x^2$ i dodajemy $4$ do obu stron.'
  - eq: 'x^2 - 4 = 0'
    op: 'Rozkładamy różnicę kwadratów na czynniki'
    why: 'Postać iloczynowa natychmiast ujawnia wszystkich kandydatów na rozwiązania.'
  - eq: '(x - 2)(x + 2) = 0'
    op: 'Przyrównujemy oba czynniki do zera'
    why: 'Iloczyn jest równy zeru, gdy co najmniej jeden czynnik wynosi zero.'
  - label: 'Krok 3 – Kandydaci i konfrontacja z dziedziną'
    eq: 'x = 2 \quad \text{lub} \quad x = -2'
    note: 'Druga metoda: po wyłączeniu $2$ w liczniku i skróceniu $(x + 2)$ dla $x \neq -2$ dostajemy $2(x - 2) = x - 2$. Nie wolno dzielić przez $(x - 2)$, bo zniknęłoby $x = 2$ – po przeniesieniu otrzymujemy $x - 2 = 0$, czyli $x = 2$.'
    op: 'Sprawdzamy przynależność obu liczb do dziedziny $D = \mathbb{R} \setminus \{-2\}$'
    why: 'Liczba $x = -2 \notin D$ zeruje mianownik, więc ją odrzucamy. Liczba $x = 2 \in D$ spełnia równanie (lewa strona $\frac{0}{4} = 0$, prawa strona $2 - 2 = 0$).'
result: 'Jedynym rozwiązaniem równania jest $x = 2$.'
```

```reveal
title: 'Zadanie 3: Nierówność kwadratowa przy ujemnym współczynniku a'
prompt: 'Rozwiąż nierówność $-2x^2 + 5x + 3 \ge 0$, a następnie wypisz wszystkie liczby całkowite, które ją spełniają.'
hint: 'Policz deltę i oba miejsca zerowe. Pamiętaj, że $a = -2 < 0$, więc parabola ma ramiona skierowane w dół!'
steps:
  - label: 'Krok 1 – Współczynniki i wyróżnik (delta)'
    text: 'Dla trójmianu $-2x^2 + 5x + 3$ odczytujemy $a = -2$, $b = 5$, $c = 3$:'
    eq: '\Delta = 5^2 - 4 \cdot (-2) \cdot 3 = 25 + 24 = 49'
    note: 'Stąd $\sqrt{\Delta} = 7$.'
    op: 'Obliczamy pierwsze miejsce zerowe $x_1 = \frac{-b - \sqrt{\Delta}}{2a}$'
    why: 'Ponieważ $\Delta > 0$, parabola przecina oś $OX$ w dwóch punktach. Uważamy na ujemny mianownik $2a = -4$!'
  - label: 'Krok 2 – Miejsca zerowe'
    eq: 'x_1 = \frac{-5 - 7}{2 \cdot (-2)} = \frac{-12}{-4} = 3'
    op: 'Obliczamy drugie miejsce zerowe $x_2 = \frac{-b + \sqrt{\Delta}}{2a}$'
    why: 'Bierzemy znak plus przed $\sqrt{\Delta}$.'
  - eq: 'x_2 = \frac{-5 + 7}{2 \cdot (-2)} = \frac{2}{-4} = -\frac{1}{2}'
    op: 'Szkicujemy parabolę ramionami w dół ($a = -2 < 0$) i odczytujemy przedział'
    why: 'Uwaga na pułapkę nr 5! Współczynnik $a$ jest ujemny, więc ramiona paraboli są skierowane w dół ($\cap$). Wartości większe lub równe zeru leżą między miejscami zerowymi, włącznie z nimi (bo znak to $\ge$).'
  - label: 'Krok 3 – Przedział rozwiązań i liczby całkowite'
    eq: 'x \in \left\langle -\frac{1}{2},\, 3 \right\rangle'
    op: 'Wypisujemy liczby całkowite należące do tego przedziału'
    why: 'Najmniejszą liczbą całkowitą większą lub równą $-\frac{1}{2}$ jest $0$ (bo $-1 < -\frac{1}{2}$), a największą jest $3$.'
  - eq: 'x \in \{0,\; 1,\; 2,\; 3\}'
result: 'Rozwiązaniem nierówności jest przedział $x \in \left\langle -\frac{1}{2},\, 3 \right\rangle$; spełniają ją $4$ liczby całkowite: $0, 1, 2, 3$.'
```

```reveal
title: 'Zadanie 4: Przesunięcie paraboli, postać kanoniczna i zbiór wartości'
prompt: 'Wykres funkcji kwadratowej $f(x) = x^2 - 6x + 5$ przesunięto o $2$ jednostki w prawo i o $3$ jednostki w górę, otrzymując wykres funkcji $g$. Wyznacz wzór funkcji $g$ w postaci kanonicznej, współrzędne jej wierzchołka oraz zbiór wartości funkcji $g$.'
hint: 'Wyznacz wierzchołek $W_f = (p, q)$ funkcji $f$, a potem przesuń go o wektor $[2, 3]$. Pamiętaj, że przesunięcie w prawo oznacza wpisanie $(x - 2)$ w miejsce $x$.'
steps:
  - label: 'Krok 1 – Wierzchołek i postać kanoniczna funkcji f'
    text: 'Dla $f(x) = x^2 - 6x + 5$ mamy $a = 1$, $b = -6$, $c = 5$. Obliczamy odciętą wierzchołka:'
    eq: 'p_f = \frac{-b}{2a} = \frac{6}{2} = 3'
    op: 'Obliczamy rzędną wierzchołka $q_f = f(3)$'
    why: 'Podstawienie $p_f = 3$ do wzoru funkcji jest szybsze i mniej podatne na błędy znaków niż wzór z deltą.'
  - eq: 'q_f = 3^2 - 6 \cdot 3 + 5 = 9 - 18 + 5 = -4'
    op: 'Zapisujemy funkcję $f$ w postaci kanonicznej $a(x - p)^2 + q$'
    why: 'Mamy $W_f = (3, -4)$ oraz $a = 1$, co ułatwia przesunięcie wykresu.'
  - eq: 'f(x) = (x - 3)^2 - 4'
    op: 'Przesuwamy wykres o $2$ w prawo i $3$ w górę: $g(x) = f(x - 2) + 3$'
    why: 'Uwaga na pułapkę nr 4! Przesunięcie w prawo o $2$ to podstawienie $(x - 2)$ w miejsce $x$, a w górę o $3$ to dodanie $3$. Równoważnie: wierzchołek $W_f = (3, -4)$ przesuwa się o wektor $[2, 3]$ do punktu $W_g = (5, -1)$.'
  - label: 'Krok 2 – Postać kanoniczna funkcji g'
    eq: 'g(x) = \left((x - 2) - 3\right)^2 - 4 + 3'
    op: 'Upraszczamy liczby wewnątrz i poza nawiasem'
    why: 'Współczynnik $a = 1$ nie ulega zmianie przy przesunięciu równoległym.'
  - eq: 'g(x) = (x - 5)^2 - 1'
    note: 'Odczytujemy wierzchołek $W_g = (5, -1)$.'
    op: 'Wyznaczamy zbiór wartości funkcji $g$'
    why: 'Ponieważ $a = 1 > 0$, ramiona paraboli są skierowane w górę, więc najmniejszą wartością jest $y_{\min} = q_g = -1$.'
  - label: 'Krok 3 – Zbiór wartości'
    eq: 'ZW_g = \langle -1,\, +\infty )'
result: '$g(x) = (x - 5)^2 - 1$, wierzchołek $W_g = (5, -1)$, zbiór wartości $ZW_g = \langle -1,\, +\infty )$.'
```

```reveal
title: 'Zadanie 5: Lokata bankowa, procent składany i podatek od odsetek'
prompt: 'Na dwuletnią lokatę o rocznym oprocentowaniu $5\%$ z roczną kapitalizacją odsetek wpłacono $10\,000\text{ zł}$. Po każdym roku bank nalicza odsetki i pobiera od nich $19\%$ podatku od zysków kapitałowych (w zadaniu przyjmujemy standardowy model maturalny bez pośredniego zaokrąglania kwot w trakcie trwania lokaty). Oblicz kwotę na koncie po $2$ latach (z dokładnością do $1\text{ gr}$) oraz łączny zysk netto.'
hint: 'Najpierw policz oprocentowanie netto po jednym roku: z $5\%$ zostaje $81\%$ odsetek. Potem wyznacz mnożnik roczny $q$ i zastosuj procent składany na $2$ okresy.'
steps:
  - label: 'Krok 1 – Oprocentowanie netto w jednym okresie (1 rok)'
    text: 'Podatek $19\%$ obejmuje wyłącznie wypracowane odsetki, więc zostaje $100\% - 19\% = 81\%$ (czyli $0{,}81$) odsetek:'
    eq: 'p_{\text{netto}} = 5\% \cdot 0{,}81 = 4{,}05\%'
    op: 'Wyznaczamy roczny mnożnik kapitału $q$'
    why: 'Uwaga na pułapki nr 6 i 7! Wzrost o $4{,}05\%$ oznacza mnożenie kapitału przez $q = 1 + 0{,}0405$.'
  - label: 'Krok 2 – Mnożnik kapitału (iloraz ciągu geometrycznego)'
    eq: 'q = 1 + 0{,}0405 = 1{,}0405'
    op: 'Obliczamy stan konta po 1. roku ($K_1 = K_0 \cdot q$)'
    why: 'Po pierwszym roku dopisane zostają odsetki netto $405\text{ zł}$.'
  - label: 'Krok 3 – Kapitał po 1. i 2. roku'
    eq: 'K_1 = 10\,000 \cdot 1{,}0405 = 10\,405\text{ zł}'
    op: 'Stosujemy procent składany dla $2$ okresów ($K_2 = K_0 \cdot q^2$)'
    why: 'W drugim roku oprocentowanie nalicza się już od całej kwoty $10\,405\text{ zł}$.'
  - eq: 'K_2 = 10\,000 \cdot (1{,}0405)^2 = 10\,000 \cdot 1{,}08264025'
    op: 'Wymnażamy i zaokrąglamy końcowy wynik do $1\text{ gr}$'
    why: 'Zgodnie z modelem maturalnym zaokrąglamy dopiero kwotę końcową.'
  - eq: 'K_2 = 10\,826{,}4025\text{ zł} \approx 10\,826{,}40\text{ zł}'
    op: 'Odejmujemy wpłacony kapitał $10\,000\text{ zł}$, aby obliczyć zysk netto'
    why: 'Łączny zysk netto to różnica między kwotą końcową a wpłaconym kapitałem początkowym.'
  - label: 'Krok 4 – Łączny zysk netto'
    eq: '10\,826{,}40\text{ zł} - 10\,000\text{ zł} = 826{,}40\text{ zł}'
    note: 'Kontrola rok po roku: w 1. roku odsetki brutto to $500\text{ zł}$, podatek $95\text{ zł}$, zysk netto $405\text{ zł}$; w 2. roku odsetki brutto od $10\,405\text{ zł}$ to $520{,}25\text{ zł}$, a podatek $98{,}8475\text{ zł}$ daje zysk netto $421{,}4025\text{ zł}$. Razem $405 + 421{,}4025 = 826{,}4025\text{ zł} \approx 826{,}40\text{ zł}$ (nawet przy bankowym zaokrągleniu podatku do $98{,}85\text{ zł}$ wynik jest taki sam).'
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
