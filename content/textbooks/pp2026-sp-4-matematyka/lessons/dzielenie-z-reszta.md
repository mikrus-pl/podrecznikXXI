---
title: Dzielenie z resztą
requirements: ["kl4-6.1.13"]
minutes: 45
status: szkic
goals:
  - wykonasz dzielenie z resztą w pamięci i pisemnie oraz sprawdzisz wynik,
  - wyjaśnisz, dlaczego reszta musi być zawsze mniejsza od dzielnika,
  - poprawnie zinterpretujesz resztę w zadaniach z życia codziennego.
keywords: [dzielenie z resztą, reszta, dzielna, dzielnik, iloraz, sprawdzenie, zadania tekstowe]
---

## Babeczki w pudełkach

Marcel i Tosia upiekli **23 babeczki** na piknik klasowy. Pakują je do pudełek, w których mieszczą się po **4 babeczki**. Ile pełnych pudełek zapełnią i ile babeczek zostanie na talerzu?

```scene
model: matematyka/podzial-i-mieszczenie
title: Pakujemy babeczki
caption: Pakuj przyciskami na rysunku albo suwakiem. Przełącznik „Kończę tutaj” sprawdza, czy można już przerwać pakowanie.
height: 460
params: { znaczenie: mieszczenie }
controls:
  - { id: dzielna, label: Babeczek, type: slider, min: 0, max: 30, value: 23 }
  - { id: dzielnik, label: W pudełku, type: slider, min: 1, max: 10, value: 4 }
  - { id: rozdane, label: Zapakowane, type: slider, min: 0, max: 30, value: 0 }
  - { id: zakoncz, label: Kończę tutaj, type: toggle }
steps:
  - title: 23 babeczki, pudełka po 4
    text: 'Pakujemy babeczki po **4** do pudełka. Pierwsze pudełko jest już pełne.'
    state: { dzielna: 23, dzielnik: 4, rozdane: 4, zakoncz: false }
  - title: Pięć pełnych pudełek
    text: 'Pakujemy dalej: $4, 8, 12, 16, 20$. Do **5 pudełek** weszło $5 \cdot 4 = 20$ babeczek.'
    state: { dzielna: 23, dzielnik: 4, rozdane: 20, zakoncz: false }
    focus: grupy
  - title: Reszta
    text: 'W koszyku zostały **3** babeczki. To za mało na szóste pudełko – to **reszta**: $23 : 4 = 5 \text{ r. } 3$.'
    state: { dzielna: 23, dzielnik: 4, rozdane: 20, zakoncz: false }
    focus: reszta
  - title: Sprawdzenie
    text: '$5 \cdot 4 + 3 = 23$, a reszta $3$ jest mniejsza od $4$. Oba warunki są spełnione.'
    state: { dzielna: 23, dzielnik: 4, rozdane: 20, zakoncz: false }
    focus: sprawdzenie
  - title: Pomysł Szymona
    text: 'Szymon przerwał po 4 pudełkach: $23 : 4 = 4 \text{ r. } 7$? W koszyku jest 7 – **zmieści się jeszcze jedno pudełko!**'
    state: { dzielna: 23, dzielnik: 4, rozdane: 16, zakoncz: true }
  - title: Największa reszta
    text: 'Przy pudełkach po 4 reszta może wynosić tylko $0$, $1$, $2$ albo $3$. Zmieniaj liczbę babeczek suwakiem i sprawdź.'
    state: { dzielna: 23, dzielnik: 4, rozdane: 20, zakoncz: false }
parts:
  - id: koszyk
    name: Koszyk – dzielna
    text: 'Wszystkie babeczki przed pakowaniem. Ich liczba to **dzielna**.'
  - id: grupy
    name: Pudełka
    text: 'Każde pudełko mieści tyle babeczek, ile wynosi **dzielnik**. Liczba pełnych pudełek to **iloraz**.'
  - id: reszta
    name: Reszta
    text: 'Babeczki, które zostały, gdy nie da się już zapełnić pudełka. Reszta jest zawsze **mniejsza od dzielnika**.'
  - id: iloraz
    name: Zapis dzielenia
    text: 'Dzielna : dzielnik = iloraz r. reszta.'
  - id: sprawdzenie
    name: Sprawdzenie
    text: 'Iloraz razy dzielnik plus reszta musi dać dzielną.'
```

```steps
title: Pakujemy 23 babeczki po 4 sztuki
steps:
  - icon: 🧁
    text: 'Zapełniamy pudełka po 4 babeczki: $4, 8, 12, 16, 20$. Do **5 pudełek** weszło $5 \cdot 4 = 20$ babeczek.'
  - text: 'Na talerzu zostały $23 - 20 = \mathbf{3}$ babeczki. Czy z 3 babeczek zapełnimy szóste pudełko po 4 sztuki? Nie, brakuje jednej!'
  - text: 'Zapisujemy to jako **dzielenie z resztą**: $23 : 4 = 5 \text{ r. } 3$. Czytamy: „23 podzielić na 4 równa się 5, reszty 3”.'
  - title: Zapis w postaci równości
    text: 'Możemy zapisać całą sytuację jednym równaniem: $23 = 5 \cdot 4 + 3$. Pięć pełnych pudełek po 4 babeczki plus 3 babeczki na talerzu!'
done: Rozumiem!
```

```callout
kind: definicja
title: Dzielenie z resztą
text: 'Gdy liczba nie dzieli się dokładnie (bez reszty), zapisujemy iloraz i **resztę**: $a : b = c \text{ r. } r$. Oznacza to, że $a = c \cdot b + r$, gdzie $r$ jest liczbą naturalną mniejszą od dzielnika $b$. Gdy reszta wynosi $0$, mówimy, że liczba dzieli się bez reszty.'
```

## Złota zasada: reszta jest ZAWSZE mniejsza od dzielnika!

Szymon twierdzi, że $23 : 4 = 4 \text{ r. } 7$, bo przecież $4 \cdot 4 = 16$, a $16 + 7 = 23$. Niby równość się zgadza – ale czy to poprawne dzielenie z resztą?

**Nie!** Pomyśl o pudełkach z babeczkami: jeśli na talerzu zostało aż **7 babeczek**, to nie skończyło się pakowanie! Z 7 babeczek bez trudu zapakujesz **jeszcze jedno pełne pudełko po 4 sztuki**, a na talerzu zostaną tylko **3** babeczki!

Dopóki reszta jest większa albo równa dzielnikowi, można utworzyć jeszcze co najmniej jedną pełną grupę.

| dzielnik | możliwe reszty z dzielenia | największa możliwa reszta |
|:---:|---|:---:|
| $2$ | $0, 1$ | $1$ |
| $4$ | $0, 1, 2, 3$ | $3$ |
| $5$ | $0, 1, 2, 3, 4$ | $4$ |
| $7$ | $0, 1, 2, 3, 4, 5, 6$ | $6$ |
| $10$ | $0, 1, 2, 3, 4, 5, 6, 7, 8, 9$ | $9$ |

```callout
kind: zapamietaj
title: Podwójna kontrola dzielenia z resztą
text: 'Aby sprawdzić zapis $a : b = c \text{ r. } r$, wykonaj **dwa** sprawdzenia: 1) Czy **reszta jest mniejsza od dzielnika** ($r < b$)? 2) Czy **$c \cdot b + r = a$**? Oba warunki muszą być spełnione!'
```

## Dzielenie pisemne z resztą

Gdy dzielna jest większa, na przykład $137 : 5$, dzielimy dokładnie tak samo jak w dzieleniu pisemnym – tylko na samym dole zamiast zera zostaje liczba mniejsza od dzielnika. To właśnie **reszta**!

```derivation
title: 'Dzielenie pisemne z resztą: $137 : 5$'
steps:
  - label: 'Krok 1 – Dzielimy $13$ dziesiątek przez $5$'
    eq: '13 : 5 = 2 \text{ r. } 3'
    note: 'Bo $2 \cdot 5 = 10$, więc z $13$ zostają $3$ dziesiątki.'
    op: 'Spisujemy kolejną cyfrę ($7$) obok reszty $3$'
    why: 'Trzy dziesiątki i $7$ jedności tworzą razem liczbę $37$, którą podzielimy w następnym kroku.'
  - label: 'Krok 2 – Dzielimy $37$ przez $5$'
    eq: '37 : 5 = 7 \text{ r. } 2'
    note: 'Bo $7 \cdot 5 = 35$, a $37 - 35 = 2$. Nie ma już żadnych cyfr do spisania!'
    op: 'Łączymy cyfry ilorazu ($2$ i $7$) i zapisujemy wynik z resztą'
    why: 'Dwie dziesiątki i $7$ jedności dają iloraz $27$, a na samym dole została reszta $2$.'
  - label: 'Krok 3 – Wynik dzielenia'
    eq: '137 : 5 = 27 \text{ r. } 2'
    op: 'Wykonujemy podwójną kontrolę: $2 < 5$ oraz mnożymy $27 \cdot 5$'
    why: 'Reszta musi być mniejsza od dzielnika, a iloraz razy dzielnik plus reszta musi dać dzielną.'
  - label: 'Krok 4 – Sprawdzenie rachunkiem'
    eq: '27 \cdot 5 + 2 = 135 + 2'
    op: 'Dodajemy resztę $2$'
    why: 'Sprawdzamy, czy wrócimy dokładnie do liczby $137$.'
  - eq: '135 + 2 = 137'
    note: 'Oba warunki są spełnione: $2 < 5$ oraz $137 = 137$!'
result: 'Wynik dzielenia $137 : 5$ to **$27 \text{ r. } 2$**.'
```

## Jedno działanie, trzy różne odpowiedzi!

W zadaniach z życia codziennego samo obliczenie $23 : 4 = 5 \text{ r. } 3$ to dopiero połowa sukcesu. Zawsze przeczytaj uważnie pytanie, żeby zdecydować, **co zrobić z resztą**!

```steps
title: 'Trzy pytania o te same 23 babeczki (23 : 4 = 5 r. 3)'
steps:
  - icon: 📦
    text: '**Pytanie 1**: Ile **pełnych** pudełek po 4 babeczki zapełnią Marcel i Tosia? Odpowiedź: **5 pudełek** (reszty nie liczymy, bo nie tworzy pełnego pudełka).'
  - icon: 🧺
    text: '**Pytanie 2**: Ile pudełek muszą zabrać, żeby zapakować **wszystkie** 23 babeczki na piknik? Odpowiedź: **6 pudełek** (5 pełnych i 1 dodatkowe na pozostałe 3 babeczki – nie zostawią ich luzem!).'
  - icon: 🧁
    text: '**Pytanie 3**: Ile babeczek zostanie poza pełnymi pudełkami? Odpowiedź: **3 babeczki** (szukamy samej reszty!).'
  - title: Wniosek
    text: 'Ta sama reszta może oznaczać: „pomiń mnie”, „dodaj jeszcze jedno opakowanie” albo „to ja jestem odpowiedzią”. Zawsze decyduje sens historii!'
done: Bardzo mądre!
```

## Twoja kolej

```match
title: Połącz dzielenie z jego sprawdzeniem
pairs:
  - { left: '$29 : 4 = 7 \text{ r. } 1$', right: '$7 \cdot 4 + 1 = 29$' }
  - { left: '$47 : 6 = 7 \text{ r. } 5$', right: '$7 \cdot 6 + 5 = 47$' }
  - { left: '$53 : 8 = 6 \text{ r. } 5$', right: '$6 \cdot 8 + 5 = 53$' }
  - { left: '$60 : 7 = 8 \text{ r. } 4$', right: '$8 \cdot 7 + 4 = 60$' }
```

```reveal
title: Zadanie 1 – napraw błąd w reszcie
prompt: 'Ktoś zapisał: $37 : 5 = 6 \text{ r. } 7$. Dlaczego ten zapis jest błędny, choć $6 \cdot 5 + 7 = 37$? Zapisz wynik poprawnie.'
hint: 'Porównaj resztę (7) z dzielnikiem (5). Ile jeszcze piątek mieści się w 7?'
steps:
  - label: 'Krok 1 – Sprawdzamy warunek na resztę'
    text: 'W zapisie $37 : 5 = 6 \text{ r. } 7$ reszta $7$ jest **większa od dzielnika $5$**, więc w reszcie mieści się jeszcze kolejna pełna piątka.'
    op: 'Rozkładamy resztę $7$ na pełną piątkę i nową resztę'
    why: 'Każda pełna piątka wyjęta z reszty powiększa iloraz o $1$.'
  - label: 'Krok 2 – Rozdzielamy resztę $7$'
    eq: '7 = 5 + 2'
    op: 'Dodajemy $1$ do ilorazu ($6 + 1 = 7$), a jako resztę zostawiamy $2$'
    why: 'Nowa reszta $2$ jest już mniejsza od dzielnika $5$.'
  - label: 'Krok 3 – Poprawny zapis'
    eq: '37 : 5 = 7 \text{ r. } 2'
    note: 'Podwójna kontrola: $2 < 5$ oraz $7 \cdot 5 + 2 = 37$.'
result: 'Zapis był błędny, bo $7 > 5$. Poprawny wynik to **$37 : 5 = 7 \text{ r. } 2$**.'
```

```reveal
title: Zadanie 2 – busy na wycieczkę
prompt: 'Na wycieczkę klasową jedzie 58 osób. Każdy bus może zabrać najwyżej 9 pasażerów. Ile busów trzeba zamówić, żeby pojechali wszyscy?'
hint: 'Podziel $58 : 9$. Czy 4 osoby z reszty mogą zostać na przystanku?'
steps:
  - label: 'Krok 1 – Dzielimy liczbę pasażerów przez liczbę miejsc w busie'
    eq: '58 : 9 = 6 \text{ r. } 4'
    note: 'Sprawdzenie: $6 \cdot 9 = 54$, a $54 + 4 = 58$.'
    op: 'Dodajemy $1$ dodatkowy bus dla pozostałych $4$ osób'
    why: 'Sześć pełnych busów zabierze $54$ osoby, a pozostałe $4$ osoby nie mogą zostać na przystanku.'
  - label: 'Krok 2 – Łączna liczba busów'
    eq: '6 + 1 = 7'
result: 'Aby pojechali wszyscy uczestnicy wycieczki, trzeba zamówić **$7$ busów**.'
```

```reveal
title: Zadanie 3 – dzielenie pisemne z resztą
prompt: 'Oblicz pisemnie $259 : 6$ i wykonaj podwójne sprawdzenie wyniku.'
hint: 'Zacznij od 25 dziesiątek: $25 : 6 = 4$ (zostaje 1), potem spisz 9.'
steps:
  - label: 'Krok 1 – Dzielimy $25$ dziesiątek przez $6$'
    eq: '25 : 6 = 4 \text{ r. } 1'
    note: 'Bo $4 \cdot 6 = 24$, więc zostaje $1$ dziesiątka.'
    op: 'Spisujemy cyfrę $9$ obok reszty $1$'
    why: 'Jedna dziesiątka i $9$ jedności tworzą liczbę $19$.'
  - label: 'Krok 2 – Dzielimy $19$ przez $6$'
    eq: '19 : 6 = 3 \text{ r. } 1'
    note: 'Bo $3 \cdot 6 = 18$, a $19 - 18 = 1$.'
    op: 'Zapisujemy wynik i wykonujemy podwójną kontrolę'
    why: 'Sprawdzamy najpierw, czy reszta jest mniejsza od dzielnika ($1 < 6$), a potem sprawdzamy mnożeniem.'
  - label: 'Krok 3 – Wynik dzielenia'
    eq: '259 : 6 = 43 \text{ r. } 1'
    op: 'Mnożymy iloraz przez dzielnik i dodajemy resztę'
    why: 'Iloczyn $43 \cdot 6$ powiększony o resztę $1$ musi dać dzielną $259$.'
  - label: 'Krok 4 – Sprawdzenie rachunkiem'
    eq: '43 \cdot 6 + 1 = 258 + 1'
    op: 'Dodajemy resztę $1$'
    why: 'Wracamy dokładnie do liczby $259$.'
  - eq: '258 + 1 = 259'
    note: 'Oba warunki są spełnione: $1 < 6$ oraz $259 = 259$.'
result: 'Wynik dzielenia pisemnego to **$43 \text{ r. } 1$**.'
```

## Sprawdź się

```quiz
title: Dzielenie z resztą
questions:
  - question: 'Ile wynosi wynik dzielenia $47 : 6$?'
    options:
      - text: '$7 \text{ r. } 5$'
        correct: true
      - text: '$6 \text{ r. } 11$'
        feedback: 'Reszta 11 jest większa od dzielnika 6 – mieści się w niej jeszcze jedna szóstka!'
      - text: '$8 \text{ r. } 1$'
        feedback: 'Sprawdź: $8 \cdot 6 = 48$, to już więcej niż 47.'
      - text: '$7 \text{ r. } 3$'
        feedback: '$7 \cdot 6 + 3 = 45$, brakuje jeszcze 2.'
    explanation: |
      Sprawdzamy oba warunki dzielenia z resztą ($5 < 6$):

      $$
      7 \cdot 6 + 5 = 42 + 5
      $$

      $$
      42 + 5 = 47
      $$
  - question: 'Jaka może być największa możliwa reszta z dzielenia liczby naturalnej przez 8?'
    options:
      - text: '7'
        correct: true
      - text: '8'
        feedback: 'Gdyby zostało 8, zmieściłaby się jeszcze jedna ósemka i reszta wyniosłaby 0.'
      - text: '9'
        feedback: 'Reszta nigdy nie może być większa od dzielnika.'
      - text: '6'
        feedback: 'Reszta 7 też jest mniejsza od 8, np. $15 : 8 = 1 \text{ r. } 7$.'
  - question: 'Który zapis jest BŁĘDNY jako dzielenie z resztą?'
    options:
      - text: '$29 : 4 = 6 \text{ r. } 5$'
        correct: true
      - text: '$29 : 4 = 7 \text{ r. } 1$'
        feedback: 'Ten zapis jest poprawny: $7 \cdot 4 + 1 = 29$ i $1 < 4$.'
      - text: '$30 : 5 = 6 \text{ r. } 0$'
        feedback: 'Reszta 0 jest mniejsza od 5 i $6 \cdot 5 + 0 = 30$.'
      - text: '$3 : 5 = 0 \text{ r. } 3$'
        feedback: 'W trójce piątka mieści się 0 razy i zostaje reszta 3 ($3 < 5$). To poprawny zapis!'
    explanation: 'W zapisie $29 : 4 = 6 \text{ r. } 5$ reszta 5 jest większa od dzielnika 4.'
  - question: 'Jaką liczbę podzielono przez 7, skoro iloraz wyniósł 8, a reszta 4?'
    options:
      - text: '60'
        correct: true
      - text: '56'
        feedback: 'To $8 \cdot 7$ bez dodania reszty 4.'
      - text: '52'
        feedback: 'Resztę dodajemy do iloczynu, a nie odejmujemy.'
      - text: '35'
    explanation: |
      Mnożymy iloraz przez dzielnik i dodajemy resztę:

      $$
      8 \cdot 7 + 4 = 56 + 4
      $$

      $$
      56 + 4 = 60
      $$
  - question: 'Tosia ma 35 metrów tasiemki i tnie ją na kawałki po 4 metry. Ile pełnych czterometrowych kawałków otrzyma?'
    options:
      - text: '8 kawałków'
        correct: true
      - text: '9 kawałków'
        feedback: '$35 : 4 = 8 \text{ r. } 3$. Z pozostałych 3 metrów nie powstanie pełny czterometrowy kawałek!'
      - text: '3 kawałki'
        feedback: '3 metry to reszta, która zostanie – a nie liczba pełnych kawałków.'
      - text: '7 kawałków'
```

## Podsumowanie

- Zapis $a : b = c \text{ r. } r$ oznacza, że $a = c \cdot b + r$.
- **Reszta jest zawsze mniejsza od dzielnika** ($r < b$). Jeśli została liczba większa lub równa dzielnikowi, można utworzyć jeszcze kolejną pełną grupę.
- Dzielenie z resztą sprawdzamy podwójnie: $r < b$ oraz $c \cdot b + r = a$.
- W zadaniach z życia codziennego sens historii decyduje o tym, czy resztę pomijamy (pełne paczki), czy zaokrąglamy wynik w górę (np. liczba busów dla wszystkich pasażerów).
