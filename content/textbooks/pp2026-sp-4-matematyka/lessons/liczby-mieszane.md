---
title: Ułamki niewłaściwe i liczby mieszane
requirements: ["kl4-6.1.20"]
minutes: 90
status: szkic
goals:
  - odróżnisz ułamek właściwy od ułamka niewłaściwego,
  - zapiszesz ułamek niewłaściwy jako liczbę mieszaną lub naturalną (wyłączysz całości),
  - zamienisz liczbę mieszaną na ułamek niewłaściwy,
  - zaznaczysz ułamki niewłaściwe i liczby mieszane na osi liczbowej.
keywords: [ułamek właściwy, ułamek niewłaściwy, liczba mieszana, wyłączanie całości]
---

## Więcej niż jedna pizza

Na urodzinach Mai na stole zostały kawałki pizzy – każda pizza była pokrojona na **4 równe** części, czyli na ćwiartki. Kacper policzył wszystkie kawałki, które zostały na talerzach: było ich aż **7**.

Jak zapisać, ile pizzy zostało? Siedem ćwiartek to $\frac{7}{4}$ pizzy. Zauważ, że licznik ($7$) jest większy od mianownika ($4$). To znaczy, że pizzy jest **więcej niż jedna cała**!

```scene
model: matematyka/rozmienianie-calosci
title: Siedem ćwiartek i jedna cała pizza
caption: Przełącznik „Pokrój całe” kroi każdą całą pizzę na ćwiartki albo składa ćwiartki z powrotem w całe. Suwakami zmienisz liczbę całych i kawałków.
height: 440
params: { tryb: zamiana, d: 4, c: 1, n: 3, ksztalt: kolo }
controls:
  - { id: c, label: Całe pizze, type: slider, min: 0, max: 4, value: 1 }
  - { id: n, label: Ćwiartki, type: slider, min: 0, max: 3, value: 3 }
  - { id: pokroj, label: Pokrój całe, type: toggle, value: true }
  - { id: rachunek, label: Pokaż rachunek, type: toggle, value: false }
steps:
  - title: Siedem ćwiartek
    text: 'Na talerzach leży **7 ćwiartek** – policz numerki. Każdy kawałek to $\frac{1}{4}$ pizzy, więc razem $\frac{7}{4}$.'
    state: { c: 1, n: 3, pokroj: true, rachunek: false }
  - title: Składamy całą
    text: 'Cztery ćwiartki zsuwają się na jeden talerz i tworzą **1 całą** pizzę, bo $\frac{4}{4} = 1$.'
    state: { c: 1, n: 3, pokroj: false, rachunek: false }
    focus: calosci
  - title: Reszta
    text: 'Zostały jeszcze **3 ćwiartki** – na drugim talerzu brakuje jednej do pełnej pizzy.'
    state: { c: 1, n: 3, pokroj: false, rachunek: false }
    focus: czesci
  - title: Ten sam stos, dwa zapisy
    text: 'Pod rysunkiem: $7 : 4 = 1$ reszty $3$, więc $\frac{7}{4} = 1\frac{3}{4}$.'
    state: { c: 1, n: 3, pokroj: false, rachunek: true }
  - title: Szarlotka Hani
    text: 'Teraz **11 ćwiartek**. Przełącz „Pokrój całe” i sprawdź, ile całych da się złożyć: $\frac{11}{4} = 2\frac{3}{4}$.'
    state: { c: 2, n: 3, pokroj: true, rachunek: true }
parts:
  - id: calosci
    name: Całe pizze
    text: 'Cała pizza to **4 ćwiartki** złożone razem: $\frac{4}{4} = 1$. Po pokrojeniu jej kawałki dostają numerki.'
  - id: czesci
    name: Ćwiartki, które zostały
    text: 'Za mało, żeby złożyć całą – to część ułamkowa liczby mieszanej, np. $\frac{3}{4}$.'
  - id: zapis
    name: Zapis
    text: 'Ułamek niewłaściwy i liczba mieszana opisują **tę samą** ilość pizzy.'
```

```steps
title: Z siedmiu ćwiartek składamy całą pizzę
steps:
  - icon: 🍕
    text: 'Na talerzach leży **7 ćwiartek**, czyli $\frac{7}{4}$ pizzy.'
  - text: 'Zbieramy **4 ćwiartki** i układamy je obok siebie na jednym talerzu. Powstaje **1 cała** pizza, bo $\frac{4}{4} = 1$.'
  - text: 'Ile ćwiartek zostało? Z 7 kawałków użyliśmy 4, więc zostały jeszcze **3 ćwiartki**, czyli $\frac{3}{4}$ pizzy.'
  - text: 'Razem mamy **1 całą pizzę i jeszcze $\frac{3}{4}$ drugiej pizzy**. Zapisujemy to krótko: $1\frac{3}{4}$.'
  - title: Wniosek
    text: 'Zapis $\frac{7}{4}$ i zapis $1\frac{3}{4}$ oznaczają dokładnie tyle samo pizzy: $\frac{7}{4} = 1\frac{3}{4}$.'
done: Rozumiem!
```

## Ułamki właściwe, niewłaściwe i liczby mieszane

Nie każdy ułamek opisuje kawałek mniejszy od jedności. Patrząc na licznik i mianownik, od razu poznasz, z jakim ułamkiem masz do czynienia.

```callout
kind: definicja
title: Trzy ważne nazwy
text: |
  **Ułamek właściwy** ma licznik mniejszy od mianownika (jest mniejszy od $1$), np. $\frac{3}{4}$, $\frac{1}{5}$.  
  **Ułamek niewłaściwy** ma licznik większy od mianownika albo równy mianownikowi (jest równy $1$ lub większy od $1$), np. $\frac{4}{4}$, $\frac{7}{4}$, $\frac{9}{3}$.  
  **Liczba mieszana** składa się z części całkowitej i ułamka właściwego, np. $1\frac{3}{4}$, $2\frac{2}{5}$.
```

```callout
kind: uwaga
title: Granica między właściwym a niewłaściwym
text: 'Ułamki takie jak $\frac{4}{4}$, $\frac{6}{6}$ czy $\frac{10}{10}$ też są **ułamkami niewłaściwymi**, ponieważ ich licznik jest równy mianownikowi. Każdy taki ułamek to dokładnie $1$.'
```

Zwróć też uwagę na sam zapis liczby mieszanej. Zapis $2\frac{3}{5}$ czytamy „dwie całe i trzy piąte”. Oznacza on **sumę** całości i części ułamkowej:

$$
2\frac{3}{5} = 2 + \frac{3}{5}
$$

To bardzo ważne: między dwójką a ułamkiem $\frac{3}{5}$ ukrywa się plus, a nie znak mnożenia!

| zapis | rodzaj liczby | ile to całości? |
|---|---|---|
| $\frac{3}{5}$ | ułamek właściwy | mniej niż $1$ |
| $\frac{5}{5}$ | ułamek niewłaściwy | dokładnie $1$ |
| $\frac{11}{5}$ | ułamek niewłaściwy | więcej niż $1$ (bo $11 > 5$) |
| $2\frac{1}{5}$ | liczba mieszana | $2$ całości i jeszcze $\frac{1}{5}$ |

## Wyłączanie całości z ułamka niewłaściwego

Wyobraź sobie, że Hania ma **11 ćwiartek** szarlotki ($\frac{11}{4}$ blachy). Chce ułożyć jak najwięcej całych blach ciasta. W każdej całej blasze mieszczą się **4** ćwiartki.

Ile razy czwórka zmieści się w jedenastce? Liczymy dzielenie z resztą!

$$
11 : 4 = 2 \quad \text{reszty } 3
$$

Co oznacza ten wynik?
- Z 11 ćwiartek ułożymy **2 pełne** blachy ($2 \cdot 4 = 8$ ćwiartek).
- Zostaną **3 ćwiartki**, czyli $\frac{3}{4}$ kolejnej blachy.
- Zatem $\frac{11}{4} = 2\frac{3}{4}$.

Tę czynność nazywamy **wyłączaniem całości** z ułamka niewłaściwego.

```callout
kind: wskazowka
title: Przepis na wyłączanie całości
text: |
  1. Podziel licznik przez mianownik z resztą.
  2. Wynik dzielenia to liczba **całości**.
  3. **Reszta** trafia do licznika, a mianownik zostaje bez zmian.
  4. Jeśli reszta wynosi $0$, otrzymujesz po prostu liczbę naturalną (np. w ułamku $\frac{12}{4}$ liczymy $12 : 4 = 3$, więc $\frac{12}{4} = 3$).
```

```derivation
title: 'Przykłady – wyłączanie całości krok po kroku'
intro: 'Dzielimy licznik przez mianownik: wynik dzielenia to liczba całości, a reszta – nowy licznik.'
parts:
  - label: 'a)'
    task: '\frac{13}{5}'
    steps:
      - eq: '13 : 5 = 2 \quad \text{reszty } 3'
        op: 'Zapisujemy $2$ całości i $3$ piąte'
        why: 'W trzynastce mieszczą się $2$ pełne piątki ($10$), a zostają $3$ piąte części.'
    final: '\frac{13}{5} = 2\frac{3}{5}'
  - label: 'b)'
    task: '\frac{23}{6}'
    steps:
      - eq: '23 : 6 = 3 \quad \text{reszty } 5'
        op: 'Zapisujemy $3$ całości i $5$ szóstych'
    final: '\frac{23}{6} = 3\frac{5}{6}'
  - label: 'c)'
    task: '\frac{21}{7}'
    steps:
      - eq: '21 : 7 = 3 \quad \text{reszty } 0'
        op: 'Reszty nie ma – zostają same całości'
    final: '\frac{21}{7} = 3'
```

Sprawdź na osi liczbowej, gdzie leży ułamek $\frac{7}{4}$. Każda jednostka na osi jest podzielona na 4 ćwiartki. Zobacz, jak opisze ten punkt oś!

```numberline
title: Oś liczbowa – ułamek niewłaściwy i liczba mieszana
task: 'Odlicz od zera siedem ćwiartek, czyli zaznacz $\frac{7}{4}$. Jaką liczbę mieszaną widzisz nad punktem?'
min: 0
max: 3
subdivisions: 4
target: 1.75
tolerance: 0.01
```

## Zamiana liczby mieszanej na ułamek niewłaściwy

Czasem potrzebujemy zrobić dokładnie odwrotną rzecz: zamienić liczbę mieszaną na jeden ułamek niewłaściwy. Na przykład Filip kupił $2\frac{3}{5}$ czekolady (dwie całe tabliczki i trzy piąte trzeciej). Każda tabliczka dzieli się na **5** równych pasków. Ile pojedynczych pasków ma razem Filip?

```scene
model: matematyka/rozmienianie-calosci
title: Łamiemy całe tabliczki
caption: Włącz „Połam całe”, żeby każdą całą tabliczkę połamać na paski. Numerki pokazują, ile pasków jest razem.
height: 440
params: { tryb: zamiana, d: 5, c: 2, n: 3, ksztalt: pasek }
controls:
  - { id: c, label: Całe tabliczki, type: slider, min: 0, max: 3, value: 2 }
  - { id: n, label: Paski, type: slider, min: 0, max: 4, value: 3 }
  - { id: pokroj, label: Połam całe, type: toggle, value: false }
  - { id: rachunek, label: Pokaż rachunek, type: toggle, value: false }
steps:
  - title: Dwie całe i trzy paski
    text: 'Filip ma **2 całe** tabliczki i **3 paski** trzeciej: $2\frac{3}{5}$ tabliczki.'
    state: { d: 5, c: 2, n: 3, pokroj: false, rachunek: false }
  - title: Łamiemy całe
    text: 'Każdą całą tabliczkę łamiemy na **5** pasków. Policz numerki – pasków jest razem **13**.'
    state: { d: 5, c: 2, n: 3, pokroj: true, rachunek: false }
    focus: calosci
  - title: Rachunek
    text: 'Z 2 całych mamy $2 \cdot 5 = 10$ pasków, dokładamy 3 paski: $10 + 3 = 13$, czyli $2\frac{3}{5} = \frac{13}{5}$.'
    state: { d: 5, c: 2, n: 3, pokroj: true, rachunek: true }
    focus: zapis
  - title: Twoja kolej
    text: 'Tabliczki po **7** pasków: ile pasków to $3\frac{2}{7}$? Najpierw zgadnij, potem przełącz „Połam całe”.'
    state: { d: 7, c: 3, n: 2, pokroj: false, rachunek: false }
parts:
  - id: calosci
    name: Całe tabliczki
    text: 'Jedna cała tabliczka to tyle pasków, ile wynosi **mianownik**.'
  - id: czesci
    name: Paski trzeciej tabliczki
    text: 'Te paski zapisujemy w **liczniku** części ułamkowej.'
  - id: zapis
    name: Zapis
    text: 'Całe razy mianownik plus licznik – to nowy licznik. Mianownik się nie zmienia.'
```

```steps
title: Kroimy całości na równe części
steps:
  - icon: 🍫
    text: 'Mamy $2\frac{3}{5}$ tabliczki: **2 całe** tabliczki i **3 paski** po $\frac{1}{5}$.'
  - text: 'Każdą całą tabliczkę łamiemy na **5** równych pasków, bo mianownik wynosi $5$.'
  - text: 'Z 2 całych tabliczek dostajemy $2 \cdot 5 = 10$ pasków, czyli $\frac{10}{5}$.'
  - text: 'Dokładamy jeszcze **3** paski, które już mieliśmy: $10 + 3 = 13$ pasków.'
  - title: Wynik
    text: 'Razem jest 13 piątych części, więc zapisujemy: $2\frac{3}{5} = \frac{13}{5}$.'
done: Wszystko jasne!
```

```callout
kind: zapamietaj
title: Z liczby mieszanej do ułamka niewłaściwego
text: |
  Aby zamienić liczbę mieszaną na ułamek niewłaściwy:
  1. Pomnóż całości przez mianownik (tyle części powstanie z pokrojenia całości).
  2. Dodaj stary licznik – otrzymasz nowy licznik.
  3. Mianownik przepisz bez zmian!
```

```derivation
title: 'Przykład – zamiana liczby mieszanej na ułamek niewłaściwy'
task: '3\frac{2}{7}'
idea: 'Każda z $3$ całości to $7$ siódmych, a do tego dochodzą $2$ siódme. Pomnóż całości przez mianownik i dodaj licznik – mianownik zostaje ten sam.'
steps:
  - eq: '3\frac{2}{7} = \frac{3 \cdot 7 + 2}{7}'
    op: 'Najpierw mnożenie, potem dodawanie'
  - eq: '\frac{3 \cdot 7 + 2}{7} = \frac{21 + 2}{7} = \frac{23}{7}'
final: '3\frac{2}{7} = \frac{23}{7}'
```

Zaznacz teraz liczbę mieszaną na osi liczbowej. Zastanów się też, jaki ułamek niewłaściwy kryje się pod tym samym punktem!

```numberline
title: Oś liczbowa – gdzie leży 2 i 1/3?
task: 'Zaznacz na osi liczbę $2\frac{1}{3}$. Ile to trzecich części (jaki to ułamek niewłaściwy)?'
min: 0
max: 3
subdivisions: 3
target: 2.3333
tolerance: 0.01
```

Jeśli punkt zatrzymał się jedną działkę za dwójką – świetnie! Do $2$ trzeba zrobić $2 \cdot 3 = 6$ skoków po $\frac{1}{3}$, a do $2\frac{1}{3}$ jeszcze jeden skok, razem 7 skoków. Dlatego $2\frac{1}{3} = \frac{7}{3}$.

## Ćwiczenia i zabawy

Połącz ułamki niewłaściwe z równymi im liczbami mieszanymi lub naturalnymi.

```match
title: Ta sama wartość, inny zapis
pairs:
  - { left: '$\frac{9}{4}$', right: '$2\frac{1}{4}$' }
  - { left: '$\frac{14}{5}$', right: '$2\frac{4}{5}$' }
  - { left: '$\frac{15}{3}$', right: '$5$' }
  - { left: '$\frac{11}{6}$', right: '$1\frac{5}{6}$' }
  - { left: '$\frac{17}{8}$', right: '$2\frac{1}{8}$' }
```

Teraz ułóż liczby od najmniejszej do największej. Pomocna będzie zamiana ułamków niewłaściwych na liczby mieszane!

```order
title: Od najmniejszej do największej
task: Ułóż podane liczby rosnąco – od najmniejszej do największej.
items:
  - '$\frac{3}{4}$'
  - '$\frac{4}{4}$'
  - '$1\frac{1}{4}$'
  - '$\frac{7}{4}$'
  - '$2\frac{1}{4}$'
```

## Sprawdź się

```quiz
title: Pięć pytań o ułamki niewłaściwe i liczby mieszane
questions:
  - question: Który z tych ułamków jest ułamkiem właściwym?
    options:
      - text: '$\frac{5}{8}$'
        correct: true
      - text: '$\frac{8}{8}$'
        feedback: Gdy licznik jest równy mianownikowi, ułamek jest niewłaściwy (równy 1).
      - text: '$\frac{9}{8}$'
        feedback: Licznik 9 jest większy od mianownika 8 – to ułamek niewłaściwy.
      - text: '$\frac{11}{5}$'
  - question: 'Wyłącz całości z ułamka $\frac{19}{6}$. Co otrzymasz?'
    options:
      - text: '$3\frac{1}{6}$'
        correct: true
      - text: '$2\frac{7}{6}$'
        feedback: W ułamku $\frac{7}{6}$ mieści się jeszcze jedna całość! Zawsze wyłączamy wszystkie całości.
      - text: '$3\frac{6}{1}$'
        feedback: Reszta (1) idzie do licznika, a mianownik (6) zostaje bez zmian.
      - text: '$1\frac{13}{6}$'
    explanation: |
      Dzielimy licznik przez mianownik z resztą:

      $$
      19 : 6 = 3 \quad \text{reszty } 1
      $$

      Wynik daje całości, a reszta trafia do licznika:

      $$
      \frac{19}{6} = 3\frac{1}{6}
      $$
  - question: 'Zamień liczbę mieszaną $4\frac{2}{5}$ na ułamek niewłaściwy.'
    options:
      - text: '$\frac{22}{5}$'
        correct: true
      - text: '$\frac{11}{5}$'
        feedback: Całości trzeba pomnożyć przez mianownik ($4 \cdot 5 = 20$), a nie dodać.
      - text: '$\frac{42}{5}$'
        feedback: Cyfr 4 i 2 nie sklejamy w liczbę 42! Każda z 4 całości ma po 5 piątych.
      - text: '$\frac{20}{5}$'
        feedback: Pamiętaj, żeby dodać jeszcze 2 piąte ze starego licznika.
    explanation: |
      Mnożymy całości przez mianownik, a potem dodajemy stary licznik:

      $$
      4 \cdot 5 = 20
      $$

      $$
      20 + 2 = 22
      $$

      Mianownik $5$ zostaje bez zmian, więc:

      $$
      4\frac{2}{5} = \frac{22}{5}
      $$
  - question: 'Który ułamek niewłaściwy jest równy liczbie naturalnej $3$?'
    options:
      - text: '$\frac{15}{5}$'
        correct: true
      - text: '$\frac{15}{3}$'
        feedback: '$15 : 3 = 5$, a nie 3.'
      - text: '$\frac{8}{3}$'
        feedback: '$\frac{8}{3} = 2\frac{2}{3}$, czyli mniej niż 3.'
      - text: '$\frac{3}{3}$'
        feedback: '$\frac{3}{3} = 1$.'
  - question: Zaznacz wszystkie zapisy, które oznaczają liczbę większą niż $2$.
    multiple: true
    options:
      - text: '$\frac{11}{5}$'
        correct: true
      - text: '$\frac{9}{4}$'
        correct: true
      - text: '$\frac{10}{5}$'
        feedback: '$\frac{10}{5} = 2$ – to dokładnie 2, a nie więcej niż 2.'
      - text: '$1\frac{7}{8}$'
        feedback: Całość to 1, a $\frac{7}{8}$ jest mniejsze od 1, więc cała liczba jest mniejsza od 2.
      - text: '$\frac{15}{6}$'
        correct: true
    explanation: '$\frac{11}{5} = 2\frac{1}{5}$, $\frac{9}{4} = 2\frac{1}{4}$ oraz $\frac{15}{6} = 2\frac{3}{6}$ – wszystkie trzy leżą na osi za dwójką.'
```

```reveal
title: Zadanie 1 – zamiana w obie strony
prompt: |
  a) Wyłącz całości z ułamków: $\frac{17}{3}$, $\frac{28}{7}$, $\frac{31}{10}$.  
  b) Zamień na ułamki niewłaściwe: $2\frac{3}{8}$, $5\frac{1}{4}$, $6$.
hint: 'W punkcie b pamiętaj, że każdą liczbę naturalną też można zapisać jako ułamek, np. $6 = \frac{6}{1}$ albo $\frac{12}{2}$.'
parts:
  - label: 'a)'
    task: '\frac{17}{3}'
    idea: 'Podziel licznik przez mianownik: wynik to całości, reszta to nowy licznik.'
    steps:
      - eq: '17 : 3 = 5 \quad \text{reszty } 2'
        op: 'Zapisujemy $5$ całości i $2$ trzecie'
        why: 'W liczbie $17$ mieści się $5$ trójek ($15$) i zostają $2$ trzecie.'
    final: '\frac{17}{3} = 5\frac{2}{3}'
  - task: '\frac{28}{7}'
    steps:
      - eq: '28 : 7 = 4'
        op: 'Reszty nie ma – zostają same całości'
    final: '\frac{28}{7} = 4'
  - task: '\frac{31}{10}'
    steps:
      - eq: '31 : 10 = 3 \quad \text{reszty } 1'
        op: 'Zapisujemy $3$ całości i $1$ dziesiątą'
    final: '\frac{31}{10} = 3\frac{1}{10}'
  - label: 'b)'
    task: '2\frac{3}{8}'
    idea: 'Każda z $2$ całości to $8$ ósmych ($16$), a do tego dokładamy jeszcze $3$ ósme.'
    steps:
      - eq: '2\frac{3}{8} = \frac{2 \cdot 8 + 3}{8}'
        op: 'Liczymy licznik: $16 + 3$'
    final: '2\frac{3}{8} = \frac{19}{8}'
  - task: '5\frac{1}{4}'
    steps:
      - eq: '5\frac{1}{4} = \frac{5 \cdot 4 + 1}{4}'
        op: 'Liczymy licznik: $20 + 1$'
    final: '5\frac{1}{4} = \frac{21}{4}'
  - task: '6'
    idea: 'Liczbę naturalną też można zapisać jako ułamek: $6$ to sześć całości, czyli $\frac{6}{1}$ (albo np. $\frac{12}{2}$ czy $\frac{18}{3}$).'
    final: '6 = \frac{6}{1}'
```

```reveal
title: Zadanie 2 – cukiernia pani Zofii
prompt: 'W cukierni pokrojono torty na 8 równych porcji każdy. Po południu sprzedano 27 porcji. Ile całych tortów i jaką część kolejnego tortu sprzedano? Ile porcji zostało jeszcze z rozpoczętego tortu?'
hint: 'Zapisz liczbę sprzedanych porcji jako ułamek niewłaściwy o mianowniku 8, a potem wyłącz całości.'
parts:
  - label: 'a) Ile tortów sprzedano?'
    task: '\frac{27}{8}'
    idea: 'Każdy tort ma $8$ porcji, więc $27$ porcji to $\frac{27}{8}$ tortu. Wyłącz z tego całe torty.'
    steps:
      - eq: '27 : 8 = 3 \quad \text{reszty } 3'
        op: 'Zapisujemy liczbę mieszaną'
        why: 'Trzy pełne torty to $24$ porcje, a z czwartego tortu sprzedano jeszcze $3$ porcje.'
    final: '\frac{27}{8} = 3\frac{3}{8}'
  - label: 'b) Ile porcji zostało z czwartego tortu?'
    task: '8 - 3'
    idea: 'Cały tort ma $8$ porcji, a z czwartego tortu sprzedano $3$.'
    final: '8 - 3 = 5'
result: 'Sprzedano **$3\frac{3}{8}$ tortu** (3 całe torty i 3 porcje z czwartego), a z czwartego tortu zostało **$5$ porcji**, czyli **$\frac{5}{8}$ tortu**.'
```

```reveal
title: Zadanie 3 – wyzwanie z rozumowaniem
prompt: 'Kacper zapisał w zeszycie równość $\frac{14}{4} = 2\frac{6}{4}$ i powiedział: „Przecież $2 \cdot 4 + 6 = 14$, więc to prawda!”. Czy zapis Kacpra ma tę samą wartość, ale dlaczego w liczbie mieszanej tak nie zapisujemy?'
hint: 'Sprawdź, czy część ułamkowa w zapisie $2\frac{6}{4}$ jest ułamkiem właściwym.'
idea: 'W liczbie mieszanej część ułamkowa musi być ułamkiem właściwym (mniejszym od $1$). U Kacpra w $\frac{6}{4}$ licznik jest większy od mianownika – kryje się tam jeszcze jedna całość.'
steps:
  - eq: '\frac{6}{4} = 1\frac{2}{4}'
    op: 'Dokładamy tę całość do $2$ całości Kacpra'
  - eq: '2 + 1\frac{2}{4} = 3\frac{2}{4}'
final: '\frac{14}{4} = 3\frac{2}{4}'
result: 'Zapis Kacpra ma tę samą wartość ($\frac{14}{4}$), ale $2\frac{6}{4}$ **nie jest poprawną liczbą mieszaną**, bo w $\frac{6}{4}$ kryje się jeszcze jedna całość! Poprawny zapis to **$3\frac{2}{4}$** (czyli $3\frac{1}{2}$).'
```

## Podsumowanie

- **Ułamek właściwy** ma licznik mniejszy od mianownika (jest mniejszy od $1$), a **ułamek niewłaściwy** ma licznik większy lub równy mianownikowi (jest równy $1$ lub większy od $1$).
- **Liczba mieszana** składa się z liczby naturalnej i ułamka właściwego, np. $2\frac{3}{5} = 2 + \frac{3}{5}$.
- Aby **wyłączyć całości** z ułamka niewłaściwego, dzielimy licznik przez mianownik z resztą: wynik to całości, a reszta to nowy licznik.
- Aby **zamienić liczbę mieszaną na ułamek niewłaściwy**, mnożymy całości przez mianownik i dodajemy stary licznik; mianownik pozostaje bez zmian.
