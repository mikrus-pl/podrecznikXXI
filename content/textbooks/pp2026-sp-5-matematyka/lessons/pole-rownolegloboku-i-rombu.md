---
title: 'Pole równoległoboku i pole rombu'
requirements: ["kl4-6.4.14", "kl4-6.4.13"]
minutes: 45
status: szkic
goals:
  - wyprowadzisz wzór na pole równoległoboku przez przecięcie go i złożenie w prostokąt,
  - zrozumiesz, dlaczego pola równoległoboku nie wolno liczyć jako iloczynu dwóch sąsiednich boków,
  - wyprowadzisz drugi wzór na pole rombu z jego przekątnych i wykorzystasz oba wzory w zadaniach.
keywords: [pole równoległoboku, pole rombu, wysokość równoległoboku, przekątne rombu, wzór na pole]
---

## Płytki w holu i tajemnica pochylonego prostokąta

W nowym domu kultury podłogę w holu wyłożono efektownymi płytkami w kształcie **równoległoboków**. Każda płytka ma dolną krawędź długości $30\text{ cm}$, ukośny bok długości $25\text{ cm}$, a pionowa odległość między jej dolną i górną krawędzią (wysokość) wynosi $20\text{ cm}$.

Lena i Igor chcą policzyć pole jednej płytki. Igor mówi: „Pomnóżmy dwa boki, jak w prostokącie: $30 \cdot 25$”. Lena kręci głową: „Chwileczkę! Wyobraź sobie ramkę sklejoną z czterech słomek. Jeśli zaczniemy ją coraz bardziej przechylać na bok, to długości słomek w ogóle się nie zmienią, ale figura zrobi się cieniutka jak naleśnik i jej pole zmaleje prawie do zera!”.

Lena ma sto procent racji! Długości dwóch sąsiednich boków nie wystarczą do obliczenia pola równoległoboku. Zobaczmy, jak za pomocą jednego prostego cięcia nożyczkami zamienić równoległobok w dobrze znany prostokąt!

## Równoległobok zamienia się w prostokąt

```steps
title: Wyprowadzamy wzór na pole równoległoboku
steps:
  - icon: 📐
    text: 'Mamy równoległobok o podstawie $a$ i opuszczonej na nią wysokości $h$ (zawsze pod kątem prostym!).'
  - icon: ✂️
    text: 'Przetnij równoległobok dokładnie wzdłuż wysokości $h$. Po lewej stronie odcinasz w ten sposób **trójkąt prostokątny**.'
  - icon: ➡️
    text: 'Przesuń odcięty trójkąt w prawo i przyłóż go do prawego ukośnego boku. Ponieważ lewy i prawy bok są równoległe i równej długości, trójkąt pasuje **co do milimetra**, bez żadnej szpary!'
  - icon: 🟩
    text: 'Spójrz na nową figurę: to idealny **prostokąt**! Ma dokładnie taką samą szerokość $a$ (odcięty kawałek dolnego boku wrócił po prawej stronie) oraz wysokość $h$.'
  - title: Gotowy wzór bez wkuwania!
    text: 'Nic nie wyrzuciliśmy i nic nie dołożyliśmy, więc pole równoległoboku jest **dokładnie równe** polu powstałego prostokąta: $P = a \cdot h$.'
done: Teraz już wiesz, skąd bierze się wzór!
```

A co, jeśli równoległobok jest bardzo mocno pochylony, tak że wysokość opuszczona z górnego wierzchołka spada poza podstawę? Wyobraź sobie wtedy stos kartek z zeszytu ułożonych równo w prostokąt, a następnie lekko przesuniętych ukośnie jak schodki. Każda kartka ma tę samą szerokość $a$, a liczba kartek (wysokość $h$) się nie zmienia! Pole jest więc **zawsze** równe $a \cdot h$.

Wróćmy do płytki Leny i Igora: podstawa $a = 30\text{ cm}$, wysokość $h = 20\text{ cm}$. Pole płytki wynosi:

$$P = 30\text{ cm} \cdot 20\text{ cm} = 600\text{ cm}^2$$

Ukośny bok długości $25\text{ cm}$ w ogóle nie był potrzebny do obliczenia pola – przydałby się dopiero do obliczenia **obwodu** płytki!

```callout
kind: zapamietaj
title: Pole równoległoboku
text: |
  Pole równoległoboku o boku $a$ i wysokości $h$ opuszczonej na ten bok (lub jego przedłużenie) wynosi:

  $$P = a \cdot h$$

  Pamiętaj, aby $a$ oraz $h$ były wyrażone w **tej samej jednostce**!
```

## Dwie wysokości – ten sam wynik!

Równoległobok ma dwie pary boków ($a$ i $b$) oraz odpowiadające im dwie wysokości ($h_1$ prostopadłą do $a$ oraz $h_2$ prostopadłą do $b$). Niezależnie od tego, na którym boku „postawisz” równoległobok, jego powierzchnia się nie zmienia:

$$P = a \cdot h_1 = b \cdot h_2$$

To świetna sztuczka do znajdowania nieznanej wysokości! Przykład: równoległobok ma boki $a = 10\text{ cm}$ i $b = 12\text{ cm}$, a wysokość opuszczona na bok $10\text{ cm}$ wynosi $h_1 = 6\text{ cm}$. Jak obliczyć drugą wysokość $h_2$ (opuszczoną na bok $12\text{ cm}$)?

1. Najpierw liczymy pole za pomocą znanej pary: $P = 10\text{ cm} \cdot 6\text{ cm} = 60\text{ cm}^2$.
2. Ta sama figura ma pole $12\text{ cm} \cdot h_2 = 60\text{ cm}^2$.
3. Dzielimy: $h_2 = 60 : 12 = \mathbf{5\text{ cm}}$.

Zauważ logiczną kontrolę: na dłuższy bok ($12\text{ cm}$) zawsze spada krótsza wysokość ($5\text{ cm}$), a na krótszy bok ($10\text{ cm}$) dłuższa wysokość ($6\text{ cm}$)!

## Pole rombu – aż dwa sposoby!

**Sposób 1 (jak każdy równoległobok):** Romb jest równoległobokiem o wszystkich bokach równych $a$. Jeśli znasz jego bok $a$ i wysokość $h$, liczysz dokładnie tak samo:

$$P = a \cdot h$$

**Sposób 2 (z przekątnych – historia latawca Igora):** Igor buduje latawiec w kształcie rombu. Skrzyżował dwa cienkie patyczki długości $e = 60\text{ cm}$ i $f = 40\text{ cm}$ dokładnie w ich środkach, pod **kątem prostym**, a potem naciągnął papier wzdłuż czterech wierzchołków. Nie zna ani długości boku, ani wysokości rombu! Jak obliczy, ile papieru potrzebuje?

```steps
title: Dlaczego pole rombu to połowa iloczynu przekątnych?
steps:
  - icon: 🪁
    text: 'Narysuj romb z jego dwiema przekątnymi $e$ i $f$. Pamiętasz z poprzedniego rozdziału? Przekątne rombu przecinają się **pod kątem prostym** i dzielą na połowy!'
  - icon: ⬜
    text: 'Obrysuj wokół całego rombu duży prostokąt tak, aby jego boki były równoległe do przekątnych i dotykały wszystkich czterech wierzchołków rombu.'
  - icon: 📏
    text: 'Jakie wymiary ma ten duży prostokąt? Jego długość to dokładnie $e$, a szerokość to $f$. Pole dużego prostokąta wynosi więc $e \cdot f$.'
  - icon: 🔺
    text: 'Przekątne podzieliły duży prostokąt na **4 mniejsze prostokąty**. W każdym z nich bok rombu biegnie po przekątnej, dzieląc go idealnie na **dwa identyczne trójkąty**: jeden wewnątrz rombu, jeden poza nim!'
  - title: Wniosek – dokładnie połowa!
    text: 'W rombie siedzą $4$ trójkąty, a na zewnątrz (w narożnikach prostokąta) dokładnie $4$ takie same trójkąty. Pole rombu to więc połowa pola dużego prostokąta: $P = \frac{e \cdot f}{2}$.'
done: Teraz żaden latawiec nie ma przed Tobą tajemnic!
```

Policzmy ilość papieru na latawiec Igora ($e = 60\text{ cm}$, $f = 40\text{ cm}$):

$$P = \frac{60\text{ cm} \cdot 40\text{ cm}}{2} = \frac{2400\text{ cm}^2}{2} = 1200\text{ cm}^2$$

```callout
kind: zapamietaj
title: Dwa wzory na pole rombu
text: |
  1. Gdy znasz **bok $a$ i wysokość $h$**: $P = a \cdot h$.
  2. Gdy znasz **obie przekątne $e$ i $f$**: $P = \frac{e \cdot f}{2}$.

  **Bonus dla kwadratu!** Każdy kwadrat jest rombem, a jego obie przekątne mają tę samą długość $d$. Gdy znasz tylko przekątną kwadratu, obliczysz jego pole wzorem $P = \frac{d \cdot d}{2}$!
```

```callout
kind: uwaga
title: Nie mnóż boku przez przekątną ani boku przez bok ukośny!
text: |
  Wzór $P = \frac{e \cdot f}{2}$ działa dla **rombu** (i każdego czworokąta o prostopadłych przekątnych, np. latawca-deltoidu), ale **NIE działa dla zwykłego równoległoboku**, bo tam przekątne nie są do siebie prostopadłe!
```

## Poćwicz oba wzory

```match
title: Połącz figurę z jej polem
pairs:
  - { left: 'równoległobok o boku 8 cm i wysokości 5 cm', right: '40 cm²' }
  - { left: 'romb o przekątnych 10 cm i 6 cm', right: '30 cm²' }
  - { left: 'romb o boku 7 cm i wysokości 4 cm', right: '28 cm²' }
  - { left: 'kwadrat o przekątnej 8 cm', right: '32 cm²' }
  - { left: 'równoległobok o boku 1,2 dm i wysokości 5 cm', right: '60 cm²' }
```

```reveal
title: Zadanie 1 – pułapka trzech liczb i druga wysokość
prompt: |
  Równoległobok ma boki długości $15\text{ cm}$ oraz $10\text{ cm}$. Wysokość opuszczona na dłuższy bok ($15\text{ cm}$) ma długość $4\text{ cm}$.

  a) Oblicz pole tego równoległoboku.
  b) Oblicz długość drugiej wysokości (opuszczonej na bok $10\text{ cm}$).
hint: 'W podpunkcie a użyj pary (podstawa $15\text{ cm}$, wysokość $4\text{ cm}$). W podpunkcie b podziel obliczone pole przez drugi bok ($10\text{ cm}$).'
answer: |
  a) Mnożymy bok $15\text{ cm}$ przez wysokość na niego opuszczoną ($4\text{ cm}$):
  $$P = 15\text{ cm} \cdot 4\text{ cm} = \mathbf{60\text{ cm}^2}$$

  b) Pole policzone z drugiego boku ($10\text{ cm}$) musi być takie samo:
  $$10\text{ cm} \cdot h_2 = 60\text{ cm}^2 \implies h_2 = 60 : 10 = \mathbf{6\text{ cm}}$$
  (Sprawdzenie: krótszy bok $10\text{ cm}$ ma dłuższą wysokość $6\text{ cm}$ – zgadza się!)
```

```reveal
title: Zadanie 2 – witraż w kształcie rombu
prompt: |
  Lena projektuje szklany witraż złożony z $5$ jednakowych rombów. Każdy romb ma przekątne długości $14\text{ cm}$ i $8\text{ cm}$. Jakie jest łączne pole szkła potrzebnego na wszystkie $5$ rombów?
hint: 'Najpierw oblicz pole jednego rombu ze wzoru $P = \frac{e \cdot f}{2}$ (możesz skrócić przez $2$ przed mnożeniem!), a potem pomnóż wynik przez $5$.'
answer: |
  Pole jednego rombu:
  $$P_1 = \frac{14\text{ cm} \cdot 8\text{ cm}}{2} = 7\text{ cm} \cdot 8\text{ cm} = 56\text{ cm}^2$$

  Łączne pole $5$ rombów:
  $$5 \cdot 56\text{ cm}^2 = \mathbf{280\text{ cm}^2}$$
```

```reveal
title: Zadanie 3 – dwa wzory dla tego samego rombu!
prompt: |
  Romb ma przekątne długości $12\text{ cm}$ i $16\text{ cm}$, a jego bok ma długość $10\text{ cm}$. Jaką wysokość ma ten romb?
hint: 'Policz pole rombu z przekątnych, a potem wykorzystaj wzór $P = a \cdot h$, dzieląc pole przez długość boku!'
answer: |
  1. Obliczamy pole rombu z przekątnych:
  $$P = \frac{12\text{ cm} \cdot 16\text{ cm}}{2} = 6\text{ cm} \cdot 16\text{ cm} = 96\text{ cm}^2$$

  2. Skoro $P = a \cdot h$, to $10\text{ cm} \cdot h = 96\text{ cm}^2$. Dzielimy przez $10$:
  $$h = 96 : 10 = \mathbf{9,6\text{ cm}}$$
```

## Sprawdź się

```quiz
title: Pole równoległoboku i rombu – pięć pytań
questions:
  - question: 'Równoległobok ma boki długości $9\text{ cm}$ i $6\text{ cm}$, a wysokość opuszczona na bok $9\text{ cm}$ ma $4\text{ cm}$. Ile wynosi pole tego równoległoboku?'
    options:
      - text: '$36\text{ cm}^2$'
        correct: true
      - text: '$54\text{ cm}^2$'
        feedback: 'Uwaga! $9 \cdot 6 = 54$ to iloczyn dwóch boków, a w równoległoboku mnożymy bok przez opuszczoną na niego wysokość!'
      - text: '$24\text{ cm}^2$'
        feedback: 'Wysokość $4\text{ cm}$ jest prostopadła do boku $9\text{ cm}$, a nie do boku $6\text{ cm}$.'
      - text: '$18\text{ cm}^2$'
        feedback: 'W równoległoboku NIE dzielimy przez $2$! Po przecięciu składa się w cały prostokąt.'
  - question: 'Ile wynosi pole rombu o przekątnych $9\text{ cm}$ i $8\text{ cm}$?'
    options:
      - text: '$36\text{ cm}^2$'
        correct: true
      - text: '$72\text{ cm}^2$'
        feedback: '$72\text{ cm}^2$ to pole dużego prostokąta opisanego na rombie. Romb zajmuje dokładnie połowę, więc trzeba podzielić przez $2$!'
      - text: '$17\text{ cm}^2$'
      - text: '$34\text{ cm}^2$'
    explanation: 'Podstawiamy do wzoru: $P = \frac{9 \cdot 8}{2} = \frac{72}{2} = 36\text{ cm}^2$.'
  - question: 'Romb ma obwód równy $28\text{ cm}$ i wysokość $5\text{ cm}$. Jakie jest jego pole?'
    options:
      - text: '$35\text{ cm}^2$'
        correct: true
      - text: '$140\text{ cm}^2$'
        feedback: '$28\text{ cm}$ to obwód (cztery boki razem!). Najpierw podziel obwód przez $4$, aby poznać długość jednego boku.'
      - text: '$70\text{ cm}^2$'
      - text: '$17,5\text{ cm}^2$'
    explanation: 'Wszystkie $4$ boki rombu są równe, więc bok ma $a = 28 : 4 = 7\text{ cm}$. Pole wynosi $P = 7 \cdot 5 = 35\text{ cm}^2$.'
  - question: 'Pole rombu wynosi $42\text{ cm}^2$, a jedna z jego przekątnych ma długość $7\text{ cm}$. Jaką długość ma druga przekątna?'
    options:
      - text: '$12\text{ cm}$'
        correct: true
      - text: '$6\text{ cm}$'
        feedback: 'Sprawdź! Jeśli przekątne miałyby $7\text{ cm}$ i $6\text{ cm}$, pole wynosiłoby $\frac{7 \cdot 6}{2} = 21\text{ cm}^2$. Pamiętaj, aby najpierw pomnożyć pole przez $2$!'
      - text: '$14\text{ cm}$'
      - text: '$21\text{ cm}$'
    explanation: 'Pole dużego prostokąta z przekątnych to $2 \cdot 42 = 84\text{ cm}^2$. Druga przekątna ma więc $84 : 7 = 12\text{ cm}$.'
  - question: 'Kwadrat ma przekątną długości $10\text{ cm}$. Jakie jest jego pole?'
    options:
      - text: '$50\text{ cm}^2$'
        correct: true
      - text: '$100\text{ cm}^2$'
        feedback: '$100\text{ cm}^2$ miałby kwadrat o **boku** $10\text{ cm}$, a tu $10\text{ cm}$ to przekątna!'
      - text: '$25\text{ cm}^2$'
      - text: '$40\text{ cm}^2$'
    explanation: 'Kwadrat jest rombem o równych przekątnych $10\text{ cm}$ i $10\text{ cm}$. Pole: $P = \frac{10 \cdot 10}{2} = 50\text{ cm}^2$.'
```

## Podsumowanie

- **Pole równoległoboku** wynosi **$P = a \cdot h$**, ponieważ po odcięciu trójkąta wzdłuż wysokości i przesunięciu go na drugą stronę równoległobok zamienia się w prostokąt o bokach $a$ i $h$.
- Nigdy nie mnóż podstawy przez ukośny bok równoległoboku – zawsze mnóż bok przez **wysokość do niego prostopadłą** (w tej samej jednostce!).
- **Pole rombu** możesz policzyć na dwa sposoby: z boku i wysokości (**$P = a \cdot h$**) albo z przekątnych (**$P = \frac{e \cdot f}{2}$**), bo romb zajmuje dokładnie połowę prostokąta opisanego na jego prostopadłych przekątnych.
- Wzór $P = \frac{d \cdot d}{2}$ pozwala obliczyć pole **kwadratu**, gdy znasz tylko jego przekątną!
