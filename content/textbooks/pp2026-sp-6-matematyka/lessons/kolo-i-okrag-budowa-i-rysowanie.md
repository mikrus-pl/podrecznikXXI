---
title: "Koło i okrąg: promień, średnica i cięciwa"
requirements: ["kl4-6.4.6"]
minutes: 45
status: szkic
goals:
  - 'odróżnisz okrąg (sam brzeg) od koła (brzeg razem z wnętrzem) i ocenisz położenie punktów względem obu figur,'
  - 'wskażesz i nazwiesz środek, promień, średnicę oraz cięciwę okręgu i zastosujesz wzór d = 2r,'
  - 'narysujesz precyzyjnie okrąg o zadanym promieniu lub średnicy za pomocą cyrkla i rozwiążesz zadania ze stykającymi się okręgami.'
keywords: [okrąg, koło, środek, promień, średnica, cięciwa, cyrkiel, osie symetrii koła]
---

## Hula-hop czy naleśnik? Okrąg to NIE to samo co koło!

W codziennej rozmowie słowem „koło” nazywamy prawie wszystko, co jest okrągłe: monetę, zegar, oponę i obręcz hula-hop. W matematyce rozróżniamy jednak dwie całkiem konkretne figury!

- Spójrz na **hula-hop** albo cienki **pierścionek**: w środku jest pusto, liczy się tylko sama obwódka. To jest właśnie **okrąg**!
- A teraz spójrz na **naleśnik**, **monetę** albo **pizzę**: jest tam zarówno brzeg, jak i całe wypełnione wnętrze. To jest właśnie **koło**!

```callout
kind: definicja
title: 'Okrąg a koło'
text: |-
  Niech dany będzie punkt $S$ (**środek**) oraz dodatnia długość $r$ (**promień**).
  - **Okrąg** o środku $S$ i promieniu $r$ to zbiór wszystkich punktów płaszczyzny leżących w odległości **dokładnie równej $r$** od punktu $S$ (sam brzeg!).
  - **Koło** o środku $S$ i promieniu $r$ to okrąg **razem ze swoim wnętrzem** – czyli zbiór wszystkich punktów leżących w odległości **mniejszej lub równej $r$** od punktu $S$.
```

```scene
model: matematyka/kolo-i-okrag
title: Detektor punktu
caption: Przeciągnij punkt P. Scena mierzy jego odległość od środka S i porównuje ją z promieniem r = 5 cm.
height: 440
params: { tryb: punkt, r: 5 }
controls:
  - { id: kolo, label: Wnętrze (koło), type: toggle, value: true }
  - { id: okrag, label: Brzeg (okrąg), type: toggle, value: true }
  - { id: promienie, label: Pokaż promień, type: toggle, value: true }
steps:
  - title: 'Bliżej niż r'
    text: 'Punkt $P$ leży $3\ \text{cm}$ od środka, a promień ma $5\ \text{cm}$. Jest wewnątrz – należy do koła, ale nie do okręgu.'
    state: { odl: 3, kier: 40, litera: P, kolo: true, okrag: true, promienie: true }
  - title: 'Dokładnie r'
    text: 'Teraz $|SP| = 5\ \text{cm} = r$. Punkt leży na brzegu – należy i do okręgu, i do koła.'
    state: { odl: 5, kier: 40, litera: P, kolo: true, okrag: true, promienie: true }
  - title: 'Dalej niż r'
    text: 'Przy $6\ \text{cm}$ punkt jest na zewnątrz – nie należy ani do okręgu, ani do koła.'
    state: { odl: 6, kier: 40, litera: P, kolo: true, okrag: true, promienie: true }
  - title: Sam środek
    text: 'Środek leży $0\ \text{cm}$ od siebie, a $0 < 5$. Należy więc tylko do **koła** – na okręgu go nie ma.'
    focus: srodek
    state: { odl: 0, kier: 0, litera: S, kolo: true, okrag: true, promienie: true }
  - title: Hula-hop, czyli sam okrąg
    text: 'Wyłączamy wnętrze. Zostaje sama obręcz – okrąg. Punkt $P$ w środku obręczy nie należy do niej.'
    state: { odl: 2.5, kier: 150, litera: P, kolo: false, okrag: true, promienie: false }
  - title: Twoja kolej
    text: Przeciągnij punkt w różne miejsca. Kiedy napis mówi „należy do okręgu i do koła”?
    state: { odl: 4, kier: 220, litera: P, kolo: true, okrag: true, promienie: true }
parts:
  - id: srodek
    name: Środek S
    text: Punkt, w który wbijamy igłę cyrkla.
  - id: okrag
    name: Okrąg
    text: Sam brzeg – punkty odległe od S dokładnie o r.
  - id: kolo
    name: Koło
    text: Okrąg razem z wnętrzem – punkty odległe od S o r albo mniej.
  - id: punkt
    name: Punkt P
    text: Przeciągaj go – scena sprawdza, gdzie leży.
  - id: odleglosc
    name: Odległość |SP|
    text: Odcinek od środka do punktu; jego długość porównujemy z promieniem.
```

Sprawdź w tabeli, jak błyskawicznie rozstrzygnąć, czy dany punkt $P$ należy do okręgu, czy do koła o środku $S$ i promieniu $r$:

| Odległość punktu $P$ od środka $S$ | Położenie punktu $P$ | Czy należy do okręgu? | Czy należy do koła? |
| :--- | :--- | :---: | :---: |
| $\lvert SP \rvert < r$ (np. $3\ \text{cm}$ przy $r = 5\ \text{cm}$) | wewnątrz koła | NIE | TAK |
| $\lvert SP \rvert = r$ (np. $5\ \text{cm}$ przy $r = 5\ \text{cm}$) | dokładnie na brzegu | TAK | TAK |
| $\lvert SP \rvert > r$ (np. $6\ \text{cm}$ przy $r = 5\ \text{cm}$) | na zewnątrz figury | NIE | NIE |

```callout
kind: uwaga
title: 'Czy środek S należy do okręgu?'
text: |-
  **NIE!** Środek $S$ leży w odległości $0$ od samego siebie (a $0 < r$), więc należy wyłącznie do **koła**, a NIE należy do **okręgu**! Natomiast każdy punkt okręgu (brzegu) należy jednocześnie i do okręgu, i do koła.
```

## Anatomia okręgu: środek, promień, cięciwa i średnica

```scene
model: matematyka/kolo-cieciwa-srednica
title: Środek, promień, cięciwa i średnica
caption: Okrąg o promieniu 4 cm. Przeciągaj końce cięciwy A i B po okręgu – pod rysunkiem miarka porównuje cięciwę ze średnicą.
height: 460
controls:
  - id: figura
    label: Figura
    type: choice
    value: okrag
    options:
      - { value: okrag, label: okrąg }
      - { value: kolo, label: koło }
  - { id: rysuj, label: Rysuj cyrklem, type: slider, min: 0, max: 360, step: 5, value: 360, unit: "°" }
  - { id: r, label: Promień, type: slider, min: 1, max: 5, step: 0.5, value: 4, unit: cm }
  - { id: promienie, label: Wiele promieni, type: toggle, value: false }
  - { id: cieciwa, label: Cięciwa, type: toggle, value: false }
steps:
  - title: Cyrkiel kreśli okrąg
    text: 'Igła cyrkla stoi w środku $S$, rysik jest $4\ \text{cm}$ dalej. Obracając cyrkiel, rysik zostawia ślad – same punkty odległe od $S$ o $4\ \text{cm}$.'
    state: { r: 4, rysuj: 140, figura: okrag, promien: false, promienie: false, cieciwa: false }
  - title: Okrąg – sam brzeg
    text: 'Pełny obrót daje **okrąg**. Środek $S$ do niego nie należy – leży $0\ \text{cm}$ od siebie, a nie $4\ \text{cm}$.'
    state: { r: 4, rysuj: 360, figura: okrag, promien: false, promienie: false, cieciwa: false }
  - title: Koło – brzeg i wnętrze
    text: 'Zamalowujemy wnętrze. Okrąg razem z wnętrzem to **koło** – jak naleśnik albo moneta. Środek należy do koła.'
    state: { r: 4, rysuj: 360, figura: kolo, promien: false, promienie: false, cieciwa: false }
  - title: Promień
    text: '**Promień** łączy środek z punktem okręgu. Wszystkie promienie mają tę samą długość $r = 4\ \text{cm}$ – dlatego koło roweru toczy się gładko.'
    state: { r: 4, rysuj: 360, figura: okrag, promien: true, promienie: true, cieciwa: false, pr: 140 }
  - title: Cięciwa
    text: '**Cięciwa** łączy dwa dowolne punkty okręgu. Przeciągaj $A$ i $B$ – długość cięciwy się zmienia.'
    state: { r: 4, rysuj: 360, figura: okrag, promien: false, promienie: false, cieciwa: true, a: 200, b: 320 }
  - title: Średnica
    text: 'Gdy cięciwa przechodzi przez środek, jest **średnicą**: to dwa promienie w jednej linii, więc $d = 2r = 2 \cdot 4 = 8\ \text{cm}$.'
    state: { r: 4, rysuj: 360, figura: okrag, promien: false, promienie: false, cieciwa: true, a: 200, b: 20 }
  - title: Najdłuższa cięciwa
    text: 'Cięciwa $5\ \text{cm}$ mieści się w tym okręgu, $8\ \text{cm}$ to średnica – a $9\ \text{cm}$ nie zmieści się nigdy. Na miarce żadna cięciwa nie wychodzi poza średnicę.'
    state: { r: 4, rysuj: 360, figura: okrag, promien: false, promienie: false, cieciwa: true, a: 231, b: 308 }
  - title: Twoja kolej
    text: 'Spróbuj przeciągnąć $A$ i $B$ tak, żeby cięciwa była dłuższa niż $8\ \text{cm}$. Co się dzieje, gdy zbliżasz ją do środka?'
    state: { r: 4, rysuj: 360, figura: okrag, promien: false, promienie: false, cieciwa: true, a: 150, b: 250 }
parts:
  - id: srodek
    name: Środek S
    text: Punkt pośrodku – tu wbija się igłę cyrkla.
  - id: okrag
    name: Okrąg
    text: Sam brzeg – wszystkie punkty odległe od S o r.
  - id: kolo
    name: Koło
    text: Okrąg razem z wnętrzem (przełącznik „Figura”).
  - id: promien
    name: Promień r
    text: Odcinek od środka do punktu okręgu. Jego koniec da się przeciągać.
  - id: cieciwa
    name: Cięciwa AB
    text: Odcinek łączący dwa punkty okręgu. Przeciągaj oba końce.
  - id: srednica
    name: Średnica
    text: Cięciwa przez środek – najdłuższa. Przerywana linia pokazuje średnicę równoległą do cięciwy.
  - id: miarka
    name: Miarka
    text: Średnica i cięciwa (albo promień) położone obok siebie w tej samej skali.
  - id: cyrkiel
    name: Cyrkiel
    text: Widok z góry – igła w S, rysik na okręgu. Przeciągnij rysik, żeby rysować.
```

Przyjrzyj się czterem podstawowym elementom okręgu (i koła):

1. **Środek ($S$ lub $O$)** – punkt dokładnie pośrodku, w który wbijamy stalową igłę cyrkla.
2. **Promień ($r$)** – odcinek łączący środek okręgu z dowolnym punktem na okręgu (literą $r$ oznaczamy też jego długość). Wszystkie promienie jednego okręgu mają dokładnie taką samą długość – dlatego koło roweru toczy się gładko bez podskakiwania!
3. **Cięciwa** – odcinek łączący **dwa dowolne punkty** leżące na okręgu. Skojarz ją z napiętą cięciwą drewnianego łuku!
4. **Średnica ($d$)** – szczególna cięciwa, która **przechodzi dokładnie przez środek** okręgu. Średnica składa się z dwóch promieni ustawionych w jednej linii, więc jest **najdłuższą możliwą cięciwą** okręgu!

```callout
kind: zapamietaj
title: 'Związek między promieniem a średnicą'
text: |-
  Średnica $d$ jest zawsze **dwa razy dłuższa** od promienia $r$:

  $$
  d = 2r \qquad \text{oraz} \qquad r = \frac{d}{2}
  $$

  **Ważny wniosek o cięciwie:** Żadna cięciwa nie może być dłuższa od średnicy! Jeśli okrąg ma promień $r = 4\ \text{cm}$, to jego średnica wynosi $d = 8\ \text{cm}$ – w tym okręgu narysujesz cięciwę o długości $5\ \text{cm}$ albo $8\ \text{cm}$, ale **nigdy** nie zmieści się cięciwa o długości $9\ \text{cm}$!
```

```callout
kind: ciekawostka
title: 'Rekordzista osi symetrii!'
text: |-
  Pamiętasz z poprzedniej lekcji, że kwadrat ma $4$ osie symetrii? Koło i okrąg biją wszystkie wielokąty na głowę! Każda prosta przechodząca przez środek $S$ (czyli zawierająca dowolną średnicę) dzieli okrąg i koło na dwie lustrzane połówki – dlatego koło i okrąg mają **nieskończenie wiele osi symetrii**!
```

## Jak narysować idealny okrąg cyrklem?

```scene
model: matematyka/kolo-i-okrag
title: Okrąg o średnicy 10 cm
caption: Ustaw rozwartość cyrkla na linijce, a potem obróć cyrkiel wokół igły (suwakiem albo przeciągając rysik).
height: 440
params: { tryb: cyrkiel, srednica: 10 }
controls:
  - { id: rozwartosc, label: Rozwartość cyrkla, type: slider, min: 1, max: 10, step: 0.5, value: 10, unit: cm }
  - { id: obrot, label: Obrót cyrkla, type: slider, min: 0, max: 360, step: 5, value: 0, unit: "°" }
steps:
  - title: Zadanie podaje średnicę
    text: 'Trzeba narysować okrąg o **średnicy** $10\ \text{cm}$. Ktoś rozstawia cyrkiel na $10\ \text{cm}$…'
    state: { rozwartosc: 10, obrot: 0 }
  - title: Za duży okrąg
    text: 'Rozwartość cyrkla to promień. Wyszedł okrąg o średnicy $20\ \text{cm}$ – dwa razy za duży.'
    state: { rozwartosc: 10, obrot: 360 }
  - title: Najpierw dzielimy przez 2
    text: 'Promień to połowa średnicy: $r = 10 : 2 = 5\ \text{cm}$. Igła przy zerze linijki, rysik przy $5$.'
    focus: linijka
    state: { rozwartosc: 5, obrot: 0 }
  - title: Obrót za główkę
    text: Trzymamy cyrkiel tylko za górny uchwyt i obracamy płynnie. Igła nie zmienia miejsca.
    state: { rozwartosc: 5, obrot: 200 }
  - title: Dobry okrąg
    text: 'Pełny obrót – okrąg ma średnicę dokładnie $10\ \text{cm}$.'
    state: { rozwartosc: 5, obrot: 360 }
parts:
  - id: linijka
    name: Linijka
    text: Na niej odmierzamy rozwartość cyrkla – czyli promień.
  - id: cyrkiel
    name: Cyrkiel
    text: Widok z góry. Igła w środku, rysik na okręgu.
  - id: okrag
    name: Okrąg
    text: Ślad rysika po obrocie cyrkla.
  - id: srodek
    name: Środek S
    text: Tu wbijamy igłę – zaznacz go wcześniej krzyżykiem.
```

Nawet świetny cyrkiel potrafi się „rozjechać”, jeśli chwyci się go za ramiona. Oto pięć prostych zasad idealnego okręgu:

```steps
title: 'Instrukcja precyzyjnego rysowania okręgu cyrklem'
steps:
  - icon: '✏️'
    title: '1. Sprawdź ustawienie igły i rysika'
    text: 'Złóż nóżki cyrkla razem i upewnij się, że czubek igły i zaostrzony czubek rysika są na niemal tej samej wysokości.'
  - icon: '📏'
    title: '2. Odmierz na linijce PROMIEŃ r (uwaga na średnicę!)'
    text: 'Przyłóż igłę do zera na linijce, a rysik do liczby oznaczającej **promień $r$**. Jeśli w zadaniu podano **średnicę $d$** (np. $d = 10\ \text{cm}$), to najpierw podziel ją przez $2$ – cyrkiel rozstaw na $r = 5\ \text{cm}$!'
  - icon: '✖️'
    title: '3. Zaznacz środek S małym krzyżykiem'
    text: 'Dzięki małemu krzyżykowi bez trudu trafisz igłą z powrotem w ten sam środek, gdy zechcesz dorysować drugi okrąg współśrodkowy.'
  - icon: '🔄'
    title: '4. Trzymaj cyrkiel wyłącznie za górny uchwyt'
    text: 'Wbij pewnie igłę w środek $S$, lekko pochyl cyrkiel w kierunku ruchu i wykonaj płynny obrót kciukiem oraz palcem wskazującym za samą górną główkę – nigdy nie ściskaj nóżek!'
  - icon: '✅'
    title: '5. Podpisz środek i dorysuj promień lub średnicę'
    text: 'Jeśli zadanie wymaga zaznaczenia promienia, średnicy lub cięciwy, dorysuj je ostrożnie przy linijce i podpisz końce odcinków.'
done: 'Okrąg jest równy, czysty i dokładnie wymierzony!'
```

### Dwa okręgi obok siebie – odległość między środkami

```scene
model: matematyka/kolo-cieciwa-srednica
title: Dwie stykające się monety
caption: Dwa okręgi stykają się zewnętrznie w jednym punkcie. Zmieniaj promienie suwakami i patrz na odcinek łączący środki.
height: 420
params: { tryb: styczne }
controls:
  - { id: r1, label: Promień r₁, type: slider, min: 1, max: 5, step: 0.5, value: 3.5, unit: cm }
  - { id: r2, label: Promień r₂, type: slider, min: 1, max: 5, step: 0.5, value: 4.5, unit: cm }
steps:
  - title: Dwa okręgi, jeden punkt wspólny
    text: 'Okręgi o promieniach $3{,}5\ \text{cm}$ i $4{,}5\ \text{cm}$ dotykają się z zewnątrz – jak dwie monety na stole.'
    state: { r1: 3.5, r2: 4.5 }
  - title: Punkt styczności
    text: Punkt, w którym okręgi się stykają, leży dokładnie na odcinku łączącym ich środki.
    focus: punkt-stycznosci
    state: { r1: 3.5, r2: 4.5 }
  - title: Promień plus promień
    text: 'Od $S_1$ do punktu styczności jest promień pierwszego okręgu, dalej do $S_2$ – promień drugiego. Razem $3{,}5 + 4{,}5 = 8\ \text{cm}$.'
    state: { r1: 3.5, r2: 4.5 }
  - title: Dwie takie same monety
    text: 'Gdy oba promienie mają po $2\ \text{cm}$, środki dzieli $2 + 2 = 4\ \text{cm}$ – tyle, ile wynosi średnica jednej monety.'
    state: { r1: 2, r2: 2 }
  - title: Twoja kolej
    text: Zmieniaj promienie suwakami. Czy odległość środków zawsze jest sumą promieni?
    state: { r1: 1.5, r2: 4 }
parts:
  - id: okrag-1
    name: Pierwszy okrąg
    text: Środek S₁, promień r₁.
  - id: okrag-2
    name: Drugi okrąg
    text: Środek S₂, promień r₂.
  - id: odcinek-srodkow
    name: Odcinek S₁S₂
    text: Składa się z promienia pierwszego okręgu i promienia drugiego.
  - id: punkt-stycznosci
    name: Punkt styczności
    text: Jedyny punkt wspólny obu okręgów.
```

Gdy dwa okręgi o promieniach $r_1$ i $r_2$ **stykają się zewnętrznie** (jak dwie stykające się monety leżące płasko na stole), odcinek łączący ich środki składa się dokładnie z jednego promienia pierwszego okręgu i jednego promienia drugiego okręgu. Dlatego odległość ich środków wynosi:

$$
\lvert S_1 S_2 \rvert = r_1 + r_2
$$

Na przykład jeśli stykają się dwa okręgi o promieniach $3{,}5\ \text{cm}$ i $4{,}5\ \text{cm}$, to odległość między ich środkami wynosi $3{,}5 + 4{,}5 = \mathbf{8\ \text{cm}}$.

## Poćwicz w praktyce

```flashcards
title: 'Pojęcia związane z kołem i okręgiem'
cards:
  - { front: 'Czym różni się okrąg od koła?', back: 'Okrąg to sam brzeg (punkty w odległości równej $r$ od środka), a koło to brzeg razem z całym wnętrzem (odległość mniejsza lub równa $r$).' }
  - { front: 'Co to jest cięciwa okręgu?', back: 'Odcinek łączący dwa dowolne punkty leżące na okręgu.' }
  - { front: 'Co to jest średnica okręgu?', back: 'Najdłuższa cięciwa – czyli cięciwa przechodząca przez środek okręgu ($d = 2r$).' }
  - { front: 'Na ile rozstawić cyrkiel, aby narysować okrąg o średnicy $9\ \text{cm}$?', back: 'Na długość promienia, czyli $r = 9 : 2 = 4{,}5\ \text{cm}$.' }
  - { front: 'Czy środek koła należy do jego okręgu?', back: 'Nie! Środek należy do koła, ale nie leży na okręgu (brzegu).' }
  - { front: 'Ile osi symetrii ma koło i czym one są?', back: 'Nieskończenie wiele – każda prosta przechodząca przez środek koła jest jego osią symetrii.' }
```

```match
title: 'Połącz opis z właściwym wnioskiem'
pairs:
  - { left: 'promień okręgu $r = 3{,}5\ \text{cm}$', right: 'średnica $d = 7\ \text{cm}$' }
  - { left: 'średnica okręgu $d = 15\ \text{cm}$', right: 'rozstaw cyrkla $r = 7{,}5\ \text{cm}$' }
  - { left: 'punkt oddalony o $2\ \text{cm}$ od środka koła o $r = 5\ \text{cm}$', right: 'należy tylko do koła' }
  - { left: 'punkt oddalony o $5\ \text{cm}$ od środka koła o $r = 5\ \text{cm}$', right: 'należy i do okręgu, i do koła' }
  - { left: 'punkt oddalony o $6\ \text{cm}$ od środka koła o $r = 5\ \text{cm}$', right: 'leży na zewnątrz koła i okręgu' }
  - { left: 'najdłuższa cięciwa okręgu', right: 'przechodzi przez środek (jest średnicą)' }
```

```reveal
title: 'Zadanie 1 – tarcza i cztery punkty'
prompt: 'Narysowano koło i okrąg o wspólnym środku $S$ oraz średnicy $d = 12\ \text{cm}$. Punkty $A, B, C, D$ leżą w następujących odległościach od środka $S$: $\lvert SA \rvert = 4\ \text{cm}$, $\lvert SB \rvert = 6\ \text{cm}$, $\lvert SC \rvert = 6{,}5\ \text{cm}$, $\lvert SD \rvert = 0\ \text{cm}$. Które z tych punktów należą do okręgu, a które do koła?'
hint: 'Uwaga: w treści podano ŚREDNICĘ $d = 12\ \text{cm}$! Najpierw policz promień $r = d : 2$.'
steps:
  - label: 'Krok 1 – Obliczenie promienia ze średnicy'
    eq: 'r = 12\ \text{cm} : 2 = 6\ \text{cm}'
    op: 'Porównujemy odległość punktu $A$ z promieniem $r = 6\ \text{cm}$'
    why: 'Punkt należy do okręgu tylko przy odległości dokładnie równej $r$, a do koła – gdy odległość jest mniejsza lub równa $r$.'
  - label: 'Krok 2 – Punkt A (wewnątrz)'
    eq: '\lvert SA \rvert = 4\ \text{cm} < 6\ \text{cm}'
    note: 'Punkt $A$ należy **tylko do koła**.'
    op: 'Sprawdzamy punkt $B$'
    why: 'Porównujemy odległość $\lvert SB \rvert = 6\ \text{cm}$ z promieniem $r = 6\ \text{cm}$.'
  - label: 'Krok 3 – Punkt B (na brzegu)'
    eq: '\lvert SB \rvert = 6\ \text{cm} = r'
    note: 'Punkt $B$ należy **do okręgu i do koła**.'
    op: 'Sprawdzamy punkt $C$'
    why: 'Porównujemy odległość $\lvert SC \rvert = 6{,}5\ \text{cm}$ z promieniem.'
  - label: 'Krok 4 – Punkt C (na zewnątrz)'
    eq: '\lvert SC \rvert = 6{,}5\ \text{cm} > 6\ \text{cm}'
    note: 'Punkt $C$ **nie należy ani do okręgu, ani do koła**.'
    op: 'Sprawdzamy punkt $D$ (czyli sam środek $S$)'
    why: 'Środek leży w odległości $0\ \text{cm}$ od samego siebie.'
  - label: 'Krok 5 – Punkt D (środek S)'
    eq: '\lvert SD \rvert = 0\ \text{cm} < 6\ \text{cm}'
    note: 'Punkt $D$ należy **tylko do koła**, a nie należy do okręgu.'
result: 'Do **okręgu** należy wyłącznie punkt **$B$**. Do **koła** należą punkty **$A$, $B$ i $D$**. Punkt **$C$** leży poza obiema figurami.'
```

```reveal
title: 'Zadanie 2 – koło wpisane w kwadrat'
prompt: 'W kwadratową serwetkę o boku $10\ \text{cm}$ wpisano największe możliwe koło (stykające się ze wszystkimi czterema bokami kwadratu). a) Ile wynosi średnica i promień tego koła? b) Jaka jest długość najdłuższej cięciwy tego koła? c) Czy na brzegu tego koła można wybrać dwa punkty oddalone od siebie o $11\ \text{cm}$?'
hint: 'Zrób mały szkic kwadratu z kołem w środku – zobaczysz od razu, że szerokość koła (średnica) jest równa bokowi kwadratu!'
steps:
  - label: 'Krok 1 (a) – Średnica koła'
    text: 'Koło dotyka przeciwległych boków kwadratu, więc jego średnica jest równa długości boku kwadratu:'
    eq: 'd = 10\ \text{cm}'
    op: 'Dzielimy średnicę przez $2$, aby wyznaczyć promień'
    why: 'Promień to zawsze połowa średnicy.'
  - label: 'Krok 2 (a) – Promień koła'
    eq: 'r = 10\ \text{cm} : 2 = 5\ \text{cm}'
    op: 'Wyznaczamy najdłuższą cięciwę (podpunkt b)'
    why: 'Najdłuższą możliwą cięciwą każdego koła jest jego średnica.'
  - label: 'Krok 3 (b) – Najdłuższa cięciwa'
    eq: 'd = 10\ \text{cm}'
    op: 'Sprawdzamy odległość $11\ \text{cm}$ (podpunkt c)'
    why: 'Odcinek łączący dwa punkty brzegu koła jest cięciwą, więc nie może przekroczyć średnicy.'
  - label: 'Krok 4 (c) – Porównanie ze średnicą'
    eq: '11\ \text{cm} > 10\ \text{cm}'
    note: 'Taki odcinek jest dłuższy od średnicy, więc nie zmieści się w tym kole.'
result: 'a) Średnica wynosi **$10\ \text{cm}$**, a promień **$5\ \text{cm}$**; b) najdłuższa cięciwa ma **$10\ \text{cm}$**; c) **nie** można wybrać punktów oddalonych o $11\ \text{cm}$.'
```

```reveal
title: 'Zadanie 3 – trzy stykające się monety w rzędzie'
prompt: 'Na stole ułożono ciasno w jednym rzędzie trzy stykające się monety: dwie mniejsze o promieniu $1{,}2\ \text{cm}$ każda oraz pomiędzy nimi jedną większą o średnicy $3{,}6\ \text{cm}$. Środki wszystkich trzech monet leżą na jednej prostej. a) Jaka jest odległość od lewej krawędzi pierwszej monety do prawej krawędzi trzeciej? b) Jaka jest odległość między środkiem pierwszej a środkiem trzeciej monety?'
hint: 'Zrób prosty rysunek! Mniejsze monety mają $r_1 = 1{,}2\ \text{cm}$ ($d_1 = 2{,}4\ \text{cm}$), a środkowa ma $d_2 = 3{,}6\ \text{cm}$ ($r_2 = 1{,}8\ \text{cm}$).'
steps:
  - label: 'Krok 1 – Średnica mniejszej monety'
    text: 'Każda z dwóch mniejszych monet ma promień $r_1 = 1{,}2\ \text{cm}$:'
    eq: 'd_1 = 2 \cdot 1{,}2\ \text{cm} = 2{,}4\ \text{cm}'
    op: 'Dodajemy średnice wszystkich trzech monet (podpunkt a)'
    why: 'Między skrajnymi krawędziami mieszczą się trzy pełne średnice: mała, środkowa ($3{,}6\ \text{cm}$) i mała.'
  - label: 'Krok 2 (a) – Odległość między skrajnymi krawędziami'
    eq: '2{,}4 + 3{,}6 + 2{,}4 = 8{,}4\ \text{cm}'
    op: 'Obliczamy odległość między środkiem pierwszej a środkiem trzeciej monety (podpunkt b)'
    why: 'Między tymi środkami leżą: jeden promień pierwszej ($1{,}2\ \text{cm}$), cała średnica środkowej ($3{,}6\ \text{cm}$) i jeden promień trzeciej ($1{,}2\ \text{cm}$).'
  - label: 'Krok 3 (b) – Odległość między skrajnymi środkami'
    eq: '1{,}2 + 3{,}6 + 1{,}2 = 6\ \text{cm}'
result: 'a) Odległość między skrajnymi krawędziami wynosi **$8{,}4\ \text{cm}$**; b) odległość między środkiem pierwszej a środkiem trzeciej monety wynosi **$6\ \text{cm}$**.'
```

## Sprawdź się

```quiz
title: 'Koło i okrąg – sprawdź wiedzę'
questions:
  - question: 'Aby narysować cyrklem okrąg o średnicy $6{,}4\ \text{cm}$, na jaką szerokość należy rozstawić nóżki cyrkla?'
    options:
      - text: '$3{,}2\ \text{cm}$'
        correct: true
      - text: '$6{,}4\ \text{cm}$'
        feedback: 'Rozstaw cyrkla to PROMIEŃ, a nie średnica! Rozstawienie na $6{,}4\ \text{cm}$ dałoby okrąg o średnicy aż $12{,}8\ \text{cm}$.'
      - text: '$12{,}8\ \text{cm}$'
        feedback: 'Średnicę dzielimy przez $2$, żeby dostać promień – nie mnożymy!'
      - text: '$3{,}4\ \text{cm}$'
        feedback: 'Sprawdź dzielenie: $6{,}4 : 2 = 3{,}2$.'
    explanation: |
      Rozstaw cyrkla musi być równy promieniowi $r$, czyli połowie średnicy $d$:

      $$
      r = \frac{d}{2}
      $$

      $$
      r = \frac{6{,}4\ \text{cm}}{2} = 3{,}2\ \text{cm}
      $$
  - question: 'Który z poniższych odcinków NIE może być cięciwą okręgu o promieniu $4{,}5\ \text{cm}$?'
    options:
      - text: 'Odcinek długości $10\ \text{cm}$'
        correct: true
      - text: 'Odcinek długości $9\ \text{cm}$'
        feedback: 'Średnica tego okręgu wynosi $2 \cdot 4{,}5 = 9\ \text{cm}$, więc cięciwa o długości $9\ \text{cm}$ jak najbardziej istnieje – jest średnicą!'
      - text: 'Odcinek długości $4{,}5\ \text{cm}$'
        feedback: 'Cięciwa może być krótsza niż średnica – odcinek $4{,}5\ \text{cm}$ spokojnie zmieści się w tym okręgu.'
      - text: 'Odcinek długości $1\ \text{cm}$'
        feedback: 'Można połączyć dwa bardzo bliskie punkty okręgu cięciwą o długości $1\ \text{cm}$.'
    explanation: 'Średnica okręgu to $d = 2 \cdot 4{,}5\ \text{cm} = 9\ \text{cm}$. Żadna cięciwa nie może być dłuższa od średnicy, więc $10\ \text{cm}$ jest niemożliwe.'
  - question: 'Które zdanie o kole i okręgu o tym samym środku $S$ i promieniu $r$ jest PRAWDZIWE?'
    options:
      - text: 'Każdy punkt okręgu należy do koła, ale nie każdy punkt koła należy do okręgu.'
        correct: true
      - text: 'Każdy punkt koła należy do okręgu.'
        feedback: 'Punkty z wnętrza koła (w tym sam środek $S$) należą do koła, ale NIE należą do okręgu!'
      - text: 'Środek $S$ należy do okręgu, ale nie należy do koła.'
        feedback: 'Dokładnie odwrotnie: środek $S$ leży wewnątrz koła, a nie na jego brzegu (okręgu).'
      - text: 'Okrąg i koło nie mają żadnych punktów wspólnych.'
        feedback: 'Cały okrąg (brzeg) jest częścią koła – to ich wspólne punkty!'
    explanation: 'Koło to okrąg wraz z jego wnętrzem, więc okrąg zawiera się w kole, ale wnętrze należy już tylko do koła.'
  - question: 'Dwa okręgi o promieniach $3\ \text{cm}$ i $5\ \text{cm}$ stykają się zewnętrznie (w jednym punkcie). Jaka jest odległość między ich środkami?'
    options:
      - text: '$8\ \text{cm}$'
        correct: true
      - text: '$2\ \text{cm}$'
        feedback: 'Różnica promieni ($5 - 3 = 2\ \text{cm}$) zachodzi wtedy, gdy mniejszy okrąg leży WEWNĄTRZ większego i dotyka go od środka.'
      - text: '$16\ \text{cm}$'
        feedback: 'Od środka do punktu styku jest jeden promień (nie średnica!), więc dodajemy $3 + 5 = 8\ \text{cm}$.'
      - text: '$4\ \text{cm}$'
        feedback: 'Nie liczymy średniej promieni, tylko ich sumę!'
    explanation: 'Odcinek łączący środki stykających się zewnętrznie okręgów składa się z obu promieni: $3\ \text{cm} + 5\ \text{cm} = 8\ \text{cm}$.'
  - question: 'Jaką nazwę nosi odcinek łączący dwa punkty na okręgu, który NIE przechodzi przez środek okręgu?'
    options:
      - text: 'Cięciwa (niebędąca średnicą)'
        correct: true
      - text: 'Promień'
        feedback: 'Promień zawsze łączy ŚRODEK okręgu z jednym punktem na okręgu.'
      - text: 'Średnica'
        feedback: 'Średnica musi przechodzić dokładnie przez środek okręgu!'
      - text: 'Oś symetrii'
        feedback: 'Oś symetrii koła to prosta przechodząca przez środek koła.'
    explanation: 'Każdy odcinek o obu końcach na okręgu jest cięciwą; tylko ta cięciwa, która przechodzi przez środek, nazywa się średnicą.'
```

## Podsumowanie

- **Okrąg** to sam brzeg (punkty w odległości równej $r$ od środka $S$); **koło** to okrąg wraz z całym wnętrzem (punkty w odległości $\le r$).
- **Promień ($r$)** łączy środek z punktem okręgu, **cięciwa** łączy dwa dowolne punkty okręgu, a **średnica ($d$)** to najdłuższa cięciwa przechodząca przez środek.
- Zawsze zachodzi zależność **$d = 2r$** oraz **$r = \frac{d}{2}$** – rysując cyrklem, zawsze rozstawiaj nóżki na **promień**!
- Koło i okrąg mają **nieskończenie wiele osi symetrii** – jest nią każda prosta przechodząca przez środek.
