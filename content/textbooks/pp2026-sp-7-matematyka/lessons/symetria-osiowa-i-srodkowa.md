---
title: 'Symetria osiowa i środkowa – w geometrii i architekturze'
requirements: ["kl7-8.3.2", "kl7-8.p1.1"]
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

Zapamiętaj prostą zasadę: **wielokąt foremny o $n$ bokach ma zawsze $n$ osi symetrii**, natomiast **środek symetrii ma wtedy i tylko wtedy, gdy liczba boków $n$ jest parzysta** (np. kwadrat, sześciokąt, ośmiokąt)!

## Symetria w układzie współrzędnych

W układzie współrzędnych odbijanie punktu $P(x, y)$ jest błyskawiczne:
- **Odbicie względem osi $OX$:** współrzędna $x$ zostaje bez zmian, a $y$ zmienia znak na przeciwny: $(x, y) \mapsto (x, -y)$.
- **Odbicie względem osi $OY$:** współrzędna $y$ zostaje bez zmian, a $x$ zmienia znak: $(x, y) \mapsto (-x, y)$.
- **Symetria środkowa względem początku układu $(0, 0)$:** obie współrzędne zmieniają znak na przeciwny: $(x, y) \mapsto (-x, -y)$.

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
answer: |-
  - a) Względem osi $OX$: $P_1(-4, -5)$.
  - b) Względem osi $OY$: $P_2(4, 5)$.
  - c) Względem punktu $(0, 0)$: $P_3(4, -5)$.

  Zauważ, że środek odcinka $P P_3$ ma współrzędne $\left(\frac{-4 + 4}{2}, \frac{5 + (-5)}{2}\right) = (0, 0)$ – idealnie!
```

```reveal
title: 'Zadanie 2 – rozeta o 12 płatkach'
prompt: 'Gotycka rozeta w oknie kościoła ma kształt idealnego koła podzielonego na $12$ identycznych, symetrycznych płatków rozmieszczonych równomiernie dookoła środka. a) Ile osi symetrii ma ta rozeta? b) Czy ma środek symetrii? c) Jaki jest kąt między dwoma sąsiednimi osiami symetrii?'
hint: 'Porównaj tę rozetę z dwunastokątem foremnym ($n = 12$): pełny kąt $360^\circ$ dzielimy na $2n$ równych części, bo przez każdy płatek i między każdą parą płatków przebiega oś!'
answer: |-
  - a) Rozeta o $12$ symetrycznych płatkach (tak jak $12$-kąt foremny) ma **$12$ osi symetrii** ($6$ przechodzi przez przeciwległe płatki, a $6$ między płatkami).
  - b) Ponieważ liczba płatków $12$ jest **parzysta**, po obrocie o $180^\circ$ każdy płatek trafia dokładnie na płatek naprzeciwko – rozeta **ma środek symetrii** (w samym środku koła).
  - c) $12$ prostych przechodzących przez jeden punkt dzieli pełny kąt $360^\circ$ na $24$ równe kąty, więc kąt między sąsiednimi osiami symetrii wynosi $360^\circ : 24 = 15^\circ$.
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
    explanation: 'Punkt $S$ jest środkiem odcinka $AA^\prime$, więc $|AA^\prime| = 2 \cdot |AS| = 2 \cdot 5\ \text{cm} = 10\ \text{cm}$.'
```

## Podsumowanie

- **Symetria osiowa** to odbicie względem prostej (osi symetrii), która jest symetralną odcinka łączącego punkt z jego obrazem.
- **Symetria środkowa** to obrót o $180^\circ$ wokół punktu (środka symetrii), który jest środkiem odcinka łączącego punkt z jego obrazem.
- Figura może być tylko osiowosymetryczna (np. trójkąt równoboczny, litera A), tylko środkowosymetryczna (np. ogólny równoległobok, litery N, S, Z) albo mieć oba rodzaje symetrii naraz (np. prostokąt, romb, kwadrat, sześciokąt foremny, litera H).
- Wielokąt foremny o $n$ bokach ma $n$ osi symetrii, a środek symetrii ma dokładnie wtedy, gdy $n$ jest liczbą parzystą.
- Analiza architektury i sztuki pokazuje, jak symetria i proporcje łączą matematykę z pięknem otoczenia.
