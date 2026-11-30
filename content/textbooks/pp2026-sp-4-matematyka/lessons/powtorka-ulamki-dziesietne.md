---
title: 'Powtórka: ułamki dziesiętne'
requirements: []
minutes: 45
status: szkic
goals:
  - przypomnisz sobie wszystkie najważniejsze zasady z rozdziału o ułamkach dziesiętnych,
  - utrwalisz zamianę ułamków zwykłych, jednostek oraz porównywanie i działania pisemne,
  - przećwiczysz zadania na najczęstsze pułapki przed sprawdzianem.
keywords: [powtórka, ułamki dziesiętne, oś liczbowa, wyrażenia dwumianowane, porównywanie, dodawanie i odejmowanie]
---

## Mapa rozdziału

Sprawdź w sześciu krótkich krokach, czego udało się już nauczyć w tym rozdziale!

```steps
title: Co już umiesz o ułamkach dziesiętnych?
steps:
  - icon: 📍
    text: '**Zapis dziesiętny**: przecinek oddziela całości od części ułamkowych. Pierwsza cyfra po przecinku to **części dziesiąte** ($\frac{1}{10}$), a druga to **części setne** ($\frac{1}{100}$). Zera na samym końcu po przecinku nie zmieniają liczby ($0{,}4 = 0{,}40$).'
  - icon: 🔁
    text: '**Ułamek zwykły i dziesiętny**: mianownik $10$ to 1 cyfra po przecinku ($\frac{7}{10} = 0{,}7$), mianownik $100$ to 2 cyfry ($\frac{7}{100} = 0{,}07$). Przyjaciele na pamięć: $\frac{1}{2} = 0{,}5$, $\frac{1}{4} = 0{,}25$, $\frac{3}{4} = 0{,}75$, $\frac{1}{5} = 0{,}2$.'
  - icon: 📏
    text: '**Oś liczbowa**: gdy odcinek od $0$ do $1$ dzielimy na 10 części, jedna działka to $0{,}1$. Dzieląc odcinek między kolejnymi dziesiątymi na 10 części, dostajemy setne ($0{,}01$).'
  - icon: 🪙
    text: '**Wyrażenia dwumianowane**: dla groszy i centymetrów rezerwujemy **2 miejsca po przecinku** ($1\text{ m }5\text{ cm} = 1{,}05\text{ m}$, $3\text{ zł }5\text{ gr} = 3{,}05\text{ zł}$), a dla milimetrów **1 miejsce** ($4\text{ cm }7\text{ mm} = 4{,}7\text{ cm}$).'
  - icon: ⚖️
    text: '**Porównywanie**: najpierw całości, potem wyrównujemy zera na końcu po przecinku! Zapisujemy $0{,}3$ jako $0{,}30$, więc $0{,}30 > 0{,}25$.'
  - icon: 🧮
    text: '**Dodawanie, odejmowanie i zakupy**: zawsze **przecinek pod przecinkiem** i dopisane zera (zamiast $5 - 1{,}35$ liczymy $5{,}00 - 1{,}35 = 3{,}65$). Resztę szybko policzysz metodą doliczania!'
done: Do dzieła!
```

Obie wielkie pułapki rozdziału rozbraja jedno: patrzenie, ile jest pasków (dziesiątych) i ile kostek (setnych).

```scene
model: matematyka/setka-dziesietna
title: 'Przypomnij sobie w obrazie: paski i kostki'
caption: Tabliczka to 1 całość, pasek to 0,1, kostka to 0,01. Ustaw suwakami własne liczby albo przeciągnij palcem po tabliczce.
height: 460
controls:
  - { id: dziesiate, label: Lewa – paski, type: slider, min: 0, max: 10, value: 4 }
  - { id: setne, label: Lewa – kostki, type: slider, min: 0, max: 9, value: 0 }
  - { id: dziesiate2, label: Prawa – paski, type: slider, min: 0, max: 10, value: 3 }
  - { id: setne2, label: Prawa – kostki, type: slider, min: 0, max: 9, value: 7 }
  - { id: zero, label: Licz w setnych (dopisz zero), type: toggle }
params: { porownaj: true }
steps:
  - title: Gdzie są dziesiąte, a gdzie setne
    text: '$4{,}27$: cztery żółte całości, **2 paski** (dziesiąte) i **7 kostek** (setne).'
    state: { porownaj: false, calosci: 4, dziesiate: 2, setne: 7, zero: false, pieniadze: false }
  - title: Kacper porównuje 0,4 i 0,37
    text: 'Kacper napisał $0{,}4 < 0{,}37$, bo $4 < 37$. Spójrz: z lewej **4 pełne paski**, z prawej tylko **3 paski i 7 kostek**.'
    state: { porownaj: true, calosci: 0, calosci2: 0, dziesiate: 4, setne: 0, dziesiate2: 3, setne2: 7, zero: false, zero2: false, pieniadze: false }
  - title: Dopisz zero
    text: 'Rozsyp paski na kostki: $0{,}4 = 0{,}40$, czyli **40 kostek**, a z prawej **37**. Zatem $0{,}4 > 0{,}37$.'
    state: { porownaj: true, calosci: 0, calosci2: 0, dziesiate: 4, setne: 0, dziesiate2: 3, setne2: 7, zero: true, zero2: true, pieniadze: false }
  - title: 3 zł 5 gr to nie 3,5 zł
    text: 'Tabliczka to 1 zł, kostka to 1 grosz. Z lewej $3{,}05$ zł – tylko **5 groszy**. Z prawej $3{,}50$ zł – 5 pasków, czyli **50 kostek**: 50 groszy.'
    state: { porownaj: true, calosci: 3, calosci2: 3, dziesiate: 0, setne: 5, dziesiate2: 5, setne2: 0, zero: true, zero2: true, pieniadze: true }
  - title: Twoja kolej
    text: 'Ustaw suwakami z lewej $0{,}5$, a z prawej $0{,}49$. Która tabliczka jest bardziej zamalowana? Włącz „dopisz zero” i sprawdź.'
    state: { porownaj: true, calosci: 0, calosci2: 0, dziesiate: 0, setne: 0, dziesiate2: 0, setne2: 0, zero: false, zero2: false, pieniadze: false }
parts:
  - id: calosc
    name: Lewa tabliczka
    text: 'Cała tabliczka to 1. Pasek to **0,1**, kostka to **0,01**.'
  - id: druga
    name: Prawa tabliczka
    text: 'Ta sama wielkość całości – dlatego można porównywać zamalowane części.'
  - id: zapis
    name: Zapis z przecinkiem
    text: 'Pierwsza cyfra po przecinku liczy paski, druga – kostki. Po dopisaniu zera porównujemy liczby kostek.'
```

## Słowniczek i pułapki w fiszkach

Przejrzyj fiszki i sprawdź, czy potrafisz odpowiedzieć przed odwróceniem karty.

```flashcards
title: Najważniejsze pojęcia i triki z rozdziału
cards:
  - front: 'części dziesiąte i setne'
    back: 'Pierwsze miejsce po przecinku to części dziesiąte ($\frac{1}{10}$), drugie to części setne ($\frac{1}{100}$). W liczbie $4{,}27$ mamy $2$ dziesiąte i $7$ setnych.'
  - front: 'zera na końcu po przecinku'
    back: 'Można je dopisywać i skreślać bez zmiany liczby: $1{,}6 = 1{,}60$, $5 = 5{,}00$. Ale zera w środku (np. $1{,}06$) nigdy nie ruszamy!'
  - front: 'złota czwórka ułamków'
    back: '$\frac{1}{2} = 0{,}5$, $\frac{1}{4} = 0{,}25$, $\frac{3}{4} = 0{,}75$, $\frac{1}{5} = 0{,}2$.'
  - front: 'pułapka: 1 m 5 cm'
    back: 'To **$1{,}05\text{ m}$**, a NIE $1{,}5\text{ m}$! Bo $1{,}5\text{ m} = 1{,}50\text{ m} = 1\text{ m }50\text{ cm}$.'
  - front: 'pułapka: 0,3 czy 0,25?'
    back: 'Większe jest **$0{,}3$**, bo po dopisaniu zera widzimy: $0{,}30 > 0{,}25$ (30 setnych to więcej niż 25 setnych).'
  - front: 'przecinek pod przecinkiem'
    back: 'Zasada dodawania i odejmowania pisemnego: ustawiamy przecinki w jednej kolumnie i dopisujemy zera, żeby dodawać te same rzędy.'
  - front: 'odejmowanie od liczby całkowitej'
    back: 'Dopisz przecinek i zera! Np. $6 - 2{,}45$ liczymy jako $6{,}00 - 2{,}45 = 3{,}55$.'
```

## Szybkie dopasowanie

```match
title: Połącz równe wielkości i zapisy
pairs:
  - { left: '$\frac{3}{4}$', right: '$0{,}75$' }
  - { left: '$\frac{6}{100}$', right: '$0{,}06$' }
  - { left: '$2\text{ m }8\text{ cm}$', right: '$2{,}08\text{ m}$' }
  - { left: '$2\text{ m }80\text{ cm}$', right: '$2{,}8\text{ m}$' }
  - { left: '$2\text{ cm }8\text{ mm}$', right: '$2{,}8\text{ cm}$' }
```

## Zadania mieszane

Sprawdź się w ośmiu pytaniach przekrojowych – po jednym z każdego kluczowego tematu rozdziału!

```quiz
title: Powtórka – osiem pytań
questions:
  - question: 'Jak zapisać cyframi liczbę „pięć całych i dziewięć setnych”?'
    options:
      - text: '$5{,}09$'
        correct: true
      - text: '$5{,}9$'
        feedback: '$5{,}9$ to pięć całych i dziewięć dziesiątych.'
      - text: '$5{,}90$'
      - text: '$0{,}59$'
  - question: 'Który ułamek dziesiętny jest równy $2\frac{1}{4}$?'
    options:
      - text: '$2{,}25$'
        correct: true
      - text: '$2{,}14$'
        feedback: 'Nie przepisujemy licznika i mianownika po przecinku! Rozszerz $\frac{1}{4}$ do $\frac{25}{100}$.'
      - text: '$2{,}4$'
      - text: '$2{,}5$'
        feedback: '$2{,}5$ to $2\frac{1}{2}$.'
    explanation: |
      Rozszerzamy część ułamkową do mianownika $100$ (mnożymy licznik i mianownik przez $25$):

      $$
      \frac{1}{4} = \frac{25}{100}
      $$

      Zapisujemy ten ułamek w postaci dziesiętnej:

      $$
      \frac{25}{100} = 0{,}25
      $$

      Dopisujemy $2$ całości:

      $$
      2\frac{1}{4} = 2{,}25
      $$
  - question: 'Na osi liczbowej odcinek między $1$ a $2$ podzielono na 5 równych części. Jaką liczbę oznacza druga kreska za jedynką?'
    options:
      - text: '$1{,}4$'
        correct: true
      - text: '$1{,}2$'
        feedback: '$1{,}2$ to pierwsza kreska za jedynką.'
      - text: '$1{,}25$'
        feedback: 'Działka $0{,}25$ występuje przy podziale na 4 części, a tu mamy 5 części ($\frac{1}{5} = 0{,}2$).'
      - text: '$1{,}5$'
    explanation: |
      Skoro odcinek długości $1$ podzielono na $5$ równych części, jedna działka wynosi:

      $$
      \frac{1}{5} = 0{,}2
      $$

      Odliczamy dwie działki za jedynką:

      $$
      1 + 0{,}2 + 0{,}2 = 1{,}4
      $$
  - question: 'Która z poniższych kwot jest równa $6\text{ zł }4\text{ gr}$?'
    options:
      - text: '$6{,}04\text{ zł}$'
        correct: true
      - text: '$6{,}4\text{ zł}$'
        feedback: 'Po dopisaniu zera widzimy, że $6{,}40\text{ zł}$ to $6\text{ zł }40\text{ gr}$, a nie $4\text{ gr}$!'
      - text: '$6{,}40\text{ zł}$'
      - text: '$0{,}64\text{ zł}$'
  - question: 'Która z liczb jest **największa**?'
    options:
      - text: '$0{,}5$'
        correct: true
      - text: '$0{,}49$'
        feedback: 'Dopisz zero: $0{,}5 = 0{,}50$, a $50$ setnych to więcej niż $49$ setnych!'
      - text: '$0{,}09$'
      - text: '$0{,}45$'
  - question: 'Ile wynosi suma $3{,}7 + 1{,}45$?'
    options:
      - text: '$5{,}15$'
        correct: true
      - text: '$4{,}52$'
        feedback: 'Ustaw przecinek pod przecinkiem i dopisz zero: $3{,}70 + 1{,}45$!'
      - text: '$5{,}05$'
      - text: '$4{,}15$'
        feedback: 'Pamiętaj o przeniesieniu $1$ całości, bo $7 + 4 = 11$ dziesiątych!'
    explanation: |
      Dopisujemy zero na końcu pierwszej liczby, aby wyrównać miejsca po przecinku:

      $$
      3{,}7 = 3{,}70
      $$

      Dodajemy przecinek pod przecinkiem:

      $$
      3{,}70 + 1{,}45 = 5{,}15
      $$
  - question: 'Ile wynosi różnica $6 - 2{,}35$?'
    options:
      - text: '$3{,}65$'
        correct: true
      - text: '$4{,}35$'
        feedback: 'Sprawdź dodawaniem: $4{,}35 + 2{,}35 = 6{,}70$, a ma wyjść $6{,}00$!'
      - text: '$4{,}65$'
        feedback: 'Po rozmienieniu jednej jedności z $6$ zostaje $5$, więc $5 - 2 = 3$, a nie $4$.'
      - text: '$3{,}75$'
    explanation: |
      Dopisujemy przecinek i dwa zera do liczby $6$, a potem odejmujemy:

      $$
      6{,}00 - 2{,}35 = 3{,}65
      $$

      Sprawdzamy wynik dodawaniem:

      $$
      3{,}65 + 2{,}35 = 6{,}00
      $$
  - question: 'Zaznacz wszystkie zdania **prawdziwe**.'
    multiple: true
    options:
      - text: '$0{,}3 > 0{,}25$'
        correct: true
      - text: '$3\text{ m }9\text{ cm} = 3{,}09\text{ m}$'
        correct: true
      - text: '$\frac{3}{5} = 0{,}6$'
        correct: true
      - text: '$0{,}8 + 0{,}5 = 0{,}13$'
        feedback: '$0{,}8 + 0{,}5 = 1{,}3$ (trzynaście dziesiątych to $1$ całość i $3$ dziesiąte).'
      - text: '$4{,}7\text{ m} = 4\text{ m }7\text{ cm}$'
        feedback: 'Po dopisaniu zera dostajemy $4{,}70\text{ m}$, czyli $4\text{ m }70\text{ cm}$.'
```

## Zadania z rozumowaniem

```reveal
title: Wyzwanie 1 – tropiciel błędów
prompt: |-
  Kacper rozwiązał trzy zadania i w każdym popełnił inny błąd:  
  1) zapisał $2\text{ m }6\text{ cm} = 2{,}6\text{ m}$,  
  2) porównał $0{,}4 < 0{,}37$,  
  3) obliczył $3{,}5 + 0{,}12 = 3{,}17$.  
  Wyjaśnij przy każdym przykładzie, na czym polega błąd, i podaj poprawną odpowiedź.
hint: 'Zastanów się, jak dopisanie zera na końcu po przecinku pomaga w każdym z tych trzech przykładów!'
parts:
  - label: '1)'
    task: '2\text{ m }6\text{ cm} = \ ?\text{ m}'
    idea: 'W metrze jest $100\text{ cm}$, więc centymetry zajmują dwa miejsca po przecinku. Zapis $2{,}6\text{ m}$ to $2{,}60\text{ m}$, czyli $2\text{ m }60\text{ cm}$ – a nie $2\text{ m }6\text{ cm}$.'
    final: '2\text{ m }6\text{ cm} = 2{,}06\text{ m}'
  - label: '2)'
    task: '0{,}4 \ \ ? \ \ 0{,}37'
    idea: 'Kacper porównał $4$ z $37$, a przecież $4$ to części dziesiąte, a $37$ – setne. Dopisz zero: $0{,}4 = 0{,}40$, i porównaj $40$ setnych z $37$ setnymi.'
    final: '0{,}4 = 0{,}40 > 0{,}37'
  - label: '3)'
    task: '3{,}5 + 0{,}12'
    idea: 'Kacper dodał $5$ dziesiątych do $2$ setnych, bo nie ustawił przecinka pod przecinkiem. Zapisz $3{,}5$ jako $3{,}50$ i dodawaj dziesiąte do dziesiątych, a setne do setnych.'
    final: '3{,}50 + 0{,}12 = 3{,}62'
```

```reveal
title: Wyzwanie 2 – zakupy na piknik
prompt: 'Pola kupiła w piekarni chleb za $6{,}80\text{ zł}$ oraz trzy bułki po $1{,}45\text{ zł}$ każda. Zapłaciła banknotem $20\text{ zł}$. Czy wystarczy jej reszty na loda za $8{,}90\text{ zł}$?'
hint: 'Najpierw policz łączny koszt chleba i trzech bułek, potem oblicz resztę z $20\text{ zł}$ i porównaj ją z ceną loda.'
idea: 'Policz cały rachunek w piekarni, potem resztę z $20\text{ zł}$, i porównaj ją z ceną loda. Przy dodawaniu pilnuj przecinka pod przecinkiem.'
steps:
  - eq: '1{,}45\text{ zł} + 1{,}45\text{ zł} = 2{,}90\text{ zł}'
    op: 'Dokładamy trzecią bułkę'
  - eq: '2{,}90\text{ zł} + 1{,}45\text{ zł} = 4{,}35\text{ zł}'
    op: 'Dokładamy chleb'
  - eq: '6{,}80\text{ zł} + 4{,}35\text{ zł} = 11{,}15\text{ zł}'
    op: 'Liczymy resztę z $20\text{ zł}$'
    why: 'Banknot zapisujemy jako $20{,}00\text{ zł}$. Dwa zera po przecinku pozwalają odejmować grosze od groszy.'
  - eq: '20{,}00\text{ zł} - 11{,}15\text{ zł} = 8{,}85\text{ zł}'
    op: 'Porównujemy resztę z ceną loda'
final: '8{,}85\text{ zł} < 8{,}90\text{ zł}'
result: '**Nie wystarczy** – do loda zabraknie Poli $8{,}90\text{ zł} - 8{,}85\text{ zł} = 0{,}05\text{ zł}$, czyli $5$ groszy!'
```

## Podsumowanie

- Zawsze pilnuj **miejsca cyfr po przecinku**: pierwsza cyfra to dziesiąte ($\frac{1}{10}$), druga to setne ($\frac{1}{100}$).
- Dopisywanie zera na samym końcu po przecinku ($0{,}3 = 0{,}30$, $4 = 4{,}00$) to klucz do porównywania, zamiany jednostek i słupków pisemnych.
- Pamiętaj o dwóch największych pułapkach rozdziału: **$0{,}3 > 0{,}25$** oraz **$1\text{ m }5\text{ cm} = 1{,}05\text{ m}$**.
- Przed sprawdzianem warto poćwiczyć szczególnie odejmowanie od liczby całkowitej i sprawdzanie wyniku dodawaniem.
