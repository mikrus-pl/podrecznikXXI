---
title: "Sinus, cosinus i tangens dla kątów od 0° do 180°: dlaczego cosinus kąta rozwartego jest ujemny?"
requirements: ["VII.1", "VII.2"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, jak i dlaczego rozszerzamy definicję sinusa, cosinusa i tangensa na kąty od 0° do 180° za pomocą układu współrzędnych,
  - uzasadnisz znaki wartości sinusa, cosinusa i tangensa w I oraz II ćwiartce układu współrzędnych,
  - wyznaczysz wartości funkcji trygonometrycznych dla kątów granicznych 0°, 90° i 180° oraz wyjaśnisz, dlaczego tangens 90° nie istnieje,
  - zastosujesz wzory redukcyjne dla kątów przyległych (180° − α) do obliczania wartości funkcji dla kątów rozwartych.
keywords: [trygonometria, kąt rozwarty, układ współrzędnych, sinus, cosinus, tangens, kąty przyległe, wzory redukcyjne]
---

## Kąt 120° nie mieści się w trójkącie prostokątnym – więc jak policzyć jego cosinus?

W młodszych klasach funkcje trygonometryczne poznaje się w **trójkącie prostokątnym**: sinus to stosunek przyprostokątnej naprzeciwko do przeciwprostokątnej, cosinus – przyprostokątnej przyległej do przeciwprostokątnej, a tangens – iloraz przyprostokątnych. Ponieważ suma kątów w trójkącie wynosi $180^\circ$, a jeden kąt jest **prosty** ($90^\circ$), oba pozostałe muszą być **ostre** (mniejsze niż $90^\circ$).

W trójkącie prostokątnym nie zmieścisz **kąta rozwartego** (większego niż $90^\circ$ i mniejszego niż $180^\circ$), na przykład $120^\circ$, $135^\circ$ czy $150^\circ$. A mimo to konstruktor dachu, geodeta mierzący działkę czy programista grafiki 3D ciągle potrzebują wartości $\sin 120^\circ$ albo $\cos 150^\circ$. Na tej lekcji rozszerzymy trygonometrię na wszystkie kąty od $0^\circ$ do $180^\circ$, wyjaśnimy ujemny znak cosinusa i otworzymy drogę do pól dowolnych trójkątów oraz twierdzenia cosinusów.

```recap
title: Zanim zaczniesz – przypomnij sobie trygonometrię kąta ostrego i układ współrzędnych
prompt: Wybierz kartę, aby odświeżyć pojęcia, na których oprzemy nową definicję.
tabs:
  - label: Trygonometria kąta ostrego
    text: 'W trójkącie prostokątnym dla kąta ostrego $\alpha$: $\sin\alpha = \frac{a}{c}$ (naprzeciw przez przeciwprostokątną), $\cos\alpha = \frac{b}{c}$ (przyległa przez przeciwprostokątną) oraz $\operatorname{tg}\alpha = \frac{a}{b}$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: Wróć do trygonometrii kąta ostrego
  - label: Układ współrzędnych i odległość
    text: 'Punkt $P = (x, y)$ ma odległość $r = \sqrt{x^2 + y^2}$ od początku układu $O = (0, 0)$. Osie dzielą płaszczyznę na ćwiartki: w I ćwiartce $x > 0, y > 0$, a w II ćwiartce $x < 0, y > 0$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/symetrie-odleglosc-i-srodek-odcinka
    linkLabel: Wróć do układu współrzędnych
  - label: Trójkąty podobne
    text: 'W trójkątach podobnych o takich samych kątach odpowiednie boki są proporcjonalne. Dlatego stosunki boków zależą wyłącznie od kąta, a nie od wielkości trójkąta.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-1
    linkLabel: Wróć do trójkątów podobnych
```

Skąd w kalkulatorze bierze się $\cos 120^\circ = -0{,}5$, skoro długości boków trójkąta nigdy nie są ujemne? Zobaczysz to od razu, gdy przeniesiemy kąt do **układu współrzędnych** – płaszczyzny z osią poziomą $OX$ i pionową $OY$.

## Pomysł genialny w swej prostocie: przeprowadzka do układu współrzędnych

Ustawmy dowolny kąt $\alpha$ z przedziału $[0^\circ; 180^\circ]$ zawsze w dokładnie ten sam sposób:

1. Wierzchołek kąta przypinamy w początku układu współrzędnych $O = (0, 0)$.
2. Pierwsze (początkowe) ramię kładziemy wzdłuż **dodatniej półosi $OX$** (w prawo).
3. Drugie (końcowe) ramię obracamy wokół środka $O$ **przeciwnie do ruchu wskazówek zegara** o kąt $\alpha$.
4. Na drugim ramieniu wybieramy **dowolny punkt $P = (x, y)$** różny od $(0, 0)$ i mierzymy jego odległość $r$ od początku układu. Z twierdzenia Pitagorasa wynosi ona:

$$
r = \sqrt{x^2 + y^2} > 0
$$

Teraz definiujemy trzy funkcje trygonometryczne za pomocą współrzędnych $(x, y)$ i odległości $r$:

$$
\sin\alpha = \frac{y}{r}, \qquad \cos\alpha = \frac{x}{r}, \qquad \operatorname{tg}\alpha = \frac{y}{x} \quad (\text{dla } x \neq 0)
$$

Dla kąta ostrego ($0^\circ < \alpha < 90^\circ$) punkt $P$ leży w **I ćwiartce** (prawa górna część układu, gdzie $x > 0$ i $y > 0$). Wtedy $x$ to długość przyprostokątnej przyległej, $y$ – przyprostokątnej naprzeciwko, a $r$ – przeciwprostokątnej. Stara definicja z trójkąta prostokątnego zostaje więc bez zmian, ale nowa działa także wtedy, gdy ramię przechodzi do **II ćwiartki** (lewa górna część układu, gdzie $x < 0$ i $y > 0$).

Szczególnie wygodny jest wybór punktu w odległości $r = 1$, czyli na **górnym półokręgu jednostkowym** (górnej połowie okręgu o środku $(0, 0)$ i promieniu $1$). Wtedy dzielenie przez $r = 1$ niczego nie zmienia, więc $\cos\alpha = x$ oraz $\sin\alpha = y$. Zobacz to w scenie poniżej – zmieniaj kąt $\alpha$ oraz odległość $r$ i sprawdź, że ilorazy pozostają stałe.

```scene
model: matematyka/trygonometria-polokregu-0-180
title: Dowolny punkt na ramieniu kąta
caption: 'Suwak α obraca ramię, suwak r przesuwa punkt P wzdłuż ramienia. Współrzędne x, y i odległość r się zmieniają, a ilorazy w ramce – nie. Punkt P możesz też przeciągać.'
height: 460
params: { tryb: okrag }
controls:
  - { id: alfa, label: 'Kąt α', type: slider, min: 0, max: 180, step: 1, value: 40, unit: '°' }
  - { id: r, label: 'Odległość r', type: slider, min: 1, max: 5, step: 0.5, value: 3 }
steps:
  - title: Kąt w układzie współrzędnych
    text: 'Wierzchołek kąta stoi w $O = (0, 0)$, pierwsze ramię leży na dodatniej półosi $OX$, a drugie jest obrócone o $\alpha$ przeciwnie do ruchu wskazówek zegara. Na drugim ramieniu leży punkt $P = (x, y)$ w odległości $r$ od $O$.'
    focus: ramie
    state: { alfa: 40, r: 3 }
  - title: Stary trójkąt prostokątny
    text: 'Dla kąta ostrego $x$ to przyprostokątna przy kącie, $y$ – przyprostokątna naprzeciw kąta, a $r$ – przeciwprostokątna. Ilorazy $\frac{y}{r}$, $\frac{x}{r}$ i $\frac{y}{x}$ to znane $\sin\alpha$, $\cos\alpha$ i $\operatorname{tg}\alpha$.'
    state: { alfa: 40, r: 3 }
  - title: Punkt bliżej – te same ilorazy
    text: 'Przesuwamy $P$ dwa razy bliżej środka ($r = 1{,}5$). Liczby $x$, $y$ i $r$ zmalały dwa razy, a ilorazy zostały – skala $k$ skraca się w każdym ułamku.'
    state: { alfa: 40, r: 1.5 }
  - title: Półokrąg jednostkowy
    text: 'Dla $r = 1$ dzielenie przez $r$ niczego nie zmienia: $\cos\alpha = x$ i $\sin\alpha = y$ to po prostu współrzędne punktu $P$ na półokręgu o promieniu $1$.'
    focus: punkt
    state: { alfa: 40, r: 1 }
  - title: 'Przykład: P = (−3, 4)'
    text: 'Punkt $P = (-3, 4)$ leży w II ćwiartce, a $r = \sqrt{9 + 16} = 5$. Stąd $\sin\alpha = \frac{4}{5}$, $\cos\alpha = -\frac{3}{5}$ i $\operatorname{tg}\alpha = -\frac{4}{3}$. Mała kropka na półokręgu jednostkowym ma współrzędne $(-0{,}6;\ 0{,}8)$ – te same ilorazy.'
    state: { alfa: 126.8698976, r: 5 }
parts:
  - id: ramie
    name: Ramię końcowe OP
    text: 'Drugie ramię kąta. Jego długość do punktu $P$ to $r = \sqrt{x^2 + y^2}$ – zawsze dodatnia.'
  - id: punkt
    name: Punkt P = (x, y)
    text: 'Dowolny punkt na drugim ramieniu, różny od $(0, 0)$. Przeciągnij go po łuku.'
  - id: cosinus
    name: Współrzędna x
    text: 'Błękitny odcinek na osi $OX$. Na prawo od osi $OY$ dodatni, na lewo – ujemny.'
  - id: sinus
    name: Współrzędna y
    text: 'Fioletowa wysokość punktu nad osią $OX$. Dla kątów od $0^\circ$ do $180^\circ$ nigdy nie jest ujemna.'
  - id: tangens
    name: 'Iloraz y/x'
    text: 'Tangens kąta $\alpha$. Jak sinus i cosinus zależy tylko od kąta, a nie od tego, jak daleko leży punkt $P$.'
  - id: jednostkowy
    name: Punkt na półokręgu jednostkowym
    text: 'Punkt na tym samym ramieniu w odległości $1$ od $O$. Jego współrzędne to $(\cos\alpha;\ \sin\alpha)$.'
  - id: kat
    name: Kąt α
    text: 'Mierzony od dodatniej półosi $OX$ przeciwnie do ruchu wskazówek zegara.'
```

```text
    I cwiartka: 0° < alpha < 90°          II cwiartka: 90° < alpha < 180°
         (x > 0, y > 0)                        (x < 0, y > 0)

             y ^                                      y ^
               |      * P(x, y)          P(x, y) *      |
               |     /|                          |\     |
               |  r / |                          | \ r  |
               |   /  | y                      y |  \   |
               |  /   |                          |   \  |  alpha
               | / a  |                          |    \,+--,
               |/  )  |                          |     \|   \
       --------+------+-------> x       ---------+------O---+-----> x
             O(0,0)  x                           x     O(0,0)
```

Możesz zapytać: *„Chwileczkę – a jeśli na tym samym ramieniu wybiorę punkt dwa razy dalej od środka, to czy wyniki się nie zmienią?”*. Sprawdźmy to krok po kroku!

```derivation
title: 'Dlaczego wybór punktu na ramieniu nie zmienia wartości funkcji?'
intro: 'Każdy inny punkt na tym samym półprostym ramieniu powstaje przez przeskalowanie współrzędnych $k$-krotnie (dla pewnego $k > 0$), czyli ma postać $P_2 = (kx, ky)$.'
idea: 'Punkt $k$ razy dalej na tym samym ramieniu ma $k$ razy większe obie współrzędne – trójkąty są podobne. Pokazujemy najpierw, że jego odległość od $O$ też rośnie $k$ razy, a potem, że w każdym ilorazie $k$ się skraca.'
parts:
  - label: 'Odległość punktu $P_2$ od środka'
    task: 'r_2 = \sqrt{(kx)^2 + (ky)^2}'
    steps:
      - eq: 'r_2 = \sqrt{(kx)^2 + (ky)^2}'
        op: 'Podnosimy iloczyny do kwadratu'
        why: 'Kwadrat iloczynu to iloczyn kwadratów: $(kx)^2 = kx \cdot kx = k^2 x^2$, podobnie $(ky)^2 = k^2 y^2$.'
      - eq: 'r_2 = \sqrt{k^2 x^2 + k^2 y^2}'
        op: 'Wyłączamy $k^2$ przed nawias'
        why: 'To rozdzielność mnożenia czytana od prawej do lewej: $k^2 x^2 + k^2 y^2 = k^2(x^2 + y^2)$.'
      - eq: 'r_2 = \sqrt{k^2(x^2 + y^2)}'
        op: 'Wyciągamy $k$ przed pierwiastek'
        why: 'Pierwiastek z iloczynu to iloczyn pierwiastków, a $\sqrt{k^2} = k$, bo $k > 0$. Zostaje $\sqrt{x^2 + y^2}$ – pierwotna odległość $r$.'
    final: 'r_2 = k\sqrt{x^2 + y^2} = kr'
  - label: 'Ilorazy dla punktu $P_2 = (kx, ky)$'
    idea: 'Wstawiamy do definicji nowe współrzędne $kx$, $ky$ i odległość $kr$. W każdym ilorazie $k$ stoi i w liczniku, i w mianowniku.'
    steps:
      - eq: '\frac{ky}{kr} = \frac{y}{r}'
        op: 'Tak samo cosinus'
        why: 'Skracanie przez $k$ to dzielenie licznika i mianownika przez tę samą liczbę różną od zera – wartość ułamka się nie zmienia.'
      - eq: '\frac{kx}{kr} = \frac{x}{r}'
        op: 'I tangens (dla $\alpha \neq 90^\circ$)'
        why: 'Tangens wymaga $x \neq 0$, czyli $\alpha \neq 90^\circ$. Wtedy także $kx \neq 0$ i $k$ znów się skraca.'
      - eq: '\frac{ky}{kx} = \frac{y}{x}'
    final: '\sin\alpha,\ \cos\alpha,\ \operatorname{tg}\alpha \text{ nie zależą od } k'
result: 'Wszystkie trzy ilorazy zależą **wyłącznie od miary kąta $\alpha$**, a nigdy od tego, jak daleko od początku układu wybierzesz punkt $P$.'
```

Na górnym półokręgu jednostkowym ($r = 1$) wartości sinusa i cosinusa to po prostu współrzędne punktu $P = (\cos\alpha;\ \sin\alpha)$. Od razu stąd widać, że w przedziale $[0^\circ; 180^\circ]$ sinus nigdy nie spada poniżej $0$, a cosinus maleje od $1$ aż do $-1$.

```callout
kind: definicja
title: 'Funkcje trygonometryczne kąta $\alpha \in [0^\circ; 180^\circ]$'
text: 'Niech kąt $\alpha \in [0^\circ; 180^\circ]$ (spotkasz czasem także zapis $\langle 0^\circ; 180^\circ \rangle$ – w tym podręczniku stosujemy jednolite nawiasy kwadratowe) ma wierzchołek w punkcie $O = (0, 0)$, początkowe ramię na dodatniej półosi $OX$, a na drugim ramieniu leży dowolny punkt $P = (x, y)$ różny od $(0, 0)$ w odległości $r = \sqrt{x^2 + y^2} > 0$ od początku układu. Wówczas: $\sin\alpha = \frac{y}{r}$, $\cos\alpha = \frac{x}{r}$ oraz $\operatorname{tg}\alpha = \frac{y}{x}$ (dla $\alpha \neq 90^\circ$, czyli gdy $x \neq 0$).'
```

## Co się zmienia po przekroczeniu 90°? Zagadka znaku minus

Teraz od razu widać odpowiedź na pytanie z początku lekcji. Wyobraź sobie ruchome ramię zamocowane w punkcie $(0, 0)$, które startuje skierowane w prawo ($\alpha = 0^\circ$) i obraca się **przeciwnie do ruchu wskazówek zegara** aż do **kąta półpełnego** ($\alpha = 180^\circ$, gdy oba ramiona tworzą linię prostą). Prześledź tę podróż krok po kroku, a potem sprawdź ją w interaktywnej scenie.

```steps
title: Podróż wskazówki od 0° do 180°
steps:
  - icon: ↗️
    title: 'I ćwiartka ($0^\circ < \alpha < 90^\circ$): oba kroki na plusie'
    text: 'Punkt $P = (x, y)$ leży na prawo od osi $OY$ ($x > 0$) i nad osią $OX$ ($y > 0$). Odległość $r$ od środka jest zawsze dodatnia ($r > 0$). Dlatego wszystkie trzy ilorazy są dodatnie: $\sin\alpha > 0$, $\cos\alpha > 0$ i $\operatorname{tg}\alpha > 0$.'
  - icon: ↖️
    title: 'Przekroczenie $90^\circ$ (II ćwiartka: $90^\circ < \alpha < 180^\circ$): $x$ przechodzi na minus!'
    text: 'Gdy ramię mija pionową oś $OY$ i pochyla się w lewo, punkt $P$ nadal jest **nad osią $OX$** ($y > 0$), ale znajduje się już **na lewo od osi $OY$**, więc jego współrzędna pozioma jest ujemna ($x < 0$). Odległość $r > 0$ pozostaje dodatnia.'
  - icon: ➕
    title: Dlaczego sinus kąta rozwartego jest nadal dodatni?
    text: 'Bo $\sin\alpha = \frac{y}{r}$. Licznik $y > 0$ (jesteśmy nad osią $OX$) i mianownik $r > 0$ (odległość jest zawsze dodatnia). Plus podzielony przez plus daje **plus**!'
  - icon: ➖
    title: Dlaczego cosinus i tangens kąta rozwartego są ujemne?
    text: 'Bo $\cos\alpha = \frac{x}{r}$ (minus przez plus daje **minus**!) oraz $\operatorname{tg}\alpha = \frac{y}{x}$ (plus przez minus daje **minus**!). Cała tajemnica znaku minus bierze się wyłącznie z tego, że punkt $P$ przekroczył oś $OY$ i ma ujemne $x$!'
done: Teraz znaki w I i II ćwiartce wynikają wprost z rysunku!
```

```scene
model: matematyka/trygonometria-polokregu-0-180
title: Wskazówka od 0° do 180°
caption: 'Przeciągnij punkt P po półokręgu jednostkowym albo przesuń suwak α. Błękitny odcinek na osi to x = cos α, fioletowa wysokość to y = sin α.'
height: 460
params: { tryb: okrag, gotowe: '0;90;180' }
controls:
  - { id: alfa, label: 'Kąt α', type: slider, min: 0, max: 180, step: 1, value: 30, unit: '°' }
  - { id: symetria, label: 'Pokaż kąt 180° − α', type: toggle, value: false }
steps:
  - title: I ćwiartka – wszystko dodatnie
    text: 'Dla $\alpha = 30^\circ$ punkt $P$ leży na prawo od osi $OY$ i nad osią $OX$: $x > 0$ i $y > 0$. Sinus, cosinus i tangens są dodatnie.'
    state: { alfa: 30, symetria: false }
  - title: 'α = 90°: x = 0'
    text: 'Ramię stoi pionowo, $P = (0, 1)$. Zatem $\sin 90^\circ = 1$, $\cos 90^\circ = 0$, a tangens wymagałby dzielenia $\frac{1}{0}$ – **nie istnieje**.'
    focus: tangens
    state: { alfa: 90, symetria: false }
  - title: Za osią OY x jest ujemne
    text: 'Dla $\alpha = 130^\circ$ punkt jest nadal nad osią $OX$ ($y > 0$), ale już na lewo od osi $OY$ ($x < 0$). Dlatego $\cos\alpha = x < 0$ i $\operatorname{tg}\alpha = \frac{y}{x} < 0$, a $\sin\alpha = y > 0$.'
    focus: cosinus
    state: { alfa: 130, symetria: false }
  - title: Ramię na osi OX
    text: 'Dla $180^\circ$ ramię leży na ujemnej półosi $OX$, $P = (-1, 0)$: $\cos 180^\circ = -1$, $\sin 180^\circ = 0$, $\operatorname{tg} 180^\circ = \frac{0}{-1} = 0$. Dla $0^\circ$ jest punkt $(1, 0)$.'
    state: { alfa: 180, symetria: false }
  - title: Lustro w osi OY
    text: 'Kąt $180^\circ - \alpha$ to ramię odbite w osi $OY$: punkt $P^\prime = (-x, y)$. Ta sama wysokość – ten sam sinus; przeciwne $x$ – przeciwny cosinus i tangens.'
    focus: symetria
    state: { alfa: 40, symetria: true }
  - title: Twoja kolej
    text: 'Przeciągaj $P$ od $0^\circ$ do $180^\circ$. Przy jakim kącie cosinus zmienia znak? Czy sinus kiedykolwiek spada poniżej zera?'
    state: { alfa: 20, symetria: false }
parts:
  - id: punkt
    name: Punkt P na półokręgu
    text: 'Koniec ramienia w odległości $1$ od $O$. Przeciągnij go po łuku.'
  - id: cosinus
    name: cos α = x
    text: 'Błękitny odcinek na osi $OX$ od $O$ do rzutu punktu $P$. Na lewo od osi $OY$ jest ujemny – stąd minus przy kątach rozwartych.'
  - id: sinus
    name: sin α = y
    text: 'Wysokość punktu $P$ nad osią $OX$. Dla kątów od $0^\circ$ do $180^\circ$ zawsze $y \ge 0$.'
  - id: tangens
    name: tg α = y/x
    text: 'Iloraz współrzędnych. Dla $90^\circ$ mianownik $x = 0$, więc tangens nie istnieje.'
  - id: cwiartki
    name: I i II ćwiartka
    text: 'W I ćwiartce $x > 0$, $y > 0$; w II ćwiartce $x < 0$, $y > 0$.'
  - id: symetria
    name: Kąt 180° − α
    text: 'Ramię odbite w osi $OY$: $\sin(180^\circ - \alpha) = \sin\alpha$, $\cos(180^\circ - \alpha) = -\cos\alpha$.'
  - id: gotowe
    name: Kąty graniczne
    text: 'Przyciski ustawiają $0^\circ$, $90^\circ$ i $180^\circ$ – ramię leży wtedy na osi.'
```

| Przedział kąta $\alpha$ | Położenie punktu $P(x, y)$ | Znak $x$ | Znak $y$ | $\sin\alpha = \frac{y}{r}$ | $\cos\alpha = \frac{x}{r}$ | $\operatorname{tg}\alpha = \frac{y}{x}$ |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| $0^\circ < \alpha < 90^\circ$ (kąt ostry) | I ćwiartka | $+$ | $+$ | $+$ | $+$ | $+$ |
| $90^\circ < \alpha < 180^\circ$ (kąt rozwarty) | II ćwiartka | $-$ | $+$ | $+$ | $-$ | $-$ |

## Kąty graniczne: 0°, 90° i 180° – oraz dlaczego tangens 90° nie istnieje

Nowa definicja pozwala bez najmniejszego wysiłku policzyć wartości funkcji nawet dla kątów „płaskich” i kąta prostego, dla których w ogóle nie da się narysować klasycznego trójkąta. Wystarczy wybrać na drugim ramieniu najprostszy punkt w odległości $r = 1$:

**Dla $\alpha = 0^\circ$:** drugie ramię pokrywa się z dodatnią półosią $OX$. Bierzemy punkt $P = (1, 0)$, więc $x = 1$, $y = 0$, $r = 1$:

$$
\sin 0^\circ = \frac{0}{1} = 0
$$

$$
\cos 0^\circ = \frac{1}{1} = 1
$$

$$
\operatorname{tg} 0^\circ = \frac{0}{1} = 0
$$

**Dla $\alpha = 90^\circ$:** drugie ramię leży pionowo na dodatniej półosi $OY$. Bierzemy punkt $P = (0, 1)$, więc $x = 0$, $y = 1$, $r = 1$:

$$
\sin 90^\circ = \frac{1}{1} = 1
$$

$$
\cos 90^\circ = \frac{0}{1} = 0
$$

A co z $\operatorname{tg} 90^\circ$? Trzeba by policzyć $\frac{y}{x} = \frac{1}{0}$ – **dzielenie przez zero jest niewykonalne**, dlatego **$\operatorname{tg} 90^\circ$ nie istnieje**. Gdy kąt zbliża się do $90^\circ$ od lewej ($89^\circ$, $89{,}9^\circ$), współrzędna $x$ maleje niemal do zera i $\operatorname{tg}\alpha$ rośnie bez granic. Tuż za $90^\circ$ ($90{,}01^\circ$) tangens przeskakuje na ogromne liczby ujemne.

**Dla $\alpha = 180^\circ$ (kąt półpełny):** drugie ramię leży na ujemnej półosi $OX$. Bierzemy punkt $P = (-1, 0)$, więc $x = -1$, $y = 0$, $r = 1$:

$$
\sin 180^\circ = \frac{0}{1} = 0
$$

$$
\cos 180^\circ = \frac{-1}{1} = -1
$$

$$
\operatorname{tg} 180^\circ = \frac{0}{-1} = 0
$$

```callout
kind: uwaga
title: Nie myl „zero” z „nie istnieje”!
text: 'Częsty błąd na sprawdzianach: $\cos 90^\circ = 0$ (bo $\frac{0}{1} = 0$ – zero w liczniku jest całkowicie poprawne!), natomiast $\operatorname{tg} 90^\circ$ **nie istnieje** (bo $\frac{1}{0}$ ma zero w mianowniku). Zapamiętaj też, że dla $\alpha = 180^\circ$ tangens wynosi $0$, bo $\frac{0}{-1} = 0$.'
```

## Lustrzane odbicie w osi OY: wzory redukcyjne dla kątów przyległych

Czy musisz osobno uczyć się na pamięć nowej tabelki dla $120^\circ$, $135^\circ$ i $150^\circ$? Nie – wystarczą **kąty przyległe**, czyli dwa kąty o wspólnym ramieniu, których suma wynosi dokładnie $180^\circ$ (na przykład $60^\circ$ i $120^\circ$ albo $30^\circ$ i $150^\circ$).

Ponieważ kąty $\alpha$ oraz $180^\circ - \alpha$ dopełniają się do półpełnego $180^\circ$, ramię kąta $180^\circ - \alpha$ jest **lustrzanym odbiciem** ramienia kąta $\alpha$ względem pionowej osi $OY$. Jeśli na ramieniu kąta $\alpha$ leży punkt $P = (x, y)$, to po drugiej stronie osi $OY$ w tej samej odległości $r$ leży punkt $P' = (-x, y)$.

Porównaj współrzędne obu punktów:
- wysokość $y$ jest **dokładnie taka sama**,
- odległość $r$ jest **dokładnie taka sama**,
- jedynie pierwsza współrzędna $x$ zamieniła się na liczbę przeciwną $-x$.

Stąd wynikają trzy **wzory redukcyjne** (wzory sprowadzające funkcje kąta rozwartego do znanego kąta ostrego):

$$
\sin(180^\circ - \alpha) = \frac{y}{r} = \sin\alpha
$$

$$
\cos(180^\circ - \alpha) = \frac{-x}{r} = -\cos\alpha
$$

$$
\operatorname{tg}(180^\circ - \alpha) = \frac{y}{-x} = -\operatorname{tg}\alpha \qquad (\alpha \neq 90^\circ)
$$

Wzory dla sinusa i cosinusa zachodzą dla **każdego** kąta $\alpha \in [0^\circ; 180^\circ]$ (również na granicach $0^\circ, 90^\circ, 180^\circ$ oraz wtedy, gdy $\alpha$ samo jest kątem rozwartym), a wzór dla tangensa dla każdego $\alpha \in [0^\circ; 180^\circ] \setminus \{90^\circ\}$.

```callout
kind: zapamietaj
title: Błyskawiczny przepis na kąt rozwarty
text: |
  Chcesz policzyć funkcję dla kąta rozwartego, np. $150^\circ$? Sprawdź, ile brakuje mu do $180^\circ$: $180^\circ - 150^\circ = 30^\circ$. Następnie weź wartość dla $30^\circ$ i dopasuj znak dla II ćwiartki (**sinus** zostaje z plusem, **cosinus i tangens** dostają minus):

  - $\sin 150^\circ = \sin 30^\circ$, czyli $\frac{1}{2}$,
  - $\cos 150^\circ = -\cos 30^\circ$, czyli $-\frac{\sqrt{3}}{2}$,
  - $\operatorname{tg} 150^\circ = -\operatorname{tg} 30^\circ$, czyli $-\frac{\sqrt{3}}{3}$.
```

Poniżej znajdziesz pełną mapę wartości dokładnych dla wszystkich kluczowych kątów od $0^\circ$ do $180^\circ$ – zwróć uwagę na symetrię względem kolumny $90^\circ$:

| $\alpha$ | $0^\circ$ | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ | $120^\circ$ | $135^\circ$ | $150^\circ$ | $180^\circ$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $\sin\alpha$ | $0$ | $\frac{1}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{3}}{2}$ | $1$ | $\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{1}{2}$ | $0$ |
| $\cos\alpha$ | $1$ | $\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{1}{2}$ | $0$ | $-\frac{1}{2}$ | $-\frac{\sqrt{2}}{2}$ | $-\frac{\sqrt{3}}{2}$ | $-1$ |
| $\operatorname{tg}\alpha$ | $0$ | $\frac{\sqrt{3}}{3}$ | $1$ | $\sqrt{3}$ | nie istnieje | $-\sqrt{3}$ | $-1$ | $-\frac{\sqrt{3}}{3}$ | $0$ |

Zwróć uwagę na bardzo ważną konsekwencję tej symetrii: **równanie $\sin\alpha = \frac{1}{2}$ w przedziale $[0^\circ; 180^\circ]$ ma DWA rozwiązania** ($\alpha = 30^\circ$ oraz $\alpha = 150^\circ$), ponieważ oba te punkty leżą na tej samej wysokości $y$. Natomiast cosinus maleje ściśle od $1$ aż do $-1$, więc równanie $\cos\alpha = -\frac{1}{2}$ ma w tym przedziale **tylko jedno rozwiązanie** ($\alpha = 120^\circ$)!

## Przykłady rozwiązane krok po kroku

```derivation
title: 'Przykład 1: Wartości funkcji ze współrzędnych punktu'
intro: 'Punkt $P = (-3, 4)$ leży na końcowym ramieniu kąta $\alpha \in [0^\circ; 180^\circ]$. Oblicz $\sin\alpha$, $\cos\alpha$ oraz $\operatorname{tg}\alpha$.'
idea: 'Z definicji w układzie współrzędnych: $\sin\alpha = \frac{y}{r}$, $\cos\alpha = \frac{x}{r}$, $\operatorname{tg}\alpha = \frac{y}{x}$, gdzie $r$ to odległość punktu od początku układu. Znaki wynikają z ćwiartki: w II ćwiartce $x < 0$, a $y$ i $r$ są dodatnie.'
steps:
  - text: 'Mamy $x = -3 < 0$ i $y = 4 > 0$, więc punkt leży w II ćwiartce ($\sin > 0$, $\cos < 0$, $\operatorname{tg} < 0$). Najpierw odległość $r$ – z twierdzenia Pitagorasa:'
    eq: 'r = \sqrt{(-3)^2 + 4^2}'
    op: 'Podnosimy do kwadratu i dodajemy'
    why: 'Kwadrat liczby ujemnej jest dodatni: $(-3)^2 = (-3) \cdot (-3) = 9$. Dlatego $r$ wychodzi dodatnie – to długość.'
  - eq: 'r = \sqrt{9 + 16} = \sqrt{25} = 5'
    op: 'Sinus: $\frac{y}{r}$'
  - eq: '\sin\alpha = \frac{y}{r} = \frac{4}{5} = 0{,}8'
    op: 'Cosinus: $\frac{x}{r}$'
    why: 'Do cosinusa wstawiamy ujemne $x = -3$ – dlatego cosinus kąta rozwartego wychodzi ujemny.'
  - eq: '\cos\alpha = \frac{x}{r} = \frac{-3}{5} = -0{,}6'
    op: 'Tangens: $\frac{y}{x}$'
    why: 'Tangens istnieje, bo $x = -3 \neq 0$. Iloraz liczby dodatniej przez ujemną jest ujemny.'
  - eq: '\operatorname{tg}\alpha = \frac{y}{x} = \frac{4}{-3}'
final: '\sin\alpha = \frac{4}{5}, \quad \cos\alpha = -\frac{3}{5}, \quad \operatorname{tg}\alpha = -\frac{4}{3}'
result: 'Dla kąta $\alpha$ otrzymujemy **$\sin\alpha = \frac{4}{5}$**, **$\cos\alpha = -\frac{3}{5}$** oraz **$\operatorname{tg}\alpha = -\frac{4}{3}$**.'
```

```derivation
title: 'Przykład 2: Wartość wyrażenia ze wzorów redukcyjnych'
task: 'W = \sin 150^\circ \cdot \cos 120^\circ + \operatorname{tg} 135^\circ'
idea: 'Kąty $\alpha$ i $180^\circ - \alpha$ wyznaczają na półokręgu jednostkowym punkty symetryczne względem osi $OY$: mają tę samą wysokość $y$ (ten sam sinus) i przeciwne $x$ (przeciwny cosinus, a więc i tangens). Każdy kąt rozwarty zamieniamy tak na kąt ostry z tabeli, a potem liczymy $W$.'
steps:
  - eq: '\sin 150^\circ = \sin(180^\circ - 30^\circ) = \sin 30^\circ = \frac{1}{2}'
    op: 'Teraz $\cos 120^\circ$, czyli $\cos(180^\circ - 60^\circ)$'
    why: 'Punkty dla $120^\circ$ i $60^\circ$ są symetryczne względem osi $OY$, więc ich pierwsze współrzędne różnią się znakiem – cosinus zmienia znak.'
  - eq: '\cos 120^\circ = \cos(180^\circ - 60^\circ) = -\cos 60^\circ = -\frac{1}{2}'
    op: 'I $\operatorname{tg} 135^\circ$, czyli $\operatorname{tg}(180^\circ - 45^\circ)$'
    why: 'Tangens to iloraz $\frac{y}{x}$: $y$ się nie zmienia, a $x$ zmienia znak – więc cały iloraz zmienia znak.'
  - eq: '\operatorname{tg} 135^\circ = \operatorname{tg}(180^\circ - 45^\circ) = -\operatorname{tg} 45^\circ = -1'
    op: 'Wstawiamy trzy wartości do $W$'
  - eq: 'W = \frac{1}{2} \cdot \left(-\frac{1}{2}\right) + (-1)'
    op: 'Najpierw mnożenie'
    why: 'Kolejność działań: mnożenie przed dodawaniem. Iloczyn liczby dodatniej i ujemnej jest ujemny: $\frac{1}{2} \cdot \left(-\frac{1}{2}\right) = -\frac{1}{4}$.'
  - eq: 'W = -\frac{1}{4} - 1'
    op: 'Zapisujemy $1$ jako $\frac{4}{4}$'
    why: 'Ułamki odejmujemy przy wspólnym mianowniku, a $1 = \frac{4}{4}$.'
  - eq: 'W = -\frac{1}{4} - \frac{4}{4}'
final: 'W = -\frac{5}{4} = -1{,}25'
result: 'Dokładna wartość wyrażenia wynosi **$W = -\frac{5}{4} = -1{,}25$**.'
```

## Ćwiczenia do samodzielnego rozwiązania

```match
title: Połącz wyrażenie z jego dokładną wartością
pairs:
  - { left: '$\sin 120^\circ$', right: '$\frac{\sqrt{3}}{2}$' }
  - { left: '$\cos 150^\circ$', right: '$-\frac{\sqrt{3}}{2}$' }
  - { left: '$\operatorname{tg} 135^\circ$', right: '$-1$' }
  - { left: '$\cos 180^\circ$', right: '$-1$ (punkt $(-1, 0)$ na osi $OX$)' }
  - { left: '$\sin 90^\circ$', right: '$1$' }
```

```reveal
title: 'Zadanie 1: Punkt w II ćwiartce i jedynka trygonometryczna'
prompt: 'Na końcowym ramieniu kąta $\alpha \in [0^\circ; 180^\circ]$ leży punkt $P = (-5, 12)$. Oblicz $\sin\alpha$, $\cos\alpha$ oraz $\operatorname{tg}\alpha$, a następnie sprawdź rachunkiem, czy dla tego kąta rozwartego nadal zachodzi jedynka trygonometryczna $\sin^2\alpha + \cos^2\alpha = 1$.'
hint: 'Oblicz najpierw $r = \sqrt{x^2 + y^2}$. Pamiętaj, że $(-5)^2 = 25$ (kwadrat liczby ujemnej jest dodatni), ale w samym cosinusie i tangensie używasz ujemnego $x = -5$.'
parts:
  - label: 'a) $\sin\alpha$, $\cos\alpha$ i $\operatorname{tg}\alpha$'
    idea: 'Najpierw odległość $r$ punktu od początku układu (twierdzenie Pitagorasa), potem definicje $\sin\alpha = \frac{y}{r}$, $\cos\alpha = \frac{x}{r}$, $\operatorname{tg}\alpha = \frac{y}{x}$ dla $x = -5$ i $y = 12$.'
    steps:
      - eq: 'r = \sqrt{(-5)^2 + 12^2}'
        op: 'Podnosimy do kwadratu i dodajemy'
        why: 'Nawias przy liczbie ujemnej jest ważny: $(-5)^2 = (-5) \cdot (-5) = 25$, a $-5^2$ oznaczałoby $-25$.'
      - eq: 'r = \sqrt{25 + 144} = \sqrt{169} = 13'
        op: 'Sinus: $\frac{y}{r}$'
      - eq: '\sin\alpha = \frac{y}{r} = \frac{12}{13}'
        op: 'Cosinus: $\frac{x}{r}$'
        why: 'Pierwsza współrzędna $x = -5$ jest ujemna (II ćwiartka), więc cosinus wychodzi ujemny.'
      - eq: '\cos\alpha = \frac{x}{r} = -\frac{5}{13}'
        op: 'Tangens: $\frac{y}{x}$'
      - eq: '\operatorname{tg}\alpha = \frac{y}{x} = \frac{12}{-5}'
    final: '\sin\alpha = \frac{12}{13}, \quad \cos\alpha = -\frac{5}{13}, \quad \operatorname{tg}\alpha = -\frac{12}{5}'
  - label: 'b) Sprawdzenie jedynki trygonometrycznej'
    task: '\sin^2\alpha + \cos^2\alpha = 1'
    idea: 'Wstawiamy obliczone wartości i liczymy. Wynik musi wynieść $1$, bo $\sin^2\alpha + \cos^2\alpha = \frac{y^2 + x^2}{r^2}$, a z twierdzenia Pitagorasa $x^2 + y^2 = r^2$ – także wtedy, gdy $x$ jest ujemne.'
    steps:
      - eq: '\sin^2\alpha + \cos^2\alpha = \left(\frac{12}{13}\right)^2 + \left(-\frac{5}{13}\right)^2'
        op: 'Podnosimy ułamki do kwadratu'
        why: 'Ułamek podnosimy do kwadratu, podnosząc osobno licznik i mianownik. Kwadrat ujemnego cosinusa jest dodatni: $\left(-\frac{5}{13}\right)^2 = \frac{25}{169}$.'
      - eq: '\sin^2\alpha + \cos^2\alpha = \frac{144}{169} + \frac{25}{169}'
        op: 'Dodajemy liczniki – mianownik jest wspólny'
    final: '\sin^2\alpha + \cos^2\alpha = \frac{169}{169} = 1'
result: 'Mamy **$\sin\alpha = \frac{12}{13}$**, **$\cos\alpha = -\frac{5}{13}$**, **$\operatorname{tg}\alpha = -\frac{12}{5}$**, a jedynka trygonometryczna $\sin^2\alpha + \cos^2\alpha = 1$ jest spełniona!'
```

```reveal
title: 'Zadanie 2: Wzory redukcyjne i równanie z sinusem'
prompt: 'a) Oblicz dokładną wartość wyrażenia $W = 2\sin 135^\circ \cdot \cos 135^\circ + \cos 180^\circ$. b) Wyznacz wszystkie kąty $\alpha \in [0^\circ; 180^\circ]$, które spełniają równanie $\sin\alpha = \frac{\sqrt{3}}{2}$.'
hint: 'W podpunkcie a) zamień $135^\circ$ na $180^\circ - 45^\circ$ i pamiętaj, że $\cos 135^\circ < 0$ oraz $\cos 180^\circ = -1$. W podpunkcie b) zastanów się, czy w II ćwiartce istnieje drugi kąt o tej samej wysokości $y$.'
parts:
  - label: 'a) Wartość wyrażenia $W$'
    task: 'W = 2\sin 135^\circ \cdot \cos 135^\circ + \cos 180^\circ'
    idea: 'Kąt $135^\circ = 180^\circ - 45^\circ$ wyznacza na półokręgu jednostkowym punkt symetryczny względem osi $OY$ do punktu kąta $45^\circ$: ten sam sinus, przeciwny cosinus. Kąt $180^\circ$ wyznacza punkt $(-1, 0)$, więc $\cos 180^\circ = -1$.'
    steps:
      - eq: '\sin 135^\circ = \sin(180^\circ - 45^\circ) = \sin 45^\circ = \frac{\sqrt{2}}{2}'
        op: 'Teraz $\cos 135^\circ$ – ze zmianą znaku'
        why: 'Cosinus to pierwsza współrzędna punktu na półokręgu jednostkowym, a punkty dla $135^\circ$ i $45^\circ$ mają przeciwne pierwsze współrzędne.'
      - eq: '\cos 135^\circ = -\cos 45^\circ = -\frac{\sqrt{2}}{2}'
        op: 'Wstawiamy obie wartości i $\cos 180^\circ = -1$ do $W$'
      - eq: 'W = 2 \cdot \frac{\sqrt{2}}{2} \cdot \left(-\frac{\sqrt{2}}{2}\right) + (-1)'
        op: 'Mnożymy w pierwszym składniku'
        why: '$\sqrt{2} \cdot \sqrt{2} = 2$, bo $\sqrt{2}$ to liczba, której kwadrat wynosi $2$. Stąd $\frac{\sqrt{2}}{2} \cdot \left(-\frac{\sqrt{2}}{2}\right) = -\frac{2}{4} = -\frac{1}{2}$, a razy $2$ daje $-1$.'
      - eq: 'W = -1 - 1'
    final: 'W = -2'
  - label: 'b) Równanie $\sin\alpha = \frac{\sqrt{3}}{2}$'
    task: '\sin\alpha = \frac{\sqrt{3}}{2}, \quad \alpha \in [0^\circ; 180^\circ]'
    idea: 'Sinus to wysokość $y$ punktu na półokręgu jednostkowym. Pozioma prosta $y = \frac{\sqrt{3}}{2}$ przecina górny półokrąg w dwóch punktach symetrycznych względem osi $OY$ – w I i w II ćwiartce. Dlatego szukamy dwóch kątów.'
    steps:
      - text: 'Z tabeli kątów ostrych $\sin 60^\circ = \frac{\sqrt{3}}{2}$, więc w I ćwiartce:'
        eq: '\alpha_1 = 60^\circ'
        op: 'Drugi kąt ze wzoru $\sin(180^\circ - \alpha) = \sin\alpha$'
        why: 'Kąt $180^\circ - 60^\circ$ wyznacza punkt symetryczny względem osi $OY$ – na tej samej wysokości $y$, więc z tym samym sinusem.'
      - eq: '\alpha_2 = 180^\circ - 60^\circ = 120^\circ'
    final: '\alpha_1 = 60^\circ, \quad \alpha_2 = 120^\circ'
result: 'a) Dokładna wartość wyrażenia to **$W = -2$**. b) Równanie spełniają dwa kąty: **$\alpha = 60^\circ$** oraz **$\alpha = 120^\circ$**.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Dlaczego cosinus każdego kąta rozwartego ($90^\circ < \alpha < 180^\circ$) jest liczbą ujemną?'
    options:
      - text: 'Ponieważ punkt $P(x, y)$ na drugim ramieniu leży w II ćwiartce, więc $x < 0$, a odległość $r > 0$ – stąd $\cos\alpha = \frac{x}{r} < 0$.'
        correct: true
      - text: 'Ponieważ odległość $r$ punktu od początku układu dla kątów rozwartych staje się ujemna.'
        feedback: 'Odległość $r = \sqrt{x^2 + y^2}$ jest zawsze liczbą dodatnią. Znak minus pochodzi wyłącznie z ujemnej współrzędnej $x$.'
      - text: 'Ponieważ w II ćwiartce obie współrzędne $x$ i $y$ punktu $P$ są ujemne.'
        feedback: 'W II ćwiartce punkt leży nad osią $OX$, więc $y > 0$ (dlatego sinus kąta rozwartego jest dodatni!). Ujemna jest tylko współrzędna $x$.'
    explanation: 'W II ćwiartce $x < 0$, $y > 0$ oraz $r > 0$. Z definicji $\cos\alpha = \frac{x}{r}$ jest ilorazem liczby ujemnej i dodatniej, więc zawsze przyjmuje wartość ujemną.'
  - question: 'Dla którego kąta z przedziału $[0^\circ; 180^\circ]$ tangens **nie istnieje**?'
    options:
      - text: '$90^\circ$'
        correct: true
      - text: '$0^\circ$'
        feedback: 'Dla $0^\circ$ mamy punkt $(1, 0)$, więc $\operatorname{tg} 0^\circ$ wynosi $\frac{0}{1}$, czyli $0$ (istnieje i wynosi zero).'
      - text: '$180^\circ$'
        feedback: 'Dla $180^\circ$ mamy punkt $(-1, 0)$, więc $\operatorname{tg} 180^\circ$ wynosi $\frac{0}{-1}$, czyli $0$ (istnieje i wynosi zero).'
    explanation: 'Dla $\alpha = 90^\circ$ każdy punkt na drugim ramieniu leży na osi $OY$ i ma $x = 0$. Wzór $\operatorname{tg}\alpha = \frac{y}{x}$ wymagałby dzielenia przez zero.'
  - question: 'Na końcowym ramieniu kąta $\alpha \in [0^\circ; 180^\circ]$ leży punkt $P = (-2, 2)$. Ile wynosi $\cos\alpha$?'
    options:
      - text: '$-\frac{\sqrt{2}}{2}$'
        correct: true
      - text: '$\frac{\sqrt{2}}{2}$'
        feedback: 'Uwaga na znak! Punkt $P = (-2, 2)$ leży w II ćwiartce ($x = -2 < 0$), więc cosinus musi być ujemny.'
      - text: '$-1$'
        feedback: '$-1$ to wartość tangensa ($\frac{2}{-2}$). Dla cosinusa trzeba podzielić $x = -2$ przez odległość $r = 2\sqrt{2}$.'
    explanation: |
      Najpierw obliczamy odległość punktu $P = (-2, 2)$ od początku układu:

      $$
      r = \sqrt{(-2)^2 + 2^2} = \sqrt{8} = 2\sqrt{2}
      $$

      Następnie wstawiamy $x = -2$ i $r = 2\sqrt{2}$ do definicji cosinusa i usuwamy niewymierność z mianownika:

      $$
      \cos\alpha = \frac{-2}{2\sqrt{2}} = -\frac{1}{\sqrt{2}}
      $$

      $$
      \cos\alpha = -\frac{\sqrt{2}}{2}
      $$

      (Odpowiada to kątowi $\alpha = 135^\circ$.)
  - question: 'Ile rozwiązań w przedziale $[0^\circ; 180^\circ]$ ma równanie $\sin\alpha = \frac{1}{2}$, a ile równanie $\cos\alpha = -\frac{1}{2}$?'
    options:
      - text: 'Pierwsze ma dwa rozwiązania ($30^\circ$ i $150^\circ$), a drugie jedno ($120^\circ$).'
        correct: true
      - text: 'Oba równania mają dokładnie po jednym rozwiązaniu.'
        feedback: 'Pamiętaj, że $\sin(180^\circ - \alpha) = \sin\alpha$, więc każdą dodatnią wartość mniejszą od $1$ sinus przyjmuje dwa razy – dla kąta ostrego i dla jego kąta przyległego!'
      - text: 'Oba równania mają po dwa rozwiązania.'
        feedback: 'Cosinus jest ujemny wyłącznie dla kątów rozwartych i w przedziale $[0^\circ; 180^\circ]$ stale maleje od $1$ do $-1$, więc wartość $-\frac{1}{2}$ przyjmuje tylko raz – dla $120^\circ$.'
    explanation: 'Kąty $30^\circ$ i $150^\circ$ mają tę samą dodatnią wysokość $y$, stąd dwa rozwiązania dla sinusa. Cosinus jednoznacznie odróżnia kąt ostry (znak $+$) od rozwartego (znak $-$).'
```

## Podsumowanie

- Dla kąta $\alpha \in [0^\circ; 180^\circ]$ z wierzchołkiem w $(0, 0)$ i punktem $P(x, y)$ na drugim ramieniu (w odległości $r = \sqrt{x^2 + y^2} > 0$) definiujemy: $\sin\alpha = \frac{y}{r}$, $\cos\alpha = \frac{x}{r}$ oraz $\operatorname{tg}\alpha = \frac{y}{x}$ (dla $\alpha \neq 90^\circ$).
- W I ćwiartce ($0^\circ < \alpha < 90^\circ$) wszystkie trzy funkcje są dodatnie; w II ćwiartce ($90^\circ < \alpha < 180^\circ$) punkt leży po lewej stronie osi $OY$ ($x < 0, y > 0$), dlatego **sinus jest dodatni**, a **cosinus i tangens są ujemne**.
- Dla kątów granicznych zachodzi: $\sin 0^\circ = 0$, $\cos 0^\circ = 1$, $\operatorname{tg} 0^\circ = 0$; $\sin 90^\circ = 1$, $\cos 90^\circ = 0$ ($\operatorname{tg} 90^\circ$ **nie istnieje**); $\sin 180^\circ = 0$, $\cos 180^\circ = -1$, $\operatorname{tg} 180^\circ = 0$.
- Kąty przyległe $\alpha$ i $180^\circ - \alpha$ są symetryczne względem osi $OY$, skąd wynikają wzory redukcyjne: $\sin(180^\circ - \alpha) = \sin\alpha$, $\cos(180^\circ - \alpha) = -\cos\alpha$ oraz $\operatorname{tg}(180^\circ - \alpha) = -\operatorname{tg}\alpha$.
- Sinus przyjmuje tę samą wartość dodatnią dla kąta ostrego i jego kąta przyległego, natomiast znak cosinusa natychmiast zdradza, czy kąt jest ostry, prosty, czy rozwarty.
