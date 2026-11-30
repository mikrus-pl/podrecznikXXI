---
title: "Ukryte trójkąty prostokątne wewnątrz ostrosłupa"
requirements: ["kl7-8.3.13", "kl7-8.3.4", "kl7-8.3.5"]
minutes: 45
status: szkic
goals:
  - 'wskażesz trzy kluczowe trójkąty prostokątne w ostrosłupie prawidłowym czworokątnym,'
  - 'wyznaczysz dowolny brakujący odcinek (H, hb, k lub a) za pomocą twierdzenia Pitagorasa,'
  - 'zastosujesz własności trójkątów 30°–60°–90° i 45°–45°–90° przy kątach nachylenia ściany bocznej lub krawędzi bocznej do podstawy.'
keywords: [trójkąty prostokątne w ostrosłupie, wysokość ostrosłupa, wysokość ściany bocznej, krawędź boczna, kąt nachylenia ściany bocznej, kąt nachylenia krawędzi bocznej]
---

## Jak prześwietlić piramidę bez wiercenia dziury?

Gdy stoisz przed wielką kamienną piramidą, możesz bez trudu zmierzyć taśmą długość boku jej kwadratowej podstawy ($a$), a nawet wspiąć się po skośnej ścianie, żeby zmierzyć wysokość ściany bocznej ($h_b$) albo krawędź boczną ($k$). Nie potrafisz jednak wejść do środka pełnego kamienia, żeby zmierzyć pionową wysokość $H$!

A jednak matematycy potrafią wyznaczyć ją co do milimetra – wystarczy zajrzeć w głąb bryły wyobraźnią! W każdym ostrosłupie prawidłowym czworokątnym kryją się dokładnie **trzy magiczne trójkąty prostokątne**, które łączą wszystkie najważniejsze odcinki: $a$, $H$, $h_b$ i $k$. Kiedy poznasz tę trójkę, żadne zadanie z ostrosłupów Cię nie zaskoczy!

## Najpierw rzut oka na kwadratową podłogę

W ostrosłupie prawidłowym czworokątnym podstawa to kwadrat $ABCD$ o boku $a$, a spodek wysokości $O$ leży dokładnie w jego środku (na przecięciu przekątnych). Ze środka $O$ możemy pójść w dwie najważniejsze strony:
- prosto do **środka boku $M$**: długość tego odcinka $|OM|$ to dokładnie **połowa krawędzi podstawy**, czyli **$\dfrac{a}{2}$**,
- prosto do **narożnika $A$**: długość tego odcinka $|OA|$ to dokładnie **połowa przekątnej kwadratu**, czyli **$\dfrac{a\sqrt{2}}{2}$**.

```text
         D-------------------C
         | \               / |
         |   \           /   |
         |     \       /     |
         |       \   /       |
         |         O.........M   |OM| = a/2 (polowa boku)
         |       /   \       |
         |     /       \     |   |OA| = a*sqrt(2)/2 (polowa przekatnej)
         |   /           \   |
         | /               \ |
         A---------M'--------B
                   a
```

## Trzy magiczne trójkąty prostokątne w ostrosłupie

Teraz podnosimy się z podłogi w górę do czubka $S$! W zależności od tego, z którymi punktami połączymy wierzchołek $S$, wyjmujemy z bryły jeden z trzech płaskich trójkątów prostokątnych:

```scene
model: matematyka/przekroje-graniastoslupa-i-ostroslupa
title: Trzy trójkąty prostokątne ukryte w ostrosłupie
caption: 'Liczby z Przykładu 1: $a = 10\ \text{cm}$, $H = 12\ \text{cm}$. Wybierz trójkąt, obróć bryłę (przeciągnij ją albo użyj suwaka) i porównaj z trójkątem narysowanym obok „na płasko”.'
height: 480
params: { a: 10, jedn: cm, pokaz: 'H,hb,k' }
controls:
  - id: trojkat
    label: Trójkąt
    type: choice
    value: '1'
    options:
      - { value: '0', label: brak }
      - { value: '1', label: '1 (SOM)' }
      - { value: '2', label: '2 (SOA)' }
      - { value: '3', label: '3 (SMA)' }
  - { id: H, label: Wysokość H, type: slider, min: 3, max: 14, step: 1, value: 12, unit: cm }
  - { id: obrot, label: Obrót bryły, type: slider, min: -180, max: 180, step: 5, value: 30, unit: '°' }
steps:
  - title: Najpierw podłoga
    text: 'Patrzymy z góry. Ze środka $O$ do środka boku $M$ jest **połowa boku**: $\frac{a}{2} = 5$. Do narożnika $A$ jest **połowa przekątnej**: $\frac{a\sqrt{2}}{2} = 5\sqrt{2}$.'
    state: { trojkat: '0', H: 12, obrot: 20, pochyl: 62, pokaz: 'r,R' }
  - title: Trójkąt 1 – wewnątrz bryły
    text: 'Łączymy $S$, $O$ i $M$. Przyprostokątne: $H$ i $\frac{a}{2}$, przeciwprostokątna: $h_b$. Stąd $h_b = 13\ \text{cm}$.'
    state: { trojkat: '1', H: 12, obrot: 60, pochyl: 20, pokaz: 'H,hb,k' }
  - title: Trójkąt 3 – na ścianie bocznej
    text: 'Łączymy $S$, $M$ i $A$. Ten trójkąt leży **na powierzchni** bryły. Przyprostokątne: $h_b$ i $\frac{a}{2}$, przeciwprostokątna: $k$.'
    state: { trojkat: '3', H: 12, obrot: 10, pochyl: 20, pokaz: 'H,hb,k' }
  - title: Trójkąt 2 – wzdłuż przekątnej
    text: 'Łączymy $S$, $O$ i $A$. Przyprostokątne: $H$ i **połowa przekątnej** podstawy. Wychodzi to samo $k = \sqrt{194}$ co z Trójkąta 3 – rachunek się zgadza.'
    state: { trojkat: '2', H: 12, obrot: -40, pochyl: 20, pokaz: 'H,hb,k' }
  - title: Zadanie odwrotne
    text: 'Gdy znasz $a$ i $h_b$, a szukasz $H$, ten sam Trójkąt 1 liczysz „od tyłu”: od kwadratu przeciwprostokątnej **odejmujesz** kwadrat przyprostokątnej.'
    state: { trojkat: '1', dane: hb, hb: 13, szukane: H, obrot: 60, pochyl: 20, pokaz: 'H,hb,k' }
  - title: Twoja kolej
    text: 'Przesuwaj suwak $H$ i przełączaj trójkąty. Sprawdzaj za każdym razem kontrolę $H < h_b < k$.'
    state: { trojkat: '1', H: 8, obrot: 60, pochyl: 20, pokaz: 'H,hb,k' }
parts:
  - id: trojkat
    name: Trójkąt prostokątny
    text: 'Podświetlony w bryle i narysowany obok „na płasko”. Dwa boki znasz, trzeci liczysz z twierdzenia Pitagorasa.'
  - id: wysokosc
    name: Wysokość ostrosłupa H
    text: 'Odcinek $SO$ – biegnie **wewnątrz** bryły, prostopadle do podstawy, i spada na jej środek $O$. To z nią liczymy objętość.'
  - id: wysokosc-sciany
    name: Wysokość ściany bocznej
    text: 'Odcinek $SM$ – leży **na ścianie bocznej** i spada pod kątem prostym na środek $M$ krawędzi podstawy. To z nią liczymy pole boczne.'
  - id: krawedz-boczna
    name: Krawędź boczna k
    text: 'Odcinek $SA$ – łączy wierzchołek ostrosłupa z narożnikiem podstawy. Najdłuższy z trzech odcinków wychodzących z $S$.'
  - id: polowa-boku
    name: Odcinek OM
    text: 'Ze środka podstawy do środka boku. W kwadracie to **połowa boku** $\frac{a}{2}$ (promień okręgu wpisanego w podstawę).'
  - id: polowa-przekatnej
    name: Odcinek OA
    text: 'Ze środka podstawy do jej narożnika. W kwadracie to **połowa przekątnej** $\frac{a\sqrt{2}}{2}$ (promień okręgu opisanego na podstawie).'
  - id: polowa-krawedzi
    name: Odcinek MA
    text: 'Połowa krawędzi podstawy $\frac{a}{2}$ – przyprostokątna trójkąta leżącego na ścianie bocznej.'
  - id: obliczenia
    name: Rachunek
    text: 'Liczby policzone z wymiarów tej bryły. Długości z pierwiastkiem są zapisane dokładnie i w przybliżeniu.'
```

```text
   TROJKAT 1 (wewnatrz)      TROJKAT 2 (przekatny)      TROJKAT 3 (na scianie)
   z wysokoscia sciany       z krawedzia boczna         bocznej ostrosupa

          S                         S                          S
          |\                        |\                         |\
          | \                       | \                        | \
        H |  \ hb                 H |  \ k                  hb |  \ k
          |   \                     |   \                      |   \
          |    \                    |    \                     |    \
          |90*  \                   |90*  \                    |90*  \
          O------M                  O------A                   M------A
            a/2                   a*sqrt(2)/2                    a/2
```

Zobacz wszystkie trzy trójkąty zebrane w jednej ściągawce:

| numer trójkąta | przyprostokątne | przeciwprostokątna | równanie Pitagorasa | jaki kąt zawiera? |
|---|---|---|---|---|
| **Trójkąt 1** ($\triangle SOM$) | $H$ oraz $\dfrac{a}{2}$ | $h_b$ | $H^2 + \left(\dfrac{a}{2}\right)^2 = h_b^2$ | kąt nachylenia **ściany bocznej** do podstawy |
| **Trójkąt 2** ($\triangle SOA$) | $H$ oraz $\dfrac{a\sqrt{2}}{2}$ | $k$ | $H^2 + \left(\dfrac{a\sqrt{2}}{2}\right)^2 = k^2$ | kąt nachylenia **krawędzi bocznej** do podstawy |
| **Trójkąt 3** ($\triangle SMA$) | $h_b$ oraz $\dfrac{a}{2}$ | $k$ | $h_b^2 + \left(\dfrac{a}{2}\right)^2 = k^2$ | kąt między krawędzią boczną a krawędzią podstawy |

```callout
kind: wskazowka
title: Jak w sekundę wybrać właściwy trójkąt?
text: 'Wypisz z treści zadania, **jakie dwa odcinki znasz** i **jakiego jednego szukasz**. Spośród trzech trójkątów wybierz dokładnie ten, w którym występują te właśnie trzy litery! Na przykład: znasz $a$ i $H$, szukasz $h_b$ → wybierasz **Trójkąt 1**. Znasz $a$ i $k$, szukasz $h_b$ → wybierasz **Trójkąt 3**.'
```

## Trening z twierdzeniem Pitagorasa

### Przykład 1 – wyznaczanie hb oraz k z danych a i H

Ostrosłup prawidłowy czworokątny ma krawędź podstawy $a = 10\ \text{cm}$ i wysokość bryły $H = 12\ \text{cm}$. Oblicz wysokość ściany bocznej $h_b$ oraz krawędź boczną $k$.

```derivation
title: 'Przykład 1 – wysokość ściany bocznej i krawędź boczna'
intro: 'Mamy $a = 10\ \text{cm}$ (więc połowa boku to $\frac{a}{2} = 5\ \text{cm}$) oraz wysokość ostrosłupa $H = 12\ \text{cm}$.'
idea: 'W bryle szukamy trójkąta prostokątnego, w którym dwa boki znamy, a trzeciego szukamy – wtedy działa twierdzenie Pitagorasa: kwadrat przeciwprostokątnej to suma kwadratów przyprostokątnych. Przeciwprostokątna leży zawsze naprzeciw kąta prostego.'
parts:
  - label: 'a) wysokość ściany bocznej (Trójkąt 1)'
    task: 'h_b^2 = H^2 + \left(\frac{a}{2}\right)^2'
    steps:
      - text: 'Wysokość $H$ stoi pionowo, więc przy $O$ jest kąt prosty. Przyprostokątne to $H = 12\ \text{cm}$ i $\frac{a}{2} = 5\ \text{cm}$, a przeciwprostokątna – szukana $h_b$:'
        eq: 'h_b^2 = 12^2 + 5^2'
        op: 'Kwadraty i suma: $144 + 25$'
      - eq: 'h_b^2 = 169'
        op: 'Pierwiastkujemy'
        why: 'Długość jest dodatnia, a $13 \cdot 13 = 169$ – to znana trójka pitagorejska $5$, $12$, $13$.'
    final: 'h_b = 13\ \text{cm}'
  - label: 'b) krawędź boczna (Trójkąt 3)'
    task: 'k^2 = h_b^2 + \left(\frac{a}{2}\right)^2'
    steps:
      - text: 'Na ścianie bocznej $h_b$ spada pod kątem prostym na środek krawędzi podstawy. Przyprostokątne to $h_b = 13\ \text{cm}$ i $\frac{a}{2} = 5\ \text{cm}$, a przeciwprostokątna – krawędź boczna $k$:'
        eq: 'k^2 = 13^2 + 5^2'
        op: 'Kwadraty i suma: $169 + 25$'
      - eq: 'k^2 = 194'
        op: 'Pierwiastkujemy'
        why: '$194$ nie jest kwadratem liczby całkowitej ($13^2 = 169$, $14^2 = 196$), więc zostawiamy wynik dokładny z pierwiastkiem.'
      - eq: 'k = \sqrt{194}\ \text{cm}'
      - label: 'Sprawdzenie (Trójkąt 2)'
        text: 'Połowa przekątnej podstawy to $\frac{10\sqrt{2}}{2} = 5\sqrt{2}\ \text{cm}$. Z $H$ i $5\sqrt{2}$ powinno wyjść to samo $k$:'
        eq: 'k^2 = 12^2 + (5\sqrt{2})^2'
        op: 'Liczymy kwadraty: $144$ oraz $(5\sqrt{2})^2 = 25 \cdot 2 = 50$'
        why: 'Kwadrat iloczynu to iloczyn kwadratów: $(5\sqrt{2})^2 = 5^2 \cdot (\sqrt{2})^2$, a kwadrat pierwiastka z $2$ to $2$.'
      - eq: 'k^2 = 144 + 50 = 194'
        note: 'Z obu trójkątów dostajemy identyczne $k = \sqrt{194}\ \text{cm} \approx 13{,}93\ \text{cm}$, a długości spełniają złotą nierówność $12 < 13 < 13{,}93$!'
    final: 'k = \sqrt{194}\ \text{cm}'
result: 'Wysokość ściany bocznej wynosi **$h_b = 13\ \text{cm}$**, a krawędź boczna **$k = \sqrt{194}\ \text{cm}$**.'
```

### Przykład 2 – wyznaczanie H z danych a i k

Ostrosłup prawidłowy czworokątny ma krawędź podstawy $a = 6\sqrt{2}\ \text{cm}$ i krawędź boczną $k = 10\ \text{cm}$. Oblicz wysokość ostrosłupa $H$.

```derivation
title: 'Przykład 2 – wysokość bryły z krawędzi podstawy i krawędzi bocznej'
intro: 'Łączymy $a$ i $k$, aby znaleźć $H$, więc wybieramy Trójkąt 2 – potrzebujemy w nim połowy przekątnej kwadratowej podstawy.'
task: 'H^2 + \left(\frac{d_p}{2}\right)^2 = k^2'
idea: 'Krawędź boczna $k$ i wysokość $H$ spotykają się w Trójkącie 2. Jego trzeci bok biegnie od środka podstawy do narożnika – to połowa przekątnej kwadratu. Liczymy ją ze wzoru na przekątną kwadratu $d = a\sqrt{2}$, a potem $H$ z twierdzenia Pitagorasa.'
steps:
  - eq: 'd_p = 6\sqrt{2} \cdot \sqrt{2}'
    op: 'Korzystamy z tego, że $\sqrt{2} \cdot \sqrt{2} = 2$'
    why: 'Przekątna kwadratu to bok razy $\sqrt{2}$. Pierwiastek z $2$ to liczba, która pomnożona przez siebie daje $2$ – zostaje $6 \cdot 2$.'
  - eq: 'd_p = 6 \cdot 2 = 12\ \text{cm}'
    op: 'Bierzemy połowę przekątnej'
    why: 'Przekątne kwadratu przecinają się w jego środku $O$ i dzielą się tam na połowy. Odcinek $OA$ od środka do narożnika to więc połowa przekątnej.'
  - eq: '\frac{d_p}{2} = 6\ \text{cm}'
    op: 'Zapisujemy twierdzenie Pitagorasa w Trójkącie 2'
    why: 'Przyprostokątne to $H$ i $6\ \text{cm}$ (kąt prosty jest przy $O$, bo wysokość stoi pionowo), a przeciwprostokątna to krawędź boczna $k = 10\ \text{cm}$.'
  - eq: 'H^2 + 6^2 = 10^2'
    op: 'Liczymy kwadraty: $36$ i $100$'
  - eq: 'H^2 + 36 = 100'
    op: 'Odejmujemy $36$ od obu stron'
    why: 'Jak na wadze: zabieramy z obu stron to samo, więc równość zostaje, a po lewej zostaje samo $H^2$.'
  - eq: 'H^2 = 100 - 36 = 64'
    op: 'Pierwiastkujemy'
    why: 'Wysokość jest dodatnia, a $8 \cdot 8 = 64$.'
final: 'H = 8\ \text{cm}'
result: 'Wysokość tego ostrosłupa wynosi **$H = 8\ \text{cm}$**.'
```

## Kąty 30°, 45° i 60° w ostrosłupie

Bardzo często w zadaniach podany jest kąt nachylenia **ściany bocznej** albo **krawędzi bocznej** do płaszczyzny podstawy. Zobacz, jak błyskawicznie rozwiązuje się takie zadania dzięki trójkątom szczególnym!

```scene
model: matematyka/przekroje-graniastoslupa-i-ostroslupa
title: Kąt nachylenia ściany i kąt nachylenia krawędzi
caption: 'Różowy łuk to kąt nachylenia do podstawy. Kąt **ściany** leży przy $M$ (Trójkąt 1), kąt **krawędzi** – przy narożniku $A$ (Trójkąt 2). Suwak zmienia kąt, a wysokość ostrosłupa zmienia się razem z nim.'
height: 480
params: { a: 8, jedn: cm, trojkat: -1, pokaz: 'H,hb,k' }
controls:
  - id: dane
    label: Kąt nachylenia
    type: choice
    value: kat-sciany
    options:
      - { value: kat-sciany, label: ściany bocznej }
      - { value: kat-krawedzi, label: krawędzi bocznej }
  - { id: alfa, label: Kąt, type: slider, min: 30, max: 60, step: 15, value: 60, unit: '°' }
  - { id: obrot, label: Obrót bryły, type: slider, min: -180, max: 180, step: 5, value: 30, unit: '°' }
steps:
  - title: Gdzie jest kąt nachylenia ściany?
    text: 'Przykład 3: $a = 8\ \text{cm}$, ściana boczna nachylona pod kątem $60^\circ$. Ten kąt leży w Trójkącie 1, przy punkcie $M$ – między $h_b$ a odcinkiem $\frac{a}{2}$.'
    state: { a: 8, dane: kat-sciany, alfa: 60, obrot: 60 }
  - title: Trójkąt 30°–60°–90°
    text: 'Naprzeciw kąta $30^\circ$ (przy $S$) leży $\frac{a}{2} = 4$. Przeciwprostokątna jest dwa razy dłuższa: $h_b = 8$, a $H = 4\sqrt{3}$. Rachunek obok potwierdza to twierdzeniem Pitagorasa.'
    state: { a: 8, dane: kat-sciany, alfa: 60, obrot: 60 }
  - title: Ściana pod kątem 45°
    text: 'Trójkąt 1 staje się równoramienny: $H = \frac{a}{2}$. Ostrosłup wyraźnie się obniżył.'
    state: { a: 8, dane: kat-sciany, alfa: 45, obrot: 60 }
  - title: Teraz kąt krawędzi bocznej
    text: 'Przykład 4: $a = 10\ \text{cm}$, krawędź boczna pod kątem $45^\circ$. Kąt przeniósł się do narożnika $A$ i do Trójkąta 2 – opiera się na **połowie przekątnej** $5\sqrt{2}$.'
    state: { a: 10, dane: kat-krawedzi, alfa: 45, obrot: -40 }
  - title: Trójkąt 45°–45°–90°
    text: 'Obie przyprostokątne są równe: $H = 5\sqrt{2}$, więc $k = 5\sqrt{2} \cdot \sqrt{2} = 10$.'
    state: { a: 10, dane: kat-krawedzi, alfa: 45, obrot: -40 }
  - title: Nie pomyl kątów
    text: 'Przełączaj „ściany bocznej / krawędzi bocznej” przy tym samym kącie. Ten sam kąt daje **inną** wysokość, bo opiera się na innym odcinku podstawy.'
    state: { a: 10, dane: kat-sciany, alfa: 45, obrot: 50 }
parts:
  - id: kat
    name: Kąt nachylenia do podstawy
    text: 'Kąt ściany bocznej leży przy punkcie $M$ (w Trójkącie 1), a kąt krawędzi bocznej – przy narożniku $A$ (w Trójkącie 2).'
  - id: trojkat
    name: Trójkąt prostokątny
    text: 'Podświetlony w bryle i narysowany obok „na płasko”. Dwa boki znasz, trzeci liczysz z twierdzenia Pitagorasa.'
  - id: wysokosc
    name: Wysokość ostrosłupa H
    text: 'Odcinek $SO$ – biegnie **wewnątrz** bryły, prostopadle do podstawy, i spada na jej środek $O$. To z nią liczymy objętość.'
  - id: wysokosc-sciany
    name: Wysokość ściany bocznej
    text: 'Odcinek $SM$ – leży **na ścianie bocznej** i spada pod kątem prostym na środek $M$ krawędzi podstawy. To z nią liczymy pole boczne.'
  - id: krawedz-boczna
    name: Krawędź boczna k
    text: 'Odcinek $SA$ – łączy wierzchołek ostrosłupa z narożnikiem podstawy. Najdłuższy z trzech odcinków wychodzących z $S$.'
  - id: polowa-boku
    name: Odcinek OM
    text: 'Ze środka podstawy do środka boku. W kwadracie to **połowa boku** $\frac{a}{2}$ (promień okręgu wpisanego w podstawę).'
  - id: polowa-przekatnej
    name: Odcinek OA
    text: 'Ze środka podstawy do jej narożnika. W kwadracie to **połowa przekątnej** $\frac{a\sqrt{2}}{2}$ (promień okręgu opisanego na podstawie).'
  - id: obliczenia
    name: Rachunek
    text: 'Liczby policzone z wymiarów tej bryły. Długości z pierwiastkiem są zapisane dokładnie i w przybliżeniu.'
```

### Przykład 3 – kąt 60° nachylenia ściany bocznej do podstawy

Krawędź podstawy ostrosłupa prawidłowego czworokątnego wynosi $a = 8\ \text{cm}$, a ściana boczna jest nachylona do płaszczyzny podstawy pod kątem $60^\circ$. Oblicz wysokość ostrosłupa $H$ oraz wysokość ściany bocznej $h_b$.

```derivation
title: 'Przykład 3 – ściana boczna nachylona pod kątem 60°'
intro: 'Kąt nachylenia **ściany bocznej** do podstawy leży w Trójkącie 1 (przy punkcie $M$, między $h_b$ a odcinkiem $\frac{a}{2}$).'
idea: 'Kąty trójkąta sumują się do $180^\circ$, więc przy wierzchołku $S$ jest $180^\circ - 90^\circ - 60^\circ = 30^\circ$. Trójkąt 1 to trójkąt $30^\circ$–$60^\circ$–$90^\circ$, czyli połowa trójkąta równobocznego: przeciwprostokątna jest dwa razy dłuższa od boku naprzeciw $30^\circ$, a bok naprzeciw $60^\circ$ – $\sqrt{3}$ razy dłuższy od niego.'
parts:
  - label: 'a) wysokość ściany bocznej'
    steps:
      - text: 'Naprzeciw kąta $30^\circ$ (przy $S$) leży połowa krawędzi podstawy:'
        eq: '\frac{a}{2} = 8 : 2 = 4\ \text{cm}'
        op: 'Podwajamy'
        why: 'Przeciwprostokątna $h_b$ jest dwa razy dłuższa od boku naprzeciw $30^\circ$. Po dołożeniu lustrzanej połówki powstaje trójkąt równoboczny, a ten bok jest połową jego boku.'
    final: 'h_b = 2 \cdot 4 = 8\ \text{cm}'
  - label: 'b) wysokość bryły'
    steps:
      - eq: '\frac{a}{2} = 4\ \text{cm}'
        op: 'Mnożymy przez $\sqrt{3}$'
        why: '$H$ leży naprzeciw kąta $60^\circ$ (przy $M$), czyli jest dłuższą przyprostokątną – $\sqrt{3}$ razy dłuższą od krótszej. Potwierdza to twierdzenie Pitagorasa: $H^2 = 8^2 - 4^2 = 48 = 16 \cdot 3$.'
    final: 'H = 4\sqrt{3}\ \text{cm}'
result: 'Wysokość ściany bocznej wynosi **$h_b = 8\ \text{cm}$**, a wysokość bryły **$H = 4\sqrt{3}\ \text{cm}$**.'
```

### Przykład 4 – kąt 45° nachylenia krawędzi bocznej do podstawy

Krawędź podstawy ostrosłupa prawidłowego czworokątnego ma długość $a = 10\ \text{cm}$, a krawędź boczna tworzy z płaszczyzną podstawy kąt $45^\circ$. Oblicz wysokość $H$ oraz krawędź boczną $k$.

```derivation
title: 'Przykład 4 – krawędź boczna nachylona pod kątem 45°'
intro: 'Kąt nachylenia **krawędzi bocznej** do podstawy leży w Trójkącie 2 (przy narożniku $A$, między $k$ a połową przekątnej podstawy).'
idea: 'Trzeci kąt Trójkąta 2 to $180^\circ - 90^\circ - 45^\circ = 45^\circ$. To trójkąt $45^\circ$–$45^\circ$–$90^\circ$, czyli połowa kwadratu: przyprostokątne są równe, a przeciwprostokątna jest $\sqrt{2}$ razy dłuższa.'
parts:
  - label: 'a) wysokość ostrosłupa'
    steps:
      - text: 'Przekątna kwadratu o boku $10\ \text{cm}$ to $10\sqrt{2}\ \text{cm}$, a odcinek $OA$ to jej połowa:'
        eq: '\frac{d_p}{2} = \frac{10\sqrt{2}}{2} = 5\sqrt{2}\ \text{cm}'
        op: 'Druga przyprostokątna jest tak samo długa'
        why: 'Trójkąt 2 ma dwa kąty po $45^\circ$, więc jest równoramienny – naprzeciw równych kątów leżą równe boki. Wysokość $H$ równa się odcinkowi $OA$.'
    final: 'H = 5\sqrt{2}\ \text{cm}'
  - label: 'b) krawędź boczna'
    steps:
      - text: 'Krawędź boczna to przeciwprostokątna – jest $\sqrt{2}$ razy dłuższa od przyprostokątnej, jak przekątna kwadratu od boku:'
        eq: 'k = 5\sqrt{2} \cdot \sqrt{2}'
        op: 'Korzystamy z tego, że $\sqrt{2} \cdot \sqrt{2} = 2$'
        why: 'Pierwiastek z $2$ to liczba, która pomnożona przez siebie daje $2$. Zostaje $5 \cdot 2$.'
    final: 'k = 5 \cdot 2 = 10\ \text{cm}'
result: 'Wysokość ostrosłupa wynosi **$H = 5\sqrt{2}\ \text{cm}$**, a krawędź boczna **$k = 10\ \text{cm}$**. Ciekawostka: ponieważ $k = a = 10\ \text{cm}$, wszystkie ściany boczne tego ostrosłupa są trójkątami równobocznymi!'
```

```callout
kind: uwaga
title: Nie pomyl kąta ściany z kątem krawędzi!
text: 'Kąt nachylenia **ściany bocznej** do podstawy leży w **Trójkącie 1** (opiera się na połowie boku $\frac{a}{2}$). Kąt nachylenia **krawędzi bocznej** do podstawy leży w **Trójkącie 2** (opiera się na połowie przekątnej $\frac{a\sqrt{2}}{2}$). Zawsze najpierw przeczytaj, czy chodzi o ścianę, czy o krawędź!'
```

## Trening z trójkątami w ostrosłupie

```match
title: Połącz opisywaną sytuację w ostrosłupie prawidłowym czworokątnym z właściwym trójkątem prostokątnym
pairs:
  - { left: 'Znasz a i H, chcesz obliczyć wysokość ściany bocznej hb', right: 'Trójkąt 1: boki H, a/2, hb' }
  - { left: 'Znasz a i k, chcesz obliczyć wysokość bryły H', right: 'Trójkąt 2: boki H, a√2/2, k' }
  - { left: 'Znasz a i k, chcesz obliczyć wysokość ściany bocznej hb', right: 'Trójkąt 3: boki hb, a/2, k' }
  - { left: 'Podano kąt 60° nachylenia ściany bocznej do podstawy', right: 'Trójkąt 1 (kąt przy odcinku a/2)' }
  - { left: 'Podano kąt 45° nachylenia krawędzi bocznej do podstawy', right: 'Trójkąt 2 (kąt przy odcinku a√2/2)' }
```

```reveal
title: Zadanie 1 – od wysokości ściany bocznej do wysokości bryły
prompt: 'Ostrosłup prawidłowy czworokątny ma krawędź podstawy $a = 12\ \text{cm}$ i wysokość ściany bocznej $h_b = 10\ \text{cm}$. Oblicz wysokość tego ostrosłupa $H$.'
hint: 'Który trójkąt łączy $a$, $h_b$ i $H$? Pamiętaj, że na dole bierzemy POŁOWĘ krawędzi podstawy ($\frac{a}{2}$), a nie całą krawędź!'
idea: 'Odcinki $a$, $h_b$ i $H$ spotykają się w Trójkącie 1: przyprostokątne to $H$ i połowa krawędzi podstawy ($\frac{a}{2} = 6\ \text{cm}$ – od środka kwadratu do środka boku), a przeciwprostokątna to $h_b = 10\ \text{cm}$. Brakującą przyprostokątną daje twierdzenie Pitagorasa.'
steps:
  - eq: 'H^2 + 6^2 = 10^2'
    op: 'Liczymy kwadraty: $36$ i $100$'
  - eq: 'H^2 + 36 = 100'
    op: 'Odejmujemy $36$ od obu stron'
    why: 'Jak na wadze: zabieramy z obu stron to samo, więc równość zostaje, a po lewej zostaje samo $H^2$.'
  - eq: 'H^2 = 100 - 36 = 64'
    op: 'Pierwiastkujemy'
    why: 'Wysokość jest dodatnia, a $8 \cdot 8 = 64$.'
final: 'H = 8\ \text{cm}'
result: 'Wysokość tego ostrosłupa wynosi **$H = 8\ \text{cm}$**. Szybka kontrola: $H = 8\ \text{cm} < h_b = 10\ \text{cm}$ – przyprostokątna jest krótsza od przeciwprostokątnej, wszystko się zgadza!'
```

```reveal
title: Zadanie 2 – dwa trójkąty w jednym zadaniu
prompt: 'Ostrosłup prawidłowy czworokątny ma krawędź podstawy $a = 6\ \text{cm}$ i krawędź boczną $k = 5\ \text{cm}$. Oblicz wysokość ściany bocznej $h_b$ oraz wysokość całego ostrosłupa $H$.'
hint: 'Najpierw wyznacz $h_b$ z Trójkąta 3 (na ścianie bocznej), a potem $H$ z Trójkąta 1 (lub z Trójkąta 2 – możesz w ten sposób sprawdzić swój wynik!).'
idea: 'Szukamy trójkąta, w którym dwa boki znamy, a trzeci jest szukany. Znamy $\frac{a}{2} = 3\ \text{cm}$ i $k = 5\ \text{cm}$ – oba leżą na ścianie bocznej (Trójkąt 3), więc z niego liczymy $h_b$. Potem $h_b$ i $\frac{a}{2}$ dają $H$ w Trójkącie 1.'
parts:
  - label: 'a) wysokość ściany bocznej (Trójkąt 3)'
    task: 'h_b^2 + 3^2 = 5^2'
    steps:
      - text: 'Na ścianie bocznej $h_b$ spada pod kątem prostym na środek krawędzi podstawy. Przyprostokątne to $h_b$ i $\frac{a}{2} = 3\ \text{cm}$, a przeciwprostokątna – $k = 5\ \text{cm}$:'
        eq: 'h_b^2 + 3^2 = 5^2'
        op: 'Liczymy kwadraty: $9$ i $25$'
      - eq: 'h_b^2 + 9 = 25'
        op: 'Odejmujemy $9$ od obu stron'
        why: 'Jak na wadze: zabieramy z obu stron to samo, a po lewej zostaje samo $h_b^2$.'
      - eq: 'h_b^2 = 25 - 9 = 16'
        op: 'Pierwiastkujemy'
        why: 'Długość jest dodatnia, a $4 \cdot 4 = 16$ – to trójka pitagorejska $3$, $4$, $5$.'
    final: 'h_b = 4\ \text{cm}'
  - label: 'b) wysokość ostrosłupa (Trójkąt 1)'
    task: 'H^2 + 3^2 = 4^2'
    steps:
      - text: 'W Trójkącie 1 przyprostokątne to $H$ i $\frac{a}{2} = 3\ \text{cm}$, a przeciwprostokątna – policzona już $h_b = 4\ \text{cm}$:'
        eq: 'H^2 + 3^2 = 4^2'
        op: 'Liczymy kwadraty: $9$ i $16$'
      - eq: 'H^2 + 9 = 16'
        op: 'Odejmujemy $9$ od obu stron'
      - eq: 'H^2 = 16 - 9 = 7'
        op: 'Pierwiastkujemy'
        why: '$7$ nie jest kwadratem liczby całkowitej ($2^2 = 4$, $3^2 = 9$), więc zostawiamy wynik dokładny z pierwiastkiem.'
      - eq: 'H = \sqrt{7}\ \text{cm}'
      - label: 'Sprawdzenie (Trójkąt 2)'
        text: 'Połowa przekątnej podstawy to $\frac{6\sqrt{2}}{2} = 3\sqrt{2}\ \text{cm}$, a przeciwprostokątna – $k = 5\ \text{cm}$:'
        eq: 'H^2 = 5^2 - (3\sqrt{2})^2'
        op: 'Liczymy kwadraty: $25$ oraz $(3\sqrt{2})^2 = 9 \cdot 2 = 18$'
        why: 'Kwadrat iloczynu to iloczyn kwadratów, a kwadrat pierwiastka z $2$ to $2$.'
      - eq: 'H = \sqrt{25 - 18} = \sqrt{7}\ \text{cm}'
        note: 'Z Trójkąta 2 wychodzi dokładnie ten sam wynik.'
    final: 'H = \sqrt{7}\ \text{cm}'
result: 'Wysokość ściany bocznej wynosi **$h_b = 4\ \text{cm}$**, a wysokość ostrosłupa **$H = \sqrt{7}\ \text{cm}$**.'
```

## Sprawdź się

```quiz
title: 'Quiz: trójkąty prostokątne w ostrosłupie'
questions:
  - question: 'W ostrosłupie prawidłowym czworokątnym krawędź podstawy ma 16 cm, a wysokość bryły wynosi 6 cm. Ile wynosi wysokość ściany bocznej hb?'
    options:
      - text: '$10\ \text{cm}$'
        correct: true
      - text: '$2\sqrt{73}\ \text{cm}$'
        feedback: 'Użyto całej krawędzi podstawy (16 cm) zamiast jej połowy (8 cm)!'
      - text: '$2\sqrt{7}\ \text{cm}$'
        feedback: 'Wysokość ściany bocznej hb jest przeciwprostokątną, więc dodajemy kwadraty ($6^2 + 8^2$), a nie odejmujemy.'
      - text: '$14\ \text{cm}$'
        feedback: 'Nie dodajemy po prostu $6 + 8$ – stosujemy twierdzenie Pitagorasa: $\sqrt{36 + 64} = 10$.'
    explanation: |
      W Trójkącie 1 przyprostokątnymi są $H = 6\ \text{cm}$ oraz połowa krawędzi podstawy $\frac{a}{2} = 8\ \text{cm}$:

      $$
      h_b^2 = 6^2 + 8^2
      $$

      $$
      h_b^2 = 36 + 64 = 100
      $$

      $$
      h_b = 10\ \text{cm}
      $$
  - question: 'Ostrosłup prawidłowy czworokątny ma krawędź podstawy 10 cm i krawędź boczną 13 cm. Jaką długość ma wysokość ściany bocznej hb?'
    options:
      - text: '$12\ \text{cm}$'
        correct: true
      - text: '$\sqrt{194}\ \text{cm}$'
        feedback: 'Krawędź boczna 13 cm jest przeciwprostokątną, więc $h_b$ musi być krótsza od 13 cm!'
      - text: '$8\ \text{cm}$'
        feedback: 'Sprawdź trójkę pitagorejską z $5$ i $13$: $169 - 25 = 144$, a $\sqrt{144} = 12$.'
      - text: '$\sqrt{69}\ \text{cm}$'
        feedback: 'Wzięto całą krawędź podstawy (10 cm) zamiast jej połowy (5 cm).'
    explanation: |
      Na ścianie bocznej (Trójkąt 3) przyprostokątnymi są $h_b$ i $\frac{a}{2} = 5\ \text{cm}$, a przeciwprostokątną jest $k = 13\ \text{cm}$:

      $$
      h_b^2 = 13^2 - 5^2
      $$

      $$
      h_b^2 = 169 - 25 = 144
      $$

      $$
      h_b = 12\ \text{cm}
      $$
  - question: 'W ostrosłupie prawidłowym czworokątnym wysokość bryły H = 7 cm, a krawędź boczna tworzy z podstawą kąt 45°. Jaką długość ma połowa przekątnej podstawy?'
    options:
      - text: '$7\ \text{cm}$'
        correct: true
      - text: '$7\sqrt{2}\ \text{cm}$'
        feedback: '$7\sqrt{2}\ \text{cm}$ to długość krawędzi bocznej k (przeciwprostokątnej), a nie połowy przekątnej podstawy.'
      - text: '$14\ \text{cm}$'
        feedback: '14 cm to długość CAŁEJ przekątnej podstawy, a pytanie dotyczy połowy przekątnej.'
      - text: '$3{,}5\ \text{cm}$'
        feedback: 'W trójkącie 45°–45°–90° obie przyprostokątne są równe, więc połowa przekątnej równa się H = 7 cm.'
    explanation: 'W Trójkącie 2 kąt 45° oznacza trójkąt równoramienny prostokątny: połowa przekątnej podstawy ma dokładnie taką samą długość jak wysokość $H = 7\ \text{cm}$.'
  - question: 'Ściana boczna ostrosłupa prawidłowego czworokątnego jest nachylona do podstawy pod kątem 30°, a wysokość ściany bocznej wynosi 12 cm. Ile wynosi wysokość bryły H?'
    options:
      - text: '$6\ \text{cm}$'
        correct: true
      - text: '$6\sqrt{3}\ \text{cm}$'
        feedback: '$6\sqrt{3}\ \text{cm}$ leży naprzeciw kąta 60° – czyli jest to połowa krawędzi podstawy ($\frac{a}{2}$), a nie H!'
      - text: '$24\ \text{cm}$'
        feedback: 'Wysokość bryły H musi być krótsza niż wysokość ściany bocznej hb = 12 cm.'
      - text: '$6\sqrt{2}\ \text{cm}$'
        feedback: 'Czynnik $\sqrt{2}$ dotyczy kąta 45°, tutaj mamy kąt 30°.'
    explanation: 'W Trójkącie 1 przeciwprostokątna to $h_b = 12\ \text{cm}$, a wysokość $H$ leży naprzeciw kąta $30^\circ$, więc $H = 12 : 2 = 6\ \text{cm}$.'
  - question: 'Jaką długość ma krawędź boczna k ostrosłupa prawidłowego czworokątnego o krawędzi podstawy $a = 4\sqrt{2}\ \text{cm}$ i wysokości $H = 3\ \text{cm}$?'
    options:
      - text: '$5\ \text{cm}$'
        correct: true
      - text: '$\sqrt{17}\ \text{cm}$'
        feedback: 'Policz jeszcze raz połowę przekątnej podstawy: $d_p = 4\sqrt{2} \cdot \sqrt{2} = 8\ \text{cm}$, więc jej połowa to $4\ \text{cm}$!'
      - text: '$\sqrt{41}\ \text{cm}$'
        feedback: 'Wzięto bok podstawy zamiast połowy przekątnej podstawy.'
      - text: '$7\ \text{cm}$'
        feedback: 'Stosujemy twierdzenie Pitagorasa: $3^2 + 4^2 = 25$, więc $k = 5\ \text{cm}$ (nie dodajemy $3 + 4$).'
    explanation: |
      Najpierw wyznaczamy przekątną podstawy i jej połowę:

      $$
      d_p = 4\sqrt{2} \cdot \sqrt{2} = 8\ \text{cm}
      $$

      $$
      \frac{d_p}{2} = 4\ \text{cm}
      $$

      Teraz w Trójkącie 2 stosujemy twierdzenie Pitagorasa:

      $$
      k = \sqrt{3^2 + 4^2} = 5\ \text{cm}
      $$
```

## Podsumowanie

- Wszystkie obliczenia w ostrosłupie prawidłowym czworokątnym (podstawa kwadrat o boku $a$) opierają się na **trzech trójkątach prostokątnych**:
  1. **Trójkąt 1 ($\triangle SOM$):** $H$, $\frac{a}{2}$, przeciwprostokątna $h_b$ (kąt nachylenia ściany bocznej do podstawy).
  2. **Trójkąt 2 ($\triangle SOA$):** $H$, $\frac{a\sqrt{2}}{2}$, przeciwprostokątna $k$ (kąt nachylenia krawędzi bocznej do podstawy).
  3. **Trójkąt 3 ($\triangle SMA$):** $h_b$, $\frac{a}{2}$, przeciwprostokątna $k$ (leży na ścianie bocznej).
- Zawsze uważaj, aby w Trójkącie 1 i 3 brać **połowę boku** ($\frac{a}{2}$), a w Trójkącie 2 **połowę przekątnej** ($\frac{a\sqrt{2}}{2}$) – nigdy cały bok ani całą przekątną!
- Wyniki łatwo skontrolować: po pierwsze $H < h_b < k$, po drugie ten sam odcinek można często policzyć z drugiego trójkąta.
