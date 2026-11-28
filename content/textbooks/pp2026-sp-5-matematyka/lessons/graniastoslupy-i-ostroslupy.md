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

Wyobraź sobie płaską tekturową chorągiewkę przyklejoną do drewnianego patyczka i zakręconą bardzo szybko w palcach:
- Gdy kręcisz **prostokątem** wokół jednego z jego boków, w powietrzu pojawia się kształt **walca** (ma dwie kołowe podstawy i zakrzywioną powierzchnię boczną).
- Gdy kręcisz **trójkątem prostokątnym** wokół jednej z przyprostokątnych, powstaje **stożek** (ma jedną kołową podstawę, czubek i zakrzywioną powierzchnię boczną).
- Gdy kręcisz **półkolem** (albo kołem) wokół jego średnicy, zarysowuje się **kula** (cała jej powierzchnia jest zakrzywiona – nie ma krawędzi, wierzchołków ani płaskich ścian).

## Siatki graniastosłupów i ostrosłupów – jak zbudować model?

Żeby skleić z kartonu wieżę albo namiot, Pola rozrysowała najpierw płaską **siatkę bryły**, czyli wszystkie ściany połączone w jednym kawałku. Jak wygląda poprawna siatka?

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
answer: '(a) **Graniastosłup ośmiokątny:** $8 + 2 = \mathbf{10}$ ścian (2 podstawy i 8 ścian bocznych), $3 \cdot 8 = \mathbf{24}$ krawędzie, $2 \cdot 8 = \mathbf{16}$ wierzchołków. Sprawdzenie wzorem Eulera: $16 + 10 - 24 = 2$. (b) **Ostrosłup ośmiokątny:** $8 + 1 = \mathbf{9}$ ścian (1 podstawa i 8 ścian bocznych), $2 \cdot 8 = \mathbf{16}$ krawędzi, $8 + 1 = \mathbf{9}$ wierzchołków. Sprawdzenie: $9 + 9 - 16 = 2$.'
```

```reveal
title: Zadanie 2 – siatka i szkielet piramidki
prompt: 'Pola buduje model ostrosłupa prawidłowego czworokątnego. Krawędź jego podstawy ma długość $6\text{ cm}$, a krawędź boczna $10\text{ cm}$. (a) Z jakich figur płaskich i o jakich wymiarach składa się siatka tego ostrosłupa? (b) Ile centymetrów drucika potrzebowałaby Pola na wykonanie szkieletu tej bryły?'
hint: 'W ostrosłupie prawidłowym czworokątnym podstawa to kwadrat, a 4 ściany boczne to jednakowe trójkąty równoramienne. Policz osobno 4 krawędzie podstawy i 4 krawędzie boczne.'
answer: '(a) Siatka składa się z **jednego kwadratu** o boku $6\text{ cm}$ (podstawa) oraz **czterech jednakowych trójkątów równoramiennych**, z których każdy ma podstawę długości $6\text{ cm}$ i dwa ramiona długości po $10\text{ cm}$. (b) Długość drucika na wszystkie 8 krawędzi: $4 \cdot 6\text{ cm} + 4 \cdot 10\text{ cm} = 24\text{ cm} + 40\text{ cm} = \mathbf{64\text{ cm}}$.'
```

```reveal
title: Zadanie 3 – zagadka Filipa
prompt: 'Filip opisuje schowaną w pudełku bryłę: „Moja bryła ma dokładnie 12 krawędzi i 7 ścian. Wszystkie jej ściany boczne są trójkątami”. Czy Filip trzyma sześcian? Jak nazywa się ta bryła i ile ma wierzchołków?'
hint: 'Zwróć uwagę na kształt ścian bocznych i na ich liczbę: od 7 ścian odejmij jedną podstawę.'
answer: 'To **nie jest sześcian** (sześcian ma 12 krawędzi, ale tylko 6 ścian i wszystkie są kwadratami). Skoro ściany boczne są trójkątami, to bryła jest **ostrosłupem**. Jedna z 7 ścian to podstawa, więc zostaje $7 - 1 = 6$ ścian bocznych. To **ostrosłup sześciokątny**. Sprawdzenie krawędzi: $2 \cdot 6 = 12$ – zgadza się! Liczba wierzchołków: $6 + 1 = \mathbf{7}$.'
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
    explanation: 'Graniastosłup pięciokątny ma $5 + 2 = 7$ ścian i $3 \cdot 5 = 15$ krawędzi.'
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
