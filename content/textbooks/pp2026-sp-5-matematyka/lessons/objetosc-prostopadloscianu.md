---
title: "Objętość prostopadłościanu, brył złożonych i litry"
requirements: ["kl4-6.4.22", "kl4-6.2.5", "kl4-6.2.6"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, dlaczego objętość prostopadłościanu liczymy jako iloczyn długości, szerokości i wysokości (układanie kostek warstwami),
  - 'przeliczysz jednostki objętości i pojemności: mm³, cm³, dm³, m³, mililitry i litry (w tym 1 dm³ = 1000 cm³ = 1 l),'
  - obliczysz objętość brył zbudowanych z kilku prostopadłościanów metodą podziału lub dopełniania.
keywords: [objętość, prostopadłościan, sześcian, centymetr sześcienny, decymetr sześcienny, metr sześcienny, litr, mililitr, bryła złożona]
---

## Ile miejsca jest w środku pudełka?

W poprzedniej lekcji sprawdziliśmy, ile szkła potrzeba na ścianki akwarium. Teraz Igor i Lena stają przed drugim, równie ważnym pytaniem: **ile wody zmieści się w środku**?

Powierzchnia ścianek to **pole powierzchni** (mierzone kwadratami, np. $\text{cm}^2$). Natomiast ilość miejsca wewnątrz bryły to jej **objętość**. Nie mierzymy jej płaskimi kwadratami, tylko małymi **sześcianami jednostkowymi** – kostkami o krawędzi $1\text{ cm}$, $1\text{ dm}$ albo $1\text{ m}$.

```callout
kind: definicja
title: Sześcian jednostkowy i objętość
text: '**Centymetr sześcienny** ($1\text{ cm}^3$) to objętość sześcianu o krawędzi $1\text{ cm}$ (wielkości drobnej kostki cukru). **Objętość bryły** ($V$, od łacińskiego słowa *volumen*) informuje, ile takich jednakowych kostek jednostkowych mieści się dokładnie w jej wnętrzu.'
```

## Układamy kostki 1 cm³ warstwa po warstwie

Wyobraź sobie przezroczyste pudełko o długości **$5\text{ cm}$**, szerokości **$3\text{ cm}$** i wysokości **$4\text{ cm}$**. Wypełniamy je kostkami $1\text{ cm}^3$ jak klockami.

```scene
model: matematyka/kostki-objetosci
title: Pudełko wypełniane kostkami 1 cm³
caption: Przejdź przewodnik, a potem zmieniaj wymiary pudełka i dokładaj warstwy. Jedna żółta kostka to 1 cm³.
height: 470
controls:
  - { id: warstwy, label: Ułożone warstwy, type: slider, min: 0, max: 6, step: 1, value: 0 }
  - { id: a, label: Długość, type: slider, min: 1, max: 8, step: 1, value: 5, unit: cm }
  - { id: b, label: Szerokość, type: slider, min: 1, max: 6, step: 1, value: 3, unit: cm }
  - { id: c, label: Wysokość, type: slider, min: 1, max: 6, step: 1, value: 4, unit: cm }
steps:
  - title: Puste pudełko
    text: 'Przezroczyste pudełko ma wymiary **5 cm × 3 cm × 4 cm**. Ile kostek o krawędzi 1 cm zmieści się w środku?'
    state: { a: 5, b: 3, c: 4, warstwy: 0, czesc: brak }
  - title: Jeden rządek
    text: 'Wzdłuż krawędzi o długości 5 cm staje równo **5 kostek**.'
    state: { a: 5, b: 3, c: 4, warstwy: 0, czesc: rzad }
  - title: Cała dolna warstwa
    text: 'Pudełko ma szerokość 3 cm, więc na dnie mieszczą się 3 takie rządki: **5 · 3 = 15 kostek**. To tyle, ile kratek ma dno – pole podstawy to 15 cm².'
    state: { a: 5, b: 3, c: 4, warstwy: 1, czesc: brak }
  - title: Druga warstwa
    text: 'Na pierwszej warstwie kładziemy drugą, taką samą. Kostek jest już 15 · 2 = 30.'
    state: { a: 5, b: 3, c: 4, warstwy: 2, czesc: brak }
  - title: Do pełna
    text: 'Wysokość 4 cm to **4 warstwy** po 15 kostek: 15 · 4 = **60 kostek**. Objętość pudełka to 60 cm³, czyli 5 · 3 · 4.'
    state: { a: 5, b: 3, c: 4, warstwy: 4, czesc: brak }
  - title: Twoja kolej
    text: 'Ustaw pudełko 8 cm × 5 cm × 3 cm i układaj warstwy. Ile kostek jest w jednej warstwie, a ile w całym pudełku?'
    state: { a: 8, b: 5, c: 3, warstwy: 1, czesc: brak }
parts:
  - id: kostki
    name: Kostki jednostkowe
    text: 'Każda kostka ma krawędź 1 cm i objętość **1 cm³**. Objętość bryły to liczba takich kostek, które ją wypełniają.'
  - id: warstwa
    name: Warstwa
    text: 'W jednej warstwie jest tyle kostek, ile kratek ma dno: **długość · szerokość**.'
  - id: pudelko
    name: Pudełko
    text: 'Warstw mieści się tyle, ile centymetrów ma wysokość. Stąd wzór: objętość = długość · szerokość · wysokość.'
```

```steps
title: Skąd bierze się wzór na objętość prostopadłościanu?
steps:
  - icon: 🧱
    title: 'Krok 1: Jeden rządek przy dłuższym boku'
    text: 'Wzdłuż krawędzi o długości $5\text{ cm}$ ustawiamy równo **$5$ kostek** jedna obok drugiej.'
  - icon: 🟦
    title: 'Krok 2: Cała dolna warstwa (dno)'
    text: 'Pudełko ma szerokość $3\text{ cm}$, więc na dnie zmieszczą się dokładnie **$3$ takie rządki**. Cała pierwsza warstwa liczy $5 \cdot 3 = \mathbf{15}$ **kostek** (zauważ, że $15\text{ cm}^2$ to pole podstawy!).'
  - icon: 🗼
    title: 'Krok 3: Stawiamy kolejne warstwy w górę'
    text: 'Pudełko ma wysokość $4\text{ cm}$, więc ułożymy na sobie **$4$ identyczne warstwy** po $15$ kostek każda. Razem zmieści się $15 \cdot 4 = \mathbf{60}$ **kostek**, czyli objętość wynosi $60\text{ cm}^3$.'
  - icon: ✨
    title: 'Gotowy wzór – teraz wiesz, dlaczego działa!'
    text: 'Objętość prostopadłościanu o krawędziach $a$, $b$, $c$ (w tej samej jednostce!) to $V = a \cdot b \cdot c$. Dla **sześcianu** o krawędzi $a$ mamy $V = a \cdot a \cdot a = a^3$.'
done: Teraz pamiętam to obrazowo!
```

## Dlaczego 1 dm³ to dokładnie 1000 cm³ i dokładnie 1 litr?

Wielu osobom wydaje się na pierwszy rzut oka, że skoro $1\text{ dm} = 10\text{ cm}$, to $1\text{ dm}^3$ powinno być równe $10\text{ cm}^3$. Sprawdźmy to na kostkach!

```scene
model: matematyka/kostki-objetosci
title: Decymetr sześcienny i litr
caption: 'Najpierw kostki, potem woda z litrowego kartonu. Model w jednej skali: sześcian 10 × 10 × 10 cm i karton 10 × 5 × 20 cm.'
height: 480
params: { tryb: litr }
controls:
  - { id: warstwy, label: Warstwy kostek, type: slider, min: 0, max: 10, step: 1, value: 0 }
  - { id: woda, label: Wlana woda, type: slider, min: 0, max: 1000, step: 50, value: 0, unit: ml }
steps:
  - title: Sześcian o krawędzi 1 dm
    text: 'Krawędź ma 1 dm, czyli 10 cm. Czy zmieści się w nim tylko 10 kostek o krawędzi 1 cm? Sprawdźmy.'
    state: { warstwy: 0, woda: 0, czesc: brak }
  - title: Jeden rządek
    text: 'W jednym rządku na dnie mieści się **10 kostek**. A to dopiero początek.'
    state: { warstwy: 0, woda: 0, czesc: rzad }
  - title: Jedna warstwa
    text: 'Takich rządków jest na dnie 10. Pierwsza warstwa ma już **10 · 10 = 100 kostek**.'
    state: { warstwy: 1, woda: 0, czesc: brak }
  - title: Dziesięć warstw
    text: 'Do wysokości 10 cm wchodzi 10 warstw po 100 kostek. Razem **1000 kostek**: 1 dm³ = 1000 cm³, a nie 10 cm³.'
    state: { warstwy: 10, woda: 0, czesc: brak }
  - title: Litrowy karton
    text: 'Obok stoi karton o wymiarach 10 cm × 5 cm × 20 cm. Jego objętość to 10 · 5 · 20 = **1000 cm³** – dokładnie tyle samo. W kartonie jest 1 litr wody.'
    focus: karton
    camera: [4.6, 5.0, 8.2]
    target: [0.1, 1.0, 0.7]
    state: { warstwy: 10, woda: 0, czesc: brak }
  - title: Przelewamy połowę
    text: 'Zamiast kostek wlewamy do sześcianu wodę. Pół kartonu to **500 ml** – woda sięga do połowy, czyli zajmuje 500 cm³.'
    state: { warstwy: 10, woda: 500, czesc: brak }
  - title: Po same brzegi
    text: 'Cały litr wypełnia sześcian dokładnie po brzegi. **1 l = 1 dm³ = 1000 cm³**, a więc 1 ml = 1 cm³.'
    state: { warstwy: 10, woda: 1000, czesc: brak }
parts:
  - id: kostki
    name: Kostki 1 cm³
    text: 'W rządku 10, w warstwie 100, w całym sześcianie 1000.'
  - id: szescian
    name: Sześcian 1 dm³
    text: 'Sześcian o krawędzi 1 dm = 10 cm. Jego objętość to 10 · 10 · 10 = 1000 cm³.'
  - id: karton
    name: Litrowy karton
    text: 'Prostopadłościan 10 cm × 5 cm × 20 cm. Ma inny kształt niż sześcian, ale tę samą objętość: 1000 cm³.'
  - id: woda
    name: Woda
    text: 'Każde 100 ml wody podnosi poziom w sześcianie o 1 cm – to dokładnie jedna warstwa stu kostek.'
```

Zbuduj w myślach duży sześcian o krawędzi **$1\text{ dm} = 10\text{ cm}$**:
- W jednym rządku na dnie mieści się **$10$ kostek** $1\text{ cm}^3$.
- Takich rządków na dnie mieści się **$10$**, więc pierwsza warstwa ma już $10 \cdot 10 = \mathbf{100}$ **kostek**!
- A ile takich warstw wejdzie w górę aż do wysokości $10\text{ cm}$? Kolejne **$10$ warstw**!

Zatem w jednym decymetrze sześciennym mieści się dokładnie:

$$
1\text{ dm}^3 = 10 \cdot 10 \cdot 10\text{ cm}^3 = \mathbf{1000\text{ cm}^3}
$$

I tu kryje się najwygodniejsza zależność w całej matematyce: jeśli wlejesz wodę z typowego **litrowego kartonu mleka** do pustego sześcianu o krawędzi $1\text{ dm}$ ($10\text{ cm}$), wypełni go ona po same brzegi! Właśnie dlatego:

```callout
kind: zapamietaj
title: 'Złoty most między objętością a litrami'
text: |
  - $1\text{ litr (l)} = \mathbf{1\text{ dm}^3}$
  - $1\text{ dm}^3 = 1000\text{ cm}^3 = 1000\text{ ml}$
  - $1\text{ ml} = \mathbf{1\text{ cm}^3}$ (jedna malutka kosteczka to dokładnie $1\text{ ml}$ syropu na strzykawce!)
  - Wielki sześcian $1\text{ m} \times 1\text{ m} \times 1\text{ m}$ mieści $10 \cdot 10 \cdot 10 = 1000\text{ dm}^3$, czyli **$1000\text{ litrów}$**!
```

Sprawdź w tabeli, jak przeliczać wszystkie jednostki objętości i pojemności:

| Jednostka | Przeliczenie krok po kroku | Związek z litrami | Codzienny obraz |
|---|---|---|---|
| $1\text{ cm}^3$ | $10 \cdot 10 \cdot 10 = 1000\text{ mm}^3$ | $1\text{ cm}^3 = 1\text{ ml}$ | mała kostka cukru, $1\text{ ml}$ w strzykawce |
| $1\text{ dm}^3$ | $10 \cdot 10 \cdot 10 = 1000\text{ cm}^3$ | $1\text{ dm}^3 = 1\text{ l} = 1000\text{ ml}$ | litrowy karton soku lub mleka |
| $1\text{ m}^3$ | $10 \cdot 10 \cdot 10 = 1000\text{ dm}^3$ | $1\text{ m}^3 = 1000\text{ l}$ | ok. 5 pełnych wanien wody, duża paleta |

### Akwarium Igora – liczymy w decymetrach!

Akwarium Igora ma długość $60\text{ cm}$, szerokość $30\text{ cm}$ i wysokość $40\text{ cm}$. Jeśli chcemy podać pojemność w **litrach**, najwygodniej **od razu zamienić wymiary na decymetry**!

```derivation
title: Przykład – Pojemność akwarium Igora w litrach
intro: 'Sprawdzimy najpierw, ile litrów zmieści pełne akwarium, a potem – ile wody jest w środku, gdy od górnej krawędzi zostaje $5\text{ cm}$ luzu.'
steps:
  - label: 'Krok 1 – Zamieniamy wymiary z centymetrów na decymetry'
    eq: '\begin{aligned} 60\text{ cm} &= 6\text{ dm} \\ 30\text{ cm} &= 3\text{ dm} \\ 40\text{ cm} &= 4\text{ dm} \end{aligned}'
    op: 'Obliczamy objętość pełnego akwarium w $\text{dm}^3$'
    why: 'Ponieważ $1\text{ dm}^3 = 1\text{ l}$, wynik w decymetrach sześciennych od razu daje pojemność w litrach!'
  - label: 'Krok 2 – Objętość pełnego akwarium'
    eq: 'V_{\text{pełne}} = 6 \cdot 3 \cdot 4 = 72\text{ dm}^3'
    note: 'Pełne akwarium mieści dokładnie **$72\text{ litry}$**.'
    op: 'Odejmujemy $5\text{ cm}$ ($0{,}5\text{ dm}$) luzu od wysokości akwarium'
    why: 'Woda nie sięga po same brzegi, więc poziom wody ma mniejszą wysokość niż całe akwarium.'
  - label: 'Krok 3 – Wysokość słupa wody'
    eq: 'h = 4\text{ dm} - 0{,}5\text{ dm} = 3{,}5\text{ dm}'
    op: 'Mnożymy pole dna ($6 \cdot 3 = 18\text{ dm}^2$) przez wysokość wody ($3{,}5\text{ dm}$)'
    why: 'Długość i szerokość się nie zmieniają – zmienia się tylko wysokość.'
  - label: 'Krok 4 – Objętość nalanej wody'
    eq: 'V_{\text{wody}} = 18 \cdot 3{,}5 = 63\text{ dm}^3'
result: 'Pełne akwarium mieści **$72\text{ l}$**, a przy $5\text{ cm}$ luzu u góry znajduje się w nim dokładnie **$63\text{ l}$** wody.'
```

## Objętość brył złożonych z kilku prostopadłościanów

A co wtedy, gdy bryła ma kształt schodków, podium albo litery L? Działamy dokładnie tak samo jak przy polach figur złożonych – mamy dwie niezawodne strategie!

Wyobraź sobie drewniany stopień (schodki) o głębokości $4\text{ cm}$ i całkowitej długości $10\text{ cm}$. Niższa część ma wysokość $3\text{ cm}$, a na jej lewej połowie (o długości $5\text{ cm}$) stoi wyższy stopień podnoszący całość do $6\text{ cm}$.

```scene
model: matematyka/kostki-objetosci
title: Schodki z kostek – dwie metody
caption: Wybierz metodę i rozsuń części bryły. Każda kostka to 1 cm³.
height: 450
params: { tryb: schodki }
controls:
  - id: metoda
    label: Metoda
    type: choice
    value: podzial
    options:
      - { value: podzial, label: tnij i dodaj }
      - { value: dopelnienie, label: uzupełnij i odejmij }
  - { id: rozsun, label: Rozsuń części, type: slider, min: 0, max: 100, step: 5, value: 0, unit: "%" }
steps:
  - title: Drewniane schodki
    text: 'Bryła ma długość 10 cm i głębokość 4 cm. Niższa część ma wysokość 3 cm, a wyższa 6 cm. To nie jest prostopadłościan – ale da się z niego zrobić dwa.'
    state: { metoda: podzial, rozsun: 0 }
  - title: Tnij i dodaj
    text: 'Rozcinamy schodki poziomo. Dolna płyta ma **10 · 4 · 3 = 120 cm³**, górny stopień **5 · 4 · 3 = 60 cm³**.'
    state: { metoda: podzial, rozsun: 100 }
  - title: Razem
    text: 'Części wracają na miejsce: 120 + 60 = **180 cm³**.'
    state: { metoda: podzial, rozsun: 0 }
  - title: Uzupełnij
    text: 'Druga metoda: dokładamy różowe kostki tak, żeby powstał pełny blok **10 · 4 · 6 = 240 cm³**.'
    state: { metoda: dopelnienie, rozsun: 0 }
  - title: Odejmij
    text: 'Dołożona wnęka ma 5 · 4 · 3 = 60 cm³. Odejmujemy ją: 240 − 60 = **180 cm³**. Obie metody dają ten sam wynik.'
    state: { metoda: dopelnienie, rozsun: 100 }
parts:
  - id: plyta
    name: Dolna płyta
    text: 'Prostopadłościan 10 cm × 4 cm × 3 cm, czyli 120 kostek.'
  - id: stopien
    name: Górny stopień
    text: 'Prostopadłościan 5 cm × 4 cm × 3 cm, czyli 60 kostek.'
  - id: wneka
    name: Wycięta wnęka
    text: 'Miejsce, którego brakuje do pełnego bloku: 5 cm × 4 cm × 3 cm. Widać ją w metodzie „uzupełnij i odejmij”.'
```

```derivation
title: Strategia 1 – Podział (tnij i dodaj)
intro: 'Rozcinamy drewniane schodki poziomo na dwa zwykłe prostopadłościany: dolną płytę oraz górny stopień.'
steps:
  - label: 'Krok 1 – Objętość dolnej płyty ($10\text{ cm} \times 4\text{ cm} \times 3\text{ cm}$)'
    eq: 'V_1 = 10 \cdot 4 \cdot 3 = 120\text{ cm}^3'
    op: 'Obliczamy objętość górnego stopnia'
    why: 'Górny stopień ma długość $5\text{ cm}$, głębokość $4\text{ cm}$ i wysokość $6 - 3 = 3\text{ cm}$.'
  - label: 'Krok 2 – Objętość górnego stopnia ($5\text{ cm} \times 4\text{ cm} \times 3\text{ cm}$)'
    eq: 'V_2 = 5 \cdot 4 \cdot 3 = 60\text{ cm}^3'
    op: 'Dodajemy objętości obu rozdzielonych części'
    why: 'Części nie nakładają się na siebie, więc ich suma to objętość całych schodków.'
  - label: 'Krok 3 – Łączna objętość schodków'
    eq: 'V = 120 + 60 = 180\text{ cm}^3'
result: 'Metoda podziału daje wynik **$180\text{ cm}^3$**.'
```

```derivation
title: Strategia 2 – Dopełnianie (uzupełnij i odejmij)
intro: 'Wyobrażamy sobie pełny blok $10\text{ cm} \times 4\text{ cm} \times 6\text{ cm}$, z którego wycięto prawy górny narożnik ($5\text{ cm} \times 4\text{ cm} \times 3\text{ cm}$).'
steps:
  - label: 'Krok 1 – Objętość pełnego bloku'
    eq: 'V_{\text{całość}} = 10 \cdot 4 \cdot 6 = 240\text{ cm}^3'
    op: 'Obliczamy objętość wyciętej wnęki'
    why: 'Tę pustą przestrzeń dołożyliśmy tylko na chwilę, więc musimy poznać jej objętość, żeby ją odjąć.'
  - label: 'Krok 2 – Objętość wyciętej wnęki'
    eq: 'V_{\text{wnęka}} = 5 \cdot 4 \cdot 3 = 60\text{ cm}^3'
    op: 'Odejmujemy wnękę od pełnego bloku'
    why: 'Po usunięciu dołożonej wnęki zostaje dokładnie objętość naszych schodków.'
  - label: 'Krok 3 – Objętość schodków'
    eq: 'V = 240 - 60 = 180\text{ cm}^3'
result: 'Metoda dopełniania również daje **$180\text{ cm}^3$**!'
```

Obie metody dały identyczny wynik – możesz więc używać jednej do obliczenia, a drugiej do błyskawicznego sprawdzenia!

## Twoja kolej

```match
title: Połącz równe objętości i pojemności
pairs:
  - { left: '1 dm³', right: '1 litr (1000 cm³)' }
  - { left: '250 ml', right: '250 cm³ (ćwierć litra)' }
  - { left: '3,5 litra', right: '3500 cm³' }
  - { left: '2 m³', right: '2000 litrów' }
  - { left: '0,5 dm³', right: '500 ml' }
```

```order
title: Od najmniejszej do największej objętości
task: Uporządkuj podane objętości rosnąco (od najmniejszej do największej).
items:
  - '400 ml'
  - '0,8 dm³'
  - '1,5 litra'
  - '2400 cm³'
  - '0,01 m³'
```

```reveal
title: Zadanie 1 – karton soku jabłkowego
prompt: 'Karton soku jabłkowego ma kształt prostopadłościanu o podstawie $10\text{ cm} \times 5\text{ cm}$ i wysokości $20\text{ cm}$. Sprawdź obliczeniami, ile dokładnie litrów soku mieści się w tym kartonie.'
hint: 'Policz objętość w $\text{cm}^3$, a potem podziel przez $1000$ – albo od razu zamień wymiary na decymetry!'
steps:
  - label: 'Krok 1 – Obliczamy objętość kartonu w $\text{cm}^3$'
    eq: 'V = 10 \cdot 5 \cdot 20 = 1000\text{ cm}^3'
    op: 'Zamieniamy centymetry sześcienne na decymetry sześcienne (dzielimy przez $1000$)'
    why: 'Jeden decymetr sześcienny to dokładnie $1000\text{ cm}^3$, a $1\text{ dm}^3$ to dokładnie $1\text{ litr}$.'
  - label: 'Krok 2 – Przeliczamy na decymetry sześcienne i litry'
    eq: '1000\text{ cm}^3 = 1\text{ dm}^3 = 1\text{ l}'
    note: 'Sposób 2 (od razu w decymetrach): $1\text{ dm} \cdot 0{,}5\text{ dm} \cdot 2\text{ dm} = 1\text{ dm}^3 = 1\text{ l}$.'
result: 'W kartonie mieści się dokładnie **$1\text{ litr}$** soku.'
```

```reveal
title: Zadanie 2 – podium dla zwycięzców (bryła złożona)
prompt: 'Bartek projektuje drewniane podium sportowe złożone z trzech przylegających do siebie prostopadłościanów o głębokości $50\text{ cm}$. Każdy z trzech stopni ma szerokość $60\text{ cm}$, a ich wysokości wynoszą kolejno: $40\text{ cm}$ (2. miejsce), $60\text{ cm}$ (1. miejsce) i $20\text{ cm}$ (3. miejsce). Oblicz łączną objętość podium w $\text{dm}^3$.'
hint: 'Zamień najpierw wszystkie wymiary z centymetrów na decymetry ($10\text{ cm} = 1\text{ dm}$), a potem policz objętość każdego z trzech prostopadłościanów i dodaj wyniki.'
steps:
  - label: 'Krok 1 – Zamieniamy wymiary z centymetrów na decymetry'
    text: 'Głębokość to $5\text{ dm}$, szerokość każdego stopnia to $6\text{ dm}$, a wysokości stopni wynoszą kolejno $4\text{ dm}$, $6\text{ dm}$ oraz $2\text{ dm}$.'
    eq: '50\text{ cm} = 5\text{ dm}, \qquad 60\text{ cm} = 6\text{ dm}'
    op: 'Obliczamy objętość każdego z trzech stopni osobno'
    why: 'Każdy stopień jest prostopadłościanem, więc mnożymy szerokość, głębokość i wysokość.'
  - label: 'Krok 2 – Objętości trzech stopni'
    eq: '\begin{aligned} V_2 &= 6 \cdot 5 \cdot 4 = 120\text{ dm}^3 \\ V_1 &= 6 \cdot 5 \cdot 6 = 180\text{ dm}^3 \\ V_3 &= 6 \cdot 5 \cdot 2 = 60\text{ dm}^3 \end{aligned}'
    op: 'Dodajemy objętości wszystkich trzech części'
    why: 'Podium składa się z trzech przylegających bloków, więc jego łączna objętość to ich suma.'
  - label: 'Krok 3 – Łączna objętość podium'
    eq: 'V = 120 + 180 + 60 = 360\text{ dm}^3'
    note: 'Sprytny skrót: podstawa każdego stopnia ma $6 \cdot 5 = 30\text{ dm}^2$, więc $30 \cdot (4 + 6 + 2) = 30 \cdot 12 = 360\text{ dm}^3$.'
result: 'Łączna objętość podium wynosi **$360\text{ dm}^3$** (czyli $0{,}36\text{ m}^3$).'
```

```reveal
title: Zadanie 3 – napełnianie basenu ogrodowego
prompt: 'Basen ogrodowy ma kształt prostopadłościanu o długości $4\text{ m}$ i szerokości $2{,}5\text{ m}$. Nalewamy do niego wodę do głębokości $1{,}2\text{ m}$. Ile metrów sześciennych i ile litrów wody znajduje się w basenie?'
hint: 'Pomnóż wymiary w metrach ($4 \cdot 2{,}5$ daje wygodną dziesiątkę!), a potem pamiętaj, że $1\text{ m}^3 = 1000\text{ l}$.'
steps:
  - label: 'Krok 1 – Zapisujemy iloczyn trzech wymiarów wody w metrach'
    eq: 'V = 4 \cdot 2{,}5 \cdot 1{,}2'
    op: 'Najpierw mnożymy wygodną parę $4 \cdot 2{,}5 = 10$'
    why: 'Mnożenie przez $10$ pozwala potem błyskawicznie przesunąć przecinek w $1{,}2$.'
  - label: 'Krok 2 – Objętość wody w metrach sześciennych'
    eq: 'V = 10 \cdot 1{,}2 = 12\text{ m}^3'
    op: 'Zamieniamy metry sześcienne na litry (mnożymy przez $1000$)'
    why: 'W jednym metrze sześciennym mieści się dokładnie $1000$ litrów wody.'
  - label: 'Krok 3 – Objętość wody w litrach'
    eq: '12 \cdot 1000\text{ l} = 12\,000\text{ l}'
result: 'W basenie znajduje się **$12\text{ m}^3$**, czyli **$12\,000\text{ litrów}$** wody.'
```

## Sprawdź się

```quiz
title: Pięć pytań o objętość i litry
questions:
  - question: 'Jaką objętość ma prostopadłościan o krawędziach $8\text{ cm}$, $5\text{ cm}$ i $3\text{ cm}$?'
    options:
      - text: '$120\text{ cm}^3$'
        correct: true
      - text: '$158\text{ cm}^3$'
        feedback: '$158\text{ cm}^2$ to pole powierzchni całkowitej tego prostopadłościanu, a nie objętość!'
      - text: '$64\text{ cm}^3$'
        feedback: '$4 \cdot (8 + 5 + 3) = 64\text{ cm}$ to suma długości krawędzi.'
      - text: '$40\text{ cm}^3$'
        feedback: '$8 \cdot 5 = 40$ to liczba kostek tylko w jednej warstwie – pomnóż jeszcze przez $3$ warstwy!'
    explanation: |
      Liczymy najpierw liczbę kostek w dolnej warstwie:

      $$
      8 \cdot 5 = 40
      $$

      Mnożymy przez $3$ warstwy wysokości:

      $$
      V = 40 \cdot 3 = 120\text{ cm}^3
      $$
  - question: 'Ile litrów wody zmieści się w pełnym akwarium o wymiarach $50\text{ cm} \times 40\text{ cm} \times 30\text{ cm}$?'
    options:
      - text: '60 litrów'
        correct: true
      - text: '600 litrów'
        feedback: '$50 \cdot 40 \cdot 30 = 60\,000\text{ cm}^3$. Aby zamienić na litry ($\text{dm}^3$), dzielimy przez $1000$ (skreślamy trzy zera), a nie przez $100$!'
      - text: '6 litrów'
        feedback: 'Zamień najpierw na decymetry: $5\text{ dm} \cdot 4\text{ dm} \cdot 3\text{ dm} = 60\text{ dm}^3$, czyli $60\text{ l}$.'
      - text: '120 litrów'
        feedback: 'Sprawdź mnożenie: $5 \cdot 4 \cdot 3 = 60$.'
    explanation: |
      Zamieniamy wymiary na decymetry ($10\text{ cm} = 1\text{ dm}$):

      $$
      \begin{aligned}
      50\text{ cm} &= 5\text{ dm} \\
      40\text{ cm} &= 4\text{ dm} \\
      30\text{ cm} &= 3\text{ dm}
      \end{aligned}
      $$

      Obliczamy objętość w decymetrach sześciennych (czyli litrach):

      $$
      V = 5 \cdot 4 \cdot 3 = 60\text{ dm}^3
      $$

      Ponieważ $1\text{ dm}^3 = 1\text{ l}$, akwarium mieści **$60$ litrów** wody.
  - question: 'Ile centymetrów sześciennych wynosi $2{,}5\text{ dm}^3$?'
    options:
      - text: '$2500\text{ cm}^3$'
        correct: true
      - text: '$250\text{ cm}^3$'
        feedback: '$250$ byłoby dla $\text{dm}^2$ na $\text{cm}^2$ (razy $100$), ale przy objętości mnożymy razy $1000$!'
      - text: '$25\text{ cm}^3$'
        feedback: 'Razy $10$ przeliczamy tylko długość ($\text{dm}$ na $\text{cm}$), a przy objętości mnożymy przez $10 \cdot 10 \cdot 10 = 1000$.'
      - text: '$25\,000\text{ cm}^3$'
        feedback: 'Przesuń przecinek w $2{,}5$ o trzy miejsca w prawo: $2{,}5 \cdot 1000 = 2500$.'
  - question: 'Jeśli krawędź sześcianu powiększymy dwukrotnie (z $2\text{ cm}$ do $4\text{ cm}$), ile razy wzrośnie jego objętość?'
    options:
      - text: '8 razy'
        correct: true
      - text: '2 razy'
        feedback: 'Wszystkie trzy wymiary (długość, szerokość i wysokość) rosną 2 razy!'
      - text: '4 razy'
        feedback: '4 razy rośnie pole powierzchni, a objętość rośnie $2 \cdot 2 \cdot 2 = 8$ razy!'
      - text: '6 razy'
        feedback: 'Sprawdź: $2^3 = 8\text{ cm}^3$, a $4^3 = 64\text{ cm}^3$. Ile to $64 : 8$?'
    explanation: '$2 \cdot 2 \cdot 2 = 8$: do sześcianu $4 \times 4 \times 4$ wchodzi dokładnie $8$ kostek $2 \times 2 \times 2$!'
  - question: 'Z drewnianego prostopadłościanu $6\text{ cm} \times 4\text{ cm} \times 5\text{ cm}$ wycięto w narożniku sześcian o krawędzi $2\text{ cm}$. Jaka jest objętość pozostałej bryły?'
    options:
      - text: '$112\text{ cm}^3$'
        correct: true
      - text: '$114\text{ cm}^3$'
        feedback: 'Objętość wyciętego sześcianu to $2 \cdot 2 \cdot 2 = 8\text{ cm}^3$, a nie $2 \cdot 3 = 6\text{ cm}^3$.'
      - text: '$118\text{ cm}^3$'
        feedback: 'Od $120\text{ cm}^3$ odejmujemy $2^3 = 8\text{ cm}^3$, nie $2\text{ cm}^3$.'
      - text: '$128\text{ cm}^3$'
        feedback: 'Sześcian został wycięty (odejmujemy), a nie doklejony!'
    explanation: |
      Objętość całego drewnianego bloku:

      $$
      V_{\text{bloku}} = 6 \cdot 4 \cdot 5 = 120\text{ cm}^3
      $$

      Objętość wyciętego sześcianu:

      $$
      V_{\text{wycięcia}} = 2^3 = 8\text{ cm}^3
      $$

      Odejmujemy wyciętą część:

      $$
      V = 120 - 8 = 112\text{ cm}^3
      $$
```

## Podsumowanie

- **Objętość prostopadłościanu** liczymy jako liczbę kostek w dolnej warstwie pomnożoną przez liczbę warstw: $V = a \cdot b \cdot c$ (a dla sześcianu $V = a^3$).
- Jednostki objętości przeliczamy **co $1000$**: $1\text{ dm}^3 = 1000\text{ cm}^3$ i $1\text{ m}^3 = 1000\text{ dm}^3$.
- Zapamiętaj przelicznik pojemności: **$1\text{ litr} = 1\text{ dm}^3$** (czyli $1000\text{ cm}^3$ albo $1000\text{ ml}$, stąd $1\text{ ml} = 1\text{ cm}^3$) oraz **$1\text{ m}^3 = 1000\text{ litrów}$**.
- Objętość **bryły złożonej** z kilku prostopadłościanów wyznaczamy przez **podział** na proste części i dodanie ich objętości albo przez **dopełnienie** do większego prostopadłościanu i odjęcie wyciętej wnęki.
