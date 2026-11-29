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

Przed Tobą stoją dwa kwadratowe płytki: pierwsza ma pole $72\ \text{cm}^2$, a druga $8\ \text{cm}^2$. Ich boki to odpowiednio $\sqrt{72}\ \text{cm}$ oraz $\sqrt{8}\ \text{cm}$.

Na pierwszy rzut oka $\sqrt{72}$ i $\sqrt{8}$ wyglądają jak dwie zupełnie obce liczby. Zobaczmy jednak, co się stanie, gdy użyjemy własności pierwiastka iloczynu:
$$\sqrt{72} = \sqrt{36 \cdot 2} = \sqrt{36} \cdot \sqrt{2} = 6\sqrt{2}$$
$$\sqrt{8} = \sqrt{4 \cdot 2} = \sqrt{4} \cdot \sqrt{2} = 2\sqrt{2}$$

Nagle wszystko staje się krystalicznie jasne! Oba boki są wielokrotnościami tej samej liczby $\sqrt{2}$: pierwszy bok jest dokładnie **trzy razy dłuższy** od drugiego ($6\sqrt{2}$ wobec $2\sqrt{2}$), a gdy ustawimy oba kwadraty obok siebie, ich łączna szerokość wyniesie $6\sqrt{2} + 2\sqrt{2} = 8\sqrt{2}\ \text{cm}$.

Właśnie po to **wyłączamy czynnik przed znak pierwiastka** – żeby oczyścić pierwiastek ze wszystkich ukrytych kwadratów (lub sześcianów) i zobaczyć jego najprostszą postać!

## Dwie metody wyłączania czynnika przed pierwiastek

### Metoda 1: Szukamy największego kwadratu (lub sześcianu)

Dla pierwiastka kwadratowego rozkładamy liczbę na iloczyn, w którym jeden czynnik to **największy możliwy kwadrat** ($4, 9, 16, 25, 36, 49, 64, 81, 100\ldots$):
- $\sqrt{50} = \sqrt{25 \cdot 2} = \sqrt{25} \cdot \sqrt{2} = 5\sqrt{2}$,
- $\sqrt{48} = \sqrt{16 \cdot 3} = \sqrt{16} \cdot \sqrt{3} = 4\sqrt{3}$,
- $\sqrt{75} = \sqrt{25 \cdot 3} = \sqrt{25} \cdot \sqrt{3} = 5\sqrt{3}$.

Dla pierwiastka sześciennego szukamy **największego sześcianu** ($8, 27, 64, 125, 216, 1000\ldots$):
- $\sqrt[3]{54} = \sqrt[3]{27 \cdot 2} = \sqrt[3]{27} \cdot \sqrt[3]{2} = 3\sqrt[3]{2}$,
- $\sqrt[3]{40} = \sqrt[3]{8 \cdot 5} = \sqrt[3]{8} \cdot \sqrt[3]{5} = 2\sqrt[3]{5}$,
- $\sqrt[3]{-250} = \sqrt[3]{-125 \cdot 2} = -5\sqrt[3]{2}$.

```callout
kind: wskazowka
title: 'Co zrobić, jeśli nie zauważysz od razu największego kwadratu?'
text: 'Nic złego się nie stało! Na przykład dla $\sqrt{72}$ można zauważyć najpierw $72 = 4 \cdot 18$, skąd $\sqrt{72} = 2\sqrt{18}$. Zawsze jednak **sprawdź liczbę, która została pod pierwiastkiem**: $18 = 9 \cdot 2$, więc można wyłączyć jeszcze $3$: $2\sqrt{18} = 2 \cdot 3\sqrt{2} = 6\sqrt{2}$. Dopiero gdy pod pierwiastkiem zostanie liczba niepodzielna przez żaden kwadrat większy od $1$, praca jest zakończona!'
```

### Metoda 2: Rozkład na czynniki pierwsze – pary i trójki uciekają na zewnątrz

Gdy liczba jest większa i trudno w pamięci wypatrzyć największy kwadrat lub sześcian, rozkładamy ją na czynniki pierwsze. Zasada jest prosta:
- z pod znaku **$\sqrt{\phantom{x}}$** wychodzi każda **para** jednakowych czynników (jako jedna liczba przed pierwiastkiem),
- z pod znaku **$\sqrt[3]{\phantom{x}}$** wychodzi każda **trójka** jednakowych czynników (jako jedna liczba przed pierwiastkiem).

```steps
title: Rozkład na pary i trójki w akcji
steps:
  - icon: '👯'
    title: 'Pierwiastek kwadratowy $\sqrt{72}$ – szukamy par'
    text: 'Rozkładamy $72$ na czynniki pierwsze: $72 = 2 \cdot 2 \cdot 2 \cdot 3 \cdot 3$. Łączymy w pary: $(2 \cdot 2) \cdot (3 \cdot 3) \cdot 2$. Z pary dwójek wychodzi jedna $2$, z pary trójek wychodzi jedna $3$, a samotna dwójka zostaje w środku: $\sqrt{72} = 2 \cdot 3\sqrt{2} = 6\sqrt{2}$.'
  - icon: '🧩'
    title: 'Pierwiastek sześcienny $\sqrt[3]{54}$ – szukamy trójek'
    text: 'Rozkładamy $54$: $54 = 2 \cdot 3 \cdot 3 \cdot 3$. Mamy pełną trójkę trójek $(3 \cdot 3 \cdot 3)$, która wychodzi przed pierwiastek jako jedna $3$. Samotna dwójka zostaje pod znakiem: $\sqrt[3]{54} = 3\sqrt[3]{2}$.'
  - icon: '🚀'
    title: 'Większa liczba: $\sqrt{180}$'
    text: '$180 = 2 \cdot 2 \cdot 3 \cdot 3 \cdot 5 = (2 \cdot 2) \cdot (3 \cdot 3) \cdot 5$. Wychodzi $2 \cdot 3 = 6$, zostaje $5$: $\sqrt{180} = 6\sqrt{5}$.'
done: Obie metody dają ten sam pewny wynik!
```

## Operacja odwrotna: włączanie czynnika pod znak pierwiastka

Czasem chcemy zrobić dokładnie odwrotny ruch – wciągnąć liczbę stojącą przed pierwiastkiem z powrotem pod daszek. Po co? Przede wszystkim do **błyskawicznego porównywania liczb**!

Która liczba jest większa: $3\sqrt{5}$ czy $4\sqrt{3}$? Na oko trudno zgadnąć, bo $3 < 4$, ale $\sqrt{5} > \sqrt{3}$. Gdy jednak włączymy czynniki pod pierwiastki, zagadka rozwiązuje się w dwie sekundy:
- $3\sqrt{5} = \sqrt{3^2} \cdot \sqrt{5} = \sqrt{9 \cdot 5} = \sqrt{45}$,
- $4\sqrt{3} = \sqrt{4^2} \cdot \sqrt{3} = \sqrt{16 \cdot 3} = \sqrt{48}$.

Ponieważ $45 < 48$, mamy od razu **$3\sqrt{5} < 4\sqrt{3}$**!

```callout
kind: definicja
title: Włączanie czynnika pod znak pierwiastka
text: |-
  Wchodząc pod pierwiastek **kwadratowy**, liczba nieujemna podnosi się do **kwadratu**:
  $$a\sqrt{b} = \sqrt{a^2 \cdot b} \qquad (a \ge 0,\ b \ge 0)$$

  Wchodząc pod pierwiastek **sześcienny**, liczba podnosi się do **sześcianu**:
  $$a\sqrt[3]{b} = \sqrt[3]{a^3 \cdot b}$$
```

```callout
kind: uwaga
title: Gdzie zostaje minus przy włączaniu pod pierwiastek kwadratowy?
text: 'Chcesz włączyć czynnik pod pierwiastek w liczbie $-3\sqrt{2}$? Pamiętaj, że liczba $-3\sqrt{2}$ jest **ujemna**, a wynik samego $\sqrt{\phantom{x}}$ jest zawsze dodatni! Dlatego **minus zostaje przed pierwiastkiem**, a pod daszek wchodzi sama trójka: $-3\sqrt{2} = -\sqrt{3^2 \cdot 2} = -\sqrt{18}$. (W pierwiastku sześciennym minus może wejść do środka: $-2\sqrt[3]{5} = \sqrt[3]{(-2)^3 \cdot 5} = \sqrt[3]{-40}$.)'
```

## Dodawanie i odejmowanie podobnych pierwiastków

Z poprzedniej lekcji pamiętasz, że $\sqrt{8} + \sqrt{18}$ to **NIE** jest $\sqrt{26}$! Jak zatem obliczyć tę sumę? Wyłączamy czynniki przed pierwiastki i sprawdzamy, czy pod daszkiem została ta sama liczba!

$$\sqrt{8} + \sqrt{18} = 2\sqrt{2} + 3\sqrt{2} = 5\sqrt{2}$$

Działa to dokładnie tak samo jak liczenie jednakowych przedmiotów: $2$ pierwiastki z dwóch dodać $3$ pierwiastki z dwóch daje razem $5$ pierwiastków z dwóch!

Zobacz jeszcze trzy przykłady:
- $\sqrt{75} - \sqrt{12} = 5\sqrt{3} - 2\sqrt{3} = 3\sqrt{3}$,
- $\sqrt{50} + \sqrt{32} - \sqrt{2} = 5\sqrt{2} + 4\sqrt{2} - 1\sqrt{2} = 8\sqrt{2}$,
- $\sqrt[3]{16} + \sqrt[3]{54} = 2\sqrt[3]{2} + 3\sqrt[3]{2} = 5\sqrt[3]{2}$.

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
answer: 'a) $\sqrt{98} = \sqrt{49 \cdot 2} = 7\sqrt{2}$. b) $\sqrt{108} = \sqrt{36 \cdot 3} = 6\sqrt{3}$. c) $\sqrt[3]{24} = \sqrt[3]{8 \cdot 3} = 2\sqrt[3]{3}$. d) $\sqrt[3]{-162} = \sqrt[3]{-27 \cdot 6} = -3\sqrt[3]{6}$.'
```

```reveal
title: Zadanie 2 – porównaj i uprość
prompt: 'a) Która liczba jest większa: $5\sqrt{2}$ czy $3\sqrt{6}$? b) Która liczba jest większa: $2\sqrt[3]{6}$ czy $3\sqrt[3]{2}$? c) Oblicz $\sqrt{45} + \sqrt{20} - \sqrt{5}$.'
hint: 'W a) i b) włącz czynniki pod pierwiastki. W c) wyłącz czynniki z $\sqrt{45}$ i $\sqrt{20}$, żeby zobaczyć wszędzie $\sqrt{5}$!'
answer: 'a) $5\sqrt{2} = \sqrt{25 \cdot 2} = \sqrt{50}$, a $3\sqrt{6} = \sqrt{9 \cdot 6} = \sqrt{54}$. Ponieważ $50 < 54$, większa jest liczba **$3\sqrt{6}$**. b) $2\sqrt[3]{6} = \sqrt[3]{8 \cdot 6} = \sqrt[3]{48}$, a $3\sqrt[3]{2} = \sqrt[3]{27 \cdot 2} = \sqrt[3]{54}$. Większa jest liczba **$3\sqrt[3]{2}$**. c) $\sqrt{45} + \sqrt{20} - \sqrt{5} = 3\sqrt{5} + 2\sqrt{5} - 1\sqrt{5} = \mathbf{4\sqrt{5}}$.'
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

- **Wyłączanie przed $\sqrt{\phantom{x}}$:** szukamy największego kwadratu dzielącego liczbę podpierwiastkową (lub par czynników pierwszych), np. $\sqrt{72} = \sqrt{36 \cdot 2} = 6\sqrt{2}$.
- **Wyłączanie przed $\sqrt[3]{\phantom{x}}$:** szukamy największego sześcianu (lub trójek czynników pierwszych), np. $\sqrt[3]{54} = \sqrt[3]{27 \cdot 2} = 3\sqrt[3]{2}$.
- **Włączanie pod pierwiastek:** pod $\sqrt{\phantom{x}}$ wchodzi kwadrat liczby ($a\sqrt{b} = \sqrt{a^2 b}$ dla $a \ge 0$), a pod $\sqrt[3]{\phantom{x}}$ wchodzi sześcian ($a\sqrt[3]{b} = \sqrt[3]{a^3 b}$).
- Minus stojący przed pierwiastkiem kwadratowym zawsze zostaje na zewnątrz ($-3\sqrt{2} = -\sqrt{18}$).
- Wyłączanie czynnika pozwala **dodawać i odejmować podobne pierwiastki** (np. $\sqrt{8} + \sqrt{18} = 2\sqrt{2} + 3\sqrt{2} = 5\sqrt{2}$), a włączanie czynnika – błyskawicznie je **porównywać**.
