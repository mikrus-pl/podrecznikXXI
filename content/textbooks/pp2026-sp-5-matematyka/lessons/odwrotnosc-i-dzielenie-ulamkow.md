---
title: Odwrotność i dzielenie ułamków zwykłych
requirements: ["kl4-6.1.27"]
minutes: 45
status: szkic
goals:
  - wyznaczysz odwrotność ułamka zwykłego, liczby naturalnej i liczby mieszanej (oraz wyjaśnisz, dlaczego 0 nie ma odwrotności),
  - zrozumiesz obrazowo, dlaczego dzielenie przez ułamek jest równe mnożeniu przez jego odwrotność,
  - podzielisz dowolne ułamki zwykłe, liczby naturalne i liczby mieszane, pamiętając o kolejności kroków.
keywords: [liczby odwrotne, odwrotność ułamka, dzielenie ułamków, liczby mieszane]
---

## Zagadka na rozgrzewkę – pary, które dają jedynkę

Zanim przejdziemy do dzielenia, rozwiąż krótką zagadkę: przez jaką liczbę trzeba pomnożyć $\frac{3}{4}$, żeby otrzymać dokładnie **$1$**?

Sprawdźmy:

$$
\frac{3}{4} \cdot \frac{4}{3} = \frac{12}{12} = 1
$$

Wystarczyło zamienić licznik z mianownikiem! Takie dwie liczby mają w matematyce swoją nazwę.

```callout
kind: definicja
title: Liczby odwrotne
text: 'Dwie liczby, których iloczyn jest równy **$1$**, nazywamy **liczbami odwrotnymi**. Na przykład odwrotnością $\frac{3}{4}$ jest $\frac{4}{3}$ (czyli $1\frac{1}{3}$), a odwrotnością $5$ (czyli $\frac{5}{1}$) jest $\frac{1}{5}$. Jedynka jest odwrotnością samej siebie ($1 \cdot 1 = 1$), natomiast **liczba $0$ nie ma odwrotności**, ponieważ żadna liczba pomnożona przez $0$ nie da $1$!'
```

A jak znaleźć odwrotność **liczby mieszanej**, na przykład $1\frac{2}{3}$? Bardzo prosto: najpierw zamieniasz ją na ułamek niewłaściwy ($1\frac{2}{3} = \frac{5}{3}$), a dopiero potem zamieniasz licznik z mianownikiem – otrzymujesz $\frac{3}{5}$! Sprawdź: $\frac{5}{3} \cdot \frac{3}{5} = 1$.

| liczba | zapis jako ułamek | odwrotność | sprawdzenie iloczynu |
|---|---|---|---|
| $\frac{3}{5}$ | $\frac{3}{5}$ | $\frac{5}{3} = 1\frac{2}{3}$ | $\frac{3}{5} \cdot \frac{5}{3} = 1$ |
| $4$ | $\frac{4}{1}$ | $\frac{1}{4}$ | $4 \cdot \frac{1}{4} = 1$ |
| $\frac{1}{7}$ | $\frac{1}{7}$ | $7$ | $\frac{1}{7} \cdot 7 = 1$ |
| $1\frac{2}{3}$ | $\frac{5}{3}$ | $\frac{3}{5}$ | $\frac{5}{3} \cdot \frac{3}{5} = 1$ |

Poćwicz znajdowanie liczb odwrotnych, łącząc pary!

```match
title: Połącz każdą liczbę z jej odwrotnością
pairs:
  - { left: '$\frac{2}{7}$', right: '$3\frac{1}{2}$' }
  - { left: '$5$', right: '$\frac{1}{5}$' }
  - { left: '$1\frac{3}{4}$', right: '$\frac{4}{7}$' }
  - { left: '$\frac{1}{9}$', right: '$9$' }
  - { left: '$2\frac{1}{2}$', right: '$\frac{2}{5}$' }
```

## Dlaczego dzielenie przez ułamek to mnożenie przez odwrotność?

Wiele osób zna na pamięć regułkę „pomnóż przez odwrotność”, ale mało kto potrafi wyjaśnić, **dlaczego** to naprawdę działa. Odkryjmy to raz na zawsze z pomocą dzbanka soku Poli!

Pamiętasz z klasy IV, że dzielenie odpowiada na pytanie o **mieszczenie**: *ile razy jedna porcja mieści się w drugiej*? Zobacz, jak naturalnie prowadzi to do naszej reguły!

```scene
model: matematyka/nalewanie-kubkow
title: Ile kubków napełni Pola?
caption: Każdy dzbanek mieści 1 litr. Przycisk „Nalej” napełnia kolejny kubek, przełącznik „Porcje” dzieli sok na części wielkości mianownika kubka (np. trzecie litra).
height: 460
params: { dzbanek: '2', kubek: '1/3', nalane: 0 }
controls:
  - id: kubek
    label: Kubek
    type: choice
    value: '1/3'
    options: [{ value: '1/3', label: 1/3 l }, { value: '2/3', label: 2/3 l }, { value: '1/4', label: 1/4 l }, { value: '1/2', label: 1/2 l }]
  - id: dzbanek
    label: Soku
    type: choice
    value: '2'
    options: [{ value: '1', label: 1 l }, { value: '2', label: 2 l }, { value: '3/4', label: 3/4 l }]
  - { id: nalane, label: Nalane kubki, type: slider, min: 0, max: 8, value: 0 }
  - { id: porcje, label: Porcje, type: toggle, value: false }
  - { id: odwrotnosc, label: Odwrotność, type: toggle, value: false }
steps:
  - title: Dwa litry soku
    text: 'Pola ma **2 litry** soku – dwa pełne dzbanki po 1 litrze. Kubek mieści $\frac{1}{3}$ litra. Ile kubków napełni?'
    state: { dzbanek: '2', kubek: '1/3', nalane: 0, porcje: false, odwrotnosc: false }
  - title: Jeden litr
    text: 'Z pierwszego dzbanka napełniają się **3** kubki – w 1 litrze mieszczą się 3 trzecie.'
    state: { dzbanek: '2', kubek: '1/3', nalane: 3, porcje: false, odwrotnosc: false }
    focus: kubki
  - title: Dwa litry
    text: 'Z dwóch dzbanków – $2 \cdot 3 = 6$ kubków. Zatem $2 : \frac{1}{3} = 2 \cdot 3 = 6$.'
    state: { dzbanek: '2', kubek: '1/3', nalane: 6, porcje: true, odwrotnosc: false }
  - title: Kubki dwa razy większe
    text: 'Teraz kubek mieści $\frac{2}{3}$ litra. Sok jest podzielony na **6 trzecich**, a każdy kubek zabiera **po dwie**. Nalej i policz!'
    state: { dzbanek: '2', kubek: '2/3', nalane: 0, porcje: true, odwrotnosc: false }
  - title: Po dwie trzecie
    text: 'Napełniły się **3** kubki: $6 : 2 = 3$. Najpierw mnożymy przez $3$ (ile trzecich), potem dzielimy przez $2$ (po dwie) – czyli mnożymy przez $\frac{3}{2}$: $2 : \frac{2}{3} = 2 \cdot \frac{3}{2} = 3$.'
    state: { dzbanek: '2', kubek: '2/3', nalane: 3, porcje: true, odwrotnosc: false }
  - title: Ułamek przez ułamek
    text: 'W dzbanku jest tylko $\frac{3}{4}$ litra, kubek ma $\frac{1}{3}$ litra. Napełniają się 2 kubki, a trzeci tylko w ćwiartce: $\frac{3}{4} : \frac{1}{3} = \frac{3}{4} \cdot 3 = \frac{9}{4} = 2\frac{1}{4}$.'
    state: { dzbanek: '3/4', kubek: '1/3', nalane: 3, porcje: false, odwrotnosc: false }
  - title: Ile kubków w jednym litrze?
    text: 'Kubek po $\frac{2}{3}$ litra, a soku równo 1 litr: napełni się $1\frac{1}{2} = \frac{3}{2}$ kubka. To **odwrotność** $\frac{2}{3}$ – iloczyn tych liczb to $1$.'
    state: { dzbanek: '1', kubek: '2/3', nalane: 2, porcje: false, odwrotnosc: true }
    focus: odwrotnosc
parts:
  - id: dzbanek
    name: Dzbanki
    text: 'Każdy dzbanek mieści **1 litr**. Niebieskie kreski dzielą litr na równe części.'
  - id: kubki
    name: Kubki
    text: 'Wszystkie kubki mają tę samą pojemność. Liczba napełnionych kubków to wynik dzielenia: ile razy kubek mieści się w soku.'
  - id: porcje
    name: Porcje
    text: 'Sok podzielony na części wielkości mianownika kubka (np. trzecie litra). Kubek $\frac{2}{3}$ l zabiera po dwie takie porcje.'
  - id: licznik
    name: Licznik kubków
    text: 'Ile kubków jest już pełnych. Gdy soku zabraknie na cały kubek, ostatni jest napełniony tylko w części.'
  - id: zapis
    name: Dzielenie
    text: 'Soku : pojemność kubka = liczba kubków.'
  - id: wyjasnienie
    name: Dlaczego mnożymy przez odwrotność?
    text: 'Najpierw liczymy małe porcje (mnożymy przez mianownik kubka), potem grupujemy je po tyle, ile ma licznik kubka (dzielimy przez licznik).'
  - id: odwrotnosc
    name: Liczby odwrotne
    text: 'Pojemność kubka i liczba kubków w 1 litrze to liczby odwrotne – ich iloczyn wynosi $1$.'
```

```steps
title: Sok Poli – skąd bierze się mnożenie przez odwrotność?
steps:
  - icon: 🧃
    title: Krok 1 – ile trzecich mieści się w 2 litrach?
    text: 'Pola ma **$2$ litry** soku jabłkowego i rozlewa go do kubków po **$\frac{1}{3}$ litra**. W $1$ litrze mieszczą się dokładnie **$3$** takie kubki, więc w $2$ litrach zmieści się $2 \cdot 3 = 6$ kubków! Zatem $2 : \frac{1}{3} = 2 \cdot 3 = 6$.'
  - icon: 🥛
    title: Krok 2 – a gdyby kubki były 2 razy większe (po 2/3 litra)?
    text: 'Jeśli każdy kubek mieści **$\frac{2}{3}$ litra** (dwa razy więcej niż $\frac{1}{3}$), to Pola napełni **dwa razy mniej** kubków! Dzielimy wynik ($6$ porcji) przez $2$, czyli mnożymy przez $\frac{3}{2}$: $2 : \frac{2}{3} = 2 \cdot \frac{3}{2}$, a to daje $3$ kubki.'
  - icon: 📐
    title: Krok 3 – teraz dzielimy ułamek przez ułamek!
    text: 'Ile razy $\frac{1}{3}$ mieści się w $\frac{3}{4}$? Skoro w $1$ mieszczą się $3$ trzecie, to w $\frac{3}{4}$ mieści się $\frac{3}{4} \cdot 3 = \frac{9}{4}$ trzecich.'
  - icon: 💡
    title: Krok 4 – ile razy 2/3 mieści się w 3/4?
    text: 'Porcja $\frac{2}{3}$ jest **2 razy większa** niż $\frac{1}{3}$, więc zmieści się **2 razy mniej razy**: mnożymy $\frac{3}{4}$ przez $\frac{3}{2}$ i dostajemy $\frac{9}{8}$, czyli po wyłączeniu całości $1\frac{1}{8}$!'
  - title: Odkrycie!
    text: 'Dzielenie przez $\frac{a}{b}$ zawsze oznacza: najpierw sprawdź, ile jest małych części (pomnóż przez $b$), a potem pogrupuj je po $a$ (podziel przez $a$). A to dokładnie tyle samo, co **pomnożyć przez odwrotność $\frac{b}{a}$**!'
done: Teraz to wreszcie ma pełny sens!
```

```callout
kind: ciekawostka
title: Drugi dowód – przez wspólny mianownik!
text: 'Możesz sprawdzić $\frac{3}{4} : \frac{2}{3}$ jeszcze inaczej! Sprowadź oba ułamki do wspólnego mianownika $12$: $\frac{3}{4} : \frac{2}{3} = \frac{9}{12} : \frac{8}{12}$. Ile razy $8$ dwunastych mieści się w $9$ dwunastych? Dokładnie tyle samo razy, ile $8$ jabłek mieści się w $9$ jabłkach, czyli $9 : 8 = \frac{9}{8}$ (po wyłączeniu całości $1\frac{1}{8}$)! Obie drogi dają identyczny wynik.'
```

Zaznacz wynik dzielenia $\frac{3}{4} : \frac{2}{3}$ na osi liczbowej!

```numberline
title: 'Oś liczbowa – wynik dzielenia 3/4 : 2/3'
task: 'Oblicz $\frac{3}{4} : \frac{2}{3}$ i zaznacz otrzymany wynik na osi liczbowej (jedna działka to $\frac{1}{8}$).'
min: 0
max: 2
subdivisions: 8
target: 1.125
tolerance: 0.01
```

## Dzielenie z liczbami mieszanymi i dwie złote przestrogi

Kiedy w dzieleniu pojawiają się liczby naturalne lub liczby mieszane, postępujemy spokojnie i w stałej kolejności!

**Liczby mieszane** zawsze najpierw zamieniamy na **ułamki niewłaściwe**:

```derivation
title: Przykład 1 – Dzielenie liczb mieszanych
steps:
  - label: 'Krok 1 – Zamieniamy obie liczby mieszane na ułamki niewłaściwe'
    eq: '2\frac{1}{4} : 1\frac{1}{2} = \frac{9}{4} : \frac{3}{2}'
    op: 'Zastępujemy dzielenie mnożeniem przez odwrotność dzielnika ($\frac{2}{3}$)'
    why: 'Zawsze odwracamy drugą liczbę (dzielnik), a pierwszą przepisujemy bez zmian.'
  - label: 'Krok 2 – Zamiana dzielenia na mnożenie'
    eq: '\frac{9}{4} \cdot \frac{2}{3}'
    op: 'Skracamy $9$ z $3$ przez $3$ ($3$ i $1$) oraz $2$ z $4$ przez $2$ ($1$ i $2$)'
    why: 'Skracanie wolno wykonać dopiero po zamianie dzielenia na mnożenie.'
  - label: 'Krok 3 – Mnożymy skrócone ułamki'
    eq: '\frac{3 \cdot 1}{2 \cdot 1} = \frac{3}{2}'
    op: 'Wyłączamy całość z ułamka niewłaściwego'
    why: 'W trzech połówkach mieści się jedna całość i zostaje $\frac{1}{2}$.'
  - label: 'Krok 4 – Wynik jako liczba mieszana'
    eq: '\frac{3}{2} = 1\frac{1}{2}'
result: 'Wynik dzielenia to **$1\frac{1}{2}$**.'
```

**Liczbę naturalną** zapisujemy w myśli z mianownikiem $1$ (np. $3 = \frac{3}{1}$, więc jej odwrotność to $\frac{1}{3}$):

```derivation
title: Przykład 2 – Dzielenie ułamka przez liczbę naturalną
steps:
  - label: 'Krok 1 – Zamieniamy dzielenie przez $3$ na mnożenie przez jej odwrotność ($\frac{1}{3}$)'
    eq: '\frac{6}{7} : 3 = \frac{6}{7} \cdot \frac{1}{3}'
    op: 'Skracamy $6$ i $3$ przez $3$ (zostają $2$ i $1$) i mnożymy'
    why: 'Po skróceniu $6 : 3 = 2$ od razu dostajemy nieskracalny wynik.'
  - label: 'Krok 2 – Wynik końcowy'
    eq: '\frac{2 \cdot 1}{7 \cdot 1} = \frac{2}{7}'
result: 'Sprawdź zdrowym rozsądkiem: $6$ siódmych podzielone równo między $3$ osoby to rzeczywiście **$\frac{2}{7}$** dla każdej!'
```

```callout
kind: uwaga
title: Dwie pułapki, na które nie dasz się złapać!
text: |-
  1. Odwracamy ZAWSZE **drugą liczbę (dzielnik)**, nigdy pierwszej (dzielnej)! Dzielenie nie jest przemienne.  
  2. Skracamy dopiero **PO** zamianie dzielenia na mnożenie! W zapisie $\frac{3}{4} : \frac{2}{3}$ NIE wolno skracać trójek na krzyż – po zamianie na $\frac{3}{4} \cdot \frac{3}{2}$ obie trójki stoją w liczniku i mnożą się, dając $9$!
```

Ułóż etapy obliczania $2\frac{1}{4} : 1\frac{1}{2}$ w odpowiedniej kolejności!

```order
title: Kolejność kroków przy dzieleniu liczb mieszanych
task: 'Ułóż etapy obliczania $2\frac{1}{4} : 1\frac{1}{2}$ od pierwszego kroku do ostatniego.'
items:
  - 'Zamień obie liczby mieszane na ułamki niewłaściwe: $\frac{9}{4} : \frac{3}{2}$.'
  - 'Zastąp dzielenie mnożeniem przez odwrotność dzielnika: $\frac{9}{4} \cdot \frac{2}{3}$.'
  - 'Skróć liczniki z mianownikami ($9$ z $3$ oraz $2$ z $4$): $\frac{3}{2} \cdot \frac{1}{1}$.'
  - 'Pomnóż i wyłącz całości: $\frac{3}{2} = 1\frac{1}{2}$.'
```

## Sprawdź się

```quiz
title: Odwrotność i dzielenie ułamków
questions:
  - question: 'Jaka jest odwrotność liczby mieszanej $1\frac{2}{5}$?'
    options:
      - text: '$\frac{5}{7}$'
        correct: true
      - text: '$1\frac{5}{2}$'
        feedback: 'Najpierw zamień $1\frac{2}{5}$ na ułamek niewłaściwy ($\frac{7}{5}$), a dopiero potem go odwróć!'
      - text: '$\frac{7}{5}$'
        feedback: '$\frac{7}{5}$ to ta sama liczba co $1\frac{2}{5}$, a nie jej odwrotność.'
      - text: '$\frac{2}{7}$'
    explanation: '$1\frac{2}{5} = \frac{7}{5}$, więc jej odwrotnością jest $\frac{5}{7}$ (bo $\frac{7}{5} \cdot \frac{5}{7} = 1$).'
  - question: 'Ile wynosi $4 : \frac{2}{5}$?'
    options:
      - text: '$10$'
        correct: true
      - text: '$1\frac{3}{5}$'
        feedback: 'Tu pomnożono $4$ przez $\frac{2}{5}$ zamiast przez odwrotność $\frac{5}{2}$!'
      - text: '$\frac{1}{10}$'
        feedback: 'Odwracamy drugą liczbę ($\frac{2}{5}$), a nie pierwszą ($4$)!'
      - text: '$8$'
    explanation: |
      Zamieniamy dzielenie przez $\frac{2}{5}$ na mnożenie przez odwrotność $\frac{5}{2}$:

      $$
      4 : \frac{2}{5} = 4 \cdot \frac{5}{2}
      $$

      Skracamy $4$ i $2$ przez $2$ i mnożymy:

      $$
      2 \cdot 5 = 10
      $$

      W $4$ całościach mieści się dokładnie $10$ porcji po $\frac{2}{5}$.
  - question: 'Oblicz $\frac{5}{6} : \frac{10}{9}$.'
    options:
      - text: '$\frac{3}{4}$'
        correct: true
      - text: '$1\frac{1}{3}$'
        feedback: 'Sprawdź, którą liczbę odwrócono – odwracamy zawsze dzielnik ($\frac{10}{9}$).'
      - text: '$\frac{25}{27}$'
        feedback: 'To wynik mnożenia $\frac{5}{6} \cdot \frac{10}{9}$, a my dzielimy!'
      - text: '$\frac{1}{2}$'
    explanation: |
      Zamieniamy dzielenie na mnożenie przez odwrotność drugiego ułamka:

      $$
      \frac{5}{6} : \frac{10}{9} = \frac{5}{6} \cdot \frac{9}{10}
      $$

      Skracamy $5$ z $10$ (zostają $1$ i $2$) oraz $9$ z $6$ (zostają $3$ i $2$):

      $$
      \frac{1 \cdot 3}{2 \cdot 2} = \frac{3}{4}
      $$
  - question: 'Ile wynosi $1\frac{3}{5} : 2\frac{2}{5}$?'
    options:
      - text: '$\frac{2}{3}$'
        correct: true
      - text: '$1\frac{1}{2}$'
      - text: '$\frac{3}{4}$'
      - text: '$3\frac{21}{25}$'
        feedback: 'Zamień liczby na ułamki niewłaściwe ($\frac{8}{5}$ i $\frac{12}{5}$) i pomnóż przez odwrotność drugiej.'
    explanation: |
      Zamieniamy liczby mieszane na ułamki niewłaściwe:

      $$
      1\frac{3}{5} : 2\frac{2}{5} = \frac{8}{5} : \frac{12}{5}
      $$

      Mnożymy przez odwrotność dzielnika i skracamy piątki:

      $$
      \frac{8}{5} \cdot \frac{5}{12} = \frac{8}{12}
      $$

      Skracamy wynik przez $4$:

      $$
      \frac{8}{12} = \frac{2}{3}
      $$
  - question: 'Bartek ma $3\frac{1}{2}\text{ m}$ wstążki i tnie ją na równe kawałki po $\frac{1}{4}\text{ m}$. Ile takich kawałków otrzyma?'
    options:
      - text: '$14$'
        correct: true
      - text: '$7$'
        feedback: 'W $1$ metrze mieszczą się $4$ ćwierćmetrowe kawałki, więc w $3\frac{1}{2}\text{ m}$ będzie ich więcej niż $12$!'
      - text: '$12$'
        feedback: 'Nie zapomnij o jeszcze pół metra wstążki – z niego powstaną $2$ dodatkowe kawałki.'
      - text: '$\frac{7}{8}$'
        feedback: 'Trzeba podzielić długość wstążki przez długość jednego kawałka, a nie pomnożyć.'
    explanation: |
      Zamieniamy $3\frac{1}{2}$ na ułamek niewłaściwy i mnożymy przez odwrotność $\frac{1}{4}$:

      $$
      3\frac{1}{2} : \frac{1}{4} = \frac{7}{2} \cdot 4
      $$

      Skracamy $4$ i $2$ przez $2$:

      $$
      7 \cdot 2 = 14
      $$

      Bartek otrzyma dokładnie **$14$ kawałków** wstążki.
```

```reveal
title: Zadanie 1 – poćwicz cztery typy dzielenia
prompt: |-
  Oblicz i zapisz wynik w najprostszej postaci:  
  a) $\frac{4}{9} : \frac{2}{3}$  
  b) $\frac{8}{11} : 4$  
  c) $6 : \frac{3}{4}$  
  d) $2\frac{2}{3} : 1\frac{1}{9}$
hint: 'Pamiętaj: najpierw zamień liczby mieszane na niewłaściwe, potem zamień dzielenie na mnożenie przez odwrotność dzielnika, a dopiero na końcu skracaj!'
steps:
  - label: 'Podpunkt a) – Mnożymy przez odwrotność $\frac{2}{3}$'
    eq: '\frac{4}{9} : \frac{2}{3} = \frac{4}{9} \cdot \frac{3}{2}'
    op: 'Skracamy $4$ z $2$ ($2$ i $1$) oraz $3$ z $9$ ($1$ i $3$)'
    why: 'Po zamianie na mnożenie skracamy na krzyż, żeby rachunki były najprostsze.'
  - eq: '\frac{2 \cdot 1}{3 \cdot 1} = \frac{2}{3}'
  - label: 'Podpunkt b) – Odwrotnością liczby $4$ jest $\frac{1}{4}$'
    eq: '\frac{8}{11} : 4 = \frac{8}{11} \cdot \frac{1}{4}'
    op: 'Skracamy $8$ i $4$ przez $4$ (zostają $2$ i $1$)'
    why: 'Dzielenie na $4$ to to samo co wzięcie jednej czwartej.'
  - eq: '\frac{2 \cdot 1}{11 \cdot 1} = \frac{2}{11}'
  - label: 'Podpunkt c) – Mnożymy $6$ przez odwrotność $\frac{3}{4}$'
    eq: '6 : \frac{3}{4} = 6 \cdot \frac{4}{3}'
    op: 'Skracamy $6$ i $3$ przez $3$ (zostają $2$ i $1$)'
    why: 'Po skróceniu mianownik znika i zostaje mnożenie liczb naturalnych.'
  - eq: '2 \cdot 4 = 8'
  - label: 'Podpunkt d) – Zamieniamy liczby mieszane na ułamki niewłaściwe'
    eq: '2\frac{2}{3} : 1\frac{1}{9} = \frac{8}{3} : \frac{10}{9}'
    op: 'Mnożymy przez odwrotność dzielnika ($\frac{9}{10}$)'
    why: 'Zawsze odwracamy drugą liczbę, nigdy pierwszej.'
  - eq: '\frac{8}{3} \cdot \frac{9}{10}'
    op: 'Skracamy $8$ z $10$ przez $2$ ($4$ i $5$) oraz $9$ z $3$ przez $3$ ($3$ i $1$)'
    why: 'Skracanie przed mnożeniem daje małe, wygodne liczby.'
  - eq: '\frac{4 \cdot 3}{1 \cdot 5} = \frac{12}{5}'
    op: 'Wyłączamy całości z ułamka niewłaściwego'
    why: 'W dwunastu piątych mieszczą się $2$ całości ($\frac{10}{5}$) i zostają $\frac{2}{5}$.'
  - eq: '\frac{12}{5} = 2\frac{2}{5}'
result: 'Wyniki: a) **$\frac{2}{3}$**, b) **$\frac{2}{11}$**, c) **$8$**, d) **$2\frac{2}{5}$**.'
```

```reveal
title: Zadanie 2 – dzbanek kakao Mai
prompt: 'Maja przygotowała w dużym dzbanku $2\frac{1}{4}\text{ l}$ ciepłego kakao i rozlewa je do filiżanek o pojemności $\frac{3}{8}\text{ l}$. Ile pełnych filiżanek napełni?'
hint: 'Zadaj pytanie o mieszczenie: ile razy $\frac{3}{8}\text{ l}$ mieści się w $2\frac{1}{4}\text{ l}$?'
steps:
  - label: 'Krok 1 – Zapisujemy dzielenie i zamieniamy liczbę mieszaną na ułamek niewłaściwy'
    eq: '2\frac{1}{4} : \frac{3}{8} = \frac{9}{4} : \frac{3}{8}'
    op: 'Zastępujemy dzielenie mnożeniem przez odwrotność $\frac{3}{8}$'
    why: 'Dzielenie przez ułamek jest równe mnożeniu przez jego odwrotność ($\frac{8}{3}$).'
  - label: 'Krok 2 – Mnożenie przez odwrotność'
    eq: '\frac{9}{4} \cdot \frac{8}{3}'
    op: 'Skracamy $9$ z $3$ przez $3$ ($3$ i $1$) oraz $8$ z $4$ przez $4$ ($2$ i $1$)'
    why: 'Oba mianowniki skracają się całkowicie do jedynek!'
  - label: 'Krok 3 – Obliczamy liczbę filiżanek'
    eq: '3 \cdot 2 = 6'
result: 'Maja napełni dokładnie **$6$ pełnych filiżanek**.'
```

```reveal
title: Zadanie 3 – czy dzielenie zawsze zmniejsza?
prompt: 'Oblicz dwa ilorazy: $3 : \frac{1}{2}$ oraz $3 : 1\frac{1}{2}$. Wyjaśnij własnymi słowami, dlaczego dzielenie przez ułamek właściwy daje wynik **większy** od dzielnej.'
hint: 'Pomyśl o dzieleniu jako o liczeniu porcji: jeśli porcja jest mniejsza niż $1$ całość, czy zmieści się ich dużo, czy mało?'
steps:
  - label: 'Iloraz 1 – Dzielenie przez ułamek mniejszy od $1$'
    eq: '3 : \frac{1}{2} = 3 \cdot 2'
    op: 'Wykonujemy mnożenie'
    why: 'Odwrotnością $\frac{1}{2}$ jest $2$ – w każdej całości mieszczą się $2$ połówki.'
  - eq: '3 \cdot 2 = 6'
    note: 'Wynik $6$ jest **większy** od dzielnej $3$!'
  - label: 'Iloraz 2 – Dzielenie przez liczbę większą od $1$'
    text: 'Zamieniamy $1\frac{1}{2} = \frac{3}{2}$ i mnożymy przez odwrotność $\frac{2}{3}$.'
    eq: '3 : 1\frac{1}{2} = 3 \cdot \frac{2}{3}'
    op: 'Skracamy trójki i odczytujemy wynik'
    why: 'Trójka w liczniku i trójka w mianowniku skracają się do jedynek.'
  - eq: '1 \cdot 2 = 2'
    note: 'Wynik $2$ jest **mniejszy** od dzielnej $3$.'
result: 'Gdy dzielimy przez ułamek właściwy (mniejszy od $1$), sprawdzamy, ile **małych** porcji zmieści się w całości – a małych porcji zawsze zmieści się **więcej** niż całych jedności, więc wynik rośnie!'
```

## Podsumowanie

- **Liczby odwrotne** to takie dwie liczby, których iloczyn wynosi $1$. Liczba **$0$ nie ma odwrotności**.
- Odwrotność liczby mieszanej znajdujemy, zamieniając ją najpierw na ułamek niewłaściwy.
- **Dzielenie przez ułamek** jest równe **mnożeniu przez jego odwrotność**: $\frac{a}{b} : \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c}$.
- Zawsze odwracamy **dzielnik** (drugą liczbę), a skracamy dopiero **po** zamianie dzielenia na mnożenie.
