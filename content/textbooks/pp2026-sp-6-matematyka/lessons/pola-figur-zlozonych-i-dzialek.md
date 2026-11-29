---
title: 'Figury złożone, działki, ary i hektary'
requirements: ["kl4-6.4.14", "kl4-6.2.4", "kl4-6.2.6"]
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

**Przykład 1 – działka w kształcie litery L:**
Działka ma szerokość $14\ \text{m}$ i długość $10\ \text{m}$, ale z jej prawego górnego narożnika wycięto prostokąt o wymiarach $6\ \text{m}$ na $4\ \text{m}$ (na drogę dojazdową). Zatem górna pozioma krawędź działki ma $14 - 6 = 8\ \text{m}$, a prawa pionowa $10 - 4 = 6\ \text{m}$.

- **Sposób A (podział na dwa prostokąty):**
  * górny prostokąt: $8\ \text{m} \cdot 4\ \text{m} = 32\ \text{m}^2$,
  * dolny prostokąt: $14\ \text{m} \cdot 6\ \text{m} = 84\ \text{m}^2$,
  * razem: $32 + 84 = 116\ \text{m}^2$.
- **Sposób B (dopełnienie do dużego prostokąta):**
  * cały prostokąt: $14\ \text{m} \cdot 10\ \text{m} = 140\ \text{m}^2$,
  * wycięty narożnik: $6\ \text{m} \cdot 4\ \text{m} = 24\ \text{m}^2$,
  * działka: $140 - 24 = 116\ \text{m}^2$.

Oba sposoby dają dokładnie **$116\ \text{m}^2$** – a przy dopełnianiu nie trzeba nawet było obliczać brakujących odcinków krawędzi!

**Przykład 2 – ściana szczytowa domku:**
Ściana składa się z dolnego prostokąta o szerokości $8\ \text{m}$ i wysokości $3\ \text{m}$ oraz trójkątnego szczytu, którego czubek sięga $5\ \text{m}$ nad ziemią.
- Wysokość samego trójkąta: $5 - 3 = 2\ \text{m}$.
- Pole prostokąta: $8 \cdot 3 = 24\ \text{m}^2$.
- Pole trójkąta: $\frac{8 \cdot 2}{2} = 8\ \text{m}^2$.
- Cała ściana: $24 + 8 = 32\ \text{m}^2$.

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

Wyobraź sobie kwadrat o boku $1\ \text{m}$ narysowany kredą na boisku. Jego podstawa ma $100\ \text{cm}$, więc wzdłuż dolnej krawędzi ułożysz rząd ze **$100$** kwadracików o boku $1\ \text{cm}$. Ale wysokość tego dużego kwadratu też wynosi $100\ \text{cm}$ – zmieści się więc aż **$100$ takich rzędów** jeden nad drugim!

$$1\ \text{m}^2 = 1\ \text{m} \cdot 1\ \text{m} = 100\ \text{cm} \cdot 100\ \text{cm} = 10\,000\ \text{cm}^2$$

Gdy bok kwadratu rośnie $10$ razy, jego pole rośnie $10 \cdot 10 = 100$ razy. Gdy bok rośnie $100$ razy, pole rośnie $100 \cdot 100 = 10\,000$ razy!

## Magiczne schodki jednostek pola – każdy stopień to razy 100!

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

  $$\text{mm}^2 \longrightarrow \text{cm}^2 \longrightarrow \text{dm}^2 \longrightarrow \text{m}^2 \longrightarrow \text{a} \longrightarrow \text{ha} \longrightarrow \text{km}^2$$

  - Idąc o **jeden stopień w lewo** (na mniejszą jednostkę), **mnożysz przez $100$** (dopisz dwa zera albo przesuń przecinek o $2$ miejsca w prawo).
  - Idąc o **jeden stopień w prawo** (na większą jednostkę), **dzielisz przez $100$** (przesuń przecinek o $2$ miejsca w lewo).
  - Przeskakując **dwa stopnie** (np. z $\text{m}^2$ na $\text{cm}^2$ albo z $\text{ha}$ na $\text{m}^2$), mnożysz lub dzielisz przez $100 \cdot 100 = 10\,000$!
```

Sprawdźmy to w działaniu:
- $3{,}5\ \text{ha} = 3{,}5 \cdot 100\ \text{a} = 350\ \text{a} = 350 \cdot 100\ \text{m}^2 = 35\,000\ \text{m}^2$.
- $450\ \text{cm}^2 = 450 : 100\ \text{dm}^2 = 4{,}5\ \text{dm}^2$.
- $2400\ \text{m}^2 = 2400 : 100\ \text{a} = 24\ \text{a} = 0{,}24\ \text{ha}$.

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
answer: |-
  $$P = \frac{(40 + 60) \cdot 30}{2} = \frac{100 \cdot 30}{2} = 50 \cdot 30 = 1500\ \text{m}^2$$

  Zamieniamy metry kwadratowe na ary ($1\ \text{a} = 100\ \text{m}^2$):
  $$1500\ \text{m}^2 = 1500 : 100\ \text{a} = 15\ \text{a}$$

  Działka ma powierzchnię $1500\ \text{m}^2$, czyli $15\ \text{a}$.
```

```reveal
title: Zadanie 2 – park miejski z wydzielonym parkingiem
prompt: 'Prostokątny teren o wymiarach $250\ \text{m}$ na $180\ \text{m}$ przeznaczono na park miejski. W jednym z narożników wydzielono jednak prostokątny parking o wymiarach $50\ \text{m}$ na $100\ \text{m}$. Ile hektarów zajmuje sama część zielona parku?'
hint: 'Użyj metody dopełniania: od pola całego prostokąta odejmij pole parkingu, a wynik w $\text{m}^2$ podziel przez $10\,000$.'
answer: |-
  - Pole całego terenu: $250 \cdot 180 = 45\,000\ \text{m}^2$.
  - Pole parkingu: $50 \cdot 100 = 5000\ \text{m}^2$.
  - Pole części zielonej: $45\,000 - 5000 = 40\,000\ \text{m}^2$.

  Ponieważ $1\ \text{ha} = 10\,000\ \text{m}^2$:
  $$40\,000\ \text{m}^2 = 40\,000 : 10\,000\ \text{ha} = 4\ \text{ha}$$

  Część zielona parku zajmuje $4\ \text{ha}$.
```

```reveal
title: Zadanie 3 – chorągiewka na tablicę szkolną
prompt: 'Z prostokątnego arkusza papieru o wymiarach $12\ \text{cm}$ na $8\ \text{cm}$ wycięto przy krótszym boku trójkąt o podstawie $8\ \text{cm}$ i wysokości $3\ \text{cm}$, tworząc kształt chorągiewki. Oblicz pole chorągiewki w $\text{cm}^2$ i $\text{mm}^2$.'
hint: 'Odejmij pole wyciętego trójkąta od pola całego prostokąta. Pamiętaj, że $1\ \text{cm}^2 = 100\ \text{mm}^2$.'
answer: |-
  - Pole całego prostokąta: $12 \cdot 8 = 96\ \text{cm}^2$.
  - Pole wyciętego trójkąta: $\frac{8 \cdot 3}{2} = 12\ \text{cm}^2$.
  - Pole chorągiewki: $96 - 12 = 84\ \text{cm}^2$.
  - W milimetrach kwadratowych: $84 \cdot 100 = 8400\ \text{mm}^2$.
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
    explanation: 'Jeden hektar to $10\,000\ \text{m}^2$, więc $3{,}5\ \text{ha} = 3{,}5 \cdot 10\,000 = 35\,000\ \text{m}^2$.'
  - question: 'Prostokątna działka ma wymiary $25\ \text{m}$ na $40\ \text{m}$. Ile wynosi jej pole w arach?'
    options:
      - text: '$10\ \text{a}$'
        correct: true
      - text: '$100\ \text{a}$'
        feedback: 'Pole w metrach kwadratowych wynosi $1000\ \text{m}^2$. Podziel przez $100$, aby otrzymać ary.'
      - text: '$1\ \text{a}$'
        feedback: 'Jeden ar to tylko $100\ \text{m}^2$, a ta działka ma aż $1000\ \text{m}^2$.'
      - text: '$1000\ \text{a}$'
    explanation: 'Pole wynosi $25 \cdot 40 = 1000\ \text{m}^2$. Dzieląc przez $100$, otrzymujemy $10\ \text{a}$.'
  - question: 'Z kwadratu o boku $10\ \text{cm}$ odcięto w narożniku trójkąt prostokątny o przyprostokątnych $4\ \text{cm}$ i $6\ \text{cm}$. Jakie pole ma pozostała część kartki?'
    options:
      - text: '$88\ \text{cm}^2$'
        correct: true
      - text: '$76\ \text{cm}^2$'
        feedback: 'Uwaga: pole wyciętego trójkąta to $\frac{4 \cdot 6}{2} = 12\ \text{cm}^2$, a nie $24\ \text{cm}^2$!'
      - text: '$90\ \text{cm}^2$'
      - text: '$112\ \text{cm}^2$'
        feedback: 'Trójkąt został wycięty, więc jego pole odejmujemy, a nie dodajemy.'
    explanation: 'Pole kwadratu to $10 \cdot 10 = 100\ \text{cm}^2$. Pole wyciętego trójkąta to $\frac{4 \cdot 6}{2} = 12\ \text{cm}^2$. Pozostaje $100 - 12 = 88\ \text{cm}^2$.'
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
