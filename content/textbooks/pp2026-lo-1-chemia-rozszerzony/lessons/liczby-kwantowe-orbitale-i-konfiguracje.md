---
title: "Liczby kwantowe, orbitale s i p oraz reguły zapełniania podpowłok"
requirements: ["II.1", "II.2"]
minutes: 50
status: recenzja
goals:
  - zinterpretujesz sens fizyczny czterech liczb kwantowych $n$, $l$, $m$ i $m_s$ oraz sprawdzisz, które zestawy są dozwolone,
  - wyznaczysz pojemność powłok i podpowłok oraz opiszesz kształty i orientację przestrzenną orbitali $s$ i $p$,
  - zastosujesz regułę minimum energii ($n + l$), zakaz Pauliego i regułę Hunda do rozmieszczania elektronów w schematach klatkowych,
  - odróżnisz konfigurację stanu podstawowego atomu od stanu wzbudzonego oraz zapisu sprzecznego z zakazem Pauliego.
keywords: [liczby kwantowe, powłoka, podpowłoka, orbital atomowy, stan orbitalny, spin elektronu, zakaz Pauliego, reguła Hunda, stan wzbudzony]
---

## Dlaczego elektron nie ma wyznaczonego toru?

Model powłokowy Bohra świetnie wyjaśnił widmo najprostszego atomu – wodoru – ale zawiódł już dla helu i wszystkich atomów wieloelektronowych. W 1926 roku Erwin Schrödinger sformułował równanie falowe, które zapoczątkowało **kwantowo-mechaniczny (falowy) model atomu**. Zamiast orbit przypominających tory planet pojawiło się pojęcie prawdopodobieństwa: elektron zachowuje się jednocześnie jak cząstka i jak fala stojąca (dualizm korpuskularno-falowy), a zgodnie z zasadą nieoznaczoności Heisenberga nie da się jednocześnie dokładnie wyznaczyć jego położenia i pędu.

```recap
title: 'Zanim zaczniesz – przypomnij sobie podstawy'
prompt: 'Jeśli chcesz odświeżyć historię modeli atomu i zapis powłokowy K, L, M z poziomu podstawowego, wybierz odpowiednią kartę.'
tabs:
  - label: 'Pięć modeli atomu'
    text: 'Model atomu ewoluował od niepodzielnej kuli Daltona przez jądro Rutherforda i powłoki Bohra aż po chmurę prawdopodobieństwa modelu kwantowego.'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/ewolucja-modeli-atomu
    linkLabel: 'Wróć do lekcji o ewolucji modeli atomu'
  - label: 'Powłoki K, L, M'
    text: 'Liczba powłok elektronowych odpowiada numerowi okresu, a na powłoce $n$ mieści się najwyżej $2n^2$ elektronów ($K$: $2$, $L$: $8$, $M$: $18$).'
    link: /lekcja/pp2026-lo-1-chemia-podstawowy/sklad-powietrza-i-konfiguracje
    linkLabel: 'Wróć do powłok elektronowych pierwiastków powietrza'
  - label: 'Powłoki a grupy układu okresowego'
    text: 'Podobieństwo właściwości chemicznych pierwiastków w grupie wynika ze zbliżonej liczby elektronów walencyjnych.'
    link: /lekcja/pp2025-sp-7-chemia/powloki-elektronowe-i-grupy
    linkLabel: 'Przypomnij powłoki i grupy układu okresowego'
```

---

## Cztery liczby kwantowe – adres każdego elektronu

Rozwiązania równania Schrödingera istnieją tylko dla ściśle określonych, dyskretnych (skwantowanych) wartości parametrów zwanych **liczbami kwantowymi**. Pierwsze trzy liczby ($n$, $l$, $m$) jednoznacznie wyznaczają **stan orbitalny** (czyli konkretny orbital atomowy w przestrzeni), a czwarta ($m_s$) opisuje wewnętrzny moment pędu elektronu zwany **spinem**.

```callout
kind: definicja
title: 'Orbital atomowy (stan orbitalny)'
text: |
  **Orbital atomowy** to obszar przestrzeni wokół jądra atomowego, w którym prawdopodobieństwo znalezienia elektronu o określonej energii jest największe (zazwyczaj przyjmuje się granicę $90\%$). Każdy stan orbitalny jest jednoznacznie opisany trójką liczb kwantowych $(n, l, m)$.
```

| Liczba kwantowa | Symbol | Dozwolone wartości | Sens fizyczny i oznaczenia |
|---|---|---|---|
| **Główna** | $n$ | $1, 2, 3, 4, \dots$ | Określa **powłokę** ($1=K$, $2=L$, $3=M$, $4=N$, $5=O$, $6=P$, $7=Q$), główny poziom energii elektronu oraz rozmiary orbitalu (im większe $n$, tym większy orbital i wyższa energia). |
| **Poboczna (orbitalna)** | $l$ | $0, 1, 2, \dots, n - 1$ | Określa **podpowłokę** oraz **kształt orbitalu**: $l = 0 \to s$, $l = 1 \to p$, $l = 2 \to d$, $l = 3 \to f$. W atomach wieloelektronowych współdecyduje o energii podpowłoki. |
| **Magnetyczna** | $m$ (lub $m_l$) | $-l, \dots, 0, \dots, +l$ | Określa **orientację przestrzenną orbitalu** względem zewnętrznego pola magnetycznego. Dla danego $l$ istnieje $2l + 1$ wartości $m$, czyli $2l + 1$ orbitali w podpowłoce. |
| **Magnetyczna spinowa** | $m_s$ (lub $s$) | $+\frac{1}{2}$ lub $-\frac{1}{2}$ | Określa dwa możliwe zwroty **spinu elektronu** (zapisywane w schematach klatkowych jako strzałki $\uparrow$ oraz $\downarrow$). |

Z dozwolonych zakresów liczb kwantowych wynikają wprost wzory na pojemność podpowłok i powłok:

$$
\text{liczba orbitali w podpowłoce} = 2l + 1, \qquad \text{maks. liczba elektronów w podpowłoce} = 2(2l + 1)
$$

$$
\text{liczba podpowłok na powłoce } n = n, \qquad \text{liczba orbitali na powłoce } n = n^2, \qquad \text{maks. liczba elektronów na powłoce } n = 2n^2
$$

| Powłoka ($n$) | Wartości $l$ | Podpowłoki | Wartości $m$ | Liczba orbitali w podpowłoce | Maks. elektronów w podpowłoce | Łącznie orbitali ($n^2$) | Łącznie elektronów ($2n^2$) |
|---|---|---|---|---|---|---|---|
| $K$ ($n = 1$) | $0$ | $1s$ | $0$ | $1$ | $2$ | $1$ | $2$ |
| $L$ ($n = 2$) | $0, 1$ | $2s$, $2p$ | $0$; $\{-1, 0, +1\}$ | $1$; $3$ | $2$; $6$ | $4$ | $8$ |
| $M$ ($n = 3$) | $0, 1, 2$ | $3s$, $3p$, $3d$ | $0$; $\{-1, 0, +1\}$; $\{-2, -1, 0, +1, +2\}$ | $1$; $3$; $5$ | $2$; $6$; $10$ | $9$ | $18$ |
| $N$ ($n = 4$) | $0, 1, 2, 3$ | $4s$, $4p$, $4d$, $4f$ | jak wyżej oraz $\{-3,\dots,+3\}$ | $1$; $3$; $5$; $7$ | $2$; $6$; $10$; $14$ | $16$ | $32$ |

```callout
kind: uwaga
title: 'Najczęstsza pułapka z liczbami kwantowymi'
text: |
  Sprawdzając poprawność zestawu $(n, l, m, m_s)$, pamiętaj o **trzech ostrych ograniczeniach**:
  1. $l$ musi być **ostro mniejsze** od $n$ ($l \le n - 1$) – dlatego nie istnieją podpowłoki $1p$, $2d$ ani $3f$!
  2. Wartość bezwzględna $|m|$ nie może przekraczać $l$ ($|m| \le l$) – np. dla orbitalu $s$ ($l = 0$) jedyną możliwą wartością jest $m = 0$.
  3. $m_s$ przyjmuje wyłącznie wartości $+\frac{1}{2}$ lub $-\frac{1}{2}$ (nigdy $0$ ani $+1$).
```

---

## Kształty i orientacja przestrzenna orbitali s i p

Obejrzyj orbitale w przestrzeni – model można obracać.

```scene
model: chemia/hybrydyzacja-i-vsepr-3d
title: 'Kształty orbitali w przestrzeni'
caption: 'Model przestrzenny – obracaj go. Płaty pokazują obszar, w którym elektron przebywa najczęściej; rozmiary są umowne. Przyciski wyróżniają jeden z trzech orbitali p.'
height: 460
params: { tryb: orbitale, orbital: s, n: 1, os: '', wezel: false }
controls:
  - id: orbital
    label: Typ orbitalu
    type: choice
    value: s
    options: [{ value: s, label: 's (l = 0)' }, { value: p, label: 'p (l = 1)' }]
  - { id: n, label: Główna liczba kwantowa n, type: slider, min: 1, max: 4, step: 1, value: 1 }
  - id: os
    label: Wyróżnij orbital p
    type: choice
    value: ''
    options: [{ value: '', label: wszystkie }, { value: x, label: 'px' }, { value: y, label: 'py' }, { value: z, label: 'pz' }]
steps:
  - title: 'Orbital 1s: kula'
    text: 'Orbital $s$ jest kulisty: elektron może być z każdej strony jądra z tym samym prawdopodobieństwem. Dla $l = 0$ jest tylko $m = 0$, więc w każdej powłoce jest jeden orbital $s$.'
    state: { orbital: s, n: 1, os: '' }
  - title: 'Większe n – większa kula'
    text: 'Orbital $3s$ ma ten sam kształt, ale jest większy: elektron przebywa średnio dalej od jądra. Przesuń suwak $n$ i porównaj $1s < 2s < 3s < 4s$.'
    state: { orbital: s, n: 3, os: '' }
  - title: 'Trzy orbitale p'
    text: 'Od powłoki $L$ ($n = 2$) dochodzą trzy orbitale $p$ – po jednym na każdą wartość $m = -1, 0, +1$. Każdy ma dwa płaty po obu stronach jądra, wzdłuż osi $x$, $y$ albo $z$; osie są do siebie prostopadłe.'
    state: { orbital: p, n: 2, os: '' }
  - title: 'Płaszczyzna węzłowa'
    text: 'Orbital $p_z$ ma płaty nad i pod płaszczyzną $xy$. W tej płaszczyźnie, przechodzącej przez jądro, gęstość prawdopodobieństwa wynosi zero – to płaszczyzna węzłowa.'
    state: { orbital: p, n: 2, os: z, wezel: true }
  - title: 'Twoja kolej'
    text: 'Wyróżniaj po kolei $p_x$, $p_y$ i $p_z$ i obracaj model. Trzy orbitale $p$ różnią się tylko ułożeniem w przestrzeni – w izolowanym atomie mają jednakową energię.'
    state: { orbital: p, n: 2, os: x, wezel: false }
parts:
  - id: orbital-s
    name: Orbital s
    text: 'Kulisty orbital o $l = 0$; jego rozmiar rośnie z $n$.'
  - id: orbital-p
    name: Orbitale p
    text: 'Trzy dwupłatowe orbitale o $l = 1$, ułożone wzdłuż osi $x$, $y$ i $z$.'
  - id: wezel
    name: Płaszczyzna węzłowa
    text: 'Płaszczyzna przez jądro, na której gęstość prawdopodobieństwa orbitalu $p$ wynosi zero.'
  - id: jadro
    name: Jądro
    text: 'Środek wszystkich orbitali atomu.'
  - id: osie
    name: Osie x, y, z
    text: 'Układ współrzędnych, względem którego opisujemy orientację orbitali.'
```

Wartość pobocznej liczby kwantowej $l$ przekłada się bezpośrednio na geometrię chmury elektronowej:

- **Orbitale typu $s$ ($l = 0$, $m = 0$)**: mają **symetrię sferyczną (kształt kuli)** z jądrem w środku. Ponieważ dla $l = 0$ istnieje tylko jedna wartość $m = 0$, w każdej powłoce jest dokładnie **jeden** orbital $s$. Wraz ze wzrostem $n$ rośnie promień kuli ($1s < 2s < 3s < 4s$), a elektron spędza więcej czasu dalej od jądra.
- **Orbitale typu $p$ ($l = 1$, $m \in \{-1, 0, +1\}$)**: pojawiają się począwszy od drugiej powłoki ($n \ge 2$). Mają kształt **dwupłatowy (przypominający ósemkę lub dwa balony zetknięte końcami w jądrze)**, z płaszczyzną węzłową przechodzącą przez jądro, na której gęstość prawdopodobieństwa wynosi zero. Trzy orbitale jednej podpowłoki ($p_x$, $p_y$, $p_z$) są skierowane wzdłuż trzech wzajemnie prostopadłych osi układu współrzędnych $x$, $y$, $z$ i w izolowanym atomie mają **jednakową energię** (mówimy, że są **zdegenerowane**).
- **Orbitale typu $d$ ($l = 2$) i $f$ ($l = 3$)**: pojawiają się odpowiednio od powłoki $M$ ($n \ge 3$; pięć orbitali $d$, głównie czteropłatowych) oraz od powłoki $N$ ($n \ge 4$; siedem orbitali $f$ o jeszcze bardziej złożonych kształtach wielopłatowych).

```derivation
title: 'Przykład 1 – Wyznaczanie pojemności powłoki N i podpowłoki 3d'
intro: 'Oblicz liczbę podpowłok, orbitali i maksymalną liczbę elektronów dla powłoki $N$ ($n = 4$) oraz sprawdź te same wielkości dla podpowłoki $3d$.'
parts:
  - label: 'a) Powłoka N (n = 4)'
    task: 'n = 4 \implies \text{liczba podpowłok, orbitali i maks. liczba elektronów}'
    idea: 'Z definicji pobocznej liczby kwantowej $l \in \{0, 1, \dots, n-1\}$, a następnie zastosuj wzory $n^2$ oraz $2n^2$.'
    steps:
      - eq: 'l \in \{0,\ 1,\ 2,\ 3\} \implies \text{podpowłoki: } 4s,\ 4p,\ 4d,\ 4f'
        op: 'Wypisujemy dozwolone wartości $l$ od $0$ do $n - 1 = 3$'
      - eq: '\text{liczba orbitali} = 1 + 3 + 5 + 7 = 16 = 4^2'
        op: 'Sumujemy orbitale $(2l + 1)$ z czterech podpowłok'
        why: 'Dla $s$: $2\cdot 0 + 1 = 1$, dla $p$: $3$, dla $d$: $5$, dla $f$: $7$. Suma daje dokładnie $n^2$.'
      - eq: '\text{maks. liczba elektronów} = 2 \cdot 16 = 32 = 2 \cdot 4^2'
        op: 'Mnożymy liczbę orbitali przez $2$ (dwa przeciwne spiny na orbital)'
    final: '\text{Powłoka } N:\ 4\ \text{podpowłoki},\ 16\ \text{orbitali},\ 32\ \text{elektrony}'
  - label: 'b) Podpowłoka 3d'
    task: '3d \implies n,\ l,\ m,\ \text{liczba orbitali i elektronów}'
    idea: 'Cyfra przed literą podaje $n$, a litera $d$ oznacza $l = 2$.'
    steps:
      - eq: 'n = 3, \quad l = 2'
        op: 'Odczytujemy główną i poboczną liczbę kwantową'
      - eq: 'm \in \{-2,\ -1,\ 0,\ +1,\ +2\} \implies 2l + 1 = 5\ \text{orbitali}'
        op: 'Wyznaczamy wszystkie całkowite wartości $m$ od $-l$ do $+l$'
      - eq: '\text{maks. liczba elektronów} = 2(2l + 1) = 2 \cdot 5 = 10'
        op: 'Na każdym z pięciu orbitali mieszczą się najwyżej $2$ elektrony'
    final: '\text{Podpowłoka } 3d:\ 5\ \text{orbitali},\ \text{maks. } 10\ \text{elektronów}'
```

---

## Trzy reguły zapełniania orbitali w atomach wieloelektronowych

Zanim nazwiemy reguły, zobacz je w działaniu – na schemacie klatkowym, w którym podpowłoki stoją w kolejności energii.

```scene
model: chemia/orbitale-i-klatki-hunda
title: 'Klatki orbitali: adres elektronu i kolejność zapełniania'
caption: 'Wiersze to podpowłoki ułożone od najniższej energii (odstępy są umowne), klatki to orbitale, strzałki to elektrony: ↑ ma mₛ = +½, ↓ ma mₛ = −½. Klatki podpowłoki zapełniamy umownie od lewej (m = −l). Kliknij klatkę, aby odczytać liczby kwantowe jej elektronu (drugi klik – drugi elektron pary), albo pole małego układu okresowego, aby wybrać pierwiastek.'
height: 460
params: { z: 8, nl: false }
controls:
  - { id: z, label: Liczba atomowa Z, type: slider, min: 1, max: 38, step: 1, value: 8 }
  - { id: nl, label: Suma n + l przy podpowłokach, type: toggle, value: false }
steps:
  - title: 'Adres ostatniego elektronu tlenu'
    text: 'Tlen ma $8$ elektronów. Wiersz $2p$ to podpowłoka o $n = 2$ i $l = 1$, każda z trzech klatek to jeden orbital (inna wartość $m$), a strzałka to elektron o określonym spinie. Panel po prawej podaje cztery liczby kwantowe ostatniego elektronu: $n = 2$, $l = 1$, $m = -1$, $m_s = -\tfrac{1}{2}$.'
    state: { z: 8, nl: false, wybrany: 0 }
  - title: 'Zakaz Pauliego: najwyżej dwa w klatce'
    text: 'W helu oba elektrony siedzą w jednej klatce $1s$. Mają te same $n$, $l$ i $m$, więc muszą różnić się spinem: jedna strzałka w górę, druga w dół. Trzeciego elektronu ta klatka już nie przyjmie – lit zaczyna zapełniać $2s$.'
    state: { z: 2, nl: false, wybrany: 0 }
    focus: klatki
  - title: 'Reguła Hunda: najpierw osobne klatki'
    text: 'Patrz, jak zapełnia się tlen (przycisk pod panelem powtarza animację). W podpowłoce $2p$ trzy pierwsze elektrony wchodzą do trzech osobnych klatek ze spinem w tę samą stronę. Czwarty dopiero tworzy parę – tlen ma $2$ elektrony niesparowane.'
    state: { z: 8, nl: false, graj: true }
    focus: klatki
  - title: 'Reguła n + l: 4s przed 3d'
    text: 'Wiersze stoją w kolejności energii z reguły $n + l$. Podpowłoka $4s$ ($4 + 0 = 4$) leży niżej niż $3d$ ($3 + 2 = 5$), dlatego $19.$ elektron potasu trafia na $4s$, a klatki $3d$ zostają puste.'
    state: { z: 19, nl: true }
    focus: klatki
  - title: 'Przy równej sumie decyduje n'
    text: 'Podpowłoki $3d$ i $4p$ mają tę samą sumę $n + l = 5$. Niżej stoi ta o mniejszym $n$, czyli $3d$: u skandu ($Z = 21$) pierwszy elektron wchodzi do klatki $3d$, a $4p$ czeka na gal ($Z = 31$).'
    state: { z: 21, nl: true }
    focus: klatki
  - title: 'Twoja kolej'
    text: 'Przesuwaj suwak od $Z = 1$ do $Z = 20$ i obserwuj, kiedy w podpowłokach $p$ zaczynają powstawać pary. Potem ustaw siarkę ($Z = 16$) i klikaj klatki $3p$ – w której są dwa elektrony i czym różnią się ich liczby kwantowe?'
    state: { z: 16, nl: false }
parts:
  - id: klatki
    name: Klatki orbitali
    text: 'Wiersz to podpowłoka ($n$, $l$), klatka to orbital ($n$, $l$, $m$), strzałka to elektron ze spinem $m_s = \pm\tfrac{1}{2}$. W jednej klatce mieszczą się najwyżej dwa elektrony o przeciwnych spinach.'
  - id: liczby-kwantowe
    name: Liczby kwantowe wybranego elektronu
    text: 'Cztery liczby $(n, l, m, m_s)$ – każdy elektron w atomie ma inny zestaw.'
  - id: konfiguracja
    name: Zapis konfiguracji
    text: 'Zapis pełny w kolejności zapełniania i zapis skrócony z rdzeniem gazu szlachetnego – oba liczone z klatek.'
  - id: uklad-mini
    name: Mały układ okresowy
    text: 'Pierwiastki do $Z = 38$ w kolorach bloków $s$, $p$ i $d$. Kliknięcie pola wybiera pierwiastek.'
```

W atomie wodoru energia elektronu zależy wyłącznie od głównej liczby kwantowej $n$ (więc np. $3s$, $3p$ i $3d$ mają tam tę samą energię). W atomach wieloelektronowych elektrony wzajemnie się odpychają i częściowo ekranują ładunek jądra, wskutek czego energia podpowłok w obrębie jednej powłoki rośnie w kolejności $ns < np < nd < nf$. Rozmieszczenie elektronów w **stanie podstawowym** (o najniższej całkowitej energii) rządzą trzy żelazne zasady:

1. **Reguła minimum energii (zasada rozbudowy, reguła Madelunga $n + l$)**: elektrony obsadzają najpierw podpowłoki o najniższej energii, czyli o mniejszej sumie $n + l$. Jeśli dwie podpowłoki mają taką samą sumę $n + l$, niższą energię ma ta o **mniejszej głównej liczbie kwantowej $n$**.
   - Porównajmy $4s$ i $3d$: dla $4s$ mamy $n + l = 4 + 0 = 4$, a dla $3d$ mamy $n + l = 3 + 2 = 5$. Ponieważ $4 < 5$, podpowłoka $4s$ zapełnia się **przed** $3d$!
   - Porównajmy $3d$ i $4p$: dla $3d$ mamy $3 + 2 = 5$, dla $4p$ mamy $4 + 1 = 5$. Sumy są równe, więc decyduje mniejsze $n$: $3 < 4$, zatem $3d$ zapełnia się **przed** $4p$!

$$
1s < 2s < 2p < 3s < 3p < 4s < 3d < 4p < 5s < 4d < 5p < 6s
$$

2. **Zakaz Pauliego**: w jednym atomie **nie mogą istnieć dwa elektrony opisane identycznym zestawem czterech liczb kwantowych $(n, l, m, m_s)$**. Konsekwencja: w jednym stanie orbitalnym (jednej klatce schematu klatkowego, czyli dla ustalonych $n, l, m$) mogą przebywać co najwyżej **dwa elektrony**, i muszą one mieć **przeciwne spiny** ($m_s = +\frac{1}{2}$ oraz $m_s = -\frac{1}{2}$, co zapisujemy jako parę sparowaną $\uparrow\downarrow$).

3. **Reguła Hunda**: w obrębie jednej podpowłoki (orbitali o równej energii, np. trzech orbitali $2p$ czy pięciu orbitali $3d$) elektrony zajmują najpierw **osobne orbitale** z **równoległymi spinami** (tzw. niesparowane, maksymalna suma spinów), a dopiero po połowicznym zapełnieniu wszystkich orbitali podpowłoki zaczynają tworzyć pary elektronowe o przeciwnych spinach.

```steps
title: 'Algorytm zapełniania klatek: atom tlenu (Z = 8) i fosforu (Z = 15)'
steps:
  - title: 'Krok 1 – Ustal liczbę elektronów i kolejność podpowłok'
    text: 'Obojętny atom tlenu ($Z = 8$) ma $8$ elektronów. Zgodnie z regułą $n + l$ używamy kolejno podpowłok: $1s$ ($n+l=1$), $2s$ ($2$), $2p$ ($3$).'
  - title: 'Krok 2 – Wypełnij podpowłoki wewnętrzne zgodnie z zakazem Pauliego'
    text: 'Na $1s$ umieszczamy $2$ elektrony o przeciwnych spinach: $1s^2\ [\uparrow\downarrow]$. Na $2s$ kolejne $2$ elektrony: $2s^2\ [\uparrow\downarrow]$. Zostały $4$ elektrony do rozdzielenia na trzy orbitale $2p$.'
  - title: 'Krok 3 – Zastosuj regułę Hunda w podpowłoce 2p'
    text: 'Pierwsze trzy elektrony wchodzą do **trzech osobnych klatek** $2p$ z równoległymi spinami: $[\uparrow][\uparrow][\uparrow]$. Dopiero czwarty elektron paruje się w jednej z klatek z przeciwnym spinem: $2p^4\ [\uparrow\downarrow][\uparrow][\uparrow]$. Atom tlenu ma więc **$2$ elektrony niesparowane**.'
  - title: 'Krok 4 – Sprawdź atom fosforu (Z = 15)'
    text: 'Rozmieszczamy $15$ elektronów: $1s^2\,2s^2\,2p^6\,3s^2\,3p^3$. W podpowłoce $3p$ każdy z $3$ elektronów zajmuje osobny orbital z równoległym spinem: $[\uparrow][\uparrow][\uparrow]$. Fosfor w stanie podstawowym ma **$3$ elektrony niesparowane**.'
done: 'Rozumiem wszystkie trzy reguły!'
```

---

## Stan podstawowy, stan wzbudzony i zapis zakazany

Na maturze rozszerzonej bardzo często pojawia się schemat klatkowy podpowłoki walencyjnej z pytaniem, czy opisuje on **stan podstawowy**, **stan wzbudzony**, czy **stan niemożliwy (zakazany)**. Zapamiętaj jasne kryterium rozróżniania:

- **Stan podstawowy**: spełnia **wszystkie trzy** reguły jednocześnie (minimum energii, zakaz Pauliego, regułę Hunda).
- **Stan wzbudzony**: **spełnia zakaz Pauliego**, ale **narusza regułę minimum energii lub regułę Hunda** – elektron pochłonął porcję (kwant) energii i przeszedł na orbital o wyższej energii (np. w węglu $2s^2 2p^2 \to 2s^1 2p^3$) albo sparował się przedwcześnie, zostawiając pusty orbital w tej samej podpowłoce (np. $2p^2$ jako $[\uparrow\downarrow][\ ][\ ]$). Taki stan jest fizycznie możliwy, lecz nietrwały.
- **Zapis zakazany (niemożliwy)**: **narusza zakaz Pauliego** – np. w jednej klatce stoją dwa elektrony o **zgodnych spinach** $[\uparrow\uparrow]$ albo trzy elektrony $[\uparrow\downarrow\uparrow]$. Taki układ w przyrodzie w ogóle nie może istnieć.

```derivation
title: 'Przykład 2 – Ocena zestawów liczb kwantowych oraz analiza zapisów dla węgla (Z = 6)'
intro: 'Sprawdź, które zestawy liczb kwantowych $(n, l, m, m_s)$ mogą opisywać elektron w atomie oraz zaklasyfikuj trzy konfiguracje powłoki walencyjnej atomu węgla.'
parts:
  - label: 'a) Ocena zestawów (n, l, m, ms)'
    task: '\text{I: }(3, 2, -1, +\tfrac{1}{2}),\quad \text{II: }(2, 2, 0, -\tfrac{1}{2}),\quad \text{III: }(4, 1, -2, +\tfrac{1}{2})'
    idea: 'Dla każdego zestawu sprawdź kolejno warunki: $n \ge 1$, $0 \le l \le n - 1$, $-l \le m \le +l$ oraz $m_s = \pm\frac{1}{2}$.'
    steps:
      - eq: '\text{I: } n = 3,\ l = 2 \le 2,\ |m| = 1 \le 2,\ m_s = +\frac{1}{2} \implies \text{DOZWOLONY (orbital } 3d\text{)}'
        op: 'Sprawdzamy zestaw I'
      - eq: '\text{II: } n = 2,\ l = 2 \implies l = n\ (\text{błąd, musi być } l \le 1) \implies \text{NIEDOZWOLONY}'
        op: 'Sprawdzamy zestaw II'
        why: 'Dla powłoki $L$ ($n = 2$) możliwe są tylko $l = 0$ ($2s$) oraz $l = 1$ ($2p$). Podpowłoka $2d$ nie istnieje.'
      - eq: '\text{III: } n = 4,\ l = 1,\ m = -2 \implies |m| = 2 > l = 1 \implies \text{NIEDOZWOLONY}'
        op: 'Sprawdzamy zestaw III'
        why: 'Dla podpowłoki $4p$ ($l = 1$) liczba magnetyczna $m$ może przyjmować wyłącznie wartości $-1, 0, +1$.'
    final: '\text{Dozwolony jest wyłącznie zestaw I}'
  - label: 'b) Klasyfikacja stanów powłoki walencyjnej atomu węgla (Z = 6)'
    task: 'A:\ 2s\ [\uparrow\downarrow]\ 2p\ [\uparrow][\uparrow][\ ],\quad B:\ 2s\ [\uparrow]\ 2p\ [\uparrow][\uparrow][\uparrow],\quad C:\ 2s\ [\uparrow\uparrow]\ 2p\ [\uparrow][\uparrow][\ ]'
    idea: 'Najpierw zawsze szukaj naruszenia zakazu Pauliego (stan zakazany); dopiero potem sprawdź minimum energii i regułę Hunda.'
    steps:
      - eq: 'A:\ 2s^2\ [\uparrow\downarrow]\ 2p^2\ [\uparrow][\uparrow][\ ] \implies \text{stan podstawowy}'
        op: 'Analizujemy zapis A'
        why: 'Zapełniona niższa podpowłoka $2s$, przeciwne spiny w parze, maksymalna liczba niesparowanych elektronów w $2p$.'
      - eq: 'B:\ 2s^1\ [\uparrow]\ 2p^3\ [\uparrow][\uparrow][\uparrow] \implies \text{stan wzbudzony}'
        op: 'Analizujemy zapis B'
        why: 'Zakaz Pauliego jest spełniony, ale jeden elektron przeniesiono z $2s$ na wyższą energetycznie podpowłokę $2p$ (to stan odpowiadający czterowartościowości węgla).'
      - eq: 'C:\ 2s^2\ [\uparrow\uparrow]\ 2p^2\ [\uparrow][\uparrow][\ ] \implies \text{zapis zakazany}'
        op: 'Analizujemy zapis C'
        why: 'W klatce $2s$ oba elektrony mają jednakowy zestaw $(2, 0, 0, +\frac{1}{2})$, co łamie zakaz Pauliego.'
    final: 'A\text{ – podstawowy},\quad B\text{ – wzbudzony},\quad C\text{ – zakazany}'
```

```derivation
title: 'Przykład 3 – Liczby kwantowe ostatniego elektronu i liczenie elektronów o zadanym m'
intro: 'Dla atomu siarki ($Z = 16$) w stanie podstawowym wyznacz zbiór możliwych liczb kwantowych elektronu dodanego jako ostatni oraz policz, ile elektronów w całym atomie ma liczbę kwantową $l = 1$ oraz ile ma $m = 0$.'
steps:
  - label: 'Konfiguracja podpowłokowa siarki'
    eq: '_{16}\text{S}:\ 1s^2\,2s^2\,2p^6\,3s^2\,3p^4'
    op: 'Rozmieszczamy $16$ elektronów zgodnie z regułą $n + l$'
  - label: 'Podpowłoka walencyjna 3p⁴'
    eq: '3p^4:\ [\uparrow\downarrow]\ [\uparrow]\ [\uparrow] \implies n = 3,\ l = 1'
    op: 'Zapisujemy schemat klatkowy ostatniej zapełnianej podpowłoki'
    why: 'Czwarty elektron w $3p$ paruje się w jednym z trzech orbitali ($m \in \{-1, 0, +1\}$) ze spinem przeciwnym do trzech pierwszych elektronów.'
  - label: 'Elektrony o pobocznej liczbie kwantowej l = 1 (wszystkie podpowłoki p)'
    eq: 'N(l = 1) = N(2p) + N(3p) = 6 + 4 = 10\ \text{elektronów}'
    op: 'Sumujemy elektrony w podpowłokach $2p$ i $3p$'
  - label: 'Elektrony o magnetycznej liczbie kwantowej m = 0'
    eq: 'N(m = 0) = 2\ (1s) + 2\ (2s) + 2\ (2p,\ m=0) + 2\ (3s) + (1\ \text{lub}\ 2\ \text{z } 3p) = 9\ \text{lub}\ 10'
    op: 'Każda podpowłoka $s$ ma wyłącznie $m = 0$, a każda podpowłoka $p$ ma jeden orbital o $m = 0$'
    why: 'Ponieważ trzy orbitale $3p$ są energetycznie równocenne, para elektronowa w $3p^4$ może przypaść na orbital o $m = -1$, $m = 0$ albo $m = +1$. Stąd w $3p^4$ na orbitalu $m = 0$ znajduje się $1$ albo $2$ elektrony.'
result: 'W atomie siarki znajduje się dokładnie $10$ elektronów typu $p$ ($l = 1$) oraz $2$ elektrony niesparowane, a ostatni elektron ma $n = 3$, $l = 1$, $m \in \{-1, 0, +1\}$ i $m_s = -\frac{1}{2}$ (przy konwencji zapełniania najpierw $+\frac{1}{2}$).'
```

---

## Ćwiczenia samodzielne

```reveal
title: 'Ćwiczenie 1 – Poprawność zestawów liczb kwantowych'
prompt: 'Oceń, które z poniższych zestawów liczb kwantowych $(n, l, m, m_s)$ są poprawne, a w błędnych wskaż dokładnie warunek, który został naruszony: a) $(4, 3, -3, -\frac{1}{2})$, b) $(3, 1, +2, +\frac{1}{2})$, c) $(2, 0, 0, 0)$.'
hint: 'Sprawdź kolejno: $l < n$, $|m| \le l$ oraz $m_s \in \{+\frac{1}{2}, -\frac{1}{2}\}$.'
parts:
  - label: 'a) (4, 3, -3, -1/2)'
    task: 'n = 4,\ l = 3,\ m = -3,\ m_s = -\frac{1}{2}'
    steps:
      - eq: '0 \le l = 3 \le 4 - 1 = 3 \quad \text{oraz} \quad -3 \le m = -3 \le +3'
        op: 'Wszystkie nierówności i wartość spinu są spełnione'
    final: '\text{Zestaw POPRAWNY (elektron na orbitalu } 4f\text{)}'
  - label: 'b) (3, 1, +2, +1/2)'
    task: 'n = 3,\ l = 1,\ m = +2,\ m_s = +\frac{1}{2}'
    steps:
      - eq: 'l = 1 \implies m \in \{-1,\ 0,\ +1\},\ \text{a podano } m = +2'
        op: 'Naruszenie warunku $|m| \le l$'
    final: '\text{Zestaw BŁĘDNY (za duże } m\text{ dla podpowłoki } 3p\text{)}'
  - label: 'c) (2, 0, 0, 0)'
    task: 'n = 2,\ l = 0,\ m = 0,\ m_s = 0'
    steps:
      - eq: 'm_s \in \left\{+\frac{1}{2},\ -\frac{1}{2}\right\},\ \text{a podano } m_s = 0'
        op: 'Naruszenie dozwolonych wartości spinowej liczby kwantowej'
    final: '\text{Zestaw BŁĘDNY (spin elektronu nie może wynosić } 0\text{)}'
```

```reveal
title: 'Ćwiczenie 2 – Zliczanie elektronów w atomie fosforu (Z = 15)'
prompt: 'Dla atomu fosforu ($Z = 15$) w stanie podstawowym wyznacz: a) liczbę elektronów o $n = 3$, b) liczbę elektronów typu $s$ ($l = 0$), c) liczbę elektronów o $m = 0$, d) liczbę elektronów niesparowanych.'
hint: 'Zapisz pełną konfigurację $1s^2\,2s^2\,2p^6\,3s^2\,3p^3$ i pamiętaj o regule Hunda dla $3p^3$.'
idea: 'W podpowłoce $3p^3$ na każdym z trzech orbitali ($m = -1, 0, +1$) znajduje się dokładnie po jednym elektronie – nie ma więc żadnej niejednoznaczności!'
parts:
  - label: 'a) Elektrony o n = 3 (powłoka M)'
    task: 'N(n = 3)\ \text{w } _{15}\text{P}'
    steps:
      - eq: '3s^2\,3p^3 \implies 2 + 3 = 5'
        op: 'Sumujemy elektrony w podpowłokach z $n = 3$'
    final: 'N(n = 3) = 5\ \text{elektronów}'
  - label: 'b) Elektrony o l = 0 (podpowłoki s)'
    task: 'N(l = 0)\ \text{w } _{15}\text{P}'
    steps:
      - eq: '1s^2,\ 2s^2,\ 3s^2 \implies 2 + 2 + 2 = 6'
        op: 'Sumujemy elektrony we wszystkich podpowłokach $s$'
    final: 'N(l = 0) = 6\ \text{elektronów}'
  - label: 'c) Elektrony o m = 0'
    task: 'N(m = 0)\ \text{w } _{15}\text{P}'
    steps:
      - eq: '2\ (1s) + 2\ (2s) + 2\ (2p,\ m=0) + 2\ (3s) + 1\ (3p,\ m=0) = 9'
        op: 'Bierzemy oba elektrony z każdej pełnej $s$ i z $2p_z$ oraz dokładnie $1$ elektron z połowicznie zapełnionej $3p^3$'
    final: 'N(m = 0) = 9\ \text{elektronów}'
  - label: 'd) Elektrony niesparowane'
    task: '3p^3:\ [\uparrow]\ [\uparrow]\ [\uparrow]'
    steps:
      - eq: '3\ \text{elektrony na } 3\ \text{osobnych orbitalach } 3p'
        op: 'Zgodnie z regułą Hunda wszystkie trzy elektrony $3p$ pozostają niesparowane'
    final: '\text{Liczba elektronów niesparowanych} = 3'
```

```reveal
title: 'Ćwiczenie 3 – Stan podstawowy, wzbudzony czy zakazany?'
prompt: 'Zapisano trzy schematy powłoki walencyjnej atomu azotu ($Z = 7$): (1) $2s\ [\uparrow\downarrow]\ 2p\ [\uparrow\downarrow][\uparrow][\ ]$, (2) $2s\ [\uparrow\downarrow]\ 2p\ [\uparrow][\uparrow][\uparrow]$, (3) $2s\ [\uparrow\downarrow]\ 2p\ [\uparrow\uparrow][\uparrow][\ ]$. Przypisz każdemu zapisowi właściwą klasyfikację i uzasadnij.'
hint: 'Pamiętaj, że naruszenie samej reguły Hunda przy zachowaniu zakazu Pauliego daje stan wzbudzony (fizycznie dopuszczalny), a nie zakazany.'
answer: |
  - **(1) Stan wzbudzony**: w pierwszej klatce $2p$ dwa elektrony mają przeciwne spiny (zakaz Pauliego jest zachowany), ale naruszono **regułę Hunda** – para powstała mimo wolnego orbitalu o tej samej energii.
  - **(2) Stan podstawowy**: najniższa energia, zachowany zakaz Pauliego i maksymalna liczba ($3$) niesparowanych elektronów w $2p$ zgodnie z regułą Hunda.
  - **(3) Zapis zakazany (niemożliwy)**: w pierwszej klatce $2p$ umieszczono dwa elektrony o **równoległych spinach** $[\uparrow\uparrow]$, co oznacza cztery identyczne liczby kwantowe i łamie **zakaz Pauliego**.
```

---

## Utrwal pojęcia i kolejność zapełniania

```match
title: 'Dopasuj parametr kwantowy do jego znaczenia lub pojemności'
pairs:
  - left: 'Główna liczba kwantowa $n$'
    right: 'Wyznacza numer powłoki ($K, L, M, \dots$) oraz główny poziom energii'
  - left: 'Poboczna liczba kwantowa $l = 1$'
    right: 'Podpowłoka $p$ (trzy dwupłatowe orbitale, maks. $6$ elektronów)'
  - left: 'Magnetyczna liczba kwantowa $m$'
    right: 'Wyznacza orientację orbitalu w przestrzeni ($2l + 1$ wartości)'
  - left: 'Podpowłoka $d$ ($l = 2$)'
    right: 'Pięć stanów orbitalnych, pojemność maks. $10$ elektronów'
  - left: 'Zakaz Pauliego'
    right: 'W jednym orbitalu najwyżej $2$ elektrony o przeciwnych spinach'
  - left: 'Reguła Hunda'
    right: 'W podpowłoce elektrony najpierw obsadzają osobne orbitale równolegle'
```

```order
title: 'Kolejność zapełniania podpowłok według reguły n + l'
task: 'Ułóż podpowłoki od najniższej do najwyższej energii (zgodnie z kolejnością obsadzania w stanie podstawowym).'
items:
  - '$1s$ ($n + l = 1$)'
  - '$2s$ ($n + l = 2$)'
  - '$2p$ ($n + l = 3$, mniejsze $n$)'
  - '$3s$ ($n + l = 3$, większe $n$)'
  - '$3p$ ($n + l = 4$, mniejsze $n$)'
  - '$4s$ ($n + l = 4$, większe $n$)'
  - '$3d$ ($n + l = 5$, mniejsze $n$)'
  - '$4p$ ($n + l = 5$, większe $n$)'
```

---

## Sprawdź się

```quiz
title: 'Sprawdź się – liczby kwantowe i reguły zapełniania orbitali'
questions:
  - question: 'Ile maksymalnie elektronów może jednocześnie znajdować się na powłoce $M$ ($n = 3$) i ile podpowłok ona zawiera?'
    options:
      - text: '$18$ elektronów i $3$ podpowłoki ($3s, 3p, 3d$)'
        correct: true
      - text: '$8$ elektronów i $2$ podpowłoki ($3s, 3p$)'
        feedback: 'Osiem elektronów mieści się na powłoce $L$ ($n = 2$), a na powłoce $M$ dochodzi jeszcze podpowłoka $3d$ ($10$ elektronów).'
      - text: '$18$ elektronów i $9$ podpowłok'
        feedback: '$9 = n^2$ to liczba **orbitali** (stanów orbitalnych), a nie podpowłok. Podpowłok jest $n = 3$.'
      - text: '$32$ elektrony i $4$ podpowłoki ($3s, 3p, 3d, 3f$)'
        feedback: 'Dla $n = 3$ maksymalne $l = n - 1 = 2$, więc podpowłoka $3f$ ($l = 3$) nie istnieje.'
    explanation: 'Na powłoce o numerze $n = 3$ istnieje $n = 3$ podpowłoki ($l = 0, 1, 2$), $n^2 = 9$ orbitali i maksymalnie $2n^2 = 18$ elektronów.'
  - question: 'Który z poniższych zestawów liczb kwantowych $(n, l, m, m_s)$ jest **niedozwolony**?'
    options:
      - text: '$(3, 0, 0, -\frac{1}{2})$'
        feedback: 'To poprawny opis elektronu z podpowłoki $3s$.'
      - text: '$(4, 2, -2, +\frac{1}{2})$'
        feedback: 'To poprawny opis elektronu z podpowłoki $4d$ ($l = 2$, więc $m = -2$ jest dozwolone).'
      - text: '$(3, 2, +3, -\frac{1}{2})$'
        correct: true
      - text: '$(2, 1, -1, +\frac{1}{2})$'
        feedback: 'To poprawny opis elektronu z podpowłoki $2p$.'
    explanation: 'Dla $l = 2$ (podpowłoka $3d$) magnetyczna liczba kwantowa $m$ może przyjmować tylko wartości $-2, -1, 0, +1, +2$. Wartość $m = +3$ łamie warunek $|m| \le l$.'
  - question: 'Dlaczego w stanie podstawowym atomu potasu ($Z = 19$) dziewiętnasty elektron trafia na podpowłokę $4s$, a nie na $3d$?'
    options:
      - text: 'Ponieważ podpowłoka $3d$ ma wyższą sumę $n + l = 5$ niż podpowłoka $4s$ ($n + l = 4$), a więc wyższą energię.'
        correct: true
      - text: 'Ponieważ podpowłoka $3d$ może pomieścić tylko $6$ elektronów.'
        feedback: 'Podpowłoka $3d$ ma $5$ orbitali i mieści do $10$ elektronów.'
      - text: 'Ponieważ zakaz Pauliego zabrania obsadzania podpowłoki $3d$ przed $4p$.'
        feedback: 'Zakaz Pauliego dotyczy liczby elektronów w jednym orbitalu, a $3d$ zapełnia się przed $4p$ (obie mają $n + l = 5$, lecz $3 < 4$).'
      - text: 'Ponieważ powłoka $M$ mieści maksymalnie $8$ elektronów.'
        feedback: 'Powłoka $M$ ($n = 3$) mieści maksymalnie $2 \cdot 3^2 = 18$ elektronów, po prostu podpowłoka $3d$ zaczyna się zapełniać dopiero po $4s$.'
    explanation: 'Zgodnie z regułą minimum energii ($n + l$) podpowłoka $4s$ ($4 + 0 = 4$) ma niższą energię niż $3d$ ($3 + 2 = 5$), dlatego jest zapełniana wcześniej.'
  - question: 'Atom tlenu ($Z = 8$) w stanie podstawowym ma konfigurację $1s^2\,2s^2\,2p^4$. Ile elektronów niesparowanych znajduje się w tym atomie oraz która reguła o tym decyduje?'
    options:
      - text: '$0$ elektronów niesparowanych – decyduje zakaz Pauliego.'
        feedback: 'W $2p^4$ są trzy orbitale, więc przy $4$ elektronach niemożliwe jest sparowanie wszystkich bez złamania reguły Hunda.'
      - text: '$2$ elektrony niesparowane – decyduje reguła Hunda.'
        correct: true
      - text: '$4$ elektrony niesparowane – decyduje reguła minimum energii.'
        feedback: 'W podpowłoce $2p$ są tylko trzy orbitale, więc cztery elektrony nie mogą być wszystkie niesparowane (wymagałoby to złamania zakazu Pauliego lub wzbudzenia na $3s$).'
      - text: '$1$ elektron niesparowany – decyduje główna liczba kwantowa.'
        feedback: 'Liczba elektronów jest parzysta ($4$ w $2p$), więc liczba niesparowanych elektronów też musi być parzysta.'
    explanation: 'Trzy pierwsze elektrony w $2p$ obsadzają trzy osobne orbitale ($p_x, p_y, p_z$) z równoległymi spinami, a czwarty tworzy parę w jednym z nich: $[\uparrow\downarrow][\uparrow][\uparrow]$. Zostają dokładnie $2$ elektrony niesparowane.'
  - question: 'Który schemat klatkowy podpowłoki walencyjnej atomu tlenu ($Z = 8$) przedstawia **stan wzbudzony**, ale fizycznie dopuszczalny?'
    options:
      - text: '$2s\ [\uparrow\downarrow]\ 2p\ [\uparrow\downarrow][\uparrow][\uparrow]$'
        feedback: 'To stan podstawowy atomu tlenu, o najniższej energii.'
      - text: '$2s\ [\uparrow\downarrow]\ 2p\ [\uparrow\downarrow][\uparrow\downarrow][\ ]$'
        correct: true
      - text: '$2s\ [\uparrow\downarrow]\ 2p\ [\uparrow\uparrow][\uparrow][\uparrow]$'
        feedback: 'Dwa elektrony ze zgodnymi spinami w jednej klatce $[\uparrow\uparrow]$ łamią zakaz Pauliego – taki stan jest zakazany.'
      - text: '$2s\ [\uparrow\downarrow\uparrow]\ 2p\ [\uparrow][\uparrow][\uparrow]$'
        feedback: 'W jednym orbitalu $2s$ nie mogą przebywać trzy elektrony – naruszenie zakazu Pauliego.'
    explanation: 'Zapis $2s\ [\uparrow\downarrow]\ 2p\ [\uparrow\downarrow][\uparrow\downarrow][\ ]$ nie łamie zakazu Pauliego (każda para ma przeciwne spiny), ale łamie regułę Hunda (wyższa energia odpychania elektronów w jednej klatce), dlatego opisuje możliwy stan wzbudzony.'
```

---

## Podsumowanie

```callout
kind: podsumowanie
title: 'Podsumowanie'
text: |
  - **Cztery liczby kwantowe** $(n, l, m, m_s)$ jednoznacznie opisują stan każdego elektronu: $n \ge 1$ wyznacza powłokę, $l \in \{0, \dots, n-1\}$ podpowłokę i kształt orbitalu ($s, p, d, f$), $m \in \{-l, \dots, +l\}$ orientację orbitalu, a $m_s = \pm\frac{1}{2}$ spin.
  - **Pojemności**: podpowłoka ma $2l + 1$ orbitali i mieści $2(2l + 1)$ elektronów ($s$: $2$, $p$: $6$, $d$: $10$, $f$: $14$), a cała powłoka $n$ ma $n^2$ orbitali i mieści $2n^2$ elektronów.
  - **Kształty**: orbital $s$ jest kulisty (1 na powłokę), a trzy zdegenerowane orbitale $p_x, p_y, p_z$ mają kształt dwupłatowy (ósemkowy) wzdłuż wzajemnie prostopadłych osi.
  - **Trzy reguły stanu podstawowego**: najpierw najniższe $n + l$ (przy równych – mniejsze $n$), w jednej klatce maks. $2$ elektrony o przeciwnych spinach (**zakaz Pauliego**), a w podpowłoce najpierw pojedyncze elektrony o równoległych spinach (**reguła Hunda**).
  - Naruszenie zakazu Pauliego daje **zapis zakazany**; naruszenie reguły $n + l$ lub Hunda przy zachowaniu zakazu Pauliego daje **stan wzbudzony**.
```
