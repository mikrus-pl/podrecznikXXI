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

```scene
model: matematyka/przesuwanie-cyfr
title: Magazyn klocków w tabeli rzędów
caption: 'Wybierz działanie: cyfry pojadą w tabeli rzędów. Kolor cyfry to kolor jej rzędu – jedności żółte, dziesiątki niebieskie, setki różowe, tysiące fioletowe.'
height: 460
params: { tryb: przesun, liczba: 24, ruch: 0, magazyn: true }
controls:
  - id: liczba
    label: Liczba
    type: choice
    value: 24
    options:
      - { value: 24, label: '24' }
      - { value: 305, label: '305' }
      - { value: 1200, label: '1200' }
  - id: ruch
    label: Działanie
    type: choice
    value: 0
    options:
      - { value: 0, label: start }
      - { value: 1, label: '· 10' }
      - { value: 2, label: '· 100' }
      - { value: 3, label: '· 1000' }
steps:
  - title: 2 paski i 4 woreczki
    text: 'Liczba **24** to 2 dziesiątki i 4 jedności: w magazynie 2 paski po 10 klocków i 4 woreczki po 1 klocku.'
    state: { liczba: 24, ruch: 0 }
  - title: 10 razy więcej
    text: 'Każdy pasek zamienia się w pudełko (10 pasków = 1 pudełko), każdy woreczek – w pasek. Cyfry jadą o jedną kolumnę w lewo i zmieniają kolor.'
    state: { liczba: 24, ruch: 1 }
  - title: Zero pilnuje rzędu
    text: 'W jednościach nie ma już nic – staje tam **0**. Bez niego zostałoby 24, a nie 240.'
    focus: zera
    state: { liczba: 24, ruch: 1 }
  - title: Razy 100
    text: 'Przy mnożeniu przez 100 cyfry jadą o **dwa** miejsca w lewo, a puste dziesiątki i jedności dostają zera: $24 \cdot 100 = 2400$.'
    state: { liczba: 24, ruch: 2 }
  - title: Razy 1000
    text: 'Przez 1000 – o **trzy** miejsca: $24 \cdot 1000 = 24\ 000$. Wybierz inną liczbę i zobacz, jak jadą cyfry.'
    state: { liczba: 24, ruch: 3 }
parts:
  - id: kolumny
    name: Tabela rzędów
    text: 'Każda kolumna w lewo jest 10 razy więcej warta. Pod nazwą rzędu – opakowanie z magazynu: woreczek 1, pasek 10, pudełko 100, skrzynia 1000.'
  - id: liczba
    name: Liczba
    text: 'Liczba przed mnożeniem. Każda cyfra stoi w kolumnie swojego rzędu.'
  - id: wynik
    name: Wynik
    text: 'Te same cyfry po przejeździe w lewo. Cyfra jest ta sama, ale rząd – 10, 100 albo 1000 razy większy.'
  - id: zera
    name: Dopisane zera
    text: 'Zera w ramkach stoją na pustych miejscach i pilnują, żeby cyfry nie spadły z powrotem w niższe rzędy.'
  - id: zapis
    name: Zapis
    text: 'Działanie i jego wynik oraz o ile miejsc pojechały cyfry.'
```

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

```scene
model: matematyka/przesuwanie-cyfr
title: Dzielenie – cyfry jadą w prawo
caption: 'Wybierz liczbę i dzielenie. Cyfry jadą w prawo, a końcowe zera wypadają poza jedności i zostają skreślone.'
height: 440
params: { tryb: przesun, liczba: 370, ruch: 0 }
controls:
  - id: liczba
    label: Liczba
    type: choice
    value: 370
    options:
      - { value: 370, label: '370' }
      - { value: 4500, label: '4500' }
      - { value: 80000, label: '80 000' }
  - id: ruch
    label: Działanie
    type: choice
    value: 0
    options:
      - { value: 0, label: start }
      - { value: -1, label: ': 10' }
      - { value: -2, label: ': 100' }
      - { value: -3, label: ': 1000' }
steps:
  - title: Jedno miejsce w prawo
    text: '$370 : 10$ – cyfry jadą o jedną kolumnę w prawo. Zero z jedności wypada i znika: $37$.'
    state: { liczba: 370, ruch: -1 }
  - title: Dwa miejsca w prawo
    text: '$4500 : 100$ – dwa miejsca w prawo, znikają dwa zera: $45$.'
    state: { liczba: 4500, ruch: -2 }
  - title: Trzy miejsca w prawo
    text: '$80\ 000 : 1000$ – trzy miejsca, znikają trzy zera. Czwarte zero zostaje – pilnuje teraz jedności w liczbie 80.'
    state: { liczba: 80000, ruch: -3 }
  - title: Gdy zer jest za mało
    text: 'W $370 : 100$ z końca musiałaby wypaść cyfra 7. Takiego dzielenia nie zrobimy bez reszty – skreślamy tylko zera.'
    state: { liczba: 370, ruch: -2 }
parts:
  - id: liczba
    name: Dzielna
    text: 'Liczba przed dzieleniem. Skreślone są zera, które wypadną za jedności.'
  - id: wynik
    name: Wynik
    text: 'Cyfry po przejeździe w prawo – każda stoi w rzędzie 10, 100 albo 1000 razy mniejszym.'
  - id: kolumny
    name: Tabela rzędów
    text: 'Za kolumną jedności nie ma już miejsca dla liczb naturalnych – to, co tam wypada, musi być zerem.'
  - id: zapis
    name: Zapis
    text: 'Działanie, wynik i liczba zer, które zniknęły.'
```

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

```scene
model: matematyka/przesuwanie-cyfr
title: Zera na bok, cyfry razem
caption: 'Przesuwaj suwak „Etap”: zera z końca czynników idą na bok, mnożymy same cyfry, a na końcu dopisujemy wszystkie zera. Uważaj na zero, które daje sam iloczyn cyfr.'
height: 440
params: { tryb: iloczyn, para: '30*400', etap: 0 }
controls:
  - id: para
    label: Działanie
    type: choice
    value: '30*400'
    options:
      - { value: '30*400', label: '30 · 400' }
      - { value: '50*40', label: '50 · 40' }
      - { value: '40*500', label: '40 · 500' }
      - { value: '120*30', label: '120 · 30' }
  - { id: etap, label: Etap, type: slider, min: 0, max: 3, step: 1, value: 0 }
steps:
  - title: Zera na końcu
    text: '$30 \cdot 400$. Zera z końca czynników są w niebieskich ramkach: 30 ma jedno, 400 – dwa.'
    state: { para: '30*400', etap: 0 }
  - title: Zera na bok
    text: 'Odkładamy zera na bok. Zostają same cyfry: $3 \cdot 4$.'
    state: { para: '30*400', etap: 1 }
  - title: Mnożymy cyfry
    text: '$3 \cdot 4 = 12$.'
    state: { para: '30*400', etap: 2 }
  - title: Dopisujemy zera
    text: 'Do 12 dopisujemy wszystkie odłożone zera: $1 + 2 = 3$. Wynik: $12\ 000$.'
    state: { para: '30*400', etap: 3 }
  - title: Pułapka ukrytego zera
    text: '$50 \cdot 40$: odkładamy dwa zera i mnożymy $5 \cdot 4 = 20$. Ta dwudziestka ma **własne** zero – różowe.'
    state: { para: '50*40', etap: 2 }
  - title: Trzy zera, nie dwa
    text: 'Do 20 dopisujemy dwa odłożone zera: $2000$. W wyniku są trzy zera – jedno z iloczynu cyfr i dwa z czynników.'
    state: { para: '50*40', etap: 3 }
parts:
  - id: czynniki
    name: Czynniki
    text: 'Pełne dziesiątki i setki: cyfry i zera na końcu (w niebieskich ramkach).'
  - id: odlozone
    name: Odłożone zera
    text: 'Zera z obu czynników razem. Wszystkie wrócą na koniec wyniku.'
  - id: cyfry
    name: Iloczyn cyfr
    text: 'Mnożymy liczby bez końcowych zer – z tabliczki mnożenia.'
  - id: wynik
    name: Wynik
    text: 'Iloczyn cyfr, a za nim wszystkie odłożone zera.'
  - id: zapis
    name: Zapis
    text: 'Działanie, wynik i to, skąd się wzięły zera.'
```

```derivation
title: 'Przykład – Mnożenie liczb z zerami na końcu (30 · 400)'
intro: 'Rozdzielmy liczby $30$ i $400$ na mniejsze czynniki z tabliczki mnożenia oraz na dziesiątki i setki.'
steps:
  - label: 'Krok 1 – Rozkład każdego czynnika'
    eq: '30 \cdot 400 = (3 \cdot 10) \cdot (4 \cdot 100)'
    op: 'Łączymy osobno małe liczby i osobno dziesiątki z setkami'
    why: 'Mnożenie jest przemienne i łączne, więc możemy najpierw pomnożyć $3 \cdot 4$, a osobno $10 \cdot 100$.'
  - label: 'Krok 2 – Pogrupowanie czynników'
    eq: '30 \cdot 400 = (3 \cdot 4) \cdot (10 \cdot 100)'
    op: 'Obliczamy oba iloczyny w nawiasach'
    why: 'Z tabliczki mnożenia mamy $3 \cdot 4 = 12$, a $10 \cdot 100$ daje $1000$.'
  - label: 'Krok 3 – Mnożenie przez 1000'
    eq: '30 \cdot 400 = 12 \cdot 1000'
    op: 'Dopisujemy trzy zera na końcu liczby $12$'
    why: 'Mnożenie przez $1000$ przesuwa wszystkie cyfry o trzy miejsca w lewo.'
  - label: 'Krok 4 – Wynik'
    eq: '30 \cdot 400 = 12\ 000'
result: 'Pomnożyliśmy $3 \cdot 4 = 12$ i dopisaliśmy wszystkie zera z obu czynników ($1 + 2 = 3$ zera), otrzymując **$12\ 000$**.'
```

```callout
kind: uwaga
title: Pułapka ukrytego zera!
text: 'Ile to jest $50 \cdot 40$? W czynnikach widzisz dwa zera, ale **$5 \cdot 4 = 20$** daje jeszcze jedno własne zero! Po dopisaniu dwóch zer do $20$ otrzymujesz **$2000$** (trzy zera, nie dwa!). Zawsze najpierw pomnóż liczby bez końcowych zer, a dopiero potem dopisz zera.'
```

## Dzielenie z zerami na końcu

Jak policzyć w pamięci $2400 : 60$? Pomyśl o pieniądzach! Pytanie „ile banknotów po **60 zł** mieści się w **2400 zł**?” daje dokładnie taką samą odpowiedź jak „ile banknotów po **6 zł** mieści się w **240 zł**?” – obie kwoty zmniejszyliśmy 10 razy.

```scene
model: matematyka/przesuwanie-cyfr
title: Skreślaj po tyle samo zer
caption: 'Suwak skreśla parę zer: jedno w dzielnej i jedno w dzielniku. Łuk łączy zera z jednej pary. Spróbuj skreślić więcej zer, niż ma dzielnik.'
height: 440
params: { tryb: iloraz, para: '2400:60', skresl: 0 }
controls:
  - id: para
    label: Dzielenie
    type: choice
    value: '2400:60'
    options:
      - { value: '2400:60', label: '2400 : 60' }
      - { value: '35000:700', label: '35 000 : 700' }
      - { value: '3600:90', label: '3600 : 90' }
  - { id: skresl, label: Skreślone zera, type: slider, min: 0, max: 3, step: 1, value: 0 }
steps:
  - title: Banknoty po 60 zł
    text: 'Ile banknotów po 60 zł mieści się w 2400 zł? Zera na końcu obu liczb są w niebieskich ramkach.'
    state: { para: '2400:60', skresl: 0 }
  - title: Para zer
    text: 'Skreślamy po jednym zerze w obu liczbach: $240 : 6$. Obie kwoty są 10 razy mniejsze, więc odpowiedź się nie zmienia: $40$.'
    state: { para: '2400:60', skresl: 1 }
  - title: Dwie pary
    text: '$35\ 000 : 700$ – dzielnik ma dwa zera, więc skreślamy dwie pary: $350 : 7 = 50$.'
    state: { para: '35000:700', skresl: 2 }
  - title: Dzielnik ma jedno zero
    text: '$3600 : 90$ – skreślamy jedną parę: $360 : 9 = 40$.'
    state: { para: '3600:90', skresl: 1 }
  - title: Zera bez pary
    text: 'Skreślmy jeszcze jedno zero w 3600: wychodzi $36 : 9 = 4$, a nie 40. Drugie zero w 3600 nie ma pary w dzielniku – nie wolno go skreślić.'
    state: { para: '3600:90', skresl: 2 }
parts:
  - id: dzielna
    name: Dzielna
    text: 'Liczba, którą dzielimy. Jej zera na końcu są w ramkach.'
  - id: dzielnik
    name: Dzielnik
    text: 'Przez nią dzielimy. Ile ma zer na końcu – tyle par zer wolno skreślić.'
  - id: pary
    name: Pary zer
    text: 'Każdy łuk łączy zero dzielnej z zerem dzielnika. Skreślenie pary to podzielenie obu liczb przez 10.'
  - id: zapis
    name: Zapis
    text: 'Dzielenie przed skreśleniem i po nim – iloraz zostaje ten sam.'
```

Skreślamy **tę samą liczbę zer** w dzielnej i w dzielniku:

```derivation
title: 'Przykłady – Dzielenie z zerami na końcu (2400 : 60 oraz 35 000 : 700)'
intro: 'Skreślając po tyle samo zer z obu liczb, zmniejszamy je tak samo wiele razy – wynik dzielenia się nie zmienia.'
steps:
  - label: 'Przykład 1 – Jedna para zer (2400 : 60)'
    eq: '2400 : 60 = 240 : 6'
    op: 'Wykonujemy prostsze dzielenie $240 : 6$'
    why: 'Skoro $24 : 6 = 4$, to $240 : 6$ wynosi $40$.'
  - eq: '240 : 6 = 40'
    note: 'Zatem $2400 : 60 = 40$.'
    op: 'Teraz przykład z dwiema parami zer: $35\ 000 : 700$'
    why: 'Dzielnik $700$ ma dwa zera, więc w obu liczbach możemy skreślić po dwa zera.'
  - label: 'Przykład 2 – Dwie pary zer (35 000 : 700)'
    eq: '35\ 000 : 700 = 350 : 7'
    op: 'Obliczamy $350 : 7$'
    why: 'Z tabliczki mnożenia wiemy, że $35 : 7 = 5$, więc $350 : 7 = 50$.'
  - eq: '350 : 7 = 50'
result: 'Otrzymujemy $2400 : 60 = \mathbf{40}$ oraz $35\ 000 : 700 = \mathbf{50}$.'
```

```callout
kind: uwaga
title: Skreślaj po tyle samo zer!
text: 'W dzieleniu $3600 : 90$ dzielnik ma tylko **jedno** zero. Możesz więc skreślić po **jednym** zerze z obu liczb i zamiast $3600 : 90$ policzyć $360 : 9 = 40$. Drugiego zera z $3600$ nie wolno skreślić!'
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
steps:
  - label: 'Podpunkt a) – Banknoty po 10 zł'
    text: 'Skreślamy po jednym zerze z obu liczb:'
    eq: '3600 : 10 = 360'
    op: 'Przechodzimy do podpunktu b) – banknoty po $100\text{ zł}$'
    why: 'Dzielnik $100$ ma dwa zera, więc w obu liczbach skreślamy po dwa zera.'
  - label: 'Podpunkt b) – Banknoty po 100 zł'
    eq: '3600 : 100 = 36'
    op: 'Przechodzimy do podpunktu c) – wpłaty po $90\text{ zł}$'
    why: 'Dzielnik $90$ ma jedno zero, więc skreślamy po jednym zerze z $3600$ i z $90$.'
  - label: 'Podpunkt c) – Liczba osób (3600 : 90)'
    eq: '3600 : 90 = 360 : 9'
    op: 'Obliczamy $360 : 9$'
    why: 'Ponieważ $36 : 9 = 4$, to $360 : 9$ wynosi $40$.'
  - eq: '360 : 9 = 40'
result: 'To a) **$360$** banknotów po $10\text{ zł}$, b) **$36$** banknotów po $100\text{ zł}$ oraz c) **$40$** osób.'
```

```reveal
title: Zadanie 2 – policz zera uważnie
prompt: 'Oblicz w pamięci: a) $80 \cdot 50$, b) $250 \cdot 40$, c) $48\ 000 : 800$, d) $7200 : 900$.'
hint: 'W a) i b) uważaj na dodatkowe zero z iloczynu ($8 \cdot 5 = 40$, $25 \cdot 4 = 100$). W c) i d) skreśl po dwa zera.'
steps:
  - label: 'Podpunkt a) – Mnożenie 80 · 50'
    text: 'Odkładamy dwa końcowe zera i mnożymy same cyfry:'
    eq: '8 \cdot 5 = 40'
    op: 'Dopisujemy dwa odłożone zera do liczby $40$'
    why: 'Jedno zero pochodzi już z iloczynu $8 \cdot 5 = 40$, a dwa kolejne z czynników $80$ i $50$ – razem są trzy zera.'
  - eq: '80 \cdot 50 = 4000'
    op: 'Przechodzimy do podpunktu b) – $250 \cdot 40$'
    why: 'Znów odkładamy dwa końcowe zera i najpierw mnożymy $25 \cdot 4$.'
  - label: 'Podpunkt b) – Mnożenie 250 · 40'
    eq: '25 \cdot 4 = 100'
    op: 'Dopisujemy dwa odłożone zera do liczby $100$'
    why: 'Liczba $100$ ma już dwa własne zera, a dopisanie dwóch kolejnych daje $10\ 000$.'
  - eq: '250 \cdot 40 = 10\ 000'
    op: 'Przechodzimy do podpunktu c) – dzielenie $48\ 000 : 800$'
    why: 'Dzielnik $800$ ma dwa zera, więc skreślamy po dwa zera w obu liczbach.'
  - label: 'Podpunkt c) – Dzielenie 48 000 : 800'
    eq: '48\ 000 : 800 = 480 : 8'
    op: 'Obliczamy $480 : 8$'
    why: 'Skoro $48 : 8 = 6$, to $480 : 8 = 60$.'
  - eq: '480 : 8 = 60'
    op: 'Przechodzimy do podpunktu d) – dzielenie $7200 : 900$'
    why: 'Skreślamy po dwa zera w dzielnej i w dzielniku.'
  - label: 'Podpunkt d) – Dzielenie 7200 : 900'
    eq: '7200 : 900 = 72 : 9'
    op: 'Obliczamy $72 : 9$'
    why: 'Z tabliczki mnożenia wiemy, że $8 \cdot 9 = 72$.'
  - eq: '72 : 9 = 8'
result: 'Wyniki: a) **$4000$**, b) **$10\ 000$**, c) **$60$**, d) **$8$**.'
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
    explanation: |
      Dzielnik $70$ ma jedno zero, więc skreślamy po jednym zerze z obu liczb:

      $$
      5600 : 70 = 560 : 7
      $$

      $$
      560 : 7 = 80
      $$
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
        feedback: 'Po skreśleniu po dwóch zer dostajemy $80 : 2 = 40$.'
```

## Podsumowanie

- Mnożenie przez **10, 100, 1000** przesuwa wszystkie cyfry o 1, 2 lub 3 miejsca w lewo (na końcu pojawiają się zera pilnujące pustych rzędów).
- Dzielenie przez **10, 100, 1000** przesuwa cyfry w prawo (skreślamy 1, 2 lub 3 końcowe zera).
- Mnożąc liczby z zerami na końcu, najpierw mnożymy liczby bez tych zer, a potem dopisujemy ich łączną liczbę zer – uwaga na dodatkowe zero z iloczynów takich jak $5 \cdot 4 = 20$!
- W dzieleniu liczb z zerami na końcu możemy skreślić **tę samą liczbę zer** w dzielnej i w dzielniku – na przykład zamiast $2400 : 60$ liczymy $240 : 6 = 40$.
