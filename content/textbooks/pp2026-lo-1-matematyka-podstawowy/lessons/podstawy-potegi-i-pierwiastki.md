---
title: "Potęgi, pierwiastki i łączenie wszystkiego w jednym wzorze"
requirements: ["I.1", "I.3", "I.4"]
minutes: 40
status: szkic
goals:
  - przypomnisz sobie sens potęgowania i odróżnisz raz na zawsze $(-2)^2$ od $-2^2$,
  - zrozumiesz pierwiastek jako odwrotne pytanie do potęgowania i odczytasz stopień pierwiastka,
  - opanujesz „metodę cebuli”, czyli spokojne rozplątywanie wyrażeń łączących nawiasy, ułamki, potęgi i pierwiastki,
  - unikniesz dwóch najsłynniejszych błędów z sumą pod potęgą i pod pierwiastkiem.
keywords: [potęga, wykładnik, podstawa potęgi, pierwiastek, kolejność działań, wyrażenia złożone]
---

## Potęgowanie bez zgadywania

Potęgi i pierwiastki pojawiają się w technologii, finansach i geometrii. Pamięć komputera liczy się potęgami dwójki ($2^{10} = 1024$ bajty to kilobajt), odsetki na lokacie rosną potęgowo, a odległość w linii prostej na mapie lub w grze 3D wyznacza się pierwiastkiem ze wzoru Pitagorasa.

Zrozumienie, co dokładnie oznaczają zapisy $2^5$, $(-2)^2$, $-2^2$ i $\sqrt{25}$, usuwa najczęstsze pomyłki rachunkowe. Odblokowuje też swobodną pracę z trudniejszymi tematami klasy pierwszej: logarytmami, równaniami i wzorami z fizyki.

```recap
title: Zanim zaczniesz – szybka powtórka
prompt: Ta lekcja korzysta z kolejności działań, nawiasów i kilku podstawowych symboli. Jeśli potrzebujesz odświeżenia, otwórz wybraną kartę.
tabs:
  - label: Kolejność działań i nawiasy
    text: 'Najpierw liczymy wnętrza nawiasów, potem potęgi i pierwiastki, następnie mnożenie i dzielenie (od lewej), a na końcu dodawanie i odejmowanie. Kreska ułamkowa działa jak ukryty nawias wokół licznika i mianownika.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc
    linkLabel: Otwórz lekcję o nawiasach i kolejności działań
  - label: Podstawowe symbole we wzorach
    text: 'Znak $\neq$ oznacza „jest różne od” (np. $a \neq 0$ znaczy, że liczba $a$ nie może być zerem). Litera $a$ we wzorze to miejsce na dowolną liczbę spełniającą podany warunek.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-znaki-i-wzory
    linkLabel: Otwórz słownik znaków matematycznych
```

Zapis $2^5$ składa się z dwóch liczb o bardzo konkretnych rolach:

- duża liczba na dole ($2$) to **podstawa** – mówi, **co** mnożymy,
- mała liczba u góry ($5$) to **wykładnik** – dla **liczb naturalnych** (czyli całkowitych liczb dodatnich: $1, 2, 3, \dots$) mówi, **ile razy** mnożymy podstawę przez samą siebie.

Zatem $2^5$ to **iloczyn** (wynik mnożenia) pięciu dwójek ($2 \cdot 2 \cdot 2 \cdot 2 \cdot 2$), czyli $32$. Częsty błąd w pośpiechu to pomnożenie $2 \cdot 5 = 10$ – unikniesz go, jeśli zawsze przeczytasz $2^5$ jako „pięć dwójek pomnożonych przez siebie”.

Warto też mieć pod ręką trzy krótkie zasady, które w liceum pojawiają się bez przerwy (ich pełne wyprowadzenie znajdziesz w lekcji [Potęgi i pierwiastki: od mnożenia do wykładników ułamkowych](/lekcja/pp2026-lo-1-matematyka-podstawowy/potegi-i-pierwiastki)):

- $a^1 = a$ (jedna kopia liczby to po prostu ta liczba),
- $a^0 = 1$ dla każdego $a \neq 0$, czyli różnego od zera (np. $7^0 = 1$, $1000^0 = 1$),
- $a^{-1} = \frac{1}{a}$ (minus w wykładniku daje **odwrotność** liczby, czyli zamienia ją w ułamek $\frac{1}{a}$, a **nie** robi z niej liczby ujemnej!).

Skąd się biorą te trzy zasady, widać najlepiej na drabinie potęg: każdy szczebel w górę to mnożenie przez podstawę, a każdy w dół – dzielenie.

```scene
model: matematyka/drabina-poteg
title: Drabina potęg dwójki
caption: Przesuwaj suwak wykładnika. Klocki obok pokazują, ile wynosi potęga.
height: 520
params: { a: 2, kmin: -3, kmax: 5 }
controls:
  - { id: k, label: Wykładnik, type: slider, min: -3, max: 5, step: 1, value: 5 }
steps:
  - title: Pięć dwójek
    text: '$2^5$ to pięć dwójek pomnożonych przez siebie: $2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32$ klocki. Nie $2 \cdot 5 = 10$!'
    focus: klocki
    state: { k: 5 }
  - title: Szczebel w dół
    text: 'Zejście o szczebel to dzielenie przez $2$: z $32$ klocków zostaje $16$, bo $2^4 = 16$.'
    focus: w-dol
    state: { k: 4 }
  - title: Jedna kopia
    text: '$2^1 = 2$ – jedna dwójka to po prostu dwójka.'
    focus: szczebel
    state: { k: 1 }
  - title: Wykładnik zero
    text: 'Jeszcze szczebel niżej: $2 : 2 = 1$. Dlatego $2^0 = 1$ – i tak samo dla każdej podstawy różnej od zera.'
    focus: jedynka
    state: { k: 0 }
  - title: Minus w wykładniku
    text: 'Schodzimy dalej i dalej dzielimy: $2^{-1} = \frac{1}{2}$, pół klocka. Minus w wykładniku **odwraca** liczbę, nie robi jej ujemną.'
    focus: klocki
    state: { k: -1 }
  - title: Coraz mniejsze, ale dodatnie
    text: '$2^{-3} = \frac{1}{8}$ – jedna ósma klocka. Na drabinie potęg dwójki nie ma ani zera, ani liczb ujemnych.'
    focus: klocki
    state: { k: -3 }
parts:
  - id: szczebel
    name: Tu jesteś
    text: 'Szczebel o numerze $k$ to potęga $2^k$. Numer szczebla to wykładnik.'
  - id: w-gore
    name: Szczebel w górę
    text: 'Krok w górę to mnożenie przez podstawę: $2^{k+1} = 2^k \cdot 2$.'
  - id: w-dol
    name: Szczebel w dół
    text: 'Krok w dół to dzielenie przez podstawę: $2^{k-1} = 2^k : 2$.'
  - id: jedynka
    name: Szczebel zerowy
    text: 'Tu stoi $2^0 = 1$. Nad nim są liczby większe od $1$, pod nim ułamki.'
  - id: klocki
    name: Klocki
    text: 'Wartość potęgi. Klocek ma zawsze ten sam rozmiar, więc widać, jak liczba rośnie dwa razy przy każdym szczeblu w górę.'
```

## Najbardziej podstępna pułapka: (−2)² kontra −2²

Te dwa zapisy wyglądają niemal identycznie, ale dają **przeciwne wyniki**! Dlaczego?

Zasada jest absolutnie żelazna: **wykładnik działa wyłącznie na to, co stoi bezpośrednio przed nim.** Drugą potęgę liczby nazywamy jej **kwadratem** (bo pole kwadratu o boku $a$ wynosi $a \cdot a = a^2$).

- W zapisie **$(-2)^2$** bezpośrednio przed dwójką u góry stoi **cały nawias**. Podnosimy więc do kwadratu całą liczbę ujemną razem z minusem – iloczyn $(-2) \cdot (-2)$ daje $+4$.
- W zapisie **$-2^2$** bezpośrednio przed dwójką u góry stoi **tylko sama cyfra $2$**, bez minusa! Minus czeka z przodu tak jak w zapisie $-(2^2)$ – najpierw liczymy $2 \cdot 2 = 4$, a dopiero potem dopisujemy minus, otrzymując $-4$.

```derivation
title: '$(-2)^2$ kontra $-2^2$'
idea: 'Kwadrat to liczba pomnożona przez samą siebie, a wykładnik działa tylko na to, co stoi tuż przed nim. Rozpisujemy oba zapisy jako mnożenie i patrzymy, czy minus jest w środku, czy czeka na zewnątrz.'
parts:
  - label: 'a) minus w nawiasie'
    task: '(-2)^2'
    steps:
      - eq: '(-2)^2'
        op: 'Rozpisujemy kwadrat jako mnożenie'
        why: 'Tuż przed wykładnikiem stoi nawias, więc do kwadratu idzie cała liczba $-2$, razem z minusem.'
      - eq: '(-2) \cdot (-2)'
        op: 'Mnożymy dwie liczby ujemne'
        why: 'Minus razy minus daje plus: każdy minus to mnożenie przez $-1$, czyli odwrócenie znaku, a dwa odwrócenia wracają do plusa.'
    final: '(-2)^2 = 4'
  - label: 'b) minus przed potęgą'
    task: '-2^2'
    steps:
      - eq: '-2^2'
        op: 'Zapisujemy jawnie, na co działa wykładnik'
        why: 'Tuż przed wykładnikiem stoi sama dwójka – minus jest poza zasięgiem potęgi. Najpierw liczymy potęgę, a minus czeka z przodu na jej gotowy wynik.'
      - eq: '-(2 \cdot 2)'
        op: 'Liczymy iloczyn: $2 \cdot 2 = 4$, minus zostaje przed nim'
    final: '-2^2 = -4'
result: 'Jeden nawias zmienia znak wyniku: $(-2)^2 = 4$, natomiast $-2^2 = -4$.'
```

```scene
model: matematyka/kolejnosc-dzialan
title: (−2)² kontra −2² w pudełkach
caption: Suwak liczy kolejne działania w obu wyrażeniach naraz. Zobacz, co leży w pudełku z potęgą.
height: 420
params: { wyrazenie: pulapka }
controls:
  - { id: krok, label: Policzone działania, type: slider, min: 0, max: 3, step: 1, value: 0 }
  - { id: rozpakuj, label: Rozpakuj potęgę, type: toggle }
steps:
  - title: Co stoi przed wykładnikiem?
    text: 'Po lewej w pudełku potęgi leży **cały nawias** $(-2)$. Po prawej leży w nim **tylko dwójka** – minus czeka na zewnątrz.'
    focus: wykladnik
    state: { krok: 0, rozpakuj: false }
  - title: Rozpakuj potęgi
    text: 'Po lewej mnożymy $(-2) \cdot (-2)$, po prawej tylko $2 \cdot 2$.'
    state: { krok: 0, rozpakuj: true }
  - title: Najpierw potęgi
    text: 'Obie potęgi dają $4$. Ale po prawej został jeszcze minus przed pudełkiem.'
    focus: minus
    state: { krok: 2, rozpakuj: false }
  - title: Przeciwne wyniki
    text: 'Minus działa dopiero na wynik potęgi: $-2^2 = -4$, a $(-2)^2 = 4$.'
    focus: wynik
    state: { krok: 3 }
parts:
  - id: wykladnik
    name: Wykładnik
    text: Działa wyłącznie na to, co stoi bezpośrednio przed nim – na całe pudełko z podstawą.
  - id: minus
    name: Minus przed potęgą
    text: 'W zapisie $-2^2$ minus nie jest w pudełku potęgi. Zmienia znak dopiero gotowego wyniku: $-(2^2)$.'
  - id: wynik
    name: Co już policzono
    text: Ostatni krok i to, co liczymy teraz.
```

```callout
kind: uwaga
title: Sprawdź, czy minus siedzi w nawiasie!
text: 'Jeśli wstawiasz liczbę ujemną (na przykład $x = -3$) do wzoru $x^2$, **zawsze bierz ją w nawias**: $(-3)^2 = 9$. Natomiast zapis $-x^2$ dla $x = -3$ oznacza $-((-3)^2) = -9$. Ten jeden nawias ratuje mnóstwo punktów na każdym sprawdzianie.'
```

## Pierwiastek: pytanie w odwrotną stronę

Znak pierwiastka $\sqrt{\phantom{a}}$ oznacza jedno krótkie pytanie odwrotne do potęgowania. Mała liczba w daszku ($\sqrt[n]{\phantom{a}}$) to **stopień pierwiastka** – mówi, do której potęgi trzeba podnieść wynik, żeby wrócić do liczby pod daszkiem (przy stopniu $2$ dwójki się nie pisze).

- **$\sqrt{25}$** (**pierwiastek kwadratowy**, czyli drugiego stopnia): *„Jaka **nieujemna** liczba (czyli dodatnia albo równa zero) podniesiona do kwadratu daje $25$?”* Odpowiedź to wyłącznie **$5$** (nigdy $-5$, mimo że $(-5)^2$ też daje $25$).
- **$\sqrt[3]{8}$** (**pierwiastek sześcienny**, czyli trzeciego stopnia): *„Jaka liczba podniesiona do trzeciej potęgi daje $8$?”* Odpowiedź: **$2$**, bo $2^3 = 8$.
- **$\sqrt[3]{-8}$**: *„Jaka liczba podniesiona do trzeciej potęgi daje $-8$?”* Odpowiedź: **$-2$**, bo $(-2) \cdot (-2) \cdot (-2) = -8$.

Zwróć uwagę na ważną rzecz: **daszek pierwiastka działa jak ukryty nawias!** Jeśli pod daszkiem stoi działanie, jak w $\sqrt{9 + 16}$, najpierw obliczasz całe wnętrze pod daszkiem ($\sqrt{25} = 5$).

## Jak połączyć nawiasy, potęgi, pierwiastki i ułamki w jednym wyrażeniu?

Kiedy widzisz długi, skomplikowany zapis z ułamkiem, nawiasem, potęgą i pierwiastkiem naraz, nie próbuj go „ogarnąć jednym spojrzeniem”. Zastosuj spokojną **metodę cebuli** – obieraj wyrażenie warstwa po warstwie od środka na zewnątrz.

Zobaczmy to na żywo na przykładzie, który na pierwszy rzut oka wygląda groźnie:

```derivation
title: 'Przykład – metoda cebuli'
task: '\frac{3 \cdot (5 - 2)^2 - \sqrt{9 + 16}}{-2^2 + 9}'
idea: 'Obieramy wyrażenie warstwa po warstwie, od środka: wnętrza nawiasów i pierwiastków → potęgi i pierwiastki → mnożenie → dodawanie i odejmowanie. Kreska ułamkowa to ukryty nawias wokół góry i dołu, więc dzielimy na samym końcu.'
steps:
  - eq: '\frac{3 \cdot (5 - 2)^2 - \sqrt{9 + 16}}{-2^2 + 9}'
    op: 'Warstwa 1: środek nawiasu i wnętrze pierwiastka'
    why: 'Nawias i daszek pierwiastka to zamknięte paczki. Zanim coś podniesiemy do kwadratu albo spierwiastkujemy, musimy wiedzieć, co to jest: $5 - 2 = 3$ oraz $9 + 16 = 25$.'
  - eq: '\frac{3 \cdot 3^2 - \sqrt{25}}{-2^2 + 9}'
    op: 'Warstwa 2: potęgi i pierwiastek (uwaga na $-2^2$!)'
    why: '$3^2 = 3 \cdot 3 = 9$, a $\sqrt{25} = 5$, bo $5^2 = 25$. W mianowniku tuż przed wykładnikiem stoi sama dwójka, więc $-2^2 = -(2 \cdot 2) = -4$ – minus czeka na wynik potęgi.'
  - eq: '\frac{3 \cdot 9 - 5}{-4 + 9}'
    op: 'Warstwa 3: mnożenie w liczniku, $3 \cdot 9 = 27$'
    why: '$3 \cdot 9$ to jedna paczka (trzy dziewiątki) – mnożenie wiąże mocniej niż odejmowanie, więc liczymy je wcześniej.'
  - eq: '\frac{27 - 5}{-4 + 9}'
    op: 'Warstwa 4: osobno cały licznik i cały mianownik'
    why: 'Kreska ułamkowa to ukryty nawias: dzielić możemy dopiero wtedy, gdy góra ($27 - 5 = 22$) i dół ($-4 + 9 = 5$) są gotowe.'
  - eq: '\frac{22}{5}'
    op: 'Na końcu kreska: dzielimy $22 : 5$'
    why: '$22 = 20 + 2$. Dwadzieścia podzielone przez $5$ daje $4$ i zostają $2$ piąte: $4\frac{2}{5} = 4{,}4$.'
final: '\frac{3 \cdot (5 - 2)^2 - \sqrt{9 + 16}}{-2^2 + 9} = \frac{22}{5} = 4{,}4'
```

Te same warstwy możesz obejrzeć jako pudełka, które po kolei zamieniają się w liczby.

```scene
model: matematyka/kolejnosc-dzialan
title: Metoda cebuli w pudełkach
caption: Klikaj podświetlone pudełko albo przesuwaj suwak – po jednym działaniu naraz. Przełącznik pokazuje ukryte nawiasy.
height: 460
params: { wyrazenie: cebula }
controls:
  - { id: krok, label: Policzone działania, type: slider, min: 0, max: 10, step: 1, value: 0 }
  - { id: nawiasy, label: Pokaż ukryte nawiasy, type: toggle }
steps:
  - title: Cebula z pudełek
    text: 'Każde działanie to pudełko w pudełku. Licznik, mianownik i wnętrze pierwiastka to osobne paczki – kreska i daszek działają jak ukryte nawiasy.'
    focus: paczka
    state: { krok: 0, nawiasy: true }
  - title: 'Warstwa 1: środki paczek'
    text: 'Najpierw nawias $5 - 2 = 3$ i wnętrze pierwiastka $9 + 16 = 25$.'
    focus: nastepne
    state: { krok: 2, nawiasy: false }
  - title: 'Warstwa 2: potęgi i pierwiastki'
    text: '$3^2 = 9$, $\sqrt{25} = 5$ i $2^2 = 4$. Minus przed $2^2$ działa dopiero na wynik: $-4$.'
    focus: nastepne
    state: { krok: 6 }
  - title: 'Warstwa 3: mnożenie'
    text: 'W liczniku $3 \cdot 9 = 27$.'
    state: { krok: 7 }
  - title: 'Warstwa 4: dodawanie i odejmowanie'
    text: 'Licznik: $27 - 5 = 22$. Mianownik: $-4 + 9 = 5$.'
    state: { krok: 9 }
  - title: Na końcu kreska
    text: 'Dzielimy całą górę przez cały dół: $22 : 5 = 4{,}4$.'
    focus: wynik
    state: { krok: 10 }
parts:
  - id: paczka
    name: Całe wyrażenie
    text: Największe pudełko. Jego wartość poznasz na samym końcu.
  - id: kreska
    name: Kreska ułamkowa
    text: Ukryty nawias wokół całego licznika i całego mianownika. Dzielimy dopiero wtedy, gdy oba są gotowe.
  - id: nawias
    name: Nawias
    text: Najwyższe piętro kolejności działań – jego wnętrze liczymy jako pierwsze.
  - id: wykladnik
    name: Wykładnik
    text: Potęga działa na to, co stoi bezpośrednio przed nią.
  - id: nastepne
    name: Następne działanie
    text: Kliknij podświetlone pudełko, żeby je policzyć.
  - id: wynik
    name: Co już policzono
    text: Ostatni krok, to, co liczymy teraz, i powód.
```

## Dwie rzeczy, których NIE WOLNO rozdzielać

Mnożenie i dzielenie świetnie dogadują się z potęgami i pierwiastkami: $(a \cdot b)^2 = a^2 \cdot b^2$ oraz $\sqrt{a \cdot b} = \sqrt{a} \cdot \sqrt{b}$. Ale **dodawanie i odejmowanie NIE dają się tak rozdzielić!**

Gdy kiedykolwiek zawahasz się na sprawdzianie, czy coś wolno rozdzielić, zrób **3-sekundowy test na liczbach $3$ i $4$**:

| pokusa (BŁĄD!) | test na prostych liczbach | wniosek |
|---|---|---|
| $(a + b)^2 \stackrel{?}{=} a^2 + b^2$ | dla $3$ i $4$: $(3 + 4)^2$ to $7^2 = 49$, ale $3^2 + 4^2$ to $9 + 16 = 25$ ($49 \neq 25$) | **Nie wolno!** Zawsze policz nawias albo użyj gotowego wzoru na kwadrat sumy: $(a + b)^2 = a^2 + 2ab + b^2$. |
| $\sqrt{a + b} \stackrel{?}{=} \sqrt{a} + \sqrt{b}$ | dla $9$ i $16$: $\sqrt{9 + 16}$ to $\sqrt{25} = 5$, ale $\sqrt{9} + \sqrt{16}$ to $3 + 4 = 7$ ($5 \neq 7$) | **Nie wolno!** Najpierw dodaj liczby pod pierwiastkiem. |

```callout
kind: wskazowka
title: Trik z podstawianiem małych liczb działa zawsze!
text: 'Jeśli podczas zadania nie masz pewności, czy jakieś przekształcenie ze wzoru jest legalne, podstaw w głowie małe, proste liczby (np. $2$ i $3$ albo $9$ i $16$). Jeśli obie strony dają inny wynik choćby dla jednej pary liczb, to przekształcenie jest na pewno błędne.'
```

## Fiszki i ćwiczenia

```flashcards
title: Szybki przegląd podstaw
cards:
  - { front: 'Czym różni się $(-3)^2$ od $-3^2$?', back: 'W $(-3)^2$ mnożymy $(-3) \cdot (-3)$, co daje $9$. W $-3^2$ minus czeka przed kwadratem $3^2 = 9$, więc wynik to $-9$.' }
  - { front: 'Czy $\sqrt{9 + 16}$ równa się $\sqrt{9} + \sqrt{16}$?', back: 'Nie! Najpierw dodajemy pod daszkiem: $\sqrt{9 + 16}$ to $\sqrt{25} = 5$, natomiast $\sqrt{9} + \sqrt{16}$ daje $3 + 4 = 7$.' }
  - { front: 'Co robi minus w wykładniku, np. $5^{-1}$?', back: 'Odwraca liczbę: $5^{-1} = \frac{1}{5}$. Nie zmienia znaku wyniku na ujemny!' }
  - { front: 'W jakiej kolejności liczymy wyrażenie z ułamkiem, nawiasem, potęgą i mnożeniem?', back: 'Od środka na zewnątrz: wnętrza nawiasów i pierwiastków → potęgi i pierwiastki → mnożenie i dzielenie → dodawanie i odejmowanie → na końcu kreska ułamkowa.' }
```

```reveal
title: 'Zadanie: Rozplącz metodą cebuli'
prompt: |
  Oblicz wartość wyrażenia:

  $$
  2 \cdot (-3)^2 - 3^2 + \sqrt{100 - 36}
  $$
hint: 'Zwróć uwagę na różnicę między $(-3)^2$ a $-3^2$ oraz policz najpierw odejmowanie pod pierwiastkiem.'
idea: 'Warstwa po warstwie: wnętrze pierwiastka → potęgi i pierwiastek → mnożenie → odejmowanie i dodawanie od lewej. Przy każdej potędze sprawdzamy, czy minus stoi w nawiasie.'
steps:
  - eq: '2 \cdot (-3)^2 - 3^2 + \sqrt{100 - 36}'
    op: 'Liczymy pod pierwiastkiem: $100 - 36 = 64$'
    why: 'Daszek pierwiastka to ukryty nawias: pierwiastek bierzemy z całego wnętrza, więc najpierw musi ono stać się jedną liczbą.'
  - eq: '2 \cdot (-3)^2 - 3^2 + \sqrt{64}'
    op: 'Potęgi i pierwiastek'
    why: 'W $(-3)^2$ minus siedzi w nawiasie, więc idzie do kwadratu: $(-3) \cdot (-3) = 9$. W $-3^2$ potęga dotyczy samej trójki: $3^2 = 9$, a minus przed nią zostaje jako odejmowanie. $\sqrt{64} = 8$, bo $8^2 = 64$.'
  - eq: '2 \cdot 9 - 9 + 8'
    op: 'Mnożenie przed odejmowaniem: $2 \cdot 9 = 18$'
    why: '$2 \cdot 9$ to dwie dziewiątki – jedna paczka, którą trzeba policzyć, zanim zaczniemy odejmować i dodawać.'
  - eq: '18 - 9 + 8'
    op: 'Odejmowanie i dodawanie po kolei od lewej'
    why: 'Odejmowanie i dodawanie mają równe prawa, więc idziemy w kolejności zapisu. Gdyby najpierw dodać $9 + 8$, odjęlibyśmy także ósemkę, która ma być dodana – wyszłoby $1$ zamiast $17$.'
  - eq: '9 + 8'
final: '2 \cdot (-3)^2 - 3^2 + \sqrt{100 - 36} = 17'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Ile wynosi $(-5)^2 - 5^2$?'
    options:
      - text: '$0$'
        correct: true
      - text: '$50$'
        feedback: 'Pierwszy składnik to $(-5)^2 = 25$. Drugi to odejmowanie $5^2 = 25$. Zatem $25 - 25 = 0$.'
      - text: '$-50$'
  - question: 'Ile wynosi $-4^2 + (-4)^2$?'
    options:
      - text: '$0$'
        correct: true
      - text: '$32$'
        feedback: '$-4^2$ bez nawiasu daje $-16$, a $(-4)^2$ z nawiasem daje $+16$. Ich suma to $-16 + 16 = 0$.'
      - text: '$-32$'
  - question: 'Ile wynosi wartość wyrażenia $\sqrt{3^2 + 4^2}$?'
    options:
      - text: '$5$'
        correct: true
      - text: '$7$'
        feedback: 'Nie wolno osobno znosić pierwiastka i kwadratów w dodawaniu! Najpierw liczymy środek: $9 + 16 = 25$, a potem $\sqrt{25} = 5$.'
      - text: '$25$'
  - question: 'Ile wynosi $2 + 3 \cdot 2^3$?'
    options:
      - text: '$26$'
        correct: true
      - text: '$218$'
        feedback: 'Potęga $2^3$ dotyczy tylko dwójki, a nie iloczynu $3 \cdot 2$! Najpierw $2^3 = 8$, potem $3 \cdot 8 = 24$, i na końcu $2 + 24 = 26$.'
      - text: '$40$'
```

## Podsumowanie

- **Wykładnik działa tylko na to, co stoi bezpośrednio przed nim** – dlatego $(-2)^2 = 4$, ale $-2^2 = -4$.
- **Pierwiastek** zadaje odwrotne pytanie do potęgowania, a jego daszek działa jak ukryty nawias.
- Złożone wyrażenia rozplątuj **metodą cebuli**: wnętrza nawiasów i pierwiastków → potęgi i pierwiastki → mnożenie i dzielenie → dodawanie i odejmowanie.

- Nie wolno rozdzielać potęg ani pierwiastków nad dodawaniem i odejmowaniem – w razie wątpliwości zrób 3-sekundowy test na małych liczbach.
- W ostatniej lekcji z podstaw przetłumaczymy na ludzki język wszystkie symbole ze wzorów: [Dziwne znaki i litery we wzorach: słownik języka matematyki](/lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-znaki-i-wzory).
