---
title: Ogniwa połączone szeregowo i I prawo Kirchhoffa w doświadczeniu
requirements: ["VII.7", "VII.9.a", "VII.9.b"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, dlaczego napięcia ogniw połączonych szeregowo się dodają, i powiążesz to z zasadą zachowania energii,
  - obliczysz napięcie zestawu ogniw, także gdy któreś ogniwo jest odwrócone,
  - zaplanujesz i przeprowadzisz pomiar napięć ogniw połączonych szeregowo,
  - pokażesz doświadczalnie I prawo Kirchhoffa i wyjaśnisz je zasadą zachowania ładunku.
keywords: [ogniwo, bateria, połączenie szeregowe, napięcie, energia, zasada zachowania energii, węzeł, I prawo Kirchhoffa, amperomierz, woltomierz]
---

## Co jest w środku płaskiej baterii?

Płaska bateria $4{,}5\ \text{V}$ składa się z trzech ogniw po $1{,}5\ \text{V}$, połączonych jedno za drugim. Prostokątna bateria $9\ \text{V}$ kryje w środku sześć małych ogniw, a akumulator samochodowy $12\ \text{V}$ – sześć ogniw po około $2\ \text{V}$.

Łącząc ogniwa szeregowo, dostajemy większe napięcie. W tej lekcji zobaczysz, dlaczego napięcia się dodają i co to ma wspólnego z energią. Potem sprawdzisz to pomiarem – razem z jeszcze jednym prawem obwodów: co dzieje się z prądem w miejscu, w którym przewody się rozgałęziają.

## Napięcie to energia na każdy kulomb

Ogniwo dzięki reakcjom chemicznym przekazuje energię ładunkom, które przez nie przepływają. Napięcie mówi, ile energii dostaje każdy kulomb ładunku:

$$
U = \frac{W}{q}, \qquad 1\ \text{V} = 1\ \frac{\text{J}}{\text{C}}
$$

Ogniwo $1{,}5\ \text{V}$ daje więc każdemu kulombowi $1{,}5\ \text{J}$ energii. W obwodzie ładunek oddaje tę energię odbiornikom – na przykład żarówce, która zamienia ją w światło i ciepło.

```scene
model: fizyka/ogniwa-szeregowo
title: Schody energii
caption: 'Ogniwa 1,5 V połączone szeregowo. Kliknięcie ogniwa je odwraca. Wykres pod obwodem pokazuje, ile energii ma każdy kulomb ładunku w kolejnych miejscach obwodu. Model: opór wewnętrzny ogniw pomijamy, żarówka ma stały opór 15 Ω.'
height: 490
controls:
  - { id: liczba, label: Liczba ogniw, type: slider, min: 1, max: 4, step: 1, value: 1 }
  - { id: zarowka, label: Żarówka, type: toggle, value: false }
steps:
  - title: Jedno ogniwo
    text: 'Woltomierz pokazuje $1{,}50\ \text{V}$. Na wykresie pod spodem jeden stopień: każdy kulomb, który przechodzi przez ogniwo od bieguna „−” do „+”, zyskuje $1{,}5\ \text{J}$.'
    focus: schody
    state: { liczba: 1, odwrocone: "", zarowka: false, schody: true }
  - title: Trzy ogniwa w rzędzie
    text: 'Biegun „+” każdego ogniwa dotyka bieguna „−” następnego. Ten sam ładunek przechodzi przez wszystkie trzy i w każdym zyskuje $1{,}5\ \text{J}$. Razem: $4{,}5\ \text{J}$ na kulomb, czyli $4{,}5\ \text{V}$.'
    focus: suma
    state: { liczba: 3, odwrocone: "", zarowka: false, schody: true }
  - title: Energia trafia do żarówki
    text: 'Dołączamy żarówkę. Ładunek, który zyskał w ogniwach $4{,}5\ \text{J}$ na kulomb, oddaje dokładnie tyle samo w żarówce. Kliknij „puść ładunek” i obserwuj, jak wspina się po schodach w ogniwach i schodzi w żarówce.'
    focus: zarowka
    state: { liczba: 3, odwrocone: "", zarowka: true, schody: true }
  - title: Jedno ogniwo odwrócone
    text: 'Środkowe ogniwo włożono odwrotnie. Przechodząc przez nie, ładunek **traci** $1{,}5\ \text{J}$ na kulomb – schodek prowadzi w dół. Napięcie zestawu: $1{,}5\ \text{V} - 1{,}5\ \text{V} + 1{,}5\ \text{V} = 1{,}5\ \text{V}$. Dlatego pilot z jedną baterią włożoną odwrotnie zwykle nie działa.'
    focus: ogniwo
    state: { liczba: 3, odwrocone: "2", zarowka: true, schody: true }
  - title: Za dużo napięcia
    text: 'Cztery ogniwa dają $6\ \text{V}$. Żarówka przeznaczona na $4{,}5\ \text{V}$ dostaje więcej energii, niż powinna – świeci jaśniej, ale szybko się przepali.'
    focus: zarowka
    state: { liczba: 4, odwrocone: "", zarowka: true, schody: true }
  - title: Twoja kolej
    text: 'Ustaw cztery ogniwa i odwracaj je kliknięciem. Przewiduj odczyt woltomierza, zanim spojrzysz na wynik.'
    state: { liczba: 4, odwrocone: "", zarowka: false, schody: true }
parts:
  - id: ogniwo
    name: Ogniwa
    text: 'Każde ma napięcie $1{,}5\ \text{V}$. Kliknięcie odwraca ogniwo – zamienia miejscami jego bieguny.'
  - id: woltomierz
    name: Woltomierz
    text: 'Jego sondy dotykają skrajnych zacisków zestawu. Woltomierz pokazuje napięcie całego zestawu ze znakiem.'
  - id: suma
    name: Zapis dodawania
    text: 'Napięcia ogniw dodajemy z uwzględnieniem kierunku: odwrócone ogniwo wchodzi do sumy z minusem.'
  - id: zarowka
    name: Żarówka
    text: 'Przeznaczona na $4{,}5\ \text{V}$ i $0{,}3\ \text{A}$. Ładunek oddaje jej całą energię, którą zyskał w ogniwach.'
  - id: schody
    name: Schody energii
    text: 'Energia przypadająca na $1\ \text{C}$ ładunku w kolejnych miejscach obwodu. Ogniwo to stopień w górę, odbiornik – zejście w dół.'
  - id: ladunek
    name: Ładunek 1 C
    text: 'Umowny ładunek dodatni okrąża obwód w kierunku umownym prądu. Elektrony płyną w przeciwną stronę.'
```

```callout
kind: zapamietaj
title: Dodawanie napięć i zasada zachowania energii
text: |
  Napięcie zestawu ogniw połączonych szeregowo jest sumą napięć ogniw:

  $$
  U = U_1 + U_2 + U_3 + \ldots
  $$

  Ogniwo odwrócone dodajemy z minusem. Wynika to z **zasady zachowania energii**: ten sam ładunek przechodzi przez wszystkie ogniwa i w każdym zyskuje porcję energii. W obwodzie oddaje odbiornikom dokładnie tyle energii, ile zyskał w ogniwach – nic nie powstaje z niczego i nic nie ginie.
```

Woltomierz pokazuje pełne napięcie ogniw, gdy nie płynie przez nie duży prąd. Pod obciążeniem napięcie zestawu jest trochę mniejsze, bo część energii ładunek traci jeszcze wewnątrz ogniwa. Mówimy, że ogniwo ma **opór wewnętrzny**. W tej lekcji go pomijamy.

```derivation
title: Przykład – latarka z czterema ogniwami
task: 'U = \ ?\quad \text{(4 ogniwa po } 1{,}5\ \text{V, jedno odwrócone)}'
idea: 'Trzy ogniwa włożone poprawnie dają po $+1{,}5\ \text{V}$, a odwrócone odejmuje $1{,}5\ \text{V}$ – ładunek traci w nim energię.'
steps:
  - eq: 'U = 1{,}5\ \text{V} + 1{,}5\ \text{V} + 1{,}5\ \text{V} - 1{,}5\ \text{V}'
    op: 'Dodajemy'
final: 'U = 3\ \text{V}'
result: 'Latarka dostaje $3\ \text{V}$ zamiast $6\ \text{V}$ – świeci słabo albo wcale. Odwrócone ogniwo nie tylko nie pomaga, ale znosi działanie jednego z poprawnie włożonych.'
```

## Doświadczenie: czy napięcia naprawdę się dodają?

```steps
title: Plan doświadczenia
steps:
  - icon: ❓
    title: Problem badawczy
    text: 'Jak napięcie zestawu ogniw połączonych szeregowo zależy od napięć poszczególnych ogniw?'
  - icon: 💡
    title: Hipoteza
    text: 'Napięcie zestawu jest równe sumie napięć ogniw, a ogniwo odwrócone zmniejsza tę sumę o swoje napięcie.'
  - icon: 🧰
    title: Potrzebne przyrządy
    text: 'Trzy ogniwa AA ($1{,}5\ \text{V}$), najlepiej nowe; pojemnik na ogniwa albo taśma izolacyjna; miernik uniwersalny ustawiony na pomiar napięcia stałego (zakres $20\ \text{V}$); dwa przewody z krokodylkami.'
  - icon: 🦺
    title: Bezpieczeństwo
    text: 'Nie łącz biegunów ogniwa samym przewodem – to zwarcie: ogniwo się nagrzewa i może z niego wyciec elektrolit. Nie rozcinaj baterii. Doświadczenie wykonuj tylko z ogniwami, nigdy z gniazdkiem sieciowym.'
  - icon: ▶️
    title: Przebieg
    text: '1) Zmierz napięcie każdego ogniwa osobno i zapisz. 2) Połącz dwa ogniwa szeregowo („+” jednego do „−” drugiego) i zmierz napięcie na skrajnych biegunach. 3) Dołącz trzecie ogniwo i zmierz. 4) Odwróć środkowe ogniwo i zmierz jeszcze raz.'
  - icon: 🔍
    title: Na co uważać
    text: 'Czerwoną sondę przykładaj do bieguna „+”, czarną do „−”. Gdy pomylisz bieguny, miernik pokaże wynik z minusem – to też cenna informacja.'
done: Rozumiem plan
```

Przykładowe wyniki (miernik o rozdzielczości $0{,}01\ \text{V}$):

| co mierzymy | odczyt |
| --- | --- |
| ogniwo A | $1{,}58\ \text{V}$ |
| ogniwo B | $1{,}56\ \text{V}$ |
| ogniwo C | $1{,}57\ \text{V}$ |
| A + B szeregowo | $3{,}14\ \text{V}$ |
| A + B + C szeregowo | $4{,}71\ \text{V}$ |
| A + B odwrócone + C | $1{,}59\ \text{V}$ |

**Obserwacje:** nowe ogniwa mają trochę więcej niż $1{,}5\ \text{V}$. Napięcie dwóch ogniw to $1{,}58\ \text{V} + 1{,}56\ \text{V} = 3{,}14\ \text{V}$, trzech – $4{,}71\ \text{V}$. Z odwróconym ogniwem B: $1{,}58\ \text{V} - 1{,}56\ \text{V} + 1{,}57\ \text{V} = 1{,}59\ \text{V}$.

**Wniosek:** napięcie ogniw połączonych szeregowo jest sumą ich napięć, a ogniwo odwrócone wchodzi do sumy z minusem. Hipoteza się potwierdziła. W Twoim pomiarze suma może różnić się od odczytu o $0{,}01$–$0{,}02\ \text{V}$ – to mieści się w niepewności pomiaru.

```callout
kind: wskazowka
title: Co zrobić, gdy wynik wyjdzie inaczej?
text: |
  - **Trzy ogniwa dają około $1{,}5\ \text{V}$.** Jedno z ogniw jest odwrócone. Sprawdź, czy „+” zawsze styka się z „−”.
  - **Wynik jest wyraźnie mniejszy od sumy.** Któryś styk jest słaby (luźny krokodylek, brudny biegun) albo ogniwo jest zużyte. Zmierz każde ogniwo osobno jeszcze raz.
  - **Miernik pokazuje 0.** Obwód pomiarowy jest przerwany albo pokrętło stoi na złym zakresie (np. na pomiarze prądu).
  - **Z dołączoną żarówką napięcie spada.** To skutek oporu wewnętrznego ogniw – im większy prąd, tym większy spadek.
```

## Prąd w węźle: I prawo Kirchhoffa

Z lekcji [o obwodach szeregowych i równoległych](/lekcja/pp2026-lo-1-fizyka-podstawowy/t-iv-1) wiesz już, że w połączeniu równoległym prąd ze źródła rozdziela się na gałęzie. Miejsce, w którym przewody się rozgałęziają, to **węzeł**. Teraz sprawdzimy to pomiarem: przeniesiemy amperomierz w cztery miejsca obwodu.

```scene
model: fizyka/laboratorium-obwodow
title: Amperomierz w czterech miejscach
caption: 'Dwie żarówki połączone równolegle: 15 Ω i 30 Ω, źródło 4,5 V. Amperomierz wpinamy szeregowo kolejno w różne przewody i odczytujemy natężenie prądu. Model: przewody i źródło bez oporu.'
height: 440
params: { uklad: rownolegly, mierniki: true, napiecie: 4.5, opor1: 15, opor2: 30 }
controls:
  - { id: opor2, label: Opór żarówki 2, type: slider, min: 5, max: 30, step: 1, value: 30, unit: Ω }
steps:
  - title: Przed węzłem
    text: 'Amperomierz w przewodzie wychodzącym ze źródła, przed rozgałęzieniem. Odczyt: $0{,}45\ \text{A}$ – to prąd, który **wpływa** do węzła.'
    focus: amperomierz
    state: { uklad: rownolegly, mierniki: true, napiecie: 4.5, opor1: 15, opor2: 30, amperomierz: glowny, woltomierz: brak }
  - title: Gałąź pierwszej żarówki
    text: 'Przenosimy amperomierz do gałęzi żarówki 1 ($15\ \Omega$). Odczyt: $0{,}30\ \text{A}$.'
    focus: amperomierz
    state: { uklad: rownolegly, mierniki: true, napiecie: 4.5, opor1: 15, opor2: 30, amperomierz: galaz1, woltomierz: brak }
  - title: Gałąź drugiej żarówki
    text: 'W gałęzi żarówki 2 ($30\ \Omega$) płynie $0{,}15\ \text{A}$. Suma prądów w gałęziach: $0{,}30\ \text{A} + 0{,}15\ \text{A} = 0{,}45\ \text{A}$ – dokładnie tyle, ile wpływa do węzła.'
    focus: amperomierz
    state: { uklad: rownolegly, mierniki: true, napiecie: 4.5, opor1: 15, opor2: 30, amperomierz: galaz2, woltomierz: brak }
  - title: Za drugim węzłem
    text: 'W przewodzie powrotnym gałęzie znów się łączą. Amperomierz pokazuje $0{,}45\ \text{A}$ – tyle samo co przed rozgałęzieniem. Ładunek nigdzie się nie zgubił.'
    focus: amperomierz
    state: { uklad: rownolegly, mierniki: true, napiecie: 4.5, opor1: 15, opor2: 30, amperomierz: powrot, woltomierz: brak }
  - title: Twoja kolej
    text: 'Zmień opór żarówki 2 i zmierz prąd w trzech miejscach: przed węzłem i w obu gałęziach. Sprawdź, czy suma prądów w gałęziach nadal równa się prądowi przed węzłem.'
    state: { uklad: rownolegly, mierniki: true, napiecie: 4.5, opor1: 15, opor2: 10, amperomierz: glowny, woltomierz: brak }
parts:
  - id: bateria
    name: Źródło napięcia
    text: 'Utrzymuje napięcie $4{,}5\ \text{V}$. Prąd, który z niego wypływa, jest sumą prądów obu gałęzi.'
  - id: przewody
    name: Przewody i węzły
    text: 'Węzeł to miejsce rozgałęzienia przewodów. Ile ładunku do niego wpływa, tyle z niego wypływa.'
  - id: amperomierz
    name: Amperomierz
    text: 'Mierzy natężenie prądu w przewodzie, w który go wpięto – zawsze szeregowo.'
  - id: zarowka-1
    name: Żarówka 1
    text: 'Opór $15\ \Omega$. Ma pełne napięcie źródła, więc płynie przez nią $\frac{4{,}5\ \text{V}}{15\ \Omega} = 0{,}30\ \text{A}$.'
  - id: zarowka-2
    name: Żarówka 2
    text: 'Jej opór zmieniasz suwakiem. Większy opór – mniejszy prąd w tej gałęzi.'
```

```callout
kind: definicja
title: I prawo Kirchhoffa
text: |
  Suma natężeń prądów wpływających do węzła jest równa sumie natężeń prądów z niego wypływających:

  $$
  I = I_1 + I_2
  $$

  To skutek **zasady zachowania ładunku**. Ładunek nie gromadzi się w węźle i nie znika: ile kulombów wpływa do węzła w każdej sekundzie, tyle z niego wypływa.
```

Jak przeprowadzić ten pokaz w pracowni? Połącz równolegle dwie żarówki (albo dwa oporniki) i zasil je z baterii $4{,}5\ \text{V}$. Najwygodniej mieć trzy amperomierze: jeden w przewodzie przed węzłem i po jednym w każdej gałęzi. Gdy masz jeden miernik, trzeba go przenosić – za każdym razem przy odłączonym zasilaniu, bo amperomierz wpina się w przerwę przewodu.

Przykładowe wyniki: przed węzłem $0{,}44\ \text{A}$, w gałęziach $0{,}29\ \text{A}$ i $0{,}15\ \text{A}$. Suma $0{,}29\ \text{A} + 0{,}15\ \text{A} = 0{,}44\ \text{A}$ zgadza się z prądem przed węzłem. Różnica jednej–dwóch setnych ampera wciąż mieści się w granicach niepewności pomiaru. Większa różnica oznacza zwykle słaby styk albo – przy przenoszeniu jednego miernika – rozgrzaną w międzyczasie żarówkę, której opór się zmienił.

```callout
kind: uwaga
title: Amperomierz tylko szeregowo
text: 'Amperomierz ma bardzo mały opór. Podłączony równolegle do źródła albo do żarówki tworzy zwarcie. Zawsze wpinaj go w przerwę przewodu, a pomiar zaczynaj od największego zakresu miernika.'
```

## Zadania z rozwiązaniem

```reveal
title: 'Zadanie 1: zestaw ogniw do zabawki'
prompt: 'Zabawka potrzebuje napięcia $6\ \text{V}$. Masz ogniwa $1{,}5\ \text{V}$. a) Ile ogniw trzeba połączyć szeregowo? b) Jakie napięcie dostanie zabawka, jeśli jedno z nich włożysz odwrotnie?'
parts:
  - label: 'a) liczba ogniw'
    task: 'n = \frac{6\ \text{V}}{1{,}5\ \text{V}}'
    idea: 'Napięcia ogniw połączonych szeregowo się dodają, więc dzielimy potrzebne napięcie przez napięcie jednego ogniwa.'
    steps:
      - eq: 'n = 4'
    final: 'n = 4'
  - label: 'b) jedno ogniwo odwrócone'
    task: 'U = 3 \cdot 1{,}5\ \text{V} - 1{,}5\ \text{V}'
    idea: 'Trzy ogniwa dodają po $1{,}5\ \text{V}$, a odwrócone odejmuje $1{,}5\ \text{V}$.'
    steps:
      - eq: 'U = 4{,}5\ \text{V} - 1{,}5\ \text{V}'
    final: 'U = 3\ \text{V}'
result: 'Potrzebne są cztery ogniwa połączone szeregowo. Z jednym odwróconym zabawka dostanie tylko $3\ \text{V}$ – połowę potrzebnego napięcia.'
```

```reveal
title: 'Zadanie 2: trzy gałęzie'
prompt: 'Do węzła wpływa prąd $2{,}0\ \text{A}$. Wypływa z niego trzema przewodami. W pierwszym płynie $0{,}5\ \text{A}$, w drugim $0{,}8\ \text{A}$. Jaki prąd płynie w trzecim przewodzie?'
hint: 'Suma prądów wypływających musi być równa prądowi wpływającemu.'
idea: 'Z I prawa Kirchhoffa: $2{,}0\ \text{A} = 0{,}5\ \text{A} + 0{,}8\ \text{A} + I_3$. Brakujący prąd to różnica.'
steps:
  - eq: 'I_3 = 2{,}0\ \text{A} - 0{,}5\ \text{A} - 0{,}8\ \text{A}'
    op: 'Odejmujemy'
final: 'I_3 = 0{,}7\ \text{A}'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Trzy ogniwa po $1{,}5\ \text{V}$ połączono szeregowo, wszystkie w tę samą stronę. Jakie jest napięcie zestawu?'
    options:
      - text: '$4{,}5\ \text{V}$'
        correct: true
        feedback: 'Tak. Napięcia ogniw połączonych szeregowo się dodają.'
      - text: '$1{,}5\ \text{V}$'
        feedback: 'Tyle ma jedno ogniwo. Ładunek przechodzi przez wszystkie trzy i w każdym zyskuje energię.'
      - text: '$0{,}5\ \text{V}$'
        feedback: 'Napięcia się nie dzielą, tylko dodają.'
  - question: 'Co oznacza, że ogniwo ma napięcie $1{,}5\ \text{V}$?'
    options:
      - text: 'każdy kulomb ładunku przechodzący przez ogniwo zyskuje $1{,}5\ \text{J}$ energii'
        correct: true
        feedback: 'Tak. $1\ \text{V} = 1\ \frac{\text{J}}{\text{C}}$.'
      - text: 'ogniwo wytwarza $1{,}5\ \text{C}$ ładunku na sekundę'
        feedback: 'Ładunek przepływający w ciągu sekundy to natężenie prądu, a nie napięcie.'
      - text: 'ogniwo ma $1{,}5\ \text{J}$ energii'
        feedback: 'Ogniwo ma znacznie więcej energii. Napięcie mówi, ile energii dostaje każdy kulomb ładunku.'
  - question: 'Z jaką zasadą zachowania wiąże się dodawanie napięć ogniw połączonych szeregowo?'
    options:
      - text: 'z zasadą zachowania energii'
        correct: true
        feedback: 'Tak. Ładunek zyskuje energię w każdym ogniwie i oddaje ją w odbiornikach – ani więcej, ani mniej.'
      - text: 'z zasadą zachowania ładunku'
        feedback: 'Zasada zachowania ładunku stoi za I prawem Kirchhoffa. Napięcia dotyczą energii na ładunek.'
      - text: 'z zasadą zachowania masy'
        feedback: 'Masa nie ma tu znaczenia. Napięcie to energia przypadająca na ładunek.'
  - question: 'Do węzła wpływa prąd $1{,}2\ \text{A}$, a jedną z dwóch gałęzi wypływa $0{,}4\ \text{A}$. Jaki prąd płynie drugą gałęzią?'
    options:
      - text: '$0{,}8\ \text{A}$'
        correct: true
        feedback: 'Tak: $1{,}2\ \text{A} - 0{,}4\ \text{A} = 0{,}8\ \text{A}$.'
      - text: '$1{,}6\ \text{A}$'
        feedback: 'Z węzła nie może wypływać więcej ładunku, niż do niego wpływa.'
      - text: '$0{,}4\ \text{A}$'
        feedback: 'Gałęzie mogą mieć różne prądy. Suma obu musi dać $1{,}2\ \text{A}$.'
  - question: 'Dlaczego I prawo Kirchhoffa jest skutkiem zasady zachowania ładunku?'
    options:
      - text: 'bo ładunek nie gromadzi się w węźle i nie znika, więc ile wpływa, tyle wypływa'
        correct: true
        feedback: 'Tak. Natężenie prądu to ładunek na sekundę – bilans w węźle musi się zgadzać.'
      - text: 'bo w każdej gałęzi płynie taki sam prąd'
        feedback: 'Prądy w gałęziach mogą być różne. Równa jest suma prądów wpływających i wypływających.'
      - text: 'bo napięcie w węźle jest równe zeru'
        feedback: 'Prawo dotyczy natężenia prądu, a nie napięcia.'
```

## Podsumowanie

- Napięcie to energia przypadająca na jednostkę ładunku: $1\ \text{V} = 1\ \frac{\text{J}}{\text{C}}$.
- Napięcia ogniw połączonych szeregowo się dodają: $U = U_1 + U_2 + \ldots$; ogniwo odwrócone dodajemy z minusem.
- Dodawanie napięć wynika z **zasady zachowania energii**: ładunek zyskuje energię w każdym ogniwie i oddaje ją w odbiornikach.
- **I prawo Kirchhoffa:** suma prądów wpływających do węzła równa się sumie prądów z niego wypływających – to skutek **zasady zachowania ładunku**.
- Oba prawa sprawdzamy pomiarem: woltomierz przykładamy do skrajnych biegunów zestawu ogniw, amperomierz wpinamy szeregowo przed węzłem i w każdą gałąź.
