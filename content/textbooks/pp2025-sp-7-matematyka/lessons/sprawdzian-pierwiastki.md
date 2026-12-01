---
title: "Sprawdzian: pierwiastki"
requirements: ["kl7-8.II.1", "kl7-8.II.2", "kl7-8.II.3", "kl7-8.II.4", "kl7-8.II.5"]
minutes: 45
status: szkic
goals:
  - 'sprawdzisz pełne opanowanie umiejętności z rozdziału 3: obliczanie, szacowanie, porównywanie i upraszczanie pierwiastków,'
  - 'rozwiążesz 8 przekrojowych zadań egzaminacyjnych w zeszycie oraz test wielokrotnego wyboru,'
  - 'ocenisz swój wynik na podstawie jasnej punktacji i zaplanujesz ewentualną powtórkę.'
keywords: [sprawdzian, pierwiastki, pierwiastek kwadratowy, pierwiastek sześcienny, szacowanie, wyłączanie czynnika, samoocena]
---

## Jak pracować ze sprawdzianem?

Przed Tobą pełny sprawdzian podsumowujący rozdział 3 (**Pierwiastki – jak cofnąć potęgowanie**). Aby wynik był jak najbardziej wiarygodny:

1. Przygotuj czystą kartkę lub zeszyt i długopis. Z kalkulatora skorzystaj **wyłącznie w Zadaniu 8**!
2. Najpierw rozwiąż samodzielnie **wszystkie 8 zadań otwartych** z Części I – dopiero po zakończeniu odsłaniaj odpowiedzi i przyznawaj sobie punkty (łącznie do zdobycia **20 punktów**).
3. Następnie rozwiąż **8-pytaniowy test** w Części II.
4. Na końcu skorzystaj z tabeli samooceny, aby sprawdzić, które zagadnienia masz już w małym palcu, a co warto jeszcze poćwiczyć.

```callout
kind: wskazowka
title: Zasady przyznawania punktów w Części I
text: 'Za każdy w pełni poprawny podpunkt z pełnym tokiem rozumowania przyznaj sobie ułamek punktów przypisanych do zadania (np. w zadaniu za $2\ \text{pkt}$ z czterema podpunktami każdy podpunkt to $0{,}5\ \text{pkt}$). Jeśli wynik jest błędny wyłącznie z powodu drobnej pomyłki rachunkowej w ostatnim kroku, a metoda jest wzorowa – przyznaj połowę punktów za ten podpunkt.'
```

## Część I – Osiem zadań otwartych (20 punktów)

```reveal
title: 'Zadanie 1 (2 pkt) – dokładne pierwiastki ułamków i liczb ujemnych'
prompt: 'Oblicz bez użycia kalkulatora: a) $\sqrt{2\frac{7}{9}}$, b) $\sqrt{0{,}0169}$, c) $\sqrt[3]{-0{,}125}$, d) $\sqrt[3]{-1\frac{61}{64}}$.'
hint: 'Liczby mieszane zamień najpierw na ułamki niewłaściwe. Sprawdź wynik, podnosząc go z powrotem do kwadratu lub sześcianu.'
idea: 'Pierwiastek kwadratowy to liczba, która pomnożona przez siebie daje liczbę pod pierwiastkiem; sześcienny – która pomnożona przez siebie trzy razy. Z ułamka pierwiastkujemy osobno licznik i mianownik, a liczbę mieszaną najpierw zamieniamy na ułamek niewłaściwy.'
parts:
  - label: 'a) ($0{,}5\ \text{pkt}$)'
    task: '\sqrt{2\frac{7}{9}}'
    steps:
      - eq: '2\frac{7}{9} = \frac{18}{9} + \frac{7}{9} = \frac{25}{9}'
        op: 'Pierwiastkujemy osobno licznik i mianownik'
        why: '$\frac{5}{3} \cdot \frac{5}{3} = \frac{25}{9}$, bo $5 \cdot 5 = 25$ i $3 \cdot 3 = 9$.'
      - eq: '\sqrt{\frac{25}{9}} = \frac{5}{3} = 1\frac{2}{3}'
    final: '\sqrt{2\frac{7}{9}} = 1\frac{2}{3}'
  - label: 'b) ($0{,}5\ \text{pkt}$)'
    task: '\sqrt{0{,}0169}'
    steps:
      - text: 'Szukamy liczby, która pomnożona przez siebie da $0{,}0169$. Bez przecinka: $13 \cdot 13 = 169$, a cztery cyfry po przecinku to dwa czynniki po dwie cyfry po przecinku.'
        eq: '0{,}13 \cdot 0{,}13 = 0{,}0169'
    final: '\sqrt{0{,}0169} = 0{,}13'
  - label: 'c) ($0{,}5\ \text{pkt}$)'
    task: '\sqrt[3]{-0{,}125}'
    steps:
      - text: 'Szukamy liczby, która pomnożona przez siebie trzy razy da $-0{,}125$. Bez znaku i przecinka: $5^3 = 125$, a trzy cyfry po przecinku to trzy czynniki po jednej cyfrze po przecinku.'
        eq: '0{,}5 \cdot 0{,}5 \cdot 0{,}5 = 0{,}125'
        op: 'Dokładamy minus'
        why: 'Pierwiastek sześcienny z liczby ujemnej istnieje i jest ujemny: z trzech minusów dwa łączą się w parę, a jeden zostaje.'
      - eq: '(-0{,}5)^3 = -0{,}125'
    final: '\sqrt[3]{-0{,}125} = -0{,}5'
  - label: 'd) ($0{,}5\ \text{pkt}$)'
    task: '\sqrt[3]{-1\frac{61}{64}}'
    steps:
      - eq: '-1\frac{61}{64} = -\left(\frac{64}{64} + \frac{61}{64}\right) = -\frac{125}{64}'
        op: 'Pierwiastkujemy licznik i mianownik, minus zostaje'
        why: '$5^3 = 125$ i $4^3 = 64$, więc $\left(-\frac{5}{4}\right)^3 = -\frac{125}{64}$ – nieparzysta potęga zachowuje minus.'
      - eq: '\sqrt[3]{-\frac{125}{64}} = -\frac{5}{4} = -1\frac{1}{4}'
    final: '\sqrt[3]{-1\frac{61}{64}} = -1\frac{1}{4}'
```

```reveal
title: 'Zadanie 2 (2 pkt) – szacowanie bez kalkulatora'
prompt: 'Znajdź dwie kolejne liczby całkowite, między którymi leży każda z liczb: a) $\sqrt{150}$, b) $\sqrt[3]{90}$, c) $14 - \sqrt{30}$.'
hint: 'Dla a) użyj kwadratów ($12^2$ i $13^2$), dla b) sześcianów ($4^3$ i $5^3$), a dla c) zacznij od oszacowania $\sqrt{30}$.'
idea: 'Im większa liczba pod pierwiastkiem, tym większy pierwiastek. Liczbę zamykamy więc między dwoma sąsiednimi kwadratami (dla $\sqrt{\ }$) albo sześcianami (dla $\sqrt[3]{\ }$) liczb całkowitych.'
parts:
  - label: 'a) ($0{,}5\ \text{pkt}$)'
    task: '\sqrt{150}'
    steps:
      - text: 'Sąsiednie kwadraty: $12^2 = 144$ i $13^2 = 169$.'
        eq: '144 < 150 < 169'
        op: 'Pierwiastkujemy wszystkie trzy liczby'
        why: 'Większa liczba ma większy pierwiastek, więc nierówności zostają takie same.'
      - eq: '12 < \sqrt{150} < 13'
    final: '12 < \sqrt{150} < 13'
  - label: 'b) ($0{,}5\ \text{pkt}$)'
    task: '\sqrt[3]{90}'
    steps:
      - text: 'Sąsiednie sześciany: $4^3 = 64$ i $5^3 = 125$.'
        eq: '64 < 90 < 125'
        op: 'Wyciągamy pierwiastek sześcienny ze wszystkich trzech liczb'
        why: 'Większa liczba ma większy pierwiastek sześcienny, więc nierówności zostają takie same.'
      - eq: '4 < \sqrt[3]{90} < 5'
    final: '4 < \sqrt[3]{90} < 5'
  - label: 'c) ($1\ \text{pkt}$)'
    task: '14 - \sqrt{30}'
    steps:
      - text: 'Najpierw samo $\sqrt{30}$. Sąsiednie kwadraty: $5^2 = 25$ i $6^2 = 36$.'
        eq: '25 < 30 < 36'
        op: 'Pierwiastkujemy wszystkie trzy liczby'
        why: 'Większa liczba ma większy pierwiastek – $\sqrt{30}$ to „pięć z kawałkiem”.'
      - eq: '5 < \sqrt{30} < 6'
        op: 'Odejmujemy $\sqrt{30}$ od $14$'
        why: 'Od $14$ odejmujemy trochę więcej niż $5$, ale mniej niż $6$. Im więcej odejmujemy, tym mniej zostaje – dlatego granice zamieniają się miejscami: $14 - 6 = 8$ to dolna granica, a $14 - 5 = 9$ górna.'
      - eq: '8 < 14 - \sqrt{30} < 9'
    final: '8 < 14 - \sqrt{30} < 9'
```

```reveal
title: 'Zadanie 3 (2 pkt) – porównywanie liczb z pierwiastkami'
prompt: 'Porównaj podane pary liczb bez użycia kalkulatora (wstaw znak $<$, $>$ lub $=$ i zapisz uzasadnienie): a) $3\sqrt{7}$ oraz $4\sqrt{4}$, b) $2\sqrt[3]{7}$ oraz $3\sqrt[3]{2}$.'
hint: 'Włącz czynniki stojące przed pierwiastkami z powrotem pod znak pierwiastka.'
idea: 'Liczbę stojącą przed pierwiastkiem włączamy pod pierwiastek, a potem porównujemy same liczby pod pierwiastkami – większa liczba ma większy pierwiastek.'
parts:
  - label: 'a) ($1\ \text{pkt}$)'
    task: '3\sqrt{7} \quad \text{i} \quad 4\sqrt{4}'
    idea: 'Pod pierwiastek kwadratowy czynnik wchodzi jako swój kwadrat: $3 = \sqrt{9}$, a iloczyn pierwiastków to pierwiastek iloczynu. Druga liczba to po prostu $4 \cdot 2$, bo $\sqrt{4} = 2$.'
    steps:
      - eq: '3\sqrt{7} = \sqrt{9 \cdot 7} = \sqrt{63}, \qquad 4\sqrt{4} = 4 \cdot 2 = 8 = \sqrt{64}'
        op: 'Porównujemy liczby pod pierwiastkami: $63 < 64$'
        why: 'Mniejsza liczba pod pierwiastkiem daje mniejszy pierwiastek.'
      - eq: '\sqrt{63} < \sqrt{64}'
    final: '3\sqrt{7} < 4\sqrt{4}'
  - label: 'b) ($1\ \text{pkt}$)'
    task: '2\sqrt[3]{7} \quad \text{i} \quad 3\sqrt[3]{2}'
    idea: 'Pod pierwiastek sześcienny czynnik wchodzi jako swój sześcian: $2 = \sqrt[3]{8}$, bo $2^3 = 8$, oraz $3 = \sqrt[3]{27}$, bo $3^3 = 27$.'
    steps:
      - eq: '2\sqrt[3]{7} = \sqrt[3]{8 \cdot 7} = \sqrt[3]{56}, \qquad 3\sqrt[3]{2} = \sqrt[3]{27 \cdot 2} = \sqrt[3]{54}'
        op: 'Porównujemy liczby pod pierwiastkami: $56 > 54$'
        why: 'Większa liczba ma większy pierwiastek sześcienny.'
      - eq: '\sqrt[3]{56} > \sqrt[3]{54}'
    final: '2\sqrt[3]{7} > 3\sqrt[3]{2}'
```

```reveal
title: 'Zadanie 4 (3 pkt) – mnożenie i dzielenie pierwiastków'
prompt: 'Oblicz bez kalkulatora: a) $\sqrt{12} \cdot \sqrt{27}$, b) $\frac{\sqrt{147}}{\sqrt{3}}$, c) $\frac{\sqrt[3]{-162}}{\sqrt[3]{6}}$.'
hint: 'Połącz pierwiastki tego samego stopnia pod jednym wspólnym znakiem.'
idea: 'Pierwiastki tego samego stopnia można połączyć pod jednym znakiem: iloczyn pierwiastków to pierwiastek iloczynu, a iloraz – pierwiastek ilorazu. Opłaca się to, gdy pod wspólnym pierwiastkiem wyjdzie dokładny kwadrat (albo sześcian).'
parts:
  - label: 'a) ($1\ \text{pkt}$)'
    task: '\sqrt{12} \cdot \sqrt{27}'
    steps:
      - eq: '\sqrt{12} \cdot \sqrt{27} = \sqrt{12 \cdot 27}'
        op: 'Mnożymy pod pierwiastkiem: $12 \cdot 27 = 324$'
        why: '$324 = 18 \cdot 18$, więc pierwiastek wychodzi dokładny – choć ani $\sqrt{12}$, ani $\sqrt{27}$ osobno nie są liczbami całkowitymi.'
      - eq: '\sqrt{324} = 18'
    final: '\sqrt{12} \cdot \sqrt{27} = 18'
  - label: 'b) ($1\ \text{pkt}$)'
    task: '\frac{\sqrt{147}}{\sqrt{3}}'
    steps:
      - eq: '\frac{\sqrt{147}}{\sqrt{3}} = \sqrt{\frac{147}{3}}'
        op: 'Dzielimy pod pierwiastkiem: $147 : 3 = 49$'
        why: '$49 = 7 \cdot 7$ – znany kwadrat.'
      - eq: '\sqrt{49} = 7'
    final: '\frac{\sqrt{147}}{\sqrt{3}} = 7'
  - label: 'c) ($1\ \text{pkt}$)'
    task: '\frac{\sqrt[3]{-162}}{\sqrt[3]{6}}'
    steps:
      - eq: '\frac{\sqrt[3]{-162}}{\sqrt[3]{6}} = \sqrt[3]{\frac{-162}{6}}'
        op: 'Dzielimy pod pierwiastkiem: $-162 : 6 = -27$'
        why: 'Liczba ujemna podzielona przez dodatnią daje wynik ujemny. A $(-3)^3 = -27$, więc pierwiastek sześcienny wychodzi dokładny i ujemny.'
      - eq: '\sqrt[3]{-27} = -3'
    final: '\frac{\sqrt[3]{-162}}{\sqrt[3]{6}} = -3'
```

```reveal
title: 'Zadanie 5 (2 pkt) – uzasadnienie przez kontrprzykład'
prompt: 'Oceń, czy poniższe zdanie jest prawdziwe, czy fałszywe: „Dla dowolnych liczb dodatnich $a$ i $b$ zachodzi równość $\sqrt{a + b} = \sqrt{a} + \sqrt{b}$”. Swoją odpowiedź uzasadnij.'
hint: 'Sprawdź równość na parze znanych kwadratów, na przykład $a = 9, b = 16$ albo $a = 36, b = 64$.'
intro: 'Przyjmijmy kontrprzykład $a = 36$ oraz $b = 64$ (poprawna jest też każda inna para liczb dodatnich, np. $a = 9, b = 16$ lub $a = 1, b = 1$):'
idea: 'Zdanie „dla dowolnych liczb” obala jeden kontrprzykład – jedna para liczb, dla której równość nie zachodzi. Liczymy osobno lewą i prawą stronę; kolejność działań jest w nich różna: po lewej najpierw dodajemy, a potem pierwiastkujemy, po prawej odwrotnie.'
steps:
  - eq: 'L = \sqrt{36 + 64} = \sqrt{100} = 10'
  - eq: 'P = \sqrt{36} + \sqrt{64} = 6 + 8 = 14'
    note: '$1\ \text{pkt}$ – poprawny kontrprzykład.'
    op: 'Porównujemy $L$ i $P$'
    why: 'Wyszły różne liczby, więc dla $a = 36$ i $b = 64$ równość nie zachodzi. Zdanie twierdziło, że zachodzi dla **dowolnych** liczb – jeden kontrprzykład wystarczy, żeby je obalić.'
  - eq: '10 \neq 14'
    note: '$1\ \text{pkt}$ – ocena zdania.'
final: '\sqrt{36 + 64} \neq \sqrt{36} + \sqrt{64}'
result: 'Zdanie jest **fałszywe** ($1\ \text{pkt}$ za ocenę, $1\ \text{pkt}$ za poprawny kontrprzykład).'
```

```reveal
title: 'Zadanie 6 (3 pkt) – wyłączanie czynnika i dodawanie pierwiastków'
prompt: 'Zapisz wyrażenia w najprostszej postaci: a) $\sqrt{75} + \sqrt{48} - \sqrt{27}$, b) $\sqrt[3]{40} + \sqrt[3]{135}$.'
hint: 'W a) szukaj kwadratów dających resztę $3$, a w b) sześcianów dających resztę $5$.'
idea: 'Pierwiastki dodajemy tylko wtedy, gdy są takie same – jak wyrazy podobne. Żeby takie się pojawiły, rozkładamy liczbę pod pierwiastkiem na iloczyn z kwadratem (lub sześcianem) liczby całkowitej i wyłączamy go przed pierwiastek – bo pierwiastek z iloczynu to iloczyn pierwiastków.'
parts:
  - label: 'a) ($1{,}5\ \text{pkt}$)'
    task: '\sqrt{75} + \sqrt{48} - \sqrt{27}'
    steps:
      - eq: '\sqrt{75} + \sqrt{48} - \sqrt{27}'
        op: 'Każdą liczbę zapisujemy jako kwadrat razy $3$'
        why: '$75 = 25 \cdot 3$, $48 = 16 \cdot 3$ oraz $27 = 9 \cdot 3$ – dzięki temu pod każdym pierwiastkiem zostanie ta sama trójka.'
      - eq: '\sqrt{25 \cdot 3} + \sqrt{16 \cdot 3} - \sqrt{9 \cdot 3}'
        op: 'Wyłączamy czynniki przed pierwiastek'
        why: '$\sqrt{25 \cdot 3} = \sqrt{25} \cdot \sqrt{3} = 5\sqrt{3}$; tak samo $\sqrt{16} = 4$ i $\sqrt{9} = 3$.'
      - eq: '5\sqrt{3} + 4\sqrt{3} - 3\sqrt{3}'
        op: 'Redukujemy wyrazy podobne: $5 + 4 - 3 = 6$'
        why: 'Liczymy „sztuki” $\sqrt{3}$, tak jak $5x + 4x - 3x = 6x$.'
      - eq: '6\sqrt{3}'
    final: '\sqrt{75} + \sqrt{48} - \sqrt{27} = 6\sqrt{3}'
  - label: 'b) ($1{,}5\ \text{pkt}$)'
    task: '\sqrt[3]{40} + \sqrt[3]{135}'
    steps:
      - eq: '\sqrt[3]{40} + \sqrt[3]{135}'
        op: 'Każdą liczbę zapisujemy jako sześcian razy $5$'
        why: '$40 = 8 \cdot 5$, gdzie $8 = 2^3$, oraz $135 = 27 \cdot 5$, gdzie $27 = 3^3$. Pod oboma pierwiastkami zostanie ta sama piątka.'
      - eq: '\sqrt[3]{8 \cdot 5} + \sqrt[3]{27 \cdot 5}'
        op: 'Wyłączamy czynniki przed pierwiastek'
        why: '$\sqrt[3]{8} = 2$, bo $2 \cdot 2 \cdot 2 = 8$, oraz $\sqrt[3]{27} = 3$, bo $3 \cdot 3 \cdot 3 = 27$.'
      - eq: '2\sqrt[3]{5} + 3\sqrt[3]{5}'
        op: 'Dodajemy współczynniki: $2 + 3 = 5$'
      - eq: '5\sqrt[3]{5}'
    final: '\sqrt[3]{40} + \sqrt[3]{135} = 5\sqrt[3]{5}'
```

```reveal
title: 'Zadanie 7 (3 pkt) – łączenie potęg, nawiasów i pierwiastków'
prompt: 'Oblicz wartość wyrażenia krok po kroku: $\left(\frac{1}{2}\right)^{-3} + \sqrt[3]{-64} \cdot (3 - \sqrt{25}) - (-2)^2$.'
hint: 'Najpierw policz wnętrze nawiasu $(3 - \sqrt{25})$, zamień potęgę z ujemnym wykładnikiem i wyznacz pierwiastek sześcienny.'
idea: 'Kolejność działań: najpierw potęgi i pierwiastki, potem nawias, mnożenie, a na końcu dodawanie i odejmowanie. Każdą potęgę i każdy pierwiastek zamieniamy na liczbę, uważając na znaki.'
steps:
  - eq: '\left(\frac{1}{2}\right)^{-3} + \sqrt[3]{-64} \cdot (3 - \sqrt{25}) - (-2)^2'
    op: 'Potęga o wykładniku ujemnym: $\left(\frac{1}{2}\right)^{-3} = 2^3 = 8$'
    why: 'Wykładnik ujemny odwraca podstawę: odwrotnością $\frac{1}{2}$ jest $2$. Zostaje zwykła potęga $2^3 = 2 \cdot 2 \cdot 2$.'
  - eq: '8 + \sqrt[3]{-64} \cdot (3 - \sqrt{25}) - (-2)^2'
    op: 'Pierwiastki: $\sqrt[3]{-64} = -4$ oraz $\sqrt{25} = 5$'
    why: '$(-4) \cdot (-4) \cdot (-4) = -64$ – z trzech minusów jeden zostaje bez pary, więc wynik jest ujemny. A $5 \cdot 5 = 25$.'
  - eq: '8 + (-4) \cdot (3 - 5) - (-2)^2'
    op: 'Potęga: $(-2)^2 = 4$'
    why: 'Minus jest w nawiasie, więc mnożymy $(-2) \cdot (-2)$ – para minusów daje plus. Minus przed nawiasem to odejmowanie i zostaje bez zmian.'
  - eq: '8 + (-4) \cdot (3 - 5) - 4'
    note: '$1{,}5\ \text{pkt}$ – potęgi i pierwiastki zamienione na liczby.'
    op: 'Obliczamy nawias: $3 - 5 = -2$'
    why: 'Nawias liczymy przed mnożeniem – mnożymy przez cały jego wynik.'
  - eq: '8 + (-4) \cdot (-2) - 4'
    op: 'Mnożymy: $(-4) \cdot (-2) = +8$'
    why: 'Iloczyn dwóch liczb ujemnych jest dodatni. Mnożenie wykonujemy przed dodawaniem i odejmowaniem.'
  - eq: '8 + 8 - 4 = 16 - 4 = 12'
    note: '$1\ \text{pkt}$ – mnożenie, $0{,}5\ \text{pkt}$ – wynik.'
final: '\left(\frac{1}{2}\right)^{-3} + \sqrt[3]{-64} \cdot (3 - \sqrt{25}) - (-2)^2 = 12'
result: 'Wartość całego wyrażenia wynosi **$12$**.'
```

```reveal
title: 'Zadanie 8 (3 pkt) – zadanie praktyczne (tu użyj kalkulatora!)'
prompt: 'W ogrodzie znajduje się kwadratowa rabata kwiatowa o polu $30\ \text{m}^2$, a obok niej stoi sześcienna donica o objętości $0{,}216\ \text{m}^3$. a) Oblicz długość krawędzi donicy w centymetrach. b) Oblicz z pomocą kalkulatora obwód kwadratowej rabaty z dokładnością do $0{,}01\ \text{m}$ oraz podaj, ile pełnych jednometrowych obrzeży ogrodowych trzeba kupić, aby ją otoczyć.'
hint: 'Pamiętaj, że $1\ \text{m} = 100\ \text{cm}$. W podpunkcie b) najpierw pomnóż dokładniejszy wynik z kalkulatora przez $4$, a dopiero na końcu zaokrąglij!'
idea: 'Objętość sześcianu to krawędź razy krawędź razy krawędź, a pole kwadratu to bok razy bok. Dlatego krawędź donicy to pierwiastek sześcienny z objętości, a bok rabaty – pierwiastek kwadratowy z pola.'
parts:
  - label: 'a) krawędź donicy ($1\ \text{pkt}$)'
    task: 'a = \sqrt[3]{0{,}216\ \text{m}^3}'
    steps:
      - text: '$0{,}6 \cdot 0{,}6 \cdot 0{,}6 = 0{,}216$, bo $6^3 = 216$, a trzy czynniki po jednej cyfrze po przecinku dają trzy cyfry po przecinku.'
        eq: 'a = \sqrt[3]{0{,}216\ \text{m}^3} = 0{,}6\ \text{m}'
        op: 'Zamieniamy metry na centymetry'
        why: 'Pytanie dotyczy centymetrów, a $1\ \text{m} = 100\ \text{cm}$ – każdy metr to sto centymetrów, więc mnożymy przez $100$.'
      - eq: 'a = 0{,}6 \cdot 100\ \text{cm} = 60\ \text{cm}'
    final: 'a = 60\ \text{cm}'
  - label: 'b) obwód rabaty ($1\ \text{pkt}$)'
    task: '\text{Obw} = 4 \cdot \sqrt{30}\ \text{m}'
    steps:
      - eq: 'b = \sqrt{30} \approx 5{,}4772\ \text{m}'
        op: 'Mnożymy bok przez $4$ i zaokrąglamy do $0{,}01\ \text{m}$'
        why: 'Kwadrat ma cztery równe boki. Do obliczeń zostawiamy więcej cyfr po przecinku, a zaokrąglamy dopiero obwód – inaczej błąd zaokrąglenia boku zostałby pomnożony przez $4$.'
      - eq: '\text{Obw} = 4 \cdot 5{,}4772\ \text{m} \approx 21{,}91\ \text{m}'
    final: '\text{Obw} \approx 21{,}91\ \text{m}'
  - label: 'b) liczba obrzeży ($1\ \text{pkt}$)'
    steps:
      - eq: '21\ \text{m} < 21{,}91\ \text{m} < 22\ \text{m}'
        op: 'Zaokrąglamy w górę'
        why: '$21$ obrzeży dałoby tylko $21\ \text{m}$ – zabrakłoby ponad $90\ \text{cm}$. Obrzeża mają otoczyć całą rabatę, więc liczbę zaokrąglamy w górę.'
    final: '22 \text{ obrzeża}'
```

## Część II – Test przekrojowy (8 punktów)

```quiz
title: Test końcowy – rozdział 3 (Pierwiastki)
questions:
  - question: 'Ile wynosi wartość wyrażenia $\sqrt{1\frac{13}{36}}$?'
    options:
      - text: '$1\frac{1}{6}$'
        correct: true
      - text: '$1\frac{13}{6}$'
        feedback: 'Zamień liczbę mieszaną na ułamek niewłaściwy: $1\frac{13}{36} = \frac{49}{36}$, a potem policz $\sqrt{\frac{49}{36}} = \frac{7}{6}$, czyli $1\frac{1}{6}$!'
      - text: '$\frac{7}{36}$'
        feedback: 'Pierwiastek wyciągamy także z mianownika: $\sqrt{36} = 6$.'
      - text: '$1\frac{1}{3}$'
        feedback: 'Sprawdź kwadrat: $\left(\frac{7}{6}\right)^2 = \frac{49}{36} = 1\frac{13}{36}$.'
  - question: 'Która z poniższych równości jest PRAWDZIWA?'
    options:
      - text: '$\sqrt[3]{-0{,}001} = -0{,}1$'
        correct: true
      - text: '$\sqrt{0{,}9} = 0{,}3$'
        feedback: 'Sprawdź: $0{,}3^2 = 0{,}09$, a nie $0{,}9$!'
      - text: '$\sqrt{-25} = -5$'
        feedback: 'Pierwiastek kwadratowy z liczby ujemnej nie istnieje w zbiorze liczb rzeczywistych.'
      - text: '$\sqrt[3]{0{,}08} = 0{,}2$'
        feedback: 'Sprawdź: $0{,}2^3 = 0{,}008$ (trzy miejsca po przecinku), a nie $0{,}08$!'
  - question: 'Która liczba całkowita leży NAJBLIŻEJ wartości wyrażenia $\sqrt{62}$?'
    options:
      - text: '$8$'
        correct: true
      - text: '$7$'
        feedback: '$62$ leży bardzo blisko $64 = 8^2$ (różnica $2$) i daleko od $49 = 7^2$ (różnica $13$), więc $\sqrt{62}$ jest tuż poniżej $8$!'
      - text: '$6$'
        feedback: '$6^2 = 36$, to zdecydowanie za mało.'
      - text: '$31$'
        feedback: 'Pierwiastek kwadratowy to nie dzielenie przez $2$!'
  - question: 'Między jakimi kolejnymi liczbami całkowitymi leży liczba $11 - \sqrt{28}$?'
    options:
      - text: 'Między $5$ a $6$'
        correct: true
      - text: 'Między $6$ a $7$'
        feedback: 'Ponieważ $5 < \sqrt{28} < 6$, odejmując od $11$ „pięć z kawałkiem”, dostajemy „pięć z kawałkiem” – mniej niż $11 - 5 = 6$!'
      - text: 'Między $4$ a $5$'
        feedback: 'Odejmujemy mniej niż $6$, więc wynik jest większy od $11 - 6 = 5$.'
      - text: 'Między $16$ a $17$'
        feedback: 'W wyrażeniu jest odejmowanie, nie dodawanie!'
  - question: 'Ile wynosi wartość iloczynu $\sqrt[3]{4} \cdot \sqrt[3]{-16}$?'
    options:
      - text: '$-4$'
        correct: true
      - text: '$-8$'
        feedback: 'Łączymy pod pierwiastkiem **sześciennym**: $\sqrt[3]{-64} = -4$, bo $(-4)^3 = -64$ (nie $-8$, bo to byłby pierwiastek kwadratowy z $+64$)!'
      - text: '$4$'
        feedback: 'Iloczyn liczby dodatniej i ujemnej jest ujemny, więc pod pierwiastkiem sześciennym stoi $-64$.'
      - text: '$-64$'
        feedback: 'Pamiętaj o wyciągnięciu pierwiastka sześciennego z $-64$!'
  - question: 'Jak wygląda liczba $-5\sqrt{2}$ po włączeniu czynnika pod znak pierwiastka?'
    options:
      - text: '$-\sqrt{50}$'
        correct: true
      - text: '$\sqrt{-50}$'
        feedback: 'Minus zawsze zostaje na zewnątrz pierwiastka kwadratowego!'
      - text: '$-\sqrt{10}$'
        feedback: 'Wchodząc pod $\sqrt{\phantom{x}}$, piątka podnosi się do kwadratu: $5^2 \cdot 2 = 25 \cdot 2 = 50$.'
      - text: '$\sqrt{50}$'
        feedback: 'Zgubiony znak minus – liczba wyjściowa była ujemna!'
  - question: 'Ile wynosi wartość wyrażenia $\sqrt{80} - \sqrt{20}$?'
    options:
      - text: '$2\sqrt{5}$'
        correct: true
      - text: '$\sqrt{60}$'
        feedback: 'Nie odejmujemy liczb pod pierwiastkami! Wyłącz czynniki: $\sqrt{80} = 4\sqrt{5}$ i $\sqrt{20} = 2\sqrt{5}$, więc $4\sqrt{5} - 2\sqrt{5} = 2\sqrt{5}$.'
      - text: '$6\sqrt{5}$'
        feedback: 'W wyrażeniu jest odejmowanie, a nie dodawanie: $4\sqrt{5} - 2\sqrt{5} = 2\sqrt{5}$.'
      - text: '$2$'
        feedback: 'Nie gub $\sqrt{5}$ – od czterech pierwiastków z pięciu odejmujemy dwa pierwiastki z pięciu.'
  - question: 'Ile wynosi wartość wyrażenia $\sqrt{6^2 + 8^2} - 3^{-1} \cdot 12$?'
    options:
      - text: '$6$'
        correct: true
      - text: '$10$'
        feedback: 'Najpierw dodaj pod pierwiastkiem: $\sqrt{36 + 64} = \sqrt{100}$, czyli $10$ (nie $6 + 8 = 14$!). Następnie odejmij $\frac{1}{3} \cdot 12 = 4$, co daje $10 - 4 = 6$.'
      - text: '$14$'
        feedback: 'Pamiętaj o odjęciu drugiego składnika: $3^{-1} \cdot 12 = 4$, oraz o dodaniu pod pierwiastkiem.'
      - text: '$-26$'
        feedback: 'Wykładnik $-1$ oznacza odwrotność ($\frac{1}{3}$), a nie mnożenie przez $-3$!'
```

## Część III – Samoocena i plan działania

Zsumuj punkty z Części I (maks. $20\ \text{pkt}$) oraz Części II (maks. $8\ \text{pkt}$ – po $1\ \text{pkt}$ za każdą dobrą odpowiedź). Łącznie można zdobyć **$28\ \text{punktów}$**.

| Twój wynik | Poziom opanowania | Co warto zrobić dalej? |
| :--- | :--- | :--- |
| **$25$–$28\ \text{pkt}$** | **Świetnie!** | Rozdział 3 opanowany wzorowo – śmiało ruszaj do rozdziału 4 (wyrażenia algebraiczne). |
| **$19$–$24\ \text{pkt}$** | **Dobrze** | Solidne podstawy! Sprawdź tylko te 1–2 zadania, w których pojawiły się błędy, i zanotuj, na jakiej pułapce się zatrzymały. |
| **$13$–$18\ \text{pkt}$** | **Warto utrwalić** | Wróć do konkretnych lekcji wskazanych niżej i rozwiąż ponownie po dwa przykłady z każdej słabszej strefy. |
| **Poniżej $13\ \text{pkt}$** | **Potrzebna spokojna powtórka** | Przejdź jeszcze raz fiszki i zadania z lekcji *Powtórka: pierwiastki kwadratowe i sześcienne*, krok po kroku, bez pośpiechu. |

```steps
title: 'Szybka checklista – gdzie zajrzeć, jeśli któreś zadanie sprawiło trudność?'
steps:
  - icon: '1️⃣'
    title: 'Błąd w Zadaniu 1 (ułamki, liczby mieszane, minusy)'
    text: 'Wróć do lekcji **Pierwiastek kwadratowy i sześcienny** – przećwicz zamianę liczb mieszanych na ułamki niewłaściwe i liczenie cyfr po przecinku.'
  - icon: '2️⃣'
    title: 'Błąd w Zadaniu 2 lub 8 (szacowanie i zaokrąglanie)'
    text: 'Wróć do lekcji **Szacowanie wartości pierwiastków i przybliżenia na kalkulatorze** – utrwal metodę „kanapki” między sąsiednimi kwadratami i sześcianami.'
  - icon: '3️⃣'
    title: 'Błąd w Zadaniu 4 lub 5 (mnożenie, dzielenie, kontrprzykład)'
    text: 'Wróć do lekcji **Mnożenie i dzielenie pierwiastków oraz wielka pułapka dodawania** – zapamiętaj granicę między mnożeniem a dodawaniem pod pierwiastkiem.'
  - icon: '4️⃣'
    title: 'Błąd w Zadaniu 3 lub 6 (wyłączanie i włączanie czynnika)'
    text: 'Wróć do lekcji **Wyłączanie liczby przed znak pierwiastka i włączanie pod pierwiastek** – potrenuj rozkład na pary i trójki czynników pierwszych.'
  - icon: '5️⃣'
    title: 'Błąd w Zadaniu 7 (kolejność działań i potęgi)'
    text: 'Wróć do lekcji **Warsztat: łączenie nawiasów, ułamków, potęg i pierwiastków** – zapisuj obliczenia spokojnie linijka pod linijką.'
done: Samoocena gotowa!
```
