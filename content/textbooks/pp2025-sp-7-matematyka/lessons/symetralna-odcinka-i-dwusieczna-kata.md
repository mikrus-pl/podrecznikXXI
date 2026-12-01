---
title: 'Symetralna odcinka i dwusieczna kąta'
requirements: ["kl7-8.XV.1", "kl7-8.XV.2"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz, czym są symetralna odcinka i dwusieczna kąta, oraz rozpoznasz je na rysunku,'
  - 'skonstruujesz symetralną odcinka i dwusieczną kąta za pomocą cyrkla i linijki,'
  - 'zastosujesz kluczową własność symetralnej (równa odległość od końców odcinka) oraz dwusiecznej (równa odległość od ramion kąta) w zadaniach z geometrii i życia codziennego.'
keywords: [symetralna odcinka, dwusieczna kąta, konstrukcja geometryczna, cyrkiel i linijka, środek odcinka, prostopadłość, równoodległość]
---

## Gdzie postawić przystanek między dwiema wsiami?

Wyobraź sobie dwie sąsiednie wsie: Lipowo ($A$) i Brzozowo ($B$). Mieszkańcy chcą wspólnie postawić przystanek autobusowy dokładnie w **jednakowej odległości** od obu wsi.

Pierwszy pomysł jest oczywisty – dokładnie w połowie prostej drogi łączącej $A$ i $B$, czyli w **środku odcinka** $AB$. Ale co, jeśli główna szosa omija obie wsie bokiem? Czy istnieją inne miejsca położone po równo od $A$ i $B$?

Tak – i to nieskończenie wiele! Wszystkie one układają się w jedną, idealnie prostą linię przechodzącą przez środek odcinka $AB$ pod **kątem prostym**. Ta właśnie prosta nazywa się **symetralną odcinka**.

A teraz druga sytuacja: w parku spotykają się dwie proste alejki, tworząc kąt. Ogrodnik chce ustawić rząd latarni tak, aby każda latarnia stała w dokładnie takiej samej odległości od obu alejek. Wszystkie takie punkty leżą na półprostej dzielącej kąt na dwie równe części – na **dwusiecznej kąta**.

## Symetralna odcinka – definicja i najważniejsza własność

```scene
model: matematyka/symetralna-i-dwusieczna
title: Przystanek równo od dwóch wsi
caption: 'Przeciągnij punkt P. Liczby to odległości od A i od B (w centymetrach na rysunku). Blisko symetralnej punkt sam do niej „przyskakuje”.'
height: 460
params: { widok: symetralna, ab: 6, konstrukcja: 0 }
controls:
  - { id: os, label: Pokaż symetralną, type: toggle, value: false }
steps:
  - title: Środek odcinka
    text: 'Lipowo to $A$, Brzozowo to $B$. Punkt $P$ stoi w środku odcinka $AB$: do obu wsi jest tak samo daleko.'
    state: { px: 0, py: 0, os: false, konstrukcja: 0 }
  - title: Krok w bok
    text: 'Przesuwamy $P$ w stronę $B$. Teraz $|PA| \neq |PB|$ – przystanek jest bliżej Brzozowa.'
    state: { px: 1.5, py: 0, os: false, konstrukcja: 0 }
  - title: Inne dobre miejsce
    text: 'A gdy $P$ pójdzie od środka prosto w górę? Znowu $|PA| = |PB|$, choć obie odległości urosły.'
    state: { px: 0, py: 3, os: false, konstrukcja: 0 }
  - title: Także po drugiej stronie
    text: 'Pod odcinkiem jest tak samo: punkt dokładnie pod środkiem ma równo do $A$ i do $B$.'
    state: { px: 0, py: -2.5, os: false, konstrukcja: 0 }
  - title: Wszystkie takie punkty
    text: 'Te punkty układają się w prostą: przechodzi przez środek $S$ i jest prostopadła do $AB$. To **symetralna odcinka**.'
    state: { px: 0, py: 3, os: true, konstrukcja: 0 }
  - title: Trójkąt równoramienny
    text: 'Gdy $P$ leży na symetralnej (poza środkiem), trójkąt $ABP$ ma dwa równe boki: $PA$ i $PB$.'
    state: { px: 0, py: 4, os: true, konstrukcja: 0 }
  - title: Twoja kolej
    text: 'Zejdź punktem $P$ z symetralnej i wróć na nią. Znak $=$ pojawia się tylko na tej prostej.'
    state: { px: 2, py: 2, os: true, konstrukcja: 0 }
parts:
  - id: odcinek
    name: Odcinek AB
    text: 'Końce $A$ i $B$ to dwie wsie. Na rysunku odcinek ma $6\text{ cm}$.'
  - id: punkt
    name: Punkt P
    text: 'Przeciągnij go w dowolne miejsce. Na symetralnej zatrzymuje się sam, gdy jest blisko.'
  - id: odleglosci
    name: Odcinki PA i PB
    text: 'Ich długości widać na rysunku i pod nim. Gdy są równe, mają po dwie kreseczki.'
  - id: symetralna
    name: Symetralna
    text: 'Prosta prostopadła do $AB$ w jego środku $S$. Każdy jej punkt jest równo odległy od $A$ i od $B$.'
  - id: rachunek
    name: Porównanie
    text: 'Znak $=$ albo $\neq$ między $|PA|$ a $|PB|$.'
```

```callout
kind: definicja
title: 'Symetralna odcinka'
text: |-
  **Symetralna odcinka $AB$** to prosta, która:
  1. przechodzi przez **środek** odcinka $AB$ (dzieli go na dwie równe części),
  2. jest do odcinka $AB$ **prostopadła** (tworzy z nim kąt $90^\circ$).

  **Kluczowa własność symetralnej:** Każdy punkt $P$ leżący na symetralnej odcinka $AB$ znajduje się w jednakowej odległości od obu jego końców:

  $$
  |PA| = |PB|
  $$

  I odwrotnie – każdy punkt płaszczyzny, który leży w równej odległości od punktów $A$ i $B$, należy do symetralnej odcinka $AB$!
```

Zauważ, jak użyteczna jest ta własność! Jeśli punkt $P$ leży na symetralnej odcinka $AB$ (i nie jest jego środkiem), to trójkąt $ABP$ ma dwa równe boki $|PA| = |PB|$ – zawsze jest **trójkątem równoramiennym** o podstawie $AB$!

## Konstrukcja symetralnej cyrklem i linijką

W geometrii klasycznej prawdziwą konstrukcję wykonuje się wyłącznie **cyrklem i linijką bez podziałki** (nie mierzymy centymetrów ekierką!). Zobacz, dlaczego konstrukcja symetralnej jest jednocześnie najdokładniejszym sposobem na znalezienie środka odcinka i kąta prostego.

```scene
model: matematyka/symetralna-i-dwusieczna
title: Konstrukcja symetralnej cyrklem
caption: 'Przechodź przez etapy konstrukcji i zmieniaj rozwartość cyrkla. Odcinek AB ma na rysunku 6 cm.'
height: 460
params: { widok: symetralna, ab: 6, konstrukcja: 1 }
controls:
  - { id: konstrukcja, label: Etap konstrukcji, type: slider, min: 1, max: 4, step: 1, value: 1 }
  - { id: r, label: Rozwartość cyrkla r, type: slider, min: 2, max: 5, step: 0.5, value: 4, unit: " cm" }
steps:
  - title: Rozwartość cyrkla
    text: 'Połowa odcinka $AB$ to $3\text{ cm}$. Rozstawiamy cyrkiel szerzej: $r = 4\text{ cm}$.'
    state: { konstrukcja: 1, r: 4 }
  - title: Łuk z punktu A
    text: 'Igła w $A$, kreślimy łuk nad i pod odcinkiem.'
    state: { konstrukcja: 2, r: 4 }
  - title: Łuk z punktu B
    text: 'Ta sama rozwartość, igła w $B$. Łuki przecinają się w dwóch punktach: $C$ i $D$.'
    state: { konstrukcja: 3, r: 4 }
  - title: Prosta CD
    text: 'Linijka do $C$ i $D$. Prosta $CD$ przecina $AB$ w środku $S$ pod kątem prostym – to symetralna.'
    state: { konstrukcja: 4, r: 4 }
  - title: Za mała rozwartość
    text: 'Co, jeśli $r = 2{,}5\text{ cm}$, czyli mniej niż połowa $AB$? Łuki do siebie nie sięgają.'
    state: { konstrukcja: 3, r: 2.5 }
  - title: Twoja kolej
    text: 'Zmieniaj rozwartość suwakiem. Punkty $C$ i $D$ wędrują, a prosta $CD$ zostaje ta sama.'
    state: { konstrukcja: 4, r: 5 }
parts:
  - id: odcinek
    name: Odcinek AB
    text: 'Odcinek, którego symetralną konstruujemy.'
  - id: cyrkiel
    name: Łuki cyrkla
    text: 'Dwa łuki o tym samym promieniu $r$: jeden z punktu $A$, drugi z punktu $B$. Przecinają się w $C$ i $D$.'
  - id: symetralna
    name: Prosta CD
    text: 'Punkty $C$ i $D$ są równo odległe od $A$ i $B$, więc prosta przez nie to symetralna.'
```

```steps
title: 'Jak skonstruować symetralną odcinka AB?'
steps:
  - icon: '1️⃣'
    title: 'Ustaw rozwartość cyrkla'
    text: 'Rozstaw cyrkiel na promień $r$ **większy od połowy** długości odcinka $AB$. Dlaczego? Gdyby promień był mniejszy od połowy, dwa okręgi w ogóle by się nie przecięły!'
  - icon: '2️⃣'
    title: 'Narysuj pierwszy łuk z punktu A'
    text: 'Wbij igłę cyrkla w punkt $A$ i narysuj łuk (lub cały okrąg) o promieniu $r$ powyżej i poniżej odcinka $AB$.'
  - icon: '3️⃣'
    title: 'Narysuj drugi łuk z punktu B – bez zmiany rozwartości!'
    text: 'Z tą samą rozwartością $r$ wbij igłę w punkt $B$ i narysuj drugi łuk tak, aby przeciął pierwszy w dwóch punktach – nazwij je $C$ i $D$.'
  - icon: '4️⃣'
    title: 'Połącz punkty przecięcia prostą'
    text: 'Przyłóż linijkę do punktów $C$ i $D$ i poprowadź prostą $CD$. Ponieważ $|CA| = |CB| = r$ oraz $|DA| = |DB| = r$, prosta $CD$ jest **symetralną odcinka $AB$**, a punkt jej przecięcia z $AB$ to dokładny środek $S$ tego odcinka!'
done: 'Konstrukcja symetralnej gotowa!'
```

## Dwusieczna kąta – sprawiedliwy podział kąta na pół

```scene
model: matematyka/symetralna-i-dwusieczna
title: Latarnia między dwiema alejkami
caption: 'Przeciągnij punkt P wewnątrz kąta. Odległość od ramienia to odcinek prostopadły do niego. Suwak zmienia rozwarcie kąta.'
height: 460
params: { widok: dwusieczna, konstrukcja: 0 }
controls:
  - { id: kat, label: Miara kąta, type: slider, min: 30, max: 120, step: 10, value: 60, unit: "°" }
  - { id: os, label: Pokaż dwusieczną, type: toggle, value: false }
steps:
  - title: Odległość od alejki
    text: 'Ramiona kąta to dwie alejki, $P$ to latarnia. Odległość od alejki mierzymy odcinkiem **prostopadłym** do niej – zobacz znaczki kąta prostego.'
    state: { kat: 60, pd: 4.6, odchyl: 15, os: false, konstrukcja: 0 }
  - title: Nierówno
    text: 'Teraz latarnia stoi bliżej dolnej alejki. Odległości są różne.'
    state: { kat: 60, pd: 4.6, odchyl: -18, os: false, konstrukcja: 0 }
  - title: Równo
    text: 'W tym miejscu oba odcinki mają tę samą długość.'
    state: { kat: 60, pd: 4.6, odchyl: 0, os: false, konstrukcja: 0 }
  - title: Dalej od wierzchołka
    text: 'Odsuwamy $P$ od wierzchołka $O$ w tym samym kierunku. Odległości rosną, ale wciąż są równe.'
    state: { kat: 60, pd: 6, odchyl: 0, os: false, konstrukcja: 0 }
  - title: Dwusieczna
    text: 'Wszystkie takie punkty leżą na półprostej, która dzieli kąt $60^\circ$ na dwa kąty po $30^\circ$. To **dwusieczna kąta**.'
    state: { kat: 60, pd: 6, odchyl: 0, os: true, konstrukcja: 0 }
  - title: Inny kąt
    text: 'Rozwieramy kąt do $100^\circ$. Dwusieczna dzieli go na $50^\circ$ i $50^\circ$, a punkt na niej nadal ma równo do obu ramion.'
    state: { kat: 100, pd: 4.6, odchyl: 0, os: true, konstrukcja: 0 }
  - title: Twoja kolej
    text: 'Przeciągaj $P$ i zmieniaj kąt. Znak $=$ pojawia się tylko na dwusiecznej.'
    state: { kat: 100, pd: 4.6, odchyl: 20, os: true, konstrukcja: 0 }
parts:
  - id: ramiona
    name: Ramiona kąta
    text: 'Dwie półproste o wspólnym początku $O$ – w opowieści to dwie alejki.'
  - id: punkt
    name: Punkt P
    text: 'Przeciągnij go. Blisko dwusiecznej sam na nią trafia.'
  - id: odleglosci
    name: Odległości od ramion
    text: 'Odcinki z punktu $P$ prostopadłe do ramion. To najkrótsze drogi do alejek.'
  - id: dwusieczna
    name: Dwusieczna
    text: 'Półprosta o początku w $O$, która dzieli kąt na dwa równe kąty.'
```

```callout
kind: definicja
title: 'Dwusieczna kąta'
text: |-
  **Dwusieczna kąta** to **półprosta** o początku w wierzchołku kąta, która leży wewnątrz tego kąta i dzieli go na dwa kąty o równych miarach.

  **Kluczowa własność dwusiecznej:** Każdy punkt $P$ leżący na dwusiecznej kąta znajduje się w **jednakowej odległości od obu ramion** tego kąta. (I odwrotnie: każdy punkt wnętrza kąta równoodległy od jego ramion leży na dwusiecznej.)
```

```callout
kind: uwaga
title: 'Jak mierzymy odległość punktu od ramienia kąta?'
text: |-
  Odległość punktu od prostej (lub półprostej) to długość **najkrótszego** odcinka łączącego ten punkt z prostą – czyli odcinka poprowadzonego **pod kątem prostym ($90^\circ$)**! Jeśli $P$ leży na dwusiecznej kąta, a z punktu $P$ opuścimy dwa odcinki prostopadłe do obu ramion, to odcinki te mają identyczną długość.
```

## Konstrukcja dwusiecznej kąta cyrklem i linijką

```scene
model: matematyka/symetralna-i-dwusieczna
title: Konstrukcja dwusiecznej cyrklem
caption: 'Etap po etapie: łuk z wierzchołka, dwa łuki z ramion i półprosta. W konstrukcji litery P, Q, R oznaczają punkty wyznaczone cyrklem.'
height: 460
params: { widok: dwusieczna, konstrukcja: 1, os: true }
controls:
  - { id: konstrukcja, label: Etap konstrukcji, type: slider, min: 0, max: 4, step: 1, value: 1 }
  - { id: kat, label: Miara kąta, type: slider, min: 30, max: 120, step: 10, value: 60, unit: "°" }
steps:
  - title: Łuk z wierzchołka
    text: 'Igła w $O$. Łuk przecina ramiona w punktach $P$ i $Q$, więc $|OP| = |OQ|$.'
    state: { konstrukcja: 1, kat: 60 }
  - title: Łuk z punktu P
    text: 'Igła w $P$, łuk wewnątrz kąta. Promień musi być większy od połowy odcinka $PQ$.'
    state: { konstrukcja: 2, kat: 60 }
  - title: Łuk z punktu Q
    text: 'Nie zmieniamy rozwartości. Łuk z $Q$ przecina poprzedni w punkcie $R$.'
    state: { konstrukcja: 3, kat: 60 }
  - title: Półprosta OR
    text: 'Linijka do $O$ i $R$. Półprosta $OR$ dzieli kąt $60^\circ$ na $30^\circ$ i $30^\circ$.'
    state: { konstrukcja: 4, kat: 60 }
  - title: Sprawdzenie
    text: 'Chowamy łuki i stawiamy na półprostej ruchomy punkt. Jego odległości od ramion są równe – to naprawdę dwusieczna.'
    state: { konstrukcja: 0, kat: 60, os: true, odchyl: 0, pd: 4.6 }
  - title: Twoja kolej
    text: 'Zmień kąt suwakiem i przejdź konstrukcję jeszcze raz. Działa tak samo dla kąta ostrego i rozwartego.'
    state: { konstrukcja: 4, kat: 110 }
parts:
  - id: ramiona
    name: Ramiona kąta
    text: 'Kąt o wierzchołku $O$, którego dwusieczną konstruujemy.'
  - id: cyrkiel
    name: Łuki cyrkla
    text: 'Pierwszy łuk (z $O$) wyznacza $P$ i $Q$. Dwa następne – o tym samym promieniu – przecinają się w $R$.'
  - id: dwusieczna
    name: Półprosta OR
    text: 'Gotowa dwusieczna: oba kąty przy niej mają tę samą miarę.'
```

```steps
title: 'Jak skonstruować dwusieczną kąta o wierzchołku O?'
steps:
  - icon: '1️⃣'
    title: 'Zaznacz dwa jednakowo odległe punkty na ramionach'
    text: 'Wbij igłę cyrkla w wierzchołek $O$ i dowolnym promieniem narysuj łuk przecinający oba ramiona kąta. Punkty przecięcia nazwij $P$ i $Q$ (wtedy $|OP| = |OQ|$).'
  - icon: '2️⃣'
    title: 'Narysuj łuk z punktu P'
    text: 'Wbij igłę cyrkla w punkt $P$ i narysuj łuk wewnątrz kąta (promień musi być większy od połowy odległości między $P$ i $Q$).'
  - icon: '3️⃣'
    title: 'Narysuj drugi łuk z punktu Q – tym samym promieniem'
    text: 'Bez zmiany rozwartości cyrkla wbij igłę w punkt $Q$ i przetnij poprzedni łuk. Punkt przecięcia obu łuków nazwij $R$.'
  - icon: '4️⃣'
    title: 'Poprowadź półprostą OR'
    text: 'Przyłóż linijkę do punktów $O$ i $R$ i narysuj półprostą $OR$. Dzieli ona kąt dokładnie na dwie równe części!'
done: 'Konstrukcja dwusiecznej gotowa!'
```

## Porównanie symetralnej i dwusiecznej

Aby nigdy nie pomylić tych dwóch pojęć, spójrz na ich zestawienie:

| cecha | symetralna odcinka $AB$ | dwusieczna kąta $\sphericalangle AOB$ |
|---|---|---|
| jakim jest obiektem? | **prostą** (ciągnie się w obie strony) | **półprostą** (ma początek w wierzchołku $O$) |
| co dzieli na pół? | długość odcinka $AB$ (pod kątem $90^\circ$) | miarę kąta $\sphericalangle AOB$ na dwa równe kąty |
| od czego są równoodległe jej punkty? | od dwóch **punktów** – końców $A$ i $B$ | od dwóch **półprostych** – ramion kąta |
| typowe zastosowanie praktyczne | przystanek równo od dwóch miast; środek okręgu opisanego na trójkącie | latarnia równo od dwóch alejek; środek okręgu wpisanego w trójkąt |

```callout
kind: ciekawostka
title: 'Gdzie przecinają się trzy symetralne trójkąta?'
text: |-
  Jeśli w dowolnym trójkącie $ABC$ narysujesz symetralne wszystkich trzech boków, wydarzy się coś niezwykłego: wszystkie trzy przetną się w **jednym punkcie**! Ten punkt leży w równej odległości od wierzchołków $A$, $B$ i $C$, więc jest środkiem okręgu przechodzącego przez wszystkie trzy wierzchołki trójkąta!
```

## Poćwicz w praktyce

```order
task: 'Ułóż w poprawnej kolejności kroki konstrukcji dwusiecznej kąta o wierzchołku O.'
items:
  - 'Wbij igłę cyrkla w wierzchołek O i przetnij łukiem oba ramiona kąta w punktach P i Q.'
  - 'Z punktu P narysuj łuk wewnątrz kąta (o promieniu większym od połowy odcinka PQ).'
  - 'Tą samą rozwartością cyrkla z punktu Q przetnij poprzedni łuk, wyznaczając punkt R.'
  - 'Poprowadź linijką półprostą o początku w O przechodzącą przez punkt R.'
```

```match
title: 'Przyporządkuj opis do symetralnej odcinka lub dwusiecznej kąta'
pairs:
  - { left: 'Prosta prostopadła do odcinka w jego środku', right: 'symetralna odcinka' }
  - { left: 'Półprosta dzieląca kąt na dwie równe części', right: 'dwusieczna kąta' }
  - { left: 'Zbiór punktów równoodległych od dwóch wiosek A i B', right: 'symetralna odcinka AB' }
  - { left: 'Zbiór punktów równoodległych od dwóch przecinających się dróg', right: 'dwusieczna kąta między drogami' }
```

```reveal
title: 'Zadanie 1 – kąt między dwusiecznymi kątów przyległych'
prompt: 'Dwa kąty przyległe mają miary $64^\circ$ i $116^\circ$. Poprowadzono dwusieczną każdego z tych kątów. Jaką miarę ma kąt utworzony między obiema dwusiecznymi?'
hint: 'Każda dwusieczna dzieli swój kąt na połowę, a szukany kąt to suma dwóch sąsiadujących połówek.'
idea: 'Dwusieczna dzieli kąt na dwie równe połowy. Kąt między dwusiecznymi zaczyna się na jednej dwusiecznej, mija wspólne ramię obu kątów i kończy na drugiej – składa się więc z połowy pierwszego kąta i połowy drugiego.'
parts:
  - label: 'a) Kąty $64^\circ$ i $116^\circ$'
    steps:
      - eq: '64^\circ : 2 = 32^\circ, \quad 116^\circ : 2 = 58^\circ'
        op: 'Dodajemy dwie sąsiadujące połówki'
        why: 'Po jednej stronie wspólnego ramienia leży połowa pierwszego kąta, po drugiej – połowa drugiego. Razem tworzą kąt między dwusiecznymi.'
    final: '32^\circ + 58^\circ = 90^\circ'
  - label: 'b) Dlaczego zawsze wychodzi $90^\circ$?'
    idea: 'Sprawdzamy to samo dla dowolnych kątów przyległych $\alpha$ i $\beta$. Kąty przyległe mają wspólne ramię, a ich pozostałe ramiona tworzą jedną prostą – razem dają kąt półpełny: $\alpha + \beta = 180^\circ$.'
    steps:
      - eq: '\frac{\alpha}{2} + \frac{\beta}{2}'
        op: 'Dodajemy ułamki o wspólnym mianowniku'
        why: 'Połowa $\alpha$ i połowa $\beta$ to razem połowa sumy – tak jak przy ułamkach o tym samym mianowniku dodajemy same liczniki: $\frac{1}{2} + \frac{3}{2} = \frac{4}{2}$.'
      - eq: '\frac{\alpha + \beta}{2}'
        op: 'Podstawiamy $\alpha + \beta = 180^\circ$'
        why: 'Nie znamy osobno $\alpha$ ani $\beta$, ale znamy ich sumę – i tylko ona jest potrzebna.'
    final: '\frac{180^\circ}{2} = 90^\circ'
result: 'Kąt między obiema dwusiecznymi wynosi **$90^\circ$**. Warto zapamiętać: dwusieczne dwóch kątów przyległych są **zawsze do siebie prostopadłe**!'
```

```reveal
title: 'Zadanie 2 – obwód trójkąta na symetralnej'
prompt: 'Punkt $P$ leży na symetralnej odcinka $AB$ o długości $8\ \text{cm}$. Obwód trójkąta $ABP$ wynosi $26\ \text{cm}$. Jaką długość ma odcinek $PA$?'
hint: 'Skorzystaj z własności symetralnej: punkt $P$ leży w równej odległości od $A$ i $B$, czyli $|PA| = |PB|$.'
idea: 'Każdy punkt symetralnej odcinka leży w tej samej odległości od jego końców. Skoro $P$ leży na symetralnej $AB$, to $|PA| = |PB|$ – oznaczmy tę długość przez $x$ (w centymetrach). Obwód trójkąta to suma trzech boków: $|AB| + |PA| + |PB|$.'
steps:
  - eq: '8 + x + x = 26'
    op: 'Łączymy wyrazy podobne: $x + x = 2x$'
    why: 'Dwa boki tej samej długości $x$ to razem $2x$ – jak dwa jednakowe odcinki ułożone jeden za drugim.'
  - eq: '8 + 2x = 26'
    op: 'Odejmujemy $8$ od obu stron'
    why: 'Jak na wadze: zdejmujemy po $8$ z obu szalek, a równowaga zostaje. Po lewej zostają same dwa jednakowe boki $2x$.'
  - eq: '2x = 18'
    op: 'Dzielimy obie strony przez $2$'
    why: 'Dwa jednakowe odcinki mają razem $18\ \text{cm}$, więc jeden ma połowę tej długości.'
  - eq: 'x = 9'
final: '|PA| = 9\ \text{cm}'
result: 'Odcinek $PA$ ma długość **$9\ \text{cm}$** (tyle samo co odcinek $PB$).'
```

```reveal
title: 'Zadanie 3 – mapa skarbu'
prompt: 'Na mapie zaznaczono dwa stare dęby ($A$ i $B$) oraz prostą ścieżkę $l$, która nie jest równoległa do symetralnej odcinka $AB$. Skarb zakopano dokładnie przy ścieżce $l$, w jednakowej odległości od obu dębów. Jak wyznaczyć położenie skarbu?'
hint: 'Zastanów się, na jakich dwóch liniach musi jednocześnie leżeć punkt, w którym zakopano skarb.'
answer: |-
  1. Wszystkie punkty leżące w jednakowej odległości od dębów $A$ i $B$ tworzą **symetralną odcinka $AB$**.
  2. Skarb leży także na ścieżce $l$.
  3. Zatem skarb znajduje się dokładnie w **punkcie przecięcia symetralnej odcinka $AB$ z prostą $l$**.
```

## Sprawdź się

```quiz
title: 'Symetralna odcinka i dwusieczna kąta'
questions:
  - question: 'Dlaczego podczas konstrukcji symetralnej odcinka $AB$ rozwartość cyrkla musi być większa od połowy długości $AB$?'
    options:
      - text: 'Aby dwa łuki narysowane z punktów $A$ i $B$ przecięły się w dwóch różnych punktach.'
        correct: true
      - text: 'Aby łuki przechodziły przez punkty $A$ i $B$.'
        feedback: 'Łuk przechodzący przez drugi koniec ma promień równy całemu odcinkowi $AB$ – to działa, ale wystarczy dowolny promień większy od połowy $AB$.'
      - text: 'Aby uzyskać kąt $60^\circ$.'
      - text: 'Nie ma to znaczenia – można wybrać dowolnie mały promień.'
        feedback: 'Gdy promień jest mniejszy od połowy $AB$, dwa okręgi są rozłączne i nie wyznaczą żadnych punktów przecięcia.'
    explanation: 'Tylko gdy promień $r > \frac{1}{2}|AB|$, okręgi o środkach w $A$ i $B$ przecinają się w dwóch punktach wyznaczających symetralną.'
  - question: 'Punkt $K$ leży na symetralnej odcinka $AB$. Jeśli $|KA| = 12\ \text{cm}$, to długość odcinka $KB$ wynosi:'
    options:
      - text: '$12\ \text{cm}$'
        correct: true
      - text: '$6\ \text{cm}$'
        feedback: 'Symetralna dzieli na pół odcinek $AB$, ale odległości punktu $K$ od końców $A$ i $B$ są sobie równe!'
      - text: '$24\ \text{cm}$'
      - text: 'Nie da się tego ustalić bez znajomości długości $AB$.'
    explanation: 'Każdy punkt na symetralnej odcinka $AB$ jest jednakowo odległy od obu jego końców, więc $|KB| = |KA| = 12\ \text{cm}$.'
  - question: 'Półprosta $OD$ jest dwusieczną kąta $\sphericalangle AOB$ o mierze $134^\circ$. Jaką miarę ma kąt $\sphericalangle AOD$?'
    options:
      - text: '$67^\circ$'
        correct: true
      - text: '$62^\circ$'
        feedback: 'Sprawdź dzielenie: $134 : 2 = 67$.'
      - text: '$46^\circ$'
        feedback: 'To byłby kąt przyległy do $134^\circ$ ($180^\circ - 134^\circ$), a nie połowa kąta $134^\circ$.'
      - text: '$268^\circ$'
    explanation: 'Dwusieczna dzieli kąt na dwie równe części: $134^\circ : 2 = 67^\circ$.'
  - question: 'Punkt $M$ leży na dwusiecznej kąta ostrego, a jego odległość od jednego ramienia wynosi $5\ \text{cm}$. Ile wynosi odległość punktu $M$ od drugiego ramienia?'
    options:
      - text: '$5\ \text{cm}$'
        correct: true
      - text: '$10\ \text{cm}$'
        feedback: 'Punkt na dwusiecznej znajduje się w równej odległości od obu ramion kąta.'
      - text: '$2{,}5\ \text{cm}$'
      - text: 'Zależy to od miary kąta.'
    explanation: 'Z własności dwusiecznej każdy jej punkt jest równoodległy od obu ramion kąta – odległość od drugiego ramienia też wynosi $5\ \text{cm}$.'
  - question: 'Które zdanie jest FAŁSZYWE?'
    options:
      - text: 'Dwusieczna kąta jest zawsze prostopadła do jego ramion.'
        correct: true
      - text: 'Symetralna odcinka jest prostopadła do tego odcinka.'
        feedback: 'To zdanie jest prawdziwe – prostopadłość należy do definicji symetralnej.'
      - text: 'Każdy odcinek ma dokładnie jedną symetralną.'
        feedback: 'To prawda – przez środek odcinka przechodzi dokładnie jedna prosta prostopadła do niego.'
      - text: 'Dwusieczne dwóch kątów przyległych tworzą kąt prosty.'
        feedback: 'To prawda – połowa z $180^\circ$ to zawsze $90^\circ$.'
    explanation: 'Dwusieczna jest prostopadła do ramion wyłącznie dla kąta półpełnego ($180^\circ$), a nie dla dowolnego kąta!'
```

## Podsumowanie

- **Symetralna odcinka $AB$** to prosta prostopadła do $AB$ przechodząca przez jego środek. Każdy jej punkt jest jednakowo odległy od końców $A$ i $B$ ($|PA| = |PB|$).
- **Dwusieczna kąta** to półprosta o początku w wierzchołku kąta dzieląca go na dwa przystające kąty. Każdy jej punkt jest jednakowo odległy od obu ramion kąta.
- Obie linie można dokładnie skonstruować **cyrklem i linijką** bez mierzenia odległości ani kątów.
- Dwusieczne dwóch kątów przyległych tworzą zawsze kąt prosty ($90^\circ$).
