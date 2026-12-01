---
title: "Warsztat: łączenie nawiasów, ułamków, potęg i pierwiastków"
requirements: ["kl7-8.II.2", "kl7-8.II.4", "kl7-8.II.5", "kl7-8.I.2"]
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
task: '(-3)^2 - \sqrt{64} + 2^{-1} \cdot 4'
idea: 'Rozbieramy wyrażenie piętro po piętrze drabiny kolejności: najpierw potęgi i pierwiastek, potem mnożenie, na końcu dodawanie i odejmowanie od lewej do prawej.'
steps:
  - eq: '(-3)^2 - \sqrt{64} + 2^{-1} \cdot 4'
    op: 'Obliczamy potęgi i pierwiastek'
    why: 'Potęgowanie i pierwiastkowanie stoją na drabinie wyżej niż mnożenie i dodawanie. $(-3)^2 = (-3) \cdot (-3) = 9$ – minus jest w nawiasie, więc też idzie do kwadratu; $\sqrt{64} = 8$; a $2^{-1} = \frac{1}{2}$, bo wykładnik $-1$ oznacza odwrotność.'
  - eq: '9 - 8 + \frac{1}{2} \cdot 4'
    op: 'Wykonujemy mnożenie $\frac{1}{2} \cdot 4 = 2$'
    why: 'Mnożenie ma pierwszeństwo przed dodawaniem i odejmowaniem. $\frac{1}{2} \cdot 4$ to połowa z $4$.'
  - eq: '9 - 8 + 2'
    op: 'Odejmujemy i dodajemy od lewej do prawej'
    why: 'Dodawanie i odejmowanie są na tym samym piętrze drabiny, więc liczymy po kolei od lewej: najpierw $9 - 8$, potem $+ 2$.'
  - eq: '9 - 8 + 2 = 1 + 2 = 3'
final: '(-3)^2 - \sqrt{64} + 2^{-1} \cdot 4 = 3'
```

### Przykład 2: Kreska ułamkowa i minus bez nawiasu

```derivation
title: 'Przykład 2 – Niewidzialny nawias w liczniku i minus przed potęgą'
task: '\frac{\sqrt{50} + \sqrt{8}}{\sqrt{2}} - 3^2'
idea: 'Kreska ułamkowa to niewidzialny nawias: najpierw porządkujemy cały licznik. $\sqrt{50}$ i $\sqrt{8}$ zapisujemy jako wielokrotności $\sqrt{2}$, żeby je dodać i skrócić z mianownikiem. Minus przed $3^2$ nie idzie do kwadratu.'
steps:
  - eq: '\frac{\sqrt{50} + \sqrt{8}}{\sqrt{2}} - 3^2'
    op: 'Wyłączamy czynniki przed pierwiastek: $\sqrt{50} = 5\sqrt{2}$, $\sqrt{8} = 2\sqrt{2}$'
    why: 'Szukamy pod pierwiastkiem kwadratu: $50 = 25 \cdot 2$, więc $\sqrt{50} = \sqrt{25} \cdot \sqrt{2} = 5\sqrt{2}$ (pierwiastek z iloczynu to iloczyn pierwiastków). Tak samo $\sqrt{8} = \sqrt{4} \cdot \sqrt{2} = 2\sqrt{2}$.'
  - eq: '\frac{5\sqrt{2} + 2\sqrt{2}}{\sqrt{2}} - 3^2'
    op: 'Dodajemy $5\sqrt{2} + 2\sqrt{2} = 7\sqrt{2}$'
    why: 'Oba składniki to wielokrotności tego samego $\sqrt{2}$ – jak $5$ jabłek i $2$ jabłka to $7$ jabłek.'
  - eq: '\frac{7\sqrt{2}}{\sqrt{2}} - 3^2'
    op: 'Skracamy $\sqrt{2}$ w liczniku i mianowniku'
    why: 'Ta sama liczba $\sqrt{2}$ stoi nad kreską i pod nią, a $\sqrt{2} : \sqrt{2} = 1$ – z ułamka zostaje $7$.'
  - eq: '7 - 3^2'
    op: 'Obliczamy $3^2 = 9$'
    why: 'Minus stoi przed potęgą, poza nią: do kwadratu podnosimy samo $3$, a minus oznacza odejmowanie.'
  - eq: '7 - 9 = -2'
    note: 'Drugi sposób na ułamek: rozdzielamy go na $\frac{\sqrt{50}}{\sqrt{2}} + \frac{\sqrt{8}}{\sqrt{2}}$, co daje $\sqrt{25} + \sqrt{4}$, czyli $5 + 2 = 7$.'
final: '\frac{\sqrt{50} + \sqrt{8}}{\sqrt{2}} - 3^2 = -2'
```

### Przykład 3: Wyrażenie ze wstępu lekcji

```derivation
title: 'Przykład 3 – Rozbieranie wyrażenia warstwa po warstwie'
task: '\left(\frac{1}{3}\right)^{-2} + \sqrt[3]{-27} \cdot (5 - 2^3)'
idea: 'Najpierw nawias (a w nim potęga przed odejmowaniem), potem pozostała potęga i pierwiastek, potem mnożenie, na końcu dodawanie.'
steps:
  - eq: '\left(\frac{1}{3}\right)^{-2} + \sqrt[3]{-27} \cdot (5 - 2^3)'
    op: 'Zaczynamy od potęgi w nawiasie: $2^3 = 8$'
    why: 'Nawias ma najwyższy priorytet, a w jego środku też obowiązuje drabina: potęgowanie przed odejmowaniem.'
  - eq: '\left(\frac{1}{3}\right)^{-2} + \sqrt[3]{-27} \cdot (5 - 8)'
    op: 'Odejmujemy w nawiasie: $5 - 8 = -3$'
    why: 'Wynik ujemny zostawiamy w nawiasie, żeby znak mnożenia i minus nie stały obok siebie.'
  - eq: '\left(\frac{1}{3}\right)^{-2} + \sqrt[3]{-27} \cdot (-3)'
    op: 'Obliczamy $\left(\frac{1}{3}\right)^{-2} = 3^2 = 9$ oraz $\sqrt[3]{-27} = -3$'
    why: 'Wykładnik ujemny odwraca ułamek: $\frac{1}{3}$ zamienia się w $3$, a wykładnik $2$ zostaje. Pierwiastek sześcienny z $-27$ to $-3$, bo $(-3) \cdot (-3) \cdot (-3) = -27$.'
  - eq: '9 + (-3) \cdot (-3)'
    op: 'Wykonujemy mnożenie $(-3) \cdot (-3) = 9$'
    why: 'Mnożenie wyprzedza dodawanie, a iloczyn dwóch liczb ujemnych jest dodatni.'
  - eq: '9 + 9 = 18'
final: '\left(\frac{1}{3}\right)^{-2} + \sqrt[3]{-27} \cdot (5 - 2^3) = 18'
```

### Przykład 4: Prawa działań na potęgach pod pierwiastkiem

Zamiast mnożyć wielkie liczby ($32 \cdot 81 = 2592$), użyj praw działań na potęgach pod pierwiastkiem!

```derivation
title: 'Przykład 4 – Skracanie potęg pod pierwiastkiem'
task: '\sqrt{\frac{2^5 \cdot 3^4}{2^3 \cdot 3^2}}'
idea: 'Daszek pierwiastka to niewidzialny nawias: najpierw upraszczamy ułamek pod nim. Zamiast mnożyć wielkie liczby, dzielimy potęgi o tej samej podstawie – odejmujemy wykładniki.'
steps:
  - eq: '\sqrt{\frac{2^5 \cdot 3^4}{2^3 \cdot 3^2}}'
    op: 'Dzielimy potęgi o tych samych podstawach, odejmując wykładniki'
    why: 'Dwójki skracamy z dwójkami, trójki z trójkami: z pięciu dwójek trzy się skracają, a z czterech trójek – dwie.'
  - eq: '\sqrt{2^{5 - 3} \cdot 3^{4 - 2}} = \sqrt{2^2 \cdot 3^2}'
    op: 'Obliczamy $2^2 = 4$ oraz $3^2 = 9$'
  - eq: '\sqrt{4 \cdot 9} = \sqrt{36}'
    note: 'Szybciej: pierwiastek z iloczynu to iloczyn pierwiastków, a pierwiastek kwadratowy cofa podnoszenie do kwadratu – więc $\sqrt{2^2 \cdot 3^2} = 2 \cdot 3 = 6$.'
final: '\sqrt{\frac{2^5 \cdot 3^4}{2^3 \cdot 3^2}} = 6'
result: 'Wynik **$6$** bez mnożenia wielkich liczb – wystarczyło skrócić potęgi.'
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
idea: 'W każdym podpunkcie schodzimy po drabinie: nawiasy (także kreska ułamkowa i daszek pierwiastka), potęgi i pierwiastki, mnożenie i dzielenie, a na końcu dodawanie i odejmowanie od lewej do prawej.'
parts:
  - label: 'a)'
    task: '2^4 - 3 \cdot \sqrt{25} + (-1)^5'
    steps:
      - eq: '2^4 - 3 \cdot \sqrt{25} + (-1)^5'
        op: 'Obliczamy potęgi i pierwiastek'
        why: '$2^4 = 16$, $\sqrt{25} = 5$, a $(-1)^5 = -1$: z pięciu minusów cztery łączą się w pary i znoszą, piąty zostaje.'
      - eq: '16 - 3 \cdot 5 + (-1)'
        op: 'Mnożymy $3 \cdot 5 = 15$ i zapisujemy $+(-1)$ jako $-1$'
        why: 'Mnożenie wykonujemy przed odejmowaniem. Dodać liczbę ujemną to tyle, co odjąć liczbę przeciwną.'
      - eq: '16 - 15 - 1'
        op: 'Odejmujemy od lewej do prawej'
        why: 'Oba odejmowania są na tym samym piętrze drabiny, więc liczymy po kolei od lewej.'
      - eq: '16 - 15 - 1 = 1 - 1 = 0'
    final: '2^4 - 3 \cdot \sqrt{25} + (-1)^5 = 0'
  - label: 'b)'
    task: '\left(\frac{2}{5}\right)^{-1} + \sqrt{2\frac{1}{4}}'
    steps:
      - eq: '\left(\frac{2}{5}\right)^{-1} + \sqrt{2\frac{1}{4}}'
        op: 'Odwracamy ułamek z wykładnikiem $-1$'
        why: 'Wykładnik $-1$ oznacza odwrotność: $\left(\frac{2}{5}\right)^{-1} = \frac{5}{2}$.'
      - eq: '\frac{5}{2} + \sqrt{2\frac{1}{4}}'
        op: 'Zamieniamy liczbę mieszaną na ułamek niewłaściwy'
        why: 'Z liczby mieszanej nie wyciągamy pierwiastka po kawałku: $2\frac{1}{4} = \frac{8}{4} + \frac{1}{4} = \frac{9}{4}$.'
      - eq: '\frac{5}{2} + \sqrt{\frac{9}{4}}'
        op: 'Obliczamy pierwiastek: $\sqrt{\frac{9}{4}} = \frac{3}{2}$'
        why: 'Pierwiastkujemy osobno licznik i mianownik: $\sqrt{9} = 3$, $\sqrt{4} = 2$ – bo $\left(\frac{3}{2}\right)^2 = \frac{9}{4}$.'
      - eq: '\frac{5}{2} + \frac{3}{2}'
        op: 'Dodajemy ułamki o wspólnym mianowniku $2$'
        why: 'Dodajemy połówki do połówek: $5$ połówek i $3$ połówki to $8$ połówek.'
      - eq: '\frac{8}{2} = 4'
    final: '\left(\frac{2}{5}\right)^{-1} + \sqrt{2\frac{1}{4}} = 4'
  - label: 'c)'
    task: '\frac{5 \cdot \sqrt[3]{-8} + 2^4}{(-3)^2 - 6}'
    steps:
      - eq: '\frac{5 \cdot \sqrt[3]{-8} + 2^4}{(-3)^2 - 6}'
        op: 'Obliczamy pierwiastek i potęgi w liczniku i mianowniku'
        why: 'Kreska ułamkowa oddziela licznik i mianownik jak dwa osobne nawiasy, a w każdym zaczynamy od potęg i pierwiastków: $\sqrt[3]{-8} = -2$, $2^4 = 16$, $(-3)^2 = 9$.'
      - eq: '\frac{5 \cdot (-2) + 16}{9 - 6}'
        op: 'Mnożymy w liczniku ($5 \cdot (-2) = -10$) i odejmujemy w mianowniku ($9 - 6 = 3$)'
        why: 'W liczniku mnożenie idzie przed dodawaniem, a mianownik to osobny nawias.'
      - eq: '\frac{-10 + 16}{3}'
        op: 'Dodajemy w liczniku ($-10 + 16 = 6$) i dzielimy przez $3$'
        why: 'Dzielenie zapisane kreską ułamkową wykonujemy na samym końcu – dopiero gdy licznik i mianownik są pojedynczymi liczbami.'
      - eq: '\frac{6}{3} = 2'
    final: '\frac{5 \cdot \sqrt[3]{-8} + 2^4}{(-3)^2 - 6} = 2'
```

```reveal
title: Zadanie 2 – prawa działań na pierwiastkach i potęgach w parze
prompt: 'Oblicz bez kalkulatora: a) $\sqrt{3} \cdot \sqrt{12} - 2^{-2} \cdot 8$, b) $\sqrt{3^2 + 4^2} \cdot 5^{-1} + \sqrt[3]{0{,}001}$, c) $\sqrt{\frac{5^5 \cdot 2^3}{5^3 \cdot 2}}$.'
hint: 'W b) pamiętaj, że pod pierwiastkiem jest suma – najpierw podnieś do kwadratu i dodaj! W c) najpierw podziel potęgi o tych samych podstawach.'
idea: 'Łączymy narzędzia z całego działu: pierwiastki tego samego stopnia łączymy pod jeden znak, wykładnik ujemny zamieniamy na odwrotność, pod pierwiastkiem z sumą najpierw liczymy sumę, a potęgi o tej samej podstawie dzielimy, odejmując wykładniki.'
parts:
  - label: 'a)'
    task: '\sqrt{3} \cdot \sqrt{12} - 2^{-2} \cdot 8'
    steps:
      - eq: '\sqrt{3} \cdot \sqrt{12} - 2^{-2} \cdot 8'
        op: 'Łączymy pierwiastki pod jeden znak: $\sqrt{3 \cdot 12} = \sqrt{36}$'
        why: 'Iloczyn pierwiastków to pierwiastek z iloczynu. Osobno $\sqrt{3}$ i $\sqrt{12}$ nie są liczbami całkowitymi, a razem dają dokładny kwadrat $36$.'
      - eq: '\sqrt{36} - 2^{-2} \cdot 8'
        op: 'Zamieniamy $2^{-2}$ na $\frac{1}{4}$'
        why: 'Wykładnik ujemny oznacza odwrotność: $2^{-2} = \frac{1}{2^2} = \frac{1}{4}$.'
      - eq: '\sqrt{36} - \frac{1}{4} \cdot 8'
        op: 'Wyciągamy pierwiastek ($\sqrt{36} = 6$) i mnożymy $\frac{1}{4} \cdot 8 = 2$'
        why: 'Mnożenie wykonujemy przed odejmowaniem; $\frac{1}{4} \cdot 8$ to ćwierć z $8$.'
      - eq: '6 - 2 = 4'
    final: '\sqrt{3} \cdot \sqrt{12} - 2^{-2} \cdot 8 = 4'
  - label: 'b)'
    task: '\sqrt{3^2 + 4^2} \cdot 5^{-1} + \sqrt[3]{0{,}001}'
    steps:
      - eq: '\sqrt{3^2 + 4^2} \cdot 5^{-1} + \sqrt[3]{0{,}001}'
        op: 'Liczymy kwadraty pod pierwiastkiem: $3^2 = 9$, $4^2 = 16$'
        why: 'Pod pierwiastkiem stoi suma, a daszek to niewidzialny nawias – najpierw obliczamy całe wnętrze.'
      - eq: '\sqrt{9 + 16} \cdot 5^{-1} + \sqrt[3]{0{,}001}'
        op: 'Dodajemy pod pierwiastkiem: $9 + 16 = 25$'
        why: 'Dopiero z gotowej sumy wyciągamy pierwiastek – pierwiastka z sumy nie rozbijamy na kawałki.'
      - eq: '\sqrt{25} \cdot 5^{-1} + \sqrt[3]{0{,}001}'
        op: 'Obliczamy $\sqrt{25} = 5$, $5^{-1} = \frac{1}{5}$ oraz $\sqrt[3]{0{,}001} = 0{,}1$'
        why: 'Wykładnik $-1$ oznacza odwrotność, a $0{,}1 \cdot 0{,}1 \cdot 0{,}1 = 0{,}001$.'
      - eq: '5 \cdot \frac{1}{5} + 0{,}1'
        op: 'Mnożymy $5 \cdot \frac{1}{5} = 1$ i dodajemy $0{,}1$'
        why: 'Mnożenie wykonujemy przed dodawaniem. Liczba razy jej odwrotność daje $1$ – pięć piątych to całość.'
      - eq: '1 + 0{,}1 = 1{,}1'
    final: '\sqrt{3^2 + 4^2} \cdot 5^{-1} + \sqrt[3]{0{,}001} = 1{,}1'
  - label: 'c)'
    task: '\sqrt{\frac{5^5 \cdot 2^3}{5^3 \cdot 2}}'
    steps:
      - eq: '\sqrt{\frac{5^5 \cdot 2^3}{5^3 \cdot 2}}'
        op: 'Dzielimy potęgi o tych samych podstawach (pamiętając, że $2 = 2^1$)'
        why: 'Pod daszkiem najpierw upraszczamy ułamek: piątki skracamy z piątkami, dwójki z dwójkami – stąd odejmowanie wykładników. Dzięki temu nie liczymy wielkich liczb.'
      - eq: '\sqrt{5^{5 - 3} \cdot 2^{3 - 1}} = \sqrt{5^2 \cdot 2^2}'
        op: 'Obliczamy kwadraty ($25$ i $4$) i mnożymy je pod pierwiastkiem'
      - eq: '\sqrt{25 \cdot 4} = \sqrt{100}'
        note: 'Szybciej: pierwiastek z iloczynu to iloczyn pierwiastków, więc $\sqrt{5^2 \cdot 2^2} = 5 \cdot 2 = 10$.'
    final: '\sqrt{\frac{5^5 \cdot 2^3}{5^3 \cdot 2}} = 10'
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
