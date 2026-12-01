---
title: 'Wielokąty foremne oraz podział figur na części'
requirements: ["kl7-8.IX.1", "kl7-8.IX.2"]
minutes: 45
status: szkic
goals:
  - 'wyprowadzisz wzór na sumę miar kątów wewnętrznych dowolnego n-kąta przez podział na trójkąty,'
  - 'obliczysz miarę kąta wewnętrznego dowolnego wielokąta foremnego na dwa sposoby,'
  - 'wyjaśnisz, dlaczego pszczoły budują plastry z sześciokątów foremnych, a nie z pięciokątów,'
  - 'obliczysz i porównasz pola złożonych figur przez ich sprytny podział lub dopełnienie.'
keywords: [wielokąt foremny, suma kątów wielokąta, kąt wewnętrzny, kąt zewnętrzny, podział figur, porównywanie pól, sześciokąt foremny]
---

## Zagadka plastra miodu i znaku STOP

Spójrz na przyrodę i ulice wokół siebie: plastry pszczele składają się z idealnych sześciokątów bez żadnej szpary, łby śrub też są sześciokątne, a czerwony znak STOP ma kształt idealnego ośmiokąta. Dlaczego pszczoły nigdy nie budują plastra z idealnych pięciokątów?

Za chwilę samodzielnie policzysz kąty każdego wielokąta foremnego – i odpowiedź na zagadkę pszczół okaże się zaskakująco prosta!

```callout
kind: definicja
title: 'Co to jest wielokąt foremny?'
text: |-
  **Wielokąt foremny** to wielokąt, który spełnia **oba** poniższe warunki naraz:
  1. wszystkie jego **boki** mają równą długość,
  2. wszystkie jego **kąty wewnętrzne** mają równą miarę.
```

```callout
kind: uwaga
title: 'Dwie klasyczne pułapki: romb i prostokąt!'
text: |-
  Czy każdy romb jest wielokątem foremnym? **Nie!** Romb ma wprawdzie wszystkie boki równe, ale jego kąty nie muszą być równe (np. $60^\circ$ i $120^\circ$).

  Czy każdy prostokąt jest foremny? **Nie!** Prostokąt ma wszystkie kąty równe ($90^\circ$), ale jego boki nie muszą być równe.

  Jedynym **czworokątem foremnym** jest **kwadrat**, a jedynym **trójkątem foremnym** – **trójkąt równoboczny**!
```

## Suma kątów w n-kącie – tniemy figurę na trójkąty

Każdy uczeń wie, że suma kątów trójkąta to $180^\circ$, a czworokąta to $360^\circ$. A ile wynosi suma kątów w pięciokącie, sześciokącie albo dziesięciokącie? Zamiast uczyć się tabelek na pamięć, potnij wielokąt na trójkąty!

```scene
model: matematyka/symetralna-i-dwusieczna
title: Tniemy wielokąt na trójkąty
caption: 'Przekątne wychodzą z jednego wierzchołka. Rysunek pokazuje wielokąty foremne, ale taki podział działa dla każdego wielokąta wypukłego.'
height: 450
params: { widok: foremny, pokaz: trojkaty }
controls:
  - id: n
    label: Liczba boków
    type: choice
    options: [{ value: 3, label: '3' }, { value: 4, label: '4' }, { value: 5, label: '5' }, { value: 6, label: '6' }, { value: 8, label: '8' }]
steps:
  - title: Czworokąt
    text: 'Jedna przekątna, $2$ trójkąty: $2 \cdot 180^\circ = 360^\circ$.'
    state: { n: 4, pokaz: trojkaty }
  - title: Pięciokąt
    text: 'Dwie przekątne z jednego wierzchołka, $3$ trójkąty: $3 \cdot 180^\circ = 540^\circ$.'
    state: { n: 5, pokaz: trojkaty }
  - title: Sześciokąt
    text: 'Trzy przekątne, $4$ trójkąty: $4 \cdot 180^\circ = 720^\circ$.'
    state: { n: 6, pokaz: trojkaty }
  - title: Ośmiokąt
    text: '$6$ trójkątów: $6 \cdot 180^\circ = 1080^\circ$. Trójkątów jest zawsze o $2$ mniej niż boków.'
    state: { n: 8, pokaz: trojkaty }
  - title: Twoja kolej
    text: 'Wybierz liczbę boków i policz trójkąty, zanim spojrzysz na rachunek pod rysunkiem.'
    state: { n: 3, pokaz: trojkaty }
parts:
  - id: wielokat
    name: Wielokąt
    text: 'Suma jego kątów wewnętrznych to suma kątów wszystkich trójkątów podziału.'
  - id: przekatne
    name: Trójkąty podziału
    text: 'Każdy ma sumę kątów $180^\circ$. Jest ich $n - 2$.'
  - id: rachunek
    name: Suma kątów
    text: '$(n - 2) \cdot 180^\circ$.'
```

```steps
title: 'Jak wyprowadzić wzór na sumę kątów n-kąta?'
steps:
  - icon: '1️⃣'
    title: 'Wybierz jeden wierzchołek i poprowadź z niego wszystkie przekątne'
    text: 'W **czworokącie** ($n = 4$) poprowadzisz $1$ przekątną – powstają **$2$ trójkąty**, więc suma kątów to $2 \cdot 180^\circ = 360^\circ$.'
  - icon: '2️⃣'
    title: 'Sprawdź pięciokąt (n = 5)'
    text: 'Z jednego wierzchołka poprowadzisz $2$ przekątne – pięciokąt dzieli się na **$3$ trójkąty**, więc suma jego kątów wynosi $3 \cdot 180^\circ = 540^\circ$.'
  - icon: '3️⃣'
    title: 'Sprawdź sześciokąt (n = 6)'
    text: 'Z jednego wierzchołka wychodzą $3$ przekątne – powstają **$4$ trójkąty**, więc suma kątów to $4 \cdot 180^\circ = 720^\circ$.'
  - icon: '4️⃣'
    title: 'Uogólnij dla dowolnego n-kąta!'
    text: 'Liczba trójkątów jest zawsze o $2$ mniejsza od liczby boków $n$ (wynosi $n - 2$). Zatem suma miar wszystkich kątów wewnętrznych $n$-kąta wynosi dokładnie **$(n - 2) \cdot 180^\circ$**!'
done: 'Wzór wyprowadzony bez żadnego kucia na pamięć!'
```

## Kąt wewnętrzny wielokąta foremnego – dwa błyskawiczne sposoby

Skoro w wielokącie foremnym o $n$ bokach wszystkie $n$ kątów wewnętrznych jest równych, wystarczy podzielić całą sumę kątów przez $n$:

$$
\alpha = \frac{(n - 2) \cdot 180^\circ}{n}
$$

```scene
model: matematyka/symetralna-i-dwusieczna
title: Spacer dookoła wielokąta
caption: 'Fioletowy kąt to skręt w wierzchołku (kąt zewnętrzny), zielony – kąt wewnętrzny. Razem tworzą kąt półpełny.'
height: 450
params: { widok: foremny, pokaz: katy }
controls:
  - id: n
    label: Liczba boków
    type: choice
    options: [{ value: 3, label: '3' }, { value: 4, label: '4' }, { value: 5, label: '5' }, { value: 6, label: '6' }, { value: 8, label: '8' }]
steps:
  - title: Skręt w wierzchołku
    text: 'Idziesz dolnym bokiem w prawo. Gdyby nie było zakrętu, szłoby się dalej po przerywanej linii. Skręcasz o **kąt zewnętrzny** – w sześciokącie o $60^\circ$.'
    focus: kat-zewnetrzny
    state: { n: 6, pokaz: katy }
  - title: Pełny obrót
    text: 'Sześć jednakowych skrętów i jesteś znów na starcie, po pełnym obrocie: $6 \cdot 60^\circ = 360^\circ$. Jeden skręt to $360^\circ : 6$.'
    state: { n: 6, pokaz: katy }
  - title: Kąt wewnętrzny
    text: 'Kąt wewnętrzny dopełnia skręt do kąta półpełnego: $180^\circ - 60^\circ = 120^\circ$.'
    focus: kat-wewnetrzny
    state: { n: 6, pokaz: katy }
  - title: Pięciokąt
    text: 'Skręt: $360^\circ : 5 = 72^\circ$. Kąt wewnętrzny: $180^\circ - 72^\circ = 108^\circ$.'
    state: { n: 5, pokaz: katy }
  - title: Ośmiokąt – znak STOP
    text: 'Skręt: $360^\circ : 8 = 45^\circ$. Kąt wewnętrzny: $180^\circ - 45^\circ = 135^\circ$.'
    state: { n: 8, pokaz: katy }
  - title: Twoja kolej
    text: 'Im więcej boków, tym mniejszy skręt i większy kąt wewnętrzny. Sprawdź to dla trójkąta i kwadratu.'
    state: { n: 3, pokaz: katy }
parts:
  - id: kat-zewnetrzny
    name: Kąt zewnętrzny
    text: 'Skręt w wierzchołku: $360^\circ : n$.'
  - id: kat-wewnetrzny
    name: Kąt wewnętrzny
    text: 'Dopełnia kąt zewnętrzny do $180^\circ$.'
  - id: wielokat
    name: Wielokąt foremny
    text: 'Wszystkie skręty są jednakowe, bo wszystkie kąty są równe.'
```

Ale istnieje też **drugi, jeszcze szybszy sposób**! Wyobraź sobie, że idziesz dookoła krawędzi wielokąta foremnego i na każdym z $n$ wierzchołków skręcasz o taki sam kąt (tzw. kąt zewnętrzny). Gdy wrócisz do punktu startu, wykonasz dokładnie jeden pełny obrót, czyli $360^\circ$! Każdy pojedynczy skręt wynosi więc $\frac{360^\circ}{n}$, a kąt wewnętrzny dopełnia go do $180^\circ$:

$$
\alpha = 180^\circ - \frac{360^\circ}{n}
$$

Sprawdźmy oba wzory dla najważniejszych wielokątów foremnych:

| wielokąt foremny | liczba boków $n$ | liczba trójkątów $n - 2$ | suma kątów | kąt wewnętrzny $\alpha$ |
|---|---:|---:|---:|---:|
| trójkąt równoboczny | $3$ | $1$ | $180^\circ$ | $60^\circ$ |
| kwadrat | $4$ | $2$ | $360^\circ$ | $90^\circ$ |
| pięciokąt foremny | $5$ | $3$ | $540^\circ$ | $108^\circ$ |
| sześciokąt foremny | $6$ | $4$ | $720^\circ$ | $120^\circ$ |
| ośmiokąt foremny | $8$ | $6$ | $1080^\circ$ | $135^\circ$ |
| dziesięciokąt foremny | $10$ | $8$ | $1440^\circ$ | $144^\circ$ |
| dwunastokąt foremny | $12$ | $10$ | $1800^\circ$ | $150^\circ$ |

```scene
model: matematyka/symetralna-i-dwusieczna
title: Płytki wokół jednego wierzchołka
caption: 'Jednakowe wielokąty foremne stykają się w jednym punkcie. Scena dokłada najwyżej jedną płytkę ponad to, co się mieści – żeby było widać, że nachodzi na pierwszą.'
height: 450
params: { widok: foremny, pokaz: plaster }
controls:
  - id: n
    label: Liczba boków płytki
    type: choice
    options: [{ value: 3, label: '3' }, { value: 4, label: '4' }, { value: 5, label: '5' }, { value: 6, label: '6' }]
  - { id: ile, label: Liczba płytek, type: slider, min: 1, max: 7, step: 1, value: 1 }
steps:
  - title: Jeden sześciokąt
    text: 'Przy wspólnym wierzchołku sześciokąt zajmuje kąt $120^\circ$.'
    state: { n: 6, ile: 1 }
  - title: Trzy sześciokąty
    text: '$3 \cdot 120^\circ = 360^\circ$. Pasują bez szpary – stąd plaster miodu.'
    state: { n: 6, ile: 3 }
  - title: Kwadraty
    text: '$4 \cdot 90^\circ = 360^\circ$ – też pasują.'
    state: { n: 4, ile: 4 }
  - title: Trójkąty równoboczne
    text: '$6 \cdot 60^\circ = 360^\circ$ – pasują.'
    state: { n: 3, ile: 6 }
  - title: Trzy pięciokąty
    text: '$3 \cdot 108^\circ = 324^\circ$. Zostaje luka $36^\circ$.'
    state: { n: 5, ile: 3 }
  - title: Czwarty się nie mieści
    text: 'Czwarty pięciokąt potrzebuje $108^\circ$, a wolne jest tylko $36^\circ$ – nachodzi na pierwszy. Z pięciokątów foremnych plastra nie będzie.'
    state: { n: 5, ile: 4 }
parts:
  - id: plytki
    name: Płytki
    text: 'Jednakowe wielokąty foremne o wspólnym wierzchołku. Łuki pokazują ich kąty wewnętrzne.'
  - id: rachunek
    name: Suma kątów
    text: 'Płytki wypełniają płaszczyznę wokół punktu tylko wtedy, gdy suma wynosi dokładnie $360^\circ$.'
```

I oto rozwiązanie zagadki pszczół! Aby płytki tego samego kształtu całkowicie wypełniły płaszczyznę bez szpar wokół jednego wierzchołka, ich kąty wewnętrzne muszą dzielić pełny kąt $360^\circ$ bez reszty:
- dla trójkątów: $360^\circ : 60^\circ = 6$ (pasują!),
- dla kwadratów: $360^\circ : 90^\circ = 4$ (pasują!),
- dla sześciokątów: $360^\circ : 120^\circ = 3$ (pasują idealnie – stąd plaster miodu!),
- dla pięciokątów: $3 \cdot 108^\circ = 324^\circ$ (zostaje luka $36^\circ$, a czwarty pięciokąt się nie mieści!).

## Sprytny podział i dopełnianie figur – pola bez trudnych wzorów

Wiele figur wyglądających na skomplikowane daje się policzyć w kilka sekund, gdy podzielisz je na prostsze kawałki albo zauważysz, że są częścią większej, łatwej figury.

### Strategia 1 – podział na przystające kawałki

```scene
model: matematyka/symetralna-i-dwusieczna
title: Sześciokąt z sześciu trójkątów
caption: 'Trzy najdłuższe przekątne dzielą sześciokąt foremny na 6 przystających trójkątów równobocznych. Suwak podświetla wybraną liczbę trójkątów.'
height: 440
params: { widok: foremny, pokaz: promienie, n: 6, pole1: 8, jedn: cm }
controls:
  - { id: zaznacz, label: Podświetlone trójkąty, type: slider, min: 0, max: 6, step: 1, value: 0 }
steps:
  - title: Podział przez środek
    text: 'Trzy najdłuższe przekątne przecinają się w środku. Powstaje $6$ przystających trójkątów równobocznych.'
    state: { zaznacz: 0 }
  - title: Jeden trójkąt
    text: 'Pole jednego trójkąta to $8\text{ cm}^2$.'
    state: { zaznacz: 1 }
  - title: Cały sześciokąt
    text: 'Sześć takich samych kawałków: $6 \cdot 8 = 48\text{ cm}^2$.'
    state: { zaznacz: 6 }
  - title: Dolna połowa
    text: 'Cięcie wzdłuż najdłuższej przekątnej daje trapez równoramienny z $3$ trójkątów: $3 \cdot 8 = 24\text{ cm}^2$ – dokładnie połowa.'
    state: { zaznacz: 3 }
parts:
  - id: przekatne
    name: Trójkąty równoboczne
    text: 'Wszystkie przystające, więc mają równe pola.'
  - id: wielokat
    name: Sześciokąt foremny
    text: 'Jego pole to suma pól sześciu trójkątów.'
  - id: rachunek
    name: Rachunek
    text: 'Liczba podświetlonych trójkątów razy pole jednego.'
```

Sześciokąt foremny można podzielić trzema najdłuższymi przekątnymi (przechodzącymi przez środek) na dokładnie **$6$ przystających trójkątów równobocznych**!
- Jeśli pole jednego takiego trójkąta wynosi $8\ \text{cm}^2$, to pole całego sześciokąta wynosi $6 \cdot 8 = 48\ \text{cm}^2$.
- Gdy odetniesz dolną połowę sześciokąta wzdłuż najdłuższej przekątnej, dostaniesz trapez równoramienny złożony z $3$ takich trójkątów – jego pole to dokładnie połowa sześciokąta, czyli $24\ \text{cm}^2$!

### Strategia 2 – dopełnienie do większej figury i odjęcie rogów

```scene
model: matematyka/prostokat-otaczajacy-kratki
title: Kartka z odciętymi rogami
caption: 'Jedna kratka to 1 cm. Kwadratowa kartka 10 cm × 10 cm jest ramką, różowe trójkąty to odcięte rogi. Kliknij róg, żeby zobaczyć jego rachunek.'
height: 460
params: { punkty: '2,0;8,0;10,2;10,8;8,10;2,10;0,8;0,2', osie: false, wsp: false, jedn: cm, podpis: 'ośmiokąt z kartki 10 cm × 10 cm', xmin: -1, xmax: 11, ymin: -1, ymax: 11 }
controls:
  - { id: etap, label: Etap rachunku, type: slider, min: 0, max: 4, step: 1, value: 0 }
steps:
  - title: Ośmiokąt
    text: 'Taki ośmiokąt zostaje z kwadratowej kartki po odcięciu czterech rogów.'
    state: { etap: 0, rog: 0 }
  - title: Cała kartka
    text: 'Dopełniamy ośmiokąt do kwadratu: $10 \cdot 10 = 100\text{ cm}^2$.'
    state: { etap: 2, rog: 0 }
  - title: Jeden róg
    text: 'Róg to trójkąt prostokątny o przyprostokątnych $2\text{ cm}$ i $2\text{ cm}$: $\frac{2 \cdot 2}{2} = 2\text{ cm}^2$.'
    state: { etap: 3, rog: 1 }
  - title: Cztery rogi
    text: 'Wszystkie rogi są jednakowe: $4 \cdot 2 = 8\text{ cm}^2$.'
    state: { etap: 3, rog: 0 }
  - title: Odejmujemy
    text: 'Pole ośmiokąta: $100 - 8 = 92\text{ cm}^2$.'
    state: { etap: 4, rog: 0 }
parts:
  - id: wielokat
    name: Ośmiokąt
    text: 'Figura, której pole liczymy.'
  - id: ramka
    name: Kwadratowa kartka
    text: 'Większa, łatwa figura: $10\text{ cm} \times 10\text{ cm}$.'
  - id: rogi
    name: Odcięte rogi
    text: 'Cztery jednakowe trójkąty prostokątne.'
  - id: rachunek
    name: Rachunek
    text: 'Pole kartki minus pola rogów.'
```

```derivation
title: 'Przykład – pole ośmiokąta wyciętego z kwadratowej kartki'
intro: 'Z kwadratowej kartki o boku $10\ \text{cm}$ odcięto w czterech narożnikach jednakowe trójkąty prostokątne o przyprostokątnych $2\ \text{cm}$ i $2\ \text{cm}$, otrzymując ośmiokąt. Obliczmy pole tego ośmiokąta.'
idea: 'Ośmiokąta nie liczymy wprost: to cała kartka bez czterech rogów. Od pola kwadratu odejmujemy pola rogów. Każdy róg to połowa kwadracika $2 \times 2$, więc jego pole to iloczyn przyprostokątnych podzielony przez $2$.'
steps:
  - eq: '10 \cdot 10 = 100\ \text{cm}^2'
    op: 'Pole jednego rogu'
    why: 'Przekątna tnie kwadracik $2\ \text{cm} \times 2\ \text{cm}$ na dwa jednakowe trójkąty prostokątne – każdy ma połowę jego pola.'
  - eq: '\frac{2 \cdot 2}{2} = 2\ \text{cm}^2'
    op: 'Cztery jednakowe rogi'
    why: 'Rogi są jednakowe, więc zamiast dodawać cztery razy to samo pole, mnożymy je przez $4$.'
  - eq: '4 \cdot 2\ \text{cm}^2 = 8\ \text{cm}^2'
    op: 'Odejmujemy rogi od pola kartki'
    why: 'Po wycięciu rogów z kartki zostaje dokładnie ośmiokąt – jego pole to pole kartki bez tego, co wycięto.'
final: '100\ \text{cm}^2 - 8\ \text{cm}^2 = 92\ \text{cm}^2'
```

### Strategia 3 – porównywanie pól bez obliczania ich wartości

Wyobraź sobie dowolny trójkąt $ABC$ i punkt $S$ leżący dokładnie w **środku boku $AB$**. Odcinek $CS$ (środkowa) dzieli trójkąt na dwa mniejsze trójkąty: $\triangle ASC$ i $\triangle BSC$. Nawet jeśli wyglądają zupełnie inaczej (jeden może być ostrokątny, a drugi rozwartokątny), ich pola są **dokładnie równe**! Dlaczego? Ponieważ mają równe podstawy ($|AS| = |BS|$) oraz **tę samą wysokość** $h$ opuszczoną z wierzchołka $C$!

```scene
model: matematyka/laboratorium-pol
title: Ta sama podstawa, ta sama wysokość
caption: 'Przeciągnij wierzchołek C po przerywanej prostej (albo przesuń suwak). Kształt trójkąta się zmienia – a pole?'
height: 440
params: { figura: wysokosc, a: 6, h: 4, cmin: -4, cmax: 10 }
controls:
  - { id: c, label: Położenie wierzchołka C, type: slider, min: -4, max: 10, step: 0.5, value: 3 }
steps:
  - title: Trójkąt ostrokątny
    text: 'Podstawa $6\text{ cm}$, wysokość $4\text{ cm}$. Pole: $\frac{6 \cdot 4}{2} = 12\text{ cm}^2$.'
    state: { c: 3 }
  - title: Trójkąt prostokątny
    text: 'Wierzchołek $C$ przesunął się nad koniec podstawy. Podstawa i wysokość te same – pole też.'
    state: { c: 6 }
  - title: Trójkąt rozwartokątny
    text: 'Kształt zupełnie inny, wysokość spada poza trójkąt. Pole wciąż $12\text{ cm}^2$.'
    state: { c: 9.5 }
  - title: Wniosek
    text: 'Trójkąty o równych podstawach i tej samej wysokości mają **równe pola**. Dlatego środkowa $CS$ dzieli trójkąt na dwie części o równych polach.'
    state: { c: -3 }
parts:
  - id: podstawa
    name: Podstawa
    text: 'Bok $AB$ długości $6\text{ cm}$ – nie zmienia się.'
  - id: wysokosc
    name: Wysokość
    text: 'Odległość wierzchołka $C$ od prostej z podstawą: $4\text{ cm}$ przy każdym położeniu.'
  - id: wierzcholek
    name: Wierzchołek C
    text: 'Jeździ po prostej równoległej do podstawy.'
  - id: wzor
    name: Pole
    text: '$P = \frac{6 \cdot 4}{2} = 12\text{ cm}^2$ przy każdym położeniu wierzchołka.'
```

```callout
kind: zapamietaj
title: 'Zasada równej podstawy i wysokości'
text: |-
  Jeśli dwa trójkąty mają podstawy tej samej długości i taką samą wysokość opuszczoną na te podstawy, to ich **pola są równe** – niezależnie od tego, jak bardzo różnią się kształtem!
```

## Poćwicz w praktyce

```match
title: 'Połącz wielokąt foremny z miarą jego kąta wewnętrznego'
pairs:
  - { left: 'trójkąt równoboczny', right: '$60^\circ$' }
  - { left: 'pięciokąt foremny', right: '$108^\circ$' }
  - { left: 'sześciokąt foremny', right: '$120^\circ$' }
  - { left: 'ośmiokąt foremny', right: '$135^\circ$' }
  - { left: 'dziesięciokąt foremny', right: '$144^\circ$' }
```

```reveal
title: 'Zadanie 1 – kąt wewnętrzny dziewięciokąta foremnego'
prompt: 'Oblicz sumę miar kątów wewnętrznych oraz miarę jednego kąta wewnętrznego dziewięciokąta foremnego ($n = 9$).'
hint: 'Możesz użyć wzoru $(n - 2) \cdot 180^\circ$ lub jeszcze szybciej: $180^\circ - \frac{360^\circ}{9}$.'
parts:
  - label: 'a) Suma kątów wewnętrznych'
    idea: 'Przekątne poprowadzone z jednego wierzchołka dzielą $n$-kąt na $n - 2$ trójkątów. Kąty tych trójkątów składają się razem na kąty wielokąta, a każdy trójkąt ma sumę kątów $180^\circ$ – stąd wzór $(n - 2) \cdot 180^\circ$.'
    steps:
      - eq: '(9 - 2) \cdot 180^\circ'
        op: 'Dziewięciokąt dzieli się na $7$ trójkątów'
        why: 'Z jednego wierzchołka prowadzimy przekątne do $9 - 3 = 6$ wierzchołków, które nie są jego sąsiadami. Te $6$ przekątnych tnie figurę na $7$ trójkątów, a każdy ma $180^\circ$.'
    final: '7 \cdot 180^\circ = 1260^\circ'
  - label: 'b) Jeden kąt wewnętrzny'
    idea: 'W wielokącie foremnym wszystkie kąty są równe, więc sumę dzielimy po równo na $9$ kątów. Wynik sprawdzamy drugim sposobem – przez skręty przy obchodzeniu figury.'
    steps:
      - eq: '1260^\circ : 9 = 140^\circ'
        op: 'Sprawdzamy przez kąt zewnętrzny'
        why: 'Idąc wzdłuż brzegu, w każdym z $9$ wierzchołków skręcamy o ten sam kąt (kąt zewnętrzny), a po powrocie do startu obracamy się o pełne $360^\circ$. Jeden skręt to więc $360^\circ : 9$.'
      - label: 'Sprawdzenie'
        eq: '360^\circ : 9 = 40^\circ'
        op: 'Odejmujemy skręt od kąta półpełnego'
        why: 'Kąt wewnętrzny i kąt zewnętrzny przy tym samym wierzchołku leżą obok siebie na jednej prostej, więc razem dają $180^\circ$.'
      - eq: '180^\circ - 40^\circ = 140^\circ'
    final: '\alpha = 140^\circ'
result: 'Suma miar kątów dziewięciokąta wynosi **$1260^\circ$**, a miara jednego kąta wewnętrznego to **$140^\circ$**.'
```

```reveal
title: 'Zadanie 2 – odgadnij liczbę boków z miary kąta!'
prompt: 'Kąt wewnętrzny pewnego wielokąta foremnego ma miarę $150^\circ$. Ile boków ma ten wielokąt?'
hint: 'Oblicz najpierw kąt zewnętrzny ($180^\circ - 150^\circ$), a potem podziel pełny obrót $360^\circ$ przez ten kąt!'
idea: 'Idąc wzdłuż brzegu wielokąta, w każdym wierzchołku skręcamy o kąt zewnętrzny, a po obejściu całej figury obracamy się dokładnie o $360^\circ$. Kąt zewnętrzny dopełnia kąt wewnętrzny do $180^\circ$. Ile skrętów mieści się w pełnym obrocie – tyle wielokąt ma wierzchołków, a więc i boków.'
steps:
  - eq: '180^\circ - 150^\circ = 30^\circ'
    op: 'Dzielimy pełny obrót przez jeden skręt'
    why: 'W wielokącie foremnym wszystkie skręty są jednakowe i razem dają $360^\circ$. Liczba skrętów po $30^\circ$ w pełnym obrocie to liczba wierzchołków.'
  - eq: 'n = 360^\circ : 30^\circ = 12'
    op: 'Sprawdzamy wzorem na kąt wewnętrzny'
    why: 'Wzór $\frac{(n - 2) \cdot 180^\circ}{n}$ dzieli sumę kątów po równo na $n$ kątów. Dla $n = 12$ powinien dać $150^\circ$: dwunastokąt dzieli się na $10$ trójkątów.'
  - label: 'Sprawdzenie'
    eq: '\frac{(12 - 2) \cdot 180^\circ}{12} = \frac{1800^\circ}{12} = 150^\circ'
final: 'n = 12'
result: 'Jest to **dwunastokąt foremny** ($12$ boków).'
```

```reveal
title: 'Zadanie 3 – pole figury po odcięciu narożników'
prompt: 'Z kwadratowej płytki o boku $12\ \text{cm}$ odcięto w każdym z czterech rogów trójkąt prostokątny o przyprostokątnych $3\ \text{cm}$ i $3\ \text{cm}$. Oblicz pole otrzymanego ośmiokąta.'
hint: 'Oblicz pole dużego kwadratu i odejmij od niego pole czterech jednakowych trójkątów prostokątnych.'
idea: 'Ośmiokąt to cała płytka bez czterech rogów, więc od pola kwadratu odejmujemy pola rogów. Każdy róg to trójkąt prostokątny – połowa kwadracika $3 \times 3$.'
steps:
  - eq: '12 \cdot 12 = 144\ \text{cm}^2'
    op: 'Pole jednego narożnego trójkąta'
    why: 'Przekątna dzieli kwadracik $3\ \text{cm} \times 3\ \text{cm}$ na dwa jednakowe trójkąty prostokątne – każdy ma połowę z $9\ \text{cm}^2$.'
  - eq: '\frac{3 \cdot 3}{2} = 4{,}5\ \text{cm}^2'
    op: 'Cztery jednakowe rogi'
    why: 'Zamiast dodawać cztery razy to samo pole, mnożymy je przez $4$.'
  - eq: '4 \cdot 4{,}5\ \text{cm}^2 = 18\ \text{cm}^2'
    op: 'Odejmujemy rogi od pola płytki'
    why: 'Płytka to ośmiokąt i cztery rogi razem – po zabraniu rogów zostaje sam ośmiokąt.'
final: '144\ \text{cm}^2 - 18\ \text{cm}^2 = 126\ \text{cm}^2'
```

## Sprawdź się

```quiz
title: 'Wielokąty foremne i podział figur'
questions:
  - question: 'Ile wynosi suma miar wszystkich kątów wewnętrznych siedmiokąta?'
    options:
      - text: '$900^\circ$'
        correct: true
      - text: '$720^\circ$'
        feedback: '$720^\circ$ to suma kątów sześciokąta ($4 \cdot 180^\circ$). Siedmiokąt dzieli się na $7 - 2 = 5$ trójkątów.'
      - text: '$1080^\circ$'
        feedback: '$1080^\circ$ to suma kątów ośmiokąta ($6 \cdot 180^\circ$).'
      - text: '$1260^\circ$'
    explanation: |
      Siedmiokąt dzielimy z jednego wierzchołka na $n - 2$ trójkątów:

      $$
      7 - 2 = 5
      $$

      Każdy trójkąt ma sumę kątów $180^\circ$, więc:

      $$
      5 \cdot 180^\circ = 900^\circ
      $$
  - question: 'Jaką miarę ma kąt wewnętrzny pięciokąta foremnego?'
    options:
      - text: '$108^\circ$'
        correct: true
      - text: '$120^\circ$'
        feedback: '$120^\circ$ to kąt sześciokąta foremnego.'
      - text: '$72^\circ$'
        feedback: '$72^\circ$ to kąt ZEWNĘTRZNY pięciokąta foremnego ($360^\circ : 5$). Kąt wewnętrzny to $180^\circ - 72^\circ = 108^\circ$!'
      - text: '$105^\circ$'
    explanation: |
      Suma kątów pięciokąta ($3$ trójkąty) wynosi:

      $$
      3 \cdot 180^\circ = 540^\circ
      $$

      Dzielimy ją po równo na $5$ kątów:

      $$
      540^\circ : 5 = 108^\circ
      $$
  - question: 'Który z poniższych czworokątów jest ZAWSZE wielokątem foremnym?'
    options:
      - text: 'Kwadrat'
        correct: true
      - text: 'Romb'
        feedback: 'Romb ma równe boki, ale jego kąty mogą być różne (np. $70^\circ$ i $110^\circ$).'
      - text: 'Prostokąt'
        feedback: 'Prostokąt ma równe kąty, ale jego boki nie muszą być równe.'
      - text: 'Trapez równoramienny'
    explanation: 'Tylko kwadrat ma jednocześnie wszystkie boki równe i wszystkie kąty równe.'
  - question: 'Sześciokąt foremny ma pole równe $54\ \text{cm}^2$. Jakie pole ma jeden z sześciu przystających trójkątów równobocznych, na które dzielą go najdłuższe przekątne?'
    options:
      - text: '$9\ \text{cm}^2$'
        correct: true
      - text: '$18\ \text{cm}^2$'
        feedback: 'Sześciokąt dzieli się na $6$ równych trójkątów, a nie na $3$!'
      - text: '$6\ \text{cm}^2$'
      - text: '$27\ \text{cm}^2$'
    explanation: 'Skoro sześciokąt składa się z $6$ przystających trójkątów równobocznych, jeden taki trójkąt ma pole $54 : 6 = 9\ \text{cm}^2$.'
  - question: 'W prostokącie $ABCD$ o polu $40\ \text{cm}^2$ wybrano na boku $CD$ dowolny punkt $P$ i połączono go z wierzchołkami $A$ i $B$. Jakie pole ma trójkąt $ABP$?'
    options:
      - text: '$20\ \text{cm}^2$ – zawsze dokładnie połowę pola prostokąta'
        correct: true
      - text: 'Zależy od tego, gdzie dokładnie leży punkt $P$ na boku $CD$.'
        feedback: 'Sprawdź wzór na pole trójkąta $ABP$: podstawa to zawsze bok $AB$, a wysokość to zawsze bok $BC$ prostokąta!'
      - text: '$10\ \text{cm}^2$'
      - text: '$30\ \text{cm}^2$'
    explanation: |
      Podstawą trójkąta $ABP$ jest bok $a = |AB|$, a jego wysokością bok $b = |BC|$ (ponieważ boki prostokąta są prostopadłe). Pole prostokąta wynosi $a \cdot b = 40\ \text{cm}^2$, więc pole trójkąta to:

      $$
      P_{\triangle ABP} = \frac{a \cdot b}{2}
      $$

      Podstawiamy $a \cdot b = 40\ \text{cm}^2$:

      $$
      P_{\triangle ABP} = \frac{40}{2}
      $$

      $$
      P_{\triangle ABP} = 20\ \text{cm}^2
      $$

      Wynik nie zależy od położenia punktu $P$ na boku $CD$!
```

## Podsumowanie

- **Wielokąt foremny** ma wszystkie boki równej długości **oraz** wszystkie kąty wewnętrzne równej miary.
- Każdy $n$-kąt można podzielić z jednego wierzchołka na $n - 2$ trójkąty, stąd **suma miar jego kątów** wynosi **$(n - 2) \cdot 180^\circ$**.
- **Kąt wewnętrzny wielokąta foremnego** obliczysz wzorem $\alpha = \frac{(n - 2) \cdot 180^\circ}{n}$ albo jeszcze szybciej: $\alpha = 180^\circ - \frac{360^\circ}{n}$.
- Warto znać na pamięć kąty najczęstszych wielokątów foremnych: trójkąt **$60^\circ$**, kwadrat **$90^\circ$**, pięciokąt **$108^\circ$**, sześciokąt **$120^\circ$**, ośmiokąt **$135^\circ$**.
- Złożone pola obliczaj sprytnie: dzieląc figurę na przystające części, odejmując odcięte narożniki od prostokąta lub kwadratu albo korzystając z zasady równej podstawy i wysokości.
