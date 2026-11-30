---
title: 'Dodawanie i odejmowanie ułamków dziesiętnych'
requirements: ["kl4-6.1.28.a"]
minutes: 90
status: szkic
goals:
  - dodasz i odejmiesz proste ułamki dziesiętne w pamięci,
  - dodasz i odejmiesz ułamki dziesiętne sposobem pisemnym, zapisując przecinek pod przecinkiem,
  - poprawnie odejmiesz ułamek dziesiętny od liczby naturalnej (np. 5 − 1,35), dopisując przecinek i zera,
  - sprawdzisz wynik dodawania odejmowaniem i odwrotnie.
keywords: [dodawanie ułamków dziesiętnych, odejmowanie ułamków dziesiętnych, sposób pisemny, przecinek pod przecinkiem, pożyczanie]
---

## Oszczędności na rolki i trasa rowerowa

Staś i Weronika planują sobotnią wycieczkę rowerową do lasu. Pierwszy odcinek ścieżki rowerowej od szkoły do mostu ma długość **$3{,}4\text{ km}$**, a drugi odcinek od mostu do polany wynosi **$2{,}75\text{ km}$**. Ile kilometrów przejadą łącznie w jedną stronę?

Gdyby Staś zapisał te liczby z wyrównaniem do prawej krawędzi (tak jak przy liczbach naturalnych), wyszłaby kompletna bzdura. Zobaczmy, **dlaczego** dodawanie ułamków dziesiętnych rządzi się jedną, żelazną zasadą!

## Najpierw w pamięci – pieniądze wszystko wyjaśniają!

Zanim sięgniemy po słupek, poćwiczmy rachunki w pamięci. Najprostszy sposób to wyobrazić sobie **złotówki i grosze**:

- **$1{,}3 + 2{,}5$**: $1\text{ zł }30\text{ gr} + 2\text{ zł }50\text{ gr} = 3\text{ zł }80\text{ gr}$, czyli **$3{,}8$**.
- **$0{,}7 + 0{,}5$**: siedem dziesiątych plus pięć dziesiątych to **dwanaście dziesiątych**! Dziesięć dziesiątych zamienia się w **1 całość**, więc $0{,}7 + 0{,}5 = \mathbf{1{,}2}$ (uwaga: NIE $0{,}12$!).
- **$0{,}6 + 0{,}04$**: dopisz zero, żeby dodać setne do setnych! $0{,}60 + 0{,}04 = \mathbf{0{,}64}$ (uwaga: NIE $0{,}10$!).
- **$1 - 0{,}3$**: jedna cała złotówka to $10$ dziesięciogroszówek ($1{,}0$). Gdy wydasz $3$ dziesięciogroszówki ($0{,}3$), zostanie $7$ dziesięciogroszówek: $1 - 0{,}3 = \mathbf{0{,}7}$.
- **$1 - 0{,}25$**: $100\text{ gr} - 25\text{ gr} = 75\text{ gr}$, czyli $1 - 0{,}25 = \mathbf{0{,}75}$.

```callout
kind: uwaga
title: Dwie klasyczne pułapki przy liczeniu w pamięci!
text: |-
  1. **$0{,}7 + 0{,}5 = 1{,}2$**, a NIE $0{,}12$! Siedemdziesiąt groszy i pięćdziesiąt groszy to złotówka i dwadzieścia groszy, a nie dwanaście groszy!  
  2. **$0{,}6 + 0{,}04 = 0{,}64$**, a NIE $0{,}10$! Bo $0{,}6$ to sześćdziesiąt setnych ($0{,}60$), a $0{,}04$ to cztery setne.
```

## Dlaczego w słupku piszemy przecinek pod przecinkiem?

```scene
model: matematyka/szyna-przecinka
title: Szyna przecinka – dodawanie
caption: Każda kolumna to jeden rząd. Przeciągnij górną liczbę po szynie albo przełącz ustawienie, a potem licz słupek przyciskiem pod spodem.
height: 430
params: { a: 3.4, b: 2.75, dzialanie: "+" }
controls:
  - id: ustaw
    label: Ustawienie
    type: choice
    options: [{ value: prawo, label: do prawej }, { value: przecinek, label: przecinek pod przecinkiem }]
    value: przecinek
  - { id: zera, label: Dopisz zera, type: toggle }
  - { id: krok, label: Policzone kolumny, type: slider, min: 0, max: 3, value: 0 }
steps:
  - title: Do prawej? Błąd!
    text: 'Gdy ustawimy $3{,}4$ i $2{,}75$ do prawej krawędzi, czwórka (**dziesiąte**) wskakuje pod piątkę (**setne**). Dodawalibyśmy różne rzędy.'
    state: { a: 3.4, b: 2.75, dzialanie: "+", ustaw: prawo, zera: false, krok: 0 }
  - title: Przecinek pod przecinkiem
    text: 'Przesuwamy $3{,}4$ tak, żeby przecinki stały na jednej szynie. Teraz jedności są pod jednościami, a dziesiąte pod dziesiątymi.'
    focus: przecinek
    state: { ustaw: przecinek, zera: false, krok: 0 }
  - title: Zero pomocnicze
    text: 'W kolumnie setnych liczba $3{,}4$ ma puste miejsce. Dopisujemy **0**: $3{,}4 = 3{,}40$.'
    state: { ustaw: przecinek, zera: true, krok: 0 }
  - title: Setne
    text: 'Zaczynamy od prawej: $0 + 5 = 5$ setnych.'
    state: { ustaw: przecinek, zera: true, krok: 1 }
  - title: Dziesiąte i przeniesienie
    text: '$4 + 7 = 11$ dziesiątych. 10 dziesiątych to **1 całość** – jedynka przeskakuje przez przecinek do jedności.'
    state: { ustaw: przecinek, zera: true, krok: 2 }
  - title: Jedności i wynik
    text: '$3 + 2 + 1 = 6$. Przecinek w wyniku stoi pod przecinkami: **6,15 km**.'
    state: { ustaw: przecinek, zera: true, krok: 3 }
parts:
  - id: przecinek
    name: Szyna przecinka
    text: 'Wszystkie przecinki stoją jeden pod drugim. Dzięki temu każda cyfra trafia do swojego rzędu.'
  - id: dziesiate
    name: Kolumna części dziesiątych
    text: 'Pierwsze miejsce po przecinku. 10 dziesiątych tworzy 1 całość.'
  - id: setne
    name: Kolumna części setnych
    text: 'Drugie miejsce po przecinku. 10 setnych tworzy 1 dziesiątą.'
  - id: zero
    name: Dopisane zero
    text: 'Zero na końcu po przecinku nie zmienia liczby: $3{,}4 = 3{,}40$. Wyrównuje tylko kolumny.'
  - id: przeniesienie
    name: Przeniesienie
    text: 'Gdy w kolumnie wyjdzie 10 lub więcej, jedynka idzie do kolumny na lewo – także przez przecinek.'
  - id: wynik
    name: Wynik
    text: 'Przecinek w wyniku stawiamy dokładnie pod przecinkami liczb.'
```

Wróćmy do trasy rowerowej Stasia i Weroniki: **$3{,}4\text{ km} + 2{,}75\text{ km}$**.

Dlaczego nie wolno zapisać czwórki nad piątką? Bo w liczbie $3{,}4$ cyfra **4** stoi w rzędzie **części dziesiątych** (cztery dziesiąte kilometra $= 400\text{ m}$), a w liczbie $2{,}75$ cyfra **5** stoi w rzędzie **części setnych** (pięć setnych kilometra $= 50\text{ m}$). Nie wolno dodawać różnych rzędów w jednej kolumnie – tak samo jak nie dodajesz dziesiątek do jedności!

Kiedy ustawisz **przecinek dokładnie pod przecinkiem**, wszystkie rzędy same wskakują na swoje miejsca:
- jedności pod jednościami,
- części dziesiąte pod częściami dziesiątymi,
- części setne pod częściami setnymi!

```steps
title: 'Dodawanie pisemne krok po kroku: 3,4 + 2,75'
steps:
  - icon: 📍
    text: 'Zapisz liczby jedną pod drugą tak, aby **przecinek stał dokładnie pod przecinkiem**.'
  - icon: 0️⃣
    text: 'Liczba $3{,}4$ ma tylko jedną cyfrę po przecinku, a $2{,}75$ ma dwie. **Dopisz zero pomocnicze** na końcu: $3{,}4 = 3{,}40$. Teraz kolumny są równiutkie!'
  - icon: ➕
    text: 'Dodawaj od prawej kolumny (od części setnych): $0 + 5 = 5$. Zapisz **5** w kolumnie części setnych.'
  - icon: ⬆️
    text: 'Dodaj części dziesiąte: $4 + 7 = 11$. Ponieważ $10$ części dziesiątych tworzy **1 całość**, zapisz **1** w kolumnie części dziesiątych, a **1** przenieś do kolumny jedności (nad trójkę).'
  - icon: ✅
    text: 'Dodaj jedności razem z przeniesioną jedynką: $1 + 3 + 2 = 6$. Wpisz **przecinek dokładnie pod przecinkami**! Wynik: **$6{,}15\text{ km}$**.'
done: Rozumiem!
```

Popatrz, jak wygląda ten słupek w tabeli kolumn:

| działanie | jedności | , | części dziesiąte | części setne |
|---|---|---|---|---|
| przeniesienie | *(+1)* | | | |
| pierwsza liczba | 3 | , | 4 | **0** |
| druga liczba (+) | 2 | , | 7 | 5 |
| **wynik** | **6** | **,** | **1** | **5** |

Sprawdź wynik zdrowym rozsądkiem (szacowaniem): $3{,}4$ to trochę ponad $3$, a $2{,}75$ to prawie $3$. Razem powinno wyjść około $6$. Wyszło **$6{,}15$** – zgadza się idealnie!

## Odejmowanie pisemne – i wielki test z liczbą całkowitą

W odejmowaniu pisemnym obowiązuje dokładnie ta sama zasada: **przecinek pod przecinkiem** i **wyrównanie zerami na końcu**!

Najtrudniejsze i najważniejsze sytuacje to te, w których trzeba **pożyczyć przez przecinek** albo **odjąć ułamek od liczby całkowitej**, na przykład:

$$
5 - 1{,}35
$$

Gdzie jest przecinek w liczbie $5$? Niewidzialny przecinek stoi zawsze **tuż za cyfrą jedności**! Pięć całych złotych to dokładnie tyle samo, co **$5{,}00\text{ zł}$**.

```scene
model: matematyka/szyna-przecinka
title: Szyna przecinka – odejmowanie
caption: Niewidzialny przecinek liczby 5 stoi tuż za jednościami. Licz kolumny od prawej i patrz, jak rozmieniamy całość na dziesiąte i setne.
height: 430
params: { a: 5, b: 1.35, dzialanie: "−" }
controls:
  - { id: zera, label: Dopisz zera, type: toggle, value: true }
  - { id: krok, label: Policzone kolumny, type: slider, min: 0, max: 3, value: 0 }
steps:
  - title: Gdzie jest przecinek?
    text: 'Ustawiona do prawej piątka stoi w kolumnie setnych – a to przecież **5 całych**! Jej przecinek stoi tuż za jednościami.'
    state: { a: 5, b: 1.35, dzialanie: "−", ustaw: prawo, zera: false, krok: 0 }
  - title: 5 = 5,00
    text: 'Stawiamy przecinek pod przecinkiem i dopisujemy dwa zera: $5 = 5{,}00$.'
    state: { a: 5, b: 1.35, dzialanie: "−", ustaw: przecinek, zera: true, krok: 0 }
  - title: Rozmieniamy
    text: '$0 - 5$ się nie da. Z 5 jedności bierzemy 1 (zostają 4), rozmieniamy na 10 dziesiątych, z nich 1 na 10 setnych. Teraz $10 - 5 = 5$.'
    state: { ustaw: przecinek, zera: true, krok: 1 }
  - title: Dziesiąte
    text: 'Po rozmienieniu zostało 9 dziesiątych: $9 - 3 = 6$.'
    state: { ustaw: przecinek, zera: true, krok: 2 }
  - title: Jedności i wynik
    text: '$4 - 1 = 3$. Wynik: **3,65**. Sprawdzenie: $3{,}65 + 1{,}35 = 5{,}00$.'
    state: { ustaw: przecinek, zera: true, krok: 3 }
  - title: Drugi przykład
    text: '$4{,}2 - 1{,}68$: dopisz zero ($4{,}20$) i policz kolumny przyciskiem. Wynik powinien wyjść $2{,}52$.'
    state: { a: 4.2, b: 1.68, dzialanie: "−", ustaw: przecinek, zera: true, krok: 0 }
parts:
  - id: przecinek
    name: Szyna przecinka
    text: 'W liczbie naturalnej przecinek stoi tuż za cyfrą jedności: $5 = 5{,}00$.'
  - id: przeniesienie
    name: Rozmienione cyfry
    text: 'Nad kolumnami widać, ile zostało po rozmienieniu: 1 jedność = 10 dziesiątych, 1 dziesiąta = 10 setnych.'
  - id: wynik
    name: Wynik
    text: 'Sprawdź go dodawaniem: wynik + odjemnik = odjemna.'
```

```steps
title: 'Jak odjąć ułamek od liczby całkowitej: 5 − 1,35?'
steps:
  - icon: 🪙
    text: 'Zapisz liczbę $5$ z przecinkiem i dwoma zerami: **$5 = 5{,}00$**. Wyobraź sobie, że masz w ręku 5 pełnych złotówek i chcesz zapłacić $1{,}35\text{ zł}$.'
  - icon: 🔄
    text: 'W kolumnie setnych mamy $0 - 5$ – nie wystarczy! W dziesiątych też jest $0$. Idziemy więc pożyczyć do jedności (jak rozmienianie złotówki!).'
  - icon: 💥
    text: 'Z **5** jedności zabieramy 1 jedność (zostają **4** jedności) i rozmieniamy ją na **10 dziesiątych**. Zaraz potem z tych 10 dziesiątych zabieramy 1 dziesiątą (zostaje **9** dziesiątych) i rozmieniamy ją na **10 setnych**!'
  - icon: ➖
    text: 'Teraz odejmujemy każdą kolumnę z osobna od prawej: setne $10 - 5 = \mathbf{5}$, dziesiąte $9 - 3 = \mathbf{6}$, jedności $4 - 1 = \mathbf{3}$.'
  - icon: ✔️
    text: 'Stawiamy przecinek pod przecinkiem i mamy wynik: **$3{,}65$**. Sprawdźmy dodawaniem: $3{,}65 + 1{,}35 = 5{,}00$. Zgadza się co do setnej!'
done: Rozumiem!
```

Zobacz ten sam przykład w tabeli kolumn:

| działanie | jedności | , | części dziesiąte | części setne |
|---|---|---|---|---|
| po rozmienieniu | *4* | | *9* | *10* |
| pierwsza liczba | 5 | , | **0** | **0** |
| druga liczba (−) | 1 | , | 3 | 5 |
| **wynik** | **3** | **,** | **6** | **5** |

Sprawdźmy jeszcze jeden przykład, kiedy trzeba dopisać tylko jedno zero: **$4{,}2 - 1{,}68$**.

| działanie | jedności | , | części dziesiąte | części setne |
|---|---|---|---|---|
| po rozmienieniu | *3* | | *11* | *10* |
| pierwsza liczba | 4 | , | 2 | **0** |
| druga liczba (−) | 1 | , | 6 | 8 |
| **wynik** | **2** | **,** | **5** | **2** |

Sprawdzenie dodawaniem: $2{,}52 + 1{,}68$: setne $2 + 8 = 10$ (0 i 1 dalej), dziesiąte $1 + 5 + 6 = 12$ (2 i 1 dalej), jedności $1 + 2 + 1 = 4$. Wynik $4{,}20 = 4{,}2$ – bezbłędnie!

```callout
kind: zapamietaj
title: Cztery kroki bezbłędnego słupka z przecinkiem
text: |-
  1. Zapisz liczby tak, aby **przecinek był pod przecinkiem** (w liczbie naturalnej postaw przecinek za cyfrą jedności, np. $7 = 7{,}00$).  
  2. **Dopisz zera na końcu**, żeby obie liczby miały tyle samo cyfr po przecinku.  
  3. Dodaj albo odejmij dokładnie tak jak liczby naturalne – od prawej do lewej.  
  4. W wyniku postaw przecinek **dokładnie pod przecinkami** i sprawdź wynik działaniem odwrotnym albo szacowaniem!
```

```callout
kind: wskazowka
title: Trik przy zerach na końcu wyniku
text: 'Jeśli w wyniku wyjdzie Ci na przykład $2{,}40 + 1{,}60 = 4{,}00$ albo $3{,}25 + 0{,}45 = 3{,}70$, pamiętaj, że zbędne zera na końcu po przecinku możesz skreślić: $4{,}00 = 4$ oraz $3{,}70 = 3{,}7$ (w cenach jednak zwykle zostawiamy dwa miejsca po przecinku, np. $3{,}70\text{ zł}$).'
```

## Twoja kolej

```match
title: Szybkie rachunki w pamięci – połącz działanie z wynikiem
pairs:
  - { left: '$0{,}8 + 0{,}5$', right: '$1{,}3$' }
  - { left: '$0{,}8 + 0{,}05$', right: '$0{,}85$' }
  - { left: '$1 - 0{,}4$', right: '$0{,}6$' }
  - { left: '$1 - 0{,}04$', right: '$0{,}96$' }
  - { left: '$2{,}5 + 1{,}5$', right: '$4$' }
```

```reveal
title: Zadanie 1 – dodawanie pisemne
prompt: |-
  Oblicz sposobem pisemnym:  
  a) $12{,}7 + 4{,}85$  
  b) $6 + 3{,}48$  
  c) $0{,}95 + 1{,}05$
hint: 'Pamiętaj o ustawieniu przecinka pod przecinkiem i dopisaniu brakujących zer ($12{,}70$ oraz $6{,}00$).'
parts:
  - label: 'a)'
    task: '12{,}7 + 4{,}85'
    idea: 'Dopisz zero, żeby obie liczby miały po dwie cyfry po przecinku: $12{,}7 = 12{,}70$. Ustaw przecinek pod przecinkiem i dodawaj kolumnami od prawej.'
    steps:
      - eq: '12{,}7 + 4{,}85 = 12{,}70 + 4{,}85'
        op: 'Dodajemy kolumnami od prawej'
      - eq: '12{,}70 + 4{,}85 = 17{,}55'
        note: 'Setne: $0 + 5 = 5$. Dziesiąte: $7 + 8 = 15$ – piszemy $5$, a $1$ przenosimy do jedności. Jedności: $1 + 2 + 4 = 7$. Dziesiątki: $1$.'
    final: '12{,}7 + 4{,}85 = 17{,}55'
  - label: 'b)'
    task: '6 + 3{,}48'
    idea: 'Dopisz do $6$ przecinek i dwa zera: $6 = 6{,}00$. Po przecinku dodajesz do zer, więc zmieniają się tylko całości.'
    steps:
      - eq: '6 + 3{,}48 = 6{,}00 + 3{,}48'
        op: 'Dodajemy kolumnami'
      - eq: '6{,}00 + 3{,}48 = 9{,}48'
    final: '6 + 3{,}48 = 9{,}48'
  - label: 'c)'
    task: '0{,}95 + 1{,}05'
    idea: 'Dodawaj kolumnami od prawej i pamiętaj o przeniesieniach.'
    steps:
      - eq: '0{,}95 + 1{,}05 = 2{,}00'
        note: 'Setne: $5 + 5 = 10$ ($0$ i $1$ dalej); dziesiąte: $1 + 9 + 0 = 10$ ($0$ i $1$ dalej); jedności: $1 + 0 + 1 = 2$.'
        op: 'Skreślamy zera na końcu po przecinku'
        why: 'Zera na końcu po przecinku nie zmieniają liczby: dwie całości i zero setnych to po prostu $2$.'
      - eq: '2{,}00 = 2'
    final: '0{,}95 + 1{,}05 = 2'
```

```reveal
title: Zadanie 2 – odejmowanie pisemne z pożyczaniem
prompt: |-
  Oblicz sposobem pisemnym i sprawdź każdy wynik dodawaniem:  
  a) $8{,}3 - 2{,}74$  
  b) $10 - 3{,}65$
hint: 'W przykładzie a) zapisz $8{,}3$ jako $8{,}30$. W przykładzie b) zapisz $10$ jako $10{,}00$.'
parts:
  - label: 'a)'
    task: '8{,}3 - 2{,}74'
    idea: 'Dopisz zero pomocnicze: $8{,}3 = 8{,}30$. Odejmuj kolumnami od prawej i pożyczaj, gdy górna cyfra jest za mała.'
    steps:
      - eq: '8{,}3 - 2{,}74 = 8{,}30 - 2{,}74'
        op: 'Odejmujemy kolumnami z pożyczaniem'
      - eq: '8{,}30 - 2{,}74 = 5{,}56'
        note: 'Setne: $0 - 4$ się nie da – pożyczamy $1$ z dziesiątych: $10 - 4 = 6$. Dziesiąte: zostały $2$, pożyczamy $1$ z jedności: $12 - 7 = 5$. Jedności: zostało $7$, więc $7 - 2 = 5$.'
        op: 'Sprawdzamy dodawaniem'
        why: 'Wynik odejmowania dodany do liczby, którą odejmowaliśmy, musi dać z powrotem $8{,}30$.'
      - eq: '5{,}56 + 2{,}74 = 8{,}30'
    final: '8{,}3 - 2{,}74 = 5{,}56'
  - label: 'b)'
    task: '10 - 3{,}65'
    idea: 'Zapisz $10$ jako $10{,}00$. Żeby odjąć setne, rozmień dziesiątkę aż do setnych.'
    steps:
      - eq: '10 - 3{,}65 = 10{,}00 - 3{,}65'
        op: 'Rozmieniamy i odejmujemy kolumnami'
      - eq: '10{,}00 - 3{,}65 = 6{,}35'
        note: 'Po rozmienieniu mamy $9$ jedności, $9$ dziesiątych i $10$ setnych: $10 - 5 = 5$, $9 - 6 = 3$ oraz $9 - 3 = 6$.'
        op: 'Sprawdzamy dodawaniem'
      - eq: '6{,}35 + 3{,}65 = 10{,}00'
    final: '10 - 3{,}65 = 6{,}35'
```

```reveal
title: Zadanie 3 – znajdź błąd Stasia!
prompt: 'Staś liczył w zeszycie $4{,}6 - 1{,}25$ i otrzymał wynik $3{,}45$. Bez liczenia słupka zgadnij, czy wynik jest za duży, czy za mały, a potem wskaż, gdzie Staś popełnił błąd.'
hint: 'Sprawdź wynik Stasia dodawaniem: ile to $3{,}45 + 1{,}25$?'
parts:
  - label: 'a) Za duży czy za mały?'
    task: '3{,}45 + 1{,}25'
    idea: 'Sprawdź wynik Stasia dodawaniem. Gdyby był dobry, wyszłoby dokładnie $4{,}60$.'
    steps:
      - eq: '3{,}45 + 1{,}25 = 4{,}70'
        op: 'Porównujemy z $4{,}60$'
        why: 'Suma wyszła większa niż $4{,}60$, więc Staś odjął za mało – jego wynik jest za duży.'
    final: '4{,}70 - 4{,}60 = 0{,}10'
  - label: 'b) Gdzie jest błąd?'
    task: '4{,}60 - 1{,}25'
    idea: 'Staś dopisał zero do $4{,}60$ i pożyczył $1$ z szóstki, żeby odjąć $10 - 5 = 5$, ale **zapomniał zmniejszyć szóstkę na piątkę**. Odjął $6 - 2 = 4$ zamiast $5 - 2 = 3$.'
    final: '4{,}60 - 1{,}25 = 3{,}35'
result: 'Wynik Stasia jest **za duży o $0{,}10$**. Poprawny wynik tego odejmowania to **$3{,}35$**.'
```

## Sprawdź się

```quiz
title: Pięć pytań – dodawanie i odejmowanie
questions:
  - question: 'Ile to jest $0{,}9 + 0{,}4$?'
    options:
      - text: '$1{,}3$'
        correct: true
      - text: '$0{,}13$'
        feedback: 'Dziewięć dziesiątych plus cztery dziesiąte to trzynaście dziesiątych, czyli $1$ całość i $3$ dziesiąte!'
      - text: '$1{,}03$'
      - text: '$0{,}94$'
    explanation: |
      Zamieniamy oba ułamki na dziesiąte części i dodajemy:

      $$
      0{,}9 + 0{,}4 = \frac{9}{10} + \frac{4}{10}
      $$

      $$
      \frac{9}{10} + \frac{4}{10} = \frac{13}{10}
      $$

      Wyłączamy całość i zapisujemy z przecinkiem:

      $$
      \frac{13}{10} = 1\frac{3}{10}
      $$

      $$
      1\frac{3}{10} = 1{,}3
      $$
  - question: 'Ile to jest $2{,}5 + 0{,}34$?'
    options:
      - text: '$2{,}84$'
        correct: true
      - text: '$2{,}39$'
        feedback: 'Dodano $5$ dziesiątych do $4$ setnych! Wyrównaj miejsca po przecinku: $2{,}50 + 0{,}34$.'
      - text: '$5{,}9$'
      - text: '$2{,}534$'
    explanation: 'Dopisz zero: $2{,}50 + 0{,}34 = 2{,}84$.'
  - question: 'Ile wynosi różnica $4 - 1{,}25$?'
    options:
      - text: '$2{,}75$'
        correct: true
      - text: '$3{,}25$'
        feedback: 'Odjęto $4 - 1 = 3$, ale nie odjęto już $0{,}25$! Sprawdź: $3{,}25 + 1{,}25 = 4{,}50$, a ma wyjść $4$.'
      - text: '$3{,}75$'
        feedback: 'Zapomniano zmniejszyć $4$ na $3$ po rozmienieniu jednej całości.'
      - text: '$2{,}85$'
    explanation: |
      Dopisujemy przecinek i dwa zera do czwórki, a potem odejmujemy:

      $$
      4{,}00 - 1{,}25 = 2{,}75
      $$

      Sprawdzenie dodawaniem:

      $$
      2{,}75 + 1{,}25 = 4{,}00
      $$
  - question: 'Weronika miała $7{,}2\text{ m}$ wstążki. Odcięła kawałek o długości $1{,}65\text{ m}$. Ile wstążki jej zostało?'
    options:
      - text: '$5{,}55\text{ m}$'
        correct: true
      - text: '$5{,}65\text{ m}$'
        feedback: 'Pamiętaj o zmniejszeniu dwójki w częściach dziesiątych po pożyczeniu do setnych!'
      - text: '$6{,}45\text{ m}$'
      - text: '$5{,}45\text{ m}$'
    explanation: |
      Dopisujemy zero pomocnicze ($7{,}2 = 7{,}20$) i odejmujemy:

      $$
      7{,}20\text{ m} - 1{,}65\text{ m} = 5{,}55\text{ m}
      $$

      Sprawdzenie dodawaniem:

      $$
      5{,}55\text{ m} + 1{,}65\text{ m} = 7{,}20\text{ m}
      $$
  - question: 'Zaznacz wszystkie działania, których wynik jest równy dokładnie $3$.'
    multiple: true
    options:
      - text: '$1{,}6 + 1{,}4$'
        correct: true
      - text: '$2{,}25 + 0{,}75$'
        correct: true
      - text: '$5{,}4 - 2{,}4$'
        correct: true
      - text: '$2{,}8 + 0{,}02$'
        feedback: '$2{,}80 + 0{,}02 = 2{,}82$, bo dodajemy dwie setne, a nie dwie dziesiąte.'
      - text: '$4 - 1{,}1$'
        feedback: '$4{,}0 - 1{,}1 = 2{,}9$.'
```

## Podsumowanie

- Dodając i odejmując ułamki dziesiętne sposobem pisemnym, zawsze ustawiamy **przecinek pod przecinkiem**, dzięki czemu łączymy ze sobą dokładnie te same rzędy.
- Przed obliczeniem **dopisujemy brakujące zera na końcu po przecinku** (a przy liczbie całkowitej dopisujemy przecinek i zera, np. $5 = 5{,}00$).
- Przy dodawaniu $10$ setnych daje $1$ dziesiątą, a $10$ dziesiątych daje $1$ jedność; przy odejmowaniu w ten sam sposób pożyczamy przez przecinek.
- Wynik odejmowania warto zawsze sprawdzić **dodawaniem** (a wynik dodawania szybkim **szacowaniem**).
