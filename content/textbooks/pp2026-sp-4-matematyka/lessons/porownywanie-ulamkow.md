---
title: Porównywanie ułamków o jednakowych licznikach lub mianownikach
requirements: ["kl4-6.1.26"]
minutes: 45
status: szkic
goals:
  - porównasz dwa ułamki o jednakowych mianownikach,
  - wyjaśnisz i zastosujesz regułę porównywania ułamków o jednakowych licznikach,
  - porównasz ułamki za pomocą połowy i jedności oraz porównasz liczby mieszane.
keywords: [porównywanie ułamków, jednakowe mianowniki, jednakowe liczniki, znaki mniejszości i większości]
---

## Dwa sposoby dzielenia czekolady i pizzy

Czasem od razu widać, który ułamek jest większy, a czasem intuicja próbuje nas zmylić! Zacznijmy od dwóch bardzo różnych sytuacji z życia.

**Sytuacja 1 – jednakowe kawałki.** Lena i Antek dostali dwie jednakowe tabliczki czekolady podzielone na **8 równych** kostek. Lena zjadła $\frac{3}{8}$ tabliczki, a Antek $\frac{5}{8}$. Kto zjadł więcej? Oczywiście Antek! Wszystkie kostki mają tę samą wielkość, więc 5 kostek to więcej niż 3 kostki:

$$
\frac{5}{8} > \frac{3}{8}
$$

**Sytuacja 2 – tyle samo kawałków, ale inna wielkość!** Pola dzieli jedną pizzę po równo na **3 osoby** – każda dostaje $\frac{1}{3}$ pizzy. Przy stoliku obok Staś dzieli taką samą pizzę po równo na **5 osób** – każda dostaje $\frac{1}{5}$ pizzy. Kto ma na talerzu większy kawałek?

```scene
model: matematyka/paski-ulamkow
title: Dwa paski tej samej długości
caption: Oba paski to ta sama całość. Przerywane linie pokazują, gdzie kończy się zamalowana część. Zmieniaj liczniki i mianowniki suwakami.
height: 460
params: { tryb: porownaj }
controls:
  - { id: n1, label: Licznik u góry, type: slider, min: 0, max: 12, value: 3 }
  - { id: d1, label: Mianownik u góry, type: slider, min: 1, max: 12, value: 8 }
  - { id: n2, label: Licznik na dole, type: slider, min: 0, max: 12, value: 5 }
  - { id: d2, label: Mianownik na dole, type: slider, min: 1, max: 12, value: 8 }
steps:
  - title: Jednakowe kawałki
    text: 'Oba paski pocięto na **8** równych kawałków. Lena ma 3 kawałki, Antek 5 – kawałki są takie same, więc $\frac{3}{8} < \frac{5}{8}$.'
    state: { n1: 3, d1: 8, n2: 5, d2: 8, polowa: false }
  - title: Ten sam licznik
    text: 'Teraz po **1** kawałku. Górny pasek pocięto na 3, dolny na 5. Spójrz na klamry: kawałek z trzech jest dłuższy.'
    state: { n1: 1, d1: 3, n2: 1, d2: 5, polowa: false }
    focus: kawalek
  - title: Więcej części – mniejszy kawałek
    text: 'Tę samą całość podzielono między więcej osób, więc każdy kawałek jest mniejszy: $\frac{1}{3} > \frac{1}{5}$.'
    state: { n1: 1, d1: 3, n2: 1, d2: 5, polowa: false }
    focus: znak
  - title: Po dwa kawałki
    text: 'Dwa duże kawałki to więcej niż dwa małe: $\frac{2}{3} > \frac{2}{5}$.'
    state: { n1: 2, d1: 3, n2: 2, d2: 5, polowa: false }
  - title: Trzy czwarte i trzy siódme
    text: 'Liczniki równe (3), mianowniki różne. Mniejszy mianownik – większe kawałki: $\frac{3}{4} > \frac{3}{7}$.'
    state: { n1: 3, d1: 4, n2: 3, d2: 7, polowa: false }
  - title: Twoja kolej
    text: 'Ustaw u góry $\frac{5}{8}$, a na dole $\frac{2}{5}$. Który pasek sięga dalej niż do połowy?'
    state: { n1: 5, d1: 8, n2: 2, d2: 5, polowa: true }
parts:
  - id: pasek-gorny
    name: Górny pasek
    text: 'Cały pasek to **jedna całość**. Mianownik mówi, na ile równych kawałków go pocięto, licznik – ile zamalowano.'
  - id: pasek-dolny
    name: Dolny pasek
    text: 'Ma **tę samą długość** co górny – porównujemy części tej samej całości.'
  - id: kawalek
    name: Jeden kawałek
    text: 'Im więcej kawałków w pasku, tym **krótszy** każdy z nich.'
  - id: znak
    name: Znak porównania
    text: 'Większy jest ten ułamek, którego zamalowana część sięga **dalej w prawo**.'
```

```steps
title: Dlaczego 1/3 jest większa od 1/5?
steps:
  - icon: 🍕
    text: 'Na obu stolikach leżą **jednakowe** pizze. To bardzo ważne – porównujemy części tej samej całości!'
  - text: 'Pola kroi swoją pizzę tylko na **3** równe kawałki. Każdy kawałek jest duży.'
  - text: 'Staś kroi swoją pizzę aż na **5** równych kawałków. Ponieważ dzielimy tę samą pizzę między więcej osób, każdy kawałek musi być **mniejszy**.'
  - text: 'Dlatego jeden kawałek Poli jest większy niż jeden kawałek Stasia: $\frac{1}{3} > \frac{1}{5}$.'
  - title: A jeśli wezmą po 2 kawałki?
    text: 'Dwa duże kawałki to wciąż więcej niż dwa małe kawałki! Zatem również $\frac{2}{3} > \frac{2}{5}$.'
done: Teraz to oczywiste!
```

## Sprawdź w laboratorium ułamków

Zobaczymy obie reguły na paskach tej samej długości. Najpierw porównaj ułamki o takim samym mianowniku.

```fraction
title: Laboratorium – jednakowe mianowniki
task: 'Pasek ma 8 równych części. Zamaluj większy z ułamków: $\frac{3}{8}$ albo $\frac{5}{8}$.'
denominator: 8
shape: bar
lockDenominator: true
target:
  numerator: 5
  denominator: 8
```

A teraz eksperyment z jednakowymi licznikami! Pasek poniżej pokazuje $\frac{1}{5}$. Zmień suwakiem mianownik na $8$, a potem na $3$ i obserwuj, jak rośnie albo kurczy się jeden zamalowany kawałek!

```fraction
title: Laboratorium – jednakowe liczniki
task: 'Przesuwaj suwak „mianownik”, zostawiając 1 zamalowaną część. Na koniec ustaw większy z ułamków: $\frac{1}{3}$ lub $\frac{1}{5}$.'
denominator: 5
numerator: 1
shape: bar
maxDenominator: 10
target:
  numerator: 1
  denominator: 3
```

```callout
kind: zapamietaj
title: Dwie złote zasady porównywania
text: |
  1. **Jednakowe mianowniki** (taka sama wielkość kawałków): większy jest ten ułamek, który ma **większy licznik**. Przykład: $\frac{7}{9} > \frac{4}{9}$.
  2. **Jednakowe liczniki** (tyle samo kawałków): większy jest ten ułamek, który ma **mniejszy mianownik** (bo kawałki są większe). Przykład: $\frac{3}{4} > \frac{3}{7}$.
```

```callout
kind: uwaga
title: Najczęstsza pułapka
text: 'Gdy liczniki są takie same, większa liczba pod kreską oznacza **mniejsze** kawałki! Nie daj się nabrać na „5 jest większe niż 3, więc $\frac{1}{5} > \frac{1}{3}$” – pamiętaj o pizzy dzielonej między 5 albo 3 osoby.'
```

## Sprytne porównywanie: z połową, z jedynką i w liczbach mieszanych

Czasem dwa ułamki mają różne liczniki i różne mianowniki, a mimo to potrafisz je porównać w sekundę – bez żadnych skomplikowanych rachunków!

1. **Porównanie z jedynką ($1$):** każdy ułamek właściwy jest mniejszy od $1$, a niewłaściwy (z licznikiem większym od mianownika) – większy od $1$.
   - $\frac{7}{8} < \frac{5}{4}$, bo $\frac{7}{8} < 1$, a $\frac{5}{4} > 1$.
2. **Porównanie z połową ($\frac{1}{2}$):** sprawdź, czy licznik przekracza połowę mianownika.
   - $\frac{5}{8} > \frac{2}{5}$, bo $\frac{5}{8}$ to **więcej niż połowa** (połowa z 8 to 4, a $5 > 4$), natomiast $\frac{2}{5}$ to **mniej niż połowa** (połowa z 5 to $2\frac{1}{2}$, a $2 < 2\frac{1}{2}$).
3. **Liczby mieszane:** najpierw porównujemy **całości**! Jeśli całości są różne, ułamków nie trzeba nawet oglądać.
   - $3\frac{1}{9} > 2\frac{7}{8}$, bo $3 > 2$.
   - Gdy całości są równe, porównujemy części ułamkowe: $4\frac{2}{5} > 4\frac{2}{7}$, bo $\frac{2}{5} > \frac{2}{7}$.

Sprawdź na osi liczbowej: większa liczba zawsze leży **bardziej w prawo**.

```numberline
title: Oś liczbowa – kto dalej w prawo?
task: 'Porównaj $\frac{5}{6}$ i $\frac{4}{6}$. Zaznacz na osi większy z tych dwóch ułamków.'
min: 0
max: 1
subdivisions: 6
target: 0.8333
tolerance: 0.01
```

## Poćwicz układanie kolejności

Ułóż ułamki o takim samym liczniku od najmniejszego do największego. Pomyśl, w której sytuacji kawałek pizzy jest najcieńszy, a w której największy!

```order
title: Od najmniejszego kawałka do największego
task: Ułóż ułamki rosnąco – od najmniejszego do największego.
items:
  - '$\frac{1}{10}$'
  - '$\frac{1}{8}$'
  - '$\frac{1}{5}$'
  - '$\frac{1}{3}$'
  - '$\frac{1}{2}$'
```

## Sprawdź się

```quiz
title: Porównujemy ułamki
questions:
  - question: 'Który znak powinien znaleźć się w miejscu kropek? $\frac{4}{11} \;\dots\; \frac{7}{11}$'
    options:
      - text: '$<$'
        correct: true
      - text: '$>$'
        feedback: 'Mianowniki są jednakowe (11), więc porównujemy liczniki: $4 < 7$.'
      - text: '$=$'
  - question: Który z ułamków jest największy?
    options:
      - text: '$\frac{3}{4}$'
        correct: true
      - text: '$\frac{3}{5}$'
        feedback: Wszystkie ułamki mają licznik 3 – największy jest ten o najmniejszym mianowniku!
      - text: '$\frac{3}{7}$'
      - text: '$\frac{3}{10}$'
    explanation: 'Przy jednakowych licznikach (3) największe kawałki powstają przy dzieleniu na najmniejszą liczbę części (4).'
  - question: 'Porównaj liczby $2\frac{4}{5}$ oraz $3\frac{1}{9}$. Która nierówność jest prawdziwa?'
    options:
      - text: '$2\frac{4}{5} < 3\frac{1}{9}$'
        correct: true
      - text: '$2\frac{4}{5} > 3\frac{1}{9}$'
        feedback: 'Najpierw porównaj całości: 2 jest mniejsze niż 3!'
      - text: '$2\frac{4}{5} = 3\frac{1}{9}$'
  - question: 'Który ułamek jest większy od $\frac{1}{2}$?'
    options:
      - text: '$\frac{4}{7}$'
        correct: true
      - text: '$\frac{3}{7}$'
        feedback: Połowa z 7 to 3 i pół, więc 3 to mniej niż połowa.
      - text: '$\frac{4}{9}$'
        feedback: Połowa z 9 to 4 i pół, więc 4 to mniej niż połowa.
      - text: '$\frac{2}{5}$'
    explanation: 'Połowa z 7 to $3\frac{1}{2}$. Ponieważ $4 > 3\frac{1}{2}$, ułamek $\frac{4}{7}$ jest większy od połowy.'
  - question: 'Która z liczb jest większa: $\frac{9}{8}$ czy $\frac{8}{9}$?'
    options:
      - text: '$\frac{9}{8}$'
        correct: true
      - text: '$\frac{8}{9}$'
        feedback: '$\frac{8}{9}$ jest mniejsze od 1, a $\frac{9}{8} = 1\frac{1}{8}$ jest większe od 1.'
      - text: Są równe.
```

```reveal
title: Zadanie 1 – wstaw znak < lub >
prompt: |
  Porównaj pary liczb i krótko uzasadnij wybór:  
  a) $\frac{5}{12}$ i $\frac{9}{12}$  
  b) $\frac{4}{7}$ i $\frac{4}{9}$  
  c) $\frac{7}{6}$ i $\frac{5}{6}$  
  d) $\frac{3}{8}$ i $\frac{5}{9}$
hint: 'W przykładzie d porównaj oba ułamki z połową ($\frac{1}{2}$)!'
answer: |
  a) $\frac{5}{12} < \frac{9}{12}$ (jednakowe mianowniki, $5 < 9$).  
  b) $\frac{4}{7} > \frac{4}{9}$ (jednakowe liczniki, siódme części są większe niż dziewiąte).  
  c) $\frac{7}{6} > \frac{5}{6}$ (jednakowe mianowniki, ponadto $\frac{7}{6} > 1$, a $\frac{5}{6} < 1$).  
  d) $\frac{3}{8} < \frac{5}{9}$, ponieważ $\frac{3}{8} < \frac{1}{2}$ (bo $3 < 4$), a $\frac{5}{9} > \frac{1}{2}$ (bo $5 > 4\frac{1}{2}$).
```

```reveal
title: Zadanie 2 – kto wypił więcej wody?
prompt: 'Podczas wycieczki rowerowej Lena i Antek mieli takie same bidony. Lena wypiła $\frac{3}{5}$ swojego bidonu, a Antek $\frac{3}{7}$ swojego. Kto wypił więcej wody? A komu zostało w bidonie więcej wody?'
hint: 'Uważaj na drugie pytanie! Kto wypił więcej, temu zostało… mniej.'
answer: |
  Więcej wody wypiła **Lena**, bo $\frac{3}{5} > \frac{3}{7}$ (jednakowe liczniki, a piąte części są większe od siódmych).  
  Więcej wody **zostało** w bidonie **Antka**, ponieważ wypił mniejszą część tej samej pojemności (Antkowi zostały $\frac{4}{7}$, a Lenie $\frac{2}{5}$ – przy okazji zauważ, że $\frac{4}{7} > \frac{1}{2} > \frac{2}{5}$!).
```

## Podsumowanie

- Z dwóch ułamków o **jednakowych mianownikach** większy jest ten, który ma **większy licznik** ($\frac{5}{8} > \frac{3}{8}$).
- Z dwóch ułamków o **jednakowych licznikach** większy jest ten, który ma **mniejszy mianownik** ($\frac{2}{3} > \frac{2}{5}$), bo dzielenie całości na mniej części daje większe kawałki.
- Często wystarczy porównać ułamki z liczbą $1$ lub z $\frac{1}{2}$.
- Porównując **liczby mieszane**, najpierw sprawdzamy części całkowite, a dopiero gdy są równe – części ułamkowe.
