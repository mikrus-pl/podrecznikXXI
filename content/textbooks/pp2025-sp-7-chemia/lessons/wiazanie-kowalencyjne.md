---
title: "Wspólna para elektronów: wiązanie kowalencyjne"
requirements: ["II.8"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, po co atomy łączą się w cząsteczki – jaką rolę grają w tym elektrony walencyjne,'
  - 'opiszesz wiązanie kowalencyjne jako wspólną parę elektronów,'
  - 'ustalisz, ile wspólnych par tworzy atom wodoru, chloru, tlenu, azotu i węgla,'
  - 'narysujesz wzór kropkowy prostej cząsteczki, np. $\text{H}_2$, $\text{Cl}_2$, $\text{HCl}$.'
keywords: [wiązanie chemiczne, wiązanie kowalencyjne, wspólna para elektronów, elektrony walencyjne, oktet, dublet, wzór elektronowy]
---

## Samotne atomy i nierozłączne pary

W powietrzu są atomy argonu. Każdy z nich porusza się osobno – argon to gaz zbudowany z pojedynczych atomów, tak samo jak hel i neon.

Z tlenem i azotem jest inaczej. W powietrzu nie ma pojedynczych atomów tlenu ani azotu – są tylko cząsteczki $\text{O}_2$ i $\text{N}_2$. Gaz wodór to cząsteczki $\text{H}_2$, a chlor – $\text{Cl}_2$. Te atomy zawsze trzymają się w parach albo łączą z innymi atomami.

Co trzyma atomy razem i dlaczego argon tego nie potrzebuje? Odpowiedź znów dają elektrony walencyjne.

## Pełna powłoka jak u gazu szlachetnego

Z poprzedniego działu wiesz, że gazy szlachetne prawie nie reagują. Ich ostatnia powłoka jest pełna: hel ma na niej 2 elektrony, neon i argon – po 8. Taki układ elektronów jest wyjątkowo trwały.

Atomy innych pierwiastków łączą się tak, żeby też mieć na ostatniej powłoce 8 elektronów. Atom wodoru, który ma tylko powłokę K, potrzebuje do pełnej powłoki 2 elektronów – jak hel.

```callout
kind: definicja
title: Oktet i dublet
text: '**Oktet** to 8 elektronów na ostatniej powłoce – tak jak u neonu i argonu. **Dublet** to 2 elektrony na powłoce K – tak jak u helu. Atomy, łącząc się z innymi atomami, uzyskują oktet (atom wodoru – dublet).'
```

Atom chloru ma 7 elektronów walencyjnych. Do oktetu brakuje mu jednego. Skąd może go wziąć, skoro drugi atom chloru też ma 7 i też potrzebuje jednego?

## Wspólna para: cząsteczka wodoru i chloru

```steps
title: Dwa atomy, jedna wspólna para
steps:
  - icon: H
    title: Dwa atomy wodoru
    text: 'Każdy atom wodoru ma 1 elektron. Do dubletu brakuje każdemu jednego.'
  - title: Elektrony na środek
    text: 'Atomy zbliżają się i każdy „kładzie na środek” swój elektron. Powstaje **para elektronów**, która należy do obu atomów naraz.'
  - title: Każdy ma dwa
    text: 'Policz elektrony wokół każdego atomu: wspólną parę liczymy do obu atomów. Każdy atom wodoru ma teraz 2 elektrony – dublet, jak hel.'
  - title: Co je trzyma?
    text: 'Wspólne elektrony (ładunek ujemny) przyciągają oba jądra (ładunek dodatni) jednocześnie. To przyciąganie trzyma atomy razem.'
  - icon: Cl
    title: Tak samo chlor
    text: 'Dwa atomy chloru mają po 7 elektronów walencyjnych. Każdy daje do wspólnej pary jeden. Teraz każdy ma wokół siebie 8 elektronów: 6 własnych i 2 wspólne. Tak powstaje cząsteczka $\text{Cl}_2$.'
done: Rozumiem
```

```callout
kind: definicja
title: Wiązanie kowalencyjne
text: '**Wiązanie kowalencyjne** to wspólna para elektronów między dwoma atomami. Każdy atom dokłada do niej po jednym elektronie walencyjnym. Tak łączą się zwykle atomy **niemetali**. We wzorze strukturalnym wspólną parę zaznaczamy kreską: $\text{H}-\text{H}$, $\text{Cl}-\text{Cl}$.'
```

## Jedna, dwie albo trzy wspólne pary

Tlen ma 6 elektronów walencyjnych, a azot – 5. Jednej wspólnej pary im nie wystarczy. Sprawdź na modelu, co robią.

```scene
model: chemia/wiazanie-kowalencyjne-i-dipol
title: Od osobnych atomów do wspólnych par
caption: 'Niebieskie kropki to elektrony walencyjne. Układ atomów jest taki jak we wzorze na kartce – wzór elektronowy pokazuje pary elektronów, a nie prawdziwy kształt cząsteczki.'
height: 460
params: { tryb: lewis }
controls:
  - id: czasteczka
    label: Cząsteczka
    type: choice
    value: H2
    options: [{ value: H2, label: H₂ }, { value: O2, label: O₂ }, { value: N2, label: N₂ }, { value: H2O, label: H₂O }, { value: CH4, label: CH₄ }, { value: CO2, label: CO₂ }]
  - id: etap
    label: Etap
    type: choice
    value: atomy
    options: [{ value: atomy, label: osobne atomy }, { value: kropkowy, label: wspólne pary }, { value: kreskowy, label: kreski }]
  - { id: oktet, label: Policz elektrony przy atomach, type: toggle, value: false }
steps:
  - title: Wodór
    text: 'Dwa atomy wodoru, po jednym elektronie. Przejdź do etapu „wspólne pary” i policz elektrony przy każdym atomie.'
    state: { czasteczka: H2, etap: kropkowy, oktet: true }
    focus: wspolna-para
  - title: 'Tlen: dwie wspólne pary'
    text: 'Atomowi tlenu brakuje do oktetu **dwóch** elektronów. Dwa atomy tlenu tworzą więc dwie wspólne pary – **wiązanie podwójne**: $\text{O}=\text{O}$.'
    state: { czasteczka: O2, etap: kropkowy, oktet: true }
  - title: Pary, które zostają przy atomie
    text: 'Pozostałe elektrony tlenu nie tworzą wiązania. Zostają przy swoim atomie po dwa – to **wolne pary** elektronów.'
    state: { czasteczka: O2, etap: kropkowy, oktet: true }
    focus: wolna-para
  - title: 'Azot: trzy wspólne pary'
    text: 'Azotowi brakuje **trzech** elektronów. Powstają trzy wspólne pary – **wiązanie potrójne**: $\text{N}\equiv\text{N}$. To bardzo mocne wiązanie, dlatego azot z powietrza tak niechętnie reaguje.'
    state: { czasteczka: N2, etap: kropkowy, oktet: true }
  - title: Woda
    text: 'Tlen łączy się z dwoma atomami wodoru. Każdy wodór daje jeden elektron, tlen – dwa. Powstają dwie wspólne pary: $\text{H}-\text{O}-\text{H}$.'
    state: { czasteczka: H2O, etap: kropkowy, oktet: true }
  - title: Kreska zamiast pary
    text: 'We wzorze strukturalnym każdą wspólną parę zastępuje kreska. Metan $\text{CH}_4$ ma cztery wspólne pary – cztery kreski wokół węgla.'
    state: { czasteczka: CH4, etap: kreskowy, oktet: false }
  - title: Twoja kolej
    text: 'Wybierz $\text{CO}_2$. Zanim włączysz liczenie elektronów, przewidź: ile wspólnych par tworzy węgiel z każdym atomem tlenu?'
    state: { czasteczka: CO2, etap: atomy, oktet: false }
parts:
  - id: atom
    name: Atom niemetalu
    text: 'Kółko z symbolem to jądro razem z wewnętrznymi powłokami. Rysujemy przy nim tylko **elektrony walencyjne** – to one tworzą wiązania.'
  - id: wspolna-para
    name: Wspólna para elektronów
    text: 'Dwa elektrony między atomami – po jednym od każdego. Przyciągają oba jądra naraz i to trzyma atomy razem. Jedna para to wiązanie pojedyncze, dwie – podwójne, trzy – potrójne.'
  - id: wolna-para
    name: Wolna para elektronów
    text: 'Para elektronów walencyjnych, która nie tworzy wiązania i zostaje przy jednym atomie.'
  - id: rachunek
    name: Rachunek elektronów
    text: 'Elektrony własne atomu i wspólne pary liczone razem. Przy wodorze wychodzi 2 (dublet), przy pozostałych atomach 8 (oktet).'
```

Liczba wspólnych par, które tworzy atom, wynika z tego, ilu elektronów brakuje mu do oktetu (wodorowi – do dubletu):

| Atom | Elektrony walencyjne | Brakuje do oktetu (dubletu) | Wspólne pary | Przykład |
|---|---|---|---|---|
| wodór $\text{H}$ | 1 | 1 | 1 | $\text{H}-\text{H}$ |
| chlor $\text{Cl}$ | 7 | 1 | 1 | $\text{H}-\text{Cl}$ |
| tlen $\text{O}$ | 6 | 2 | 2 | $\text{H}-\text{O}-\text{H}$, $\text{O}=\text{O}$ |
| azot $\text{N}$ | 5 | 3 | 3 | $\text{N}\equiv\text{N}$, amoniak $\text{NH}_3$ |
| węgiel $\text{C}$ | 4 | 4 | 4 | metan $\text{CH}_4$, $\text{O}=\text{C}=\text{O}$ |

```callout
kind: zapamietaj
title: Liczba kresek przy atomie
text: 'Liczba wspólnych par (kresek), które tworzy atom, to dla wodoru i chloru **1**, dla tlenu **2**, dla azotu **3**, a dla węgla **4**. Niedługo poznasz tę liczbę pod nazwą **wartościowość**.'
```

## Wzór kropkowy krok po kroku

Wzór kropkowy (elektronowy) pokazuje wszystkie elektrony walencyjne: wspólne pary między atomami i wolne pary przy atomach. Narysuj go w czterech krokach.

```steps
title: Wzór kropkowy chlorowodoru HCl
steps:
  - title: 1. Elektrony walencyjne
    text: 'Wodór ma 1 elektron walencyjny, chlor – 7 (grupa 17). Razem: 8 elektronów do rozmieszczenia.'
  - title: 2. Wspólna para
    text: 'Między $\text{H}$ i $\text{Cl}$ stawiamy dwie kropki: jedną od wodoru, jedną od chloru.'
  - title: 3. Reszta przy chlorze
    text: 'Pozostałe 6 elektronów chloru rysujemy przy nim jako trzy wolne pary.'
  - title: 4. Sprawdzenie
    text: 'Wodór ma wokół siebie 2 elektrony (dublet), chlor – 8 (oktet). Wzór strukturalny: $\text{H}-\text{Cl}$.'
done: Gotowe
```

## Ćwiczenia

```reveal
title: Zadanie 1 – ile wspólnych par?
prompt: 'Ustal, ile wspólnych par tworzy atom centralny, i zapisz wiązania w cząsteczce: a) amoniaku $\text{NH}_3$, b) siarkowodoru $\text{H}_2\text{S}$ (siarka leży w grupie 16, pod tlenem).'
hint: 'Policz, ilu elektronów brakuje do oktetu atomowi azotu i atomowi siarki. Każdy wodór tworzy jedną wspólną parę.'
parts:
  - label: 'a) amoniak'
    task: '\text{N}:\ 5\ \text{elektronów walencyjnych}'
    idea: 'Azotowi brakuje 3 elektronów do oktetu, więc tworzy 3 wspólne pary – po jednej z każdym z trzech atomów wodoru.'
    steps:
      - eq: '8 - 5 = 3'
    final: '3\ \text{wspólne pary:}\ \text{N}-\text{H},\ \text{N}-\text{H},\ \text{N}-\text{H}'
  - label: 'b) siarkowodór'
    task: '\text{S}:\ 16 - 10 = 6\ \text{elektronów walencyjnych}'
    idea: 'Siarka, jak tlen z tej samej grupy, potrzebuje 2 elektronów, więc tworzy 2 wspólne pary – po jednej z każdym wodorem.'
    steps:
      - eq: '8 - 6 = 2'
    final: '\text{H}-\text{S}-\text{H}'
```

```reveal
title: Zadanie 2 – dlaczego nie ma cząsteczek Ne₂?
prompt: 'Wodór, tlen i chlor tworzą cząsteczki dwuatomowe. Wyjaśnij, dlaczego neon występuje jako pojedyncze atomy.'
hint: 'Ile elektronów ma neon na ostatniej powłoce?'
answer: 'Atom neonu ma na ostatniej powłoce **8 elektronów** – oktet ma już na starcie. Nie brakuje mu żadnego elektronu, więc nie tworzy wspólnych par z innymi atomami. Dlatego neon, jak inne gazy szlachetne, składa się z pojedynczych atomów.'
```

## Sprawdź się

```quiz
title: Wiązanie kowalencyjne
questions:
  - question: 'Czym jest wiązanie kowalencyjne?'
    options:
      - text: 'wspólną parą elektronów między dwoma atomami'
        correct: true
      - text: 'przejściem protonu z jednego atomu do drugiego'
        feedback: 'Protony są w jądrze i w reakcjach chemicznych się nie przemieszczają.'
      - text: 'przyciąganiem się dwóch jąder atomowych'
        feedback: 'Jądra mają ten sam znak ładunku, więc się odpychają. Trzyma je razem wspólna para elektronów.'
      - text: 'połączeniem dwóch cząsteczek w jedną'
        feedback: 'Wiązanie kowalencyjne łączy atomy wewnątrz cząsteczki.'
  - question: 'Ile wspólnych par elektronów łączy atomy w cząsteczce azotu $\text{N}_2$?'
    options:
      - text: '3'
        correct: true
      - text: '1'
        feedback: 'Atomowi azotu brakuje do oktetu trzech elektronów, a nie jednego.'
      - text: '2'
        feedback: 'Dwie wspólne pary są w cząsteczce tlenu $\text{O}_2$. Azot ma o jeden elektron walencyjny mniej niż tlen.'
      - text: '5'
        feedback: 'Pięć to liczba elektronów walencyjnych azotu, a nie wspólnych par.'
  - question: 'Ile elektronów jest wokół atomu chloru w cząsteczce $\text{Cl}_2$ (licząc wspólną parę)?'
    options:
      - text: '8'
        correct: true
      - text: '7'
        feedback: 'Siedem to elektrony walencyjne atomu przed połączeniem. Wspólna para dokłada mu jeszcze jeden.'
      - text: '14'
        feedback: 'Czternaście to elektrony walencyjne obu atomów razem. Wokół jednego atomu jest ich 8.'
      - text: '2'
        feedback: 'Dwa elektrony ma wokół siebie atom wodoru (dublet). Chlor uzyskuje oktet.'
  - question: 'Które atomy łączą się zwykle wiązaniem kowalencyjnym?'
    options:
      - text: 'atomy niemetali, np. wodoru, tlenu, chloru'
        correct: true
      - text: 'atomy gazów szlachetnych'
        feedback: 'Gazy szlachetne mają już pełną powłokę i prawie nie tworzą wiązań.'
      - text: 'atomy metali, np. sodu i potasu'
        feedback: 'Atomy metali mają mało elektronów walencyjnych i łatwo je oddają. Wspólne pary tworzą przede wszystkim niemetale, którym brakuje elektronów do oktetu.'
  - question: 'Co oznacza kreska we wzorze strukturalnym $\text{H}-\text{O}-\text{H}$?'
    options:
      - text: 'jedną wspólną parę elektronów'
        correct: true
      - text: 'jeden elektron'
        feedback: 'Kreska to para – dwa elektrony, po jednym od każdego atomu.'
      - text: 'jeden proton przekazany między atomami'
        feedback: 'Protony nie przechodzą między atomami.'
      - text: 'wolną parę przy tlenie'
        feedback: 'Kreska między dwoma symbolami to wiązanie. Wolne pary we wzorze strukturalnym zwykle się pomija.'
```

## Podsumowanie

- Atomy łączą się, żeby uzyskać trwały układ elektronów jak gaz szlachetny: **oktet** (8 elektronów na ostatniej powłoce) albo – w przypadku wodoru – **dublet** (2 elektrony).
- W łączeniu się atomów biorą udział tylko **elektrony walencyjne**.
- **Wiązanie kowalencyjne** to wspólna para elektronów; każdy atom daje do niej jeden elektron. Tak łączą się zwykle atomy niemetali.
- Atom tworzy tyle wspólnych par, ilu elektronów brakuje mu do oktetu: H i Cl – 1, O – 2, N – 3, C – 4. Wiązania mogą być pojedyncze, podwójne i potrójne.
- We wzorze strukturalnym jedna kreska oznacza jedną wspólną parę.
