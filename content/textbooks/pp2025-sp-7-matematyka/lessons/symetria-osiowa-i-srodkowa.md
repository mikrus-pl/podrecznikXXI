---
title: 'Symetria osiowa i środkowa – w geometrii i architekturze'
requirements: ["kl7-8.XV.3", "kl7-8.XV.4"]
minutes: 45
status: szkic
goals:
  - 'odróżnisz symetrię osiową (odbicie w lustrze) od symetrii środkowej (obrót o 180 stopni),'
  - 'rozpoznasz i narysujesz figury osiowosymetryczne oraz środkowosymetryczne, wskazując ich osie i środek symetrii,'
  - 'zastosujesz symetrię w układzie współrzędnych dla punktów kratowych,'
  - 'przeprowadzisz matematyczną analizę wybranego dzieła architektury lub sztuki w ramach projektu edukacyjnego.'
keywords: [symetria osiowa, oś symetrii, symetria środkowa, środek symetrii, figura osiowosymetryczna, figura środkowosymetryczna, projekt architektoniczny]
---

## Test z kartą do gry i lustrem

Weź do ręki kartę do gry – na przykład króla pik albo szóstkę karo – i obróć ją na stole **do góry nogami** (o pół pełnego obrotu, czyli o $180^\circ$). Wygląda dokładnie tak samo! Teraz spróbuj złożyć tę samą kartę na pół wzdłuż pionowej linii pośrodku: oznaczenie rogu w lewym górnym narożniku wcale nie trafi na oznaczenie w prawym górnym narożniku (którego tam nie ma – drugie oznaczenie jest w prawym dolnym rogu!).

Właśnie na tej karcie kryje się różnica między dwoma rodzajami symetrii:
- **symetria osiowa** działa jak **lustro** lub złożenie kartki wzdłuż prostej (tak symetryczne są skrzydła motyla lub litera **A**),
- **symetria środkowa** działa jak **obrót o $180^\circ$** wokół jednego punktu (tak symetryczna jest karta do gry, wiatrak o dwóch łopatkach albo litery **N**, **S** i **Z**!).

```scene
model: matematyka/symetralna-i-dwusieczna
title: Lustro czy obrót o 180°?
caption: 'Ta sama litera L: raz odbita w osi (niebieski obraz), raz obrócona o 180° wokół punktu S (fioletowy). Suwak prowadzi przekształcenie, punkt A można przeciągać.'
height: 470
params: { widok: symetria, ax: 3, ay: -2 }
controls:
  - id: rodzaj
    label: Przekształcenie
    type: choice
    options: [{ value: oy, label: odbicie w osi }, { value: srodek, label: obrót o 180° }, { value: oba, label: oba naraz }]
  - { id: postep, label: Przebieg, type: slider, min: 0, max: 100, step: 5, value: 100, unit: "%" }
steps:
  - title: Figura i lustro
    text: 'Litera L stoi po prawej stronie niebieskiej prostej. Ta prosta będzie **lustrem** – osią symetrii.'
    state: { rodzaj: oy, postep: 0, ukryj: false, ax: 3, ay: -2 }
  - title: Odbicie w osi
    text: 'Każdy punkt trafia na drugą stronę osi, tak samo daleko od niej. Oś jest symetralną odcinka $AA^\prime$. Litera wygląda jak w lustrze.'
    state: { rodzaj: oy, postep: 100, ukryj: false, ax: 3, ay: -2 }
  - title: Zamiast lustra – punkt
    text: 'Teraz jest tylko punkt $S$. Figurę będziemy obracać wokół niego.'
    state: { rodzaj: srodek, postep: 0, ukryj: false, ax: 3, ay: -2 }
  - title: W połowie drogi
    text: 'Obrót o $90^\circ$ – to dopiero połowa.'
    state: { rodzaj: srodek, postep: 50, ukryj: false, ax: 3, ay: -2 }
  - title: Symetria środkowa
    text: 'Obrót o $180^\circ$: punkt $S$ jest środkiem odcinka $AA^\prime$. Litera stoi „do góry nogami”, ale nie jest lustrzanym odbiciem.'
    state: { rodzaj: srodek, postep: 100, ukryj: false, ax: 3, ay: -2 }
  - title: Dwa różne obrazy
    text: 'Niebieski obraz to odbicie w osi, fioletowy – obrót o $180^\circ$. Z tej samej figury powstały dwa różne obrazy.'
    state: { rodzaj: oba, postep: 100, ukryj: false, ax: 3, ay: -2 }
  - title: Twoja kolej
    text: 'Przeciągnij punkt $A$ i przesuwaj suwak. Sprawdź, co się dzieje, gdy $A$ leży na osi.'
    state: { rodzaj: oba, postep: 100, ukryj: false, ax: 2, ay: 4 }
parts:
  - id: figura
    name: Figura wyjściowa
    text: 'Litera L – nie ma żadnej osi ani środka symetrii, więc dobrze widać, co robi z nią każde przekształcenie.'
  - id: punkt
    name: Punkt A
    text: 'Róg litery. Przeciągnij go po punktach kratowych – figura pójdzie za nim.'
  - id: os-symetrii
    name: Oś symetrii
    text: 'Prosta-lustro. Jest symetralną odcinka łączącego punkt z jego obrazem.'
  - id: srodek-symetrii
    name: Środek symetrii S
    text: 'Punkt, wokół którego obracamy o $180^\circ$. Jest środkiem odcinka łączącego punkt z jego obrazem.'
  - id: obraz
    name: Obraz figury
    text: 'Niebieski – po odbiciu w osi, fioletowy – po obrocie o $180^\circ$.'
```

```callout
kind: definicja
title: 'Figura osiowosymetryczna i środkowosymetryczna'
text: |-
  - **Symetria osiowa względem prostej $l$:** punkty $A$ i $A'$ są symetryczne względem prostej $l$, gdy prosta $l$ jest **symetralną odcinka $AA'$** (czyli $l \perp AA'$ i oba punkty leżą w równej odległości po przeciwnych stronach prostej $l$). Jeśli po odbiciu względem prostej $l$ cała figura nakłada się na siebie, nazywamy ją **osiowosymetryczną**, a prostą $l$ – jej **osią symetrii**.
  - **Symetria środkowa względem punktu $S$:** punkty $A$ i $A'$ są symetryczne względem punktu $S$, gdy **$S$ jest środkiem odcinka $AA'$** (obrót o $180^\circ$ wokół $S$). Jeśli po takim obrocie figura nakłada się na siebie, nazywamy ją **środkowosymetryczną**, a punkt $S$ – jej **środkiem symetrii**.
```

## Wielki test wielkich liter alfabetu

Najprostszy sposób, by błyskawicznie wyćwiczyć oko, to spojrzeć na proste, drukowane wielkie litery alfabetu. Sprawdź każdą z nich: czy można przyłożyć lusterko (oś pionowa lub pozioma), oraz czy po obróceniu ekranu do góry nogami litera pozostaje identyczna!

| litery (prosty krój drukowany) | osie symetrii | środek symetrii | rodzaj symetrii |
|---|---:|---:|---|
| **A, M, T, U, V, W, Y** | $1$ (pionowa) | brak | wyłącznie osiowosymetryczne |
| **C, D, E, K** | $1$ (pozioma) | brak | wyłącznie osiowosymetryczne |
| **N, S, Z** | $0$ | tak ($1$) | **wyłącznie środkowosymetryczne!** |
| **H, I, O, X** | co najmniej $2$ (pionowa i pozioma) | tak ($1$) | **osiowo- i środkowosymetryczne naraz** |
| **F, G, J, L, P, R** | $0$ | brak | niesymetryczne |

```callout
kind: uwaga
title: 'Jedna symetria nie wymusza drugiej!'
text: |-
  Bardzo częsty błąd to przekonanie, że każda figura z osią symetrii ma też środek symetrii (albo odwrotnie). To **nieprawda**!
  - **Trójkąt równoboczny** ma aż **$3$ osie symetrii**, ale **nie ma środka symetrii** – po obróceniu o $180^\circ$ jego czubek wskazuje w dół zamiast w górę!
  - **Równoległobok** (niebędący prostokątem ani rombem) ma **środek symetrii** (punkt przecięcia przekątnych), ale **nie ma ani jednej osi symetrii**!
```

## Osie i środek symetrii w znanych figurach geometrycznych

Poniższa tabela porządkuje wszystkie najważniejsze figury płaskie z klasy VII. Zwróć uwagę na piękną regułę dla wielokątów foremnych!

| figura | liczba osi symetrii | czy ma środek symetrii? | gdzie leży środek symetrii? |
|---|---:|---|---|
| odcinek | $2$ (symetralna i prosta zawierająca odcinek) | **tak** | środek odcinka |
| trójkąt równoramienny (nierównoboczny) | $1$ | **nie** | brak |
| trójkąt równoboczny | $3$ | **nie** | brak |
| trapez równoramienny (nieprostokątny) | $1$ | **nie** | brak |
| równoległobok (ogólny) | $0$ | **tak** | przecięcie przekątnych |
| prostokąt (niekwadrat) | $2$ | **tak** | przecięcie przekątnych |
| romb (niekwadrat) | $2$ (przekątne) | **tak** | przecięcie przekątnych |
| kwadrat | $4$ | **tak** | przecięcie przekątnych |
| pięciokąt foremny | $5$ | **nie** | brak ($5$ to liczba nieparzysta) |
| sześciokąt foremny | $6$ | **tak** | środek okręgu opisanego ($6$ parzyste) |
| koło i okrąg | nieskończenie wiele (każda prosta przez środek) | **tak** | środek koła / okręgu |

```scene
model: matematyka/symetralna-i-dwusieczna
title: Osie i środek symetrii wielokąta foremnego
caption: 'Niebieskie linie to osie symetrii. Suwak obraca fioletową kopię wokół środka – po 180° widać, czy wielokąt ma środek symetrii. Kropka pilnuje jednego wierzchołka.'
height: 460
params: { widok: foremny, pokaz: osie, srodek: false }
controls:
  - id: n
    label: Liczba boków
    type: choice
    options: [{ value: 3, label: '3' }, { value: 4, label: '4' }, { value: 5, label: '5' }, { value: 6, label: '6' }, { value: 8, label: '8' }]
  - { id: obrot, label: Obrót kopii, type: slider, min: 0, max: 180, step: 15, value: 0, unit: "°" }
steps:
  - title: Trójkąt równoboczny
    text: 'Ma $3$ osie symetrii. Każda przechodzi przez wierzchołek i środek przeciwległego boku.'
    state: { n: 3, obrot: 0, srodek: false }
  - title: Obrót o 180°
    text: 'Po obrocie czubek wskazuje w dół. Kopia nie pokrywa się z trójkątem – **środka symetrii nie ma**.'
    state: { n: 3, obrot: 180, srodek: false }
  - title: Kwadrat
    text: '$4$ osie: dwie przez środki boków i dwie wzdłuż przekątnych.'
    state: { n: 4, obrot: 0, srodek: false }
  - title: Kwadrat po obrocie
    text: 'Po obrocie o $180^\circ$ kwadrat nakłada się na siebie. Ma środek symetrii – punkt przecięcia przekątnych.'
    state: { n: 4, obrot: 180, srodek: false }
  - title: Pięciokąt foremny
    text: '$5$ osi symetrii. A środek symetrii? Spróbuj przewidzieć, zanim przejdziesz dalej.'
    state: { n: 5, obrot: 0, srodek: false }
  - title: Pięciokąt po obrocie
    text: 'Wierzchołek trafił na środek boku. Środka symetrii nie ma.'
    state: { n: 5, obrot: 180, srodek: false }
  - title: Sześciokąt foremny
    text: '$6$ osi, a po obrocie o $180^\circ$ nakłada się na siebie – ma środek symetrii.'
    state: { n: 6, obrot: 180, srodek: false }
  - title: Reguła
    text: 'Wielokąt foremny o $n$ bokach ma $n$ osi symetrii. Środek symetrii ma tylko wtedy, gdy $n$ jest parzyste.'
    state: { n: 8, obrot: 0, srodek: true }
parts:
  - id: wielokat
    name: Wielokąt foremny
    text: 'Wszystkie boki równe i wszystkie kąty równe.'
  - id: osie
    name: Osie symetrii
    text: 'Jest ich tyle, ile boków. Przechodzą przez wierzchołki albo środki boków.'
  - id: obrocony
    name: Obrócona kopia
    text: 'Jeśli po obrocie o $180^\circ$ pokrywa się z wielokątem, to środek jest środkiem symetrii.'
  - id: srodek-symetrii
    name: Środek wielokąta
    text: 'Punkt przecięcia osi. Środkiem symetrii jest tylko przy parzystej liczbie boków.'
```

Zapamiętaj prostą zasadę: **wielokąt foremny o $n$ bokach ma zawsze $n$ osi symetrii**, natomiast **środek symetrii ma wtedy i tylko wtedy, gdy liczba boków $n$ jest parzysta** (np. kwadrat, sześciokąt, ośmiokąt)!

## Symetria w układzie współrzędnych

W układzie współrzędnych odbijanie punktu $P(x, y)$ jest błyskawiczne:
- **Odbicie względem osi $OX$:** współrzędna $x$ zostaje bez zmian, a $y$ zmienia znak na przeciwny: $(x, y) \mapsto (x, -y)$.
- **Odbicie względem osi $OY$:** współrzędna $y$ zostaje bez zmian, a $x$ zmienia znak: $(x, y) \mapsto (-x, y)$.
- **Symetria środkowa względem początku układu $(0, 0)$:** obie współrzędne zmieniają znak na przeciwny: $(x, y) \mapsto (-x, -y)$.

```scene
model: matematyka/symetralna-i-dwusieczna
title: Symetria punktu A(3, −2) w układzie współrzędnych
caption: 'Wybierz rodzaj symetrii i patrz na współrzędne obrazu. Punkt A (róg litery L) można przeciągać po prawej stronie osi OY.'
height: 470
params: { widok: symetria, ax: 3, ay: -2 }
controls:
  - id: rodzaj
    label: Symetria względem
    type: choice
    options: [{ value: ox, label: osi OX }, { value: oy, label: osi OY }, { value: srodek, label: 'punktu (0, 0)' }]
  - { id: postep, label: Przebieg, type: slider, min: 0, max: 100, step: 5, value: 100, unit: "%" }
steps:
  - title: Punkt A
    text: 'Punkt $A(3, -2)$ to róg litery L. Odbijemy go względem osi $OX$. Gdzie trafi? Najpierw spróbuj przewidzieć.'
    state: { rodzaj: ox, postep: 0, ukryj: true, ax: 3, ay: -2 }
  - title: Względem osi OX
    text: '$A^\prime(3, 2)$: pierwsza współrzędna zostaje, druga zmienia znak.'
    state: { rodzaj: ox, postep: 100, ukryj: false, ax: 3, ay: -2 }
  - title: Względem osi OY
    text: '$A^\prime(-3, -2)$: teraz znak zmienia pierwsza współrzędna, druga zostaje.'
    state: { rodzaj: oy, postep: 100, ukryj: false, ax: 3, ay: -2 }
  - title: Względem punktu (0, 0)
    text: '$A^\prime(-3, 2)$: obrót o $180^\circ$ zmienia **oba** znaki.'
    state: { rodzaj: srodek, postep: 100, ukryj: false, ax: 3, ay: -2 }
  - title: Twoja kolej
    text: 'Przeciągnij $A$ w inne miejsce i przełączaj rodzaj symetrii. Najpierw przewiduj współrzędne, potem sprawdzaj.'
    state: { rodzaj: srodek, postep: 100, ukryj: false, ax: 2, ay: 3 }
parts:
  - id: punkt
    name: Punkt A
    text: 'Przeciągnij go po punktach kratowych (po prawej stronie osi $OY$).'
  - id: obraz
    name: Obraz A′
    text: 'Punkt symetryczny do $A$ – jego współrzędne różnią się od współrzędnych $A$ tylko znakami.'
  - id: os-symetrii
    name: Oś symetrii
    text: 'Oś układu, względem której odbijamy.'
  - id: srodek-symetrii
    name: Środek symetrii
    text: 'Początek układu $(0, 0)$ – środek odcinka $AA^\prime$.'
```

Na przykład dla punktu $A(3, -2)$: odbicie względem osi $OX$ daje $(3, 2)$, względem osi $OY$ daje $(-3, -2)$, a symetria względem punktu $(0, 0)$ daje $(-3, 2)$.

## Projekt: matematyczna analiza architektury lub dzieła sztuki

Od starożytnych świątyń po współczesne mosty i ludowe wycinanki – architekci i artyści od tysięcy lat posługują się symetrią, proporcją i geometrią, aby tworzyć harmonijne formy. Czas spojrzeć na wybrane dzieło oczami matematyka!

```steps
title: 'Przewodnik projektu: matematyka w architekturze lub sztuce'
steps:
  - icon: '🏛️'
    title: 'Krok 1 – wybierz obiekt do analizy'
    text: 'Wybierz jedno konkretne dzieło: np. **rozetę gotycką** (katedra we Wrocławiu lub w Poznaniu), fasadę **Pałacu w Wilanowie** lub **Sukiennic w Krakowie**, historyczną posadzkę mozaikową, **wycinankę łowicką**, witraż albo znany most w Twojej okolicy. Zrób własne zdjęcie lub znajdź wyraźną fotografię na wprost (bez skosu!).'
  - icon: '📐'
    title: 'Krok 2 – znajdź symetrie i figury geometryczne'
    text: 'Nanieś na wydruk lub w prostym programie graficznym wszystkie **osie symetrii** (jednym kolorem) oraz ewentualny **środek symetrii** (drugim kolorem). Wypisz, jakie wielokąty, łuki lub powtarzające się moduły budują cały obiekt.'
  - icon: '🧮'
    title: 'Krok 3 – wykonaj obliczenia matematyczne'
    text: 'Policz konkretne własności obiektu: np. liczbę osi symetrii rozety (czy ma $8$, $12$ czy $16$ ramion? Jaki jest kąt między sąsiednimi osiami?), stosunek szerokości fasady do jej wysokości, skalę rysunku albo jaki procent powierzchni fasady zajmują okna.'
  - icon: '🔎'
    title: 'Krok 4 – poszukaj celowych odstępstw od symetrii'
    text: 'Zaskakująco często artyści celowo łamią idealną symetrię (np. dwie różniące się wieże Kościoła Mariackiego w Krakowie albo jeden asymetryczny szczegół na obrazie). Sprawdź, czy Twój obiekt ma idealną symetrię, czy tylko przybliżoną, i zastanów się dlaczego.'
  - icon: '🎤'
    title: 'Krok 5 – przygotuj prezentację wyników'
    text: 'Stwórz plakat lub 4–5 slajdów: 1) zdjęcie z naniesioną geometrią, 2) opis symetrii (osiowa / środkowa / obie), 3) Twoje obliczenia z jednostkami, 4) najciekawszy wniosek dla klasy.'
done: 'Projekt gotowy do prezentacji!'
```

## Poćwicz w praktyce

```match
title: 'Dopasuj figurę do opisu jej symetrii'
pairs:
  - { left: 'równoległobok niebędący prostokątem ani rombem', right: '0 osi symetrii, 1 środek symetrii' }
  - { left: 'trójkąt równoboczny', right: '3 osie symetrii, brak środka symetrii' }
  - { left: 'romb niebędący kwadratem', right: '2 osie symetrii, 1 środek symetrii' }
  - { left: 'kwadrat', right: '4 osie symetrii, 1 środek symetrii' }
  - { left: 'trapez równoramienny niebędący prostokątem', right: '1 oś symetrii, brak środka symetrii' }
```

```reveal
title: 'Zadanie 1 – punkty symetryczne w układzie współrzędnych'
prompt: 'Dany jest punkt $P(-4, 5)$. Podaj współrzędne punktu symetrycznego do $P$: a) względem osi $OX$, b) względem osi $OY$, c) względem początku układu współrzędnych $(0, 0)$.'
hint: 'Oś $OX$ zmienia znak drugiej współrzędnej, oś $OY$ – pierwszej, a punkt $(0, 0)$ zmienia oba znaki.'
idea: 'Punkt symetryczny względem osi leży po drugiej stronie osi, w tej samej odległości od niej – jak odbicie w lustrze. Pierwsza współrzędna mówi, jak daleko punkt jest na lewo lub prawo od osi $OY$, druga – jak wysoko nad osią $OX$ lub pod nią.'
parts:
  - label: 'a) względem osi $OX$'
    steps:
      - eq: 'P(-4, 5)'
        op: 'Zostawiamy $x$, zmieniamy znak $y$'
        why: 'Oś $OX$ jest pozioma. Odbicie przenosi punkt pionowo na drugą stronę osi: z $5$ jednostek nad osią na $5$ jednostek pod nią. W poziomie punkt się nie przesuwa, więc $x = -4$ zostaje.'
    final: 'P(-4, 5) \mapsto P_1(-4, -5)'
  - label: 'b) względem osi $OY$'
    steps:
      - eq: 'P(-4, 5)'
        op: 'Zostawiamy $y$, zmieniamy znak $x$'
        why: 'Oś $OY$ jest pionowa. Odbicie przenosi punkt poziomo: z $4$ jednostek na lewo od osi na $4$ jednostki na prawo. Wysokość $y = 5$ się nie zmienia.'
    final: 'P(-4, 5) \mapsto P_2(4, 5)'
  - label: 'c) względem punktu $(0, 0)$'
    steps:
      - eq: 'P(-4, 5)'
        op: 'Zmieniamy znaki obu współrzędnych'
        why: 'Obraz leży po przeciwnej stronie środka $(0, 0)$, w tej samej odległości od niego. Tak samo zadziała odbicie najpierw w osi $OX$, a potem w osi $OY$ – a każde z nich zmienia znak jednej współrzędnej.'
    final: 'P(-4, 5) \mapsto P_3(4, -5)'
result: 'Szukane punkty to: a) **$P_1(-4, -5)$**, b) **$P_2(4, 5)$**, c) **$P_3(4, -5)$**. Sprawdzenie c): środek symetrii leży w połowie odcinka $PP_3$, a współrzędne środka odcinka to średnie współrzędnych końców: $\left(\frac{-4 + 4}{2}, \frac{5 + (-5)}{2}\right) = (0, 0)$ – zgadza się.'
```

```reveal
title: 'Zadanie 2 – rozeta o 12 płatkach'
prompt: 'Gotycka rozeta w oknie kościoła ma kształt idealnego koła podzielonego na $12$ identycznych, symetrycznych płatków rozmieszczonych równomiernie dookoła środka. a) Ile osi symetrii ma ta rozeta? b) Czy ma środek symetrii? c) Jaki jest kąt między dwoma sąsiednimi osiami symetrii?'
hint: 'Porównaj tę rozetę z dwunastokątem foremnym ($n = 12$): pełny kąt $360^\circ$ dzielimy na $2n$ równych części, bo przez każdy płatek i między każdą parą płatków przebiega oś!'
idea: 'Rozeta z $12$ jednakowymi płatkami, rozmieszczonymi równo wokół środka, zachowuje się jak dwunastokąt foremny ($n = 12$) – ma te same osie i ten sam środek symetrii.'
parts:
  - label: 'a) Ile osi symetrii?'
    idea: 'Oś symetrii przechodzi przez środek koła: albo przecina na pół dwa przeciwległe płatki, albo biegnie szczelinami między płatkami. $12$ płatków tworzy $6$ par przeciwległych płatków, a $12$ szczelin – $6$ par przeciwległych szczelin.'
    final: '6 + 6 = 12'
  - label: 'b) Czy ma środek symetrii?'
    idea: 'Środek symetrii to punkt, wokół którego obrót o $180^\circ$ nakłada figurę na nią samą. Liczba płatków $12$ jest **parzysta**, więc każdy płatek ma płatek dokładnie naprzeciwko i po obrocie o $180^\circ$ trafia właśnie na niego. Rozeta **ma środek symetrii** – w samym środku koła.'
    final: '12 : 2 = 6 \text{ par płatków naprzeciw siebie}'
  - label: 'c) Kąt między sąsiednimi osiami'
    idea: 'Każda z $12$ osi przechodzi przez środek na wylot, więc wychodzą z niego dwie jej półproste. Wszystkie razem dzielą kąt pełny $360^\circ$ na równe części.'
    steps:
      - eq: '2 \cdot 12 = 24'
        op: 'Dzielimy kąt pełny na $24$ równe części'
        why: 'Płatki są jednakowe i rozmieszczone równo, więc osie też – wszystkie kąty między sąsiednimi półprostymi są równe.'
    final: '360^\circ : 24 = 15^\circ'
result: 'a) **$12$ osi symetrii**, b) **tak, ma środek symetrii**, c) kąt między sąsiednimi osiami wynosi **$15^\circ$**.'
```

## Sprawdź się

```quiz
title: 'Symetria osiowa i środkowa'
questions:
  - question: 'Która z poniższych liter (pisanych prostym drukiem) ma środek symetrii, ale NIE MA żadnej osi symetrii?'
    options:
      - text: 'Litera **N**'
        correct: true
      - text: 'Litera **H**'
        feedback: 'Litera H ma środek symetrii, ale ma też dwie osie symetrii (pionową i poziomą).'
      - text: 'Litera **A**'
        feedback: 'Litera A ma pionową oś symetrii, ale nie ma środka symetrii (do góry nogami wygląda jak V z poprzeczką).'
      - text: 'Litera **O**'
        feedback: 'Litera O ma zarówno środek symetrii, jak i osie symetrii.'
    explanation: 'Litera N po obróceniu o $180^\circ$ wygląda identycznie, natomiast żadne odbicie w lustrze nie nakłada jej na siebie.'
  - question: 'Która z poniższych figur NIE MA środka symetrii?'
    options:
      - text: 'Pięciokąt foremny'
        correct: true
      - text: 'Sześciokąt foremny'
        feedback: 'Sześciokąt foremny ma parzystą liczbę boków, więc posiada środek symetrii.'
      - text: 'Równoległobok'
        feedback: 'Każdy równoległobok ma środek symetrii w punkcie przecięcia przekątnych.'
      - text: 'Romb'
        feedback: 'Romb jest równoległobokiem – jego środek symetrii to punkt przecięcia przekątnych.'
    explanation: 'Wielokąt foremny ma środek symetrii wyłącznie dla parzystej liczby boków. Po obrocie pięciokąta foremnego o $180^\circ$ wierzchołek trafia na środek boku.'
  - question: 'Ile osi symetrii ma prostokąt o bokach $4\ \text{cm}$ i $7\ \text{cm}$?'
    options:
      - text: '$2$'
        correct: true
      - text: '$4$'
        feedback: 'Aż $4$ osie ma kwadrat! W prostokącie o różnych bokach przekątne NIE są osiami symetrii (spróbuj złożyć kartkę A4 po przekątnej – rogi nie trafią na siebie!).'
      - text: '$1$'
      - text: '$0$'
    explanation: 'Prostokąt (niebędący kwadratem) ma dokładnie $2$ osie symetrii – są to symetralne jego boków.'
  - question: 'Punkt $B$ jest symetryczny do punktu $A(2, -6)$ względem początku układu współrzędnych $(0, 0)$. Jakie współrzędne ma punkt $B$?'
    options:
      - text: '$(-2, 6)$'
        correct: true
      - text: '$(2, 6)$'
        feedback: 'To odbicie względem osi $OX$, a nie symetria środkowa względem $(0, 0)$.'
      - text: '$(-2, -6)$'
        feedback: 'To odbicie względem osi $OY$.'
      - text: '$(-6, 2)$'
    explanation: 'W symetrii środkowej względem punktu $(0, 0)$ obie współrzędne zmieniają znak na przeciwny: $(2, -6) \mapsto (-2, 6)$.'
  - question: 'Jeśli punkt $A^\prime$ jest obrazem punktu $A$ w symetrii środkowej względem punktu $S$, a odcinek $AS$ ma długość $5\ \text{cm}$, to długość odcinka $AA^\prime$ wynosi:'
    options:
      - text: '$10\ \text{cm}$'
        correct: true
      - text: '$5\ \text{cm}$'
        feedback: '$5\ \text{cm}$ to odległość od $A$ do środka $S$. Po drugiej stronie $S$ znajduje się jeszcze drugie $5\ \text{cm}$ do punktu $A^\prime$!'
      - text: '$2{,}5\ \text{cm}$'
      - text: 'Nie można tego określić'
    explanation: |
      Punkt $S$ jest środkiem odcinka $AA^\prime$, więc cały odcinek jest dwa razy dłuższy od odcinka $AS$:

      $$
      |AA^\prime| = 2 \cdot |AS|
      $$

      Podstawiamy $|AS| = 5\ \text{cm}$:

      $$
      |AA^\prime| = 2 \cdot 5\ \text{cm}
      $$

      $$
      |AA^\prime| = 10\ \text{cm}
      $$
```

## Podsumowanie

- **Symetria osiowa** to odbicie względem prostej (osi symetrii), która jest symetralną odcinka łączącego punkt z jego obrazem.
- **Symetria środkowa** to obrót o $180^\circ$ wokół punktu (środka symetrii), który jest środkiem odcinka łączącego punkt z jego obrazem.
- Figura może być tylko osiowosymetryczna (np. trójkąt równoboczny, litera A), tylko środkowosymetryczna (np. ogólny równoległobok, litery N, S, Z) albo mieć oba rodzaje symetrii naraz (np. prostokąt, romb, kwadrat, sześciokąt foremny, litera H).
- Wielokąt foremny o $n$ bokach ma $n$ osi symetrii, a środek symetrii ma dokładnie wtedy, gdy $n$ jest liczbą parzystą.
- Analiza architektury i sztuki pokazuje, jak symetria i proporcje łączą matematykę z pięknem otoczenia.
