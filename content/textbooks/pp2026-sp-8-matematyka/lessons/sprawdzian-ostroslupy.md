---
title: "Sprawdzian: ostrosłupy"
requirements: ["kl7-8.3.12", "kl7-8.3.13", "kl7-8.3.14"]
minutes: 45
status: szkic
goals:
  - 'sprawdzisz znajomość budowy ostrosłupów prawidłowych i relacji między ich wysokościami,'
  - 'zweryfikujesz umiejętność stosowania twierdzenia Pitagorasa i trójkątów szczególnych wewnątrz ostrosłupa,'
  - 'rozwiążesz zadania zamknięte i otwarte na pole powierzchni całkowitej i objętość ostrosłupów prawidłowych.'
keywords: [sprawdzian ostrosłupy, ostrosłup prawidłowy, czworościan foremny, pole powierzchni ostrosłupa, objętość ostrosłupa, samoocena]
---

## Jak pracować ze sprawdzianem?

Ten sprawdzian podsumowuje cały rozdział o ostrosłupach prawidłowych. Składa się z **8 zadań testowych** (po 1 punkcie) oraz **3 zadań otwartych** (po 3 punkty) – łącznie możesz zdobyć **17 punktów**.

```callout
kind: wskazowka
title: Zasady pracy ze sprawdzianem
text: 'Przygotuj kartkę w kratkę, ołówek i linijkę. Na samodzielne rozwiązanie obu części przeznacz **35–40 minut**. W zadaniach otwartych rób pomocnicze rysunki wyjętych trójkątów prostokątnych i zapisuj pełne obliczenia wraz z jednostkami, zanim odsłonisz rozwiązania wzorcowe.'
```

## Część I – zadania testowe (8 zadań, po 1 pkt)

W zadaniach 1–7 dokładnie jedna odpowiedź jest poprawna, a w zadaniu 8 należy zaznaczyć wszystkie zdania prawdziwe.

```quiz
title: 'Sprawdzian: część testowa (8 zadań)'
questions:
  - question: 'Zadanie 1. Ile krawędzi i ile wszystkich ścian ma ostrosłup prawidłowy sześciokątny?'
    options:
      - text: '12 krawędzi i 7 ścian'
        correct: true
      - text: '18 krawędzi i 8 ścian'
        feedback: 'To liczby dla graniastosłupa sześciokątnego, a nie ostrosłupa.'
      - text: '12 krawędzi i 6 ścian'
        feedback: '6 to tylko liczba ścian bocznych – trzeba doliczyć 1 podstawę (razem 7 ścian).'
      - text: '6 krawędzi i 7 ścian'
        feedback: '6 krawędzi ma sama podstawa; dochodzi jeszcze 6 krawędzi bocznych (razem 12).'
    explanation: |
      Dla ostrosłupa o podstawie sześciokątnej ($n = 6$) liczba krawędzi wynosi:

      $$
      2n = 2 \cdot 6 = 12
      $$

      Liczba wszystkich ścian (1 podstawa i 6 ścian bocznych):

      $$
      n + 1 = 6 + 1 = 7
      $$
  - question: 'Zadanie 2. W ostrosłupie prawidłowym oznaczono: H – wysokość ostrosłupa, hb – wysokość ściany bocznej, k – krawędź boczna. Która nierówność jest ZAWSZE prawdziwa?'
    options:
      - text: '$H < h_b < k$'
        correct: true
      - text: '$h_b < H < k$'
        feedback: 'Wysokość bryły H spada pionowo i jest zawsze najkrótsza z tych trzech odcinków.'
      - text: '$H < k < h_b$'
        feedback: 'Krawędź boczna k jest przeciwprostokątną na ścianie bocznej, więc musi być dłuższa od hb.'
      - text: '$k < h_b < H$'
        feedback: 'Kolejność jest dokładnie odwrotna: najdłuższa jest krawędź boczna k, a najkrótsza wysokość H.'
    explanation: 'Z dwóch trójkątów prostokątnych wewnątrz i na ścianie ostrosłupa zawsze wynika $H < h_b < k$.'
  - question: 'Zadanie 3. Ostrosłup prawidłowy czworokątny ma krawędź podstawy a = 10 cm i wysokość bryły H = 12 cm. Jaką długość ma wysokość jego ściany bocznej hb?'
    options:
      - text: '$13\ \text{cm}$'
        correct: true
      - text: '$2\sqrt{61}\ \text{cm}$'
        feedback: 'Użyto całej krawędzi podstawy (10 cm) zamiast jej połowy (5 cm)!'
      - text: '$\sqrt{119}\ \text{cm}$'
        feedback: 'Wysokość ściany bocznej hb jest przeciwprostokątną, więc dodajemy kwadraty ($12^2 + 5^2$), a nie odejmujemy.'
      - text: '$17\ \text{cm}$'
        feedback: 'W twierdzeniu Pitagorasa dodajemy kwadraty przyprostokątnych ($144 + 25 = 169$), a pierwiastek z $169$ to $13\ \text{cm}$.'
    explanation: |
      W Trójkącie 1 przyprostokątnymi są $H = 12\ \text{cm}$ i połowa boku $\frac{a}{2} = 5\ \text{cm}$:

      $$
      h_b^2 = 12^2 + 5^2
      $$

      $$
      h_b^2 = 144 + 25 = 169
      $$

      $$
      h_b = 13\ \text{cm}
      $$
  - question: 'Zadanie 4. Pole powierzchni całkowitej czworościanu foremnego o krawędzi a = 4 cm jest równe:'
    options:
      - text: '$16\sqrt{3}\ \text{cm}^2$'
        correct: true
      - text: '$4\sqrt{3}\ \text{cm}^2$'
        feedback: '$4\sqrt{3}\ \text{cm}^2$ to pole tylko JEDNEJ ściany czworościanu foremnego.'
      - text: '$12\sqrt{3}\ \text{cm}^2$'
        feedback: '$12\sqrt{3}\ \text{cm}^2$ to suma pól trzech ścian bocznych – brakuje podstawy.'
      - text: '$64\sqrt{3}\ \text{cm}^2$'
        feedback: 'Jedna ściana ma pole $\frac{4^2\sqrt{3}}{4} = 4\sqrt{3}\ \text{cm}^2$, więc 4 ściany mają $16\sqrt{3}\ \text{cm}^2$.'
    explanation: |
      Czworościan foremny ma $4$ identyczne ściany będące trójkątami równobocznymi:

      $$
      P_c = 4 \cdot \frac{a^2\sqrt{3}}{4} = a^2\sqrt{3}
      $$

      Dla krawędzi $a = 4\ \text{cm}$ otrzymujemy:

      $$
      P_c = 4^2\sqrt{3} = 16\sqrt{3}\ \text{cm}^2
      $$
  - question: 'Zadanie 5. Ostrosłup prawidłowy czworokątny ma krawędź podstawy 6 cm i wysokość bryły 10 cm. Jego objętość wynosi:'
    options:
      - text: '$120\ \text{cm}^3$'
        correct: true
      - text: '$360\ \text{cm}^3$'
        feedback: 'Zapomniano o ułamku $\frac{1}{3}$ we wzorze na objętość ostrosłupa!'
      - text: '$180\ \text{cm}^3$'
        feedback: 'Podzielono przez 2 zamiast przez 3.'
      - text: '$60\ \text{cm}^3$'
        feedback: 'Pole podstawy to $6^2 = 36\ \text{cm}^2$, więc $V = \frac{1}{3} \cdot 36 \cdot 10 = 120\ \text{cm}^3$.'
    explanation: |
      Najpierw obliczamy pole kwadratowej podstawy:

      $$
      P_p = 6^2 = 36\ \text{cm}^2
      $$

      Podstawiamy dane do wzoru na objętość ostrosłupa:

      $$
      V = \frac{1}{3} \cdot 36 \cdot 10
      $$

      $$
      V = 12 \cdot 10 = 120\ \text{cm}^3
      $$
  - question: 'Zadanie 6. Graniastosłup i ostrosłup mają jednakowe podstawy oraz jednakowe wysokości. Objętość graniastosłupa wynosi 90 cm³. Jaką objętość ma ostrosłup?'
    options:
      - text: '$30\ \text{cm}^3$'
        correct: true
      - text: '$45\ \text{cm}^3$'
        feedback: 'Objętość ostrosłupa to jedna trzecia objętości graniastosłupa, a nie połowa!'
      - text: '$270\ \text{cm}^3$'
        feedback: 'Ostrosłup jest 3 razy MNIEJSZY, a nie większy od graniastosłupa o tej samej podstawie i wysokości.'
      - text: '$60\ \text{cm}^3$'
        feedback: 'Dzielimy 90 cm³ przez 3: $90 : 3 = 30\ \text{cm}^3$.'
    explanation: 'Objętość ostrosłupa stanowi dokładnie $\frac{1}{3}$ objętości graniastosłupa: $90 : 3 = 30\ \text{cm}^3$.'
  - question: 'Zadanie 7. Krawędź podstawy ostrosłupa prawidłowego czworokątnego wynosi 8 cm, a ściana boczna jest nachylona do płaszczyzny podstawy pod kątem 45°. Jaką wysokość H ma ten ostrosłup?'
    options:
      - text: '$4\ \text{cm}$'
        correct: true
      - text: '$8\ \text{cm}$'
        feedback: 'W Trójkącie 1 przy podstawie leży połowa boku ($\frac{a}{2} = 4\ \text{cm}$), a nie cały bok $a = 8\ \text{cm}$!'
      - text: '$4\sqrt{2}\ \text{cm}$'
        feedback: '$4\sqrt{2}\ \text{cm}$ to wysokość ściany bocznej $h_b$ (przeciwprostokątna), a nie $H$.'
      - text: '$4\sqrt{3}\ \text{cm}$'
        feedback: 'Przy kącie 45° trójkąt jest równoramienny ($H = \frac{a}{2}$), bez pierwiastka z 3.'
    explanation: 'W Trójkącie 1 mamy $\frac{a}{2} = 4\ \text{cm}$ oraz kąt $45^\circ$, więc druga przyprostokątna ma taką samą długość: $H = 4\ \text{cm}$.'
  - question: 'Zadanie 8. Zaznacz wszystkie zdania prawdziwe.'
    multiple: true
    options:
      - text: 'Wszystkie ściany boczne ostrosłupa prawidłowego są przystającymi trójkątami równoramiennymi.'
        correct: true
      - text: 'Czworościan foremny ma 4 ściany, 6 krawędzi i 4 wierzchołki.'
        correct: true
      - text: 'Aby obliczyć pole ściany bocznej ostrosłupa, mnożymy krawędź podstawy przez wysokość bryły H i dzielimy przez 2.'
        feedback: 'Pole ściany bocznej liczymy z wysokości ściany bocznej hb, a nie z wysokości bryły H!'
      - text: 'W ostrosłupie prawidłowym czworokątnym krawędź boczna k tworzy trójkąt prostokątny z wysokością bryły H oraz połową krawędzi podstawy.'
        feedback: 'Krawędź boczna k tworzy trójkąt prostokątny z wysokością H oraz połową PRZEKĄTNEJ podstawy ($\frac{a\sqrt{2}}{2}$).'
    explanation: 'Prawdziwe są dwa pierwsze zdania. Do pola ściany bocznej używamy $h_b$, a w Trójkącie 2 z krawędzią $k$ i wysokością $H$ trzecim bokiem jest połowa przekątnej podstawy.'
```

## Część II – zadania otwarte (3 zadania, po 3 pkt)

Rozwiąż zadania samodzielnie na kartce, a następnie odsłoń rozwiązania wzorcowe i sprawdź każdy krok oraz jednostki.

```reveal
title: Zadanie otwarte 1 (3 pkt) – pole całkowite i objętość ostrosłupa czworokątnego
solutionFigure:
  model: matematyka/przekroj-ostroslupa
  alt: 'Przekrój ostrosłupa. Wysokość bryły 8 cm, połowa krawędzi podstawy 6 cm i wysokość ściany bocznej 10 cm tworzą trójkąt prostokątny.'
prompt: 'Ostrosłup prawidłowy czworokątny ma krawędź podstawy $a = 12\ \text{cm}$ i wysokość ściany bocznej $h_b = 10\ \text{cm}$. Oblicz: (a) pole powierzchni całkowitej $P_c$, (b) wysokość ostrosłupa $H$, (c) objętość $V$ tej bryły.'
hint: 'Najpierw policz $P_p$ i $P_b$ z danych $a$ i $h_b$, a dopiero do objętości wyznacz wysokość $H$ z Trójkąta 1.'
idea: 'Pole liczymy z siatki: kwadratowa podstawa i cztery jednakowe trójkąty o podstawie $a$ i wysokości $h_b$. Do objętości potrzebna jest pionowa wysokość $H$ – daje ją Trójkąt 1 wewnątrz bryły, w którym $h_b$ jest przeciwprostokątną.'
parts:
  - label: '(a) pole powierzchni całkowitej (1 pkt)'
    task: 'P_c = P_p + P_b'
    steps:
      - text: 'Podstawa jest kwadratem o boku $12\ \text{cm}$:'
        eq: 'P_p = 12^2 = 144\ \text{cm}^2'
        op: 'Teraz cztery jednakowe ściany boczne'
        why: 'Każda ściana to trójkąt o podstawie $12\ \text{cm}$ i wysokości $h_b = 10\ \text{cm}$, a pole trójkąta to połowa iloczynu podstawy i wysokości.'
      - eq: 'P_b = 4 \cdot \frac{12 \cdot 10}{2}'
        op: 'Jedna ściana: $\frac{120}{2} = 60\ \text{cm}^2$'
      - eq: 'P_b = 4 \cdot 60 = 240\ \text{cm}^2'
        op: 'Dodajemy podstawę i pole boczne'
        why: 'Ostrosłup ma jedną podstawę, więc $P_c = P_p + P_b$.'
    final: 'P_c = 144 + 240 = 384\ \text{cm}^2'
  - label: '(b) wysokość ostrosłupa (1 pkt)'
    task: 'H^2 + \left(\frac{a}{2}\right)^2 = h_b^2'
    steps:
      - text: 'W Trójkącie 1 przyprostokątne to $H$ i $\frac{a}{2} = 6\ \text{cm}$, a przeciwprostokątna – $h_b = 10\ \text{cm}$:'
        eq: 'H^2 + 6^2 = 10^2'
        op: 'Liczymy kwadraty: $36$ i $100$'
      - eq: 'H^2 + 36 = 100'
        op: 'Odejmujemy $36$ od obu stron'
        why: 'Jak na wadze: zabieramy z obu stron to samo, więc równość zostaje, a po lewej zostaje samo $H^2$.'
      - eq: 'H^2 = 100 - 36 = 64'
        op: 'Pierwiastkujemy'
        why: 'Wysokość jest dodatnia, a $8 \cdot 8 = 64$.'
    final: 'H = 8\ \text{cm}'
  - label: '(c) objętość (1 pkt)'
    task: 'V = \frac{1}{3} P_p \cdot H'
    idea: 'Ostrosłup mieści trzy razy mniej niż graniastosłup o tej samej podstawie i wysokości. Wstawiamy $P_p = 144\ \text{cm}^2$ i $H = 8\ \text{cm}$.'
    steps:
      - eq: 'V = \frac{1}{3} \cdot 144 \cdot 8'
        op: 'Najpierw $144 : 3 = 48$'
        why: 'Mnożenie przez $\frac{1}{3}$ to dzielenie przez $3$. Kolejność w iloczynie jest dowolna, więc dzielimy liczbę, która dzieli się przez $3$ bez reszty – unikamy mnożenia dużych liczb.'
      - eq: 'V = 48 \cdot 8'
    final: 'V = 384\ \text{cm}^3'
result: '**(a)** $P_c = 384\ \text{cm}^2$ (1 pkt), **(b)** $H = 8\ \text{cm}$ (1 pkt), **(c)** $V = 384\ \text{cm}^3$ (1 pkt). Ciekawy zbieg liczb: pole i objętość mają tu tę samą wartość liczbową $384$, ale zupełnie różne jednostki – $\text{cm}^2$ oraz $\text{cm}^3$!'
```

```reveal
title: Zadanie otwarte 2 (3 pkt) – ostrosłup prawidłowy trójkątny z krawędzią boczną
prompt: 'Ostrosłup prawidłowy trójkątny ma krawędź podstawy $a = 10\ \text{cm}$ i krawędź boczną $k = 13\ \text{cm}$. Oblicz pole powierzchni całkowitej tego ostrosłupa.'
hint: 'Wyznacz najpierw wysokość ściany bocznej $h_b$ z trójkąta równoramiennego o podstawie $10\ \text{cm}$ i ramionach $13\ \text{cm}$.'
idea: 'Pole całkowite to pole podstawy – trójkąta równobocznego o boku $10\ \text{cm}$ – plus pola trzech jednakowych ścian bocznych. Ściana to trójkąt równoramienny o ramionach $13\ \text{cm}$; jego wysokość $h_b$ liczymy z twierdzenia Pitagorasa.'
parts:
  - label: 'a) pole podstawy (1 pkt)'
    task: 'P_p = \frac{a^2\sqrt{3}}{4}'
    steps:
      - eq: 'P_p = \frac{10^2\sqrt{3}}{4}'
        op: 'Najpierw potęga: $10^2 = 100$, potem $100 : 4 = 25$'
        why: 'Do kwadratu podnosimy tylko bok, nie $\sqrt{3}$; potęgowanie wykonujemy przed dzieleniem.'
    final: 'P_p = 25\sqrt{3}\ \text{cm}^2'
  - label: 'b) wysokość ściany bocznej (1 pkt)'
    task: 'h_b^2 + 5^2 = 13^2'
    steps:
      - text: 'Ściana jest trójkątem równoramiennym, symetrycznym względem swojej wysokości – wysokość trafia w środek podstawy i dzieli ją na odcinki po $5\ \text{cm}$. Krawędź boczna $13\ \text{cm}$ leży naprzeciw kąta prostego, więc jest przeciwprostokątną:'
        eq: 'h_b^2 + 5^2 = 13^2'
        op: 'Liczymy kwadraty: $25$ i $169$'
      - eq: 'h_b^2 + 25 = 169'
        op: 'Odejmujemy $25$ od obu stron'
        why: 'Jak na wadze: zabieramy z obu stron to samo, a po lewej zostaje samo $h_b^2$.'
      - eq: 'h_b^2 = 169 - 25 = 144'
        op: 'Pierwiastkujemy'
        why: 'Długość jest dodatnia, a $12 \cdot 12 = 144$ – to znana trójka pitagorejska $5$, $12$, $13$.'
    final: 'h_b = 12\ \text{cm}'
  - label: 'c) pole boczne i całkowite (1 pkt)'
    task: 'P_c = P_p + P_b'
    steps:
      - eq: 'P_b = 3 \cdot \frac{10 \cdot 12}{2}'
        op: 'Jedna ściana: $\frac{120}{2} = 60\ \text{cm}^2$'
        why: 'Ostrosłup prawidłowy trójkątny ma $3$ jednakowe ściany boczne – każda to trójkąt o podstawie $10\ \text{cm}$ i wysokości $12\ \text{cm}$.'
      - eq: 'P_b = 3 \cdot 60 = 180\ \text{cm}^2'
        op: 'Dodajemy pole podstawy'
        why: 'Składnika z $\sqrt{3}$ nie da się dokładnie połączyć z liczbą $180$ (tak jak w $25x + 180$), więc zapisujemy sumę w nawiasie z jednostką.'
    final: 'P_c = (25\sqrt{3} + 180)\ \text{cm}^2'
result: 'Pole powierzchni całkowitej tego ostrosłupa wynosi **$(25\sqrt{3} + 180)\ \text{cm}^2$** (1 pkt za $P_p$, 1 pkt za $h_b$, 1 pkt za $P_b$ i $P_c$).'
```

```reveal
title: Zadanie otwarte 3 (3 pkt) – krawędź boczna nachylona pod kątem 60°
prompt: 'Krawędź boczna ostrosłupa prawidłowego czworokątnego ma długość $k = 12\ \text{cm}$ i jest nachylona do płaszczyzny podstawy pod kątem $60^\circ$. Oblicz wysokość ostrosłupa $H$, pole podstawy $P_p$ oraz objętość $V$ tej bryły.'
hint: 'Kąt nachylenia krawędzi bocznej do podstawy leży w Trójkącie 2 ($H$, połowa przekątnej podstawy $\frac{d_p}{2}$ oraz $k = 12\ \text{cm}$). Do pola kwadratu użyj sprytnego wzoru $P_p = \frac{d_p^2}{2}$!'
idea: 'Kąt nachylenia krawędzi bocznej leży w Trójkącie 2 przy narożniku podstawy. Kąty trójkąta sumują się do $180^\circ$, więc przy wierzchołku ostrosłupa jest $30^\circ$ – to trójkąt $30^\circ$–$60^\circ$–$90^\circ$, połowa trójkąta równobocznego, z przeciwprostokątną $k = 12\ \text{cm}$.'
parts:
  - label: 'a) wysokość ostrosłupa (1 pkt)'
    steps:
      - text: 'Naprzeciw kąta $30^\circ$ (przy wierzchołku) leży połowa przekątnej podstawy – a to połowa przeciwprostokątnej:'
        eq: '\frac{d_p}{2} = 12 : 2 = 6\ \text{cm}'
        op: 'Mnożymy przez $\sqrt{3}$'
        why: 'Wysokość $H$ leży naprzeciw kąta $60^\circ$, czyli jest dłuższą przyprostokątną – $\sqrt{3}$ razy dłuższą od krótszej. Potwierdza to twierdzenie Pitagorasa: $H^2 = 12^2 - 6^2 = 108 = 36 \cdot 3$.'
    final: 'H = 6\sqrt{3}\ \text{cm}'
  - label: 'b) pole podstawy (1 pkt)'
    task: 'P_p = \frac{d_p^2}{2}'
    idea: 'Cała przekątna jest dwa razy dłuższa od połowy: $d_p = 12\ \text{cm}$. Kwadrat jest rombem o równych przekątnych, więc jego pole to połowa kwadratu przekątnej – boku nie trzeba liczyć.'
    steps:
      - eq: 'P_p = \frac{12^2}{2} = \frac{144}{2}'
    final: 'P_p = 72\ \text{cm}^2'
  - label: 'c) objętość (1 pkt)'
    task: 'V = \frac{1}{3} P_p \cdot H'
    steps:
      - eq: 'V = \frac{1}{3} \cdot 72 \cdot 6\sqrt{3}'
        op: 'Najpierw $72 : 3 = 24$'
        why: 'Mnożenie przez $\frac{1}{3}$ to dzielenie przez $3$ – dzielimy tę liczbę, która dzieli się przez $3$ bez reszty.'
      - eq: 'V = 24 \cdot 6\sqrt{3}'
        op: 'Mnożymy liczby: $24 \cdot 6 = 144$'
        why: '$\sqrt{3}$ jest zwykłym czynnikiem iloczynu – przepisujemy go bez zmian.'
    final: 'V = 144\sqrt{3}\ \text{cm}^3'
result: 'Wysokość bryły wynosi **$H = 6\sqrt{3}\ \text{cm}$** (1 pkt), pole podstawy **$P_p = 72\ \text{cm}^2$** (1 pkt), a objętość **$V = 144\sqrt{3}\ \text{cm}^3$** (1 pkt).'
```

## Samoocena – co warto powtórzyć?

Zsumuj swoje punkty z obu części (maksymalnie **17 punktów**):
- **15–17 pkt:** Znakomicie! Stereometria w klasie VIII (zarówno graniastosłupy, jak i ostrosłupy) jest świetnie opanowana – możesz śmiało przejść do kolejnego rozdziału.
- **11–14 pkt:** Dobry wynik! Sprawdź w tabeli poniżej, przy którym elemencie pojawiło się potknięcie, i powtórz wybrany przykład.
- **0–10 pkt:** Warto poświęcić jeszcze chwilę na utrwalenie trzech trójkątów prostokątnych i różnicy między $H$ a $h_b$ – to absolutny klucz do zadań z ostrosłupów na egzaminie ósmoklasisty!

| Jeśli trudność sprawiło... | Wróć do lekcji |
|---|---|
| liczba krawędzi i ścian oraz nierówność $H < h_b < k$ (Zad. 1, 2, 8) | Ostrosłupy prawidłowe: wysokość bryły kontra wysokość ściany bocznej |
| wybór trójkąta prostokątnego i kąty $45^\circ, 60^\circ$ (Zad. 3, 7, Otw. 3) | Ukryte trójkąty prostokątne wewnątrz ostrosłupa |
| pole całkowite ostrosłupa czworokątnego, trójkątnego i czworościanu (Zad. 4, Otw. 1a, Otw. 2) | Pole powierzchni ostrosłupów prawidłowych |
| objętość z czynnikiem $\frac{1}{3}$ i wyznaczanie $H$ (Zad. 5, 6, Otw. 1b–c) | Objętość ostrosłupów: skąd we wzorze bierze się jedna trzecia? |
