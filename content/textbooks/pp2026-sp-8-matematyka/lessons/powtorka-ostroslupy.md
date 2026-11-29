---
title: "Powtórka: ostrosłupy prawidłowe"
requirements: ["kl7-8.3.12", "kl7-8.3.13", "kl7-8.3.14"]
minutes: 45
status: szkic
goals:
  - 'uporządkujesz całą wiedzę o budowie, wysokościach i trójkątach prostokątnych w ostrosłupach prawidłowych,'
  - 'porównasz ze sobą wzory na graniastosłupy i ostrosłupy, aby uniknąć pomyłek na sprawdzianie,'
  - 'utrwalisz obliczanie pól powierzchni i objętości ostrosłupów w zadaniach przekrojowych.'
keywords: [powtórka ostrosłupy, ostrosłup prawidłowy, czworościan foremny, wysokość ostrosłupa, wysokość ściany bocznej, pole powierzchni ostrosłupa, objętość ostrosłupa]
---

## Mapa rozdziału – pięć filarów ostrosłupów

Czas zebrać wszystkie najważniejsze narzędzia z rozdziału o ostrosłupach w jedną przejrzystą mapę. Przejrzyj uważnie pięć kroków, zanim rozwiążesz sprawdzian!

```steps
title: Pięć kroków do mistrzostwa w ostrosłupach
steps:
  - icon: '1'
    title: 'Budowa ostrosłupa prawidłowego'
    text: 'Ma jedną podstawę będącą wielokątem foremnym i $n$ identycznych trójkątów równoramiennych na ścianach bocznych ($n + 1$ ścian, $2n$ krawędzi, $n + 1$ wierzchołków). Szczególny przypadek: **czworościan foremny** (4 trójkąty równoboczne, 6 równych krawędzi).'
  - icon: '2'
    title: 'Dwie wysokości i złota nierówność'
    text: '**$H$** = pionowa wysokość bryły (wewnątrz, spada na środek podstawy – do objętości). **$h_b$** = wysokość ściany bocznej (na trójkątnej ścianie – do pola bocznego). Zawsze zachodzi **$H < h_b < k$**!'
  - icon: '3'
    title: 'Trzy magiczne trójkąty (w czworokątnym)'
    text: 'Trójkąt 1: $(H, \frac{a}{2}, h_b)$ – kąt nachylenia ściany; Trójkąt 2: $(H, \frac{a\sqrt{2}}{2}, k)$ – kąt nachylenia krawędzi; Trójkąt 3: $(h_b, \frac{a}{2}, k)$ – na ścianie bocznej.'
  - icon: '4'
    title: 'Pole powierzchni z siatki'
    text: '**$P_c = P_p + P_b$** (tylko jedna podstawa!), gdzie $P_b = n \cdot \frac{a \cdot h_b}{2}$. Dla czworościanu foremnego ekspresowo: **$P_c = a^2\sqrt{3}$**.'
  - icon: '5'
    title: 'Objętość z jedną trzecią'
    text: '**$V = \frac{1}{3} P_p \cdot H$** – dokładnie jedna trzecia graniastosłupa o tej samej podstawie i wysokości.'
done: 'Wszystkie pięć filarów masz pod ręką – teraz porównaj je z graniastosłupami!'
```

## Wielkie porównanie: graniastosłup kontra ostrosłup

Na egzaminie zadania o graniastosłupach i ostrosłupach pojawiają się obok siebie. Ta tabela ochroni Cię przed pomyleniem wzorów!

| cecha lub wzór | graniastosłup prawidłowy ($n$-kątny) | ostrosłup prawidłowy ($n$-kątny) |
|---|---|---|
| liczba podstaw | **$2$** równoległe i przystające | **$1$** |
| kształt ścian bocznych | prostokąty ($a \times H$) | trójkąty równoramienne (podstawa $a$, wysokość $h_b$) |
| ściany / krawędzie / wierzchołki | $n + 2$ / $3n$ / $2n$ | $n + 1$ / $2n$ / $n + 1$ |
| pole powierzchni całkowitej | $P_c = 2P_p + P_b$ | $P_c = P_p + P_b$ |
| pole powierzchni bocznej | $P_b = O_p \cdot H = n \cdot a \cdot H$ | $P_b = n \cdot \dfrac{a \cdot h_b}{2}$ |
| objętość | $V = P_p \cdot H$ | $V = \dfrac{1}{3} P_p \cdot H$ |

```callout
kind: uwaga
title: Cztery największe pułapki przed sprawdzianem z ostrosłupów!
text: '1) Podstawianie $H$ zamiast $h_b$ do pola ściany bocznej – albo $h_b$ zamiast $H$ do objętości! 2) Branie całej krawędzi podstawy $a$ zamiast połowy $\frac{a}{2}$ w twierdzeniu Pitagorasa. 3) Zapominanie o ułamku $\frac{1}{3}$ w objętości ostrosłupa. 4) Dodawanie dwóch podstaw ($2P_p$) zamiast jednej ($P_p$) w polu powierzchni.'
```

## Fiszki i szybkie dopasowanie

```flashcards
title: Fiszki powtórkowe – ostrosłupy prawidłowe
cards:
  - front: 'Złota nierówność między H, hb i k w ostrosłupie prawidłowym'
    back: '$H < h_b < k$ (wysokość bryły < wysokość ściany bocznej < krawędź boczna).'
  - front: 'Boki Trójkąta 1 w ostrosłupie prawidłowym czworokątnym'
    back: 'Przyprostokątne: $H$ i $\frac{a}{2}$. Przeciwprostokątna: $h_b$. Zawiera kąt nachylenia **ściany bocznej** do podstawy.'
  - front: 'Boki Trójkąta 2 w ostrosłupie prawidłowym czworokątnym'
    back: 'Przyprostokątne: $H$ i $\frac{a\sqrt{2}}{2}$ (połowa przekątnej podstawy). Przeciwprostokątna: $k$. Zawiera kąt nachylenia **krawędzi bocznej** do podstawy.'
  - front: 'Boki Trójkąta 3 (na ścianie bocznej ostrosłupa)'
    back: 'Przyprostokątne: $h_b$ i $\frac{a}{2}$. Przeciwprostokątna: krawędź boczna $k$.'
  - front: 'Pole powierzchni całkowitej czworościanu foremnego o krawędzi a'
    back: '$P_c = 4 \cdot \frac{a^2\sqrt{3}}{4} = a^2\sqrt{3}$.'
  - front: 'Wzór na objętość ostrosłupa i skąd się bierze ⅓?'
    back: '$V = \frac{1}{3} P_p \cdot H$. Sześcian o objętości $a^3$ rozpada się na 6 piramidek ze środka o $H = \frac{a}{2}$ ($\frac{1}{6}a^3 = \frac{1}{3}a^2 \cdot \frac{a}{2}$) lub 3 przystające ostrosłupy skośne o $H = a$.'
  - front: 'Ile krawędzi i ścian ma ostrosłup o podstawie n-kąta?'
    back: 'Ścian: $n + 1$, krawędzi: $2n$, wierzchołków: $n + 1$.'
  - front: 'Jak znaleźć wysokość H z objętości V i pola podstawy Pp?'
    back: 'Mnożymy równanie $V = \frac{1}{3} P_p \cdot H$ przez $3$: $H = \frac{3V}{P_p}$.'
```

```match
title: Połącz zadanie z właściwym wynikiem
pairs:
  - { left: 'Ostrosłup praw. czworokątny: a = 6 cm, H = 4 cm – wysokość ściany hb', right: '$5\ \text{cm}$' }
  - { left: 'Ostrosłup praw. czworokątny: a = 6 cm, H = 4 cm – objętość V', right: '$48\ \text{cm}^3$' }
  - { left: 'Ostrosłup praw. czworokątny: a = 6 cm, H = 4 cm – pole całkowite Pc', right: '$96\ \text{cm}^2$' }
  - { left: 'Czworościan foremny o krawędzi 5 cm – pole całkowite Pc', right: '$25\sqrt{3}\ \text{cm}^2$' }
  - { left: 'Ostrosłup o podstawie 30 cm² i objętości 90 cm³ – wysokość bryły H', right: '$9\ \text{cm}$' }
```

## Dwa przekrojowe zadania treningowe

```reveal
title: Zadanie treningowe 1 – komplet obliczeń w ostrosłupie czworokątnym
prompt: 'Ostrosłup prawidłowy czworokątny ma krawędź podstawy $a = 16\ \text{cm}$ i wysokość bryły $H = 6\ \text{cm}$. Oblicz wysokość ściany bocznej $h_b$, pole powierzchni całkowitej $P_c$ oraz objętość $V$ tego ostrosłupa.'
hint: 'Zacznij od Trójkąta 1 z połową krawędzi podstawy $\frac{a}{2} = 8\ \text{cm}$ i wysokością $H = 6\ \text{cm}$.'
answer: |
  1. **Wysokość ściany bocznej $h_b$ (Trójkąt 1):**
     $\frac{a}{2} = 8\ \text{cm}$, więc $h_b = \sqrt{6^2 + 8^2} = \sqrt{36 + 64} = \mathbf{10\ \text{cm}}$.
  2. **Pole podstawy i pole boczne:**
     $P_p = 16^2 = 256\ \text{cm}^2$, a $P_b = 4 \cdot \frac{16 \cdot 10}{2} = 320\ \text{cm}^2$.
  3. **Pole powierzchni całkowitej:**
     $P_c = 256 + 320 = \mathbf{576\ \text{cm}^2}$.
  4. **Objętość:**
     $V = \frac{1}{3} \cdot 256 \cdot 6 = 256 \cdot 2 = \mathbf{512\ \text{cm}^3}$.
```

```reveal
title: Zadanie treningowe 2 – zadanie odwrotne z czworościanem foremnym
prompt: 'Pole powierzchni całkowitej czworościanu foremnego wynosi $36\sqrt{3}\ \text{cm}^2$. Oblicz długość krawędzi $a$, wysokość ściany bocznej $h_b$ oraz sumę długości wszystkich krawędzi tej bryły.'
hint: 'Porównaj podane pole ze wzorem $P_c = a^2\sqrt{3}$. Ile krawędzi ma czworościan foremny?'
answer: |
  1. Ze wzoru $P_c = a^2\sqrt{3}$ mamy: $a^2\sqrt{3} = 36\sqrt{3} \Rightarrow a^2 = 36 \Rightarrow \mathbf{a = 6\ \text{cm}}$.
  2. Wysokość ściany bocznej (trójkąta równobocznego o boku $6\ \text{cm}$):
     $h_b = \frac{6\sqrt{3}}{2} = \mathbf{3\sqrt{3}\ \text{cm}}$.
  3. Czworościan ma $6$ jednakowych krawędzi, więc ich suma wynosi $6 \cdot 6 = \mathbf{36\ \text{cm}}$.
```

## Rozgrzewka przed sprawdzianem

```quiz
title: 'Szybka rozgrzewka: ostrosłupy (5 pytań)'
questions:
  - question: 'Ile krawędzi ma ostrosłup prawidłowy, który ma łącznie 6 ścian?'
    options:
      - text: '10'
        correct: true
      - text: '12'
        feedback: '6 ścian oznacza 1 podstawę i 5 ścian bocznych, czyli w podstawie leży pięciokąt (n = 5)!'
      - text: '15'
        feedback: '15 krawędzi miałby graniastosłup pięciokątny, a nie ostrosłup.'
      - text: '6'
        feedback: 'Ostrosłup o podstawie n-kąta ma $2n$ krawędzi: $2 \cdot 5 = 10$.'
    explanation: 'Skoro wszystkich ścian jest $6 = 5 + 1$, podstawa jest pięciokątem ($n = 5$), więc ostrosłup ma $2 \cdot 5 = 10$ krawędzi.'
  - question: 'W ostrosłupie prawidłowym czworokątnym krawędź podstawy ma 10 cm, a ściana boczna jest nachylona do podstawy pod kątem 45°. Ile wynosi wysokość bryły H?'
    options:
      - text: '$5\ \text{cm}$'
        correct: true
      - text: '$10\ \text{cm}$'
        feedback: 'W Trójkącie 1 na dole leży POŁOWA krawędzi podstawy ($\frac{10}{2} = 5\ \text{cm}$), a nie cała krawędź!'
      - text: '$5\sqrt{2}\ \text{cm}$'
        feedback: '$5\sqrt{2}\ \text{cm}$ to długość wysokości ściany bocznej $h_b$ (przeciwprostokątnej), a nie $H$.'
      - text: '$5\sqrt{3}\ \text{cm}$'
        feedback: 'Pierwiastek z 3 pojawiłby się przy kącie 60°, a tutaj mamy kąt 45°.'
    explanation: 'W Trójkącie 1 przyprostokątną przy podstawie jest $\frac{a}{2} = 5\ \text{cm}$. Przy kącie $45^\circ$ obie przyprostokątne są równe, więc $H = 5\ \text{cm}$.'
  - question: 'Pole podstawy ostrosłupa wynosi 24 cm², a jego wysokość 5 cm. Objętość tego ostrosłupa jest równa:'
    options:
      - text: '$40\ \text{cm}^3$'
        correct: true
      - text: '$120\ \text{cm}^3$'
        feedback: 'Zapomniano podzielić przez 3 we wzorze $V = \frac{1}{3} P_p \cdot H$!'
      - text: '$60\ \text{cm}^3$'
        feedback: 'Podzielono przez 2 zamiast przez 3.'
      - text: '$29\ \text{cm}^3$'
        feedback: 'We wzorze na objętość mnożymy, a nie dodajemy!'
    explanation: '$V = \frac{1}{3} \cdot 24 \cdot 5 = 8 \cdot 5 = 40\ \text{cm}^3$.'
  - question: 'Ostrosłup prawidłowy czworokątny ma krawędź podstawy 6 cm i krawędź boczną 5 cm. Ile wynosi pole jego powierzchni bocznej?'
    options:
      - text: '$48\ \text{cm}^2$'
        correct: true
      - text: '$60\ \text{cm}^2$'
        feedback: 'Użyto krawędzi bocznej 5 cm zamiast wysokości ściany bocznej $h_b$! Z Pitagorasa: $h_b = \sqrt{5^2 - 3^2} = 4\ \text{cm}$.'
      - text: '$84\ \text{cm}^2$'
        feedback: '$84\ \text{cm}^2$ to pole CAŁKOWITE ($36 + 48$), a pytanie dotyczy pola bocznego.'
      - text: '$12\ \text{cm}^2$'
        feedback: '$12\ \text{cm}^2$ to pole tylko jednej ściany bocznej – trzeba pomnożyć przez 4.'
    explanation: 'Z Trójkąta 3: $h_b = \sqrt{5^2 - 3^2} = 4\ \text{cm}$. Pole boczne: $P_b = 4 \cdot \frac{6 \cdot 4}{2} = 48\ \text{cm}^2$.'
  - question: 'Objętość ostrosłupa prawidłowego trójkątnego o krawędzi podstawy 4 cm i wysokości 9 cm wynosi:'
    options:
      - text: '$12\sqrt{3}\ \text{cm}^3$'
        correct: true
      - text: '$36\sqrt{3}\ \text{cm}^3$'
        feedback: 'Zapomniano o ułamku $\frac{1}{3}$! $36\sqrt{3}\ \text{cm}^3$ to objętość graniastosłupa.'
      - text: '$48\sqrt{3}\ \text{cm}^3$'
        feedback: 'Sprawdź pole trójkąta równobocznego: $P_p = \frac{16\sqrt{3}}{4} = 4\sqrt{3}\ \text{cm}^2$.'
      - text: '$6\sqrt{3}\ \text{cm}^3$'
        feedback: 'Policz jeszcze raz: $\frac{1}{3} \cdot 4\sqrt{3} \cdot 9 = 4\sqrt{3} \cdot 3 = 12\sqrt{3}\ \text{cm}^3$.'
    explanation: '$P_p = \frac{4^2\sqrt{3}}{4} = 4\sqrt{3}\ \text{cm}^2$, więc $V = \frac{1}{3} \cdot 4\sqrt{3} \cdot 9 = 12\sqrt{3}\ \text{cm}^3$.'
```

## Podsumowanie

- Zawsze pilnuj rozróżnienia **$H$** (wysokość bryły → objętość) kontra **$h_b$** (wysokość ściany bocznej → pole boczne) oraz kontroli **$H < h_b < k$**.
- Pamiętaj trzy trójkąty prostokątne w ostrosłupie prawidłowym czworokątnym: $(H, \frac{a}{2}, h_b)$, $(H, \frac{a\sqrt{2}}{2}, k)$ i $(h_b, \frac{a}{2}, k)$.
- W polu całkowitym ostrosłupa dodajemy **jedną** podstawę ($P_c = P_p + P_b$), a w objętości mnożymy przez **jedną trzecią** ($V = \frac{1}{3} P_p \cdot H$).
- Czworościan foremny ma pole $P_c = a^2\sqrt{3}$.
- Wszystko powtórzone – pora sprawdzić swoje siły w **Sprawdzianie: ostrosłupy**!
