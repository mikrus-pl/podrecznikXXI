---
title: Obliczanie całości, gdy znamy jej część
requirements: ["kl4-6.IV.13"]
minutes: 45
status: szkic
goals:
  - obliczysz całość, gdy wiesz, ile wynosi jej część zapisana ułamkiem,
  - przedstawisz takie zadanie na rysunku paskowym – od znanej części przez jedną część do całości,
  - zapiszesz rachunek krócej, jako dzielenie przez ułamek, i sprawdzisz wynik,
  - odróżnisz zadanie „ułamek z liczby” od zadania „całość z części”.
keywords: [całość z części, liczba z jej ułamka, rysunek paskowy, dzielenie przez ułamek, sprawdzenie wyniku]
---

## Ile osób liczy klasa?

Do planetarium pojechało **10 osób** z klasy Igi. Wychowawczyni powiedziała, że to $\frac{2}{5}$ całej klasy. Ile osób liczy cała klasa?

W poprzedniej lekcji znana była całość, a szukaliśmy jej części: $\frac{3}{5}$ ze $120\ \text{zł}$ to $72\ \text{zł}$. Teraz jest odwrotnie. Znamy część – $10$ osób – a szukamy całości.

```recap
title: Zanim zaczniesz – przypomnij sobie
prompt: Te dwie rzeczy przydadzą się w tej lekcji.
tabs:
  - label: Ułamek z liczby
    text: 'Żeby policzyć $\frac{3}{5}$ ze $120$, dzielimy $120$ na $5$ równych części ($24$) i bierzemy $3$ takie części: $72$. Krócej: $\frac{3}{5} \cdot 120 = 72$.'
    link: /lekcja/pp2025-sp-5-matematyka/ulamek-liczby-i-potegi-ulamkow
    linkLabel: Wróć do lekcji o ułamku liczby
  - label: Dzielenie przez ułamek
    text: 'Dzielenie przez ułamek to mnożenie przez jego odwrotność, np. $6 : \frac{2}{3} = 6 \cdot \frac{3}{2} = 9$.'
    link: /lekcja/pp2025-sp-5-matematyka/odwrotnosc-i-dzielenie-ulamkow
    linkLabel: Wróć do dzielenia ułamków
```

## Od części do całości – rysunek paskowy

Narysuj klasę jako pasek. Nie wiesz, jak jest długi, ale wiesz, że dzieli się na $5$ równych części, bo mianownik to $5$. Przejdź kroki przewodnika.

```scene
model: matematyka/calosc-z-czesci
title: Dwie piąte klasy to 10 osób
caption: 'Pasek to cała klasa podzielona na 5 równych części. Suwak „Etap” prowadzi od znanej części do całości. Kropki to osoby.'
height: 420
params: { n: 2, d: 5, wartosc: 10, jednostki: 'osoba,osoby,osób', calosc: klasa }
controls:
  - { id: n, label: Licznik, type: slider, min: 1, max: 8, step: 1, value: 2 }
  - { id: d, label: Mianownik, type: slider, min: 2, max: 10, step: 1, value: 5 }
  - { id: wartosc, label: Znana część, type: slider, min: 1, max: 60, step: 1, value: 10 }
  - { id: etap, label: Etap, type: slider, min: 0, max: 4, step: 1, value: 0 }
  - { id: pulapka, label: Pułapka – ułamek ze znanej liczby, type: toggle, value: false }
steps:
  - title: Cała klasa to pasek
    text: 'Pasek dzielimy na **5** równych części. Zaznaczone są **2** z nich – to $\frac{2}{5}$ klasy, czyli $10$ osób. Ile osób ma cały pasek, jeszcze nie wiemy.'
    state: { n: 2, d: 5, wartosc: 10, etap: 0, pulapka: false }
    focus: znana
  - title: Jedna część
    text: 'Dwie równe części to razem $10$ osób. Jedna część to więc $10 : 2 = 5$ osób.'
    state: { n: 2, d: 5, wartosc: 10, etap: 1, pulapka: false }
    focus: jedna
  - title: Każda część tyle samo
    text: 'Części są równe, więc w każdej z pięciu jest po $5$ osób. Tak samo w trzech częściach z osobami, które nie pojechały do planetarium.'
    state: { n: 2, d: 5, wartosc: 10, etap: 2, pulapka: false }
  - title: Cała klasa
    text: 'Pięć części po $5$ osób: $5 \cdot 5 = 25$. Klasa liczy **25 osób**.'
    state: { n: 2, d: 5, wartosc: 10, etap: 3, pulapka: false }
    focus: pasek
  - title: Sprawdzenie
    text: 'Policz $\frac{2}{5}$ z $25$: $25 : 5 = 5$, a $2 \cdot 5 = 10$. Wyszło tyle, ile podała wychowawczyni.'
    state: { n: 2, d: 5, wartosc: 10, etap: 4, pulapka: false }
    focus: zapis
  - title: Pułapka
    text: 'Gdyby policzyć $\frac{2}{5}$ z $10$, wyszłoby $4$. Różowy pasek jest krótszy niż same $2$ części. Cała klasa nie może być mniejsza niż jej część.'
    state: { n: 2, d: 5, wartosc: 10, etap: 0, pulapka: true }
    focus: pulapka
  - title: Twoja kolej
    text: 'Ustaw $\frac{3}{4}$ i znaną część $18$. Zanim przesuniesz suwak „Etap”, policz w zeszycie: ile to jedna część, a ile całość?'
    state: { n: 3, d: 4, wartosc: 18, etap: 0, pulapka: false }
parts:
  - id: pasek
    name: Cały pasek
    text: 'Szukana całość. Dzielimy ją na tyle równych części, ile wynosi **mianownik**.'
  - id: znana
    name: Znana część
    text: 'Tyle części, ile wynosi **licznik**. Wiemy, ile mają razem.'
  - id: jedna
    name: Jedna część
    text: 'Znaną wielkość dzielimy przez licznik. Każda część ma tyle samo.'
  - id: zapis
    name: Zapis
    text: 'Rachunek do bieżącego etapu: jedna część, całość, sprawdzenie.'
  - id: pulapka
    name: Pułapka
    text: 'Ułamek liczony ze znanej części daje wynik mniejszy od tej części – to nie może być całość.'
```

Cały sposób mieści się w dwóch krokach. Najpierw z części, którą znasz, wyznaczasz **jedną część**. Potem z jednej części budujesz **całość**.

```callout
kind: zapamietaj
title: Całość z danej części
text: |-
  Jeśli $\frac{a}{b}$ całości to znana liczba:

  1. podziel tę liczbę przez **licznik** $a$ – dostaniesz jedną część,
  2. pomnóż wynik przez **mianownik** $b$ – dostaniesz całość.

  Na koniec sprawdź: $\frac{a}{b}$ z otrzymanej całości ma dać znaną liczbę.
```

## Krócej: dzielenie przez ułamek

Spójrz jeszcze raz na rachunek z klasą. Najpierw dzieliliśmy przez $2$, potem mnożyliśmy przez $5$:

$$
10 : 2 \cdot 5 = 25
$$

Dzielenie przez $2$ i mnożenie przez $5$ to razem mnożenie przez $\frac{5}{2}$. A $\frac{5}{2}$ to odwrotność ułamka $\frac{2}{5}$. Mnożenie przez odwrotność to dzielenie przez ułamek, więc ten sam wynik daje jedno działanie:

$$
10 : \frac{2}{5} = 10 \cdot \frac{5}{2} = 25
$$

Dlaczego akurat dzielenie? Ułamek z liczby liczymy mnożeniem: $\frac{2}{5} \cdot 25 = 10$. Teraz znamy wynik tego mnożenia ($10$) i szukamy liczby, którą mnożono. Taką liczbę znajduje działanie odwrotne do mnożenia, czyli dzielenie.

```derivation
title: Przykład – trzy czwarte trasy
task: '\frac{3}{4}\text{ trasy} = 12\ \text{km}'
idea: 'Znamy $3$ z $4$ równych części trasy. Jedna część to $12 : 3$, a cała trasa to $4$ takie części. Krócej: $12 : \frac{3}{4}$.'
steps:
  - eq: '12\ \text{km} : 3 = 4\ \text{km}'
    op: 'Cała trasa to $4$ takie części'
  - eq: '4 \cdot 4\ \text{km} = 16\ \text{km}'
    op: 'To samo jednym działaniem'
    why: 'Dzielenie przez $3$ i mnożenie przez $4$ to mnożenie przez $\frac{4}{3}$, czyli dzielenie przez $\frac{3}{4}$.'
  - eq: '12 : \frac{3}{4} = 12 \cdot \frac{4}{3} = 16'
final: '\text{cała trasa} = 16\ \text{km}'
result: 'Sprawdzenie: $\frac{3}{4}$ z $16\ \text{km}$ to $16 : 4 \cdot 3 = 12\ \text{km}$. Zgadza się.'
```

## Ułamek z liczby czy całość z części?

Oba rodzaje zadań brzmią podobnie. Różnią się tym, co już wiesz.

| treść zadania | co znamy | czego szukamy | rachunek |
|---|---|---|---|
| Ile to $\frac{2}{5}$ z $25$ osób? | całość | część | $\frac{2}{5} \cdot 25 = 10$ |
| $\frac{2}{5}$ klasy to $10$ osób. Ile osób liczy klasa? | część | całość | $10 : \frac{2}{5} = 25$ |

```callout
kind: uwaga
title: Sprawdź, czy wynik ma sens
text: 'Gdy ułamek jest mniejszy od $1$, całość jest **większa** od swojej części. Jeśli z rachunku wyszła liczba mniejsza od znanej części, to policzono ułamek z tej liczby zamiast całości.'
```

```steps
title: Jak rozpoznać, czego szukasz?
steps:
  - icon: 🔎
    text: 'Przeczytaj, **czego** dotyczy ułamek: „$\frac{2}{5}$ klasy”, „$\frac{3}{4}$ trasy”. To „klasa” i „trasa” są całością.'
  - text: 'Sprawdź, czy ta całość jest podana liczbą. Jeśli tak – liczysz ułamek z liczby (mnożenie).'
  - text: 'Jeśli liczbą podana jest **część** („to $10$ osób”), a o całość pytają – liczysz całość z części: jedna część, potem całość.'
  - title: Na koniec
    text: 'Sprawdź wynik: policz ułamek z otrzymanej całości. Musi wyjść znana część.'
done: Jasne
```

## Ćwiczenia

```reveal
title: Zadanie 1 – całość z części
prompt: |
  Oblicz całość:  
  a) $\frac{1}{4}$ trasy to $3\ \text{km}$,  
  b) $\frac{3}{8}$ oszczędności to $24\ \text{zł}$,  
  c) $\frac{5}{6}$ ceny roweru to $450\ \text{zł}$,  
  d) $\frac{3}{4}$ filmu trwa $75$ minut.
hint: 'Najpierw podziel znaną liczbę przez licznik – to jedna część. Potem pomnóż przez mianownik.'
parts:
  - label: 'a)'
    task: '\frac{1}{4}\text{ trasy} = 3\ \text{km}'
    idea: 'Licznik to $1$, więc znana część to od razu jedna część. Cała trasa to $4$ takie części.'
    steps:
      - eq: '4 \cdot 3\ \text{km} = 12\ \text{km}'
    final: '\text{trasa} = 12\ \text{km}'
  - label: 'b)'
    task: '\frac{3}{8}\text{ oszczędności} = 24\ \text{zł}'
    steps:
      - eq: '24\ \text{zł} : 3 = 8\ \text{zł}'
        op: 'Całość to $8$ takich części'
      - eq: '8 \cdot 8\ \text{zł} = 64\ \text{zł}'
    final: '\text{oszczędności} = 64\ \text{zł}'
  - label: 'c)'
    task: '\frac{5}{6}\text{ ceny} = 450\ \text{zł}'
    steps:
      - eq: '450\ \text{zł} : 5 = 90\ \text{zł}'
        op: 'Całość to $6$ takich części'
      - eq: '6 \cdot 90\ \text{zł} = 540\ \text{zł}'
    final: '\text{cena roweru} = 540\ \text{zł}'
  - label: 'd)'
    task: '\frac{3}{4}\text{ filmu} = 75\ \text{min}'
    steps:
      - eq: '75\ \text{min} : 3 = 25\ \text{min}'
        op: 'Cały film to $4$ takie części'
      - eq: '4 \cdot 25\ \text{min} = 100\ \text{min}'
    final: '\text{film} = 100\ \text{min} = 1\ \text{h}\ 40\ \text{min}'
```

```reveal
title: Zadanie 2 – zostało jeszcze 120 stron
prompt: 'Ola przeczytała $\frac{3}{7}$ książki. Zostało jej jeszcze $120$ stron. Ile stron ma cała książka?'
hint: 'Znana liczba – $120$ stron – to nie przeczytana część, tylko reszta. Jaką częścią książki jest reszta?'
idea: 'Przeczytana część to $\frac{3}{7}$, więc reszta to $\frac{4}{7}$ książki. To właśnie te $4$ części mają razem $120$ stron.'
steps:
  - eq: '1 - \frac{3}{7} = \frac{4}{7}'
    op: 'Jedna część: $120$ dzielimy przez $4$'
    why: 'Liczba $120$ dotyczy reszty, a reszta to $4$ z $7$ równych części książki.'
  - eq: '120 : 4 = 30'
    op: 'Cała książka to $7$ takich części'
  - eq: '7 \cdot 30 = 210'
final: '\text{książka ma } 210 \text{ stron}'
result: 'Sprawdzenie: $\frac{3}{7}$ z $210$ to $90$ stron, a $210 - 90 = 120$. Zgadza się.'
```

```reveal
title: Zadanie 3 – więcej niż całość
prompt: 'W tym roku z sadu zebrano $\frac{3}{2}$ tego, co rok temu, czyli $270\ \text{kg}$ jabłek. Ile kilogramów jabłek zebrano rok temu?'
hint: 'Ułamek $\frac{3}{2}$ to trzy połówki. Całość to dwie połówki.'
idea: 'Całością są zeszłoroczne zbiory. Tegoroczne to $3$ połówki tej całości i ważą $270\ \text{kg}$. Jedna połówka to $270 : 3$, a całość to $2$ połówki.'
steps:
  - eq: '270\ \text{kg} : 3 = 90\ \text{kg}'
    op: 'Całość to dwie połówki'
  - eq: '2 \cdot 90\ \text{kg} = 180\ \text{kg}'
final: '\text{rok temu zebrano } 180\ \text{kg}'
result: 'Tym razem całość jest **mniejsza** od znanej liczby, bo ułamek $\frac{3}{2}$ jest większy od $1$. Sprawdzenie: $\frac{3}{2} \cdot 180 = 270$.'
```

## Sprawdź się

```quiz
title: Całość z danej części
questions:
  - question: '$\frac{1}{3}$ pewnej liczby to $7$. Jaka to liczba?'
    options:
      - text: '$21$'
        correct: true
      - text: '$\frac{7}{3}$'
        feedback: 'To jest $\frac{1}{3}$ z $7$. Szukamy liczby, której trzecia część to $7$.'
      - text: '$10$'
        feedback: 'Do $7$ dodano $3$. Całość to trzy takie części: $3 \cdot 7$.'
      - text: '$14$'
        feedback: '$14$ to tylko dwie części po $7$. Całość ma trzy.'
    explanation: 'Jedna trzecia to $7$, a całość to trzy trzecie: $3 \cdot 7 = 21$.'
  - question: '$\frac{3}{5}$ uczniów klasy to $18$ osób. Ilu uczniów liczy klasa?'
    options:
      - text: '$30$'
        correct: true
      - text: '$6$'
        feedback: 'Tyle osób to jedna piąta klasy. Klasa to pięć takich części.'
      - text: '$10{,}8$'
        feedback: 'To $\frac{3}{5}$ z $18$. Wynik mniejszy od $18$ nie może być całą klasą.'
      - text: '$15$'
        feedback: 'Od $18$ odjęto $3$. Najpierw policz jedną część: $18 : 3$, potem pomnóż ją przez $5$.'
    explanation: 'Jedna część: $18 : 3 = 6$. Cała klasa: $5 \cdot 6 = 30$. Sprawdzenie: $\frac{3}{5}$ z $30$ to $18$.'
  - question: 'Które obliczenie daje całość, jeśli $\frac{4}{9}$ tej całości to $36$?'
    options:
      - text: '$36 : 4 \cdot 9$'
        correct: true
      - text: '$36 : 9 \cdot 4$'
        feedback: 'Tak liczymy $\frac{4}{9}$ z $36$. Wynik ($16$) jest mniejszy od $36$, więc to nie jest całość.'
      - text: '$36 : \frac{9}{4}$'
        feedback: 'Dzielimy przez ułamek z zadania, czyli przez $\frac{4}{9}$, a nie przez jego odwrotność.'
      - text: '$36 \cdot 9$'
        feedback: 'Tu $36$ potraktowano jak jedną część. A $36$ to cztery części – najpierw podziel przez $4$.'
    explanation: '$36 : 4 = 9$ to jedna dziewiąta. Całość: $9 \cdot 9 = 81$. To samo daje $36 : \frac{4}{9} = 36 \cdot \frac{9}{4} = 81$.'
  - question: 'Kuba pisze: „$\frac{2}{3}$ mojego kieszonkowego to $24\ \text{zł}$, więc całe kieszonkowe to $16\ \text{zł}$”. Co jest nie tak?'
    options:
      - text: 'Kuba policzył $\frac{2}{3}$ z $24$, a całość musi być większa od swojej części.'
        correct: true
      - text: 'Nic – wynik jest dobry.'
        feedback: '$\frac{2}{3}$ z $16\ \text{zł}$ to około $10{,}67\ \text{zł}$, a nie $24\ \text{zł}$.'
      - text: 'Kuba powinien dodać $24$ i $\frac{2}{3}$.'
        feedback: 'Liczby i ułamka nie dodajemy – ułamek mówi, jaką częścią całości jest $24\ \text{zł}$.'
      - text: 'Całość to $24 \cdot 3 = 72\ \text{zł}$.'
        feedback: 'Tak byłoby, gdyby $24\ \text{zł}$ było jedną trzecią. Tu jest to dwie trzecie.'
    explanation: 'Poprawnie: $24 : 2 = 12\ \text{zł}$ to jedna trzecia, a całe kieszonkowe to $3 \cdot 12 = 36\ \text{zł}$.'
  - question: 'Nowa cena biletu to $\frac{5}{4}$ starej ceny i wynosi $40\ \text{zł}$. Ile kosztował bilet wcześniej?'
    options:
      - text: '$32\ \text{zł}$'
        correct: true
      - text: '$50\ \text{zł}$'
        feedback: 'To $\frac{5}{4}$ z $40\ \text{zł}$. Tu $40\ \text{zł}$ to już $\frac{5}{4}$ starej ceny.'
      - text: '$8\ \text{zł}$'
        feedback: 'To jedna czwarta starej ceny. Stara cena to cztery takie części.'
      - text: '$45\ \text{zł}$'
        feedback: 'Do $40$ dodano $5$. Ułamka nie dodajemy: $40\ \text{zł}$ to pięć części po $8\ \text{zł}$.'
    explanation: 'Jedna czwarta starej ceny: $40 : 5 = 8\ \text{zł}$. Stara cena: $4 \cdot 8 = 32\ \text{zł}$. Ułamek jest większy od $1$, więc stara cena jest mniejsza od nowej.'
```

## Podsumowanie

- Gdy wiesz, ile wynosi część całości zapisana ułamkiem $\frac{a}{b}$, podziel tę wielkość przez **licznik** (jedna część), a wynik pomnóż przez **mianownik** (całość).
- To samo daje jedno działanie: **dzielenie przez ułamek**, np. $10 : \frac{2}{5} = 25$.
- „Ułamek z liczby” liczymy mnożeniem, „całość z części” – dzieleniem, bo to działanie odwrotne.
- Zawsze sprawdź wynik: ułamek z otrzymanej całości ma dać znaną część. Przy ułamku mniejszym od $1$ całość jest większa od części.
