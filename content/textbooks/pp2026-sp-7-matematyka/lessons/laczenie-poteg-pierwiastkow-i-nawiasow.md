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
  1. **Minus przy potędze:** w $(-3)^2$ potęgujemy całą liczbę ujemną ($-3$ razy $-3$), więc wynik to $9$; natomiast w $-3^2$ minus czeka przed potęgą $3^2 = 9$, więc wynik to $-9$. Nawias decyduje o tym, czy minus podlega potęgowaniu!
  2. **Wykładnik ujemny NIE robi liczby ujemnej:** $2^{-3}$ to odwrotność potęgi dodatniej, czyli $\frac{1}{2^3}$, a więc $\frac{1}{8}$ (liczba dodatnia!), natomiast $\left(\frac{1}{3}\right)^{-2}$ daje $3^2$, czyli $9$.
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

```derivation
title: 'Przykład 1 – Potęgi i pierwiastek w jednej linijce'
steps:
  - label: 'Krok 1 – Wyrażenie początkowe'
    eq: '(-3)^2 - \sqrt{64} + 2^{-1} \cdot 4'
    op: 'Obliczamy wszystkie potęgi i pierwiastek na tym samym piętrze kolejności'
    why: 'Potęgowanie i pierwiastkowanie wykonujemy przed mnożeniem i dodawaniem: $(-3)^2 = 9$, $\sqrt{64} = 8$ oraz $2^{-1} = \frac{1}{2}$.'
  - label: 'Krok 2 – Uproszczona linijka'
    eq: '9 - 8 + \frac{1}{2} \cdot 4'
    op: 'Wykonujemy mnożenie $\frac{1}{2} \cdot 4 = 2$'
    why: 'Mnożenie ma pierwszeństwo przed dodawaniem i odejmowaniem.'
  - label: 'Krok 3 – Dodawanie i odejmowanie od lewej do prawej'
    eq: '9 - 8 + 2'
    op: 'Najpierw odejmujemy $9 - 8 = 1$'
    why: 'Dodawanie i odejmowanie wykonujemy zawsze ściśle od lewej do prawej.'
  - eq: '1 + 2 = 3'
result: 'Wartość wyrażenia wynosi **$3$**.'
```

### Przykład 2: Kreska ułamkowa i minus bez nawiasu

```derivation
title: 'Przykład 2 – Niewidzialny nawias w liczniku i minus przed potęgą'
steps:
  - label: 'Krok 1 – Wyrażenie początkowe'
    eq: '\frac{\sqrt{50} + \sqrt{8}}{\sqrt{2}} - 3^2'
    op: 'W liczniku wyłączamy czynniki przed pierwiastek ($\sqrt{50} = 5\sqrt{2}$ i $\sqrt{8} = 2\sqrt{2}$)'
    why: 'Kreska ułamkowa działa jak niewidzialny nawias – najpierw porządkujemy cały licznik.'
  - label: 'Krok 2 – Dodawanie podobnych pierwiastków w liczniku'
    eq: '\frac{5\sqrt{2} + 2\sqrt{2}}{\sqrt{2}} - 3^2'
    op: 'Dodajemy $5\sqrt{2} + 2\sqrt{2} = 7\sqrt{2}$'
    why: 'Oba składniki mają ten sam pierwiastek $\sqrt{2}$, więc możemy zsumować liczby przed nim.'
  - eq: '\frac{7\sqrt{2}}{\sqrt{2}} - 3^2'
    op: 'Skracamy $\sqrt{2}$ w liczniku i mianowniku oraz obliczamy $3^2 = 9$'
    why: 'Po skróceniu ułamka zostaje $7$, a minus stoi przed potęgą $3^2$, więc nie podlega podniesieniu do kwadratu.'
  - label: 'Krok 3 – Końcowe odejmowanie'
    eq: '7 - 9 = -2'
    note: 'Drugi sposób na ułamek: rozdzielamy go na $\frac{\sqrt{50}}{\sqrt{2}} + \frac{\sqrt{8}}{\sqrt{2}}$, co daje $\sqrt{25} + \sqrt{4}$, czyli $5 + 2 = 7$.'
result: 'Wartość wyrażenia wynosi **$-2$**.'
```

### Przykład 3: Wyrażenie ze wstępu lekcji

```derivation
title: 'Przykład 3 – Rozbieranie wyrażenia warstwa po warstwie'
steps:
  - label: 'Krok 1 – Wyrażenie początkowe'
    eq: '\left(\frac{1}{3}\right)^{-2} + \sqrt[3]{-27} \cdot (5 - 2^3)'
    op: 'Zaczynamy od potęgi wewnątrz nawiasu ($2^3 = 8$)'
    why: 'Działania w nawiasie mają najwyższy priorytet, a w środku nawiasu potęgowanie wyprzedza odejmowanie.'
  - eq: '\left(\frac{1}{3}\right)^{-2} + \sqrt[3]{-27} \cdot (5 - 8)'
    op: 'Odejmujemy w nawiasie ($5 - 8 = -3$)'
    why: 'Wynik ujemny zostawiamy w nawiasie, aby znak mnożenia i minus nie stały obok siebie.'
  - label: 'Krok 2 – Pozostałe potęgi i pierwiastki'
    eq: '\left(\frac{1}{3}\right)^{-2} + \sqrt[3]{-27} \cdot (-3)'
    op: 'Obliczamy $\left(\frac{1}{3}\right)^{-2} = 3^2 = 9$ oraz $\sqrt[3]{-27} = -3$'
    why: 'Ujemny wykładnik odwraca ułamek, a $(-3)^3 = -27$.'
  - eq: '9 + (-3) \cdot (-3)'
    op: 'Wykonujemy mnożenie $(-3) \cdot (-3) = 9$'
    why: 'Mnożenie wyprzedza dodawanie, a dwa minusy dają plus.'
  - label: 'Krok 3 – Końcowe dodawanie'
    eq: '9 + 9 = 18'
result: 'Wartość wyrażenia ze wstępu lekcji wynosi **$18$**.'
```

### Przykład 4: Prawa działań na potęgach pod pierwiastkiem

Zamiast mnożyć wielkie liczby ($32 \cdot 81 = 2592$), użyj praw działań na potęgach pod pierwiastkiem!

```derivation
title: 'Przykład 4 – Skracanie potęg pod pierwiastkiem'
steps:
  - label: 'Krok 1 – Wyrażenie początkowe'
    eq: '\sqrt{\frac{2^5 \cdot 3^4}{2^3 \cdot 3^2}}'
    op: 'Dzielimy potęgi o tych samych podstawach, odejmując wykładniki'
    why: 'Daszek pierwiastka działa jak niewidzialny nawias – najpierw upraszczamy ułamek w środku.'
  - eq: '\sqrt{2^{5 - 3} \cdot 3^{4 - 2}}'
    op: 'Obliczamy różnice w wykładnikach ($5 - 3 = 2$ i $4 - 2 = 2$)'
    why: 'Zamiast wielkich liczb dostajemy same kwadraty.'
  - label: 'Krok 2 – Kwadraty pod pierwiastkiem'
    eq: '\sqrt{2^2 \cdot 3^2}'
    op: 'Obliczamy $2^2 = 4$ oraz $3^2 = 9$'
    why: 'Możemy też od razu rozbić pierwiastek iloczynu na $2 \cdot 3 = 6$.'
  - eq: '\sqrt{4 \cdot 9}'
    op: 'Mnożymy pod pierwiastkiem ($4 \cdot 9 = 36$) i wyciągamy pierwiastek'
    why: 'Liczba $36$ jest kwadratem szóstki.'
  - label: 'Krok 3 – Wynik końcowy'
    eq: '\sqrt{36} = 6'
result: 'Wartość wyrażenia wynosi dokładnie **$6$** – bez mnożenia wielkich liczb!'
```

```callout
kind: wskazowka
title: Nie śpiesz się z wymnażaniem dużych liczb!
text: 'Jeśli pod pierwiastkiem widzisz potęgi albo ułamek z iloczynami, najpierw **skróć potęgi** lub **rozbij pierwiastek iloczynu**! Liczenie $\sqrt{2^2 \cdot 3^2}$ daje od razu $2 \cdot 3$, czyli $6$, podczas gdy podnoszenie wszystkiego do potęg prowadzi do dużych liczb i zbędnych pomyłek.'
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
steps:
  - label: 'Podpunkt a – Wyrażenie początkowe'
    eq: '2^4 - 3 \cdot \sqrt{25} + (-1)^5'
    op: 'Obliczamy potęgi i pierwiastek ($2^4 = 16$, $\sqrt{25} = 5$, $(-1)^5 = -1$)'
    why: 'Potęgowanie i pierwiastkowanie stoją wyżej w kolejności działań niż mnożenie i dodawanie.'
  - eq: '16 - 3 \cdot 5 + (-1)'
    op: 'Wykonujemy mnożenie $3 \cdot 5 = 15$ i zapisujemy $+(-1)$ jako $-1$'
    why: 'Mnożenie wykonujemy przed odejmowaniem.'
  - eq: '16 - 15 - 1'
    op: 'Odejmujemy od lewej do prawej ($16 - 15 = 1$, potem $1 - 1 = 0$)'
    why: 'Odejmowania równorzędne wykonujemy zawsze po kolei od lewej.'
  - label: 'Podpunkt a – Wynik'
    eq: '0'
  - label: 'Podpunkt b – Wyrażenie początkowe'
    eq: '\left(\frac{2}{5}\right)^{-1} + \sqrt{2\frac{1}{4}}'
    op: 'Odwracamy ułamek z wykładnikiem $-1$ i zamieniamy liczbę mieszaną na ułamek $\frac{9}{4}$'
    why: 'Z ułamka niewłaściwego $\frac{9}{4}$ od razu wyciągniemy pierwiastek z licznika i mianownika.'
  - eq: '\frac{5}{2} + \sqrt{\frac{9}{4}}'
    op: 'Obliczamy pierwiastek ($\sqrt{\frac{9}{4}} = \frac{3}{2}$)'
    why: 'Mamy $\sqrt{9} = 3$ oraz $\sqrt{4} = 2$.'
  - eq: '\frac{5}{2} + \frac{3}{2}'
    op: 'Dodajemy ułamki o wspólnym mianowniku $2$'
    why: 'Suma liczników to $5 + 3 = 8$, więc otrzymujemy $\frac{8}{2}$.'
  - label: 'Podpunkt b – Wynik'
    eq: '\frac{8}{2} = 4'
  - label: 'Podpunkt c – Wyrażenie początkowe'
    eq: '\frac{5 \cdot \sqrt[3]{-8} + 2^4}{(-3)^2 - 6}'
    op: 'Obliczamy potęgi i pierwiastek w liczniku i mianowniku'
    why: 'Kreska ułamkowa oddziela licznik i mianownik jak dwa osobne nawiasy: $\sqrt[3]{-8} = -2$, $2^4 = 16$, $(-3)^2 = 9$.'
  - eq: '\frac{5 \cdot (-2) + 16}{9 - 6}'
    op: 'Mnożymy w liczniku ($5 \cdot (-2) = -10$) i odejmujemy w mianowniku ($9 - 6 = 3$)'
    why: 'Każdą część ułamka upraszczamy do pojedynczej liczby.'
  - eq: '\frac{-10 + 16}{3}'
    op: 'Dodajemy w liczniku ($-10 + 16 = 6$) i dzielimy przez $3$'
    why: 'Na samym końcu wykonujemy dzielenie zapisane kreską ułamkową.'
  - label: 'Podpunkt c – Wynik'
    eq: '\frac{6}{3} = 2'
result: 'Wyniki obliczeń: a) **$0$**, b) **$4$**, c) **$2$**.'
```

```reveal
title: Zadanie 2 – prawa działań na pierwiastkach i potęgach w parze
prompt: 'Oblicz bez kalkulatora: a) $\sqrt{3} \cdot \sqrt{12} - 2^{-2} \cdot 8$, b) $\sqrt{3^2 + 4^2} \cdot 5^{-1} + \sqrt[3]{0{,}001}$, c) $\sqrt{\frac{5^5 \cdot 2^3}{5^3 \cdot 2}}$.'
hint: 'W b) pamiętaj, że pod pierwiastkiem jest suma – najpierw podnieś do kwadratu i dodaj! W c) najpierw podziel potęgi o tych samych podstawach.'
steps:
  - label: 'Podpunkt a – Wyrażenie początkowe'
    eq: '\sqrt{3} \cdot \sqrt{12} - 2^{-2} \cdot 8'
    op: 'Łączymy iloczyn pierwiastków ($\sqrt{3 \cdot 12} = \sqrt{36}$) i zamieniamy $2^{-2}$ na $\frac{1}{4}$'
    why: 'Dzięki połączeniu pierwiastków dostajemy dokładny kwadrat $36$, a wykładnik ujemny daje odwrotność $2^2$.'
  - eq: '\sqrt{36} - \frac{1}{4} \cdot 8'
    op: 'Wyciągamy pierwiastek ($\sqrt{36} = 6$) i mnożymy $\frac{1}{4} \cdot 8 = 2$'
    why: 'Mnożenie wykonujemy przed odejmowaniem.'
  - label: 'Podpunkt a – Wynik'
    eq: '6 - 2 = 4'
  - label: 'Podpunkt b – Wyrażenie początkowe'
    eq: '\sqrt{3^2 + 4^2} \cdot 5^{-1} + \sqrt[3]{0{,}001}'
    op: 'Liczymy kwadraty pod pierwiastkiem ($9$ i $16$), $5^{-1} = \frac{1}{5}$ oraz $\sqrt[3]{0{,}001} = 0{,}1$'
    why: 'Pod pierwiastkiem stoi suma, więc najpierw obliczamy wnętrze (niewidzialny nawias!), a $0{,}1^3 = 0{,}001$.'
  - eq: '\sqrt{9 + 16} \cdot \frac{1}{5} + 0{,}1'
    op: 'Dodajemy pod pierwiastkiem ($9 + 16 = 25$)'
    why: 'Dopiero z gotowej sumy wyciągamy pierwiastek.'
  - eq: '\sqrt{25} \cdot \frac{1}{5} + 0{,}1'
    op: 'Obliczamy $\sqrt{25} = 5$'
    why: 'Zastępujemy pierwiastek jego wartością przed mnożeniem.'
  - eq: '5 \cdot \frac{1}{5} + 0{,}1'
    op: 'Mnożymy $5 \cdot \frac{1}{5} = 1$ i dodajemy $0{,}1$'
    why: 'Mnożenie wykonujemy przed dodawaniem.'
  - label: 'Podpunkt b – Wynik'
    eq: '1 + 0{,}1 = 1{,}1'
  - label: 'Podpunkt c – Wyrażenie początkowe'
    eq: '\sqrt{\frac{5^5 \cdot 2^3}{5^3 \cdot 2}}'
    op: 'Dzielimy potęgi o tych samych podstawach pod pierwiastkiem (pamiętając, że $2 = 2^1$)'
    why: 'Odejmujemy wykładniki, żeby uniknąć liczenia wielkich liczb.'
  - eq: '\sqrt{5^{5 - 3} \cdot 2^{3 - 1}}'
    op: 'Obliczamy wykładniki ($5 - 3 = 2$ i $3 - 1 = 2$)'
    why: 'Otrzymujemy iloczyn dwóch małych kwadratów.'
  - eq: '\sqrt{5^2 \cdot 2^2}'
    op: 'Obliczamy kwadraty ($25$ i $4$) i mnożymy je pod pierwiastkiem'
    why: 'Można też od razu rozbić pierwiastek iloczynu na $5 \cdot 2 = 10$.'
  - eq: '\sqrt{25 \cdot 4}'
    op: 'Mnożymy $25 \cdot 4 = 100$ i wyciągamy pierwiastek'
    why: 'Pierwiastek ze $100$ to dokładnie $10$.'
  - label: 'Podpunkt c – Wynik'
    eq: '\sqrt{100} = 10'
result: 'Wyniki obliczeń: a) **$4$**, b) **$1{,}1$**, c) **$10$**.'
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
        feedback: 'Sprawdź kolejność od lewej do prawej: najpierw $10 - 6 = 4$, a potem $4 + 1 = 5$ (nie $10 - (6 + 1)$!).'
    explanation: |
      Najpierw obliczamy pierwiastek ($\sqrt{9} = 3$) oraz potęgę ($2^0 = 1$):

      $$
      10 - 2 \cdot 3 + 1
      $$

      Potem wykonujemy mnożenie ($2 \cdot 3 = 6$), a na końcu liczymy od lewej do prawej:

      $$
      10 - 6 + 1 = 5
      $$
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
    explanation: |
      Obliczamy osobno potęgę i pierwiastek sześcienny:

      $$
      (-2)^3 = -8 \qquad \text{oraz} \qquad \sqrt[3]{-64} = -4
      $$

      Dodajemy obie liczby ujemne:

      $$
      -8 + (-4) = -12
      $$
  - question: 'Ile wynosi wartość wyrażenia $\left(\frac{1}{2}\right)^{-3} - \sqrt{16 + 9}$?'
    options:
      - text: '$3$'
        correct: true
      - text: '$1$'
        feedback: 'Pod pierwiastkiem jest dodawanie! Najpierw dodaj ($16 + 9 = 25$), a potem policz $\sqrt{25} = 5$. Stąd $8 - 5 = 3$.'
      - text: '$-13$'
        feedback: 'Wykładnik ujemny odwraca ułamek, nie zmienia znaku liczby: z $\left(\frac{1}{2}\right)^{-3}$ dostajemy $2^3$, czyli $8$ (nie $-8$)!'
      - text: '$-4{,}875$'
        feedback: 'Zwróć uwagę na minus w wykładniku: odwracamy ułamek i dostajemy $2^3 = 8$, a nie $\frac{1}{8}$.'
    explanation: |
      Odwracamy ułamek z wykładnikiem ujemnym i dodajemy liczby pod pierwiastkiem:

      $$
      2^3 - \sqrt{25}
      $$

      Obliczamy potęgę ($2^3 = 8$) i pierwiastek ($\sqrt{25} = 5$):

      $$
      8 - 5 = 3
      $$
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
    explanation: |
      Wyłączamy czynniki przed pierwiastek w liczniku ($\sqrt{75} = 5\sqrt{3}$ i $\sqrt{12} = 2\sqrt{3}$):

      $$
      \frac{5\sqrt{3} - 2\sqrt{3}}{\sqrt{3}}
      $$

      Odejmujemy w liczniku i skracamy $\sqrt{3}$:

      $$
      \frac{3\sqrt{3}}{\sqrt{3}} = 3
      $$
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
