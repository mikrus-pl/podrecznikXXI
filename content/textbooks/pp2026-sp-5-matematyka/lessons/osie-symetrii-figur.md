---
title: "Figury osiowosymetryczne i osie symetrii"
requirements: ["kl4-6.4.12"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, kiedy figura jest osiowosymetryczna i jak rozpoznać jej oś symetrii przez składanie kartki lub odbicie w lusterku,
  - unikniesz pułapki przekątnej równoległoboku i prostokąta, odróżniając symetrię osiową od zwykłego podziału na dwie równe części,
  - podasz liczbę osi symetrii najważniejszych figur geometrycznych (od trójkątów i czworokątów aż po koło) oraz liter.
keywords: [symetria osiowa, oś symetrii, figura osiowosymetryczna, odbicie lustrzane, równoległobok, prostokąt, romb, kwadrat, koło]
---

## Wycinanka z papieru i lustrzane odbicie

Hania składa prostokątną kartkę dokładnie na pół, rysuje przy linii zgięcia połowę motyla, wycina nożyczkami… i po rozłożeniu trzyma w ręku idealnie równego motyla! Kacper przykłada małe lusterko wzdłuż linii zgięcia i widzi w nim dokładnie brakującą połowę.

W przyrodzie i codziennym życiu pełno jest takich kształtów: liście klonu, skrzydła ważki, znaki drogowe, a nawet ludzka twarz (prawie!). W matematyce mówimy o takich figurach, że są **osiowosymetryczne**.

```callout
kind: definicja
title: Figura osiowosymetryczna i oś symetrii
text: 'Figurę nazywamy **osiowosymetryczną**, jeśli istnieje taka prosta $k$, że po złożeniu figury wzdłuż tej prostej obie jej połówki **idealnie się na siebie nakładają**. Prostą $k$ nazywamy **osią symetrii** tej figury.'
```

Jak to wygląda dla pojedynczego punktu? Jeśli punkt $A$ leży np. $3$ kratki w lewo od pionowej osi symetrii $k$, to jego „lustrzany bliźniak” $A'$ musi leżeć dokładnie **$3$ kratki w prawo** od osi $k$, na tej samej wysokości! Mówiąc precyzyjnie: odcinek łączący punkty $A$ i $A'$ jest **prostopadły** do osi symetrii, a oś dzieli go dokładnie na pół.

## Wielka pułapka: czy przekątna prostokąta i równoległoboku to oś symetrii?

Na sprawdzianach z geometrii istnieje jedna pułapka, w którą wpada prawie każdy, kto nie sprawdzi jej z kartką w ręku. Sprawdźmy ją raz na zawsze!

```scene
model: matematyka/skladanie-kartki
title: Zginamy papierową figurę
caption: Wybierz figurę i prostą, a potem zegnij kartkę suwakiem. Różowy kolor pokazuje to, co wystaje albo zostało odsłonięte.
height: 460
controls:
  - id: figura
    label: Figura
    type: choice
    value: prostokat
    options:
      - { value: prostokat, label: prostokąt }
      - { value: rownoleglobok, label: równoległobok }
      - { value: romb, label: romb }
      - { value: kwadrat, label: kwadrat }
  - id: linia
    label: Prosta zgięcia
    type: choice
    value: "1"
    options:
      - { value: "1", label: przez środki boków }
      - { value: "2", label: przez środki drugiej pary }
      - { value: "3", label: przekątna }
      - { value: "4", label: druga przekątna }
  - { id: zgiecie, label: Zegnij, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
steps:
  - title: Prostokątna kartka
    text: Na kartce widać cztery proste do sprawdzenia – dwie przez środki boków i dwie przekątne. Zaczynamy od wyróżnionej, przez środki dłuższych boków.
    state: { figura: prostokat, linia: "1", zgiecie: 0 }
  - title: Zginamy
    text: Połowa kartki obraca się i kładzie na drugiej. Brzegi pokrywają się dokładnie – ta prosta jest **osią symetrii**.
    state: { figura: prostokat, linia: "1", zgiecie: 100 }
  - title: Druga prosta przez środki
    text: Też pasuje. Prostokąt ma więc na pewno **2 osie symetrii**.
    state: { figura: prostokat, linia: "2", zgiecie: 100 }
  - title: A przekątna?
    text: Przekątna dzieli prostokąt na dwa identyczne trójkąty. Wygląda na oś symetrii. Jak myślisz – połówki się pokryją?
    state: { figura: prostokat, linia: "3", zgiecie: 0 }
  - title: Rogi wystają!
    text: Krótszy bok położył się wzdłuż dłuższego. Jeden róg wystaje, a kawałek dolnej połowy został odsłonięty. Przekątna prostokąta **nie jest** osią symetrii.
    state: { figura: prostokat, linia: "3", zgiecie: 100 }
  - title: Równoległobok po przekątnej
    text: To samo – połówki się nie pokrywają.
    state: { figura: rownoleglobok, linia: "3", zgiecie: 100 }
  - title: Równoległobok przez środki boków
    text: Pochylony róg leci w jedną stronę, drugi w drugą. Żadna z czterech prostych nie pasuje – zwykły równoległobok ma **0 osi symetrii**.
    state: { figura: rownoleglobok, linia: "1", zgiecie: 100 }
  - title: Romb po przekątnej
    text: W rombie wszystkie boki są równe, więc bok pada dokładnie na bok. Tutaj przekątna **jest** osią symetrii.
    state: { figura: romb, linia: "3", zgiecie: 100 }
  - title: Twoja kolej
    text: Sprawdź wszystkie cztery proste w kwadracie. Pod kartką zobaczysz, ile osi symetrii udało Ci się znaleźć.
    state: { figura: kwadrat, linia: "1", zgiecie: 0 }
parts:
  - id: kartka
    name: Połowa, która leży
    text: Ta część kartki zostaje na stole.
  - id: polowa
    name: Połowa, którą zginamy
    text: Obraca się wokół prostej zgięcia jak okładka książki. Spód kartki jest ciemniejszy.
  - id: zgiecie
    name: Prosta zgięcia
    text: Kandydatka na oś symetrii. Jest nią tylko wtedy, gdy po zgięciu połówki pokrywają się dokładnie.
  - id: wystaje
    name: Wynik zgięcia
    text: Różowe pola to rogi, które wystają, i kawałki, które zostały odsłonięte. Gdy ich nie ma, prosta jest osią symetrii.
```

```steps
title: Test składania kartki – pułapka przekątnej!
steps:
  - icon: '📄'
    title: 1. Weź zwykłą kartkę (prostokąt, który nie jest kwadratem)
    text: 'Złóż prostokątną kartkę na pół wzdłuż linii łączącej środki dłuższych boków – pasuje idealnie! Złóż ją na pół wzdłuż linii przez środki krótszych boków – też pasuje idealnie! Prostokąt ma więc na pewno **2 osie symetrii**.'
  - icon: '⚠️'
    title: 2. Teraz spróbuj złożyć kartkę po przekątnej!
    text: 'Zagnij kartkę dokładnie wzdłuż linii łączącej dwa przeciwległe narożniki (po przekątnej). I co widzisz?! **Rogi wystają na zewnątrz!** Krótszy bok położył się wzdłuż dłuższego boku – połówki w ogóle się nie pokrywają! Przekątna prostokąta (niebędącego kwadratem) **NIE jest osią symetrii**!'
  - icon: '▱'
    title: 3. A co ze zwykłym równoległobokiem?
    text: 'Wytnij równoległobok, który nie jest prostokątem ani rombem (np. boki $6\text{ cm}$ i $4\text{ cm}$, kąt ostry $60^\circ$). Spróbuj złożyć go wzdłuż przekątnej – dłuższy bok ląduje na krótszym, rogi wystają. Spróbuj złożyć go przez środki boków – pochylony róg leci w jedną stronę, a drugi róg w drugą! **Ogólny równoległobok ma ZERO osi symetrii!**'
  - icon: '💎'
    title: 4. Kiedy przekątna NAPRAWDĘ jest osią symetrii?
    text: 'W **rombie** wszystkie cztery boki są równe! Gdy złożysz romb po przekątnej, równe boki padają dokładnie na równe boki – obie przekątne rombu **SĄ jego osiami symetrii**! A w **kwadracie** pasują zarówno dwie osie przez środki boków, jak i obie przekątne – razem aż **4 osie symetrii**!'
done: Pułapka rozbrojona!
```

```callout
kind: uwaga
title: Dwie identyczne połówki to jeszcze NIE oś symetrii!
text: 'Przekątna dzieli równoległobok na dwa identyczne trójkąty – to prawda. Ale żeby jeden trójkąt przykrył drugi, trzeba go **obrócić** dookoła środka, a nie złożyć jak kartkę w lustrze! Zawsze pytaj: „Czy po **zgięciu** kartki wzdłuż tej linii brzegi idealnie się pokryją?”.'
```

## Ile osi symetrii mają znane figury?

Nie wkuwaj tej tabeli na pamięć – przy każdym wierszu po prostu wyobraź sobie składanie figury z papieru!

```scene
model: matematyka/skladanie-kartki
title: Trójkąty i trapez pod zgięciem
caption: Sprawdź po kolei wszystkie proste. Licznik pod kartką pamięta, które już zgięto.
height: 460
controls:
  - id: figura
    label: Figura
    type: choice
    value: trojkat-rownoramienny
    options:
      - { value: trojkat-rownoramienny, label: trójkąt równoramienny }
      - { value: trojkat-rownoboczny, label: trójkąt równoboczny }
      - { value: trapez-rownoramienny, label: trapez równoramienny }
  - { id: linia, label: Numer prostej, type: slider, min: 1, max: 4, step: 1, value: 1 }
  - { id: zgiecie, label: Zegnij, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
steps:
  - title: Trójkąt równoramienny
    text: Zginamy wzdłuż prostej przez wierzchołek między ramionami i środek podstawy. Ramię pada na ramię – to oś symetrii.
    state: { figura: trojkat-rownoramienny, linia: 1, zgiecie: 100 }
  - title: Inna prosta
    text: Prosta przez inny wierzchołek już nie pasuje – krótsza podstawa nie pokryje dłuższego ramienia. Ten trójkąt ma tylko **1 oś symetrii**.
    state: { figura: trojkat-rownoramienny, linia: 2, zgiecie: 100 }
  - title: Trójkąt równoboczny
    text: Tutaj wszystkie boki są równe. Pasuje pierwsza prosta…
    state: { figura: trojkat-rownoboczny, linia: 1, zgiecie: 100 }
  - title: …i każda następna
    text: Druga i trzecia też. Trójkąt równoboczny ma **3 osie symetrii** – po jednej przez każdy wierzchołek.
    state: { figura: trojkat-rownoboczny, linia: 2, zgiecie: 100 }
  - title: Trapez równoramienny
    text: Prosta przez środki obu podstaw jest osią symetrii – ramię pada na ramię.
    state: { figura: trapez-rownoramienny, linia: 1, zgiecie: 100 }
  - title: Przez środki ramion
    text: Krótsza podstawa ląduje na dłuższej i nie może jej pokryć. Trapez równoramienny ma **1 oś symetrii**.
    state: { figura: trapez-rownoramienny, linia: 2, zgiecie: 100 }
  - title: Twoja kolej
    text: Sprawdź jeszcze przekątne trapezu (proste 3 i 4) i trzecią prostą w obu trójkątach.
    state: { figura: trapez-rownoramienny, linia: 3, zgiecie: 0 }
parts:
  - id: kartka
    name: Połowa, która leży
    text: Ta część figury zostaje na stole.
  - id: polowa
    name: Połowa, którą zginamy
    text: Obraca się wokół prostej zgięcia. W trójkątach prosta numer 4 jest taka sama jak numer 3 – trójkąt ma tylko trzy takie proste.
  - id: zgiecie
    name: Prosta zgięcia
    text: W trójkącie biegnie przez wierzchołek i środek przeciwległego boku. W trapezie – przez środki podstaw, środki ramion albo po przekątnej.
  - id: wystaje
    name: Wynik zgięcia
    text: Różowe pola pokazują, że połówki się nie pokryły.
```

| figura | liczba osi symetrii | gdzie przebiegają osie symetrii? |
|---|---|---|
| **trójkąt różnoboczny** | **0** | brak |
| **trójkąt równoramienny** (nierównoboczny) | **1** | przez wierzchołek między ramionami i środek podstawy |
| **trójkąt równoboczny** | **3** | przez każdy z trzech wierzchołków i środek przeciwległego boku |
| **równoległobok** (niebędący prostokątem ani rombem) | **0** | brak! (częsta pułapka!) |
| **trapez różnoboczny i prostokątny** | **0** | brak |
| **trapez równoramienny** (niebędący prostokątem) | **1** | prostopadła do podstaw, przez środki obu podstaw |
| **prostokąt** (niebędący kwadratem) | **2** | przez środki przeciwległych boków (NIE po przekątnych!) |
| **romb** (niebędący kwadratem) | **2** | wzdłuż obu przekątnych! |
| **kwadrat** | **4** | 2 przez środki boków + 2 wzdłuż przekątnych |
| **kąt** | **1** | dzieli kąt na dwa równe kąty (tzw. dwusieczna kąta) |
| **odcinek** | **2** | prosta prostopadła przez środek odcinka (symetralna) oraz prosta zawierająca sam odcinek |
| **koło i okrąg** | **nieskończenie wiele** | każda prosta przechodząca przez środek! |

## Ułóż i dopasuj

```order
title: Od zera do nieskończoności osi symetrii
task: 'Ułóż podane figury od najmniejszej do największej liczby osi symetrii (traktując każdą figurę jako jej typowy, niekwadratowy wariant).'
items: ['równoległobok (0 osi)', 'trapez równoramienny (1 oś)', 'prostokąt (2 osie)', 'trójkąt równoboczny (3 osie)', 'kwadrat (4 osie)', 'koło (nieskończenie wiele osi)']
```

```match
title: Połącz figurę z liczbą jej osi symetrii
pairs:
  - { left: 'równoległobok o bokach 5 cm i 8 cm oraz kącie 60°', right: '0 osi symetrii' }
  - { left: 'trójkąt o bokach 7 cm, 7 cm i 4 cm', right: '1 oś symetrii' }
  - { left: 'romb o kącie ostrym 50°', right: '2 osie symetrii (przekątne)' }
  - { left: 'trójkąt o bokach 6 cm, 6 cm i 6 cm', right: '3 osie symetrii' }
  - { left: 'kwadrat o boku 4 cm', right: '4 osie symetrii' }
  - { left: 'okrąg o promieniu 5 cm', right: 'nieskończenie wiele osi symetrii' }
```

## Zadania z lusterkiem i literami

Spróbuj ocenić każdy przykład w wyobraźni lub na kartce w kratkę, zanim odsłonisz odpowiedź!

```reveal
title: Zadanie 1 – symetria w alfabecie (uwaga na pułapki!)
prompt: 'Które z drukowanych liter: **A, B, H, M, N, S, X, Z** mają przynajmniej jedną oś symetrii, a które nie mają żadnej? Podaj liczbę osi symetrii dla każdej z nich (zakładamy klasyczny, równy krój liter).'
hint: 'Uważaj szczególnie na litery N, S oraz Z – spróbuj wyobrazić sobie złożenie ich na pół pionowo, poziomo i ukośnie!'
answer: '**1 oś pionowa:** **A**, **M**. **1 oś pozioma:** **B** (jeśli górny i dolny brzuszek są równe). **2 osie (pionowa i pozioma):** **H**, **X**. **ZERO osi symetrii:** **N**, **S**, **Z**! Gdy złożysz literę S lub Z wzdłuż dowolnej prostej, jej końce wyginają się w przeciwną stronę i nigdy się nie pokryją (mają symetrię obrotu, nie osiową!).'
```

```reveal
title: Zadanie 2 – dorysowanie drugiej połowy na kratkach
prompt: 'Na kartce w kratkę narysowano pionową oś symetrii $k$. Punkt $A$ leży 4 kratki w lewo od osi $k$, punkt $B$ leży 1 kratkę w lewo od osi $k$ (3 kratki niżej niż $A$), a punkt $C$ leży dokładnie na osi $k$. Gdzie leżą symetryczne obrazy punktów $A^\prime$, $B^\prime$ i $C^\prime$?'
hint: 'Punkt po drugiej stronie osi leży w dokładnie tej samej odległości od niej, na tej samej poziomej linii. A co się dzieje z punktem, który leży dokładnie na samym lustrze?'
answer: 'Punkt **$A^\prime$** leży **4 kratki w prawo** od osi $k$, na tej samej wysokości co $A$. Punkt **$B^\prime$** leży **1 kratkę w prawo** od osi $k$, na tej samej wysokości co $B$. Punkt **$C^\prime$** leży **dokładnie w tym samym miejscu co punkt $C$** (punkty na osi symetrii nie przesuwają się przy odbiciu!).'
```

```reveal
title: Zadanie 3 – specjalny prostokąt i sześciokąt foremny
prompt: 'a) Prostokąt ma boki długości $5\text{ cm}$ i $5\text{ cm}$. Ile ma osi symetrii? b) Sześciokąt foremny ma 6 równych boków i 6 równych kątów (jak komórka plastra miodu). Ile osi symetrii ma sześciokąt foremny?'
hint: 'a) Jak naprawdę nazywa się prostokąt o równych bokach? b) Policz osobno osie przechodzące przez przeciwległe wierzchołki i osobno osie przechodzące przez środki przeciwległych boków!'
answer: '**a)** Prostokąt o bokach $5\text{ cm}$ na $5\text{ cm}$ jest **kwadratem**, więc ma aż **4 osie symetrii** (2 przez środki boków i 2 przekątne)! **b)** W sześciokącie foremnym mamy **3 osie** łączące pary przeciwległych wierzchołków oraz **3 osie** łączące środki par przeciwległych boków – łącznie **6 osi symetrii**!'
```

## Sprawdź się

```quiz
title: Figury osiowosymetryczne i osie symetrii
questions:
  - question: 'Ile osi symetrii ma równoległobok o bokach 5 cm i 9 cm oraz kącie ostrym $65^\circ$?'
    options:
      - text: '0'
        correct: true
      - text: '2'
        feedback: 'To najsłynniejsza pułapka! Przekątna dzieli równoległobok na dwa identyczne trójkąty, ale po złożeniu kartki wzdłuż przekątnej rogi się nie pokrywają.'
      - text: '1'
      - text: '4'
    explanation: 'Równoległobok, który nie jest prostokątem ani rombem, nie ma żadnej osi symetrii.'
  - question: 'Która z poniższych figur ma dokładnie DWIE osie symetrii będące jej przekątnymi?'
    options:
      - text: 'romb o kącie ostrym $60^\circ$'
        correct: true
      - text: 'prostokąt o bokach 4 cm i 7 cm'
        feedback: 'Prostokąt ma 2 osie symetrii, ale przechodzą one przez środki boków – jego przekątne NIE są osiami symetrii!'
      - text: 'kwadrat'
        feedback: 'Kwadrat ma przekątne będące osiami symetrii, ale oprócz nich ma jeszcze 2 inne osie – razem 4.'
      - text: 'trapez równoramienny'
        feedback: 'Trapez równoramienny ma tylko jedną oś symetrii (przez środki podstaw).'
    explanation: 'W rombie (niebędącym kwadratem) osiami symetrii są dokładnie obie przekątne.'
  - question: 'Która figura ma nieskończenie wiele osi symetrii?'
    options:
      - text: 'koło'
        correct: true
      - text: 'kwadrat'
        feedback: 'Kwadrat ma dokładnie 4 osie symetrii.'
      - text: 'trójkąt równoboczny'
        feedback: 'Trójkąt równoboczny ma dokładnie 3 osie symetrii.'
      - text: 'sześciokąt foremny'
        feedback: 'Sześciokąt foremny ma 6 osi symetrii.'
    explanation: 'Każda prosta przechodząca przez środek koła jest jego osią symetrii, a takich prostych jest nieskończenie wiele.'
  - question: 'Punkt $P$ leży w odległości 6 cm od osi symetrii $k$. Jaka jest odległość między punktem $P$ a jego obrazem symetrycznym $P^\prime$?'
    options:
      - text: '12 cm'
        correct: true
      - text: '6 cm'
        feedback: '6 cm to odległość od punktu $P$ do osi, a do punktu $P^\prime$ trzeba przejść jeszcze 6 cm po drugiej stronie osi!'
      - text: '3 cm'
      - text: '0 cm'
    explanation: 'Punkt $P$ leży 6 cm po jednej stronie osi, a $P^\prime$ leży 6 cm po drugiej stronie, więc razem dzieli je $6 + 6 = 12\text{ cm}$.'
  - question: 'Zaznacz wszystkie zdania prawdziwe.'
    multiple: true
    options:
      - text: 'Kwadrat ma 4 osie symetrii.'
        correct: true
      - text: 'Trójkąt równoboczny ma 3 osie symetrii.'
        correct: true
      - text: 'Przekątna każdego prostokąta jest jego osią symetrii.'
        feedback: 'Tylko gdy prostokąt jest kwadratem! W zwykłym prostokącie złożenie po przekątnej nie nakłada połówek na siebie.'
      - text: 'Trapez równoramienny (niebędący prostokątem) ma dokładnie 1 oś symetrii.'
        correct: true
```

## Podsumowanie

- Figura jest **osiowosymetryczna**, gdy po złożeniu jej wzdłuż prostej (zwanej **osią symetrii**) obie połówki idealnie się na siebie nakładają.
- Punkt i jego odbicie symetryczne leżą po przeciwnych stronach osi, w tej samej odległości od niej, a łączący je odcinek jest prostopadły do osi.
- Zapamiętaj kluczowe liczby osi symetrii: **równoległobok ogólny – 0**, **trapez równoramienny – 1**, **trójkąt równoramienny – 1**, **prostokąt – 2** (przez środki boków), **romb – 2** (przekątne), **trójkąt równoboczny – 3**, **kwadrat – 4**, **koło – nieskończenie wiele**.
- Uwaga na pułapkę: sam fakt, że prosta dzieli figurę na dwie identyczne części (jak przekątna równoległoboku), **nie** oznacza jeszcze, że jest to oś symetrii!
