---
title: Prostokąt i kwadrat
requirements: ["kl4-6.4.11"]
minutes: 45
status: szkic
goals:
  - rozpoznasz prostokąt i kwadrat oraz wskażesz ich boki, kąty i przekątne,
  - wyjaśnisz, dlaczego każdy kwadrat jest prostokątem, ale nie każdy prostokąt jest kwadratem,
  - narysujesz prostokąt i kwadrat o podanych wymiarach za pomocą linijki i ekierki.
keywords: [prostokąt, kwadrat, czworokąt, kąt prosty, boki przeciwległe, boki sąsiednie, przekątna]
---

## Rozejrzyj się po pokoju

Spójrz na ekran tabletu, okładkę zeszytu, drzwi albo okno. Wszystkie te przedmioty mają kształt **prostokąta**. A teraz spójrz na kwadratową płytkę w łazience, planszę do szachów albo karteczkę samoprzylepną – to **kwadraty**.

Co łączy wszystkie te kształty? Każdy z nich jest czworokątem, który w każdym rogu ma **kąt prosty** – dokładnie taki, jak róg kartki papieru albo kąt ekierki.

## Co sprawia, że czworokąt jest prostokątem?

Wyobraź sobie, że sprawdzasz czworokąt za pomocą ekierki. Przyłóż jej kąt prosty do pierwszego, drugiego, trzeciego i czwartego wierzchołka. Jeśli wszystkie cztery rogi pasują idealnie, masz przed sobą **prostokąt**.

```callout
kind: definicja
title: Prostokąt
text: '**Prostokąt** to czworokąt, który ma **wszystkie cztery kąty proste**.'
```

```scene
model: matematyka/wielokaty
title: Własności prostokąta
caption: Wybierz własność, a scena ją podświetli. Suwakami zmienisz długości boków.
height: 440
params: { tryb: prostokat }
controls:
  - { id: a, label: Bok AB, type: slider, min: 1, max: 8, step: 1, value: 5, unit: cm }
  - { id: b, label: Bok AD, type: slider, min: 1, max: 6, step: 1, value: 3, unit: cm }
  - id: wlasnosc
    label: Pokaż
    type: choice
    options: [{ value: katy-proste, label: kąty }, { value: boki-rownolegle, label: równoległe }, { value: boki-rowne, label: równe }, { value: przekatne, label: przekątne }]
steps:
  - title: Cztery kąty proste
    text: 'Prostokąt to czworokąt, który ma **wszystkie cztery kąty proste**. Tu ma boki 5 cm i 3 cm.'
    focus: katy-proste
    state: { a: 5, b: 3, wlasnosc: katy-proste }
  - title: Boki przeciwległe są równoległe
    text: 'Niebieskie boki $AB$ i $DC$ leżą naprzeciw siebie – są **równoległe**. Fioletowe $AD$ i $BC$ także.'
    focus: boki-rownolegle
    state: { a: 5, b: 3, wlasnosc: boki-rownolegle }
  - title: I mają równe długości
    text: 'Kreski na bokach oznaczają równe długości: $AB = DC = 5\text{ cm}$, $AD = BC = 3\text{ cm}$.'
    focus: boki-rowne
    state: { a: 5, b: 3, wlasnosc: boki-rowne }
  - title: Przekątne
    text: 'Przekątne $AC$ i $BD$ są **równe** i przecinają się w punkcie $S$ dokładnie **w połowie**.'
    focus: przekatne
    state: { a: 5, b: 3, wlasnosc: przekatne }
  - title: Inny prostokąt
    text: 'Zmieniamy boki na 8 cm i 2 cm. Własności zostają te same – mają je wszystkie prostokąty.'
    state: { a: 8, b: 2, wlasnosc: przekatne }
parts:
  - id: katy-proste
    name: Kąty proste
    text: 'Wszystkie cztery kąty prostokąta są proste – to jego definicja.'
  - id: boki-rownolegle
    name: Boki równoległe
    text: 'Boki przeciwległe są równoległe, a boki sąsiednie – prostopadłe.'
  - id: boki-rowne
    name: Boki równe
    text: 'Boki przeciwległe mają jednakową długość.'
  - id: przekatne
    name: Przekątne
    text: 'Są równe i dzielą się na połowy.'
  - id: srodek
    name: Punkt S
    text: 'Punkt przecięcia przekątnych – środek prostokąta.'
```

Z tego jednego warunku – czterech kątów prostych – od razu wynikają bardzo przydatne własności prostokąta:

- **Boki przeciwległe** (leżące naprzeciwko siebie) są **równoległe** i mają **jednakową długość**.
- **Boki sąsiednie** (spotykające się w jednym wierzchołku) są do siebie **prostopadłe**.
- **Przekątne** (odcinki łączące przeciwległe wierzchołki) mają **równą długość** i dzielą się w punkcie przecięcia dokładnie **na połowy**.

Wyobraź sobie prostokątną kopertę o wymiarach 16 cm na 10 cm. Górna i dolna krawędź mają po 16 cm i biegną równolegle do siebie. Lewa i prawa krawędź mają po 10 cm i również są równoległe. Jeśli narysujesz obie przekątne z rogu do rogu, przetną się dokładnie na środku koperty, tworząc cztery równe połówki!

## A czym wyróżnia się kwadrat?

```scene
model: matematyka/wielokaty
title: Od prostokąta do kwadratu
caption: Skracaj bok AB suwakiem, aż zrówna się z bokiem AD. Przełącznikami obrócisz figurę i pochylisz jej boki.
height: 440
params: { tryb: prostokat }
controls:
  - { id: a, label: Bok AB, type: slider, min: 1, max: 8, step: 1, value: 7, unit: cm }
  - { id: b, label: Bok AD, type: slider, min: 1, max: 6, step: 1, value: 3, unit: cm }
  - id: wlasnosc
    label: Pokaż
    type: choice
    options: [{ value: boki-rowne, label: równe boki }, { value: katy-proste, label: kąty }, { value: przekatne, label: przekątne }]
  - { id: obroc, label: Postaw na rogu, type: toggle, value: false }
  - { id: przechyl, label: Pochyl boki, type: slider, min: 0, max: 30, step: 5, value: 0, unit: "°" }
steps:
  - title: Długi prostokąt
    text: 'Prostokąt 7 cm na 3 cm. Dwie pary równych boków – ale pary są różne.'
    state: { a: 7, b: 3, wlasnosc: boki-rowne, obroc: false, przechyl: 0 }
  - title: Skracamy
    text: 'Skracamy boki $AB$ i $DC$. Kąty cały czas są proste – to nadal prostokąt.'
    state: { a: 5, b: 3, wlasnosc: boki-rowne, obroc: false, przechyl: 0 }
  - title: Kwadrat
    text: 'Przy 3 cm wszystkie cztery boki są równe – to **kwadrat**. Wciąż ma cztery kąty proste, więc jest też **prostokątem**.'
    focus: boki-rowne
    state: { a: 3, b: 3, wlasnosc: boki-rowne, obroc: false, przechyl: 0 }
  - title: Przekątne kwadratu
    text: 'Przekątne kwadratu są równe, dzielą się na połowy i przecinają się **pod kątem prostym**.'
    focus: przekatne
    state: { a: 3, b: 3, wlasnosc: przekatne, obroc: false, przechyl: 0 }
  - title: Kwadrat na rogu
    text: 'Obracamy kwadrat – stoi „na rogu” jak znak drogowy. Boki i kąty się nie zmieniły: to nadal **kwadrat**.'
    state: { a: 3, b: 3, wlasnosc: katy-proste, obroc: true, przechyl: 0 }
  - title: Pochylone boki
    text: 'Te same cztery boki po 3 cm, ale pochylone. Kąty przestały być proste (dwa ostre, dwa rozwarte) – to **romb**, a nie kwadrat.'
    state: { a: 3, b: 3, wlasnosc: katy-proste, obroc: false, przechyl: 25 }
parts:
  - id: boki-rowne
    name: Równe boki
    text: 'Te same kreski = te same długości. W kwadracie wszystkie cztery boki mają jedną kreskę.'
  - id: katy-proste
    name: Kąty
    text: 'Kwadrat i każdy prostokąt mają cztery kąty proste. Różowe łuki – kąty, które nie są proste.'
  - id: przekatne
    name: Przekątne
    text: 'W kwadracie przecinają się pod kątem prostym, w podłużnym prostokącie – nie.'
  - id: srodek
    name: Punkt S
    text: 'Punkt przecięcia przekątnych.'
```

Teraz wyobraź sobie, że skracasz dłuższe boki prostokąta aż do chwili, gdy wszystkie cztery krawędzie staną się dokładnie równe. Właśnie powstaje **kwadrat**.

```callout
kind: definicja
title: Kwadrat
text: '**Kwadrat** to prostokąt, który ma **wszystkie cztery boki jednakowej długości** (czyli czworokąt o czterech kątach prostych i czterech równych bokach).'
```

Kwadrat dziedziczy wszystkie własności prostokąta, ale ma jeszcze jedną wyjątkową cechę swoich przekątnych:

- wszystkie cztery boki kwadratu są równe,
- boki przeciwległe są równoległe, a sąsiednie – prostopadłe,
- przekątne są równej długości, dzielą się na połowy **i przecinają się pod kątem prostym**!

Możesz to łatwo sprawdzić na kwadratowej karteczce samoprzylepnej: złóż ją po przekątnej w trójkąt, a potem jeszcze raz na pół. Gdy ją rozłożysz, zgięcia utworzą przekątne, a w samym środku zobaczysz cztery idealne kąty proste. W podłużnej kartce z zeszytu te zgięcia nie utworzą kąta prostego – sprawdź to na ekierce!

## Wielkie pytanie: czy kwadrat jest prostokątem?

To jedno z ulubionych pytań nauczycieli matematyki – i najczęstsza pułapka, w którą wpadają nawet dorośli. Rozwiążmy tę zagadkę raz na zawsze, korzystając z listy kontrolnej.

```steps
title: Lista kontrolna dla kwadratu
steps:
  - icon: '🐾'
    text: 'Pomyśl o psach: **każdy jamnik jest psem**, ale nie każdy pies jest jamnikiem (bo istnieją też owczarki, pudle i kundelki).'
  - icon: '📋'
    text: 'Sprawdźmy teraz, jakich warunków wymaga **prostokąt**: musi to być czworokąt i musi mieć cztery kąty proste.'
  - icon: '🔍'
    text: 'Czy w definicji prostokąta napisano, że jedna para boków **musi** być dłuższa od drugiej? **Nie!** Nic takiego tam nie ma.'
  - icon: '✅'
    text: 'Teraz sprawdź kwadrat: czy ma 4 boki? Tak! Czy wszystkie 4 jego kąty są proste? Tak! Spełnia więc wszystkie warunki prostokąta.'
  - title: Wniosek
    text: '**Każdy kwadrat jest prostokątem** – po prostu wyjątkowo równym. Natomiast **nie każdy prostokąt jest kwadratem**, bo prostokąt o bokach 7 cm i 3 cm nie ma wszystkich boków równych.'
```

```callout
kind: zapamietaj
title: Rodzina prostokątów
text: 'Kwadraty to szczególny gatunek prostokątów. Jeśli ktoś prosi o narysowanie prostokąta, narysowanie kwadratu jest w 100% poprawną odpowiedzią! Ale gdy prosi o kwadrat, podłużny prostokąt już nie wystarczy.'
```

```callout
kind: uwaga
title: Obrócony kwadrat to nadal kwadrat!
text: 'Czasem kwadrat stoi „na rogu” i wygląda jak romb albo znak drogowy pierwszeństwa przejazdu. Nie daj się zmylić! Obrót kartki nie zmienia długości boków ani miar kątów. Jeśli figura ma cztery równe boki i cztery kąty proste, to nadal jest **kwadratem**.'
```

## Jak narysować prostokąt linijką i ekierką?

Na kartce w kratkę rysowanie prostokąta jest proste, bo kratki od razu podpowiadają kąty proste i odcinki równoległe. Warto jednak umieć narysować dokładny prostokąt również na gładkiej, białej kartce!

```steps
title: Rysujemy prostokąt o bokach 5 cm i 3 cm
steps:
  - icon: '1️⃣'
    text: 'Narysuj linijką pierwszy bok – odcinek $AB$ o długości **5 cm**.'
  - icon: '2️⃣'
    text: 'Przyłóż kąt prosty ekierki do punktu $A$ tak, aby jedno ramię leżało wzdłuż odcinka $AB$. Narysuj prostopadły bok $AD$ o długości **3 cm**.'
  - icon: '3️⃣'
    text: 'Przesuń ekierkę do punktu $B$ i tak samo narysuj po tej samej stronie odcinek $BC$ prostopadły do $AB$, również o długości **3 cm**.'
  - icon: '4️⃣'
    text: 'Połącz linijką punkty $D$ i $C$. Sprawdź na koniec: odcinek $DC$ powinien mieć dokładnie **5 cm**, a kąty przy wierzchołkach $C$ i $D$ powinny być proste!'
```

Jeśli chcesz narysować **kwadrat** o boku 4 cm, robisz dokładnie te same cztery kroki, tylko oba kolejne boki odmierzają po **4 cm**.

## Twoja kolej

Połącz opis z właściwym pojęciem lub figurą.

```match
title: Własności prostokąta i kwadratu
pairs:
  - { left: 'boki naprzeciwko siebie w prostokącie', right: 'są równoległe i równej długości' }
  - { left: 'boki spotykające się w jednym wierzchołku', right: 'są do siebie prostopadłe' }
  - { left: 'przekątne każdego prostokąta', right: 'są równe i dzielą się na połowy' }
  - { left: 'przekątne kwadratu (dodatkowa cecha)', right: 'przecinają się pod kątem prostym' }
  - { left: 'czworokąt o czterech kątach prostych i czterech równych bokach', right: 'kwadrat (który jest też prostokątem)' }
```

```reveal
title: Zadanie 1 – cięcie prostokąta
prompt: 'Maja wycięła z papieru prostokąt o bokach $9\text{ cm}$ i $3\text{ cm}$. Chce go pociąć prostymi cięciami na jednakowe kwadraty o jak największym boku, tak aby nic nie zostało. Ile kwadratów otrzyma i jaki będzie bok każdego z nich?'
hint: 'Największy możliwy bok kwadratu nie może przekraczać krótszego boku prostokąta. Sprawdź, ile razy 3 cm mieści się w 9 cm.'
steps:
  - label: 'Krok 1 – Wyznaczenie największego boku kwadratu'
    text: 'Kwadrat musi zmieścić się w szerokości prostokąta, więc jego bok jest równy krótszemu bokowi prostokąta.'
    eq: 'a = 3\text{ cm}'
    op: 'Dzielimy dłuższy bok prostokąta ($9\text{ cm}$) przez bok kwadratu ($3\text{ cm}$)'
    why: 'Dzielenie pokaże, ile jednakowych kwadratów zmieści się obok siebie wzdłuż dłuższego boku bez żadnych resztek.'
  - label: 'Krok 2 – Liczba otrzymanych kwadratów'
    eq: '9\text{ cm} : 3\text{ cm} = 3'
result: 'Maja otrzyma dokładnie **$3$ jednakowe kwadraty** o boku **$3\text{ cm}$**.'
```

```reveal
title: Zadanie 2 – zagadka z przekątnymi
prompt: 'Przekątne prostokąta przecięły się w punkcie $S$. Odcinek od wierzchołka $A$ do punktu $S$ ma długość $4\text{ cm}$. Jaką długość ma każda z dwóch przekątnych tego prostokąta?'
hint: 'Pamiętaj, że przekątne prostokąta są równe i dzielą się dokładnie na połowy!'
steps:
  - label: 'Krok 1 – Długość pierwszej przekątnej'
    text: 'Punkt $S$ dzieli przekątną $AC$ dokładnie na połowy, więc cała przekątna jest dwa razy dłuższa od odcinka $AS$.'
    eq: 'AC = 2 \cdot 4\text{ cm} = 8\text{ cm}'
    op: 'Korzystamy z własności równości przekątnych prostokąta'
    why: 'W każdym prostokącie obie przekątne mają dokładnie tę samą długość.'
  - label: 'Krok 2 – Długość drugiej przekątnej'
    eq: 'BD = 8\text{ cm}'
result: '**Każda z dwóch przekątnych ma długość $8\text{ cm}$.**'
```

```reveal
title: Zadanie 3 – pomyśl jak matematyk
prompt: 'Antek twierdzi: „Jeśli czworokąt ma wszystkie cztery boki równe, to na pewno jest kwadratem”. Czy Antek ma rację? Wyjaśnij na przykładzie z patyczków.'
hint: Zbuduj w wyobraźni ramkę z czterech równych patyczków i lekko ją „przechyl” na bok. Co dzieje się z kątami?
answer: 'Antek **nie ma racji**. Gdy cztery równe patyczki połączysz w kwadrat, a potem lekko pochylisz boki w jedną stronę, ich długości wcale się nie zmienią, ale kąty przestaną być proste (dwa staną się ostre, a dwa rozwarte). Powstanie kopnięty kwadrat, czyli **romb**, który nie jest kwadratem. Do bycia kwadratem potrzebne są i cztery równe boki, i cztery kąty proste.'
```

## Sprawdź się

```quiz
title: Prostokąt i kwadrat
questions:
  - question: Które zdanie jest prawdziwe?
    options:
      - text: Każdy kwadrat jest prostokątem.
        correct: true
      - text: Każdy prostokąt jest kwadratem.
        feedback: Prostokąt o bokach 6 cm i 2 cm nie ma czterech równych boków, więc nie jest kwadratem.
      - text: Żaden kwadrat nie jest prostokątem.
        feedback: Kwadrat ma cztery boki i cztery kąty proste, więc spełnia definicję prostokąta.
      - text: Prostokąt ma tylko dwa kąty proste.
        feedback: Prostokąt ma aż cztery kąty proste.
    explanation: Definicja prostokąta wymaga czterech kątów prostych. Kwadrat spełnia ten warunek, a dodatkowo ma wszystkie boki równe.
  - question: Jaką własność mają przekątne kwadratu, której nie mają przekątne podłużnego prostokąta?
    options:
      - text: Przecinają się pod kątem prostym.
        correct: true
      - text: Mają jednakową długość.
        feedback: Równe przekątne ma każdy prostokąt, nie tylko kwadrat.
      - text: Dzielą się na połowy.
        feedback: Przekątne każdego prostokąta dzielą się na połowy.
      - text: Łączą przeciwległe wierzchołki.
        feedback: Tak definicja opisuje przekątne każdego czworokąta.
  - question: Prostokąt ma dwa sąsiednie boki o długościach 8 cm i 5 cm. Jakie długości mają dwa pozostałe boki?
    options:
      - text: '8 cm i 5 cm'
        correct: true
      - text: '8 cm i 8 cm'
        feedback: Boki naprzeciwko siebie muszą być równe – naprzeciwko 5 cm leży bok 5 cm.
      - text: '5 cm i 5 cm'
        feedback: Naprzeciwko boku 8 cm leży drugi bok o długości 8 cm.
      - text: Nie da się tego ustalić.
  - question: Kwadratowa kartka została obrócona tak, że jeden z jej wierzchołków wskazuje prosto w dół. Jaka to teraz figura?
    options:
      - text: Nadal kwadrat.
        correct: true
      - text: Trójkąt, bo ma czubek na dole.
        feedback: Figura nadal ma cztery boki i cztery kąty proste.
      - text: Prostokąt, ale już nie kwadrat.
        feedback: Obrót nie zmienia długości boków – wszystkie cztery nadal są równe!
      - text: Pięciokąt.
  - question: 'Zaznacz wszystkie zdania prawdziwe o prostokącie $ABCD$.'
    multiple: true
    options:
      - text: Boki przeciwległe są do siebie równoległe.
        correct: true
      - text: Boki sąsiednie są do siebie prostopadłe.
        correct: true
      - text: Obie przekątne mają tę samą długość.
        correct: true
      - text: Wszystkie cztery boki zawsze muszą być równe.
        feedback: To zachodzi tylko wtedy, gdy prostokąt jest kwadratem.
```

## Podsumowanie

- **Prostokąt** to czworokąt, w którym wszystkie cztery kąty są proste. Jego boki przeciwległe są równoległe i równe, a boki sąsiednie są prostopadłe.
- **Kwadrat** to prostokąt o czterech równych bokach.
- **Każdy kwadrat jest prostokątem**, ale nie każdy prostokąt jest kwadratem.
- Przekątne każdego prostokąta są równe i dzielą się na połowy, a w kwadracie dodatkowo przecinają się pod kątem prostym.
- Obrócenie prostokąta lub kwadratu na kartce nie zmienia jego nazwy ani własności.
