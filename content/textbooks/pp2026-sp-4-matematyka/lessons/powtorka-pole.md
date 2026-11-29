---
title: 'Powtórka: pole prostokąta'
requirements: []
minutes: 45
status: szkic
goals:
  - przypomnisz sobie najważniejsze pojęcia, jednostki i wzory z rozdziału o polu prostokąta,
  - sprawdzisz umiejętność obliczania pól figur złożonych i odróżniania pola od obwodu,
  - rozwiążesz zadania problemowe łączące kilka umiejętności naraz.
keywords: [powtórka, pole prostokąta, pole kwadratu, jednostki pola, figury złożone, pole a obwód]
---

## Mapa rozdziału

```steps
title: Co już wiesz o polu prostokąta i kwadratu?
steps:
  - icon: 🟩
    text: '**Pole figury** mówi, ile jednakowych kwadratów jednostkowych mieści się wewnątrz figury bez szpar i bez nakładania.'
  - icon: 📏
    text: '**Jednostki pola** ($\text{mm}^2, \text{cm}^2, \text{dm}^2, \text{m}^2$): skok między sąsiednimi jednostkami to mnożenie przez **$100$**, a $1\text{ m}^2 = \mathbf{10\,000\text{ cm}^2}$!'
  - icon: ✖️
    text: '**Wzory**: pole prostokąta to $P = a \cdot b$, a pole kwadratu to $P = a \cdot a$. Przed mnożeniem zawsze sprowadź boki do tej samej jednostki!'
  - icon: ✂️
    text: '**Figury złożone** obliczamy na dwa sposoby: dzielimy na mniejsze prostokąty i dodajemy ich pola albo dopełniamy do dużego prostokąta i odejmujemy wnękę.'
  - icon: 🌿
    text: '**Pole a obwód**: obwód to długość brzegu (płot, w $\text{cm}, \text{m}$), a pole to wielkość wnętrza (trawnik, w $\text{cm}^2, \text{m}^2$). Figury o tym samym obwodzie mogą mieć zupełnie różne pola!'
done: Czas na trening!
```

Pole i obwód najłatwiej rozróżnić na jednym ogródku: płot biegnie po brzegu, trawnik wypełnia wnętrze.

```scene
model: matematyka/plot-i-trawnik
title: 'Przypomnij sobie w obrazie: 12 m płotu'
caption: Zmieniaj długość ogródka. Płot (błękitny) ma zawsze 12 m, a trawnik (zielony) – za każdym razem inne pole.
height: 440
params: { tryb: staly-obwod, obw: 12, jedn: m }
controls:
  - { id: a, label: Długość ogródka, type: slider, min: 1, max: 5, value: 5, unit: m }
steps:
  - title: Wąski ogródek 5 × 1
    text: 'Płot: $5 + 1 + 5 + 1 = 12\text{ m}$. Trawnik to $5 \cdot 1 = 5$ kratek po $1\text{ m}^2$, czyli $5\text{ m}^2$.'
    state: { a: 5 }
  - title: 4 × 2
    text: 'Ten sam płot $12\text{ m}$, a trawnik rośnie: $4 \cdot 2 = 8\text{ m}^2$.'
    state: { a: 4 }
  - title: Kwadrat 3 × 3
    text: 'Płot wciąż $12\text{ m}$, trawnik $3 \cdot 3 = 9\text{ m}^2$ – największy. Przy stałym obwodzie najwięcej mieści kwadrat.'
    state: { a: 3 }
    focus: wykres
  - title: Pułapka z quizu
    text: 'Tu długość i szerokość dają razem połowę płotu: $4 + 2 = 6\text{ m}$. A prostokąt $4 \times 3$? $4 + 3 = 7$, więc potrzebuje $14\text{ m}$ płotu – nie $12$.'
    state: { a: 4 }
    focus: suma
parts:
  - id: plot
    name: Płot – obwód
    text: 'Biegnie po **brzegu**. Jego długość to obwód $a + b + a + b$, w metrach.'
  - id: slupek
    name: Słupki co metr
    text: 'Słupek stoi co $1\text{ m}$ płotu – zawsze jest ich **12**.'
  - id: trawnik
    name: Trawnik – pole
    text: 'Wypełnia **wnętrze**. Każda kratka to $1\text{ m}^2$, razem $a \cdot b$ metrów kwadratowych.'
  - id: suma
    name: Rachunek
    text: 'Połowa płotu to zawsze $6\text{ m}$: długość + szerokość = 6.'
  - id: wykres
    name: Słupki pól
    text: 'Pole każdego obejrzanego kształtu. Najwyższy słupek – kwadrat $3 \times 3$.'
```

## Słowniczek i szybkie dopasowanie

```flashcards
title: Najważniejsze hasła rozdziału
cards:
  - front: 'pole figury'
    back: 'Liczba jednakowych kwadratów jednostkowych mieszczących się wewnątrz figury.'
  - front: '$1\text{ cm}^2$ w zeszycie'
    back: 'Kwadrat o boku $1\text{ cm}$, czyli dokładnie $4$ kratki zeszytu ($2 \times 2$).'
  - front: '$1\text{ m}^2$ w $\text{cm}^2$'
    back: '$10\,000\text{ cm}^2$, bo w kwadracie $100\text{ cm} \times 100\text{ cm}$ mieści się $100 \cdot 100$ kwadratów $1\text{ cm}^2$.'
  - front: 'pole prostokąta'
    back: '$P = a \cdot b$ (boki $a$ i $b$ muszą być w tej samej jednostce).'
  - front: 'pole kwadratu'
    back: '$P = a \cdot a$ (inaczej $a^2$).'
  - front: 'największe pole przy stałym obwodzie'
    back: 'Spośród wszystkich prostokątów o takim samym obwodzie największe pole ma kwadrat.'
```

```match
title: Połącz zapis z równym mu polem lub wynikiem
pairs:
  - { left: '$1\text{ dm}^2$', right: '$100\text{ cm}^2$' }
  - { left: '$2\text{ m}^2$', right: '$20\,000\text{ cm}^2$' }
  - { left: 'kwadrat o boku $7\text{ cm}$', right: '$49\text{ cm}^2$' }
  - { left: 'prostokąt $4\text{ dm} \times 3\text{ cm}$', right: '$120\text{ cm}^2$' }
  - { left: 'kwadrat o obwodzie $24\text{ cm}$', right: '$36\text{ cm}^2$' }
```

## Zadania mieszane

```quiz
title: Powtórka – siedem pytań z rozdziału
questions:
  - question: 'Figura w zeszycie w kratkę składa się z 14 całych kratek i 4 połówek kratki. Ile centymetrów kwadratowych wynosi jej pole? (Pamiętaj: 4 kratki = $1\text{ cm}^2$.)'
    options:
      - text: '$4\text{ cm}^2$'
        correct: true
      - text: '$16\text{ cm}^2$'
        feedback: 'To $16$ kratek, a każda kratka ma bok $0{,}5\text{ cm}$. Na $1\text{ cm}^2$ przypadają $4$ kratki!'
      - text: '$8\text{ cm}^2$'
      - text: '$18\text{ cm}^2$'
    explanation: 'Cztery połówki to $2$ całe kratki, więc figura ma $14 + 2 = 16$ kratek. Ponieważ $4$ kratki to $1\text{ cm}^2$, dzielimy $16 : 4 = 4\text{ cm}^2$.'
  - question: 'Ile wynosi pole prostokąta o wymiarach $12\text{ cm}$ i $5\text{ cm}$?'
    options:
      - text: '$60\text{ cm}^2$'
        correct: true
      - text: '$34\text{ cm}^2$'
        feedback: '$34\text{ cm}$ to obwód tego prostokąta.'
      - text: '$17\text{ cm}^2$'
      - text: '$60\text{ cm}$'
        feedback: Pamiętaj o jednostce pola – centymetry kwadratowe!
  - question: 'Które pole jest największe?'
    options:
      - text: '$2\text{ dm}^2$'
        correct: true
      - text: '$180\text{ cm}^2$'
        feedback: 'Zamień na centymetry kwadratowe: $2\text{ dm}^2 = 200\text{ cm}^2 > 180\text{ cm}^2$.'
      - text: '$9500\text{ mm}^2$'
        feedback: '$9500\text{ mm}^2 = 95\text{ cm}^2$.'
      - text: '$150\text{ cm}^2$'
    explanation: 'W centymetrach kwadratowych: $2\text{ dm}^2 = 200\text{ cm}^2$, $9500\text{ mm}^2 = 95\text{ cm}^2$. Największe jest $2\text{ dm}^2$.'
  - question: 'Prostokąt ma pole $72\text{ m}^2$, a jego szerokość to $8\text{ m}$. Ile wynosi jego obwód?'
    options:
      - text: '$34\text{ m}$'
        correct: true
      - text: '$9\text{ m}$'
        feedback: '$9\text{ m}$ to długość drugiego boku. Teraz policz jeszcze obwód!'
      - text: '$17\text{ m}$'
        feedback: '$8 + 9 = 17\text{ m}$ to tylko połowa obwodu.'
      - text: '$64\text{ m}$'
    explanation: 'Drugi bok ma $72 : 8 = 9\text{ m}$. Obwód to $2 \cdot 8 + 2 \cdot 9 = 16 + 18 = 34\text{ m}$.'
  - question: 'Z prostokątnego arkusza $10\text{ cm} \times 8\text{ cm}$ wycięto w środku prostokątne okienko $4\text{ cm} \times 3\text{ cm}$. Jakie pole ma pozostała ramka?'
    options:
      - text: '$68\text{ cm}^2$'
        correct: true
      - text: '$92\text{ cm}^2$'
        feedback: Skoro okienko wycięto, jego pole odejmujemy, a nie dodajemy.
      - text: '$73\text{ cm}^2$'
      - text: '$48\text{ cm}^2$'
    explanation: 'Cały arkusz ma $10 \cdot 8 = 80\text{ cm}^2$, okienko ma $4 \cdot 3 = 12\text{ cm}^2$. Zostaje $80 - 12 = 68\text{ cm}^2$.'
  - question: 'Zaznacz wszystkie prostokąty o bokach w pełnych metrach, które mają obwód równy $12\text{ m}$.'
    multiple: true
    options:
      - text: '$5\text{ m} \times 1\text{ m}$'
        correct: true
      - text: '$4\text{ m} \times 2\text{ m}$'
        correct: true
      - text: '$3\text{ m} \times 3\text{ m}$'
        correct: true
      - text: '$6\text{ m} \times 2\text{ m}$'
        feedback: 'Obwód prostokąta $6 \times 2$ to $2 \cdot 6 + 2 \cdot 2 = 16\text{ m}$.'
      - text: '$4\text{ m} \times 3\text{ m}$'
        feedback: 'Tu pole wynosi $12\text{ m}^2$, ale obwód to $14\text{ m}$!'
    explanation: 'Gdy obwód wynosi $12\text{ m}$, suma dwóch sąsiednich boków musi wynosić $6\text{ m}$: $5+1$, $4+2$ oraz $3+3$.'
  - question: 'Jaką wielkość obliczamy, gdy chcemy kupić płot dookoła ogródka, a jaką, gdy kupujemy nasiona trawy na ten ogródek?'
    options:
      - text: 'płot – obwód (w metrach), nasiona trawy – pole (w metrach kwadratowych)'
        correct: true
      - text: 'płot – pole, nasiona trawy – obwód'
      - text: 'w obu przypadkach obwód'
      - text: 'w obu przypadkach pole'
```

## Zadania z rozumowaniem

```reveal
title: Wyzwanie 1 – ogródek w kształcie litery L
prompt: |
  Staś i jego rodzice zakładają trawnik w kształcie litery L. Cała dolna krawędź ma 9 m, cała lewa krawędź ma 7 m, górna lewa krawędź ma 4 m, a prawa dolna krawędź ma 3 m.  
  a) Jakie jest pole tego trawnika?  
  b) Ile metrów obrzeża trzeba kupić, aby otoczyć cały trawnik dookoła?
hint: Najpierw wyznacz długości dwóch nieopisanych boków wnęki (odejmij znane kawałki od całej szerokości i wysokości). Pole policz przez podział albo dopełnienie, a obwód jako sumę wszystkich sześciu boków!
answer: |
  Brakujące boki wnęki: szerokość $9 - 4 = 5\text{ m}$, wysokość $7 - 3 = 4\text{ m}$.  
  a) **Pole** (przez dopełnienie): duży prostokąt $9 \cdot 7 = 63\text{ m}^2$, wnęka $5 \cdot 4 = 20\text{ m}^2$, więc pole trawnika to $63 - 20 = \mathbf{43\text{ m}^2}$. (Sprawdzenie cięciem pionowym: $4 \cdot 7 + 5 \cdot 3 = 28 + 15 = 43\text{ m}^2$.)  
  b) **Obwód**: dodajemy wszystkie sześć boków dookoła: $9 + 7 + 4 + 4 + 5 + 3 = \mathbf{32\text{ m}}$. Zauważ, że to dokładnie tyle samo co obwód całego prostokąta $9 \times 7$ ($2 \cdot 9 + 2 \cdot 7 = 32\text{ m}$)!
```

```reveal
title: Wyzwanie 2 – czy dwa razy dłuższe boki to dwa razy większe pole?
prompt: 'Zuzia ma kwadratową chustkę o boku 20 cm. Jej mama ma kwadratowy obrus o boku dwa razy dłuższym (40 cm). Zuzia mówi: „Skoro bok jest 2 razy dłuższy, to pole obrusu jest 2 razy większe niż pole mojej chustki”. Czy Zuzia ma rację? Sprawdź obliczeniami!'
hint: Oblicz pole chustki i pole obrusu, a potem podziel większe pole przez mniejsze.
answer: |
  Zuzia **nie ma racji**!  
  Pole chustki: $20\text{ cm} \cdot 20\text{ cm} = 400\text{ cm}^2$.  
  Pole obrusu: $40\text{ cm} \cdot 40\text{ cm} = 1600\text{ cm}^2$.  
  Dzielimy: $1600 : 400 = \mathbf{4}$. Gdy wydłużymy **oba** boki kwadratu $2$ razy, pole rośnie aż **$2 \cdot 2 = 4$ razy** (na obrusie zmieszczą się dokładnie $4$ chustki Zuzi!).
```

## Podsumowanie

- Pole mierzymy w jednostkach kwadratowych ($\text{mm}^2, \text{cm}^2, \text{dm}^2, \text{m}^2$), a obwód w jednostkach długości ($\text{mm}, \text{cm}, \text{dm}, \text{m}$).
- Wzory $P = a \cdot b$ (prostokąt) i $P = a \cdot a$ (kwadrat) wymagają **jednakowej jednostki** dla obu boków.
- Pola figur złożonych obliczamy przez podział na prostokąty albo przez dopełnienie do dużego prostokąta i odjęcie wyciętej części.
- Pole i obwód to dwie niezależne miary: ta sama długość ogrodzenia może zamknąć bardzo różne powierzchnie!
