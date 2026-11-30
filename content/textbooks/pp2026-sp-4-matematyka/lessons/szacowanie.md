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

```scene
model: matematyka/szacowanie-kwot
title: Rachunek Niny – szacowanie przed kasą
caption: Kliknij „Dodaj kwotę” – każda cena przyciąga się do okrągłej liczby, a pasek oszacowania rośnie. Przerywana linia to 100 zł w kieszeni.
height: 450
params: { zestaw: nina, kierunek: gora, dokladnie: false, ile: 4 }
controls:
  - id: kierunek
    label: Zaokrąglaj
    type: choice
    value: gora
    options: [{ value: gora, label: w górę }, { value: najblizej, label: do najbliższej }, { value: dol, label: w dół }]
  - { id: dokladnie, label: Pokaż sumę dokładną, type: toggle, value: false }
steps:
  - title: Cztery ceny i 100 zł
    text: 'W koszyku są cztery produkty: 38 zł, 29 zł, 17 zł i 8 zł. Przerywana linia pokazuje **100 zł** w kieszeni.'
    state: { kierunek: gora, dokladnie: false, ile: 0 }
  - title: Pierwsza cena w górę
    text: 'Zaokrąglamy **w górę** do pełnej dziesiątki: $38 \to 40$. Na pasku oszacowania pojawia się odcinek 40.'
    state: { kierunek: gora, dokladnie: false, ile: 1 }
  - title: Wszystkie ceny w górę
    text: '$29 \to 30$, $17 \to 20$, $8 \to 10$. Oszacowanie: $40 + 30 + 20 + 10 = 100$ zł.'
    state: { kierunek: gora, dokladnie: false, ile: 4 }
  - title: Pewny wniosek
    text: 'Każda prawdziwa cena jest mniejsza od swojej okrągłej liczby. Skoro nawet zawyżona suma mieści się w 100 zł, pieniędzy wystarczy **na pewno**.'
    state: { kierunek: gora, dokladnie: false, ile: 4 }
  - title: Sprawdzamy dokładnie
    text: 'Suma dokładna to **92 zł**. Jej pasek jest krótszy od paska oszacowania – tak musiało być.'
    state: { kierunek: gora, dokladnie: true, ile: 4 }
  - title: A gdyby w dół?
    text: 'W dół: $30 + 20 + 10 + 0 = 60$ zł. Zaniżona suma się mieści, ale prawdziwe ceny są wyższe – to nic nie mówi. Przy budżecie zaokrąglamy w górę.'
    state: { kierunek: dol, dokladnie: false, ile: 4 }
parts:
  - id: kwoty
    name: Ceny
    text: 'Prawdziwa cena i strzałka do okrągłej liczby, do której się przyciąga.'
  - id: szacunek
    name: Pasek oszacowania
    text: 'Odcinki o długościach zaokrąglonych cen, ułożone jeden za drugim. Koniec paska to suma oszacowana (≈).'
  - id: dokladna
    name: Pasek sumy dokładnej
    text: 'Te same ceny bez zaokrąglania. Odkryj go, gdy oszacowanie nie wystarczy.'
  - id: granica
    name: Granica
    text: 'Ile mamy pieniędzy. Pasek, który kończy się przed linią, mieści się w budżecie.'
  - id: werdykt
    name: Wniosek
    text: 'Czy samo oszacowanie daje pewność? Czasem tak, czasem trzeba policzyć dokładnie.'
  - id: przyciski
    name: Przyciski
    text: 'Dodaj kolejną kwotę, odkryj sumę dokładną albo zacznij od nowa.'
```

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

```derivation
title: 'Przykład – Wykrywacz błędów dla dodawania 398 + 512'
intro: 'Ktoś dodał $398 + 512$ i otrzymał **9100** (albo **810**). Oszacujmy w sekundę, czy taki wynik ma sens!'
steps:
  - label: 'Krok 1 – Zaokrąglenie obu liczb do setek'
    eq: '398 + 512'
    op: 'Zaokrąglamy $398 \to 400$ oraz $512 \to 500$'
    why: 'Okrągłe setki pozwalają natychmiast oszacować wynik w głowie, bez liczenia pisemnego.'
  - label: 'Krok 2 – Dodanie zaokrąglonych liczb'
    eq: '400 + 500 = 900'
result: 'Wynik musi leżeć bardzo blisko **$900$**! Liczba $9100$ jest dziesięć razy za duża – oczywisty błąd (dokładny wynik to **$910$**).'
```

## W górę czy w dół? Myśl rozsądnie!

```scene
model: matematyka/szacowanie-kwot
title: W górę czy w dół? Myśl rozsądnie
caption: Wybierz sytuację i kierunek zaokrąglania. Wniosek pod paskami mówi, czy samo oszacowanie daje pewność.
height: 450
params: { zestaw: maja, kierunek: gora, dokladnie: false, ile: 3 }
controls:
  - id: zestaw
    label: Sytuacja
    type: choice
    value: maja
    options:
      - { value: maja, label: 'prezent za 200 zł' }
      - { value: zakupy50, label: 'zakupy za 50 zł' }
      - { value: kiermasz, label: 'cel 1000 zł' }
      - { value: kino, label: 'kino na 90 miejsc' }
  - id: kierunek
    label: Zaokrąglaj
    type: choice
    value: gora
    options: [{ value: gora, label: w górę }, { value: najblizej, label: do najbliższej }, { value: dol, label: w dół }]
  - { id: dokladnie, label: Pokaż sumę dokładną, type: toggle, value: false }
steps:
  - title: Budżet – w górę
    text: 'Maja ma 200 zł. Ceny w górę: $80 + 60 + 50 = 190$ zł. Nawet zawyżona suma mieści się w budżecie – wystarczy **na pewno**.'
    state: { zestaw: maja, kierunek: gora, dokladnie: false, ile: 3 }
  - title: Cel – w dół
    text: 'Klasa chce zebrać **co najmniej** 1000 zł. Teraz zaokrąglamy **w dół**: $300 + 400 + 300 = 1000$. Nawet zaniżona suma dochodzi do celu – cel osiągnięty na pewno.'
    state: { zestaw: kiermasz, kierunek: dol, dokladnie: false, ile: 3 }
  - title: Zła strona nic nie daje
    text: 'W górę wyszłoby $400 + 500 + 400 = 1300$. Prawdziwa suma jest mniejsza od zawyżonej, więc z tego nie wiadomo, czy doszła do 1000.'
    state: { zestaw: kiermasz, kierunek: gora, dokladnie: false, ile: 3 }
  - title: Blisko granicy
    text: 'Masz 50 zł, a ceny to 14, 16 i 18 zł. W górę: $20 + 20 + 20 = 60$ zł – więcej niż 50. Oszacowanie **nie rozstrzyga**.'
    state: { zestaw: zakupy50, kierunek: gora, dokladnie: false, ile: 3 }
  - title: Liczymy dokładnie
    text: '$14 + 16 + 18 = 48$ zł. Wystarczy – zostaną 2 zł. Bez dokładnego rachunku nie dałoby się tego stwierdzić.'
    state: { zestaw: zakupy50, kierunek: gora, dokladnie: true, ile: 3 }
  - title: Sala kinowa
    text: 'Sala ma 90 miejsc. Do najbliższej dziesiątki: $30 + 30 + 30 + 0 = 90$ – tuż przy granicy. Nie zgaduj!'
    state: { zestaw: kino, kierunek: najblizej, dokladnie: false, ile: 4 }
  - title: Jednego miejsca brakuje
    text: 'Dokładnie: $28 + 31 + 29 + 3 = 91$ osób. W sali jest 90 miejsc – dla jednej osoby zabraknie miejsca.'
    state: { zestaw: kino, kierunek: najblizej, dokladnie: true, ile: 4 }
parts:
  - id: kwoty
    name: Kwoty
    text: 'Prawdziwe liczby i okrągłe liczby, do których się przyciągają.'
  - id: szacunek
    name: Pasek oszacowania
    text: 'Suma zaokrąglonych liczb. Zaokrąglając w górę, dostajemy sumę zawyżoną, w dół – zaniżoną.'
  - id: dokladna
    name: Pasek sumy dokładnej
    text: 'Prawdziwa suma. Odkryj ją, gdy oszacowanie nie rozstrzyga.'
  - id: granica
    name: Granica
    text: 'Budżet, liczba miejsc albo cel do osiągnięcia.'
  - id: werdykt
    name: Wniosek
    text: 'Pewność daje zawyżona suma, która mieści się w budżecie, albo zaniżona suma, która dochodzi do celu. Blisko granicy – licz dokładnie.'
  - id: przyciski
    name: Przyciski
    text: 'Dodaj kolejną kwotę, odkryj sumę dokładną albo zacznij od nowa.'
```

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
steps:
  - label: 'Krok 1 – Zaokrąglenie cen w górę do dziesiątek'
    eq: '78 \to 80, \qquad 56 \to 60, \qquad 47 \to 50'
    op: 'Dodajemy zaokrąglone ceny w pamięci'
    why: 'Gdy sprawdzamy, czy zmieścimy się w budżecie, zaokrąglamy wszystkie ceny w górę, żeby mieć bezpieczny zapas.'
  - label: 'Krok 2 – Obliczenie zawyżonej sumy'
    eq: '80\text{ zł} + 60\text{ zł} + 50\text{ zł} = 190\text{ zł}'
    op: 'Porównujemy zawyżoną sumę z budżetem $200\text{ zł}$'
    why: 'Jeśli nawet zawyżona suma jest mniejsza niż $200\text{ zł}$, to prawdziwy rachunek na pewno się zmieści.'
  - label: 'Krok 3 – Porównanie z budżetem'
    eq: '190\text{ zł} < 200\text{ zł}'
    note: 'Dla sprawdzenia: dokładna kwota zakupów to $78 + 56 + 47 = 181\text{ zł}$.'
result: '**Odpowiedź:** Pieniędzy wystarczy **na sto procent**!'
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
steps:
  - label: 'Podpunkt (a) – Szacowanie do setek'
    text: 'Zaokrąglamy: $489 \to 500$ oraz $312 \to 300$.'
    eq: '500 + 300 = 800'
    note: 'Wynik Kacpra (**$801$**) leży tuż przy $800$ – ma pełny sens (i jest poprawny!).'
    op: 'Sprawdzamy podpunkt (b), zaokrąglając do setek'
    why: 'Zaokrąglamy $714 \to 700$ i $289 \to 300$, żeby szybko sprawdzić rząd wielkości różnicy.'
  - label: 'Podpunkt (b) – Szacowanie do setek'
    text: 'Zaokrąglamy: $714 \to 700$ oraz $289 \to 300$.'
    eq: '700 - 300 = 400'
    note: 'Wynik Kacpra (**$525$**) jest o ponad $100$ za duży – **BŁĄD!** (Dokładny wynik to $425$.)'
    op: 'Sprawdzamy podpunkt (c), zaokrąglając do tysięcy'
    why: 'Obie liczby są bardzo blisko $2000$, więc łatwo oszacować ich sumę w pamięci.'
  - label: 'Podpunkt (c) – Szacowanie do tysięcy'
    text: 'Zaokrąglamy: $1985 \to 2000$ oraz $2034 \to 2000$.'
    eq: '2000 + 2000 = 4000'
    note: 'Wynik Kacpra (**$4019$**) leży bardzo blisko $4000$ – ma pełny sens (i jest poprawny!).'
    op: 'Sprawdzamy podpunkt (d), zaokrąglając do tysięcy'
    why: 'Zaokrąglamy $5012 \to 5000$ i $1995 \to 2000$, aby ocenić rząd wielkości różnicy.'
  - label: 'Podpunkt (d) – Szacowanie do tysięcy'
    text: 'Zaokrąglamy: $5012 \to 5000$ oraz $1995 \to 2000$.'
    eq: '5000 - 2000 = 3000'
    note: 'Wynik Kacpra (**$2017$**) jest o cały tysiąc za mały – **BŁĄD!** (Dokładny wynik to $3017$.)'
result: '**Odpowiedź:** Grube błędy zawierają działania **(b)** oraz **(d)**.'
```

```reveal
title: Zadanie 3 – sala kinowa i pułapka granicy
prompt: 'Mała sala kinowa ma 90 miejsc. Na seans wybierają się trzy klasy: 28 uczniów, 31 uczniów i 29 uczniów, a także 3 nauczycieli. Czy samo szybkie oszacowanie (30 + 30 + 30 = 90) wystarczy, by mieć pewność, że wszyscy usiądą? Sprawdź dokładnie!'
hint: 'Liczba 90 z oszacowania jest dokładnie równa liczbie miejsc w sali – w dodatku w oszacowaniu pominięto opiekunów!'
steps:
  - label: 'Krok 1 – Ocena samego oszacowania'
    text: 'Oszacowanie $30 + 30 + 30 = 90$ trafia na samą granicę liczby miejsc ($90$), a w dodatku pomija $3$ nauczycieli – **nie daje pewności**, więc liczymy dokładnie!'
    op: 'Dodajemy liczbę uczniów z pierwszych dwóch klas'
    why: 'Sumujemy trzy liczby krok po kroku, żeby dokładnie poznać liczbę wszystkich uczniów.'
  - label: 'Krok 2 – Dokładna liczba uczniów'
    eq: '28 + 31 = 59'
    op: 'Doliczamy uczniów z trzeciej klasy ($29$)'
    why: 'Znamy już łączną liczbę uczniów jadących do kina.'
  - eq: '59 + 29 = 88'
    op: 'Dodajemy $3$ nauczycieli'
    why: 'Opiekunowie również potrzebują miejsc w sali kinowej.'
  - label: 'Krok 3 – Wszyscy widzowie razem'
    eq: '88 + 3 = 91'
    op: 'Porównujemy liczbę osób z pojemnością sali ($90$ miejsc)'
    why: 'Sprawdzamy, czy każdy widz będzie miał miejsce siedzące.'
  - eq: '91 > 90'
result: '**Odpowiedź:** Samo oszacowanie **nie wystarczy**. Wszystkich osób jest **$91$**, a miejsc tylko **$90$**, więc dla **jednej osoby zabraknie miejsca**! Gdy szacowanie wychodzi tuż przy granicy, zawsze robimy dokładny rachunek.'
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
    explanation: |
      Zaokrąglamy każdą liczbę do najbliższej setki:

      $$
      397 \approx 400, \qquad 608 \approx 600, \qquad 204 \approx 200
      $$

      Dodajemy okrągłe setki:

      $$
      400 + 600 + 200 = 1200
      $$
  - question: 'Który z poniższych wyników odejmowania 8125 − 3980 jest z pewnością błędny?'
    options:
      - text: '5145'
        correct: true
      - text: '4145'
        feedback: '8000 − 4000 = 4000, więc 4145 jest bardzo blisko poprawnego rzędu wielkości (i jest dokładnym wynikiem!).'
      - text: '4100'
        feedback: 'To dobre przybliżenie, choć nie wynik dokładny.'
      - text: '4150'
    explanation: 'Szacujemy do tysięcy: $8000 - 4000 = 4000$. Liczba $5145$ jest aż o ponad tysiąc za duża!'
  - question: 'Masz 50 zł i chcesz kupić trzy rzeczy za 14 zł, 16 zł i 18 zł. Jak najbezpieczniej oszacować, czy pieniędzy wystarczy?'
    options:
      - text: 'Zaokrąglić w górę: 20 + 20 + 20 = 60 zł – wychodzi powyżej 50 zł, więc trzeba policzyć dokładnie.'
        correct: true
      - text: 'Zaokrąglić w dół: 10 + 10 + 10 = 30 zł – na pewno wystarczy!'
        feedback: 'Zaokrąglanie cen w dół może Cię oszukać – prawdziwa cena jest wyższa niż oszacowana!'
      - text: 'Dodać tylko dwie najdroższe rzeczy.'
      - text: 'Zignorować końcówki i pomnożyć 10 · 3.'
    explanation: |
      Oszacowanie w górę ($20 + 20 + 20 = 60\text{ zł}$) przekroczyło $50\text{ zł}$, więc nie daje pewności. Sprawdzamy dokładnie:

      $$
      14 + 16 + 18 = 48\text{ zł}
      $$

      Pieniędzy wystarczy – zostanie jeszcze:

      $$
      50\text{ zł} - 48\text{ zł} = 2\text{ zł}
      $$
  - question: 'Klasa ma uzbierać minimum 1000 zł na wycieczkę. Z trzech kiermaszów uzbierano: 342 zł, 418 zł i 325 zł. Które oszacowanie daje 100% pewności, że cel został osiągnięty?'
    options:
      - text: 'W dół: 300 + 400 + 300 = 1000 zł – skoro nawet zaniżone kwoty dają 1000 zł, cel jest na pewno przekroczony!'
        correct: true
      - text: 'W górę: 400 + 500 + 400 = 1300 zł.'
        feedback: 'Zawyżona suma 1300 zł nie daje pewności – np. 310 + 310 + 310 zaokrąglone w górę też dałoby 1200 zł, mimo że razem to tylko 930 zł!'
      - text: 'Tylko dwie pierwsze kwoty: 342 + 418.'
      - text: 'Nie da się tego oszacować.'
    explanation: 'Skoro każda prawdziwa kwota jest większa niż $300$, $400$ i $300$, to ich prawdziwa suma jest na pewno większa niż $1000\text{ zł}$.'
  - question: 'W którym z poniższych działań dokładny wynik będzie WIĘKSZY niż 1000?'
    options:
      - text: '615 + 428'
        correct: true
      - text: '485 + 492'
        feedback: 'Obie liczby są mniejsze od 500, więc ich suma jest mniejsza niż 1000.'
      - text: '1410 − 455'
        feedback: '1410 − 410 = 1000, a tu odejmujemy jeszcze więcej (455), więc wynik będzie mniejszy od 1000.'
      - text: '299 + 301 + 380'
        feedback: '$299 + 301 = 600$, a $600 + 380 = 980$, czyli mniej niż $1000$.'
    explanation: |
      Zaokrąglamy obie liczby w dół do setek:

      $$
      600 + 400 = 1000
      $$

      Ponieważ $615 > 600$ oraz $428 > 400$, suma $615 + 428$ jest z pewnością większa od $1000$.
```

## Podsumowanie

- **Szacowanie** to szybkie obliczenie przybliżonego wyniku po zaokrągleniu liczb (używamy znaku **≈**).
- Przed lub po każdym trudniejszym rachunku pisemnym oszacuj wynik – to najlepszy **wykrywacz grubych błędów**.
- Sprawdzając, czy zmieścisz się w budżecie, zaokrąglaj **w górę**. Sprawdzając, czy udało się przekroczyć cel minimalny, zaokrąglaj **w dół**.
- Gdy oszacowanie wychodzi bardzo blisko granicy, zawsze wykonaj **dokładne obliczenie**.
