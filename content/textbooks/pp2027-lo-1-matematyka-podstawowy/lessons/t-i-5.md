---
title: "Przedziały liczbowe na osi liczbowej"
requirements: ["I.5"]
minutes: 45
status: szkic
goals:
  - 'zrozumiesz, że przedział to ciągły fragment osi liczbowej zawierający nieskończenie wiele liczb rzeczywistych, a nie tylko liczby całkowite,'
  - 'odróżnisz przedziały otwarte, domknięte, półotwarte i nieograniczone oraz wyjaśnisz, dlaczego przy nieskończoności zawsze stoi nawias okrągły,'
  - 'przełożysz nierówności pojedyncze i podwójne na zapis przedziałowy i z powrotem oraz poprawnie zaznaczysz przedział na osi,'
  - 'wyznaczysz liczby całkowite należące do danego przedziału bez pomyłek na jego krańcach.'
keywords: [przedział liczbowy, oś liczbowa, przedział otwarty, przedział domknięty, przedział nieograniczony, nieskończoność, nierówność podwójna]
---

## Między 14:00 a 16:00 – czyli czym właściwie jest przedział?

Wyobraź sobie dwa komunikaty z codziennego życia:
- „Kurier przyjedzie **od 14:00 do 16:00**”.
- „Zniżka w kinie przysługuje osobom **powyżej 12 roku życia, ale młodszym niż 18 lat**”.

Kiedy kurier może zadzwonić do drzwi? Nie tylko dokładnie o 14:00, 15:00 albo 16:00. Może pojawić się o 14:17, o 15:42 i pół minuty, a nawet sekundę przed 16:00. Między 14:00 a 16:00 jest **ciągły odcinek czasu** – bez żadnych dziur.

Dokładnie tym samym jest **przedział liczbowy** na osi liczbowej. To ciągły „kawałek” osi złożony ze **wszystkich liczb rzeczywistych** leżących między dwiema granicami (albo od jednej granicy w nieskończoność). W przedziale między $1$ a $3$ kryje się nie tylko liczba $2$, ale też $1{,}5$, $2{,}001$, $\sqrt{2} \approx 1{,}414$, $\frac{7}{3}$ i nieskończenie wiele innych liczb.

```callout
kind: wskazowka
title: Chcesz na minutę odświeżyć symbole nierówności i zbiory liczb?
text: 'Jeśli znaki $\le$, $\ge$, $\in$ albo nazwy zbiorów $\mathbb{Z}$ i $\mathbb{R}$ wywołują u Ciebie wahanie – żaden problem. Zajrzyj bez wstydu do ściągawki w lekcji [Dziwne znaki i litery we wzorach: słownik języka matematyki](/lekcja/pp2027-lo-1-matematyka-podstawowy/podstawy-znaki-i-wzory), a potem wróć tutaj.'
```

## Otwarty czy domknięty? Spór o same granice

Wróćmy do drugiego przykładu ze zniżką w kinie: „powyżej 12 lat, ale poniżej 18 lat”. Czy osoba mająca dokładnie 12 lat dostaje zniżkę? Słowo „powyżej” mówi: **nie** – sama dwunastka nie wchodzi. A jeśli regulamin brzmi „od 12 do 18 lat włącznie”? Wtedy i 12, i 18 **wchodzą** do przedziału.

W matematyce tę jedną różnicę – czy granica (czyli **kraniec przedziału**) należy do zbioru, czy nie – pokazujemy na dwa sposoby: kształtem **nawiasu** oraz **kółkiem na osi liczbowej**.

- **Kraniec otwarty** (liczba graniczna **nie należy** do przedziału):
  - nawias okrągły `(` lub `)`,
  - na osi liczbowej **kółko puste** (niezamalowane w środku),
  - znak nierówności ostry: $<$ albo $>$.
- **Kraniec domknięty** (liczba graniczna **należy** do przedziału):
  - nawias ostry $\langle$ lub $\rangle$ (w części książek i kalkulatorów spotkasz też kwadratowy `[` lub `]`),
  - na osi liczbowej **kółko pełne** (zamalowane),
  - znak nierówności nieostry: $\le$ albo $\ge$.

```callout
kind: zapamietaj
title: Proste skojarzenie z kształtami
text: 'Nawias **ostry** $\langle \ \rangle$ ma ostre krawędzie, jakby „łapał i trzymał” liczbę w środku – dlatego kraniec **należy** (kółko pełne, $\le$ lub $\ge$). Nawias **okrągły** $( \ )$ jest śliski, więc liczba ześlizguje się na zewnątrz – kraniec **nie należy** (kółko puste, $<$ lub $>$).'
```

### Co z przedziałami bez końca? Tajemnica znaku nieskończoności

Nie każdy warunek ma obie granice. Zdanie „temperatura jest co najmniej równa $-3^\circ\text{C}$” zapisujemy nierównością $x \ge -3$. Na osi liczbowej zaznaczamy pełne kółko w punkcie $-3$ i zamalowujemy całą półprostą biegnącą w prawo bez żadnego końca.

Do zapisu takiego „biegu bez końca” używamy symboli:
- $+\infty$ (**plus nieskończoność**) – gdy przedział ucieka bez końca w **prawo**,
- $-\infty$ (**minus nieskończoność**) – gdy przedział ucieka bez końca w **lewo**.

```callout
kind: uwaga
title: Dlaczego przy nieskończoności ZAWSZE stawiamy nawias okrągły?
text: 'Symbol $+\infty$ (oraz $-\infty$) **nie jest liczbą** stojącą gdzieś na końcu osi liczbowej. Oznacza jedynie, że idziemy w danym kierunku bez końca i nigdy nie trafimy na największą (lub najmniejszą) liczbę. Skoro nieskończoność nie jest liczbą, to nie da się jej „włączyć” do przedziału. Zapis $\langle 2; +\infty \rangle$ jest błędem – poprawnie piszemy zawsze $\langle 2; +\infty)$ oraz $(-\infty; 5\rangle$.'
```

## Przegląd wszystkich rodzajów przedziałów

W poniższej tabeli znajdziesz kompletny słownik przedziałów. Zwróć uwagę na żelazną zasadę zapisu: **po lewej stronie średnika zawsze stoi liczba mniejsza, a po prawej – większa** (dokładnie w takiej kolejności, w jakiej leżą one na osi liczbowej od lewej do prawej!).

| nazwa przedziału | zapis przedziałowy | zapis nierównością | krańce na osi liczbowej |
|---|---|---|---|
| otwarty | $(a; b)$ | $a < x < b$ | oba kółka puste |
| domknięty | $\langle a; b \rangle$ | $a \le x \le b$ | oba kółka pełne |
| lewostronnie domknięty (półotwarty) | $\langle a; b)$ | $a \le x < b$ | lewe pełne, prawe puste |
| prawostronnie domknięty (półotwarty) | $(a; b\rangle$ | $a < x \le b$ | lewe puste, prawe pełne |
| nieograniczony otwarty w prawo | $(a; +\infty)$ | $x > a$ | puste w $a$, strzałka w prawo |
| nieograniczony domknięty w prawo | $\langle a; +\infty)$ | $x \ge a$ | pełne w $a$, strzałka w prawo |
| nieograniczony otwarty w lewo | $(-\infty; b)$ | $x < b$ | puste w $b$, strzałka w lewo |
| nieograniczony domknięty w lewo | $(-\infty; b\rangle$ | $x \le b$ | pełne w $b$, strzałka w lewo |

Sprawdźmy jeszcze jeden zapis: cała oś liczbowa, czyli zbiór wszystkich liczb rzeczywistych $\mathbb{R}$, to po prostu przedział $(-\infty; +\infty)$.

```callout
kind: uwaga
title: Najczęstsza pułapka przy odwróconej nierówności
text: 'Jeśli widzisz nierówność $5 > x$, nie wpisuj odruchowo $(5; +\infty)$! Przeczytaj ją od strony niewiadomej $x$: skoro $5$ jest większe od $x$, to znaczy, że **$x$ jest mniejsze od $5$**, czyli $x < 5$. Zatem poprawny przedział to $(-\infty; 5)$. Podobnie zapis $4 \ge x > -1$ odwracamy tak, aby rosnąco szedł od lewej do prawej: $-1 < x \le 4$, czyli $x \in (-1; 4\rangle$.'
```

## Czytanie nierówności podwójnych i liczenie liczb całkowitych

Nierówność podwójna, na przykład $-2 < x \le 5$, to skrót od dwóch warunków spełnionych jednocześnie: „$x$ jest większe od $-2$ **i** zarazem mniejsze lub równe $5$”. Zapisujemy ją błyskawicznie jako:

$$
x \in (-2; 5\rangle
$$

W zadaniach bardzo często pada pytanie: **ile liczb całkowitych należy do danego przedziału** (albo jaka jest najmniejsza/największa z nich)? Tutaj najłatwiej o błąd o $1$ na otwartym krańcu. Trzymaj się prostego planu:

```steps
title: Jak bezbłędnie wypisać liczby całkowite z przedziału?
steps:
  - icon: 1️⃣
    title: Sprawdź lewy kraniec
    text: 'Jeśli lewy kraniec jest liczbą całkowitą i ma nawias $\langle$, wpisujesz go jako pierwszą liczbę. Jeśli ma nawias $($, przeskakujesz na pierwszą liczbę całkowitą na prawo od niego. Dla $(-2; 5\rangle$ liczba $-2$ odpada, więc zaczynamy od $-1$.'
  - icon: 2️⃣
    title: Sprawdź prawy kraniec
    text: 'Jeśli prawy kraniec jest całkowity i ma nawias $\rangle$, bierzesz go. Jeśli ma nawias $)$, cofasz się o jeden w lewo. Dla $(-2; 5\rangle$ liczba $5$ ma nawias domknięty, więc ją bierzemy.'
  - icon: 3️⃣
    title: Uważaj na krańce ułamkowe i puste zbiory całkowitych
    text: 'W przedziale $(-1{,}6; 2{,}3)$ liczby całkowite to $-1, 0, 1, 2$ (pamiętaj o zerze i o tym, że $-1$ leży na prawo od $-1{,}6$, a $-2$ na lewo!). Z kolei przedział $(1{,}2; 1{,}9)$ ma nieskończenie wiele liczb rzeczywistych, ale **ani jednej** liczby całkowitej!'
done: Teraz żadna granica Cię nie zaskoczy!
```

Sprawdź teraz swoje wyczucie osi liczbowej na dwóch krótkich zadaniach interaktywnych.

```numberline
title: Największa liczba całkowita w przedziale
task: 'Rozważ przedział ⟨−4; 3). Zaznacz na osi liczbowej największą liczbę całkowitą, która należy do tego przedziału.'
min: -5
max: 5
subdivisions: 1
target: 2
tolerance: 0.05
```

```numberline
title: Lewy kraniec z ułamkiem
task: 'Dany jest zbiór wszystkich liczb x spełniających warunek −1,5 < x ≤ 4. Zaznacz na osi liczbowej lewy kraniec tego przedziału.'
min: -4
max: 5
subdivisions: 2
target: -1.5
tolerance: 0.05
```

## Ćwiczenia praktyczne

```match
title: Połącz nierówność z przedziałem
pairs:
  - { left: '$-3 \le x < 4$', right: '$x \in \langle -3; 4)$' }
  - { left: '$-3 < x \le 4$', right: '$x \in (-3; 4\rangle$' }
  - { left: '$x \ge -3$', right: '$x \in \langle -3; +\infty)$' }
  - { left: '$x < 4$', right: '$x \in (-\infty; 4)$' }
  - { left: '$4 \ge x$', right: '$x \in (-\infty; 4\rangle$' }
```

```reveal
title: 'Zadanie 1: Liczby całkowite w przedziale z pierwiastkami'
prompt: 'Wypisz wszystkie liczby całkowite należące do przedziału $(-\sqrt{5}; \sqrt{10}\rangle$.'
hint: 'Oszacuj oba pierwiastki między kolejnymi liczbami całkowitymi: między jakimi kwadratami leżą $5$ i $10$?'
answer: 'Wiemy, że $4 < 5 < 9$, więc $2 < \sqrt{5} < 3$ (dokładniej $\sqrt{5} \approx 2{,}24$). Stąd $-\sqrt{5} \approx -2{,}24$. Podobnie $9 < 10 < 16$, więc $3 < \sqrt{10} < 4$ ($\sqrt{10} \approx 3{,}16$). Nasz przedział sięga więc od około $-2{,}24$ do około $3{,}16$. Leżą w nim liczby całkowite: **$-2, -1, 0, 1, 2, 3$** (jest ich $6$). Zauważ, że rodzaj nawiasów nie zmienił odpowiedzi, bo oba krańce są niewymierne, czyli i tak nie są całkowite.'
```

```reveal
title: 'Zadanie 2: Czy przedział otwarty ma największą liczbę?'
prompt: 'Jaka jest największa liczba **rzeczywista** należąca do przedziału $\langle 0; 5)$? Zastanów się dobrze, zanim odpowiesz!'
hint: 'Jeśli pomyślisz o $4{,}99$, to co powiesz na $4{,}999$ albo $4{,}9999$?'
answer: '**Taka liczba nie istnieje!** Największą liczbą *całkowitą* w tym przedziale jest $4$, ale wśród wszystkich liczb rzeczywistych do każdej propozycji mniejszej od $5$ (np. $4{,}9999$) można dopisać kolejną dziewiątkę (lub wziąć średnią tej liczby i piątki) i dostać liczbę jeszcze bliżej $5$, która wciąż należy do przedziału. Właśnie dlatego przedział otwarty z prawej strony nie ma elementu największego.'
```

## Sprawdź się

```quiz
title: Sprawdź się – przedziały liczbowe
questions:
  - question: 'Która z podanych liczb NIE należy do przedziału $(-4; 2\rangle$?'
    options:
      - text: '$-4$'
        correct: true
      - text: '$2$'
        feedback: 'Przy dwójce stoi nawias domknięty $\rangle$, więc liczba $2$ należy do tego przedziału.'
      - text: '$-3{,}99$'
        feedback: 'Liczba $-3{,}99$ leży na prawo od $-4$, czyli mieści się wewnątrz przedziału $(-4; 2\rangle$.'
      - text: '$0$'
        feedback: 'Zero leży dokładnie między $-4$ a $2$, więc należy do przedziału.'
  - question: 'Jak zapisać w postaci przedziału zbiór liczb spełniających warunek $x \le -1$?'
    options:
      - text: '$(-\infty; -1\rangle$'
        correct: true
      - text: '$\langle -\infty; -1\rangle$'
        feedback: 'Przy nieskończoności $-\infty$ nawias musi być zawsze okrągły, nigdy ostry!'
      - text: '$\langle -1; +\infty)$'
        feedback: 'Taki przedział oznacza liczby większe lub równe $-1$, czyli $x \ge -1$.'
      - text: '$(-1; -\infty)$'
        feedback: 'W zapisie przedziału mniejsza liczba (tu $-\infty$) zawsze musi stać po lewej stronie.'
  - question: 'Ile liczb całkowitych należy do przedziału $\langle -3; 2)$?'
    options:
      - text: '$5$'
        correct: true
      - text: '$6$'
        feedback: 'Uwaga na prawy kraniec! Nawias przy $2$ jest okrągły, więc $2$ nie wchodzi. Mamy liczby: $-3, -2, -1, 0, 1$.'
      - text: '$4$'
        feedback: 'Sprawdź, czy nie zniknęło po drodze zero albo liczba $-3$ (przy $-3$ stoi nawias domknięty!).'
      - text: 'Nieskończenie wiele.'
        feedback: 'Liczb *rzeczywistych* w tym przedziale jest nieskończenie wiele, ale pytanie dotyczy liczb *całkowitych*.'
  - question: 'Która nierówność odpowiada przedziałowi $x \in (-5; 0\rangle$?'
    options:
      - text: '$-5 < x \le 0$'
        correct: true
      - text: '$-5 \le x < 0$'
        feedback: 'Zamienione zostały krańce: otwarty jest przy $-5$ (czyli $<$), a domknięty przy $0$ (czyli $\le$).'
      - text: '$-5 < x < 0$'
        feedback: 'Przy zerze stoi nawias domknięty $\rangle$, więc potrzebujemy znaku $\le$, a nie $<$.'
      - text: '$0 \le x < -5$'
        feedback: 'Nie istnieje liczba jednocześnie większa od $0$ i mniejsza od $-5$.'
  - question: 'Ile liczb rzeczywistych należy do przedziału $(2; 3)$?'
    options:
      - text: 'Nieskończenie wiele.'
        correct: true
      - text: 'Zero, bo między $2$ a $3$ nie ma żadnej liczby całkowitej.'
        feedback: 'Liczb całkowitych faktycznie jest zero, ale przedział zawiera też ułamki i liczby niewymierne: $2{,}1$, $2{,}5$, $\sqrt{5}$ itd.'
      - text: 'Dziewięć: $2{,}1; 2{,}2; \dots; 2{,}9$.'
        feedback: 'Między $2{,}1$ a $2{,}2$ są kolejne ułamki ($2{,}15$, $2{,}1001$), więc wszystkich liczb rzeczywistych jest nieskończenie wiele.'
```

## Podsumowanie

- Przedział liczbowy to ciągły fragment osi zawierający **nieskończenie wiele liczb rzeczywistych** – nie tylko liczby całkowite.
- Nawias ostry $\langle \ \rangle$, pełne kółko i znaki $\le, \ge$ oznaczają, że **kraniec należy** do przedziału; nawias okrągły $( \ )$, puste kółko i znaki $<, >$ oznaczają, że **kraniec nie należy**.
- W zapisie przedziału po lewej stronie średnika zawsze stoi wartość mniejsza, a po prawej – większa.
- Przy $-\infty$ i $+\infty$ zawsze stawiamy **nawias okrągły**, ponieważ nieskończoność nie jest liczbą.
- Licząc liczby całkowite w przedziale, dokładnie sprawdzaj oba krańce oraz pamiętaj o liczbie $0$ i o tym, że w niektórych przedziałach (np. $(2; 3)$) liczb całkowitych nie ma wcale.
