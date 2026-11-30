---
title: 'Kolejność wykonywania działań'
requirements: ["kl4-6.1.36"]
minutes: 90
status: szkic
goals:
  - zrozumiesz, dlaczego matematyka wymaga ustalonej kolejności działań,
  - wykonasz w dobrej kolejności działania z dodawaniem, odejmowaniem, mnożeniem, dzieleniem, potęgami i nawiasami,
  - unikniesz pułapek z odejmowaniem przed dodawaniem oraz dzieleniem przed mnożeniem,
  - zapiszesz rozwiązanie zadania tekstowego za pomocą jednego wyrażenia z nawiasami.
keywords: [kolejność działań, nawiasy, potęgowanie, mnożenie, dzielenie, wyrażenie arytmetyczne]
---

## Rachunek w piekarni – skąd biorą się te reguły?

Antek i Pola poszli do piekarni. Kupili **1 bochenek chleba za 6 zł** oraz **3 drożdżówki po 4 zł** każda. Ile zapłacili przy kasie?

Każdy policzy bez wahania: 3 drożdżówki kosztują $3 \cdot 4 = 12\text{ zł}$, do tego chleb za 6 zł, razem **18 zł**. Zapiszmy ten rachunek jednym wyrażeniem:

$$
6 + 3 \cdot 4
$$

Co by się stało, gdyby ktoś policzył to od lewej do prawej, najpierw dodając $6 + 3 = 9$, a potem mnożąc $9 \cdot 4 = 36\text{ zł}$? Zapłaciłby za cztery chleby zamiast jednego!

Dlaczego mnożenie wygrywa z dodawaniem, a potęga wygrywa nawet z mnożeniem? Bo mnożenie to **ściślejsza paczka** (skrócony zapis powtarzanego dodawania), a **potęga** jest jeszcze ściślejszą paczką (skróconym zapisem powtarzanego mnożenia)!

```derivation
title: 'Dlaczego mnożenie i potęgowanie liczymy wcześniej?'
intro: 'Rozpakujmy dwa rachunki: $6 + 3 \cdot 4$ oraz $2 \cdot 3^2$.'
steps:
  - label: 'Przykład a) – Rachunek z piekarni'
    eq: '6 + 3 \cdot 4'
    op: 'Rozpakowujemy mnożenie $3 \cdot 4$ jako powtarzane dodawanie'
    why: 'Trzy drożdżówki po $4\text{ zł}$ to paczka $4 + 4 + 4$, która trzyma się razem.'
  - eq: '6 + (4 + 4 + 4)'
    op: 'Obliczamy wartość tej paczki'
    why: 'Trzy czwórki dają razem $12$.'
  - eq: '6 + 12'
    op: 'Dodajemy cenę chleba i drożdżówek'
    why: 'Zostało już tylko zwykłe dodawanie.'
  - eq: '18'
  - label: 'Przykład b) – Potęga przed mnożeniem'
    eq: '2 \cdot 3^2'
    op: 'Rozpakowujemy potęgę $3^2$'
    why: 'Wykładnik $2$ dotyczy wyłącznie trójki, więc najpierw obliczamy $3 \cdot 3$.'
  - eq: '2 \cdot (3 \cdot 3)'
    op: 'Obliczamy $3 \cdot 3$'
    why: 'Kwadrat trójki wynosi $9$.'
  - eq: '2 \cdot 9'
    op: 'Wykonujemy mnożenie'
    why: 'Gdy potęga zamieni się już w zwykłą liczbę, możemy pomnożyć ją przez $2$.'
  - eq: '18'
    note: 'Zauważ, że to zupełnie inny wynik niż w wyrażeniu $(2 \cdot 3)^2$, które daje $6^2 = 36$.'
result: 'Najpierw rozpakowujemy najściślejsze paczki: potęgi, potem mnożenie i dzielenie, a na końcu dodawanie i odejmowanie.'
```

```scene
model: matematyka/kolejnosc-dzialan
title: Paczki w paczkach
caption: Kliknij podświetlone pudełko albo przesuń suwak, żeby policzyć kolejne działanie. Przełącznik „Rozpakuj” pokazuje, co kryje się w paczce.
height: 420
params: { wyrazenie: piekarnia }
controls:
  - id: wyrazenie
    label: Rachunek
    type: choice
    value: piekarnia
    options: [{ value: piekarnia, label: '6 + 3 · 4' }, { value: potega, label: '2 · 3²' }, { value: zestawy, label: '(6 + 4) · 4' }]
  - { id: krok, label: Policzone działania, type: slider, min: 0, max: 2, step: 1, value: 0 }
  - { id: rozpakuj, label: Rozpakuj, type: toggle }
steps:
  - title: Paczka w paczce
    text: 'Rachunek z piekarni $6 + 3 \cdot 4$. Mnożenie $3 \cdot 4$ leży w osobnym, mniejszym pudełku – w środku dużego pudełka z dodawaniem.'
    focus: paczka
    state: { wyrazenie: piekarnia, krok: 0, rozpakuj: false }
  - title: Co jest w paczce?
    text: 'Paczka $3 \cdot 4$ to trzy drożdżówki po 4 zł, czyli $4 + 4 + 4$. Najpierw trzeba ją rozpakować.'
    focus: nastepne
    state: { wyrazenie: piekarnia, krok: 0, rozpakuj: true }
  - title: Najpierw mnożenie
    text: '$3 \cdot 4 = 12$ – paczka zamienia się w zwykłą liczbę. Zostaje $6 + 12 = 18$ zł.'
    focus: wynik
    state: { wyrazenie: piekarnia, krok: 2, rozpakuj: false }
  - title: Potęga – jeszcze ściślejsza paczka
    text: 'W $2 \cdot 3^2$ potęga $3^2 = 3 \cdot 3$ siedzi w najmniejszym pudełku. Liczymy ją pierwszą: $2 \cdot 9 = 18$.'
    focus: nastepne
    state: { wyrazenie: potega, krok: 0, rozpakuj: true }
  - title: Nawias zmienia paczki
    text: 'Cztery zestawy po $6 + 4$ zł: nawias pakuje dodawanie w osobne pudełko. Najpierw $6 + 4 = 10$, potem $10 \cdot 4 = 40$ zł.'
    focus: nawias
    state: { wyrazenie: zestawy, krok: 0, rozpakuj: false }
  - title: Wynik
    text: 'Z nawiasem: **40 zł**. Przełącz rachunki i samodzielnie sprawdź każdy krok.'
    focus: wynik
    state: { wyrazenie: zestawy, krok: 2 }
parts:
  - id: paczka
    name: Całe wyrażenie
    text: 'Największe pudełko to całe wyrażenie. Jego wynik poznasz dopiero wtedy, gdy wszystkie mniejsze pudełka zamienią się w liczby.'
  - id: nastepne
    name: Następne działanie
    text: 'Podświetlone pudełko zawiera same liczby i stoi najwyżej na drabinie pierwszeństwa. Kliknij je, żeby je policzyć.'
  - id: nawias
    name: Nawias
    text: 'Nawias to znak „policz mnie najpierw!” – pakuje działanie w osobne pudełko.'
  - id: wynik
    name: Co już policzono
    text: Pod rysunkiem widać ostatni krok i to, co liczymy teraz – razem z powodem.
```

```steps
title: Drabina pierwszeństwa działań
steps:
  - icon: 🥇
    text: '**1. Nawiasy** – to specjalna strefa pierwszeństwa. Działania w nawiasach wykonujemy najpierw (gdy nawias leży w nawiasie, zaczynamy od najbardziej wewnętrznego).'
  - icon: 🥈
    text: '**2. Potęgowanie** – najściślejsze paczki, takie jak $3^2$ czy $2^3$.'
  - icon: 🥉
    text: '**3. Mnożenie i dzielenie** – są **równouprawnione**! Wykonujemy je w kolejności, w jakiej występują **od lewej do prawej**.'
  - icon: 🏁
    text: '**4. Dodawanie i odejmowanie** – także są **równouprawnione**! Wykonujemy je na końcu, **od lewej do prawej**.'
done: Znam kolejność!
```

```callout
kind: zapamietaj
title: Kolejność wykonywania działań
text: |
  1. Działania w **nawiasach**
  2. **Potęgowanie**
  3. **Mnożenie i dzielenie** – od lewej do prawej
  4. **Dodawanie i odejmowanie** – od lewej do prawej
```

## Po co są nawiasy?

A gdyby Antek, Pola, Igor i Maja – czyli **4 osoby** – kupiły po jednym zestawie: każdy zestaw to sok za **6 zł** i drożdżówka za **4 zł**? Wtedy najpierw trzeba złożyć jeden zestaw ($6 + 4 = 10\text{ zł}$), a dopiero potem pomnożyć cenę zestawu przez 4 osoby.

Aby pokazać, że tym razem **dodawanie ma być przed mnożeniem**, zamykamy je w nawiasach:

```derivation
title: 'Przykład – Rachunek z nawiasem'
intro: 'Cztery osoby kupują po jednym zestawie za $(6 + 4)\text{ zł}$.'
steps:
  - eq: '(6 + 4) \cdot 4'
    op: 'Najpierw obliczamy sumę w nawiasie'
    why: 'Nawias oznacza: najpierw policz cenę jednego zestawu.'
  - eq: '10 \cdot 4'
    op: 'Mnożymy cenę jednego zestawu przez $4$'
    why: 'Zestaw kupują $4$ osoby, więc płacą $4$ razy po $10\text{ zł}$.'
  - eq: '40'
result: 'Łączny koszt czterech zestawów to **$40\text{ zł}$**.'
```

Nawias działa jak znak „stop, to policz najpierw!”. Ten sam komplet liczb i znaków z nawiasem albo bez nawiasu daje zupełnie inne wyniki:

```derivation
title: 'Porównanie – Jak nawias zmienia wynik?'
intro: 'Zobacz na dwóch parach przykładów, jak bardzo nawias wpływa na końcową liczbę.'
steps:
  - label: 'Para 1 – Bez nawiasu: $2 + 3 \cdot 4$'
    eq: '2 + 3 \cdot 4'
    op: 'Najpierw mnożymy $3 \cdot 4$'
    why: 'Bez nawiasu mnożenie ma pierwszeństwo przed dodawaniem.'
  - eq: '2 + 12'
    op: 'Dodajemy obie liczby'
    why: 'Zostało samo dodawanie.'
  - eq: '14'
  - label: 'Para 1 – Z nawiasem: $(2 + 3) \cdot 4$'
    eq: '(2 + 3) \cdot 4'
    op: 'Najpierw dodajemy w nawiasie'
    why: 'Nawias wymusza wykonanie dodawania przed mnożeniem.'
  - eq: '5 \cdot 4'
    op: 'Mnożymy wynik przez $4$'
    why: 'Teraz wykonujemy działanie poza nawiasem.'
  - eq: '20'
  - label: 'Para 2 – Bez nawiasu: $2 \cdot 5^2$'
    eq: '2 \cdot 5^2'
    op: 'Najpierw potęgujemy $5^2$'
    why: 'Potęga dotyczy tylko piątki: $5 \cdot 5 = 25$.'
  - eq: '2 \cdot 25'
    op: 'Mnożymy wynik przez $2$'
    why: 'Po obliczeniu potęgi przechodzimy do mnożenia.'
  - eq: '50'
  - label: 'Para 2 – Z nawiasem: $(2 \cdot 5)^2$'
    eq: '(2 \cdot 5)^2'
    op: 'Najpierw mnożymy w nawiasie'
    why: 'Wykładnik $2$ stoi za nawiasem, więc do kwadratu podniesiemy cały wynik nawiasu.'
  - eq: '10^2'
    op: 'Podnosimy $10$ do kwadratu'
    why: 'Obliczamy $10 \cdot 10 = 100$.'
  - eq: '100'
result: 'Z nawiasem i bez nawiasu dostajemy zupełnie różne wyniki: $14$ zamiast $20$ oraz $50$ zamiast $100$.'
```

## Dwie najsłynniejsze pułapki

Bardzo łatwo pomylić się tam, gdzie obok siebie stoją działania z **tego samego szczebla**. Zobacz oba przypadki na żywych przykładach!

```scene
model: matematyka/kolejnosc-dzialan
title: Ten sam szczebel – od lewej
caption: Wybierz pułapkę i licz krok po kroku – suwakiem albo klikając podświetlone pudełko.
height: 400
params: { wyrazenie: portfel }
controls:
  - id: wyrazenie
    label: Pułapka
    type: choice
    value: portfel
    options: [{ value: portfel, label: '20 − 8 + 3' }, { value: dzielenie-mnozenie, label: '24 : 6 · 2' }]
  - { id: krok, label: Policzone działania, type: slider, min: 0, max: 2, step: 1, value: 0 }
steps:
  - title: Odejmowanie i dodawanie
    text: 'W $20 - 8 + 3$ odejmowanie stoi po lewej, więc to ono leży w mniejszym pudełku. Liczymy od lewej: $20 - 8 = 12$.'
    focus: nastepne
    state: { wyrazenie: portfel, krok: 0 }
  - title: Dopiero potem dodawanie
    text: '$12 + 3 = 15$ zł. Gdyby najpierw dodać $8 + 3$, wyszłoby błędne 9 zł.'
    focus: wynik
    state: { wyrazenie: portfel, krok: 2 }
  - title: Dzielenie i mnożenie
    text: 'W $24 : 6 \cdot 2$ pierwsze od lewej jest dzielenie: $24 : 6 = 4$.'
    focus: nastepne
    state: { wyrazenie: dzielenie-mnozenie, krok: 0 }
  - title: Wynik 8, nie 2
    text: 'Potem $4 \cdot 2 = 8$. Wynik 2 dałby inny zapis: $24 : (6 \cdot 2)$.'
    focus: wynik
    state: { wyrazenie: dzielenie-mnozenie, krok: 2 }
parts:
  - id: paczka
    name: Całe wyrażenie
    text: Działania z tego samego szczebla tworzą schodki pudełek – od lewej do prawej.
  - id: nastepne
    name: Następne działanie
    text: Podświetlone pudełko to działanie stojące najbardziej po lewej. Kliknij je, żeby je policzyć.
  - id: wynik
    name: Co już policzono
    text: Ostatni krok i to, co liczymy teraz.
```

### Pułapka 1: odejmowanie przed dodawaniem

Masz w portfelu **20 zł**. Wydajesz **8 zł** na bilet, a potem dostajesz **3 zł** reszty od znajomego. Ile masz pieniędzy?

$$
20 - 8 + 3
$$

Oczywiście najpierw zostaje Ci $20 - 8 = 12\text{ zł}$, a po dodaniu 3 zł masz **15 zł**!

Błędem byłoby najpierw dodać $8 + 3 = 11$, a potem policzyć $20 - 11 = 9$. Dodawanie **nie** ma pierwszeństwa przed odejmowaniem – oba działania stoją na tym samym szczeblu, więc idziemy **od lewej do prawej**.

### Pułapka 2: dzielenie przed mnożeniem

Policzmy:

$$
24 : 6 \cdot 2
$$

Mnożenie **nie** ma pierwszeństwa przed dzieleniem! Idziemy **od lewej do prawej**:
1. Najpierw $24 : 6 = 4$.
2. Potem $4 \cdot 2 = 8$.

Gdyby ktoś pomnożył najpierw $6 \cdot 2 = 12$, dostałby $24 : 12 = 2$ – a to odpowiada innemu wyrażeniu: $24 : (6 \cdot 2)$.

```callout
kind: uwaga
title: Równouprawnione pary
text: |
  Zapamiętaj na zawsze:
  - **Mnożenie i dzielenie** mają ten sam priorytet – liczysz je od lewej do prawej.
  - **Dodawanie i odejmowanie** mają ten sam priorytet – liczysz je od lewej do prawej.
```

## Jak liczyć długie wyrażenia bez pomyłek?

Kiedy wyrażenie jest długie, nie próbuj trzymać wszystkiego w głowie! Zastosuj **metodę schodków**: w każdej linijce wykonuj kolejne dozwolone działanie, a całą nieużytą jeszcze resztę **przepisuj dokładnie tak samo** poniżej.

```scene
model: matematyka/kolejnosc-dzialan
title: Schodki krok po kroku
caption: Każdy ruch suwaka to jedna linijka schodków. Pudełko w pudełku pokazuje, co trzeba policzyć najpierw.
height: 420
params: { wyrazenie: schodki }
controls:
  - id: wyrazenie
    label: Wyrażenie
    type: choice
    value: schodki
    options: [{ value: schodki, label: '50 − (4 + 2³) · 3 + 12 : 4' }, { value: nawias-w-nawiasie, label: '60 − (2 · (10 − 4) + 3²)' }]
  - { id: krok, label: Policzone działania, type: slider, min: 0, max: 6, step: 1, value: 0 }
steps:
  - title: Najgłębsze pudełko
    text: 'W nawiasie leży jeszcze mniejsze pudełko – potęga $2^3$. Ona idzie pierwsza: $2^3 = 8$.'
    focus: nastepne
    state: { wyrazenie: schodki, krok: 0 }
  - title: Kończymy nawias
    text: 'W nawiasie zostało $4 + 8 = 12$.'
    focus: nastepne
    state: { wyrazenie: schodki, krok: 1 }
  - title: Mnożenie i dzielenie
    text: 'Bez nawiasów i potęg zostaje $50 - 12 \cdot 3 + 12 : 4$. Od lewej: $12 \cdot 3 = 36$, potem $12 : 4 = 3$.'
    state: { wyrazenie: schodki, krok: 3 }
  - title: Od lewej do końca
    text: '$50 - 36 + 3$: najpierw $50 - 36 = 14$, potem $14 + 3 = 17$.'
    focus: wynik
    state: { wyrazenie: schodki, krok: 6 }
  - title: Nawias w nawiasie
    text: 'W $60 - (2 \cdot (10 - 4) + 3^2)$ zaczynamy od najbardziej wewnętrznego pudełka: $10 - 4 = 6$. Przesuń suwak i rozpakuj resztę.'
    focus: nastepne
    state: { wyrazenie: nawias-w-nawiasie, krok: 0 }
parts:
  - id: paczka
    name: Całe wyrażenie
    text: Największe pudełko. Jego wynik poznasz na samym końcu.
  - id: nastepne
    name: Następne działanie
    text: Pudełko z samymi liczbami, które stoi najwyżej na drabinie pierwszeństwa. Kliknij je, żeby je policzyć.
  - id: nawias
    name: Nawias
    text: 'Strefa pierwszeństwa – najpierw liczymy to, co w środku (a w środku znowu obowiązuje kolejność działań).'
  - id: wykladnik
    name: Wykładnik
    text: 'Mała liczba u góry mówi, ile razy mnożymy podstawę przez siebie: $2^3 = 2 \cdot 2 \cdot 2$.'
  - id: wynik
    name: Co już policzono
    text: Ostatni krok i to, co liczymy teraz – jak kolejna linijka schodków.
```

```derivation
title: 'Przykład metodą schodków: $50 - (4 + 2^3) \cdot 3 + 12 : 4$'
intro: 'W każdej linijce wykonujemy kolejne dozwolone działanie, a całą resztę przepisujemy bez zmian.'
steps:
  - label: 'Start'
    eq: '50 - (4 + 2^3) \cdot 3 + 12 : 4'
    op: 'W nawiasie obliczamy potęgę $2^3$'
    why: 'Zaczynamy od nawiasu, a w środku nawiasu potęgowanie wygrywa z dodawaniem (mnożymy trzy dwójki: $2 \cdot 2 \cdot 2 = 8$).'
  - eq: '50 - (4 + 8) \cdot 3 + 12 : 4'
    op: 'Dodajemy $4 + 8$ w nawiasie'
    why: 'Gdy w nawiasie zostanie jedna liczba, nawias znika.'
  - eq: '50 - 12 \cdot 3 + 12 : 4'
    op: 'Wykonujemy mnożenie $12 \cdot 3$'
    why: 'Nie ma już nawiasów ani potęg, więc mnożenie i dzielenie liczymy od lewej do prawej.'
  - eq: '50 - 36 + 12 : 4'
    op: 'Wykonujemy dzielenie $12 : 4$'
    why: 'Dzielenie wykonujemy przed odejmowaniem i dodawaniem.'
  - eq: '50 - 36 + 3'
    op: 'Odejmujemy $50 - 36$'
    why: 'Odejmowanie i dodawanie są równouprawnione, więc idziemy od lewej do prawej!'
  - eq: '14 + 3'
    op: 'Dodajemy $14 + 3$'
    why: 'Zostało już ostatnie działanie.'
  - eq: '17'
result: 'Wartość całego wyrażenia wynosi **$17$**. Zapis linijka pod linijką chroni przed pomyłkami!'
```

### A gdy nawias siedzi w nawiasie?

Czasem jeden nawias znajduje się wewnątrz drugiego. Wtedy zaczynamy jak przy rozpakowywaniu prezentu w pudełku – od **najbardziej wewnętrznego nawiasu** (albo od środka na zewnątrz):

```derivation
title: 'Przykład – Nawias w nawiasie'
intro: 'Rozpakujmy krok po kroku wyrażenie $60 - (2 \cdot (10 - 4) + 3^2)$.'
steps:
  - eq: '60 - (2 \cdot (10 - 4) + 3^2)'
    op: 'Obliczamy wewnętrzny nawias $10 - 4$'
    why: 'Gdy nawias leży w nawiasie, zawsze zaczynamy od tego najbardziej w środku.'
  - eq: '60 - (2 \cdot 6 + 3^2)'
    op: 'Obliczamy potęgę $3^2$ w zewnętrznym nawiasie'
    why: 'W pozostałym nawiasie potęgowanie ma pierwszeństwo przed mnożeniem i dodawaniem ($3^2 = 9$).'
  - eq: '60 - (2 \cdot 6 + 9)'
    op: 'Mnożymy $2 \cdot 6$ w nawiasie'
    why: 'Mnożenie wykonujemy przed dodawaniem.'
  - eq: '60 - (12 + 9)'
    op: 'Dodajemy $12 + 9$ i kończymy nawias'
    why: 'Zostało ostatnie działanie wewnątrz nawiasu.'
  - eq: '60 - 21'
    op: 'Wykonujemy końcowe odejmowanie'
    why: 'Nawiasów już nie ma – odejmujemy $21$ od $60$.'
  - eq: '39'
result: 'Wartość wyrażenia z podwójnym nawiasem to **$39$**.'
```

```callout
kind: wskazowka
title: Trik z podkreślaniem
text: 'Przed każdym krokiem podkreśl ołówkiem działanie, które zaraz wykonasz. Wszystkie niepodkreślone liczby i znaki przepisz dokładnie w następnej linijce. Ten prosty nawyk eliminuje większość pomyłek na sprawdzianach!'
```

## Poćwicz w praktyce

```order
title: Ustaw szczebelki drabiny pierwszeństwa
task: 'Ułóż działania w kolejności, w jakiej je wykonujemy (od najwyższego do najniższego pierwszeństwa).'
items:
  - 'Działania w nawiasach'
  - 'Potęgowanie'
  - 'Mnożenie i dzielenie (od lewej do prawej)'
  - 'Dodawanie i odejmowanie (od lewej do prawej)'
```

```match
title: Zobacz, jak nawiasy zmieniają wynik! Połącz wyrażenie z wartością
pairs:
  - { left: '$2 + 3 \cdot 4$', right: '14' }
  - { left: '$(2 + 3) \cdot 4$', right: '20' }
  - { left: '$2 \cdot 3^2$', right: '18' }
  - { left: '$(2 \cdot 3)^2$', right: '36' }
  - { left: '$24 : 6 : 2$', right: '2' }
  - { left: '$24 : (6 : 2)$', right: '8' }
```

```reveal
title: Zadanie 1 – uważaj na pułapki
prompt: |
  Oblicz krok po kroku:  
  a) $30 - 12 : 3 + 5$  
  b) $48 : 8 \cdot 3 - 2^3$
hint: 'W przykładzie a) zacznij od dzielenia, a potem idź od lewej do prawej. W b) policz potęgę, a dzielenie i mnożenie wykonuj od lewej.'
steps:
  - label: 'Podpunkt a)'
    eq: '30 - 12 : 3 + 5'
    op: 'Najpierw dzielimy $12 : 3$'
    why: 'Dzielenie ma pierwszeństwo przed odejmowaniem i dodawaniem.'
  - eq: '30 - 4 + 5'
    op: 'Odejmujemy $30 - 4$ (od lewej do prawej)'
    why: 'Odejmowanie i dodawanie stoją na tym samym szczeblu, więc idziemy od lewej.'
  - eq: '26 + 5'
    op: 'Dodajemy $26 + 5$'
    why: 'Zostało ostatnie działanie.'
  - eq: '31'
  - label: 'Podpunkt b)'
    eq: '48 : 8 \cdot 3 - 2^3'
    op: 'Najpierw obliczamy potęgę $2^3$'
    why: 'Potęgowanie jest przed mnożeniem i dzieleniem ($2 \cdot 2 \cdot 2 = 8$).'
  - eq: '48 : 8 \cdot 3 - 8'
    op: 'Dzielimy $48 : 8$ (od lewej do prawej)'
    why: 'Dzielenie stoi na lewo od mnożenia, a oba działania są równouprawnione.'
  - eq: '6 \cdot 3 - 8'
    op: 'Mnożymy $6 \cdot 3$'
    why: 'Mnożenie wykonujemy przed odejmowaniem.'
  - eq: '18 - 8'
    op: 'Odejmujemy $18 - 8$'
    why: 'Zostało już tylko odejmowanie.'
  - eq: '10'
result: 'Wyniki: a) **$31$**, b) **$10$**.'
```

```reveal
title: Zadanie 2 – dwa nawiasy i potęga
prompt: 'Oblicz wartość wyrażenia: $(18 - 3 \cdot 4)^2 + 35 : (2 + 5)$.'
hint: 'W pierwszym nawiasie mnożenie wykonaj przed odejmowaniem. Potem podnieś wynik nawiasu do kwadratu.'
steps:
  - label: 'Krok 1 – Działania w nawiasach'
    eq: '(18 - 3 \cdot 4)^2 + 35 : (2 + 5)'
    op: 'W pierwszym nawiasie mnożymy $3 \cdot 4$, a w drugim dodajemy $2 + 5$'
    why: 'Zaczynamy od nawiasów, a w pierwszym z nich mnożenie ma pierwszeństwo przed odejmowaniem.'
  - eq: '(18 - 12)^2 + 35 : 7'
    op: 'Kończymy pierwszy nawias: $18 - 12$'
    why: 'Musimy wyznaczyć wynik w nawiasie, zanim podniesiemy go do kwadratu.'
  - label: 'Krok 2 – Potęgowanie i dzielenie'
    eq: '6^2 + 35 : 7'
    op: 'Obliczamy potęgę $6^2$'
    why: 'Potęgowanie ma pierwszeństwo przed dzieleniem i dodawaniem ($6 \cdot 6 = 36$).'
  - eq: '36 + 35 : 7'
    op: 'Dzielimy $35 : 7$'
    why: 'Dzielenie wykonujemy przed dodawaniem.'
  - label: 'Krok 3 – Końcowe dodawanie'
    eq: '36 + 5'
    op: 'Dodajemy obie liczby'
    why: 'Zostało już tylko dodawanie.'
  - eq: '41'
result: 'Wartość całego wyrażenia wynosi **$41$**.'
```

```reveal
title: Zadanie 3 – zagadka z wstawianiem nawiasów
prompt: |
  Wstaw **jedną parę nawiasów** do wyrażenia $36 : 6 + 3 \cdot 2$, aby otrzymać wynik:  
  a) $8$,  
  b) $18$.

  (Bez nawiasów wynik to $6 + 6 = 12$.)
hint: 'Spróbuj otoczyć nawiasem sumę $6 + 3$, a w drugim przykładzie początek wyrażenia przed mnożeniem przez 2.'
steps:
  - label: 'Podpunkt a) – wynik $8$'
    eq: '36 : (6 + 3) \cdot 2'
    op: 'Najpierw dodajemy $6 + 3$ w nawiasie'
    why: 'Dzięki nawiasowi dzielimy $36$ przez $9$, a nie przez $6$.'
  - eq: '36 : 9 \cdot 2'
    op: 'Dzielimy $36 : 9$ (od lewej do prawej)'
    why: 'Dzielenie stoi po lewej stronie mnożenia.'
  - eq: '4 \cdot 2'
    op: 'Mnożymy $4 \cdot 2$'
    why: 'Sprawdzamy końcowy wynik.'
  - eq: '8'
  - label: 'Podpunkt b) – wynik $18$'
    eq: '(36 : 6 + 3) \cdot 2'
    op: 'W nawiasie najpierw dzielimy $36 : 6$'
    why: 'Wewnątrz nawiasu dzielenie wykonujemy przed dodawaniem.'
  - eq: '(6 + 3) \cdot 2'
    op: 'Dodajemy $6 + 3$ w nawiasie'
    why: 'Wyznaczamy wynik całego nawiasu przed mnożeniem przez $2$.'
  - eq: '9 \cdot 2'
    op: 'Mnożymy $9 \cdot 2$'
    why: 'Sprawdzamy końcowy wynik.'
  - eq: '18'
result: 'Poprawne zapisy to: a) $36 : (6 + 3) \cdot 2 = 8$, b) $(36 : 6 + 3) \cdot 2 = 18$.'
```

## Sprawdź się

```quiz
title: Kolejność wykonywania działań
questions:
  - question: 'Ile wynosi $8 + 4 \cdot 5$?'
    options:
      - text: '28'
        correct: true
      - text: '60'
        feedback: 'Mnożenie wykonujemy przed dodawaniem: najpierw $4 \cdot 5 = 20$, potem $8 + 20$.'
      - text: '40'
      - text: '17'
  - question: 'Ile wynosi $25 - 10 + 5$?'
    options:
      - text: '20'
        correct: true
      - text: '10'
        feedback: 'Uwaga na pułapkę! Odejmowanie i dodawanie wykonujemy od lewej do prawej: $(25 - 10) + 5$, a nie $25 - (10 + 5)$.'
      - text: '30'
      - text: '15'
    explanation: |
      Odejmowanie i dodawanie wykonujemy od lewej do prawej:

      $$
      25 - 10 = 15
      $$

      $$
      15 + 5 = 20
      $$
  - question: 'Ile wynosi $36 : 6 \cdot 2$?'
    options:
      - text: '12'
        correct: true
      - text: '3'
        feedback: 'Dzielenie i mnożenie są równouprawnione! Liczymy od lewej do prawej: najpierw $36 : 6 = 6$, potem $6 \cdot 2$.'
      - text: '18'
      - text: '6'
    explanation: |
      Dzielenie i mnożenie wykonujemy od lewej do prawej:

      $$
      36 : 6 = 6
      $$

      $$
      6 \cdot 2 = 12
      $$
  - question: 'Ile wynosi $3 \cdot 4^2 - 10$?'
    options:
      - text: '38'
        correct: true
      - text: '134'
        feedback: 'Potęga dotyczy tylko czwórki ($4^2 = 16$), a nie całego iloczynu $3 \cdot 4$.'
      - text: '14'
        feedback: 'Pamiętaj, że $4^2$ oznacza $4 \cdot 4$, czyli $16$, a nie $4 \cdot 2 = 8$.'
      - text: '2'
    explanation: |
      Zaczynamy od potęgi, potem mnożymy, a na końcu odejmujemy:

      $$
      4^2 = 16
      $$

      $$
      3 \cdot 16 = 48
      $$

      $$
      48 - 10 = 38
      $$
  - question: 'Czworo znajomych kupiło po takim samym zestawie: sok za 5 zł i bułkę za 3 zł. Które wyrażenie poprawnie zapisuje łączny koszt zakupów?'
    options:
      - text: '$4 \cdot (5 + 3)$'
        correct: true
      - text: '$4 \cdot 5 + 3$'
        feedback: 'To wyrażenie oznacza 4 soki i tylko 1 bułkę (23 zł zamiast 32 zł).'
      - text: '$4 + 5 \cdot 3$'
        feedback: 'To byłoby 4 zł plus trzy piątki (19 zł).'
      - text: '$(4 + 5) \cdot 3$'
    explanation: |
      Najpierw obliczamy koszt jednego zestawu w nawiasie:

      $$
      5 + 3 = 8\text{ zł}
      $$

      Potem mnożymy przez $4$ osoby:

      $$
      4 \cdot 8 = 32\text{ zł}
      $$
```

## Podsumowanie

- Kolejność działań wynika z tego, jak ciasno działania łączą liczby: **nawiasy → potęgowanie → mnożenie i dzielenie → dodawanie i odejmowanie**.
- **Mnożenie i dzielenie** mają taki sam priorytet – wykonujemy je **od lewej do prawej**.
- **Dodawanie i odejmowanie** również mają taki sam priorytet – wykonujemy je **od lewej do prawej**.
- Nawiasy pozwalają zmienić naturalną kolejność działań (gdy nawias jest w nawiasie, zaczynamy od najbardziej wewnętrznego).
- Długie wyrażenia najlepiej liczyć **krok po kroku, linijka pod linijką**, podkreślając działanie wykonywane w danym kroku.
