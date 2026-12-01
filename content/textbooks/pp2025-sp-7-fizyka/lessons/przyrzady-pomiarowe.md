---
title: "Pomiar: liczba, jednostka i przyrząd"
requirements: ["I.4", "I.7"]
minutes: 45
status: szkic
goals:
  - dowiesz się, czym jest pomiar i wielkość fizyczna,
  - zapiszesz wynik pomiaru jako liczbę z jednostką,
  - dobierzesz przyrząd do mierzonej wielkości,
  - zamienisz jednostki z przedrostkami kilo-, centy- i mili-.
keywords: [pomiar, wielkość fizyczna, jednostka, przyrząd pomiarowy, układ SI, przedrostek]
---

## „Niedaleko” to nie pomiar

– Daleko masz do szkoły?
– Niedaleko.

Dla jednej osoby „niedaleko” to pięć minut spacerem, dla innej – pół godziny rowerem. Fizyk zapyta inaczej: **ile** metrów? **Ile** minut? Odpowiedź „850 metrów” każdy zrozumie tak samo.

Na poprzedniej lekcji mierzyliśmy okres wahadła. Dziś przyjrzymy się bliżej samemu mierzeniu.

## Co to znaczy zmierzyć?

```steps
title: Pomiar krok po kroku
steps:
  - icon: 📏
    text: 'Mierzysz długość ławki linijką o długości 1 metra. Przykładasz ją raz za razem i liczysz: mieści się **2 razy**, a zostaje jeszcze kawałek.'
  - text: 'Zmierzyć to znaczy **porównać** z umówioną wielkością, czyli z **jednostką**. Tu jednostką jest **metr**.'
  - text: 'Wynik pomiaru to zawsze **liczba i jednostka**: ławka ma 2,3 m długości. Sama liczba 2,3 nic nie mówi – 2,3 czego: metra, kroku, łokcia?'
  - text: 'To, co mierzymy – długość, czas, masę, temperaturę – nazywamy **wielkością fizyczną**.'
  - title: Przyrząd
    text: 'Do pomiaru służy **przyrząd pomiarowy**: linijka, stoper, waga, termometr… Każdy przyrząd mierzy swoją wielkość.'
done: Rozumiem
```

```callout
kind: definicja
title: Wielkość fizyczna i jednostka
text: '**Wielkość fizyczna** to cecha ciała lub zjawiska, którą można zmierzyć (np. długość, masa, czas, temperatura). **Jednostka** to umówiona wartość, z którą porównujemy mierzoną wielkość (np. metr, kilogram, sekunda). Wynik pomiaru zapisujemy jako **liczbę z jednostką**: 2,3 m.'
```

## Wspólne jednostki dla całego świata

Dawniej długość mierzono łokciami, stopami i krokami. Kłopot w tym, że każdy ma inny łokieć – a w różnych miastach obowiązywały różne „łokcie”. Kupcy i budowniczowie ciągle się kłócili.

Dlatego naukowcy ustalili wspólne jednostki. Dziś prawie cały świat używa **układu SI** (Międzynarodowego Układu Jednostek Miar). Należą do niego m.in. **metr**, **kilogram** i **sekunda**.

## Stół z przyrządami

Na stole leżą przyrządy, których będziesz używać na lekcjach fizyki. Przejdź przewodnik, a potem klikaj przyrządy i sprawdzaj, co mierzą.

```scene
model: fizyka/przyrzady
title: Przyrządy pomiarowe
caption: Kliknij przyrząd, żeby dowiedzieć się, co mierzy. Przełącznik pokazuje nad przyrządami wielkość i jej jednostki.
height: 480
controls:
  - { id: etykiety, label: Pokaż wielkości i jednostki, type: toggle, value: false }
steps:
  - title: Siedem przyrządów
    text: Każdy z tych przyrządów mierzy **inną wielkość fizyczną**. Przejdziemy po kolei od najprostszego.
    state: { etykiety: false }
  - title: Linijka
    text: 'Mierzy **długość**. Podziałka jest w centymetrach, a najmniejsze kreski co 1 milimetr. Jednostka długości w układzie SI: **metr (m)**.'
    focus: linijka
  - title: Stoper
    text: 'Mierzy **czas**. Wskazówka robi pełny obrót w 60 sekund. Jednostka czasu: **sekunda (s)**.'
    focus: stoper
  - title: Waga
    text: 'Mierzy **masę**. Na wadze leży jabłko – wyświetlacz pokazuje **152 g**. Jednostka masy w układzie SI: **kilogram (kg)**.'
    focus: waga
  - title: Termometr
    text: 'Mierzy **temperaturę**. Termometr w ciepłej wodzie potrzebuje chwili, zanim pokaże wynik – popatrz, jak czerwony słupek powoli rośnie. Jednostka: **stopień Celsjusza (°C)**.'
    focus: termometr
  - title: Menzurka
    text: 'Mierzy **objętość** cieczy. Podziałka jest w mililitrach (ml). Jeden mililitr to tyle samo co jeden centymetr sześcienny (cm³).'
    focus: menzurka
  - title: Siłomierz
    text: 'Mierzy **siłę**. Ciężarek rozciąga sprężynę, a wskaźnik pokazuje wynik na podziałce. Jednostka siły: **niuton (N)**. Siłami zajmiemy się w dalszej części klasy VII.'
    focus: silomierz
  - title: Miernik uniwersalny
    text: 'Mierzy m.in. **napięcie elektryczne** i **natężenie prądu**. Tu pokazuje napięcie baterii: 1,50 V. Jednostka napięcia: **wolt (V)**.'
    focus: miernik
  - title: Wielkości i jednostki
    text: Włączamy podpisy – nad każdym przyrządem widać, jaką wielkość mierzy i w jakich jednostkach. Teraz przełącz się na „Odkrywaj” i sprawdź przyrządy samodzielnie.
    state: { etykiety: true }
parts:
  - id: linijka
    name: Linijka
    text: 'Mierzy **długość**. Na tej linijce najmniejsza kreska to 1 mm, liczby są co 1 cm. Do dłuższych odległości używamy taśmy mierniczej.'
  - id: stoper
    name: Stoper
    text: 'Mierzy **czas** w sekundach (s). Stoper w telefonie pokazuje nawet setne części sekundy – ale Twój palec nie jest aż tak szybki.'
  - id: waga
    name: Waga
    text: 'Mierzy **masę** w gramach (g) albo kilogramach (kg). 1 kg = 1000 g. Jabłko na wadze ma masę 152 g.'
  - id: termometr
    name: Termometr
    text: 'Mierzy **temperaturę** w stopniach Celsjusza (°C). W 0 °C zamarza woda, a w 100 °C wrze (przy zwykłym ciśnieniu powietrza).'
  - id: menzurka
    name: Menzurka (cylinder miarowy)
    text: 'Mierzy **objętość** cieczy w mililitrach (ml). 1 ml = 1 cm³, a 1000 ml = 1 litr. Jak dokładnie odczytać menzurkę – na następnej lekcji.'
  - id: silomierz
    name: Siłomierz
    text: 'Mierzy **siłę** w niutonach (N). Ciężarek ciągnie sprężynę w dół, a ona się wydłuża – im większa siła, tym bardziej.'
  - id: miernik
    name: Miernik uniwersalny
    text: 'Mierzy **napięcie** w woltach (V) i **natężenie prądu** w amperach (A), a także inne wielkości elektryczne. Bateria „paluszek” ma napięcie około 1,5 V.'
```

## Wielkości, jednostki, przyrządy

Każda wielkość fizyczna ma swój **symbol** (literę), swoją **jednostkę** i przyrząd, którym ją mierzymy.

| wielkość | symbol | jednostka | przyrząd |
|---|---|---|---|
| długość | $l$ | metr (m) | linijka, taśma miernicza |
| czas | $t$ | sekunda (s) | stoper, zegar |
| masa | $m$ | kilogram (kg) | waga |
| temperatura | $t$ lub $T$ | stopień Celsjusza (°C) | termometr |
| objętość | $V$ | metr sześcienny (m³), litr (l) | menzurka |
| siła | $F$ | niuton (N) | siłomierz |
| napięcie elektryczne | $U$ | wolt (V) | miernik uniwersalny |

```callout
kind: ciekawostka
title: Stopnie i kelwiny
text: W układzie SI jednostką temperatury jest **kelwin (K)**. Na co dzień i na naszych lekcjach używamy jednak stopni Celsjusza. Różnica temperatur o 1 °C to dokładnie tyle samo co różnica o 1 K.
```

## Przedrostki: kilo, centy, mili

Ten sam metr nie pasuje do wszystkiego. Odległość do innego miasta w metrach to ogromna liczba, a grubość kartki – malutka. Dlatego przed nazwą jednostki dopisujemy **przedrostek**.

| przedrostek | znak | znaczy | przykłady |
|---|---|---|---|
| kilo | k | 1000 razy więcej | 1 km = 1000 m, 1 kg = 1000 g |
| centy | c | 100 razy mniej | 1 cm = 0,01 m |
| mili | m | 1000 razy mniej | 1 mm = 0,001 m, 1 ms = 0,001 s, 1 ml = 0,001 l |

```derivation
title: 'Jak zamieniać jednostki z przedrostkami?'
idea: 'Przedrostek to skrót liczby: kilo znaczy $1000$, centy – $0{,}01$, mili – $0{,}001$. Zamieniamy przedrostek na tę liczbę i mnożymy – sama jednostka (metr, litr) zostaje bez zmian.'
parts:
  - label: 'a) Ile metrów to $2{,}5\ \text{km}$?'
    task: '2{,}5\ \text{km} = \ ?\ \text{m}'
    steps:
      - eq: '2{,}5\ \text{km}'
        op: 'Zamieniamy przedrostek kilo ($\text{k}$) na $1000$'
        why: 'Przedrostek **kilo** znaczy „tysiąc razy więcej”: $1\ \text{km} = 1000\ \text{m}$. Droga $2{,}5\ \text{km}$ to więc $2{,}5$ razy po $1000\ \text{m}$.'
      - eq: '2{,}5 \cdot 1000\ \text{m}'
        op: 'Mnożymy'
        why: 'Mnożenie przez $1000$ przesuwa przecinek o trzy miejsca w prawo. Liczba rośnie – i tak ma być: metr jest dużo mniejszy od kilometra, więc w tej samej drodze mieści się dużo metrów.'
    final: '2{,}5\ \text{km} = 2500\ \text{m}'
  - label: 'b) Ile litrów to $750\ \text{ml}$?'
    task: '750\ \text{ml} = \ ?\ \text{l}'
    steps:
      - eq: '750\ \text{ml}'
        op: 'Zamieniamy przedrostek mili ($\text{m}$) na $0{,}001$'
        why: 'Przedrostek **mili** znaczy „tysiąc razy mniej”: mililitr to tysięczna część litra, czyli $1\ \text{ml} = 0{,}001\ \text{l}$.'
      - eq: '750 \cdot 0{,}001\ \text{l}'
        op: 'Mnożymy'
        why: 'Mnożenie przez $0{,}001$ to to samo co dzielenie przez $1000$ – przecinek przesuwa się o trzy miejsca w lewo. Liczba maleje, bo litr jest dużą jednostką: ta sama ilość wody to mniej niż jeden litr.'
    final: '750\ \text{ml} = 0{,}75\ \text{l}'
result: 'Sposób działa zawsze tak samo: zamień przedrostek na liczbę i pomnóż. Przy zamianie na mniejszą jednostkę liczba rośnie, a przy zamianie na większą – maleje.'
```

```match
title: Połącz przyrząd z wielkością, którą mierzy
pairs:
  - { left: stoper, right: czas }
  - { left: waga, right: masa }
  - { left: termometr, right: temperatura }
  - { left: menzurka, right: objętość }
  - { left: siłomierz, right: siła }
  - { left: miernik uniwersalny, right: napięcie elektryczne }
```

## Doświadczenie do domu: zmierz swój krok

Potrzebujesz: taśmy mierniczej albo linijki, kredy lub kartki do zaznaczenia miejsca.

1. Zaznacz punkt startu. Przejdź zwykłym krokiem **10 kroków** i zaznacz miejsce końca.
2. Zmierz odległość między znakami. Podziel ją przez 10 – to długość Twojego kroku.
3. Policz, ile kroków masz od drzwi domu do furtki albo klatki schodowej. Oblicz tę odległość w metrach.

```reveal
title: Dlaczego mierzymy 10 kroków, a nie jeden?
prompt: Czy nie wystarczy zmierzyć jednego kroku?
hint: Czy każdy Twój krok jest dokładnie taki sam?
answer: 'Kroki są trochę różne – jeden dłuższy, drugi krótszy. Gdy zmierzysz 10 kroków i podzielisz przez 10, dostaniesz **średnią** długość kroku. To ten sam sposób co przy wahadle: mierzymy wiele razy i dzielimy.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: Który zapis jest poprawnym wynikiem pomiaru?
    options:
      - text: 1,45 m
        correct: true
      - text: '1,45'
        feedback: Brakuje jednostki – 1,45 czego?
      - text: dość wysoko
        feedback: To opis, a nie wynik pomiaru.
  - question: Jakim przyrządem zmierzysz masę jabłka?
    options:
      - text: wagą
        correct: true
      - text: siłomierzem
        feedback: Siłomierz mierzy siłę. O związku siły ciężkości i masy porozmawiamy w dalszej części klasy VII.
      - text: menzurką
        feedback: Menzurka mierzy objętość.
  - question: Ile to 3 km?
    options:
      - text: 3000 m
        correct: true
      - text: 300 m
      - text: 0,003 m
        feedback: Kilo znaczy „1000 razy więcej”, a nie mniej.
  - question: Ile to 250 ml?
    options:
      - text: 0,25 l
        correct: true
      - text: 2,5 l
      - text: 25 l
    explanation: |
      Przedrostek mili oznacza tysięczną część ($1\ \text{ml} = 0{,}001\ \text{l}$):

      $$
      250\ \text{ml} = 250 \cdot 0{,}001\ \text{l} = 0{,}25\ \text{l}
      $$

      Tyle mieści zwykły kubek.
  - question: Zaznacz wszystkie jednostki układu SI.
    multiple: true
    options:
      - text: metr
        correct: true
      - text: kilogram
        correct: true
      - text: sekunda
        correct: true
      - text: łokieć
        feedback: To dawna jednostka, różna w różnych miastach.
```

## Podsumowanie

- **Zmierzyć** znaczy porównać wielkość z umówioną **jednostką**.
- **Wynik pomiaru** to liczba z jednostką, np. 152 g, 2,01 s, 38 °C.
- Każda **wielkość fizyczna** ma swój przyrząd: długość – linijka, czas – stoper, masa – waga, temperatura – termometr, objętość – menzurka, siła – siłomierz, napięcie – miernik.
- Przedrostki: **kilo** = 1000, **centy** = 0,01, **mili** = 0,001.
