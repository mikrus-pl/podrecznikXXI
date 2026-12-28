---
title: 'Wzory na sinus, cosinus i tangens sumy, różnicy oraz kąta podwojonego'
requirements: ["VII.5"]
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

Składanie kolejnych obrotów w robotyce i grafice 3D, nakładanie się fal dźwiękowych w akustyce oraz wyznaczanie dokładnych kątów w fizyce wymagają obliczania funkcji trygonometrycznych sumy lub różnicy dwóch kątów. Załóżmy, że potrzebujesz dokładnej wartości $\sin 75^\circ$ bez kalkulatora, znając wartości dla $45^\circ$ i $30^\circ$. Pierwszy, kuszący pomysł brzmi: czy można rozbić $\sin(45^\circ + 30^\circ)$ na sumę $\sin 45^\circ + \sin 30^\circ$?

Zanim zaufasz tej intuicji, sprawdź ją na prostym **kontrprzykładzie** (jednym zestawie liczb obalającym fałszywy wzór): weź $\alpha = 30^\circ$ oraz $\beta = 60^\circ$.
- Lewa strona wynosi $\sin(30^\circ + 60^\circ) = \sin 90^\circ = 1$.
- Prawa strona wynosi $\sin 30^\circ + \sin 60^\circ = \frac{1}{2} + \frac{\sqrt{3}}{2} \approx 1{,}366$.

Liczba $1{,}366$ przekracza $1$, więc **nie może być sinusem żadnego kąta rzeczywistego**! Funkcje trygonometryczne **nie są addytywne** (nie rozkładają się na sumę argumentów): w ogólności $\sin(\alpha + \beta) \neq \sin\alpha + \sin\beta$, $\cos(\alpha + \beta) \neq \cos\alpha + \cos\beta$ oraz $\operatorname{tg}(\alpha + \beta) \neq \operatorname{tg}\alpha + \operatorname{tg}\beta$. W tej lekcji wyprowadzisz prawdziwe **tożsamości trygonometryczne** (równości prawdziwe dla każdego dopuszczalnego kąta), które pozwolą liczyć $\sin 75^\circ$, $\operatorname{tg} 15^\circ$ i przekształcać równania z kątem $2x$.

Przetestuj inne pary kątów na poniższej scenie i sprawdź, kiedy dwa słupki w ogóle mogą być równe.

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

```recap
title: Zanim zaczniesz – narzędzia, z których wyprowadzimy dzisiejsze wzory
prompt: Wszystkie wzory w tej lekcji wynikają jak kostki domina z jednego obliczenia odległości punktów na okręgu jednostkowym. Rozwiń potrzebną kartę.
tabs:
  - label: Odległość punktów w układzie
    text: 'Kwadrat odległości między punktami $A = (x_A, y_A)$ i $B = (x_B, y_B)$ w układzie współrzędnych wyraża się wzorem $\lvert AB \rvert^2 = (x_A - x_B)^2 + (y_A - y_B)^2$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/symetrie-odleglosc-i-srodek-odcinka
    linkLabel: Wróć do odległości punktów w układzie
  - label: Jedynka trygonometryczna i tangens
    text: 'Dla każdego kąta rzeczywistego zachodzi $\sin^2\alpha + \cos^2\alpha = 1$, a dla kątów o niezerowym cosinusie zachodzi $\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$.'
    link: /lekcja/pp2026-lo-3-matematyka-podstawowy/trygonometria-w-obliczeniach-geometrycznych
    linkLabel: Wróć do jedynki trygonometrycznej
  - label: Wzory skróconego mnożenia 2. stopnia
    text: 'W rachunkach będziemy korzystać z kwadratu różnicy $(a - b)^2 = a^2 - 2ab + b^2$ oraz z różnicy kwadratów $(a - b)(a + b) = a^2 - b^2$ przy usuwaniu niewymierności z mianownika.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Wróć do wzorów skróconego mnożenia (klasa I)
  - label: Jak to się łączy z dzisiejszym tematem?
    text: 'Obliczając na dwa sposoby kwadrat długości tej samej cięciwy na okręgu jednostkowym, wyprowadzimy wzór na $\cos(\alpha - \beta)$. Następnie użyjemy parzystości, wzorów redukcyjnych i podstawienia $\beta = \alpha$, aby otrzymać wszystkie pozostałe wzory sumy, różnicy i kąta podwojonego.'
```

## Skąd bierze się wzór na cosinus różnicy i cała rodzina wzorów na sumę i różnicę?

Zamiast podawać gotowe wzory do zapamiętania, zobacz, skąd pochodzi pierwszy z nich: wzór na $\cos(\alpha - \beta)$. Na okręgu jednostkowym (o środku $O = (0, 0)$ i promieniu $1$) zaznaczamy punkty $A = (\cos\alpha, \sin\alpha)$ oraz $B = (\cos\beta, \sin\beta)$. Odpowiadają one dowolnym **kątom skierowanym** $\alpha$ i $\beta$, czyli kątom odkładanym z kierunkiem obrotu: przeciwnie do wskazówek zegara na plus, a zgodnie na minus.

Kąt skierowany od ramienia $OB$ do ramienia $OA$ ma miarę $\alpha - \beta$. Wykonajmy teraz sztywny obrót całej **cięciwy** $AB$ (odcinka łączącego dwa punkty okręgu) wokół początku układu $O$ o kąt $-\beta$:

- punkt $B$ (leżący pod kątem $\beta$) ląduje na dodatniej półosi $OX$, w punkcie $B' = (1, 0)$,
- punkt $A$ (leżący pod kątem $\alpha$) przechodzi w punkt $A' = \bigl(\cos(\alpha - \beta),\; \sin(\alpha - \beta)\bigr)$.

Obrót jest **izometrią** (przekształceniem zachowującym wszystkie długości odcinków – nie rozciąga ani nie skraca figur). Dlatego kwadrat długości cięciwy $AB$ jest równy kwadratowi długości obróconej cięciwy $A'B'$. Zobacz ten obrót na poniższej scenie, a potem prześledź rachunek krok po kroku.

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

```derivation
title: Wyprowadzenie wzoru na cosinus różnicy
intro: 'Wyprowadzamy wzór na $\cos(\alpha - \beta)$. Punkty na okręgu jednostkowym: $A = (\cos\alpha, \sin\alpha)$, $B = (\cos\beta, \sin\beta)$, a po obrocie o kąt $-\beta$: $A'' = \bigl(\cos(\alpha - \beta),\; \sin(\alpha - \beta)\bigr)$, $B'' = (1, 0)$.'
idea: 'Obrót nie rozciąga ani nie skraca odcinków, więc cięciwy $AB$ i $A''B''$ mają tę samą długość. Plan: policzyć kwadrat tej długości dwa razy – ze współrzędnych $A$, $B$ (wyjdą funkcje kątów $\alpha$ i $\beta$) i ze współrzędnych $A''$, $B''$ (wyjdzie $\cos(\alpha - \beta)$) – a potem przyrównać wyniki. Wystarczą wzór na odległość punktów (twierdzenie Pitagorasa) i jedynka trygonometryczna.'
parts:
  - label: 'a) cięciwa $AB$'
    task: '\lvert AB \rvert^2 = (x_A - x_B)^2 + (y_A - y_B)^2'
    steps:
      - eq: '\lvert AB \rvert^2 = (\cos\alpha - \cos\beta)^2 + (\sin\alpha - \sin\beta)^2'
        op: 'Rozwijamy oba kwadraty różnicy'
        why: 'Ze wzoru $(a - b)^2 = a^2 - 2ab + b^2$ – to iloczyn $(a - b)(a - b)$ wymnożony wyraz po wyrazie. Rozwijamy, bo w środku kryją się kwadraty sinusa i cosinusa tego samego kąta.'
      - eq: '\lvert AB \rvert^2 = \cos^2\alpha - 2\cos\alpha\cos\beta + \cos^2\beta + \sin^2\alpha - 2\sin\alpha\sin\beta + \sin^2\beta'
        op: 'Grupujemy kwadraty tego samego kąta'
        why: 'Dodawanie jest przemienne i łączne, więc składniki wolno przestawić i ująć w nawiasy.'
      - eq: '\lvert AB \rvert^2 = (\cos^2\alpha + \sin^2\alpha) + (\cos^2\beta + \sin^2\beta) - 2\cos\alpha\cos\beta - 2\sin\alpha\sin\beta'
        op: 'Stosujemy jedynkę trygonometryczną'
        why: 'Punkty $A$ i $B$ leżą na okręgu o promieniu $1$, więc dla każdego z nich $\cos^2 + \sin^2 = 1^2$ – to twierdzenie Pitagorasa dla promienia. Oba nawiasy są równe $1$.'
      - eq: '\lvert AB \rvert^2 = 2 - 2\cos\alpha\cos\beta - 2\sin\alpha\sin\beta'
        op: 'Wyłączamy $-2$ przed nawias'
        why: 'To rozdzielność mnożenia czytana od tyłu: $-2a - 2b = -2(a + b)$.'
    final: '\lvert AB \rvert^2 = 2 - 2(\cos\alpha\cos\beta + \sin\alpha\sin\beta)'
  - label: 'b) obrócona cięciwa $A''B''$'
    task: '\lvert A''B'' \rvert^2 = (x_{A''} - x_{B''})^2 + (y_{A''} - y_{B''})^2'
    steps:
      - eq: '\lvert A''B'' \rvert^2 = \bigl(\cos(\alpha - \beta) - 1\bigr)^2 + \bigl(\sin(\alpha - \beta) - 0\bigr)^2'
        op: 'Rozwijamy kwadrat różnicy i opuszczamy odejmowanie zera'
        why: 'Znów $(a - 1)^2 = a^2 - 2a + 1$. Dzięki temu, że $B''$ leży w punkcie $(1, 0)$, w rachunku zostaje tylko jeden kąt, $\alpha - \beta$ – po to był obrót.'
      - eq: '\lvert A''B'' \rvert^2 = \cos^2(\alpha - \beta) - 2\cos(\alpha - \beta) + 1 + \sin^2(\alpha - \beta)'
        op: 'Stosujemy jedynkę trygonometryczną'
        why: '$A''$ też leży na okręgu jednostkowym, więc $\cos^2(\alpha - \beta) + \sin^2(\alpha - \beta) = 1$.'
      - eq: '\lvert A''B'' \rvert^2 = 1 - 2\cos(\alpha - \beta) + 1'
        op: 'Dodajemy $1 + 1$'
    final: '\lvert A''B'' \rvert^2 = 2 - 2\cos(\alpha - \beta)'
  - label: 'c) porównanie'
    task: '\lvert A''B'' \rvert^2 = \lvert AB \rvert^2'
    steps:
      - text: 'Obrót nie zmienia długości, więc wyniki a) i b) są równe:'
        eq: '2 - 2\cos(\alpha - \beta) = 2 - 2(\cos\alpha\cos\beta + \sin\alpha\sin\beta)'
        op: 'Odejmujemy $2$ od obu stron'
        why: 'To samo działanie po obu stronach zachowuje równość – jak zdjęcie tego samego odważnika z obu szalek.'
      - eq: '-2\cos(\alpha - \beta) = -2(\cos\alpha\cos\beta + \sin\alpha\sin\beta)'
        op: 'Dzielimy obie strony przez $-2$'
        why: 'Dzielenie przez liczbę różną od zera zachowuje równość. Po obu stronach stoi ten sam czynnik $-2$, więc zostaje równość samych nawiasów.'
    final: '\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta'
result: 'Rachunek nie zakładał nic o położeniu punktów, więc tożsamość $\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta$ zachodzi dla dowolnych kątów $\alpha, \beta \in \mathbb{R}$.'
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
title: Przykład 1 – Dokładna wartość bez kalkulatora
task: '\sin 75^\circ'
idea: 'Kąta $75^\circ$ nie ma w tabeli, ale jest sumą dwóch kątów, które w niej są: $45^\circ + 30^\circ$. Wzór na sinus sumy wyraża $\sin(\alpha + \beta)$ przez sinusy i cosinusy kątów składowych – a te znamy dokładnie.'
steps:
  - eq: '\sin 75^\circ = \sin(45^\circ + 30^\circ)'
    op: 'Stosujemy wzór na sinus sumy'
    why: '$\sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta$ – sinus sumy „miesza” funkcje. Nie wolno napisać $\sin 45^\circ + \sin 30^\circ$: sinus nie rozdziela się na sumę.'
  - eq: '\sin 75^\circ = \sin 45^\circ \cdot \cos 30^\circ + \cos 45^\circ \cdot \sin 30^\circ'
    op: 'Wstawiamy wartości z tabeli'
    why: '$\sin 45^\circ = \cos 45^\circ = \frac{\sqrt{2}}{2}$, $\cos 30^\circ = \frac{\sqrt{3}}{2}$, $\sin 30^\circ = \frac{1}{2}$.'
  - eq: '\sin 75^\circ = \frac{\sqrt{2}}{2} \cdot \frac{\sqrt{3}}{2} + \frac{\sqrt{2}}{2} \cdot \frac{1}{2}'
    op: 'Mnożymy ułamki'
    why: 'Licznik razy licznik i mianownik razy mianownik; pierwiastki mnożymy pod jednym pierwiastkiem: $\sqrt{2} \cdot \sqrt{3} = \sqrt{6}$.'
  - eq: '\sin 75^\circ = \frac{\sqrt{6}}{4} + \frac{\sqrt{2}}{4}'
    op: 'Zapisujemy na jednej kresce ułamkowej'
final: '\sin 75^\circ = \frac{\sqrt{6} + \sqrt{2}}{4}'
result: 'Kontrola: $\frac{2{,}449 + 1{,}414}{4} \approx 0{,}966$ – blisko $1$, jak przystało na kąt bliski $90^\circ$. Tyle samo wynosi $\cos 15^\circ$, ponieważ $75^\circ + 15^\circ = 90^\circ$.'
```

## Tangens sumy i różnicy kątów – oraz warunek dziedziny

Często w zadaniach znamy wyłącznie wartości $\operatorname{tg}\alpha$ i $\operatorname{tg}\beta$, a musimy wyznaczyć $\operatorname{tg}(\alpha + \beta)$ lub $\operatorname{tg}(\alpha - \beta)$ bez żmudnego obliczania sinusa i cosinusa każdego kąta z osobna. Wzór na tangens sumy wynika bezpośrednio z podzielenia wzoru na sinus sumy przez wzór na cosinus sumy – kluczowy pomysł polega na podzieleniu licznika i mianownika przez $\cos\alpha\cos\beta$.

```derivation
title: Wyprowadzenie wzoru na tangens sumy
intro: 'Zakładamy, że istnieją $\operatorname{tg}\alpha$, $\operatorname{tg}\beta$ oraz $\operatorname{tg}(\alpha + \beta)$, czyli $\cos\alpha \neq 0$, $\cos\beta \neq 0$ oraz $\cos(\alpha + \beta) \neq 0$.'
task: '\operatorname{tg}(\alpha + \beta)'
idea: 'Tangens to sinus podzielony przez cosinus, a wzory na sinus i cosinus sumy już mamy. Plan: rozpisać licznik i mianownik, a potem podzielić je przez $\cos\alpha\cos\beta$ – wtedy każdy iloraz sinusa przez cosinus tego samego kąta zamieni się w tangens.'
steps:
  - eq: '\operatorname{tg}(\alpha + \beta) = \frac{\sin(\alpha + \beta)}{\cos(\alpha + \beta)}'
    op: 'Rozpisujemy licznik i mianownik wzorami na sinus i cosinus sumy'
    why: 'Tangens sumy jest ilorazem dwóch rzeczy, które już umiemy rozpisać – nowy rysunek nie jest potrzebny. Mianownik nie jest zerem, bo $\cos(\alpha + \beta) \neq 0$.'
  - eq: '\operatorname{tg}(\alpha + \beta) = \frac{\sin\alpha\cos\beta + \cos\alpha\sin\beta}{\cos\alpha\cos\beta - \sin\alpha\sin\beta}'
    op: 'Dzielimy licznik i mianownik przez $\cos\alpha\cos\beta$'
    why: 'Ułamek nie zmienia wartości, gdy licznik i mianownik podzielimy przez tę samą liczbę różną od zera (jak $\frac{6}{8} = \frac{3}{4}$), a $\cos\alpha\cos\beta \neq 0$ z założenia. Wybieramy ten iloczyn, bo pierwszy składnik mianownika zamieni się w $1$.'
  - eq: '\operatorname{tg}(\alpha + \beta) = \frac{\frac{\sin\alpha\cos\beta}{\cos\alpha\cos\beta} + \frac{\cos\alpha\sin\beta}{\cos\alpha\cos\beta}}{\frac{\cos\alpha\cos\beta}{\cos\alpha\cos\beta} - \frac{\sin\alpha\sin\beta}{\cos\alpha\cos\beta}}'
    op: 'Skracamy w każdym małym ułamku'
    why: 'W każdym małym ułamku ten sam cosinus stoi w liczniku i w mianowniku, np. $\frac{\sin\alpha\cos\beta}{\cos\alpha\cos\beta} = \frac{\sin\alpha}{\cos\alpha}$.'
  - eq: '\operatorname{tg}(\alpha + \beta) = \frac{\frac{\sin\alpha}{\cos\alpha} + \frac{\sin\beta}{\cos\beta}}{1 - \frac{\sin\alpha}{\cos\alpha} \cdot \frac{\sin\beta}{\cos\beta}}'
    op: 'Ilorazy zastępujemy tangensami'
    why: 'Z definicji $\operatorname{tg} x = \frac{\sin x}{\cos x}$.'
final: '\operatorname{tg}(\alpha + \beta) = \frac{\operatorname{tg}\alpha + \operatorname{tg}\beta}{1 - \operatorname{tg}\alpha\operatorname{tg}\beta}'
result: 'Zastępując $\beta$ kątem $-\beta$ i korzystając z nieparzystości tangensa, dostajemy bezpośrednio wzór na różnicę: $\operatorname{tg}(\alpha - \beta) = \frac{\operatorname{tg}\alpha - \operatorname{tg}\beta}{1 + \operatorname{tg}\alpha\operatorname{tg}\beta}$.'
```

```recap
title: Dziedzina wyrażeń wymiernych we wzorach na tangens sumy i różnicy
prompt: Wzory na tangens sumy i różnicy są ułamkami, więc wymagają kontroli mianownika.
tabs:
  - label: Dziedzina wyrażenia wymiernego
    text: 'W każdym wyrażeniu wymiernym mianownik musi być różny od zera. Wartości zerujące mianownik wykluczamy z dziedziny na samym początku rachunku.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-wymierne-i-dziedzina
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

**Kąt podwojony** to po prostu kąt dwa razy większy od danego kąta $\alpha$, czyli $2\alpha$. Uwaga na częstą pomyłkę: $\sin 2\alpha$ oznacza sinus kąta $2\alpha$, a **nie** podwojoną wartość sinusa $2\sin\alpha$!

Kiedy we wzorach na funkcje sumy $\alpha + \beta$ wstawimy $\beta = \alpha$, kąt $\alpha + \alpha$ staje się kątem podwojonym $2\alpha$. Nie powstają żadne nowe tajemnice – to szczególny przypadek znanych już zależności:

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
title: Przykład 2 – Funkcje kąta podwojonego w III ćwiartce
intro: 'Wiadomo, że $\sin\alpha = -\frac{3}{5}$ oraz $\alpha \in \left(\pi,\; \frac{3\pi}{2}\right)$. Oblicz $\sin 2\alpha$, $\cos 2\alpha$ oraz $\operatorname{tg} 2\alpha$.'
idea: 'Wzory na kąt podwojony wyrażają funkcje kąta $2\alpha$ przez funkcje kąta $\alpha$. Znamy tylko $\sin\alpha$, więc gdzie się da, wybieramy postać wzoru z samym sinusem. Brakujący $\cos\alpha$ dostaniemy z jedynki trygonometrycznej, a jego znak – z ćwiartki.'
parts:
  - label: 'a) $\cos 2\alpha$'
    task: '\cos 2\alpha = 1 - 2\sin^2\alpha'
    idea: 'Ta postać zawiera tylko $\sin\alpha$, więc ćwiartka nie jest tu potrzebna – sinus i tak podnosimy do kwadratu.'
    steps:
      - eq: '\cos 2\alpha = 1 - 2 \cdot \left(-\frac{3}{5}\right)^2'
        op: 'Podnosimy do kwadratu, potem mnożymy przez $2$'
        why: 'Kwadrat liczby ujemnej jest dodatni: $\left(-\frac{3}{5}\right)^2 = \frac{9}{25}$. Potęgę liczymy przed mnożeniem – kolejność działań.'
      - eq: '\cos 2\alpha = 1 - 2 \cdot \frac{9}{25} = 1 - \frac{18}{25}'
        op: 'Zapisujemy $1 = \frac{25}{25}$ i odejmujemy'
    final: '\cos 2\alpha = \frac{7}{25}'
  - label: 'b) $\sin 2\alpha$'
    task: '\sin 2\alpha = 2\sin\alpha\cos\alpha'
    idea: 'Potrzebny jest $\cos\alpha$. Jedynka trygonometryczna da jego kwadrat, a ćwiartka rozstrzygnie, który z dwóch pierwiastków wybrać.'
    steps:
      - text: 'Z jedynki trygonometrycznej $\sin^2\alpha + \cos^2\alpha = 1$:'
        eq: '\cos^2\alpha = 1 - \sin^2\alpha = 1 - \frac{9}{25}'
        op: 'Zapisujemy $1 = \frac{25}{25}$ i odejmujemy'
      - eq: '\cos^2\alpha = \frac{16}{25}'
        op: 'Wyciągamy pierwiastek i wybieramy znak ujemny'
        why: 'Kwadrat równy $\frac{16}{25}$ mają dwie liczby: $\frac{4}{5}$ i $-\frac{4}{5}$. Kąt $\alpha$ leży w III ćwiartce, gdzie punkt na okręgu jest na lewo od osi $OY$ – jego pierwsza współrzędna, czyli $\cos\alpha$, jest ujemna.'
      - eq: '\cos\alpha = -\frac{4}{5}'
        op: 'Podstawiamy $\sin\alpha$ i $\cos\alpha$ do wzoru'
      - eq: '\sin 2\alpha = 2 \cdot \left(-\frac{3}{5}\right) \cdot \left(-\frac{4}{5}\right)'
        op: 'Mnożymy'
        why: 'Dwa czynniki ujemne dają iloczyn dodatni. Liczniki: $2 \cdot 3 \cdot 4 = 24$, mianowniki: $5 \cdot 5 = 25$.'
    final: '\sin 2\alpha = \frac{24}{25}'
  - label: 'c) $\operatorname{tg} 2\alpha$'
    task: '\operatorname{tg} 2\alpha = \frac{\sin 2\alpha}{\cos 2\alpha}'
    idea: 'Mamy już $\sin 2\alpha$ i $\cos 2\alpha$, więc najkrócej z definicji tangensa – krócej niż wzorem z $\operatorname{tg}\alpha$. Dzielić wolno, bo $\cos 2\alpha = \frac{7}{25} \neq 0$.'
    steps:
      - eq: '\operatorname{tg} 2\alpha = \frac{\frac{24}{25}}{\frac{7}{25}}'
        op: 'Dzielenie zamieniamy na mnożenie przez odwrotność'
        why: 'Podzielić przez ułamek to pomnożyć przez ułamek odwrócony: $\frac{7}{25}$ mieści się w $\frac{24}{25}$ tyle razy, ile $7$ mieści się w $24$.'
      - eq: '\operatorname{tg} 2\alpha = \frac{24}{25} \cdot \frac{25}{7}'
        op: 'Skracamy $25$'
    final: '\operatorname{tg} 2\alpha = \frac{24}{7}'
result: 'Kontrola jedynką trygonometryczną dla kąta $2\alpha$: $\left(\frac{24}{25}\right)^2 + \left(\frac{7}{25}\right)^2 = \frac{576 + 49}{625} = 1$.'
```

## Zadania do samodzielnego rozwiązania

Rozwiąż poniższe zadania samodzielnie, zanim odsłonisz rozwiązania krok po kroku.

```reveal
title: Zadanie 1 – Dokładna wartość tangensa bez kalkulatora
prompt: 'Oblicz dokładną wartość $\operatorname{tg} 15^\circ$, przedstawiając kąt $15^\circ$ jako różnicę $45^\circ - 30^\circ$, a wynik zapisz bez niewymierności w mianowniku.'
hint: 'Zastosuj wzór $\operatorname{tg}(\alpha - \beta) = \frac{\operatorname{tg}\alpha - \operatorname{tg}\beta}{1 + \operatorname{tg}\alpha\operatorname{tg}\beta}$. Po uproszczeniu piętrowego ułamka pomnóż licznik i mianownik przez wyrażenie sprzężone (z przeciwnym znakiem przed pierwiastkiem), czyli $3 - \sqrt{3}$.'
idea: 'Kąt $15^\circ$ to różnica dwóch kątów z tabeli: $45^\circ - 30^\circ$. Wzór na tangens różnicy wyraża $\operatorname{tg}(\alpha - \beta)$ przez $\operatorname{tg}\alpha$ i $\operatorname{tg}\beta$. Pierwiastek z mianownika usuwamy, mnożąc licznik i mianownik przez wyrażenie sprzężone.'
steps:
  - eq: '\operatorname{tg} 15^\circ = \frac{\operatorname{tg} 45^\circ - \operatorname{tg} 30^\circ}{1 + \operatorname{tg} 45^\circ \cdot \operatorname{tg} 30^\circ}'
    op: 'Wstawiamy $\operatorname{tg} 45^\circ = 1$ i $\operatorname{tg} 30^\circ = \frac{\sqrt{3}}{3}$'
  - eq: '\operatorname{tg} 15^\circ = \frac{1 - \frac{\sqrt{3}}{3}}{1 + 1 \cdot \frac{\sqrt{3}}{3}}'
    op: 'Mnożymy licznik i mianownik przez $3$'
    why: 'Ułamek nie zmienia wartości, gdy licznik i mianownik pomnożymy przez tę samą liczbę (tak jak $\frac{1}{2} = \frac{3}{6}$). Trójka znosi małe mianowniki – znika piętrowy ułamek.'
  - eq: '\operatorname{tg} 15^\circ = \frac{3 - \sqrt{3}}{3 + \sqrt{3}}'
    op: 'Mnożymy licznik i mianownik przez $3 - \sqrt{3}$'
    why: 'To pomnożenie ułamka przez $1 = \frac{3 - \sqrt{3}}{3 - \sqrt{3}}$. W mianowniku powstanie $(3 + \sqrt{3})(3 - \sqrt{3})$, czyli różnica kwadratów $a^2 - b^2$ – a kwadrat pierwiastka jest liczbą wymierną.'
  - eq: '\operatorname{tg} 15^\circ = \frac{(3 - \sqrt{3})^2}{(3 + \sqrt{3})(3 - \sqrt{3})}'
    op: 'Rozwijamy licznik i mianownik'
    why: 'W liczniku $(a - b)^2 = a^2 - 2ab + b^2$, czyli $9 - 2 \cdot 3\sqrt{3} + 3$. W mianowniku $(a + b)(a - b) = a^2 - b^2$, czyli $9 - 3$, bo $(\sqrt{3})^2 = 3$.'
  - eq: '\operatorname{tg} 15^\circ = \frac{9 - 6\sqrt{3} + 3}{9 - 3} = \frac{12 - 6\sqrt{3}}{6}'
    op: 'Dzielimy każdy składnik licznika przez $6$'
    why: 'Kreska ułamkowa dzieli cały licznik, a różnicę dzielimy, dzieląc każdy jej składnik: $\frac{a - b}{c} = \frac{a}{c} - \frac{b}{c}$.'
final: '\operatorname{tg} 15^\circ = 2 - \sqrt{3}'
result: 'W przybliżeniu $\operatorname{tg} 15^\circ \approx 0{,}268$.'
```

```reveal
title: Zadanie 2 – Sinus sumy i cosinus różnicy kątów ostrych
prompt: 'Kąty $\alpha$ oraz $\beta$ są kątami ostrymi, przy czym $\sin\alpha = \frac{4}{5}$ oraz $\cos\beta = \frac{5}{13}$. Oblicz dokładne wartości liczb $\sin(\alpha + \beta)$ oraz $\cos(\alpha - \beta)$.'
hint: 'Skoro oba kąty są ostre (I ćwiartka), wszystkie ich funkcje trygonometryczne są dodatnie. Wyznacz brakujące wartości $\cos\alpha$ i $\sin\beta$ z jedynki trygonometrycznej, a następnie podstaw wszystkie cztery ułamki do odpowiednich wzorów.'
idea: 'Oba wzory potrzebują czterech liczb: sinusa i cosinusa każdego kąta. Brakujące dwie wyznaczamy z jedynki trygonometrycznej $\sin^2 + \cos^2 = 1$; kąty są ostre (I ćwiartka), więc bierzemy dodatnie pierwiastki.'
parts:
  - label: '$\cos\alpha$'
    task: '\cos\alpha = \sqrt{1 - \sin^2\alpha}'
    steps:
      - eq: '\cos\alpha = \sqrt{1 - \left(\frac{4}{5}\right)^2} = \sqrt{1 - \frac{16}{25}}'
        op: 'Zapisujemy $1 = \frac{25}{25}$ i odejmujemy'
      - eq: '\cos\alpha = \sqrt{\frac{9}{25}}'
        op: 'Pierwiastkujemy licznik i mianownik'
        why: '$\sqrt{\frac{9}{25}} = \frac{\sqrt{9}}{\sqrt{25}}$, bo $\frac{3}{5} \cdot \frac{3}{5} = \frac{9}{25}$.'
    final: '\cos\alpha = \frac{3}{5}'
  - label: '$\sin\beta$'
    task: '\sin\beta = \sqrt{1 - \cos^2\beta}'
    steps:
      - eq: '\sin\beta = \sqrt{1 - \left(\frac{5}{13}\right)^2} = \sqrt{1 - \frac{25}{169}}'
        op: 'Zapisujemy $1 = \frac{169}{169}$ i odejmujemy'
      - eq: '\sin\beta = \sqrt{\frac{144}{169}}'
        op: 'Pierwiastkujemy licznik i mianownik'
    final: '\sin\beta = \frac{12}{13}'
  - label: '$\sin(\alpha + \beta)$'
    task: '\sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta'
    steps:
      - eq: '\sin(\alpha + \beta) = \frac{4}{5} \cdot \frac{5}{13} + \frac{3}{5} \cdot \frac{12}{13}'
        op: 'Mnożymy ułamki – bez skracania piątek'
        why: 'Po skróceniu $\frac{4}{5} \cdot \frac{5}{13} = \frac{4}{13}$ składniki miałyby różne mianowniki. Bez skracania oba mają mianownik $65$ i od razu je dodamy.'
      - eq: '\sin(\alpha + \beta) = \frac{20}{65} + \frac{36}{65}'
        op: 'Dodajemy liczniki'
    final: '\sin(\alpha + \beta) = \frac{56}{65}'
  - label: '$\cos(\alpha - \beta)$'
    task: '\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta'
    idea: 'Przy cosinusie różnicy w środku stoi **plus** – cosinus odwraca znak z nawiasu.'
    steps:
      - eq: '\cos(\alpha - \beta) = \frac{3}{5} \cdot \frac{5}{13} + \frac{4}{5} \cdot \frac{12}{13}'
        op: 'Mnożymy ułamki'
      - eq: '\cos(\alpha - \beta) = \frac{15}{65} + \frac{48}{65}'
        op: 'Dodajemy liczniki'
    final: '\cos(\alpha - \beta) = \frac{63}{65}'
```

```reveal
title: Zadanie 3 – Tożsamość z kątem podwojonym i jej zastosowanie
prompt: '(a) Wykaż, że dla każdego kąta $\alpha \neq \frac{\pi}{2} + k\pi$ ($k \in \mathbb{Z}$) zachodzi tożsamość $\frac{\sin 2\alpha}{1 + \cos 2\alpha} = \operatorname{tg}\alpha$. (b) Wykorzystaj udowodnioną tożsamość do wyznaczenia dokładnej wartości $\operatorname{tg}\frac{\pi}{8}$.'
hint: 'W podpunkcie (a) zastanów się, którą z trzech postaci $\cos 2\alpha$ wybrać w mianowniku $1 + \cos 2\alpha$, aby jedynka się skróciła! W podpunkcie (b) podstaw $\alpha = \frac{\pi}{8}$, dzięki czemu $2\alpha = \frac{\pi}{4}$.'
parts:
  - label: '(a) dowód tożsamości'
    task: '\frac{\sin 2\alpha}{1 + \cos 2\alpha} = \operatorname{tg}\alpha'
    idea: 'Przekształcamy lewą stronę $L$. Spośród trzech postaci $\cos 2\alpha$ wybieramy $2\cos^2\alpha - 1$: jej $-1$ zniesie jedynkę w mianowniku i zostanie sam iloczyn, który da się skrócić z licznikiem.'
    steps:
      - text: 'W liczniku $\sin 2\alpha = 2\sin\alpha\cos\alpha$, w mianowniku $\cos 2\alpha = 2\cos^2\alpha - 1$:'
        eq: 'L = \frac{2\sin\alpha\cos\alpha}{1 + (2\cos^2\alpha - 1)}'
        op: 'Redukujemy $1$ i $-1$ w mianowniku'
      - eq: 'L = \frac{2\sin\alpha\cos\alpha}{2\cos^2\alpha}'
        op: 'Skracamy przez $2\cos\alpha$'
        why: '$2\cos^2\alpha = 2\cos\alpha \cdot \cos\alpha$, więc czynnik $2\cos\alpha$ jest i w liczniku, i w mianowniku. Skracać wolno tylko przez liczbę różną od zera – a z założenia $\alpha \neq \frac{\pi}{2} + k\pi$, więc $\cos\alpha \neq 0$.'
      - eq: 'L = \frac{\sin\alpha}{\cos\alpha}'
        op: 'Iloraz sinusa przez cosinus to tangens'
        why: 'Z definicji $\operatorname{tg}\alpha = \frac{\sin\alpha}{\cos\alpha}$ dla $\cos\alpha \neq 0$.'
    final: 'L = \operatorname{tg}\alpha = P'
  - label: '(b) $\operatorname{tg}\frac{\pi}{8}$'
    task: '\operatorname{tg}\frac{\pi}{8} = \frac{\sin\frac{\pi}{4}}{1 + \cos\frac{\pi}{4}}'
    idea: 'Podstawiamy $\alpha = \frac{\pi}{8}$ do tożsamości z (a): wtedy $2\alpha = \frac{\pi}{4}$, a dla tego kąta znamy $\sin\frac{\pi}{4} = \cos\frac{\pi}{4} = \frac{\sqrt{2}}{2}$. Na końcu usuwamy pierwiastek z mianownika.'
    steps:
      - eq: '\operatorname{tg}\frac{\pi}{8} = \frac{\frac{\sqrt{2}}{2}}{1 + \frac{\sqrt{2}}{2}}'
        op: 'Mnożymy licznik i mianownik przez $2$'
        why: 'Ułamek nie zmienia wartości, gdy licznik i mianownik pomnożymy przez tę samą liczbę – a dwójka usuwa piętrowe ułamki.'
      - eq: '\operatorname{tg}\frac{\pi}{8} = \frac{\sqrt{2}}{2 + \sqrt{2}}'
        op: 'Mnożymy licznik i mianownik przez $2 - \sqrt{2}$'
        why: 'W mianowniku powstanie $(2 + \sqrt{2})(2 - \sqrt{2}) = 2^2 - (\sqrt{2})^2$ – różnica kwadratów, w której pierwiastek znika.'
      - eq: '\operatorname{tg}\frac{\pi}{8} = \frac{\sqrt{2}(2 - \sqrt{2})}{(2 + \sqrt{2})(2 - \sqrt{2})}'
        op: 'Wymnażamy licznik i mianownik'
        why: 'W liczniku rozdzielność: $\sqrt{2} \cdot 2 - \sqrt{2} \cdot \sqrt{2} = 2\sqrt{2} - 2$, bo $\sqrt{2} \cdot \sqrt{2} = 2$. W mianowniku $4 - 2 = 2$.'
      - eq: '\operatorname{tg}\frac{\pi}{8} = \frac{2\sqrt{2} - 2}{2}'
        op: 'Dzielimy każdy składnik licznika przez $2$'
    final: '\operatorname{tg}\frac{\pi}{8} = \sqrt{2} - 1'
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
- **Praca w dwie strony:** świadomie dobieraj jedną z trzech postaci $\cos 2\alpha$ (np. aby skrócić jedynkę w wyrażeniu $1 + \cos 2\alpha$). Równie ważna w dowodach i równaniach jest umiejętność zwijania wyrażeń od prawej strony do lewej.
