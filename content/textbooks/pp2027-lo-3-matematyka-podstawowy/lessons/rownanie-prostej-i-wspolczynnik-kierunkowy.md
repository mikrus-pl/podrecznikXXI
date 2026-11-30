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

Prosta na płaszczyźnie to zbiór wszystkich punktów $(x, y)$, które spełniają pewien stały warunek łączący ich współrzędne. W postaci kierunkowej $y = ax + b$ występują tylko dwie liczby – i każda ma jedno, bardzo namacalne zadanie:

- **Wyraz wolny $b$** to **wysokość startu** na osi pionowej $OY$. Gdy wstawisz $x = 0$, otrzymujesz $y = a \cdot 0 + b = b$, więc prosta zawsze przecina oś $OY$ dokładnie w punkcie $(0, b)$.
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

Możesz to zobaczyć na dwa sposoby – obrazem i rachunkiem. **Obrazem**: prosta ma wszędzie jednakowe nachylenie; przechodząc z $A$ do $B$, pokonujesz w poziomie $\Delta x = x_B - x_A$, a w pionie $\Delta y = y_B - y_A$, więc ich iloraz to zmiana wysokości na **jeden krok w prawo** (z poprzedniego rozdziału pamiętasz też, że ten iloraz równa się $\operatorname{tg}\alpha$). **Rachunkiem**: skoro oba punkty leżą na prostej $y = ax + b$, to $y_B = a x_B + b$ oraz $y_A = a x_A + b$. Gdy odejmiesz oba równania stronami, wyraz wolny $b$ znika: $y_B - y_A = a(x_B - x_A)$, skąd od razu wynika wzór na $a$!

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

### Przykład 1: Prosta przez dwa punkty i test współliniowości

Wyznacz równanie prostej przechodzącej przez punkty $A = (-2, 5)$ oraz $B = (4, -7)$, a następnie sprawdź, czy punkt $C = (1, -1)$ leży na tej samej prostej (czyli czy punkty $A, B, C$ są **współliniowe**).

1. Pierwsze współrzędne są różne ($-2 \neq 4$), więc prosta nie jest pionowa. Obliczamy współczynnik kierunkowy:
   $$
   a = \frac{y_B - y_A}{x_B - x_A} = \frac{-7 - 5}{4 - (-2)} = \frac{-12}{6} = -2
   $$
2. Równanie ma postać $y = -2x + b$. Podstawiamy współrzędne punktu $A = (-2, 5)$:
   $$
   5 = -2 \cdot (-2) + b \implies 5 = 4 + b \implies b = 1
   $$
   Szukana prosta ma równanie **$y = -2x + 1$**.
3. Kontrola na punkcie $B = (4, -7)$: $-2 \cdot 4 + 1 = -8 + 1 = -7 = y_B$. Zgadza się!
4. Sprawdzamy, czy punkt $C = (1, -1)$ spełnia równanie $y = -2x + 1$:
   $$
   -2 \cdot 1 + 1 = -1 = y_C
   $$
   Lewa strona równa się prawej, więc **punkt $C$ leży na prostej $AB$ – punkty $A, B, C$ są współliniowe!** (Alternatywnie można policzyć nachylenie $a_{AC} = \frac{-1 - 5}{1 - (-2)} = \frac{-6}{3} = -2 = a_{AB}$ – równe nachylenia z tego samego punktu $A$ również dowodzą współliniowości; a gdyby punkty miały tę samą pierwszą współrzędną $x_A = x_B = x_C$, wszystkie trzy leżałyby na jednej prostej pionowej $x = x_A$).

## Punkt przecięcia dwóch prostych – geometria spotyka algebrę

Co to znaczy w języku współrzędnych, że dwie proste $k$ i $l$ przecinają się w pewnym punkcie $P = (x, y)$? Dokładnie tyle, że ten jeden punkt **leży jednocześnie na prostej $k$ i na prostej $l$** – więc jego współrzędne $x$ oraz $y$ spełniają **oba równania w tym samym czasie**!

Dlatego szukanie punktu przecięcia dwóch prostych to dokładnie **rozwiązanie układu ich równań**.

### Przykład 2: Wyznaczenie punktu przecięcia prostych

Wyznacz współrzędne punktu przecięcia prostych $k\colon y = 2x - 3$ oraz $l\colon y = -x + 6$.

1. Zapisujemy układ równań:
   $$
   \begin{cases} y = 2x - 3 \\ y = -x + 6 \end{cases}
   $$
2. Ponieważ oba równania mają po lewej stronie samo $y$, przyrównujemy prawe strony:
   $$
   2x - 3 = -x + 6 \implies 3x = 9 \implies x = 3
   $$
3. Podstawiamy $x = 3$ do pierwszego równania: $y = 2 \cdot 3 - 3 = 3$.
4. Szybkie sprawdzenie w drugim równaniu: $y = -3 + 6 = 3$. Zgadza się! Proste $k$ i $l$ przecinają się w punkcie **$P = (3, 3)$**.

A co się dzieje, gdy w trakcie rozwiązywania układu niewiadoma $x$ nagle znika? To nie awaria rachunków, tylko ważna informacja geometryczna!

| Wynik układu równań | Liczba rozwiązań | Położenie prostych na płaszczyźnie | Przykład |
| :--- | :---: | :--- | :--- |
| Konkretna para $(x, y)$ (układ oznaczony) | $1$ | Proste przecinają się w jednym punkcie ($a_1 \neq a_2$, albo jedna z nich jest pionowa, a druga niepionowa) | $y = 2x - 3$ i $y = -x + 6$ |
| Sprzeczność, np. $0 = 5$ (układ sprzeczny) | $0$ | Proste są **równoległe i rozłączne** ($a_1 = a_2$, $b_1 \neq b_2$, albo dwie pionowe $x = c_1, x = c_2$ dla $c_1 \neq c_2$) | $y = 2x + 1$ i $y = 2x + 6$ |
| Tożsamość, np. $0 = 0$ (układ nieoznaczony) | nieskończenie wiele | Proste **pokrywają się** – to ta sama prosta ($a_1 = a_2$, $b_1 = b_2$) | $y = 2x + 1$ i $4x - 2y + 2 = 0$ |

```callout
kind: wskazowka
title: Co zrobić, gdy prosta jest podana w postaci ogólnej Ax + By + C = 0?
text: 'Czasem w zadaniu prosta jest zapisana na przykład jako $2x + 3y - 6 = 0$. Jeśli $B \neq 0$, wystarczy po prostu wyznaczyć z tego równania $y$: $3y = -2x + 6 \implies y = -\frac{2}{3}x + 2$. Od razu widzisz współczynnik kierunkowy $a = -\frac{2}{3}$ oraz wyraz wolny $b = 2$! Jeśli natomiast $B = 0$ (np. $2x - 8 = 0$), wyznaczasz $x = 4$ – to prosta pionowa.'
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
answer: 'Obliczamy współczynnik kierunkowy: $a = \frac{8 - (-4)}{3 - (-3)} = \frac{12}{6} = 2$. Z punktu $B = (3, 8)$ mamy: $8 = 2 \cdot 3 + b \implies b = 2$. Równanie prostej to $y = 2x + 2$ (sprawdzenie dla $A$: $2 \cdot (-3) + 2 = -4$, zgadza się). Przecięcie z osią $OY$ ($x = 0$): punkt $(0, 2)$. Przecięcie z osią $OX$ ($y = 0$): $2x + 2 = 0 \implies x = -1$, czyli punkt $(-1, 0)$.'
```

```reveal
title: 'Zadanie 2: Parametr zapewniający współliniowość trzech punktów'
prompt: 'Dla jakiej wartości liczby $m$ punkty $A = (1, 2)$, $B = (3, 6)$ oraz $C = (5, m)$ leżą na jednej prostej?'
hint: 'Wyznacz najpierw równanie prostej $AB$ (albo sam współczynnik kierunkowy $a_{AB}$), a następnie wstaw współrzędne punktu $C = (5, m)$, aby spełniał to samo równanie.'
answer: 'Współczynnik kierunkowy prostej $AB$ wynosi $a_{AB} = \frac{6 - 2}{3 - 1} = \frac{4}{2} = 2$. Wstawiając $A = (1, 2)$ do $y = 2x + b$, dostajemy $2 = 2 \cdot 1 + b \implies b = 0$, więc prosta $AB$ ma równanie $y = 2x$. Punkt $C = (5, m)$ leży na tej prostej wtedy i tylko wtedy, gdy $m = 2 \cdot 5 = 10$. (Taki sam wynik daje zrównanie nachyleń: $\frac{m - 6}{5 - 3} = 2 \implies m - 6 = 4 \implies m = 10$.)'
```

```reveal
title: 'Zadanie 3: Punkt przecięcia prostych w różnych postaciach'
prompt: 'Wyznacz współrzędne punktu przecięcia prostej $k\colon y = \frac{1}{2}x + 1$ oraz prostej $l\colon 3x + 2y - 10 = 0$.'
hint: 'Możesz przekształcić równanie prostej $l$ do postaci kierunkowej $y = ax + b$ i przyrównać prawe strony – albo wstawić $y = \frac{1}{2}x + 1$ wprost do równania prostej $l$ metodą podstawiania!'
answer: 'Przekształcamy prostą $l$ do postaci kierunkowej: $2y = -3x + 10 \implies y = -\frac{3}{2}x + 5$. Przyrównujemy prawe strony równań $k$ i $l$: $\frac{1}{2}x + 1 = -\frac{3}{2}x + 5$. Przenosimy wyrazy z $x$ na lewo: $\frac{1}{2}x + \frac{3}{2}x = 5 - 1 \implies 2x = 4 \implies x = 2$. Obliczamy $y = \frac{1}{2} \cdot 2 + 1 = 2$. Sprawdzenie w równaniu prostej $l$: $3 \cdot 2 + 2 \cdot 2 - 10 = 6 + 4 - 10 = 0$. Punkt przecięcia to $P = (2, 2)$.'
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
    explanation: 'Oba punkty mają $x = 4$, więc prosta jest pionowa: $x = 4$. Próba wyliczenia $a = \frac{5 - (-1)}{4 - 4} = \frac{6}{0}$ prowadzi do dzielenia przez zero.'
  - question: 'Ile wynosi współczynnik kierunkowy prostej przechodzącej przez punkty $A = (-1, 7)$ oraz $B = (3, -1)$?'
    options:
      - text: '$-2$'
        correct: true
      - text: '$2$'
        feedback: 'Sprawdź znaki w liczniku i mianowniku: $a = \frac{-1 - 7}{3 - (-1)} = \frac{-8}{4} = -2$. Gdy $x$ rośnie od $-1$ do $3$, wysokość $y$ spada z $7$ do $-1$, więc prosta maleje ($a < 0$).'
      - text: '$-\frac{1}{2}$'
        feedback: 'We wzorze $a = \frac{y_B - y_A}{x_B - x_A}$ w liczniku stoi różnica współrzędnych $y$ ($-8$), a w mianowniku różnica współrzędnych $x$ ($4$), a nie odwrotnie!'
    explanation: 'Podstawiamy do wzoru: $a = \frac{-1 - 7}{3 - (-1)} = \frac{-8}{4} = -2$.'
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
        feedback: 'Uwaga na znak minus przy $-2x$: dla $x = 2$ mamy $y = -2 \cdot 2 + 6 = -4 + 6 = 2$.'
    explanation: 'Każdy punkt na prostej pionowej $x = 2$ ma pierwszą współrzędną równą $2$. Podstawiamy $x = 2$ do $y = -2x + 6$ i otrzymujemy $y = -4 + 6 = 2$, czyli punkt $(2, 2)$.'
```

## Podsumowanie

- W równaniu kierunkowym prostej $y = ax + b$ liczba $a$ określa **nachylenie** (zmianę $y$ na jeden krok w prawo), a liczba $b$ wyznacza punkt przecięcia z osią $OY$: $(0, b)$.
- Współczynnik kierunkowy prostej przechodzącej przez dwa punkty $A(x_A, y_A)$ i $B(x_B, y_B)$ (dla $x_A \neq x_B$) wynosi $a = \frac{y_B - y_A}{x_B - x_A}$.
- Prostej pionowej nie można zapisać w postaci $y = ax + b$ (nie jest funkcją i nie ma współczynnika kierunkowego) – jej równanie ma zawsze postać **$x = c$**.
- Trzy punkty $A, B, C$ są **współliniowe**, gdy trzeci punkt spełnia równanie prostej wyznaczonej przez dwa pierwsze (równoważnie: $a_{AB} = a_{AC}$ dla prostych niepionowych, a dla pionowych $x_A = x_B = x_C$).
- Punkt przecięcia dwóch prostych znajdujesz, rozwiązując **układ ich równań**: jedno rozwiązanie oznacza przecięcie, układ sprzeczny oznacza proste równoległe rozłączne, a układ nieoznaczony oznacza proste pokrywające się.
