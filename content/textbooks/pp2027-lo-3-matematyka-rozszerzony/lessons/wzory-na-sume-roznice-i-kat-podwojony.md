---
title: 'Wzory na sinus, cosinus i tangens sumy, różnicy oraz kąta podwojonego'
requirements: ["III.7"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz za pomocą kontrprzykładu, dlaczego funkcje trygonometryczne nie są rozdzielne względem dodawania, oraz wyprowadzisz wzór na cosinus różnicy kątów z geometrii okręgu jednostkowego,
  - zastosujesz wzory na sinus, cosinus oraz tangens sumy i różnicy kątów do wyznaczania dokładnych wartości dla nietypowych kątów (takich jak 15°, 75° lub 105°) oraz upraszczania wyrażeń,
  - wyprowadzisz i świadomie dobierzesz właściwą postać wzorów na funkcje kąta podwojonego (w tym wszystkie trzy postacie cosinusa 2α),
  - wykorzystasz poznane tożsamości (zarówno „w przód”, jak i „w tył” – zwijając wyrażenia) w rachunkach i dowodach tożsamości trygonometrycznych z kontrolą dziedziny.
keywords: [sinus sumy, cosinus sumy, tangens sumy, różnica kątów, kąt podwojony, tożsamości trygonometryczne, okrąg jednostkowy]
---

## Czy sinus sumy to suma sinusów? Najgroźniejszy mit w trygonometrii

Załóżmy, że potrzebujesz dokładnej wartości liczby $\sin 75^\circ$ bez użycia kalkulatora. Znasz już wartości funkcji dla kątów $45^\circ$ oraz $30^\circ$, a ich suma daje dokładnie $75^\circ$. Pierwszy, bardzo kuszący pomysł brzmi: czy można rozbić $\sin(45^\circ + 30^\circ)$ na sumę $\sin 45^\circ + \sin 30^\circ$?

```scene
model: matematyka/wzory-sumy-katow
title: Czy sinus sumy to suma sinusów?
caption: 'Słupki po prawej mają tę samą skalę co okrąg: 1 to długość promienia. Przeciągnij punkty kątów α i β (od 0° do 90°).'
height: 470
params: { tryb: suma }
controls:
  - { id: alfa, label: Kąt α, type: slider, min: 0, max: 90, step: 5, value: 30, unit: '°' }
  - { id: beta, label: Kąt β, type: slider, min: 0, max: 90, step: 5, value: 60, unit: '°' }
steps:
  - title: Dwa kąty i ich suma
    text: 'Na okręgu jednostkowym sinus to wysokość punktu. Fioletowa wysokość to $\sin 30^\circ$, błękitna to $\sin 60^\circ$, a zielona to $\sin(30^\circ + 60^\circ)$.'
    state: { alfa: 30, beta: 60 }
  - title: Ustawiamy wysokości jedna na drugiej
    text: 'Lewy słupek to $\sin 30^\circ + \sin 60^\circ \approx 0{,}5 + 0{,}866$. Wystaje ponad poziom $1$ – a żaden punkt okręgu nie leży wyżej niż $1$. Taka liczba nie może być sinusem.'
    focus: slupki
    state: { alfa: 30, beta: 60 }
  - title: Kąt z pytania – 75°
    text: 'Dla $45^\circ + 30^\circ$ suma sinusów to około $1{,}207$, a wysokość punktu kąta $75^\circ$ to około $0{,}966$. Znowu dwie różne liczby.'
    state: { alfa: 45, beta: 30 }
  - title: Twoja kolej
    text: 'Poszukaj takich kątów, żeby oba słupki były równe. Uda się tylko wtedy, gdy jeden z kątów ma $0^\circ$ – czyli gdy niczego nie dodajemy.'
    state: { alfa: 0, beta: 60 }
parts:
  - id: sinus-alfa
    name: sin α
    text: 'Wysokość punktu kąta $\alpha$.'
  - id: sinus-beta
    name: sin β
    text: 'Wysokość punktu kąta $\beta$.'
  - id: sinus-sumy
    name: sin(α + β)
    text: 'Wysokość punktu kąta $\alpha + \beta$ – zawsze najwyżej $1$.'
  - id: slupki
    name: Porównanie
    text: 'Lewy słupek: obie wysokości jedna na drugiej. Prawy: wysokość punktu kąta $\alpha + \beta$.'
  - id: poziom-1
    name: Poziom 1
    text: 'Najwyższy punkt okręgu jednostkowego. Sinus żadnego kąta go nie przekracza.'
  - id: okrag
    name: Okrąg jednostkowy
    text: 'Punkt kąta $\alpha$ ma współrzędne $(\cos\alpha, \sin\alpha)$.'
```

Zanim zaufasz tej intuicji, sprawdź ją na jeszcze prostszym przykładzie liczbowym: weź $\alpha = 30^\circ$ oraz $\beta = 60^\circ$.
- Lewa strona równości wynosi $\sin(30^\circ + 60^\circ) = \sin 90^\circ$, czyli dokładnie $1$.
- Prawa strona równości wynosi $\sin 30^\circ + \sin 60^\circ = \frac{1}{2} + \frac{\sqrt{3}}{2}$, czyli w przybliżeniu $0{,}5 + 0{,}866 = 1{,}366$.

Liczba $1{,}366$ przekracza $1$, a więc **nie może być sinusem żadnego kąta rzeczywistego**! Ten jeden konkretny kontrprzykład pokazuje ostatecznie, że **funkcje trygonometryczne nie są addytywne**: w ogólności $\sin(\alpha + \beta) \neq \sin\alpha + \sin\beta$, $\cos(\alpha + \beta) \neq \cos\alpha + \cos\beta$ oraz $\operatorname{tg}(\alpha + \beta) \neq \operatorname{tg}\alpha + \operatorname{tg}\beta$. Aby więc obliczyć dokładnie $\sin 75^\circ$, $\operatorname{tg} 15^\circ$ albo przekształcić równanie zawierające jednocześnie $\sin 2x$ i $\cos x$, potrzebujemy prawdziwych wzorów na funkcje sumy, różnicy i kąta podwojonego.

```recap
title: Zanim zaczniesz – narzędzia, z których wyprowadzimy dzisiejsze wzory
prompt: Wszystkie wzory w tej lekcji wynikają jak kostki domina z jednego obliczenia odległości punktów na okręgu jednostkowym. Rozwiń potrzebną kartę.
tabs:
  - label: Odległość punktów w układzie
    text: 'Kwadrat odległości między punktami $A = (x_A, y_A)$ i $B = (x_B, y_B)$ w układzie współrzędnych wyraża się wzorem $\lvert AB \rvert^2 = (x_A - x_B)^2 + (y_A - y_B)^2$.'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/symetrie-odleglosc-i-srodek-odcinka
    linkLabel: Wróć do odległości punktów w układzie
  - label: Jedynka trygonometryczna i tangens
    text: 'Dla każdego kąta rzeczywistego zachodzi $\sin^2\alpha + \cos^2\alpha = 1$, a dla kątów o niezerowym cosinusie zachodzi $\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$.'
    link: /lekcja/pp2027-lo-3-matematyka-podstawowy/trygonometria-w-obliczeniach-geometrycznych
    linkLabel: Wróć do jedynki trygonometrycznej
  - label: Wzory skróconego mnożenia 2. stopnia
    text: 'W rachunkach będziemy korzystać z kwadratu różnicy $(a - b)^2 = a^2 - 2ab + b^2$ oraz z różnicy kwadratów $(a - b)(a + b) = a^2 - b^2$ przy usuwaniu niewymierności z mianownika.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Wróć do wzorów skróconego mnożenia (klasa I)
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Obliczając na dwa sposoby kwadrat długości tej samej cięciwy na okręgu jednostkowym, wyprowadzimy wzór na $\cos(\alpha - \beta)$. Następnie użyjemy parzystości, wzorów redukcyjnych i podstawienia $\beta = \alpha$, aby otrzymać wszystkie pozostałe wzory sumy, różnicy i kąta podwojonego.'
```

## Skąd bierze się wzór na cosinus różnicy i cała rodzina wzorów na sumę i różnicę?

Zamiast podawać gotowe wzory do zapamiętania, zobacz, skąd naprawdę pochodzi pierwszy, najważniejszy z nich: wzór na $\cos(\alpha - \beta)$.

```scene
model: matematyka/wzory-sumy-katow
title: Cięciwa AB obrócona o kąt −β
caption: 'Przeciągnij punkty A i B po okręgu, a suwakiem obróć cięciwę. Długość cięciwy liczona jest ze współrzędnych – przed obrotem i po nim.'
height: 480
params: { tryb: cieciwa }
controls:
  - { id: alfa, label: Kąt α (punkt A), type: slider, min: 0, max: 360, step: 5, value: 110, unit: '°' }
  - { id: beta, label: Kąt β (punkt B), type: slider, min: 0, max: 360, step: 5, value: 40, unit: '°' }
  - { id: obrot, label: Obrót o −β, type: slider, min: 0, max: 1, step: 0.05, value: 0 }
steps:
  - title: Dwa punkty na okręgu
    text: 'Punkt $A$ odpowiada kątowi $\alpha$, punkt $B$ kątowi $\beta$: $A = (\cos\alpha, \sin\alpha)$, $B = (\cos\beta, \sin\beta)$. Fioletowy odcinek to cięciwa $AB$.'
    state: { alfa: 110, beta: 40, obrot: 0 }
  - title: Kąt między ramionami
    text: 'Od ramienia $OB$ do ramienia $OA$ jest dokładnie $\alpha - \beta$ – tutaj $110^\circ - 40^\circ = 70^\circ$.'
    focus: kat-roznicy
    state: { alfa: 110, beta: 40, obrot: 0 }
  - title: Obracamy o −β
    text: 'Cały rysunek obraca się o kąt $\beta$ zgodnie z ruchem wskazówek zegara. Punkt $B$ ląduje w $B'' = (1, 0)$, a $A$ w punkcie $A''$ kąta $\alpha - \beta$.'
    state: { alfa: 110, beta: 40, obrot: 1 }
  - title: Ta sama długość, dwa rachunki
    text: 'Obrót nie rozciąga odcinków, więc $|A''B''| = |AB|$. Ze współrzędnych $A$ i $B$ wychodzi $|AB|^2 = 2 - 2(\cos\alpha\cos\beta + \sin\alpha\sin\beta)$, a z $A''$ i $B'' = (1, 0)$: $|A''B''|^2 = 2 - 2\cos(\alpha - \beta)$.'
    focus: obrocona
    state: { alfa: 110, beta: 40, obrot: 1 }
  - title: Wzór na cosinus różnicy
    text: 'Skoro oba wyrażenia opisują tę samą liczbę, to $\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta$. W ramce obie strony policzone osobno dają ten sam wynik.'
    focus: rachunek
    state: { alfa: 110, beta: 40, obrot: 1 }
  - title: Sprawdź na innych kątach
    text: 'Dla $\alpha = 150^\circ$ i $\beta = 30^\circ$ różnica to $120^\circ$: $\cos 120^\circ = -\frac{1}{2}$. Przeciągnij punkty gdziekolwiek – równość w ramce nie przestaje działać, także gdy $\alpha < \beta$.'
    state: { alfa: 150, beta: 30, obrot: 1 }
parts:
  - id: punkt-a
    name: Punkt A
    text: '$A = (\cos\alpha, \sin\alpha)$.'
  - id: punkt-b
    name: Punkt B
    text: '$B = (\cos\beta, \sin\beta)$.'
  - id: cieciwa
    name: Cięciwa AB
    text: 'Jej kwadrat długości liczymy ze wzoru na odległość punktów.'
  - id: kat-roznicy
    name: Kąt α − β
    text: 'Kąt między ramionami $OB$ i $OA$. Obrót go nie zmienia.'
  - id: obrocona
    name: Cięciwa A′B′
    text: 'Ta sama cięciwa po obrocie o $-\beta$: $B'' = (1, 0)$, $A'' = (\cos(\alpha - \beta), \sin(\alpha - \beta))$.'
  - id: rachunek
    name: Dwie strony wzoru
    text: 'Lewa strona liczona z kąta $\alpha - \beta$, prawa z funkcji kątów $\alpha$ i $\beta$.'
  - id: okrag
    name: Okrąg jednostkowy
    text: 'Promień $1$, więc $\cos^2 + \sin^2 = 1$ dla każdego z punktów – stąd dwójki w obu wzorach.'
```

Zaznaczmy na okręgu jednostkowym (o środku $O = (0, 0)$ i promieniu $1$) dwa punkty odpowiadające dowolnym kątom skierowanym $\alpha$ oraz $\beta$: punkt $A = (\cos\alpha, \sin\alpha)$ oraz punkt $B = (\cos\beta, \sin\beta)$. Kąt skierowany od ramienia $OB$ do ramienia $OA$ ma miarę równą dokładnie $\alpha - \beta$.

Teraz wykonajmy prosty, sztywny obrót całego odcinka (cięciwy) $AB$ wokół początku układu $O$ o kąt $-\beta$ (czyli o kąt $\beta$ zgodnie z ruchem wskazówek zegara):
- punkt $B$ (leżący pod kątem $\beta$) ląduje dokładnie na dodatniej półosi $OX$, w punkcie $B' = (1, 0)$,
- punkt $A$ (leżący pod kątem $\alpha$) przesuwa się na pozycję o kącie $\alpha - \beta$, czyli w punkt $A' = \bigl(\cos(\alpha - \beta),\; \sin(\alpha - \beta)\bigr)$.

Obrót jest izometrią – nie rozciąga ani nie skraca odcinków. Dlatego kwadrat długości starej cięciwy $AB$ musi być dokładnie równy kwadratowi długości obróconej cięciwy $A'B'$. Policzmy obie strony krok po kroku!

```derivation
title: Wyprowadzenie wzoru na cosinus różnicy kątów cos(α − β)
intro: 'Przyrównujemy kwadraty długości przystających cięciw $\lvert AB \rvert^2$ oraz $\lvert A''B'' \rvert^2$ dla punktów $A = (\cos\alpha, \sin\alpha)$, $B = (\cos\beta, \sin\beta)$ oraz $A'' = \bigl(\cos(\alpha - \beta),\; \sin(\alpha - \beta)\bigr)$, $B'' = (1, 0)$.'
steps:
  - label: Krok 1 – Kwadrat długości cięciwy AB
    eq: '\lvert AB \rvert^2 = (\cos\alpha - \cos\beta)^2 + (\sin\alpha - \sin\beta)^2'
    op: 'Rozpisujemy oba kwadraty różnicy ze wzoru $(a - b)^2 = a^2 - 2ab + b^2$'
    why: 'Rozbicie nawiasów ujawni pary $\cos^2\alpha + \sin^2\alpha$ oraz $\cos^2\beta + \sin^2\beta$, które uproszczą się do jedynki.'
  - label: Krok 2 – Rozwinięcie kwadratów dla cięciwy AB
    eq: '\lvert AB \rvert^2 = \cos^2\alpha - 2\cos\alpha\cos\beta + \cos^2\beta + \sin^2\alpha - 2\sin\alpha\sin\beta + \sin^2\beta'
    op: 'Grupujemy jedynki trygonometryczne $\cos^2\alpha + \sin^2\alpha = 1$ oraz $\cos^2\beta + \sin^2\beta = 1$'
    why: 'Suma dwóch jedynek daje $2$, a przed iloczyny mieszane możemy wyłączyć czynnik $-2$.'
  - label: Krok 3 – Uproszczony kwadrat długości cięciwy AB
    eq: '\lvert AB \rvert^2 = 2 - 2(\cos\alpha\cos\beta + \sin\alpha\sin\beta)'
    op: 'Analogicznie zapisujemy kwadrat długości obróconej cięciwy $A''B''$'
    why: 'Punkt $B''$ ma bardzo proste współrzędne $(1, 0)$, dzięki czemu druga forma kwadratu odległości zawiera bezpośrednio szukany czynnik $\cos(\alpha - \beta)$.'
  - label: Krok 4 – Kwadrat długości obróconej cięciwy A'B'
    eq: '\lvert A''B'' \rvert^2 = \bigl(\cos(\alpha - \beta) - 1\bigr)^2 + \bigl(\sin(\alpha - \beta) - 0\bigr)^2'
    op: 'Rozpisujemy kwadrat różnicy ze wzoru $(a - 1)^2 = a^2 - 2a + 1$ oraz opuszczamy odejmowanie zera'
    why: 'Rozbicie nawiasu ujawni jedynkę trygonometryczną $\cos^2(\alpha - \beta) + \sin^2(\alpha - \beta) = 1$.'
  - label: Krok 5 – Rozwinięcie kwadratu dla cięciwy A'B'
    eq: '\lvert A''B'' \rvert^2 = \cos^2(\alpha - \beta) - 2\cos(\alpha - \beta) + 1 + \sin^2(\alpha - \beta)'
    op: 'Stosujemy jedynkę trygonometryczną $\cos^2(\alpha - \beta) + \sin^2(\alpha - \beta) = 1$ i dodajemy $1 + 1$'
    why: 'Otrzymujemy $1 + 1 - 2\cos(\alpha - \beta)$, czyli $2 - 2\cos(\alpha - \beta)$.'
  - label: Krok 6 – Uproszczony kwadrat długości cięciwy A'B'
    eq: '\lvert A''B'' \rvert^2 = 2 - 2\cos(\alpha - \beta)'
    op: 'Przyrównujemy oba wyrażenia, korzystając z równości $\lvert A''B'' \rvert^2 = \lvert AB \rvert^2$'
    why: 'Obrót zachowuje długości odcinków, więc oba wzory opisują tę samą liczbę.'
  - label: Krok 7 – Porównanie obu stron
    eq: '2 - 2\cos(\alpha - \beta) = 2 - 2(\cos\alpha\cos\beta + \sin\alpha\sin\beta)'
    op: 'Odejmujemy $2$ od obu stron równania'
    why: 'Po obu stronach zostaje iloczyn liczby $-2$ i szukanego wyrażenia.'
  - label: Krok 8 – Redukcja wyrazu wolnego
    eq: '-2\cos(\alpha - \beta) = -2(\cos\alpha\cos\beta + \sin\alpha\sin\beta)'
    op: 'Dzielimy obie strony równania przez $-2$'
    why: 'Izolujemy po lewej stronie sam cosinus różnicy kątów.'
  - label: Krok 9 – Gotowy wzór na cosinus różnicy
    eq: '\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta'
result: 'Dla dowolnych dwóch kątów rzeczywistych $\alpha, \beta \in \mathbb{R}$ zachodzi tożsamość $\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta$.'
```

Teraz uruchommy **efekt domina**, aby wyprowadzić trzy pozostałe wzory dla sinusa i cosinusa bez żadnego nowego rysunku:

1. **Cosinus sumy $\cos(\alpha + \beta)$:** zapisujemy sumę jako różnicę $\alpha - (-\beta)$ i podstawiamy $-\beta$ w miejsce $\beta$ do wyprowadzonego przed chwilą wzoru. Ponieważ cosinus jest parzysty ($\cos(-\beta) = \cos\beta$), a sinus nieparzysty ($\sin(-\beta) = -\sin\beta$), znak plus w środku zamienia się na minus: $\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta$.
2. **Sinus sumy $\sin(\alpha + \beta)$:** korzystamy ze wzoru redukcyjnego $\sin x = \cos\left(\frac{\pi}{2} - x\right)$ dla $x = \alpha + \beta$, co daje $\cos\left(\frac{\pi}{2} - (\alpha + \beta)\right)$, a po zmianie grupowania $\cos\left(\left(\frac{\pi}{2} - \alpha\right) - \beta\right)$. Zastosowanie wzoru na cosinus różnicy daje $\cos\left(\frac{\pi}{2} - \alpha\right)\cos\beta + \sin\left(\frac{\pi}{2} - \alpha\right)\sin\beta$. Ponieważ ze wzorów redukcyjnych $\cos\left(\frac{\pi}{2} - \alpha\right) = \sin\alpha$ oraz $\sin\left(\frac{\pi}{2} - \alpha\right) = \cos\alpha$, otrzymujemy $\sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta$.
3. **Sinus różnicy $\sin(\alpha - \beta)$:** wstawiamy $-\beta$ w miejsce $\beta$ do wzoru na sinus sumy i znowu korzystamy z parzystości cosinusa oraz nieparzystości sinusa, dostając $\sin(\alpha - \beta) = \sin\alpha\cos\beta - \cos\alpha\sin\beta$.

```callout
kind: definicja
title: Wzory na sinus i cosinus sumy oraz różnicy kątów
text: |
  Dla dowolnych kątów $\alpha, \beta \in \mathbb{R}$ zachodzą cztery tożsamości:

  $$
  \sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta
  $$

  $$
  \sin(\alpha - \beta) = \sin\alpha\cos\beta - \cos\alpha\sin\beta
  $$

  $$
  \cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta
  $$

  $$
  \cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta
  $$

  **Zasada szybkiego zapamiętywania struktury:**
  - **Sinus** miesza funkcje ($\sin\cos$ oraz $\cos\sin$) i **zachowuje znak** ze środka nawiasu ($+$ zostaje $+$, $-$ zostaje $-$).
  - **Cosinus** grupuje jednakowe funkcje ($\cos\cos$ oraz $\sin\sin$) i **odwraca znak** ze środka nawiasu ($+$ zmienia się na $-$, $-$ zmienia się na $+$).
```

Wróćmy teraz do pytania z początku lekcji i obliczmy wreszcie dokładną wartość $\sin 75^\circ$.

```derivation
title: Przykład 1 – Dokładna wartość sin 75° bez kalkulatora
intro: 'Zapisujemy kąt $75^\circ$ jako sumę znanych kątów $45^\circ + 30^\circ$ i stosujemy wzór na sinus sumy.'
steps:
  - label: Krok 1 – Rozbicie kąta 75° na sumę kątów tablicowych
    eq: '\sin 75^\circ = \sin(45^\circ + 30^\circ)'
    op: 'Rozwijamy prawą stronę ze wzoru $\sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta$'
    why: 'Dla kątów $45^\circ$ oraz $30^\circ$ znamy dokładne wartości zarówno sinusa, jak i cosinusa.'
  - label: Krok 2 – Zastosowanie wzoru na sinus sumy
    eq: '\sin 75^\circ = \sin 45^\circ \cdot \cos 30^\circ + \cos 45^\circ \cdot \sin 30^\circ'
    op: 'Podstawiamy dokładne wartości: $\sin 45^\circ = \frac{\sqrt{2}}{2}$, $\cos 30^\circ = \frac{\sqrt{3}}{2}$, $\cos 45^\circ = \frac{\sqrt{2}}{2}$, $\sin 30^\circ = \frac{1}{2}$'
    why: 'Zastępujemy funkcje trygonometryczne ich dokładnymi postaciami z pierwiastkami.'
  - label: Krok 3 – Podstawienie wartości liczbowych
    eq: '\sin 75^\circ = \frac{\sqrt{2}}{2} \cdot \frac{\sqrt{3}}{2} + \frac{\sqrt{2}}{2} \cdot \frac{1}{2}'
    op: 'Mnożymy ułamki w obu składnikach (korzystając z własności $\sqrt{2} \cdot \sqrt{3} = \sqrt{6}$)'
    why: 'Oba iloczyny dostają wspólny mianownik $4$.'
  - label: Krok 4 – Dodanie ułamków o wspólnym mianowniku
    eq: '\sin 75^\circ = \frac{\sqrt{6}}{4} + \frac{\sqrt{2}}{4}'
    op: 'Zapisujemy sumę na jednej kresce ułamkowej'
    why: 'Otrzymujemy zwięzłą, dokładną wartość. Dla kontroli: $\frac{2{,}449 + 1{,}414}{4} \approx 0{,}966$, co świetnie pasuje do kąta bliskiego $90^\circ$!'
  - label: Krok 5 – Wynik końcowy
    eq: '\sin 75^\circ = \frac{\sqrt{6} + \sqrt{2}}{4}'
result: 'Dokładna wartość sinusa kąta $75^\circ$ wynosi $\sin 75^\circ = \frac{\sqrt{6} + \sqrt{2}}{4}$ (i jednocześnie tyle samo wynosi $\cos 15^\circ$, ponieważ $75^\circ + 15^\circ = 90^\circ$).'
```

## Tangens sumy i różnicy kątów – oraz warunek dziedziny

Często w zadaniach znamy wyłącznie wartości $\operatorname{tg}\alpha$ i $\operatorname{tg}\beta$, a musimy wyznaczyć $\operatorname{tg}(\alpha + \beta)$ lub $\operatorname{tg}(\alpha - \beta)$ bez żmudnego obliczania sinusa i cosinusa każdego kąta z osobna. Wzór na tangens sumy wynika bezpośrednio z podzielenia wzoru na sinus sumy przez wzór na cosinus sumy – kluczowy pomysł polega na podzieleniu licznika i mianownika przez $\cos\alpha\cos\beta$.

```derivation
title: Wyprowadzenie wzoru na tangens sumy kątów tg(α + β)
intro: 'Zakładamy, że istnieją $\operatorname{tg}\alpha$, $\operatorname{tg}\beta$ oraz $\operatorname{tg}(\alpha + \beta)$, czyli $\cos\alpha \neq 0$, $\cos\beta \neq 0$ oraz $\cos(\alpha + \beta) \neq 0$.'
steps:
  - label: Krok 1 – Zapisanie tangensa jako ilorazu sinusa i cosinusa sumy
    eq: '\operatorname{tg}(\alpha + \beta) = \frac{\sin(\alpha + \beta)}{\cos(\alpha + \beta)}'
    op: 'Rozpisujemy licznik i mianownik za pomocą wzorów na sinus i cosinus sumy'
    why: 'Sprowadzamy wyrażenie do kombinacji funkcji pojedynczych kątów $\alpha$ i $\beta$.'
  - label: Krok 2 – Rozwinięcie licznika i mianownika
    eq: '\operatorname{tg}(\alpha + \beta) = \frac{\sin\alpha\cos\beta + \cos\alpha\sin\beta}{\cos\alpha\cos\beta - \sin\alpha\sin\beta}'
    op: 'Dzielimy każdy składnik licznika i mianownika przez iloczyn $\cos\alpha\cos\beta$'
    why: 'Z założenia $\cos\alpha \neq 0$ i $\cos\beta \neq 0$, więc dzielenie jest uprawnione. Ten zabieg zamieni pierwszy składnik mianownika w liczbę $1$, a wszystkie pozostałe ułamki w tangensy!'
  - label: Krok 3 – Podzielenie licznika i mianownika przez cos α cos β
    eq: '\operatorname{tg}(\alpha + \beta) = \frac{\frac{\sin\alpha\cos\beta}{\cos\alpha\cos\beta} + \frac{\cos\alpha\sin\beta}{\cos\alpha\cos\beta}}{\frac{\cos\alpha\cos\beta}{\cos\alpha\cos\beta} - \frac{\sin\alpha\sin\beta}{\cos\alpha\cos\beta}}'
    op: 'Skracamy powtarzające się cosinusy i zastępujemy ilorazy $\frac{\sin\alpha}{\cos\alpha}$ oraz $\frac{\sin\beta}{\cos\beta}$ tangensami'
    why: 'Zyskujemy wzór zależny wyłącznie od $\operatorname{tg}\alpha$ oraz $\operatorname{tg}\beta$.'
  - label: Krok 4 – Gotowy wzór na tangens sumy
    eq: '\operatorname{tg}(\alpha + \beta) = \frac{\operatorname{tg}\alpha + \operatorname{tg}\beta}{1 - \operatorname{tg}\alpha\operatorname{tg}\beta}'
result: 'Przy zachowaniu założeń dziedziny zachodzi równość $\operatorname{tg}(\alpha + \beta) = \frac{\operatorname{tg}\alpha + \operatorname{tg}\beta}{1 - \operatorname{tg}\alpha\operatorname{tg}\beta}$. Zastępując $\beta$ kątem $-\beta$ i korzystając z nieparzystości tangensa, dostajemy bezpośrednio wzór na różnicę.'
```

```recap
title: Dziedzina wyrażeń wymiernych we wzorach na tangens sumy i różnicy
prompt: Wzory na tangens sumy i różnicy są ułamkami, więc wymagają kontroli mianownika.
tabs:
  - label: Dziedzina wyrażenia wymiernego
    text: 'W każdym wyrażeniu wymiernym mianownik musi być różny od zera. Wartości zerujące mianownik wykluczamy z dziedziny na samym początku rachunku.'
    link: /lekcja/pp2027-lo-2-matematyka-podstawowy/rownania-wymierne-i-dziedzina
    linkLabel: Wróć do dziedziny wyrażeń wymiernych (klasa II)
  - label: Jak to się łączy z wzorem na tg(α ± β)?
    text: 'Warunek istnienia wszystkich tangensów we wzorze na $\operatorname{tg}(\alpha + \beta)$ brzmi: $\alpha \neq \frac{\pi}{2} + k\pi$, $\beta \neq \frac{\pi}{2} + m\pi$ oraz $\alpha + \beta \neq \frac{\pi}{2} + n\pi$ (dla $k, m, n \in \mathbb{Z}$). Ostatni z tych warunków odpowiada dokładnie niezerowaniu się mianownika: $1 - \operatorname{tg}\alpha\operatorname{tg}\beta \neq 0$. Na przykład dla $\alpha = 30^\circ$ i $\beta = 60^\circ$ iloczyn $\operatorname{tg} 30^\circ \cdot \operatorname{tg} 60^\circ$ daje $\frac{\sqrt{3}}{3} \cdot \sqrt{3}$, czyli dokładnie $1$, więc mianownik wynosi $0$ – i rzeczywiście $\operatorname{tg} 90^\circ$ nie istnieje!'
```

```callout
kind: definicja
title: Wzory na tangens sumy i różnicy kątów
text: |
  Dla kątów $\alpha$ i $\beta$, dla których istnieją wszystkie występujące tangensy (czyli $\cos\alpha \neq 0$, $\cos\beta \neq 0$ oraz odpowiednio $\cos(\alpha + \beta) \neq 0$ lub $\cos(\alpha - \beta) \neq 0$, co jest równoważne niezerowaniu się mianownika), zachodzą równości:

  $$
  \operatorname{tg}(\alpha + \beta) = \frac{\operatorname{tg}\alpha + \operatorname{tg}\beta}{1 - \operatorname{tg}\alpha\operatorname{tg}\beta}
  $$

  $$
  \operatorname{tg}(\alpha - \beta) = \frac{\operatorname{tg}\alpha - \operatorname{tg}\beta}{1 + \operatorname{tg}\alpha\operatorname{tg}\beta}
  $$

  Zwróć uwagę na układ znaków: **w liczniku** znak jest taki sam jak w nawiasie, a **w mianowniku** zawsze przeciwny.
```

## Funkcje kąta podwojonego – trzy twarze cosinusa 2α

Kiedy w trzech wzorach na funkcje sumy kątów $\alpha + \beta$ wstawimy $\beta = \alpha$, kąt $\alpha + \alpha$ staje się kątem podwojonym $2\alpha$. Nie powstają żadne nowe tajemnice – to po prostu szczególny przypadek znanych już zależności:

- Wstawiając $\beta = \alpha$ do wzoru na sinus sumy, dostajemy $\sin\alpha\cos\alpha + \cos\alpha\sin\alpha$, czyli $\sin 2\alpha = 2\sin\alpha\cos\alpha$.
- Wstawiając $\beta = \alpha$ do wzoru na cosinus sumy, dostajemy $\cos\alpha\cos\alpha - \sin\alpha\sin\alpha$, czyli $\cos 2\alpha = \cos^2\alpha - \sin^2\alpha$.
- Wstawiając $\beta = \alpha$ do wzoru na tangens sumy, dostajemy $\operatorname{tg} 2\alpha = \frac{2\operatorname{tg}\alpha}{1 - \operatorname{tg}^2\alpha}$ (pod warunkiem, że $\alpha \neq \frac{\pi}{2} + k\pi$ oraz $2\alpha \neq \frac{\pi}{2} + m\pi$, czyli $\alpha \neq \frac{\pi}{4} + \frac{m\pi}{2}$ dla $k, m \in \mathbb{Z}$).

W przypadku $\cos 2\alpha$ pojawia się niezwykle pożyteczna sztuczka algebraiczna. Czasem w zadaniu znasz **wyłącznie** $\cos\alpha$ (i nie chcesz tracić czasu na obliczanie $\sin\alpha$), a innym razem znasz **wyłącznie** $\sin\alpha$. Wykorzystując jedynkę trygonometryczną $\sin^2\alpha + \cos^2\alpha = 1$:
- podstawiając $\sin^2\alpha = 1 - \cos^2\alpha$ do wzoru $\cos^2\alpha - \sin^2\alpha$, otrzymujemy $\cos^2\alpha - (1 - \cos^2\alpha) = 2\cos^2\alpha - 1$,
- podstawiając $\cos^2\alpha = 1 - \sin^2\alpha$ do wzoru $\cos^2\alpha - \sin^2\alpha$, otrzymujemy $(1 - \sin^2\alpha) - \sin^2\alpha = 1 - 2\sin^2\alpha$.

```callout
kind: zapamietaj
title: Wzory na funkcje kąta podwojonego (w tym 3 postacie cos 2α)
text: |
  Dla każdego kąta rzeczywistego $\alpha$ zachodzą tożsamości:

  $$
  \sin 2\alpha = 2\sin\alpha\cos\alpha
  $$

  $$
  \cos 2\alpha = \cos^2\alpha - \sin^2\alpha
  $$

  $$
  \cos 2\alpha = 2\cos^2\alpha - 1
  $$

  $$
  \cos 2\alpha = 1 - 2\sin^2\alpha
  $$

  Natomiast dla każdego $\alpha$, dla którego istnieją $\operatorname{tg}\alpha$ oraz $\operatorname{tg} 2\alpha$ (czyli $\alpha \neq \frac{\pi}{2} + k\pi$ oraz $\alpha \neq \frac{\pi}{4} + \frac{m\pi}{2}$ dla $k, m \in \mathbb{Z}$):

  $$
  \operatorname{tg} 2\alpha = \frac{2\operatorname{tg}\alpha}{1 - \operatorname{tg}^2\alpha}
  $$
```

```callout
kind: wskazowka
title: Czytaj wzory w dwie strony – sztuka zwijania wyrażeń!
text: 'Na maturze rozszerzonej wzory na sumę, różnicę i kąt podwojony równie często stosuje się **od prawej strony do lewej**. Gdy zobaczysz iloczyn $2\sin 15^\circ\cos 15^\circ$, od razu zwiń ten iloczyn do $\sin(2 \cdot 15^\circ)$, czyli $\sin 30^\circ = \frac{1}{2}$. Gdy widzisz $\cos^2\frac{\pi}{8} - \sin^2\frac{\pi}{8}$, rozpoznajesz $\cos\frac{\pi}{4} = \frac{\sqrt{2}}{2}$. A wyrażenie $1 - 2\sin^2 75^\circ$ zwija się jednym ruchem do $\cos 150^\circ = -\frac{\sqrt{3}}{2}$!'
```

Prześledź pełne zadanie rozszerzone, w którym z jednej informacji o kącie w III ćwiartce wyznaczamy wszystkie trzy funkcje kąta podwojonego i sprawdzamy, jak wybór odpowiedniej postaci $\cos 2\alpha$ oszczędza rachunki.

```derivation
title: Przykład 2 – Wyznaczanie sin 2α, cos 2α oraz tg 2α w III ćwiartce
intro: 'Wiadomo, że $\sin\alpha = -\frac{3}{5}$ oraz $\alpha \in \left(\pi,\; \frac{3\pi}{2}\right)$. Oblicz $\sin 2\alpha$, $\cos 2\alpha$ oraz $\operatorname{tg} 2\alpha$.'
steps:
  - label: Krok 1 – Wybór postaci cos 2α zależnej tylko od sin α
    text: 'Zauważ, że do wyznaczenia $\cos 2\alpha$ nie musimy nawet znać ćwiartki kąta $\alpha$ – wystarczy postać zależna wyłącznie od sinusa:'
    eq: '\cos 2\alpha = 1 - 2\sin^2\alpha'
    op: 'Podstawiamy $\sin\alpha = -\frac{3}{5}$ i podnosimy ułamek do kwadratu'
    why: 'Kwadrat liczby $-\frac{3}{5}$ wynosi $\frac{9}{25}$.'
  - label: Krok 2 – Podstawienie wartości sin α
    eq: '\cos 2\alpha = 1 - 2 \cdot \frac{9}{25}'
    op: 'Wykonujemy mnożenie $2 \cdot \frac{9}{25} = \frac{18}{25}$'
    why: 'Otrzymujemy różnicę liczby $1$ i ułamka $\frac{18}{25}$.'
  - label: Krok 3 – Wykonanie mnożenia
    eq: '\cos 2\alpha = 1 - \frac{18}{25}'
    op: 'Zapisujemy jedynkę jako $\frac{25}{25}$ i wykonujemy odejmowanie'
    why: 'Otrzymujemy dokładną wartość $\cos 2\alpha = \frac{7}{25}$.'
  - label: Krok 4 – Wynik dla cos 2α
    eq: '\cos 2\alpha = \frac{7}{25}'
    op: 'Aby obliczyć $\sin 2\alpha = 2\sin\alpha\cos\alpha$, wyznaczamy najpierw $\cos\alpha$ z jedynki trygonometrycznej'
    why: 'Znamy $\sin\alpha = -\frac{3}{5}$, więc $\cos^2\alpha = 1 - \sin^2\alpha$.'
  - label: Krok 5 – Wyznaczenie kwadratu cosinusa kąta α
    eq: '\cos^2\alpha = 1 - \frac{9}{25}'
    op: 'Zapisujemy jedynkę jako $\frac{25}{25}$ i obliczamy różnicę'
    why: 'Wyznaczamy dokładną wartość $\cos^2\alpha$ przed wyciągnięciem pierwiastka.'
  - label: Krok 6 – Uproszczona wartość cos²α
    eq: '\cos^2\alpha = \frac{16}{25}'
    op: 'Wyciągamy pierwiastek kwadratowy i wybieramy znak ujemny'
    why: 'Równanie $t^2 = \frac{16}{25}$ ma dwa rozwiązania: $\frac{4}{5}$ oraz $-\frac{4}{5}$. Ponieważ kąt $\alpha$ leży w III ćwiartce ($\pi < \alpha < \frac{3\pi}{2}$), w której pierwsza współrzędna $x$ jest ujemna ($\cos\alpha < 0$), odrzucamy wartość dodatnią.'
  - label: Krok 7 – Wartość cos α w III ćwiartce
    eq: '\cos\alpha = -\frac{4}{5}'
    op: 'Podstawiamy $\sin\alpha = -\frac{3}{5}$ oraz $\cos\alpha = -\frac{4}{5}$ do wzoru $\sin 2\alpha = 2\sin\alpha\cos\alpha$'
    why: 'Iloczyn dwóch liczb ujemnych da wynik dodatni.'
  - label: Krok 8 – Obliczenie sin 2α
    eq: '\sin 2\alpha = 2 \cdot \left(-\frac{3}{5}\right) \cdot \left(-\frac{4}{5}\right)'
    op: 'Mnożymy liczniki ($2 \cdot 3 \cdot 4 = 24$) oraz mianowniki ($5 \cdot 5 = 25$)'
    why: 'Otrzymujemy $\sin 2\alpha = \frac{24}{25}$. Dla kontroli sprawdzamy jedynkę trygonometryczną dla kąta $2\alpha$: suma $\left(\frac{24}{25}\right)^2 + \left(\frac{7}{25}\right)^2$ daje $\frac{576 + 49}{625}$, czyli dokładnie $1$.'
  - label: Krok 9 – Wynik dla sin 2α
    eq: '\sin 2\alpha = \frac{24}{25}'
    op: 'Obliczamy $\operatorname{tg} 2\alpha$ jako iloraz $\frac{\sin 2\alpha}{\cos 2\alpha}$'
    why: 'Ponieważ $\cos 2\alpha = \frac{7}{25} \neq 0$, funkcja $\operatorname{tg} 2\alpha$ istnieje i jej wyznaczenie z ilorazu jest krótsze niż użycie wzoru z $\operatorname{tg}\alpha$.'
  - label: Krok 10 – Podstawienie do wzoru na tangens
    eq: '\operatorname{tg} 2\alpha = \frac{\frac{24}{25}}{\frac{7}{25}}'
    op: 'Zamieniamy dzielenie przez $\frac{7}{25}$ na mnożenie przez odwrotność $\frac{25}{7}$'
    why: 'Wspólne czynniki $25$ skrócą się w liczniku i mianowniku.'
  - label: Krok 11 – Mnożenie przez odwrotność
    eq: '\operatorname{tg} 2\alpha = \frac{24}{25} \cdot \frac{25}{7}'
    op: 'Skracamy liczbę $25$'
    why: 'Otrzymujemy nieskracalny ułamek dodatni.'
  - label: Krok 12 – Wynik dla tg 2α
    eq: '\operatorname{tg} 2\alpha = \frac{24}{7}'
result: 'Otrzymujemy $\sin 2\alpha = \frac{24}{25}$, $\cos 2\alpha = \frac{7}{25}$ oraz $\operatorname{tg} 2\alpha = \frac{24}{7}$.'
```

## Zadania do samodzielnego rozwiązania

Rozwiąż poniższe zadania samodzielnie, zanim odsłonisz rozwiązania krok po kroku.

```reveal
title: Zadanie 1 – Dokładna wartość tg 15° bez kalkulatora
prompt: 'Oblicz dokładną wartość $\operatorname{tg} 15^\circ$, przedstawiając kąt $15^\circ$ jako różnicę $45^\circ - 30^\circ$, a wynik zapisz bez niewymierności w mianowniku.'
hint: 'Zastosuj wzór $\operatorname{tg}(\alpha - \beta) = \frac{\operatorname{tg}\alpha - \operatorname{tg}\beta}{1 + \operatorname{tg}\alpha\operatorname{tg}\beta}$. Po uproszczeniu piętrowego ułamka pomnóż licznik i mianownik przez wyrażenie sprzężone $3 - \sqrt{3}$.'
steps:
  - label: Krok 1 – Zastosowanie wzoru na tangens różnicy
    eq: '\operatorname{tg} 15^\circ = \frac{\operatorname{tg} 45^\circ - \operatorname{tg} 30^\circ}{1 + \operatorname{tg} 45^\circ \cdot \operatorname{tg} 30^\circ}'
    op: 'Podstawiamy dokładne wartości $\operatorname{tg} 45^\circ = 1$ oraz $\operatorname{tg} 30^\circ = \frac{\sqrt{3}}{3}$'
    why: 'Przechodzimy od zapisu trygonometrycznego do konkretnego wyrażenia arytmetycznego.'
  - label: Krok 2 – Podstawienie wartości liczbowych
    eq: '\operatorname{tg} 15^\circ = \frac{1 - \frac{\sqrt{3}}{3}}{1 + 1 \cdot \frac{\sqrt{3}}{3}}'
    op: 'Mnożymy licznik i mianownik głównego ułamka przez $3$'
    why: 'Pozbywamy się ułamków piętrowych jednym ruchem.'
  - label: Krok 3 – Uproszczenie ułamka piętrowego
    eq: '\operatorname{tg} 15^\circ = \frac{3 - \sqrt{3}}{3 + \sqrt{3}}'
    op: 'Usuwamy niewymierność z mianownika, mnożąc licznik i mianownik przez $3 - \sqrt{3}$'
    why: 'W mianowniku zadziała wzór skróconego mnożenia $(a + b)(a - b) = a^2 - b^2$, który usunie pierwiastek.'
  - label: Krok 4 – Rozszerzenie ułamka przez wyrażenie sprzężone
    eq: '\operatorname{tg} 15^\circ = \frac{(3 - \sqrt{3})^2}{(3 + \sqrt{3})(3 - \sqrt{3})}'
    op: 'Rozpisujemy kwadrat różnicy w liczniku i różnicę kwadratów w mianowniku'
    why: 'Stosujemy wzory $(a - b)^2 = a^2 - 2ab + b^2$ w liczniku oraz $(a + b)(a - b) = a^2 - b^2$ w mianowniku.'
  - label: Krok 5 – Rozwinięcie licznika i mianownika
    eq: '\operatorname{tg} 15^\circ = \frac{9 - 6\sqrt{3} + 3}{9 - 3}'
    op: 'Dodajemy $9 + 3 = 12$ w liczniku oraz obliczamy $9 - 3 = 6$ w mianowniku'
    why: 'Sprowadzamy oba człony ułamka do prostszej postaci przed skróceniem.'
  - label: Krok 6 – Postać przed skróceniem
    eq: '\operatorname{tg} 15^\circ = \frac{12 - 6\sqrt{3}}{6}'
    op: 'Dzielimy oba składniki licznika przez $6$'
    why: 'Zarówno $12$, jak i $6$ dzielą się bez reszty przez $6$, dzięki czemu mianownik znika całkowicie.'
  - label: Krok 7 – Wynik końcowy
    eq: '\operatorname{tg} 15^\circ = 2 - \sqrt{3}'
result: 'Dokładna wartość wynosi $\operatorname{tg} 15^\circ = 2 - \sqrt{3}$ (w przybliżeniu $0{,}268$).'
```

```reveal
title: Zadanie 2 – Funkcje sumy i różnicy dwóch kątów ostrych
prompt: 'Kąty $\alpha$ oraz $\beta$ są kątami ostrymi, przy czym $\sin\alpha = \frac{4}{5}$ oraz $\cos\beta = \frac{5}{13}$. Oblicz dokładne wartości liczb $\sin(\alpha + \beta)$ oraz $\cos(\alpha - \beta)$.'
hint: 'Skoro oba kąty są ostre (I ćwiartka), wszystkie ich funkcje trygonometryczne są dodatnie. Wyznacz brakujące wartości $\cos\alpha$ i $\sin\beta$ z jedynki trygonometrycznej, a następnie podstaw wszystkie cztery ułamki do odpowiednich wzorów.'
steps:
  - label: Krok 1 – Wyznaczenie cos α z jedynki trygonometrycznej
    text: 'Kąt $\alpha$ jest ostry ($\cos\alpha > 0$), więc z równości $\cos^2\alpha = 1 - \sin^2\alpha$ otrzymujemy:'
    eq: '\cos\alpha = \sqrt{1 - \left(\frac{4}{5}\right)^2}'
    op: 'Obliczamy wartość pod pierwiastkiem: $1 - \frac{16}{25} = \frac{9}{25}$ i wyciągamy dodatni pierwiastek'
    why: 'W I ćwiartce cosinus jest ściśle dodatni, więc otrzymujemy $\cos\alpha = \frac{3}{5}$.'
  - label: Krok 2 – Wartość cos α
    eq: '\cos\alpha = \frac{3}{5}'
    op: 'Analogicznie wyznaczamy $\sin\beta$ dla kąta ostrego $\beta$ ($\sin\beta > 0$) z równości $\sin^2\beta = 1 - \cos^2\beta$'
    why: 'Potrzebujemy wszystkich czterech wartości ($\sin\alpha$, $\cos\alpha$, $\sin\beta$, $\cos\beta$) przed podstawieniem do wzorów.'
  - label: Krok 3 – Wyznaczenie sin β z jedynki trygonometrycznej
    eq: '\sin\beta = \sqrt{1 - \left(\frac{5}{13}\right)^2}'
    op: 'Obliczamy różnicę pod pierwiastkiem ($1 - \frac{25}{169} = \frac{144}{169}$) i wyciągamy dodatni pierwiastek'
    why: 'Kąt $\beta$ jest ostry, więc $\sin\beta > 0$ i otrzymujemy $\frac{12}{13}$.'
  - label: Krok 4 – Wartość sin β
    eq: '\sin\beta = \frac{12}{13}'
    op: 'Podstawiamy wszystkie cztery wartości do wzoru na sinus sumy $\sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta$'
    why: 'Mamy komplet czterech dokładnych ułamków potrzebnych do obu wzorów.'
  - label: Krok 5 – Podstawienie do wzoru na sin(α + β)
    eq: '\sin(\alpha + \beta) = \frac{4}{5} \cdot \frac{5}{13} + \frac{3}{5} \cdot \frac{12}{13}'
    op: 'Mnożymy ułamki w obu składnikach bez skracania piątki, aby zachować wspólny mianownik $65$'
    why: 'Zachowanie wspólnego mianownika $65$ pozwala od razu dodać liczniki.'
  - label: Krok 6 – Ułamki o wspólnym mianowniku dla sin(α + β)
    eq: '\sin(\alpha + \beta) = \frac{20}{65} + \frac{36}{65}'
    op: 'Dodajemy liczniki $20 + 36 = 56$'
    why: 'Otrzymujemy nieskracalny ułamek $\frac{56}{65}$.'
  - label: Krok 7 – Wynik dla sin(α + β)
    eq: '\sin(\alpha + \beta) = \frac{56}{65}'
    op: 'Przechodzimy do wzoru na cosinus różnicy $\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta$'
    why: 'Pamiętamy, że przy cosinusie różnicy w środku stoi znak plus.'
  - label: Krok 8 – Podstawienie do wzoru na cos(α − β)
    eq: '\cos(\alpha - \beta) = \frac{3}{5} \cdot \frac{5}{13} + \frac{4}{5} \cdot \frac{12}{13}'
    op: 'Mnożymy ułamki w obu składnikach do wspólnego mianownika $65$'
    why: 'Otrzymujemy dwa ułamki o mianowniku $65$: $\frac{15}{65}$ oraz $\frac{48}{65}$.'
  - label: Krok 9 – Ułamki o wspólnym mianowniku dla cos(α − β)
    eq: '\cos(\alpha - \beta) = \frac{15}{65} + \frac{48}{65}'
    op: 'Dodajemy liczniki $15 + 48 = 63$'
    why: 'Suma $15 + 48$ wynosi $63$, co daje ułamek nieskracalny.'
  - label: Krok 10 – Wynik dla cos(α − β)
    eq: '\cos(\alpha - \beta) = \frac{63}{65}'
result: 'Otrzymujemy $\sin(\alpha + \beta) = \frac{56}{65}$ oraz $\cos(\alpha - \beta) = \frac{63}{65}$.'
```

```reveal
title: Zadanie 3 – Dowód tożsamości z kątem podwojonym i obliczenie tg(π/8)
prompt: '(a) Wykaż, że dla każdego kąta $\alpha \neq \frac{\pi}{2} + k\pi$ ($k \in \mathbb{Z}$) zachodzi tożsamość $\frac{\sin 2\alpha}{1 + \cos 2\alpha} = \operatorname{tg}\alpha$. (b) Wykorzystaj udowodnioną tożsamość do wyznaczenia dokładnej wartości $\operatorname{tg}\frac{\pi}{8}$.'
hint: 'W podpunkcie (a) zastanów się, którą z trzech postaci $\cos 2\alpha$ wybrać w mianowniku $1 + \cos 2\alpha$, aby jedynka się skróciła! W podpunkcie (b) podstaw $\alpha = \frac{\pi}{8}$, dzięki czemu $2\alpha = \frac{\pi}{4}$.'
steps:
  - label: 'Podpunkt (a) – Dobór właściwych wzorów kąta podwojonego'
    text: 'Zaczynamy od lewej strony tożsamości. W liczniku używamy $\sin 2\alpha = 2\sin\alpha\cos\alpha$, a w mianowniku wybieramy postać $\cos 2\alpha = 2\cos^2\alpha - 1$:'
    eq: 'L = \frac{2\sin\alpha\cos\alpha}{1 + (2\cos^2\alpha - 1)}'
    op: 'Redukujemy liczby $1$ oraz $-1$ w mianowniku'
    why: 'Właśnie dlatego wybraliśmy postać $2\cos^2\alpha - 1$ spośród trzech postaci cosinusa kąta podwojonego – mianownik zamienia się w pojedynczy jednomian $2\cos^2\alpha$.'
  - label: 'Podpunkt (a) – Uproszczenie mianownika'
    eq: 'L = \frac{2\sin\alpha\cos\alpha}{2\cos^2\alpha}'
    op: 'Skracamy czynnik $2\cos\alpha$ w liczniku i mianowniku'
    why: 'Z założenia dziedziny $\alpha \neq \frac{\pi}{2} + k\pi$, więc $\cos\alpha \neq 0$ i dzielenie przez $2\cos\alpha$ jest w pełni poprawne.'
  - label: 'Podpunkt (a) – Sprowadzenie do ilorazu sinusa i cosinusa'
    eq: 'L = \frac{\sin\alpha}{\cos\alpha}'
    op: 'Zastępujemy iloraz $\frac{\sin\alpha}{\cos\alpha}$ tangensem'
    why: 'Z definicji $\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$ dla $\cos\alpha \neq 0$, co stanowi prawą stronę tożsamości.'
  - label: 'Podpunkt (a) – Zakończenie dowodu tożsamości'
    eq: 'L = \operatorname{tg}\alpha'
    op: 'Przechodzimy do podpunktu (b) i podstawiamy $\alpha = \frac{\pi}{8}$ do udowodnionej równości (wtedy $2\alpha = \frac{\pi}{4}$)'
    why: 'Dla kąta $\frac{\pi}{4}$ znamy dokładne wartości $\sin\frac{\pi}{4} = \frac{\sqrt{2}}{2}$ oraz $\cos\frac{\pi}{4} = \frac{\sqrt{2}}{2}$.'
  - label: 'Podpunkt (b) – Podstawienie kąta π/8'
    text: 'W podpunkcie (b) podstawiamy $\alpha = \frac{\pi}{8}$ do udowodnionej tożsamości:'
    eq: '\operatorname{tg}\frac{\pi}{8} = \frac{\frac{\sqrt{2}}{2}}{1 + \frac{\sqrt{2}}{2}}'
    op: 'Mnożymy licznik i mianownik głównego ułamka przez $2$'
    why: 'Usuwamy ułamki piętrowe z licznika i mianownika.'
  - label: 'Podpunkt (b) – Uproszczenie ułamka piętrowego'
    eq: '\operatorname{tg}\frac{\pi}{8} = \frac{\sqrt{2}}{2 + \sqrt{2}}'
    op: 'Mnożymy licznik i mianownik przez wyrażenie sprzężone $2 - \sqrt{2}$'
    why: 'W mianowniku zastosujemy wzór skróconego mnożenia $(a + b)(a - b) = a^2 - b^2$, aby usunąć niewymierność.'
  - label: 'Podpunkt (b) – Rozszerzenie przez wyrażenie sprzężone'
    eq: '\operatorname{tg}\frac{\pi}{8} = \frac{\sqrt{2}(2 - \sqrt{2})}{(2 + \sqrt{2})(2 - \sqrt{2})}'
    op: 'Wykonujemy mnożenie w liczniku ($\sqrt{2} \cdot 2 - \sqrt{2} \cdot \sqrt{2} = 2\sqrt{2} - 2$) oraz różnicę kwadratów w mianowniku ($4 - 2 = 2$)'
    why: 'Oba składniki w liczniku podzielą się teraz przez $2$.'
  - label: 'Podpunkt (b) – Postać z wymiernym mianownikiem'
    eq: '\operatorname{tg}\frac{\pi}{8} = \frac{2\sqrt{2} - 2}{2}'
    op: 'Dzielimy oba składniki licznika przez $2$'
    why: 'Otrzymujemy zwięzły wynik bez mianownika.'
  - label: 'Podpunkt (b) – Wynik końcowy'
    eq: '\operatorname{tg}\frac{\pi}{8} = \sqrt{2} - 1'
result: '(a) Tożsamość $\frac{\sin 2\alpha}{1 + \cos 2\alpha} = \operatorname{tg}\alpha$ została udowodniona dla każdego $\alpha \neq \frac{\pi}{2} + k\pi$ ($k \in \mathbb{Z}$). (b) Dokładna wartość wynosi $\operatorname{tg}\frac{\pi}{8} = \sqrt{2} - 1$.'
```

## Sprawdź się

```quiz
title: Sprawdź, jak sprawnie posługujesz się wzorami sumy, różnicy i kąta podwojonego
questions:
  - question: 'Ile wynosi dokładna wartość wyrażenia $\sin 40^\circ \cdot \cos 20^\circ + \cos 40^\circ \cdot \sin 20^\circ$?'
    options:
      - text: '$\frac{1}{2}$'
        feedback: 'Liczba $\frac{1}{2}$ to wartość $\sin 30^\circ$ lub $\cos 60^\circ$. Tutaj po zwinięciu otrzymujesz sinus sumy kątów $40^\circ + 20^\circ$.'
      - text: '$\sin 20^\circ$'
        feedback: 'Znak plus między składnikami oznacza sinus sumy ($40^\circ + 20^\circ$), a nie różnicy ($40^\circ - 20^\circ$).'
      - text: '$1$'
        feedback: 'Suma kątów wynosi $60^\circ$, a nie $90^\circ$.'
      - text: '$\frac{\sqrt{3}}{2}$'
        correct: true
    explanation: |
      Rozpoznajemy rozwinięcie wzoru na sinus sumy kątów $\sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta$ dla $\alpha = 40^\circ$ i $\beta = 20^\circ$:

      $$
      \sin 40^\circ \cdot \cos 20^\circ + \cos 40^\circ \cdot \sin 20^\circ = \sin(40^\circ + 20^\circ)
      $$

      $$
      \sin 60^\circ = \frac{\sqrt{3}}{2}
      $$
  - question: 'Jaką wartość ma wyrażenie $\cos^2\frac{\pi}{12} - \sin^2\frac{\pi}{12}$?'
    options:
      - text: '$1$'
        feedback: 'Jedynkę daje **suma** kwadratów $\cos^2 x + \sin^2 x$, natomiast tutaj mamy **różnicę** kwadratów!'
      - text: '$\frac{\sqrt{3}}{2}$'
        correct: true
      - text: '$\frac{1}{2}$'
        feedback: 'Podwojenie kąta $\frac{\pi}{12}$ daje $\frac{\pi}{6}$ ($30^\circ$), a nie $\frac{\pi}{3}$ ($60^\circ$).'
      - text: '$\frac{\sqrt{2}}{2}$'
        feedback: 'Liczba $\frac{\sqrt{2}}{2}$ to $\cos\frac{\pi}{4}$, natomiast tutaj $2 \cdot \frac{\pi}{12} = \frac{\pi}{6}$.'
    explanation: |
      Stosujemy wzór na cosinus kąta podwojonego $\cos^2\alpha - \sin^2\alpha = \cos 2\alpha$ dla $\alpha = \frac{\pi}{12}$:

      $$
      \cos^2\frac{\pi}{12} - \sin^2\frac{\pi}{12} = \cos\left(2 \cdot \frac{\pi}{12}\right)
      $$

      $$
      \cos\frac{\pi}{6} = \frac{\sqrt{3}}{2}
      $$
  - question: 'Dla pewnego kąta $\alpha$ zachodzi równość $\sin\alpha = \frac{1}{3}$. Ile wynosi $\cos 2\alpha$?'
    options:
      - text: '$\frac{1}{9}$'
        feedback: 'Podniesiono $\frac{1}{3}$ do kwadratu, ale nie podstawiono wyniku do wzoru $\cos 2\alpha = 1 - 2\sin^2\alpha$.'
      - text: '$-\frac{7}{9}$'
        feedback: 'Sprawdź kolejność odejmowania: we wzorze jest $1 - 2\sin^2\alpha$, a nie $2\sin^2\alpha - 1$.'
      - text: '$\frac{7}{9}$'
        correct: true
      - text: 'Nie da się wyznaczyć bez informacji, w której ćwiartce leży kąt $\alpha$.'
        feedback: 'Wzór $\cos 2\alpha = 1 - 2\sin^2\alpha$ zależy wyłącznie od kwadratu sinusa, więc wynik jest jednoznaczny niezależnie od ćwiartki kąta $\alpha$!'
    explanation: |
      Wybieramy tę z trzech postaci wzoru na cosinus kąta podwojonego, która zależy wyłącznie od sinusa kąta $\alpha$:

      $$
      \cos 2\alpha = 1 - 2\sin^2\alpha
      $$

      Podstawiamy $\sin\alpha = \frac{1}{3}$:

      $$
      \cos 2\alpha = 1 - 2 \cdot \left(\frac{1}{3}\right)^2
      $$

      $$
      \cos 2\alpha = 1 - \frac{2}{9}
      $$

      $$
      \cos 2\alpha = \frac{7}{9}
      $$
  - question: 'Wiadomo, że $\operatorname{tg}\alpha = 2$ oraz $\operatorname{tg}\beta = 3$. Ile wynosi $\operatorname{tg}(\alpha + \beta)$?'
    options:
      - text: '$-1$'
        correct: true
      - text: '$5$'
        feedback: 'Dodanie samych tangensów ($2 + 3 = 5$) pomija mianownik $1 - \operatorname{tg}\alpha\operatorname{tg}\beta$ i zakłada fałszywie, że tangens sumy to suma tangensów.'
      - text: '$\frac{5}{7}$'
        feedback: 'W mianowniku wzoru na tangens sumy stoi znak **minus** ($1 - 2 \cdot 3 = -5$), a nie znak plus ($1 + 6 = 7$).'
      - text: '$1$'
        feedback: 'Mianownik wynosi $1 - 6 = -5$, więc iloraz $\frac{5}{-5}$ jest ujemny i wynosi $-1$.'
    explanation: |
      Podstawiamy $\operatorname{tg}\alpha = 2$ oraz $\operatorname{tg}\beta = 3$ do wzoru na tangens sumy kątów:

      $$
      \operatorname{tg}(\alpha + \beta) = \frac{\operatorname{tg}\alpha + \operatorname{tg}\beta}{1 - \operatorname{tg}\alpha\operatorname{tg}\beta}
      $$

      $$
      \operatorname{tg}(\alpha + \beta) = \frac{2 + 3}{1 - 2 \cdot 3}
      $$

      $$
      \operatorname{tg}(\alpha + \beta) = \frac{5}{-5}
      $$

      $$
      \operatorname{tg}(\alpha + \beta) = -1
      $$
```

## Podsumowanie

- **Brak rozdzielności względem dodawania:** funkcje trygonometryczne nie spełniają fałszywych równości typu $\sin(\alpha + \beta) = \sin\alpha + \sin\beta$ – do pracy z sumą i różnicą kątów służą dedykowane wzory wynikające z geometrii okręgu jednostkowego.
- **Sinus i cosinus sumy oraz różnicy:** sinus miesza funkcje i zachowuje znak ($\sin(\alpha \pm \beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta$), natomiast cosinus grupuje jednakowe funkcje i odwraca znak ($\cos(\alpha \pm \beta) = \cos\alpha\cos\beta \mp \sin\alpha\sin\beta$).
- **Tangens sumy i różnicy z kontrolą dziedziny:** wzór $\operatorname{tg}(\alpha \pm \beta) = \frac{\operatorname{tg}\alpha \pm \operatorname{tg}\beta}{1 \mp \operatorname{tg}\alpha\operatorname{tg}\beta}$ wymaga istnienia tangensów obu kątów i niezerowego mianownika.
- **Funkcje kąta podwojonego:** podstawienie $\beta = \alpha$ daje $\sin 2\alpha = 2\sin\alpha\cos\alpha$, $\operatorname{tg} 2\alpha = \frac{2\operatorname{tg}\alpha}{1 - \operatorname{tg}^2\alpha}$ oraz trzy równoważne postacie cosinusa: $\cos^2\alpha - \sin^2\alpha$, $2\cos^2\alpha - 1$ oraz $1 - 2\sin^2\alpha$.
- **Praca w dwie strony:** świadomy wybór jednej z trzech postaci $\cos 2\alpha$ (na przykład w celu skrócenia jedynki w wyrażeniu $1 + \cos 2\alpha$) oraz umiejętność zwijania wyrażeń od prawej strony do lewej to podstawowe narzędzia w dowodach i równaniach trygonometrycznych.
