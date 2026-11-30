---
title: "Szacowanie wartości pierwiastków i przybliżenia na kalkulatorze"
requirements: ["kl7-8.1.7", "kl7-8.1.8", "kl7-8.1.12"]
minutes: 45
status: szkic
goals:
  - 'oszacujesz bez kalkulatora, między jakimi kolejnymi liczbami całkowitymi leży dany pierwiastek kwadratowy lub sześcienny,'
  - 'ustalisz przybliżony przedział dla prostych wyrażeń z pierwiastkami (np. $2 + \sqrt{15}$ czy $10 - \sqrt{20}$),'
  - 'porównasz liczby zawierające pierwiastki z liczbami wymiernymi bez użycia kalkulatora,'
  - 'wyznaczysz i mądrze zaokrąglisz przybliżenie pierwiastka za pomocą kalkulatora w zadaniach praktycznych.'
keywords: [szacowanie, przybliżenie, pierwiastek, kolejne liczby całkowite, porównywanie liczb, kalkulator, zaokrąglanie]
---

## Ile wynosi bok tarasu o polu 50 m²?

Rodzice planują budowę kwadratowego tarasu o powierzchni $50\ \text{m}^2$. Z poprzedniej lekcji wiesz już, że dokładna długość boku tego tarasu wynosi $\sqrt{50}\ \text{m}$. Problem w tym, że $50$ nie jest kwadratem żadnej liczby naturalnej ani ułamka zwykłego – nie ma na liście $1, 4, 9, 16, 25, 36, 49, 64\ldots$

```scene
model: matematyka/pierwiastek-kwadrat-i-szacowanie
title: Taras o polu 50 m² – między dwoma kwadratami
caption: 'Niebieski kwadrat ma dokładnie zadane pole. Fioletowe obrysy to najbliższe kwadraty o całkowitych bokach – za mały i za duży.'
height: 440
params: { tryb: kwadrat, P: 50, pokaz: 1, jedn: m }
controls:
  - id: P
    label: Pole kwadratu
    type: choice
    value: 50
    options: [{ value: 50, label: '50' }, { value: 15, label: '15' }, { value: 80, label: '80' }]
steps:
  - title: Taras nie mieści się w kratkach
    text: 'Kwadrat o polu $50\ \text{m}^2$ ma bok $\sqrt{50}\ \text{m}$. Jego brzeg nie trafia w linię kratek – bok nie jest liczbą całkowitą.'
    state: { P: 50, pokaz: 0, jedn: m }
  - title: Za mały i za duży
    text: 'Kwadrat $7 \cdot 7 = 49$ jest ciut za mały, a kwadrat $8 \cdot 8 = 64$ – wyraźnie za duży. Skoro $49 < 50 < 64$, to $7 < \sqrt{50} < 8$.'
    state: { P: 50, pokaz: 1, jedn: m }
  - title: Bliżej siódemki
    text: 'Niebieski kwadrat ledwie wystaje poza kwadrat $7 \cdot 7$, bo $50$ różni się od $49$ tylko o $1$. Kalkulator potwierdza: $\sqrt{50} \approx 7{,}07$.'
    state: { P: 50, pokaz: 2, jedn: m }
  - title: Inny przykład
    text: 'Pole $80$ leży tuż pod $81 = 9 \cdot 9$ i daleko od $64 = 8 \cdot 8$. Dlatego $\sqrt{80}$ jest bardzo blisko $9$. Wybierz jeszcze pole $15$.'
    state: { P: 80, pokaz: 1, jedn: '' }
parts:
  - id: pole
    name: Kwadrat o zadanym polu
    text: 'Jego bok to dokładnie pierwiastek z pola – nawet jeśli nie da się go zapisać liczbą całkowitą.'
  - id: sasiedzi
    name: Sąsiednie kwadraty
    text: 'Największy kwadrat o całkowitym boku, który się mieści, i najmniejszy, który już wystaje. Ich boki to dwie kolejne liczby całkowite.'
  - id: bok
    name: Bok
    text: 'Leży między bokami sąsiednich kwadratów. Dokładniejsze przybliżenie podaje kalkulator.'
  - id: zapis
    name: Nierówność
    text: 'Najpierw porównujemy pola, potem – boki.'
```

Czy bez kalkulatora da się powiedzieć, jak długi jest ten bok? Oczywiście!
- Kwadrat o boku $7\ \text{m}$ ma pole $7^2 = 49\ \text{m}^2$ – to ciut za mało.
- Kwadrat o boku $8\ \text{m}$ ma pole $8^2 = 64\ \text{m}^2$ – to już wyraźnie za dużo.

Skoro $49 < 50 < 64$, to bok tarasu musi być dłuższy niż $7\ \text{m}$ i krótszy niż $8\ \text{m}$:
$$
7 < \sqrt{50} < 8
$$
Co więcej, ponieważ $50$ leży bardzo blisko $49$ (różnica to tylko $1$) i daleko od $64$ (różnica $14$), liczba $\sqrt{50}$ leży tuż za siódemką! Kalkulator potwierdza naszą intuicję: $\sqrt{50} \approx 7{,}071$.

## Metoda „kanapki” – sąsiednie kwadraty i sześciany

Żeby bez kalkulatora ustalić, między jakimi **kolejnymi liczbami całkowitymi** leży pierwiastek, wystarczy zamknąć liczbę podpierwiastkową w „kanapce” między dwoma sąsiednimi kwadratami (dla $\sqrt{\phantom{x}}$) lub sąsiednimi sześcianami (dla $\sqrt[3]{\phantom{x}}$).

```scene
model: matematyka/pierwiastek-kwadrat-i-szacowanie
title: Kanapka na osi liczbowej
caption: 'Nad osią stoją kwadraty (dla pierwiastka sześciennego – sześciany) liczb całkowitych. Wybierz przykład i odsłaniaj kolejne etapy suwakiem.'
height: 420
params: { tryb: os, wyr: '110', pokaz: 0 }
controls:
  - id: wyr
    label: Pierwiastek
    type: choice
    value: '110'
    options:
      - { value: '110', label: '√110' }
      - { value: '50', label: '√50' }
      - { value: '80', label: '√80' }
      - { value: '30,3', label: '∛30' }
      - { value: '-50,3', label: '∛(−50)' }
  - { id: pokaz, label: Odsłoń, type: slider, min: 0, max: 3, step: 1, value: 0 }
steps:
  - title: Pytanie
    text: 'Między jakimi kolejnymi liczbami całkowitymi leży $\sqrt{110}$? Nad każdą liczbą na osi stoi jej kwadrat – poszukaj miejsca dla $110$.'
    state: { wyr: '110', pokaz: 0 }
  - title: Dwa sąsiednie kwadraty
    text: 'Liczba $110$ mieści się między $100$ a $121$, czyli między kwadratami liczb $10$ i $11$: $100 < 110 < 121$.'
    state: { wyr: '110', pokaz: 1 }
  - title: Wniosek dla pierwiastka
    text: 'Skoro $100 < 110 < 121$, to $\sqrt{100} < \sqrt{110} < \sqrt{121}$, czyli $10 < \sqrt{110} < 11$. Punkt leży między $10$ a $11$.'
    state: { wyr: '110', pokaz: 2 }
  - title: Pierwiastek sześcienny
    text: 'Teraz nad osią stoją **sześciany**. $27 < 30 < 64$, więc $3 < \sqrt[3]{30} < 4$ – i to tuż za trójką, bo $30$ jest blisko $27$.'
    state: { wyr: '30,3', pokaz: 2 }
  - title: Liczba ujemna
    text: 'Dla $\sqrt[3]{-50}$ patrzymy na lewą stronę osi: $-64 < -50 < -27$, więc $-4 < \sqrt[3]{-50} < -3$.'
    state: { wyr: '-50,3', pokaz: 2 }
  - title: Co pokaże kalkulator?
    text: '$\sqrt{50}$ leży tuż za siódemką: kalkulator podaje $7{,}0710\ldots$, czyli po zaokrągleniu do części setnych $7{,}07$.'
    state: { wyr: '50', pokaz: 3 }
parts:
  - id: sasiedzi
    name: Kwadraty i sześciany
    text: 'Potęgi liczb z osi. Dwie sąsiednie, między które trafia liczba spod pierwiastka, tworzą „kanapkę”.'
  - id: os
    name: Oś liczbowa
    text: 'Na osi szukamy miejsca pierwiastka – między dwiema kolejnymi liczbami całkowitymi.'
  - id: punkt
    name: Pierwiastek na osi
    text: 'Leży tym bliżej jednej z liczb całkowitych, im bliżej jej kwadratu (sześcianu) jest liczba spod pierwiastka.'
  - id: zapis
    name: Nierówności
    text: 'Najpierw nierówność dla liczb pod pierwiastkiem, potem – dla samych pierwiastków.'
```

```steps
title: Jak oszacować pierwiastek między dwiema liczbami całkowitymi?
steps:
  - icon: '🔍'
    title: 'Przykład 1 – pierwiastek kwadratowy $\sqrt{110}$'
    text: 'Szukamy sąsiednich kwadratów liczb całkowitych otaczających $110$. Są to $10^2 = 100$ i $11^2 = 121$. Zapisujemy: $100 < 110 < 121$, więc $\sqrt{100} < \sqrt{110} < \sqrt{121}$, czyli $10 < \sqrt{110} < 11$.'
  - icon: '📦'
    title: 'Przykład 2 – pierwiastek sześcienny $\sqrt[3]{30}$'
    text: 'Tu szukamy sąsiednich **sześcianów**! Mamy $3^3 = 27$ oraz $4^3 = 64$. Ponieważ $27 < 30 < 64$, otrzymujemy $3 < \sqrt[3]{30} < 4$ (i to bardzo blisko $3$, bo $30$ jest tuż obok $27$).'
  - icon: '❄️'
    title: 'Przykład 3 – pierwiastek sześcienny z liczby ujemnej $\sqrt[3]{-50}$'
    text: 'Najpierw szacujemy $\sqrt[3]{50}$: skoro $27 < 50 < 64$, to $3 < \sqrt[3]{50} < 4$. Teraz dopisujemy minus i pamiętamy o odwróceniu nierówności na osi liczbowej: $-4 < \sqrt[3]{-50} < -3$!'
done: Metoda kanapki działa bezbłędnie!
```

```callout
kind: wskazowka
title: Która z dwóch liczb całkowitych jest bliżej?
text: 'Jeśli zadanie pyta, jaka liczba całkowita leży **najbliżej** np. $\sqrt{80}$, sprawdź kwadrat połowy przedziału, czyli $8{,}5^2 = 72{,}25$ (albo po prostu zauważ, że $80$ leży o $1$ od $81$, a aż o $16$ od $64$). Widać natychmiast, że $\sqrt{80}$ jest bardzo blisko $9$!'
```

## Szacowanie prostych wyrażeń z pierwiastkami

Co zrobić, gdy pierwiastek nie stoi sam, lecz w wyrażeniu takim jak $2 + \sqrt{15}$ albo $10 - \sqrt{20}$? Szacujemy najpierw sam pierwiastek, a potem wykonujemy działanie na końcach przedziału!

```scene
model: matematyka/pierwiastek-kwadrat-i-szacowanie
title: Skok o pierwiastek – szacowanie wyrażeń
caption: 'Przerywany łuk to przesunięcie o pierwiastek: w prawo przy dodawaniu, w lewo przy odejmowaniu.'
height: 420
params: { tryb: os, wyr: '15,2,2', pokaz: 2 }
controls:
  - id: wyr
    label: Wyrażenie
    type: choice
    value: '15,2,2'
    options:
      - { value: '15,2,2', label: '2 + √15' }
      - { value: '20,2,10,-', label: '10 − √20' }
steps:
  - title: Najpierw sam pierwiastek
    text: '$9 < 15 < 16$, więc $3 < \sqrt{15} < 4$ – „trzy z kawałkiem”.'
    state: { wyr: '15,2,2', pokaz: 2 }
  - title: Dodajemy 2
    text: 'Startujemy z $2$ i skaczemy w prawo o $\sqrt{15}$. Skok jest dłuższy niż $3$ i krótszy niż $4$, więc lądujemy między $5$ a $6$: $5 < 2 + \sqrt{15} < 6$.'
    state: { wyr: '15,2,2', pokaz: 4 }
  - title: Teraz odejmowanie
    text: '$16 < 20 < 25$, więc $4 < \sqrt{20} < 5$ – „cztery z kawałkiem”.'
    state: { wyr: '20,2,10,-', pokaz: 2 }
  - title: Od 10 cofamy się o pierwiastek
    text: 'Skok w lewo jest dłuższy niż $4$, więc lądujemy na lewo od $6$. Jest krótszy niż $5$, więc na prawo od $5$. Zatem $5 < 10 - \sqrt{20} < 6$.'
    state: { wyr: '20,2,10,-', pokaz: 4 }
parts:
  - id: punkt
    name: Sam pierwiastek
    text: 'Najpierw zamykamy go między dwiema kolejnymi liczbami całkowitymi.'
  - id: wyrazenie
    name: Wyrażenie z pierwiastkiem
    text: 'Skok o pierwiastek zaczyna się w liczbie stojącej przed nim. Przy odejmowaniu większy skok daje mniejszy wynik.'
  - id: sasiedzi
    name: Sąsiednie kwadraty
    text: 'Kwadraty liczb całkowitych, między którymi leży liczba spod pierwiastka.'
  - id: zapis
    name: Nierówności
    text: 'Pierwsza linia szacuje pierwiastek, druga – całe wyrażenie.'
```

```derivation
title: 'Przykład A – szacowanie wyrażenia z dodawaniem pierwiastka'
intro: 'Między jakimi kolejnymi liczbami całkowitymi leży liczba $2 + \sqrt{15}$?'
steps:
  - label: 'Krok 1 – Szacowanie samego pierwiastka $\sqrt{15}$'
    text: 'Szukamy sąsiednich kwadratów liczb całkowitych otaczających $15$ ($3^2 = 9$ oraz $4^2 = 16$).'
    eq: '9 < 15 < 16'
    op: 'Wyciągamy pierwiastek kwadratowy z każdej części nierówności'
    why: 'Im większa liczba pod pierwiastkiem, tym większy jej pierwiastek kwadratowy.'
  - eq: '3 < \sqrt{15} < 4'
    op: 'Dodajemy $2$ do każdej części nierówności'
    why: 'Dodanie tej samej liczby przesuwa wszystkie trzy wartości na osi o $2$ jednostki w prawo.'
  - label: 'Krok 2 – Dodanie dwójki do końców przedziału'
    eq: '2 + 3 < 2 + \sqrt{15} < 2 + 4'
    op: 'Obliczamy sumy po lewej i prawej stronie'
    why: 'Dostajemy dwie kolejne liczby całkowite: $5$ oraz $6$.'
  - eq: '5 < 2 + \sqrt{15} < 6'
result: 'Wyrażenie $2 + \sqrt{15}$ leży między **$5$** a **$6$**.'
```

```derivation
title: 'Przykład B – szacowanie wyrażenia z odejmowaniem pierwiastka'
intro: 'Między jakimi kolejnymi liczbami całkowitymi leży liczba $10 - \sqrt{20}$?'
steps:
  - label: 'Krok 1 – Szacowanie samego pierwiastka $\sqrt{20}$'
    text: 'Szukamy sąsiednich kwadratów otaczających liczbę $20$ ($4^2 = 16$ oraz $5^2 = 25$).'
    eq: '16 < 20 < 25'
    op: 'Wyciągamy pierwiastek kwadratowy z każdej części nierówności'
    why: 'Wiemy dzięki temu, że $\sqrt{20}$ to „cztery z kawałkiem”.'
  - eq: '4 < \sqrt{20} < 5'
    op: 'Odejmujemy $\sqrt{20}$ od liczby $10$ – uważamy na kolejność końców!'
    why: 'Gdybyśmy odjęli dokładnie $4$, zostałoby $10 - 4 = 6$; ponieważ odejmujemy trochę więcej niż $4$, zostanie mniej niż $6$, ale więcej niż $10 - 5 = 5$.'
  - label: 'Krok 2 – Zapisanie przedziału dla $10 - \sqrt{20}$'
    eq: '10 - 5 < 10 - \sqrt{20} < 10 - 4'
    op: 'Obliczamy obie różnice na krańcach przedziału'
    why: 'Otrzymujemy dwie kolejne liczby całkowite: $5$ oraz $6$.'
  - eq: '5 < 10 - \sqrt{20} < 6'
result: 'Wyrażenie $10 - \sqrt{20}$ leży między **$5$** a **$6$**.'
```

```callout
kind: uwaga
title: Ostrożnie z mnożeniem nierówności!
text: |-
  Gdy szacujesz $2\sqrt{10}$, z nierówności $3 < \sqrt{10} < 4$ po pomnożeniu przez $2$ dostajesz $6 < 2\sqrt{10} < 8$. To za szeroki przedział – nie wiesz jeszcze, czy liczba leży między $6$ a $7$, czy między $7$ a $8$!

  Jak to rozstrzygnąć? Podnieś $2\sqrt{10}$ do kwadratu:

  $$
  (2\sqrt{10})^2 = 2^2 \cdot (\sqrt{10})^2
  $$

  $$
  4 \cdot 10 = 40
  $$

  Skoro $36 < 40 < 49$ (czyli $6^2 < 40 < 7^2$), to liczba $2\sqrt{10}$ leży między $6$ a $7$:

  $$
  6 < 2\sqrt{10} < 7
  $$
```

## Porównywanie liczb bez kalkulatora

Jak porównać $\sqrt{20}$ z liczbą $4{,}5$ albo $\sqrt[3]{100}$ z liczbą $5$? Najprostsza zasada brzmi: **zapisz obie liczby w tej samej postaci** – czyli podnieś liczbę bez pierwiastka do kwadratu (lub sześcianu) i wstaw ją pod znak pierwiastka!

| Para do porównania | Zamiana na wspólną postać | Wniosek |
| :--- | :--- | :--- |
| $6$ oraz $\sqrt{35}$ | $6 = \sqrt{36}$ | $\sqrt{36} > \sqrt{35}$, czyli $6 > \sqrt{35}$ |
| $\sqrt{20}$ oraz $4{,}5$ | $4{,}5^2 = 20{,}25$, więc $4{,}5 = \sqrt{20{,}25}$ | $\sqrt{20} < \sqrt{20{,}25}$, czyli $\sqrt{20} < 4{,}5$ |
| $\sqrt[3]{100}$ oraz $5$ | $5^3 = 125$, więc $5 = \sqrt[3]{125}$ | $\sqrt[3]{100} < \sqrt[3]{125}$, czyli $\sqrt[3]{100} < 5$ |
| $-3$ oraz $-\sqrt{10}$ | $-3 = -\sqrt{9}$ | Na osi $-\sqrt{9}$ leży bardziej w prawo niż $-\sqrt{10}$, więc $-3 > -\sqrt{10}$ |

## Kalkulator i mądre zaokrąglanie

Większość pierwiastków (takich jak $\sqrt{2}$, $\sqrt{3}$, $\sqrt{50}$, $\sqrt[3]{30}$) ma **nieskończone, nieokresowe rozwinięcie dziesiętne** – cyfry po przecinku ciągną się w nieskończoność bez powtarzającego się wzoru (to tzw. liczby niewymierne). Kalkulator wyświetla tylko pierwsze $8$–$10$ cyfr:
- $\sqrt{2} \approx 1{,}41421356\ldots$
- $\sqrt{3} \approx 1{,}73205080\ldots$
- $\sqrt{50} \approx 7{,}07106781\ldots$
- $\sqrt[3]{30} \approx 3{,}10723250\ldots$

Gdy zaokrąglamy wynik z kalkulatora do ustalonego rzędu (np. do części setnych), patrzymy na **następną cyfrę**: jeśli to $0, 1, 2, 3, 4$ – zaokrąglamy w dół; jeśli $5, 6, 7, 8, 9$ – w górę.
- $\sqrt{50} \approx 7{,}07$ (bo trzecia cyfra po przecinku to $1$),
- $\sqrt[3]{30} \approx 3{,}11$ (bo trzecia cyfra po przecinku to $7$).

```callout
kind: zapamietaj
title: W zadaniach z życia zaokrąglaj z głową!
text: 'Załóżmy, że chcemy ogrodzić kwadratowy ogródek o polu $50\ \text{m}^2$ siatką sprzedawaną wyłącznie w pełnych metrach. Bok wynosi $\sqrt{50} \approx 7{,}071\ \text{m}$, więc cały obwód to $4 \cdot 7{,}071 \approx 28{,}28\ \text{m}$. Zwykłe zaokrąglenie dałoby $28\ \text{m}$, ale wtedy zabraknie $28\ \text{cm}$ ogrodzenia! W praktyce trzeba więc zaokrąglić **w górę** i kupić **$29\ \text{m}$** siatki.'
```

## Ćwiczenia praktyczne

```order
task: 'Ułóż liczby w kolejności od NAJMNIEJSZEJ do NAJWIĘKSZEJ (bez użycia kalkulatora!).'
items:
  - '$\sqrt[3]{20}$'
  - '$3$'
  - '$\sqrt{12}$'
  - '$3{,}5$'
  - '$\sqrt{15}$'
```

```reveal
title: Zadanie 1 – między jakimi liczbami całkowitymi?
prompt: 'Znajdź dwie kolejne liczby całkowite, między którymi leży każda z liczb: a) $\sqrt{75}$, b) $\sqrt[3]{150}$, c) $4 + \sqrt{30}$, d) $12 - \sqrt{50}$.'
hint: 'Najpierw znajdź sąsiednie kwadraty lub sześciany dla samego pierwiastka, a w podpunkcie d) pamiętaj, że odejmowanie „siedmiu z kawałkiem” od $12$ daje „cztery z kawałkiem”.'
steps:
  - label: 'Podpunkt a) – Szacowanie $\sqrt{75}$'
    eq: '64 < 75 < 81'
    op: 'Wyciągamy pierwiastek kwadratowy ($8^2 = 64$, $9^2 = 81$)'
    why: 'Liczba $75$ leży między kwadratami liczb $8$ i $9$.'
  - eq: '8 < \sqrt{75} < 9'
    op: 'Przechodzimy do pierwiastka sześciennego w podpunkcie b)'
    why: 'Dla $\sqrt[3]{150}$ szukamy dwóch sąsiednich sześcianów.'
  - label: 'Podpunkt b) – Szacowanie $\sqrt[3]{150}$'
    eq: '125 < 150 < 216'
    op: 'Wyciągamy pierwiastek sześcienny ($5^3 = 125$, $6^3 = 216$)'
    why: 'Liczba $150$ mieści się między sześcianami liczb $5$ i $6$.'
  - eq: '5 < \sqrt[3]{150} < 6'
    op: 'Przechodzimy do podpunktu c) – szacujemy najpierw $\sqrt{30}$'
    why: 'Zamykamy liczbę $30$ między sąsiednimi kwadratami $25$ i $36$.'
  - label: 'Podpunkt c) – Szacowanie $4 + \sqrt{30}$'
    eq: '25 < 30 < 36'
    op: 'Wyciągamy pierwiastek kwadratowy ($5^2 = 25$, $6^2 = 36$)'
    why: 'Dostajemy przedział dla samego pierwiastka.'
  - eq: '5 < \sqrt{30} < 6'
    op: 'Dodajemy $4$ do każdej części nierówności'
    why: 'Oba krańce przedziału przesuwają się o $4$ w górę: $4 + 5 = 9$ i $4 + 6 = 10$.'
  - eq: '9 < 4 + \sqrt{30} < 10'
    op: 'Przechodzimy do podpunktu d) – szacujemy najpierw $\sqrt{50}$'
    why: 'Zamykamy liczbę $50$ między sąsiednimi kwadratami $49$ i $64$.'
  - label: 'Podpunkt d) – Szacowanie $12 - \sqrt{50}$'
    eq: '49 < 50 < 64'
    op: 'Wyciągamy pierwiastek kwadratowy ($7^2 = 49$, $8^2 = 64$)'
    why: 'Wiemy teraz, że $\sqrt{50}$ to „siedem z kawałkiem”.'
  - eq: '7 < \sqrt{50} < 8'
    op: 'Odejmujemy $\sqrt{50}$ od $12$'
    why: 'Odejmując więcej niż $7$, dostajemy mniej niż $12 - 7 = 5$, a odejmując mniej niż $8$, dostajemy więcej niż $12 - 8 = 4$.'
  - eq: '4 < 12 - \sqrt{50} < 5'
result: 'a) między **$8$ a $9$**, b) między **$5$ a $6$**, c) między **$9$ a $10$**, d) między **$4$ a $5$**.'
```

```reveal
title: Zadanie 2 – wykładzina i listwy w pokoju (z kalkulatorem)
prompt: 'Kwadratowy pokój ma powierzchnię $20\ \text{m}^2$. a) Używając kalkulatora, oblicz długość boku pokoju z dokładnością do $1\ \text{cm}$ (czyli do $0{,}01\ \text{m}$). b) Listwy przypodłogowe sprzedaje się w odcinkach o długości $2\ \text{m}$ (nie odliczamy drzwi). Ile sztuk listew trzeba kupić, aby starczyło na cały obwód pokoju?'
hint: 'Oblicz $\sqrt{20}$ na kalkulatorze, pomnóż przez $4$, a potem sprawdź, ile pełnych dwumetrowych listew pokryje ten obwód.'
steps:
  - label: 'Podpunkt a) – Długość boku pokoju z kalkulatora'
    eq: '\sqrt{20} \approx 4{,}4721\ \text{m}'
    op: 'Zaokrąglamy do części setnych ($0{,}01\ \text{m} = 1\ \text{cm}$)'
    why: 'Trzecia cyfra po przecinku to $2 < 5$, więc zaokrąglamy w dół.'
  - eq: 'a \approx 4{,}47\ \text{m}'
    op: 'Obliczamy obwód kwadratowego pokoju ($4 \cdot a$)'
    why: 'Do mnożenia przez $4$ bierzemy dokładniejsze przybliżenie $4{,}4721\ \text{m}$, aby uniknąć błędu zaokrąglenia.'
  - label: 'Podpunkt b) – Obwód pokoju'
    eq: '\text{Obw} \approx 4 \cdot 4{,}4721\ \text{m}'
    op: 'Wykonujemy mnożenie i zaokrąglamy do części setnych'
    why: 'Poznajemy łączną długość potrzebnych listew.'
  - eq: '\text{Obw} \approx 17{,}89\ \text{m}'
    op: 'Sprawdzamy, ile dwumetrowych listew pokryje $17{,}89\ \text{m}$'
    why: 'Osiem listew to $8 \cdot 2\ \text{m} = 16\ \text{m}$ (za mało), a dziewięć listew wystarczy z małym zapasem.'
  - label: 'Liczba potrzebnych listew'
    eq: '9 \cdot 2\ \text{m} = 18\ \text{m} > 17{,}89\ \text{m}'
result: 'a) Bok pokoju ma około **$4{,}47\ \text{m}$**. b) Trzeba kupić **$9$ listew**.'
```

## Sprawdź się

```quiz
title: Sprawdź umiejętność szacowania i porównywania pierwiastków
questions:
  - question: 'Między jakimi kolejnymi liczbami całkowitymi leży liczba $\sqrt{130}$?'
    options:
      - text: 'Między $11$ a $12$'
        correct: true
      - text: 'Między $10$ a $11$'
        feedback: 'Sprawdź kwadraty: $11^2 = 121$, a $130 > 121$, więc $\sqrt{130}$ jest większe niż $11$!'
      - text: 'Między $12$ a $13$'
        feedback: 'Sprawdź: $12^2 = 144$, a $130 < 144$, więc $\sqrt{130}$ jest mniejsze niż $12$.'
      - text: 'Między $64$ a $66$'
        feedback: 'Pierwiastek kwadratowy to nie dzielenie przez $2$! Szukamy liczby, której kwadrat daje około $130$.'
  - question: 'Między jakimi kolejnymi liczbami całkowitymi leży liczba $\sqrt[3]{70}$?'
    options:
      - text: 'Między $4$ a $5$'
        correct: true
      - text: 'Między $8$ a $9$'
        feedback: 'To byłby przedział dla pierwiastka kwadratowego $\sqrt{70}$, a tu mamy pierwiastek **sześcienny**! Sprawdź sześciany: $4^3 = 64$ i $5^3 = 125$.'
      - text: 'Między $3$ a $4$'
        feedback: 'Sprawdź: $4^3 = 64 < 70$, więc $\sqrt[3]{70}$ musi być większe od $4$.'
      - text: 'Między $23$ a $24$'
        feedback: 'Pierwiastek sześcienny to nie dzielenie przez $3$! Porównujemy $70$ z sześcianami kolejnych liczb.'
  - question: 'Między jakimi kolejnymi liczbami całkowitymi leży wyrażenie $15 - \sqrt{40}$?'
    options:
      - text: 'Między $8$ a $9$'
        correct: true
      - text: 'Między $9$ a $10$'
        feedback: 'Ponieważ $6 < \sqrt{40} < 7$, odejmujesz od $15$ więcej niż $6$, więc wynik będzie mniejszy niż $15 - 6 = 9$!'
      - text: 'Między $6$ a $7$'
        feedback: 'Między $6$ a $7$ leży sam $\sqrt{40}$, a my jeszcze odejmujemy go od $15$.'
      - text: 'Między $7$ a $8$'
        feedback: 'Odejmujesz mniej niż $7$, więc wynik jest większy niż $15 - 7 = 8$.'
  - question: 'Która z poniższych nierówności jest PRAWDZIWA?'
    options:
      - text: '$\sqrt{30} < 5{,}5$'
        correct: true
      - text: '$\sqrt{30} > 5{,}5$'
        feedback: 'Oblicz kwadrat: $5{,}5^2 = 30{,}25 > 30$, więc $5{,}5 = \sqrt{30{,}25}$ jest większe niż $\sqrt{30}$!'
      - text: '$\sqrt[3]{200} > 6$'
        feedback: 'Sprawdź sześcian: $6^3 = 216 > 200$, więc $\sqrt[3]{200} < 6$.'
      - text: '$-\sqrt{15} > -3$'
        feedback: 'Liczba $-\sqrt{15}$ jest mniejsza od $-3{,}8$, więc leży na osi na lewo od $-3$, czyli $-\sqrt{15} < -3$.'
  - question: 'Kalkulator pokazał $\sqrt{19} \approx 4{,}3588989$. Jak wygląda zaokrąglenie tej liczby do części setnych?'
    options:
      - text: '$4{,}36$'
        correct: true
      - text: '$4{,}35$'
        feedback: 'Trzecia cyfra po przecinku (cyfra tysięcznych) to $8 \ge 5$, więc zaokrąglamy w górę do $4{,}36$!'
      - text: '$4{,}4$'
        feedback: 'To zaokrąglenie do części dziesiątych, a pytanie dotyczy części setnych (dwóch cyfr po przecinku).'
      - text: '$4{,}359$'
        feedback: 'To zaokrąglenie do części tysięcznych (trzech cyfr po przecinku).'
```

## Podsumowanie

- Aby oszacować $\sqrt{a}$, szukamy dwóch sąsiednich **kwadratów** liczb całkowitych otaczających $a$ (np. z nierówności $49 < 50 < 64$ wynika, że $7 < \sqrt{50} < 8$).
- Aby oszacować $\sqrt[3]{a}$, szukamy dwóch sąsiednich **sześcianów** (np. z nierówności $27 < 30 < 64$ wynika, że $3 < \sqrt[3]{30} < 4$).
- Szacując wyrażenia typu $c - \sqrt{a}$, najpierw zamykamy $\sqrt{a}$ między dwiema liczbami całkowitymi, a potem pamiętamy, że odjęcie większej liczby daje mniejszy wynik.
- Porównując pierwiastek z liczbą wymierną, zamieniamy liczbę wymierną na pierwiastek (podnosząc ją do kwadratu lub sześcianu).
- W zadaniach praktycznych (np. zakup siatki, listew, farby) sprawdzamy sens wyniku – czasem trzeba zaokrąglić w górę, by nie zabrakło materiału.
