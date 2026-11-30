---
title: "Graniastosłupy, ostrosłupy i bryły obrotowe"
requirements: ["kl4-6.4.18", "kl4-6.4.19", "kl4-6.4.20"]
minutes: 45
status: szkic
goals:
  - odróżnisz graniastosłup prosty, ostrosłup oraz bryły obrotowe (walec, stożek, kulę),
  - wskażesz i policzysz podstawy, ściany boczne, krawędzie oraz wierzchołki graniastosłupów i ostrosłupów,
  - rozpoznasz i zaprojektujesz siatkę graniastosłupa prostego oraz ostrosłupa prawidłowego trójkątnego i czworokątnego.
keywords: [graniastosłup prosty, ostrosłup, bryły obrotowe, walec, stożek, kula, podstawa, ściana boczna, wierzchołek, krawędź, siatka bryły]
---

## Makieta miasteczka na lekcję techniki

Filip i Pola budują z kartonu makietę nowoczesnego miasteczka. Na tekturowej płycie stanęły już: wysoki blok mieszkalny, spiczasty namiot w parku, zabytkowa wieża z piramidalnym dachem, okrągły silos na zboże, stożkowy daszek nad karuzelą i szklana kopuła obserwatorium.

Każda budowla na makiecie jest **bryłą** (figurą przestrzenną). Z klasy IV znasz już prostopadłościan i sześcian, ale świat brył jest znacznie bogatszy. Dziś przyjrzymy się uważnie trzem wielkim rodzinom: **graniastosłupom**, **ostrosłupom** oraz **bryłom obrotowym**, a potem nauczysz się rozkładać je na płaskie siatki!

## Graniastosłupy proste i ostrosłupy – czym się różnią?

Wszystkie wielościany, które budują Filip i Pola z płaskich kartonowych ścian, należą do jednej z dwóch rodzin. Nazwa każdej z nich od razu zdradza jej kształt.

```scene
model: matematyka/graniastoslup-czy-ostroslup
title: Graniastosłup czy ostrosłup?
caption: Zmieniaj kształt podstawy i rodzaj bryły. Podstawy są błękitne, ściany boczne fioletowe.
height: 460
params: { liczniki: false }
controls:
  - id: rodzaj
    label: Bryła
    type: choice
    value: graniastoslup
    options:
      - { value: graniastoslup, label: graniastosłup }
      - { value: ostroslup, label: ostrosłup }
  - { id: n, label: Boki podstawy, type: slider, min: 3, max: 8, step: 1, value: 4 }
steps:
  - title: Blok mieszkalny
    text: 'Blok z makiety to **graniastosłup prosty**. Ma **dwie jednakowe podstawy** – na dole i na górze – a jego ściany boczne są **prostokątami**.'
    state: { rodzaj: graniastoslup, n: 4 }
  - title: Dwie podstawy
    text: 'Podstawy leżą naprzeciw siebie i są równoległe. Tutaj to czworokąty, więc bryła nazywa się **graniastosłup czworokątny**. Prostopadłościan i sześcian też do tej rodziny należą.'
    focus: podstawy
    camera: [3.4, 5.6, 8.4]
    target: [0, 0.9, 0.9]
    state: { rodzaj: graniastoslup, n: 4 }
  - title: Inna podstawa, inna nazwa
    text: 'Zmieniamy podstawę na sześciokąt. Powstaje **graniastosłup sześciokątny** – jak niezastrugany ołówek. Ścian bocznych jest tyle, ile boków ma podstawa.'
    state: { rodzaj: graniastoslup, n: 6 }
  - title: Wieża z dachem – ostrosłup
    text: 'Zamieniamy bryłę na **ostrosłup**. Ma on tylko **jedną podstawę**, a jego ściany boczne są **trójkątami**, które spotykają się w jednym punkcie – czubku.'
    state: { rodzaj: ostroslup, n: 6 }
  - title: Namiot
    text: 'Podstawa to czworokąt – mamy **ostrosłup czworokątny**. Policz trójkąty: jest ich tyle, ile boków ma podstawa.'
    focus: sciany-boczne
    camera: [3.4, 5.6, 8.4]
    target: [0, 0.9, 0.9]
    state: { rodzaj: ostroslup, n: 4 }
  - title: Twoja kolej
    text: 'Ustaw trójkąt w podstawie i przełączaj rodzaj bryły. Która z nich ma same trójkątne ściany?'
    state: { rodzaj: graniastoslup, n: 3 }
parts:
  - id: podstawy
    name: Podstawy
    text: 'Graniastosłup ma **dwie** jednakowe, równoległe podstawy. Ostrosłup ma **jedną**. Od kształtu podstawy bryła bierze nazwę.'
  - id: sciany-boczne
    name: Ściany boczne
    text: 'W graniastosłupie prostym są **prostokątami**, w ostrosłupie – **trójkątami**. Jest ich tyle, ile boków ma podstawa.'
  - id: krawedzie
    name: Krawędzie
    text: 'Odcinki, w których stykają się dwie ściany. Jasne to krawędzie podstaw, limonkowe – krawędzie boczne.'
  - id: wierzcholki
    name: Wierzchołki
    text: 'Punkty, w których spotykają się krawędzie. W ostrosłupie jeden z nich jest szczególny – to czubek.'
```

```callout
kind: definicja
title: Graniastosłup prosty i ostrosłup
text: '**Graniastosłup prosty** ma **dwie jednakowe, równoległe podstawy** będące wielokątami, a jego **ściany boczne są prostokątami** prostopadłymi do podstaw. **Ostrosłup** ma tylko **jedną podstawę** (wielokąt), a wszystkie jego **ściany boczne są trójkątami**, które spotykają się w jednym wspólnym wierzchołku (czubku).'
```

Nazwa konkretnego graniastosłupa albo ostrosłupa zależy zawsze od **kształtu jego podstawy**:
- podstawa to trójkąt – mówimy: **graniastosłup trójkątny** albo **ostrosłup trójkątny**,
- podstawa to czworokąt (np. kwadrat lub prostokąt) – **graniastosłup czworokątny** albo **ostrosłup czworokątny**,
- podstawa to pięciokąt – **graniastosłup pięciokątny** albo **ostrosłup pięciokątny**,
- podstawa to sześciokąt – **graniastosłup sześciokątny** albo **ostrosłup sześciokątny**.

```callout
kind: wskazowka
title: 'Co oznacza słowo „prawidłowy” przy ostrosłupie?'
text: 'Jeśli w podstawie ostrosłupa leży **wielokąt foremny** (wszystkie boki i kąty są równe – na przykład kwadrat albo trójkąt równoboczny), a czubek wisi dokładnie nad środkiem tej podstawy, nazywamy taki ostrosłup **prawidłowym**. Wtedy wszystkie jego ściany boczne są jednakowymi trójkątami równoramiennymi!'
```

Zauważ, że dobrze znany **prostopadłościan** i **sześcian** to po prostu graniastosłupy proste czworokątne! W graniastosłupie prostym nie musi stać podstawa na dole: trójkątne pudełko czekolady leży na prostokątnej ścianie bocznej, ale jego podstawami wciąż są dwa jednakowe trójkąty po bokach.

## Jak policzyć ściany, krawędzie i wierzchołki bez wkuwania wzorów?

Nie trzeba uczyć się na pamięć żadnej tabelki! Wystarczy w wyobraźni spojrzeć na **podstawę** bryły. Załóżmy, że podstawa ma $n$ boków (na przykład sześciokąt ma $n = 6$ boków).

```scene
model: matematyka/graniastoslup-czy-ostroslup
title: Liczymy ściany, krawędzie i wierzchołki
caption: Liczniki pod bryłą zmieniają się razem z podstawą. Krawędzie boczne są limonkowe, wierzchołki żółte.
height: 480
controls:
  - id: rodzaj
    label: Bryła
    type: choice
    value: graniastoslup
    options:
      - { value: graniastoslup, label: graniastosłup }
      - { value: ostroslup, label: ostrosłup }
  - { id: n, label: Boki podstawy, type: slider, min: 3, max: 8, step: 1, value: 6 }
steps:
  - title: Ściany graniastosłupa
    text: 'Podstawa ma 6 boków. Nad każdym bokiem stoi jedna ściana boczna, do tego **2 podstawy**: razem 2 + 6 = **8 ścian**.'
    state: { rodzaj: graniastoslup, n: 6, licz: sciany, euler: false }
  - title: Trzy komplety krawędzi
    text: '6 krawędzi w dolnej podstawie, 6 w górnej i 6 limonkowych krawędzi bocznych: 6 + 6 + 6 = **18 krawędzi**, czyli 3 · 6.'
    focus: krawedzie
    camera: [3.4, 5.6, 8.4]
    target: [0, 0.9, 0.9]
    state: { rodzaj: graniastoslup, n: 6, licz: krawedzie, euler: false }
  - title: Wierzchołki na dole i na górze
    text: '6 wierzchołków na dole i 6 na górze: 6 + 6 = **12 wierzchołków**, czyli 2 · 6.'
    focus: wierzcholki
    camera: [3.4, 5.6, 8.4]
    target: [0, 0.9, 0.9]
    state: { rodzaj: graniastoslup, n: 6, licz: wierzcholki, euler: false }
  - title: Ten sam sześciokąt, ale ostrosłup
    text: 'Teraz podstawa jest **jedna**, a ścian bocznych nadal 6: razem 1 + 6 = **7 ścian**.'
    state: { rodzaj: ostroslup, n: 6, licz: sciany, euler: false }
  - title: Dwa komplety krawędzi
    text: '6 krawędzi podstawy i 6 krawędzi bocznych biegnących do czubka: 6 + 6 = **12 krawędzi**, czyli 2 · 6.'
    focus: krawedzie
    camera: [3.4, 5.6, 8.4]
    target: [0, 0.9, 0.9]
    state: { rodzaj: ostroslup, n: 6, licz: krawedzie, euler: false }
  - title: Podstawa i czubek
    text: '6 wierzchołków podstawy i 1 czubek: 6 + 1 = **7 wierzchołków**.'
    focus: wierzcholki
    camera: [3.4, 5.6, 8.4]
    target: [0, 0.9, 0.9]
    state: { rodzaj: ostroslup, n: 6, licz: wierzcholki, euler: false }
  - title: Sprawdzian Eulera
    text: 'Dodaj wierzchołki i ściany, odejmij krawędzie. Zmieniaj podstawę i rodzaj bryły – wynik zawsze wynosi **2**. Tak sprawdzisz, czy dobrze policzono.'
    state: { rodzaj: graniastoslup, n: 5, licz: brak, euler: true }
parts:
  - id: podstawy
    name: Podstawy
    text: 'W graniastosłupie dwie, w ostrosłupie jedna.'
  - id: sciany-boczne
    name: Ściany boczne
    text: 'Tyle, ile boków ma podstawa.'
  - id: krawedzie
    name: Krawędzie
    text: 'Graniastosłup: trzy komplety po tyle, ile boków ma podstawa. Ostrosłup: dwa komplety.'
  - id: wierzcholki
    name: Wierzchołki
    text: 'Graniastosłup: po jednym komplecie na dole i na górze. Ostrosłup: wierzchołki podstawy i jeden czubek.'
```

```steps
title: Liczenie elementów bryły z wyobraźni
steps:
  - icon: 🧱
    title: 'Ściany, krawędzie i wierzchołki graniastosłupa'
    text: 'Graniastosłup o podstawie $n$-kąta ma **2 podstawy** i po jednej ścianie bocznej nad każdym bokiem podstawy, czyli razem **$n + 2$ ścian**. Krawędzie tworzą trzy równe komplety: $n$ w dolnej podstawie, $n$ w górnej podstawie i $n$ pionowych krawędzi bocznych – razem **$3 \cdot n$ krawędzi**. Wierzchołki leżą na dole ($n$) i na górze ($n$) – razem **$2 \cdot n$ wierzchołków**.'
  - icon: 🔺
    title: 'Ściany, krawędzie i wierzchołki ostrosłupa'
    text: 'Ostrosłup o podstawie $n$-kąta ma **1 podstawę** i $n$ trójkątnych ścian bocznych – razem **$n + 1$ ścian**. Krawędzie dzielą się na dwa równe komplety: $n$ krawędzi podstawy i $n$ krawędzi bocznych biegnących do czubka – razem **$2 \cdot n$ krawędzi**. Wierzchołki to $n$ rogów podstawy plus $1$ wspólny czubek – razem **$n + 1$ wierzchołków**.'
  - icon: 🔍
    title: 'Sprawdź to na przykładzie sześciokąta ($n = 6$)'
    text: 'Graniastosłup sześciokątny (jak ołówek bez zastruganej końcówki): $6 + 2 = 8$ ścian, $3 \cdot 6 = 18$ krawędzi, $2 \cdot 6 = 12$ wierzchołków. Ostrosłup sześciokątny: $6 + 1 = 7$ ścian, $2 \cdot 6 = 12$ krawędzi, $6 + 1 = 7$ wierzchołków.'
done: Teraz potrafię to policzyć dla każdej podstawy!
```

Porównaj najważniejsze przykłady w jednej tabeli:

| Nazwa bryły | Kształt podstawy | Liczba ścian | Liczba krawędzi | Liczba wierzchołków |
|---|---|---|---|---|
| Graniastosłup trójkątny | trójkąt ($3$ boki) | $5$ | $9$ | $6$ |
| Graniastosłup czworokątny | czworokąt ($4$ boki) | $6$ | $12$ | $8$ |
| Graniastosłup pięciokątny | pięciokąt ($5$ boków) | $7$ | $15$ | $10$ |
| Graniastosłup sześciokątny | sześciokąt ($6$ boków) | $8$ | $18$ | $12$ |
| Ostrosłup trójkątny | trójkąt ($3$ boki) | $4$ | $6$ | $4$ |
| Ostrosłup czworokątny | czworokąt ($4$ boki) | $5$ | $8$ | $5$ |
| Ostrosłup pięciokątny | pięciokąt ($5$ boków) | $6$ | $10$ | $6$ |
| Ostrosłup sześciokątny | sześciokąt ($6$ boków) | $7$ | $12$ | $7$ |

```callout
kind: ciekawostka
title: 'Tajemnicza reguła Eulera: W + Ś − K = 2'
text: 'Weź dowolny wiersz z powyższej tabeli, dodaj liczbę wierzchołków i ścian, a potem odejmij liczbę krawędzi. Dla sześcianu: $8 + 6 - 12 = 2$. Dla ostrosłupa pięciokątnego: $6 + 6 - 10 = 2$. Zawsze wychodzi **2**! To słynny wzór szwajcarskiego matematyka Leonharda Eulera – genialny sposób na sprawdzanie, czy nie ma pomyłki w liczeniu!'
```

## Skąd nazwa „bryły obrotowe”?

Na makiecie Filipa i Poli stoją też trzy okrągłe budowle: **walec**, **stożek** i **kula**. Dlaczego w matematyce mówimy na nie **bryły obrotowe**?

```scene
model: matematyka/bryly-obrotowe
title: Chorągiewka na patyczku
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
    text: 'Żółty prostokąt jest przyklejony jednym bokiem do patyczka. Patyczek to **oś obrotu**.'
    state: { figura: prostokat, kat: 0, krec: false }
  - title: Ćwierć obrotu
    text: 'Obracamy prostokąt o 90°. Jego boki zostawiają w powietrzu **ślad**.'
    state: { figura: prostokat, kat: 90, krec: false }
  - title: Pełny obrót – walec
    text: 'Po pełnym obrocie ślad zamyka się w **walec**. Dwa krótsze boki zakreśliły koła – to **podstawy**. Bok naprzeciw osi zakreślił zakrzywioną **powierzchnię boczną**.'
    state: { figura: prostokat, kat: 360, krec: false }
  - title: Trójkąt prostokątny
    text: 'Zamieniamy figurę na trójkąt prostokątny przyklejony przyprostokątną do patyczka. Co zakreśli najdłuższy bok?'
    state: { figura: trojkat, kat: 120, krec: false }
  - title: Stożek
    text: 'Powstaje **stożek**: jedna kołowa podstawa, czubek na osi i zakrzywiona powierzchnia boczna.'
    state: { figura: trojkat, kat: 360, krec: false }
  - title: Półkole – kula
    text: 'Półkole obracane wokół średnicy zakreśla **kulę**. Kula nie ma podstaw, krawędzi ani wierzchołków – cała jej powierzchnia jest zakrzywiona.'
    state: { figura: polkole, kat: 360, krec: false }
  - title: Twoja kolej
    text: 'Włącz kręcenie i zmieniaj figurę. Tak samo wygląda to, gdy szybko kręcisz chorągiewką w palcach.'
    state: { figura: prostokat, kat: 0, krec: true }
parts:
  - id: os
    name: Oś obrotu
    text: 'Prosta, wokół której obraca się figura. Punkty leżące na osi nie ruszają się z miejsca.'
  - id: figura
    name: Obracana figura
    text: 'Prostokąt, trójkąt prostokątny albo półkole. Blady zarys pokazuje, skąd figura wystartowała.'
  - id: podstawa
    name: Podstawa
    text: 'Koło zakreślone przez bok prostopadły do osi. Walec ma dwie podstawy, stożek jedną, kula – żadnej.'
  - id: powierzchnia-boczna
    name: Powierzchnia boczna
    text: 'Zakrzywiona powierzchnia zakreślona przez bok, który nie leży na osi. Nie da się jej położyć płasko bez rozcinania.'
```

Wyobraź sobie płaską tekturową chorągiewkę przyklejoną do drewnianego patyczka i zakręconą bardzo szybko w palcach:
- Gdy kręcisz **prostokątem** wokół jednego z jego boków, w powietrzu pojawia się kształt **walca** (ma dwie kołowe podstawy i zakrzywioną powierzchnię boczną).
- Gdy kręcisz **trójkątem prostokątnym** wokół jednej z przyprostokątnych, powstaje **stożek** (ma jedną kołową podstawę, czubek i zakrzywioną powierzchnię boczną).
- Gdy kręcisz **półkolem** (albo kołem) wokół jego średnicy, zarysowuje się **kula** (cała jej powierzchnia jest zakrzywiona – nie ma krawędzi, wierzchołków ani płaskich ścian).

## Siatki graniastosłupów i ostrosłupów – jak zbudować model?

Żeby skleić z kartonu wieżę albo namiot, Pola rozrysowała najpierw płaską **siatkę bryły**, czyli wszystkie ściany połączone w jednym kawałku. Jak wygląda poprawna siatka?

```scene
model: matematyka/graniastoslup-czy-ostroslup
title: Bryła rozkładana na siatkę
caption: Rozkładaj i składaj bryłę suwakiem. Zmień podstawę i rodzaj bryły, żeby zobaczyć inne siatki.
height: 470
params: { liczniki: false }
controls:
  - { id: rozloz, label: Rozłóż na siatkę, type: slider, min: 0, max: 100, step: 5, value: 0, unit: "%" }
  - id: rodzaj
    label: Bryła
    type: choice
    value: graniastoslup
    options:
      - { value: graniastoslup, label: graniastosłup }
      - { value: ostroslup, label: ostrosłup }
  - { id: n, label: Boki podstawy, type: slider, min: 3, max: 6, step: 1, value: 3 }
steps:
  - title: Graniastosłup trójkątny
    text: 'Pola chce skleić taki model z kartonu. Jak wyglądają jego ściany rozłożone na płasko?'
    state: { rodzaj: graniastoslup, n: 3, rozloz: 0 }
  - title: Pasek i dwie podstawy
    text: 'Ściany boczne rozwijają się w **pasek z 3 prostokątów**. Dwa trójkąty – podstawy – są doklejone po **przeciwnych stronach** paska.'
    state: { rodzaj: graniastoslup, n: 3, rozloz: 100 }
  - title: Boki muszą pasować
    text: 'Każdy bok podstawy ma taką samą długość jak krawędź prostokąta, z którą spotka się po złożeniu. Złóż bryłę i sprawdź.'
    state: { rodzaj: graniastoslup, n: 3, rozloz: 40 }
  - title: Sześć boków w podstawie
    text: 'Graniastosłup sześciokątny: pasek ma teraz **6 prostokątów**, a podstawami są dwa sześciokąty.'
    state: { rodzaj: graniastoslup, n: 6, rozloz: 100 }
  - title: Ostrosłup – siatka gwiazda
    text: 'W środku leży podstawa (kwadrat), a do każdego jej boku przyklejony jest **trójkąt równoramienny**. To siatka ostrosłupa prawidłowego czworokątnego.'
    state: { rodzaj: ostroslup, n: 4, rozloz: 100 }
  - title: Czubki spotykają się w górze
    text: 'Trójkąty unoszą się i ich wierzchołki schodzą się w jednym punkcie – czubku ostrosłupa. Gdyby były za niskie, nie dosięgłyby do siebie.'
    state: { rodzaj: ostroslup, n: 4, rozloz: 0 }
parts:
  - id: podstawy
    name: Podstawy
    text: 'W siatce graniastosłupa są dwie – po przeciwnych stronach paska. W siatce ostrosłupa jedna, w środku gwiazdy.'
  - id: sciany-boczne
    name: Ściany boczne
    text: 'Prostokąty ułożone w pasek albo trójkąty doklejone do boków podstawy.'
```

1. **Siatka graniastosłupa prostego** (np. trójkątnego albo sześcianu):
   - Ściany boczne tworzą jeden **pasek z prostokątów** (dla trójkątnego są $3$ prostokąty obok siebie, dla czworokątnego $4$).
   - Dwie jednakowe podstawy (np. dwa trójkąty) doklejamy po **przeciwnych stronach** tego paska – jedna u góry, druga u dołu!
   - Każdy bok podstawy musi mieć **dokładnie taką samą długość** jak krawędź prostokąta, z którą się zetknie po złożeniu.
2. **Siatka ostrosłupa prawidłowego czworokątnego lub trójkątnego**:
   - Najwygodniejsza jest **siatka w kształcie gwiazdy**: w środku rysujemy podstawę (kwadrat albo trójkąt równoboczny), a do każdego jej boku doklejamy trójkąt równoramienny o ramionach równych krawędzi bocznej ostrosłupa.
   - Można też przykleić trójkąty boczne jeden obok drugiego jak **wachlarz**, a podstawę dokleić tylko do jednego z nich – po zwinięciu wachlarza i zamknięciu podstawy też powstanie idealny ostrosłup!

```callout
kind: uwaga
title: Najczęstszy błąd przy rysowaniu siatki ostrosłupa
text: 'Jeśli krawędź boczna ostrosłupa jest krótsza od połowy przekątnej podstawy (albo równe sobie trójkąty są zbyt „niskie”), czubki po zgięciu nie dosięgną do siebie i siatka nie zamknie się w ostrosłup! Zawsze sprawdzaj też, czy do każdego boku podstawy pasuje bok ściany bocznej o **tej samej długości**, a przy sklejaniu modelu z papieru zostaw wąskie **skrzydełka** do posmarowania klejem.'
```

## Twoja kolej

```match
title: Połącz bryłę z jej opisem lub sposobem powstania
pairs:
  - { left: 'graniastosłup trójkątny', right: '5 ścian, 9 krawędzi, 6 wierzchołków' }
  - { left: 'ostrosłup czworokątny', right: '5 ścian, 8 krawędzi, 5 wierzchołków' }
  - { left: 'ostrosłup trójkątny', right: '4 ściany (wszystkie są trójkątami), 6 krawędzi' }
  - { left: 'walec', right: 'powstaje przez obrót prostokąta wokół boku' }
  - { left: 'stożek', right: 'powstaje przez obrót trójkąta prostokątnego wokół przyprostokątnej' }
  - { left: 'kula', right: 'powstaje przez obrót koła wokół średnicy' }
```

```reveal
title: Zadanie 1 – wieża o podstawie ośmiokąta
prompt: 'Zabytkowa baszta ma kształt graniastosłupa prostego o podstawie ośmiokąta, a jej dach ma kształt ostrosłupa o tej samej ośmiokątnej podstawie. Podaj liczbę ścian, krawędzi i wierzchołków: (a) samego graniastosłupa, (b) samego ostrosłupa.'
hint: 'Ośmiokąt ma $n = 8$ boków. Dla graniastosłupa policz $n+2$, $3n$ i $2n$, a dla ostrosłupa $n+1$, $2n$ i $n+1$.'
steps:
  - label: 'Podpunkt a) – Ściany graniastosłupa ośmiokątnego ($n = 8$)'
    eq: '8 + 2 = 10'
    note: 'Dwie podstawy plus $8$ prostokątnych ścian bocznych.'
    op: 'Liczymy wszystkie krawędzie ($3 \cdot n$)'
    why: 'Osiem krawędzi w dolnej podstawie, $8$ w górnej i $8$ pionowych krawędzi bocznych.'
  - label: 'Podpunkt a) – Krawędzie graniastosłupa'
    eq: '3 \cdot 8 = 24'
    op: 'Liczymy wierzchołki ($2 \cdot n$)'
    why: 'Osiem wierzchołków na dole i $8$ na górze.'
  - label: 'Podpunkt a) – Wierzchołki graniastosłupa'
    eq: '2 \cdot 8 = 16'
    op: 'Sprawdzamy wyniki wzorem Eulera ($W + \text{Ś} - K = 2$)'
    why: 'Wzór Eulera pozwala błyskawicznie upewnić się, że w żadnym z trzech obliczeń nie ma pomyłki.'
  - eq: '16 + 10 - 24 = 2'
  - label: 'Podpunkt b) – Ściany ostrosłupa ośmiokątnego ($n = 8$)'
    eq: '8 + 1 = 9'
    note: 'Jedna podstawa plus $8$ trójkątnych ścian bocznych.'
    op: 'Liczymy krawędzie ostrosłupa ($2 \cdot n$)'
    why: 'Osiem krawędzi podstawy oraz $8$ krawędzi bocznych biegnących do czubka.'
  - label: 'Podpunkt b) – Krawędzie ostrosłupa'
    eq: '2 \cdot 8 = 16'
    op: 'Liczymy wierzchołki ostrosłupa ($n + 1$)'
    why: 'Osiem wierzchołków podstawy plus $1$ wspólny czubek.'
  - label: 'Podpunkt b) – Wierzchołki ostrosłupa'
    eq: '8 + 1 = 9'
    op: 'Sprawdzamy wyniki wzorem Eulera'
    why: 'Dodajemy wierzchołki i ściany, a następnie odejmujemy krawędzie.'
  - eq: '9 + 9 - 16 = 2'
result: '(a) Graniastosłup ośmiokątny ma **$10$ ścian**, **$24$ krawędzie** i **$16$ wierzchołków**. (b) Ostrosłup ośmiokątny ma **$9$ ścian**, **$16$ krawędzi** i **$9$ wierzchołków**.'
```

```reveal
title: Zadanie 2 – siatka i szkielet piramidki
prompt: 'Pola buduje model ostrosłupa prawidłowego czworokątnego. Krawędź jego podstawy ma długość $6\text{ cm}$, a krawędź boczna $10\text{ cm}$. (a) Z jakich figur płaskich i o jakich wymiarach składa się siatka tego ostrosłupa? (b) Ile centymetrów drucika potrzebowałaby Pola na wykonanie szkieletu tej bryły?'
hint: 'W ostrosłupie prawidłowym czworokątnym podstawa to kwadrat, a 4 ściany boczne to jednakowe trójkąty równoramienne. Policz osobno 4 krawędzie podstawy i 4 krawędzie boczne.'
steps:
  - label: 'Podpunkt a) – Figury tworzące siatkę'
    text: 'Siatka składa się z **jednego kwadratu** o boku $6\text{ cm}$ (podstawa) oraz **czterech jednakowych trójkątów równoramiennych**, z których każdy ma podstawę długości $6\text{ cm}$ i dwa ramiona po $10\text{ cm}$.'
  - label: 'Podpunkt b) – Zapisujemy łączną długość wszystkich $8$ krawędzi'
    eq: '4 \cdot 6\text{ cm} + 4 \cdot 10\text{ cm}'
    op: 'Obliczamy osobno długość krawędzi podstawy i krawędzi bocznych'
    why: 'Mnożenie wykonujemy przed dodawaniem: $4 \cdot 6 = 24$ oraz $4 \cdot 10 = 40$.'
  - eq: '24\text{ cm} + 40\text{ cm}'
    op: 'Dodajemy oba wyniki'
    why: 'Sumujemy drucik potrzebny na podstawę i na krawędzie boczne.'
  - eq: '64\text{ cm}'
result: '(a) Kwadrat ($6\text{ cm} \times 6\text{ cm}$) i $4$ trójkąty równoramienne ($6\text{ cm}, 10\text{ cm}, 10\text{ cm}$). (b) Na szkielet potrzeba **$64\text{ cm}$** drucika.'
```

```reveal
title: Zadanie 3 – zagadka Filipa
prompt: 'Filip opisuje schowaną w pudełku bryłę: „Moja bryła ma dokładnie 12 krawędzi i 7 ścian. Wszystkie jej ściany boczne są trójkątami”. Czy Filip trzyma sześcian? Jak nazywa się ta bryła i ile ma wierzchołków?'
hint: 'Zwróć uwagę na kształt ścian bocznych i na ich liczbę: od 7 ścian odejmij jedną podstawę.'
steps:
  - label: 'Krok 1 – Rozpoznajemy rodzaj bryły'
    text: 'To **nie jest sześcian** (sześcian ma $12$ krawędzi, ale tylko $6$ ścian i wszystkie są kwadratami). Skoro ściany boczne są trójkątami, bryła jest **ostrosłupem**.'
  - label: 'Krok 2 – Wyznaczamy liczbę boków podstawy'
    eq: '7 - 1 = 6'
    note: 'Z $7$ ścian jedna jest podstawą, więc zostaje $6$ ścian bocznych – w podstawie leży **sześciokąt**.'
    op: 'Sprawdzamy liczbę krawędzi ostrosłupa sześciokątnego'
    why: 'Ostrosłup o podstawie $n$-kąta ma $2 \cdot n$ krawędzi, więc weryfikujemy zgodność z treścią zagadki.'
  - label: 'Krok 3 – Sprawdzenie liczby krawędzi'
    eq: '2 \cdot 6 = 12'
    op: 'Obliczamy liczbę wierzchołków ($n + 1$)'
    why: 'Do $6$ wierzchołków sześciokątnej podstawy dokładamy $1$ wspólny czubek.'
  - label: 'Krok 4 – Liczba wierzchołków'
    eq: '6 + 1 = 7'
result: 'Filip opisuje **ostrosłup sześciokątny**, który ma **$7$ wierzchołków** (to nie jest sześcian).'
```

## Sprawdź się

```quiz
title: Pięć pytań o graniastosłupy, ostrosłupy i bryły obrotowe
questions:
  - question: 'Ile krawędzi i ile ścian ma graniastosłup prosty pięciokątny?'
    options:
      - text: '15 krawędzi i 7 ścian'
        correct: true
      - text: '10 krawędzi i 6 ścian'
        feedback: 'To są liczby dla ostrosłupa pięciokątnego, a pytanie dotyczy graniastosłupa.'
      - text: '15 krawędzi i 5 ścian'
        feedback: 'Do 5 ścian bocznych dolicz jeszcze 2 podstawy!'
      - text: '12 krawędzi i 7 ścian'
        feedback: 'Pięciokąt ma 5 boków: $5$ krawędzi na dole, $5$ na górze i $5$ pionowych daje $15$.'
    explanation: |
      Dla graniastosłupa o podstawie pięciokąta ($n = 5$) liczymy ściany i krawędzie:

      $$
      5 + 2 = 7\text{ ścian}
      $$

      $$
      3 \cdot 5 = 15\text{ krawędzi}
      $$
  - question: 'Która bryła ma dokładnie 5 wierzchołków i 8 krawędzi?'
    options:
      - text: 'ostrosłup czworokątny'
        correct: true
      - text: 'graniastosłup czworokątny'
        feedback: 'Graniastosłup czworokątny ma 8 wierzchołków i 12 krawędzi.'
      - text: 'ostrosłup pięciokątny'
        feedback: 'Ostrosłup pięciokątny ma $5 + 1 = 6$ wierzchołków i $2 \cdot 5 = 10$ krawędzi.'
      - text: 'graniastosłup trójkątny'
        feedback: 'Graniastosłup trójkątny ma 6 wierzchołków i 9 krawędzi.'
    explanation: 'Ostrosłup czworokątny ma 4 wierzchołki podstawy plus 1 czubek (razem 5) oraz 4 krawędzie podstawy plus 4 krawędzie boczne (razem 8).'
  - question: 'Jaka bryła powstanie po obróceniu trójkąta prostokątnego wokół jednej z jego przyprostokątnych?'
    options:
      - text: 'stożek'
        correct: true
      - text: 'walec'
        feedback: 'Walec powstaje po obróceniu prostokąta wokół jednego z jego boków.'
      - text: 'ostrosłup trójkątny'
        feedback: 'Obrót figury płaskiej tworzy zakrzywioną powierzchnię – bryłę obrotową, a nie wielościan.'
      - text: 'kula'
        feedback: 'Kula powstaje po obróceniu półkola lub koła wokół średnicy.'
  - question: 'Z jakich figur składa się siatka graniastosłupa prostego trójkątnego?'
    options:
      - text: 'z 2 jednakowych trójkątów i 3 prostokątów'
        correct: true
      - text: 'z 4 trójkątów'
        feedback: 'Cztery trójkąty tworzą siatkę ostrosłupa trójkątnego.'
      - text: 'z 3 trójkątów i 2 prostokątów'
        feedback: 'W graniastosłupie zawsze są 2 podstawy (tu trójkąty) i tyle prostokątów, ile boków ma podstawa (tu 3).'
      - text: 'z 1 trójkąta i 3 prostokątów'
        feedback: 'Brakuje drugiej podstawy – takie pudełko nie miałoby wieczka.'
  - question: 'Zaznacz WSZYSTKIE zdania prawdziwe.'
    multiple: true
    options:
      - text: 'Każdy graniastosłup prosty ma parzystą liczbę wierzchołków.'
        correct: true
      - text: 'W każdym ostrosłupie liczba ścian jest równa liczbie wierzchołków.'
        correct: true
      - text: 'Liczba krawędzi graniastosłupa zawsze dzieli się przez 3.'
        correct: true
      - text: 'Każda bryła obrotowa ma co najmniej jedną płaską ścianę.'
        feedback: 'Kula jest bryłą obrotową, ale nie ma żadnej płaskiej ściany!'
    explanation: 'Dla podstawy $n$-kątnej graniastosłup ma $2n$ wierzchołków (liczba parzysta) i $3n$ krawędzi (podzielne przez 3), a ostrosłup ma zarówno $n+1$ ścian, jak i $n+1$ wierzchołków.'
```

## Podsumowanie

- **Graniastosłup prosty** o podstawie $n$-kąta ma $2$ jednakowe podstawy i $n$ prostokątnych ścian bocznych (razem $n + 2$ ścian, $3n$ krawędzi, $2n$ wierzchołków).
- **Ostrosłup** o podstawie $n$-kąta ma $1$ podstawę i $n$ trójkątnych ścian bocznych zbiegających się w czubku (razem $n + 1$ ścian, $2n$ krawędzi, $n + 1$ wierzchołków).
- **Walec**, **stożek** i **kula** to **bryły obrotowe** powstające z obrotu prostokąta, trójkąta prostokątnego i półkola.
- Na poprawnej **siatce bryły** krawędzie stykające się po złożeniu mają jednakowe długości, a wszystkie ściany tworzą jeden spójny kształt.
