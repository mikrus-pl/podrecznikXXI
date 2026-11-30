---
title: 'Wektory na płaszczyźnie: współrzędne, długość, dodawanie i mnożenie przez liczbę'
requirements: ["IV.8"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz pojęcie wektora na płaszczyźnie oraz odróżnisz wektory równe, przeciwne i wektor zerowy zarówno geometrycznie, jak i na podstawie współrzędnych,
  - wyznaczysz współrzędne wektora o danych końcach, obliczysz jego długość oraz wyznaczysz brakujący początek lub koniec wektora,
  - wykonasz dodawanie, odejmowanie wektorów i mnożenie wektora przez liczbę metodą geometryczną (reguła trójkąta i równoległoboku) oraz analityczną,
  - rozpoznasz wektory równoległe na podstawie warunku proporcjonalności współrzędnych i zastosujesz wektory w zadaniach geometrycznych na płaszczyźnie kartezjańskiej.
keywords:
  - wektor na płaszczyźnie
  - współrzędne wektora
  - długość wektora
  - dodawanie wektorów
  - reguła trójkąta
  - reguła równoległoboku
  - mnożenie wektora przez liczbę
  - wektory równoległe
  - wektor przeciwny
---

## Dron w locie i boczny wiatr – dlaczego sama liczba nie wystarczy?

Wyobraź sobie operatora drona ratowniczego, który śledzi lot na cyfrowej mapie w układzie współrzędnych (jedna jednostka odpowiada $1\ \text{km}$, oś $Ox$ wskazuje wschód, a oś $Oy$ wskazuje północ). Dron startuje z lądowiska $A(1, 2)$ i dolatuje do wieży obserwacyjnej $B(5, 5)$. Gdyby operator zapisał w raporcie jedynie jedną liczbę – odległość $5\ \text{km}$ – inny ratownik nie wiedziałby, w którym miejscu znalazł się dron, ponieważ w odległości $5\ \text{km}$ od punktu $A(1, 2)$ leży cały okrąg złożony z nieskończenie wielu punktów.

Pełną informację o takim przemieszczeniu daje dopiero opis uwzględniający jednocześnie **jak daleko** i **w którą stronę** przesunął się dron: o $4\ \text{km}$ na wschód (ponieważ $5 - 1 = 4$) oraz o $3\ \text{km}$ na północ (ponieważ $5 - 2 = 3$). Co więcej, jeśli w czasie kolejnego etapu lotu dron otrzymuje rozkaz przesunięcia o $2\ \text{km}$ na wschód i $1\ \text{km}$ na południe, a jednocześnie boczny wiatr znosi maszynę o dodatkowy $1\ \text{km}$ na wschód, to końcowe przemieszczenie powstaje przez złożenie obu ruchów.

Właśnie dlatego matematycy i fizycy wprowadzili pojęcie **wektora**. Zwykła liczba (nazywana **skalarem**) opisuje jedynie wielkość, taką jak masa, temperatura czy pole powierzchni. Wektor rozwiązuje ograniczenie zwykłych liczb: w jednym obiekcie łączy **kierunek**, **zwrot** oraz **długość**, a na dodatek pozwala wykonywać obliczenia algebraiczne na przemieszczeniach, prędkościach, siłach i figurach geometrycznych bez żmudnego układania równań prostych.

```recap
title: 'Zanim zaczniesz – przypomnij sobie trzy narzędzia z geometrii na płaszczyźnie'
prompt: 'Rachunek wektorowy łączy rysunek geometryczny ze współrzędnymi punktów. Otwórz wybraną kartę, jeśli chcesz szybko odświeżyć wcześniejsze wzory.'
tabs:
  - label: 'Odległość dwóch punktów'
    text: 'Odległość między punktami $A(x_A, y_A)$ i $B(x_B, y_B)$ na płaszczyźnie kartezjańskiej wyraża się wzorem $\lvert AB \rvert = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$, który wynika bezpośrednio z twierdzenia Pitagorasa.'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/symetrie-odleglosc-i-srodek-odcinka
    linkLabel: 'Wróć do odległości i środka odcinka'
  - label: 'Przesunięcie wykresu o wektor'
    text: 'Przesuwając wykres funkcji $y = f(x)$ o $p$ jednostek w prawo i $q$ jednostek w górę, przesuwaliśmy każdy punkt tego wykresu o ten sam wektor $[p, q]$, otrzymując wykres funkcji $y = f(x - p) + q$.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/przesuwanie-wykresu-funkcji
    linkLabel: 'Wróć do przesuwania wykresów'
  - label: 'Proste równoległe'
    text: 'Dwie proste nierównoległe do osi $Oy$ są równoległe wtedy i tylko wtedy, gdy mają równe współczynniki kierunkowe, czyli nachylają się do osi $Ox$ pod tym samym kątem.'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/proste-rownolegle-i-prostopadle
    linkLabel: 'Wróć do prostych równoległych'
  - label: 'Jak to się łączy z dzisiejszym tematem?'
    text: 'Wzór na długość wektora jest dokładnie tym samym wzorem, którym obliczasz odległość jego końców. Przesunięcie o wektor $[p, q]$ z lekcji o wykresach staje się teraz pełnoprawnym obiektem algebraicznym, na którym nauczysz się dodawać, odejmować, skalować i badać równoległość bez użycia współczynnika kierunkowego.'
```

## Czym jest wektor? Współrzędne, równość i długość wektora

W geometrii **wektor** $\overrightarrow{AB}$ to uporządkowana para punktów $(A, B)$ przedstawiana jako odcinek ze strzałką skierowaną od punktu $A$ do punktu $B$. Punkt $A$ nazywamy **początkiem wektora**, a punkt $B$ nazywamy **końcem wektora**. Każdy niezerowy wektor opisują dokładnie trzy cechy:

1. **Kierunek** – wyznacza go prosta przechodząca przez punkty $A$ i $B$ (wszystkie proste równoległe do prostej $AB$ mają ten sam kierunek).
2. **Zwrot** – określa, w którą z dwóch możliwych stron wzdłuż wybranego kierunku wskazuje grot strzałki (od $A$ do $B$ albo od $B$ do $A$).
3. **Długość** (zwana też modułem wektora) – jest równa długości odcinka $AB$ i zapisujemy ją jako $\lvert \overrightarrow{AB} \rvert$.

```scene
model: matematyka/wektory-dodawanie
title: 'Koniec minus początek'
caption: 'Wektor AB rozłożony na krok poziomy (niebieski) i pionowy (fioletowy). Punkty A, B i C przeciągasz po kratkach. Przełącznik „Kopia w C” zaczepia ten sam wektor w innym punkcie.'
height: 470
params: { tryb: wspolrzedne, cx: -2, cy: 0, xmin: -4, xmax: 10, ymin: -5, ymax: 8 }
controls:
  - { id: kopia, label: 'Kopia w C', type: toggle, value: false }
  - { id: ax, label: 'A: pierwsza współrzędna', type: slider, min: -4, max: 10, step: 1, value: 1 }
  - { id: ay, label: 'A: druga współrzędna', type: slider, min: -5, max: 8, step: 1, value: 2 }
  - { id: bx, label: 'B: pierwsza współrzędna', type: slider, min: -4, max: 10, step: 1, value: 5 }
  - { id: by, label: 'B: druga współrzędna', type: slider, min: -5, max: 8, step: 1, value: 5 }
steps:
  - title: Przemieszczenie drona
    text: 'Z $A(1, 2)$ do $B(5, 5)$: $4$ kratki w prawo i $3$ w górę. Te dwie liczby to współrzędne wektora: $\overrightarrow{AB} = [4, 3]$.'
    focus: skladowe
    state: { ax: 1, ay: 2, bx: 5, by: 5, kopia: false }
  - title: Długość z Pitagorasa
    text: 'Kroki $4$ i $3$ są przyprostokątnymi, a wektor – przeciwprostokątną: $\lvert \overrightarrow{AB} \rvert = \sqrt{4^2 + 3^2} = 5$.'
    focus: punkty
    state: { ax: 1, ay: 2, bx: 5, by: 5, kopia: false }
  - title: Ten sam wektor w innym miejscu
    text: 'Z $C(-2, 0)$ te same kroki prowadzą do $D(2, 3)$. Strzałki mają ten sam kierunek, zwrot i długość, więc $\overrightarrow{CD} = \overrightarrow{AB}$.'
    focus: kopia
    state: { ax: 1, ay: 2, bx: 5, by: 5, kopia: true, cx: -2, cy: 0 }
  - title: Odwrotna kolejność
    text: 'Zamień końce: z $B$ do $A$ idziemy $4$ w lewo i $3$ w dół, więc $\overrightarrow{BA} = [-4, -3] = -\overrightarrow{AB}$. Dlatego zawsze „koniec minus początek”.'
    state: { ax: 5, ay: 5, bx: 1, by: 2, kopia: false }
  - title: Twoja kolej
    text: 'Ustaw $A(-3, 2)$ i $B(5, -4)$ i odczytaj $\overrightarrow{AB}$. Potem włącz kopię i przeciągnij $C$ do $(1, 7)$ – gdzie wypadnie $D$?'
    state: { ax: -3, ay: 2, bx: 5, by: -4, kopia: false, cx: -2, cy: 0 }
parts:
  - id: punkty
    name: Wektor AB
    text: 'Strzałka od początku $A$ do końca $B$; nad nią jej współrzędne.'
  - id: skladowe
    name: Kroki poziomy i pionowy
    text: '$x_B - x_A$ (niebieski) i $y_B - y_A$ (fioletowy) – współrzędne wektora.'
  - id: kopia
    name: Ten sam wektor zaczepiony w C
    text: 'Wektory równe: te same współrzędne, inny punkt zaczepienia. Koniec $D = C + \overrightarrow{AB}$.'
```

Sprawdź teraz kluczową ideę rachunku wektorowego na konkretnym przykładzie liczbowym. Rozważ dwa przemieszczenia na mapie:

- pierwsze prowadzi z punktu $A(1, 2)$ do punktu $B(5, 5)$ – zmiana pierwszej współrzędnej wynosi $5 - 1 = 4$, a zmiana drugiej współrzędnej wynosi $5 - 2 = 3$;
- drugie prowadzi z punktu $C(-2, 0)$ do punktu $D(2, 3)$ – zmiana pierwszej współrzędnej wynosi $2 - (-2) = 4$, a zmiana drugiej współrzędnej wynosi $3 - 0 = 3$.

Choć wektory $\overrightarrow{AB}$ i $\overrightarrow{CD}$ zaczepiono w innych punktach płaszczyzny, oba opisują **identyczne przesunięcie**: o $4$ jednostki w prawo i o $3$ jednostki w górę. Mają ten sam kierunek, ten sam zwrot i tę samą długość równą $5$. Dlatego w matematyce uznajemy takie wektory za **równe** i piszemy $\overrightarrow{AB} = \overrightarrow{CD}$ oraz $\overrightarrow{AB} = [4, 3]$.

```callout
kind: definicja
title: 'Współrzędne i długość wektora na płaszczyźnie kartezjańskiej'
text: |
  Dla dowolnych dwóch punktów $A(x_A, y_A)$ oraz $B(x_B, y_B)$ **współrzędne wektora** $\overrightarrow{AB}$ wyznaczamy, odejmując współrzędne początku od współrzędnych końca:

  $$
  \overrightarrow{AB} = [x_B - x_A,\; y_B - y_A]
  $$

  Jeśli wektor oznaczony jedną literą ma postać $\vec{u} = [u_x, u_y]$, to jego **długość** obliczymy z twierdzenia Pitagorasa dla trójkąta prostokątnego o przyprostokątnych długości $\lvert u_x \rvert$ i $\lvert u_y \rvert$:

  $$
  \lvert \vec{u} \rvert = \sqrt{u_x^2 + u_y^2}
  $$

  Wyróżniamy dodatkowo dwa szczególne pojęcia:
  - **Wektor zerowy** $\vec{0} = [0, 0]$ ma początek pokrywający się z końcem ($\overrightarrow{AA} = \vec{0}$), jego długość wynosi $0$, a kierunek i zwrot są nieokreślone.
  - **Wektor przeciwny** do wektora $\vec{u} = [u_x, u_y]$ to wektor $-\vec{u} = [-u_x, -u_y]$; ma on ten sam kierunek i tę samą długość co wektor $\vec{u}$, ale **przeciwny zwrot** (dla odcinka skierowanego zachodzi $\overrightarrow{BA} = -\overrightarrow{AB}$).
```

```callout
kind: uwaga
title: 'Koniec minus początek i dwa różne rodzaje nawiasów'
text: |
  1. **Kolejność odejmowania ma kluczowe znaczenie:** wektor $\overrightarrow{AB}$ ma współrzędne $[x_B - x_A,\; y_B - y_A]$ (**koniec minus początek**). Zamiana kolejności na $[x_A - x_B,\; y_A - y_B]$ daje wektor przeciwny $\overrightarrow{BA}$, wskazujący w dokładnie odwrotną stronę!
  2. **Rozróżniaj nawiasy:** współrzędne **punktu** zapisujemy w nawiasach okrągłych, np. $A(1, 2)$, natomiast współrzędne **wektora** zapisujemy w nawiasach kwadratowych, np. $\vec{u} = [4, 3]$. Dzięki temu już na pierwszy rzut oka odróżnisz miejsce na płaszczyźnie od przesunięcia.
```

Przećwiczmy wyznaczanie współrzędnych wektora, jego długości oraz szukanie nieznanego końca wektora równego danemu wektorowi.

```derivation
title: 'Wyznaczanie współrzędnych, długości wektora oraz punktu końcowego'
intro: 'Dane są punkty $A(-3, 2)$, $B(5, -4)$ oraz $C(1, 7)$. Oblicz współrzędne i długość wektora $\overrightarrow{AB}$, a następnie wyznacz współrzędne takiego punktu $D$, dla którego $\overrightarrow{CD} = \overrightarrow{AB}$.'
steps:
  - label: 'Krok 1 – Współrzędne wektora AB (koniec minus początek)'
    text: 'Odejmujemy współrzędne początku $A(-3, 2)$ od odpowiednich współrzędnych końca $B(5, -4)$.'
    eq: '\overrightarrow{AB} = [5 - (-3),\; -4 - 2]'
    op: 'Wykonujemy odejmowanie w obu współrzędnych'
    why: 'Zapis $5 - (-3)$ zamieniamy na $5 + 3 = 8$, a różnica $-4 - 2$ daje $-6$.'
  - label: 'Krok 2 – Uproszczony zapis wektora AB'
    eq: '\overrightarrow{AB} = [8, -6]'
    op: 'Podstawiamy współrzędne $u_x = 8$ oraz $u_y = -6$ do wzoru na długość wektora'
    why: 'Kwadrat ujemnej współrzędnej $-6$ jest liczbą dodatnią, więc zamykamy liczbę $-6$ w nawiasie przed podniesieniem do kwadratu.'
  - label: 'Krok 3 – Obliczenie długości wektora AB'
    eq: '\lvert \overrightarrow{AB} \rvert = \sqrt{8^2 + (-6)^2}'
    op: 'Obliczamy kwadraty $64$ i $36$, dodajemy je i wyciągamy pierwiastek'
    why: 'Suma $64 + 36$ daje dokładnie $100$, a pierwiastek arytmetyczny ze $100$ jest równy $10$.'
  - label: 'Krok 4 – Długość wektora AB'
    eq: '\lvert \overrightarrow{AB} \rvert = 10'
    op: 'Oznaczamy szukany punkt jako $D(x_D, y_D)$ i zapisujemy równość wektorów $\overrightarrow{CD} = \overrightarrow{AB}$'
    why: 'Dwa wektory są równe wtedy i tylko wtedy, gdy mają identyczne pierwsze współrzędne oraz identyczne drugie współrzędne.'
  - label: 'Krok 5 – Zrównanie współrzędnych wektorów CD i AB'
    eq: '[x_D - 1,\; y_D - 7] = [8, -6]'
    op: 'Rozpisujemy równość wektorów na dwa niezależne równania liniowe dla $x_D$ oraz $y_D$'
    why: 'Każda współrzędna wektora odpowiada ruchowi wzdłuż osobnej osi układu współrzędnych, więc wyznaczamy $x_D$ i $y_D$ osobno.'
  - label: 'Krok 6 – Układ równań na współrzędne punktu D'
    eq: '\begin{aligned} x_D - 1 &= 8 \\ y_D - 7 &= -6 \end{aligned}'
    op: 'Dodajemy $1$ do obu stron pierwszego równania oraz $7$ do obu stron drugiego równania'
    why: 'Izolujemy obie nieznane współrzędne końca $D$.'
  - label: 'Krok 7 – Współrzędne punktu końcowego D'
    eq: '\begin{aligned} x_D &= 9 \\ y_D &= 1 \end{aligned}'
result: 'Wektor $\overrightarrow{AB}$ ma współrzędne $[8, -6]$ i długość $10$, a szukany punkt końcowy to $D(9, 1)$. (Szybka kontrola: $\overrightarrow{CD} = [9 - 1,\; 1 - 7] = [8, -6]$, czyli dokładnie tyle samo co $\overrightarrow{AB}$.)'
```

## Dodawanie i odejmowanie wektorów: geometrycznie i analitycznie

```scene
model: matematyka/wektory-dodawanie
title: 'Dodawanie i odejmowanie wektorów'
caption: 'Niebieski wektor u, fioletowy v, wynik w kolorze akcentu. Końce u i v przeciągasz po kratkach (albo ustawiasz suwakami); przyciski zmieniają sposób rysowania.'
height: 470
params: { tryb: suma, xmin: -4, xmax: 8, ymin: -4, ymax: 7 }
controls:
  - id: regula
    label: Sposób
    type: choice
    value: trojkat
    options:
      - { value: trojkat, label: 'reguła trójkąta' }
      - { value: rownoleglobok, label: 'reguła równoległoboku' }
  - { id: ux, label: 'u: pierwsza współrzędna', type: slider, min: -4, max: 6, step: 1, value: 3 }
  - { id: uy, label: 'u: druga współrzędna', type: slider, min: -4, max: 6, step: 1, value: 1 }
  - { id: vx, label: 'v: pierwsza współrzędna', type: slider, min: -4, max: 6, step: 1, value: 1 }
  - { id: vy, label: 'v: druga współrzędna', type: slider, min: -4, max: 6, step: 1, value: 4 }
steps:
  - title: Dwa etapy lotu
    text: 'Dron leci o $\vec{u} = [3, 1]$, a potem o $\vec{v} = [1, 4]$. Doczepiamy $\vec{v}$ do końca $\vec{u}$ – strzałka od początku $\vec{u}$ do końca $\vec{v}$ to $\vec{u} + \vec{v} = [4, 5]$.'
    focus: suma
    state: { tryb: suma, regula: trojkat, ux: 3, uy: 1, vx: 1, vy: 4 }
  - title: Wspólny początek
    text: 'Te same wektory zaczepione w $O$ wyznaczają równoległobok. Jego przekątna z $O$ to znów $[4, 5]$ – obie reguły dają ten sam wynik.'
    focus: rownoleglobok
    state: { tryb: suma, regula: rownoleglobok, ux: 3, uy: 1, vx: 1, vy: 4 }
  - title: Długości się nie dodają
    text: 'Dla $[3, 0] + [0, 4] = [3, 4]$ długość sumy to $5$, a suma długości to $3 + 4 = 7$. Droga na skos jest krótsza niż dookoła.'
    state: { tryb: suma, regula: trojkat, ux: 3, uy: 0, vx: 0, vy: 4 }
  - title: Odejmowanie
    text: 'Różnica $\vec{u} - \vec{v}$ to $\vec{u} + (-\vec{v})$: odwracamy $\vec{v}$ i doczepiamy do końca $\vec{u}$. Ta sama strzałka prowadzi od końca $\vec{v}$ do końca $\vec{u}$ (przerywana).'
    focus: roznica
    state: { tryb: roznica, regula: trojkat, ux: 3, uy: 1, vx: 1, vy: 4 }
  - title: Twoja kolej
    text: 'Przeciągaj końce $\vec{u}$ i $\vec{v}$. Kiedy $\lvert \vec{u} + \vec{v} \rvert$ równa się $\lvert \vec{u} \rvert + \lvert \vec{v} \rvert$? Sprawdź też, że kolejność dodawania nie zmienia wyniku.'
    state: { tryb: suma, regula: trojkat, ux: 2, uy: 3, vx: 4, vy: -1 }
parts:
  - id: wektor-u
    name: Wektor u
    text: 'Pierwszy etap przemieszczenia; jego koniec przeciągasz.'
  - id: wektor-v
    name: Wektor v
    text: 'Drugi etap: w regule trójkąta doczepiony do końca $\vec{u}$, w regule równoległoboku – zaczepiony w $O$.'
  - id: suma
    name: Suma u + v
    text: 'Dodajemy osobno pierwsze i osobno drugie współrzędne: $[u_x + v_x,\; u_y + v_y]$.'
  - id: rownoleglobok
    name: Równoległobok
    text: 'Boki to $\vec{u}$ i $\vec{v}$, przerywane boki – ich kopie; suma to przekątna z $O$.'
  - id: przeciwny
    name: Wektor przeciwny −v
    text: 'Ta sama długość i kierunek co $\vec{v}$, przeciwny zwrot.'
  - id: roznica
    name: Różnica u − v
    text: 'Od $O$ do końca $\vec{u} + (-\vec{v})$, a także od końca $\vec{v}$ do końca $\vec{u}$.'
```

Wróćmy do lotu drona. Załóżmy, że dron startuje z punktu $A(0, 0)$, w pierwszym etapie przemieszcza się o wektor $\vec{u} = [3, 1]$ do punktu $B(3, 1)$, a w drugim etapie przemieszcza się z punktu $B(3, 1)$ o wektor $\vec{v} = [1, 4]$ do punktu $C(4, 5)$. Jakie jest łączne przemieszczenie drona z punktu $A$ do punktu $C$?

- Wzdłuż osi $Ox$ dron przesunął się najpierw o $3$, a potem o $1$, czyli łącznie o $3 + 1 = 4$.
- Wzdłuż osi $Oy$ dron przesunął się najpierw o $1$, a potem o $4$, czyli łącznie o $1 + 4 = 5$.

Łączne przemieszczenie wynosi więc $\overrightarrow{AC} = [4, 5]$. Oznacza to, że **dodawanie wektorów** odpowiada składaniu kolejnych przesunięć! W geometrii możesz wykonać tę samą operację bez żadnych współrzędnych, na dwa równoważne sposoby.

```steps
title: 'Jak dodać i odjąć dwa wektory na rysunku (metoda geometryczna)?'
steps:
  - icon: '1'
    title: 'Reguła trójkąta (dodawanie kolejnych przemieszczeń)'
    text: 'Narysuj pierwszy wektor $\vec{u}$. Do **końca** wektora $\vec{u}$ przyłóż **początek** wektora $\vec{v}$ (przesuwając wektor $\vec{v}$ równolegle, bez zmiany jego długości i zwrotu). Suma $\vec{u} + \vec{v}$ to strzałka prowadząca od **początku** wektora $\vec{u}$ do **końca** wektora $\vec{v}$. W języku punktów zawsze zachodzi tożsamość $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$.'
  - icon: '2'
    title: 'Reguła równoległoboku (dodawanie wektorów o wspólnym początku)'
    text: 'Jeśli oba wektory $\vec{u}$ i $\vec{v}$ są zaczepione w tym samym punkcie $O$ (jak dwie siły ciągnące ten sam wózek), dorysuj równoległobok, którego bokami są te dwa wektory. Wektor sumy $\vec{u} + \vec{v}$ to **przekątna równoległoboku wychodząca ze wspólnego początku $O$**.'
  - icon: '3'
    title: 'Odejmowanie wektorów jako dodawanie wektora przeciwnego'
    text: 'Różnicę $\vec{u} - \vec{v}$ rozumiemy jako sumę $\vec{u} + (-\vec{v})$: odwracasz zwrot wektora $\vec{v}$ (tworząc wektor $-\vec{v}$) i dodajesz go do wektora $\vec{u}$ regułą trójkąta. Jeśli wektory $\vec{u}$ i $\vec{v}$ mają wspólny początek $O$, to różnica $\vec{u} - \vec{v}$ jest strzałką prowadzącą **od końca wektora $\vec{v}$ do końca wektora $\vec{u}$** – sprawdź regułą trójkąta, że wtedy $\vec{v} + (\vec{u} - \vec{v}) = \vec{u}$!'
done: 'Obie metody – rysunkowa i rachunkowa na współrzędnych – dają zawsze ten sam wektor wynikowy!'
```

```callout
kind: definicja
title: 'Analityczne wzory na sumę i różnicę wektorów'
text: |
  Dla dowolnych dwóch wektorów $\vec{u} = [u_x, u_y]$ oraz $\vec{v} = [v_x, v_y]$ dodajemy (lub odejmujemy) osobno pierwsze współrzędne i osobno drugie współrzędne:

  $$
  \vec{u} + \vec{v} = [u_x + v_x,\; u_y + v_y]
  $$

  $$
  \vec{u} - \vec{v} = [u_x - v_x,\; u_y - v_y]
  $$

  Dodawanie wektorów jest **przemienne** ($\vec{u} + \vec{v} = \vec{v} + \vec{u}$), **łączne** ($(\vec{u} + \vec{v}) + \vec{w} = \vec{u} + (\vec{v} + \vec{w})$), wektor zerowy jest elementem neutralnym ($\vec{u} + \vec{0} = \vec{u}$), a dodanie wektora przeciwnego daje wektor zerowy ($\vec{u} + (-\vec{u}) = \vec{0}$).
```

```callout
kind: uwaga
title: 'Długość sumy wektorów to na ogół NIE jest suma ich długości!'
text: |
  Rozważ wektor $\vec{u} = [3, 0]$ o długości $3$ oraz wektor $\vec{v} = [0, 4]$ o długości $4$. Ich suma to wektor $\vec{u} + \vec{v} = [3, 4]$, którego długość wynosi $\sqrt{3^2 + 4^2} = 5$, a nie $3 + 4 = 7$!

  Z nierówności trójkąta wynika, że dla każdych dwóch wektorów $\vec{u}$ i $\vec{v}$ zachodzi $\lvert \vec{u} + \vec{v} \rvert \le \lvert \vec{u} \rvert + \lvert \vec{v} \rvert$. Równość zachodzi wyłącznie wtedy, gdy oba wektory mają ten sam kierunek i zgodny zwrot (lub gdy któryś z wektorów jest wektorem zerowym).
```

## Mnożenie wektora przez liczbę i warunek równoległości

```scene
model: matematyka/wektory-dodawanie
title: 'Mnożenie wektora przez liczbę'
caption: 'Niebieski wektor u = [2, −1], gruby wektor w kolorze akcentu to k·u. Przerywana prosta pokazuje wspólny kierunek. Suwak k zmienia mnożnik.'
height: 450
params: { tryb: skalar, ux: 2, uy: -1, xmin: -6, xmax: 8, ymin: -5, ymax: 4 }
controls:
  - { id: k, label: 'Mnożnik k', type: slider, min: -3, max: 3, step: 0.5, value: 3 }
steps:
  - title: Trzy razy ten sam ruch
    text: '$3\vec{u} = \vec{u} + \vec{u} + \vec{u} = [6, -3]$: ten sam kierunek i zwrot, długość trzy razy większa.'
    focus: wektor-ku
    state: { k: 3, ux: 2, uy: -1 }
  - title: Połowa drogi
    text: '$\frac{1}{2}\vec{u} = [1, -0{,}5]$ – strzałka leży na tej samej prostej, ale jest dwa razy krótsza.'
    state: { k: 0.5, ux: 2, uy: -1 }
  - title: Liczba ujemna odwraca zwrot
    text: '$-2\vec{u} = [-4, 2]$: kierunek ten sam, długość dwa razy większa, ale strzałka wskazuje w przeciwną stronę. Długość mnożymy przez $\lvert -2 \rvert = 2$, nie przez $-2$.'
    state: { k: -2, ux: 2, uy: -1 }
  - title: Zero
    text: '$0 \cdot \vec{u} = [0, 0]$ – wektor zerowy, bez kierunku i zwrotu.'
    state: { k: 0, ux: 2, uy: -1 }
  - title: Twoja kolej
    text: 'Przesuwaj suwak $k$. Wszystkie wektory $k\vec{u}$ leżą na jednej prostej – to właśnie znaczy, że są równoległe do $\vec{u}$.'
    state: { k: 1.5, ux: 2, uy: -1 }
parts:
  - id: wektor-u
    name: Wektor u
    text: '$\vec{u} = [2, -1]$, długość $\sqrt{5}$. Jego koniec możesz przeciągnąć.'
  - id: wektor-ku
    name: Wektor k·u
    text: 'Współrzędne mnożymy przez $k$: $[k u_x,\; k u_y]$; długość to $\lvert k \rvert \cdot \lvert \vec{u} \rvert$.'
```

Wyobraź sobie teraz, że dron porusza się wzdłuż wektora bazowego $\vec{u} = [2, -1]$ (o długości $\sqrt{5}$). Co otrzymasz, jeśli wydłużysz lub skrócisz ten ruch określoną liczbę razy?

- Powtórzenie ruchu trzy razy daje wektor $3\vec{u} = \vec{u} + \vec{u} + \vec{u}$, który ma współrzędne $[6, -3]$: kierunek i zwrot pozostają bez zmian, a długość rośnie trzykrotnie.
- Pokonanie połowy tej drogi daje wektor $\frac{1}{2}\vec{u} = [1, -0{,}5]$: kierunek i zwrot pozostają te same, a długość maleje dwukrotnie.
- Przemnożenie przez liczbę ujemną $-2$ daje wektor $-2\vec{u} = [-4, 2]$: kierunek nadal leży na tej samej prostej (lub prostej do niej równoległej), długość rośnie dwukrotnie, ale **zwrot odwraca się na przeciwny**.

Zauważ, jak elegancko ta obserwacja rozwiązuje problem badania równoległości! W geometrii z równaniem kierunkowym prostej trzeba było osobno uważać na proste pionowe (które nie mają współczynnika kierunkowego). W języku wektorów ten problem znika całkowicie: dwa niezerowe wektory są równoległe dokładnie wtedy, gdy jeden powstaje z drugiego przez pomnożenie przez pewną niezerową liczbę rzeczywistą $k$.

```callout
kind: definicja
title: 'Mnożenie wektora przez liczbę rzeczywistą i równoległość wektorów'
text: |
  Iloczynem wektora $\vec{u} = [u_x, u_y]$ przez liczbę rzeczywistą (skalar) $k \in \mathbb{R}$ nazywamy wektor:

  $$
  k \cdot \vec{u} = [k \cdot u_x,\; k \cdot u_y]
  $$

  Geometryczna interpretacja wektora $k \cdot \vec{u}$ dla niezerowego wektora $\vec{u}$:
  - dla $k > 0$ wektor $k \cdot \vec{u}$ ma **ten sam kierunek i zgodny zwrot** co wektor $\vec{u}$;
  - dla $k < 0$ wektor $k \cdot \vec{u}$ ma **ten sam kierunek i przeciwny zwrot** względem wektora $\vec{u}$;
  - dla $k = 0$ otrzymujemy wektor zerowy $0 \cdot \vec{u} = \vec{0}$.

  Długość przeskalowanego wektora spełnia wzór (z wartością bezwzględną przy liczbie $k$, ponieważ długość nie może być ujemna!):

  $$
  \lvert k \cdot \vec{u} \rvert = \lvert k \rvert \cdot \lvert \vec{u} \rvert
  $$

  **Warunek równoległości:** dwa niezerowe wektory $\vec{u}$ i $\vec{v}$ są równoległe ($\vec{u} \parallel \vec{v}$) wtedy i tylko wtedy, gdy istnieje taka liczba rzeczywista $k \neq 0$, że $\vec{v} = k \cdot \vec{u}$.
```

Sprawdźmy te wzory w pełnym przykładzie rachunkowym z kombinacją liniową wektorów i badaniem równoległości.

```derivation
title: 'Kombinacja liniowa wektorów, długość i sprawdzanie równoległości'
intro: 'Dane są wektory $\vec{u} = [4, -2]$, $\vec{v} = [3, 1]$ oraz $\vec{p} = [-9, 12]$. Wyznacz współrzędne i długość wektora $\vec{w} = 3\vec{u} - 2\vec{v}$, a następnie rozstrzygnij, czy wektor $\vec{p}$ jest równoległy do wektora $\vec{w}$.'
steps:
  - label: 'Krok 1 – Przemnożenie wektorów u oraz v przez odpowiednie liczby'
    text: 'Najpierw obliczamy oddzielnie iloczyny $3\vec{u}$ oraz $2\vec{v}$, mnożąc obie współrzędne każdego wektora przez właściwą liczbę.'
    eq: '\begin{aligned} 3\vec{u} &= [3 \cdot 4,\; 3 \cdot (-2)] = [12, -6] \\ 2\vec{v} &= [2 \cdot 3,\; 2 \cdot 1] = [6, 2] \end{aligned}'
    op: 'Odejmujemy współrzędne wektora $2\vec{v}$ od odpowiednich współrzędnych wektora $3\vec{u}$'
    why: 'Różnicę wektorów obliczamy po współrzędnych, pamiętając o poprawnym znaku w drugiej współrzędnej: $-6 - 2$.'
  - label: 'Krok 2 – Wyznaczenie współrzędnych wektora w'
    eq: '\vec{w} = [12 - 6,\; -6 - 2]'
    op: 'Wykonujemy odejmowanie w obu współrzędnych'
    why: 'Otrzymujemy uproszczone współrzędne wektora $\vec{w}$, gotowe do obliczenia jego długości.'
  - label: 'Krok 3 – Uproszczona postać wektora w'
    eq: '\vec{w} = [6, -8]'
    op: 'Obliczamy długość wektora $\vec{w}$ ze wzoru $\lvert \vec{w} \rvert = \sqrt{w_x^2 + w_y^2}$'
    why: 'Kwadraty współrzędnych $6^2 = 36$ i $(-8)^2 = 64$ sumują się do $100$.'
  - label: 'Krok 4 – Obliczenie długości wektora w'
    eq: '\lvert \vec{w} \rvert = \sqrt{36 + 64}'
    op: 'Dodajemy $36 + 64 = 100$ pod pierwiastkiem i wyciągamy pierwiastek arytmetyczny'
    why: 'Ponieważ $10^2 = 100$, długość wektora $\vec{w}$ wynosi dokładnie $10$.'
  - label: 'Krok 5 – Długość wektora w'
    eq: '\lvert \vec{w} \rvert = 10'
    op: 'Sprawdzamy warunek równoległości $\vec{p} = k \cdot \vec{w}$ dla pewnej liczby $k \neq 0$'
    why: 'Wektor $\vec{p} = [-9, 12]$ jest równoległy do wektora $\vec{w} = [6, -8]$ wtedy i tylko wtedy, gdy ta sama liczba $k \neq 0$ przekształca jednocześnie pierwszą i drugą współrzędną wektora $\vec{w}$ na współrzędne wektora $\vec{p}$.'
  - label: 'Krok 6 – Układ równań z warunku równoległości'
    eq: '\begin{aligned} 6k &= -9 \\ -8k &= 12 \end{aligned}'
    op: 'Wyznaczamy liczbę $k$ z obu równań i sprawdzamy, czy otrzymujemy tę samą wartość'
    why: 'Z pierwszego równania dostajemy $k = -\frac{9}{6}$ (czyli po skróceniu $k = -\frac{3}{2}$), a z drugiego równania dostajemy $k = \frac{12}{-8}$ (czyli również $k = -\frac{3}{2}$). Obie wartości są identyczne!'
  - label: 'Krok 7 – Związek między wektorami p oraz w'
    eq: '\vec{p} = -\frac{3}{2}\vec{w}'
result: 'Wektor wynikowy to $\vec{w} = [6, -8]$ o długości $10$. Ponieważ zachodzi równość $\vec{p} = -\frac{3}{2}\vec{w}$, wektory $\vec{p}$ i $\vec{w}$ są **równoległe** i mają **przeciwne zwroty** (bo skalar $k = -\frac{3}{2}$ jest ujemny), a długość wektora $\vec{p}$ wynosi $\left\lvert -\frac{3}{2} \right\rvert \cdot 10 = 15$.'
```

## Siła wektorów w geometrii – równoległobok bez równań prostych

Zobacz teraz, jak rachunek wektorowy upraszcza klasyczne zadanie z geometrii analitycznej. Gdyby w zadaniu trzeba było wyznaczyć czwarty wierzchołek równoległoboku $ABCD$ bez wektorów, należałoby wyznaczyć równanie prostej $AB$, napisać prostą równoległą przez $C$, wyznaczyć prostą $BC$, napisać prostą równoległą przez $A$ i rozwiązać układ dwóch równań. Z wektorami rozwiązanie zajmuje dosłownie kilka linijek, ponieważ w równoległoboku $ABCD$ przeciwległe boki $AD$ oraz $BC$ są równoległe, równej długości i zgodnie skierowane: oznacza to jedną równość wektorów $\overrightarrow{AD} = \overrightarrow{BC}$!

```derivation
title: 'Wyznaczanie czwartego wierzchołka równoległoboku za pomocą wektorów'
intro: 'Punkty $A(-2, 1)$, $B(4, 3)$ oraz $C(6, 7)$ są kolejnymi wierzchołkami równoległoboku $ABCD$. Wyznacz współrzędne czwartego wierzchołka $D$.'
steps:
  - label: 'Krok 1 – Dobór pary równych wektorów w równoległoboku ABCD'
    text: 'Zapisujemy kolejność wierzchołków wzdłuż obwodu równoległoboku: $A \to B \to C \to D$. Wektor prowadzący z $A$ do $D$ ma ten sam kierunek, ten sam zwrot i tę samą długość co wektor prowadzący z $B$ do $C$.'
    eq: '\overrightarrow{AD} = \overrightarrow{BC}'
    op: 'Obliczamy współrzędne znanego wektora $\overrightarrow{BC}$'
    why: 'Znamy współrzędne obu punktów $B(4, 3)$ oraz $C(6, 7)$, więc możemy wyznaczyć dokładne przesunięcie reprezentujące prawą stronę równości.'
  - label: 'Krok 2 – Podstawienie współrzędnych do wzoru na wektor BC'
    eq: '\overrightarrow{BC} = [6 - 4,\; 7 - 3]'
    op: 'Wykonujemy odejmowanie w obu współrzędnych wektora $\overrightarrow{BC}$'
    why: 'Obie różnice ($6 - 4$ oraz $7 - 3$) dają dokładne współrzędne przesunięcia z $B$ do $C$.'
  - label: 'Krok 3 – Współrzędne wektora BC'
    eq: '\overrightarrow{BC} = [2, 4]'
    op: 'Oznaczamy szukany wierzchołek jako $D(x_D, y_D)$ i zapisujemy współrzędne wektora $\overrightarrow{AD}$'
    why: 'Współrzędne wektora $\overrightarrow{AD}$ wyrażają się przez niewiadome $x_D$ oraz $y_D$, pamiętając o podwójnym minusie przy $x_A = -2$.'
  - label: 'Krok 4 – Przyrównanie wektora AD do wektora BC'
    eq: '[x_D - (-2),\; y_D - 1] = [2, 4]'
    op: 'Upraszczamy $x_D - (-2)$ do $x_D + 2$ i przyrównujemy odpowiednie współrzędne'
    why: 'Równość dwóch wektorów na płaszczyźnie jest równoważna równości ich pierwszych współrzędnych oraz równości ich drugich współrzędnych.'
  - label: 'Krok 5 – Układ równań na współrzędne wierzchołka D'
    eq: '\begin{aligned} x_D + 2 &= 2 \\ y_D - 1 &= 4 \end{aligned}'
    op: 'Odejmujemy $2$ w pierwszym równaniu i dodajemy $1$ w drugim równaniu'
    why: 'Wyznaczamy bezpośrednio obie współrzędne czwartego wierzchołka $D$.'
  - label: 'Krok 6 – Współrzędne wierzchołka D'
    eq: '\begin{aligned} x_D &= 0 \\ y_D &= 5 \end{aligned}'
result: 'Czwartym wierzchołkiem równoległoboku $ABCD$ jest punkt $D(0, 5)$. (Sprawdzenie drugą parą boków: $\overrightarrow{AB} = [6, 2]$ oraz $\overrightarrow{DC} = [6 - 0,\; 7 - 5]$, czyli $\overrightarrow{DC} = [6, 2]$ – wektory są idealnie równe!)'
```

```match
title: 'Połącz warunek wektorowy z jego znaczeniem geometrycznym'
task: 'Dopasuj każdy zapis analityczny dla niezerowych wektorów $\vec{u}$ i $\vec{v}$ do właściwego opisu geometrycznego.'
pairs:
  - left: '$\vec{v} = -\vec{u}$'
    right: 'Wektory mają ten sam kierunek i równą długość, ale przeciwne zwroty.'
  - left: '$\vec{v} = 3\vec{u}$'
    right: 'Wektor $\vec{v}$ jest równoległy do wektora $\vec{u}$, ma zgodny zwrot i jest od niego trzy razy dłuższy.'
  - left: '$\vec{v} = -0{,}5\vec{u}$'
    right: 'Wektor $\vec{v}$ jest równoległy do wektora $\vec{u}$, ma przeciwny zwrot i połowę jego długości.'
  - left: '$\overrightarrow{AB} = \overrightarrow{DC}$'
    right: 'Punkty $A, B, C, D$ (nieleżące na jednej prostej) są kolejnymi wierzchołkami równoległoboku $ABCD$.'
```

## Zadania do samodzielnego rozwiązania

```reveal
title: 'Zadanie 1 – Współrzędne, kombinacja liniowa i długość wektora'
prompt: 'Dane są punkty $A(3, -1)$, $B(1, 2)$ oraz wektor $\vec{v} = [3, 2]$. Oznacz $\vec{u} = \overrightarrow{AB}$, a następnie oblicz współrzędne wektora $\vec{w} = 2\vec{u} + 3\vec{v}$ oraz jego długość $\lvert \vec{w} \rvert$.'
hint: 'Wyznacz najpierw $\vec{u} = [x_B - x_A,\; y_B - y_A]$, potem pomnóż wektory $\vec{u}$ i $\vec{v}$ przez odpowiednie liczby, dodaj wyniki po współrzędnych i na końcu zastosuj wzór na długość wektora.'
steps:
  - label: 'Krok 1 – Wyznaczenie współrzędnych wektora u = AB'
    text: 'Odejmujemy współrzędne początku $A(3, -1)$ od współrzędnych końca $B(1, 2)$.'
    eq: '\vec{u} = [1 - 3,\; 2 - (-1)]'
    op: 'Obliczamy obie różnice'
    why: 'Zapis $2 - (-1)$ daje $2 + 1 = 3$, dzięki czemu unikamy błędu znakowego.'
  - label: 'Krok 2 – Współrzędne wektora u'
    eq: '\vec{u} = [-2, 3]'
    op: 'Obliczamy wektory $2\vec{u}$ oraz $3\vec{v}$'
    why: 'Każdą współrzędną wektora $\vec{u}$ mnożymy przez $2$, a każdą współrzędną wektora $\vec{v} = [3, 2]$ mnożymy przez $3$.'
  - label: 'Krok 3 – Przeskalowane wektory składowe'
    eq: '\begin{aligned} 2\vec{u} &= [-4, 6] \\ 3\vec{v} &= [9, 6] \end{aligned}'
    op: 'Dodajemy wektory $2\vec{u}$ oraz $3\vec{v}$ po odpowiednich współrzędnych'
    why: 'Suma wektorów powstaje przez dodanie pierwszych współrzędnych oraz dodanie drugich współrzędnych.'
  - label: 'Krok 4 – Zapisanie sumy wektorów po współrzędnych'
    eq: '\vec{w} = [-4 + 9,\; 6 + 6]'
    op: 'Wykonujemy dodawanie obu współrzędnych wektora $\vec{w}$'
    why: 'Otrzymujemy uproszczone współrzędne wektora $\vec{w}$, z których od razu obliczymy jego długość.'
  - label: 'Krok 5 – Współrzędne wektora w'
    eq: '\vec{w} = [5, 12]'
    op: 'Podstawiamy współrzędne wektora $\vec{w}$ do wzoru na długość wektora'
    why: 'Długość wektora $[5, 12]$ to przeciwprostokątna trójkąta pitagorejskiego o przyprostokątnych $5$ i $12$.'
  - label: 'Krok 6 – Obliczenie długości wektora w'
    eq: '\lvert \vec{w} \rvert = \sqrt{5^2 + 12^2}'
    op: 'Obliczamy $25 + 144 = 169$ i wyciągamy pierwiastek'
    why: 'Ponieważ $13^2 = 169$, otrzymujemy dokładną długość całkowitą.'
  - label: 'Krok 7 – Długość wektora w'
    eq: '\lvert \vec{w} \rvert = 13'
result: 'Szukany wektor ma współrzędne $\vec{w} = [5, 12]$, a jego długość wynosi $\lvert \vec{w} \rvert = 13$.'
```

```reveal
title: 'Zadanie 2 – Wyznaczanie parametru z warunku równoległości wektorów'
prompt: 'Wyznacz liczbę rzeczywistą $m$, dla której wektory $\vec{a} = [m - 1,\; 6]$ oraz $\vec{b} = [4, -8]$ są równoległe. Określ także, czy te wektory mają zgodny, czy przeciwny zwrot, oraz podaj stosunek ich długości $\frac{\lvert \vec{a} \rvert}{\lvert \vec{b} \rvert}$.'
hint: 'Zapisz warunek równoległości $\vec{a} = k \cdot \vec{b}$, wyznacz najpierw współczynnik proporcjonalności $k$ z drugich współrzędnych obu wektorów, a dopiero potem oblicz parametr $m$.'
steps:
  - label: 'Krok 1 – Zapisanie warunku równoległości wektorów'
    text: 'Oba wektory są niezerowe, więc wektor $\vec{a}$ jest równoległy do wektora $\vec{b}$ dokładnie wtedy, gdy istnieje liczba $k \neq 0$ spełniająca równość $\vec{a} = k \cdot \vec{b}$.'
    eq: '[m - 1,\; 6] = [4k,\; -8k]'
    op: 'Przyrównujemy drugie współrzędne obu wektorów, aby wyznaczyć skalar $k$'
    why: 'W drugich współrzędnych ($6$ oraz $-8k$) nie występuje parametr $m$, więc od razu znajdziemy dokładną wartość liczby $k$.'
  - label: 'Krok 2 – Wyznaczenie skalara k'
    eq: '-8k = 6'
    op: 'Dzielimy obie strony równania przez $-8$ i skracamy ułamek przez $2$'
    why: 'Wartość liczby $k$ pozwoli nam jednocześnie obliczyć $m$, rozstrzygnąć zwrot wektorów i wyznaczyć stosunek ich długości.'
  - label: 'Krok 3 – Wartość współczynnika proporcjonalności k'
    eq: 'k = -\frac{3}{4}'
    op: 'Podstawiamy $k = -\frac{3}{4}$ do równości pierwszych współrzędnych $m - 1 = 4k$'
    why: 'Ta sama liczba $k$ musi wiązać obie pary współrzędnych wektorów równoległych.'
  - label: 'Krok 4 – Równanie na parametr m'
    eq: 'm - 1 = 4 \cdot \left(-\frac{3}{4}\right)'
    op: 'Skracamy czwórki po prawej stronie i dodajemy $1$ do obu stron równania'
    why: 'Otrzymujemy $m - 1 = -3$, skąd natychmiast wyznaczamy parametr $m$.'
  - label: 'Krok 5 – Wartość parametru m oraz interpretacja znaku liczby k'
    eq: 'm = -2'
    note: 'Dla $m = -2$ otrzymujemy wektor $\vec{a} = [-3, 6]$, który spełnia równość $\vec{a} = -\frac{3}{4}[4, -8]$. Ponieważ $k = -\frac{3}{4} < 0$, wektory mają przeciwny zwrot, a ze wzoru $\lvert k\vec{b} \rvert = \lvert k \rvert \cdot \lvert \vec{b} \rvert$ wynika stosunek długości $\frac{\lvert \vec{a} \rvert}{\lvert \vec{b} \rvert} = \left\lvert -\frac{3}{4} \right\rvert$, czyli $\frac{3}{4}$.'
result: 'Wektory $\vec{a}$ i $\vec{b}$ są równoległe dla $m = -2$. Mają one **przeciwne zwroty**, a stosunek długości $\frac{\lvert \vec{a} \rvert}{\lvert \vec{b} \rvert}$ wynosi $\frac{3}{4}$.'
```

```reveal
title: 'Zadanie 3 – Podział odcinka w zadanym stosunku metodą wektorową'
prompt: 'Dane są punkty $A(-4, 2)$ oraz $B(5, -7)$. Wyznacz współrzędne punktu $P$ leżącego na odcinku $AB$ w taki sposób, aby stosunek długości odcinków wynosił $\lvert AP \rvert : \lvert PB \rvert = 1 : 2$.'
hint: 'Skoro punkt $P$ dzieli odcinek $AB$ w stosunku $1 : 2$ (czyli na $1 + 2 = 3$ równe części), to wektor $\overrightarrow{AP}$ ma ten sam kierunek i zwrot co wektor $\overrightarrow{AB}$ oraz stanowi dokładnie $\frac{1}{3}$ jego długości: $\overrightarrow{AP} = \frac{1}{3}\overrightarrow{AB}$.'
steps:
  - label: 'Krok 1 – Przełożenie podziału odcinka na równość wektorów'
    text: 'Punkt $P$ leży między punktami $A$ i $B$ w odległości jednej trzeciej całej długości odcinka $AB$ od punktu $A$. Zatem wektory $\overrightarrow{AP}$ i $\overrightarrow{AB}$ mają ten sam kierunek, zgodny zwrot i spełniają równość skalowania.'
    eq: '\overrightarrow{AP} = \frac{1}{3}\overrightarrow{AB}'
    op: 'Obliczamy współrzędne wektora $\overrightarrow{AB}$'
    why: 'Znamy oba końce odcinka $A(-4, 2)$ i $B(5, -7)$, więc najpierw znajdujemy pełny wektor przemieszczenia od $A$ do $B$.'
  - label: 'Krok 2 – Podstawienie współrzędnych do wzoru na wektor AB'
    eq: '\overrightarrow{AB} = [5 - (-4),\; -7 - 2]'
    op: 'Wykonujemy odejmowanie w obu współrzędnych wektora $\overrightarrow{AB}$'
    why: 'Zapis $5 - (-4)$ daje $5 + 4 = 9$, a różnica $-7 - 2$ wynosi $-9$.'
  - label: 'Krok 3 – Współrzędne wektora AB'
    eq: '\overrightarrow{AB} = [9, -9]'
    op: 'Mnożymy obie współrzędne wektora $\overrightarrow{AB}$ przez $\frac{1}{3}$'
    why: 'Skalowanie przez $\frac{1}{3}$ (czyli podzielenie każdej współrzędnej przez $3$: $\frac{9}{3} = 3$ oraz $\frac{-9}{3} = -3$) daje dokładne współrzędne krótszego wektora $\overrightarrow{AP}$.'
  - label: 'Krok 4 – Współrzędne wektora AP'
    eq: '\overrightarrow{AP} = [3, -3]'
    op: 'Oznaczamy szukany punkt jako $P(x_P, y_P)$ i przyrównujemy współrzędne wektora $\overrightarrow{AP}$'
    why: 'Z definicji współrzędnych wektora mamy $\overrightarrow{AP} = [x_P - (-4),\; y_P - 2]$.'
  - label: 'Krok 5 – Zrównanie współrzędnych dla punktu P'
    eq: '[x_P + 4,\; y_P - 2] = [3, -3]'
    op: 'Rozwiązujemy dwa proste równania liniowe dla $x_P$ oraz $y_P$'
    why: 'Odejmujemy $4$ w pierwszym równaniu i dodajemy $2$ w drugim równaniu.'
  - label: 'Krok 6 – Współrzędne punktu P'
    eq: '\begin{aligned} x_P &= 3 - 4 = -1 \\ y_P &= -3 + 2 = -1 \end{aligned}'
result: 'Szukany punkt podziału ma współrzędne $P(-1, -1)$. (Kontrola: $\overrightarrow{AP} = [3, -3]$ oraz $\overrightarrow{PB} = [6, -6]$, co jest dokładnie równe $2\overrightarrow{AP}$, więc istotnie $\lvert AP \rvert : \lvert PB \rvert = 1 : 2$.)'
```

## Sprawdź się

```quiz
title: 'Wektory na płaszczyźnie – sprawdzian zrozumienia'
questions:
  - question: 'Dane są punkty $P(4, -3)$ oraz $Q(-2, 5)$. Jakie współrzędne ma wektor $\overrightarrow{PQ}$?'
    options:
      - text: '$[6, -8]$'
        feedback: 'Odjęto współrzędne punktu $Q$ od współrzędnych punktu $P$, otrzymując wektor przeciwny $\overrightarrow{QP}$. Pamiętaj o regule: koniec minus początek!'
      - text: '$[-6, 8]$'
        correct: true
      - text: '$[2, 2]$'
        feedback: 'Dodano współrzędne obu punktów zamiast je odjąć.'
      - text: '$[-6, 2]$'
        feedback: 'Sprawdź drugą współrzędną: odejmowanie liczby ujemnej $-3$ oznacza dodanie $3$, czyli $5 - (-3) = 8$.'
    explanation: |
      Stosujemy regułę „koniec minus początek” dla początku $P(4, -3)$ i końca $Q(-2, 5)$:

      $$
      \overrightarrow{PQ} = [-2 - 4,\; 5 - (-3)]
      $$

      $$
      \overrightarrow{PQ} = [-6, 8]
      $$
  - question: 'Dany jest wektor $\vec{u} = [-3, 4]$. Ile wynosi długość wektora $-2\vec{u}$?'
    options:
      - text: '$-10$'
        feedback: 'Długość wektora jest zawsze liczbą nieujemną! Znak minus w zapisie $-2\vec{u}$ odwraca zwrot wektora, ale jego długość mnoży się przez wartość bezwzględną $\lvert -2 \rvert = 2$.'
      - text: '$5$'
        feedback: 'Liczba $5$ to długość wyjściowego wektora $\vec{u}$, bez uwzględnienia dwukrotnego wydłużenia.'
      - text: '$20$'
        feedback: 'Przy mnożeniu wektora przez liczbę $-2$ jego długość rośnie dwukrotnie ($\lvert -2 \rvert = 2$), a nie czterokrotnie.'
      - text: '$10$'
        correct: true
    explanation: |
      Najpierw obliczamy długość wektora $\vec{u} = [-3, 4]$:

      $$
      \lvert \vec{u} \rvert = \sqrt{(-3)^2 + 4^2}
      $$

      $$
      \lvert \vec{u} \rvert = \sqrt{9 + 16}
      $$

      $$
      \lvert \vec{u} \rvert = 5
      $$

      Następnie korzystamy ze wzoru $\lvert k \cdot \vec{u} \rvert = \lvert k \rvert \cdot \lvert \vec{u} \rvert$ dla $k = -2$:

      $$
      \lvert -2\vec{u} \rvert = \lvert -2 \rvert \cdot 5
      $$

      $$
      \lvert -2\vec{u} \rvert = 10
      $$
  - question: 'W równoległoboku $ABCD$ przyjęto oznaczenia $\overrightarrow{AB} = \vec{u}$ oraz $\overrightarrow{AD} = \vec{v}$. Które wyrażenie przedstawia wektor przekątnej $\overrightarrow{DB}$?'
    options:
      - text: '$\vec{u} - \vec{v}$'
        correct: true
      - text: '$\vec{u} + \vec{v}$'
        feedback: 'Z reguły równoległoboku suma $\vec{u} + \vec{v}$ wyznacza drugą przekątną $\overrightarrow{AC}$ (wychodzącą ze wspólnego początku $A$).'
      - text: '$\vec{v} - \vec{u}$'
        feedback: 'Różnica $\vec{v} - \vec{u}$ prowadzi od końca wektora $\vec{u}$ do końca wektora $\vec{v}$, czyli opisuje wektor przeciwny $\overrightarrow{BD}$.'
      - text: '$-\vec{u} - \vec{v}$'
        feedback: 'Wektor $-\vec{u} - \vec{v} = -(\vec{u} + \vec{v})$ to przekątna $\overrightarrow{CA}$, a nie $\overrightarrow{DB}$.'
    explanation: |
      Z reguły trójkąta droga z wierzchołka $A$ przez $D$ do $B$ daje wektor $\overrightarrow{AB}$:

      $$
      \overrightarrow{AD} + \overrightarrow{DB} = \overrightarrow{AB}
      $$

      Podstawiamy $\overrightarrow{AD} = \vec{v}$ oraz $\overrightarrow{AB} = \vec{u}$:

      $$
      \vec{v} + \overrightarrow{DB} = \vec{u}
      $$

      Odejmujemy wektor $\vec{v}$ od obu stron równości:

      $$
      \overrightarrow{DB} = \vec{u} - \vec{v}
      $$
  - question: 'Który z poniższych wektorów jest równoległy do wektora $\vec{u} = [6, -9]$ i ma jednocześnie ten sam zwrot co wektor $\vec{u}$?'
    options:
      - text: '$[-2, 3]$'
        feedback: 'Ten wektor jest równoległy do wektora $\vec{u}$ (bo $[-2, 3] = -\frac{1}{3}[6, -9]$), ale ujemny mnożnik oznacza przeciwny zwrot!'
      - text: '$[9, -6]$'
        feedback: 'Zamieniono miejscami wartości bezwzględne współrzędnych: $\frac{9}{6} = \frac{3}{2}$, ale $\frac{-6}{-9} = \frac{2}{3} \neq \frac{3}{2}$, więc ten wektor nie jest równoległy do wektora $\vec{u}$.'
      - text: '$[2, -3]$'
        correct: true
      - text: '$[4, 6]$'
        feedback: 'Pierwsze współrzędne dają stosunek $\frac{4}{6} = \frac{2}{3}$, natomiast drugie współrzędne dają $\frac{6}{-9} = -\frac{2}{3}$ – przeciwne znaki wykluczają równoległość.'
    explanation: |
      Wektor równoległy do wektora $\vec{u} = [6, -9]$ o zgodnym zwrocie musi mieć postać $k \cdot \vec{u}$ dla pewnej liczby **dodatniej** $k > 0$. Sprawdzamy wektor $[2, -3]$ dla $k = \frac{1}{3} > 0$:

      $$
      \frac{1}{3} \cdot [6, -9] = \left[\frac{1}{3} \cdot 6,\; \frac{1}{3} \cdot (-9)\right]
      $$

      $$
      \frac{1}{3} \cdot [6, -9] = [2, -3]
      $$

      Dodatni współczynnik $k = \frac{1}{3}$ gwarantuje jednocześnie równoległość i zgodny zwrot obu wektorów.
```

## Podsumowanie

- **Wektor jako obiekt geometryczny i liczbowy:** wektor na płaszczyźnie określa kierunek, zwrot i długość; dwa wektory są równe wtedy i tylko wtedy, gdy mają identyczne współrzędne (niezależnie od punktu zaczepienia).
- **Współrzędne i długość:** dla punktów $A(x_A, y_A)$ i $B(x_B, y_B)$ zachodzi $\overrightarrow{AB} = [x_B - x_A,\; y_B - y_A]$ (zawsze koniec minus początek!), a długość wektora $\vec{u} = [u_x, u_y]$ wynosi $\lvert \vec{u} \rvert = \sqrt{u_x^2 + u_y^2}$.
- **Dodawanie i odejmowanie wektorów:** analitycznie dodajemy lub odejmujemy odpowiednie współrzędne, a geometrycznie stosujemy regułę trójkąta (składanie przemieszczeń) lub regułę równoległoboku (wspólny początek); różnica $\vec{u} - \vec{v}$ jest sumą wektora $\vec{u}$ i wektora przeciwnego $-\vec{v}$.
- **Mnożenie przez liczbę i równoległość:** iloczyn $k \cdot \vec{u} = [k u_x, k u_y]$ zachowuje kierunek, zmienia długość do wartości $\lvert k \rvert \cdot \lvert \vec{u} \rvert$ oraz zachowuje zwrot dla $k > 0$, a odwraca zwrot dla $k < 0$; dwa niezerowe wektory są równoległe dokładnie wtedy, gdy $\vec{v} = k \cdot \vec{u}$ dla pewnego $k \neq 0$.
- **Zastosowania w geometrii:** równości wektorowe (takie jak $\overrightarrow{AD} = \overrightarrow{BC}$ w równoległoboku albo $\overrightarrow{AP} = \frac{1}{3}\overrightarrow{AB}$ przy podziale odcinka) pozwalają wyznaczać nieznane punkty szybko i bez pisania równań prostych.
