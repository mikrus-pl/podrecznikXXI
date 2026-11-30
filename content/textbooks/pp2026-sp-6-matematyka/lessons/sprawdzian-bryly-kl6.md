---
title: 'Sprawdzian: geometria przestrzenna'
requirements: ["kl4-6.4.18", "kl4-6.4.20", "kl4-6.4.21", "kl4-6.4.22", "kl4-6.2.5", "kl4-6.2.6"]
minutes: 45
status: szkic
goals:
  - 'sprawdzisz umiejętność rozpoznawania brył i wyznaczania liczby ich wierzchołków, krawędzi oraz ścian,'
  - 'zweryfikujesz poprawność siatek i obliczysz pola powierzchni prostopadłościanów także bez jednej ściany,'
  - 'obliczysz objętość prostopadłościanów oraz brył z wycięciem i przeliczysz jednostki objętości na litry,'
  - 'ocenisz swój poziom opanowania całego rozdziału 7.'
keywords: [sprawdzian, bryły przestrzenne, graniastosłup, ostrosłup, siatka, pole powierzchni, objętość, litry]
---

## Zanim zaczniesz sprawdzian

Przygotuj czystą kartkę i długopis – nie zgaduj w pamięci tam, gdzie wystarczy szybki szkic bryły i dwa działania!

```callout
kind: wskazowka
title: Zasady pracy na sprawdzianie
text: |-
  - Przy każdym pytaniu uważnie sprawdź **jednostki** ($\text{cm}$, $\text{dm}$, $\text{m}$, $\text{l}$).
  - Zwracaj uwagę na słowa **„zamknięte”**, **„bez pokrywy”** oraz **„poziom wody”**.
  - Po zakończeniu quizu rozwiąż jeszcze dwa krótkie zadania otwarte na ocenę celującą!
```

## Część 1: Test przekrojowy (9 zadań)

```quiz
title: Sprawdzian z rozdziału 7 – Geometria przestrzenna
questions:
  - question: 'Ile wierzchołków ($W$), krawędzi ($K$) i ścian ($S$) ma graniastosłup siedmiokątny?'
    options:
      - text: '$W = 14,\ K = 21,\ S = 9$'
        correct: true
      - text: '$W = 8,\ K = 14,\ S = 8$'
        feedback: 'To są liczby dla ostrosłupa siedmiokątnego! Graniastosłup ma dwie podstawy: $2n$, $3n$, $n + 2$.'
      - text: '$W = 14,\ K = 21,\ S = 7$'
        feedback: '$7$ to tylko ściany boczne – dodaj jeszcze dwie podstawy!'
      - text: '$W = 14,\ K = 14,\ S = 9$'
    explanation: |
      Dla graniastosłupa o podstawie $n$-kątnej ($n = 7$) obliczamy osobno każdą wielkość:

      $$
      W = 2 \cdot 7 = 14
      $$

      $$
      K = 3 \cdot 7 = 21
      $$

      $$
      S = 7 + 2 = 9
      $$
  - question: 'Która z poniższych brył NIE jest wielościanem?'
    options:
      - text: 'Walec'
        correct: true
      - text: 'Ostrosłup trójkątny'
        feedback: 'Wszystkie ściany ostrosłupa trójkątnego to trójkąty (wielokąty), więc jest wielościanem.'
      - text: 'Sześcian'
        feedback: 'Wszystkie ściany sześcianu to kwadraty – to wielościan.'
      - text: 'Graniastosłup pięciokątny'
    explanation: 'Walec ma kołowe podstawy i zakrzywioną powierzchnię boczną – należy do brył obrotowych, nie do wielościanów.'
  - question: 'Pewien ostrosłup ma dokładnie $6$ wierzchołków. Jaka figura jest jego podstawą i ile ma wszystkich krawędzi?'
    options:
      - text: 'Podstawą jest pięciokąt, a ostrosłup ma $10$ krawędzi'
        correct: true
      - text: 'Podstawą jest sześciokąt, a ostrosłup ma $12$ krawędzi'
        feedback: 'Jeden z $6$ wierzchołków to wspólny czubek u góry! W samej podstawie zostaje więc $6 - 1 = 5$ wierzchołków.'
      - text: 'Podstawą jest pięciokąt, a ostrosłup ma $15$ krawędzi'
        feedback: '$15$ krawędzi ma graniastosłup pięciokątny. Ostrosłup ma $2n = 10$ krawędzi.'
      - text: 'Podstawą jest czworokąt, a ostrosłup ma $8$ krawędzi'
    explanation: |
      W ostrosłupie jeden wierzchołek jest na górze, a pozostałe w podstawie:

      $$
      n + 1 = 6
      $$

      Odejmujemy $1$ od obu stron, więc podstawą jest pięciokąt:

      $$
      n = 5
      $$

      Liczba wszystkich krawędzi ostrosłupa wynosi:

      $$
      K = 2 \cdot 5 = 10
      $$
  - question: 'Siatka graniastosłupa prostego składa się z dwóch przystających trójkątów o bokach $3\ \text{cm}$, $4\ \text{cm}$ i $5\ \text{cm}$ oraz trzech prostokątów o wysokości $10\ \text{cm}$. Jakie jest łączne pole tych trzech prostokątów (powierzchni bocznej)?'
    options:
      - text: '$120\ \text{cm}^2$'
        correct: true
      - text: '$60\ \text{cm}^2$'
        feedback: 'Obwód podstawy to $3 + 4 + 5 = 12\ \text{cm}$, a wysokość paska to $10\ \text{cm}$: $12 \cdot 10 = 120\ \text{cm}^2$.'
      - text: '$132\ \text{cm}^2$'
        feedback: '$132\ \text{cm}^2$ to pole całkowite razem z dwoma trójkątami (po $6\ \text{cm}^2$), a pytanie dotyczy tylko trzech prostokątów!'
      - text: '$100\ \text{cm}^2$'
    explanation: |
      Trzy prostokąty tworzą jeden długi pasek o szerokości równej obwodowi podstawy:

      $$
      3 + 4 + 5 = 12\ \text{cm}
      $$

      Mnożymy obwód podstawy przez wspólną wysokość $10\ \text{cm}$:

      $$
      12 \cdot 10 = 120\ \text{cm}^2
      $$
  - question: 'Jakie jest pole powierzchni całkowitej zamkniętego prostopadłościanu o krawędziach $8\ \text{cm}$, $5\ \text{cm}$ i $3\ \text{cm}$?'
    options:
      - text: '$158\ \text{cm}^2$'
        correct: true
      - text: '$79\ \text{cm}^2$'
        feedback: 'Każda z trzech obliczonych ścian występuje dwukrotnie! Pomnóż $79$ przez $2$.'
      - text: '$120\ \text{cm}^2$'
        feedback: '$8 \cdot 5 \cdot 3 = 120\ \text{cm}^3$ to objętość, a nie pole powierzchni!'
      - text: '$148\ \text{cm}^2$'
    explanation: |
      Najpierw obliczamy pola trzech różnych ścian prostopadłościanu:

      $$
      8 \cdot 5 + 8 \cdot 3 + 5 \cdot 3 = 40 + 24 + 15 = 79\ \text{cm}^2
      $$

      Każda ściana występuje dwukrotnie, więc mnożymy wynik przez $2$:

      $$
      P_c = 2 \cdot 79 = 158\ \text{cm}^2
      $$
  - question: 'Akwarium bez pokrywy ma długość $8\ \text{dm}$, szerokość $4\ \text{dm}$ i wysokość $5\ \text{dm}$. Ile decymetrów kwadratowych szkła potrzeba na jego sklejenie (dno i cztery ścianki boczne)?'
    options:
      - text: '$152\ \text{dm}^2$'
        correct: true
      - text: '$184\ \text{dm}^2$'
        feedback: '$184\ \text{dm}^2$ to pole zamkniętego akwarium z pokrywą. Odejmij górną ścianę ($32\ \text{dm}^2$)!'
      - text: '$120\ \text{dm}^2$'
        feedback: 'Dodaj jeszcze szklane dno ($8 \cdot 4 = 32\ \text{dm}^2$)!'
      - text: '$160\ \text{dm}^2$'
        feedback: '$8 \cdot 4 \cdot 5 = 160\ \text{dm}^3$ to pojemność w litrach, nie powierzchnia szkła!'
    explanation: |
      Obliczamy osobno pole dna oraz pole czterech ścian bocznych:

      $$
      P_{\text{dna}} = 8 \cdot 4 = 32\ \text{dm}^2
      $$

      $$
      P_b = 2 \cdot (8 \cdot 5) + 2 \cdot (4 \cdot 5)
      $$

      $$
      P_b = 80 + 40 = 120\ \text{dm}^2
      $$

      Dodajemy oba wyniki:

      $$
      32 + 120 = 152\ \text{dm}^2
      $$
  - question: 'W prostopadłościennym zbiorniku o podstawie $6\ \text{dm}$ na $5\ \text{dm}$ i wysokości $4\ \text{dm}$ znajduje się woda sięgająca do wysokości $3\ \text{dm}$. Ile litrów wody jest w tym zbiorniku?'
    options:
      - text: '$90\ \text{l}$'
        correct: true
      - text: '$120\ \text{l}$'
        feedback: '$120\ \text{l}$ to pojemność pełnego zbiornika (do wysokości $4\ \text{dm}$), a woda sięga tylko do $3\ \text{dm}$!'
      - text: '$900\ \text{l}$'
        feedback: 'Jeden decymetr sześcienny to dokładnie $1$ litr, więc $90\ \text{dm}^3 = 90\ \text{l}$.'
      - text: '$30\ \text{l}$'
    explanation: |
      Liczymy objętość samej wody (używamy wysokości $3\ \text{dm}$):

      $$
      V = 6 \cdot 5 \cdot 3 = 90\ \text{dm}^3
      $$

      Ponieważ $1\ \text{dm}^3 = 1\ \text{l}$, w zbiorniku jest dokładnie $90$ litrów wody.
  - question: 'Z drewnianego sześcianu o krawędzi $5\ \text{cm}$ wycięto na wylot kwadratowy tunel o przekroju $1\ \text{cm} \times 1\ \text{cm}$ i długości $5\ \text{cm}$. Jaką objętość ma powstała bryła?'
    options:
      - text: '$120\ \text{cm}^3$'
        correct: true
      - text: '$124\ \text{cm}^3$'
        feedback: 'Tunel przechodzi przez całą kostkę (ma długość $5\ \text{cm}$), więc jego objętość to $1 \cdot 1 \cdot 5 = 5\ \text{cm}^3$, a nie $1\ \text{cm}^3$!'
      - text: '$100\ \text{cm}^3$'
      - text: '$130\ \text{cm}^3$'
    explanation: |
      Obliczamy objętość pełnego sześcianu oraz wyciętego tunelu:

      $$
      V_{\text{sześcianu}} = 5^3 = 125\ \text{cm}^3
      $$

      $$
      V_{\text{tunelu}} = 1 \cdot 1 \cdot 5 = 5\ \text{cm}^3
      $$

      Odejmujemy objętość tunelu:

      $$
      125 - 5 = 120\ \text{cm}^3
      $$
  - question: 'Zbiornik na wodę ma pojemność $1{,}6\ \text{m}^3$. Ile pełnych kanistrów o pojemności $20\ \text{l}$ można napełnić wodą z tego pełnego zbiornika?'
    options:
      - text: '$80$ kanistrów'
        correct: true
      - text: '$8$ kanistrów'
        feedback: '$1{,}6\ \text{m}^3 = 1600\ \text{l}$ (mnożymy przez $1000$, nie przez $100$!). Podziel $1600$ przez $20$.'
      - text: '$800$ kanistrów'
        feedback: 'Sprawdź dzielenie: $1600 : 20 = 160 : 2 = 80$.'
      - text: '$32$ kanistry'
    explanation: |
      Najpierw zamieniamy metry sześcienne na litry ($1\ \text{m}^3 = 1000\ \text{l}$):

      $$
      1{,}6\ \text{m}^3 = 1600\ \text{l}
      $$

      Dzielimy pojemność zbiornika przez pojemność jednego kanistra:

      $$
      1600 : 20 = 80
      $$
```

## Część 2: Dwa zadania otwarte na dokładkę

Sprawdź, czy poradzisz sobie także bez gotowych podpowiedzi A–D!

```reveal
title: Zadanie otwarte A – dwa sześciany
prompt: 'Mały sześcian ma krawędź $3\ \text{cm}$, a duży sześcian ma krawędź $6\ \text{cm}$. Ile małych kostek zmieściłoby się (po przetopieniu lub ułożeniu) w dużym sześcianie?'
hint: 'Oblicz objętość obu sześcianów albo skorzystaj ze skali krawędzi ($6 : 3 = 2$).'
steps:
  - label: 'Krok 1 – Objętość małego sześcianu'
    eq: 'V_1 = 3^3 = 27\ \text{cm}^3'
    op: 'Obliczamy objętość dużego sześcianu o krawędzi $6\ \text{cm}$'
    why: 'Porównanie obu objętości pokaże, ile razy większa jest duża kostka.'
  - label: 'Krok 2 – Objętość dużego sześcianu'
    eq: 'V_2 = 6^3 = 216\ \text{cm}^3'
    op: 'Dzielimy objętość dużego sześcianu przez objętość małego'
    why: 'Iloraz mówi dokładnie, ile małych sześcianów zmieści się w dużym.'
  - label: 'Krok 3 – Liczba małych kostek'
    eq: '216 : 27 = 8'
    note: 'Szybszy sposób: krawędź jest $2$ razy dłuższa ($6 : 3 = 2$), więc wzdłuż długości, szerokości i wysokości zmieszczą się po $2$ kostki, czyli $2 \cdot 2 \cdot 2 = 8$ małych kostek!'
result: 'W dużym sześcianie zmieści się dokładnie **$8$ małych kostek**.'
```

```reveal
title: Zadanie otwarte B – tapetowanie ścian pokoju
prompt: 'Pokój ma długość $4\ \text{m}$, szerokość $3\ \text{m}$ i wysokość $2{,}5\ \text{m}$. Chcemy wytapetować wyłącznie cztery ściany (bez sufitu i podłogi), pomijając drzwi i okno o łącznej powierzchni $3\ \text{m}^2$. Ile metrów kwadratowych tapety należy położyć?'
hint: 'Policz pola dwóch ścian $4\ \text{m} \times 2{,}5\ \text{m}$ oraz dwóch ścian $3\ \text{m} \times 2{,}5\ \text{m}$, a potem odejmij $3\ \text{m}^2$.'
steps:
  - label: 'Krok 1 – Dwie dłuższe ściany (4 m × 2,5 m)'
    eq: '2 \cdot (4 \cdot 2{,}5) = 2 \cdot 10'
    op: 'Obliczamy iloczyn ($2 \cdot 10$)'
    why: 'Jedna dłuższa ściana ma pole $10\ \text{m}^2$, więc dwie identyczne dają $20\ \text{m}^2$.'
  - eq: 'P_1 = 20\ \text{m}^2'
    op: 'Obliczamy pole dwóch krótszych ścian ($3\ \text{m} \times 2{,}5\ \text{m}$)'
    why: 'Tapetujemy wszystkie cztery ściany boczne, bez podłogi i sufitu.'
  - label: 'Krok 2 – Dwie krótsze ściany (3 m × 2,5 m)'
    eq: '2 \cdot (3 \cdot 2{,}5) = 2 \cdot 7{,}5'
    op: 'Obliczamy iloczyn ($2 \cdot 7{,}5$)'
    why: 'Każda krótsza ściana ma $7{,}5\ \text{m}^2$, więc obie razem dają $15\ \text{m}^2$.'
  - eq: 'P_2 = 15\ \text{m}^2'
    op: 'Sumujemy powierzchnię wszystkich czterech ścian'
    why: 'Najpierw poznajemy pełne pole boczne pokoju.'
  - label: 'Krok 3 – Łączna powierzchnia ścian'
    eq: '20 + 15 = 35\ \text{m}^2'
    op: 'Odejmujemy powierzchnię okna i drzwi ($3\ \text{m}^2$)'
    why: 'Okna i drzwi nie tapetujemy, więc ich pole trzeba odjąć.'
  - label: 'Krok 4 – Powierzchnia do wytapetowania'
    eq: '35 - 3 = 32\ \text{m}^2'
result: 'Należy położyć **$32\ \text{m}^2$** tapety.'
```

## Podsumowanie i samoocena

- **8–9 poprawnych odpowiedzi w teście + oba zadania otwarte:** celujące wyczucie przestrzeni i pełna biegłość rachunkowa!
- **6–7 poprawnych odpowiedzi:** dobry wynik – przyjrzyj się dokładnie pytaniom, w których pojawił się błąd (często wystarczy uważniej sprawdzić jednostki albo liczbę ścian).
- **Mniej niż 6 poprawnych odpowiedzi:** przejrzyj tabele z lekcji powtórkowej i rozwiąż ponownie zadania z `reveal` z rozdziału 7.
- Świetna robota! Przed Tobą ostatni rozdział klasy VI – statystyka, strategie rozumowania oraz wielkie podsumowanie całego etapu IV–VI!
