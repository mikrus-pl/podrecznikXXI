---
title: "Powtórka przed egzaminem: geometria płaska, koło i bryły"
requirements: ["kl7-8.VIII.4", "kl7-8.VIII.7", "kl7-8.X.5", "kl7-8.XI.2", "kl7-8.XI.3", "kl7-8.XIV.1", "kl7-8.XIV.3", "kl7-8.XV.3"]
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

```scene
model: matematyka/pitagoras-ukladanka
title: 'Ukryty trójkąt prostokątny – przypomnij i sprawdź'
caption: 'Trzy figury, które często wracają na egzaminie: trapez równoramienny, romb i trójkąt równoramienny. Najpierw sama figura z danymi, potem dorysowany trójkąt prostokątny ze znakiem „?”, na końcu rachunek. Policz w zeszycie, zanim przejdziesz dalej.'
height: 460
params: { tryb: figura, figura: trapez, a: 22, b: 12, c: 13 }
controls:
  - id: figura
    label: Figura
    type: choice
    options:
      - { value: trapez, label: trapez równoramienny }
      - { value: romb, label: romb }
      - { value: rownoramienny, label: trójkąt równoramienny }
  - { id: pokaz, label: Odsłoń, type: slider, min: 0, max: 2, step: 1, value: 0 }
steps:
  - title: 'Sprawdź: wysokość trapezu'
    text: 'Trapez równoramienny ma podstawy $22\ \text{cm}$ i $12\ \text{cm}$ oraz ramiona po $13\ \text{cm}$. Dorysuj wysokości z końców krótszej podstawy. Jak długi kawałek dłuższej podstawy odcina każda z nich?'
    state: { figura: trapez, a: 22, b: 12, c: 13, pokaz: 0 }
  - title: Ukryty trójkąt
    text: 'Każda wysokość odcina $(22 - 12) : 2 = 5\ \text{cm}$. Powstał trójkąt prostokątny: przyprostokątne $5$ i $h$, przeciwprostokątna – ramię $13$. Ile wynosi $h$?'
    state: { figura: trapez, a: 22, b: 12, c: 13, pokaz: 1 }
  - title: Odpowiedź
    text: '$h^2 = 13^2 - 5^2 = 144$, więc $h = 12\ \text{cm}$. Kto zapomni podzielić różnicę podstaw przez $2$, weźmie do rachunku złą przyprostokątną: $10$ zamiast $5$.'
    state: { figura: trapez, a: 22, b: 12, c: 13, pokaz: 2 }
  - title: 'Sprawdź: bok rombu'
    text: 'Przekątne rombu mają $12\ \text{cm}$ i $16\ \text{cm}$. Ile wynosi bok rombu? Który trójkąt prostokątny tu się ukrywa?'
    state: { figura: romb, d1: 12, d2: 16, pokaz: 0 }
  - title: Odpowiedź
    text: 'Przekątne rombu są prostopadłe i dzielą się na połowy: $6$ i $8$. To przyprostokątne, a bok jest przeciwprostokątną: $a^2 = 36 + 64 = 100$, $a = 10\ \text{cm}$.'
    state: { figura: romb, d1: 12, d2: 16, pokaz: 2 }
  - title: 'Sprawdź: wysokość trójkąta równoramiennego'
    text: 'Trójkąt równoramienny ma podstawę $18\ \text{cm}$ i ramiona po $15\ \text{cm}$. Ile wynosi wysokość opuszczona na podstawę?'
    state: { figura: rownoramienny, podstawa: 18, ramie: 15, pokaz: 0 }
  - title: Odpowiedź
    text: 'Wysokość dzieli podstawę na połowy po $9\ \text{cm}$: $h^2 = 15^2 - 9^2 = 225 - 81 = 144$, więc $h = 12\ \text{cm}$.'
    state: { figura: rownoramienny, podstawa: 18, ramie: 15, pokaz: 2 }
parts:
  - id: figura
    name: Figura
    text: 'Figura z danymi z zadania – kąta prostego na pierwszy rzut oka nie widać.'
  - id: kat-prosty
    name: Ukryty trójkąt prostokątny
    text: 'Powstaje po dorysowaniu wysokości albo przekątnych.'
  - id: przyprostokatne
    name: Przyprostokątne
    text: 'Dwa boki przy kącie prostym – często połowa podstawy albo połowa przekątnej.'
  - id: przeciwprostokatna
    name: Przeciwprostokątna
    text: 'Bok naprzeciwko kąta prostego – najdłuższy w trójkącie.'
  - id: rachunek
    name: Rachunek
    text: 'Twierdzenie Pitagorasa zapisane dla tego trójkąta.'
```

Gdy dorysujesz wysokość trapezu, połówki przekątnych rombu albo przekrój ostrosłupa przez środek podstawy – nagle uruchamiają się dobrze znane narzędzia: twierdzenie Pitagorasa i trójkąty szczególne 30°–60°–90° oraz 45°–45°–90°. Zbierzmy w jednym miejscu cały arsenał geometryczny klas VII–VIII!

## Pigułka 1: Geometria płaska, koło i układ współrzędnych

```scene
model: matematyka/trojkaty-szczegolne
title: 'Dwie ekierki – przypomnij i sprawdź'
caption: 'Połowa kwadratu (45°–45°–90°) i połowa trójkąta równobocznego (30°–60°–90°). W krokach z pytaniem szukany bok ma znak „?”. Suwak „Przetnij” rysuje linię cięcia i rozsuwa połówki.'
height: 470
params: { tryb: kwadrat, dane: bok, zapis: polowa, a: 9, max: 10 }
controls:
  - id: tryb
    label: Figura
    type: choice
    options: [{ value: kwadrat, label: kwadrat }, { value: rownoboczny, label: trójkąt równoboczny }]
  - { id: tnij, label: Przetnij, type: slider, min: 0, max: 100, step: 5, value: 100, unit: '%' }
steps:
  - title: 'Sprawdź: przekątna kwadratu'
    text: 'Kwadrat o boku $9\ \text{cm}$ przecięto przekątną. Każda połówka to trójkąt $45^\circ$–$45^\circ$–$90^\circ$. Ile wynosi przekątna?'
    state: { tryb: kwadrat, dane: bok, a: 9, tnij: 100, pokaz: 1 }
  - title: Odpowiedź
    text: 'Boki połówki to $a$, $a$ i $a\sqrt{2}$, więc przekątna ma $9\sqrt{2} \approx 12{,}73\ \text{cm}$.'
    state: { tryb: kwadrat, dane: bok, a: 9, tnij: 100, pokaz: 2 }
  - title: 'Sprawdź: znasz przekątną'
    text: 'Teraz odwrotnie: przekątna kwadratu ma $12\ \text{cm}$. Ile ma bok?'
    state: { tryb: kwadrat, dane: przekatna, d: 12, tnij: 100, pokaz: 1 }
  - title: Odpowiedź
    text: 'Dzielimy przez $\sqrt{2}$: $a = \frac{12}{\sqrt{2}} = \frac{12\sqrt{2}}{2} = 6\sqrt{2} \approx 8{,}49\ \text{cm}$.'
    state: { tryb: kwadrat, dane: przekatna, d: 12, tnij: 100, pokaz: 2 }
  - title: 'Sprawdź: wysokość trójkąta równobocznego'
    text: 'Trójkąt równoboczny o boku $10\ \text{cm}$ przecięto wysokością. Połówka to trójkąt $30^\circ$–$60^\circ$–$90^\circ$. Ile wynosi wysokość?'
    state: { tryb: rownoboczny, zapis: polowa, a: 10, tnij: 100, pokaz: 1 }
  - title: Odpowiedź
    text: 'Boki połówki: $10$, $5$ i $h = \frac{10\sqrt{3}}{2} = 5\sqrt{3} \approx 8{,}66\ \text{cm}$. Pole całego trójkąta: $\frac{10^2\sqrt{3}}{4} = 25\sqrt{3}\ \text{cm}^2$.'
    state: { tryb: rownoboczny, zapis: polowa, a: 10, tnij: 100, pokaz: 3 }
  - title: Twoja kolej
    text: 'Przełączaj figurę i przesuwaj suwak cięcia. Zapamiętaj obraz: $\sqrt{2}$ mieszka w kwadracie, a $\sqrt{3}$ – w trójkącie równobocznym.'
    state: { tryb: kwadrat, dane: bok, a: 9, tnij: 100, pokaz: 3 }
parts:
  - id: polowa
    name: Trójkąt szczególny
    text: 'Połowa kwadratu albo połowa trójkąta równobocznego.'
  - id: figura
    name: Druga połowa
    text: 'Taki sam trójkąt – razem tworzą całą figurę.'
  - id: ciecie
    name: Linia cięcia
    text: 'W kwadracie przekątna, w trójkącie równobocznym wysokość.'
  - id: katy
    name: Kąty
    text: 'Kąt prosty i dwa kąty ostre, które razem dają $90^\circ$.'
  - id: boki
    name: Długości boków
    text: 'Dokładnie – z pierwiastkiem – i w przybliżeniu.'
  - id: rachunek
    name: Rachunek
    text: 'Twierdzenie Pitagorasa zapisane dla tej połówki.'
```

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

```scene
model: matematyka/przekroje-graniastoslupa-i-ostroslupa
title: 'Jeden ostrosłup, wszystkie wzory – przypomnij i sprawdź'
caption: 'Ostrosłup prawidłowy czworokątny: $a = 10\ \text{cm}$, $H = 12\ \text{cm}$. Obracaj bryłę suwakiem albo palcem. W krokach z pytaniem wynik jest zakryty znakiem „?”.'
height: 480
params: { n: 4, a: 10, H: 12, jedn: cm, pokaz: 'H,hb,k' }
controls:
  - { id: obrot, label: Obrót bryły, type: slider, min: -180, max: 180, step: 5, value: 30, unit: '°' }
steps:
  - title: 'Sprawdź: wysokość ściany bocznej'
    text: 'Który trójkąt prostokątny łączy wysokość bryły $H$ z wysokością ściany bocznej $h_b$? Policz $h_b$ – pamiętaj o **połowie** krawędzi podstawy.'
    state: { obrot: 60, trojkat: 1, wynik: false, rozloz: 0, licz: brak, pokaz: 'H,hb,k' }
  - title: Odpowiedź
    text: 'Trójkąt 1: przyprostokątne $H = 12$ i $\frac{a}{2} = 5$, przeciwprostokątna $h_b = 13\ \text{cm}$. Przeciwprostokątna jest najdłuższa, więc zawsze $h_b > H$.'
    state: { obrot: 60, trojkat: 1, wynik: true, rozloz: 0, licz: brak, pokaz: 'H,hb,k' }
  - title: 'Sprawdź: objętość'
    text: 'Którą wysokość wstawisz do wzoru na objętość: $H$ czy $h_b$? Policz $V$.'
    state: { obrot: 30, trojkat: 0, wynik: false, rozloz: 0, licz: objetosc, etap: 2, pokaz: 'H,hb' }
  - title: Odpowiedź
    text: 'Wysokość bryły $H$: $V = \frac{1}{3} \cdot 10^2 \cdot 12 = 400\ \text{cm}^3$.'
    state: { obrot: 30, trojkat: 0, wynik: true, rozloz: 0, licz: objetosc, etap: 3, pokaz: 'H' }
  - title: 'Sprawdź: pole powierzchni'
    text: 'Siatka: jedna podstawa i cztery trójkąty o wysokości $h_b = 13\ \text{cm}$. Policz $P_b$, a potem $P_c$.'
    state: { obrot: 0, trojkat: 0, wynik: false, rozloz: 100, licz: pole, etap: 2, pokaz: 'hb' }
  - title: Odpowiedź
    text: '$P_b = 4 \cdot \frac{10 \cdot 13}{2} = 260\ \text{cm}^2$, więc $P_c = 100 + 260 = 360\ \text{cm}^2$ – ostrosłup ma tylko **jedną** podstawę.'
    state: { obrot: 0, trojkat: 0, wynik: true, rozloz: 100, licz: pole, etap: 3, pokaz: 'hb' }
parts:
  - id: wysokosc
    name: Wysokość ostrosłupa H
    text: 'Biegnie wewnątrz bryły, prostopadle do podstawy, i spada na jej środek. To z nią liczymy objętość.'
  - id: wysokosc-sciany
    name: Wysokość ściany bocznej
    text: 'Leży na ścianie bocznej i spada pod kątem prostym na środek krawędzi podstawy. To z nią liczymy pole boczne.'
  - id: krawedz-boczna
    name: Krawędź boczna k
    text: 'Łączy wierzchołek ostrosłupa z narożnikiem podstawy – najdłuższy z trzech odcinków wychodzących z wierzchołka.'
  - id: podstawa
    name: Podstawa
    text: 'Kwadrat. Ostrosłup ma tylko **jedną** podstawę.'
  - id: trojkat
    name: Trójkąt prostokątny
    text: 'Podświetlony w bryle i narysowany obok „na płasko”. Dwa boki znasz, trzeci liczysz z twierdzenia Pitagorasa.'
  - id: obliczenia
    name: Rachunek
    text: 'Liczby policzone z wymiarów tej bryły.'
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
idea: 'Wysokość $h = 4\sqrt{3}\text{ cm}$ opuszczona z wierzchołka kąta rozwartego odcina trójkąt prostokątny o kątach $30^\circ$, $60^\circ$, $90^\circ$. To połowa trójkąta równobocznego, więc jego boki są zawsze w stosunku $x : x\sqrt{3} : 2x$ ($x$ – przyprostokątna naprzeciw $30^\circ$). Z tego wyznaczymy brakujące boki trapezu, a potem pole i obwód.'
parts:
  - label: 'a) Odcinek $x$ i skośne ramię'
    task: 'x\sqrt{3} = 4\sqrt{3}\text{ cm}'
    idea: 'Naprzeciw kąta $60^\circ$ leży dłuższa przyprostokątna $x\sqrt{3}$ – i to ona jest wysokością trapezu. Skośne ramię to przeciwprostokątna $2x$.'
    steps:
      - eq: 'x\sqrt{3} = 4\sqrt{3}\text{ cm}'
        op: 'Dzielimy obie strony przez $\sqrt{3}$'
        why: 'Po obu stronach stoi „coś razy $\sqrt{3}$”. Dzielenie obu stron przez tę samą liczbę zachowuje równość, a po lewej zostaje samo $x$.'
      - eq: 'x = 4\text{ cm}'
        op: 'Skośne ramię to przeciwprostokątna: $c = 2x$'
        why: 'Przeciwprostokątna to cały bok trójkąta równobocznego, a $x$ – jego połowa (wysokość trójkąta równobocznego dzieli bok na pół). Stąd $c = 2x$.'
      - eq: 'c = 2 \cdot 4\text{ cm} = 8\text{ cm}'
    final: 'x = 4\text{ cm}, \quad c = 8\text{ cm}'
  - label: 'b) Dłuższa podstawa'
    task: 'a = 6\text{ cm} + x'
    idea: 'Wysokość dzieli dłuższą podstawę na dwie części: prostokątną, równą krótszej podstawie ($6\text{ cm}$), i odcinek $x$ z trójkąta.'
    final: 'a = 6\text{ cm} + 4\text{ cm} = 10\text{ cm}'
  - label: 'c) Pole trapezu'
    task: 'P = \frac{(a + b) \cdot h}{2}'
    idea: 'Pole trapezu to połowa iloczynu sumy podstaw i wysokości – dwa takie trapezy składają się w równoległobok o podstawie $a + b$. Wysokością jest ramię prostopadłe, $4\sqrt{3}\text{ cm}$.'
    steps:
      - eq: 'P = \frac{(6 + 10) \cdot 4\sqrt{3}}{2}'
        op: 'Dodajemy podstawy: $6 + 10 = 16$, a $16 : 2 = 8$'
        why: 'Mnożenie i dzielenie możemy wykonać w dowolnej kolejności, więc najpierw dzielimy $16$ przez $2$ – zostaje mnożenie mniejszych liczb.'
      - eq: 'P = 8 \cdot 4\sqrt{3} = 32\sqrt{3}\text{ cm}^2'
    final: 'P = 32\sqrt{3}\text{ cm}^2'
  - label: 'd) Obwód trapezu'
    task: '\text{Obw} = a + b + c + h'
    idea: 'Obwód to suma czterech boków: obu podstaw, ramienia skośnego i ramienia prostopadłego ($4\sqrt{3}\text{ cm}$).'
    steps:
      - eq: '\text{Obw} = 6 + 10 + 8 + 4\sqrt{3}'
        op: 'Dodajemy liczby całkowite: $6 + 10 + 8 = 24$'
        why: 'Składnika $4\sqrt{3}$ nie dodamy do $24$ – to nie są wyrazy podobne ($\sqrt{3} \approx 1{,}73$ nie jest liczbą całkowitą). Wynik dokładny zostaje sumą w nawiasie.'
    final: '\text{Obw} = (24 + 4\sqrt{3})\text{ cm}'
result: 'Pole trapezu wynosi **$32\sqrt{3}\text{ cm}^2$**, a jego obwód to **$(24 + 4\sqrt{3})\text{ cm}$**.'
```

```reveal
title: Zadanie 2 (E8) – Koło w kwadracie oraz trójkąt w układzie współrzędnych
prompt: 'a) Z kwadratowego arkusza blachy o boku $10\text{ cm}$ wycięto największe możliwe koło. Jakie pole ma pozostała część blachy (wynik zapisz z użyciem liczby $\pi$)? b) W układzie współrzędnych zaznaczono punkty $A(-2, 1)$, $B(4, 1)$ i $C(2, 5)$. Oblicz pole trójkąta $ABC$ oraz długość boku $AC$.'
hint: 'W podpunkcie a) średnica koła jest równa bokowi kwadratu. W b) zauważ, że punkty $A$ i $B$ mają tę samą drugą współrzędną!'
parts:
  - label: 'a) Pozostała część blachy'
    task: 'P_{\text{reszty}} = P_{\text{kw}} - P_{\text{koła}}'
    idea: 'Największe koło dotyka wszystkich boków kwadratu, więc jego średnica równa się bokowi: $d = 10\text{ cm}$, a promień $r = 5\text{ cm}$. Od pola kwadratu odejmujemy pole koła $\pi r^2$.'
    steps:
      - eq: 'P_{\text{reszty}} = 10^2 - \pi \cdot 5^2'
        op: 'Liczymy: $P_{\text{kw}} = 10^2 = 100\text{ cm}^2$, $P_{\text{koła}} = \pi \cdot 5^2 = 25\pi\text{ cm}^2$'
        why: 'W polu koła do kwadratu podnosimy tylko promień. $100$ i $25\pi$ to nie są wyrazy podobne, więc wynik dokładny zostaje różnicą.'
    final: 'P_{\text{reszty}} = (100 - 25\pi)\text{ cm}^2'
  - label: 'b) Pole trójkąta $ABC$'
    task: 'P = \frac{1}{2} \cdot \lvert AB \rvert \cdot h'
    idea: 'Pole trójkąta to połowa iloczynu podstawy i wysokości. Punkty $A(-2, 1)$ i $B(4, 1)$ mają tę samą drugą współrzędną, więc bok $AB$ leży na poziomej prostej $y = 1$ – wygodnie wziąć go za podstawę.'
    steps:
      - eq: 'P = \frac{1}{2} \cdot \lvert AB \rvert \cdot h'
        op: 'Podstawiamy $\lvert AB \rvert = 4 - (-2) = 6$ i $h = 5 - 1 = 4$'
        why: 'Na poziomej prostej długość odcinka to różnica pierwszych współrzędnych; $4 - (-2) = 4 + 2$, bo odjęcie liczby ujemnej to dodanie liczby przeciwnej. Wysokość z $C(2, 5)$ na tę prostą jest pionowa, więc to różnica drugich współrzędnych.'
      - eq: 'P = \frac{6 \cdot 4}{2} = 12'
    final: 'P = 12'
  - label: 'b) Długość boku $AC$'
    task: '\lvert AC \rvert = \sqrt{(\Delta x)^2 + (\Delta y)^2}'
    idea: 'Odcinek $AC$ jest ukośny. Dorysowujemy kąt prosty: poziomo z $A$ i pionowo do $C$. Powstaje trójkąt prostokątny o przyprostokątnych $\Delta x = 2 - (-2) = 4$ i $\Delta y = 5 - 1 = 4$, a $AC$ jest przeciwprostokątną – stosujemy twierdzenie Pitagorasa.'
    steps:
      - eq: '\lvert AC \rvert = \sqrt{4^2 + 4^2}'
        op: 'Liczymy pod pierwiastkiem: $16 + 16 = 32$'
        why: 'Najpierw wykonujemy działania pod pierwiastkiem – pierwiastek z sumy to nie suma pierwiastków: $\sqrt{4^2 + 4^2} \ne 4 + 4$.'
      - eq: '\lvert AC \rvert = \sqrt{32}'
        op: 'Rozkładamy $32 = 16 \cdot 2$'
        why: 'Szukamy największego kwadratu liczby całkowitej, który dzieli $32$ – to $16 = 4^2$.'
      - eq: '\lvert AC \rvert = \sqrt{16 \cdot 2}'
        op: 'Wyłączamy $\sqrt{16} = 4$ przed pierwiastek'
        why: 'Pierwiastek z iloczynu to iloczyn pierwiastków: $\sqrt{16 \cdot 2} = \sqrt{16} \cdot \sqrt{2} = 4\sqrt{2}$.'
      - eq: '\lvert AC \rvert = 4\sqrt{2}'
    final: '\lvert AC \rvert = 4\sqrt{2}'
result: 'a) Pole pozostałej części blachy wynosi **$(100 - 25\pi)\text{ cm}^2$**. b) Pole trójkąta $ABC$ jest równe **$12$**, a długość boku $AC$ wynosi **$4\sqrt{2}$**.'
```

```reveal
title: Zadanie 3 (E8) – Graniastosłup prawidłowy trójkątny
prompt: 'Graniastosłup prawidłowy trójkątny ma krawędź podstawy długości $a = 6\text{ cm}$ i wysokość $H = 10\text{ cm}$. Oblicz pole powierzchni całkowitej i objętość tej bryły.'
hint: 'Podstawą jest trójkąt równoboczny – skorzystaj ze wzoru $P_p = \frac{a^2\sqrt{3}}{4}$. Pamiętaj o dwóch podstawach!'
idea: 'Oba wzory potrzebują pola podstawy: $P_c = 2P_p + P_b$ oraz $V = P_p \cdot H$. Podstawa graniastosłupa prawidłowego trójkątnego to trójkąt równoboczny.'
parts:
  - label: 'a) Pole podstawy'
    task: 'P_p = \frac{a^2\sqrt{3}}{4}'
    idea: 'Pole trójkąta równobocznego to połowa iloczynu boku $a$ i wysokości $\frac{a\sqrt{3}}{2}$, czyli $\frac{a^2\sqrt{3}}{4}$.'
    steps:
      - eq: 'P_p = \frac{6^2\sqrt{3}}{4}'
        op: 'Liczymy $6^2 = 36$ i dzielimy przez $4$'
        why: 'Do kwadratu podnosimy tylko bok, nie $\sqrt{3}$. Potem $36 : 4 = 9$, a $\sqrt{3}$ zostaje jako czynnik.'
      - eq: 'P_p = \frac{36\sqrt{3}}{4} = 9\sqrt{3}\text{ cm}^2'
    final: 'P_p = 9\sqrt{3}\text{ cm}^2'
  - label: 'b) Pole powierzchni bocznej'
    task: 'P_b = 3 \cdot a \cdot H'
    idea: 'Trzy jednakowe prostokątne ściany boczne, każda o wymiarach $6\text{ cm} \times 10\text{ cm}$.'
    final: 'P_b = 3 \cdot 6 \cdot 10 = 180\text{ cm}^2'
  - label: 'c) Pole powierzchni całkowitej'
    task: 'P_c = 2P_p + P_b'
    idea: 'Graniastosłup ma dwie jednakowe podstawy – dolną i górną. Składnika z $\sqrt{3}$ nie łączymy z liczbą $180$ – to nie są wyrazy podobne – więc wynik dokładny zostaje sumą.'
    steps:
      - eq: 'P_c = 2 \cdot 9\sqrt{3} + 180'
        op: 'Mnożymy: $2 \cdot 9\sqrt{3} = 18\sqrt{3}$'
    final: 'P_c = (18\sqrt{3} + 180)\text{ cm}^2'
  - label: 'd) Objętość'
    task: 'V = P_p \cdot H'
    idea: 'Graniastosłup to podstawa ułożona warstwami na wysokość $H$, więc mnożymy pole JEDNEJ podstawy przez wysokość bryły – tu nie ma mnożenia przez $2$.'
    final: 'V = 9\sqrt{3} \cdot 10 = 90\sqrt{3}\text{ cm}^3'
result: 'Pole powierzchni całkowitej wynosi **$(18\sqrt{3} + 180)\text{ cm}^2$**, a objętość bryły to **$90\sqrt{3}\text{ cm}^3$**.'
```

```reveal
title: Zadanie 4 (E8) – Ostrosłup prawidłowy czworokątny z Pitagorasem
prompt: 'W ostrosłupie prawidłowym czworokątnym krawędź podstawy ma długość $a = 12\text{ cm}$, a wysokość bryły wynosi $H = 8\text{ cm}$. Oblicz objętość oraz pole powierzchni całkowitej tego ostrosłupa.'
hint: 'Aby obliczyć pole ściany bocznej, najpierw znajdź jej wysokość $h_b$ z trójkąta prostokątnego o przyprostokątnych $\frac{a}{2} = 6\text{ cm}$ oraz $H = 8\text{ cm}$.'
idea: 'Oba wyniki zaczynają się od kwadratowej podstawy: $P_p = 12^2 = 144\text{ cm}^2$. Objętość liczymy z wysokości bryły $H$, a pole ścian bocznych – z wysokości ściany $h_b$, którą najpierw wyznaczymy z twierdzenia Pitagorasa.'
parts:
  - label: 'a) Objętość'
    task: 'V = \frac{1}{3} P_p \cdot H'
    idea: 'Ostrosłup ma objętość trzy razy mniejszą niż graniastosłup o tej samej podstawie i wysokości – stąd $\frac{1}{3}$ we wzorze.'
    steps:
      - eq: 'V = \frac{1}{3} \cdot 144 \cdot 8'
        op: 'Najpierw dzielimy: $144 : 3 = 48$'
        why: 'Mnożenie przez $\frac{1}{3}$ to dzielenie przez $3$. Kolejność mnożenia i dzielenia możemy zmienić, a $144$ dzieli się przez $3$ bez reszty – potem mnożymy mniejsze liczby.'
      - eq: 'V = 48 \cdot 8 = 384\text{ cm}^3'
    final: 'V = 384\text{ cm}^3'
  - label: 'b) Wysokość ściany bocznej'
    task: 'h_b^2 = \left(\frac{a}{2}\right)^2 + H^2'
    idea: 'W środku bryły jest trójkąt prostokątny: wysokość $H = 8\text{ cm}$ stoi pionowo nad środkiem podstawy, a od jej spodu do środka krawędzi jest pół boku, $\frac{a}{2} = 6\text{ cm}$. Wysokość ściany $h_b$ leży naprzeciw kąta prostego – jest przeciwprostokątną.'
    steps:
      - eq: 'h_b^2 = 6^2 + 8^2'
        op: 'Liczymy kwadraty i dodajemy'
      - eq: 'h_b^2 = 36 + 64 = 100'
        op: 'Szukamy dodatniej liczby, której kwadrat to $100$'
        why: '$10 \cdot 10 = 100$, a długość odcinka jest dodatnia. To podwojona trójka pitagorejska $3, 4, 5$.'
      - eq: 'h_b = 10\text{ cm}'
    final: 'h_b = 10\text{ cm}'
  - label: 'c) Pole powierzchni bocznej'
    task: 'P_b = 4 \cdot \frac{a \cdot h_b}{2}'
    idea: 'Cztery jednakowe trójkątne ściany o podstawie $12\text{ cm}$ i wysokości $h_b = 10\text{ cm}$ (nie $H$!). Pole trójkąta to połowa iloczynu podstawy i wysokości.'
    final: 'P_b = 4 \cdot \frac{12 \cdot 10}{2} = 4 \cdot 60 = 240\text{ cm}^2'
  - label: 'd) Pole powierzchni całkowitej'
    task: 'P_c = P_p + P_b'
    idea: 'Ostrosłup ma tylko jedną podstawę, więc dodajemy ją raz.'
    final: 'P_c = 144 + 240 = 384\text{ cm}^2'
result: 'Objętość ostrosłupa wynosi **$384\text{ cm}^3$**, a jego pole powierzchni całkowitej to **$384\text{ cm}^2$**.'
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
    explanation: |
      Przekątne rombu są prostopadłe i dzielą się na połowy ($5\text{ cm}$ i $12\text{ cm}$). Z twierdzenia Pitagorasa obliczamy bok rombu:

      $$
      a = \sqrt{5^2 + 12^2}
      $$

      $$
      a = \sqrt{25 + 144} = \sqrt{169}
      $$

      $$
      a = 13\text{ cm}
      $$

      Obwód rombu to suma czterech równych boków:

      $$
      \text{Obw} = 4 \cdot 13\text{ cm} = 52\text{ cm}
      $$
  - question: 'Długość pewnego okręgu jest równa $18\pi\text{ cm}$. Jakie jest pole koła ograniczonego tym okręgiem?'
    options:
      - text: '$81\pi\text{ cm}^2$'
        correct: true
      - text: '$324\pi\text{ cm}^2$'
        feedback: 'Uwaga: ze wzoru $2\pi r = 18\pi$ wynika, że $r = 9\text{ cm}$, a nie $18\text{ cm}$ ($18$ to średnica)!'
      - text: '$36\pi\text{ cm}^2$'
        feedback: 'Najpierw z równania $2\pi r = 18\pi$ wyznacz promień $r = 9\text{ cm}$, a następnie wstaw go do $P = \pi r^2$.'
      - text: '$18\pi\text{ cm}^2$'
        feedback: 'Pole koła zależy od kwadratu promienia: $\pi \cdot 9^2 = 81\pi\text{ cm}^2$.'
    explanation: |
      Ze wzoru na długość okręgu wyznaczamy promień:

      $$
      2\pi r = 18\pi
      $$

      $$
      r = 9\text{ cm}
      $$

      Podstawiamy promień do wzoru na pole koła:

      $$
      P = \pi \cdot 9^2 = 81\pi\text{ cm}^2
      $$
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
    explanation: |
      Porównujemy wzory na objętość obu brył o takim samym polu podstawy $P_p$:

      $$
      P_p \cdot 5 = \frac{1}{3} P_p \cdot H_{\text{ost}}
      $$

      Dzielimy obie strony przez $P_p$ i mnożymy przez $3$:

      $$
      H_{\text{ost}} = 3 \cdot 5\text{ cm} = 15\text{ cm}
      $$
```

## Podsumowanie

- **Szukaj ukrytych trójkątów prostokątnych** w każdym wielokącie, w układzie współrzędnych oraz wewnątrz graniastosłupów i ostrosłupów.
- **Trójkąty 45°–45°–90°** ($a, a, a\sqrt{2}$) i **30°–60°–90°** ($a, a\sqrt{3}, 2a$) pozwalają oszczędzić mnóstwo czasu przy kwadratach, trójkątach równobocznych i sześciokątach foremnych.
- W zadaniach z **kołem i okręgiem** najpierw upewnij się, czy masz promień $r$, czy średnicę $d = 2r$.
- W **graniastosłupach** $V = P_p \cdot H$ i $P_c = 2P_p + P_b$, a w **ostrosłupach** $V = \frac{1}{3} P_p \cdot H$ i $P_c = P_p + P_b$.
- Zawsze pilnuj rozróżnienia między **wysokością bryły $H$** (do objętości) a **wysokością ściany bocznej $h_b$** (do pola bocznego ostrosłupa).
