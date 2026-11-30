---
title: 'Pole trójkąta'
requirements: ["kl4-6.4.14", "kl4-6.4.13"]
minutes: 45
status: szkic
goals:
  - wyprowadzisz wzór na pole trójkąta, składając dwa identyczne trójkąty w równoległobok,
  - obliczysz pole trójkąta ostrokątnego, prostokątnego oraz rozwartokątnego (także gdy wysokość spada na przedłużenie boku),
  - wyznaczysz brakującą podstawę lub wysokość trójkąta, gdy znasz jego pole.
keywords: [pole trójkąta, podstawa trójkąta, wysokość trójkąta, trójkąt prostokątny, trójkąt rozwartokątny]
---

## Kolorowe proporczyki na dzień sportu

Filip i Pola przygotowują girlandę z trójkątnych proporczyków na szkolny turniej. Pola wycięła z kolorowego brystolu prostokątny pasek o wymiarach $20\text{ cm}$ na $12\text{ cm}$ i przecięła go nożyczkami wzdłuż przekątnej. W jednej chwili dostała **dwa identyczne trójkąty prostokątne**!

Od razu widać, jakie pole ma każdy z nich: cały prostokąt ma $20 \cdot 12 = 240\text{ cm}^2$, więc jeden trójkąt ma dokładnie połowę, czyli $120\text{ cm}^2$.

Ale Filip woli proporczyki w kształcie zwykłego trójkąta – bez kąta prostego. Czy **każdy** trójkąt, nawet bardzo dziwnie pochylony i rozwartokątny, jest dokładnie połową jakiejś znanej figury? Sprawdźmy!

## Dwa identyczne trójkąty tworzą równoległobok

```scene
model: matematyka/laboratorium-pol
title: Dwa trójkąty – jeden równoległobok
caption: 'Przesuń suwak obrotu. Wierzchołek C możesz przeciągnąć – sprawdź trójkąt prostokątny i rozwartokątny.'
height: 440
params: { figura: trojkat, a: 6, h: 4, cmin: -3, cmax: 9 }
controls:
  - { id: ruch, label: Obróć kopię, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
  - { id: c, label: Wierzchołek C, type: slider, min: -3, max: 9, step: 0.5, value: 2 }
steps:
  - title: Trójkąt
    text: 'Trójkąt o podstawie $a = 6\text{ cm}$ (niebieska) i wysokości $h = 4\text{ cm}$ (fioletowa).'
    state: { ruch: 0, c: 2 }
  - title: Identyczna kopia
    text: 'Na trójkącie leży jego dokładna **kopia** (zielona). Za chwilę ją obrócimy.'
    focus: kopia
    state: { ruch: 0, c: 2 }
  - title: Pół obrotu
    text: 'Kopia obraca się wokół środka boku $BC$. Tu zatrzymaliśmy ją po $90^\circ$.'
    state: { ruch: 50, c: 2 }
  - title: Powstał równoległobok
    text: 'Po obrocie o $180^\circ$ dwa trójkąty tworzą **równoległobok** o podstawie $a$ i wysokości $h$. Jego pole to $6 \cdot 4 = 24\text{ cm}^2$, więc jeden trójkąt ma połowę: $12\text{ cm}^2$.'
    state: { ruch: 100, c: 2 }
  - title: Trójkąt rozwartokątny
    text: 'Wierzchołek $C$ wyjechał za $B$ – wysokość spada na przedłużenie podstawy. Dwa trójkąty i tak składają się w równoległobok o podstawie $6\text{ cm}$: pole wciąż $12\text{ cm}^2$.'
    state: { ruch: 100, c: 8 }
  - title: Trójkąt prostokątny
    text: 'Gdy $C$ stoi nad $A$, dwa trójkąty prostokątne składają się w **prostokąt** – jak pasek brystolu Poli przecięty wzdłuż przekątnej.'
    state: { ruch: 100, c: 0 }
parts:
  - id: podstawa
    name: Podstawa a
    text: 'Bok $AB$, na który opuszczamy wysokość. Do wzoru wstawiamy tylko ten bok, bez przedłużenia.'
  - id: wysokosc
    name: Wysokość h
    text: 'Odcinek z $C$ prostopadły do podstawy (albo do jej przedłużenia).'
  - id: kopia
    name: Kopia trójkąta
    text: 'Drugi, identyczny trójkąt obrócony o $180^\circ$. Razem z pierwszym tworzy równoległobok $a \cdot h$.'
  - id: wierzcholek
    name: Wierzchołek C
    text: 'Przeciągnij go po kratce – zobaczysz, że składanie działa dla każdego trójkąta.'
  - id: przedluzenie
    name: Przedłużenie podstawy
    text: 'Linia pomocnicza w trójkącie rozwartokątnym. Nie dodajemy jej do podstawy!'
  - id: wzor
    name: Rachunek
    text: 'Dwa trójkąty to $a \cdot h$, jeden trójkąt to połowa: $P = \frac{a \cdot h}{2}$.'
```

```steps
title: Skąd bierze się wzór na pole dowolnego trójkąta?
steps:
  - icon: 🔺
    text: 'Weź dowolny trójkąt (ostrokątny, prostokątny lub rozwartokątny) o podstawie $a$ i opuszczonej na nią wysokości $h$.'
  - icon: ✂️
    text: 'Wytnij jego **dokładną kopię** – drugi, identyczny trójkąt.'
  - icon: 🔄
    text: 'Obróć drugi trójkąt do góry nogami (o pół obrotu, czyli $180^\circ$) i przyłóż go wzdłuż jednego z ukośnych boków.'
  - icon: ▱
    text: 'Powstał **równoległobok**! Ma on dokładnie taką samą podstawę $a$ oraz tę samą wysokość $h$ co nasz trójkąt (a w przypadku trójkąta prostokątnego powstaje wręcz prostokąt!).'
  - title: Gotowy wzór na pole trójkąta
    text: 'Pole całego równoległoboku wynosi $a \cdot h$. Ponieważ złożyły się na niego dwa identyczne trójkąty, pole **jednego trójkąta** to dokładnie połowa: $P = \frac{a \cdot h}{2}$.'
done: Teraz dzielenie przez 2 jest zupełnie oczywiste!
```

```callout
kind: zapamietaj
title: Wzór na pole trójkąta
text: |
  Pole trójkąta o podstawie $a$ i wysokości $h$ opuszczonej na tę podstawę (lub jej przedłużenie) wynosi:

  $$
  P = \frac{a \cdot h}{2}
  $$

  Możesz też zapisać ten wzór jako $P = \frac{1}{2} \cdot a \cdot h$. W **trójkącie prostokątnym** o przyprostokątnych $a$ i $b$ jedna przyprostokątna jest podstawą, a druga od razu wysokością, więc $P = \frac{a \cdot b}{2}$!
```

## Dwie ważne sprawy: skracanie i trójkąt rozwartokątny

### 1. Sprytne skracanie przez 2 oszczędza liczenie

Załóżmy, że chcesz obliczyć pole trójkąta o podstawie $a = 14\text{ cm}$ i wysokości $h = 9\text{ cm}$. Nie musisz najpierw mnożyć $14 \cdot 9 = 126$ i dopiero dzielić przez $2$! Jeśli **któraś** z liczb jest parzysta, podziel ją przez $2$ od razu na początku:

```derivation
title: 'Przykład 1 – skracanie przez $2$ przed mnożeniem'
intro: 'Trójkąt ma podstawę $a = 14\text{ cm}$ i wysokość $h = 9\text{ cm}$.'
steps:
  - label: 'Krok 1 – Podstawienie do wzoru'
    eq: 'P = \frac{14 \cdot 9}{2}'
    op: 'Skracamy parzyste $14$ przez $2$'
    why: 'Zamiast najpierw liczyć duże mnożenie $14 \cdot 9$, od razu dzielimy $14 : 2 = 7$.'
  - label: 'Krok 2 – Mnożenie prostszych liczb'
    eq: 'P = 7 \cdot 9 = 63\text{ cm}^2'
result: 'Pole trójkąta wynosi **$63\text{ cm}^2$**.'
```

A jeśli **obie** liczby są nieparzyste, np. $a = 5\text{ cm}$ i $h = 7\text{ cm}$? Wtedy mnożymy normalnie i dzielimy przez $2$, zapisując wynik jako ułamek dziesiętny lub liczbę mieszaną:

```derivation
title: 'Przykład 2 – gdy obie liczby są nieparzyste'
intro: 'Trójkąt ma podstawę $a = 5\text{ cm}$ i wysokość $h = 7\text{ cm}$.'
steps:
  - label: 'Krok 1 – Podstawienie do wzoru'
    eq: 'P = \frac{5 \cdot 7}{2}'
    op: 'Mnożymy licznik'
    why: 'Ani $5$, ani $7$ nie dzieli się bez reszty przez $2$, więc najpierw obliczamy iloczyn w liczniku.'
  - label: 'Krok 2 – Zapis w postaci ułamka'
    eq: 'P = \frac{35}{2}\text{ cm}^2'
    op: 'Dzielimy $35$ przez $2$'
    why: 'Połowa z $34$ to $17$, a połowa pozostałej jedynki to $0{,}5$ (czyli $\frac{1}{2}$).'
  - label: 'Krok 3 – Wynik końcowy'
    eq: 'P = 17{,}5\text{ cm}^2'
    note: 'Wynik można też zapisać jako liczbę mieszaną: $17\frac{1}{2}\text{ cm}^2$.'
result: 'Pole trójkąta wynosi **$17{,}5\text{ cm}^2$** (czyli $17\frac{1}{2}\text{ cm}^2$).'
```

### 2. Uwaga na przedłużenie boku w trójkącie rozwartokątnym!

Gdy wysokość $h$ spada poza trójkąt (na przerywane przedłużenie podstawy $a$), wielu uczniów kusi, żeby dodać długość tego przerywanego przedłużenia do podstawy $a$. **Nie rób tego!**

```callout
kind: uwaga
title: Do wzoru wstawiaj TYLKO bok trójkąta, bez przedłużenia!
text: |
  Wyobraź sobie, że do trójkąta rozwartokątnego o podstawie $a = 6\text{ cm}$ i wysokości zewnętrznej $h = 4\text{ cm}$ dokładasz drugi identyczny trójkąt obrócony do góry nogami. Powstały równoległobok ma podstawę równą dokładnie **$6\text{ cm}$** – przerywana linia pomocnicza nie należy do figury!

  Dlatego pole wynosi $P = \frac{6 \cdot 4}{2} = 12\text{ cm}^2$, niezależnie od tego, jak długie było przedłużenie boku!
```

## Niesamowity efekt przesuwania wierzchołka

```scene
model: matematyka/laboratorium-pol
title: Wierzchołek na szynie
caption: 'Przeciągnij wierzchołek C po górnej szynie (albo przesuń suwak) i patrz na pole pod rysunkiem.'
height: 440
params: { figura: wysokosc, a: 6, h: 4, cmin: -4, cmax: 10 }
controls:
  - { id: c, label: Położenie wierzchołka C, type: slider, min: -4, max: 10, step: 0.5, value: 3 }
steps:
  - title: Trójkąt równoramienny
    text: 'Podstawa $AB = 6\text{ cm}$ leży na dolnej szynie, wierzchołek $C$ – na górnej, $4\text{ cm}$ wyżej.'
    state: { c: 3 }
  - title: Trójkąt prostokątny
    text: 'Wózek dojechał nad $B$: trójkąt jest prostokątny. Pole – bez zmian.'
    state: { c: 6 }
  - title: Trójkąt rozwartokątny
    text: 'Wózek jedzie dalej. Wysokość spada na przedłużenie podstawy, a pole wciąż wynosi $12\text{ cm}^2$.'
    state: { c: 9.5 }
  - title: W drugą stronę
    text: 'Za wierzchołkiem $A$ jest tak samo: ta sama podstawa, ta sama odległość szyn, to samo pole.'
    state: { c: -3.5 }
parts:
  - id: prosta
    name: Górna szyna
    text: 'Prosta równoległa do podstawy. Każdy jej punkt jest $4\text{ cm}$ nad podstawą.'
  - id: wierzcholek
    name: Wierzchołek C
    text: 'Siedzi na wózku – przeciągnij go w lewo albo w prawo.'
  - id: podstawa
    name: Podstawa a
    text: 'Odcinek $AB$ długości $6\text{ cm}$ – nie zmienia się.'
  - id: wysokosc
    name: Wysokość h
    text: 'Odległość szyn, $4\text{ cm}$ – też się nie zmienia.'
  - id: wzor
    name: Pole
    text: '$P = \frac{6 \cdot 4}{2} = 12\text{ cm}^2$ przy każdym położeniu wózka.'
```

Wyobraź sobie dwie równoległe szyny kolejowe oddalone od siebie o $4\text{ cm}$. Na dolnej szynie zaznacz odcinek $AB$ długości $6\text{ cm}$ – to nasza podstawa. Trzeci wierzchołek $C$ siedzi na wózku, który jeździ swobodnie w lewo i w prawo po górnej szynie.

Kiedy wózek się przesuwa, trójkąt $ABC$ zmienia się nie do poznania: raz jest zgrabnym trójkątem równoramiennym, za chwilę staje się trójkątem prostokątnym, a jeszcze dalej – długim, szpiczastym trójkątem rozwartokątnym! Ale spójrz na wzór $P = \frac{a \cdot h}{2}$: podstawa $a = 6\text{ cm}$ w ogóle się nie rusza, a odległość między równoległymi szynami $h = 4\text{ cm}$ też pozostaje dokładnie taka sama. Wszystkie te trójkąty mają **dokładnie takie samo pole** ($12\text{ cm}^2$)!

## Zagadka w drugą stronę: znam pole, szukam wysokości lub podstawy

Pola wycięła z papieru trójkątny żagiel o polu $30\text{ cm}^2$ i podstawie $12\text{ cm}$. Jaką wysokość ma ten żagiel?

Najprostszy trik świata: **wróć w myślach do równoległoboku**! Skoro jeden trójkąt ma pole $30\text{ cm}^2$, to dwa takie trójkąty złożone razem (cały równoległobok) mają pole dwa razy większe:

```derivation
title: 'Przykład – jak wyznaczyć wysokość żagla ze znanego pola?'
intro: 'Trójkątny żagiel ma pole $P = 30\text{ cm}^2$ i podstawę $a = 12\text{ cm}$. Szukamy jego wysokości $h$.'
steps:
  - label: 'Krok 1 – Podwojenie pola trójkąta'
    text: 'Składamy w myślach dwa takie żagle w jeden równoległobok.'
    eq: '2 \cdot 30\text{ cm}^2 = 60\text{ cm}^2'
    op: 'Zapisujemy pole równoległoboku jako iloczyn podstawy i wysokości'
    why: 'Równoległobok ma tę samą podstawę $a = 12\text{ cm}$ i tę samą wysokość $h$, a jego pole wynosi $a \cdot h$.'
  - label: 'Krok 2 – Równanie z wysokością'
    eq: '12\text{ cm} \cdot h = 60\text{ cm}^2'
    op: 'Dzielimy podwojone pole przez znaną podstawę ($12\text{ cm}$)'
    why: 'Dzielenie jako działanie odwrotne do mnożenia od razu wyznacza brakującą wysokość.'
  - label: 'Krok 3 – Wyznaczenie wysokości'
    eq: 'h = 60 : 12 = 5\text{ cm}'
    note: 'Sprawdzenie: dla podstawy $12\text{ cm}$ i wysokości $5\text{ cm}$ otrzymujemy $\frac{12 \cdot 5}{2} = 30\text{ cm}^2$. Zgadza się!'
result: 'Wysokość żagla wynosi **$5\text{ cm}$**.'
```

```callout
kind: wskazowka
title: Nie zapomnij pomnożyć pola przez 2!
text: |
  Gdy szukasz nieznanej podstawy albo wysokości trójkąta ze znanego pola $P$, **najpierw zawsze pomnóż pole przez $2$**, a dopiero potem podziel przez znany wymiar! Dzięki temu na pewno nie pomylisz trójkąta z równoległobokiem.
```

## Poćwicz obliczenia

```match
title: Połącz trójkąt z jego polem
pairs:
  - { left: 'podstawa 10 cm, wysokość 6 cm', right: '30 cm²' }
  - { left: 'trójkąt prostokątny o przyprostokątnych 7 cm i 4 cm', right: '14 cm²' }
  - { left: 'podstawa 9 cm, wysokość 5 cm', right: '22,5 cm²' }
  - { left: 'podstawa 1 dm, wysokość 8 cm', right: '40 cm²' }
  - { left: 'trójkąt rozwartokątny: bok 6 cm, wysokość na przedłużenie 3 cm', right: '9 cm²' }
```

```reveal
title: Zadanie 1 – trójkąt prostokątny z nadmiarowym bokiem
prompt: |
  Filip wyciął trójkąt prostokątny o bokach $5\text{ cm}$, $12\text{ cm}$ i $13\text{ cm}$. Kąt prosty znajduje się między dwoma krótszymi bokami.

  a) Oblicz pole tego trójkąta.
  b) Oblicz długość wysokości opuszczonej na najdłuższy bok ($13\text{ cm}$) – wynik zapisz w postaci liczby mieszanej lub ułamka zwykłego.
hint: 'W podpunkcie a użyj wyłącznie dwóch przyprostokątnych ($5\text{ cm}$ i $12\text{ cm}$). W podpunkcie b pamiętaj, że $P = \frac{13 \cdot h}{2}$ daje to samo pole!'
steps:
  - label: 'Podpunkt a) – Podstawienie przyprostokątnych do wzoru'
    text: 'Przyprostokątne są do siebie prostopadłe, więc jedna jest podstawą, a druga wysokością.'
    eq: 'P = \frac{5\text{ cm} \cdot 12\text{ cm}}{2}'
    op: 'Skracamy $12$ przez $2$'
    why: 'Liczba $12$ jest parzysta, więc dzielimy ją przez $2$ jeszcze przed mnożeniem.'
  - label: 'Podpunkt a) – Pole trójkąta'
    eq: 'P = 5 \cdot 6 = 30\text{ cm}^2'
    op: 'Podwajamy pole, aby wyznaczyć wysokość na najdłuższy bok ($13\text{ cm}$)'
    why: 'Dwa takie trójkąty tworzą równoległobok o podstawie $13\text{ cm}$ i polu dwa razy większym od $30\text{ cm}^2$.'
  - label: 'Podpunkt b) – Podwojenie pola'
    eq: '2 \cdot 30\text{ cm}^2 = 60\text{ cm}^2'
    op: 'Dzielimy podwojone pole przez najdłuższy bok ($13\text{ cm}$)'
    why: 'Ponieważ $60$ nie dzieli się bez reszty przez $13$, zapisujemy iloraz w postaci ułamka zwykłego.'
  - label: 'Podpunkt b) – Wysokość jako ułamek niewłaściwy'
    eq: 'h = \frac{60}{13}\text{ cm}'
    op: 'Wyłączamy całości z ułamka'
    why: 'Sprawdzamy, ile razy $13$ mieści się w $60$: $4 \cdot 13 = 52$, a reszta wynosi $60 - 52 = 8$.'
  - label: 'Podpunkt b) – Zapis w postaci liczby mieszanej'
    eq: 'h = 4\frac{8}{13}\text{ cm}'
result: 'a) Pole trójkąta wynosi **$30\text{ cm}^2$**. b) Wysokość opuszczona na bok $13\text{ cm}$ ma długość **$4\frac{8}{13}\text{ cm}$** (czyli $\frac{60}{13}\text{ cm}$).'
```

```reveal
title: Zadanie 2 – żagiel w kształcie trójkąta rozwartokątnego
prompt: |
  Pola rysuje model żagla w kształcie trójkąta rozwartokątnego. Dolny bok (podstawa) żagla ma $8\text{ cm}$. Aby narysować wysokość z górnego czubka żagla, Pola przedłużyła dolny bok o $3\text{ cm}$ w prawo i zmierzyła pionowy odcinek wysokości równy $10\text{ cm}$. Jakie jest pole tego żagla?
hint: 'Uważaj na liczbę $3\text{ cm}$! Czy przedłużenie boku wchodzi w skład podstawy trójkąta?'
intro: 'Przedłużenie długości $3\text{ cm}$ leży **poza** trójkątem, więc nie dodajemy go do podstawy! Do wzoru bierzemy tylko bok $a = 8\text{ cm}$ oraz wysokość $h = 10\text{ cm}$.'
steps:
  - label: 'Krok 1 – Podstawienie podstawy i wysokości do wzoru'
    eq: 'P = \frac{8\text{ cm} \cdot 10\text{ cm}}{2}'
    op: 'Skracamy $8$ przez $2$'
    why: 'Dzielimy parzysty czynnik $8$ przez $2$ przed mnożeniem, aby szybciej policzyć wynik w pamięci.'
  - label: 'Krok 2 – Obliczenie pola żagla'
    eq: 'P = 4 \cdot 10 = 40\text{ cm}^2'
result: 'Pole żagla wynosi **$40\text{ cm}^2$**.'
```

```reveal
title: Zadanie 3 – szukamy podstawy trójkątnej rabatki
prompt: |
  Trójkątna rabatka kwiatowa w szkolnym ogródku ma pole równe $18\text{ m}^2$, a jej wysokość wynosi $4{,}5\text{ m}$. Jaką długość ma podstawa tej rabatki?
hint: 'Najpierw pomnóż pole trójkąta przez $2$ (żeby uzyskać pole całego równoległoboku), a potem podziel przez $4{,}5\text{ m}$.'
steps:
  - label: 'Krok 1 – Podwojenie pola trójkąta'
    text: 'Dwie takie rabatki utworzyłyby równoległobok o polu dwa razy większym.'
    eq: '2 \cdot 18\text{ m}^2 = 36\text{ m}^2'
    op: 'Dzielimy podwojone pole przez wysokość ($4{,}5\text{ m}$)'
    why: 'Aby wyznaczyć nieznaną podstawę z iloczynu $a \cdot 4{,}5 = 36$, dzielimy $36$ przez $4{,}5$.'
  - label: 'Krok 2 – Zapis dzielenia przez ułamek dziesiętny'
    eq: 'a = 36 : 4{,}5'
    op: 'Przesuwamy przecinek o $1$ miejsce w prawo w obu liczbach'
    why: 'Mnożąc obie liczby przez $10$, pozbywamy się przecinka w dzielniku bez zmiany wyniku dzielenia.'
  - label: 'Krok 3 – Wyznaczenie podstawy rabatki'
    eq: 'a = 360 : 45 = 8\text{ m}'
    note: 'Sprawdzenie: dla podstawy $8\text{ m}$ i wysokości $4{,}5\text{ m}$ otrzymujemy $\frac{8 \cdot 4{,}5}{2} = 18\text{ m}^2$. Idealnie!'
result: 'Podstawa rabatki ma długość **$8\text{ m}$**.'
```

## Sprawdź się

```quiz
title: Pole trójkąta – pięć pytań
questions:
  - question: 'Ile wynosi pole trójkąta o podstawie $12\text{ cm}$ i wysokości $7\text{ cm}$ opuszczonej na tę podstawę?'
    options:
      - text: '$42\text{ cm}^2$'
        correct: true
      - text: '$84\text{ cm}^2$'
        feedback: 'Pamiętaj o dzieleniu przez $2$! $84\text{ cm}^2$ to pole całego równoległoboku z dwóch takich trójkątów.'
      - text: '$19\text{ cm}^2$'
      - text: '$38\text{ cm}^2$'
    explanation: |
      Podstawiamy dane do wzoru na pole trójkąta:

      $$
      P = \frac{12 \cdot 7}{2}
      $$

      Skracamy $12$ przez $2$ i mnożymy:

      $$
      P = 6 \cdot 7 = 42\text{ cm}^2
      $$
  - question: 'Trójkąt prostokątny ma boki długości $6\text{ cm}$, $8\text{ cm}$ i $10\text{ cm}$. Jakie jest jego pole?'
    options:
      - text: '$24\text{ cm}^2$'
        correct: true
      - text: '$48\text{ cm}^2$'
        feedback: 'Zapomniano o podzieleniu przez $2$! Trójkąt prostokątny to połowa prostokąta $6 \times 8$.'
      - text: '$30\text{ cm}^2$'
        feedback: 'Kąt prosty leży między krótszymi bokami ($6\text{ cm}$ i $8\text{ cm}$), a nie przy najdłuższym boku $10\text{ cm}$.'
      - text: '$40\text{ cm}^2$'
    explanation: 'Pole trójkąta prostokątnego to połowa iloczynu przyprostokątnych: $P = \frac{6 \cdot 8}{2} = 24\text{ cm}^2$.'
  - question: 'W trójkącie rozwartokątnym podstawa ma $5\text{ cm}$, jej przedłużenie $2\text{ cm}$, a wysokość opuszczona na to przedłużenie ma $6\text{ cm}$. Ile wynosi pole trójkąta?'
    options:
      - text: '$15\text{ cm}^2$'
        correct: true
      - text: '$21\text{ cm}^2$'
        feedback: 'Do podstawy nie wolno dodawać długości przedłużenia ($2\text{ cm}$)! Podstawa trójkąta ma tylko $5\text{ cm}$.'
      - text: '$30\text{ cm}^2$'
        feedback: 'Nie zapomnij podzielić przez $2$!'
      - text: '$12\text{ cm}^2$'
    explanation: 'Używamy tylko długości boku trójkąta ($5\text{ cm}$) oraz wysokości ($6\text{ cm}$): $P = \frac{5 \cdot 6}{2} = 15\text{ cm}^2$.'
  - question: 'Pole trójkąta wynosi $28\text{ cm}^2$, a jego podstawa ma $8\text{ cm}$. Ile wynosi wysokość opuszczona na tę podstawę?'
    options:
      - text: '$7\text{ cm}$'
        correct: true
      - text: '$3{,}5\text{ cm}$'
        feedback: 'Sprawdź: gdyby wysokość miała $3{,}5\text{ cm}$, pole wynosiłoby $\frac{8 \cdot 3{,}5}{2} = 14\text{ cm}^2$. Najpierw pomnóż pole przez $2$!'
      - text: '$14\text{ cm}$'
      - text: '$4\text{ cm}$'
    explanation: |
      Cały równoległobok złożony z dwóch takich trójkątów ma pole dwa razy większe:

      $$
      2 \cdot 28\text{ cm}^2 = 56\text{ cm}^2
      $$

      Dzielimy przez znaną podstawę:

      $$
      h = 56 : 8 = 7\text{ cm}
      $$
  - question: 'Dwa różne trójkąty mają podstawę długości $9\text{ cm}$ i wysokość opuszczoną na tę podstawę równą $4\text{ cm}$. Pierwszy jest ostrokątny, a drugi rozwartokątny. Który ma większe pole?'
    options:
      - text: 'Oba trójkąty mają dokładnie takie samo pole ($18\text{ cm}^2$).'
        correct: true
      - text: 'Trójkąt rozwartokątny, bo wydaje się szerszy.'
        feedback: 'Kształt nie zmienia pola, dopóki podstawa $a$ i wysokość $h$ są równe!'
      - text: 'Trójkąt ostrokątny, bo jego wysokość leży w środku.'
      - text: 'Nie da się tego rozstrzygnąć bez znajomości pozostałych boków.'
```

## Podsumowanie

- Każdy trójkąt to **dokładnie połowa równoległoboku** o tej samej podstawie $a$ i tej samej wysokości $h$, dlatego jego pole wynosi **$P = \frac{a \cdot h}{2}$**.
- Pole **trójkąta prostokątnego** o przyprostokątnych $a$ i $b$ liczymy błyskawicznie wzorem **$P = \frac{a \cdot b}{2}$**.
- W trójkącie rozwartokątnym do wzoru wstawiamy **tylko długość boku trójkąta**, nigdy nie dodajemy przerywanego przedłużenia.
- Gdy znasz pole trójkąta i szukasz podstawy lub wysokości, **najpierw pomnóż pole przez $2$**, a dopiero potem podziel przez znany wymiar.
