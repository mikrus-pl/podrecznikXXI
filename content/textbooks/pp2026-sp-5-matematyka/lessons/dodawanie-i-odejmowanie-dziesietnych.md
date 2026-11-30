---
title: 'Dodawanie i odejmowanie ułamków dziesiętnych'
requirements: ["kl4-6.1.28.a", "kl4-6.1.30"]
minutes: 45
status: szkic
goals:
  - sprawnie dodasz i odejmiesz ułamki dziesiętne (również z częściami tysięcznymi) w pamięci i sposobem pisemnym,
  - poprawnie odejmiesz ułamek dziesiętny od liczby naturalnej, pożyczając przez kilka zer,
  - wykorzystasz sprytne grupowanie składników i zaokrąglanie do całości w rachunkach pamięciowych,
  - rozwiążesz zadania z porównywaniem różnicowym („o ile więcej”, „o ile mniej”).
keywords: [dodawanie ułamków dziesiętnych, odejmowanie ułamków dziesiętnych, przecinek pod przecinkiem, pożyczanie przez zera, porównywanie różnicowe]
---

## Dwa plecaki przed górską wycieczką

Nina i Filip pakują się na sobotni rajd po Beskidach. Przed wyjściem stawiają plecaki na dokładnej wadze bagażowej. Plecak Niny waży **$4{,}35\text{ kg}$**, a plecak Filipa **$3{,}875\text{ kg}$**.

Od razu pojawiają się dwa konkretne pytania:
1. Ile kilogramów ważą **oba plecaki razem**?
2. **O ile kilogramów cięższy** jest plecak Niny od plecaka Filipa?

W obu pytaniach liczby mają różną liczbę cyfr po przecinku – jedna kończy się na setnych, a druga na tysięcznych. Zobaczmy, jak policzyć to bez najmniejszego błędu!

## Dlaczego „przecinek pod przecinkiem” nigdy nie zawodzi?

Gdy dodajemy lub odejmujemy liczby, wolno nam łączyć tylko **takie same rzędy**: jedności z jednościami, dziesiąte z dziesiątymi, setne z setnymi i tysięczne z tysięcznymi.

Gdyby ktoś wyrównał liczby $4{,}35$ i $3{,}875$ do prawej krawędzi, dodałby $5$ setnych ($50\text{ g}$) do $5$ tysięcznych ($5\text{ g}$) i wyszłaby kompletna bzdura. Ustawienie **przecinka pod przecinkiem** automatycznie pilnuje, by każda cyfra trafiła do swojej kolumny!

```scene
model: matematyka/pas-rzedow
title: 'Słupek w tabeli rzędów: 4,35 + 3,875'
caption: Kolumny rzędów stoją w miejscu. Przesuwaj suwak „Policzone kolumny” i licz od prawej – niebieskie zera są dopisane, fioletowe cyfry to przeniesienia i pożyczki.
height: 440
params: { tryb: slupek, a: 4.35, b: 3.875, dzialanie: '+', krok: 0, zera: false, uklad: przecinek }
controls:
  - id: dzialanie
    label: Działanie
    type: choice
    value: '+'
    options: [{ value: '+', label: dodawanie }, { value: '-', label: odejmowanie }]
  - id: uklad
    label: Ustawienie
    type: choice
    value: przecinek
    options: [{ value: przecinek, label: przecinek pod przecinkiem }, { value: prawo, label: do prawej (błąd) }]
  - { id: zera, label: Dopisz zera, type: toggle, value: false }
  - { id: krok, label: Policzone kolumny, type: slider, min: 0, max: 4, step: 1, value: 0 }
steps:
  - title: Pułapka – do prawej
    text: 'Liczby wyrównane do prawej krawędzi: cyfra $5$ z $3{,}875$ (tysięczne) stoi pod $5$ z $4{,}35$ (setne). Różne rzędy w jednej kolumnie – taki rachunek nie ma sensu.'
    focus: druga
    state: { a: 4.35, b: 3.875, dzialanie: '+', uklad: prawo, krok: 0, zera: false }
  - title: Przecinek pod przecinkiem
    text: 'Teraz przecinki stoją jeden pod drugim, więc jedności są pod jednościami, a tysięczne pod tysięcznymi.'
    focus: przecinek
    state: { uklad: przecinek, krok: 0, zera: false }
  - title: Dopisane zero
    text: 'W $4{,}35$ brakuje cyfry tysięcznych. Dopisujemy $0$: $4{,}35 = 4{,}350$ – to ta sama liczba.'
    state: { uklad: przecinek, zera: true, krok: 0 }
  - title: Najpierw tysięczne
    text: 'Zaczynamy od prawej kolumny: $0 + 5 = 5$ tysięcznych.'
    focus: kolumna
    state: { uklad: przecinek, zera: true, krok: 1 }
  - title: Setne i dziesiąte
    text: 'Setne: $5 + 7 = 12$ – piszemy $2$, a $1$ przechodzi do dziesiątych. Dziesiąte: $1 + 3 + 8 = 12$ – znów $2$ i $1$ dalej.'
    focus: przeniesienie
    state: { uklad: przecinek, zera: true, krok: 3 }
  - title: Jedności – wynik
    text: 'Jedności: $1 + 4 + 3 = 8$. Przecinek wyniku stoi pod przecinkami: plecaki ważą razem $8{,}225\text{ kg}$.'
    focus: wynik
    state: { uklad: przecinek, zera: true, krok: 4 }
  - title: Odejmowanie z pożyczaniem
    text: 'Ten sam słupek dla $4{,}35 - 3{,}875$. Fioletowe cyfry nad liczbą pokazują, co zostało po pożyczeniu: wynik $0{,}475\text{ kg}$.'
    focus: przeniesienie
    state: { a: 4.35, b: 3.875, dzialanie: '-', uklad: przecinek, krok: 4 }
  - title: 6 − 2,345 – pożyczka przez trzy zera
    text: 'Z $6$ jedności bierzemy jedną całość: zostaje $5$, a dopisane zera zamieniają się w $9$, $9$ i $10$. Przesuń suwak i odejmuj kolumna po kolumnie.'
    state: { a: 6, b: 2.345, dzialanie: '-', uklad: przecinek, krok: 1 }
parts:
  - id: kolumny
    name: Kolumny rzędów
    text: 'Nad każdą kolumną jej wartość. Kolumna na lewo jest zawsze 10 razy większa od sąsiadki z prawej.'
  - id: przecinek
    name: Przecinek
    text: Stoi w jednej kolumnie we wszystkich wierszach – dzięki temu każda cyfra trafia do swojego rzędu.
  - id: liczba
    name: Pierwsza liczba
    text: Górna liczba słupka. Niebieskie zera są dopisane – nie zmieniają jej wartości.
  - id: druga
    name: Druga liczba
    text: Dolna liczba słupka, ustawiona przecinkiem pod przecinkiem.
  - id: przeniesienie
    name: Przeniesienia i pożyczki
    text: 'W dodawaniu: dziesiątka przechodzi do kolumny na lewo. W odejmowaniu: cyfra po pożyczeniu (np. $10$ zamiast $0$).'
  - id: wynik
    name: Wynik
    text: Liczymy od prawej, kolumna po kolumnie. Przecinek wyniku stoi pod przecinkami.
```

```steps
title: 'Dodawanie z częściami tysięcznymi: 4,35 + 3,875'
steps:
  - icon: 📍
    text: 'Zapisz liczby w słupku tak, aby **przecinek stał dokładnie pod przecinkiem**.'
  - icon: 0️⃣
    text: 'Dopisz zero pomocnicze na końcu liczby $4{,}35$, czyli zapisz ją jako **$4{,}350$**. Teraz obie liczby mają trzy cyfry po przecinku.'
  - icon: ➕
    text: 'Dodawaj od prawej kolumny (od tysięcznych): $0 + 5 = \mathbf{5}$ tysięcznych.'
  - icon: ⬆️
    text: 'Dodaj setne: $5 + 7 = 12$ (wpisz **2** i przenieś **1** do dziesiątych). Dodaj dziesiąte: $1 + 3 + 8 = 12$ (wpisz **2** i przenieś **1** do jedności).'
  - icon: ✅
    text: 'Dodaj jedności: $1 + 4 + 3 = \mathbf{8}$. Postaw przecinek dokładnie pod przecinkami! Oba plecaki ważą razem **$8{,}225\text{ kg}$**.'
done: Rozumiem!
```

Sprawdź ten słupek w tabeli kolumn:

| działanie | jedności | , | dziesiąte | setne | tysięczne |
|---|---|---|---|---|---|
| przeniesienie | *(+1)* | | *(+1)* | | |
| pierwsza liczba | 4 | , | 3 | 5 | **0** |
| druga liczba (+) | 3 | , | 8 | 7 | 5 |
| **wynik** | **8** | **,** | **2** | **2** | **5** |

Szybki test zdrowego rozsądku: $4{,}35$ to trochę ponad $4$, a $3{,}875$ to prawie $4$, więc suma musi wyjść trochę powyżej $8$. Wynik $8{,}225\text{ kg}$ wygląda idealnie!

## Odejmowanie z pożyczaniem przez kilka zer

Teraz policzmy różnicę mas plecaków Niny i Filipa: **$4{,}35 - 3{,}875$**. Dopisujemy zero ($4{,}350 - 3{,}875$) i pożyczamy z kolejnych kolumn od prawej:

| działanie | jedności | , | dziesiąte | setne | tysięczne |
|---|---|---|---|---|---|
| po pożyczeniu | *3* | | *12* | *14* | *10* |
| pierwsza liczba | 4 | , | 3 | 5 | **0** |
| druga liczba (−) | 3 | , | 8 | 7 | 5 |
| **wynik** | **0** | **,** | **4** | **7** | **5** |

Sprawdźmy dodawaniem: $3{,}875 + 0{,}475 = 4{,}350$. Zgadza się co do grama! Plecak Niny jest cięższy o **$0{,}475\text{ kg}$** (czyli o $475\text{ g}$).

A co wtedy, gdy odejmujesz ułamek z częściami tysięcznymi od **liczby naturalnej**, na przykład **$6 - 2{,}345$**? Tu trzeba pożyczyć aż przez **trzy zera**!

```steps
title: 'Pożyczanie przez trzy zera: 6 − 2,345'
steps:
  - icon: 0️⃣
    text: 'W liczbie naturalnej niewidzialny przecinek stoi za cyfrą jedności. Dopisz trzy zera: **$6 = 6{,}000$**.'
  - icon: 🔄
    text: 'Z $6$ jedności zabieramy $1$ całość (zostaje **$5$** jedności) i rozmieniamy ją kolejno w dół: daje nam **$9$ dziesiątych**, **$9$ setnych** i **$10$ tysięcznych**! Sprawdź: $0{,}9 + 0{,}09 + 0{,}010 = 1{,}000$ – nic nie zginęło!'
  - icon: ➖
    text: 'Teraz każdą kolumnę odejmujesz bez wysiłku od prawej: $10 - 5 = \mathbf{5}$, $9 - 4 = \mathbf{5}$, $9 - 3 = \mathbf{6}$, $5 - 2 = \mathbf{3}$.'
  - icon: ✔️
    text: 'Wynik: **$3{,}655$**. Natychmiastowe sprawdzenie dodawaniem: $3{,}655 + 2{,}345 = 6{,}000$. Bezbłędnie!'
done: Zapamiętam!
```

```callout
kind: zapamietaj
title: Złota reguła rozmieniania jedynki przez zera
text: 'Gdy pożyczasz $1$ całość przez szereg zer ($6{,}000$), ostatnie zero zamienia się w **$10$**, a wszystkie zera po drodze zamieniają się w **$9$**! Bo $1 = 0{,}99 + 0{,}01$ (dla setnych) albo $1 = 0{,}999 + 0{,}001$ (dla tysięcznych).'
```

## Sprytne liczenie w pamięci

Nie do każdego działania trzeba rysować słupek. Zobacz trzy triki, które przyspieszają obliczenia jak rakieta:

```derivation
title: 'Sprytne liczenie w pamięci – pary całości i liczby prawie okrągłe'
parts:
  - label: 'Trik 1 – pary dające pełne całości'
    task: '1{,}35 + 4{,}8 + 2{,}65'
    idea: 'Połącz liczby, których części po przecinku dają razem pełną jedynkę: $0{,}35 + 0{,}65 = 1$.'
    steps:
      - eq: '(1{,}35 + 2{,}65) + 4{,}8'
        op: 'Liczymy nawias'
        why: 'Całości dają $1 + 2 = 3$, a części po przecinku dają $1$ – razem dokładnie $4$.'
      - eq: '4 + 4{,}8 = 8{,}8'
    final: '1{,}35 + 4{,}8 + 2{,}65 = 8{,}8'
  - label: 'Trik 2 – dodawanie liczby prawie okrągłej'
    task: '5{,}4 + 2{,}99'
    idea: 'Zamiast $2{,}99$ dodaj pełne $3$, a potem odejmij $0{,}01$ – bo $2{,}99 = 3 - 0{,}01$.'
    steps:
      - eq: '(5{,}4 + 3) - 0{,}01'
        op: 'Liczymy nawias i odejmujemy jedną setną'
        why: 'Piszemy $8{,}4$ jako $8{,}40$, żeby było z czego zabrać: $40$ setnych bez $1$ setnej to $39$ setnych.'
      - eq: '8{,}40 - 0{,}01 = 8{,}39'
    final: '5{,}4 + 2{,}99 = 8{,}39'
  - label: 'Trik 3 – odejmowanie liczby prawie okrągłej'
    task: '7{,}2 - 1{,}98'
    idea: 'Odejmij pełne $2$, a potem oddaj $0{,}02$ – bo odejmując $2$ zamiast $1{,}98$, zabieramy o dwie setne za dużo.'
    steps:
      - eq: '(7{,}2 - 2) + 0{,}02'
        op: 'Liczymy nawias i oddajemy dwie setne'
      - eq: '5{,}20 + 0{,}02 = 5{,}22'
    final: '7{,}2 - 1{,}98 = 5{,}22'
result: 'Pamiętaj też o skreślaniu zbędnych zer na końcu po przecinku: jeśli wyjdzie $2{,}450 + 1{,}550 = 4{,}000$, zapisz krótko **$4$**.'
```

```callout
kind: wskazowka
title: Pamiętaj o kolejności działań i nawiasach!
text: 'W wyrażeniach z ułamkami dziesiętnymi obowiązują te same zasady kolejności działań co w liczbach naturalnych: **najpierw nawiasy**, a przy samym dodawaniu i odejmowaniu liczymy **od lewej do prawej**.'
```

## Porównywanie różnicowe – o ile więcej, o ile mniej?

W zadaniach z życia często porównujemy dwa wyniki przez **odejmowanie** (to właśnie porównywanie różnicowe). Uważaj na kierunek zdania!

Przeczytaj uważnie dwa podobne zdania:
- *„Bartek rzucił piłeczką na odległość $24{,}5\text{ m}$, a Igor rzucił **o $1{,}75\text{ m}$ bliżej**.”* – Igor ma mniej, więc **odejmujemy**: $24{,}50 - 1{,}75 = 22{,}75\text{ m}$.
- *„Bartek rzucił na $24{,}5\text{ m}$ i było to **o $1{,}75\text{ m}$ bliżej niż** rzut Igora.”* – skoro Bartek miał bliżej, to Igor miał **dalej**! Tu **dodajemy**: $24{,}50 + 1{,}75 = 26{,}25\text{ m}$!

```callout
kind: uwaga
title: Zawsze sprawdź, kto ma więcej!
text: 'Nie szukaj w treści zadania słów „więcej = dodaj” albo „mniej = odejmij” na ślepo. Najpierw zadaj sobie pytanie: **szukana liczba ma być większa czy mniejsza od podanej?** Dopiero wtedy wybierz dodawanie lub odejmowanie!'
```

## Twoja kolej

```match
title: 'Sprytne rachunki w pamięci – połącz działanie z wynikiem'
pairs:
  - { left: '$1{,}35 + 2{,}65$', right: '$4$' }
  - { left: '$5{,}4 + 2{,}99$', right: '$8{,}39$' }
  - { left: '$7{,}2 - 1{,}98$', right: '$5{,}22$' }
  - { left: '$1 - 0{,}005$', right: '$0{,}995$' }
  - { left: '$0{,}8 + 0{,}25$', right: '$1{,}05$' }
```

```reveal
title: 'Zadanie 1 – działania pisemne i nawiasy'
prompt: 'Oblicz sposobem pisemnym: a) $12{,}48 + 3{,}725$, b) $9 - 4{,}625$, c) $15{,}2 - (3{,}85 + 2{,}475)$.'
hint: 'Wyrównaj każdą liczbę zerami do trzech miejsc po przecinku. W przykładzie c) najpierw policz sumę w nawiasie!'
parts:
  - label: 'a)'
    task: '12{,}48 + 3{,}725'
    idea: 'Dopisz zero do $12{,}48$, żeby obie liczby miały trzy miejsca po przecinku – wtedy wszystkie rzędy stoją dokładnie pod sobą.'
    steps:
      - eq: '12{,}480 + 3{,}725'
        op: 'Dodajemy kolumnami od prawej (od tysięcznych)'
    final: '12{,}48 + 3{,}725 = 16{,}205'
  - label: 'b)'
    task: '9 - 4{,}625'
    idea: 'Dopisz do $9$ przecinek i trzy zera: $9 = 9{,}000$. Potem odejmujemy kolumnami od prawej.'
    steps:
      - eq: '9{,}000 - 4{,}625'
        op: 'Rozmieniamy $1$ jedność i odejmujemy'
        why: 'Z $9$ jedności zostaje $8$, a trzy zera zamieniają się kolejno w $9$ dziesiątych, $9$ setnych i $10$ tysięcznych.'
    final: '9 - 4{,}625 = 4{,}375'
  - label: 'c)'
    task: '15{,}2 - (3{,}85 + 2{,}475)'
    idea: 'Najpierw policz sumę w nawiasie, potem odejmij ją od $15{,}2$. Dopisz zera, żeby tysięczne stały pod tysięcznymi.'
    steps:
      - eq: '3{,}850 + 2{,}475 = 6{,}325'
        op: 'Odejmujemy wynik nawiasu od $15{,}200$'
      - eq: '15{,}200 - 6{,}325 = 8{,}875'
    final: '15{,}2 - (3{,}85 + 2{,}475) = 8{,}875'
result: 'Sprawdzenie dodawaniem: b) $4{,}375 + 4{,}625 = 9{,}000$, c) $8{,}875 + 6{,}325 = 15{,}200$.'
```

```reveal
title: 'Zadanie 2 – zawody w skoku w dal'
prompt: 'Podczas zawodów szkolnych Hania skoczyła w dal na odległość $3{,}42\text{ m}$. Był to wynik o $0{,}285\text{ m}$ lepszy od wyniku Poli. Staś skoczył o $0{,}19\text{ m}$ dalej niż Hania. Ile skoczyła Pola, ile Staś i o ile dalej skoczył Staś od Poli?'
hint: 'Skoro wynik Hani był lepszy niż Poli, to Pola skoczyła bliżej niż Hania (odejmowanie!).'
parts:
  - label: 'a) Ile skoczyła Pola?'
    idea: 'Wynik Hani był lepszy, więc Pola skoczyła bliżej – od skoku Hani odejmujemy $0{,}285\text{ m}$.'
    final: '3{,}420\text{ m} - 0{,}285\text{ m} = 3{,}135\text{ m}'
  - label: 'b) Ile skoczył Staś?'
    idea: 'Staś skoczył dalej niż Hania, więc do jej wyniku dodajemy $0{,}19\text{ m}$.'
    final: '3{,}42\text{ m} + 0{,}19\text{ m} = 3{,}61\text{ m}'
  - label: 'c) O ile dalej skoczył Staś od Poli?'
    idea: 'Pytanie „o ile dalej?” to porównanie różnicowe – od wyniku Stasia odejmujemy wynik Poli.'
    final: '3{,}610\text{ m} - 3{,}135\text{ m} = 0{,}475\text{ m}'
result: 'Sprawdzenie: Pola skoczyła $0{,}285\text{ m}$ bliżej niż Hania, a Staś $0{,}190\text{ m}$ dalej – razem $0{,}285 + 0{,}190 = 0{,}475\text{ m}$. Zgadza się!'
```

```reveal
title: 'Zadanie 3 – zgrupuj i policz bez słupka'
prompt: 'Oblicz sprytnie w pamięci: $3{,}75 + 1{,}42 + 6{,}25 + 0{,}58$.'
hint: 'Połącz liczby tak, by części ułamkowe dopełniały się do pełnej jedynki.'
idea: 'Połącz liczby w pary, których części po przecinku dają pełną jedynkę: $0{,}75 + 0{,}25 = 1$ oraz $0{,}42 + 0{,}58 = 1$.'
steps:
  - eq: '3{,}75 + 1{,}42 + 6{,}25 + 0{,}58'
    op: 'Przestawiamy składniki i łączymy je w pary'
    why: 'Przy dodawaniu wolno zamieniać kolejność składników – suma się nie zmieni.'
  - eq: '(3{,}75 + 6{,}25) + (1{,}42 + 0{,}58)'
    op: 'Liczymy obie pary'
  - eq: '10 + 2 = 12'
final: '3{,}75 + 1{,}42 + 6{,}25 + 0{,}58 = 12'
```

## Sprawdź się

```quiz
title: 'Dodawanie i odejmowanie – pięć pytań'
questions:
  - question: 'Ile wynosi suma $2{,}7 + 0{,}345$?'
    options:
      - text: '$3{,}045$'
        correct: true
      - text: '$2{,}352$'
        feedback: 'Ustaw przecinek pod przecinkiem i dopisz zera: $2{,}700 + 0{,}345$.'
      - text: '$2{,}1045$'
      - text: '$3{,}45$'
    explanation: '$2{,}700 + 0{,}345 = 3{,}045$, bo $7$ dziesiątych plus $3$ dziesiąte daje $1$ pełną całość.'
  - question: 'Ile wynosi różnica $5 - 1{,}245$?'
    options:
      - text: '$3{,}755$'
        correct: true
      - text: '$4{,}245$'
        feedback: 'Sprawdź dodawaniem: $4{,}245 + 1{,}245 = 5{,}490$, a miało wyjść $5$!'
      - text: '$3{,}855$'
        feedback: 'Po pożyczeniu przez zera z dziesiątych i setnych zostają dziewiątki: $9 - 2 = 7$, $9 - 4 = 5$, $10 - 5 = 5$.'
      - text: '$4{,}755$'
        feedback: 'Po pożyczeniu jednej całości z $5$ zostają $4$ jedności, a $4 - 1 = 3$.'
    explanation: '$5{,}000 - 1{,}245 = 3{,}755$. Sprawdzenie: $3{,}755 + 1{,}245 = 5{,}000$.'
  - question: 'O ile liczba $4{,}1$ jest większa od liczby $2{,}86$?'
    options:
      - text: '$1{,}24$'
        correct: true
      - text: '$1{,}34$'
        feedback: 'Pamiętaj o zmniejszeniu jedynki w dziesiątych po pożyczeniu do setnych: $4{,}10 - 2{,}86 = 1{,}24$.'
      - text: '$2{,}24$'
      - text: '$1{,}76$'
    explanation: 'Aby sprawdzić, o ile jedna liczba jest większa, odejmujemy: $4{,}10 - 2{,}86 = 1{,}24$.'
  - question: 'Kacper przebiegł $2{,}45\text{ km}$. Był to dystans o $0{,}65\text{ km}$ krótszy niż dystans Mai. Ile kilometrów przebiegła Maja?'
    options:
      - text: '$3{,}1\text{ km}$'
        correct: true
      - text: '$1{,}8\text{ km}$'
        feedback: 'Przeczytaj uważnie! Dystans Kacpra był krótszy niż Mai, więc Maja przebiegła **więcej** niż $2{,}45\text{ km}$!'
      - text: '$3{,}05\text{ km}$'
      - text: '$2{,}1\text{ km}$'
    explanation: |
      Maja przebiegła więcej niż Kacper, więc dodajemy oba dystanse:

      $$
      2{,}45 + 0{,}65 = 3{,}10
      $$

      Skreślamy zbędne zero na końcu po przecinku:

      $$
      3{,}10\text{ km} = 3{,}1\text{ km}
      $$
  - question: 'Zaznacz wszystkie działania, których wynik jest równy **$10$**.'
    multiple: true
    options:
      - text: '$6{,}375 + 3{,}625$'
        correct: true
      - text: '$12{,}4 - 2{,}4$'
        correct: true
      - text: '$4{,}55 + 2{,}8 + 2{,}65$'
        correct: true
      - text: '$8{,}9 + 1{,}01$'
        feedback: '$8{,}90 + 1{,}01 = 9{,}91$ – brakuje jeszcze $0{,}09$ do dziesiątki.'
      - text: '$15 - 5{,}01$'
        feedback: '$15{,}00 - 5{,}01 = 9{,}99$.'
```

## Podsumowanie

- W dodawaniu i odejmowaniu pisemnym zawsze zapisujemy **przecinek pod przecinkiem** i **dopisujemy zera na końcu**, żeby wszystkie rzędy stały w równych kolumnach.
- Gdy odejmujemy ułamek dziesiętny od liczby naturalnej (np. $6 - 2{,}345$), dopisujemy przecinek i zera ($6{,}000$) i rozmieniamy jedność tak, że po drodze pojawiają się dziewiątki, a na końcu dziesiątka.
- Warto korzystać z szybkich trików pamięciowych: łączenia par dopełniających się do całości oraz dodawania lub odejmowania liczb bliskich pełnym jednościom.
- W porównywaniu różnicowym zawsze najpierw ustal, czy szukana wielkość jest większa, czy mniejsza od danej, a wynik odejmowania sprawdzaj dodawaniem.
