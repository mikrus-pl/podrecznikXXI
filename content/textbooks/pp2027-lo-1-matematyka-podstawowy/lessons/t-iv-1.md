---
title: "Trójkąty podobne w zadaniach"
requirements: ["IV.1"]
minutes: 45
status: szkic
goals:
  - 'zrozumiesz podobieństwo figur jako proporcjonalne skalowanie bez zniekształceń, w którym kąty się nie zmieniają, a wszystkie boki rosną w skali k,'
  - 'zastosujesz trzy cechy podobieństwa trójkątów (KK, BBB, BKB) oraz poprawnie ułożysz proporcje odpowiadających sobie boków,'
  - 'wyjaśnisz, dlaczego przy skali podobieństwa k obwód rośnie k razy, natomiast pole rośnie aż k² razy,'
  - 'rozwiążesz praktyczne zadania z podobieństwa: pomiar wysokości drzewa z cienia, skalę mapy oraz trójkąty w trapezie.'
keywords: [trójkąty podobne, skala podobieństwa, cechy podobieństwa, cecha KK, stosunek pól, twierdzenie Talesa]
---

## Powiększanie zdjęcia na ekranie – intuicja podobieństwa

Kiedy otwierasz zdjęcie na ekranie telefonu i powiększasz je dwoma palcami, obraz rośnie **równomiernie we wszystkich kierunkach**. Twarz na zdjęciu nie staje się nagle spłaszczona ani rozciągnięta jak w krzywym zwierciadle. Dlaczego? Ponieważ:
1. Wszystkie **kąty** na zdjęciu pozostają dokładnie takie same.
2. Każda **odległość** (szerokość, wysokość, przekątna) rośnie dokładnie tyle samo razy – na przykład dwukrotnie albo trzykrotnie.

Dokładnie tak samo matematyka rozumie **figury podobne**. Dwa trójkąty są podobne (piszemy $\triangle ABC \sim \triangle A'B'C'$), jeśli jeden jest wiernym powiększeniem lub pomniejszeniem (ewentualnie obróconym lub odbitym lustrzanie) drugiego. Liczbę $k > 0$, która mówi, ile razy boki drugiego trójkąta są większe (lub mniejsze) od odpowiadających boków pierwszego, nazywamy **skalą podobieństwa**.

```callout
kind: wskazowka
title: Chcesz przypomnieć sobie proporcje, ułamki lub kwadraty liczb?
text: 'Zadania z podobieństwa polegają głównie na układaniu proporcji ułamkowych i liczeniu kwadratu skali $k^2$. Jeśli chcesz odświeżyć działania na ułamkach i potęgach, zajrzyj na chwilę do lekcji [Nawiasy, kolejność działań i ułamki bez paniki](/lekcja/pp2027-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc) oraz [Potęgi, pierwiastki i łączenie wszystkiego w jednym wzorze](/lekcja/pp2027-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki).'
```

## Trzy cechy podobieństwa trójkątów

Żeby sprawdzić, czy dwa trójkąty są podobne, **nie musisz mierzyć wszystkich trzech boków i wszystkich trzech kątów**. Wystarczy spełnić jedną z trzech skróconych reguł – tzw. **cech podobieństwa trójkątów**:

| cecha | pełna nazwa | co wystarczy sprawdzić? | kiedy przydaje się najbardziej? |
|---|---|---|---|
| **KK** | kąt–kąt | Dwa kąty jednego trójkąta są równe dwóm kątom drugiego (wtedy trzeci kąt też jest automatycznie równy, bo suma kątów w trójkącie to $180^\circ$). | **Numer 1 w zadaniach!** Trójkąty prostokątne, cienie, równoległe odcinki, trapezy. |
| **BBB** | bok–bok–bok | Stosunki długości wszystkich trzech par odpowiadających sobie boków są równe: $\frac{a'}{a} = \frac{b'}{b} = \frac{c'}{c} = k$. | Gdy znasz długości wszystkich boków obu trójkątów, ale żadnego kąta. |
| **BKB** | bok–kąt–bok | Dwie pary boków są proporcjonalne ($\frac{a'}{a} = \frac{b'}{b} = k$) **oraz** kąt zawarty **dokładnie między tymi bokami** jest równy w obu trójkątach. | Gdy masz wspólny kąt (albo kąty wierzchołkowe) i długości przyległych do niego boków. |

```callout
kind: uwaga
title: Najczęstszy błąd przy układaniu proporcji!
text: 'Zanim napiszesz ułamek $\frac{a_2}{a_1} = \frac{b_2}{b_1}$, upewnij się, że łączysz **odpowiadające sobie boki** – czyli boki leżące **naprzeciwko takich samych kątów**! Jeśli jeden trójkąt jest obrócony, nie sugeruj się tym, że oba boki leżą „na dole” rysunku. Zawsze podpisz równe kąty (np. $\alpha, \beta, \gamma$) i łącz boki leżące naprzeciw $\alpha$ z bokami naprzeciw $\alpha$.'
```

## Pułapka z polami: dlaczego pole rośnie k² razy, a nie k razy?

To jeden z ulubionych tematów zadań maturalnych – i zarazem jedno z najważniejszych praw geometrii. Wyobraź sobie kwadratowy kafelek o boku $1\ \text{m}$ i polu $1\ \text{m}^2$.
- Jeśli **podwoisz** bok ($k = 2$), nowy kwadrat ma bok $2\ \text{m}$. Ile małych kafelków zmieści się w środku? Nie dwa, lecz **$2 \cdot 2 = 4$**!
- Jeśli **potroisz** bok ($k = 3$), w nowym kwadracie zmieści się aż **$3 \cdot 3 = 9$** małych kafelków!

To samo dzieje się w **każdej** figurze płaskiej – w tym w każdym trójkącie. Kiedy wszystkie boki trójkąta pomnożysz przez skalę $k$:
- podstawa rośnie $k$ razy ($a' = k \cdot a$),
- wysokość również rośnie $k$ razy ($h' = k \cdot h$),
- **obwód** (suma boków) rośnie **$k$ razy**: $\text{Obw}' = k \cdot \text{Obw}$,
- natomiast **pole** rośnie aż **$k^2$ razy**:

$$
P' = \frac{1}{2} \cdot (k \cdot a) \cdot (k \cdot h) = k^2 \cdot \left(\frac{1}{2} a h\right) = k^2 \cdot P
$$

```callout
kind: ciekawostka
title: Paradoks pizzerii – jak nie przepłacić za pizzę?
text: 'Pizzeria sprzedaje pizzę o średnicy $20\ \text{cm}$ za $25\ \text{zł}$ oraz dużą pizzę o średnicy $40\ \text{cm}$ za $55\ \text{zł}$. Średnica wzrosła $k = 2$ razy, a cena tylko nieco ponad dwukrotnie. Ile razy więcej pizzy dostajesz? Koła są zawsze figurami podobnymi, więc powierzchnia rośnie **$k^2 = 2^2 = 4$ razy**! Jedna duża pizza $40\ \text{cm}$ to tyle samo jedzenia co **cztery** małe pizze $20\ \text{cm}$ (które kosztowałyby $100\ \text{zł}$).'
```

## Trzy klasyczne sytuacje z zadań

### 1. Mierzenie wysokości drzewa lub wieży z cienia (metoda Talesa)
Według przekazu historycznego grecki uczony Tales z Miletu zmierzył wysokość wielkiej piramidy Cheopsa bez wspinania się na nią – wystarczył zwykły kij i słońce!

Ponieważ Słońce jest niezwykle daleko, jego promienie padają na Ziemię równolegle. Dlatego słupek i jego cień tworzą z promieniem słonecznym trójkąt prostokątny **podobny (cecha KK!)** do trójkąta utworzonego przez drzewo i cień drzewa.

Przykład: słupek o wysokości $1{,}5\ \text{m}$ rzuca cień długości $2\ \text{m}$. W tej samej chwili pobliskie drzewo rzuca cień długości $12\ \text{m}$. Jaka jest wysokość $H$ drzewa?
- Skala podobieństwa cieni (i całych trójkątów) wynosi $k = \frac{12}{2} = 6$.
- Zatem drzewo jest $6$ razy wyższe od słupka:
$$
\frac{H}{1{,}5} = \frac{12}{2} \implies H = 1{,}5 \cdot 6 = 9\ \text{m}
$$

### 2. Skala mapy (odległość kontra powierzchnia)
Mapa turystyczna w skali $1 : 50\,000$ oznacza, że $1\ \text{cm}$ na mapie odpowiada $50\,000\ \text{cm} = 500\ \text{m} = 0{,}5\ \text{km}$ w terenie.
- Droga o długości $4\ \text{cm}$ na mapie ma w terenie $4 \cdot 0{,}5\ \text{km} = 2\ \text{km}$.
- A jezioro o powierzchni $4\ \text{cm}^2$ na tej samej mapie? Skoro $1\ \text{cm}$ odpowiada $0{,}5\ \text{km}$, to **$1\ \text{cm}^2$** odpowiada $(0{,}5\ \text{km})^2 = \mathbf{0{,}25\ \text{km}^2}$! Zatem jezioro ma w terenie powierzchnię $4 \cdot 0{,}25 = 1\ \text{km}^2$ (a nie $2\ \text{km}^2$!).

### 3. Trójkąty podobne w trapezie
Narysuj dowolny trapez o równoległych podstawach $AB$ i $CD$, a następnie poprowadź obie jego przekątne, które przecinają się w punkcie $S$. Powstają dwa trójkąty: dolny $\triangle ABS$ i górny $\triangle CDS$.
- Kąty przy wierzchołku $S$ są **kątami wierzchołkowymi**, więc są równe.
- Ponieważ podstawy $AB \parallel CD$, kąty $\angle SAB$ i $\angle SCD$ są **kątami naprzemianległymi**, więc też są równe.

Na mocy cechy **KK** trójkąty $\triangle ABS$ i $\triangle CDS$ są **zawsze podobne**! Skala podobieństwa jest od razu równa stosunkowi długości podstaw: $k = \frac{|AB|}{|CD|}$. Dzięki temu błyskawicznie wyznaczasz fragmenty przekątnych oraz stosunek pól tych dwóch trójkątów ($\frac{P_{ABS}}{P_{CDS}} = k^2$).

```steps
title: Plan rozwiązywania każdego zadania z podobieństwa
steps:
  - icon: 1️⃣
    title: Znajdź parę trójkątów i udowodnij podobieństwo
    text: 'Szukaj przede wszystkim kątów prostych, wspólnego kąta, kątów wierzchołkowych i równoległych prostych (cecha KK). Jeśli masz same boki, sprawdź proporcje (BBB).'
  - icon: 2️⃣
    title: Zaznacz odpowiadające sobie boki
    text: 'Dopasuj boki leżące naprzeciw równych kątów (albo najkrótszy z najkrótszym, najdłuższy z najdłuższym).'
  - icon: 3️⃣
    title: Ułóż proporcję i sprawdź, czy pytanie dotyczy długości, czy pola
    text: 'Dla długości boków, wysokości i obwodów używasz skali $k$. Dla pól powierzchni ZAWSZE używasz kwadratu skali $k^2$!'
done: Ten 3-etapowy schemat załatwia niemal każde zadanie geometryczne z podobieństwa!
```

## Ćwiczenia praktyczne

```match
title: Połącz sytuację ze skalą podobieństwa lub cechą
pairs:
  - { left: 'Boki trójkąta zwiększono 3 razy – ile razy wzrosło jego pole?', right: '9 razy (bo k² = 3²)' }
  - { left: 'Boki trójkąta zwiększono 3 razy – ile razy wzrósł jego obwód?', right: '3 razy (bo skala to k = 3)' }
  - { left: 'Pole trójkąta wzrosło 16 razy – ile razy wzrosły jego boki?', right: '4 razy (bo √16 = 4)' }
  - { left: 'Dwa trójkąty prostokątne mają po jednym równym kącie ostrym 37°.', right: 'Podobne z cechy KK' }
  - { left: 'Trójkąty o bokach 3, 4, 5 oraz 6, 8, 10.', right: 'Podobne z cechy BBB w skali k = 2' }
```

```reveal
title: 'Zadanie 1: Wysokość latarni z cienia'
prompt: 'Osoba o wzroście $1{,}8\ \text{m}$ stoi w słoneczny dzień obok latarni i rzuca cień długości $2{,}4\ \text{m}$. W tym samym momencie cień latarni ma długość $10\ \text{m}$. Oblicz wysokość latarni.'
hint: 'Ułóż proporcję: stosunek wysokości latarni do wzrostu osoby równa się stosunkowi długości ich cieni.'
answer: 'Oznaczmy wysokość latarni przez $H$. Z podobieństwa trójkątów prostokątnych (cecha KK) mamy: $\frac{H}{1{,}8} = \frac{10}{2{,}4}$ Mnożymy obie strony przez $1{,}8$: $H = \frac{10 \cdot 1{,}8}{2{,}4} = \frac{18}{2{,}4} = \frac{180}{24} = 7{,}5\ \text{m}$ Latarnia ma wysokość **$7{,}5\ \text{m}$**.'
```

```reveal
title: 'Zadanie 2: Pola i obwody trójkątów podobnych'
prompt: 'Trójkąt $T_1$ ma obwód $20\ \text{cm}$ i pole $18\ \text{cm}^2$. Trójkąt $T_2$ jest do niego podobny, a jego pole wynosi $50\ \text{cm}^2$. Oblicz obwód trójkąta $T_2$.'
hint: 'Ze stosunku pól $\frac{P_2}{P_1}$ wyznacz najpierw $k^2$, potem spierwiastkuj, aby dostać skalę $k$, i dopiero wtedy pomnóż obwód przez $k$.'
answer: 'Stosunek pól jest równy kwadratowi skali podobieństwa: $k^2 = \frac{P_2}{P_1} = \frac{50}{18} = \frac{25}{9}$ Ponieważ skala jest dodatnia ($k > 0$), wyciągamy pierwiastek: $k = \sqrt{\frac{25}{9}} = \frac{5}{3}$ Obwód rośnie $k$ razy, więc: $\text{Obw}_2 = \frac{5}{3} \cdot 20 = \frac{100}{3} = 33\frac{1}{3}\ \text{cm}$'
```

```reveal
title: 'Zadanie 3: Przekątne w trapezie'
prompt: 'W trapezie $ABCD$ podstawy mają długości $|AB| = 12\ \text{cm}$ oraz $|CD| = 4\ \text{cm}$. Przekątne przecinają się w punkcie $S$, a pole trójkąta $CDS$ wynosi $5\ \text{cm}^2$. Oblicz pole trójkąta $ABS$.'
hint: 'Trójkąty $ABS$ i $CDS$ są podobne (cecha KK). Znajdź skalę podobieństwa ze stosunku podstaw, a potem podnieś ją do kwadratu!'
answer: 'Skala podobieństwa trójkąta $ABS$ do trójkąta $CDS$ wynosi $k = \frac{|AB|}{|CD|} = \frac{12}{4} = 3$. Zatem pole trójkąta $ABS$ jest $k^2 = 3^2 = 9$ razy większe od pola trójkąta $CDS$: $P_{ABS} = 9 \cdot 5 = 45\ \text{cm}^2$'
```

## Sprawdź się

```quiz
title: Sprawdź się – trójkąty podobne
questions:
  - question: 'Trójkąt o bokach $4, 6, 8$ jest podobny do trójkąta, którego najkrótszy bok ma długość $10$. Jaką długość ma najdłuższy bok większego trójkąta?'
    options:
      - text: '$20$'
        correct: true
      - text: '$14$'
        feedback: 'W podobieństwie boki się **mnoży** przez skalę, a nie dodaje tę samą liczbę ($+6$)! Skala to $k = \frac{10}{4} = 2{,}5$, więc najdłuższy bok to $8 \cdot 2{,}5 = 20$.'
      - text: '$16$'
        feedback: 'Policz dokładnie skalę z najkrótszych boków: $k = \frac{10}{4} = 2{,}5$. Teraz pomnóż $8 \cdot 2{,}5 = 20$.'
      - text: '$18$'
        feedback: 'Najkrótszy bok wzrósł $2{,}5$ razy, więc najdłuższy również musi wzrosnąć $2{,}5$ razy: $8 \cdot 2{,}5 = 20$.'
  - question: 'Jeśli wszystkie boki trójkąta zwiększymy $5$ razy, to jego pole:'
    options:
      - text: 'wzrośnie $25$ razy.'
        correct: true
      - text: 'wzrośnie $5$ razy.'
        feedback: '$5$ razy wzrośnie obwód, natomiast pole rośnie z kwadratem skali: $k^2 = 5^2 = 25$.'
      - text: 'wzrośnie $10$ razy.'
        feedback: 'Podnosimy skalę do kwadratu ($5^2 = 25$), a nie mnożymy przez $2$.'
  - question: 'Która para trójkątów NA PEWNO jest podobna?'
    options:
      - text: 'Trójkąt o kątach $40^\circ$ i $65^\circ$ oraz trójkąt o kątach $65^\circ$ i $75^\circ$.'
        correct: true
      - text: 'Trójkąt równoramienny o kącie $50^\circ$ oraz trójkąt o kątach $50^\circ$ i $70^\circ$.'
        feedback: 'Nie wiadomo, czy w trójkącie równoramiennym kąt $50^\circ$ leży przy podstawie ($50^\circ, 50^\circ, 80^\circ$), czy przy wierzchołku ($50^\circ, 65^\circ, 65^\circ$) – w żadnym z przypadków nie dostaniesz $70^\circ$!'
      - text: 'Dwa dowolne trójkąty prostokątne.'
        feedback: 'Kąt prosty to tylko jeden równy kąt. Do cechy KK potrzeba jeszcze drugiego równego kąta.'
  - question: 'W dwóch trójkątach podobnych stosunek pól wynosi $49 : 9$. Jaki jest stosunek ich obwodów?'
    options:
      - text: '$7 : 3$'
        correct: true
      - text: '$49 : 9$'
        feedback: 'Stosunek obwodów równa się skali $k$, a nie $k^2$. Wyciągnij pierwiastek z $\frac{49}{9}$!'
      - text: '$24{,}5 : 4{,}5$'
        feedback: 'Aby z $k^2$ przejść do $k$, wyciągamy pierwiastek kwadratowy ($\sqrt{49} = 7, \sqrt{9} = 3$), a nie dzielimy przez $2$.'
  - question: 'Na mapie w skali $1 : 20\,000$ park zajmuje prostokąt o polu $3\ \text{cm}^2$. Jaką powierzchnię ma ten park w terenie (w hektarach, pamiętając że $1\ \text{ha} = 10\,000\ \text{m}^2$)?'
    options:
      - text: '$12\ \text{ha}$'
        correct: true
      - text: '$6\ \text{ha}$'
        feedback: '$1\ \text{cm}$ na mapie to $20\,000\ \text{cm} = 200\ \text{m}$. Zatem $1\ \text{cm}^2$ to $200\ \text{m} \cdot 200\ \text{m} = 40\,000\ \text{m}^2 = 4\ \text{ha}$. Dla $3\ \text{cm}^2$ mamy $3 \cdot 4 = 12\ \text{ha}$.'
      - text: '$0{,}6\ \text{ha}$'
        feedback: 'Pamiętaj, że przy powierzchni skalę trzeba podnieść do kwadratu: $1\ \text{cm}^2$ odpowiada $(200\ \text{m})^2 = 40\,000\ \text{m}^2 = 4\ \text{ha}$.'
```

## Podsumowanie

- Dwa trójkąty są **podobne**, gdy mają równe odpowiadające sobie kąty, a wszystkie boki jednego są $k$ razy dłuższe od odpowiadających boków drugiego ($k$ to **skala podobieństwa**).
- Podobieństwo wykazujemy jedną z trzech cech: **KK** (dwa równe kąty – najczęstsza!), **BBB** (wszystkie boki w tej samej proporcji) lub **BKB** (dwie pary boków proporcjonalne i równy kąt między nimi).
- Układając proporcję, zawsze łącz boki leżące **naprzeciw równych kątów**.
- Jeśli skala podobieństwa wynosi $k$, to długości boków, wysokości i **obwody** rosną **$k$ razy**, natomiast **pola powierzchni** rosną **$k^2$ razy**.
- Podobieństwo trójkątów pozwala mierzyć niedostępne wysokości z cienia, przeliczać powierzchnie na mapach i szybko rozwiązywać zadania z trapezami oraz prostymi równoległymi.
