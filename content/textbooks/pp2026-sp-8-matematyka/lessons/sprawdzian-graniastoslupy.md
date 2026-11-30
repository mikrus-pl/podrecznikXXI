---
title: "Sprawdzian: graniastosłupy"
requirements: ["kl7-8.3.12", "kl7-8.3.14"]
minutes: 45
status: szkic
goals:
  - 'sprawdzisz umiejętność rozpoznawania graniastosłupów prostych i prawidłowych oraz wskazywania ich przekątnych,'
  - 'zweryfikujesz poprawność obliczania pól powierzchni, objętości i przeliczania jednostek pojemności,'
  - 'rozwiążesz pełne zadania otwarte łączące graniastosłupy z twierdzeniem Pitagorasa i trójkątami szczególnymi.'
keywords: [sprawdzian graniastosłupy, przekątna bryły, pole powierzchni, objętość, twierdzenie Pitagorasa, samoocena]
---

## Jak pracować ze sprawdzianem?

Ten sprawdzian pozwala uczciwie sprawdzić, jak dobrze radzisz sobie z całym rozdziałem o graniastosłupach. Składa się z dwóch części: **8 zadań testowych** (po 1 punkcie) oraz **3 zadań otwartych** (po 3 punkty) – razem można zdobyć **17 punktów**.

```callout
kind: wskazowka
title: Zasady pracy przed startem
text: 'Przygotuj kartkę w kratkę, ołówek i linijkę do rysunków pomocniczych. Przeznacz około **35–40 minut** na samodzielne rozwiązanie obu części. W zadaniach otwartych zapisuj cały tok obliczeń na kartce i dopiero na końcu odsłoń rozwiązania wzorcowe, żeby przyznać sobie punkty!'
```

## Część I – zadania testowe (8 zadań, po 1 pkt)

W siedmiu pierwszych zadaniach dokładnie jedna odpowiedź jest poprawna, a w zadaniu ósmym należy zaznaczyć wszystkie zdania prawdziwe.

```quiz
title: 'Sprawdzian: część testowa (8 zadań)'
questions:
  - question: 'Zadanie 1. Która z opisanych brył NIE jest graniastosłupem prawidłowym?'
    options:
      - text: 'Graniastosłup prosty, którego podstawą jest romb o kątach 60° i 120°'
        correct: true
      - text: 'Sześcian o krawędzi 5 cm'
        feedback: 'Sześcian ma w podstawie kwadrat (wielokąt foremny) i ściany boczne prostopadłe do podstaw, więc jest graniastosłupem prawidłowym.'
      - text: 'Graniastosłup prosty o podstawie trójkąta równobocznego'
        feedback: 'Trójkąt równoboczny jest wielokątem foremnym, więc ta bryła jest graniastosłupem prawidłowym trójkątnym.'
      - text: 'Graniastosłup prosty o podstawie sześciokąta foremnego'
        feedback: 'Sześciokąt foremny ma równe boki i równe kąty, więc to graniastosłup prawidłowy sześciokątny.'
    explanation: 'Romb o kątach 60° i 120° ma równe boki, ale różne kąty – nie jest wielokątem foremnym, więc graniastosłup nie jest prawidłowy.'
  - question: 'Zadanie 2. Ile krawędzi i ile wszystkich ścian ma graniastosłup prawidłowy sześciokątny?'
    options:
      - text: '18 krawędzi i 8 ścian'
        correct: true
      - text: '12 krawędzi i 7 ścian'
        feedback: 'To dane dla ostrosłupa sześciokątnego, a nie graniastosłupa.'
      - text: '18 krawędzi i 6 ścian'
        feedback: '6 to tylko liczba ścian bocznych – trzeba jeszcze dodać 2 podstawy!'
      - text: '12 krawędzi i 8 ścian'
        feedback: '12 to liczba wierzchołków ($2 \cdot 6$), a krawędzi jest $3 \cdot 6 = 18$.'
    explanation: |
      Dla graniastosłupa sześciokątnego mamy $n = 6$. Liczba krawędzi wynosi:

      $$
      3n = 3 \cdot 6 = 18
      $$

      Liczba wszystkich ścian (bocznych i dwóch podstaw):

      $$
      n + 2 = 6 + 2 = 8
      $$
  - question: 'Zadanie 3. Krawędź sześcianu ma długość 4 cm. Jaką długość ma przekątna tego sześcianu?'
    options:
      - text: '$4\sqrt{3}\ \text{cm}$'
        correct: true
      - text: '$4\sqrt{2}\ \text{cm}$'
        feedback: 'To przekątna jednej ściany sześcianu, a nie przekątna całej bryły.'
      - text: '$12\ \text{cm}$'
        feedback: 'Przekątna sześcianu wynosi $a\sqrt{3}$, a nie $3a$.'
      - text: '$8\ \text{cm}$'
        feedback: 'Z dwóch twierdzeń Pitagorasa mamy $d = \sqrt{4^2 + 4^2 + 4^2}$, czyli $\sqrt{48} = 4\sqrt{3}\ \text{cm}$.'
    explanation: 'Ze wzoru na przekątną sześcianu $d = a\sqrt{3}$ dla $a = 4\ \text{cm}$ otrzymujemy $4\sqrt{3}\ \text{cm}$.'
  - question: 'Zadanie 4. Graniastosłup prawidłowy trójkątny ma krawędź podstawy 4 cm i wysokość 5 cm. Jego objętość wynosi:'
    options:
      - text: '$20\sqrt{3}\ \text{cm}^3$'
        correct: true
      - text: '$40\sqrt{3}\ \text{cm}^3$'
        feedback: 'We wzorze na objętość $V = P_p \cdot H$ bierzemy pole JEDNEJ podstawy, nie dwóch.'
      - text: '$60\ \text{cm}^3$'
        feedback: '$60\ \text{cm}^2$ to pole powierzchni bocznej ($3 \cdot 4 \cdot 5$), a nie objętość.'
      - text: '$80\sqrt{3}\ \text{cm}^3$'
        feedback: 'We wzorze na pole trójkąta równobocznego dzielimy przez $4$: $\frac{16\sqrt{3}}{4} = 4\sqrt{3}\ \text{cm}^2$.'
    explanation: |
      Najpierw obliczamy pole trójkątnej podstawy:

      $$
      P_p = \frac{4^2\sqrt{3}}{4} = \frac{16\sqrt{3}}{4}
      $$

      $$
      P_p = 4\sqrt{3}\ \text{cm}^2
      $$

      Mnożymy pole podstawy przez wysokość bryły $H = 5\ \text{cm}$:

      $$
      V = 4\sqrt{3} \cdot 5 = 20\sqrt{3}\ \text{cm}^3
      $$
  - question: 'Zadanie 5. Pole powierzchni bocznej graniastosłupa prawidłowego czworokątnego o krawędzi podstawy 5 cm i wysokości 9 cm wynosi:'
    options:
      - text: '$180\ \text{cm}^2$'
        correct: true
      - text: '$230\ \text{cm}^2$'
        feedback: '$230\ \text{cm}^2$ to pole powierzchni całkowitej ($2 \cdot 25 + 180$), a pytanie dotyczy tylko powierzchni bocznej!'
      - text: '$225\ \text{cm}^2$'
        feedback: '225 to wartość liczbowa objętości ($5^2 \cdot 9$), a nie pola bocznego.'
      - text: '$45\ \text{cm}^2$'
        feedback: '$45\ \text{cm}^2$ to pole tylko jednej ściany bocznej – trzeba pomnożyć przez 4.'
    explanation: |
      Obwód kwadratowej podstawy wynosi:

      $$
      O_p = 4 \cdot 5 = 20\ \text{cm}
      $$

      Pole powierzchni bocznej to iloczyn obwodu podstawy i wysokości:

      $$
      P_b = 20 \cdot 9 = 180\ \text{cm}^2
      $$
  - question: 'Zadanie 6. Do prostopadłościennego akwarium o podstawie 50 cm × 40 cm wlano 60 litrów wody. Na jaką wysokość sięga woda?'
    options:
      - text: '$30\ \text{cm}$'
        correct: true
      - text: '$3\ \text{cm}$'
        feedback: 'Liczba 3 to wysokość w decymetrach ($60 : 20 = 3\ \text{dm}$), czyli $30\ \text{cm}$!'
      - text: '$20\ \text{cm}$'
        feedback: '$20\ \text{dm}^2$ to pole dna akwarium, a nie wysokość wody.'
      - text: '$40\ \text{cm}$'
        feedback: 'Przy wysokości wody 40 cm = 4 dm w akwarium byłoby $20 \cdot 4 = 80\ \text{l}$ wody.'
    explanation: |
      Zamieniamy wymiary dna na decymetry ($5\ \text{dm}$ i $4\ \text{dm}$) i obliczamy pole podstawy:

      $$
      P_p = 5 \cdot 4 = 20\ \text{dm}^2
      $$

      Ponieważ $60\ \text{litrów} = 60\ \text{dm}^3$, dzielimy objętość wody przez pole dna:

      $$
      H = 60 : 20 = 3\ \text{dm}
      $$

      Po zamianie na centymetry otrzymujemy:

      $$
      H = 30\ \text{cm}
      $$
  - question: 'Zadanie 7. Przekątna graniastosłupa prawidłowego czworokątnego ma długość 10 cm i jest nachylona do płaszczyzny podstawy pod kątem 30°. Jaką wysokość H ma ten graniastosłup?'
    options:
      - text: '$5\ \text{cm}$'
        correct: true
      - text: '$5\sqrt{3}\ \text{cm}$'
        feedback: '$5\sqrt{3}\ \text{cm}$ to przekątna podstawy (leży naprzeciw kąta 60°), a nie wysokość bryły.'
      - text: '$5\sqrt{2}\ \text{cm}$'
        feedback: 'Pierwiastek z 2 pojawia się przy kącie 45°, a tu mamy trójkąt 30°–60°–90°.'
      - text: '$20\ \text{cm}$'
        feedback: 'Wysokość jest przyprostokątną, więc musi być krótsza niż przekątna bryły (10 cm).'
    explanation: 'W trójkącie prostokątnym utworzonym przez $D = 10\ \text{cm}$, $d_p$ i $H$ wysokość leży naprzeciw kąta $30^\circ$, więc $H = 10 : 2 = 5\ \text{cm}$.'
  - question: 'Zadanie 8. Zaznacz wszystkie zdania prawdziwe.'
    multiple: true
    options:
      - text: '$1\ \text{dm}^3 = 1000\ \text{cm}^3 = 1\ \text{litr}$.'
        correct: true
      - text: 'Każdy graniastosłup prawidłowy jest graniastosłupem prostym.'
        correct: true
      - text: 'Graniastosłup prawidłowy trójkątny ma trzy przekątne bryły.'
        feedback: 'Trójkąt nie ma przekątnych, więc graniastosłup trójkątny nie ma ani jednej przekątnej bryły!'
      - text: 'Gdy krawędź sześcianu zwiększymy 2 razy, jego objętość wzrośnie 4 razy.'
        feedback: 'Objętość wzrośnie $2^3 = 8$ razy (4 razy wzrasta tylko pole powierzchni).'
    explanation: 'Prawdziwe są dwa pierwsze zdania. Graniastosłup trójkątny nie ma przekątnych bryły, a podwojenie krawędzi sześcianu zwiększa jego objętość 8-krotnie.'
```

## Część II – zadania otwarte (3 zadania, po 3 pkt)

Zapisz pełne rozwiązania na kartce wraz z jednostkami, a następnie porównaj swoją pracę z rozwiązaniami wzorcowymi i policz punkty.

```reveal
title: Zadanie otwarte 1 (3 pkt) – przekątne i pole prostopadłościanu
prompt: 'Prostopadłościan ma wymiary $6\ \text{cm} \times 8\ \text{cm} \times 24\ \text{cm}$ (podstawa ma wymiary $6\ \text{cm} \times 8\ \text{cm}$, a wysokość wynosi $24\ \text{cm}$). Oblicz: (a) długość przekątnej podstawy $d_p$, (b) długość przekątnej całej bryły $D$, (c) pole powierzchni całkowitej $P_c$.'
hint: 'W obu podpunktach o przekątnych szukaj znanych trójek pitagorejskich (powiększonych 2 razy)!'
steps:
  - label: '(a) Przekątna podstawy (1 pkt)'
    text: 'Podstawa jest prostokątem $6\ \text{cm} \times 8\ \text{cm}$, więc stosujemy twierdzenie Pitagorasa:'
    eq: 'd_p^2 = 6^2 + 8^2'
    op: 'Podnosimy boki do kwadratu i dodajemy'
    why: '$6^2 = 36$ oraz $8^2 = 64$, co razem daje równą setkę.'
  - eq: 'd_p^2 = 100'
    op: 'Wyciągamy pierwiastek kwadratowy'
    why: 'Długość odcinka jest dodatnia, a $10^2 = 100$ (dwukrotność trójki pitagorejskiej $3, 4, 5$).'
  - eq: 'd_p = 10\ \text{cm}'
    op: 'Przechodzimy do podpunktu (b) – wyznaczamy przekątną bryły $D$'
    why: 'Przekątna podstawy $d_p = 10\ \text{cm}$ i wysokość $H = 24\ \text{cm}$ tworzą trójkąt prostokątny z przekątną całej bryły $D$.'
  - label: '(b) Przekątna całej bryły (1 pkt)'
    eq: 'D^2 = 10^2 + 24^2'
    op: 'Obliczamy kwadraty i sumujemy'
    why: '$10^2 = 100$ oraz $24^2 = 576$, czyli razem $676$.'
  - eq: 'D^2 = 676'
    op: 'Wyciągamy pierwiastek kwadratowy'
    why: 'Ponieważ $26^2 = 676$ (dwukrotność trójki pitagorejskiej $5, 12, 13$), dostajemy dokładny wynik.'
  - eq: 'D = 26\ \text{cm}'
    op: 'Przechodzimy do podpunktu (c) – obliczamy pole podstawy $P_p$ i pole boczne $P_b$'
    why: 'Do wzoru $P_c = 2P_p + P_b$ potrzebujemy pola jednej podstawy oraz pola czterech ścian bocznych.'
  - label: '(c) Pole podstawy i pole powierzchni bocznej (1 pkt)'
    text: 'Pole podstawy to $P_p = 6 \cdot 8 = 48\ \text{cm}^2$ (dwie podstawy: $2P_p = 96\ \text{cm}^2$). Obwód podstawy wynosi $O_p = 2 \cdot (6 + 8) = 28\ \text{cm}$, więc pole boczne to:'
    eq: 'P_b = 28 \cdot 24 = 672\ \text{cm}^2'
    op: 'Dodajemy pole dwóch podstaw ($96\ \text{cm}^2$) oraz pole powierzchni bocznej'
    why: 'Pole powierzchni całkowitej graniastosłupa to suma pól obu podstaw i powierzchni bocznej.'
  - eq: 'P_c = 96 + 672 = 768\ \text{cm}^2'
result: '**(a)** $d_p = 10\ \text{cm}$ (1 pkt), **(b)** $D = 26\ \text{cm}$ (1 pkt), **(c)** $P_c = 768\ \text{cm}^2$ (1 pkt).'
```

```reveal
title: Zadanie otwarte 2 (3 pkt) – graniastosłup prawidłowy sześciokątny
prompt: 'Graniastosłup prawidłowy sześciokątny ma krawędź podstawy $a = 6\ \text{cm}$ i wysokość $H = 10\ \text{cm}$. Oblicz pole powierzchni całkowitej $P_c$ oraz objętość $V$ tej bryły.'
hint: 'Pamiętaj, że sześciokąt foremny składa się z $6$ przystających trójkątów równobocznych o boku $a$.'
steps:
  - label: 'Krok 1 – Pole jednej podstawy (1 pkt)'
    text: 'Sześciokąt foremny dzielimy na $6$ trójkątów równobocznych o boku $a = 6\ \text{cm}$:'
    eq: 'P_p = 6 \cdot \frac{6^2\sqrt{3}}{4}'
    op: 'Obliczamy $6^2 = 36$ i dzielimy przez $4$'
    why: 'Pole jednego trójkąta równobocznego wynosi $\frac{36\sqrt{3}}{4} = 9\sqrt{3}\ \text{cm}^2$.'
  - eq: 'P_p = 6 \cdot 9\sqrt{3}'
    op: 'Mnożymy $6$ przez $9\sqrt{3}$'
    why: 'Otrzymujemy pole całej sześciokątnej podstawy.'
  - eq: 'P_p = 54\sqrt{3}\ \text{cm}^2'
    op: 'Obliczamy pole powierzchni bocznej $P_b$'
    why: 'Graniastosłup ma $6$ prostokątnych ścian bocznych o wymiarach $6\ \text{cm} \times 10\ \text{cm}$.'
  - label: 'Krok 2 – Pole powierzchni bocznej i całkowitej (1 pkt)'
    eq: 'P_b = 6 \cdot 6 \cdot 10 = 360\ \text{cm}^2'
    op: 'Dodajemy pole dwóch podstaw ($2P_p = 108\sqrt{3}\ \text{cm}^2$) oraz pole boczne'
    why: 'Składników z $\sqrt{3}$ i bez pierwiastka nie łączymy w jedną liczbę – zostawiamy wynik jako sumę.'
  - eq: 'P_c = (108\sqrt{3} + 360)\ \text{cm}^2'
    op: 'Obliczamy objętość ze wzoru $V = P_p \cdot H$'
    why: 'Do objętości bierzemy pole JEDNEJ podstawy ($54\sqrt{3}\ \text{cm}^2$) i mnożymy przez wysokość $H = 10\ \text{cm}$.'
  - label: 'Krok 3 – Objętość bryły (1 pkt)'
    eq: 'V = 54\sqrt{3} \cdot 10'
    op: 'Mnożymy liczbę przed pierwiastkiem przez $10$'
    why: 'Pierwiastek $\sqrt{3}$ przepisujemy bez zmian.'
  - eq: 'V = 540\sqrt{3}\ \text{cm}^3'
result: 'Pole podstawy to $54\sqrt{3}\ \text{cm}^2$ (1 pkt), pole całkowite wynosi **$(108\sqrt{3} + 360)\ \text{cm}^2$** (1 pkt), a objętość **$540\sqrt{3}\ \text{cm}^3$** (1 pkt).'
```

```reveal
title: Zadanie otwarte 3 (3 pkt) – przekątna pod kątem 45°
prompt: 'Krawędź podstawy graniastosłupa prawidłowego czworokątnego ma długość $a = 4\ \text{cm}$, a przekątna bryły tworzy z płaszczyzną podstawy kąt $45^\circ$. Oblicz wysokość $H$, długość przekątnej bryły $D$ oraz objętość $V$ tego graniastosłupa.'
hint: 'Najpierw policz przekątną kwadratowej podstawy $d_p$, a potem spójrz na pionowy trójkąt prostokątny z kątem $45^\circ$.'
steps:
  - label: 'Krok 1 – Przekątna podstawy i wysokość bryły (1 pkt)'
    text: 'Podstawa jest kwadratem o boku $4\ \text{cm}$, więc jej przekątna wynosi $a\sqrt{2}$:'
    eq: 'd_p = 4\sqrt{2}\ \text{cm}'
    op: 'Wyznaczamy wysokość bryły $H$ z trójkąta $45^\circ$–$45^\circ$–$90^\circ$'
    why: 'Skoro przekątna bryły jest nachylona do podstawy pod kątem $45^\circ$, to pionowy trójkąt o przyprostokątnych $d_p$ i $H$ jest równoramienny.'
  - eq: 'H = 4\sqrt{2}\ \text{cm}'
    op: 'Obliczamy przekątną bryły $D$ jako przeciwprostokątną tego trójkąta'
    why: 'W trójkącie $45^\circ$–$45^\circ$–$90^\circ$ przeciwprostokątna jest $\sqrt{2}$ razy dłuższa od przyprostokątnej.'
  - label: 'Krok 2 – Przekątna bryły (1 pkt)'
    eq: 'D = 4\sqrt{2} \cdot \sqrt{2}'
    op: 'Korzystamy z równości $\sqrt{2} \cdot \sqrt{2} = 2$'
    why: 'Mnożenie dwóch pierwiastków z dwójki daje zwykłą liczbę $2$, więc pierwiastek znika.'
  - eq: 'D = 4 \cdot 2 = 8\ \text{cm}'
    op: 'Obliczamy pole podstawy, aby wyznaczyć objętość graniastosłupa'
    why: 'Do wzoru $V = P_p \cdot H$ potrzebujemy pola kwadratu o boku $4\ \text{cm}$.'
  - label: 'Krok 3 – Pole podstawy i objętość (1 pkt)'
    eq: 'P_p = 4^2 = 16\ \text{cm}^2'
    op: 'Podstawiamy $P_p = 16\ \text{cm}^2$ oraz $H = 4\sqrt{2}\ \text{cm}$ do wzoru $V = P_p \cdot H$'
    why: 'Objętość każdego graniastosłupa to iloczyn pola podstawy i wysokości.'
  - eq: 'V = 16 \cdot 4\sqrt{2}'
    op: 'Mnożymy $16$ przez $4$'
    why: 'Mnożymy liczby przed pierwiastkiem: $16 \cdot 4 = 64$.'
  - eq: 'V = 64\sqrt{2}\ \text{cm}^3'
result: 'Wysokość bryły wynosi **$H = 4\sqrt{2}\ \text{cm}$** (1 pkt), przekątna bryły **$D = 8\ \text{cm}$** (1 pkt), a objętość **$V = 64\sqrt{2}\ \text{cm}^3$** (1 pkt).'
```

## Samoocena – co warto powtórzyć?

Zsumuj punkty z obu części (maksymalnie **17 punktów**):
- **15–17 pkt:** Świetny wynik! Graniastosłupy proste i prawidłowe masz opanowane znakomicie – możesz śmiało przejść do rozdziału o ostrosłupach.
- **11–14 pkt:** Solidna baza! Sprawdź w tabeli poniżej, przy którym typie zadań uciekły punkty, i rozwiąż jeszcze po 1–2 przykłady z odpowiedniej lekcji.
- **0–10 pkt:** Warto na spokojnie wrócić do powtórki oraz wybranych lekcji z tabeli, zanim ruszysz dalej – w ostrosłupach twierdzenie Pitagorasa w 3D będzie bardzo potrzebne!

| Jeśli trudność sprawiło... | Wróć do lekcji |
|---|---|
| rozróżnienie graniastosłupa prostego od prawidłowego lub przekątna sześcianu (Zad. 1, 2, 3, Otw. 1) | Graniastosłupy proste i prawidłowe: budowa i przekątne |
| pole podstawy sześciokąta lub pole boczne (Zad. 5, Otw. 2) | Pole powierzchni graniastosłupów trójkątnych, czworokątnych i sześciokątnych |
| objętość, litry i zadania odwrotne z akwarium (Zad. 4, 6, 8) | Objętość graniastosłupów: baseny, opakowania i jednostki pojemności |
| kąt nachylenia przekątnej $30^\circ, 45^\circ, 60^\circ$ (Zad. 7, Otw. 3) | Warsztat: graniastosłupy z Pitagorasem i trójkątami szczególnymi |
