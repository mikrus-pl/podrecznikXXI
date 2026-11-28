---
title: 'Dodawanie i odejmowanie w pamięci'
requirements: ["kl4-6.1.9"]
minutes: 45
status: szkic
goals:
  - dodasz i odejmiesz liczby w pamięci, dopełniając do pełnych dziesiątek i setek,
  - wykorzystasz sprytne zaokrąglanie i poprawkę przy liczbach kończących się na 8 lub 9,
  - nazwiesz składniki, sumę, odjemną, odjemnik i różnicę.
keywords: [dodawanie w pamięci, odejmowanie w pamięci, składnik, suma, odjemna, odjemnik, różnica, dopełnianie]
---

## Zakupy w piekarni bez kalkulatora

Maja wchodzi do piekarni po śniadanie dla rodziny. Wybiera chleb za **18 zł** i trzy bułki maślane za **15 zł**. Chce szybko sprawdzić w głowie, ile zapłaci i ile reszty dostanie z banknotu **50 zł**.

W kolejce nikt nie wyciąga zeszytu w kratkę. Zamiast tego nasz mózg stosuje sprytne skróty – zamienia trudniejszy rachunek na taki, w którym pojawiają się okrągłe dziesiątki!

## Dopełnianie do pełnej dziesiątki

Wyobraź sobie klocki dziesiątkowe. Masz 18 kostek (jeden słupek i 8 luźnych kostek) oraz 15 kostek (jeden słupek i 5 luźnych kostek). Do pełnego słupka przy 18 brakuje tylko 2 kostek – bierzemy je z piętnastki!

```steps
title: Jak w pamięci policzyć 28 + 15?
steps:
  - icon: 🎯
    text: 'Patrzymy na **28**. Ile brakuje do pełnej dziesiątki, czyli do **30**? Tylko **2**!'
  - icon: ✂️
    text: 'Rozcinamy drugą liczbę: $15 = 2 + 13$.'
  - icon: ➕
    text: 'Najpierw dopełniamy do okrągłej liczby: $28 + 2 = 30$.'
  - icon: ✅
    text: 'Teraz dokładamy resztę: $30 + 13 = 43$. Wynik to **43**!'
done: To naprawdę szybkie!
```

Możesz też użyć drugiego sposobu – rozłożyć obie liczby na dziesiątki i jedności, jak przy segregowaniu klocków:
$$47 + 36 = (40 + 30) + (7 + 6) = 70 + 13 = 83$$

Oba sposoby są świetne! Wybieraj ten, który w danym przykładzie wydaje się łatwiejszy.

```callout
kind: definicja
title: Jak nazywamy liczby w dodawaniu i odejmowaniu?
text: 'W dodawaniu $28 + 15 = 43$ liczby 28 i 15 to **składniki**, a wynik 43 to **suma**. W odejmowaniu $50 - 33 = 17$ liczba 50 to **odjemna**, liczba 33 to **odjemnik**, a wynik 17 to **różnica**.'
```

## Odejmowanie w pamięci – dwa niezawodne sposoby

Wróćmy do Mai w piekarni. Chleb i bułki kosztują razem $18 + 15 = 33$ zł. Maja płaci banknotem 50 zł. Jak w pamięci obliczyć $50 - 33$ albo trudniejsze $83 - 27$?

**Sposób 1: Odejmuj po kawałku (najpierw dziesiątki, potem jedności).**
Aby policzyć $83 - 27$:
- Najpierw odejmij 20: $83 - 20 = 63$.
- Potem odejmij 7 (możesz w dwóch małych skokach, najpierw 3 do 60, potem jeszcze 4): $63 - 3 = 60$, $60 - 4 = 56$.

**Sposób 2: Metoda kasjerki, czyli dopełnianie w górę.**
Zauważ, jak w sklepie wydaje się resztę! Kasjerka nie odejmuje w dół – ona **dopełnia** od ceny do banknotu.

```steps
title: Metoda kasjerki dla 83 − 27
steps:
  - icon: 🏪
    text: 'Zamiast cofać się od 83, pytamy: ile trzeba **dodać** do 27, żeby dojść do 83?'
  - icon: 🪜
    text: 'Skok do najbliższej dziesiątki: od **27** do **30** dokładamy **3**.'
  - icon: 🚀
    text: 'Duży skok po dziesiątkach: od **30** do **80** dokładamy **50**.'
  - icon: 🎯
    text: 'Ostatni mały skok: od **80** do **83** dokładamy **3**.'
  - title: Wniosek
    text: 'Sumujemy wszystkie skoki: $3 + 50 + 3 = 56$. Zatem $83 - 27 = 56$!'
done: Sprytne!
```

Metoda kasjerki jest bezcenna, gdy odejmujesz od okrągłej liczby, na przykład $100 - 64$: od 64 do 70 brakuje **6**, a od 70 do 100 brakuje **30**, więc $100 - 64 = 36$.

## Skok na osi liczbowej

Dodawanie to skok w prawo na osi liczbowej, a odejmowanie to skok w lewo. Sprawdź to na krótkim zadaniu.

```numberline
title: Skok z dopełnianiem
task: 'Zaczynasz w punkcie 28 i robisz skok o 15 w prawo (czyli 28 + 15). Gdzie wylądujesz? Zaznacz wynik na osi.'
min: 20
max: 50
subdivisions: 1
target: 43
tolerance: 0.01
```

## Trik z liczbą „prawie okrągłą”

Co zrobić, gdy musisz dodać **19**, **29** albo **98**? Te liczby są o włos od pełnej dziesiątki albo setki!

- **Dodawanie 19**: zamiast dodawać 19, dodaj **20**, a potem **odejmij 1** (bo dodano o 1 za dużo).
  $$64 + 19 = 64 + 20 - 1 = 84 - 1 = 83$$
- **Odejmowanie 29**: zamiast odejmować 29, odejmij **30**, a potem **dodaj 1**!

```callout
kind: uwaga
title: Dlaczego przy odejmowaniu 29 na końcu DODAJEMY 1?
text: 'Pomyśl o pieniądzach! Masz 72 zł i kupujesz książkę za 29 zł. Jeśli wyjmiesz z portfela równe 30 zł, to zapłacisz o **1 zł za dużo**. Sprzedawca musi Ci tę złotówkę **oddać**! Dlatego $72 - 29 = 72 - 30 + 1 = 42 + 1 = 43$.'
```

Ten sam trik działa z setkami:
- $345 + 99 = 345 + 100 - 1 = 444$,
- $520 - 198 = 520 - 200 + 2 = 322$.

## Twoja kolej

```match
title: Połącz działanie ze sprytnym sposobem w pamięci
pairs:
  - { left: '56 + 19', right: '56 + 20 − 1' }
  - { left: '74 − 29', right: '74 − 30 + 1' }
  - { left: '38 + 25', right: '38 + 2 + 23' }
  - { left: '215 + 98', right: '215 + 100 − 2' }
  - { left: '430 − 199', right: '430 − 200 + 1' }
```

```reveal
title: Zadanie 1 – reszta w sklepie
prompt: 'Bartek kupił zeszyt za 14 zł i zestaw zakreślaczy za 29 zł. Zapłacił banknotem 100 zł. Ile reszty otrzymał? Policz wszystko w pamięci.'
hint: 'Najpierw dodaj 14 + 29 (użyj triku z 30 − 1), a potem od wyniku dopełnij do 100 metodą kasjerki.'
answer: |
  1. Cena zakupów: $14 + 29 = 14 + 30 - 1 = 44 - 1 = 43$ zł.
  2. Reszta z 100 zł (metodą kasjerki): od 43 do 50 brakuje **7**, od 50 do 100 brakuje **50**.
  3. Razem reszty: $7 + 50 = 57$ zł. Bartek otrzymał **57 zł** reszty.
```

```reveal
title: Zadanie 2 – licznik kroków
prompt: 'W sobotę Hania przeszła 3800 kroków, a w niedzielę 2500 kroków. Ile kroków przeszła łącznie przez cały weekend? O ile więcej kroków zrobiła w sobotę niż w niedzielę?'
hint: 'Myśl w setkach: 38 setek + 25 setek oraz 38 setek − 25 setek.'
answer: |
  Liczymy setkami:
  - Suma: $38 + 25 = 38 + 2 + 23 = 63$ setki, czyli **6300 kroków**.
  - Różnica: $38 - 25 = 38 - 20 - 5 = 13$ setek, czyli o **1300 kroków** więcej w sobotę.
```

## Sprawdź się

```quiz
title: Rachunki w pamięci
questions:
  - question: 'Ile wynosi suma 48 + 37?'
    options:
      - text: '85'
        correct: true
      - text: '75'
        feedback: 'Pamiętaj, że 8 + 7 = 15, czyli powstaje dodatkowa dziesiątka.'
      - text: '95'
        feedback: 'Sprawdź: 48 + 2 = 50, a 50 + 35 = 85.'
      - text: '84'
    explanation: 'Dopełniamy 48 do 50: 48 + 2 + 35 = 50 + 35 = 85.'
  - question: 'Który zapis poprawnie ułatwia obliczenie 93 − 39 w pamięci?'
    options:
      - text: '93 − 40 + 1'
        correct: true
      - text: '93 − 40 − 1'
        feedback: 'Jeśli odejmiesz 40, to już jest o 1 za dużo – musisz 1 oddać (dodać), a nie jeszcze raz odjąć.'
      - text: '93 − 30 + 9'
        feedback: 'Trzeba odjąć 30 i jeszcze odjąć 9, a nie dodać 9.'
      - text: '93 + 40 − 1'
    explanation: 'Odejmujemy okrągłe 40 i oddajemy nadmiarowe 1: 93 − 40 + 1 = 53 + 1 = 54.'
  - question: 'Ile wynosi różnica 100 − 36?'
    options:
      - text: '64'
        correct: true
      - text: '74'
        feedback: 'Sprawdź dodawaniem: 74 + 36 = 110, to za dużo o 10!'
      - text: '66'
        feedback: 'Sprawdź: 66 + 36 = 102.'
      - text: '54'
    explanation: 'Od 36 do 40 brakuje 4, a od 40 do 100 brakuje 60. Razem 64.'
  - question: 'Jak nazywa się liczba 45 w działaniu 45 − 18 = 27?'
    options:
      - text: 'odjemna'
        correct: true
      - text: 'odjemnik'
        feedback: 'Odjemnik to liczba, którą odejmujemy (tu 18).'
      - text: 'różnica'
        feedback: 'Różnica to wynik odejmowania (tu 27).'
      - text: 'składnik'
        feedback: 'Składniki występują w dodawaniu.'
    explanation: 'W odejmowaniu pierwsza liczba (ta, od której odejmujemy) to odjemna.'
  - question: 'Ile to jest 460 + 290?'
    options:
      - text: '750'
        correct: true
      - text: '650'
        feedback: '460 + 300 = 760, a teraz odejmij tylko 10.'
      - text: '770'
        feedback: '290 to o 10 mniej niż 300, nie więcej.'
      - text: '740'
    explanation: '460 + 290 = 460 + 300 − 10 = 760 − 10 = 750.'
```

## Podsumowanie

- W dodawaniu liczby to **składniki**, a wynik to **suma**. W odejmowaniu mamy **odjemną**, **odjemnik** i **różnicę**.
- Aby sprawnie dodawać w pamięci, **dopełniaj do pełnej dziesiątki lub setki** (np. $28 + 15 = 28 + 2 + 13 = 43$).
- Odejmując w pamięci, możesz odejmować po kawałku albo **dopełniać w górę metodą kasjerki** (np. $100 - 36$: od 36 do 40 jest 4, do 100 jeszcze 60, razem 64).
- Gdy dodajesz liczbę kończącą się na 8 lub 9, dodaj pełną dziesiątkę i odejmij nadmiar. Gdy odejmujesz taką liczbę, odejmij pełną dziesiątkę i **oddaj** (dodaj) nadmiar.
