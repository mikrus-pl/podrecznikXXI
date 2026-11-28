---
title: Zaokrąglanie liczb naturalnych
requirements: ["kl4-6.1.1", "kl4-6.1.37"]
minutes: 45
status: szkic
goals:
  - dowiesz się, po co zaokrąglamy liczby,
  - zaokrąglisz liczbę do dziesiątek, setek i tysięcy,
  - użyjesz znaku ≈ i oszacujesz koszt zakupów.
keywords: [zaokrąglanie, przybliżenie, znak ≈, dziesiątki, setki, tysiące, szacowanie]
---

## Mniej więcej tyle

W rozmowach często nie podajemy dokładnych liczb. Mówimy „około”, „prawie”, „mniej więcej”.

```steps
title: Liczby „okrągłe”
steps:
  - icon: 🎮
    text: 'Gra kosztuje **149 zł**. Mówimy: „około **150 zł**”.'
  - icon: 🎤
    text: 'Na koncert przyszło **9870** osób. W wiadomościach mówią: „prawie **10 tysięcy** osób”.'
  - icon: 🚲
    text: 'Do babci jest **23 km**. Mówimy: „około **20 km**”.'
  - title: Co się stało?
    text: 'Każdą liczbę zastąpiliśmy liczbą „okrągłą”, która leży **najbliżej** niej. To jest **zaokrąglanie**.'
```

```callout
kind: definicja
title: Zaokrąglenie i znak ≈
text: '**Zaokrąglić** liczbę do dziesiątek to zastąpić ją **najbliższą** pełną dziesiątką. Znak **≈** czytamy „w przybliżeniu równa się”. Na przykład 149 ≈ 150.'
```

## Kulka w dolince

Wyobraź sobie tor z górkami i dolinkami. W dolinkach leżą pełne dziesiątki: 40, 50, 60… Kulkę kładziemy przy naszej liczbie i puszczamy. Kulka stacza się do **najbliższej** dolinki – tam jest zaokrąglenie.

```scene
model: matematyka/zaokraglanie
title: Zaokrąglanie do dziesiątek
caption: Ustaw liczbę suwakiem i puść kulkę. Do której dolinki się stoczy?
height: 460
params: { do: 10 }
controls:
  - { id: liczba, label: Liczba, type: slider, min: 0, max: 100, value: 47 }
  - { id: pusc, label: Puść kulkę, type: toggle }
steps:
  - title: Kulka na zboczu
    text: 'Kulka leży przy liczbie **47** – na zboczu między dolinkami 40 i 50.'
    focus: kulka
    state: { liczba: 47, pusc: false }
  - title: Dolinki
    text: 'W dolinkach są **pełne dziesiątki**: 40, 50, 60… Każda liczba „chce” stoczyć się do najbliższej z nich.'
    focus: dolina
  - title: Szczyt
    text: 'Na szczycie górki stoi liczba **45** – dokładnie w połowie drogi między 40 a 50.'
    focus: szczyt
  - title: Puszczamy!
    text: 'Liczba 47 leży bliżej 50 niż 40. Kulka stacza się w prawo: **47 ≈ 50**.'
    state: { liczba: 47, pusc: true }
  - title: W drugą stronę
    text: 'Liczba 43 leży bliżej 40. Kulka toczy się w lewo: **43 ≈ 40**.'
    state: { liczba: 43, pusc: true }
  - title: Na samym szczycie
    text: '45 leży dokładnie w połowie. Kulka mogłaby stoczyć się w obie strony! Dlatego jest **umowa**: piątkę zaokrąglamy **w górę**: 45 ≈ 50.'
    focus: szczyt
    state: { liczba: 45, pusc: true }
parts:
  - id: kulka
    name: Kulka – nasza liczba
    text: Kulkę kładziemy w miejscu liczby, którą zaokrąglamy.
  - id: dolina
    name: Dolinki – pełne dziesiątki
    text: 'W dolinkach leżą liczby „okrągłe”: 0, 10, 20, 30… Kulka zawsze stacza się do najbliższej dolinki.'
  - id: szczyt
    name: Szczyty – połówki
    text: 'Na szczytach leżą liczby z piątką na końcu: 5, 15, 25… Z nich zaokrąglamy **w górę** (taka jest umowa).'
```

Tak samo zaokrąglamy do **setek**. Wtedy dolinkami są pełne setki: 300, 400, 500…

```scene
model: matematyka/zaokraglanie
title: Zaokrąglanie do setek
height: 440
params: { do: 100 }
controls:
  - { id: liczba, label: Liczba, type: slider, min: 0, max: 1000, value: 347 }
  - { id: pusc, label: Puść kulkę, type: toggle }
steps:
  - title: Dolinki co 100
    text: 'Teraz w dolinkach leżą pełne setki. Liczba **347** leży między 300 a 400.'
    state: { liczba: 347, pusc: false }
  - title: W lewo
    text: '347 nie dochodzi do połowy drogi (do 350), więc leży bliżej 300 niż 400. Kulka toczy się w lewo: **347 ≈ 300**.'
    state: { liczba: 347, pusc: true }
  - title: Połowa
    text: '**350** leży na szczycie, dokładnie w połowie. Umowa: w górę. **350 ≈ 400**.'
    state: { liczba: 350, pusc: true }
```

## Przepis bez kulki

Zamiast toru wystarczy spojrzeć na **jedną cyfrę** – tę, która stoi zaraz na prawo od rzędu, do którego zaokrąglamy.

```steps
title: Zaokrąglamy 2683 do setek
steps:
  - text: 'Zaokrąglamy do **setek**, więc patrzymy na cyfrę **na prawo od setek** – cyfrę dziesiątek. To **8**.'
  - text: 'Cyfry 0, 1, 2, 3, 4 – zaokrąglamy **w dół**. Cyfry 5, 6, 7, 8, 9 – **w górę**. 8 to „w górę”.'
  - text: 'Cyfra setek rośnie o 1: z 6 robi się 7. Wszystkie cyfry na prawo zamieniamy na zera.'
  - title: Wynik
    text: '**2683 ≈ 2700**'
```

| liczba | do dziesiątek | do setek | do tysięcy |
|---|---|---|---|
| 2683 | 2680 | 2700 | 3000 |
| 4450 | 4450 | 4500 | 4000 |
| 7049 | 7050 | 7000 | 7000 |
| 995 | 1000 | 1000 | 1000 |

```callout
kind: uwaga
text: 'Czasem zaokrąglenie „przeskakuje” przez kilka rzędów: 995 zaokrąglone do dziesiątek to 1000, bo 99 dziesiątek i jeszcze jedna to 100 dziesiątek, czyli tysiąc.'
```

## Zaokrąglanie w sklepie

Zaokrąglanie pomaga **szacować** – szybko sprawdzić, ile mniej więcej coś wyniesie.

```reveal
title: Czy wystarczy pieniędzy?
prompt: 'Kuba ma 100 zł. Chce kupić piłkę za 48 zł, koszulkę za 29 zł i skarpetki za 18 zł. Czy wystarczy mu pieniędzy? Oszacuj, zaokrąglając ceny do dziesiątek.'
hint: Zaokrąglij każdą cenę do pełnych dziesiątek i dodaj.
answer: '48 ≈ 50, 29 ≈ 30, 18 ≈ 20. Razem około 50 + 30 + 20 = 100 zł. Wszystkie ceny zaokrągliliśmy w górę, więc naprawdę zakupy kosztują **trochę mniej niż 100 zł** (dokładnie 95 zł). Wystarczy!'
```

## Sprawdź się

```quiz
title: Zaokrąglanie
questions:
  - question: Liczba 64 zaokrąglona do dziesiątek to…
    options:
      - text: '60'
        correct: true
      - text: '70'
        feedback: Cyfra jedności to 4 – zaokrąglamy w dół.
      - text: '65'
        feedback: 65 to nie jest pełna dziesiątka.
      - text: '100'
  - question: Liczba 385 zaokrąglona do dziesiątek to…
    options:
      - text: '390'
        correct: true
      - text: '380'
        feedback: 'Piątka na końcu – umowa: w górę.'
      - text: '400'
        feedback: To zaokrąglenie do setek.
  - question: Liczba 7549 zaokrąglona do tysięcy to…
    options:
      - text: '8000'
        correct: true
      - text: '7000'
        feedback: Patrzymy na cyfrę setek. To 5 – zaokrąglamy w górę.
      - text: '7500'
        feedback: To zaokrąglenie do setek.
      - text: '7550'
  - question: Które liczby po zaokrągleniu do setek dają 500?
    multiple: true
    options:
      - text: '450'
        correct: true
      - text: '549'
        correct: true
      - text: '501'
        correct: true
      - text: '449'
        feedback: Cyfra dziesiątek to 4 – w dół, do 400.
      - text: '550'
        feedback: 'Piątka w rzędzie dziesiątek – w górę, do 600.'
    explanation: Do 500 zaokrąglamy wszystkie liczby od 450 do 549.
```

```reveal
title: Zadanie – wyzwanie
prompt: Zosia pomyślała o pewnej liczbie dwucyfrowej. Po zaokrągleniu do dziesiątek wyszło jej 70. Jakie to mogły być liczby? Ile ich jest?
hint: Wyobraź sobie dolinkę 70 i dwie górki obok niej – przy 65 i przy 75. Które liczby stoczą się do 70?
answer: 'Do 70 stoczą się liczby od 65 do 74: **65, 66, 67, 68, 69, 70, 71, 72, 73, 74** – razem 10 liczb. Liczba 75 leży na szczycie i według umowy toczy się w górę, do 80.'
```

## Podsumowanie

- Zaokrąglić liczbę to zastąpić ją najbliższą liczbą „okrągłą”: pełną dziesiątką, setką albo tysiącem. Piszemy **≈**.
- Patrzymy na cyfrę **na prawo** od rzędu, do którego zaokrąglamy: 0–4 → w dół, 5–9 → w górę.
- Liczbę z piątką „w połowie” zaokrąglamy **w górę** – taka jest umowa.
- Zaokrąglanie pomaga szacować wyniki, np. koszt zakupów.
