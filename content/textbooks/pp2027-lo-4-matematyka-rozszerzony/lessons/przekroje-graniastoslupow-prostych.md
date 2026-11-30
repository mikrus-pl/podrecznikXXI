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
title: 'Przykład 1: Przekrój prostokątny z kątem nachylenia do podstawy'
intro: 'Dany jest graniastosłup prawidłowy czworokątny $ABCDA''B''C''D''$ o krawędzi podstawy $a = 6\text{ cm}$. Płaszczyzna przekroju przechodzi przez krawędź dolnej podstawy $AB$ oraz przeciwległą krawędź górnej podstawy $C''D''$ i jest nachylona do płaszczyzny dolnej podstawy pod kątem $\alpha = 60^\circ$. Obliczymy pole tego przekroju.'
steps:
  - label: Krok 1 – Uzasadnienie kształtu przekroju i wskazanie kąta nachylenia
    text: 'Krawędzie $AB$ i $C''D''$ są równoległe i mają równą długość $6\text{ cm}$, więc czworokąt $ABC''D''$ jest równoległobokiem. Krawędź $AB$ jest prostopadła do ściany bocznej $BCC''B''$ (bo $AB \perp BC$ oraz $AB \perp BB''$), zatem $AB \perp BC''$ i przekrój $ABC''D''$ jest **prostokątem**. Ponieważ zarówno $BC \perp AB$, jak i $BC'' \perp AB$, kątem nachylenia przekroju do podstawy jest kąt ostry $\angle C''BC = 60^\circ$.'
    eq: 'P_{ABC''D''} = \lvert AB \rvert \cdot \lvert BC'' \rvert'
    op: 'Wyjmujemy ze ściany bocznej trójkąt prostokątny $\triangle BCC''$ (kąt prosty przy wierzchołku $C$)'
    why: 'W trójkącie prostokątnym $\triangle BCC''$ znamy przyprostokątną przyległą $\lvert BC \rvert = 6\text{ cm}$ oraz kąt ostry $\angle C''BC = 60^\circ$, a szukamy przeciwprostokątnej $\lvert BC'' \rvert$.'
  - label: Krok 2 – Obliczenie drugiego boku prostokąta BC' z cosinusa
    eq: '\cos 60^\circ = \frac{\lvert BC \rvert}{\lvert BC'' \rvert}'
    op: 'Podstawiamy $\cos 60^\circ = \frac{1}{2}$ oraz $\lvert BC \rvert = 6$'
    why: 'Otrzymujemy proste równanie na szukany bok przekroju $\lvert BC'' \rvert$.'
  - eq: '\frac{1}{2} = \frac{6}{\lvert BC'' \rvert}'
    op: 'Mnożymy na krzyż (lub obie strony przez $2\lvert BC'' \rvert$)'
    why: 'Wyznaczamy dokładną długość boku $\lvert BC'' \rvert$.'
  - eq: '\lvert BC'' \rvert = 12\text{ cm}'
    op: 'Podstawiamy $\lvert AB \rvert = 6\text{ cm}$ oraz $\lvert BC'' \rvert = 12\text{ cm}$ do wzoru na pole prostokąta'
    why: 'Znamy już długości obu prostopadłych boków przekroju $ABC''D''$.'
  - label: Krok 3 – Obliczenie pola przekroju
    eq: 'P_{ABC''D''} = 6 \cdot 12 = 72\text{ cm}^2'
    note: 'Szybka kontrola wysokości graniastosłupa: $H = \lvert CC'' \rvert = 6\operatorname{tg} 60^\circ = 6\sqrt{3}\text{ cm}$, a $6^2 + (6\sqrt{3})^2 = 36 + 108 = 144 = 12^2$, więc wszystkie wymiary w bryle są w pełni spójne.'
result: 'Przekrój $ABC''D''$ jest prostokątem o bokach $6\text{ cm}$ oraz $12\text{ cm}$, a jego pole wynosi $72\text{ cm}^2$.'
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
title: 'Przykład 2: Przekrój trapezowy sześcianu – pole i miara kąta ostrego'
intro: 'W sześcianie $ABCDA''B''C''D''$ o krawędzi $a = 8\text{ cm}$ płaszczyzna przekroju przechodzi przez przekątną dolnej podstawy $BD$ oraz środek $M$ krawędzi górnej podstawy $B''C''$. Obliczymy pole przekroju oraz przybliżoną (do $1^\circ$) miarę jego kąta ostrego.'
steps:
  - label: Krok 1 – Domknięcie przekroju i obliczenie długości obu podstaw trapezu
    text: 'Z zasady równoległości śladów na równoległych podstawach odcinek w górnej podstawie jest równoległy do $BD$ (i do $B''D''$), więc łączy środek $M$ krawędzi $B''C''$ ze środkiem $N$ krawędzi $C''D''$. Dłuższa podstawa $BD$ to przekątna kwadratu o boku $8\text{ cm}$, a krótsza podstawa $MN$ jest połową przekątnej $B''D''$.'
    eq: 'b_1 = 8\sqrt{2}\text{ cm}, \qquad b_2 = \frac{1}{2} \cdot 8\sqrt{2} = 4\sqrt{2}\text{ cm}'
    op: 'Obliczamy długości ramion $BM$ i $DN$ z trójkątów prostokątnych na ścianach bocznych'
    why: 'Odcinek $BM$ leży na ścianie bocznej $BCC''B''$ jako przeciwprostokątna trójkąta prostokątnego $\triangle BB''M$ o przyprostokątnych $\lvert BB'' \rvert = 8\text{ cm}$ oraz $\lvert B''M \rvert = 4\text{ cm}$.'
  - label: Krok 2 – Obliczenie długości ramion i potwierdzenie równoramienności
    eq: '\lvert BM \rvert = \sqrt{8^2 + 4^2} = \sqrt{80}'
    op: 'Wyłączamy czynnik $4$ przed znak pierwiastka ($\sqrt{80} = \sqrt{16 \cdot 5}$) i zauważamy, że z przystawania trójkątów $\triangle BB''M \equiv \triangle DD''N$ zachodzi $\lvert DN \rvert = \lvert BM \rvert$'
    why: 'Skoro $MN \parallel BD$ oraz $\lvert BM \rvert = \lvert DN \rvert = 4\sqrt{5}\text{ cm}$, przekrój $BMND$ jest **trapezem równoramiennym**.'
  - eq: '\lvert BM \rvert = \lvert DN \rvert = 4\sqrt{5}\text{ cm}'
    op: 'Przenosimy trapez równoramienny $BMND$ na płaszczyznę i wyznaczamy odcinek $x$ odcięty przez wysokość na dłuższej podstawie'
    why: 'W trapezie równoramiennym wysokości opuszczone z krótszej podstawy odcinają po obu stronach dłuższej podstawy równe odcinki o długości $x = \frac{b_1 - b_2}{2}$.'
  - label: Krok 3 – Wyznaczenie odcinka odciętego przez wysokość trapezu
    eq: 'x = \frac{8\sqrt{2} - 4\sqrt{2}}{2} = 2\sqrt{2}\text{ cm}'
    op: 'Stosujemy twierdzenie Pitagorasa w trójkącie prostokątnym o przeciwprostokątnej $\lvert BM \rvert = 4\sqrt{5}$ i przyprostokątnej $x = 2\sqrt{2}$'
    why: 'Chcemy obliczyć dokładną wysokość $h_t$ trapezu $BMND$.'
  - label: Krok 4 – Obliczenie wysokości trapezu i jego pola
    eq: 'h_t^2 + (2\sqrt{2})^2 = (4\sqrt{5})^2'
    op: 'Obliczamy kwadraty $(2\sqrt{2})^2 = 8$ oraz $(4\sqrt{5})^2 = 80$, po czym odejmujemy $8$ od obu stron'
    why: 'Izolujemy kwadrat wysokości $h_t^2$.'
  - eq: 'h_t^2 = 72'
    op: 'Wyciągamy pierwiastek kwadratowy i rozkładamy liczbę podpierwiastkową jako $72 = 36 \cdot 2$'
    why: 'Długość wysokości trapezu jest liczbą dodatnią, więc wybieramy dodatni pierwiastek z liczby $72$.'
  - eq: 'h_t = 6\sqrt{2}\text{ cm}'
    op: 'Podstawiamy $b_1 = 8\sqrt{2}$, $b_2 = 4\sqrt{2}$ oraz $h_t = 6\sqrt{2}$ do wzoru na pole trapezu'
    why: 'Wszystkie trzy wielkości ze wzoru $P = \frac{b_1 + b_2}{2} \cdot h_t$ są już znane.'
  - eq: 'P = \frac{8\sqrt{2} + 4\sqrt{2}}{2} \cdot 6\sqrt{2} = 6\sqrt{2} \cdot 6\sqrt{2} = 72\text{ cm}^2'
    op: 'Obliczamy tangens kąta ostrego $\varphi$ trapezu w tym samym trójkącie prostokątnym o przyprostokątnych $h_t$ i $x$'
    why: 'Z definicji tangensa $\operatorname{tg}\varphi = \frac{h_t}{x}$; po uproszczeniu odczytamy przybliżoną miarę kąta na kalkulatorze.'
  - label: Krok 5 – Obliczenie miary kąta ostrego trapezu z kalkulatorem
    eq: '\operatorname{tg}\varphi = \frac{6\sqrt{2}}{2\sqrt{2}} = 3'
    op: 'Odczytujemy przybliżoną miarę kąta na kalkulatorze naukowym ($\operatorname{arctg} 3$)'
    why: 'Tangens kąta ostrego jednoznacznie wyznacza jego miarę; kalkulator daje dokładność do setnych części stopnia, którą zaokrąglamy do pełnych stopni.'
  - eq: '\varphi \approx 71{,}57^\circ \approx 72^\circ'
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
intro: 'W graniastosłupie prawidłowym trójkątnym $ABCA''B''C''$ o krawędzi podstawy $a = 10\text{ cm}$ płaszczyzna przekroju przechodzi przez krawędź dolnej podstawy $AB$ i wierzchołek $C''$ górnej podstawy. Kąt nachylenia płaszczyzny przekroju do płaszczyzny dolnej podstawy wynosi $\beta = 30^\circ$. Obliczymy pole przekroju $\triangle ABC''$ oraz wysokość $H$ graniastosłupa.'
steps:
  - label: Krok 1 – Obliczenie wysokości podstawy CS
    text: 'Podstawą graniastosłupa jest trójkąt równoboczny $\triangle ABC$ o boku $a = 10\text{ cm}$. Wysokość podstawy $h_p = \lvert CS \rvert$ (gdzie $S$ jest środkiem krawędzi $AB$) wyznaczamy ze wzoru na wysokość trójkąta równobocznego.'
    eq: '\lvert CS \rvert = \frac{a\sqrt{3}}{2} = \frac{10\sqrt{3}}{2} = 5\sqrt{3}\text{ cm}'
    op: 'W trójkącie prostokątnym $\triangle C''CS$ (kąt prosty przy $C$, $\angle C''SC = 30^\circ$) wyznaczamy wysokość przekroju $\lvert C''S \rvert$ z cosinusa'
    why: 'Odcinek $CS$ jest przyprostokątną przyległą do kąta $30^\circ$, a wysokość przekroju $C''S$ jest przeciwprostokątną trójkąta $\triangle C''CS$.'
  - label: Krok 2 – Obliczenie wysokości przekroju C'S
    eq: '\cos 30^\circ = \frac{\lvert CS \rvert}{\lvert C''S \rvert}'
    op: 'Podstawiamy $\cos 30^\circ = \frac{\sqrt{3}}{2}$ oraz $\lvert CS \rvert = 5\sqrt{3}$'
    why: 'Czynnik $\sqrt{3}$ skróci się po obu stronach równania.'
  - eq: '\frac{\sqrt{3}}{2} = \frac{5\sqrt{3}}{\lvert C''S \rvert}'
    op: 'Dzielimy obie strony przez $\sqrt{3}$ i mnożymy przez $2\lvert C''S \rvert$'
    why: 'Wyznaczamy dokładną wysokość przekroju $\lvert C''S \rvert$.'
  - eq: '\lvert C''S \rvert = 10\text{ cm}'
    op: 'Obliczamy wysokość graniastosłupa $H = \lvert CC'' \rvert$ z tangensa kąta $30^\circ$ w tym samym trójkącie $\triangle C''CS$'
    why: 'Krawędź boczna $H = \lvert CC'' \rvert$ leży naprzeciw kąta $30^\circ$, a przyprostokątna przyległa wynosi $\lvert CS \rvert = 5\sqrt{3}\text{ cm}$.'
  - label: Krok 3 – Obliczenie wysokości graniastosłupa H
    eq: '\operatorname{tg} 30^\circ = \frac{H}{\lvert CS \rvert} \implies \frac{\sqrt{3}}{3} = \frac{H}{5\sqrt{3}}'
    op: 'Mnożymy obie strony przez $5\sqrt{3}$'
    why: 'Ponieważ $\sqrt{3} \cdot \sqrt{3} = 3$, ułamek uprości się do liczby całkowitej.'
  - eq: 'H = \frac{5\sqrt{3} \cdot \sqrt{3}}{3} = \frac{15}{3} = 5\text{ cm}'
    op: 'Podstawiamy podstawę $\lvert AB \rvert = 10\text{ cm}$ i wysokość przekroju $\lvert C''S \rvert = 10\text{ cm}$ do wzoru na pole trójkąta'
    why: 'Wysokość $C''S$ jest opuszczona prostopadle na bok $AB$.'
  - label: Krok 4 – Obliczenie pola przekroju
    eq: 'P_{\triangle ABC''} = \frac{1}{2} \cdot \lvert AB \rvert \cdot \lvert C''S \rvert = \frac{1}{2} \cdot 10 \cdot 10 = 50\text{ cm}^2'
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
steps:
  - label: Krok 1 – Wyznaczenie czwartego wierzchołka przekroju
    text: 'Punkty $A$ i $P$ leżą na ścianie $ABB''A''$, a punkty $P$ i $C''$ leżą na ścianie $BCC''B''$. Ponieważ ściana $DCC''D''$ jest równoległa do ściany $ABB''A''$, ślad wychodzący z $C''$ na ścianie $DCC''D''$ jest równoległy do odcinka $AP$ i przecina krawędź $DD''$ w pewnym punkcie $Q$. Ponieważ ponadto $AB \parallel C''D''$ oraz $\lvert AB \rvert = \lvert C''D'' \rvert = 6\text{ cm}$, trójkąty prostokątne $\triangle ABP$ i $\triangle C''D''Q$ mają równe kąty ostre ($\angle BAP = \angle D''C''Q$) oraz równe przyprostokątne przyległe, więc są przystające (cecha KBK). Stąd $\lvert D''Q \rvert = \lvert BP \rvert = 3\text{ cm}$, czyli punkt $Q$ jest środkiem krawędzi $DD''$ i $\lvert DQ \rvert = 6 - 3 = 3\text{ cm}$.'
    eq: '\lvert BP \rvert = \lvert DQ \rvert = \frac{6}{2} = 3\text{ cm}'
    op: 'Obliczamy długości wszystkich czterech boków przekroju $APC''Q$ z twierdzenia Pitagorasa na ścianach bocznych'
    why: 'Każdy z boków $AP$, $PC''$, $C''Q$, $QA$ jest przeciwprostokątną przystającego trójkąta prostokątnego o przyprostokątnych $6\text{ cm}$ i $3\text{ cm}$.'
  - label: Krok 2 – Uzasadnienie, że czworokąt jest rombem
    eq: '\lvert AP \rvert = \sqrt{6^2 + 3^2} = \sqrt{45} = 3\sqrt{5}\text{ cm}'
    op: 'Ponieważ pozostałe trzy boki przekroju również mają długość $3\sqrt{5}\text{ cm}$, przekrój $APC''Q$ jest rombem – wyznaczamy jego przekątne $d_1 = \lvert AC'' \rvert$ oraz $d_2 = \lvert PQ \rvert$'
    why: 'Czworokąt o czterech równych bokach jest rombem, a jego pole obliczamy wprost z iloczynu przekątnych: $P = \frac{1}{2}d_1 d_2$.'
  - label: Krok 3 – Wyznaczenie przekątnych rombu i obliczenie pola
    text: 'Przekątna $AC''$ jest przekątną całego sześcianu, więc ma długość $a\sqrt{3}$. Ponieważ krawędzie boczne $BB''$ i $DD''$ są równoległe i prostopadłe do podstawy, a $\lvert BP \rvert = \lvert DQ \rvert = 3\text{ cm}$, czworokąt $BPQD$ jest prostokątem – zatem odcinek $PQ$ jest równy przekątnej podstawy $BD$ o długości $a\sqrt{2}$.'
    eq: 'd_1 = 6\sqrt{3}\text{ cm}, \qquad d_2 = 6\sqrt{2}\text{ cm}'
    op: 'Podstawiamy obie przekątne do wzoru na pole rombu $P = \frac{1}{2}d_1 d_2$'
    why: 'Mnożymy liczby wymierne i pierwiastki osobno: $\sqrt{3} \cdot \sqrt{2} = \sqrt{6}$.'
  - eq: 'P = \frac{1}{2} \cdot 6\sqrt{3} \cdot 6\sqrt{2} = 18\sqrt{6}\text{ cm}^2'
result: 'Przekrój $APC''Q$ jest rombem (niebędącym kwadratem, ponieważ $d_1 \neq d_2$) o boku $3\sqrt{5}\text{ cm}$ i polu równym $18\sqrt{6}\text{ cm}^2$.'
```

```reveal
title: 'Zadanie 2: Przekrój trójkątny graniastosłupa prawidłowego czworokątnego – pole i kąt nachylenia z kalkulatorem'
prompt: 'Dany jest graniastosłup prawidłowy czworokątny $ABCDA''B''C''D''$ o krawędzi podstawy $a = 8\text{ cm}$ i wysokości $H = 7\text{ cm}$. Przez wierzchołki $A$, $C$ oraz $D''$ poprowadzono płaszczyznę przekroju. Oblicz pole przekroju $\triangle ACD''$ oraz przybliżoną (z dokładnością do $1^\circ$) miarę kąta nachylenia płaszczyzny tego przekroju do płaszczyzny dolnej podstawy.'
hint: 'Oznacz środek kwadratowej podstawy przez $O$ (punkt przecięcia przekątnych $AC$ i $BD$). Zauważ, że $DO \perp AC$ oraz $D''O \perp AC$, więc szukany kąt nachylenia leży w trójkącie prostokątnym $\triangle D''DO$!'
steps:
  - label: Krok 1 – Ustalenie figury przekroju i przekątnej podstawy
    text: 'Przekrój wyznaczony przez trzy niewspółliniowe wierzchołki $A$, $C$, $D''$ to trójkąt $\triangle ACD''$. Ponieważ $\lvert AD'' \rvert = \sqrt{8^2 + 7^2} = \sqrt{113}$ oraz $\lvert CD'' \rvert = \sqrt{8^2 + 7^2} = \sqrt{113}$, jest to trójkąt równoramienny o podstawie $AC$.'
    eq: '\lvert AC \rvert = 8\sqrt{2}\text{ cm}'
    op: 'Wyznaczamy połowę przekątnej podstawy $\lvert DO \rvert$, gdzie $O$ jest środkiem kwadratu $ABCD$'
    why: 'W kwadracie przekątne są prostopadłe i dzielą się na połowy, więc $DO \perp AC$ oraz $\lvert DO \rvert = \frac{1}{2}\lvert BD \rvert = 4\sqrt{2}\text{ cm}$.'
  - label: Krok 2 – Obliczenie wysokości przekroju D'O
    text: 'Ponieważ krawędź boczna $DD''$ jest prostopadła do podstawy $ABCD$, trójkąt $\triangle D''DO$ jest prostokątny przy wierzchołku $D$. Jednocześnie odcinek $D''O$ łączy wierzchołek $D''$ ze środkiem podstawy $AC$ trójkąta równoramiennego $\triangle ACD''$, więc jest wysokością przekroju.'
    eq: '\lvert D''O \rvert = \sqrt{\lvert DD'' \rvert^2 + \lvert DO \rvert^2} = \sqrt{7^2 + (4\sqrt{2})^2}'
    op: 'Obliczamy kwadraty $7^2 = 49$ oraz $(4\sqrt{2})^2 = 32$ i wyciągamy pierwiastek'
    why: 'Suma $49 + 32 = 81$ daje dokładną liczbę całkowitą pod pierwiastkiem.'
  - eq: '\lvert D''O \rvert = \sqrt{49 + 32} = \sqrt{81} = 9\text{ cm}'
    op: 'Obliczamy pole przekroju $\triangle ACD''$ ze wzoru $P = \frac{1}{2} \cdot \lvert AC \rvert \cdot \lvert D''O \rvert$'
    why: 'Znamy zarówno długość podstawy $\lvert AC \rvert = 8\sqrt{2}\text{ cm}$, jak i opuszczoną na nią wysokość $\lvert D''O \rvert = 9\text{ cm}$.'
  - label: Krok 3 – Obliczenie pola przekroju i kąta nachylenia do podstawy
    eq: 'P_{\triangle ACD''} = \frac{1}{2} \cdot 8\sqrt{2} \cdot 9 = 36\sqrt{2}\text{ cm}^2'
    op: 'Wyznaczamy sinus kąta dwuściennego $\alpha = \angle D''OD$ w trójkącie prostokątnym $\triangle D''DO$'
    why: 'Zarówno $DO \perp AC$, jak i $D''O \perp AC$, więc kąt ostry $\alpha = \angle D''OD$ jest dokładnie kątem nachylenia płaszczyzny przekroju do podstawy.'
  - eq: '\sin\alpha = \frac{\lvert DD'' \rvert}{\lvert D''O \rvert} = \frac{7}{9} \approx 0{,}7778'
    op: 'Odczytujemy przybliżoną miarę kąta na kalkulatorze naukowym ($\arcsin \frac{7}{9}$)'
    why: 'Dla kąta ostrego sinus jednoznacznie wyznacza miarę kąta; otrzymaną wartość zaokrąglamy do $1^\circ$.'
  - eq: '\alpha \approx 51{,}06^\circ \approx 51^\circ'
result: 'Pole przekroju $\triangle ACD''$ wynosi $36\sqrt{2}\text{ cm}^2$, a płaszczyzna przekroju jest nachylona do płaszczyzny podstawy pod kątem około $51^\circ$.'
```

```reveal
title: 'Zadanie 3: Przekrój osiowy graniastosłupa prawidłowego sześciokątnego'
prompt: 'Dany jest graniastosłup prawidłowy sześciokątny $ABCDEFA''B''C''D''E''F''$ o krawędzi podstawy $a = 4\text{ cm}$. Przekątna $AD''$ przekroju przechodzącego przez krawędzie boczne $AA''$ oraz $DD''$ jest nachylona do płaszczyzny podstawy pod kątem $60^\circ$. Wyznacz figurę tego przekroju i oblicz jego pole.'
hint: 'Sześciokąt foremny dzieli się na sześć przystających trójkątów równobocznych o boku $a$, więc jego najdłuższa przekątna $AD$ ma długość $2a$. Wykorzystaj trójkąt prostokątny $\triangle ADD''$.'
steps:
  - label: Krok 1 – Ustalenie kształtu przekroju i długości przekątnej podstawy AD
    text: 'Krawędzie boczne $AA''$ i $DD''$ są równoległe, równe wysokości $H$ oraz prostopadłe do płaszczyzny podstawy (a więc także do najdłuższej przekątnej $AD$). Przekrój $ADD''A''$ jest więc **prostokątem** o bokach $\lvert AD \rvert$ i $H$. W sześciokącie foremnym o boku $a = 4\text{ cm}$ najdłuższa przekątna $AD$ ma długość równą dwóm bokom.'
    eq: '\lvert AD \rvert = 2a = 2 \cdot 4 = 8\text{ cm}'
    op: 'W trójkącie prostokątnym $\triangle ADD''$ (kąt prosty przy wierzchołku $D$) wskazujemy kąt nachylenia przekątnej $AD''$ do podstawy'
    why: 'Rzutem prostokątnym odcinka $AD''$ na podstawę jest przekątna $AD$, więc kątem nachylenia odcinka $AD''$ do podstawy jest kąt $\angle D''AD = 60^\circ$.'
  - label: Krok 2 – Obliczenie wysokości graniastosłupa H z tangensa
    eq: '\operatorname{tg} 60^\circ = \frac{H}{\lvert AD \rvert}'
    op: 'Podstawiamy $\operatorname{tg} 60^\circ = \sqrt{3}$ oraz $\lvert AD \rvert = 8$'
    why: 'Wyznaczamy drugi bok prostokąta przekroju, czyli wysokość $H = \lvert DD'' \rvert$.'
  - eq: '\sqrt{3} = \frac{H}{8} \implies H = 8\sqrt{3}\text{ cm}'
    op: 'Obliczamy pole prostokąta $ADD''A''$ jako iloczyn długości jego boków $\lvert AD \rvert$ i $H$'
    why: 'Oba boki prostokąta przekroju są już znane.'
  - label: Krok 3 – Obliczenie pola przekroju
    eq: 'P_{ADD''A''} = \lvert AD \rvert \cdot H = 8 \cdot 8\sqrt{3} = 64\sqrt{3}\text{ cm}^2'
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
