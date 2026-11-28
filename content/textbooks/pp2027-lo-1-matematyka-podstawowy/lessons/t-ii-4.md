---
title: "Wzory skróconego mnożenia"
requirements: ["II.4"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz geometrycznie, dlaczego (a + b)² nie równa się a² + b², i zapamiętasz trzy podstawowe wzory skróconego mnożenia,'
  - 'rozwiniesz kwadrat sumy, kwadrat różnicy oraz iloczyn sumy i różnicy – także z pierwiastkami i współczynnikami przy zmiennych,'
  - 'wykorzystasz wzory skróconego mnożenia do błyskawicznych obliczeń w pamięci oraz upraszczania wyrażeń z pierwiastkami,'
  - 'zastosujesz wzory w drugą stronę, rozkładając wyrażenia algebraiczne na czynniki.'
keywords: [wzory skróconego mnożenia, kwadrat sumy, kwadrat różnicy, różnica kwadratów, rozkład na czynniki, usuwanie niewymierności]
---

## Zagadka powiększonego tarasu – największy grzech liceum

Wyobraź sobie kwadratowy taras o boku $a = 3\ \text{m}$. Jego pole to $3^2 = 9\ \text{m}^2$. Postanawiasz go powiększyć i dokładasz z dwóch prostopadłych stron po $b = 2\ \text{m}$. Nowy taras nadal jest kwadratem, a jego bok ma długość $a + b = 3 + 2 = 5\ \text{m}$.

Ile wynosi pole nowego tarasu? Oczywiście $5^2 = 25\ \text{m}^2$.
A teraz policz sumę samych kwadratów: $a^2 + b^2 = 3^2 + 2^2 = 9 + 4 = 13\ \text{m}^2$.

Chwila! **Gdzie zniknęło $12\ \text{m}^2$ tarasu?!**

Narysuj w myślach ten duży kwadrat o boku $a + b$ i przetnij go wzdłuż starych krawędzi. Rozpadnie się nie na dwa, lecz na **cztery** kawałki:
1. stary kwadrat w lewym górnym rogu o polu $a^2$ ($3 \cdot 3 = 9$),
2. mały nowy kwadrat w prawym dolnym rogu o polu $b^2$ ($2 \cdot 2 = 4$),
3. prawy pasek – prostokąt o bokach $a$ i $b$, czyli polu $ab$ ($3 \cdot 2 = 6$),
4. dolny pasek – drugi identyczny prostokąt o bokach $a$ i $b$, czyli polu $ab$ ($3 \cdot 2 = 6$).

Razem te cztery części dają dokładnie $9 + 6 + 6 + 4 = 25\ \text{m}^2$. Właśnie stąd bierze się środkowy wyraz **$+2ab$**!

```callout
kind: uwaga
title: Najczęstszy błąd w całym liceum – rozbrojony raz na zawsze
text: 'Zapamiętaj obrazek czterech kawałków tarasu: **$(a + b)^2 \neq a^2 + b^2$** (dla $a, b \neq 0$). Gdy podnosisz sumę lub różnicę do kwadratu, ZAWSZE pojawia się podwojony iloczyn $2ab$! Sprawdź choćby na $(1 + 1)^2 = 2^2 = 4$, podczas gdy $1^2 + 1^2 = 2$.'
```

```callout
kind: wskazowka
title: Chcesz przypomnieć sobie potęgowanie iloczynu i działania na pierwiastkach?
text: 'We wzorach skróconego mnożenia często pojawia się $(3x)^2 = 9x^2$ oraz $(\sqrt{5})^2 = 5$. Jeśli chcesz na szybko odświeżyć te reguły, zajrzyj bez wstydu do lekcji [Potęgi, pierwiastki i łączenie wszystkiego w jednym wzorze](/lekcja/pp2027-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki).'
```

## Trzy wzory, które trzeba znać jak tabliczkę mnożenia

Wszystkie trzy wzory wynikają ze zwykłego mnożenia nawiasu przez nawias – po prostu powtarzają się tak często, że zamiast za każdym razem mnożyć „każdy z każdym”, korzystamy ze skrótu.

```callout
kind: definicja
title: Trzy podstawowe wzory skróconego mnożenia
text: 'Dla dowolnych liczb rzeczywistych $a$ i $b$ zachodzą trzy kluczowe równości: **kwadrat sumy** $(a + b)^2 = a^2 + 2ab + b^2$, **kwadrat różnicy** $(a - b)^2 = a^2 - 2ab + b^2$ oraz **różnica kwadratów** $a^2 - b^2 = (a - b)(a + b)$.'
```

Dlaczego działa trzeci wzór? Wymnóż nawiasy na próbę:
$$
(a - b)(a + b) = a^2 + ab - ba - b^2 = a^2 - b^2
$$
Środkowe wyrazy $+ab$ i $-ab$ mają przeciwne znaki, więc **kasują się dokładnie do zera**! Zwróć też uwagę, że w kwadracie różnicy znak minus stoi **tylko przed $2ab$**, natomiast przy $b^2$ ZAWSZE jest **plus**, ponieważ $(-b)^2 = +b^2$.

### Uwaga na współczynniki przy literach!
Kiedy w miejsce $a$ lub $b$ wstawiasz cały jednomian, np. $3x$, podnoś do kwadratu **i liczbę, i literę**:
$$
(3x - 5)^2 = (3x)^2 - 2 \cdot 3x \cdot 5 + 5^2 = \mathbf{9}x^2 - 30x + 25
$$
Częsta pomyłka to napisanie $3x^2$ zamiast $9x^2$. Nawias wokół $(3x)^2$ chroni przed tym błędem.

## Cztery supermoce wzorów skróconego mnożenia

Wzory skróconego mnożenia to nie sztuka dla sztuki. Działają w **obie strony** (od lewej do prawej: **rozwijanie**, od prawej do lewej: **zwijanie / rozkład na czynniki**) i dają cztery konkretne korzyści.

### 1. Szybkie rachunki w pamięci (bez kalkulatora!)
- Ile wynosi $99^2$? Zamiast mnożyć pisemnie $99 \cdot 99$, zapisz $99 = 100 - 1$:
  $$
  99^2 = (100 - 1)^2 = 100^2 - 2 \cdot 100 \cdot 1 + 1^2 = 10\,000 - 200 + 1 = 9\,801
  $$
- Ile wynosi $102^2$? To $(100 + 2)^2 = 10\,000 + 400 + 4 = 10\,404$.
- Ile wynosi $47 \cdot 53$? Obie liczby leżą w tej samej odległości $3$ od okrągłej pięćdziesiątki!
  $$
  47 \cdot 53 = (50 - 3)(50 + 3) = 50^2 - 3^2 = 2\,500 - 9 = 2\,491
  $$

### 2. Błyskawiczna praca z pierwiastkami
Wzory skróconego mnożenia świetnie „rozpuszczają” pierwiastki, bo $(\sqrt{a})^2 = a$:
- $(\sqrt{3} + \sqrt{2})^2 = (\sqrt{3})^2 + 2\sqrt{3}\cdot\sqrt{2} + (\sqrt{2})^2 = 3 + 2\sqrt{6} + 2 = 5 + 2\sqrt{6}$
- $(\sqrt{7} - 2)(\sqrt{7} + 2) = (\sqrt{7})^2 - 2^2 = 7 - 4 = 3$ (z dwóch liczb niewymiernych dostaliśmy czystą liczbę całkowitą!)

Tę drugą sztuczkę wykorzystujemy do **usuwania niewymierności z mianownika** ułamka. Jeśli w mianowniku stoi $\sqrt{3} - 1$, mnożymy licznik i mianownik przez wyrażenie sprzężone $\sqrt{3} + 1$:

$$
\frac{4}{\sqrt{3} - 1} = \frac{4(\sqrt{3} + 1)}{(\sqrt{3} - 1)(\sqrt{3} + 1)} = \frac{4(\sqrt{3} + 1)}{3 - 1} = \frac{4(\sqrt{3} + 1)}{2} = 2(\sqrt{3} + 1) = 2\sqrt{3} + 2
$$

### 3. Rozkład na czynniki (wzory „od tyłu”)
To najważniejsze zastosowanie wzorów w równaniach i funkcjach. Szukasz wtedy w wyrażeniu kwadratów:

| wyrażenie | jak rozpoznać wzór? | postać iloczynowa (po rozkładzie) |
|---|---|---|
| $x^2 - 16$ | różnica kwadratów: $x^2 - 4^2$ | $(x - 4)(x + 4)$ |
| $9x^2 - 1$ | różnica kwadratów: $(3x)^2 - 1^2$ | $(3x - 1)(3x + 1)$ |
| $4a^2 - 25b^2$ | różnica kwadratów: $(2a)^2 - (5b)^2$ | $(2a - 5b)(2a + 5b)$ |
| $x^2 + 6x + 9$ | kwadrat sumy: $x^2 + 2 \cdot x \cdot 3 + 3^2$ | $(x + 3)^2$ |
| $4x^2 - 12x + 9$ | kwadrat różnicy: $(2x)^2 - 2 \cdot 2x \cdot 3 + 3^2$ | $(2x - 3)^2$ |

```callout
kind: ciekawostka
title: Czy sumę kwadratów a² + b² też da się rozłożyć?
text: 'W zbiorze liczb rzeczywistych wyrażenia $x^2 + 9$ (sumy kwadratów z plusem!) **nie da się** rozłożyć na czynniki liniowe. Wzór z nawiasami $(a - b)(a + b)$ działa wyłącznie dla **różnicy** kwadratów $a^2 - b^2$.'
```

### 4. Łączenie wyłączania przed nawias ze wzorem
Czasem na pierwszy rzut oka nie widać czystych kwadratów, np. w wyrażeniu $2x^2 - 18$. Ale wystarczy najpierw wyłączyć wspólny czynnik $2$:
$$
2x^2 - 18 = 2(x^2 - 9) = 2(x - 3)(x + 3)
$$
Zawsze sprawdzaj najpierw, czy da się coś wyłączyć przed nawias – to otwiera drogę do wzoru!

## Ćwiczenia praktyczne

```match
title: Połącz wyrażenie z jego równoważną postacią
pairs:
  - { left: '$(x + 4)^2$', right: '$x^2 + 8x + 16$' }
  - { left: '$(2x - 3)^2$', right: '$4x^2 - 12x + 9$' }
  - { left: '$16x^2 - 9$', right: '$(4x - 3)(4x + 3)$' }
  - { left: '$x^2 - 10x + 25$', right: '$(x - 5)^2$' }
  - { left: '$(\sqrt{5} - 1)(\sqrt{5} + 1)$', right: '$4$' }
```

```reveal
title: 'Zadanie 1: Liczenie bez kalkulatora'
prompt: 'Oblicz w pamięci, korzystając ze wzorów skróconego mnożenia: a) $98^2$, b) $35^2 - 25^2$.'
hint: 'W a) zapisz $98 = 100 - 2$. W b) użyj wzoru na różnicę kwadratów $a^2 - b^2 = (a - b)(a + b)$!'
answer: 'a) $98^2 = (100 - 2)^2 = 100^2 - 2 \cdot 100 \cdot 2 + 2^2 = 10\,000 - 400 + 4 = \mathbf{9\,604}$. b) $35^2 - 25^2 = (35 - 25)(35 + 25) = 10 \cdot 60 = \mathbf{600}$. Zauważ, jak niesamowicie szybki jest podpunkt b – zero potęgowania!'
```

```reveal
title: 'Zadanie 2: Uproszczenie wyrażenia z pierwiastkami'
prompt: 'Oblicz wartość wyrażenia $(2\sqrt{3} - 1)^2 + (2 + \sqrt{3})(2 - \sqrt{3})$.'
hint: 'Pierwszy człon rozwiń ze wzoru na kwadrat różnicy (pamiętaj, że $(2\sqrt{3})^2 = 4 \cdot 3 = 12$), a drugi ze wzoru na różnicę kwadratów.'
answer: 'Liczymy oba człony osobno: $(2\sqrt{3} - 1)^2 = (2\sqrt{3})^2 - 2 \cdot 2\sqrt{3} \cdot 1 + 1^2 = 12 - 4\sqrt{3} + 1 = 13 - 4\sqrt{3}$. Drugi człon: $(2 + \sqrt{3})(2 - \sqrt{3}) = 2^2 - (\sqrt{3})^2 = 4 - 3 = 1$. Dodajemy wyniki: $13 - 4\sqrt{3} + 1 = \mathbf{14 - 4\sqrt{3}}$.'
```

```reveal
title: 'Zadanie 3: Rozkład na czynniki w dwóch krokach'
prompt: 'Rozłóż wyrażenie $3x^2 - 75$ na czynniki, a następnie zwiń wyrażenie $x^2 - 14x + 49$ do kwadratu różnicy.'
hint: 'W pierwszym wyrażeniu najpierw wyłącz przed nawias liczbę $3$. W drugim sprawdź, czy $49 = 7^2$ oraz $14x = 2 \cdot x \cdot 7$.'
answer: 'Pierwsze: $3x^2 - 75 = 3(x^2 - 25) = \mathbf{3(x - 5)(x + 5)}$. Drugie: $x^2 - 14x + 49 = x^2 - 2 \cdot x \cdot 7 + 7^2 = \mathbf{(x - 7)^2}$.'
```

```flashcards
title: Fiszki ze wzorów skróconego mnożenia
cards:
  - { front: 'Jaki znak stoi przed $b^2$ we wzorze na $(a - b)^2$?', back: 'Zawsze **plus**: $(a - b)^2 = a^2 - 2ab + b^2$, ponieważ $(-b)^2 = +b^2$.' }
  - { front: 'Ile wynosi $(4x)^2$?', back: '$16x^2$ – do kwadratu podnosimy zarówno liczbę $4$, jak i literę $x$.' }
  - { front: 'Przez co pomnożyć licznik i mianownik ułamka $\frac{1}{\sqrt{5} + 2}$, aby usunąć niewymierność?', back: 'Przez $\sqrt{5} - 2$. W mianowniku dostaniemy $(\sqrt{5})^2 - 2^2 = 5 - 4 = 1$.' }
  - { front: 'Jak zapisać $x^2 - 5$ jako iloczyn (z użyciem pierwiastka)?', back: '$(x - \sqrt{5})(x + \sqrt{5})$, bo $5 = (\sqrt{5})^2$.' }
```

## Sprawdź się

```quiz
title: Sprawdź się – wzory skróconego mnożenia
questions:
  - question: 'Które wyrażenie jest równe $(3x + 2)^2$?'
    options:
      - text: '$9x^2 + 12x + 4$'
        correct: true
      - text: '$9x^2 + 4$'
        feedback: 'Zaginęły dwa prostokąty ze środka! Brakuje podwojonego iloczynu $2 \cdot 3x \cdot 2 = 12x$.'
      - text: '$3x^2 + 12x + 4$'
        feedback: 'Pamiętaj, że $(3x)^2 = 3^2 \cdot x^2 = 9x^2$, a nie $3x^2$.'
      - text: '$9x^2 + 6x + 4$'
        feedback: 'We wzorze jest **podwojony** iloczyn: $2 \cdot 3x \cdot 2 = 12x$, a nie pojedyncze $6x$.'
  - question: 'Ile wynosi $(\sqrt{6} - \sqrt{2})^2$?'
    options:
      - text: '$8 - 4\sqrt{3}$'
        correct: true
      - text: '$4$'
        feedback: 'Pamiętaj o środkowym wyrazie! Mamy $6 - 2\sqrt{12} + 2 = 8 - 2 \cdot 2\sqrt{3} = 8 - 4\sqrt{3}$.'
      - text: '$4 - 2\sqrt{12}$'
        feedback: 'Przed drugim kwadratem stoi plus: $(\sqrt{6})^2 + (\sqrt{2})^2 = 6 + 2 = 8$, a nie $6 - 2 = 4$.'
      - text: '$8 - 2\sqrt{3}$'
        feedback: 'Skoro $\sqrt{12} = \sqrt{4 \cdot 3} = 2\sqrt{3}$, to $2\sqrt{12} = 4\sqrt{3}$.'
  - question: 'Który rozkład wyrażenia $25x^2 - 1$ na czynniki jest poprawny?'
    options:
      - text: '$(5x - 1)(5x + 1)$'
        correct: true
      - text: '$(5x - 1)^2$'
        feedback: '$(5x - 1)^2 = 25x^2 - 10x + 1$, a tutaj nie ma wyrazu $-10x$ i przy jedynce stoi minus.'
      - text: '$(25x - 1)(25x + 1)$'
        feedback: 'Pierwiastek z $25x^2$ to $5x$, ponieważ $(5x)^2 = 25x^2$.'
      - text: 'Nie da się tego rozłożyć.'
        feedback: 'To klasyczna różnica kwadratów: $(5x)^2 - 1^2$.'
  - question: 'Ile wynosi iloczyn $59 \cdot 61$ obliczony ze wzoru skróconego mnożenia?'
    options:
      - text: '$3\,599$'
        correct: true
      - text: '$3\,601$'
        feedback: '$(60 - 1)(60 + 1) = 60^2 - 1^2 = 3\,600 - 1 = 3\,599$ (z minusem, nie z plusem!).'
      - text: '$3\,598$'
        feedback: 'Kwadrat jedynki to $1$, więc od $3\,600$ odejmujemy $1$, a nie $2$.'
  - question: 'Jaką postać ma wyrażenie $x^2 - 8x + 16$ po zwinięciu ze wzoru?'
    options:
      - text: '$(x - 4)^2$'
        correct: true
      - text: '$(x - 8)^2$'
        feedback: 'Sprawdź: $(x - 8)^2 = x^2 - 16x + 64$. Liczba $b$ to połowa ósemki, czyli $4$ (i $4^2 = 16$).'
      - text: '$(x - 4)(x + 4)$'
        feedback: 'Taki iloczyn dałby $x^2 - 16$, bez środkowego wyrazu $-8x$ i z minusem przy $16$.'
```

## Podsumowanie

- Geometrycznie kwadrat o boku $a + b$ składa się z **czterech części**: dwóch kwadratów ($a^2$, $b^2$) i dwóch prostokątów ($ab$ oraz $ab$), dlatego $(a + b)^2 = a^2 + 2ab + b^2$ – nigdy samo $a^2 + b^2$!
- Trzy kluczowe wzory to: $(a + b)^2 = a^2 + 2ab + b^2$, $(a - b)^2 = a^2 - 2ab + b^2$ oraz $a^2 - b^2 = (a - b)(a + b)$.
- Gdy w miejscu $a$ lub $b$ stoi iloczyn (np. $3x$ lub $2\sqrt{3}$), do kwadratu podnosimy **cały nawias**.
- Wzory skróconego mnożenia działają w obie strony: służą zarówno do szybkich rachunków w pamięci i upraszczania pierwiastków, jak i do **rozkładu na czynniki** (często po wcześniejszym wyłączeniu wspólnego czynnika przed nawias).
