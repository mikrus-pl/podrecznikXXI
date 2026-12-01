---
title: 'Wysokości w trójkącie, równoległoboku i trapezie'
requirements: ["kl4-6.VII.5"]
minutes: 45
status: szkic
goals:
  - zrozumiesz, czym jest wysokość figury i dlaczego zawsze tworzy kąt prosty z podstawą,
  - wskażesz i narysujesz wysokości w trójkącie ostrokątnym, prostokątnym oraz rozwartokątnym,
  - rozpoznasz wysokości w równoległoboku i trapezie oraz dobierzesz właściwą parę podstawa–wysokość.
keywords: [wysokość figury, wysokość trójkąta, wysokość równoległoboku, wysokość trapezu, kąt prosty, przedłużenie boku, ekierka]
---

## Jak zmierzyć wzrost bez oszukiwania?

Maja i Kacper mierzą swój wzrost przy framudze drzwi. Maja stoi prosto, a Kacper przykłada miarkę ukośnie od czubka głowy Mai aż do rogu ściany, metr dalej. Miarka pokazuje $185\text{ cm}$, chociaż Maja ma naprawdę $148\text{ cm}$!

Od razu widać, co poszło nie tak. Kiedy mierzymy **wysokość** człowieka, półki nad podłogą albo góry nad poziomem morza, nigdy nie ciągniemy miarki na skos. Zawsze mierzymy **najkrótszą drogę w dół**, czyli pod **kątem prostym ($90^\circ$)** do podłoża.

W geometrii słowo **wysokość** oznacza dokładnie to samo. Ta jedna zasada uratuje Cię przed wszystkimi pomyłkami przy obliczaniu pól w całym tym rozdziale!

```callout
kind: definicja
title: Czym jest wysokość figury?
text: |
  **Wysokość** (oznaczamy ją zwykle literą $h$) to odcinek poprowadzony **pod kątem prostym ($90^\circ$)** do wybranego boku figury (nazywanego **podstawą**) lub do jego **przedłużenia**.

  Zawsze szukaj przy niej małego znaczka kąta prostego (kwadracika albo łuku z kropką)!
```

## Wysokości w trójkącie – zawsze są aż trzy!

Każdy trójkąt ma trzy boki. Każdy z tych boków może pełnić rolę podłogi, czyli **podstawy**. A jeśli popatrzymy na trójkąt z trzech różnych stron, z każdego wierzchołka możemy spuścić w dół jedną wysokość na przeciwległy bok. Dlatego **każdy trójkąt ma dokładnie trzy wysokości**!

Wyobraź sobie, że stoisz na górnym wierzchołku trójkąta i spuszczasz na sznurku ciężarek pionowo w dół. Gdzie spadnie ciężarek? To zależy od rodzaju trójkąta!

```scene
model: matematyka/laboratorium-pol
title: Ciężarek z wierzchołka C
caption: 'Przeciągnij wierzchołek C po przerywanej prostej (albo przesuń suwak) i patrz, gdzie spada wysokość.'
height: 440
params: { figura: wysokosc, a: 6, h: 4, cmin: -4, cmax: 10, pole: false }
controls:
  - { id: c, label: Położenie wierzchołka C, type: slider, min: -4, max: 10, step: 0.5, value: 3 }
  - { id: wszystkie, label: Pokaż wszystkie trzy wysokości, type: toggle, value: false }
steps:
  - title: Podstawa i wysokość
    text: 'Dolny bok $AB$ to **podstawa** (niebieska). Z wierzchołka $C$ spuszczamy pionowo „sznurek z ciężarkiem” – to **wysokość** $h$ (fioletowa). Przy podstawie stoi znaczek kąta prostego.'
    state: { c: 3, wszystkie: false }
  - title: Trzy wysokości
    text: 'Każdy bok może być podstawą, więc trójkąt ma **trzy** wysokości. W trójkącie **ostrokątnym** wszystkie leżą wewnątrz figury.'
    state: { c: 3, wszystkie: true }
  - title: Kąt prosty przy A
    text: 'Wierzchołek $C$ stoi teraz dokładnie nad $A$. Trójkąt jest **prostokątny**: wysokość na podstawę $AB$ pokrywa się z bokiem $AC$ – przyprostokątna jest gotową wysokością.'
    state: { c: 0, wszystkie: true }
  - title: Wierzchołek za wierzchołkiem A
    text: 'Kąt przy $A$ jest teraz rozwarty. Ciężarek spada **obok** trójkąta, więc **przedłużamy podstawę** linią przerywaną. Dwie wysokości leżą na zewnątrz.'
    state: { c: -3, wszystkie: true }
  - title: Wysokość się nie zmienia
    text: '$C$ jeździ po prostej równoległej do podstawy, więc jego odległość od podstawy jest stała: $h = 4\text{ cm}$ – tak samo w trójkącie ostrokątnym, prostokątnym i rozwartokątnym.'
    state: { c: 8, wszystkie: false }
parts:
  - id: podstawa
    name: Podstawa
    text: 'Bok, na który opuszczamy wysokość. Tu bok $AB$ długości $6\text{ cm}$.'
  - id: wysokosc
    name: Wysokość
    text: 'Odcinek z wierzchołka $C$ **prostopadły** do podstawy albo do jej przedłużenia. Zawsze ma znaczek kąta prostego.'
  - id: wierzcholek
    name: Wierzchołek C
    text: 'Przeciągnij go! Jeździ po prostej równoległej do podstawy, więc jego wysokość nad podstawą się nie zmienia.'
  - id: prosta
    name: Prosta równoległa
    text: 'Przerywana prosta równoległa do podstawy, odległa od niej o $4\text{ cm}$. Po niej jeździ wierzchołek $C$.'
  - id: przedluzenie
    name: Przedłużenie podstawy
    text: 'Pojawia się, gdy wysokość spada poza trójkąt (trójkąt rozwartokątny). Nie jest częścią trójkąta – to tylko linia pomocnicza.'
  - id: inne-wysokosci
    name: Pozostałe dwie wysokości
    text: 'Wysokości opuszczone z wierzchołków $A$ i $B$ na boki $BC$ i $AC$. Widać je po włączeniu przełącznika.'
  - id: wzor
    name: Odczyt
    text: 'Tu widać, gdzie leży wysokość i jaką ma długość.'
```

| rodzaj trójkąta | gdzie leżą jego trzy wysokości? | na co zwrócić szczególną uwagę? |
|---|---|---|
| trójkąt **ostrokątny** | wszystkie trzy wysokości leżą **wewnątrz** trójkąta | każda wysokość trafia bezpośrednio w przeciwległy bok |
| trójkąt **prostokątny** | dwie wysokości pokrywają się z **bokami przy kącie prostym**, a trzecia leży wewnątrz | przyprostokątne są już gotowymi wysokościami! Nie trzeba ich osobno dorysowywać |
| trójkąt **rozwartokątny** | jedna wysokość leży wewnątrz, a **dwie leżą na zewnątrz** trójkąta | wysokość opuszczona z wierzchołka kąta ostrego spada na **przedłużenie** przeciwległego boku |

Pomyśl o Krzywej Wieży w Pizie. Gdy spuścisz pionowo sznurek z ciężarkiem z dachu po przechylonej stronie, ciężarek nie dotknie fundamentu wieży, tylko spadnie na chodnik **obok** niej. Dokładnie tak samo zachowuje się wysokość w trójkącie rozwartokątnym: żeby zmierzyć pionową odległość wierzchołka od linii podstawy, musimy **przedłużyć podstawę linią przerywaną**!

## Jak narysować wysokość ekierką?

Wystarczą ołówek i ekierka (czyli linijka w kształcie trójkąta prostokątnego). Dwa krótsze boki ekierki spotykają się dokładnie pod kątem prostym ($90^\circ$).

```steps
title: Rysowanie wysokości trójkąta krok po kroku
steps:
  - icon: 1️⃣
    text: 'Wybierz bok, który będzie **podstawą** (np. dolny bok $AB$). Popatrz na przeciwległy wierzchołek ($C$), z którego opuścisz wysokość.'
  - icon: 📐
    text: 'Przyłóż **jeden z krótszych boków ekierki** (przy kącie prostym) dokładnie wzdłuż wybranej podstawy $AB$.'
  - icon: ↔️
    text: 'Przesuwaj ekierkę wzdłuż podstawy jak wagonik po szynach, aż **drugi bok przy kącie prostym** ekierki dotknie wierzchołka $C$.'
  - icon: ✏️
    text: 'Jeśli wierzchołek $C$ wystaje poza koniec boku $AB$, najpierw przedłuż bok $AB$ linią przerywaną, a dopiero potem dosuń ekierkę do $C$.'
  - icon: ∟
    text: 'Narysuj odcinek od wierzchołka $C$ do podstawy (lub jej przedłużenia) i koniecznie zaznacz przy podstawie **symbol kąta prostego**!'
done: Wysokość narysowana idealnie pod kątem 90°!
```

```callout
kind: uwaga
title: Najczęstszy błąd w trójkącie!
text: |
  Odcinek łączący wierzchołek ze **środkiem** przeciwległego boku na ogół **NIE jest wysokością** (chyba że opuszczamy go na podstawę trójkąta równoramiennego lub równobocznego).

  Wysokość nie musi trafiać w środek boku! Ma tylko jeden warunek: musi tworzyć z podstawą **kąt prosty ($90^\circ$)**.
```

## Wysokości w równoległoboku i rombie

Wyobraź sobie prostą, równą drogę z dwoma równoległymi krawężnikami. Jak zmierzysz szerokość tej drogi? Oczywiście prostopadle, od jednego krawężnika do drugiego!

**Równoległobok** ma aż **dwie pary** boków równoległych: parę boków długości $a$ oraz parę boków długości $b$. Dlatego każdy równoległobok ma **dwie długości wysokości**:

- wysokość $h_1$ – prostopadłą do boków długości $a$,
- wysokość $h_2$ – prostopadłą do boków długości $b$.

Co ciekawe, w równoległoboku wysokość nie musi zaczynać się dokładnie w wierzchołku! Każdy odcinek łączący dwa przeciwległe boki równoległe pod kątem prostym ma dokładnie tę samą długość – dokładnie tak jak szerokość drogi jest taka sama na początku, w środku i na końcu ulicy. Czasem, gdy równoległobok jest mocno pochylony, wysokość poprowadzona z wierzchołka spada **na zewnątrz**, na przedłużenie przeciwległego boku.

A jak jest w **rombie**? Romb to równoległobok, którego wszystkie cztery boki mają równą długość $a$. Ponieważ obie pary równoległych boków są tak samo długie, **obie wysokości rombu są równej długości** ($h_1 = h_2$)!

```callout
kind: wskazowka
title: 'Złota zasada pary: podstawa + jej wysokość'
text: |
  Gdy na rysunku równoległoboku masz podane boki $a = 8\text{ cm}$ i $b = 5\text{ cm}$ oraz wysokość $h = 4\text{ cm}$, **zawsze sprawdź, przy którym boku stoi znaczek kąta prostego!**

  Jeśli znaczek $90^\circ$ dotyka boku $8\text{ cm}$, to wysokość $4\text{ cm}$ należy do podstawy $8\text{ cm}$. Bok $5\text{ cm}$ jest wtedy po prostu ukośnym bokiem, a nie wysokością!
```

## Wysokość w trapezie

**Trapez** ma (co najmniej) jedną parę boków równoległych. Te dwa równoległe boki nazywamy **podstawami** trapezu ($a$ i $b$), a pozostałe dwa boki to **ramiona**.

Wysokość trapezu to dowolny odcinek łączący obie podstawy (lub ich przedłużenia) **pod kątem prostym**. Ponieważ podstawy są równoległe, odległość między nimi jest wszędzie taka sama – możesz narysować wysokość z górnego wierzchołka w dół, z dolnego wierzchołka w górę albo pośrodku figury.

W **trapezie prostokątnym** jest jeszcze łatwiej: jedno z ramion tworzy z obiema podstawami kąt prosty. To oznacza, że **to prostopadłe ramię samo jest wysokością trapezu**!

```callout
kind: ciekawostka
title: Trapez obrócony „na bok”
text: |
  Podstawy trapezu wcale nie muszą być narysowane poziomo! Jeśli trapez stoi tak, że jego równoległe boki są **pionowe**, to wysokość trapezu będzie odcinkiem **poziomym** (bo nadal musi być prostopadła do podstaw!). Nie szukaj wysokości zawsze „z góry na dół” – zawsze szukaj linii prostopadłej do równoległych podstaw.
```

## Sprawdź swoje oko geometryczne

```match
title: Połącz figurę z prawdziwą informacją o jej wysokościach
pairs:
  - { left: 'trójkąt ostrokątny', right: 'wszystkie trzy wysokości leżą wewnątrz figury' }
  - { left: 'trójkąt prostokątny', right: 'dwie wysokości pokrywają się z przyprostokątnymi' }
  - { left: 'trójkąt rozwartokątny', right: 'dwie wysokości leżą na zewnątrz, na przedłużeniach boków' }
  - { left: 'trapez prostokątny', right: 'ramię prostopadłe do podstaw jest jednocześnie wysokością' }
  - { left: 'równoległobok (niebędący rombem)', right: 'ma dwie różne wysokości – po jednej do każdej pary boków' }
```

```reveal
title: Zadanie 1 – trójkąt prostokątny bez dorysowywania
prompt: |
  Trójkąt prostokątny ma boki długości $6\text{ cm}$, $8\text{ cm}$ oraz $10\text{ cm}$. Najdłuższy bok ($10\text{ cm}$) leży naprzeciwko kąta prostego.

  a) Ile wynosi wysokość opuszczona na bok długości $6\text{ cm}$?
  b) Ile wynosi wysokość opuszczona na bok długości $8\text{ cm}$?
  c) Czy trzecia wysokość (opuszczona na bok $10\text{ cm}$) jest krótsza czy dłuższa niż $6\text{ cm}$?
hint: 'Boki $6\text{ cm}$ i $8\text{ cm}$ spotykają się pod kątem prostym. Zastanów się też, czy najkrótsza droga z wierzchołka do przeciwprostokątnej może być dłuższa od boku $6\text{ cm}$.'
answer: |
  a) Bok długości $8\text{ cm}$ jest prostopadły do boku długości $6\text{ cm}$, więc wysokość opuszczona na bok $6\text{ cm}$ wynosi **$8\text{ cm}$**.

  b) Analogicznie, wysokość opuszczona na bok $8\text{ cm}$ wynosi **$6\text{ cm}$**.

  c) Trzecia wysokość jest **krótsza niż $6\text{ cm}$**, ponieważ wysokość to najkrótsza droga od wierzchołka kąta prostego do boku $10\text{ cm}$ (a bok $6\text{ cm}$ idzie do tego boku pod kątem ostrym, czyli ukośnie). W następnych lekcjach obliczysz ją dokładnie: wynosi $4{,}8\text{ cm}$!
```

```reveal
title: Zadanie 2 – która wysokość do którego boku?
prompt: |
  Maja narysowała równoległobok o bokach $9\text{ cm}$ i $4\text{ cm}$. Z jednego wierzchołka poprowadziła odcinek długości $3\text{ cm}$ prostopadły do boku $9\text{ cm}$. Kacper twierdzi, że wysokość równoległoboku wynosi $4\text{ cm}$, bo tyle ma bok boczny. Kto ma rację i dlaczego?
hint: Sprawdź, czy bok boczny równoległoboku (który nie jest prostokątem) tworzy z podstawą kąt prosty.
answer: |
  Kacper **nie ma racji**. Bok długości $4\text{ cm}$ jest pochylony (skośny), więc nie tworzy kąta prostego z bokiem $9\text{ cm}$.

  Wysokością opuszczoną na bok $9\text{ cm}$ jest odcinek prostopadły długości **$3\text{ cm}$**. Zauważ, że wysokość jest krótsza od ukośnego boku ($3\text{ cm} < 4\text{ cm}$) – dokładnie tak jak pionowy spadek ze ściany jest krótszy niż ukośna drabina!
```

```reveal
title: Zadanie 3 – wysokość w trapezie na boku
prompt: |
  Kacper narysował na kartce w kratkę trapez, którego dwa **pionowe** boki są równoległe: lewy ma długość $5\text{ cm}$, a prawy $3\text{ cm}$. Między tymi dwoma bokami jest dokładnie $4\text{ cm}$ odstępu w poziomie, a górne ramię leży poziomo (jest prostopadłe do obu pionowych boków). Wskaż podstawy i wysokość tego trapezu.
hint: Podstawami trapezu są zawsze dwa boki równoległe – niezależnie od tego, czy są poziome, czy pionowe!
answer: |
  - **Podstawy trapezu** to dwa równoległe boki pionowe o długościach **$5\text{ cm}$** i **$3\text{ cm}$**.
  - **Wysokość trapezu** to odległość między tymi równoległymi bokami mierzona pod kątem prostym (czyli poziomo): wynosi **$4\text{ cm}$**. Ponieważ górne ramię jest prostopadłe do obu podstaw, to jest to **trapez prostokątny**, a górne ramię samo jest jego wysokością!
```

## Sprawdź się

```quiz
title: Wysokości w figurach – pięć pytań
questions:
  - question: 'Pod jakim kątem wysokość figury musi przecinać podstawę (lub jej przedłużenie)?'
    options:
      - text: 'pod kątem prostym ($90^\circ$)'
        correct: true
      - text: 'pod dowolnym kątem, byle trafiała w środek boku'
        feedback: 'Odcinek do środka boku nie musi być prostopadły! Wysokość zawsze wyznacza kąt prosty.'
      - text: 'pod kątem ostrym ($45^\circ$)'
      - text: 'pod kątem półpełnym ($180^\circ$)'
  - question: 'Ile wysokości ma każdy trójkąt?'
    options:
      - text: 'trzy – po jednej na każdy z trzech boków'
        correct: true
      - text: 'jedną – zawsze na dolny bok'
        feedback: 'Każdy z trzech boków trójkąta może być podstawą, więc wysokości są trzy.'
      - text: 'dwie – tylko w trójkącie równoramiennym jest jedna'
      - text: 'tyle, ile ma kątów ostrych'
  - question: 'W którym trójkącie dwie wysokości leżą całkowicie poza wnętrzem figury (na przedłużeniach boków)?'
    options:
      - text: 'w trójkącie rozwartokątnym'
        correct: true
      - text: 'w trójkącie ostrokątnym'
        feedback: 'W trójkącie ostrokątnym wszystkie trzy wysokości mieszczą się wewnątrz figury.'
      - text: 'w trójkącie prostokątnym'
        feedback: 'W trójkącie prostokątnym dwie wysokości leżą na jego bokach (przyprostokątnych), a trzecia w środku.'
      - text: 'w trójkącie równobocznym'
    explanation: 'W trójkącie rozwartokątnym wysokości opuszczone z wierzchołków kątów ostrych spadają poza figurę, na przedłużenia boków przy kącie rozwartym.'
  - question: 'Równoległobok ma boki długości $10\text{ cm}$ i $6\text{ cm}$ (nie jest prostokątem). Czy jego wysokość opuszczona na bok $10\text{ cm}$ może mieć długość $7\text{ cm}$?'
    options:
      - text: 'Nie, ponieważ wysokość nie może być dłuższa od ukośnego boku $6\text{ cm}$.'
        correct: true
      - text: 'Tak, bo $7\text{ cm}$ jest mniejsze od podstawy $10\text{ cm}$.'
        feedback: 'Wysokość to najkrótsza droga między równoległymi bokami, a bok $6\text{ cm}$ łączy te same proste ukośnie – więc musi być dłuższy niż wysokość!'
      - text: 'Tak, wysokość w równoległoboku może być dowolnie duża.'
      - text: 'Nie da się tego ocenić bez rysunku.'
    explanation: 'Ukośny bok długości $6\text{ cm}$ łączy górną i dolną prostą. Najkrótsza (prostopadła) odległość między nimi musi być krótsza niż $6\text{ cm}$!'
  - question: 'Jakie dwa boki łączy wysokość w każdym trapezie?'
    options:
      - text: 'dwie równoległe podstawy (lub ich przedłużenia) pod kątem prostym'
        correct: true
      - text: 'dwa nierównoległe ramiona'
        feedback: 'Ramiona trapezu nie są równoległe, więc odległość między nimi się zmienia. Wysokość łączy zawsze równoległe podstawy!'
      - text: 'przeciwległe wierzchołki trapezu'
        feedback: 'Odcinek łączący przeciwległe wierzchołki to przekątna, a nie wysokość.'
      - text: 'środki obu ramion'
```

## Podsumowanie

- **Wysokość figury** ($h$) jest zawsze poprowadzona **pod kątem prostym ($90^\circ$)** do wybranej podstawy lub do jej przedłużenia.
- Każdy trójkąt ma **trzy wysokości**: w ostrokątnym wszystkie leżą w środku, w prostokątnym dwie pokrywają się z przyprostokątnymi, a w rozwartokątnym dwie spadają **na zewnątrz** (na przedłużenia boków).
- Równoległobok ma **dwie wysokości** (po jednej prostopadłej do każdej pary równoległych boków); ukośny bok równoległoboku nie jest jego wysokością!
- Wysokość trapezu łączy pod kątem prostym jego **dwie równoległe podstawy** (w trapezie prostokątnym jest nią prostopadłe ramię).
