---
title: Dzielenie jako podział i jako mieszczenie
requirements: ["kl4-6.1.11"]
minutes: 45
status: szkic
goals:
  - odróżnisz dzielenie jako podział na równe części od dzielenia jako mieszczenie,
  - nazwiesz dzielną, dzielnik i iloraz oraz sprawdzisz dzielenie za pomocą mnożenia,
  - wyjaśnisz, dlaczego nie można dzielić przez zero.
keywords: [dzielenie, podział, mieszczenie, dzielna, dzielnik, iloraz, dzielenie przez zero]
---

## Dwie historie o dwudziestu truskawkach

Na stole stoją dwa koszyki. W obu jest po **20 truskawek**. Lena i Antek robią z nimi coś zupełnie innego, ale oboje zapiszą w zeszycie to samo działanie: $20 : 4 = 5$. Sprawdź, dlaczego!

```steps
title: 'Dwa różne znaczenia działania 20 : 4'
steps:
  - icon: 🍓
    text: '**Historia Leny (podział)**: Lena ma 20 truskawek i **4 puste talerze**. Rozkłada truskawki sprawiedliwie na talerze, po jednej na każdy, aż koszyk jest pusty.'
  - text: 'Pytanie Leny brzmi: **Ile truskawek leży na każdym talerzu?** Odpowiedź: po **5 truskawek**. Znamy liczbę grup (4), szukamy wielkości jednej grupy.'
  - icon: 📦
    text: '**Historia Antka (mieszczenie)**: Antek ma 20 truskawek i chce zapakować je do małych pudełek po **4 truskawki w każdym**.'
  - text: 'Pytanie Antka brzmi: **Ile takich pudełek zapełni?** Odpowiedź: **5 pudełek**. Znamy wielkość jednej grupy (4), szukamy liczby grup.'
  - title: Skąd ten sam wynik?
    text: 'W obu historiach z 20 truskawek powstaje prostokąt $4 \times 5$: albo 4 talerze po 5 sztuk, albo 5 pudełek po 4 sztuki. Oba pytania pytają o liczbę, która pomnożona przez 4 daje 20!'
done: Widzę różnicę!
```

Porównaj oba spojrzenia w tabeli:

| | Dzielenie jako podział | Dzielenie jako mieszczenie |
|---|---|---|
| Co znamy? | całość ($20$) i **liczbę grup** ($4$ talerze) | całość ($20$) i **wielkość grupy** (po $4$ sztuki) |
| Czego szukamy? | ile sztuk w **jednej grupie** | **ile grup** się zmieści |
| Przykładowe pytanie | Po ile dostanie każda z 4 osób? | Ile czwórek mieści się w 20? |
| Działanie i wynik | $20 : 4 = 5$ (truskawek na talerz) | $20 : 4 = 5$ (pudełek) |

```callout
kind: definicja
title: Dzielna, dzielnik, iloraz
text: 'W zapisie $20 : 4 = 5$ liczba **$20$** to **dzielna** (całość, którą dzielimy), **$4$** to **dzielnik** (liczba, przez którą dzielimy), a wynik **$5$** to **iloraz**.'
```

## Mnożenie i dzielenie to bliźnięta

Dzielenie to działanie odwrotne do mnożenia – „cofamy” mnożenie. Jeśli wiesz, że w prostokącie $6 \cdot 7$ są **42** pola, to od razu znasz dwa dzielenia:

$$
6 \cdot 7 = 42 \quad \Longrightarrow \quad 42 : 6 = 7 \quad \text{oraz} \quad 42 : 7 = 6
$$

Z jednej równości z mnożeniem powstaje cała **rodzina działań**. Dlatego dzielenie zawsze można sprawdzić mnożeniem: czy $56 : 8 = 7$? Sprawdź: $7 \cdot 8 = 56$. Zgadza się!

```callout
kind: wskazowka
title: Jak sprawdzić wynik dzielenia?
text: 'Pomnóż **iloraz przez dzielnik**. Jeśli wyjdzie **dzielna**, obliczenie jest poprawne. Na przykład $63 : 9 = 7$, bo $7 \cdot 9 = 63$.'
```

## Dzielenie z udziałem zera i wielki zakaz

Nina pyta: co się dzieje, gdy w dzieleniu pojawia się **zero**? Sprawdźmy oba przypadki – najpierw zero na początku, potem zero na końcu.

```steps
title: Zero w dzielnej, a zero w dzielniku
steps:
  - icon: 🍎
    text: '**Zero w dzielnej**, np. $0 : 5$. Masz 0 jabłek i dzielisz je między 5 osób. Każda osoba dostanie **0 jabłek**. Sprawdź mnożeniem: $0 \cdot 5 = 0$. Wszystko działa!'
  - icon: 🚫
    text: '**Zero w dzielniku**, np. $12 : 0$. Szukamy liczby, która pomnożona przez $0$ da $12$: $\square \cdot 0 = 12$.'
  - text: 'Ale każda liczba pomnożona przez $0$ daje $0$, nigdy $12$! Żadna liczba nie pasuje do okienka.'
  - text: 'A co z $0 : 0$? Szukamy liczby, dla której $\square \cdot 0 = 0$. Tu pasuje każda liczba (1, 7, 1000…), więc nie ma jednego wyniku.'
  - title: Wniosek
    text: 'Zero można dzielić przez każdą liczbę różną od zera ($0 : 5 = 0$), ale **przez zero nie dzielimy nigdy**!'
done: Zapamiętam!
```

```callout
kind: uwaga
title: Pamiętaj o zerze i jedynce
text: 'Dla każdej liczby $a$ różnej od zera: $a : 1 = a$, $a : a = 1$ oraz $0 : a = 0$. Zapisy typu $12 : 0$ lub $0 : 0$ **nie mają sensu** – w matematyce zakazujemy dzielenia przez zero.'
```

## Twoja kolej

```match
title: Podział czy mieszczenie? Połącz historię z typem dzielenia
pairs:
  - { left: '24 cukierki dzielimy po równo między 6 dzieci', right: 'podział na równe części' }
  - { left: '24 cukierki pakujemy w torebki po 6 sztuk', right: 'mieszczenie (grupowanie)' }
  - { left: '30 m sznurka tniemy na kawałki po 5 m', right: 'mieszczenie (ile kawałków?)' }
  - { left: '30 m sznurka tniemy na 5 równych części', right: 'podział (jaka długość części?)' }
```

```reveal
title: Zadanie 1 – układamy dwie historyjki
prompt: 'Dla działania $36 : 9 = 4$ ułóż jedną krótką historyjkę o podziale na równe części i drugą o mieszczeniu.'
hint: 'W pierwszej 9 to liczba osób albo pudełek. W drugiej 9 to liczba przedmiotów w jednej paczce.'
answer: 'Przykładowe rozwiązania: **Podział** – 36 naklejek rozdajemy sprawiedliwie między 9 dzieci; każda osoba dostanie po 4 naklejki. **Mieszczenie** – 36 naklejek wklejamy do albumu po 9 na jednej stronie; zapełnimy 4 strony.'
```

```reveal
title: Zadanie 2 – znajdź ukrytą liczbę
prompt: 'Jaką liczbę trzeba wpisać w okienko? a) $\square : 7 = 8$, b) $54 : \square = 6$, c) $0 : 19 = \square$.'
hint: 'Użyj związku z mnożeniem: dzielna to iloraz razy dzielnik.'
answer: 'a) $8 \cdot 7 = \mathbf{56}$, bo $56 : 7 = 8$. b) Szukamy liczby, która razy 6 daje 54: $54 : 6 = \mathbf{9}$. c) $0 : 19 = \mathbf{0}$, bo $0 \cdot 19 = 0$.'
```

## Sprawdź się

```quiz
title: Podział i mieszczenie
questions:
  - question: 'Antek ma 32 książki i ustawia je na półkach po 8 książek na każdej. Ile półek zajmie? Jaki to rodzaj dzielenia?'
    options:
      - text: '4 półki – to dzielenie jako mieszczenie'
        correct: true
      - text: '4 półki – to dzielenie jako podział na równe części'
        feedback: 'Znamy wielkość jednej grupy (po 8 książek), a szukamy liczby grup (półek) – to mieszczenie.'
      - text: '24 półki – to odejmowanie'
        feedback: 'Tu układamy książki w równe grupy po 8, więc dzielimy $32 : 8$.'
      - text: '8 półek – to dzielenie jako podział'
  - question: 'W działaniu $45 : 5 = 9$ jak nazywa się liczba $45$?'
    options:
      - text: dzielna
        correct: true
      - text: dzielnik
        feedback: 'Dzielnik to liczba, przez którą dzielimy – tutaj 5.'
      - text: iloraz
        feedback: 'Iloraz to wynik dzielenia – tutaj 9.'
      - text: czynnik
        feedback: 'Czynniki występują w mnożeniu.'
  - question: 'Które dzielenie sprawdza się równością $6 \cdot 9 = 54$?'
    multiple: true
    options:
      - text: '$54 : 6 = 9$'
        correct: true
      - text: '$54 : 9 = 6$'
        correct: true
      - text: '$9 : 6 = 54$'
        feedback: 'Dzielna musi być największą liczbą z tej trójki, czyli 54.'
      - text: '$54 : 54 = 9$'
  - question: 'Które z poniższych działań NIE ma sensu w matematyce?'
    options:
      - text: '$15 : 0$'
        correct: true
      - text: '$0 : 15$'
        feedback: 'Zero podzielone przez 15 to 0 – to działanie jest zupełnie poprawne!'
      - text: '$15 : 15$'
        feedback: '$15 : 15 = 1$.'
      - text: '$15 : 1$'
        feedback: '$15 : 1 = 15$.'
    explanation: 'Nie istnieje żadna liczba, która pomnożona przez 0 daje 15, dlatego nie dzielimy przez 0.'
  - question: 'Ile wynosi wynik działania $0 : 37 + 14 : 14$?'
    options:
      - text: '1'
        correct: true
      - text: '0'
        feedback: 'Policz drugi składnik: $14 : 14 = 1$, a $0 + 1 = 1$.'
      - text: '14'
        feedback: '$14 : 14$ to 1, a nie 14.'
      - text: 'Nie można policzyć, bo pojawia się zero.'
        feedback: 'Zero stoi w dzielnej ($0 : 37 = 0$), a zakaz dotyczy tylko zera w dzielniku.'
```

## Podsumowanie

- To samo dzielenie $a : b$ opisuje dwie różne sytuacje: **podział** na $b$ równych części (szukamy wielkości części) oraz **mieszczenie** grup po $b$ sztuk (szukamy liczby grup).
- W zapisie $a : b = c$ mamy **dzielną** ($a$), **dzielnik** ($b$) i **iloraz** ($c$).
- Dzielenie sprawdzamy mnożeniem: $c \cdot b = a$.
- $0 : a = 0$ (dla $a \ne 0$), $a : 1 = a$, $a : a = 1$, ale **przez zero nigdy nie dzielimy**.
