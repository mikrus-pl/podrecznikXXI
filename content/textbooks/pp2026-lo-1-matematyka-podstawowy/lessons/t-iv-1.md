---
title: "Trójkąty podobne w zadaniach"
requirements: ["VIII.8", "VIII.9"]
minutes: 45
status: szkic
goals:
  - 'zrozumiesz podobieństwo figur jako proporcjonalne skalowanie bez zniekształceń, w którym kąty się nie zmieniają, a wszystkie boki rosną w skali k,'
  - 'zastosujesz trzy cechy podobieństwa trójkątów (KK, BBB, BKB) oraz poprawnie ułożysz proporcje odpowiadających sobie boków,'
  - 'wyjaśnisz, dlaczego przy skali podobieństwa k obwód rośnie k razy, natomiast pole rośnie aż k² razy,'
  - 'rozwiążesz praktyczne zadania z podobieństwa: pomiar wysokości drzewa z cienia, skalę mapy oraz trójkąty w trapezie.'
keywords: [trójkąty podobne, skala podobieństwa, cechy podobieństwa, cecha KK, stosunek pól, twierdzenie Talesa]
---

## Powiększanie zdjęcia na ekranie – intuicja podobieństwa

Kiedy otwierasz zdjęcie na ekranie telefonu i powiększasz je dwoma palcami, obraz rośnie **równomiernie we wszystkich kierunkach**. Twarz na zdjęciu nie staje się spłaszczona ani rozciągnięta. Dzieje się tak z dwóch powodów:
1. Wszystkie **kąty** na zdjęciu pozostają dokładnie takie same.
2. Każda **odległość** (szerokość, wysokość, przekątna) rośnie dokładnie tyle samo razy – na przykład dwukrotnie albo trzykrotnie.

Dokładnie tak matematyka rozumie **figury podobne**. Dwa trójkąty są podobne (piszemy $\triangle ABC \sim \triangle A'B'C'$), gdy jeden jest wiernym powiększeniem lub pomniejszeniem drugiego (nawet po obróceniu lub odbiciu lustrzanym). Liczbę $k > 0$, mówiącą ile razy boki drugiego trójkąta są większe lub mniejsze od odpowiadających boków pierwszego, nazywamy **skalą podobieństwa**.

Uwaga: dodanie tej samej liczby do każdego boku **nie** daje figury podobnej – długości muszą się mnożyć przez tę samą skalę $k$! Ta zasada napędza mapy, plany architektoniczne i grafikę 3D, a za chwilę otworzy Ci drogę do twierdzenia Talesa i trygonometrii.

```recap
title: Zanim zaczniesz – trzy podstawy przydatne w tej lekcji
tabs:
  - label: Kąty przy prostych równoległych i w trapezie
    text: |
      Kąty wierzchołkowe (naprzeciw siebie przy przecięciu prostych) są równe. Kąty naprzemianległe przy prostych równoległych też są równe – to najczęstszy sposób na wykazanie podobieństwa w trapezie.
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/katy-i-przekatne-czworokatow
  - label: Ułamki i rozwiązywanie proporcji
    text: |
      Proporcja to równość dwóch ułamków, np. $\frac{H}{1{,}5} = \frac{12}{2}$. Aby wyznaczyć niewiadomą, mnożymy obie strony przez mianownik albo skracamy ułamki.
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc
  - label: Kwadraty i pierwiastki (k a k²)
    text: |
      Gdy znasz stosunek pól $k^2$, skalę podobieństwa $k$ odzyskujesz przez pierwiastkowanie (np. $k^2 = \frac{25}{9}$, więc $k = \frac{5}{3}$).
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki
```

## Trzy cechy podobieństwa trójkątów

W zadaniach z podobieństwa porównujemy **stosunki długości** (ilorazy odpowiadających sobie boków, np. $\frac{a'}{a}$) i układamy **proporcje** – czyli równości dwóch takich stosunków, na przykład $\frac{a'}{a} = \frac{b'}{b}$.

Żeby sprawdzić, czy dwa trójkąty są podobne, **nie musisz mierzyć wszystkich trzech boków i wszystkich trzech kątów**. Wystarczy spełnić jedną z trzech skróconych reguł – **cech podobieństwa trójkątów** (przypomnienie: **kąty wierzchołkowe** to kąty leżące naprzeciw siebie przy przecięciu dwóch prostych – są zawsze równe):

| cecha | pełna nazwa | co wystarczy sprawdzić? | kiedy przydaje się najbardziej? |
|---|---|---|---|
| **KK** | kąt–kąt | Dwa kąty jednego trójkąta są równe dwóm kątom drugiego (wtedy trzeci kąt też jest automatycznie równy, bo suma kątów w trójkącie to $180^\circ$). | **Numer 1 w zadaniach!** Trójkąty prostokątne, cienie, równoległe odcinki, trapezy. |
| **BBB** | bok–bok–bok | Stosunki długości wszystkich trzech par odpowiadających sobie boków są równe: $\frac{a'}{a} = \frac{b'}{b} = \frac{c'}{c} = k$. | Gdy znasz długości wszystkich boków obu trójkątów, ale żadnego kąta. |
| **BKB** | bok–kąt–bok | Dwie pary boków są proporcjonalne ($\frac{a'}{a} = \frac{b'}{b} = k$) **oraz** kąt zawarty **dokładnie między tymi bokami** jest równy w obu trójkątach. | Gdy masz wspólny kąt (albo kąty wierzchołkowe) i długości przyległych do niego boków. |

```callout
kind: uwaga
title: Najczęstszy błąd przy układaniu proporcji!
text: 'Zanim napiszesz ułamek $\frac{a_2}{a_1} = \frac{b_2}{b_1}$, upewnij się, że łączysz **odpowiadające sobie boki** – czyli boki leżące **naprzeciwko takich samych kątów**! Jeśli jeden trójkąt jest obrócony, nie sugeruj się tym, że oba boki leżą „na dole” rysunku. Zawsze podpisz równe kąty (np. $\alpha, \beta, \gamma$) i łącz boki leżące naprzeciw $\alpha$ z bokami naprzeciw $\alpha$.'
```

## Pułapka z polami: dlaczego pole rośnie k² razy, a nie k razy?

To jeden z ulubionych tematów zadań maturalnych – i jedno z najważniejszych praw geometrii. Pamiętaj różnicę między dwiema wielkościami: **obwód** to suma długości wszystkich boków (czyli długość brzegu figury), natomiast **pole** to wielkość powierzchni w jej wnętrzu.

Wyobraź sobie kwadratowy kafelek o boku $1\ \text{m}$ i polu $1\ \text{m}^2$.
- Jeśli **podwoisz** bok ($k = 2$), nowy kwadrat ma bok $2\ \text{m}$. Ile małych kafelków zmieści się w środku? Nie dwa, lecz **$2 \cdot 2 = 4$**!
- Jeśli **potroisz** bok ($k = 3$), w nowym kwadracie zmieści się aż **$3 \cdot 3 = 9$** małych kafelków!

To samo dzieje się w **każdej** figurze płaskiej – w tym w każdym trójkącie. Kiedy wszystkie boki trójkąta pomnożysz przez skalę $k$:
- podstawa rośnie $k$ razy ($a' = k \cdot a$),
- wysokość również rośnie $k$ razy ($h' = k \cdot h$),
- **obwód** (suma boków) rośnie **$k$ razy**: $\text{Obw}' = k \cdot \text{Obw}$,
- natomiast **pole** rośnie aż **$k^2$ razy**:

```derivation
title: 'Wyprowadzenie – pole trójkąta podobnego w skali $k$'
task: 'P'' = k^2 \cdot P'
idea: 'Zaczynamy od zwykłego wzoru na pole: połowa podstawy razy wysokość. W figurze podobnej w skali $k$ każdy odcinek jest $k$ razy dłuższy – także wysokość – więc w iloczynie czynnik $k$ pojawia się dwa razy.'
steps:
  - eq: 'P'' = \frac{1}{2} \cdot a'' \cdot h'''
    op: 'Wstawiamy $a'' = k \cdot a$ oraz $h'' = k \cdot h$'
    why: 'W figurze podobnej w skali $k$ każdy odcinek – podstawa, wysokość, każdy bok – jest dokładnie $k$ razy dłuższy niż w oryginale.'
  - eq: 'P'' = \frac{1}{2} \cdot (k \cdot a) \cdot (k \cdot h)'
    op: 'Zbieramy oba $k$ razem: $k \cdot k = k^2$'
    why: 'W iloczynie kolejność czynników i nawiasy nie mają znaczenia (przemienność i łączność mnożenia), więc oba $k$ wolno przestawić na przód.'
  - eq: 'P'' = k^2 \cdot \left(\frac{1}{2} a h\right)'
    op: 'W nawiasie rozpoznajemy pole $P$ trójkąta wyjściowego'
    why: '$\frac{1}{2} a h$ to dokładnie wzór na pole pierwszego trójkąta – zastępujemy go literą $P$.'
final: 'P'' = k^2 \cdot P'
result: 'Pole figury podobnej w skali $k$ jest **$k^2$ razy** większe (lub mniejsze) od pola oryginału.'
```

Sprawdź to teraz na interaktywnym kafelkowaniu dla kwadratu i trójkąta.

```scene
model: matematyka/podobienstwo-i-skala
title: Ile kopii oryginału mieści powiększenie?
caption: 'Suwak k powiększa figurę: każdy bok rośnie k razy. Powiększenie wykłada się kopiami oryginału (w trójkącie część kopii jest obrócona). Przycisk „Ułóż od nowa” powtarza układanie.'
height: 440
params: { tryb: kafelki }
controls:
  - id: figura
    label: Figura
    type: choice
    value: kwadrat
    options:
      - { value: kwadrat, label: kwadrat }
      - { value: trojkat, label: trójkąt }
  - { id: k, label: Skala k, type: slider, min: 1, max: 4, step: 1, value: 2 }
steps:
  - title: Kafelek 1 m × 1 m
    text: 'Oryginał to kwadratowy kafelek o boku $1\ \text{m}$. W skali $k = 1$ powiększenie jest po prostu tym samym kafelkiem.'
    state: { figura: kwadrat, k: 1 }
  - title: Podwój bok
    text: 'Skala $k = 2$: bok i obwód rosną dwa razy. A ile kafelków się zmieści? Nie dwa, tylko $2 \cdot 2 = 4$.'
    state: { figura: kwadrat, k: 2 }
  - title: Potrój bok
    text: 'Skala $k = 3$: obwód rośnie $3$ razy, a pole aż $3^2 = 9$ razy – tyle kopii oryginału wypełnia powiększenie.'
    state: { figura: kwadrat, k: 3 }
  - title: Trójkąt też
    text: 'Trójkąt równoboczny o boku $1\ \text{m}$ w skali $k = 2$ to $4$ takie same trójkąty – jeden z nich jest obrócony „do góry nogami”.'
    state: { figura: trojkat, k: 2 }
  - title: Pole rośnie k² razy
    text: 'W skali $k = 3$ mieści się $9$ trójkątów. Długości rosną $k$ razy, pola – $k^2$ razy. Sprawdź $k = 4$ suwakiem.'
    focus: pole
    state: { figura: trojkat, k: 3 }
parts:
  - id: oryginal
    name: Oryginał
    text: 'Figura o boku $1\ \text{m}$ – to nią wykładamy powiększenie.'
  - id: powiekszenie
    name: Powiększenie w skali k
    text: 'Każdy bok jest $k$ razy dłuższy, kąty się nie zmieniły – figura podobna do oryginału.'
  - id: kopie
    name: Kopie oryginału
    text: 'Układane jedna po drugiej. Ich liczba to stosunek pól: $k \cdot k = k^2$.'
  - id: obwod
    name: Bok i obwód
    text: 'Długości rosną dokładnie $k$ razy – także obwód.'
  - id: pole
    name: Pole
    text: 'Pole rośnie $k^2$ razy. Pułapka: przy $k = 3$ pole rośnie $9$ razy, a nie $3$.'
```

```callout
kind: ciekawostka
title: Paradoks pizzerii – jak nie przepłacić za pizzę?
text: 'Pizzeria sprzedaje pizzę o średnicy $20\ \text{cm}$ za $25\ \text{zł}$ oraz dużą pizzę o średnicy $40\ \text{cm}$ za $55\ \text{zł}$. Średnica wzrosła $k = 2$ razy, a cena tylko nieco ponad dwukrotnie. Ile razy więcej pizzy dostajesz? Koła są zawsze figurami podobnymi, więc powierzchnia rośnie **$k^2 = 4$ razy** (bo $2^2 = 4$)! Jedna duża pizza $40\ \text{cm}$ to tyle samo jedzenia co **cztery** małe pizze $20\ \text{cm}$ (które kosztowałyby $100\ \text{zł}$).'
```

## Trzy klasyczne sytuacje z zadań

### 1. Mierzenie wysokości drzewa lub wieży z cienia (metoda Talesa)

Według przekazu historycznego starożytny grecki matematyk i filozof Tales z Miletu (VI w. p.n.e.) zmierzył wysokość wielkiej piramidy Cheopsa bez wspinania się na nią – wystarczył zwykły kij i słońce!

Ponieważ Słońce znajduje się niezwykle daleko, jego promienie padają na Ziemię równolegle. Dlatego słupek i jego cień tworzą z promieniem słonecznym trójkąt prostokątny **podobny (cecha KK!)** do trójkąta utworzonego przez drzewo i cień drzewa. Zobacz ten pomiar krok po kroku na interaktywnym rysunku.

```scene
model: matematyka/podobienstwo-i-skala
title: Cień Talesa
caption: 'Słońce jest tak daleko, że jego promienie padają równolegle. Rysunek w skali (metry). Suwak „Etap” odsłania kolejne kroki rozwiązania.'
height: 440
params: { tryb: cien }
controls:
  - id: przyklad
    label: Przykład
    type: choice
    value: drzewo
    options:
      - { value: drzewo, label: kij i drzewo }
      - { value: latarnia, label: osoba i latarnia }
  - { id: etap, label: Etap rozwiązania, type: slider, min: 0, max: 3, step: 1, value: 0 }
steps:
  - title: Dwa cienie w tej samej chwili
    text: 'Słupek o wysokości $1{,}5\ \text{m}$ rzuca cień $2\ \text{m}$, a drzewo – cień $12\ \text{m}$. Wysokości drzewa nie da się zmierzyć taśmą.'
    state: { przyklad: drzewo, etap: 0 }
  - title: Dwa trójkąty prostokątne
    text: 'Wysokość, cień i promień tworzą trójkąt prostokątny. Promienie są równoległe, więc kąt $\alpha$ przy końcu cienia jest w obu trójkątach ten sam. Kąt prosty i kąt $\alpha$ – to cecha **KK**.'
    state: { przyklad: drzewo, etap: 1 }
  - title: Skala z cieni
    text: 'Cień drzewa jest $\frac{12}{2} = 6$ razy dłuższy, więc skala podobieństwa to $k = 6$. Mały trójkąt powiększony $6$ razy nakrywa duży.'
    state: { przyklad: drzewo, etap: 2 }
  - title: Wysokość drzewa
    text: 'Wysokość też rośnie $6$ razy: $H = 1{,}5 \cdot 6 = 9\ \text{m}$.'
    state: { przyklad: drzewo, etap: 3 }
  - title: Twoja kolej
    text: 'Osoba o wzroście $1{,}8\ \text{m}$ rzuca cień $2{,}4\ \text{m}$, a latarnia – $10\ \text{m}$ (Zadanie 1 niżej). Policz wysokość latarni, a potem sprawdź wynik suwakiem „Etap”.'
    state: { przyklad: latarnia, etap: 0 }
parts:
  - id: slonce
    name: Słońce i promienie
    text: 'Słońce jest bardzo daleko, więc promienie (przerywane linie) są do siebie równoległe.'
  - id: kij
    name: Słupek (osoba)
    text: 'Znana wysokość – mały trójkąt.'
  - id: cien-kija
    name: Cień słupka
    text: 'Długość zmierzona taśmą.'
  - id: drzewo
    name: Drzewo (latarnia)
    text: 'Szukana wysokość $H$ – duży trójkąt.'
  - id: cien-drzewa
    name: Cień drzewa
    text: 'Też do zmierzenia taśmą. Stosunek cieni to skala podobieństwa.'
  - id: katy
    name: Równe kąty
    text: 'Kąt prosty przy ziemi i ten sam kąt padania promieni – cecha KK.'
  - id: skala
    name: Mały trójkąt powiększony k razy
    text: 'Skala $k$ = cień drzewa : cień słupka. Powiększony mały trójkąt pokrywa się z dużym.'
  - id: wynik
    name: Proporcja i wynik
    text: '$\frac{H}{h} = \frac{S}{s} = k$, więc $H = h \cdot k$.'
```

```derivation
title: 'Przykład – wysokość drzewa z długości cienia'
intro: 'Słupek o wysokości $1{,}5\ \text{m}$ rzuca cień długości $2\ \text{m}$. W tej samej chwili pobliskie drzewo rzuca cień długości $12\ \text{m}$. Obliczmy wysokość $H$ drzewa.'
idea: 'Promienie słoneczne padają równolegle, więc słupek z cieniem i drzewo z cieniem tworzą trójkąty prostokątne podobne (cecha KK). W figurach podobnych każdy odcinek zmienia się tyle samo razy – ile razy dłuższy cień, tyle razy wyższe drzewo.'
steps:
  - eq: '\frac{H}{1{,}5} = \frac{12}{2}'
    op: 'Prawa strona: $\frac{12}{2} = 6$ – to skala podobieństwa $k$'
    why: 'Cień drzewa jest $6$ razy dłuższy od cienia słupka. Skala jest ta sama dla każdej pary odpowiadających sobie odcinków, więc drzewo jest też $6$ razy wyższe od słupka.'
  - eq: '\frac{H}{1{,}5} = 6'
    op: 'Mnożymy obie strony przez $1{,}5$'
    why: 'Po lewej $H$ jest dzielone przez $1{,}5$ – mnożenie przez $1{,}5$ cofa to dzielenie. Robimy to po obu stronach, żeby zachować równość.'
  - eq: 'H = 1{,}5 \cdot 6'
final: 'H = 9\ \text{m}'
result: 'Drzewo ma wysokość **$9\ \text{m}$**.'
```

### 2. Skala mapy (odległość kontra powierzchnia)

```derivation
title: 'Przykład – odległość i powierzchnia na mapie w skali $1 : 50\,000$'
intro: 'Sprawdźmy, jakim wymiarom w terenie odpowiadają droga o długości $4\ \text{cm}$ oraz jezioro o powierzchni $4\ \text{cm}^2$ na mapie w skali $1 : 50\,000$.'
idea: 'Skala $1 : 50\,000$ znaczy: każdy odcinek w terenie jest $50\,000$ razy dłuższy niż na mapie. Długości mnożymy przez skalę, a pola – przez kwadrat skali, bo pole to długość razy szerokość i oba wymiary rosną.'
parts:
  - label: 'a) droga'
    task: '4\ \text{cm na mapie}'
    steps:
      - eq: '1\ \text{cm na mapie} \leftrightarrow 50\,000\ \text{cm w terenie}'
        op: 'Zamieniamy centymetry na metry, a potem na kilometry'
        why: '$1\ \text{m} = 100\ \text{cm}$, więc $50\,000\ \text{cm} = 500\ \text{m}$; $1\ \text{km} = 1\,000\ \text{m}$, więc $500\ \text{m} = 0{,}5\ \text{km}$.'
      - eq: '1\ \text{cm na mapie} \leftrightarrow 0{,}5\ \text{km w terenie}'
        op: 'Mnożymy przez $4$'
        why: 'Droga na mapie to $4$ takie centymetry, a każdy z nich odpowiada $0{,}5\ \text{km}$ – długości przeliczamy wprost przez skalę.'
    final: '4 \cdot 0{,}5\ \text{km} = 2\ \text{km}'
  - label: 'b) jezioro'
    task: '4\ \text{cm}^2\ \text{na mapie}'
    steps:
      - eq: '1\ \text{cm}^2\ \text{na mapie} \leftrightarrow (0{,}5\ \text{km})^2\ \text{w terenie}'
        op: 'Podnosimy do kwadratu: $0{,}5 \cdot 0{,}5 = 0{,}25$'
        why: '$1\ \text{cm}^2$ to kwadracik o boku $1\ \text{cm}$. W terenie każdy jego bok ma $0{,}5\ \text{km}$, więc jego pole to $0{,}5\ \text{km} \cdot 0{,}5\ \text{km}$ – a nie $0{,}5\ \text{km}^2$.'
      - eq: '1\ \text{cm}^2\ \text{na mapie} \leftrightarrow 0{,}25\ \text{km}^2\ \text{w terenie}'
        op: 'Mnożymy przez $4$'
    final: '4 \cdot 0{,}25\ \text{km}^2 = 1\ \text{km}^2'
result: 'Droga ma w terenie długość **$2\ \text{km}$**, a jezioro – powierzchnię **$1\ \text{km}^2$** (a nie $2\ \text{km}^2$!), bo pole przeliczamy przez kwadrat skali.'
```

### 3. Trójkąty podobne w trapezie
Narysuj dowolny **trapez** (czworokąt mający parę boków równoległych nazywanych **podstawami**) o podstawach $AB$ i $CD$, a następnie poprowadź obie jego **przekątne** (odcinki łączące przeciwległe wierzchołki), które przecinają się w punkcie $S$. Powstają dwa trójkąty: dolny $\triangle ABS$ i górny $\triangle CDS$.
- Kąty przy wierzchołku $S$ są **kątami wierzchołkowymi** (leżą naprzeciw siebie przy przecięciu dwóch prostych), więc są równe.
- Ponieważ podstawy są równoległe (piszemy $AB \parallel CD$), kąty $\angle SAB$ i $\angle SCD$ są **kątami naprzemianległymi** (leżą po przeciwnych stronach przekątnej między prostymi równoległymi), więc też są równe.

Na mocy cechy **KK** trójkąty $\triangle ABS$ i $\triangle CDS$ są **zawsze podobne**! Skala podobieństwa jest od razu równa stosunkowi długości podstaw: $k = \frac{\lvert AB \rvert}{\lvert CD \rvert}$ (pionowe kreski $\lvert AB \rvert$ oznaczają długość odcinka $AB$). Dzięki temu błyskawicznie wyznaczasz fragmenty przekątnych oraz stosunek pól tych dwóch trójkątów ($\frac{P_{ABS}}{P_{CDS}} = k^2$).

```steps
title: Plan rozwiązywania każdego zadania z podobieństwa
steps:
  - icon: 1️⃣
    title: Znajdź parę trójkątów i udowodnij podobieństwo
    text: 'Szukaj przede wszystkim kątów prostych, wspólnego kąta, kątów wierzchołkowych i równoległych prostych (cecha KK). Jeśli masz same boki, sprawdź proporcje (BBB).'
  - icon: 2️⃣
    title: Zaznacz odpowiadające sobie boki
    text: 'Dopasuj boki leżące naprzeciw równych kątów (albo najkrótszy z najkrótszym, najdłuższy z najdłuższym).'
  - icon: 3️⃣
    title: Ułóż proporcję i sprawdź, czy pytanie dotyczy długości, czy pola
    text: 'Dla długości boków, wysokości i obwodów używasz skali $k$. Dla pól powierzchni ZAWSZE używasz kwadratu skali $k^2$!'
done: Ten 3-etapowy schemat załatwia niemal każde zadanie geometryczne z podobieństwa!
```

## Ćwiczenia praktyczne

```match
title: Połącz sytuację ze skalą podobieństwa lub cechą
pairs:
  - { left: 'Boki trójkąta zwiększono 3 razy – ile razy wzrosło jego pole?', right: '9 razy (bo k² = 3²)' }
  - { left: 'Boki trójkąta zwiększono 3 razy – ile razy wzrósł jego obwód?', right: '3 razy (bo skala to k = 3)' }
  - { left: 'Pole trójkąta wzrosło 16 razy – ile razy wzrosły jego boki?', right: '4 razy (bo √16 = 4)' }
  - { left: 'Dwa trójkąty prostokątne mają po jednym równym kącie ostrym 37°.', right: 'Podobne z cechy KK' }
  - { left: 'Trójkąty o bokach 3, 4, 5 oraz 6, 8, 10.', right: 'Podobne z cechy BBB w skali k = 2' }
```

```reveal
title: 'Zadanie 1: Wysokość latarni z cienia'
prompt: 'Osoba o wzroście $1{,}8\ \text{m}$ stoi w słoneczny dzień obok latarni i rzuca cień długości $2{,}4\ \text{m}$. W tym samym momencie cień latarni ma długość $10\ \text{m}$. Oblicz wysokość latarni.'
hint: 'Ułóż proporcję: stosunek wysokości latarni do wzrostu osoby równa się stosunkowi długości ich cieni.'
idea: 'Oznaczmy wysokość latarni przez $H$. Promienie słońca padają równolegle, więc osoba z cieniem i latarnia z cieniem tworzą trójkąty prostokątne podobne (cecha KK). Ile razy dłuższy cień, tyle razy wyższy przedmiot – stąd proporcja.'
steps:
  - eq: '\frac{H}{1{,}8} = \frac{10}{2{,}4}'
    op: 'Mnożymy obie strony przez $1{,}8$'
    why: 'Po lewej $H$ jest dzielone przez $1{,}8$ – mnożenie przez $1{,}8$ cofa to dzielenie. Po prawej robimy to samo, żeby równość została zachowana.'
  - eq: 'H = \frac{10 \cdot 1{,}8}{2{,}4}'
    op: 'W liczniku $10 \cdot 1{,}8 = 18$'
  - eq: 'H = \frac{18}{2{,}4}'
    op: 'Mnożymy licznik i mianownik przez $10$'
    why: 'Pomnożenie góry i dołu przez tę samą liczbę nie zmienia wartości ułamka, a usuwa przecinek z mianownika – łatwiej wtedy skracać bez kalkulatora.'
  - eq: 'H = \frac{180}{24}'
    op: 'Skracamy przez $12$: $\frac{180}{24} = \frac{15}{2}$'
final: 'H = 7{,}5\ \text{m}'
result: 'Latarnia ma wysokość **$7{,}5\ \text{m}$**.'
```

```reveal
title: 'Zadanie 2: Pola i obwody trójkątów podobnych'
prompt: 'Trójkąt $T_1$ ma obwód $20\ \text{cm}$ i pole $18\ \text{cm}^2$. Trójkąt $T_2$ jest do niego podobny, a jego pole wynosi $50\ \text{cm}^2$. Oblicz obwód trójkąta $T_2$.'
hint: 'Ze stosunku pól $\frac{P_2}{P_1}$ wyznacz najpierw $k^2$, potem spierwiastkuj, aby dostać skalę $k$, i dopiero wtedy pomnóż obwód przez $k$.'
idea: 'W figurach podobnych w skali $k$ długości – także obwód – zmieniają się $k$ razy, a pola $k^2$ razy. Ze stosunku pól wyznaczamy więc $k^2$, pierwiastkujemy i dopiero skalą $k$ mnożymy obwód.'
steps:
  - eq: 'k^2 = \frac{P_2}{P_1} = \frac{50}{18}'
    op: 'Skracamy ułamek przez $2$'
    why: 'Pole to iloczyn dwóch długości (np. $\frac{1}{2} \cdot a \cdot h$), a każda z nich rośnie $k$ razy – dlatego pola mają się do siebie jak $k \cdot k = k^2$. Po skróceniu licznik i mianownik okażą się kwadratami.'
  - eq: 'k^2 = \frac{25}{9}'
    op: 'Pierwiastkujemy; skala jest dodatnia'
    why: '$25 = 5^2$ i $9 = 3^2$, więc $\left(\frac{5}{3}\right)^2 = \frac{25}{9}$. Ujemne $-\frac{5}{3}$ odrzucamy – skala to stosunek długości, a długości są dodatnie.'
  - eq: 'k = \sqrt{\frac{25}{9}} = \frac{5}{3}'
    op: 'Mnożymy obwód trójkąta $T_1$ przez skalę $k$'
    why: 'Obwód to suma długości boków, a każdy bok rośnie $k$ razy – więc obwód też rośnie $k$ razy, a nie $k^2$ razy jak pole.'
  - eq: '\text{Obw}_2 = \frac{5}{3} \cdot 20 = \frac{100}{3}\ \text{cm}'
    op: 'Wyłączamy całości: $100 = 3 \cdot 33 + 1$'
final: '\text{Obw}_2 = 33\frac{1}{3}\ \text{cm}'
```

```reveal
title: 'Zadanie 3: Przekątne w trapezie'
prompt: 'W trapezie $ABCD$ podstawy mają długości $\lvert AB \rvert = 12\ \text{cm}$ oraz $\lvert CD \rvert = 4\ \text{cm}$. Przekątne przecinają się w punkcie $S$, a pole trójkąta $CDS$ wynosi $5\ \text{cm}^2$. Oblicz pole trójkąta $ABS$.'
hint: 'Trójkąty $ABS$ i $CDS$ są podobne (cecha KK). Znajdź skalę podobieństwa ze stosunku podstaw, a potem podnieś ją do kwadratu!'
idea: 'Podstawy trapezu są równoległe, więc przy przekątnych powstają równe kąty naprzemianległe, a kąty przy $S$ są wierzchołkowe – trójkąty $ABS$ i $CDS$ są podobne (cecha KK). Skalę odczytujemy ze stosunku odpowiadających sobie boków, czyli podstaw, a pola mają się jak kwadrat skali.'
steps:
  - eq: 'k = \frac{\lvert AB \rvert}{\lvert CD \rvert} = \frac{12}{4} = 3'
    op: 'Podnosimy skalę do kwadratu'
    why: 'Pytamy o pole, a pole to iloczyn dwóch długości – każda jest $3$ razy większa, więc pole jest $3 \cdot 3$ razy większe.'
  - eq: 'k^2 = 3^2 = 9'
    op: 'Mnożymy pole trójkąta $CDS$ przez $9$'
  - eq: 'P_{ABS} = 9 \cdot 5\ \text{cm}^2'
final: 'P_{ABS} = 45\ \text{cm}^2'
```

## Sprawdź się

```quiz
title: Sprawdź się – trójkąty podobne
questions:
  - question: 'Trójkąt o bokach $4, 6, 8$ jest podobny do trójkąta, którego najkrótszy bok ma długość $10$. Jaką długość ma najdłuższy bok większego trójkąta?'
    options:
      - text: '$20$'
        correct: true
      - text: '$14$'
        feedback: 'W podobieństwie boki się **mnoży** przez skalę, a nie dodaje tę samą liczbę ($+6$)! Skala wynosi $\frac{10}{4} = 2{,}5$, więc najdłuższy bok to $8 \cdot 2{,}5 = 20$.'
      - text: '$16$'
        feedback: 'Policz dokładnie skalę z najkrótszych boków: $\frac{10}{4} = 2{,}5$. Teraz pomnóż $8 \cdot 2{,}5 = 20$.'
      - text: '$18$'
        feedback: 'Najkrótszy bok wzrósł $2{,}5$ razy, więc najdłuższy również musi wzrosnąć $2{,}5$ razy: $8 \cdot 2{,}5 = 20$.'
  - question: 'Jeśli wszystkie boki trójkąta zwiększymy $5$ razy, to jego pole:'
    options:
      - text: 'wzrośnie $25$ razy.'
        correct: true
      - text: 'wzrośnie $5$ razy.'
        feedback: '$5$ razy wzrośnie obwód, natomiast pole rośnie z kwadratem skali, czyli $5^2 = 25$ razy.'
      - text: 'wzrośnie $10$ razy.'
        feedback: 'Podnosimy skalę do kwadratu ($5^2 = 25$), a nie mnożymy przez $2$.'
  - question: 'Która para trójkątów NA PEWNO jest podobna?'
    options:
      - text: 'Trójkąt o kątach $40^\circ$ i $65^\circ$ oraz trójkąt o kątach $65^\circ$ i $75^\circ$.'
        correct: true
      - text: 'Trójkąt równoramienny o kącie $50^\circ$ oraz trójkąt o kątach $50^\circ$ i $70^\circ$.'
        feedback: 'Nie wiadomo, czy w trójkącie równoramiennym kąt $50^\circ$ leży przy podstawie ($50^\circ, 50^\circ, 80^\circ$), czy przy wierzchołku ($50^\circ, 65^\circ, 65^\circ$) – w żadnym z przypadków nie dostaniesz $70^\circ$!'
      - text: 'Dwa dowolne trójkąty prostokątne.'
        feedback: 'Kąt prosty to tylko jeden równy kąt. Do cechy KK potrzeba jeszcze drugiego równego kąta.'
  - question: 'W dwóch trójkątach podobnych stosunek pól wynosi $49 : 9$. Jaki jest stosunek ich obwodów?'
    options:
      - text: '$7 : 3$'
        correct: true
      - text: '$49 : 9$'
        feedback: 'Stosunek obwodów równa się skali $k$, a nie $k^2$. Wyciągnij pierwiastek z $\frac{49}{9}$!'
      - text: '$24{,}5 : 4{,}5$'
        feedback: 'Aby z $k^2$ przejść do $k$, wyciągamy pierwiastek kwadratowy ($\sqrt{49} = 7, \sqrt{9} = 3$), a nie dzielimy przez $2$.'
  - question: 'Na mapie w skali $1 : 20\,000$ park zajmuje prostokąt o polu $3\ \text{cm}^2$. Jaką powierzchnię ma ten park w terenie (w hektarach, pamiętając że $1\ \text{ha} = 10\,000\ \text{m}^2$)?'
    options:
      - text: '$12\ \text{ha}$'
        correct: true
      - text: '$6\ \text{ha}$'
        feedback: '$1\ \text{cm}$ na mapie to $200\ \text{m}$ w terenie, więc $1\ \text{cm}^2$ odpowiada polu $40\,000\ \text{m}^2$, czyli $4\ \text{ha}$. Dla $3\ \text{cm}^2$ dostajemy $3 \cdot 4 = 12\ \text{ha}$.'
      - text: '$0{,}6\ \text{ha}$'
        feedback: 'Pamiętaj, że przy powierzchni skalę trzeba podnieść do kwadratu: $1\ \text{cm}^2$ odpowiada polu $(200\ \text{m})^2 = 40\,000\ \text{m}^2$, czyli $4\ \text{ha}$.'
```

## Podsumowanie

- Dwa trójkąty są **podobne**, gdy mają równe odpowiadające sobie kąty, a wszystkie boki jednego są $k$ razy dłuższe od odpowiadających boków drugiego ($k$ to **skala podobieństwa**).
- Podobieństwo wykazujemy jedną z trzech cech: **KK** (dwa równe kąty – najczęstsza!), **BBB** (wszystkie boki w tej samej proporcji) lub **BKB** (dwie pary boków proporcjonalne i równy kąt między nimi).
- Układając proporcję, zawsze łącz boki leżące **naprzeciw równych kątów**.
- Jeśli skala podobieństwa wynosi $k$, to długości boków, wysokości i **obwody** rosną **$k$ razy**, natomiast **pola powierzchni** rosną **$k^2$ razy**.
- Podobieństwo trójkątów pozwala mierzyć niedostępne wysokości z cienia, przeliczać powierzchnie na mapach i szybko rozwiązywać zadania z trapezami oraz prostymi równoległymi.
