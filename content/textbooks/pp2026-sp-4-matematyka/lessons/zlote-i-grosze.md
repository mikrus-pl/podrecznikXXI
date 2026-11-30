---
title: 'Złote i grosze'
requirements: ["kl4-6.2.13", "kl4-6.1.1"]
minutes: 45
status: szkic
goals:
  - rozpoznasz polskie monety i banknoty oraz zamienisz złote na grosze i odwrotnie,
  - poprawnie zapiszesz i odczytasz ceny z przecinkiem (z uwzględnieniem zera na miejscu dziesiątek groszy),
  - dodasz i odejmiesz kwoty pieniężne oraz wydasz resztę szybką metodą dopełniania,
  - rozmienisz pieniądze na różne zestawy monet.
keywords: [złoty, grosz, monety, banknoty, ceny, wydawanie reszty, rozmienianie, zapis dziesiętny]
---

## Skarbonka Igora

Igor wysypał zawartość skarbonki na biurko. Na stole leży banknot **20 zł**, dwie monety po **2 zł**, trzy monety po **50 gr**, cztery po **20 gr**, jedna **10 gr** i trzy po **5 gr**. Igor chce kupić nowy komiks za **24,50 zł**. Czy pieniędzy ze skarbonki wystarczy?

Żeby to szybko policzyć, wystarczy pamiętać, jak polskie monety i banknoty łączą się w systemie dziesiętnym.

## Polskie monety, banknoty i setka groszy

W Polsce płacimy **złotymi (zł)** i **groszami (gr)**. Mamy w obiegu:
- **9 monet**: 1 gr, 2 gr, 5 gr, 10 gr, 20 gr, 50 gr, 1 zł, 2 zł, 5 zł,
- **6 banknotów**: 10 zł, 20 zł, 50 zł, 100 zł, 200 zł, 500 zł.

Najważniejsza zależność w całym portfelu jest jedna i bardzo prosta:

$$
1\text{ zł} = 100\text{ gr}
$$

Dzięki temu łatwo rozmienić 1 zł na mniejsze monety:
- $1\text{ zł} = 2 \cdot 50\text{ gr}$,
- $1\text{ zł} = 5 \cdot 20\text{ gr}$,
- $1\text{ zł} = 10 \cdot 10\text{ gr}$.

Policzmy teraz skarbonkę Igora, grupując najpierw złote, a potem grosze:

```derivation
title: Przykład – Liczymy zawartość skarbonki Igora
intro: 'Najpierw dodajemy złote, potem grosze, a na końcu zamieniamy nadmiar groszy na pełne złotówki.'
steps:
  - label: 'Krok 1 – Liczymy złote'
    text: 'Banknot $20\text{ zł}$ oraz dwie monety po $2\text{ zł}$:'
    eq: '20\text{ zł} + 2 \cdot 2\text{ zł} = 24\text{ zł}'
    op: 'Przechodzimy do monet groszowych'
    why: 'Osobne policzenie złotych i groszy chroni przed pomyłką.'
  - label: 'Krok 2 – Monety groszowe'
    text: 'Trzy po $50\text{ gr}$, cztery po $20\text{ gr}$, jedna $10\text{ gr}$ i trzy po $5\text{ gr}$:'
    eq: '3 \cdot 50 + 4 \cdot 20 + 10 + 3 \cdot 5'
    op: 'Wykonujemy mnożenia przed dodawaniem'
    why: 'Liczymy osobno każdy nominał: $3 \cdot 50 = 150$, $4 \cdot 20 = 80$ oraz $3 \cdot 5 = 15$.'
  - eq: '150 + 80 + 10 + 15 = 255'
    note: 'W skarbonce jest razem $255\text{ gr}$.'
    op: 'Zamieniamy $255\text{ gr}$ na złote i grosze'
    why: 'Każde $100\text{ gr}$ to $1\text{ zł}$, więc z $255\text{ gr}$ wydzielamy $200\text{ gr}$ ($2\text{ zł}$).'
  - label: 'Krok 3 – Zamiana groszy na złote i grosze'
    eq: '255\text{ gr} = 200\text{ gr} + 55\text{ gr}'
    op: 'Zapisujemy $200\text{ gr}$ jako $2\text{ zł}$'
    why: 'Ponieważ $1\text{ zł} = 100\text{ gr}$, dwie setki groszy tworzą dokładnie $2\text{ zł}$.'
  - eq: '200\text{ gr} + 55\text{ gr} = 2\text{ zł } 55\text{ gr}'
    op: 'Dodajemy otrzymane $2\text{ zł } 55\text{ gr}$ do wcześniejszych $24\text{ zł}$'
    why: 'Łączymy wszystkie pieniądze ze skarbonki w jedną kwotę.'
  - label: 'Krok 4 – Łączna kwota w skarbonce'
    eq: '24\text{ zł} + 2\text{ zł } 55\text{ gr} = 26\text{ zł } 55\text{ gr}'
result: 'Igor ma łącznie **$26\text{ zł } 55\text{ gr}$**! Na komiks za $24{,}50\text{ zł}$ spokojnie wystarczy, a w kieszeni zostanie mu jeszcze **$2\text{ zł } 5\text{ gr}$**.'
```

## Zapis z przecinkiem i pułapka zera

Na metkach w sklepach zamiast „26 zł 55 gr” widzisz zapis z przecinkiem: **26,55 zł**. Przed przecinkiem stoją **złote**, a po przecinku – zawsze **dwie cyfry na grosze** (dziesiątki groszy i jedności groszy).

Właśnie tu kryje się najczęstsza pułapka! Zobacz, jak wielka jest różnica między **2,05 zł** a **2,50 zł**.

```scene
model: matematyka/setka-dziesietna
title: Złotówka ze 100 groszy
caption: Tabliczka to 1 zł, pasek to 10 gr, kostka to 1 gr. Przeciągnij palcem po tabliczce, żeby ułożyć inną kwotę.
height: 460
params: { pieniadze: true }
controls:
  - { id: calosci, label: Złote, type: slider, min: 0, max: 4, value: 0 }
  - { id: dziesiate, label: Dziesięciogroszówki, type: slider, min: 0, max: 10, value: 10 }
  - { id: setne, label: Grosze, type: slider, min: 0, max: 9, value: 0 }
  - { id: porownaj, label: Druga kwota, type: toggle }
steps:
  - title: 1 zł = 100 gr
    text: 'Cała tabliczka to **1 zł**. Mieści 100 kostek po 1 gr – albo 10 pasków po 10 gr.'
    state: { porownaj: false, calosci: 0, dziesiate: 10, setne: 0, pieniadze: true, zero: false }
  - title: Pół złotówki
    text: '5 pasków po 10 gr to **50 gr**. Dwie takie połówki to 1 zł: $1\text{ zł} = 2 \cdot 50\text{ gr}$.'
    state: { porownaj: false, calosci: 0, dziesiate: 5, setne: 0, pieniadze: true, zero: false }
  - title: 4,50 zł
    text: '4 złote (żółte kwadraty) i 50 groszy: 5 dziesiątek groszy i 0 pojedynczych groszy – **4,50 zł**.'
    state: { porownaj: false, calosci: 4, dziesiate: 5, setne: 0, pieniadze: true, zero: false }
  - title: 4,05 zł
    text: '4 złote i tylko 5 groszy: pasków nie ma, więc zaraz po przecinku stoi **0** – **4,05 zł**.'
    state: { porownaj: false, calosci: 4, dziesiate: 0, setne: 5, pieniadze: true, zero: false }
  - title: Obok siebie
    text: 'Z lewej $4{,}05$ zł, z prawej $4{,}50$ zł. Złote są równe, ale 50 gr to dziesięć razy więcej niż 5 gr.'
    state: { porownaj: true, calosci: 4, dziesiate: 0, setne: 5, calosci2: 4, dziesiate2: 5, setne2: 0, pieniadze: true, zero: false, zero2: false }
  - title: 0,05 zł i 0,50 zł
    text: 'Bez złotówek widać to jeszcze lepiej: 5 kostek wobec 5 pasków.'
    state: { porownaj: true, calosci: 0, dziesiate: 0, setne: 5, calosci2: 0, dziesiate2: 5, setne2: 0, pieniadze: true, zero: false, zero2: false }
parts:
  - id: calosc
    name: Złotówka
    text: 'Cała tabliczka to **1 zł = 100 gr**.'
  - id: pasek
    name: Pasek – 10 gr
    text: 'Dziesięć kostek, czyli 10 groszy. Liczbę pasków piszemy zaraz po przecinku.'
  - id: kostka
    name: Kostka – 1 gr
    text: 'Jeden grosz, czyli $0{,}01$ zł. Pojedyncze grosze piszemy na drugim miejscu po przecinku.'
  - id: zapis
    name: Cena z przecinkiem
    text: 'Przed przecinkiem złote, po przecinku zawsze dwie cyfry groszy.'
```

```steps
title: 'Pułapka zera: 4,05 zł a 4,50 zł'
steps:
  - icon: 🪙
    text: 'Po przecinku mamy **dwa miejsca na grosze**: pierwsza cyfra oznacza dziesiątki groszy (monety po 10 gr), a druga – jedności groszy (monety po 1 gr).'
  - title: '4 zł 50 gr → 4,50 zł'
    text: '50 groszy to 5 dziesiątek groszy i 0 jedności groszy. Czasem na metce zobaczysz skrót **4,5 zł** – to dokładnie tyle samo co **4,50 zł**!'
  - title: '4 zł 5 gr → 4,05 zł'
    text: 'W 5 groszach jest **0 dziesiątek** groszy i 5 jedności groszy. Zero po przecinku pilnuje miejsca dziesiątek: **4,05 zł** = 405 gr.'
  - icon: 💡
    text: 'Zapis z przecinkiem bez przecinka daje liczbę groszy! Zobacz: **4,05 zł** → 405 gr, **4,50 zł** → 450 gr, **12,08 zł** → 1208 gr.'
```

```callout
kind: uwaga
title: Nie pomyl 0,05 zł z 0,50 zł!
text: '**0,05 zł** to tylko **5 groszy**, a **0,50 zł** (lub **0,5 zł**) to aż **50 groszy** – dziesięć razy więcej! Gdy wpisujesz grosze jednocyfrowe (od 1 gr do 9 gr), zawsze wstaw zero zaraz po przecinku: `0,01 zł`, `0,02 zł`, …, `0,09 zł`.'
```

## Dodawanie kwot i trik kasjera przy wydawaniu reszty

Gdy dodajesz dwie kwoty, dodaj osobno złote i osobno grosze – zobacz, jak to działa na przykładzie $7{,}85\text{ zł} + 4{,}40\text{ zł}$:

```derivation
title: Przykład – Dodawanie kwot 7,85 zł + 4,40 zł
intro: 'Dodajemy osobno złote i grosze, a gdy groszy uzbiera się co najmniej $100$, zamieniamy je na pełne złotówki.'
steps:
  - label: 'Krok 1 – Dodajemy złote'
    eq: '7\text{ zł} + 4\text{ zł} = 11\text{ zł}'
    op: 'Dodajemy osobno grosze'
    why: 'Łączymy $85\text{ gr}$ oraz $40\text{ gr}$.'
  - label: 'Krok 2 – Dodajemy grosze'
    eq: '85\text{ gr} + 40\text{ gr} = 125\text{ gr}'
    op: 'Zamieniamy $125\text{ gr}$ na złote i grosze'
    why: 'Ponieważ $125\text{ gr}$ to więcej niż $100\text{ gr}$, wydzielamy $1$ pełną złotówkę ($100\text{ gr}$) i zostaje $25\text{ gr}$.'
  - eq: '125\text{ gr} = 1\text{ zł } 25\text{ gr}'
    op: 'Dodajemy tę złotówkę i grosze do $11\text{ zł}$'
    why: 'Łączymy wszystkie złote i pozostałe grosze w jeden wynik.'
  - label: 'Krok 3 – Suma końcowa'
    eq: '11\text{ zł} + 1\text{ zł } 25\text{ gr} = 12{,}25\text{ zł}'
result: 'Łączna kwota wynosi **$12{,}25\text{ zł}$**.'
```

A jak szybko policzyć **resztę** w sklepie bez pisemnego pożyczania? Użyj tej samej sztuczki ze skokami, którą znasz już z obliczeń zegarowych! Kasjerzy nie odejmują od 20,00 zł w dół – oni **dopełniają cenę w górę** do pełnej kwoty!

```steps
title: 'Trik kasjera: zakupy za 13,65 zł, Pola płaci banknotem 20 zł'
steps:
  - icon: 🦘
    text: '**Krok 1 (skok do pełnej złotówki):** Od **13,65 zł** do **14,00 zł** brakuje $100 - 65 = \mathbf{35\text{ gr}}$ (czyli $0{,}35\text{ zł}$).'
  - icon: 💵
    text: '**Krok 2 (pełne złotówki):** Od **14,00 zł** do **20,00 zł** brakuje $20 - 14 = \mathbf{6\text{ zł}}$.'
  - title: Łączymy oba skoki!
    text: 'Reszta to $6\text{ zł} + 35\text{ gr} = \mathbf{6{,}35\text{ zł}}$. Sprawdź dodawaniem: $13{,}65 + 6{,}35 = 20{,}00\text{ zł}$!'
```

```callout
kind: zapamietaj
title: Złota reguła reszty
text: 'Jeśli cena plus reszta dają dokładnie kwotę zapłaconą kasjerowi, to reszta została wydana bezbłędnie! Metodą skoku do pełnej złotówki policzysz ją w kilka sekund w pamięci.'
```

## Twoja kolej

```match
title: Połącz zapis słowny lub grosze z zapisem w złotych
pairs:
  - { left: '305 gr', right: '3,05 zł' }
  - { left: '350 gr', right: '3,50 zł' }
  - { left: '12 zł 8 gr', right: '12,08 zł' }
  - { left: '1280 gr', right: '12,80 zł' }
  - { left: '50 gr', right: '0,50 zł' }
  - { left: '5 gr', right: '0,05 zł' }
```

```order
title: Od najniższej do najwyższej ceny
task: 'Ułóż poniższe ceny od najmniejszej do największej.'
items:
  - '2,09 zł'
  - '2,40 zł'
  - '2,45 zł'
  - '2,9 zł'
  - '3,05 zł'
```

```reveal
title: Zadanie 1 – liczymy skarbonkę Poli
prompt: 'Pola ma w skarbonce 3 monety po 5 zł, 4 monety po 50 gr, 6 monet po 20 gr oraz 3 monety po 5 gr. Ile złotych i groszy ma Pola?'
hint: 'Policz osobno złote z pięciozłotówek, a potem zamień wszystkie grosze na złote i grosze.'
steps:
  - label: 'Krok 1 – Liczymy złote (monety po $5\text{ zł}$)'
    eq: '3 \cdot 5\text{ zł} = 15\text{ zł}'
    op: 'Przechodzimy do policzenia wszystkich monet groszowych'
    why: 'Mamy $4$ monety po $50\text{ gr}$, $6$ monet po $20\text{ gr}$ oraz $3$ monety po $5\text{ gr}$.'
  - label: 'Krok 2 – Suma groszy'
    eq: '4 \cdot 50 + 6 \cdot 20 + 3 \cdot 5'
    op: 'Wykonujemy mnożenia dla każdego nominału'
    why: 'Najpierw liczymy $4 \cdot 50 = 200$, $6 \cdot 20 = 120$ oraz $3 \cdot 5 = 15$.'
  - eq: '200 + 120 + 15 = 335'
    note: 'Pola ma razem $335\text{ gr}$.'
    op: 'Zamieniamy $335\text{ gr}$ na złote i grosze'
    why: 'W $335$ groszach mieszczą się $3$ pełne setki groszy ($3\text{ zł}$) i zostaje $35\text{ gr}$.'
  - label: 'Krok 3 – Zamiana groszy na złote i grosze'
    eq: '335\text{ gr} = 3\text{ zł } 35\text{ gr}'
    op: 'Dodajemy otrzymaną kwotę do $15\text{ zł}$'
    why: 'Łączymy złote z pierwszego kroku i przeliczone grosze.'
  - label: 'Krok 4 – Łączna kwota w skarbonce'
    eq: '15\text{ zł} + 3{,}35\text{ zł} = 18{,}35\text{ zł}'
result: 'Pola ma w skarbonce **$18\text{ zł } 35\text{ gr}$**, czyli **$18{,}35\text{ zł}$**.'
```

```reveal
title: Zadanie 2 – reszta metodą kasjera
prompt: 'Zakupy w księgarni kosztowały 32,45 zł. Tata Igora zapłacił banknotem 50 zł. Oblicz resztę metodą skoku do pełnej złotówki.'
hint: 'Najpierw doskocz od 32,45 zł do 33,00 zł, a potem od 33,00 zł do 50,00 zł.'
steps:
  - label: 'Krok 1 – Skok do pełnej złotówki ($33{,}00\text{ zł}$)'
    text: 'Sprawdzamy, ile groszy brakuje od $45\text{ gr}$ do $100\text{ gr}$.'
    eq: '100 - 45 = 55'
    note: 'Od $32{,}45\text{ zł}$ do $33{,}00\text{ zł}$ brakuje $55\text{ gr}$ ($0{,}55\text{ zł}$).'
    op: 'Doskakujemy pełnymi złotówkami do banknotu $50{,}00\text{ zł}$'
    why: 'Od $33\text{ zł}$ łatwo policzyć, ile pełnych złotówek brakuje do $50\text{ zł}$.'
  - label: 'Krok 2 – Skok pełnymi złotówkami do $50{,}00\text{ zł}$'
    eq: '50 - 33 = 17'
    note: 'Brakuje $17\text{ zł}$.'
    op: 'Łączymy oba skoki w jedną resztę'
    why: 'Suma obu skoków daje całkowitą resztę do wydania.'
  - label: 'Krok 3 – Razem reszta'
    eq: '17\text{ zł} + 0{,}55\text{ zł} = 17{,}55\text{ zł}'
result: 'Reszta wynosi **$17{,}55\text{ zł}$**.'
```

```reveal
title: Zadanie 3 – na ile sposobów rozmienisz złotówkę?
prompt: 'Podaj trzy różne sposoby rozmienienia monety 1 zł wyłącznie na monety po 20 gr i po 10 gr (każdy sposób musi zawierać oba rodzaje monet).'
hint: 'Wybierz liczbę monet 20-groszowych (1, 2, 3 albo 4), a brakującą kwotę do 100 gr uzupełnij dziesięciogroszówkami.'
intro: 'Wybieramy liczbę monet po $20\text{ gr}$ (od $4$ do $1$), a brakującą część do $100\text{ gr}$ uzupełniamy dziesięciogroszówkami:'
steps:
  - label: 'Sposób 1 – Cztery monety po $20\text{ gr}$ ($80\text{ gr}$) i dwie po $10\text{ gr}$ ($20\text{ gr}$)'
    eq: '4 \cdot 20\text{ gr} + 2 \cdot 10\text{ gr} = 100\text{ gr}'
    op: 'Zamieniamy jedną monetę $20\text{ gr}$ na dwie po $10\text{ gr}$'
    why: 'Jedna dwudziestogroszówka ma taką samą wartość jak dwie dziesięciogroszówki, więc suma nadal wynosi $100\text{ gr}$.'
  - label: 'Sposób 2 – Trzy monety po $20\text{ gr}$ ($60\text{ gr}$) i cztery po $10\text{ gr}$ ($40\text{ gr}$)'
    eq: '3 \cdot 20\text{ gr} + 4 \cdot 10\text{ gr} = 100\text{ gr}'
    op: 'Ponownie zamieniamy jedną monetę $20\text{ gr}$ na dwie po $10\text{ gr}$'
    why: 'W ten sposób krok po kroku znajdujemy kolejny sposób rozmienienia.'
  - label: 'Sposób 3 – Dwie monety po $20\text{ gr}$ ($40\text{ gr}$) i sześć po $10\text{ gr}$ ($60\text{ gr}$)'
    eq: '2 \cdot 20\text{ gr} + 6 \cdot 10\text{ gr} = 100\text{ gr}'
    op: 'Jeszcze raz zamieniamy jedną $20\text{ gr}$ na dwie po $10\text{ gr}$'
    why: 'Sprawdzamy ostatnią możliwość z użyciem obu rodzajów monet.'
  - label: 'Sposób 4 – Jedna moneta $20\text{ gr}$ ($20\text{ gr}$) i osiem po $10\text{ gr}$ ($80\text{ gr}$)'
    eq: '1 \cdot 20\text{ gr} + 8 \cdot 10\text{ gr} = 100\text{ gr}'
result: 'Istnieją dokładnie **cztery** takie sposoby – wystarczy wybrać dowolne trzy z nich!'
```

## Sprawdź się

```quiz
title: Złote i grosze
questions:
  - question: 'Jak zapisać kwotę „sześć złotych osiem groszy” z użyciem przecinka?'
    options:
      - text: '6,08 zł'
        correct: true
      - text: '6,80 zł'
        feedback: '6,80 zł to sześć złotych osiemdziesiąt groszy.'
      - text: '6,8 zł'
        feedback: '6,8 zł oznacza tyle samo co 6,80 zł (osiem dziesiątek groszy).'
      - text: '60,8 zł'
    explanation: 'Osiem groszy to 0 dziesiątek groszy i 8 jedności groszy, dlatego wpisujemy zero po przecinku: 6,08 zł.'
  - question: 'Ile to jest 845 groszy?'
    options:
      - text: '8,45 zł'
        correct: true
      - text: '84,50 zł'
        feedback: '84,50 zł to aż 8450 groszy.'
      - text: '0,845 zł'
      - text: '8,045 zł'
    explanation: |
      Ponieważ $100\text{ gr} = 1\text{ zł}$, rozbijamy $845\text{ gr}$ na pełne setki groszy i resztę:

      $$
      845\text{ gr} = 800\text{ gr} + 45\text{ gr}
      $$

      $$
      800\text{ gr} + 45\text{ gr} = 8\text{ zł } 45\text{ gr}
      $$

      W zapisie z przecinkiem to $8{,}45\text{ zł}$.
  - question: 'Igor kupił bułkę za 1,40 zł i sok za 3,85 zł. Zapłacił banknotem 10 zł. Ile otrzymał reszty?'
    options:
      - text: '4,75 zł'
        correct: true
      - text: '5,25 zł'
        feedback: '5,25 zł to łączna cena zakupów, a pytamy o resztę z 10 zł!'
      - text: '4,85 zł'
        feedback: 'Sprawdź skok: od 5,25 zł do 6,00 zł brakuje 75 gr, a od 6,00 zł do 10,00 zł – 4 zł.'
      - text: '5,75 zł'
    explanation: |
      Najpierw dodajemy ceny obu produktów:

      $$
      1{,}40 + 3{,}85 = 5{,}25\text{ zł}
      $$

      Następnie liczymy resztę z $10\text{ zł}$ metodą skoków (od $5{,}25\text{ zł}$ do $6{,}00\text{ zł}$ brakuje $0{,}75\text{ zł}$, a od $6{,}00\text{ zł}$ do $10{,}00\text{ zł}$ brakuje $4{,}00\text{ zł}$):

      $$
      0{,}75 + 4{,}00 = 4{,}75\text{ zł}
      $$
  - question: 'Ile monet po 20 groszy potrzeba, aby uzbierać dokładnie 3 złote?'
    options:
      - text: '15 monet'
        correct: true
      - text: '5 monet'
        feedback: '5 monet po 20 gr to tylko 1 zł.'
      - text: '30 monet'
        feedback: '30 monet po 20 gr to aż 6 zł (po 10 gr byłoby 30 monet).'
      - text: '6 monet'
    explanation: |
      Na $1\text{ zł}$ ($100\text{ gr}$) wchodzi $5$ monet po $20\text{ gr}$:

      $$
      100 : 20 = 5
      $$

      Na $3\text{ zł}$ potrzeba $3$ razy tyle monet:

      $$
      3 \cdot 5 = 15
      $$
  - question: 'Która z poniższych kwot jest największa?'
    options:
      - text: '5,5 zł'
        correct: true
      - text: '5,49 zł'
        feedback: 'Dopisując zero na końcu, widzisz, że 5,5 zł = 5,50 zł, a 50 gr > 49 gr!'
      - text: '5,09 zł'
        feedback: '5,09 zł to 5 zł i tylko 9 gr.'
      - text: '5,05 zł'
    explanation: '5,5 zł = 5,50 zł, więc to o 1 grosz więcej niż 5,49 zł.'
```

## Podsumowanie

- **1 zł = 100 gr**. Zapis kwoty bez przecinka od razu podaje liczbę groszy (np. $7{,}08\text{ zł} = 708\text{ gr}$).
- Po przecinku stoją **dwie cyfry groszy**: nie myl `0,05 zł` (5 gr) z `0,50 zł` lub `0,5 zł` (50 gr).
- Przy dodawaniu kwot sumujemy osobno złote i grosze, zamieniając każdą setkę groszy na 1 zł.
- Resztę najłatwiej policzyć **metodą kasjera**: najpierw doskakujesz do pełnej złotówki, a potem do kwoty zapłaconej.
