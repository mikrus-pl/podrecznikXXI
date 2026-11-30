---
title: "Kąty przyległe, wierzchołkowe, odpowiadające i naprzemianległe"
requirements: ["kl4-6.4.2", "kl4-6.4.3", "kl4-6.4.4", "kl4-6.2.3"]
minutes: 45
status: szkic
goals:
  - 'rozpoznasz i uporządkujesz wszystkie rodzaje kątów – od kąta ostrego aż po wklęsły i pełny,'
  - 'obliczysz brakujące kąty bez użycia kątomierza, korzystając z własności kątów przyległych i wierzchołkowych,'
  - 'rozpoznasz kąty odpowiadające i naprzemianległe przy prostych równoległych i zastosujesz ich równość w zadaniach.'
keywords: [kąt ostry, kąt rozwarty, kąt wklęsły, kąt wypukły, kąty przyległe, kąty wierzchołkowe, proste równoległe, kąty odpowiadające, kąty naprzemianległe]
---

## Skrzyżowanie w parku bez kątomierza

Wyobraź sobie prostą alejkę w parku, którą pod skosem przecina druga prosta ścieżka. Na środku skrzyżowania powstają dokładnie cztery kąty. Jeśli wiesz, że jeden z nich ma **$58^\circ$**, to czy musisz wracać do domu po kątomierz, żeby poznać pozostałe trzy?

Wcale nie! Wystarczy odrobina geometrii – dwie proste reguły pozwalają w kilka sekund obliczyć wszystkie brakujące kąty, a przy dwóch równoległych torach kolejowych przeciętych prostą kładką ze znajomości **jednego** kąta wyznaczymy od razu aż **siedem** pozostałych!

## Pełny przegląd rodzajów kątów

Zanim wejdziemy na skrzyżowanie prostych, uporządkujmy cały „alfabet” kątów – od najmniejszych aż po pełny obrót tarczy zegara.

| Rodzaj kąta | Miara kąta $\alpha$ | Codzienne skojarzenie |
| :--- | :--- | :--- |
| **kąt ostry** | $0^\circ < \alpha < 90^\circ$ | lekko uchylone nożyczki, czubek ołówka |
| **kąt prosty** | $\alpha = 90^\circ$ | róg kartki zeszytu, godzina 3:00 na zegarze |
| **kąt rozwarty** | $90^\circ < \alpha < 180^\circ$ | szeroko rozłożony laptop, godzina 4:00 |
| **kąt półpełny** | $\alpha = 180^\circ$ | rozłożona linijka, godzina 6:00 |
| **kąt wklęsły** | $180^\circ < \alpha < 360^\circ$ | pizza po zjedzeniu jednego lub kilku kawałków |
| **kąt pełny** | $\alpha = 360^\circ$ | pełny obrót wskazówki minutowej w godzinę |

```callout
kind: definicja
title: 'Kąt wypukły a kąt wklęsły'
text: |-
  Każdy kąt ostry, prosty, rozwarty i półpełny – czyli taki, którego miara nie przekracza $180^\circ$ ($0^\circ < \alpha \le 180^\circ$) – nazywamy **kątem wypukłym** (do kątów wypukłych zalicza się też kąt zerowy $0^\circ$).

  Natomiast kąt o mierze większej niż $180^\circ$ i mniejszej niż $360^\circ$ to **kąt wklęsły**. Dwie półproste o wspólnym początku tworzą zawsze **dwa kąty** – jeden wypukły i jeden wklęsły – których suma daje kąt pełny **$360^\circ$** (np. $65^\circ$ i $295^\circ$, bo $65^\circ + 295^\circ = 360^\circ$).
```

## Kąty przyległe i wierzchołkowe – zasada otwartych nożyczek

```scene
model: matematyka/katy-przy-rownoleglych
title: Skrzyżowanie w parku
caption: Alejka a i ścieżka c przecinają się w jednym punkcie. Obracaj ścieżkę za kropkę albo suwakiem i patrz na cztery kąty.
height: 430
params: { skrzyzowania: 1 }
controls:
  - { id: kat, label: Kąt α, type: slider, min: 30, max: 150, step: 1, value: 58, unit: "°" }
  - id: para
    label: Podświetl
    type: choice
    value: wszystkie
    options:
      - { value: wszystkie, label: wszystkie kąty }
      - { value: przylegle, label: kąty przyległe }
      - { value: wierzcholkowe, label: kąty wierzchołkowe }
steps:
  - title: Jeden znany kąt
    text: 'Dwie proste przecinają się i tworzą **cztery** kąty. Znamy tylko jeden: $\alpha = 58^\circ$. Pozostałe trzy to na razie znaki zapytania.'
    state: { kat: 58, para: wszystkie, wybrany: 1, zagadka: true, znany: 1, odkryj: 0 }
  - title: Kąty przyległe
    text: 'Kąt $\beta$ stoi tuż obok $\alpha$ – mają wspólne ramię, a dwa pozostałe ramiona tworzą prostą. Razem dają kąt półpełny: $\beta = 180^\circ - 58^\circ = 122^\circ$. Tak samo przyległy do $\alpha$ jest kąt $\delta$.'
    state: { kat: 58, para: przylegle, wybrany: 1, zagadka: false }
  - title: Kąty wierzchołkowe
    text: 'Kąt $\gamma$ leży naprzeciwko $\alpha$ – jego ramiona są przedłużeniami ramion $\alpha$, jak ostrza i uchwyty nożyczek. Ma tę samą miarę: $\gamma = 58^\circ$.'
    state: { kat: 58, para: wierzcholkowe, wybrany: 1, zagadka: false }
  - title: Dlaczego są równe?
    text: 'Zarówno $\alpha$, jak i $\gamma$ są przyległe do tego samego kąta $\beta = 122^\circ$. Oba muszą więc mieć $180^\circ - 122^\circ = 58^\circ$.'
    state: { kat: 58, para: przylegle, wybrany: 2, zagadka: false }
  - title: Pełny obrót
    text: 'Cztery kąty wokół skrzyżowania: $58^\circ + 122^\circ + 58^\circ + 122^\circ = 360^\circ$. Tylko dwie różne miary – i bez kątomierza.'
    state: { kat: 58, para: wszystkie, wybrany: 1, zagadka: false }
  - title: Twoja kolej
    text: 'Obróć ścieżkę $c$. Czy kąty naprzeciwko siebie kiedykolwiek przestają być równe? Czy sąsiednie przestają dawać $180^\circ$? Kliknij kąt, żeby wybrać inny.'
    state: { kat: 70, para: przylegle, wybrany: 1, zagadka: false }
parts:
  - id: prosta-a
    name: Prosta a (alejka)
    text: Pierwsza prosta. Leży nieruchomo.
  - id: sieczna
    name: Prosta c (ścieżka)
    text: Druga prosta. Obracaj ją za kropkę na końcu.
  - id: katy
    name: Cztery kąty
    text: 'Kąty $\alpha$, $\beta$, $\gamma$, $\delta$. Ostre są błękitne, rozwarte – fioletowe. Kliknięty kąt staje się wybranym.'
  - id: odczyt
    name: Rachunek
    text: Pod rysunkiem scena pokazuje, ile dają razem podświetlone kąty.
```

Gdy dwie proste przecinają się w jednym punkcie, powstają cztery kąty – dokładnie tak jak przy otwartych nożyczkach. Zauważ w nich dwie bezcenne pary:

1. **Kąty przyległe** stoją tuż obok siebie, mają jedno wspólne ramię, a ich dwa pozostałe ramiona tworzą jedną linię prostą (kąt półpełny). Dlatego **suma miar kątów przyległych wynosi zawsze $180^\circ$**:

   $$
   \alpha + \beta = 180^\circ
   $$

2. **Kąty wierzchołkowe** leżą dokładnie naprzeciwko siebie (ramiona jednego są przedłużeniami ramion drugiego – jak ostrza i uchwyty nożyczek). Gdy szerzej otwierasz uchwyty, ostrza otwierają się dokładnie tak samo szeroko! Dlatego **kąty wierzchołkowe są zawsze równe**:

   $$
   \alpha = \gamma
   $$

Dlaczego kąty wierzchołkowe muszą być równe? Dowód mieści się w jednym zdaniu: oba są przyległe do tego samego kąta $\beta$, więc oba wynoszą dokładnie $180^\circ - \beta$!

```derivation
title: 'Przykład – Skrzyżowanie z kątem 58° bez kątomierza'
intro: 'Znamy tylko jeden kąt na skrzyżowaniu dwóch prostych: $\alpha = 58^\circ$. Wyznaczmy pozostałe trzy kąty.'
steps:
  - label: 'Krok 1 – Kąt naprzeciwko (wierzchołkowy)'
    eq: '\gamma = 58^\circ'
    op: 'Wyznaczamy oba kąty stojące obok $\alpha$ (kąty przyległe)'
    why: 'Kąt przyległy razem z kątem $58^\circ$ tworzy linię prostą, czyli kąt półpełny $180^\circ$.'
  - label: 'Krok 2 – Kąty przyległe'
    eq: '\beta = 180^\circ - 58^\circ = 122^\circ'
    note: 'Drugi kąt przyległy (naprzeciwko $\beta$) również ma $122^\circ$.'
    op: 'Sprawdzamy sumę wszystkich czterech kątów wokół skrzyżowania'
    why: 'Pełny obrót wokół punktu przecięcia prostych musi wynosić dokładnie $360^\circ$.'
  - label: 'Krok 3 – Sprawdzenie pełnego obrotu'
    eq: '58^\circ + 122^\circ + 58^\circ + 122^\circ = 360^\circ'
result: 'Cztery kąty na skrzyżowaniu mają miary **$58^\circ$, $122^\circ$, $58^\circ$ i $122^\circ$**.'
```

## Proste równoległe przecięte trzecią prostą

Wyobraź sobie teraz **dwa równoległe tory kolejowe** (proste $a \parallel b$), które pod skosem przecina długa prosta droga (nazywamy ją **sieczną** $c$). Powstają dwa skrzyżowania – górne i dolne – a na nich łącznie aż **osiem kątów**.

```scene
model: matematyka/katy-przy-rownoleglych
title: Tory i kładka – osiem kątów
caption: Proste a i b to tory, c to sieczna. Obracaj ją za kropkę, wybierz parę kątów i kliknij dowolny kąt. Przełącznik „Proste równoległe” odchyla tor b.
height: 450
controls:
  - { id: kat, label: Kąt siecznej, type: slider, min: 35, max: 145, step: 1, value: 60, unit: "°" }
  - id: para
    label: Para kątów
    type: choice
    value: wszystkie
    options:
      - { value: wszystkie, label: wszystkie }
      - { value: przylegle, label: przyległe }
      - { value: wierzcholkowe, label: wierzchołkowe }
      - { value: odpowiadajace, label: odpowiadające }
      - { value: naprzemianlegle, label: naprzemianległe }
  - { id: rownolegle, label: Proste równoległe, type: toggle, value: true }
steps:
  - title: Dwa skrzyżowania
    text: 'Sieczna $c$ przecina tory $a$ i $b$. Powstaje osiem kątów, ale miary są tylko **dwie**: $60^\circ$ i $120^\circ$. Strzałki na torach oznaczają, że $a \parallel b$.'
    state: { kat: 60, para: wszystkie, wybrany: 1, rownolegle: true }
  - title: Kąty odpowiadające – litera F
    text: 'Prawy górny róg górnego skrzyżowania i prawy górny róg dolnego to **kąty odpowiadające**. Razem z prostymi tworzą literę F. Przy $a \parallel b$ są równe.'
    state: { kat: 60, para: odpowiadajace, wybrany: 1, rownolegle: true }
  - title: Naprzemianległe wewnętrzne – litera Z
    text: 'Te dwa kąty leżą **między** torami, po przeciwnych stronach siecznej. Łączy je litera Z. Przy $a \parallel b$ też są równe.'
    state: { kat: 60, para: naprzemianlegle, wybrany: 3, rownolegle: true }
  - title: Naprzemianległe zewnętrzne
    text: 'Para po przeciwnych stronach siecznej, ale **na zewnątrz** torów – nad $a$ i pod $b$. To kąty naprzemianległe zewnętrzne, również równe.'
    state: { kat: 60, para: naprzemianlegle, wybrany: 1, rownolegle: true }
  - title: 'Pułapka: tory się zwężają'
    text: 'Tor $b$ się odchylił – proste nie są już równoległe. Kąty odpowiadające mają teraz różne miary: $60^\circ \ne 45^\circ$. Nazwa „odpowiadające” zostaje, równość znika!'
    state: { kat: 60, para: odpowiadajace, wybrany: 1, rownolegle: false }
  - title: Co działa zawsze
    text: 'Na każdym skrzyżowaniu osobno kąty przyległe nadal dają $180^\circ$: na dolnym $45^\circ + 135^\circ = 180^\circ$. Przyległe i wierzchołkowe nie potrzebują równoległości.'
    state: { kat: 60, para: przylegle, wybrany: 5, rownolegle: false }
  - title: Twoja kolej
    text: 'Włącz z powrotem $a \parallel b$ i obracaj sieczną. Kliknij różne kąty przy parze „naprzemianległe” – czy któryś ma partnera o innej mierze?'
    state: { kat: 110, para: naprzemianlegle, wybrany: 4, rownolegle: true }
parts:
  - id: prosta-a
    name: Prosta a
    text: Górny tor. Strzałka na prostej oznacza równoległość.
  - id: prosta-b
    name: Prosta b
    text: Dolny tor. Gdy przełącznik „Proste równoległe” jest wyłączony, odchyla się o 15° i robi się różowy.
  - id: sieczna
    name: Sieczna c
    text: Prosta, która przecina oba tory. Obracaj ją za kropkę.
  - id: katy
    name: Osiem kątów
    text: Po cztery przy każdym skrzyżowaniu. Kliknięty kąt staje się wybranym, a scena podświetla jego parę.
  - id: litera
    name: Litera F albo Z
    text: Kształt, który tworzą proste przy kątach odpowiadających (F) i naprzemianległych wewnętrznych (Z).
  - id: odczyt
    name: Porównanie miar
    text: 'Równe miary – zielony napis. Różne (gdy proste nie są równoległe) – różowy i znak $\ne$.'
```

Ponieważ tory $a$ i $b$ biegną dokładnie w tym samym kierunku, drugie skrzyżowanie jest wierną kopią pierwszego! Stąd biorą się dwie słynne pary kątów:

```callout
kind: definicja
title: 'Kąty odpowiadające (litera F) i naprzemianległe (litera Z)'
text: |-
  Gdy dwie proste $a$ i $b$ przecina trzecia prosta $c$:
  - **Kąty odpowiadające** zajmują to samo miejsce na obu skrzyżowaniach (np. oba „prawy górny róg” – razem z prostymi tworzą kształt **litery F**).
  - **Kąty naprzemianległe** leżą po przeciwnych stronach siecznej (wewnętrzne leżą między prostymi $a$ i $b$ i tworzą charakterystyczną **literę Z**; zewnętrzne leżą na zewnątrz prostych $a$ i $b$).

  **Własność:** Jeżeli proste są równoległe ($a \parallel b$), to **kąty odpowiadające są równe** oraz **kąty naprzemianległe są równe**!
```

```callout
kind: uwaga
title: 'Wielka pułapka: czy proste na pewno są równoległe?'
text: |-
  Nazwy „kąty odpowiadające” i „kąty naprzemianległe” opisują samo położenie kątów na rysunku. Są one **równe TYLKO WTEDY**, gdy proste $a$ i $b$ są równoległe ($a \parallel b$)! Jeśli tory się zwężają i proste nie są równoległe, te kąty mają różne miary.
```

```scene
model: matematyka/katy-przy-rownoleglych
title: Jeden kąt – osiem odpowiedzi
caption: Znany jest tylko kąt 115°. Odsłaniaj kolejne kąty suwakiem albo klikaj znaki zapytania.
height: 450
params: { kat: 115, zagadka: true, znany: 1 }
controls:
  - { id: odkryj, label: Odsłoń, type: slider, min: 0, max: 3, step: 1, value: 0 }
  - { id: rownolegle, label: Proste równoległe, type: toggle, value: true }
steps:
  - title: Znamy jeden kąt
    text: 'Proste $a$ i $b$ są równoległe, a jeden kąt ma $115^\circ$. Spróbuj w myślach podać pozostałe siedem, zanim przejdziesz dalej.'
    state: { odkryj: 0, rownolegle: true }
  - title: Kąt naprzeciwko
    text: 'Kąt wierzchołkowy do $115^\circ$ ma również $115^\circ$.'
    state: { odkryj: 1, rownolegle: true }
  - title: Kąty obok
    text: 'Oba kąty przyległe mają po $180^\circ - 115^\circ = 65^\circ$. Górne skrzyżowanie jest gotowe.'
    state: { odkryj: 2, rownolegle: true }
  - title: Kopia na dole
    text: 'Dzięki kątom odpowiadającym i naprzemianległym dolne skrzyżowanie jest kopią górnego: rozwarte po $115^\circ$, ostre po $65^\circ$. Większa liczba stoi przy kątach rozwartych.'
    state: { odkryj: 3, rownolegle: true }
  - title: Bez równoległości ani rusz
    text: 'Gdy proste nie są równoległe, górne skrzyżowanie nadal policzymy, ale dolnego już nie – tam miary są inne.'
    state: { odkryj: 3, rownolegle: false }
parts:
  - id: katy
    name: Kąty przy skrzyżowaniach
    text: Zielony – kąt znany z zadania. Znak zapytania – kąt jeszcze nieodsłonięty (kliknij go).
  - id: prosta-b
    name: Prosta b
    text: Przy wyłączonym przełączniku odchyla się – wtedy kopiowanie kątów na dół przestaje działać.
  - id: odczyt
    name: Rachunek
    text: Co odsłoniliśmy i skąd to wiemy.
```

```steps
title: 'Jak wyznaczyć 7 brakujących kątów przy prostych równoległych (gdy znamy 115°)?'
steps:
  - icon: '1️⃣'
    title: 'Upewnij się, że proste są równoległe'
    text: 'Sprawdź w treści zadania lub na rysunku zapis $a \parallel b$ (albo strzałki równoległości). Skoro proste są równoległe, na całym rysunku będą tylko **dwie** różne miary kątów!'
  - icon: '✂️'
    title: 'Wypełnij pierwsze skrzyżowanie'
    text: 'Znamy kąt rozwarty $115^\circ$. Jego kąt wierzchołkowy też ma **$115^\circ$**, a oba przyległe mają po $180^\circ - 115^\circ = \mathbf{65^\circ}$.'
  - icon: '🚆'
    title: 'Przenieś miary na drugie skrzyżowanie'
    text: 'Dzięki równości kątów odpowiadających (litera F) i naprzemianległych (litera Z) drugie skrzyżowanie jest kopią pierwszego: wszystkie kąty rozwarte mają po **$115^\circ$**, a wszystkie ostre po **$65^\circ$**.'
  - icon: '🔍'
    title: 'Sprawdź na oko zgodność z rysunkiem'
    text: 'Upewnij się, że większą liczbę ($115^\circ$) przypisano kątom rozwartym, a mniejszą ($65^\circ$) kątom ostrym. Gotowe!'
done: 'Jeden kąt wystarczył, by wyznaczyć wszystkie osiem!'
```

## Poćwicz w praktyce

```order
task: 'Ułóż podane kąty w kolejności od najmniejszej do największej miary.'
items:
  - 'kąt ostry $42^\circ$'
  - 'kąt prosty $90^\circ$'
  - 'kąt rozwarty $135^\circ$'
  - 'kąt półpełny $180^\circ$'
  - 'kąt wklęsły $250^\circ$'
  - 'kąt pełny $360^\circ$'
```

```match
title: 'Połącz opis kąta z jego miarą'
pairs:
  - { left: 'kąt przyległy do kąta $62^\circ$', right: '$118^\circ$' }
  - { left: 'kąt wierzchołkowy do kąta $47^\circ$', right: '$47^\circ$' }
  - { left: 'kąt wklęsły dopełniający kąt $75^\circ$ do pełnego', right: '$285^\circ$' }
  - { left: 'kąt odpowiadający do kąta $124^\circ$ przy $a \parallel b$', right: '$124^\circ$' }
  - { left: 'kąt naprzemianległy do kąta $38^\circ$ przy $a \parallel b$', right: '$38^\circ$' }
  - { left: 'połowa kąta półpełnego', right: '$90^\circ$' }
```

```reveal
title: 'Zadanie 1 – kąt wklęsły na tarczy zegara'
prompt: 'Na tarczy zegara wskazówki o godzinie 3:00 tworzą kąt wypukły $90^\circ$, a o godzinie 4:00 kąt wypukły $120^\circ$. Jaką miarę ma kąt **wklęsły** między wskazówkami: a) o godzinie 3:00, b) o godzinie 4:00, c) o godzinie 1:00 (gdy kąt ostry ma $30^\circ$)?'
hint: 'Kąt wypukły i odpowiadający mu kąt wklęsły dają razem cały obrót, czyli $360^\circ$.'
steps:
  - label: 'Krok 1 (a) – Godzina 3:00 (kąt wypukły 90°)'
    eq: '360^\circ - 90^\circ = 270^\circ'
    op: 'Przechodzimy do godziny 4:00 (kąt wypukły $120^\circ$)'
    why: 'Znowu odejmujemy kąt wypukły od całego obrotu ($360^\circ$).'
  - label: 'Krok 2 (b) – Godzina 4:00 (kąt wypukły 120°)'
    eq: '360^\circ - 120^\circ = 240^\circ'
    op: 'Przechodzimy do godziny 1:00 (kąt ostry $30^\circ$)'
    why: 'Dopełniamy kąt $30^\circ$ do pełnego kąta $360^\circ$.'
  - label: 'Krok 3 (c) – Godzina 1:00 (kąt wypukły 30°)'
    eq: '360^\circ - 30^\circ = 330^\circ'
result: 'Kąty wklęsłe między wskazówkami wynoszą: a) **$270^\circ$**, b) **$240^\circ$**, c) **$330^\circ$**.'
```

```reveal
title: 'Zadanie 2 – algebra spotyka geometrię!'
prompt: 'Dwa kąty są przyległe, a jeden z nich jest $3$ razy większy od drugiego. Oblicz miary obu tych kątów.'
hint: 'Oznacz mniejszy kąt przez $\alpha$ (lub $x$). Większy kąt to $3x$, a ich suma wynosi $180^\circ$!'
intro: 'Oznaczamy mniejszy kąt przez $x$, a większy przez $3x$. Ponieważ kąty są przyległe, ich suma wynosi $180^\circ$.'
steps:
  - label: 'Krok 1 – Ułożenie równania'
    eq: 'x + 3x = 180^\circ'
    op: 'Łączymy wyrazy podobne $x + 3x$ po lewej stronie'
    why: 'Jeden $x$ plus trzy $x$ daje razem cztery $x$.'
  - eq: '4x = 180^\circ'
    op: 'Dzielimy obie strony równania przez $4$'
    why: 'Wyznaczamy miarę mniejszego kąta $x$.'
  - eq: 'x = 45^\circ'
    op: 'Obliczamy miarę większego kąta ($3x$)'
    why: 'Drugi kąt jest $3$ razy większy od mniejszego, więc mnożymy $45^\circ$ przez $3$.'
  - label: 'Krok 2 – Większy kąt'
    eq: '3 \cdot 45^\circ = 135^\circ'
    note: 'Sprawdzenie: $45^\circ + 135^\circ = 180^\circ$ oraz $135^\circ : 45^\circ = 3$.'
result: 'Te kąty przyległe mają miary **$45^\circ$** i **$135^\circ$**.'
```

```reveal
title: 'Zadanie 3 – dwa równoległe paski na rysunku'
prompt: 'Dwie proste równoległe $k$ i $l$ przecięto prostą $m$. Jeden z powstałych kątów ostrych ma miarę $53^\circ$. a) Jaką miarę ma kąt naprzemianległy do niego? b) Jaką miarę ma kąt przyległy do jego kąta odpowiadającego? c) Ile łącznie kątów rozwartych powstało na obu skrzyżowaniach i jaka jest suma ich miar?'
hint: 'Na dwóch skrzyżowaniach prostych równoległych wszystkie cztery kąty ostre są równe ($53^\circ$), a wszystkie cztery rozwarte są ich dopełnieniami do $180^\circ$.'
steps:
  - label: 'Krok 1 (a) – Kąt naprzemianległy przy prostych równoległych'
    text: 'Ponieważ $k \parallel l$, kąt naprzemianległy jest równy danemu kątowi ostremu:'
    eq: '53^\circ'
    op: 'Wyznaczamy kąt przyległy do kąta odpowiadającego (podpunkt b)'
    why: 'Kąt odpowiadający przy $k \parallel l$ również ma $53^\circ$, a kąt do niego przyległy dopełnia go do $180^\circ$.'
  - label: 'Krok 2 (b) – Kąt przyległy do kąta odpowiadającego'
    eq: '180^\circ - 53^\circ = 127^\circ'
    op: 'Liczymy sumę wszystkich kątów rozwartych na obu skrzyżowaniach (podpunkt c)'
    why: 'Na każdym z dwóch skrzyżowań powstały $2$ kąty rozwarte po $127^\circ$, czyli razem $4$ takie kąty.'
  - label: 'Krok 3 (c) – Suma czterech kątów rozwartych'
    eq: '4 \cdot 127^\circ = 508^\circ'
result: 'a) **$53^\circ$**; b) **$127^\circ$**; c) powstały **$4$ kąty rozwarte**, a ich łączna suma wynosi **$508^\circ$**.'
```

## Sprawdź się

```quiz
title: 'Kąty przy prostych przecinających się i równoległych'
questions:
  - question: 'Kąt o mierze $215^\circ$ jest kątem:'
    options:
      - text: 'wklęsłym'
        correct: true
      - text: 'rozwartym'
        feedback: 'Kąt rozwarty mieści się pomiędzy $90^\circ$ a $180^\circ$. Kąt $215^\circ$ jest większy niż $180^\circ$!'
      - text: 'wypukłym'
        feedback: 'Kąty wypukłe mają miary co najwyżej $180^\circ$.'
      - text: 'półpełnym'
        feedback: 'Kąt półpełny ma dokładnie $180^\circ$.'
    explanation: 'Każdy kąt o mierze większej od $180^\circ$ i mniejszej od $360^\circ$ to kąt wklęsły.'
  - question: 'Dwie proste przecinają się, tworząc jeden kąt o mierze $136^\circ$. Jakie miary mają trzy pozostałe kąty przy tym punkcie przecięcia?'
    options:
      - text: '$44^\circ,\ 136^\circ,\ 44^\circ$'
        correct: true
      - text: '$54^\circ,\ 136^\circ,\ 54^\circ$'
        feedback: 'Sprawdź odejmowanie: $180^\circ - 136^\circ = 44^\circ$ (bo $136 + 44 = 180$), a nie $54^\circ$!'
      - text: '$136^\circ,\ 136^\circ,\ 136^\circ$'
        feedback: 'Tylko kąt wierzchołkowy ma $136^\circ$; dwa sąsiednie są przyległe i muszą dawać razem z $136^\circ$ dokładnie $180^\circ$.'
      - text: '$224^\circ,\ 136^\circ,\ 224^\circ$'
        feedback: 'Kąty przyległe dają w sumie $180^\circ$, nie $360^\circ$.'
    explanation: 'Kąt wierzchołkowy ma $136^\circ$, a oba kąty przyległe mają po $180^\circ - 136^\circ = 44^\circ$.'
  - question: 'Dwa kąty wierzchołkowe mają razem $148^\circ$. Jaką miarę ma każdy z nich?'
    options:
      - text: '$74^\circ$'
        correct: true
      - text: '$32^\circ$'
        feedback: 'Kąty wierzchołkowe nie sumują się do $180^\circ$ – one są RÓWNE, więc ich sumę dzielimy na $2$!'
      - text: '$148^\circ$'
        feedback: '$148^\circ$ to suma OBU kątów razem, nie jednego.'
      - text: '$90^\circ$'
        feedback: 'Dwa kąty po $90^\circ$ dałyby razem $180^\circ$, nie $148^\circ$.'
    explanation: 'Kąty wierzchołkowe są równe, więc każdy ma połowę sumy: $148^\circ : 2 = 74^\circ$.'
  - question: 'Proste $a$ i $b$ są równoległe ($a \parallel b$) i przecięte prostą $c$. Kąt $\alpha = 72^\circ$ oraz kąt $\beta$ są kątami naprzemianległymi. Jaka jest miara kąta $\beta$?'
    options:
      - text: '$72^\circ$'
        correct: true
      - text: '$108^\circ$'
        feedback: 'Kąty naprzemianległe przy prostych równoległych są RÓWNE (tworzą literę Z), a nie przyległe!'
      - text: '$18^\circ$'
        feedback: 'Nie odejmujemy od $90^\circ$ – przy $a \parallel b$ kąty naprzemianległe mają identyczne miary.'
      - text: 'Nie da się tego ustalić bez kątomierza.'
        feedback: 'Ponieważ w treści podano $a \parallel b$, równość kątów naprzemianległych działa bez wyjątku!'
    explanation: 'Przy prostych równoległych kąty naprzemianległe mają równe miary, więc $\beta = \alpha = 72^\circ$.'
  - question: 'Dwa kąty są przyległe, a jeden z nich jest o $24^\circ$ większy od drugiego. Jaką miarę ma mniejszy z tych kątów?'
    options:
      - text: '$78^\circ$'
        correct: true
      - text: '$102^\circ$'
        feedback: '$102^\circ$ to miara WIĘKSZEGO z tych dwóch kątów ($78^\circ + 24^\circ = 102^\circ$) – przeczytaj uważnie pytanie!'
      - text: '$66^\circ$'
        feedback: 'Sprawdź: gdyby mniejszy miał $66^\circ$, większy miałby $90^\circ$, a razem $156^\circ \neq 180^\circ$.'
      - text: '$156^\circ$'
        feedback: 'Z równania $x + (x + 24^\circ) = 180^\circ$ dostajemy $2x = 156^\circ$ – pamiętaj podzielić jeszcze przez $2$!'
    explanation: |
      Oznaczamy mniejszy kąt przez $x$, a większy przez $x + 24^\circ$. Suma kątów przyległych wynosi $180^\circ$:

      $$
      x + (x + 24^\circ) = 180^\circ
      $$

      $$
      2x + 24^\circ = 180^\circ
      $$

      $$
      2x = 156^\circ
      $$

      $$
      x = 78^\circ
      $$

      Większy kąt ma $78^\circ + 24^\circ = 102^\circ$. Sprawdzenie: $78^\circ + 102^\circ = 180^\circ$.
```

## Podsumowanie

- Rodzaje kątów od najmniejszego do największego: **ostry** (od $0^\circ$ do $90^\circ$), **prosty** ($90^\circ$), **rozwarty** (od $90^\circ$ do $180^\circ$), **półpełny** ($180^\circ$), **wklęsły** (od $180^\circ$ do $360^\circ$), **pełny** ($360^\circ$). Kąty do $180^\circ$ to **kąty wypukłe**.
- **Kąty przyległe** leżą obok siebie przy jednej prostej i zawsze dają w sumie **$180^\circ$**.
- **Kąty wierzchołkowe** leżą naprzeciwko siebie przy skrzyżowaniu dwóch prostych i zawsze są **równe**.
- Gdy dwie **proste równoległe** przecina trzecia prosta, powstają równe **kąty odpowiadające** (litera F) oraz równe **kąty naprzemianległe** (litera Z) – dzięki temu ze znajomości jednego kąta wyznaczamy wszystkie pozostałe bez kątomierza!
