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
    text: '**Długość, masa i skala**: $1\text{ km} = 1000\text{ m}$, $1\text{ m} = 100\text{ cm}$, $1\text{ kg} = 100\text{ dag}$, $1\text{ kg} = 1000\text{ g}$, $1\text{ t} = 1000\text{ kg}$. Skala $1:100$ oznacza, że $1\text{ cm}$ na planie to $100\text{ cm} = 1\text{ m}$ w terenie.'
  - icon: 🔢
    text: '**Ułamki dziesiętne**: zapis z przecinkiem ($0{,}3 = \frac{3}{10}$; $0{,}07 = \frac{7}{100}$), wyrażenia dwumianowane ($2\text{ m }5\text{ cm} = 2{,}05\text{ m}$), porównywanie oraz dodawanie i odejmowanie (przecinek pod przecinkiem!).'
  - icon: 🟩
    text: '**Pole prostokąta i kwadratu**: $P = a \cdot b$, $P = a \cdot a$, jednostki pola ($1\text{ m}^2 = 10\,000\text{ cm}^2$), figury złożone oraz różnica między polem a obwodem.'
  - icon: 📦
    text: '**Bryły i dane**: prostopadłościan i sześcian mają po $6$ ścian, $12$ krawędzi i $8$ wierzchołków; dane porządkujemy w tabelach, na piktogramach i diagramach słupkowych.'
done: Gotowe – poćwiczmy!
```

Dwa obrazy na przypomnienie: plan w skali (miary i pole) oraz siatka, która składa się w sześcian (bryły).

```scene
model: matematyka/skala-planu
title: 'Przypomnij sobie w obrazie: plan w skali'
caption: Zmień skalę i patrz, jak ten sam pokój maleje na kartce. Kliknij ścianę, łóżko albo biurko, żeby przyłożyć linijkę.
height: 450
params: { skala: 100, mierz: dlugosc, kierunek: plan }
controls:
  - id: skala
    label: Skala
    type: choice
    value: 100
    options: [{ value: 50, label: '1 : 50' }, { value: 100, label: '1 : 100' }, { value: 200, label: '1 : 200' }]
  - id: mierz
    label: Mierzymy
    type: choice
    value: dlugosc
    options: [{ value: dlugosc, label: długość }, { value: szerokosc, label: szerokość }, { value: lozko, label: łóżko }, { value: biurko, label: biurko }]
steps:
  - title: 1 cm na planie to 1 m
    text: 'W skali $1:100$ linijka pokazuje na planie 4 cm. Naprawdę: $4 \cdot 100\text{ cm} = 400\text{ cm} = 4\text{ m}$.'
    state: { skala: 100, mierz: dlugosc, kierunek: plan }
  - title: Druga ściana
    text: 'Szerokość: 3 cm na planie to 3 m w pokoju. Pole podłogi liczymy z prawdziwych wymiarów: $4 \cdot 3 = 12\text{ m}^2$.'
    state: { skala: 100, mierz: szerokosc, kierunek: plan }
  - title: 'Skala 1 : 200'
    text: 'Tu 1 cm na planie to $200\text{ cm} = 2\text{ m}$. Ta sama ściana 4 m to na kartce tylko $400 : 200 = 2$ cm.'
    state: { skala: 200, mierz: dlugosc, kierunek: rzecz }
  - title: Twoja kolej
    text: 'Przewidź, ile centymetrów na planie $1:50$ będzie miało łóżko długie 2 m. Potem wybierz skalę i łóżko, żeby sprawdzić.'
    state: { skala: 100, mierz: lozko, kierunek: rzecz }
parts:
  - id: pokoj
    name: Plan pokoju
    text: 'Ściany pokoju 4 m × 3 m narysowane w skali. Kliknij ścianę, żeby przyłożyć do niej linijkę.'
  - id: linijka
    name: Linijka
    text: 'Mierzy na planie, w centymetrach. Wynik mnożymy przez drugą liczbę skali – to długość naprawdę.'
  - id: legenda
    name: Co znaczy skala
    text: 'Skala $1:100$ mówi: 1 cm na planie to 100 cm naprawdę. Pierwsza liczba – plan, druga – rzeczywistość.'
```

```scene
model: matematyka/skladana-siatka
title: 'Przypomnij sobie w obrazie: siatka sześcianu'
caption: Przesuwaj suwak, żeby złożyć i rozłożyć siatkę. Kliknij dowolny kwadrat, a zostanie nowym dnem.
height: 440
params: { numer: 1, napisy: litery, podpis: false }
controls:
  - { id: zloz, label: Złóż, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
steps:
  - title: Krzyż na stole
    text: 'Sześć jednakowych kwadratów w jednym kawałku. Trzymają się razem na **5 zgięciach**.'
    state: { numer: 1, zloz: 0 }
  - title: Składamy
    text: 'Ściany wstają na zawiasach i zamykają pudełko: **6 ścian**, **12 krawędzi**, **8 wierzchołków**.'
    state: { numer: 1, zloz: 100 }
  - title: Pułapka – pasek 1 × 6
    text: 'Sześć kwadratów w jednym rzędzie owija boki dwa razy. Różowa nakładka to dwie ściany w jednym miejscu, różowa ramka – dziura.'
    state: { pulapka: pasek, zloz: 100 }
    focus: kolizja
  - title: Twoja kolej – schodki
    text: 'Schodki 2–2–2 z quizu. Przesuń suwak i sprawdź, czy złożą się w sześcian.'
    state: { numer: 10, zloz: 0 }
parts:
  - id: dno
    name: Dno
    text: 'Kwadrat, który zostaje na stole. Możesz wybrać inny – kliknij go w modelu.'
  - id: sciany
    name: Pozostałe ściany
    text: 'Pięć kwadratów, które podnoszą się na zawiasach.'
  - id: zgiecia
    name: Zgięcia
    text: 'Pięć krawędzi, których nie rozcinamy. Pozostałe 7 krawędzi sześcianu jest rozciętych.'
  - id: kolizja
    name: Kolizja
    text: 'Dwie ściany w tym samym miejscu – taki układ nie jest siatką sześcianu.'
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
task: 'Zaznacz na osi liczbę $1{,}4$ (czyli $1\frac{4}{10}$).'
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
  - { left: '$2\text{ m }5\text{ cm}$', right: '$2{,}05\text{ m}$' }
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
        feedback: 'Kąt mniejszy od $90^\circ$ to kąt ostry.'
      - text: 'kąt o mierze $90^\circ$'
        feedback: 'Kąt $90^\circ$ to dokładnie kąt prosty.'
      - text: 'kąt o mierze $180^\circ$'
        feedback: 'Kąt $180^\circ$ nazywamy kątem półpełnym.'
  - question: 'Oblicz sumę: $2\frac{5}{7} + 1\frac{4}{7}$.'
    options:
      - text: '$4\frac{2}{7}$'
        correct: true
      - text: '$3\frac{9}{14}$'
        feedback: 'Podczas dodawania ułamków mianownik zostaje bez zmian – nie dodajemy $7 + 7$!'
      - text: '$3\frac{2}{7}$'
        feedback: 'Z ułamka niewłaściwego $\frac{9}{7}$ wyciągamy jeszcze jedną całość: $3 + 1\frac{2}{7} = 4\frac{2}{7}$.'
      - text: '$4\frac{1}{7}$'
    explanation: |
      Dodajemy osobno całości i osobno liczniki (mianownik zostaje bez zmian):

      $$
      2\frac{5}{7} + 1\frac{4}{7} = 3\frac{9}{7}
      $$

      Wyłączamy całość z ułamka niewłaściwego $\frac{9}{7}$:

      $$
      \frac{9}{7} = 1\frac{2}{7}
      $$

      Dodajemy tę całość do wcześniejszych $3$ całości:

      $$
      3 + 1\frac{2}{7} = 4\frac{2}{7}
      $$
  - question: 'Która z liczb dziesiętnych jest największa?'
    options:
      - text: '$3{,}4$'
        correct: true
      - text: '$3{,}39$'
        feedback: 'Dopisz zero na końcu, aby porównać setne: $3{,}40 > 3{,}39$!'
      - text: '$3{,}09$'
      - text: '$3{,}35$'
    explanation: 'Porównujemy od części dziesiątych: w $3{,}4$ mamy $4$ dziesiąte, a w $3{,}39$ tylko $3$ dziesiąte.'
  - question: 'Ile to jest $5{,}2 - 1{,}45$?'
    options:
      - text: '$3{,}75$'
        correct: true
      - text: '$4{,}25$'
        feedback: 'Zapisz z dopisanym zerem: $5{,}20 - 1{,}45$. Musisz rozmienić dziesiąte i jedności!'
      - text: '$3{,}85$'
      - text: '$4{,}75$'
    explanation: |
      Dopisujemy zero na końcu pierwszej liczby i odejmujemy:

      $$
      5{,}20 - 1{,}45 = 3{,}75
      $$

      Sprawdzamy wynik dodawaniem:

      $$
      3{,}75 + 1{,}45 = 5{,}20
      $$
  - question: 'Na planie w skali $1:200$ prostokątny ogród ma wymiary $4\text{ cm}$ na $3\text{ cm}$. Jakie wymiary ma ten ogród w rzeczywistości?'
    options:
      - text: '$8\text{ m}$ na $6\text{ m}$'
        correct: true
      - text: '$80\text{ m}$ na $60\text{ m}$'
        feedback: 'W skali $1:200$ każdy $1\text{ cm}$ na planie to $200\text{ cm} = 2\text{ m}$ w terenie!'
      - text: '$2\text{ m}$ na $1{,}5\text{ m}$'
      - text: '$800\text{ m}$ na $600\text{ m}$'
    explanation: |
      Mnożymy oba wymiary z planu przez $200$:

      $$
      4\text{ cm} \cdot 200 = 800\text{ cm}
      $$

      $$
      3\text{ cm} \cdot 200 = 600\text{ cm}
      $$

      Zamieniamy centymetry na metry ($100\text{ cm} = 1\text{ m}$):

      $$
      800\text{ cm} = 8\text{ m} \quad \text{oraz} \quad 600\text{ cm} = 6\text{ m}
      $$
  - question: 'Worek mąki waży $2\text{ kg}$, a do ciasta zużyto $65\text{ dag}$. Ile mąki zostało w worku?'
    options:
      - text: '$1\text{ kg }35\text{ dag}$'
        correct: true
      - text: '$1\text{ kg }45\text{ dag}$'
        feedback: '$100 - 65 = 35$, a nie $45$!'
      - text: '$135\text{ g}$'
        feedback: '$1\text{ kg }35\text{ dag}$ to $1350\text{ g}$, a nie $135\text{ g}$.'
      - text: '$1\text{ kg }65\text{ dag}$'
    explanation: |
      Zamieniamy kilogramy na dekagramy ($1\text{ kg} = 100\text{ dag}$):

      $$
      2\text{ kg} = 200\text{ dag}
      $$

      Odejmujemy zużytą mąkę:

      $$
      200\text{ dag} - 65\text{ dag} = 135\text{ dag}
      $$

      Zamieniamy wynik z powrotem na kilogramy i dekagramy:

      $$
      135\text{ dag} = 1\text{ kg }35\text{ dag}
      $$
  - question: 'Ile wynosi suma długości wszystkich krawędzi sześcianu o krawędzi $5\text{ cm}$?'
    options:
      - text: '$60\text{ cm}$'
        correct: true
      - text: '$30\text{ cm}$'
        feedback: 'Sześcian ma $6$ ścian, ale aż $12$ krawędzi!'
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
  Na planie narysowanym w skali $1 : 100$ prostokątny pokój Wiktorii ma wymiary $5\text{ cm}$ na $4\text{ cm}$.  
  a) Jakie są rzeczywiste wymiary pokoju w metrach?  
  b) Ile metrów kwadratowych paneli potrzeba na całą podłogę?  
  c) Ile metrów listwy przypodłogowej potrzeba dookoła pokoju (pomiń szerokość drzwi)?
hint: 'W skali $1:100$ jeden centymetr na planie odpowiada $100\text{ cm}$, czyli dokładnie $1\text{ m}$ w rzeczywistości!'
steps:
  - label: 'Krok 1 – Przeliczenie wymiarów na rzeczywistość (punkt a)'
    text: 'Mnożymy długości boków z planu przez $100$, aby otrzymać rzeczywiste długości w centymetrach.'
    eq: '5\text{ cm} \cdot 100 = 500\text{ cm} \quad \text{oraz} \quad 4\text{ cm} \cdot 100 = 400\text{ cm}'
    op: 'Zamieniamy centymetry na metry (dzielimy przez $100$)'
    why: 'Pytanie prosi o wymiary w metrach, a pole paneli i długość listwy też będziemy liczyć w metrach.'
  - label: 'Krok 2 – Rzeczywiste wymiary w metrach'
    eq: '500\text{ cm} = 5\text{ m} \quad \text{oraz} \quad 400\text{ cm} = 4\text{ m}'
    op: 'Mnożymy rzeczywistą długość przez szerokość, aby wyznaczyć pole podłogi'
    why: 'Panele przykrywają całą powierzchnię podłogi, więc liczymy pole prostokąta ze wzoru $P = a \cdot b$.'
  - label: 'Krok 3 – Pole podłogi pod panele (punkt b)'
    eq: 'P = 5\text{ m} \cdot 4\text{ m} = 20\text{ m}^2'
    op: 'Zapisujemy obwód pokoju jako sumę czterech ścian'
    why: 'Listwa przypodłogowa biegnie wzdłuż brzegu pokoju, więc jej długość to obwód prostokąta.'
  - label: 'Krok 4 – Obwód pokoju pod listwy (punkt c)'
    eq: 'O = 2 \cdot 5\text{ m} + 2 \cdot 4\text{ m}'
    op: 'Najpierw wykonujemy oba mnożenia, potem dodajemy'
    why: 'Dwie przeciwległe ściany mają razem $10\text{ m}$, a dwie pozostałe $8\text{ m}$.'
  - eq: 'O = 10\text{ m} + 8\text{ m} = 18\text{ m}'
result: 'a) Pokój ma wymiary **$5\text{ m}$ na $4\text{ m}$**. b) Na podłogę potrzeba **$20\text{ m}^2$** paneli. c) Dookoła pokoju potrzeba **$18\text{ m}$** listwy przypodłogowej.'
```

```reveal
title: Wyzwanie 2 – piknik z ułamkami i wagą
prompt: 'Na klasowy piknik kupiono $2{,}4\text{ kg}$ jabłek i $1{,}85\text{ kg}$ gruszek. Z wszystkich jabłek zjedzono dokładnie $\frac{3}{4}$ (trzy czwarte). Ile kilogramów owoców razem zostało na koniec pikniku?'
hint: 'Zamień $2{,}4\text{ kg}$ jabłek na dekagramy lub gramy, aby łatwo policzyć ćwiartkę (czyli $\frac{1}{4}$, która została z jabłek!), a potem dodaj masę niezjedzonych gruszek.'
steps:
  - label: 'Krok 1 – Jaka część jabłek została?'
    text: 'Od całej porcji jabłek ($1 = \frac{4}{4}$) odejmujemy zjedzoną część.'
    eq: '1 - \frac{3}{4} = \frac{1}{4}'
    op: 'Zamieniamy masę jabłek ($2{,}4\text{ kg}$) na gramy'
    why: 'Na pełnych gramach łatwiej podzielić liczbę przez $4$ bez przecinka.'
  - label: 'Krok 2 – Masa jabłek w gramach'
    eq: '2{,}4\text{ kg} = 2400\text{ g}'
    op: 'Dzielimy przez $4$, aby obliczyć $\frac{1}{4}$ masy jabłek'
    why: 'Jedna czwarta całości to dokładnie wynik dzielenia tej całości na $4$ równe części.'
  - label: 'Krok 3 – Masa pozostałych jabłek'
    eq: '2400\text{ g} : 4 = 600\text{ g}'
    op: 'Zamieniamy gramy z powrotem na kilogramy'
    why: 'Masę gruszek mamy podaną w kilogramach, a przed dodawaniem obie wielkości muszą mieć tę samą jednostkę.'
  - label: 'Krok 4 – Pozostałe jabłka w kilogramach'
    eq: '600\text{ g} = 0{,}6\text{ kg}'
    op: 'Dodajemy masę gruszek ($1{,}85\text{ kg}$), dopisując zero dla wygody ($0{,}60\text{ kg}$)'
    why: 'Gruszki zostały w całości, więc sumujemy je z pozostałymi jabłkami, pilnując przecinka pod przecinkiem.'
  - label: 'Krok 5 – Łączna masa owoców na koniec pikniku'
    eq: '0{,}60\text{ kg} + 1{,}85\text{ kg} = 2{,}45\text{ kg}'
result: 'Na koniec pikniku zostało razem **$2{,}45\text{ kg}$** owoców.'
```

## Podsumowanie

- Ułamki zwykłe i dziesiętne to **dwa języki do opisywania tych samych liczb** – np. $\frac{1}{2} = 0{,}5$, $\frac{1}{4} = 0{,}25$, $\frac{3}{4} = 0{,}75$.
- Przy dodawaniu i odejmowaniu ułamków dziesiętnych zawsze ustawiaj **przecinek pod przecinkiem**, a przy porównywaniu pamiętaj, że $3{,}4$ to $3{,}40$, więc $3{,}40 > 3{,}39$.
- Skala $1:100$ oznacza $100$ razy większe długości w terenie – najpierw przelicz boki na rzeczywistość, a dopiero potem obliczaj pole!
- Prostopadłościan i sześcian mają zawsze **$6$ ścian, $12$ krawędzi i $8$ wierzchołków**, a każdą siatkę można sprawdzić w wyobraźni, składając ściany do pudełka.
