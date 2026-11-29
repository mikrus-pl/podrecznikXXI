---
title: "Warsztat: łączenie nawiasów, ułamków, potęg i pierwiastków"
requirements: ["kl7-8.1.3", "kl7-8.1.5", "kl7-8.1.8", "kl7-8.1.9"]
minutes: 45
status: szkic
goals:
  - 'zastosujesz bezpieczną kolejność wykonywania działań w wyrażeniach łączących nawiasy, ułamki, potęgi (w tym ujemne) i pierwiastki,'
  - 'rozpoznasz „niewidzialne nawiasy” tworzone przez kreskę ułamkową oraz znak pierwiastka,'
  - 'unikniesz błędów znakowych w wyrażeniach typu $-3^2$ i $(-3)^2$ oraz przy wykładnikach ujemnych,'
  - 'uprościsz wielokrokowe wyrażenia arytmetyczne z potęgami i pierwiastkami bez kalkulatora.'
keywords: [kolejność działań, potęgi, wykładnik ujemny, pierwiastki, nawiasy, ułamki, wyrażenie arytmetyczne]
---

## Gdy wszystkie narzędzia spotykają się w jednym zadaniu

Spójrz na taki zapis:
$$
\left(\frac{1}{3}\right)^{-2} + \sqrt[3]{-27} \cdot (5 - 2^3)
$$

Na pierwszy rzut oka może wyglądać groźnie – są tu ułamek, ujemny wykładnik, pierwiastek sześcienny z liczby ujemnej, mnożenie i nawias z potęgą. A jednak każdy pojedynczy kawałek tego wyrażenia potrafisz już obliczyć bez wysiłku!

Cały sekret rozwiązywania długich wyrażeń arytmetycznych polega na tym, żeby **nie robić wszystkiego naraz**, tylko rozbierać wyrażenie warstwa po warstwie według żelaznej drabiny kolejności działań.

## Drabina kolejności działań i dwa „niewidzialne nawiasy”

```scene
model: matematyka/kolejnosc-i-nawiasy-drzewko
title: Niewidzialne nawiasy i dwie miny
caption: 'U góry zapis, pod nim drzewko: działanie wisi pod liczbami, których potrzebuje, i liczy się dopiero wtedy, gdy nad nim są same liczby. Przełącznik „Ukryte nawiasy” rysuje nawias pod daszkiem pierwiastka i przy kresce ułamkowej.'
height: 480
params: { wyrazenie: pierwiastek, krok: 0, nawiasy: true }
controls:
  - id: wyrazenie
    label: Przykład
    type: choice
    options:
      - { value: pierwiastek, label: '√(9 + 16)' }
      - { value: minus7, label: '(−3)² i −3²' }
      - { value: wykladnik, label: 'wykładnik ujemny' }
  - id: odczyt
    label: Odczyt
    type: choice
    options: [{ value: zasady, label: według zasad }, { value: zly, label: błędny }]
  - { id: nawiasy, label: Ukryte nawiasy, type: toggle, value: true }
steps:
  - title: Daszek to nawias
    text: 'Pod daszkiem pierwiastka stoi dodawanie. Daszek działa jak nawias (przerywany): pierwiastek wisi pod całą sumą i musi na nią poczekać.'
    focus: ukryty
    state: { wyrazenie: pierwiastek, krok: 0, odczyt: zasady, nawiasy: true }
  - title: Najpierw suma
    text: '$9 + 16 = 25$, dopiero potem $\sqrt{25} = 5$.'
    state: { wyrazenie: pierwiastek, krok: 2, odczyt: zasady, nawiasy: true }
  - title: Inne drzewko, inny wynik
    text: 'Błędny odczyt $\sqrt{9} + \sqrt{16} = 3 + 4 = 7$ to zupełnie inne drzewko – dwa pierwiastki i dodawanie na końcu.'
    state: { wyrazenie: pierwiastek, krok: 3, odczyt: zly, nawiasy: true }
  - title: Mina 1 – minus przy potędze
    text: 'W $(-3)^2$ minus jest częścią liczby pod potęgą. W $-3^2$ minus wisi pod potęgą i czeka na jej wynik.'
    focus: drzewko
    state: { wyrazenie: minus7, krok: 0, odczyt: zasady }
  - title: 9 i −9
    text: '$(-3)^2 = (-3) \cdot (-3) = 9$, a $-3^2 = -(3 \cdot 3) = -9$.'
    state: { wyrazenie: minus7, krok: 2, odczyt: zasady }
  - title: Mina 2 – wykładnik ujemny
    text: 'Minus w wykładniku nie robi liczby ujemnej. Policz w pamięci $2^{-3}$ i $\left(\frac{1}{3}\right)^{-2}$, a potem kliknij „Dalej”.'
    state: { wyrazenie: wykladnik, krok: 0, odczyt: zasady }
  - title: Odwrotność
    text: '$2^{-3} = \frac{1}{2^3} = \frac{1}{8}$ i $\left(\frac{1}{3}\right)^{-2} = 3^2 = 9$ – obie liczby są dodatnie.'
    focus: komunikat
    state: { wyrazenie: wykladnik, krok: 1, odczyt: zasady }
parts:
  - id: zapis
    name: Zapis
    text: 'Wyrażenie tak, jak stoi w zeszycie. Podświetlone jest działanie, które liczymy teraz.'
  - id: ukryty
    name: Ukryty nawias
    text: 'Daszek pierwiastka i kreska ułamkowa obejmują całe wyrażenie jak nawiasy, choć nikt ich nie rysuje.'
  - id: drzewko
    name: Drzewko działań
    text: 'Każde działanie wisi pod liczbami, których potrzebuje. Im niżej, tym później je liczymy.'
  - id: nastepne
    name: Następne działanie
    text: 'Ma nad sobą same liczby i jest pierwsze w kolejności działań. Kliknij je, żeby je policzyć.'
  - id: komunikat
    name: Powód
    text: 'Pod drzewkiem: ostatni rachunek, następne działanie i dlaczego właśnie ono.'
```

```steps
title: Cztery piętra kolejności działań (od najwyższego priorytetu)
steps:
  - icon: '1️⃣'
    title: 'Nawiasy – także te niewidzialne!'
    text: 'Najpierw wykonujemy działania **wewnątrz nawiasów**. Pamiętaj też o dwóch „niewidzialnych nawiasach”: **kreska ułamkowa** (najpierw osobno licznik i osobno mianownik) oraz **daszek pierwiastka** (najpierw dodawanie lub odejmowanie pod pierwiastkiem, np. $\sqrt{9 + 16} = \sqrt{25}$).'
  - icon: '2️⃣'
    title: 'Potęgowanie i pierwiastkowanie'
    text: 'Na tym piętrze obliczamy potęgi (w tym zamieniamy wykładniki ujemne, np. $2^{-3} = \frac{1}{8}$) oraz wyciągamy pierwiastki. Zawsze uważaj na różnicę między $(-3)^2 = 9$ a $-3^2 = -9$!'
  - icon: '3️⃣'
    title: 'Mnożenie i dzielenie'
    text: 'Mnożenie i dzielenie są równouprawnione – wykonujemy je **od lewej do prawej** (tu możemy też łączyć pierwiastki tego samego stopnia przy mnożeniu i dzieleniu).'
  - icon: '4️⃣'
    title: 'Dodawanie i odejmowanie'
    text: 'Dopiero na samym końcu dodajemy i odejmujemy otrzymane liczby – również **od lewej do prawej**.'
done: Mam drabinę w głowie!
```

```callout
kind: uwaga
title: 'Dwie miny, na których najłatwiej się potknąć'
text: |-
  1. **Minus przy potędze:** $(-3)^2 = (-3) \cdot (-3) = 9$, ale $-3^2 = -(3 \cdot 3) = -9$. Nawias decyduje o tym, czy minus podlega potęgowaniu!
  2. **Wykładnik ujemny NIE robi liczby ujemnej:** $2^{-3}$ to odwrotność potęgi dodatniej, czyli $\frac{1}{2^3} = \frac{1}{8}$ (liczba dodatnia!), a $\left(\frac{1}{3}\right)^{-2} = 3^2 = 9$.
```

## Warsztat: cztery przykłady krok po kroku

Prześledź spokojnie cztery różne typy wyrażeń. Zwróć uwagę, jak czytelny zapis linijka pod linijką chroni przed pomyłką.

```scene
model: matematyka/kolejnosc-i-nawiasy-drzewko
title: Warsztat na drzewku
caption: 'Klikaj „Dalej” albo podświetlone działanie. Zapis u góry to kolejne linijki rachunku. Tryb „Twoja kolej” niczego nie podświetla – to Ty klikasz działanie, które da się teraz policzyć.'
height: 480
params: { wyrazenie: przyklad1, krok: 0 }
controls:
  - id: wyrazenie
    label: Przykład
    type: choice
    options:
      - { value: przyklad1, label: 'Przykład 1' }
      - { value: przyklad3, label: 'Przykład 3' }
  - { id: zgadnij, label: Twoja kolej, type: toggle, value: false }
steps:
  - title: Jedno piętro – trzy działania
    text: 'W $(-3)^2 - \sqrt{64} + 2^{-1} \cdot 4$ aż trzy działania mają nad sobą same liczby: dwie potęgi i pierwiastek. Wszystkie stoją na tym samym piętrze kolejności.'
    focus: drzewko
    state: { wyrazenie: przyklad1, krok: 0, zgadnij: false }
  - title: Uproszczona linijka
    text: '$(-3)^2 = 9$, $\sqrt{64} = 8$, $2^{-1} = \frac{1}{2}$. Nowa linijka: $9 - 8 + \frac{1}{2} \cdot 4$.'
    state: { wyrazenie: przyklad1, krok: 3, zgadnij: false }
  - title: Mnożenie, potem od lewej
    text: '$\frac{1}{2} \cdot 4 = 2$, potem $9 - 8 + 2 = 1 + 2 = 3$.'
    focus: komunikat
    state: { wyrazenie: przyklad1, krok: 6, zgadnij: false }
  - title: Przykład 3 – najpierw nawias
    text: 'W $\left(\frac{1}{3}\right)^{-2} + \sqrt[3]{-27} \cdot (5 - 2^3)$ najpierw wnętrze nawiasu, a w nim potęga: $2^3 = 8$.'
    focus: nawias
    state: { wyrazenie: przyklad3, krok: 0, zgadnij: false }
  - title: Nawias daje −3
    text: '$5 - 8 = -3$. Wynik z nawiasu to liczba ujemna – w zapisie zostaje w nawiasie: $\cdot (-3)$.'
    state: { wyrazenie: przyklad3, krok: 2, zgadnij: false }
  - title: Potęga i pierwiastek
    text: '$\left(\frac{1}{3}\right)^{-2} = 9$ i $\sqrt[3]{-27} = -3$. Linijka: $9 + (-3) \cdot (-3)$.'
    state: { wyrazenie: przyklad3, krok: 4, zgadnij: false }
  - title: Mnożenie i dodawanie
    text: '$(-3) \cdot (-3) = 9$, a $9 + 9 = 18$.'
    focus: komunikat
    state: { wyrazenie: przyklad3, krok: 6, zgadnij: false }
  - title: Twoja kolej
    text: 'Przykład 3 jeszcze raz – tym razem nic nie jest podświetlone. Klikaj działania w swojej kolejności; jeśli coś musi poczekać, scena powie dlaczego.'
    state: { wyrazenie: przyklad3, krok: 0, zgadnij: true }
parts:
  - id: zapis
    name: Linijka rachunku
    text: 'Po każdym działaniu przepisujemy całą linijkę, zmienia się tylko jedno miejsce.'
  - id: drzewko
    name: Drzewko działań
    text: 'Działanie wisi pod liczbami, których potrzebuje. Te z samymi liczbami nad sobą można liczyć.'
  - id: nastepne
    name: Następne działanie
    text: 'Pierwsze w kolejności spośród działań, które mają nad sobą same liczby.'
  - id: lisc
    name: Rząd liczb
    text: 'Liczby, które już mamy. Policzone działanie wskakuje tu jako nowa liczba.'
  - id: komunikat
    name: Powód
    text: 'Ostatni rachunek, następne działanie i powód – np. „wykładnik ujemny: odwrotność potęgi”.'
```

### Przykład 1: Nawias, pierwiastek i wykładnik ujemny

Oblicz: $(-3)^2 - \sqrt{64} + 2^{-1} \cdot 4$

1. Potęgowanie i pierwiastkowanie: $(-3)^2 = 9$, $\sqrt{64} = 8$, $2^{-1} = \frac{1}{2}$.
2. Zapisujemy uproszczoną linijkę: $9 - 8 + \frac{1}{2} \cdot 4$.
3. Mnożenie: $\frac{1}{2} \cdot 4 = 2$.
4. Dodawanie i odejmowanie od lewej do prawej: $9 - 8 + 2 = 1 + 2 = \mathbf{3}$.

### Przykład 2: Kreska ułamkowa i minus bez nawiasu

Oblicz: $\frac{\sqrt{50} + \sqrt{8}}{\sqrt{2}} - 3^2$

1. Najpierw licznik (niewidzialny nawias!): wyłączamy czynniki przed pierwiastek:
   $$\sqrt{50} + \sqrt{8} = 5\sqrt{2} + 2\sqrt{2} = 7\sqrt{2}$$
2. Dzielimy licznik przez mianownik: $\frac{7\sqrt{2}}{\sqrt{2}} = 7$.
   *(Drugi sposób: rozdzielamy ułamek na $\frac{\sqrt{50}}{\sqrt{2}} + \frac{\sqrt{8}}{\sqrt{2}} = \sqrt{25} + \sqrt{4} = 5 + 2 = 7$.)*
3. Obliczamy potęgę: $3^2 = 9$ (minus stoi przed potęgą!).
4. Odejmujemy: $7 - 9 = \mathbf{-2}$.

### Przykład 3: Wyrażenie ze wstępu lekcji

Oblicz: $\left(\frac{1}{3}\right)^{-2} + \sqrt[3]{-27} \cdot (5 - 2^3)$

1. Najpierw wnętrze nawiasu $(5 - 2^3)$: $2^3 = 8$, więc $5 - 8 = -3$.
2. Pozostałe potęgi i pierwiastki: $\left(\frac{1}{3}\right)^{-2} = 3^2 = 9$ oraz $\sqrt[3]{-27} = -3$.
3. Zapisujemy całą linijkę: $9 + (-3) \cdot (-3)$.
4. Mnożenie: $(-3) \cdot (-3) = 9$.
5. Dodawanie: $9 + 9 = \mathbf{18}$.

### Przykład 4: Prawa działań na potęgach pod pierwiastkiem

Oblicz: $\sqrt{\frac{2^5 \cdot 3^4}{2^3 \cdot 3^2}}$

Zamiast mnożyć wielkie liczby ($32 \cdot 81 = 2592$), użyj praw działań na potęgach pod pierwiastkiem!
$$
\sqrt{\frac{2^5 \cdot 3^4}{2^3 \cdot 3^2}} = \sqrt{2^{5-3} \cdot 3^{4-2}} = \sqrt{2^2 \cdot 3^2} = \sqrt{4 \cdot 9} = \sqrt{36} = \mathbf{6}
$$

```callout
kind: wskazowka
title: Nie śpiesz się z wymnażaniem dużych liczb!
text: 'Jeśli pod pierwiastkiem widzisz potęgi albo ułamek z iloczynami, najpierw **skróć potęgi** lub **rozbij pierwiastek iloczynu**! Liczenie $\sqrt{2^2 \cdot 3^2} = 2 \cdot 3 = 6$ trwa sekundę, a podnoszenie wszystkiego do potęg prowadzi do dużych liczb i zbędnych pomyłek.'
```

## Trening warsztatowy

```order
task: 'Ułóż kroki obliczania wyrażenia $12 - 2 \cdot (3 - \sqrt{25})^2$ we właściwej kolejności.'
items:
  - 'Obliczenie pierwiastka wewnątrz nawiasu: $\sqrt{25} = 5$'
  - 'Odejmowanie w nawiasie: $3 - 5 = -2$'
  - 'Podniesienie wyniku z nawiasu do kwadratu: $(-2)^2 = 4$'
  - 'Mnożenie przed nawiasem: $2 \cdot 4 = 8$'
  - 'Końcowe odejmowanie: $12 - 8 = 4$'
```

```reveal
title: Zadanie 1 – trzy wyrażenia z potęgami i pierwiastkami
prompt: 'Oblicz krok po kroku: a) $2^4 - 3 \cdot \sqrt{25} + (-1)^5$, b) $\left(\frac{2}{5}\right)^{-1} + \sqrt{2\frac{1}{4}}$, c) $\frac{5 \cdot \sqrt[3]{-8} + 2^4}{(-3)^2 - 6}$.'
hint: 'W b) najpierw odwróć ułamek z wykładnikiem $-1$ i zamień liczbę mieszaną na ułamek niewłaściwy. W c) policz osobno cały licznik i cały mianownik.'
answer: 'a) $16 - 3 \cdot 5 + (-1) = 16 - 15 - 1 = \mathbf{0}$. b) $\frac{5}{2} + \sqrt{\frac{9}{4}} = \frac{5}{2} + \frac{3}{2} = \frac{8}{2} = \mathbf{4}$. c) Licznik: $5 \cdot (-2) + 16 = -10 + 16 = 6$. Mianownik: $9 - 6 = 3$. Wynik: $\frac{6}{3} = \mathbf{2}$.'
```

```reveal
title: Zadanie 2 – prawa działań na pierwiastkach i potęgach w parze
prompt: 'Oblicz bez kalkulatora: a) $\sqrt{3} \cdot \sqrt{12} - 2^{-2} \cdot 8$, b) $\sqrt{3^2 + 4^2} \cdot 5^{-1} + \sqrt[3]{0{,}001}$, c) $\sqrt{\frac{5^5 \cdot 2^3}{5^3 \cdot 2}}$.'
hint: 'W b) pamiętaj, że pod pierwiastkiem jest suma – najpierw podnieś do kwadratu i dodaj! W c) najpierw podziel potęgi o tych samych podstawach.'
answer: 'a) $\sqrt{36} - \frac{1}{4} \cdot 8 = 6 - 2 = \mathbf{4}$. b) $\sqrt{9 + 16} \cdot \frac{1}{5} + 0{,}1 = \sqrt{25} \cdot \frac{1}{5} + 0{,}1 = 5 \cdot \frac{1}{5} + 0{,}1 = 1 + 0{,}1 = \mathbf{1{,}1}$. c) $\sqrt{5^{5-3} \cdot 2^{3-1}} = \sqrt{5^2 \cdot 2^2} = \sqrt{25 \cdot 4} = \sqrt{100} = \mathbf{10}$.'
```

```match
title: Połącz wyrażenie z jego dokładnym wynikiem
pairs:
  - { left: '$-4^2 + \sqrt{16}$', right: '$-12$' }
  - { left: '$(-4)^2 + \sqrt{16}$', right: '$20$' }
  - { left: '$3^{-1} \cdot \sqrt{81}$', right: '$3$' }
  - { left: '$2^3 + \sqrt[3]{-8}$', right: '$6$' }
  - { left: '$(2\sqrt{5})^2 - 5^2$', right: '$-5$' }
```

## Sprawdź się

```quiz
title: Sprawdź biegłość w łączeniu działań
questions:
  - question: 'Ile wynosi wartość wyrażenia $10 - 2 \cdot \sqrt{9} + 2^0$?'
    options:
      - text: '$5$'
        correct: true
      - text: '$25$'
        feedback: 'Mnożenie wykonujemy przed odejmowaniem! Nie wolno najpierw policzyć $10 - 2 = 8$. Najpierw $2 \cdot 3 = 6$, potem $10 - 6 + 1 = 5$.'
      - text: '$4$'
        feedback: 'Pamiętaj, że każda niezerowa liczba podniesiona do potęgi zero wynosi $1$: $2^0 = 1$, a nie $0$!'
      - text: '$3$'
        feedback: 'Sprawdź kolejność od lewej do prawej: $10 - 6 + 1 = 4 + 1 = 5$ (nie $10 - (6 + 1)$!).'
  - question: 'Ile wynosi wartość wyrażenia $(-2)^3 + \sqrt[3]{-64}$?'
    options:
      - text: '$-12$'
        correct: true
      - text: '$-4$'
        feedback: 'Obie liczby są ujemne: $(-2)^3 = -8$ oraz $\sqrt[3]{-64} = -4$. Ich suma to $-8 + (-4) = -12$!'
      - text: '$4$'
        feedback: 'Nieparzysta potęga liczby ujemnej jest ujemna: $(-2)^3 = -8$, a nie $+8$.'
      - text: '$12$'
        feedback: 'Sprawdź znaki obu składników – oba są ujemne!'
  - question: 'Ile wynosi wartość wyrażenia $\left(\frac{1}{2}\right)^{-3} - \sqrt{16 + 9}$?'
    options:
      - text: '$3$'
        correct: true
      - text: '$1$'
        feedback: 'Pod pierwiastkiem jest dodawanie! Najpierw dodaj: $\sqrt{16 + 9} = \sqrt{25} = 5$ (nie $4 + 3 = 7$). Stąd $8 - 5 = 3$.'
      - text: '$-13$'
        feedback: 'Wykładnik ujemny odwraca ułamek, nie zmienia znaku liczby: $\left(\frac{1}{2}\right)^{-3} = 2^3 = 8$, nie $-8$!'
      - text: '$-4{,}875$'
        feedback: 'Zwróć uwagę na minus w wykładniku: $\left(\frac{1}{2}\right)^{-3} = 2^3 = 8$, a nie $\frac{1}{8}$.'
  - question: 'Ile wynosi wartość ułamka $\frac{\sqrt{75} - \sqrt{12}}{\sqrt{3}}$?'
    options:
      - text: '$3$'
        correct: true
      - text: '$\sqrt{21}$'
        feedback: 'Nie wolno odejmować $75 - 12 = 63$ pod pierwiastkiem! Wyłącz czynniki w liczniku: $5\sqrt{3} - 2\sqrt{3} = 3\sqrt{3}$, a po podzieleniu przez $\sqrt{3}$ dostajesz $3$.'
      - text: '$7$'
        feedback: 'W liczniku jest odejmowanie, nie dodawanie: $5\sqrt{3} - 2\sqrt{3} = 3\sqrt{3}$.'
      - text: '$3\sqrt{3}$'
        feedback: 'To wynik samego licznika – podziel go jeszcze przez $\sqrt{3}$ z mianownika!'
  - question: 'Które działanie należy wykonać jako PIERWSZE w wyrażeniu $5 + 3 \cdot (4 - \sqrt{16})^2$?'
    options:
      - text: 'Obliczenie $\sqrt{16}$ wewnątrz nawiasu'
        correct: true
      - text: 'Dodawanie $5 + 3$'
        feedback: 'Dodawanie stoi na najniższym piętrze kolejności działań – wykonujemy je dopiero na samym końcu!'
      - text: 'Mnożenie $3 \cdot 4$'
        feedback: 'Najpierw musimy obliczyć wartość wewnątrz nawiasu i podnieść ją do kwadratu.'
      - text: 'Podniesienie liczby $4$ do kwadratu'
        feedback: 'Kwadrat dotyczy całego nawiasu $(4 - \sqrt{16})$, więc najpierw trzeba obliczyć jego wnętrze.'
```

## Podsumowanie

- Zawsze trzymamy się kolejności działań: **nawiasy** $\to$ **potęgi i pierwiastki** $\to$ **mnożenie i dzielenie (od lewej)** $\to$ **dodawanie i odejmowanie (od lewej)**.
- **Kreska ułamkowa** i **daszek pierwiastka** działają jak niewidzialne nawiasy – najpierw obliczamy wyrażenie w liczniku, w mianowniku lub pod pierwiastkiem.
- Zawsze rozróżniamy $(-a)^2 = a^2$ od $-a^2 = -(a^2)$ oraz pamiętamy, że ujemny wykładnik daje **odwrotność**, a nie liczbę ujemną.
- Zapisywanie rachunków spokojnie **linijka pod linijką** oraz skracanie potęg przed mnożeniem pozwala uniknąć niemal wszystkich błędów obliczeniowych.
