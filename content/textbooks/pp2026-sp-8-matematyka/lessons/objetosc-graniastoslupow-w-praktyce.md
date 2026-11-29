---
title: "Objętość graniastosłupów: baseny, opakowania i jednostki pojemności"
requirements: ["kl7-8.3.14", "kl7-8.3.9"]
minutes: 45
status: szkic
goals:
  - 'zrozumiesz sens wzoru V = P_p · H i zastosujesz go do różnych graniastosłupów prostych,'
  - 'zamodelujesz realne obiekty (basen z pochyłym dnem, akwarium, pudełko) jako graniastosłupy proste,'
  - 'błyskawicznie przeliczysz jednostki objętości i pojemności (cm³, dm³, m³, ml, l) oraz rozwiążesz zadania odwrotne.'
keywords: [objętość graniastosłupa, pojemność, litr, decymetr sześcienny, metr sześcienny, basen z pochyłym dnem, zadanie odwrotne]
---

## Stos kartek papieru i tajemnica jednego wzoru

Wyobraź sobie ryzę papieru leżącą na biurku. Jedna kartka ma pole powierzchni $P_p$. Gdy kładziesz drugą kartkę idealnie na pierwszej, potem trzecią, czwartą i całą paczkę aż do wysokości $H$, przestrzeń zajęta przez stos rośnie proporcjonalnie do tej wysokości.

Najpiękniejsze jest to, że kształt pojedynczej kartki w ogóle nie zmienia tej zasady! Kartka może być prostokątem, trójkątem równobocznym, sześciokątem foremnym, a nawet trapezem. Jeśli wszystkie „plastry” bryły są identyczne i ułożone prostopadle do wysokości $H$, to objętość zawsze wyraża się jednym wzorem:

```callout
kind: definicja
title: Objętość graniastosłupa prostego
text: 'Objętość każdego graniastosłupa prostego obliczamy jako iloczyn pola jego jednej podstawy $P_p$ oraz wysokości bryły $H$: **$V = P_p \cdot H$**. Wysokość $H$ to odległość między dwiema równoległymi podstawami.'
```

## Pułapka leżącego graniastosłupa – basen z pochyłym dnem!

Na pływalni dno basenu prawie nigdy nie jest całkiem płaskie: na jednym końcu woda sięga do pasa, a na drugim jest głęboka na ponad dwa metry. Jak obliczyć, ile litrów wody mieści taki basen?

Wielu uczniów próbuje dzielić basen na kawałki, tymczasem wystarczy **przechylić głowę**! Spójrz na boczne ściany basenu (te, które biegną wzdłuż torów pływackich). Każda z nich ma kształt **trapezu prostokątnego** – i te dwa równoległe trapezy są dokładnie **podstawami leżącego graniastosłupa prostego**! A szerokość basenu to jego wysokość $H$.

```text
   <------- dlugosc basenu: 25 m ------->
   +------------------------------------+  <- tafla wody
   |                                    | 1,2 m (plytko)
   |  sciana boczna = TRAPEZ (Pp)       +
   |                                  / |
   | 2,4 m (gleboko)                /   |  <- dno pochyle
   +------------------------------/     |
    \                                    \
     \  szerokosc basenu = H = 10 m       \
```

### Przykład 1 – ile wody mieści pływalnia?

Basen ma długość $25\ \text{m}$ i szerokość $10\ \text{m}$. Na płytkim końcu jego głębokość wynosi $1{,}2\ \text{m}$, a na głębokim $2{,}4\ \text{m}$. Ile metrów sześciennych i ile litrów wody zmieści się w tym basenie (zakładając napełnienie po sam brzeg)?

1. **Podstawa graniastosłupa (trapez prostokątny):** jego równoległe podstawy to głębokości $1{,}2\ \text{m}$ i $2{,}4\ \text{m}$, a wysokość trapezu to długość basenu $25\ \text{m}$:
   $$P_p = \frac{(1{,}2 + 2{,}4) \cdot 25}{2} = \frac{3{,}6 \cdot 25}{2} = 1{,}8 \cdot 25 = 45\ \text{m}^2.$$
2. **Wysokość graniastosłupa:** odległość między dwiema ścianami trapezowymi to szerokość basenu $H = 10\ \text{m}$.
3. **Objętość basenu:**
   $$V = P_p \cdot H = 45 \cdot 10 = 450\ \text{m}^3.$$
4. **Zamiana na litry:** ponieważ $1\ \text{m}^3 = 1000\ \text{l}$, basen mieści aż **$450\,000\ \text{litrów}$** wody!

## Jednostki objętości i pojemności bez zgadywania zer

Dlaczego w długości $1\ \text{dm} = 10\ \text{cm}$, w polu $1\ \text{dm}^2 = 100\ \text{cm}^2$, a w objętości aż $1\ \text{dm}^3 = 1000\ \text{cm}^3$? Wyobraź sobie sześcian o krawędzi $1\ \text{dm} = 10\ \text{cm}$. Wzdłuż szerokości mieści się $10$ kostek centymetrowych, wzdłuż głębokości $10$ rzędów (czyli $100$ kostek na dnie), a w górę układamy $10$ takich warstw: $10 \cdot 10 \cdot 10 = 1000$ kostek!

A co to właściwie jest **1 litr**? To dokładnie pojemność takiego sześcianu o krawędzi $1\ \text{dm}$ ($10\ \text{cm}$), czyli $1\ \text{dm}^3$!

| jednostka objętości | jednostka pojemności | przelicznik w praktyce |
|---|---|---|
| $1\ \text{cm}^3$ | $1\ \text{ml}$ (mililitr) | kosteczka cukru o krawędzi $1\ \text{cm}$ |
| $1\ \text{dm}^3$ | $1\ \text{l}$ (litr) | $1\ \text{dm}^3 = 1000\ \text{cm}^3 = 1000\ \text{ml}$ |
| $1\ \text{m}^3$ | $1000\ \text{l}$ | $1\ \text{m}^3 = 1000\ \text{dm}^3 = 1\,000\,000\ \text{cm}^3$ |

```callout
kind: wskazowka
title: Złoty trik na litry!
text: 'Jeśli w zadaniu trzeba policzyć pojemność w **litrach**, zamień wszystkie wymiary na **decymetry ($\text{dm}$)** jeszcze **zanim** cokolwiek pomnożysz! Pamiętaj: $10\ \text{cm} = 1\ \text{dm}$, a $1\ \text{m} = 10\ \text{dm}$. Wynik w $\text{dm}^3$ to automatycznie liczba litrów – bez żadnego przesuwania przecinka o sześć miejsc!'
```

## Akwaria, pudełka na czekoladki i zadania odwrotne

W zadaniach odwrotnych znasz już objętość $V$ oraz podstawę (więc łatwo wyznaczysz $P_p$), a szukasz nieznanej **wysokości $H$** – na przykład poziomu wody w akwarium albo długości opakowania. Ze wzoru $V = P_p \cdot H$ dostajemy natychmiast:
$$H = \frac{V}{P_p}.$$

### Przykład 2 – ile centymetrów brakuje do rantu akwarium?

Prostopadłościenne akwarium ma dno o wymiarach $80\ \text{cm} \times 40\ \text{cm}$ i wysokość $50\ \text{cm}$. Wlano do niego $96\ \text{litrów}$ wody. Na jaką wysokość sięga woda i ile centymetrów zostaje wolnych u góry?

1. **Stosujemy trik z decymetrami:** dno ma wymiary $8\ \text{dm} \times 4\ \text{dm}$, więc $P_p = 8 \cdot 4 = 32\ \text{dm}^2$.
2. **Objętość wody:** $V = 96\ \text{l} = 96\ \text{dm}^3$.
3. **Poziom wody:**
   $$H_{\text{wody}} = \frac{96}{32} = 3\ \text{dm} = 30\ \text{cm}.$$
4. **Wolna przestrzeń u góry:** $50\ \text{cm} - 30\ \text{cm} = 20\ \text{cm}$.

### Przykład 3 – projekt pudełka na czekoladki

Producent chce zaprojektować pudełko w kształcie graniastosłupa prawidłowego trójkątnego o krawędzi podstawy $a = 6\ \text{cm}$ i objętości $V = 180\sqrt{3}\ \text{cm}^3$. Jaką długość (wysokość bryły $H$) powinno mieć pudełko?

1. **Pole trójkątnej podstawy:**
   $$P_p = \frac{6^2\sqrt{3}}{4} = \frac{36\sqrt{3}}{4} = 9\sqrt{3}\ \text{cm}^2.$$
2. **Wyznaczamy wysokość $H$:**
   $$H = \frac{V}{P_p} = \frac{180\sqrt{3}}{9\sqrt{3}} = 20\ \text{cm}.$$

Pierwiastki z trzech w liczniku i mianowniku pięknie się skróciły!

```callout
kind: ciekawostka
title: Dlaczego pszczoły budują graniastosłupy sześciokątne?
text: 'Komórki plastra miodu to bardzo ciasno ułożone graniastosłupy prawidłowe sześciokątne. Spośród wszystkich wielokątów foremnych, którymi można wyłożyć płaszczyznę bez szczelin (trójkąt, kwadrat, sześciokąt), **sześciokąt foremny ma najmniejszy obwód przy tym samym polu**! Oznacza to, że pszczoły zużywają najmniej cennego wosku na ścianki boczne, aby uzyskać największą możliwą objętość na miód.'
```

## Poćwicz obliczenia w praktyce

```match
title: Połącz równe sobie objętości i pojemności
pairs:
  - { left: '$2{,}5\ \text{dm}^3$', right: '$2500\ \text{cm}^3$' }
  - { left: '$0{,}4\ \text{m}^3$', right: '$400\ \text{litrów}$' }
  - { left: '$350\ \text{ml}$', right: '$350\ \text{cm}^3$' }
  - { left: '$1{,}2\ \text{l}$', right: '$1200\ \text{cm}^3$' }
  - { left: '$0{,}05\ \text{m}^3$', right: '$50\ \text{dm}^3$' }
```

```reveal
title: Zadanie 1 – karton soku (zadanie odwrotne)
prompt: 'Karton soku ma kształt graniastosłupa prawidłowego czworokątnego o krawędzi podstawy $7\ \text{cm}$. Wewnątrz znajduje się dokładnie $980\ \text{ml}$ soku. Na jaką wysokość sięga sok w kartonie?'
hint: 'Pamiętaj, że $1\ \text{ml} = 1\ \text{cm}^3$, więc $980\ \text{ml} = 980\ \text{cm}^3$. Podziel objętość przez pole kwadratowego dna.'
answer: |
  1. Pole podstawy (kwadratu o boku $7\ \text{cm}$): $P_p = 7^2 = 49\ \text{cm}^2$.
  2. Objętość soku: $V = 980\ \text{ml} = 980\ \text{cm}^3$.
  3. Wysokość słupa soku: $H = \frac{980}{49} = 20\ \text{cm}$.

  **Odpowiedź:** Sok sięga na wysokość **$20\ \text{cm}$**.
```

```reveal
title: Zadanie 2 – akwarium sześciokątne
prompt: 'Ozdobne akwarium ma kształt graniastosłupa prawidłowego sześciokątnego o krawędzi podstawy $a = 2\ \text{dm}$ i wysokości $H = 5\ \text{dm}$. Ile litrów wody zmieści to akwarium po sam brzeg? Podaj wynik dokładny i przybliżony (przyjmij $\sqrt{3} \approx 1{,}73$).'
hint: 'Wszystkie wymiary są już podane w decymetrach, więc wynik w $\text{dm}^3$ od razu da liczbę litrów!'
answer: |
  1. Pole sześciokątnego dna ($6$ trójkątów równobocznych o boku $2\ \text{dm}$): $P_p = 6 \cdot \frac{2^2\sqrt{3}}{4} = 6\sqrt{3}\ \text{dm}^2$.
  2. Objętość akwarium: $V = P_p \cdot H = 6\sqrt{3} \cdot 5 = 30\sqrt{3}\ \text{dm}^3 = 30\sqrt{3}\ \text{l}$.
  3. Przybliżenie: $30 \cdot 1{,}73 = \mathbf{51{,}9\ \text{l}}$.

  **Odpowiedź:** Akwarium mieści dokładnie **$30\sqrt{3}\ \text{l}$**, czyli około **$51{,}9\ \text{litra}$** wody.
```

```reveal
title: Zadanie 3 – rynna ogrodowa o przekroju trapezu
prompt: 'Ogrodowe koryto do zbierania deszczówki ma długość $2\ \text{m}$, a jego poprzeczny przekrój jest trapezem równoramiennym o podstawach $4\ \text{dm}$ i $8\ \text{dm}$ oraz głębokości (wysokości trapezu) $3\ \text{dm}$. Ile litrów deszczówki zmieści się w tym korycie?'
hint: 'Uwaga na jednostki! Zamień długość koryta $2\ \text{m}$ na decymetry, aby wszystkie liczby były w $\text{dm}$.'
answer: |
  1. Zamieniamy długość (wysokość leżącego graniastosłupa): $H = 2\ \text{m} = 20\ \text{dm}$.
  2. Pole przekroju (trapezu): $P_p = \frac{(4 + 8) \cdot 3}{2} = \frac{12 \cdot 3}{2} = 18\ \text{dm}^2$.
  3. Objętość: $V = 18 \cdot 20 = 360\ \text{dm}^3 = 360\ \text{l}$.

  **Odpowiedź:** Koryto zmieści **$360\ \text{litrów}$** deszczówki.
```

## Sprawdź się

```quiz
title: 'Quiz: objętość graniastosłupów i jednostki pojemności'
questions:
  - question: 'Objętość graniastosłupa prawidłowego trójkątnego o krawędzi podstawy 4 cm i wysokości 10 cm wynosi:'
    options:
      - text: '$40\sqrt{3}\ \text{cm}^3$'
        correct: true
      - text: '$80\sqrt{3}\ \text{cm}^3$'
        feedback: 'We wzorze na objętość bierzemy pole JEDNEJ podstawy, a nie dwóch.'
      - text: '$160\sqrt{3}\ \text{cm}^3$'
        feedback: 'We wzorze na pole trójkąta równobocznego dzielimy przez 4: $P_p = \frac{4^2\sqrt{3}}{4} = 4\sqrt{3}\ \text{cm}^2$.'
      - text: '$120\ \text{cm}^3$'
        feedback: '$120\ \text{cm}^2$ to pole powierzchni bocznej ($3 \cdot 4 \cdot 10$), a nie objętość!'
    explanation: 'Pole podstawy: $P_p = \frac{16\sqrt{3}}{4} = 4\sqrt{3}\ \text{cm}^2$. Objętość: $V = 4\sqrt{3} \cdot 10 = 40\sqrt{3}\ \text{cm}^3$.'
  - question: 'Ile litrów wody zmieści się w prostopadłościennym zbiorniku o wymiarach 50 cm × 40 cm × 60 cm?'
    options:
      - text: '$120\ \text{l}$'
        correct: true
      - text: '$1200\ \text{l}$'
        feedback: 'Zamień najpierw na decymetry: 5 dm × 4 dm × 6 dm = 120 dm³.'
      - text: '$12\ \text{l}$'
        feedback: 'Zgubiono jedno zero! 5 · 4 · 6 = 120, a nie 12.'
      - text: '$120\,000\ \text{l}$'
        feedback: '$120\,000$ to objętość w centymetrach sześciennych (mililitrach), a nie w litrach.'
    explanation: 'W decymetrach wymiary to $5\ \text{dm} \times 4\ \text{dm} \times 6\ \text{dm}$, więc $V = 5 \cdot 4 \cdot 6 = 120\ \text{dm}^3 = 120\ \text{l}$.'
  - question: 'Do akwarium o dnie 60 cm × 30 cm wlano 54 litry wody. Jak wysoko sięga tafla wody?'
    options:
      - text: '$30\ \text{cm}$'
        correct: true
      - text: '$3\ \text{cm}$'
        feedback: 'Wynik $3$ wyszedł w decymetrach ($54\ \text{dm}^3 : 18\ \text{dm}^2 = 3\ \text{dm}$), a $3\ \text{dm} = 30\ \text{cm}$!'
      - text: '$18\ \text{cm}$'
        feedback: '$18\ \text{dm}^2$ to pole podstawy akwarium, a nie wysokość wody.'
      - text: '$60\ \text{cm}$'
        feedback: 'Gdyby woda miała 60 cm = 6 dm, jej objętość wynosiłaby $18 \cdot 6 = 108\ \text{l}$.'
    explanation: 'Pole dna: $6\ \text{dm} \cdot 3\ \text{dm} = 18\ \text{dm}^2$. Wysokość wody: $H = 54 : 18 = 3\ \text{dm} = 30\ \text{cm}$.'
  - question: 'Basen o szerokości 8 m i długości 20 m ma pochyłe dno: od głębokości 1 m do 2 m. Ile metrów sześciennych wody mieści ten basen?'
    options:
      - text: '$240\ \text{m}^3$'
        correct: true
      - text: '$320\ \text{m}^3$'
        feedback: 'Tyle wody byłoby w basenie o stałej głębokości 2 m na całej długości.'
      - text: '$160\ \text{m}^3$'
        feedback: 'Tyle wody byłoby w basenie o stałej głębokości 1 m.'
      - text: '$480\ \text{m}^3$'
        feedback: 'We wzorze na pole trapezu trzeba podzielić przez 2: $\frac{(1 + 2) \cdot 20}{2} = 30\ \text{m}^2$.'
    explanation: 'Ściana boczna to trapez o polu $P_p = \frac{(1 + 2) \cdot 20}{2} = 30\ \text{m}^2$. Mnożymy przez szerokość basenu: $V = 30 \cdot 8 = 240\ \text{m}^3$.'
  - question: 'Krawędź sześcianu zwiększono 3 razy. Ile razy wzrosła jego objętość?'
    options:
      - text: '27 razy'
        correct: true
      - text: '3 razy'
        feedback: 'Trzykrotnie wzrósł każdy z trzech wymiarów (szerokość, długość i wysokość), więc objętość mnoży się przez 3 · 3 · 3.'
      - text: '9 razy'
        feedback: '9 razy wzrosło pole powierzchni całkowitej ($3^2$), a nie objętość.'
      - text: '6 razy'
        feedback: 'Podstaw nową krawędź $3a$ do wzoru: $(3a)^3 = 27a^3$.'
    explanation: 'Nowa objętość wynosi $(3a)^3 = 27a^3$, czyli wzrosła $27$ razy.'
```

## Podsumowanie

- Objętość każdego graniastosłupa prostego wynosi **$V = P_p \cdot H$**, gdzie $P_p$ to pole jednej podstawy, a $H$ to odległość między równoległymi podstawami.
- Graniastosłup może leżeć na boku – w basenie z pochyłym dnem podstawami są dwa równoległe trapezy (boczne ściany), a wysokością graniastosłupa jest szerokość basenu.
- Zapamiętaj kluczowe przeliczniki pojemności: **$1\ \text{ml} = 1\ \text{cm}^3$**, **$1\ \text{l} = 1\ \text{dm}^3 = 1000\ \text{cm}^3$**, **$1\ \text{m}^3 = 1000\ \text{l}$**.
- Aby szybko otrzymać wynik w litrach, zamień wszystkie wymiary na **decymetry** przed wykonaniem mnożenia.
- W zadaniach odwrotnych brakującą wysokość obliczamy ze wzoru **$H = \frac{V}{P_p}$**.
