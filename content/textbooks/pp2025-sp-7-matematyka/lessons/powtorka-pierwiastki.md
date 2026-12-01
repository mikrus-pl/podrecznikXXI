---
title: "Powtórka: pierwiastki kwadratowe i sześcienne"
requirements: ["kl7-8.II.1", "kl7-8.II.2", "kl7-8.II.3", "kl7-8.II.4", "kl7-8.II.5"]
minutes: 45
status: szkic
goals:
  - 'utrwalisz wszystkie najważniejsze zasady i wzory dotyczące pierwiastków kwadratowych i sześciennych,'
  - 'przećwiczysz bezbłędne omijanie pułapek (liczby mieszane, ułamki dziesiętne, znak minus, dodawanie pod pierwiastkiem),'
  - 'rozwiążesz przekrojowy zestaw zadań powtórkowych przed sprawdzianem z rozdziału 3.'
keywords: [powtórka, pierwiastek kwadratowy, pierwiastek sześcienny, szacowanie, wyłączanie czynnika, włączanie czynnika, kolejność działań]
---

## Mapa rozdziału 3

Zanim przystąpisz do sprawdzianu, przejdź spokojnie przez pięć filarów rozdziału o pierwiastkach i upewnij się, że każdy z nich jest w pełni jasny.

```steps
title: Pięć filarów rozdziału o pierwiastkach
steps:
  - icon: '🟦'
    title: 'Sens pierwiastka i dokładne wartości'
    text: '$\sqrt{a}$ to nieujemna liczba, której kwadrat daje $a$ (bok kwadratu). $\sqrt[3]{a}$ to liczba, której sześcian daje $a$ (krawędź sześcianu). Liczby mieszane zamieniamy na ułamki niewłaściwe (np. $2\frac{1}{4} = \frac{9}{4}$, stąd $\sqrt{\frac{9}{4}} = \frac{3}{2}$), a w dziesiętnych liczymy cyfry po przecinku ($\sqrt{0{,}04} = 0{,}2$, $\sqrt[3]{0{,}008} = 0{,}2$).'
  - icon: '❄️'
    title: 'Liczby ujemne pod pierwiastkiem'
    text: 'Pierwiastek kwadratowy z liczby ujemnej nie istnieje ($\sqrt{-9}$ nie ma wartości). Pierwiastek sześcienny z liczby ujemnej istnieje i jest ujemny ($\sqrt[3]{-27} = -3$).'
  - icon: '📏'
    title: 'Szacowanie i porównywanie'
    text: 'Zamykamy liczbę podpierwiastkową między dwoma sąsiednimi kwadratami lub sześcianami (np. z nierówności $49 < 50 < 64$ wynika, że $7 < \sqrt{50} < 8$). Aby porównać pierwiastki, włączamy czynniki pod wspólny znak.'
  - icon: '🔗'
    title: 'Mnożenie, dzielenie i wielki zakaz dodawania'
    text: 'Wolno rozbijać i łączyć iloczyn oraz iloraz pierwiastków tego samego stopnia ($\sqrt{a \cdot b} = \sqrt{a}\cdot\sqrt{b}$). **Nigdy** nie rozbijamy sumy ani różnicy: dla $\sqrt{9 + 16}$ najpierw liczymy $9 + 16 = 25$ i dostajemy $\sqrt{25} = 5$, a nie $3 + 4 = 7$!'
  - icon: '✨'
    title: 'Wyłączanie, włączanie i łączenie z potęgami'
    text: 'Wyłączamy największy kwadrat lub sześcian ($\sqrt{72} = 6\sqrt{2}$, $\sqrt[3]{54} = 3\sqrt[3]{2}$), co pozwala dodawać podobne pierwiastki ($\sqrt{8} + \sqrt{18} = 5\sqrt{2}$). W długich działaniach trzymamy się drabiny kolejności działań.'
done: Mapa rozdziału odświeżona!
```

```scene
model: matematyka/pierwiastek-kwadrat-i-szacowanie
title: Przypomnij i sprawdź – trzy obrazy rozdziału
caption: 'W każdej parze kroków najpierw pytanie, potem odpowiedź. Odpowiedz w myślach, zanim klikniesz dalej.'
height: 440
params: { tryb: os, wyr: '50', pokaz: 0 }
steps:
  - title: 'Pytanie 1: szacowanie'
    text: 'Między jakimi kolejnymi liczbami całkowitymi leży $\sqrt{50}$? Nad osią stoją kwadraty liczb całkowitych.'
    state: { tryb: os, wyr: '50', pokaz: 0 }
  - title: Odpowiedź 1
    text: '$49 < 50 < 64$, więc $7 < \sqrt{50} < 8$ – i to tuż za siódemką.'
    state: { tryb: os, wyr: '50', pokaz: 2 }
  - title: 'Pytanie 2: suma pod pierwiastkiem'
    text: 'Kwadraty o polach $9$ i $16$ mają boki $3$ i $4$. Czy kwadrat o polu $9 + 16$ ma bok $3 + 4$?'
    state: { tryb: suma, para: '9,16', pokaz: 0 }
  - title: Odpowiedź 2
    text: 'Nie! $\sqrt{9 + 16} = \sqrt{25} = 5$, a $3 + 4 = 7$. Sumy pod pierwiastkiem nie rozbijamy.'
    state: { tryb: suma, para: '9,16', pokaz: 2 }
  - title: 'Pytanie 3: iloczyn pod pierwiastkiem'
    text: 'Duży kwadrat ułożono z $16$ płytek o polu $9$, więc ma pole $9 \cdot 16$. Czy jego bok to $\sqrt{9} \cdot \sqrt{16}$?'
    state: { tryb: iloczyn, para: '9,16', pokaz: 2 }
  - title: Odpowiedź 3
    text: 'Tak! W rzędzie leżą $4$ płytki o boku $3$: $\sqrt{9 \cdot 16} = \sqrt{9} \cdot \sqrt{16} = 3 \cdot 4 = 12$. Iloczyn wolno rozbijać.'
    state: { tryb: iloczyn, para: '9,16', pokaz: 3 }
parts:
  - id: zapis
    name: Rachunek
    text: 'Pytanie albo odpowiedź zapisane liczbami.'
  - id: os
    name: Oś liczbowa
    text: 'Pierwiastek szacujemy między dwiema kolejnymi liczbami całkowitymi.'
  - id: skladniki
    name: Dwa kwadraty
    text: 'Pola dodajemy, ale boków już nie – pierwiastek z sumy to nie suma pierwiastków.'
  - id: pole
    name: Kwadrat z płytek
    text: 'Pole to iloczyn: pole jednej płytki razy liczba płytek.'
  - id: bok
    name: Bok
    text: 'Bok kwadratu to pierwiastek z jego pola.'
```

## Fiszki – sprawdź pamięć i intuicję

Kliknij każdą fiszkę i sprawdź, czy potrafisz podać poprawną odpowiedź lub przykład, zanim ją odwrócisz.

```flashcards
title: Najważniejsze wzory i pułapki rozdziału 3
cards:
  - front: 'Co znaczy $\sqrt{a} = b$?'
    back: 'Oznacza to, że $b^2 = a$ oraz $b \ge 0$ (dla $a \ge 0$). Wynik pierwiastka kwadratowego jest zawsze nieujemny.'
  - front: 'Dlaczego $\sqrt[3]{-8} = -2$, a $\sqrt{-4}$ nie istnieje?'
    back: 'Bo $(-2)^3 = -8$ (trzy minusy dają minus), natomiast kwadrat żadnej liczby rzeczywistej nie może być ujemny.'
  - front: 'Jak obliczyć $\sqrt{2\frac{1}{4}}$?'
    back: 'Najpierw zamieniamy liczbę mieszaną na ułamek niewłaściwy: $\sqrt{\frac{9}{4}} = \frac{3}{2} = 1\frac{1}{2}$.'
  - front: 'Dlaczego $\sqrt{0{,}4} \neq 0{,}2$?'
    back: 'Ponieważ $0{,}2 \cdot 0{,}2 = 0{,}04$, a nie $0{,}4$. Dokładne wartości to $\sqrt{0{,}04} = 0{,}2$ oraz $\sqrt{0{,}49} = 0{,}7$.'
  - front: 'Kontrprzykład obalający $\sqrt{a + b} = \sqrt{a} + \sqrt{b}$'
    back: 'Dla $a = 9, b = 16$: $\sqrt{9 + 16} = \sqrt{25} = 5$, podczas gdy $\sqrt{9} + \sqrt{16} = 3 + 4 = 7$. Ponieważ $5 \neq 7$, wzór jest fałszywy.'
  - front: 'Jak włączyć czynnik przed pierwiastkiem w liczbie $-3\sqrt{5}$?'
    back: 'Minus zostaje przed pierwiastkiem, a trójka wchodzi do kwadratu: $-3\sqrt{5} = -\sqrt{9 \cdot 5} = -\sqrt{45}$.'
  - front: 'Jak obliczyć $\sqrt{8} + \sqrt{18}$?'
    back: 'Wyłączamy czynniki przed pierwiastek: $\sqrt{8} + \sqrt{18} = 2\sqrt{2} + 3\sqrt{2} = 5\sqrt{2}$.'
  - front: 'Ile wynosi $(\sqrt{a})^2$ oraz $(\sqrt[3]{b})^3$?'
    back: 'Dla $a \ge 0$ mamy $(\sqrt{a})^2 = a$, a dla dowolnej liczby $b$ mamy $(\sqrt[3]{b})^3 = b$.'
```

## Rozgrzewka: dopasuj i uporządkuj

```match
title: Połącz wyrażenie z właściwym wynikiem lub opisem
pairs:
  - { left: '$\sqrt{1\frac{11}{25}}$', right: '$1\frac{1}{5}$' }
  - { left: '$\sqrt[3]{-0{,}064}$', right: '$-0{,}4$' }
  - { left: '$\sqrt{5} \cdot \sqrt{45}$', right: '$15$' }
  - { left: '$\sqrt{108}$', right: '$6\sqrt{3}$' }
  - { left: '$\sqrt[3]{128}$', right: '$4\sqrt[3]{2}$' }
  - { left: '$\sqrt{36 + 64}$', right: '$10$' }
```

```order
task: 'Ułóż liczby od NAJMNIEJSZEJ do NAJWIĘKSZEJ bez użycia kalkulatora.'
items:
  - '$-\sqrt{20}$'
  - '$\sqrt[3]{-27}$'
  - '$\sqrt[3]{10}$'
  - '$2\sqrt{3}$'
  - '$3\sqrt{2}$'
```

```scene
model: matematyka/wylaczanie-przed-pierwiastek
title: Przypomnij i sprawdź – klocki pod pierwiastkiem
caption: 'Najpierw pytanie, w następnym kroku odpowiedź. Klocki to czynniki pierwsze liczby spod pierwiastka.'
height: 380
params: { kierunek: wylacz, liczba: 72, stopien: 2, etap: 1 }
steps:
  - title: 'Pytanie 1: pierwiastek kwadratowy'
    text: 'Pod znakiem stoi $72 = 2 \cdot 2 \cdot 2 \cdot 3 \cdot 3$. Które klocki wyjdą przed znak, a który zostanie?'
    state: { kierunek: wylacz, liczba: 72, stopien: 2, etap: 1 }
  - title: Odpowiedź 1
    text: 'Para dwójek i para trójek wychodzą jako $2 \cdot 3 = 6$, samotna dwójka zostaje: $\sqrt{72} = 6\sqrt{2}$.'
    state: { kierunek: wylacz, liczba: 72, stopien: 2, etap: 4 }
  - title: 'Pytanie 2: pierwiastek sześcienny'
    text: 'Teraz $\sqrt[3]{54}$, a $54 = 2 \cdot 3 \cdot 3 \cdot 3$. Czego szukasz pod pierwiastkiem sześciennym – par czy trójek?'
    state: { kierunek: wylacz, liczba: 54, stopien: 3, etap: 1 }
  - title: Odpowiedź 2
    text: 'Trójek! Trzy trójki wychodzą jako jedna $3$, dwójka zostaje: $\sqrt[3]{54} = 3\sqrt[3]{2}$.'
    state: { kierunek: wylacz, liczba: 54, stopien: 3, etap: 4 }
  - title: 'Pytanie 3: w drugą stronę'
    text: 'Jak wciągnąć trójkę pod znak w liczbie $3\sqrt{5}$? Ile klocków „3” pojawi się pod pierwiastkiem?'
    state: { kierunek: wlacz, para: '3,5', etap: 0 }
  - title: Odpowiedź 3
    text: 'Dwa, bo $3 = \sqrt{3 \cdot 3}$. Zatem $3\sqrt{5} = \sqrt{9 \cdot 5} = \sqrt{45}$.'
    state: { kierunek: wlacz, para: '3,5', etap: 2 }
parts:
  - id: czynnik
    name: Czynniki pierwsze
    text: 'Klocki, których iloczyn daje liczbę spod pierwiastka.'
  - id: przed
    name: Przed znakiem
    text: 'Jeden klocek z każdej pary (pod pierwiastkiem sześciennym – z każdej trójki).'
  - id: reszta
    name: Pod znakiem
    text: 'Samotne klocki, których nie da się wyłączyć.'
  - id: zapis
    name: Rachunek
    text: 'Zapis przekształcenia.'
```

## Zestaw zadań powtórkowych

Rozwiąż każde zadanie w zeszycie, a dopiero potem odsłoń rozwiązanie i sprawdź każdy krok.

```reveal
title: Zadanie 1 – dokładne pierwiastki ułamków i liczb mieszanych
prompt: 'Oblicz bez kalkulatora: a) $\sqrt{3\frac{1}{16}}$, b) $\sqrt[3]{-0{,}027}$, c) $\sqrt{0{,}0121}$, d) $\sqrt[3]{2\frac{10}{27}}$.'
hint: 'Liczby mieszane zamień na ułamki niewłaściwe ($3\frac{1}{16} = \frac{49}{16}$ oraz $2\frac{10}{27} = \frac{64}{27}$).'
idea: 'Pierwiastek kwadratowy z liczby to liczba, która pomnożona przez siebie daje tę liczbę; pierwiastek sześcienny – która pomnożona przez siebie trzy razy daje tę liczbę. Z ułamka pierwiastkujemy osobno licznik i mianownik, a liczbę mieszaną najpierw zamieniamy na ułamek niewłaściwy.'
parts:
  - label: 'a)'
    task: '\sqrt{3\frac{1}{16}}'
    steps:
      - eq: '3\frac{1}{16} = \frac{48}{16} + \frac{1}{16} = \frac{49}{16}'
        op: 'Pierwiastkujemy osobno licznik i mianownik'
        why: '$\frac{7}{4} \cdot \frac{7}{4} = \frac{49}{16}$, bo $7 \cdot 7 = 49$ i $4 \cdot 4 = 16$ – więc $\frac{7}{4}$ jest szukanym pierwiastkiem.'
      - eq: '\sqrt{\frac{49}{16}} = \frac{7}{4} = 1\frac{3}{4}'
    final: '\sqrt{3\frac{1}{16}} = 1\frac{3}{4}'
  - label: 'b)'
    task: '\sqrt[3]{-0{,}027}'
    steps:
      - text: 'Szukamy liczby, która pomnożona przez siebie trzy razy da $-0{,}027$. Bez znaku i przecinka: $3^3 = 27$, a trzy cyfry po przecinku to trzy czynniki po jednej cyfrze po przecinku.'
        eq: '0{,}3 \cdot 0{,}3 \cdot 0{,}3 = 0{,}027'
        op: 'Dokładamy minus'
        why: 'Trzy minusy: dwa łączą się w parę, a jeden zostaje – iloczyn jest ujemny. Dlatego pierwiastek sześcienny z liczby ujemnej istnieje i jest ujemny.'
      - eq: '(-0{,}3)^3 = -0{,}027'
    final: '\sqrt[3]{-0{,}027} = -0{,}3'
  - label: 'c)'
    task: '\sqrt{0{,}0121}'
    steps:
      - text: 'Szukamy liczby, która pomnożona przez siebie da $0{,}0121$. Bez przecinka: $11 \cdot 11 = 121$, a cztery cyfry po przecinku to dwa czynniki po dwie cyfry po przecinku.'
        eq: '0{,}11 \cdot 0{,}11 = 0{,}0121'
    final: '\sqrt{0{,}0121} = 0{,}11'
  - label: 'd)'
    task: '\sqrt[3]{2\frac{10}{27}}'
    steps:
      - eq: '2\frac{10}{27} = \frac{54}{27} + \frac{10}{27} = \frac{64}{27}'
        op: 'Pierwiastkujemy osobno licznik i mianownik'
        why: '$4^3 = 4 \cdot 4 \cdot 4 = 64$ oraz $3^3 = 27$, więc $\frac{4}{3}$ podniesione do sześcianu daje $\frac{64}{27}$.'
      - eq: '\sqrt[3]{\frac{64}{27}} = \frac{4}{3} = 1\frac{1}{3}'
    final: '\sqrt[3]{2\frac{10}{27}} = 1\frac{1}{3}'
```

```reveal
title: Zadanie 2 – szacowanie i porównywanie
prompt: 'a) Znajdź dwie kolejne liczby całkowite, między którymi leży $\sqrt{85}$. b) Znajdź dwie kolejne liczby całkowite, między którymi leży $20 - \sqrt{60}$. c) Która liczba jest większa: $4\sqrt{5}$ czy $5\sqrt{3}$?'
hint: 'W b) najpierw oszacuj $\sqrt{60}$ między dwiema liczbami całkowitymi. W c) włącz czynniki pod pierwiastek.'
idea: 'Im większa liczba pod pierwiastkiem, tym większy pierwiastek. Dlatego liczbę zamykamy między dwoma sąsiednimi kwadratami liczb całkowitych, a liczby z pierwiastkami porównujemy, zapisując je jako jeden pierwiastek.'
parts:
  - label: 'a)'
    task: '\sqrt{85}'
    steps:
      - text: 'Kwadraty liczb całkowitych tuż obok $85$ to $9^2 = 81$ i $10^2 = 100$:'
        eq: '81 < 85 < 100'
        op: 'Pierwiastkujemy wszystkie trzy liczby'
        why: 'Większa liczba ma większy pierwiastek, więc nierówności zostają takie same. $\sqrt{81} = 9$ i $\sqrt{100} = 10$.'
      - eq: '9 < \sqrt{85} < 10'
    final: '9 < \sqrt{85} < 10'
  - label: 'b)'
    task: '20 - \sqrt{60}'
    steps:
      - text: 'Najpierw $\sqrt{60}$. Sąsiednie kwadraty to $7^2 = 49$ i $8^2 = 64$:'
        eq: '49 < 60 < 64'
        op: 'Pierwiastkujemy wszystkie trzy liczby'
        why: 'Większa liczba ma większy pierwiastek, więc nierówności zostają takie same.'
      - eq: '7 < \sqrt{60} < 8'
        op: 'Odejmujemy $\sqrt{60}$ od $20$'
        why: 'Od $20$ odejmujemy trochę więcej niż $7$, ale mniej niż $8$. Im więcej odejmujemy, tym mniej zostaje – dlatego granice zamieniają się miejscami: $20 - 8 = 12$ to dolna granica, a $20 - 7 = 13$ górna.'
      - eq: '12 < 20 - \sqrt{60} < 13'
    final: '12 < 20 - \sqrt{60} < 13'
  - label: 'c)'
    task: '4\sqrt{5} \quad \text{czy} \quad 5\sqrt{3}'
    idea: 'Liczbę przed pierwiastkiem włączamy pod pierwiastek jako jej kwadrat: $4 = \sqrt{16}$, a iloczyn pierwiastków to pierwiastek iloczynu. Wtedy porównujemy same liczby pod pierwiastkami.'
    steps:
      - eq: '4\sqrt{5} = \sqrt{16 \cdot 5} = \sqrt{80}, \qquad 5\sqrt{3} = \sqrt{25 \cdot 3} = \sqrt{75}'
        op: 'Porównujemy liczby pod pierwiastkami'
        why: 'Pod pierwszym pierwiastkiem jest więcej: $80 > 75$. Większa liczba ma większy pierwiastek.'
      - eq: '\sqrt{80} > \sqrt{75}'
    final: '4\sqrt{5} > 5\sqrt{3}'
```

```reveal
title: Zadanie 3 – upraszczanie i łączenie z potęgami
prompt: 'Oblicz lub zapisz w najprostszej postaci: a) $\sqrt{50} + \sqrt{98} - \sqrt{18}$, b) $\frac{\sqrt{6} \cdot \sqrt{24}}{2^{-2}}$, c) $\sqrt[3]{16} + \sqrt[3]{-54}$.'
hint: 'W a) i c) wyłącz największy czynnik przed każdy pierwiastek. W b) pamiętaj, że dzielenie przez $2^{-2} = \frac{1}{4}$ to mnożenie przez $4$.'
idea: 'Pierwiastki dodajemy tylko wtedy, gdy są takie same – jak wyrazy podobne: $5\sqrt{2} + 7\sqrt{2}$ to jak $5x + 7x$. Żeby takie się pojawiły, wyłączamy czynnik przed pierwiastek: korzystamy z tego, że pierwiastek z iloczynu to iloczyn pierwiastków.'
parts:
  - label: 'a)'
    task: '\sqrt{50} + \sqrt{98} - \sqrt{18}'
    steps:
      - text: 'Rozkładamy każdą liczbę na największy kwadrat i dwójkę: $50 = 25 \cdot 2$, $98 = 49 \cdot 2$ oraz $18 = 9 \cdot 2$.'
        eq: '\sqrt{50} + \sqrt{98} - \sqrt{18} = \sqrt{25 \cdot 2} + \sqrt{49 \cdot 2} - \sqrt{9 \cdot 2}'
        op: 'Wyłączamy czynniki przed pierwiastek'
        why: '$\sqrt{25 \cdot 2} = \sqrt{25} \cdot \sqrt{2} = 5\sqrt{2}$ – pierwiastek z iloczynu to iloczyn pierwiastków. Tak samo $\sqrt{49} = 7$ i $\sqrt{9} = 3$.'
      - eq: '5\sqrt{2} + 7\sqrt{2} - 3\sqrt{2}'
        op: 'Łączymy wyrazy podobne: $5 + 7 - 3 = 9$'
        why: 'Wszystkie składniki mają ten sam pierwiastek $\sqrt{2}$ – liczymy, ile jest „sztuk” $\sqrt{2}$, tak jak $5x + 7x - 3x = 9x$.'
      - eq: '9\sqrt{2}'
    final: '\sqrt{50} + \sqrt{98} - \sqrt{18} = 9\sqrt{2}'
  - label: 'b)'
    task: '\frac{\sqrt{6} \cdot \sqrt{24}}{2^{-2}}'
    steps:
      - eq: '\frac{\sqrt{6} \cdot \sqrt{24}}{2^{-2}}'
        op: 'Łączymy pierwiastki w liczniku: $\sqrt{6} \cdot \sqrt{24} = \sqrt{6 \cdot 24}$'
        why: 'Iloczyn pierwiastków to pierwiastek iloczynu. $6 \cdot 24 = 144$, a to dokładny kwadrat: $12 \cdot 12 = 144$.'
      - eq: '\frac{\sqrt{144}}{2^{-2}} = \frac{12}{2^{-2}}'
        op: 'Zamieniamy $2^{-2}$ na ułamek'
        why: 'Wykładnik ujemny oznacza odwrotność: $2^{-2} = \frac{1}{2^2} = \frac{1}{4}$.'
      - eq: '\frac{12}{\frac{1}{4}}'
        op: 'Dzielenie przez $\frac{1}{4}$ zamieniamy na mnożenie przez $4$'
        why: 'Dzielenie przez ułamek to mnożenie przez jego odwrotność. Pytamy, ile ćwiartek mieści się w $12$ – w każdej całości cztery, więc $12 \cdot 4$.'
      - eq: '12 \cdot 4 = 48'
    final: '\frac{\sqrt{6} \cdot \sqrt{24}}{2^{-2}} = 48'
  - label: 'c)'
    task: '\sqrt[3]{16} + \sqrt[3]{-54}'
    steps:
      - text: 'Szukamy w każdej liczbie sześcianu liczby całkowitej: $16 = 8 \cdot 2$ oraz $-54 = -27 \cdot 2$.'
        eq: '\sqrt[3]{16} + \sqrt[3]{-54} = \sqrt[3]{8 \cdot 2} + \sqrt[3]{-27 \cdot 2}'
        op: 'Wyłączamy czynniki przed pierwiastek'
        why: '$\sqrt[3]{8} = 2$, bo $2 \cdot 2 \cdot 2 = 8$, a $\sqrt[3]{-27} = -3$, bo $(-3) \cdot (-3) \cdot (-3) = -27$ – pierwiastek sześcienny z liczby ujemnej jest ujemny.'
      - eq: '2\sqrt[3]{2} + (-3\sqrt[3]{2})'
        op: 'Dodajemy współczynniki: $2 + (-3) = -1$'
        why: 'Oba składniki mają ten sam pierwiastek $\sqrt[3]{2}$ – to wyrazy podobne.'
      - eq: '-1 \cdot \sqrt[3]{2} = -\sqrt[3]{2}'
    final: '\sqrt[3]{16} + \sqrt[3]{-54} = -\sqrt[3]{2}'
```

## Sprawdź się przed sprawdzianem

```quiz
title: Mini-test powtórkowy z rozdziału 3
questions:
  - question: 'Ile wynosi wartość wyrażenia $\sqrt{0{,}0144} + \sqrt[3]{-0{,}008}$?'
    options:
      - text: '$-0{,}08$'
        correct: true
      - text: '$0{,}32$'
        feedback: 'Zwróć uwagę na minus pod pierwiastkiem sześciennym: $\sqrt[3]{-0{,}008} = -0{,}2$, więc $0{,}12 + (-0{,}2) = -0{,}08$!'
      - text: '$1$'
        feedback: 'Sprawdź liczbę miejsc po przecinku: $\sqrt{0{,}0144} = 0{,}12$ (a nie $1{,}2$), bo $0{,}12^2 = 0{,}0144$.'
      - text: '$-0{,}188$'
        feedback: 'Sprawdź: $0{,}12 - 0{,}20 = -0{,}08$, a nie $-0{,}188$.'
    explanation: |
      Obliczamy każdy pierwiastek osobno ($\sqrt{0{,}0144} = 0{,}12$ oraz $\sqrt[3]{-0{,}008} = -0{,}2$):

      $$
      \sqrt{0{,}0144} + \sqrt[3]{-0{,}008} = 0{,}12 + (-0{,}2)
      $$

      Wykonujemy odejmowanie:

      $$
      0{,}12 - 0{,}20 = -0{,}08
      $$
  - question: 'Między jakimi kolejnymi liczbami całkowitymi leży liczba $3 + \sqrt[3]{50}$?'
    options:
      - text: 'Między $6$ a $7$'
        correct: true
      - text: 'Między $10$ a $11$'
        feedback: 'To pierwiastek **sześcienny**, a nie kwadratowy! Ponieważ $27 < 50 < 64$, mamy $3 < \sqrt[3]{50} < 4$, czyli $6 < 3 + \sqrt[3]{50} < 7$.'
      - text: 'Między $5$ a $6$'
        feedback: 'Sprawdź: $3^3 = 27 < 50$, więc $\sqrt[3]{50} > 3$, a zatem $3 + \sqrt[3]{50} > 6$.'
      - text: 'Między $7$ a $8$'
        feedback: 'Sprawdź: $4^3 = 64 > 50$, więc $\sqrt[3]{50} < 4$, a zatem $3 + \sqrt[3]{50} < 7$.'
    explanation: |
      Zamykamy $50$ między dwoma sąsiednimi sześcianami ($3^3 = 27$ i $4^3 = 64$):

      $$
      3 < \sqrt[3]{50} < 4
      $$

      Dodajemy $3$ do każdej strony nierówności:

      $$
      6 < 3 + \sqrt[3]{50} < 7
      $$
  - question: 'Ile wynosi wartość wyrażenia $\frac{\sqrt{45}}{\sqrt{5}} + \sqrt{9 + 16}$?'
    options:
      - text: '$8$'
        correct: true
      - text: '$10$'
        feedback: 'Uwaga na pułapkę dodawania pod pierwiastkiem: najpierw liczymy $9 + 16 = 25$, a $\sqrt{25} = 5$ (nie $3 + 4 = 7$!). Stąd $3 + 5 = 8$.'
      - text: '$14$'
        feedback: 'Pierwszy składnik to $\sqrt{\frac{45}{5}}$, czyli $\sqrt{9} = 3$ (a nie $9$), a drugi to $5$.'
      - text: '$2$'
        feedback: 'Sprawdź znak między składnikami – tu jest dodawanie: $3 + 5 = 8$.'
    explanation: |
      Pierwszy składnik łączymy pod jednym pierwiastkiem, a w drugim najpierw dodajemy:

      $$
      \frac{\sqrt{45}}{\sqrt{5}} + \sqrt{9 + 16} = \sqrt{9} + \sqrt{25}
      $$

      Obliczamy oba pierwiastki i dodajemy wyniki:

      $$
      3 + 5 = 8
      $$
  - question: 'Jak wygląda wyrażenie $\sqrt{27} + \sqrt{75}$ w najprostszej postaci?'
    options:
      - text: '$8\sqrt{3}$'
        correct: true
      - text: '$\sqrt{102}$'
        feedback: 'Nie wolno dodawać liczb pod pierwiastkami! Wyłącz czynniki: $\sqrt{27} = 3\sqrt{3}$ i $\sqrt{75} = 5\sqrt{3}$, razem $8\sqrt{3}$.'
      - text: '$15\sqrt{3}$'
        feedback: 'Dodajemy współczynniki przed pierwiastkami ($3 + 5 = 8$), a nie mnożymy ich!'
      - text: '$6\sqrt{3}$'
        feedback: 'Sprawdź: $75 = 25 \cdot 3$, więc $\sqrt{75} = 5\sqrt{3}$, a $3\sqrt{3} + 5\sqrt{3} = 8\sqrt{3}$.'
    explanation: |
      Wyłączamy czynniki przed oba pierwiastki ($27 = 9 \cdot 3$, $75 = 25 \cdot 3$):

      $$
      \sqrt{27} + \sqrt{75} = 3\sqrt{3} + 5\sqrt{3}
      $$

      Dodajemy współczynniki przy $\sqrt{3}$:

      $$
      3\sqrt{3} + 5\sqrt{3} = 8\sqrt{3}
      $$
  - question: 'Ile wynosi wartość wyrażenia $\left(\frac{1}{4}\right)^{-1} - (-2)^2 + \sqrt[3]{125}$?'
    options:
      - text: '$5$'
        correct: true
      - text: '$13$'
        feedback: 'Uważaj na znaki: $(-2)^2 = 4$, a przed nim stoi odejmowanie! Zatem $4 - 4 + 5 = 5$.'
      - text: '$-3$'
        feedback: 'Wykładnik ujemny odwraca ułamek, nie zmienia znaku: $\left(\frac{1}{4}\right)^{-1} = 4$, nie $-4$!'
      - text: '$1$'
        feedback: 'Sprawdź sześcian: $5^3 = 125$, więc $\sqrt[3]{125} = 5$. Stąd $4 - 4 + 5 = 5$.'
    explanation: |
      Obliczamy po kolei każdy z trzech składników ($\left(\frac{1}{4}\right)^{-1} = 4$, $(-2)^2 = 4$, $\sqrt[3]{125} = 5$):

      $$
      \left(\frac{1}{4}\right)^{-1} - (-2)^2 + \sqrt[3]{125} = 4 - 4 + 5
      $$

      Wykonujemy odejmowanie i dodawanie:

      $$
      4 - 4 + 5 = 5
      $$
```

## Podsumowanie

- Jeśli zadania z tego zestawu nie sprawiły kłopotu, możesz śmiało przejść do **sprawdzianu z rozdziału 3**.
- Jeżeli potknięcia pojawiły się przy ułamkach i liczbach ujemnych – wróć na chwilę do lekcji **1**.
- Jeśli problemem było szacowanie lub porównywanie – zajrzyj do lekcji **2** i **4**.
- Jeśli myliły się znaki w długich wyrażeniach – powtórz drabinę kolejności działań z lekcji **5**.
