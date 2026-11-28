---
title: 'Szacowanie wyników – czy to ma sens?'
requirements: ["kl4-6.1.37", "kl4-6.6.1.c"]
minutes: 45
status: szkic
goals:
  - oszacujesz wynik dodawania i odejmowania, zaokrąglając liczby do wygodnych rzędów,
  - wykorzystasz szacowanie do błyskawicznego wykrywania grubych błędów w obliczeniach,
  - zdecydujesz, kiedy przy szacowaniu bezpieczniej zaokrąglić w górę, a kiedy w dół.
keywords: [szacowanie, przybliżenie, zaokrąglanie, kontrola wyniku, wykrywacz błędów]
---

## Czy wystarczy 100 zł przy kasie?

Nina robi z mamą zakupy z jednym banknotem **100 zł** w kieszeni. Do koszyka trafiają cztery produkty: proszek do prania za **38 zł**, kawa za **29 zł**, żółty ser za **17 zł** i chleb za **8 zł**.

Zanim podejdą do kasy, chcą szybko sprawdzić, czy wystarczy pieniędzy. Nikt w sklepie nie liczy tego w słupku! Zamiast tego **szacujemy** wynik w głowie – zamieniamy dokładne ceny na wygodne, okrągłe liczby.

```steps
title: Jak oszacować rachunek Niny w 3 sekundy?
steps:
  - icon: 🛒
    text: 'Mamy do zsumowania cztery ceny: **38 zł**, **29 zł**, **17 zł** i **8 zł**.'
  - icon: ⬆️
    text: 'Zaokrąglamy każdą cenę **w górę** do najbliższej dziesiątki: $38 \to 40$, $29 \to 30$, $17 \to 20$, $8 \to 10$.'
  - icon: ➕
    text: 'Dodajemy okrągłe liczby w pamięci: $40 + 30 + 20 + 10 = 100$ zł.'
  - title: Pewny wniosek!
    text: 'Każda prawdziwa cena była **mniejsza** niż nasza zaokrąglona kwota. Skoro nawet zawyżona suma wynosi 100 zł, to prawdziwy rachunek jest **na pewno mniejszy niż 100 zł**! Pieniędzy wystarczy z zapasem (dokładnie zapłacą 92 zł).'
done: W sklepie to bezcenna umiejętność!
```

## Po co szacujemy? Dwie wielkie korzyści

```callout
kind: definicja
title: Szacowanie wyniku
text: '**Szacowanie** to przybliżone obliczenie wyniku w pamięci po zaokrągleniu liczb do wygodnych dziesiątek, setek lub tysięcy. Wynik zapisujemy ze znakiem przybliżenia **≈** (czytamy: „w przybliżeniu równa się”).'
```

Szacowanie przydaje się w dwóch sytuacjach:

1. **W codziennych decyzjach**, gdy nie potrzebujesz dokładności co do złotówki czy minuty (czy zmieszczę zakupy w budżecie? czy dojadę w dwie godziny?).
2. **Jako wykrywacz grubych błędów!** Nawet przy liczeniu na kalkulatorze łatwo wcisnąć klawisz dwa razy albo zapomnieć o zerze. Przy liczeniu pisemnym łatwo zapomnieć o przeniesieniu albo źle podpisać kolumny. **Szybkie oszacowanie od razu bije na alarm**, gdy wynik nie ma sensu!

Spójrz na przykład: ktoś dodał $398 + 512$ i otrzymał **9100** (albo **810**). Oszacujmy w sekundę:
$$398 + 512 \approx 400 + 500 = 900$$
Wynik musi leżeć bardzo blisko **900**! Liczba 9100 jest dziesięć razy za duża – oczywisty błąd (dokładny wynik to **910**).

## W górę czy w dół? Myśl rozsądnie!

Przy zwykłym sprawdzeniu sensu wyniku zaokrąglamy liczby według znanych zasad (0–4 w dół, 5–9 w górę). Ale w praktycznych decyzjach czasem mądrzej zaokrąglić **wszystkie liczby w jedną stronę**:

```callout
kind: wskazowka
title: Kiedy w górę, a kiedy w dół?
text: |
  - **Sprawdzasz, czy wystarczy pieniędzy (budżet)?** Zaokrąglij wszystkie ceny **w górę**. Jeśli nawet zawyżona suma mieści się w Twoim budżecie, pieniędzy starczy na pewno!
  - **Sprawdzasz, czy udało się przekroczyć cel (np. zebrać co najmniej 1000 zł)?** Zaokrąglij wszystkie kwoty **w dół**. Jeśli nawet zaniżona suma przekracza 1000 zł, cel został osiągnięty na pewno!
```

A co się stanie, jeśli oszacowanie wyjdzie **bardzo blisko granicy** (na przykład mamy 100 zł, a oszacowanie w górę dało 110 zł)? Wtedy samo oszacowanie w górę nie daje pewności – może starczy, a może zabraknie kilku złotych. W takiej sytuacji **trzeba policzyć dokładnie**!

```callout
kind: uwaga
title: Oszacowanie blisko granicy nie rozstrzyga!
text: 'Jeśli w sali jest 90 miejsc, a oszacowana liczba gości to około 90, nie zgaduj, czy wszyscy się zmieszczą – wtedy wykonaj dokładne obliczenie!'
```

## Twoja kolej

```match
title: Połącz działanie z najlepszym oszacowaniem do setek
pairs:
  - { left: '492 + 308', right: 'ok. 800' }
  - { left: '912 − 289', right: 'ok. 600' }
  - { left: '684 + 519', right: 'ok. 1200' }
  - { left: '805 − 496', right: 'ok. 300' }
  - { left: '198 + 205 + 311', right: 'ok. 700' }
```

```reveal
title: Zadanie 1 – zakupy na urodziny
prompt: 'Maja ma 200 zł na prezent urodzinowy dla młodszego brata. Chce kupić zestaw klocków za 78 zł, grę za 56 zł i puzzle za 47 zł. Oszacuj w głowie bez dokładnego liczenia, czy 200 zł na pewno wystarczy.'
hint: 'Zaokrąglij każdą z trzech cen w górę do pełnych dziesiątek i dodaj je w pamięci.'
answer: |
  Zaokrąglamy każdą cenę **w górę** do dziesiątek:
  - $78 \to 80$ zł,
  - $56 \to 60$ zł,
  - $47 \to 50$ zł.
  Zawyżona suma: $80 + 60 + 50 = 190$ zł.
  Ponieważ nawet po zaokrągleniu w górę wychodzi mniej niż 200 zł, **pieniędzy wystarczy na sto procent**! (Dokładna kwota to $78 + 56 + 47 = 181$ zł).
```

```reveal
title: Zadanie 2 – wykrywacz błędów bez kalkulatora
prompt: |
  Kacper policzył na kartce cztery działania. Dwa z nich zawierają gruby błąd! Wskaż błędne wyniki **bez dokładnego liczenia**, używając tylko szacowania:
  (a) $489 + 312 = 801$
  (b) $714 - 289 = 525$
  (c) $1985 + 2034 = 4019$
  (d) $5012 - 1995 = 2017$
hint: 'Zaokrąglij liczby w (a) i (b) do setek, a w (c) i (d) do tysięcy.'
answer: |
  - (a) $489 + 312 \approx 500 + 300 = 800$. Wynik **801** ma pełny sens (i jest poprawny!).
  - (b) $714 - 289 \approx 700 - 300 = 400$. Wynik **525** jest o ponad 100 za duży → **BŁĄD!** (Dokładnie: 425).
  - (c) $1985 + 2034 \approx 2000 + 2000 = 4000$. Wynik **4019** ma pełny sens (i jest poprawny!).
  - (d) $5012 - 1995 \approx 5000 - 2000 = 3000$. Wynik **2017** jest o tysiąc za mały → **BŁĄD!** (Dokładnie: 3017).
```

```reveal
title: Zadanie 3 – sala kinowa i pułapka granicy
prompt: 'Mała sala kinowa ma 90 miejsc. Na seans wybierają się trzy klasy: 28 uczniów, 31 uczniów i 29 uczniów, a także 3 nauczycieli. Czy samo szybkie oszacowanie (30 + 30 + 30 = 90) wystarczy, by mieć pewność, że wszyscy usiądą? Sprawdź dokładnie!'
hint: 'Liczba 90 z oszacowania jest dokładnie równa liczbie miejsc w sali – w dodatku w oszacowaniu pominięto opiekunów!'
answer: |
  Samo oszacowanie **nie wystarczy**, bo wynik 90 leży na samej granicy pojemności sali! Trzeba policzyć dokładnie:
  - Uczniowie: $28 + 31 + 29 = 59 + 29 = 88$ osób.
  - Razem z 3 nauczycielami: $88 + 3 = 91$ osób.

  W sali jest 90 miejsc, więc dla **jednej osoby zabraknie miejsca**! Gdy szacowanie wychodzi tuż przy granicy, zawsze robimy dokładny rachunek.
```

## Sprawdź się

```quiz
title: Szacowanie wyników
questions:
  - question: 'Która liczba najlepiej szacuje sumę 397 + 608 + 204?'
    options:
      - text: '1200'
        correct: true
      - text: '1000'
        feedback: 'Zaokrąglij każdą liczbę do setek: 400 + 600 + 200.'
      - text: '1400'
      - text: '1100'
    explanation: '397 ≈ 400, 608 ≈ 600, 204 ≈ 200. Suma: 400 + 600 + 200 = 1200.'
  - question: 'Który z poniższych wyników odejmowania 8125 − 3980 jest z pewnością błędny?'
    options:
      - text: '5145'
        correct: true
      - text: '4145'
        feedback: '8000 − 4000 = 4000, więc 4145 jest bardzo blisko poprawnego rzędu wielkości (i jest dokładnym wynikiem!).'
      - text: '4100'
        feedback: 'To dobre przybliżenie, choć nie wynik dokładny.'
      - text: '4150'
    explanation: 'Szacujemy do tysięcy: 8000 − 4000 = 4000. Liczba 5145 jest aż o ponad tysiąc za duża!'
  - question: 'Masz 50 zł i chcesz kupić trzy rzeczy za 14 zł, 16 zł i 18 zł. Jak najbezpieczniej oszacować, czy pieniędzy wystarczy?'
    options:
      - text: 'Zaokrąglić w górę: 15 + 20 + 20 = 55 zł – wychodzi powyżej 50 zł, więc trzeba policzyć dokładnie.'
        correct: true
      - text: 'Zaokrąglić w dół: 10 + 10 + 10 = 30 zł – na pewno wystarczy!'
        feedback: 'Zaokrąglanie cen w dół może Cię oszukać – prawdziwa cena jest wyższa niż oszacowana!'
      - text: 'Dodać tylko dwie najdroższe rzeczy.'
      - text: 'Zignorować końcówki i pomnożyć 10 · 3.'
    explanation: 'Oszacowanie w górę (55 zł) przekroczyło 50 zł, więc sprawdzamy dokładnie: 14 + 16 + 18 = 48 zł – wystarczy, zostaną 2 zł!'
  - question: 'Klasa ma uzbierać minimum 1000 zł na wycieczkę. Z trzech kiermaszów uzbierano: 342 zł, 418 zł i 325 zł. Które oszacowanie daje 100% pewności, że cel został osiągnięty?'
    options:
      - text: 'W dół: 300 + 400 + 300 = 1000 zł – skoro nawet zaniżone kwoty dają 1000 zł, cel jest na pewno przekroczony!'
        correct: true
      - text: 'W górę: 400 + 500 + 400 = 1300 zł.'
        feedback: 'Zawyżona suma 1300 zł nie daje pewności – np. 310 + 310 + 310 zaokrąglone w górę też dałoby 1200 zł, mimo że razem to tylko 930 zł!'
      - text: 'Tylko dwie pierwsze kwoty: 342 + 418.'
      - text: 'Nie da się tego oszacować.'
    explanation: 'Skoro każda prawdziwa kwota jest większa niż 300, 400 i 300, to ich prawdziwa suma jest na pewno większa niż 1000 zł.'
  - question: 'W którym z poniższych działań dokładny wynik będzie WIĘKSZY niż 1000?'
    options:
      - text: '615 + 428'
        correct: true
      - text: '485 + 492'
        feedback: 'Obie liczby są mniejsze od 500, więc ich suma jest mniejsza niż 1000.'
      - text: '1410 − 455'
        feedback: '1410 − 410 = 1000, a tu odejmujemy jeszcze więcej (455), więc wynik będzie mniejszy od 1000.'
      - text: '299 + 301 + 380'
        feedback: '299 + 301 = 600, a 600 + 380 = 980 < 1000.'
    explanation: '600 + 400 = 1000, a 615 > 600 i 428 > 400, więc suma 615 + 428 jest z pewnością większa od 1000.'
```

## Podsumowanie

- **Szacowanie** to szybkie obliczenie przybliżonego wyniku po zaokrągleniu liczb (używamy znaku **≈**).
- Przed lub po każdym trudniejszym rachunku pisemnym oszacuj wynik – to najlepszy **wykrywacz grubych błędów**.
- Sprawdzając, czy zmieścisz się w budżecie, zaokrąglaj **w górę**. Sprawdzając, czy udało się przekroczyć cel minimalny, zaokrąglaj **w dół**.
- Gdy oszacowanie wychodzi bardzo blisko granicy, zawsze wykonaj **dokładne obliczenie**.
