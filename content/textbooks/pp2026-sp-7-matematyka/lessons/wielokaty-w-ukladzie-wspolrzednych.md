---
title: 'Wielokąty w układzie współrzędnych: kratki i prostokąt otaczający'
requirements: ["kl7-8.3.10", "kl7-8.3.11"]
minutes: 45
status: szkic
goals:
  - 'narysujesz w układzie współrzędnych trójkąt lub czworokąt o wierzchołkach w punktach kratowych i obliczysz długości odcinków równoległych do osi,'
  - 'obliczysz pola i obwody figur leżących wzdłuż linii kratki (także w ćwiartkach ze współrzędnymi ujemnymi),'
  - 'zastosujesz metodę prostokąta otaczającego, aby obliczyć dokładne pole dowolnego skośnego trójkąta lub czworokąta bez znajomości twierdzenia Pitagorasa.'
keywords: [układ współrzędnych, punkt kratowy, prostokąt otaczający, pole trójkąta, pole czworokąta, obwód wielokąta]
---

## Skośny trójkąt bez linijki i bez Pitagorasa

Wyobraź sobie trzy punkty zaznaczone na kartce w kratkę w układzie współrzędnych:

$$
A(1, 1), \qquad B(6, 2), \qquad C(3, 6)
$$

Połącz je odcinkami – powstaje trójkąt $ABC$, którego **żaden bok** nie leży ani poziomo, ani pionowo na liniach kratki! Nie znasz jeszcze twierdzenia Pitagorasa, a pomiar linijką daje tylko przybliżenie.

Czy mimo to można obliczyć **dokładne** pole tego trójkąta w kilkanaście sekund? Tak! Wystarczy zamknąć go w szczelnej ramce – w **prostokącie otaczającym** – i odciąć trzy łatwe narożne trójkąty prostokątne! Zanim poznasz tę potężną sztuczkę, przypomnijmy sobie, jak pewnie mierzyć odcinki po kratkach.

## Punkty kratowe i odcinki wzdłuż osi

**Punkt kratowy** to punkt układu współrzędnych, którego obie współrzędne ($x$ i $y$) są liczbami **całkowitymi** (leży dokładnie na skrzyżowaniu linii kratki).

```scene
model: matematyka/uklad-wspolrzednych
title: Odcinki wzdłuż linii kratki
caption: 'Przeciągaj końce odcinka – drugi koniec porusza się tylko po swojej prostej. Łuki liczą kratki.'
height: 460
params: { tryb: odleglosc, xmin: -4, xmax: 6, ymin: -5, ymax: 4, x1: -4, y1: -1, x2: 2, y2: 3 }
controls:
  - id: kierunek
    label: Odcinek
    type: choice
    options: [{ value: poziomo, label: poziomy }, { value: pionowo, label: pionowy }]
steps:
  - title: Odcinek poziomy
    text: '$K(-3, 2)$ i $L(4, 2)$ mają to samo $y = 2$, więc odcinek $KL$ jest poziomy.'
    state: { tryb: odleglosc, kierunek: poziomo, ax: -3, ay: 2, bx: 4, nazwy: KL }
  - title: Przez oś
    text: 'Od $-3$ do $0$ są $3$ kratki, od $0$ do $4$ jeszcze $4$. Razem $4 - (-3) = 7$.'
    focus: odcinek
    state: { tryb: odleglosc, kierunek: poziomo, ax: -3, ay: 2, bx: 4, nazwy: KL }
  - title: Odcinek pionowy
    text: '$M(5, -4)$ i $N(5, 3)$ mają to samo $x = 5$. Długość: $3 - (-4) = 7$.'
    state: { tryb: odleglosc, kierunek: pionowo, ax: 5, ay: -4, by: 3, nazwy: MN }
  - title: Prostokąt z Przykładu 1
    text: '$P(-4, -1)$, $Q(2, -1)$, $R(2, 3)$, $S(-4, 3)$: boki $2 - (-4) = 6$ i $3 - (-1) = 4$. Obwód: $2 \cdot (6 + 4) = 20$.'
    state: { tryb: prostokat, nazwy: PQRS, pole: false }
  - title: Pole prostokąta
    text: 'W środku mieszczą się $6 \cdot 4 = 24$ kratki.'
    state: { tryb: prostokat, nazwy: PQRS, pole: true }
  - title: Twoja kolej
    text: 'Przeciągnij końce odcinka tak, żeby przecinał oś, i sprawdź rachunek pod rysunkiem.'
    state: { tryb: odleglosc, kierunek: poziomo, ax: -2, ay: -3, bx: 3, nazwy: AB }
parts:
  - id: odcinek
    name: Odcinek
    text: 'Łuki to kratki. Gdy odcinek przecina oś, licznik dzieli go na dwie części i je dodaje.'
  - id: punkt
    name: Pierwszy koniec
    text: 'Przeciągnij go – drugi koniec pójdzie za nim po tej samej prostej.'
  - id: drugi
    name: Drugi koniec
    text: 'Porusza się tylko w poziomie (odcinek poziomy) albo tylko w pionie (odcinek pionowy).'
  - id: prostokat
    name: Prostokąt PQRS
    text: 'Boki leżą na liniach kratki, więc ich długości czytamy ze współrzędnych.'
```

Gdy dwa punkty leżą na tej samej linii poziomej lub pionowej, długość łączącego je odcinka obliczysz błyskawicznie:
- **Odcinek poziomy** (ta sama współrzędna $y$): od większej współrzędnej $x$ odejmij mniejszą!
- **Odcinek pionowy** (ta sama współrzędna $x$): od większej współrzędnej $y$ odejmij mniejszą!

```derivation
title: 'Przykłady – długość odcinka poziomego i pionowego'
steps:
  - label: 'Odcinek poziomy $KL$ dla $K(-3, 2)$ i $L(4, 2)$'
    text: 'Oba punkty leżą na wysokości $y = 2$, więc od większej współrzędnej $x$ ($4$) odejmujemy mniejszą ($-3$).'
    eq: '|KL| = 4 - (-3)'
    op: 'Zamieniamy odejmowanie liczby ujemnej na dodawanie'
    why: 'Odjęcie $-3$ daje ten sam wynik co dodanie $3$.'
  - eq: '|KL| = 4 + 3'
    op: 'Dodajemy $4 + 3$'
    why: 'Od $-3$ do $0$ są $3$ kratki, a od $0$ do $4$ jeszcze $4$ kratki.'
  - eq: '|KL| = 7'
    op: 'Analogicznie obliczamy długość odcinka pionowego $MN$'
    why: 'Dla punktów $M(5, -4)$ i $N(5, 3)$ porównujemy współrzędne $y$.'
  - label: 'Odcinek pionowy $MN$ dla $M(5, -4)$ i $N(5, 3)$'
    text: 'Oba punkty leżą na pionie $x = 5$, więc od większej współrzędnej $y$ ($3$) odejmujemy mniejszą ($-4$).'
    eq: '|MN| = 3 - (-4)'
    op: 'Zamieniamy odejmowanie liczby ujemnej na dodawanie'
    why: 'Odjęcie $-4$ oznacza dodanie $4$.'
  - eq: '|MN| = 3 + 4'
    op: 'Dodajemy $3 + 4$'
    why: 'Wyznaczamy łączną liczbę kratek między punktami.'
  - eq: '|MN| = 7'
result: 'Oba odcinki mają długość **$7$** jednostek.'
```

```callout
kind: uwaga
title: 'Uważaj na ujemne współrzędne!'
text: |-
  Częsty błąd: między punktami $(-3, 2)$ a $(4, 2)$ wcale nie ma $4 - 3 = 1$ kratki! Od $-3$ do $0$ idziesz $3$ kratki w prawo, a od $0$ do $4$ jeszcze $4$ kratki w prawo – razem **$7$ kratek**! Odejmowanie większej współrzędnej od mniejszej zapisuj dokładnie: $4 - (-3) = 7$.
```

## Gdy bok leży na linii kratki – pole i obwód od ręki

Jeśli wielokąt ma przynajmniej jeden bok poziomy lub pionowy, jego pole obliczysz bezpośrednio ze znanych wzorów (odczytując długość podstawy i wysokość wprost ze współrzędnych!).

```derivation
title: 'Przykład 1 – prostokąt w różnych ćwiartkach (obwód i pole)'
intro: 'Obliczmy obwód i pole prostokąta o wierzchołkach $P(-4, -1)$, $Q(2, -1)$, $R(2, 3)$ oraz $S(-4, 3)$.'
steps:
  - label: 'Krok 1 – Szerokość (bok poziomy $PQ$)'
    eq: '2 - (-4) = 6'
    op: 'Obliczamy wysokość prostokąta (bok pionowy $QR$)'
    why: 'Punkty $Q(2, -1)$ i $R(2, 3)$ leżą na pionie $x = 2$, więc odejmujemy ich współrzędne $y$.'
  - label: 'Krok 2 – Wysokość (bok pionowy $QR$)'
    eq: '3 - (-1) = 4'
    op: 'Obliczamy obwód prostokąta ze wzoru $2 \cdot (a + b)$'
    why: 'Prostokąt ma dwie pary równych boków: po $6$ i po $4$ jednostki.'
  - label: 'Krok 3 – Obwód prostokąta'
    eq: '\text{Obw} = 2 \cdot (6 + 4)'
    op: 'Dodajemy w nawiasie ($6 + 4 = 10$) i mnożymy przez $2$'
    why: 'Otrzymujemy łączną długość wszystkich czterech boków.'
  - eq: '\text{Obw} = 20'
    op: 'Obliczamy pole ze wzoru $a \cdot b$'
    why: 'Mnożymy szerokość prostokąta przez jego wysokość.'
  - label: 'Krok 4 – Pole prostokąta'
    eq: 'P = 6 \cdot 4 = 24'
result: 'Obwód prostokąta wynosi **$20$ jednostek**, a jego pole **$24$ jednostki kwadratowe**.'
```

```derivation
title: 'Przykład 2 – trapez o poziomych podstawach'
intro: 'Dany jest trapez $A(-2, 1)$, $B(5, 1)$, $C(3, 5)$, $D(0, 5)$. Odczytajmy podstawy i wysokość ze współrzędnych, a następnie obliczmy pole.'
steps:
  - label: 'Krok 1 – Dolna podstawa $AB$ (na prostej $y = 1$)'
    eq: 'a = 5 - (-2) = 7'
    op: 'Obliczamy długość górnej podstawy $CD$ (na prostej $y = 5$)'
    why: 'Oba wierzchołki $C$ i $D$ mają tę samą drugą współrzędną $y = 5$.'
  - label: 'Krok 2 – Górna podstawa $CD$'
    eq: 'b = 3 - 0 = 3'
    op: 'Wyznaczamy wysokość $h$ między poziomami $y = 1$ i $y = 5$'
    why: 'Podstawy leżą poziomo, więc wysokość jest różnicą ich współrzędnych $y$.'
  - label: 'Krok 3 – Wysokość trapezu'
    eq: 'h = 5 - 1 = 4'
    op: 'Podstawiamy $a = 7$, $b = 3$ i $h = 4$ do wzoru na pole trapezu'
    why: 'Pole trapezu wynosi $\frac{(a + b) \cdot h}{2}$.'
  - label: 'Krok 4 – Pole trapezu'
    eq: 'P = \frac{(7 + 3) \cdot 4}{2}'
    op: 'Dodajemy podstawy w nawiasie ($7 + 3 = 10$)'
    why: 'Najpierw obliczamy sumę podstaw.'
  - eq: 'P = \frac{10 \cdot 4}{2}'
    op: 'Mnożymy $10 \cdot 4 = 40$ i dzielimy przez $2$'
    why: 'Wyznaczamy szukane pole trapezu.'
  - eq: 'P = 20'
result: 'Pole trapezu $ABCD$ wynosi **$20$** jednostek kwadratowych.'
```

## Metoda prostokąta otaczającego – broń na skośne trójkąty!

Wróćmy teraz do naszej początkowej zagadki: trójkąta o skośnych bokach $A(1, 1)$, $B(6, 2)$ i $C(3, 6)$. Zobacz, jak działa metoda **prostokąta otaczającego**!

```scene
model: matematyka/prostokat-otaczajacy-kratki
title: Prostokąt otaczający trójkąt ABC
caption: 'Ramka minus różowe rogi = pole trójkąta. Kliknij róg, żeby zobaczyć jego rachunek. Wierzchołek C można przeciągać po punktach kratowych.'
height: 480
params: { punkty: '1,1;6,2;3,6', nazwy: ABC, ruchomy: C, xmin: 0, xmax: 7, ymin: 0, ymax: 7 }
controls:
  - { id: etap, label: Etap rachunku, type: slider, min: 0, max: 4, step: 1, value: 0 }
steps:
  - title: Skośny trójkąt
    text: '$A(1, 1)$, $B(6, 2)$, $C(3, 6)$. Żaden bok nie leży na linii kratki.'
    state: { etap: 0, rog: 0 }
  - title: Ramka
    text: 'Najmniejszy prostokąt o bokach wzdłuż kratek: $x$ od $1$ do $6$, $y$ od $1$ do $6$. Wymiary $5 \times 5$.'
    state: { etap: 1, rog: 0 }
  - title: Pole ramki
    text: '$5 \cdot 5 = 25$.'
    state: { etap: 2, rog: 0 }
  - title: Dolny prawy róg
    text: 'Trójkąt prostokątny o przyprostokątnych $5$ i $1$: $P_1 = \frac{5 \cdot 1}{2} = 2{,}5$.'
    state: { etap: 3, rog: 1 }
  - title: Górny prawy róg
    text: 'Przyprostokątne $4$ i $3$: $P_2 = \frac{4 \cdot 3}{2} = 6$.'
    state: { etap: 3, rog: 2 }
  - title: Górny lewy róg
    text: 'Przyprostokątne $5$ i $2$: $P_3 = \frac{5 \cdot 2}{2} = 5$.'
    state: { etap: 3, rog: 3 }
  - title: Odejmujemy rogi
    text: 'Rogi razem: $2{,}5 + 6 + 5 = 13{,}5$. Pole trójkąta: $25 - 13{,}5 = 11{,}5$.'
    state: { etap: 4, rog: 0 }
  - title: Twoja kolej
    text: 'Przeciągnij wierzchołek $C$ w inny punkt kratowy. Ramka i rogi zmienią się same – sprawdź rachunek etap po etapie.'
    state: { etap: 3, rog: 0 }
parts:
  - id: wielokat
    name: Trójkąt ABC
    text: 'Skośny trójkąt, którego pole liczymy.'
  - id: wierzcholki
    name: Wierzchołki
    text: 'Punkty kratowe. Wierzchołek $C$ (w kółku) można przeciągać.'
  - id: ramka
    name: Prostokąt otaczający
    text: 'Najmniejszy prostokąt o bokach równoległych do osi, w którym mieści się cały trójkąt.'
  - id: rogi
    name: Narożne trójkąty
    text: 'Trójkąty prostokątne o przyprostokątnych na liniach kratki. To je odejmujemy od ramki.'
  - id: rachunek
    name: Rachunek
    text: 'Pole ramki minus suma pól rogów.'
```

```steps
title: 'Obliczanie pola skośnego trójkąta ABC metodą prostokąta otaczającego'
steps:
  - icon: '1️⃣'
    title: 'Zamknij trójkąt w najmniejszym prostokącie o bokach wzdłuż osi'
    text: 'Sprawdź najmniejsze i największe współrzędne wierzchołków $A(1, 1), B(6, 2), C(3, 6)$: $x$ zmienia się od $1$ do $6$ (szerokość $6 - 1 = 5$), a $y$ od $1$ do $6$ (wysokość $6 - 1 = 5$). Narożniki prostokąta to $(1, 1), (6, 1), (6, 6), (1, 6)$.'
  - icon: '2️⃣'
    title: 'Oblicz pole całego prostokąta otaczającego'
    text: 'Nasz prostokąt (akurat kwadrat $5 \times 5$) ma pole $P_{\text{prost}} = 5 \cdot 5 = 25$.'
  - icon: '3️⃣'
    title: 'Oblicz pola trzech zbędnych trójkątów prostokątnych w narożnikach'
    text: 'Każdy z trzech rogów ma przyprostokątne leżące dokładnie na kratkach! Dolny prawy ($A$, $(6, 1)$, $B$): $P_1 = \frac{5 \cdot 1}{2} = 2{,}5$. Górny prawy ($B$, $(6, 6)$, $C$): $P_2 = \frac{4 \cdot 3}{2} = 6$. Górny lewy ($A$, $(1, 6)$, $C$): $P_3 = \frac{5 \cdot 2}{2} = 5$.'
  - icon: '4️⃣'
    title: 'Odejmij narożniki od pola prostokąta!'
    text: 'Suma trzech rogów to $2{,}5 + 6 + 5 = 13{,}5$. Zatem dokładne pole naszego trójkąta wynosi $P_{\triangle ABC} = 25 - 13{,}5 = 11{,}5$!'
done: 'Dokładne pole obliczone bez żadnego wzoru z pierwiastkami!'
```

```callout
kind: zapamietaj
title: 'Dlaczego metoda prostokąta otaczającego jest niezawodna?'
text: |-
  Prostokąt otaczający działa dla **każdego** trójkąta i **każdego** czworokąta o wierzchołkach kratowych! Zewnętrzne zbędne kawałki to zawsze trójkąty prostokątne (i czasem małe prostokąciki) o bokach biegnących po kratkach – ich pola liczy się w głowie bez żadnych przybliżeń!
```

## Sprytny podział przekątną – świetny dla czworokątów

Dla niektórych skośnych czworokątów istnieje jeszcze szybsza droga niż prostokąt otaczający: sprawdź, czy jedna z **przekątnych** leży poziomo lub pionowo!

```scene
model: matematyka/laboratorium-pol
title: Romb w ramce 8 × 6
caption: 'Przekątne rombu leżą na osiach układu: e = 8, f = 6 (na rysunku jedna kratka to 1 cm). Przesuń suwak: narożne trójkąty ramki obracają się i przykrywają romb.'
height: 440
params: { figura: romb, e: 8, f: 6 }
controls:
  - { id: ruch, label: Obróć narożniki, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
steps:
  - title: Przekątne na osiach
    text: 'Przekątna pozioma ma długość $4 - (-4) = 8$, pionowa $3 - (-3) = 6$. Są prostopadłe.'
    focus: przekatne
    state: { ruch: 0 }
  - title: Prostokąt otaczający
    text: 'Ramka wokół rombu ma wymiary $8 \times 6$, czyli pole $48$.'
    focus: ramka
    state: { ruch: 0 }
  - title: Cztery rogi
    text: 'Poza rombem zostały cztery jednakowe trójkąty prostokątne.'
    focus: narozniki
    state: { ruch: 0 }
  - title: Rogi przykrywają romb
    text: 'Po obrocie rogi przykrywają romb dokładnie. Rogi i romb mają więc to samo pole.'
    state: { ruch: 100 }
  - title: Połowa ramki
    text: 'Romb to połowa ramki: $P = \frac{8 \cdot 6}{2} = 24$.'
    focus: wzor
    state: { ruch: 100 }
parts:
  - id: przekatne
    name: Przekątne e i f
    text: 'Leżą na osiach układu, więc ich długości czytamy ze współrzędnych: $8$ i $6$.'
  - id: ramka
    name: Ramka 8 × 6
    text: 'Prostokąt otaczający romb.'
  - id: narozniki
    name: Narożne trójkąty
    text: 'Cztery trójkąty poza rombem – razem tyle samo pola, co romb.'
  - id: wzor
    name: Rachunek
    text: '$P = \frac{e \cdot f}{2}$.'
```

```derivation
title: 'Przykład – pole rombu o przekątnych na osiach układu'
intro: 'Obliczmy pole rombu o wierzchołkach $A(0, 3)$, $B(4, 0)$, $C(0, -3)$ i $D(-4, 0)$.'
steps:
  - label: 'Krok 1 – Długość przekątnej poziomej $BD$'
    text: 'Przekątna $BD$ biegnie wzdłuż osi $OX$ od $x = -4$ do $x = 4$.'
    eq: 'e = 4 - (-4) = 8'
    op: 'Obliczamy długość przekątnej pionowej $AC$'
    why: 'Przekątna $AC$ biegnie wzdłuż osi $OY$ od $y = -3$ do $y = 3$.'
  - label: 'Krok 2 – Długość przekątnej pionowej $AC$'
    eq: 'f = 3 - (-3) = 6'
    op: 'Podstawiamy $e = 8$ i $f = 6$ do wzoru na pole rombu $P = \frac{e \cdot f}{2}$'
    why: 'Osie układu są prostopadłe, więc przekątne rombu przecinają się pod kątem prostym.'
  - label: 'Krok 3 – Pole rombu'
    eq: 'P = \frac{8 \cdot 6}{2}'
    op: 'Mnożymy $8 \cdot 6 = 48$ i dzielimy przez $2$'
    why: 'Połowa pola prostokąta otaczającego daje dokładne pole rombu.'
  - eq: 'P = 24'
result: 'Pole rombu $ABCD$ wynosi **$24$** jednostki kwadratowe.'
```

A jeśli czworokąt nie jest rombem, ale ma poziomą przekątną (np. $A(-1, 1)$ i $C(5, 1)$), po prostu rozetnij go wzdłuż tej przekątnej na **dwa trójkąty** (górny i dolny), policz pole każdego z nich ze wzoru $\frac{a \cdot h}{2}$ i dodaj oba wyniki!

## Poćwicz w praktyce

```order
task: 'Ułóż w poprawnej kolejności etapy obliczania pola skośnego trójkąta metodą prostokąta otaczającego.'
items:
  - 'Zaznacz wierzchołki trójkąta w układzie współrzędnych i narysuj jego boki.'
  - 'Wyznacz najmniejszy prostokąt o bokach równoległych do osi zawierający cały trójkąt i oblicz jego pole.'
  - 'Policz pola trzech narożnych trójkątów prostokątnych leżących poza naszym trójkątem.'
  - 'Odejmij sumę pól narożnych trójkątów od pola prostokąta otaczającego.'
```

```reveal
title: 'Zadanie 1 – trójkąt z poziomą podstawą w ujemnych ćwiartkach'
prompt: 'Oblicz pole trójkąta o wierzchołkach $K(-2, -1)$, $L(4, -1)$ oraz $M(1, 5)$.'
hint: 'Zauważ, że punkty $K$ i $L$ mają tę samą drugą współrzędną $y = -1$ – odcinek $KL$ jest więc poziomą podstawą!'
steps:
  - label: 'Krok 1 – Długość poziomej podstawy $KL$'
    text: 'Punkty $K(-2, -1)$ i $L(4, -1)$ leżą na prostej $y = -1$.'
    eq: 'a = 4 - (-2) = 6'
    op: 'Obliczamy wysokość opuszczoną z punktu $M(1, 5)$ na prostą $y = -1$'
    why: 'Wysokość to pionowa odległość między $y = 5$ a $y = -1$.'
  - label: 'Krok 2 – Wysokość trójkąta'
    eq: 'h = 5 - (-1) = 6'
    op: 'Podstawiamy $a = 6$ i $h = 6$ do wzoru na pole trójkąta'
    why: 'Pole trójkąta obliczamy ze wzoru $\frac{a \cdot h}{2}$.'
  - label: 'Krok 3 – Pole trójkąta $KLM$'
    eq: 'P = \frac{6 \cdot 6}{2}'
    op: 'Mnożymy $6 \cdot 6 = 36$ i dzielimy przez $2$'
    why: 'Wyznaczamy szukane pole trójkąta.'
  - eq: 'P = 18'
result: 'Pole trójkąta $KLM$ wynosi **$18$** jednostek kwadratowych.'
```

```reveal
title: 'Zadanie 2 – skośny trójkąt metodą prostokąta otaczającego'
prompt: 'Oblicz pole trójkąta o wierzchołkach $A(0, 0)$, $B(5, 2)$ oraz $C(2, 5)$.'
hint: 'Prostokąt otaczający to kwadrat od $x = 0$ do $x = 5$ i od $y = 0$ do $y = 5$ (pole $25$). Policz pola trzech narożnych trójkątów prostokątnych.'
steps:
  - label: 'Krok 1 – Pole prostokąta otaczającego'
    text: 'Najmniejszy prostokąt ma wierzchołki $(0, 0)$, $(5, 0)$, $(5, 5)$, $(0, 5)$ (kwadrat $5 \times 5$).'
    eq: 'P_{\text{kw}} = 5 \cdot 5 = 25'
    op: 'Obliczamy pole dolnego prawego rogu – wierzchołki $(0, 0)$, $(5, 0)$, $(5, 2)$'
    why: 'Ten trójkąt prostokątny ma przyprostokątne długości $5$ i $2$.'
  - label: 'Krok 2 – Pole dolnego prawego rogu'
    eq: 'P_1 = \frac{5 \cdot 2}{2} = 5'
    op: 'Obliczamy pole górnego prawego rogu – wierzchołki $(5, 2)$, $(5, 5)$, $(2, 5)$'
    why: 'Przyprostokątne wynoszą $5 - 2 = 3$ oraz $5 - 2 = 3$.'
  - label: 'Krok 3 – Pole górnego prawego rogu'
    eq: 'P_2 = \frac{3 \cdot 3}{2} = 4{,}5'
    op: 'Obliczamy pole górnego lewego rogu – wierzchołki $(0, 0)$, $(0, 5)$, $(2, 5)$'
    why: 'Ten trójkąt prostokątny ma przyprostokątne długości $2$ i $5$.'
  - label: 'Krok 4 – Pole górnego lewego rogu'
    eq: 'P_3 = \frac{2 \cdot 5}{2} = 5'
    op: 'Dodajemy pola wszystkich trzech narożnych trójkątów'
    why: 'Poznamy łączne pole kawałków, które musimy odjąć od kwadratu.'
  - label: 'Krok 5 – Suma pól trzech narożników'
    eq: '5 + 4{,}5 + 5 = 14{,}5'
    op: 'Odejmujemy sumę narożników od pola kwadratu ($25$)'
    why: 'Zostaje dokładne pole skośnego trójkąta $ABC$.'
  - label: 'Krok 6 – Pole trójkąta $ABC$'
    eq: 'P_{\triangle ABC} = 25 - 14{,}5 = 10{,}5'
result: 'Pole trójkąta $ABC$ wynosi **$10{,}5$**.'
```

```reveal
title: 'Zadanie 3 – czworokąt rozcięty poziomą przekątną'
prompt: 'Oblicz pole czworokąta $ABCD$ o wierzchołkach $A(-1, 1)$, $B(3, -2)$, $C(5, 1)$ i $D(1, 4)$.'
hint: 'Spójrz na punkty $A(-1, 1)$ i $C(5, 1)$: przekątna $AC$ jest pozioma! Podziel czworokąt na dwa trójkąty $\triangle ACD$ i $\triangle ABC$.'
steps:
  - label: 'Krok 1 – Długość poziomej przekątnej $AC$'
    text: 'Punkty $A(-1, 1)$ i $C(5, 1)$ leżą na prostej $y = 1$.'
    eq: 'a = 5 - (-1) = 6'
    op: 'Obliczamy pole górnego trójkąta $ACD$'
    why: 'Wysokość z punktu $D(1, 4)$ na prostą $y = 1$ wynosi $h_1 = 4 - 1 = 3$.'
  - label: 'Krok 2 – Pole górnego trójkąta $ACD$'
    eq: 'P_1 = \frac{6 \cdot 3}{2} = 9'
    op: 'Obliczamy pole dolnego trójkąta $ABC$'
    why: 'Wysokość z punktu $B(3, -2)$ do prostej $y = 1$ wynosi $h_2 = 1 - (-2) = 3$.'
  - label: 'Krok 3 – Pole dolnego trójkąta $ABC$'
    eq: 'P_2 = \frac{6 \cdot 3}{2} = 9'
    op: 'Dodajemy pola obu trójkątów'
    why: 'Przekątna $AC$ dzieli czworokąt na dwie rozłączne części, więc ich suma to pole całego czworokąta.'
  - label: 'Krok 4 – Łączne pole czworokąta $ABCD$'
    eq: 'P = 9 + 9 = 18'
    note: 'Można też sprawdzić prostokątem otaczającym $6 \times 6 = 36$ minus cztery rogi o polach $6$, $3$, $6$ i $3$: $36 - 18 = 18$!'
result: 'Pole czworokąta $ABCD$ wynosi **$18$**.'
```

## Sprawdź się

```quiz
title: 'Wielokąty w układzie współrzędnych'
questions:
  - question: 'Ile wynosi długość odcinka łączącego punkty $A(-5, 3)$ i $B(2, 3)$?'
    options:
      - text: '$7$'
        correct: true
      - text: '$3$'
        feedback: 'Uwaga na znak minus! Od $-5$ do $0$ jest $5$ jednostek, a od $0$ do $2$ jeszcze $2$ jednostki: $2 - (-5) = 7$.'
      - text: '$-7$'
        feedback: 'Długość odcinka jest zawsze liczbą dodatnią!'
      - text: '$5$'
    explanation: 'Odcinek jest poziomy ($y = 3$), a jego długość wynosi $2 - (-5) = 7$.'
  - question: 'Prostokąt ma wierzchołki $(-1, -2)$, $(4, -2)$, $(4, 1)$ oraz $(-1, 1)$. Ile wynosi jego obwód?'
    options:
      - text: '$16$'
        correct: true
      - text: '$15$'
        feedback: '$15$ to pole tego prostokąta ($5 \cdot 3 = 15$), a pytanie dotyczy obwodu!'
      - text: '$8$'
        feedback: '$8$ to suma tylko dwóch sąsiednich boków ($5 + 3$). Obwód to $2 \cdot 8 = 16$.'
      - text: '$12$'
    explanation: |
      Wyznaczamy długości obu sąsiednich boków prostokąta:

      $$
      a = 4 - (-1) = 5
      $$

      $$
      b = 1 - (-2) = 3
      $$

      Obliczamy obwód prostokąta:

      $$
      \text{Obw} = 2 \cdot (5 + 3) = 16
      $$
  - question: 'Jakie wymiary ma najmniejszy prostokąt otaczający trójkąt o wierzchołkach $A(-2, 0)$, $B(3, 1)$, $C(1, 4)$?'
    options:
      - text: 'szerokość $5$, wysokość $4$'
        correct: true
      - text: 'szerokość $3$, wysokość $4$'
        feedback: 'Najmniejsza współrzędna $x$ to $-2$, a największa to $3$, więc szerokość to $3 - (-2) = 5$!'
      - text: 'szerokość $5$, wysokość $3$'
        feedback: 'Współrzędna $y$ zmienia się od $0$ do $4$, więc wysokość wynosi $4$.'
      - text: 'szerokość $4$, wysokość $5$'
    explanation: 'Współrzędne $x$ leżą w przedziale od $-2$ do $3$ (długość $5$), a współrzędne $y$ od $0$ do $4$ (wysokość $4$).'
  - question: 'Ile wynosi pole skośnego trójkąta $A(0, 0)$, $B(4, 1)$, $C(1, 3)$?'
    options:
      - text: '$5{,}5$'
        correct: true
      - text: '$6$'
        feedback: 'Sprawdź jeszcze raz pola trzech narożnych trójkątów w prostokącie $4 \times 3 = 12$!'
      - text: '$6{,}5$'
        feedback: 'Suma trzech rogów to $2 + 3 + 1{,}5 = 6{,}5$, więc pole trójkąta w środku wynosi $12 - 6{,}5 = 5{,}5$!'
      - text: '$12$'
    explanation: |
      Prostokąt otaczający ma wymiary $4 \times 3$, więc jego pole wynosi:

      $$
      P_{\text{prost}} = 4 \cdot 3 = 12
      $$

      Obliczamy pola trzech narożnych trójkątów prostokątnych:

      $$
      P_1 = \frac{4 \cdot 1}{2} = 2
      $$

      $$
      P_2 = \frac{3 \cdot 2}{2} = 3
      $$

      $$
      P_3 = \frac{1 \cdot 3}{2} = 1{,}5
      $$

      Odejmujemy sumę rogów ($2 + 3 + 1{,}5 = 6{,}5$) od pola prostokąta:

      $$
      P_{\triangle ABC} = 12 - 6{,}5 = 5{,}5
      $$
  - question: 'W układzie współrzędnych narysowano równoległobok $A(1, 2)$, $B(6, 2)$, $C(8, 5)$, $D(3, 5)$. Ile wynosi jego pole?'
    options:
      - text: '$15$'
        correct: true
      - text: '$21$'
        feedback: 'Długość podstawy $AB$ to $6 - 1 = 5$ (nie $7$), a wysokość między $y = 2$ i $y = 5$ wynosi $3$.'
      - text: '$7{,}5$'
        feedback: 'Wzór na pole równoległoboku to $a \cdot h$ (bez dzielenia przez $2$!).'
      - text: '$18$'
    explanation: |
      Podstawa $AB$ jest pozioma ($y = 2$), więc jej długość wynosi:

      $$
      a = 6 - 1 = 5
      $$

      Wysokość między poziomami $y = 2$ i $y = 5$ to:

      $$
      h = 5 - 2 = 3
      $$

      Pole równoległoboku wynosi więc:

      $$
      P = 5 \cdot 3 = 15
      $$
```

## Podsumowanie

- Długość odcinka poziomego w układzie współrzędnych to różnica większej i mniejszej współrzędnej $x$, a pionowego – różnica współrzędnych $y$ (uważaj na odejmowanie liczb ujemnych!).
- Jeśli wielokąt ma poziomy lub pionowy bok (albo przekątną), oblicz jego pole bezpośrednio ze wzorów, odczytując podstawę i wysokość z kratek.
- Aby obliczyć pole dowolnego skośnego trójkąta lub czworokąta, użyj **metody prostokąta otaczającego**: od pola najmniejszego prostokąta odejmij pola zbędnych trójkątów prostokątnych w narożnikach.
- Metoda prostokąta otaczającego daje **dokładny wynik** i działa zawsze, bez używania linijki czy twierdzenia Pitagorasa.
