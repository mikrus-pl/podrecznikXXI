---
title: 'Ukryta liczba – działania odwrotne'
requirements: ["kl4-6.1.9", "kl4-6.3.5", "kl4-6.6.3.b"]
minutes: 45
status: szkic
goals:
  - znajdziesz brakującą liczbę w działaniach z okienkiem dla dodawania i odejmowania,
  - wykorzystasz działania odwrotne jak „cofanie filmu”, żeby rozwikłać zagadkę liczbową,
  - sprawdzisz znalezioną liczbę, podstawiając ją z powrotem do równości.
keywords: [ukryta liczba, działania odwrotne, równanie z okienkiem, całość i części, sprawdzenie]
---

## Tajemnicze pudełko Filipa

Filip i Hania bawią się w zgadywankę z pudełkiem guzików. Filip wrzuca po kryjomu pewną liczbę guzików do pudełka, po czym na oczach Hani dokłada jeszcze **17** guzików i mówi: „Teraz w pudełku jest razem **45** guzików! Zgadnij, ile było na początku?”.

Jak Hania może to odkryć bez otwierania pudełka? Wystarczy **cofnąć film**! Skoro Filip dołożył 17 guzików, żeby zobaczyć stan sprzed chwili, trzeba te 17 guzików **odjąć**:
$$45 - 17 = 28$$

Na początku w pudełku było **28** guzików! Sprawdzenie: $28 + 17 = 45$. Zgadza się!

## Dodawanie i odejmowanie odwracają się nawzajem

Dodawanie i odejmowanie to para **działań odwrotnych** – dokładnie tak jak wejście o 5 schodków w górę i zejście o 5 schodków w dół sprowadza Cię w to samo miejsce.

```callout
kind: definicja
title: Działania odwrotne
text: '**Dodawanie i odejmowanie** to działania odwrotne: jeśli do jakiejś liczby dodasz 17, a potem odejmiesz 17, wrócisz do liczby początkowej. Podobnie, jeśli najpierw odejmiesz 19, a potem dodasz 19, wrócisz na start.'
```

W matematyce ukrytą liczbę często oznaczamy pustym okienkiem $\square$ (albo małą literą, na przykład $x$). Są **trzy** podstawowe rodzaje zagadek z okienkiem. Zamiast wkuwać trzy różne regułki na pamięć, spójrz na każdy z nich jak na **całość złożoną z dwóch części**!

```steps
title: Trzy zagadki – jeden pomysł (całość i dwie części)
steps:
  - icon: 📦
    text: '**Typ 1 – brakuje składnika:** $\square + 17 = 45$ (albo $17 + \square = 45$). Liczba **45** to **całość**, a 17 i $\square$ to jej dwie części. Szukamy części → odejmujemy od całości: $\square = 45 - 17 = 28$.'
  - icon: 🍬
    text: '**Typ 2 – brakuje odjemnej:** $\square - 19 = 35$. Z pudełka wyjęto 19 cukierków i zostało jeszcze 35. Okienko $\square$ to pełne pudełko, czyli **całość**! Składamy obie części z powrotem → dodajemy: $\square = 35 + 19 = 54$.'
  - icon: 🔍
    text: '**Typ 3 – brakuje odjemnika:** $62 - \square = 28$. W pudełku były **62** cukierki (**całość**), wyjęto część ($\square$) i zostało 28 (druga część). Szukamy brakującej części → odejmujemy od całości: $\square = 62 - 28 = 34$.'
  - title: Jedna zasada zamiast trzech regułek
    text: 'Zawsze zapytaj: **czy okienko jest całością (największą liczbą), czy jedną z dwóch części?** Jeśli szukasz **całości** – dodaj części. Jeśli szukasz **części** – odejmij drugą część od całości!'
done: Genialnie proste!
```

```callout
kind: uwaga
title: 'Najczęstsza pułapka: 62 − ☐ = 28'
text: 'Gdy widać znak minus, ręka sama ciągnie do dodawania: $62 + 28 = 90$. STOP! Wstaw 90 do okienka i przeczytaj na głos: $62 - 90 = 28$?! To zupełnie bez sensu – od 62 nie można zabrać 90! Dlatego **zawsze sprawdzaj wynik, wstawiając go z powrotem do okienka**.'
```

```callout
kind: zapamietaj
title: Złoty test poprawności
text: 'Po obliczeniu ukrytej liczby wstaw ją w miejsce okienka i sprawdź, czy lewa strona równa się prawej. Dla $62 - \square = 28$: wstawiamy 34 → $62 - 34 = 28$. Lewa strona = prawa strona, czyli odpowiedź jest pewna w stu procentach!'
```

## Cofanie maszyny liczbowej

Wyobraź sobie maszynę, która wykonuje **dwa** działania po kolei. Hania myśli o pewnej liczbie, najpierw **dodaje 15**, potem **odejmuje 8** i na końcu dostaje **30**. O jakiej liczbie pomyślała Hania?

$$[\text{start } \square] \xrightarrow{+15} [\text{po środku}] \xrightarrow{-8} [30]$$

Aby rozwikłać zagadkę, puszczamy maszynę **od końca do początku**, zamieniając każdy krok na działanie odwrotne!
1. Ostatni krok to było $-8$, więc cofając się, robimy **+8**: $30 + 8 = 38$. (Tyle było po środku!)
2. Pierwszy krok to było $+15$, więc cofając się, robimy **−15**: $38 - 15 = 23$. (Tyle było na starcie!)

**Sprawdzenie od początku:** $23 + 15 = 38$, a $38 - 8 = 30$. Zgadza się!

## Twoja kolej

```match
title: Połącz zagadkę z działaniem, które ją rozwiązuje
pairs:
  - { left: '☐ + 26 = 80', right: '80 − 26' }
  - { left: '☐ − 26 = 80', right: '80 + 26' }
  - { left: '80 − ☐ = 26', right: '80 − 26' }
  - { left: '26 + ☐ = 80', right: '80 − 26' }
```

```reveal
title: Zadanie 1 – trzy okienka
prompt: |
  Znajdź ukrytą liczbę w każdym działaniu i sprawdź wynik przez podstawienie:
  (a) $\square + 146 = 320$,
  (b) $\square - 88 = 154$,
  (c) $500 - \square = 237$.
hint: 'W każdym przykładzie najpierw wskaż, która liczba jest całością (największą z trzech).'
answer: |
  - **(a)** Całością jest 320, szukamy części: $\square = 320 - 146 = 174$. Sprawdzenie: $174 + 146 = 320$.
  - **(b)** Całością jest okienko (od niego odejmowano!), więc dodajemy: $\square = 154 + 88 = 242$. Sprawdzenie: $242 - 88 = 154$.
  - **(c)** Całością jest 500, szukamy części: $\square = 500 - 237 = 263$. Sprawdzenie: $500 - 263 = 237$.
```

```reveal
title: Zadanie 2 – cofamy maszynę liczbową
prompt: 'Staś pomyślał pewną liczbę, odjął od niej 24, potem dodał 17 i otrzymał 51. O jakiej liczbie pomyślał Staś?'
hint: 'Zacznij od 51 i odwracaj kroki od końca: zamiast „+17” zrób „−17”, a zamiast „−24” zrób „+24”.'
answer: |
  Cofamy film od końca:
  1. Przed dodaniem 17 było: $51 - 17 = 34$.
  2. Przed odjęciem 24 było: $34 + 24 = 58$.

  Staś pomyślał o liczbie **58**.
  Sprawdzenie od początku: $58 - 24 = 34$, a $34 + 17 = 51$. Idealnie!
```

```reveal
title: Zadanie 3 – ile było w skarbonce?
prompt: 'Pola miała w skarbonce pewną kwotę. Na urodziny dostała od dziadka 45 zł, a następnego dnia wydała 38 zł na grę planszową. Po tych zakupach w skarbonce zostały jej 72 zł. Ile pieniędzy miała Pola przed urodzinami?'
hint: 'Odtwórz historię od końca: najpierw „oddaj” do skarbonki 38 zł wydane na grę, a potem zabierz 45 zł prezentu od dziadka.'
answer: |
  Cofamy wydarzenia od końca:
  1. Tuż przed kupieniem gry Pola miała: $72 + 38 = 110$ zł.
  2. Przed otrzymaniem 45 zł od dziadka miała: $110 - 45 = 65$ zł.

  Przed urodzinami Pola miała w skarbonce **65 zł**.
  Sprawdzenie: $65 + 45 = 110$ zł, a $110 - 38 = 72$ zł.
```

## Sprawdź się

```quiz
title: Ukryta liczba i działania odwrotne
questions:
  - question: 'Jaka liczba kryje się w okienku: ☐ − 37 = 65?'
    options:
      - text: '102'
        correct: true
      - text: '28'
        feedback: 'Sprawdź przez podstawienie: czy 28 − 37 daje 65? Okienko musi być większe niż 65!'
      - text: '92'
        feedback: 'Policz uważnie 65 + 37: 65 + 30 = 95, 95 + 7 = 102.'
      - text: '112'
    explanation: 'Okienko jest całością (odjemną), więc dodajemy: 65 + 37 = 102. Sprawdzenie: 102 − 37 = 65.'
  - question: 'Jaka liczba kryje się w okienku: 94 − ☐ = 38?'
    options:
      - text: '56'
        correct: true
      - text: '132'
        feedback: 'Uwaga! Jeśli wstawisz 132, dostaniesz 94 − 132, a okienko musi być mniejsze niż 94.'
      - text: '66'
        feedback: 'Sprawdź: 94 − 66 = 28, a nie 38.'
      - text: '54'
    explanation: '94 to całość, a okienko to brakująca część: 94 − 38 = 56. Sprawdzenie: 94 − 56 = 38.'
  - question: 'Jaka liczba kryje się w okienku: 275 + ☐ = 600?'
    options:
      - text: '325'
        correct: true
      - text: '335'
        feedback: 'Sprawdź: 275 + 335 = 610 – o 10 za dużo.'
      - text: '875'
        feedback: '600 to suma (całość), więc brakujący składnik musi być mniejszy od 600.'
      - text: '425'
    explanation: '600 − 275 = 325. Sprawdzenie: 275 + 325 = 600.'
  - question: 'Pomyślano liczbę, dodano do niej 25, a potem odjęto 12 i otrzymano 40. Jaka to liczba?'
    options:
      - text: '27'
        correct: true
      - text: '53'
        feedback: 'Sprawdź od początku: 53 + 25 − 12 = 66 ≠ 40. Pamiętaj o odwracaniu znaków przy cofaniu!'
      - text: '3'
        feedback: 'Od końca: najpierw dodajemy 12 (40 + 12 = 52), dopiero potem odejmujemy 25 (52 − 25 = 27).'
      - text: '37'
    explanation: 'Cofamy od końca: 40 + 12 = 52, następnie 52 − 25 = 27. Sprawdzenie: 27 + 25 − 12 = 40.'
  - question: 'W którym z poniższych równań ukrytą liczbę obliczymy przez DODAWANIE?'
    options:
      - text: '☐ − 45 = 120'
        correct: true
      - text: '☐ + 45 = 120'
        feedback: 'Tu 120 jest całością, więc liczymy 120 − 45.'
      - text: '120 − ☐ = 45'
        feedback: 'Tu 120 jest całością, więc liczymy 120 − 45.'
      - text: '45 + ☐ = 120'
        feedback: 'Tu również 120 jest całością, więc odejmujemy.'
    explanation: 'Tylko gdy brakuje odjemnej (☐ − 45 = 120), szukamy całości – wtedy dodajemy: 120 + 45 = 165.'
```

## Podsumowanie

- **Dodawanie i odejmowanie** to działania odwrotne: jedno cofa skutek drugiego.
- W równaniu z okienkiem sprawdź, czy szukasz **całości** (największej liczby – wtedy **dodajesz**), czy jednej z **części** (wtedy **odejmujesz** od całości).
- Wielokrokowe zagadki rozwiązujemy, **cofając się od końca** i odwracając każde działanie ($+$ na $-$, a $-$ na $+$).
- Zawsze wykonaj **sprawdzenie**: wstaw wynik w miejsce okienka i upewnij się, że równość jest prawdziwa.
