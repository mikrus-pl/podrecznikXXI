---
title: "Powtórka i sprawdzian: funkcje, ciągi, trygonometria 0°–180° i geometria analityczna"
requirements: ["I.8", "V.13", "V.14", "VI.5", "VI.6", "VI.7", "VII.1", "VII.2", "VII.3", "IX.2", "IX.3"]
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

W tej klasie poznane narzędzia napędzają realne obliczenia w finansach, fizyce, nawigacji i projektowaniu. Na pierwszy rzut oka mogą wyglądać jak cztery osobne rozdziały, ale w zadaniach praktycznych i egzaminacyjnych nieustannie się ze sobą łączą:
- **procent składany** na lokacie to ciąg geometryczny – a zarazem wartości **funkcji wykładniczej** dla argumentów naturalnych;
- **współczynnik kierunkowy prostej** ($a$ we wzorze $y = ax + b$, opisujący jej nachylenie) to dokładnie **tangens kąta nachylenia** $a = \operatorname{tg}\alpha$ z trygonometrii kątów od $0^\circ$ do $180^\circ$;
- **odwrotna proporcjonalność** $y = \frac{k}{x}$ opisuje czas przejazdu po trasach wyznaczonych ze wzoru na **odległość dwóch punktów**.

Zebranie tych czterech działów na jednej mapie odblokowuje szybkie dobieranie właściwego wzoru w zadaniach mieszanych i pozwala wyłapać najczęstsze pułapki znakowe jeszcze przed sprawdzianem.

```recap
title: Zanim zaczniesz – szybki powrót do czterech filarów klasy III
prompt: Wybierz dział, jeśli przed zadaniami przekrojowymi chcesz odświeżyć szczegółowe wyprowadzenia.
tabs:
  - label: Funkcja wykładnicza i hiperbola
    text: 'Funkcja $f(x) = a^x$ ($a > 0, a \neq 1$) mnoży wartość przez $a$ co krok o $1$, a hiperbola $g(x) = \frac{k}{x}$ opisuje wielkości o stałym iloczynie $x \cdot y = k$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/funkcja-wykladnicza
    linkLabel: Wróć do funkcji wykładniczej
  - label: Ciągi i matematyka finansowa
    text: 'Ciąg arytmetyczny dodaje stałą różnicę $r$, a geometryczny mnoży przez stały iloraz $q$ – stąd wzory na sumy $S_n$ i procent składany na lokatach.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/ciag-arytmetyczny
    linkLabel: Wróć do ciągu arytmetycznego
  - label: Trygonometria kątów 0°–180°
    text: 'Dla kąta rozwartego w II ćwiartce sinus jest dodatni, natomiast cosinus i tangens są ujemne. Pole trójkąta z dwóch boków i kąta między nimi to $P = \frac{1}{2}ab\sin\gamma$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/trygonometria-kata-rozwartego
    linkLabel: Wróć do trygonometrii kąta rozwartego
  - label: Geometria analityczna
    text: 'Odległość punktów wynika z twierdzenia Pitagorasa, środek odcinka to średnia współrzędnych, a prostopadłość prostych niepionowych wyraża warunek $a_1 \cdot a_2 = -1$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/proste-rownolegle-i-prostopadle
    linkLabel: Wróć do prostych równoległych i prostopadłych
```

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
text: '**1.** Zgubiony minus w cosinusie kąta rozwartego po pierwiastkowaniu jedynki trygonometrycznej ($\sin^2\alpha + \cos^2\alpha = 1$). **2.** Wstawienie $n$ zamiast $n - 1$ we wzorach $a_n = a_1 + (n - 1)r$ i $a_n = a_1 \cdot q^{n - 1}$. **3.** Odjęcie $19\%$ podatku Belki od całego kapitału zamiast od samych odsetek. **4.** Błąd znakowy $x_B - (-k) = x_B + k$ we wzorze na odległość lub współczynnik kierunkowy. **5.** Próba użycia wzoru $a_1 \cdot a_2 = -1$ dla prostej poziomej $y = c$ (jej prostopadłą jest prosta pionowa $x = d$).'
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
  - { left: 'Wzory redukcyjne dla kątów przyległych (o sumie $180^\circ$)', right: '$\sin(180^\circ - \alpha) = \sin\alpha$, $\cos(180^\circ - \alpha) = -\cos\alpha$' }
  - { left: 'Warunek prostopadłości dwóch prostych niepionowych', right: '$a_1 \cdot a_2 = -1$' }
```

## Pięć przekrojowych zadań w stylu maturalnym

Spróbuj rozwiązać każde zadanie samodzielnie na kartce, zanim odsłonisz wskazówkę i pełne rozwiązanie!

```reveal
title: 'Zadanie 1: Funkcja wykładnicza i hiperbola'
prompt: 'Punkt $A = (2, 4)$ należy do wykresu funkcji wykładniczej $f(x) = a^x$ (gdzie $a > 0$), a punkt $B = (-3, 4)$ należy do wykresu funkcji $g(x) = \frac{k}{x}$ (dla $x \neq 0$). Wyznacz wzory obu funkcji, określ monotoniczność funkcji $f$, wskaż ćwiartki układu współrzędnych, w których leży wykres funkcji $g$, oraz oblicz wartość wyrażenia $f(-2) + g(6)$.'
hint: 'Wstaw współrzędne punktu $A$ do $f(x) = a^x$ (pamiętając, że podstawa $a > 0$), a współrzędne punktu $B$ do $g(x) = \frac{k}{x}$. Pamiętaj też, że $a^{-n} = \frac{1}{a^n}$.'
idea: 'Punkt należy do wykresu, gdy jego współrzędne spełniają wzór funkcji – z tego warunku wyznaczamy nieznane współczynniki. Potem wartości liczymy z gotowych wzorów.'
parts:
  - label: 'Funkcja $f$'
    steps:
      - text: 'Podstawiamy współrzędne punktu $A = (2, 4)$ do równania $f(x) = a^x$:'
        eq: 'a^2 = 4'
        op: 'Wybieramy dodatni pierwiastek'
        why: 'Kwadrat równy $4$ mają dwie liczby: $2$ i $-2$. Podstawa funkcji wykładniczej musi być dodatnia ($a > 0$, $a \neq 1$), więc $a = -2$ odrzucamy.'
      - eq: 'a = 2'
        op: 'Podstawa większa od $1$ – funkcja rośnie'
        why: 'Krok w prawo o $1$ mnoży wartość funkcji przez podstawę $2$ – każda następna wartość jest dwa razy większa.'
    final: 'f(x) = 2^x \ \text{– rosnąca w } \mathbb{R}'
  - label: 'Funkcja $g$'
    steps:
      - text: 'Podstawiamy współrzędne punktu $B = (-3, 4)$ do równania $g(x) = \frac{k}{x}$:'
        eq: '\frac{k}{-3} = 4'
        op: 'Mnożymy obie strony równania przez $-3$'
        why: 'Mnożenie rozbraja dzielenie: skoro $k$ podzielone przez $-3$ daje $4$, to $k = 4 \cdot (-3)$. To stały iloczyn $k = x \cdot y$, wspólny dla wszystkich punktów hiperboli.'
      - eq: 'k = -12'
        op: 'Ujemne $k$ – współrzędne punktów mają przeciwne znaki'
        why: 'Iloczyn $x \cdot y = -12$ jest ujemny, więc jedna współrzędna jest dodatnia, a druga ujemna: II ćwiartka ($x < 0$, $y > 0$) i IV ćwiartka ($x > 0$, $y < 0$).'
    final: 'g(x) = -\frac{12}{x} \ \text{– wykres w II i IV ćwiartce}'
  - label: 'Wartość wyrażenia'
    task: 'f(-2) + g(6)'
    steps:
      - text: 'Ujemny wykładnik oznacza odwrotność: $2^{-2} = \frac{1}{2^2}$.'
        eq: 'f(-2) = 2^{-2} = \frac{1}{4}'
      - eq: 'g(6) = -\frac{12}{6} = -2'
        op: 'Dodajemy obie wartości'
      - eq: 'f(-2) + g(6) = \frac{1}{4} - 2'
        op: 'Sprowadzamy do wspólnego mianownika $4$'
        why: 'Ułamki odejmujemy przy wspólnym mianowniku: $2 = \frac{8}{4}$, więc $\frac{1}{4} - \frac{8}{4} = -\frac{7}{4}$.'
    final: 'f(-2) + g(6) = -\frac{7}{4} = -1{,}75'
```

```reveal
title: 'Zadanie 2: Ciąg arytmetyczny i ciąg geometryczny'
prompt: 'W ciągu arytmetycznym $(a_n)$ zachodzą równości $a_3 = 7$ oraz $a_7 = 19$. Oblicz pierwszy wyraz $a_1$, różnicę $r$ oraz sumę dziesięciu początkowych wyrazów $S_{10}$. Następnie wyznacz liczbę $x$, dla której liczby $(a_1,\ a_3 - 1,\ x)$ tworzą w podanej kolejności ciąg geometryczny.'
hint: 'Różnica między siódmym a trzecim wyrazem ciągu arytmetycznego wynosi dokładnie $4r$. Po wyznaczeniu $a_1$ i $a_3 - 1$ skorzystaj z własności trzech kolejnych wyrazów ciągu geometrycznego: $b^2 = a \cdot c$.'
idea: 'Ciąg arytmetyczny to schody o stałym kroku $r$: między $a_k$ a $a_n$ jest $n - k$ kroków. Ciąg geometryczny to stałe mnożenie przez $q$ – stąd dla trzech kolejnych wyrazów zależność $b^2 = a \cdot c$.'
parts:
  - label: 'Różnica $r$'
    task: 'a_7 - a_3 = 4r'
    steps:
      - eq: 'a_7 - a_3 = 4r'
        op: 'Podstawiamy $a_3 = 7$ oraz $a_7 = 19$'
        why: 'Między trzecim a siódmym wyrazem ciągu arytmetycznego są dokładnie $7 - 3 = 4$ kroki o różnicę $r$.'
      - eq: '19 - 7 = 4r'
        op: 'Odejmujemy po lewej stronie'
      - eq: '12 = 4r'
        op: 'Dzielimy obie strony przez $4$'
        why: 'Cztery jednakowe kroki dają razem $12$, więc jeden krok to czwarta część.'
    final: 'r = 3'
  - label: 'Pierwszy wyraz $a_1$'
    steps:
      - text: 'Z $a_1$ do $a_3$ prowadzą $2$ kroki – cofamy je:'
        eq: 'a_1 = a_3 - 2r'
        op: 'Podstawiamy $a_3 = 7$ i $r = 3$'
    final: 'a_1 = 7 - 2 \cdot 3 = 1'
  - label: 'Suma $S_{10}$'
    steps:
      - text: 'Do wzoru Gaussa potrzebny jest ostatni wyraz; z $a_1$ do $a_{10}$ prowadzi $9$ kroków:'
        eq: 'a_{10} = 1 + 9 \cdot 3 = 28'
        op: 'Podstawiamy $a_1 = 1$, $a_{10} = 28$ i $n = 10$ do wzoru $S_n = \frac{a_1 + a_n}{2} \cdot n$'
        why: 'Znamy pierwszy i ostatni wyraz, więc wzór parowania Gaussa daje wynik najszybciej.'
      - eq: 'S_{10} = \frac{1 + 28}{2} \cdot 10'
        op: 'Skracamy $10$ z dwójką w mianowniku i mnożymy'
        why: 'Zamiast dzielić nieparzyste $29$ przez $2$, skracamy $\frac{10}{2} = 5$.'
    final: 'S_{10} = 29 \cdot 5 = 145'
  - label: 'Liczba $x$'
    steps:
      - text: 'Wyrazy ciągu geometrycznego: $a_1 = 1$, $a_3 - 1 = 7 - 1 = 6$ oraz $x$.'
        eq: 'b^2 = a \cdot c'
        op: 'Podstawiamy $a = 1$, $b = 6$, $c = x$'
        why: 'Sąsiedzi wyrazu $b$ w ciągu geometrycznym to $\frac{b}{q}$ i $b \cdot q$, a ich iloczyn to $b^2$ – iloraz $q$ się skraca.'
      - eq: '6^2 = 1 \cdot x'
        op: 'Liczymy: $6^2 = 36$, a $1 \cdot x = x$'
    final: 'x = 36'
result: 'Sprawdzenie: w ciągu $1, 6, 36$ każdy wyraz jest $6$ razy większy od poprzedniego, więc to rzeczywiście ciąg geometryczny ($q = 6$).'
```

```reveal
title: 'Zadanie 3: Lokata dwuletnia z podatkiem Belki'
prompt: 'Na lokatę dwuletnią z **roczną kapitalizacją odsetek** wpłacono $10\,000\text{ zł}$ przy oprocentowaniu $5\%$ w skali roku. Oblicz kwotę zgromadzoną na lokacie po dwóch latach: a) bez uwzględniania podatku, b) z uwzględnieniem $19\%$ podatku od zysków kapitałowych (tzw. podatku Belki) pobieranego przy każdej rocznej kapitalizacji. Wynik w podpunkcie b) zaokrąglij do pełnych groszy.'
hint: 'W podpunkcie a) użyj wzoru na procent składany $K_n = K_0 \cdot (1 + p)^n$. W podpunkcie b) po każdym roku zostaje Ci $81\%$ naliczonych odsetek, więc efektywne roczne oprocentowanie netto wynosi $p_{\text{netto}} = 5\% \cdot 0{,}81 = 4{,}05\%$.'
idea: 'Procent składany: przy każdej kapitalizacji kapitał mnoży się przez ten sam mnożnik $1 + p$ – w drugim roku odsetki liczą się od kwoty już powiększonej. Podatek Belki zabiera $19\%$ samych odsetek, więc stopa netto to $81\%$ stopy nominalnej.'
parts:
  - label: 'a) bez podatku'
    steps:
      - text: 'Stosujemy wzór $K_n = K_0 \cdot (1 + p)^n$ dla $K_0 = 10\,000\text{ zł}$, $p = 0{,}05$ oraz $n = 2$:'
        eq: 'K_2 = 10\,000 \cdot (1 + 0{,}05)^2'
        op: 'Liczymy $(1{,}05)^2 = 1{,}1025$ i mnożymy przez $10\,000$'
        why: 'Dwa lata to dwa mnożenia przez $1{,}05$ – stąd kwadrat. Mnożenie przez $10\,000$ przesuwa przecinek o cztery miejsca w prawo.'
    final: 'K_2 = 11\,025\text{ zł}'
  - label: 'b) z podatkiem Belki'
    steps:
      - text: 'Przy każdej kapitalizacji z odsetek zostaje $1 - 0{,}19 = 0{,}81$:'
        eq: 'p_{\text{netto}} = 0{,}05 \cdot 0{,}81 = 0{,}0405'
        note: 'Po pierwszym roku na koncie znajduje się $10\,000 \cdot 1{,}0405 = 10\,405\text{ zł}$ ($500\text{ zł}$ odsetek brutto minus $95\text{ zł}$ podatku).'
        op: 'Podstawiamy stopę netto $0{,}0405$ do wzoru na procent składany dla $n = 2$'
        why: 'W drugim roku oprocentowanie netto nalicza się od kapitału powiększonego już o odsetki z pierwszego roku – to drugie mnożenie przez $1{,}0405$.'
      - eq: 'K_2^{\text{netto}} = 10\,000 \cdot (1{,}0405)^2'
        op: 'Liczymy $(1{,}0405)^2 = 1{,}08264025$ i mnożymy przez $10\,000$'
      - eq: 'K_2^{\text{netto}} = 10\,826{,}4025\text{ zł}'
        op: 'Zaokrąglamy do pełnych groszy'
        why: 'Grosz to setna część złotego, więc zostawiamy dwie cyfry po przecinku. Następna cyfra to $0$ – zaokrąglamy w dół.'
    final: 'K_2^{\text{netto}} \approx 10\,826{,}40\text{ zł}'
```

```reveal
title: 'Zadanie 4: Trygonometria kąta rozwartego i pole trójkąta'
prompt: 'W trójkącie $ABC$ boki mają długości $\lvert AC \rvert = 10\text{ cm}$ i $\lvert BC \rvert = 13\text{ cm}$, a kąt $\gamma = \angle ACB$ jest rozwarty i spełnia warunek $\cos\gamma = -\frac{5}{13}$. Oblicz $\sin\gamma$, $\operatorname{tg}\gamma$ oraz pole trójkąta $ABC$.'
hint: 'Wyznacz $\sin\gamma$ z jedynki trygonometrycznej (pamiętając, że sinus kąta rozwartego jest dodatni!), następnie oblicz $\operatorname{tg}\gamma = \frac{\sin\gamma}{\cos\gamma}$ oraz pole ze wzoru $P = \frac{1}{2} a b \sin\gamma$.'
idea: 'Jedynka trygonometryczna $\sin^2\gamma + \cos^2\gamma = 1$ daje sinus z cosinusa, ale tylko z dokładnością do znaku – znak rozstrzyga położenie ramienia kąta. Tangens to iloraz sinusa i cosinusa, a pole liczymy z dwóch boków i kąta między nimi: $P = \frac{1}{2}ab\sin\gamma$.'
parts:
  - label: 'Sinus'
    task: '\sin\gamma'
    steps:
      - eq: '\sin^2\gamma = 1 - \cos^2\gamma'
        op: 'Podstawiamy $\cos\gamma = -\frac{5}{13}$'
        why: 'To jedynka trygonometryczna $\sin^2\gamma + \cos^2\gamma = 1$, w której odjęliśmy $\cos^2\gamma$ od obu stron.'
      - eq: '\sin^2\gamma = 1 - \left(-\frac{5}{13}\right)^2'
        op: 'Podnosimy ułamek do kwadratu'
        why: 'Kwadrat liczby ujemnej jest dodatni: $\left(-\frac{5}{13}\right)^2 = \frac{25}{169}$.'
      - eq: '\sin^2\gamma = 1 - \frac{25}{169}'
        op: 'Odejmujemy: $1 = \frac{169}{169}$'
      - eq: '\sin^2\gamma = \frac{144}{169}'
        op: 'Wyciągamy pierwiastek kwadratowy i wybieramy znak dodatni'
        why: 'Kwadrat $\frac{144}{169}$ mają dwie liczby: $\frac{12}{13}$ i $-\frac{12}{13}$. Kąt $\gamma$ jest rozwarty, więc jego ramię leży w II ćwiartce, gdzie $y > 0$ – a sinus kąta rozwartego jest dodatni.'
    final: '\sin\gamma = \frac{12}{13}'
  - label: 'Tangens'
    task: '\operatorname{tg}\gamma = \frac{\sin\gamma}{\cos\gamma}'
    steps:
      - eq: '\operatorname{tg}\gamma = \frac{\frac{12}{13}}{-\frac{5}{13}}'
        op: 'Skracamy wspólny mianownik $13$'
        why: 'Dzielenie przez ułamek to mnożenie przez odwrotność: $\frac{12}{13} \cdot \left(-\frac{13}{5}\right)$ – trzynastki się skracają. Liczba dodatnia przez ujemną daje ujemną: tangens kąta rozwartego jest ujemny.'
    final: '\operatorname{tg}\gamma = -\frac{12}{5} = -2{,}4'
  - label: 'Pole trójkąta'
    task: 'P = \frac{1}{2} \cdot \lvert AC \rvert \cdot \lvert BC \rvert \cdot \sin\gamma'
    steps:
      - eq: 'P = \frac{1}{2} \cdot \lvert AC \rvert \cdot \lvert BC \rvert \cdot \sin\gamma'
        op: 'Podstawiamy boki i $\sin\gamma$'
        why: 'Kąt $\gamma = \angle ACB$ leży dokładnie między bokami $AC$ i $BC$ – wzór wymaga kąta między podanymi bokami.'
      - eq: 'P = \frac{1}{2} \cdot 10\text{ cm} \cdot 13\text{ cm} \cdot \frac{12}{13}'
        op: 'Skracamy $13$ z $13$ oraz $10$ z dwójką'
        why: 'Skrócenie przed mnożeniem zostawia prosty iloczyn $5 \cdot 12$, a $\text{cm} \cdot \text{cm} = \text{cm}^2$.'
    final: 'P = 60\text{ cm}^2'
```

```reveal
title: 'Zadanie 5: Symetralna odcinka i pole trójkąta w układzie współrzędnych'
prompt: 'Dane są punkty $A = (-2, 1)$ i $B = (6, 5)$. Wyznacz równanie symetralnej odcinka $AB$. Następnie znajdź współrzędne punktu $C$, w którym ta symetralna przecina oś $OY$, i oblicz pole trójkąta $ABC$.'
hint: 'Symetralna przechodzi przez środek $S$ odcinka $AB$ i jest prostopadła do prostej $AB$. Ponieważ punkt $C$ leży na symetralnej, odcinek $CS$ jest dokładnie wysokością trójkąta $ABC$ opuszczoną na podstawę $AB$!'
idea: 'Symetralna to prosta prostopadła do $AB$, przechodząca przez jego środek $S$. Punkt $C$ leży na symetralnej, więc odcinek $CS$ jest prostopadły do $AB$ – to wysokość trójkąta $ABC$ opuszczona na bok $AB$.'
parts:
  - label: 'Środek $S$'
    steps:
      - eq: 'S = \left(\frac{x_A + x_B}{2},\ \frac{y_A + y_B}{2}\right)'
        op: 'Podstawiamy $A = (-2, 1)$ i $B = (6, 5)$'
        why: 'Środek odcinka leży w połowie drogi między końcami – jego współrzędne to średnie współrzędnych końców.'
    final: 'S = \left(\frac{-2 + 6}{2},\ \frac{1 + 5}{2}\right) = (2, 3)'
  - label: 'Symetralna'
    steps:
      - text: 'Nachylenie prostej $AB$ ze wzoru $a_{AB} = \frac{y_B - y_A}{x_B - x_A}$:'
        eq: 'a_{AB} = \frac{5 - 1}{6 - (-2)}'
        op: 'Liczymy: $6 - (-2) = 8$, a $\frac{4}{8} = \frac{1}{2}$'
        why: 'Odjęcie liczby ujemnej to dodanie – stąd w mianowniku $6 + 2$.'
      - eq: 'a_{AB} = \frac{1}{2}'
        op: 'Wyznaczamy współczynnik symetralnej z warunku $a_{AB} \cdot a_k = -1$'
        why: 'Współczynniki kierunkowe prostych prostopadłych mnożą się do $-1$: nowy jest odwrotny i przeciwny do $\frac{1}{2}$.'
      - eq: 'a_k = -2'
        op: 'Podstawiamy środek $S = (2, 3)$ do równania $y = -2x + b$'
        why: 'Symetralna przechodzi przez środek $S$, więc jego współrzędne spełniają jej równanie – stąd wyznaczymy wyraz wolny $b$.'
      - eq: '3 = -2 \cdot 2 + b'
        op: 'Liczymy $-2 \cdot 2 = -4$'
      - eq: '3 = -4 + b'
        op: 'Dodajemy $4$ do obu stron: $b = 7$'
    final: 'y = -2x + 7'
  - label: 'Punkt $C$'
    steps:
      - text: 'Każdy punkt osi $OY$ ma pierwszą współrzędną $x = 0$:'
        eq: 'y = -2 \cdot 0 + 7 = 7'
    final: 'C = (0, 7)'
  - label: 'Pole trójkąta $ABC$'
    steps:
      - text: 'Długość podstawy $AB$ ze wzoru na odległość punktów:'
        eq: '\lvert AB \rvert = \sqrt{(6 - (-2))^2 + (5 - 1)^2}'
        op: 'Liczymy: $8^2 + 4^2 = 64 + 16 = 80$'
        why: 'Wzór na odległość to twierdzenie Pitagorasa: różnice współrzędnych to przyprostokątne, a odcinek $AB$ – przeciwprostokątna.'
      - eq: '\lvert AB \rvert = \sqrt{80} = 4\sqrt{5}'
        note: '$80 = 16 \cdot 5$, a $\sqrt{16} = 4$.'
      - text: 'Wysokość $CS$ dla $C = (0, 7)$ i $S = (2, 3)$:'
        eq: '\lvert CS \rvert = \sqrt{(2 - 0)^2 + (3 - 7)^2} = \sqrt{4 + 16} = \sqrt{20} = 2\sqrt{5}'
        note: '$20 = 4 \cdot 5$, a $\sqrt{4} = 2$.'
        op: 'Podstawiamy do wzoru $P = \frac{1}{2} \cdot \lvert AB \rvert \cdot \lvert CS \rvert$'
        why: 'Pole trójkąta to połowa iloczynu podstawy i wysokości. $CS$ jest wysokością, bo symetralna jest prostopadła do $AB$, a $S$ leży na $AB$.'
      - eq: 'P = \frac{1}{2} \cdot 4\sqrt{5} \cdot 2\sqrt{5}'
        op: 'Mnożymy: $\frac{1}{2} \cdot 4 \cdot 2 = 4$ oraz $\sqrt{5} \cdot \sqrt{5} = 5$'
        why: 'Pierwiastek z $5$ pomnożony przez siebie daje $5$ – z definicji pierwiastka. Dlatego pole wychodzi liczbą całkowitą.'
    final: 'P = 4 \cdot 5 = 20'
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
        feedback: 'Sprawdź na przykładzie: $f(-2) = 3^2$, czyli $9 > 0$. Funkcja wykładnicza $a^x$ ($a > 0$) nigdy nie jest ujemna!'
    explanation: 'Dla $0 < a < 1$ funkcja $f(x) = a^x$ jest malejąca, ma zbiór wartości $(0; +\infty)$ (oś $OX$ jest asymptotą poziomą) i przechodzi przez $(0, 1)$.'
  - question: 'Trzy liczby dodatnie $(2,\ x,\ 18)$ tworzą w podanej kolejności ciąg geometryczny. Ile wynoszą $x$ oraz iloraz $q$ tego ciągu?'
    options:
      - text: '$x = 6$, $q = 3$'
        correct: true
      - text: '$x = 10$, $q = 5$'
        feedback: '$10 = \frac{2 + 18}{2}$ to średnia **arytmetyczna**! W ciągu geometrycznym zachodzi $x^2 = 2 \cdot 18$, czyli $x^2 = 36$.'
      - text: '$x = -6$, $q = -3$'
        feedback: 'Uważnie czytaj treść zadania! Zastrzeżono, że wszystkie trzy liczby są **dodatnie**, więc z równania $x^2 = 36$ wybieramy $x = 6$.'
    explanation: |
      Z własności trzech kolejnych wyrazów ciągu geometrycznego:

      $$
      x^2 = 2 \cdot 18 = 36
      $$

      Ponieważ wszystkie trzy liczby są dodatnie ($x > 0$), wybieramy $x = 6$. Iloraz ciągu wynosi wtedy:

      $$
      q = \frac{6}{2} = 3
      $$
  - question: 'Kąt $\alpha$ jest rozwarty i $\sin\alpha = \frac{8}{17}$. Ile wynosi $\cos\alpha$?'
    options:
      - text: '$-\frac{15}{17}$'
        correct: true
      - text: '$\frac{15}{17}$'
        feedback: 'Z jedynki $\cos^2\alpha = \frac{225}{289}$, ale kąt $\alpha$ jest **rozwarty** (II ćwiartka), więc cosinus musi mieć znak minus!'
      - text: '$-\frac{9}{17}$'
        feedback: 'W jedynce trygonometrycznej odejmujemy **kwadrat** sinusa: $1 - \frac{64}{289} = \frac{225}{289}$, a $\sqrt{225} = 15$, nie $9$.'
    explanation: |
      Korzystamy z jedynki trygonometrycznej $\sin^2\alpha + \cos^2\alpha = 1$:

      $$
      \cos^2\alpha = 1 - \left(\frac{8}{17}\right)^2
      $$

      $$
      \cos^2\alpha = 1 - \frac{64}{289} = \frac{225}{289}
      $$

      Dla kąta rozwartego (II ćwiartka) cosinus jest ujemny, więc:

      $$
      \cos\alpha = -\frac{15}{17}
      $$
  - question: 'Proste $k\colon y = \frac{2}{5}x - 1$ oraz $l\colon y = (m - 1)x + 7$ są prostopadłe. Ile wynosi parametr $m$?'
    options:
      - text: '$m = -\frac{3}{2}$'
        correct: true
      - text: '$m = -\frac{5}{2}$'
        feedback: '$-\frac{5}{2}$ to cały współczynnik kierunkowy $(m - 1)$, a nie samo $m$! Po dodaniu $1$ do obu stron równania $m - 1 = -\frac{5}{2}$ wychodzi $m = -\frac{3}{2}$.'
      - text: '$m = \frac{7}{5}$'
        feedback: '$\frac{7}{5}$ daje warunek równoległości ($m - 1 = \frac{2}{5}$), a w zadaniu szukamy prostopadłości!'
    explanation: |
      Z warunku prostopadłości prostych ($a_1 \cdot a_2 = -1$):

      $$
      \frac{2}{5} \cdot (m - 1) = -1
      $$

      Mnożymy obie strony przez $\frac{5}{2}$:

      $$
      m - 1 = -\frac{5}{2}
      $$

      Dodajemy $1$ do obu stron:

      $$
      m = -\frac{5}{2} + 1 = -\frac{3}{2}
      $$
```

## Podsumowanie

- **Funkcje nieliniowe klasy III**: funkcja wykładnicza $f(x) = a^x$ opisuje procesy mnożenia i procentu składanego (zawsze dodatnia, przechodzi przez $(0, 1)$), a hiperbola $g(x) = \frac{k}{x}$ opisuje wielkości o stałym iloczynie $x \cdot y = k$ (z wyłączeniem $x = 0$).
- **Ciągi liczbowe**: w ciągu arytmetycznym dodajesz stałą różnicę $r$, a w geometrycznym mnożysz przez stały iloraz $q$. W zadaniach finansowych zawsze sprawdzaj liczbę kapitalizacji w roku i pamiętaj, że podatek Belki ($19\%$) zmniejsza wyłącznie odsetki, nigdy kapitał początkowy.
- **Trygonometria kątów od $0^\circ$ do $180^\circ$**: definicja w układzie współrzędnych od razu tłumaczy znaki w II ćwiartce ($\sin > 0$, $\cos < 0$, $\operatorname{tg} < 0$). Z tej samej definicji wynikają wzory redukcyjne dla $180^\circ - \alpha$ oraz wzór na pole trójkąta $P = \frac{1}{2}ab\sin\gamma$.
- **Geometria analityczna**: odległość to twierdzenie Pitagorasa, środek odcinka to średnia arytmetyczna, prosta niepionowa ma postać $y = ax + b$ (a pionowa $x = c$), równoległość oznacza $a_1 = a_2$, a prostopadłość $a_1 \cdot a_2 = -1$.
- Wszystkie cztery działy wspólnie tworzą kompletny zestaw narzędzi do rozwiązywania zadań maturalnych i modelowania realnych problemów.
