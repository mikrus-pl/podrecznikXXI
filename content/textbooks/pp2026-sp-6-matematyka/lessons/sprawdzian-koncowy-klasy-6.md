---
title: 'Sprawdzian końcowy etapu klas IV–VI'
requirements: ["kl4-6.1.32", "kl4-6.1.34", "kl4-6.2.11", "kl4-6.3.5", "kl4-6.4.8", "kl4-6.4.14", "kl4-6.4.22", "kl4-6.5.3"]
minutes: 45
status: szkic
goals:
  - 'sprawdzisz całościowo swoje umiejętności z matematyki etapu klas IV–VI w $10$ przekrojowych zadaniach,'
  - 'połączysz kilka działów naraz w dwóch zadaniach otwartych na medal,'
  - 'stworzysz własną mapę mocnych stron i ewentualnych tematów do szybkiego odświeżenia przed klasą VII.'
keywords: [sprawdzian końcowy, klasy IV–VI, podsumowanie etapu, samoocena, gotowość do klasy VII]
---

## Wielki finał klas IV–VI

Przed Tobą kompletny sprawdzian podsumowujący całą matematykę szkoły podstawowej z klas IV–VI. Składa się z **10 zadań przekrojowych** w quizie (po jednym z każdego kluczowego działu) oraz **2 otwartych zadań na medal**.

```callout
kind: wskazowka
title: Jak podejść do sprawdzianu końcowego?
text: |-
  - Przygotuj czystą kartkę, długopis i pracuj spokojnie bez pośpiechu – masz pełne $45$ minut!
  - Zawsze zapisuj jednostki i wykonuj krótkie sprawdzenie wyniku (szczególnie w równaniach, procentach i zadaniach odwrotnych).
  - Po zakończeniu quizu spójrz na tabelę samooceny na dole lekcji – pokaże dokładnie, które obszary są już na medal!
```

## Część 1: Test przekrojowy (10 zadań)

```quiz
title: Sprawdzian końcowy etapu klas IV–VI
questions:
  - question: 'Zadanie 1 (liczby wymierne i kolejność działań): Oblicz wartość wyrażenia $\frac{3}{4} + 1{,}25 \cdot (-2) + 3^2$.'
    options:
      - text: '$7{,}25$'
        correct: true
      - text: '$12{,}25$'
        feedback: 'Zwróć uwagę na znak minus: $1{,}25 \cdot (-2) = -2{,}5$, a nie $+2{,}5$!'
      - text: '$4{,}25$'
        feedback: 'Sprawdź potęgę: $3^2$ to $3 \cdot 3$, czyli $9$, a nie $6$!'
      - text: '$5$'
        feedback: 'Pamiętaj o kolejności działań: najpierw mnożenie $1{,}25 \cdot (-2)$, a nie dodawanie $\frac{3}{4} + 1{,}25$!'
    explanation: |
      Liczymy zgodnie z kolejnością działań.

      Najpierw obliczamy potęgę oraz mnożenie:

      $$
      3^2 = 9
      $$

      $$
      1{,}25 \cdot (-2) = -2{,}5
      $$

      Zamieniamy ułamek zwykły na dziesiętny ($\frac{3}{4} = 0{,}75$) i dodajemy liczby dodatnie:

      $$
      0{,}75 + 9 = 9{,}75
      $$

      Na koniec odejmujemy $2{,}5$:

      $$
      9{,}75 - 2{,}5 = 7{,}25
      $$
  - question: 'Zadanie 2 (procenty w praktyce): Rower kosztował $1200\ \text{zł}$. Podczas jesiennej wyprzedaży obniżono jego cenę o $20\%$. Ile kosztuje rower po obniżce?'
    options:
      - text: '$960\ \text{zł}$'
        correct: true
      - text: '$240\ \text{zł}$'
        feedback: '$240\ \text{zł}$ to sama kwota obniżki (rabat). Odejmij ją od ceny początkowej $1200\ \text{zł}$!'
      - text: '$1180\ \text{zł}$'
        feedback: 'Obniżka wynosi $20\%$ (czyli jedną piątą ceny), a nie $20\ \text{zł}$!'
      - text: '$1000\ \text{zł}$'
    explanation: |
      Najpierw obliczamy kwotę obniżki ($20\%$ to jedna piąta ceny):

      $$
      \frac{1}{5} \cdot 1200\text{ zł} = 240\text{ zł}
      $$

      Odejmujemy rabat od ceny początkowej:

      $$
      1200\text{ zł} - 240\text{ zł} = 960\text{ zł}
      $$
  - question: 'Zadanie 3 (skala na mapie): Na mapie w skali $1 : 200\,000$ odległość między dwoma miastami wynosi $4{,}5\ \text{cm}$. Jaka jest rzeczywista odległość między nimi?'
    options:
      - text: '$9\ \text{km}$'
        correct: true
      - text: '$90\ \text{km}$'
        feedback: 'Sprawdź zera! $1\ \text{km} = 100\,000\ \text{cm}$, więc $200\,000\ \text{cm} = 2\ \text{km}$ (nie $20\ \text{km}$!).'
      - text: '$0{,}9\ \text{km}$'
      - text: '$45\ \text{km}$'
    explanation: |
      Skala $1 : 200\,000$ oznacza, że $1\text{ cm}$ na mapie to $200\,000\text{ cm}$ w terenie. Zamieniamy centymetry na kilometry:

      $$
      200\,000\text{ cm} = 2\text{ km}
      $$

      Mnożymy odległość na mapie przez $2\text{ km}$:

      $$
      4{,}5 \cdot 2\text{ km} = 9\text{ km}
      $$
  - question: 'Zadanie 4 (prędkość i czas): Pociąg jedzie ze stałą prędkością $90\ \text{km/h}$. Ile minut zajmie mu przejechanie odcinka o długości $60\ \text{km}$?'
    options:
      - text: '$40$ minut'
        correct: true
      - text: '$90$ minut'
        feedback: 'Skoro pociąg w $60$ minut pokonuje $90\ \text{km}$, to krótszą trasę ($60\ \text{km}$) przejedzie w czasie krótszym niż godzina!'
      - text: '$45$ minut'
        feedback: 'W $45$ minut ($\frac{3}{4}$ godziny) pociąg przejechałby $\frac{3}{4} \cdot 90 = 67{,}5\ \text{km}$.'
      - text: '$30$ minut'
    explanation: |
      Obliczamy czas przejazdu w godzinach jako iloraz drogi i prędkości:

      $$
      t = \frac{60}{90}\text{ h}
      $$

      Po skróceniu ułamka przez $30$:

      $$
      t = \frac{2}{3}\text{ h}
      $$

      Zamieniamy godziny na minuty (mnożymy przez $60$):

      $$
      \frac{2}{3} \cdot 60\text{ min} = 40\text{ min}
      $$
  - question: 'Zadanie 5 (równanie): Jaką liczbą jest rozwiązanie równania $4x + 9 = 37$?'
    options:
      - text: '$x = 7$'
        correct: true
      - text: '$x = 11{,}5$'
        feedback: 'Aby usunąć $+9$ z lewej strony, **odejmij** $9$ od obu stron ($37 - 9 = 28$), a nie dodawaj!'
      - text: '$x = 28$'
        feedback: '$28$ to wartość $4x$ – podziel jeszcze obie strony przez $4$!'
      - text: '$x = 6$'
    explanation: |
      Najpierw odejmujemy $9$ od obu stron równania:

      $$
      4x = 28
      $$

      Następnie dzielimy obie strony przez $4$:

      $$
      x = 7
      $$

      Sprawdzenie:

      $$
      4 \cdot 7 + 9 = 37
      $$
  - question: 'Zadanie 6 (kąty w trójkącie): W trójkącie równoramiennym kąt między równymi ramionami ma miarę $40^\circ$. Jaką miarę ma każdy z dwóch kątów przy podstawie?'
    options:
      - text: '$70^\circ$'
        correct: true
      - text: '$40^\circ$'
        feedback: 'Wtedy suma kątów wyniosłaby tylko $120^\circ$, a w każdym trójkącie musi być dokładnie $180^\circ$!'
      - text: '$140^\circ$'
        feedback: '$140^\circ$ to suma obu kątów przy podstawie razem – podziel przez $2$!'
      - text: '$50^\circ$'
    explanation: |
      Kąty przy podstawie trójkąta równoramiennego są równe. Najpierw obliczamy ich wspólną sumę:

      $$
      180^\circ - 40^\circ = 140^\circ
      $$

      Dzielimy wynik na dwa równe kąty:

      $$
      140^\circ : 2 = 70^\circ
      $$
  - question: 'Zadanie 7 (pole trapezu i ary): Działka w kształcie trapezu ma podstawy długości $35\ \text{m}$ i $45\ \text{m}$ oraz wysokość $20\ \text{m}$. Ile arów wynosi jej powierzchnia?'
    options:
      - text: '$8\ \text{a}$'
        correct: true
      - text: '$80\ \text{a}$'
        feedback: 'Pole w metrach kwadratowych wynosi $800\ \text{m}^2$. Aby zamienić na ary, podziel przez $100$!'
      - text: '$16\ \text{a}$'
        feedback: 'Pamiętaj o dzieleniu przez $2$ we wzorze na pole trapezu!'
      - text: '$0{,}8\ \text{a}$'
    explanation: |
      Podstawiamy wymiary do wzoru na pole trapezu:

      $$
      P = \frac{(35 + 45) \cdot 20}{2}
      $$

      Dodajemy długości podstaw ($35 + 45 = 80$):

      $$
      P = \frac{80 \cdot 20}{2}
      $$

      Po obliczeniu otrzymujemy pole w metrach kwadratowych:

      $$
      P = 800\text{ m}^2
      $$

      Zamieniamy metry kwadratowe na ary ($1\text{ a} = 100\text{ m}^2$):

      $$
      800\text{ m}^2 = 8\text{ a}
      $$
  - question: 'Zadanie 8 (zadanie odwrotne z polem): Pole trójkąta wynosi $42\ \text{cm}^2$, a długość jego podstawy to $14\ \text{cm}$. Ile wynosi wysokość opuszczona na tę podstawę?'
    options:
      - text: '$6\ \text{cm}$'
        correct: true
      - text: '$3\ \text{cm}$'
        feedback: 'Sprawdź: $\frac{14 \cdot 3}{2} = 21\ \text{cm}^2$, a ma być $42\ \text{cm}^2$! Pamiętaj o podwojeniu pola trójkąta!'
      - text: '$12\ \text{cm}$'
      - text: '$28\ \text{cm}$'
    explanation: |
      Zapisujemy równanie ze wzoru na pole trójkąta:

      $$
      \frac{14 \cdot h}{2} = 42
      $$

      Skracamy $14$ przez $2$:

      $$
      7 \cdot h = 42
      $$

      Dzielimy obie strony przez $7$:

      $$
      h = 6\text{ cm}
      $$
  - question: 'Zadanie 9 (objętość bryły z wycięciem): Z prostopadłościanu o wymiarach $6\ \text{dm} \times 5\ \text{dm} \times 4\ \text{dm}$ wycięto w narożniku sześcian o krawędzi $2\ \text{dm}$. Jaką objętość ma pozostała bryła?'
    options:
      - text: '$112\ \text{dm}^3$'
        correct: true
      - text: '$118\ \text{dm}^3$'
        feedback: 'Objętość wyciętego sześcianu to $2 \cdot 2 \cdot 2 = 8\ \text{dm}^3$, a nie $2\ \text{dm}^3$!'
      - text: '$114\ \text{dm}^3$'
      - text: '$128\ \text{dm}^3$'
        feedback: 'Sześcian został wycięty, więc jego objętość odejmujemy.'
    explanation: |
      Obliczamy objętość całego prostopadłościanu:

      $$
      V_1 = 6 \cdot 5 \cdot 4 = 120\text{ dm}^3
      $$

      Obliczamy objętość wyciętego sześcianu:

      $$
      V_2 = 2^3 = 8\text{ dm}^3
      $$

      Odejmujemy objętość wyciętej kostki:

      $$
      120\text{ dm}^3 - 8\text{ dm}^3 = 112\text{ dm}^3
      $$
  - question: 'Zadanie 10 (średnia arytmetyczna): Przez pięć kolejnych dni notowano temperaturę w południe: $14\ ^\circ\text{C}$, $17\ ^\circ\text{C}$, $16\ ^\circ\text{C}$, $19\ ^\circ\text{C}$ oraz $14\ ^\circ\text{C}$. Ile wynosiła średnia arytmetyczna tych temperatur?'
    options:
      - text: '$16\ ^\circ\text{C}$'
        correct: true
      - text: '$15\ ^\circ\text{C}$'
        feedback: 'Zsumuj uważnie: $14 + 17 + 16 + 19 + 14 = 80$, a potem podziel $80 : 5$!'
      - text: '$17\ ^\circ\text{C}$'
      - text: '$80\ ^\circ\text{C}$'
        feedback: '$80$ to suma pięciu pomiarów – podziel wynik przez $5$!'
    explanation: |
      Najpierw obliczamy sumę wszystkich pięciu temperatur:

      $$
      14 + 17 + 16 + 19 + 14 = 80\ ^\circ\text{C}
      $$

      Dzielimy sumę przez liczbę dni ($5$):

      $$
      80\ ^\circ\text{C} : 5 = 16\ ^\circ\text{C}
      $$
```

## Część 2: Dwa zadania przekrojowe na medal

Te dwa zadania łączą w sobie po kilka rozdziałów naraz – prawdziwa wizytówka klasy VI!

```reveal
title: Zadanie na medal 1 – skala, pole prostokąta i procenty
prompt: 'Na planie architektonicznym w skali $1 : 100$ prostokątny taras ma wymiary $6\ \text{cm}$ na $4\ \text{cm}$. Właściciele kupują płytki na ten taras i doliczają $10\%$ zapasu na docinki. Ile metrów kwadratowych płytek powinni zamówić?'
hint: 'Najpierw przelicz oba wymiary ze skali $1 : 100$ na rzeczywiste metry, policz pole tarasu, a na końcu dodaj $10\%$ tego pola!'
steps:
  - label: 'Krok 1 – Rzeczywista długość tarasu'
    text: 'Skala $1 : 100$ oznacza, że wymiary w terenie są $100$ razy większe niż na planie.'
    eq: '6\text{ cm} \cdot 100 = 600\text{ cm}'
    op: 'Zamieniamy centymetry na metry'
    why: 'W jednym metrze mieści się $100\text{ cm}$, więc dzielimy $600$ przez $100$, aby pracować od razu w metrach.'
  - eq: 'a = 6\text{ m}'
    op: 'W taki sam sposób przeliczamy szerokość tarasu'
    why: 'Do obliczenia pola w metrach kwadratowych oba wymiary muszą być podane w metrach.'
  - label: 'Krok 2 – Rzeczywista szerokość tarasu'
    eq: '4\text{ cm} \cdot 100 = 400\text{ cm}'
    op: 'Zamieniamy centymetry na metry'
    why: 'Dzielimy $400$ przez $100$ i otrzymujemy szerokość tarasu w metrach.'
  - eq: 'b = 4\text{ m}'
    op: 'Obliczamy pole prostokątnego tarasu'
    why: 'Pole prostokąta to iloczyn jego długości i szerokości ($P = a \cdot b$).'
  - label: 'Krok 3 – Pole tarasu'
    eq: 'P = 6\text{ m} \cdot 4\text{ m} = 24\text{ m}^2'
    op: 'Obliczamy $10\%$ zapasu na docinki'
    why: '$10\%$ z dowolnej liczby to jedna dziesiąta tej liczby – wystarczy przesunąć przecinek o jedno miejsce w lewo.'
  - label: 'Krok 4 – Zapas płytek ($10\%$)'
    eq: '10\% \cdot 24\text{ m}^2 = 2{,}4\text{ m}^2'
    op: 'Dodajemy zapas do pola tarasu'
    why: 'Zamawiamy płytki zarówno na sam taras, jak i na zapas przy przycinaniu.'
  - label: 'Krok 5 – Łączna powierzchnia do zamówienia'
    eq: '24\text{ m}^2 + 2{,}4\text{ m}^2 = 26{,}4\text{ m}^2'
result: 'Właściciele powinni zamówić **$26{,}4\text{ m}^2$** płytek.'
```

```reveal
title: Zadanie na medal 2 – bryły, objętość i sześcian liczby
prompt: 'Cztery identyczne małe sześciany zrobione z tego samego metalu mają łącznie dokładnie taką samą objętość jak jeden duży prostopadłościan o objętości $500\ \text{cm}^3$. Jaką długość ma krawędź jednego małego sześcianu?'
hint: 'Podziel łączną objętość przez $4$, aby poznać objętość jednego sześcianu, a następnie znajdź liczbę, której sześcian ($a^3$) daje ten wynik!'
steps:
  - label: 'Krok 1 – Objętość jednego małego sześcianu'
    text: 'Skoro cztery identyczne sześciany mają razem $500\text{ cm}^3$, dzielimy tę objętość na $4$ równe części.'
    eq: 'V = 500\text{ cm}^3 : 4 = 125\text{ cm}^3'
    op: 'Zapisujemy warunek na długość krawędzi $a$'
    why: 'Objętość sześcianu o krawędzi $a$ obliczamy ze wzoru $V = a^3$, czyli mnożymy krawędź trzy razy przez siebie.'
  - label: 'Krok 2 – Równanie na długość krawędzi'
    eq: 'a^3 = 125'
    op: 'Szukamy liczby, której trzecia potęga wynosi $125$'
    why: 'Sprawdzamy kolejne liczby naturalne: $4^3 = 64$ (za mało), natomiast $5 \cdot 5 \cdot 5 = 125$ – dokładnie tyle!'
  - label: 'Krok 3 – Długość krawędzi'
    eq: 'a = 5\text{ cm}'
result: 'Krawędź jednego małego sześcianu ma długość **$5\text{ cm}$**.'
```

## Twoja mapa samooceny przed klasą VII

Sprawdź swoje odpowiedzi z quizu w tabeli poniżej, aby zobaczyć, co jest już Twoją supermocą, a do którego rozdziału warto zajrzeć na 15 minut przed wakacjami:

| Numer zadania | Sprawdzany dział | Jeśli był błąd – gdzie warto wrócić? |
|---|---|---|
| Zadanie 1 | Liczby wymierne, potęgi i kolejność działań | Rozdział 1 |
| Zadanie 2 | Procenty i obliczenia praktyczne | Rozdział 2 |
| Zadanie 3 i 4 | Skala, prędkość, droga i czas | Rozdział 3 |
| Zadanie 5 | Wyrażenia algebraiczne i równania | Rozdział 4 |
| Zadanie 6 | Kąty i własności trójkątów | Rozdział 5 |
| Zadanie 7 i 8 | Pola wielokątów, ary i zadania odwrotne | Rozdział 6 |
| Zadanie 9 | Objętość brył i jednostki objętości | Rozdział 7 |
| Zadanie 10 | Statystyka i średnia arytmetyczna | Rozdział 8 |

## Podsumowanie

- **9–10 poprawnych odpowiedzi + zadania na medal:** rewelacyjne przygotowanie do klasy VII – masz opanowane wszystkie fundamenty!
- **7–8 poprawnych odpowiedzi:** bardzo dobry poziom! Przejrzyj tylko 1–2 rozdziały wskazane w tabeli samooceny, aby wyeliminować drobne potknięcia.
- **Mniej niż 7 poprawnych odpowiedzi:** to cenna mapa wskazówek! Wybierz z tabeli dwa działy, w których pojawiły się trudności, i przerób ponownie ich lekcje powtórkowe.
- Gratulacje ukończenia całego podręcznika matematyki dla klasy VI – przed Tobą kolejne matematyczne przygody w klasie VII!
