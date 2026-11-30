---
title: "Powtórka i sprawdzian: funkcje, ciągi, trygonometria 0°–180° i geometria analityczna"
requirements: ["I.9", "I.10", "III.4", "III.5", "IV.3", "IV.8", "IV.9"]
minutes: 45
status: szkic
goals:
  - 'połączysz w jedną spójną całość kluczowe wzory i metody z czterech rozdziałów klasy III: funkcji wykładniczej i hiperboli, ciągów, trygonometrii 0°–180° oraz geometrii analitycznej,'
  - rozpoznasz najczęstsze pułapki rachunkowe i znakowe w zadaniach przekrojowych,
  - rozwiążesz pięć pełnych zadań w stylu maturalnym obejmujących cały materiał roku,
  - sprawdzisz swoją gotowość do sprawdzianu rocznego w końcowym quizie kontrolnym.
keywords: [powtórka, funkcja wykładnicza, odwrotna proporcjonalność, ciąg arytmetyczny, ciąg geometryczny, procent składany, trygonometria kąta rozwartego, geometria analityczna]
---

## Cztery filary matematyki klasy III na jednej mapie

Za Tobą cztery duże, niezwykle użyteczne rozdziały matematyki. Na pierwszy rzut oka mogą wyglądać jak osobne szufladki, ale w rzeczywistości bez przerwy się ze sobą łączą:
- **procent składany** na lokacie to ciąg geometryczny – a zarazem wartości **funkcji wykładniczej** dla argumentów naturalnych;
- **współczynnik kierunkowy prostej** w geometrii analitycznej to dokładnie **tangens kąta nachylenia** $a = \operatorname{tg}\alpha$ z trygonometrii kątów od $0^\circ$ do $180^\circ$;
- **odwrotna proporcjonalność** $y = \frac{a}{x}$ opisuje czas przejazdu po trasach wyznaczonych ze wzoru na **odległość dwóch punktów**!

Zanim przejdziesz do pięciu przekrojowych zadań i sprawdzianu, spójrz na wielką mapę wzorów całej klasy III.

## Przekrojowa mapa wzorów klasy III

```text
  ============================================================================
                       MAPA KLASY III - CZTERY FILARY
  ============================================================================

    [1. FUNKCJE NIELINIOWE]                  [2. CIAGI I FINANSE]
     - Wykladnicza: f(x) = a^x                - Arytmetyczny (staly krok r):
       a > 1 -> rosnie; 0 < a < 1 -> maleje     a_n = a_1 + (n-1)r
       ZW = (0; +inf), punkt (0, 1)             S_n = (a_1 + a_n)/2 * n
     - Hiperbola: f(x) = a/x (x != 0)         - Geometryczny (mnoznik q):
       x * y = a; a > 0 (I,III); a < 0 (II,IV)  a_n = a_1 * q^(n-1)
                                                Procent skladany: K_n = K_0(1+p)^n
                  \                                  /
                   \                                /
                    v                              v
                     [ MODELOWANIE I ZADANIA MATURALNE ]
                    ^                              ^
                   /                                \
                  /                                  \
    [3. TRYGONOMETRIA 0° - 180°]             [4. GEOMETRIA ANALITYCZNA]
     - Punkt P(x,y), r = sqrt(x^2 + y^2)      - Symetrie: OX(x,-y), OY(-x,y), O(-x,-y)
     - sin = y/r, cos = x/r, tg = y/x         - |AB| = sqrt((x_B-x_A)^2 + (y_B-y_A)^2)
     - II cwiartka: sin > 0, cos < 0, tg < 0  - S = ((x_A+x_B)/2, (y_A+y_B)/2)
     - Pole trojkata: P = 1/2 a b sin(gamma)  - Prosta: y = ax + b oraz pionowa x = c
     - sin^2 + cos^2 = 1; a = tg(alpha)       - Rownolegle: a1=a2; Prostopadle: a1*a2=-1
```

| Dział | Kluczowe wzory i zależności | O czym szczególnie pamiętać? |
| :--- | :--- | :--- |
| Funkcja wykładnicza i hiperbola | $f(x) = a^x$ ($a > 0, a \neq 1$); $g(x) = \frac{k}{x}$ ($k \neq 0, x \neq 0$) | Wykres $a^x$ leży zawsze nad osią $OX$ ($a^x > 0$); hiperbola nigdy nie przecina osi $OX$ ani $OY$ |
| Ciąg arytmetyczny | $a_n = a_1 + (n - 1)r$; $S_n = \frac{a_1 + a_n}{2} \cdot n$; $b = \frac{a + c}{2}$ | Wykładnik i mnożnik przy $r$ to $(n - 1)$, a nie $n$! |
| Ciąg geometryczny i finanse | $a_n = a_1 \cdot q^{n - 1}$; $S_n = a_1 \cdot \frac{1 - q^n}{1 - q}$ ($q \neq 1$); $b^2 = a \cdot c$ (dla niezerowych) | Podatek Belki ($19\%$) odejmujesz od **odsetek**, czyli odsetki netto to $81\%$ odsetek brutto |
| Trygonometria $0^\circ$–$180^\circ$ | $\sin(180^\circ - \alpha) = \sin\alpha$, $\cos(180^\circ - \alpha) = -\cos\alpha$; $P = \frac{1}{2}ab\sin\gamma$ | Dla kąta rozwartego wybieraj $\cos\alpha < 0$ i $\operatorname{tg}\alpha < 0$; $\operatorname{tg} 90^\circ$ nie istnieje |
| Geometria analityczna | $\lvert AB \rvert = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$; $a = \frac{y_B - y_A}{x_B - x_A}$; $a_1 \cdot a_2 = -1$ | Prosta pionowa to $x = c$; w odległości pamiętaj o minusie przed ujemną współrzędną |

```callout
kind: uwaga
title: Pięć najczęstszych pułapek na sprawdzianach i maturze
text: '**1.** Zgubiony minus w cosinusie kąta rozwartego po pierwiastkowaniu jedynki trygonometrycznej. **2.** Wstawienie $n$ zamiast $n - 1$ we wzorach $a_n = a_1 + (n - 1)r$ i $a_n = a_1 \cdot q^{n - 1}$. **3.** Odjęcie $19\%$ podatku Belki od całego kapitału zamiast od samych odsetek. **4.** Błąd znakowy $x_B - (-k) = x_B + k$ we wzorze na odległość lub współczynnik kierunkowy. **5.** Próba użycia wzoru $a_1 \cdot a_2 = -1$ dla prostej poziomej $y = c$ (jej prostopadłą jest prosta pionowa $x = d$).'
```

## Strategia na sprawdzian: jak w 15 sekund rozpoznać właściwe narzędzie?

Zanim zaczniesz liczyć na sprawdzianie albo maturze, zatrzymaj się na kilkanaście sekund i odczytaj „słowa-klucze” ukryte w treści zadania – one niemal zawsze wprost wskazują wzór, od którego warto zacząć!

```steps
title: Cztery sygnały z treści zadania i natychmiastowa reakcja
steps:
  - icon: 📈
    title: 'Widzisz „podwaja się”, „spada o stały procent” lub „stały iloczyn”?'
    text: 'Stały mnożnik co krok to **funkcja wykładnicza** $f(x) = a^x$ albo **ciąg geometryczny** $a_n = a_1 \cdot q^{n-1}$. Stały iloczyn dwóch wielkości (np. $v \cdot t = s$ albo liczba pracowników × czas pracy = stała) to **hiperbola** $y = \frac{k}{x}$ (dla $x \neq 0$).'
  - icon: 💰
    title: 'Widzisz „co miesiąc o tyle samo więcej” albo „kapitalizacja odsetek”?'
    text: 'Stała kwota dodawana co krok to **ciąg arytmetyczny** (suma parowaniem $S_n = \frac{a_1 + a_n}{2} \cdot n$). Procent składany na lokacie to **ciąg geometryczny** z mnożnikiem $1 + \frac{p}{k}$ (gdzie $p$ to roczna stopa procentowa w ułamku dziesiętnym, a $k$ to liczba kapitalizacji w roku), a przy podatku Belki pamiętaj, że z odsetek zostaje $81\%$!'
  - icon: 📐
    title: 'Widzisz „kąt rozwarty”, „dwa boki i kąt między nimi” albo „kąt nachylenia prostej”?'
    text: 'Natychmiast zapisz na marginesie znaki II ćwiartki ($\sin > 0$, $\cos < 0$, $\operatorname{tg} < 0$). Pole trójkąta z dwóch boków i kąta między nimi to $P = \frac{1}{2}ab\sin\gamma$, a nachylenie prostej to $a = \operatorname{tg}\alpha$.'
  - icon: 🧭
    title: 'Widzisz „symetralna”, „wysokość trójkąta” albo „czwarty wierzchołek równoległoboku”?'
    text: 'Przetłumacz geometrię na współrzędne! **Symetralna** = prostopadła przez środek $S$; **wysokość** = prostopadła przez przeciwległy wierzchołek; **równoległobok** = przekątne mają wspólny środek $S$!'
done: Z takim filtrem każde zadanie od razu trafia na właściwy tor!
```

## Rozgrzewka: dopasuj wzory i sprawdź fiszki

Najpierw przypomnij sobie najważniejsze obrazy roku – w każdym kroku „Sprawdź” odpowiedz w myślach, zanim klikniesz „Dalej”.

```scene
model: matematyka/wykladnicza-hiperbola-i-ciagi
title: 'Przypomnij i sprawdź: funkcje i ciągi'
caption: 'Przyciski „Widok” przełączają funkcję wykładniczą, hiperbolę i ciągi. Punkt P możesz przeciągać, a słupek ciągu – kliknąć.'
height: 460
params: { tryb: wykladnicza }
controls:
  - id: tryb
    label: Widok
    type: choice
    value: wykladnicza
    options:
      - { value: wykladnicza, label: 'aˣ' }
      - { value: hiperbola, label: 'a/x' }
      - { value: ciagi, label: ciągi }
  - { id: x, label: 'Punkt P: x', type: slider, min: -3, max: 2, step: 0.5, value: 1 }
  - { id: n, label: 'Wyraz n', type: slider, min: 1, max: 6, step: 1, value: 1 }
steps:
  - title: 'Przypomnij: razy a w każdym kroku'
    text: 'Dla $f(x) = 2^x$ krok o $1$ w prawo **mnoży** wartość przez podstawę: $f(1) = 2$, $f(2) = 4$.'
    focus: krok
    state: { tryb: wykladnicza, a: 2, x: 1 }
  - title: Sprawdź
    text: 'Ile **razy** wzrośnie wartość $f(x) = 2^x$, gdy $x$ wzrośnie o $2$? A ile razy, gdy wzrośnie o $5$?'
    state: { tryb: wykladnicza, a: 2, x: 0, krok: false }
  - title: Odpowiedź
    text: 'Dwa kroki to dwa mnożenia: $2 \cdot 2 = 4$ razy, a pięć kroków – $2^5 = 32$ razy. Przy $x = 0$ wartość $1$, przy $x = 2$ już $4$. Dlatego wzrost wykładniczy jest „lawinowy”.'
    focus: krok
    state: { tryb: wykladnicza, a: 2, x: 0 }
  - title: 'Przypomnij: stały iloczyn'
    text: 'Hiperbola $y = \frac{6}{x}$: dla $x = 2$ jest $y = 3$. Prostokąt od $(0, 0)$ do punktu $P$ ma pole $x \cdot y = 6$ – dla każdego punktu wykresu.'
    focus: prostokat
    state: { tryb: hiperbola, a: 6, x: 2 }
  - title: Sprawdź
    text: 'Ile wynosi $y$ na tej hiperboli dla $x = -1{,}5$? W której ćwiartce leży ten punkt?'
    state: { tryb: hiperbola, a: 6, x: 2 }
  - title: Odpowiedź
    text: '$y = \frac{6}{-1{,}5} = -4$, a iloczyn znowu daje $(-1{,}5) \cdot (-4) = 6$. Obie współrzędne są ujemne – III ćwiartka.'
    focus: punkt
    state: { tryb: hiperbola, a: 6, x: -1.5 }
  - title: 'Przypomnij i sprawdź: dodawanie czy mnożenie?'
    text: 'Oba ciągi zaczynają się od $4, 8$. Niebieski (arytmetyczny) dodaje $4$, fioletowy (geometryczny) mnoży przez $2$. Który ma większy **szósty** wyraz – i o ile?'
    state: { tryb: ciagi, rodzaj: oba, a1: 4, r: 4, q: 2, ile: 3, n: 0 }
  - title: Odpowiedź
    text: '$a_6 = 4 + 5 \cdot 4 = 24$, a $b_6 = 4 \cdot 2^5 = 128$ – geometryczny jest większy o $104$. Po kilku krokach mnożenie zawsze wyprzedza dodawanie.'
    focus: wyraz
    state: { tryb: ciagi, rodzaj: oba, a1: 4, r: 4, q: 2, ile: 6, n: 6 }
parts:
  - id: krok
    name: Krok o 1 w prawo
    text: 'W funkcji wykładniczej: $f(x + 1) = a \cdot f(x)$.'
  - id: punkt
    name: Punkt P
    text: 'Przeciągnij go po wykresie.'
  - id: prostokat
    name: Prostokąt x · y
    text: 'Na hiperboli $y = \frac{a}{x}$ iloczyn współrzędnych (pole ze znakiem) jest stały i równy $a$.'
  - id: wyrazy
    name: Wyrazy ciągu
    text: 'Słupki nad numerami $n = 1, 2, 3, \dots$ Niebieskie – ciąg arytmetyczny, fioletowe – geometryczny.'
  - id: wyraz
    name: Wybrany wyraz
    text: 'Kliknij słupek albo przesuń suwak $n$ – u góry pojawią się oba wyrazy o tym numerze.'
```

```scene
model: matematyka/trygonometria-polokregu-0-180
title: 'Przypomnij i sprawdź: kąty od 0° do 180°'
caption: 'Punkt P (albo wierzchołek B) przeciągasz po łuku. Błękitne jest x, czyli cosinus, fioletowe – y, czyli sinus i wysokość.'
height: 460
params: { tryb: okrag }
controls:
  - { id: alfa, label: 'Kąt', type: slider, min: 0, max: 180, step: 1, value: 50, unit: '°' }
steps:
  - title: 'Przypomnij: znaki w I ćwiartce'
    text: 'Dla $\alpha = 50^\circ$ punkt $P$ na półokręgu jednostkowym ma $x = \cos\alpha > 0$ i $y = \sin\alpha > 0$, więc także $\operatorname{tg}\alpha > 0$.'
    state: { tryb: okrag, alfa: 50 }
  - title: Sprawdź
    text: 'Jakie znaki mają $\sin 140^\circ$, $\cos 140^\circ$ i $\operatorname{tg} 140^\circ$? Ile wynosi kąt, którego ramię jest odbiciem ramienia $140^\circ$ w osi $OY$?'
    state: { tryb: okrag, alfa: 50 }
  - title: Odpowiedź
    text: 'Ramię $140^\circ$ leży w II ćwiartce: $x < 0$, $y > 0$. Zatem $\sin 140^\circ > 0$, a $\cos 140^\circ < 0$ i $\operatorname{tg} 140^\circ < 0$. Jego odbicie to $180^\circ - 140^\circ = 40^\circ$ – ta sama wysokość.'
    state: { tryb: okrag, alfa: 140, symetria: true }
  - title: 'Przypomnij: pole z sinusem'
    text: 'Boki $a = 6$ i $b = 4$, kąt między nimi $30^\circ$. Wysokość $h = b \sin 30^\circ = 2$, pole $P = \frac{1}{2} \cdot 6 \cdot 4 \cdot \sin 30^\circ = 6$.'
    focus: wysokosc
    state: { tryb: pole, a: 6, b: 4, alfa: 30 }
  - title: Sprawdź
    text: 'Te same boki, ale kąt między nimi rośnie do $150^\circ$. Pole będzie większe, mniejsze czy takie samo?'
    state: { tryb: pole, a: 6, b: 4, alfa: 30, wysokosc: false }
  - title: Odpowiedź
    text: 'Takie samo: wysokość spada teraz na przedłużenie boku $a$, ale nadal $h = 4 \sin 150^\circ = 4 \sin 30^\circ = 2$, więc $P = 6$. Kąty przyległe mają równe sinusy.'
    state: { tryb: pole, a: 6, b: 4, alfa: 150 }
parts:
  - id: cosinus
    name: cos α = x
    text: 'Na lewo od osi $OY$ ujemny – stąd minus przy kątach rozwartych.'
  - id: sinus
    name: sin α = y
    text: 'Wysokość punktu nad osią $OX$ – dla kątów od $0^\circ$ do $180^\circ$ nigdy nie jest ujemna.'
  - id: symetria
    name: Kąt 180° − α
    text: 'Ramię odbite w osi $OY$: ten sam sinus, przeciwny cosinus.'
  - id: wysokosc
    name: Wysokość h = b · sin γ
    text: 'Dla kąta rozwartego spada na przedłużenie boku $a$, a jej długość wciąż wynosi $b \sin\gamma$.'
  - id: pole
    name: Pole trójkąta
    text: '$P = \frac{1}{2} \cdot a \cdot h = \frac{1}{2} a b \sin\gamma$ – liczone z rysunku.'
```

```flashcards
title: 'Błyskawiczna rozgrzewka pojęciowa przed zadaniami'
cards:
  - { front: 'Dlaczego funkcja $f(x) = a^x$ ($a > 0$) nigdy nie ma miejsc zerowych?', back: 'Potęga liczby dodatniej jest zawsze dodatnia ($a^x > 0$ dla każdego $x \in \mathbb{R}$), więc wykres leży całkowicie nad osią $OX$.' }
  - { front: 'Jak szybko rozróżnić ciąg arytmetyczny od geometrycznego?', back: 'W arytmetycznym stała jest **różnica** $a_{n+1} - a_n = r$; w geometrycznym stały jest **iloraz** $\frac{a_{n+1}}{a_n} = q$.' }
  - { front: 'Ile rozwiązań w $[0^\circ; 180^\circ]$ ma $\sin\alpha = \frac{1}{2}$, a ile $\cos\alpha = -\frac{1}{2}$?', back: 'Dla sinusa dwa ($\alpha = 30^\circ$ lub $150^\circ$); dla cosinusa tylko jedno ($\alpha = 120^\circ$).' }
  - { front: 'Jaki jest warunek prostopadłości prostej poziomej $y = c$?', back: 'Prosta do niej prostopadła jest pionowa i ma równanie $x = d$ (nie używamy tu wzoru $a_1 \cdot a_2 = -1$, bo $a_1 = 0$).' }
```

```match
title: Połącz własność z poprawnym zapisem matematycznym
pairs:
  - { left: 'Funkcja wykładnicza malejąca', right: '$f(x) = a^x$ dla $0 < a < 1$' }
  - { left: 'Odwrotna proporcjonalność (hiperbola)', right: '$x \cdot y = k$, dziedzina $x \neq 0$ ($k \neq 0$)' }
  - { left: 'Trzy kolejne wyrazy ciągu arytmetycznego $(a, b, c)$', right: '$b = \frac{a + c}{2}$' }
  - { left: 'Trzy kolejne wyrazy ciągu geometrycznego $(a, b, c)$', right: '$b^2 = a \cdot c$ (dla wyrazów niezerowych)' }
  - { left: 'Wzory redukcyjne dla kątów przyległych', right: '$\sin(180^\circ - \alpha) = \sin\alpha$, $\cos(180^\circ - \alpha) = -\cos\alpha$' }
  - { left: 'Warunek prostopadłości dwóch prostych niepionowych', right: '$a_1 \cdot a_2 = -1$' }
```

## Pięć przekrojowych zadań w stylu maturalnym

Spróbuj rozwiązać każde zadanie samodzielnie na kartce, zanim odsłonisz wskazówkę i pełne rozwiązanie!

```reveal
title: 'Zadanie 1: Funkcja wykładnicza i hiperbola'
prompt: 'Punkt $A = (2, 4)$ należy do wykresu funkcji wykładniczej $f(x) = a^x$ (gdzie $a > 0$), a punkt $B = (-3, 4)$ należy do wykresu funkcji $g(x) = \frac{k}{x}$ (dla $x \neq 0$). Wyznacz wzory obu funkcji, określ monotoniczność funkcji $f$, wskaż ćwiartki układu współrzędnych, w których leży wykres funkcji $g$, oraz oblicz wartość wyrażenia $f(-2) + g(6)$.'
hint: 'Wstaw współrzędne punktu $A$ do $f(x) = a^x$ (pamiętając, że podstawa $a > 0$), a współrzędne punktu $B$ do $g(x) = \frac{k}{x}$. Pamiętaj też, że $a^{-n} = \frac{1}{a^n}$.'
answer: 'Z warunku $f(2) = 4$ mamy $a^2 = 4$. Ponieważ $a > 0$, otrzymujemy $a = 2$, więc **$f(x) = 2^x$**. Ponieważ podstawa $a = 2 > 1$, funkcja $f$ jest **rosnąca** w całej dziedzinie $\mathbb{R}$. Z warunku $g(-3) = 4$ mamy $\frac{k}{-3} = 4 \implies k = -12$, więc **$g(x) = -\frac{12}{x}$**. Ponieważ $k = -12 < 0$, wykres hiperboli leży w **II i IV ćwiartce** układu współrzędnych. Obliczamy wyrażenie: $f(-2) = 2^{-2} = \frac{1}{4}$ oraz $g(6) = -\frac{12}{6} = -2$, zatem $f(-2) + g(6) = \frac{1}{4} - 2 = -\frac{7}{4} = -1{,}75$.'
```

```reveal
title: 'Zadanie 2: Ciąg arytmetyczny i ciąg geometryczny'
prompt: 'W ciągu arytmetycznym $(a_n)$ zachodzą równości $a_3 = 7$ oraz $a_7 = 19$. Oblicz pierwszy wyraz $a_1$, różnicę $r$ oraz sumę dziesięciu początkowych wyrazów $S_{10}$. Następnie wyznacz liczbę $x$, dla której liczby $(a_1,\ a_3 - 1,\ x)$ tworzą w podanej kolejności ciąg geometryczny.'
hint: 'Różnica między siódmym a trzecim wyrazem ciągu arytmetycznego wynosi dokładnie $4r$. Po wyznaczeniu $a_1$ i $a_3 - 1$ skorzystaj z własności trzech kolejnych wyrazów ciągu geometrycznego: $b^2 = a \cdot c$.'
answer: 'W ciągu arytmetycznym $a_7 - a_3 = 4r$, więc $19 - 7 = 4r \implies 4r = 12 \implies r = 3$. Pierwszy wyraz: $a_1 = a_3 - 2r = 7 - 6 = 1$. Dziesiąty wyraz: $a_{10} = a_1 + 9r = 1 + 27 = 28$. Suma dziesięciu wyrazów: $S_{10} = \frac{a_1 + a_{10}}{2} \cdot 10 = \frac{1 + 28}{2} \cdot 10 = 29 \cdot 5 = 145$. Teraz wyznaczamy wyrazy ciągu geometrycznego: $a_1 = 1$ oraz $a_3 - 1 = 7 - 1 = 6$, więc ciąg ma postać $(1, 6, x)$. Z własności trzech kolejnych wyrazów ciągu geometrycznego: $6^2 = 1 \cdot x \implies x = 36$.'
```

```reveal
title: 'Zadanie 3: Lokata dwuletnia z podatkiem Belki'
prompt: 'Na lokatę dwuletnią z **roczną kapitalizacją odsetek** wpłacono $10\,000\text{ zł}$ przy oprocentowaniu $5\%$ w skali roku. Oblicz kwotę zgromadzoną na lokacie po dwóch latach: a) bez uwzględniania podatku, b) z uwzględnieniem $19\%$ podatku od zysków kapitałowych (tzw. podatku Belki) pobieranego przy każdej rocznej kapitalizacji. Wynik w podpunkcie b) zaokrąglij do pełnych groszy.'
hint: 'W podpunkcie a) użyj wzoru na procent składany $K_n = K_0 \cdot (1 + p)^n$. W podpunkcie b) po każdym roku zostaje Ci $81\%$ naliczonych odsetek, więc efektywne roczne oprocentowanie netto wynosi $p_{\text{netto}} = 5\% \cdot 0{,}81 = 4{,}05\%$.'
answer: 'a) Bez podatku: $K_2 = 10\,000 \cdot (1 + 0{,}05)^2 = 10\,000 \cdot 1{,}1025 = 11\,025\text{ zł}$. b) Z podatkiem Belki pobieranym co roku przy kapitalizacji: efektywna roczna stopa oprocentowania netto wynosi $0{,}05 \cdot (1 - 0{,}19) = 0{,}05 \cdot 0{,}81 = 0{,}0405$. Po 1. roku na koncie jest $10\,000 \cdot 1{,}0405 = 10\,405\text{ zł}$ ($500\text{ zł}$ odsetek brutto minus $95\text{ zł}$ podatku = $405\text{ zł}$ netto). Po 2. roku otrzymujemy $K_2^{\text{netto}} = 10\,000 \cdot (1{,}0405)^2 = 10\,000 \cdot 1{,}08264025 = 10\,826{,}4025\text{ zł} \approx 10\,826{,}40\text{ zł}$.'
```

```reveal
title: 'Zadanie 4: Trygonometria kąta rozwartego i pole trójkąta'
prompt: 'W trójkącie $ABC$ boki mają długości $\lvert AC \rvert = 10\text{ cm}$ i $\lvert BC \rvert = 13\text{ cm}$, a kąt $\gamma = \angle ACB$ jest rozwarty i spełnia warunek $\cos\gamma = -\frac{5}{13}$. Oblicz $\sin\gamma$, $\operatorname{tg}\gamma$ oraz pole trójkąta $ABC$.'
hint: 'Wyznacz $\sin\gamma$ z jedynki trygonometrycznej (pamiętając, że sinus kąta rozwartego jest dodatni!), następnie oblicz $\operatorname{tg}\gamma = \frac{\sin\gamma}{\cos\gamma}$ oraz pole ze wzoru $P = \frac{1}{2} a b \sin\gamma$.'
answer: 'Z jedynki trygonometrycznej: $\sin^2\gamma = 1 - \cos^2\gamma = 1 - \left(-\frac{5}{13}\right)^2 = 1 - \frac{25}{169} = \frac{144}{169}$. Ponieważ kąt $\gamma$ jest rozwarty ($90^\circ < \gamma < 180^\circ$), jego sinus jest dodatni: $\sin\gamma = \frac{12}{13}$. Tangens wynosi $\operatorname{tg}\gamma = \frac{\sin\gamma}{\cos\gamma} = \frac{\frac{12}{13}}{-\frac{5}{13}} = -\frac{12}{5} = -2{,}4$. Pole trójkąta $ABC$: $P = \frac{1}{2} \cdot \lvert AC \rvert \cdot \lvert BC \rvert \cdot \sin\gamma = \frac{1}{2} \cdot 10 \cdot 13 \cdot \frac{12}{13} = 5 \cdot 12 = 60\text{ cm}^2$.'
```

```reveal
title: 'Zadanie 5: Symetralna odcinka i pole trójkąta w układzie współrzędnych'
prompt: 'Dane są punkty $A = (-2, 1)$ i $B = (6, 5)$. Wyznacz równanie symetralnej odcinka $AB$. Następnie znajdź współrzędne punktu $C$, w którym ta symetralna przecina oś $OY$, i oblicz pole trójkąta $ABC$.'
hint: 'Symetralna przechodzi przez środek $S$ odcinka $AB$ i jest prostopadła do prostej $AB$. Ponieważ punkt $C$ leży na symetralnej, odcinek $CS$ jest dokładnie wysokością trójkąta $ABC$ opuszczoną na podstawę $AB$!'
answer: 'Środek odcinka $AB$: $S = \left(\frac{-2 + 6}{2},\ \frac{1 + 5}{2}\right) = (2, 3)$. Nachylenie prostej $AB$: $a_{AB} = \frac{5 - 1}{6 - (-2)} = \frac{4}{8} = \frac{1}{2}$. Współczynnik kierunkowy symetralnej $k \perp AB$: $a_k = -2$. Prowadzimy prostą $y = -2x + b$ przez $S = (2, 3)$: $3 = -2 \cdot 2 + b \implies b = 7$, czyli symetralna ma równanie **$y = -2x + 7$**. Punkt przecięcia z osią $OY$ ($x = 0$) to **$C = (0, 7)$**. Ponieważ $CS \perp AB$, odcinek $CS$ jest wysokością trójkąta $ABC$ opuszczoną na bok $AB$. Obliczamy długości ze wzoru na odległość: $\lvert AB \rvert = \sqrt{(6 - (-2))^2 + (5 - 1)^2} = \sqrt{64 + 16} = \sqrt{80} = 4\sqrt{5}$ oraz $\lvert CS \rvert = \sqrt{(2 - 0)^2 + (3 - 7)^2} = \sqrt{4 + 16} = \sqrt{20} = 2\sqrt{5}$. Pole trójkąta $ABC$ wynosi: $P = \frac{1}{2} \cdot \lvert AB \rvert \cdot \lvert CS \rvert = \frac{1}{2} \cdot 4\sqrt{5} \cdot 2\sqrt{5} = 4 \cdot 5 = 20$.'
```

## Sprawdź się

```quiz
title: 'Sprawdzian przekrojowy klasy III'
questions:
  - question: 'Które zdanie o funkcji wykładniczej $f(x) = \left(\frac{1}{3}\right)^x$ jest prawdziwe?'
    options:
      - text: 'Funkcja jest malejąca w całej dziedzinie $\mathbb{R}$, przyjmuje wyłącznie wartości dodatnie i przecina oś $OY$ w punkcie $(0, 1)$.'
        correct: true
      - text: 'Funkcja jest rosnąca i ma miejsce zerowe dla $x = 0$.'
        feedback: 'Podstawa $\frac{1}{3}$ spełnia $0 < a < 1$, więc funkcja jest malejąca, a dla $x = 0$ przyjmuje wartość $\left(\frac{1}{3}\right)^0 = 1$, nigdy zero!'
      - text: 'Dla ujemnych argumentów $x$ funkcja przyjmuje wartości ujemne.'
        feedback: 'Sprawdź na przykładzie: $f(-2) = \left(\frac{1}{3}\right)^{-2} = 3^2 = 9 > 0$. Funkcja wykładnicza $a^x$ ($a > 0$) nigdy nie jest ujemna!'
    explanation: 'Dla $0 < a < 1$ funkcja $f(x) = a^x$ jest malejąca, ma zbiór wartości $(0; +\infty)$ (oś $OX$ jest asymptotą poziomą) i przechodzi przez $(0, 1)$.'
  - question: 'Trzy liczby dodatnie $(2,\ x,\ 18)$ tworzą w podanej kolejności ciąg geometryczny. Ile wynoszą $x$ oraz iloraz $q$ tego ciągu?'
    options:
      - text: '$x = 6$, $q = 3$'
        correct: true
      - text: '$x = 10$, $q = 5$'
        feedback: '$10 = \frac{2 + 18}{2}$ to średnia **arytmetyczna** (dla ciągu arytmetycznego!). W ciągu geometrycznym zachodzi $x^2 = 2 \cdot 18 = 36$.'
      - text: '$x = -6$, $q = -3$'
        feedback: 'Uważnie czytaj treść zadania! Zastrzeżono, że wszystkie trzy liczby są **dodatnie**, więc z równania $x^2 = 36$ wybieramy $x = 6$.'
    explanation: 'Z własności trzech kolejnych wyrazów ciągu geometrycznego: $x^2 = 2 \cdot 18 = 36$. Ponieważ $x > 0$, otrzymujemy $x = 6$ oraz $q = \frac{6}{2} = 3$.'
  - question: 'Kąt $\alpha$ jest rozwarty i $\sin\alpha = \frac{8}{17}$. Ile wynosi $\cos\alpha$?'
    options:
      - text: '$-\frac{15}{17}$'
        correct: true
      - text: '$\frac{15}{17}$'
        feedback: 'Z jedynki $\cos^2\alpha = \frac{225}{289}$, ale kąt $\alpha$ jest **rozwarty** (II ćwiartka), więc cosinus musi mieć znak minus!'
      - text: '$-\frac{9}{17}$'
        feedback: 'W jedynce trygonometrycznej odejmujemy **kwadrat**: $1 - \left(\frac{8}{17}\right)^2 = 1 - \frac{64}{289} = \frac{225}{289}$, a $\sqrt{225} = 15$, nie $9$.'
    explanation: 'Z jedynki trygonometrycznej $\cos^2\alpha = 1 - \frac{64}{289} = \frac{225}{289}$. Dla kąta rozwartego cosinus jest ujemny, więc $\cos\alpha = -\frac{15}{17}$.'
  - question: 'Proste $k\colon y = \frac{2}{5}x - 1$ oraz $l\colon y = (m - 1)x + 7$ są prostopadłe. Ile wynosi parametr $m$?'
    options:
      - text: '$m = -\frac{3}{2}$'
        correct: true
      - text: '$m = -\frac{5}{2}$'
        feedback: '$-\frac{5}{2}$ to cały współczynnik kierunkowy $(m - 1)$, a nie samo $m$! Z równania $m - 1 = -\frac{5}{2}$ otrzymujesz $m = -\frac{5}{2} + 1 = -\frac{3}{2}$.'
      - text: '$m = \frac{7}{5}$'
        feedback: '$\frac{7}{5}$ daje warunek równoległości ($m - 1 = \frac{2}{5}$), a w zadaniu szukamy prostopadłości!'
    explanation: 'Warunek prostopadłości: $\frac{2}{5} \cdot (m - 1) = -1 \implies m - 1 = -\frac{5}{2} \implies m = -\frac{5}{2} + 1 = -\frac{3}{2}$.'
```

## Podsumowanie

- **Funkcje nieliniowe klasy III**: funkcja wykładnicza $f(x) = a^x$ opisuje procesy mnożenia i procentu składanego (zawsze dodatnia, przechodzi przez $(0, 1)$), a hiperbola $g(x) = \frac{k}{x}$ opisuje wielkości o stałym iloczynie $x \cdot y = k$ (z wyłączeniem $x = 0$).
- **Ciągi liczbowe**: w ciągu arytmetycznym dodajesz stałą różnicę $r$, a w geometrycznym mnożysz przez stały iloraz $q$; w zadaniach finansowych zawsze sprawdzaj okres kapitalizacji i pamiętaj, że podatek Belki ($19\%$) zmniejsza same odsetki, nie kapitał początkowy.
- **Trygonometria kątów od $0^\circ$ do $180^\circ$**: definicja w układzie współrzędnych natychmiast tłumaczy znaki w II ćwiartce ($\sin > 0$, $\cos < 0$, $\operatorname{tg} < 0$), wzory redukcyjne dla $180^\circ - \alpha$ oraz uniwersalny wzór na pole trójkąta $P = \frac{1}{2}ab\sin\gamma$.
- **Geometria analityczna**: odległość to twierdzenie Pitagorasa, środek odcinka to średnia arytmetyczna, prosta niepionowa ma postać $y = ax + b$ (a pionowa $x = c$), równoległość oznacza $a_1 = a_2$, a prostopadłość $a_1 \cdot a_2 = -1$.
- Wszystkie cztery działy wspólnie tworzą kompletny zestaw narzędzi do rozwiązywania zadań maturalnych i modelowania realnych problemów.
