---
title: "Proste rachunki na liczbach całkowitych"
requirements: ["kl4-6.1.16", "kl4-6.1.32"]
minutes: 45
status: szkic
goals:
  - dodasz i odejmiesz proste liczby całkowite za pomocą skoków na osi liczbowej,
  - wykorzystasz model gotówki i długu do dodawania liczb ujemnych,
  - wyjaśnisz, dlaczego odjęcie liczby ujemnej powiększa wynik,
  - rozwiążesz praktyczne zadania ze zmianami temperatury, wysokości i stanu konta.
keywords: [dodawanie liczb całkowitych, odejmowanie liczb całkowitych, skoki na osi, dług i gotówka, dwa minusy]
---

## Skoki w prawo i w lewo po osi

Kacper gra w planszówkę z punktami dodatnimi i ujemnymi. Ma na koncie $3$ punkty, ale losuje kartę: „Tracisz $8$ punktów”. Ile punktów ma teraz?

Na osi liczbowej to banalnie proste! **Dodanie** liczby dodatniej to ruch **w prawo**, a **odjęcie** liczby dodatniej to ruch **w lewo**. Gdy z punktu $3$ cofasz się o $8$ kroków w lewo, najpierw po $3$ krokach docierasz do zera, a potem robisz jeszcze $5$ kroków za zero – lądujesz na **$-5$**.

$$
3 - 8 = -5
$$

A gdy z poziomu $-6\text{ }^\circ\text{C}$ temperatura rośnie o $10\text{ }^\circ\text{C}$? Startujesz w $-6$, robisz $6$ kroków w prawo do zera i zostają Ci jeszcze $4$ kroki za zero:

$$
-6 + 10 = 4
$$

```steps
title: Rachunki przez stację Zero
steps:
  - icon: 🌡️
    text: 'Obliczmy $-7 + 11$. Startujemy w punkcie $-7$ i przesuwamy się o $11$ kroków **w prawo**.'
  - icon: 0️⃣
    text: 'Rozbijamy skok $11$ na dwie części: $7$ kroków wystarczy, żeby dojść do zera ($-7 + 7 = 0$).'
  - icon: ✅
    text: 'Zostały jeszcze $11 - 7 = 4$ kroki w prawo od zera. Wynik: **$-7 + 11 = 4$**.'
  - icon: ⬅️
    text: 'A ile to $-4 - 5$? Startujesz w $-4$ i idziesz jeszcze $5$ kroków **w lewo** (w głąb mrozu). Wynik: **$-4 - 5 = -9$**.'
done: Skoki przez zero są proste!
```

Wypróbuj teraz skok w lewo na interaktywnej osi liczbowej.

```numberline
title: Spadek temperatury poniżej zera
task: 'W górach było 5 °C, a wieczorem temperatura spadła o 8 °C. Oblicz 5 − 8 i zaznacz wynik na osi.'
min: -10
max: 10
subdivisions: 1
target: -3
tolerance: 0.01
```

## Model gotówki i długu: dodawanie liczby ujemnej

Czasem w działaniu pojawia się nawias z liczbą ujemną, na przykład $6 + (-9)$ albo $-4 + (-3)$. Zamiast uczyć się regułek na pamięć, wyobraź sobie **żetony gotówki i długu**:

- każdy **zielony żeton ($+1$)** to $1\text{ zł}$ gotówki w portfelu,
- każdy **czerwony żeton ($-1$)** to $1\text{ zł}$ długu,
- jeden zielony i jeden czerwony żeton **znoszą się do zera** (spłacasz złotówkę długu złotówką gotówki i zostaje $0$).

Te same żetony to baloniki ($+1$) i worki piasku ($-1$) przy koszu balonu – przetestuj je na scenie.

```scene
model: matematyka/balon-i-worki
title: Baloniki i worki piasku
caption: Klikaj przyciski-ruchy. Przełącznik „Pary” pokazuje, które balonik i worek znoszą się do zera.
height: 460
params: { min: -8, max: 10 }
controls:
  - { id: pary, label: Pary +1 i −1, type: toggle, value: false }
steps:
  - title: Kosz na zerze
    text: 'Pusty kosz stoi na poziomie $0$. Balonik to $+1$ (jak złotówka w portfelu), worek to $-1$ (jak złotówka długu).'
    state: { p: 0, n: 0, ruch: '', ile: 0, pary: false }
  - title: Cztery worki
    text: 'Przywiązujemy $4$ worki: kosz opada na $-4$.'
    focus: worek
    state: { p: 0, n: 4, ruch: '', ile: 0, pary: false }
  - title: 'Dodaj jeszcze trzy worki'
    text: 'Dokładamy $3$ worki, czyli dodajemy $-3$: $-4 + (-3) = -7$. Kosz opada jeszcze niżej.'
    state: { p: 0, n: 4, ruch: '+w', ile: 3, pary: false }
  - title: '6 + (−9)'
    text: 'Sześć baloników i dziewięć worków. Każdy balonik znosi się z jednym workiem – zostają $3$ worki, czyli $-3$.'
    state: { p: 6, n: 0, ruch: '+w', ile: 9, pary: true }
  - title: Liczby przeciwne dają zero
    text: '$5$ worków i $5$ baloników: same pary, kosz wraca na zero. $-5 + 5 = 0$.'
    focus: zero
    state: { p: 0, n: 5, ruch: '+b', ile: 5, pary: true }
parts:
  - id: balonik
    name: Balonik z helem
    text: 'Każdy balonik to $+1$: ciągnie kosz $1\text{ m}$ w górę.'
  - id: worek
    name: Worek piasku
    text: 'Każdy worek to $-1$: ciągnie kosz $1\text{ m}$ w dół.'
  - id: kosz
    name: Kosz
    text: 'Wisi na wysokości: liczba baloników minus liczba worków. Odczyt widać na osi po lewej.'
  - id: zero
    name: Poziom zero
    text: 'Przerywana linia. Balonik i worek razem dają $+1 + (-1) = 0$ – para nie zmienia wysokości.'
  - id: ruchy
    name: Cztery ruchy
    text: 'Dodać można balonik albo worek; odczepić też balonik albo worek. Każdy ruch to inne działanie.'
  - id: rachunek
    name: Rachunek
    text: 'Zapis tego, co zrobiono z balonem. Kolejne kliknięcia tego samego ruchu zbierają się w jedną liczbę.'
```

Sprawdź, jak łatwo liczy się wtedy dodawanie:

- **$-4 + (-3)$**: masz $4\text{ zł}$ długu i dokładasz jeszcze $3\text{ zł}$ długu. Razem masz $7\text{ zł}$ długu, czyli **$-7$**.
- **$6 + (-9)$**: masz $6\text{ zł}$ gotówki i $9\text{ zł}$ długu. Sześć złotych gotówki spłaca sześć złotych długu, więc zostaje $3\text{ zł}$ długu, czyli **$-3$**.
- **$-5 + 5$**: masz $5\text{ zł}$ długu i $5\text{ zł}$ gotówki. Wszystko się zeruje! Suma dwóch liczb przeciwnych zawsze wynosi **$0$**.

```callout
kind: zapamietaj
title: Dodanie liczby ujemnej to odejmowanie
text: |
  Dołożenie długu zmniejsza Twój majątek, więc **dodanie liczby ujemnej działa dokładnie tak samo jak odjęcie liczby dodatniej**:
  - $6 + (-9)$ zamieniamy na $6 - 9$, co daje $-3$,
  - $-4 + (-3)$ zamieniamy na $-4 - 3$, co daje $-7$.
```

```numberline
title: Dodawanie dwóch liczb ujemnych
task: 'Oblicz −2 + (−5) i zaznacz wynik na osi liczbowej.'
min: -12
max: 6
subdivisions: 1
target: -7
tolerance: 0.01
```

## Dlaczego odjęcie liczby ujemnej powiększa wynik?

A teraz najsłynniejsza zagadka liczb całkowitych: ile wynosi **$5 - (-3)$** i dlaczego wynik jest **większy** od $5$?

Wyobraź sobie kieszonkowe Leny. Lena ma w skarbonce $8\text{ zł}$ gotówki, ale jednocześnie jest winna bratu $3\text{ zł}$ (ma karteczkę z napisem „$-3\text{ zł}$”). Jaki jest prawdziwy bilans Leny? To $8 + (-3) = 5\text{ zł}$.

W dzień urodzin brat mówi: „Dobra, **daruję Ci ten dług**!” i zabiera karteczkę z napisem $-3\text{ zł}$. Co właśnie się stało? Od bilansu $5\text{ zł}$ **odjęto** dług $(-3\text{ zł})$, czyli obliczamy $5 - (-3)$. Ile pieniędzy ma teraz Lena? Całe **$8\text{ zł}$**, bo dług zniknął!

```derivation
title: 'Odejmowanie liczby ujemnej krok po kroku'
intro: 'Sprawdźmy na przykładzie Leny, co dzieje się z bilansem $5\text{ zł}$ po darowaniu długu $-3\text{ zł}$.'
steps:
  - label: 'Krok 1 – Zapisujemy odjęcie długu'
    eq: '5 - (-3)'
    op: 'Zamieniamy odjęcie liczby ujemnej na dodanie liczby przeciwnej'
    why: 'Usunięcie długu $-3\text{ zł}$ powiększa majątek dokładnie o $3\text{ zł}$, więc $- (-3)$ zastępujemy przez $+ 3$.'
  - label: 'Krok 2 – Przekształcony rachunek'
    eq: '5 + 3'
    op: 'Wykonujemy zwykłe dodawanie'
    why: 'Zostało proste dodawanie dwóch liczb dodatnich.'
  - label: 'Krok 3 – Wynik'
    eq: '8'
result: 'Po darowaniu długu Lena ma pełne **$8\text{ zł}$**.'
```

Możesz też pomyśleć o **balonie unoszącym się w powietrzu**, do którego przywiązano worki z piaskiem. Każdy worek ciągnie balon o $1\text{ m}$ w dół (to $-1$). Gdy **odczepiasz (odejmujesz)** $3$ worki piasku, balon leci o $3\text{ m}$ **w górę** ($+3$)!

```scene
model: matematyka/balon-i-worki
title: 'Odczep worki: 5 − (−3)'
caption: Kliknij trzy razy „− (−1)”, czyli odczep worek, i patrz na rachunek. Potem porównaj z doczepianiem baloników.
height: 460
params: { min: -8, max: 12 }
controls:
  - { id: pary, label: Pary +1 i −1, type: toggle, value: false }
steps:
  - title: Balon na 5 m
    text: '$8$ baloników i $3$ worki: $8 + (-3) = 5$. Kosz wisi na wysokości $5\text{ m}$.'
    focus: kosz
    state: { p: 8, n: 3, ruch: '', ile: 0, pary: false }
  - title: Worek to −1
    text: 'Każdy worek ciągnie w dół o $1$, więc trzy worki to razem $-3$.'
    focus: worek
    state: { p: 8, n: 3, ruch: '', ile: 0, pary: false }
  - title: Odczepiamy jeden worek
    text: 'Odjąć worek to zapisać $5 - (-1)$. Kosz idzie **w górę** na $6$.'
    state: { p: 8, n: 3, ruch: '-w', ile: 1, pary: false }
  - title: Wszystkie trzy
    text: 'Odczepiamy trzy worki: $5 - (-3) = 5 + 3 = 8$. Odjęcie liczby ujemnej podnosi balon.'
    focus: rachunek
    state: { p: 8, n: 3, ruch: '-w', ile: 3, pary: false }
  - title: Tak samo jak trzy baloniki
    text: 'Gdyby zamiast tego doczepić $3$ baloniki: $5 + 3 = 8$. Ta sama wysokość – $5 - (-3)$ to $5 + 3$.'
    state: { p: 8, n: 3, ruch: '+b', ile: 3, pary: false }
  - title: 'Jeszcze raz: −4 − (−6)'
    text: '$2$ baloniki i $6$ worków to $-4$. Odczepiamy $6$ worków: $-4 - (-6) = -4 + 6 = 2$.'
    state: { p: 2, n: 6, ruch: '-w', ile: 6, pary: false }
parts:
  - id: balonik
    name: Balonik z helem
    text: 'Każdy balonik to $+1$: ciągnie kosz $1\text{ m}$ w górę.'
  - id: worek
    name: Worek piasku
    text: 'Każdy worek to $-1$: ciągnie kosz $1\text{ m}$ w dół.'
  - id: kosz
    name: Kosz
    text: 'Wisi na wysokości: liczba baloników minus liczba worków. Odczyt widać na osi po lewej.'
  - id: zero
    name: Poziom zero
    text: 'Przerywana linia. Balonik i worek razem dają $+1 + (-1) = 0$ – para nie zmienia wysokości.'
  - id: ruchy
    name: Cztery ruchy
    text: 'Dodać można balonik albo worek; odczepić też balonik albo worek. Każdy ruch to inne działanie.'
  - id: rachunek
    name: Rachunek
    text: 'Zapis tego, co zrobiono z balonem. Kolejne kliknięcia tego samego ruchu zbierają się w jedną liczbę.'
```

```steps
title: 'Sekret dwóch minusów: 5 − (−3)'
steps:
  - icon: 🎈
    text: 'Balon Leny wisi na wysokości **$5\text{ m}$** z przywiązanymi workami piasku.'
  - icon: ➖
    text: 'Każdy worek piasku to obciążenie **$-1$**, więc trzy worki to **$-3$**.'
  - icon: 🚀
    text: 'Odczepiamy (odejmujemy) te trzy worki: zapisujemy **$5 - (-3)$**.'
  - icon: ✨
    text: 'Bez obciążenia balon unosi się o $3\text{ m}$ w górę: **$5 + 3 = 8$**!'
done: Dwa minusy dają plus!
```

```callout
kind: zapamietaj
title: Odejmowanie liczby ujemnej
text: |
  **Odjęcie liczby ujemnej to dodanie liczby przeciwnej** (dodatniej):

  $$
  a - (-b) = a + b
  $$

  Na przykład $5 - (-3)$ zamieniamy na $5 + 3$ (wynik $8$), a $-4 - (-6)$ zamieniamy na $-4 + 6$ (wynik $2$).
```

Sprawdź tę zasadę na osi liczbowej!

```numberline
title: Odejmowanie liczby ujemnej na osi
task: 'Oblicz −4 − (−6) i zaznacz wynik na osi liczbowej.'
min: -8
max: 10
subdivisions: 1
target: 2
tolerance: 0.01
```

Połącz teraz wyrażenia z nawiasami z ich prostszym zapisem i wynikiem.

```match
title: Zamień nawiasy na prosty rachunek
pairs:
  - { left: '$7 + (-4)$', right: '$7 - 4 = 3$' }
  - { left: '$5 - (-3)$', right: '$5 + 3 = 8$' }
  - { left: '$-6 - (-2)$', right: '$-6 + 2 = -4$' }
  - { left: '$-3 + (-5)$', right: '$-3 - 5 = -8$' }
  - { left: '$-8 + 8$', right: '$0$' }
  - { left: '$2 - (-7)$', right: '$2 + 7 = 9$' }
```

## Rachunki w codziennych zadaniach

```reveal
title: Zadanie 1 – winda w wysokim biurowcu
prompt: 'Antek wsiadł do windy na podziemnym parkingu na poziomie −3. Pojechał 7 pięter w górę, żeby odebrać paczkę, a potem zjechał 6 pięter w dół. Zapisz jego drogę jednym działaniem i oblicz, na którym piętrze wysiadł.'
hint: 'Jazda w górę to dodawanie (+7), a jazda w dół to odejmowanie (−6).'
steps:
  - label: 'Krok 1 – Zapisujemy drogę windy jednym wyrażeniem'
    eq: '-3 + 7 - 6'
    op: 'Najpierw obliczamy przejazd $7$ pięter w górę ($-3 + 7$)'
    why: 'Dodawanie i odejmowanie wykonujemy po kolei od lewej do prawej. Od $-3$ idziemy $3$ piętra do zera i jeszcze $4$ wyżej.'
  - label: 'Krok 2 – Po odbiorze paczki na $4.$ piętrze'
    eq: '4 - 6'
    op: 'Zjeżdżamy $6$ pięter w dół ($4 - 6$)'
    why: 'Z $4.$ piętra zjeżdżamy $4$ piętra do poziomu $0$ i jeszcze $2$ piętra pod ziemię.'
  - label: 'Krok 3 – Końcowe piętro'
    eq: '-2'
result: 'Antek wysiadł na poziomie **$-2$**.'
```

```reveal
title: Zadanie 2 – zimowy dzień w górach
prompt: 'W schronisku górskim o 6:00 było −9 °C. Do południa temperatura wzrosła o 12 °C, a po zachodzie słońca spadła o 7 °C. Jaka temperatura była wieczorem?'
hint: 'Licz krok po kroku: najpierw przejdź przez zero w górę, a potem w dół.'
steps:
  - label: 'Krok 1 – Temperatura w południe'
    eq: '-9 + 12 = 3'
    note: 'Od $-9$ idziemy $9$ stopni do zera i jeszcze $3$ stopnie w górę – w południe było $3\text{ }^\circ\text{C}$.'
    op: 'Odejmujemy wieczorny spadek o $7\text{ }^\circ\text{C}$'
    why: 'Spadek temperatury oznacza przesunięcie o $7$ jednostek w lewo na osi liczbowej.'
  - label: 'Krok 2 – Temperatura wieczorem'
    eq: '3 - 7 = -4'
result: 'Wieczorem termometr wskazywał **$-4\text{ }^\circ\text{C}$**.'
```

```reveal
title: Zadanie 3 – anulowana kara w grze
prompt: 'Nina miała w grze komputerowej −2 punkty. Za znalezienie ukrytego klucza system usunął jej wcześniejszą karę wynoszącą −6 punktów. Zapisz tę sytuację za pomocą odejmowania i oblicz nowy wynik Niny.'
hint: 'Usunięcie kary −6 oznacza odjęcie liczby −6 od aktualnego wyniku −2.'
steps:
  - label: 'Krok 1 – Zapisujemy usunięcie kary jako odejmowanie'
    eq: '-2 - (-6)'
    op: 'Zamieniamy odjęcie liczby ujemnej na dodanie liczby przeciwnej'
    why: 'Anulowanie kary $-6$ poprawia wynik o $6$ punktów, więc $- (-6)$ zamieniamy na $+ 6$.'
  - label: 'Krok 2 – Przekształcony rachunek'
    eq: '-2 + 6'
    op: 'Przesuwamy się od $-2$ o $6$ kroków w prawo'
    why: 'Dwa kroki doprowadzają do zera, a pozostałe $4$ kroki prowadzą na stronę dodatnią.'
  - label: 'Krok 3 – Nowy wynik Niny'
    eq: '4'
result: 'Nina ma teraz **$4$ punkty**.'
```

## Sprawdź się

```quiz
title: Proste rachunki na liczbach całkowitych
questions:
  - question: 'Ile wynosi wynik działania −5 + 9?'
    options:
      - text: '4'
        correct: true
      - text: '−4'
        feedback: 'Z punktu −5 idziemy aż 9 kroków w prawo, więc przekraczamy zero na stronę dodatnią.'
      - text: '−14'
        feedback: 'Dodajemy +9, czyli idziemy w prawo, a nie w lewo.'
      - text: '14'
    explanation: 'Od $-5$ do zera jest $5$ kroków i zostają jeszcze $4$ kroki w prawo: $-5 + 9 = 4$.'
  - question: 'Ile wynosi wynik działania 4 − 11?'
    options:
      - text: '−7'
        correct: true
      - text: '7'
        feedback: 'Odejmujemy większą liczbę od mniejszej, więc wynik musi być ujemny.'
      - text: '−15'
        feedback: 'Z punktu 4 cofamy się o 4 do zera i jeszcze o 7 za zero.'
      - text: '−6'
    explanation: 'Cofamy się o $4$ kroki do zera i jeszcze o $7$ kroków na stronę ujemną: $4 - 11 = -7$.'
  - question: 'Ile wynosi wynik działania −6 + (−7)?'
    options:
      - text: '−13'
        correct: true
      - text: '−1'
        feedback: 'Do 6 zł długu dokładamy jeszcze 7 zł długu – dług się powiększa!'
      - text: '1'
      - text: '13'
        feedback: 'Suma dwóch liczb ujemnych jest zawsze ujemna.'
    explanation: |
      Dodanie liczby ujemnej działa tak samo jak odejmowanie:

      $$
      -6 + (-7) = -6 - 7
      $$

      Cofamy się z $-6$ jeszcze o $7$ kroków w lewo:

      $$
      -6 - 7 = -13
      $$
  - question: 'Ile wynosi wynik działania 3 − (−5)?'
    options:
      - text: '8'
        correct: true
      - text: '−2'
        feedback: 'Pamiętaj: odjęcie długu (−5) powiększa wynik, a nie zmniejsza!'
      - text: '2'
      - text: '−8'
    explanation: |
      Odjęcie liczby ujemnej to dodanie liczby przeciwnej:

      $$
      3 - (-5) = 3 + 5
      $$

      Po dodaniu dostajemy:

      $$
      3 + 5 = 8
      $$
  - question: 'Zaznacz wszystkie działania, których wynik wynosi −2.'
    multiple: true
    options:
      - text: '−7 + 5'
        correct: true
      - text: '−6 − (−4)'
        correct: true
      - text: '3 + (−5)'
        correct: true
      - text: '−1 − (−1)'
        feedback: 'Odjęcie $-1$ zamienia się w dodanie $1$, więc $-1 + 1 = 0$.'
    explanation: |
      Sprawdźmy każde z trzech poprawnych działań osobno:

      $$
      -7 + 5 = -2
      $$

      Dla $-6 - (-4)$ zamieniamy dwa minusy na plus:

      $$
      -6 + 4 = -2
      $$

      Dla $3 + (-5)$ zamieniamy dodanie liczby ujemnej na odejmowanie:

      $$
      3 - 5 = -2
      $$
```

## Podsumowanie

- **Dodawanie liczby dodatniej** to przesunięcie na osi w prawo, a **odejmowanie liczby dodatniej** to przesunięcie w lewo.
- Przy przechodzeniu przez zero rozbij skok na dwa etapy: do zera i za zero.
- **Dodanie liczby ujemnej** jest tym samym co odjęcie liczby dodatniej: $a + (-b) = a - b$.
- **Odjęcie liczby ujemnej** jest tym samym co dodanie liczby dodatniej: $a - (-b) = a + b$ (usunięcie długu zwiększa bilans!).
- Suma dwóch liczb przeciwnych zawsze wynosi **$0$** (np. $-8 + 8 = 0$).
