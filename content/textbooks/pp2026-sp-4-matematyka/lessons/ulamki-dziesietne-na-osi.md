---
title: 'Ułamki dziesiętne na osi liczbowej'
requirements: ["kl4-6.1.21"]
minutes: 45
status: szkic
goals:
  - zaznaczysz ułamki dziesiętne na osi liczbowej podzielonej na dziesiąte części,
  - odczytasz z osi liczbowej ułamek dziesiętny wskazany przez punkt,
  - zrozumiesz, jak pod powiększeniem na osi mieszczą się części setne.
keywords: [oś liczbowa, ułamek dziesiętny, podziałka, części dziesiąte, części setne]
---

## Miarka na szkolnej bieżni i termometr za oknem

Hania i Antek przygotowywali na lekcji WF-u stanowisko do skoku w dal. Obok piaskownicy rozłożyli taśmę mierniczą: grube kreski oznaczały pełne metry ($0, 1, 2, 3$), a pomiędzy kolejnymi metrami było dokładnie **10 równych przedziałów** po jednym decymetrze ($0{,}1\text{ m}$). Gdy Hania skoczyła i wylądowała na szóstej małej kresce za jedynką, Antek od razu zawołał: „Masz $1{,}6$ metra!”.

Taśma miernicza, zwykła szkolna linijka i termometr działają dokładnie tak samo jak **oś liczbowa z ułamkami dziesiętnymi**.

```scene
model: matematyka/lupa-na-osi
title: Oś z lupą
caption: Przeciągnij zielony punkt po osi. Lupa jedzie razem z nim i pokazuje w powiększeniu jeden odcinek 0,1 podzielony na setne.
height: 440
controls:
  - { id: lupa, label: Lupa, type: toggle }
  - { id: skoki, label: Pokaż skoki, type: toggle, value: true }
steps:
  - title: Jedna mała działka
    text: 'Odcinek od $0$ do $1$ podzielono na **10 równych części**. Jedna działka ma długość $\frac{1}{10}$, czyli **0,1**.'
    state: { od: 0, do: 1, podzial: 10, lupa: false, punkt: 0, drugi: -1, skoki: false, wskaz: dzialka }
  - title: Siedem skoków
    text: 'Żeby zaznaczyć **0,7**, startujemy od zera i robimy 7 skoków po $0{,}1$.'
    state: { od: 0, do: 1, podzial: 10, lupa: false, punkt: 0.7, drugi: -1, skoki: true, wskaz: "" }
  - title: Od jedynki dalej
    text: 'Na osi od 0 do 2: stajemy na jedynce i robimy 4 skoki po $0{,}1$. To punkt **1,4**.'
    state: { od: 0, do: 2, podzial: 10, lupa: false, punkt: 1.4, drugi: -1, skoki: true, wskaz: "" }
  - title: Lupa – setne
    text: 'Lupa powiększa odcinek od $0{,}3$ do $0{,}4$ i dzieli go na 10 części po $0{,}01$. Czwarta kreska za $0{,}30$ to **0,34**.'
    state: { od: 0, do: 1, podzial: 10, lupa: true, lupaOd: 0.3, punkt: 0.34, drugi: -1, skoki: true, wskaz: setna }
  - title: W połowie drogi
    text: '**0,25** leży w lupie dokładnie w połowie między $0{,}20$ a $0{,}30$ – pięć setnych od każdego końca.'
    state: { od: 0, do: 1, podzial: 10, lupa: true, lupaOd: 0.2, punkt: 0.25, drugi: -1, skoki: false, wskaz: "" }
  - title: Inna podziałka
    text: 'Tu odcinek od 2 do 3 ma tylko **5 części**, więc jedna działka to $0{,}2$. Trzy skoki od dwójki dają **2,6**.'
    state: { od: 2, do: 3, podzial: 5, lupa: false, punkt: 2.6, drugi: -1, skoki: true, wskaz: dzialka }
  - title: Twoja kolej
    text: 'Włącz lupę i przeciągnij punkt na **0,68**. Najpierw znajdź właściwą dziesiątą, potem setne w lupie.'
    state: { od: 0, do: 1, podzial: 10, lupa: true, lupaOd: -1, punkt: 0.5, drugi: -1, skoki: false, wskaz: "" }
parts:
  - id: os
    name: Oś liczbowa
    text: 'Grube kreski to liczby naturalne, cieńsze (zielone) – kolejne dziesiąte.'
  - id: dzialka
    name: Działka
    text: 'Odstęp między sąsiednimi kreskami. Przy 10 częściach to $0{,}1$, przy 5 częściach – $0{,}2$.'
  - id: lupa
    name: Lupa
    text: 'Powiększa jeden odcinek długości $0{,}1$. W środku mieści się 10 setnych.'
  - id: setna
    name: Jedna setna
    text: 'Najmniejsza działka w lupie: $0{,}01$. Dziesięć takich działek to $0{,}1$.'
  - id: punkt
    name: Punkt
    text: 'Przeciągnij go. W dymku widać, w jakim miejscu osi stoi.'
```

```steps
title: Jak znaleźć adres ułamka dziesiętnego na osi?
steps:
  - icon: 📏
    text: 'Sprawdź, gdzie na osi stoją kolejne liczby naturalne, na przykład $0$, $1$ i $2$. Odcinek od $0$ do $1$ to jedna całość.'
  - icon: 🔟
    text: 'Podziel każdy odcinek jednostkowy na **10 równych części**. Jedna mała działka ma teraz długość $\frac{1}{10}$, czyli **$0{,}1$**.'
  - icon: 🦘
    text: 'Chcesz zaznaczyć $0{,}7$? Startujesz od $0$ i robisz **7 małych skoków** w prawo. Lądujesz dokładnie na siódmej kresce za zerem.'
  - icon: 🎯
    text: 'Chcesz zaznaczyć $1{,}4$? Całość $1$ już masz – stajesz na jedynce i robisz **4 małe skoki** w prawo. Jesteś w punkcie $1{,}4$!'
  - icon: 🔎
    text: 'A gdzie mieszkają części setne, na przykład $0{,}34$? Gdy weźmiesz lupę i podzielisz krótki odcinek między $0{,}3$ a $0{,}4$ na **10 jeszcze mniejszych części**, czwarta malutka kreska za $0{,}3$ to właśnie $0{,}34$!'
done: Rozumiem!
```

```callout
kind: wskazowka
title: Zawsze sprawdzaj wielkość jednej działki!
text: 'Zanim odczytasz liczbę z osi, policz, na ile równych części podzielono odcinek między dwiema sąsiednimi opisanymi liczbami. Jeśli od $0$ do $1$ jest **10** części, jedna działka to $0{,}1$. Jeśli od $0$ do $1$ jest **5** części, to każda działka wynosi $0{,}2$ (bo $\frac{1}{5} = 0{,}2$)!'
```

## Twoja kolej na osi liczbowej

Na pierwszej osi odcinek od $0$ do $1$ podzielono na 10 równych części – każda kreska to jedna dziesiąta ($0{,}1$, czyli $\frac{1}{10}$). Kliknij albo przeciągnij punkt na właściwe miejsce.

```numberline
title: Oś liczbowa – zadanie 1
task: 'Zaznacz na osi liczbę $0{,}7$.'
min: 0
max: 1
subdivisions: 10
target: 0.7
tolerance: 0.01
```

Teraz oś sięga od $0$ do $2$. Każdy odcinek o długości 1 nadal dzieli się na 10 części po $0{,}1$. Znajdź liczbę większą od jedności!

```numberline
title: Oś liczbowa – zadanie 2
task: 'Zaznacz na osi liczbę $1{,}3$.'
min: 0
max: 2
subdivisions: 10
target: 1.3
tolerance: 0.01
```

A teraz małe wyzwanie: oś zaczyna się od $2$ i kończy na $4$. Gdzie leży liczba $3{,}6$?

```numberline
title: Oś liczbowa – zadanie 3
task: 'Zaznacz na osi liczbę $3{,}6$.'
min: 2
max: 4
subdivisions: 10
target: 3.6
tolerance: 0.01
```

## Lupa nad osią – jak działają części setne?

Wyobraź sobie, że przyglądasz się przez wielką lupę fragmentowi osi od $0{,}2$ do $0{,}3$. Ta krótka kreska ma długość $0{,}1$. Jeśli podzielimy ją na 10 równych kawałków, każdy nowy skok ma długość jednej setnej ($0{,}01$). Kolejne kreski to:

$0{,}20$; $0{,}21$; $0{,}22$; $0{,}23$; $0{,}24$; $0{,}25$; $0{,}26$; $0{,}27$; $0{,}28$; $0{,}29$; $0{,}30$.

Widzisz, że **$0{,}25$** leży dokładnie w połowie drogi między $0{,}2$ a $0{,}3$! Sprawdź to teraz na osi, na której odcinek od $0$ do $1$ podzielono na **20 równych części** – co druga kreska to kolejna dziesiąta ($0{,}1, 0{,}2, 0{,}3\dots$), a pojedyncza mała działka ma długość połowy dziesiątej, czyli **$0{,}05$** ($\frac{1}{20}$).

```numberline
title: Oś liczbowa – zadanie 4 (połówki dziesiątych)
task: 'Każda mała kreska to $0{,}05$ (co druga kreska to $0{,}1$). Zaznacz liczbę $0{,}25$ – dokładnie w połowie między $0{,}2$ a $0{,}3$.'
min: 0
max: 1
subdivisions: 20
target: 0.25
tolerance: 0.01
```

```callout
kind: zapamietaj
text: 'Na osi liczbowej ułamek $0{,}5$ leży dokładnie w połowie między $0$ a $1$. Ułamek $0{,}25$ leży w połowie między $0{,}2$ a $0{,}3$, a ułamek $1{,}75$ w połowie między $1{,}7$ a $1{,}8$.'
```

## Odczytywanie różnych podziałek

Nie każda oś ma 10 działek na jednostkę. Czasem rysownik dzieli odcinek od $0$ do $1$ na $2$, $4$ albo $5$ części – i z każdej z nich odczytasz ułamek dziesiętny!

| liczba równych części między 0 a 1 | długość jednej działki | kolejne kreski między 0 a 1 |
|---|---|---|
| 2 części | $\frac{1}{2} = 0{,}5$ | $0{,}5$ |
| 4 części | $\frac{1}{4} = 0{,}25$ | $0{,}25$; $0{,}5$; $0{,}75$ |
| 5 części | $\frac{1}{5} = 0{,}2$ | $0{,}2$; $0{,}4$; $0{,}6$; $0{,}8$ |
| 10 części | $\frac{1}{10} = 0{,}1$ | $0{,}1$; $0{,}2$; $0{,}3$; …; $0{,}9$ |

```reveal
title: Zadanie 1 – inna podziałka
prompt: 'Na osi liczbowej odcinek od $2$ do $3$ podzielono na **5 równych części**. Jaką liczbę dziesiętną oznacza trzecia kreska za dwójką?'
hint: 'Gdy dzielimy całość na 5 równych części, jedna część to $\frac{1}{5} = 0{,}2$.'
answer: 'Jedna działka ma długość $0{,}2$. Kolejne kreski za dwójką to: $2{,}2$, $2{,}4$, **$2{,}6$**, $2{,}8$. Trzecia kreska za dwójką oznacza liczbę **$2{,}6$**.'
```

```reveal
title: Zadanie 2 – sąsiedzi na osi
prompt: 'Między jakimi dwoma kolejnymi liczbami naturalnymi leży liczba $4{,}08$? A między jakimi dwoma kolejnymi dziesiątymi (np. $4{,}0$ i $4{,}1$)?'
hint: 'Dopisz zero na końcu dziesiątych: $4{,}0 = 4{,}00$ oraz $4{,}1 = 4{,}10$.'
answer: 'Liczba $4{,}08$ leży między liczbami naturalnymi **$4$ i $5$** (bardzo blisko czwórki). Między dziesiątymi leży między **$4{,}0$ a $4{,}1$**, ponieważ $4{,}00 < 4{,}08 < 4{,}10$.'
```

```order
title: Spacer w prawo po osi liczbowej
task: 'Ułóż liczby w kolejności od tej, która leży najbliżej zera, do tej najdalej w prawo na osi.'
items:
  - '$0{,}2$'
  - '$0{,}7$'
  - '$1{,}1$'
  - '$1{,}5$'
  - '$2{,}3$'
```

## Sprawdź się

```quiz
title: Cztery pytania o oś liczbową
questions:
  - question: 'Odcinek od $0$ do $1$ podzielono na 10 równych części. Punkt $A$ leży na dziewiątej kresce za zerem. Jaką liczbę oznacza punkt $A$?'
    options:
      - text: '$0{,}9$'
        correct: true
      - text: '$0{,}09$'
        feedback: '$0{,}09$ to dziewięć setnych – leży jeszcze przed pierwszą kreską $0{,}1$!'
      - text: '$9{,}0$'
        feedback: 'Punkt leży między $0$ a $1$, więc jest mniejszy od $1$.'
      - text: '$1{,}9$'
  - question: 'Na osi odcinek od $1$ do $2$ podzielono na 4 równe części. Jaką liczbę wskazuje pierwsza kreska za jedynką?'
    options:
      - text: '$1{,}25$'
        correct: true
      - text: '$1{,}1$'
        feedback: 'Działki to ćwiartki ($\frac{1}{4} = 0{,}25$), a nie dziesiąte!'
      - text: '$1{,}4$'
        feedback: 'Nie dopisujemy liczby części po przecinku – dzielimy 1 przez 4, co daje $0{,}25$.'
      - text: '$1{,}5$'
        feedback: '$1{,}5$ to druga kreska, dokładnie w połowie między $1$ a $2$.'
    explanation: 'Cztery równe części w jedności oznaczają działkę $\frac{1}{4} = 0{,}25$. Jedna działka za $1$ to $1{,}25$.'
  - question: 'Która liczba leży dokładnie w połowie między $0{,}6$ a $0{,}7$?'
    options:
      - text: '$0{,}65$'
        correct: true
      - text: '$0{,}61$'
        feedback: '$0{,}61$ leży tuż przy $0{,}6$.'
      - text: '$0{,}5$'
        feedback: '$0{,}5$ leży jeszcze na lewo od $0{,}6$.'
      - text: '$0{,}75$'
        feedback: '$0{,}75$ leży między $0{,}7$ a $0{,}8$.'
    explanation: 'Gdy dopiszemy zera, szukamy połowy między $0{,}60$ a $0{,}70$ – to dokładnie $0{,}65$.'
  - question: 'Odcinek między $5{,}2$ a $5{,}3$ podzielono na 10 równych części. Jaką liczbę oznacza trzecia kreska za $5{,}2$?'
    options:
      - text: '$5{,}23$'
        correct: true
      - text: '$5{,}5$'
        feedback: 'Działka ma długość $0{,}01$, a nie $0{,}1$.'
      - text: '$5{,}33$'
        feedback: 'Zaczynamy od $5{,}2$, a nie od $5{,}3$.'
      - text: '$5{,}03$'
```

## Podsumowanie

- Kiedy odcinek jednostkowy (od $0$ do $1$) dzielimy na **10 równych części**, każda działka ma długość **$0{,}1$**.
- Aby znaleźć części setne (np. $0{,}25$ albo $5{,}23$), dzielimy odcinek między kolejnymi dziesiątymi na 10 mniejszych części po **$0{,}01$**.
- Zawsze sprawdzaj liczbę części w odcinku jednostkowym: przy 4 częściach działka to $0{,}25$, a przy 5 częściach działka to $0{,}2$.
- Im dalej w prawo na osi leży punkt, tym większą liczbę oznacza.
