---
title: "Powtórka przed egzaminem: geometria płaska, koło i bryły"
requirements: ["kl7-8.3.4", "kl7-8.3.5", "kl7-8.3.7", "kl7-8.3.11", "kl7-8.3.14"]
minutes: 45
status: szkic
goals:
  - 'zastosujesz własności kątów, symetrii i cech przystawania trójkątów w zadaniach egzaminacyjnych,'
  - 'sprawnie połączysz twierdzenie Pitagorasa z własnościami trójkątów 30°–60°–90° i 45°–45°–90°,'
  - 'obliczysz długość okręgu, pole koła oraz pola i długości odcinków w układzie współrzędnych,'
  - 'wyznaczysz pole powierzchni całkowitej i objętość graniastosłupów oraz ostrosłupów prawidłowych.'
keywords: [twierdzenie Pitagorasa, trójkąty szczególne, przystawanie trójkątów, symetria, koło i okrąg, układ współrzędnych, graniastosłup, ostrosłup]
---

## Jedna dorysowana kreska potrafi rozwiązać całe zadanie

W zadaniach z geometrii na egzaminie ósmoklasisty trudność rzadko leży w skomplikowanych rachunkach. Cała sztuka polega na tym, aby na rysunku trapezu, rombu, sześciokąta albo ostrosłupa **dostrzec ukryty trójkąt prostokątny**.

Gdy dorysujesz wysokość trapezu, połówki przekątnych rombu albo przekrój ostrosłupa przez środek podstawy – nagle uruchamiają się dobrze znane narzędzia: twierdzenie Pitagorasa i trójkąty szczególne 30°–60°–90° oraz 45°–45°–90°. Zbierzmy w jednym miejscu cały arsenał geometryczny klas VII–VIII!

## Pigułka 1: Geometria płaska, koło i układ współrzędnych

| Zagadnienie | Najważniejsze fakty i wzory | Na co uważać na E8? |
| :--- | :--- | :--- |
| **Kąty i wielokąty foremne** | Przyległe: suma $180^\circ$; wierzchołkowe: równe; kąt wewnętrzny $n$-kąta foremnego: $\frac{(n-2)\cdot 180^\circ}{n}$ (pięciokąt $108^\circ$, sześciokąt $120^\circ$). | Sześciokąt foremny dzieli się na $6$ przystających trójkątów równobocznych! |
| **Symetria osiowa i środkowa** | Oś symetrii = odbicie lustrzane; środek symetrii = obrót o $180^\circ$. | Równoległobok ma środek symetrii, ale nie ma osi symetrii! Trójkąt równoboczny ma $3$ osie, ale nie ma środka symetrii! |
| **Przystawanie trójkątów** | Trzy cechy: **BBB**, **BKB** (kąt *między* bokami), **KBK**. | Sama równość trzech kątów (KKK) NIE gwarantuje przystawania – tylko podobieństwo! |
| **Twierdzenie Pitagorasa** | $a^2 + b^2 = c^2$ ($c$ – przeciwprostokątna). Szybkie trójki: 3–4–5, 5–12–13, 6–8–10, 8–15–17. | Zawsze sprawdź, który bok leży naprzeciw kąta prostego – to on stoi sam po prawej stronie! |
| **Trójkąt 45°–45°–90°** | Boki: $a,\ a,\ a\sqrt{2}$. Przekątna kwadratu: $d = a\sqrt{2}$. | Gdy znasz przekątną $d$, bok kwadratu to $a = \frac{d}{\sqrt{2}} = \frac{d\sqrt{2}}{2}$. |
| **Trójkąt 30°–60°–90°** | Boki: $a$ (naprzeciw $30^\circ$), $a\sqrt{3}$ (naprzeciw $60^\circ$), $2a$ (naprzeciw $90^\circ$). | Wysokość trójkąta równobocznego: $h = \frac{a\sqrt{3}}{2}$, pole: $P = \frac{a^2\sqrt{3}}{4}$. |
| **Koło i okrąg** | Długość okręgu: $L = 2\pi r = \pi d$; pole koła: $P = \pi r^2$. Wycinek o kącie $\alpha$: ułamek $\frac{\alpha}{360^\circ}$ całości. | Sprawdzaj, czy w treści podano promień $r$, czy średnicę $d = 2r$! |
| **Układ współrzędnych** | Odległość punktów: $\lvert AB \rvert = \sqrt{(\Delta x)^2 + (\Delta y)^2}$. Pole skośnego wielokąta: metoda ramki prostokątnej. | Rysuj pomocniczy trójkąt prostokątny po liniach kratki i licz z Pitagorasa! |

## Pigułka 2: Graniastosłupy i ostrosłupy prawidłowe

Kliknij kolejne fiszki i sprawdź, czy bezbłędnie odróżniasz wszystkie odcinki i wzory w graniastosłupach oraz ostrosłupach.

```flashcards
title: Bryły przed egzaminem – porównanie graniastosłupa i ostrosłupa
cards:
  - { front: 'Czym różni się graniastosłup prawidłowy od prostego?', back: 'Każdy graniastosłup prosty ma ściany boczne będące prostokątami (krawędzie boczne są prostopadłe do podstaw). Graniastosłup **prawidłowy** jest prosty i dodatkowo ma w podstawie **wielokąt foremny** (trójkąt równoboczny, kwadrat, sześciokąt foremny).' }
  - { front: 'Wzory na objętość i pole całkowite graniastosłupa prostego', back: 'Objętość: $V = P_p \cdot H$. Pole powierzchni całkowitej: $P_c = 2P_p + P_b$, gdzie $P_p$ to pole jednej podstawy, a $P_b$ to suma pól wszystkich ścian bocznych.' }
  - { front: 'Wzory na objętość i pole całkowite ostrosłupa prawidłowego', back: 'Objętość: $V = \frac{1}{3} P_p \cdot H$ (trzy razy mniej niż graniastosłup o tej samej podstawie i wysokości!). Pole całkowite: $P_c = P_p + P_b$ (uwaga: jest tylko JEDNA podstawa!).' }
  - { front: 'Wysokość bryły $H$ a wysokość ściany bocznej $h_b$ w ostrosłupie', back: '$H$ biegnie pionowo z wierzchołka do środka podstawy – służy do liczenia **objętości**. $h_b$ leży na pochyłej trójkątnej ścianie bocznej – służy do liczenia **pola bocznego**!' }
  - { front: 'Kluczowy trójkąt prostokątny w ostrosłupie prawidłowym czworokątnym', back: 'Przyprostokątne to połowa krawędzi podstawy $\frac{a}{2}$ oraz wysokość bryły $H$, a przeciwprostokątną jest wysokość ściany bocznej $h_b$: $\left(\frac{a}{2}\right)^2 + H^2 = h_b^2$.' }
  - { front: 'Przekątna ściany i przekątna sześcianu o krawędzi $a$', back: 'Przekątna ściany (kwadratu): $d = a\sqrt{2}$. Przekątna całego sześcianu: $D = a\sqrt{3}$. Liczba wszystkich krawędzi sześcianu: $12$.' }
```

```callout
kind: uwaga
title: Najczęstszy błąd w zadaniach o ostrosłupach!
text: |-
  W ostrosłupie prawidłowym wysokość ściany bocznej $h_b$ jest zawsze **dłuższa** od wysokości bryły $H$ (ponieważ $h_b$ jest przeciwprostokątną w trójkącie prostokątnym!). Nigdy nie wstawiaj $h_b$ do wzoru na objętość ani $H$ do wzoru na pole trójkątnej ściany bocznej.
```

## Trening w stylu egzaminu ósmoklasisty

```match
title: Połącz opis geometryczny z właściwym wynikiem
pairs:
  - { left: 'Przekątna kwadratu o boku $6\text{ cm}$', right: '$6\sqrt{2}\text{ cm}$' }
  - { left: 'Wysokość trójkąta równobocznego o boku $8\text{ cm}$', right: '$4\sqrt{3}\text{ cm}$' }
  - { left: 'Promień koła o polu $25\pi\text{ cm}^2$', right: '$5\text{ cm}$' }
  - { left: 'Objętość sześcianu o krawędzi $4\text{ cm}$', right: '$64\text{ cm}^3$' }
  - { left: 'Kąt wewnętrzny sześciokąta foremnego', right: '$120^\circ$' }
  - { left: 'Długość odcinka o końcach $A(-1, 2)$ i $B(3, 5)$', right: '$5$' }
```

```reveal
title: Zadanie 1 (E8) – Trapez prostokątny i trójkąt 30°–60°–90°
prompt: 'W trapezie prostokątnym krótsza podstawa ma długość $6\text{ cm}$, ramię prostopadłe do podstaw ma długość $4\sqrt{3}\text{ cm}$, a kąt ostry trapezu ma miarę $60^\circ$. Oblicz pole i obwód tego trapezu.'
hint: 'Opuszczając wysokość z wierzchołka kąta rozwartego na dłuższą podstawę, odcinasz trójkąt 30°–60°–90°. Który bok leży naprzeciw kąta $60^\circ$?'
answer: |-
  Opuszczamy wysokość $h = 4\sqrt{3}\text{ cm}$ z wierzchołka kąta rozwartego. Odcina ona z trapezu trójkąt prostokątny o kątach ostrych $60^\circ$ i $30^\circ$.

  Naprzeciw kąta $60^\circ$ leży bok $a\sqrt{3} = 4\sqrt{3}\text{ cm}$, więc najkrótsza przyprostokątna (fragment dłuższej podstawy) ma długość:
  $$a = 4\text{ cm}$$

  Ramię skośne (przeciwprostokątna) ma długość:
  $$2a = 8\text{ cm}$$

  Dłuższa podstawa ma długość $6 + 4 = 10\text{ cm}$.

  Obliczamy pole i obwód trapezu:
  $$P = \frac{(6 + 10) \cdot 4\sqrt{3}}{2} = 8 \cdot 4\sqrt{3} = 32\sqrt{3}\text{ cm}^2$$
  $$Obw = 6 + 10 + 8 + 4\sqrt{3} = (24 + 4\sqrt{3})\text{ cm}$$
```

```reveal
title: Zadanie 2 (E8) – Koło w kwadracie oraz trójkąt w układzie współrzędnych
prompt: 'a) Z kwadratowego arkusza blachy o boku $10\text{ cm}$ wycięto największe możliwe koło. Jakie pole ma pozostała część blachy (wynik zapisz z użyciem liczby $\pi$)? b) W układzie współrzędnych zaznaczono punkty $A(-2, 1)$, $B(4, 1)$ i $C(2, 5)$. Oblicz pole trójkąta $ABC$ oraz długość boku $AC$.'
hint: 'W podpunkcie a) średnica koła jest równa bokowi kwadratu. W b) zauważ, że punkty $A$ i $B$ mają tę samą drugą współrzędną!'
answer: |-
  **a)** Największe koło wpisane w kwadrat o boku $10\text{ cm}$ ma średnicę $d = 10\text{ cm}$, czyli promień $r = 5\text{ cm}$.
  - Pole kwadratu: $P_{\text{kw}} = 10^2 = 100\text{ cm}^2$.
  - Pole koła: $P_{\text{koła}} = \pi \cdot 5^2 = 25\pi\text{ cm}^2$.
  - Pole pozostałej części: $(100 - 25\pi)\text{ cm}^2$.

  **b)** Odcinek $AB$ leży poziomo na prostej $y = 1$, więc jego długość wynosi:
  $$\lvert AB \rvert = 4 - (-2) = 6$$
  Wysokość opuszczona z wierzchołka $C(2, 5)$ na prostą $y = 1$ wynosi $h = 5 - 1 = 4$.
  Pole trójkąta $ABC$:
  $$P = \frac{6 \cdot 4}{2} = 12$$
  Długość boku $AC$ obliczamy z twierdzenia Pitagorasa ($\Delta x = 2 - (-2) = 4$, $\Delta y = 5 - 1 = 4$):
  $$\lvert AC \rvert = \sqrt{4^2 + 4^2} = \sqrt{32} = 4\sqrt{2}$$
```

```reveal
title: Zadanie 3 (E8) – Graniastosłup prawidłowy trójkątny
prompt: 'Graniastosłup prawidłowy trójkątny ma krawędź podstawy długości $a = 6\text{ cm}$ i wysokość $H = 10\text{ cm}$. Oblicz pole powierzchni całkowitej i objętość tej bryły.'
hint: 'Podstawą jest trójkąt równoboczny – skorzystaj ze wzoru $P_p = \frac{a^2\sqrt{3}}{4}$. Pamiętaj o dwóch podstawach!'
answer: |-
  Pole jednej podstawy (trójkąta równobocznego o boku $6\text{ cm}$):
  $$P_p = \frac{6^2\sqrt{3}}{4} = \frac{36\sqrt{3}}{4} = 9\sqrt{3}\text{ cm}^2$$

  Pole powierzchni bocznej (trzy prostokąty o wymiarach $6\text{ cm} \times 10\text{ cm}$):
  $$P_b = 3 \cdot 6 \cdot 10 = 180\text{ cm}^2$$

  Pole powierzchni całkowitej i objętość:
  $$P_c = 2P_p + P_b = (18\sqrt{3} + 180)\text{ cm}^2$$
  $$V = P_p \cdot H = 9\sqrt{3} \cdot 10 = 90\sqrt{3}\text{ cm}^3$$
```

```reveal
title: Zadanie 4 (E8) – Ostrosłup prawidłowy czworokątny z Pitagorasem
prompt: 'W ostrosłupie prawidłowym czworokątnym krawędź podstawy ma długość $a = 12\text{ cm}$, a wysokość bryły wynosi $H = 8\text{ cm}$. Oblicz objętość oraz pole powierzchni całkowitej tego ostrosłupa.'
hint: 'Aby obliczyć pole ściany bocznej, najpierw znajdź jej wysokość $h_b$ z trójkąta prostokątnego o przyprostokątnych $\frac{a}{2} = 6\text{ cm}$ oraz $H = 8\text{ cm}$.'
answer: |-
  Podstawą jest kwadrat o boku $12\text{ cm}$, więc:
  $$P_p = 12^2 = 144\text{ cm}^2$$

  Objętość ostrosłupa:
  $$V = \frac{1}{3} P_p \cdot H = \frac{1}{3} \cdot 144 \cdot 8 = 48 \cdot 8 = 384\text{ cm}^3$$

  Wyznaczamy wysokość ściany bocznej $h_b$ z twierdzenia Pitagorasa ($\frac{a}{2} = 6\text{ cm}$, $H = 8\text{ cm}$):
  $$h_b^2 = 6^2 + 8^2 = 36 + 64 = 100 \implies h_b = 10\text{ cm}$$

  Pole powierzchni bocznej (cztery przystające trójkąty równoramienne):
  $$P_b = 4 \cdot \frac{12 \cdot 10}{2} = 4 \cdot 60 = 240\text{ cm}^2$$

  Pole powierzchni całkowitej:
  $$P_c = P_p + P_b = 144 + 240 = 384\text{ cm}^2$$
```

## Sprawdź się

```quiz
title: Powtórka E8 – geometria płaska, koło i bryły
questions:
  - question: 'Która z poniższych figur płaskich ma środek symetrii, ale NIE ma ani jednej osi symetrii?'
    options:
      - text: 'Równoległobok, który nie jest prostokątem ani rombem'
        correct: true
      - text: 'Trójkąt równoboczny'
        feedback: 'Trójkąt równoboczny ma dokładnie $3$ osie symetrii, a nie ma środka symetrii!'
      - text: 'Trapez równoramienny'
        feedback: 'Trapez równoramienny ma jedną oś symetrii, ale nie ma środka symetrii.'
      - text: 'Romb'
        feedback: 'Romb ma zarówno środek symetrii, jak i dwie osie symetrii (proste zawierające jego przekątne).'
    explanation: 'Zwykły równoległobok przechodzi na siebie przy obrocie o $180^\circ$ wokół punktu przecięcia przekątnych, ale nie da się go złożyć na pół wzdłuż żadnej prostej.'
  - question: 'Przekątne rombu mają długości $10\text{ cm}$ i $24\text{ cm}$. Obwód tego rombu jest równy:'
    options:
      - text: '$52\text{ cm}$'
        correct: true
      - text: '$68\text{ cm}$'
        feedback: 'Przekątne rombu dzielą się na połowy! Przyprostokątnymi są ich POŁOWY ($5$ i $12$), a nie całe przekątne.'
      - text: '$26\text{ cm}$'
        feedback: 'Bok rombu wynosi $13\text{ cm}$, a obwód to cztery takie boki: $4 \cdot 13 = 52\text{ cm}$.'
      - text: '$120\text{ cm}$'
        feedback: 'Liczba $120\text{ cm}^2$ to pole rombu ($\frac{10 \cdot 24}{2}$), a pytanie dotyczy obwodu!'
    explanation: 'Przekątne rombu są prostopadłe i dzielą się na połowy ($5\text{ cm}$ i $12\text{ cm}$). Z Pitagorasa bok wynosi $\sqrt{5^2 + 12^2} = 13\text{ cm}$, więc obwód to $4 \cdot 13 = 52\text{ cm}$.'
  - question: 'Długość pewnego okręgu jest równa $18\pi\text{ cm}$. Jakie jest pole koła ograniczonego tym okręgiem?'
    options:
      - text: '$81\pi\text{ cm}^2$'
        correct: true
      - text: '$324\pi\text{ cm}^2$'
        feedback: 'Uwaga: ze wzoru $2\pi r = 18\pi$ wynika, że $r = 9\text{ cm}$, a nie $18\text{ cm}$ ($18$ to średnica)!'
      - text: '$36\pi\text{ cm}^2$'
        feedback: 'Wyznacz promień z $2\pi r = 18\pi \implies r = 9\text{ cm}$, a następnie wstaw do $P = \pi r^2$.'
      - text: '$18\pi\text{ cm}^2$'
        feedback: 'Pole koła zależy od kwadratu promienia: $\pi \cdot 9^2 = 81\pi\text{ cm}^2$.'
    explanation: 'Ze wzoru $L = 2\pi r = 18\pi$ wyznaczamy $r = 9\text{ cm}$. Wtedy $P = \pi r^2 = 81\pi\text{ cm}^2$.'
  - question: 'W trójkątach $ABC$ i $DEF$ zachodzi $\lvert AB \rvert = \lvert DE \rvert = 7\text{ cm}$, $\lvert BC \rvert = \lvert EF \rvert = 9\text{ cm}$ oraz $\angle ABC = \angle DEF = 50^\circ$. Na podstawie której cechy trójkąty te są przystające?'
    options:
      - text: 'BKB (bok – kąt – bok)'
        correct: true
      - text: 'KBK (kąt – bok – kąt)'
        feedback: 'Mamy dane dwa boki i tylko jeden kąt, a nie dwa kąty i bok!'
      - text: 'BBB (bok – bok – bok)'
        feedback: 'Nie znamy długości trzecich boków ($AC$ i $DF$).'
      - text: 'Nie można stwierdzić, czy są przystające'
        feedback: 'Zwróć uwagę na literę w środku nazwy kąta: wierzchołkiem kąta $\angle ABC$ jest $B$, więc kąt leży dokładnie MIĘDZY bokami $AB$ i $BC$!'
    explanation: 'Dwa boki oraz kąt zawarty między nimi są odpowiednio równe w obu trójkątach, więc są one przystające na mocy cechy BKB.'
  - question: 'Graniastosłup prawidłowy czworokątny i ostrosłup prawidłowy czworokątny mają przystające podstawy i jednakowe objętości. Wysokość graniastosłupa wynosi $5\text{ cm}$. Ile wynosi wysokość ostrosłupa?'
    options:
      - text: '$15\text{ cm}$'
        correct: true
      - text: '$5\text{ cm}$'
        feedback: 'Gdyby wysokości były równe, ostrosłup miałby $3$ razy mniejszą objętość!'
      - text: '$10\text{ cm}$'
        feedback: 'We wzorze na objętość ostrosłupa stoi czynnik $\frac{1}{3}$, a nie $\frac{1}{2}$!'
      - text: '$\frac{5}{3}\text{ cm}$'
        feedback: 'Ostrosłup ma mniejszą objętość przy tej samej wysokości, więc aby dorównać graniastosłupowi, musi być wyższy, a nie niższy!'
    explanation: 'Porównujemy objętości: $P_p \cdot 5 = \frac{1}{3} P_p \cdot H_{\text{ost}}$. Po skróceniu przez $P_p$ dostajemy $H_{\text{ost}} = 3 \cdot 5 = 15\text{ cm}$.'
```

## Podsumowanie

- **Szukaj ukrytych trójkątów prostokątnych** w każdym wielokącie, w układzie współrzędnych oraz wewnątrz graniastosłupów i ostrosłupów.
- **Trójkąty 45°–45°–90°** ($a, a, a\sqrt{2}$) i **30°–60°–90°** ($a, a\sqrt{3}, 2a$) pozwalają oszczędzić mnóstwo czasu przy kwadratach, trójkątach równobocznych i sześciokątach foremnych.
- W zadaniach z **kołem i okręgiem** najpierw upewnij się, czy masz promień $r$, czy średnicę $d = 2r$.
- W **graniastosłupach** $V = P_p \cdot H$ i $P_c = 2P_p + P_b$, a w **ostrosłupach** $V = \frac{1}{3} P_p \cdot H$ i $P_c = P_p + P_b$.
- Zawsze pilnuj rozróżnienia między **wysokością bryły $H$** (do objętości) a **wysokością ściany bocznej $h_b$** (do pola bocznego ostrosłupa).
