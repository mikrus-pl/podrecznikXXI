---
title: "Przedziały liczbowe na osi liczbowej"
requirements: ["I.6"]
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

Wyobraź sobie trzy komunikaty z codziennego życia i techniki:
- „Kurier przyjedzie **od 14:00 do 16:00**”.
- „Zniżka w kinie przysługuje osobom **powyżej 12 roku życia, ale młodszym niż 18 lat**”.
- „Bateria w telefonie pracuje bezpiecznie w temperaturze **od $0^\circ\text{C}$ do $35^\circ\text{C}$**”.

Kiedy kurier może zadzwonić do drzwi? Nie tylko dokładnie o 14:00, 15:00 albo 16:00. Może pojawić się o 14:17, o 15:42 i pół minuty, a nawet sekundę przed 16:00. Między 14:00 a 16:00 rozciąga się ciągły odcinek czasu – bez żadnych przerw ani dziur.

Dokładnie tak działa **przedział liczbowy** na **osi liczbowej** (prostej, na której każdy punkt odpowiada dokładnie jednej liczbie, rosnącej od lewej do prawej). Przedział to ciągły fragment osi złożony ze wszystkich **liczb rzeczywistych** ($\mathbb{R}$) leżących między dwiema granicami albo od jednej granicy bez końca.

Przypomnijmy: liczby rzeczywiste obejmują liczby całkowite, ułamki zwykłe i dziesiętne oraz liczby niewymierne, takie jak $\sqrt{2}$. Przedział nie jest więc listą kilku pojedynczych liczb, lecz całym odcinkiem albo półprostą bez dziur. Ten zwięzły zapis przyda się przy każdej nierówności oraz przy określaniu dziedziny funkcji.

```recap
title: Zanim zaczniesz – trzy podstawy przydatne w tej lekcji
tabs:
  - label: Symbole nierówności i przynależności
    text: |
      Znak $<$ znaczy „mniejsze niż”, a $\le$ „mniejsze lub równe”. Symbol $\in$ czytamy „należy do zbioru” (np. $2 \in \mathbb{Z}$), a $\notin$ oznacza „nie należy do zbioru”.
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-znaki-i-wzory
  - label: Kolejność na osi i ułamki
    text: |
      Na osi liczbowej liczby rosną od lewej do prawej. Liczba $-1$ leży na prawo od $-1{,}6$, więc jest od niej większa.
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc
  - label: Szacowanie pierwiastków
    text: |
      Aby ustawić pierwiastek na osi, porównaj liczbę pod pierwiastkiem z sąsiednimi kwadratami liczb całkowitych (np. $4 < 5 < 9$, więc $2 < \sqrt{5} < 3$).
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki
```

## Otwarty czy domknięty? Spór o same granice

Wróćmy do zniżki w kinie: „powyżej 12 lat, ale poniżej 18 lat”. Czy osoba mająca dokładnie 12 lat dostaje zniżkę? Słowo „powyżej” mówi: **nie** – sama dwunastka nie wchodzi do zbioru. Jeśli jednak regulamin brzmi „od 12 do 18 lat włącznie”, to obie liczby graniczne – 12 i 18 – należą do przedziału.

Tę jedną różnicę – czy granica (nazywana **krańcem przedziału**) należy do zbioru, czy nie – zapisujemy na dwa sposoby: kształtem **nawiasu** oraz **kółkiem na osi liczbowej**.

- **Kraniec otwarty** (liczba graniczna **nie należy** do przedziału – a przedział o obu takich krańcach nazywamy **przedziałem otwartym**):
  - nawias okrągły `(` lub `)`,
  - na osi liczbowej **kółko puste** (niezamalowane w środku),
  - **znak nierówności ostry**: $<$ („mniejsze niż”) albo $>$ („większe niż”) – taki znak wyklucza równość.
- **Kraniec domknięty** (liczba graniczna **należy** do przedziału – a przedział o obu takich krańcach nazywamy **przedziałem domkniętym**):
  - nawias ostry $\langle$ lub $\rangle$ (w części książek i kalkulatorów spotkasz też kwadratowy `[` lub `]`),
  - na osi liczbowej **kółko pełne** (zamalowane),
  - **znak nierówności nieostry**: $\le$ („mniejsze lub równe”) albo $\ge$ („większe lub równe”) – taki znak dopuszcza równość.

Gdy jeden kraniec jest domknięty, a drugi otwarty – na przykład $\langle 1; 3)$ albo $(1; 3\rangle$ – mówimy o **przedziale półotwartym** (lewostronnie albo prawostronnie domkniętym).

```callout
kind: zapamietaj
title: Proste skojarzenie z kształtami nawiasów
text: 'Nawias **ostry** $\langle \ \rangle$ ma wyraźne rogi, które zamykają kraniec wewnątrz przedziału – granica **należy** (kółko pełne, $\le$ lub $\ge$). Nawias **okrągły** $( \ )$ zostawia granicę poza przedziałem – kraniec **nie należy** (kółko puste, $<$ lub $>$).'
```

### Co z przedziałami bez końca? Tajemnica znaku nieskończoności

Nie każdy warunek ma obie granice. Zdanie „temperatura wynosi co najmniej $-3^\circ\text{C}$” zapisujemy nierównością $x \ge -3$. Na osi liczbowej zaznaczamy pełne kółko w punkcie $-3$ i zamalowujemy całą **półprostą** (część prostej zaczynającą się w jednym punkcie i biegnącą bez końca w jedną stronę) w prawo. Taki przedział nazywamy **przedziałem nieograniczonym**.

Do zapisu takiego biegu bez końca używamy dwóch symboli:
- $+\infty$ (**plus nieskończoność**) – gdy przedział ciągnie się bez końca w **prawo**,
- $-\infty$ (**minus nieskończoność**) – gdy przedział ciągnie się bez końca w **lewo**.

```callout
kind: uwaga
title: Dlaczego przy nieskończoności ZAWSZE stawiamy nawias okrągły?
text: 'Symbol $+\infty$ (oraz $-\infty$) **nie jest liczbą** stojącą gdzieś na końcu osi liczbowej. Oznacza jedynie, że idziemy w danym kierunku bez końca i nigdy nie trafimy na największą ani najmniejszą liczbę. Skoro nieskończoność nie jest liczbą, nie można jej włączyć do przedziału. Zapis $\langle 2; +\infty \rangle$ jest błędem – poprawnie piszemy zawsze $\langle 2; +\infty)$ oraz $(-\infty; 5\rangle$.'
```

Przetestuj teraz oba rodzaje krańców oraz przedziały nieograniczone na interaktywnej osi.

```scene
model: matematyka/przedzialy
title: Przedział na osi – krańce i nieskończoność
caption: Przeciągnij punkt x po osi albo przesuń suwak. W trybie „porównanie” dwa przedziały mają te same liczby graniczne, ale odwrotne krańce.
height: 420
controls:
  - id: tryb
    label: Widok
    type: choice
    value: przedzial
    options:
      - { value: przedzial, label: jeden przedział }
      - { value: porownanie, label: porównanie krańców }
  - { id: x, label: Liczba x, type: slider, min: -8, max: 8, step: 0.1, value: 1.4 }
  - { id: lewy, label: Lewy kraniec, type: slider, min: -8, max: 8, step: 0.5, value: 1 }
  - { id: prawy, label: Prawy kraniec, type: slider, min: -8, max: 8, step: 0.5, value: 3 }
  - { id: lewyDomkniety, label: Lewy kraniec domknięty, type: toggle, value: true }
  - { id: prawyDomkniety, label: Prawy kraniec domknięty, type: toggle, value: true }
  - { id: lewyNieskonczony, label: W lewo bez końca, type: toggle, value: false }
  - { id: nieskonczonosc, label: W prawo bez końca, type: toggle, value: false }
steps:
  - title: Kawałek osi bez dziur
    text: 'Zaznaczony odcinek to **wszystkie** liczby od $1$ do $3$. Przeciągnij punkt $x$: należy i $1{,}5$, i $2$, i $\sqrt{2} \approx 1{,}41$, i $\frac{7}{3} \approx 2{,}33$. Przedział nie ma dziur.'
    focus: przedzial
    state: { tryb: przedzial, lewy: 1, prawy: 3, lewyDomkniety: true, prawyDomkniety: true, lewyNieskonczony: false, nieskonczonosc: false, nierownoscNajpierw: false, x: 1.4 }
  - title: Te same granice, inne krańce
    text: 'U góry $\langle 1; 3 \rangle$ – pełne kółka, u dołu $(1; 3)$ – puste. Punkt $x = 3$ leży w tym samym miejscu, a jednak do górnego przedziału **należy**, a do dolnego **nie**.'
    state: { tryb: porownanie, lewy: 1, prawy: 3, lewyDomkniety: true, prawyDomkniety: true, lewyNieskonczony: false, nieskonczonosc: false, nierownoscNajpierw: false, x: 3 }
  - title: Tuż przy granicy
    text: 'Liczba $2{,}9$ należy do **obu** przedziałów. Różnica dotyczy tylko jednej liczby – samego krańca. Przesuń $x$ na $1$ i sprawdź lewy kraniec.'
    state: { tryb: porownanie, lewy: 1, prawy: 3, lewyDomkniety: true, prawyDomkniety: true, lewyNieskonczony: false, nieskonczonosc: false, nierownoscNajpierw: false, x: 2.9 }
  - title: Bez końca w prawo
    text: '„Co najmniej $-3^\circ\text{C}$” to $x \ge -3$. Pełne kółko w $-3$ i półprosta w prawo bez końca: $\langle -3; +\infty)$. Przy $+\infty$ nawias jest zawsze okrągły.'
    focus: prawy-kraniec
    state: { tryb: przedzial, lewy: -3, prawy: 8, lewyDomkniety: true, prawyDomkniety: false, lewyNieskonczony: false, nieskonczonosc: true, nierownoscNajpierw: true, x: 6 }
  - title: Bez końca w lewo
    text: 'Nierówność $5 > x$ czytamy od strony $x$: $x < 5$. Puste kółko w $5$ i półprosta w lewo: $(-\infty; 5)$.'
    focus: lewy-kraniec
    state: { tryb: przedzial, lewy: -8, prawy: 5, lewyDomkniety: false, prawyDomkniety: false, lewyNieskonczony: true, nieskonczonosc: false, nierownoscNajpierw: true, x: -6 }
  - title: Cała oś
    text: 'Gdy obie strony biegną bez końca, dostajemy wszystkie liczby rzeczywiste: $\mathbb{R} = (-\infty; +\infty)$. Każdy punkt $x$ należy.'
    focus: przedzial
    state: { tryb: przedzial, lewy: -8, prawy: 8, lewyDomkniety: false, prawyDomkniety: false, lewyNieskonczony: true, nieskonczonosc: true, nierownoscNajpierw: false, x: -4.5 }
parts:
  - id: przedzial
    name: Przedział
    text: Wszystkie liczby rzeczywiste między krańcami – odcinek albo półprosta, bez dziur.
  - id: lewy-kraniec
    name: Lewy kraniec
    text: 'Pełne kółko i $\langle$ – kraniec należy ($\le$). Puste kółko i $($ – nie należy ($<$). Przy $-\infty$ zawsze $($.'
  - id: prawy-kraniec
    name: Prawy kraniec
    text: 'Pełne kółko i $\rangle$ – kraniec należy ($\le$). Puste kółko i $)$ – nie należy ($<$). Przy $+\infty$ zawsze $)$.'
  - id: punkt
    name: Punkt x
    text: 'Przeciągnij go: napis pokazuje, czy $x \in$ przedziału, czy $x \notin$.'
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

**Nierówność podwójna**, na przykład $-2 < x \le 5$, to skrót od dwóch warunków spełnionych jednocześnie: „$x$ jest większe od $-2$ **i** zarazem mniejsze lub równe $5$”. Używając symbolu $\in$ („należy do”), zapisujemy ją zwięźle jako:

$$
x \in (-2; 5\rangle
$$

W zadaniach bardzo często pada pytanie o **liczby całkowite** ($\mathbb{Z}$, czyli liczby bez części ułamkowej: dodatnie, ujemne oraz zero, np. $-2, -1, 0, 1, 2$) należące do danego przedziału. Zwróć uwagę na różnicę: przedział zawiera nieskończenie wiele liczb rzeczywistych (z ułamkami i pierwiastkami), ale między dwiema granicami mieści się tylko skończona liczba liczb całkowitych!

```scene
model: matematyka/przedzialy
title: Nierówność podwójna i liczby całkowite
caption: Włącz „liczby całkowite”, a scena zaznaczy wszystkie liczby całkowite z przedziału i policzy je. Suwakami zmieniasz krańce.
height: 420
controls:
  - { id: lewy, label: Lewy kraniec, type: slider, min: -8, max: 8, step: 0.1, value: -2 }
  - { id: prawy, label: Prawy kraniec, type: slider, min: -8, max: 8, step: 0.1, value: 5 }
  - { id: lewyDomkniety, label: Lewy kraniec domknięty, type: toggle, value: false }
  - { id: prawyDomkniety, label: Prawy kraniec domknięty, type: toggle, value: true }
  - { id: calkowite, label: Pokaż liczby całkowite, type: toggle, value: false }
  - { id: x, label: Liczba x, type: slider, min: -8, max: 8, step: 0.1, value: 0 }
steps:
  - title: Dwa warunki naraz
    text: '$-2 < x \le 5$ to „$x$ większe od $-2$ **i** mniejsze lub równe $5$”. Na osi – jeden odcinek: $x \in (-2; 5\rangle$.'
    focus: przedzial
    state: { tryb: przedzial, lewy: -2, prawy: 5, lewyDomkniety: false, prawyDomkniety: true, nieskonczonosc: false, lewyNieskonczony: false, nierownoscNajpierw: true, calkowite: false, x: 0 }
  - title: Lewy kraniec odpada
    text: 'Przy $-2$ stoi znak $<$ i puste kółko, więc sama liczba $-2$ do przedziału **nie należy**.'
    focus: lewy-kraniec
    state: { tryb: przedzial, lewy: -2, prawy: 5, lewyDomkniety: false, prawyDomkniety: true, nieskonczonosc: false, lewyNieskonczony: false, nierownoscNajpierw: true, calkowite: false, x: -2 }
  - title: Prawy kraniec zostaje
    text: 'Przy $5$ stoi znak $\le$ i pełne kółko – piątka **należy**.'
    focus: prawy-kraniec
    state: { tryb: przedzial, lewy: -2, prawy: 5, lewyDomkniety: false, prawyDomkniety: true, nieskonczonosc: false, lewyNieskonczony: false, nierownoscNajpierw: true, calkowite: false, x: 5 }
  - title: Liczby całkowite w (−2; 5⟩
    text: 'Zaczynamy od $-1$ (bo $-2$ odpada), kończymy na $5$ (bo należy): $-1, 0, 1, 2, 3, 4, 5$ – razem $7$ liczb.'
    focus: calkowite
    state: { tryb: przedzial, lewy: -2, prawy: 5, lewyDomkniety: false, prawyDomkniety: true, nieskonczonosc: false, lewyNieskonczony: false, nierownoscNajpierw: false, calkowite: true }
  - title: Krańce ułamkowe
    text: 'W $(-1{,}6; 2{,}3)$ są liczby całkowite $-1, 0, 1, 2$. Liczba $-2$ leży na lewo od $-1{,}6$, więc odpada.'
    focus: calkowite
    state: { tryb: przedzial, lewy: -1.6, prawy: 2.3, lewyDomkniety: false, prawyDomkniety: false, nieskonczonosc: false, lewyNieskonczony: false, nierownoscNajpierw: false, calkowite: true }
  - title: Nieskończenie wiele – i ani jednej całkowitej
    text: 'Przedział $(1{,}2; 1{,}9)$ ma nieskończenie wiele liczb rzeczywistych, ale **żadnej** całkowitej. Przesuń suwaki krańców i policz liczby całkowite w innych przedziałach.'
    focus: calkowite
    state: { tryb: przedzial, lewy: 1.2, prawy: 1.9, lewyDomkniety: false, prawyDomkniety: false, nieskonczonosc: false, lewyNieskonczony: false, nierownoscNajpierw: false, calkowite: true }
parts:
  - id: przedzial
    name: Przedział
    text: 'Nierówność podwójna opisuje jeden odcinek osi: oba warunki naraz.'
  - id: lewy-kraniec
    name: Lewy kraniec
    text: 'Znak $<$ – puste kółko, kraniec odpada. Znak $\le$ – pełne kółko, kraniec należy.'
  - id: prawy-kraniec
    name: Prawy kraniec
    text: 'Znak $<$ – puste kółko, kraniec odpada. Znak $\le$ – pełne kółko, kraniec należy.'
  - id: punkt
    name: Punkt x
    text: 'Pokazuje, czy wybrana liczba należy do przedziału (gdy liczby całkowite są wyłączone).'
  - id: calkowite
    name: Liczby całkowite
    text: 'Niebieskie kropki to liczby całkowite z przedziału, a pod osią – ich lista i liczba.'
```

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
idea: 'Pierwiastek szacujemy przez kwadraty: $\sqrt{a}$ leży między tymi kolejnymi liczbami całkowitymi, których kwadraty otaczają $a$. Gdy wiemy, gdzie na osi leżą oba krańce, wypisujemy liczby całkowite pomiędzy nimi.'
parts:
  - label: 'a) lewy kraniec'
    task: '-\sqrt{5}'
    steps:
      - eq: '4 < 5 < 9'
        op: 'Pierwiastkujemy każdą część nierówności'
        why: '$4 = 2^2$ i $9 = 3^2$ to kolejne kwadraty otaczające $5$. Dla liczb dodatnich większa liczba ma większy pierwiastek – kwadrat o większym polu ma dłuższy bok – więc kolejność zostaje.'
      - eq: '2 < \sqrt{5} < 3'
        note: 'Dokładniej $\sqrt{5} \approx 2{,}24$.'
        op: 'Mnożymy każdą część przez $-1$ – znaki nierówności się odwracają'
        why: 'Liczba przeciwna to odbicie w zerze: co leżało dalej w prawo, po odbiciu leży dalej w lewo. Dlatego $2 < 3$, ale $-2 > -3$ – bez odwrócenia znaków łatwo pomylić $-2$ z $-3$.'
    final: '-3 < -\sqrt{5} < -2'
  - label: 'b) prawy kraniec'
    task: '\sqrt{10}'
    steps:
      - eq: '9 < 10 < 16'
        op: 'Pierwiastkujemy każdą część nierówności'
        why: '$9 = 3^2$ i $16 = 4^2$ to kolejne kwadraty otaczające $10$; pierwiastkowanie liczb dodatnich zachowuje kolejność. Dokładniej $\sqrt{10} \approx 3{,}16$.'
    final: '3 < \sqrt{10} < 4'
  - label: 'c) liczby całkowite w przedziale'
    task: '(-\sqrt{5}; \sqrt{10}\rangle'
    steps:
      - eq: '-3 < -\sqrt{5} < -2, \qquad 3 < \sqrt{10} < 4'
        op: 'Wypisujemy liczby całkowite od $-2$ do $3$'
        why: 'Lewy kraniec ($\approx -2{,}24$) leży między $-3$ a $-2$, więc pierwsza liczba całkowita na prawo od niego to $-2$. Prawy kraniec ($\approx 3{,}16$) leży między $3$ a $4$, więc ostatnia liczba całkowita przed nim to $3$. Żaden kraniec nie jest liczbą całkowitą, więc rodzaj nawiasów nie zmienia listy.'
    final: 'x \in \{-2,\ -1,\ 0,\ 1,\ 2,\ 3\}'
result: 'Do przedziału $(-\sqrt{5}; \sqrt{10}\rangle$ należy **$6$ liczb całkowitych**: **$-2, -1, 0, 1, 2, 3$**. Rodzaj nawiasów nie wpłynął na wynik, ponieważ oba krańce są liczbami niewymiernymi (nie da się ich zapisać jako ułamek zwykły, więc nie są całkowite).'
```

```reveal
title: 'Zadanie 2: Czy przedział otwarty ma największą liczbę?'
prompt: 'Jaka jest największa liczba **rzeczywista** należąca do przedziału $\langle 0; 5)$? Zastanów się dobrze, zanim odpowiesz!'
hint: 'Jeśli pomyślisz o $4{,}99$, to co powiesz na $4{,}999$ albo $4{,}9999$?'
answer: '**Taka liczba nie istnieje!** Największą liczbą *całkowitą* w tym przedziale jest $4$. Wśród liczb rzeczywistych do każdej propozycji mniejszej od $5$ (np. $4{,}9999$) można jednak dopisać kolejną dziewiątkę. Otrzymujemy liczbę bliżej $5$, która wciąż należy do przedziału. Dlatego przedział otwarty z prawej strony nie ma największej liczby.'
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
