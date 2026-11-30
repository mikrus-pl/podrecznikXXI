---
title: 'Przekroje graniastosłupów prostych: jak rozpoznać figurę przekroju i obliczyć jej pole?'
requirements: ["IV.9", "IV.5"]
minutes: 45
status: szkic
goals:
  - wyznaczysz nieskomplikowane przekroje sześcianu, prostopadłościanu oraz graniastosłupa prawidłowego, stosując zasadę punktów współpłaszczyznowych i równoległości śladów na ścianach równoległych,
  - uzasadnisz geometrycznie rodzaj wielokąta przekroju (prostokąt, trójkąt równoramienny lub równoboczny, trapez równoramienny, romb),
  - obliczysz długości boków, wysokości oraz pole przekroju za pomocą twierdzenia Pitagorasa i funkcji trygonometrycznych,
  - wyznaczysz miarę kąta w przekroju lub kąta nachylenia płaszczyzny przekroju do podstawy, także przy użyciu kalkulatora.
keywords: [przekrój graniastosłupa, graniastosłup prosty, sześcian, równoległość śladów, kąt dwuścienny, kąt nachylenia przekroju do podstawy, trapez równoramienny, romb, pole przekroju, trygonometria w stereometrii]
---

## Co zobaczysz, gdy jednym prostym cięciem przetniesz szklany sześcian?

Wyobraź sobie idealnie przejrzystą kostkę lodu w kształcie sześcianu oraz pojedyncze, absolutnie płaskie cięcie wiązką lasera – bez żadnego wyginania płaszczyzny cięcia. Jaki kształt może mieć płaska powierzchnia rozcięcia? Gdy potniesz sześcian równolegle do podstawy, dostaniesz kwadrat. Gdy przetniesz go wzdłuż dwóch przeciwległych krawędzi bocznych – dostaniesz prostokąt. Ale jeśli pochylisz płaszczyznę cięcia ukośnie przez trzy wierzchołki albo przez środki krawędzi, oczom ukaże się trójkąt równoboczny, trapez równoramienny, romb, a nawet sześciokąt foremny!

Dlaczego przekroje w stereometrii sprawiają trudność, gdy próbujemy je po prostu „zgadnąć” z płaskiego rysunku? Ponieważ rzut bryły na kartkę zniekształca kąty i długości: kąt prosty wygląda jak ostry albo rozwarty, a dwie proste mijające się w przestrzeni (skośne) mogą się na kartce pozornie przecinać. Zamiast ufać złudzeniu optycznemu, w stereometrii opieramy się na **dwóch prostych prawach geometrii przestrzeni**, które bezbłędnie wyznaczają boki przekroju, oraz na **wyjmowaniu z bryły pojedynczych trójkątów prostokątnych**, w których twierdzenie Pitagorasa i trygonometria dają dokładne długości i pola.

```recap
title: Zanim zaczniesz – przypomnij sobie kąty w graniastosłupach i wzory na pola
prompt: Otwórz zakładki, aby odświeżyć podstawy stereometrii i trygonometrii niezbędne do wyznaczania przekrojów oraz obliczania ich pól.
tabs:
  - label: Kąty w graniastosłupach prostych
    text: 'W graniastosłupie prostym każda krawędź boczna jest prostopadła do płaszczyzny dolnej i górnej podstawy. Oznacza to, że tworzy kąt $90^\circ$ z każdą prostą leżącą w podstawie (zarówno z krawędziami podstawy, jak i z przekątnymi lub wysokościami podstawy).'
    link: /lekcja/pp2027-lo-4-matematyka-podstawowy/katy-w-graniastoslupach-i-ostroslupach
    linkLabel: Wróć do kątów w graniastosłupach
  - label: Graniastosłupy z trygonometrią
    text: 'Długości krawędzi, przekątnych ścian i przekątnych bryły wyznaczamy w trójkątach prostokątnych utworzonych przez krawędź boczną $H$ oraz odpowiedni odcinek w podstawie, używając funkcji $\sin\alpha$, $\cos\alpha$ i $\operatorname{tg}\alpha$.'
    link: /lekcja/pp2027-lo-4-matematyka-podstawowy/pola-i-objetosci-graniastoslupow-i-ostroslupow
    linkLabel: Wróć do graniastosłupów z trygonometrią
  - label: Pola figur z trygonometrią
    text: 'Najważniejsze wzory na pola figur, które pojawiają się jako przekroje: prostokąt $P = ab$, trójkąt $P = \frac{1}{2}ah$ lub $P = \frac{1}{2}ab\sin\gamma$, trapez $P = \frac{b_1 + b_2}{2} \cdot h$ oraz romb $P = \frac{1}{2} d_1 d_2$.'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/trygonometria-w-obliczeniach-geometrycznych
    linkLabel: Wróć do trygonometrii w polach figur
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Każde zadanie o przekroju graniastosłupa ma dwie fazy: najpierw w przestrzeni 3D ustalasz wierzchołki i udowadniasz rodzaj wielokąta przekroju, a następnie w 2D wyliczasz jego boki i wysokość z trójkątów prostokątnych i stosujesz znane wzory na pola.'
```

## Zasady wyznaczania przekroju graniastosłupa prostego

Zanim rozetniemy pierwszy graniastosłup, zdefiniujmy precyzyjnie obiekt, który badamy, oraz poznajmy dwie podstawowe zasady konstruowania jego brzegów.

```callout
kind: definicja
title: Przekrój wielościanu płaszczyzną
text: |
  **Przekrojem wielościanu** płaszczyzną $\pi$ nazywamy figurę płaską będącą częścią wspólną tego wielościanu i płaszczyzny $\pi$ (dla wielościanu wypukłego i płaszczyzny przecinającej jego wnętrze jest to zawsze wielokąt wypukły).

  Każdy bok wielokąta przekroju jest odcinkiem wspólnym płaszczyzny $\pi$ i jednej ze ścian wielościanu (nazywamy go **śladem** płaszczyzny przekroju na tej ścianie).
```

Skąd wiadomo, które punkty wolno połączyć bokiem przekroju, a jak znaleźć brakujące wierzchołki na kolejnych ścianach? Wystarczą dwie żelazne reguły:

1. **Zasada punktów na jednej ścianie:** Dwa punkty należące do płaszczyzny przekroju wolno połączyć odcinkiem będącym **bokiem** (lub fragmentem boku) przekroju wyłącznie wtedy, gdy oba te punkty leżą na **tej samej ścianie** graniastosłupa. Jeśli połączysz dwa punkty z różnych ścian (np. przeciwległe wierzchołki $A$ i $C'$ sześcianu), otrzymany odcinek przechodzi przez **wnętrze** bryły – jest przekątną przekroju, a nie jego bokiem!
2. **Zasada równoległości śladów:** Jeżeli płaszczyzna przekroju $\pi$ przecina dwie **ściany równoległe** graniastosłupa wzdłuż **odcinków** (tworząc na obu tych ścianach boki przekroju, np. na dolnej i górnej podstawie albo na parze przeciwległych ścian bocznych prostopadłościanu), to boki przekroju leżące w tych dwóch ścianach są zawsze **równoległe**! Dlaczego? Gdyby te dwa odcinki leżały na prostych nierównoległych, to proste te – leżąc w jednej płaszczyźnie przekroju $\pi$ – musiałyby się gdzieś przeciąć. Punkt przecięcia należałby jednak jednocześnie do obu płaszczyzn zawierających te równoległe ściany, co jest niemożliwe!

```callout
kind: zapamietaj
title: Jak rozpoznać kąt nachylenia płaszczyzny przekroju do płaszczyzny podstawy?
text: |
  Jeśli płaszczyzna przekroju $\pi$ przecina płaszczyznę podstawy wzdłuż krawędzi $k$ (wspólnej prostej obu płaszczyzn), to **kąt nachylenia płaszczyzny przekroju do podstawy** jest kątem ostrym lub prostym (nie większym niż $90^\circ$) między dwoma odcinkami poprowadzonymi z tego samego punktu $S$ na krawędzi $k$ w stronę bryły:
  - pierwszym odcinkiem leżącym w płaszczyźnie podstawy i **prostopadłym** do $k$,
  - drugim odcinkiem leżącym w płaszczyźnie przekroju i również **prostopadłym** do $k$.

  Nigdy nie wybieraj przypadkowej krawędzi ukośnej – oba ramiona kąta dwuściennego muszą być prostopadłe do krawędzi przecięcia $k$ i tworzyć ze sobą kąt z przedziału $(0^\circ, 90^\circ\rangle$!
```

Sprawdź swoją wyobraźnię przestrzenną na czterech najsłynniejszych przekrojach sześcianu $ABCDA'B'C'D'$ o krawędzi $a$ (gdzie $ABCD$ jest dolną podstawą, a $A'B'C'D'$ górną podstawą dokładnie nad nią).

```match
title: Cztery klasyczne przekroje sześcianu o krawędzi a
task: Dopasuj opis płaszczyzny tnącej sześcian $ABCDA'B'C'D'$ do figury otrzymanego przekroju.
pairs:
  - left: 'Przekrój przez przeciwległe krawędzie boczne $AA''$ oraz $CC''$'
    right: 'Prostokąt o bokach $a$ oraz $a\sqrt{2}$'
  - left: 'Przekrój przez wierzchołki $A$, $C$ oraz $D''$'
    right: 'Trójkąt równoboczny o boku $a\sqrt{2}$'
  - left: 'Przekrój przez przekątną dolnej podstawy $BD$ oraz środki krawędzi $B''C''$ i $C''D''$'
    right: 'Trapez równoramienny o podstawach $a\sqrt{2}$ oraz $\frac{a\sqrt{2}}{2}$'
  - left: 'Przekrój przez wierzchołki $A$, $C''$ oraz środki krawędzi bocznych $BB''$ i $DD''$'
    right: 'Romb o przekątnych $a\sqrt{3}$ oraz $a\sqrt{2}$'
```

```scene
model: matematyka/przekroje-graniastoslupa-i-ostroslupa
title: Cztery cięcia jednego sześcianu
caption: 'Sprawdź swoje dopasowania. Wybierz płaszczyznę – scena sama wyznacza część wspólną płaszczyzny z sześcianem o krawędzi $a = 4$, a obok rysuje przekrój w prawdziwym kształcie. Przeciągnij bryłę w bok, żeby ją obrócić.'
height: 460
markers: false
params: { widok: przekroj, bryla: graniastoslup, n: 4, a: 4, H: 4, punkty: "M=B'C', N=C'D', P=BB', Q=DD'", wyjmij: przekroj, licz: typ, jedn: '' }
controls:
  - id: przekroj
    label: Płaszczyzna przez
    type: choice
    value: "A,C,C'"
    options:
      - { value: "A,C,C'", label: "AA′ i CC′" }
      - { value: "A,C,D'", label: "A, C, D′" }
      - { value: "B,D,M", label: "BD i środki" }
      - { value: "A,C',P", label: "A, C′ i środki" }
  - { id: obrot, label: Obrót, type: slider, min: -180, max: 180, step: 5, value: 30 }
steps:
  - title: Dwie przeciwległe krawędzie boczne
    text: 'Płaszczyzna zawiera krawędzie $AA''$ i $CC''$. Na podstawach ślady są przekątnymi $AC$ i $A''C''$, więc przekrój to prostokąt $a \times a\sqrt{2}$.'
    state: { przekroj: "A,C,C'", etap: 3, obrot: 30 }
  - title: Trzy przekątne ścian
    text: 'Boki $AC$, $CD''$ i $D''A$ leżą na trzech ścianach i każdy jest przekątną kwadratu: $a\sqrt{2}$. Trójkąt równoboczny.'
    state: { przekroj: "A,C,D'", etap: 3, obrot: 30 }
  - title: Ślady na podstawach są równoległe
    text: 'Z danych punktów $B$, $D$, $M$ od razu łączymy $BD$ i $BM$. Na górnej podstawie ślad musi być równoległy do $BD$ – trafia w środek $N$ krawędzi $C''D''$.'
    state: { przekroj: "B,D,M", etap: 2, obrot: 30 }
  - title: Trapez równoramienny
    text: 'Podstawy trapezu: $BD = a\sqrt{2}$ i $MN = \frac{a\sqrt{2}}{2}$ – połowa przekątnej, bo $MN$ łączy środki boków trójkąta $B''C''D''$.'
    state: { przekroj: "B,D,M", etap: 3, obrot: 30 }
  - title: Romb przez przekątną sześcianu
    text: 'Płaszczyzna przez $A$, $C''$ i środek $P$ krawędzi $BB''$ trafia też w środek $Q$ krawędzi $DD''$. Cztery boki są równe, przekątne mają długości $a\sqrt{3}$ i $a\sqrt{2}$.'
    state: { przekroj: "A,C',P", etap: 3, obrot: 60 }
  - title: Twoja kolej
    text: 'Obracaj sześcian przy każdym przekroju i wskaż ścianę, na której leży każdy bok. Ile ścian przecina płaszczyzna trójkąta, a ile – rombu?'
    state: { przekroj: "A,C',P", etap: 3, obrot: 60 }
parts:
  - id: bryla
    name: Sześcian
    text: 'Krawędzie niewidoczne są przerywane. Podstawa $ABCD$ na dole, $A''B''C''D''$ dokładnie nad nią.'
  - id: przekroj
    name: Przekrój
    text: 'Część wspólna płaszczyzny i sześcianu. Każdy bok to ślad płaszczyzny na jednej ścianie.'
  - id: wyjety
    name: Prawdziwy kształt
    text: 'Przekrój przeniesiony na płaszczyznę rysunku – bez skrótów perspektywy. Długości boków dla $a = 4$.'
  - id: obliczenia
    name: Rodzaj figury
    text: 'Scena rozpoznaje figurę z długości boków i równoległości.'
```

## Przekroje prostokątne – uzasadnianie kąta prostego i rola kąta dwuściennego

```scene
model: matematyka/przekroje-graniastoslupa-i-ostroslupa
title: Przekrój ABC′D′ i kąt nachylenia
caption: 'Graniastosłup prawidłowy czworokątny z Przykładu 1: $a = 6$ cm, $H = 6\sqrt{3}$ cm. Przeciągnij bryłę w bok, żeby ją obrócić. Suwak $H$ zmienia wysokość bryły.'
height: 460
markers: false
params: { widok: przekroj, bryla: graniastoslup, n: 4, a: 6, H: 10.392304845413264, przekroj: "A,B,C',D'" }
controls:
  - { id: H, label: Wysokość H, type: slider, min: 2, max: 14, step: 0.5, value: 10.392304845413264, unit: cm }
  - { id: obrot, label: Obrót, type: slider, min: -180, max: 180, step: 5, value: 35 }
steps:
  - title: Dwie równoległe krawędzie
    text: 'Płaszczyzna przechodzi przez krawędź $AB$ dolnej podstawy i $C''D''$ górnej. Obie mają długość $6$ i są równoległe, więc $ABC''D''$ jest równoległobokiem.'
    state: { H: 10.392304845413264, etap: 1, pomocniczy: '', odcinki: '', wyjmij: brak, licz: '', obrot: 35 }
  - title: Kąt prosty przy B
    text: 'Niebieskie odcinki: $AB \perp BC$ (kwadrat) i $AB \perp BB''$ (bryła prosta). Krawędź $AB$ jest więc prostopadła do całej ściany $BCC''B''$, także do $BC''$ – przekrój to prostokąt.'
    focus: odcinki
    state: { H: 10.392304845413264, etap: 3, pomocniczy: '', odcinki: "BC, BB'", wyjmij: brak, licz: typ, obrot: 35 }
  - title: Kąt nachylenia do podstawy
    text: 'Z punktu $B$ na wspólnej krawędzi $AB$ wychodzą dwa ramiona prostopadłe do $AB$: $BC$ w podstawie i $BC''$ w przekroju. Kąt $C''BC$ leży w trójkącie prostokątnym $BCC''$.'
    focus: trojkat
    state: { H: 10.392304845413264, etap: 3, pomocniczy: "C',C,B", kat: B, odcinki: '', wyjmij: trojkat, licz: typ, obrot: 35 }
  - title: Bok z cosinusa
    text: '$\cos 60^\circ = \frac{6}{|BC''|}$, więc $|BC''| = 12$. Wyjęty trójkąt ma boki $6$, $6\sqrt{3}$ i $12$.'
    state: { H: 10.392304845413264, etap: 3, pomocniczy: "C',C,B", kat: B, odcinki: '', wyjmij: trojkat, licz: typ, obrot: 35 }
  - title: Pole prostokąta
    text: 'Prostokąt $6 \times 12$ ma pole $72\ \text{cm}^2$.'
    state: { H: 10.392304845413264, etap: 3, pomocniczy: '', odcinki: '', wyjmij: przekroj, licz: 'typ,pole', obrot: 35 }
  - title: Twoja kolej
    text: 'Zmień suwakiem wysokość $H$. Przy jakiej wysokości kąt nachylenia przekroju wynosi $45^\circ$ i co wtedy wiesz o trójkącie $BCC''$?'
    state: { H: 10.392304845413264, etap: 3, pomocniczy: "C',C,B", kat: B, odcinki: '', wyjmij: trojkat, licz: '', obrot: 35 }
parts:
  - id: bryla
    name: Graniastosłup
    text: 'Podstawy $ABCD$ i $A''B''C''D''$ to kwadraty o boku $6$ cm.'
  - id: przekroj
    name: Przekrój ABC′D′
    text: 'Prostokąt – jego bok $AB$ jest prostopadły do ściany $BCC''B''$.'
  - id: odcinki
    name: Dwie prostopadłe
    text: '$BC$ i $BB''$ – obie prostopadłe do $AB$ i leżą na jednej ścianie.'
  - id: trojkat
    name: Trójkąt BCC′
    text: 'Kąt prosty przy $C$. Przyprostokątne: $|BC| = 6$ i $H$, przeciwprostokątna to bok przekroju $BC''$.'
  - id: kat
    name: Kąt nachylenia
    text: 'Kąt $C''BC$ między przekrojem a podstawą – oba ramiona prostopadłe do krawędzi $AB$.'
  - id: wyjety
    name: Prostokąt w prawdziwym kształcie
    text: 'Boki $6$ i $|BC''|$.'
  - id: obliczenia
    name: Rodzaj i pole
    text: 'Pole liczone z modelu, zapisane dokładnie.'
```

Najczęstszy typ zadań z graniastosłupów czworokątnych polega na poprowadzeniu płaszczyzny przez krawędź dolnej podstawy (np. $AB$) i przeciwległą krawędź górnej podstawy ($C'D'$). Wielu uczniów pisze bez dowodu: „przekrój $ABC'D'$ jest prostokątem”. Dlaczego jest to naprawdę prostokąt, a nie tylko równoległobok?

Spójrz na krawędź $AB$ w graniastosłupie prawidłowym czworokątnym $ABCDA'B'C'D'$ (ponieważ przeciwległe krawędzie podstaw $AB$ i $C'D'$ są równoległe i mają równą długość, czworokąt $ABC'D'$ jest równoległobokiem; wystarczy więc wykazać jeden kąt prosty):
- w kwadratowej podstawie $ABCD$ krawędź $AB$ jest prostopadła do krawędzi $BC$,
- ponieważ graniastosłup jest prosty, krawędź $AB$ jest też prostopadła do krawędzi bocznej $BB'$.

Skoro odcinek $AB$ jest prostopadły do dwóch przecinających się prostych ($BC$ i $BB'$) na ścianie bocznej $BCC'B'$, to na mocy twierdzenia o prostej prostopadłej do płaszczyzny odcinek $AB$ jest **prostopadły do całej ściany bocznej** $BCC'B'$ – a więc także do przekątnej tej ściany, czyli do odcinka $BC'$! To właśnie dowodzi, że kąt $\angle ABC' = 90^\circ$ i równoległobok $ABC'D'$ jest prostokątem. Ponadto oba odcinki $BC$ (w podstawie) i $BC'$ (w przekroju) są prostopadłe do wspólnej krawędzi $AB$, więc kąt $\angle C'BC$ jest dokładnie kątem nachylenia płaszczyzny przekroju do podstawy!

```derivation
title: 'Przykład 1: Przekrój prostokątny nachylony do podstawy'
intro: 'Dany jest graniastosłup prawidłowy czworokątny $ABCDA''B''C''D''$ o krawędzi podstawy $a = 6\text{ cm}$. Płaszczyzna przekroju przechodzi przez krawędź dolnej podstawy $AB$ oraz przeciwległą krawędź górnej podstawy $C''D''$ i jest nachylona do płaszczyzny dolnej podstawy pod kątem $\alpha = 60^\circ$.'
task: 'P_{ABC''D''}'
idea: 'Najpierw rozpoznajemy kształt przekroju – okaże się prostokątem, więc jego pole to iloczyn dwóch sąsiednich boków. Brakujący bok $BC''$ wyciągamy z trójkąta prostokątnego na ścianie bocznej. Kąt nachylenia płaszczyzny do podstawy mierzymy między dwiema prostymi prostopadłymi do krawędzi wspólnej $AB$: jedna leży w podstawie, druga w przekroju.'
steps:
  - label: 'Kształt przekroju'
    eq: 'AB \parallel C''D'', \qquad \lvert AB \rvert = \lvert C''D'' \rvert = 6\text{ cm}'
    op: 'Sprawdzamy kąt przy wierzchołku $B$'
    why: 'Czworokąt, w którym dwa przeciwległe boki są równoległe i równe, jest równoległobokiem. Prostokątem stanie się, gdy ma choć jeden kąt prosty. Krawędź $AB$ jest prostopadła do dwóch przecinających się krawędzi ściany $BCC''B''$ ($AB \perp BC$ i $AB \perp BB''$), więc do całej tej ściany – a zatem także do leżącego na niej odcinka $BC''$.'
  - eq: 'AB \perp BC'' \implies ABC''D'' \text{ jest prostokątem}'
    op: 'Wskazujemy kąt nachylenia i trójkąt prostokątny $BCC''$'
    why: 'W podstawie $BC \perp AB$, a w przekroju $BC'' \perp AB$ – obie proste wychodzą z tego samego punktu $B$ prostopadle do krawędzi wspólnej, więc kąt między nimi jest kątem nachylenia przekroju do podstawy. Trójkąt $BCC''$ ma kąt prosty przy $C$, bo krawędź boczna $CC''$ jest prostopadła do podstawy.'
  - label: 'Bok $BC''$'
    eq: '\lvert \angle C''BC \rvert = 60^\circ'
    op: 'Zapisujemy cosinus kąta $60^\circ$ w trójkącie $BCC''$'
    why: 'Znamy przyprostokątną przyległą do tego kąta, $\lvert BC \rvert = 6\text{ cm}$, a szukamy przeciwprostokątnej $BC''$. Cosinus to właśnie stosunek przyprostokątnej przyległej do przeciwprostokątnej.'
  - eq: '\cos 60^\circ = \frac{\lvert BC \rvert}{\lvert BC'' \rvert}'
    op: 'Podstawiamy $\cos 60^\circ = \frac{1}{2}$ oraz $\lvert BC \rvert = 6$'
  - eq: '\frac{1}{2} = \frac{6}{\lvert BC'' \rvert}'
    op: 'Mnożymy obie strony przez $2\lvert BC'' \rvert$'
    why: 'Mnożenie obu stron przez tę samą liczbę dodatnią zachowuje równość, a niewiadoma wychodzi z mianownika: $\lvert BC'' \rvert = 2 \cdot 6$. Sens geometryczny: przy kącie $60^\circ$ przeciwprostokątna jest dwa razy dłuższa od przyległej przyprostokątnej.'
  - eq: '\lvert BC'' \rvert = 12\text{ cm}'
    op: 'Liczymy pole prostokąta $ABC''D''$'
    why: 'Pole prostokąta to iloczyn dwóch sąsiednich boków – tu $AB$ i $BC''$.'
  - label: 'Pole'
    eq: 'P_{ABC''D''} = \lvert AB \rvert \cdot \lvert BC'' \rvert = 6 \cdot 12'
final: 'P_{ABC''D''} = 72\text{ cm}^2'
result: 'Przekrój $ABC''D''$ jest prostokątem o bokach $6\text{ cm}$ oraz $12\text{ cm}$, a jego pole wynosi $72\text{ cm}^2$. Szybka kontrola wysokości graniastosłupa: $H = \lvert CC'' \rvert = 6\operatorname{tg} 60^\circ = 6\sqrt{3}\text{ cm}$, a $6^2 + (6\sqrt{3})^2 = 36 + 108 = 144 = 12^2$, więc wszystkie wymiary w bryle są w pełni spójne.'
```

## Przekrój będący trapezem równoramiennym i obliczanie kąta z kalkulatorem

```scene
model: matematyka/przekroje-graniastoslupa-i-ostroslupa
title: Domykanie przekroju BMND
caption: 'Sześcian z Przykładu 2: $a = 8$ cm, $M$ – środek $B''C''$. Przerywane boki wynikają z reguły równoległych śladów. Przeciągnij bryłę w bok, żeby ją obrócić.'
height: 460
markers: false
params: { widok: przekroj, bryla: graniastoslup, n: 4, a: 8, H: 8, punkty: "M=B'C', N=C'D'", przekroj: "B,D,M", nazwa: BMND }
controls:
  - { id: etap, label: Etap konstrukcji, type: slider, min: 0, max: 3, step: 1, value: 3 }
  - { id: obrot, label: Obrót, type: slider, min: -180, max: 180, step: 5, value: 40 }
steps:
  - title: Trzy dane punkty
    text: 'Płaszczyznę wyznaczają $B$, $D$ i $M$. Na razie znamy tylko te trzy punkty.'
    state: { etap: 0, pomocniczy: '', wyjmij: brak, licz: '', obrot: 40 }
  - title: Ślady z jednej ściany
    text: '$B$ i $D$ leżą w podstawie – łączymy je. $B$ i $M$ leżą na ścianie $BCC''B''$ – też łączymy. $D$ z $M$ nie wolno: to dwie różne ściany.'
    state: { etap: 1, pomocniczy: '', wyjmij: brak, licz: '', obrot: 40 }
  - title: Równoległy ślad u góry
    text: 'Górna podstawa jest równoległa do dolnej, więc ślad przez $M$ jest równoległy do $BD$. Odcinek ze środka $B''C''$ równoległy do $B''D''$ trafia w środek $N$ krawędzi $C''D''$.'
    state: { etap: 2, pomocniczy: '', wyjmij: brak, licz: '', obrot: 40 }
  - title: Ramię z trójkąta na ścianie
    text: 'Ramię $BM$ to przeciwprostokątna trójkąta $BB''M$: $\sqrt{8^2 + 4^2} = 4\sqrt{5}$. Tak samo $DN$ – trapez jest równoramienny.'
    focus: trojkat
    state: { etap: 3, pomocniczy: "M,B',B", kat: brak, wyjmij: trojkat, licz: '', obrot: 40 }
  - title: Trapez w prawdziwym kształcie
    text: 'Podstawy $8\sqrt{2}$ i $4\sqrt{2}$, ramiona $4\sqrt{5}$, wysokość $6\sqrt{2}$. Pole $\frac{8\sqrt{2} + 4\sqrt{2}}{2} \cdot 6\sqrt{2} = 72\ \text{cm}^2$.'
    state: { etap: 3, pomocniczy: '', wyjmij: przekroj, licz: 'typ,pole', obrot: 40 }
  - title: Twoja kolej
    text: 'Cofnij suwak etapu do $1$ i obróć sześcian. Dlaczego bez reguły równoległych śladów nie wiadomo, gdzie płaszczyzna przecina górną podstawę?'
    state: { etap: 1, pomocniczy: '', wyjmij: brak, licz: '', obrot: 40 }
parts:
  - id: bryla
    name: Sześcian
    text: 'Krawędź $8$ cm; niewidoczne krawędzie są przerywane.'
  - id: przekroj
    name: Przekrój BMND
    text: 'Boki z danych punktów rysujemy od razu, pozostałe wynikają z równoległości śladów.'
  - id: trojkat
    name: Trójkąt BB′M
    text: 'Kąt prosty przy $B''$; przyprostokątne $8$ i $4$.'
  - id: wyjety
    name: Trapez w prawdziwym kształcie
    text: 'Przerywane odcinki to wysokości trapezu.'
  - id: obliczenia
    name: Rodzaj i pole
    text: 'Figura rozpoznana z modelu, pole zapisane dokładnie.'
```

Zobaczmy teraz, jak zasada równoległości śladów automatycznie domyka przekrój w sześcianie, gdy podano przekątną dolnej podstawy $BD$ oraz jeden punkt na górnej podstawie – środek $M$ krawędzi $B'C'$ (czyli trzy niewspółliniowe punkty $B$, $D$ i $M$).

Skoro płaszczyzna przekroju tnie dolną podstawę wzdłuż odcinka $BD$, a górna podstawa $A'B'C'D'$ jest **równoległa** do dolnej podstawy $ABCD$, to ślad na górnej podstawie musi wychodzić z punktu $M$ i być **równoległy do $BD$** (a tym samym równoległy do przekątnej górnej podstawy $B'D'$). W trójkącie $\triangle B'C'D'$ odcinek poprowadzony ze środka $M$ boku $B'C'$ równolegle do boku $B'D'$ jest dokładnie odcinkiem łączącym środki dwóch boków trójkąta! Trafia więc dokładnie w środek $N$ krawędzi $C'D'$ i ma długość równą **połowie** przekątnej $B'D'$. Po połączeniu par współpłaszczyznowych punktów ($B$ z $M$ na ścianie $BCC'B'$ oraz $D$ z $N$ na ścianie $DCC'D'$) powstaje pełny przekrój: czworokąt $BMND$.

```derivation
title: 'Przykład 2: Przekrój trapezowy sześcianu – pole i kąt ostry'
intro: 'W sześcianie $ABCDA''B''C''D''$ o krawędzi $a = 8\text{ cm}$ płaszczyzna przekroju przechodzi przez przekątną dolnej podstawy $BD$ oraz środek $M$ krawędzi górnej podstawy $B''C''$.'
idea: 'Na dwóch równoległych płaszczyznach (dolnej i górnej podstawie) płaszczyzna przekroju zostawia równoległe ślady – dzięki temu domykamy przekrój i rozpoznajemy trapez. Potem przenosimy trapez na płaszczyznę: wysokość opuszczona z końca krótszej podstawy tworzy trójkąt prostokątny, z którego liczymy i wysokość (Pitagoras), i kąt ostry (tangens).'
parts:
  - label: 'a) Pole przekroju'
    task: 'P_{BMND}'
    steps:
      - label: 'Kształt przekroju'
        text: 'Ślad przekroju w górnej podstawie jest równoległy do $BD$ (i do $B''D''$), więc łączy $M$ ze środkiem $N$ krawędzi $C''D''$. Dłuższa podstawa trapezu $BMND$ to przekątna kwadratu o boku $8\text{ cm}$:'
        eq: 'b_1 = \lvert BD \rvert = 8\sqrt{2}\text{ cm}'
        op: 'Krótsza podstawa $MN$'
        why: '$MN$ łączy środki dwóch boków trójkąta $B''C''D''$, więc jest jego linią środkową: jest równoległa do $B''D''$ i dwa razy od niej krótsza. A $B''D''$ ma tę samą długość co $BD$.'
      - eq: 'b_2 = \lvert MN \rvert = \frac{1}{2} \cdot 8\sqrt{2} = 4\sqrt{2}\text{ cm}'
        op: 'Liczymy ramię $BM$ z twierdzenia Pitagorasa'
        why: 'Odcinek $BM$ leży na ścianie bocznej $BCC''B''$ jako przeciwprostokątna trójkąta prostokątnego $BB''M$ o przyprostokątnych $\lvert BB'' \rvert = 8\text{ cm}$ oraz $\lvert B''M \rvert = 4\text{ cm}$ (połowa krawędzi).'
      - eq: '\lvert BM \rvert = \sqrt{8^2 + 4^2} = \sqrt{80}'
        op: 'Wyłączamy czynnik przed pierwiastek'
        why: '$80 = 16 \cdot 5$, a pierwiastek iloczynu to iloczyn pierwiastków: $\sqrt{16 \cdot 5} = \sqrt{16} \cdot \sqrt{5} = 4\sqrt{5}$.'
      - eq: '\lvert BM \rvert = 4\sqrt{5}\text{ cm}'
        op: 'Drugie ramię $DN$'
        why: 'Trójkąt $DD''N$ ma te same przyprostokątne ($8\text{ cm}$ i $4\text{ cm}$), więc jest przystający do $BB''M$ i ma tę samą przeciwprostokątną.'
      - eq: '\lvert DN \rvert = \lvert BM \rvert = 4\sqrt{5}\text{ cm}'
        op: 'Liczymy odcinek $x$ odcięty przez wysokość na dłuższej podstawie'
        why: 'Równe ramiona i $MN \parallel BD$ – przekrój jest trapezem równoramiennym. Wysokości opuszczone z $M$ i $N$ odcinają po obu stronach dłuższej podstawy równe odcinki; razem mają $b_1 - b_2$, więc każdy to połowa tej różnicy.'
      - label: 'Wysokość trapezu'
        eq: 'x = \frac{8\sqrt{2} - 4\sqrt{2}}{2} = 2\sqrt{2}\text{ cm}'
        op: 'Stosujemy twierdzenie Pitagorasa'
        why: 'Wysokość $h_t$, odcinek $x$ i ramię $BM$ tworzą trójkąt prostokątny, w którym ramię $\lvert BM \rvert = 4\sqrt{5}$ jest przeciwprostokątną.'
      - eq: 'h_t^2 + (2\sqrt{2})^2 = (4\sqrt{5})^2'
        op: 'Liczymy kwadraty'
        why: 'Kwadrat iloczynu to iloczyn kwadratów, a $(\sqrt{2})^2 = 2$: $(2\sqrt{2})^2 = 4 \cdot 2 = 8$ oraz $(4\sqrt{5})^2 = 16 \cdot 5 = 80$.'
      - eq: 'h_t^2 + 8 = 80'
        op: 'Odejmujemy $8$ od obu stron'
      - eq: 'h_t^2 = 72'
        op: 'Pierwiastkujemy'
        why: 'Długość jest dodatnia, więc bierzemy dodatni pierwiastek. $72 = 36 \cdot 2$, więc $\sqrt{72} = \sqrt{36} \cdot \sqrt{2} = 6\sqrt{2}$.'
      - eq: 'h_t = 6\sqrt{2}\text{ cm}'
        op: 'Podstawiamy do wzoru na pole trapezu'
        why: 'Pole trapezu $P = \frac{b_1 + b_2}{2} \cdot h_t$ to średnia długość podstaw razy wysokość – jakby wyrównać trapez do prostokąta o boku równym tej średniej.'
      - label: 'Pole'
        eq: 'P = \frac{8\sqrt{2} + 4\sqrt{2}}{2} \cdot 6\sqrt{2} = 6\sqrt{2} \cdot 6\sqrt{2}'
        op: 'Mnożymy liczby i pierwiastki osobno: $6 \cdot 6 = 36$, $\sqrt{2} \cdot \sqrt{2} = 2$'
    final: 'P_{BMND} = 72\text{ cm}^2'
  - label: 'b) Kąt ostry trapezu (do $1^\circ$)'
    task: '\varphi'
    idea: 'Kąt ostry $\varphi$ przy dłuższej podstawie leży w tym samym trójkącie prostokątnym co w a): naprzeciw niego jest wysokość $h_t$, a przy nim odcinek $x$. Tangens to stosunek przyprostokątnej przeciwległej do przyległej.'
    steps:
      - eq: '\operatorname{tg}\varphi = \frac{h_t}{x} = \frac{6\sqrt{2}}{2\sqrt{2}}'
        op: 'Skracamy $\sqrt{2}$'
      - eq: '\operatorname{tg}\varphi = 3'
        op: 'Odczytujemy kąt na kalkulatorze ($\operatorname{arctg} 3$)'
        why: 'Dla kątów ostrych tangens rośnie, więc każdej jego wartości odpowiada dokładnie jeden kąt. Kalkulator daje setne części stopnia, które zaokrąglamy do pełnych stopni.'
    final: '\varphi \approx 71{,}57^\circ \approx 72^\circ'
result: 'Przekrój $BMND$ jest trapezem równoramiennym o polu równym dokładnie $72\text{ cm}^2$ i kącie ostrym o mierze około $72^\circ$.'
```

```recap
title: Przypomnienie – funkcje trygonometryczne w trójkącie prostokątnym i kąty rozwarte
prompt: Odśwież definicje funkcji trygonometrycznych wykorzystywane przy przechodzeniu od długości odcinków do miar kątów (i odwrotnie).
tabs:
  - label: Trygonometria kąta ostrego
    text: 'W trójkącie prostokątnym $\sin\alpha = \frac{\text{przyprostokątna naprzeciw }\alpha}{\text{przeciwprostokątna}}$, $\cos\alpha = \frac{\text{przyprostokątna przyległa do }\alpha}{\text{przeciwprostokątna}}$ oraz $\operatorname{tg}\alpha = \frac{\text{przyprostokątna naprzeciw }\alpha}{\text{przyprostokątna przyległa do }\alpha}$.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-iv-2
    linkLabel: Wróć do trygonometrii kąta ostrego
  - label: Kąty rozwarte i tablice lub kalkulator
    text: 'W dowolnym trójkącie przekroju kąt może być rozwarty – wtedy jego cosinus jest ujemny ($\cos(180^\circ - \alpha) = -\cos\alpha$), natomiast w trapezie równoramiennym kąt rozwarty dopełnia kąt ostry do $180^\circ$.'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/trygonometria-kata-rozwartego
    linkLabel: Wróć do trygonometrii kąta rozwartego
  - label: Jak to się łączy z przekrojami graniastosłupów?
    text: 'Po wyznaczeniu boku lub wysokości przekroju z trójkąta prostokątnego funkcje trygonometryczne pozwalają natychmiast wyznaczyć nieznany wymiar z kąta nachylenia albo odczytać przybliżony kąt na kalkulatorze (np. $\operatorname{tg}\varphi = 3 \implies \varphi \approx 72^\circ$).'
```

## Przekroje graniastosłupa prawidłowego trójkątnego

Gdy podstawą graniastosłupa prostego nie jest kwadrat, lecz **trójkąt równoboczny**, równie łatwo wskazujemy kąt nachylenia przekroju do podstawy – kluczem jest **symetria** trójkąta równobocznego i trójkąta równoramiennego!

```scene
model: matematyka/przekroje-graniastoslupa-i-ostroslupa
title: Przekrój ABC′ i jego rzut na podstawę
caption: 'Graniastosłup prawidłowy trójkątny z Przykładu 3: $a = 10$ cm, $H = 5$ cm, $S$ – środek $AB$. Przeciągnij bryłę w bok, żeby ją obrócić. Suwak $H$ zmienia wysokość.'
height: 460
markers: false
params: { widok: przekroj, bryla: graniastoslup, n: 3, a: 10, H: 5, punkty: "S=AB", przekroj: "A,B,C'" }
controls:
  - { id: H, label: Wysokość H, type: slider, min: 1, max: 15, step: 0.5, value: 5, unit: cm }
  - { id: rzut, label: Rzut przekroju na podstawę, type: toggle, value: false }
steps:
  - title: Trójkąt równoramienny
    text: 'Boki $AC''$ i $BC''$ to przeciwprostokątne przystających trójkątów $ACC''$ i $BCC''$ – są równe. Przekrój $ABC''$ jest równoramienny.'
    state: { H: 5, rzut: false, pomocniczy: '', wyjmij: przekroj, licz: typ, obrot: 25 }
  - title: Dwie wysokości z punktu S
    text: '$CS$ – wysokość podstawy, $C''S$ – wysokość przekroju. Obie wychodzą ze środka $S$ i są prostopadłe do $AB$, więc kąt $C''SC$ to kąt nachylenia przekroju.'
    focus: trojkat
    state: { H: 5, rzut: false, pomocniczy: "C',C,S", kat: S, wyjmij: trojkat, licz: '', obrot: 25 }
  - title: Pole przekroju
    text: 'Z trójkąta $C''CS$: $|C''S| = 10$, a podstawa $|AB| = 10$. Pole przekroju to $\frac{1}{2} \cdot 10 \cdot 10 = 50\ \text{cm}^2$.'
    state: { H: 5, rzut: false, pomocniczy: '', wyjmij: przekroj, licz: 'typ,pole', obrot: 25 }
  - title: Cień przekroju
    text: 'Rzut prostokątny przekroju na podstawę to cała podstawa $ABC$. Pole rzutu: $50 \cdot \cos 30^\circ = 25\sqrt{3}$ – dokładnie pole trójkąta równobocznego o boku $10$.'
    focus: rzut
    state: { H: 5, rzut: true, pomocniczy: '', wyjmij: brak, licz: 'pole,kat,rzut', obrot: 25 }
  - title: Twoja kolej
    text: 'Zmieniaj wysokość $H$ i obserwuj trzy liczby: pole przekroju, kąt i $P \cdot \cos\varphi$. Która z nich się nie zmienia – i dlaczego?'
    state: { H: 5, rzut: true, pomocniczy: '', wyjmij: brak, licz: 'pole,kat,rzut', obrot: 25 }
parts:
  - id: bryla
    name: Graniastosłup trójkątny
    text: 'Podstawa – trójkąt równoboczny o boku $10$ cm.'
  - id: przekroj
    name: Przekrój ABC′
    text: 'Trójkąt równoramienny o podstawie $AB$.'
  - id: trojkat
    name: Trójkąt C′CS
    text: 'Kąt prosty przy $C$; przyprostokątne $|CS| = 5\sqrt{3}$ i $H$.'
  - id: kat
    name: Kąt nachylenia
    text: 'Kąt $C''SC$ – oba ramiona prostopadłe do $AB$.'
  - id: rzut
    name: Rzut na podstawę
    text: 'Cień przekroju rzucany pionowo w dół – tu cała podstawa $ABC$.'
  - id: wyjety
    name: Prawdziwy kształt
    text: 'Przekrój bez skrótów perspektywy, z wysokością opuszczoną na $AB$.'
  - id: obliczenia
    name: Obliczenia
    text: 'Pole przekroju, kąt nachylenia do podstawy i pole rzutu.'
```

Rozważ graniastosłup prawidłowy trójkątny $ABCA'B'C'$ o krawędzi podstawy $a = 10\text{ cm}$ i płaszczyznę przekroju przechodzącą przez krawędź dolnej podstawy $AB$ oraz górny wierzchołek $C'$. Jakim trójkątem jest przekrój $\triangle ABC'$? Ponieważ graniastosłup jest prosty, krawędź boczna $CC'$ jest prostopadła do podstawy $ABC$, więc kąty $\angle ACC'$ i $\angle BCC'$ są proste:
- bok $AC'$ jest przeciwprostokątną w trójkącie prostokątnym $\triangle ACC'$, więc z twierdzenia Pitagorasa $\lvert AC' \rvert = \sqrt{a^2 + H^2}$,
- bok $BC'$ jest przeciwprostokątną w trójkącie prostokątnym $\triangle BCC'$, więc z twierdzenia Pitagorasa $\lvert BC' \rvert = \sqrt{a^2 + H^2}$.

Stąd $\lvert AC' \rvert = \lvert BC' \rvert$, czyli przekrój $\triangle ABC'$ jest **trójkątem równoramiennym** o podstawie $AB$. Teraz zastosuj naszą zasadę kąta dwuściennego dla wspólnej krawędzi $AB$:
- oznaczmy przez $S$ środek krawędzi $AB$,
- w podstawie (trójkącie równobocznym $\triangle ABC$) odcinek $CS$ jest wysokością, więc $CS \perp AB$,
- w przekroju (trójkącie równoramiennym $\triangle ABC'$) odcinek $C'S$ jest wysokością opuszczoną na podstawę $AB$, więc $C'S \perp AB$!

Oba odcinki $CS$ i $C'S$ spotykają się w tym samym środku $S$ i oba są prostopadłe do wspólnej krawędzi $AB$. Zatem kątem nachylenia płaszczyzny przekroju $ABC'$ do płaszczyzny podstawy jest dokładnie kąt ostry $\angle C'SC$ w trójkącie prostokątnym $\triangle C'CS$ (kąt prosty przy wierzchołku $C$, ponieważ krawędź boczna $CC'$ jest prostopadła do całej podstawy $ABC$)!

```derivation
title: 'Przykład 3: Przekrój trójkątny graniastosłupa prawidłowego trójkątnego'
intro: 'W graniastosłupie prawidłowym trójkątnym $ABCA''B''C''$ o krawędzi podstawy $a = 10\text{ cm}$ płaszczyzna przekroju przechodzi przez krawędź dolnej podstawy $AB$ i wierzchołek $C''$ górnej podstawy. Kąt nachylenia płaszczyzny przekroju do płaszczyzny dolnej podstawy wynosi $\beta = 30^\circ$.'
idea: 'Kąt nachylenia przekroju do podstawy mierzymy w płaszczyźnie prostopadłej do krawędzi wspólnej $AB$: tworzą go wysokość podstawy $CS$ i wysokość przekroju $C''S$ (obie prostopadłe do $AB$ w jej środku $S$). Wszystko liczymy więc z jednego trójkąta prostokątnego $C''CS$ – kąt prosty przy $C$, kąt $\angle C''SC = 30^\circ$.'
parts:
  - label: 'a) Pole przekroju'
    task: 'P_{\triangle ABC''}'
    steps:
      - text: 'Podstawa to trójkąt równoboczny o boku $a = 10\text{ cm}$, a $S$ – środek krawędzi $AB$. Wysokość podstawy $CS$ liczymy ze wzoru na wysokość trójkąta równobocznego:'
        eq: '\lvert CS \rvert = \frac{a\sqrt{3}}{2} = \frac{10\sqrt{3}}{2} = 5\sqrt{3}\text{ cm}'
        op: 'Zapisujemy cosinus kąta $30^\circ$ w trójkącie $C''CS$'
        why: '$CS$ to przyprostokątna przyległa do kąta $30^\circ$, a szukana wysokość przekroju $C''S$ – przeciwprostokątna. Cosinus wiąże właśnie te dwa boki.'
      - eq: '\cos 30^\circ = \frac{\lvert CS \rvert}{\lvert C''S \rvert}'
        op: 'Podstawiamy $\cos 30^\circ = \frac{\sqrt{3}}{2}$ oraz $\lvert CS \rvert = 5\sqrt{3}$'
      - eq: '\frac{\sqrt{3}}{2} = \frac{5\sqrt{3}}{\lvert C''S \rvert}'
        op: 'Dzielimy obie strony przez $\sqrt{3}$'
        why: 'Ten sam czynnik $\sqrt{3}$ stoi w obu licznikach. Dzielenie obu stron przez tę samą liczbę różną od zera zachowuje równość.'
      - eq: '\frac{1}{2} = \frac{5}{\lvert C''S \rvert}'
        op: 'Mnożymy obie strony przez $2\lvert C''S \rvert$'
        why: 'Niewiadoma wychodzi z mianownika: $\lvert C''S \rvert = 2 \cdot 5$.'
      - eq: '\lvert C''S \rvert = 10\text{ cm}'
        op: 'Liczymy pole trójkąta $ABC''$'
        why: '$C''S$ jest prostopadła do $AB$ (dlatego wyznacza kąt nachylenia), więc jest wysokością trójkąta $ABC''$ opuszczoną na bok $AB$. Pole trójkąta to połowa podstawy razy wysokość.'
      - eq: 'P_{\triangle ABC''} = \frac{1}{2} \cdot \lvert AB \rvert \cdot \lvert C''S \rvert = \frac{1}{2} \cdot 10 \cdot 10'
    final: 'P_{\triangle ABC''} = 50\text{ cm}^2'
  - label: 'b) Wysokość graniastosłupa'
    task: 'H = \lvert CC'' \rvert'
    idea: 'W tym samym trójkącie $C''CS$ krawędź boczna $H$ leży naprzeciw kąta $30^\circ$, a przy nim leży $\lvert CS \rvert = 5\sqrt{3}\text{ cm}$ z a). Tangens to stosunek przyprostokątnej przeciwległej do przyległej.'
    steps:
      - eq: '\operatorname{tg} 30^\circ = \frac{H}{\lvert CS \rvert}'
        op: 'Podstawiamy $\operatorname{tg} 30^\circ = \frac{\sqrt{3}}{3}$ oraz $\lvert CS \rvert = 5\sqrt{3}$'
      - eq: '\frac{\sqrt{3}}{3} = \frac{H}{5\sqrt{3}}'
        op: 'Mnożymy obie strony przez $5\sqrt{3}$'
        why: 'Po prawej zostaje samo $H$. Po lewej $\sqrt{3} \cdot \sqrt{3} = 3$ – pierwiastek pomnożony przez siebie daje liczbę spod pierwiastka – więc ułamek uprości się do liczby całkowitej.'
      - eq: 'H = \frac{5\sqrt{3} \cdot \sqrt{3}}{3} = \frac{15}{3}'
    final: 'H = 5\text{ cm}'
result: 'Przekrój $\triangle ABC''$ jest trójkątem równoramiennym o polu równym $50\text{ cm}^2$, a wysokość graniastosłupa wynosi $H = 5\text{ cm}$.'
```

```callout
kind: ciekawostka
title: Błyskawiczny test kontrolny – twierdzenie o polu rzutu prostokątnego
text: |
  Zauważ niezwykły związek z Przykładu 3: rzutem prostokątnym trójkąta przekroju $\triangle ABC'$ na płaszczyznę dolnej podstawy jest sama podstawa $\triangle ABC$ o polu $P_{\triangle ABC} = \frac{10^2\sqrt{3}}{4} = 25\sqrt{3}\text{ cm}^2$. Sprawdź iloczyn pola przekroju przez cosinus kąta nachylenia $\beta = 30^\circ$:

  $$
  P_{\triangle ABC'} \cdot \cos 30^\circ = 50 \cdot \frac{\sqrt{3}}{2} = 25\sqrt{3} = P_{\triangle ABC}
  $$

  To ogólne prawo geometrii przestrzeni: **pole rzutu prostokątnego wielokąta na płaszczyznę jest równe polu tego wielokąta pomnożonemu przez cosinus kąta nachylenia** płaszczyzny wielokąta do płaszczyzny rzutu (czyli kąta ostrego lub prostego między płaszczyznami, a dla płaszczyzn równoległych $0^\circ$)! Znakomicie służy ono do sprawdzania poprawności obliczeń w zadaniach z przekrojami.
```

## Zadania do samodzielnego rozwiązania

```reveal
title: 'Zadanie 1: Przekrój rombowy sześcianu'
prompt: 'W sześcianie $ABCDA''B''C''D''$ o krawędzi długości $a = 6\text{ cm}$ płaszczyzna przekroju przechodzi przez wierzchołki $A$ i $C''$ oraz środek $P$ krawędzi bocznej $BB''$. Wyznacz figurę przekroju, uzasadnij, że jest to romb, i oblicz jego pole.'
hint: 'Wykorzystaj zasadę równoległości śladów na równoległych ścianach bocznych $ABB''A''$ oraz $DCC''D''$, aby znaleźć czwarty wierzchołek przekroju na krawędzi $DD''$. Pole rombu najłatwiej policzyć z jego przekątnych: $P = \frac{1}{2}d_1 d_2$.'
parts:
  - label: 'a) Figura przekroju – dlaczego romb?'
    task: 'APC''Q \text{ jest rombem}'
    idea: 'Płaszczyzna przecina dwie równoległe ściany wzdłuż prostych równoległych – to pozwala znaleźć czwarty wierzchołek $Q$ na krawędzi $DD''$. Romb rozpoznamy po czterech równych bokach; każdy bok liczymy z twierdzenia Pitagorasa na ścianie sześcianu.'
    steps:
      - text: 'Punkty $A$ i $P$ leżą na ścianie $ABB''A''$, a ściana $DCC''D''$ jest do niej równoległa, więc ślad z $C''$ na tej ścianie jest równoległy do $AP$ i przecina krawędź $DD''$ w punkcie $Q$:'
        eq: 'C''Q \parallel AP, \qquad Q \in DD'''
        op: 'Porównujemy trójkąty $ABP$ i $C''D''Q$'
        why: 'Oba są prostokątne, mają równe przyprostokątne $\lvert AB \rvert = \lvert C''D'' \rvert = 6\text{ cm}$ i równe kąty ostre przy nich ($\angle BAP = \angle D''C''Q$, bo $AB \parallel C''D''$ oraz $AP \parallel C''Q$). Z cechy KBK są przystające, więc mają też równe drugie przyprostokątne.'
      - eq: '\lvert D''Q \rvert = \lvert BP \rvert = 3\text{ cm}'
        op: 'Odległość $Q$ od dolnej podstawy'
        why: 'Cała krawędź $DD''$ ma $6\text{ cm}$, a odcinek $D''Q$ – $3\text{ cm}$; reszta należy do odcinka $DQ$.'
      - eq: '\lvert DQ \rvert = 6 - 3 = 3\text{ cm} = \lvert BP \rvert'
        note: 'Punkt $Q$ jest więc środkiem krawędzi $DD''$ – tak jak $P$ jest środkiem $BB''$.'
        op: 'Liczymy bok $AP$ z twierdzenia Pitagorasa'
        why: '$AP$ to przeciwprostokątna trójkąta prostokątnego $ABP$ o przyprostokątnych $6\text{ cm}$ i $3\text{ cm}$. Na koniec $\sqrt{45} = \sqrt{9 \cdot 5} = 3\sqrt{5}$.'
      - eq: '\lvert AP \rvert = \sqrt{6^2 + 3^2} = \sqrt{45} = 3\sqrt{5}\text{ cm}'
        op: 'Tak samo pozostałe trzy boki'
        why: 'Boki $PC''$, $C''Q$ i $QA$ też są przeciwprostokątnymi trójkątów prostokątnych na ścianach sześcianu o przyprostokątnych $6\text{ cm}$ i $3\text{ cm}$. Wszystkie te trójkąty są przystające, więc boki przekroju są równe – a czworokąt o czterech równych bokach jest rombem.'
    final: '\lvert AP \rvert = \lvert PC'' \rvert = \lvert C''Q \rvert = \lvert QA \rvert = 3\sqrt{5}\text{ cm}'
  - label: 'b) Pole rombu'
    task: 'P_{APC''Q}'
    idea: 'Pole rombu najprościej liczyć z przekątnych: $P = \frac{1}{2}d_1 d_2$. Przekątne rombu są prostopadłe i dzielą go na cztery trójkąty prostokątne, które razem dają połowę prostokąta o bokach $d_1$ i $d_2$.'
    steps:
      - text: 'Przekątna $AC''$ jest przekątną całego sześcianu, czyli ma długość $a\sqrt{3}$. Czworokąt $BPQD$ jest prostokątem ($BP \parallel DQ$, oba odcinki mają $3\text{ cm}$ i są prostopadłe do podstawy), więc $PQ$ ma długość przekątnej podstawy $BD$, czyli $a\sqrt{2}$:'
        eq: 'd_1 = 6\sqrt{3}\text{ cm}, \qquad d_2 = 6\sqrt{2}\text{ cm}'
        op: 'Podstawiamy obie przekątne do wzoru na pole rombu'
        why: 'Liczby mnożymy osobno i pierwiastki osobno: $\frac{1}{2} \cdot 6 \cdot 6 = 18$ oraz $\sqrt{3} \cdot \sqrt{2} = \sqrt{6}$.'
      - eq: 'P = \frac{1}{2} \cdot 6\sqrt{3} \cdot 6\sqrt{2}'
    final: 'P_{APC''Q} = 18\sqrt{6}\text{ cm}^2'
result: 'Przekrój $APC''Q$ jest rombem (niebędącym kwadratem, ponieważ $d_1 \neq d_2$) o boku $3\sqrt{5}\text{ cm}$ i polu równym $18\sqrt{6}\text{ cm}^2$.'
```

```reveal
title: 'Zadanie 2: Przekrój trójkątny graniastosłupa prawidłowego czworokątnego – pole i kąt nachylenia z kalkulatorem'
prompt: 'Dany jest graniastosłup prawidłowy czworokątny $ABCDA''B''C''D''$ o krawędzi podstawy $a = 8\text{ cm}$ i wysokości $H = 7\text{ cm}$. Przez wierzchołki $A$, $C$ oraz $D''$ poprowadzono płaszczyznę przekroju. Oblicz pole przekroju $\triangle ACD''$ oraz przybliżoną (z dokładnością do $1^\circ$) miarę kąta nachylenia płaszczyzny tego przekroju do płaszczyzny dolnej podstawy.'
hint: 'Oznacz środek kwadratowej podstawy przez $O$ (punkt przecięcia przekątnych $AC$ i $BD$). Zauważ, że $DO \perp AC$ oraz $D''O \perp AC$, więc szukany kąt nachylenia leży w trójkącie prostokątnym $\triangle D''DO$!'
parts:
  - label: 'a) Pole przekroju'
    task: 'P_{\triangle ACD''}'
    idea: 'Przekrój jest trójkątem równoramiennym: $\lvert AD'' \rvert = \lvert CD'' \rvert = \sqrt{8^2 + 7^2} = \sqrt{113}$ (przekątne dwóch przystających ścian bocznych). Wysokość trójkąta równoramiennego opada na środek podstawy $AC$, czyli na środek $O$ kwadratu – i jest przeciwprostokątną trójkąta prostokątnego $D''DO$.'
    steps:
      - text: 'Podstawa przekroju to przekątna kwadratu o boku $8\text{ cm}$:'
        eq: '\lvert AC \rvert = 8\sqrt{2}\text{ cm}'
        op: 'Połowa przekątnej: odcinek $DO$'
        why: 'Przekątne kwadratu są równe, prostopadłe i dzielą się na połowy, więc $DO \perp AC$ oraz $\lvert DO \rvert = \frac{1}{2} \lvert BD \rvert$.'
      - eq: '\lvert DO \rvert = 4\sqrt{2}\text{ cm}'
        op: 'Stosujemy twierdzenie Pitagorasa w trójkącie $D''DO$'
        why: 'Krawędź $DD''$ jest prostopadła do podstawy, więc trójkąt $D''DO$ ma kąt prosty przy $D$, a $D''O$ jest jego przeciwprostokątną. Zarazem $D''O$ łączy wierzchołek trójkąta równoramiennego $ACD''$ ze środkiem podstawy – jest więc wysokością przekroju.'
      - eq: '\lvert D''O \rvert = \sqrt{\lvert DD'' \rvert^2 + \lvert DO \rvert^2} = \sqrt{7^2 + (4\sqrt{2})^2}'
        op: 'Liczymy kwadraty i pierwiastek'
        why: '$7^2 = 49$, a $(4\sqrt{2})^2 = 16 \cdot 2 = 32$ – kwadrat iloczynu to iloczyn kwadratów. Suma $49 + 32 = 81$ to kwadrat liczby całkowitej.'
      - eq: '\lvert D''O \rvert = \sqrt{49 + 32} = \sqrt{81} = 9\text{ cm}'
        op: 'Pole trójkąta: połowa podstawy razy wysokość'
      - eq: 'P_{\triangle ACD''} = \frac{1}{2} \cdot 8\sqrt{2} \cdot 9'
    final: 'P_{\triangle ACD''} = 36\sqrt{2}\text{ cm}^2'
  - label: 'b) Kąt nachylenia do podstawy (do $1^\circ$)'
    task: '\alpha'
    idea: 'Kąt między płaszczyznami mierzymy w płaszczyźnie prostopadłej do ich krawędzi wspólnej $AC$: leżą w niej $DO \perp AC$ (w podstawie) i $D''O \perp AC$ (w przekroju). Szukany kąt to więc $\alpha = \angle D''OD$ w trójkącie prostokątnym $D''DO$ z a). Sinus to przyprostokątna naprzeciw kąta przez przeciwprostokątną.'
    steps:
      - eq: '\sin\alpha = \frac{\lvert DD'' \rvert}{\lvert D''O \rvert} = \frac{7}{9} \approx 0{,}7778'
        op: 'Odczytujemy kąt na kalkulatorze ($\arcsin \frac{7}{9}$)'
        why: 'Dla kątów ostrych sinus rośnie, więc wartość $\frac{7}{9}$ wyznacza dokładnie jeden kąt ostry. Wynik zaokrąglamy do $1^\circ$.'
    final: '\alpha \approx 51{,}06^\circ \approx 51^\circ'
result: 'Pole przekroju $\triangle ACD''$ wynosi $36\sqrt{2}\text{ cm}^2$, a płaszczyzna przekroju jest nachylona do płaszczyzny podstawy pod kątem około $51^\circ$.'
```

```reveal
title: 'Zadanie 3: Przekrój osiowy graniastosłupa prawidłowego sześciokątnego'
prompt: 'Dany jest graniastosłup prawidłowy sześciokątny $ABCDEFA''B''C''D''E''F''$ o krawędzi podstawy $a = 4\text{ cm}$. Przekątna $AD''$ przekroju przechodzącego przez krawędzie boczne $AA''$ oraz $DD''$ jest nachylona do płaszczyzny podstawy pod kątem $60^\circ$. Wyznacz figurę tego przekroju i oblicz jego pole.'
hint: 'Sześciokąt foremny dzieli się na sześć przystających trójkątów równobocznych o boku $a$, więc jego najdłuższa przekątna $AD$ ma długość $2a$. Wykorzystaj trójkąt prostokątny $\triangle ADD''$.'
idea: 'Krawędzie boczne $AA''$ i $DD''$ są równoległe, równe $H$ i prostopadłe do podstawy (a więc i do przekątnej $AD$), więc przekrój $ADD''A''$ jest **prostokątem** o bokach $\lvert AD \rvert$ i $H$. Brakującą wysokość $H$ wyciągamy z trójkąta prostokątnego $ADD''$, w którym znamy kąt $60^\circ$.'
steps:
  - text: 'Sześciokąt foremny składa się z sześciu trójkątów równobocznych o boku $a$, więc najdłuższa przekątna $AD$ to dwa boki:'
    eq: '\lvert AD \rvert = 2a = 2 \cdot 4 = 8\text{ cm}'
    op: 'Zapisujemy tangens kąta nachylenia w trójkącie $ADD''$'
    why: 'Kąt prostej z płaszczyzną to kąt między prostą a jej rzutem na tę płaszczyznę. Rzutem $AD''$ na podstawę jest $AD$ (bo $DD''$ jest prostopadła do podstawy), więc $\angle D''AD = 60^\circ$, a trójkąt $ADD''$ ma kąt prosty przy $D$. Naprzeciw kąta $60^\circ$ leży $H$, przy nim – $AD$; łączy je tangens.'
  - eq: '\operatorname{tg} 60^\circ = \frac{H}{\lvert AD \rvert}'
    op: 'Podstawiamy $\operatorname{tg} 60^\circ = \sqrt{3}$ oraz $\lvert AD \rvert = 8$'
  - eq: '\sqrt{3} = \frac{H}{8}'
    op: 'Mnożymy obie strony przez $8$'
    why: 'Mnożenie obu stron przez tę samą liczbę zachowuje równość, a po prawej zostaje samo $H$.'
  - eq: 'H = 8\sqrt{3}\text{ cm}'
    op: 'Pole prostokąta $ADD''A''$ – iloczyn sąsiednich boków'
  - eq: 'P_{ADD''A''} = \lvert AD \rvert \cdot H = 8 \cdot 8\sqrt{3}'
final: 'P_{ADD''A''} = 64\sqrt{3}\text{ cm}^2'
result: 'Przekrój $ADD''A''$ jest prostokątem o bokach $8\text{ cm}$ oraz $8\sqrt{3}\text{ cm}$, a jego pole wynosi $64\sqrt{3}\text{ cm}^2$.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Płaszczyzna przekroju przecina dwie równoległe ściany graniastosłupa prostego. Odcinki wspólne tej płaszczyzny z obiema ścianami są ZAWSZE:'
    options:
      - text: 'równej długości.'
        feedback: 'Niekoniecznie! W przekroju trapezowym $BMND$ sześcianu (Przykład 2) oba odcinki leżą na równoległych podstawach, ale jeden ma długość $a\sqrt{2}$, a drugi tylko $\frac{a\sqrt{2}}{2}$.'
      - text: 'prostopadłe do siebie.'
        feedback: 'Odcinki leżące w dwóch płaszczyznach równoległych mogą mieć kierunki prostopadłe jako proste skośne, lecz tutaj oba odcinki leżą jednocześnie w **jednej płaszczyźnie przekroju** $\pi$ – skoro więc leżą na jednej płaszczyźnie i są rozłączne, muszą być równoległe.'
      - text: 'skośne.'
        feedback: 'Proste skośne nie leżą w żadnej wspólnej płaszczyźnie, tymczasem oba odcinki przekroju leżą razem w płaszczyźnie tnącej $\pi$!'
      - text: 'równoległe do siebie.'
        correct: true
    explanation: |
      Dwa odcinki przekroju leżą jednocześnie w jednej płaszczyźnie tnącej $\pi$ oraz w dwóch rozłącznych płaszczyznach równoległych. Ponieważ nie mogą mieć żadnego punktu wspólnego, a są współpłaszczyznowe, muszą być **równoległe**.
  - question: 'W sześcianie $ABCDA''B''C''D''$ o krawędzi $a = 4\text{ cm}$ poprowadzono przekrój przez wierzchołki $A$, $C$ oraz $D''$. Ile wynosi pole tego przekroju?'
    options:
      - text: '$4\sqrt{3}\text{ cm}^2$'
        feedback: 'To byłoby pole trójkąta równobocznego o boku $4\text{ cm}$. Tymczasem boki przekroju $\triangle ACD''$ są **przekątnymi ścian** sześcianu o długości $4\sqrt{2}\text{ cm}$, a nie jego krawędziami!'
      - text: '$8\sqrt{3}\text{ cm}^2$'
        correct: true
      - text: '$16\sqrt{3}\text{ cm}^2$'
        feedback: 'Sprawdź dzielenie przez $4$ we wzorze na pole trójkąta równobocznego: $\frac{(4\sqrt{2})^2\sqrt{3}}{4} = \frac{32\sqrt{3}}{4}$.'
      - text: '$8\sqrt{2}\text{ cm}^2$'
        feedback: 'W trójkącie równobocznym we wzorze na pole zawsze pojawia się czynnik $\sqrt{3}$, a kwadrat z $\sqrt{2}$ daje liczbę wymierną $2$.'
    explanation: |
      Każdy z trzech boków przekroju $\triangle ACD'$ jest przekątną kwadratowej ściany sześcianu o boku $4\text{ cm}$:

      $$
      \lvert AC \rvert = \lvert CD' \rvert = \lvert AD' \rvert = 4\sqrt{2}\text{ cm}
      $$

      Przekrój jest więc trójkątem równobocznym o boku $b = 4\sqrt{2}\text{ cm}$, a jego pole wynosi:

      $$
      P = \frac{b^2\sqrt{3}}{4} = \frac{(4\sqrt{2})^2 \cdot \sqrt{3}}{4} = \frac{32\sqrt{3}}{4} = 8\sqrt{3}\text{ cm}^2
      $$
  - question: 'W sześcianie $ABCDA''B''C''D''$ o krawędzi $a = 5\text{ cm}$ rozważamy przekrój przechodzący przez przeciwległe krawędzie boczne $AA''$ oraz $CC''$. Jaką figurą jest ten przekrój i jakie ma pole?'
    options:
      - text: 'Kwadratem o polu $25\text{ cm}^2$.'
        feedback: 'Przekrój $ACC''A''$ ma wysokość równą krawędzi $5\text{ cm}$, ale jego podstawa $AC$ jest przekątną kwadratu, więc jest dłuższa niż $5\text{ cm}$!'
      - text: 'Prostokątem o polu $25\sqrt{3}\text{ cm}^2$.'
        feedback: 'Długość $5\sqrt{3}\text{ cm}$ to przekątna całego sześcianu $AC''$ (czyli przekątna tego prostokąta), natomiast bok $AC$ ma długość $5\sqrt{2}\text{ cm}$.'
      - text: 'Prostokątem o polu $25\sqrt{2}\text{ cm}^2$.'
        correct: true
      - text: 'Rombem o polu $50\text{ cm}^2$.'
        feedback: 'Krawędzie boczne $AA''$ i $CC''$ są prostopadłe do podstawy, więc kąty przekroju wynoszą $90^\circ$, a sąsiednie boki ($5$ i $5\sqrt{2}$) mają różne długości.'
    explanation: |
      Krawędzie boczne $AA'$ i $CC'$ mają długość $5\text{ cm}$ i są prostopadłe do przekątnej podstawy $AC$ o długości $5\sqrt{2}\text{ cm}$. Przekrój $ACC'A'$ jest więc prostokątem o polu:

      $$
      P = \lvert AC \rvert \cdot \lvert AA' \rvert = 5\sqrt{2} \cdot 5 = 25\sqrt{2}\text{ cm}^2
      $$
  - question: 'W graniastosłupie prawidłowym czworokątnym $ABCDA''B''C''D''$ o krawędzi podstawy $a = 4\text{ cm}$ płaszczyzna przekroju przechodzącego przez krawędzie $AB$ i $C''D''$ jest nachylona do podstawy pod kątem $45^\circ$. Jakie jest pole tego przekroju?'
    options:
      - text: '$16\sqrt{2}\text{ cm}^2$'
        correct: true
      - text: '$16\text{ cm}^2$'
        feedback: 'Liczba $16\text{ cm}^2$ to pole podstawy $ABCD$, a nie nachylonego przekroju $ABC''D''$! Ponieważ bok $BC''$ jest przeciwprostokątną w trójkącie prostokątnym $\triangle BCC''$, przekrój ma większe pole niż podstawa.'
      - text: '$32\text{ cm}^2$'
        feedback: 'W trójkącie prostokątnym równoramiennym $\triangle BCC''$ o przyprostokątnej $4\text{ cm}$ przeciwprostokątna wynosi $4\sqrt{2}\text{ cm}$, a nie $8\text{ cm}$.'
      - text: '$8\sqrt{2}\text{ cm}^2$'
        feedback: 'Przekrój $ABC''D''$ jest prostokątem, a nie trójkątem – jego pole to iloczyn boków $\lvert AB \rvert \cdot \lvert BC'' \rvert$, bez mnożenia przez $\frac{1}{2}$!'
    explanation: |
      Przekrój $ABC'D'$ jest prostokątem, a kątem jego nachylenia do podstawy jest $\angle C'BC = 45^\circ$ w trójkącie prostokątnym $\triangle BCC'$. Zapisujemy cosinus kąta $45^\circ$:

      $$
      \cos 45^\circ = \frac{\lvert BC \rvert}{\lvert BC' \rvert}
      $$

      Podstawiamy $\cos 45^\circ = \frac{\sqrt{2}}{2}$ oraz $\lvert BC \rvert = 4\text{ cm}$:

      $$
      \frac{\sqrt{2}}{2} = \frac{4}{\lvert BC' \rvert}
      $$

      Mnożymy na krzyż i usuwamy niewymierność z mianownika:

      $$
      \lvert BC' \rvert = \frac{8}{\sqrt{2}} = \frac{8\sqrt{2}}{2} = 4\sqrt{2}\text{ cm}
      $$

      Pole prostokąta $ABC'D'$ wynosi:

      $$
      P = \lvert AB \rvert \cdot \lvert BC' \rvert = 4 \cdot 4\sqrt{2} = 16\sqrt{2}\text{ cm}^2
      $$
```

## Podsumowanie

- **Dwie zasady konstruowania przekroju:** bokiem przekroju wolno łączyć wyłącznie punkty leżące na **tej samej ścianie** bryły, a ślady płaszczyzny przekroju na dwóch **ścianach równoległych** (gdy są odcinkami) są zawsze **równoległe**.
- **Dowód kształtu zamiast zgadywania:** aby uzasadnić, że przekrój jest prostokątem, pokaż prostopadłość jednej krawędzi do całej sąsiedniej ściany bocznej (np. $AB \perp BCC'B' \implies AB \perp BC'$); dla trapezu równoramiennego i rombu porównaj długości boków wyliczone z trójkątów prostokątnych na ścianach.
- **Poprawny kąt nachylenia przekroju do podstawy:** zawsze szukaj punktu $S$ na wspólnej krawędzi $k$ przekroju i podstawy, z którego oba ramiona kąta (jedno w podstawie, drugie w przekroju) wychodzą pod kątem $90^\circ$ do krawędzi $k$ i tworzą kąt ostry lub prosty.
- **Przejście z 3D na 2D:** nigdy nie zgaduj długości na przestrzennym szkicu – wyjmij pojedynczy trójkąt prostokątny (na ścianie bocznej albo wewnątrz bryły z krawędzią boczną $H$) i oblicz brakujące wymiary z twierdzenia Pitagorasa lub funkcji $\sin$, $\cos$, $\operatorname{tg}$.
- **Kontrola za pomocą rzutu prostokątnego:** gdy płaszczyzna przekroju jest nachylona do podstawy pod kątem $\beta$, zachodzi pomocna równość kontrolna $P_{\text{rzutu}} = P_{\text{przekroju}} \cdot \cos\beta$ (dla przekroju nachylonego pod kątem ostrym $0^\circ < \beta < 90^\circ$ pole przekroju jest zawsze większe od pola jego rzutu na podstawę; dla przekroju równoległego do podstawy pola są równe).
