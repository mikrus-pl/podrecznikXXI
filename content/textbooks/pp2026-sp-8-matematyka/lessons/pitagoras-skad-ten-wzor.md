---
title: "Twierdzenie Pitagorasa: skąd się bierze a² + b² = c²?"
requirements: ["kl7-8.3.4", "kl7-8.5.3.a"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz intuicyjnie za pomocą układanki, dlaczego w trójkącie prostokątnym zachodzi $a^2 + b^2 = c^2$,'
  - 'obliczysz brakujący bok trójkąta prostokątnego (przeciwprostokątną lub przyprostokątną), także gdy wynik zawiera pierwiastek,'
  - 'zastosujesz twierdzenie odwrotne do twierdzenia Pitagorasa, aby na podstawie długości boków rozstrzygnąć, czy trójkąt jest prostokątny.'
keywords: [twierdzenie Pitagorasa, trójkąt prostokątny, przyprostokątna, przeciwprostokątna, trójki pitagorejskie, twierdzenie odwrotne]
---

## Sznur z dwunastoma węzłami nad Nilem

Ponad cztery tysiące lat temu Nil każdej wiosny wylewał i zamazywał granice pól uprawnych w starożytnym Egipcie. Kiedy woda opadała, trzeba było na nowo wytyczyć prostokątne działki. Egipscy mierniczowie nie nosili ze sobą gigantycznych metalowych ekierek – wystarczał im zwykły sznur, na którym zawiązali **12 węzłów** w idealnie równych odstępach (tworzących pętlę z 12 jednakowych odcinków).

Wbijali w ziemię trzy kołki tak, aby boki trójkąta utworzonego przez napięty sznur miały długości **3**, **4** i **5** odcinków ($3 + 4 + 5 = 12$). W narożniku między bokami o długości 3 i 4 zawsze – jak za dotknięciem czarodziejskiej różdżki – powstawał idealny **kąt prosty** ($90^\circ$).

Dlaczego trójka liczb $3, 4, 5$ działa za każdym razem, a na przykład $3, 4, 6$ już nie? Sprawdźmy kwadraty tych liczb: $3^2 = 9$, $4^2 = 16$, $5^2 = 25$. Zauważ, że $9 + 16 = 25$! To nie przypadek – to jedno z najsłynniejszych odkryć w historii matematyki.

## Przyprostokątne i przeciwprostokątna

Zanim przejdziemy do dowodu, uporządkujmy nazwy boków trójkąta prostokątnego. W każdym takim trójkącie jeden kąt ma miarę $90^\circ$ (oznaczamy go małym kwadracikiem albo łukiem z kropką).

- **Przyprostokątne** ($a$ i $b$) to dwa boki, które **dotykają** kąta prostego (tworzą jego ramiona).
- **Przeciwprostokątna** ($c$) to bok, który leży **naprzeciwko** kąta prostego. Jest zawsze **najdłuższym** bokiem trójkąta prostokątnego!

```callout
kind: wskazowka
title: Jak w sekundę wskazać przeciwprostokątną?
text: 'Narysuj w myśli strzałkę wychodzącą ze znaczka kąta prostego w stronę wnętrza trójkąta. Strzałka zawsze wskaże dokładnie **przeciwprostokątną** – nawet wtedy, gdy trójkąt leży przekrzywiony albo „do góry nogami”!'
```

## Układanka, z której rodzi się twierdzenie Pitagorasa

Twierdzenie Pitagorasa można zapamiętać jako wzór $a^2 + b^2 = c^2$, ale znacznie lepiej **zobaczyć** je na własne oczy. Czym właściwie jest $a^2$? To pole kwadratu o boku $a$! Podobnie $b^2$ to pole kwadratu o boku $b$, a $c^2$ to pole kwadratu o boku $c$.

Weź dwa identyczne duże kwadraty, każdy o boku $a + b$, oraz **cztery jednakowe trójkąty prostokątne** o przyprostokątnych $a$, $b$ i przeciwprostokątnej $c$. Ułóż te cztery trójkąty w obu dużych kwadratach na dwa różne sposoby!

```scene
model: matematyka/pitagoras-ukladanka
title: Układanka Pitagorasa
caption: 'Cztery jednakowe trójkąty prostokątne w kwadracie o boku $a + b$. Suwak „Przesuń trójkąty” przesuwa je bez obracania.'
height: 460
params: { tryb: ukladanka }
controls:
  - { id: a, label: Przyprostokątna a, type: slider, min: 1, max: 8, step: 1, value: 3 }
  - { id: b, label: Przyprostokątna b, type: slider, min: 1, max: 8, step: 1, value: 4 }
  - { id: przesun, label: Przesuń trójkąty, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
steps:
  - title: Cztery narożniki
    text: 'Duży kwadrat ma bok $a + b$. W każdym narożniku leży taki sam trójkąt prostokątny o przyprostokątnych $a$, $b$ i przeciwprostokątnej $c$ (jasnozielona krawędź). W środku zostaje puste pole.'
    state: { a: 3, b: 4, przesun: 0, pokaz: 0, katy: false }
  - title: Puste pole jest kwadratem
    text: 'Każdy bok pustego pola to przeciwprostokątna $c$. Na krawędzi dużego kwadratu spotykają się kąty $\alpha$ i $\beta$, które razem dają $90^\circ$ – dla kąta pustego pola zostaje $180^\circ - 90^\circ = 90^\circ$. Puste pole to kwadrat o polu $c^2$.'
    state: { a: 3, b: 4, przesun: 0, pokaz: 1, katy: true }
  - title: Pierwszy trójkąt zjeżdża po skosie
    text: 'Trójkąt z prawego górnego narożnika zsuwa się do trójkąta z lewego dolnego narożnika. Razem tworzą prostokąt $a \times b$. Trójkąt się nie obraca i nie zmienia.'
    state: { a: 3, b: 4, przesun: 33, pokaz: 2, katy: false }
  - title: Dwa prostokąty
    text: 'Dwa pozostałe trójkąty też się przesuwają – jeden w górę, drugi w prawo – i łączą w drugi prostokąt $a \times b$. Teraz puste są **dwa** kwadraty: o boku $a$ i o boku $b$.'
    state: { a: 3, b: 4, przesun: 100, pokaz: 2, katy: false }
  - title: Porównanie pustych pól
    text: 'Duży kwadrat jest ten sam i trójkąty są te same, więc pustego miejsca jest tyle samo, co na początku. Wtedy było to $c^2$, teraz $a^2 + b^2$. Stąd $a^2 + b^2 = c^2$. Cofnij suwak i sprawdź jeszcze raz.'
    state: { a: 3, b: 4, przesun: 100, pokaz: 2, katy: false }
  - title: Twoja kolej
    text: 'Zmień $a$ i $b$, a potem przesuń trójkąty. Układanka działa dla każdego trójkąta prostokątnego, nie tylko dla $3$, $4$, $5$.'
    state: { a: 2, b: 5, przesun: 0, pokaz: 2, katy: false }
parts:
  - id: duzy-kwadrat
    name: Duży kwadrat
    text: 'Ma bok $a + b$, czyli pole $(a + b)^2$. W obu układach jest ten sam.'
  - id: trojkaty
    name: Cztery trójkąty
    text: 'Jednakowe trójkąty prostokątne o przyprostokątnych $a$ i $b$. Każdy ma pole $\frac{1}{2}ab$.'
  - id: puste-c
    name: Puste pole w układzie pierwszym
    text: 'Kwadrat o boku $c$ – jego boki to przeciwprostokątne czterech trójkątów.'
  - id: puste-ab
    name: Puste pola w układzie drugim
    text: 'Dwa kwadraty: o boku $a$ i o boku $b$. Widać je, gdy suwak dojdzie do końca.'
  - id: rachunek
    name: Rachunek
    text: 'Puste pole to pole dużego kwadratu bez czterech trójkątów. Nie zależy od tego, jak trójkąty leżą.'
```

```steps
title: Dowód układankowy twierdzenia Pitagorasa
steps:
  - icon: '🟦'
    title: 'Układ 1: cztery narożniki'
    text: 'W pierwszym dużym kwadracie (o boku $a + b$) kładziemy po jednym trójkącie w każdym z czterech narożników tak, aby na każdym boku dużego kwadratu stykały się odcinek $a$ i odcinek $b$. W samym środku zostaje pusty czworokąt o czterech bokach długości $c$.'
  - icon: '📐'
    title: 'Dlaczego puste pole w środku jest kwadratem?'
    text: 'Kąty ostre $\alpha$ i $\beta$ trójkąta prostokątnego dają razem $90^\circ$ (bo $180^\circ - 90^\circ = 90^\circ$). Na krawędzi dużego kwadratu spotykają się $\alpha$, kąt pustego pola i $\beta$, tworząc kąt półpełny $180^\circ$. Zatem kąt pustego pola to $180^\circ - 90^\circ = 90^\circ$! Puste pole w środku to **kwadrat o polu $c^2$**.'
  - icon: '🧩'
    title: 'Układ 2: dwa prostokąty'
    text: 'W drugim identycznym dużym kwadracie (też o boku $a + b$) przesuwamy te same cztery trójkąty i łączymy je w pary – powstają dwa prostokąty o wymiarach $a \times b$. Tym razem zostają **dwa** puste kwadraty: mniejszy o boku $a$ (pole **$a^2$**) oraz większy o boku $b$ (pole **$b^2$**).'
  - icon: '✨'
    title: 'Porównanie pustych pól'
    text: 'Oba duże kwadraty mają dokładnie takie samo pole $(a + b)^2$. W obu z nich czterokrotnie zakryto tyle samo miejsca tymi samymi czterema trójkątami. Dlatego pozostałe puste pola muszą być sobie równe: **$a^2 + b^2 = c^2$**!'
done: Widzę, skąd bierze się ten wzór!
```

```callout
kind: definicja
title: Twierdzenie Pitagorasa
text: 'W każdym trójkącie prostokątnym **suma pól kwadratów zbudowanych na przyprostokątnych jest równa polu kwadratu zbudowanego na przeciwprostokątnej**. Jeśli przyprostokątne mają długości $a$ i $b$, a przeciwprostokątna ma długość $c$, to zachodzi równość: $a^2 + b^2 = c^2$.'
```

```scene
model: matematyka/pitagoras-ukladanka
title: Kwadraty na bokach trójkąta prostokątnego
caption: 'Ustaw przyprostokątne. Kratki w kwadratach to jednostki pola – gdy bok nie jest liczbą całkowitą, kratek nie ma, ale pole liczymy tak samo.'
height: 460
params: { tryb: kwadraty }
controls:
  - { id: a, label: Przyprostokątna a, type: slider, min: 1, max: 8, step: 1, value: 3 }
  - { id: b, label: Przyprostokątna b, type: slider, min: 1, max: 8, step: 1, value: 4 }
steps:
  - title: Trzy boki
    text: 'Przyprostokątne $a = 3$ i $b = 4$ tworzą kąt prosty. Naprzeciwko niego leży przeciwprostokątna $c$ – najdłuższy bok.'
    state: { a: 3, b: 4, pokaz: 0 }
  - title: Kwadrat na każdym boku
    text: 'Na każdym boku budujemy kwadrat. Ten na boku $a$ ma $3 \cdot 3 = 9$ kratek, ten na boku $b$ ma $4 \cdot 4 = 16$ kratek. Ile kratek ma największy?'
    state: { a: 3, b: 4, pokaz: 1 }
  - title: Dwa mniejsze razem dają największy
    text: '$9 + 16 = 25$ – dokładnie tyle kratek ma kwadrat na przeciwprostokątnej. Skoro $c^2 = 25$, to $c = 5$.'
    state: { a: 3, b: 4, pokaz: 2 }
  - title: Wynik z pierwiastkiem
    text: 'Przyprostokątne $2$ i $4$ dają $c^2 = 4 + 16 = 20$. Liczba $20$ nie jest kwadratem liczby całkowitej, więc $c = \sqrt{20} = 2\sqrt{5} \approx 4{,}47$.'
    state: { a: 2, b: 4, pokaz: 2 }
  - title: Trójka dwa razy większa
    text: 'Przyprostokątne $6$ i $8$: $36 + 64 = 100$, więc $c = 10$. To trójkąt $3$–$4$–$5$ powiększony dwukrotnie.'
    state: { a: 6, b: 8, pokaz: 2 }
  - title: Twoja kolej
    text: 'Poszukaj suwakami innych par, dla których $c$ wychodzi całkowite. Zobaczysz, że takich par jest niewiele.'
    state: { a: 4, b: 4, pokaz: 2 }
parts:
  - id: trojkat
    name: Trójkąt prostokątny
    text: 'Przyprostokątne $a$ i $b$ tworzą kąt prosty, przeciwprostokątna $c$ leży naprzeciwko niego.'
  - id: kwadrat-a
    name: Kwadrat na przyprostokątnej a
    text: 'Ma pole $a^2$.'
  - id: kwadrat-b
    name: Kwadrat na przyprostokątnej b
    text: 'Ma pole $b^2$.'
  - id: kwadrat-c
    name: Kwadrat na przeciwprostokątnej
    text: 'Ma pole $c^2$ – tyle samo, co dwa pozostałe kwadraty razem.'
  - id: rachunek
    name: Rachunek
    text: 'Najpierw kwadraty, potem dodawanie, na samym końcu pierwiastek.'
```

## Liczenie przeciwprostokątnej i przyprostokątnej

W zadaniach możesz szukać albo najdłuższego boku (przeciwprostokątnej $c$), albo jednej z przyprostokątnych ($a$ lub $b$). Zapamiętaj prostą zasadę:

- Szukasz **przeciwprostokątnej** (najdłuższego boku) $\Rightarrow$ **dodajesz** kwadraty przyprostokątnych: $c^2 = a^2 + b^2$.
- Szukasz **przyprostokątnej** (krótszego boku) $\Rightarrow$ od kwadratu przeciwprostokątnej **odejmujesz** kwadrat drugiej przyprostokątnej: $a^2 = c^2 - b^2$.

```derivation
title: 'Przykład 1 – przeciwprostokątna z pierwiastkiem'
intro: 'Przyprostokątne trójkąta prostokątnego mają długości $a = 2\ \text{cm}$ i $b = 4\ \text{cm}$. Szukamy długości przeciwprostokątnej $c$.'
task: 'c^2 = a^2 + b^2'
idea: 'Przeciwprostokątna leży naprzeciw kąta prostego i jest najdłuższym bokiem. Twierdzenie Pitagorasa mówi, że kwadrat zbudowany na niej ma tyle pola, co oba kwadraty na przyprostokątnych razem – dlatego kwadraty przyprostokątnych **dodajemy**, a pierwiastek wyciągamy dopiero na końcu.'
steps:
  - eq: 'c^2 = 2^2 + 4^2'
    op: 'Liczymy kwadraty: $2^2 = 4$, $4^2 = 16$'
    why: 'Potęgowanie wykonujemy przed dodawaniem. $2^2 = 2 \cdot 2$ to pole kwadratu o boku $2$, a $4^2 = 4 \cdot 4$ – pole kwadratu o boku $4$.'
  - eq: 'c^2 = 4 + 16 = 20'
    op: 'Wyciągamy pierwiastek kwadratowy'
    why: 'Znamy pole kwadratu zbudowanego na boku $c$, a szukamy jego boku – czyli liczby, która pomnożona przez siebie da $20$. To jest $\sqrt{20}$. Bierzemy liczbę dodatnią, bo długość nie może być ujemna.'
  - eq: 'c = \sqrt{20}'
    op: 'Rozkładamy $20 = 4 \cdot 5$'
    why: 'Szukamy w liczbie $20$ czynnika, który jest kwadratem liczby całkowitej – z niego pierwiastek wyjdzie dokładnie. Takim czynnikiem jest $4 = 2^2$.'
  - eq: 'c = \sqrt{4 \cdot 5}'
    op: 'Rozbijamy na iloczyn pierwiastków'
    why: 'Pierwiastek z iloczynu jest równy iloczynowi pierwiastków: $\sqrt{4 \cdot 5} = \sqrt{4} \cdot \sqrt{5}$.'
  - eq: 'c = \sqrt{4} \cdot \sqrt{5}'
    op: 'Wstawiamy $\sqrt{4} = 2$'
  - eq: 'c = 2\sqrt{5}\ \text{cm}'
final: 'c = 2\sqrt{5}\ \text{cm}'
result: 'Wynik nie zawsze jest liczbą całkowitą. Jeśli pod pierwiastkiem kryje się czynnik będący kwadratem liczby całkowitej (jak $4$ w liczbie $20$), wyłącz go przed znak pierwiastka.'
```

```derivation
title: 'Przykład 2 – szukanie przyprostokątnej'
intro: 'Przeciwprostokątna trójkąta prostokątnego ma długość $c = 10\ \text{cm}$, a jedna z przyprostokątnych $a = 6\ \text{cm}$. Szukamy długości drugiej przyprostokątnej $b$.'
task: 'a^2 + b^2 = c^2'
idea: 'Tym razem znamy najdłuższy bok – przeciwprostokątną naprzeciw kąta prostego. Wstawiamy dane do równości Pitagorasa i rozwiązujemy ją jak zwykłe równanie, w którym niewiadomą jest $b^2$.'
steps:
  - eq: '6^2 + b^2 = 10^2'
    op: 'Liczymy kwadraty: $6^2 = 36$, $10^2 = 100$'
  - eq: '36 + b^2 = 100'
    op: 'Odejmujemy $36$ od obu stron'
    why: 'Jak na wadze szalkowej: zdejmujemy po $36$ z obu szalek, równowaga zostaje, a po lewej zostaje samo $b^2$. W języku pól: kwadrat na przeciwprostokątnej bez kwadratu na znanej przyprostokątnej to kwadrat na szukanej.'
  - eq: 'b^2 = 100 - 36 = 64'
    op: 'Wyciągamy pierwiastek kwadratowy'
    why: 'Szukamy dodatniej liczby, która pomnożona przez siebie da $64$: $8 \cdot 8 = 64$.'
  - eq: 'b = \sqrt{64} = 8\ \text{cm}'
final: 'b = 8\ \text{cm}'
```

```derivation
title: 'Przykład 3 – przyprostokątna wyrażona pierwiastkiem'
intro: 'Przeciwprostokątna ma długość $c = 7\ \text{cm}$, a jedna z przyprostokątnych $a = 4\ \text{cm}$. Szukamy drugiej przyprostokątnej $b$ – tym razem wynik nie będzie liczbą całkowitą.'
task: 'b^2 = c^2 - a^2'
idea: 'Szukamy przyprostokątnej, więc od kwadratu przeciwprostokątnej (najdłuższego boku) odejmujemy kwadrat znanej przyprostokątnej. To ta sama równość $a^2 + b^2 = c^2$, tylko z $a^2$ odjętym od obu stron.'
steps:
  - eq: 'b^2 = 7^2 - 4^2'
    op: 'Liczymy kwadraty: $7^2 = 49$, $4^2 = 16$'
  - eq: 'b^2 = 49 - 16 = 33'
    op: 'Wyciągamy pierwiastek kwadratowy'
    why: 'Żadna liczba całkowita pomnożona przez siebie nie daje $33$ ($5 \cdot 5 = 25$, $6 \cdot 6 = 36$). Rozkład $33 = 3 \cdot 11$ nie ma czynnika będącego kwadratem większym od $1$, więc niczego nie wyłączamy – wynik zostaje pod pierwiastkiem.'
  - eq: 'b = \sqrt{33}\ \text{cm}'
final: 'b = \sqrt{33}\ \text{cm}'
```

```callout
kind: uwaga
title: Najczęstsza pułapka – nie „skracaj” pierwiastka z sumą!
text: |
  Pierwiastek z sumy kwadratów **nie jest** równy sumie liczb: $\sqrt{a^2 + b^2} \neq a + b$! Sprawdź to na trójkącie o przyprostokątnych $3$ i $4$:

  $$
  \sqrt{3^2 + 4^2} = \sqrt{9 + 16}
  $$

  $$
  \sqrt{25} = 5
  $$

  Tymczasem $3 + 4 = 7$. Najpierw zawsze policz kwadraty i wykonaj dodawanie lub odejmowanie, a dopiero na samym końcu wyciągaj pierwiastek!
```

Niektóre zestawy liczb całkowitych spełniają równanie Pitagorasa bez żadnych pierwiastków – nazywamy je **trójkami pitagorejskimi**. Warto rozpoznać w locie kilka najpopularniejszych!

| Przyprostokątna $a$ | Przyprostokątna $b$ | Przeciwprostokątna $c$ | Sprawdzenie $a^2 + b^2 = c^2$ | Skąd ją łatwo zapamiętać? |
| --- | --- | --- | --- | --- |
| $3$ | $4$ | $5$ | $9 + 16 = 25$ | Słynna trójka egipska |
| $6$ | $8$ | $10$ | $36 + 64 = 100$ | Dwukrotność trójki $3, 4, 5$ |
| $9$ | $12$ | $15$ | $81 + 144 = 225$ | Trzykrotność trójki $3, 4, 5$ |
| $5$ | $12$ | $13$ | $25 + 144 = 169$ | Częsta na sprawdzianach |
| $8$ | $15$ | $17$ | $64 + 225 = 289$ | Częsta na egzaminie ósmoklasisty |

```callout
kind: ciekawostka
title: Jak z jednej trójki zrobić nieskończenie wiele kolejnych?
text: 'Jeśli pomnożysz wszystkie trzy liczby trójki pitagorejskiej przez tę samą liczbę dodatnią, otrzymasz nową trójkę! Na przykład z $(3, 4, 5)$ dostajesz $(6, 8, 10)$, $(15, 20, 25)$ czy $(30, 40, 50)$, a z $(5, 12, 13)$ powstaje $(10, 24, 26)$.'
```

## Twierdzenie odwrotne: jak sprawdzić kąt prosty bez ekierki?

W matematyce bardzo ważne jest odróżnianie **twierdzenia** od **twierdzenia odwrotnego**. Twierdzenie ma zwykle budowę: *„Jeśli zachodzi warunek A, to zachodzi wniosek B”*. Twierdzenie odwrotne zamienia je miejscami: *„Jeśli zachodzi B, to zachodzi A”*.

Uwaga: to, że twierdzenie jest prawdziwe, **nie gwarantuje**, że twierdzenie odwrotne też jest prawdziwe! Spójrz na przykład z życia:
- Zdanie prawdziwe: *„Jeśli pada deszcz, to chodnik przed szkołą jest mokry”*.
- Zdanie odwrotne: *„Jeśli chodnik przed szkołą jest mokry, to pada deszcz”* – to zdanie jest **fałszywe**, bo chodnik mogła zmoczyć polewaczka albo roztopiony śnieg!

W przypadku twierdzenia Pitagorasa mamy jednak niezwykłe szczęście – **prawdziwe są oba kierunki**!

```callout
kind: zapamietaj
title: Twierdzenie Pitagorasa i twierdzenie odwrotne
text: '**Twierdzenie Pitagorasa:** Jeśli trójkąt jest prostokątny o przyprostokątnych $a, b$ i przeciwprostokątnej $c$, to $a^2 + b^2 = c^2$. **Twierdzenie odwrotne do twierdzenia Pitagorasa:** Jeśli długości boków trójkąta spełniają równość $a^2 + b^2 = c^2$, to ten trójkąt jest **prostokątny**, a kąt prosty leży naprzeciwko najdłuższego boku $c$.'
```

To właśnie z twierdzenia odwrotnego korzystali egipscy mierniczowie ze sznurem 3–4–5! Nie wiedzieli na początku, czy kąt jest prosty – znali tylko długości boków i dzięki równości $3^2 + 4^2 = 5^2$ mieli pewność, że powstał kąt $90^\circ$.

```scene
model: matematyka/pitagoras-ukladanka
title: Test na kąt prosty
caption: 'Ustaw trzy boki. Najdłuższy z nich jest kandydatem na przeciwprostokątną – scena porównuje jego kwadrat z sumą kwadratów dwóch pozostałych.'
height: 470
params: { tryb: odwrotne }
controls:
  - { id: a, label: Bok pierwszy, type: slider, min: 1, max: 12, step: 1, value: 3 }
  - { id: b, label: Bok drugi, type: slider, min: 1, max: 12, step: 1, value: 4 }
  - { id: c, label: Bok trzeci, type: slider, min: 1, max: 12, step: 1, value: 5 }
steps:
  - title: Sznur 3–4–5
    text: 'Boki $3$, $4$ i $5$. Suma kwadratów dwóch krótszych to $9 + 16 = 25$, kwadrat najdłuższego to też $25$. Równość zachodzi, więc kąt naprzeciwko boku $5$ jest prosty.'
    state: { a: 3, b: 4, c: 5, pokaz: 2 }
  - title: Sznur 3–4–6
    text: 'Wydłużamy najdłuższy bok do $6$. Nadal $9 + 16 = 25$, ale $6^2 = 36$. Równości nie ma, a kąt rozwarł się ponad $90^\circ$.'
    state: { a: 3, b: 4, c: 6, pokaz: 2 }
  - title: Najpierw najdłuższy bok
    text: 'Boki podano w kolejności $9$, $6$, $7$. Kandydatem na przeciwprostokątną jest **najdłuższy** z nich, czyli $9$ – choć stoi na początku. Policz: ile to $6^2 + 7^2$, a ile $9^2$?'
    state: { a: 9, b: 6, c: 7, pokaz: 1 }
  - title: Prawie, ale nie
    text: '$36 + 49 = 85$, a $9^2 = 81$. Różnica jest mała, ale wystarcza: ten trójkąt **nie jest** prostokątny. Kąt naprzeciwko najdłuższego boku ma trochę mniej niż $90^\circ$.'
    state: { a: 9, b: 6, c: 7, pokaz: 2 }
  - title: Twoja kolej
    text: 'Zostaw boki $6$ i $8$, a trzecim suwakiem znajdź długość, przy której wychodzi kąt prosty. Co dzieje się z kątem, gdy trzeci bok jest dłuższy?'
    state: { a: 6, b: 8, c: 12, pokaz: 2 }
parts:
  - id: trojkat
    name: Trójkąt
    text: 'Kąt badamy zawsze naprzeciwko najdłuższego boku.'
  - id: kwadrat-a
    name: Kwadrat na pierwszym krótszym boku
    text: 'Jego pole to kwadrat długości boku.'
  - id: kwadrat-b
    name: Kwadrat na drugim krótszym boku
    text: 'Jego pole dodajemy do pola pierwszego kwadratu.'
  - id: kwadrat-c
    name: Kwadrat na najdłuższym boku
    text: 'Gdy trójkąt jest prostokątny, ma dokładnie takie pole jak dwa pozostałe kwadraty razem.'
  - id: rachunek
    name: Rachunek
    text: 'Suma kwadratów dwóch krótszych boków porównana z kwadratem najdłuższego.'
```

### Jak sprawdzić, czy dany trójkąt jest prostokątny?

1. Wybierz **najdłuższy** bok – to jedyny kandydat na przeciwprostokątną $c$ (nie daj się zwieść kolejności, w jakiej wypisano liczby!).
2. Policz sumę kwadratów dwóch krótszych boków ($a^2 + b^2$) oraz osobno kwadrat najdłuższego boku ($c^2$).
3. Porównaj oba wyniki: jeśli są równe – trójkąt jest prostokątny; jeśli różne – nie jest prostokątny.

```derivation
title: 'Przykład – czy trójkąt jest prostokątny?'
idea: 'Korzystamy z twierdzenia odwrotnego: jeśli suma kwadratów dwóch krótszych boków jest równa kwadratowi najdłuższego, to trójkąt jest prostokątny. Kąt prosty może leżeć tylko naprzeciw najdłuższego boku, dlatego to jego kwadrat porównujemy z sumą dwóch pozostałych.'
parts:
  - label: 'a) boki $7\ \text{cm}$, $25\ \text{cm}$ i $24\ \text{cm}$'
    task: '7^2 + 24^2 \overset{?}{=} 25^2'
    steps:
      - eq: '7^2 + 24^2 = 49 + 576 = 625'
        op: 'Osobno kwadrat najdłuższego boku'
      - eq: '25^2 = 625'
        op: 'Porównujemy oba wyniki'
        why: 'Wyszło po równo: kwadraty na krótszych bokach mają razem tyle pola, co kwadrat na najdłuższym. To dokładnie warunek twierdzenia odwrotnego – kąt naprzeciw boku $25\ \text{cm}$ jest prosty.'
    final: '7^2 + 24^2 = 25^2,\ \text{więc trójkąt jest prostokątny}'
  - label: 'b) boki $6\ \text{cm}$, $7\ \text{cm}$ i $9\ \text{cm}$'
    task: '6^2 + 7^2 \overset{?}{=} 9^2'
    steps:
      - eq: '6^2 + 7^2 = 36 + 49 = 85'
        op: 'Osobno kwadrat najdłuższego boku'
      - eq: '9^2 = 81'
        op: 'Porównujemy oba wyniki'
        why: '$85 \neq 81$. Gdyby trójkąt był prostokątny, to z twierdzenia Pitagorasa musiałoby wyjść po równo – skoro nie wychodzi, kąta prostego w nim nie ma.'
    final: '6^2 + 7^2 \neq 9^2,\ \text{więc trójkąt nie jest prostokątny}'
```

## Poćwicz w praktyce

```match
title: Połącz dane trójkąta prostokątnego z długością brakującego boku
pairs:
  - { left: 'przyprostokątne 3 cm i 4 cm', right: 'przeciwprostokątna 5 cm' }
  - { left: 'przyprostokątne 5 cm i 12 cm', right: 'przeciwprostokątna 13 cm' }
  - { left: 'przeciwprostokątna 17 cm, przyprostokątna 8 cm', right: 'druga przyprostokątna 15 cm' }
  - { left: 'przyprostokątne 2 cm i 3 cm', right: 'przeciwprostokątna √13 cm' }
  - { left: 'przeciwprostokątna 10 cm, przyprostokątna 8 cm', right: 'druga przyprostokątna 6 cm' }
```

```reveal
title: Zadanie 1 – przeciwprostokątna i przyprostokątna
prompt: 'a) Przyprostokątne trójkąta prostokątnego mają długości $9\ \text{cm}$ i $12\ \text{cm}$. Oblicz długość przeciwprostokątnej. b) Przeciwprostokątna ma długość $11\ \text{cm}$, a jedna z przyprostokątnych $6\ \text{cm}$. Oblicz długość drugiej przyprostokątnej.'
hint: 'W podpunkcie a) szukasz najdłuższego boku (dodajesz kwadraty), a w podpunkcie b) szukasz krótszego boku (odejmujesz od kwadratu przeciwprostokątnej).'
parts:
  - label: 'a) przyprostokątne $9\ \text{cm}$ i $12\ \text{cm}$'
    task: 'c^2 = a^2 + b^2'
    idea: 'Obie dane to przyprostokątne – boki przy kącie prostym. Szukamy przeciwprostokątnej, najdłuższego boku naprzeciw kąta prostego, więc kwadraty przyprostokątnych dodajemy.'
    steps:
      - eq: 'c^2 = 9^2 + 12^2'
        op: 'Liczymy kwadraty: $9^2 = 81$, $12^2 = 144$'
      - eq: 'c^2 = 81 + 144 = 225'
        op: 'Wyciągamy pierwiastek kwadratowy'
        why: 'Szukamy dodatniej liczby, która pomnożona przez siebie da $225$: $15 \cdot 15 = 225$. To trójkąt $3$–$4$–$5$ powiększony trzy razy: $9 = 3 \cdot 3$, $12 = 3 \cdot 4$, $15 = 3 \cdot 5$.'
      - eq: 'c = \sqrt{225} = 15\ \text{cm}'
    final: 'c = 15\ \text{cm}'
  - label: 'b) przeciwprostokątna $11\ \text{cm}$, przyprostokątna $6\ \text{cm}$'
    task: 'b^2 = c^2 - a^2'
    idea: 'Najdłuższy bok – przeciwprostokątną – już znamy. Szukamy krótszego boku, więc od kwadratu przeciwprostokątnej odejmujemy kwadrat znanej przyprostokątnej.'
    steps:
      - eq: 'b^2 = 11^2 - 6^2'
        op: 'Liczymy kwadraty: $11^2 = 121$, $6^2 = 36$'
      - eq: 'b^2 = 121 - 36 = 85'
        op: 'Wyciągamy pierwiastek kwadratowy'
        why: '$85$ nie jest kwadratem liczby całkowitej ($9 \cdot 9 = 81$, $10 \cdot 10 = 100$). Rozkład $85 = 5 \cdot 17$ nie ma czynnika będącego kwadratem większym od $1$, więc wynik zostaje pod pierwiastkiem.'
      - eq: 'b = \sqrt{85}\ \text{cm}'
    final: 'b = \sqrt{85}\ \text{cm}'
```

```reveal
title: Zadanie 2 – test na kąt prosty
prompt: 'Sprawdź za pomocą twierdzenia odwrotnego do twierdzenia Pitagorasa, czy trójkąt o bokach $10\ \text{cm}$, $26\ \text{cm}$ i $24\ \text{cm}$ jest prostokątny. A trójkąt o bokach $4\ \text{cm}$, $6\ \text{cm}$ i $8\ \text{cm}$?'
hint: 'Najpierw w każdej trójce wskaż najdłuższy bok – tylko on może leżeć naprzeciwko kąta prostego.'
idea: 'Kąt prosty może leżeć tylko naprzeciw najdłuższego boku. W każdej trójce porównujemy więc kwadrat najdłuższego boku z sumą kwadratów dwóch krótszych – równość oznacza trójkąt prostokątny (twierdzenie odwrotne).'
parts:
  - label: 'a) boki $10\ \text{cm}$, $26\ \text{cm}$ i $24\ \text{cm}$'
    task: '10^2 + 24^2 \overset{?}{=} 26^2'
    steps:
      - eq: '10^2 + 24^2 = 100 + 576 = 676'
        op: 'Osobno kwadrat najdłuższego boku'
      - eq: '26^2 = 676'
        op: 'Porównujemy oba wyniki'
        why: 'Wyszło po równo, więc spełniony jest warunek twierdzenia odwrotnego – kąt naprzeciw boku $26\ \text{cm}$ jest prosty.'
    final: '10^2 + 24^2 = 26^2,\ \text{więc trójkąt jest prostokątny}'
  - label: 'b) boki $4\ \text{cm}$, $6\ \text{cm}$ i $8\ \text{cm}$'
    task: '4^2 + 6^2 \overset{?}{=} 8^2'
    steps:
      - eq: '4^2 + 6^2 = 16 + 36 = 52'
        op: 'Osobno kwadrat najdłuższego boku'
      - eq: '8^2 = 64'
        op: 'Porównujemy oba wyniki'
        why: '$52 \neq 64$. Gdyby trójkąt był prostokątny, to z twierdzenia Pitagorasa musiałoby wyjść po równo – skoro nie wychodzi, kąta prostego w nim nie ma.'
    final: '4^2 + 6^2 \neq 8^2,\ \text{więc trójkąt nie jest prostokątny}'
```

```reveal
title: Zadanie 3 – większy sznur mierniczego
prompt: 'Mierniczy chce wytyczyć duże boisko z użyciem sznura podzielonego węzłami na $36$ jednakowych odcinków. Jak powinien podzielić te $36$ odcinków na trzy boki trójkąta, aby otrzymać kąt prosty?'
hint: 'W klasycznym sznurze egipskim było $3 + 4 + 5 = 12$ odcinków. Ile razy dłuższy jest nowy sznur?'
idea: 'Sznur egipski miał $3 + 4 + 5 = 12$ odcinków i dawał kąt prosty, bo $3^2 + 4^2 = 5^2$. Gdy każdy bok pomnożymy przez tę samą liczbę, trójkąt tylko się powiększy, a kąty zostaną te same. Sprawdzamy więc, ile razy dłuższy jest nowy sznur.'
steps:
  - eq: '36 : 12 = 3'
    op: 'Każdy bok trójki $3$–$4$–$5$ mnożymy przez $3$'
    why: 'Trójkąt o bokach trzy razy dłuższych ma ten sam kształt, więc kąt prosty zostaje prosty. Widać to też w rachunku: każdy kwadrat rośnie $3 \cdot 3 = 9$ razy, więc równość $3^2 + 4^2 = 5^2$ dalej zachodzi.'
  - eq: '3 \cdot 3 = 9, \qquad 3 \cdot 4 = 12, \qquad 3 \cdot 5 = 15'
    op: 'Sprawdzamy, czy zużyliśmy cały sznur'
  - eq: '9 + 12 + 15 = 36'
    op: 'Sprawdzamy warunek twierdzenia odwrotnego'
    why: 'To on daje pewność kąta prostego: suma kwadratów dwóch krótszych boków musi być równa kwadratowi najdłuższego.'
  - eq: '9^2 + 12^2 = 81 + 144 = 225 = 15^2'
final: '\text{boki: } 9,\ 12 \text{ i } 15 \text{ odcinków}'
result: 'Kąt prosty powstanie między bokami $9$ i $12$ odcinków – naprzeciw najdłuższego boku, $15$ odcinków.'
```

## Sprawdź się

```quiz
title: Twierdzenie Pitagorasa i twierdzenie odwrotne
questions:
  - question: 'Przyprostokątne trójkąta prostokątnego mają długości $5\ \text{cm}$ i $12\ \text{cm}$. Jaką długość ma przeciwprostokątna?'
    options:
      - text: '$13\ \text{cm}$'
        correct: true
      - text: '$17\ \text{cm}$'
        feedback: 'Nie dodajemy samych boków ($5 + 12$), lecz ich kwadraty: $5^2 + 12^2 = 169$.'
      - text: '$14\ \text{cm}$'
        feedback: 'Sprawdź: $14^2 = 196$, a $25 + 144 = 169 = 13^2$.'
      - text: '$\sqrt{119}\ \text{cm}$'
        feedback: 'Odejmujesz kwadraty tylko wtedy, gdy szukasz przyprostokątnej, a tutaj szukasz najdłuższego boku!'
    explanation: |
      Z twierdzenia Pitagorasa obliczamy kwadrat przeciwprostokątnej:

      $$
      c^2 = 5^2 + 12^2
      $$

      $$
      c^2 = 25 + 144 = 169
      $$

      Po wyciągnięciu pierwiastka otrzymujemy:

      $$
      c = \sqrt{169} = 13\ \text{cm}
      $$
  - question: 'Przeciwprostokątna trójkąta prostokątnego ma długość $10\ \text{cm}$, a jedna z przyprostokątnych ma długość $6\ \text{cm}$. Ile wynosi długość drugiej przyprostokątnej?'
    options:
      - text: '$8\ \text{cm}$'
        correct: true
      - text: '$\sqrt{136}\ \text{cm}$'
        feedback: 'Przeciwprostokątna to najdłuższy bok! Szukając przyprostokątnej, odejmujesz: $10^2 - 6^2$.'
      - text: '$4\ \text{cm}$'
        feedback: 'Odejmujemy kwadraty boków, a nie same boki: $10^2 - 6^2 = 64$.'
      - text: '$64\ \text{cm}$'
        feedback: '$64$ to kwadrat szukanej przyprostokątnej ($b^2$) – pamiętaj o wyciągnięciu pierwiastka!'
    explanation: |
      Szukamy przyprostokątnej, więc odejmujemy kwadraty:

      $$
      b^2 = 10^2 - 6^2
      $$

      $$
      b^2 = 100 - 36 = 64
      $$

      Wyciągamy pierwiastek kwadratowy:

      $$
      b = \sqrt{64} = 8\ \text{cm}
      $$
  - question: 'Przyprostokątne trójkąta prostokątnego mają długości $3\ \text{cm}$ i $5\ \text{cm}$. Jaką długość ma przeciwprostokątna?'
    options:
      - text: '$\sqrt{34}\ \text{cm}$'
        correct: true
      - text: '$4\ \text{cm}$'
        feedback: 'Uwaga na pułapkę z trójką $3, 4, 5$! Tutaj $5$ jest przyprostokątną, a nie przeciwprostokątną.'
      - text: '$8\ \text{cm}$'
        feedback: '$\sqrt{3^2 + 5^2}$ to nie to samo co $3 + 5$.'
      - text: '$\sqrt{16}\ \text{cm}$'
        feedback: 'Odejmujesz kwadraty tylko wtedy, gdy $5$ jest przeciwprostokątną.'
    explanation: |
      Obie podane długości to przyprostokątne, więc dodajemy ich kwadraty:

      $$
      c^2 = 3^2 + 5^2
      $$

      $$
      c^2 = 9 + 25 = 34
      $$

      Stąd długość przeciwprostokątnej wynosi:

      $$
      c = \sqrt{34}\ \text{cm}
      $$
  - question: 'Która trójka długości boków tworzy trójkąt prostokątny?'
    options:
      - text: '$8\ \text{cm}$, $15\ \text{cm}$, $17\ \text{cm}$'
        correct: true
      - text: '$4\ \text{cm}$, $5\ \text{cm}$, $6\ \text{cm}$'
        feedback: 'Sprawdź: $4^2 + 5^2 = 41$, natomiast $6^2 = 36$ ($41 \neq 36$).'
      - text: '$5\ \text{cm}$, $6\ \text{cm}$, $8\ \text{cm}$'
        feedback: 'Sprawdź: $5^2 + 6^2 = 61$, natomiast $8^2 = 64$ ($61 \neq 64$).'
      - text: '$7\ \text{cm}$, $8\ \text{cm}$, $11\ \text{cm}$'
        feedback: 'Sprawdź: $7^2 + 8^2 = 113$, natomiast $11^2 = 121$ ($113 \neq 121$).'
    explanation: |
      Dla boków $8, 15, 17$ obliczamy sumę kwadratów dwóch krótszych boków:

      $$
      8^2 + 15^2 = 64 + 225 = 289
      $$

      Porównujemy z kwadratem najdłuższego boku:

      $$
      17^2 = 289
      $$

      Wyniki są równe, więc na mocy twierdzenia odwrotnego trójkąt jest prostokątny.
  - question: 'Zaznacz wszystkie zdania prawdziwe.'
    multiple: true
    options:
      - text: 'Przeciwprostokątna jest zawsze najdłuższym bokiem trójkąta prostokątnego.'
        correct: true
      - text: 'Twierdzenie odwrotne do twierdzenia Pitagorasa pozwala sprawdzić, czy trójkąt o znanych bokach ma kąt prosty.'
        correct: true
      - text: 'Jeśli dla boków $a, b, c$ zachodzi $a^2 + b^2 = c^2$, to kąt prosty leży naprzeciwko boku $c$.'
        correct: true
      - text: 'Dla każdego prawdziwego twierdzenia matematycznego twierdzenie odwrotne również jest zawsze prawdziwe.'
        feedback: 'To nieprawda! Przykład: jeśli liczba dzieli się przez $4$, to dzieli się przez $2$ (prawda), ale odwrotne zdanie jest fałszywe (np. $6$ dzieli się przez $2$, a nie dzieli się przez $4$).'
```

## Podsumowanie

- W trójkącie prostokątnym **przyprostokątne** ($a, b$) tworzą kąt prosty, a najdłuższy bok leżący naprzeciw kąta prostego to **przeciwprostokątna** ($c$).
- **Twierdzenie Pitagorasa** ($a^2 + b^2 = c^2$) mówi o równości pól: kwadrat zbudowany na przeciwprostokątnej ma takie samo pole jak dwa kwadraty na przyprostokątnych razem wzięte.
- Gdy szukasz **przeciwprostokątnej**, dodajesz kwadraty ($c^2 = a^2 + b^2$); gdy szukasz **przyprostokątnej**, odejmujesz od kwadratu przeciwprostokątnej ($a^2 = c^2 - b^2$).
- Warto znać popularne **trójki pitagorejskie**: $(3, 4, 5)$, $(6, 8, 10)$, $(5, 12, 13)$, $(8, 15, 17)$ i ich wielokrotności.
- **Twierdzenie odwrotne do twierdzenia Pitagorasa** działa w drugą stronę: jeśli dla boków trójkąta zachodzi $a^2 + b^2 = c^2$, to ten trójkąt na pewno jest prostokątny (kąt prosty leży naprzeciwko $c$).
