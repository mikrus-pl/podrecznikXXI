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

W fizyce, analizie danych i elektronice ten sam wykres często pojawia się przesunięty w czasie albo w poziomie. Tak zachowuje się opóźniony sygnał z czujnika, korekta błędu pomiaru albo wykres ruchu rozpoczynającego się później.

Zrozumienie przesunięć pozwala szybko szkicować nowe wykresy bez liczenia tabeli punktów od zera. Ułatwia też odczytywanie wzorów funkcji kwadratowych, wartości bezwzględnej oraz hiperboli.

Wyobraź sobie dwa doświadczenia z wykresem temperatury powietrza $y = f(x)$. Litera $x$ oznacza **argument** (wejście funkcji – tutaj godzinę), a $y = f(x)$ oznacza **wartość funkcji** (wynik – tutaj temperaturę w stopniach Celsjusza). Załóżmy, że najcieplej jest o 14:00 i termometr pokazuje wtedy $20^\circ\text{C}$, czyli $f(14) = 20$.

1. **Rozkalibrowany termometr.** Czujnik w ogrodzie zawsze zawyża pomiar dokładnie o $2^\circ\text{C}$. O każdej godzinie $x$ pokazuje więc wartość $g(x) = f(x) + 2$. Dodanie $+2$ na końcu wzoru podnosi cały wykres o $2$ jednostki **w górę**. O 14:00 odczytasz na nim $22^\circ\text{C}$.
2. **Transmisja z opóźnieniem.** System zapisuje teraz tę samą temperaturę z **3-godzinnym opóźnieniem**. Kiedy na opóźnionym wykresie $h(x)$ pojawi się szczyt $20^\circ\text{C}$, który w rzeczywistości wystąpił o 14:00? Dopiero o 17:00! Na osi czasu szczyt przesunął się o $3$ jednostki **w prawo** – z godziny $14$ na godzinę $17$.

Jaki wzór ma ta opóźniona funkcja $h$? Aby sprawdzić, co $h$ pokazuje o godzinie $x$, trzeba zajrzeć do prawdziwej temperatury sprzed $3$ godzin, czyli z chwili $x - 3$:

$$
h(x) = f(x - 3)
$$

Sprawdźmy to dla godziny $17$:

$$
h(17) = f(17 - 3)
$$

Ponieważ $17 - 3 = 14$, otrzymujemy $h(17) = f(14)$, czyli dokładnie $20^\circ\text{C}$. Szczyt pojawił się przy $x = 17$, czyli o $3$ w prawo – mimo że we wzorze stoi **minus**!

```recap
title: Zanim zaczniesz – trzy pojęcia, z których korzysta ta lekcja
tabs:
  - label: Funkcja, dziedzina i zbiór wartości
    text: |
      Funkcja przypisuje każdemu dozwolonemu argumentowi $x$ dokładnie jedną wartość $y = f(x)$. **Dziedzina** ($D_f$) to zbiór wszystkich dozwolonych argumentów $x$, a **zbiór wartości** ($ZW_f$) to zbiór wszystkich otrzymanych wyników $y$.
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/funkcja-i-jej-wykres
  - label: Przedziały liczbowe na osi
    text: |
      Nawias kwadratowy w przedziale $[c; d]$ oznacza, że końce $c$ i $d$ należą do przedziału (kółko zamalowane). Nawias okrągły $(c; d)$ oznacza, że końce do niego nie należą (kółko otwarte).
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-i-5
  - label: Zapis wzorów i symbol równoważności
    text: |
      Symbol $\iff$ czytamy jako „wtedy i tylko wtedy, gdy”. Zapis $\mathbb{R} \setminus \{1\}$ oznacza wszystkie liczby rzeczywiste oprócz liczby $1$.
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/podstawy-znaki-i-wzory
```

## Głębokie dlaczego: skąd bierze się „odwrotny” znak przy x?

To jedna z najczęstszych zagadek w szkolnej matematyce. Dlaczego $f(x) + 3$ przesuwa wykres w górę (zgodnie z plusem), a $f(x - 3)$ przesuwa go w prawo (na przekór minusowi)? Gdy rozłożymy ten mechanizm na proste kroki, zobaczymy czystą logikę.

Porównajmy funkcję wyjściową $f(x) = x^2$ z nową funkcją $g(x) = f(x - 3)$, czyli $g(x) = (x - 3)^2$. W funkcji $f$ najważniejszy punkt to **wierzchołek paraboli** – jej punkt zwrotny, położony najniżej na wykresie. Wypada on w $(0, 0)$, czyli tam, gdzie podnosimy do kwadratu **zero**.

Zapytajmy teraz: jaką liczbę $x$ trzeba podstawić do nowej funkcji $g(x) = (x - 3)^2$, aby pod kwadratem znowu pojawiło się zero?

$$
x - 3 = 0 \iff x = 3
$$

Dopiero przy $x = 3$ nowa funkcja otrzymuje ten sam argument $0$, który stara funkcja miała już przy $x = 0$. Cała tabela wartości „spóźnia się” o $3$ jednostki:

| Argument w $f$ | Wartość $f(x) = x^2$ | Jaki $x$ daje tę samą wartość w $g(x) = (x - 3)^2$? | Sprawdzenie $g(x)$ |
| :---: | :---: | :---: | :---: |
| $-2$ | $4$ | $-2 + 3 = 1$ | $(1 - 3)^2 = (-2)^2 = 4$ |
| $-1$ | $1$ | $-1 + 3 = 2$ | $(2 - 3)^2 = (-1)^2 = 1$ |
| $0$ | $0$ | $0 + 3 = 3$ | $(3 - 3)^2 = 0^2 = 0$ |
| $1$ | $1$ | $1 + 3 = 4$ | $(4 - 3)^2 = 1^2 = 1$ |
| $2$ | $4$ | $2 + 3 = 5$ | $(5 - 3)^2 = 2^2 = 4$ |

Każdy punkt wykresu $f$ powędrował o $3$ jednostki w **prawo**.

A co dzieje się dla $k(x) = f(x + 2)$, czyli $k(x) = (x + 2)^2$? Zapisz $x + 2$ jako $x - (-2)$. Aby pod kwadratem pojawiło się zero, wystarczy podstawić $x = -2$, bo $-2 + 2 = 0$. Nowa funkcja „wyprzedza” starą o $2$ jednostki – cały jej wykres przesuwa się o $2$ jednostki w **lewo**.

Przetestuj teraz ten mechanizm interaktywnie dla kilku różnych wykresów.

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

```derivation
title: 'Ukryta symetria między x i y'
intro: 'Tak naprawdę w przesunięciu pionowym też kryje się minus, tylko chowamy go po drugiej stronie znaku równości! Przesuwamy każdy punkt $(x_0, y_0)$ wykresu $y_0 = f(x_0)$ o $a$ w prawo i $b$ w górę.'
task: '(x_0,\; y_0) \mapsto (x_0 + a,\; y_0 + b)'
idea: 'Wykres $f$ to zbiór punktów, których współrzędne spełniają równanie $y_0 = f(x_0)$. Nowy punkt powstaje ze starego przez dodanie $a$ i $b$. Wyrażamy stare współrzędne przez nowe, wstawiamy je do starego równania – i dostajemy równanie nowego wykresu.'
steps:
  - eq: 'x = x_0 + a, \qquad y = y_0 + b'
    op: 'Wyznaczamy stare współrzędne: odejmujemy $a$ i $b$'
    why: 'O starym punkcie wiemy tylko, że $y_0 = f(x_0)$. Żeby z tego skorzystać, potrzebujemy $x_0$ i $y_0$ wyrażonych przez nowe $x$ i $y$ – odejmujemy więc to, co dodaliśmy.'
  - eq: 'x_0 = x - a, \qquad y_0 = y - b'
    op: 'Wstawiamy je do równania starego wykresu $y_0 = f(x_0)$'
    why: 'Stary punkt leżał na wykresie $f$, więc jego współrzędne spełniają $y_0 = f(x_0)$ – bez względu na to, jak je zapiszemy.'
  - eq: 'y - b = f(x - a)'
    note: 'Zauważ, że obie zmienne zachowują się identycznie – przy obu stoi znak minus!'
    op: 'Dodajemy $b$ do obu stron'
    why: 'Wzór funkcji zapisujemy w postaci $y = \dots$. Dodanie $b$ do obu stron zachowuje równość, a minus przy $y$ zamienia się w plus po drugiej stronie.'
final: 'y = f(x - a) + b'
result: 'Minus przy $x$ i plus przy $b$ to efekt dokładnie tej samej reguły: dopiero przeniesienie $-b$ na prawą stronę zamienia minus przy zmiennej $y$ w znak plus.'
```

W skrócie wystarczy zapamiętać jedno rozróżnienie:
- Liczba **poza** nawiasem funkcji (jak $+b$) działa na gotowy wynik $y$. Dlatego przesuwa wykres w pionie zgodnie ze znakiem: $+b$ w górę, a $-b$ w dół.
- Liczba **wewnątrz** nawiasu przy $x$ (jak $-a$) zmienia argument przed obliczeniem funkcji. Nowe $x$ musi tę zmianę **skompensować** w przeciwną stronę: $x - a$ przesuwa w prawo o $a$, a $x + a$ w lewo o $a$.

## Przesunięcie o wektor [a, b]

**Przesunięcie równoległe** (zwane też **translacją**) przenosi każdy punkt wykresu w tym samym kierunku i o tę samą odległość. Cały wykres zachowuje się jak sztywny drut – nie obraca się, nie rozciąga ani nie odbija.

Taki ruch opisujemy **wektorem przesunięcia** $\vec{u} = [a, b]$, czyli parą dwóch liczb w nawiasie kwadratowym. Uwaga: wektor $[a, b]$ to **nie** jest punkt o współrzędnych $(a, b)$, lecz przepis na przesunięcie:
- pierwsza współrzędna $a$ mówi o ruchu **poziomym** (wzdłuż osi $OX$): dla $a > 0$ w prawo, a dla $a < 0$ w lewo,
- druga współrzędna $b$ mówi o ruchu **pionowym** (wzdłuż osi $OY$): dla $b > 0$ w górę, a dla $b < 0$ w dół.

```callout
kind: definicja
title: Wykres funkcji y = f(x − a) + b
text: 'Wykres funkcji $g(x) = f(x - a) + b$ powstaje przez przesunięcie równoległe wykresu $y = f(x)$ o wektor $\vec{u} = [a, b]$. Przesuwamy go o $a$ wzdłuż osi $OX$ (w prawo dla $a > 0$, w lewo dla $a < 0$) oraz o $b$ wzdłuż osi $OY$ (w górę dla $b > 0$, w dół dla $b < 0$). Każdy punkt $(x_0, y_0)$ wykresu $f$ przechodzi w punkt $(x_0 + a,\; y_0 + b)$ wykresu $g$.'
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

Przesunięcie wykresu o wektor $\vec{u} = [a, b]$ zmienia własności funkcji w bardzo przewidywalny sposób. Zanim spojrzysz na tabelę, przypomnijmy krótko, na której osi odczytujemy każdą własność:
- **dziedzina ($D_f$)** – zbiór dozwolonych argumentów na osi poziomej $OX$,
- **zbiór wartości ($ZW_f$)** – zbiór wszystkich wyników na osi pionowej $OY$,
- **przedział monotoniczności** – fragment osi $OX$, na którym funkcja stale rośnie albo stale maleje,
- **miejsce zerowe** – taki argument $x$ na osi $OX$, dla którego wartość funkcji wynosi zero ($f(x) = 0$); to pojedyncza liczba, a nie cały punkt $(x, 0)$.

Ruch poziomy o $a$ przesuwa własności leżące na osi $OX$, a ruch pionowy o $b$ – własności leżące na osi $OY$:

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
title: 'Przykład 1 – własności przesuniętej funkcji'
idea: 'Porównujemy $g(x) = f(x - 2) - 3$ ze wzorem $f(x - a) + b$: w nawiasie stoi $x - 2$, więc $a = 2$ (o $2$ w prawo), a na końcu $-3$, więc $b = -3$ (o $3$ w dół). Wykres przesuwa się o $\vec{u} = [2, -3]$ – każdy punkt $(x_0, y_0)$ przechodzi w $(x_0 + 2,\; y_0 - 3)$.'
parts:
  - label: 'a) dziedzina'
    task: 'D_f = [-2;\; 4]'
    idea: 'Dziedzina to argumenty, czyli położenia na osi $x$. Zmienia ją tylko ruch poziomy $a = 2$: oba końce przesuwają się o $2$ w prawo.'
    steps:
      - eq: 'D_g = [-2 + 2;\; 4 + 2]'
        op: 'Liczymy nowe końce'
    final: 'D_g = [0;\; 6]'
  - label: 'b) zbiór wartości'
    task: 'ZW_f = [-1;\; 3]'
    idea: 'Zbiór wartości to wysokości punktów wykresu, czyli położenia na osi $y$. Zmienia go tylko ruch pionowy $b = -3$: oba końce obniżają się o $3$.'
    steps:
      - eq: 'ZW_g = [-1 - 3;\; 3 - 3]'
        op: 'Liczymy nowe końce'
    final: 'ZW_g = [-4;\; 0]'
  - label: 'c) wartość największa'
    task: 'f(1) = 3'
    idea: 'Najwyżej położony punkt wykresu $f$ to $(1, 3)$. Przesunięcie nie zmienia kształtu wykresu, więc ten punkt nadal jest najwyżej – tylko w nowym miejscu.'
    steps:
      - eq: '(1 + 2,\; 3 - 3) = (3,\; 0)'
        op: 'Druga współrzędna to wartość największa, pierwsza – argument, dla którego jest przyjmowana'
    final: 'y_{\max} = 0 \ \text{dla} \ x = 3'
  - label: 'd) czy $1$ i $5$ to miejsca zerowe?'
    task: 'g(x) = f(x - 2) - 3'
    idea: 'Przy ruchu w pionie miejsca zerowe nie wędrują po prostu o $a$: punkty $(-1, 0)$ i $(3, 0)$ wykresu $f$ zjechały razem z całym wykresem o $3$ w dół.'
    steps:
      - eq: '(-1,\; 0) \mapsto (1,\; -3), \qquad (3,\; 0) \mapsto (5,\; -3)'
        op: 'Druga współrzędna to $-3$, a nie $0$ – sprawdzamy jeszcze $x = 3$'
        why: 'Nad $x = 1$ i $x = 5$ wykres $g$ leży na wysokości $-3$, czyli pod osią – to nie są miejsca zerowe. Na oś $x$ trafił za to punkt maksimum $(3, 0)$.'
      - eq: 'g(3) = f(3 - 2) - 3'
        op: 'Liczymy argument: $3 - 2 = 1$'
      - eq: 'g(3) = f(1) - 3'
        op: 'Wstawiamy $f(1) = 3$ – wartość największą $f$'
      - eq: 'g(3) = 3 - 3'
    final: 'g(3) = 0'
result: 'Liczby $1$ i $5$ **nie są** miejscami zerowymi funkcji $g$ (wykres leży tam na wysokości $-3$) – miejscem zerowym stała się natomiast liczba $3$.'
```

### Przykład 2: Zapisywanie wzorów po przesunięciu

Zapisz wzór funkcji $g$, której wykres powstaje z przesunięcia wykresu podanej funkcji $f$ o wskazany wektor $\vec{u}$.

```derivation
title: 'Przykład 2 – wzory po przesunięciu'
idea: 'Przesunięcie o $\vec{u} = [a, b]$ daje $g(x) = f(x - a) + b$: w miejsce **każdego** $x$ we wzorze $f$ wstawiamy $(x - a)$, a do całego wyniku dodajemy $b$.'
parts:
  - label: 'a) $f(x) = x^2$, $\vec{u} = [3, -2]$'
    task: 'g(x) = f(x - 3) - 2'
    steps:
      - eq: 'g(x) = f(x - 3) - 2'
        op: 'W miejsce $x$ we wzorze $x^2$ wstawiamy $(x - 3)$'
        why: 'Funkcja $f$ podnosi do kwadratu to, co dostanie. Teraz dostaje $x - 3$, więc do kwadratu idzie cały nawias, a nie samo $x$.'
    final: 'g(x) = (x - 3)^2 - 2'
  - label: 'b) $f(x) = \lvert x \rvert$, $\vec{u} = [-4, 5]$'
    task: 'g(x) = f(x - (-4)) + 5'
    steps:
      - eq: 'g(x) = f(x - (-4)) + 5'
        op: 'Upraszczamy: $x - (-4) = x + 4$'
        why: 'Odjęcie liczby ujemnej to dodanie liczby przeciwnej – dlatego przesunięcie w lewo daje plus w nawiasie.'
      - eq: 'g(x) = f(x + 4) + 5'
        op: 'Wstawiamy $x + 4$ pod wartość bezwzględną'
    final: 'g(x) = \lvert x + 4 \rvert + 5'
  - label: 'c) $f(x) = \frac{2}{x}$, $\vec{u} = [1, -3]$'
    task: 'g(x) = f(x - 1) - 3'
    steps:
      - eq: 'g(x) = f(x - 1) - 3'
        op: 'W miejsce $x$ w mianowniku wstawiamy $(x - 1)$'
        why: 'Funkcja $f$ dzieli $2$ przez to, co dostanie – teraz przez $x - 1$. Odjęcie $3$ dotyczy całego ułamka, więc stoi poza nim.'
    final: 'g(x) = \frac{2}{x - 1} - 3'
result: 'Pamiętaj o wstawianiu $(x - a)$ w nawiasie w miejsce **każdego** wystąpienia $x$ we wzorze. W podpunkcie c) zakazany argument w dziedzinie również przesunął się o $1$ w prawo: z $D_f = \mathbb{R} \setminus \{0\}$ na $D_g = \mathbb{R} \setminus \{1\}$.'
```

*(Uwaga praktyczna: gdyby na przykład $f(x) = 2x^2 - 5x$, to po przesunięciu o $[3, 0]$ otrzymasz $2(x - 3)^2 - 5(x - 3)$, a nie $2x^2 - 5x - 3$.)*

### Przykład 3: Odczytywanie wektora z gotowego wzoru

```derivation
title: 'Przykład 3 – wektor z gotowego wzoru'
intro: 'Szukamy wektora $\vec{u} = [a, b]$, o jaki przesunięto wykres funkcji $f(x) = x^2$, aby otrzymać wykres funkcji $g(x) = (x + 5)^2 - 7$.'
task: 'g(x) = (x + 5)^2 - 7'
idea: 'Wektor odczytujemy, dopasowując wzór do wzorca $f(x - a) + b$ – z minusem w nawiasie i plusem na końcu. Plus w nawiasie zapisujemy więc jako odjęcie liczby przeciwnej, a minus na końcu – jako dodanie liczby ujemnej.'
steps:
  - eq: 'g(x) = (x + 5)^2 - 7'
    op: 'Zapisujemy $x + 5 = x - (-5)$ oraz $-7 = +(-7)$'
    why: 'Wzorzec ma w nawiasie minus, a na końcu plus. Dopiero po takim zapisie liczby stojące w miejscach $a$ i $b$ można przepisać bez zgadywania znaków.'
  - eq: 'g(x) = \bigl(x - (-5)\bigr)^2 + (-7)'
    op: 'Odczytujemy $a = -5$ i $b = -7$'
final: '\vec{u} = [-5, -7]'
result: 'Wykres przesunięto o $5$ jednostek w lewo i $7$ w dół. Kontrola na wierzchołku: $g(-5) = (-5 + 5)^2 - 7 = -7$, więc wierzchołek $(0, 0)$ paraboli $y = x^2$ trafił do $(-5, -7)$.'
```

## Czas na samodzielną próbę

```reveal
title: 'Zadanie 1 – Własności po przesunięciu'
prompt: 'Funkcja $f$ ma dziedzinę $D_f = [-4; 2]$, zbiór wartości $ZW_f = [1; 6]$ i jest rosnąca w całym przedziale $[-4; 2]$. Wyznacz dziedzinę, zbiór wartości oraz przedział monotoniczności funkcji $g(x) = f(x + 3) + 2$.'
hint: 'Zapisz $x + 3$ jako $x - (-3)$, żeby bezbłędnie odczytać pierwszą współrzędną wektora $\vec{u} = [a, b]$. Pamiętaj, co zmienia $a$, a co zmienia $b$.'
idea: 'Zapisujemy $x + 3 = x - (-3)$ i porównujemy z $f(x - a) + b$: $a = -3$ (o $3$ w lewo), $b = 2$ (o $2$ w górę). Ruch poziomy zmienia to, co leży na osi $x$ (dziedzinę i przedziały monotoniczności), a ruch pionowy – to, co leży na osi $y$ (zbiór wartości).'
parts:
  - label: 'a) dziedzina'
    task: 'D_f = [-4;\; 2]'
    steps:
      - eq: 'D_g = [-4 - 3;\; 2 - 3]'
        op: 'Liczymy nowe końce'
        why: 'Dodanie $a = -3$ to odjęcie $3$: każdy argument przesuwa się o $3$ w lewo.'
    final: 'D_g = [-7;\; -1]'
  - label: 'b) zbiór wartości'
    task: 'ZW_f = [1;\; 6]'
    steps:
      - eq: 'ZW_g = [1 + 2;\; 6 + 2]'
        op: 'Liczymy nowe końce'
        why: 'Każda wartość funkcji rośnie o $b = 2$ – wykres idzie w górę.'
    final: 'ZW_g = [3;\; 8]'
  - label: 'c) monotoniczność'
    task: 'f\ \text{rosnąca w}\ [-4;\; 2]'
    idea: 'Przesunięcie nie zmienia kształtu wykresu, więc funkcja nadal rośnie. Przedział monotoniczności leży na osi $x$, więc przesuwa się tak jak dziedzina – o $3$ w lewo.'
    steps:
      - eq: '[-4 - 3;\; 2 - 3] = [-7;\; -1]'
    final: 'g\ \text{rosnąca w}\ [-7;\; -1]'
```

```reveal
title: 'Zadanie 2 – Przesuwanie funkcji, która już jest przesunięta'
prompt: 'Wykres funkcji $f(x) = x^2 - 1$ przesunięto o wektor $\vec{u} = [2, -4]$, otrzymując wykres funkcji $g$. Zapisz wzór funkcji $g$, podaj współrzędne jej wierzchołka oraz zbiór wartości.'
hint: 'Oblicz $g(x) = f(x - 2) - 4$. W miejsce $x$ we wzorze $f(x) = x^2 - 1$ wstaw $(x - 2)$, a potem od całego wyrażenia odejmij $4$.'
idea: 'Przesunięcie o $\vec{u} = [2, -4]$ to $g(x) = f(x - 2) - 4$. Wierzchołek przesuwa się jak każdy punkt wykresu, a zbiór wartości odczytamy z postaci kanonicznej.'
parts:
  - label: 'a) wzór'
    task: 'g(x) = f(x - 2) - 4'
    steps:
      - eq: 'g(x) = f(x - 2) - 4'
        op: 'W miejsce $x$ we wzorze $x^2 - 1$ wstawiamy $(x - 2)$'
        why: 'Wzór $f$ mówi: „podnieś do kwadratu i odejmij $1$”. Teraz funkcja dostaje $x - 2$, więc do kwadratu idzie cały nawias. Odjęcie $4$ dotyczy całego wyniku.'
      - eq: 'g(x) = \bigl((x - 2)^2 - 1\bigr) - 4'
        op: 'Redukujemy wyrazy wolne: $-1 - 4 = -5$'
        why: 'Nawiasu $(x - 2)^2$ nie rozwijamy – zostawiamy postać kanoniczną $a(x - p)^2 + q$, z której od razu widać współrzędne wierzchołka $(p, q)$.'
    final: 'g(x) = (x - 2)^2 - 5'
  - label: 'b) wierzchołek'
    task: 'W_f(0,\; -1)'
    idea: 'Wierzchołek paraboli $f(x) = x^2 - 1$ leży w $(0, -1)$. Przesuwa się jak każdy punkt wykresu: $(x_0, y_0) \mapsto (x_0 + a,\; y_0 + b)$.'
    steps:
      - eq: 'W_g(0 + 2,\; -1 - 4)'
    final: 'W_g(2,\; -5)'
  - label: 'c) zbiór wartości'
    task: 'g(x) = (x - 2)^2 - 5'
    idea: 'Kwadrat nie bywa ujemny, więc najmniejsza wartość $g$ jest tam, gdzie nawias jest zerem – w wierzchołku.'
    steps:
      - eq: '(x - 2)^2 \ge 0'
        op: 'Odejmujemy $5$ od obu stron'
        why: 'Kwadrat liczby rzeczywistej jest zawsze $\ge 0$. Odjęcie tej samej liczby od obu stron nie zmienia zwrotu nierówności – po lewej powstaje cały wzór $g(x)$.'
      - eq: '(x - 2)^2 - 5 \ge -5'
        note: 'Stąd $g(x) \ge -5$ dla każdego $x \in \mathbb{R}$, a wartość $-5$ funkcja przyjmuje dla $x = 2$.'
    final: 'ZW_g = [-5;\; +\infty)'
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

- **Różnica między „w środku” a „na zewnątrz”:** liczba $+b$ poza funkcją zmienia gotowy wynik $y$ zgodnie ze znakiem ($+b$ w górę, $-b$ w dół). Liczba $-a$ przy argumencie $x$ działa odwrotnie do znaku: $x - a$ przesuwa w prawo o $a$, a $x + a$ w lewo o $a$.
- **Wektor przesunięcia:** wykres funkcji $g(x) = f(x - a) + b$ powstaje z wykresu $y = f(x)$ przez przesunięcie o wektor $\vec{u} = [a, b]$.
- **Reguła na punkt:** każdy punkt $(x_0, y_0)$ wykresu $f$ przechodzi na punkt $(x_0 + a,\; y_0 + b)$ wykresu $g$.
- **Rozdzielenie osi:** przesunięcie poziome ($a$) zmienia dziedzinę i przedziały monotoniczności, a przesunięcie pionowe ($b$) zmienia zbiór wartości.
- **Uwaga na miejsca zerowe:** przesunięcie wyłącznie poziome ($b = 0$) przesuwa miejsca zerowe o $a$. Przy przesunięciu pionowym ($b \neq 0$) miejsca zerowe i nawet ich liczba mogą się całkowicie zmienić.
