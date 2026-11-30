---
title: "Przesuwanie wykresów y = f(x − a) + b: dlaczego minus przy x przesuwa w PRAWO?"
requirements: ["III.6"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz własnymi słowami, dlaczego znak w zapisie $f(x - a)$ działa pozornie odwrotnie niż znak w $f(x) + b$,
  - naszkicujesz wykres funkcji $y = f(x - a) + b$ przez przesunięcie wykresu $y = f(x)$ o wektor $\vec{u} = [a, b]$,
  - określisz bez zgadywania, jak przesunięcie wykresu wpływa na dziedzinę, zbiór wartości, ekstrema (np. wierzchołek paraboli) i miejsca zerowe funkcji,
  - zapiszesz wzór przesuniętej funkcji na podstawie wektora przesunięcia oraz odczytasz wektor przesunięcia z gotowego wzoru.
keywords: [przesunięcie wykresu, translacja, wektor przesunięcia, przesunięcie poziome, przesunięcie pionowe, dziedzina, zbiór wartości]
---

## Dwa termometry i transmisja z opóźnieniem

Wyobraź sobie dwa doświadczenia z wykresem temperatury powietrza $y = f(x)$, gdzie $x$ to godzina, a $y$ to temperatura w stopniach Celsjusza. Załóżmy, że w zwykły dzień najcieplej jest o 14:00 i wtedy termometr pokazuje $20^\circ\text{C}$, czyli $f(14) = 20$.

1. **Rozkalibrowany termometr.** Czujnik w ogrodzie zawsze zawyża pomiar dokładnie o $2^\circ\text{C}$. O każdej godzinie $x$ pokazuje więc wartość $g(x) = f(x) + 2$. Tu wszystko zgadza się z intuicją: dodanie $+2$ na końcu wzoru podnosi cały wykres o $2$ jednostki **w górę**. O 14:00 zobaczysz na nim $22^\circ\text{C}$.
2. **Transmisja z opóźnieniem.** Wyobraź sobie teraz, że oglądasz wykres tej samej temperatury, ale system zapisuje dane z **3-godzinnym opóźnieniem**. Kiedy na opóźnionym wykresie $h(x)$ pojawi się szczyt $20^\circ\text{C}$, który w rzeczywistości był o 14:00? Dopiero o 17:00! Na osi czasu szczyt przesunął się o $3$ jednostki **w prawo** – z godziny $14$ na godzinę $17$.

A jaki wzór ma ta opóźniona funkcja $h$? Żeby dowiedzieć się, co $h$ pokazuje o godzinie $x$, musisz sprawdzić, jaka była prawdziwa temperatura **3 godziny wcześniej**, czyli w chwili $x - 3$:

$$
h(x) = f(x - 3)
$$

Sprawdźmy to dla godziny $17$:

$$
h(17) = f(17 - 3)
$$

Ponieważ $17 - 3 = 14$, otrzymujemy $h(17) = f(14)$, czyli dokładnie $20^\circ\text{C}$. Szczyt pojawił się przy $x = 17$, czyli o $3$ w prawo – mimo że we wzorze stoi **minus**!

## Głębokie dlaczego: skąd bierze się „odwrotny” znak przy x?

```scene
model: matematyka/przesuniecia-wykresu-i-optymalizacja
title: Dlaczego x − 3 przesuwa w prawo?
caption: 'Przerywany wykres to f, biały – g(x) = f(x − a) + b. Punkt kontrolny jedzie najpierw w bok o a (niebieska strzałka), potem w pionie o b (fioletowa). Obie osie mają te same jednostki.'
height: 460
params: { tryb: przesuniecie, f: x2, a: 0, b: 0 }
controls:
  - id: f
    label: Funkcja f
    type: choice
    value: x2
    options: [{ value: x2, label: "x²" }, { value: abs, label: "|x|" }, { value: lamana, label: łamana }, { value: hiperbola, label: "2/x" }]
  - { id: a, label: 'a – w poziomie', type: slider, min: -6, max: 6, step: 1, value: 0 }
  - { id: b, label: 'b – w pionie', type: slider, min: -5, max: 5, step: 1, value: 0 }
  - { id: tabela, label: Kilka punktów naraz, type: toggle, value: false }
  - { id: wlasnosci, label: 'Dziedzina, zbiór wartości, zera', type: toggle, value: false }
steps:
  - title: Wierzchołek tam, gdzie pod kwadratem jest zero
    text: 'Dla $f(x) = x^2$ najważniejszy punkt to wierzchołek $(0, 0)$ – tam pod kwadratem stoi zero.'
    focus: punkt
    state: { f: x2, a: 0, b: 0, tabela: false, wlasnosci: false, x0: 0, cx: 0, cy: 1 }
  - title: 'g(x) = (x − 3)²'
    text: 'Żeby w nawiasie znów wyszło $0$, trzeba wrzucić $x = 3$: $g(3) = f(3 - 3) = f(0) = 0$. Wierzchołek pojawia się o $3$ **w prawo** – mimo minusa we wzorze.'
    focus: rachunek
    state: { f: x2, a: 3, b: 0, tabela: false, wlasnosci: false, x0: 0, cx: 0, cy: 1 }
  - title: Cała tabela się spóźnia
    text: 'Każdy punkt $f$ wędruje o $3$ w prawo: $(-2, 4) \to (1, 4)$, $(-1, 1) \to (2, 1)$, $(2, 4) \to (5, 4)$. Nowa funkcja dostaje te same argumenty o $3$ później.'
    focus: wykres-g
    state: { f: x2, a: 3, b: 0, tabela: true, wlasnosci: false, x0: 0, cx: 0, cy: 1 }
  - title: 'x + 2 = x − (−2)'
    text: '$k(x) = (x + 2)^2$: zero pod kwadratem już dla $x = -2$. Wykres „wyprzedza” $f$ o $2$ – jest o $2$ **w lewo**.'
    focus: wektor
    state: { f: x2, a: -2, b: 0, tabela: true, wlasnosci: false, x0: 0, cx: 0, cy: 1 }
  - title: Liczba poza nawiasem – zgodnie ze znakiem
    text: '$g(x) = (x - 3)^2 - 2$: najpierw $3$ w prawo, potem $2$ w dół. Wektor przesunięcia $\vec{u} = [3, -2]$.'
    focus: wektor
    state: { f: x2, a: 3, b: -2, tabela: false, wlasnosci: false, x0: 0, cx: 0, cy: 1 }
  - title: 'Przykład 1: dziedzina i zbiór wartości'
    text: '$g(x) = f(x - 2) - 3$: dziedzina $[-2; 4] \to [0; 6]$ (tylko $a$), zbiór wartości $[-1; 3] \to [-4; 0]$ (tylko $b$). Dawne zera $-1$ i $3$ spadły do $(1, -3)$ i $(5, -3)$ – nowym zerem jest $3$.'
    focus: miejsca-zerowe
    state: { f: lamana, a: 2, b: -3, tabela: false, wlasnosci: true, x0: 1, cx: 1, cy: 0 }
  - title: Zakazany argument też jedzie
    text: '$g(x) = \frac{2}{x - 1} - 3$: punkt wyłączony z dziedziny przesuwa się z $0$ na $1$, a cały wykres – o $1$ w prawo i $3$ w dół.'
    focus: dziedzina
    state: { f: hiperbola, a: 1, b: -3, tabela: false, wlasnosci: true, x0: 2, cx: 1, cy: -2 }
parts:
  - id: wykres-f
    name: Wykres f
    text: 'Wykres wyjściowy (przerywany) – z niego przesuwamy.'
  - id: wykres-g
    name: 'Wykres g(x) = f(x − a) + b'
    text: 'Ten sam kształt, przesunięty jak sztywny drut: nie obraca się i nie rozciąga.'
  - id: punkt
    name: Punkt kontrolny
    text: 'Punkt $(x_0, y_0)$ wykresu $f$ przechodzi w $(x_0 + a,\; y_0 + b)$.'
  - id: wektor
    name: Wektor [a, b]
    text: 'Niebieska strzałka – ruch w poziomie o $a$, fioletowa – w pionie o $b$.'
  - id: rachunek
    name: Rachunek
    text: 'Żeby w nawiasie wyszło $x_0$, trzeba wziąć $x = x_0 + a$ – stąd ruch w prawo dla $x - a$ (gdy $a > 0$).'
  - id: dziedzina
    name: Dziedzina
    text: 'Pas na osi $x$. Przesuwa się tylko o $a$ – razem z punktami wyłączonymi.'
  - id: zbior-wartosci
    name: Zbiór wartości
    text: 'Pas na osi $y$. Przesuwa się tylko o $b$.'
  - id: miejsca-zerowe
    name: Miejsca zerowe g
    text: 'Przy ruchu w pionie trzeba je wyznaczyć od nowa – ich liczba może się zmienić.'
```

To jedna z największych zagadek w szkolnej matematyce: dlaczego $f(x) + 3$ przesuwa wykres w górę (zgodnie z plusem), a $f(x - 3)$ przesuwa wykres w prawo (na przekór minusowi)? Gdy rozłożymy to na czynniki pierwsze, okaże się, że nie ma tu żadnego kaprysu matematyków – jest czysta logika.

Porównajmy funkcję wyjściową $f(x) = x^2$ z nową funkcją $g(x) = f(x - 3)$, czyli $g(x) = (x - 3)^2$. W funkcji $f$ najważniejszy punkt – wierzchołek paraboli – wypada tam, gdzie podnosimy do kwadratu **zero**, czyli dla $x = 0$.

Teraz zapytajmy: jaką liczbę $x$ trzeba wrzucić do nowej maszyny $g(x) = (x - 3)^2$, żeby pod kwadratem znowu pojawiło się zero?

$$
x - 3 = 0 \iff x = 3
$$

Dopiero przy $x = 3$ nowa funkcja dostaje do obliczeń ten sam argument $0$, który stara funkcja miała już przy $x = 0$. Cała tabela wartości „spóźnia się” o $3$ jednostki:

| Argument w $f$ | Wartość $f(x) = x^2$ | Jaki $x$ daje tę samą wartość w $g(x) = (x - 3)^2$? | Sprawdzenie $g(x)$ |
| :---: | :---: | :---: | :---: |
| $-2$ | $4$ | $-2 + 3 = 1$ | $(1 - 3)^2 = (-2)^2 = 4$ |
| $-1$ | $1$ | $-1 + 3 = 2$ | $(2 - 3)^2 = (-1)^2 = 1$ |
| $0$ | $0$ | $0 + 3 = 3$ | $(3 - 3)^2 = 0^2 = 0$ |
| $1$ | $1$ | $1 + 3 = 4$ | $(4 - 3)^2 = 1^2 = 1$ |
| $2$ | $4$ | $2 + 3 = 5$ | $(5 - 3)^2 = 2^2 = 4$ |

Każdy punkt wykresu $f$ powędrował o $3$ jednostki w **prawo**.

A co się stanie dla $k(x) = f(x + 2)$, czyli $k(x) = (x + 2)^2$? Zapisz $x + 2$ jako $x - (-2)$. Aby pod kwadratem pojawiło się zero, wystarczy wrzucić $x = -2$, bo $-2 + 2 = 0$. Nowa funkcja „wyprzedza” starą o $2$ jednostki – cały jej wykres pojawia się o $2$ jednostki w **lewo**.

```derivation
title: 'Ukryta symetria między x i y – wyprowadzenie wzoru y = f(x − a) + b'
intro: 'Tak naprawdę w przesunięciu pionowym też kryje się minus, tylko chowamy go po drugiej stronie znaku równości! Przesuwamy każdy punkt $(x_0, y_0)$ wykresu $y_0 = f(x_0)$ o $a$ w prawo i $b$ w górę.'
steps:
  - label: 'Współrzędne nowego punktu'
    eq: 'x = x_0 + a, \qquad y = y_0 + b'
    op: 'Wyznaczamy stare współrzędne $x_0$ oraz $y_0$'
    why: 'Znamy zależność $y_0 = f(x_0)$ dla starego punktu, więc chcemy wyrazić $x_0$ i $y_0$ przez nowe współrzędne $x$ i $y$.'
  - eq: 'x_0 = x - a, \qquad y_0 = y - b'
    op: 'Podstawiamy $x_0$ i $y_0$ do równania starego wykresu $y_0 = f(x_0)$'
    why: 'Punkt $(x_0, y_0)$ leżał na wykresie funkcji $f$, więc jego współrzędne spełniają równanie $y_0 = f(x_0)$.'
  - eq: 'y - b = f(x - a)'
    note: 'Zauważ, że obie zmienne zachowują się identycznie – przy obu stoi znak minus!'
    op: 'Przenosimy $-b$ na prawą stronę, aby wyznaczyć $y$'
    why: 'Wzór funkcji zapisujemy w jawnej postaci $y = \dots$, więc dodajemy $b$ do obu stron równania.'
  - eq: 'y = f(x - a) + b'
result: 'Minus przy $x$ i plus przy $b$ to efekt dokładnie tej samej reguły: dopiero przeniesienie $-b$ na prawą stronę zamienia minus przy zmiennej $y$ w znak plus.'
```

Na chłopski rozum wystarczy więc jedno rozróżnienie:
- Liczba **poza** nawiasem funkcji (jak $+b$) działa na gotowy wynik $y$ – więc przesuwa wykres w pionie dokładnie tak, jak wskazuje znak ($+b$ w górę, $-b$ w dół).
- Liczba **wewnątrz** nawiasu przy $x$ (jak $-a$) modyfikuje argument, zanim funkcja cokolwiek policzy – więc $x$ musi tę zmianę **skompensować** w przeciwną stronę ($x - a$ przesuwa w prawo o $a$, a $x + a$ przesuwa w lewo o $a$).

## Przesunięcie o wektor [a, b]

Przesunięcie równoległe (zwane także **translacją**) przesuwa cały wykres jak sztywny drut – nie obraca go, nie rozciąga ani nie odbija. Kierunek i długość tego przesunięcia opisujemy parą liczb w nawiasie kwadratowym, czyli **wektorem przesunięcia** $\vec{u} = [a, b]$:
- pierwsza współrzędna $a$ mówi o ruchu **poziomym** (wzdłuż osi $OX$): dla $a > 0$ w prawo, dla $a < 0$ w lewo,
- druga współrzędna $b$ mówi o ruchu **pionowym** (wzdłuż osi $OY$): dla $b > 0$ w górę, dla $b < 0$ w dół.

```callout
kind: definicja
title: Wykres funkcji y = f(x − a) + b
text: 'Wykres funkcji $g(x) = f(x - a) + b$ powstaje przez przesunięcie równoległe wykresu funkcji $y = f(x)$ o wektor $\vec{u} = [a, b]$, czyli o $a$ jednostek wzdłuż osi $OX$ (w prawo dla $a > 0$, w lewo dla $a < 0$) oraz o $b$ jednostek wzdłuż osi $OY$ (w górę dla $b > 0$, w dół dla $b < 0$). Każdy punkt $(x_0, y_0)$ wykresu $f$ przechodzi w punkt $(x_0 + a,\; y_0 + b)$ wykresu $g$.'
```

Zobacz ten ruch schematycznie na jednym punkcie kontrolnym i całym wykresie:

```text
    y
    ^                     * (x0 + a, y0 + b)   <-- nowy punkt wykresu g(x) = f(x - a) + b
    |                    ^
    |                    |  +b (w gore, gdy b > 0)
    |                    |
    |    * (x0, y0) ---->+
    |       stary punkt     +a (w prawo, gdy a > 0)
    |       wykresu f(x)
----+------------------------------------------------> x
    |
```

Uwaga na zapis z minusem! Gdy masz gotowy wzór i chcesz z niego odczytać wektor $\vec{u} = [a, b]$, zawsze dopasuj wnętrze nawiasu do wzorca $(x - a)$:

| Gotowy wzór $g(x)$ | Postać z minusem $f(x - a) + b$ | Współrzędne | Wektor $\vec{u}$ i opis ruchu |
| :--- | :--- | :---: | :--- |
| $g(x) = f(x - 4) + 2$ | $f(x - 4) + 2$ | $a = 4,\; b = 2$ | $\vec{u} = [4, 2]$ ($4$ w prawo, $2$ w górę) |
| $g(x) = f(x + 4) - 5$ | $f(x - (-4)) + (-5)$ | $a = -4,\; b = -5$ | $\vec{u} = [-4, -5]$ ($4$ w lewo, $5$ w dół) |
| $g(x) = f(x + 1)$ | $f(x - (-1)) + 0$ | $a = -1,\; b = 0$ | $\vec{u} = [-1, 0]$ ($1$ w lewo, bez ruchu w pionie) |
| $g(x) = f(x) - 3$ | $f(x - 0) + (-3)$ | $a = 0,\; b = -3$ | $\vec{u} = [0, -3]$ (bez ruchu w poziomie, $3$ w dół) |

```steps
title: Jak bezbłędnie naszkicować wykres y = f(x − a) + b w 4 krokach
steps:
  - icon: '1'
    title: Odczytaj wektor przesunięcia
    text: 'Porównaj wzór z postacią $y = f(x - a) + b$ i zapisz wektor $\vec{u} = [a, b]$. Pamiętaj: znak przy $x$ zmieniasz na przeciwny, a znak wyrazu wolnego $b$ zostawiasz bez zmian.'
  - icon: '2'
    title: Wybierz punkty charakterystyczne wykresu f
    text: 'Zaznacz na wyjściowym wykresie $y = f(x)$ kilka wygodnych punktów o kratowych współrzędnych: końce wykresu, wierzchołki, załamania albo punkty przecięcia z osiami.'
  - icon: '3'
    title: Przesuń każdy punkt o wektor [a, b]
    text: 'Do pierwszej współrzędnej każdego punktu dodaj $a$, a do drugiej dodaj $b$: $(x_0, y_0) \mapsto (x_0 + a,\; y_0 + b)$. Zwróć uwagę na kółka otwarte i zamalowane – po przesunięciu pozostają takie same.'
  - icon: '4'
    title: Połącz nowe punkty dokładnie takim samym kształtem
    text: 'Odcinki pozostają odcinkami tej samej długości, a krzywe zachowują identyczne wygięcie. Sprawdź kontrolnie jeden punkt, podstawiając jego $x$ do wzoru $g(x)$.'
done: Gotowe – wykres przesunięty!
```

## Co się zmienia po przesunięciu, a co nie?

Przesunięcie wykresu o wektor $\vec{u} = [a, b]$ działa na własności funkcji jak precyzyjny mechanizm zegarowy. Warto wiedzieć z góry, co się przesuwa razem z wykresem, a gdzie czyha pułapka.

| Własność funkcji $f$ | Jak zmienia się dla $g(x) = f(x - a) + b$? | Od czego zależy zmiana? |
| :--- | :--- | :--- |
| Punkt na wykresie $(x_0, y_0)$ | Przechodzi na $(x_0 + a,\; y_0 + b)$ | Od $a$ i $b$ |
| Dziedzina $D_f = [c; d]$ | Przesuwa się na $D_g = [c + a;\; d + a]$ (tak samo przesuwają się punkty wyłączone z dziedziny, np. $\mathbb{R} \setminus \{x_0\} \mapsto \mathbb{R} \setminus \{x_0 + a\}$) | Wyłącznie od $a$ (poziom) |
| Zbiór wartości $ZW_f = [m; M]$ | Przesuwa się na $ZW_g = [m + b;\; M + b]$ | Wyłącznie od $b$ (pion) |
| Przedział monotoniczności $[c; d]$ | Przesuwa się na $[c + a;\; d + a]$ (typ monotoniczności ten sam) | Wyłącznie od $a$ (poziom) |
| Wartość największa $y_{\max}$ dla $x_0$ | Nowe maksimum to $y_{\max} + b$ dla $x_0 + a$ | Wartość od $b$, argument od $a$ |
| Miejsca zerowe (gdy $b = 0$) | Każde miejsce zerowe $x_0$ przechodzi na $x_0 + a$ | Od $a$ (tylko bez ruchu w pionie!) |
| Miejsca zerowe (gdy $b \neq 0$) | **Nie da się ich po prostu przesunąć!** Ich liczba może się zmienić | Zależy od całego kształtu wykresu |

```callout
kind: uwaga
title: 'Najczęstsza pułapka: miejsca zerowe przy przesunięciu w pionie'
text: 'Funkcja $f(x) = x^2$ ma dokładnie **jedno** miejsce zerowe ($x = 0$). Jeśli przesuniesz jej wykres o $1$ w górę do $g(x) = x^2 + 1$, cały wykres wisi nad osią $OX$ – ma **zero** miejsc zerowych! Jeśli przesuniesz go o $4$ w dół do $h(x) = x^2 - 4$, przetnie oś $OX$ w dwóch miejscach ($x = -2$ i $x = 2$) – ma **dwa** miejsca zerowe. Dlatego przy przesunięciu pionowym ($b \neq 0$) nowe miejsca zerowe zawsze wyznaczasz od nowa z równania $g(x) = 0$ lub z narysowanego wykresu.'
```

## Przykłady rozwiązane krok po kroku

### Przykład 1: Przesuwamy nieznaną funkcję, znając tylko jej własności

Funkcja $f$ ma dziedzinę $D_f = [-2; 4]$ i zbiór wartości $ZW_f = [-1; 3]$. Jej jedyne miejsca zerowe to $-1$ i $3$, a wartość największą równą $3$ przyjmuje dla $x = 1$. Wyznacz dziedzinę, zbiór wartości oraz największą wartość funkcji $g(x) = f(x - 2) - 3$. Czy liczby $1$ i $5$ są miejscami zerowymi funkcji $g$?

```derivation
title: 'Przykład 1 – Analiza własności przesuniętej funkcji g(x) = f(x − 2) − 3'
steps:
  - label: 'Krok 1 – Odczytanie wektora przesunięcia'
    eq: 'g(x) = f(x - 2) - 3'
    op: 'Porównujemy wzór z postacią $f(x - a) + b$'
    why: 'W nawiasie stoi $x - 2$, więc $a = 2$ (przesunięcie o $2$ w prawo). Na końcu stoi $-3$, więc $b = -3$ (przesunięcie o $3$ w dół).'
  - eq: '\vec{u} = [2, -3]'
  - label: 'Krok 2 – Wyznaczenie dziedziny'
    text: 'Dziedzina zależy wyłącznie od przesunięcia poziomego $a = 2$. Dodajemy $2$ do obu końców $D_f = [-2; 4]$:'
    eq: 'D_g = [-2 + 2;\; 4 + 2]'
    op: 'Obliczamy nowe końce przedziału dziedziny'
    why: 'Każdy dozwolony argument przesuwa się wzdłuż osi $OX$ o $2$ jednostki w prawo.'
  - eq: 'D_g = [0;\; 6]'
  - label: 'Krok 3 – Wyznaczenie zbioru wartości'
    text: 'Zbiór wartości zależy wyłącznie od przesunięcia pionowego $b = -3$. Odejmujemy $3$ od obu końców $ZW_f = [-1; 3]$:'
    eq: 'ZW_g = [-1 - 3;\; 3 - 3]'
    op: 'Obliczamy nowe końce zbioru wartości'
    why: 'Każda wartość funkcji obniża się wzdłuż osi $OY$ o $3$ jednostki w dół.'
  - eq: 'ZW_g = [-4;\; 0]'
  - label: 'Krok 4 – Wartość największa'
    text: 'Punkt maksymalny $(1, 3)$ przesuwa się o wektor $\vec{u} = [2, -3]$:'
    eq: '(1 + 2,\; 3 - 3)'
    op: 'Obliczamy współrzędne nowego punktu maksimum'
    why: 'Do pierwszej współrzędnej dodajemy $a = 2$, a do drugiej dodajemy $b = -3$.'
  - eq: '(3, 0)'
    note: 'Największa wartość funkcji $g$ wynosi $0$ i jest przyjmowana dla $x = 3$.'
  - label: 'Krok 5 – Sprawdzenie miejsc zerowych'
    text: 'Dawne miejsca zerowe $(-1, 0)$ oraz $(3, 0)$ przeszły w punkty $(1, -3)$ i $(5, -3)$ – ich druga współrzędna to $-3 \neq 0$, więc $1$ i $5$ **nie są** miejscami zerowymi $g$. Sprawdźmy natomiast $x = 3$:'
    eq: 'g(3) = f(3 - 2) - 3'
    op: 'Obliczamy argument w nawiasie ($3 - 2 = 1$)'
    why: 'Wiemy z treści zadania, że $f(1) = 3$.'
  - eq: 'g(3) = f(1) - 3'
    op: 'Podstawiamy $f(1) = 3$'
    why: 'Wartość największa funkcji $f$ dla $x = 1$ wynosi $3$.'
  - eq: 'g(3) = 3 - 3'
    op: 'Wykonujemy odejmowanie'
    why: 'Otrzymujemy $0$, co potwierdza, że punkt $(3, 0)$ leży na osi $OX$.'
  - eq: 'g(3) = 0'
result: 'Mamy $D_g = [0; 6]$, $ZW_g = [-4; 0]$ oraz $y_{\max} = 0$ dla $x = 3$. Liczby $1$ i $5$ nie są miejscami zerowymi funkcji $g$ – miejscem zerowym stała się natomiast liczba $3$.'
```

### Przykład 2: Zapisywanie wzorów po przesunięciu

Zapisz wzór funkcji $g$, której wykres powstaje z przesunięcia wykresu podanej funkcji $f$ o wskazany wektor $\vec{u}$.

```derivation
title: 'Przykład 2 – Wyznaczanie wzoru g(x) = f(x − a) + b dla trzech funkcji'
steps:
  - label: 'Podpunkt a) f(x) = x², wektor u = [3, −2]'
    eq: 'g(x) = f(x - 3) - 2'
    op: 'Wstawiamy $(x - 3)$ w miejsce $x$ we wzorze $f(x) = x^2$ i dopisujemy $-2$'
    why: 'Pierwsza współrzędna $a = 3$ daje $x - 3$ w argumencie, a druga współrzędna $b = -2$ odejmuje $2$ od całej wartości.'
  - eq: 'g(x) = (x - 3)^2 - 2'
  - label: 'Podpunkt b) f(x) = |x|, wektor u = [−4, 5]'
    eq: 'g(x) = f(x - (-4)) + 5'
    op: 'Upraszczamy podwójny minus i wstawiamy $x + 4$ pod wartość bezwzględną'
    why: 'Dla $a = -4$ wyrażenie $x - a$ przyjmuje postać $x - (-4)$, czyli $x + 4$, a $b = 5$ dodaje $+5$ na końcu.'
  - eq: 'g(x) = \lvert x + 4 \rvert + 5'
  - label: 'Podpunkt c) f(x) = 2/x, wektor u = [1, −3]'
    eq: 'g(x) = f(x - 1) - 3'
    op: 'Wstawiamy $(x - 1)$ w miejsce $x$ w mianowniku ułamka i odejmujemy $3$'
    why: 'Zastępujemy każde wystąpienie $x$ wyrażeniem $(x - 1)$, zachowując strukturę ułamka.'
  - eq: 'g(x) = \frac{2}{x - 1} - 3'
result: 'Pamiętaj o wstawianiu $(x - a)$ w nawiasie w miejsce **każdego** wystąpienia $x$ we wzorze. W podpunkcie c) zakazany argument w dziedzinie również przesunął się o $1$ w prawo: z $D_f = \mathbb{R} \setminus \{0\}$ na $D_g = \mathbb{R} \setminus \{1\}$.'
```

*(Uwaga praktyczna: gdyby na przykład $f(x) = 2x^2 - 5x$, to po przesunięciu o $[3, 0]$ otrzymasz $2(x - 3)^2 - 5(x - 3)$, a nie $2x^2 - 5x - 3$.)*

### Przykład 3: Odczytywanie wektora z gotowego wzoru

```derivation
title: 'Przykład 3 – Odczytanie wektora przesunięcia dla g(x) = (x + 5)² − 7'
intro: 'Szukamy wektora $\vec{u} = [a, b]$, o jaki przesunięto wykres funkcji $f(x) = x^2$, aby otrzymać wykres funkcji $g(x) = (x + 5)^2 - 7$.'
steps:
  - eq: 'g(x) = (x + 5)^2 - 7'
    op: 'Zapisujemy wzór w postaci $f(x - a) + b$ z wyraźnym minusem w nawiasie'
    why: 'Zamiana $+5$ na $-(-5)$ chroni przed błędem znaku przy odczytywaniu pierwszej współrzędnej wektora.'
  - eq: 'g(x) = \bigl(x - (-5)\bigr)^2 + (-7)'
    op: 'Odczytujemy współrzędne $a = -5$ oraz $b = -7$'
    why: 'Z wzorca $f(x - a) + b$ od razu dostajemy obie współrzędne wektora przesunięcia.'
  - eq: '\vec{u} = [-5, -7]'
  - label: 'Kontrola na wierzchołku paraboli'
    text: 'W funkcji $f$ wierzchołek leżał w $(0, 0)$. Sprawdzamy wartość funkcji $g$ dla $x = -5$:'
    eq: 'g(-5) = (-5 + 5)^2 - 7'
    op: 'Obliczamy wartość nawiasu $(-5 + 5 = 0)$'
    why: 'Kwadrat zera wynosi $0$, więc zostaje sam wyraz wolny $-7$.'
  - eq: 'g(-5) = -7'
result: 'Wykres przesunięto o wektor $\vec{u} = [-5, -7]$ (o $5$ jednostek w lewo i $7$ w dół). Nowy wierzchołek to $(-5, -7)$, co potwierdza obliczenie.'
```

## Czas na samodzielną próbę

```reveal
title: 'Zadanie 1 – Własności po przesunięciu'
prompt: 'Funkcja $f$ ma dziedzinę $D_f = [-4; 2]$, zbiór wartości $ZW_f = [1; 6]$ i jest rosnąca w całym przedziale $[-4; 2]$. Wyznacz dziedzinę, zbiór wartości oraz przedział monotoniczności funkcji $g(x) = f(x + 3) + 2$.'
hint: 'Zapisz $x + 3$ jako $x - (-3)$, żeby bezbłędnie odczytać pierwszą współrzędną wektora $\vec{u} = [a, b]$. Pamiętaj, co zmienia $a$, a co zmienia $b$.'
steps:
  - label: 'Krok 1 – Odczytanie wektora przesunięcia'
    eq: 'g(x) = f(x + 3) + 2'
    op: 'Przepisujemy argument jako $x - (-3)$'
    why: 'Dopasowanie do wzorca $f(x - a) + b$ pokazuje wyraźnie, że $a = -3$ (ruch o $3$ w lewo) oraz $b = 2$ (ruch o $2$ w górę).'
  - eq: '\vec{u} = [-3, 2]'
  - label: 'Krok 2 – Dziedzina funkcji g'
    text: 'Dodajemy $a = -3$ (czyli odejmujemy $3$) od obu końców dziedziny $D_f = [-4; 2]$:'
    eq: 'D_g = [-4 - 3;\; 2 - 3]'
    op: 'Wykonujemy odejmowanie na końcach przedziału'
    why: 'Przesunięcie w poziomie przesuwa dziedzinę wzdłuż osi $OX$ o $3$ jednostki w lewo.'
  - eq: 'D_g = [-7;\; -1]'
  - label: 'Krok 3 – Zbiór wartości funkcji g'
    text: 'Dodajemy $b = 2$ do obu końców zbioru wartości $ZW_f = [1; 6]$:'
    eq: 'ZW_g = [1 + 2;\; 6 + 2]'
    op: 'Wykonujemy dodawanie na końcach przedziału'
    why: 'Przesunięcie w pionie podnosi zbiór wartości wzdłuż osi $OY$ o $2$ jednostki w górę.'
  - eq: 'ZW_g = [3;\; 8]'
  - label: 'Krok 4 – Monotoniczność funkcji g'
    text: 'Przesunięcie równoległe nie zmienia kształtu wykresu ani typu monotoniczności, lecz przesuwa przedział monotoniczności tak samo jak dziedzinę (o $a = -3$).'
result: 'Funkcja $g$ ma dziedzinę $D_g = [-7; -1]$, zbiór wartości $ZW_g = [3; 8]$ i jest **rosnąca** w całym przedziale $[-7; -1]$.'
```

```reveal
title: 'Zadanie 2 – Przesuwanie funkcji, która już jest przesunięta'
prompt: 'Wykres funkcji $f(x) = x^2 - 1$ przesunięto o wektor $\vec{u} = [2, -4]$, otrzymując wykres funkcji $g$. Zapisz wzór funkcji $g$, podaj współrzędne jej wierzchołka oraz zbiór wartości.'
hint: 'Oblicz $g(x) = f(x - 2) - 4$. W miejsce $x$ we wzorze $f(x) = x^2 - 1$ wstaw $(x - 2)$, a potem od całego wyrażenia odejmij $4$.'
steps:
  - label: 'Krok 1 – Wyznaczenie wzoru funkcji g'
    eq: 'g(x) = f(x - 2) - 4'
    op: 'Podstawiamy $(x - 2)$ w miejsce $x$ we wzorze $f(x) = x^2 - 1$'
    why: 'Wektor $\vec{u} = [2, -4]$ wymaga zastąpienia $x$ przez $(x - 2)$ w całym wzorze funkcji $f$, a następnie odjęcia $4$ na końcu.'
  - eq: 'g(x) = \bigl((x - 2)^2 - 1\bigr) - 4'
    op: 'Opuszczamy zewnętrzny nawias i redukujemy wyrazy wolne'
    why: 'Liczby $-1$ oraz $-4$ dają razem $-5$; kwadratu $(x - 2)^2$ nie trzeba rozwijać, bo od razu widać postać kanoniczną.'
  - eq: 'g(x) = (x - 2)^2 - 5'
  - label: 'Krok 2 – Współrzędne wierzchołka'
    text: 'Wykres $f(x) = x^2 - 1$ ma wierzchołek $W_f(0, -1)$. Przesuwamy go o wektor $\vec{u} = [2, -4]$:'
    eq: 'W_g(0 + 2,\; -1 - 4)'
    op: 'Obliczamy obie współrzędne wierzchołka'
    why: 'Każdy punkt wykresu przesuwa się według reguły $(x_0 + a,\; y_0 + b)$.'
  - eq: 'W_g(2, -5)'
  - label: 'Krok 3 – Zbiór wartości'
    eq: '(x - 2)^2 \ge 0'
    op: 'Odejmujemy $5$ od obu stron nierówności'
    why: 'Kwadrat liczby rzeczywistej jest zawsze nieujemny, więc dodanie $-5$ wyznacza najmniejszą możliwą wartość funkcji $g$.'
  - eq: '(x - 2)^2 - 5 \ge -5'
    note: 'Stąd $g(x) \ge -5$ dla każdego $x \in \mathbb{R}$, czyli $ZW_g = [-5; +\infty)$.'
result: 'Szukany wzór to $g(x) = (x - 2)^2 - 5$, wierzchołek leży w punkcie $W_g(2, -5)$, a zbiór wartości to $ZW_g = [-5; +\infty)$.'
```

## Połącz wzór z przesunięciem

```match
title: Dopasuj wzór nowej funkcji do opisu przesunięcia wykresu y = f(x)
pairs:
  - { left: '$y = f(x - 4) + 1$', right: 'wektor $[4, 1]$ – $4$ w prawo i $1$ w górę' }
  - { left: '$y = f(x + 4) - 1$', right: 'wektor $[-4, -1]$ – $4$ w lewo i $1$ w dół' }
  - { left: '$y = f(x + 2)$', right: 'wektor $[-2, 0]$ – $2$ w lewo, bez ruchu w pionie' }
  - { left: '$y = f(x) - 5$', right: 'wektor $[0, -5]$ – $5$ w dół, bez ruchu w poziomie' }
  - { left: '$y = f(x - 3) - 2$', right: 'wektor $[3, -2]$ – $3$ w prawo i $2$ w dół' }
```

## Sprawdź się

```quiz
title: Sprawdź, czy panujesz nad przesunięciami wykresów
questions:
  - question: 'Dlaczego wykres funkcji $g(x) = f(x - 5)$ jest przesunięty względem wykresu $f(x)$ o $5$ jednostek w PRAWO, mimo że we wzorze stoi znak minus?'
    options:
      - text: 'Ponieważ w układzie współrzędnych liczby ujemne leżą po prawej stronie osi $OY$.'
        feedback: 'Liczby ujemne na osi $OX$ leżą po lewej stronie zera, nie po prawej.'
      - text: 'Ponieważ żeby uzyskać tę samą wartość co dawniej dla $x_0$, musisz podstawić do $g$ argument o $5$ większy ($x = x_0 + 5$), bo $g(x_0 + 5) = f(x_0)$.'
        correct: true
      - text: 'Ponieważ znak minus zawsze odwraca wykres symetrycznie względem osi $OY$.'
        feedback: 'Odbicie względem osi $OY$ daje $f(-x)$, a tutaj odejmujemy stałą od argumentu: $f(x - 5)$.'
      - text: 'To wyłącznie umowa matematyków – w rzeczywistości minus powinien przesuwać w lewo.'
        feedback: 'To nie jest dowolna umowa, lecz konieczność rachunkowa: sprawdź dla $f(x) = x^2$, gdzie $(x - 5)^2 = 0$ dopiero dla $x = 5$.'
    explanation: 'Nowa funkcja $g(x) = f(x - 5)$ odczytuje wartości funkcji $f$ z opóźnieniem o $5$ jednostek. Żeby w nawiasie dostać $x_0$, musisz użyć $x = x_0 + 5$, więc każdy punkt wykresu pojawia się o $5$ jednostek dalej w prawo.'

  - question: 'Funkcja $f$ ma dziedzinę $D_f = [-3; 5]$ oraz zbiór wartości $ZW_f = [-2; 4]$. Jaką dziedzinę i jaki zbiór wartości ma funkcja $g(x) = f(x + 2) - 1$?'
    options:
      - text: '$D_g = [-1; 7]$, $ZW_g = [-3; 3]$'
        feedback: 'Uwaga na znak przy $x$: zapis $f(x + 2) = f(x - (-2))$ oznacza przesunięcie o $2$ w LEWO, więc od końców dziedziny odejmujemy $2$.'
      - text: '$D_g = [-5; 3]$, $ZW_g = [-1; 5]$'
        feedback: 'Dziedzina jest poprawna, ale $-1$ poza nawiasem przesuwa wykres o $1$ w DÓŁ, więc od końców zbioru wartości odejmujemy $1$.'
      - text: '$D_g = [-5; 3]$, $ZW_g = [-3; 3]$'
        correct: true
      - text: '$D_g = [-1; 7]$, $ZW_g = [-1; 5]$'
        feedback: 'Oba kierunki zostały pomylone: $x + 2$ przesuwa w lewo (odejmujemy $2$ od dziedziny), a $-1$ przesuwa w dół (odejmujemy $1$ od zbioru wartości).'
    explanation: |
      Dla funkcji $g(x) = f(x + 2) - 1$ wektor przesunięcia wynosi $\vec{u} = [-2, -1]$.

      Dziedzinę przesuwamy w poziomie o $a = -2$:

      $$
      D_g = [-3 - 2;\; 5 - 2] = [-5;\; 3]
      $$

      Zbiór wartości przesuwamy w pionie o $b = -1$:

      $$
      ZW_g = [-2 - 1;\; 4 - 1] = [-3;\; 3]
      $$

  - question: 'Funkcja $f$ ma dokładnie jedno miejsce zerowe równe $4$. Które zdanie jest na pewno prawdziwe?'
    options:
      - text: 'Funkcja $g(x) = f(x - 3)$ ma dokładnie jedno miejsce zerowe równe $1$.'
        feedback: 'Dla $x = 1$ otrzymujemy $g(1) = f(-2)$, a wiemy tylko, że $f(4) = 0$. Dopiero dla $x = 7$ argumentem funkcji $f$ staje się $4$.'
      - text: 'Funkcja $h(x) = f(x) - 3$ ma dokładnie jedno miejsce zerowe równe $1$.'
        feedback: 'Przesunięcie w pionie zmienia wysokości punktów, więc nie znamy miejsc zerowych $h$ bez znajomości całego wykresu $f$.'
      - text: 'Funkcja $h(x) = f(x) + 3$ ma dokładnie jedno miejsce zerowe równe $7$.'
        feedback: 'Przesunięcie w górę o $3$ nie przesuwa miejsc zerowych w prawo – funkcja $h$ może mieć zero, jedno, dwa lub więcej miejsc zerowych.'
      - text: 'Funkcja $g(x) = f(x - 3)$ ma dokładnie jedno miejsce zerowe równe $7$.'
        correct: true
    explanation: |
      Przesunięcie czysto poziome ($b = 0$) przesuwa każdy punkt na osi $OX$ o $3$ jednostki w prawo.

      Sprawdzamy wartość funkcji $g(x) = f(x - 3)$ dla $x = 7$:

      $$
      g(7) = f(7 - 3)
      $$

      Ponieważ $7 - 3 = 4$ oraz $f(4) = 0$, otrzymujemy:

      $$
      g(7) = f(4) = 0
      $$

  - question: 'O jaki wektor przesunięto wykres funkcji $f(x) = \lvert x \rvert$, aby otrzymać wykres funkcji $g(x) = \lvert x + 3 \rvert - 6$?'
    options:
      - text: '$\vec{u} = [-3, -6]$ (o $3$ w lewo i $6$ w dół)'
        correct: true
      - text: '$\vec{u} = [3, -6]$ (o $3$ w prawo i $6$ w dół)'
        feedback: 'Zauważ, że dla $x = -3$ wyrażenie pod wartością bezwzględną się zeruje: $\lvert -3 + 3 \rvert = 0$. Ostrze wykresu stoi więc w $x = -3$, czyli $3$ w lewo.'
      - text: '$\vec{u} = [-3, 6]$ (o $3$ w lewo i $6$ w górę)'
        feedback: 'Wyraz $-6$ stoi poza wartością bezwzględną, więc obniża wszystkie wartości o $6$ (w dół).'
      - text: '$\vec{u} = [3, 6]$ (o $3$ w prawo i $6$ w górę)'
        feedback: 'Oba znaki zostały odczytane błędnie: w nawiasie $x + 3 = x - (-3)$ daje $a = -3$, a wyraz wolny $-6$ daje $b = -6$.'
    explanation: 'Zapisujemy $g(x) = \lvert x - (-3) \rvert + (-6)$. Odczytujemy wprost $a = -3$ i $b = -6$, więc wykres powędrował o $3$ jednostki w lewo i $6$ jednostek w dół.'
```

## Podsumowanie

- **Różnica między „w środku” a „na zewnątrz”:** liczba $+b$ poza funkcją zmienia gotowy wynik $y$ (zgodnie ze znakiem: $+b$ w górę, $-b$ w dół), a liczba $-a$ przy argumencie $x$ wymaga kompensacji (pozornie na przekór znakowi: $x - a$ w prawo o $a$, $x + a$ w lewo o $a$).
- **Wektor przesunięcia:** wykres funkcji $g(x) = f(x - a) + b$ powstaje z wykresu $y = f(x)$ przez przesunięcie o wektor $\vec{u} = [a, b]$.
- **Reguła na punkt:** każdy punkt $(x_0, y_0)$ wykresu $f$ przechodzi na punkt $(x_0 + a,\; y_0 + b)$ wykresu $g$.
- **Rozdzielenie osi:** przesunięcie poziome ($a$) zmienia dziedzinę i przedziały monotoniczności, a przesunięcie pionowe ($b$) zmienia zbiór wartości.
- **Uwaga na miejsca zerowe:** przesunięcie wyłącznie poziome ($b = 0$) przesuwa miejsca zerowe o $a$, natomiast przy przesunięciu pionowym ($b \neq 0$) miejsca zerowe i nawet ich liczba mogą się całkowicie zmienić.
