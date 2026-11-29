---
title: 'Mnożenie i potęgowanie ułamków dziesiętnych'
requirements: ["kl4-6.1.28.a", "kl4-6.1.29"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, dlaczego w iloczynie ułamków dziesiętnych sumujemy liczby cyfr po przecinku,
  - pomnożysz ułamki dziesiętne w pamięci i sposobem pisemnym,
  - oszacujesz rząd wielkości wyniku, by od razu wyłapać błąd w miejscu przecinka,
  - obliczysz kwadraty i sześciany prostych ułamków dziesiętnych.
keywords: [mnożenie ułamków dziesiętnych, sposób pisemny, miejsca po przecinku, szacowanie iloczynu, potęgowanie ułamków dziesiętnych]
---

## Truskawki na targu i mata na balkonie

Igor i Hania kupują na sobotnim targu **$2{,}4\text{ kg}$** truskawek po **$12{,}50\text{ zł}$** za kilogram. Ile zapłacą? A po powrocie do domu układają na balkonie małą kwadratową mozaikę z kolorowych płytek – prostokąt o wymiarach **$0{,}4\text{ m}$** na **$0{,}3\text{ m}$**. Jakie pole ma ta mozaika?

W obu sytuacjach musimy **pomnożyć dwa ułamki dziesiętne**. Zanim poznasz szybki algorytm pisemny, sprawdźmy, *dlaczego* działa zasada zliczania cyfr po przecinku!

## Dlaczego 0,4 · 0,3 daje 0,12, a NIE 1,2?

Wiele osób w pierwszej chwili zgaduje, że $0{,}4 \cdot 0{,}3$ to $1{,}2$. Ale zatrzymaj się na sekundę! Przecież $0{,}4$ to mniej niż połowa jedynki, a $0{,}3$ to nawet mniej niż jedna trzecia. Czy część mniejsza od połowy, wzięta trzy dziesiąte raza, może dać wynik większy od całej jedynki?!

```scene
model: matematyka/siatka-dziesietnych
title: 'Mozaika na kratkach: 0,4 · 0,3'
caption: Kwadrat 1 m × 1 m pocięty na 100 kratek. Przeciągnij zielony róg albo przesuń suwaki – niebieski bok to pierwszy czynnik, fioletowy – drugi.
height: 460
params: { a: 0.4, b: 0.3, etap: 3, amax: 1, bmax: 1 }
controls:
  - { id: a, label: Pierwszy czynnik, type: slider, min: 0.1, max: 2, step: 0.1, value: 0.4 }
  - { id: b, label: Drugi czynnik, type: slider, min: 0.1, max: 2, step: 0.1, value: 0.3 }
steps:
  - title: 0,4 to 4 paski z 10
    text: 'Cały kwadrat to $1\text{ m}^2$. Bok $0{,}4\text{ m}$ zajmuje $4$ z $10$ pasków – to **4 dziesiąte** szerokości.'
    focus: pierwszy
    state: { a: 0.4, b: 0.3, etap: 1, amax: 1, bmax: 1 }
  - title: 0,3 to 3 paski w poprzek
    text: 'Drugi bok, $0{,}3\text{ m}$, to $3$ z $10$ pasków poziomych. Mozaika to część wspólna obu pasów.'
    focus: drugi
    state: { a: 0.4, b: 0.3, etap: 2, amax: 1, bmax: 1 }
  - title: 12 kratek ze 100
    text: 'W części wspólnej jest $4 \cdot 3 = 12$ kratek. Jedna kratka to setna kwadratu, więc $0{,}4 \cdot 0{,}3 = 0{,}12$ – dziesiąte razy dziesiąte dają **setne**.'
    focus: iloczyn
    state: { a: 0.4, b: 0.3, etap: 3, amax: 1, bmax: 1 }
  - title: 'Pułapka: 0,4 · 0,5'
    text: '$4 \cdot 5 = 20$ kratek, czyli $20$ setnych $= 0{,}20 = 0{,}2$. Zero skreślamy dopiero **po** postawieniu przecinka.'
    focus: odczyt
    state: { a: 0.4, b: 0.5, etap: 3, amax: 1, bmax: 1 }
  - title: 0,3² – kwadrat w kwadracie
    text: '$0{,}3 \cdot 0{,}3$ to kwadracik $3 \times 3$, czyli $9$ kratek: $0{,}3^2 = 0{,}09$, a nie $0{,}9$.'
    state: { a: 0.3, b: 0.3, etap: 3, amax: 1, bmax: 1 }
  - title: Czynnik większy od 1
    text: 'Dla $1{,}2 \cdot 0{,}5$ jeden kwadrat nie wystarcza – obok staje drugi. W prostokącie jest $12 \cdot 5 = 60$ kratek: $1{,}2 \cdot 0{,}5 = 0{,}60 = 0{,}6$.'
    state: { a: 1.2, b: 0.5, etap: 3, amax: 2, bmax: 1 }
  - title: 1,2² = 1,44
    text: '$12 \cdot 12 = 144$ kratki. $100$ kratek to cały kwadrat, więc $1{,}2^2 = 1{,}44$ – więcej niż $1$, bo $1{,}2 > 1$.'
    state: { a: 1.2, b: 1.2, etap: 3, amax: 2, bmax: 2 }
parts:
  - id: kwadrat
    name: Kwadrat jednostkowy
    text: 'Kwadrat o boku $1$ podzielony na $10 \times 10$ kratek. Grubsze linie oddzielają całe kwadraty.'
  - id: kratka
    name: Jedna kratka
    text: 'To $\frac{1}{100}$ kwadratu, czyli $0{,}01$. Dziesiąta część boku razy dziesiąta część boku.'
  - id: pierwszy
    name: Pierwszy czynnik
    text: Szerokość prostokąta – tyle pionowych pasków po $0{,}1$.
  - id: drugi
    name: Drugi czynnik
    text: Wysokość prostokąta – tyle poziomych pasków po $0{,}1$.
  - id: iloczyn
    name: Iloczyn
    text: Część wspólna pasów. Liczba kratek to iloczyn liczb bez przecinków, a każda kratka to setna.
  - id: rog
    name: Róg prostokąta
    text: Przeciągnij go, żeby zmienić oba czynniki naraz.
  - id: odczyt
    name: Rachunek
    text: Od pasków do kratek, od kratek do setnych – i wynik z przecinkiem.
```

Zobacz to na **dwa proste sposoby**:

1. **Przez ułamki zwykłe** (tu wszystko widać natychmiast!):
   $$0{,}4 \cdot 0{,}3 = \frac{4}{10} \cdot \frac{3}{10} = \frac{4 \cdot 3}{10 \cdot 10} = \frac{12}{100} = \mathbf{0{,}12}$$
   Spójrz na mianowniki: $10 \cdot 10 = 100$ (jedno zero plus jedno zero = dwa zera, czyli **2 cyfry po przecinku**!).
   A gdybyśmy mnożyli dziesiąte przez setne, na przykład $2{,}3 \cdot 0{,}15$:
   $$\frac{23}{10} \cdot \frac{15}{100} = \frac{23 \cdot 15}{1000} = \frac{345}{1000} = \mathbf{0{,}345}$$
   Jedno zero plus dwa zera dają trzy zera ($1000$), czyli dokładnie **$1 + 2 = 3$ cyfry po przecinku**!

2. **Na siatce kwadratu $1\text{ m} \times 1\text{ m}$**: podziel kwadrat $1\text{ m} \times 1\text{ m}$ na siatkę $10 \times 10$ małych kwadracików (jest ich $100$, więc jeden kwadracik to $0{,}01\text{ m}^2$). Prostokąt o bokach $0{,}4\text{ m}$ (4 paski) i $0{,}3\text{ m}$ (3 paski) mieści w sobie dokładnie $4 \cdot 3 = 12$ małych kwadracików, czyli **$0{,}12\text{ m}^2$**!

```callout
kind: zapamietaj
title: Żelazna zasada mnożenia ułamków dziesiętnych
text: 'Aby pomnożyć dwa ułamki dziesiętne: **1)** Pomnóż je tak jak zwykłe liczby naturalne (na chwilę zapomnij o przecinkach!). **2)** Policz, ile **łącznie** cyfr stoi po przecinku w obu czynnikach. **3)** W otrzymanym wyniku oddziel przecinkiem dokładnie tyle samo cyfr, licząc **od prawej strony**!'
```

## Mnożenie pisemne krok po kroku – bez wyrównywania przecinków!

Policzmy teraz rachunek Igora i Hani za truskawki: **$12{,}5 \cdot 2{,}4$** (zera na końcu w $12{,}50$ najpierw skracamy, żeby mniej pisać!), a potem jeszcze przykład **$3{,}25 \cdot 1{,}4$**.

W mnożeniu pisemnym **NIE ustawiamy przecinka pod przecinkiem**! Zapisujemy liczby równo do prawej krawędzi, dokładnie tak jak przy mnożeniu liczb naturalnych.

```steps
title: 'Mnożenie pisemne: 3,25 · 1,4'
steps:
  - icon: 🧮
    text: 'Ignorujemy przecinki i mnożymy pisemnie liczby naturalne **$325 \cdot 14$**: $325 \cdot 4 = 1300$ oraz $325 \cdot 10 = 3250$. Suma: $1300 + 3250 = \mathbf{4550}$.'
  - icon: 🔢
    text: 'Liczymy cyfry po przecinku w obu czynnikach: w $3{,}25$ są **2** cyfry, a w $1{,}4$ jest **1** cyfra. Razem: $2 + 1 = \mathbf{3}$ cyfry po przecinku.'
  - icon: 📍
    text: 'W liczbie $4550$ odliczamy **3 cyfry od prawej** (łącznie z zerem na końcu!) i stawiamy przecinek: **$4{,}550$**.'
  - icon: ✂️
    text: 'Dopiero **teraz** skreślamy zbędne zero na końcu wyniku: $4{,}550 = \mathbf{4{,}55}$.'
  - icon: 🎯
    text: 'Sprawdzamy szacowaniem: $3{,}25$ to trochę ponad $3$, a $1{,}4$ to prawie $1{,}5$, więc wynik powinien być blisko $3 \cdot 1{,}5 = 4{,}5$. Nasze **$4{,}55$** pasuje idealnie!'
done: Rozumiem!
```

Sprawdźmy jeszcze truskawki Igora i Hani ($12{,}5 \cdot 2{,}4$):
- Mnożymy bez przecinków: $125 \cdot 24 = 125 \cdot 20 + 125 \cdot 4 = 2500 + 500 = 3000$.
- Łącznie cyfr po przecinku: $1 + 1 = 2$.
- Oddzielamy 2 cyfry od prawej: $30{,}00 = \mathbf{30\text{ zł}}$!

```callout
kind: uwaga
title: Dwie słynne pułapki z zerami!
text: '**Pułapka 1 (zero na końcu iloczynu)**: przy $0{,}4 \cdot 0{,}5$ mnożymy $4 \cdot 5 = 20$. Najpierw oddzielamy 2 cyfry od prawej (**$0{,}20$**), a dopiero potem skreślamy zero na końcu i piszemy **$0{,}2$**! Jeśli skreślisz zero z $20$ za wcześnie, wyjdzie błędne $0{,}02$. **Pułapka 2 (za mało cyfr)**: przy $0{,}03 \cdot 0{,}2$ mamy $3 \cdot 2 = 6$, ale trzeba oddzielić aż $2 + 1 = 3$ cyfry! Dopisujemy zera z przodu: **$0{,}006$**.'
```

## Szacowanie – Twój wbudowany wykrywacz błędów

Wyobraź sobie, że policzono **$3{,}8 \cdot 4{,}9$** i w zeszycie pojawił się wynik $186{,}2$ albo $1{,}862$. Wystarczy 2 sekundy szacowania w głowie:
$$
3{,}8 \approx 4 \qquad \text{i} \qquad 4{,}9 \approx 5 \qquad \implies \qquad 4 \cdot 5 = 20
$$
Wynik musi leżeć blisko **$20$**! Prawdziwy iloczyn to **$18{,}62$** ($38 \cdot 49 = 1862$ z dwiema cyframi po przecinku). Szacowanie niemal natychmiast wykrywa pomyłkę w położeniu przecinka!

## Potęgowanie ułamków dziesiętnych – uważaj na 0,3²!

Potęga to nadal skrócony zapis wielokrotnego mnożenia tej samej liczby:
- **kwadrat** liczby: $a^2 = a \cdot a$
- **sześcian** liczby: $a^3 = a \cdot a \cdot a$

Zobacz, co się dzieje z liczbą cyfr po przecinku, gdy potęgujemy ułamek dziesiętny!

| potęga | rozpisanie na mnożenie | ile cyfr po przecinku? | wynik | częsta pułapka! |
|---|---|---|---|---|
| $0{,}3^2$ | $0{,}3 \cdot 0{,}3$ | $1 + 1 = 2$ | **$0{,}09$** | NIE $0{,}9$ ani $0{,}6$! |
| $0{,}5^2$ | $0{,}5 \cdot 0{,}5$ | $1 + 1 = 2$ | **$0{,}25$** | NIE $2{,}5$! |
| $1{,}2^2$ | $1{,}2 \cdot 1{,}2$ | $1 + 1 = 2$ | **$1{,}44$** | |
| $0{,}2^3$ | $0{,}2 \cdot 0{,}2 \cdot 0{,}2$ | $1 + 1 + 1 = 3$ | **$0{,}008$** | NIE $0{,}8$ ani $0{,}6$! |
| $0{,}1^3$ | $0{,}1 \cdot 0{,}1 \cdot 0{,}1$ | $1 + 1 + 1 = 3$ | **$0{,}001$** | NIE $0{,}3$! |
| $0{,}04^2$ | $0{,}04 \cdot 0{,}04$ | $2 + 2 = 4$ | **$0{,}0016$** | NIE $0{,}016$! |

```callout
kind: ciekawostka
title: Dlaczego kwadrat ułamka mniejszego od 1 jest jeszcze MNIEJSZY?
text: 'Dla liczb większych od $1$ podnoszenie do kwadratu powiększa liczbę ($2^2 = 4 > 2$, $1{,}5^2 = 2{,}25 > 1{,}5$). Ale gdy mnożysz ułamek mniejszy od $1$ przez samego siebie, bierzesz **część z części**! Pół z połowy ($0{,}5^2 = 0{,}25$) to tylko ćwiartka, a jedna dziesiąta z jednej dziesiątej ($0{,}1^2 = 0{,}01$) to zaledwie jedna setna!'
```

## Twoja kolej

```match
title: 'Połącz iloczyn lub potęgę z poprawnym wynikiem'
pairs:
  - { left: '$0{,}3^2$', right: '$0{,}09$' }
  - { left: '$0{,}2^3$', right: '$0{,}008$' }
  - { left: '$0{,}4 \cdot 0{,}5$', right: '$0{,}2$' }
  - { left: '$0{,}03 \cdot 0{,}2$', right: '$0{,}006$' }
  - { left: '$1{,}5^2$', right: '$2{,}25$' }
```

```reveal
title: 'Zadanie 1 – mnożenie pisemne z szacowaniem'
prompt: 'Najpierw oszacuj wynik, a potem oblicz dokładnie: a) $4{,}3 \cdot 2{,}6$, b) $0{,}35 \cdot 0{,}08$.'
hint: 'W b) policz najpierw $35 \cdot 8$, a potem oddziel aż $2 + 2 = 4$ cyfry od prawej strony!'
answer: 'a) Szacowanie: $4 \cdot 3 = 12$. Dokładnie: $43 \cdot 26 = 1118$; $1 + 1 = 2$ cyfry po przecinku $\implies$ **$11{,}18$** (blisko $12$!). b) $35 \cdot 8 = 280$; $2 + 2 = 4$ cyfry po przecinku $\implies 0{,}0280 = \mathbf{0{,}028}$.'
```

```reveal
title: 'Zadanie 2 – potęgi w kolejności działań'
prompt: 'Oblicz wartość wyrażenia: $0{,}6^2 + 0{,}2^3$.'
hint: 'Najpierw oblicz każdą potęgę z osobna, pamiętając o liczbie miejsc po przecinku, a potem dodaj wyniki w równych kolumnach.'
answer: '$0{,}6^2 = 0{,}6 \cdot 0{,}6 = 0{,}36$ oraz $0{,}2^3 = 0{,}2 \cdot 0{,}2 \cdot 0{,}2 = 0{,}008$. Dodajemy, dopisując zero: $0{,}360 + 0{,}008 = \mathbf{0{,}368}$.'
```

```reveal
title: 'Zadanie 3 – materiał na zasłony'
prompt: 'Hania pomaga mamie uszyć zasłony do pokoju. Jeden metr wybranej tkaniny kosztuje $14{,}50\text{ zł}$. Ile zapłacą za $3{,}6\text{ m}$ tego materiału?'
hint: 'Pomnóż $14{,}5 \cdot 3{,}6$ pisemnie i sprawdź szacowaniem ($15 \cdot 3{,}5$ to trochę ponad $50\text{ zł}$).'
answer: 'Mnożymy $145 \cdot 36 = 145 \cdot 30 + 145 \cdot 6 = 4350 + 870 = 5220$. Łącznie mamy $1 + 1 = 2$ cyfry po przecinku, więc $52{,}20$. Materiał kosztuje **$52{,}20\text{ zł}$**.'
```

## Sprawdź się

```quiz
title: 'Mnożenie i potęgowanie – pięć pytań'
questions:
  - question: 'Ile wynosi iloczyn $0{,}6 \cdot 0{,}7$?'
    options:
      - text: '$0{,}42$'
        correct: true
      - text: '$4{,}2$'
        feedback: 'W obu czynnikach jest po jednej cyfrze po przecinku, czyli w wyniku muszą być **dwie** cyfry po przecinku!'
      - text: '$0{,}042$'
      - text: '$1{,}3$'
        feedback: 'To jest mnożenie, a nie dodawanie!'
    explanation: '$6 \cdot 7 = 42$, a $1 + 1 = 2$ cyfry po przecinku dają $0{,}42$.'
  - question: 'Wiadomo, że $24 \cdot 15 = 360$. Ile wobec tego wynosi $2{,}4 \cdot 0{,}15$?'
    options:
      - text: '$0{,}36$'
        correct: true
      - text: '$3{,}6$'
        feedback: 'Policz miejsca po przecinku: w $2{,}4$ jest $1$, a w $0{,}15$ są $2$. Razem $3$ cyfry od prawej!'
      - text: '$0{,}036$'
        feedback: 'Nie skreślaj zera z $360$ przed postawieniem przecinka! Oddziel 3 cyfry od $360$: $0{,}360 = 0{,}36$.'
      - text: '$36$'
    explanation: 'Odliczamy $1 + 2 = 3$ cyfry od prawej w liczbie $360$: dostajemy $0{,}360 = 0{,}36$.'
  - question: 'Ile wynosi $0{,}4^2$?'
    options:
      - text: '$0{,}16$'
        correct: true
      - text: '$0{,}8$'
        feedback: 'Kwadrat to mnożenie liczby przez samą siebie ($0{,}4 \cdot 0{,}4$), a nie mnożenie przez $2$!'
      - text: '$1{,}6$'
        feedback: 'Pamiętaj o $1 + 1 = 2$ cyfrach po przecinku!'
      - text: '$0{,}016$'
    explanation: '$0{,}4^2 = 0{,}4 \cdot 0{,}4 = 0{,}16$.'
  - question: 'Ile wynosi $0{,}3^3$?'
    options:
      - text: '$0{,}027$'
        correct: true
      - text: '$0{,}27$'
        feedback: 'W $0{,}3 \cdot 0{,}3 \cdot 0{,}3$ są łącznie $3$ cyfry po przecinku!'
      - text: '$0{,}9$'
        feedback: '$0{,}3^3$ to $0{,}3 \cdot 0{,}3 \cdot 0{,}3$, a nie $0{,}3 \cdot 3$!'
      - text: '$0{,}0027$'
    explanation: '$3 \cdot 3 \cdot 3 = 27$. Oddzielamy $3$ cyfry od prawej, dopisując zero: $0{,}027$.'
  - question: 'Zaznacz wszystkie zdania **prawdziwe**.'
    multiple: true
    options:
      - text: '$0{,}25 \cdot 0{,}4 = 0{,}1$'
        correct: true
      - text: '$0{,}1^2 = 0{,}01$'
        correct: true
      - text: 'Wynik mnożenia $5{,}9 \cdot 3{,}1$ leży blisko liczby $18$.'
        correct: true
      - text: '$0{,}2 \cdot 0{,}3 = 0{,}6$'
        feedback: '$0{,}2 \cdot 0{,}3 = 0{,}06$ (dwie cyfry po przecinku!).'
      - text: 'W mnożeniu pisemnym ułamków dziesiętnych trzeba zawsze ustawić przecinek pod przecinkiem.'
        feedback: 'Przecinek pod przecinkiem ustawiamy w dodawaniu i odejmowaniu – w mnożeniu liczymy bez przecinków, a potem sumujemy liczbę cyfr po przecinku.'
```

## Podsumowanie

- Mnożąc ułamki dziesiętne, mnożymy liczby tak jak naturalne, a następnie w wyniku oddzielamy od prawej strony tyle cyfr po przecinku, ile jest ich **łącznie w obu czynnikach**.
- Zasada ta wynika z mnożenia ułamków zwykłych ($\frac{1}{10} \cdot \frac{1}{10} = \frac{1}{100}$, $\frac{1}{10} \cdot \frac{1}{100} = \frac{1}{1000}$).
- Zbędne zera na końcu iloczynu skreślamy dopiero **po** postawieniu przecinka, a gdy cyfr jest za mało, dopisujemy zera z przodu ($0{,}03 \cdot 0{,}2 = 0{,}006$).
- Przy potęgowaniu ułamka mniejszego od $1$ wynik maleje, a liczba cyfr po przecinku zwielokrotnia się ($0{,}3^2 = 0{,}09$, $0{,}2^3 = 0{,}008$).
