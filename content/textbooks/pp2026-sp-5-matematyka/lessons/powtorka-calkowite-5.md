---
title: "Powtórka: liczby całkowite i układ współrzędnych"
kind: powtorka
requirements: ["kl4-6.1.16", "kl4-6.4.16", "kl4-6.4.17"]
minutes: 45
status: szkic
goals:
  - utrwalisz najważniejsze pojęcia i zasady dotyczące liczb całkowitych i osi liczbowej,
  - przećwiczysz porównywanie, obliczanie odległości oraz dodawanie i odejmowanie liczb całkowitych,
  - sprawdzisz umiejętność odczytywania punktów, wyznaczania długości odcinków i pól figur w układzie współrzędnych.
keywords: [powtórka, liczby całkowite, oś liczbowa, porównywanie, rachunki na liczbach całkowitych, układ współrzędnych, odległość punktów]
---

## Mapa rozdziału

Sprawdź krok po kroku, czy wszystkie pięć filarów tego rozdziału są dla Ciebie w pełni jasne.

```steps
title: Co już potrafisz z tego rozdziału?
steps:
  - icon: 🌡️
    text: '**Liczby całkowite i przeciwne**: zbiór $\ldots, -3, -2, -1, 0, 1, 2, 3, \ldots$ Zero nie jest ani dodatnie, ani ujemne. Liczby przeciwne (np. $6$ i $-6$) leżą po przeciwnych stronach zera w tej samej odległości od niego.'
  - icon: ⚖️
    text: '**Porównywanie i odległość na osi**: większa liczba zawsze leży dalej w prawo (dlatego $-2 > -10$). Odległość przez zero to suma odległości od zera, a po tej samej stronie zera – ich różnica.'
  - icon: 🎈
    text: '**Proste rachunki**: dodanie ujemnej to odejmowanie ($a + (-b) = a - b$), a odjęcie ujemnej to dodawanie ($a - (-b) = a + b$), bo usunięcie długu powiększa bilans!'
  - icon: 🗺️
    text: '**Układ współrzędnych**: dwie prostopadłe osie X i Y przecinają się w $(0, 0)$. Zawsze odczytujemy w kolejności **$(x, y)$**: najpierw korytarz w bok, potem winda w górę lub w dół.'
  - icon: 📐
    text: '**Odcinki i figury na kracie**: równe $y$ to odcinek poziomy, równe $x$ to odcinek pionowy. Z długości boków łatwo obliczysz obwód i pole prostokąta czy trójkąta.'
done: Gotowe do rozgrzewki!
```

Oś liczb całkowitych to po prostu termometr położony na boku. Przypomnij sobie porównywanie i odległość na temperaturach z dzisiejszych zadań.

```scene
model: matematyka/termometr-i-os
title: 'Przypomnij sobie w obrazie: termometr, który staje się osią'
caption: Przejdź przewodnik, a potem przeciągaj punkty albo ustaw liczby suwakami. Przełącznik kładzie termometr poziomo.
height: 460
params: { min: -15, max: 12, tryb: odleglosc }
controls:
  - { id: a, label: Pierwsza liczba, type: slider, min: -15, max: 12, step: 1, value: -13 }
  - { id: b, label: Druga liczba, type: slider, min: -15, max: 12, step: 1, value: -4 }
  - { id: poziomo, label: Połóż termometr, type: toggle, value: false }
steps:
  - title: Noc w górach
    text: 'W nocy termometr pokazał $-13\,^\circ\text{C}$ – trzynaście kresek poniżej zera.'
    state: { tryb: odczyt, a: -13, poziomo: false }
  - title: Kiedy cieplej?
    text: 'Po południu było $-4\,^\circ\text{C}$. Ta kreska leży wyżej, więc jest cieplej: $-4 > -13$.'
    state: { tryb: porownaj, a: -13, b: -4, poziomo: false }
  - title: Po jednej stronie zera
    text: 'Kładziemy termometr: wyżej staje się „w prawo”. Od $-13$ do $-4$ jest $13 - 4 = 9$ kratek – temperatura wzrosła o $9\,^\circ\text{C}$.'
    focus: odleglosc
    state: { tryb: odleglosc, a: -13, b: -4, poziomo: true }
  - title: 'Pułapka: przez zero'
    text: 'Od $-6$ do $9$ droga prowadzi przez zero: $6 + 9 = 15$, a nie $9 - 6 = 3$.'
    focus: odleglosc
    state: { tryb: odleglosc, a: -6, b: 9, poziomo: true }
parts:
  - id: zero
    name: Zero
    text: 'Granica między liczbami dodatnimi i ujemnymi. Samo nie jest ani dodatnie, ani ujemne.'
  - id: ujemne
    name: Liczby ujemne
    text: 'Poniżej zera na termometrze, na lewo od zera na osi. Im dalej od zera, tym mniejsza liczba.'
  - id: dodatnie
    name: Liczby dodatnie
    text: 'Powyżej zera na termometrze, na prawo od zera na osi.'
  - id: odleglosc
    name: Odległość
    text: 'Liczba kratek między dwiema liczbami. Przez zero – dodajemy odległości od zera, po jednej stronie – odejmujemy.'
```

## Słowniczek pojęć

Klikaj fiszki, aby sprawdzić, czy potrafisz wyjaśnić każde pojęcie własnymi słowami.

```flashcards
title: Najważniejsze pojęcia i zasady
cards:
  - front: 'liczby całkowite'
    back: 'Wszystkie liczby naturalne (0, 1, 2, 3, …) wraz z liczbami do nich przeciwnymi (−1, −2, −3, …).'
  - front: 'liczby przeciwne'
    back: 'Dwie liczby leżące na osi w tej samej odległości od zera, ale po przeciwnych stronach (np. −8 i 8). Ich suma wynosi zawsze 0.'
  - front: 'porównywanie liczb ujemnych'
    back: 'Większa jest ta liczba, która leży bliżej zera (bardziej na prawo na osi), np. −3 > −11.'
  - front: 'a − (−b)'
    back: 'Odjęcie liczby ujemnej jest równe dodaniu liczby przeciwnej: a − (−b) = a + b (np. 4 − (−5) = 4 + 5 = 9).'
  - front: 'kolejność współrzędnych (x, y)'
    back: 'Najpierw współrzędna x (ruch w bok po osi poziomej), potem współrzędna y (ruch w górę lub w dół wzdłuż osi pionowej).'
  - front: 'punkt na osi X i punkt na osi Y'
    back: 'Punkt na osi X ma postać (x, 0), a punkt na osi Y ma postać (0, y).'
  - front: 'długość odcinka poziomego i pionowego'
    back: 'Dla punktów o tym samym y liczymy odległość między współrzędnymi x; dla punktów o tym samym x – odległość między współrzędnymi y.'
```

## Rozgrzewka na osi i szybkie pary

Najpierw krótka próba z rachunkiem na interaktywnej osi liczbowej, a potem dopasowanie par z całego rozdziału.

```numberline
title: Rozgrzewka – rachunek z dwoma minusami
task: 'Oblicz −3 − (−7) i zaznacz otrzymany wynik na osi liczbowej.'
min: -10
max: 10
subdivisions: 1
target: 4
tolerance: 0.01
```

```match
title: Połącz zapis z poprawnym wynikiem lub położeniem
pairs:
  - { left: '$-8 + 5$', right: '$-3$' }
  - { left: '$4 - (-6)$', right: '$10$' }
  - { left: 'Odległość między $-6$ i $9$', right: '$15$' }
  - { left: 'Punkt $(-3, 5)$', right: 'II ćwiartka' }
  - { left: 'Punkt $(0, -7)$', right: 'oś Y' }
  - { left: 'Długość odcinka od $(-2, 4)$ do $(5, 4)$', right: '$7$' }
```

## Wielki quiz powtórkowy

Sprawdź się w ośmiu pytaniach przekrojowych z całego rozdziału.

```quiz
title: Powtórka – osiem pytań
questions:
  - question: 'Która z poniższych liczb jest najmniejsza?'
    options:
      - text: '−19'
        correct: true
      - text: '−11'
        feedback: 'Liczba −19 leży dalej w lewo od zera niż −11.'
      - text: '−2'
      - text: '0'
        feedback: 'Zero jest większe od każdej liczby ujemnej.'
    explanation: 'Najdalej na lewo na osi leży −19, więc jest to najmniejsza z podanych liczb.'
  - question: 'W nocy w górach było −13 °C, a po południu −4 °C. Jak zmieniła się temperatura?'
    options:
      - text: 'wzrosła o 9 °C'
        correct: true
      - text: 'spadła o 9 °C'
        feedback: 'Przy −4 °C jest cieplej niż przy −13 °C, więc temperatura wzrosła.'
      - text: 'wzrosła o 17 °C'
        feedback: 'Obie temperatury są ujemne, więc nie przechodzimy przez zero: 13 − 4 = 9.'
      - text: 'spadła o 17 °C'
    explanation: 'Temperatura podniosła się z −13 °C do −4 °C, czyli wzrosła o 13 − 4 = 9 °C.'
  - question: 'Ile wynosi wynik działania −9 − (−4) + (−2)?'
    options:
      - text: '−7'
        correct: true
      - text: '−15'
        feedback: 'Pamiętaj, że −(−4) zamienia się w +4!'
      - text: '−3'
        feedback: 'Na końcu dodajemy (−2), czyli odejmujemy 2: −5 − 2 = −7.'
      - text: '−11'
    explanation: |
      Zamieniamy zapis znaków ($-(-4) = +4$ oraz $+(-2) = -2$):

      $$
      -9 + 4 - 2
      $$

      Obliczamy po kolei od lewej do prawej:

      $$
      -5 - 2 = -7
      $$
  - question: 'Ile liczb całkowitych leży między −5 a 2?'
    options:
      - text: '6'
        correct: true
      - text: '5'
        feedback: 'Sprawdź, czy policzono zero!'
      - text: '7'
        feedback: 'Nie wliczamy końców −5 oraz 2.'
      - text: '8'
    explanation: 'To liczby: −4, −3, −2, −1, 0, 1 – razem 6 liczb całkowitych.'
  - question: 'W której ćwiartce układu współrzędnych leży punkt K = (7, −2)?'
    options:
      - text: 'w IV ćwiartce'
        correct: true
      - text: 'w II ćwiartce'
        feedback: 'W II ćwiartce x jest ujemne, a y dodatnie – u nas jest odwrotnie.'
      - text: 'w III ćwiartce'
        feedback: 'W III ćwiartce obie współrzędne są ujemne.'
      - text: 'na osi X'
    explanation: 'Pierwsza współrzędna dodatnia (w prawo) i druga ujemna (w dół) to IV ćwiartka.'
  - question: 'Jaka jest długość pionowego odcinka o końcach A = (−4, −6) i B = (−4, 5)?'
    options:
      - text: '11'
        correct: true
      - text: '1'
        feedback: 'Współrzędne −6 i 5 leżą po przeciwnych stronach zera – dodajemy 6 + 5.'
      - text: '10'
      - text: '9'
    explanation: 'Oba punkty mają x = −4. Odległość między y = −6 a y = 5 wynosi 6 + 5 = 11.'
  - question: 'Jakie pole ma trójkąt o wierzchołkach P = (−4, −2), Q = (4, −2) i R = (1, 3)?'
    options:
      - text: '20'
        correct: true
      - text: '40'
        feedback: 'We wzorze na pole trójkąta dzielimy iloczyn podstawy i wysokości przez 2!'
      - text: '12'
        feedback: 'Sprawdź wysokość: od y = −2 do y = 3 jest 2 + 3 = 5, a nie 3.'
      - text: '24'
    explanation: |
      Podstawa pozioma $PQ$ biegnie od $x = -4$ do $x = 4$, a wysokość od $y = -2$ do $y = 3$:

      $$
      a = 4 + 4 = 8
      $$

      $$
      h = 2 + 3 = 5
      $$

      Podstawiamy do wzoru na pole trójkąta:

      $$
      P = \frac{8 \cdot 5}{2} = 20
      $$
  - question: 'Zaznacz wszystkie zdania prawdziwe.'
    multiple: true
    options:
      - text: 'Liczba 0 nie należy do żadnej ćwiartki, bo początek układu (0, 0) leży na obu osiach.'
        correct: true
      - text: 'Odległość między −8 a −2 wynosi 6.'
        correct: true
      - text: 'Punkt (0, 6) leży na osi X.'
        feedback: 'Punkt (0, 6) ma x = 0, więc leży na osi Y.'
      - text: 'Wynik działania 5 − (−5) jest równy 10.'
        correct: true
    explanation: |
      Sprawdzamy po kolei oba rachunki:

      $$
      8 - 2 = 6
      $$

      $$
      5 - (-5) = 5 + 5
      $$

      $$
      5 + 5 = 10
      $$

      Punkt $(0, 0)$ leży na przecięciu obu osi, więc nie należy do żadnej ćwiartki.
```

## Zadania z rozumowaniem

```reveal
title: Zadanie z rozumowaniem 1 – łódź podwodna i śmigłowiec
prompt: 'Łódź podwodna płynęła na głębokości −45 m, a następnie wynurzyła się o 18 m. Dokładnie nad nią śmigłowiec ratunkowy zniżył się z wysokości +60 m o 25 m. Na jakich poziomach znajdują się teraz oba pojazdy i jaka pionowa odległość je dzieli?'
hint: 'Oblicz osobno nowy poziom łodzi (ruch w górę to dodawanie) i nowy poziom śmigłowca (ruch w dół to odejmowanie), a potem policz ich odległość przez poziom morza 0.'
steps:
  - label: 'Krok 1 – Nowy poziom łodzi podwodnej'
    text: 'Wynurzenie to ruch w górę, więc do głębokości $-45\text{ m}$ dodajemy $18\text{ m}$.'
    eq: '-45 + 18 = -27\text{ m}'
    op: 'Obliczamy nową wysokość śmigłowca'
    why: 'Aby wyznaczyć odległość między pojazdami, musimy znać położenie obu z nich.'
  - label: 'Krok 2 – Nowa wysokość śmigłowca'
    text: 'Zniżenie to ruch w dół, więc od wysokości $60\text{ m}$ odejmujemy $25\text{ m}$.'
    eq: '60 - 25 = 35\text{ m}'
    op: 'Dodajemy odległości obu pojazdów od poziomu morza ($0$)'
    why: 'Pojazdy znajdują się po przeciwnych stronach zera (łódź pod wodą, śmigłowiec nad wodą), więc droga między nimi prowadzi przez poziom morza.'
  - label: 'Krok 3 – Pionowa odległość między pojazdami'
    eq: '27 + 35 = 62\text{ m}'
result: 'Łódź płynie na poziomie **$-27\text{ m}$**, śmigłowiec leci na wysokości **$+35\text{ m}$**, a pionowa odległość między nimi wynosi **$62\text{ m}$**.'
```

```reveal
title: Zadanie z rozumowaniem 2 – prostokąt w czterech ćwiartkach
prompt: 'Trzy wierzchołki prostokąta ABCD o bokach równoległych do osi mają współrzędne A = (−5, −3), B = (3, −3) i C = (3, 4). Wyznacz współrzędne punktu D, sprawdź, w których ćwiartkach leżą wszystkie cztery wierzchołki, oraz oblicz obwód i pole tej figury.'
hint: 'Użyj metody par współrzędnych dla punktu D, a długości boków policz przez przejście przez zero.'
steps:
  - label: 'Krok 1 – Współrzędne punktu $D$ i ćwiartki'
    text: 'Parujemy brakujące współrzędne: $x = -5$ (z punktu $A$) oraz $y = 4$ (z punktu $C$).'
    eq: 'D = (-5, 4)'
    note: 'Ćwiartki: $C = (3, 4)$ – I ćwiartka, $D = (-5, 4)$ – II, $A = (-5, -3)$ – III, $B = (3, -3)$ – IV. Prostokąt obejmuje kawałek każdej z czterech ćwiartek!'
    op: 'Obliczamy długości boków $AB$ i $BC$'
    why: 'Oba boki przechodzą przez osie układu, więc dodajemy odległości końców od zera.'
  - label: 'Krok 2 – Długości boków prostokąta'
    text: 'Bok poziomy $AB$ biegnie od $x = -5$ do $x = 3$, a bok pionowy $BC$ od $y = -3$ do $y = 4$.'
    eq: '|AB| = 5 + 3 = 8 \quad \text{oraz} \quad |BC| = 3 + 4 = 7'
    op: 'Zapisujemy sumę wszystkich czterech boków (obwód)'
    why: 'Prostokąt ma po dwa boki długości $8$ i po dwa boki długości $7$.'
  - label: 'Krok 3 – Zapis obwodu'
    eq: 'O = 2 \cdot 8 + 2 \cdot 7'
    op: 'Wykonujemy mnożenia i dodajemy wyniki'
    why: 'Najpierw mnożymy ($2 \cdot 8 = 16$ oraz $2 \cdot 7 = 14$), a potem dodajemy obie liczby.'
  - label: 'Krok 4 – Wartość obwodu'
    eq: 'O = 16 + 14 = 30'
    op: 'Obliczamy pole prostokąta ($P = a \cdot b$)'
    why: 'Pole prostokąta to iloczyn długości dwóch sąsiednich boków.'
  - label: 'Krok 5 – Pole prostokąta'
    eq: 'P = 8 \cdot 7 = 56'
result: 'Brakujący wierzchołek to **$D = (-5, 4)$** (wierzchołki leżą we wszystkich czterech ćwiartkach), obwód wynosi **$30$ jednostek**, a pole **$56$ jednostek kwadratowych**.'
```

```reveal
title: Zadanie z rozumowaniem 3 – znajdź dwa błędy
prompt: 'Igor powiedział dwa zdania: (1) „Punkt (−5, 0) leży na osi Y, bo ma minus przy piątce”. (2) „Trójkąt o wierzchołkach (−4, 2), (2, 2) i (0, −3) ma pole równe 30”. Wyjaśnij, gdzie Igor popełnił błędy, i podaj poprawne odpowiedzi.'
hint: 'W zdaniu (1) sprawdź, która współrzędna jest równa zero. W zdaniu (2) policz podstawę i wysokość, a potem sprawdź, czy Igor nie zapomniał o jednym działaniu we wzorze na pole trójkąta.'
steps:
  - label: 'Błąd 1 – Położenie punktu $(-5, 0)$'
    text: 'O tym, na której osi leży punkt, decyduje zero, a nie znak minus! Punkt $(-5, 0)$ ma $y = 0$, więc idziemy $5$ w lewo po osi poziomej i nie ruszamy się w pionie – leży na **osi $X$**.'
    eq: '(-5, 0) \text{ ma } y = 0'
    op: 'Sprawdzamy wymiary trójkąta ze zdania (2)'
    why: 'Wyznaczymy najpierw podstawę poziomą oraz wysokość trójkąta na podstawie podanych współrzędnych.'
  - label: 'Błąd 2 – Podstawa i wysokość trójkąta'
    text: 'Podstawa od $x = -4$ do $x = 2$ oraz wysokość od $y = 2$ do $y = -3$ przechodzą przez zero.'
    eq: 'a = 4 + 2 = 6 \quad \text{oraz} \quad h = 2 + 3 = 5'
    op: 'Podstawiamy wymiary do wzoru na pole trójkąta'
    why: 'Igor pomnożył $6 \cdot 5 = 30$, ale zapomniał podzielić wynik przez $2$!'
  - label: 'Błąd 2 – Poprawne pole trójkąta'
    eq: 'P = \frac{6 \cdot 5}{2} = 15'
result: '1) Punkt $(-5, 0)$ leży na **osi $X$**. 2) Prawidłowe pole trójkąta wynosi **$15$** (we wzorze na pole trójkąta dzielimy przez $2$).'
```

## Podsumowanie

- **Liczby całkowite** rozszerzają oś liczbową w lewo od zera; większa liczba zawsze leży dalej w prawo ($-2 > -10$).
- **Odległość na osi** po przeciwnych stronach zera obliczamy przez dodawanie odległości od zera, a po tej samej stronie – przez odejmowanie.
- Zapamiętaj dwa skróty znaków: $a + (-b) = a - b$ oraz $a - (-b) = a + b$.
- W **układzie współrzędnych** zawsze podajemy najpierw $x$ (w bok), potem $y$ (w górę lub w dół).
- Odcinki poziome mają równe $y$, odcinki pionowe mają równe $x$ – dzięki temu szybko policzysz boki, obwody i pola figur na kracie.
