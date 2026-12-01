---
title: Diagram kołowy – od danych do wycinków koła
requirements: ["kl7-8.XIII.2"]
minutes: 45
status: szkic
goals:
  - obliczysz, jaką częścią całości jest każda kategoria danych, i zamienisz ją na kąt środkowy,
  - narysujesz diagram kołowy kątomierzem – wycinek po wycinku,
  - sprawdzisz rysunek sumą kątów i dobierzesz rodzaj diagramu do danych.
keywords: [diagram kołowy, wycinek koła, kąt środkowy, procent, liczebność, 360 stopni, kątomierz]
---

## Jak docieramy do szkoły?

W klasie 7b zapytano $30$ osób, jak docierają do szkoły. Wyniki zapisano w tabeli:

| sposób | liczba osób |
|---|---|
| pieszo | $12$ |
| rowerem | $6$ |
| autobusem | $9$ |
| samochodem | $3$ |
| razem | $30$ |

Chcemy pokazać, **jaką częścią klasy** jest każda grupa. Do tego służy diagram kołowy: całe koło to cała klasa, a każda grupa dostaje wycinek proporcjonalny do swojej liczebności.

## Od liczebności do kąta

Pełny kąt wokół środka koła ma $360^\circ$. Jeśli pieszo chodzi $12$ z $30$ osób, to ta grupa dostaje $12$ z $30$ równych części koła. Jej wycinek ma kąt:

$$
\frac{12}{30} \cdot 360^\circ = 144^\circ
$$

Taki kąt z wierzchołkiem w środku koła nazywamy **kątem środkowym**. Przejdź przewodnik – zobaczysz cały rachunek i rysowanie wycinków.

```scene
model: matematyka/diagram-kolowy
title: Diagram kołowy krok po kroku
caption: 'Suwak „Etap” dokłada kolumny tabeli, a suwak „Wycinki” rysuje je po kolei. Kliknij wiersz albo wycinek, żeby zobaczyć jego rachunek.'
height: 460
params: { dane: dojazd, jednostka: osób }
controls:
  - { id: etap, label: Etap, type: slider, min: 0, max: 3, step: 1, value: 0 }
  - { id: ile, label: Wycinki, type: slider, min: 0, max: 5, step: 1, value: 0 }
steps:
  - title: Całość
    text: 'W tabeli są liczebności czterech grup. Razem $30$ osób – to całe koło.'
    state: { dane: dojazd, etap: 0, ile: 0 }
    focus: tabela
  - title: Jaka część całości?
    text: 'Każdą liczebność dzielimy przez $30$. Pieszo: $12 : 30 = 0{,}4 = 40\%$. Suma procentów to $100\%$.'
    state: { dane: dojazd, etap: 1, ile: 0, wybrany: 1 }
    focus: procenty
  - title: Kąty środkowe
    text: 'Procent zamieniamy na kąt: $40\%$ z $360^\circ$ to $0{,}4 \cdot 360^\circ = 144^\circ$. Suma kątów to $360^\circ$.'
    state: { dane: dojazd, etap: 2, ile: 0, wybrany: 1 }
    focus: katy
  - title: Pierwszy wycinek
    text: 'Rysujemy koło i promień do góry. Od niego odmierzamy kątomierzem $144^\circ$ i rysujemy drugi promień.'
    state: { dane: dojazd, etap: 3, ile: 1 }
    focus: katomierz
  - title: Następny od poprzedniego
    text: 'Kolejny kąt – $72^\circ$ – odmierzamy od promienia, na którym skończył się poprzedni wycinek.'
    state: { dane: dojazd, etap: 3, ile: 2 }
    focus: katomierz
  - title: Ostatni się domyka
    text: 'Po trzech wycinkach zostaje dokładnie $36^\circ$ – tyle, ile wyszło z rachunku. To dobre sprawdzenie rysunku.'
    state: { dane: dojazd, etap: 3, ile: 4 }
    focus: kolo
  - title: Gdy procent nie wychodzi równo
    text: 'Inna ankieta: jak $36$ osób spędza wolne popołudnie. Naukę wybrało $6$ z $36$, czyli około $16{,}7\%$. Kąt liczymy z ułamka: $\frac{6}{36} \cdot 360^\circ = 60^\circ$ – dokładnie, bez zaokrąglania procentu.'
    state: { dane: czas, etap: 3, ile: 5, wybrany: 2 }
    focus: rachunek
parts:
  - id: tabela
    name: Tabela
    text: 'Kategorie i liczebności. Na szerokim ekranie przyciski $-$ i $+$ zmieniają liczebności.'
  - id: procenty
    name: Procenty
    text: 'Liczebność podzielona przez sumę – jaka to część całości.'
  - id: katy
    name: Kąty środkowe
    text: 'Część całości razy $360^\circ$.'
  - id: kolo
    name: Koło
    text: 'Całość danych. Wycinki rysujemy od promienia skierowanego do góry, zgodnie z ruchem wskazówek zegara.'
  - id: katomierz
    name: Kątomierz
    text: 'Przy ostatnio narysowanym wycinku: podziałka co $10^\circ$ i miara kąta.'
  - id: rachunek
    name: Rachunek
    text: 'Obliczenia dla wybranej kategorii.'
```

```callout
kind: zapamietaj
title: Jak narysować diagram kołowy
text: |-
  1. Policz sumę liczebności – to całe koło, $360^\circ$.
  2. Dla każdej kategorii oblicz kąt środkowy: $\frac{\text{liczebność}}{\text{suma}} \cdot 360^\circ$ (albo procent $\cdot\ 360^\circ$).
  3. Sprawdź, czy kąty dają razem $360^\circ$.
  4. Narysuj koło i promień. Kątomierzem odmierzaj kolejne kąty – każdy od promienia, na którym skończył się poprzedni.
  5. Podpisz wycinki (procenty albo liczebności), dodaj legendę i tytuł.
```

## Gdy kąty nie wychodzą całe

Czasem kąt nie jest liczbą całkowitą. Kątomierzem odmierzamy pełne stopnie, więc kąty zaokrąglamy. Trzeba wtedy sprawdzić, czy suma kątów nadal wynosi $360^\circ$.

```derivation
title: Przykład – głosowanie w klasie
task: '\text{wycieczka: góry } 10,\ \text{morze } 12,\ \text{miasto } 6 \quad (\text{razem } 28)'
idea: 'Kąt każdego wycinka to liczba głosów podzielona przez $28$ i pomnożona przez $360^\circ$. Wyniki zaokrąglamy do pełnych stopni.'
steps:
  - eq: '\frac{10}{28} \cdot 360^\circ \approx 128{,}6^\circ \approx 129^\circ'
    op: 'Morze'
  - eq: '\frac{12}{28} \cdot 360^\circ \approx 154{,}3^\circ \approx 154^\circ'
    op: 'Miasto'
  - eq: '\frac{6}{28} \cdot 360^\circ \approx 77{,}1^\circ \approx 77^\circ'
    op: 'Sprawdzamy sumę'
    why: 'Zaokrąglenia mogą się zsumować w jedną stronę i dać $359^\circ$ albo $361^\circ$. Wtedy poprawiamy o $1^\circ$ ten kąt, którego zaokrąglenie było największe.'
  - eq: '129^\circ + 154^\circ + 77^\circ = 360^\circ'
final: '\text{góry } 129^\circ,\ \text{morze } 154^\circ,\ \text{miasto } 77^\circ'
```

## Który diagram wybrać?

Diagram kołowy pokazuje **części jednej całości**. Gdy dane nie tworzą całości, lepszy jest inny diagram.

| dane | najlepszy diagram |
|---|---|
| podział jednej całości: budżet, wyniki ankiety, skład mieszaniny | kołowy |
| porównanie wielkości różnych rzeczy: wzrost kolegów, ceny w sklepach | słupkowy |
| zmiana w czasie: temperatura w ciągu tygodnia, oszczędności miesiąc po miesiącu | liniowy (wykres) |

```callout
kind: uwaga
title: Kiedy diagram kołowy myli?
text: 'Gdy kategorii jest dużo, wycinki robią się wąskie i trudno je porównać. Najlepiej, gdy kategorii jest najwyżej $5$–$6$. Gdy w ankiecie można było wybrać kilka odpowiedzi naraz, procenty nie sumują się do $100\%$ – takich danych nie pokazujemy na diagramie kołowym.'
```

## Ćwiczenia

```reveal
title: Zadanie 1 – budżet domowy w procentach
prompt: 'Rodzina wydaje miesięcznie: $45\%$ na jedzenie, $25\%$ na mieszkanie, $20\%$ na transport i $10\%$ na inne wydatki. Oblicz kąty środkowe wycinków diagramu kołowego.'
hint: 'Kąt to procent z $360^\circ$. Pomocne: $10\%$ z $360^\circ$ to $36^\circ$.'
idea: 'Skoro $10\%$ to $36^\circ$, to $1\%$ to $3{,}6^\circ$. Każdy procent mnożymy przez $3{,}6^\circ$.'
steps:
  - eq: '45 \cdot 3{,}6^\circ = 162^\circ,\quad 25 \cdot 3{,}6^\circ = 90^\circ'
    op: 'Pozostałe dwa'
  - eq: '20 \cdot 3{,}6^\circ = 72^\circ,\quad 10 \cdot 3{,}6^\circ = 36^\circ'
    op: 'Sprawdzamy sumę'
  - eq: '162^\circ + 90^\circ + 72^\circ + 36^\circ = 360^\circ'
final: '162^\circ,\ 90^\circ,\ 72^\circ,\ 36^\circ'
```

```reveal
title: Zadanie 2 – ulubiony sport
prompt: 'W ankiecie $40$ uczniów wybrało ulubiony sport: piłka nożna – $14$, siatkówka – $10$, pływanie – $12$, inne – $4$. Oblicz kąty środkowe i narysuj diagram kołowy w zeszycie.'
hint: 'Jedna osoba to $360^\circ : 40 = 9^\circ$.'
idea: 'Jeden uczeń to $9^\circ$ koła. Kąt każdego wycinka to liczba uczniów razy $9^\circ$.'
steps:
  - eq: '14 \cdot 9^\circ = 126^\circ,\quad 10 \cdot 9^\circ = 90^\circ'
    op: 'Pozostałe dwa'
  - eq: '12 \cdot 9^\circ = 108^\circ,\quad 4 \cdot 9^\circ = 36^\circ'
    op: 'Sprawdzamy sumę'
  - eq: '126^\circ + 90^\circ + 108^\circ + 36^\circ = 360^\circ'
final: '126^\circ,\ 90^\circ,\ 108^\circ,\ 36^\circ'
result: 'Rysując, zacznij od promienia skierowanego do góry i odmierzaj kolejne kąty od poprzedniego promienia.'
```

```reveal
title: Zadanie 3 – z wycinka do liczebności
prompt: 'Na diagramie kołowym wyników ankiety przeprowadzonej wśród $300$ osób wycinek „rower” ma kąt $48^\circ$. Ile osób wybrało rower?'
hint: 'Jaką częścią pełnego kąta jest $48^\circ$?'
idea: 'Wycinek $48^\circ$ to $\frac{48}{360}$ całego koła, czyli taka sama część wszystkich ankietowanych.'
steps:
  - eq: '\frac{48}{360} = \frac{2}{15}'
    op: 'Liczymy tę część z $300$ osób'
  - eq: '\frac{2}{15} \cdot 300 = 40'
final: '40 \text{ osób}'
```

## Sprawdź się

```quiz
title: Diagram kołowy
questions:
  - question: 'Kategoria stanowi $25\%$ wszystkich danych. Jaki kąt środkowy ma jej wycinek?'
    options:
      - text: '$90^\circ$'
        correct: true
      - text: '$25^\circ$'
        feedback: 'Procent to nie stopnie. Trzeba policzyć $25\%$ z $360^\circ$.'
      - text: '$45^\circ$'
        feedback: 'To $25\%$ ze $180^\circ$. Pełny kąt ma $360^\circ$.'
      - text: '$100^\circ$'
        feedback: '$25\%$ to ćwiartka koła, a cztery kąty po $100^\circ$ dają $400^\circ$, nie $360^\circ$.'
    explanation: '$0{,}25 \cdot 360^\circ = 90^\circ$ – ćwiartka koła.'
  - question: 'W ankiecie wzięło udział $40$ osób, $12$ z nich wybrało odpowiedź A. Jaki kąt ma wycinek A?'
    options:
      - text: '$108^\circ$'
        correct: true
      - text: '$12^\circ$'
        feedback: 'Liczba osób to nie liczba stopni. Jedna osoba to $360^\circ : 40 = 9^\circ$.'
      - text: '$30^\circ$'
        feedback: 'To $30\%$ – trzeba jeszcze zamienić procent na kąt.'
      - text: '$120^\circ$'
        feedback: '$120^\circ$ to trzecia część koła, a $12$ z $40$ osób to mniej niż jedna trzecia.'
    explanation: '$\frac{12}{40} \cdot 360^\circ = 0{,}3 \cdot 360^\circ = 108^\circ$.'
  - question: 'Wycinek diagramu kołowego ma kąt $72^\circ$. Jaki procent danych przedstawia?'
    options:
      - text: '$20\%$'
        correct: true
      - text: '$72\%$'
        feedback: 'Stopnie to nie procenty. Porównaj $72^\circ$ z $360^\circ$.'
      - text: '$25\%$'
        feedback: '$25\%$ to $90^\circ$.'
      - text: '$7{,}2\%$'
        feedback: 'Stopnie dzielimy przez $360$, a nie przez $10$.'
    explanation: '$\frac{72}{360} = \frac{1}{5} = 20\%$.'
  - question: 'Trzy wycinki diagramu mają $150^\circ$, $90^\circ$ i $80^\circ$. Ile ma czwarty, ostatni wycinek?'
    options:
      - text: '$40^\circ$'
        correct: true
      - text: '$140^\circ$'
        feedback: 'Sprawdź: $150^\circ + 90^\circ + 80^\circ + 140^\circ = 460^\circ$, a nie $360^\circ$.'
      - text: '$320^\circ$'
        feedback: 'To suma trzech znanych wycinków.'
      - text: '$60^\circ$'
        feedback: 'Sprawdź: $150^\circ + 90^\circ + 80^\circ + 60^\circ = 380^\circ$, a nie $360^\circ$.'
    explanation: '$360^\circ - 150^\circ - 90^\circ - 80^\circ = 40^\circ$.'
  - question: 'Które dane najlepiej pokazać na diagramie kołowym?'
    options:
      - text: 'jak klasa podzieliła się, wybierając jedno miejsce wycieczki'
        correct: true
      - text: 'temperatura powietrza w kolejnych dniach tygodnia'
        feedback: 'Zmianę w czasie najlepiej pokazuje wykres liniowy.'
      - text: 'wzrost pięciu koszykarzy'
        feedback: 'Wzrosty nie są częściami jednej całości – lepszy będzie diagram słupkowy.'
      - text: 'odpowiedzi w ankiecie, w której można było zaznaczyć kilka odpowiedzi'
        feedback: 'Procenty takich odpowiedzi nie sumują się do $100\%$ – nie tworzą jednej całości.'
```

## Podsumowanie

- Diagram kołowy pokazuje, jaką częścią całości jest każda kategoria; całe koło to $100\%$ danych i $360^\circ$.
- Kąt środkowy wycinka: $\frac{\text{liczebność}}{\text{suma}} \cdot 360^\circ$, czyli procent z $360^\circ$.
- Wycinki odmierzamy kątomierzem jeden po drugim; suma kątów musi dać $360^\circ$, a po zaokrągleniach sprawdzamy ją szczególnie uważnie.
- Diagram kołowy wybieramy dla części jednej całości, słupkowy – do porównania wielkości, a wykres liniowy – do zmian w czasie.
