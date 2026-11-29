---
title: "Proporcjonalność prosta i podział proporcjonalny"
requirements: ["kl7-8.1.10"]
minutes: 45
status: szkic
goals:
  - 'rozpoznasz wielkości wprost proporcjonalne po stałym ilorazie $\frac{y}{x} = a$ i odróżnisz je od zależności z opłatą stałą,'
  - 'wyznaczysz brakującą wartość w proporcji prostej metodą jednej jednostki oraz za pomocą proporcji,'
  - 'podzielisz kwotę, masę lub kąt proporcjonalnie na dwie albo trzy części metodą „jednej porcji $x$”,'
  - 'sprawdzisz poprawność podziału proporcjonalnego w dwóch szybkich krokach.'
keywords: [proporcjonalność prosta, współczynnik proporcjonalności, stosunek, podział proporcjonalny, proporcja]
---

## Dwa rachunki, ale zupełnie inne reguły

Wyobraź sobie dwie sobotnie sytuacje:

1. **Na targu:** Kilogram jabłek kosztuje $6\ \text{zł}$. Kupujesz $2\ \text{kg}$ i płacisz $12\ \text{zł}$. Kupujesz $3\ \text{kg}$ – płacisz $18\ \text{zł}$. Jeśli nic nie kupisz ($0\ \text{kg}$), płacisz $0\ \text{zł}$.
2. **W taksówce:** Opłata za samo wejście (tzw. trzaśnięcie drzwiami) wynosi $10\ \text{zł}$, a każdy przejechany kilometr kosztuje $3\ \text{zł}$. Za $1\ \text{km}$ płacisz $13\ \text{zł}$, za $2\ \text{km}$ płacisz $16\ \text{zł}$, a za $4\ \text{km}$ – $22\ \text{zł}$.

Spójrz na różnicę: na targu **dwa razy więcej jabłek to dokładnie dwa razy wyższy rachunek** ($12\ \text{zł}$ wobec $6\ \text{zł}$). A w taksówce? Dwa razy dłuższa trasa ($2\ \text{km}$ zamiast $1\ \text{km}$) NIE kosztuje dwa razy więcej ($16\ \text{zł}$, a nie $26\ \text{zł}$!).

Ta pierwsza, idealnie „uczciwa” zależność to właśnie **proporcjonalność prosta**.

## Kiedy dwie wielkości są wprost proporcjonalne?

```scene
model: matematyka/tabela-proporcji
title: Ile razy więcej biletów – tyle razy więcej złotych
caption: 'Górna oś liczy bilety, dolna – złote. Pionowe kreski spinają liczbę biletów z ich ceną. Przesuń suwak: skok na górnej osi pociąga taki sam skok na dolnej.'
height: 440
params: { tryb: osie, para: bilety }
controls:
  - { id: n, label: Liczba biletów, type: slider, min: 1, max: 10, step: 1, value: 4 }
steps:
  - title: Znana para
    text: 'Cztery jednakowe bilety do kina kosztują $36\ \text{zł}$. Kreska spina $4$ na osi biletów z $36$ na osi złotych.'
    focus: para
    state: { n: 4, dodaj: false }
  - title: Dwa razy więcej
    text: '$8$ biletów to $2$ razy więcej niż $4$. Na dolnej osi taki sam skok: $36 \cdot 2 = 72\ \text{zł}$.'
    focus: skok
    state: { n: 8, dodaj: false }
  - title: Przez jeden bilet
    text: 'Z $4$ na $7$ nie ma prostego skoku – idziemy przez **jeden bilet**: $36 : 4 = 9\ \text{zł}$, potem $7 \cdot 9 = 63\ \text{zł}$.'
    focus: skok
    state: { n: 7, dodaj: false }
  - title: Stały iloraz
    text: 'W każdej parze $\frac{y}{x}$ to ta sama liczba: $\frac{36}{4} = \frac{72}{8} = \frac{63}{7} = 9$. To **współczynnik proporcjonalności** – cena jednego biletu, więc $y = 9x$.'
    focus: kreski
    state: { n: 10, dodaj: false }
  - title: Zero biletów – zero złotych
    text: 'Jeden bilet to $9\ \text{zł}$, a zero biletów – $0\ \text{zł}$: obie osie zaczynają się od zera w tym samym miejscu. W taksówce za $0\ \text{km}$ płacisz już $10\ \text{zł}$ opłaty startowej – to nie jest proporcjonalność prosta.'
    state: { n: 1, dodaj: false }
parts:
  - id: os-sztuk
    name: Oś biletów
    text: 'Liczba kupowanych biletów ($x$).'
  - id: os-zlotych
    name: Oś złotych
    text: 'Koszt ($y$). Podziałka dobrana tak, żeby każda liczba biletów stała dokładnie nad swoją ceną.'
  - id: para
    name: Znana para
    text: 'Od niej zaczynamy: $4$ bilety – $36\ \text{zł}$.'
  - id: skok
    name: Skok
    text: 'Ile razy więcej biletów – tyle razy więcej złotych. Ten sam skok na obu osiach.'
  - id: kreski
    name: Kreski w równych odstępach
    text: 'Proporcjonalność widać po tym, że kreski stoją w równych odstępach na obu osiach.'
```

```callout
kind: definicja
title: Wielkości wprost proporcjonalne
text: 'Dwie wielkości dodatnie $x$ i $y$ są **wprost proporcjonalne**, gdy ile razy wzrośnie (lub zmaleje) pierwsza z nich, **tyle samo razy** wzrośnie (lub zmaleje) druga. Oznacza to, że ich iloraz $\frac{y}{x} = a$ jest **zawsze stały** (taki sam dla każdej pary), czyli $y = a \cdot x$. Liczbę $a$ nazywamy **współczynnikiem proporcjonalności**.'
```

Jak błyskawicznie sprawdzić w tabeli, czy wielkości są wprost proporcjonalne? **Podziel w każdej kolumnie $y$ przez $x$!**

**Tabela A (zakup jabłek po $6\ \text{zł/kg}$):**

| masa $x$ ($\text{kg}$) | $1$ | $2$ | $3$ | $5$ |
|---|---|---|---|---|
| koszt $y$ ($\text{zł}$) | $6$ | $12$ | $18$ | $30$ |
| iloraz $\frac{y}{x}$ | $\frac{6}{1} = 6$ | $\frac{12}{2} = 6$ | $\frac{18}{3} = 6$ | $\frac{30}{5} = 6$ |

Iloraz w każdej kolumnie to $6$ – **to jest proporcjonalność prosta** ($y = 6x$). Zauważ też, że dla $x = 0$ zawsze dostajemy $y = 0$.

**Tabela B (przejazd taksówką: $10\ \text{zł}$ start + $3\ \text{zł/km}$):**

| trasa $x$ ($\text{km}$) | $1$ | $2$ | $4$ | $10$ |
|---|---|---|---|---|
| koszt $y$ ($\text{zł}$) | $13$ | $16$ | $22$ | $40$ |
| iloraz $\frac{y}{x}$ | $13$ | $8$ | $5{,}5$ | $4$ |

Ilorazy są różne ($13 \neq 8$), a dla $0\ \text{km}$ opłata wynosi $10\ \text{zł} \neq 0$ – **to NIE jest proporcjonalność prosta!**

```callout
kind: uwaga
title: Nie daj się nabrać na „im więcej, tym więcej”!
text: 'Samo to, że obie wielkości rosną razem, **nie wystarcza** do proporcjonalności prostej! Przykładami zależności, które NIE są proporcjonalnością prostą, są: koszt z opłatą stałą (taksówka, abonament z aktywacją), wiek dziecka i jego wzrost, a także **bok kwadratu i jego pole** (gdy bok rośnie $2$ razy, pole rośnie aż $4$ razy!).'
```

### Jak wyznaczać brakującą wartość?

*Przykład:* Samochód na równej trasie spala $6{,}5\ \text{l}$ paliwa na $100\ \text{km}$. Ile paliwa zużyje na $240\ \text{km}$ przy tym samym stylu jazdy?

Ponieważ zużycie paliwa jest wprost proporcjonalne do przejechanej drogi, mamy dwa wygodne sposoby:

1. **Przez wartość jednostkową ($1\ \text{km}$):**
   Na $1\ \text{km}$ auto spala $6{,}5 : 100 = 0{,}065\ \text{l}$.
   Na $240\ \text{km}$ spali $240 \cdot 0{,}065 = 15{,}6\ \text{l}$.
2. **Z równości ilorazów (proporcja):**
   $$\frac{x}{240} = \frac{6{,}5}{100}$$
   Mnożymy obie strony przez $240$:
   $$x = \frac{240 \cdot 6{,}5}{100} = \frac{1560}{100} = 15{,}6\ \text{l}$$

## Podział proporcjonalny: metoda „jednej porcji x”

Często trzeba sprawiedliwie podzielić nagrodę, składniki przepisu albo kąty figury nie po równo, lecz **w zadanym stosunku** – na przykład $2 : 3$ albo $1 : 2 : 5$.

*Przykład 1 (dwie części):* Maja i Antek kupili wspólnie los na loterii. Maja dołożyła $20\ \text{zł}$, a Antek $30\ \text{zł}$ (czyli ich wkłady mają się do siebie jak $20 : 30 = 2 : 3$). Wygrali $450\ \text{zł}$. Jak podzielić wygraną sprawiedliwie, w stosunku $2 : 3$?

Zamiast zgadywać, wyobraź sobie, że dzielimy całą nagrodę na **jednakowe porcje** wielkości $x$: Maja dostaje $2$ takie porcje ($2x$), a Antek dostaje $3$ takie porcje ($3x$).

```steps
title: 'Podział 450 zł w stosunku 2 : 3 metodą jednej porcji'
steps:
  - icon: 🧩
    title: 'Krok 1: Policz, ile jest wszystkich porcji'
    text: 'Maja bierze $2x$, Antek bierze $3x$. Razem mamy $2x + 3x = 5x$, czyli $5$ równych porcji.'
  - icon: ➗
    title: 'Krok 2: Wyznacz jedną porcję x'
    text: 'Skoro $5x = 450\ \text{zł}$, to jedna porcja wynosi $x = 450 : 5 = 90\ \text{zł}$.'
  - icon: 🎁
    title: 'Krok 3: Pomnóż liczbę porcji przez x'
    text: 'Maja dostaje $2 \cdot 90 = 180\ \text{zł}$, a Antek dostaje $3 \cdot 90 = 270\ \text{zł}$.'
  - icon: ✅
    title: 'Krok 4: Podwójne sprawdzenie'
    text: 'Suma: $180 + 270 = 450\ \text{zł}$ (zgadza się!). Stosunek: $180 : 270 = 2 : 3$ (zgadza się!).'
done: Metoda jednej porcji działa dla dowolnej liczby części!
```

*Przykład 2 (trzy części):* Aby przygotować mocny beton, murarz miesza cement, piasek i żwir w stosunku **$1 : 2 : 5$**. Ile kilogramów każdego składnika potrzeba na $400\ \text{kg}$ suchej mieszanki?

- Zapisujemy części jako $1x$, $2x$ oraz $5x$.
- Równanie: $1x + 2x + 5x = 400 \implies 8x = 400 \implies x = 50\ \text{kg}$.
- Wynik:
  - cement: $1 \cdot 50 = 50\ \text{kg}$,
  - piasek: $2 \cdot 50 = 100\ \text{kg}$,
  - żwir: $5 \cdot 50 = 250\ \text{kg}$.
- Sprawdzenie: $50 + 100 + 250 = 400\ \text{kg}$.

*Przykład 3 (geometria!):* Kąty w trójkącie pozostają w stosunku **$2 : 3 : 4$**. Jakie są miary tych kątów?
Wiemy, że suma kątów każdego trójkąta to $180^\circ$. Zatem:

$$
\begin{aligned}
2x + 3x + 4x &= 180^\circ \\
9x &= 180^\circ \\
x &= 20^\circ
\end{aligned}
$$

Kąty tego trójkąta mają miary: $40^\circ$, $60^\circ$ oraz $80^\circ$ (suma: $40^\circ + 60^\circ + 80^\circ = 180^\circ$).

```callout
kind: wskazowka
title: Czy w stosunku można upraszczać liczby jak w ułamku?
text: 'Tak! Stosunek $20 : 30$ to dokładnie to samo co $2 : 3$, a stosunek $15 : 25 : 40$ można podzielić przez $5$ i zapisać prościej jako $3 : 5 : 8$. Dzięki temu liczysz na mniejszych liczbach.'
```

## Poćwicz rozpoznawanie i podział

```match
title: Oceń, czy zależność jest proporcjonalnością prostą
pairs:
  - { left: 'liczba jednakowych biletów do kina i łączna cena', right: 'TAK – stały iloraz równy cenie jednego biletu' }
  - { left: 'czas jazdy ze stałą prędkością i przebyta droga', right: 'TAK – stały iloraz równy prędkości' }
  - { left: 'długość boku kwadratu i jego pole', right: 'NIE – dwukrotny wzrost boku daje czterokrotny wzrost pola' }
  - { left: 'liczba wysłanych SMS-ów przy stałym abonamencie $30\ \text{zł} + 0{,}20\ \text{zł}$ za SMS', right: 'NIE – przeszkadza opłata stała $30\ \text{zł}$' }
```

```reveal
title: 'Zadanie 1: Podział nagrody dla trzech zespołów'
prompt: 'Kwotę $360\ \text{zł}$ trzeba podzielić między trzy zespoły w stosunku $3 : 4 : 5$. Ile złotych otrzyma każdy zespół?'
hint: 'Oznacz części jako $3x$, $4x$ i $5x$. Zsumuj wszystkie porcje i przyrównaj do $360$.'
answer: '$3x + 4x + 5x = 360 \implies 12x = 360 \implies x = 30\ \text{zł}$. Poszczególne zespoły otrzymają: $3 \cdot 30 = 90\ \text{zł}$, $4 \cdot 30 = 120\ \text{zł}$ oraz $5 \cdot 30 = 150\ \text{zł}$. Sprawdzenie: $90 + 120 + 150 = 360\ \text{zł}$.'
```

```reveal
title: 'Zadanie 2: Sprawdź tabelę i uzupełnij brakującą liczbę'
prompt: 'Dla trzech par liczb $(x, y)$ zmierzono: $(2, 7)$, $(4, 14)$, $(6, 21)$. Czy wielkości $x$ i $y$ są wprost proporcjonalne? Jeśli tak, wyznacz $y$ dla $x = 10$.'
hint: 'Policz iloraz $\frac{y}{x}$ dla każdej z trzech par i sprawdź, czy za każdym razem wychodzi ta sama liczba.'
answer: 'Sprawdzamy ilorazy: $\frac{7}{2} = 3{,}5$, $\frac{14}{4} = 3{,}5$, $\frac{21}{6} = 3{,}5$. Iloraz jest stały i wynosi $a = 3{,}5$, więc wielkości są wprost proporcjonalne ($y = 3{,}5 \cdot x$). Dla $x = 10$ otrzymujemy $y = 3{,}5 \cdot 10 = 35$.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Która z poniższych par wielkości jest wprost proporcjonalna?'
    options:
      - text: 'Masa kupionych pomarańczy i zapłacona kwota (przy stałej cenie $8\ \text{zł/kg}$).'
        correct: true
      - text: 'Długość trasy taksówką i cena kursu (opłata startowa $9\ \text{zł}$ plus $3\ \text{zł/km}$).'
        feedback: 'Opłata startowa sprawia, że iloraz ceny i długości trasy nie jest stały – dla $0\ \text{km}$ płacisz już $9\ \text{zł}$.'
      - text: 'Długość boku kwadratu i jego pole.'
        feedback: 'Gdy bok kwadratu rośnie $2$ razy, pole rośnie $2^2 = 4$ razy, a nie $2$ razy.'
      - text: 'Wiek ucznia i jego wzrost.'
        feedback: 'Dwudziestolatek nie jest dwa razy wyższy od dziesięciolatka – iloraz wzrostu i wieku nie jest stały.'
  - question: 'Wielkości $x$ i $y$ są wprost proporcjonalne. Dla $x = 4$ wartość $y$ wynosi $18$. Ile wynosi $y$ dla $x = 10$?'
    options:
      - text: '$45$'
        correct: true
      - text: '$24$'
        feedback: 'W proporcjonalności prostej nie dodajemy tej samej liczby ($+6$)! Wyznaczamy stały iloraz $a = \frac{18}{4} = 4{,}5$, więc dla $x = 10$ mamy $y = 4{,}5 \cdot 10 = 45$.'
      - text: '$36$'
        feedback: '$36$ byłoby dla $x = 8$ (dwa razy więcej niż $4$). Dla $x = 10$ mamy $2{,}5$ razy więcej niż $4$, czyli $2{,}5 \cdot 18 = 45$.'
      - text: '$40$'
        feedback: 'Policz dokładnie współczynnik proporcjonalności: $a = 18 : 4 = 4{,}5$, zatem $y = 4{,}5 \cdot 10 = 45$.'
  - question: 'Mieszankę $140\ \text{g}$ bakalii podzielono między orzechy i rodzynki w stosunku $2 : 5$. Ile gramów waży większa część?'
    options:
      - text: '$100\ \text{g}$'
        correct: true
      - text: '$40\ \text{g}$'
        feedback: '$40\ \text{g}$ to mniejsza część ($2x$). Większa część to $5x = 5 \cdot 20 = 100\ \text{g}$.'
      - text: '$70\ \text{g}$'
        feedback: 'To byłby podział po połowie ($1 : 1$). Tutaj mamy $2 + 5 = 7$ porcji po $20\ \text{g}$, więc większa część ma $5 \cdot 20 = 100\ \text{g}$.'
      - text: '$112\ \text{g}$'
        feedback: 'Sprawdź liczbę wszystkich porcji: $2 + 5 = 7$, stąd jedna porcja $x = 140 : 7 = 20\ \text{g}$, a $5 \cdot 20 = 100\ \text{g}$.'
  - question: 'Miary kątów pewnego trójkąta pozostają w stosunku $1 : 2 : 3$. Ile stopni ma największy kąt tego trójkąta?'
    options:
      - text: '$90^\circ$'
        correct: true
      - text: '$60^\circ$'
        feedback: '$60^\circ$ to średni kąt ($2x$). Ponieważ $x + 2x + 3x = 180^\circ$, mamy $6x = 180^\circ$, czyli $x = 30^\circ$, a największy kąt to $3 \cdot 30^\circ = 90^\circ$.'
      - text: '$120^\circ$'
        feedback: 'Sprawdź sumę porcji: $1 + 2 + 3 = 6$. Dzielimy $180^\circ : 6 = 30^\circ$, stąd największy kąt to $3 \cdot 30^\circ = 90^\circ$.'
      - text: '$30^\circ$'
        feedback: '$30^\circ$ to jedna porcja $x$, czyli najmniejszy kąt. Pytanie dotyczy największego kąta ($3x = 90^\circ$).'
  - question: 'Z $3\ \text{kg}$ truskawek wychodzi $5$ słoików dżemu. Ile kilogramów truskawek potrzeba na przygotowanie $15$ takich samych słoików?'
    options:
      - text: '$9\ \text{kg}$'
        correct: true
      - text: '$25\ \text{kg}$'
        feedback: 'Uważaj na kierunek proporcji: słoików jest $3$ razy więcej ($15 : 5 = 3$), więc truskawek też potrzeba $3$ razy więcej: $3 \cdot 3 = 9\ \text{kg}$.'
      - text: '$13\ \text{kg}$'
        feedback: 'Nie dodajemy $10$ do obu wielkości! Liczba słoików wzrosła $3$-krotnie, więc masa owoców też rośnie $3$-krotnie: $3 \cdot 3 = 9\ \text{kg}$.'
      - text: '$6\ \text{kg}$'
        feedback: 'Z $6\ \text{kg}$ wyszłoby $10$ słoików. Na $15$ słoików potrzeba $3 \cdot 3 = 9\ \text{kg}$.'
```

## Podsumowanie

- Wielkości $x$ i $y$ są **wprost proporcjonalne**, gdy ich iloraz $\frac{y}{x} = a$ jest zawsze stały (czyli $y = a \cdot x$, a dla $x = 0$ zachodzi $y = 0$).
- Zależność z **opłatą stałą** (np. abonament + opłata aktywacyjna, taksówka) albo z kwadratem boku (pole kwadratu) **nie jest** proporcjonalnością prostą.
- Aby podzielić wielkość $S$ w stosunku $a : b$ lub $a : b : c$, stosuj **metodę jednej porcji $x$**: ułóż równanie $ax + bx + cx = S$, oblicz $x$, a potem pomnóż przez kolejne liczby stosunku.
- Po podziale proporcjonalnym zawsze sprawdź dwie rzeczy: czy części sumują się do całości oraz czy ich stosunek zgadza się z treścią zadania.
