---
title: Mnożenie i dzielenie w pamięci
requirements: ["kl4-6.1.10"]
minutes: 45
status: szkic
goals:
  - pomnożysz liczby w pamięci, korzystając z podwajania, połowienia i sąsiednich iloczynów,
  - podzielisz liczbę dwucyfrową w pamięci przez rozbicie dzielnej na wygodną sumę,
  - wykonasz dzielenie krok po kroku przez mniejsze dzielniki.
keywords: [rachunek pamięciowy, mnożenie w pamięci, dzielenie w pamięci, podwajanie, połowienie, rozbicie dzielnej]
---

## Sala kinowa bez kalkulatora

Filip i Hania ustawiają krzesła na szkolny seans filmowy. Potrzebują **8 rzędów po 15 krzeseł**, a na koniec chcą sprawiedliwie podzielić **72 bilety** między **6 klas**. Nie mają kalkulatora ani kartki – wszystko policzą w głowie. Jak to zrobić bez wysiłku?

Rachunek w pamięci nie polega na wkuwaniu setek wyników na pamięć. Polega na zamianie trudnego działania na **proste działanie**, które już znasz!

## Podwajanie i połowienie prostokąta

Spójrz na iloczyn $8 \cdot 15$. Wyobraź sobie prostokąt o **8 rzędach** i **15 kolumnach**.

```scene
model: matematyka/prostokat-mnozenia
title: Przekrawamy i doklejamy
caption: Suwak „Przecięcia” kroi prostokąt na pół i dokleja dolny pasek z boku. Liczba kratek się nie zmienia.
height: 420
params: { tryb: polowienie, rzedy: 8, kolumny: 15 }
controls:
  - { id: etap, label: Przecięcia, type: slider, min: 0, max: 2, value: 0 }
steps:
  - title: Prostokąt 8 na 15
    text: 'Każda kratka to jedno krzesło: **8 rzędów po 15**. Przerywana linia dzieli rzędy na pół.'
    state: { etap: 0 }
  - title: Doklejamy pasek z boku
    text: 'Dolne 4 rzędy przesuwamy na prawo od górnych. Teraz są **4 rzędy po 30**: $8 \cdot 15 = 4 \cdot 30$.'
    state: { etap: 1 }
    focus: pasek
  - title: Jeszcze raz
    text: 'Znów połowa rzędów i dwa razy dłuższe rzędy: $4 \cdot 30 = 2 \cdot 60$, czyli $120$.'
    state: { etap: 2 }
  - title: Ten sam iloczyn
    text: 'Kratek cały czas jest **120**. Jeden czynnik dzielimy przez 2, drugi mnożymy przez 2 – iloczyn się nie zmienia.'
    state: { etap: 2 }
    focus: iloczyn
parts:
  - id: ciecie
    name: Linia cięcia
    text: 'Dzieli rzędy na dwie równe połowy. Rzędów robi się dwa razy mniej.'
  - id: pasek
    name: Doklejony pasek
    text: 'Dolna połowa dosunięta z boku. Każdy rząd jest teraz dwa razy dłuższy.'
  - id: iloczyn
    name: Rachunek
    text: 'Połowa jednego czynnika razy podwojony drugi czynnik daje ten sam iloczyn.'
```

```steps
title: Przekrawamy i sklejamy prostokąt
steps:
  - icon: 🪑
    text: 'Startujemy od prostokąta $8 \times 15$. Liczba 15 wygląda trochę niewygodnie, ale jej podwojenie to okrągłe **30**!'
  - icon: ✂️
    text: 'Przetnij prostokąt wzdłuż na pół (z 8 rzędów robią się dwa paski po 4 rzędy) i dostaw jeden pasek z boku drugiego.'
  - text: 'Teraz masz **4 rzędy po 30 krzeseł**: $8 \cdot 15 = 4 \cdot 30$. Liczba krzeseł w ogóle się nie zmieniła!'
  - text: 'Możesz powtórzyć tę sztuczkę jeszcze raz: połowa z 4 to 2, a podwojenie 30 to 60. Zatem $4 \cdot 30 = 2 \cdot 60$, co daje wynik **120**.'
  - title: Wniosek
    text: 'Gdy jeden czynnik podzielisz przez 2, a drugi pomnożysz przez 2, iloczyn pozostaje **taki sam**!'
done: Sprytne!
```

Podobnie działa **podwajanie przy mnożeniu przez 4 i 8**:
- Aby pomnożyć przez **4**, podwój liczbę **dwa razy** – dla $4 \cdot 17$ liczymy najpierw $2 \cdot 17 = 34$, a potem $2 \cdot 34 = \mathbf{68}$.
- Aby pomnożyć przez **8**, podwój liczbę **trzy razy**. Zobacz, jak łatwo policzyć w pamięci $8 \cdot 13$:

```derivation
title: 'Przykład – Mnożenie przez 8 za pomocą potrójnego podwajania'
intro: 'Obliczmy w pamięci $8 \cdot 13$, zamieniając mnożenie przez $8$ na trzy proste podwojenia.'
steps:
  - label: 'Krok 1 – Pierwsze podwojenie (razy 2)'
    eq: '2 \cdot 13 = 26'
    op: 'Podwajamy wynik po raz drugi'
    why: 'Dwa podwojenia dają mnożenie przez $4$, bo $2 \cdot 2 = 4$.'
  - label: 'Krok 2 – Drugie podwojenie (razy 4)'
    eq: '2 \cdot 26 = 52'
    note: 'To wynik dla $4 \cdot 13$.'
    op: 'Podwajamy wynik po raz trzeci'
    why: 'Trzy podwojenia dają mnożenie przez $8$, bo $2 \cdot 2 \cdot 2 = 8$.'
  - label: 'Krok 3 – Trzecie podwojenie (razy 8)'
    eq: '2 \cdot 52 = 104'
    note: 'To wynik dla $8 \cdot 13$.'
result: 'Potrójne podwojenie daje $8 \cdot 13 = \mathbf{104}$.'
```

## Pomocni sąsiedzi w tabliczce mnożenia

Nawet gdy zapomnisz jakiś iloczyn z tabliczki mnożenia albo dostaniesz większą liczbę, zawsze możesz skorzystać z bliskiego, łatwego działania:

- **Mnożenie przez 5**: to połowa mnożenia przez 10! Zamiast $16 \cdot 5$, policz $16 \cdot 10 = 160$, a potem weź połowę: **80**.
- **Mnożenie przez 9**: to o jedną grupę mniej niż mnożenie przez 10! Spójrz, jak wykorzystać tę sztuczkę przy $9 \cdot 14$.
- **Bliski sąsiad**: nie pamiętasz $7 \cdot 8$? Pamiętasz $7 \cdot 7 = 49$, więc dodaj jeszcze jedną siódemkę: $49 + 7 = \mathbf{56}$.

```derivation
title: 'Przykład – Mnożenie przez 9 bez wysiłku (9 · 14)'
intro: 'Zamiast mnożyć $14$ przez $9$, weźmy $10$ czternastek i odejmijmy jedną.'
steps:
  - label: 'Krok 1 – Zastąpienie dziewiątki przez 10 − 1'
    eq: '9 \cdot 14 = 10 \cdot 14 - 14'
    op: 'Obliczamy łatwy iloczyn $10 \cdot 14$'
    why: 'Mnożenie przez $10$ jest błyskawiczne – wystarczy dopisać zero na końcu liczby $14$.'
  - label: 'Krok 2 – Odjęcie jednej czternastki'
    eq: '9 \cdot 14 = 140 - 14'
    op: 'Odejmujemy $14$ od $140$'
    why: 'W pamięci możemy najpierw odjąć $10$ (zostaje $130$), a potem jeszcze $4$ (zostaje $126$).'
  - label: 'Krok 3 – Wynik'
    eq: '9 \cdot 14 = 126'
result: 'Dziewięć czternastek to **$126$**.'
```

```callout
kind: wskazowka
title: Skrzynka z narzędziami do mnożenia w pamięci
text: 'Szukaj łatwego skrótu: podwajanie ($\cdot 4$, $\cdot 8$), zamiana na połowę i podwojenie ($8 \cdot 15 = 4 \cdot 30$), mnożenie przez $5$ jako połowa z $\cdot 10$, albo mnożenie przez $9$ jako $\cdot 10$ minus jedna grupa.'
```

## Dzielenie w pamięci: rozbijamy dzielną

Teraz wróćmy do zadania Hani: trzeba podzielić **72 bilety** między **6 klas** ($72 : 6$). Liczby 72 nie ma w podstawowej tabliczce mnożenia do 60 – co wtedy?

```scene
model: matematyka/prostokat-mnozenia
title: Bilety w 6 rzędach
caption: Każdy rząd to jedna klasa. Bilety układamy kolumnami – po jednym dla każdej klasy. Najpierw 60 (niebieskie), potem 12 (fioletowe).
height: 420
params: { tryb: dzielenie, dzielna: 72, dzielnik: 6, rozbicie: 60 }
controls:
  - { id: wypelnij, label: Rozdane bilety, type: slider, min: 0, max: 72, step: 6, value: 0 }
steps:
  - title: 6 klas – 6 rzędów
    text: 'Każdy rząd to jedna klasa. Rozdajemy bilety kolumnami: w każdej kolumnie każda klasa dostaje po jednym.'
    state: { wypelnij: 6 }
  - title: Najpierw 60
    text: 'Okrągłe 60 biletów rozdajemy od razu: każda klasa ma po **10**, bo $60 : 6 = 10$.'
    state: { wypelnij: 60 }
  - title: Potem 12
    text: 'Zostało $72 - 60 = 12$ biletów. To jeszcze po **2** dla każdej klasy: $12 : 6 = 2$.'
    state: { wypelnij: 72 }
  - title: Razem
    text: 'W każdym rzędzie jest $10 + 2 = 12$ biletów. Zatem $72 : 6 = 12$, bo $6 \cdot 12 = 72$.'
    state: { wypelnij: 72 }
parts:
  - id: rzad
    name: Rząd – jedna klasa
    text: 'Tyle biletów dostaje jedna klasa. Długość rzędu to **iloraz**.'
  - id: kolumna
    name: Kolumna
    text: 'Jedna kolumna to jedna runda rozdawania: każda z 6 klas dostaje po jednym bilecie.'
  - id: iloraz
    name: Wynik dzielenia
    text: 'Ile biletów jest w jednym rzędzie, czyli ile dostała każda klasa.'
  - id: iloczyn
    name: Rachunek
    text: 'Rozbijamy dzielną na wygodne kawałki: $72 = 60 + 12$, i dzielimy każdy kawałek osobno.'
```

```steps
title: Dzielenie przez rozbicie na wygodne kawałki
steps:
  - icon: 🎟️
    text: 'Mamy 72 bilety do podziału na 6 klas. Zastanów się: jaką dużą, okrągłą liczbę łatwo podzielić przez 6? Oczywiście **60**!'
  - text: 'Rozbij 72 na dwa kawałki: $72 = 60 + 12$. Najpierw rozdaj 60 biletów, a potem pozostałe 12.'
  - text: 'Z pierwszej paczki każda klasa dostaje $60 : 6 = 10$ biletów. Z drugiej paczki: $12 : 6 = 2$ bilety.'
  - text: 'Razem każda klasa ma $10 + 2 = \mathbf{12}$ biletów!'
  - title: 'Drugi przykład: 91 : 7'
    text: 'Rozbij 91 na $70 + 21$. Wtedy $70 : 7 = 10$ oraz $21 : 7 = 3$. Wynik: $10 + 3 = \mathbf{13}$.'
done: Łatwe!
```

Możesz też czasem **dzielić na dwa kroki**. Jeśli dzielnik da się rozłożyć na iloczyn mniejszych liczb (np. $4 = 2 \cdot 2$ albo $6 = 2 \cdot 3$), dzielimy po kolei przez każdy z tych czynników:

```derivation
title: 'Przykłady – Dzielenie krok po kroku (84 : 4 oraz 96 : 6)'
intro: 'Rozkładamy dzielnik na prosty iloczyn i dzielimy po kolei.'
steps:
  - label: 'Przykład 1 – Dzielenie 84 : 4 (ponieważ 4 = 2 · 2)'
    text: 'Najpierw dzielimy $84$ przez $2$:'
    eq: '84 : 2 = 42'
    op: 'Dzielimy otrzymany wynik przez $2$ po raz drugi'
    why: 'Dwukrotne podzielenie przez $2$ daje dokładnie taki sam wynik jak jednorazowe podzielenie przez $4$.'
  - eq: '42 : 2 = 21'
    note: 'Zatem $84 : 4 = 21$.'
    op: 'Sprawdźmy podobną sztuczkę dla $96 : 6$'
    why: 'Ponieważ $6 = 2 \cdot 3$, możemy podzielić najpierw przez $2$, a potem przez $3$.'
  - label: 'Przykład 2 – Dzielenie 96 : 6 (ponieważ 6 = 2 · 3)'
    text: 'Najpierw bierzemy połowę liczby $96$:'
    eq: '96 : 2 = 48'
    op: 'Dzielimy otrzymany wynik przez $3$'
    why: 'Liczba $48$ jest już mniejsza i łatwiej ją podzielić przez $3$ ($30 : 3 = 10$ i $18 : 3 = 6$).'
  - eq: '48 : 3 = 16'
result: 'Otrzymujemy $84 : 4 = \mathbf{21}$ oraz $96 : 6 = \mathbf{16}$.'
```

```callout
kind: uwaga
title: Nie rozbijaj dzielnika na sumę!
text: |
  Wolno rozbić **dzielną** na sumę ($72 = 60 + 12$), podzielić każdy składnik przez $6$ ($60 : 6 = 10$ oraz $12 : 6 = 2$) i dodać wyniki ($10 + 2 = 12$).

  Ale **NIE wolno** rozbijać dzielnika na sumę! Wynik $60 : 6$ to $10$. Gdyby rozbić dzielnik $6$ na $4 + 2$, wyszłoby $60 : 4 = 15$ oraz $60 : 2 = 30$, czyli razem $45$ – zupełnie inny wynik! Dzielnik można rozłożyć tylko na **iloczyn** (np. $6 = 2 \cdot 3$) i dzielić kolejno.
```

## Twoja kolej

```match
title: Połącz działanie ze sprytnym sposobem obliczenia
pairs:
  - { left: '$6 \cdot 15$', right: '$3 \cdot 30 = 90$' }
  - { left: '$18 \cdot 5$', right: '$18 \cdot 10 : 2 = 90$' }
  - { left: '$9 \cdot 12$', right: '$10 \cdot 12 - 12 = 108$' }
  - { left: '$84 : 6$', right: '$60 : 6 + 24 : 6 = 14$' }
```

```order
title: Uporządkuj wyniki
task: Policz w pamięci i ułóż działania od najmniejszego do największego wyniku.
items:
  - '$96 : 8$'
  - '$78 : 6$'
  - '$95 : 5$'
  - '$4 \cdot 16$'
  - '$5 \cdot 14$'
```

```reveal
title: Zadanie 1 – mnożenie i dzielenie na skróty
prompt: 'Policz w pamięci i opisz swój sposób: a) $4 \cdot 23$, b) $14 \cdot 5$, c) $98 : 7$, d) $108 : 9$.'
hint: 'W a) podwój dwa razy, w b) pomnóż przez 10 i weź połowę, w c) rozbij 98 na $70 + 28$, w d) rozbij 108 na $90 + 18$.'
steps:
  - label: 'Podpunkt a) – Podwajamy dwa razy (4 · 23)'
    eq: '2 \cdot 23 = 46'
    op: 'Podwajamy wynik po raz drugi'
    why: 'Dwa podwojenia zastępują mnożenie przez $4$.'
  - eq: '2 \cdot 46 = 92'
    note: 'Zatem $4 \cdot 23 = 92$.'
    op: 'Przechodzimy do podpunktu b) – mnożenie przez $5$'
    why: 'Mnożenie przez $5$ to połowa mnożenia przez $10$.'
  - label: 'Podpunkt b) – Razy 10 i na pół (14 · 5)'
    eq: '14 \cdot 10 = 140'
    op: 'Dzielimy otrzymany wynik przez $2$'
    why: 'Liczba $5$ jest dwa razy mniejsza od $10$, więc wynik też musi być dwa razy mniejszy.'
  - eq: '140 : 2 = 70'
    note: 'Zatem $14 \cdot 5 = 70$.'
    op: 'Przechodzimy do podpunktu c) – rozbijamy dzielną $98$'
    why: 'Szukamy okrągłej wielokrotności siódemki ($70$) i dopisujemy resztę ($28$).'
  - label: 'Podpunkt c) – Rozbicie dzielnej (98 : 7)'
    eq: '98 : 7 = 70 : 7 + 28 : 7'
    op: 'Dzielimy oba składniki osobno przez $7$'
    why: 'Oba dzielenia ($70 : 7 = 10$ oraz $28 : 7 = 4$) znamy od razu z tabliczki mnożenia.'
  - eq: '98 : 7 = 10 + 4'
    op: 'Dodajemy oba ilorazy'
    why: 'Składamy wynik z dwóch prostych części.'
  - eq: '98 : 7 = 14'
    op: 'Przechodzimy do podpunktu d) – rozbijamy dzielną $108$'
    why: 'Liczbę $108$ najłatwiej rozbić na $90 + 18$, bo obie części dzielą się przez $9$.'
  - label: 'Podpunkt d) – Rozbicie dzielnej (108 : 9)'
    eq: '108 : 9 = 90 : 9 + 18 : 9'
    op: 'Dzielimy oba składniki osobno przez $9$'
    why: 'Mamy $90 : 9 = 10$ oraz $18 : 9 = 2$.'
  - eq: '108 : 9 = 10 + 2'
    op: 'Dodajemy oba ilorazy'
    why: 'Łączymy oba wyniki pośrednie w ostateczny iloraz.'
  - eq: '108 : 9 = 12'
result: 'Wyniki: a) **$92$**, b) **$70$**, c) **$14$**, d) **$12$**.'
```

```reveal
title: Zadanie 2 – wykryj błąd
prompt: 'Bartek chciał policzyć w pamięci $72 : 8$. Rozbił dzielnik 8 na $4 + 4$, policzył $72 : 4 = 18$ i dodał $18 + 18 = 36$. Wyjaśnij, na czym polega błąd i podaj poprawny sprytny sposób.'
hint: 'Sprawdź wynik mnożeniem: czy $36 \cdot 8 = 72$? Jak inaczej rozłożyć 8 na iloczyn?'
steps:
  - label: 'Krok 1 – Sprawdzenie wyniku Bartka'
    text: 'Dzielnika **nie wolno** rozbijać na sumę. Sprawdzenie mnożeniem od razu pokazuje, że wynik $36$ jest zdecydowanie za duży:'
    eq: '36 \cdot 8 = 288'
    note: 'Otrzymaliśmy $288$ zamiast $72$!'
    op: 'Rozkładamy dzielnik $8$ na iloczyn $2 \cdot 2 \cdot 2$ i dzielimy po kolei przez $2$'
    why: 'Dzielnik wolno rozłożyć na iloczyn – wtedy trzy kolejne dzielenia przez $2$ zastępują dzielenie przez $8$.'
  - label: 'Krok 2 – Pierwsze dzielenie przez 2'
    eq: '72 : 2 = 36'
    op: 'Dzielimy wynik przez $2$ po raz drugi'
    why: 'Wykonujemy drugi z trzech kroków dzielenia przez $2$.'
  - label: 'Krok 3 – Drugie dzielenie przez 2'
    eq: '36 : 2 = 18'
    op: 'Dzielimy wynik przez $2$ po raz trzeci'
    why: 'Trzecie dzielenie przez $2$ daje ostateczny wynik $72 : 8$.'
  - label: 'Krok 4 – Trzecie dzielenie przez 2'
    eq: '18 : 2 = 9'
result: 'Poprawny wynik to **$72 : 8 = 9$** (co od razu zgadza się z tabliczką mnożenia: $9 \cdot 8 = 72$).'
```

## Sprawdź się

```quiz
title: Mnożenie i dzielenie w pamięci
questions:
  - question: 'Które działanie ma taki sam wynik jak $12 \cdot 15$?'
    options:
      - text: '$6 \cdot 30$'
        correct: true
      - text: '$6 \cdot 15$'
        feedback: 'Gdy dzielisz pierwszy czynnik przez 2, drugi musisz pomnożyć przez 2.'
      - text: '$24 \cdot 30$'
        feedback: 'Tu oba czynniki zostały podwojone – wynik urośnie cztery razy!'
      - text: '$10 \cdot 17$'
        feedback: 'Dodawanie i odejmowanie tej samej liczby zmienia iloczyn: $12 \cdot 15 = 180$, a $10 \cdot 17 = 170$.'
  - question: 'Ile wynosi $24 \cdot 5$?'
    options:
      - text: '120'
        correct: true
      - text: '100'
        feedback: 'To byłoby $20 \cdot 5$. Dołóż jeszcze $4 \cdot 5 = 20$.'
      - text: '110'
      - text: '240'
        feedback: 'To $24 \cdot 10$. Aby pomnożyć przez 5, weź połowę.'
    explanation: |
      Mnożenie przez $5$ to połowa mnożenia przez $10$:

      $$
      24 \cdot 10 = 240
      $$

      $$
      240 : 2 = 120
      $$

      Można też zastosować połowienie i podwajanie:

      $$
      24 \cdot 5 = 12 \cdot 10
      $$

      $$
      12 \cdot 10 = 120
      $$
  - question: 'Które rozbicie liczby 85 ułatwia policzenie w pamięci $85 : 5$?'
    options:
      - text: '$50 + 35$'
        correct: true
      - text: '$73 + 12$'
        feedback: 'Ani 73, ani 12 nie dzielą się bez reszty przez 5.'
      - text: '$81 + 4$'
        feedback: 'Szukamy składników podzielnych przez 5 – ani 81, ani 4 się przez 5 nie dzielą.'
      - text: '$62 + 23$'
        feedback: 'Żaden z tych składników nie dzieli się bez reszty przez 5.'
    explanation: |
      Oba składniki ($50$ i $35$) dzielą się bez reszty przez $5$:

      $$
      85 : 5 = 50 : 5 + 35 : 5
      $$

      $$
      85 : 5 = 10 + 7
      $$

      $$
      85 : 5 = 17
      $$
  - question: 'Ile wynosi $96 : 4$?'
    options:
      - text: '24'
        correct: true
      - text: '22'
        feedback: 'Sprawdź: $22 \cdot 4 = 88$, brakuje jeszcze 8.'
      - text: '26'
        feedback: 'Sprawdź: $26 \cdot 4 = 104$, to za dużo.'
      - text: '48'
        feedback: '48 to wynik dzielenia przez 2 – trzeba podzielić przez 2 jeszcze raz!'
    explanation: |
      Ponieważ $4 = 2 \cdot 2$, dzielimy przez $2$ dwa razy:

      $$
      96 : 2 = 48
      $$

      $$
      48 : 2 = 24
      $$

      Można też rozbić $96$ na $80 + 16$:

      $$
      80 : 4 + 16 : 4 = 20 + 4
      $$

      $$
      20 + 4 = 24
      $$
  - question: 'Ile wynosi $9 \cdot 16$?'
    options:
      - text: '144'
        correct: true
      - text: '154'
        feedback: 'Od $160$ odejmujemy $16$, a nie $6$.'
      - text: '134'
        feedback: 'Policz uważnie: $160 - 16 = 144$.'
      - text: '160'
        feedback: 'To wynik dla $10 \cdot 16$ – trzeba odjąć jedną szesnastkę.'
```

## Podsumowanie

- **Połowienie i podwajanie** ułatwia mnożenie: na przykład $8 \cdot 15$ zamieniamy na $4 \cdot 30$, a potem na $2 \cdot 60$, co daje wynik $120$.
- Mnożenie przez **4** to dwukrotne podwojenie, przez **5** – połowa mnożenia przez 10, a przez **9** – odjęcie jednej grupy od mnożenia przez 10.
- Przy **dzieleniu w pamięci** rozbijaj **dzielną** na wygodne składniki podzielne przez dzielnik – na przykład rozbijając $91$ na $70 + 21$, liczymy $70 : 7 = 10$ oraz $21 : 7 = 3$, co daje razem $13$.
- Dzielenie przez 4, 6 lub 8 można wykonać etapami (np. przez 2, a potem znów przez 2). Nigdy nie rozbijaj dzielnika na sumę!
