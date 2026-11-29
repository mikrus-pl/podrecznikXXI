---
title: 'Odejmowanie pisemne – rozmienianie dziesiątki'
requirements: ["kl4-6.1.9"]
minutes: 45
status: szkic
goals:
  - zrozumiesz, na czym polega rozmienianie w odejmowaniu pisemnym (i dlaczego wartość górnej liczby się nie zmienia),
  - odejmiesz pisemnie liczby wielocyfrowe, również wtedy, gdy w odjemnej występują zera,
  - sprawdzisz wynik odejmowania za pomocą dodawania.
keywords: [odejmowanie pisemne, rozmienianie, słupek, zera w odjemnej, sprawdzenie dodawaniem]
---

## Rozmienianie banknotów w sklepie

Wyobraź sobie, że masz w portfelu **542 zł**: pięć banknotów po 100 zł, cztery banknoty po 10 zł i dwie monety po 1 zł. Kupujesz deskorolkę za **167 zł**.

Chcesz najpierw zapłacić 7 złotówek, ale masz tylko dwie monety po 1 zł! Co robisz? Bierzesz jeden banknot 10 zł i **rozmieniasz go na 10 monet po 1 zł**. Teraz masz trzy dziesiątki i dwanaście złotówek. Czy w portfelu zmieniła się ilość pieniędzy? Ani trochę! Nadal masz dokładnie 542 zł, tylko w drobniejszych monetach.

Dokładnie tak samo działa **odejmowanie pisemne**!

## Jak działa rozmienianie w słupku?

Czasem mówi się o „pożyczaniu”, ale przecież nikomu tych dziesiątek nie oddajemy! O wiele lepiej myśleć o **rozmienianiu** – zamieniamy 1 słupek-dziesiątkę na 10 kostek-jedności albo 1 płytkę-setkę na 10 słupków-dziesiątek.

Zobacz to rozmienianie na klockach. Małe liczby nad słupkiem pokazują, ile klocków leży w kolumnie po rozmienieniu.

```scene
model: matematyka/slupek-z-klockami
title: 'Rozmienianie na klockach: 542 − 167'
caption: Kliknij podświetloną kolumnę albo przycisk pod słupkiem. Najpierw rozmieniamy, potem zabieramy.
height: 480
controls:
  - id: zadanie
    label: Przykład
    type: choice
    value: "542-167"
    options:
      - { value: "542-167", label: "542 − 167" }
      - { value: "734-289", label: "734 − 289" }
      - { value: "621-275", label: "621 − 275" }
  - { id: krok, label: Wykonane kroki, type: slider, min: 0, max: 5, step: 1, value: 0 }
steps:
  - title: 542 z klocków
    text: 'Na macie leży **542**: 5 płytek, 4 słupki i 2 kostki. Mamy zabrać 167 i zaczynamy od jedności. Kostki są tylko 2, a zabrać trzeba 7.'
    state: { zadanie: "542-167", krok: 0 }
  - title: Rozmieniamy dziesiątkę
    text: 'Jeden słupek rozpada się na 10 kostek. Słupków zostają **3**, kostek jest **12**. Klocków jest tyle samo co przedtem – to wciąż 542, tylko w drobniejszych klockach.'
    state: { zadanie: "542-167", krok: 1 }
  - title: Odejmujemy jedności
    text: 'Teraz kostek wystarczy: $12 - 7 = 5$. Zabieramy 7 kostek, zostaje **5**.'
    state: { zadanie: "542-167", krok: 2 }
  - title: Rozmieniamy setkę
    text: 'Słupki są 3, a zabrać trzeba 6. Jedna płytka rozpada się na 10 słupków: płytek zostają **4**, słupków jest **13**.'
    state: { zadanie: "542-167", krok: 3 }
  - title: Dziesiątki i setki
    text: '$13 - 6 = 7$ oraz $4 - 1 = 3$. Wynik: **375**. Sprawdzenie dodawaniem: $375 + 167 = 542$.'
    state: { zadanie: "542-167", krok: 5 }
parts:
  - id: klocki
    name: Mata z klockami
    text: Na macie leży tylko górna liczba (odjemna). Dolnej liczby nie układamy – mówi ona, ile klocków trzeba zabrać z każdej kolumny.
  - id: slupek
    name: Słupek pisemny
    text: Cyfry stoją pod kolumnami klocków. Przekreślona cyfra to kolumna, w której coś rozmieniono.
  - id: kolumna
    name: Bieżąca kolumna
    text: Liczymy kolumnami od prawej. Kliknij podświetloną kolumnę, żeby wykonać następny krok.
  - id: wymiana
    name: Po rozmienieniu
    text: 'Małe liczby nad słupkiem mówią, ile klocków leży teraz w kolumnie. Rozmienienie zabiera 1 klocek z kolumny po lewej i daje 10 klocków w tej kolumnie.'
  - id: wynik
    name: Różnica
    text: Pod kreską zapisujemy, ile klocków zostało w kolumnie po zabraniu.
```

Zobacz krok po kroku odejmowanie $542 - 167$:

| | Setki | Dziesiątki | Jedności |
|---|:---:|:---:|:---:|
| *po rozmienieniu* | **4** | **13** | **12** |
| odjemna | ~~5~~ | ~~4~~ | ~~2~~ |
| − odjemnik | 1 | 6 | 7 |
| **różnica** | **3** | **7** | **5** |

```steps
title: Odejmowanie 542 − 167 krok po kroku
steps:
  - icon: 1️⃣
    text: '**Jedności**: chcemy odjąć 7 od 2. Nie wystarczy kostek! Rozmieniamy 1 dziesiątkę z czterech (zostają **3** dziesiątki) na 10 jedności. Mamy teraz $10 + 2 = 12$ jedności. Liczymy: $12 - 7 = 5$.'
  - icon: 2️⃣
    text: '**Dziesiątki**: zostały nam 3 dziesiątki, a mamy odjąć 6. Za mało! Rozmieniamy 1 setkę z pięciu (zostają **4** setki) na 10 dziesiątek. Mamy teraz $10 + 3 = 13$ dziesiątek. Liczymy: $13 - 6 = 7$.'
  - icon: 3️⃣
    text: '**Setki**: zostały 4 setki. Odejmujemy 1: $4 - 1 = 3$.'
  - icon: ✅
    text: '**Sprawdzenie dodawaniem**: $375 + 167 = 542$. Zgadza się co do złotówki!'
done: Rozmienianie ma pełny sens!
```

```callout
kind: uwaga
title: Najczęstszy błąd w odejmowaniu pisemnym
text: 'Gdy w kolumnie górna cyfra jest mniejsza od dolnej (na przykład 2 na górze, 7 na dole), **nigdy nie odwracaj odejmowania**! To NIE jest $7 - 2 = 5$. Zawsze odejmujemy dolną liczbę od górnej – jeśli brakuje, rozmieniamy z sąsiedniego rzędu po lewej.'
```

## A gdy obok stoją zera?

To prawdziwy sprawdzian dla mistrza rozmieniania! Policzmy $3002 - 1457$.

```scene
model: matematyka/slupek-z-klockami
title: 'Sztafeta rozmieniania: 3002 − 1457'
caption: Rozmieniaj krok po kroku i patrz na małe liczby nad zerami. Potem wypróbuj inne przykłady z zerami.
height: 480
controls:
  - id: zadanie
    label: Przykład
    type: choice
    value: "3002-1457"
    options:
      - { value: "3002-1457", label: "3002 − 1457" }
      - { value: "5004-1638", label: "5004 − 1638" }
      - { value: "4000-1268", label: "4000 − 1268" }
  - { id: krok, label: Wykonane kroki, type: slider, min: 0, max: 7, step: 1, value: 0 }
steps:
  - title: Puste kolumny
    text: 'Na macie leży **3002**: trzy sześciany i dwie kostki. Kolumny setek i dziesiątek są **puste**. Od 2 kostek nie odejmiemy 7, a obok nie ma czego rozmienić.'
    state: { zadanie: "3002-1457", krok: 0 }
  - title: Tysiąc na setki
    text: 'Sztafeta zaczyna się w tysiącach. Jeden sześcian rozpada się na **10 płytek**. Tysięcy zostają **2**.'
    state: { zadanie: "3002-1457", krok: 1 }
  - title: Setka na dziesiątki
    text: 'Jedna z dziesięciu płytek rozpada się na **10 słupków**. Płytek zostaje **9** – stąd bierze się pierwsza dziewiątka nad zerem.'
    state: { zadanie: "3002-1457", krok: 2 }
  - title: Dziesiątka na jedności
    text: 'Jeden z dziesięciu słupków rozpada się na **10 kostek**. Słupków zostaje **9**, a kostek jest **12**. To nadal ta sama liczba: $2000 + 900 + 90 + 12 = 3002$.'
    state: { zadanie: "3002-1457", krok: 3 }
  - title: Teraz odejmujemy
    text: 'W każdej kolumnie jest dość klocków. Jedności: $12 - 7 = 5$.'
    state: { zadanie: "3002-1457", krok: 4 }
  - title: Wynik
    text: 'Dalej bez przeszkód: $9 - 5 = 4$, $9 - 4 = 5$, $2 - 1 = 1$. Wynik: **1545**. Sprawdzenie: $1545 + 1457 = 3002$.'
    state: { zadanie: "3002-1457", krok: 7 }
parts:
  - id: klocki
    name: Mata z klockami
    text: Na macie leży górna liczba. Pusta kolumna to zero w zapisie.
  - id: slupek
    name: Słupek pisemny
    text: Każde zero, przez które przechodzi sztafeta, zamienia się w 9, a ostatnia kolumna dostaje 10 więcej.
  - id: kolumna
    name: Bieżąca kolumna
    text: Kliknij podświetloną kolumnę, żeby wykonać następny krok sztafety.
  - id: wymiana
    name: Po rozmienieniu
    text: 'Małe liczby nad słupkiem. Najpierw nad zerem pojawia się 10, a gdy jeden klocek idzie dalej, zostaje 9.'
  - id: wynik
    name: Różnica
    text: Pod kreską zapisujemy, ile klocków zostało w kolumnie po zabraniu.
```

W kolumnie jedności mamy 2, a chcemy odjąć 7. Zaglądamy do dziesiątek – tam jest **0**! Zaglądamy do setek – też **0**! Musimy więc pójść aż do **tysięcy** i rozmieniać po kolei jak w sztafecie:

```steps
title: 'Sztafeta rozmieniania przez zera: 3002 − 1457'
steps:
  - icon: 🧊
    text: 'Z **3 tysięcy** bierzemy 1 tysiąc (zostają **2 tysiące**) i rozmieniamy go na **10 setek**.'
  - icon: 🟦
    text: 'Z tych **10 setek** bierzemy 1 setkę (zostaje **9 setek**) i rozmieniamy ją na **10 dziesiątek**.'
  - icon: 🟨
    text: 'Z tych **10 dziesiątek** bierzemy 1 dziesiątkę (zostaje **9 dziesiątek**) i rozmieniamy ją na **10 jedności**. Razem z dwójką mamy **12 jedności**.'
  - icon: 🔍
    text: 'Sprawdźmy, czy liczba 3002 się nie zmieniła: $2000 + 900 + 90 + 12 = 3002$. Idealnie!'
  - icon: ➖
    text: 'Teraz odejmujemy każdą kolumnę bez przeszkód: $12 - 7 = 5$, $9 - 5 = 4$, $9 - 4 = 5$, $2 - 1 = 1$. Wynik: **1545**.'
done: Przejście przez zera pokonane!
```

Zauważ piękny wzór: każde zero, przez które „przeskakujesz” po drodze do pierwszego niezerowego rzędu, zamienia się w **9**, a ostatnia kolumna dostaje **+10**!

```callout
kind: ciekawostka
title: Sprytny skrót dla okrągłych tysięcy
text: 'Chcesz obliczyć $4000 - 1268$ bez żadnego rozmieniania? Odejmij **po 1** od obu liczb! Odległość między liczbami na osi się nie zmieni, więc różnica będzie identyczna: $4000 - 1268 = 3999 - 1267$. A w $3999 - 1267$ każda górna cyfra to 9 (lub 3), więc odejmujesz od razu z głowy: $3-1=2$, $9-2=7$, $9-6=3$, $9-7=2$ → **2732**!'
```

## Jak zawsze mieć pewność, że wynik jest dobry?

Odejmowanie i dodawanie to para działań odwrotnych. Każdy wynik odejmowania możesz natychmiast sprawdzić dodawaniem:
$$
\text{różnica} + \text{odjemnik} = \text{odjemna}
$$

Dla naszego przykładu: $1545 + 1457 = 3002$. Jeśli po dodaniu wyszła dokładnie górna liczba z odejmowania – możesz mieć 100% pewności!

```callout
kind: zapamietaj
title: Odejmowanie pisemne w skrócie
text: |
  1. Podpisuj liczby **rząd pod rzędem**, wyrównując do prawej.
  2. Odejmuj **od prawej** zawsze dolną cyfrę od górnej.
  3. Gdy górna cyfra jest za mała, **rozmień** 1 jednostkę z wyższego rzędu na 10 niższych.
  4. Sprawdź wynik dodawaniem!
```

## Twoja kolej

```match
title: Połącz liczbę z jej zapisem po rozmienieniu
pairs:
  - { left: '52 (rozmieniamy dziesiątkę)', right: '4 dziesiątki i 12 jedności' }
  - { left: '403 (rozmieniamy aż do jedności)', right: '3 setki, 9 dziesiątek i 13 jedności' }
  - { left: '610 (rozmieniamy setkę)', right: '5 setek, 11 dziesiątek i 0 jedności' }
  - { left: '1000 (rozmieniamy aż do jedności)', right: '9 setek, 9 dziesiątek i 10 jedności' }
```

```reveal
title: Zadanie 1 – policz i sprawdź dodawaniem
prompt: 'Oblicz pisemnie na kartce i sprawdź wynik dodawaniem: (a) $734 - 289$, (b) $5004 - 1638$.'
hint: 'W podpunkcie (b) pamiętaj o sztafecie przez dwa zera: z 5 tysięcy zostaną 4 tysiące, 9 setek, 9 dziesiątek i 14 jedności.'
answer: |
  **(a) 734 − 289:**
  - Jedności: rozmieniamy 1D → $14 - 9 = 5$ (zostają 2D)
  - Dziesiątki: rozmieniamy 1S → $12 - 8 = 4$ (zostaje 6S)
  - Setki: $6 - 2 = 4$
  - Wynik: **445**. Sprawdzenie: $445 + 289 = 734$.

  **(b) 5004 − 1638:**
  - Po rozmienieniu: 4 tysiące, 9 setek, 9 dziesiątek, 14 jedności.
  - $14 - 8 = 6$, $9 - 3 = 6$, $9 - 6 = 3$, $4 - 1 = 3$.
  - Wynik: **3366**. Sprawdzenie: $3366 + 1638 = 5004$.
```

```reveal
title: Zadanie 2 – wykryj błąd!
prompt: 'Igor liczył w słupku $621 - 275$ i otrzymał wynik **454**. Sprawdź dodawaniem, czy ma rację. Jeśli nie – odkryj, skąd wzięły się cyfry 4, 5 i 4.'
hint: 'Dodaj $454 + 275$, a potem spójrz na różnice par cyfr w kolumnach: 5 i 1, 7 i 2, 6 i 2.'
answer: |
  Sprawdzenie: $454 + 275 = 729 \neq 621$, więc wynik jest **błędny**!

  Igor w kolumnach jedności i dziesiątek **odwrócił odejmowanie**: zamiast rozmienić, policzył $5 - 1 = 4$ oraz $7 - 2 = 5$, a w setkach $6 - 2 = 4$.

  Poprawne odejmowanie $621 - 275$:
  - Po rozmienieniu: 5 setek, 11 dziesiątek, 11 jedności.
  - $11 - 5 = 6$, $11 - 7 = 4$, $5 - 2 = 3$.
  - Poprawny wynik: **346** (sprawdzenie: $346 + 275 = 621$).
```

```reveal
title: Zadanie 3 – trik na okrągłe tysiące
prompt: 'Oblicz $8000 - 3476$, używając skrótu z odjęciem jedynki od obu liczb.'
hint: 'Zamień $8000 - 3476$ na $7999 - 3475$.'
answer: |
  Odejmujemy 1 od obu liczb: $8000 - 3476 = 7999 - 3475$.
  Teraz każdą cyfrę odejmujemy bez rozmieniania:
  - tysiące: $7 - 3 = 4$,
  - setki: $9 - 4 = 5$,
  - dziesiątki: $9 - 7 = 2$,
  - jedności: $9 - 5 = 4$.
  Wynik: **4524**. Sprawdzenie: $4524 + 3476 = 8000$.
```

## Sprawdź się

```quiz
title: Odejmowanie pisemne
questions:
  - question: 'Ile wynosi różnica 823 − 458?'
    options:
      - text: '365'
        correct: true
      - text: '435'
        feedback: 'Uwaga! Nie odwracaj odejmowania w kolumnach: nie wolno liczyć 8 − 3 ani 5 − 2.'
      - text: '465'
        feedback: 'Pamiętaj, że rozmieniono 1 setkę z ośmiu – zostało 7 setek.'
      - text: '375'
        feedback: 'W kolumnie dziesiątek z 2 została 1, a po rozmienieniu setki jest 11: 11 − 5 = 6.'
    explanation: 'Po rozmienieniu: 7 setek, 11 dziesiątek, 13 jedności. 13 − 8 = 5, 11 − 5 = 6, 7 − 4 = 3. Razem 365.'
  - question: 'W liczbie 6005 musimy rozmienić tysiąc aż do rzędu jedności. Ile setek i ile dziesiątek zostanie w górnej liczbie po rozmienieniu?'
    options:
      - text: '9 setek i 9 dziesiątek'
        correct: true
      - text: '10 setek i 10 dziesiątek'
        feedback: 'Z 10 setek jedną rozmieniono dalej na dziesiątki (zostało 9), a z 10 dziesiątek jedną rozmieniono na jedności (też zostało 9).'
      - text: '0 setek i 9 dziesiątek'
      - text: '9 setek i 10 dziesiątek'
    explanation: '6005 = 5000 + 900 + 90 + 15, czyli 5 tysięcy, 9 setek, 9 dziesiątek i 15 jedności.'
  - question: 'Ile wynosi różnica 2000 − 743?'
    options:
      - text: '1257'
        correct: true
      - text: '1357'
        feedback: 'Sprawdź dodawaniem: 1357 + 743 = 2100 – o 100 za dużo.'
      - text: '1267'
        feedback: 'Sprawdź: 1267 + 743 = 2010.'
      - text: '2743'
        feedback: 'Tu dodano liczby zamiast je odjąć.'
    explanation: 'Można policzyć 1999 − 742 = 1257. Sprawdzenie: 1257 + 743 = 2000.'
  - question: 'Którym działaniem sprawdzisz, czy wynik odejmowania 5402 − 1875 = 3527 jest poprawny?'
    options:
      - text: '3527 + 1875'
        correct: true
      - text: '5402 + 1875'
        feedback: 'Dodajemy wynik (różnicę) i odjemnik, żeby otrzymać odjemną.'
      - text: '5402 + 3527'
      - text: '3527 − 1875'
    explanation: 'Różnica + odjemnik = odjemna: 3527 + 1875 = 5402.'
  - question: 'Jaką cyfrę należy wpisać w miejsce okienka, aby odejmowanie 74☐ − 268 = 475 było poprawne?'
    options:
      - text: '3'
        correct: true
      - text: '5'
        feedback: 'Sprawdź dodawaniem: 475 + 268 = 743.'
      - text: '2'
      - text: '8'
    explanation: 'Najłatwiej użyć działania odwrotnego: 475 + 268 = 743, więc brakująca cyfra to 3.'
```

## Podsumowanie

- W odejmowaniu pisemnym **nigdy nie odwracamy odejmowania** w kolumnie – zawsze odejmujemy dolną cyfrę od górnej.
- Gdy brakuje jednostek w kolumnie, **rozmieniamy** 1 jednostkę z rzędu po lewej na 10 mniejszych. Wartość górnej liczby w ogóle się nie zmienia.
- Przeskakując przez zera, każde minięte zero zamieniamy na **9**, a ostatnia kolumna dostaje **+10**.
- Wynik odejmowania zawsze można pewnie sprawdzić dodawaniem: $\text{różnica} + \text{odjemnik} = \text{odjemna}$.
