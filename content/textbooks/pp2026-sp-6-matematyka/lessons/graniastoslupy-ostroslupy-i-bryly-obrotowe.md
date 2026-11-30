---
title: 'Graniastosłupy, ostrosłupy, walec, stożek i kula'
requirements: ["kl4-6.4.18", "kl4-6.4.19"]
minutes: 45
status: szkic
goals:
  - 'rozpoznasz i nazwiesz graniastosłupy, ostrosłupy, prostopadłościan, sześcian, walec, stożek i kulę,'
  - 'wskażesz podstawy, ściany boczne, krawędzie podstawy, krawędzie boczne i wierzchołki wielościanów,'
  - 'wyznaczysz bez wkuwania liczbę wierzchołków, krawędzi i ścian dowolnego graniastosłupa i ostrosłupa,'
  - 'wyjaśnisz, dlaczego walec, stożek i kula należą do brył obrotowych, a nie do wielościanów.'
keywords: [graniastosłup, ostrosłup, prostopadłościan, sześcian, walec, stożek, kula, wierzchołki, krawędzie, ściany]
---

## Świat w trzech wymiarach

Rozejrzyj się teraz po pokoju. Karton z sokiem, kostka do gry, puszka z napojem, piłka, wafelek od lodów, dach wieżyczki zamkowej – niemal każdy przedmiot wokół nas przypomina pewną **bryłę przestrzenną**. W przeciwieństwie do płaskich figur narysowanych na kartce bryły mają trzy wymiary: długość, szerokość i wysokość.

```scene
model: matematyka/rodziny-bryl
title: Siedem brył na stole
caption: Obróć model, włącz „Popchnij” i przełączaj wyróżnienie. Kolory i proporcje brył są umowne.
height: 440
controls:
  - { id: pchnij, label: Popchnij, type: toggle, value: false }
  - id: wyroznij
    label: Wyróżnij
    type: choice
    value: nic
    options:
      - { value: nic, label: nic }
      - { value: rodziny, label: płaskie i zakrzywione }
      - { value: podstawy, label: podstawy }
steps:
  - title: Bryły na stole
    text: Prostopadłościan, sześcian, graniastosłup trójkątny, ostrosłup, walec, stożek i kula. Każdą bryłę można obejść dookoła – ma długość, szerokość i wysokość.
    state: { pchnij: false, wyroznij: nic }
  - title: Popchnij!
    text: Wszystkie bryły dostają lekkie pchnięcie. Cztery tylko się przesuwają. Trzy się toczą – walec, stożek i kula.
    state: { pchnij: true, wyroznij: nic }
  - title: Płaskie ściany i powierzchnie zakrzywione
    text: Niebieskie bryły mają same **płaskie ściany** – to **wielościany**. Żółte mają **powierzchnię zakrzywioną** – to **bryły obrotowe**.
    state: { pchnij: false, wyroznij: rodziny }
  - title: Dwie podstawy czy jedna?
    text: Zielone ściany to **podstawy**. Prostopadłościan, sześcian i graniastosłup trójkątny mają dwie jednakowe podstawy – to **graniastosłupy**. Ostrosłup ma jedną podstawę i czubek.
    state: { pchnij: false, wyroznij: podstawy }
  - title: Trzy rodziny
    text: Wielościany dzielą się na graniastosłupy i ostrosłupy, a trzecią rodziną są bryły obrotowe. Przełącz na „Odkrywaj” i kliknij każdą bryłę.
    state: { pchnij: false, wyroznij: nic }
parts:
  - id: prostopadloscian
    name: Prostopadłościan
    text: Graniastosłup, którego wszystkie sześć ścian to prostokąty. Pudełko zapałek, karton soku.
  - id: szescian
    name: Sześcian
    text: Prostopadłościan o sześciu jednakowych kwadratowych ścianach. Kostka do gry.
  - id: graniastoslup
    name: Graniastosłup trójkątny
    text: Dwie jednakowe, równoległe podstawy (tu trójkąty) i trzy prostokątne ściany boczne.
  - id: ostroslup
    name: Ostrosłup czworokątny
    text: Jedna podstawa (tu kwadrat) i cztery trójkątne ściany boczne, które zbiegają się w czubku.
  - id: walec
    name: Walec
    text: Dwie podstawy w kształcie kół i zakrzywiona powierzchnia boczna. Puszka, bateria.
  - id: stozek
    name: Stożek
    text: Jedna podstawa w kształcie koła, czubek i zakrzywiona powierzchnia boczna. Pachołek, wafelek.
  - id: kula
    name: Kula
    text: Sama zakrzywiona powierzchnia – bez podstaw, krawędzi i wierzchołków. Piłka, globus.
```

Matematycy porządkują podstawowe bryły w trzy przejrzyste rodziny: **graniastosłupy**, **ostrosłupy** oraz **bryły obrotowe**. Zaraz nauczysz się rozpoznawać każdą z nich w ułamku sekundy – i bez żadnego zgadywania policzysz, ile mają ścian, krawędzi i wierzchołków.

## Graniastosłupy i ostrosłupy – czym się różnią?

Obie te rodziny należą do **wielościanów** – czyli brył, których wszystkie ściany są płaskimi wielokątami (nie mają żadnych zaokrągleń).

```callout
kind: definicja
title: Graniastosłup prosty a ostrosłup
text: |-
  - **Graniastosłup prosty** ma **dwie identyczne, równoległe podstawy** (będące wielokątami) oraz **ściany boczne w kształcie prostokątów**, prostopadłe do podstaw.
    * Szczególne przypadki: **prostopadłościan** (wszystkie ściany są prostokątami – każdą parę przeciwległych ścian można uznać za podstawy) oraz **sześcian** (wszystkie $6$ ścian to identyczne kwadraty).
  - **Ostrosłup** ma **tylko jedną podstawę** (wielokąt) oraz jeden wspólny **wierzchołek** ponad podstawą. Wszystkie jego **ściany boczne są trójkątami**, które zbiegają się w tym czubku (jak w egipskich piramidach!).
```

Nazwa każdej z tych brył pochodzi od kształtu jej podstawy:
- jeśli podstawą jest trójkąt, mówimy o graniastosłupie **trójkątnym** lub ostrosłupie **trójkątnym**,
- jeśli podstawą jest pięciokąt – o graniastosłupie **pięciokątnym** lub ostrosłupie **pięciokątnym**,
- jeśli podstawą jest $n$-kąt – o graniastosłupie lub ostrosłupie **$n$-kątnym**.

W każdym wielościanie wskazujemy pięć podstawowych elementów:
1. **Podstawy** (dwie w graniastosłupie, jedna w ostrosłupie).
2. **Ściany boczne** (prostokąty w graniastosłupie prostym, trójkąty w ostrosłupie).
3. **Krawędzie podstawy** (odcinki tworzące brzeg podstawy).
4. **Krawędzie boczne** (łączące obie podstawy graniastosłupa albo biegnące z wierzchołków podstawy do czubka ostrosłupa).
5. **Wierzchołki** (punkty, w których stykają się krawędzie).

## Bez wkuwania! Wzory na wierzchołki, krawędzie i ściany

Czy trzeba uczyć się na pamięć osobnej tabelki dla graniastosłupa siedmiokątnego i ostrosłupa dziesięciokątnego? Absolutnie nie! Wystarczy wyobrazić sobie **$n$-kąt** w podstawie i policzyć części na palcach.

```scene
model: matematyka/graniastoslup-czy-ostroslup
title: Liczymy kompletami
caption: Zmień bryłę i liczbę boków podstawy. Krawędzie podstaw są jasne, krawędzie boczne – limonkowe, wierzchołki – żółte.
height: 460
controls:
  - id: rodzaj
    label: Bryła
    type: choice
    value: graniastoslup
    options:
      - { value: graniastoslup, label: graniastosłup }
      - { value: ostroslup, label: ostrosłup }
  - { id: n, label: Boki podstawy, type: slider, min: 3, max: 6, step: 1, value: 4 }
  - { id: euler, label: 'Sprawdź W + Ś − K', type: toggle, value: false }
steps:
  - title: Ściany graniastosłupa
    text: 'Graniastosłup czworokątny. Ściany liczymy kompletami: $2$ błękitne podstawy i $4$ fioletowe ściany boczne – razem $6$.'
    state: { rodzaj: graniastoslup, n: 4, licz: sciany, euler: false, rozloz: 0 }
  - title: Krawędzie – trzy komplety
    text: '$4$ krawędzie w dolnej podstawie, $4$ w górnej i $4$ limonkowe krawędzie boczne („słupki”) – razem $12$.'
    state: { rodzaj: graniastoslup, n: 4, licz: krawedzie, euler: false }
  - title: Wierzchołki – dwa komplety
    text: '$4$ wierzchołki na dole i $4$ na górze – razem $8$.'
    state: { rodzaj: graniastoslup, n: 4, licz: wierzcholki, euler: false }
  - title: Inna podstawa – te same komplety
    text: 'Przy trójkącie w podstawie każdy komplet ma po $3$ elementy: ściany $2 + 3$, krawędzie $3 + 3 + 3$, wierzchołki $3 + 3$. Dla $n$-kąta: $n + 2$, $3n$ i $2n$.'
    state: { rodzaj: graniastoslup, n: 3, licz: brak, euler: false }
  - title: Ostrosłup – jedna podstawa i czubek
    text: 'Ostrosłup czworokątny: $4$ krawędzie podstawy i $4$ limonkowe krawędzie boczne biegnące do czubka – razem $8$. Ścian jest $1 + 4 = 5$, wierzchołków $4 + 1 = 5$.'
    state: { rodzaj: ostroslup, n: 4, licz: krawedzie, euler: false }
  - title: Liczba Eulera
    text: 'Ostrosłup pięciokątny: $W + S - K = 6 + 6 - 10 = 2$. Zmień bryłę albo podstawę – wynik się nie zmieni.'
    state: { rodzaj: ostroslup, n: 5, licz: brak, euler: true }
  - title: Twoja kolej
    text: Ustaw suwakiem podstawę i bryłę, policz elementy kompletami w myślach, a potem porównaj z licznikiem.
    state: { rodzaj: graniastoslup, n: 6, licz: brak, euler: false }
parts:
  - id: podstawy
    name: Podstawy
    text: 'Błękitne wielokąty: dwie jednakowe w graniastosłupie, jedna w ostrosłupie. Od nich bryła bierze nazwę.'
  - id: sciany-boczne
    name: Ściany boczne
    text: 'Fioletowe: prostokąty w graniastosłupie prostym, trójkąty w ostrosłupie. Zawsze jest ich $n$ – po jednej przy każdym boku podstawy.'
  - id: krawedzie
    name: Krawędzie
    text: 'Jasne krawędzie podstaw i limonkowe krawędzie boczne. W graniastosłupie trzy komplety po $n$, w ostrosłupie dwa.'
  - id: wierzcholki
    name: Wierzchołki
    text: 'Żółte kulki. Graniastosłup: $n$ na dole i $n$ na górze. Ostrosłup: $n$ w podstawie i jeden czubek.'
```

**Graniastosłup o $n$-kącie w podstawie:**
- **Wierzchołki ($W$):** $n$ w dolnej podstawie i $n$ w górnej podstawie, razem **$2n$**.
- **Krawędzie ($K$):** $n$ w dolnej podstawie, $n$ w górnej i $n$ krawędzi bocznych („słupków”), razem **$3n$**.
- **Ściany ($S$):** $n$ ścian bocznych (po jednej przy każdym boku podstawy) oraz $2$ podstawy, razem **$n + 2$**.

**Ostrosłup o $n$-kącie w podstawie:**
- **Wierzchołki ($W$):** $n$ w podstawie i $1$ wspólny czubek u góry, razem **$n + 1$**.
- **Krawędzie ($K$):** $n$ krawędzi podstawy i $n$ krawędzi bocznych biegnących do czubka, razem **$2n$**.
- **Ściany ($S$):** $n$ ścian bocznych (trójkątów) i $1$ podstawa, razem **$n + 1$**.

Sprawdźmy te zasady w tabeli dla najpopularniejszych wielokątów w podstawie!

| Podstawa ($n$-kąt) | Graniastosłup: $W$ | Graniastosłup: $K$ | Graniastosłup: $S$ | Ostrosłup: $W$ | Ostrosłup: $K$ | Ostrosłup: $S$ |
|---|---:|---:|---:|---:|---:|---:|
| Trójkąt ($n = 3$) | $6$ | $9$ | $5$ | $4$ | $6$ | $4$ |
| Czworokąt ($n = 4$) | $8$ | $12$ | $6$ | $5$ | $8$ | $5$ |
| Pięciokąt ($n = 5$) | $10$ | $15$ | $7$ | $6$ | $10$ | $6$ |
| Sześciokąt ($n = 6$) | $12$ | $18$ | $8$ | $7$ | $12$ | $7$ |
| Dowolny $n$-kąt | $2n$ | $3n$ | $n + 2$ | $n + 1$ | $2n$ | $n + 1$ |

```callout
kind: ciekawostka
title: Tajemnicza liczba 2 – twierdzenie Eulera
text: |-
  Wybierz dowolną bryłę z powyższej tabeli i policz wyrażenie: **wierzchołki plus ściany minus krawędzie** ($W + S - K$).
  - Sześcian: $8 + 6 - 12 = 2$.
  - Graniastosłup sześciokątny: $12 + 8 - 18 = 2$.
  - Ostrosłup pięciokątny: $6 + 6 - 10 = 2$.

  Zawsze wychodzi dokładnie **$2$**! To słynne twierdzenie Leonharda Eulera działa dla każdego wielościanu wypukłego i świetnie nadaje się do błyskawicznego sprawdzania swoich obliczeń!
```

## Bryły obrotowe – walec, stożek i kula

Co z puszką, rożkiem lodowym i piłką? One mają **powierzchnie zakrzywione**, dlatego nie są wielościanami. Nazywamy je **bryłami obrotowymi**, ponieważ każdą z nich można „wyrzeźbić”, zakręcając płaską figurę wokół pewnej osi (trochę jak glinę na kole garncarskim).

```scene
model: matematyka/bryly-obrotowe
title: Figura na patyczku
caption: Obracaj figurę suwakiem albo włącz kręcenie. Błękitne koła to podstawy, fioletowa jest powierzchnia boczna.
height: 440
controls:
  - id: figura
    label: Figura
    type: choice
    value: prostokat
    options:
      - { value: prostokat, label: prostokąt }
      - { value: trojkat, label: trójkąt prostokątny }
      - { value: polkole, label: półkole }
  - { id: kat, label: Kąt obrotu, type: slider, min: 0, max: 360, step: 5, value: 0, unit: "°" }
  - { id: krec, label: Kręć, type: toggle, value: false }
steps:
  - title: Prostokąt na patyczku
    text: Żółty prostokąt jest przyklejony jednym bokiem do patyczka. Patyczek to **oś obrotu**.
    state: { figura: prostokat, kat: 0, krec: false }
  - title: Ćwierć obrotu
    text: Obracamy prostokąt o 90°. Jego boki zostawiają w powietrzu ślad.
    state: { figura: prostokat, kat: 90, krec: false }
  - title: Pełny obrót – walec
    text: Po pełnym obrocie ślad zamyka się w **walec**. Dwa boki prostopadłe do osi zakreśliły koła – podstawy. Bok naprzeciw osi zakreślił zakrzywioną powierzchnię boczną.
    state: { figura: prostokat, kat: 360, krec: false }
  - title: Trójkąt prostokątny
    text: Teraz trójkąt prostokątny przyklejony przyprostokątną do patyczka. Co zakreśli jego najdłuższy bok?
    state: { figura: trojkat, kat: 120, krec: false }
  - title: Stożek
    text: Powstaje **stożek** – jedna kołowa podstawa, czubek na osi i zakrzywiona powierzchnia boczna.
    state: { figura: trojkat, kat: 360, krec: false }
  - title: Półkole – kula
    text: Półkole obracane wokół średnicy zakreśla **kulę**. Nie ma podstaw, krawędzi ani wierzchołków – cała jej powierzchnia jest zakrzywiona.
    state: { figura: polkole, kat: 360, krec: false }
  - title: Twoja kolej
    text: Włącz kręcenie i zmieniaj figurę. Tak wygląda tekturowa chorągiewka szybko kręcona w palcach.
    state: { figura: prostokat, kat: 0, krec: true }
parts:
  - id: os
    name: Oś obrotu
    text: Prosta, wokół której obraca się figura. Punkty leżące na osi nie ruszają się z miejsca.
  - id: figura
    name: Obracana figura
    text: Prostokąt, trójkąt prostokątny albo półkole – płaski „rodzic” bryły obrotowej.
  - id: podstawa
    name: Podstawa
    text: Koło zakreślone przez bok prostopadły do osi. Walec ma dwie podstawy, stożek jedną, kula – żadnej.
  - id: powierzchnia-boczna
    name: Powierzchnia boczna
    text: Zakrzywiona powierzchnia zakreślona przez bok, który nie leży na osi. Dlatego walec i stożek nie są wielościanami.
```

```steps
title: Trzy bryły obrotowe i ich płascy „rodzice”
steps:
  - icon: '🥫'
    title: 'Walec – zakręcony prostokąt'
    text: 'Gdy obrócisz prostokąt wokół jednego z jego boków, powstaje **walec**. Ma **dwie** równoległe, identyczne podstawy w kształcie **kół** oraz zakrzywioną powierzchnię boczną. Przykłady: puszka, bateria, rolka ręcznika papierowego.'
  - icon: '🍦'
    title: 'Stożek – zakręcony trójkąt prostokątny'
    text: 'Gdy obrócisz trójkąt prostokątny wokół jednej z jego przyprostokątnych, powstaje **stożek**. Ma **jedną** podstawę w kształcie **koła**, jeden czubek (wierzchołek) i zakrzywioną powierzchnię boczną. Przykłady: pachołek drogowy, czapeczka urodzinowa, wafelek.'
  - icon: '⚽'
    title: 'Kula – zakręcone półkole (lub koło)'
    text: 'Gdy obrócisz koło wokół jego średnicy, powstaje **kula**. Nie ma żadnych wierzchołków, krawędzi ani płaskich ścian. Każdy punkt jej zewnętrznej powłoki (zwanej **sferą**) leży w tej samej odległości (promieniu) od środka kuli. Przykłady: globus, piłka, pomarańcza.'
done: Rozróżniam wszystkie trzy bryły obrotowe!
```

```callout
kind: uwaga
title: Walec to NIE graniastosłup, a stożek to NIE ostrosłup!
text: |-
  Mimo że walec ma dwie równoległe podstawy (jak graniastosłup), a stożek jedną podstawę i czubek (jak ostrosłup), ich podstawy są **kołami**, a nie wielokątami. Dlatego walec i stożek należą do **brył obrotowych**, a nie do wielościanów!
```

## Poćwicz w praktyce

```match
title: Połącz codzienny przedmiot z odpowiednią bryłą geometryczną
pairs:
  - { left: 'Pudełko zapałek', right: 'Prostopadłościan (graniastosłup czworokątny)' }
  - { left: 'Egipska piramida Cheopsa', right: 'Ostrosłup czworokątny' }
  - { left: 'Ołówek o sześciokątnym przekroju (przed zaostrzeniem)', right: 'Graniastosłup sześciokątny' }
  - { left: 'Puszka z napojem', right: 'Walec' }
  - { left: 'Pachołek drogowy', right: 'Stożek' }
  - { left: 'Piłka tenisowa', right: 'Kula' }
```

```reveal
title: Zadanie 1 – zagadka graniastosłupa o 21 krawędziach
prompt: 'Pewien graniastosłup ma dokładnie $21$ krawędzi. Jaki wielokąt jest jego podstawą? Ile wierzchołków i ile ścian ma ta bryła?'
hint: 'W graniastosłupie o $n$-kącie w podstawie liczba krawędzi to $3n$.'
steps:
  - label: 'Krok 1 – Wyznaczenie liczby boków podstawy (n)'
    text: 'Liczba krawędzi graniastosłupa to $3n$:'
    eq: '3n = 21'
    op: 'Dzielimy obie strony przez $3$'
    why: 'W graniastosłupie mamy trzy równe komplety po $n$ krawędzi (dół, góra i krawędzie boczne).'
  - eq: 'n = 21 : 3 = 7'
    note: 'Podstawą tego graniastosłupa jest **siedmiokąt**.'
    op: 'Obliczamy liczbę wierzchołków ze wzoru $W = 2n$'
    why: 'Graniastosłup ma po $n$ wierzchołków w dolnej i w górnej podstawie.'
  - label: 'Krok 2 – Liczba wierzchołków'
    eq: 'W = 2 \cdot 7 = 14'
    op: 'Obliczamy liczbę wszystkich ścian ze wzoru $S = n + 2$'
    why: 'Dodajemy $7$ ścian bocznych oraz $2$ podstawy.'
  - label: 'Krok 3 – Liczba ścian'
    eq: 'S = 7 + 2 = 9'
    op: 'Sprawdzamy obliczenia twierdzeniem Eulera ($W + S - K$)'
    why: 'Dla każdego wielościanu wypukłego wynik musi być równy $2$.'
  - label: 'Krok 4 – Szybka kontrola Eulera'
    eq: '14 + 9 - 21 = 2'
result: 'Podstawą jest **siedmiokąt**, a graniastosłup ma **$14$ wierzchołków** i **$9$ ścian**.'
```

```reveal
title: Zadanie 2 – zagadka ostrosłupa o 10 ścianach
prompt: 'Pewien ostrosłup ma łącznie $10$ ścian (wraz z podstawą). Jaki wielokąt stanowi jego podstawę oraz ile wierzchołków i krawędzi ma ten ostrosłup?'
hint: 'W ostrosłupie o $n$-kącie w podstawie liczba wszystkich ścian to $n + 1$ ($n$ ścian bocznych + $1$ podstawa).'
steps:
  - label: 'Krok 1 – Wyznaczenie liczby boków podstawy (n)'
    text: 'Ostrosłup ma $n$ ścian bocznych i $1$ podstawę:'
    eq: 'n + 1 = 10'
    op: 'Odejmujemy $1$ od obu stron'
    why: 'Odejmujemy podstawę, żeby została sama liczba ścian bocznych, równa liczbie boków podstawy.'
  - eq: 'n = 9'
    note: 'Podstawą ostrosłupa jest **dziewięciokąt**.'
    op: 'Obliczamy liczbę wierzchołków ze wzoru $W = n + 1$'
    why: 'Mamy $9$ wierzchołków w podstawie oraz $1$ wspólny czubek u góry.'
  - label: 'Krok 2 – Liczba wierzchołków'
    eq: 'W = 9 + 1 = 10'
    op: 'Obliczamy liczbę krawędzi ze wzoru $K = 2n$'
    why: 'Ostrosłup ma $9$ krawędzi podstawy oraz $9$ krawędzi bocznych biegnących do czubka.'
  - label: 'Krok 3 – Liczba krawędzi'
    eq: 'K = 2 \cdot 9 = 18'
    op: 'Sprawdzamy obliczenia twierdzeniem Eulera ($W + S - K$)'
    why: 'Upewniamy się, że wynik wynosi dokładnie $2$.'
  - label: 'Krok 4 – Kontrola Eulera'
    eq: '10 + 10 - 18 = 2'
result: 'Podstawą ostrosłupa jest **dziewięciokąt**; bryła ma **$10$ wierzchołków** i **$18$ krawędzi**.'
```

```reveal
title: Zadanie 3 – szkielet prostopadłościanu z drutu
prompt: 'Z drutu trzeba złożyć szkielet graniastosłupa prostego o podstawie kwadratu o boku $6\ \text{cm}$ i wysokości $10\ \text{cm}$. Ile centymetrów drutu potrzeba na wszystkie krawędzie?'
hint: 'Policz osobno krawędzie obu podstaw oraz krawędzie boczne.'
steps:
  - label: 'Krok 1 – Krawędzie obu kwadratowych podstaw'
    text: 'W dolnej i górnej podstawie jest razem $4 + 4 = 8$ krawędzi po $6\ \text{cm}$:'
    eq: '8 \cdot 6\ \text{cm} = 48\ \text{cm}'
    op: 'Liczymy łączną długość $4$ krawędzi bocznych'
    why: 'Każda z czterech krawędzi bocznych ma długość równą wysokości graniastosłupa ($10\ \text{cm}$).'
  - label: 'Krok 2 – Krawędzie boczne'
    eq: '4 \cdot 10\ \text{cm} = 40\ \text{cm}'
    op: 'Dodajemy długości krawędzi podstaw i krawędzi bocznych'
    why: 'Łączymy oba komplety krawędzi, żeby poznać całkowitą długość potrzebnego drutu.'
  - label: 'Krok 3 – Łączna długość drutu'
    eq: '48\ \text{cm} + 40\ \text{cm} = 88\ \text{cm}'
result: 'Na cały szkielet graniastosłupa potrzeba dokładnie **$88\ \text{cm}$** drutu.'
```

## Sprawdź się

```quiz
title: Rozpoznawanie brył i zliczanie ich elementów
questions:
  - question: 'Ile wszystkich krawędzi ma graniastosłup pięciokątny?'
    options:
      - text: '$15$'
        correct: true
      - text: '$10$'
        feedback: '$10$ to liczba wierzchołków graniastosłupa pięciokątnego (lub liczba krawędzi ostrosłupa pięciokątnego). W graniastosłupie jest $5$ krawędzi na dole, $5$ u góry i $5$ bocznych!'
      - text: '$7$'
        feedback: '$7$ to liczba ścian graniastosłupa pięciokątnego.'
      - text: '$12$'
    explanation: |
      W graniastosłupie o $n$-kącie w podstawie liczba krawędzi to $3n$. Dla $n = 5$:

      $$
      K = 3 \cdot 5 = 15
      $$
  - question: 'Ile wierzchołków i ile wszystkich ścian ma ostrosłup sześciokątny?'
    options:
      - text: '$7$ wierzchołków i $7$ ścian'
        correct: true
      - text: '$12$ wierzchołków i $8$ ścian'
        feedback: 'To wartości dla graniastosłupa sześciokątnego! Ostrosłup ma tylko jedną podstawę i jeden czubek.'
      - text: '$6$ wierzchołków i $6$ ścian'
        feedback: 'Nie zapominaj o wierzchołku głównym u góry oraz o podstawie!'
      - text: '$7$ wierzchołków i $6$ ścian'
    explanation: |
      W ostrosłupie $n$-kątnym mamy $W = n + 1$ oraz $S = n + 1$. Dla $n = 6$:

      $$
      W = 6 + 1 = 7
      $$

      $$
      S = 6 + 1 = 7
      $$

      Ostrosłup sześciokątny ma $7$ wierzchołków i $7$ ścian.
  - question: 'Jaka bryła powstanie przez obrót trójkąta prostokątnego wokół jednej z jego przyprostokątnych?'
    options:
      - text: 'Stożek'
        correct: true
      - text: 'Walec'
        feedback: 'Walec powstaje przez obrót prostokąta wokół jednego z boków.'
      - text: 'Ostrosłup trójkątny'
        feedback: 'Obrót wokół osi tworzy zakrzywioną powierzchnię boczną i kołową podstawę, nie wielościan.'
      - text: 'Kula'
        feedback: 'Kula powstaje przez obrót koła (lub półkola) wokół średnicy.'
    explanation: 'Obrót trójkąta prostokątnego wokół przyprostokątnej zakreśla koło w podstawie i czubek u góry – powstaje stożek.'
  - question: 'Pewien ostrosłup ma dokładnie $16$ krawędzi. Jaki wielokąt jest jego podstawą?'
    options:
      - text: 'Ośmiokąt'
        correct: true
      - text: 'Szesnastokąt'
        feedback: 'Połowa krawędzi leży w podstawie, a połowa biegnie do wierzchołka u góry ($K = 2n$).'
      - text: 'Siedmiokąt'
      - text: 'Dziewięciokąt'
    explanation: |
      W ostrosłupie liczba krawędzi wynosi $K = 2n$. Skoro $K = 16$:

      $$
      2n = 16
      $$

      $$
      n = 16 : 2 = 8
      $$

      Podstawą tego ostrosłupa jest ośmiokąt.
  - question: 'Które zdanie jest prawdziwe dla KAŻDEGO graniastosłupa prostego?'
    options:
      - text: 'Ma dwie równoległe, identyczne podstawy i ściany boczne będące prostokątami'
        correct: true
      - text: 'Wszystkie jego ściany są prostokątami'
        feedback: 'To prawda tylko dla prostopadłościanu! W graniastosłupie trójkątnym lub pięciokątnym podstawy nie są prostokątami.'
      - text: 'Jego podstawy mogą być kołami'
        feedback: 'Bryła o kołowych podstawach to walec, a nie graniastosłup.'
      - text: 'Liczba jego ścian bocznych jest równa liczbie wierzchołków'
        feedback: 'Graniastosłup ma $n$ ścian bocznych, ale aż $2n$ wierzchołków.'
    explanation: 'Cechą rozpoznawczą graniastosłupa prostego są dwie równoległe, przystające podstawy wielokątne i prostokątne ściany boczne.'
```

## Podsumowanie

- **Graniastosłup prosty** ma dwie identyczne, równoległe podstawy (wielokąty) i prostokątne ściany boczne. Dla $n$-kąta w podstawie ma **$2n$ wierzchołków**, **$3n$ krawędzi** i **$n + 2$ ścian**.
- **Ostrosłup** ma jedną podstawę (wielokąt), wspólny czubek i trójkątne ściany boczne. Dla $n$-kąta w podstawie ma **$n + 1$ wierzchołków**, **$2n$ krawędzi** i **$n + 1$ ścian**.
- Szczególne wielościany to **prostopadłościan** (wszystkie ściany to prostokąty) i **sześcian** (wszystkie $6$ ścian to kwadraty).
- **Walec**, **stożek** i **kula** to **bryły obrotowe** o zakrzywionych powierzchniach – nie są wielościanami.
