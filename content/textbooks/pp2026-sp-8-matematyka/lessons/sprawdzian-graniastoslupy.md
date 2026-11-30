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
idea: 'Obie przekątne są przeciwprostokątnymi trójkątów prostokątnych: przekątna podstawy – w połowie prostokąta $6 \times 8$, a przekątna bryły – w pionowym trójkącie o przyprostokątnych $d_p$ i $H$. W obu działa twierdzenie Pitagorasa.'
parts:
  - label: '(a) przekątna podstawy (1 pkt)'
    task: 'd_p^2 = 6^2 + 8^2'
    steps:
      - text: 'Przekątna dzieli prostokątną podstawę na dwa trójkąty prostokątne: boki $6$ i $8$ to przyprostokątne, a $d_p$ leży naprzeciw kąta prostego:'
        eq: 'd_p^2 = 6^2 + 8^2'
        op: 'Kwadraty i suma: $36 + 64$'
      - eq: 'd_p^2 = 100'
        op: 'Pierwiastkujemy'
        why: 'Długość jest dodatnia, a $10 \cdot 10 = 100$ – to trójka pitagorejska $3$, $4$, $5$ powiększona dwa razy.'
    final: 'd_p = 10\ \text{cm}'
  - label: '(b) przekątna bryły (1 pkt)'
    task: 'D^2 = d_p^2 + H^2'
    steps:
      - text: 'Wysokość $H = 24\ \text{cm}$ stoi pionowo, więc tworzy kąt prosty z przekątną podstawy $d_p = 10\ \text{cm}$. Przekątna bryły $D$ leży naprzeciw tego kąta:'
        eq: 'D^2 = 10^2 + 24^2'
        op: 'Kwadraty i suma: $100 + 576$'
      - eq: 'D^2 = 676'
        op: 'Pierwiastkujemy'
        why: 'Długość jest dodatnia, a $26 \cdot 26 = 676$ – to trójka pitagorejska $5$, $12$, $13$ powiększona dwa razy.'
    final: 'D = 26\ \text{cm}'
  - label: '(c) pole powierzchni całkowitej (1 pkt)'
    task: 'P_c = 2P_p + P_b'
    idea: 'Graniastosłup ma dwie jednakowe podstawy (dolną i górną) oraz ściany boczne. Ściany boczne rozłożone obok siebie tworzą jeden prostokąt: jeden jego bok to obwód podstawy, drugi – wysokość bryły.'
    steps:
      - text: 'Pole podstawy:'
        eq: 'P_p = 6 \cdot 8 = 48\ \text{cm}^2'
      - text: 'Obwód podstawy:'
        eq: 'O_p = 2 \cdot (6 + 8) = 28\ \text{cm}'
        op: 'Mnożymy obwód podstawy przez wysokość'
      - eq: 'P_b = 28 \cdot 24 = 672\ \text{cm}^2'
        op: 'Dodajemy dwie podstawy i pole boczne'
        why: 'Podstawy są dwie, więc pole podstawy liczymy dwa razy: $2 \cdot 48 = 96\ \text{cm}^2$.'
    final: 'P_c = 96 + 672 = 768\ \text{cm}^2'
result: '**(a)** $d_p = 10\ \text{cm}$ (1 pkt), **(b)** $D = 26\ \text{cm}$ (1 pkt), **(c)** $P_c = 768\ \text{cm}^2$ (1 pkt).'
```

```reveal
title: Zadanie otwarte 2 (3 pkt) – graniastosłup prawidłowy sześciokątny
prompt: 'Graniastosłup prawidłowy sześciokątny ma krawędź podstawy $a = 6\ \text{cm}$ i wysokość $H = 10\ \text{cm}$. Oblicz pole powierzchni całkowitej $P_c$ oraz objętość $V$ tej bryły.'
hint: 'Pamiętaj, że sześciokąt foremny składa się z $6$ przystających trójkątów równobocznych o boku $a$.'
idea: 'Sześciokąt foremny składa się z $6$ jednakowych trójkątów równobocznych o boku $a$ (połącz środek z wierzchołkami). Graniastosłup ma dwie takie podstawy i $6$ prostokątnych ścian bocznych $a \times H$, a jego objętość to pole jednej podstawy razy wysokość.'
parts:
  - label: 'a) pole podstawy (1 pkt)'
    task: 'P_p = 6 \cdot \frac{a^2\sqrt{3}}{4}'
    steps:
      - eq: 'P_p = 6 \cdot \frac{6^2\sqrt{3}}{4}'
        op: 'Jeden trójkąt: $\frac{36\sqrt{3}}{4} = 9\sqrt{3}$'
        why: 'Najpierw potęga ($6^2 = 36$), potem dzielenie ($36 : 4 = 9$). Do kwadratu podnosimy tylko bok, nie $\sqrt{3}$.'
      - eq: 'P_p = 6 \cdot 9\sqrt{3}'
        op: 'Mnożymy liczby: $6 \cdot 9 = 54$'
    final: 'P_p = 54\sqrt{3}\ \text{cm}^2'
  - label: 'b) pole powierzchni całkowitej (1 pkt)'
    task: 'P_c = 2P_p + P_b'
    steps:
      - text: 'Ścian bocznych jest $6$, każda to prostokąt $6\ \text{cm} \times 10\ \text{cm}$:'
        eq: 'P_b = 6 \cdot 6 \cdot 10 = 360\ \text{cm}^2'
        op: 'Dodajemy dwie podstawy: $2 \cdot 54\sqrt{3} = 108\sqrt{3}$'
        why: 'Składnika z $\sqrt{3}$ nie da się dokładnie połączyć z liczbą $360$ (tak jak w $108x + 360$), więc wynik zostaje sumą.'
    final: 'P_c = (108\sqrt{3} + 360)\ \text{cm}^2'
  - label: 'c) objętość (1 pkt)'
    task: 'V = P_p \cdot H'
    idea: 'Graniastosłup to warstwy podstawy ułożone jedna na drugiej do wysokości $H$ – dlatego bierzemy pole JEDNEJ podstawy ($54\sqrt{3}\ \text{cm}^2$).'
    steps:
      - eq: 'V = 54\sqrt{3} \cdot 10'
        op: 'Mnożymy liczby: $54 \cdot 10 = 540$'
        why: '$\sqrt{3}$ jest zwykłym czynnikiem iloczynu – przepisujemy go bez zmian.'
    final: 'V = 540\sqrt{3}\ \text{cm}^3'
result: 'Pole podstawy to $54\sqrt{3}\ \text{cm}^2$ (1 pkt), pole całkowite wynosi **$(108\sqrt{3} + 360)\ \text{cm}^2$** (1 pkt), a objętość **$540\sqrt{3}\ \text{cm}^3$** (1 pkt).'
```

```reveal
title: Zadanie otwarte 3 (3 pkt) – przekątna pod kątem 45°
prompt: 'Krawędź podstawy graniastosłupa prawidłowego czworokątnego ma długość $a = 4\ \text{cm}$, a przekątna bryły tworzy z płaszczyzną podstawy kąt $45^\circ$. Oblicz wysokość $H$, długość przekątnej bryły $D$ oraz objętość $V$ tego graniastosłupa.'
hint: 'Najpierw policz przekątną kwadratowej podstawy $d_p$, a potem spójrz na pionowy trójkąt prostokątny z kątem $45^\circ$.'
idea: 'Przekątna bryły, przekątna podstawy i pionowa krawędź tworzą trójkąt prostokątny z kątem $45^\circ$ przy podstawie. Trzeci kąt to też $45^\circ$, więc trójkąt jest połową kwadratu: przyprostokątne $d_p$ i $H$ są równe, a przeciwprostokątna $D$ jest od nich $\sqrt{2}$ razy dłuższa.'
parts:
  - label: 'a) wysokość (1 pkt)'
    steps:
      - text: 'Podstawa jest kwadratem o boku $4\ \text{cm}$, a przekątna kwadratu to bok razy $\sqrt{2}$:'
        eq: 'd_p = 4\sqrt{2}\ \text{cm}'
        op: 'Wysokość jest tak samo długa'
        why: 'Trójkąt ma dwa kąty po $45^\circ$, więc jest równoramienny – naprzeciw równych kątów leżą równe boki: $H = d_p$.'
    final: 'H = 4\sqrt{2}\ \text{cm}'
  - label: 'b) przekątna bryły (1 pkt)'
    steps:
      - text: 'Przekątna bryły jest przeciwprostokątną – $\sqrt{2}$ razy dłuższą od przyprostokątnej:'
        eq: 'D = 4\sqrt{2} \cdot \sqrt{2}'
        op: 'Korzystamy z tego, że $\sqrt{2} \cdot \sqrt{2} = 2$'
        why: 'Pierwiastek z $2$ to liczba, która pomnożona przez siebie daje $2$ – pierwiastek znika.'
    final: 'D = 4 \cdot 2 = 8\ \text{cm}'
  - label: 'c) objętość (1 pkt)'
    task: 'V = P_p \cdot H'
    steps:
      - eq: 'P_p = 4^2 = 16\ \text{cm}^2'
        op: 'Mnożymy pole podstawy przez wysokość'
        why: 'Objętość graniastosłupa to pole podstawy razy wysokość – warstwy podstawy ułożone jedna na drugiej do wysokości $H = 4\sqrt{2}\ \text{cm}$.'
      - eq: 'V = 16 \cdot 4\sqrt{2}'
        op: 'Mnożymy liczby: $16 \cdot 4 = 64$'
        why: '$\sqrt{2}$ jest zwykłym czynnikiem iloczynu – przepisujemy go bez zmian.'
    final: 'V = 64\sqrt{2}\ \text{cm}^3'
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
