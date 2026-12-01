---
title: "Liczby ujemne wokół nas i na osi liczbowej"
requirements: ["kl4-6.III.1", "kl4-6.III.2", "kl4-6.XII.5"]
minutes: 45
status: szkic
goals:
  - rozpoznasz liczby ujemne w codziennych sytuacjach (temperatura, piętra podziemne, wysokość, finanse),
  - wyjaśnisz, czym są liczby całkowite i jaką rolę pełni zero,
  - zaznaczysz i odczytasz liczby całkowite na osi liczbowej,
  - znajdziesz liczbę przeciwną do danej liczby całkowitej.
keywords: [liczby ujemne, liczby całkowite, liczby przeciwne, oś liczbowa, zero, temperatura]
---

## Kiedy zero to jeszcze nie koniec

Wyobraź sobie mroźny styczniowy poranek. Hania zjeżdża windą w galerii handlowej z drugiego piętra na podziemny parking, mijając po drodze parter. Na panelu windy wyświetla się najpierw `2`, potem `1`, następnie `0`, a jeszcze niżej pojawiają się przyciski **`−1`** i **`−2`**.

W tym samym czasie termometr za oknem pokazuje **`−6 °C`**, czyli sześć stopni poniżej zera. Dotychczas w szkole liczby kończyły się na zerze, bo nie da się mieć mniej niż zero cukierków w kieszeni. W życiu codziennym zero bardzo często nie oznacza jednak „nic” – jest tylko **umownym poziomem odniesienia**, od którego można iść zarówno w górę, jak i w dół.

| Sytuacja | Poziom odniesienia (0) | Liczba dodatnia (+) | Liczba ujemna (−) |
| --- | --- | --- | --- |
| Temperatura | zamarzanie wody ($0\text{ }^\circ\text{C}$) | ciepło, powyżej zera (np. $+18\text{ }^\circ\text{C}$) | mróz, poniżej zera (np. $-6\text{ }^\circ\text{C}$) |
| Winda w budynku | parter ($0$) | piętra nad ziemią (np. $3$) | garaż podziemny (np. $-2$) |
| Wysokość w geografii | poziom morza ($0\text{ m}$) | szczyt Rysów ($+2499\text{ m}$) | depresja na Żuławach ($-2\text{ m}$), Rów Mariański ($-10\text{ }900\text{ m}$) |
| Finanse i kieszonkowe | pusty portfel bez długów ($0\text{ zł}$) | oszczędności (np. $+40\text{ zł}$) | dług (np. $-15\text{ zł}$) |
| Oś czasu w historii | początek naszej ery | rok $2026$ n.e. | rok $44$ p.n.e. (można zapisać jako $-44$) |

```callout
kind: definicja
title: Liczby całkowite
text: 'Liczby naturalne dodatnie ($1, 2, 3, 4, \ldots$), **zero** ($0$) oraz **liczby ujemne** ($-1, -2, -3, -4, \ldots$) tworzą razem zbiór **liczb całkowitych**. Zero jest wyjątkowe: nie jest ani dodatnie, ani ujemne.'
```

Przy liczbach ujemnych znak minus (`−`) piszemy **zawsze**. Przy liczbach dodatnich znak plus zwykle pomijamy (piszemy po prostu $7$ zamiast $+7$), choć na termometrze albo w prognozie pogody często dopisuje się $+7\text{ }^\circ\text{C}$, żeby od razu podkreślić, że jest powyżej zera.

## Oś liczbowa rozciąga się w lewo

```scene
model: matematyka/termometr-i-os
title: Termometr, który staje się osią
caption: Przeciągnij punkt albo przesuń suwak. Przełącznik „Połóż termometr” obraca go o 90° w oś liczbową.
height: 440
params: { min: -10, max: 10 }
controls:
  - { id: a, label: Temperatura / liczba, type: slider, min: -10, max: 10, step: 1, value: -6 }
  - { id: poziomo, label: Połóż termometr, type: toggle, value: false }
steps:
  - title: Mroźny poranek
    text: 'Termometr za oknem pokazuje $-6\text{ }^\circ\text{C}$ – sześć kresek **pod** zerem.'
    state: { a: -6, poziomo: false, tryb: odczyt }
  - title: Robi się cieplej
    text: 'Słupek rośnie aż do $3\text{ }^\circ\text{C}$ – trzy kreski **nad** zerem. Przeciągnij punkt i sprawdź inne temperatury.'
    state: { a: 3, poziomo: false, tryb: odczyt }
  - title: Zero to tylko poziom
    text: 'Przy $0\text{ }^\circ\text{C}$ woda zamarza. Zero nie jest ani ciepłem, ani mrozem – to **poziom odniesienia**.'
    focus: zero
    state: { a: 0, poziomo: false, tryb: odczyt }
  - title: Kładziemy termometr
    text: 'Obracamy termometr o $90^\circ$ w prawo. Góra staje się **prawą stroną**, dół – **lewą**. Tak powstaje oś liczbowa.'
    state: { a: -6, poziomo: true, tryb: odczyt }
  - title: W prawo rośnie
    text: 'Strzałka pokazuje zwrot osi: w prawo liczby rosną. Na prawo od zera leżą liczby **dodatnie**.'
    focus: zwrot
    state: { a: 4, poziomo: true, tryb: odczyt }
  - title: Na lewo od zera
    text: 'Na lewo od zera leżą liczby **ujemne**. Liczba $-4$ to cztery kratki w lewo od zera – jak $4$ stopnie mrozu.'
    focus: ujemne
    state: { a: -4, poziomo: true, tryb: odczyt }
parts:
  - id: zero
    name: Zero
    text: 'Poziom odniesienia: $0\text{ }^\circ\text{C}$ na termometrze, punkt $0$ na osi. Zero nie jest ani dodatnie, ani ujemne.'
  - id: dodatnie
    name: Liczby dodatnie
    text: 'Na termometrze **nad** zerem, na osi **na prawo** od zera: $1, 2, 3, \ldots$'
  - id: ujemne
    name: Liczby ujemne
    text: 'Na termometrze **pod** zerem, na osi **na lewo** od zera: $-1, -2, -3, \ldots$ Im dalej od zera, tym mniejsza liczba.'
  - id: zwrot
    name: Strzałka – zwrot osi
    text: 'Pokazuje, w którą stronę liczby **rosną**. Na termometrze w górę, na osi w prawo.'
  - id: podzialka
    name: Podziałka
    text: 'Kreski w równych odstępach – jedna działka to tu $1$. Co piąta kreska jest dłuższa.'
  - id: punkt
    name: Punkt do przeciągania
    text: 'Przeciągnij go wzdłuż termometru albo osi – dymek pokazuje, jaką liczbę wskazuje.'
```

Znasz już oś liczb naturalnych, która zaczynała się od zera i biegła w prawo. Teraz wystarczy odwrócić wzrok i przedłużyć tę samą prostą bez końca **w lewo od zera** – zupełnie jak termometr położony poziomo.

```steps
title: Jak budujemy oś liczb całkowitych?
steps:
  - icon: 🎯
    text: 'Rysujemy prostą ze **strzałką w prawo** (to zwrot osi – pokazuje, w którą stronę liczby rosną) i zaznaczamy na niej punkt **0**.'
  - icon: 📏
    text: 'Wybieramy **jednostkę**, czyli stały odstęp między sąsiednimi kreskami (np. 1 kratkę w zeszycie).'
  - icon: ➡️
    text: 'Na prawo od zera odkładamy w równych odstępach liczby **dodatnie**: $1, 2, 3, 4, \ldots$'
  - icon: ⬅️
    text: 'Na lewo od zera odkładamy w takich samych odstępach liczby **ujemne**: $-1, -2, -3, -4, \ldots$'
  - title: Zauważ porządek!
    text: 'Gdy idziesz od zera w lewo, cyfry za minusem rosną ($-1, -2, -3, \ldots$), ale same liczby leżą coraz dalej w lewo, więc stają się coraz mniejsze – tak jak coraz większy mróz na termometrze.'
done: Oś gotowa!
```

```callout
kind: uwaga
title: Zawsze sprawdzaj wielkość jednej działki!
text: 'Jedna kratka lub jedna działka na osi nie musi oznaczać $1$. Czasem podpisane są liczby co $2$, co $5$ albo co $10$ (np. $-20, -10, 0, 10, 20$). Zanim odczytasz punkt, sprawdź, ile wynosi jeden odstęp.'
```

Spróbuj teraz samodzielnie odnaleźć liczbę ujemną na osi. Kliknij albo przeciągnij punkt na właściwe miejsce.

```numberline
title: Zaznacz temperaturę z zimowego poranka
task: 'Rano termometr pokazywał −4 °C. Zaznacz liczbę −4 na osi liczbowej.'
min: -10
max: 10
subdivisions: 1
target: -4
tolerance: 0.01
```

## Liczby przeciwne – lustrzane bliźniaki

```scene
model: matematyka/termometr-i-os
title: Lusterko na zerze
caption: Przeciągnij jasny punkt – jego lustrzane odbicie po drugiej stronie zera przesuwa się razem z nim.
height: 420
params: { min: -10, max: 10, tryb: lustro, poziomo: true }
controls:
  - { id: a, label: Liczba, type: slider, min: -10, max: 10, step: 1, value: 3 }
steps:
  - title: Liczba 3
    text: 'Punkt $3$ leży trzy kratki **na prawo** od zera.'
    state: { a: 3 }
  - title: Odbicie w lusterku
    text: 'Lusterko na zerze pokazuje po drugiej stronie punkt $-3$ – też trzy kratki od zera, ale **na lewo**.'
    focus: lustro
    state: { a: 3 }
  - title: Liczby przeciwne
    text: '$5$ i $-5$, $8$ i $-8$ – zawsze ta sama odległość od zera i przeciwne strony. To **liczby przeciwne**.'
    state: { a: -5 }
  - title: A zero?
    text: 'Zero leży dokładnie na lusterku – jego odbiciem jest ono samo.'
    focus: zero
    state: { a: 0 }
parts:
  - id: lustro
    name: Lusterko na zerze
    text: 'Przerywana kreska przez zero. Klamry pokazują, że liczba i jej odbicie leżą **tak samo daleko** od zera.'
  - id: punkt
    name: Liczba
    text: 'Przeciągnij ją – odbicie (liczba przeciwna) przesuwa się samo.'
  - id: zero
    name: Zero
    text: 'Środek symetrii osi. Liczbą przeciwną do $0$ jest $0$.'
```

Wyobraź sobie małe lusterko ustawione pionowo dokładnie na zerze naszej osi liczbowej. Jeśli spojrzysz na liczbę $3$, to po drugiej stronie zera zobaczysz jej idealne lustrzane odbicie: **$-3$**.

Obie te liczby leżą w tej samej odległości $3$ jednostek od zera, ale po przeciwnych jego stronach. Mówimy, że $3$ i $-3$ to **liczby przeciwne**.

```callout
kind: definicja
title: Liczby przeciwne
text: '**Liczby przeciwne** to dwie liczby, które na osi liczbowej leżą w tej samej odległości od zera, ale po przeciwnych stronach. Liczbą przeciwną do $5$ jest $-5$, a liczbą przeciwną do $-5$ jest $5$. Liczbą przeciwną do $0$ jest samo $0$.'
```

```callout
kind: ciekawostka
title: Co oznacza zapis −(−5)?
text: 'Znak minus przed liczbą oznacza „weź liczbę przeciwną”. Skoro liczbą przeciwną do $5$ jest $-5$, to zapis $-(-5)$ czytamy „liczba przeciwna do minus pięć” – a nią jest po prostu **$5$**! Zapamiętaj tę sztuczkę, bo przyda się wkrótce przy odejmowaniu.'
```

```numberline
title: Znajdź lustrzane odbicie na osi
task: 'Zaznacz na osi liczbowej liczbę przeciwną do 6.'
min: -8
max: 8
subdivisions: 1
target: -6
tolerance: 0.01
```

Połącz teraz opisy z codziennego życia z odpowiadającymi im liczbami całkowitymi.

```match
title: Liczby całkowite w codziennych sytuacjach
pairs:
  - { left: 'Mróz 12 stopni poniżej zera', right: '−12' }
  - { left: 'Poziom morza', right: '0' }
  - { left: 'Trzy poziomy parkingu pod parterem', right: '−3' }
  - { left: 'Zysk 25 zł ze sprzedaży starych gier', right: '+25' }
  - { left: 'Dług 15 zł u starszej siostry', right: '−15' }
  - { left: 'Depresja 2 metry poniżej poziomu morza', right: '−2' }
```

## Poćwicz samodzielnie

```reveal
title: Zadanie 1 – przejażdżka windą
prompt: 'Bartek wszedł do windy na poziomie parkingu −2. Najpierw pojechał 5 pięter w górę do sklepu sportowego, a potem zjechał 4 piętra w dół do kawiarni. Na którym piętrze znajduje się kawiarnia?'
hint: 'Policz piętra po kolei jak kroki na osi liczbowej: od −2 idź 5 kroków w prawo, a potem 4 kroki w lewo.'
answer: 'Z poziomu $-2$ po $5$ piętrach w górę mijamy kolejno: $-1, 0, 1, 2, 3$ – czyli sklep jest na piętrze **$3$**. Następnie z piętra $3$ zjeżdżamy $4$ piętra w dół: $2, 1, 0, -1$. Kawiarnia znajduje się na poziomie **$-1$**.'
```

```reveal
title: Zadanie 2 – oś z większą działką
prompt: 'Na osi liczbowej zaznaczono punkt 0 oraz liczbę 6, która leży 3 działki na prawo od zera. Punkt A leży 4 działki na lewo od zera, a punkt B jest liczbą przeciwną do punktu A. Jakie liczby oznaczają punkty A i B?'
hint: 'Najpierw oblicz, ile wynosi jedna działka, dzieląc 6 przez 3.'
answer: 'Skoro $3$ działki oznaczają $6$, to jedna działka wynosi $6 : 3 = 2$. Punkt $A$ leży $4$ działki na lewo od zera, więc oznacza liczbę $-4 \cdot 2 = -8$. Punkt $B$ to liczba przeciwna do $-8$, czyli **$8$**.'
```

## Sprawdź się

```quiz
title: Liczby ujemne i oś liczbowa
questions:
  - question: 'Która z poniższych liczb jest przeciwna do liczby −9?'
    options:
      - text: '9'
        correct: true
      - text: '−9'
        feedback: 'Liczba przeciwna leży po drugiej stronie zera.'
      - text: '0'
        feedback: 'Zero leży dokładnie w środku między liczbami przeciwnymi.'
      - text: '−10'
    explanation: 'Liczby 9 i −9 leżą w tej samej odległości 9 jednostek od zera, po przeciwnych jego stronach.'
  - question: 'Na osi liczbowej jedna działka oznacza 5. Jaką liczbę wskazuje punkt położony 3 działki na lewo od zera?'
    options:
      - text: '−15'
        correct: true
      - text: '−3'
        feedback: 'Pamiętaj, że jedna działka oznacza 5, a nie 1.'
      - text: '15'
        feedback: 'Punkt leży na lewo od zera, więc liczba jest ujemna.'
      - text: '−8'
        feedback: 'Trzy działki po 5 to 3 · 5, a nie 3 + 5.'
    explanation: 'Trzy działki po 5 jednostek to 15 jednostek, a skoro idziemy w lewo od zera, otrzymujemy −15.'
  - question: 'Który opis najlepiej pasuje do liczby −35 w codziennym życiu?'
    options:
      - text: 'Nurek znajduje się 35 metrów pod powierzchnią wody.'
        correct: true
      - text: 'W budynku jest 35 okien.'
        feedback: 'Liczba okien to zawsze liczba naturalna, nie może być ujemna.'
      - text: 'Samolot wzniósł się o 35 metrów wyżej.'
        feedback: 'Wzniesienie w górę opisujemy liczbą dodatnią (+35).'
      - text: 'Temperatura na plaży wynosi 35 stopni ciepła.'
  - question: 'Zaznacz wszystkie zdania prawdziwe.'
    multiple: true
    options:
      - text: 'Zero jest liczbą całkowitą.'
        correct: true
      - text: 'Liczby −7 i 7 leżą w tej samej odległości od zera.'
        correct: true
      - text: 'Zero jest liczbą dodatnią.'
        feedback: 'Zero nie jest ani dodatnie, ani ujemne.'
      - text: 'Każda liczba naturalna jest liczbą całkowitą.'
        correct: true
    explanation: 'Zbiór liczb całkowitych zawiera wszystkie liczby naturalne (w tym zero) oraz liczby do nich przeciwne.'
```

## Podsumowanie

- **Liczby ujemne** opisują wartości poniżej umownego zera: mróz, poziomy podziemne, głębokość poniżej poziomu morza czy dług.
- **Liczby całkowite** to liczby naturalne dodatnie ($1, 2, 3, \ldots$), zero ($0$) oraz liczby ujemne ($-1, -2, -3, \ldots$). Zero nie jest ani dodatnie, ani ujemne.
- Na **osi liczbowej** liczby ujemne leżą na lewo od zera, w równych odstępach wyznaczonych przez jednostkę.
- **Liczby przeciwne** (np. $4$ i $-4$) leżą w tej samej odległości od zera, ale po przeciwnych stronach.
