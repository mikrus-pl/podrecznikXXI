---
title: 'Symetralna odcinka i dwusieczna kąta'
requirements: ["kl7-8.3.1"]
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

```callout
kind: definicja
title: 'Symetralna odcinka'
text: |-
  **Symetralna odcinka $AB$** to prosta, która:
  1. przechodzi przez **środek** odcinka $AB$ (dzieli go na dwie równe części),
  2. jest do odcinka $AB$ **prostopadła** (tworzy z nim kąt $90^\circ$).

  **Kluczowa własność symetralnej:** Każdy punkt $P$ leżący na symetralnej odcinka $AB$ znajduje się w jednakowej odległości od obu jego końców:
  $$|PA| = |PB|$$
  I odwrotnie – każdy punkt płaszczyzny, który leży w równej odległości od punktów $A$ i $B$, należy do symetralnej odcinka $AB$!
```

Zauważ, jak użyteczna jest ta własność! Jeśli punkt $P$ leży na symetralnej odcinka $AB$ (i nie jest jego środkiem), to trójkąt $ABP$ ma dwa równe boki $|PA| = |PB|$ – zawsze jest **trójkątem równoramiennym** o podstawie $AB$!

## Konstrukcja symetralnej cyrklem i linijką

W geometrii klasycznej prawdziwą konstrukcję wykonuje się wyłącznie **cyrklem i linijką bez podziałki** (nie mierzymy centymetrów ekierką!). Zobacz, dlaczego konstrukcja symetralnej jest jednocześnie najdokładniejszym sposobem na znalezienie środka odcinka i kąta prostego.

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
answer: |-
  - Dwusieczna kąta $64^\circ$ dzieli go na dwa kąty po $64^\circ : 2 = 32^\circ$.
  - Dwusieczna kąta $116^\circ$ dzieli go na dwa kąty po $116^\circ : 2 = 58^\circ$.
  - Kąt między obiema dwusiecznymi wynosi $32^\circ + 58^\circ = 90^\circ$.

  **Warto zapamiętać:** Dwusieczne dwóch kątów przyległych są **zawsze do siebie prostopadłe**, bo $\frac{\alpha}{2} + \frac{\beta}{2} = \frac{\alpha + \beta}{2} = \frac{180^\circ}{2} = 90^\circ$!
```

```reveal
title: 'Zadanie 2 – obwód trójkąta na symetralnej'
prompt: 'Punkt $P$ leży na symetralnej odcinka $AB$ o długości $8\ \text{cm}$. Obwód trójkąta $ABP$ wynosi $26\ \text{cm}$. Jaką długość ma odcinek $PA$?'
hint: 'Skorzystaj z własności symetralnej: punkt $P$ leży w równej odległości od $A$ i $B$, czyli $|PA| = |PB|$.'
answer: |-
  Ponieważ punkt $P$ należy do symetralnej odcinka $AB$, zachodzi $|PA| = |PB|$.
  Oznaczmy tę długość przez $x$. Obwód trójkąta $ABP$ wynosi:
  $$8 + x + x = 26$$
  $$2x = 18 \implies x = 9$$

  **Odpowiedź:** Odcinek $PA$ ma długość **$9\ \text{cm}$** (tyle samo co odcinek $PB$).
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
