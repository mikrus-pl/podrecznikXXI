---
title: Mnożenie pisemne przez liczbę jednocyfrową
requirements: ["kl4-6.1.10"]
minutes: 45
status: szkic
goals:
  - zobaczysz, jak mnożenie pisemne w słupku wynika z rozdzielności mnożenia,
  - pomnożysz pisemnie liczby wielocyfrowe przez liczbę jednocyfrową z przeniesieniami,
  - unikniesz błędów z zerem w środku czynnika i sprawdzisz wynik przez szacowanie.
keywords: [mnożenie pisemne, słupek, przeniesienie, rzędy, zero w czynniku, szacowanie]
---

## Zestawy do robotyki

Zuza i Mikołaj zamawiają dla koła informatycznego **4 zestawy** klocków do budowy robotów. Każdy zestaw kosztuje **237 zł**. Ile zapłacą za całe zamówienie?

Zanim policzymy dokładnie, **oszacujmy** wynik: $237$ leży między $200$ a $300$, bliżej $240$. Skoro $240 \cdot 4 = 960$, to dokładna cena powinna wynosić trochę mniej niż $960$ zł.

## Od rozdzielności do słupka

Wiesz już, jak policzyć $237 \cdot 4$ za pomocą rozdzielności – mnożąc osobno jedności, dziesiątki i setki:

$$
237 \cdot 4 = 7 \cdot 4 + 30 \cdot 4 + 200 \cdot 4 = 28 + 120 + 800 = 948
$$

Mnożenie pisemne w słupku robi **dokładnie to samo**, tylko znacznie krócej – wszystko zapisujemy w kolumnach rzędów od prawej do lewej, a nadwyżki przenosimy do sąsiedniej kolumny.

```scene
model: matematyka/prostokat-mnozenia
title: Pokoje i słupek
caption: 'Prostokąt 4 na 237 pocięty na setki, dziesiątki i jedności (rysunek nie w skali). Każdy pokój to jedna kolumna słupka: liczymy od jedności.'
height: 440
params: { tryb: pokoje }
controls:
  - id: dzialanie
    label: Działanie
    type: choice
    options: [{ value: '237*4', label: '237 · 4' }, { value: '406*7', label: '406 · 7' }, { value: '185*3', label: '185 · 3' }]
  - { id: etap, label: Etap, type: slider, min: 0, max: 5, value: 0 }
steps:
  - title: Prostokąt 4 na 237
    text: 'Zamówienie to **4 zestawy po 237 zł**. Rysujemy je jak prostokąt: 4 rzędy po 237.'
    state: { dzialanie: '237*4', etap: 0 }
  - title: Tniemy według rzędów
    text: 'Rozcinamy $237 = 200 + 30 + 7$. Powstają trzy pokoje: setki, dziesiątki i jedności.'
    state: { dzialanie: '237*4', etap: 1 }
  - title: Jedności
    text: 'Najmniejszy pokój: $7 \cdot 4 = 28$. W słupku piszemy **8**, a **2** dziesiątki wędrują nad kolumnę dziesiątek.'
    state: { dzialanie: '237*4', etap: 2 }
  - title: Dziesiątki
    text: 'Pokój dziesiątek: $30 \cdot 4 = 120$, czyli 12 dziesiątek. Z przeniesieniem: $3 \cdot 4 + 2 = 14$. Piszemy **4**, **1** przenosimy.'
    state: { dzialanie: '237*4', etap: 3 }
  - title: Setki
    text: 'Pokój setek: $200 \cdot 4 = 800$. W słupku: $2 \cdot 4 + 1 = 9$ setek.'
    state: { dzialanie: '237*4', etap: 4 }
  - title: Trzy pokoje = jeden słupek
    text: 'Dodajemy pokoje od jedności: $28 + 120 + 800 = 948$ – to ten sam wynik, który powstał w słupku.'
    state: { dzialanie: '237*4', etap: 5 }
    focus: pokoj
  - title: Zero w środku
    text: 'W $406 \cdot 7$ pokój dziesiątek jest pusty: $0 \cdot 7 = 0$. Ale przeniesione **4** trzeba w tej kolumnie zapisać! Przesuwaj suwak **Etap**.'
    state: { dzialanie: '406*7', etap: 3 }
parts:
  - id: pokoj
    name: Pokoje
    text: 'Każdy pokój to jedna część pierwszego czynnika razy drugi czynnik. Rysunek nie zachowuje proporcji.'
  - id: ciecie
    name: Linie cięcia
    text: 'Dzielą pierwszy czynnik na setki, dziesiątki i jedności – tak jak kolumny słupka.'
  - id: slupek
    name: Słupek
    text: 'Mnożenie pisemne: od prawej, kolumna po kolumnie. Małe cyfry na górze to **przeniesienia**.'
  - id: iloczyn
    name: Rachunek
    text: 'Co dzieje się w bieżącej kolumnie: najpierw mnożymy, potem dodajemy przeniesienie.'
```

```steps
title: Mnożymy pisemnie 237 · 4 krok po kroku
steps:
  - icon: ✍️
    text: 'Zapisz większą liczbę na górze, a liczbę jednocyfrową pod jej cyfrą **jedności**. Pod spodem narysuj poziomą kreskę.'
  - text: '**Jedności**: $7 \cdot 4 = 28$. To **2 dziesiątki** i **8 jedności**. Pod kreską w kolumnie jedności zapisz **8**, a **2** napisz małą cyfrą nad kolumną dziesiątek (przeniesienie).'
  - text: '**Dziesiątki**: najpierw pomnóż $3 \cdot 4 = 12$, a potem dodaj przeniesione $2$: $12 + 2 = 14$ dziesiątek. Pod kreską zapisz **4**, a **1** przenieś nad setki.'
  - text: '**Setki**: najpierw pomnóż $2 \cdot 4 = 8$, a potem dodaj przeniesione $1$: $8 + 1 = 9$ setek. Pod kreską zapisz **9**.'
  - title: Wynik i kontrola
    text: '$237 \cdot 4 = \mathbf{948}$. Nasze szacowanie dawało około $960$ zł – wynik świetnie pasuje!'
done: Rozumiem słupek!
```

Spójrz na gotowy zapis w kolumnach:

| | setki | dziesiątki | jedności | komentarz |
|---|:---:|:---:|:---:|---|
| przeniesienia | +1 | +2 | | zapisujemy małą cyfrą nad rzędem |
| pierwszy czynnik | 2 | 3 | 7 | |
| drugi czynnik | | | $\cdot\; 4$ | pod cyfrą jedności |
| **iloczyn** | **9** | **4** | **8** | czytamy: **948** |

```callout
kind: wskazowka
title: Złota kolejność przy przeniesieniu
text: 'W każdej kolumnie **najpierw mnóż**, a **dopiero potem dodawaj** przeniesioną liczbę! W przykładzie $237 \cdot 4$ w kolumnie dziesiątek liczymy $3 \cdot 4 + 2 = 14$, a NIE $(3 + 2) \cdot 4 = 20$.'
```

## Dwie pułapki: zero w środku i zera na końcu

Jak poradzić sobie z zerem w pierwszym czynniku? Zobacz dwa przykłady.

```steps
title: 'Zero w środku: 406 · 7'
steps:
  - text: '**Jedności**: $6 \cdot 7 = 42$. Pod kreską piszemy **2**, a **4** przenosimy nad kolumnę dziesiątek.'
  - icon: ⚠️
    text: '**Dziesiątki**: $0 \cdot 7 = 0$, a teraz dodajemy przeniesione $4$: $0 + 4 = \mathbf{4}$. Zapisujemy **4** pod kolumną dziesiątek – nie wolno pominąć tej kolumny!'
  - text: '**Setki**: $4 \cdot 7 = 28$. Zapisujemy **28** na początku wyniku.'
  - title: Wynik
    text: '$406 \cdot 7 = \mathbf{2842}$. Szacowanie: $400 \cdot 7 = 2800$, wynik jest bardzo blisko!'
done: Uważam na zero!
```

A gdy liczba ma **zera na końcu**, na przykład $3400 \cdot 6$? Nie mnóż zer w słupku! Zapisz cyfrę $6$ pod ostatnią niezerową cyfrą ($4$), pomnóż $34 \cdot 6 = 204$, a na końcu dopisz oba zera:

$$
3400 \cdot 6 = 20\ 400
$$

```callout
kind: uwaga
title: Zawsze szacuj przed albo po obliczeniu
text: 'Krótkie szacowanie w głowie chroni przed grubą pomyłką. Jeśli dla $406 \cdot 7$ wyszłoby komuś $282$ (przez pominięcie zera), szacowanie $400 \cdot 7 = 2800$ w sekundę alarmuje, że brakuje jednej cyfry!'
```

## Twoja kolej

```order
title: Kolejność w słupku
task: 'Ułóż w odpowiedniej kolejności kroki mnożenia pisemnego $185 \cdot 3$.'
items:
  - 'Zapisz 3 pod cyfrą jedności liczby 185.'
  - 'Pomnóż jedności: 5 · 3 = 15 (wpisz 5, przenieś 1 nad dziesiątki).'
  - 'Pomnóż dziesiątki i dodaj przeniesienie: 8 · 3 + 1 = 25 (wpisz 5, przenieś 2 nad setki).'
  - 'Pomnóż setki i dodaj przeniesienie: 1 · 3 + 2 = 5 (wpisz 5). Wynik: 555.'
```

```reveal
title: Zadanie 1 – słupek bez tajemnic
prompt: 'Najpierw oszacuj, a potem oblicz pisemnie: $358 \cdot 6$.'
hint: 'Oszacuj: $360 \cdot 6$ lub $350 \cdot 6$. W słupku zaczynaj od $8 \cdot 6 = 48$.'
answer: 'Szacowanie: $350 \cdot 6 = 2100$. W słupku: $8 \cdot 6 = 48$ (8, przenosimy 4), $5 \cdot 6 + 4 = 34$ (4, przenosimy 3), $3 \cdot 6 + 3 = 21$. Wynik: **$2148$**.'
```

```reveal
title: Zadanie 2 – liczba czterocyfrowa z zerem
prompt: 'Oblicz pisemnie: $2045 \cdot 3$.'
hint: 'Pamiętaj, że w kolumnie setek stoi 0 – pomnóż $0 \cdot 3$ i dodaj przeniesienie z dziesiątek!'
answer: 'Jedności: $5 \cdot 3 = 15$ (5, przenosimy 1). Dziesiątki: $4 \cdot 3 + 1 = 13$ (3, przenosimy 1). Setki: $0 \cdot 3 + 1 = 1$. Tysiące: $2 \cdot 3 = 6$. Wynik: **$6135$**.'
```

```reveal
title: Zadanie 3 – detektyw błędów
prompt: 'Mikołaj pomnożył pisemnie $276 \cdot 3$ i otrzymał $1248$. Oszacuj wynik, znajdź błąd Mikołaja i podaj poprawną odpowiedź.'
hint: 'Oszacuj: $300 \cdot 3 = 900$. Czy wynik dla $276 \cdot 3$ może być większy od 900? Sprawdź, kiedy Mikołaj dodał przeniesienie!'
answer: 'Ponieważ $276 < 300$, wynik musi być mniejszy niż $900$ – więc $1248$ jest błędne. Mikołaj dodał przeniesienie **przed** mnożeniem ($(7 + 1) \cdot 3 = 24$ zamiast $7 \cdot 3 + 1 = 22$). Poprawnie: $6 \cdot 3 = 18$ (8, przenieś 1), $7 \cdot 3 + 1 = 22$ (2, przenieś 2), $2 \cdot 3 + 2 = 8$. Wynik: **$828$**.'
```

## Sprawdź się

```quiz
title: Mnożenie pisemne przez liczbę jednocyfrową
questions:
  - question: 'Ile wynosi $148 \cdot 5$?'
    options:
      - text: '740'
        correct: true
      - text: '700'
        feedback: 'Zapomniano dodać przeniesienie 4 z mnożenia jedności ($8 \cdot 5 = 40$).'
      - text: '540'
        feedback: 'Dodaj przeniesienie 2 w kolumnie setek: $1 \cdot 5 + 2 = 7$.'
      - text: '940'
        feedback: 'Najpierw mnożymy, dopiero potem dodajemy przeniesienie!'
    explanation: '$8 \cdot 5 = 40$ (0, przenosimy 4), $4 \cdot 5 + 4 = 24$ (4, przenosimy 2), $1 \cdot 5 + 2 = 7$. Wynik: $740$.'
  - question: 'Ile wynosi $307 \cdot 8$?'
    options:
      - text: '2456'
        correct: true
      - text: '2406'
        feedback: 'W kolumnie dziesiątek trzeba dodać przeniesione 5: $0 \cdot 8 + 5 = 5$.'
      - text: '2856'
        feedback: 'W dziesiątkach wyszło 5, więc nad setki nic nie przenosimy ($3 \cdot 8 = 24$).'
      - text: '296'
        feedback: 'Oszacuj! $300 \cdot 8 = 2400$, więc wynik musi mieć cztery cyfry.'
  - question: 'W kolumnie dziesiątek mnożymy cyfrę 6 przez 4, a z jedności przenieśliśmy 3. Co wpisujemy i co przenosimy?'
    options:
      - text: 'Wpisujemy 7, przenosimy 2.'
        correct: true
      - text: 'Wpisujemy 6, przenosimy 3.'
        feedback: 'Uwaga! Najpierw mnożymy $6 \cdot 4 = 24$, potem dodajemy $3$: $24 + 3 = 27$ (a nie $(6 + 3) \cdot 4 = 36$).'
      - text: 'Wpisujemy 4, przenosimy 2.'
        feedback: 'Dodaj przeniesienie 3 do wyniku $24$.'
      - text: 'Wpisujemy 2, przenosimy 7.'
        feedback: 'Odwrotnie – cyfrę jedności (7) wpisujemy pod kreską, a dziesiątki (2) przenosimy w lewo.'
  - question: 'Ile wynosi $4600 \cdot 4$?'
    options:
      - text: '18 400'
        correct: true
      - text: '1840'
        feedback: 'W liczbie 4600 są dwa zera na końcu – oba dopisujemy do wyniku $46 \cdot 4 = 184$.'
      - text: '16 400'
        feedback: 'Pamiętaj o przeniesieniu w $46 \cdot 4$: $6 \cdot 4 = 24$, $4 \cdot 4 + 2 = 18$.'
      - text: '184 000'
  - question: 'Która liczba jest najlepszym oszacowaniem iloczynu $489 \cdot 6$?'
    options:
      - text: '3000'
        correct: true
      - text: '2400'
        feedback: '489 leży dużo bliżej 500 niż 400.'
      - text: '300'
        feedback: '489 to prawie pięć setek, nie pięć dziesiątek.'
      - text: '3600'
    explanation: 'Zaokrąglamy $489 \approx 500$, a $500 \cdot 6 = 3000$. Dokładny wynik to $2934$.'
```

## Podsumowanie

- Mnożenie pisemne w słupku to uporządkowany zapis rozdzielności – mnożymy po kolei jedności, dziesiątki, setki i kolejne rzędy **od prawej do lewej**.
- W każdej kolumnie **najpierw mnożymy**, a **dopiero potem dodajemy** przeniesienie z poprzedniego rzędu.
- Gdy w środku liczby stoi **0**, nie pomijaj tej kolumny: $0$ pomnożone przez drugi czynnik daje $0$, do którego dodajemy ewentualne przeniesienie.
- Końcowe zera czynnika można odłożyć na bok i dopisać do wyniku. Zawsze sprawdzaj sensowność wyniku przez **szacowanie**!
