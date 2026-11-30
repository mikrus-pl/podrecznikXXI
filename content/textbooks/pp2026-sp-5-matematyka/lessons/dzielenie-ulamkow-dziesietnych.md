---
title: 'Dzielenie ułamków dziesiętnych'
requirements: ["kl4-6.1.28.b"]
minutes: 45
status: szkic
goals:
  - podzielisz ułamek dziesiętny przez liczbę naturalną w pamięci i sposobem pisemnym (również z dopisywaniem zer),
  - wyjaśnisz, dlaczego przesunięcie przecinka o tyle samo miejsc w dzielnej i dzielniku nie zmienia wyniku dzielenia,
  - podzielisz dowolną liczbę przez ułamek dziesiętny, sprowadzając zadanie do dzielenia przez liczbę naturalną,
  - zrozumiesz, dlaczego dzielenie przez liczbę mniejszą od 1 daje wynik większy od dzielnej.
keywords: [dzielenie ułamków dziesiętnych, dzielenie pisemne, przesuwanie przecinka, rozszerzanie ułamka, dzielenie przez ułamek mniejszy od 1]
---

## Domowa lemoniada i rachunek za pizzę

Bartek i Maja przygotowali na piknik klasowy wielki dzbanek domowej lemoniady – dokładnie **$4{,}5\text{ l}$**. Chcą ją rozlać do jednakowych butelek o pojemności **$0{,}5\text{ l}$**. Ile butelek napełnią?

Po pikniku czworo przyjaciół zamówiło wspólną pizzę za **$18{,}60\text{ zł}$** i postanowiło podzielić rachunek dokładnie po równo. Ile złotych powinien zapłacić każdy z nich?

Zobacz: mamy tu **dwa rodzaje dzielenia**:
1. Dzielenie ułamka dziesiętnego przez **liczbę naturalną**: $18{,}60 : 4$.
2. Dzielenie przez **ułamek dziesiętny**: $4{,}5 : 0{,}5$.

Oba są znacznie prostsze, niż wyglądają na pierwszy rzut oka!

## Część 1: Dzielenie ułamka dziesiętnego przez liczbę naturalną

Zacznijmy od rachunku za pizzę: **$18{,}6 : 4$**. Dzielimy pisemnie dokładnie tak jak liczby naturalne, pamiętając o dwóch prostych zasadach:
- W chwili, gdy podczas dzielenia **przekraczasz przecinek** w dzielnej, natychmiast **stawiasz przecinek w wyniku**!
- Jeśli skończyły się cyfry, a nadal została reszta, **dopisz zero na końcu** po przecinku i dziel dalej!

```steps
title: 'Dzielenie pisemne: 18,6 : 4'
steps:
  - icon: 1️⃣
    text: 'Dzielimy część całkowitą: w $18$ czwórka mieści się **$4$ razy** ($4 \cdot 4 = 16$). Zostaje reszta $18 - 16 = 2$.'
  - icon: 📍
    text: 'Teraz chcemy spisać kolejną cyfrę ($6$), ale stoi ona **za przecinkiem**! Dlatego właśnie w tym momencie stawiamy **przecinek w wyniku**: mamy już **$4,$**.'
  - icon: 2️⃣
    text: 'Spisujemy $6$ obok reszty $2$ i dostajemy $26$. Dzielimy: $26 : 4 = \mathbf{6}$ ($6 \cdot 4 = 24$), zostaje reszta $2$. W wyniku mamy **$4{,}6$**.'
  - icon: 0️⃣
    text: 'Cyfry się skończyły, ale reszta ($2$) nie jest zerem! Ponieważ $18{,}6 = 18{,}60$, dopisujemy na końcu **$0$** i spisujemy je obok reszty: mamy $20$.'
  - icon: ✅
    text: 'Dzielimy $20 : 4 = \mathbf{5}$ (bez reszty!). Wynik: **$4{,}65\text{ zł}$**. Sprawdźmy mnożeniem: $4{,}65 \cdot 4 = 18{,}60$ – zgadza się co do grosza!'
done: Rozumiem!
```

Ten sam trik z dopisywaniem zer pozwala podzielić jedną liczbę naturalną przez drugą bez zostawiania reszty! Zobaczmy na przykładzie **$7 : 4$**:

```derivation
title: 'Dzielenie liczb naturalnych bez reszty: 7 : 4'
intro: 'Zapisujemy liczbę $7$ jako $7{,}00$ i dzielimy kolejno całości, części dziesiąte i setne.'
steps:
  - label: 'Krok 1 – Dzielimy całości'
    eq: '7 : 4 = 1\text{ reszty }3'
    op: 'Stawiamy przecinek w wyniku i dopisujemy zero do reszty'
    why: 'Przekraczamy przecinek w liczbie $7{,}00$, więc resztę $3$ zamieniamy na $30$ części dziesiątych.'
  - label: 'Krok 2 – Dzielimy części dziesiąte'
    eq: '30 : 4 = 7\text{ reszty }2'
    note: 'W wyniku mamy już $1{,}7$.'
    op: 'Dopisujemy kolejne zero do reszty $2$'
    why: 'Dwie dziesiąte to $20$ setnych – teraz dzielenie zakończy się bez reszty.'
  - label: 'Krok 3 – Dzielimy części setne'
    eq: '20 : 4 = 5'
    op: 'Odczytujemy pełny iloraz'
    why: 'Reszta wynosi $0$, więc dopisujemy cyfrę $5$ w rzędzie setnych.'
  - label: 'Krok 4 – Wynik'
    eq: '7 : 4 = 1{,}75'
result: 'Dzięki dopisaniu zer po przecinku dostajemy dokładny wynik **$1{,}75$** (sprawdzenie: $1{,}75 \cdot 4 = 7$).'
```

```callout
kind: uwaga
title: Nie gub zer po przecinku!
text: 'Co gdy część całkowita jest mniejsza niż dzielnik, na przykład **$2{,}4 : 6$** albo **$0{,}18 : 3$**? W liczbie $2{,}4$ szóstka mieści się w całościach **$0$ razy**, więc najpierw wpisujemy **$0,$**, a dopiero potem dzielimy $24 : 6 = 4$ i mamy **$0{,}4$**! W przykładzie **$0{,}18 : 3$** najpierw $0 : 3 = 0$, potem po przecinku $1 : 3 = \mathbf{0}$ (nie pomijaj tego zera!), a dopiero $18 : 3 = 6$ – wynik to **$0{,}06$**! Zawsze sprawdź mnożeniem: $0{,}06 \cdot 3 = 0{,}18$!'
```

## Część 2: Dzielenie przez ułamek dziesiętny – dlaczego przesuwanie przecinka działa?

Wróćmy do lemoniady Bartka i Mai: **$4{,}5 : 0{,}5$**. Jak podzielić liczbę przez ułamek dziesiętny? Wystarczy przesunąć przecinek o **tyle samo miejsc w prawo w OBU liczbach**, aż druga liczba (dzielnik!) stanie się liczbą naturalną:

$$
4{,}5 : 0{,}5 = 45 : 5
$$

Teraz dzielimy już zwykłe liczby naturalne i od razu dostajemy **$9$** butelek!

Ale zatrzymaj się na chwilę! **Dlaczego w ogóle wolno tak zrobić?!**

```scene
model: matematyka/pas-rzedow
title: Dzielna i dzielnik jadą razem
caption: Wybierz dzielenie i przesuwaj obie liczby o tyle samo kolumn w lewo. Patrz na wynik pod tabelą – iloraz się nie zmienia.
height: 440
params: { tryb: dzielenie, para: '4.5:0.5', przesun: 0 }
controls:
  - id: para
    label: Dzielenie
    type: choice
    value: '4.5:0.5'
    options:
      - { value: '4.5:0.5', label: '4,5 : 0,5' }
      - { value: '1.35:0.5', label: '1,35 : 0,5' }
      - { value: '6:0.25', label: '6 : 0,25' }
      - { value: '9.6:0.4', label: '9,6 : 0,4' }
      - { value: '30:1.2', label: '30 : 1,2' }
  - id: przesun
    label: Obie liczby
    type: choice
    value: 0
    options:
      - { value: 0, label: bez zmian }
      - { value: 1, label: '· 10' }
      - { value: 2, label: '· 100' }
      - { value: 3, label: '· 1000' }
steps:
  - title: 'Lemoniada – 4,5 : 0,5'
    text: 'Dzielnik $0{,}5$ ma jedną cyfrę po przecinku. Przez taką liczbę trudno dzielić w pamięci.'
    focus: dzielnik
    state: { para: '4.5:0.5', przesun: 0 }
  - title: Obie liczby · 10
    text: 'Obie liczby jadą o jedną kolumnę w lewo. Teraz mamy $45 : 5 = 9$ – dzielnik jest liczbą naturalną.'
    focus: iloraz
    state: { para: '4.5:0.5', przesun: 1 }
  - title: A gdyby · 100?
    text: '$450 : 50$ to też $9$. Ile razy powiększymy obie liczby, nie ma znaczenia – iloraz zostaje ten sam. Wystarczy, że dzielnik straci przecinek.'
    state: { para: '4.5:0.5', przesun: 2 }
  - title: 'Dzielna z przecinkiem – 1,35 : 0,5'
    text: 'Patrzymy tylko na dzielnik: $0{,}5$ – jedna cyfra po przecinku. Po przesunięciu $13{,}5 : 5 = 2{,}7$. Przecinek w dzielnej może zostać.'
    focus: dzielna
    state: { para: '1.35:0.5', przesun: 1 }
  - title: '6 : 0,25 – za mało'
    text: 'Po jednym przesunięciu dzielnik to $2{,}5$ – nadal ma przecinek. Trzeba przesunąć dalej.'
    focus: dzielnik
    state: { para: '6:0.25', przesun: 1 }
  - title: '600 : 25 = 24'
    text: 'Po dwóch przesunięciach: $600 : 25 = 24$. W puste kolumny dzielnej weszły zera.'
    focus: zera
    state: { para: '6:0.25', przesun: 2 }
  - title: Twoja kolej
    text: 'Wybierz $9{,}6 : 0{,}4$ i $30 : 1{,}2$. O ile kolumn trzeba przesunąć obie liczby? Jaki wyjdzie iloraz?'
    state: { para: '9.6:0.4', przesun: 0 }
parts:
  - id: dzielna
    name: Dzielna
    text: Liczba, którą dzielimy. Przesuwa się razem z dzielnikiem.
  - id: dzielnik
    name: Dzielnik
    text: Liczba, przez którą dzielimy. Przesuwamy obie liczby, aż dzielnik nie będzie miał przecinka.
  - id: przecinek
    name: Przecinek
    text: Stoi w miejscu. Obie liczby przesuwają się o tyle samo kolumn – czyli obie mnożymy przez $10$, $100$ albo $1000$.
  - id: zera
    name: Dopisane zera
    text: 'Gdy dzielnej brakuje cyfr, puste kolumny wypełniamy zerami: $6 = 6{,}00$, więc $6 \cdot 100 = 600$.'
  - id: iloraz
    name: Iloraz
    text: 'Wynik dzielenia. Zostaje ten sam – tak jak wartość ułamka po rozszerzeniu: $\frac{4{,}5}{0{,}5} = \frac{45}{5}$.'
```

Wyjaśniają to jednocześnie dwie bardzo proste obserwacje:
1. **Rozszerzanie ułamka!** Kreska ułamkowa oznacza dzielenie, więc zapis $4{,}5 : 0{,}5$ to dokładnie to samo co ułamek $\frac{4{,}5}{0{,}5}$. Gdy mnożymy licznik i mianownik przez tę samą liczbę ($10$), wartość ułamka ani drgnie.
2. **Zmiana jednostek!** Ile butelek $0{,}5\text{ l}$ napełnisz z $4{,}5\text{ l}$ lemoniady? Gdy zamiast w litrach zmierzysz wszystko w dziesiątych częściach litra (czyli w $100\text{ ml}$), masz **$45$** miarek lemoniady rozlewanych do butelek po **$5$** miarek. Liczba napełnionych butelek nie zmieniła się ani trochę: $45 : 5 = \mathbf{9}$ butelek!

```derivation
title: 'Dlaczego przesuwanie przecinka nie zmienia ilorazu?'
intro: 'Zapiszmy dzielenie $4{,}5 : 0{,}5$ za pomocą kreski ułamkowej i rozszerzmy ułamek przez $10$.'
steps:
  - label: 'Krok 1 – Zapisujemy dzielenie jako ułamek'
    eq: '4{,}5 : 0{,}5 = \frac{4{,}5}{0{,}5}'
    op: 'Mnożymy licznik i mianownik przez $10$'
    why: 'Rozszerzenie ułamka przez tę samą liczbę nie zmienia jego wartości, a usuwa przecinek z mianownika.'
  - label: 'Krok 2 – Rozszerzenie przez $10$'
    eq: '\frac{4{,}5 \cdot 10}{0{,}5 \cdot 10} = \frac{45}{5}'
    op: 'Dzielimy otrzymane liczby naturalne'
    why: 'Dzielnik jest już liczbą naturalną ($5$), więc łatwo obliczamy iloraz w pamięci.'
  - label: 'Krok 3 – Wynik'
    eq: '\frac{45}{5} = 9'
result: 'Iloraz się nie zmienił: z $4{,}5\text{ l}$ lemoniady napełnimy dokładnie **$9$** półlitrowych butelek.'
```

A gdy dzielisz przez liczbę z dwiema cyframi po przecinku, rozszerzasz ułamek przez **$100$** (przecinek o 2 miejsca w prawo w obu liczbach), a przy trzech cyfrach – przez **$1000$**!

```steps
title: 'Trzy różne przypadki przesuwania przecinka'
steps:
  - icon: 🍋
    text: '**Tyle samo cyfr po przecinku**: $4{,}5 : 0{,}5$. Przesuwamy przecinek o **1 miejsce w prawo** w obu liczbach ($\cdot 10$): $45 : 5 = \mathbf{9}$.'
  - icon: 📏
    text: '**W pierwszej liczbie przecinek nadal zostaje**: $1{,}35 : 0{,}5$. Patrzysz TYLKO na **dzielnik** ($0{,}5$ ma 1 cyfrę po przecinku!), więc przesuwasz przecinek o **1 miejsce w prawo** w obu liczbach: $13{,}5 : 5$. Teraz dzielisz przez naturalną piątkę i dostajesz **$2{,}7$**! (Sprawdzenie: $2{,}7 \cdot 0{,}5 = 1{,}35$.)'
  - icon: 0️⃣
    text: '**W pierwszej liczbie brakuje cyfr**: $6 : 0{,}25$. Dzielnik ($0{,}25$) ma **2 cyfry** po przecinku, więc mnożymy obie liczby przez $100$ ($6 = 6{,}00$): $600 : 25 = \mathbf{24}$! (Sprawdzenie: $24 \cdot 0{,}25 = 6$.)'
  - icon: ✅
    text: '**Złota zasada**: zawsze patrz na **drugą liczbę** (dzielnik). Przesuń przecinek w obu liczbach w prawo o tyle miejsc, ile cyfr po przecinku ma dzielnik!'
done: Rozumiem ten trik!
```

```callout
kind: zapamietaj
title: Dzielenie przez liczbę mniejszą od 1 POWIĘKSZA wynik!
text: 'Może się wydawać dziwne, że $6 : 0{,}25 = 24$ (wynik jest większy niż $6$!), a $4{,}5 : 0{,}5 = 9$ (wynik jest dwa razy większy niż $4{,}5$!). Ale pomyśl o znaczeniu dzielenia: pytamy, **ile razy mała miarka mieści się w całości**! W $6$ litrach soku zmieści się aż **$24$** ćwierćlitrowe kubki ($0{,}25\text{ l}$), a w $4{,}5$ litra zmieści się **$9$** półlitrowych butelek ($0{,}5\text{ l}$). Im mniejsze butelki, tym **więcej** ich napełnisz!'
```

```callout
kind: wskazowka
title: Sprytne dzielenie w pamięci przez 0,5 i 0,25
text: 'Podzielenie liczby przez **$0{,}5$** ($\frac{1}{2}$) to dokładnie to samo co **pomnożenie jej przez $2$** ($14 : 0{,}5 = 28$). Podzielenie liczby przez **$0{,}25$** ($\frac{1}{4}$) to to samo co **pomnożenie jej przez $4$** ($7 : 0{,}25 = 28$)!'
```

## Twoja kolej

```match
title: 'Połącz dzielenie przez ułamek z równoważnym dzieleniem przez liczbę naturalną'
pairs:
  - { left: '$4{,}5 : 0{,}5$', right: '$45 : 5$' }
  - { left: '$1{,}35 : 0{,}5$', right: '$13{,}5 : 5$' }
  - { left: '$6 : 0{,}25$', right: '$600 : 25$' }
  - { left: '$3{,}6 : 0{,}12$', right: '$360 : 12$' }
  - { left: '$0{,}72 : 0{,}08$', right: '$72 : 8$' }
```

```reveal
title: 'Zadanie 1 – dzielenie przez liczbę naturalną'
prompt: 'Oblicz i sprawdź każdy wynik mnożeniem: a) $13{,}8 : 4$, b) $0{,}24 : 6$, c) $9 : 8$.'
hint: 'W przykładach a) i c) dopisz zera na końcu po przecinku, aż reszta wyniesie $0$. W przykładzie b) pamiętaj o zerze w częściach dziesiątych!'
steps:
  - label: 'Podpunkt a) – Dopisujemy zero pomocnicze ($13{,}8 = 13{,}80$)'
    eq: '13{,}80 : 4 = 3{,}45'
    note: 'Kolejno: $13 : 4 = 3$ r. $1$, po przecinku $18 : 4 = 4$ r. $2$, a na końcu $20 : 4 = 5$.'
    op: 'Sprawdzamy wynik mnożeniem'
    why: 'Iloczyn wyniku i dzielnika musi odtworzyć dzielną $13{,}80$.'
  - eq: '3{,}45 \cdot 4 = 13{,}80'
  - label: 'Podpunkt b) – Nie gubimy zera w częściach dziesiątych'
    eq: '0{,}24 : 6 = 0{,}04'
    note: 'W całościach $0 : 6 = 0$, w dziesiątych $2 : 6 = 0$, a dopiero w setnych $24 : 6 = 4$.'
    op: 'Sprawdzamy wynik mnożeniem'
    why: 'Mnożenie potwierdza właściwe miejsce przecinka.'
  - eq: '0{,}04 \cdot 6 = 0{,}24'
  - label: 'Podpunkt c) – Dopisujemy zera po przecinku ($9 = 9{,}000$)'
    eq: '9 : 8 = 1\text{ reszty }1'
    op: 'Stawiamy przecinek i dzielimy kolejne rzędy po przecinku'
    why: 'Kolejno dostajemy $10 : 8 = 1$ r. $2$ (dziesiąte), $20 : 8 = 2$ r. $4$ (setne) oraz $40 : 8 = 5$ (tysięczne).'
  - eq: '9{,}000 : 8 = 1{,}125'
    note: 'Sprawdzenie mnożeniem: $1{,}125 \cdot 8 = 9$.'
result: 'Wyniki: a) **$3{,}45$**, b) **$0{,}04$**, c) **$1{,}125$**.'
```

```reveal
title: 'Zadanie 2 – przesuń przecinek w obu liczbach i oblicz'
prompt: 'Oblicz: a) $7{,}2 : 0{,}9$, b) $1{,}44 : 1{,}2$, c) $15 : 0{,}06$.'
hint: 'Najpierw sprawdź, ile cyfr po przecinku ma dzielnik (druga liczba), i przesuń przecinek o tyle samo miejsc w prawo w obu liczbach.'
steps:
  - label: 'Podpunkt a) – Dzielnik $0{,}9$ ma $1$ cyfrę po przecinku'
    eq: '7{,}2 : 0{,}9'
    op: 'Mnożymy obie liczby przez $10$ (przecinek o $1$ miejsce w prawo)'
    why: 'Usuwamy przecinek z dzielnika, nie zmieniając wartości ilorazu.'
  - eq: '72 : 9 = 8'
  - label: 'Podpunkt b) – Dzielnik $1{,}2$ ma $1$ cyfrę po przecinku'
    eq: '1{,}44 : 1{,}2'
    op: 'Przesuwamy przecinek o $1$ miejsce w prawo w obu liczbach'
    why: 'W pierwszej liczbie przecinek może zostać – ważne, że dzielnik $12$ jest już liczbą naturalną.'
  - eq: '14{,}4 : 12 = 1{,}2'
    note: 'Sprawdzenie mnożeniem: $1{,}2 \cdot 1{,}2 = 1{,}44$.'
  - label: 'Podpunkt c) – Dzielnik $0{,}06$ ma $2$ cyfry po przecinku'
    eq: '15 : 0{,}06'
    op: 'Mnożymy obie liczby przez $100$ (dopisujemy dwa zera do $15$)'
    why: 'Ponieważ $15 = 15{,}00$, po przesunięciu przecinka o $2$ miejsca w prawo otrzymujemy $1500 : 6$.'
  - eq: '1500 : 6 = 250'
    note: 'Sprawdzenie mnożeniem: $250 \cdot 0{,}06 = 15$.'
result: 'Wyniki: a) **$8$**, b) **$1{,}2$**, c) **$250$**.'
```

```reveal
title: 'Zadanie 3 – orzechy włoskie na wagę'
prompt: 'Bartek kupił na targu $1{,}8\text{ kg}$ orzechów włoskich i zapłacił dokładnie $58{,}50\text{ zł}$. Ile złotych kosztował jeden kilogram tych orzechów?'
hint: 'Podziel zapłaconą kwotę przez masę w kilogramach: $58{,}5 : 1{,}8$. Najpierw przesuń przecinek o jedno miejsce w prawo w obu liczbach!'
steps:
  - label: 'Krok 1 – Zapisujemy dzielenie ceny przez masę'
    eq: '58{,}5 : 1{,}8'
    op: 'Przesuwamy przecinek o $1$ miejsce w prawo w obu liczbach'
    why: 'Dzielnik $1{,}8$ ma $1$ cyfrę po przecinku, więc mnożymy obie liczby przez $10$, aby dzielić przez $18$.'
  - label: 'Krok 2 – Dzielimy pisemnie $585 : 18$ (setki i dziesiątki)'
    eq: '585 : 18'
    note: 'Najpierw $58 : 18 = 3$ ($3 \cdot 18 = 54$, reszta $4$).'
    op: 'Spisujemy cyfrę $5$ obok reszty $4$ i dzielimy $45 : 18$'
    why: 'Kontynuujemy dzielenie kolejnych cyfr części całkowitej.'
  - label: 'Krok 3 – Dzielimy jedności ($45 : 18$)'
    eq: '45 : 18 = 2\text{ reszty }9'
    note: 'Mamy $2 \cdot 18 = 36$, więc w wyniku jest już $32$.'
    op: 'Stawiamy przecinek w wyniku i dopisujemy zero do reszty $9$'
    why: 'Została niezerowa reszta $9$, więc przechodzimy do części dziesiątych ($90$ dziesiątych).'
  - label: 'Krok 4 – Dzielimy części dziesiąte'
    eq: '90 : 18 = 5'
    op: 'Zapisujemy pełną cenę za $1\text{ kg}$ orzechów'
    why: 'Reszta wynosi już $0$, a sprawdzenie $32{,}5 \cdot 1{,}8 = 58{,}5$ potwierdza wynik.'
  - eq: '585 : 18 = 32{,}5'
result: 'Jeden kilogram orzechów włoskich kosztował **$32{,}50\text{ zł}$**.'
```

## Sprawdź się

```quiz
title: 'Dzielenie ułamków dziesiętnych – pięć pytań'
questions:
  - question: 'Ile wynosi iloraz $0{,}36 : 9$?'
    options:
      - text: '$0{,}04$'
        correct: true
      - text: '$0{,}4$'
        feedback: 'Sprawdź mnożeniem: $0{,}4 \cdot 9 = 3{,}6$, a nie $0{,}36$! Brakuje zera w częściach dziesiątych.'
      - text: '$4$'
      - text: '$0{,}004$'
    explanation: |
      Dzielimy kolejne rzędy po kolei: w całościach $0 : 9 = 0$, a po przecinku w częściach dziesiątych $3 : 9 = 0$.

      Dopiero w częściach setnych dzielimy $36$ przez $9$:

      $$
      36 : 9 = 4
      $$

      Dlatego wynik to:

      $$
      0{,}36 : 9 = 0{,}04
      $$
  - question: 'Które z poniższych działań ma taki sam wynik jak $2{,}4 : 0{,}06$?'
    options:
      - text: '$240 : 6$'
        correct: true
      - text: '$24 : 6$'
        feedback: 'Przesunięto przecinek o 1 miejsce w dzielnej, ale aż o 2 miejsca w dzielniku! W obu liczbach trzeba przesunąć o tyle samo miejsc.'
      - text: '$24 : 0{,}6$'
        feedback: 'To jest również równoważne, ale jeszcze nie usunęło przecinka z dzielnika – właściwy krok z liczbą naturalną w dzielniku to $240 : 6$!'
      - text: '$2400 : 6$'
    explanation: |
      Dzielnik $0{,}06$ ma $2$ cyfry po przecinku, więc mnożymy obie liczby przez $100$:

      $$
      2{,}4 \cdot 100 = 240
      $$

      $$
      0{,}06 \cdot 100 = 6
      $$

      Otrzymujemy równoważne dzielenie przez liczbę naturalną:

      $$
      240 : 6 = 40
      $$
  - question: 'Ile wynosi wynik działania $3{,}2 : 0{,}4$?'
    options:
      - text: '$8$'
        correct: true
      - text: '$0{,}8$'
        feedback: 'Przesuń przecinek o $1$ miejsce w obu liczbach: dostajemy $32 : 4 = 8$. Sprawdź: $8 \cdot 0{,}4 = 3{,}2$!'
      - text: '$80$'
      - text: '$0{,}08$'
    explanation: 'Po rozszerzeniu przez $10$ otrzymujemy $32 : 4 = 8$.'
  - question: 'Ile kubeczków o pojemności $0{,}25\text{ l}$ można napełnić z kartonu zawierającego $2\text{ l}$ soku?'
    options:
      - text: '$8$'
        correct: true
      - text: '$0{,}5$'
        feedback: 'Policzono mnożenie $2 \cdot 0{,}25$ zamiast dzielenia $2 : 0{,}25$!'
      - text: '$4$'
        feedback: 'Cztery kubeczki to tylko $1\text{ l}$ soku, a mamy $2\text{ l}$!'
      - text: '$80$'
    explanation: |
      Dzielnik $0{,}25$ ma $2$ cyfry po przecinku, więc mnożymy obie liczby przez $100$:

      $$
      2 : 0{,}25 = 200 : 25
      $$

      Dzielimy otrzymane liczby naturalne:

      $$
      200 : 25 = 8
      $$

      W każdym litrze mieszczą się $4$ ćwierćlitrowe kubeczki, więc w $2$ litrach zmieści się $8$ kubeczków.
  - question: 'Zaznacz wszystkie równości **prawdziwe**.'
    multiple: true
    options:
      - text: '$5 : 2 = 2{,}5$'
        correct: true
      - text: '$1{,}5 : 0{,}5 = 3$'
        correct: true
      - text: '$0{,}12 : 0{,}3 = 0{,}4$'
        correct: true
      - text: '$4 : 0{,}2 = 2$'
        feedback: 'Po przesunięciu przecinka o $1$ miejsce dostajemy $40 : 2 = 20$! W czterech całościach mieści się aż $20$ kawałków po $0{,}2$.'
      - text: '$2{,}5 : 0{,}05 = 5$'
        feedback: 'Przesuwamy przecinek o $2$ miejsca w obu liczbach: $250 : 5 = 50$!'
```

## Podsumowanie

- Dzieląc ułamek dziesiętny przez liczbę naturalną sposobem pisemnym, stawiamy przecinek w wyniku w chwili przekroczenia przecinka w dzielnej; jeśli zostaje reszta, dopisujemy zera na końcu dzielnej.
- Dzieląc przez ułamek dziesiętny, przesuwamy przecinek **o tyle samo miejsc w prawo w obu liczbach**, tak aby **dzielnik** (druga liczba) stał się liczbą naturalną.
- Przesuwanie przecinka w obu liczbach działa, ponieważ oznacza rozszerzenie ułamka $\frac{\text{dzielna}}{\text{dzielnik}}$ przez $10$, $100$ lub $1000$, co nie zmienia ilorazu.
- Dzielenie liczby dodatniej przez ułamek mniejszy od $1$ daje wynik **większy** od dzielnej, a każdy wynik dzielenia warto błyskawicznie sprawdzić **mnożeniem**.
