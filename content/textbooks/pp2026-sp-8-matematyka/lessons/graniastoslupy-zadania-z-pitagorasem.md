---
title: "Warsztat: graniastosłupy z Pitagorasem i trójkątami szczególnymi"
requirements: ["kl7-8.3.12", "kl7-8.3.14", "kl7-8.3.4", "kl7-8.3.5"]
minutes: 45
status: szkic
goals:
  - 'wskażesz trójkąt prostokątny z kątem nachylenia przekątnej do płaszczyzny podstawy,'
  - 'wyznaczysz brakujące wymiary graniastosłupa za pomocą twierdzenia Pitagorasa oraz własności trójkątów 30°–60°–90° i 45°–45°–90°,'
  - 'rozwiążesz wielokrokowe zadania egzaminacyjne na pole powierzchni i objętość graniastosłupów.'
keywords: [kąt nachylenia przekątnej do podstawy, trójkąt 30-60-90, trójkąt 45-45-90, twierdzenie Pitagorasa w bryłach, przekątna ściany bocznej, przekątna graniastosłupa]
---

## Gdy zadanie nie podaje wysokości na tacy

W prostych ćwiczeniach dostajesz krawędź podstawy $a$ i wysokość $H$, podstawiasz do wzoru i gotowe. Jednak na egzaminie ósmoklasisty i w zadaniach konkursowych wymiary często są **ukryte**: zamiast wysokości znasz długość przekątnej ściany bocznej albo przekątnej bryły oraz kąt $30^\circ$, $45^\circ$ lub $60^\circ$, pod jakim ta przekątna nachyla się do podłogi.

Takie zadania wcale nie są trudne – kryje się za nimi **jeden prosty nawyk**: zanim zaczniesz liczyć pole lub objętość, „wyjmij” z bryły 3D odpowiedni **płaski trójkąt prostokątny**, przerysuj go z boku na kartce i policz z niego brakujące odcinki!

## Co to znaczy: kąt nachylenia przekątnej do płaszczyzny podstawy?

Wyobraź sobie, że nad przeźroczystym graniastosłupem świeci słońce pionowo z góry. Przekątna bryły $D$ (biegnąca od dolnego rogu do przeciwległego górnego) rzuca wtedy na podłogę wyraźny, prosty cień. Czym jest ten cień? Dokładnie **przekątną podstawy $d_p$**!

**Kąt nachylenia przekątnej bryły do płaszczyzny podstawy** to kąt ostry $\alpha$ między samą przekątną $D$ a jej cieniem na podłodze, czyli $d_p$.

```text
          + (gorny wierzcholek)
         /|
        / |
   D   /  | H (wysokosc bryly)
      /   |
     /    |
    / a   |90*
   +------+
      dp (cien na podlodze = przekatna podstawy)
```

W zależności od danych w zadaniu wyciągamy z graniastosłupa jeden z dwóch trójkątów prostokątnych:
- **Trójkąt na ścianie bocznej:** przyprostokątne to krawędź podstawy $a$ oraz wysokość $H$, a przeciwprostokątną jest **przekątna ściany bocznej $d_b$**.
- **Trójkąt przekrojowy wewnątrz bryły:** przyprostokątne to **przekątna podstawy $d_p$** oraz wysokość $H$, a przeciwprostokątną jest **przekątna bryły $D$**.

```callout
kind: zapamietaj
title: Dwa trójkąty szczególne – szybkie przypomnienie!
text: 'W trójkącie prostokątnym **$45^\circ, 45^\circ, 90^\circ$** przyprostokątne są równe ($x$ i $x$), a przeciwprostokątna wynosi **$x\sqrt{2}$**. W trójkącie prostokątnym **$30^\circ, 60^\circ, 90^\circ$** najkrótszy bok naprzeciw $30^\circ$ ma długość **$x$**, bok naprzeciw $60^\circ$ ma długość **$x\sqrt{3}$**, a przeciwprostokątna wynosi **$2x$**.'
```

Zanim przeczytasz rozwiązania, obejrzyj trójkąty ze wszystkich czterech warsztatów w jednej obracanej bryle.

```scene
model: matematyka/przekroje-graniastoslupa-i-ostroslupa
title: Trójkąty z czterech warsztatów
caption: 'Wymiary z Warsztatów 1–4. Suwak „Patrz z góry” podnosi oko nad bryłę – z góry przekątna bryły pokrywa się ze swoim cieniem. Łuk przy wierzchołku $K$ to kąt nachylenia przekątnej bryły do podstawy.'
height: 480
params: { bryla: graniastoslup, n: 4, a: 5, H: 7.0710678118654755, jedn: cm }
controls:
  - id: trojkat
    label: Trójkąt
    type: choice
    value: '2'
    options:
      - { value: '0', label: brak }
      - { value: '1', label: '1 – na ścianie' }
      - { value: '2', label: '2 – w środku' }
  - { id: obrot, label: Obrót bryły, type: slider, min: -180, max: 180, step: 5, value: 30, unit: '°' }
  - { id: pochyl, label: Patrz z góry, type: slider, min: 0, max: 90, step: 5, value: 20, unit: '°' }
steps:
  - title: Cień przekątnej
    text: 'Warsztat 3: $a = 5\ \text{cm}$. Patrzymy z góry, jak słońce w południe. Przekątna bryły $D$ pokrywa się wtedy ze swoim cieniem – przekątną podstawy $d_p$.'
    state: { n: 4, a: 5, H: 7.0710678118654755, trojkat: '2', pochyl: 85, obrot: 30, szukane: D }
  - title: Kąt nachylenia przy K
    text: 'Opuszczamy oko. Kąt nachylenia przekątnej to kąt przy $K$ między $D$ a $d_p$. Dla $45^\circ$ trójkąt jest równoramienny: $H = d_p = 5\sqrt{2}$, a $D = 10\ \text{cm}$.'
    state: { n: 4, a: 5, H: 7.0710678118654755, trojkat: '2', pochyl: 20, obrot: 30, szukane: D, kat: przekatna }
  - title: Warsztat 1 – trójkąt na ścianie
    text: 'Graniastosłup trójkątny: $a = 6\ \text{cm}$, przekątna ściany bocznej $10\ \text{cm}$. Szukamy przyprostokątnej $H$, więc **odejmujemy** kwadraty: $H^2 = 100 - 36 = 64$, $H = 8\ \text{cm}$.'
    state: { n: 3, a: 6, H: 8, trojkat: '1', pochyl: 20, obrot: 25, szukane: H }
  - title: Warsztat 1 – objętość
    text: 'Mając $H$, liczymy objętość: $V = P_p \cdot H = 9\sqrt{3} \cdot 8 = 72\sqrt{3}\ \text{cm}^3$.'
    state: { n: 3, a: 6, H: 8, trojkat: '0', licz: objetosc, pochyl: 20, obrot: 25 }
  - title: Warsztat 2 – kąt 60°
    text: 'Przekątna $D = 12\ \text{cm}$, kąt $60^\circ$ przy $K$. Z trójkąta $30^\circ$–$60^\circ$–$90^\circ$: $d_p = 6$ (naprzeciw $30^\circ$) i $H = 6\sqrt{3}$. Pitagoras obok to potwierdza.'
    state: { n: 4, a: 4.242640687119285, H: 10.392304845413264, trojkat: '2', pochyl: 20, obrot: -30, szukane: H, kat: przekatna }
  - title: Warsztat 4 – sześciokąt i 30°
    text: 'Najdłuższa przekątna $D = 16\ \text{cm}$, kąt $30^\circ$. Naprzeciw $30^\circ$ leży $H = 8$, naprzeciw $60^\circ$ – przekątna podstawy $8\sqrt{3} = 2a$, więc $a = 4\sqrt{3}\ \text{cm}$.'
    state: { n: 6, a: 6.928203230275509, H: 8, trojkat: '2', pochyl: 20, obrot: -15, szukane: D, kat: przekatna }
  - title: Twoja kolej
    text: 'Przełączaj trójkąty i obracaj bryłę z Warsztatu 4. Policz w pamięci przekątną ściany bocznej, a potem porównaj z rachunkiem.'
    state: { n: 6, a: 6.928203230275509, H: 8, trojkat: '0', pochyl: 20, obrot: -15 }
parts:
  - id: trojkat
    name: Trójkąt prostokątny
    text: 'Wyjęty z bryły i narysowany obok „na płasko”. Z dwóch znanych boków liczysz trzeci.'
  - id: przekatna-bryly
    name: Przekątna bryły D
    text: 'Przeciwprostokątna trójkąta 2. Kąt między nią a przekątną podstawy to kąt nachylenia przekątnej do podstawy.'
  - id: kat
    name: Kąt nachylenia przekątnej
    text: 'Kąt między przekątną bryły $D$ a jej cieniem – przekątną podstawy $d_p$. W warsztatach ma $45^\circ$, $60^\circ$ albo $30^\circ$.'
  - id: przekatna-podstawy
    name: Przekątna podstawy
    text: 'Cień przekątnej bryły na podstawie. W kwadracie $a\sqrt{2}$, w sześciokącie foremnym najdłuższa – $2a$.'
  - id: przekatna-sciany
    name: Przekątna ściany bocznej
    text: 'Przeciwprostokątna trójkąta 1 – leży na ścianie bocznej razem z $a$ i $H$.'
  - id: krawedz-podstawy
    name: Krawędź podstawy a
    text: 'Bok podstawy – pozioma przyprostokątna trójkąta 1.'
  - id: wysokosc
    name: Wysokość H
    text: 'Pionowa przyprostokątna obu trójkątów – przy niej jest kąt prosty.'
  - id: obliczenia
    name: Rachunek
    text: 'Twierdzenie Pitagorasa na liczbach z warsztatu – potwierdza wynik z trójkątów szczególnych.'
```

## Cztery wzorcowe zadania egzaminacyjne

### Warsztat 1 – przekątna ściany bocznej i Pitagoras

**Zadanie:** W graniastosłupie prawidłowym trójkątnym krawędź podstawy ma długość $a = 6\ \text{cm}$, a przekątna ściany bocznej wynosi $d_b = 10\ \text{cm}$. Oblicz objętość i pole powierzchni całkowitej tej bryły.

```derivation
title: 'Rozwiązanie – Warsztat 1'
intro: 'Dane: graniastosłup prawidłowy trójkątny, krawędź podstawy $a = 6\ \text{cm}$, przekątna ściany bocznej $d_b = 10\ \text{cm}$. Szukane: $V$ i $P_c$ – a do obu potrzebna jest wysokość $H$.'
parts:
  - label: 'a) wysokość bryły $H$'
    task: 'H^2 + a^2 = d_b^2'
    idea: 'Ściana boczna graniastosłupa prostego to prostokąt $a \times H$ – krawędź boczna stoi pionowo, prostopadle do krawędzi podstawy. Przekątna tnie go na dwa trójkąty prostokątne: przyprostokątne to $a$ i $H$, a przeciwprostokątna (naprzeciw kąta prostego) to przekątna $d_b$.'
    steps:
      - eq: 'H^2 + 6^2 = 10^2'
        op: 'Liczymy kwadraty: $6^2 = 36$, $10^2 = 100$'
      - eq: 'H^2 + 36 = 100'
        op: 'Odejmujemy $36$ od obu stron'
        why: 'Szukamy przyprostokątnej, więc od kwadratu przeciwprostokątnej odejmujemy kwadrat drugiej przyprostokątnej – jak na wadze, po $36$ z obu stron.'
      - eq: 'H^2 = 100 - 36 = 64'
        op: 'Wyciągamy pierwiastek kwadratowy'
        why: '$8 \cdot 8 = 64$, a wysokość jest dodatnia.'
      - eq: 'H = \sqrt{64}'
    final: 'H = 8\ \text{cm}'
  - label: 'b) objętość'
    task: 'V = P_p \cdot H'
    idea: 'Objętość graniastosłupa to pole podstawy razy wysokość: bryłę można pokroić na $H$ warstw grubości $1\ \text{cm}$, a każda ma objętość $P_p \cdot 1\ \text{cm}$. Podstawa to trójkąt równoboczny, a jego pole to $P_p = \frac{a^2\sqrt{3}}{4}$ – połowa iloczynu boku $a$ i wysokości trójkąta $\frac{a\sqrt{3}}{2}$.'
    steps:
      - eq: 'P_p = \frac{6^2\sqrt{3}}{4} = \frac{36\sqrt{3}}{4}'
        op: 'Skracamy: $36 : 4 = 9$'
      - eq: 'P_p = 9\sqrt{3}\ \text{cm}^2'
        op: 'Mnożymy pole podstawy przez wysokość $H = 8\ \text{cm}$'
        why: 'Mnożymy same liczby: $9 \cdot 8 = 72$, a $\sqrt{3}$ zostaje jako czynnik. Jednostki: $\text{cm}^2 \cdot \text{cm} = \text{cm}^3$ – pole razy długość daje objętość.'
      - eq: 'V = 9\sqrt{3} \cdot 8'
    final: 'V = 72\sqrt{3}\ \text{cm}^3'
  - label: 'c) pole powierzchni całkowitej'
    task: 'P_c = 2 \cdot P_p + 3 \cdot a \cdot H'
    idea: 'Siatka graniastosłupa trójkątnego to $2$ jednakowe podstawy (trójkąty o polu $9\sqrt{3}\ \text{cm}^2$) i $3$ jednakowe ściany boczne – prostokąty $6\ \text{cm} \times 8\ \text{cm}$.'
    steps:
      - eq: 'P_c = 2 \cdot 9\sqrt{3} + 3 \cdot 6 \cdot 8'
        op: 'Wykonujemy mnożenia'
        why: '$18\sqrt{3}$ i $144$ to jak wyrazy niepodobne – liczby z pierwiastkiem nie łączymy ze zwykłą liczbą. Sumę bierzemy w nawias, żeby jednostka dotyczyła całości.'
      - eq: 'P_c = 18\sqrt{3} + 144'
    final: 'P_c = (18\sqrt{3} + 144)\ \text{cm}^2'
```

### Warsztat 2 – przekątna bryły pod kątem 60°

**Zadanie:** Przekątna graniastosłupa prawidłowego czworokątnego ma długość $D = 12\ \text{cm}$ i jest nachylona do płaszczyzny podstawy pod kątem $60^\circ$. Oblicz objętość tego graniastosłupa.

```derivation
title: 'Rozwiązanie – Warsztat 2'
intro: 'Dane: graniastosłup prawidłowy czworokątny, przekątna bryły $D = 12\ \text{cm}$ nachylona do płaszczyzny podstawy pod kątem $60^\circ$. Szukane: $V$.'
task: 'V = P_p \cdot H'
idea: 'Wyjmujemy z bryły pionowy trójkąt: przekątna podstawy $d_p$, wysokość $H$ i przekątna bryły $D$. Wysokość jest prostopadła do podstawy, więc kąt prosty leży między $d_p$ i $H$, a $D$ – naprzeciw niego – jest przeciwprostokątną. Kąty to $60^\circ$ przy podstawie, $90^\circ$ i $180^\circ - 90^\circ - 60^\circ = 30^\circ$ u góry: trójkąt $30^\circ$–$60^\circ$–$90^\circ$.'
steps:
  - text: 'Taki trójkąt to połowa trójkąta równobocznego, więc przeciwprostokątna jest dwa razy dłuższa od boku $x$ leżącego naprzeciw $30^\circ$:'
    eq: '2x = 12\ \text{cm}'
    op: 'Dzielimy obie strony przez $2$'
  - eq: 'x = 6\ \text{cm}'
    op: 'Odczytujemy $d_p$ i $H$'
    why: 'Kąt $30^\circ$ jest u góry, więc naprzeciw niego leży przekątna podstawy: $d_p = x$. Naprzeciw $60^\circ$ leży wysokość bryły: $H = x\sqrt{3}$.'
  - eq: 'd_p = 6\ \text{cm}, \qquad H = 6\sqrt{3}\ \text{cm}'
    op: 'Pole kwadratu liczymy wprost z przekątnej: $P_p = \frac{d_p^2}{2}$'
    why: 'Kwadrat to romb o równych przekątnych, a pole rombu to połowa iloczynu przekątnych: $\frac{d_p \cdot d_p}{2}$. Nie musimy szukać boku $a$.'
  - eq: 'P_p = \frac{6^2}{2} = \frac{36}{2} = 18\ \text{cm}^2'
    note: 'Sprawdzenie: bok kwadratu to $a = \frac{6}{\sqrt{2}} = 3\sqrt{2}\ \text{cm}$, a $a^2 = 9 \cdot 2 = 18\ \text{cm}^2$ – tyle samo.'
    op: 'Mnożymy pole podstawy przez wysokość'
    why: 'Objętość graniastosłupa to pole podstawy razy wysokość – tyle warstw o polu $P_p$ i grubości $1\ \text{cm}$, ile centymetrów ma wysokość.'
  - eq: 'V = 18 \cdot 6\sqrt{3}'
final: 'V = 108\sqrt{3}\ \text{cm}^3'
```

```callout
kind: wskazowka
title: Sprytny wzór na pole kwadratu z przekątnej!
text: 'Jeśli znasz przekątną kwadratowej podstawy $d_p$, a w zadaniu pytają tylko o **objętość** graniastosłupa prawidłowego czworokątnego, policz od razu **$P_p = \frac{d_p^2}{2}$**. Oszczędzasz ułamki z pierwiastkami w mianowniku i unikasz błędów rachunkowych!'
```

### Warsztat 3 – przekątna bryły pod kątem 45°

**Zadanie:** Krawędź podstawy graniastosłupa prawidłowego czworokątnego wynosi $a = 5\ \text{cm}$, a przekątna bryły tworzy z płaszczyzną podstawy kąt $45^\circ$. Oblicz $V$ i $P_c$ bryły.

```derivation
title: 'Rozwiązanie – Warsztat 3'
intro: 'Dane: graniastosłup prawidłowy czworokątny, krawędź podstawy $a = 5\ \text{cm}$, przekątna bryły nachylona do podstawy pod kątem $45^\circ$. Szukane: $V$ i $P_c$ – a do obu potrzebna jest wysokość $H$.'
parts:
  - label: 'a) wysokość bryły $H$'
    task: 'H = d_p'
    idea: 'Pionowy trójkąt w środku bryły ma przyprostokątne $d_p$ (przekątna podstawy) i $H$ – kąt prosty jest między nimi, bo wysokość stoi prostopadle do podstawy. Kąt przy podstawie ma $45^\circ$, więc trzeci kąt też ma $180^\circ - 90^\circ - 45^\circ = 45^\circ$: trójkąt jest równoramienny, a jego przyprostokątne są równe.'
    steps:
      - text: 'Przekątna tnie kwadrat na dwa trójkąty prostokątne o przyprostokątnych $a$ i $a$. Z twierdzenia Pitagorasa $d_p^2 = a^2 + a^2 = 2a^2$, więc:'
        eq: 'd_p = a\sqrt{2} = 5\sqrt{2}\ \text{cm}'
        op: 'Przyprostokątne trójkąta $45^\circ$–$45^\circ$–$90^\circ$ są równe'
        why: 'Naprzeciw równych kątów leżą równe boki. Oba kąty ostre mają po $45^\circ$, więc wysokość $H$ ma tę samą długość co $d_p$.'
      - eq: 'H = d_p'
        note: 'Przy okazji: przekątna całej bryły ma długość $D = 5\sqrt{2} \cdot \sqrt{2} = 10\ \text{cm}$.'
    final: 'H = 5\sqrt{2}\ \text{cm}'
  - label: 'b) objętość'
    task: 'V = P_p \cdot H'
    idea: 'Podstawa to kwadrat o boku $5\ \text{cm}$. Objętość graniastosłupa to pole podstawy razy wysokość – tyle warstw o polu $P_p$ i grubości $1\ \text{cm}$, ile centymetrów ma wysokość.'
    steps:
      - eq: 'P_p = 5^2 = 25\ \text{cm}^2'
        op: 'Mnożymy przez wysokość $H = 5\sqrt{2}\ \text{cm}$'
      - eq: 'V = 25 \cdot 5\sqrt{2}'
    final: 'V = 125\sqrt{2}\ \text{cm}^3'
  - label: 'c) pole powierzchni całkowitej'
    task: 'P_c = 2 \cdot P_p + 4 \cdot a \cdot H'
    idea: 'Siatka to $2$ kwadratowe podstawy o polu $25\ \text{cm}^2$ i $4$ jednakowe ściany boczne – prostokąty $a \times H = 5\ \text{cm} \times 5\sqrt{2}\ \text{cm}$.'
    steps:
      - eq: 'P_c = 2 \cdot 25 + 4 \cdot 5 \cdot 5\sqrt{2}'
        op: 'Wykonujemy mnożenia'
        why: '$50$ i $100\sqrt{2}$ to jak wyrazy niepodobne – nie łączymy ich w jedną liczbę. Sumę bierzemy w nawias, żeby jednostka dotyczyła całości.'
      - eq: 'P_c = 50 + 100\sqrt{2}'
    final: 'P_c = (50 + 100\sqrt{2})\ \text{cm}^2'
```

### Warsztat 4 – najdłuższa przekątna graniastosłupa sześciokątnego i kąt 30°

**Zadanie:** Najdłuższa przekątna graniastosłupa prawidłowego sześciokątnego ma długość $D = 16\ \text{cm}$ i jest nachylona do płaszczyzny podstawy pod kątem $30^\circ$. Oblicz wysokość $H$, krawędź podstawy $a$ oraz objętość $V$ bryły.

```derivation
title: 'Rozwiązanie – Warsztat 4'
intro: 'Dane: graniastosłup prawidłowy sześciokątny, najdłuższa przekątna bryły $D = 16\ \text{cm}$ nachylona do podstawy pod kątem $30^\circ$. Szukane: $H$, $a$ i $V$.'
parts:
  - label: 'a) wysokość $H$'
    task: 'D = 2x'
    idea: 'Pionowy trójkąt w środku bryły tworzą: najdłuższa przekątna podstawy $d_{\text{dł}}$, wysokość $H$ i przekątna bryły $D$. Kąt prosty jest między $d_{\text{dł}}$ i $H$, więc $D$ jest przeciwprostokątną. Kąt przy podstawie ma $30^\circ$, trzeci – $60^\circ$: to trójkąt $30^\circ$–$60^\circ$–$90^\circ$.'
    steps:
      - text: 'Taki trójkąt to połowa trójkąta równobocznego, więc przeciwprostokątna jest dwa razy dłuższa od boku $x$ naprzeciw $30^\circ$:'
        eq: '2x = 16\ \text{cm}'
        op: 'Dzielimy obie strony przez $2$'
      - eq: 'x = 8\ \text{cm}'
        op: 'Odczytujemy boki trójkąta'
        why: 'Kąt $30^\circ$ jest przy podstawie, więc naprzeciw niego – pionowo – leży wysokość: $H = x$. Naprzeciw kąta $60^\circ$ (u góry) leży przekątna podstawy: $d_{\text{dł}} = x\sqrt{3}$.'
      - eq: 'H = 8\ \text{cm}, \qquad d_{\text{dł}} = 8\sqrt{3}\ \text{cm}'
    final: 'H = 8\ \text{cm}'
  - label: 'b) krawędź podstawy $a$'
    task: 'd_{\text{dł}} = 2a'
    idea: 'Sześciokąt foremny składa się z $6$ trójkątów równobocznych o boku $a$, które stykają się w środku. Najdłuższa przekątna przechodzi przez środek i składa się z dwóch boków takich trójkątów – ma długość $2a$.'
    steps:
      - eq: '2a = 8\sqrt{3}'
        op: 'Dzielimy obie strony przez $2$'
      - eq: 'a = 8\sqrt{3} : 2'
    final: 'a = 4\sqrt{3}\ \text{cm}'
  - label: 'c) objętość'
    task: 'V = P_p \cdot H'
    idea: 'Pole sześciokąta foremnego to $6$ pól trójkątów równobocznych o boku $a$, a każdy ma pole $\frac{a^2\sqrt{3}}{4}$. Potem mnożymy pole podstawy przez wysokość $H = 8\ \text{cm}$.'
    steps:
      - eq: 'P_p = 6 \cdot \frac{(4\sqrt{3})^2 \cdot \sqrt{3}}{4}'
        op: 'Liczymy $(4\sqrt{3})^2 = 4^2 \cdot (\sqrt{3})^2 = 16 \cdot 3 = 48$'
        why: 'Kwadrat iloczynu to iloczyn kwadratów: każdy czynnik podnosimy do kwadratu osobno. A $(\sqrt{3})^2 = \sqrt{3} \cdot \sqrt{3} = 3$ – pierwiastek z $3$ to właśnie liczba, która pomnożona przez siebie daje $3$.'
      - eq: 'P_p = 6 \cdot \frac{48\sqrt{3}}{4}'
        op: 'Skracamy: $48 : 4 = 12$'
      - eq: 'P_p = 6 \cdot 12\sqrt{3} = 72\sqrt{3}\ \text{cm}^2'
        op: 'Mnożymy pole podstawy przez wysokość $H = 8\ \text{cm}$'
        why: 'Objętość graniastosłupa to pole podstawy razy wysokość. Mnożymy same liczby: $72 \cdot 8 = 576$, a $\sqrt{3}$ zostaje jako czynnik.'
      - eq: 'V = 72\sqrt{3} \cdot 8'
    final: 'V = 576\sqrt{3}\ \text{cm}^3'
```

## Warsztat samodzielny

```order
task: 'Ułóż w poprawnej kolejności kroki rozwiązania zadania: „Przekątna graniastosłupa prawidłowego czworokątnego ma 10 cm i jest nachylona do podstawy pod kątem 30°. Oblicz objętość bryły.”'
items:
  - 'Narysuj pomocniczy trójkąt prostokątny utworzony przez przekątną bryły D, przekątną podstawy dp i wysokość H.'
  - 'Z własności trójkąta 30°–60°–90° wyznacz H = 5 cm (naprzeciw 30°) oraz dp = 5√3 cm (naprzeciw 60°).'
  - 'Oblicz pole kwadratowej podstawy ze wzoru Pp = dp² / 2 = 75/2 = 37,5 cm².'
  - 'Pomnóż pole podstawy przez wysokość: V = 37,5 · 5 = 187,5 cm³.'
```

```reveal
title: Zadanie 1 – kąt 60° na ścianie bocznej
prompt: 'Przekątna ściany bocznej graniastosłupa prawidłowego czworokątnego ma długość $10\ \text{cm}$ i tworzy z krawędzią podstawy kąt $60^\circ$. Oblicz objętość tego graniastosłupa.'
hint: 'Tutaj trójkąt prostokątny leży płasko na ścianie bocznej! Kąt $60^\circ$ leży przy krawędzi podstawy $a$, więc naprzeciw krawędzi podstawy leży kąt $30^\circ$.'
idea: 'Trójkąt leży płasko na ścianie bocznej – prostokącie $a \times H$. Kąt prosty jest między krawędzią podstawy $a$ a pionową krawędzią $H$, a przekątna ściany $d_b = 10\ \text{cm}$ leży naprzeciw niego. Kąt $60^\circ$ jest przy krawędzi $a$, więc u góry jest $30^\circ$: trójkąt $30^\circ$–$60^\circ$–$90^\circ$.'
steps:
  - text: 'Przeciwprostokątna jest dwa razy dłuższa od boku $x$ naprzeciw $30^\circ$ (trójkąt to połowa równobocznego), więc $2x = 10\ \text{cm}$:'
    eq: 'x = 10 : 2 = 5\ \text{cm}'
    op: 'Odczytujemy $a$ i $H$'
    why: 'Kąt $30^\circ$ jest u góry, więc naprzeciw niego leży krawędź podstawy: $a = x$. Naprzeciw $60^\circ$ leży pionowa krawędź, czyli wysokość bryły: $H = x\sqrt{3}$.'
  - eq: 'a = 5\ \text{cm}, \qquad H = 5\sqrt{3}\ \text{cm}'
    op: 'Pole kwadratowej podstawy o boku $5\ \text{cm}$'
  - eq: 'P_p = 5^2 = 25\ \text{cm}^2'
    op: 'Mnożymy pole podstawy przez wysokość'
    why: 'Objętość graniastosłupa to pole podstawy razy wysokość – tyle warstw o polu $P_p$ i grubości $1\ \text{cm}$, ile centymetrów ma wysokość.'
  - eq: 'V = 25 \cdot 5\sqrt{3}'
final: 'V = 125\sqrt{3}\ \text{cm}^3'
```

```reveal
title: Zadanie 2 – przekątna bryły i wysokość (Pitagoras + sprytny skrót)
prompt: 'W graniastosłupie prawidłowym czworokątnym przekątna bryły ma długość $D = 10\ \text{cm}$, a wysokość bryły wynosi $H = 8\ \text{cm}$. Oblicz objętość tej bryły.'
hint: 'Z twierdzenia Pitagorasa policz najpierw przekątną kwadratowej podstawy $d_p$, a potem pole kwadratu $P_p = \frac{d_p^2}{2}$.'
idea: 'Pionowy trójkąt w środku bryły ma przyprostokątne $d_p$ i $H = 8\ \text{cm}$ (kąt prosty między nimi, bo wysokość jest prostopadła do podstawy) i przeciwprostokątną $D = 10\ \text{cm}$. Z twierdzenia Pitagorasa liczymy $d_p$, z niej pole kwadratowej podstawy, a na końcu objętość.'
steps:
  - eq: 'd_p^2 + 8^2 = 10^2'
    op: 'Liczymy kwadraty: $8^2 = 64$, $10^2 = 100$'
  - eq: 'd_p^2 + 64 = 100'
    op: 'Odejmujemy $64$ od obu stron'
    why: 'Szukamy przyprostokątnej, więc od kwadratu przeciwprostokątnej odejmujemy kwadrat drugiej przyprostokątnej.'
  - eq: 'd_p^2 = 100 - 64 = 36'
    op: 'Wyciągamy pierwiastek ($d_p > 0$)'
  - eq: 'd_p = 6\ \text{cm}'
    op: 'Pole kwadratu liczymy z przekątnej: $P_p = \frac{d_p^2}{2}$'
    why: 'Kwadrat to romb o równych przekątnych, a pole rombu to połowa iloczynu przekątnych: $\frac{d_p \cdot d_p}{2}$. Boku $a$ nie trzeba szukać – wystarczyłoby nawet samo $d_p^2 = 36$.'
  - eq: 'P_p = \frac{36}{2} = 18\ \text{cm}^2'
    op: 'Mnożymy pole podstawy przez wysokość $H = 8\ \text{cm}$'
    why: 'Objętość graniastosłupa to pole podstawy razy wysokość; $\text{cm}^2 \cdot \text{cm} = \text{cm}^3$.'
  - eq: 'V = 18 \cdot 8'
final: 'V = 144\ \text{cm}^3'
```

## Sprawdź się

```quiz
title: 'Quiz: Pitagoras i trójkąty szczególne w graniastosłupach'
questions:
  - question: 'Przekątna graniastosłupa prawidłowego czworokątnego ma długość 14 cm i tworzy z płaszczyzną podstawy kąt 30°. Jaką wysokość H ma ten graniastosłup?'
    options:
      - text: '$7\ \text{cm}$'
        correct: true
      - text: '$7\sqrt{3}\ \text{cm}$'
        feedback: '$7\sqrt{3}\ \text{cm}$ to przekątna podstawy (leży przy kącie 30°, czyli naprzeciw 60°), a nie wysokość!'
      - text: '$7\sqrt{2}\ \text{cm}$'
        feedback: 'Czynnik $\sqrt{2}$ występuje w trójkącie 45°–45°–90°, a tutaj mamy kąt 30°.'
      - text: '$28\ \text{cm}$'
        feedback: 'Wysokość jest przyprostokątną, więc musi być krótsza od przekątnej bryły (14 cm).'
    explanation: 'Wysokość $H$ leży naprzeciw kąta $30^\circ$, więc jest równa połowie przeciwprostokątnej: $H = 14 : 2 = 7\ \text{cm}$.'
  - question: 'Krawędź podstawy graniastosłupa prawidłowego czworokątnego wynosi 6 cm, a przekątna bryły jest nachylona do podstawy pod kątem 45°. Jaką długość ma wysokość H tego graniastosłupa?'
    options:
      - text: '$6\sqrt{2}\ \text{cm}$'
        correct: true
      - text: '$6\ \text{cm}$'
        feedback: '$H = 6\ \text{cm}$ byłoby wtedy, gdyby kąt 45° dotyczył przekątnej ściany bocznej, a nie przekątnej bryły!'
      - text: '$12\ \text{cm}$'
        feedback: '12 cm to długość samej przekątnej bryły ($6\sqrt{2} \cdot \sqrt{2} = 12$), a nie wysokości.'
      - text: '$6\sqrt{3}\ \text{cm}$'
        feedback: 'Sprawdź kształt trójkąta: dla kąta 45° przyprostokątne są równe, więc $H = d_p = 6\sqrt{2}\ \text{cm}$.'
    explanation: |
      Przekątna kwadratowej podstawy ma długość:

      $$
      d_p = 6\sqrt{2}\ \text{cm}
      $$

      Przy kącie $45^\circ$ pionowy trójkąt jest równoramienny, więc wysokość równa się przekątnej podstawy:

      $$
      H = d_p = 6\sqrt{2}\ \text{cm}
      $$
  - question: 'W graniastosłupie prawidłowym trójkątnym krawędź podstawy ma 5 cm, a przekątna ściany bocznej 13 cm. Objętość tego graniastosłupa wynosi:'
    options:
      - text: '$75\sqrt{3}\ \text{cm}^3$'
        correct: true
      - text: '$300\sqrt{3}\ \text{cm}^3$'
        feedback: 'Zapomniano o dzieleniu przez 4 we wzorze na pole trójkąta równobocznego $P_p = \frac{a^2\sqrt{3}}{4}$.'
      - text: '$180\ \text{cm}^3$'
        feedback: '$180\ \text{cm}^2$ to pole powierzchni bocznej ($3 \cdot 5 \cdot 12$), a nie objętość.'
      - text: '$150\sqrt{3}\ \text{cm}^3$'
        feedback: 'Po skróceniu $12 : 4 = 3$ dostajemy $25\sqrt{3} \cdot 3 = 75\sqrt{3}\ \text{cm}^3$.'
    explanation: |
      Z trójki pitagorejskiej $5, 12, 13$ mamy wysokość $H = 12\ \text{cm}$. Pole podstawy (trójkąta równobocznego) wynosi:

      $$
      P_p = \frac{5^2\sqrt{3}}{4} = \frac{25\sqrt{3}}{4}\ \text{cm}^2
      $$

      Obliczamy objętość (skracając $12 : 4 = 3$):

      $$
      V = \frac{25\sqrt{3}}{4} \cdot 12 = 75\sqrt{3}\ \text{cm}^3
      $$
  - question: 'Kąt nachylenia przekątnej bryły do płaszczyzny podstawy to kąt między przekątną bryły a:'
    options:
      - text: 'przekątną podstawy (jej rzutem na podstawę)'
        correct: true
      - text: 'krawędzią boczną graniastosłupa'
        feedback: 'Kąt z krawędzią boczną dopełnia kąt nachylenia do podstawy do 90°.'
      - text: 'krawędzią podstawy'
        feedback: 'Przekątna bryły i krawędź podstawy nie tworzą pionowego trójkąta prostokątnego z wysokością $H$.'
      - text: 'przekątną ściany bocznej'
        feedback: 'Przekątna ściany bocznej nie leży w płaszczyźnie podstawy.'
    explanation: 'Kąt nachylenia prostej (przekątnej bryły) do płaszczyzny (podstawy) to zawsze kąt między tą prostą a jej prostopadłym rzutem („cieniem”) na tę płaszczyznę – czyli przekątną podstawy.'
  - question: 'Przekątna ściany bocznej graniastosłupa prawidłowego czworokątnego ma długość $8\sqrt{2}\ \text{cm}$ i tworzy z krawędzią podstawy kąt 45°. Jakim szczególnym graniastosłupem jest ta bryła?'
    options:
      - text: 'Sześcianem o krawędzi 8 cm'
        correct: true
      - text: 'Graniastosłupem o krawędzi podstawy 8 cm i wysokości $8\sqrt{2}\ \text{cm}$'
        feedback: 'Przekątna ściany to przeciwprostokątna ($8\sqrt{2}$), więc oba boki ściany muszą być równe 8 cm.'
      - text: 'Graniastosłupem o krawędzi podstawy 4 cm i wysokości 8 cm'
        feedback: 'Dla kąta 45° oba boki prostokątnej ściany bocznej są równe!'
      - text: 'Prostopadłościanem, który nie jest prawidłowy'
        feedback: 'W treści podano wprost, że to graniastosłup prawidłowy czworokątny.'
    explanation: 'Ściana boczna z przekątną nachyloną pod kątem $45^\circ$ jest kwadratem o boku $8\ \text{cm}$! Skoro podstawa też jest kwadratem o boku $8\ \text{cm}$, cała bryła jest sześcianem.'
```

## Podsumowanie

- Zawsze zaczynaj zadanie z przekątną lub kątem od **wyjęcia z bryły płaskiego trójkąta prostokątnego** i przerysowania go na boku.
- **Przekątna ściany bocznej $d_b$** tworzy trójkąt prostokątny z krawędzią podstawy $a$ i wysokością $H$.
- **Przekątna bryły $D$** tworzy trójkąt prostokątny z **przekątną podstawy $d_p$** i wysokością $H$; kąt między $D$ a $d_p$ to kąt nachylenia przekątnej bryły do płaszczyzny podstawy.
- W zadaniach z kątami $30^\circ, 45^\circ, 60^\circ$ natychmiast stosuj zależności boków trójkątów 30°–60°–90° ($x, x\sqrt{3}, 2x$) oraz 45°–45°–90° ($x, x, x\sqrt{2}$).
- Gdy znasz przekątną kwadratowej podstawy $d_p$, błyskawicznie obliczysz pole podstawy wzorem **$P_p = \frac{d_p^2}{2}$**.
