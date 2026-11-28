---
title: 'Wielka powtórka: ułamki, miary i figury'
requirements: []
minutes: 45
status: szkic
goals:
  - przypomnisz sobie własności figur płaskich, prostopadłościanów oraz wzory na pole i obwód,
  - utrwalisz ułamki zwykłe, liczby mieszane i ułamki dziesiętne (w tym na osi liczbowej),
  - połączysz przeliczanie jednostek długości, masy i pola z pracą ze skalą oraz diagramami.
keywords: [wielka powtórka, ułamki zwykłe, ułamki dziesiętne, jednostki, skala, figury płaskie, prostopadłościan, pole]
---

## Mapa drugiej połowy roku

Druga część czwartej klasy zabrała nas w podróż od prostych i kątów, przez świat ułamków zwykłych i dziesiętnych, aż po miary, pola figur, bryły i odczytywanie danych. Zobacz, jak wszystko układa się w jedną spójną całość!

```steps
title: Sześć działów w pigułce
steps:
  - icon: 📐
    text: '**Figury na płaszczyźnie**: proste prostopadłe ($\perp$) i równoległe ($\parallel$), rodzaje kątów (ostry, prosty, rozwarty, półpełny, pełny), wielokąty, obwód oraz koło i okrąg (średnica $= 2 \cdot \text{promień}$).'
  - icon: 🍕
    text: '**Ułamki zwykłe**: część całości, iloraz ($3 : 4 = \frac{3}{4}$), oś liczbowa, liczby mieszane ($1\frac{3}{4} = \frac{7}{4}$), ułamki równe, porównywanie oraz dodawanie i odejmowanie przy tym samym mianowniku.'
  - icon: ⚖️
    text: '**Długość, masa i skala**: $1\text{ km} = 1000\text{ m}$, $1\text{ m} = 100\text{ cm}$, $1\text{ kg} = 100\text{ dag} = 1000\text{ g}$, $1\text{ t} = 1000\text{ kg}$. Skala $1:100$ oznacza, że $1\text{ cm}$ na planie to $100\text{ cm} = 1\text{ m}$ w terenie.'
  - icon: 🔢
    text: '**Ułamki dziesiętne**: zapis z przecinkiem ($0,3 = \frac{3}{10}$; $0,07 = \frac{7}{100}$), wyrażenia dwumianowane ($2\text{ m }5\text{ cm} = 2,05\text{ m}$), porównywanie oraz dodawanie i odejmowanie (przecinek pod przecinkiem!).'
  - icon: 🟩
    text: '**Pole prostokąta i kwadratu**: $P = a \cdot b$, $P = a \cdot a$, jednostki pola ($1\text{ m}^2 = 10\,000\text{ cm}^2$), figury złożone oraz różnica między polem a obwodem.'
  - icon: 📦
    text: '**Bryły i dane**: prostopadłościan i sześcian mają po $6$ ścian, $12$ krawędzi i $8$ wierzchołków; dane porządkujemy w tabelach, na piktogramach i diagramach słupkowych.'
done: Gotowe – poćwiczmy!
```

## Rozgrzewka interaktywna: ułamki na pasku i na osi

```fraction
title: Przypomnienie ułamków
task: 'Zamaluj dokładnie $\frac{5}{8}$ paska.'
denominator: 8
lockDenominator: true
shape: bar
target:
  numerator: 5
  denominator: 8
```

```numberline
title: Ułamki dziesiętne na osi liczbowej
task: 'Zaznacz na osi liczbę $1,4$ (czyli $1\frac{4}{10}$).'
min: 0
max: 2
subdivisions: 10
target: 1.4
tolerance: 0.02
```

## Połącz równe wartości i pojęcia

```match
title: Połącz pasujące pary
pairs:
  - { left: '$\frac{3}{4}$ kilograma', right: '$750\text{ g}$' }
  - { left: '$2\text{ m }5\text{ cm}$', right: '$2,05\text{ m}$' }
  - { left: 'średnica koła o promieniu $6\text{ cm}$', right: '$12\text{ cm}$' }
  - { left: 'liczba krawędzi prostopadłościanu', right: '$12$' }
  - { left: '$3\frac{2}{5}$ jako ułamek niewłaściwy', right: '$\frac{17}{5}$' }
  - { left: 'skala $1:500$ – ile metrów to $1\text{ cm}$ na planie?', right: '$5\text{ m}$' }
```

## Zadania mieszane

```quiz
title: Wielka powtórka – osiem pytań przekrojowych
questions:
  - question: 'Który kąt jest rozwarty?'
    options:
      - text: 'kąt o mierze $125^\circ$'
        correct: true
      - text: 'kąt o mierze $85^\circ$'
        feedback: Kąt mniejszy od $90^\circ$ to kąt ostry.
      - text: 'kąt o mierze $90^\circ$'
        feedback: Kąt $90^\circ$ to dokładnie kąt prosty.
      - text: 'kąt o mierze $180^\circ$'
        feedback: Kąt $180^\circ$ nazywamy kątem półpełnym.
  - question: 'Oblicz sumę: $2\frac{5}{7} + 1\frac{4}{7}$.'
    options:
      - text: '$4\frac{2}{7}$'
        correct: true
      - text: '$3\frac{9}{14}$'
        feedback: Podczas dodawania ułamków mianownik zostaje bez zmian – nie dodajemy $7 + 7$!
      - text: '$3\frac{2}{7}$'
        feedback: 'Z ułamka niewłaściwego $\frac{9}{7}$ wyciągamy jeszcze jedną całość: $3 + 1\frac{2}{7} = 4\frac{2}{7}$.'
      - text: '$4\frac{1}{7}$'
    explanation: 'Dodajemy całości i liczniki: $3\frac{9}{7}$. Ponieważ $\frac{9}{7} = 1\frac{2}{7}$, razem otrzymujemy $4\frac{2}{7}$.'
  - question: 'Która z liczb dziesiętnych jest największa?'
    options:
      - text: '$3,4$'
        correct: true
      - text: '$3,39$'
        feedback: 'Dopisz zero na końcu, aby porównać setne: $3,40 > 3,39$!'
      - text: '$3,09$'
      - text: '$3,35$'
    explanation: 'Porównujemy od części dziesiątych: w $3,4$ mamy $4$ dziesiąte, a w $3,39$ tylko $3$ dziesiąte.'
  - question: 'Ile to jest $5,2 - 1,45$?'
    options:
      - text: '$3,75$'
        correct: true
      - text: '$4,25$'
        feedback: 'Zapisz z dopisanym zerem: $5,20 - 1,45$. Musisz rozmienić dziesiąte i jedności!'
      - text: '$3,85$'
      - text: '$4,75$'
    explanation: '$5,20 - 1,45 = 3,75$ (sprawdzenie: $3,75 + 1,45 = 5,20$).'
  - question: 'Na planie w skali $1:200$ prostokątny ogród ma wymiary $4\text{ cm}$ na $3\text{ cm}$. Jakie wymiary ma ten ogród w rzeczywistości?'
    options:
      - text: '$8\text{ m}$ na $6\text{ m}$'
        correct: true
      - text: '$80\text{ m}$ na $60\text{ m}$'
        feedback: 'W skali $1:200$ każdy $1\text{ cm}$ na planie to $200\text{ cm} = 2\text{ m}$ w terenie!'
      - text: '$2\text{ m}$ na $1,5\text{ m}$'
      - text: '$800\text{ m}$ na $600\text{ m}$'
    explanation: '$4 \cdot 200\text{ cm} = 800\text{ cm} = 8\text{ m}$ oraz $3 \cdot 200\text{ cm} = 600\text{ cm} = 6\text{ m}$.'
  - question: 'Worek mąki waży $2\text{ kg}$, a do ciasta zużyto $65\text{ dag}$. Ile mąki zostało w worku?'
    options:
      - text: '$1\text{ kg }35\text{ dag}$'
        correct: true
      - text: '$1\text{ kg }45\text{ dag}$'
        feedback: '$100 - 65 = 35$, a nie $45$!'
      - text: '$135\text{ g}$'
        feedback: '$1\text{ kg }35\text{ dag}$ to $1350\text{ g}$, a nie $135\text{ g}$.'
      - text: '$1\text{ kg }65\text{ dag}$'
    explanation: '$2\text{ kg} = 200\text{ dag}$. Odejmujemy: $200 - 65 = 135\text{ dag} = 1\text{ kg }35\text{ dag}$.'
  - question: 'Ile wynosi suma długości wszystkich krawędzi sześcianu o krawędzi $5\text{ cm}$?'
    options:
      - text: '$60\text{ cm}$'
        correct: true
      - text: '$30\text{ cm}$'
        feedback: Sześcian ma $6$ ścian, ale aż $12$ krawędzi!
      - text: '$40\text{ cm}$'
        feedback: '$8$ to liczba wierzchołków, a krawędzi jest $12$.'
      - text: '$25\text{ cm}$'
    explanation: 'Sześcian ma $12$ równych krawędzi, więc $12 \cdot 5\text{ cm} = 60\text{ cm}$.'
  - question: 'Zaznacz wszystkie prawdziwe zdania o kwadracie o boku $1\text{ dm}$.'
    multiple: true
    options:
      - text: 'Jego pole wynosi $100\text{ cm}^2$.'
        correct: true
      - text: 'Jego obwód wynosi $40\text{ cm}$.'
        correct: true
      - text: 'Jego pole wynosi $10\text{ cm}^2$.'
        feedback: 'Bok ma $10\text{ cm}$, więc pole to $10 \cdot 10 = 100\text{ cm}^2$.'
      - text: 'Jego obwód wynosi $4\text{ dm}$.'
        correct: true
```

## Zadania problemowe

```reveal
title: Wyzwanie 1 – plan pokoju w skali i panele
prompt: |
  Na planie narysowanym w skali 1 : 100 prostokątny pokój Wiktorii ma wymiary 5 cm na 4 cm.  
  a) Jakie są rzeczywiste wymiary pokoju w metrach?  
  b) Ile metrów kwadratowych paneli potrzeba na całą podłogę?  
  c) Ile metrów listwy przypodłogowej potrzeba dookoła pokoju (pomiń szerokość drzwi)?
hint: W skali $1:100$ jeden centymetr na planie odpowiada $100\text{ cm}$, czyli dokładnie $1\text{ m}$ w rzeczywistości!
answer: |
  a) $5 \cdot 100\text{ cm} = 500\text{ cm} = \mathbf{5\text{ m}}$ oraz $4 \cdot 100\text{ cm} = 400\text{ cm} = \mathbf{4\text{ m}}$.  
  b) Pole podłogi: $5\text{ m} \cdot 4\text{ m} = \mathbf{20\text{ m}^2}$.  
  c) Obwód pokoju: $2 \cdot 5\text{ m} + 2 \cdot 4\text{ m} = 10 + 8 = \mathbf{18\text{ m}}$.
```

```reveal
title: Wyzwanie 2 – piknik z ułamkami i wagą
prompt: 'Na klasowy piknik kupiono 2,4 kg jabłek i 1,85 kg gruszek. Z wszystkich jabłek zjedzono dokładnie $\frac{3}{4}$ (trzy czwarte). Ile kilogramów owoców razem zostało na koniec pikniku?'
hint: Zamień $2,4\text{ kg}$ jabłek na dekagramy lub gramy, aby łatwo policzyć ćwiartkę (czyli $\frac{1}{4}$, która została z jabłek!), a potem dodaj masę niezjedzonych gruszek.
answer: |
  Z jabłek zjedzono $\frac{3}{4}$, więc została dokładnie $\frac{1}{4}$ jabłek.  
  Zamieniamy $2,4\text{ kg} = 2400\text{ g}$. Jedna czwarta z $2400\text{ g}$ to $2400 : 4 = 600\text{ g} = 0,6\text{ kg}$.  
  Dodajemy gruszki (które zostały w całości): $0,6\text{ kg} + 1,85\text{ kg} = \mathbf{2,45\text{ kg}}$ owoców.
```

## Podsumowanie

- Ułamki zwykłe i dziesiętne to **dwa języki do opisywania tych samych liczb** – np. $\frac{1}{2} = 0,5$, $\frac{1}{4} = 0,25$, $\frac{3}{4} = 0,75$.
- Przy dodawaniu i odejmowaniu ułamków dziesiętnych zawsze ustawiaj **przecinek pod przecinkiem**, a przy porównywaniu pamiętaj, że $3,4 = 3,40 > 3,39$.
- Skala $1:100$ oznacza $100$ razy większe długości w terenie – najpierw przelicz boki na rzeczywistość, a dopiero potem obliczaj pole!
- Prostopadłościan i sześcian mają zawsze **$6$ ścian, $12$ krawędzi i $8$ wierzchołków**, a każdą siatkę można sprawdzić w wyobraźni, składając ściany do pudełka.
