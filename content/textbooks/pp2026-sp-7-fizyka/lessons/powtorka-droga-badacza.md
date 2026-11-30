---
title: "Powtórka: droga badacza"
requirements: ["1.1", "1.2", "1.5", "1.6", "1.7"]
minutes: 45
status: szkic
goals:
  - uporządkujesz etapy badania naukowego,
  - zaplanujesz i przeprowadzisz nowe badanie w laboratorium,
  - 'powtórzysz pojęcia: hipoteza, zakres, działka elementarna, średnia, niepewność.'
keywords: [powtórka, droga badacza, hipoteza, pomiar, niepewność, notatka]
---

## Droga badacza w pigułce

Przez kilka lekcji badaliśmy spadanie, wahadło, menzurkę i herbatę. Za każdym razem szliśmy tą samą drogą. Ułóż jej etapy we właściwej kolejności.

```order
task: Ułóż etapy badania w kolejności.
items:
  - obserwacja zjawiska
  - pytanie badawcze
  - hipoteza i przewidywanie
  - plan doświadczenia (co zmieniam, co mierzę, co zostawiam bez zmian)
  - pomiary i tabela wyników
  - wniosek – odpowiedź na pytanie
  - dyskusja wyników i źródeł niedokładności
```

```match
title: Połącz pojęcie z jego opisem
pairs:
  - { left: hipoteza, right: 'przypuszczenie, które można sprawdzić doświadczeniem' }
  - { left: zakres przyrządu, right: 'największa wartość, jaką przyrząd zmierzy' }
  - { left: działka elementarna, right: wartość najmniejszego odstępu na podziałce }
  - { left: średnia, right: suma wyników podzielona przez ich liczbę }
  - { left: okres wahadła, right: czas jednego pełnego wahnięcia }
  - { left: menisk, right: wklęsła powierzchnia wody w wąskim naczyniu }
```

## Nowe badanie: czy wyżej znaczy dłużej?

Czas na samodzielne badanie w laboratorium spadania. **Pytanie badawcze:** jak czas spadania stalowej kulki zależy od wysokości?

Zanim zaczniesz, zapisz w zeszycie:

1. **hipotezę** – np. „Z dwa razy większej wysokości kulka spada dwa razy dłużej”,
2. co **zmieniasz**, co **mierzysz**, a co zostawiasz **bez zmian**,
3. pustą **tabelę** z nagłówkami i jednostkami.

```scene
model: fizyka/spadanie
title: Czy wyżej znaczy dłużej?
caption: Zmieniaj tylko wysokość. Zapisuj czas spadania w tabeli dla 0,5 m, 1 m, 1,5 m i 2 m.
height: 520
start: explore
params: { lewe: stal, prawe: stal, tempo: 0.25 }
controls:
  - { id: wysokosc, label: Wysokość, type: slider, min: 0.5, max: 2, step: 0.25, value: 0.5, unit: m }
  - { id: powietrze, label: Powietrze w rurach, type: toggle, value: true }
  - { id: slady, label: "Ślady co 0,1 s", type: toggle, value: true }
parts:
  - id: miarka
    name: Miarka
    text: Żółta kreska pokazuje wysokość, z której puszczamy kulki. Zmieniasz ją suwakiem.
  - id: zaczep
    name: Zaczepy
    text: Puszczają obie kulki w tej samej chwili. W obu rurach są takie same stalowe kulki – dwa pomiary naraz.
  - id: cialo-lewe
    name: Stalowa kulka
    text: Ma masę 33 g. Przez całe badanie używamy tej samej kulki – to warunek stały.
```

```reveal
title: Sprawdź swoje wyniki i wniosek
prompt: Jakie czasy spadania udało Ci się odczytać? Czy hipoteza „dwa razy wyżej – dwa razy dłużej” się potwierdziła?
hint: Porównaj czas dla 0,5 m i dla 2 m. Wysokość wzrosła 4 razy. Ile razy wzrósł czas?
answer: 'Wyniki: 0,5 m – 0,32 s; 1 m – 0,45 s; 1,5 m – 0,55 s; 2 m – 0,64 s. Im większa wysokość, tym dłużej kulka spada, ale **nie** proporcjonalnie: z 4 razy większej wysokości kulka spada tylko 2 razy dłużej. Hipoteza się nie potwierdziła – i to ciekawe odkrycie! Kulka coraz bardziej się rozpędza, więc dalszą część drogi pokonuje szybciej. Wyjaśnimy to w klasie VIII.'
```

## Zadania

```reveal
title: Zadanie 1 – zaplanuj badanie
prompt: 'Zosia zauważyła, że piłka odbija się wyżej na płytkach niż na dywanie. Zaplanuj badanie: pytanie badawcze, hipoteza, co zmieniasz, co mierzysz, co zostawiasz bez zmian, jakie przyrządy są potrzebne.'
hint: Zmieniasz rodzaj podłoża. Co jeszcze może wpływać na wysokość odbicia?
answer: '**Pytanie:** czy wysokość odbicia piłki zależy od rodzaju podłoża? **Hipoteza:** na twardym podłożu piłka odbija się wyżej. **Zmieniasz:** podłoże (płytki, dywan, trawa). **Mierzysz:** wysokość pierwszego odbicia (taśmą mierniczą przyklejoną do ściany; najlepiej nagrać film telefonem). **Bez zmian:** ta sama piłka, ta sama wysokość puszczenia (np. 1 m), puszczanie bez popychania. Dla każdego podłoża wykonaj 5 pomiarów i policz średnią.'
```

```reveal
title: Zadanie 2 – działka elementarna
prompt: 'Na siłomierzu między liczbami 1 N i 2 N jest 10 odstępów. Ile wynosi działka elementarna? Zakres siłomierza to 5 N. Czy można nim zmierzyć siłę 8 N?'
steps:
  - label: 'Krok 1 – Różnica między sąsiednimi opisanymi kreskami'
    eq: '2\ \text{N} - 1\ \text{N} = 1\ \text{N}'
    op: 'Dzielimy tę różnicę przez liczbę odstępów ($10$)'
    why: 'Między kreskami $1\ \text{N}$ i $2\ \text{N}$ znajduje się $10$ jednakowych odstępów – każdy z nich to jedna działka elementarna.'
  - label: 'Krok 2 – Wartość działki elementarnej'
    eq: '1\ \text{N} : 10 = 0{,}1\ \text{N}'
    note: 'Porównanie z zakresem: siła $8\ \text{N}$ przekracza zakres siłomierza ($5\ \text{N}$), więc można by uszkodzić jego sprężynę.'
result: 'Działka elementarna wynosi **$0{,}1\ \text{N}$**. Siły **$8\ \text{N}$** zmierzyć tym siłomierzem nie można, bo przekracza jego zakres ($5\ \text{N}$).'
```

```reveal
title: Zadanie 3 – seria pomiarów
prompt: 'Czas 10 wahnięć wahadła zmierzono 4 razy: 14,1 s; 14,4 s; 14,2 s; 14,3 s. Oblicz średni czas 10 wahnięć i okres wahadła. Oszacuj niepewność czasu 10 wahnięć.'
hint: Najpierw średnia z czterech wyników, potem podziel ją przez 10.
steps:
  - label: 'Krok 1 – Suma czterech pomiarów czasu $10$ wahnięć'
    eq: '14{,}1\ \text{s} + 14{,}4\ \text{s} + 14{,}2\ \text{s} + 14{,}3\ \text{s} = 57{,}0\ \text{s}'
    op: 'Dzielimy sumę przez liczbę pomiarów ($4$)'
    why: 'Średnia arytmetyczna z serii czterech pomiarów zmniejsza wpływ przypadkowych pomyłek stopera.'
  - label: 'Krok 2 – Średni czas $10$ wahnięć'
    eq: 't = 57{,}0\ \text{s} : 4 = 14{,}25\ \text{s}'
    op: 'Dzielimy średni czas przez $10$, aby uzyskać okres jednego wahnięcia'
    why: 'Zmierzyliśmy czas $10$ pełnych wahnięć naraz, więc jedno wahnięcie trwa dziesięć razy krócej.'
  - label: 'Krok 3 – Okres wahadła'
    eq: 'T = 14{,}25\ \text{s} : 10 \approx 1{,}43\ \text{s}'
    note: 'Dokładny iloraz wynosi $1{,}425\ \text{s}$, po zaokrągleniu do setnych sekundy to $1{,}43\ \text{s}$.'
    op: 'Obliczamy rozrzut wyników czasu $10$ wahnięć'
    why: 'Odejmujemy najmniejszy wynik ($14{,}1\ \text{s}$) od największego ($14{,}4\ \text{s}$), żeby oszacować niepewność.'
  - label: 'Krok 4 – Rozrzut wyników'
    eq: '14{,}4\ \text{s} - 14{,}1\ \text{s} = 0{,}3\ \text{s}'
    op: 'Dzielimy rozrzut przez $2$'
    why: 'Niepewność pomiaru szacujemy jako połowę rozrzutu całej serii.'
  - label: 'Krok 5 – Niepewność czasu $10$ wahnięć'
    eq: '0{,}3\ \text{s} : 2 = 0{,}15\ \text{s}'
    note: 'Niepewność okresu jest dziesięć razy mniejsza: $0{,}15\ \text{s} : 10 = 0{,}015\ \text{s}$ (czyli ok. $0{,}02\ \text{s}$).'
result: 'Średni czas $10$ wahnięć wynosi **$14{,}25\ \text{s}$** z niepewnością **$0{,}15\ \text{s}$**, a okres wahadła to ok. **$1{,}43\ \text{s}$** (niepewność ok. **$0{,}02\ \text{s}$**).'
```

```reveal
title: Zadanie 4 – oceń notatkę
prompt: 'Wniosek w notatce Tymka brzmi: „Wyniki: 82 °C, 75 °C, 69 °C”. Co jest nie tak? Popraw wniosek, jeśli pytanie badawcze brzmiało: „Czy herbata stygnie wolniej z upływem czasu?”.'
answer: 'Tymek przepisał wyniki zamiast odpowiedzieć na pytanie. Poprawny wniosek: „Tak, herbata stygnie coraz wolniej. W pierwszych 4 minutach jej temperatura spadła o 8 °C (z 90 °C do 82 °C), a między 8. a 12. minutą – tylko o 6 °C (z 75 °C do 69 °C)”.'
```

## Fiszki

```flashcards
title: Słowniczek badacza
cards:
  - { front: obserwacja, back: 'uważne oglądanie zjawiska i opisanie, co się dzieje – bez zgadywania przyczyn' }
  - { front: pytanie badawcze, back: 'pytanie, na które odpowie doświadczenie, np. „Od czego zależy…?”' }
  - { front: hipoteza, back: 'przypuszczalna odpowiedź na pytanie badawcze, którą da się sprawdzić' }
  - { front: zmienna niezależna, back: 'to, co w doświadczeniu celowo zmieniasz' }
  - { front: zmienna zależna, back: 'to, co mierzysz, żeby zobaczyć skutek zmiany' }
  - { front: działka elementarna, back: wartość najmniejszego odstępu na podziałce przyrządu }
  - { front: błąd paralaksy, back: 'błędny odczyt, gdy patrzysz na podziałkę z ukosa' }
  - { front: niepewność pomiaru, back: 'o ile może się mylić wynik; szacujemy ją np. jako połowę rozrzutu wyników' }
```

## Sprawdź się

```quiz
title: Sprawdź się – powtórka
questions:
  - question: Które zdanie jest hipotezą?
    options:
      - text: Mocniej napompowana piłka odbija się wyżej.
        correct: true
      - text: Piłka odbiła się na wysokość 62 cm.
        feedback: To wynik pomiaru.
      - text: Od czego zależy wysokość odbicia piłki?
        feedback: To pytanie badawcze.
  - question: W próżni z tej samej wysokości puszczono piórko i jabłko. Co się stanie?
    options:
      - text: spadną w tej samej chwili
        correct: true
      - text: jabłko spadnie pierwsze
        feedback: Tak byłoby w powietrzu. W próżni nie ma oporu powietrza.
      - text: piórko spadnie pierwsze
  - question: Okres wahadła zależy od…
    options:
      - text: długości wahadła
        correct: true
      - text: masy ciężarka
        feedback: Doświadczenie pokazało, że masa nie zmienia okresu.
      - text: koloru nici
  - question: Wodę w menzurce odczytujemy…
    options:
      - text: przy dolnym brzegu menisku, z oczami na jego wysokości
        correct: true
      - text: patrząc z góry
      - text: przy górnym brzegu menisku
  - question: Wyniki pomiarów to 3,2 s; 3,4 s; 3,0 s. Jaka jest średnia?
    options:
      - text: 3,2 s
        correct: true
      - text: 9,6 s
        feedback: To suma – podziel ją przez 3.
      - text: 3,4 s
    explanation: |
      Najpierw dodajemy wszystkie trzy wyniki:

      $$
      3{,}2\ \text{s} + 3{,}4\ \text{s} + 3{,}0\ \text{s} = 9{,}6\ \text{s}
      $$

      Następnie dzielimy sumę przez liczbę pomiarów ($3$):

      $$
      9{,}6\ \text{s} : 3 = 3{,}2\ \text{s}
      $$
  - question: Zaznacz wszystkie części notatki z doświadczenia.
    multiple: true
    options:
      - text: pytanie badawcze
        correct: true
      - text: hipoteza
        correct: true
      - text: wyniki w tabeli
        correct: true
      - text: wnioski
        correct: true
      - text: ulubiony kolor osoby badającej
```

## Podsumowanie

- Droga badacza: **obserwacja → pytanie → hipoteza → plan → pomiary → wniosek → dyskusja**.
- W doświadczeniu zmieniamy **jedną rzecz naraz**.
- Przed pomiarem sprawdzamy **zakres** i **działkę elementarną** przyrządu.
- Mierzymy **wiele razy**, liczymy **średnią** i szacujemy **niepewność**.
- Wszystko zapisujemy w **notatce** – tak, żeby ktoś inny mógł powtórzyć nasze badanie.
