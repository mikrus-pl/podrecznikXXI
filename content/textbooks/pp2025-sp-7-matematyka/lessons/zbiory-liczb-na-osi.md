---
title: Zbiory liczb na osi liczbowej
requirements: ["kl7-8.X.1"]
minutes: 45
status: szkic
goals:
  - zaznaczysz na osi liczbowej zbiór liczb spełniających warunek, np. $x \ge 1{,}5$ albo $x < -\frac{3}{4}$,
  - odróżnisz kółko pełne od pustego i wyjaśnisz, skąd ta różnica,
  - odczytasz warunek z gotowego rysunku i sprawdzisz, czy liczba należy do zbioru.
keywords: [oś liczbowa, zbiór liczb, nierówność, kółko pełne, kółko puste, półprosta, liczba graniczna]
---

## Ile liczb spełnia warunek?

Na zjeżdżalnię w aquaparku wpuszcza się osoby, które mają co najmniej $1{,}5\ \text{m}$ wzrostu. Jeśli wzrost w metrach oznaczymy literą $x$, warunek zapiszemy krótko:

$$
x \ge 1{,}5
$$

Które liczby spełniają ten warunek? $1{,}5$ – tak. $1{,}6$, $1{,}75$, $2$ – też. A także $1{,}51$, $1{,}501$ i każda liczba większa od $1{,}5$. Takich liczb jest nieskończenie wiele i nie da się ich wypisać. Można je za to **narysować** na osi liczbowej.

## Rysujemy zbiór krok po kroku

```scene
model: matematyka/zbior-na-osi
title: Liczby spełniające warunek
caption: 'Wybierz znak nierówności. Trójkąt pod osią to liczba próbna – przeciągnij go albo użyj suwaka i sprawdź, czy liczba spełnia warunek.'
height: 420
params: { min: -3, max: 4, podzialka: 0.5, granica: 1.5 }
controls:
  - id: znak
    label: Znak
    type: choice
    value: "≥"
    options:
      - { value: "<", label: "<" }
      - { value: "≤", label: "≤" }
      - { value: ">", label: ">" }
      - { value: "≥", label: "≥" }
  - { id: x, label: Liczba próbna, type: slider, min: -3, max: 4, step: 0.05, value: 2 }
  - { id: lupa, label: Lupa przy granicy, type: toggle, value: false }
steps:
  - title: Liczba graniczna
    text: 'Najpierw zaznaczamy na osi liczbę $1{,}5$ z warunku $x \ge 1{,}5$. To **liczba graniczna** – od niej zaczyna się zbiór.'
    state: { znak: "≥", granica: 1.5, etap: 0, x: 2, lupa: false, podzialka: 0.5 }
    focus: granica
  - title: Kółko pełne
    text: 'Czy sama liczba $1{,}5$ spełnia warunek? $1{,}5 \ge 1{,}5$ – tak, bo znak $\ge$ dopuszcza równość. Zaznaczamy ją **pełnym** kółkiem.'
    state: { znak: "≥", granica: 1.5, etap: 1, x: 1.5, lupa: false, podzialka: 0.5 }
    focus: kolko
  - title: W prawo bez końca
    text: 'Warunek spełniają też wszystkie liczby większe od $1{,}5$, czyli leżące na prawo od niej. Zamalowujemy półprostą ze strzałką – liczby ciągną się bez końca.'
    state: { znak: "≥", granica: 1.5, etap: 2, x: 2.5, lupa: false, podzialka: 0.5 }
    focus: polprosta
  - title: Pod lupą
    text: 'Powiększamy okolicę $1{,}5$. Liczba $1{,}49$ nie spełnia warunku, a $1{,}5$ i wszystkie liczby na prawo od niej – tak. Zbiór zaczyna się dokładnie w kółku.'
    state: { znak: "≥", granica: 1.5, etap: 2, x: 1.45, lupa: true, podzialka: 0.5 }
    focus: lupa
  - title: Znak większości bez równości
    text: 'Dla $x > 1{,}5$ sama liczba $1{,}5$ nie spełnia warunku, bo $1{,}5 > 1{,}5$ to fałsz. Kółko jest **puste**. Pod lupą widać, że $1{,}51$ już należy – liczby zaczynają się tuż za kółkiem.'
    state: { znak: ">", granica: 1.5, etap: 2, x: 1.5, lupa: true, podzialka: 0.5 }
    focus: kolko
  - title: x < −3/4
    text: 'Teraz warunek $x < -\frac{3}{4}$, czyli $x < -0{,}75$. Kółko puste, bo równości nie ma. Liczby mniejsze leżą **na lewo**, więc półprosta biegnie w lewo.'
    state: { znak: "<", granica: "-3/4", etap: 2, x: -2, lupa: false, podzialka: 0.25 }
    focus: polprosta
  - title: Uwaga na liczby ujemne
    text: 'Czy $-0{,}5$ spełnia warunek $x < -\frac{3}{4}$? Na osi $-0{,}5$ leży na prawo od $-0{,}75$, więc jest to liczba **większa**. Nie należy do zbioru.'
    state: { znak: "<", granica: "-3/4", etap: 2, x: -0.5, lupa: false, podzialka: 0.25 }
    focus: punkt
  - title: Twoja kolej
    text: 'Zmień znak na $\le$. Co się zmieni na rysunku? Przeciągnij liczbę próbną na $-0{,}75$ i sprawdź.'
    state: { znak: "<", granica: "-3/4", etap: 2, x: -1, lupa: false, podzialka: 0.25 }
parts:
  - id: warunek
    name: Warunek
    text: 'Nierówność, którą mają spełniać liczby zbioru. Pod nią – opis rysunku słowami.'
  - id: granica
    name: Liczba graniczna
    text: 'Liczba z warunku. Od niej zaczyna się zbiór.'
  - id: kolko
    name: Kółko
    text: 'Pełne – liczba graniczna należy do zbioru ($\le$, $\ge$). Puste – nie należy ($<$, $>$).'
  - id: polprosta
    name: Półprosta
    text: 'Wszystkie liczby, które spełniają warunek. Strzałka oznacza, że ciągną się bez końca.'
  - id: os
    name: Oś liczbowa
    text: 'Liczby większe leżą na prawo, mniejsze – na lewo.'
  - id: punkt
    name: Liczba próbna
    text: 'Podstawiamy ją do warunku. Prawda – liczba należy do zbioru, fałsz – nie należy.'
  - id: lupa
    name: Lupa
    text: 'Okolica liczby granicznej powiększona dziesięć razy. Włącz ją przełącznikiem „Lupa przy granicy”.'
```

## Kółko pełne czy puste?

Kółko odpowiada na jedno pytanie: **czy sama liczba graniczna spełnia warunek**? Kierunek półprostej odpowiada na drugie: czy szukamy liczb większych, czy mniejszych.

| warunek | czy liczba graniczna należy? | kółko | półprosta |
|---|---|---|---|
| $x > a$ | nie | puste | w prawo |
| $x \ge a$ | tak | pełne | w prawo |
| $x < a$ | nie | puste | w lewo |
| $x \le a$ | tak | pełne | w lewo |

```callout
kind: zapamietaj
title: Jak zaznaczyć zbiór na osi
text: |-
  1. Zaznacz na osi liczbę graniczną.
  2. Narysuj kółko: **pełne** przy $\le$ i $\ge$, **puste** przy $<$ i $>$.
  3. Zamaluj półprostą: w prawo przy $>$ i $\ge$, w lewo przy $<$ i $\le$.

  Sprawdź jedną liczbę z zamalowanej części – musi spełniać warunek.
```

```callout
kind: uwaga
title: Dlaczego nie przesuwamy kółka?
text: 'Przy $x > 1{,}5$ kusi, żeby zacząć zbiór od „następnej liczby po $1{,}5$”. Takiej liczby nie ma: między $1{,}5$ a $1{,}51$ jest $1{,}501$, między $1{,}5$ a $1{,}501$ jest $1{,}5001$ i tak bez końca. Dlatego rysujemy puste kółko **w samym** punkcie $1{,}5$ – ta liczba nie należy, a wszystkie tuż za nią już tak.'
```

## Od rysunku do warunku

Czytanie rysunku to te same kroki w odwrotnej kolejności. Na przykład: puste kółko w punkcie $2$ i półprosta w lewo to $x < 2$. Pełne kółko w punkcie $-1$ i półprosta w prawo to $x \ge -1$.

```derivation
title: Przykład – liczby całkowite w zbiorze
task: 'x < -\frac{3}{4}'
idea: 'Zamieniamy $-\frac{3}{4}$ na ułamek dziesiętny i szukamy na osi liczb całkowitych leżących na lewo od niego.'
steps:
  - eq: '-\frac{3}{4} = -0{,}75'
    op: 'Najbliższa liczba całkowita na lewo od $-0{,}75$'
    why: 'Zero leży na prawo od $-0{,}75$, więc nie spełnia warunku. Pierwszą liczbą całkowitą na lewo jest $-1$.'
  - eq: '-1 < -0{,}75'
final: '\text{największa liczba całkowita w zbiorze: } -1'
result: 'Do zbioru należą liczby całkowite $-1, -2, -3, \ldots$ – nieskończenie wiele.'
```

## Ćwiczenia

```reveal
title: Zadanie 1 – opisz rysunek
prompt: |
  Zapisz warunek, który przedstawia rysunek:  
  a) puste kółko w punkcie $3$, półprosta w prawo,  
  b) pełne kółko w punkcie $-2$, półprosta w lewo,  
  c) pełne kółko w punkcie $\frac{1}{2}$, półprosta w prawo.
hint: 'Kółko mówi, czy jest równość. Kierunek mówi, czy liczby są większe, czy mniejsze.'
parts:
  - label: 'a)'
    task: '\text{puste, w prawo}'
    steps:
      - eq: 'x > 3'
    final: 'x > 3'
  - label: 'b)'
    task: '\text{pełne, w lewo}'
    steps:
      - eq: 'x \le -2'
    final: 'x \le -2'
  - label: 'c)'
    task: '\text{pełne, w prawo}'
    steps:
      - eq: 'x \ge \frac{1}{2}'
    final: 'x \ge \frac{1}{2}'
```

```reveal
title: Zadanie 2 – czy liczba należy do zbioru?
prompt: 'Które z liczb $-2$, $-0{,}8$, $-\frac{3}{4}$, $-0{,}7$, $0$ należą do zbioru liczb spełniających warunek $x \le -\frac{3}{4}$?'
hint: 'Zamień $-\frac{3}{4}$ na $-0{,}75$ i porównaj. Pamiętaj: wśród liczb ujemnych większa jest ta bliżej zera.'
idea: 'Do zbioru należą liczby leżące na osi na lewo od $-0{,}75$ albo w samym tym punkcie (kółko pełne).'
steps:
  - eq: '-2 \le -0{,}75,\quad -0{,}8 \le -0{,}75,\quad -\frac{3}{4} \le -0{,}75'
    op: 'Pozostałe leżą na prawo od $-0{,}75$'
  - eq: '-0{,}7 > -0{,}75,\quad 0 > -0{,}75'
final: '\text{należą: } -2,\ -0{,}8,\ -\tfrac{3}{4}'
```

```reveal
title: Zadanie 3 – najmniejsza liczba w zbiorze
prompt: |
  a) Jaka jest najmniejsza liczba całkowita spełniająca warunek $x \ge 1{,}5$?  
  b) Jaka jest najmniejsza liczba całkowita spełniająca warunek $x > -3$?  
  c) Czy istnieje najmniejsza liczba spełniająca warunek $x > 1{,}5$?
parts:
  - label: 'a)'
    task: 'x \ge 1{,}5'
    idea: 'Liczba $1{,}5$ nie jest całkowita. Pierwsza liczba całkowita na prawo od niej to $2$.'
    steps:
      - eq: '2 \ge 1{,}5'
    final: '2'
  - label: 'b)'
    task: 'x > -3'
    idea: 'Kółko jest puste, więc $-3$ nie należy. Następna liczba całkowita na prawo to $-2$.'
    steps:
      - eq: '-2 > -3'
    final: '-2'
  - label: 'c)'
    task: 'x > 1{,}5'
    idea: 'Każda liczba większa od $1{,}5$ ma jeszcze mniejszą od siebie, która też jest większa od $1{,}5$ – np. liczbę leżącą w połowie drogi do $1{,}5$.'
    steps:
      - eq: '1{,}51 > 1{,}505 > 1{,}5001 > 1{,}5'
    final: '\text{nie istnieje}'
```

## Sprawdź się

```quiz
title: Zbiory na osi liczbowej
questions:
  - question: 'Jak zaznaczyć na osi zbiór liczb spełniających warunek $x < 4$?'
    options:
      - text: 'Puste kółko w punkcie $4$, półprosta w lewo.'
        correct: true
      - text: 'Pełne kółko w punkcie $4$, półprosta w lewo.'
        feedback: 'Liczba $4$ nie spełnia warunku $x < 4$, więc kółko jest puste.'
      - text: 'Puste kółko w punkcie $4$, półprosta w prawo.'
        feedback: 'Liczby mniejsze od $4$ leżą na lewo od niej.'
      - text: 'Kropki w punktach $3, 2, 1, 0, \ldots$'
        feedback: 'Warunek spełniają też liczby niecałkowite, np. $3{,}9$ i $-0{,}5$.'
  - question: 'Rysunek: pełne kółko w punkcie $-1{,}5$, półprosta w prawo. Jaki to warunek?'
    options:
      - text: '$x \ge -1{,}5$'
        correct: true
      - text: '$x > -1{,}5$'
        feedback: 'Kółko jest pełne, więc $-1{,}5$ należy do zbioru – potrzebny znak z równością.'
      - text: '$x \le -1{,}5$'
        feedback: 'Półprosta w prawo oznacza liczby większe.'
      - text: '$x \ge 1{,}5$'
        feedback: 'Liczba graniczna to $-1{,}5$, a nie $1{,}5$ – uważaj na znak minus.'
  - question: 'Która liczba spełnia warunek $x < -\frac{3}{4}$?'
    options:
      - text: '$-1$'
        correct: true
      - text: '$-0{,}5$'
        feedback: '$-0{,}5$ leży na prawo od $-0{,}75$, więc jest to liczba większa.'
      - text: '$-\frac{3}{4}$'
        feedback: 'Przy znaku $<$ sama liczba graniczna nie należy do zbioru.'
      - text: '$0$'
        feedback: 'Zero leży na prawo od $-0{,}75$, więc jest większe od tej liczby.'
  - question: 'Dlaczego dla warunku $x > 2$ kółko w punkcie $2$ jest puste?'
    options:
      - text: 'Bo $2 > 2$ jest fałszem, a liczby tuż obok $2$, np. $2{,}001$, już spełniają warunek.'
        correct: true
      - text: 'Bo zbiór zaczyna się od $3$.'
        feedback: 'Do zbioru należą też liczby niecałkowite, np. $2{,}5$ i $2{,}01$.'
      - text: 'Bo $2$ jest liczbą parzystą.'
        feedback: 'Parzystość nie ma tu znaczenia. O kółku decyduje to, czy znak dopuszcza równość.'
      - text: 'Bo strzałka idzie w prawo.'
        feedback: 'Kierunek mówi, czy liczby są większe, czy mniejsze. O kółku decyduje znak równości.'
  - question: 'Ile liczb całkowitych dodatnich spełnia warunek $x < 3{,}5$?'
    options:
      - text: '$3$'
        correct: true
      - text: '$4$'
        feedback: '$4 > 3{,}5$, więc $4$ nie należy do zbioru.'
      - text: '$2$'
        feedback: 'Liczba $3$ też spełnia warunek: $3 < 3{,}5$.'
      - text: 'nieskończenie wiele'
        feedback: 'Liczb mniejszych od $3{,}5$ jest nieskończenie wiele, ale całkowitych dodatnich – tylko kilka.'
    explanation: 'To liczby $1$, $2$ i $3$.'
```

## Podsumowanie

- Zbiór liczb spełniających warunek typu $x \ge a$ albo $x < a$ zaznaczamy na osi jako półprostą.
- Kółko w liczbie granicznej jest **pełne**, gdy ta liczba należy do zbioru ($\le$, $\ge$), i **puste**, gdy nie należy ($<$, $>$).
- Półprosta biegnie w prawo dla liczb większych ($>$, $\ge$) i w lewo dla mniejszych ($<$, $\le$).
- Przynależność liczby sprawdzamy, podstawiając ją do warunku. Przy liczbach ujemnych pomaga oś: większa jest ta, która leży bardziej na prawo.
