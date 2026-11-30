---
title: 'Ułamki zwykłe i dziesiętne w jednym rachunku'
requirements: ["kl4-6.1.22", "kl4-6.1.23", "kl4-6.1.24", "kl4-6.1.25", "kl4-6.1.26", "kl4-6.1.27", "kl4-6.1.28", "kl4-6.1.28.a", "kl4-6.1.28.b"]
minutes: 45
status: szkic
goals:
  - 'zamienisz ułamki zwykłe na dziesiętne (skończone i nieskończone okresowe) oraz ułamki dziesiętne na zwykłe,'
  - 'świadomie wybierzesz wygodniejszą postać ułamka, gdy oba zapisy występują w jednym rachunku,'
  - 'zaokrąglisz ułamek dziesiętny do wskazanego rzędu i porównasz ułamki zwykłe z dziesiętnymi,'
  - 'podzielisz ułamki dziesiętne przez przesuwanie przecinka i wyjaśnisz, dlaczego ta metoda nie zmienia wyniku.'
keywords: [ułamek zwykły, ułamek dziesiętny, rozwinięcie dziesiętne skończone, rozwinięcie okresowe, okres, zaokrąglanie, dzielenie ułamków dziesiętnych]
---

## Dwa języki zapisu tej samej liczby

W przepisie na szarlotkę od babci widnieje $\frac{3}{4}\ \text{kg}$ jabłek i $\frac{1}{3}$ szklanki cukru. Tymczasem elektroniczna waga w kuchni nie wyświetla ułamków zwykłych – pokazuje $0{,}25\ \text{kg}$ masła i $0{,}6\ \text{kg}$ mąki. Ile razem ważą jabłka i masło, a jak dokładnie policzyć $0{,}75 \cdot \frac{1}{3}$?

Ułamek zwykły i ułamek dziesiętny to nie są dwa różne rodzaje liczb, tylko **dwa różne sposoby zapisu tej samej liczby**. Umiejętność sprawnego przeskakiwania z jednego zapisu na drugi sprawia, że wiele trudnych rachunków zamienia się w dwie linijki prostego liczenia!

## Kiedy ułamek dziesiętny się kończy, a kiedy trwa w nieskończoność?

Każdy ułamek zwykły możesz potraktować jako dzielenie licznika przez mianownik ($\frac{a}{b} = a : b$). Spójrz, co się dzieje w dwóch przypadkach:

```scene
model: matematyka/petla-reszt
title: Pętla reszt
caption: 'Klikaj „dalej” albo przesuwaj suwak kroków. Na kole są wszystkie możliwe reszty z dzielenia przez mianownik – strzałka prowadzi od starej reszty do nowej. Reszta 0 kończy dzielenie, powtórzona reszta zamyka pętlę.'
height: 480
params: { l: 3, m: 4, krok: 0 }
controls:
  - { id: l, label: Licznik, type: slider, min: 1, max: 12, step: 1, value: 3 }
  - { id: m, label: Mianownik, type: slider, min: 2, max: 12, step: 1, value: 4 }
  - { id: krok, label: Cyfry po przecinku, type: slider, min: 0, max: 12, step: 1, value: 0 }
steps:
  - title: 3 przez 4
    text: 'Dzielimy przez $4$, więc reszta może być tylko $0$, $1$, $2$ albo $3$. Na start: $3 : 4 = 0$, reszta $3$.'
    focus: kolo
    state: { l: 3, m: 4, krok: 0 }
  - title: Reszta 0 – koniec
    text: '$30 : 4 = 7$ reszty $2$, potem $20 : 4 = 5$ reszty $0$. Strzałka wpada do środka: $\frac{3}{4} = 0{,}75$ – rozwinięcie skończone.'
    focus: reszta-zero
    state: { l: 3, m: 4, krok: 2 }
  - title: 1 przez 3 – ta sama reszta
    text: '$10 : 3 = 3$ reszty $1$ – znowu $1$! Strzałka wraca, więc trójki ciągną się bez końca: $\frac{1}{3} = 0{,}(3)$.'
    focus: petla
    state: { l: 1, m: 3, krok: 1 }
  - title: 1 przez 6 – pętla po jedynce
    text: 'Pierwsza cyfra $1$ (reszta $4$), potem $40 : 6 = 6$ reszty $4$ – reszta $4$ powtarza się już zawsze: $\frac{1}{6} = 0{,}1(6)$.'
    state: { l: 1, m: 6, krok: 2 }
  - title: 4 przez 11 – dwie reszty na zmianę
    text: 'Reszty $7$ i $4$ wracają naprzemiennie, więc powtarza się para cyfr $36$: $\frac{4}{11} = 0{,}(36)$.'
    focus: wynik
    state: { l: 4, m: 11, krok: 2 }
  - title: Twoja kolej
    text: 'Ustaw $\frac{5}{8}$ i klikaj „dalej”. Ile kroków minie do reszty $0$? Porównaj z $0{,}625$ z tekstu poniżej.'
    state: { l: 5, m: 8, krok: 0 }
parts:
  - id: kolo
    name: Koło reszt
    text: 'Wszystkie reszty, jakie mogą wyjść z dzielenia przez mianownik $m$: od $1$ do $m - 1$ na obwodzie i $0$ w środku.'
  - id: reszta-zero
    name: Reszta 0
    text: 'Gdy wyjdzie reszta $0$, dzielenie się kończy – rozwinięcie jest **skończone**.'
  - id: petla
    name: Pętla
    text: 'Gdy reszta się powtórzy, kolejne kroki będą identyczne jak poprzednio. Cyfry w pętli to **okres**.'
  - id: dzielenie
    name: Dzielenie krok po kroku
    text: 'Każdy krok: reszta razy $10$ (dopisujemy zero), dzielimy przez mianownik – dostajemy cyfrę i nową resztę.'
  - id: wynik
    name: Wynik
    text: 'Rozwinięcie dziesiętne. Okres zapisujemy w nawiasie.'
```

- **Rozwinięcie dziesiętne skończone**:
  Dlaczego niektóre ułamki tak ładnie się kończą? Bo liczby $10 = 2 \cdot 5$, $100 = 2^2 \cdot 5^2$, $1000 = 2^3 \cdot 5^3$ składają się w rozkładzie na czynniki pierwsze **wyłącznie z dwójek i piątek**. Jeśli w mianowniku skróconego ułamka są tylko dwójki lub piątki (np. $2, 4, 5, 8, 10, 20, 25, 40, 50$), zawsze da się go rozszerzyć do $10, 100, 1000\ldots$!

```derivation
title: 'Rozwinięcia dziesiętne skończone – rozszerzanie mianownika'
idea: 'Rozszerzyć ułamek to pomnożyć licznik i mianownik przez tę samą liczbę – wartość się nie zmienia, tylko kawałki są drobniejsze. Szukamy takiej liczby, żeby w mianowniku wyszło $10$, $100$ albo $1000$: taki ułamek od razu zapiszemy z przecinkiem.'
parts:
  - label: '1.'
    task: '\frac{3}{4}'
    idea: 'Szukamy liczby, która razy $4$ daje $100$: to $25$.'
    steps:
      - eq: '\frac{3}{4} = \frac{3 \cdot 25}{4 \cdot 25} = \frac{75}{100}'
        op: 'Zapisujemy w postaci dziesiętnej'
        why: 'Setne to drugie miejsce po przecinku: siedemdziesiąt pięć setnych to $0{,}75$.'
      - eq: '\frac{75}{100} = 0{,}75'
    final: '\frac{3}{4} = 0{,}75'
  - label: '2.'
    task: '\frac{5}{8}'
    idea: 'Do $100$ się nie da, bo $100$ nie dzieli się przez $8$ bez reszty. Do $1000$ – tak: $8 \cdot 125 = 1000$, więc rozszerzamy przez $125$.'
    steps:
      - eq: '\frac{5}{8} = \frac{5 \cdot 125}{8 \cdot 125} = \frac{625}{1000}'
        op: 'Zapisujemy w postaci dziesiętnej'
        why: 'Tysięczne to trzecie miejsce po przecinku: sześćset dwadzieścia pięć tysięcznych to $0{,}625$.'
      - eq: '\frac{625}{1000} = 0{,}625'
    final: '\frac{5}{8} = 0{,}625'
  - label: '3.'
    task: '\frac{7}{20}'
    idea: 'Ponieważ $20 \cdot 5 = 100$, rozszerzamy przez $5$ i od razu dostajemy mianownik $100$.'
    steps:
      - eq: '\frac{7}{20} = \frac{7 \cdot 5}{20 \cdot 5} = \frac{35}{100}'
        op: 'Zapisujemy w postaci dziesiętnej'
      - eq: '\frac{35}{100} = 0{,}35'
    final: '\frac{7}{20} = 0{,}35'
result: 'Każdy ułamek o mianowniku złożonym wyłącznie z dwójek i piątek zamienia się w skończony ułamek dziesiętny.'
```

- **Rozwinięcie dziesiętne nieskończone okresowe**:
  Co się stanie, gdy podzielisz $1$ przez $3$ albo $1$ przez $6$?
  - $1 : 3 = 0{,}3333\ldots$ – przy każdym kolejnym kroku dzielenia zostaje ta sama reszta $1$, więc trójki ciągną się bez końca!
  - $1 : 6 = 0{,}1666\ldots$ – po pierwszej jedynce zostaje reszta $4$ ($40 : 6 = 6$ reszty $4$), która powtarza się już na zawsze!
  - $4 : 11 = 0{,}363636\ldots$ – naprzemiennie wracają dwie reszty ($7$ i $4$), więc powtarza się para cyfr $36$!

```callout
kind: definicja
title: Okres rozwinięcia dziesiętnego
text: |
  Powtarzającą się bez końca cyfrę (lub grupę cyfr) w rozwinięciu dziesiętnym nazywamy **okresem** i zamykamy ją w nawiasie:
  - $\frac{1}{3}$ daje $0{,}333\ldots$, co zapisujemy krótko jako $0{,}(3)$ (czytamy: *zero przecinek trzy w okresie*),
  - $\frac{1}{6}$ daje $0{,}1666\ldots$, co zapisujemy jako $0{,}1(6)$ (czytamy: *zero przecinek jeden i sześć w okresie*),
  - $\frac{4}{11}$ daje $0{,}3636\ldots$, co zapisujemy jako $0{,}(36)$ (czytamy: *zero przecinek trzydzieści sześć w okresie*).
```

```callout
kind: uwaga
title: Najpierw skróć ułamek, potem oceniaj mianownik!
text: |
  Patrzysz na ułamek $\frac{6}{15}$ i widzisz $15 = 3 \cdot 5$ – czy to oznacza okres? **Nie!** Najpierw skróć ułamek przez $3$:

  $$
  \frac{6}{15} = \frac{2}{5}
  $$

  Po skróceniu w mianowniku została sama piątka, więc rozwinięcie jest skończone:

  $$
  \frac{2}{5} = 0{,}4
  $$
```

Oto podręczna tabela najczęstszych zamian – im szybciej je rozpoznajesz, tym łatwiej liczy się w klasie VI:

| Ułamek zwykły | Postać dziesiętna | Typ rozwinięcia |
| :---: | :---: | :--- |
| $\frac{1}{2}$ | $0{,}5$ | skończone |
| $\frac{1}{4}$ oraz $\frac{3}{4}$ | $0{,}25$ oraz $0{,}75$ | skończone |
| $\frac{1}{5}, \frac{2}{5}, \frac{3}{5}, \frac{4}{5}$ | $0{,}2;\ 0{,}4;\ 0{,}6;\ 0{,}8$ | skończone |
| $\frac{1}{8}, \frac{3}{8}, \frac{5}{8}, \frac{7}{8}$ | $0{,}125;\ 0{,}375;\ 0{,}625;\ 0{,}875$ | skończone |
| $\frac{1}{3}$ oraz $\frac{2}{3}$ | $0{,}(3)$ oraz $0{,}(6)$ | nieskończone okresowe |
| $\frac{1}{6}$ oraz $\frac{5}{6}$ | $0{,}1(6)$ oraz $0{,}8(3)$ | nieskończone okresowe |
| $\frac{1}{9}, \frac{2}{9}, \frac{5}{9}$ | $0{,}(1);\ 0{,}(2);\ 0{,}(5)$ | nieskończone okresowe |

## Kiedy zamienić na dziesiętny, a kiedy na zwykły?

Gdy w jednym działaniu spotykają się ułamek zwykły i dziesiętny, masz wybór! Dobry wybór oszczędza mnóstwo czasu i chroni przed błędami.

```steps
title: Złota strategia wyboru postaci ułamka
steps:
  - icon: 🔎
    title: 'Krok 1: Spójrz na mianownik ułamka zwykłego'
    text: 'Jeśli po skróceniu ułamek zwykły daje **krótki ułamek dziesiętny** (mianownik $2, 4, 5, 8, 10, 20, 25$), przy dodawaniu i odejmowaniu zwykle najszybciej jest przejść na **ułamki dziesiętne**.'
  - icon: ⛔
    title: 'Krok 2: Widzisz mianownik 3, 6, 7 lub 9? Wybierz ułamki zwykłe!'
    text: 'Gdy ułamek zwykły ma rozwinięcie **okresowe** (np. $\frac{1}{3}$ czy $\frac{1}{6}$), NIE wolno go w środku rachunku zaokrąglać do $0{,}33$ – wtedy wynik straci dokładność! Zamień ułamek dziesiętny na **ułamek zwykły**.'
  - icon: ⚡
    title: 'Krok 3: Przy mnożeniu i dzieleniu ułamki zwykłe często się skracają'
    text: 'Nawet jeśli rozwinięcie jest skończone, zamiana na ułamki zwykłe przy mnożeniu potrafi dać wynik w pamięci: w $0{,}75 \cdot \frac{4}{9}$ po zapisaniu $0{,}75$ jako $\frac{3}{4}$ od razu skrócisz czwórki i trójki, dostając $\frac{1}{3}$!'
done: Zawsze wybierasz najwygodniejszą i w 100% dokładną drogę!
```

Zobacz przykłady obu strategii krok po kroku:

```derivation
title: 'Strategia 1 – Wygodniej w ułamkach dziesiętnych'
idea: 'Ułamki $\frac{3}{4}$ i $\frac{1}{8}$ mają krótkie rozwinięcia skończone ($0{,}75$ i $0{,}125$), więc dodawanie i odejmowanie najłatwiej policzyć w postaci dziesiętnej – sposobem „przecinek pod przecinkiem”.'
parts:
  - label: 'a)'
    task: '\frac{3}{4} + 1{,}6'
    steps:
      - eq: '\frac{3}{4} + 1{,}6 = 0{,}75 + 1{,}6'
        op: 'Dodajemy ułamki dziesiętne'
        why: 'Wyrównujemy przecinki i dopisujemy zero: $1{,}6 = 1{,}60$. Wtedy setne dodajemy do setnych, dziesiąte do dziesiątych, a całości do całości.'
      - eq: '0{,}75 + 1{,}60 = 2{,}35'
    final: '\frac{3}{4} + 1{,}6 = 2{,}35'
  - label: 'b)'
    task: '2\frac{1}{8} - 0{,}5'
    idea: 'Z tabeli pamiętamy, że $\frac{1}{8} = 0{,}125$, więc $2\frac{1}{8} = 2{,}125$.'
    steps:
      - eq: '2\frac{1}{8} - 0{,}5 = 2{,}125 - 0{,}5'
        op: 'Odejmujemy ułamki dziesiętne'
        why: 'Wyrównujemy przecinki: $0{,}5 = 0{,}500$. Dzięki temu nie musimy sprowadzać ułamków do wspólnego mianownika $8$.'
      - eq: '2{,}125 - 0{,}500 = 1{,}625'
    final: '2\frac{1}{8} - 0{,}5 = 1{,}625'
result: 'Gdy mianownik daje krótki ułamek dziesiętny, dodawanie i odejmowanie idzie błyskawicznie.'
```

```derivation
title: 'Strategia 2 – Koniecznie w ułamkach zwykłych'
idea: 'Ułamki $\frac{1}{3}$ i $\frac{2}{3}$ mają rozwinięcia okresowe ($0{,}333\ldots$) – nie da się ich zapisać z przecinkiem do końca. Żeby nie stracić dokładności, zamieniamy ułamki dziesiętne na zwykłe.'
parts:
  - label: 'a)'
    task: '0{,}75 \cdot \frac{1}{3}'
    idea: '$0{,}75 = \frac{75}{100} = \frac{3}{4}$. Przybliżenie $0{,}75 \cdot 0{,}33 = 0{,}2475$ byłoby niedokładne.'
    steps:
      - eq: '0{,}75 \cdot \frac{1}{3} = \frac{3}{4} \cdot \frac{1}{3}'
        op: 'Mnożymy licznik przez licznik, mianownik przez mianownik'
      - eq: '\frac{3}{4} \cdot \frac{1}{3} = \frac{3 \cdot 1}{4 \cdot 3}'
        op: 'Skracamy trójki w liczniku i mianowniku'
        why: 'Trójka jest i na górze, i na dole. Dzielimy przez nią licznik i mianownik – to odwrotność rozszerzania, więc wartość ułamka się nie zmienia.'
      - eq: '\frac{3 \cdot 1}{4 \cdot 3} = \frac{1}{4}'
        note: 'Na sam koniec możemy zapisać ten dokładny wynik także jako $0{,}25$.'
    final: '0{,}75 \cdot \frac{1}{3} = \frac{1}{4}'
  - label: 'b)'
    task: '1{,}2 + \frac{1}{3}'
    idea: '$1{,}2 = 1\frac{2}{10} = 1\frac{1}{5}$ – po skróceniu przez $2$ mianownik jest mniejszy. Potem sprowadzamy ułamki do wspólnego mianownika.'
    steps:
      - eq: '1{,}2 + \frac{1}{3} = 1\frac{1}{5} + \frac{1}{3}'
        op: 'Sprowadzamy oba ułamki do wspólnego mianownika $15$'
        why: 'Dodawać można tylko jednakowe kawałki – piąte i trzecie trzeba pokroić na takie same części. $15$ to najmniejsza liczba, która dzieli się i przez $5$, i przez $3$.'
      - eq: '1\frac{1}{5} + \frac{1}{3} = 1\frac{3}{15} + \frac{5}{15}'
        op: 'Dodajemy liczniki'
        why: 'Mianownik mówi, jakie są kawałki (piętnaste), a licznik – ile ich jest: $3$ kawałki i $5$ kawałków to $8$ kawałków. Całość zostaje bez zmian.'
      - eq: '1\frac{3}{15} + \frac{5}{15} = 1\frac{8}{15}'
    final: '1{,}2 + \frac{1}{3} = 1\frac{8}{15}'
  - label: 'c)'
    task: '0{,}6 : \frac{2}{3}'
    idea: '$0{,}6 = \frac{6}{10} = \frac{3}{5}$ (skracamy przez $2$). Dzielenie przez ułamek zamieniamy na mnożenie przez jego odwrotność.'
    steps:
      - eq: '0{,}6 : \frac{2}{3} = \frac{3}{5} : \frac{2}{3}'
        op: 'Zamieniamy dzielenie na mnożenie przez odwrotność'
        why: 'Odwrotność $\frac{2}{3}$ to $\frac{3}{2}$ – licznik i mianownik zamieniają się miejscami. Ponieważ $\frac{2}{3} \cdot \frac{3}{2} = 1$, dzielenie przez $\frac{2}{3}$ daje to samo co mnożenie przez $\frac{3}{2}$.'
      - eq: '\frac{3}{5} : \frac{2}{3} = \frac{3}{5} \cdot \frac{3}{2}'
        op: 'Mnożymy liczniki i mianowniki'
      - eq: '\frac{3}{5} \cdot \frac{3}{2} = \frac{9}{10}'
    final: '0{,}6 : \frac{2}{3} = \frac{9}{10} = 0{,}9'
result: 'Przejście na ułamki zwykłe chroni przed błędem zaokrąglenia i daje dokładne wyniki.'
```

## Porównywanie i zaokrąglanie ułamków dziesiętnych

Jak porównać $\frac{2}{3}$ oraz $0{,}66$? Wypisz kilka cyfr rozwinięcia i porównuj je miejsce po miejscu od lewej:
$$
\frac{2}{3} = 0{,}66\mathbf{6}6\ldots \qquad \text{i} \qquad 0{,}66 = 0{,}66\mathbf{0}0\ldots
$$
Części dziesiąte i setne są takie same, ale w częściach tysięcznych $6 > 0$, więc $\frac{2}{3} > 0{,}66$!

A jak zaokrąglić ułamek dziesiętny do wybranego rzędu (całości, części dziesiątych, setnych, tysięcznych)? Zasada jest identyczna jak przy liczbach naturalnych – **patrzysz tylko na pierwszą odrzucaną cyfrę po prawej**:
- jeśli to **$0, 1, 2, 3$ lub $4$** – cyfra w zaokrąglanym rzędzie zostaje bez zmian (zaokrąglenie w dół),
- jeśli to **$5, 6, 7, 8$ lub $9$** – cyfrę w zaokrąglanym rzędzie zwiększasz o $1$ (zaokrąglenie w górę).

Zobacz zaokrąglenia liczby $\frac{1}{6} = 0{,}16666\ldots$:
- do części dziesiątych: patrzymy na setne ($6 \ge 5$) → $0{,}1666\ldots \approx \mathbf{0{,}2}$,
- do części setnych: patrzymy na tysięczne ($6 \ge 5$) → $0{,}1666\ldots \approx \mathbf{0{,}17}$,
- do części tysięcznych: patrzymy na dziesięciotysięczne ($6 \ge 5$) → $0{,}1666\ldots \approx \mathbf{0{,}167}$.

## Dzielenie ułamków dziesiętnych – dlaczego przesuwamy przecinek?

Dzielenie przez liczbę z przecinkiem, np. $3{,}6 : 0{,}15$, wygląda groźnie tylko przez sekundę. Zapisz je jako kreskę ułamkową i przypomnij sobie **rozszerzanie ułamków**!

```derivation
title: 'Dlaczego przesuwanie przecinka nie zmienia wyniku?'
task: '3{,}6 : 0{,}15'
idea: 'Dzielenie można zapisać jako ułamek, a ułamek wolno rozszerzyć – pomnożyć licznik i mianownik przez tę samą liczbę – bez zmiany jego wartości. Rozszerzamy tak, żeby dzielnik stał się liczbą naturalną.'
steps:
  - eq: '3{,}6 : 0{,}15 = \frac{3{,}6}{0{,}15}'
    op: 'Rozszerzamy ułamek przez $100$'
    why: 'Dzielnik $0{,}15$ ma dwie cyfry po przecinku, więc mnożenie przez $100$ zamienia go w liczbę naturalną $15$. Licznik mnożymy przez to samo – inaczej wartość ułamka by się zmieniła.'
  - eq: '\frac{3{,}6}{0{,}15} = \frac{3{,}6 \cdot 100}{0{,}15 \cdot 100}'
    op: 'Mnożymy przez $100$, czyli przesuwamy przecinek o $2$ miejsca w prawo'
    why: 'W dzielnej brakuje drugiej cyfry po przecinku – uzupełniamy ją zerem: $3{,}6 = 3{,}60$, a stąd $360$.'
  - eq: '\frac{3{,}6 \cdot 100}{0{,}15 \cdot 100} = \frac{360}{15} = 360 : 15'
    op: 'Dzielimy liczby naturalne'
    why: '$15 \cdot 20 = 300$, a pozostałe $60$ to jeszcze $15 \cdot 4$ – razem $20 + 4 = 24$.'
  - eq: '360 : 15 = 24'
    note: 'Sprawdzenie mnożeniem: $24 \cdot 0{,}1 = 2{,}4$ oraz $24 \cdot 0{,}05 = 1{,}2$, a razem $2{,}4 + 1{,}2 = 3{,}6$!'
final: '3{,}6 : 0{,}15 = 24'
result: 'Przesunięcie przecinka o tyle samo miejsc w prawo w obu liczbach odpowiada rozszerzeniu ułamka – iloraz pozostaje równy **$24$**.'
```

Zobacz jeszcze trzy szybkie przykłady:

```derivation
title: 'Trzy szybkie przykłady dzielenia ułamków dziesiętnych'
idea: 'Przesuwamy przecinek w obu liczbach o tyle miejsc, ile cyfr po przecinku ma **dzielnik**. To to samo co pomnożenie dzielnej i dzielnika przez $10$ albo $100$ – a wtedy iloraz się nie zmienia.'
parts:
  - label: '1. Dwie cyfry po przecinku w dzielniku'
    task: '1{,}44 : 0{,}12'
    steps:
      - eq: '1{,}44 : 0{,}12'
        op: 'Przesuwamy przecinek o $2$ miejsca w prawo w obu liczbach'
        why: 'Dzielnik $0{,}12$ ma dwie cyfry po przecinku – po przesunięciu staje się liczbą naturalną $12$.'
      - eq: '144 : 12 = 12'
    final: '1{,}44 : 0{,}12 = 12'
  - label: '2. Dopisywanie zer w dzielnej'
    task: '6 : 0{,}25'
    steps:
      - eq: '6 : 0{,}25'
        op: 'Przesuwamy przecinek o $2$ miejsca w prawo (dopisujemy dwa zera w $6$)'
        why: 'Mnożymy obie liczby przez $100$, aby zamiast $0{,}25$ mieć $25$. Liczba $6$ to $6{,}00$, więc po przesunięciu przecinka staje się $600$.'
      - eq: '600 : 25 = 24'
    final: '6 : 0{,}25 = 24'
  - label: '3. Wystarczy jedno miejsce!'
    task: '0{,}84 : 0{,}7'
    steps:
      - eq: '0{,}84 : 0{,}7'
        op: 'Przesuwamy przecinek o $1$ miejsce w prawo w obu liczbach'
        why: 'Nie musimy usuwać przecinka z dzielnej – wystarczy, że dzielnik $0{,}7$ zamieni się w $7$. Ułamek dziesiętny przez liczbę naturalną dzielimy jak zwykle, pilnując przecinka.'
      - eq: '8{,}4 : 7 = 1{,}2'
    final: '0{,}84 : 0{,}7 = 1{,}2'
result: 'Celem przesuwania przecinka jest zawsze zamiana **dzielnika** na liczbę naturalną.'
```

```callout
kind: wskazowka
title: Przesuwaj przecinek tak, żeby naprawić DZIELNIK
text: |
  Nie musisz pozbywać się przecinka w pierwszej liczbie (dzielnej)! Celem jest to, żeby **druga liczba (dzielnik)** była liczbą naturalną. W $0{,}84 : 0{,}7$ przesuwamy o jedno miejsce do $8{,}4 : 7 = 1{,}2$ – i gotowe!
```

## Poćwicz w praktyce

```match
title: 'Dopasuj ułamek zwykły do jego rozwinięcia dziesiętnego'
pairs:
  - { left: '$\frac{3}{8}$', right: '$0{,}375$' }
  - { left: '$\frac{1}{6}$', right: '$0{,}1(6)$' }
  - { left: '$\frac{2}{3}$', right: '$0{,}(6)$' }
  - { left: '$\frac{9}{25}$', right: '$0{,}36$' }
  - { left: '$\frac{5}{9}$', right: '$0{,}(5)$' }
```

```reveal
title: 'Zadanie 1 – wybierz mądrą postać i oblicz'
prompt: 'Oblicz dokładnie oba wyrażenia, wybierając wygodniejszą postać ułamka: (a) $2{,}5 - \frac{3}{4}$, (b) $1{,}5 \cdot \frac{2}{3} + 0{,}2$.'
hint: 'W (a) łatwo zamienić $\frac{3}{4}$ na ułamek dziesiętny. W (b) zamień $1{,}5$ na ułamek niewłaściwy i zobacz, co się skróci!'
idea: 'Wybieramy postać, w której rachunek jest dokładny i krótki: ułamek o krótkim rozwinięciu skończonym zamieniamy na dziesiętny, a przy ułamku okresowym (jak $\frac{2}{3}$) przechodzimy na ułamki zwykłe.'
parts:
  - label: '(a) Wygodniej w ułamkach dziesiętnych'
    task: '2{,}5 - \frac{3}{4}'
    idea: '$\frac{3}{4} = 0{,}75$ – krótkie rozwinięcie skończone, więc odejmowanie będzie bardzo proste.'
    steps:
      - eq: '2{,}5 - \frac{3}{4} = 2{,}5 - 0{,}75'
        op: 'Odejmujemy ułamki dziesiętne'
        why: 'Wyrównujemy przecinki i dopisujemy zero: $2{,}5 = 2{,}50$. Wtedy odejmujemy setne od setnych, dziesiąte od dziesiątych, całości od całości.'
      - eq: '2{,}50 - 0{,}75 = 1{,}75'
    final: '2{,}5 - \frac{3}{4} = 1{,}75 = 1\frac{3}{4}'
  - label: '(b) Najpierw mnożenie w ułamkach zwykłych'
    task: '1{,}5 \cdot \frac{2}{3} + 0{,}2'
    idea: '$1{,}5 = \frac{15}{10} = \frac{3}{2}$, a obok stoi $\frac{2}{3}$ – te ułamki są swoimi odwrotnościami. Kolejność działań: najpierw mnożenie, potem dodawanie.'
    steps:
      - eq: '1{,}5 \cdot \frac{2}{3} + 0{,}2 = \frac{3}{2} \cdot \frac{2}{3} + 0{,}2'
        op: 'Mnożymy ułamki'
        why: 'Licznik razy licznik, mianownik razy mianownik: $\frac{3 \cdot 2}{2 \cdot 3} = \frac{6}{6} = 1$. Liczba pomnożona przez swoją odwrotność zawsze daje $1$.'
      - eq: '\frac{3}{2} \cdot \frac{2}{3} + 0{,}2 = 1 + 0{,}2'
        op: 'Dodajemy $0{,}2$'
      - eq: '1 + 0{,}2 = 1{,}2'
    final: '1{,}5 \cdot \frac{2}{3} + 0{,}2 = 1{,}2'
```

```reveal
title: 'Zadanie 2 – rozlewanie soku na przyjęciu'
prompt: 'W dzbanku jest **$1{,}8\ \text{l}$** soku jabłkowego. Ile pełnych szklanek o pojemności **$0{,}15\ \text{l}$** można napełnić tym sokiem?'
hint: 'Podziel $1{,}8$ przez $0{,}15$, przesuwając przecinek o 2 miejsca w prawo w obu liczbach.'
idea: 'Pytamy, ile razy pojemność szklanki ($0{,}15\text{ l}$) mieści się w całym dzbanku ($1{,}8\text{ l}$) – to dzielenie. Dzielnik ma dwie cyfry po przecinku, więc przecinek przesuwamy o $2$ miejsca.'
steps:
  - eq: '1{,}8 : 0{,}15'
    op: 'Przesuwamy przecinek o $2$ miejsca w prawo w obu liczbach'
    why: 'To tak, jakby obie liczby pomnożyć przez $100$ – iloraz się nie zmienia. Do $1{,}8$ dopisujemy zero: $1{,}80$, a stąd $180$.'
  - eq: '180 : 15'
    op: 'Dzielimy liczby naturalne'
    why: 'Ponieważ $15 \cdot 10 = 150$ i zostaje $30 = 15 \cdot 2$, razem dostajemy $10 + 2 = 12$.'
  - eq: '180 : 15 = 12'
    note: 'Sprawdzenie mnożeniem: $12 \cdot 0{,}1 = 1{,}2$ oraz $12 \cdot 0{,}05 = 0{,}6$, razem $1{,}2 + 0{,}6 = 1{,}8\text{ l}$.'
final: '1{,}8\text{ l} : 0{,}15\text{ l} = 12'
result: 'Można napełnić dokładnie **$12$ pełnych szklanek**.'
```

```reveal
title: 'Zadanie 3 – okres i zaokrąglanie'
prompt: 'Zapisz ułamek $\frac{5}{6}$ w postaci rozwinięcia dziesiętnego okresowego, a następnie zaokrąglij tę liczbę do części dziesiątych i do części setnych.'
hint: 'Podziel pisemnie $5 : 6$ i sprawdź, od którego miejsca powtarza się ta sama reszta.'
idea: 'Dzielimy $5 : 6$ jak pisemnie i pilnujemy reszt: gdy reszta się powtórzy, cyfry też zaczną się powtarzać – to okres. Przy zaokrąglaniu patrzymy tylko na pierwszą odrzucaną cyfrę.'
parts:
  - label: 'Rozwinięcie okresowe'
    task: '\frac{5}{6} = 5 : 6'
    steps:
      - text: 'W całościach mamy $0$, dopisujemy zero do reszty $5$ i dzielimy $50 : 6 = 8$ (reszty $2$). Następnie znów dopisujemy zero: $20 : 6 = 3$ (reszty $2$).'
        eq: '\frac{5}{6} = 0{,}8333\ldots'
        op: 'Zamykamy powtarzającą się cyfrę $3$ w nawiasie (okres)'
        why: 'Reszta $2$ wróciła, więc każdy następny krok będzie taki sam: w $20$ szóstka mieści się $3$ razy i znów zostaje $2$. Okres obejmuje tylko cyfry, które powtarzają się w nieskończoność – ósemka stoi przed okresem.'
      - eq: '\frac{5}{6} = 0{,}8(3)'
    final: '\frac{5}{6} = 0{,}8(3)'
  - label: 'Zaokrąglenie do części dziesiątych'
    task: '0{,}8(3)'
    steps:
      - eq: '0{,}8(3) = 0{,}8333\ldots'
        op: 'Patrzymy na pierwszą odrzucaną cyfrę – części setne'
        why: 'Zostawiamy jedną cyfrę po przecinku ($8$). Pierwsza odrzucana cyfra to $3 < 5$, więc zaokrąglamy w dół – ósemka zostaje bez zmian.'
      - eq: '0{,}8333\ldots \approx 0{,}8'
    final: '0{,}8(3) \approx 0{,}8'
  - label: 'Zaokrąglenie do części setnych'
    task: '0{,}8(3)'
    steps:
      - eq: '0{,}8(3) = 0{,}8333\ldots'
        op: 'Patrzymy na pierwszą odrzucaną cyfrę – części tysięczne'
        why: 'Zostawiamy dwie cyfry po przecinku ($83$). Pierwsza odrzucana cyfra to znów $3 < 5$, więc zaokrąglamy w dół.'
      - eq: '0{,}8333\ldots \approx 0{,}83'
    final: '0{,}8(3) \approx 0{,}83'
```

## Sprawdź się

```quiz
title: 'Sprawdź działania na ułamkach zwykłych i dziesiętnych'
questions:
  - question: 'Który z poniższych ułamków zwykłych ma rozwinięcie dziesiętne NIESKOŃCZONE okresowe?'
    options:
      - text: '$\frac{5}{6}$'
        correct: true
      - text: '$\frac{3}{8}$'
        feedback: 'Mianownik $8 = 2 \cdot 2 \cdot 2$ składa się z samych dwójek: $\frac{3}{8} = 0{,}375$ (rozwinięcie skończone).'
      - text: '$\frac{9}{15}$'
        feedback: 'Po skróceniu przez $3$ dostajemy $\frac{3}{5}$, czyli $0{,}6$ – to rozwinięcie skończone!'
      - text: '$\frac{7}{25}$'
        feedback: 'Rozszerzając przez $4$, dostajemy $\frac{28}{100}$, czyli $0{,}28$ (rozwinięcie skończone).'
    explanation: 'Ułamek $\frac{5}{6}$ jest nieskracalny, a w jego mianowniku występuje czynnik $3$ ($6 = 2 \cdot 3$), więc daje rozwinięcie okresowe $0{,}8(3)$.'
  - question: 'Ile wynosi dokładny wynik dodawania $0{,}4 + \frac{1}{3}$?'
    options:
      - text: '$\frac{11}{15}$'
        correct: true
      - text: '$0{,}73$'
        feedback: 'To tylko przybliżenie! Ułamek $\frac{1}{3}$ nie jest równy $0{,}33$, tylko $0{,}3333\ldots$'
      - text: '$\frac{5}{13}$'
        feedback: 'Nie dodajemy osobno liczników i mianowników – trzeba sprowadzić ułamki do wspólnego mianownika.'
      - text: '$\frac{7}{15}$'
        feedback: 'Ułamek $0{,}4$ to $\frac{2}{5}$, czyli $\frac{6}{15}$, a $\frac{1}{3} = \frac{5}{15}$. Dodaj liczniki $6 + 5$.'
    explanation: |
      Zamieniamy $0{,}4$ na ułamek zwykły ($\frac{4}{10}$) i skracamy przez $2$:

      $$
      0{,}4 = \frac{2}{5}
      $$

      Sprowadzamy oba ułamki do wspólnego mianownika $15$:

      $$
      \frac{2}{5} + \frac{1}{3} = \frac{6}{15} + \frac{5}{15}
      $$

      Dodajemy liczniki:

      $$
      \frac{6}{15} + \frac{5}{15} = \frac{11}{15}
      $$
  - question: 'Które porównanie ułamków jest prawdziwe?'
    options:
      - text: '$\frac{1}{3} > 0{,}33$'
        correct: true
      - text: '$\frac{1}{3} = 0{,}33$'
        feedback: '$\frac{1}{3} = 0{,}3333\ldots$, a $0{,}33 = 0{,}3300\ldots$ – różnią się od trzeciego miejsca po przecinku.'
      - text: '$\frac{5}{8} < 0{,}6$'
        feedback: '$\frac{5}{8} = 0{,}625$, a $0{,}625$ jest większe od $0{,}600$.'
      - text: '$0{,}1(6) > 0{,}2$'
        feedback: 'Porównaj cyfry na miejscu części dziesiątych: $1 < 2$, więc $0{,}1666\ldots < 0{,}2$.'
    explanation: |
      Wypisujemy kolejne cyfry obu liczb:

      $$
      \frac{1}{3} = 0{,}3333\ldots, \qquad 0{,}33 = 0{,}3300\ldots
      $$

      Na miejscu części tysięcznych mamy $3 > 0$, zatem:

      $$
      \frac{1}{3} > 0{,}33
      $$
  - question: 'Oblicz iloraz $4{,}5 : 0{,}15$.'
    options:
      - text: '$30$'
        correct: true
      - text: '$3$'
        feedback: 'Przesuń przecinek o dwa miejsca w obu liczbach: $4{,}5$ zamienia się w $450$, a nie $45$.'
      - text: '$0{,}3$'
        feedback: 'Dzielisz przez liczbę dużo mniejszą od $1$, więc wynik musi być większy od $4{,}5$!'
      - text: '$300$'
        feedback: 'Sprawdź mnożeniem: $300 \cdot 0{,}15 = 45$, a nie $4{,}5$.'
    explanation: |
      Przesuwamy przecinek o $2$ miejsca w prawo w obu liczbach:

      $$
      4{,}5 : 0{,}15 = 450 : 15
      $$

      Wykonujemy dzielenie:

      $$
      450 : 15 = 30
      $$
  - question: 'Liczbę $2{,}4(7)$ zaokrąglono do części setnych. Jaki wynik otrzymano?'
    options:
      - text: '$2{,}48$'
        correct: true
      - text: '$2{,}47$'
        feedback: 'Wypisz kilka cyfr: $2{,}4(7) = 2{,}4777\ldots$ Pierwsza odrzucana cyfra (tysięczne) to $7$, więc zaokrąglamy w górę!'
      - text: '$2{,}5$'
        feedback: 'To zaokrąglenie do części dziesiątych, a nie do setnych.'
      - text: '$2{,}478$'
        feedback: 'To zaokrąglenie do części tysięcznych.'
    explanation: |
      Rozwijamy zapis okresowy:

      $$
      2{,}4(7) = 2{,}4777\ldots
      $$

      Na miejscu części setnych stoi $7$, a pierwsza odrzucana cyfra (tysięczne) to również $7 \ge 5$, więc zaokrąglamy w górę:

      $$
      2{,}4(7) \approx 2{,}48
      $$
```

## Podsumowanie

- Ułamek nieskracalny ma **rozwinięcie dziesiętne skończone**, gdy w rozkładzie jego mianownika na czynniki pierwsze są wyłącznie liczby $2$ i $5$. W przeciwnym razie daje **rozwinięcie nieskończone okresowe** (np. $\frac{1}{3} = 0{,}(3)$, $\frac{1}{6} = 0{,}1(6)$).
- Gdy w jednym działaniu występują ułamek zwykły i dziesiętny, wybieraj wygodniejszą postać; przy ułamkach okresowych **zawsze przechodź na ułamki zwykłe**, żeby zachować dokładny wynik.
- Aby **zaokrąglić ułamek dziesiętny**, patrz na pierwszą odrzucaną cyfrę po prawej: $0$–$4$ w dół, $5$–$9$ w górę.
- Przy **dzieleniu ułamków dziesiętnych** przesuwaj przecinek w prawo o tyle samo miejsc w obu liczbach, aż dzielnik stanie się liczbą naturalną.
