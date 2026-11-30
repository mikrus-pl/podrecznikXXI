---
title: 'Pola figur złożonych z prostokątów'
requirements: ["kl4-6.4.14", "kl4-6.6.1.b"]
minutes: 45
status: szkic
goals:
  - podzielisz figurę złożoną (np. w kształcie litery L, T lub schodków) na prostokąty i obliczysz jej pole,
  - zastosujesz drugą strategię – dopełnienie do dużego prostokąta i odjęcie wyciętej części,
  - wyznaczysz długości nieopisanych boków figury, korzystając z równoległych boków naprzeciwko.
keywords: [figury złożone, podział na prostokąty, dopełnianie, plan pokoju, brakujący bok]
---

## Pokój w kształcie litery L

Nina pomaga rodzicom zaplanować remont swojego pokoju. Trzeba policzyć, ile metrów kwadratowych paneli kupić. Problem w tym, że pokój nie jest zwykłym prostokątem – w prawym górnym rogu ma prostokątną wnękę na szafę z korytarza, więc na planie wygląda jak wielka litera **L**:

- cała dolna ściana ma długość **$8\text{ m}$**,
- cała lewa ściana ma długość **$6\text{ m}$**,
- górna ściana (po lewej stronie) ma długość **$3\text{ m}$**,
- prawa ściana (w dolnej części) ma wysokość **$2\text{ m}$**.

Jak policzyć pole takiego pokoju? Znamy już wzór na pole prostokąta! Wystarczy zamienić trudny kształt w prostokąty, które umiemy policzyć. Możesz to zrobić na **trzy różne sposoby** – a wszystkie dadzą dokładnie ten sam wynik!

```scene
model: matematyka/pokoj-l
title: Pokój Niny na trzy sposoby
caption: Przełączaj sposoby liczenia. Kawałki się rozsuwają, a rachunek pod rysunkiem za każdym razem daje ten sam wynik.
height: 440
controls:
  - id: metoda
    label: Sposób
    type: choice
    options: [{ value: brakujace, label: brakujące boki }, { value: pionowe, label: cięcie pionowe }, { value: poziome, label: cięcie poziome }, { value: dopelnienie, label: dopełnienie }]
steps:
  - title: Plan pokoju
    text: 'Jedna kratka to $1\text{ m}$. Na planie są cztery ściany: $8\text{ m}$, $6\text{ m}$, $3\text{ m}$ i $2\text{ m}$. W prawym górnym rogu jest wnęka.'
    state: { metoda: brakujace }
  - title: Krok zero – brakujące boki
    text: 'Szerokość wnęki: $8 - 3 = 5\text{ m}$. Wysokość wnęki: $6 - 2 = 4\text{ m}$.'
    focus: brakujace
    state: { metoda: brakujace }
  - title: Cięcie pionowe
    text: 'Tniemy pionowo: prostokąty $3 \times 6$ i $5 \times 2$. Pole: $18 + 10 = 28\text{ m}^2$.'
    state: { metoda: pionowe }
  - title: Cięcie poziome
    text: 'Tniemy poziomo: prostokąty $3 \times 4$ i $8 \times 2$. Pole: $12 + 16 = 28\text{ m}^2$.'
    state: { metoda: poziome }
  - title: Dopełnienie
    text: 'Dorysowujemy wnękę do dużego prostokąta $8 \times 6$ i ją odejmujemy: $48 - 20 = 28\text{ m}^2$.'
    state: { metoda: dopelnienie }
  - title: Zawsze 28
    text: 'Trzy różne drogi, **ten sam wynik**: $28\text{ m}^2$. Jednym sposobem liczysz, drugim sprawdzasz.'
    state: { metoda: dopelnienie }
parts:
  - id: pokoj
    name: Pokój w kształcie L
    text: 'Podłoga pokoju – jej pole liczymy. Kratka to $1\text{ m}^2$.'
  - id: wneka
    name: Wnęka
    text: 'Prostokąt $5 \times 4$, który nie należy do pokoju.'
  - id: brakujace
    name: Brakujące boki
    text: 'Wyliczone z boków naprzeciwko: $8 - 3 = 5$ i $6 - 2 = 4$.'
  - id: kawalek-a
    name: Pierwszy prostokąt
    text: 'Przy cięciu – jeden z dwóch kawałków; przy dopełnieniu – cały duży prostokąt $8 \times 6$.'
  - id: kawalek-b
    name: Drugi prostokąt
    text: 'Przy cięciu – drugi kawałek; przy dopełnieniu – wnęka, którą **odejmujemy**.'
  - id: rachunek
    name: Rachunek
    text: 'Pole każdego kawałka to iloczyn boków; kawałki dodajemy (albo wnękę odejmujemy).'
  - id: wyniki
    name: Wyniki sposobów
    text: 'Lista obejrzanych sposobów – każdy daje $28\text{ m}^2$.'
```

```steps
title: Ten sam pokój policzony na trzy sposoby!
steps:
  - icon: 🔎
    text: '**Krok zero – brakujące boki!** Dolna ściana ma $8\text{ m}$, a górna po lewej ma $3\text{ m}$, więc szerokość wnęki po prawej wynosi $8 - 3 = \mathbf{5\text{ m}}$. Lewa ściana ma $6\text{ m}$, a prawa na dole $2\text{ m}$, więc wysokość wnęki wynosi $6 - 2 = \mathbf{4\text{ m}}$.'
  - icon: ✂️
    text: '**Sposób 1 – cięcie pionowe:** Rozcinamy pokój pionowo na lewy wysoki prostokąt ($3\text{ m} \times 6\text{ m}$, pole $3 \cdot 6 = 18\text{ m}^2$) oraz prawy niski prostokąt ($5\text{ m} \times 2\text{ m}$, pole $5 \cdot 2 = 10\text{ m}^2$). Razem: $18 + 10 = \mathbf{28\text{ m}^2}$.'
  - icon: ✂️
    text: '**Sposób 2 – cięcie poziome:** Rozcinamy pokój poziomo na górny prostokąt ($3\text{ m} \times 4\text{ m}$, pole $3 \cdot 4 = 12\text{ m}^2$) i długi dolny prostokąt ($8\text{ m} \times 2\text{ m}$, pole $8 \cdot 2 = 16\text{ m}^2$). Razem: $12 + 16 = \mathbf{28\text{ m}^2}$.'
  - icon: 🔲
    text: '**Sposób 3 – dopełnienie:** Wyobrażamy sobie cały duży prostokąt $8\text{ m} \times 6\text{ m}$ (pole $48\text{ m}^2$) i odejmujemy wyciętą wnękę $5\text{ m} \times 4\text{ m}$ (pole $20\text{ m}^2$). Pole: $48 - 20 = \mathbf{28\text{ m}^2}$!'
  - title: Supermoc sprawdzania
    text: 'Wszystkie trzy drogi dały **dokładnie $28\text{ m}^2$**! Jeśli policzysz pole jednym sposobem, a sprawdzisz drugim, od razu wyłapiesz każdą pomyłkę.'
done: Świetne strategie!
```

```callout
kind: zapamietaj
title: Dwie strategie na figury złożone
text: |
  1. **Podziel i dodaj** – rozetnij figurę na prostokąty (pionowo lub poziomo), policz pole każdego i dodaj wyniki.  
  2. **Dopełnij i odejmij** – zamknij figurę w dużym prostokącie, policz jego pole i odejmij pole „pustej” wyciętej części.
```

## Jak wyznaczać nieopisane boki?

W zadaniach z figurami złożonymi prawie nigdy nie są podpisane wszystkie boki – i nie muszą być! W figurach zbudowanych z prostokątów wszystkie kąty są proste, więc:

- **suma wszystkich poziomych odcinków na górze** jest równa **całej poziomej podstawie na dole**,
- **suma wszystkich pionowych odcinków po prawej** jest równa **całej pionowej wysokości po lewej**.

```callout
kind: wskazowka
title: Zanim zaczniesz mnożyć, dopisz brakujące wymiary!
text: 'Zawsze najpierw przyjrzyj się rysunkowi i dopisz na boku brakujące długości przez dodawanie lub odejmowanie. Dopiero potem dziel figurę na prostokąty – unikniesz pomylenia całej długości z kawałkiem boku.'
```

## Kiedy lepsze jest dopełnianie?

Wyobraź sobie **ramkę na zdjęcie** albo **chodnik biegnący wokół prostokątnego trawnika**. Jeśli spróbujesz podzielić ramkę na prostokąty, trzeba ją pociąć aż na **cztery** paski i pilnować, żeby nie policzyć narożników dwa razy!

Dużo szybciej zadziała strategia **dopełnij i odejmij**:

```derivation
title: 'Przykład – pole ramki na zdjęcie'
intro: 'Zewnętrzny prostokąt (zdjęcie razem z ramką) ma wymiary $15\text{ cm} \times 10\text{ cm}$, a samo zdjęcie w środku ma wymiary $11\text{ cm} \times 6\text{ cm}$.'
steps:
  - label: 'Krok 1 – Pole dużego prostokąta (zdjęcie razem z ramką)'
    eq: '15\text{ cm} \cdot 10\text{ cm} = 150\text{ cm}^2'
    op: 'Obliczamy pole samego zdjęcia w środku'
    why: 'Żeby została sama ramka, musimy wiedzieć, jak dużą część prostokąta zajmuje wycięty środek.'
  - label: 'Krok 2 – Pole samego zdjęcia'
    eq: '11\text{ cm} \cdot 6\text{ cm} = 66\text{ cm}^2'
    op: 'Odejmujemy pole zdjęcia od pola dużego prostokąta'
    why: 'Ramka to dokładnie ta część, która zostaje wokół zdjęcia po wycięciu środka.'
  - label: 'Krok 3 – Pole samej ramki'
    eq: '150\text{ cm}^2 - 66\text{ cm}^2 = 84\text{ cm}^2'
result: 'Pole samej ramki wynosi **$84\text{ cm}^2$** – wystarczyły dwa mnożenia i jedno odejmowanie!'
```

## Uporządkuj plan działania

```order
title: Kolejność kroków przy obliczaniu pola figury złożonej
task: Ułóż kroki w rozsądnej kolejności od początku do końca rozwiązania.
items:
  - sprawdź, czy wszystkie wymiary są w tej samej jednostce
  - oblicz długości brakujących boków, korzystając z boków naprzeciwko
  - zdecyduj, czy podzielisz figurę na prostokąty, czy odejmiesz wnękę od dużego prostokąta
  - oblicz pola poszczególnych prostokątów
  - dodaj pola części (lub odejmij wnękę) i zapisz wynik z jednostką pola
```

## Rozwiąż krok po kroku

```reveal
title: Zadanie 1 – litera T z kolorowego papieru
prompt: 'Igor wyciął z kartonu literę T. Górny poziomy pasek ma szerokość 10 cm i wysokość 2 cm. Dolna pionowa „nóżka” doklejona pod spodem ma szerokość 4 cm i wysokość 7 cm. Jakie jest pole całej litery T?'
hint: Litera T już naturalnie dzieli się na dwa prostokąty – górny pasek i dolną nóżkę. Sprawdź, czy nie nakładają się na siebie!
steps:
  - label: 'Krok 1 – Pole górnego paska'
    eq: '10\text{ cm} \cdot 2\text{ cm} = 20\text{ cm}^2'
    op: 'Obliczamy pole dolnej nóżki'
    why: 'Litera T składa się z dwóch oddzielnych prostokątów, które nie nakładają się na siebie – liczymy pole każdego z osobna.'
  - label: 'Krok 2 – Pole dolnej nóżki'
    text: 'Nóżka jest doklejona pod spodem, bez nakładania.'
    eq: '4\text{ cm} \cdot 7\text{ cm} = 28\text{ cm}^2'
    op: 'Dodajemy pola obu prostokątów'
    why: 'Gdy figura składa się z nienakładających się części, jej pole jest sumą pól tych części.'
  - label: 'Krok 3 – Pole całej litery T'
    eq: '20\text{ cm}^2 + 28\text{ cm}^2 = 48\text{ cm}^2'
result: 'Pole całej litery T wynosi **$48\text{ cm}^2$**.'
```

```reveal
title: Zadanie 2 – ścieżka wokół klombu
prompt: 'Na środku kwadratowego placyku o boku 10 m znajduje się prostokątny klomb z kwiatami o wymiarach 6 m na 4 m. Resztę placyku wyłożono kostką brukową. Jakie pole ma nawierzchnia z kostki?'
hint: Zastosuj metodę „duży prostokąt minus wycięty środek”.
steps:
  - label: 'Krok 1 – Pole całego kwadratowego placyku'
    eq: '10\text{ m} \cdot 10\text{ m} = 100\text{ m}^2'
    op: 'Obliczamy pole prostokątnego klombu'
    why: 'Klomb nie jest wyłożony kostką, więc jego pole trzeba będzie odjąć od pola całego placyku.'
  - label: 'Krok 2 – Pole klombu z kwiatami'
    eq: '6\text{ m} \cdot 4\text{ m} = 24\text{ m}^2'
    op: 'Odejmujemy pole klombu od pola całego placyku'
    why: 'Stosujemy strategię „dopełnij i odejmij” – z dużego kwadratu usuwamy wycięty środek.'
  - label: 'Krok 3 – Pole nawierzchni z kostki'
    eq: '100\text{ m}^2 - 24\text{ m}^2 = 76\text{ m}^2'
result: 'Nawierzchnia z kostki brukowej ma pole **$76\text{ m}^2$**.'
```

```reveal
title: Zadanie 3 – ściana z oknem i drzwiami
prompt: 'Malujemy prostokątną ścianę o szerokości 5 m i wysokości 3 m. Na ścianie jest prostokątne okno o wymiarach 2 m na 1 m oraz drzwi o wymiarach 1 m na 2 m. Ile metrów kwadratowych ściany trzeba pomalować?'
hint: Oblicz pole całej ściany, a potem odejmij pola okna i drzwi, których oczywiście nie malujemy farbą do ścian!
steps:
  - label: 'Krok 1 – Pole całej ściany'
    eq: '5\text{ m} \cdot 3\text{ m} = 15\text{ m}^2'
    op: 'Obliczamy pole okna'
    why: 'Okna i drzwi nie malujemy farbą do ścian, więc najpierw wyznaczamy ich pola, aby móc je odjąć.'
  - label: 'Krok 2 – Pole okna'
    eq: '2\text{ m} \cdot 1\text{ m} = 2\text{ m}^2'
    op: 'Obliczamy pole drzwi'
    why: 'Drzwi również odejmiemy od powierzchni całej ściany.'
  - label: 'Krok 3 – Pole drzwi'
    eq: '1\text{ m} \cdot 2\text{ m} = 2\text{ m}^2'
    op: 'Odejmujemy pola okna i drzwi od pola całej ściany'
    why: 'Zostaje wyłącznie ta powierzchnia, którą trzeba pokryć farbą.'
  - label: 'Krok 4 – Powierzchnia do pomalowania'
    eq: '15\text{ m}^2 - 2\text{ m}^2 - 2\text{ m}^2 = 11\text{ m}^2'
result: 'Trzeba pomalować **$11\text{ m}^2$** ściany.'
```

## Sprawdź się

```quiz
title: Pola figur złożonych – cztery pytania
questions:
  - question: 'Z prostokąta o bokach $9\text{ cm}$ i $5\text{ cm}$ wycięto w rogu kwadrat o boku $3\text{ cm}$. Jakie pole ma pozostała figura?'
    options:
      - text: '$36\text{ cm}^2$'
        correct: true
      - text: '$42\text{ cm}^2$'
        feedback: 'Kwadrat o boku $3\text{ cm}$ ma pole $3 \cdot 3 = 9\text{ cm}^2$, a nie $3\text{ cm}^2$!'
      - text: '$54\text{ cm}^2$'
        feedback: Skoro kwadrat wycięto, jego pole odejmujemy, a nie dodajemy.
      - text: '$33\text{ cm}^2$'
    explanation: |
      Najpierw obliczamy pole całego prostokąta:

      $$
      9 \cdot 5 = 45\text{ cm}^2
      $$

      Następnie pole wyciętego kwadratu:

      $$
      3 \cdot 3 = 9\text{ cm}^2
      $$

      Na koniec odejmujemy wyciętą część:

      $$
      45 - 9 = 36\text{ cm}^2
      $$
  - question: 'Figura w kształcie litery L ma całkowitą szerokość na dole $11\text{ m}$. Górny lewy brzeg ma $4\text{ m}$. Jaka jest szerokość wyciętej wnęki po prawej stronie?'
    options:
      - text: '$7\text{ m}$'
        correct: true
      - text: '$15\text{ m}$'
        feedback: Suma górnego brzegu i wnęki daje całą szerokość $11\text{ m}$, więc odejmujemy.
      - text: '$4\text{ m}$'
      - text: 'Nie da się tego obliczyć.'
  - question: 'Dwa identyczne prostokąty o wymiarach $6\text{ cm} \times 2\text{ cm}$ ułożono w kształt krzyża tak, że w samym środku nakładają się na siebie na kwadracie $2\text{ cm} \times 2\text{ cm}$. Jakie jest pole tego krzyża?'
    options:
      - text: '$20\text{ cm}^2$'
        correct: true
      - text: '$24\text{ cm}^2$'
        feedback: 'Uwaga! Środkowy kwadrat $2 \times 2$ (czyli $4\text{ cm}^2$) policzono dwa razy – trzeba go raz odjąć!'
      - text: '$16\text{ cm}^2$'
      - text: '$28\text{ cm}^2$'
    explanation: |
      Każdy prostokąt ma pole $6 \cdot 2 = 12\text{ cm}^2$, więc dwa prostokąty razem to:

      $$
      12 + 12 = 24\text{ cm}^2
      $$

      Wspólny kwadrat na środku został policzony podwójnie:

      $$
      2 \cdot 2 = 4\text{ cm}^2
      $$

      Odejmujemy go raz, aby otrzymać pole krzyża:

      $$
      24 - 4 = 20\text{ cm}^2
      $$
  - question: 'Która strategia jest najwygodniejsza, gdy liczymy pole wąskiej ramki wokół dużego lustra?'
    options:
      - text: Pole dużego prostokąta (lustro z ramką) minus pole samego lustra.
        correct: true
      - text: Zawsze trzeba rozcinać ramkę na cztery długie paski.
        feedback: Tak też się da, ale łatwo pomylić narożniki – odejmowanie jest dużo szybsze i bezpieczniejsze!
      - text: Wystarczy pomnożyć obwód lustra przez szerokość ramki.
      - text: Wystarczy dodać wymiary lustra i ramki.
```

## Podsumowanie

- Pole figury złożonej z prostokątów wyznaczamy na dwa sposoby: **dzieląc ją na mniejsze prostokąty i dodając ich pola** albo **dopełniając ją do dużego prostokąta i odejmując wyciętą część**.
- Brakujące długości boków obliczamy przez dodawanie lub odejmowanie długości boków leżących równolegle naprzeciwko.
- Jeśli dwie części się nakładają (jak w krzyżu), wspólny fragment należy odjąć, aby nie policzyć go dwa razy.
- Policz tę samą figurę dwoma sposobami – gdy oba wyniki są równe, masz pewność, że obliczenia są bezbłędne!
