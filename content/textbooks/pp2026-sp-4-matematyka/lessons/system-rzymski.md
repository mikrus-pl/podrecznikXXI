---
title: Jak liczyli Rzymianie — system rzymski
requirements: ["kl4-6.1.2"]
minutes: 45
status: szkic
goals:
  - poznasz siedem znaków rzymskich i ich wartości,
  - zastosujesz regułę dodawania i regułę odejmowania,
  - odczytasz i zapiszesz liczby od 1 do 3000 w systemie rzymskim.
keywords: [cyfry rzymskie, system rzymski, I, V, X, L, C, D, M, reguła odejmowania]
---

## Gdzie spotkasz cyfry rzymskie?

Ten podręcznik nazywa się **Podręcznik XXI**. Chodzi o XXI wiek, czyli dwudziesty pierwszy. W szkole klasy też mają rzymskie numery — na przykład klasa **IV**. To zapis, którego używali starożytni Rzymianie ponad dwa tysiące lat temu.

```steps
title: Cyfry rzymskie wokół nas
steps:
  - icon: 🕰️
    text: 'Na tarczach wielu zegarów zamiast 1, 2, 3… są znaki **I, II, III…** aż do **XII**.'
  - icon: 📚
    text: 'W książkach rzymskimi cyframi numeruje się rozdziały i tomy, a w szkole — klasy: I, II, III, **IV**…'
  - icon: 👑
    text: 'Imiona władców: **Bolesław I Chrobry**, **Kazimierz III Wielki**. Wieki: **XXI** wiek.'
  - title: Pytanie
    text: 'Jak odczytać takie liczby? Wystarczy poznać **siedem znaków** i **dwie reguły**.'
```

## Siedem znaków

| znak | I | V | X | L | C | D | M |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| wartość | 1 | 5 | 10 | 50 | 100 | 500 | 1000 |

```callout
kind: ciekawostka
title: Skąd te litery?
text: 'Dwa znaki łatwo zapamiętać dzięki łacinie, językowi Rzymian: **C** jak *centum* — sto, **M** jak *mille* — tysiąc. Słowo „centymetr” to setna część metra, a „milimetr” — tysięczna.'
```

## Dwie reguły

```steps
title: Jak składać znaki?
steps:
  - title: Reguła dodawania
    text: 'Znaki zapisujemy od największego do najmniejszego i **dodajemy** ich wartości: XVI = 10 + 5 + 1 = **16**.'
  - text: 'Znaki I, X, C i M mogą stać obok siebie **najwyżej trzy razy**: III = 3, XXX = 30, MMM = 3000.'
  - title: Reguła odejmowania
    text: 'Gdy mniejszy znak stoi **przed** większym, odejmujemy go: IV = 5 − 1 = **4**, IX = 10 − 1 = **9**.'
  - text: 'Takich par jest tylko sześć: **IV** (4), **IX** (9), **XL** (40), **XC** (90), **CD** (400), **CM** (900).'
  - title: Uwaga
    text: 'Znaki V, L i D nigdy się nie powtarzają i nigdy nie stoją przed większym znakiem.'
```

## Budujemy liczbę rzymską

Najprościej jest zamieniać **każdą cyfrę osobno**: tysiące, setki, dziesiątki i jedności. Kolory są takie same jak przy klockach dziesiątkowych.

```scene
model: matematyka/liczby-rzymskie
title: Liczby rzymskie
caption: Ustaw cyfry suwakami i patrz, jak zmienia się zapis rzymski. Kliknij tabliczkę znaku, żeby zobaczyć, gdzie występuje.
height: 430
controls:
  - { id: tysiace, label: Tysiące, type: slider, min: 0, max: 3, value: 0 }
  - { id: setki, label: Setki, type: slider, min: 0, max: 9, value: 0 }
  - { id: dziesiatki, label: Dziesiątki, type: slider, min: 0, max: 9, value: 0 }
  - { id: jednosci, label: Jedności, type: slider, min: 0, max: 9, value: 3 }
  - { id: wartosci, label: Wartości grup, type: toggle, value: true }
steps:
  - title: Trzy kreski
    text: 'Liczba **3** to trzy jedynki obok siebie: **III** — jak trzy kreski. Ich wartości dodajemy: 1 + 1 + 1.'
    focus: znak-i
    state: { tysiace: 0, setki: 0, dziesiatki: 0, jednosci: 3 }
  - title: Cztery
    text: 'Czwórki nie zapisujemy jako IIII. Stawiamy I **przed** V: **IV** = 5 − 1.'
    focus: odejmowanie
    state: { jednosci: 4 }
  - title: Osiem
    text: '**VIII** = 5 + 1 + 1 + 1. Mniejsze znaki stoją za większym, więc dodajemy.'
    focus: zapis
    state: { jednosci: 8 }
  - title: Cyfra po cyfrze
    text: '24: zamieniamy osobno 20 → **XX** i 4 → **IV**. Razem: **XXIV**.'
    focus: zapis
    state: { dziesiatki: 2, jednosci: 4 }
  - title: Pułapka
    text: '49 to 40 + 9, czyli **XL** + **IX** = **XLIX**. Zapis IL jest błędny — I może stać tylko przed V i X.'
    focus: zapis
    state: { dziesiatki: 4, jednosci: 9 }
  - title: Bieżący rok
    text: 'Rok 2026: 2000 → **MM**, 20 → **XX**, 6 → **VI**. Razem: **MMXXVI**. Zero setek po prostu pomijamy.'
    focus: liczba
    state: { tysiace: 2, setki: 0, dziesiatki: 2, jednosci: 6 }
  - title: Długa liczba
    text: '1987 = **M** + **CM** + **LXXX** + **VII** = MCMLXXXVII. Każda grupa to jedna cyfra naszego zapisu.'
    state: { tysiace: 1, setki: 9, dziesiatki: 8, jednosci: 7 }
parts:
  - id: znak-i
    name: I — jeden
    text: 'Najmniejszy znak. Może stać najwyżej trzy razy z rzędu (III) i **przed V albo X** (IV, IX).'
  - id: znak-v
    name: V — pięć
    text: 'Nigdy się nie powtarza i nie stoi przed większym znakiem.'
  - id: znak-x
    name: X — dziesięć
    text: 'Może stać najwyżej trzy razy z rzędu i **przed L albo C** (XL = 40, XC = 90).'
  - id: znak-l
    name: L — pięćdziesiąt
    text: Nigdy się nie powtarza i nie stoi przed większym znakiem.
  - id: znak-c
    name: C — sto
    text: 'Może stać najwyżej trzy razy z rzędu i **przed D albo M** (CD = 400, CM = 900).'
  - id: znak-d
    name: D — pięćset
    text: Nigdy się nie powtarza i nie stoi przed większym znakiem.
  - id: znak-m
    name: M — tysiąc
    text: 'Największy znak. Trzy razy M to **3000** — największa liczba, którą zapiszesz bez dodatkowych oznaczeń, to 3999.'
  - id: odejmowanie
    name: Pary z odejmowaniem
    text: 'Sześć par, w których mniejszy znak stoi przed większym i **odejmujemy** go: IV, IX, XL, XC, CD, CM.'
  - id: zapis
    name: Zapis rzymski
    text: 'Każda kolorowa grupa to zapis jednej cyfry naszej liczby. Grupy stawiamy obok siebie, od tysięcy do jedności.'
  - id: liczba
    name: Nasz zapis
    text: 'Cyfry w kolorach rzędów: tysiące, setki, dziesiątki, jedności. Każdą zamieniamy na grupę znaków rzymskich.'
```

## Odczytujemy liczbę rzymską

```steps
title: Ile to jest MCMXCIX?
steps:
  - text: 'Szukamy par z odejmowaniem i dzielimy zapis na grupy: **M | CM | XC | IX**.'
  - text: 'M = 1000, CM = 900, XC = 90, IX = 9.'
  - title: Wynik
    text: '1000 + 900 + 90 + 9 = **1999**.'
```

```callout
kind: uwaga
title: Rzymianie nie mieli zera
text: 'W zapisie rzymskim nie ma znaku dla zera. Gdy jakiegoś rzędu brakuje, po prostu go pomijamy: 2006 = MMVI, 305 = CCCV.'
```

## Twoja kolej

```match
title: Połącz zapis rzymski z liczbą
pairs:
  - { left: XIV, right: '14' }
  - { left: XL, right: '40' }
  - { left: LX, right: '60' }
  - { left: XC, right: '90' }
  - { left: CDXX, right: '420' }
  - { left: MMXXVI, right: '2026' }
```

```reveal
title: Zadanie 1
prompt: Uczniowie klas czwartych w roku szkolnym 2026/2027 urodzili się najczęściej w 2016 albo 2017 roku. Zapisz te lata cyframi rzymskimi.
hint: Zamieniaj cyfra po cyfrze — 2000, 10, 6.
answer: '2016 = MM + X + VI = **MMXVI**, a 2017 = **MMXVII**.'
```

```reveal
title: Zadanie 2 — wyzwanie
prompt: Która liczba od 1 do 100 ma najdłuższy zapis rzymski?
hint: Najdłuższe grupy dla jednej cyfry to VIII (8) i LXXX (80).
answer: 'To **88 = LXXXVIII** — aż 8 znaków. Najdłuższa grupa dziesiątek (LXXX) i najdłuższa grupa jedności (VIII) razem.'
```

## Sprawdź się

```quiz
title: Liczby rzymskie
questions:
  - question: Jak zapisać liczbę 9?
    options:
      - text: IX
        correct: true
      - text: VIIII
        feedback: I nie może stać obok siebie więcej niż trzy razy.
      - text: IIX
        feedback: Przed większym znakiem może stać tylko jeden mniejszy.
      - text: XI
        feedback: XI = 10 + 1 = 11.
  - question: Ile to jest MCD?
    options:
      - text: '1400'
        correct: true
      - text: '1600'
        feedback: C stoi przed D, więc odejmujemy — CD = 400.
      - text: '1500'
      - text: '900'
  - question: Który zapis jest błędny?
    options:
      - text: IC
        correct: true
      - text: XC
      - text: CM
      - text: XL
    explanation: 'I może stać tylko przed V i X. Liczbę 99 zapisujemy jako XC + IX = XCIX.'
  - question: Jak zapisać 3000?
    options:
      - text: MMM
        correct: true
      - text: MMMM
      - text: CCC
        feedback: CCC = 300.
      - text: XXX
        feedback: XXX = 30.
```

## Podsumowanie

- Siedem znaków: I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000.
- **Reguła dodawania**: znaki od największego do najmniejszego dodajemy (XVI = 16). I, X, C, M stoją obok siebie najwyżej trzy razy.
- **Reguła odejmowania**: mniejszy znak przed większym odejmujemy — tylko w parach IV, IX, XL, XC, CD, CM.
- Liczbę rzymską najłatwiej zapisać, zamieniając osobno każdą cyfrę: 1987 = M CM LXXX VII.
