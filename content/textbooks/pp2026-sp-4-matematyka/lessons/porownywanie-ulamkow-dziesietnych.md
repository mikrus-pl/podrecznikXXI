---
title: 'Porównywanie ułamków dziesiętnych'
requirements: ["kl4-6.1.26"]
minutes: 45
status: szkic
goals:
  - porównasz dowolne dwa ułamki dziesiętne o jednej lub dwóch cyfrach po przecinku,
  - wyjaśnisz na konkretnych przykładach, dlaczego 0,3 jest większe od 0,25,
  - uporządkujesz kilka ułamków dziesiętnych rosnąco i malejąco.
keywords: [porównywanie ułamków dziesiętnych, dopisywanie zer, porządkowanie liczb, oś liczbowa]
---

## Kto skoczył dalej: 0,3 czy 0,25?

Na zajęciach modelarskich Igor i Pola testowali małe papierowe szybowce. Szybowiec Poli przeleciał za linię startu o **$0{,}3\text{ m}$**, a szybowiec Igora o **$0{,}25\text{ m}$**. Igor ucieszył się: „Wygrałem, bo 25 jest większe niż 3!”.

Chwileczkę! Czy na pewno szybowiec Igora poleciał dalej? Sprawdźmy to na trzy różne sposoby – na centymetrach, na pieniądzach i na osi liczbowej!

```scene
model: matematyka/setka-dziesietna
title: Dwie tabliczki – 0,3 i 0,25
caption: Porównaj, ile kostek zamalowano na każdej tabliczce. Przeciągnij palcem po tabliczce, żeby ustawić własne liczby.
height: 460
controls:
  - { id: dziesiate, label: Lewa – paski, type: slider, min: 0, max: 10, value: 3 }
  - { id: setne, label: Lewa – kostki, type: slider, min: 0, max: 9, value: 0 }
  - { id: dziesiate2, label: Prawa – paski, type: slider, min: 0, max: 10, value: 2 }
  - { id: setne2, label: Prawa – kostki, type: slider, min: 0, max: 9, value: 5 }
  - { id: zero, label: Licz w setnych (dopisz zero), type: toggle }
  - { id: pieniadze, label: Pieniądze, type: toggle }
params: { porownaj: true }
steps:
  - title: Lot Poli i lot Igora
    text: 'Z lewej **0,3** – trzy pełne paski. Z prawej **0,25** – dwa paski i pięć kostek. Która tabliczka jest bardziej zamalowana?'
    state: { porownaj: true, dziesiate: 3, setne: 0, dziesiate2: 2, setne2: 5, calosci: 0, calosci2: 0, zero: false, zero2: false, pieniadze: false }
  - title: Policz kostki
    text: 'Rozsyp paski na kostki: 3 paski to **30 kostek**, a z prawej jest tylko **25 kostek**. Dlatego $0{,}30 > 0{,}25$.'
    state: { zero: true, zero2: true, pieniadze: false }
  - title: Na pieniądzach
    text: 'Tabliczka to 1 zł, kostka to 1 grosz. $0{,}30$ zł to 30 gr, a $0{,}25$ zł to 25 gr. Trzydzieści groszy to więcej.'
    state: { zero: true, zero2: true, pieniadze: true }
  - title: Więcej cyfr to nie więcej
    text: '**0,8** ma mniej cyfr niż **0,79**, a jednak zamalowano więcej: 80 kostek wobec 79.'
    state: { dziesiate: 8, setne: 0, dziesiate2: 7, setne2: 9, zero: false, zero2: false, pieniadze: false }
  - title: Rząd po rzędzie
    text: '$2{,}51$ i $2{,}49$: całości są równe (żółte kwadraty), więc rozstrzygają paski – 5 pasków to więcej niż 4.'
    state: { dziesiate: 5, setne: 1, dziesiate2: 4, setne2: 9, calosci: 2, calosci2: 2, zero: false, zero2: false, pieniadze: false }
parts:
  - id: calosc
    name: Lewa tabliczka
    text: 'Cała tabliczka to 1. Pasek to **0,1**, kostka to **0,01**.'
  - id: druga
    name: Prawa tabliczka
    text: 'Ta sama wielkość całości – dlatego można porównywać zamalowane części.'
  - id: zapis
    name: Zapis z przecinkiem
    text: 'Po dopisaniu zera obie liczby mają po dwie cyfry po przecinku: wtedy porównujemy liczby kostek.'
```

```steps
title: Dlaczego 0,3 jest WIĘKSZE od 0,25?
steps:
  - icon: 📏
    text: 'Zamień obie długości na centymetry! $0{,}3\text{ m}$ to tyle samo co $0{,}30\text{ m}$, czyli **$30\text{ cm}$**, a $0{,}25\text{ m}$ to **$25\text{ cm}$**. Który lot był dłuższy? Oczywiście $30\text{ cm}$ – wygrała Pola!'
  - icon: 🪙
    text: 'Sprawdź to samo na pieniądzach: $0{,}3\text{ zł}$ to **$0{,}30\text{ zł}$** (30 groszy), a $0{,}25\text{ zł}$ to **25 groszy**. Trzydzieści groszy to więcej niż dwadzieścia pięć groszy!'
  - icon: 🟩
    text: 'A na kwadratowej czekoladzie z 100 kostek? $0{,}3$ to **3 pełne paski**, czyli **30 kostek**, a $0{,}25$ to tylko **2 pełne paski i 5 kostek**, czyli **25 kostek**.'
  - icon: 💡
    text: 'Skąd wziął się błąd Igora? Porównał **3 dziesiąte** z **25 setnymi**, jakby były tej samej wielkości! To tak, jakby powiedzieć, że 25 groszy to więcej niż 3 złotówki, bo $25 > 3$.'
  - title: Złota zasada
    text: 'Zanim porównasz części ułamkowe, **wyrównaj liczbę cyfr po przecinku**, dopisując zera na końcu: $0{,}3 = 0{,}30$. Teraz od razu widać: **$0{,}30 > 0{,}25$**!'
done: Rozumiem!
```

```callout
kind: uwaga
title: Więcej cyfr po przecinku NIE oznacza większej liczby!
text: 'W liczbach naturalnych więcej cyfr zawsze oznaczało większą liczbę ($100 > 99$). W ułamkach dziesiętnych po przecinku ta zasada **nie działa**! Liczba $0{,}8$ ma mniej cyfr niż $0{,}79$, ale po dopisaniu zera $0{,}8 = 0{,}80$, więc $0{,}80 > 0{,}79$. Zawsze wyrównuj liczbę cyfr po przecinku dopisując zera albo porównuj kolejno rząd po rzędzie od lewej!'
```

## Sprawdź to na osi liczbowej!

```scene
model: matematyka/lupa-na-osi
title: Dwa punkty pod lupą
caption: Biały punkt stoi w miejscu, zielony możesz przeciągać po osi albo po powiększeniu. Większa liczba leży bardziej w prawo.
height: 440
controls:
  - { id: lupa, label: Lupa, type: toggle, value: true }
  - { id: skoki, label: Pokaż skoki, type: toggle }
steps:
  - title: Gdzie leży 0,25?
    text: 'Lupa powiększa odcinek od $0{,}2$ do $0{,}3$ i dzieli go na 10 setnych. Punkt **0,25** stoi dokładnie w połowie.'
    state: { od: 0, do: 1, podzial: 10, lupa: true, lupaOd: 0.2, punkt: 0.25, drugi: -1, skoki: true }
  - title: A gdzie 0,3?
    text: 'Biały punkt to **0,3**, czyli $0{,}30$ – koniec odcinka w lupie. Leży na prawo od $0{,}25$, więc $0{,}25 < 0{,}3$.'
    state: { od: 0, do: 1, podzial: 10, lupa: true, lupaOd: 0.2, punkt: 0.25, drugi: 0.3, skoki: false }
  - title: 0,8 i 0,79
    text: '$0{,}79$ leży tuż przed $0{,}8$ – brakuje mu jednej setnej. Liczba z mniejszą liczbą cyfr leży tu dalej w prawo.'
    state: { od: 0, do: 1, podzial: 10, lupa: true, lupaOd: 0.7, punkt: 0.79, drugi: 0.8, skoki: false }
  - title: 1,9 czy 2,1?
    text: 'Na osi od 1 do 3 punkt **2,1** leży za dwójką, a **1,9** – przed nią. Większa jest $2{,}1$.'
    state: { od: 1, do: 3, podzial: 10, lupa: false, punkt: 2.1, drugi: 1.9, skoki: false }
  - title: Twoja kolej
    text: 'Przeciągnij zielony punkt tak, żeby był **większy** od $0{,}25$, ale **mniejszy** od $0{,}3$.'
    state: { od: 0, do: 1, podzial: 10, lupa: true, lupaOd: 0.2, punkt: 0.2, drugi: 0.25, skoki: false }
parts:
  - id: lupa
    name: Lupa
    text: 'Powiększa jeden odcinek długości $0{,}1$ i dzieli go na 10 setnych ($0{,}01$).'
  - id: punkt
    name: Twój punkt
    text: 'Przeciągnij go – w dymku widać jego liczbę.'
  - id: drugi
    name: Punkt do porównania
    text: 'Ta liczba, z którą porównujemy. Co leży bardziej w prawo, jest większe.'
```

Odcinek od $0$ do $1$ podzielono na 20 małych działek po $0{,}05$ (co druga kreska to kolejna dziesiąta: $0{,}1$, $0{,}2$, $0{,}3\dots$). Najpierw znajdź punkt $0{,}25$, a potem na drugiej osi punkt $0{,}3$ (czyli $0{,}30$). Który z nich leży bardziej w prawo?

```numberline
title: Gdzie leży 0,25?
task: 'Jedna mała działka to $0{,}05$. Zaznacz punkt $0{,}25$ (5 małych działek od zera).'
min: 0
max: 1
subdivisions: 20
target: 0.25
tolerance: 0.01
```

```numberline
title: A gdzie leży 0,3?
task: 'Na tej samej osi zaznacz liczbę $0{,}3$, czyli $0{,}30$ (6 małych działek od zera). Zobacz, że leży bardziej w prawo niż $0{,}25$!'
min: 0
max: 1
subdivisions: 20
target: 0.3
tolerance: 0.01
```

Widzisz? Punkt $0{,}3$ leży na osi **na prawo** od punktu $0{,}25$, dokładnie o jedną małą działkę ($0{,}05$). A im dalej w prawo na osi, tym większa liczba: $0{,}3 > 0{,}25$.

## Przepis w 3 krokach: jak porównać dowolne dwa ułamki dziesiętne?

Ten prosty schemat działa bezbłędnie za każdym razem – nawet dla długich liczb!

1. **Najpierw porównaj całości** (to, co stoi przed przecinkiem). Jeśli jedna liczba ma więcej całości, od razu wygrywa – nie musisz już w ogóle patrzeć za przecinek!
   - Przykład: $4{,}1 > 3{,}99$, bo $4 > 3$. (Cztery złotówki z groszami to zawsze więcej niż trzy złotówki z groszami!)
2. **Jeśli całości są równe, porównaj części dziesiąte** (pierwsza cyfra po przecinku).
   - Przykład: $2{,}51 > 2{,}49$, bo w dziesiątych $5 > 4$.
3. **Jeśli części dziesiąte też są równe, porównaj części setne** (druga cyfra po przecinku). Jeśli jednej liczbie brakuje drugiej cyfry, pamiętaj, że stoi tam niewidzialne **0**!
   - Przykład: $6{,}40 > 6{,}4$? Nie! Są **równe**: $6{,}40 = 6{,}4$.
   - Przykład: $6{,}4 > 6{,}38$, bo $6{,}40 > 6{,}38$.
   - Przykład: $6{,}04 < 6{,}4$, bo w częściach dziesiątych $0 < 4$ ($6{,}04 < 6{,}40$).

```callout
kind: zapamietaj
title: Dwa niezawodne sposoby porównywania
text: |-
  **Sposób 1 (wyrównanie zerami):** Dopisz zera na końcu po przecinku, żeby obie liczby miały tyle samo cyfr po przecinku, np. $1{,}7$ i $1{,}68$ zamień na $1{,}70$ i $1{,}68$. Wtedy od razu widać: $1{,}70 > 1{,}68$.  
  **Sposób 2 (rząd po rzędzie od lewej):** Porównuj kolejno: całości → części dziesiąte → części setne. Pierwszy rząd, w którym cyfry się różnią, rozstrzyga wynik!
```

## Sprawdź jeszcze jeden trening na osi

Tym razem każda działka między $1$ a $3$ ma długość $0{,}1$. Zaznacz większą z dwóch liczb: $1{,}9$ czy $2{,}1$?

```numberline
title: 'Która liczba jest większa: 1,9 czy 2,1?'
task: 'Zaznacz na osi **większą** z liczb $1{,}9$ oraz $2{,}1$.'
min: 1
max: 3
subdivisions: 10
target: 2.1
tolerance: 0.01
```

## Twoja kolej

```order
title: Ustaw od najmniejszej do największej
task: 'Dopisz w myślach zera do dwóch miejsc po przecinku i ułóż liczby rosnąco.'
items:
  - '$0{,}09$'
  - '$0{,}25$'
  - '$0{,}3$'
  - '$0{,}35$'
  - '$0{,}9$'
```

```order
title: Teraz z całościami – też rosnąco!
task: 'Ułóż wyniki skoku w dal (w metrach) od najkrótszego do najdłuższego.'
items:
  - '$2{,}08$'
  - '$2{,}65$'
  - '$2{,}7$'
  - '$2{,}71$'
  - '$3{,}02$'
```

```reveal
title: Zadanie 1 – kto pobiegł najszybciej?
prompt: 'Na zawodach w biegu na 60 metrów czworo uczniów uzyskało czasy: Igor $9{,}8\text{ s}$, Pola $9{,}65\text{ s}$, Kacper $10{,}04\text{ s}$, Maja $9{,}6\text{ s}$. Kto zajął pierwsze miejsce?'
hint: 'Uwaga na sportową logikę! W biegu wygrywa ten, kto miał **najmniejszy** czas. Wyrównaj czasy do dwóch miejsc po przecinku.'
steps:
  - label: 'Krok 1 – Wyrównanie liczby cyfr po przecinku'
    text: 'Dopisujemy zero na końcu u Igora i Mai, aby wszystkie wyniki miały dwie cyfry po przecinku.'
    eq: '\begin{aligned} \text{Igor: } & 9{,}8\text{ s} = 9{,}80\text{ s} \\ \text{Pola: } & 9{,}65\text{ s} \\ \text{Kacper: } & 10{,}04\text{ s} \\ \text{Maja: } & 9{,}6\text{ s} = 9{,}60\text{ s} \end{aligned}'
    op: 'Porównujemy czasy od najmniejszego do największego'
    why: 'W biegu wygrywa osoba z najmniejszym czasem – czyli ta, która dotarła do mety najszybciej.'
  - label: 'Krok 2 – Uporządkowanie czasów rosnąco'
    text: 'Kacper ma $10$ całości, więc biegł najdłużej. Wśród wyników z $9$ całościami porównujemy części setne ($60$, $65$ i $80$).'
    eq: '9{,}60\text{ s} < 9{,}65\text{ s} < 9{,}80\text{ s} < 10{,}04\text{ s}'
result: 'Pierwsze miejsce zajęła **Maja** z czasem **$9{,}6\text{ s}$**.'
```

```reveal
title: Zadanie 2 – liczba pomiędzy
prompt: 'Podaj dwie różne liczby dziesiętne, które leżą między $1{,}4$ a $1{,}5$.'
hint: 'Dopisz zera na końcu: szukasz liczb między $1{,}40$ a $1{,}50$.'
steps:
  - label: 'Krok 1 – Dopisanie zer na końcu'
    text: 'Zamieniamy obie liczby na zapis z dwiema cyframi po przecinku.'
    eq: '1{,}4 = 1{,}40 \quad \text{oraz} \quad 1{,}5 = 1{,}50'
    op: 'Wypisujemy liczby leżące między $1{,}40$ a $1{,}50$'
    why: 'Po dopisaniu zer od razu widać, że między $40$ a $50$ setnymi mieści się aż dziewięć liczb.'
  - label: 'Krok 2 – Wybór dwóch liczb z tego przedziału'
    text: 'Między $1{,}40$ a $1{,}50$ leżą liczby: $1{,}41$, $1{,}42$, $1{,}43$, $1{,}44$, $1{,}45$, $1{,}46$, $1{,}47$, $1{,}48$ oraz $1{,}49$.'
    eq: '1{,}40 < 1{,}42 < 1{,}47 < 1{,}50'
result: 'Każde dwie z tych dziewięciu liczb to świetna odpowiedź – na przykład **$1{,}42$** i **$1{,}47$**!'
```

## Sprawdź się

```quiz
title: Pięć pytań – test na pułapki
questions:
  - question: 'Który znak należy wpisać między liczby $0{,}4$ i $0{,}38$?'
    options:
      - text: '$>$ (bo $0{,}4 > 0{,}38$)'
        correct: true
      - text: '$<$ (bo $4 < 38$)'
        feedback: 'Pułapka! Wyrównaj miejsca po przecinku: $0{,}4 = 0{,}40$, a $40$ setnych to więcej niż $38$ setnych.'
      - text: '$=$'
    explanation: |
      Wyrównujemy liczbę cyfr po przecinku:

      $$
      0{,}4 = 0{,}40
      $$

      Czterdzieści setnych to więcej niż trzydzieści osiem setnych:

      $$
      0{,}40 > 0{,}38
      $$

      Zatem $0{,}4 > 0{,}38$.
  - question: 'Która z poniższych liczb jest **największa**?'
    options:
      - text: '$3{,}1$'
        correct: true
      - text: '$3{,}09$'
        feedback: 'W częściach dziesiątych $3{,}1$ ma $1$ ($3{,}10$), a $3{,}09$ ma $0$.'
      - text: '$2{,}99$'
        feedback: 'Ta liczba ma tylko 2 całości, a $3{,}1$ ma 3 całości.'
      - text: '$3{,}01$'
  - question: 'Która z poniższych liczb jest **najmniejsza**?'
    options:
      - text: '$0{,}08$'
        correct: true
      - text: '$0{,}8$'
        feedback: '$0{,}8 = 0{,}80$, czyli aż osiemdziesiąt setnych.'
      - text: '$0{,}18$'
      - text: '$0{,}81$'
  - question: 'Która równość lub nierówność jest **fałszywa**?'
    options:
      - text: '$5{,}2 < 5{,}19$'
        correct: true
      - text: '$5{,}2 = 5{,}20$'
        feedback: 'To zdanie jest prawdziwe – zero na końcu po przecinku nie zmienia liczby.'
      - text: '$5{,}02 < 5{,}2$'
        feedback: 'To zdanie jest prawdziwe, bo $5{,}02 < 5{,}20$.'
      - text: '$4{,}99 < 5{,}01$'
        feedback: 'To zdanie jest prawdziwe, bo $4 < 5$.'
    explanation: |
      Dopisujemy zero na końcu po przecinku:

      $$
      5{,}2 = 5{,}20
      $$

      Porównujemy części setne:

      $$
      5{,}20 > 5{,}19
      $$

      Dlatego nierówność $5{,}2 < 5{,}19$ jest fałszywa.
  - question: 'Zaznacz wszystkie liczby większe od $2{,}5$ i mniejsze od $2{,}7$.'
    multiple: true
    options:
      - text: '$2{,}6$'
        correct: true
      - text: '$2{,}54$'
        correct: true
      - text: '$2{,}69$'
        correct: true
      - text: '$2{,}06$'
        feedback: '$2{,}06$ jest mniejsze od $2{,}50$.'
      - text: '$2{,}71$'
        feedback: '$2{,}71$ jest już większe od $2{,}70$.'
```

## Podsumowanie

- Zawsze zaczynaj porównywanie od **całości** (po lewej od przecinka): $4{,}1 > 3{,}99$.
- Gdy całości są równe, **dopisz zera na końcu po przecinku**, żeby obie liczby miały tyle samo cyfr po przecinku: $0{,}3 = 0{,}30$, więc od razu widać, że $0{,}30 > 0{,}25$.
- Więcej cyfr po przecinku **nie oznacza** większej liczby – liczy się kolejność rzędów od lewej (najpierw części dziesiąte, dopiero potem setne).
- Na osi liczbowej większa liczba zawsze leży dalej w prawo.
