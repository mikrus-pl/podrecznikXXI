---
title: "Objętość prostopadłościanu, brył złożonych i litry"
requirements: ["kl4-6.4.22", "kl4-6.2.5", "kl4-6.2.6"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, dlaczego objętość prostopadłościanu liczymy jako iloczyn długości, szerokości i wysokości (układanie kostek warstwami),
  - 'przeliczysz jednostki objętości i pojemności: mm³, cm³, dm³, m³, mililitry i litry (w tym 1 dm³ = 1000 cm³ = 1 l),'
  - obliczysz objętość brył zbudowanych z kilku prostopadłościanów metodą podziału lub dopełniania.
keywords: [objętość, prostopadłościan, sześcian, centymetr sześcienny, decymetr sześcienny, metr sześcienny, litr, mililitr, bryła złożona]
---

## Ile miejsca jest w środku pudełka?

W poprzedniej lekcji sprawdziliśmy, ile szkła potrzeba na ścianki akwarium. Teraz Igor i Lena stają przed drugim, równie ważnym pytaniem: **ile wody zmieści się w środku**?

Powierzchnia ścianek to **pole powierzchni** (mierzone kwadratami, np. $\text{cm}^2$). Natomiast ilość miejsca wewnątrz bryły to jej **objętość**. Nie mierzymy jej płaskimi kwadratami, tylko małymi **sześcianami jednostkowymi** – kostkami o krawędzi $1\text{ cm}$, $1\text{ dm}$ albo $1\text{ m}$.

```callout
kind: definicja
title: Sześcian jednostkowy i objętość
text: '**Centymetr sześcienny** ($1\text{ cm}^3$) to objętość sześcianu o krawędzi $1\text{ cm}$ (wielkości drobnej kostki cukru). **Objętość bryły** ($V$, od łacińskiego słowa *volumen*) informuje, ile takich jednakowych kostek jednostkowych mieści się dokładnie w jej wnętrzu.'
```

## Układamy kostki 1 cm³ warstwa po warstwie

Wyobraź sobie przezroczyste pudełko o długości **$5\text{ cm}$**, szerokości **$3\text{ cm}$** i wysokości **$4\text{ cm}$**. Wypełniamy je kostkami $1\text{ cm}^3$ jak klockami.

```steps
title: Skąd bierze się wzór na objętość prostopadłościanu?
steps:
  - icon: 🧱
    title: 'Krok 1: Jeden rządek przy dłuższym boku'
    text: 'Wzdłuż krawędzi o długości $5\text{ cm}$ ustawiamy równo **$5$ kostek** jedna obok drugiej.'
  - icon: 🟦
    title: 'Krok 2: Cała dolna warstwa (dno)'
    text: 'Pudełko ma szerokość $3\text{ cm}$, więc na dnie zmieszczą się dokładnie **$3$ takie rządki**. Cała pierwsza warstwa liczy $5 \cdot 3 = \mathbf{15}$ **kostek** (zauważ, że $15\text{ cm}^2$ to pole podstawy!).'
  - icon: 🗼
    title: 'Krok 3: Stawiamy kolejne warstwy w górę'
    text: 'Pudełko ma wysokość $4\text{ cm}$, więc ułożymy na sobie **$4$ identyczne warstwy** po $15$ kostek każda. Razem zmieści się $15 \cdot 4 = \mathbf{60}$ **kostek**, czyli objętość wynosi $60\text{ cm}^3$.'
  - icon: ✨
    title: 'Gotowy wzór – teraz wiesz, dlaczego działa!'
    text: 'Objętość prostopadłościanu o krawędziach $a$, $b$, $c$ (w tej samej jednostce!) to $V = a \cdot b \cdot c$. Dla **sześcianu** o krawędzi $a$ mamy $V = a \cdot a \cdot a = a^3$.'
done: Teraz pamiętam to obrazowo!
```

## Dlaczego 1 dm³ to dokładnie 1000 cm³ i dokładnie 1 litr?

Wielu osobom wydaje się na pierwszy rzut oka, że skoro $1\text{ dm} = 10\text{ cm}$, to $1\text{ dm}^3$ powinno być równe $10\text{ cm}^3$. Sprawdźmy to na kostkach!

Zbuduj w myślach duży sześcian o krawędzi **$1\text{ dm} = 10\text{ cm}$**:
- W jednym rządku na dnie mieści się **$10$ kostek** $1\text{ cm}^3$.
- Takich rządków na dnie mieści się **$10$**, więc pierwsza warstwa ma już $10 \cdot 10 = \mathbf{100}$ **kostek**!
- A ile takich warstw wejdzie w górę aż do wysokości $10\text{ cm}$? Kolejne **$10$ warstw**!

Zatem w jednym decymetrze sześciennym mieści się dokładnie:

$$1\text{ dm}^3 = 10 \cdot 10 \cdot 10\text{ cm}^3 = \mathbf{1000\text{ cm}^3}$$

I tu kryje się najwygodniejsza zależność w całej matematyce: jeśli wlejesz wodę z typowego **litrowego kartonu mleka** do pustego sześcianu o krawędzi $1\text{ dm}$ ($10\text{ cm}$), wypełni go ona po same brzegi! Właśnie dlatego:

```callout
kind: zapamietaj
title: 'Złoty most między objętością a litrami'
text: '$1\text{ litr (l)} = \mathbf{1\text{ dm}^3} = 1000\text{ cm}^3 = 1000\text{ mililitrów (ml)}$. Wynika stąd od razu, że **$1\text{ ml} = 1\text{ cm}^3$** (jedna malutka kosteczka to dokładnie $1\text{ ml}$ syropu na strzykawce!). A wielki sześcian $1\text{ m} \times 1\text{ m} \times 1\text{ m}$ mieści $10 \cdot 10 \cdot 10 = \mathbf{1000\text{ dm}^3} = \mathbf{1000\text{ litrów}}$!'
```

Sprawdź w tabeli, jak przeliczać wszystkie jednostki objętości i pojemności:

| Jednostka | Przeliczenie krok po kroku | Związek z litrami | Codzienny obraz |
|---|---|---|---|
| $1\text{ cm}^3$ | $10 \cdot 10 \cdot 10 = 1000\text{ mm}^3$ | $1\text{ cm}^3 = 1\text{ ml}$ | mała kostka cukru, $1\text{ ml}$ w strzykawce |
| $1\text{ dm}^3$ | $10 \cdot 10 \cdot 10 = 1000\text{ cm}^3$ | $1\text{ dm}^3 = 1\text{ l} = 1000\text{ ml}$ | litrowy karton soku lub mleka |
| $1\text{ m}^3$ | $10 \cdot 10 \cdot 10 = 1000\text{ dm}^3$ | $1\text{ m}^3 = 1000\text{ l}$ | ok. 5 pełnych wanien wody, duża paleta |

### Akwarium Igora – liczymy w decymetrach!

Akwarium Igora ma długość $60\text{ cm}$, szerokość $30\text{ cm}$ i wysokość $40\text{ cm}$. Jeśli chcemy podać pojemność w **litrach**, najwygodniej **od razu zamienić wymiary na decymetry**: $6\text{ dm}$, $3\text{ dm}$ i $4\text{ dm}$!
- Pełne akwarium mieści: $V = 6 \cdot 3 \cdot 4 = \mathbf{72\text{ dm}^3 = 72\text{ l}}$.
- Igor nalewa wodę tak, aby od górnej krawędzi zostało $5\text{ cm}$ ($0,5\text{ dm}$) luzu – czyli woda sięga na wysokość $4 - 0,5 = 3,5\text{ dm}$. Wtedy w akwarium jest $6 \cdot 3 \cdot 3,5 = 18 \cdot 3,5 = \mathbf{63\text{ l}}$ wody!

## Objętość brył złożonych z kilku prostopadłościanów

A co wtedy, gdy bryła ma kształt schodków, podium albo litery L? Działamy dokładnie tak samo jak przy polach figur złożonych – mamy dwie niezawodne strategie!

Wyobraź sobie drewniany stopień (schodki) o głębokości $4\text{ cm}$ i całkowitej długości $10\text{ cm}$. Niższa część ma wysokość $3\text{ cm}$, a na jej lewej połowie (o długości $5\text{ cm}$) stoi wyższy stopień podnoszący całość do $6\text{ cm}$.

1. **Strategia podziału (tnij i dodaj)**: rozcinamy schodki poziomo na dwa prostopadłościany:
   - dolna płyta: $10\text{ cm} \times 4\text{ cm} \times 3\text{ cm} \Rightarrow V_1 = 10 \cdot 4 \cdot 3 = 120\text{ cm}^3$,
   - górny stopień: $5\text{ cm} \times 4\text{ cm} \times 3\text{ cm} \Rightarrow V_2 = 5 \cdot 4 \cdot 3 = 60\text{ cm}^3$.
   - Łączna objętość: $V = 120 + 60 = \mathbf{180\text{ cm}^3}$.
2. **Strategia dopełniania (uzupełnij i odejmij)**: wyobrażamy sobie pełny blok $10\text{ cm} \times 4\text{ cm} \times 6\text{ cm}$, z którego wycięto prawy górny narożnik $5\text{ cm} \times 4\text{ cm} \times 3\text{ cm}$:
   - pełny blok: $10 \cdot 4 \cdot 6 = 240\text{ cm}^3$,
   - wycięta wnęka: $5 \cdot 4 \cdot 3 = 60\text{ cm}^3$,
   - objętość schodków: $240 - 60 = \mathbf{180\text{ cm}^3}$!

Obie metody dały identyczny wynik – możesz więc używać jednej do obliczenia, a drugiej do błyskawicznego sprawdzenia!

## Twoja kolej

```match
title: Połącz równe objętości i pojemności
pairs:
  - { left: '1 dm³', right: '1 litr (1000 cm³)' }
  - { left: '250 ml', right: '250 cm³ (ćwierć litra)' }
  - { left: '3,5 litra', right: '3500 cm³' }
  - { left: '2 m³', right: '2000 litrów' }
  - { left: '0,5 dm³', right: '500 ml' }
```

```order
title: Od najmniejszej do największej objętości
task: Uporządkuj podane objętości rosnąco (od najmniejszej do największej).
items:
  - '400 ml'
  - '0,8 dm³'
  - '1,5 litra'
  - '2400 cm³'
  - '0,01 m³'
```

```reveal
title: Zadanie 1 – karton soku jabłkowego
prompt: 'Karton soku jabłkowego ma kształt prostopadłościanu o podstawie $10\text{ cm} \times 5\text{ cm}$ i wysokości $20\text{ cm}$. Sprawdź obliczeniami, ile dokładnie litrów soku mieści się w tym kartonie.'
hint: 'Policz objętość w $\text{cm}^3$, a potem podziel przez $1000$ – albo od razu zamień wymiary na decymetry!'
answer: '**Sposób 1 (w centymetrach):** $V = 10 \cdot 5 \cdot 20 = 1000\text{ cm}^3 = 1\text{ dm}^3 = \mathbf{1\text{ litr}}$. **Sposób 2 (od razu w decymetrach):** $1\text{ dm} \cdot 0,5\text{ dm} \cdot 2\text{ dm} = \mathbf{1\text{ dm}^3 = 1\text{ litr}}$.'
```

```reveal
title: Zadanie 2 – podium dla zwycięzców (bryła złożona)
prompt: 'Bartek projektuje drewniane podium sportowe złożone z trzech przylegających do siebie prostopadłościanów o głębokości $50\text{ cm}$. Każdy z trzech stopni ma szerokość $60\text{ cm}$, a ich wysokości wynoszą kolejno: $40\text{ cm}$ (2. miejsce), $60\text{ cm}$ (1. miejsce) i $20\text{ cm}$ (3. miejsce). Oblicz łączną objętość podium w $\text{dm}^3$.'
hint: 'Zamień najpierw wszystkie wymiary z centymetrów na decymetry ($10\text{ cm} = 1\text{ dm}$), a potem policz objętość każdego z trzech prostopadłościanów i dodaj wyniki.'
answer: 'W decymetrach: głębokość $5\text{ dm}$, każda szerokość $6\text{ dm}$, wysokości $4\text{ dm}$, $6\text{ dm}$ oraz $2\text{ dm}$. Objętości trzech części: $V_2 = 6 \cdot 5 \cdot 4 = 120\text{ dm}^3$, $V_1 = 6 \cdot 5 \cdot 6 = 180\text{ dm}^3$, $V_3 = 6 \cdot 5 \cdot 2 = 60\text{ dm}^3$. Razem: $120 + 180 + 60 = \mathbf{360\text{ dm}^3}$ (czyli $0,36\text{ m}^3$). *(Sprytny skrót: podstawa każdego stopnia ma $6 \cdot 5 = 30\text{ dm}^2$, więc $30 \cdot (4 + 6 + 2) = 30 \cdot 12 = 360\text{ dm}^3$.)*'
```

```reveal
title: Zadanie 3 – napełnianie basenu ogrodowego
prompt: 'Basen ogrodowy ma kształt prostopadłościanu o długości $4\text{ m}$ i szerokości $2,5\text{ m}$. Nalewamy do niego wodę do głębokości $1,2\text{ m}$. Ile metrów sześciennych i ile litrów wody znajduje się w basenie?'
hint: 'Pomnóż wymiary w metrach ($4 \cdot 2,5$ daje wygodną dziesiątkę!), a potem pamiętaj, że $1\text{ m}^3 = 1000\text{ l}$.'
answer: 'Objętość wody w metrach sześciennych: $V = 4 \cdot 2,5 \cdot 1,2 = 10 \cdot 1,2 = \mathbf{12\text{ m}^3}$. Ponieważ $1\text{ m}^3 = 1000\text{ litrów}$, w basenie znajduje się $12 \cdot 1000 = \mathbf{12\,000\text{ litrów}}$ wody.'
```

## Sprawdź się

```quiz
title: Pięć pytań o objętość i litry
questions:
  - question: 'Jaką objętość ma prostopadłościan o krawędziach $8\text{ cm}$, $5\text{ cm}$ i $3\text{ cm}$?'
    options:
      - text: '$120\text{ cm}^3$'
        correct: true
      - text: '$158\text{ cm}^3$'
        feedback: '$158\text{ cm}^2$ to pole powierzchni całkowitej tego prostopadłościanu, a nie objętość!'
      - text: '$64\text{ cm}^3$'
        feedback: '$4 \cdot (8 + 5 + 3) = 64\text{ cm}$ to suma długości krawędzi.'
      - text: '$40\text{ cm}^3$'
        feedback: '$8 \cdot 5 = 40$ to liczba kostek tylko w jednej warstwie – pomnóż jeszcze przez $3$ warstwy!'
    explanation: '$V = 8 \cdot 5 \cdot 3 = 40 \cdot 3 = 120\text{ cm}^3$.'
  - question: 'Ile litrów wody zmieści się w pełnym akwarium o wymiarach $50\text{ cm} \times 40\text{ cm} \times 30\text{ cm}$?'
    options:
      - text: '60 litrów'
        correct: true
      - text: '600 litrów'
        feedback: '$50 \cdot 40 \cdot 30 = 60\,000\text{ cm}^3$. Aby zamienić na litry ($\text{dm}^3$), dzielimy przez $1000$ (skreślamy trzy zera), a nie przez $100$!'
      - text: '6 litrów'
        feedback: 'Zamień najpierw na decymetry: $5\text{ dm} \cdot 4\text{ dm} \cdot 3\text{ dm} = 60\text{ dm}^3 = 60\text{ l}$.'
      - text: '120 litrów'
        feedback: 'Sprawdź mnożenie: $5 \cdot 4 \cdot 3 = 60$.'
    explanation: '$50\text{ cm} = 5\text{ dm}$, $40\text{ cm} = 4\text{ dm}$, $30\text{ cm} = 3\text{ dm}$, zatem $V = 5 \cdot 4 \cdot 3 = 60\text{ dm}^3 = 60\text{ l}$.'
  - question: 'Ile centymetrów sześciennych wynosi $2,5\text{ dm}^3$?'
    options:
      - text: '$2500\text{ cm}^3$'
        correct: true
      - text: '$250\text{ cm}^3$'
        feedback: '$250$ byłoby dla $\text{dm}^2$ na $\text{cm}^2$ (razy $100$), ale przy objętości mnożymy razy $1000$!'
      - text: '$25\text{ cm}^3$'
        feedback: 'Razy $10$ przeliczamy tylko długość ($\text{dm}$ na $\text{cm}$), a przy objętości mnożymy przez $10 \cdot 10 \cdot 10 = 1000$.'
      - text: '$25\,000\text{ cm}^3$'
        feedback: 'Przesuń przecinek w $2,5$ o trzy miejsca w prawo: $2,5 \cdot 1000 = 2500$.'
  - question: 'Jeśli krawędź sześcianu powiększymy dwukrotnie (z $2\text{ cm}$ do $4\text{ cm}$), ile razy wzrośnie jego objętość?'
    options:
      - text: '8 razy'
        correct: true
      - text: '2 razy'
        feedback: 'Wszystkie trzy wymiary (długość, szerokość i wysokość) rosną 2 razy!'
      - text: '4 razy'
        feedback: '4 razy rośnie pole powierzchni, a objętość rośnie $2 \cdot 2 \cdot 2 = 8$ razy!'
      - text: '6 razy'
        feedback: 'Sprawdź: $2^3 = 8\text{ cm}^3$, a $4^3 = 64\text{ cm}^3$. Ile to $64 : 8$?'
    explanation: '$2 \cdot 2 \cdot 2 = 8$: do sześcianu $4 \times 4 \times 4$ wchodzi dokładnie $8$ kostek $2 \times 2 \times 2$!'
  - question: 'Z drewnianego prostopadłościanu $6\text{ cm} \times 4\text{ cm} \times 5\text{ cm}$ wycięto w narożniku sześcian o krawędzi $2\text{ cm}$. Jaka jest objętość pozostałej bryły?'
    options:
      - text: '$112\text{ cm}^3$'
        correct: true
      - text: '$114\text{ cm}^3$'
        feedback: 'Objętość wyciętego sześcianu to $2 \cdot 2 \cdot 2 = 8\text{ cm}^3$, a nie $2 \cdot 3 = 6\text{ cm}^3$.'
      - text: '$118\text{ cm}^3$'
        feedback: 'Od $120\text{ cm}^3$ odejmujemy $2^3 = 8\text{ cm}^3$, nie $2\text{ cm}^3$.'
      - text: '$128\text{ cm}^3$'
        feedback: 'Sześcian został wycięty (odejmujemy), a nie doklejony!'
    explanation: 'Cały blok miał $6 \cdot 4 \cdot 5 = 120\text{ cm}^3$, wycięty sześcian $2^3 = 8\text{ cm}^3$, więc zostaje $120 - 8 = 112\text{ cm}^3$.'
```

## Podsumowanie

- **Objętość prostopadłościanu** liczymy jako liczbę kostek w dolnej warstwie pomnożoną przez liczbę warstw: $V = a \cdot b \cdot c$ (a dla sześcianu $V = a^3$).
- Jednostki objętości przeliczamy **co $1000$**: $1\text{ dm}^3 = 1000\text{ cm}^3$ i $1\text{ m}^3 = 1000\text{ dm}^3$.
- Zapamiętaj przelicznik pojemności: **$1\text{ litr} = 1\text{ dm}^3 = 1000\text{ cm}^3 = 1000\text{ ml}$** oraz **$1\text{ m}^3 = 1000\text{ litrów}$**.
- Objętość **bryły złożonej** z kilku prostopadłościanów wyznaczamy przez **podział** na proste części i dodanie ich objętości albo przez **dopełnienie** do większego prostopadłościanu i odjęcie wyciętej wnęki.
