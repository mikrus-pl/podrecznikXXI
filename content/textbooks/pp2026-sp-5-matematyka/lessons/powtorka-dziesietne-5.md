---
title: 'Powtórka i sprawdzian: ułamki dziesiętne'
kind: powtorka
requirements: ["kl4-6.1.22", "kl4-6.1.23", "kl4-6.1.25", "kl4-6.1.28.a", "kl4-6.1.28.b"]
minutes: 45
status: szkic
goals:
  - utrwalisz wszystkie cztery działania na ułamkach dziesiętnych oraz potęgowanie,
  - powtórzysz zamianę ułamków zwykłych i dziesiętnych, ułamki okresowe i test czynników 2 i 5,
  - sprawdzisz umiejętność zaokrąglania, szacowania, obliczania cen jednostkowych i wymiany walut,
  - rozwiążesz próbny sprawdzian z zadaniami zamkniętymi i otwartymi.
keywords: [powtórka, sprawdzian, ułamki dziesiętne, mnożenie, dzielenie, ułamki okresowe, zaokrąglanie, zakupy]
---

## Mapa rozdziału

Sprawdź w siedmiu krótkich przystankach, jak połączyły się wszystkie umiejętności z tego rozdziału!

```steps
title: 'Siedem filarów rozdziału o ułamkach dziesiętnych'
steps:
  - icon: 📏
    text: '**Tysięczne, oś i jednostki**: trzecie miejsce po przecinku to tysięczne ($\frac{1}{1000}$). Przy porównywaniu wyrównujemy zera ($0{,}4 = 0{,}400 > 0{,}399$), a dla jednostek z przelicznikiem $1000$ ($\text{km}/\text{m}$, $\text{kg}/\text{g}$, $\text{t}/\text{kg}$) rezerwujemy **3 miejsca po przecinku**.'
  - icon: ➕
    text: '**Dodawanie i odejmowanie**: w słupku zawsze **przecinek pod przecinkiem** i dopisane zera pomocnicze ($6{,}000 - 2{,}345 = 3{,}655$). W porównywaniu różnicowym najpierw ustal, kto ma więcej!'
  - icon: 🚀
    text: '**Mnożenie i dzielenie przez 10, 100 i 1000**: mnożenie przesuwa przecinek w **prawo** (liczba rośnie), a dzielenie w **lewo** (liczba maleje) o tyle miejsc, ile jest zer. Brakujące cyfry uzupełniamy zerami.'
  - icon: ✖️
    text: '**Mnożenie i potęgowanie**: mnożymy bez przecinków, a w wyniku oddzielamy tyle cyfr od prawej, ile jest **łącznie w obu czynnikach** ($0{,}4 \cdot 0{,}5 = 0{,}20$, czyli $0{,}2$). Przy potęgach: $0{,}3^2 = 0{,}09$, $0{,}2^3 = 0{,}008$.'
  - icon: ➗
    text: '**Dzielenie**: w dzieleniu przez liczbę naturalną stawiamy przecinek w chwili przekroczenia go w dzielnej i dopisujemy zera, gdy zostaje reszta. Dzieląc przez ułamek dziesiętny, przesuwamy przecinek o **tyle samo miejsc w prawo w obu liczbach**, aż dzielnik stanie się liczbą naturalną ($4{,}5 : 0{,}5$ zamieniamy na $45 : 5 = 9$).'
  - icon: 🔁
    text: '**Zamiana ułamków i okresy**: dzielenie licznika przez mianownik daje rozwinięcie skończone (gdy mianownik ułamka **nieskracalnego** ma w rozkładzie wyłącznie czynniki $2$ i $5$) albo nieskończone okresowe ($\frac{1}{3} = 0{,}(3)$, $\frac{5}{6} = 0{,}8(3)$).'
  - icon: 🛒
    text: '**Zaokrąglanie, zakupy i waluty**: przy zaokrąglaniu patrzymy na jedną cyfrę po prawej ($0$–$4$ w dół, $5$–$9$ w górę). Oferty porównujemy **ceną za $1\text{ kg}$ lub $1\text{ l}$**, a przy walutach mnożymy (obca $\to$ zł) albo dzielimy (zł $\to$ obca).'
done: Zaczynamy powtórkę!
```

Prawie każda pułapka z tego rozdziału to źle postawiony przecinek. Przypomnij sobie, jak cyfry wędrują po rzędach – na liczbach z dzisiejszego mini-sprawdzianu.

```scene
model: matematyka/pas-rzedow
title: 'Przypomnij sobie w obrazie: przecinek stoi, cyfry jadą'
caption: Przejdź przewodnik, a potem wybierz rodzaj rachunku i przesuwaj cyfry. Niebieskie zera trzeba dopisać, przekreślone są zbędne.
height: 440
params: { tryb: przesun, liczba: 6.4, ruch: 0, para: '3.6:0.09', przesun: 0 }
controls:
  - id: tryb
    label: Rachunek
    type: choice
    value: przesun
    options: [{ value: przesun, label: '· 10, : 100…' }, { value: dzielenie, label: dzielenie przez ułamek }]
  - id: ruch
    label: 'Działanie (· 10, : 100…)'
    type: choice
    value: 0
    options:
      - { value: 0, label: start }
      - { value: 1, label: '· 10' }
      - { value: 2, label: '· 100' }
      - { value: 3, label: '· 1000' }
      - { value: -1, label: ': 10' }
      - { value: -2, label: ': 100' }
      - { value: -3, label: ': 1000' }
  - { id: przesun, label: 'Dzielenie: o ile miejsc przesuwamy obie liczby', type: slider, min: 0, max: 3, step: 1, value: 0 }
steps:
  - title: Liczba na pasie
    text: 'Liczba $6{,}4$: szóstka stoi w rzędzie jedności, czwórka w rzędzie dziesiątych.'
    state: { tryb: przesun, liczba: 6.4, ruch: 0, przesun: 0 }
  - title: 'Dzielenie przez 100'
    text: '$6{,}4 : 100$ – cyfry jadą o $2$ miejsca w prawo, a puste miejsca wypełniają zera: $0{,}064$.'
    state: { tryb: przesun, liczba: 6.4, ruch: -2, przesun: 0 }
  - title: 'Mnożenie przez 1000'
    text: '$0{,}45 \cdot 1000$ – cyfry jadą o $3$ miejsca w lewo. Jedno zero dopisujemy: $450$.'
    state: { tryb: przesun, liczba: 0.45, ruch: 3, przesun: 0 }
  - title: Dzielnik z przecinkiem
    text: '$3{,}6 : 0{,}09$ – dzielnik ma dwie cyfry po przecinku. Przesuwamy **obie** liczby razem, a iloraz się nie zmienia.'
    state: { tryb: dzielenie, para: '3.6:0.09', przesun: 0, ruch: 0 }
  - title: 'Pułapka: o dwa miejsca, nie o jedno'
    text: 'Po jednym przesunięciu wciąż jest $36 : 0{,}9$. Dopiero po dwóch: $360 : 9 = 40$ (a nie $4$).'
    state: { tryb: dzielenie, para: '3.6:0.09', przesun: 2, ruch: 0 }
parts:
  - id: kolumny
    name: Kolumny rzędów
    text: 'Każda kolumna na lewo jest $10$ razy większa od sąsiadki po prawej.'
  - id: przecinek
    name: Przecinek
    text: 'Stoi w miejscu – to cyfry przesuwają się w lewo (mnożenie) albo w prawo (dzielenie).'
  - id: pas
    name: Pas z cyframi
    text: 'Przesuwa się o tyle miejsc, ile zer ma $10$, $100$ albo $1000$.'
  - id: zera
    name: Dopisane zera
    text: 'Wypełniają puste miejsca między cyframi a przecinkiem.'
  - id: zapis
    name: Zapis rachunku
    text: 'Ten sam ruch zapisany liczbami.'
```

## Fiszki – zasady i najczęstsze pułapki

Kliknij kartę, żeby sprawdzić swoją odpowiedź i odświeżyć najważniejsze triki przed sprawdzianem.

```flashcards
title: 'Osiem fiszek na piątkę ze sprawdzianu'
cards:
  - front: 'Pułapka z jednostkami: 2 km 40 m'
    back: 'To **$2{,}04\text{ km}$** ($2{,}040\text{ km}$), a NIE $2{,}4\text{ km}$! W kilometrze jest $1000\text{ m}$, więc rezerwujemy trzy miejsca po przecinku.'
  - front: 'Odejmowanie: 5 − 1,375'
    back: 'Dopisz przecinek i trzy zera: $5{,}000 - 1{,}375 = \mathbf{3{,}625}$. Zawsze sprawdź dodawaniem!'
  - front: 'Pułapka: 0,8 · 10 = ?'
    back: '**$8$** (a NIE $0{,}80$!). Mnożąc przez $10$, przesuwamy przecinek o 1 miejsce w prawo.'
  - front: 'Ile to 0,3² oraz 0,2³?'
    back: '$0{,}3^2 = 0{,}3 \cdot 0{,}3 = \mathbf{0{,}09}$ (2 cyfry po przecinku), a $0{,}2^3 = 0{,}2 \cdot 0{,}2 \cdot 0{,}2 = \mathbf{0{,}008}$ (3 cyfry po przecinku).'
  - front: 'Dlaczego 4,5 : 0,5 = 45 : 5?'
    back: 'Bo rozszerzamy ułamek $\frac{4{,}5}{0{,}5}$ przez $10$: mnożenie dzielnej i dzielnika przez tę samą liczbę nie zmienia wyniku dzielenia!'
  - front: 'Kiedy ułamek zwykły ma skończony zapis dziesiętny?'
    back: 'Najpierw go **skróć**! Jeśli w rozkładzie mianownika ułamka nieskracalnego na czynniki pierwsze są wyłącznie **$2$** i **$5$**, zapis jest skończony.'
  - front: 'Zaokrąglenie 2,96 do części dziesiątych'
    back: '**$3{,}0$**! Po dziewiątce stoi $6 \ge 5$, więc $9 + 1 = 10$ przenosi się na jedności.'
  - front: 'Jak porównać dwie paczki o różnej wadze w sklepie?'
    back: 'Policz **cenę za $1\text{ kg}$** (podziel cenę przez masę w kilogramach) – tańsza jest paczka z niższą ceną jednostkową!'
```

## Szybka rozgrzewka – połącz pary

```match
title: 'Połącz równe wartości z całego rozdziału'
pairs:
  - { left: '$2\text{ km } 40\text{ m}$', right: '$2{,}04\text{ km}$' }
  - { left: '$0{,}45 \cdot 1000$', right: '$450$' }
  - { left: '$0{,}3^2$', right: '$0{,}09$' }
  - { left: '$4{,}5 : 0{,}5$', right: '$9$' }
  - { left: '$\frac{3}{8}$', right: '$0{,}375$' }
  - { left: '$\frac{5}{6}$', right: '$0{,}8(3)$' }
```

## Jak skorzystać z mini-sprawdzianu?

Poniżej czeka próbny sprawdzian z całego rozdziału: **8 pytań testowych** oraz **3 zadania otwarte** do rozwiązania w zeszycie. Przygotuj czystą kartkę i ołówek, policz wszystko samodzielnie (bez kalkulatora!), a dopiero potem odsłoń wzorcowe rozwiązania i sprawdź krok po kroku swoje rachunki.

## Część 1: Test wyboru

```quiz
title: 'Mini-sprawdzian – osiem pytań przekrojowych'
questions:
  - question: 'Ile kilogramów waży paczka o masie $3\text{ kg } 25\text{ g}$?'
    options:
      - text: '$3{,}025\text{ kg}$'
        correct: true
      - text: '$3{,}25\text{ kg}$'
        feedback: '$3{,}25\text{ kg}$ to $3{,}250\text{ kg}$, czyli $3\text{ kg } 250\text{ g}$!'
      - text: '$3{,}0025\text{ kg}$'
      - text: '$30{,}25\text{ kg}$'
    explanation: '$1\text{ kg} = 1000\text{ g}$, więc gramy zajmują trzy miejsca po przecinku: $3\text{ kg } 25\text{ g} = 3{,}025\text{ kg}$.'
  - question: 'Ile wynosi różnica $8 - 3{,}425$?'
    options:
      - text: '$4{,}575$'
        correct: true
      - text: '$5{,}575$'
        feedback: 'Po rozmienieniu jednej całości z $8$ zostaje $7$, a $7 - 3 = 4$, nie $5$!'
      - text: '$5{,}425$'
        feedback: 'Sprawdź dodawaniem: $5{,}425 + 3{,}425 = 8{,}850$, a powinno wyjść $8{,}000$.'
      - text: '$4{,}675$'
    explanation: |
      Dopisujemy trzy zera po przecinku i odejmujemy:

      $$
      8{,}000 - 3{,}425 = 4{,}575
      $$

      Sprawdzenie dodawaniem:

      $$
      4{,}575 + 3{,}425 = 8{,}000
      $$
  - question: 'Ile wynosi wynik działania $6{,}4 : 100$?'
    options:
      - text: '$0{,}064$'
        correct: true
      - text: '$0{,}64$'
        feedback: '$0{,}64$ to wynik dzielenia przez $10$, a my dzielimy przez $100$ (2 miejsca w lewo).'
      - text: '$640$'
        feedback: 'Dzielenie zmniejsza liczbę – przesuwamy przecinek w lewo!'
      - text: '$0{,}0064$'
    explanation: 'Przesuwamy przecinek o 2 miejsca w lewo, dopisując zera: $006{,}4 \to 0{,}064$.'
  - question: 'Ile wynosi iloczyn $0{,}25 \cdot 0{,}6$?'
    options:
      - text: '$0{,}15$'
        correct: true
      - text: '$1{,}5$'
        feedback: 'Policz łączną liczbę cyfr po przecinku: $2 + 1 = 3$! Z liczby $150$ oddzielamy 3 cyfry i dostajemy $0{,}150$, czyli $0{,}15$.'
      - text: '$0{,}015$'
        feedback: 'Nie skreślaj zera z $150$ przed postawieniem przecinka!'
      - text: '$0{,}85$'
    explanation: |
      Najpierw mnożymy bez przecinków:

      $$
      25 \cdot 6 = 150
      $$

      Oddzielamy $2 + 1 = 3$ cyfry od prawej i pomijamy końcowe zero:

      $$
      0{,}150 = 0{,}15
      $$
  - question: 'Ile wynosi wynik dzielenia $3{,}6 : 0{,}09$?'
    options:
      - text: '$40$'
        correct: true
      - text: '$4$'
        feedback: 'Dzielnik $0{,}09$ ma 2 cyfry po przecinku, więc mnożymy obie liczby przez $100$: $360 : 9 = 40$!'
      - text: '$0{,}4$'
      - text: '$400$'
    explanation: |
      Przesuwamy przecinek o $2$ miejsca w prawo w obu liczbach:

      $$
      3{,}6 : 0{,}09 = 360 : 9
      $$

      Dzielimy liczby naturalne:

      $$
      360 : 9 = 40
      $$
  - question: 'Który z poniższych ułamków ma rozwinięcie dziesiętne **nieskończone okresowe**?'
    options:
      - text: '$\frac{7}{12}$'
        correct: true
      - text: '$\frac{3}{12}$'
        feedback: 'Najpierw skróć! Po skróceniu przez $3$ dostajesz $\frac{1}{4}$, czyli $0{,}25$ (skończone!).'
      - text: '$\frac{11}{20}$'
        feedback: '$20 = 2 \cdot 2 \cdot 5$ (tylko dwójki i piątki): $\frac{11}{20} = 0{,}55$.'
      - text: '$\frac{5}{8}$'
        feedback: '$8 = 2 \cdot 2 \cdot 2$: $\frac{5}{8} = 0{,}625$.'
    explanation: 'Ułamek $\frac{7}{12}$ jest nieskracalny, a $12 = 2 \cdot 2 \cdot 3$ zawiera czynnik pierwszy $3$, więc ma rozwinięcie okresowe ($0{,}58(3)$).'
  - question: 'Ile wynosi zaokrąglenie liczby $4{,}954$ do **części dziesiątych**?'
    options:
      - text: '$5{,}0$'
        correct: true
      - text: '$4{,}9$'
        feedback: 'Po dziewiątce stoi piątka ($5 \ge 5$), więc zaokrąglamy w górę!'
      - text: '$4{,}95$'
        feedback: '$4{,}95$ to zaokrąglenie do części setnych, a nie dziesiątych.'
      - text: '$4{,}0$'
    explanation: 'W liczbie $4{,}\underline{9}54$ po dziewiątce stoi $5$, więc zaokrąglamy w górę: $4{,}954 \approx 5{,}0$.'
  - question: 'Zaznacz wszystkie zdania **prawdziwe**.'
    multiple: true
    options:
      - text: '$0{,}4^2 = 0{,}16$'
        correct: true
      - text: '$0{,}(6) > 0{,}66$'
        correct: true
      - text: 'Paczka $250\text{ g}$ kawy za $11\text{ zł}$ ma cenę jednostkową $44\text{ zł/kg}$.'
        correct: true
      - text: 'Przy kursie $1\text{ EUR} = 4{,}30\text{ zł}$ za $10\text{ EUR}$ zapłacimy $4{,}30\text{ zł}$.'
        feedback: 'Za $10\text{ EUR}$ zapłacimy $10 \cdot 4{,}30 = 43\text{ zł}$!'
      - text: '$5 : 0{,}5 = 2{,}5$'
        feedback: 'Przesuwamy przecinek o $1$ miejsce w prawo: $50 : 5 = 10$! Dzielenie przez $0{,}5$ podwaja liczbę.'
```

## Część 2: Zadania otwarte

Rozwiąż poniższe trzy zadania w zeszycie, zapisując kolejne kroki obliczeń. Dopiero potem sprawdź wzorcowe rozwiązania!

```reveal
title: 'Zadanie otwarte 1 – kolejność działań i potęgi'
prompt: 'Oblicz wartość wyrażenia, zapisując kolejne kroki: $(5 - 1{,}85) \cdot 0{,}4 + 0{,}3^2$.'
hint: 'Najpierw policz różnicę w nawiasie oraz potęgę $0{,}3^2$, potem wykonaj mnożenie, a na samym końcu dodawanie.'
steps:
  - label: 'Krok 1 – Odejmowanie w nawiasie'
    text: 'Dopisujemy przecinek i dwa zera do liczby $5$, aby wyrównać cyfry po przecinku.'
    eq: '5{,}00 - 1{,}85 = 3{,}15'
    op: 'Obliczamy potęgę $0{,}3^2$'
    why: 'Zgodnie z kolejnością działań po nawiasach wykonujemy potęgowanie.'
  - label: 'Krok 2 – Potęga'
    text: 'Mnożymy $3 \cdot 3 = 9$ i oddzielamy $1 + 1 = 2$ cyfry po przecinku.'
    eq: '0{,}3^2 = 0{,}09'
    op: 'Mnożymy wynik nawiasu przez $0{,}4$'
    why: 'Mnożenie wykonujemy przed dodawaniem. Najpierw liczymy bez przecinków: $315 \cdot 4 = 1260$.'
  - label: 'Krok 3 – Mnożenie ułamków dziesiętnych'
    text: 'W iloczynie $1260$ oddzielamy $2 + 1 = 3$ cyfry od prawej i pomijamy końcowe zero ($1{,}260$).'
    eq: '3{,}15 \cdot 0{,}4 = 1{,}26'
    op: 'Dodajemy oba otrzymane wyniki'
    why: 'Na samym końcu wykonujemy dodawanie, pilnując przecinka pod przecinkiem.'
  - label: 'Krok 4 – Dodawanie końcowe'
    eq: '1{,}26 + 0{,}09 = 1{,}35'
result: 'Wartość wyrażenia wynosi **$1{,}35$**. (Punktacja kontrolna: jeśli masz $1{,}35$ i wszystkie 4 kroki – pełne $100\%$!)'
```

```reveal
title: 'Zadanie otwarte 2 – tajemnica mianowników i 15. cyfra po przecinku'
prompt: 'Dane są trzy ułamki zwykłe: $\frac{7}{20}$, $\frac{9}{15}$ oraz $\frac{5}{12}$. 1) Bez dzielenia wskaż, które z nich mają skończone rozwinięcie dziesiętne, a który okresowe (uzasadnij!). 2) Zamień wszystkie trzy ułamki na dziesiętne. 3) Podaj **15. cyfrę po przecinku** w rozwinięciu ułamka okresowego.'
hint: 'Pamiętaj, żeby najpierw sprawdzić, czy któryś z ułamków da się skrócić! Potem rozłóż mianowniki ułamków nieskracalnych na czynniki pierwsze.'
steps:
  - label: 'Podpunkt 1 – Test mianownika dla $\frac{7}{20}$'
    text: 'Ułamek jest nieskracalny. W rozkładzie mianownika występują wyłącznie czynniki $2$ i $5$, więc rozwinięcie jest **skończone**.'
    eq: '20 = 2 \cdot 2 \cdot 5'
    op: 'Sprawdzamy ułamek $\frac{9}{15}$ – najpierw go skracamy'
    why: 'Test czynników pierwszych stosujemy zawsze dopiero po skróceniu ułamka.'
  - label: 'Podpunkt 1 – Skrócenie i test dla $\frac{9}{15}$'
    text: 'Skracamy licznik i mianownik przez $3$. W mianowniku zostaje tylko czynnik $5$, więc rozwinięcie jest **skończone**.'
    eq: '\frac{9}{15} = \frac{3}{5}'
    op: 'Sprawdzamy mianownik ułamka $\frac{5}{12}$'
    why: 'Ułamek $\frac{5}{12}$ jest nieskracalny, więc rozkładamy $12$ na czynniki pierwsze.'
  - label: 'Podpunkt 1 – Test mianownika dla $\frac{5}{12}$'
    text: 'W rozkładzie pojawia się czynnik $3$ (różny od $2$ i $5$), więc rozwinięcie jest **nieskończone okresowe**.'
    eq: '12 = 2 \cdot 2 \cdot 3'
    op: 'Rozszerzamy ułamki o skończonym rozwinięciu do mianownika $100$ lub $10$'
    why: 'Ułamki o mianownikach $10$ i $100$ od razu zapisujemy w postaci dziesiętnej.'
  - label: 'Podpunkt 2 – Zamiana $\frac{7}{20}$ na dziesiętny'
    text: 'Rozszerzamy przez $5$ ($\frac{35}{100}$).'
    eq: '\frac{7}{20} = 0{,}35'
    op: 'Zamieniamy skrócony ułamek $\frac{3}{5}$ na dziesiętny'
    why: 'Rozszerzamy przez $2$ do mianownika $10$, czyli $\frac{6}{10}$.'
  - label: 'Podpunkt 2 – Zamiana $\frac{9}{15}$ na dziesiętny'
    eq: '\frac{9}{15} = 0{,}6'
    op: 'Dzielimy $5 : 12$, aby zapisać ułamek okresowy'
    why: 'Dzielenie licznika przez mianownik daje kolejne cyfry po przecinku: $0{,}41666\ldots$'
  - label: 'Podpunkt 2 – Zamiana $\frac{5}{12}$ na dziesiętny'
    eq: '\frac{5}{12} = 0{,}41(6)'
    op: 'Odczytujemy 15. cyfrę po przecinku w liczbie $0{,}41(6)$'
    why: 'Po dwóch początkowych cyfrach ($4$ i $1$) od trzeciego miejsca bez końca powtarza się już wyłącznie szóstka.'
  - label: 'Podpunkt 3 – 15. cyfra po przecinku'
    text: 'Pierwsza cyfra po przecinku to $4$, druga to $1$, a każda kolejna (w tym piętnasta) to **$6$**.'
result: '1) Skończone: $\frac{7}{20}$ i $\frac{9}{15}$; okresowe: $\frac{5}{12}$. 2) $\frac{7}{20} = 0{,}35$, $\frac{9}{15} = 0{,}6$, $\frac{5}{12} = 0{,}41(6)$. 3) 15. cyfrą po przecinku jest **$6$**.'
```

```reveal
title: 'Zadanie otwarte 3 – porównanie ofert i wymiana walut'
prompt: 'Lena porównuje dwa opakowania migdałów: paczkę $250\text{ g}$ za $11{,}50\text{ zł}$ oraz paczkę $400\text{ g}$ za $17{,}20\text{ zł}$. 1) Która oferta jest tańsza w przeliczeniu na $1\text{ kg}$ i o ile złotych? 2) Ile złotych zapłaci Lena za $1{,}5\text{ kg}$ migdałów z tańszej oferty? 3) Ile to będzie euro przy kursie $1\text{ EUR} = 4{,}30\text{ zł}$?'
hint: 'Zamień gramy na kilogramy ($0{,}25\text{ kg}$ i $0{,}4\text{ kg}$) i podziel cenę każdej paczki przez jej masę w kilogramach.'
steps:
  - label: 'Podpunkt 1 – Cena $1\text{ kg}$ w pierwszej ofercie ($250\text{ g} = 0{,}25\text{ kg}$)'
    eq: '11{,}50 : 0{,}25'
    op: 'Przesuwamy przecinek o $2$ miejsca w prawo w obu liczbach'
    why: 'Dzielnik $0{,}25$ ma dwie cyfry po przecinku, więc mnożymy obie liczby przez $100$, aby dzielić przez $25$.'
  - label: 'Podpunkt 1 – Wynik dla pierwszej oferty'
    eq: '1150 : 25 = 46\text{ zł/kg}'
    op: 'Obliczamy cenę za $1\text{ kg}$ w drugiej ofercie ($400\text{ g} = 0{,}4\text{ kg}$)'
    why: 'Aby uczciwie porównać paczki różnej wielkości, liczymy cenę tej samej masy ($1\text{ kg}$).'
  - label: 'Podpunkt 1 – Cena $1\text{ kg}$ w drugiej ofercie'
    text: 'Przesuwamy przecinek o $1$ miejsce w prawo ($17{,}20 : 0{,}4$ zamieniamy na $172 : 4$).'
    eq: '172 : 4 = 43\text{ zł/kg}'
    op: 'Odejmujemy niższą cenę jednostkową od wyższej'
    why: 'Różnica pokaże, ile złotych Lena zaoszczędzi na każdym kilogramie.'
  - label: 'Podpunkt 1 – Porównanie ofert'
    eq: '46\text{ zł} - 43\text{ zł} = 3\text{ zł}'
    note: 'Tańsza jest paczka $400\text{ g}$ – o $3\text{ zł}$ na każdym kilogramie.'
    op: 'Mnożymy niższą cenę jednostkową przez $1{,}5\text{ kg}$'
    why: 'Skoro $1\text{ kg}$ kosztuje $43\text{ zł}$, to $1{,}5\text{ kg}$ kosztuje $1{,}5$ razy tyle.'
  - label: 'Podpunkt 2 – Koszt $1{,}5\text{ kg}$ migdałów'
    eq: '43 \cdot 1{,}5 = 64{,}50\text{ zł}'
    op: 'Dzielimy kwotę w złotych przez kurs euro ($4{,}30\text{ zł}$)'
    why: 'Zamieniając złotówki na euro, dzielimy przez kurs i przesuwamy przecinek o $1$ miejsce w prawo ($64{,}50 : 4{,}30$ to $645 : 43$).'
  - label: 'Podpunkt 3 – Przeliczenie na euro'
    eq: '645 : 43 = 15\text{ EUR}'
result: '1) Tańsza jest **paczka $400\text{ g}$** – o **$3\text{ zł}$** na każdym kilogramie ($43\text{ zł/kg}$ zamiast $46\text{ zł/kg}$). 2) Za $1{,}5\text{ kg}$ Lena zapłaci **$64{,}50\text{ zł}$**. 3) To dokładnie **$15\text{ EUR}$**.'
```

## Co warto powtórzyć przed klasówką?

- Jeśli trudność sprawiło odejmowanie od liczby całkowitej lub zamiana kilometrów i kilogramów, wróć do **lekcji 1 i 2** i poćwicz dopisywanie zer pomocniczych.
- Jeśli pomylono miejsce przecinka w mnożeniu, potęgowaniu lub dzieleniu, przypomnij sobie **lekcje 3, 4 i 5** – zawsze sprawdzaj wynik szacowaniem lub działaniem odwrotnym!
- Jeśli pułapką okazało się skracanie przed testem czynników $2$ i $5$ albo zaokrąglanie dziewiątki ($4{,}954 \approx 5{,}0$), przejrzyj jeszcze raz **lekcje 6 i 7** i rozwiąż ponownie fiszki.
- Pamiętaj: spokojne sprawdzenie wyniku zdrowym rozsądkiem przed oddaniem kartki ratuje przed większością drobnych pomyłek!
