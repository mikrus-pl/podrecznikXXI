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
    explanation: 'Ostrosłup o podstawie sześciokątnej ($n = 6$) ma $2n = 12$ krawędzi oraz $n + 1 = 7$ ścian (1 podstawę i 6 ścian bocznych).'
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
        feedback: 'W twierdzeniu Pitagorasa dodajemy kwadraty przyprostokątnych: $\sqrt{144 + 25} = \sqrt{169} = 13\ \text{cm}$.'
    explanation: 'W Trójkącie 1 przyprostokątne to $H = 12\ \text{cm}$ i $\frac{a}{2} = 5\ \text{cm}$, więc $h_b = \sqrt{12^2 + 5^2} = \sqrt{169} = 13\ \text{cm}$.'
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
    explanation: 'Czworościan foremny ma 4 identyczne trójkąty równoboczne, więc $P_c = 4 \cdot \frac{a^2\sqrt{3}}{4} = a^2\sqrt{3} = 16\sqrt{3}\ \text{cm}^2$.'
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
    explanation: '$P_p = 6^2 = 36\ \text{cm}^2$, stąd $V = \frac{1}{3} \cdot 36 \cdot 10 = 12 \cdot 10 = 120\ \text{cm}^3$.'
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
prompt: 'Ostrosłup prawidłowy czworokątny ma krawędź podstawy $a = 12\ \text{cm}$ i wysokość ściany bocznej $h_b = 10\ \text{cm}$. Oblicz: (a) pole powierzchni całkowitej $P_c$, (b) wysokość ostrosłupa $H$, (c) objętość $V$ tej bryły.'
hint: 'Najpierw policz $P_p$ i $P_b$ z danych $a$ i $h_b$, a dopiero do objętości wyznacz wysokość $H$ z Trójkąta 1.'
answer: |
  **Rozwiązanie wzorcowe:**
  - **(a) Pole powierzchni całkowitej (1 pkt):** $P_p = 12^2 = 144\ \text{cm}^2$, a $P_b = 4 \cdot \frac{12 \cdot 10}{2} = 4 \cdot 60 = 240\ \text{cm}^2$. Stąd $P_c = 144 + 240 = \mathbf{384\ \text{cm}^2}$.
  - **(b) Wysokość bryły $H$ (1 pkt):** z Trójkąta 1 ($\frac{a}{2} = 6\ \text{cm}$, $h_b = 10\ \text{cm}$) mamy $H^2 + 6^2 = 10^2 \Rightarrow H^2 = 100 - 36 = 64 \Rightarrow \mathbf{H = 8\ \text{cm}}$.
  - **(c) Objętość $V$ (1 pkt):** $V = \frac{1}{3} \cdot 144 \cdot 8 = 48 \cdot 8 = \mathbf{384\ \text{cm}^3}$. *(Ciekawy zbieg liczb: pole i objętość mają tu tę samą liczbę $384$, ale zupełnie różne jednostki – $\text{cm}^2$ oraz $\text{cm}^3$!)*
```

```reveal
title: Zadanie otwarte 2 (3 pkt) – ostrosłup prawidłowy trójkątny z krawędzią boczną
prompt: 'Ostrosłup prawidłowy trójkątny ma krawędź podstawy $a = 10\ \text{cm}$ i krawędź boczną $k = 13\ \text{cm}$. Oblicz pole powierzchni całkowitej tego ostrosłupa.'
hint: 'Wyznacz najpierw wysokość ściany bocznej $h_b$ z trójkąta równoramiennego o podstawie $10\ \text{cm}$ i ramionach $13\ \text{cm}$.'
answer: |
  **Rozwiązanie wzorcowe:**
  - **Pole podstawy – trójkąt równoboczny (1 pkt):** $P_p = \frac{10^2\sqrt{3}}{4} = \frac{100\sqrt{3}}{4} = 25\sqrt{3}\ \text{cm}^2$.
  - **Wysokość ściany bocznej $h_b$ (1 pkt):** połowa krawędzi podstawy to $\frac{10}{2} = 5\ \text{cm}$. Na ścianie bocznej (Trójkąt 3): $h_b = \sqrt{13^2 - 5^2} = \sqrt{169 - 25} = \sqrt{144} = 12\ \text{cm}$.
  - **Pole boczne i całkowite (1 pkt):** $P_b = 3 \cdot \frac{10 \cdot 12}{2} = 3 \cdot 60 = 180\ \text{cm}^2$, więc $P_c = \mathbf{(25\sqrt{3} + 180)\ \text{cm}^2}$.
```

```reveal
title: Zadanie otwarte 3 (3 pkt) – krawędź boczna nachylona pod kątem 60°
prompt: 'Krawędź boczna ostrosłupa prawidłowego czworokątnego ma długość $k = 12\ \text{cm}$ i jest nachylona do płaszczyzny podstawy pod kątem $60^\circ$. Oblicz wysokość ostrosłupa $H$, pole podstawy $P_p$ oraz objętość $V$ tej bryły.'
hint: 'Kąt nachylenia krawędzi bocznej do podstawy leży w Trójkącie 2 ($H$, połowa przekątnej podstawy $\frac{d_p}{2}$ oraz $k = 12\ \text{cm}$). Do pola kwadratu użyj sprytnego wzoru $P_p = \frac{d_p^2}{2}$!'
answer: |
  **Rozwiązanie wzorcowe:**
  - **Wysokość $H$ i połowa przekątnej podstawy (1 pkt):** w Trójkącie 2 mamy kąty $60^\circ, 90^\circ, 30^\circ$ oraz przeciwprostokątną $k = 12\ \text{cm} = 2x$, stąd $x = 6\ \text{cm}$. Naprzeciw $30^\circ$ leży połowa przekątnej podstawy: $\frac{d_p}{2} = 6\ \text{cm} \Rightarrow d_p = 12\ \text{cm}$. Naprzeciw $60^\circ$ leży wysokość ostrosłupa: $\mathbf{H = 6\sqrt{3}\ \text{cm}}$.
  - **Pole kwadratowej podstawy (1 pkt):** $P_p = \frac{d_p^2}{2} = \frac{12^2}{2} = \frac{144}{2} = \mathbf{72\ \text{cm}^2}$.
  - **Objętość ostrosłupa (1 pkt):** $V = \frac{1}{3} \cdot 72 \cdot 6\sqrt{3} = 24 \cdot 6\sqrt{3} = \mathbf{144\sqrt{3}\ \text{cm}^3}$.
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
