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
title: 'Przykład 1 – Wyznaczanie wysokości ściany bocznej i krawędzi bocznej'
intro: 'Mamy $a = 10\ \text{cm}$ (więc połowa boku to $\frac{a}{2} = 5\ \text{cm}$) oraz wysokość ostrosłupa $H = 12\ \text{cm}$.'
steps:
  - label: 'Krok 1 – Wysokość ściany bocznej (Trójkąt 1)'
    text: 'W Trójkącie 1 przyprostokątnymi są $H = 12\ \text{cm}$ i $\frac{a}{2} = 5\ \text{cm}$, a przeciwprostokątną jest szukana $h_b$:'
    eq: 'h_b^2 = 12^2 + 5^2'
    op: 'Podnosimy obie liczby do kwadratu i dodajemy'
    why: '$12^2 = 144$ oraz $5^2 = 25$, co razem daje $169$.'
  - eq: 'h_b^2 = 169'
    op: 'Wyciągamy pierwiastek kwadratowy'
    why: 'Długość jest dodatnia, a $13^2 = 169$ (znana trójka pitagorejska $5, 12, 13$).'
  - eq: 'h_b = 13\ \text{cm}'
    op: 'Przechodzimy do Trójkąta 3 (na ścianie bocznej), aby policzyć krawędź boczną $k$'
    why: 'Na ścianie bocznej przyprostokątnymi są $h_b = 13\ \text{cm}$ oraz $\frac{a}{2} = 5\ \text{cm}$, a przeciwprostokątną jest $k$.'
  - label: 'Krok 2 – Krawędź boczna (Trójkąt 3)'
    eq: 'k^2 = 13^2 + 5^2'
    op: 'Podnosimy do kwadratu i dodajemy'
    why: '$13^2 = 169$ oraz $5^2 = 25$.'
  - eq: 'k^2 = 194'
    op: 'Wyciągamy pierwiastek kwadratowy'
    why: '$194$ nie jest kwadratem liczby całkowitej, więc zostawiamy wynik dokładny z pierwiastkiem.'
  - eq: 'k = \sqrt{194}\ \text{cm}'
    op: 'Robimy niezależne sprawdzenie z Trójkąta 2'
    why: 'Połowa przekątnej podstawy to $\frac{10\sqrt{2}}{2} = 5\sqrt{2}\ \text{cm}$. Sprawdźmy, czy z $H$ i $5\sqrt{2}$ wyjdzie to samo $k$.'
  - label: 'Kontrola wyniku (Trójkąt 2)'
    eq: 'k^2 = 12^2 + (5\sqrt{2})^2'
    op: 'Obliczamy $12^2 = 144$ oraz $(5\sqrt{2})^2 = 25 \cdot 2 = 50$'
    why: 'Dodajemy oba kwadraty.'
  - eq: 'k^2 = 144 + 50 = 194'
    note: 'Z obu trójkątów dostajemy identyczne $k = \sqrt{194}\ \text{cm} \approx 13{,}93\ \text{cm}$, a długości spełniają złotą nierówność $12 < 13 < 13{,}93$!'
result: 'Wysokość ściany bocznej wynosi **$h_b = 13\ \text{cm}$**, a krawędź boczna **$k = \sqrt{194}\ \text{cm}$**.'
```

### Przykład 2 – wyznaczanie H z danych a i k

Ostrosłup prawidłowy czworokątny ma krawędź podstawy $a = 6\sqrt{2}\ \text{cm}$ i krawędź boczną $k = 10\ \text{cm}$. Oblicz wysokość ostrosłupa $H$.

```derivation
title: 'Przykład 2 – Wyznaczanie wysokości bryły z krawędzi podstawy i krawędzi bocznej'
intro: 'Łączymy $a$ i $k$, aby znaleźć $H$, więc wybieramy Trójkąt 2 – potrzebujemy w nim połowy przekątnej kwadratowej podstawy.'
steps:
  - label: 'Krok 1 – Przekątna kwadratowej podstawy'
    eq: 'd_p = 6\sqrt{2} \cdot \sqrt{2}'
    op: 'Korzystamy z tego, że $\sqrt{2} \cdot \sqrt{2} = 2$'
    why: 'Mnożymy $6 \cdot 2 = 12\ \text{cm}$, aby poznać całą przekątną kwadratu.'
  - eq: 'd_p = 12\ \text{cm}'
    op: 'Bierzemy połowę przekątnej podstawy'
    why: 'W Trójkącie 2 przyprostokątną na podłodze jest odcinek $OA$ od środka podstawy do narożnika, czyli dokładnie połowa przekątnej.'
  - eq: '\frac{d_p}{2} = 6\ \text{cm}'
    op: 'Zapisujemy twierdzenie Pitagorasa w Trójkącie 2'
    why: 'Przyprostokątnymi są szukana wysokość $H$ oraz $6\ \text{cm}$, a przeciwprostokątną jest krawędź boczna $k = 10\ \text{cm}$.'
  - label: 'Krok 2 – Obliczenie wysokości H'
    eq: 'H^2 + 6^2 = 10^2'
    op: 'Podnosimy do kwadratu i odejmujemy $36$ od obu stron'
    why: 'Szukamy przyprostokątnej, więc od $10^2 = 100$ odejmujemy $6^2 = 36$.'
  - eq: 'H^2 = 100 - 36'
    op: 'Wykonujemy odejmowanie i wyciągamy pierwiastek kwadratowy'
    why: '$100 - 36 = 64$, a $8^2 = 64$.'
  - eq: 'H = 8\ \text{cm}'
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
title: 'Przykład 3 – Ściana boczna nachylona pod kątem 60°'
intro: 'Kąt nachylenia **ściany bocznej** do podstawy leży w Trójkącie 1 (przy punkcie $M$, między $h_b$ a odcinkiem $\frac{a}{2}$).'
steps:
  - label: 'Krok 1 – Połowa krawędzi podstawy (naprzeciw 30°)'
    text: 'Skoro przy $M$ jest kąt $60^\circ$, to u góry przy czubku $S$ mamy kąt $30^\circ$ – naprzeciw połowy boku podstawy:'
    eq: '\frac{a}{2} = 8 : 2 = 4\ \text{cm}'
    op: 'Wyznaczamy wysokość ściany bocznej $h_b$ (przeciwprostokątną)'
    why: 'W trójkącie $30^\circ$–$60^\circ$–$90^\circ$ przeciwprostokątna jest dwa razy dłuższa od boku naprzeciw $30^\circ$.'
  - label: 'Krok 2 – Wysokość ściany bocznej'
    eq: 'h_b = 2 \cdot 4 = 8\ \text{cm}'
    op: 'Wyznaczamy wysokość ostrosłupa $H$ (naprzeciw 60°)'
    why: 'Bok naprzeciw $60^\circ$ jest $\sqrt{3}$ razy dłuższy od najkrótszego boku.'
  - label: 'Krok 3 – Wysokość bryły'
    eq: 'H = 4\sqrt{3}\ \text{cm}'
result: 'Wysokość ściany bocznej wynosi **$h_b = 8\ \text{cm}$**, a wysokość bryły **$H = 4\sqrt{3}\ \text{cm}$**.'
```

### Przykład 4 – kąt 45° nachylenia krawędzi bocznej do podstawy

Krawędź podstawy ostrosłupa prawidłowego czworokątnego ma długość $a = 10\ \text{cm}$, a krawędź boczna tworzy z płaszczyzną podstawy kąt $45^\circ$. Oblicz wysokość $H$ oraz krawędź boczną $k$.

```derivation
title: 'Przykład 4 – Krawędź boczna nachylona pod kątem 45°'
intro: 'Kąt nachylenia **krawędzi bocznej** do podstawy leży w Trójkącie 2 (przy narożniku $A$, między $k$ a połową przekątnej podstawy).'
steps:
  - label: 'Krok 1 – Połowa przekątnej podstawy'
    text: 'Przekątna kwadratu o boku $10\ \text{cm}$ to $10\sqrt{2}\ \text{cm}$, więc jej połowa wynosi:'
    eq: '\frac{d_p}{2} = \frac{10\sqrt{2}}{2} = 5\sqrt{2}\ \text{cm}'
    op: 'Wyznaczamy wysokość $H$ z trójkąta $45^\circ$–$45^\circ$–$90^\circ$'
    why: 'Kąt ostry $45^\circ$ oznacza, że trójkąt jest prostokątny równoramienny – obie przyprostokątne są równe.'
  - label: 'Krok 2 – Wysokość ostrosłupa'
    eq: 'H = 5\sqrt{2}\ \text{cm}'
    op: 'Wyznaczamy krawędź boczną $k$ (przeciwprostokątną)'
    why: 'W trójkącie $45^\circ$–$45^\circ$–$90^\circ$ przeciwprostokątna jest $\sqrt{2}$ razy dłuższa od przyprostokątnej.'
  - label: 'Krok 3 – Krawędź boczna'
    eq: 'k = 5\sqrt{2} \cdot \sqrt{2}'
    op: 'Korzystamy z tego, że $\sqrt{2} \cdot \sqrt{2} = 2$'
    why: 'Mnożymy $5 \cdot 2 = 10$.'
  - eq: 'k = 10\ \text{cm}'
    note: 'Ciekawostka: ponieważ $k = a = 10\ \text{cm}$, wszystkie ściany boczne tego ostrosłupa są trójkątami równobocznymi!'
result: 'Wysokość ostrosłupa wynosi **$H = 5\sqrt{2}\ \text{cm}$**, a krawędź boczna **$k = 10\ \text{cm}$**.'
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
steps:
  - label: 'Krok 1 – Twierdzenie Pitagorasa w Trójkącie 1'
    text: 'W Trójkącie 1 przyprostokątnymi są $H$ oraz połowa krawędzi podstawy ($\frac{a}{2} = 6\ \text{cm}$), a przeciwprostokątną jest $h_b = 10\ \text{cm}$:'
    eq: 'H^2 + 6^2 = 10^2'
    op: 'Podnosimy liczby do kwadratu i odejmujemy $36$ od obu stron'
    why: 'Szukamy przyprostokątnej, więc od $10^2 = 100$ odejmujemy $6^2 = 36$.'
  - eq: 'H^2 = 100 - 36'
    op: 'Wykonujemy odejmowanie i wyciągamy pierwiastek kwadratowy'
    why: '$100 - 36 = 64$, a $8^2 = 64$.'
  - eq: 'H = 8\ \text{cm}'
    note: 'Szybka kontrola: $H = 8\ \text{cm} < h_b = 10\ \text{cm}$ – wszystko się zgadza!'
result: 'Wysokość tego ostrosłupa wynosi **$H = 8\ \text{cm}$**.'
```

```reveal
title: Zadanie 2 – dwa trójkąty w jednym zadaniu
prompt: 'Ostrosłup prawidłowy czworokątny ma krawędź podstawy $a = 6\ \text{cm}$ i krawędź boczną $k = 5\ \text{cm}$. Oblicz wysokość ściany bocznej $h_b$ oraz wysokość całego ostrosłupa $H$.'
hint: 'Najpierw wyznacz $h_b$ z Trójkąta 3 (na ścianie bocznej), a potem $H$ z Trójkąta 1 (lub z Trójkąta 2 – możesz w ten sposób sprawdzić swój wynik!).'
steps:
  - label: 'Krok 1 – Wysokość ściany bocznej (Trójkąt 3)'
    text: 'Połowa krawędzi podstawy to $\frac{a}{2} = 3\ \text{cm}$, a krawędź boczna to $k = 5\ \text{cm}$:'
    eq: 'h_b^2 + 3^2 = 5^2'
    op: 'Podnosimy do kwadratu i odejmujemy $9$ od obu stron'
    why: 'Wyznaczamy przyprostokątną $h_b$ z trójkąta na ścianie bocznej.'
  - eq: 'h_b^2 = 25 - 9'
    op: 'Odejmujemy i wyciągamy pierwiastek kwadratowy'
    why: '$25 - 9 = 16$, a $\sqrt{16} = 4$ (trójka pitagorejska $3, 4, 5$).'
  - eq: 'h_b = 4\ \text{cm}'
    op: 'Przechodzimy do Trójkąta 1, aby wyznaczyć wysokość ostrosłupa $H$'
    why: 'Znamy już przeciwprostokątną $h_b = 4\ \text{cm}$ oraz dolną przyprostokątną $\frac{a}{2} = 3\ \text{cm}$.'
  - label: 'Krok 2 – Wysokość ostrosłupa (Trójkąt 1)'
    eq: 'H^2 + 3^2 = 4^2'
    op: 'Podnosimy do kwadratu i odejmujemy $9$ od obu stron'
    why: 'Od $4^2 = 16$ odejmujemy $3^2 = 9$.'
  - eq: 'H^2 = 16 - 9'
    op: 'Odejmujemy i wyciągamy pierwiastek kwadratowy'
    why: '$16 - 9 = 7$ nie jest kwadratem liczby całkowitej, więc zostawiamy wynik dokładny z pierwiastkiem.'
  - eq: 'H = \sqrt{7}\ \text{cm}'
    op: 'Sprawdzamy wynik niezależnie z Trójkąta 2'
    why: 'Połowa przekątnej podstawy to $\frac{6\sqrt{2}}{2} = 3\sqrt{2}\ \text{cm}$ – sprawdzamy, czy z $k = 5\ \text{cm}$ wyjdzie to samo $H$.'
  - label: 'Kontrola wyniku (Trójkąt 2)'
    eq: 'H^2 = 5^2 - (3\sqrt{2})^2'
    op: 'Obliczamy $5^2 = 25$ oraz $(3\sqrt{2})^2 = 9 \cdot 2 = 18$'
    why: 'Różnica $25 - 18 = 7$ daje dokładnie ten sam wynik $H = \sqrt{7}\ \text{cm}$!'
  - eq: 'H = \sqrt{25 - 18} = \sqrt{7}\ \text{cm}'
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
