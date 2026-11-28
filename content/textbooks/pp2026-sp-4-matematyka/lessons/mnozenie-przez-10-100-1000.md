---
title: Mnożenie i dzielenie przez 10, 100, 1000
requirements: ["kl4-6.1.10", "kl4-6.1.1"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, dlaczego mnożenie przez 10, 100 i 1000 przesuwa cyfry w tabeli rzędów,
  - pomnożysz i podzielisz liczby naturalne przez 10, 100, 1000 oraz pełne dziesiątki i setki,
  - unikniesz pułapki dodatkowego zera przy mnożeniu liczb takich jak 50 i 40.
keywords: [mnożenie przez 10, mnożenie przez 100, mnożenie przez 1000, przesuwanie cyfr, zera na końcu, rzędy]
---

## Magazyn klocków

Igor i Staś pakują drobne klocki w fabryce zabawek. W pojedynczym woreczku jest **1** klocek, w pasku **10**, w pudełku **100**, a w skrzyni **1000**. Jeśli zamówienie obejmuje **24** klocki, a potem klient prosi o **10 razy więcej**, ile klocków trzeba spakować?

Nie musisz mnożyć w słupku – wystarczy przypomnieć sobie system dziesiątkowy!

```steps
title: Co naprawdę dzieje się z cyframi przy mnożeniu przez 10?
steps:
  - icon: 🧱
    text: 'Liczba **24** to 2 dziesiątki i 4 jedności.'
  - icon: ⬅️
    text: 'Gdy bierzemy **10 razy więcej**, każda dziesiątka zamienia się w setkę (10 dziesiątek = 1 setka), a każda jedność zamienia się w dziesiątkę.'
  - text: 'Mamy więc **2 setki**, **4 dziesiątki** i **0 jedności** – czyli **240**!'
  - text: 'Wszystkie cyfry przesunęły się o **jedno miejsce w lewo**, a na pustym miejscu jedności stanęło **0**, żeby pilnować rzędu.'
  - title: A przez 100 i 1000?
    text: 'Mnożenie przez **100** przesuwa cyfry o **dwa miejsca w lewo** ($24 \cdot 100 = 2400$). Mnożenie przez **1000** – o **trzy miejsca w lewo** ($24 \cdot 1000 = 24\ 000$).'
done: Wszystko jasne!
```

Zobacz to przesunięcie w tabeli rzędów:

| działanie | dziesiątki tysięcy | tysiące | setki | dziesiątki | jedności | wynik |
|---|:---:|:---:|:---:|:---:|:---:|---:|
| $24$ | | | | 2 | 4 | 24 |
| $24 \cdot 10$ | | | 2 | 4 | 0 | 240 |
| $24 \cdot 100$ | | 2 | 4 | 0 | 0 | 2400 |
| $24 \cdot 1000$ | 2 | 4 | 0 | 0 | 0 | 24 000 |

## Dzielenie cofa cyfry w prawo

Dzielenie przez 10, 100 i 1000 działa dokładnie odwrotnie – przesuwa cyfry w **prawo**. Jeśli liczba naturalna kończy się zerami, podczas dzielenia te zera znikają:

- $370 : 10 = 37$ (jedno miejsce w prawo – znika jedno zero),
- $4500 : 100 = 45$ (dwa miejsca w prawo – znikają dwa zera),
- $80\ 000 : 1000 = 80$ (trzy miejsca w prawo – znikają trzy zera).

```callout
kind: zapamietaj
title: Mnożenie i dzielenie przez 10, 100, 1000
text: 'Aby pomnożyć liczbę naturalną przez **10, 100 lub 1000**, dopisz na końcu odpowiednio **1, 2 lub 3 zera** (cyfry przesuwają się w lewo). Aby podzielić liczbę zakończoną zerami przez **10, 100 lub 1000**, skreśl na końcu odpowiednio **1, 2 lub 3 zera** (cyfry przesuwają się w prawo).'
```

```callout
kind: ciekawostka
title: Dlaczego warto pamiętać o przesuwaniu cyfr?
text: 'Przy liczbach naturalnych dopisywanie zer działa zawsze. Ale już niedługo poznasz ułamki dziesiętne (np. ceny z przecinkiem) i tam zasada „przesuń cyfry w lewo” nadal będzie działać idealnie, podczas gdy samo dopisanie zera już nie wystarczy!'
```

## Mnożenie pełnych dziesiątek i setek

Klara ma policzyć $30 \cdot 400$. Wykorzystaj łączność mnożenia i rozdziel liczby na „cyfry” oraz „dziesiątki i setki”:

```steps
title: Mnożenie liczb z zerami na końcu
steps:
  - text: 'Zapisz $30 = 3 \cdot 10$ oraz $400 = 4 \cdot 100$.'
  - text: 'Połącz osobno pierwsze liczby i osobno dziesiątki z setkami: $(3 \cdot 4) \cdot (10 \cdot 100)$.'
  - text: '$3 \cdot 4 = 12$, a $10 \cdot 100 = 1000$.'
  - title: Wynik
    text: '$12 \cdot 1000 = \mathbf{12\ 000}$. Pomnożyliśmy $3 \cdot 4 = 12$ i dopisaliśmy wszystkie zera z obu czynników (1 + 2 = 3 zera).'
done: Rozumiem!
```

```callout
kind: uwaga
title: Pułapka ukrytego zera!
text: 'Ile to jest $50 \cdot 40$? W czynnikach widzisz dwa zera, ale **$5 \cdot 4 = 20$** daje jeszcze jedno własne zero! Po dopisaniu dwóch zer do $20$ otrzymujesz **$2000$** (trzy zera, nie dwa!). Zawsze najpierw pomnóż liczby bez końcowych zer, a dopiero potem dopisz zera.'
```

## Dzielenie z zerami na końcu

Jak policzyć w pamięci $2400 : 60$? Pomyśl o pieniądzach! Pytanie „ile banknotów po **60 zł** mieści się w **2400 zł**?” daje dokładnie taką samą odpowiedź jak „ile banknotów po **6 zł** mieści się w **240 zł**?” – obie kwoty zmniejszyliśmy 10 razy.

Skreślamy **tę samą liczbę zer** w dzielnej i w dzielniku:

$$
2400 : 60 = 240 : 6 = 40
$$

Inny przykład: $35\ 000 : 700$ – skreślamy po **dwa zera** z obu liczb i dostajemy $350 : 7 = \mathbf{50}$.

```callout
kind: uwaga
title: Skreślaj po tyle samo zer!
text: 'W dzieleniu $3600 : 90$ dzielnik ma tylko **jedno** zero. Możesz więc skreślić po **jednym** zerze z obu liczb: $3600 : 90 = 360 : 9 = 40$. Drugiego zera z $3600$ nie wolno skreślić!'
```

## Twoja kolej

```match
title: Połącz działanie z wynikiem
pairs:
  - { left: '$50 \cdot 20$', right: '1000' }
  - { left: '$50 \cdot 200$', right: '10 000' }
  - { left: '$4200 : 60$', right: '70' }
  - { left: '$42\ 000 : 60$', right: '700' }
```

```reveal
title: Zadanie 1 – banknoty w kasie
prompt: 'W szkolnej kasie zebrano 3600 zł na wycieczkę. a) Ile to jest banknotów dziesięciozłotowych? b) Ile to jest banknotów stuzłotowych? c) Ile osób zapłaciło, jeśli każda wpłaciła po 90 zł?'
hint: 'W każdym podpunkcie podziel 3600 przez odpowiednią kwotę, skreślając po tyle samo zer.'
answer: 'a) $3600 : 10 = \mathbf{360}$ banknotów po 10 zł. b) $3600 : 100 = \mathbf{36}$ banknotów po 100 zł. c) $3600 : 90 = 360 : 9 = \mathbf{40}$ osób.'
```

```reveal
title: Zadanie 2 – policz zera uważnie
prompt: 'Oblicz w pamięci: a) $80 \cdot 50$, b) $250 \cdot 40$, c) $48\ 000 : 800$, d) $7200 : 900$.'
hint: 'W a) i b) uważaj na dodatkowe zero z iloczynu ($8 \cdot 5 = 40$, $25 \cdot 4 = 100$). W c) i d) skreśl po dwa zera.'
answer: 'a) $8 \cdot 5 = 40$, dopisujemy dwa zera: $\mathbf{4000}$. b) $25 \cdot 4 = 100$, dopisujemy dwa zera: $\mathbf{10\ 000}$. c) $480 : 8 = \mathbf{60}$. d) $72 : 9 = \mathbf{8}$.'
```

## Sprawdź się

```quiz
title: Dziesiątki, setki, tysiące
questions:
  - question: 'Ile wynosi $60 \cdot 50$?'
    options:
      - text: '3000'
        correct: true
      - text: '300'
        feedback: 'Uwaga na ukryte zero! $6 \cdot 5 = 30$, a potem dopisujemy jeszcze dwa zera.'
      - text: '30 000'
        feedback: 'To o jedno zero za dużo – razem są trzy zera.'
      - text: '110'
        feedback: 'Mnożymy, a nie dodajemy.'
  - question: 'Ile wynosi $5600 : 70$?'
    options:
      - text: '80'
        correct: true
      - text: '8'
        feedback: 'Dzielnik 70 ma tylko jedno zero, więc możesz skreślić po jednym zerze: $560 : 7 = 80$.'
      - text: '800'
        feedback: 'Sprawdź mnożeniem: $800 \cdot 70 = 56\ 000$, to za dużo.'
      - text: '70'
    explanation: 'Skreślamy po jednym zerze: $5600 : 70 = 560 : 7 = 80$.'
  - question: 'Co dzieje się z cyfrą 7 w liczbie 47, gdy pomnożysz 47 przez 100?'
    options:
      - text: 'Przesuwa się o dwa miejsca w lewo – z jedności do rzędu setek.'
        correct: true
      - text: 'Zostaje w rzędzie jedności.'
        feedback: 'W liczbie 4700 na miejscu jedności stoi 0, a 7 stoi na miejscu setek.'
      - text: 'Przesuwa się o jedno miejsce w lewo – do dziesiątek.'
        feedback: 'Tak byłoby przy mnożeniu przez 10.'
      - text: 'Znika z zapisu liczby.'
  - question: 'Jaką liczbę trzeba wpisać w okienko: $\square \cdot 100 = 80\ 000$?'
    options:
      - text: '800'
        correct: true
      - text: '80'
        feedback: '$80 \cdot 100 = 8000$, brakuje jednego zera.'
      - text: '8000'
        feedback: '$8000 \cdot 100 = 800\ 000$, to za dużo.'
      - text: '8'
  - question: 'Zaznacz działania, których wynik jest równy 400.'
    multiple: true
    options:
      - text: '$80 \cdot 5$'
        correct: true
      - text: '$20 \cdot 20$'
        correct: true
      - text: '$40\ 000 : 100$'
        correct: true
      - text: '$4000 : 100$'
        feedback: '$4000 : 100 = 40$.'
      - text: '$8000 : 200$'
        feedback: '$8000 : 200 = 80 : 2 = 40$.'
```

## Podsumowanie

- Mnożenie przez **10, 100, 1000** przesuwa wszystkie cyfry o 1, 2 lub 3 miejsca w lewo (na końcu pojawiają się zera pilnujące pustych rzędów).
- Dzielenie przez **10, 100, 1000** przesuwa cyfry w prawo (skreślamy 1, 2 lub 3 końcowe zera).
- Mnożąc liczby z zerami na końcu, najpierw mnożymy liczby bez tych zer, a potem dopisujemy ich łączną liczbę zer – uwaga na dodatkowe zero z iloczynów takich jak $5 \cdot 4 = 20$!
- W dzieleniu liczb z zerami na końcu możemy skreślić **tę samą liczbę zer** w dzielnej i w dzielniku: $2400 : 60 = 240 : 6 = 40$.
