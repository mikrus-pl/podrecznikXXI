---
title: "Równanie prostej y = ax + b oraz x = a: prosta przez dwa punkty i punkt przecięcia"
requirements: ["IV.9"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz geometryczny sens współczynnika kierunkowego a oraz wyrazu wolnego b w równaniu prostej y = ax + b,
  - uzasadnisz, dlaczego prostej pionowej nie da się zapisać w postaci kierunkowej, i zapiszesz jej równanie w postaci x = c,
  - wyznaczysz równanie prostej przechodzącej przez dwa dane punkty oraz sprawdzisz współliniowość trzech punktów,
  - znajdziesz punkt przecięcia dwóch prostych metodą układu równań i zinterpretujesz geometrycznie układy oznaczone, sprzeczne oraz nieoznaczone.
keywords: [równanie prostej, współczynnik kierunkowy, wyraz wolny, prosta pionowa, prosta przez dwa punkty, współliniowość, punkt przecięcia prostych, układ równań]
---

## Co oznacza znak drogowy „nachylenie 10%” i co ma wspólnego z równaniem prostej?

Gdy jedziesz górską szosą i mijasz żółty trójkąt z napisem **„10%”**, dostajesz bardzo konkretną informację matematyczną: na każde $100\text{ m}$ przejechane w poziomie droga wspina się o $10\text{ m}$ w pionie. Stosunek przyrostu wysokości do przesunięcia w poziomie wynosi:

$$
\frac{10\text{ m}}{100\text{ m}} = 0{,}1
$$

Dokładnie tym samym – miarą **stromości schodów** – jest współczynnik kierunkowy $a$ w równaniu prostej $y = ax + b$! Zamiast patrzeć na to równanie jak na zbiór abstrakcyjnych liter, rozłóżmy je na prosty obraz geometryczny, który od razu pokazuje, jak prosta leży w układzie współrzędnych.

## Co NAPRAWDĘ oznaczają liczby w równaniu y = ax + b?

```scene
model: matematyka/wykres-funkcji
title: Prosta y = ax + b – start i stromość
caption: 'Suwak b przesuwa punkt startu na osi y, suwak a zmienia stromość. Schodek pokazuje: krok o 1 w prawo, a w górę (albo w dół). Punkt na osi x możesz przeciągać.'
height: 520
params: { funkcja: liniowa }
controls:
  - { id: a, label: 'a – nachylenie', type: slider, min: -3, max: 3, step: 0.5, value: 2 }
  - { id: b, label: 'b – start na osi y', type: slider, min: -6, max: 6, step: 1, value: -1 }
  - { id: x, label: Argument x, type: slider, min: -6, max: 6, step: 0.5, value: 0 }
steps:
  - title: Wyraz wolny b – wysokość startu
    text: 'Prosta $y = 2x - 1$. Dla $x = 0$ zostaje samo $b$: prosta przecina oś $OY$ w punkcie $(0, -1)$.'
    focus: wyraz-wolny
    state: { a: 2, b: -1, x: 0 }
  - title: Współczynnik a – schodek
    text: 'Krok o $1$ w prawo podnosi prostą o $a = 2$. Tak samo jak znak „$10\%$” na drodze: zmiana wysokości na jednostkę drogi w poziomie.'
    focus: schodek
    state: { a: 2, b: -1, x: 1 }
  - title: Ujemne a – prosta opada
    text: 'Dla $y = -\frac{1}{2}x + 4$ każdy krok w prawo to $\frac{1}{2}$ w dół. Start na wysokości $4$.'
    focus: schodek
    state: { a: -0.5, b: 4, x: 2 }
  - title: 'a = 0 – prosta pozioma'
    text: 'Dla $y = 5$ krok w prawo niczego nie zmienia: wszystkie punkty leżą na wysokości $5$.'
    focus: wykres
    state: { a: 0, b: 5, x: 2 }
  - title: Prosta przez A(−2, 5) i B(4, −7)
    text: 'Z przykładu poniżej: $a = \frac{-7 - 5}{4 - (-2)} = -2$ i $b = 1$. Odczyt dla $x = -2$ daje $5$ – to punkt $A$. Przesuń suwak $x$ na $4$ i sprawdź punkt $B$.'
    focus: punkt
    state: { a: -2, b: 1, x: -2 }
parts:
  - id: wykres
    name: Prosta
    text: 'Wykres funkcji liniowej – stałe tempo zmian, więc linia prosta.'
  - id: wyraz-wolny
    name: 'Punkt (0, b)'
    text: 'Tu prosta przecina oś $OY$. Wartość dla $x = 0$ to dokładnie $b$.'
  - id: schodek
    name: 'Schodek: +1 w prawo, +a w górę'
    text: 'Gdy $x$ rośnie o $1$, wartość zmienia się o $a$. Dodatnie $a$ – w górę, ujemne – w dół, zero – poziomo.'
  - id: punkt
    name: Punkt odczytu
    text: 'Przeciągnij go po osi $x$ – odczytasz wartość funkcji.'
```

Prosta na płaszczyźnie to zbiór wszystkich punktów $(x, y)$, które spełniają pewien stały warunek łączący ich współrzędne. W postaci kierunkowej $y = ax + b$ występują tylko dwie liczby – i każda ma jedno, bardzo namacalne zadanie:

- **Wyraz wolny $b$** to **wysokość startu** na osi pionowej $OY$. Gdy wstawisz $x = 0$, otrzymujesz $y = a \cdot 0 + b$, czyli $y = b$ – prosta zawsze przecina oś $OY$ dokładnie w punkcie $(0, b)$.
- **Współczynnik kierunkowy $a$** to **stromość prostej** – mówi dokładnie, o ile zmienia się współrzędna $y$, kiedy przesuwasz się po osi $x$ o **$1$ jednostkę w prawo**.

```text
                          y ^            * B(x_B, y_B)
                            |          / |
                            |        /   | dy = y_B - y_A
                            |      /     |
                            |    *-------+
                            |  / A(x_A, y_A)
                      (0,b) * /      dx = x_B - x_A
                           /|
     ---------------------+-+-------------------------> x
                         /  | O(0,0)
```

Dlaczego dla dowolnych dwóch punktów $A = (x_A, y_A)$ i $B = (x_B, y_B)$ leżących na tej samej niepionowej prostej ($x_A \neq x_B$) współczynnik kierunkowy wynosi:

$$
a = \frac{y_B - y_A}{x_B - x_A}
$$

Możesz to zobaczyć na dwa sposoby – obrazem i rachunkiem. **Obrazem**: prosta ma wszędzie jednakowe nachylenie; przechodząc z $A$ do $B$, pokonujesz w poziomie $\Delta x = x_B - x_A$, a w pionie $\Delta y = y_B - y_A$, więc ich iloraz to zmiana wysokości na **jeden krok w prawo** (z poprzedniego rozdziału pamiętasz też, że ten iloraz równa się $\operatorname{tg}\alpha$). **Rachunkiem** – zobacz trzy krótkie kroki wyprowadzenia:

```derivation
title: 'Wyprowadzenie wzoru na współczynnik kierunkowy a'
intro: 'Skoro punkty $A = (x_A, y_A)$ i $B = (x_B, y_B)$ leżą na prostej $y = ax + b$, ich współrzędne spełniają oba równania:'
steps:
  - eq: '\begin{cases} y_B = a x_B + b \\ y_A = a x_A + b \end{cases}'
    op: 'Odejmujemy drugie równanie od pierwszego stronami'
    why: 'Wyraz wolny $b$ występuje w obu równaniach z tym samym znakiem, więc odejmowanie stronami natychmiast go usuwa.'
  - eq: 'y_B - y_A = a x_B - a x_A'
    op: 'Wyłączamy współczynnik $a$ przed nawias'
    why: 'Chcemy wyizolować niewiadomą $a$, grupując różnicę pierwszych współrzędnych.'
  - eq: 'y_B - y_A = a(x_B - x_A)'
    op: 'Dzielimy obie strony przez $x_B - x_A$ (wiemy, że $x_A \neq x_B$)'
    why: 'Ponieważ prosta nie jest pionowa, różnica $x_B - x_A$ jest różna od zera i dzielenie jest uprawnione.'
  - eq: 'a = \frac{y_B - y_A}{x_B - x_A}'
result: 'Współczynnik kierunkowy każdej niepionowej prostej to iloraz różnicy rzędnych przez różnicę odciętych.'
```

- Gdy $a > 0$, z każdym krokiem w prawo idziesz **w górę** (prosta rosnąca).
- Gdy $a < 0$, z każdym krokiem w prawo schodzisz **w dół** (prosta malejąca).
- Gdy $a = 0$, wysokość wcale się nie zmienia (prosta **pozioma**: $y = b$).

## Wyjątek, o którym nie wolno zapomnieć: prosta pionowa x = c

Spróbuj teraz zapisać wzorem $y = ax + b$ pionową prostą przechodzącą przez punkty $A = (3, 1)$ oraz $B = (3, 7)$. Podstawmy ich współrzędne do wzoru na współczynnik kierunkowy:

$$
a = \frac{7 - 1}{3 - 3} = \frac{6}{0}
$$

Natychmiast trafiamy na **dzielenie przez zero**! Pionowa ściana nie ma skończonej stromości – żaden współczynnik kierunkowy $a$ jej nie opisze (pamiętasz też, że $\operatorname{tg} 90^\circ$ nie istnieje!). Co więcej, prosta pionowa **nie jest wykresem funkcji**, ponieważ jednemu argumentowi $x = 3$ odpowiada na niej nieskończenie wiele różnych wartości $y$ ($1, 2, 7, -100, \dots$).

Jak więc zapisać taką prostą? Zastanów się, jaka jedna własność łączy **wszystkie** punkty leżące na pionowej prostej przechodzącej przez $(3, 1)$ i $(3, 7)$: każdy z nich ma pierwszą współrzędną równą $3$, a współrzędna $y$ jest zupełnie dowolna! Dlatego równanie tej prostej ma najprostszy możliwy zapis:

$$
x = 3
$$

```callout
kind: definicja
title: Dwa rodzaje równań prostych w układzie współrzędnych
text: 'Każdą **prostą niepionową** można zapisać w **postaci kierunkowej** $y = ax + b$, gdzie $a$ to współczynnik kierunkowy, a $b$ to rzędna punktu przecięcia z osią $OY$. Każda **prosta pionowa** (równoległa do osi $OY$) nie ma współczynnika kierunkowego i ma równanie postaci $x = c$, gdzie $c$ jest stałą liczbą rzeczywistą (w niektórych zadaniach zapisuje się ją też jako $x = a$, ale litera $c$ pozwala nie mylić tej stałej ze współczynnikiem kierunkowym).'
```

| Typ prostej | Przykładowe równanie | Współczynnik $a$ | Opis geometryczny |
| :--- | :---: | :---: | :--- |
| Rosnąca | $y = 2x - 1$ | $a = 2 > 0$ | Wznosi się w górę w prawo |
| Malejąca | $y = -\frac{1}{2}x + 4$ | $a = -\frac{1}{2} < 0$ | Opada w dół w prawo |
| Pozioma (równoległa do $OX$) | $y = 5$ | $a = 0$ | Wszystkie punkty na wysokości $5$ |
| Pionowa (równoległa do $OY$) | $x = -3$ | nie istnieje | Wszystkie punkty o pierwszej współrzędnej $-3$ |

## Jak wyznaczyć prostą przez dwa punkty i sprawdzić współliniowość?

Przez każde dwa różne punkty na płaszczyźnie przechodzi dokładnie jedna prosta. Zobacz uporządkowany przepis, dzięki któremu wyznaczysz jej równanie bez żadnej pomyłki:

```steps
title: Wyznaczanie równania prostej przez dwa punkty A(x_A, y_A) i B(x_B, y_B)
steps:
  - icon: 🚧
    title: 'Krok 1: Sprawdź, czy prosta nie jest pionowa!'
    text: 'Porównaj pierwsze współrzędne: jeśli $x_A = x_B$, nie licz współczynnika $a$ – prosta jest pionowa i od razu piszesz odpowiedź $x = x_A$.'
  - icon: 📐
    title: 'Krok 2: Oblicz współczynnik kierunkowy $a$'
    text: 'Gdy $x_A \neq x_B$, oblicz nachylenie ze wzoru $a = \frac{y_B - y_A}{x_B - x_A}$. Pilnuj kolejności: jeśli w liczniku zaczynasz od $y_B$, to w mianowniku też musisz zacząć od $x_B$!'
  - icon: 🎯
    title: 'Krok 3: Wyznacz wyraz wolny $b$'
    text: 'Wstaw obliczone $a$ oraz współrzędne **jednego** z punktów (np. $A$) do równania $y = ax + b$ i rozwiąż proste równanie z niewiadomą $b$.'
  - icon: ✅
    title: 'Krok 4: Sprawdź wynik na drugim punkcie'
    text: 'Wstaw współrzędne drugiego punktu ($B$) do gotowego wzoru $y = ax + b$. Jeśli lewa strona wyjdzie równa prawej, równanie jest w stu procentach poprawne!'
done: Gotowe – możesz teraz sprawdzać nawet współliniowość trzeciego punktu!
```

```derivation
title: 'Przykład 1: Prosta przez dwa punkty i test współliniowości'
intro: 'Wyznacz równanie prostej przechodzącej przez punkty $A = (-2, 5)$ oraz $B = (4, -7)$, a następnie sprawdź, czy punkt $C = (1, -1)$ leży na tej samej prostej (czy punkty $A, B, C$ są **współliniowe**).'
steps:
  - label: 'Krok 1 – Współczynnik kierunkowy prostej $AB$'
    text: 'Pierwsze współrzędne są różne ($-2 \neq 4$), więc prosta nie jest pionowa. Obliczamy nachylenie:'
    eq: 'a = \frac{y_B - y_A}{x_B - x_A} = \frac{-7 - 5}{4 - (-2)}'
    op: 'Upraszczamy licznik i mianownik'
    why: 'W mianowniku dwa minusy dają plus: $4 - (-2) = 6$.'
  - eq: 'a = \frac{-12}{6} = -2'
    op: 'Podstawiamy $a = -2$ oraz punkt $A = (-2, 5)$ do równania $y = ax + b$'
    why: 'Aby wyznaczyć wyraz wolny $b$, wykorzystujemy jeden ze znanych punktów prostej.'
  - label: 'Krok 2 – Wyznaczenie wyrazu wolnego $b$'
    eq: '5 = -2 \cdot (-2) + b'
    op: 'Obliczamy iloczyn $-2 \cdot (-2) = 4$'
    why: 'Iloczyn dwóch liczb ujemnych jest dodatni.'
  - eq: '5 = 4 + b'
    op: 'Odejmujemy $4$ od obu stron'
    why: 'Wyznaczamy szukaną wartość $b$.'
  - eq: 'b = 1'
    note: 'Szukana prosta ma równanie $y = -2x + 1$.'
    op: 'Kontrolujemy równanie na punkcie $B = (4, -7)$'
    why: 'Podstawienie drugiego punktu to szybka weryfikacja, czy nie wkradł się błąd rachunkowy.'
  - label: 'Krok 3 – Kontrola na punkcie $B$'
    eq: 'y = -2 \cdot 4 + 1 = -7 = y_B'
    note: 'Lewa i prawa strona są równe – równanie prostej jest poprawne.'
    op: 'Sprawdzamy, czy punkt $C = (1, -1)$ leży na prostej $y = -2x + 1$'
    why: 'Trzy punkty są współliniowe wtedy i tylko wtedy, gdy trzeci punkt spełnia równanie prostej wyznaczonej przez dwa pierwsze.'
  - label: 'Krok 4 – Test współliniowości dla punktu $C$'
    eq: 'y = -2 \cdot 1 + 1 = -1 = y_C'
result: 'Prosta $AB$ ma równanie **$y = -2x + 1$**, a ponieważ punkt $C = (1, -1)$ spełnia to równanie, **punkty $A, B, C$ są współliniowe**!'
```

*(Alternatywnie współliniowość można sprawdzić przez porównanie nachyleń z tego samego punktu: $a_{AC} = \frac{-1 - 5}{1 - (-2)} = -2$, czyli $a_{AC} = a_{AB}$. Gdyby zaś wszystkie trzy punkty miały tę samą pierwszą współrzędną $x_A = x_B = x_C$, leżałyby wspólnie na jednej prostej pionowej $x = x_A$).*

## Punkt przecięcia dwóch prostych – geometria spotyka algebrę

```scene
model: matematyka/dwie-proste
title: Dwie proste – jeden punkt, żaden albo nieskończenie wiele
caption: 'Prosta I jest stała, prostą II zmieniasz suwakami (zapis a·x + b·y = c). Scena sama rozpoznaje, czy proste się przecinają, są równoległe, czy się pokrywają.'
height: 480
params: { tryb: uklad, a1: 2, b1: -1, c1: 3 }
controls:
  - { id: a2, label: 'II: współczynnik przy x', type: slider, min: -6, max: 6, step: 1, value: 1 }
  - { id: b2, label: 'II: współczynnik przy y', type: slider, min: -6, max: 6, step: 1, value: 1 }
  - { id: c2, label: 'II: prawa strona', type: slider, min: -12, max: 12, step: 1, value: 6 }
steps:
  - title: Punkt leżący na obu prostych
    text: 'Prosta I to $y = 2x - 3$, czyli $2x - y = 3$; prosta II to $y = -x + 6$, czyli $x + y = 6$. Punkt wspólny spełnia **oba** równania naraz: $P = (3, 3)$.'
    focus: punkt-wspolny
    state: { a1: 2, b1: -1, c1: 3, a2: 1, b2: 1, c2: 6 }
  - title: Równoległe – układ sprzeczny
    text: 'Proste $y = 2x + 1$ i $y = 2x + 6$ mają to samo nachylenie i różne $b$. Odejmowanie równań daje fałsz $0 = 5$ – nie ma punktu wspólnego.'
    focus: rachunek
    state: { a1: 2, b1: -1, c1: -1, a2: 2, b2: -1, c2: -6 }
  - title: Pokrywające się – układ nieoznaczony
    text: 'Prosta $4x - 2y + 2 = 0$ to po podzieleniu przez $-2$ znowu $y = 2x + 1$. Rachunek daje $0 = 0$ – każdy punkt prostej jest wspólny.'
    focus: rachunek
    state: { a1: 2, b1: -1, c1: -1, a2: 4, b2: -2, c2: -2 }
  - title: Prosta pionowa x = 3
    text: 'Gdy współczynnik przy $y$ wynosi $0$, zostaje $x = 3$ – prosta pionowa, bez współczynnika kierunkowego. Przecina $y = 2x - 3$ w punkcie $(3, 3)$.'
    focus: prosta-2
    state: { a1: 2, b1: -1, c1: 3, a2: 1, b2: 0, c2: 3 }
parts:
  - id: prosta-1
    name: Prosta I
    text: 'Stała prosta z przykładu.'
  - id: prosta-2
    name: Prosta II
    text: 'Zmieniasz ją suwakami. Gdy współczynnik przy $y$ to $0$, prosta jest pionowa.'
  - id: punkt-wspolny
    name: Punkt wspólny
    text: 'Jego współrzędne spełniają oba równania – to rozwiązanie układu.'
  - id: rachunek
    name: Rachunek
    text: 'Rodzaj układu: jeden punkt wspólny, sprzeczny (proste równoległe) albo nieoznaczony (ta sama prosta).'
```

Co to znaczy w języku współrzędnych, że dwie proste $k$ i $l$ przecinają się w pewnym punkcie $P = (x, y)$? Dokładnie tyle, że ten jeden punkt **leży jednocześnie na prostej $k$ i na prostej $l$** – więc jego współrzędne $x$ oraz $y$ spełniają **oba równania w tym samym czasie**!

Dlatego szukanie punktu przecięcia dwóch prostych to dokładnie **rozwiązanie układu ich równań**.

```derivation
title: 'Przykład 2: Wyznaczenie punktu przecięcia prostych'
intro: 'Wyznacz współrzędne punktu przecięcia prostych $k\colon y = 2x - 3$ oraz $l\colon y = -x + 6$.'
steps:
  - label: 'Krok 1 – Zapisanie układu równań'
    eq: '\begin{cases} y = 2x - 3 \\ y = -x + 6 \end{cases}'
    op: 'Przyrównujemy prawe strony obu równań'
    why: 'W obu równaniach po lewej stronie stoi samo $y$, więc dla punktu wspólnego wyrażenia $2x - 3$ oraz $-x + 6$ muszą być sobie równe.'
  - label: 'Krok 2 – Rozwiązanie równania względem $x$'
    eq: '2x - 3 = -x + 6'
    op: 'Dodajemy $x$ oraz $3$ do obu stron równania'
    why: 'Grupujemy wyrazy z niewiadomą $x$ po lewej stronie, a liczby po prawej.'
  - eq: '3x = 9'
    op: 'Dzielimy obie strony przez $3$'
    why: 'Wyznaczamy pierwszą współrzędną punktu przecięcia.'
  - eq: 'x = 3'
    op: 'Podstawiamy $x = 3$ do pierwszego równania $y = 2x - 3$'
    why: 'Potrzebujemy jeszcze drugiej współrzędnej $y$ punktu przecięcia.'
  - label: 'Krok 3 – Obliczenie współrzędnej $y$ i sprawdzenie'
    eq: 'y = 2 \cdot 3 - 3 = 3'
    note: 'Sprawdzenie w drugim równaniu: $y = -3 + 6 = 3$. Zgadza się!'
result: 'Proste $k$ i $l$ przecinają się w punkcie **$P = (3, 3)$**.'
```

A co się dzieje, gdy w trakcie rozwiązywania układu niewiadoma $x$ nagle znika? To nie awaria rachunków, tylko ważna informacja geometryczna!

| Wynik układu równań | Liczba rozwiązań | Położenie prostych na płaszczyźnie | Przykład |
| :--- | :---: | :--- | :--- |
| Konkretna para $(x, y)$ (układ oznaczony) | $1$ | Proste przecinają się w jednym punkcie ($a_1 \neq a_2$, albo jedna z nich jest pionowa, a druga niepionowa) | $y = 2x - 3$ i $y = -x + 6$ |
| Sprzeczność, np. $0 = 5$ (układ sprzeczny) | $0$ | Proste są **równoległe i rozłączne** ($a_1 = a_2$, $b_1 \neq b_2$, albo dwie pionowe $x = c_1, x = c_2$ dla $c_1 \neq c_2$) | $y = 2x + 1$ i $y = 2x + 6$ |
| Tożsamość, np. $0 = 0$ (układ nieoznaczony) | nieskończenie wiele | Proste **pokrywają się** – to ta sama prosta ($a_1 = a_2$, $b_1 = b_2$) | $y = 2x + 1$ i $4x - 2y + 2 = 0$ |

```callout
kind: wskazowka
title: Co zrobić, gdy prosta jest podana w postaci ogólnej Ax + By + C = 0?
text: 'Czasem w zadaniu prosta jest zapisana na przykład jako $2x + 3y - 6 = 0$. Jeśli $B \neq 0$, wystarczy wyznaczyć z tego równania $y$: najpierw przenosimy pozostałe wyrazy na drugą stronę ($3y = -2x + 6$), a potem dzielimy przez $3$, otrzymując $y = -\frac{2}{3}x + 2$. Od razu widzisz współczynnik kierunkowy $a = -\frac{2}{3}$ oraz wyraz wolny $b = 2$! Jeśli natomiast $B = 0$ (np. $2x - 8 = 0$), wyznaczasz $x = 4$ – to prosta pionowa.'
```

## Ćwiczenia do samodzielnego rozwiązania

```match
title: Połącz równanie prostej z jej opisem geometrycznym
pairs:
  - { left: '$y = 3x - 2$', right: 'prosta rosnąca, przecina oś $OY$ w punkcie $(0, -2)$' }
  - { left: '$y = -2x + 5$', right: 'prosta malejąca, przecina oś $OY$ w punkcie $(0, 5)$' }
  - { left: '$y = 4$', right: 'prosta pozioma, równoległa do osi $OX$' }
  - { left: '$x = -3$', right: 'prosta pionowa, równoległa do osi $OY$' }
  - { left: '$2x + y - 4 = 0$', right: 'ta sama prosta co $y = -2x + 4$' }
```

```reveal
title: 'Zadanie 1: Równanie prostej przez dwa punkty i punkty przecięcia z osiami'
prompt: 'Wyznacz równanie prostej przechodzącej przez punkty $A = (-3, -4)$ i $B = (3, 8)$, a następnie podaj współrzędne punktów przecięcia tej prostej z osią $OX$ oraz osią $OY$.'
hint: 'Oblicz najpierw $a = \frac{y_B - y_A}{x_B - x_A}$ (pamiętaj o podwójnych minusach!), potem wyznacz $b$. Punkt przecięcia z osią $OY$ ma $x = 0$, a punkt przecięcia z osią $OX$ ma $y = 0$.'
steps:
  - label: 'Krok 1 – Współczynnik kierunkowy prostej $AB$'
    eq: 'a = \frac{8 - (-4)}{3 - (-3)} = \frac{12}{6} = 2'
    op: 'Podstawiamy $a = 2$ i punkt $B = (3, 8)$ do równania $y = ax + b$'
    why: 'Wybieramy punkt $B$, ponieważ ma dodatnie współrzędne i upraszcza rachunek.'
  - label: 'Krok 2 – Wyznaczenie wyrazu wolnego $b$'
    eq: '8 = 2 \cdot 3 + b'
    op: 'Obliczamy $2 \cdot 3 = 6$ i odejmujemy $6$ od obu stron'
    why: 'Wyznaczamy niewiadomą $b$.'
  - eq: 'b = 2'
    note: 'Równanie prostej to $y = 2x + 2$ (sprawdzenie dla $A$: $2 \cdot (-3) + 2 = -4$, zgadza się).'
    op: 'Odczytujemy punkt przecięcia z osią $OY$ (dla $x = 0$)'
    why: 'Każdy punkt na osi $OY$ ma $x = 0$, więc rzędna jest równa wyrazowi wolnemu $b = 2$.'
  - label: 'Krok 3 – Przecięcie z osią $OY$'
    eq: 'y = 2 \cdot 0 + 2 = 2'
    note: 'Punkt przecięcia z osią $OY$ to $(0, 2)$.'
    op: 'Wstawiamy $y = 0$, aby znaleźć punkt przecięcia z osią $OX$'
    why: 'Każdy punkt leżący na osi $OX$ ma drugą współrzędną równą $0$.'
  - label: 'Krok 4 – Przecięcie z osią $OX$'
    eq: '2x + 2 = 0'
    op: 'Odejmujemy $2$ od obu stron i dzielimy przez $2$'
    why: 'Rozwiązujemy równanie liniowe względem $x$.'
  - eq: 'x = -1'
result: 'Równanie prostej to **$y = 2x + 2$**. Przecina ona oś $OY$ w punkcie **$(0, 2)$**, a oś $OX$ w punkcie **$(-1, 0)$**.'
```

```reveal
title: 'Zadanie 2: Parametr zapewniający współliniowość trzech punktów'
prompt: 'Dla jakiej wartości liczby $m$ punkty $A = (1, 2)$, $B = (3, 6)$ oraz $C = (5, m)$ leżą na jednej prostej?'
hint: 'Wyznacz najpierw równanie prostej $AB$ (albo sam współczynnik kierunkowy $a_{AB}$), a następnie wstaw współrzędne punktu $C = (5, m)$, aby spełniał to samo równanie.'
steps:
  - label: 'Krok 1 – Współczynnik kierunkowy prostej $AB$'
    eq: 'a_{AB} = \frac{6 - 2}{3 - 1} = \frac{4}{2} = 2'
    op: 'Podstawiamy $a = 2$ oraz punkt $A = (1, 2)$ do $y = ax + b$'
    why: 'Wyznaczamy pełne równanie prostej przechodzącej przez punkty $A$ i $B$.'
  - label: 'Krok 2 – Równanie prostej $AB$'
    eq: '2 = 2 \cdot 1 + b'
    op: 'Odejmujemy $2$ od obu stron'
    why: 'Wyznaczamy wyraz wolny $b$.'
  - eq: 'b = 0'
    note: 'Prosta $AB$ ma równanie $y = 2x$.'
    op: 'Podstawiamy współrzędne punktu $C = (5, m)$ do równania $y = 2x$'
    why: 'Punkt $C$ leży na prostej $AB$ wtedy i tylko wtedy, gdy jego współrzędne spełniają jej równanie.'
  - label: 'Krok 3 – Wyznaczenie parametru $m$'
    eq: 'm = 2 \cdot 5 = 10'
    note: 'Ten sam wynik daje zrównanie nachyleń: z równania $\frac{m - 6}{5 - 3} = 2$ dostajemy $m - 6 = 4$, czyli $m = 10$.'
result: 'Punkty $A, B, C$ są współliniowe dla **$m = 10$**.'
```

```reveal
title: 'Zadanie 3: Punkt przecięcia prostych w różnych postaciach'
prompt: 'Wyznacz współrzędne punktu przecięcia prostej $k\colon y = \frac{1}{2}x + 1$ oraz prostej $l\colon 3x + 2y - 10 = 0$.'
hint: 'Możesz przekształcić równanie prostej $l$ do postaci kierunkowej $y = ax + b$ i przyrównać prawe strony – albo wstawić $y = \frac{1}{2}x + 1$ wprost do równania prostej $l$ metodą podstawiania!'
steps:
  - label: 'Krok 1 – Przekształcenie prostej $l$ do postaci kierunkowej'
    eq: '3x + 2y - 10 = 0'
    op: 'Przenosimy $3x$ oraz $-10$ na prawą stronę'
    why: 'Chcemy zostawić po lewej stronie tylko wyraz z niewiadomą $y$.'
  - eq: '2y = -3x + 10'
    op: 'Dzielimy obie strony przez $2$'
    why: 'Otrzymujemy postać kierunkową prostej $l$, którą łatwo zestawić z prostą $k$.'
  - eq: 'y = -\frac{3}{2}x + 5'
    op: 'Przyrównujemy prawe strony równań prostych $k$ i $l$'
    why: 'W punkcie przecięcia obie proste mają tę samą wartość $y$ dla tego samego $x$.'
  - label: 'Krok 2 – Wyznaczenie współrzędnej $x$'
    eq: '\frac{1}{2}x + 1 = -\frac{3}{2}x + 5'
    op: 'Przenosimy wyrazy z $x$ na lewo, a liczby na prawo'
    why: 'Dodajemy $\frac{3}{2}x$ i odejmujemy $1$ od obu stron równania.'
  - eq: '\frac{1}{2}x + \frac{3}{2}x = 5 - 1'
    op: 'Redukujemy wyrazy podobne'
    why: 'Ułamki mają wspólny mianownik $2$, więc $\frac{1}{2} + \frac{3}{2} = \frac{4}{2} = 2$.'
  - eq: '2x = 4'
    op: 'Dzielimy obie strony przez $2$'
    why: 'Wyznaczamy pierwszą współrzędną punktu przecięcia.'
  - eq: 'x = 2'
    op: 'Podstawiamy $x = 2$ do równania prostej $k$'
    why: 'Obliczamy drugą współrzędną $y$ punktu przecięcia.'
  - label: 'Krok 3 – Wyznaczenie współrzędnej $y$ i sprawdzenie'
    eq: 'y = \frac{1}{2} \cdot 2 + 1 = 2'
    note: 'Sprawdzenie w równaniu prostej $l$: $3 \cdot 2 + 2 \cdot 2 - 10 = 6 + 4 - 10 = 0$. Zgadza się!'
result: 'Proste $k$ i $l$ przecinają się w punkcie **$P = (2, 2)$**.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Dlaczego prostej przechodzącej przez punkty $(4, -1)$ i $(4, 5)$ nie można zapisać w postaci $y = ax + b$?'
    options:
      - text: 'Ponieważ jest to prosta pionowa ($x = 4$) – nie ma współczynnika kierunkowego (w mianowniku wzoru na $a$ pojawia się zero) i nie jest wykresem funkcji.'
        correct: true
      - text: 'Ponieważ jeden z punktów ma ujemną drugą współrzędną.'
        feedback: 'Ujemne współrzędne nie stanowią żadnego problemu dla równania $y = ax + b$. Kłopotem jest identyczna pierwsza współrzędna obu punktów ($x_A = x_B = 4$).'
      - text: 'Ponieważ jej współczynnik kierunkowy wynosi $0$.'
        feedback: 'Współczynnik kierunkowy $a = 0$ mają proste **poziome** (typu $y = 4$), które jak najbardziej pasują do wzoru $y = 0 \cdot x + 4$. Prosta pionowa $x = 4$ w ogóle nie ma współczynnika kierunkowego.'
    explanation: |
      Oba punkty mają $x = 4$, więc prosta jest pionowa i ma równanie $x = 4$. Próba wyliczenia współczynnika kierunkowego prowadzi do dzielenia przez zero:

      $$
      a = \frac{5 - (-1)}{4 - 4} = \frac{6}{0}
      $$
  - question: 'Ile wynosi współczynnik kierunkowy prostej przechodzącej przez punkty $A = (-1, 7)$ oraz $B = (3, -1)$?'
    options:
      - text: '$-2$'
        correct: true
      - text: '$2$'
        feedback: 'Sprawdź znaki: w liczniku mamy $-1 - 7 = -8$, a w mianowniku $3 - (-1) = 4$. Iloraz wynosi $-2$ – gdy $x$ rośnie, wysokość $y$ spada, więc prosta maleje ($a < 0$).'
      - text: '$-\frac{1}{2}$'
        feedback: 'We wzorze $a = \frac{y_B - y_A}{x_B - x_A}$ w liczniku stoi różnica współrzędnych $y$ ($-8$), a w mianowniku różnica współrzędnych $x$ ($4$), a nie odwrotnie!'
    explanation: |
      Podstawiamy współrzędne punktów do wzoru na współczynnik kierunkowy:

      $$
      a = \frac{-1 - 7}{3 - (-1)}
      $$

      Po uproszczeniu licznika i mianownika otrzymujemy:

      $$
      a = \frac{-8}{4} = -2
      $$
  - question: 'Ile punktów wspólnych mają proste o równaniach $y = 3x + 1$ oraz $y = 3x - 4$?'
    options:
      - text: 'Zero – proste są równoległe i rozłączne.'
        correct: true
      - text: 'Jeden – przecinają się w punkcie $(0, 3)$.'
        feedback: 'Gdy przyrównasz $3x + 1 = 3x - 4$, dostajesz sprzeczność $1 = -4$. Żaden punkt nie spełnia obu równań jednocześnie!'
      - text: 'Nieskończenie wiele – proste się pokrywają.'
        feedback: 'Proste pokrywają się tylko wtedy, gdy mają identyczne zarówno $a$, jak i $b$. Tutaj $1 \neq -4$, więc jedna prosta leży o $5$ jednostek wyżej od drugiej.'
    explanation: 'Obie proste mają identyczne nachylenie ($a = 3$), ale różne wysokości przecięcia z osią $OY$ ($1$ i $-4$), dlatego nigdy się nie przetną.'
  - question: 'W którym punkcie prosta $y = -2x + 6$ przecina prostą pionową $x = 2$?'
    options:
      - text: '$(2, 2)$'
        correct: true
      - text: '$(3, 0)$'
        feedback: '$(3, 0)$ to punkt przecięcia prostej $y = -2x + 6$ z osią $OX$ (czyli z prostą $y = 0$), a nie z prostą $x = 2$.'
      - text: '$(2, 10)$'
        feedback: 'Uwaga na znak minus przy $-2x$: po podstawieniu $x = 2$ dostajesz $-4 + 6$, co daje $y = 2$.'
    explanation: |
      Każdy punkt na prostej pionowej $x = 2$ ma pierwszą współrzędną równą $2$. Podstawiamy $x = 2$ do równania drugiej prostej:

      $$
      y = -2 \cdot 2 + 6
      $$

      $$
      y = -4 + 6 = 2
      $$

      Proste przecinają się w punkcie $(2, 2)$.
```

## Podsumowanie

- W równaniu kierunkowym prostej $y = ax + b$ liczba $a$ określa **nachylenie** (zmianę $y$ na jeden krok w prawo), a liczba $b$ wyznacza punkt przecięcia z osią $OY$: $(0, b)$.
- Współczynnik kierunkowy prostej przechodzącej przez dwa punkty $A(x_A, y_A)$ i $B(x_B, y_B)$ (dla $x_A \neq x_B$) wynosi $a = \frac{y_B - y_A}{x_B - x_A}$.
- Prostej pionowej nie można zapisać w postaci $y = ax + b$ (nie jest funkcją i nie ma współczynnika kierunkowego) – jej równanie ma zawsze postać **$x = c$**.
- Trzy punkty $A, B, C$ są **współliniowe**, gdy trzeci punkt spełnia równanie prostej wyznaczonej przez dwa pierwsze (równoważnie: $a_{AB} = a_{AC}$ dla prostych niepionowych, a dla pionowych $x_A = x_B = x_C$).
- Punkt przecięcia dwóch prostych znajdujesz, rozwiązując **układ ich równań**: jedno rozwiązanie oznacza przecięcie, układ sprzeczny oznacza proste równoległe rozłączne, a układ nieoznaczony oznacza proste pokrywające się.
