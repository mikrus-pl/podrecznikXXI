---
title: Ułamek – część całości
requirements: ["kl4-6.1.17"]
minutes: 45
status: szkic
goals:
  - dowiesz się, czym jest ułamek i jak go zapisać,
  - nazwiesz licznik, mianownik i kreskę ułamkową,
  - pokażesz ułamek na rysunku – w kole, w pasku i w grupie przedmiotów.
keywords: [ułamek, licznik, mianownik, kreska ułamkowa, część całości]
---

## Pizza dla czterech osób

Ola, Kuba, Zosia i Tymek zamówili jedną dużą pizzę. Jak ją sprawiedliwie podzielić? Odsłaniaj kolejne kroki.

```steps
title: Skąd się bierze ułamek?
steps:
  - icon: 🍕
    text: 'Na stole leży **jedna** cała pizza. To nasza **całość**.'
  - text: 'Kroją ją na **4 równe** kawałki – tak, żeby żaden nie był większy od innych.'
  - text: 'Ola bierze **1** kawałek z **4**. To **jedna czwarta** pizzy. Zapisujemy: $\frac{1}{4}$.'
  - text: 'Tymek oddaje Oli swój kawałek. Ola ma już **2** kawałki z 4, czyli **dwie czwarte**: $\frac{2}{4}$.'
  - text: 'Gdy wszyscy zjedzą swoje kawałki, znikną **cztery czwarte** pizzy – cała pizza: $\frac{4}{4} = 1$.'
  - title: Wniosek
    text: 'Liczba **pod kreską** mówi, na ile równych części pokrojono całość. Liczba **nad kreską** mówi, ile części wzięto.'
done: Rozumiem!
```

## Kroimy pizzę

Teraz Twoja kolej przy desce do krojenia. Przejdź przewodnik, a potem krój pizzę suwakiem „Mianownik” i wybieraj kawałki suwakiem „Licznik”.

```scene
model: matematyka/pizza
title: Pizza – ułamek jako część całości
caption: Mianownik – na ile równych kawałków kroimy. Licznik – ile kawałków bierzemy. Wzięte kawałki wysuwają się do przodu.
height: 450
controls:
  - { id: d, label: Mianownik, type: slider, min: 1, max: 12, value: 4 }
  - { id: n, label: Licznik, type: slider, min: 0, max: 12, value: 1 }
  - { id: slownie, label: Ułamek słownie, type: toggle, value: true }
steps:
  - title: Całość
    text: 'Cała, niepokrojona pizza – to **całość**. Zapisujemy ją jako 1.'
    focus: calosc
    state: { d: 1, n: 0 }
  - title: Mianownik
    text: 'Kroimy pizzę na **4 równe** kawałki. Liczba kawałków, czyli 4, trafia **pod kreskę** – to **mianownik**.'
    focus: calosc
    state: { d: 4, n: 0 }
  - title: Licznik
    text: 'Ola bierze **1** kawałek. Liczba wziętych kawałków trafia **nad kreskę** – to **licznik**: $\frac{1}{4}$.'
    focus: wziete
    state: { d: 4, n: 1 }
  - title: Trzy czwarte
    text: 'Trzy kawałki z czterech to $\frac{3}{4}$ – trzy czwarte pizzy. Został jeden kawałek, czyli $\frac{1}{4}$.'
    focus: wziete
    state: { d: 4, n: 3 }
  - title: Cała pizza
    text: 'Wszystkie 4 kawałki to $\frac{4}{4}$ – cała pizza. Gdy licznik jest równy mianownikowi, ułamek to **1**.'
    state: { d: 4, n: 4 }
  - title: Inne krojenie
    text: 'Pokrójmy pizzę na **8** kawałków i weźmy **6**. Na talerzu jest $\frac{6}{8}$ pizzy – popatrz, to tyle samo co $\frac{3}{4}$!'
    state: { d: 8, n: 6 }
parts:
  - id: wziete
    name: Wzięte kawałki
    text: 'Kawałki, które bierzemy. Ich liczbę zapisujemy **nad kreską** – to **licznik**.'
  - id: reszta
    name: Pozostałe kawałki
    text: 'Kawałki, które zostały na desce. Też tworzą ułamek: przy $\frac{3}{4}$ zostaje $\frac{1}{4}$.'
  - id: calosc
    name: Całość
    text: 'Cała pizza. Na ile **równych** części ją pokroimy, tyle wynosi **mianownik**.'
```

```callout
kind: uwaga
title: Równe części to podstawa
text: Ułamek opisuje część całości podzielonej na **równe** części. Jeśli Kuba ukroi sobie wielki kawał, a Zosi zostawi okruszek, to nie są już „czwarte części” pizzy.
```

## Jak zapisujemy ułamek

Każdy ułamek ma trzy elementy:

| element | przykład w $\frac{3}{4}$ | co oznacza |
|---|---|---|
| **licznik** – liczba nad kreską | 3 | ile części bierzemy |
| **kreska ułamkowa** | – | oddziela licznik od mianownika |
| **mianownik** – liczba pod kreską | 4 | na ile równych części podzielono całość |

```callout
kind: zapamietaj
title: Sposób na zapamiętanie
text: "**Mianownik** mianuje, czyli nazywa części: czwarte, piąte, ósme. **Licznik** je liczy: jedna, dwie, trzy…"
```

Tak czytamy ułamki:

| zapis | czytamy |
|---|---|
| $\frac{1}{2}$ | jedna druga (połowa) |
| $\frac{1}{4}$ | jedna czwarta (ćwierć) |
| $\frac{3}{4}$ | trzy czwarte |
| $\frac{2}{5}$ | dwie piąte |
| $\frac{5}{8}$ | pięć ósmych |
| $\frac{7}{10}$ | siedem dziesiątych |

Kliknij każdą część ułamka na rysunku i sprawdź, co oznacza.

```scene
model: matematyka/budowa-ulamka
title: Z czego składa się ułamek?
height: 340
start: explore
params: { n: 3, d: 4 }
parts:
  - id: licznik
    name: Licznik
    text: 'Liczba **nad** kreską. Mówi, **ile części bierzemy**. W $\frac{3}{4}$ bierzemy 3 części.'
  - id: kreska
    name: Kreska ułamkowa
    text: Oddziela licznik od mianownika.
  - id: mianownik
    name: Mianownik
    text: 'Liczba **pod** kreską. Mówi, **na ile równych części** podzielono całość. W $\frac{3}{4}$ – na 4 części.'
  - id: calosc
    name: Całość
    text: Koło to jedna cała pizza. Zamalowane kawałki to część, o której mówi ułamek.
```

## Laboratorium ułamków

Klikaj kawałki koła, żeby je zamalować. Ułamek obok rysunku zmienia się razem z Twoimi kliknięciami.

```fraction
title: Laboratorium – zadanie 1
task: Zamaluj trzy czwarte koła.
denominator: 4
lockDenominator: true
target:
  numerator: 3
  denominator: 4
```

A teraz eksperyment. Suwakiem zmień mianownik – podzielisz całość na inną liczbę części.

```fraction
title: Laboratorium – zadanie 2
task: 'Zamaluj tyle z 8 części paska, żeby razem dawały tyle samo co $\frac{3}{4}$. Co zauważasz?'
denominator: 8
shape: bar
maxDenominator: 12
target:
  numerator: 3
  denominator: 4
```

Jeśli udało Ci się zamalować $\frac{6}{8}$ paska – brawo! To ważne odkrycie: **różne ułamki mogą oznaczać tę samą część całości**. Wrócimy do tego, gdy będziemy skracać i rozszerzać ułamki.

## Całość może być grupą

Całością nie musi być jedna pizza. Może nią być pudełko jajek, klasa albo zestaw kredek.

- W pudełku jest 6 jajek, 2 są stłuczone. Stłuczone są $\frac{2}{6}$ jajek.
- W klasie jest 25 uczniów, a 12 z nich to dziewczynki. Dziewczynki stanowią $\frac{12}{25}$ klasy.

```quiz
title: Szybki test
question: W pudełku jest 10 kredek, 3 z nich są czerwone. Jaka część kredek jest czerwona?
options:
  - text: '$\frac{3}{10}$'
    correct: true
  - text: '$\frac{10}{3}$'
    feedback: Odwrotnie! Mianownik to liczba wszystkich kredek.
  - text: '$\frac{3}{7}$'
    feedback: 7 to kredki, które nie są czerwone. Mianownik to wszystkie kredki.
  - text: '$\frac{7}{10}$'
    feedback: Tak opiszesz kredki, które nie są czerwone.
explanation: 'Wszystkich kredek jest 10 – to mianownik. Czerwonych jest 3 – to licznik. Czerwone kredki to $\frac{3}{10}$ wszystkich kredek.'
```

## Sprawdź się

```quiz
title: Cztery pytania
questions:
  - question: Tabliczka czekolady ma 12 równych kostek. Ania zjadła 5 kostek. Jaką część czekolady zjadła?
    options:
      - text: '$\frac{5}{12}$'
        correct: true
      - text: '$\frac{12}{5}$'
      - text: '$\frac{5}{7}$'
        feedback: 7 to kostki, które zostały.
      - text: '$\frac{7}{12}$'
        feedback: Tyle czekolady zostało, a nie tyle Ania zjadła.
  - question: Który zapis czytamy „cztery siódme”?
    options:
      - text: '$\frac{4}{7}$'
        correct: true
      - text: '$\frac{7}{4}$'
      - text: '$\frac{4}{17}$'
      - text: '47'
  - question: 'Mianownik ułamka $\frac{5}{9}$ to:'
    options:
      - text: '9'
        correct: true
      - text: '5'
        feedback: 5 to licznik – liczba nad kreską.
      - text: '14'
      - text: kreska ułamkowa
  - question: Zaznacz wszystkie ułamki, które opisują więcej niż połowę całości.
    multiple: true
    options:
      - text: '$\frac{3}{4}$'
        correct: true
      - text: '$\frac{2}{5}$'
      - text: '$\frac{5}{8}$'
        correct: true
      - text: '$\frac{1}{2}$'
        feedback: To dokładnie połowa, a nie więcej.
      - text: '$\frac{7}{10}$'
        correct: true
    explanation: 'Ułamek opisuje więcej niż połowę, gdy licznik jest większy od połowy mianownika: 3 > 2, 5 > 4, 7 > 5.'
```

```reveal
title: Zadanie 1
prompt: Ola przeczytała 3 rozdziały z książki, która ma 8 rozdziałów. Jaką część książki przeczytała? Jaka część została jej do przeczytania?
hint: Całością jest 8 rozdziałów – to będzie mianownik.
answer: 'Ola przeczytała $\frac{3}{8}$ książki. Do przeczytania zostało jej $\frac{5}{8}$, bo $3 + 5 = 8$ rozdziałów.'
```

```reveal
title: Zadanie 2 – wyzwanie
prompt: 'Kuba twierdzi, że $\frac{1}{3}$ pizzy to więcej niż $\frac{1}{2}$ pizzy, bo 3 jest większe niż 2. Czy Kuba ma rację?'
hint: Narysuj dwie jednakowe pizze. Jedną podziel na 2 równe części, a drugą na 3.
answer: 'Kuba nie ma racji: $\frac{1}{2} > \frac{1}{3}$. Im na więcej równych części dzielimy całość, tym każda część jest **mniejsza**. Przy takim samym liczniku większy mianownik oznacza mniejszy ułamek.'
```

## Fiszki na koniec

```flashcards
title: Słowniczek ułamków
cards:
  - front: licznik
    back: Liczba nad kreską ułamkową. Mówi, ile części bierzemy.
  - front: mianownik
    back: Liczba pod kreską ułamkową. Mówi, na ile równych części podzielono całość.
  - front: '$\frac{1}{2}$'
    back: jedna druga, czyli połowa
  - front: '$\frac{1}{4}$'
    back: jedna czwarta, czyli ćwierć
  - front: '$\frac{4}{4}$'
    back: cztery czwarte, czyli jedna całość – 1
```

## Podsumowanie

- **Ułamek** opisuje część całości podzielonej na **równe** części.
- **Mianownik** mówi, na ile części podzielono całość, a **licznik** – ile części wzięto.
- Całością może być jedna rzecz (pizza, czekolada) albo grupa (klasa, pudełko jajek).
- Ten sam kawałek całości można zapisać różnymi ułamkami, np. $\frac{3}{4} = \frac{6}{8}$.
