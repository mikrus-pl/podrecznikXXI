---
title: "Rower, pizza i bieżnia: koło i okrąg w praktyce"
requirements: ["kl7-8.XIV.1", "kl7-8.XIV.3"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz matematycznie „paradoks pizzy” – dlaczego przy powiększeniu średnicy k razy pole koła rośnie aż k² razy,'
  - 'obliczysz drogę pokonywaną przez obracające się koło roweru oraz liczbę obrotów na danej trasie,'
  - 'zbudujesz model geometryczny bieżni lekkoatletycznej (dwa odcinki proste i dwa półokręgi) i wyznaczysz jej długość oraz różnicę między torami.'
keywords: [modelowanie geometryczne, pole koła, długość okręgu, skalowanie pola, pizza, rower, bieżnia lekkoatletyczna]
---

## Paradoks z pizzerii: jedna gigant czy dwie średnie?

Wyobraź sobie wieczór ze znajomymi. Otwieracie menu pizzerii i widzicie dwie promocje w dokładnie tej samej cenie **54 zł** (ciasto wszędzie ma taką samą grubość):
- **Opcja A:** jedna pizza gigant o średnicy **$40\ \text{cm}$**,
- **Opcja B:** **dwie** średnie pizze, każda o średnicy **$26\ \text{cm}$**.

Większość osób bez wahania wybiera dwie średnie – przecież $26 + 26 = 52\ \text{cm}$, a to wygląda na znacznie więcej niż $40\ \text{cm}$! Czy intuicja podpowiada dobrze? Sprawdźmy za pomocą pola koła!

## Dlaczego pole rośnie jak kwadrat promienia?

```scene
model: matematyka/rozwiniecie-okregu-i-kola
title: Pizza gigant czy dwie średnie?
caption: 'Obie opcje w tej samej skali. Przełączaj, co porównujesz: sumę średnic, pole (ilość ciasta) albo długość rantu.'
height: 440
params: { tryb: pizza }
controls:
  - id: miara
    label: Porównaj
    type: choice
    options: [{ value: srednice, label: średnice }, { value: pole, label: pole }, { value: rant, label: rant }]
steps:
  - title: Intuicja
    text: 'Dwie średnie pizze to razem $26 + 26 = 52\ \text{cm}$ średnicy – więcej niż $40\ \text{cm}$. Ale czy więcej ciasta?'
    state: { miara: srednice }
  - title: Pole
    text: 'Ilość ciasta mierzy pole: $400\pi \approx 1256\ \text{cm}^2$ kontra $338\pi \approx 1061{,}3\ \text{cm}^2$. Wygrywa jedna duża pizza.'
    state: { miara: pole }
  - title: Rant
    text: 'Za to rantu (obwodu) więcej mają dwie średnie: $52\pi\ \text{cm}$ wobec $40\pi\ \text{cm}$.'
    state: { miara: rant }
  - title: Średnica 2 razy większa
    text: 'Pizza $40\ \text{cm}$ ma średnicę $2$ razy większą niż pizza $20\ \text{cm}$: obwód rośnie $2$ razy, a pole aż $2^2 = 4$ razy.'
    state: { miara: skala, k: 2 }
parts:
  - id: pizza-a
    name: Opcja A
    text: 'Jedna pizza o średnicy $40\ \text{cm}$ (promień $20\ \text{cm}$).'
  - id: pizza-b
    name: Opcja B
    text: 'Dwie pizze o średnicy $26\ \text{cm}$ (promień $13\ \text{cm}$).'
  - id: porownanie
    name: Paski porównania
    text: 'Długość paska odpowiada porównywanej wielkości. Liczba $\pi$ jest w obu opcjach, więc wystarczy porównać $400$ i $338$.'
  - id: wynik
    name: Wniosek
    text: 'Pole zależy od kwadratu promienia, dlatego oko łatwo się myli.'
```

```derivation
title: 'Porównanie pól – pizza gigant kontra dwie średnie'
intro: 'Liczymy dokładnie powierzchnię ciasta w obu promocjach za tę samą cenę $54\ \text{zł}$.'
idea: 'Ilość ciasta mierzy pole koła $P = \pi r^2$ – promień stoi w nim w kwadracie, a promień to połowa średnicy. Wyniki zostawiamy z $\pi$: czynnik $\pi$ jest w obu opcjach, więc wystarczy porównać liczby przed nim.'
parts:
  - label: 'Opcja A – jedna pizza $40\ \text{cm}$'
    task: 'P_A = \pi r^2'
    steps:
      - text: 'Promień to połowa średnicy: $r = 40 : 2 = 20\ \text{cm}$.'
        eq: 'P_A = \pi \cdot 20^2'
        op: 'Liczymy kwadrat promienia: $20^2 = 400$'
        why: 'Najpierw potęga, potem mnożenie przez $\pi$. $r^2$ to pole kwadratu o boku równym promieniowi – koło zajmuje nieco ponad trzy takie kwadraty.'
    final: 'P_A = 400\pi\ \text{cm}^2 \approx 1256\ \text{cm}^2'
  - label: 'Opcja B – dwie pizze po $26\ \text{cm}$'
    task: 'P_B = 2 \cdot \pi r^2'
    steps:
      - text: 'Promień średniej pizzy: $r = 26 : 2 = 13\ \text{cm}$. Pizze są dwie, więc pole jednej mnożymy przez $2$:'
        eq: 'P_B = 2 \cdot \pi \cdot 13^2'
        op: 'Liczymy kwadrat promienia: $13^2 = 169$'
      - eq: 'P_B = 2 \cdot 169\pi'
        op: 'Mnożymy: $2 \cdot 169 = 338$'
    final: 'P_B = 338\pi\ \text{cm}^2 \approx 1061{,}3\ \text{cm}^2'
result: 'Jedna pizza $40\ \text{cm}$ ($400\pi\ \text{cm}^2$) wygrywa z dwiema pizzami po $26\ \text{cm}$ ($338\pi\ \text{cm}^2$) aż o **$62\pi\ \text{cm}^2$**!'
```

Zaskoczenie?! **Jedna pizza $40\ \text{cm}$ ma aż o $62\pi\ \text{cm}^2$ (prawie $195\ \text{cm}^2$, czyli ponad $18\%$!) WIĘCEJ jedzenia niż dwie pizze po $26\ \text{cm}$!** Ma też przy okazji mniej suchego rantu na brzegu: obwód jednej giganta to $40\pi\ \text{cm}$, a dwóch średnich aż $2 \cdot 26\pi = 52\pi\ \text{cm}$!

Skąd bierze się ta pułapka dla ludzkiego oka? Nasz mózg lubi porównywać **średnice** (długości), a ilość pizzy zależy od **pola**, w którym promień stoi w **kwadracie** ($r^2$)!
- Gdy średnica (i promień) wzrasta **$2$ razy**, długość okręgu rośnie **$2$ razy**, ale pole rośnie aż **$2^2 = 4$ razy**!
- Gdy średnica wzrasta **$3$ razy**, pole rośnie aż **$3^2 = 9$ razy**!

| Średnica pizzy $d$ | Promień $r$ | Dokładne pole | Przybliżone pole ($\pi \approx 3{,}14$) | Ile pizz $20\ \text{cm}$ się w niej mieści? |
| --- | --- | --- | --- | --- |
| $20\ \text{cm}$ | $10\ \text{cm}$ | $100\pi\ \text{cm}^2$ | $314\ \text{cm}^2$ | $1$ pizza |
| $26\ \text{cm}$ | $13\ \text{cm}$ | $169\pi\ \text{cm}^2$ | $531\ \text{cm}^2$ | $1{,}69$ pizzy |
| $30\ \text{cm}$ | $15\ \text{cm}$ | $225\pi\ \text{cm}^2$ | $707\ \text{cm}^2$ | $2{,}25$ pizzy |
| $40\ \text{cm}$ | $20\ \text{cm}$ | $400\pi\ \text{cm}^2$ | $1256\ \text{cm}^2$ | **$4$ pizze!** |

```callout
kind: zapamietaj
title: Złota reguła skalowania koła
text: 'Jeśli promień (lub średnicę) koła powiększysz **$k$ razy**, to jego **obwód** wzrośnie **$k$ razy**, a **pole** wzrośnie aż **$k^2$ razy**! Dlatego w pizzerii wystarczy porównywać kwadraty promieni (albo kwadraty średnic) – $\pi$ i tak się skróci!'
```

## Droga koła roweru – jak działa licznik rowerowy?

Wyobraź sobie, że na oponie roweru w miejscu styku z asfaltem stawiasz białą kropkę kredą i toczysz rower prosto przed siebie bez poślizgu, aż kropka ponownie dotknie ziemi. Jaką odległość przejechał rower podczas **jednego pełnego obrotu koła**?

```scene
model: matematyka/rozwiniecie-okregu-i-kola
title: Kropka na oponie roweru
caption: 'Kliknij „Jedź” (drugie kliknięcie – pauza). Kreski na drodze stoją tam, gdzie kropka znów dotknęła asfaltu. Pasek pod spodem to cała trasa podzielona na obroty.'
height: 440
params: { tryb: rower, d: 0.7 }
controls:
  - id: n
    label: Liczba obrotów
    type: choice
    options: [{ value: 1, label: '1' }, { value: 2, label: '2' }, { value: 3, label: '3' }, { value: 5, label: '5' }, { value: 10, label: '10' }]
steps:
  - title: Jeden obrót
    text: 'Koło ma średnicę $70\ \text{cm} = 0{,}7\ \text{m}$. Po jednym pełnym obrocie rower przejeżdża tyle, ile wynosi obwód koła: $L \approx 3{,}14 \cdot 0{,}7 = 2{,}198\ \text{m}$.'
    state: { n: 1, trasa: 0 }
  - title: Kilka obrotów
    text: 'Każdy obrót dokłada ten sam odcinek $L$. Po $3$ obrotach: $s = 3 \cdot 2{,}198 = 6{,}594\ \text{m}$.'
    state: { n: 3, trasa: 0 }
  - title: 100 obrotów
    text: 'Po $n$ obrotach $s = n \cdot L$, więc $100$ obrotów to $100 \cdot 2{,}198 = 219{,}8\ \text{m}$.'
    state: { n: 100, trasa: 0 }
  - title: 'Odwrotnie: trasa 1 km'
    text: 'Ile obrotów na $1000\ \text{m}$? Dzielimy trasę przez obwód: $1000 : 2{,}198 \approx 454{,}96$ – około $455$ obrotów.'
    state: { trasa: 1000 }
parts:
  - id: kolo-roweru
    name: Koło z kropką
    text: 'Biała kropka na oponie: gdy znów dotyka asfaltu, koło wykonało pełny obrót.'
  - id: droga
    name: Droga
    text: 'Zielony ślad to brzeg opony „rozwinięty” na asfalcie. Kreski co jeden obwód $L$.'
  - id: pasek
    name: Cała trasa
    text: 'Trasa podzielona na równe odcinki – po jednym na każdy obrót: $s = n \cdot L$.'
  - id: wynik
    name: Rachunek
    text: 'Najpierw obwód koła, potem mnożenie przez liczbę obrotów (albo dzielenie trasy przez obwód).'
```

Cały brzeg opony „rozwinął się” płasko na asfalcie! Zatem droga w jednym pełnym obrocie jest równa dokładnie **długości okręgu koła**:

$$
s_1 = \pi d = 2\pi r
$$

Po **$n$ pełnych obrotach** rower pokonuje drogę:

$$
s = n \cdot L = n \cdot \pi d
$$

### Przykład 1 – 100 obrotów koła roweru i trasa 1 kilometra

```derivation
title: 'Przykład 1 – droga roweru i liczba obrotów koła'
intro: 'Koło roweru trekkingowego ma średnicę $d = 70\ \text{cm} = 0{,}7\ \text{m}$. Przyjmujemy $\pi \approx 3{,}14$ i sprawdzamy drogę po $100$ obrotach oraz liczbę obrotów na trasie $1\ \text{km}$.'
idea: 'Podczas jednego pełnego obrotu cały brzeg opony „rozwija się” na asfalcie, więc rower przejeżdża tyle, ile wynosi obwód koła $L = \pi d$. Każdy kolejny obrót dokłada taki sam odcinek.'
parts:
  - label: 'a) droga po $100$ obrotach'
    task: 's = n \cdot L'
    steps:
      - eq: 'L = \pi d \approx 3{,}14 \cdot 0{,}7'
        op: 'Mnożymy ułamki dziesiętne'
        why: 'Mnożymy jak liczby naturalne: $314 \cdot 7 = 2198$, a potem oddzielamy przecinkiem tyle cyfr, ile miały po przecinku oba czynniki razem: $2 + 1 = 3$.'
      - eq: 'L \approx 2{,}198\ \text{m}'
        note: 'To w przybliżeniu $2{,}2\ \text{m}$ na jeden obrót.'
        op: 'Mnożymy obwód przez $100$ obrotów'
        why: 'Każdy ze $100$ obrotów dokłada ten sam odcinek. Mnożenie przez $100$ przesuwa przecinek o dwa miejsca w prawo.'
      - eq: 's = 100 \cdot 2{,}198\ \text{m}'
    final: 's = 219{,}8\ \text{m}'
  - label: 'b) liczba obrotów na $1\ \text{km}$'
    task: 'n = \frac{\text{trasa}}{L}'
    idea: 'Odwracamy pytanie: ile razy odcinek $2{,}198\ \text{m}$ (jeden obrót) mieści się w całej trasie? To dzielenie trasy przez obwód – obie długości muszą być w tych samych jednostkach.'
    steps:
      - text: 'Obwód mamy w metrach, więc trasę też zapisujemy w metrach:'
        eq: '1\ \text{km} = 1000\ \text{m}'
        op: 'Dzielimy trasę przez obwód koła'
      - eq: 'n = \frac{1000}{2{,}198} \approx 454{,}96'
    final: 'n \approx 455'
```

```callout
kind: ciekawostka
title: Jak mierzy prędkość klasyczny licznik rowerowy?
text: 'Mały magnes przykręcony do szprychy za każdym obrotem koła mija czujnik na widelcu i wysyła jeden impuls elektryczny. Podczas konfiguracji licznika wpisujesz obwód swojego koła w milimetrach (np. $2198\ \text{mm}$). Komputer zlicza impulsy i po prostu mnoży ich liczbę przez obwód – stąd zna przejechany dystans i prędkość!'
```

## Bieżnia lekkoatletyczna: dwa odcinki proste i dwa półokręgi

Kiedy patrzysz z góry na stadion lekkoatletyczny, bieżnia ma charakterystyczny zaokrąglony kształt. Jak zamienić ją w prosty **model geometryczny**?
- Środek to zwykły **prostokąt** (dwa proste, równoległe odcinki bieżni po przeciwnych stronach boiska).
- Oba zaokrąglone zakręty to **dwa przystające półokręgi** – a dwa identyczne półokręgi złożone razem tworzą dokładnie **jeden pełny okrąg**!

```scene
model: matematyka/rozwiniecie-okregu-i-kola
title: Bieżnia i przesunięte starty
caption: 'Model z lekcji: proste po 84,4 m, łuki toru 1 o promieniu 36,8 m, tory co 1,2 m (na rysunku tory są 3 razy szersze niż w skali). Wybierz tor i kliknij „Start”.'
height: 460
params: { tryb: bieznia }
controls:
  - { id: tor, label: Tor, type: slider, min: 1, max: 8, step: 1, value: 2 }
steps:
  - title: Tor 1
    text: 'Dwie proste po $84{,}4\ \text{m}$ i dwa półokręgi o promieniu $36{,}8\ \text{m}$, które razem dają jeden pełny okrąg: $168{,}8 + 231{,}2 = 400\ \text{m}$.'
    state: { tor: 1 }
  - title: Tor 2
    text: 'Tor obok ma łuki o promieniu większym o $1{,}2\ \text{m}$. Proste są takie same, więc dłuższe są tylko łuki.'
    state: { tor: 2 }
  - title: O ile dłużej?
    text: '$2\pi \cdot 38 - 2\pi \cdot 36{,}8 = 2\pi \cdot 1{,}2 \approx 7{,}54\ \text{m}$. O tyle do przodu stoi start na torze $2$.'
    state: { tor: 2 }
    focus: starty
  - title: Uczciwy wyścig
    text: 'Kliknij „Start”: obaj biegacze pokonują $400\ \text{m}$ tym samym tempem i razem mijają metę.'
    state: { tor: 2 }
  - title: Tor 8
    text: 'Na torze $8$ promień jest większy o $7 \cdot 1{,}2 = 8{,}4\ \text{m}$, a start przesunięty o $2\pi \cdot 8{,}4 \approx 52{,}78\ \text{m}$. Liczy się tylko to, o ile dalej leży tor.'
    state: { tor: 8 }
parts:
  - id: proste
    name: Dwie proste
    text: 'Po $84{,}4\ \text{m}$ – tak samo długie na każdym torze.'
  - id: luki
    name: Dwa półokręgi
    text: 'Razem jeden pełny okrąg o promieniu $36{,}8\ \text{m}$ (tor 1): $2\pi \cdot 36{,}8 \approx 231{,}2\ \text{m}$.'
  - id: tor-k
    name: Wybrany tor
    text: 'Łuki o promieniu większym o $(k - 1) \cdot 1{,}2\ \text{m}$.'
  - id: starty
    name: Linie startu
    text: 'Na każdym kolejnym torze start jest o $2\pi \cdot 1{,}2 \approx 7{,}54\ \text{m}$ dalej.'
  - id: meta
    name: Meta
    text: 'Wspólna dla wszystkich torów; tor 1 startuje w tym samym miejscu.'
  - id: wynik
    name: Rachunek
    text: 'Różnica okrążeń: $2\pi(r + \Delta r) - 2\pi r = 2\pi \cdot \Delta r$.'
```

```derivation
title: 'Modelowanie stadionu lekkoatletycznego – długość toru i przesunięcie startu'
intro: 'Na typowym stadionie olimpijskim dwa proste odcinki mają po $84{,}4\ \text{m}$, a promień wewnętrznych łuków wynosi $r = 36{,}8\ \text{m}$. Sprawdzamy długość toru 1 i różnicę względem sąsiedniego toru (o szerokości $1{,}2\ \text{m}$).'
parts:
  - label: 'a) okrążenie toru 1'
    task: 'L_1 = 2 \cdot 84{,}4 + 2\pi r'
    idea: 'Bieżnia to dwie proste i dwa półokręgi o tym samym promieniu – dwa takie półokręgi złożone razem dają jeden pełny okrąg o długości $2\pi r$.'
    steps:
      - eq: '2 \cdot 84{,}4 = 168{,}8\ \text{m}'
        op: 'Teraz oba łuki razem – pełny okrąg o promieniu $36{,}8\ \text{m}$'
      - eq: '2\pi \cdot 36{,}8 \approx 231{,}2\ \text{m}'
        note: 'Obliczone z dokładniejszym przybliżeniem $\pi \approx 3{,}1416$.'
        op: 'Dodajemy proste i łuki'
      - eq: '168{,}8 + 231{,}2 = 400'
    final: 'L_1 \approx 400\ \text{m}'
  - label: 'b) o ile dłuższy jest sąsiedni tor?'
    task: '\Delta L = L_2 - L_1'
    idea: 'Proste odcinki są na wszystkich torach takie same, więc różnica bierze się tylko z łuków. Na sąsiednim torze promień łuków jest większy o szerokość toru $1{,}2\ \text{m}$ – odejmujemy długości dwóch okręgów.'
    steps:
      - eq: '\Delta L = 2\pi(r + 1{,}2) - 2\pi r'
        op: 'Wymnażamy nawias'
        why: 'Rozdzielność mnożenia: $2\pi$ mnożymy przez każdy składnik w nawiasie – przez $r$ i przez $1{,}2$.'
      - eq: '\Delta L = 2\pi r + 2\pi \cdot 1{,}2 - 2\pi r'
        op: 'Redukujemy: $2\pi r - 2\pi r = 0$'
        why: 'Dodajemy i odejmujemy to samo, więc te wyrazy się znoszą – promień stadionu w ogóle znika ze wzoru!'
      - eq: '\Delta L = 2\pi \cdot 1{,}2 = 2{,}4\pi'
        op: 'Wstawiamy przybliżenie $\pi$'
        why: 'Wynik z $\pi$ jest dokładny, ale linię startu trzeba odmierzyć taśmą w metrach – dlatego potrzebna jest liczba.'
    final: '\Delta L = 2{,}4\pi \approx 7{,}54\ \text{m}'
result: 'Każdy kolejny tor jest dłuższy o **$2{,}4\pi \approx 7{,}54\ \text{m}$** – o tyle przesuwa się linię startu. Ta liczba zależy wyłącznie od szerokości toru, a nie od wielkości stadionu!'
```

```callout
kind: uwaga
title: Najczęstsza pułapka przy obwodzie bieżni!
text: 'Kiedy liczysz **obwód** bieżni (lub placu złożonego z prostokąta i dwóch półkoli), dodajesz **tylko dwa zewnętrzne boki prostokąta** i dwa półokręgi – **nie dodawaj** dwóch wewnętrznych odcinków (średnic), które leżą w środku figury!'
```

## Zadania z codziennego świata

```reveal
title: Zadanie 1 – kolejny pojedynek w pizzerii
prompt: 'W tej samej cenie $40\ \text{zł}$ pizzeria oferuje jedną pizzę o średnicy $32\ \text{cm}$ albo dwie małe pizze, każda o średnicy $22\ \text{cm}$. Która oferta daje więcej pizzy i o ile centymetrów kwadratowych (przyjmij $\pi \approx 3{,}14$)?'
hint: 'Zamień średnice na promienie ($16\ \text{cm}$ oraz $11\ \text{cm}$) i porównaj $16^2\pi$ z $2 \cdot 11^2\pi$!'
idea: 'Ilość pizzy mierzy pole koła $P = \pi r^2$, a promień to połowa średnicy. Oba pola zostawiamy z $\pi$, odejmujemy je, a przybliżenie $\pi \approx 3{,}14$ wstawiamy dopiero na samym końcu.'
parts:
  - label: 'a) jedna pizza $32\ \text{cm}$'
    task: 'P_1 = \pi r^2'
    steps:
      - text: 'Promień to połowa średnicy: $r = 32 : 2 = 16\ \text{cm}$.'
        eq: 'P_1 = 16^2\pi'
        op: 'Liczymy kwadrat promienia: $16^2 = 256$'
    final: 'P_1 = 256\pi\ \text{cm}^2'
  - label: 'b) dwie pizze po $22\ \text{cm}$'
    task: 'P_2 = 2 \cdot \pi r^2'
    steps:
      - text: 'Promień małej pizzy: $r = 22 : 2 = 11\ \text{cm}$. Pizze są dwie, więc pole jednej mnożymy przez $2$:'
        eq: 'P_2 = 2 \cdot 11^2\pi = 2 \cdot 121\pi'
        op: 'Mnożymy: $2 \cdot 121 = 242$'
    final: 'P_2 = 242\pi\ \text{cm}^2'
  - label: 'c) o ile więcej?'
    task: 'P_1 - P_2'
    steps:
      - text: '$256\pi - 242\pi$ to jak $256x - 242x$ – odejmujemy liczby stojące przed wspólnym czynnikiem $\pi$:'
        eq: 'P_1 - P_2 = 256\pi - 242\pi = 14\pi\ \text{cm}^2'
        op: 'Wstawiamy $\pi \approx 3{,}14$'
        why: 'Zadanie pyta o centymetry kwadratowe, więc zamieniamy $14\pi$ na liczbę. Przybliżenie wstawiamy dopiero teraz – jedno zaokrąglenie zamiast kilku.'
      - eq: '14 \cdot 3{,}14 = 43{,}96'
    final: 'P_1 - P_2 = 14\pi\ \text{cm}^2 \approx 43{,}96\ \text{cm}^2'
result: 'Więcej jedzenia daje **jedna pizza $32\ \text{cm}$** – o $14\pi\ \text{cm}^2$, czyli około **$43{,}96\ \text{cm}^2$** (blisko $44\ \text{cm}^2$).'
```

```reveal
title: Zadanie 2 – obroty koła hulajnogi
prompt: 'Koło hulajnogi ma średnicę $20\ \text{cm}$. Ile pełnych obrotów wykona to koło na prostym odcinku ścieżki o długości $62{,}8\ \text{m}$? Przyjmij $\pi \approx 3{,}14$.'
hint: 'Najpierw ujednolić jednostki: $20\ \text{cm} = 0{,}2\ \text{m}$! Następnie oblicz długość jednego obrotu i podziel przez nią całą trasę.'
idea: 'Podczas jednego obrotu koło przejeżdża swój obwód $L = \pi d$. Liczba obrotów to liczba takich odcinków w całej trasie, czyli trasa podzielona przez obwód – obie długości muszą być w tych samych jednostkach.'
steps:
  - text: 'Ścieżkę podano w metrach, a $1\ \text{m} = 100\ \text{cm}$, więc średnicę dzielimy przez $100$:'
    eq: 'd = 20\ \text{cm} = 0{,}2\ \text{m}'
    op: 'Obwód koła – droga jednego obrotu'
  - eq: 'L \approx 3{,}14 \cdot 0{,}2 = 0{,}628\ \text{m}'
    op: 'Dzielimy trasę przez obwód'
    why: 'Pytamy, ile razy odcinek $0{,}628\ \text{m}$ mieści się w $62{,}8\ \text{m}$. Pomnożenie obu liczb przez $1000$ nie zmienia ilorazu, a pozbywa się przecinków: $\frac{62{,}8}{0{,}628} = \frac{62\,800}{628}$.'
  - eq: 'n = \frac{62{,}8}{0{,}628} = \frac{62\,800}{628}'
final: 'n = 100'
```

```reveal
title: Zadanie 3 – szkolna bieżnia (obwód i pole murawy)
prompt: 'Szkolna bieżnia składa się z dwóch równoległych prostych odcinków po $60\ \text{m}$ oraz dwóch półokręgów o średnicy $40\ \text{m}$. Oblicz długość jednego okrążenia bieżni oraz pole całej powierzchni trawiastej wewnątrz bieżni (przyjmij $\pi \approx 3{,}14$).'
hint: 'Dwa półokręgi tworzą jeden pełny okrąg o średnicy $40\ \text{m}$ ($r = 20\ \text{m}$), a wnętrze bieżni to prostokąt $60\ \text{m} \times 40\ \text{m}$ plus jedno pełne koło!'
parts:
  - label: 'a) długość okrążenia'
    task: 'L = 2 \cdot 60 + \pi d'
    idea: 'Dwa półokręgi o średnicy $40\ \text{m}$ składają się w jeden pełny okrąg o długości $\pi d$. Do tego dochodzą dwie proste po $60\ \text{m}$ – średnic w środku nie liczymy, bo nie należą do bieżni.'
    steps:
      - eq: 'L = 2 \cdot 60 + \pi \cdot 40'
        op: 'Mnożymy: $2 \cdot 60 = 120$'
      - eq: 'L = 120 + 40\pi'
        op: 'Wstawiamy $\pi \approx 3{,}14$: $40 \cdot 3{,}14 = 125{,}6$'
      - eq: 'L \approx 120 + 125{,}6'
    final: 'L \approx 245{,}6\ \text{m}'
  - label: 'b) pole murawy'
    task: 'P = P_{\text{prostokąta}} + P_{\text{koła}}'
    idea: 'Murawę dzielimy na prostokąt $60\ \text{m} \times 40\ \text{m}$ (między prostymi) i dwa półkola, które razem tworzą jedno koło o promieniu $r = 40 : 2 = 20\ \text{m}$. Części się nie nakładają, więc ich pola dodajemy.'
    steps:
      - eq: 'P_{\text{prostokąta}} = 60 \cdot 40 = 2400\ \text{m}^2'
        op: 'Pole koła o promieniu $20\ \text{m}$'
        why: 'Pole koła to $\pi r^2$ – nieco ponad trzy kwadraty o boku równym promieniowi.'
      - eq: 'P_{\text{koła}} = \pi \cdot 20^2 = 400\pi\ \text{m}^2'
        op: 'Wstawiamy $\pi \approx 3{,}14$'
      - eq: 'P_{\text{koła}} \approx 400 \cdot 3{,}14 = 1256\ \text{m}^2'
        op: 'Dodajemy pola obu części'
      - eq: 'P \approx 2400 + 1256'
    final: 'P \approx 3656\ \text{m}^2'
```

## Sprawdź się

```quiz
title: Koło i okrąg w realnych obiektach
questions:
  - question: 'Jeśli promień koła zwiększymy $3$ razy, to ile razy wzrośnie jego pole?'
    options:
      - text: '$9$ razy'
        correct: true
      - text: '$3$ razy'
        feedback: '$3$ razy wzrasta DŁUGOŚĆ okręgu, a pole rośnie jak kwadrat skali ($3^2 = 9$ razy)!'
      - text: '$6$ razy'
        feedback: 'Nie mnożymy przez $2$, tylko podnosimy do kwadratu: $\pi(3r)^2 = 9\pi r^2$.'
      - text: '$27$ razy'
        feedback: '$27 = 3^3$ dotyczy objętości brył, a dla pola koła mamy kwadrat: $3^2 = 9$.'
    explanation: 'Podstawiając $3r$ do wzoru na pole koła: $P = \pi (3r)^2 = 9\pi r^2$ – pole wzrasta $9$ razy.'
  - question: 'Co ma większą powierzchnię: jedna pizza o średnicy $30\ \text{cm}$ czy dwie pizze o średnicy $20\ \text{cm}$?'
    options:
      - text: 'Jedna pizza $30\ \text{cm}$ (więcej o $25\pi\ \text{cm}^2$).'
        correct: true
      - text: 'Dwie pizze $20\ \text{cm}$ (bo $20 + 20 = 40 > 30$).'
        feedback: 'Nie porównujemy średnic, tylko kwadraty promieni: $15^2 = 225$, a $2 \cdot 10^2 = 200$!'
      - text: 'Obie oferty mają dokładnie taką samą powierzchnię.'
        feedback: 'Sprawdź: $225\pi \neq 200\pi$.'
      - text: 'Nie można tego porównać bez znajomości dokładnej wartości $\pi$.'
        feedback: 'Liczba $\pi$ występuje w obu polach jako ten sam czynnik – wystarczy porównać $225$ i $200$!'
    explanation: |
      Jedna pizza $30\ \text{cm}$ ($r = 15\ \text{cm}$) ma pole:

      $$
      P_1 = 15^2\pi = 225\pi\ \text{cm}^2
      $$

      Dwie pizze $20\ \text{cm}$ ($r = 10\ \text{cm}$) mają łączne pole:

      $$
      P_2 = 2 \cdot 10^2\pi = 200\pi\ \text{cm}^2
      $$

      Różnica wynosi $225\pi - 200\pi = 25\pi\ \text{cm}^2$.
  - question: 'Koło roweru dziecięcego ma średnicę $50\ \text{cm}$ ($0{,}5\ \text{m}$). Jaką drogę przejedzie rower, gdy koło wykona dokładnie $200$ pełnych obrotów (przyjmij $\pi \approx 3{,}14$)?'
    options:
      - text: '$314\ \text{m}$'
        correct: true
      - text: '$628\ \text{m}$'
        feedback: 'Uważaj! $50\ \text{cm}$ to ŚREDNICA, więc $L \approx 3{,}14 \cdot 0{,}5 = 1{,}57\ \text{m}$, a $200 \cdot 1{,}57 = 314\ \text{m}$.'
      - text: '$157\ \text{m}$'
        feedback: '$157\ \text{m}$ to droga po $100$ obrotach – tutaj było $200$ obrotów!'
      - text: '$100\ \text{m}$'
        feedback: 'Zapomniano pomnożyć średnicę przez $\pi$ przy obliczaniu obwodu koła.'
    explanation: |
      Jeden pełny obrót koła ma długość:

      $$
      L = \pi \cdot 0{,}5 \approx 1{,}57\ \text{m}
      $$

      Po $200$ obrotach rower przejedzie:

      $$
      s = 200 \cdot 1{,}57 = 314\ \text{m}
      $$
  - question: 'Na obu końcach prostokątnego boiska znajdują się półokrągłe łuki bieżni o promieniu $25\ \text{m}$. Jaką łączną długość mają oba łuki razem?'
    options:
      - text: '$50\pi\ \text{m}$'
        correct: true
      - text: '$25\pi\ \text{m}$'
        feedback: '$25\pi\ \text{m}$ to długość tylko JEDNEGO półokręgu – na bieżni są dwa takie zakręty!'
      - text: '$100\pi\ \text{m}$'
        feedback: 'Dwa półokręgi dają jeden pełny okrąg ($2\pi r = 50\pi\ \text{m}$), a nie dwa pełne okręgi.'
      - text: '$625\pi\ \text{m}$'
        feedback: '$625\pi\ \text{m}^2$ to POLE obu półkoli, a nie długość łuków!'
    explanation: 'Dwa półokręgi tworzą jeden pełny okrąg o promieniu $25\ \text{m}$: $L = 2\pi \cdot 25 = 50\pi\ \text{m}$.'
  - question: 'Sąsiedni tor bieżni lekkoatletycznej ma promień zakrętów o $1\ \text{m}$ większy niż tor wewnętrzny. O ile dłuższe jest jedno pełne okrążenie na zewnętrznym torze (przyjmij $\pi \approx 3{,}14$)?'
    options:
      - text: 'O $2\pi \approx 6{,}28\ \text{m}$.'
        correct: true
      - text: 'O $1\ \text{m}$.'
        feedback: 'Promień wzrósł o $1\ \text{m}$, więc cały okrąg wydłużył się o $2\pi\ \text{m}$, czyli ok. $6{,}28\ \text{m}$!'
      - text: 'O $\pi \approx 3{,}14\ \text{m}$.'
        feedback: 'O $\pi\ \text{m}$ wydłużył się tylko jeden półokrąg – na pełnym okrążeniu są dwa półokręgi!'
      - text: 'Nie da się tego obliczyć bez znajomości promienia wewnętrznego toru.'
        feedback: 'W różnicy $2\pi(r + 1) - 2\pi r = 2\pi$ promień $r$ całkowicie się skraca!'
    explanation: |
      Proste odcinki są równe, więc liczy się tylko różnica długości pełnych okręgów:

      $$
      2\pi(r + 1) - 2\pi r = 2\pi
      $$

      W przybliżeniu dla $\pi \approx 3{,}14$:

      $$
      2\pi \approx 6{,}28\ \text{m}
      $$
```

## Podsumowanie

- **Skalowanie koła:** powiększenie promienia (lub średnicy) **$k$ razy** zwiększa obwód **$k$ razy**, ale pole aż **$k^2$ razy** – stąd zaskakujące wyniki porównywania rozmiarów pizzy!
- **Koło w ruchu:** jeden pełny obrót koła bez poślizgu przesuwa pojazd dokładnie o długość okręgu ($L = \pi d$), więc po $n$ obrotach droga wynosi $s = n \cdot \pi d$.
- **Bieżnia lekkoatletyczna** to w modelu geometrycznym prostokąt i dwa półokręgi (jeden pełny okrąg); różnica długości sąsiednich torów o szerokości $\Delta r$ wynosi zawsze $2\pi \cdot \Delta r$ niezależnie od rozmiaru stadionu!
- W zadaniach z życia pilnuj **jednostek** (np. zamień centymetry średnicy koła na metry przed dzieleniem trasy w metrach!).
