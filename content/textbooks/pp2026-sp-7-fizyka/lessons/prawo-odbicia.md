---
title: "Odbicie światła: kąt padania i kąt odbicia"
requirements: ["2.5"]
minutes: 45
status: szkic
goals:
  - 'odkryjesz doświadczalnie prawo odbicia światła na płaskim zwierciadle,'
  - 'poprawnie narysujesz normalną oraz zaznaczysz kąt padania α i kąt odbicia β,'
  - 'unikniesz najczęstszej pułapki rachunkowej – zamiany kąta do lustra na kąt do normalnej,'
  - 'wyjaśnisz za pomocą prawa odbicia działanie peryskopu i odblasku rowerowego.'
keywords: [odbicie światła, prawo odbicia, normalna, kąt padania, kąt odbicia, peryskop, odblask]
---

## Piłka przy ścianie i „zajączek” z lusterka

Każda osoba, która kiedyś puściła na szkolną ścianę „zajączka” za pomocą lusterka albo tarczy zegarka, czuje intuicyjnie, że światło nie odbija się byle jak. Lekki obrót lusterka przesuwa jasną plamkę w zupełnie inne miejsce. Podobnie zachowuje się kula bilardowa odbita od gładkiej bandy: pod jakim kątem uderza w bandę, pod takim samym od niej odskakuje.

W fizyce nie zgadujemy na oko – sprawdzamy dokładną zależność w doświadczeniu!

## Doświadczenie: odkrywamy prawo odbicia

Wystarczy płaskie lusterko, kartka z narysowanym kątomierzem oraz wąska wiązka światła (na przykład z latarki zasłoniętej kartonikiem z cienką pionową szczeliną albo z bezpiecznego lasera szkolnego skierowanego płasko po stole – pamiętaj, żeby nigdy nie kierować wiązki lasera w oczy!).

```steps
title: Jak zmierzyć kąty odbicia?
steps:
  - icon: 📐
    title: Rysujemy linię lustra i normalną
    text: Na białej kartce rysujemy prostą linię, wzdłuż której postawimy pionowo płaskie lusterko. W wybranym punkcie (punkcie padania) rysujemy linię przerywaną **dokładnie pod kątem 90°** do lusterka – to będzie nasza linia odniesienia, zwana **normalną**.
  - icon: 🔦
    title: Kierujemy wiązkę w punkt padania
    text: W przyciemnionym pokoju puszczamy wąską wiązkę światła płasko po kartce tak, aby trafiła dokładnie w punkt, w którym normalna spotyka się z lusterkiem.
  - icon: ✏️
    title: Oznaczamy oba promienie
    text: Na kartce widać wyraźny ślad promienia padającego i promienia odbitego. Zaznaczamy ich kierunki ołówkiem i mierzymy kątomierzem oba kąty **od normalnej**!
  - icon: 📊
    title: Powtarzamy dla pięciu różnych ustawień
    text: Zmieniamy kierunek padania wiązki – najpierw mały kąt, potem większe, a na koniec świecimy dokładnie wzdłuż normalnej – i zapisujemy wszystkie pary wyników w tabeli.
done: Zobaczmy wyniki pomiarów!
```

Powtórz to doświadczenie na wirtualnej ławie optycznej.

```scene
model: fizyka/prawo-odbicia
title: Ława optyczna – lustro i jeden promień
caption: Przejdź kroki, a potem przeciągnij latarkę albo przesuń suwak. Kąt zawsze odczytuj od normalnej – przerywanej linii prostopadłej do lustra.
height: 440
params: { tryb: lustro }
controls:
  - { id: alfa, label: Kąt padania α, type: slider, min: 0, max: 85, step: 1, value: 30, unit: "°" }
  - { id: normalna, label: Pokaż normalną i kątomierz, type: toggle, value: false }
  - { id: odLustra, label: Pokaż kąt do lustra, type: toggle, value: false }
steps:
  - title: Promień i lustro
    text: Latarka świeci wąską wiązką na płaskie lustro. Wiązka uderza w lustro w jednym punkcie – **punkcie padania** – i odbija się. Żółta strzałka pokazuje, dokąd biegnie światło.
    state: { alfa: 30, normalna: false, odLustra: false }
  - title: Normalna
    text: 'W punkcie padania stawiamy linię **prostopadłą** do lustra (kąt $90^\circ$). To **normalna**. Zero kątomierza leży właśnie na niej.'
    state: { alfa: 30, normalna: true, odLustra: false }
  - title: Dwa równe kąty
    text: 'Kąt między promieniem padającym a normalną to **kąt padania** $\alpha$. Kąt między promieniem odbitym a normalną to **kąt odbicia** $\beta$. Tu oba mają $30^\circ$.'
    state: { alfa: 30, normalna: true }
  - title: Większy kąt
    text: 'Przechylamy latarkę: $\alpha = 60^\circ$. Promień odbity odchyla się po drugiej stronie normalnej dokładnie tak samo: $\beta = 60^\circ$.'
    state: { alfa: 60, normalna: true }
  - title: Prosto na lustro
    text: 'Latarka świeci wzdłuż normalnej. Wtedy $\alpha = 0^\circ$ – i promień wraca po własnym śladzie, bo $\beta = 0^\circ$.'
    state: { alfa: 0, normalna: true }
  - title: Pułapka – kąt od lustra
    text: 'Promień tworzy z **powierzchnią lustra** kąt $20^\circ$ (różowy łuk). To nie jest kąt padania! Od normalnej mamy $\alpha = 90^\circ - 20^\circ = 70^\circ$.'
    state: { alfa: 70, normalna: true, odLustra: true }
  - title: Twoja kolej
    text: Przeciągnij latarkę (kółko przy latarce) w różne miejsca. Sprawdź, czy kiedykolwiek kąt odbicia różni się od kąta padania.
    state: { normalna: true, odLustra: false }
parts:
  - id: latarka
    name: Latarka
    text: Źródło wąskiej wiązki światła. Złap kółko wokół latarki i przeciągnij – zmienisz kąt padania.
  - id: lustro
    name: Lustro
    text: Płaska, gładka powierzchnia odbijająca światło. Kreski pod spodem oznaczają tył lustra.
  - id: promien-padajacy
    name: Promień padający
    text: Promień biegnący od latarki do lustra.
  - id: promien-odbity
    name: Promień odbity
    text: Promień, który wraca od lustra. Leży na kartce razem z promieniem padającym i normalną.
  - id: normalna
    name: Normalna
    text: 'Pomocnicza linia prostopadła do lustra w punkcie padania. Od niej mierzymy oba kąty.'
  - id: katomierz
    name: Kątomierz
    text: 'Zero kątomierza leży na normalnej. Dlatego kąt odczytany z kątomierza to od razu kąt padania albo odbicia.'
  - id: kat-padania
    name: Kąt padania α
    text: Kąt między promieniem padającym a normalną.
  - id: kat-odbicia
    name: Kąt odbicia β
    text: 'Kąt między promieniem odbitym a normalną. Zawsze $\beta = \alpha$.'
  - id: kat-do-lustra
    name: Kąt do lustra
    text: 'Kąt między promieniem a powierzchnią lustra. Razem z kątem padania daje $90^\circ$. To **nie** jest kąt padania.'
```

Oto typowa tabela z takiego doświadczenia:

| Numer próby | Kąt padania $\alpha$ (od normalnej) | Kąt odbicia $\beta$ (od normalnej) |
| --- | --- | --- |
| 1 | $15^\circ$ | $15^\circ$ |
| 2 | $30^\circ$ | $30^\circ$ |
| 3 | $45^\circ$ | $45^\circ$ |
| 4 | $60^\circ$ | $60^\circ$ |
| 5 | $0^\circ$ (prostopadle na lustro) | $0^\circ$ (wraca po własnym śladzie!) |

Wynik bije po oczach: w granicach niepewności pomiaru oba kąty są zawsze **identyczne**! Zauważ jeszcze jedno: ponieważ wiązka biegła płasko po kartce, promień odbity także pozostał na kartce – nie wyskoczył nagle w górę ku sufitowi.

## Normalna i prawo odbicia – uwaga na wielką pułapkę!

Zanim zapiszemy prawo odbicia, zatrzymaj się na chwilę przy najważniejszej definicji tej lekcji. To na niej wykłada się najwięcej osób na sprawdzianach – a przecież jest bardzo prosta!

```callout
kind: definicja
title: Normalna, kąt padania i kąt odbicia
text: '**Normalna** to pomocnicza prosta poprowadzona **prostopadle** (pod kątem $90^\circ$) do powierzchni lustra dokładnie w punkcie padania promienia. **Kąt padania $\alpha$** to kąt między promieniem padającym a normalną. **Kąt odbicia $\beta$** to kąt między promieniem odbitym a normalną.'
```

```callout
kind: definicja
title: Prawo odbicia światła
text: '1. Kąt odbicia jest równy kątowi padania: $\beta = \alpha$ 2. Promień padający, normalna oraz promień odbity leżą w **jednej płaszczyźnie**.'
```

```callout
kind: uwaga
title: Najczęstsza pułapka! Kąt od normalnej, NIE od lustra!
text: 'Kąt padania $\alpha$ i kąt odbicia $\beta$ mierzymy **ZAWSZE od normalnej**, a **NIGDY od powierzchni lustra**! Jeśli zadanie mówi, że promień tworzy z powierzchnią lustra kąt $20^\circ$, to kąt padania wynosi: $\alpha = 90^\circ - 20^\circ = 70^\circ$. Również wtedy, gdy promień pada prostopadle na lustro, pokrywa się z normalną – jego kąt padania to $\alpha = 0^\circ$ (a nie $90^\circ$!).'
```

Dlaczego fizycy mierzą kąty od normalnej zamiast od powierzchni lustra? Bo normalną można łatwo narysować nawet wtedy, gdy powierzchnia jest **zakrzywiona** (na przykład w lusterku samochodowym, łyżce czy soczewce)!

Sprawdźmy jeszcze jeden przydatny rachunek. Jaki jest kąt między promieniem padającym a promieniem odbitym? Ponieważ leżą po dwóch stronach normalnej i oba tworzą z nią kąt $\alpha$, całkowity kąt między nimi wynosi:

$$
\alpha + \beta = 2\alpha
$$

Na przykład jeśli $\alpha = 35^\circ$, to $\beta = 35^\circ$, a kąt między promieniem padającym i odbitym to $35^\circ + 35^\circ = 70^\circ$.

## Peryskop i odblask rowerowy – sprytne zastosowania prawa odbicia

Prawo odbicia wygląda skromnie, ale kryją się w nim zaskakująco pomysłowe urządzenia!

**1. Peryskop** pozwala zajrzeć ponad murkiem albo z wnętrza łodzi podwodnej ponad powierzchnię wody. W prostej rurze montuje się dwa płaskie lusterka ustawione równolegle do siebie pod kątem $45^\circ$ do ścianek rury:
- Poziomy promień z zewnątrz trafia w górne lusterko pod kątem padania $\alpha = 45^\circ$.
- Odbija się pod kątem $\beta = 45^\circ$, czyli skręca łącznie o $45^\circ + 45^\circ = 90^\circ$ – pionowo w dół rury!
- Na dole trafia w drugie lusterko (również pod kątem $45^\circ$), znów skręca o $90^\circ$ i biegnie poziomo prosto do oka.

**2. Odblask rowerowy (zwierciadło kątowe)** to prawdziwy majstersztyk geometrii! Wyobraź sobie dwa płaskie lusterka sklejone ze sobą dokładnie pod **kątem prostym** ($90^\circ$), jak narożnik pokoju.

```scene
model: fizyka/prawo-odbicia
title: Odblask rowerowy – dwa lustra pod kątem prostym
caption: Zmieniaj kąt padania α₁ i patrz na promień, który wraca. Rysunek pokazuje narożnik z boku – w prawdziwym odblasku są trzy ścianki.
height: 440
params: { tryb: odblask, normalna: true }
controls:
  - { id: alfa, label: Kąt padania α₁, type: slider, min: 0, max: 85, step: 1, value: 30, unit: "°" }
  - { id: normalna, label: Pokaż normalne i kąty, type: toggle, value: true }
steps:
  - title: Narożnik z luster
    text: Dwa płaskie lusterka stykają się pod kątem prostym. Promień z reflektora wpada w narożnik i trafia w dolne lusterko pod kątem padania $\alpha_1 = 30^\circ$.
    state: { alfa: 30, odbicia: 1, normalna: true }
  - title: Drugie odbicie
    text: 'Po pierwszym odbiciu promień leci do drugiego lusterka. Jego normalna jest pozioma, więc kąt padania wynosi $\alpha_2 = 90^\circ - 30^\circ = 60^\circ$.'
    state: { alfa: 30, odbicia: 2 }
  - title: Powrót do kierowcy
    text: 'Razem promień skręcił o $60^\circ + 120^\circ = 180^\circ$. Wraca **równolegle** do promienia, który wpadł – prosto w stronę reflektora.'
    state: { alfa: 30, odbicia: 2 }
  - title: Inny kąt, ten sam wynik
    text: 'Samochód podjeżdża z innej strony: $\alpha_1 = 65^\circ$. Wtedy $\alpha_2 = 25^\circ$, a skręt to znów $130^\circ + 50^\circ = 180^\circ$.'
    state: { alfa: 65, odbicia: 2 }
  - title: Twoja kolej
    text: Przesuwaj suwak. Znajdź kąt, dla którego promień **nie** wraca do źródła. Uda się?
    state: { odbicia: 2 }
parts:
  - id: lustro-1
    name: Pierwsze lusterko
    text: Na nie pada światło reflektora. Kąt padania α₁ mierzymy od jego normalnej.
  - id: lustro-2
    name: Drugie lusterko
    text: 'Prostopadłe do pierwszego. Dlatego kąt padania na nim to $90^\circ - \alpha_1$.'
  - id: promien-padajacy
    name: Promień z reflektora
    text: Wpada w narożnik i odbija się kolejno od obu lusterek.
  - id: promien-powrotny
    name: Promień powrotny
    text: Po dwóch odbiciach biegnie równolegle do promienia padającego, tylko w przeciwną stronę.
  - id: normalna
    name: Normalne
    text: Linie prostopadłe do lusterek w punktach padania. Od nich mierzymy wszystkie kąty.
```

```derivation
title: 'Przykład – Jak odblask zawraca promień o 180°?'
intro: 'Sprawdźmy krok po kroku, co się stanie, gdy światło reflektorów samochodu wpadnie w narożnik dwóch prostopadłych lusterek pod kątem $\alpha_1 = 30^\circ$ do normalnej pierwszego lusterka.'
steps:
  - label: 'Krok 1 – Skręt przy pierwszym odbiciu'
    text: 'Z prawa odbicia promień odbija się pod takim samym kątem ($\beta_1 = 30^\circ$), więc przy pierwszym lusterku skręca o:'
    eq: '2 \cdot 30^\circ = 60^\circ'
    op: 'Wyznaczamy kąt padania na drugie, prostopadłe lusterko'
    why: 'Oba lusterka tworzą kąt prosty ($90^\circ$), więc kąt padania na drugie lusterko dopełnia kąt $30^\circ$ do $90^\circ$.'
  - label: 'Krok 2 – Kąt padania na drugie lusterko'
    eq: '\alpha_2 = 90^\circ - 30^\circ = 60^\circ'
    op: 'Obliczamy skręt przy drugim odbiciu'
    why: 'Na drugim lusterku również działa prawo odbicia ($\beta_2 = 60^\circ$), więc promień skręca o $2\alpha_2$.'
  - label: 'Krok 3 – Skręt przy drugim odbiciu'
    eq: '2 \cdot 60^\circ = 120^\circ'
    op: 'Dodajemy oba kąty skrętu'
    why: 'Oba odbicia zakręcają promień w tę samą stronę, więc łączny kąt skrętu to suma obu zmian kierunku.'
  - label: 'Krok 4 – Łączny skręt promienia'
    eq: '60^\circ + 120^\circ = 180^\circ'
result: 'Promień skręcił w sumie o $180^\circ$, więc **wraca dokładnie równolegle w stronę, skąd przyszedł** – prosto do oczu kierowcy samochodu, niezależnie od tego, pod jakim kątem samochód podjeżdża!'
```

```callout
kind: ciekawostka
title: Odblaski na Księżycu!
text: 'Prawdziwy odblask rowerowy składa się z setek maleńkich trójściennych narożników (jak wycięte rogi sześcianu), żeby odbijać światło z powrotem we wszystkich trzech wymiarach. Dokładnie takie same lustrzane narożniki – zwane retroreflektorami – astronauci misji Apollo zostawili na powierzchni Księżyca! Naukowcy do dziś strzelają w nie z Ziemi impulsami lasera, łapią wracające światło i mierzą odległość do Księżyca z dokładnością do pojedynczych milimetrów.'
```

## Trening bez pułapek

```numberline
title: Szybki test normalnej
task: Promień światła tworzy z powierzchnią płaskiego lustra kąt 35°. Zaznacz na osi wartość kąta padania α (w stopniach).
min: 0
max: 90
subdivisions: 9
target: 55
tolerance: 2
```

```reveal
title: Zadanie 1 – kąt do powierzchni lustra
prompt: 'Promień światła pada na płaskie lusterko pod kątem $25^\circ$ do **powierzchni lustra**. Oblicz: a) kąt padania $\alpha$, b) kąt odbicia $\beta$, c) kąt między promieniem padającym a promieniem odbitym.'
hint: Normalna tworzy z powierzchnią lustra kąt $90^\circ$. Najpierw odejmij $25^\circ$ od $90^\circ$!
steps:
  - label: '(a) Krok 1 – Obliczenie kąta padania $\alpha$ od normalnej'
    eq: '\alpha = 90^\circ - 25^\circ = 65^\circ'
    op: 'Wyznaczamy kąt odbicia $\beta$ z prawa odbicia'
    why: 'Normalna tworzy z powierzchnią lustra kąt prosty ($90^\circ$), dlatego odejmujemy $25^\circ$ od $90^\circ$. Z prawa odbicia kąt odbicia jest równy kątowi padania.'
  - label: '(b) Krok 2 – Kąt odbicia $\beta$'
    eq: '\beta = \alpha = 65^\circ'
    op: 'Dodajemy oba kąty, aby znaleźć kąt między promieniami'
    why: 'Promień padający i odbity leżą po przeciwnych stronach normalnej, więc kąt między nimi to suma $\alpha + \beta$.'
  - label: '(c) Krok 3 – Kąt między promieniem padającym a odbitym'
    eq: '\alpha + \beta = 65^\circ + 65^\circ = 130^\circ'
result: '**(a)** Kąt padania wynosi $\alpha = 65^\circ$. **(b)** Kąt odbicia wynosi $\beta = 65^\circ$. **(c)** Kąt między promieniem padającym a odbitym wynosi $130^\circ$.'
```

```reveal
title: Zadanie 2 – od końca!
prompt: 'Kąt między promieniem padającym a promieniem odbitym wynosi $110^\circ$. Ile wynosi kąt padania $\alpha$? Jaki kąt tworzy promień odbity z powierzchnią lustra?'
hint: Normalna dzieli kąt między promieniem padającym a odbitym dokładnie na pół!
steps:
  - label: 'Krok 1 – Zapisanie sumy obu kątów'
    eq: '\alpha + \beta = 110^\circ'
    op: 'Dzielimy ten kąt na pół (bo $\alpha = \beta$)'
    why: 'Z prawa odbicia kąt padania i kąt odbicia są sobie równe, więc normalna dzieli kąt $110^\circ$ dokładnie na dwie równe części.'
  - label: 'Krok 2 – Obliczenie kąta padania $\alpha$'
    eq: '\alpha = 110^\circ : 2 = 55^\circ'
    note: 'Tyle samo wynosi kąt odbicia: $\beta = 55^\circ$.'
    op: 'Odejmujemy kąt odbicia od $90^\circ$, aby wyznaczyć kąt do powierzchni lustra'
    why: 'Normalna jest prostopadła do lustra ($90^\circ$), więc kąt między promieniem odbitym a lustrem dopełnia kąt $\beta$ do kąta prostego.'
  - label: 'Krok 3 – Kąt między promieniem odbitym a powierzchnią lustra'
    eq: '90^\circ - 55^\circ = 35^\circ'
result: 'Kąt padania wynosi $\alpha = 55^\circ$, a promień odbity tworzy z powierzchnią lustra kąt $35^\circ$.'
```

```reveal
title: Zadanie 3 – sprawdź odblask dla innego kąta
prompt: 'Promień światła pada na pierwsze z dwóch prostopadłych lusterek pod kątem padania $\alpha_1 = 40^\circ$. Pod jakim kątem padania $\alpha_2$ uderzy w drugie lusterko i o jaki łączny kąt skręci po obu odbiciach?'
hint: Policz kąty w małym trójkącie prostokątnym między dwoma lusterkami i promieniem!
steps:
  - label: 'Krok 1 – Skręt na pierwszym lusterku'
    eq: '2 \cdot 40^\circ = 80^\circ'
    op: 'Obliczamy kąt padania $\alpha_2$ na drugie, prostopadłe lusterko'
    why: 'Lusterka tworzą kąt prosty ($90^\circ$), dlatego kąt padania na drugie lusterko to $90^\circ - \alpha_1$.'
  - label: 'Krok 2 – Kąt padania na drugie lusterko'
    eq: '\alpha_2 = 90^\circ - 40^\circ = 50^\circ'
    op: 'Obliczamy skręt na drugim lusterku ($2 \cdot \alpha_2$)'
    why: 'Na drugim lusterku również działa prawo odbicia ($\beta_2 = 50^\circ$), więc promień skręca o kolejne $50^\circ + 50^\circ$.'
  - label: 'Krok 3 – Skręt na drugim lusterku'
    eq: '2 \cdot 50^\circ = 100^\circ'
    op: 'Dodajemy oba kąty skrętu'
    why: 'Oba odbicia zakręcają promień w tę samą stronę, więc ich wartości się sumują.'
  - label: 'Krok 4 – Łączny skręt promienia'
    eq: '80^\circ + 100^\circ = 180^\circ'
result: 'Na drugie lusterko promień pada pod kątem $\alpha_2 = 50^\circ$, a po obu odbiciach skręca łącznie o $180^\circ$ – wraca dokładnie równolegle tam, skąd przyleciał!'
```

## Sprawdź się

```quiz
title: Sprawdź się – prawo odbicia
questions:
  - question: Czym jest normalna na rysunku odbicia światła?
    options:
      - text: Prostą prostopadłą do powierzchni lustra poprowadzoną w punkcie padania promienia.
        correct: true
      - text: Linią równoległą do powierzchni lustra.
        feedback: Normalna tworzy z powierzchnią lustra kąt prosty (90°), a nie jest do niej równoległa.
      - text: Odbitym promieniem światła, który biegnie w stronę oka.
        feedback: Normalna to pomocnicza linia geometryczna, a nie promień światła.
  - question: Promień światła tworzy z powierzchnią lustra kąt 20°. Ile wynosi kąt odbicia?
    options:
      - text: 70°
        correct: true
      - text: 20°
        feedback: Pułapka! 20° to kąt do powierzchni lustra. Kąt padania mierzymy od normalnej, czyli 90° − 20° = 70°.
      - text: 40°
        feedback: Najpierw znajdź kąt padania względem normalnej (90° − 20°), a kąt odbicia jest mu równy.
      - text: 140°
        feedback: 140° to kąt między promieniem padającym a odbitym (70° + 70°), a pytanie dotyczy samego kąta odbicia.
    explanation: |
      Najpierw obliczamy kąt padania mierzony od normalnej:

      $$
      \alpha = 90^\circ - 20^\circ = 70^\circ
      $$

      Z prawa odbicia kąt odbicia jest równy kątowi padania:

      $$
      \beta = \alpha = 70^\circ
      $$
  - question: Promień światła pada na lustro dokładnie prostopadle. Ile wynosi kąt padania i dokąd pobiegnie promień odbity?
    options:
      - text: Kąt padania wynosi 0°, a promień odbity wraca dokładnie po własnym śladzie.
        correct: true
      - text: Kąt padania wynosi 90°, a promień odbity biegnie wzdłuż lustra.
        feedback: Gdy promień pada prostopadle, pokrywa się z normalną – kąt między nim a normalną to 0°!
      - text: Promień w ogóle się nie odbije i zniknie w lustrze.
        feedback: Światło padające prostopadle odbija się tak samo dobrze – po prostu wraca tą samą drogą!
  - question: Pod jakim kątem do ścianek pionowej rury ustawia się lusterka w klasycznym peryskopie?
    options:
      - text: 45°
        correct: true
      - text: 90°
        feedback: Przy kącie 90° poziomy promień w ogóle nie trafiłby w lusterko albo wróciłby prosto na zewnątrz.
      - text: 30°
        feedback: Aby skręcić promień dokładnie o 90° w dół, potrzeba kąta padania 45° (bo 45° + 45° = 90°).
  - question: Dlaczego dwa lusterka ustawione pod kątem 90° świetnie sprawdzają się jako odblask rowerowy?
    options:
      - text: Bo po dwóch odbiciach światło reflektorów wraca równolegle dokładnie w stronę kierowcy, niezależnie od kąta padania.
        correct: true
      - text: Bo taki odblask wzmacnia światło jak dodatkowa żarówka.
        feedback: Odblask nie wytwarza energii – po prostu bardzo celnie odsyła światło reflektorów z powrotem do kierowcy.
      - text: Bo w narożniku dwóch lusterek światło przestaje podlegać prawu odbicia.
        feedback: Wręcz przeciwnie – działanie odblasku wynika w 100% ze zwykłego prawa odbicia!
```

## Podsumowanie

- **Normalna** to linia prostopadła do powierzchni w punkcie padania promienia.
- **Kąt padania $\alpha$** i **kąt odbicia $\beta$** mierzymy **zawsze od normalnej**, nigdy od powierzchni lustra (jeśli znasz kąt do lustra, odejmij go od $90^\circ$).
- **Prawo odbicia:** kąt odbicia jest równy kątowi padania ($\beta = \alpha$), a promień padający, normalna i promień odbity leżą w jednej płaszczyźnie.
- Promień padający prostopadle na lustro ma $\alpha = 0^\circ$ i wraca dokładnie tą samą drogą ($\beta = 0^\circ$).
- Prawo odbicia wyjaśnia działanie **peryskopu** (dwa równoległe lusterka pod kątem $45^\circ$) oraz **odblasku rowerowego** (prostopadłe ścianki zawracają światło o $180^\circ$ prosto do kierowcy).
