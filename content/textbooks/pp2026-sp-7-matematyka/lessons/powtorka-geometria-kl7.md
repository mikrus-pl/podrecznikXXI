---
title: 'Powtórka: symetrie, przystawanie i wielokąty'
requirements: ["kl7-8.3.1", "kl7-8.3.2", "kl7-8.3.3", "kl7-8.3.6", "kl7-8.3.8", "kl7-8.3.10", "kl7-8.3.11"]
minutes: 45
status: szkic
goals:
  - 'uporządkujesz wszystkie własności symetralnej, dwusiecznej oraz symetrii osiowej i środkowej,'
  - 'utrwalisz cechy przystawania trójkątów (BBB, BKB, KBK), pisanie krótkich dowodów oraz odróżnianie twierdzenia od twierdzenia odwrotnego,'
  - 'sprawnie obliczysz kąty wielokątów foremnych i pola figur przez podział lub metodę prostokąta otaczającego.'
keywords: [powtórka geometrii, symetralna, dwusieczna, symetria osiowa, symetria środkowa, przystawanie trójkątów, wielokąt foremny, prostokąt otaczający]
---

## Mapa działu – pięć filarów geometrii płaskiej kl. VII

Zanim zmierzysz się ze sprawdzianem, obejrzyj cały rozdział w jednej przejrzystej tabeli.

| temat | kluczowa zasada / wzór | typowa pułapka |
|---|---|---|
| **1. Symetralna i dwusieczna** | Punkt na symetralnej: $\lvert PA \rvert = \lvert PB \rvert$. Punkt na dwusiecznej: równo od obu ramion kąta. | Symetralna to **prosta** (prostopadła w środku odcinka), dwusieczna to **półprosta**. Odległość od ramienia mierzymy pod kątem $90^\circ$! |
| **2. Symetria osiowa i środkowa** | Osiowa = lustro względem prostej; środkowa = obrót o $180^\circ$ wokół punktu $S$. | Równoległobok i litery N, S, Z mają środek symetrii bez osi! Trójkąt równoboczny i pięciokąt foremny mają osie, ale NIE mają środka symetrii! |
| **3. Przystawanie i dowody** | Cechy **BBB**, **BKB**, **KBK**. Dowód nie wprost: załóż zaprzeczenie i dojdź do sprzeczności. | **KKK** nie gwarantuje przystawania! W **BKB** kąt musi leżeć dokładnie **między** bokami. Twierdzenie odwrotne może być fałszywe. |
| **4. Wielokąty foremne i podział figur** | Suma kątów $n$-kąta: $(n - 2) \cdot 180^\circ$. Kąt foremnego: $180^\circ - \frac{360^\circ}{n}$. | Ani ogólny romb, ani ogólny prostokąt nie są foremne – czworokąt foremny to wyłącznie kwadrat. |
| **5. Układ współrzędnych** | Metoda **prostokąta otaczającego**: pole prostokąta minus narożne trójkąty prostokątne. | Długość odcinka od $x = -3$ do $x = 4$ wynosi $4 - (-3) = 7$, a nie $1$! |

## Przypomnij i sprawdź na rysunku

W każdej scenie pytanie pada w jednym kroku, a odpowiedź pojawia się dopiero w następnym.

```scene
model: matematyka/symetralna-i-dwusieczna
title: 'Powtórka: symetralna, dwusieczna, symetrie'
caption: 'Najpierw odpowiedz w myślach, potem przejdź do następnego kroku.'
height: 460
params: { widok: symetralna, ab: 6 }
controls:
  - { id: os, label: Pokaż symetralną / dwusieczną, type: toggle, value: false }
steps:
  - title: 'Pytanie: konstrukcja'
    text: 'Łuk z punktu $A$ już jest. Co trzeba jeszcze narysować, żeby powstała symetralna odcinka $AB$?'
    state: { widok: symetralna, konstrukcja: 2, r: 4, os: false }
  - title: 'Odpowiedź'
    text: 'Łuk z $B$ o tym samym promieniu i prostą przez punkty przecięcia $C$ i $D$.'
    state: { widok: symetralna, konstrukcja: 4, r: 4, os: false }
  - title: 'Pytanie: latarnia'
    text: 'Punkt $P$ leży wewnątrz kąta $80^\circ$, bliżej jednego ramienia. Gdzie musi stanąć, żeby mieć równo do obu ramion?'
    state: { widok: dwusieczna, konstrukcja: 0, kat: 80, pd: 4.6, odchyl: 14, os: false }
  - title: 'Odpowiedź'
    text: 'Na dwusiecznej – półprostej, która dzieli kąt na $40^\circ$ i $40^\circ$.'
    state: { widok: dwusieczna, konstrukcja: 0, kat: 80, pd: 4.6, odchyl: 0, os: true }
  - title: 'Pytanie: symetria środkowa'
    text: 'Gdzie trafi punkt $A(2, 4)$ w symetrii względem punktu $(0, 0)$? Jak ustawi się litera L?'
    state: { widok: symetria, rodzaj: srodek, postep: 0, ukryj: true, ax: 2, ay: 4 }
  - title: 'Odpowiedź'
    text: '$A^\prime(-2, -4)$ – oba znaki się zmieniają. Litera jest obrócona o $180^\circ$, a nie odbita jak w lustrze.'
    state: { widok: symetria, rodzaj: srodek, postep: 100, ukryj: false, ax: 2, ay: 4 }
  - title: 'Pytanie: sześciokąt foremny'
    text: 'Sześciokąt foremny ma $6$ osi symetrii (niebieskie linie). Czy ma też środek symetrii?'
    state: { widok: foremny, pokaz: osie, n: 6, obrot: 0, srodek: false }
  - title: 'Odpowiedź'
    text: 'Tak. Po obrocie o $180^\circ$ nakłada się na siebie – bo $6$ jest liczbą parzystą.'
    state: { widok: foremny, pokaz: osie, n: 6, obrot: 180, srodek: true }
parts:
  - id: cyrkiel
    name: Łuki cyrkla
    text: 'Ten sam promień z obu końców odcinka (albo z punktów na ramionach kąta).'
  - id: symetralna
    name: Symetralna
    text: 'Prosta prostopadła do odcinka w jego środku.'
  - id: dwusieczna
    name: Dwusieczna
    text: 'Półprosta dzieląca kąt na dwa równe kąty.'
  - id: punkt
    name: Punkt ruchomy
    text: 'Można go przeciągać.'
  - id: obraz
    name: Obraz figury
    text: 'Figura po przekształceniu.'
  - id: osie
    name: Osie symetrii
    text: 'W wielokącie foremnym jest ich tyle, ile boków.'
```

```scene
model: matematyka/przystawanie-trojkatow
title: 'Powtórka: czy dane wyznaczają trójkąt?'
caption: 'Niebieski trójkąt to wzorzec. Z podanych danych budujemy drugi trójkąt i sprawdzamy, czy musi być przystający.'
height: 460
params: { cecha: bkb, etap: 0 }
controls:
  - { id: obrot, label: Obrót, type: slider, min: 0, max: 180, step: 15, value: 0, unit: "°" }
  - { id: odbij, label: Odwróć na drugą stronę, type: toggle, value: false }
steps:
  - title: 'Pytanie: dwa boki i kąt'
    text: 'Znamy dwa boki i kąt **między** nimi. Czy każdy trójkąt zbudowany z tych danych będzie przystający do wzorca?'
    state: { cecha: bkb, alfa: 50, beta: 60, etap: 0, obrot: 0, odbij: false, naloz: false }
  - title: 'Odpowiedź'
    text: 'Tak. Po odmierzeniu drugiego boku na ramieniu kąta trzeci bok zamyka się sam. Nałożony trójkąt przykrywa wzorzec.'
    state: { cecha: bkb, alfa: 50, beta: 60, etap: 3, obrot: 90, odbij: true, naloz: true }
  - title: 'Pytanie: bok i dwa kąty'
    text: 'Jest bok i ramię pierwszego kąta. Co wyznaczy trzeci wierzchołek?'
    state: { cecha: kbk, alfa: 40, beta: 70, etap: 2, obrot: 0, odbij: false, naloz: false }
  - title: 'Odpowiedź'
    text: 'Ramię drugiego kąta: dwie półproste przecinają się w jednym punkcie.'
    state: { cecha: kbk, alfa: 40, beta: 70, etap: 3, obrot: 0, odbij: false, naloz: false }
  - title: 'Pytanie: same kąty'
    text: 'Wzorzec ma kąty $50^\circ$, $60^\circ$, $70^\circ$. Czy trójkąt o takich samych kątach musi być do niego przystający?'
    state: { cecha: kkk, alfa: 50, beta: 60, etap: 0, bok: 7, obrot: 0, odbij: false, naloz: false }
  - title: 'Odpowiedź'
    text: 'Nie. Kąty wyznaczają kształt, ale nie wielkość – bok można wybrać dowolnie.'
    state: { cecha: kkk, alfa: 50, beta: 60, etap: 3, bok: 7, obrot: 0, odbij: false, naloz: false }
parts:
  - id: wzorzec
    name: Wzorzec
    text: 'Trójkąt, z którego pochodzą dane.'
  - id: zbudowany
    name: Zbudowany trójkąt
    text: 'Powstał tylko z podanych boków i kątów.'
```

```scene
model: matematyka/prostokat-otaczajacy-kratki
title: 'Powtórka: prostokąt otaczający'
caption: 'Trójkąt o wierzchołkach A(0, 1), B(5, 0), C(3, 4). Kliknij róg, żeby zobaczyć jego rachunek.'
height: 460
params: { punkty: '0,1;5,0;3,4', nazwy: ABC, xmin: -1, xmax: 6, ymin: -1, ymax: 5 }
controls:
  - { id: etap, label: Etap rachunku, type: slider, min: 0, max: 4, step: 1, value: 0 }
steps:
  - title: 'Pytanie: ramka'
    text: 'Jakie wymiary ma najmniejszy prostokąt o bokach wzdłuż kratek, w którym mieści się ten trójkąt?'
    state: { etap: 0, rog: 0 }
  - title: 'Odpowiedź'
    text: 'Szerokość $5 - 0 = 5$, wysokość $4 - 0 = 4$. Pole ramki: $5 \cdot 4 = 20$.'
    state: { etap: 2, rog: 0 }
  - title: 'Pytanie: rogi'
    text: 'Ile trójkątów prostokątnych trzeba odciąć i jakie mają przyprostokątne?'
    state: { etap: 2, rog: 0 }
  - title: 'Odpowiedź'
    text: 'Trzy: o przyprostokątnych $4$ i $2$, $3$ i $3$ oraz $5$ i $1$. Ich pola to $4$, $4{,}5$ i $2{,}5$.'
    state: { etap: 3, rog: 0 }
  - title: 'Pole trójkąta'
    text: '$20 - (4 + 4{,}5 + 2{,}5) = 20 - 11 = 9$.'
    state: { etap: 4, rog: 0 }
parts:
  - id: wielokat
    name: Trójkąt ABC
    text: 'Skośny trójkąt o wierzchołkach kratowych.'
  - id: ramka
    name: Prostokąt otaczający
    text: 'Jego pole liczymy jako pierwsze.'
  - id: rogi
    name: Narożne trójkąty
    text: 'Odejmujemy je od pola ramki.'
```

## Fiszki najważniejszych pojęć i wzorów

```flashcards
title: 'Szybka powtórka pojęć z geometrii płaskiej'
cards:
  - { front: 'Co wyróżnia punkty na symetralnej odcinka $AB$?', back: 'Każdy punkt leży w jednakowej odległości od końców $A$ i $B$, czyli $|PA| = |PB|$.' }
  - { front: 'Jaki kąt tworzą dwusieczne dwóch kątów przyległych?', back: 'Zawsze kąt prosty ($90^\circ$), ponieważ połowa ze $180^\circ$ to $90^\circ$.' }
  - { front: 'Kiedy wielokąt foremny o $n$ bokach ma środek symetrii?', back: 'Wtedy i tylko wtedy, gdy liczba boków $n$ jest parzysta (np. kwadrat, sześciokąt, ośmiokąt).' }
  - { front: 'Dlaczego cecha KKK nie dowodzi przystawania trójkątów?', back: 'Bo dwa różnej wielkości trójkąty równoboczne mają te same kąty ($60^\circ$), ale różne boki.' }
  - { front: 'Jakie są kąty wewnętrzne pięciokąta, sześciokąta i ośmiokąta foremnego?', back: 'Pięciokąt: $108^\circ$, sześciokąt: $120^\circ$, ośmiokąt: $135^\circ$.' }
  - { front: 'Jakie współrzędne ma obraz punktu $P(x, y)$ w symetrii względem punktu $(0, 0)$?', back: 'Obie współrzędne zmieniają znak na przeciwny: $P^\prime(-x, -y)$.' }
```

## Trening przed sprawdzianem

```match
title: 'Połącz zadanie z poprawnym wynikiem lub nazwą'
pairs:
  - { left: 'liczba osi symetrii prostokąta o bokach $3\ \text{cm}$ i $8\ \text{cm}$', right: '$2$ osie symetrii' }
  - { left: 'kąt wewnętrzny ośmiokąta foremnego', right: '$135^\circ$' }
  - { left: 'obraz punktu $(4, -3)$ względem osi $OX$', right: '$(4, 3)$' }
  - { left: 'dwa boki $5\ \text{cm}, 8\ \text{cm}$ i kąt $70^\circ$ między nimi', right: 'cecha przystawania BKB' }
  - { left: 'suma miar kątów sześciokąta', right: '$720^\circ$' }
```

```reveal
title: 'Ćwiczenie 1 – symetralna i dwusieczna'
prompt: 'Punkt $P$ leży na symetralnej odcinka $AB$ o długości $10\ \text{cm}$, a $|PA| = 13\ \text{cm}$. a) Ile wynosi obwód trójkąta $ABP$? b) Jeśli w tym trójkącie kąt przy wierzchołku $P$ ma $46^\circ$, to na jakie dwa kąty dzieli go symetralna odcinka $AB$?'
hint: 'Pamiętaj, że trójkąt $ABP$ jest równoramienny ($|PA| = |PB|$), a symetralna podstawy jest jego osią symetrii!'
idea: 'Symetralna odcinka $AB$ jest jego osią symetrii: odbicie w niej zamienia $A$ z $B$. Dlatego każdy jej punkt leży tak samo daleko od $A$ i od $B$, a trójkąt $ABP$ jest równoramienny i symetryczny względem tej prostej.'
parts:
  - label: 'a) obwód trójkąta $ABP$'
    steps:
      - text: 'Punkt $P$ leży na symetralnej, więc jest tak samo daleko od $A$ i od $B$:'
        eq: '|PB| = |PA| = 13\ \text{cm}'
        op: 'Dodajemy długości trzech boków'
        why: 'Obwód to suma długości wszystkich boków: podstawy $|AB| = 10\ \text{cm}$ i dwóch równych ramion.'
      - eq: 'L = 10\ \text{cm} + 13\ \text{cm} + 13\ \text{cm} = 36\ \text{cm}'
    final: 'L = 36\ \text{cm}'
  - label: 'b) podział kąta przy wierzchołku $P$'
    task: '46^\circ : 2'
    idea: 'Odbicie w symetralnej przenosi część kąta przy $P$ leżącą po jednej stronie na część po drugiej stronie – obie części się pokrywają, więc są równe. Symetralna podstawy jest zatem dwusieczną kąta przy wierzchołku $P$.'
    final: '46^\circ : 2 = 23^\circ'
result: 'a) Obwód trójkąta $ABP$ wynosi **$36\ \text{cm}$**. b) Symetralna dzieli kąt $46^\circ$ na dwa równe kąty po **$23^\circ$**.'
```

```reveal
title: 'Ćwiczenie 2 – krótki dowód z przystawania trójkątów'
prompt: 'W czworokącie $ABCD$ zachodzi $|AB| = |AD|$ oraz $|CB| = |CD|$ (jest to deltoid). Uzasadnij, że przekątna $AC$ jest dwusieczną kąta $\sphericalangle BAD$.'
hint: 'Porównaj trójkąty $\triangle ABC$ i $\triangle ADC$ – ile par równych boków mają te dwa trójkąty?'
task: '|\sphericalangle BAC| = |\sphericalangle DAC|'
idea: 'Przekątna $AC$ dzieli deltoid na dwa trójkąty. Pokażemy, że są przystające – czyli jeden można dokładnie nałożyć na drugi. Wtedy pokrywają się też ich kąty przy $A$, a to znaczy, że $AC$ dzieli kąt $BAD$ na połowy.'
steps:
  - text: 'Dwie pary równych boków podaje treść zadania, a trzeci bok $AC$ jest wspólny dla obu trójkątów:'
    eq: '|AB| = |AD|, \qquad |CB| = |CD|, \qquad |AC| = |AC|'
    op: 'Stosujemy cechę przystawania bok–bok–bok (BBB)'
    why: 'Z trzech odcinków o danych długościach można złożyć tylko jeden trójkąt (różnić się może tylko położenie). Trójkąty $ABC$ i $ADC$ mają odpowiednio równe wszystkie trzy boki, więc są przystające.'
  - eq: '\triangle ABC \cong \triangle ADC'
    op: 'Odczytujemy równość kątów przy wierzchołku $A$'
    why: 'Gdy trójkąty się pokrywają, pokrywają się też ich odpowiednie kąty. Kąt $BAC$ leży naprzeciw boku $BC$, a kąt $DAC$ naprzeciw równego mu boku $DC$ – to kąty odpowiadające sobie.'
  - eq: '|\sphericalangle BAC| = |\sphericalangle DAC|'
final: '|\sphericalangle BAC| = |\sphericalangle DAC|'
result: 'Skoro $|\sphericalangle BAC| = |\sphericalangle DAC|$, to przekątna $AC$ dzieli kąt $\sphericalangle BAD$ na połowy – jest jego **dwusieczną**.'
```

```reveal
title: 'Ćwiczenie 3 – tajemniczy wielokąt foremny'
prompt: 'Pewien wielokąt foremny ma kąt wewnętrzny o mierze $144^\circ$. Ile ma boków, ile ma osi symetrii i czy posiada środek symetrii?'
hint: 'Oblicz najpierw kąt zewnętrzny $180^\circ - 144^\circ$, a potem podziel $360^\circ$ przez ten kąt.'
idea: 'W wielokącie foremnym wszystkie kąty są równe. Kąt zewnętrzny to skręt, który robimy w każdym wierzchołku, idąc wzdłuż boków – po obejściu całego wielokąta obracamy się dokładnie o pełny kąt $360^\circ$.'
parts:
  - label: 'a) liczba boków'
    steps:
      - text: 'Kąt wewnętrzny i zewnętrzny przy jednym wierzchołku są przyległe – razem dają $180^\circ$:'
        eq: '180^\circ - 144^\circ = 36^\circ'
        op: 'Dzielimy $360^\circ$ przez kąt zewnętrzny'
        why: 'W każdym wierzchołku skręcamy o $36^\circ$, a wszystkie skręty razem dają pełny obrót $360^\circ$. Liczba skrętów to liczba wierzchołków, czyli boków.'
      - eq: 'n = 360^\circ : 36^\circ = 10'
    final: 'n = 10'
  - label: 'b) osie i środek symetrii'
    idea: 'Wielokąt foremny o $n$ bokach ma $n$ osi symetrii. Środek symetrii ma wtedy, gdy $n$ jest parzyste – każdy wierzchołek ma wtedy dokładnie naprzeciw siebie inny wierzchołek.'
    final: '10 \text{ osi symetrii}, \quad \text{jest środek symetrii}'
result: 'To **dziesięciokąt foremny**: ma **$10$ boków**, **$10$ osi symetrii** i **posiada środek symetrii**.'
```

```reveal
title: 'Ćwiczenie 4 – pole skośnego trójkąta w układzie współrzędnych'
prompt: 'Oblicz pole trójkąta o wierzchołkach $A(-1, -1)$, $B(5, 1)$ i $C(1, 4)$ metodą prostokąta otaczającego.'
hint: 'Prostokąt otaczający rozciąga się od $x = -1$ do $x = 5$ (szerokość $6$) oraz od $y = -1$ do $y = 4$ (wysokość $5$).'
idea: 'Żaden bok trójkąta nie biegnie wzdłuż kratek, więc trudno wskazać podstawę i wysokość. Otaczamy go prostokątem o bokach wzdłuż osi: prostokąt składa się z trójkąta $ABC$ i trzech narożnych trójkątów prostokątnych, których pola łatwo policzyć ze wzoru $\frac{a \cdot b}{2}$. Pole $ABC$ to pole prostokąta minus narożniki.'
steps:
  - text: 'Szerokość prostokąta to $5 - (-1) = 6$, a wysokość to $4 - (-1) = 5$.'
    eq: 'P_{\text{prost}} = 6 \cdot 5 = 30'
  - text: 'Narożnik o wierzchołkach $(-1, -1)$, $(5, -1)$, $(5, 1)$ – przyprostokątne $6$ i $2$:'
    eq: 'P_1 = \frac{6 \cdot 2}{2} = 6'
  - text: 'Narożnik o wierzchołkach $(5, 1)$, $(5, 4)$, $(1, 4)$ – przyprostokątne $3$ i $4$:'
    eq: 'P_2 = \frac{3 \cdot 4}{2} = 6'
  - text: 'Narożnik o wierzchołkach $(-1, -1)$, $(-1, 4)$, $(1, 4)$ – przyprostokątne $5$ i $2$:'
    eq: 'P_3 = \frac{5 \cdot 2}{2} = 5'
    op: 'Dodajemy pola trzech narożników'
  - eq: 'P_1 + P_2 + P_3 = 6 + 6 + 5 = 17'
    op: 'Odejmujemy je od pola prostokąta'
    why: 'Po wycięciu trzech narożników z prostokąta zostaje dokładnie trójkąt $ABC$.'
  - eq: 'P_{\triangle ABC} = 30 - 17 = 13'
final: 'P_{\triangle ABC} = 13'
result: 'Pole trójkąta $ABC$ wynosi dokładnie **$13$**.'
```

## Sprawdź się

```quiz
title: 'Test powtórkowy z geometrii płaskiej kl. VII'
questions:
  - question: 'Która z poniższych figur ma środek symetrii, ale ma DOKŁADNIE DWIE osie symetrii?'
    options:
      - text: 'Romb o kątach $50^\circ$ i $130^\circ$'
        correct: true
      - text: 'Kwadrat'
        feedback: 'Kwadrat ma aż $4$ osie symetrii.'
      - text: 'Trójkąt równoboczny'
        feedback: 'Trójkąt równoboczny ma $3$ osie symetrii i nie ma środka symetrii.'
      - text: 'Równoległobok o bokach $4\ \text{cm}$ i $6\ \text{cm}$ oraz kącie $60^\circ$'
        feedback: 'Taki równoległobok nie ma ani jednej osi symetrii!'
    explanation: 'Romb niebędący kwadratem ma środek symetrii (przecięcie przekątnych) oraz dokładnie $2$ osie symetrii (proste zawierające przekątne).'
  - question: 'Punkt $D$ leży na dwusiecznej kąta $\sphericalangle KLM$. Jeśli kąt $\sphericalangle KLD$ ma miarę $38^\circ$, to kąt $\sphericalangle KLM$ ma miarę:'
    options:
      - text: '$76^\circ$'
        correct: true
      - text: '$19^\circ$'
        feedback: '$38^\circ$ to już POŁOWA całego kąta $\sphericalangle KLM$, więc cały kąt jest dwa razy większy!'
      - text: '$142^\circ$'
      - text: '$52^\circ$'
    explanation: 'Dwusieczna dzieli kąt na połowy, więc cały kąt $\sphericalangle KLM = 2 \cdot 38^\circ = 76^\circ$.'
  - question: 'Dwa trójkąty mają po jednym boku długości $8\ \text{cm}$ i kąty $45^\circ$ oraz $75^\circ$ przyległe do tego boku. Która cecha gwarantuje ich przystawanie?'
    options:
      - text: 'Cecha **KBK**'
        correct: true
      - text: 'Cecha **BKB**'
        feedback: 'W danych jest tylko jeden bok i dwa kąty – to układ kąt–bok–kąt (KBK).'
      - text: 'Cecha **BBB**'
      - text: 'Nie można rozstrzygnąć, czy są przystające.'
    explanation: 'Jeden równy bok i dwa równe kąty przyległe do niego to dokładnie cecha KBK.'
  - question: 'Ile wynosi miara kąta wewnętrznego dwunastokąta foremnego?'
    options:
      - text: '$150^\circ$'
        correct: true
      - text: '$144^\circ$'
        feedback: '$144^\circ$ to kąt dziesięciokąta foremnego.'
      - text: '$135^\circ$'
        feedback: '$135^\circ$ to kąt ośmiokąta foremnego.'
      - text: '$160^\circ$'
    explanation: |
      Najpierw obliczamy kąt zewnętrzny dwunastokąta foremnego:

      $$
      360^\circ : 12 = 30^\circ
      $$

      Następnie odejmujemy go od $180^\circ$:

      $$
      180^\circ - 30^\circ = 150^\circ
      $$
  - question: 'Punkt $M^\prime$ jest symetryczny do punktu $M(-3, 4)$ względem osi $OY$. Jakie współrzędne ma punkt $M^\prime$?'
    options:
      - text: '$(3, 4)$'
        correct: true
      - text: '$(-3, -4)$'
        feedback: 'To odbicie względem osi $OX$.'
      - text: '$(3, -4)$'
        feedback: 'To symetria środkowa względem początku układu $(0, 0)$.'
      - text: '$(4, -3)$'
    explanation: 'Przy odbiciu względem osi $OY$ zmienia znak tylko pierwsza współrzędna: $(-3, 4) \mapsto (3, 4)$.'
  - question: 'Trójkąt $PQR$ ma wierzchołki $P(-3, 2)$, $Q(5, 2)$, $R(2, 7)$. Ile wynosi jego pole?'
    options:
      - text: '$20$'
        correct: true
      - text: '$40$'
        feedback: 'Pamiętaj o podzieleniu przez $2$ we wzorze na pole trójkąta: $P = \frac{a \cdot h}{2}$!'
      - text: '$15$'
      - text: '$10$'
    explanation: |
      Podstawa $PQ$ jest pozioma, więc jej długość to różnica pierwszych współrzędnych:

      $$
      a = 5 - (-3) = 8
      $$

      Wysokość opuszczona z punktu $R$ na poziomą prostą $y = 2$ wynosi:

      $$
      h = 7 - 2 = 5
      $$

      Podstawiamy do wzoru na pole trójkąta:

      $$
      P = \frac{8 \cdot 5}{2} = 20
      $$
```

## Podsumowanie

- Zawsze rozróżniaj **symetralną** (prosta, punkty równo od dwóch końców) od **dwusiecznej** (półprosta, punkty równo od dwóch ramion).
- Sprawdzaj osobno **osie symetrii** (lustro) i **środek symetrii** (obrót o $180^\circ$) – jedna własność nie wymusza drugiej!
- W zadaniu na dowód z przystawania trójkątów wypisz jasno trzy równości z uzasadnieniem, nazwij cechę (**BBB**, **BKB** lub **KBK**) i zapisz końcowy wniosek.
- Dla dowolnego skośnego wielokąta w układzie współrzędnych niezawodnie działa **metoda prostokąta otaczającego** (lub podział wzdłuż poziomej/pionowej przekątnej).
