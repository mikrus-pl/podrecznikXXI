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

```scene
model: matematyka/przekroje-graniastoslupa-i-ostroslupa
title: Stos jednakowych kartek
caption: 'Krawędź podstawy $a = 6\ \text{cm}$. Suwak $H$ podnosi stos „kartek” – objętość rośnie razem z wysokością, a pole podstawy się nie zmienia.'
height: 460
params: { bryla: graniastoslup, a: 6, jedn: cm, trojkat: 0, licz: objetosc }
controls:
  - id: n
    label: Kształt kartki
    type: choice
    value: '3'
    options:
      - { value: '3', label: trójkąt }
      - { value: '4', label: kwadrat }
      - { value: '6', label: sześciokąt }
  - { id: H, label: Wysokość stosu H, type: slider, min: 1, max: 20, step: 1, value: 5, unit: cm }
  - { id: obrot, label: Obrót bryły, type: slider, min: -180, max: 180, step: 5, value: 30, unit: '°' }
steps:
  - title: Jedna kartka
    text: 'Trójkątna kartka o boku $6\ \text{cm}$ ma pole $P_p = 9\sqrt{3}\ \text{cm}^2$. Stos o wysokości $1\ \text{cm}$ zajmuje $9\sqrt{3}\ \text{cm}^3$.'
    state: { n: '3', H: 1, etap: 3 }
  - title: Stos rośnie
    text: 'Pięć razy wyższy stos – pięć razy większa objętość: $V = 9\sqrt{3} \cdot 5 = 45\sqrt{3}\ \text{cm}^3$.'
    state: { n: '3', H: 5, etap: 3 }
  - title: Wysokość 10 cm
    text: 'Stos dwa razy wyższy niż przed chwilą, więc i objętość dwa razy większa: $V = 9\sqrt{3} \cdot 10 = 90\sqrt{3}\ \text{cm}^3$.'
    state: { n: '3', H: 10, etap: 3 }
  - title: Inny kształt kartki
    text: 'Kwadratowa kartka $6 \times 6$: $P_p = 36\ \text{cm}^2$, więc przy $H = 10\ \text{cm}$ mamy $V = 360\ \text{cm}^3$. Zasada ta sama: pole podstawy razy wysokość.'
    state: { n: '4', H: 10, etap: 3 }
  - title: Sześciokątna kartka
    text: 'Sześciokąt foremny to $6$ trójkątów równobocznych: $P_p = 6 \cdot 9\sqrt{3} = 54\sqrt{3}\ \text{cm}^2$, więc $V = 540\sqrt{3}\ \text{cm}^3$.'
    state: { n: '6', H: 10, etap: 3 }
  - title: Zadanie odwrotne
    text: 'Przykład 3 (niżej): pudełko trójkątne ma mieć $V = 180\sqrt{3}\ \text{cm}^3$. Dzielimy przez pole podstawy: $H = \frac{180\sqrt{3}}{9\sqrt{3}} = 20\ \text{cm}$ – rachunek obok to potwierdza.'
    state: { n: '3', H: 20, etap: 3 }
  - title: Twoja kolej
    text: 'Zmieniaj kształt kartki i wysokość stosu. Ile razy rośnie $V$, gdy $H$ rośnie $3$ razy?'
    state: { n: '4', H: 2, etap: 3 }
parts:
  - id: podstawa
    name: Kartka – podstawa
    text: 'Jedna „kartka” stosu. Jej pole $P_p$ jest takie samo na każdej wysokości.'
  - id: krawedz-podstawy
    name: Krawędź podstawy a
    text: 'Bok kartki – z niego liczysz pole podstawy $P_p$.'
  - id: wysokosc
    name: Wysokość stosu H
    text: 'Odległość między dolną a górną kartką – wysokość graniastosłupa.'
  - id: obliczenia
    name: Rachunek
    text: '$V = P_p \cdot H$ – pole jednej podstawy razy wysokość.'
```

```callout
kind: definicja
title: Objętość graniastosłupa prostego
text: 'Objętość każdego graniastosłupa prostego obliczamy jako iloczyn pola jego jednej podstawy $P_p$ oraz wysokości bryły $H$: **$V = P_p \cdot H$**. Wysokość $H$ to odległość między dwiema równoległymi podstawami.'
```

## Pułapka leżącego graniastosłupa – basen z pochyłym dnem!

Na pływalni dno basenu prawie nigdy nie jest całkiem płaskie: na jednym końcu woda sięga do pasa, a na drugim jest głęboka na ponad dwa metry. Jak obliczyć, ile litrów wody mieści taki basen?

```scene
model: matematyka/pojemnosc-i-litry
title: Basen to leżący graniastosłup
caption: 'Wymiary z Przykładu 1. Głębokość jest narysowana 4 razy większa niż w skali, żeby trapez był dobrze widoczny. Suwak przesuwa trapezową ścianę w poprzek basenu – za nią zostaje woda.'
height: 440
params: { widok: basen, dl: 25, szer: 10, h1: 1.2, h2: 2.4, pion: 4 }
controls:
  - { id: wysun, label: Przesunięcie trapezu, type: slider, min: 0, max: 10, step: 1, value: 0, unit: m }
steps:
  - title: Ściana boczna to trapez
    text: 'Spójrz na basen z boku. Ściana wzdłuż toru ma kształt **trapezu prostokątnego**: równoległe boki to głębokości $2{,}4\ \text{m}$ i $1{,}2\ \text{m}$, a wysokość trapezu to długość basenu $25\ \text{m}$.'
    state: { wysun: 0, etap: 0 }
  - title: Pole podstawy
    text: 'Ten trapez jest podstawą graniastosłupa: $P_p = \frac{(1{,}2 + 2{,}4) \cdot 25}{2} = 45\ \text{m}^2$.'
    state: { wysun: 0, etap: 1 }
  - title: Trapez rusza w poprzek basenu
    text: 'Przesuwamy trapez o $4\ \text{m}$ w stronę drugiej ściany. Za nim zostaje woda: $45 \cdot 4 = 180\ \text{m}^3$. Każdy metr przesunięcia to kolejne $45\ \text{m}^3$.'
    state: { wysun: 4, etap: 3 }
  - title: Wysokość to szerokość basenu
    text: 'Trapez dotarł do drugiej ściany po $10\ \text{m}$. To jest wysokość $H$ leżącego graniastosłupa: $V = 45 \cdot 10 = 450\ \text{m}^3$.'
    state: { wysun: 10, etap: 3 }
  - title: Ile to litrów?
    text: '$1\ \text{m}^3 = 1000\ \text{l}$, więc basen mieści $450 \cdot 1000 = 450\,000$ litrów wody.'
    state: { wysun: 10, etap: 4 }
  - title: Twoja kolej
    text: 'Przesuwaj trapez suwakiem i przewiduj objętość wody, zanim spojrzysz na rachunek.'
    state: { wysun: 6, etap: 4 }
parts:
  - id: podstawa
    name: Podstawa – trapez prostokątny
    text: 'Ściana boczna basenu. Jej pole $P_p$ to pole podstawy leżącego graniastosłupa.'
  - id: szerokosc
    name: Szerokość basenu
    text: 'Odległość między dwiema trapezowymi ścianami – czyli wysokość $H$ graniastosłupa, choć leży poziomo.'
  - id: woda
    name: Woda
    text: 'Bryła wody, którą „zostawia” przesuwany trapez. Jej objętość to $P_p$ razy przesunięcie.'
  - id: obliczenia
    name: Rachunek
    text: 'Liczony z wymiarów basenu. Wynik w $\text{m}^3$ zamieniamy na litry: $1\ \text{m}^3 = 1000\ \text{l}$.'
```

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

```derivation
title: 'Przykład 1 – objętość basenu z pochyłym dnem'
intro: 'Dane: basen o długości $25\ \text{m}$ i szerokości $10\ \text{m}$, głębokość $1{,}2\ \text{m}$ na płytkim końcu i $2{,}4\ \text{m}$ na głębokim. Szukane: objętość w metrach sześciennych i w litrach (przy napełnieniu po sam brzeg).'
task: 'V = P_p \cdot H'
idea: 'Basen to leżący graniastosłup: jego podstawy to dwie boczne ściany w kształcie trapezu prostokątnego, a wysokość $H$ to odległość między nimi – szerokość basenu. Objętość to pole podstawy razy wysokość: trapez przesunięty w poprzek basenu o $10\ \text{m}$ „zostawia” za sobą całą wodę.'
steps:
  - text: 'Pole trapezu to połowa sumy podstaw razy wysokość. Podstawy trapezu to głębokości $1{,}2\ \text{m}$ i $2{,}4\ \text{m}$, a jego wysokość – długość basenu $25\ \text{m}$:'
    eq: 'P_p = \frac{(1{,}2 + 2{,}4) \cdot 25}{2}'
    op: 'Dodajemy w nawiasie: $1{,}2 + 2{,}4 = 3{,}6$'
  - eq: 'P_p = \frac{3{,}6 \cdot 25}{2}'
    op: 'Najpierw dzielimy: $3{,}6 : 2 = 1{,}8$'
    why: 'Mnożenie i dzielenie możemy wykonać w wygodnej kolejności: $\frac{3{,}6 \cdot 25}{2} = \frac{3{,}6}{2} \cdot 25$. Mniejsze liczby to mniej okazji do pomyłki.'
  - eq: 'P_p = 1{,}8 \cdot 25 = 45\ \text{m}^2'
    op: 'Mnożymy przez wysokość leżącego graniastosłupa: $H = 10\ \text{m}$'
    why: 'Wysokość graniastosłupa to odległość między jego podstawami. Tu podstawami są dwie trapezowe ściany, a dzieli je szerokość basenu – choć leży poziomo.'
  - eq: 'V = 45 \cdot 10 = 450\ \text{m}^3'
    op: 'Zamieniamy na litry: mnożymy przez $1000$'
    why: 'Sześcian o krawędzi $1\ \text{m} = 10\ \text{dm}$ mieści $10 \cdot 10 \cdot 10 = 1000$ kostek o krawędzi $1\ \text{dm}$, a każda taka kostka to $1\ \text{l}$.'
  - eq: 'V = 450 \cdot 1000\ \text{l}'
final: 'V = 450\ \text{m}^3 = 450\,000\ \text{l}'
```

## Jednostki objętości i pojemności bez zgadywania zer

```scene
model: matematyka/pojemnosc-i-litry
title: Skąd 1000 w jednym litrze?
caption: 'Sześcian o krawędzi $1\ \text{dm} = 10\ \text{cm}$ układamy z kostek $1\ \text{cm}^3$. Suwak dokłada kolejne warstwy, przełącznik wlewa wodę.'
height: 440
params: { widok: litr }
controls:
  - { id: warstwy, label: Warstwy kostek, type: slider, min: 1, max: 10, step: 1, value: 10 }
  - { id: woda, label: Wlej wodę, type: toggle, value: false }
  - id: skala
    label: Kostka
    type: choice
    value: cm
    options:
      - { value: cm, label: '1 cm³' }
      - { value: dm, label: '1 dm³' }
steps:
  - title: Jedna kostka
    text: 'Kostka o krawędzi $1\ \text{cm}$ ma objętość $1\ \text{cm}^3$ – tyle co kostka cukru. Zmieściłby się w niej $1\ \text{ml}$ wody.'
    state: { etap: 1, woda: false, skala: cm }
  - title: Rząd wzdłuż krawędzi
    text: 'Wzdłuż krawędzi $1\ \text{dm}$ mieści się $10$ kostek.'
    state: { etap: 2, woda: false, skala: cm }
  - title: Warstwa na dnie
    text: '$10$ rzędów po $10$ kostek: na dnie leży $100$ kostek, czyli $100\ \text{cm}^3$.'
    state: { etap: 3, woda: false, skala: cm }
  - title: Dziesięć warstw
    text: 'W górę układamy $10$ takich warstw: $10 \cdot 10 \cdot 10 = 1000$ kostek. Zatem $1\ \text{dm}^3 = 1000\ \text{cm}^3$.'
    state: { etap: 4, warstwy: 10, woda: false, skala: cm }
  - title: Litr to decymetr sześcienny
    text: 'Wlewamy wodę – wypełnia sześcian po brzegi. **1 litr** to dokładnie $1\ \text{dm}^3$, czyli $1000\ \text{cm}^3 = 1000\ \text{ml}$.'
    state: { etap: 4, warstwy: 10, woda: true, skala: cm }
  - title: Ten sam obraz, większe jednostki
    text: 'Teraz każda kostka ma krawędź $1\ \text{dm}$ i mieści $1\ \text{l}$. Sześcian ma krawędź $10\ \text{dm} = 1\ \text{m}$: $1\ \text{m}^3 = 1000\ \text{dm}^3 = 1000\ \text{l}$.'
    state: { etap: 4, warstwy: 10, woda: false, skala: dm }
  - title: Twoja kolej
    text: 'Ustaw suwakiem $7$ warstw. Ile to mililitrów? Przełącz kostkę na $1\ \text{dm}^3$ – ile teraz litrów?'
    state: { etap: 4, warstwy: 1, woda: false, skala: cm }
parts:
  - id: kostka
    name: Kostki
    text: 'Każda kostka ma krawędź $1\ \text{cm}$ (albo $1\ \text{dm}$) – objętość $1\ \text{cm}^3 = 1\ \text{ml}$ (albo $1\ \text{dm}^3 = 1\ \text{l}$).'
  - id: decymetr
    name: Duży sześcian
    text: 'Krawędź $10$ razy dłuższa niż krawędź kostki, więc mieści $10 \cdot 10 \cdot 10 = 1000$ kostek.'
  - id: woda
    name: Woda
    text: 'Widać ją po włączeniu „Wlej wodę”. Litr wody wypełnia sześcian $1\ \text{dm}^3$ po brzegi.'
  - id: obliczenia
    name: Rachunek
    text: 'Liczba kostek to rzędy razy kolumny razy warstwy.'
```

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
$$
H = \frac{V}{P_p}.
$$

```scene
model: matematyka/pojemnosc-i-litry
title: Ile wody, tak wysoko
caption: 'Akwarium z Przykładu 2: dno $80\ \text{cm} \times 40\ \text{cm}$, wysokość $50\ \text{cm}$. Kratka na dnie to decymetry kwadratowe – nad każdym kwadratem mieści się jedna litrowa kostka wody.'
height: 440
params: { widok: akwarium, a: 80, b: 40, c: 50 }
controls:
  - { id: litry, label: Woda w akwarium, type: slider, min: 0, max: 160, step: 8, value: 0, unit: l }
  - { id: kratka, label: Kratka decymetrowa, type: toggle, value: true }
steps:
  - title: Wymiary w decymetrach
    text: 'Najpierw zamiana: $80\ \text{cm} = 8\ \text{dm}$, $40\ \text{cm} = 4\ \text{dm}$. Na dnie mieszczą się $8 \cdot 4 = 32$ kwadraty o boku $1\ \text{dm}$, więc $P_p = 32\ \text{dm}^2$.'
    state: { litry: 0, etap: 1, kratka: true }
  - title: Pierwsza warstwa litrów
    text: 'Wlewamy $32\ \text{l}$: nad każdym kwadratem dna stoi jedna litrowa kostka wody. Woda sięga na wysokość $1\ \text{dm}$.'
    state: { litry: 32, etap: 2, kratka: true }
  - title: 96 litrów
    text: '$96\ \text{l} = 96\ \text{dm}^3$ to trzy takie warstwy: $H = \frac{96}{32} = 3\ \text{dm} = 30\ \text{cm}$.'
    state: { litry: 96, etap: 3, kratka: true }
  - title: Ile do rantu?
    text: 'Akwarium ma $50\ \text{cm}$ wysokości, więc u góry zostaje $50 - 30 = 20\ \text{cm}$ wolnego miejsca.'
    state: { litry: 96, etap: 4, kratka: true }
  - title: Twoja kolej
    text: 'Dolewaj i odlewaj wodę suwakiem. Ile litrów mieści pełne akwarium? Przewiduj, a potem sprawdź na rysunku.'
    state: { litry: 48, etap: 4, kratka: true }
parts:
  - id: dno
    name: Dno – pole podstawy
    text: '$8\ \text{dm} \cdot 4\ \text{dm} = 32\ \text{dm}^2$. Jedna warstwa wody o grubości $1\ \text{dm}$ to $32\ \text{l}$.'
  - id: woda
    name: Woda
    text: 'Prostopadłościan o podstawie $P_p$ i wysokości równej poziomowi wody. Fioletowa kratka dzieli go na litrowe kostki.'
  - id: wolne
    name: Wolne miejsce
    text: 'Od tafli wody do rantu akwarium: wysokość akwarium minus poziom wody.'
  - id: wymiary
    name: Wymiary
    text: 'Przed mnożeniem zamieniamy je na decymetry – wynik od razu wychodzi w litrach.'
  - id: obliczenia
    name: Rachunek
    text: 'Poziom wody to objętość podzielona przez pole dna: $H = V : P_p$.'
```

### Przykład 2 – ile centymetrów brakuje do rantu akwarium?

```derivation
title: 'Przykład 2 – poziom wody i zapas do rantu akwarium'
intro: 'Prostopadłościenne akwarium ma dno o wymiarach $80\ \text{cm} \times 40\ \text{cm}$ i wysokość $50\ \text{cm}$. Wlano do niego $96\ \text{litrów}$ wody. Sprawdzamy, jak wysoko sięga woda i ile miejsca zostaje u góry.'
parts:
  - label: 'a) poziom wody'
    task: 'H_{\text{wody}} = \frac{V}{P_p}'
    idea: 'Woda tworzy prostopadłościan o podstawie równej dnu. Ze wzoru $V = P_p \cdot H$ jej wysokość to objętość podzielona przez pole dna – tyle, ile warstw o polu $P_p$ mieści się w objętości $V$. Liczymy w decymetrach, bo $1\ \text{l} = 1\ \text{dm}^3$.'
    steps:
      - text: 'Zamieniamy wymiary dna: $80\ \text{cm} = 8\ \text{dm}$, $40\ \text{cm} = 4\ \text{dm}$.'
        eq: 'P_p = 8 \cdot 4 = 32\ \text{dm}^2'
        op: 'Dzielimy objętość wody przez pole dna'
        why: '$96\ \text{l} = 96\ \text{dm}^3$. Na dnie mieszczą się $32$ kwadraty o boku $1\ \text{dm}$, więc warstwa wody grubości $1\ \text{dm}$ to $32\ \text{l}$. Pytamy, ile takich warstw daje $96\ \text{l}$.'
      - eq: 'H_{\text{wody}} = \frac{96}{32} = 3\ \text{dm}'
        op: 'Zamieniamy na centymetry: $1\ \text{dm} = 10\ \text{cm}$'
        why: 'Wysokość akwarium podano w centymetrach – żeby porównać obie wysokości, potrzebujemy tych samych jednostek.'
      - eq: 'H_{\text{wody}} = 3 \cdot 10\ \text{cm}'
    final: 'H_{\text{wody}} = 30\ \text{cm}'
  - label: 'b) wolne miejsce u góry'
    task: '50\ \text{cm} - H_{\text{wody}}'
    idea: 'Od dna do rantu jest $50\ \text{cm}$, z czego dolne $30\ \text{cm}$ zajmuje woda. Wolne miejsce to różnica tych wysokości.'
    final: '50\ \text{cm} - 30\ \text{cm} = 20\ \text{cm}'
```

### Przykład 3 – projekt pudełka na czekoladki

```derivation
title: 'Przykład 3 – długość pudełka trójkątnego (zadanie odwrotne)'
intro: 'Producent projektuje pudełko w kształcie graniastosłupa prawidłowego trójkątnego o krawędzi podstawy $a = 6\ \text{cm}$ i objętości $V = 180\sqrt{3}\ \text{cm}^3$. Szukamy wysokości (długości) pudełka $H$.'
task: 'H = \frac{V}{P_p}'
idea: 'Znamy objętość, a szukamy wysokości – to zadanie odwrotne. Ze wzoru $V = P_p \cdot H$ wysokość to objętość podzielona przez pole podstawy. Podstawa to trójkąt równoboczny o polu $\frac{a^2\sqrt{3}}{4}$.'
steps:
  - eq: 'P_p = \frac{6^2\sqrt{3}}{4} = \frac{36\sqrt{3}}{4}'
    op: 'Skracamy: $36 : 4 = 9$'
  - eq: 'P_p = 9\sqrt{3}\ \text{cm}^2'
    op: 'Wstawiamy $V$ i $P_p$ do wzoru $H = \frac{V}{P_p}$'
    why: 'Skoro $V = P_p \cdot H$, to $H$ jest liczbą, przez którą trzeba pomnożyć $P_p$, żeby dostać $V$ – czyli wynikiem dzielenia $V : P_p$.'
  - eq: 'H = \frac{180\sqrt{3}}{9\sqrt{3}}'
    op: 'Skracamy $\sqrt{3}$'
    why: 'Ten sam czynnik $\sqrt{3}$ stoi w liczniku i w mianowniku, więc dzielimy przez niego obie części ułamka – tak jak w $\frac{180 \cdot 7}{9 \cdot 7} = \frac{180}{9}$.'
  - eq: 'H = \frac{180}{9}'
    op: 'Dzielimy: $180 : 9 = 20$'
    why: 'Jednostki: $\text{cm}^3 : \text{cm}^2 = \text{cm}$ – objętość podzielona przez pole daje długość.'
final: 'H = 20\ \text{cm}'
```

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
idea: 'Sok tworzy prostopadłościan o kwadratowym dnie. Ze wzoru $V = P_p \cdot H$ wysokość słupa soku to objętość podzielona przez pole dna. Pole dna mamy w $\text{cm}^2$, więc objętość też zapisujemy w $\text{cm}^3$.'
steps:
  - eq: 'P_p = 7^2 = 49\ \text{cm}^2'
    op: 'Zamieniamy mililitry na centymetry sześcienne'
    why: '$1\ \text{ml}$ to pojemność kostki o krawędzi $1\ \text{cm}$, czyli $1\ \text{ml} = 1\ \text{cm}^3$ – liczba się nie zmienia.'
  - eq: 'V = 980\ \text{ml} = 980\ \text{cm}^3'
    op: 'Dzielimy objętość przez pole dna'
    why: 'Pytamy, ile warstw po $49\ \text{cm}^3$ (grubości $1\ \text{cm}$) mieści się w $980\ \text{cm}^3$. Pomaga $98 : 49 = 2$, więc $980 : 49 = 20$.'
  - eq: 'H = \frac{980}{49}'
final: 'H = 20\ \text{cm}'
```

```reveal
title: Zadanie 2 – akwarium sześciokątne
prompt: 'Ozdobne akwarium ma kształt graniastosłupa prawidłowego sześciokątnego o krawędzi podstawy $a = 2\ \text{dm}$ i wysokości $H = 5\ \text{dm}$. Ile litrów wody zmieści to akwarium po sam brzeg? Podaj wynik dokładny i przybliżony (przyjmij $\sqrt{3} \approx 1{,}73$).'
hint: 'Wszystkie wymiary są już podane w decymetrach, więc wynik w $\text{dm}^3$ od razu da liczbę litrów!'
idea: 'Dno to sześciokąt foremny – $6$ trójkątów równobocznych o boku $a$, każdy o polu $\frac{a^2\sqrt{3}}{4}$. Objętość to pole dna razy wysokość. Wymiary są w decymetrach, więc wynik w $\text{dm}^3$ to od razu litry ($1\ \text{l} = 1\ \text{dm}^3$).'
steps:
  - eq: 'P_p = 6 \cdot \frac{2^2\sqrt{3}}{4}'
    op: 'Skracamy: $2^2 = 4$ w liczniku z $4$ w mianowniku'
  - eq: 'P_p = 6\sqrt{3}\ \text{dm}^2'
    op: 'Mnożymy pole dna przez wysokość $H = 5\ \text{dm}$'
  - eq: 'V = 6\sqrt{3} \cdot 5 = 30\sqrt{3}\ \text{dm}^3'
    note: 'Czyli dokładnie $30\sqrt{3}\ \text{l}$.'
    op: 'Wstawiamy przybliżenie $\sqrt{3} \approx 1{,}73$'
    why: '$\sqrt{3}$ to liczba niewymierna – jej rozwinięcie dziesiętne nigdy się nie kończy. Do praktycznego wyniku bierzemy przybliżenie, dlatego dalej piszemy $\approx$, a nie $=$.'
  - eq: 'V \approx 30 \cdot 1{,}73 = 51{,}9\ \text{l}'
final: 'V = 30\sqrt{3}\ \text{l} \approx 51{,}9\ \text{l}'
```

```reveal
title: Zadanie 3 – rynna ogrodowa o przekroju trapezu
prompt: 'Ogrodowe koryto do zbierania deszczówki ma długość $2\ \text{m}$, a jego poprzeczny przekrój jest trapezem równoramiennym o podstawach $4\ \text{dm}$ i $8\ \text{dm}$ oraz głębokości (wysokości trapezu) $3\ \text{dm}$. Ile litrów deszczówki zmieści się w tym korycie?'
hint: 'Uwaga na jednostki! Zamień długość koryta $2\ \text{m}$ na decymetry, aby wszystkie liczby były w $\text{dm}$.'
idea: 'Koryto to leżący graniastosłup: podstawą jest trapezowy przekrój, a wysokością – długość koryta. Żeby wynik wyszedł od razu w litrach, wszystkie wymiary zapisujemy w decymetrach ($1\ \text{dm}^3 = 1\ \text{l}$).'
steps:
  - text: 'Metr to $10$ decymetrów, więc:'
    eq: 'H = 2\ \text{m} = 20\ \text{dm}'
    op: 'Pole trapezowego przekroju'
    why: 'Pole trapezu to połowa sumy podstaw razy wysokość trapezu – tu wysokością trapezu jest głębokość koryta $3\ \text{dm}$.'
  - eq: 'P_p = \frac{(4 + 8) \cdot 3}{2} = \frac{12 \cdot 3}{2}'
    op: 'Skracamy: $12 : 2 = 6$'
  - eq: 'P_p = 6 \cdot 3 = 18\ \text{dm}^2'
    op: 'Mnożymy pole przekroju przez długość koryta'
    why: 'Objętość graniastosłupa to pole podstawy razy wysokość – trapezowy przekrój przesunięty wzdłuż całego koryta, czyli o $20\ \text{dm}$.'
  - eq: 'V = 18 \cdot 20 = 360\ \text{dm}^3'
    op: 'Zamieniamy na litry: $1\ \text{dm}^3 = 1\ \text{l}$'
final: 'V = 360\ \text{l}'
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
    explanation: |
      Obliczamy pole trójkątnej podstawy:

      $$
      P_p = \frac{16\sqrt{3}}{4} = 4\sqrt{3}\ \text{cm}^2
      $$

      Mnożymy przez wysokość $H = 10\ \text{cm}$:

      $$
      V = 4\sqrt{3} \cdot 10 = 40\sqrt{3}\ \text{cm}^3
      $$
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
    explanation: |
      Zamieniamy wymiary na decymetry: $5\ \text{dm} \times 4\ \text{dm} \times 6\ \text{dm}$. Obliczamy objętość:

      $$
      V = 5 \cdot 4 \cdot 6 = 120\ \text{dm}^3
      $$

      Ponieważ $1\ \text{dm}^3 = 1\ \text{l}$, pojemność zbiornika wynosi $120\ \text{l}$.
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
    explanation: |
      Zamieniamy wymiary dna na decymetry i obliczamy pole podstawy:

      $$
      P_p = 6\ \text{dm} \cdot 3\ \text{dm} = 18\ \text{dm}^2
      $$

      Dzielimy objętość wody ($54\ \text{dm}^3$) przez pole dna:

      $$
      H = \frac{54}{18} = 3\ \text{dm}
      $$

      Po zamianie na centymetry otrzymujemy $3\ \text{dm} = 30\ \text{cm}$.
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
    explanation: |
      Ściana boczna basenu jest trapezem o polu:

      $$
      P_p = \frac{(1 + 2) \cdot 20}{2} = 30\ \text{m}^2
      $$

      Mnożymy pole podstawy przez szerokość basenu ($H = 8\ \text{m}$):

      $$
      V = 30 \cdot 8 = 240\ \text{m}^3
      $$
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
