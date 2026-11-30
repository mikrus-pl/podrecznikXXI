---
title: "Wyłączanie liczby przed znak pierwiastka i włączanie pod pierwiastek"
requirements: ["kl7-8.1.9.c"]
minutes: 45
status: szkic
goals:
  - 'wyłączysz czynnik przed znak pierwiastka kwadratowego i sześciennego dwiema metodami,'
  - 'włączysz liczbę stojącą przed pierwiastkiem z powrotem pod znak pierwiastka,'
  - 'porównasz wyrażenia typu $3\sqrt{5}$ i $4\sqrt{3}$ dzięki włączaniu czynnika pod pierwiastek,'
  - 'uprościsz sumy i różnice pierwiastków (np. $\sqrt{8} + \sqrt{18}$) przez wyłączenie czynnika przed pierwiastek.'
keywords: [wyłączanie czynnika przed pierwiastek, włączanie czynnika pod pierwiastek, rozkład na czynniki pierwsze, pierwiastki podobne, porównywanie pierwiastków]
---

## Dwa kwadraty i ukryte pokrewieństwo

Przed Tobą stoją dwie kwadratowe płytki: pierwsza ma pole $72\ \text{cm}^2$, a druga $8\ \text{cm}^2$. Ich boki to odpowiednio $\sqrt{72}\ \text{cm}$ oraz $\sqrt{8}\ \text{cm}$.

Na pierwszy rzut oka $\sqrt{72}$ i $\sqrt{8}$ wyglądają jak dwie zupełnie obce liczby. Zobaczmy jednak, co się stanie, gdy użyjemy własności pierwiastka iloczynu:

```derivation
title: 'Odkrywamy ukryte pokrewieństwo między pierwiastkami'
steps:
  - label: 'Pierwszy bok: $\sqrt{72}$'
    eq: '\sqrt{72}'
    op: 'Rozkładamy $72$ na iloczyn z największym kwadratem ($36 \cdot 2$)'
    why: 'Liczba $36 = 6^2$ to największy kwadrat ukryty w $72$.'
  - eq: '\sqrt{36 \cdot 2}'
    op: 'Rozdzielamy pierwiastek iloczynu na iloczyn pierwiastków'
    why: 'Korzystamy z własności $\sqrt{a \cdot b} = \sqrt{a} \cdot \sqrt{b}$.'
  - eq: '\sqrt{36} \cdot \sqrt{2}'
    op: 'Obliczamy $\sqrt{36} = 6$'
    why: 'Szóstka wychodzi przed znak pierwiastka.'
  - eq: '6\sqrt{2}'
    op: 'Analogicznie przekształcamy drugi bok: $\sqrt{8}$'
    why: 'Sprawdzimy, czy pod pierwiastkiem również zostanie liczba $2$.'
  - label: 'Drugi bok: $\sqrt{8}$'
    eq: '\sqrt{8}'
    op: 'Rozkładamy $8$ na iloczyn z kwadratem ($4 \cdot 2$)'
    why: 'Liczba $4 = 2^2$ jest kwadratem liczby naturalnej.'
  - eq: '\sqrt{4 \cdot 2}'
    op: 'Rozdzielamy pierwiastek iloczynu'
    why: 'Zapisujemy iloczyn dwóch pierwiastków: $\sqrt{4} \cdot \sqrt{2}$.'
  - eq: '\sqrt{4} \cdot \sqrt{2}'
    op: 'Obliczamy $\sqrt{4} = 2$'
    why: 'Dwójka wychodzi przed znak pierwiastka.'
  - eq: '2\sqrt{2}'
result: 'Otrzymaliśmy $\sqrt{72} = 6\sqrt{2}$ oraz $\sqrt{8} = 2\sqrt{2}$ – obie liczby są wielokrotnościami tego samego $\sqrt{2}$!'
```

Nagle wszystko staje się krystalicznie jasne! Oba boki są wielokrotnościami tej samej liczby $\sqrt{2}$: pierwszy bok jest dokładnie **trzy razy dłuższy** od drugiego ($6\sqrt{2}$ wobec $2\sqrt{2}$), a gdy ustawimy oba kwadraty obok siebie, ich łączna szerokość wyniesie $6\sqrt{2} + 2\sqrt{2} = 8\sqrt{2}\ \text{cm}$.

Właśnie po to **wyłączamy czynnik przed znak pierwiastka** – żeby oczyścić pierwiastek ze wszystkich ukrytych kwadratów (lub sześcianów) i zobaczyć jego najprostszą postać!

## Dwie metody wyłączania czynnika przed pierwiastek

### Metoda 1: Szukamy największego kwadratu (lub sześcianu)

Dla pierwiastka kwadratowego rozkładamy liczbę na iloczyn, w którym jeden czynnik to **największy możliwy kwadrat** ($4, 9, 16, 25, 36, 49, 64, 81, 100\ldots$):

```derivation
title: 'Przykłady – wyłączanie czynnika przed pierwiastek kwadratowy'
steps:
  - label: 'Przykład 1: $\sqrt{50}$'
    eq: '\sqrt{50}'
    op: 'Rozkładamy $50$ na iloczyn z kwadratem ($25 \cdot 2$)'
    why: 'Liczba $25 = 5^2$ to największy kwadrat dzielący $50$.'
  - eq: '\sqrt{25 \cdot 2}'
    op: 'Rozdzielamy pierwiastek iloczynu'
    why: 'Zapisujemy jako iloczyn $\sqrt{25} \cdot \sqrt{2}$.'
  - eq: '\sqrt{25} \cdot \sqrt{2}'
    op: 'Obliczamy $\sqrt{25} = 5$'
    why: 'Piątka wychodzi przed znak pierwiastka.'
  - eq: '5\sqrt{2}'
    op: 'Przechodzimy do przykładu $\sqrt{48}$'
    why: 'Szukamy największego kwadratu dzielącego $48$ ($16$, a nie tylko $4$).'
  - label: 'Przykład 2: $\sqrt{48}$'
    eq: '\sqrt{48}'
    op: 'Rozkładamy $48 = 16 \cdot 3$'
    why: 'Wybieramy $16 = 4^2$, bo wtedy pod pierwiastkiem zostanie już tylko $3$.'
  - eq: '\sqrt{16 \cdot 3}'
    op: 'Rozdzielamy pierwiastek iloczynu'
    why: 'Otrzymujemy $\sqrt{16} \cdot \sqrt{3}$.'
  - eq: '\sqrt{16} \cdot \sqrt{3}'
    op: 'Obliczamy $\sqrt{16} = 4$'
    why: 'Czwórka wychodzi przed znak pierwiastka.'
  - eq: '4\sqrt{3}'
    op: 'Przechodzimy do przykładu $\sqrt{75}$'
    why: 'Szukamy największego kwadratu dzielącego $75$.'
  - label: 'Przykład 3: $\sqrt{75}$'
    eq: '\sqrt{75}'
    op: 'Rozkładamy $75 = 25 \cdot 3$'
    why: 'Liczba $25 = 5^2$ dzieli $75$ bez reszty.'
  - eq: '\sqrt{25 \cdot 3}'
    op: 'Rozdzielamy pierwiastek iloczynu'
    why: 'Zapisujemy jako $\sqrt{25} \cdot \sqrt{3}$.'
  - eq: '\sqrt{25} \cdot \sqrt{3}'
    op: 'Obliczamy $\sqrt{25} = 5$'
    why: 'Piątka wychodzi przed znak pierwiastka.'
  - eq: '5\sqrt{3}'
result: 'Otrzymujemy kolejno: $\sqrt{50} = 5\sqrt{2}$, $\sqrt{48} = 4\sqrt{3}$ oraz $\sqrt{75} = 5\sqrt{3}$.'
```

Dla pierwiastka sześciennego szukamy **największego sześcianu** ($8, 27, 64, 125, 216, 1000\ldots$):

```derivation
title: 'Przykłady – wyłączanie czynnika przed pierwiastek sześcienny'
steps:
  - label: 'Przykład 1: $\sqrt[3]{54}$'
    eq: '\sqrt[3]{54}'
    op: 'Rozkładamy $54 = 27 \cdot 2$'
    why: 'Liczba $27 = 3^3$ jest sześcianem liczby całkowitej.'
  - eq: '\sqrt[3]{27 \cdot 2}'
    op: 'Rozdzielamy pierwiastek sześcienny iloczynu'
    why: 'Zapisujemy jako $\sqrt[3]{27} \cdot \sqrt[3]{2}$.'
  - eq: '\sqrt[3]{27} \cdot \sqrt[3]{2}'
    op: 'Obliczamy $\sqrt[3]{27} = 3$'
    why: 'Trójka wychodzi przed znak pierwiastka sześciennego.'
  - eq: '3\sqrt[3]{2}'
    op: 'Przechodzimy do przykładu $\sqrt[3]{40}$'
    why: 'Szukamy największego sześcianu dzielącego $40$.'
  - label: 'Przykład 2: $\sqrt[3]{40}$'
    eq: '\sqrt[3]{40}'
    op: 'Rozkładamy $40 = 8 \cdot 5$'
    why: 'Liczba $8 = 2^3$ dzieli $40$ bez reszty.'
  - eq: '\sqrt[3]{8 \cdot 5}'
    op: 'Rozdzielamy pierwiastek sześcienny iloczynu'
    why: 'Zapisujemy jako $\sqrt[3]{8} \cdot \sqrt[3]{5}$.'
  - eq: '\sqrt[3]{8} \cdot \sqrt[3]{5}'
    op: 'Obliczamy $\sqrt[3]{8} = 2$'
    why: 'Dwójka wychodzi przed znak pierwiastka sześciennego.'
  - eq: '2\sqrt[3]{5}'
    op: 'Przechodzimy do liczby ujemnej $\sqrt[3]{-250}$'
    why: 'Pierwiastek sześcienny z liczby ujemnej istnieje i też jest ujemny.'
  - label: 'Przykład 3: $\sqrt[3]{-250}$'
    eq: '\sqrt[3]{-250}'
    op: 'Rozkładamy $-250 = (-125) \cdot 2$'
    why: 'Liczba $-125 = (-5)^3$ to sześcian liczby $-5$.'
  - eq: '\sqrt[3]{-125 \cdot 2}'
    op: 'Rozdzielamy pierwiastek i obliczamy $\sqrt[3]{-125} = -5$'
    why: 'Przed pierwiastek wychodzi liczba $-5$, a pod znakiem zostaje $2$.'
  - eq: '-5\sqrt[3]{2}'
result: 'Otrzymujemy kolejno: $\sqrt[3]{54} = 3\sqrt[3]{2}$, $\sqrt[3]{40} = 2\sqrt[3]{5}$ oraz $\sqrt[3]{-250} = -5\sqrt[3]{2}$.'
```

```callout
kind: wskazowka
title: 'Co zrobić, jeśli nie zauważysz od razu największego kwadratu?'
text: |-
  Nic złego się nie stało! Na przykład dla $\sqrt{72}$ można zauważyć najpierw $72 = 4 \cdot 18$, skąd $\sqrt{72} = 2\sqrt{18}$. Zawsze jednak **sprawdź liczbę, która została pod pierwiastkiem**: skoro $18 = 9 \cdot 2$, to można wyłączyć jeszcze $3$:

  $$
  2\sqrt{18} = 2 \cdot 3\sqrt{2}
  $$

  $$
  2 \cdot 3\sqrt{2} = 6\sqrt{2}
  $$

  Dopiero gdy pod pierwiastkiem zostanie liczba niepodzielna przez żaden kwadrat większy od $1$, praca jest zakończona!
```

### Metoda 2: Rozkład na czynniki pierwsze – pary i trójki uciekają na zewnątrz

Gdy liczba jest większa i trudno w pamięci wypatrzyć największy kwadrat lub sześcian, rozkładamy ją na czynniki pierwsze. Zasada jest prosta:
- z pod znaku **$\sqrt{\phantom{x}}$** wychodzi każda **para** jednakowych czynników (jako jedna liczba przed pierwiastkiem),
- z pod znaku **$\sqrt[3]{\phantom{x}}$** wychodzi każda **trójka** jednakowych czynników (jako jedna liczba przed pierwiastkiem).

```scene
model: matematyka/wylaczanie-przed-pierwiastek
title: Pary i trójki wychodzą przed znak pierwiastka
caption: 'Każdy klocek to czynnik pierwszy. Wybierz liczbę i stopień pierwiastka, a potem przesuwaj suwak etapów.'
height: 380
params: { kierunek: wylacz, liczba: 72, stopien: 2, etap: 0 }
controls:
  - id: liczba
    label: Liczba pod pierwiastkiem
    type: choice
    value: 72
    options:
      - { value: 72, label: '72' }
      - { value: 50, label: '50' }
      - { value: 48, label: '48' }
      - { value: 75, label: '75' }
      - { value: 180, label: '180' }
      - { value: 54, label: '54' }
      - { value: 40, label: '40' }
  - id: stopien
    label: Pierwiastek
    type: choice
    value: 2
    options: [{ value: 2, label: kwadratowy }, { value: 3, label: sześcienny }]
  - { id: etap, label: Etap, type: slider, min: 0, max: 4, step: 1, value: 0 }
steps:
  - title: Liczba pod znakiem
    text: 'Pod pierwiastkiem stoi $72$. Na pierwszy rzut oka nie widać w niej żadnego kwadratu.'
    state: { liczba: 72, stopien: 2, etap: 0 }
  - title: Rozkład na czynniki pierwsze
    text: 'Rozbijamy liczbę na klocki: $72 = 2 \cdot 2 \cdot 2 \cdot 3 \cdot 3$.'
    state: { liczba: 72, stopien: 2, etap: 1 }
  - title: Szukamy par
    text: 'Dwie dwójki tworzą parę, dwie trójki – drugą parę. Jedna dwójka zostaje samotna.'
    state: { liczba: 72, stopien: 2, etap: 2 }
  - title: Pary wychodzą
    text: 'Z pary dwójek wychodzi przed znak **jedna** dwójka, z pary trójek – **jedna** trójka, bo $\sqrt{2 \cdot 2} = 2$ i $\sqrt{3 \cdot 3} = 3$. Samotna dwójka zostaje.'
    state: { liczba: 72, stopien: 2, etap: 3 }
  - title: Mnożymy to, co wyszło
    text: 'Przed znakiem: $2 \cdot 3 = 6$. Pod znakiem: $2$. Zatem $\sqrt{72} = 6\sqrt{2}$.'
    state: { liczba: 72, stopien: 2, etap: 4 }
  - title: Pierwiastek sześcienny – trójki
    text: '$54 = 2 \cdot 3 \cdot 3 \cdot 3$. Pod $\sqrt[3]{\phantom{x}}$ szukamy **trójek** jednakowych klocków: jest jedna, z trzech trójek.'
    state: { liczba: 54, stopien: 3, etap: 2 }
  - title: Trójka wychodzi jako jeden klocek
    text: 'Przed znak wychodzi jedna $3$, pod znakiem zostaje samotna $2$: $\sqrt[3]{54} = 3\sqrt[3]{2}$.'
    state: { liczba: 54, stopien: 3, etap: 4 }
  - title: Większa liczba
    text: '$180 = 2 \cdot 2 \cdot 3 \cdot 3 \cdot 5$: dwie pary i samotna piątka. Wychodzi $2 \cdot 3 = 6$, więc $\sqrt{180} = 6\sqrt{5}$.'
    state: { liczba: 180, stopien: 2, etap: 3 }
parts:
  - id: znak
    name: Znak pierwiastka
    text: 'Wszystko pod daszkiem jest pierwiastkowane. Mała trójka nad haczykiem oznacza pierwiastek sześcienny.'
  - id: czynnik
    name: Czynniki pierwsze
    text: 'Klocki, z których zbudowana jest liczba – ich iloczyn daje liczbę spod pierwiastka.'
  - id: grupa
    name: Para albo trójka
    text: 'Dwa jednakowe klocki pod pierwiastkiem kwadratowym (trzy pod sześciennym) dają razem kwadrat (sześcian) – można je wyłączyć.'
  - id: przed
    name: Przed znakiem
    text: 'Z każdej pary (trójki) wychodzi jeden klocek. Klocki przed znakiem mnożymy.'
  - id: reszta
    name: Pod znakiem
    text: 'Liczba pod pierwiastkiem – po wyłączeniu zostają w niej tylko samotne klocki.'
  - id: zapis
    name: Rachunek
    text: 'Zapis tego, co właśnie dzieje się z klockami.'
```

```steps
title: Rozkład na pary i trójki w akcji
steps:
  - icon: '👯'
    title: 'Pierwiastek kwadratowy $\sqrt{72}$ – szukamy par'
    text: 'Rozkładamy $72$ na czynniki pierwsze: $72 = 2 \cdot 2 \cdot 2 \cdot 3 \cdot 3$. Łączymy w pary: $(2 \cdot 2) \cdot (3 \cdot 3) \cdot 2$. Z pary dwójek wychodzi jedna $2$, z pary trójek wychodzi jedna $3$, a samotna dwójka zostaje w środku: $2 \cdot 3 = 6$, czyli $\sqrt{72} = 6\sqrt{2}$.'
  - icon: '🧩'
    title: 'Pierwiastek sześcienny $\sqrt[3]{54}$ – szukamy trójek'
    text: 'Rozkładamy $54$: $54 = 2 \cdot 3 \cdot 3 \cdot 3$. Mamy pełną trójkę trójek $(3 \cdot 3 \cdot 3)$, która wychodzi przed pierwiastek jako jedna $3$. Samotna dwójka zostaje pod znakiem: $\sqrt[3]{54} = 3\sqrt[3]{2}$.'
  - icon: '🚀'
    title: 'Większa liczba: $\sqrt{180}$'
    text: 'Rozkładamy $180 = 2 \cdot 2 \cdot 3 \cdot 3 \cdot 5$ i łączymy czynniki w pary: $(2 \cdot 2) \cdot (3 \cdot 3) \cdot 5$. Przed pierwiastek wychodzi $2 \cdot 3 = 6$, a pod znakiem zostaje $5$, więc $\sqrt{180} = 6\sqrt{5}$.'
done: Obie metody dają ten sam pewny wynik!
```

## Operacja odwrotna: włączanie czynnika pod znak pierwiastka

Czasem chcemy zrobić dokładnie odwrotny ruch – wciągnąć liczbę stojącą przed pierwiastkiem z powrotem pod daszek. Po co? Przede wszystkim do **błyskawicznego porównywania liczb**!

```scene
model: matematyka/wylaczanie-przed-pierwiastek
title: W drugą stronę – klocek wchodzi pod znak
caption: 'Liczba sprzed znaku wchodzi pod pierwiastek kwadratowy jako para, a pod sześcienny – jako trójka jednakowych klocków.'
height: 380
params: { kierunek: wlacz, para: '3,5', etap: 0 }
controls:
  - id: para
    label: Wyrażenie
    type: choice
    value: '3,5'
    options:
      - { value: '3,5', label: '3√5' }
      - { value: '4,3', label: '4√3' }
      - { value: '2,5,3', label: '2∛5' }
  - { id: etap, label: Etap, type: slider, min: 0, max: 2, step: 1, value: 0 }
steps:
  - title: Trójka stoi przed znakiem
    text: 'W zapisie $3\sqrt{5}$ trójka stoi przed pierwiastkiem, a piątka pod nim.'
    state: { para: '3,5', etap: 0 }
  - title: Wchodzi jako para
    text: 'Pod znak pierwiastka kwadratowego trójka wchodzi jako para $3 \cdot 3$, bo $3 = \sqrt{3 \cdot 3} = \sqrt{9}$.'
    state: { para: '3,5', etap: 1 }
  - title: Mnożymy pod znakiem
    text: '$3 \cdot 3 \cdot 5 = 45$, czyli $3\sqrt{5} = \sqrt{45}$.'
    state: { para: '3,5', etap: 2 }
  - title: Druga liczba
    text: 'W $4\sqrt{3}$ czwórka wchodzi jako para $4 \cdot 4 = 16$.'
    state: { para: '4,3', etap: 1 }
  - title: Porównanie
    text: '$4\sqrt{3} = \sqrt{16 \cdot 3} = \sqrt{48}$. Teraz widać od razu: $45 < 48$, więc $3\sqrt{5} < 4\sqrt{3}$.'
    state: { para: '4,3', etap: 2 }
  - title: Pod pierwiastek sześcienny – trójka
    text: 'W $2\sqrt[3]{5}$ dwójka wchodzi jako trzy klocki: $2 \cdot 2 \cdot 2 = 8$. Zatem $2\sqrt[3]{5} = \sqrt[3]{8 \cdot 5} = \sqrt[3]{40}$.'
    state: { para: '2,5,3', etap: 1 }
parts:
  - id: przed
    name: Czynnik przed znakiem
    text: 'Liczba, którą chcemy włączyć pod pierwiastek.'
  - id: grupa
    name: Para albo trójka
    text: 'Tyle jednakowych klocków, ile wynosi stopień pierwiastka: kwadrat liczby pod $\sqrt{\phantom{x}}$, sześcian pod $\sqrt[3]{\phantom{x}}$.'
  - id: reszta
    name: Pod znakiem
    text: 'Po włączeniu czynnika wszystkie klocki pod znakiem mnożymy w jedną liczbę.'
  - id: znak
    name: Znak pierwiastka
    text: 'Stopień pierwiastka decyduje, ile razy klocek powtarza się po wejściu pod znak.'
  - id: zapis
    name: Rachunek
    text: 'Ta sama liczba zapisana na dwa sposoby – dzięki temu łatwo porównywać pierwiastki.'
```

Która liczba jest większa: $3\sqrt{5}$ czy $4\sqrt{3}$? Na oko trudno zgadnąć, bo $3 < 4$, ale $\sqrt{5} > \sqrt{3}$. Gdy jednak włączymy czynniki pod pierwiastki, zagadka rozwiązuje się w dwie sekundy:

```derivation
title: 'Porównywanie liczb przez włączanie czynnika pod pierwiastek'
steps:
  - label: 'Pierwsza liczba: $3\sqrt{5}$'
    eq: '3\sqrt{5}'
    op: 'Włączamy trójkę pod znak pierwiastka kwadratowego jako $3^2$'
    why: 'Nieujemna liczba wchodząc pod pierwiastek kwadratowy, podnosi się do kwadratu.'
  - eq: '\sqrt{3^2 \cdot 5}'
    op: 'Obliczamy $3^2 = 9$ i mnożymy przez $5$'
    why: 'Otrzymujemy $9 \cdot 5 = 45$.'
  - eq: '\sqrt{45}'
    op: 'Włączamy teraz czwórkę pod pierwiastek w liczbie $4\sqrt{3}$'
    why: 'Gdy obie liczby znajdą się pod jednym pierwiastkiem, łatwo je porównamy.'
  - label: 'Druga liczba: $4\sqrt{3}$'
    eq: '4\sqrt{3}'
    op: 'Włączamy czwórkę pod znak pierwiastka jako $4^2$'
    why: 'Kwadrat czwórki to $16$.'
  - eq: '\sqrt{4^2 \cdot 3}'
    op: 'Mnożymy $16 \cdot 3$'
    why: 'Otrzymujemy $16 \cdot 3 = 48$.'
  - eq: '\sqrt{48}'
    op: 'Porównujemy liczby pod pierwiastkami ($45$ i $48$)'
    why: 'Im większa liczba pod pierwiastkiem, tym większa wartość pierwiastka.'
  - label: 'Porównanie'
    eq: '\sqrt{45} < \sqrt{48}'
result: 'Ponieważ $45 < 48$, zachodzi **$3\sqrt{5} < 4\sqrt{3}$**!'
```

```callout
kind: definicja
title: Włączanie czynnika pod znak pierwiastka
text: |-
  Wchodząc pod pierwiastek **kwadratowy**, liczba nieujemna podnosi się do **kwadratu**:

  $$
  a\sqrt{b} = \sqrt{a^2 \cdot b} \qquad (a \ge 0,\ b \ge 0)
  $$

  Wchodząc pod pierwiastek **sześcienny**, liczba podnosi się do **sześcianu**:

  $$
  a\sqrt[3]{b} = \sqrt[3]{a^3 \cdot b}
  $$
```

```callout
kind: uwaga
title: Gdzie zostaje minus przy włączaniu pod pierwiastek kwadratowy?
text: |-
  Chcesz włączyć czynnik pod pierwiastek w liczbie $-3\sqrt{2}$? Pamiętaj, że liczba $-3\sqrt{2}$ jest **ujemna**, a wynik samego $\sqrt{\phantom{x}}$ jest zawsze nieujemny! Dlatego **minus zostaje przed pierwiastkiem**, a pod daszek wchodzi sama trójka:

  $$
  -3\sqrt{2} = -\sqrt{3^2 \cdot 2}
  $$

  $$
  -\sqrt{9 \cdot 2} = -\sqrt{18}
  $$

  W pierwiastku sześciennym minus może wejść do środka, ponieważ $(-2)^3 = -8$:

  $$
  -2\sqrt[3]{5} = \sqrt[3]{(-2)^3 \cdot 5}
  $$

  $$
  \sqrt[3]{-8 \cdot 5} = \sqrt[3]{-40}
  $$
```

## Dodawanie i odejmowanie podobnych pierwiastków

Z poprzedniej lekcji pamiętasz, że $\sqrt{8} + \sqrt{18}$ to **NIE** jest $\sqrt{26}$! Jak zatem obliczyć tę sumę? Wyłączamy czynniki przed pierwiastki i sprawdzamy, czy pod daszkiem została ta sama liczba!

```derivation
title: 'Dodawanie podobnych pierwiastków krok po kroku'
steps:
  - eq: '\sqrt{8} + \sqrt{18}'
    op: 'Wyłączamy czynniki przed oba pierwiastki'
    why: 'Skoro $8 = 4 \cdot 2$ oraz $18 = 9 \cdot 2$, dostajemy $\sqrt{8} = 2\sqrt{2}$ i $\sqrt{18} = 3\sqrt{2}$.'
  - eq: '2\sqrt{2} + 3\sqrt{2}'
    op: 'Dodajemy współczynniki przed wspólnym pierwiastkiem $\sqrt{2}$'
    why: 'Dwa pierwiastki z dwóch dodać trzy pierwiastki z dwóch daje pięć pierwiastków z dwóch ($2 + 3 = 5$).'
  - eq: '5\sqrt{2}'
result: 'Suma $\sqrt{8} + \sqrt{18}$ wynosi **$5\sqrt{2}$** (a nie $\sqrt{26}$!).'
```

Działa to dokładnie tak samo jak liczenie jednakowych przedmiotów: $2$ pierwiastki z dwóch dodać $3$ pierwiastki z dwóch daje razem $5$ pierwiastków z dwóch!

Zobacz jeszcze trzy przykłady:

```derivation
title: 'Trzy kolejne przykłady dodawania i odejmowania pierwiastków'
steps:
  - label: 'Przykład 1: $\sqrt{75} - \sqrt{12}$'
    eq: '\sqrt{75} - \sqrt{12}'
    op: 'Wyłączamy czynniki przed oba pierwiastki'
    why: 'Ponieważ $75 = 25 \cdot 3$ i $12 = 4 \cdot 3$, otrzymujemy $5\sqrt{3}$ oraz $2\sqrt{3}$.'
  - eq: '5\sqrt{3} - 2\sqrt{3}'
    op: 'Odejmujemy współczynniki ($5 - 2 = 3$)'
    why: 'Pod oboma znakami stoi ta sama liczba $\sqrt{3}$.'
  - eq: '3\sqrt{3}'
    op: 'Przechodzimy do przykładu z trzema składnikami'
    why: 'Sprawdzamy, jaki wspólny pierwiastek kryje się w $50$, $32$ i $2$.'
  - label: 'Przykład 2: $\sqrt{50} + \sqrt{32} - \sqrt{2}$'
    eq: '\sqrt{50} + \sqrt{32} - \sqrt{2}'
    op: 'Wyłączamy czynniki z $\sqrt{50}$ i $\sqrt{32}$'
    why: 'Mamy $50 = 25 \cdot 2$ (czyli $5\sqrt{2}$) oraz $32 = 16 \cdot 2$ (czyli $4\sqrt{2}$), a samo $\sqrt{2}$ to $1\sqrt{2}$.'
  - eq: '5\sqrt{2} + 4\sqrt{2} - 1\sqrt{2}'
    op: 'Dodajemy i odejmujemy współczynniki ($5 + 4 - 1 = 8$)'
    why: 'Wszystkie trzy składniki mają ten sam pierwiastek $\sqrt{2}$.'
  - eq: '8\sqrt{2}'
    op: 'Sprawdzamy analogiczny przykład z pierwiastkami sześciennymi'
    why: 'Dla pierwiastków sześciennych szukamy wspólnych sześcianów.'
  - label: 'Przykład 3: $\sqrt[3]{16} + \sqrt[3]{54}$'
    eq: '\sqrt[3]{16} + \sqrt[3]{54}'
    op: 'Wyłączamy sześciany $8$ oraz $27$ przed pierwiastki'
    why: 'Skoro $16 = 8 \cdot 2$ i $54 = 27 \cdot 2$, dostajemy $2\sqrt[3]{2}$ oraz $3\sqrt[3]{2}$.'
  - eq: '2\sqrt[3]{2} + 3\sqrt[3]{2}'
    op: 'Dodajemy współczynniki ($2 + 3 = 5$)'
    why: 'Pod oboma pierwiastkami sześciennymi zostało $\sqrt[3]{2}$.'
  - eq: '5\sqrt[3]{2}'
result: 'Gdy po wyłączeniu czynników pod znakami zostaje ten sam pierwiastek, dodajemy lub odejmujemy liczby stojące przed nim.'
```

A co z sumą $2\sqrt{3} + 5\sqrt{2}$? Pod pierwiastkami zostały **różne** liczby ($3$ i $2$), których nie da się już uprościć. Tego zapisu nie wolno łączyć w jeden pierwiastek – zostawiamy go dokładnie w postaci $2\sqrt{3} + 5\sqrt{2}$.

## Ćwiczenia praktyczne

```match
title: Połącz wyrażenie z jego równoważną postacią
pairs:
  - { left: '$\sqrt{72}$', right: '$6\sqrt{2}$' }
  - { left: '$\sqrt[3]{54}$', right: '$3\sqrt[3]{2}$' }
  - { left: '$5\sqrt{3}$', right: '$\sqrt{75}$' }
  - { left: '$-2\sqrt{7}$', right: '$-\sqrt{28}$' }
  - { left: '$2\sqrt[3]{5}$', right: '$\sqrt[3]{40}$' }
  - { left: '$\sqrt{27} + \sqrt{12}$', right: '$5\sqrt{3}$' }
```

```reveal
title: Zadanie 1 – wyłącz czynnik przed pierwiastek
prompt: 'Wyłącz możliwie największy czynnik przed znak pierwiastka: a) $\sqrt{98}$, b) $\sqrt{108}$, c) $\sqrt[3]{24}$, d) $\sqrt[3]{-162}$.'
hint: 'Dla a) i b) poszukaj dzielników spośród kwadratów ($4, 9, 16, 25, 36, 49$), a dla c) i d) spośród sześcianów ($8, 27, 64$).'
steps:
  - label: 'Podpunkt a): $\sqrt{98}$'
    eq: '\sqrt{98}'
    op: 'Rozkładamy $98 = 49 \cdot 2$'
    why: 'Liczba $49 = 7^2$ to największy kwadrat dzielący $98$.'
  - eq: '\sqrt{49 \cdot 2}'
    op: 'Obliczamy $\sqrt{49} = 7$ i wyłączamy przed pierwiastek'
    why: 'Pod pierwiastkiem zostaje $2$.'
  - eq: '7\sqrt{2}'
    op: 'Przechodzimy do podpunktu b): $\sqrt{108}$'
    why: 'Szukamy największego kwadratu dzielącego $108$.'
  - label: 'Podpunkt b): $\sqrt{108}$'
    eq: '\sqrt{108}'
    op: 'Rozkładamy $108 = 36 \cdot 3$'
    why: 'Liczba $36 = 6^2$ dzieli $108$ bez reszty.'
  - eq: '\sqrt{36 \cdot 3}'
    op: 'Obliczamy $\sqrt{36} = 6$ i wyłączamy przed pierwiastek'
    why: 'Pod pierwiastkiem zostaje $3$.'
  - eq: '6\sqrt{3}'
    op: 'Przechodzimy do podpunktu c): $\sqrt[3]{24}$'
    why: 'Dla pierwiastka sześciennego szukamy największego sześcianu.'
  - label: 'Podpunkt c): $\sqrt[3]{24}$'
    eq: '\sqrt[3]{24}'
    op: 'Rozkładamy $24 = 8 \cdot 3$'
    why: 'Liczba $8 = 2^3$ jest sześcianem dwójki.'
  - eq: '\sqrt[3]{8 \cdot 3}'
    op: 'Obliczamy $\sqrt[3]{8} = 2$ i wyłączamy przed pierwiastek'
    why: 'Pod pierwiastkiem sześciennym zostaje $3$.'
  - eq: '2\sqrt[3]{3}'
    op: 'Przechodzimy do podpunktu d): $\sqrt[3]{-162}$'
    why: 'Szukamy sześcianu dzielącego $-162$.'
  - label: 'Podpunkt d): $\sqrt[3]{-162}$'
    eq: '\sqrt[3]{-162}'
    op: 'Rozkładamy $-162 = (-27) \cdot 6$'
    why: 'Liczba $-27 = (-3)^3$ jest sześcianem liczby $-3$.'
  - eq: '\sqrt[3]{-27 \cdot 6}'
    op: 'Obliczamy $\sqrt[3]{-27} = -3$ i wyłączamy przed pierwiastek'
    why: 'Pod pierwiastkiem sześciennym zostaje $6$.'
  - eq: '-3\sqrt[3]{6}'
result: 'a) **$7\sqrt{2}$**, b) **$6\sqrt{3}$**, c) **$2\sqrt[3]{3}$**, d) **$-3\sqrt[3]{6}$**.'
```

```reveal
title: Zadanie 2 – porównaj i uprość
prompt: 'a) Która liczba jest większa: $5\sqrt{2}$ czy $3\sqrt{6}$? b) Która liczba jest większa: $2\sqrt[3]{6}$ czy $3\sqrt[3]{2}$? c) Oblicz $\sqrt{45} + \sqrt{20} - \sqrt{5}$.'
hint: 'W a) i b) włącz czynniki pod pierwiastki. W c) wyłącz czynniki z $\sqrt{45}$ i $\sqrt{20}$, żeby zobaczyć wszędzie $\sqrt{5}$!'
steps:
  - label: 'Podpunkt a) – Włączanie czynników pod $\sqrt{\phantom{x}}$'
    eq: '5\sqrt{2} = \sqrt{25 \cdot 2}'
    op: 'Mnożymy pod pierwiastkiem ($25 \cdot 2 = 50$)'
    why: 'Liczba $5$ wchodzi pod pierwiastek kwadratowy jako $5^2 = 25$.'
  - eq: '5\sqrt{2} = \sqrt{50}'
    op: 'Teraz włączamy $3$ pod pierwiastek w liczbie $3\sqrt{6}$'
    why: 'Liczba $3$ wchodzi pod pierwiastek kwadratowy jako $3^2 = 9$.'
  - eq: '3\sqrt{6} = \sqrt{9 \cdot 6}'
    op: 'Mnożymy pod pierwiastkiem ($9 \cdot 6 = 54$) i porównujemy'
    why: 'Skoro $50 < 54$, to $\sqrt{50} < \sqrt{54}$, więc większa jest liczba $3\sqrt{6}$.'
  - eq: '3\sqrt{6} = \sqrt{54}'
    op: 'Przechodzimy do podpunktu b) – włączamy czynniki pod $\sqrt[3]{\phantom{x}}$'
    why: 'Pod pierwiastek sześcienny każda liczba wchodzi podniesiona do trzeciej potęgi.'
  - label: 'Podpunkt b) – Porównanie $2\sqrt[3]{6}$ i $3\sqrt[3]{2}$'
    eq: '2\sqrt[3]{6} = \sqrt[3]{8 \cdot 6}'
    op: 'Obliczamy $8 \cdot 6 = 48$ oraz zamieniamy $3\sqrt[3]{2}$'
    why: 'Dla $2$ mamy $2^3 = 8$, a dla $3$ mamy $3^3 = 27$.'
  - eq: '2\sqrt[3]{6} = \sqrt[3]{48}'
    op: 'Włączamy trójkę pod pierwiastek sześcienny w $3\sqrt[3]{2}$'
    why: 'Mnożymy $27 \cdot 2 = 54$, co pozwala porównać obie liczby.'
  - eq: '3\sqrt[3]{2} = \sqrt[3]{54}'
    note: 'Ponieważ $48 < 54$, większa jest liczba **$3\sqrt[3]{2}$**.'
    op: 'Przechodzimy do podpunktu c) – upraszczamy sumę i różnicę pierwiastków'
    why: 'Wyłączymy czynniki przed znak pierwiastka z $\sqrt{45}$ i $\sqrt{20}$.'
  - label: 'Podpunkt c) – Uproszczenie $\sqrt{45} + \sqrt{20} - \sqrt{5}$'
    eq: '\sqrt{45} + \sqrt{20} - \sqrt{5}'
    op: 'Wyłączamy kwadraty $9$ i $4$ przed pierwiastki'
    why: 'Skoro $45 = 9 \cdot 5$ oraz $20 = 4 \cdot 5$, dostajemy $3\sqrt{5}$ i $2\sqrt{5}$, a samo $\sqrt{5}$ to $1\sqrt{5}$.'
  - eq: '3\sqrt{5} + 2\sqrt{5} - 1\sqrt{5}'
    op: 'Dodajemy i odejmujemy współczynniki ($3 + 2 - 1 = 4$)'
    why: 'Wszystkie trzy składniki mają ten sam pierwiastek $\sqrt{5}$.'
  - eq: '4\sqrt{5}'
result: 'a) Większa jest liczba **$3\sqrt{6}$**. b) Większa jest liczba **$3\sqrt[3]{2}$**. c) Wynik wyrażenia to **$4\sqrt{5}$**.'
```

## Sprawdź się

```quiz
title: Sprawdź wyłączanie i włączanie czynnika pod pierwiastek
questions:
  - question: 'Jak wygląda liczba $\sqrt{200}$ po wyłączeniu największego czynnika przed znak pierwiastka?'
    options:
      - text: '$10\sqrt{2}$'
        correct: true
      - text: '$2\sqrt{50}$'
        feedback: 'Pod pierwiastkiem zostało $50 = 25 \cdot 2$, więc można wyłączyć jeszcze $5$! Lepiej od razu zapisać $200 = 100 \cdot 2$.'
      - text: '$5\sqrt{8}$'
        feedback: 'W liczbie $8$ wciąż kryje się kwadrat $4$: $\sqrt{8} = 2\sqrt{2}$, więc wynik końcowy to $10\sqrt{2}$.'
      - text: '$100\sqrt{2}$'
        feedback: 'Wyciągając $100$ przed pierwiastek, obliczamy jego pierwiastek kwadratowy: $\sqrt{100} = 10$, a nie $100$!'
  - question: 'Jak wygląda liczba $\sqrt[3]{128}$ po wyłączeniu czynnika przed znak pierwiastka?'
    options:
      - text: '$4\sqrt[3]{2}$'
        correct: true
      - text: '$8\sqrt[3]{2}$'
        feedback: 'Pamiętaj, że to pierwiastek **sześcienny**! Ponieważ $128 = 64 \cdot 2$, to $\sqrt[3]{64} = 4$, a nie $8$.'
      - text: '$2\sqrt[3]{16}$'
        feedback: 'W liczbie $16$ siedzi jeszcze sześcian $8$: $\sqrt[3]{16} = 2\sqrt[3]{2}$, więc ostatecznie $2 \cdot 2\sqrt[3]{2} = 4\sqrt[3]{2}$.'
      - text: '$4\sqrt{2}$'
        feedback: 'Nie gub małej trójki oznaczającej stopień pierwiastka! Zostaje $\sqrt[3]{2}$.'
  - question: 'Który zapis jest poprawnym wynikiem włączenia czynnika pod pierwiastek w liczbie $-4\sqrt{3}$?'
    options:
      - text: '$-\sqrt{48}$'
        correct: true
      - text: '$\sqrt{-48}$'
        feedback: 'Minus nigdy nie wchodzi pod pierwiastek kwadratowy – pierwiastek kwadratowy z liczby ujemnej nie istnieje!'
      - text: '$\sqrt{48}$'
        feedback: 'Liczba $-4\sqrt{3}$ jest ujemna, więc po przekształceniu nadal musi mieć minus z przodu!'
      - text: '$-\sqrt{12}$'
        feedback: 'Wchodząc pod pierwiastek kwadratowy, czwórka podnosi się do kwadratu: $4^2 \cdot 3 = 16 \cdot 3 = 48$.'
  - question: 'Która z poniższych liczb jest NAJWIĘKSZA?'
    options:
      - text: '$5\sqrt{3}$'
        correct: true
      - text: '$6\sqrt{2}$'
        feedback: 'Włącz czynniki pod pierwiastek: $6\sqrt{2} = \sqrt{36 \cdot 2} = \sqrt{72}$, a $5\sqrt{3} = \sqrt{25 \cdot 3} = \sqrt{75}$!'
      - text: '$4\sqrt{4}$'
        feedback: 'To po prostu $4 \cdot 2 = 8 = \sqrt{64}$, czyli mniej niż $\sqrt{75}$.'
      - text: '$3\sqrt{8}$'
        feedback: 'Włącz trójkę pod pierwiastek: $3\sqrt{8} = \sqrt{9 \cdot 8} = \sqrt{72}$, czyli mniej niż $\sqrt{75}$.'
  - question: 'Ile wynosi wartość sumy $\sqrt{32} + \sqrt{18}$?'
    options:
      - text: '$7\sqrt{2}$'
        correct: true
      - text: '$\sqrt{50}$'
        feedback: 'Nie dodajemy liczb pod pierwiastkami! Wyłącz czynniki: $\sqrt{32} = 4\sqrt{2}$ i $\sqrt{18} = 3\sqrt{2}$, razem $7\sqrt{2}$ (czyli $\sqrt{98}$, a nie $\sqrt{50}$!).'
      - text: '$5\sqrt{2}$'
        feedback: 'Sprawdź wyłączanie: $\sqrt{32} = \sqrt{16 \cdot 2} = 4\sqrt{2}$, a $\sqrt{18} = \sqrt{9 \cdot 2} = 3\sqrt{2}$, więc $4 + 3 = 7$.'
      - text: '$12\sqrt{2}$'
        feedback: 'Dodajemy współczynniki $4$ i $3$, a nie mnożymy ich przez siebie!'
```

## Podsumowanie

- **Wyłączanie przed $\sqrt{\phantom{x}}$:** szukamy największego kwadratu dzielącego liczbę podpierwiastkową (lub par czynników pierwszych), np. $\sqrt{72} = 6\sqrt{2}$, bo $72 = 36 \cdot 2$.
- **Wyłączanie przed $\sqrt[3]{\phantom{x}}$:** szukamy największego sześcianu (lub trójek czynników pierwszych), np. $\sqrt[3]{54} = 3\sqrt[3]{2}$, bo $54 = 27 \cdot 2$.
- **Włączanie pod pierwiastek:** pod $\sqrt{\phantom{x}}$ wchodzi kwadrat liczby ($a\sqrt{b} = \sqrt{a^2 b}$ dla $a \ge 0$), a pod $\sqrt[3]{\phantom{x}}$ wchodzi sześcian ($a\sqrt[3]{b} = \sqrt[3]{a^3 b}$).
- Minus stojący przed pierwiastkiem kwadratowym zawsze zostaje na zewnątrz ($-3\sqrt{2} = -\sqrt{18}$).
- Wyłączanie czynnika pozwala **dodawać i odejmować podobne pierwiastki** (np. $\sqrt{8} + \sqrt{18}$ upraszcza się do $2\sqrt{2} + 3\sqrt{2}$, czyli $5\sqrt{2}$), a włączanie czynnika – błyskawicznie je **porównywać**.
