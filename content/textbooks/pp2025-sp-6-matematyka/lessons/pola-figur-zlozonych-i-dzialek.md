---
title: 'Figury złożone, działki, ary i hektary'
requirements: ["kl4-6.XI.3", "kl4-6.XI.4", "kl4-6.XI.5"]
minutes: 45
status: szkic
goals:
  - 'obliczysz pole figury złożonej metodą podziału lub metodą dopełniania do prostokąta,'
  - 'wyjaśnisz, dlaczego $1\ \text{m}^2 = 10\,000\ \text{cm}^2$, a nie $100\ \text{cm}^2$,'
  - 'sprawnie przeliczysz jednostki pola: $\text{mm}^2, \text{cm}^2, \text{dm}^2, \text{m}^2, \text{a}, \text{ha}, \text{km}^2$,'
  - 'obliczysz powierzchnię działek, parków i pomieszczeń w arach i hektarach.'
keywords: [figura złożona, dzielenie figury, dopełnianie, jednostki pola, ar, hektar, kilometr kwadratowy]
---

## Działka na 12 arów i pokój w kształcie litery L

Przeglądasz z rodziną ogłoszenia nieruchomości: „Działka budowlana, powierzchnia **12 arów**”. W wiadomościach słyszysz o nowym rezerwacie przyrody o powierzchni **85 hektarów**, a planując przemeblowanie, mierzysz pokój i dostajesz **16 metrów kwadratowych** – przy czym pokój wcale nie jest zwykłym prostokątem, bo ma wnękę na szafę.

Jak policzyć pole figury, na którą nie ma gotowego wzoru w tabeli? I ile metrów kwadratowych kryje się w jednym arze oraz jednym hektarze? Zaraz zobaczysz, że obie te rzeczy są zaskakująco proste.

## Dwie niezawodne metody na figury złożone

Kiedy kształt przypomina literę L, T, schodki, dom ze spadzistym dachem albo chorągiewkę z wycięciem, masz dwa świetne narzędzia:

1. **Metoda podziału** – rozcinasz figurę na prostsze znane kształty (prostokąty, trójkąty, trapezy), liczysz osobno pole każdej części i **dodajesz** wyniki.
2. **Metoda dopełniania** – otaczasz całą figurę większym prostokątem, liczysz jego pole i **odejmujesz** pola „pustych” (wyciętych) fragmentów.

Sprawdźmy obie metody na jednym przykładzie!

```scene
model: matematyka/pokoj-l
title: Działka w kształcie litery L
caption: 'Plan działki, kratka = 1 m. Narożnik wycięty na drogę dojazdową scena podpisuje słowem „wnęka”. Przełączaj sposoby – kawałki się rozsuwają, a wynik za każdym razem jest ten sam.'
height: 440
params: { dol: 14, lewa: 10, gora: 8, prawa: 6, jedn: m }
controls:
  - id: metoda
    label: Sposób
    type: choice
    value: brakujace
    options: [{ value: brakujace, label: wymiary wycięcia }, { value: poziome, label: podział }, { value: dopelnienie, label: dopełnienie }, { value: pionowe, label: inny podział }]
steps:
  - title: Plan działki
    text: 'Działka ma $14\ \text{m}$ szerokości i $10\ \text{m}$ długości, ale w prawym górnym rogu brakuje prostokąta na drogę. Górna krawędź ma $8\ \text{m}$, prawa $6\ \text{m}$.'
    state: { metoda: brakujace }
  - title: Wymiary wycięcia
    text: 'Wycięty prostokąt ma $14 - 8 = 6\ \text{m}$ szerokości i $10 - 6 = 4\ \text{m}$ wysokości – to te $6\ \text{m}$ na $4\ \text{m}$ z treści.'
    focus: brakujace
    state: { metoda: brakujace }
  - title: 'Sposób A: podział'
    text: 'Tniemy poziomo na dwa prostokąty: górny $8 \cdot 4 = 32$ i dolny $14 \cdot 6 = 84$. Razem $116\ \text{m}^2$.'
    state: { metoda: poziome }
  - title: 'Sposób B: dopełnienie'
    text: 'Dorysowujemy brakujący róg: cały prostokąt $14 \cdot 10 = 140$, minus wycięcie $6 \cdot 4 = 24$. Znowu $116\ \text{m}^2$ – bez liczenia brakujących krawędzi.'
    state: { metoda: dopelnienie }
  - title: Inny podział
    text: 'Można też ciąć pionowo: $8 \cdot 10 + 6 \cdot 6 = 80 + 36 = 116$. Każdy poprawny sposób daje to samo pole.'
    state: { metoda: pionowe }
parts:
  - id: pokoj
    name: Działka
    text: Figura w kształcie litery L.
  - id: wneka
    name: Wycięty narożnik
    text: Prostokąt 6 m na 4 m zabrany na drogę dojazdową.
  - id: brakujace
    name: Wymiary wycięcia
    text: Brakujące odcinki liczymy z różnicy długości boków.
  - id: kawalek-a
    name: Pierwszy kawałek
    text: Prostokąt z podziału (albo cały duży prostokąt przy dopełnianiu).
  - id: kawalek-b
    name: Drugi kawałek
    text: Drugi prostokąt z podziału (albo wycięcie, które odejmujemy).
  - id: rachunek
    name: Rachunek
    text: Działania, które daje wybrany sposób.
```

```derivation
title: 'Przykład 1 – działka w kształcie litery L (dwoma sposobami)'
intro: 'Działka ma szerokość $14\ \text{m}$ i długość $10\ \text{m}$, a z jej prawego górnego narożnika wycięto prostokąt $6\ \text{m} \times 4\ \text{m}$ na drogę dojazdową. Górna krawędź ma więc $14 - 6 = 8\ \text{m}$, a prawa $10 - 4 = 6\ \text{m}$.'
idea: 'Pole prostokąta to iloczyn długości jego boków. Figurę złożoną z prostokątów liczymy po kawałku: rozcinamy ją na części i dodajemy pola albo dopełniamy do dużego prostokąta i odejmujemy to, czego brakuje.'
parts:
  - label: 'Sposób A – rozcinamy na dwa prostokąty'
    idea: 'Rozcinamy działkę poziomo na górny prostokąt $8\ \text{m} \times 4\ \text{m}$ i dolny $14\ \text{m} \times 6\ \text{m}$. Części nie nachodzą na siebie, więc ich pola dodajemy.'
    steps:
      - eq: '8\ \text{m} \cdot 4\ \text{m} = 32\ \text{m}^2'
        op: 'Teraz dolny prostokąt'
      - eq: '14\ \text{m} \cdot 6\ \text{m} = 84\ \text{m}^2'
        op: 'Dodajemy pola obu części'
    final: '32\ \text{m}^2 + 84\ \text{m}^2 = 116\ \text{m}^2'
  - label: 'Sposób B – duży prostokąt minus wycięcie'
    idea: 'Dopełniamy działkę do prostokąta $14\ \text{m} \times 10\ \text{m}$ i odejmujemy wycięty narożnik $6\ \text{m} \times 4\ \text{m}$. Nie trzeba nawet wyznaczać brakujących odcinków krawędzi.'
    steps:
      - eq: '14\ \text{m} \cdot 10\ \text{m} = 140\ \text{m}^2'
        op: 'Teraz wycięty narożnik'
      - eq: '6\ \text{m} \cdot 4\ \text{m} = 24\ \text{m}^2'
        op: 'Odejmujemy wycięcie od dużego prostokąta'
        why: 'Duży prostokąt to działka razem z narożnikiem zabranym na drogę. Gdy go zabierzemy, zostaje sama działka.'
    final: '140\ \text{m}^2 - 24\ \text{m}^2 = 116\ \text{m}^2'
result: 'Oba sposoby dają dokładnie **$116\ \text{m}^2$** – a metoda dopełniania była jeszcze szybsza!'
```

```derivation
title: 'Przykład 2 – ściana szczytowa domku'
intro: 'Ściana składa się z dolnego prostokąta o szerokości $8\ \text{m}$ i wysokości $3\ \text{m}$ oraz trójkątnego szczytu, którego czubek sięga $5\ \text{m}$ nad ziemią.'
idea: 'Dzielimy ścianę na dwie znane figury – prostokąt na dole i trójkąt na górze – i dodajemy ich pola. Pole trójkąta to połowa iloczynu podstawy i wysokości: $P = \frac{a \cdot h}{2}$.'
steps:
  - eq: '5\ \text{m} - 3\ \text{m} = 2\ \text{m}'
    note: 'Tyle wynosi wysokość samego trójkąta – od górnej krawędzi prostokąta do czubka.'
    op: 'Teraz pole prostokąta'
  - eq: '8 \cdot 3 = 24\ \text{m}^2'
    op: 'Teraz pole trójkąta o podstawie $8\ \text{m}$ i wysokości $2\ \text{m}$'
    why: 'Trójkąt to połowa prostokąta $8\ \text{m} \times 2\ \text{m}$ – stąd dzielenie przez $2$ we wzorze $P = \frac{a \cdot h}{2}$.'
  - eq: '\frac{8 \cdot 2}{2} = 8\ \text{m}^2'
    op: 'Dodajemy pola obu części'
final: '24 + 8 = 32\ \text{m}^2'
result: 'Powierzchnia całej ściany szczytowej wynosi **$32\ \text{m}^2$**.'
```

```callout
kind: wskazowka
title: Którą metodę wybrać?
text: |-
  Zawsze najpierw przyjrzyj się kształtowi przez trzy sekundy:
  - jeśli figura ma **wypustki** (np. prostokąt z dobudowanym trójkątem), szybszy jest **podział** i dodawanie;
  - jeśli w figurze jest **wycięcie** albo „dziura” (np. narożnik wycięty z prostokąta, okno w ścianie, staw w ogrodzie), szybsze jest **dopełnianie** i odejmowanie!
```

## Dlaczego 1 m² to 10 000 cm², a nie 100?

To jedna z najważniejszych rzeczy do prawdziwego zrozumienia w całej geometrii. Skoro $1\ \text{m} = 100\ \text{cm}$, wiele osób odruchowo pisze, że $1\ \text{m}^2 = 100\ \text{cm}^2$. Sprawdźmy, dlaczego to nieprawda!

```scene
model: matematyka/metr-kwadratowy
title: Ile cm² mieści się w 1 m²?
caption: Kwadrat 1 m × 1 m. Dokładaj paski po 100 cm² i zajrzyj pod lupę.
height: 460
controls:
  - { id: paski, label: Ułożone paski, type: slider, min: 0, max: 100, value: 0 }
  - id: jednostka
    label: Kratka
    type: choice
    value: cm
    options: [{ value: cm, label: 1 cm² }, { value: dm, label: 1 dm² }]
  - { id: lupa, label: Lupa, type: toggle, value: false }
steps:
  - title: Kwadrat o boku 1 m
    text: 'Bok ma $100\ \text{cm}$. Ile kwadracików $1\ \text{cm} \times 1\ \text{cm}$ się zmieści?'
    state: { paski: 0, jednostka: cm, lupa: true, decymetr: false, mm: false }
  - title: Jeden rząd
    text: 'Wzdłuż dolnej krawędzi mieści się rząd **$100$** kwadracików – to $100\ \text{cm}^2$, a nie cały metr kwadratowy!'
    state: { paski: 1, jednostka: cm, lupa: true, decymetr: false, mm: false }
  - title: Dziesięć rzędów
    text: 'Dziesięć rzędów to $1000\ \text{cm}^2$. Do góry wciąż daleko.'
    state: { paski: 10, jednostka: cm, lupa: false, decymetr: false, mm: false }
  - title: Sto rzędów
    text: 'Wysokość też ma $100\ \text{cm}$, więc rzędów jest $100$: $100 \cdot 100 = 10\,000\ \text{cm}^2$.'
    focus: licznik
    state: { paski: 100, jednostka: cm, lupa: false, decymetr: false, mm: false }
  - title: Kratka decymetrowa
    text: 'W decymetrach kwadratowych ten sam kwadrat to $10 \cdot 10 = 100\ \text{dm}^2$.'
    state: { paski: 100, jednostka: dm, lupa: false, decymetr: false, mm: false }
parts:
  - id: kwadrat-metr
    name: Kwadrat 1 m × 1 m
    text: Jeden metr kwadratowy.
  - id: pasek
    name: Pasek
    text: Rząd 100 kwadracików po 1 cm².
  - id: licznik
    name: Licznik
    text: Ile pasków i ile centymetrów kwadratowych już ułożono.
  - id: lupa
    name: Lupa
    text: Powiększony róg kwadratu.
```

Wyobraź sobie kwadrat o boku $1\ \text{m}$ narysowany kredą na boisku. Jego podstawa ma $100\ \text{cm}$, więc wzdłuż dolnej krawędzi ułożysz rząd ze **$100$** kwadracików o boku $1\ \text{cm}$. Ale wysokość tego dużego kwadratu też wynosi $100\ \text{cm}$ – zmieści się więc aż **$100$ takich rzędów** jeden nad drugim!

$$
\begin{aligned}
1\ \text{m}^2 &= 1\ \text{m} \cdot 1\ \text{m} \\
              &= 100\ \text{cm} \cdot 100\ \text{cm} \\
              &= 10\,000\ \text{cm}^2
\end{aligned}
$$

Gdy bok kwadratu rośnie $10$ razy, jego pole rośnie $10 \cdot 10 = 100$ razy. Gdy bok rośnie $100$ razy, pole rośnie $100 \cdot 100 = 10\,000$ razy!

## Magiczne schodki jednostek pola – każdy stopień to razy 100!

```scene
model: matematyka/drabinka-jednostek-pola
title: Schodki jednostek pola
caption: Wybieraj kolejne jednostki albo klikaj szczeble drabinki. Każdy szczebel to kwadrat o boku 10 razy dłuższym, czyli o polu 100 razy większym.
height: 460
controls:
  - id: szczebel
    label: Jednostka
    type: choice
    value: 3
    options:
      - { value: 0, label: mm² }
      - { value: 1, label: cm² }
      - { value: 2, label: dm² }
      - { value: 3, label: m² }
      - { value: 4, label: a }
      - { value: 5, label: ha }
      - { value: 6, label: km² }
  - { id: gesta, label: Kratki o dwa szczeble mniejsze, type: toggle, value: false }
steps:
  - title: Metr kwadratowy
    text: 'Zaczynamy od $1\ \text{m}^2$. W nim mieści się $10 \times 10 = 100$ kwadratów po $1\ \text{dm}^2$.'
    state: { szczebel: 3, gesta: false }
  - title: Dwa szczeble w dół
    text: 'Kratki o dwa szczeble mniejsze to centymetry kwadratowe: $100 \cdot 100 = 10\,000\ \text{cm}^2$.'
    focus: rownosc
    state: { szczebel: 3, gesta: true }
  - title: Ar
    text: 'Kwadrat $10\ \text{m} \times 10\ \text{m}$ to **ar**: $1\ \text{a} = 100\ \text{m}^2$.'
    state: { szczebel: 4, gesta: false }
  - title: Hektar
    text: 'Kwadrat $100\ \text{m} \times 100\ \text{m}$ to **hektar**: $1\ \text{ha} = 100\ \text{a} = 10\,000\ \text{m}^2$.'
    state: { szczebel: 5, gesta: false }
  - title: Kilometr kwadratowy
    text: 'Na samej górze: $1\ \text{km}^2 = 100\ \text{ha}$. Każdy stopień to razy $100$.'
    state: { szczebel: 6, gesta: false }
parts:
  - id: kwadrat
    name: Kwadrat jednostkowy
    text: Kwadrat, którego bok ma długość jednostki.
  - id: mala-kratka
    name: Mała kratka
    text: Poprzedni szczebel – sto takich kratek wypełnia nowy kwadrat.
  - id: drabinka
    name: Drabinka
    text: Siedem jednostek pola od mm² do km². Kliknij szczebel.
  - id: rownosc
    name: Równość
    text: Ile mniejszych jednostek mieści się w większej.
  - id: przyklad
    name: Przykład z życia
    text: Z czym kojarzy się dana jednostka.
```

Zauważ niesamowity porządek, jaki powstaje, gdy między $\text{m}^2$ a $\text{km}^2$ wstawimy dwie jednostki gruntowe: **ar** ($1\ \text{a}$) oraz **hektar** ($1\ \text{ha}$).

| Jednostka | Jak duży to kwadrat? | Przeliczenie na mniejszą sąsiednią | Z czym warto skojarzyć? |
|---|---|---|---|
| $1\ \text{mm}^2$ | $1\ \text{mm} \times 1\ \text{mm}$ | najmniejsza z tej tabeli | czubek zaostrzonego ołówka |
| $1\ \text{cm}^2$ | $1\ \text{cm} \times 1\ \text{cm}$ | $100\ \text{mm}^2$ | $4$ kratki w zeszycie ($2 \times 2$) |
| $1\ \text{dm}^2$ | $10\ \text{cm} \times 10\ \text{cm}$ | $100\ \text{cm}^2$ | powierzchnia małej dłoni lub podstawki pod kubek |
| $1\ \text{m}^2$ | $1\ \text{m} \times 1\ \text{m}$ | $100\ \text{dm}^2 = 10\,000\ \text{cm}^2$ | połowa drzwi albo duża płyta podłogowa |
| $1\ \text{a}$ (ar) | $10\ \text{m} \times 10\ \text{m}$ | $100\ \text{m}^2$ | powierzchnia dużego mieszkania lub dwóch sal lekcyjnych |
| $1\ \text{ha}$ (hektar) | $100\ \text{m} \times 100\ \text{m}$ | $100\ \text{a} = 10\,000\ \text{m}^2$ | duże boisko piłkarskie z pasem wokół murawy |
| $1\ \text{km}^2$ | $1000\ \text{m} \times 1000\ \text{m}$ | $100\ \text{ha} = 1\,000\,000\ \text{m}^2$ | spora dzielnica miasta lub duży kompleks leśny |

```callout
kind: zapamietaj
title: Schodki po 100 – jeden schemat zamiast siedmiu regułek
text: |-
  Ustaw jednostki pola w kolejności od najmniejszej do największej:

  $$
  \text{mm}^2 \longrightarrow \text{cm}^2 \longrightarrow \text{dm}^2 \longrightarrow \text{m}^2 \longrightarrow \text{a} \longrightarrow \text{ha} \longrightarrow \text{km}^2
  $$

  - Idąc o **jeden stopień w lewo** (na mniejszą jednostkę), **mnożysz przez $100$** (dopisz dwa zera albo przesuń przecinek o $2$ miejsca w prawo).
  - Idąc o **jeden stopień w prawo** (na większą jednostkę), **dzielisz przez $100$** (przesuń przecinek o $2$ miejsca w lewo).
  - Przeskakując **dwa stopnie** (np. z $\text{m}^2$ na $\text{cm}^2$ albo z $\text{ha}$ na $\text{m}^2$), mnożysz lub dzielisz przez $100 \cdot 100 = 10\,000$!
```

```derivation
title: 'Przykłady – przeliczanie jednostek pola po schodkach'
intro: 'Przećwiczmy skoki co $100$ na trzech przykładach: w dół (na mniejszą jednostkę) oraz w górę (na większą jednostkę).'
idea: 'Każdy stopień schodków to mnożenie albo dzielenie przez $100$: bok kwadratu rośnie $10$ razy, więc pole – $10 \cdot 10 = 100$ razy. W dół, na mniejszą jednostkę, mnożymy przez $100$; w górę, na większą, dzielimy przez $100$.'
parts:
  - label: '$3{,}5\ \text{ha}$ na ary i na $\text{m}^2$'
    idea: 'Z hektarów na ary to jeden stopień w dół ($1\ \text{ha} = 100\ \text{a}$), więc mnożymy przez $100$.'
    steps:
      - eq: '3{,}5 \cdot 100 = 350\ \text{a}'
        op: 'Jeszcze jeden stopień w dół: z arów na $\text{m}^2$'
        why: 'Ar to kwadrat $10\ \text{m} \times 10\ \text{m}$, czyli $100\ \text{m}^2$ – znowu mnożymy przez $100$.'
    final: '350 \cdot 100 = 35\,000\ \text{m}^2'
  - label: '$450\ \text{cm}^2$ na $\text{dm}^2$'
    idea: 'Z $\text{cm}^2$ na $\text{dm}^2$ to jeden stopień w górę ($1\ \text{dm}^2 = 100\ \text{cm}^2$), więc dzielimy przez $100$ – przecinek przesuwa się o $2$ miejsca w lewo.'
    final: '450 : 100 = 4{,}5\ \text{dm}^2'
  - label: '$2400\ \text{m}^2$ na ary i na hektary'
    idea: 'Z $\text{m}^2$ na ary to stopień w górę ($100\ \text{m}^2 = 1\ \text{a}$), a z arów na hektary – kolejny ($100\ \text{a} = 1\ \text{ha}$). Dwa razy dzielimy przez $100$.'
    steps:
      - eq: '2400 : 100 = 24\ \text{a}'
        op: 'Jeszcze jeden stopień w górę: z arów na hektary'
    final: '24 : 100 = 0{,}24\ \text{ha}'
```

```callout
kind: ciekawostka
title: Skąd się wzięły nazwy ar i hektar?
text: |-
  Słowo **ar** pochodzi od łacińskiego *area*, czyli „powierzchnia”. Przedrostek **hekto-** pochodzi z greki i oznacza dokładnie **sto**. Dlatego **hektar** (skrót od *hekto-ar*) to dosłownie **sto arów**, czyli $100 \cdot 100\ \text{m}^2 = 10\,000\ \text{m}^2$!
```

## Poćwicz w praktyce

```order
task: 'Ułóż jednostki pola od najmniejszej do największej (od lewej do prawej na schodkach po 100).'
items: ['1 mm²', '1 cm²', '1 dm²', '1 m²', '1 a', '1 ha', '1 km²']
```

```match
title: Połącz równe sobie powierzchnie
pairs:
  - { left: '$1\ \text{m}^2$', right: '$10\,000\ \text{cm}^2$' }
  - { left: '$1\ \text{ha}$', right: '$100\ \text{a}$' }
  - { left: '$1\ \text{km}^2$', right: '$100\ \text{ha}$' }
  - { left: '$25\ \text{a}$', right: '$2500\ \text{m}^2$' }
  - { left: '$3\ \text{dm}^2$', right: '$300\ \text{cm}^2$' }
```

```reveal
title: Zadanie 1 – działka w kształcie trapezu
prompt: 'Działka rolna ma kształt trapezu o równoległych podstawach długości $40\ \text{m}$ i $60\ \text{m}$ oraz szerokości (wysokości) $30\ \text{m}$. Oblicz jej powierzchnię w metrach kwadratowych oraz w arach.'
hint: 'Najpierw policz pole trapezu ze wzoru $P = \frac{(a + b) \cdot h}{2}$, a potem podziel wynik przez $100$, aby zamienić $\text{m}^2$ na ary.'
idea: 'Pole trapezu to $P = \frac{(a + b) \cdot h}{2}$ – dwa takie trapezy złożone razem dają równoległobok o podstawie $a + b$, a trapez to jego połowa. Wynik w $\text{m}^2$ zamieniamy potem na ary.'
steps:
  - eq: 'P = \frac{(40 + 60) \cdot 30}{2}'
    op: 'Najpierw nawias: dodajemy podstawy'
  - eq: 'P = \frac{100 \cdot 30}{2}'
    op: 'Dzielimy $100$ przez $2$'
    why: 'Kolejność mnożenia i dzielenia można zmienić: $100 \cdot 30 : 2 = (100 : 2) \cdot 30$, a $100 : 2 = 50$ łatwo policzyć w pamięci.'
  - eq: 'P = 50 \cdot 30 = 1500\ \text{m}^2'
    op: 'Dzielimy przez $100$, aby zamienić $\text{m}^2$ na ary'
    why: 'Ar to kwadrat $10\ \text{m} \times 10\ \text{m}$, czyli $100\ \text{m}^2$ – jeden stopień w górę na schodkach.'
final: '1500 : 100 = 15\ \text{a}'
result: 'Działka ma powierzchnię **$1500\ \text{m}^2$**, czyli **$15\ \text{a}$**.'
```

```reveal
title: Zadanie 2 – park miejski z wydzielonym parkingiem
prompt: 'Prostokątny teren o wymiarach $250\ \text{m}$ na $180\ \text{m}$ przeznaczono na park miejski. W jednym z narożników wydzielono jednak prostokątny parking o wymiarach $50\ \text{m}$ na $100\ \text{m}$. Ile hektarów zajmuje sama część zielona parku?'
hint: 'Użyj metody dopełniania: od pola całego prostokąta odejmij pole parkingu, a wynik w $\text{m}^2$ podziel przez $10\,000$.'
idea: 'Metoda dopełniania: od pola całego terenu odejmujemy pole parkingu – zostaje część zielona. Wynik w $\text{m}^2$ zamieniamy na hektary.'
steps:
  - eq: '250 \cdot 180 = 45\,000\ \text{m}^2'
    op: 'Teraz parking'
  - eq: '50 \cdot 100 = 5000\ \text{m}^2'
    op: 'Odejmujemy parking od całego terenu'
  - eq: '45\,000 - 5000 = 40\,000\ \text{m}^2'
    op: 'Dzielimy przez $10\,000$, aby zamienić $\text{m}^2$ na hektary'
    why: 'Hektar to kwadrat o boku $100\ \text{m}$, czyli $100 \cdot 100 = 10\,000\ \text{m}^2$ – dwa stopnie po $100$ na schodkach.'
final: '40\,000 : 10\,000 = 4\ \text{ha}'
result: 'Część zielona parku zajmuje dokładnie **$4\ \text{ha}$**.'
```

```reveal
title: Zadanie 3 – chorągiewka na tablicę szkolną
prompt: 'Z prostokątnego arkusza papieru o wymiarach $12\ \text{cm}$ na $8\ \text{cm}$ wycięto przy krótszym boku trójkąt o podstawie $8\ \text{cm}$ i wysokości $3\ \text{cm}$, tworząc kształt chorągiewki. Oblicz pole chorągiewki w $\text{cm}^2$ i $\text{mm}^2$.'
hint: 'Odejmij pole wyciętego trójkąta od pola całego prostokąta. Pamiętaj, że $1\ \text{cm}^2 = 100\ \text{mm}^2$.'
idea: 'Od pola prostokątnego arkusza odejmujemy pole wyciętego trójkąta. Pole trójkąta to połowa iloczynu podstawy i wysokości: $P = \frac{a \cdot h}{2}$.'
steps:
  - eq: '12 \cdot 8 = 96\ \text{cm}^2'
    op: 'Teraz wycięty trójkąt'
  - eq: '\frac{8 \cdot 3}{2} = 12\ \text{cm}^2'
    op: 'Odejmujemy trójkąt od prostokąta'
  - eq: '96 - 12 = 84\ \text{cm}^2'
    op: 'Mnożymy przez $100$, aby przejść na $\text{mm}^2$'
    why: '$1\ \text{cm} = 10\ \text{mm}$, więc kwadrat $1\ \text{cm} \times 1\ \text{cm}$ mieści $10 \cdot 10 = 100$ kwadracików po $1\ \text{mm}^2$.'
final: '84 \cdot 100 = 8400\ \text{mm}^2'
result: 'Pole chorągiewki wynosi **$84\ \text{cm}^2$**, czyli **$8400\ \text{mm}^2$**.'
```

## Sprawdź się

```quiz
title: Figury złożone i jednostki pola
questions:
  - question: 'Ile centymetrów kwadratowych mieści się w powierzchni $2{,}5\ \text{m}^2$?'
    options:
      - text: '$25\,000\ \text{cm}^2$'
        correct: true
      - text: '$250\ \text{cm}^2$'
        feedback: 'To wynik mnożenia przez $100$. Pamiętaj, że między $\text{m}^2$ a $\text{cm}^2$ są dwa stopnie na schodkach ($\text{dm}^2$ po drodze), więc mnożymy przez $10\,000$!'
      - text: '$2500\ \text{cm}^2$'
        feedback: 'Przesuń przecinek jeszcze o jedno miejsce w prawo: $1\ \text{m}^2 = 10\,000\ \text{cm}^2$.'
      - text: '$250\,000\ \text{cm}^2$'
    explanation: 'Ponieważ $1\ \text{m}^2 = 10\,000\ \text{cm}^2$, mamy $2{,}5 \cdot 10\,000 = 25\,000\ \text{cm}^2$.'
  - question: 'Która powierzchnia jest równa $3{,}5\ \text{ha}$?'
    options:
      - text: '$35\,000\ \text{m}^2$'
        correct: true
      - text: '$3500\ \text{m}^2$'
        feedback: 'Jeden hektar to kwadrat $100\ \text{m} \times 100\ \text{m} = 10\,000\ \text{m}^2$, nie $1000\ \text{m}^2$.'
      - text: '$350\ \text{m}^2$'
        feedback: '$350$ to liczba arów, a nie metrów kwadratowych!'
      - text: '$350\,000\ \text{m}^2$'
    explanation: |
      Jeden hektar to dokładnie $10\,000\ \text{m}^2$, więc mnożymy przez $10\,000$:

      $$
      3{,}5 \cdot 10\,000 = 35\,000\ \text{m}^2
      $$
  - question: 'Prostokątna działka ma wymiary $25\ \text{m}$ na $40\ \text{m}$. Ile wynosi jej pole w arach?'
    options:
      - text: '$10\ \text{a}$'
        correct: true
      - text: '$100\ \text{a}$'
        feedback: 'Pole w metrach kwadratowych wynosi $1000\ \text{m}^2$. Podziel przez $100$, aby otrzymać ary.'
      - text: '$1\ \text{a}$'
        feedback: 'Jeden ar to tylko $100\ \text{m}^2$, a ta działka ma aż $1000\ \text{m}^2$.'
      - text: '$1000\ \text{a}$'
    explanation: |
      Najpierw obliczamy pole działki w metrach kwadratowych:

      $$
      25 \cdot 40 = 1000\ \text{m}^2
      $$

      Następnie zamieniamy $\text{m}^2$ na ary (dzielimy przez $100$):

      $$
      1000 : 100 = 10\ \text{a}
      $$
  - question: 'Z kwadratu o boku $10\ \text{cm}$ odcięto w narożniku trójkąt prostokątny o przyprostokątnych $4\ \text{cm}$ i $6\ \text{cm}$. Jakie pole ma pozostała część kartki?'
    options:
      - text: '$88\ \text{cm}^2$'
        correct: true
      - text: '$76\ \text{cm}^2$'
        feedback: 'Uwaga: pole wyciętego trójkąta to $\frac{4 \cdot 6}{2} = 12\ \text{cm}^2$, a nie $24\ \text{cm}^2$!'
      - text: '$90\ \text{cm}^2$'
      - text: '$112\ \text{cm}^2$'
        feedback: 'Trójkąt został wycięty, więc jego pole odejmujemy, a nie dodajemy.'
    explanation: |
      Obliczamy pole całego kwadratu:

      $$
      10 \cdot 10 = 100\ \text{cm}^2
      $$

      Następnie pole wyciętego trójkąta:

      $$
      \frac{4 \cdot 6}{2} = 12\ \text{cm}^2
      $$

      Na koniec odejmujemy wyciętą część:

      $$
      100 - 12 = 88\ \text{cm}^2
      $$
  - question: 'Ile hektarów zajmuje obszar o powierzchni $0{,}4\ \text{km}^2$?'
    options:
      - text: '$40\ \text{ha}$'
        correct: true
      - text: '$4\ \text{ha}$'
        feedback: 'Między $\text{km}^2$ a $\text{ha}$ jest mnożnik $100$, a nie $10$.'
      - text: '$400\ \text{ha}$'
        feedback: '$1\ \text{km}^2 = 100\ \text{ha}$, więc $0{,}4\ \text{km}^2$ musi być mniejsze niż $100\ \text{ha}$!'
      - text: '$4000\ \text{ha}$'
    explanation: 'Ponieważ $1\ \text{km}^2 = 100\ \text{ha}$, obliczamy $0{,}4 \cdot 100 = 40\ \text{ha}$.'
```

## Podsumowanie

- Pole figury złożonej najłatwiej wyznaczyć **metodą podziału** (rozcięcie na prostsze wielokąty i dodawanie pól) albo **metodą dopełniania** (otoczenie dużym prostokątem i odjęcie wyciętych części).
- Jednostki pola zmieniają się co kwadrat skali długości: skoro $1\ \text{m} = 100\ \text{cm}$, to $1\ \text{m}^2 = 100 \cdot 100 = 10\,000\ \text{cm}^2$.
- Siedem jednostek pola tworzy równe **schodki po $100$**: $\text{mm}^2, \text{cm}^2, \text{dm}^2, \text{m}^2, \text{a}, \text{ha}, \text{km}^2$.
- Najważniejsze przeliczniki terenowe: **$1\ \text{a} = 100\ \text{m}^2$**, **$1\ \text{ha} = 100\ \text{a} = 10\,000\ \text{m}^2$** oraz **$1\ \text{km}^2 = 100\ \text{ha}$**.
