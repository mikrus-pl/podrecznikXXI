---
title: 'Powtórka na start: działania, potęgi i kolejność działań'
requirements: ["kl4-6.1.12", "kl4-6.1.15", "kl4-6.1.36"]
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
intro: 'Przemienność, łączność oraz jednoczesne dzielenie na pół i podwajanie czynników pozwalają tworzyć okrągłe dziesiątki i setki.'
steps:
  - label: 'Łączenie par do dziesiątek'
    eq: '37 + 48 + 13'
    op: 'Przestawiamy składniki, aby połączyć $37$ z $13$'
    why: 'Jedności $7$ i $3$ dają razem $10$, więc suma $37 + 13$ tworzy pełną pięćdziesiątkę.'
  - eq: '(37 + 13) + 48'
    op: 'Obliczamy sumę w nawiasie'
    why: 'Otrzymujemy wygodną okrągłą liczbę $50$.'
  - eq: '50 + 48'
    op: 'Dodajemy pozostały składnik'
    why: 'Do pełnej pięćdziesiątki łatwo dodać $48$ w pamięci.'
  - eq: '98'
  - label: 'Łączenie par do setek'
    eq: '4 \cdot 17 \cdot 25'
    op: 'Łączymy $4$ i $25$ w jedną parę'
    why: 'Iloczyn $4 \cdot 25$ daje dokładnie $100$, a przez sto mnoży się błyskawicznie.'
  - eq: '(4 \cdot 25) \cdot 17'
    op: 'Obliczamy iloczyn w nawiasie'
    why: 'Zamiast trudnego mnożenia przez $25$ mamy teraz mnożenie przez $100$.'
  - eq: '100 \cdot 17'
    op: 'Mnożymy $17$ przez $100$'
    why: 'Wystarczy dopisać dwa zera na końcu liczby $17$.'
  - eq: '1700'
  - label: 'Podwajanie i połowienie czynników'
    eq: '16 \cdot 25'
    op: 'Dzielimy pierwszy czynnik na pół, a drugi podwajamy'
    why: 'Gdy jeden czynnik zmniejszamy $2$ razy, a drugi zwiększamy $2$ razy, wynik mnożenia się nie zmienia.'
  - eq: '8 \cdot 50'
    op: 'Powtarzamy ten sam trik jeszcze raz'
    why: 'Połowa z $8$ to $4$, a podwojone $50$ daje okrągłe $100$.'
  - eq: '4 \cdot 100'
    op: 'Mnożymy $4$ przez $100$'
    why: 'Otrzymujemy natychmiastowy wynik bez słupka.'
  - eq: '400'
```

```derivation
title: 'Sprytne liczenie: rozdzielność w mnożeniu i dzieleniu'
intro: 'Trudną liczbę można rozbić na sumę lub różnicę okrągłych kawałków.'
steps:
  - label: 'Rozdzielność mnożenia ($6 \cdot 19$)'
    eq: '6 \cdot 19'
    op: 'Zapisujemy $19$ jako $20 - 1$'
    why: 'Przez okrągłą dwudziestkę mnoży się w pamięci znacznie łatwiej niż przez $19$.'
  - eq: '6 \cdot (20 - 1)'
    op: 'Mnożymy każdą liczbę w nawiasie przez $6$'
    why: 'Obliczamy $6 \cdot 20 = 120$ oraz odejmujemy jedną szóstkę ($6 \cdot 1 = 6$).'
  - eq: '120 - 6'
    op: 'Wykonujemy proste odejmowanie'
    why: 'Zostaje szybkie odejmowanie w pamięci.'
  - eq: '114'
  - label: 'Rozbijanie dzielnej na wygodne części ($96 : 4$)'
    eq: '96 : 4'
    op: 'Rozbijamy $96$ na $80 + 16$'
    why: 'Zarówno $80$, jak i $16$ dzielą się przez $4$ bez reszty w jednej sekundzie.'
  - eq: '(80 + 16) : 4'
    op: 'Dzielimy każdy składnik osobno przez $4$'
    why: 'Otrzymujemy $80 : 4 = 20$ oraz $16 : 4 = 4$.'
  - eq: '20 + 4'
    op: 'Dodajemy oba ilorazy'
    why: 'Łączymy wyniki w końcowy iloraz.'
  - eq: '24'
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
steps:
  - label: 'Pułapka 1 – Odejmowanie przed dodawaniem'
    eq: '30 - 12 + 5'
    op: 'Wykonujemy najpierw odejmowanie $30 - 12$'
    why: 'Odejmowanie i dodawanie są równouprawnione, więc idziemy od lewej do prawej (nie wolno dodać najpierw $12 + 5$!).'
  - eq: '18 + 5'
    op: 'Teraz wykonujemy dodawanie'
    why: 'Zostało jedno działanie.'
  - eq: '23'
    note: 'Gdyby błędnie zacząć od $12 + 5 = 17$, wyszłoby niepoprawne $30 - 17 = 13$.'
  - label: 'Pułapka 2 – Dzielenie przed mnożeniem'
    eq: '48 : 6 \cdot 2'
    op: 'Wykonujemy najpierw dzielenie $48 : 6$'
    why: 'Dzielenie i mnożenie mają ten sam priorytet, więc liczymy je od lewej do prawej (nie wolno zacząć od $6 \cdot 2$!).'
  - eq: '8 \cdot 2'
    op: 'Mnożymy wynik dzielenia przez $2$'
    why: 'Zostało ostatnie działanie.'
  - eq: '16'
    note: 'Gdyby błędnie pomnożyć najpierw $6 \cdot 2 = 12$, wyszłoby niepoprawne $48 : 12 = 4$.'
```

Policzmy razem jedno dłuższe wyrażenie metodą schodków (linijka pod linijką):

```derivation
title: 'Metoda schodków – dłuższe wyrażenie krok po kroku'
steps:
  - label: 'Krok 1 – Zaczynamy od potęgi wewnątrz nawiasu'
    eq: '80 - (2 + 3^2) \cdot 5 + 24 : 8'
    op: 'Obliczamy potęgę $3^2 = 9$ w nawiasie'
    why: 'Najpierw pracujemy w nawiasie, a w środku potęgowanie ma pierwszeństwo przed dodawaniem.'
  - label: 'Krok 2 – Kończymy nawias'
    eq: '80 - (2 + 9) \cdot 5 + 24 : 8'
    op: 'Dodajemy $2 + 9 = 11$ w nawiasie'
    why: 'Po obliczeniu sumy nawias znika i zamienia się w zwykłą liczbę.'
  - label: 'Krok 3 – Mnożenie i dzielenie'
    eq: '80 - 11 \cdot 5 + 24 : 8'
    op: 'Wykonujemy mnożenie $11 \cdot 5 = 55$ oraz dzielenie $24 : 8 = 3$'
    why: 'Mnożenie i dzielenie mają pierwszeństwo przed odejmowaniem i dodawaniem, a stoją w niezależnych miejscach wyrażenia.'
  - label: 'Krok 4 – Odejmowanie i dodawanie od lewej do prawej'
    eq: '80 - 55 + 3'
    op: 'Najpierw odejmujemy $80 - 55$'
    why: 'Odejmowanie i dodawanie są równouprawnione, więc liczymy od lewej do prawej.'
  - eq: '25 + 3'
    op: 'Dodajemy $3$'
    why: 'Zostało ostatnie działanie.'
  - label: 'Krok 5 – Wynik końcowy'
    eq: '28'
result: 'Wartość całego wyrażenia wynosi **$28$**.'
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
steps:
  - label: 'Podpunkt a) – Rozdzielność mnożenia dla $6 \cdot 199$'
    eq: '6 \cdot 199'
    op: 'Zapisujemy $199$ jako $200 - 1$'
    why: 'Przez okrągłe $200$ mnoży się w pamięci bez żadnego wysiłku.'
  - eq: '6 \cdot (200 - 1)'
    op: 'Mnożymy każdy składnik w nawiasie przez $6$'
    why: 'Rozdzielność mnożenia daje $6 \cdot 200 - 6 \cdot 1$.'
  - eq: '1200 - 6'
    op: 'Odejmujemy $6$ od $1200$'
    why: 'Zostało proste odejmowanie w pamięci.'
  - eq: '1194'
  - label: 'Podpunkt b) – Złota para $125 \cdot 8$ w iloczynie $125 \cdot 24$'
    eq: '125 \cdot 24'
    op: 'Rozbijamy $24$ jako $8 \cdot 3$'
    why: 'Szukamy ósemki, ponieważ $125 \cdot 8$ daje okrągły tysiąc.'
  - eq: '(125 \cdot 8) \cdot 3'
    op: 'Obliczamy iloczyn w nawiasie'
    why: 'Otrzymujemy okrągłe $1000$.'
  - eq: '1000 \cdot 3'
    op: 'Mnożymy $1000$ przez $3$'
    why: 'To błyskawiczny rachunek w pamięci.'
  - eq: '3000'
result: 'Wyniki: a) **$1194$**, b) **$3000$**.'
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
steps:
  - label: 'Krok 1 – Zaczynamy od potęgi $2^3$ wewnątrz nawiasu'
    eq: '100 - (6 + 2^3) \cdot 4 : 2'
    op: 'Obliczamy $2^3 = 2 \cdot 2 \cdot 2 = 8$'
    why: 'W nawiasie potęgowanie ma pierwszeństwo przed dodawaniem.'
  - label: 'Krok 2 – Dodajemy w nawiasie'
    eq: '100 - (6 + 8) \cdot 4 : 2'
    op: 'Obliczamy sumę $6 + 8 = 14$'
    why: 'Zamykamy nawias i zamieniamy go na jedną liczbę.'
  - label: 'Krok 3 – Mnożenie i dzielenie od lewej do prawej'
    eq: '100 - 14 \cdot 4 : 2'
    op: 'Najpierw mnożymy $14 \cdot 4 = 56$'
    why: 'Mnożenie i dzielenie mają taki sam priorytet, więc wykonujemy je po kolei od lewej do prawej.'
  - eq: '100 - 56 : 2'
    op: 'Dzielimy $56 : 2 = 28$'
    why: 'Dzielenie wykonujemy przed odejmowaniem.'
  - label: 'Krok 4 – Końcowe odejmowanie'
    eq: '100 - 28'
    op: 'Odejmujemy $28$ od $100$'
    why: 'Zostało ostatnie działanie.'
  - eq: '72'
result: 'Poprawny wynik całego wyrażenia wynosi **$72$**.'
```

## Podsumowanie

- Sprytne liczenie w pamięci opiera się na polowaniu na **okrągłe liczby** ($2 \cdot 5 = 10$, $4 \cdot 25 = 100$, $8 \cdot 125 = 1000$) oraz na rozdzielności mnożenia.
- W dzieleniu z resztą **reszta jest zawsze mniejsza od dzielnika**; gdy reszta wynosi $0$, dzielenie jest dokładne.
- **Potęga** to powtarzane mnożenie tej samej liczby: $a^2 = a \cdot a$, $a^3 = a \cdot a \cdot a$.
- Kolejność wykonywania działań: **nawiasy → potęgowanie → mnożenie i dzielenie (od lewej do prawej) → dodawanie i odejmowanie (od lewej do prawej)**.
