---
title: 'Powtórka: liczby wymierne, potęgi i kolejność działań'
requirements: ["kl4-6.1.16", "kl4-6.1.24", "kl4-6.1.28", "kl4-6.1.29", "kl4-6.1.32", "kl4-6.1.36"]
minutes: 45
status: szkic
goals:
  - 'uporządkujesz najważniejsze zasady dotyczące podzielności, ułamków, liczb ze znakami, potęg i szacowania,'
  - 'utrwalisz szybką zamianę ułamków zwykłych i dziesiętnych oraz bezbłędną kolejność działań z nawiasami,'
  - 'przećwiczysz zadania przekrojowe łączące kilka umiejętności z całego rozdziału w jednym przykładzie,'
  - 'sprawdzisz swoją gotowość do sprawdzianu z Rozdziału 1.'
keywords: [powtórka, liczby wymierne, rozwinięcie okresowe, liczby ujemne, potęgi ułamków, kolejność działań, NWD, NWW, szacowanie]
---

## Kompletna ściągawka Rozdziału 1

Zanim usiądziesz do sprawdzianu, zbierzmy cały warsztat rachunkowy pierwszego rozdziału w jednym miejscu. Masz już w ręku pięć świetnych narzędzi – zobacz, jak wszystkie ze sobą współpracują!

```steps
title: Pięć filarów Rozdziału 1
steps:
  - icon: 🧱
    title: '1. Podzielność, reszty, NWD i NWW'
    text: 'Cechy podzielności (2, 3, 4, 5, 9, 10) i rozkład na czynniki pierwsze porządkują liczby naturalne. Dzielenie z resztą rozwiązuje zagadki o cyklach i kalendarzu. **NWD** dzielisz/pakujesz równo, **NWW** szukasz ponownego spotkania dwóch cykli.'
  - icon: 🔄
    title: '2. Ułamki zwykłe i dziesiętne w jednym rachunku'
    text: 'Mianownik po skróceniu złożony wyłącznie z dwójek i piątek daje rozwinięcie skończone; inne dają **okres** (np. $\frac{1}{3} = 0{,}(3)$, $\frac{1}{6} = 0{,}1(6)$). Gdy pojawia się okres, zamieniaj na ułamki zwykłe! Przy dzieleniu ułamków dziesiętnych przesuwaj przecinek o tyle samo miejsc w obu liczbach.'
  - icon: 🌡️
    title: '3. Liczby ujemne, znaki i odległość na osi'
    text: 'Większa liczba leży zawsze bardziej na prawo (dlatego $-\frac{1}{2} > -\frac{3}{4}$). Dwa minusy obok siebie dają plus ($a - (-b) = a + b$). W mnożeniu i dzieleniu: takie same znaki → plus, różne → minus. Odległość na osi to zawsze $\text{większa} - \text{mniejsza}$.'
  - icon: 🪜
    title: '4. Potęgi ułamków, nawiasy i kolejność działań'
    text: 'Pilnuj nawiasów: $\left(\frac{2}{3}\right)^2 = \frac{4}{9}$, ale $\frac{2^2}{3} = \frac{4}{3}$! Liczby mieszane zamieniaj na ułamek niewłaściwy. Kolejność: nawiasy od środka → potęgi → mnożenie i dzielenie (od lewej!) → dodawanie i odejmowanie (od lewej!).'
  - icon: 🎯
    title: '5. Szacowanie i kalkulator z głową'
    text: 'Przed dokładnym liczeniem oceń rząd wielkości wyniku za pomocą zaokrąglania lub przyjaznych liczb. Zawsze sprawdzaj sens wyniku z ekranu kalkulatora!'
done: Cały Rozdział 1 masz jak na dłoni!
```

### Tabela najczęstszych pułapek – pamiętaj o nich na sprawdzianie!

| Pułapka | Zły nawyk (uwaga!) | Poprawne podejście |
| :--- | :--- | :--- |
| **Porównywanie ujemnych** | $-\frac{1}{2} < -\frac{3}{4}$ | $-\frac{1}{2} = -0{,}5$ leży bliżej zera niż $-0{,}75$, więc **$-\frac{1}{2} > -\frac{3}{4}$** |
| **Ułamek okresowy w działaniu** | $0{,}75 \cdot \frac{1}{3} \approx 0{,}75 \cdot 0{,}33$ | Zamień na zwykłe: $\frac{3}{4} \cdot \frac{1}{3} = \mathbf{\frac{1}{4} = 0{,}25}$ |
| **Nawias przy potędze ułamka** | $\frac{2^2}{3} = \frac{4}{9}$ | Bez nawiasu potęgujesz tylko licznik: **$\frac{2^2}{3} = \frac{4}{3}$** |
| **Potęga liczby mieszanej** | $\left(1\frac{1}{2}\right)^2 = 1\frac{1}{4}$ | Zamień na niewłaściwy: $\left(\frac{3}{2}\right)^2 = \frac{9}{4} = \mathbf{2\frac{1}{4}}$ |
| **Potęga ułamka dziesiętnego** | $0{,}3^2 = 0{,}9$ | Licz miejsca po przecinku: $0{,}3 \cdot 0{,}3 = \mathbf{0{,}09}$ |
| **Równorzędność działań** | $24 : 6 \cdot 2 = 24 : 12 = 2$ | Od lewej do prawej: **$24 : 6 \cdot 2 = 4 \cdot 2 = 8$** |

```scene
model: matematyka/kolejnosc-i-nawiasy-drzewko
title: Pułapki na drzewku – przypomnij i sprawdź
caption: 'W krokach „Sprawdź” najpierw odpowiedz w myślach, dopiero potem przejdź dalej albo kliknij „Dalej” w scenie. Drzewko pokazuje, co z czym liczy się najpierw.'
height: 480
params: { wyrazenie: od-lewej, krok: 0, zgadnij: true }
controls:
  - id: wyrazenie
    label: Pułapka
    type: choice
    options:
      - { value: od-lewej, label: '24 : 6 · 2' }
      - { value: ulamek-dwa, label: 'ułamek do potęgi' }
      - { value: minus7, label: '(−3)² i −3²' }
  - { id: zgadnij, label: Twoja kolej, type: toggle, value: true }
steps:
  - title: Sprawdź – od czego zacząć?
    text: 'W $24 : 6 \cdot 2$ nic nie jest podświetlone. Kliknij działanie, które liczysz jako pierwsze.'
    focus: zapis
    state: { wyrazenie: od-lewej, krok: 0, zgadnij: true, odczyt: zasady }
  - title: Przypomnij – od lewej do prawej
    text: 'Dzielenie stoi z lewej, więc idzie pierwsze: $24 : 6 = 4$, potem $4 \cdot 2 = 8$. Drzewko $24 : 12$ pasowałoby do innego zapisu – z nawiasem.'
    state: { wyrazenie: od-lewej, krok: 2, zgadnij: false, odczyt: zasady }
  - title: Sprawdź – gdzie wisi wykładnik?
    text: 'Porównaj drzewka $\left(\frac{2}{3}\right)^2$ i $\frac{2^2}{3}$. Policz w myślach oba wyniki.'
    focus: drzewko
    state: { wyrazenie: ulamek-dwa, krok: 0, zgadnij: false, odczyt: zasady }
  - title: Przypomnij – nawias przy ułamku
    text: '$\left(\frac{2}{3}\right)^2 = \frac{4}{9}$ – potęga obejmuje cały ułamek. $\frac{2^2}{3} = \frac{4}{3}$ – tylko licznik.'
    state: { wyrazenie: ulamek-dwa, krok: 1, zgadnij: false, odczyt: zasady }
  - title: Sprawdź – minus i potęga
    text: 'Ile to $(-3)^2$, a ile $-3^2$? Odpowiedz w myślach, zanim przejdziesz dalej.'
    state: { wyrazenie: minus7, krok: 0, zgadnij: false, odczyt: zasady }
  - title: Przypomnij – minus czeka
    text: '$(-3)^2 = 9$, bo minus jest w nawiasie pod potęgą. W $-3^2$ minus czeka na wynik potęgi: $-9$.'
    focus: komunikat
    state: { wyrazenie: minus7, krok: 2, zgadnij: false, odczyt: zasady }
parts:
  - id: zapis
    name: Zapis
    text: 'Wyrażenie z tabeli pułapek. Kliknij w nim działanie, które liczysz teraz.'
  - id: drzewko
    name: Drzewko działań
    text: 'Działanie wisi pod liczbami, których potrzebuje – im niżej, tym później.'
  - id: komunikat
    name: Podpowiedź
    text: 'Gdy klikniesz działanie, które musi poczekać, tu przeczytasz dlaczego.'
```

## Fiszki powtórkowe

Przeklikaj wszystkie karty – najpierw odpowiedz w myślach, dopiero potem sprawdź odwrotkę!

```flashcards
title: 'Fiszki – najważniejsze pojęcia i zamiany'
cards:
  - { front: 'Czy liczby $0$ i $1$ są pierwsze czy złożone?', back: 'Żadna z nich nie jest ani pierwsza, ani złożona. Najmniejszą liczbą pierwszą jest $2$.' }
  - { front: 'Kiedy w zadaniu tekstowym wybierasz NWD, a kiedy NWW?', back: 'NWD – gdy dzielisz, tniesz lub pakujesz równo bez reszty. NWW – gdy dwa powtarzające się cykle znów się spotykają.' }
  - { front: 'Kiedy nieskracalny ułamek zwykły ma rozwinięcie dziesiętne skończone?', back: 'Gdy w rozkładzie jego mianownika na czynniki pierwsze występują wyłącznie dwójki i piątki.' }
  - { front: 'Zapisz w postaci okresowej: $\frac{1}{3}$, $\frac{2}{3}$, $\frac{1}{6}$, $\frac{5}{6}$.', back: '$\frac{1}{3} = 0{,}(3)$, $\frac{2}{3} = 0{,}(6)$, $\frac{1}{6} = 0{,}1(6)$, $\frac{5}{6} = 0{,}8(3)$.' }
  - { front: 'Jak obliczamy odległość dwóch liczb na osi liczbowej?', back: 'Od większej liczby odejmujemy mniejszą. Odległość jest zawsze nieujemna!' }
  - { front: 'Czym się różni $\left(\frac{2}{3}\right)^2$ od $\frac{2^2}{3}$?', back: '$\left(\frac{2}{3}\right)^2 = \frac{4}{9}$ (potęgujemy cały ułamek), a $\frac{2^2}{3} = \frac{4}{3} = 1\frac{1}{3}$ (tylko licznik).' }
  - { front: 'Czym się różni $(-3)^2$ od $-3^2$?', back: '$(-3)^2 = (-3) \cdot (-3) = 9$, natomiast $-3^2 = -(3 \cdot 3) = -9$.' }
  - { front: 'Jaką funkcję pełni szacowanie przed użyciem kalkulatora?', back: 'Określa rząd wielkości wyniku i pozwala w sekundę wykryć błąd przecinka lub literówkę.' }
```

## Trening interaktywny: dopasuj i uporządkuj

```match
title: 'Połącz wyrażenie z jego dokładnym wynikiem'
pairs:
  - { left: '$0{,}2^3$', right: '$0{,}008$' }
  - { left: '$\frac{2^3}{5}$', right: '$1\frac{3}{5}$' }
  - { left: '$\left(\frac{2}{5}\right)^2$', right: '$\frac{4}{25}$' }
  - { left: 'odległość między $-3{,}5$ a $1{,}5$', right: '$5$' }
  - { left: '$1{,}2 : 0{,}04$', right: '$30$' }
  - { left: '$\frac{5}{6}$ w zapisie dziesiętnym', right: '$0{,}8(3)$' }
```

```order
task: 'Ułóż we właściwej kolejności kroki obliczania wyrażenia $10 - \left[2 + 6 \cdot \left(\frac{1}{2} + \frac{1}{6}\right)^2\right]$:'
items:
  - 'Dodawanie w nawiasie okrągłym: $\frac{1}{2} + \frac{1}{6} = \frac{4}{6} = \frac{2}{3}$'
  - 'Potęgowanie ułamka z nawiasu: $\left(\frac{2}{3}\right)^2 = \frac{4}{9}$'
  - 'Mnożenie w nawiasie kwadratowym: $6 \cdot \frac{4}{9} = \frac{8}{3} = 2\frac{2}{3}$'
  - 'Dodawanie w nawiasie kwadratowym: $2 + 2\frac{2}{3} = 4\frac{2}{3}$'
  - 'Odejmowanie na samym końcu: $10 - 4\frac{2}{3} = 5\frac{1}{3}$'
```

## Zadania powtórkowe krok po kroku

Spróbuj rozwiązać każde zadanie na kartce, zanim odkryjesz wzorcowy zapis.

```reveal
title: 'Zadanie 1 – NWW i NWD w jednym zestawie'
prompt: |
  (a) Dwie maszyny pakujące startują jednocześnie o godzinie **9:00**. Pierwsza kończy pakiet co **14 minut**, a druga co **21 minut**. O której godzinie znów zakończą pakiety jednocześnie?
  (b) Mamy **56 batoników** i **42 jabłka**. Chcemy przygotować największą możliwą liczbę jednakowych paczek bez reszty. Ile paczek powstanie?
hint: 'W (a) dwa cykle mają się znów spotkać (NWW), a w (b) dzielimy produkty równo na paczki (NWD).'
answer: |
  - **(a)** Szukamy $\text{NWW}(14, 21)$:
    $14 = 2 \cdot 7$, $21 = 3 \cdot 7$, więc $\text{NWW}(14, 21) = 2 \cdot 3 \cdot 7 = 42$ minuty.
    Oba urządzenia zgrają się ponownie o godzinie **9:42**.
  - **(b)** Szukamy $\text{NWD}(56, 42)$:
    $56 = 2 \cdot 2 \cdot 2 \cdot 7$, $42 = 2 \cdot 3 \cdot 7$, więc $\text{NWD}(56, 42) = 2 \cdot 7 = 14$.
    Powstanie **14 paczek** (w każdej po $4$ batoniki i $3$ jabłka).
```

```reveal
title: 'Zadanie 2 – ułamki zwykłe i dziesiętne razem'
prompt: 'Oblicz dokładnie wartość wyrażenia: $\left(1{,}5 - \frac{5}{6}\right) : 0{,}5$.'
hint: 'Ponieważ w nawiasie stoi ułamek $\frac{5}{6}$ (ma rozwinięcie okresowe!), zamień $1{,}5$ i $0{,}5$ na ułamki zwykłe.'
answer: |
  Zamieniamy ułamki dziesiętne na zwykłe: $1{,}5 = \frac{3}{2} = \frac{9}{6}$ oraz $0{,}5 = \frac{1}{2}$.
  1. Wnętrze nawiasu:
     $$\frac{9}{6} - \frac{5}{6} = \frac{4}{6} = \frac{2}{3}$$
  2. Dzielenie przez $\frac{1}{2}$ (czyli mnożenie przez $2$):
     $$\frac{2}{3} : \frac{1}{2} = \frac{2}{3} \cdot 2 = \frac{4}{3} = \mathbf{1\frac{1}{3}}$$
```

```reveal
title: 'Zadanie 3 – liczby ze znakami i odległość na osi'
prompt: 'Na osi liczbowej zaznaczono punkty $P = -2\frac{3}{4}$ oraz $Q = 1{,}25$. Oblicz: (a) odległość między punktami $P$ i $Q$, (b) wartość wyrażenia $P \cdot (-4) + Q$.'
hint: 'Zamień $-2\frac{3}{4}$ na $-2{,}75$ (albo oba na ułamki o mianowniku $4$). Pamiętaj, że minus razy minus daje plus!'
answer: |
  Zauważmy, że $P = -2\frac{3}{4} = -2{,}75$.
  - **(a) Odległość** (większa minus mniejsza):
    $$1{,}25 - (-2{,}75) = 1{,}25 + 2{,}75 = \mathbf{4}$$
  - **(b) Wartość wyrażenia**:
    - Najpierw mnożenie: $(-2{,}75) \cdot (-4) = +11$ (dwa minusy dają plus; $2 \cdot 4 + 0{,}75 \cdot 4 = 8 + 3 = 11$).
    - Potem dodawanie: $11 + 1{,}25 = \mathbf{12{,}25}$ (czyli $12\frac{1}{4}$).
```

```reveal
title: 'Zadanie 4 – potęgi, ułamki i kolejność działań'
prompt: 'Oblicz krok po kroku: $\left(1\frac{1}{2}\right)^2 + 0{,}4^2 - 12 : 4 \cdot 0{,}5$.'
hint: 'Najpierw zamień $1\frac{1}{2}$ na ułamek niewłaściwy przed podniesieniem do kwadratu, a ciąg $12 : 4 \cdot 0{,}5$ policz od lewej do prawej!'
answer: |
  1. Potęgi:
     - $\left(1\frac{1}{2}\right)^2 = \left(\frac{3}{2}\right)^2 = \frac{9}{4} = 2{,}25$
     - $0{,}4^2 = 0{,}4 \cdot 0{,}4 = 0{,}16$
  2. Dzielenie i mnożenie od lewej do prawej:
     $$12 : 4 \cdot 0{,}5 = 3 \cdot 0{,}5 = 1{,}5$$
  3. Dodawanie i odejmowanie od lewej do prawej:
     $$2{,}25 + 0{,}16 - 1{,}5 = 2{,}41 - 1{,}5 = \mathbf{0{,}91}$$
```

## Mini-quiz na rozgrzewkę przed sprawdzianem

```quiz
title: 'Mini-quiz przekrojowy z Rozdziału 1'
questions:
  - question: 'Która z poniższych liczb jest NAJWIĘKSZA?'
    options:
      - text: '$-\frac{2}{3}$'
        correct: true
      - text: '$-0{,}7$'
        feedback: 'Porównaj w zapisie dziesiętnym: -2/3 = -0,666..., więc leży bliżej zera (bardziej na prawo) niż -0,70.'
      - text: '$-0{,}75$'
        feedback: '-0,75 leży jeszcze bardziej na lewo niż -0,7.'
      - text: '$-\frac{4}{5}$'
        feedback: '-4/5 = -0,80 to najmniejsza liczba w tym zestawie!'
    explanation: 'Po zamianie na dziesiętne: -4/5 = -0,80 < -0,75 < -0,70 < -0,666... = -2/3. Najbliżej zera (największa) jest -2/3.'
  - question: 'Ile wynosi dokładna suma $0{,}25 + \frac{1}{6}$?'
    options:
      - text: '$\frac{5}{12}$'
        correct: true
      - text: '$0{,}41$'
        feedback: 'To tylko przybliżenie! Ułamek 1/6 ma rozwinięcie okresowe 0,1(6), więc dodajemy w ułamkach zwykłych.'
      - text: '$\frac{2}{10}$'
        feedback: '0,25 to 1/4 – sprowadź 1/4 i 1/6 do wspólnego mianownika 12.'
      - text: '$\frac{5}{24}$'
        feedback: 'We wspólnym mianowniku 24 to byłoby 6/24 + 4/24 = 10/24 = 5/12.'
    explanation: 'Zamieniamy 0,25 = 1/4. Sprowadzamy do mianownika 12: 1/4 + 1/6 = 3/12 + 2/12 = 5/12.'
  - question: 'Oblicz wartość wyrażenia $20 - 2 \cdot \left(\frac{3}{2}\right)^2$.'
    options:
      - text: '$15{,}5$'
        correct: true
      - text: '$11$'
        feedback: 'Pamiętaj, że (3/2)² = 9/4 = 2,25, a 2 · 2,25 = 4,5 (nie 9!).'
      - text: '$40{,}5$'
        feedback: 'Nie odejmuj 20 - 2 przed mnożeniem przez potęgę!'
      - text: '$17$'
        feedback: 'W (3/2)² podnosimy do kwadratu również mianownik: 9/4, nie 9/2.'
    explanation: 'Najpierw potęga (3/2)² = 9/4 = 2,25, potem mnożenie 2 · 2,25 = 4,5, na końcu odejmowanie 20 - 4,5 = 15,5.'
  - question: 'Ile wynosi iloraz $(-3{,}6) : (-0{,}12)$?'
    options:
      - text: '$30$'
        correct: true
      - text: '$-30$'
        feedback: 'Dzielisz dwie liczby ujemne – takie same znaki dają wynik dodatni!'
      - text: '$3$'
        feedback: 'Przesuwając przecinek o 2 miejsca w prawo dostajemy 360 : 12 = 30, a nie 36 : 12.'
      - text: '$0{,}3$'
        feedback: 'Dzielenie przez liczbę dużo mniejszą od 1 daje wynik większy od 3,6.'
    explanation: 'Dwa minusy dają plus. Przesuwamy przecinek o dwa miejsca w obu liczbach: 360 : 12 = 30.'
  - question: 'Która wartość jest najbliższa iloczynowi $29{,}8 \cdot 19{,}6$?'
    options:
      - text: '$600$'
        correct: true
      - text: '$60$'
        feedback: '30 · 20 = 600, nie 60 – brakuje jednego zera!'
      - text: '$6000$'
        feedback: 'To wynik 10 razy za duży: 30 · 20 ma dwa zera, czyli 600.'
      - text: '$50$'
        feedback: '30 + 20 = 50 to suma, a tu mamy mnożenie!'
    explanation: 'Oszacowanie: 29,8 ≈ 30 oraz 19,6 ≈ 20, więc 30 · 20 = 600 (dokładny wynik to 584,08).'
```

## Podsumowanie – checklista przed sprawdzianem

Jeśli potrafisz bez wahania odpowiedzieć „tak” na poniższe punkty, masz pełną gotowość do sprawdzianu:
- Wiesz, kiedy użyć **NWD**, a kiedy **NWW**, i umiesz rozłożyć liczby na czynniki pierwsze.
- Znasz najczęstsze zamiany ułamków i wiesz, że przy **okresowych** (jak $\frac{1}{3}, \frac{1}{6}$) przechodzimy na ułamki zwykłe.
- Pewnie porównujesz liczby ujemne, pilnujesz **podwójnego minusa** i liczysz odległość na osi jako $\text{większa} - \text{mniejsza}$.
- Odróżniasz $\left(\frac{a}{b}\right)^2$ od $\frac{a^2}{b}$, zamieniasz liczby mieszane przed potęgowaniem i liczysz działania równorzędne **od lewej do prawej**.
- Przed każdym większym rachunkiem robisz szybkie **szacowanie** rzędu wielkości!
