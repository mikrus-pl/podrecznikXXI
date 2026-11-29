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

**Rozwiązanie:**
1. **Wyjmujemy trójkąt ze ściany bocznej:** jego przyprostokątne to $a = 6\ \text{cm}$ i $H$, a przeciwprostokątną jest $d_b = 10\ \text{cm}$. Z twierdzenia Pitagorasa:
   $$H^2 + 6^2 = 10^2 \quad \Rightarrow \quad H^2 = 100 - 36 = 64 \quad \Rightarrow \quad H = 8\ \text{cm}.$$
2. **Pole podstawy (trójkąt równoboczny):**
   $$P_p = \frac{6^2\sqrt{3}}{4} = 9\sqrt{3}\ \text{cm}^2.$$
3. **Objętość:**
   $$V = P_p \cdot H = 9\sqrt{3} \cdot 8 = 72\sqrt{3}\ \text{cm}^3.$$
4. **Pole powierzchni całkowitej:**
   $$P_c = 2 \cdot 9\sqrt{3} + 3 \cdot 6 \cdot 8 = (18\sqrt{3} + 144)\ \text{cm}^2.$$

### Warsztat 2 – przekątna bryły pod kątem 60°

**Zadanie:** Przekątna graniastosłupa prawidłowego czworokątnego ma długość $D = 12\ \text{cm}$ i jest nachylona do płaszczyzny podstawy pod kątem $60^\circ$. Oblicz objętość tego graniastosłupa.

**Rozwiązanie:**
1. **Wyjmujemy pionowy trójkąt z wnętrza bryły:** ma kąty $60^\circ$ (przy $d_p$), $90^\circ$ oraz $30^\circ$ (u góry, naprzeciw $d_p$). Przeciwprostokątna to $D = 12\ \text{cm}$.
2. **Korzystamy z trójkąta 30°–60°–90°:** skoro $2x = 12\ \text{cm}$, to $x = 6\ \text{cm}$. Stąd od razu:
   - przekątna podstawy (naprzeciw $30^\circ$): $d_p = 6\ \text{cm}$,
   - wysokość bryły (naprzeciw $60^\circ$): $H = 6\sqrt{3}\ \text{cm}$.
3. **Pole kwadratowej podstawy – sprytny skrót!** Ponieważ kwadrat jest rombem o równych przekątnych, nie trzeba nawet szukać jego boku $a$:
   $$P_p = \frac{d_p^2}{2} = \frac{6^2}{2} = \frac{36}{2} = 18\ \text{cm}^2.$$
   *(Dla sprawdzenia: bok kwadratu to $a = \frac{6}{\sqrt{2}} = 3\sqrt{2}\ \text{cm}$, więc $a^2 = (3\sqrt{2})^2 = 9 \cdot 2 = 18\ \text{cm}^2$ – wynik identyczny!)*
4. **Objętość:**
   $$V = P_p \cdot H = 18 \cdot 6\sqrt{3} = 108\sqrt{3}\ \text{cm}^3.$$

```callout
kind: wskazowka
title: Sprytny wzór na pole kwadratu z przekątnej!
text: 'Jeśli znasz przekątną kwadratowej podstawy $d_p$, a w zadaniu pytają tylko o **objętość** graniastosłupa prawidłowego czworokątnego, policz od razu **$P_p = \frac{d_p^2}{2}$**. Oszczędzasz ułamki z pierwiastkami w mianowniku i unikasz błędów rachunkowych!'
```

### Warsztat 3 – przekątna bryły pod kątem 45°

**Zadanie:** Krawędź podstawy graniastosłupa prawidłowego czworokątnego wynosi $a = 5\ \text{cm}$, a przekątna bryły tworzy z płaszczyzną podstawy kąt $45^\circ$. Oblicz $V$ i $P_c$ bryły.

**Rozwiązanie:**
1. **Przekątna kwadratowej podstawy:** $d_p = a\sqrt{2} = 5\sqrt{2}\ \text{cm}$.
2. **Pionowy trójkąt z kątem $45^\circ$:** to trójkąt prostokątny równoramienny ($45^\circ, 45^\circ, 90^\circ$), więc przyprostokątne są równe! Zatem wysokość bryły wynosi dokładnie tyle samo co przekątna podłogi:
   $$H = d_p = 5\sqrt{2}\ \text{cm}.$$
   *(Dodatkowo przekątna bryły to $D = d_p\sqrt{2} = 5\sqrt{2} \cdot \sqrt{2} = 10\ \text{cm}$.)*
3. **Pole podstawy:** $P_p = 5^2 = 25\ \text{cm}^2$.
4. **Objętość:** $V = 25 \cdot 5\sqrt{2} = 125\sqrt{2}\ \text{cm}^3$.
5. **Pole całkowite:** $P_c = 2 \cdot 25 + 4 \cdot 5 \cdot 5\sqrt{2} = (50 + 100\sqrt{2})\ \text{cm}^2$.

### Warsztat 4 – najdłuższa przekątna graniastosłupa sześciokątnego i kąt 30°

**Zadanie:** Najdłuższa przekątna graniastosłupa prawidłowego sześciokątnego ma długość $D = 16\ \text{cm}$ i jest nachylona do płaszczyzny podstawy pod kątem $30^\circ$. Oblicz wysokość $H$, krawędź podstawy $a$ oraz objętość $V$ bryły.

**Rozwiązanie:**
1. **Trójkąt $30^\circ, 60^\circ, 90^\circ$ wewnątrz bryły:** przeciwprostokątna to $D = 16\ \text{cm} = 2x$, więc $x = 8\ \text{cm}$.
   - Naprzeciw $30^\circ$ leży wysokość bryły: **$H = 8\ \text{cm}$**.
   - Naprzeciw $60^\circ$ leży dłuższa przekątna sześciokąta foremnego: $d_{\text{dł}} = 8\sqrt{3}\ \text{cm}$.
2. **Krawędź podstawy $a$:** w sześciokącie foremnym najdłuższa przekątna równa się $2a$, więc:
   $$2a = 8\sqrt{3} \quad \Rightarrow \quad a = 4\sqrt{3}\ \text{cm}.$$
3. **Pole podstawy i objętość:**
   $$P_p = 6 \cdot \frac{(4\sqrt{3})^2 \sqrt{3}}{4} = 6 \cdot \frac{48\sqrt{3}}{4} = 6 \cdot 12\sqrt{3} = 72\sqrt{3}\ \text{cm}^2,$$
   $$V = 72\sqrt{3} \cdot 8 = 576\sqrt{3}\ \text{cm}^3.$$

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
answer: |
  1. W trójkącie prostokątnym na ścianie bocznej mamy przeciwprostokątną $d_b = 10\ \text{cm} = 2x$, stąd $x = 5\ \text{cm}$.
  2. Naprzeciw kąta $30^\circ$ leży krawędź podstawy: $a = 5\ \text{cm}$.
  3. Naprzeciw kąta $60^\circ$ leży wysokość bryły: $H = 5\sqrt{3}\ \text{cm}$.
  4. Pole podstawy: $P_p = 5^2 = 25\ \text{cm}^2$.
  5. Objętość: $V = 25 \cdot 5\sqrt{3} = \mathbf{125\sqrt{3}\ \text{cm}^3}$.
```

```reveal
title: Zadanie 2 – przekątna bryły i wysokość (Pitagoras + sprytny skrót)
prompt: 'W graniastosłupie prawidłowym czworokątnym przekątna bryły ma długość $D = 10\ \text{cm}$, a wysokość bryły wynosi $H = 8\ \text{cm}$. Oblicz objętość tej bryły.'
hint: 'Z twierdzenia Pitagorasa policz najpierw przekątną kwadratowej podstawy $d_p$, a potem pole kwadratu $P_p = \frac{d_p^2}{2}$.'
answer: |
  1. W pionowym trójkącie prostokątnym wewnątrz bryły: $d_p^2 + 8^2 = 10^2 \Rightarrow d_p^2 = 100 - 64 = 36 \Rightarrow d_p = 6\ \text{cm}$.
  2. Pole kwadratowej podstawy: $P_p = \frac{d_p^2}{2} = \frac{36}{2} = 18\ \text{cm}^2$.
  3. Objętość graniastosłupa: $V = 18 \cdot 8 = \mathbf{144\ \text{cm}^3}$.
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
    explanation: 'Przekątna kwadratowej podstawy ma długość $d_p = 6\sqrt{2}\ \text{cm}$. Przy kącie $45^\circ$ trójkąt jest równoramienny, więc $H = d_p = 6\sqrt{2}\ \text{cm}$.'
  - question: 'W graniastosłupie prawidłowym trójkątnym krawędź podstawy ma 5 cm, a przekątna ściany bocznej 13 cm. Objętość tego graniastosłupa wynosi:'
    options:
      - text: '$75\sqrt{3}\ \text{cm}^3$'
        correct: true
      - text: '$300\sqrt{3}\ \text{cm}^3$'
        feedback: 'Zapomniano o dzieleniu przez 4 we wzorze na pole trójkąta równobocznego $P_p = \frac{a^2\sqrt{3}}{4}$.'
      - text: '$180\ \text{cm}^3$'
        feedback: '$180\ \text{cm}^2$ to pole powierzchni bocznej ($3 \cdot 5 \cdot 12$), a nie objętość.'
      - text: '$150\sqrt{3}\ \text{cm}^3$'
        feedback: 'Sprawdź $P_p$: $\frac{25\sqrt{3}}{4} \cdot 12 = 25\sqrt{3} \cdot 3 = 75\sqrt{3}\ \text{cm}^3$.'
    explanation: 'Z trójki pitagorejskiej $5, 12, 13$ mamy $H = 12\ \text{cm}$. Pole podstawy to $P_p = \frac{25\sqrt{3}}{4}\ \text{cm}^2$, więc $V = \frac{25\sqrt{3}}{4} \cdot 12 = 75\sqrt{3}\ \text{cm}^3$.'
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
