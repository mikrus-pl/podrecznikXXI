---
title: 'Powtórka na start: działania, potęgi i kolejność działań'
requirements: ["kl4-6.II.4", "kl4-6.II.8", "kl4-6.II.9"]
minutes: 45
status: szkic
goals:
  - przypomnisz sobie sprytne sposoby liczenia w pamięci bez pisemnych słupków,
  - utrwalisz znaczenie kwadratów i sześcianów liczb naturalnych,
  - bezbłędnie zastosujesz kolejność wykonywania działań w wyrażeniach z nawiasami i potęgami,
  - zapiszesz treść prostego zadania z życia codziennego jednym wyrażeniem arytmetycznym.
keywords: [powtórka, działania w pamięci, rozdzielność, dzielenie z resztą, potęgi, kwadrat, sześcian, kolejność działań, nawiasy]
---

## Mapa powtórki na start

Witaj w piątej klasie! Zanim wyruszysz w świat podzielności i liczb pierwszych, warto rozgrzać rachunkową formę po wakacjach. Klasa V b organizuje właśnie sobotni piknik w parku: trzeba policzyć budżet na przekąski, podzielić owoce między zespoły i sprawdzić wymiary kwadratowych mat. Wszystkie te sprawy rozwiązują narzędzia, które już znasz z czwartej klasy.

```steps
title: Pięć umiejętności na mocny start
steps:
  - icon: ⚡
    text: '**Sprytne liczenie w pamięci**: przemienność i łączność pozwalają łączyć liczby w okrągłe dziesiątki i setki, a rozdzielność rozbija trudne mnożenie na łatwe kawałki.'
  - icon: 🧺
    text: '**Dzielenie z resztą**: wynik to iloraz i reszta, która zawsze jest mniejsza od dzielnika. Sprawdzenie robisz mnożeniem i dodaniem reszty.'
  - icon: 🎲
    text: '**Kwadraty i sześciany**: $a^2 = a \cdot a$ to pole kwadratu z kafelków, a $a^3 = a \cdot a \cdot a$ to liczba kostek w sześcianie.'
  - icon: 🪜
    text: '**Drabina kolejności działań**: nawiasy, potem potęgowanie, dalej mnożenie i dzielenie (od lewej do prawej), a na końcu dodawanie i odejmowanie (od lewej do prawej).'
  - icon: 📝
    text: '**Jedno wyrażenie dla zadania**: nawiasy pokazują, którą część rachunku trzeba złożyć w całość przed pomnożeniem albo podzieleniem.'
done: Rozgrzewka gotowa!
```

## Sprytne liczenie w pamięci

Maja i Filip kupują na piknik **4 zgrzewki wody po 25 zł** oraz **6 paczek paluszków po 19 zł**. Czy trzeba wyciągać kartkę do mnożenia pisemnego? Wcale nie!

W pamięci liczy się najwygodniej, gdy polujesz na **okrągłe dziesiątki, setki i tysiące**:

```derivation
title: 'Sprytne liczenie: łączenie par oraz podwajanie i połowienie'
parts:
  - label: 'Łączenie par do dziesiątek'
    task: '37 + 48 + 13'
    idea: 'Przestaw składniki tak, by połączyć $37$ z $13$ – jedności $7$ i $3$ dają razem $10$, więc wyjdzie okrągłe $50$.'
    steps:
      - eq: '(37 + 13) + 48'
        op: 'Liczymy nawias'
      - eq: '50 + 48 = 98'
    final: '37 + 48 + 13 = 98'
  - label: 'Łączenie par do setek'
    task: '4 \cdot 17 \cdot 25'
    idea: 'Połącz w parę $4$ i $25$, bo $4 \cdot 25 = 100$, a przez $100$ mnoży się błyskawicznie.'
    steps:
      - eq: '(4 \cdot 25) \cdot 17'
        op: 'Liczymy nawias'
      - eq: '100 \cdot 17 = 1700'
    final: '4 \cdot 17 \cdot 25 = 1700'
  - label: 'Podwajanie i połowienie czynników'
    task: '16 \cdot 25'
    idea: 'Jeden czynnik dziel na pół, a drugi podwajaj, aż pojawi się okrągłe $100$. Iloczyn się nie zmienia, bo jeden czynnik maleje $2$ razy, a drugi rośnie $2$ razy.'
    steps:
      - eq: '16 \cdot 25 = 8 \cdot 50'
        op: 'Jeszcze raz: połowa z $8$, podwojone $50$'
      - eq: '8 \cdot 50 = 4 \cdot 100 = 400'
    final: '16 \cdot 25 = 400'
```

```derivation
title: 'Sprytne liczenie: rozdzielność w mnożeniu i dzieleniu'
parts:
  - label: 'Rozdzielność mnożenia'
    task: '6 \cdot 19'
    idea: 'Zapisz $19$ jako $20 - 1$ – przez okrągłą dwudziestkę mnoży się w pamięci znacznie łatwiej.'
    steps:
      - eq: '6 \cdot 19 = 6 \cdot (20 - 1)'
        op: 'Mnożymy każdą liczbę w nawiasie przez $6$'
        why: 'Sześć razy po $19$ to sześć razy po $20$, tylko bez sześciu jedynek: $6 \cdot 20 - 6 \cdot 1$.'
      - eq: '6 \cdot 20 - 6 \cdot 1 = 120 - 6 = 114'
    final: '6 \cdot 19 = 114'
  - label: 'Rozbijanie dzielnej na wygodne części'
    task: '96 : 4'
    idea: 'Rozbij $96$ na $80 + 16$ – obie liczby łatwo podzielić przez $4$.'
    steps:
      - eq: '96 : 4 = (80 + 16) : 4'
        op: 'Dzielimy każdą część osobno'
      - eq: '80 : 4 + 16 : 4 = 20 + 4 = 24'
    final: '96 : 4 = 24'
```

```callout
kind: wskazowka
title: Złote pary w mnożeniu
text: |
  Warto pamiętać trzy błyskawiczne pary, które dają okrągłe liczby:
  - $2 \cdot 5 = 10$
  - $4 \cdot 25 = 100$
  - $8 \cdot 125 = 1000$

  Gdy widzisz w iloczynie $25$ albo $125$, sprawdź, czy z sąsiedniej liczby możesz „pożyczyć” czynnik $4$ albo $8$!
```

## Dzielenie z resztą – szybkie przypomnienie

Na piknik przyjechały **53 jabłka**, które trzeba zapakować po **6 sztuk** do papierowych torebek. Ile pełnych torebek powstanie i ile jabłek zostanie luzem?

$$
53 : 6 = 8\text{ reszty }5
$$

Sprawdzenie mnożeniem i dodaniem reszty ($8 \cdot 6 = 48$):

$$
48 + 5 = 53
$$

Zwróć uwagę na dwie żelazne zasady:
1. **Reszta jest zawsze mniejsza od dzielnika** (tu $5 < 6$; gdyby zostało 6 lub więcej jabłek, dałoby się spakować jeszcze jedną pełną torebkę!).
2. Gdy reszta wynosi **$0$**, mówimy, że liczba dzieli się **bez reszty** – właśnie od tego zaczniemy już na następnej lekcji cały nowy rozdział o podzielności!

## Kwadraty i sześciany – bez pomyłek

Kwadratowa mata piknikowa ma wzór w kratkę $5$ na $5$, czyli mieści $5^2 = 5 \cdot 5$ ($25$ kratek). Pudełko w kształcie sześcianu o krawędzi $4$ kostek pomieści $4^3 = 4 \cdot 4 \cdot 4$ ($64$ małe kostki).

| Zapis potęgowy | Czytamy | Rozwinięcie | Wartość |
| :--- | :--- | :--- | :---: |
| $6^2$ | sześć do kwadratu (do potęgi drugiej) | $6 \cdot 6$ | $36$ |
| $10^2$ | dziesięć do kwadratu | $10 \cdot 10$ | $100$ |
| $2^3$ | dwa do sześcianu (do potęgi trzeciej) | $2 \cdot 2 \cdot 2$ | $8$ |
| $5^3$ | pięć do sześcianu | $5 \cdot 5 \cdot 5$ | $125$ |
| $1^3$ | jeden do sześcianu | $1 \cdot 1 \cdot 1$ | $1$ |

```callout
kind: uwaga
title: Najczęstszy błąd przy potęgach!
text: |
  Wykładnik mówi, **ile razy mnożysz podstawę przez samą siebie** – to NIE jest zwykłe mnożenie przez wykładnik!
  - $3^2 = 3 \cdot 3 = 9$ (a nie $3 \cdot 2 = 6$)
  - $2^3 = 2 \cdot 2 \cdot 2 = 8$ (a nie $2 \cdot 3 = 6$)
  - $10^3 = 10 \cdot 10 \cdot 10 = 1000$ (a nie $30$)
```

## Kolejność działań – bez wpadek!

Pamiętasz, dlaczego w wyrażeniu $6 + 3 \cdot 4$ mnożenie wygrywa z dodawaniem? Bo mnożenie to skrócony zapis powtarzanego dodawania ($3 \cdot 4 = 4 + 4 + 4$), a potęgowanie to jeszcze ciaśniejszy skrót powtarzanego mnożenia.

```scene
model: matematyka/kolejnosc-dzialan
title: Paczki w paczkach
caption: Kliknij podświetlone pudełko albo przesuń suwak, żeby policzyć kolejne działanie. Przełącznik „Rozpakuj mnożenie” pokazuje, co kryje się w paczce.
height: 440
params: { wyrazenie: podstawa }
controls:
  - { id: krok, label: Policzone działania, type: slider, min: 0, max: 3, step: 1, value: 0 }
  - { id: rozpakuj, label: Rozpakuj mnożenie, type: toggle }
steps:
  - title: Paczka w paczce
    text: 'Ten sam pomysł co w $6 + 3 \cdot 4$, tylko z dwójką na początku: w $2 + 3 \cdot 4$ mnożenie siedzi w osobnym, mniejszym pudełku.'
    focus: paczka
    state: { wyrazenie: podstawa, krok: 0, rozpakuj: false }
  - title: Co jest w paczce?
    text: 'Paczka $3 \cdot 4$ to skrót dodawania $4 + 4 + 4$. Dopóki jej nie rozpakujesz, nie wiesz, ile naprawdę dodajesz.'
    focus: nastepne
    state: { wyrazenie: podstawa, krok: 0, rozpakuj: true }
  - title: Najpierw wnętrze
    text: 'Liczymy pudełko, w którym są same liczby: $3 \cdot 4 = 12$. Paczka zamienia się w zwykłą liczbę.'
    state: { wyrazenie: podstawa, krok: 1, rozpakuj: false }
  - title: Na końcu dodawanie
    text: 'Zostaje $2 + 12 = 14$. Gdyby liczyć po kolei od lewej, wyszłoby błędne $20$.'
    focus: wynik
    state: { wyrazenie: podstawa, krok: 2 }
  - title: Dzielenie i mnożenie – od lewej
    text: 'W $2 + 18 : 3 \cdot 2$ dzielenie i mnożenie są równouprawnione – jak w $48 : 6 \cdot 2$. Najpierw to z lewej: $18 : 3$.'
    focus: nastepne
    state: { wyrazenie: kolejnosc, krok: 0 }
  - title: Krok po kroku
    text: 'Potem $6 \cdot 2 = 12$, a na końcu $2 + 12 = 14$. Przesuń suwak albo klikaj pudełka i sprawdź każdy krok.'
    focus: wynik
    state: { wyrazenie: kolejnosc, krok: 3 }
parts:
  - id: paczka
    name: Całe wyrażenie
    text: 'Największe pudełko to całe wyrażenie. Jego wynik poznasz dopiero wtedy, gdy wszystkie mniejsze pudełka zamienią się w liczby.'
  - id: nastepne
    name: Następne działanie
    text: 'Podświetlone pudełko zawiera same liczby i jest pierwsze w kolejności działań. Kliknij je, żeby je policzyć.'
  - id: wynik
    name: Co już policzono
    text: Pod rysunkiem widać ostatni krok i to, co liczymy teraz – razem z powodem.
```

Dlatego obowiązuje stała kolejność:
1. **Nawiasy** (od najbardziej wewnętrznego).
2. **Potęgowanie**.
3. **Mnożenie i dzielenie** – są równouprawnione, więc liczysz je **od lewej do prawej**.
4. **Dodawanie i odejmowanie** – także są równouprawnione, więc liczysz je **od lewej do prawej**.

Zobacz, jak działają dwie słynne pułapki, w które najłatwiej wpaść:

```derivation
title: 'Dwie klasyczne pułapki – zawsze od lewej do prawej'
parts:
  - label: 'Pułapka 1 – odejmowanie i dodawanie'
    task: '30 - 12 + 5'
    idea: 'Odejmowanie i dodawanie są równorzędne, więc liczymy po kolei od lewej do prawej: najpierw $30 - 12$, a nie $12 + 5$.'
    steps:
      - eq: '30 - 12 + 5 = 18 + 5'
        note: 'Gdyby błędnie zacząć od $12 + 5 = 17$, wyszłoby niepoprawne $30 - 17 = 13$.'
        op: 'Teraz dodawanie'
    final: '30 - 12 + 5 = 23'
  - label: 'Pułapka 2 – dzielenie i mnożenie'
    task: '48 : 6 \cdot 2'
    idea: 'Dzielenie i mnożenie są równorzędne, więc liczymy od lewej do prawej: najpierw $48 : 6$, a nie $6 \cdot 2$.'
    steps:
      - eq: '48 : 6 \cdot 2 = 8 \cdot 2'
        note: 'Gdyby błędnie pomnożyć najpierw $6 \cdot 2 = 12$, wyszłoby niepoprawne $48 : 12 = 4$.'
        op: 'Teraz mnożenie'
    final: '48 : 6 \cdot 2 = 16'
```

Policzmy razem jedno dłuższe wyrażenie metodą schodków (linijka pod linijką):

```derivation
title: 'Metoda schodków – dłuższe wyrażenie'
idea: 'Najpierw nawias (a w nim potęga przed dodawaniem), potem mnożenie i dzielenie, a na końcu odejmowanie i dodawanie od lewej do prawej. Każdy schodek to jedna linijka.'
steps:
  - eq: '80 - (2 + 3^2) \cdot 5 + 24 : 8'
    op: 'Potęga w nawiasie: $3^2 = 9$'
  - eq: '80 - (2 + 9) \cdot 5 + 24 : 8'
    op: 'Kończymy nawias: $2 + 9 = 11$'
  - eq: '80 - 11 \cdot 5 + 24 : 8'
    op: 'Mnożenie $11 \cdot 5 = 55$ i dzielenie $24 : 8 = 3$'
    why: 'Mnożenie i dzielenie mają pierwszeństwo przed odejmowaniem i dodawaniem. Tu stoją w osobnych miejscach wyrażenia, więc można policzyć oba w jednym schodku.'
  - eq: '80 - 55 + 3'
    op: 'Od lewej: najpierw $80 - 55$'
    why: 'Odejmowanie i dodawanie są równorzędne, więc liczymy od lewej do prawej.'
  - eq: '25 + 3 = 28'
final: '80 - (2 + 3^2) \cdot 5 + 24 : 8 = 28'
```

## Fiszki i dopasowanki na rozgrzewkę

```flashcards
title: Najważniejsze pojęcia na start
cards:
  - { front: 'Przemienność i łączność', back: 'Kolejność dodawania (albo mnożenia) oraz sposób grupowania składników nie zmienia wyniku: $37 + 48 + 13 = (37 + 13) + 48$.' }
  - { front: 'Rozdzielność mnożenia', back: 'Czynnik poza nawiasem mnoży każdy składnik z osobna: $7 \cdot 29 = 7 \cdot (30 - 1) = 210 - 7 = 203$.' }
  - { front: 'Kwadrat liczby $a$', back: 'Potęga $a^2 = a \cdot a$, czyli iloczyn dwóch takich samych czynników (np. $7^2 = 49$).' }
  - { front: 'Sześcian liczby $a$', back: 'Potęga $a^3 = a \cdot a \cdot a$, czyli iloczyn trzech takich samych czynników (np. $3^3 = 27$).' }
  - { front: 'Równouprawnione działania', back: 'Mnożenie i dzielenie mają taki sam priorytet (idziemy od lewej do prawej). Tak samo dodawanie i odejmowanie.' }
  - { front: 'Warunek na resztę z dzielenia', back: 'Reszta musi być zawsze mniejsza od dzielnika (i co najmniej równa 0).' }
```

```match
title: Połącz wyrażenie z jego poprawną wartością
pairs:
  - { left: '$2 + 3 \cdot 4^2$', right: '50' }
  - { left: '$(2 + 3) \cdot 4^2$', right: '80' }
  - { left: '$36 : 6 \cdot 2$', right: '12' }
  - { left: '$36 : (6 \cdot 2)$', right: '3' }
  - { left: '$25 \cdot 16$', right: '400' }
  - { left: '$50 - 18 + 7$', right: '39' }
```

## Sprawdź formę na start

```quiz
title: Rozgrzewka przed piątkową matematyką
questions:
  - question: 'Ile wynosi $25 \cdot 28$? Policz sprytnie w pamięci!'
    options:
      - text: '700'
        correct: true
      - text: '600'
        feedback: 'Rozbij 28 jako $4 \cdot 7$: wtedy $25 \cdot 4 = 100$, a $100 \cdot 7 = 700$.'
      - text: '528'
      - text: '750'
    explanation: |
      Rozbijamy $28 = 4 \cdot 7$ i łączymy $25$ z czwórką:

      $$
      25 \cdot 28 = (25 \cdot 4) \cdot 7
      $$

      $$
      100 \cdot 7 = 700
      $$
  - question: 'Ile wynosi $4^3$?'
    options:
      - text: '64'
        correct: true
      - text: '12'
        feedback: 'Uwaga na pułapkę! $4^3$ to $4 \cdot 4 \cdot 4$, a nie $4 \cdot 3$.'
      - text: '16'
        feedback: '$16$ to $4^2$, a potrzebujemy jeszcze jednego mnożenia przez 4.'
      - text: '81'
        feedback: '$81$ to $3^4$, a tu podstawą jest 4.'
    explanation: |
      Sześcian liczby $4$ to iloczyn trzech czwórek:

      $$
      4^3 = 4 \cdot 4 \cdot 4
      $$

      Najpierw $4 \cdot 4 = 16$, a potem mnożymy wynik przez $4$:

      $$
      16 \cdot 4 = 64
      $$
  - question: 'Jaka jest wartość wyrażenia $40 - 15 + 5$?'
    options:
      - text: '30'
        correct: true
      - text: '20'
        feedback: 'Odejmowanie i dodawanie wykonujemy od lewej do prawej: najpierw $40 - 15 = 25$, potem $25 + 5$.'
      - text: '50'
      - text: '25'
    explanation: |
      Idziemy od lewej do prawej – najpierw odejmowanie:

      $$
      40 - 15 = 25
      $$

      Następnie dodajemy $5$:

      $$
      25 + 5 = 30
      $$
  - question: 'Ile wynosi $72 : 9 \cdot 2$?'
    options:
      - text: '16'
        correct: true
      - text: '4'
        feedback: 'Dzielenie i mnożenie są równouprawnione! Najpierw liczysz $72 : 9 = 8$, a dopiero potem $8 \cdot 2$.'
      - text: '18'
      - text: '14'
    explanation: |
      Dzielenie i mnożenie wykonujemy od lewej do prawej:

      $$
      72 : 9 = 8
      $$

      Następnie mnożymy wynik przez $2$:

      $$
      8 \cdot 2 = 16
      $$
  - question: 'Oblicz $5 + 2 \cdot 3^2 - 4$.'
    options:
      - text: '19'
        correct: true
      - text: '59'
        feedback: 'Najpierw potęgowanie ($3^2 = 9$), potem mnożenie ($2 \cdot 9 = 18$), a dopiero na końcu dodawanie i odejmowanie.'
      - text: '37'
        feedback: 'W wyrażeniu $2 \cdot 3^2$ do kwadratu podnosimy tylko trójkę, a nie iloczyn $2 \cdot 3$.'
      - text: '13'
        feedback: 'Pamiętaj, że $3^2 = 9$, a nie $6$.'
    explanation: |
      Najpierw obliczamy potęgę $3^2 = 9$:

      $$
      5 + 2 \cdot 9 - 4
      $$

      Następnie wykonujemy mnożenie $2 \cdot 9 = 18$:

      $$
      5 + 18 - 4
      $$

      Na końcu liczymy od lewej do prawej ($5 + 18 = 23$):

      $$
      23 - 4 = 19
      $$
  - question: 'Która z poniższych równości opisuje poprawne dzielenie liczby 47 przez 5?'
    options:
      - text: '$47 : 5 = 9\text{ r. }2$'
        correct: true
      - text: '$47 : 5 = 8\text{ r. }7$'
        feedback: 'Reszta 7 jest większa od dzielnika 5 – w 7 mieści się jeszcze jedna piątka!'
      - text: '$47 : 5 = 9\text{ r. }3$'
        feedback: 'Sprawdź: $9 \cdot 5 + 3 = 48$, a nie 47.'
      - text: '$47 : 5 = 10\text{ r. }3$'
    explanation: |
      Sprawdzamy mnożeniem ($9 \cdot 5 = 45$) i dodaniem reszty:

      $$
      45 + 2 = 47
      $$

      Reszta $2$ jest mniejsza od dzielnika $5$, więc dzielenie jest poprawne.
  - question: 'Na wycieczkę jedzie 23 uczniów i 2 nauczycieli. Bilet dla jednej osoby kosztuje 14 zł. Które wyrażenie poprawnie oblicza łączny koszt biletów?'
    options:
      - text: '$(23 + 2) \cdot 14$'
        correct: true
      - text: '$23 + 2 \cdot 14$'
        feedback: 'W tym zapisie przez 14 mnożymy tylko 2 nauczycieli, a uczniów dodajemy jako złotówki!'
      - text: '$23 \cdot 14 + 2$'
        feedback: 'Tu za dwóch nauczycieli doliczono tylko 2 zł zamiast $2 \cdot 14$ zł.'
      - text: '$23 \cdot (2 + 14)$'
    explanation: 'Najpierw dodajemy wszystkich uczestników w nawiasie ($23 + 2 = 25$ osób), a potem mnożymy przez cenę biletu ($25 \cdot 14 = 350\text{ zł}$).'
```

## Dwa zadania z rozumowaniem

```reveal
title: Zadanie 1 – sprytny rachunek bez słupków
prompt: |
  Oblicz w pamięci, wykorzystując sprytne rozbijanie liczb, i zapisz swój tok myślenia:
  a) $6 \cdot 199$
  b) $125 \cdot 24$
hint: 'W przykładzie a) zauważ, że $199 = 200 - 1$. W b) rozbij $24$ tak, aby pojawiła się ósemka.'
parts:
  - label: 'a)'
    task: '6 \cdot 199'
    idea: 'Zapisz $199$ jako $200 - 1$ – przez okrągłe $200$ mnoży się w pamięci bez wysiłku.'
    steps:
      - eq: '6 \cdot 199 = 6 \cdot (200 - 1)'
        op: 'Mnożymy każdą liczbę w nawiasie przez $6$'
      - eq: '6 \cdot 200 - 6 \cdot 1 = 1200 - 6 = 1194'
    final: '6 \cdot 199 = 1194'
  - label: 'b)'
    task: '125 \cdot 24'
    idea: 'Rozbij $24$ na $8 \cdot 3$, bo $125 \cdot 8$ daje okrągły tysiąc.'
    steps:
      - eq: '125 \cdot 24 = (125 \cdot 8) \cdot 3'
        op: 'Liczymy nawias'
      - eq: '1000 \cdot 3 = 3000'
    final: '125 \cdot 24 = 3000'
```

```reveal
title: Zadanie 2 – wykryj błąd w obliczeniach
prompt: |
  Kacper miał obliczyć wartość wyrażenia $100 - (6 + 2^3) \cdot 4 : 2$ i zapisał taki ciąg równości:

  $$
  100 - (6 + 6) \cdot 4 : 2 = 100 - 12 \cdot 2 = 100 - 24 = 76
  $$

  W obliczeniach Kacpra kryją się **dwa różne błędy** (choć jeden z nich przypadkiem nie zmienił końcowego wyniku kroku!). Znajdź oba i podaj poprawny wynik.
hint: 'Sprawdź najpierw potęgę $2^3$, a potem kolejność wykonywania mnożenia i dzielenia.'
intro: |
  1. **Pierwszy błąd**: Kacper policzył $2^3 = 6$ zamiast $2^3 = 2 \cdot 2 \cdot 2$ (czyli $8$).
  2. **Drugi błąd (metodyczny)**: zamiast wykonać $12 \cdot 4 : 2$ od lewej do prawej, najpierw podzielił $4 : 2$ (w przypadku mnożenia przed dzieleniem daje to przypadkiem tę samą liczbę, ale przy dzieleniu przed mnożeniem doprowadziłoby do złego wyniku!).
idea: 'Poprawna kolejność: potęga i dodawanie w nawiasie, potem mnożenie i dzielenie od lewej do prawej, a na końcu odejmowanie.'
steps:
  - eq: '100 - (6 + 2^3) \cdot 4 : 2'
    op: 'Potęga: $2^3 = 2 \cdot 2 \cdot 2 = 8$'
  - eq: '100 - (6 + 8) \cdot 4 : 2'
    op: 'Nawias: $6 + 8 = 14$'
  - eq: '100 - 14 \cdot 4 : 2'
    op: 'Od lewej: najpierw $14 \cdot 4 = 56$'
    why: 'Mnożenie i dzielenie są równorzędne, więc wykonujemy je po kolei od lewej do prawej.'
  - eq: '100 - 56 : 2'
    op: 'Dzielenie przed odejmowaniem: $56 : 2 = 28$'
  - eq: '100 - 28 = 72'
final: '100 - (6 + 2^3) \cdot 4 : 2 = 72'
```

## Podsumowanie

- Sprytne liczenie w pamięci opiera się na polowaniu na **okrągłe liczby** ($2 \cdot 5 = 10$, $4 \cdot 25 = 100$, $8 \cdot 125 = 1000$) oraz na rozdzielności mnożenia.
- W dzieleniu z resztą **reszta jest zawsze mniejsza od dzielnika**; gdy reszta wynosi $0$, dzielenie jest dokładne.
- **Potęga** to powtarzane mnożenie tej samej liczby: $a^2 = a \cdot a$, $a^3 = a \cdot a \cdot a$.
- Kolejność wykonywania działań: **nawiasy → potęgowanie → mnożenie i dzielenie (od lewej do prawej) → dodawanie i odejmowanie (od lewej do prawej)**.
