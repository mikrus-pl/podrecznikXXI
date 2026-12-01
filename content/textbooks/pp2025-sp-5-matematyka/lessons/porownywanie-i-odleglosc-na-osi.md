---
title: "Porównywanie liczb całkowitych i odległość na osi"
requirements: ["kl4-6.III.2", "kl4-6.III.4"]
minutes: 45
status: szkic
goals:
  - bezbłędnie porównasz dowolne dwie liczby całkowite, w tym dwie liczby ujemne,
  - uporządkujesz zbiór liczb całkowitych rosnąco i malejąco,
  - obliczysz odległość między dwoma punktami na osi liczbowej i różnicę temperatur,
  - policzysz, ile liczb całkowitych leży między dwiema podanymi liczbami.
keywords: [porównywanie liczb całkowitych, odległość na osi, różnica temperatur, liczby ujemne, porządkowanie]
---

## Dlaczego −2 jest większe od −10?

Podczas ferii zimowych Maja sprawdza prognozę pogody. W Gdańsku termometr pokazuje **$-2\text{ }^\circ\text{C}$**, a w Zakopanem **$-10\text{ }^\circ\text{C}$**. W którym mieście jest cieplej?

```scene
model: matematyka/termometr-i-os
title: Dwa termometry, jedna oś
caption: Przeciągaj oba punkty. Na termometrze większa liczba jest wyżej, na osi – dalej w prawo.
height: 460
params: { min: -16, max: 6, tryb: porownaj }
controls:
  - { id: a, label: Pierwsza liczba, type: slider, min: -16, max: 6, step: 1, value: -10 }
  - { id: b, label: Druga liczba, type: slider, min: -16, max: 6, step: 1, value: -2 }
  - { id: poziomo, label: Połóż termometr, type: toggle, value: false }
steps:
  - title: Gdzie cieplej?
    text: 'Zakopane: $-10\text{ }^\circ\text{C}$, Gdańsk: $-2\text{ }^\circ\text{C}$. Na termometrze $-2$ stoi **wyżej** – tam jest cieplej.'
    state: { a: -10, b: -2, poziomo: false }
  - title: Kładziemy termometr
    text: 'Po obrocie „wyżej” zmienia się w „dalej w prawo”. Liczba $-2$ leży na prawo od $-10$, więc $-2 > -10$.'
    state: { a: -10, b: -2, poziomo: true }
  - title: Dwie liczby ujemne
    text: 'Która większa: $-15$ czy $-8$? Bliżej zera, czyli dalej w prawo, leży $-8$. Zatem $-15 < -8$.'
    state: { a: -15, b: -8, poziomo: true }
  - title: Zero i mróz
    text: 'Zero leży na prawo od każdej liczby ujemnej: $0 > -4$.'
    focus: zero
    state: { a: -4, b: 0, poziomo: true }
  - title: Dodatnia wygrywa zawsze
    text: 'Każda liczba dodatnia leży na prawo od zera, a więc i od wszystkich ujemnych: $1 > -12$.'
    state: { a: -12, b: 1, poziomo: true }
parts:
  - id: punkt
    name: Pierwsza liczba
    text: 'Przeciągnij ją i patrz, jak zmienia się znak $<$ albo $>$ pod rysunkiem.'
  - id: drugi
    name: Druga liczba
    text: 'Też da się ją przeciągać. Większa z dwóch liczb zawsze leży dalej w prawo.'
  - id: zero
    name: Zero
    text: 'Granica między liczbami ujemnymi i dodatnimi. Jest większe od każdej liczby ujemnej.'
  - id: zwrot
    name: Zwrot osi
    text: 'W tę stronę liczby rosną: na termometrze w górę, na osi w prawo.'
```

Oczywiście w Gdańsku! Choć $10$ jest większe od $2$, to **dziesięć stopni mrozu to znacznie zimniej** niż dwa stopnie mrozu. Zapisujemy więc:

$$
-2 > -10
$$

Dokładnie tak samo działa winda i kieszonkowe: piętro $-2$ jest wyżej niż podziemny schron na poziomie $-10$, a dług $2\text{ zł}$ to lepsza sytuacja niż dług $10\text{ zł}$. Na osi liczbowej nadal obowiązuje jedna, żelazna zasada znana już z liczb naturalnych: **większa liczba leży zawsze bardziej na prawo**.

```steps
title: Jak bezbłędnie porównywać liczby całkowite?
steps:
  - icon: ➕
    text: 'Każda **liczba dodatnia** jest większa od zera i od każdej liczby ujemnej: np. $1 > -100$.'
  - icon: 0️⃣
    text: '**Zero** jest większe od każdej liczby ujemnej: np. $0 > -4$ (zero stopni to cieplej niż mróz).'
  - icon: ❄️
    text: 'Gdy porównujesz **dwie liczby ujemne**, pomyśl o termometrze albo o osi: ta, która leży **bliżej zera** (bardziej na prawo), jest większa! Zatem $-2 > -10$, a $-15 < -8$.'
  - title: Złota reguła osi
    text: 'Nie trzeba zapamiętywać trzech osobnych reguł, jeśli widzisz oś liczbową w wyobraźni: **im dalej w prawo, tym większa liczba**.'
done: Zasada opanowana!
```

```callout
kind: zapamietaj
text: 'Na osi liczbowej **większa liczba zawsze leży dalej w prawo**. Wśród liczb ujemnych większa jest ta, która stoi bliżej zera: $-2 > -10$.'
```

Sprawdź to na osi liczbowej!

```numberline
title: Wyższa temperatura na osi
task: 'W Zakopanem jest −10 °C, a w Gdańsku −2 °C. Zaznacz na osi temperaturę wyższą (czyli większą liczbę).'
min: -12
max: 4
subdivisions: 1
target: -2
tolerance: 0.01
```

Uporządkuj teraz zestaw sześciu liczb całkowitych od najmniejszej do największej (od największego mrozu do największego ciepła).

```order
title: Od najmniejszej do największej
task: 'Ułóż liczby całkowite rosnąco (tak, jak stoją na osi od lewej do prawej).'
items:
  - '−14'
  - '−6'
  - '−1'
  - '0'
  - '3'
  - '9'
```

## Odległość na osi – ile stopni się zmieniło?

Rano w Białymstoku było **$-7\text{ }^\circ\text{C}$**, a po południu słońce ogrzało powietrze do **$+5\text{ }^\circ\text{C}$**. O ile stopni wzrosła temperatura?

```scene
model: matematyka/termometr-i-os
title: Licznik kratek
caption: Przeciągnij oba punkty. Łuki to kroki po jednej kratce, klamry dzielą drogę na część do zera i od zera.
height: 440
params: { min: -16, max: 6, tryb: odleglosc, poziomo: true }
controls:
  - { id: a, label: Start, type: slider, min: -16, max: 6, step: 1, value: -7 }
  - { id: b, label: Koniec, type: slider, min: -16, max: 6, step: 1, value: 5 }
steps:
  - title: Do stacji Zero
    text: 'Od $-7$ do $0$ jest $7$ kratek – tyle stopni trzeba, żeby mróz ustąpił.'
    state: { a: -7, b: 0 }
  - title: I dalej
    text: 'Od $0$ do $5$ jest jeszcze $5$ kratek.'
    state: { a: 0, b: 5 }
  - title: Razem przez zero
    text: 'Od $-7$ do $5$: $7 + 5 = 12$ kratek. Temperatura wzrosła o $12$ stopni.'
    focus: odleglosc
    state: { a: -7, b: 5 }
  - title: Po jednej stronie zera
    text: 'Od $-11$ do $-4$ nie mijamy zera. Liczymy różnicę: $11 - 4 = 7$ kratek.'
    state: { a: -11, b: -4 }
  - title: W drugą stronę tak samo
    text: 'Od $5$ do $-7$ jest tyle samo kratek co od $-7$ do $5$. Odległość nigdy nie jest ujemna.'
    state: { a: 5, b: -7 }
parts:
  - id: odleglosc
    name: Kratki i klamry
    text: 'Każdy łuk to jedna kratka. Gdy po drodze jest zero, klamry pokazują dwie części drogi – dodajemy je.'
  - id: punkt
    name: Start
    text: 'Przeciągnij – licznik kratek pod rysunkiem zmieni się od razu.'
  - id: drugi
    name: Koniec
    text: 'Drugi koniec odcinka. Też da się go przeciągać.'
  - id: zero
    name: Stacja Zero
    text: 'Gdy liczby leżą po dwóch stronach zera, drogę liczymy w dwóch kawałkach: do zera i od zera.'
```

Wyobraź sobie podróż po osi liczbowej z punktu $-7$ do punktu $5$. Po drodze mijasz **zero**, które działa jak stacja przesiadkowa:

- od $-7$ do $0$ jest dokładnie **$7$** jednostek (tyle stopni trzeba, żeby mróz ustąpił),
- od $0$ do $5$ jest jeszcze **$5$** jednostek.

Łącznie temperatura zmieniła się o $7 + 5 = 12$ stopni! Odległość między punktami $-7$ i $5$ na osi wynosi więc **$12$**.

A co, jeśli obie liczby leżą po tej samej stronie zera? Na przykład w nocy było $-11\text{ }^\circ\text{C}$, a rano zrobiło się $-4\text{ }^\circ\text{C}$. Wtedy nie przechodzimy przez zero – z punktu $-11$ do $-4$ trzeba zrobić $11 - 4 = 7$ kroków w prawo.

```steps
title: Dwa szybkie sposoby na odległość między liczbami
steps:
  - icon: 🔀
    text: '**Liczby po przeciwnych stronach zera** (jedna ujemna, druga dodatnia), np. $-7$ i $5$: zsumuj ich odległości od zera. Wynik: $7 + 5 = 12$.'
  - icon: ⬅️
    text: '**Liczby po tej samej stronie zera** (obie dodatnie albo obie ujemne), np. $-11$ i $-4$: odejmij mniejszą odległość od zera od większej. Wynik: $11 - 4 = 7$.'
  - icon: 📏
    text: 'Pamiętaj: **odległość nigdy nie jest ujemna**. Odległość od $-7$ do $5$ jest taka sama jak od $5$ do $-7$ i wynosi $12$.'
```

```callout
kind: ciekawostka
title: Odległość od zera ma własną nazwę
text: 'Odległość liczby od zera na osi (czyli sama „wielkość” liczby bez znaku minus) ma w matematyce specjalną nazwę: w starszych klasach nazwiesz ją **wartością bezwzględną**. Dla $-7$ wynosi ona $7$, a dla $7$ również $7$.'
```

Przetestuj przechodzenie przez zero na interaktywnej osi!

```numberline
title: Skok przez stację Zero
task: 'Zaczynasz w punkcie −5 i robisz 8 kroków w prawo. Gdzie staniesz? Zaznacz ten punkt na osi.'
min: -10
max: 10
subdivisions: 1
target: 3
tolerance: 0.01
```

## Ile liczb całkowitych mieści się pomiędzy?

Igor zapytał, ile liczb całkowitych leży **między $-3$ a $2$**. Wypiszmy je po kolei, patrząc na oś:

$$
-2,\quad -1,\quad 0,\quad 1
$$

Są to **cztery** liczby! Pamiętaj o dwóch pułapkach: słowo **„między”** oznacza, że końców ($-3$ oraz $2$) nie wliczamy, natomiast **zero musimy policzyć**, bo zero jest pełnoprawną liczbą całkowitą.

```callout
kind: uwaga
title: Nie zgub zera!
text: 'Gdy liczysz liczby całkowite między liczbą ujemną a dodatnią, bardzo łatwo zapomnieć o zerze. Między $-1$ a $1$ leży jedna liczba całkowita – właśnie **$0$**!'
```

## Poćwicz samodzielnie

```reveal
title: Zadanie 1 – zimowa mapa Polski
prompt: 'O 7:00 rano zanotowano temperatury: Gdańsk −3 °C, Suwałki −12 °C, Wrocław +2 °C, Zakopane −9 °C. W którym mieście było najzimniej, w którym najcieplej, i jaka była różnica temperatur między tymi dwoma miastami?'
hint: 'Najzimniej to najmniejsza liczba (najdalej w lewo na osi). Różnica temperatur między liczbą ujemną a dodatnią wymaga przejścia przez zero.'
answer: 'Uporządkujmy temperatury rosnąco: $-12 < -9 < -3 < 2$. Najzimniej było w **Suwałkach** ($-12\text{ }^\circ\text{C}$), a najcieplej we **Wrocławiu** ($+2\text{ }^\circ\text{C}$). Od $-12$ do $0$ jest $12$ stopni, a od $0$ do $2$ jeszcze $2$ stopnie. Różnica temperatur wynosi $12 + 2 = 14\text{ }^\circ\text{C}$.'
```

```reveal
title: Zadanie 2 – nurek i mewa
prompt: 'Nurek bada wrak na głębokości 18 metrów pod powierzchnią morza (poziom −18 m), a dokładnie nad nim, na wysokości 14 metrów nad wodą (poziom +14 m), leci mewa. Jaka jest odległość w pionie między nurkiem a mewą?'
hint: 'Powierzchnia wody to poziom 0. Policz osobno drogę pod wodą i drogę nad wodą.'
answer: 'Od nurka do powierzchni wody jest $18\text{ m}$, a od powierzchni wody do mewy jeszcze $14\text{ m}$. Razem $18 + 14 = 32\text{ m}$. Odległość między nimi wynosi **$32\text{ m}$**.'
```

```reveal
title: Zadanie 3 – punkt dokładnie w połowie drogi
prompt: 'Jaką liczbę wskazuje punkt leżący na osi dokładnie w połowie drogi między −6 a 4?'
hint: 'Najpierw oblicz całą odległość między −6 a 4, potem podziel ją na pół i odmierz połowę od jednego z końców.'
answer: 'Cała odległość między $-6$ a $4$ wynosi $6 + 4 = 10$ jednostek. Połowa tej odległości to $10 : 2 = 5$ jednostek. Jeśli od $-6$ przesuniemy się o $5$ jednostek w prawo (albo od $4$ o $5$ jednostek w lewo), trafimy dokładnie w punkt **$-1$**.'
```

## Sprawdź się

```quiz
title: Porównywanie i odległość na osi
questions:
  - question: 'Która z poniższych nierówności jest prawdziwa?'
    options:
      - text: '−3 > −8'
        correct: true
      - text: '−12 > −4'
        feedback: 'Liczba −4 leży bliżej zera niż −12, więc to −4 jest większa.'
      - text: '0 < −1'
        feedback: 'Zero jest większe od każdej liczby ujemnej.'
      - text: '−5 > 2'
        feedback: 'Każda liczba dodatnia jest większa od każdej liczby ujemnej.'
    explanation: 'Na osi liczbowej −3 leży na prawo od −8, dlatego −3 > −8.'
  - question: 'Jaka jest największa ujemna liczba całkowita?'
    options:
      - text: '−1'
        correct: true
      - text: '0'
        feedback: 'Zero nie jest liczbą ujemną.'
      - text: '−1000'
        feedback: 'Ta liczba leży bardzo daleko w lewo, czyli jest bardzo mała.'
      - text: 'Nie istnieje największa ujemna liczba całkowita.'
        feedback: 'Pomyśl, która liczba całkowita stoi tuż na lewo od zera.'
    explanation: 'Najbliżej zera z lewej strony leży −1 – każda inna ujemna liczba całkowita jest od niej mniejsza.'
  - question: 'W nocy temperatura wynosiła −9 °C, a w południe +6 °C. O ile stopni wzrosła temperatura?'
    options:
      - text: 'o 15 °C'
        correct: true
      - text: 'o 3 °C'
        feedback: 'Liczby −9 i +6 leżą po przeciwnych stronach zera, więc ich odległości od zera dodajemy.'
      - text: 'o 14 °C'
      - text: 'o 16 °C'
    explanation: 'Od −9 do 0 jest 9 stopni, a od 0 do +6 jeszcze 6 stopni: 9 + 6 = 15 °C.'
  - question: 'Jaka jest odległość na osi między punktami −15 i −4?'
    options:
      - text: '11'
        correct: true
      - text: '19'
        feedback: 'Obie liczby leżą po tej samej (lewej) stronie zera – nie przechodzimy przez zero!'
      - text: '−11'
        feedback: 'Odległość na osi jest zawsze liczbą nieujemną.'
      - text: '10'
    explanation: 'Obie liczby są ujemne, więc odejmujemy odległości od zera: 15 − 4 = 11.'
  - question: 'Ile liczb całkowitych leży między −4 a 3?'
    options:
      - text: '6'
        correct: true
      - text: '5'
        feedback: 'Sprawdź, czy nie pominięto zera!'
      - text: '7'
        feedback: 'Pytamy o liczby „między”, więc bez −4 i bez 3.'
      - text: '8'
    explanation: 'Te liczby to: −3, −2, −1, 0, 1, 2 – łącznie 6 liczb całkowitych.'
```

## Podsumowanie

- Z dwóch liczb całkowitych **większa leży dalej w prawo** na osi liczbowej.
- Dla liczb ujemnych mniejszy mróz oznacza większą liczbę: $-2 > -10$, a największą ujemną liczbą całkowitą jest $-1$.
- Odległość między liczbami po **przeciwnych stronach zera** obliczamy, dodając ich odległości od zera (np. od $-7$ do $5$ jest $7 + 5 = 12$).
- Odległość między liczbami po **tej samej stronie zera** to różnica ich odległości od zera (np. od $-15$ do $-4$ jest $15 - 4 = 11$).
- Licząc liczby całkowite między liczbą ujemną a dodatnią, zawsze pamiętaj o zerze.
