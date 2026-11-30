---
title: 'Mnożenie: równe grupy i prostokąty'
requirements: ["kl4-6.1.10", "kl4-6.1.12"]
minutes: 45
status: szkic
goals:
  - zapiszesz dodawanie jednakowych składników jako mnożenie,
  - wyjaśnisz za pomocą prostokąta, dlaczego mnożenie jest przemienne,
  - wykorzystasz łączność mnożenia oraz własności liczb 0 i 1 do szybszego liczenia.
keywords: [mnożenie, czynniki, iloczyn, równe grupy, prostokąt, przemienność, łączność]
---

## Babeczki na tacach

Maja i Kacper przygotowują poczęstunek na szkolny kiermasz. Na stole stoją **4 tace**, a na każdej tacy leży po **6 babeczek**. Jak szybko policzyć wszystkie babeczki bez wskazywania ich palcem po jednej?

```steps
title: Od dodawania do mnożenia
steps:
  - icon: 🧁
    text: 'Na każdej tacy jest tyle samo babeczek: po **6**. Mamy 4 równe grupy.'
  - text: 'Można dodać wszystkie tace po kolei: $6 + 6 + 6 + 6 = 24$.'
  - text: 'Gdy dodajemy wielokrotnie tę samą liczbę, zapisujemy to krócej jako **mnożenie**: $4 \cdot 6 = 24$.'
  - text: 'Czytamy: „cztery razy sześć równa się dwadzieścia cztery”. Kropka ($\cdot$) oznacza mnożenie.'
  - title: Wniosek
    text: 'Mnożenie to szybkie dodawanie **równych grup**. Zamiast pisać długą sumę, podajemy liczbę grup i wielkość jednej grupy.'
done: Rozumiem!
```

```callout
kind: definicja
title: Czynniki i iloczyn
text: 'Liczby, które mnożymy, to **czynniki**, a wynik mnożenia to **iloczyn**. W zapisie $4 \cdot 6 = 24$ liczby $4$ i $6$ są czynnikami, a $24$ jest iloczynem.'
```

## Czekolada i tajemnica prostokąta

Pola otworzyła tabliczkę czekolady. Kostki ułożone są równo w prostokąt: **3 rzędy**, a w każdym rzędzie po **4 kostki**.

| | kolumna 1 | kolumna 2 | kolumna 3 | kolumna 4 |
|---|:---:|:---:|:---:|:---:|
| **rząd 1** | 🍫 | 🍫 | 🍫 | 🍫 |
| **rząd 2** | 🍫 | 🍫 | 🍫 | 🍫 |
| **rząd 3** | 🍫 | 🍫 | 🍫 | 🍫 |

Policzmy kostki na dwa sposoby – najpierw rzędami, a potem po obróceniu tabliczki na bok.

```scene
model: matematyka/prostokat-mnozenia
title: Tabliczka z kratek
caption: Przejdź przewodnik, a potem samodzielnie ustaw liczbę rzędów i kratek w rzędzie. Przełącznik obraca prostokąt o ćwierć obrotu.
height: 440
params: { tryb: grupy }
controls:
  - { id: rzedy, label: Rzędy, type: slider, min: 0, max: 10, value: 3 }
  - { id: kolumny, label: Kratek w rzędzie, type: slider, min: 1, max: 10, value: 4 }
  - { id: obrot, label: Obróć o ćwierć obrotu, type: toggle }
steps:
  - title: Jeden rząd
    text: 'Tabliczka ma kilka **równych rzędów**. W pierwszym rzędzie są **4** kostki.'
    state: { rzedy: 3, kolumny: 4, obrot: false, licz: 1 }
  - title: Rząd po rzędzie
    text: 'Dokładamy kolejne rzędy: $4$, $8$, $12$. To są **3 rzędy po 4**: $4 + 4 + 4$, czyli $3 \cdot 4 = 12$.'
    state: { rzedy: 3, kolumny: 4, obrot: false, licz: 3 }
  - title: Obracamy tabliczkę
    text: 'Obracamy cały prostokąt o ćwierć obrotu. Żadna kratka nie znika i żadna nie dochodzi.'
    state: { rzedy: 3, kolumny: 4, obrot: true, licz: 0 }
  - title: Inne rzędy, ta sama liczba
    text: 'Teraz widać **4 rzędy po 3**: $3 + 3 + 3 + 3 = 12$. Zatem $3 \cdot 4 = 4 \cdot 3$.'
    state: { rzedy: 3, kolumny: 4, obrot: true, licz: 4 }
  - title: Kafelki Kacpra i Mai
    text: '6 rzędów po 9 kafelków to po obrocie 9 rzędów po 6. Obrót nie zmienia liczby kafelków: $6 \cdot 9 = 9 \cdot 6$ (w obu przypadkach $54$).'
    state: { rzedy: 6, kolumny: 9, obrot: true }
  - title: Jeden rząd i zero rzędów
    text: 'Jeden rząd po 8 to po prostu 8 kratek: $1 \cdot 8 = 8$. Przesuń suwak **Rzędy** na $0$ – nie zostaje żadna kratka: $0 \cdot 8 = 0$.'
    state: { rzedy: 1, kolumny: 8, obrot: false }
parts:
  - id: kratka
    name: Kratka
    text: 'Jedna kratka to jedna kostka czekolady. Wszystkie kratki razem to **iloczyn**.'
  - id: rzad
    name: Rząd
    text: 'Jeden rząd to **jedna równa grupa**. W każdym rzędzie jest tyle samo kratek.'
  - id: iloczyn
    name: Rachunek
    text: 'Liczba rzędów razy liczba kratek w rzędzie. Dodawanie tych samych liczb zapisujemy krócej jako mnożenie.'
```

```steps
title: Obracamy tabliczkę czekolady
steps:
  - icon: 🍫
    text: 'Patrząc rzędami, widzimy **3 rzędy po 4 kostki**: $4 + 4 + 4 = 12$, czyli $3 \cdot 4 = 12$.'
  - icon: 🔄
    text: 'Teraz obróć tabliczkę o ćwierć obrotu, tak aby stała pionowo. Nic nie ułamujemy i nic nie dokładamy!'
  - text: 'Po obróceniu widzimy **4 rzędy po 3 kostki**: $3 + 3 + 3 + 3 = 12$, czyli $4 \cdot 3 = 12$.'
  - title: Dlaczego to działa?
    text: 'Obrót prostokąta nie zmienia liczby kostek. Dlatego $3 \cdot 4 = 4 \cdot 3$. Kolejność czynników nie zmienia wyniku!'
done: Jasne!
```

Ta własność nazywa się **przemiennością mnożenia**. Dzięki niej tabliczkę mnożenia wystarczy znać tylko w połowie: jeśli pamiętasz $6 \cdot 8 = 48$, od razu znasz też $8 \cdot 6 = 48$.

## Sprytne łączenie w pary

Wyobraź sobie pudełko z klockami, które ma **2 piętra**. Na każdym piętrze stoją **7 rzędów po 5 klocków**. Liczbę wszystkich klocków zapisujemy jako iloczyn trzech liczb: $2 \cdot 7 \cdot 5$.

Możesz mnożyć od lewej do prawej: najpierw $2 \cdot 7 = 14$, a potem $14 \cdot 5 = 70$. Ale jest wygodniejsza droga! Skoro kolejność i grupowanie czynników nie zmieniają liczby klocków w pudełku, połącz najpierw $2$ i $5$:

```derivation
title: 'Przykład – Sprytne łączenie czynników w pary (2 · 7 · 5)'
intro: 'Zamiast mnożyć po kolei od lewej strony, szukamy pary dającej okrągłą dziesiątkę.'
steps:
  - label: 'Krok 1 – Przestawienie i połączenie wygodnej pary'
    eq: '2 \cdot 7 \cdot 5 = (2 \cdot 5) \cdot 7'
    op: 'Obliczamy iloczyn w nawiasie ($2 \cdot 5$)'
    why: 'Para $2 \cdot 5$ daje okrągłą liczbę $10$, przez którą mnoży się błyskawicznie.'
  - label: 'Krok 2 – Mnożenie przez 10'
    eq: '2 \cdot 7 \cdot 5 = 10 \cdot 7'
    op: 'Wykonujemy mnożenie przez $10$'
    why: 'Dziesięć siódemek to od razu $70$.'
  - label: 'Krok 3 – Wynik'
    eq: '2 \cdot 7 \cdot 5 = 70'
result: 'W pudełku mieści się **$70$ klocków**.'
```

```callout
kind: zapamietaj
title: Przemienność i łączność mnożenia
text: '**Przemienność**: $a \cdot b = b \cdot a$ – czynniki można zamieniać miejscami. **Łączność**: $(a \cdot b) \cdot c = a \cdot (b \cdot c)$ – przy mnożeniu kilku liczb możesz je dowolnie łączyć w pary. Szukaj par dających $10$ lub $100$, np. $2 \cdot 5 = 10$, $4 \cdot 25 = 100$.'
```

## Dwaj wyjątkowi goście: 1 i 0

Co się dzieje, gdy jednym z czynników jest **1** albo **0**? Pomyśl o pudełkach z kredkami:

- **1 pudełko po 8 kredek** to po prostu **8 kredek**: $1 \cdot 8 = 8$ oraz $8 \cdot 1 = 8$. Mnożenie przez $1$ niczego nie zmienia.
- **0 pudełek po 8 kredek** to **0 kredek** (nie masz żadnego pudełka!): $0 \cdot 8 = 0$.
- **8 pustych pudełek** (po 0 kredek w każdym) to również **0 kredek**: $8 \cdot 0 = 0$.

```callout
kind: uwaga
title: Zero zeruje cały iloczyn
text: 'Każda liczba pomnożona przez **0** daje **0**: $a \cdot 0 = 0$ i $0 \cdot a = 0$. Nawet w bardzo długim działaniu, na przykład $17 \cdot 245 \cdot 0 \cdot 9$, wynik to natychmiast **0**!'
```

## Twoja kolej

```match
title: Połącz zapis z pasującym iloczynem
pairs:
  - { left: '$7 + 7 + 7 + 7 + 7$', right: '$5 \cdot 7$' }
  - { left: '$2 \cdot 19 \cdot 5$', right: '$10 \cdot 19$' }
  - { left: '$4 \cdot 13 \cdot 25$', right: '$100 \cdot 13$' }
  - { left: '$8 \cdot 0 \cdot 15$', right: '$0$' }
```

```reveal
title: Zadanie 1 – płytki na ścianie
prompt: 'Kacper układa kafelki w łazience w prostokąt o 6 rzędach po 9 kafelków. Maja układa na drugiej ścianie 9 rzędów po 6 kafelków. Kto ułoży więcej kafelków? Odpowiedz bez liczenia, a potem sprawdź wynikiem.'
hint: 'Wyobraź sobie, że obracasz jeden prostokąt z kafelków o ćwierć obrotu.'
steps:
  - label: 'Krok 1 – Porównanie bez liczenia'
    text: 'Oba prostokąty różnią się tylko obróceniem o ćwierć obrotu, więc na mocy przemienności mnożenia dają tę samą liczbę kafelków:'
    eq: '6 \cdot 9 = 9 \cdot 6'
    op: 'Sprawdzamy wynik z tabliczki mnożenia'
    why: 'Obliczamy dokładną liczbę kafelków na każdej ścianie.'
  - label: 'Krok 2 – Sprawdzenie wynikiem'
    eq: '6 \cdot 9 = 54'
result: 'Kacper i Maja ułożą **tyle samo** kafelków – po **$54$** na każdej ścianie.'
```

```reveal
title: Zadanie 2 – sprytny iloczyn
prompt: 'Policz w pamięci, łącząc czynniki w wygodne pary: a) $5 \cdot 17 \cdot 2$, b) $25 \cdot 9 \cdot 4$, c) $2 \cdot 5 \cdot 8 \cdot 5 \cdot 2$.'
hint: 'Szukaj par $2 \cdot 5 = 10$ oraz $4 \cdot 25 = 100$.'
steps:
  - label: 'Podpunkt a) – Łączymy 5 i 2 (5 · 17 · 2)'
    eq: '5 \cdot 17 \cdot 2 = (5 \cdot 2) \cdot 17'
    op: 'Mnożymy parę w nawiasie ($5 \cdot 2 = 10$)'
    why: 'Okrągłą dziesiątkę bardzo łatwo pomnożyć przez $17$.'
  - eq: '5 \cdot 17 \cdot 2 = 10 \cdot 17'
    op: 'Wykonujemy mnożenie przez $10$'
    why: 'Dopisujemy zero na końcu liczby $17$.'
  - eq: '5 \cdot 17 \cdot 2 = 170'
    op: 'Przechodzimy do podpunktu b) – szukamy pary dającej $100$'
    why: 'Liczby $25$ i $4$ po pomnożeniu dają okrągłą setkę.'
  - label: 'Podpunkt b) – Łączymy 25 i 4 (25 · 9 · 4)'
    eq: '25 \cdot 9 \cdot 4 = (25 \cdot 4) \cdot 9'
    op: 'Obliczamy iloczyn w nawiasie ($25 \cdot 4 = 100$)'
    why: 'Mnożenie przez $100$ polega tylko na dopisaniu dwóch zer.'
  - eq: '25 \cdot 9 \cdot 4 = 100 \cdot 9'
    op: 'Wykonujemy mnożenie przez $100$'
    why: 'Dziewięć setek to $900$.'
  - eq: '25 \cdot 9 \cdot 4 = 900'
    op: 'Przechodzimy do podpunktu c) – mamy aż dwie pary $2 \cdot 5$'
    why: 'Połączenie dwóch par po $10$ zamieni długi iloczyn w mnożenie przez $100$.'
  - label: 'Podpunkt c) – Dwie pary dziesiątek (2 · 5 · 8 · 5 · 2)'
    eq: '2 \cdot 5 \cdot 8 \cdot 5 \cdot 2 = (2 \cdot 5) \cdot (5 \cdot 2) \cdot 8'
    op: 'Zastępujemy obie pary przez $10$'
    why: 'Każdy z dwóch nawiasów daje dokładnie $10$.'
  - eq: '2 \cdot 5 \cdot 8 \cdot 5 \cdot 2 = 10 \cdot 10 \cdot 8'
    op: 'Mnożymy $10 \cdot 10 = 100$, a potem razy $8$'
    why: 'Sto ósemek to błyskawicznie $800$.'
  - eq: '2 \cdot 5 \cdot 8 \cdot 5 \cdot 2 = 800'
result: 'Wyniki: a) **$170$**, b) **$900$**, c) **$800$**.'
```

## Sprawdź się

```quiz
title: Równe grupy i prostokąty
questions:
  - question: 'Które działanie opisuje sumę $8 + 8 + 8 + 8 + 8 + 8$?'
    options:
      - text: '$6 \cdot 8$'
        correct: true
      - text: '$8 + 6$'
        feedback: 'Dodajemy sześć ósemek, a nie osiem i sześć.'
      - text: '$5 \cdot 8$'
        feedback: 'Policz dokładnie, ile razy pojawia się liczba 8.'
      - text: '$8 \cdot 8$'
        feedback: 'To byłoby osiem ósemek, a w sumie jest ich sześć.'
  - question: 'W zapisie $7 \cdot 9 = 63$ jak nazywa się liczba $63$?'
    options:
      - text: iloczyn
        correct: true
      - text: czynnik
        feedback: 'Czynnikami są liczby, które mnożymy, czyli 7 i 9.'
      - text: suma
        feedback: 'Suma to wynik dodawania.'
      - text: różnica
        feedback: 'Różnica to wynik odejmowania.'
  - question: 'Dlaczego $5 \cdot 8$ jest równe $8 \cdot 5$?'
    options:
      - text: 'Prostokąt 5 na 8 po obróceniu ma 8 rzędów po 5 pól – liczba pól się nie zmienia.'
        correct: true
      - text: 'Bo obie liczby są mniejsze od 10.'
        feedback: 'Przemienność działa dla wszystkich liczb, także dużych.'
      - text: 'Bo wynik kończy się zerem.'
        feedback: 'Przemienność działa nawet wtedy, gdy wynik nie kończy się zerem, np. $3 \cdot 7 = 7 \cdot 3$.'
      - text: 'To przypadek – działa tylko dla 5 i 8.'
  - question: 'Ile wynosi wynik działania $4 \cdot 18 \cdot 25$?'
    options:
      - text: '1800'
        correct: true
      - text: '180'
        feedback: 'Sprawdź iloczyn pary $4 \cdot 25$: to 100, a nie 10.'
      - text: '720'
        feedback: 'Połącz najpierw $4 \cdot 25 = 100$, a potem pomnóż przez 18.'
      - text: '900'
    explanation: |
      Łączymy najpierw wygodną parę $4 \cdot 25 = 100$:

      $$
      4 \cdot 18 \cdot 25 = (4 \cdot 25) \cdot 18
      $$

      $$
      4 \cdot 18 \cdot 25 = 100 \cdot 18
      $$

      $$
      4 \cdot 18 \cdot 25 = 1800
      $$
  - question: 'Zaznacz działania, których wynik jest równy 0.'
    multiple: true
    options:
      - text: '$0 \cdot 49$'
        correct: true
      - text: '$12 \cdot 5 \cdot 0 \cdot 3$'
        correct: true
      - text: '$1 \cdot 49$'
        feedback: 'Mnożenie przez 1 daje 49, a nie 0.'
      - text: '$0 + 49$'
        feedback: 'Tu jest znak dodawania! $0 + 49 = 49$.'
```

## Podsumowanie

- Mnożenie to krótszy zapis dodawania równych grup. Liczby, które mnożymy, to **czynniki**, a wynik to **iloczyn**.
- Prostokąt złożony z rzędów i kolumn pokazuje, dlaczego mnożenie jest **przemienne**: $a \cdot b = b \cdot a$.
- Dzięki **łączności** mnożenia możesz łączyć czynniki w wygodne pary, na przykład $2 \cdot 5 = 10$ i $4 \cdot 25 = 100$.
- Mnożenie przez **1** nie zmienia liczby ($a \cdot 1 = a$), a mnożenie przez **0** zawsze daje **0** ($a \cdot 0 = 0$).
