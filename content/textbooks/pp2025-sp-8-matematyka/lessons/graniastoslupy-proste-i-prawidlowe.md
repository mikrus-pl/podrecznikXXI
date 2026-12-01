---
title: "Graniastosłupy proste i prawidłowe: budowa i przekątne"
requirements: ["kl7-8.XI.1", "kl7-8.VIII.7"]
minutes: 45
status: szkic
goals:
  - 'odróżnisz graniastosłup prosty od graniastosłupa prawidłowego i uzasadnisz różnicę na przykładach,'
  - 'wskażesz przekątną podstawy, przekątną ściany bocznej oraz przekątną całej bryły,'
  - 'wyprowadzisz wzór na przekątną sześcianu i obliczysz przekątne graniastosłupów za pomocą twierdzenia Pitagorasa.'
keywords: [graniastosłup prosty, graniastosłup prawidłowy, wielokąt foremny, przekątna podstawy, przekątna ściany bocznej, przekątna graniastosłupa, przekątna sześcianu]
---

## Pudełko czekolady, ołówek i karton mleka

Rozejrzyj się po biurku albo po kuchennej półce. Karton mleka, niezastrugany sześciokątny ołówek, trójkątna tuba po szwajcarskiej czekoladzie i kostka do gry – wszystkie te przedmioty mają wspólną cechę geometryczną. Jeśli przyjrzysz się im uważnie, każdy ma **dwie jednakowe, równoległe podstawy** oraz **ściany boczne będące prostokątami**.

Co ciekawe, trójkątne pudełko z czekoladą prawie zawsze **leży** na stole na prostokątnej ścianie. Mimo to jego podstawami nadal są dwa jednakowe trójkąty po bokach, a nie prostokąt dotykający blatu! W geometrii o tym, co jest podstawą graniastosłupa, nie decyduje to, jak bryła stoi, lecz jej budowa. Dziś uporządkujemy rodzinę graniastosłupów i nauczymy się znajdować najdłuższe odcinki ukryte w ich wnętrzu – czyli **przekątne**.

## Graniastosłup prosty kontra graniastosłup prawidłowy

W klasie VIII spotykasz dwa blisko brzmiące określenia: **graniastosłup prosty** oraz **graniastosłup prawidłowy**. Różnica między nimi jest bardzo konkretna i często pojawia się w zadaniach testowych.

```callout
kind: definicja
title: Graniastosłup prosty i graniastosłup prawidłowy
text: '**Graniastosłup prosty** to wielościan, który ma dwie przystające (identyczne) i równoległe podstawy będące dowolnymi wielokątami, a wszystkie jego krawędzie boczne są prostopadłe do podstaw – dzięki temu każda ściana boczna jest prostokątem. **Graniastosłup prawidłowy** to graniastosłup prosty, którego podstawą jest **wielokąt foremny** (taki, który ma wszystkie boki równe i wszystkie kąty równe).'
```

Każdy graniastosłup prawidłowy jest więc graniastosłupem prostym, ale **nie każdy graniastosłup prosty jest prawidłowy**. Aby sprawdzić, czy graniastosłup prosty zasługuje na miano prawidłowego, spójrz wyłącznie na kształt jego podstawy:

- **trójkąt równoboczny** – wszystkie trzy boki równe i kąty po $60^\circ$ → **graniastosłup prawidłowy trójkątny**,
- **kwadrat** – wszystkie cztery boki równe i kąty po $90^\circ$ → **graniastosłup prawidłowy czworokątny** (jego szczególnym przypadkiem jest **sześcian**, w którym dodatkowo wysokość równa się krawędzi podstawy),
- **sześciokąt foremny** – sześć równych boków i sześć kątów po $120^\circ$ → **graniastosłup prawidłowy sześciokątny**.

```callout
kind: uwaga
title: Najczęstsze pułapki na sprawdzianie!
text: 'Prostopadłościan o podstawie prostokąta $4\ \text{cm} \times 7\ \text{cm}$ jest graniastosłupem **prostym**, ale **nie jest prawidłowy** – prostokąt ma równe kąty, lecz różne boki. Z kolei graniastosłup prosty o podstawie rombu o kątach $60^\circ$ i $120^\circ$ ma wszystkie boki podstawy równe, ale jego kąty są różne – więc też **nie jest prawidłowy**! Wielokąt foremny musi spełniać **oba** warunki naraz.'
```

```scene
model: matematyka/graniastoslup-czy-ostroslup
title: Trzy graniastosłupy prawidłowe
caption: 'Wybierz podstawę: trójkąt równoboczny, kwadrat albo sześciokąt foremny. Podstawy są błękitne, ściany boczne – fioletowe. Suwak rozkłada bryłę na siatkę.'
height: 440
params: { rodzaj: graniastoslup, euler: false }
controls:
  - id: n
    label: Podstawa
    type: choice
    value: '3'
    options:
      - { value: '3', label: trójkąt }
      - { value: '4', label: kwadrat }
      - { value: '6', label: sześciokąt }
  - { id: rozloz, label: Rozłóż na siatkę, type: slider, min: 0, max: 100, step: 5, value: 0, unit: '%' }
steps:
  - title: Graniastosłup prawidłowy trójkątny
    text: 'Dwie błękitne podstawy to **trójkąty równoboczne**. Ściany boczne są $3$ i wszystkie są jednakowymi prostokątami. Razem $2 + 3 = 5$ ścian.'
    state: { n: '3', rozloz: 0, licz: sciany }
  - title: Czworokątny – krawędzie kompletami
    text: 'Podstawą jest **kwadrat**. Krawędzie liczymy trzema kompletami: $4$ na dole, $4$ na górze i $4$ limonkowe krawędzie boczne – razem $3 \cdot 4 = 12$.'
    state: { n: '4', rozloz: 0, licz: krawedzie }
  - title: Sześciokątny – wierzchołki
    text: 'Podstawą jest **sześciokąt foremny**. Wierzchołki tworzą dwa komplety: $6$ na dole i $6$ na górze – razem $2 \cdot 6 = 12$.'
    state: { n: '6', rozloz: 0, licz: wierzcholki }
  - title: Siatka – same jednakowe prostokąty
    text: 'Rozłożony graniastosłup sześciokątny: pasek $6$ przystających prostokątów $a \times H$ i dwie podstawy po przeciwnych stronach paska.'
    state: { n: '6', rozloz: 100, licz: brak }
  - title: Twoja kolej
    text: 'Zmieniaj podstawę i rozkładaj bryłę. Dla każdej sprawdź wzory z tabeli poniżej: $n + 2$ ścian, $3n$ krawędzi, $2n$ wierzchołków.'
    state: { n: '4', rozloz: 0, licz: brak }
parts:
  - id: podstawy
    name: Podstawy
    text: 'Dwa przystające, równoległe wielokąty foremne. Od nich bryła bierze nazwę: trójkątny, czworokątny, sześciokątny.'
  - id: sciany-boczne
    name: Ściany boczne
    text: 'W graniastosłupie prawidłowym to $n$ jednakowych prostokątów $a \times H$ – krawędzie boczne stoją prostopadle do podstaw.'
  - id: krawedzie
    name: Krawędzie
    text: 'Trzy komplety po $n$: krawędzie dolnej podstawy, górnej podstawy i krawędzie boczne – razem $3n$.'
  - id: wierzcholki
    name: Wierzchołki
    text: '$n$ wierzchołków na dole i $n$ na górze – razem $2n$.'
```

W każdym graniastosłupie prawidłowym wszystkie ściany boczne są **identycznymi (przystającymi) prostokątami** o wymiarach $a \times H$, gdzie $a$ to krawędź podstawy, a $H$ to wysokość bryły (równa długości krawędzi bocznej). Zobacz zestawienie trzech najważniejszych graniastosłupów prawidłowych:

| rodzaj graniastosłupa prawidłowego | kształt podstawy | liczba ścian bocznych | liczba wszystkich ścian | liczba krawędzi | liczba wierzchołków |
|---|---|---:|---:|---:|---:|
| trójkątny ($n = 3$) | trójkąt równoboczny | $3$ | $5$ | $9$ | $6$ |
| czworokątny ($n = 4$) | kwadrat | $4$ | $6$ | $12$ | $8$ |
| sześciokątny ($n = 6$) | sześciokąt foremny | $6$ | $8$ | $18$ | $12$ |
| ogólny ($n$-kątny) | $n$-kąt foremny | $n$ | $n + 2$ | $3n$ | $2n$ |

## Trzy rodzaje przekątnych – nie pomyl ich!

```scene
model: matematyka/przekroje-graniastoslupa-i-ostroslupa
title: Przekątne ukryte w graniastosłupie
caption: 'Krawędź podstawy $a = 3\ \text{cm}$. Wybierz trójkąt i obróć bryłę (przeciągnij ją albo użyj suwaka) – obok ten sam trójkąt „na płasko”.'
height: 480
params: { bryla: graniastoslup, a: 3, jedn: cm }
controls:
  - id: trojkat
    label: Trójkąt
    type: choice
    value: '1'
    options:
      - { value: '0', label: brak }
      - { value: '1', label: '1 – na ścianie' }
      - { value: '2', label: '2 – w środku' }
  - id: n
    label: Podstawa
    type: choice
    value: '4'
    options:
      - { value: '3', label: trójkąt }
      - { value: '4', label: kwadrat }
      - { value: '6', label: sześciokąt }
  - { id: H, label: Wysokość H, type: slider, min: 2, max: 12, step: 1, value: 4, unit: cm }
  - { id: obrot, label: Obrót bryły, type: slider, min: -180, max: 180, step: 5, value: 25, unit: '°' }
steps:
  - title: Przekątna ściany bocznej
    text: 'Graniastosłup prawidłowy czworokątny: $a = 3\ \text{cm}$, $H = 4\ \text{cm}$. Przekątna ściany bocznej $d_b$ biegnie ukośnie po jednej ścianie i z $a$ oraz $H$ tworzy trójkąt prostokątny: $d_b^2 = 4^2 + 3^2 = 25$, więc $d_b = 5\ \text{cm}$.'
    state: { n: '4', H: 4, trojkat: '1', obrot: 25 }
  - title: Przekątna podstawy i przekątna bryły
    text: 'Przekątna podstawy $d_p$ leży na „podłodze”. Nad jej końcem stoi wysokość $H$, a przekątna bryły $D$ przecina **wnętrze** bryły. Razem tworzą pionowy trójkąt prostokątny.'
    state: { n: '4', H: 4, trojkat: '2', obrot: -30 }
  - title: Sześcian – przekątna ściany
    text: 'Gdy $H = a = 3$, bryła jest sześcianem. Przekątna ściany: $d_b^2 = 3^2 + 3^2 = 18$, czyli $d_b = 3\sqrt{2}$ – to wzór $a\sqrt{2}$.'
    state: { n: '4', H: 3, trojkat: '1', obrot: 25 }
  - title: Sześcian – przekątna bryły
    text: 'Drugi raz twierdzenie Pitagorasa: $D^2 = 3^2 + (3\sqrt{2})^2 = 9 + 18 = 27 = 3 \cdot 3^2$. Stąd $D = 3\sqrt{3}$ – to wzór $a\sqrt{3}$.'
    state: { n: '4', H: 3, trojkat: '2', obrot: -30 }
  - title: Sześciokąt – najdłuższa przekątna
    text: 'Przykład 2: $a = 3\ \text{cm}$, $H = 8\ \text{cm}$. Dłuższa przekątna podstawy biegnie przez środek sześciokąta: $d_p = 2a = 6$. Stąd $D = \sqrt{8^2 + 6^2} = 10\ \text{cm}$.'
    state: { n: '6', H: 8, trojkat: '2', obrot: -15 }
  - title: Trójkątny – bez przekątnej bryły
    text: 'W trójkącie każde dwa wierzchołki leżą na jednym boku. Graniastosłup trójkątny ma więc tylko przekątne ścian bocznych – trójkąta 2 nie da się w nim zbudować.'
    state: { n: '3', H: 4, trojkat: '1', obrot: 25 }
  - title: 'Prostopadłościan 3 × 4 × 12'
    text: 'Przykład 1 (niżej): podstawa to prostokąt $3\ \text{cm} \times 4\ \text{cm}$, wysokość $c = 12\ \text{cm}$. Przekątna podstawy: $d_p = \sqrt{3^2 + 4^2} = 5$. Przekątna bryły: $D = \sqrt{12^2 + 5^2} = 13\ \text{cm}$.'
    state: { n: '4', b: 4, c: 12, trojkat: '2', obrot: -30 }
  - title: Twoja kolej
    text: 'Zmieniaj podstawę i wysokość. Zanim spojrzysz na rachunek, powiedz, który odcinek jest przeciwprostokątną i czy będzie dłuższy od $H$.'
    state: { n: '4', H: 6, trojkat: '2', obrot: 30 }
parts:
  - id: trojkat
    name: Trójkąt prostokątny
    text: 'Podświetlony w bryle i narysowany obok „na płasko”. Dwa boki znasz, trzeci liczysz z twierdzenia Pitagorasa.'
  - id: przekatna-sciany
    name: Przekątna ściany bocznej
    text: 'Łączy dwa wierzchołki jednej ściany bocznej, które nie leżą na wspólnej krawędzi. Przyprostokątne jej trójkąta to $a$ i $H$.'
  - id: przekatna-podstawy
    name: Przekątna podstawy
    text: 'Leży w podstawie. W kwadracie ma długość $a\sqrt{2}$, a najdłuższa przekątna sześciokąta foremnego – $2a$.'
  - id: przekatna-bryly
    name: Przekątna bryły
    text: 'Łączy wierzchołki z dwóch różnych podstaw, które nie leżą na jednej ścianie. Biegnie przez wnętrze bryły.'
  - id: krawedz-podstawy
    name: Krawędź podstawy a
    text: 'Bok podstawy – pozioma przyprostokątna trójkąta 1 na ścianie bocznej.'
  - id: wysokosc
    name: Wysokość H
    text: 'Krawędź boczna graniastosłupa prostego – stoi prostopadle do podstawy, więc przy niej jest kąt prosty.'
  - id: obliczenia
    name: Rachunek
    text: 'Twierdzenie Pitagorasa na liczbach tej bryły. Długości z pierwiastkiem są zapisane dokładnie i w przybliżeniu.'
```

Wyobraź sobie swój pokój jako wielki prostopadłościan. Między jego rogami można rozciągnąć trzy zupełnie różne rodzaje napiętych sznurków – czyli **przekątnych**:

1. **Przekątna podstawy ($d_p$)** – leży płasko na podłodze (albo na suficie) i łączy dwa niesąsiednie wierzchołki podstawy.
2. **Przekątna ściany bocznej ($d_b$)** – biegnie ukośnie po jednej z pionowych ścian pokoju.
3. **Przekątna graniastosłupa / bryły ($D$)** – przecina **powietrze w środku pokoju**! Łączy wierzchołek jednej podstawy z wierzchołkiem drugiej podstawy, które nie leżą na jednej ścianie.

Spójrz na schemat prostopadłościanu poniżej. Wewnątrz bryły ukryty jest pionowy trójkąt prostokątny utworzony przez przekątną podstawy $d_p$, krawędź boczną $H$ oraz przekątną całej bryły $D$:

```text
          G-----------------F
         /|                /|
        / |               / |
       H-----------------E  |
       |  |  D (bryly)   |  |  H (wysokosc)
       |  |    .         |  |
       |  C----|---------+--B
       | /   .  dp (podst.)/
       |/  .             |/
       D-----------------A

  Trojkat prostokatny w srodku bryly:
  przyprostokatne: dp (na podlodze) i H (pionowo w gore)
  przeciwprostokatna: D (przekatna bryly, np. od D do F)
```

```callout
kind: ciekawostka
title: Który graniastosłup nie ma żadnej przekątnej bryły?
text: '**Graniastosłup trójkątny!** W trójkącie każde dwa wierzchołki leżą na wspólnym boku, więc trójkąt nie ma przekątnych. Dlatego dowolne dwa wierzchołki leżące w różnych podstawach graniastosłupa trójkątnego należą do jednej ze ścian bocznych – każdy taki odcinek jest albo krawędzią boczną, albo przekątną ściany bocznej.'
```

## Skąd się bierze wzór na przekątną sześcianu d = a√3?

Nie trzeba uczyć się wzoru na przekątną sześcianu na pamięć – wystarczy dwa razy użyć twierdzenia Pitagorasa.

```derivation
title: 'Wyprowadzenie wzoru na przekątną sześcianu'
intro: 'Sześcian ma krawędź $a$. Szukamy długości przekątnej ściany $d_p$, a potem przekątnej całej bryły $d$.'
task: 'd = a\sqrt{3}'
idea: 'Dwa razy stosujemy twierdzenie Pitagorasa. Najpierw w kwadratowej podstawie: przekątna $d_p$ jest przeciwprostokątną trójkąta o przyprostokątnych $a$ i $a$. Potem w pionowym trójkącie w środku bryły: krawędź boczna stoi prostopadle do podstawy, więc tworzy kąt prosty z $d_p$, a przekątna $d$ leży naprzeciw tego kąta.'
steps:
  - label: 'Przekątna podstawy'
    eq: 'd_p^2 = a^2 + a^2 = 2a^2'
    op: 'Wyciągamy pierwiastek'
    why: 'Pierwiastek z iloczynu to iloczyn pierwiastków: $\sqrt{2a^2} = \sqrt{2} \cdot \sqrt{a^2}$, a $\sqrt{a^2} = a$, bo długość $a$ jest dodatnia.'
  - eq: 'd_p = a\sqrt{2}'
    op: 'Twierdzenie Pitagorasa w pionowym trójkącie'
    why: 'Przyprostokątne to przekątna podstawy $d_p$ (na „podłodze”) i pionowa krawędź $a$, a przeciwprostokątna – przekątna bryły $d$.'
  - label: 'Przekątna bryły'
    eq: 'd^2 = d_p^2 + a^2'
    op: 'Wstawiamy $d_p = a\sqrt{2}$'
    why: 'Chcemy wzoru, w którym występuje tylko krawędź $a$ – więc w miejsce $d_p$ wpisujemy to, co już o niej wiemy.'
  - eq: 'd^2 = (a\sqrt{2})^2 + a^2'
    op: 'Podnosimy iloczyn do kwadratu: $(a\sqrt{2})^2 = a^2 \cdot 2$'
    why: 'Kwadrat iloczynu to iloczyn kwadratów, a $(\sqrt{2})^2 = 2$ – pierwiastek z $2$ to liczba, która pomnożona przez siebie daje $2$.'
  - eq: 'd^2 = 2a^2 + a^2'
    op: 'Dodajemy wyrazy podobne'
    why: 'Dwa kwadraty $a^2$ i jeszcze jeden to razem trzy takie kwadraty: $2a^2 + 1a^2 = 3a^2$.'
  - eq: 'd^2 = 3a^2'
    op: 'Wyciągamy pierwiastek z obu stron'
    why: 'Długość $d$ jest dodatnia, więc z $d^2$ zostaje samo $d$.'
  - eq: 'd = \sqrt{3a^2}'
    op: 'Rozbijamy na iloczyn pierwiastków'
    why: '$\sqrt{3a^2} = \sqrt{3} \cdot \sqrt{a^2}$, a $\sqrt{a^2} = a$ – tak samo jak przy przekątnej podstawy.'
final: 'd = a\sqrt{3}'
result: 'W sześcianie o krawędzi $a$ przekątna ściany ma długość $a\sqrt{2}$, a przekątna całej bryły – **$a\sqrt{3}$**.'
```

```callout
kind: zapamietaj
title: Przekątne w sześcianie i prostopadłościanie
text: 'W **sześcianie** o krawędzi $a$: przekątna ściany to $d_p = a\sqrt{2}$, a przekątna całej bryły to **$d = a\sqrt{3}$**. W dowolnym **prostopadłościanie** o krawędziach $a, b, c$ te same dwa twierdzenia Pitagorasa dają wzór **$D = \sqrt{a^2 + b^2 + c^2}$**.'
```

### Przykład 1 – prostopadłościan z dwiema trójkami pitagorejskimi

```derivation
title: 'Przykład 1 – przekątna podstawy i przekątna bryły prostopadłościanu'
intro: 'Prostopadłościan ma krawędzie długości $a = 3\ \text{cm}$, $b = 4\ \text{cm}$ oraz wysokość $c = 12\ \text{cm}$. Obliczamy przekątną podstawy $d_p$ oraz przekątną całej bryły $D$.'
parts:
  - label: 'a) przekątna podstawy $d_p$'
    task: 'd_p^2 = a^2 + b^2'
    idea: 'Podstawa to prostokąt $3\ \text{cm} \times 4\ \text{cm}$. Przekątna tnie go na dwa trójkąty prostokątne: boki prostokąta są przyprostokątnymi, a przekątna leży naprzeciw kąta prostego – jest przeciwprostokątną.'
    steps:
      - text: 'Z twierdzenia Pitagorasa $d_p^2 = 3^2 + 4^2$, więc $d_p$ to pierwiastek z tej sumy:'
        eq: 'd_p = \sqrt{3^2 + 4^2}'
        op: 'Pod pierwiastkiem najpierw kwadraty, potem dodawanie'
      - eq: 'd_p = \sqrt{9 + 16} = \sqrt{25}'
        op: 'Wyciągamy pierwiastek: $5 \cdot 5 = 25$'
    final: 'd_p = 5\ \text{cm}'
  - label: 'b) przekątna bryły $D$'
    task: 'D^2 = d_p^2 + c^2'
    idea: 'Pionowy trójkąt w środku bryły: przekątna podstawy $d_p = 5\ \text{cm}$ leży na „podłodze”, krawędź $c = 12\ \text{cm}$ stoi do niej prostopadle, a przekątna bryły $D$ – naprzeciw kąta prostego – jest przeciwprostokątną.'
    steps:
      - text: 'Z twierdzenia Pitagorasa:'
        eq: 'D = \sqrt{5^2 + 12^2}'
        op: 'Pod pierwiastkiem najpierw kwadraty, potem dodawanie'
      - eq: 'D = \sqrt{25 + 144} = \sqrt{169}'
        op: 'Wyciągamy pierwiastek: $13 \cdot 13 = 169$'
    final: 'D = 13\ \text{cm}'
result: 'Wzór $D = \sqrt{a^2 + b^2 + c^2}$ daje to samo od razu: $3^2 + 4^2 + 12^2 = 9 + 16 + 144 = 169$, a $\sqrt{169} = 13\ \text{cm}$. To ten sam podwójny Pitagoras – $d_p^2 = a^2 + b^2$ z podpunktu a) wstawione do $D^2 = d_p^2 + c^2$.'
```

### Przykład 2 – dwie przekątne w graniastosłupie sześciokątnym

W **graniastosłupie prawidłowym sześciokątnym** podstawa to sześciokąt foremny o boku $a$. Sześciokąt foremny dzieli się na $6$ trójkątów równobocznych o boku $a$, więc ma **dwa rodzaje przekątnych podstawy**:
- **dłuższą przekątną podstawy** (przechodzi przez środek sześciokąta): $d_{\text{dł}} = 2a$,
- **krótszą przekątną podstawy** (dwie wysokości trójkąta równobocznego): $d_{\text{kr}} = a\sqrt{3}$.

Dlatego graniastosłup prawidłowy sześciokątny ma także **dwie długości przekątnych bryły** – najdłuższą (nad przekątną $2a$) oraz krótszą (nad przekątną $a\sqrt{3}$)!

```derivation
title: 'Przykład 2 – najdłuższa przekątna graniastosłupa sześciokątnego'
intro: 'Graniastosłup prawidłowy sześciokątny ma krawędź podstawy $a = 3\ \text{cm}$ i wysokość $H = 8\ \text{cm}$. Szukamy najdłuższej przekątnej bryły $D$.'
task: 'D^2 = d_{\text{dł}}^2 + H^2'
idea: 'Najdłuższa przekątna bryły biegnie nad najdłuższą przekątną podstawy. Ta przechodzi przez środek sześciokąta i składa się z dwóch boków trójkątów równobocznych, więc ma długość $2a$. Razem z wysokością $H$, prostopadłą do podstawy, tworzy pionowy trójkąt prostokątny, w którym $D$ leży naprzeciw kąta prostego.'
steps:
  - eq: 'd_{\text{dł}} = 2 \cdot 3 = 6\ \text{cm}'
    op: 'Twierdzenie Pitagorasa: przyprostokątne $6\ \text{cm}$ i $8\ \text{cm}$'
    why: 'Szukamy przeciwprostokątnej, więc kwadraty przyprostokątnych dodajemy, a $D$ to pierwiastek z tej sumy.'
  - eq: 'D = \sqrt{6^2 + 8^2}'
    op: 'Pod pierwiastkiem najpierw kwadraty, potem dodawanie'
  - eq: 'D = \sqrt{36 + 64} = \sqrt{100}'
    op: 'Wyciągamy pierwiastek: $10 \cdot 10 = 100$'
final: 'D = 10\ \text{cm}'
```

## Poćwicz wyobraźnię przestrzenną

```match
title: Połącz opis graniastosłupa z jego własnością lub nazwą
pairs:
  - { left: 'Graniastosłup prosty o podstawie kwadratu', right: 'Graniastosłup prawidłowy czworokątny' }
  - { left: 'Graniastosłup prosty o podstawie rombu o kącie 60°', right: 'Graniastosłup prosty (nieprawidłowy)' }
  - { left: 'Graniastosłup prawidłowy o 18 krawędziach', right: 'Graniastosłup prawidłowy sześciokątny' }
  - { left: 'Graniastosłup bez przekątnych bryły', right: 'Graniastosłup trójkątny' }
  - { left: 'Sześcian o krawędzi 7 cm', right: 'Przekątna bryły wynosi 7√3 cm' }
```

```reveal
title: Zadanie 1 – czy parasolka zmieści się w walizce?
prompt: 'Walizka ma kształt prostopadłościanu o wymiarach wewnętrznych $30\ \text{cm} \times 40\ \text{cm} \times 60\ \text{cm}$. Czy zmieści się w niej sztywna składana parasolka o długości $75\ \text{cm}$? Sprawdź najpierw, czy wejdzie płasko na dnie, potem po przekątnej większej ściany, a na końcu po przekątnej całej walizki!'
hint: 'Porównaj kwadrat długości parasolki ($75^2$) z kwadratami kolejnych przekątnych – nie musisz nawet wyciągać przybliżonych pierwiastków!'
idea: 'Parasolka zmieści się wzdłuż odcinka, który jest od niej dłuższy. Zamiast liczyć przybliżone pierwiastki, porównujemy kwadraty długości: kwadrat o dłuższym boku ma większe pole. Kwadrat długości parasolki to $75^2 = 5625$.'
parts:
  - label: 'a) płasko na dnie'
    task: 'd_p^2 = 30^2 + 40^2'
    idea: 'Boki dna ($30\ \text{cm}$ i $40\ \text{cm}$) tworzą kąt prosty, więc przekątna dna jest przeciwprostokątną – kwadraty boków dodajemy.'
    steps:
      - eq: 'd_p^2 = 30^2 + 40^2 = 900 + 1600 = 2500'
        op: 'Wyciągamy pierwiastek: $50 \cdot 50 = 2500$'
      - eq: 'd_p = \sqrt{2500}'
    final: 'd_p = 50\ \text{cm} < 75\ \text{cm},\ \text{więc się nie zmieści}'
  - label: 'b) po przekątnej największej ściany'
    task: 'd_b^2 = 40^2 + 60^2'
    idea: 'Najdłuższą przekątną wśród ścian ma ściana o największych wymiarach: $40\ \text{cm} \times 60\ \text{cm}$. Tym razem nie wyciągamy pierwiastka – porównujemy od razu kwadraty.'
    steps:
      - eq: 'd_b^2 = 40^2 + 60^2 = 1600 + 3600 = 5200'
        op: 'Porównujemy z $75^2 = 5625$'
        why: 'Kwadrat zbudowany na przekątnej ściany ma mniejsze pole niż kwadrat zbudowany na parasolce, więc i jego bok jest krótszy: $d_b < 75\ \text{cm}$.'
      - eq: 'd_b^2 = 5200 < 5625'
        note: 'To około $d_b \approx 72{,}1\ \text{cm}$.'
    final: 'd_b \approx 72{,}1\ \text{cm} < 75\ \text{cm},\ \text{więc się nie zmieści}'
  - label: 'c) po przekątnej całej walizki'
    task: 'D^2 = d_p^2 + 60^2'
    idea: 'Pionowy trójkąt w środku walizki: przekątna dna $d_p = 50\ \text{cm}$ (z podpunktu a) i wysokość $60\ \text{cm}$ tworzą kąt prosty, a przekątna walizki $D$ leży naprzeciw niego.'
    steps:
      - eq: 'D^2 = 50^2 + 60^2 = 2500 + 3600 = 6100'
        op: 'Porównujemy z $75^2 = 5625$'
        why: 'Tym razem kwadrat na przekątnej jest większy niż kwadrat na parasolce, więc $D > 75\ \text{cm}$.'
      - eq: 'D^2 = 6100 > 5625'
        note: 'Dokładnie $D = \sqrt{6100} = 10\sqrt{61}\ \text{cm}$, czyli około $78{,}1\ \text{cm}$.'
    final: 'D \approx 78{,}1\ \text{cm} > 75\ \text{cm},\ \text{więc się zmieści}'
result: '**Tak!** Parasolka zmieści się w walizce, jeśli ułożysz ją ukośnie wzdłuż przekątnej całej bryły ($D \approx 78{,}1\ \text{cm}$).'
```

```reveal
title: Zadanie 2 – od przekątnej sześcianu do sumy krawędzi
prompt: 'Przekątna sześcianu ma długość $d = 5\sqrt{3}\ \text{cm}$. Oblicz długość krawędzi tego sześcianu, długość przekątnej jego ściany oraz sumę długości wszystkich jego krawędzi.'
hint: 'Porównaj zapis $d = 5\sqrt{3}\ \text{cm}$ ze wzorem $d = a\sqrt{3}$. Ile krawędzi ma sześcian?'
parts:
  - label: 'a) krawędź $a$'
    task: 'd = a\sqrt{3}'
    idea: 'Przekątna sześcianu o krawędzi $a$ ma długość $a\sqrt{3}$ (dwa razy twierdzenie Pitagorasa – wyprowadzenie wyżej). Przyrównujemy ten wzór do podanej długości i dostajemy równanie z niewiadomą $a$.'
    steps:
      - eq: 'a\sqrt{3} = 5\sqrt{3}'
        op: 'Dzielimy obie strony przez $\sqrt{3}$'
        why: 'Obie strony to „coś razy $\sqrt{3}$”. Dzielenie obu stron przez tę samą liczbę różną od zera zachowuje równość – jak na wadze – i zostaje $a$ po lewej, a $5$ po prawej.'
    final: 'a = 5\ \text{cm}'
  - label: 'b) przekątna ściany'
    task: 'd_p = a\sqrt{2}'
    idea: 'Każda ściana sześcianu to kwadrat o boku $a = 5\ \text{cm}$. Jego przekątna to przeciwprostokątna trójkąta o przyprostokątnych $a$ i $a$: $d_p^2 = a^2 + a^2 = 2a^2$, więc $d_p = a\sqrt{2}$.'
    steps:
      - eq: 'd_p = 5 \cdot \sqrt{2}'
    final: 'd_p = 5\sqrt{2}\ \text{cm}'
  - label: 'c) suma długości krawędzi'
    task: '12 \cdot a'
    idea: 'Sześcian ma $12$ jednakowych krawędzi: $4$ w dolnej podstawie, $4$ w górnej i $4$ boczne.'
    steps:
      - eq: '4 + 4 + 4 = 12'
        op: 'Mnożymy liczbę krawędzi przez długość jednej'
    final: '12 \cdot 5\ \text{cm} = 60\ \text{cm}'
```

## Sprawdź się

```quiz
title: 'Quiz: graniastosłupy proste, prawidłowe i ich przekątne'
questions:
  - question: 'Która z wymienionych brył JEST graniastosłupem prawidłowym?'
    options:
      - text: 'Graniastosłup prosty, którego podstawą jest trójkąt równoboczny'
        correct: true
      - text: 'Graniastosłup prosty, którego podstawą jest romb o kątach 60° i 120°'
        feedback: 'Romb o takich kątach nie jest wielokątem foremnym – ma różne kąty.'
      - text: 'Prostopadłościan o wymiarach 4 cm × 5 cm × 10 cm'
        feedback: 'Prostokąt 4 cm × 5 cm nie ma wszystkich boków równych, więc nie jest wielokątem foremnym.'
      - text: 'Graniastosłup prosty, którego podstawą jest trójkąt prostokątny równoramienny'
        feedback: 'Taki trójkąt nie jest równoboczny – ma dwa różne rodzaje boków i kątów.'
    explanation: 'Graniastosłup prawidłowy musi być prosty i mieć w podstawie wielokąt foremny – tutaj jest nim trójkąt równoboczny.'
  - question: 'Ile ścian, krawędzi i wierzchołków ma graniastosłup prawidłowy pięciokątny?'
    options:
      - text: '7 ścian, 15 krawędzi, 10 wierzchołków'
        correct: true
      - text: '6 ścian, 10 krawędzi, 6 wierzchołków'
        feedback: 'To są liczby dla ostrosłupa pięciokątnego, a nie graniastosłupa!'
      - text: '7 ścian, 10 krawędzi, 15 wierzchołków'
        feedback: 'Liczba krawędzi i wierzchołków została zamieniona miejscami: krawędzi jest 3n, a wierzchołków 2n.'
      - text: '5 ścian, 15 krawędzi, 10 wierzchołków'
        feedback: 'Graniastosłup ma 5 ścian bocznych oraz 2 podstawy, czyli razem 7 ścian.'
    explanation: 'Dla podstawy pięciokątnej (n = 5): ścian jest n + 2 = 7, krawędzi 3n = 15, a wierzchołków 2n = 10.'
  - question: 'Krawędź sześcianu ma długość 6 cm. Jaką długość ma przekątna tego sześcianu?'
    options:
      - text: '$6\sqrt{3}\ \text{cm}$'
        correct: true
      - text: '$6\sqrt{2}\ \text{cm}$'
        feedback: 'To długość przekątnej jednej ściany sześcianu, a nie przekątnej całej bryły.'
      - text: '$18\ \text{cm}$'
        feedback: 'Przekątna sześcianu to $a\sqrt{3}$, a nie $3a$.'
      - text: '$12\ \text{cm}$'
        feedback: 'Sprawdź wzór: $d = \sqrt{6^2 + 6^2 + 6^2}$, czyli $\sqrt{108} = 6\sqrt{3}\ \text{cm}$.'
    explanation: 'Przekątna sześcianu o krawędzi $a$ ma długość $a\sqrt{3}$, więc dla $a = 6\ \text{cm}$ otrzymujemy $6\sqrt{3}\ \text{cm}$.'
  - question: 'Podstawą graniastosłupa prawidłowego czworokątnego jest kwadrat o boku 5 cm, a wysokość bryły wynosi 10 cm. Jaką długość ma przekątna bryły?'
    options:
      - text: '$5\sqrt{6}\ \text{cm}$'
        correct: true
      - text: '$5\sqrt{5}\ \text{cm}$'
        feedback: 'To przekątna ściany bocznej ($\sqrt{5^2 + 10^2} = 5\sqrt{5}\ \text{cm}$), a nie przekątna całej bryły.'
      - text: '$15\ \text{cm}$'
        feedback: 'W twierdzeniu Pitagorasa dodajemy kwadraty boków, a nie same boki.'
      - text: '$10\sqrt{2}\ \text{cm}$'
        feedback: 'Policz jeszcze raz: $d_p = 5\sqrt{2}$, więc $D^2 = 50 + 100 = 150$.'
    explanation: |
      Przekątna kwadratowej podstawy ma długość:

      $$
      d_p = 5\sqrt{2}\ \text{cm}
      $$

      Z twierdzenia Pitagorasa dla pionowego trójkąta w środku bryły:

      $$
      D^2 = (5\sqrt{2})^2 + 10^2
      $$

      $$
      D^2 = 50 + 100 = 150
      $$

      Wyciągamy pierwiastek i wyłączamy czynnik przed znak pierwiastka:

      $$
      D = \sqrt{150} = \sqrt{25 \cdot 6}
      $$

      $$
      D = 5\sqrt{6}\ \text{cm}
      $$
  - question: 'Najdłuższa przekątna graniastosłupa prawidłowego sześciokątnego o krawędzi podstawy 4 cm i wysokości 6 cm ma długość:'
    options:
      - text: '$10\ \text{cm}$'
        correct: true
      - text: '$2\sqrt{13}\ \text{cm}$'
        feedback: 'To przekątna ściany bocznej ($\sqrt{4^2 + 6^2} = 2\sqrt{13}\ \text{cm}$), a nie bryły!'
      - text: '$14\ \text{cm}$'
        feedback: 'Nie dodajemy po prostu $2a + H$, tylko korzystamy z twierdzenia Pitagorasa.'
      - text: '$2\sqrt{21}\ \text{cm}$'
        feedback: 'To długość krótszej przekątnej bryły (nad przekątną podstawy $4\sqrt{3}$), a pytanie dotyczy najdłuższej.'
    explanation: |
      Najdłuższa przekątna sześciokąta foremnego ma długość:

      $$
      d_{\text{dł}} = 2a = 8\ \text{cm}
      $$

      Z twierdzenia Pitagorasa obliczamy przekątną bryły:

      $$
      D = \sqrt{8^2 + 6^2} = \sqrt{64 + 36}
      $$

      $$
      D = \sqrt{100} = 10\ \text{cm}
      $$
```

## Podsumowanie

- **Graniastosłup prosty** ma dwie przystające, równoległe podstawy (dowolne wielokąty) oraz ściany boczne będące prostokątami prostopadłymi do podstaw.
- **Graniastosłup prawidłowy** to graniastosłup prosty z **wielokątem foremnym** w podstawie (trójkątem równobocznym, kwadratem albo sześciokątem foremnym).
- W graniastosłupie odróżniamy **przekątną podstawy ($d_p$)**, **przekątną ściany bocznej ($d_b$)** oraz **przekątną bryły ($D$)**, która biegnie przez wnętrze i tworzy trójkąt prostokątny z $d_p$ oraz wysokością $H$.
- Przekątna sześcianu o krawędzi $a$ wynosi **$d = a\sqrt{3}$**, a przekątna prostopadłościanu o krawędziach $a, b, c$ wynosi **$D = \sqrt{a^2 + b^2 + c^2}$**.
- Graniastosłup trójkątny nie ma przekątnych bryły, natomiast graniastosłup prawidłowy sześciokątny ma aż dwie ich długości – krótszą (nad $a\sqrt{3}$) i dłuższą (nad $2a$).
